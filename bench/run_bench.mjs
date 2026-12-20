// Performance benchmark: MoonBit port vs original mapbox/supercluster.
//
// Setup:
//   - 1,000,000 synthetic points (seeded PRNG, six city clusters in
//     Guangdong + scattered noise), generated once and fed to BOTH
//     implementations so inputs are bit-identical.
//   - Identical clustering options on both sides:
//     minPoints=3, radius=60, maxZoom=16 (extent 512, nodeSize 64 defaults).
//   - Original implementation: bench/supercluster_ref.js = verbatim upstream
//     index.js (main branch), resolved against bench/node_modules/kdbush.
//
// Measured:
//   - load: building the full zoom hierarchy (MoonBit side includes the
//     binding-layer per-point property construction, see report notes)
//   - query: getClusters over identical bbox/zoom sets, first call + average
//     over repeats (MoonBit side includes JSON string serialization)
//
// Run:  node bench/run_bench.mjs

'use strict';

import { performance } from 'perf_hooks';
import { pathToFileURL } from 'url';
import path from 'path';
import fs from 'fs';
import Supercluster from './supercluster_ref.js';

const N = 1_000_000;
const HERE = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'));
const REPO = path.resolve(HERE, '..');
const MBAPI = path.join(REPO, 'web-demo', 'mbapi.js');

// ---------- seeded PRNG (identical inputs for both sides) ----------
function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const CITIES = [
  { name: '广州', lng: 113.264, lat: 23.129, w: 0.30, r: 0.35 },
  { name: '深圳', lng: 114.058, lat: 22.543, w: 0.28, r: 0.30 },
  { name: '东莞', lng: 113.752, lat: 23.021, w: 0.12, r: 0.25 },
  { name: '佛山', lng: 113.122, lat: 23.029, w: 0.14, r: 0.28 },
  { name: '中山', lng: 113.393, lat: 22.517, w: 0.08, r: 0.20 },
  { name: '珠海', lng: 113.577, lat: 22.271, w: 0.08, r: 0.22 },
];

function genFlat() {
  const rng = mulberry32(20261221);
  const flat = new Float64Array(N * 3);
  // cumulative weights
  const cum = []; let acc = 0;
  for (const c of CITIES) { acc += c.w; cum.push(acc); }
  for (let i = 0; i < N; i++) {
    const u = rng();
    let ci = cum.findIndex((w) => u <= w);
    if (ci < 0) ci = CITIES.length - 1;
    const c = CITIES[ci];
    // gaussian-ish spread via sum of uniforms
    const dx = (rng() + rng() + rng() - 1.5) * c.r;
    const dy = (rng() + rng() + rng() - 1.5) * c.r;
    flat[i * 3] = c.lng + dx;
    flat[i * 3 + 1] = c.lat + dy;
    flat[i * 3 + 2] = ci;
  }
  return flat;
}

const flat = genFlat();

// bbox/zoom query set (identical for both sides)
const QUERIES = [
  [113.0, 21.8, 117.6, 24.5, 7],   // province overview
  [113.0, 22.4, 114.5, 23.3, 9],   // PRD core
  [113.6, 22.2, 114.6, 23.0, 11],  // Shenzhen/Dongguan
  [113.0, 22.9, 113.6, 23.3, 13],  // Guangzhou close-up
  [113.2, 22.4, 113.5, 22.7, 15],  // Zhuhai/Macau edge
];
const REPEAT = 20;

function fmt(ms) { return ms >= 100 ? ms.toFixed(0) : ms >= 10 ? ms.toFixed(1) : ms.toFixed(2); }
const out = [];
function log(s) { out.push(s); console.log(s); }

// ---------- MoonBit side ----------
async function benchMoonbit() {
  globalThis.__SC_DATA = null;
  globalThis.__SC_LNG = (i) => globalThis.__SC_DATA[i * 3];
  globalThis.__SC_LAT = (i) => globalThis.__SC_DATA[i * 3 + 1];
  globalThis.__SC_CITY = (i) => globalThis.__SC_DATA[i * 3 + 2] | 0;

  const sc = await import(pathToFileURL(MBAPI).href);
  globalThis.__SC_DATA = flat;

  log(`version: ${sc.sc_version()}`);
  const t0 = performance.now();
  const n = sc.sc_build_index(N, 0);
  const loadMs = performance.now() - t0;
  log(`[MoonBit] load(${n.toLocaleString()} pts): ${fmt(loadMs)} ms`);

  let firstQ = null, sum = 0, countRef = null;
  for (let r = 0; r < REPEAT; r++) {
    for (const [w, s, e, nn, z] of QUERIES) {
      const t = performance.now();
      const raw = sc.sc_clusters(w, s, e, nn, z);
      const dt = performance.now() - t;
      if (r === 0) {
        if (firstQ === null) firstQ = 0;
        const feats = JSON.parse(raw);
        if (countRef === null) countRef = feats.length;
      }
      sum += dt;
    }
  }
  const calls = REPEAT * QUERIES.length;
  log(`[MoonBit] query avg over ${calls} calls: ${fmt(sum / calls)} ms  (first-batch feature count: ${countRef})`);
  return { loadMs, avg: sum / calls, countRef };
}

// ---------- Original JS side ----------
function toFeatures(flat) {
  const feats = new Array(N);
  for (let i = 0; i < N; i++) {
    feats[i] = {
      type: 'Feature',
      properties: { name: CITIES[flat[i * 3 + 2] | 0].name },
      geometry: { type: 'Point', coordinates: [flat[i * 3], flat[i * 3 + 1]] },
    };
  }
  return feats;
}

function benchOriginal() {
  const feats = toFeatures(flat); // construction excluded from load timing
  const idx = new Supercluster({ minPoints: 3, radius: 60, maxZoom: 16 });
  const t0 = performance.now();
  idx.load(feats);
  const loadMs = performance.now() - t0;
  log(`[Original] load(${N.toLocaleString()} pts): ${fmt(loadMs)} ms`);

  let sum = 0, countRef = null;
  for (let r = 0; r < REPEAT; r++) {
    for (const [w, s, e, nn, z] of QUERIES) {
      const t = performance.now();
      const res = idx.getClusters([w, s, e, nn], z);
      const dt = performance.now() - t;
      if (r === 0 && countRef === null) countRef = res.length;
      sum += dt;
    }
  }
  const calls = REPEAT * QUERIES.length;
  log(`[Original] query avg over ${calls} calls: ${fmt(sum / calls)} ms  (first-batch feature count: ${countRef})`);
  return { loadMs, avg: sum / calls, countRef };
}

// ---------- main ----------
log('=== moonbit-supercluster vs mapbox/supercluster benchmark ===');
log(`points: ${N.toLocaleString()}  queries: ${QUERIES.length} bboxes x ${REPEAT} repeats  options: minPoints=3 radius=60 maxZoom=16`);
log('');

const moon = await benchMoonbit();
log('');
const orig = benchOriginal();
log('');
log('=== summary (Node, same machine) ===');
log(`load  : MoonBit ${fmt(moon.loadMs)} ms  vs  Original ${fmt(orig.loadMs)} ms  (ratio ${(moon.loadMs / orig.loadMs).toFixed(2)}x)`);
log(`query : MoonBit ${fmt(moon.avg)} ms  vs  Original ${fmt(orig.avg)} ms  (ratio ${(moon.avg / orig.avg).toFixed(2)}x)`);
log(`counts: MoonBit ${moon.countRef}  vs  Original ${orig.countRef}  (first query batch, parity sanity check)`);

fs.writeFileSync(path.join(HERE, 'bench_result_latest.txt'), out.join('\n') + '\n', 'utf8');
log('');
log(`saved: bench/bench_result_latest.txt`);
