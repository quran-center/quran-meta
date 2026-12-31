/**
 *  Checking data from
 *  https://qurancomplex.gov.sa/en/techquran/dev/
 */

import { createSousi } from "../../../src/sousi"
import { checkKFQCData } from "../checkKFQC"
import data from "../data/SousiData_v2-0.json"

export const checkKFQCSousi = () => checkKFQCData("Sousi", createSousi(), data)
