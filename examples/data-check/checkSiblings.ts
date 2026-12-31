/**
 * Compares the lists of two riwayas narrated from the same qari.
 *
 * KFQC does not publish Bazzi and Qunbul (both from Ibn Kathir), so there is no second
 * independent source for them. What can be checked is that the two riwayas, generated
 * from separate quranpedia dumps, agree with each other: they share the Makki ayah
 * count, so every boundary list must be identical. The same holds for Douri/Sousi
 * (Abu 'Amr). Warsh/Qalun (Nafi') differ in quarters and sajdas.
 */

import { getListsOfRiwaya } from "../../src/lists"
import type { AllListsNames, RiwayaName } from "../../src/lists/types"
import { expectSame, reportMismatch } from "./mismatches"

const lists: Exclude<AllListsNames, "HizbEighthList">[] = [
  "SurahList",
  "JuzList",
  "HizbQuarterList",
  "ManzilList",
  "PageList",
  "RukuList",
  "SajdaList"
]

/** @returns The name of the checked group, for `finishChecks` */
export function checkSiblings(a: RiwayaName, b: RiwayaName): string {
  const group = `${a} and ${b}`
  const la = getListsOfRiwaya(a)
  const lb = getListsOfRiwaya(b)
  for (const name of lists) {
    if (JSON.stringify(la[name]) !== JSON.stringify(lb[name])) {
      reportMismatch(group, name, a, b)
    }
  }
  expectSame(group, "number of ayahs", la.meta.numAyahs, lb.meta.numAyahs)
  return group
}
