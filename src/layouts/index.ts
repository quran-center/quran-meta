/**
 * Page layouts of printed mushafs other than the 604-page Madinah mushaf of 1405 AH, which
 * is the built-in one. All follow the Hafs ayah numbering.
 *
 * @example
 * ```typescript
 * import { QuranRiwaya, customizeRiwaya, getListsOfRiwaya } from "quran-meta"
 * import { indopak15 } from "quran-meta/layouts"
 *
 * const quran = QuranRiwaya.create(customizeRiwaya(getListsOfRiwaya("Hafs"), { PageList: indopak15.PageList }))
 * quran.meta.numPages // 610
 * ```
 *
 * @module
 */

export type { PageAyahs, PageLayout, PageLayoutId } from "./types"
export { findPagesOfAyah, getPageAyahs } from "./pages"
export { indopak13 } from "./indopak13"
export { indopak13Taj } from "./indopak13Taj"
export { indopak15 } from "./indopak15"
export { indopak16 } from "./indopak16"
export { madinah1421 } from "./madinah1421"
