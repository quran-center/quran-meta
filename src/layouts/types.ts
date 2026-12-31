import type { AyahId, AyahRange, Page } from "../types"

/** The built-in page layouts */
export type PageLayoutId = "indopak-13" | "indopak-13-taj" | "indopak-15" | "indopak-16" | "madinah-1421"

/**
 * The pages of a printed mushaf, in Hafs ayah numbering.
 *
 * Ayahs run on to the next page in some prints (13 and 16 lines). An ayah counts as on the
 * page it begins on, and `ContinuedPages` tells which pages open in the middle of one.
 */
export interface PageLayout {
  id: PageLayoutId
  /** Name of the print */
  name: string
  /** Lines on a full page */
  linesPerPage: number
  numPages: number
  /**
   * First ayah id to begin on each page, `[0, page1, page2, ..., numAyahs + 1]`. A page on
   * which no ayah begins has the value of the page after it.
   */
  PageList: AyahId[]
  /** Pages that open in the middle of an ayah begun before, ascending */
  ContinuedPages: Page[]
}

/** The ayahs with text on a page, as returned by `getPageAyahs` */
export interface PageAyahs {
  /** `[firstAyahId, lastAyahId]`, with an ayah that is only partly on the page */
  range: AyahRange
  /** The first ayah began on a page before */
  startsMidAyah: boolean
  /** The last ayah runs on to the next page */
  endsMidAyah: boolean
}
