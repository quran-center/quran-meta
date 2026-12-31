import type { AyahId, Page } from "../types"
import { binarySearch, findPartIndex } from "../utils"
import type { PageAyahs, PageLayout } from "./types"

const isContinued = (page: number, layout: PageLayout): boolean => binarySearch(layout.ContinuedPages, page) >= 0

/**
 * Returns the pages an ayah's text is on, from the one it begins on to the one it ends on.
 *
 * @param ayahId - Ayah id in Hafs numbering
 * @param layout - The page layout
 * @returns `[firstPage, lastPage]`, the same page twice for an ayah on one page
 * @throws RangeError If the ayah id does not exist
 *
 * @example
 * ```ts
 * findPagesOfAyah(289, indopak13) // [63, 65], 2:282 is on three pages
 * findPagesOfAyah(289, indopak15) // one page
 * ```
 *
 * @category Page Layouts
 */
export function findPagesOfAyah(ayahId: AyahId, layout: PageLayout): [first: Page, last: Page] {
  const { PageList, numPages } = layout
  if (!Number.isInteger(ayahId) || ayahId < 1 || ayahId >= PageList[numPages + 1]) {
    throw new RangeError(`Ayah ID must be between 1 and ${PageList[numPages + 1] - 1}`)
  }
  const first = findPartIndex(PageList, ayahId)
  let last = first
  // The ayah a page opens in the middle of is the one before the first to begin there
  while (PageList[last + 1] === ayahId + 1 && isContinued(last + 1, layout)) {
    last++
  }
  return [first as Page, last as Page]
}

/**
 * Returns every ayah with text on a page, also those that are only partly on it. `getPageMeta`
 * leaves out an ayah that runs on from the page before.
 *
 * @param page - Page number, starting at 1
 * @param layout - The page layout
 * @returns The ayahs, and whether the page starts or ends in the middle of one
 * @throws RangeError If the layout has no such page
 *
 * @example
 * ```ts
 * // Page 5 of the 16-line print opens in the middle of 2:25
 * getPageAyahs(5, indopak16).startsMidAyah // true
 * ```
 *
 * @category Page Layouts
 */
export function getPageAyahs(page: Page, layout: PageLayout): PageAyahs {
  const { PageList, numPages } = layout
  if (!Number.isInteger(page) || page < 1 || page > numPages) {
    throw new RangeError(`Page must be between 1 and ${numPages}`)
  }
  const startsMidAyah = isContinued(page, layout)
  return {
    endsMidAyah: isContinued(page + 1, layout),
    range: [startsMidAyah ? PageList[page] - 1 : PageList[page], PageList[page + 1] - 1],
    startsMidAyah
  }
}
