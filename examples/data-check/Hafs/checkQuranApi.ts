/**
 * https://github.com/fawazahmed0/quran-api
 *
 * data url: https://cdn.jsdelivr.net/gh/fawazahmed0/quran-api@1/info.json
 */

import { createHafs, meta } from "../../../src/hafs"
import { reportMismatch } from "../mismatches"
import { HizbQuarterList, JuzList, ManzilList, PageList, RukuList, SajdaList } from "../../../src/lists/HafsLists"
import type { AyahId, AyahNo, Juz, Manzil, Page, RubAlHizbId, Ruku, Surah } from "../../../src/types"

const quran = createHafs()
import quranApi from "./../data/quran-api.json"

const group = "Quran API Hafs"
const mismatch = (what: string, ...values: unknown[]) =>
  reportMismatch(group, `${what} ${JSON.stringify(values)}`, "different", "different")

export function checkQuranApi(): string {
  for (let ayah: AyahId = 1; ayah <= meta.numAyahs; ayah++) {
    const ayahMeta = quran.getAyahMeta(ayah)
    const pageNo = quran.findPageByAyahId(ayah)
    const {
      verse,
      line,
      juz,
      manzil: _manzil,
      page,
      ruku,
      maqra,
      sajda
    } = quranApi.chapters[ayahMeta.surah - 1].verses[ayahMeta.ayah - 1]

    if (line !== ayah) {
      mismatch("error ayahid", ayahMeta, line)
    }
    if (verse !== ayahMeta.ayah) {
      mismatch("error ayahno", ayahMeta, verse)
    }
    if (maqra !== ayahMeta.rubAlHizbId) {
      mismatch("error ayah maqra", ayahMeta, maqra)
    }
    if (ayahMeta.juz !== juz) {
      mismatch("error ayah juz", ayahMeta, juz)
    }
    if (ayahMeta.ruku !== ruku) {
      mismatch("error ayah ruku", ayahMeta, ruku)
    }
    if (ayahMeta.juz !== juz) {
      mismatch("error ayah juz", ayahMeta, juz)
    }
    if (ayahMeta.isSajdahAyah !== Boolean(sajda)) {
      mismatch("error ayah isSajada ", ayahMeta, sajda)
    }
    if (pageNo !== page) {
      mismatch("error page", ayahMeta, pageNo, page)
    }
  }

  for (let surahNo: Surah = 1; surahNo <= meta.numSurahs; surahNo++) {
    const {
      firstAyahId,
      ayahCount,
      surahOrder: _surahOrder,
      rukuCount: _rukuCount,
      name: _name,
      isMeccan: _isMeccan
    } = quran.getSurahMeta(surahNo as Surah)
    const {
      chapter,
      name: _oName,
      englishname: _englishname,
      arabicname: _arabicname,
      revelation: _revelation,
      verses
    } = quranApi.chapters[surahNo - 1]

    if (surahNo !== chapter) {
      mismatch("error QuranApi surah", surahNo, chapter)
    }
    if (firstAyahId !== verses[0].line) {
      mismatch("error QuranApi surah", firstAyahId, verses[0].line)
    }
    if (ayahCount !== verses.length) {
      mismatch("error QuranApi surah", ayahCount, verses.length)
    }
  }

  for (let juzNo: Juz = 1; juzNo <= meta.numJuzs; juzNo++) {
    const ayahId = JuzList[juzNo]
    const { juz, start, end } = quranApi.juzs.references[juzNo - 1] as {
      juz: Juz
      start: { chapter: Surah; verse: AyahNo }
      end: { chapter: Surah; verse: AyahNo }
    }

    if (juzNo !== juz) {
      mismatch("error QuranApi juz", juzNo, juz)
    }
    if (juzNo !== quran.findJuz(start.chapter, start.verse)) {
      mismatch("error QuranApi juz", ayahId, start)
    }
    if (ayahId !== quran.findAyahIdBySurah(start.chapter, start.verse)) {
      mismatch("error QuranApi juz", ayahId, start)
    }

    const { juzNum, firstAyahId: _firstAyahId, lastAyahId: _lastAyahId, first, last } = quran.getJuzMeta(juzNo)
    if (juzNum !== juz) {
      mismatch("error QuranApi juz", juzNo, juz)
    }
    if (start.chapter !== first[0] || start.verse !== first[1]) {
      mismatch("error QuranApi juz start.chapter", juzNo, juz)
    }
    if (end.chapter !== last[0] || end.verse !== last[1]) {
      mismatch("error QuranApi juz start.chapter", juzNo, juz)
    }
  }

  for (let rubHizb: RubAlHizbId = 1; rubHizb <= meta.numRubAlHizbs; rubHizb++) {
    const ayahId = HizbQuarterList[rubHizb]
    const { maqra, start, end } = quranApi.maqras.references[rubHizb - 1]

    if (maqra !== rubHizb) {
      mismatch("error QuranApi rubAlHizb", maqra, rubHizb)
    }
    if (rubHizb !== quran.findRubAlHizb(start.chapter as Surah, start.verse as AyahNo)) {
      mismatch("error QuranApi rubAlHizb", ayahId, start)
    }
    if (ayahId !== quran.findAyahIdBySurah(start.chapter as Surah, start.verse as AyahNo)) {
      mismatch("error QuranApi rubAlHizb", ayahId, start)
    }

    const {
      firstAyahId: _firstAyahId,
      lastAyahId: _lastAyahId,
      first,
      last,
      juz: _juz,
      juzPart: _juzPart,
      hizbId: _hizbId,
      rubAlHizbId
    } = quran.getRubAlHizbMeta(rubHizb)

    if (rubAlHizbId !== maqra) {
      mismatch("error QuranApi juz", rubAlHizbId, maqra)
    }
    if (start.chapter !== first[0] || start.verse !== first[1]) {
      mismatch("error QuranApi juz start.chapter", rubAlHizbId, maqra)
    }
    if (end.chapter !== last[0] || end.verse !== last[1]) {
      mismatch("error QuranApi juz start.chapter", rubAlHizbId, maqra)
    }
  }

  for (let manzilNo: Manzil = 1; manzilNo <= meta.numManzils; manzilNo++) {
    const ayahId = ManzilList[manzilNo]
    const { manzil, start, end } = quranApi.manzils.references[manzilNo - 1] as {
      manzil: Manzil
      start: { chapter: Surah; verse: AyahNo }
      end: { chapter: Surah; verse: AyahNo }
    }

    if (manzil !== manzilNo) {
      mismatch("error QuranApi manzil", manzilNo, manzil)
    }
    if (ayahId !== quran.findAyahIdBySurah(start.chapter, start.verse)) {
      mismatch("error QuranApi manzil", ayahId, start)
    }

    const { firstAyahId: _firstAyahId, lastAyahId: _lastAyahId, first, last, manzilNum } = quran.getManzilMeta(manzilNo)

    if (manzilNum !== manzilNo) {
      mismatch("error QuranApi manzil", manzilNum, manzilNo)
    }
    if (start.chapter !== first[0] || start.verse !== first[1]) {
      mismatch("error QuranApi manzil start.chapter", manzilNum, manzilNo)
    }
    if (end.chapter !== last[0] || end.verse !== last[1]) {
      mismatch("error QuranApi manzil start.chapter", manzilNum, manzilNo)
    }
  }

  for (let rukuNo: Ruku = 1; rukuNo <= meta.numRukus; rukuNo++) {
    const ayahId = RukuList[rukuNo]
    const { ruku, start, end } = quranApi.rukus.references[rukuNo - 1] as {
      ruku: Ruku
      start: { chapter: Surah; verse: AyahNo }
      end: { chapter: Surah; verse: AyahNo }
    }

    if (ruku !== rukuNo) {
      mismatch("error QuranApi ruku", rukuNo, ruku)
    }
    if (ayahId !== quran.findAyahIdBySurah(start.chapter, start.verse)) {
      mismatch("error QuranApi ruku", ayahId, start)
    }

    const { firstAyahId: _firstAyahId, lastAyahId: _lastAyahId, first, last, rukuNum } = quran.getRukuMeta(rukuNo)

    if (rukuNum !== rukuNo) {
      mismatch("error QuranApi Ruku", rukuNum, rukuNo)
    }
    if (start.chapter !== first[0] || start.verse !== first[1]) {
      mismatch("error QuranApi Ruku start.chapter", rukuNum, rukuNo)
    }
    if (end.chapter !== last[0] || end.verse !== last[1]) {
      mismatch("error QuranApi Ruku start.chapter", rukuNum, rukuNo)
    }
  }

  for (let pageNo: Page = 1; pageNo <= meta.numPages; pageNo++) {
    const ayahId = PageList[pageNo]
    const { page, start, end } = quranApi.pages.references[pageNo - 1] as {
      page: Page
      start: { chapter: Surah; verse: AyahNo }
      end: { chapter: Surah; verse: AyahNo }
    }
    if (page !== pageNo) {
      mismatch("error QuranApi page", pageNo, page)
    }
    if (ayahId !== quran.findAyahIdBySurah(start.chapter, start.verse)) {
      mismatch("error QuranApi page", ayahId, start)
    }

    const { firstAyahId: _firstAyahId, lastAyahId: _lastAyahId, first, last, pageNum } = quran.getPageMeta(pageNo)

    if (pageNum !== pageNo) {
      mismatch("error QuranApi page", pageNum, pageNo)
    }
    if (start.chapter !== first[0] || start.verse !== first[1]) {
      mismatch("error QuranApi page start.chapter", pageNum, pageNo)
    }
    if (end.chapter !== last[0] || end.verse !== last[1]) {
      mismatch("error QuranApi page start.chapter", pageNum, pageNo)
    }
  }

  for (let sajdaId = 0; sajdaId < meta.numSajdas; sajdaId++) {
    const ayahId = SajdaList[sajdaId]
    const {
      sajda: _sajda,
      chapter,
      verse,
      recommended: _isRecommended,
      obligatory: _isObligatory
    } = quranApi.sajdas.references[sajdaId] as {
      sajda: number
      chapter: Surah
      verse: AyahNo
      recommended: boolean
      obligatory: boolean
    }

    if (ayahId !== quran.findAyahIdBySurah(chapter, verse)) {
      mismatch("error QuranApi sajda", ayahId, chapter, verse)
    }
    /*         If (isRecommended && "recommended" !== recommended) mismatch("error QuranApi sajda", isRecommended, recommended)

        if (isObligatory && "obligatory" !== recommended) console.warn("error QuranApi sajda: ", isObligatory, recommended) */
  }
  return group
}
