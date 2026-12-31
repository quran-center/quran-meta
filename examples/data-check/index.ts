/**
 * Checks the lists in src/lists against the external sources in data/. Run with `pnpm verify`.
 *
 * Fails on any difference that is not recorded in accepted-differences.json.
 * `pnpm verify --accept` records the current differences; give new groups a reason.
 *
 * To cross-check all riwaya lists against the quranpedia data dumps
 * (or generate missing ones), run `pnpm verify:lists` - see generate-riwayah-lists.ts
 */

import { checkBazzi } from "./Bazzi"
import { checkDouri } from "./Douri"
import { checkHafs } from "./Hafs"
import { finishChecks } from "./mismatches"
import { checkQalun } from "./Qalun"
import { checkShuba } from "./Shuba"
import { checkSousi } from "./Sousi"
import { checkWarsh } from "./Warsh"
import { checkMuhammadi } from "./Warsh/checkMuhammadi"

const groups = [
  ...checkHafs(),
  checkQalun(),
  checkWarsh(),
  checkMuhammadi(),
  checkDouri(),
  checkSousi(),
  checkShuba(),
  checkBazzi()
]

if (!finishChecks(groups, process.argv.includes("--accept"))) {
  process.exitCode = 1
}
