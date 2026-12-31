# Quran Meta

Quran metadata for JavaScript and TypeScript: surahs, ayahs, juz, hizb, rub' al-hizb, thumun al-hizb, mushaf pages, rukus, manzils and sajdas for eight riwayas, with conversion between their ayah numberings.

A lot of care has gone into making the data correct. It is cross-checked against several recognised published sources, including the King Fahd Complex (KFGQPC) mushaf data, Tanzil, AlQuran Cloud and Quranpedia (see [Data sources and verification](#data-sources-and-verification)). The test suite covers 100% of the code, and verification scripts re-run the cross-checks against the sources.

|                   |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Project**       | [![Static Badge](https://img.shields.io/badge/Quran-Meta-brightgreen)](https://github.com/quran-center/quran-meta) [![Documentation](https://img.shields.io/badge/Documentation-blue)](https://quran-center.github.io/quran-meta/docs/) [![Live demo](https://img.shields.io/badge/Live-demo-0c6b5d)](https://quran-center.github.io/quran-meta/) [![Playground](https://img.shields.io/badge/Try-Playground-darkgreen)](https://play.vuejs.org/#eNrdVu9u2zYQfxVCKGAHsCQ3HlLUcLymXYGlgLOs3fpJQEtLtMyYojSScuIYeoLt6z7vFfcIOx5lhcpSb0C/FQFi8f787u7H45H74KKqom3Ngmkw06nilSGCyvw8CYxOgnkieVGVypA9UWw1ImlZVLVhGWnISpUFGYDroDMarI2p9DSO00xGNzpjgm9VJJmJZVXEr2pZplrHqpaGF9bNQy+YoSOy4jK7pjkbkZyZD7Wi6wXK0zVLNx+p4BkKL3Z07Yzt12X2eodiJ3pX33fZ/QZiGVrscE1X2g9pdhWDuK2jC+rQRgQg3OKqHDkLm8YTqAA4ix1tQBUsWgo1M3X1iMhEpqXUoLN45NzyOUPs+XByclBSCNrqXPz58BSUiRTMkAqSBOVhD2Y26flweELO5x1zQ4SPtlTUUJCFc98ngGIxUI3VeEBdiQc0n30f0aI4HIt8mfkgjjw/n97m/FdiN7BtHhpsgQ8Fy2MADoIpVaqFzj2cFmKfSEKM2rkP8lQ/fRHeejQkpSZdkyE7OUAo2GIlCUO1/dcKkgD+ZANu/c4wrKgENQxWhMzWz+c/2y4iuBXXgu5yVdYym8WgcRanZJoKqjV0UFfY92Rg2J0JFcsGZNoulpDlAFoMSyH7fdthTUNCbGIrwr5qGoA/dfCCLpkghwBLUaYbgmi6iM/IqpQGGjzjdeGkuaK78OV4fAjjOJhxCSyTbViUcNYBByMnAR4uWMq6WDJl+bDWQHsvHMGKWRYWGVmWKmMqHMMu+eGIXtOsvIWkiOIyD5+7Hy7hgLlPtJyA5apMaz1F2am/cLY9QcbzMjyz6MW0qxmyjh01MXLztTRZ5r/Akt2Mb4YkXGV8C/XxlderYHqo5NCywAq0YtfMth3B0eE5BCY067vlijEZvsDcO7JxniK164mF7IZaJGnBbOcPe1JL+Bvg0VgVLPTJqDsnaMD1gqUpHEc4YH//9efvC7bZUIlHDJZ/LGhGJR+4AzRpi4botesS/BZ8bufv1ALjoLbGIPQN8DReZmjTDtAnrGDWoYWdiD31LO4CzniRk6lWKfD02b91uRa04Km9dG9LtYnxrop5ARnp+NkeS24+Pdvb8E1Uyfxzu6duV91+tANo/qtmq1oQb1L9QA1th0hr9pAS5HmFvUzKFVlQec+FxkLsTRlBm7eyR0X13HC49L2c6JiTpbXvg5JjLnar+i4oOeYC29L3sIJjDj/y+2XfAyXHXN7XS3IhnCc0n+cKmgvxP/w39b8crcjzabtoFns3UjAK3LMoLGgFL7dSwnsQL7qkVcAbBmBdzCR49K6yuiQ4+vh78Hj1IhpHY+g0bWLrDLZu+MEt2kAiRsNTaMXzR2nYG50Lpn6qDIenUi8dKkR5+w5lRsH1fZDjNf+E/EbfuZSvFdNMbVkSdDpDFbx+nPrthyuYQZ4SJngtwPqI8j3Tpahtjs7sNYxvSNuzw2wvkVUYtb/ot3eGSX0oyiaKbKB9EsAD+82R0h/SnUTfeSx+2jJlMYHASXQWjUOVRi+t3OiPnQbk0SRo/gFo7w4s) [![GitHub License](https://img.shields.io/github/license/quran-center/quran-meta)](https://github.com/quran-center/quran-meta/blob/master/LICENSE) [![GitHub top language](https://img.shields.io/github/languages/top/quran-center/quran-meta)](https://github.com/quran-center/quran-meta) |
| **Package**       | [![NPM Version](https://img.shields.io/npm/v/quran-meta)](https://www.npmjs.com/package/quran-meta) [![npmx](https://img.shields.io/badge/npmx-quran--meta-0c6b5d)](https://npmx.dev/package/quran-meta) [![GitHub package.json version](https://img.shields.io/github/package-json/v/quran-center/quran-meta)](https://github.com/quran-center/quran-meta/blob/master/package.json) [![NPM Type Definitions](https://img.shields.io/npm/types/quran-meta)](https://npmpackage.info/package/quran-meta) [![Node version](https://img.shields.io/node/v/quran-meta)](https://www.npmjs.com/package/quran-meta) [![Module type](https://img.shields.io/badge/module-ESM%20only-informational)](https://www.npmjs.com/package/quran-meta)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| **Build & tests** | [![CI](https://github.com/quran-center/quran-meta/actions/workflows/ci.yml/badge.svg)](https://github.com/quran-center/quran-meta/actions/workflows/ci.yml) [![Docs site](https://github.com/quran-center/quran-meta/actions/workflows/pages.yml/badge.svg)](https://github.com/quran-center/quran-meta/actions/workflows/pages.yml) [![Quality Gate Status](https://sonarcloud.io/api/project_badges/measure?project=quran-center_quran-meta&metric=alert_status)](https://sonarcloud.io/summary/new_code?id=quran-center_quran-meta)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| **Usage**         | [![NPM Downloads](https://img.shields.io/npm/dy/quran-meta)](https://npm.chart.dev/quran-meta) [![jsDelivr hits](https://img.shields.io/jsdelivr/npm/hm/quran-meta)](https://www.jsdelivr.com/package/npm/quran-meta) [![GitHub Repo stars](https://img.shields.io/github/stars/quran-center/quran-meta)](https://github.com/quran-center/quran-meta) [![npms.io popularity](https://img.shields.io/npms-io/popularity-score/quran-meta)](https://npmpackage.info/package/quran-meta)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| **Scores**        | [![npms.io final](https://img.shields.io/npms-io/final-score/quran-meta)](https://npmpackage.info/package/quran-meta) [![npms.io quality](https://img.shields.io/npms-io/quality-score/quran-meta)](https://npmpackage.info/package/quran-meta) [![npms.io maintenance](https://img.shields.io/npms-io/maintenance-score/quran-meta)](https://npmpackage.info/package/quran-meta) [![GitHub last commit](https://img.shields.io/github/last-commit/quran-center/quran-meta)](https://github.com/quran-center/quran-meta/commits/master) [![GitHub issues](https://img.shields.io/github/issues/quran-center/quran-meta)](https://github.com/quran-center/quran-meta/issues)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| **Size**          | [![GitHub repo size](https://img.shields.io/github/repo-size/quran-center/quran-meta)](https://github.com/quran-center/quran-meta) [![GitHub code size in bytes](https://img.shields.io/github/languages/code-size/quran-center/quran-meta)](https://github.com/quran-center/quran-meta)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |

**[Live demo](https://quran-center.github.io/quran-meta/)** · **[Surah table](https://quran-center.github.io/quran-meta/surahs.html)** · **[Playground](https://play.vuejs.org/#eNrdVu9u2zYQfxVCKGAHsCQ3HlLUcLymXYGlgLOs3fpJQEtLtMyYojSScuIYeoLt6z7vFfcIOx5lhcpSb0C/FQFi8f787u7H45H74KKqom3Ngmkw06nilSGCyvw8CYxOgnkieVGVypA9UWw1ImlZVLVhGWnISpUFGYDroDMarI2p9DSO00xGNzpjgm9VJJmJZVXEr2pZplrHqpaGF9bNQy+YoSOy4jK7pjkbkZyZD7Wi6wXK0zVLNx+p4BkKL3Z07Yzt12X2eodiJ3pX33fZ/QZiGVrscE1X2g9pdhWDuK2jC+rQRgQg3OKqHDkLm8YTqAA4ix1tQBUsWgo1M3X1iMhEpqXUoLN45NzyOUPs+XByclBSCNrqXPz58BSUiRTMkAqSBOVhD2Y26flweELO5x1zQ4SPtlTUUJCFc98ngGIxUI3VeEBdiQc0n30f0aI4HIt8mfkgjjw/n97m/FdiN7BtHhpsgQ8Fy2MADoIpVaqFzj2cFmKfSEKM2rkP8lQ/fRHeejQkpSZdkyE7OUAo2GIlCUO1/dcKkgD+ZANu/c4wrKgENQxWhMzWz+c/2y4iuBXXgu5yVdYym8WgcRanZJoKqjV0UFfY92Rg2J0JFcsGZNoulpDlAFoMSyH7fdthTUNCbGIrwr5qGoA/dfCCLpkghwBLUaYbgmi6iM/IqpQGGjzjdeGkuaK78OV4fAjjOJhxCSyTbViUcNYBByMnAR4uWMq6WDJl+bDWQHsvHMGKWRYWGVmWKmMqHMMu+eGIXtOsvIWkiOIyD5+7Hy7hgLlPtJyA5apMaz1F2am/cLY9QcbzMjyz6MW0qxmyjh01MXLztTRZ5r/Akt2Mb4YkXGV8C/XxlderYHqo5NCywAq0YtfMth3B0eE5BCY067vlijEZvsDcO7JxniK164mF7IZaJGnBbOcPe1JL+Bvg0VgVLPTJqDsnaMD1gqUpHEc4YH//9efvC7bZUIlHDJZ/LGhGJR+4AzRpi4botesS/BZ8bufv1ALjoLbGIPQN8DReZmjTDtAnrGDWoYWdiD31LO4CzniRk6lWKfD02b91uRa04Km9dG9LtYnxrop5ARnp+NkeS24+Pdvb8E1Uyfxzu6duV91+tANo/qtmq1oQb1L9QA1th0hr9pAS5HmFvUzKFVlQec+FxkLsTRlBm7eyR0X13HC49L2c6JiTpbXvg5JjLnar+i4oOeYC29L3sIJjDj/y+2XfAyXHXN7XS3IhnCc0n+cKmgvxP/w39b8crcjzabtoFns3UjAK3LMoLGgFL7dSwnsQL7qkVcAbBmBdzCR49K6yuiQ4+vh78Hj1IhpHY+g0bWLrDLZu+MEt2kAiRsNTaMXzR2nYG50Lpn6qDIenUi8dKkR5+w5lRsH1fZDjNf+E/EbfuZSvFdNMbVkSdDpDFbx+nPrthyuYQZ4SJngtwPqI8j3Tpahtjs7sNYxvSNuzw2wvkVUYtb/ot3eGSX0oyiaKbKB9EsAD+82R0h/SnUTfeSx+2jJlMYHASXQWjUOVRi+t3OiPnQbk0SRo/gFo7w4s)** · **[API reference](https://quran-center.github.io/quran-meta/docs/)** · **[Changelog](./CHANGELOG.md)**

## Features

- **Eight riwayas**: Hafs, Shuba, Warsh, Qalun, Douri, Sousi, Bazzi and Qunbul, each with its own tree-shakeable entry point.
- **Every division of the mushaf**: juz, hizb, rub' al-hizb, thumun al-hizb (Warsh, Qalun, Douri, Sousi), pages, rukus, manzils and sajdas.
- **Riwaya conversion**: find the ayah in Warsh that holds the text of Hafs 2:255, and the other way round.
- **Iteration**: walk every ayah of a page, juz, ruku or any other part.
- **Parsing and formatting**: `"2:255"` and `"1:1-7"` to tuples and back.
- **Page layouts**: the 13, 15 and 16-line Indo-Pak mushafs and the Madinah mushaf of 1421 AH in `quran-meta/layouts`.
- **Reading plans**: finish in 30 days, or any number, by page, juz, ruku or any other part.
- **Your own data**: swap in your own page, juz or ruku divisions with `customizeRiwaya`.
- **Surah names in 22 languages**: English and Arabic in the main entry, the rest in `quran-meta/i18n`, bundled one language at a time.
- **Typed to the range**: `Surah` is `1 | 2 | ... | 114`, `Juz` is `1 ... 30`, with type guards and assertion functions.
- **Zero dependencies**, ESM, works in browsers, Node, Deno and Bun.

## Install

```sh
npm i quran-meta     # or: pnpm add quran-meta / yarn add quran-meta / bun add quran-meta
```

The package is ESM-only and needs Node 22 or newer. On Node 22.12+ `require("quran-meta")` also works, since Node can `require()` ES modules.

For CommonJS on older Node versions, stay on v6: `npm i quran-meta@6` installs [6.1.1](https://www.npmjs.com/package/quran-meta/v/6.1.1), which has a CommonJS build of its main entry, so `const { quran, createWarsh } = require("quran-meta")` works there. Its riwaya subpaths (`quran-meta/hafs`, ...) are ESM-only, so use `createWarsh()` and friends from the main entry instead.

In the browser without a bundler:

```html
<!-- ES module -->
<script type="module">
  import { quran } from "https://cdn.jsdelivr.net/npm/quran-meta/+esm"
  console.log(quran.getSurahMeta(2).ayahCount) // 286
</script>

<!-- Classic script, exposes window.quranMeta -->
<script src="https://cdn.jsdelivr.net/npm/quran-meta"></script>
<script>
  console.log(quranMeta.meta.numAyahs) // 6236
</script>

<!-- Optional: surah names in every language, exposes window.quranMetaI18n -->
<script src="https://cdn.jsdelivr.net/npm/quran-meta/dist/quran-meta-i18n.iife.js"></script>
<script>
  console.log(quranMetaI18n.getSurahName(2, quranMetaI18n.surahNamesFr)) // ["Al Baqarah", "La vache"]
</script>
```

## Quick start

Import from the entry point of the riwaya you need. Functions come with that riwaya's data already bound, and only that riwaya ends up in your bundle.

```ts
import { findJuz, findPage, getAyahMeta, getSurahMeta, meta, nextAyah, quran } from "quran-meta/hafs"

meta.numAyahs // 6236
findJuz(2, 142) // 2
findPage(2, 255) // 42
getSurahMeta(2).ayahCount // 286
getAyahMeta(262) // { surah: 2, ayah: 255, juz: 3, page: 42, hizbId: 5, rubAlHizbId: 17, ruku: 35, isSajdahAyah: false, ... }

nextAyah(1, 7) // [2, 1]
nextAyah(114, 6) // [1, 1], wraps around by default
nextAyah(114, 6, { wrap: false }) // undefined

// The same API as a class
quran.getSurahMeta(2).name // "البَقَرَة"
```

The entry points are `quran-meta/hafs`, `/shuba`, `/warsh`, `/qalun`, `/douri`, `/sousi`, `/bazzi` and `/qunbul`. Each exports `meta`, the raw lists (`PageList`, `JuzList`, ...), all functions, `create<Riwaya>()` and a ready-made `quran` instance.

The root `quran-meta` entry has the riwaya-agnostic functions, which take the riwaya data as their last argument. Use it when you work with several riwayas at once:

```ts
import { QuranRiwaya, findJuz, getListsOfRiwaya } from "quran-meta"

const warsh = getListsOfRiwaya("Warsh")
findJuz(2, 142, warsh)

const qalun = QuranRiwaya.create(getListsOfRiwaya("Qalun"))
qalun.findThumunAlHizb(2, 1) // Warsh, Qalun, Douri and Sousi only, other riwayas get a type error
```

## Supported riwayas

| Riwaya | Narrated from (qari) | Entry point         | Ayahs | Sajdas |
| ------ | -------------------- | ------------------- | ----- | ------ |
| Hafs   | 'Asim                | `quran-meta/hafs`   | 6236  | 15     |
| Shuba  | 'Asim                | `quran-meta/shuba`  | 6236  | 15     |
| Warsh  | Nafi'                | `quran-meta/warsh`  | 6214  | 14     |
| Qalun  | Nafi'                | `quran-meta/qalun`  | 6214  | 12     |
| Douri  | Abu 'Amr             | `quran-meta/douri`  | 6217  | 15     |
| Sousi  | Abu 'Amr             | `quran-meta/sousi`  | 6217  | 15     |
| Bazzi  | Ibn Kathir           | `quran-meta/bazzi`  | 6221  | 15     |
| Qunbul | Ibn Kathir           | `quran-meta/qunbul` | 6221  | 15     |

All riwayas have surah, juz, hizb, rub' al-hizb, page, ruku, manzil and sajda data. Warsh, Qalun, Douri and Sousi also have thumun al-hizb (480 eighths). See [VisualQuran](https://visualquran.com/riwayas) for background on the riwayas.

## Guide

### Converting between riwayas

Riwayas follow different ayah counting traditions, so the same text can have different numbers. In Hafs `الم` is ayah 2:1 on its own; in Warsh it opens 2:1 together with what Hafs numbers 2:2. Ayat al-Kursi (Hafs 2:255) is two ayahs in Warsh.

```ts
import { convertAyah, convertAyahSpan } from "quran-meta"

convertAyah(2, 255, "Hafs", "Warsh") // [2, 253], the Warsh ayah where Hafs 2:255 starts
convertAyahSpan(2, 255, "Hafs", "Warsh") // [2, [253, 254]], every Warsh ayah sharing its text
convertAyah(1, 1, "Warsh", "Hafs") // [1, 2], Warsh does not count the basmala

// From a riwaya entry point the source riwaya is implied
import { convertAyahTo } from "quran-meta/warsh"
convertAyahTo(2, 253, "Hafs") // [2, 255]
```

The conversion table is generated by aligning the text of each riwaya with the Hafs text (KFQC data, quranpedia for Bazzi and Qunbul) and is checked against the ayah counts of every riwaya. Riwayas from the same qari (Warsh/Qalun, Douri/Sousi, Bazzi/Qunbul, Hafs/Shuba) come out identical, which is a useful cross-check since Warsh and Qalun come from separate source files.

### Iterating over a part

```ts
import { ayahsInPage, ayahsInPart, getPartRange } from "quran-meta/hafs"

for (const [surah, ayah] of ayahsInPage(604)) {
  // 112:1 ... 114:6
}
const juzAmma = [...ayahsInPart("juz", 30)] // 564 [surah, ayah] pairs
getPartRange("ruku", 1) // [1, 7], first and last ayah id
```

Part types are `"surah"`, `"juz"`, `"rubAlHizb"`, `"thumunAlHizb"`, `"page"`, `"manzil"` and `"ruku"`.

### Parsing and formatting references

```ts
import { ayahStringSplitter, formatSurahAyah, formatAyahId, surahStringParser } from "quran-meta/hafs"

ayahStringSplitter("2:255") // [2, 255]
ayahStringSplitter("18:1-10") // [18, [1, 10]]
ayahStringSplitter("2:280-290") // throws RangeError, Al-Baqarah has 286 ayahs
ayahStringSplitter("2:255abc") // throws TypeError, pass false as second argument to allow extra text
formatSurahAyah([18, [1, 10]]) // "18:1-10"
formatAyahId(262) // "2:255"
surahStringParser("36") // 36
```

### Surah names

The main entry has English and Arabic. The other languages are in `quran-meta/i18n`, one table per language, and your bundle gets only the tables you import:

```ts
import { getSurahName, surahNamesAr } from "quran-meta"
import { surahNamesFr } from "quran-meta/i18n"

getSurahName(2) // ["Al-Baqara", "The Cow"]
getSurahName(2, surahNamesAr) // ["البَقَرَة", "البقرة"], with and without tashkeel
getSurahName(1, surahNamesFr) // ["Al Fâtiha", "L'ouverture"]
```

Each entry is `[transliteration, translation]`. Arabic holds the name with and without tashkeel instead, and Malayalam the Latin transliteration and the name in Malayalam script.

To pick the language at runtime, load it on demand. Each language is its own chunk, and only the one you ask for is downloaded:

```ts
import { getSurahName } from "quran-meta"
import { getSurahNamesAsync, languages } from "quran-meta/i18n/async"

languages // ["en", "ar", "az", "ru", "tr", "uz", "kk", "fr", "lt", "tg", "ky", "bs", "bn", "es", "id", "it", "ml", "ms", "nl", "sv", "ur", "zh"]
getSurahName(2, await getSurahNamesAsync("ru")) // ["Аль-Бакара", "Корова"]
```

`getSurahNames(lang)` and `surahNames` from `quran-meta/i18n` also take the language at runtime, but they bundle all 22.

### Validation and types

Every number type is a union of its valid values, so `Surah` is `1 | 2 | ... | 114`. Type guards narrow `unknown` input and assertion functions throw on bad input:

```ts
import { checkValidSurahAyah, getAyahCountInSurah, isValidSurah } from "quran-meta/hafs"

function handle(input: unknown) {
  if (isValidSurah(input)) {
    getAyahCountInSurah(input) // input is Surah here
  }
}

const ayah: unknown = 255
checkValidSurahAyah(2, ayah) // throws RangeError unless 2:ayah exists; afterwards ayah is AyahNo
```

### Reading plans

```ts
import { countPartsInRange, createReadingPlan } from "quran-meta/hafs"

const plan = createReadingPlan({ days: 30 }) // by page
plan[0] // { day: 1, first: [1, 1], last: [2, 134], firstPart: 1, lastPart: 20, pages: 20, firstAyahId: 1, lastAyahId: 141 }

createReadingPlan({ days: 30, unit: "ruku" }) // every day ends with a ruku
createReadingPlan({ days: 10, from: 2251 }) // catch up: from the next unread ayah, over the days left

countPartsInRange(1, 74, "juz") // 0.5
```

A day ends at the end of a unit, the one nearest to an equal share of the pages. Thirty days by ruku are therefore 19 to 21 pages each, although some rukus are many times longer than others. There must be at least as many units as days: 60 days by juz throws a `RangeError`.

### Page layouts

The built-in pages are those of the 604-page Madinah mushaf. Others are in `quran-meta/layouts`, all in the Hafs numbering:

| Layout         | Print                          | Pages | Ayahs run on to the next page |
| -------------- | ------------------------------ | ----- | ----------------------------- |
| `madinah1421`  | Madinah 1421 AH                | 604   | no                            |
| `indopak15`    | Indo-Pak 15 lines, Qudratullah | 610   | no                            |
| `indopak16`    | Indo-Pak 16 lines, Taj Company | 548   | yes                           |
| `indopak13`    | Indo-Pak 13 lines, Qudratullah | 849   | yes                           |
| `indopak13Taj` | Indo-Pak 13 lines, Taj Company | 847   | yes                           |

```ts
import { QuranRiwaya, customizeRiwaya, getListsOfRiwaya } from "quran-meta"
import { findPagesOfAyah, getPageAyahs, indopak13, indopak15 } from "quran-meta/layouts"

const quran = QuranRiwaya.create(customizeRiwaya(getListsOfRiwaya("Hafs"), { PageList: indopak15.PageList }))
quran.meta.numPages // 610
quran.findPage(114, 1) // 610
quran.createReadingPlan({ days: 30 }) // in pages of this mushaf

findPagesOfAyah(289, indopak13) // [63, 65], 2:282 is on three pages
getPageAyahs(64, indopak13) // { range: [289, 289], startsMidAyah: true, endsMidAyah: true }
```

An ayah counts as on the page it begins on, so `findPage` and `getPageMeta` ignore the rest of an ayah that runs on. `findPagesOfAyah` and `getPageAyahs` include it.

### Custom data

`customizeRiwaya` starts from a built-in riwaya, replaces some lists and recalculates the counts in `meta`. It takes your own page, juz or ruku divisions as well as the layouts above:

```ts
import { customizeRiwaya, getListsOfRiwaya } from "quran-meta"

// Boundary lists hold the first ayah id of each part: [0, part1, part2, ..., numAyahs + 1]
const custom = customizeRiwaya(getListsOfRiwaya("Hafs"), { RukuList: myRukuList })
custom.meta.numRukus // the length of your ruku list
```

The result is checked with `validateRiwayaData`, which you can also call yourself; it reports lists that are out of order, do not start at ayah 1 or do not end after the last ayah.

## API reference

The full reference is at **[quran-center.github.io/quran-meta/docs](https://quran-center.github.io/quran-meta/docs/)**, grouped by topic: class API, surah and ayah, navigation, juz, page, page layouts, hizb, manzil and ruku, ranges and iteration, parsing and formatting, validation, riwaya conversion, riwaya data and surah names.

## Upgrading from v6

- The package is **ESM-only**. `lib_cjs/` and `lib_es/` are gone. On Node 22.12+ `require("quran-meta")` still works; for CommonJS on older Node versions, stay on [`quran-meta@6`](https://www.npmjs.com/package/quran-meta/v/6.1.1) (see [Install](#install)). The IIFE bundle is now `dist/quran-meta.iife.js` and is minified; the separate `.min.js` builds are gone (jsDelivr serves minified files on request).
- Node 22 or newer is required.
- In the root functional API, `ayah` is now a required argument of `findJuz`, `findJuzMetaBySurah`, `findManzil`, `findPage`, `findRubAlHizb` and `findThumunAlHizb` (it used to default to 1 before the `lists` argument). Riwaya entry points and the class keep the default.
- The Qalun entry exports `QalunLists` instead of `riwayaLists`, like every other entry.
- `QuranRiwaya` thumun al-hizb methods exist at the type level only on instances of riwayas that have the data (Warsh, Qalun, Douri and Sousi) and no longer claim to return `null`.
- `ayahStringSplitter` now checks both ends of a range against the surah (`"2:280-290"` used to pass).
- `languages` (and the `Lang` type) gained Arabic and ten more languages, so code that builds a `SurahNamesI18n` object needs entries for them.
- Deprecated, still working until the next major: `findPagebyAyahId` is now `findPageByAyahId`, and `SurahJuzMeta.leftjuz` is now `leftJuz`.
- Surah names other than English and Arabic, `surahNames`, `getSurahNames`, `languages` and the `Lang` and `SurahNamesI18n` types moved from `quran-meta` to `quran-meta/i18n` (`languages` is also in `quran-meta/i18n/async`), so the main entry no longer carries every language. For a classic `<script>`, they are in `dist/quran-meta-i18n.iife.js`, which exposes `window.quranMetaI18n`.

## Terminology

- **Surah**: a chapter of the Quran. There are 114.
- **Ayah**: a verse, numbered within its surah.
- **AyahId**: the position of an ayah counted from the start of the Quran (1 to 6236 in Hafs), independent of the surah.
- **Juz**: one of 30 parts of roughly equal length. [More](https://en.wikipedia.org/wiki/Juz%27)
- **Hizb**: half a juz, 60 in total.
- **Rub' al-hizb (maqra)**: a quarter of a hizb, 240 in total, marked in most mushafs with **۞**. [More](https://en.wikipedia.org/wiki/Rub_el_Hizb)
- **Thumun al-hizb**: an eighth of a hizb, 480 in total, used in North African mushafs. Available here for Warsh, Qalun, Douri and Sousi.
- **Manzil**: one of 7 portions for reading the Quran in a week. [More](https://en.wikipedia.org/wiki/Manzil)
- **Page**: a page of the mushaf. The built-in data follows the 604-page Madinah mushaf for each riwaya. [Other layouts](#page-layouts) are available.
- **Sajdah**: an ayah of prostration. Hafs has 15.
- **Ruku**: a thematic section of a surah, marked with **ع**. Hafs has 556.
- **Qira'at and riwayat**: the ten recognised readings are each named after a qari, and each is transmitted through riwayat (narrations). Hafs from 'Asim is the most widely used; Warsh and Qalun from Nafi' are common in North and West Africa. The differences are mostly pronunciation and a few word forms, but they also change how ayahs are counted. [More](https://en.wikipedia.org/wiki/Qira%27at)

## Data sources and verification

The lists are generated from one source and checked against the others; where the sources disagree, the difference is either fixed or documented. The test suite has 100% statement, branch, function and line coverage, and CI fails if any of it drops.

`pnpm verify` checks the lists against these sources, and `pnpm verify:lists` cross-checks them against the quranpedia dumps they were generated from. Both run in CI and fail on any difference that is not recorded, with a reason, in [accepted-differences.json](examples/data-check/accepted-differences.json). Corrections to the sources are documented in the [data verification notes](examples/data-check/NOTES.md):

- `qcloud-meta.json`: [AlQuran Cloud API metadata](https://api.alquran.cloud/v1/meta)
- `tanzil-data.js`: [Tanzil.net metadata](https://tanzil.net/res/text/metadata/quran-data.js)
- `quran-api.json`: [Quran API metadata](https://cdn.jsdelivr.net/gh/fawazahmed0/quran-api/info.json)
- `hafsData_v2-0.json`, `hafs_smart_v8.json`: [KFGQPC Hafs font data](https://download.qurancomplex.gov.sa/resources_dev/UthmanicHafs_v2-0.zip)
- `SousiData_v2-0.json`: [KFGQPC Sousi font data](https://download.qurancomplex.gov.sa/resources_dev/UthmanicSousi_v2-0.zip)
- `DouriData_v2-0.json`: [KFGQPC Douri font data](https://download.qurancomplex.gov.sa/resources_dev/UthmanicDouri_v2-0.zip)
- `QalounData_v2-1.json`: [KFGQPC Qaloun font data](https://download.qurancomplex.gov.sa/resources_dev/UthmanicQaloun_v2-1.zip)
- `shubaData_v2-0.json`: [KFGQPC Shuba font data](https://download.qurancomplex.gov.sa/resources_dev/UthmanicShuba_v2-0.zip)
- `warshData_v2-1.json`: [KFGQPC Warsh font data](https://download.qurancomplex.gov.sa/resources_dev/UthmanicWarsh_v2-1.zip)
- `data/quranpedia/*.json`: [quranpedia.net](https://quranpedia.net) dumps for all eight riwayas, the source of the generated lists in `src/lists/`
- `muhammadi-eighths.json`: eighths of the Moroccan Muhammadi mushaf (Warsh), from [nuralhifz-data](https://github.com/smartmaker-devs/nuralhifz-data) (CC BY 4.0)

KFQC publishes no data for Bazzi and Qunbul, so their lists are checked against each other (both are from Ibn Kathir and must match). The licence terms of each source are in [DATA_LICENSES.md](DATA_LICENSES.md).

The page layouts come from the [Quranic Universal Library](https://qul.tarteel.ai/resources/mushaf-layout) (`data/qul/*.json`) and are generated by `examples/data-check/generate-page-layouts.ts`. Its Madinah 1405 AH layout has exactly the pages of the built-in Hafs list. The Madinah 1421 AH, 15-line and 16-line layouts match the Quran.com API on every page (`--api`). For the two 13-line layouts no second source was found, so they are not cross-checked.

Surah names in Bengali, Chinese, Dutch, Indonesian, Italian, Malay, Malayalam, Spanish, Swedish and Urdu come from the [Quran.com API](https://api.quran.com/api/v4/chapters?language=it) and are generated by `examples/data-check/generate-surah-names.ts`, which also compares them with the API when run with `--check`. Quran.com has no transliterations in these languages, so their first element is the Latin transliteration.

## Development

```sh
pnpm install
pnpm check          # format, lint, types, generated files and tests, the same as CI
pnpm dev            # tests in watch mode
pnpm coverage       # tests with a coverage report, fails below 100%
pnpm build          # dist/ via tsdown
pnpm check:dist     # load every built entry point and <script> bundle
pnpm generate       # regenerate the riwaya entry points and the conversion table
pnpm docs:site      # build the landing page and API reference into _site/
pnpm verify         # check the data against external sources
```

Riwaya entry points (`src/hafs.ts`, ...) are generated by `scripts/generate-entries.ts` and the conversion table by `examples/data-check/generate-ayah-map.ts`; CI fails if either is out of date. A pre-commit hook (installed by `pnpm install`) runs formatting, lint, type and test checks.

## Projects using quran-meta

- [Koran Center](https://koran.center): a web application for reading and studying the Quran.
- [Visual Quran](https://visual.koran.center/): interactive visualisations of the structure of the Quran.

## Demos

- [Live demo](https://quran-center.github.io/quran-meta/): look up any ayah in any riwaya and see it converted to the others.
- [Surah table](https://quran-center.github.io/quran-meta/surahs.html): all 114 surahs with their metadata in any riwaya, with surah names in any of the supported languages.
- [Playground](https://play.vuejs.org/#eNrdVu9u2zYQfxVCKGAHsCQ3HlLUcLymXYGlgLOs3fpJQEtLtMyYojSScuIYeoLt6z7vFfcIOx5lhcpSb0C/FQFi8f787u7H45H74KKqom3Ngmkw06nilSGCyvw8CYxOgnkieVGVypA9UWw1ImlZVLVhGWnISpUFGYDroDMarI2p9DSO00xGNzpjgm9VJJmJZVXEr2pZplrHqpaGF9bNQy+YoSOy4jK7pjkbkZyZD7Wi6wXK0zVLNx+p4BkKL3Z07Yzt12X2eodiJ3pX33fZ/QZiGVrscE1X2g9pdhWDuK2jC+rQRgQg3OKqHDkLm8YTqAA4ix1tQBUsWgo1M3X1iMhEpqXUoLN45NzyOUPs+XByclBSCNrqXPz58BSUiRTMkAqSBOVhD2Y26flweELO5x1zQ4SPtlTUUJCFc98ngGIxUI3VeEBdiQc0n30f0aI4HIt8mfkgjjw/n97m/FdiN7BtHhpsgQ8Fy2MADoIpVaqFzj2cFmKfSEKM2rkP8lQ/fRHeejQkpSZdkyE7OUAo2GIlCUO1/dcKkgD+ZANu/c4wrKgENQxWhMzWz+c/2y4iuBXXgu5yVdYym8WgcRanZJoKqjV0UFfY92Rg2J0JFcsGZNoulpDlAFoMSyH7fdthTUNCbGIrwr5qGoA/dfCCLpkghwBLUaYbgmi6iM/IqpQGGjzjdeGkuaK78OV4fAjjOJhxCSyTbViUcNYBByMnAR4uWMq6WDJl+bDWQHsvHMGKWRYWGVmWKmMqHMMu+eGIXtOsvIWkiOIyD5+7Hy7hgLlPtJyA5apMaz1F2am/cLY9QcbzMjyz6MW0qxmyjh01MXLztTRZ5r/Akt2Mb4YkXGV8C/XxlderYHqo5NCywAq0YtfMth3B0eE5BCY067vlijEZvsDcO7JxniK164mF7IZaJGnBbOcPe1JL+Bvg0VgVLPTJqDsnaMD1gqUpHEc4YH//9efvC7bZUIlHDJZ/LGhGJR+4AzRpi4botesS/BZ8bufv1ALjoLbGIPQN8DReZmjTDtAnrGDWoYWdiD31LO4CzniRk6lWKfD02b91uRa04Km9dG9LtYnxrop5ARnp+NkeS24+Pdvb8E1Uyfxzu6duV91+tANo/qtmq1oQb1L9QA1th0hr9pAS5HmFvUzKFVlQec+FxkLsTRlBm7eyR0X13HC49L2c6JiTpbXvg5JjLnar+i4oOeYC29L3sIJjDj/y+2XfAyXHXN7XS3IhnCc0n+cKmgvxP/w39b8crcjzabtoFns3UjAK3LMoLGgFL7dSwnsQL7qkVcAbBmBdzCR49K6yuiQ4+vh78Hj1IhpHY+g0bWLrDLZu+MEt2kAiRsNTaMXzR2nYG50Lpn6qDIenUi8dKkR5+w5lRsH1fZDjNf+E/EbfuZSvFdNMbVkSdDpDFbx+nPrthyuYQZ4SJngtwPqI8j3Tpahtjs7sNYxvSNuzw2wvkVUYtb/ot3eGSX0oyiaKbKB9EsAD+82R0h/SnUTfeSx+2jJlMYHASXQWjUOVRi+t3OiPnQbk0SRo/gFo7w4s): a Vue app built on quran-meta that you can edit in the browser and see the result as you type, nothing to install.
- [Quran Meta Visualiser ESM Alpine 3](https://codesandbox.io/p/sandbox/quran-visualiser-esm-alpine-3-q89frt): interactive charts of the Quran's structure with Alpine.js 3 and Chart.js 4.
- [Quran Meta Visualiser ES module version](https://codesandbox.io/s/quran-visualiser-es-module-f0sq0): the Alpine.js 2 and Chart.js 2 version.

![Demo image](https://raw.githubusercontent.com/quran-center/quran-meta/master/examples/demo-quran-visualiser.jpg)

## References

- [Tanzil.net](https://tanzil.net)
- [Quran.com JS API](https://github.com/quran/api-js), [Quran.com API](https://api-docs.quran.com/): source of the surah names in Bengali, Chinese, Dutch, Indonesian, Italian, Malay, Malayalam, Spanish, Swedish and Urdu
- [AlQuran Cloud](https://alquran.cloud/api)
- [KFQC data](https://qurancomplex.gov.sa/en/techquran/dev/)
- [Quranpedia](https://quranpedia.net)
- [Quranic Universal Library](https://qul.tarteel.ai): source of the page layouts

## License

The code is MIT. The data comes from third-party sources with their own terms, see [DATA_LICENSES.md](DATA_LICENSES.md).
