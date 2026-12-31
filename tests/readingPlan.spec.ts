import { countPartsInRange, createReadingPlan, customizeRiwaya, getPartRange } from "../src"
import { indopak13 } from "../src/layouts"
import { HafsLists } from "../src/lists/HafsLists"
import { WarshLists } from "../src/lists/WarshLists"
import type { PartType, RiwayaData } from "../src"

const indoPak = customizeRiwaya(HafsLists, { PageList: indopak13.PageList })

const spread = (days: number, unit: PartType, data: RiwayaData = HafsLists): [min: number, max: number] => {
  const pages = createReadingPlan({ days, unit }, data).map((d) => d.pages)
  return [Math.min(...pages), Math.max(...pages)]
}

const getUnits = (unit: PartType, data: RiwayaData): number =>
  Math.round(countPartsInRange(1, data.meta.numAyahs, unit, data))

describe(countPartsInRange, () => {
  it("counts whole and partial parts", () => {
    expect(countPartsInRange(1, 6236, "page", HafsLists)).toBe(604)
    expect(countPartsInRange(1, 6236, "juz", HafsLists)).toBe(30)
    expect(countPartsInRange(1, 148, "juz", HafsLists)).toBe(1)
    expect(countPartsInRange(1, 74, "juz", HafsLists)).toBe(0.5)
    expect(countPartsInRange(8, 293, "surah", HafsLists)).toBe(1)
    expect(countPartsInRange(8, 8, "page", HafsLists)).toBeCloseTo(1 / 5)
    expect(countPartsInRange(1, 6236, "page", indoPak)).toBe(849)
  })

  it("rejects ranges that do not exist", () => {
    expect(() => countPartsInRange(0, 5, "page", HafsLists)).toThrow(RangeError)
    expect(() => countPartsInRange(5, 6237, "page", HafsLists)).toThrow(RangeError)
    expect(() => countPartsInRange(6, 5, "page", HafsLists)).toThrow("must not end (5) before it starts (6)")
    expect(() => countPartsInRange(1, 5, "thumunAlHizb", HafsLists)).toThrow("not found in Hafs")
  })
})

describe(createReadingPlan, () => {
  const cases: [days: number, unit: PartType, data: RiwayaData, from: number, to: number][] = []
  for (const data of [HafsLists, WarshLists, indoPak]) {
    for (const days of [1, 7, 30, 60]) {
      for (const unit of ["page", "juz", "ruku", "rubAlHizb", "surah", "manzil"] as const) {
        const units = getUnits(unit, data)
        if (days <= units) {
          cases.push([days, unit, data, 1, data.meta.numAyahs])
        }
      }
      // Starts and ends inside a page and a ruku
      cases.push([days, "page", data, 1000, 3333], [days, "ruku", data, 1000, 3333])
    }
  }

  it.each(cases)("%i days by %s cover the range without gaps", (days, unit, data, from, to) => {
    const plan = createReadingPlan({ days, from, to, unit }, data)
    expect(plan.map((d) => d.day)).toEqual(Array.from({ length: days }, (_, i) => i + 1))
    expect(plan[0].firstAyahId).toBe(from)
    expect(plan.at(-1)!.lastAyahId).toBe(to)
    for (const day of plan) {
      expect(day.lastAyahId).toBeGreaterThanOrEqual(day.firstAyahId)
      expect(day.pages).toBeCloseTo(countPartsInRange(day.firstAyahId, day.lastAyahId, "page", data))
    }
    // Every day but the first starts right after the day before, at the start of a unit
    const laterStarts = plan.slice(1).map((d) => d.firstAyahId)
    expect(laterStarts).toEqual(plan.slice(0, -1).map((d) => d.lastAyahId + 1))
    expect(laterStarts).toEqual(plan.slice(1).map((d) => getPartRange(unit, d.firstPart, data)[0]))
    // and every day but the last ends at the end of one
    expect(plan.slice(0, -1).map((d) => d.lastAyahId)).toEqual(
      plan.slice(0, -1).map((d) => getPartRange(unit, d.lastPart, data)[1])
    )
  })

  it("reads by page by default", () => {
    const plan = createReadingPlan({ days: 30 }, HafsLists)
    expect(plan).toEqual(createReadingPlan({ days: 30, from: 1, to: 6236, unit: "page" }, HafsLists))
    expect(plan[0]).toEqual({
      day: 1,
      first: [1, 1],
      firstAyahId: 1,
      firstPart: 1,
      last: [2, 134],
      lastAyahId: 141,
      lastPart: 20,
      pages: 20
    })
  })

  it("is a juz a day for 30 days by juz", () => {
    const plan = createReadingPlan({ days: 30, unit: "juz" }, HafsLists)
    expect(plan.map((d) => [d.firstPart, d.lastPart])).toEqual(Array.from({ length: 30 }, (_, i) => [i + 1, i + 1]))
  })

  it("balances the pages, not the number of units", () => {
    const [minPages, maxPages] = spread(30, "page")
    expect([minPages, maxPages]).toEqual([20, 21])
    const [min, max] = spread(30, "ruku")
    expect(min).toBeGreaterThan(19)
    expect(max).toBeLessThan(22)
  })

  it("counts a unit that starts on the last ayah of the range", () => {
    const plan = createReadingPlan({ days: 2, from: 1, to: 8, unit: "surah" }, HafsLists)
    expect(plan.map((d) => [d.first, d.last])).toEqual([
      [
        [1, 1],
        [1, 7]
      ],
      [
        [2, 1],
        [2, 1]
      ]
    ])
  })

  it("leaves a unit for every day, also when a longer day would be closer to the average", () => {
    // Surahs 31 and 32 together are nearer to a third of the pages than 31 alone
    const [from] = getPartRange("surah", 31, HafsLists)
    const [, to] = getPartRange("surah", 33, HafsLists)
    const plan = createReadingPlan({ days: 3, from, to, unit: "surah" }, HafsLists)
    expect(plan.map((d) => [d.firstPart, d.lastPart])).toEqual([
      [31, 31],
      [32, 32],
      [33, 33]
    ])
  })

  it("rejects plans that cannot be made", () => {
    for (const days of [0, -1, 1.5, Number.NaN]) {
      expect(() => createReadingPlan({ days }, HafsLists)).toThrow("days must be a positive integer")
    }
    expect(() => createReadingPlan({ days: 60, unit: "juz" }, HafsLists)).toThrow(
      "Cannot split 30 juz parts over 60 days, use a smaller unit or fewer days"
    )
    expect(() => createReadingPlan({ days: 1, from: 10, to: 9 }, HafsLists)).toThrow(RangeError)
    expect(() => createReadingPlan({ days: 1, unit: "thumunAlHizb" }, HafsLists)).toThrow("not found in Hafs")
  })
})
