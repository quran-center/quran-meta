/**
 *  Checking data from
 *  https://qurancomplex.gov.sa/en/techquran/dev/
 */

import { createShuba } from "../../../src/shuba"
import { checkKFQCData } from "../checkKFQC"
import data from "../data/shubaData_v2-0.json"

export const checkKFQCShuba = () => checkKFQCData("Shuba", createShuba(), data)
