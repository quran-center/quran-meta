import {
  customizeRiwaya,
  getListsOfRiwaya,
  getRubAlHizb,
  getRubAlHizbMeta,
  getThumunAlHizb,
  getThumunAlHizbMeta
} from "../src"
import { HafsLists } from "../src/lists/HafsLists"
import { WarshLists } from "../src/lists/WarshLists"
import type { RubAlHizbId, ThumunAlHizbId } from "../src"

describe(getRubAlHizb, () => {
  it("counts 8 quarters to a juz and 4 to a hizb", () => {
    let id = 0
    for (let juz = 1; juz <= 30; juz++) {
      for (let juzPart = 1; juzPart <= 8; juzPart++) {
        id++
        const hizbId = juz * 2 - (juzPart <= 4 ? 1 : 0)
        expect(getRubAlHizb(id as RubAlHizbId)).toEqual({ hizbId, juz, juzPart, rubAlHizbId: id })
      }
    }
    expect(id).toBe(240)
  })

  it("rejects quarters that do not exist", () => {
    for (const id of [0, -1, 241]) {
      expect(() => getRubAlHizb(id as RubAlHizbId)).toThrow(new RangeError("Rub al-hizb must be between 1 and 240"))
      expect(() => getRubAlHizbMeta(id as RubAlHizbId, HafsLists)).toThrow("Rub al-hizb must be between 1 and 240")
    }
    for (const id of [1.5, Number.NaN, "1"]) {
      expect(() => getRubAlHizb(id as RubAlHizbId)).toThrow(new TypeError("Rub al-hizb must be an integer"))
    }
  })

  it("getRubAlHizbMeta goes by the quarters of the data", () => {
    const custom = customizeRiwaya(HafsLists, { HizbQuarterList: [0, 1, 100, 200, 300, 6237] })
    expect(getRubAlHizbMeta(4, custom)).toMatchObject({ firstAyahId: 300, lastAyahId: 6236 })
    expect(() => getRubAlHizbMeta(5, custom)).toThrow("Rub al-hizb must be between 1 and 4")
  })
})

describe(getThumunAlHizb, () => {
  it("counts 2 eighths to a quarter", () => {
    let id = 0
    for (let quarter = 1; quarter <= 240; quarter++) {
      for (let half = 1; half <= 2; half++) {
        id++
        const expected = { ...getRubAlHizb(quarter as RubAlHizbId), thumunAlHizbId: id }
        expect(getThumunAlHizb(id as ThumunAlHizbId)).toEqual(expected)
        expect(getThumunAlHizbMeta(id as ThumunAlHizbId, WarshLists)).toMatchObject(expected)
      }
    }
    expect(id).toBe(480)
  })

  it.each(["Warsh", "Qalun", "Douri", "Sousi"] as const)("every odd %s eighth starts a quarter", (riwaya) => {
    const data = getListsOfRiwaya(riwaya)
    for (let quarter = 1; quarter <= 240; quarter++) {
      const eighth = getThumunAlHizbMeta((quarter * 2 - 1) as ThumunAlHizbId, data)
      expect(eighth.firstAyahId).toBe(getRubAlHizbMeta(quarter as RubAlHizbId, data).firstAyahId)
    }
  })

  it("rejects eighths that do not exist", () => {
    for (const id of [0, -1, 481]) {
      const message = "Thumun al-hizb must be between 1 and 480"
      expect(() => getThumunAlHizb(id as ThumunAlHizbId)).toThrow(new RangeError(message))
      expect(() => getThumunAlHizbMeta(id as ThumunAlHizbId, WarshLists)).toThrow(message)
    }
    expect(() => getThumunAlHizb(1.5 as ThumunAlHizbId)).toThrow(new TypeError("Thumun al-hizb must be an integer"))
  })
})
