/**
 * Page layout generator.
 *
 * Reads the mushaf layouts in data/qul/ (which word of which ayah starts each line of each
 * page, from https://qul.tarteel.ai/resources/mushaf-layout) and writes src/layouts/*.ts: the
 * first ayah to begin on each page, and the pages that open in the middle of an ayah.
 *
 * Generation fails if a layout's lines are out of order, a page has no text or a surah does
 * not start where Hafs has it. The 1405 AH Madinah layout is not generated: its pages must be
 * exactly those of HafsLists, which shows that the source and this conversion can be trusted.
 *
 * Usage:
 *   pnpx jiti examples/data-check/generate-page-layouts.ts [--check] [--api]
 *
 *   --check   compare against src/layouts/*.ts instead of writing them
 *   --api     also compare with the pages of the Quran.com API, for the layouts it has. Its
 *             answers are not stored, its terms do not allow that
 */

import { execFileSync } from "node:child_process"
import { existsSync, readFileSync, writeFileSync } from "node:fs"
import { createRequire } from "node:module"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"
import { HafsLists } from "../../src/lists/HafsLists"
import type { PageLayoutId } from "../../src/layouts/types"

const here = dirname(fileURLToPath(import.meta.url))
const layoutsDir = join(here, "..", "..", "src", "layouts")
const scriptRef = "examples/data-check/generate-page-layouts.ts"

interface LayoutConfig {
  /** File in data/qul/ */
  file: string
  id: PageLayoutId
  name: string
  /** Name of the exported constant and of its module */
  exportName: string
  doc: string
  /** The page of the layout at https://qul.tarteel.ai/resources/mushaf-layout/ */
  source: string
  /** Number of the mushaf in the Quran.com API, where it has the layout */
  api?: number
}

const layouts: LayoutConfig[] = [
  {
    api: 1,
    doc: "The Madinah mushaf of 1421 AH (KFGQPC V2), 604 pages of 15 lines. 25 pages start at another ayah than in the 1405 AH print, the built-in one.",
    exportName: "madinah1421",
    file: "madani-v2",
    id: "madinah-1421",
    name: "Madinah 1421 AH",
    source: "kfgqpc-v2-layout-1421h-print"
  },
  {
    api: 6,
    doc: "The 15-line Indo-Pak mushaf of Qudratullah, 610 pages. Every page ends with an ayah.",
    exportName: "indopak15",
    file: "indopak-15",
    id: "indopak-15",
    name: "Indo-Pak 15 lines, Qudratullah",
    source: "indopak-15-lines-layout-qudratullah"
  },
  {
    api: 7,
    doc: "The 16-line Indo-Pak mushaf of the Taj Company, 548 pages. Ayahs run on to the next page.",
    exportName: "indopak16",
    file: "indopak-16",
    id: "indopak-16",
    name: "Indo-Pak 16 lines, Taj Company",
    source: "indopak-16-lines-layout-taj-company"
  },
  {
    doc: "The 13-line Indo-Pak mushaf of Qudratullah, 849 pages. Ayahs run on to the next page, and none begins on page 64. Only one source was found, so it is not cross-checked.",
    exportName: "indopak13",
    file: "indopak-13",
    id: "indopak-13",
    name: "Indo-Pak 13 lines, Qudratullah",
    source: "indopak-13-lines-layout-qudratullah"
  },
  {
    doc: "The 13-line Indo-Pak mushaf of the Taj Company, 847 pages. Ayahs run on to the next page. Only one source was found, so it is not cross-checked.",
    exportName: "indopak13Taj",
    file: "indopak-13-taj",
    id: "indopak-13-taj",
    name: "Indo-Pak 13 lines, Taj Company",
    source: "indopak-13-lines-layout-taj-company"
  }
]

/** `[-surah]` is a surah's name, `[0]` the basmala, `[ayahId, word, centered?]` the start of a text line */
type Line = [number] | [ayahId: number, word: number, centered?: 1]

interface QulLayout {
  lines: number
  p: Line[][]
  pages: number
}

interface Pages {
  ContinuedPages: number[]
  PageList: number[]
  linesPerPage: number
}

const { SurahList, meta } = HafsLists

function readPages(file: string): Pages {
  const layout = JSON.parse(readFileSync(join(here, "data", "qul", `${file}.json`), "utf8")) as QulLayout
  const PageList = [0]
  const ContinuedPages: number[] = []
  const fail = (page: number, message: string): never => {
    throw new Error(`${file} page ${page}: ${message}`)
  }

  if (layout.p.length !== layout.pages) {
    throw new Error(`${file}: ${layout.p.length} pages, its header says ${layout.pages}`)
  }

  let previous: [ayahId: number, word: number] = [0, 0]
  let surah = 0
  /** A surah name is waiting for the surah's first line */
  let isNamed = false
  layout.p.forEach((lines, i) => {
    const page = i + 1
    if (lines.length > layout.lines) {
      fail(page, `${lines.length} lines, more than ${layout.lines}`)
    }
    let isFirst = true
    for (const line of lines) {
      const [ayahId, word] = line
      if (word === undefined) {
        if (ayahId !== 0) {
          surah++
          isNamed = true
          if (ayahId !== -surah) {
            fail(page, `surah ${-ayahId}, expected ${surah}`)
          }
        }
        continue
      }
      const inOrder = ayahId > previous[0] || (ayahId === previous[0] && word > previous[1])
      if (!inOrder || ayahId > meta.numAyahs) {
        fail(page, `a line starts at ${ayahId}:${word}, after ${previous.join(":")}`)
      }
      if (isNamed && (ayahId !== SurahList[surah][0] || word !== 0)) {
        fail(page, `surah ${surah} starts at ${ayahId}:${word}`)
      }
      isNamed = false
      previous = [ayahId, word]
      if (isFirst) {
        PageList.push(word === 0 ? ayahId : ayahId + 1)
        if (word > 0) {
          ContinuedPages.push(page)
        }
        isFirst = false
      }
    }
    if (isFirst) {
      fail(page, "no text")
    }
  })
  if (surah !== meta.numSurahs) {
    throw new Error(`${file}: ${surah} surahs`)
  }
  PageList.push(meta.numAyahs + 1)
  return { ContinuedPages, PageList, linesPerPage: layout.lines }
}

// Run oxfmt's JS entry with node: node_modules/.bin/oxfmt is a shell script that Windows cannot spawn
const oxfmt = join(dirname(createRequire(import.meta.url).resolve("oxfmt/package.json")), "bin/oxfmt")

function renderModule(config: LayoutConfig, pages: Pages): string {
  const source = `import type { PageLayout } from "./types"

// Generated by ${scriptRef} from examples/data-check/data/qul/${config.file}.json - do not edit by hand.

/**
 * ${config.doc}
 *
 * Source: https://qul.tarteel.ai/resources/mushaf-layout/${config.source}
 *
 * @category Page Layouts
 */
export const ${config.exportName}: PageLayout = {
  id: ${JSON.stringify(config.id)},
  name: ${JSON.stringify(config.name)},
  linesPerPage: ${pages.linesPerPage},
  numPages: ${pages.PageList.length - 2},
  PageList: ${JSON.stringify(pages.PageList)},
  ContinuedPages: ${JSON.stringify(pages.ContinuedPages)}
}
`
  const file = join(layoutsDir, `${config.exportName}.ts`)
  return execFileSync(process.execPath, [oxfmt, "--stdin-filepath", file], { input: source }).toString()
}

/** Compares with the first ayah that has text on each page, which is what the API gives */
async function compareWithApi(name: string, mushaf: number, pages: Pages): Promise<number> {
  const url = `https://api.qurancdn.com/api/qdc/pages?mushaf=${mushaf}`
  const res = await fetch(url)
  if (!res.ok) {
    throw new Error(`${url}: HTTP ${res.status}`)
  }
  const { pages: theirs } = (await res.json()) as { pages: { first_verse_id: number; page_number: number }[] }
  const continued = new Set(pages.ContinuedPages)
  const ours = new Map(
    pages.PageList.slice(1, -1).map((ayahId, i) => [i + 1, continued.has(i + 1) ? ayahId - 1 : ayahId])
  )
  const wrong = theirs.filter((p) => ours.get(p.page_number) !== p.first_verse_id)
  for (const p of wrong) {
    console.error(`${name} page ${p.page_number}: ${ours.get(p.page_number)}, Quran.com has ${p.first_verse_id}`)
  }
  if (theirs.length !== ours.size) {
    console.error(`${name}: ${ours.size} pages, Quran.com has ${theirs.length}`)
    return wrong.length + 1
  }
  if (wrong.length === 0) {
    console.log(`${name}: all ${ours.size} pages match Quran.com`)
  }
  return wrong.length
}

async function main(): Promise<void> {
  const check = process.argv.includes("--check")
  const api = process.argv.includes("--api")
  let problems = 0

  const madinah1405 = readPages("madani-v1")
  if (
    madinah1405.ContinuedPages.length > 0 ||
    JSON.stringify(madinah1405.PageList) !== JSON.stringify(HafsLists.PageList)
  ) {
    console.error("madani-v1: its pages are not those of HafsLists")
    problems++
  }

  for (const config of layouts) {
    const pages = readPages(config.file)
    const file = join(layoutsDir, `${config.exportName}.ts`)
    const source = renderModule(config, pages)
    if (!check) {
      writeFileSync(file, source)
    } else if (!existsSync(file) || readFileSync(file, "utf8") !== source) {
      console.error(`${file} is out of date, run \`pnpx jiti ${scriptRef}\``)
      problems++
    }
  }

  if (api) {
    const wrong = await Promise.all(
      layouts.flatMap(({ api: mushaf, file, id }) =>
        mushaf === undefined ? [] : [compareWithApi(id, mushaf, readPages(file))]
      )
    )
    problems += wrong.reduce((sum, n) => sum + n, 0)
  }

  if (problems > 0) {
    process.exitCode = 1
    return
  }
  console.log(check ? "Page layouts are up to date" : `Wrote ${layouts.length} page layouts`)
}

await main()
