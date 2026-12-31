import type { RiwayaData } from "./lists/types"
import type { AyahId } from "./types"
import { lastIndexOf } from "./utils"
import { checkValidAyahId } from "./validation"

/**
 * Determines if the given ayah is the first ayah of a page.
 *
 * @param ayahId - The ayah id .
 * @param data - The Lists object for the riwaya.
 * @returns The page number if the ayah is the first ayah of the page, otherwise -1.
 *
 * @category Page
 */
export function isAyahPageFirst(ayahId: AyahId, data: RiwayaData): number {
  const { PageList, meta } = data
  checkValidAyahId(ayahId, meta)
  return lastIndexOf(PageList, ayahId)
  // Return PageList.findIndex((x: AyahId) => x == ayahId)
}
