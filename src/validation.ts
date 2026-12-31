import { getAyahCountInSurah } from "./getAyahCountInSurah"
import type { RiwayaData } from "./lists/types"
import { isValidAyahId, isValidJuz, isValidManzil, isValidPage, isValidRuku, isValidSurah } from "./typeGuards"
import type { AyahId, AyahNo, Juz, Manzil, Page, QuranMeta, Ruku, Surah, SurahAyah } from "./types"

/**
 * Validates if the provided value is a valid Surah number.
 *
 * @param surah - The value to validate, can be a Surah object, number, or unknown type
 * @throws TypeError When the provided value is not an integer
 * @throws RangeError When the provided surah number is outside the valid range (1 to total number of surahs)
 * @remarks This is a type assertion function that ensures the input is a valid Surah
 *
 * @category Validation
 */
export function checkValidSurah(surah: unknown, meta: QuranMeta): asserts surah is Surah {
  if (typeof surah !== "number" || !Number.isInteger(surah)) {
    throw new TypeError("Surah number must be an integer")
  }

  if (!isValidSurah(surah, meta)) {
    throw new RangeError("Surah must be between 1 and " + meta.numSurahs)
  }
}

/**
 * Validates if the given surah and ayah numbers form a valid combination.
 * @param surah - The surah number or Surah object to validate
 * @param ayah - The ayah number or AyahNo object to validate
 * @throws Error If the surah-ayah combination is invalid
 *
 * @category Validation
 */
export function checkValidSurahAyah(surah: unknown, ayah: unknown, data: RiwayaData): asserts ayah is AyahNo {
  checkValidSurahAyahPair([surah, ayah], data)
}

/**
 * Validates that a surah-ayah pair contains valid values
 * @param surahAyah - A tuple containing surah number/object and ayah number
 * @throws RangeError If ayah number is not between 1 and the maximum ayah count for the given surah
 * @throws If surah is invalid (from checkValidSurah)
 * @example
 * ```ts
 * checkValidSurahAyahPair([1, 7]) // Valid
 * checkValidSurahAyahPair([1, 8]) // Throws RangeError
 * ```
 *
 * @category Validation
 */
export function checkValidSurahAyahPair(
  surahAyah: [unknown, unknown],
  data: RiwayaData
): asserts surahAyah is SurahAyah {
  const [surah, ayah] = surahAyah
  checkValidSurah(surah, data.meta)

  if (typeof ayah !== "number" || !Number.isInteger(ayah) || ayah < 1 || ayah > getAyahCountInSurah(surah, data)) {
    throw new RangeError("Ayah must be between 1 and " + getAyahCountInSurah(surah, data))
  }
}

/**
 * Validates and asserts that the given value is a valid Ayah ID.
 * An Ayah ID must be an integer between 1 and the total number of Ayahs.
 *
 * @param ayahId - The value to check as an Ayah ID
 * @throws TypeError If the value is not an integer
 * @throws RangeError If the value is not within valid Ayah ID range
 *
 * @category Validation
 */
export function checkValidAyahId(ayahId: unknown, meta: QuranMeta): asserts ayahId is AyahId {
  if (typeof ayahId !== "number" || !Number.isInteger(ayahId)) {
    throw new TypeError("Ayah ID must be an integer")
  }
  if (!isValidAyahId(ayahId, meta)) {
    throw new RangeError("Ayah ID must be between 1 and " + meta.numAyahs)
  }
}

/**
 * Throws unless the value is a whole number from 1 to `max`.
 * For parts that have no public assertion function of their own.
 *
 * @param x - The value to check
 * @param max - The last valid number
 * @param label - What the number is, for the error message
 * @throws TypeError If the value is not an integer
 * @throws RangeError If the value is not between 1 and `max`
 *
 * @internal
 */
export function checkPartNumber(x: unknown, max: number, label: string): void {
  if (typeof x !== "number" || !Number.isInteger(x)) {
    throw new TypeError(`${label} must be an integer`)
  }
  if (x < 1 || x > max) {
    throw new RangeError(`${label} must be between 1 and ${max}`)
  }
}

/**
 * Checks if a value is a valid Page number.
 * @param x - The value to check
 * @throws TypeError When the value is not an integer
 * @throws RangeError When the value is not within valid page range (1 to numPages)
 * @remarks This is a type assertion function that ensures a value is a valid Page number
 *
 * @category Validation
 */
export function checkValidPage(x: unknown, meta: QuranMeta): asserts x is Page {
  if (typeof x !== "number" || !Number.isInteger(x)) {
    throw new TypeError("Page must be an integer")
  }
  if (!isValidPage(x, meta)) {
    throw new RangeError("Page must be between 1 and " + meta.numPages)
  }
}

/**
 * Type guard that checks if a value is a valid Juz number.
 * Throws TypeError if value is not an integer.
 * Throws RangeError if value is outside valid Juz range.
 *
 * @param x - Value to check
 * @throws TypeError If value is not an integer
 * @throws RangeError If value is not between 1 and the total number of Juz
 *
 * @category Validation
 */
export function checkValidJuz(x: unknown, meta: QuranMeta): asserts x is Juz {
  if (typeof x !== "number" || !Number.isInteger(x)) {
    throw new TypeError("Juz must be an integer")
  }
  if (!isValidJuz(x, meta)) {
    throw new RangeError("Juz must be between 1 and " + meta.numJuzs)
  }
}

/**
 * Type guard that checks if a value is a valid Ruku number.
 * @param x - The value to check
 * @throws TypeError If the value is not an integer number
 * @throws RangeError If the number is not within valid Ruku range
 * @example
 * ```ts
 * checkValidRuku(5); // OK
 * checkValidRuku("5"); // Throws TypeError
 * checkValidRuku(999); // Throws RangeError
 * ```
 *
 * @category Validation
 */
export function checkValidRuku(x: unknown, meta: QuranMeta): asserts x is Ruku {
  if (typeof x !== "number" || !Number.isInteger(x)) {
    throw new TypeError("Ruku must be an integer")
  }
  if (!isValidRuku(x, meta)) {
    throw new RangeError("Ruku must be between 1 and " + meta.numRukus)
  }
}

/**
 * Type guard that checks if a value is a valid Manzil number.
 * @param x - The value to check
 * @throws TypeError If the value is not an integer
 * @throws RangeError If the value is not within valid Manzil range (1 to max manzils)
 * @remarks This is an assertion function that ensures the input is a valid Manzil type
 *
 * @category Validation
 */
export function checkValidManzil(x: unknown, meta: QuranMeta): asserts x is Manzil {
  if (typeof x !== "number" || !Number.isInteger(x)) {
    throw new TypeError("Manzil must be an integer")
  }
  if (!isValidManzil(x, meta)) {
    throw new RangeError("Manzil must be between 1 and " + meta.numManzils)
  }
}
