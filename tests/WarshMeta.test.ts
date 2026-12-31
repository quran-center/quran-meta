import { describe, expect, test } from "vitest"
import boundaries from "../examples/data-check/data/warsh-boundaries.json"
import { findJuz, findJuzByAyahId, findRubAlHizbByAyahId, getJuzMeta } from "../src/warsh"
import {
  HizbEighthList,
  HizbQuarterList,
  JuzList,
  ManzilList,
  PageList,
  RukuList,
  SajdaList,
  SurahList,
  WarshMeta
} from "../src/lists/WarshLists"

describe("WarshMeta Validation", () => {
  test("juz and quarter lists match the QPC Warsh corrections in issue #56", () => {
    expect(HizbQuarterList).toEqual(boundaries.HizbQuarterList)
    expect(JuzList).toEqual(boundaries.JuzList)
  })

  test("juz 2 and 16 use Warsh ayah numbers", () => {
    expect(getJuzMeta(2).first).toEqual([2, 141])
    expect(findJuz(2, 140)).toBe(1)
    expect(findJuz(2, 141)).toBe(2)
    expect(getJuzMeta(16).first).toEqual([18, 74])
    expect(findJuz(18, 73)).toBe(15)
    expect(findJuz(18, 74)).toBe(16)
  })

  test("quarter lookups change at each corrected boundary", () => {
    for (let quarter = 1; quarter <= 240; quarter++) {
      const first = boundaries.HizbQuarterList[quarter]
      const last = boundaries.HizbQuarterList[quarter + 1] - 1
      expect(findRubAlHizbByAyahId(first)).toBe(quarter)
      expect(findRubAlHizbByAyahId(last)).toBe(quarter)
      expect(findJuzByAyahId(first)).toBe(Math.ceil(quarter / 8))
      expect(findJuzByAyahId(last)).toBe(Math.ceil(quarter / 8))
    }
  })

  test("numAyahs should match total ayahs in last surah", () => {
    const lastSurah = SurahList[114]
    const calculated = lastSurah[0] + lastSurah[1] - 1
    expect(WarshMeta.numAyahs).toBe(calculated)
  })

  test("numSurahs should be 114", () => {
    const calculated = SurahList.length - 2
    expect(WarshMeta.numSurahs).toBe(calculated)
    expect(WarshMeta.numSurahs).toBe(114)
  })

  test("numPages should match PageList", () => {
    const calculated = PageList.length - 2
    expect(WarshMeta.numPages).toBe(calculated)
  })

  test("numJuzs should match JuzList", () => {
    const calculated = JuzList.length - 2
    expect(WarshMeta.numJuzs).toBe(calculated)
  })

  test("numManzils should match ManzilList", () => {
    const calculated = ManzilList.length - 2
    expect(WarshMeta.numManzils).toBe(calculated)
    expect(WarshMeta.numManzils).toBe(7)
  })

  test("numRubAlHizbs should match HizbQuarterList", () => {
    const calculated = HizbQuarterList.length - 2
    expect(WarshMeta.numRubAlHizbs).toBe(calculated)
  })

  test("numHizbs should be numRubAlHizbs / 4", () => {
    const calculated = WarshMeta.numRubAlHizbs / 4
    expect(WarshMeta.numHizbs).toBe(calculated)
  })

  test("numRubsInJuz should be 8", () => {
    expect(WarshMeta.numRubsInJuz).toBe(8)
  })

  test("numSajdas should match SajdaList", () => {
    const calculated = SajdaList.length
    expect(WarshMeta.numSajdas).toBe(calculated)
  })

  test("numRukus should match RukuList", () => {
    const calculated = RukuList.length - 2
    expect(WarshMeta.numRukus).toBe(calculated)
  })

  test("numThumunAlHizbs should match HizbEighthList", () => {
    expect(WarshMeta.numThumunAlHizbs).toBe(HizbEighthList.length - 2)
    expect(WarshMeta.numThumunAlHizbs).toBe(480)
  })
})
