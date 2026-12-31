/**
 *  Checking data from
 *  https://qurancomplex.gov.sa/en/techquran/dev/
 */

import { createHafs } from "../../../src/hafs"
import { checkKFQCData } from "../checkKFQC"
import data from "../data/hafsData_v2-0.json"

export const checkKFQCHafs = () => checkKFQCData("Hafs", createHafs(), data)
