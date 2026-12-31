import type { RiwayaData } from "./lists/types"
import { isValidAyahNo, isValidSurah } from "./typeGuards"
import type { AyahNo, Surah, SurahAyahSegment } from "./types"
import { checkValidSurahAyah } from "./validation"

/**
 * Splits a string representation of Quran reference into surah and ayah components
 * @param str - The string to parse, expected format: "surah:ayah" or "surah:ayahStart-ayahEnd"
 * @param isStrict - If true, the whole string must be a reference; only whitespace around the numbers is ignored. Defaults to true. If false, allows for additional characters in the string
 * @returns A tuple containing surah number and either a single ayah number or a range [start, end]
 * @throws Error If the string format is invalid
 * @throws Error If surah number is invalid
 * @throws Error If ayah number(s) are invalid
 * @throws Error If ayah range is invalid (start should be less than end)
 * @example
 * ```ts
 * ayahStringSplitter("2:255") // returns [2, 255]
 * ayahStringSplitter("1:1-7") // returns [1, [1, 7]]
 * ```
 *
 * @category Parsing & Formatting
 */
export function ayahStringSplitter(str: string, isStrict = true, data: RiwayaData): SurahAyahSegment {
  const result = isStrict ? string2NumberSplitterStrict(str) : string2NumberSplitter(str)
  if (!result) {
    throw new Error("Invalid string format: " + str)
  }

  const { surahOrAyah: surahX, ayah, ayahTo } = result
  const { meta } = data

  if (!isValidSurah(surahX, meta)) {
    throw new Error("Invalid surah number: " + str)
  }
  const surah: Surah = surahX

  let ayahs: AyahNo | [AyahNo, AyahNo]
  // Without a range the strict splitter gives NaN and the lenient one 0, so "2:5-0" is only a range in strict mode
  const hasRange = isStrict ? !Number.isNaN(ayahTo) : Boolean(ayahTo)
  if (hasRange) {
    checkValidSurahAyah(surah, ayah, data)
    checkValidSurahAyah(surah, ayahTo, data)
    if (ayah > ayahTo) {
      throw new Error("Invalid ayah range: " + str)
    }
    ayahs = [ayah, ayahTo]
  } else {
    if (!isValidAyahNo(ayah)) {
      throw new Error("Error in data " + str)
    }
    checkValidSurahAyah(surah, ayah, data)
    ayahs = ayah
  }

  return [surah, ayahs]
}

/**
 * Splits a string containing surah and ayah numbers into their numeric components.
 *
 * @param str - Input string containing numbers separated by non-digits (e.g., "2:255" or "2 255" or "2-255")
 * @returns An object containing the parsed numbers, or null if parsing fails
 *          - ayah: The ayah number if present
 *          - ayahTo: The ending ayah number if a range is specified
 *          - surahOrAyah: The surah number
 * @example
 * stringNumberSplitter("2:255") // returns \{ ayah: 255, ayahTo: 0, surahOrAyah: 2 \}
 * stringNumberSplitter("2:255-260") // returns \{ ayah: 255, ayahTo: 260, surahOrAyah: 2 \}
 * stringNumberSplitter("invalid") // returns null
 *
 * @category Parsing & Formatting
 */
export function string2NumberSplitter(str: string): { ayah?: number; ayahTo?: number; surahOrAyah?: number } | null {
  const sr = /(?<surah>\d{1,3})\D*(?<ayah>\d{0,3})\D*(?<ayahTo>\d{0,3})/.exec(str)

  if (sr?.groups && Number(sr.groups.surah) > 0 /* && sr.groups.surah <= 114 */) {
    const {
      ayah,
      ayahTo,
      surah
    }: {
      surah?: string
      ayah?: string
      ayahTo?: string
    } = sr.groups

    return { ayah: +ayah, ayahTo: +ayahTo, surahOrAyah: +surah }
  }
  return null
}

/**
 * Splits a string in the format "surah:ayah" or "surah:ayah-ayah" into its numeric components.
 *
 * @param str - The input string to parse in the format "surah:ayah" or "surah:ayah-ayah"
 * @returns An object containing the parsed numbers:
 *          - surahOrAyah: The surah number
 *          - ayah: The first or only ayah number
 *          - ayahTo: The ending ayah number (if range specified)
 * @throws Error When the input is not exactly one reference, e.g. "2:255abc", "2:1:3" or "2:1-2-3"
 *
 * @example
 * string2NumberSplitterStrict("2:255")    // returns \{ surahOrAyah: 2, ayah: 255, ayahTo: NaN \}
 * string2NumberSplitterStrict("2:255-260") // returns \{ surahOrAyah: 2, ayah: 255, ayahTo: 260 \}
 *
 * @category Parsing & Formatting
 */
export function string2NumberSplitterStrict(
  str: string
): { ayah?: number; ayahTo?: number; surahOrAyah?: number } | null {
  const ref = str.trim()
  if (!ref.includes(":")) {
    throw new Error("Expected surah:ayah format: " + str)
  }
  if (ref.endsWith(":")) {
    throw new Error("Error in data " + str)
  }

  // Match the whole string: Number.parseInt would accept trailing text such as "255abc"
  const match = /^(\d+)\s*:\s*(\d+)(?:\s*-\s*(\d+))?$/.exec(ref)
  if (!match) {
    throw new TypeError("Error in surah format " + str)
  }

  const [, surah, ayah, ayahTo] = match
  return { ayah: Number(ayah), ayahTo: ayahTo === undefined ? Number.NaN : Number(ayahTo), surahOrAyah: Number(surah) }
}
