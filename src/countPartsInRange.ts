import { getList } from "./lists/getList"
import type { PartType, RiwayaData } from "./lists/types"
import type { AyahId } from "./types"
import { findPartIndex } from "./utils"
import { checkValidAyahId } from "./validation"

/** The boundary list of any kind of part as plain ayah ids, sentinels included */
export function getPartStarts(type: PartType, data: RiwayaData): AyahId[] {
  return getList(type, data).map((entry) => (typeof entry === "number" ? entry : entry[0]))
}

/**
 * How many parts lie before an ayah, with fractions: 1.5 is halfway through the second part.
 * Takes `numAyahs + 1` too, for the end of the Quran.
 */
export function getPartPosition(starts: readonly AyahId[], ayahId: AyahId): number {
  const index = findPartIndex(starts, ayahId)
  if (index === starts.length - 1) {
    return index - 1
  }
  return index - 1 + (ayahId - starts[index]) / (starts[index + 1] - starts[index])
}

/** Checks that both ends exist and are in reading order */
export function checkAyahRange(from: AyahId, to: AyahId, data: RiwayaData): void {
  checkValidAyahId(from, data.meta)
  checkValidAyahId(to, data.meta)
  if (from > to) {
    throw new RangeError(`The range must not end (${to}) before it starts (${from})`)
  }
}

/**
 * Counts how many pages, juzs, rukus or other parts a range of ayahs covers, with fractions
 * for parts that are only partly in it. Within a part, every ayah counts the same.
 *
 * @param from - First ayah id of the range
 * @param to - Last ayah id of the range, included
 * @param type - The kind of part to count
 * @param data - The Lists object for the riwaya
 * @returns The number of parts
 * @throws RangeError If an ayah id does not exist or the range ends before it starts
 * @throws Error If the riwaya has no data for that kind of part
 *
 * @example
 * ```ts
 * countPartsInRange(1, 6236, "page", HafsLists) // 604
 * countPartsInRange(1, 148, "juz", HafsLists) // 1
 * countPartsInRange(1, 74, "juz", HafsLists) // 0.5
 * ```
 *
 * @category Ranges & Iteration
 */
export function countPartsInRange(from: AyahId, to: AyahId, type: PartType, data: RiwayaData): number {
  checkAyahRange(from, to, data)
  const starts = getPartStarts(type, data)
  return getPartPosition(starts, to + 1) - getPartPosition(starts, from)
}
