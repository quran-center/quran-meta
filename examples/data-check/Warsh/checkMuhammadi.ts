/**
 * Compares the Warsh eighths, derived from the KFQC text, with those of the Moroccan
 * Muhammadi mushaf: https://github.com/smartmaker-devs/nuralhifz-data (CC BY 4.0)
 */

import { createWarsh, HizbEighthList } from "../../../src/warsh"
import data from "../data/muhammadi-eighths.json"
import { expectSame } from "../mismatches"

/** @returns The name of the checked group, for `finishChecks` */
export function checkMuhammadi(): string {
  const group = "Muhammadi mushaf Warsh"
  const quran = createWarsh()
  expectSame(group, "number of eighths", quran.meta.numThumunAlHizbs, data.starts.length)
  for (const [i, start] of data.starts.entries()) {
    expectSame(group, `eighth ${i + 1}`, quran.formatAyahId(HizbEighthList[i + 1]), start)
  }
  return group
}
