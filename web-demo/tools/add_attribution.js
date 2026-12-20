#!/usr/bin/env node
// Post-build fixup: re-append the third-party attribution header to
// web-demo/mbapi.js. `moon build --target js web-demo/mbapi` regenerates
// the artifact WITHOUT this header, which would break the license
// compliance arrangement documented in THIRD_PARTY_NOTICES.md §5.
//
// Usage:
//   node web-demo/tools/add_attribution.js            # fix web-demo/mbapi.js
//   node web-demo/tools/add_attribution.js <path>     # fix a custom artifact
//
// Idempotent: skips if the marker line is already present.

'use strict';

const fs = require('fs');
const path = require('path');

const MARKER = 'Third-party license attribution';

// Must stay in sync with the header currently committed in web-demo/mbapi.js
// (introduced in commit 37df65e). Update both together if the notice changes.
const HEADER = `// Browser binding artifact for moonbit-supercluster, built by
// \`moon build --target js web-demo/mbapi\`.
//
// Third-party license attribution:
//   - Bundled MoonBit runtime/standard-library code is from moonbitlang/core,
//     licensed under Apache-2.0 (© International Digital Economy Academy and
//     contributors). The full Apache-2.0 text and the upstream NOTICE content
//     are reproduced in THIRD_PARTY_NOTICES.md at the repository root.
//   - The ported clustering engine and KD-tree derive from mapbox/supercluster
//     and mourner/kdbush (ISC notices in the same file).
`;

const file = process.argv[2] || path.join(__dirname, '..', 'mbapi.js');

if (!fs.existsSync(file)) {
  console.error(`add_attribution: file not found: ${file}`);
  process.exit(1);
}

const src = fs.readFileSync(file, 'utf8');

if (src.includes(MARKER)) {
  console.log(`add_attribution: header already present in ${file}, skipped`);
  process.exit(0);
}

fs.writeFileSync(file, HEADER + src, 'utf8');
console.log(`add_attribution: header prepended to ${file}`);
