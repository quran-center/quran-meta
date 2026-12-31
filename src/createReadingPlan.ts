import { checkAyahRange, getPartPosition, getPartStarts } from "./countPartsInRange"
import { findSurahAyahByAyahId } from "./findSurahAyahByAyahId"
import type { RiwayaData } from "./lists/types"
import type { ReadingPlanDay, ReadingPlanOptions } from "./types"
import { findPartIndex } from "./utils"

/**
 * Splits the Quran, or a range of it, into daily portions, e.g. to finish in 30 days.
 *
 * Every day ends at the end of a unit (page, juz, ruku, ...), the one nearest to an equal
 * share of the pages. Rukus and surahs differ a lot in length, so an equal number of them a
 * day would not be an equal amount of reading.
 *
 * To catch up after missed days, make a new plan from the next unread ayah over the days
 * that are left.
 *
 * @param options - Number of days, and optionally the unit and the range to read
 * @param data - The Lists object for the riwaya
 * @returns One portion per day, in order, together covering the whole range
 * @throws RangeError If `days` is not a positive integer or there are fewer units than days
 * @throws RangeError If an ayah id does not exist or the range ends before it starts
 * @throws Error If the riwaya has no data for that unit (e.g. thumun al-hizb in Hafs)
 *
 * @example
 * ```ts
 * const plan = createReadingPlan({ days: 30, unit: "ruku" }, HafsLists)
 * plan[0].first // [1, 1]
 *
 * // 10 days left, stopped after 18:110
 * createReadingPlan({ days: 10, from: 2251 }, HafsLists)
 * ```
 *
 * @category Ranges & Iteration
 */
export function createReadingPlan(options: ReadingPlanOptions, data: RiwayaData): ReadingPlanDay[] {
  const { days, unit = "page", from = 1, to = data.meta.numAyahs } = options
  if (!Number.isInteger(days) || days < 1) {
    throw new RangeError("days must be a positive integer")
  }
  checkAyahRange(from, to, data)

  const starts = getPartStarts(unit, data)
  // Where a day can start: the range's first ayah, then every unit that starts in the range
  const cuts = [...new Set([from, ...starts.filter((id) => id > from && id <= to)])]
  const units = cuts.length
  if (days > units) {
    throw new RangeError(`Cannot split ${units} ${unit} parts over ${days} days, use a smaller unit or fewer days`)
  }
  cuts.push(to + 1)

  const pageStarts = getPartStarts("page", data)
  const positions = cuts.map((id) => getPartPosition(pageStarts, id))
  const share = (positions[units] - positions[0]) / days

  const plan: ReadingPlanDay[] = []
  let begin = 0
  for (let day = 1; day <= days; day++) {
    const target = positions[0] + share * day
    // Leave at least one unit for each of the other days; the last day takes what is left
    const latest = units - (days - day)
    let end = day === days ? units : begin + 1
    while (end < latest && Math.abs(positions[end + 1] - target) < Math.abs(positions[end] - target)) {
      end++
    }

    const firstAyahId = cuts[begin]
    const lastAyahId = cuts[end] - 1
    plan.push({
      day,
      first: findSurahAyahByAyahId(firstAyahId, data),
      firstAyahId,
      firstPart: findPartIndex(starts, firstAyahId),
      last: findSurahAyahByAyahId(lastAyahId, data),
      lastAyahId,
      lastPart: findPartIndex(starts, lastAyahId),
      pages: positions[end] - positions[begin]
    })
    begin = end
  }
  return plan
}
