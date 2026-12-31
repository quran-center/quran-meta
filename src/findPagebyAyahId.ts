import type { RiwayaData } from "./lists/types"
import type { AyahId, Page } from "./types"
import { findPartIndex } from "./utils"
import { checkValidAyahId } from "./validation"

/**
 * Returns the page number for a given ayah ID in the Quran. An ayah that runs on to the
 * next page, as in some Indo-Pak layouts, is on the page it begins on.
 *
 * @param ayahId - A numeric identifier representing a verse (ayah) in the Quran
 * @param data - The Lists object for the riwaya.
 * @returns The page number where the specified ayah can be found
 * @throws Will throw an error if the ayahId is invalid
 *
 * @example
 * ```ts
 * const page = findPageByAyahId(142, HafsLists); // Returns the page number containing ayah 142
 * ```
 *
 * @category Page
 */
export function findPageByAyahId(ayahId: AyahId, data: RiwayaData): Page {
  checkValidAyahId(ayahId, data.meta)
  return findPartIndex(data.PageList, ayahId) as Page
}

/**
 * Old spelling of {@link findPageByAyahId}.
 *
 * @deprecated Use {@link findPageByAyahId}, which matches `findJuzByAyahId` and the other `By` functions.
 *
 * @category Page
 */
export const findPagebyAyahId: typeof findPageByAyahId = findPageByAyahId
