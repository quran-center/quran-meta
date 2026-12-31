/**
 * Compares a riwaya's lists (via a QuranRiwaya instance) with an ayah-by-ayah KFQC data dump
 * from https://qurancomplex.gov.sa/en/techquran/dev/ (data/<Name>Data_v2-*.json).
 *
 * Known differences are recorded in accepted-differences.json, see mismatches.ts.
 */

import type { QuranRiwaya } from "../../src/QuranRiwaya"
import type { RiwayaName } from "../../src/lists/types"
import type { AyahId } from "../../src/types"
import { expectSame, reportMismatch } from "./mismatches"

/**
 * Compares surah names ignoring surrounding spaces and the final ى / ي spelling: the KFQC v2
 * dumps write "الشُّوري" where the newer KFQC data and the mushaf have "الشُّورى".
 */
export function sameSurahName(a: string, b: string): boolean {
  return normaliseSurahName(a) === normaliseSurahName(b)
}

function normaliseSurahName(name: string): string {
  return name.trim().replaceAll("ى", "ي")
}

export interface KFQCAyah {
  aya_no: number
  aya_text: string
  id: number
  jozz: number
  page: number | string
  sura_name_ar: string
  sura_no: number
}

interface CheckOptions {
  /** Name of the source in the output, `"KFQC"` by default */
  source?: string
  /** Set to false for dumps with another page layout than the 604-page Madinah mushaf used here */
  pages?: boolean
  /** Set to false for dumps whose text has no ۞ and ۩ marks */
  marks?: boolean
}

/** @returns The name of the checked group, for `finishChecks` */
export function checkKFQCData(
  riwaya: RiwayaName,
  quran: QuranRiwaya<RiwayaName>,
  data: KFQCAyah[],
  { source = "KFQC", pages = true, marks = true }: CheckOptions = {}
): string {
  const group = `${source} ${riwaya}`
  expectSame(group, "number of ayahs", quran.meta.numAyahs, data.length)

  const { lists } = quran
  const partStarts = new Set("HizbEighthList" in lists ? lists.HizbEighthList : lists.HizbQuarterList)
  const ayahCount = Math.min(data.length, quran.meta.numAyahs)
  for (let ayahId: AyahId = 1; ayahId <= ayahCount; ayahId++) {
    const ours = quran.getAyahMeta(ayahId)
    const kfqc = data[ayahId - 1]
    const ref = `${ours.surah}:${ours.ayah}`

    expectSame(group, `id of ${ref}`, ayahId, kfqc.id)
    expectSame(group, `surah of id ${ayahId}`, ours.surah, kfqc.sura_no)
    expectSame(group, `ayah of id ${ayahId}`, ours.ayah, kfqc.aya_no)
    expectSame(group, `juz of ${ref}`, ours.juz, kfqc.jozz)
    // getAyahMeta takes the juz from the quarters, so look at JuzList as well
    expectSame(group, `JuzList at ${ref}`, quran.findJuzByAyahId(ayahId), ours.juz)
    if (pages) {
      // KFQC page can be a span like "34-35" when an ayah crosses a page
      // boundary - compare against the page the ayah starts on.
      expectSame(group, `page of ${ref}`, ours.page, Number.parseInt(String(kfqc.page), 10))
    }
    if (marks) {
      expectSame(group, `sajdah at ${ref}`, ours.isSajdahAyah, kfqc.aya_text.includes("۩"))
      // ۞ marks the eighths where the riwaya has them and the quarters elsewhere. It is left out
      // where a part starts at the first ayah of a surah.
      const isStart = partStarts.has(ayahId)
      const isMarked = kfqc.aya_text.includes("۞")
      if (isMarked || ours.ayah !== 1) {
        expectSame(group, `۞ at ${ref}`, isStart, isMarked)
      }
    }
    if (ours.ayah === 1) {
      const { name } = quran.getSurahMeta(ours.surah)
      if (!sameSurahName(kfqc.sura_name_ar, name)) {
        reportMismatch(group, `name of surah ${ours.surah}`, name.trim(), kfqc.sura_name_ar.trim())
      }
    }
  }
  return group
}
