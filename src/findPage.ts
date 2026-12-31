import { findAyahIdBySurah } from "./findAyahIdBySurah"
import type { RiwayaData } from "./lists/types"
import type { AyahId, AyahNo, Page, Surah } from "./types"
import { findPartIndex } from "./utils"
import { checkValidSurah } from "./validation"

/**
 * Finds the page number for the given Surah and Ayah number. An ayah that runs on to the
 * next page, as in some Indo-Pak layouts, is on the page it begins on.
 *
 * @param surah - The Surah to find the page for.
 * @param ayah - The Ayah number to find the page for.
 * @param data - The Lists object for the riwaya.
 * @returns The page number for the given Surah and Ayah.
 *
 * @category Page
 */
export function findPage(surah: Surah, ayah: AyahNo, data: RiwayaData): Page {
  checkValidSurah(surah, data.meta)
  const ayahId: AyahId = findAyahIdBySurah(surah, ayah, data)
  return findPartIndex(data.PageList, ayahId) as Page
}
