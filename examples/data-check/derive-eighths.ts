/**
 * Derives the eighths (thumun al-hizb) of Warsh, Douri and Sousi, and the juz and quarters of
 * Douri and Sousi, from the ۞ marks in the KFQC text. Writes data/douri-boundaries.json and the
 * HizbEighthList of data/warsh-boundaries.json.
 *
 * The quranpedia dumps have no eighths and number the quarters with Hafs ayah numbers (issue
 * #56). The KFQC text marks every eighth of a hizb with ۞, except the eighths that start at the
 * first ayah of a surah. A juz has 16 eighths, so per juz:
 *
 *  - the juz start and every ۞ are eighth starts. Where a ۞ is inside an ayah, the ayah that
 *    contains it starts the eighth
 *  - surah starts fill up the rest. Where there are more surah starts than gaps, the most even
 *    split (by letters) wins, with a small preference for quarters that start where they do in Hafs
 *  - every second eighth is a quarter
 *
 * The Warsh quarters derived this way have to be the published ones (data/warsh-boundaries.json),
 * otherwise this script fails.
 *
 * Usage: jiti examples/data-check/derive-eighths.ts [--check]
 */

import { readFileSync, writeFileSync } from "node:fs"
import { join } from "node:path"
import { fileURLToPath } from "node:url"
import { getListsOfRiwaya } from "../../src/lists"
import type { RiwayaName } from "../../src/lists/types"
import { mapBoundaries } from "./boundaries"
import type { KFQCAyah } from "./checkKFQC"

const eighthsPerJuz = 16
/** Cost of a quarter that starts elsewhere than in Hafs. Anything from 0.1 to 1 gives the same result. */
const hafsPreference = 0.3

const dataDir = fileURLToPath(new URL("data/", import.meta.url))
const readData = (file: string): unknown => JSON.parse(readFileSync(join(dataDir, file), "utf8"))

interface Boundaries {
  source: string
  description: string
  HizbEighthList: number[]
  HizbQuarterList: number[]
  JuzList: number[]
}

interface Step {
  cost: number
  previous: number
}

/**
 * @param juzStarts - First ayah id of each of the 30 juz
 * @returns The eighth list, with the leading 0 and closing sentinel
 */
function deriveEighths(riwaya: RiwayaName, text: KFQCAyah[], juzStarts: readonly number[]): number[] {
  const { SurahList, HizbQuarterList: hafsQuarters } = {
    HizbQuarterList: mapBoundaries(getListsOfRiwaya("Hafs").HizbQuarterList, "Hafs", riwaya),
    SurahList: getListsOfRiwaya(riwaya).SurahList
  }
  const sentinel = text.length + 1
  const surahStarts = SurahList.slice(1, -1).map(([start]) => start)
  const marks = new Set(text.filter((a) => a.aya_text.includes("۞")).map((a) => a.id))

  // Letters before each ayah, to compare the length of parts
  const lettersBefore = [0, 0]
  for (const { aya_text } of text) {
    lettersBefore.push((lettersBefore.at(-1) ?? 0) + (aya_text.normalize("NFD").match(/\p{L}/gu)?.length ?? 0))
  }

  const allEighths = [0]
  for (const [juz, start] of juzStarts.entries()) {
    const end = juzStarts[juz + 1] ?? sentinel
    const inside = [...new Set([...marks, ...surahStarts])].filter((id) => id > start && id < end)
    const candidates = [start, ...inside.toSorted((a, b) => a - b), end]
    const evenLength = (lettersBefore[end] - lettersBefore[start]) / eighthsPerJuz

    // steps[i][n]: cheapest way to have candidate i as the start of eighth n (0-based)
    const steps: Step[][] = candidates.map(() => [])
    steps[0][0] = { cost: 0, previous: -1 }
    for (let i = 1; i < candidates.length; i++) {
      for (let p = i - 1; p >= 0; p--) {
        const length = lettersBefore[candidates[i]] - lettersBefore[candidates[p]]
        for (let n = 1; n <= eighthsPerJuz; n++) {
          const before = steps[p][n - 1]
          if (!before) {
            continue
          }
          const isQuarter = n % 2 === 0 && n < eighthsPerJuz
          const likeHafs = !isQuarter || hafsQuarters[juz * 8 + n / 2 + 1] === candidates[i]
          const cost = before.cost + (length / evenLength - 1) ** 2 + (likeHafs ? 0 : hafsPreference)
          if (!steps[i][n] || cost < steps[i][n].cost) {
            steps[i][n] = { cost, previous: p }
          }
        }
        // A ۞ cannot be skipped
        if (marks.has(candidates[p])) {
          break
        }
      }
    }

    const eighths: number[] = []
    let at = candidates.length - 1
    for (let n = eighthsPerJuz; n > 0; n--) {
      const step = steps[at][n]
      if (!step) {
        throw new Error(`${riwaya} juz ${juz + 1}: the ۞ marks and surah starts do not add up to 16 eighths`)
      }
      at = step.previous
      eighths.unshift(candidates[at])
    }
    allEighths.push(...eighths)
  }
  return [...allEighths, sentinel]
}

/** Juz starts according to the `jozz` field of the KFQC data */
function kfqcJuzStarts(text: KFQCAyah[]): number[] {
  return text.filter((a, i) => a.jozz !== text[i - 1]?.jozz).map((a) => a.id)
}

/** Quarters are the odd eighths */
function quartersOf(eighths: readonly number[]): number[] {
  return [0, ...eighths.slice(1, -1).filter((_, i) => i % 2 === 0), eighths[eighths.length - 1]]
}

function deriveWarsh(): Boundaries {
  const published = readData("warsh-boundaries.json") as Boundaries
  const text = readData("warshData_v2-1.json") as KFQCAyah[]
  const HizbEighthList = deriveEighths("Warsh", text, published.JuzList.slice(1, -1))
  if (quartersOf(HizbEighthList).join() !== published.HizbQuarterList.join()) {
    throw new Error("The procedure does not reproduce the published Warsh quarters")
  }
  return { ...published, HizbEighthList }
}

function deriveDouri(): Boundaries {
  const text = readData("DouriData_v2-0.json") as KFQCAyah[]
  const idOf = (surah: number, ayah: number) => text.findIndex((a) => a.sura_no === surah && a.aya_no === ayah) + 1
  const juzStarts = kfqcJuzStarts(text)
  // The jozz field changes at 9:93 and 45:32, where the text has no ۞. Juz 11 has all of its
  // 16 marks from 9:95 on, and juz 26 starts with surah 46 in every other source.
  juzStarts[10] = idOf(9, 95)
  juzStarts[25] = idOf(46, 1)

  const HizbEighthList = deriveEighths("Douri", text, juzStarts)
  const sousiText = readData("SousiData_v2-0.json") as KFQCAyah[]
  if (deriveEighths("Sousi", sousiText, juzStarts).join() !== HizbEighthList.join()) {
    throw new Error("Douri and Sousi give different eighths")
  }

  return {
    source: "KFQC Douri v2.0 and Sousi v2.0 text (DouriData_v2-0.json, SousiData_v2-0.json)",
    description: "Derived from the ۞ marks by derive-eighths.ts. Arrays include leading 0 and closing 6218 sentinels.",
    HizbEighthList,
    HizbQuarterList: quartersOf(HizbEighthList),
    JuzList: [0, ...juzStarts, text.length + 1]
  }
}

const check = process.argv.includes("--check")
for (const [file, derived] of [
  ["warsh-boundaries.json", deriveWarsh()],
  ["douri-boundaries.json", deriveDouri()]
] as const) {
  if (!check) {
    writeFileSync(join(dataDir, file), `${JSON.stringify(derived, null, 2)}\n`)
    console.log(`Wrote ${file}`)
  } else if (JSON.stringify(readData(file)) === JSON.stringify(derived)) {
    console.log(`✓ ${file} is up to date`)
  } else {
    throw new Error(`data/${file} is out of date, run derive-eighths.ts`)
  }
}
