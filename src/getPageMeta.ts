import { findSurahAyahByAyahId } from "./findSurahAyahByAyahId"
import type { RiwayaData } from "./lists/types"
import type { AyahId, Page, PageMeta } from "./types"
import { checkValidPage } from "./validation"

/**
 * Retrieves metadata for a specific page of the Quran: the ayahs that begin on it. In a layout
 * whose ayahs run on to the next page, a page on which none begins has the one that fills it.
 *
 * @param pageNum - The page number to retrieve metadata for (1 to `meta.numPages`)
 * @param data - The Lists object for the riwaya.
 * @returns {@link PageMeta} An object containing the page number, first ayah, and last ayah on the page
 * @throws RangeError If the page number is not between 1 and `meta.numPages`
 *
 * @category Page
 */
export function getPageMeta(pageNum: Page, data: RiwayaData): PageMeta {
  checkValidPage(pageNum, data.meta)
  const { PageList } = data
  const lastAyahId: AyahId = PageList[pageNum + 1] - 1
  const firstAyahId: AyahId = Math.min(PageList[pageNum], lastAyahId)

  return {
    first: findSurahAyahByAyahId(firstAyahId, data),
    firstAyahId,
    last: findSurahAyahByAyahId(lastAyahId, data),
    lastAyahId,
    pageNum
  }
}
