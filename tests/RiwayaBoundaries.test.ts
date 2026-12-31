import { describe, expect, test } from "vitest"
import douriBoundaries from "../examples/data-check/data/douri-boundaries.json"
import muhammadi from "../examples/data-check/data/muhammadi-eighths.json"
import warshBoundaries from "../examples/data-check/data/warsh-boundaries.json"
import { convertAyah } from "../src/convert/convertAyah"
import { findSurahAyahByAyahId } from "../src/findSurahAyahByAyahId"
import { getListsOfRiwaya } from "../src/lists"
import type { RiwayaName } from "../src/lists/types"
import { createBazzi } from "../src/bazzi"
import { createDouri } from "../src/douri"
import { createQunbul } from "../src/qunbul"
import { createSousi } from "../src/sousi"
import { createWarsh } from "../src/warsh"

const hafs = getListsOfRiwaya("Hafs")
const others: RiwayaName[] = ["Bazzi", "Douri", "Qalun", "Qunbul", "Shuba", "Sousi", "Warsh"]

/** Hafs boundaries at the same words in another riwaya */
const fromHafs = (list: readonly number[], riwaya: RiwayaName) =>
  list.slice(1, -1).map((id) => convertAyah(...findSurahAyahByAyahId(id, hafs), "Hafs", riwaya))

describe.each(others)("%s boundaries follow the text, not the Hafs ayah numbers", (riwaya) => {
  const lists = getListsOfRiwaya(riwaya)
  const starts = (list: readonly number[]) => list.slice(1, -1).map((id) => findSurahAyahByAyahId(id, lists))

  test("rukus and manzils start at the same words as in Hafs", () => {
    expect(starts(lists.RukuList)).toEqual(fromHafs(hafs.RukuList, riwaya))
    expect(starts(lists.ManzilList)).toEqual(fromHafs(hafs.ManzilList, riwaya))
  })

  test("every surah starts a ruku and has the ruku count in SurahList", () => {
    for (let surah = 1; surah <= 114; surah++) {
      const [start, ayahCount, , rukuCount] = lists.SurahList[surah]
      const rukus = lists.RukuList.slice(1, -1).filter((id) => id >= start && id < start + ayahCount)
      expect(rukus[0]).toBe(start)
      expect(rukus.length).toBe(rukuCount)
    }
  })

  test("every juz starts a quarter", () => {
    for (let juz = 1; juz <= 30; juz++) {
      expect(lists.JuzList[juz]).toBe(lists.HizbQuarterList[(juz - 1) * 8 + 1])
    }
  })
})

describe.each([
  ["Douri", createDouri()],
  ["Sousi", createSousi()]
] as const)("%s juz and quarters", (_, quran) => {
  test("match the boundaries derived from the KFQC text", () => {
    const { JuzList, HizbQuarterList } = getListsOfRiwaya(quran.meta.riwayaName)
    expect(JuzList).toEqual(douriBoundaries.JuzList)
    expect(HizbQuarterList).toEqual(douriBoundaries.HizbQuarterList)
  })

  test("use Douri ayah numbers", () => {
    expect(quran.findJuz(2, 140)).toBe(1)
    expect(quran.findJuz(2, 141)).toBe(2)
    expect(quran.getJuzMeta(11).first).toEqual([9, 95])
    expect(quran.getJuzMeta(16).first).toEqual([18, 74])
    expect(quran.getJuzMeta(26).first).toEqual([46, 1])
  })
})

describe.each([
  ["Bazzi", createBazzi()],
  ["Qunbul", createQunbul()]
] as const)("%s juz and quarters", (riwaya, quran) => {
  test("start at the same words as in Hafs", () => {
    const quarters = Array.from({ length: 240 }, (_, i) => quran.getPartRange("rubAlHizb", i + 1)[0])
    expect(quarters.map((id) => quran.findSurahAyahByAyahId(id))).toEqual(fromHafs(hafs.HizbQuarterList, riwaya))
    expect(quran.getJuzMeta(17).first).toEqual([21, 1])
  })
})

describe("eighths (thumun al-hizb)", () => {
  test.each([
    ["Warsh", warshBoundaries],
    ["Douri", douriBoundaries],
    ["Sousi", douriBoundaries]
  ] as const)("%s matches the eighths derived from the KFQC text", (riwaya, boundaries) => {
    expect(getListsOfRiwaya(riwaya).HizbEighthList).toEqual(boundaries.HizbEighthList)
  })

  test("Warsh matches the Muhammadi mushaf except at two ۞ of the KFQC text", () => {
    const quran = createWarsh()
    const starts = getListsOfRiwaya("Warsh")
      .HizbEighthList.slice(1, -1)
      .map((id) => quran.formatAyahId(id))
    const different = starts.flatMap((start, i) => (start === muhammadi.starts[i] ? [] : [[i + 1, start]]))
    expect(different).toEqual([
      [28, "2:226"],
      [140, "7:200"]
    ])
  })

  test("an ayah with a ۞ inside it starts the eighth", () => {
    const warsh = createWarsh()
    expect(warsh.findThumunAlHizb(2, 83)).toBe(9)
    expect(warsh.findThumunAlHizb(2, 84)).toBe(10)
    expect(warsh.getThumunAlHizbMeta(10).first).toEqual([2, 84])
    expect(warsh.getThumunAlHizbMeta(480).last).toEqual([114, 6])

    const douri = createDouri()
    expect(douri.findThumunAlHizb(18, 22)).toBe(douri.findThumunAlHizb(18, 21) + 1)
  })
})
