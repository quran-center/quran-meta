import { generatePartBlocks, getList, getListNormalised, getListOfRiwaya, getListsOfRiwaya } from "../src"
import type { PartType, RiwayaData } from "../src/lists/types"
import { partNames } from "../src/lists/types"
import { HafsLists } from "../src/lists/HafsLists"
import { QalunLists } from "../src/lists/QalunLists"

describe("getListOfRiwaya", () => {
  it("should return an array", () => {
    partNames
      .filter((partName) => partName !== "thumunAlHizb")
      .forEach((part: PartType) => {
        expect(Array.isArray(generatePartBlocks(part, HafsLists))).toBeTruthy()
      })
  })

  it("should return a non-empty array", () => {
    partNames
      .filter((part) => part !== "thumunAlHizb")
      .forEach((part: PartType) => {
        expect((generatePartBlocks(part, HafsLists) || []).length).toBeGreaterThan(0)
      })
    // Test thumunAlHizb with Qalun
    expect((generatePartBlocks("thumunAlHizb", QalunLists) || []).length).toBeGreaterThan(0)
  })

  it("sum of ayahCount should be 6236", () => {
    partNames
      .filter((partName) => partName !== "thumunAlHizb")
      .forEach((partName: PartType) => {
        //   Const partList = parts[partName]
        const list = generatePartBlocks(partName, HafsLists)
        let sum = 0
        if (list) {
          list.forEach((item) => {
            sum += item.ayahCount
          })
        }

        expect(sum).toEqual(HafsLists.meta.numAyahs)
      })
  })

  it("number of items is equal to partition", () => {
    const partLengths = {
      juz: HafsLists.meta.numJuzs,
      manzil: HafsLists.meta.numManzils,
      page: HafsLists.meta.numPages,
      rubAlHizb: HafsLists.meta.numRubAlHizbs,
      ruku: HafsLists.meta.numRukus,
      surah: HafsLists.meta.numSurahs
    }

    partNames
      .filter((partName) => partName !== "thumunAlHizb")
      .forEach((partName) => {
        // Const partList = parts[partName]

        const list = generatePartBlocks(partName, HafsLists)

        // oxlint-disable-next-line vitest/valid-expect -- Vitest's expect() supports an optional message arg; the rule doesn't know about it
        expect(list?.length, "check " + partName).toEqual(partLengths[partName])
      })
  })

  it("should return same array on multiple calls", () => {
    const res = generatePartBlocks("surah", HafsLists)
    const res2 = generatePartBlocks("surah", HafsLists)
    expect(res).toEqual(res2)
  })

  it("returns null for a part the riwaya has no data for", () => {
    expect(generatePartBlocks("thumunAlHizb", HafsLists)).toBeNull()
  })

  // It("should return array in ascending order", () => {
  //   Const list = getListOfRiwaya()
  //   Const sorted = [...list].sort((a, b) => a - b)
  //   Expect(list).toEqual(sorted)
  // })

  //   It("should return same array on multiple calls", () => {
  //     Const firstCall = getList()
  //     Const secondCall = getList()
  //     Expect(firstCall).toEqual(secondCall)
  //   })

  //   It("should return immutable array", () => {
  //     Const original = getList()
  //     Const copy = [...original]
  //     Original.push(999)
  //     Expect(getList()).toEqual(copy)
  //   })
})

describe(getList, () => {
  it("returns the raw boundary list", () => {
    expect(getList("page", HafsLists)).toBe(HafsLists.PageList)
    expect(getList("surah", HafsLists)).toBe(HafsLists.SurahList)
    expect(getList("thumunAlHizb", QalunLists)).toBe(QalunLists.HizbEighthList)
  })

  it("throws for a part the riwaya has no data for", () => {
    expect(() => getList("thumunAlHizb", HafsLists)).toThrow("List HizbEighthList not found in Hafs riwaya")
    expect(() => getListNormalised("thumunAlHizb", HafsLists)).toThrow("List HizbEighthList not found in Hafs riwaya")
  })
})

describe(getListNormalised, () => {
  it.each(partNames)("gives the same blocks as generatePartBlocks for %s", (part) => {
    expect(getListNormalised(part, QalunLists)).toEqual(generatePartBlocks(part, QalunLists))
  })
})

/** Hafs data with some lists replaced by values of the wrong shape */
const broken = (lists: object) => ({ ...HafsLists, ...lists }) as unknown as RiwayaData

describe("malformed list data", () => {
  it("rejects unknown part types", () => {
    const verse = "verse" as PartType
    expect(() => generatePartBlocks(verse, HafsLists)).toThrow("Invalid part type: verse")
    expect(() => getList(verse, HafsLists)).toThrow("Invalid list name: verse")
  })

  it("rejects a list that is not an array", () => {
    expect(() => generatePartBlocks("juz", broken({ JuzList: { length: 32 } }))).toThrow("Expected array for JuzList")
  })

  it("rejects a surah list without surah info tuples", () => {
    expect(() => generatePartBlocks("surah", broken({ SurahList: HafsLists.JuzList }))).toThrow(
      "Expected a surah list when formatting surah blocks"
    )
  })

  it("rejects a boundary list with non-numeric entries", () => {
    expect(() => getListNormalised("page", broken({ PageList: HafsLists.SurahList }))).toThrow(
      "Expected an ayah-id list when formatting part blocks"
    )
  })
})

describe(getListOfRiwaya, () => {
  it("returns one list, from Hafs by default", () => {
    expect(getListOfRiwaya("PageList")).toBe(HafsLists.PageList)
    expect(getListOfRiwaya("HizbEighthList", "Qalun")).toBe(QalunLists.HizbEighthList)
  })

  it("throws for a list the riwaya does not have", () => {
    expect(() => getListOfRiwaya("HizbEighthList" as never, "Hafs")).toThrow(
      "List HizbEighthList not found in Hafs riwaya"
    )
  })
})

describe(getListsOfRiwaya, () => {
  it("throws for an unknown riwaya", () => {
    expect(() => getListsOfRiwaya("Kisai" as never)).toThrow("Unknown riwaya: Kisai")
  })
})
