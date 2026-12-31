import { findSurahAyahByAyahId } from "./findSurahAyahByAyahId"
import type { RiwayahsWith } from "./lists/types"
import { getThumunAlHizb } from "./getThumunAlHizb"
import type { AyahId, ThumunAlHizbId, ThumunAlHizbMeta } from "./types"
import { checkPartNumber } from "./validation"

/**
 * Retrieves the metadata for a specific quarter (rub' al-hizb) of the Quran.
 *
 * @param eighthIndex - The index of the Eighth (thumun' al-hizb) to retrieve metadata for, where 1 is the first quarter.
 * @param data - The Lists object for the riwaya.
 * @returns An object containing the metadata for the specified quarter, including the juz' (part), hizb (section), and the quarter (rub' al-hizb) index.
 * @throws TypeError If the index is not an integer
 * @throws RangeError If the riwaya has no such eighth
 *
 * @category Hizb
 */
export function getThumunAlHizbMeta(
  eighthIndex: ThumunAlHizbId,
  data: RiwayahsWith<"HizbEighthList">
): ThumunAlHizbMeta {
  const { HizbEighthList } = data
  if (!HizbEighthList) {
    throw new Error(`Riwaya ${data.meta.riwayaName} does not have Hizb Eighth List data.`)
  }
  checkPartNumber(eighthIndex, data.meta.numThumunAlHizbs, "Thumun al-hizb")
  const res = getThumunAlHizb(eighthIndex)
  const [firstAyahId, nextJuzAyahId]: [AyahId, AyahId] = [HizbEighthList[eighthIndex], HizbEighthList[eighthIndex + 1]]
  const lastAyahId = nextJuzAyahId - 1

  return {
    first: findSurahAyahByAyahId(firstAyahId, data),
    firstAyahId,
    last: findSurahAyahByAyahId(lastAyahId, data),
    lastAyahId,
    ...res
  }
}
