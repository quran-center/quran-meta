/**
 *  Checking data from
 *  https://qurancomplex.gov.sa/en/techquran/dev/
 */

import { createQalun } from "../../../src/qalun"
import { checkKFQCData } from "../checkKFQC"
import data from "../data/QalounData_v2-1.json"

export const checkKFQCQalun = () => checkKFQCData("Qalun", createQalun(), data)
