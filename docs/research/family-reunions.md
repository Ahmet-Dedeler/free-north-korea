# Inter-Korean separated family reunions

Checked 2026-12-13. South Korean government figures, both sides combined. Count family members who met through official arrangements, separately from private contacts. These are reported participation counts, not a register of unique people across events.

**The Ministry's 24,509 people in 4,912 families include 1985.** The 21 numbered in-person rounds start in 2000. The 1985 hometown visits are separate from those rounds, but included in the cumulative count.

| Official meetings | Families | People |
| --- | ---: | ---: |
| 1985 hometown visits | 65 | 157 |
| In person, rounds 1 to 21 from 2000 through August 2018 | 4,290 | 20,604 |
| All in person, including 1985 | 4,355 | 20,761 |
| Live video, 7 rounds | 557 | 3,748 |
| Both modes from 2000 | 4,847 | 24,352 |
| Both modes including 1985 | 4,912 | 24,509 |

The subtotal rows overlap. For a chart starting in 2000 use **24,352**, not 24,509. To show the full history, add the 1985 event once. Do not divide either figure by the number of applicants.

## Sources and definitions

1. [Ministry of Unification, 이산가족 개관](https://unikorea.go.kr/web/unikorea/contents/reunion_current). The third bullet and its subpoints give 21 rounds since 2000, seven video rounds, the combined meeting total, **719 correspondence cases** including video letters, and **59,563 people in 8,262 families** who established whether relatives were alive (생사확인). The next bullet says official exchanges stopped after August 2018. The wording alone does not specify the starting year for each total. Confirmation of someone's fate is not a meeting. Categories can overlap.

   The second bullet is a different statistic: at **end-July 2026**, the South's family-finding system listed **134,819 applicants** (이산가족찾기 신청자), **33,147 living** and **101,672 deceased**. This is a dated registry count, not the population of all separated families, a count of people still waiting for a first meeting, or evidence that all those who died never met relatives.

2. [e-Nara indicator 1696, 남북 이산가족 상봉 추이](https://www.index.go.kr/unity/potal/main/EachDtlPageDetail.do?idx_cd=1696). Ministry administrative data, updated 2026-03-16. See 지표설명 for units and 지표해석 → **6.15 정상회담 이후 당국차원의 교류현황** for the **post-June 2000 summit** split. The 21 in-person rounds and seven video rounds sum to 4,847 families and 24,352 people. Fate checks total **59,406**: 49,167 associated with in-person rounds, 7,972 with video rounds and 2,267 in two separate checks in 2001. The overview's fate-check total also differs by 157. The indicator's applicant example is from December 2020, not its update date.

3. [Ministry inter-Korean dialogue archive, record 19](https://dialogue.unikorea.go.kr/ukd/a/ad/usrtaltotal/View.do?id=19). The closing paragraphs cover the September 20 to 23, 1985 exchange, not just the July planning meeting in the heading. In Pyongyang, 35 visitors met 41 relatives. In Seoul, 30 met 51. That is 65 visiting family representatives plus 92 relatives, or **157 participants**. The two differences between sources 1 and 2 are exactly `4,912 − 4,847 = 65` and `24,509 − 24,352 = 157`. Do not count everyone in the delegations.

4. Ministry, English: [2021 survey findings](https://unikorea.go.kr/web/eng_unikorea/bbs/bbs_0000000000000034/54268) distinguish living applicants at home and abroad, the survey sample and confirmation of life or death. [2026 video message programme](https://www.unikorea.go.kr/web/eng_unikorea/bbs/bbs_0000000000000034/54876) describes recorded messages for possible future exchange. A recording (영상편지) is not a live video reunion (화상상봉) or evidence of delivery.

5. [e-Nara annual table 169601, 2000 to 2025](https://index.go.kr/unity/potal/eNara/sub/showStblGams3.do?stts_cd=169601&idx_cd=1696&freq=Y&period=2000:2025). The table returned 25 years, **no 2024 row**. Every other year after 2018 through 2025 has explicit zeros for all three meeting categories. The Ministry overview supports a continuing pause, but that is separate evidence, not a 2024 table observation.

   **Do not plot 계 (total)** as reunions. In 2018 it gives 2,829 people: 1,996 fate checks and 833 meeting participants from 170 families in round 21. In 2013 it records 2,342 checks and no meetings. The 2000 to 2018 fate columns sum to 8,197 cases and 59,406 people, matching the overview after adding 65 and 157 respectively. In 2025 the table has a further single check case with a dash for people. Do not treat the dash as zero or increment the Ministry's cumulative official totals. The table also shows two letters in 2023. Use only the three meeting categories for the reunion series.

6. [Ministry family-finding portal, 교류현황](https://reunion.unikorea.go.kr/reuni/home/pds/reqststat/list_exc.do?mid=SM00000129). Monthly reports cover both government and private contacts. The latest listing seen was November 2026, posted December 11. Use 신청현황 separately for applicant snapshots. The portal marks its work KOGL type 4 (attribution, noncommercial, no changes). Link to it rather than republishing its tables.

   The [December 2025 report page](https://reunion.unikorea.go.kr/reuni/home/pds/reqststat/view_exc.do?eqDataDiv=EXCHANGE&eqIndex=0&id=447&limit=10&mid=SM00000129&page=1) links to an HWP attachment. Downloads timed out during extraction. No round-by-round series from that file was verified. Source 5 gives annual figures, not separate figures for each round within a year.

## Chart and refresh

Implemented at `/data/family-reunions` in `scripts/series/government.ts`. Run `node scripts/build-series.ts government`.
The table host sometimes stops partway through the response. On failure the builder keeps the previous series.
To retry from a complete dated download, set `REUNIONS_HTML=docs/research/logs/aid-reunions-www.html` before the command.
Preserve the file timestamp. The 2026-12-13 download from `www.index.go.kr` had 25 years. Check the log for
`government: 3 series` and compare the resulting [CSV](../../data/series/csv/family-reunions.csv) with the table.
The 2000–2018 checksums, translated chart context and the four versions of the freedom explainer need review if the Ministry revises the historical table.

Use annual bars for **people who met through official arrangements**, split into in-person and live video. The highest combined year was 2007 (1,741 in person and 1,872 by video, total 3,613). Live video appears only in 2005, 2006 and 2007 (1,323, 553 and 1,872 people). The last in-person round was August 2018. Never infer the number of rounds from the number of nonzero years.

1. Open source 2, select the full annual period or change the end year in source 5. Fetch the HTML with `curl -fLsS` and read `table#t_Table_169601`. Check both header rows: year, then pairs of **건** (cases, families for meetings) and **인원** (people) for 계, 생사확인, 서신교환, 방남상봉, 방북상봉 and 화상상봉.
2. Sum 방남상봉 and 방북상봉 for in-person meetings. These are visits to the South and North, not the nationality of the participants. Keep 화상상봉 separate. Preserve reported zeros, flag absent years and keep dashes missing. Recheck both sets of 2000 to 2018 totals against source 2, then add source 3 only for the longer period.
3. Check the newest monthly exchange report against source 1 before extending the timeline. Restrict to 당국 (official), not 민간 (private), and verify dates and counts per round before adding any. Monthly reports are snapshots, not increments to sum. Date any registry figures to the month stated in the applicant source.
