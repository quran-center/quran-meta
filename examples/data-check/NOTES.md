# Data verification notes

## Warsh boundaries

Warsh juz and quarter boundaries use the QPC Warsh corrections supplied in [issue #56](https://github.com/quran-center/quran-meta/issues/56), stored in `examples/data-check/data/warsh-boundaries.json`. These replace the Quranpedia juz and quarter values during generation and verification. An ayah belongs to the division where its text starts.

## Boundaries numbered as in Hafs

The Quranpedia dumps number many boundaries with the Hafs ayah number, also in riwayas that count ayahs differently. Hafs 2:142, the start of juz 2, is 2:141 in Douri, but the dump has 2:142. The lists are corrected as follows:

- **Rukus, all riwayas**: they start at the same words as in Hafs, so the Hafs list is converted by text (`boundaries.ts`). This also corrects 10 rukus in Qalun.
- **Bazzi and Qunbul juz and quarters**: converted from Hafs by text as well. Most of the dump already agreed; the rest was off by one or two ayahs, for example juz 17 at 20:134 instead of 21:1. No KFQC data exists to confirm them.
- **Douri and Sousi juz and quarters**: derived from the ۞ marks in the KFQC text by `derive-eighths.ts` and stored in `data/douri-boundaries.json`. These mushafs place some quarters elsewhere than Hafs and Warsh, so they cannot be converted.

### How the Douri and Sousi quarters are derived

The KFQC text marks each eighth of a hizb with ۞, but not where an eighth starts at the first ayah of a surah. With 16 eighths in a juz, the marks and surah starts determine the eighths, and every second one is a quarter. Where there are more surah starts than gaps (mostly juz 25 to 30), the most even split is used, with a small preference for the Hafs quarter starts. The script applies the same procedure to the KFQC Warsh text and fails unless it gives exactly the 240 quarters from issue #56.

The `jozz` field of the KFQC data is used for the juz starts, except for juz 11 (9:95, not 9:93) and juz 26 (46:1, not 45:32), where the text has no ۞ at the ayah the field gives.

## Eighths (thumun al-hizb) of Warsh, Douri and Sousi

The same script gives the eighths. Where a ۞ is inside an ayah (12 in Warsh, 3 in Douri and Sousi), the ayah that contains it is the first of the eighth, as in the Qalun list. This is an exception to the rule that an ayah belongs to the division where its text starts. It affects no quarter or juz.

- **Warsh**: 478 of 480 agree with the Moroccan Muhammadi mushaf (`data/muhammadi-eighths.json`). Eighths 28 and 140 start one ayah later here, at 2:226 and 7:200, where the KFQC text has the ۞.
- **Douri and Sousi**: the two KFQC texts agree with each other, but there is no other source to compare with. In juz 13, 16, 19 to 21 and 23 to 30 there are more surah starts than unmarked eighths, so the choice between them rests on the even split.

## Open question: Qalun quarters and eighths

KFQC has no ۞ at quarters 153, 169, 186, 214, 224 and 235 of `QalunLists`. For 153, 169 and 186 the mark is at 27:61, 33:35 and 39:51, a few ayahs later. Quarters 153 and 169 are also the starts of juz 20 and 22, where the KFQC `jozz` field agrees with the list and not with the mark. Ten more eighths, inside quarters, have no ۞ either. They are all listed in `accepted-differences.json` and unchanged until a printed Qalun mushaf settles it.

## Accepted differences

`pnpm verify` and `pnpm verify:lists` compare every difference with `accepted-differences.json`. After reviewing a change, record it with `pnpm verify --accept` or `pnpm verify:lists --accept` and fill in the reason.
