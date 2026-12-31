/**
 *  Checking data from
 *  https://qurancomplex.gov.sa/en/techquran/dev/
 */

import { createDouri } from "../../../src/douri"
import { checkKFQCData } from "../checkKFQC"
import data from "../data/DouriData_v2-0.json"

export const checkKFQCDouri = () => checkKFQCData("Douri", createDouri(), data)
