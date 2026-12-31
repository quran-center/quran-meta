/**
 * Bazzi and Qunbul have no KFQC data. Their lists come from the quranpedia dumps (checked by
 * `pnpm verify:lists`); here the two, both from Ibn Kathir, are compared with each other.
 */

import { checkSiblings } from "../checkSiblings"

export const checkBazzi = () => checkSiblings("Bazzi", "Qunbul")
