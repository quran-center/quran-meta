import {
  QuranRiwaya,
  ayahsInPage,
  customizeRiwaya,
  findPage,
  findPageByAyahId,
  findRangeAroundAyah,
  generatePartBlocks,
  getAyahMeta,
  getAyahMetasForSurah,
  getPageMeta,
  getPartRange,
  isAyahPageFirst,
  isSurahAyahPageFirst,
  maxPages,
  validateRiwayaData
} from "../src"
import * as layoutExports from "../src/layouts"
import type { PageLayout } from "../src/layouts"
import { HafsLists } from "../src/lists/HafsLists"
import type { Page } from "../src/types"

const { findPagesOfAyah, getPageAyahs, indopak13, indopak13Taj, indopak15, indopak16, madinah1421 } = layoutExports
const { numAyahs } = HafsLists.meta

const layouts: [PageLayout, pages: number, lines: number, continued: number][] = [
  [madinah1421, 604, 15, 0],
  [indopak15, 610, 15, 0],
  [indopak16, 548, 16, 448],
  [indopak13, 849, 13, 704],
  [indopak13Taj, 847, 13, 692]
]

test("every exported layout is tested here", () => {
  const exported = Object.values(layoutExports).filter((x) => typeof x === "object")
  expect(new Set(exported)).toEqual(new Set(layouts.map(([layout]) => layout)))
})

describe.each(layouts)("layout $id", (layout, pages, lines, continued) => {
  const data = customizeRiwaya(HafsLists, { PageList: layout.PageList })

  it("has the pages and lines of the print", () => {
    expect(layout.numPages).toBe(pages)
    expect(layout.linesPerPage).toBe(lines)
    expect(layout.ContinuedPages).toHaveLength(continued)
    expect(data.meta.numPages).toBe(pages)
    expect(pages).toBeLessThanOrEqual(maxPages)
    expect(validateRiwayaData(data)).toEqual([])
  })

  it("starts Al-Baqarah on page 2 and ends with An-Nas", () => {
    expect(findPage(1, 7, data)).toBe(1)
    expect(findPage(2, 1, data)).toBe(2)
    expect(getPageMeta(pages as Page, data).last).toEqual([114, 6])
  })

  it("findPagesOfAyah and getPageAyahs agree on every page", () => {
    const pagesOf = new Map<number, number[]>()
    for (let page = 1; page <= pages; page++) {
      const { range } = getPageAyahs(page as Page, layout)
      expect(range[0]).toBeLessThanOrEqual(range[1])
      for (let id = range[0]; id <= range[1]; id++) {
        pagesOf.set(id, [...(pagesOf.get(id) ?? []), page])
      }
    }
    for (let id = 1; id <= numAyahs; id++) {
      const on = pagesOf.get(id)!
      expect(findPagesOfAyah(id, layout)).toEqual([on[0], on.at(-1)])
      expect(findPageByAyahId(id, data)).toBe(on[0])
    }
  })

  it("a page ends mid-ayah exactly when the next page goes on with the same ayah", () => {
    for (let page = 1; page < pages; page++) {
      const { endsMidAyah, range } = getPageAyahs(page as Page, layout)
      const next = getPageAyahs((page + 1) as Page, layout)
      expect(endsMidAyah).toBe(range[1] === next.range[0])
      expect(next.startsMidAyah).toBe(endsMidAyah)
    }
    expect(getPageAyahs(pages as Page, layout).endsMidAyah).toBe(false)
  })

  it("getAyahMetasForSurah gives the same as getAyahMeta", () => {
    const metas = getAyahMetasForSurah(2, data)
    expect(metas).toEqual(metas.map((_, i) => getAyahMeta(8 + i, data)))
  })
})

describe("a page on which no ayah begins (13 lines, page 64: all 2:282)", () => {
  const data = customizeRiwaya(HafsLists, { PageList: indopak13.PageList })

  it("belongs to the ayah that fills it", () => {
    expect(getPageMeta(64, data)).toEqual({
      first: [2, 282],
      firstAyahId: 289,
      last: [2, 282],
      lastAyahId: 289,
      pageNum: 64
    })
    expect(getPartRange("page", 64, data)).toEqual([289, 289])
    expect([...ayahsInPage(64, data)]).toEqual([[2, 282]])
    expect(getPageAyahs(64, indopak13)).toEqual({ endsMidAyah: true, range: [289, 289], startsMidAyah: true })
    expect(findPagesOfAyah(289, indopak13)).toEqual([63, 65])
  })

  it("leaves the next ayah on the page it begins on", () => {
    expect(findPage(2, 282, data)).toBe(63)
    expect(findPage(2, 283, data)).toBe(65)
    expect(isAyahPageFirst(290, data)).toBe(65)
    expect(isSurahAyahPageFirst(2, 283, data)).toBe(65)
    expect(getAyahMeta(290, data)).toMatchObject({ isStartOfPage: true, page: 65 })
    expect(findRangeAroundAyah(290, "page", data)).toEqual(getPartRange("page", 65, data))
  })

  it("is an empty block, so that the blocks still add up", () => {
    const blocks = generatePartBlocks("page", data)!
    expect(blocks[63]).toEqual({ ayahCount: 0, startAyahId: 290 })
    expect(blocks.reduce((sum, b) => sum + b.ayahCount, 0)).toBe(numAyahs)
  })

  it("can be followed by more such pages", () => {
    // 2:1 begins on page 4: pages 2 and 3 are filled by 1:7
    const custom = customizeRiwaya(HafsLists, { PageList: [0, 1, 8, 8, 8, 100, 6237] })
    expect(findPage(1, 7, custom)).toBe(1)
    expect(findPage(2, 1, custom)).toBe(4)
    expect(isAyahPageFirst(8, custom)).toBe(4)
    expect(getPageMeta(3, custom)).toMatchObject({ firstAyahId: 7, lastAyahId: 7 })
    expect(getPageMeta(4, custom)).toMatchObject({ firstAyahId: 8, lastAyahId: 99 })
  })

  it("is only allowed for pages", () => {
    expect(() => customizeRiwaya(HafsLists, { ManzilList: [0, 1, 9, 9, 6237] })).toThrow("ManzilList is not ascending")
  })
})

test("Madinah 1421 differs from the built-in pages at 25 pages", () => {
  expect(madinah1421.PageList.filter((id, page) => id !== HafsLists.PageList[page])).toHaveLength(25)
})

test("layouts work with the class API", () => {
  const quran = QuranRiwaya.create(customizeRiwaya(HafsLists, { PageList: indopak15.PageList }))
  expect(quran.meta.numPages).toBe(610)
  expect(quran.findPage(114, 1)).toBe(610)
  expect(quran.createReadingPlan({ days: 30 }).at(-1)?.lastPart).toBe(610)
})

test("rejects ayahs and pages that do not exist", () => {
  for (const id of [0, 6237, 1.5]) {
    expect(() => findPagesOfAyah(id, indopak15)).toThrow("Ayah ID must be between 1 and 6236")
  }
  for (const page of [0, 611, 1.5]) {
    expect(() => getPageAyahs(page as Page, indopak15)).toThrow("Page must be between 1 and 610")
  }
})
