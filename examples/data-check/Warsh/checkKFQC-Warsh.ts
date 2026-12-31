/**
 *  Checking data from
 *  https://qurancomplex.gov.sa/en/techquran/dev/
 */

import { createWarsh } from "../../../src/warsh"
import { checkKFQCData } from "../checkKFQC"
import data from "../data/warshData_v2-1.json"

export const checkKFQCWarsh = () => checkKFQCData("Warsh", createWarsh(), data)
