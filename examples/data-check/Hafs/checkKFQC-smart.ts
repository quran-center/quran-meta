/** The KFQC Hafs "smart" font data. Its text has no ۩ marks and it uses another page layout. */

import { createHafs } from "../../../src/hafs"
import { checkKFQCData } from "../checkKFQC"
import data from "../data/hafs_smart_v8.json"

export const checkKFQCSmart = () =>
  checkKFQCData("Hafs", createHafs(), data, { marks: false, pages: false, source: "KFQC smart" })
