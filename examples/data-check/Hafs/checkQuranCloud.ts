/**
 * Check data from Quran-cloud
 * https://api.alquran.cloud/v1/meta
 */

import {
  HizbQuarterList,
  JuzList,
  ManzilList,
  PageList,
  RukuList,
  SajdaList,
  SurahList
} from "../../../src/lists/HafsLists"
import { createHafs, meta } from "../../../src/hafs"
import { reportMismatch } from "../mismatches"
import type { AyahNo, Juz, Surah, SurahInfo } from "../../../src/types"

import quranCloud from "./../data/qcloud-meta.json"

const quran = createHafs()

const group = "AlQuran Cloud Hafs"
const mismatch = (what: string, ...values: unknown[]) =>
  reportMismatch(group, `${what} ${JSON.stringify(values)}`, "different", "different")

export function checkQuranCloud(): string {
  for (let surahNo: Surah = 1; surahNo <= meta.numSurahs; surahNo++) {
    const [_startAyahId, ayahCount, _surahOrder, _rukuCount, _name, _isMeccan]: SurahInfo = SurahList[surahNo]
    const sura = quranCloud.data.surahs.references[surahNo - 1]

    if (ayahCount !== sura.numberOfAyahs) {
      mismatch("Error QuranCloud surah", ayahCount, sura)
    }
    if (surahNo !== sura.number) {
      mismatch("Error QuranCloud surah", surahNo, sura)
    }
    // If (startAyahId !== sura[0]) mismatch("Error QuranCloud surah", startAyahId, sura)
    // If (rukuCount !== sura[3]) mismatch("Error QuranCloud surah", rukuCount, sura)
  }

  for (let juzNo: Juz = 1; juzNo <= meta.numJuzs; juzNo++) {
    const ayahId = JuzList[juzNo]
    const { surah, ayah } = quranCloud.data.juzs.references[juzNo - 1] as { surah: Surah; ayah: AyahNo }

    if (juzNo !== quran.findJuz(surah, ayah)) {
      mismatch("Error QuranCloud juz", ayahId, surah, ayah)
    }
    if (ayahId !== quran.findAyahIdBySurah(surah, ayah)) {
      mismatch("Error QuranCloud juz", ayahId, surah, ayah)
    }
  }

  for (let rubHizb: Juz = 1; rubHizb <= meta.numRubAlHizbs; rubHizb++) {
    const ayahId = HizbQuarterList[rubHizb]
    const { surah, ayah } = quranCloud.data.hizbQuarters.references[rubHizb - 1] as { surah: Surah; ayah: AyahNo }

    if (rubHizb !== quran.findRubAlHizb(surah, ayah)) {
      mismatch("Error QuranCloud rubAlHizb", ayahId, surah, ayah)
    }
    if (ayahId !== quran.findAyahIdBySurah(surah, ayah)) {
      mismatch("Error QuranCloud findRubAlHizb", ayahId, surah, ayah)
    }
  }

  for (let manzil = 1; manzil <= meta.numManzils; manzil++) {
    const ayahId = ManzilList[manzil]
    const { surah, ayah } = quranCloud.data.manzils.references[manzil - 1] as { surah: Surah; ayah: AyahNo }

    if (ayahId !== quran.findAyahIdBySurah(surah, ayah)) {
      mismatch("Error QuranCloud manzil", ayahId, surah, ayah)
    }
  }

  for (let rukuNo = 1; rukuNo <= meta.numRukus; rukuNo++) {
    const ayahId = RukuList[rukuNo]
    const { surah, ayah } = quranCloud.data.rukus.references[rukuNo - 1] as { surah: Surah; ayah: AyahNo }

    if (ayahId !== quran.findAyahIdBySurah(surah, ayah)) {
      mismatch("Error QuranCloud ruku", ayahId, surah, ayah)
    }
  }

  for (let page = 1; page <= meta.numPages; page++) {
    const ayahId = PageList[page]
    const { surah, ayah } = quranCloud.data.pages.references[page - 1] as { surah: Surah; ayah: AyahNo }

    if (ayahId !== quran.findAyahIdBySurah(surah, ayah)) {
      mismatch("Error QuranCloud page", ayahId, surah, ayah)
    }
  }

  for (let sajda = 0; sajda < meta.numSajdas; sajda++) {
    const ayahId = SajdaList[sajda]
    const { surah, ayah } = quranCloud.data.sajdas.references[sajda] as { surah: Surah; ayah: AyahNo }

    if (ayahId !== quran.findAyahIdBySurah(surah, ayah)) {
      mismatch("Error QuranCloud sajda", ayahId, surah, ayah)
    }
  }
  return group
}
