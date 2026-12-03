# Third-Party Notices / 第三方声明

This project is a derivative work of the following upstream projects. Their
ISC license notices are reproduced **verbatim** below as required by the
license ("the above copyright notice and this permission notice appear in
all copies"). This project's own BSD-2-Clause license (see [LICENSE](LICENSE))
covers only the original MoonBit port code; it does not replace the upstream
ISC obligations.

本仓库主体代码采用 BSD-2-Clause 许可，但作为上游作品的衍生作品，上游
ISC 许可所要求的版权与许可声明必须随副本一并保留——本文件即为此目的。
本文件中上游声明逐字保留，不得移除。

## 1. mapbox/supercluster (ISC)

- Upstream: https://github.com/mapbox/supercluster
- SPDX: ISC
- Derived material in this repo:
  - `src/supercluster.mbt` — MoonBit port of the clustering engine
  - `src/places_fixture_test.mbt` — verbatim copy of upstream test fixture `test/fixtures/places.json`
- License text:

```
ISC License

Copyright (c) 2024, Mapbox

Permission to use, copy, modify, and/or distribute this software for any purpose
with or without fee is hereby granted, provided that the above copyright notice
and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY AND
FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM LOSS
OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR OTHER
TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR PERFORMANCE OF
THIS SOFTWARE.
```

## 2. mourner/kdbush (ISC)

- Upstream: https://github.com/mourner/kdbush
- SPDX: ISC
- Derived material in this repo:
  - `src/kdbush.mbt` — MoonBit port of the static KD-tree
- License text:

```
ISC License

Copyright (c) 2026, Vladimir Agafonkin

Permission to use, copy, modify, and/or distribute this software for any purpose
with or without fee is hereby granted, provided that the above copyright notice
and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY AND
FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM LOSS
OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR OTHER
TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR PERFORMANCE OF
THIS SOFTWARE.
```

## 3. Demo boundary data: DataV.GeoAtlas

- File: `web-demo/data/gd_cities.json`
- Source: 阿里云 DataV.GeoAtlas（https://datav.aliyun.com/portal/school/atlas/choice）
  提供的中国行政区划边界数据（广东省六市：广州/深圳/珠海/佛山/东莞/中山）
- Usage: included **for demonstration purposes only** in the browser demo.
  The upstream publisher provides this data for reference; redistribution
  terms of the upstream publisher apply. If you need this dataset in your
  own project, obtain it from the source above and comply with the
  publisher's terms of use.

## 4. Demo map tiles

- The browser demo (`web-demo/`) loads map tiles from 高德地图 (AMap)
  web tile service at runtime. Tiles are fetched on demand and are not
  redistributed with this repository. The service's terms of use apply.
