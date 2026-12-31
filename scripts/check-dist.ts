/**
 * Loads what is published: every entry point through the package's own `exports` map, and the
 * <script> bundles in a bare global scope. The unit tests run against src/ and would not
 * notice a missing file, a wrong export path or a bundle that fails to start.
 *
 * Usage: pnpm build && node scripts/check-dist.ts
 */

import assert from "node:assert/strict"
import { existsSync, readFileSync } from "node:fs"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"
import { createContext, runInContext } from "node:vm"

const root = join(dirname(fileURLToPath(import.meta.url)), "..")
const pkg = JSON.parse(readFileSync(join(root, "package.json"), "utf8"))

/** The parts of the entry points that are used here */
interface Entry {
  findSurahAyahByAyahId: (ayahId: number) => [surah: number, ayah: number]
  getSurahName: (surah: number) => unknown
  getSurahNames: (lang: string) => unknown[]
  getSurahNamesAsync: (lang: string) => Promise<unknown[]>
  indopak15: { numPages: number }
  languages: string[]
  meta: { numAyahs: number; riwayaName: string }
}

const checkRoot = (m: Entry) => assert.deepEqual(m.getSurahName(2), ["Al-Baqara", "The Cow"])
const checkI18n = (m: Entry) => {
  for (const lang of m.languages) {
    assert.equal(m.getSurahNames(lang).length, 116, lang)
  }
}

const checks: Record<string, (m: Entry) => void | Promise<void>> = {
  ".": checkRoot,
  "./i18n": checkI18n,
  "./i18n/async": async (m) => {
    const tables = await Promise.all(m.languages.map((lang) => m.getSurahNamesAsync(lang)))
    assert.ok(tables.every((names) => names.length === 116))
  },
  "./layouts": (m) => assert.equal(m.indopak15.numPages, 610)
}

async function checkExport(path: string, target: string | { default: string; types: string }) {
  if (typeof target === "string") {
    assert.ok(existsSync(join(root, target)), target)
    return
  }
  assert.ok(existsSync(join(root, target.types)), target.types)
  const entry: Entry = await import(pkg.name + path.slice(1))
  if (checks[path]) {
    await checks[path](entry)
  } else {
    // A riwaya entry point. The last surah has 6 or 7 ayahs, depending on the riwaya
    assert.equal(entry.meta.riwayaName.toLowerCase(), path.slice(2))
    assert.equal(entry.findSurahAyahByAyahId(entry.meta.numAyahs)[0], 114)
  }
  console.log(`ok   ${pkg.name}${path.slice(1)}`)
}

await Promise.all(
  Object.entries<string | { default: string; types: string }>(pkg.exports).map(([path, target]) =>
    checkExport(path, target)
  )
)

for (const [file, name, check] of [
  [pkg.unpkg, "quranMeta", checkRoot],
  ["dist/quran-meta-i18n.iife.js", "quranMetaI18n", checkI18n]
] as const) {
  const scope = createContext({})
  runInContext(readFileSync(join(root, file), "utf8"), scope)
  // Copied out of the other realm, whose arrays have a different prototype
  const bundle: Entry = runInContext(name, scope)
  check({ ...bundle, getSurahName: (surah) => [...(bundle.getSurahName(surah) as unknown[])] })
  console.log(`ok   ${file} (${name})`)
}
