/**
 * Moves boundary lists (juz, quarters, rukus) from one riwaya's ayah numbering to another's.
 *
 * Rukus and, unless a mushaf says otherwise, juz and quarters start at the same words in every
 * riwaya, but not at the same ayah number: Hafs 2:142 is 2:141 in Warsh and Douri. Copying the
 * numbers instead of following the text was the cause of issue #56.
 */

import { convertAyah } from "../../src/convert/convertAyah"
import { findSurahAyahByAyahId } from "../../src/findSurahAyahByAyahId"
import { getListsOfRiwaya } from "../../src/lists"
import type { RiwayaName } from "../../src/lists/types"

/**
 * @param list - Boundary list in the `from` riwaya: `[0, first ayah ids..., numAyahs + 1]`
 * @returns The list with the same words as boundaries, in ayah ids of the `to` riwaya
 */
export function mapBoundaries(list: readonly number[], from: RiwayaName, to: RiwayaName): number[] {
  const source = getListsOfRiwaya(from)
  const target = getListsOfRiwaya(to)
  const mapped = list.slice(1, -1).map((ayahId) => {
    const [surah, ayah] = convertAyah(...findSurahAyahByAyahId(ayahId, source), from, to)
    return target.SurahList[surah][0] + ayah - 1
  })
  return [0, ...mapped, target.meta.numAyahs + 1]
}
