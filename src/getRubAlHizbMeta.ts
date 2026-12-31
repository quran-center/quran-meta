import { findSurahAyahByAyahId } from "./findSurahAyahByAyahId"
import type { RiwayaData } from "./lists/types"
import { getRubAlHizb } from "./getRubAlHizb"
import type { AyahId, RubAlHizbId, RubAlHizbMeta } from "./types"
import { checkPartNumber } from "./validation"

/**
 * Retrieves the metadata for a specific quarter (rub' al-hizb) of the Quran.
 *
 * @param quarterIndex - The index of the quarter (rub' al-hizb) to retrieve metadata for, where 1 is the first quarter.
 * @param data - The Lists object for the riwaya.
 * @returns An object containing the metadata for the specified quarter, including the juz' (part), hizb (section), and the quarter (rub' al-hizb) index.
 * @throws TypeError If the index is not an integer
 * @throws RangeError If the riwaya has no such quarter
 *
 * @category Hizb
 */
export function getRubAlHizbMeta(quarterIndex: RubAlHizbId, data: RiwayaData): RubAlHizbMeta {
  checkPartNumber(quarterIndex, data.meta.numRubAlHizbs, "Rub al-hizb")
  const res = getRubAlHizb(quarterIndex)
  const { HizbQuarterList } = data
  const [firstAyahId, nextJuzAyahId]: [AyahId, AyahId] = [
    HizbQuarterList[quarterIndex],
    HizbQuarterList[quarterIndex + 1]
  ]
  const lastAyahId = nextJuzAyahId - 1

  return {
    first: findSurahAyahByAyahId(firstAyahId, data),
    firstAyahId,
    last: findSurahAyahByAyahId(lastAyahId, data),
    lastAyahId,
    ...res
  }
}
