/**
 * Collects the differences between quran-meta and its sources and compares them with the
 * accepted ones in accepted-differences.json, so that `pnpm verify` and `pnpm verify:lists`
 * fail on a new difference and on an accepted one that no longer occurs.
 *
 * After reviewing the differences, record them with `--accept` and give every group a reason.
 */

import { readFileSync, writeFileSync } from "node:fs"
import { fileURLToPath } from "node:url"

interface AcceptedGroup {
  reason: string
  /** Where the difference is -> "<quran-meta value> (source: <source value>)" */
  differences: Record<string, string>
}

type Value = string | number | boolean | undefined

const acceptedFile = fileURLToPath(new URL("accepted-differences.json", import.meta.url))
const maxReportsPerGroup = 10

const found = new Map<string, Record<string, string>>()

/**
 * @param group - The source and riwaya, e.g. `"KFQC Hafs"`
 * @param where - The value that differs, e.g. `"juz of 3:92"`
 */
export function reportMismatch(group: string, where: string, ours: Value, source: Value): void {
  const differences = found.get(group) ?? {}
  differences[where] = `${ours} (source: ${source})`
  found.set(group, differences)
}

/** Reports a mismatch when the two values are not the same */
export function expectSame(group: string, where: string, ours: Value, source: Value): void {
  if (ours !== source) {
    reportMismatch(group, where, ours, source)
  }
}

/**
 * Compares what was reported with the accepted differences and prints a summary.
 *
 * @param groups - Every group that was checked, including those without mismatches
 * @param accept - Record the current differences instead of comparing them
 * @returns Whether every group is as expected
 */
export function finishChecks(groups: readonly string[], accept = false): boolean {
  const accepted = JSON.parse(readFileSync(acceptedFile, "utf8")) as Record<string, AcceptedGroup>
  const unchecked = [...found.keys()].filter((group) => !groups.includes(group))
  if (unchecked.length > 0) {
    throw new Error(`Mismatches reported for unknown groups: ${unchecked.join(", ")}`)
  }

  let ok = true
  for (const group of groups) {
    const differences = found.get(group) ?? {}
    if (accept) {
      if (Object.keys(differences).length > 0) {
        accepted[group] = { reason: accepted[group]?.reason ?? "TODO: explain", differences }
      } else {
        delete accepted[group]
      }
      continue
    }

    const known = accepted[group]?.differences ?? {}
    const problems = [
      ...Object.keys(differences)
        .filter((where) => differences[where] !== known[where])
        .map((where) => `${where}: ${differences[where]}`),
      ...Object.keys(known)
        .filter((where) => !(where in differences))
        .map((where) => `${where}: accepted difference no longer occurs, was ${known[where]}`)
    ]
    if (problems.length > 0) {
      ok = false
      console.error(`✗ ${group}: ${problems.length} unexpected`)
      for (const problem of problems.slice(0, maxReportsPerGroup)) {
        console.error(`    ${problem}`)
      }
      if (problems.length > maxReportsPerGroup) {
        console.error(`    ... and ${problems.length - maxReportsPerGroup} more`)
      }
    } else {
      const count = Object.keys(known).length
      console.log(`✓ ${group}${count > 0 ? ` (${count} accepted differences: ${accepted[group].reason})` : ""}`)
    }
  }

  if (accept) {
    writeFileSync(acceptedFile, `${JSON.stringify(accepted, null, 2)}\n`)
    console.log(`Wrote ${acceptedFile}`)
  }
  return ok
}
