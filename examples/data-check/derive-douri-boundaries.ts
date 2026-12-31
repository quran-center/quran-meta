/**
 * Derives the Douri and Sousi juz and quarter boundaries from the ۞ marks in the KFQC text and
 * writes data/douri-boundaries.json.
 *
 * The quranpedia dumps number these boundaries with Hafs ayah numbers (issue #56), so they cannot
 * be used. The KFQC text marks every eighth of a hizb with ۞, except the eighths that start at the
 * first ayah of a surah. A juz has 16 eighths, so per juz:
 *
 *  - the juz start and every ۞ are eighth starts
 *  - surah starts fill up the rest. Where there are more surah starts than gaps, the most even
 *    split (by letters) wins, with a small preference for quarters that start where they do in Hafs
 *  - every second eighth is a quarter
 *
 * The same procedure on the KFQC Warsh text has to reproduce the published Warsh quarters
 * (data/warsh-boundaries.json) exactly, otherwise this script fails.
 *
 * Usage: jiti examples/data-check/derive-douri-boundaries.ts [--check]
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
  HizbQuarterList: number[]
  JuzList: number[]
}

interface Step {
  cost: number
  previous: number
}

/**
 * @param juzStarts - First ayah id of each of the 30 juz
 * @returns The quarter list, with the leading 0 and closing sentinel
 */
function deriveQuarters(riwaya: RiwayaName, text: KFQCAyah[], juzStarts: readonly number[]): number[] {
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

  const quarters = [0]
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
    quarters.push(...eighths.filter((_, n) => n % 2 === 0))
  }
  return [...quarters, sentinel]
}

/** Juz starts according to the `jozz` field of the KFQC data */
function kfqcJuzStarts(text: KFQCAyah[]): number[] {
  return text.filter((a, i) => a.jozz !== text[i - 1]?.jozz).map((a) => a.id)
}

function main(): void {
  const warsh = readData("warsh-boundaries.json") as Boundaries
  const warshText = readData("warshData_v2-1.json") as KFQCAyah[]
  const derivedWarsh = deriveQuarters("Warsh", warshText, warsh.JuzList.slice(1, -1))
  if (derivedWarsh.join() !== warsh.HizbQuarterList.join()) {
    throw new Error("The procedure does not reproduce the published Warsh quarters")
  }

  const text = readData("DouriData_v2-0.json") as KFQCAyah[]
  const idOf = (surah: number, ayah: number) => text.findIndex((a) => a.sura_no === surah && a.aya_no === ayah) + 1
  const juzStarts = kfqcJuzStarts(text)
  // The jozz field changes at 9:93 and 45:32, where the text has no ۞. Juz 11 has all of its
  // 16 marks from 9:95 on, and juz 26 starts with surah 46 in every other source.
  juzStarts[10] = idOf(9, 95)
  juzStarts[25] = idOf(46, 1)

  const HizbQuarterList = deriveQuarters("Douri", text, juzStarts)
  const sousiText = readData("SousiData_v2-0.json") as KFQCAyah[]
  if (deriveQuarters("Sousi", sousiText, juzStarts).join() !== HizbQuarterList.join()) {
    throw new Error("Douri and Sousi give different quarters")
  }

  const result = {
    source: "KFQC Douri v2.0 and Sousi v2.0 text (DouriData_v2-0.json, SousiData_v2-0.json)",
    description:
      "Derived from the ۞ marks by derive-douri-boundaries.ts. Ayahs belong to the division where their text starts; arrays include leading 0 and closing 6218 sentinels.",
    HizbQuarterList,
    JuzList: [0, ...juzStarts, text.length + 1]
  }
  const file = join(dataDir, "douri-boundaries.json")
  if (process.argv.includes("--check")) {
    const { HizbQuarterList: quarters, JuzList } = readData("douri-boundaries.json") as Boundaries
    if (quarters.join() !== HizbQuarterList.join() || JuzList.join() !== result.JuzList.join()) {
      throw new Error("data/douri-boundaries.json is out of date, run derive-douri-boundaries.ts")
    }
    console.log("✓ douri-boundaries.json is up to date and the procedure reproduces the Warsh quarters")
    return
  }
  writeFileSync(file, `${JSON.stringify(result, null, 2)}\n`)
  console.log(`Wrote ${file}`)
}

main()
