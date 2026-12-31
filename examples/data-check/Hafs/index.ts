import { checkQuranApi } from "./checkQuranApi"
import { checkKFQCHafs } from "./checkKFQC-hafs"
import { checkKFQCSmart } from "./checkKFQC-smart"
import { checkTanzil } from "./checkTanzil"
import { checkQuranCloud } from "./checkQuranCloud"

/** @returns The names of the checked groups, for `finishChecks` */
export const checkHafs = (): string[] => [
  checkQuranApi(),
  checkTanzil(),
  checkQuranCloud(),
  checkKFQCSmart(),
  checkKFQCHafs()
]
