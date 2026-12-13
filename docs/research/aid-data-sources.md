# DPRK aid, water and family contact: source checks

Checked 2026-12-13 against public downloads and repository code. Start with a national funding table,
dated water results for places the publisher names, and links to specific UN findings. None of these
feeds supports a current county-by-county count of people helped.

## Two fixes made on 2026-12-13

- **OCHA Financial Tracking Service (FTS).** [The existing query](https://api.hpc.tools/v1/public/fts/flow?countryISO3=PRK&groupby=year)
  correctly selects PRK. The [builder](../../scripts/series/government.ts) previously linked to
  [Kazakhstan (115)](https://fts.unocha.org/countries/115/summary/2025), not
  [DPR Korea (118)](https://fts.unocha.org/countries/118/summary/2025). Label the series **reported funding
  by intended year**, not money received. All four [2025 flows](https://api.hpc.tools/v1/public/fts/flow?countryISO3=PRK&year=2025)
  were commitments ($2,383,644). The [FTS glossary](https://fts.unocha.org/glossary) includes commitments,
  contributions and carry-over in total funding. National, CC BY 4.0 unless noted. Keep the grouped total;
  use individual flows to inspect status, not to add parent and child amounts.
- **OCHA boundaries and population.** The [scraper's](../../scripts/scrape/sources.ts) former pinned ZIP returned
  404. Resolve `prk_admin_boundaries.geojson.zip` from [COD-AB](https://data.humdata.org/api/3/action/package_show?id=cod-ab-prk).
  The new `adm2_pcode` is **not** the [site's join key](../../scripts/build-layers.ts#L45-L55).
  All 179 `adm2_srcid` values and names matched [our counties](../../data/raw/admin/admin2.geojson)
  one-to-one. The same holds for `adm1_srcid` and [all 11 first-level units](../../data/raw/admin/admin1.geojson).
  Myonggan is `KP0214` in `adm2_srcid`, `PRK.002.008` in `adm2_pcode`. Preserve both and
  keep `KP…` for links and the [2008 census](https://data.humdata.org/api/3/action/package_show?id=cod-ps-prk)
  `ADM2_PCODE` join. `T_TL` is blank for `KP0906` and `KP1007`, not zero. Both packages: CC BY 3.0 IGO.

## Needs, funding and projects

For each HDX link, read `result.resources[]` by name, not array position. Check `license_url`, file date
and the period **inside** the file. [HDX's Python client](https://github.com/OCHA-DAP/hdx-python-api)
is MIT, but ordinary GETs suffice. No need to run the collectors.

- [OCHA provisional 2020 needs workbook](https://data.humdata.org/api/3/action/package_show?id=democratic-people-s-republic-of-korea-humanitarian-needs-overview)
  (CC BY): national sector, age and sex breakdowns. Row 6: water, sanitation and hygiene (WASH)
  **8,438,100 in need, 306,847 targeted**. Neither is a result. Use the supplied overall total, not a
  sum across overlapping sectors.
- [Requirements and funding](https://data.humdata.org/api/3/action/package_show?id=prk-requirements-and-funding-data)
  (CC BY 3.0 IGO): `fts_requirements_funding_cluster_prk.csv`, plan `OPRK20b`, WASH, 2020:
  **$7,000,000 requested, $1,757,181 funded**. Keep the separate COVID plan `OPRK20c` apart.
  [OCHA's MIT collector](https://github.com/OCHA-DAP/hdx-scraper-fts) derives these files from FTS.
  They are not additional money. The cluster file stops in 2020 even though country totals continue.
- [CERF allocations](https://data.humdata.org/api/3/action/package_show?id=cerf-allocations-prk)
  (CC BY 3.0 IGO): 127 distinct `projectCode` values, 2007–2020, but only 123 distinct `projectID`
  values. Use the code. `20-UF-CEF-027` records $500,000 approved for UNICEF health-facility WASH
  on 2020-06-04, no county or completion field. Skip the [response plan projects file](https://data.humdata.org/api/3/action/package_show?id=hrp-projects-prk)
  (same licence): after the HXL header all ten rows are global `OCOVD20` requests with blank locations.

## Water: what was actually reported

- **County evidence.** [UNICEF 2018, printed p. 7](https://www.unicef.org/dprk/media/461/file/UNICEF%20DPR%20Korea.pdf#page=13)
  reports 55,800 people gaining access **across Jongju City and Rakwon together**. Myonggan was among
  places still waiting. [On 2019-11-06](https://www.unicef.org/dprk/stories/delivering-clean-drinking-water-children-dpr-korea)
  UNICEF reported piped water for about 16,000 people in Myonggan. Show that dated change on `KP0214`,
  not a present-day service guarantee. Don't split a joint total or add it to national results.
- **Survey baseline.** The [2017 MICS already catalogued here](../../data/sources/registry.json)
  has [table WS.1.8, printed p. 149](https://www.unicef.org/dprk/media/156/file/MICS.pdf#page=158):
  60.9% of household members used safely managed drinking water services nationally. Province and
  urban/rural estimates, not county results or project effects. Cite facts and link, don't mirror
  UNICEF tables or images ([terms](https://www.unicef.org/legal)).
- **Structured results.** In the [IATI index](https://bulk-data.iatistandard.org/datasets-minimal),
  `short_name=unicef-dprk` has `licence_id=cc-by`. The [publisher XML](https://bulk-data.iatistandard.org/unicef/unicef-dprk.xml)
  generated 2026-11-19 has 93 activities, all located at country level. For [activity ending
  `/07/705/001`](https://d-portal.org/q.xml?from=act&aid=XM-DAC-41122-DP%20Republic%20of%20Korea-5150%2FA0%2F07%2F705%2F001),
  the humanitarian drinking-water indicator reports `<target value="10000">` and `<actual value="2025:1200">`
  for a 2021–2025 period. Keep indicator text, unit, dates and raw values. Treat `:` as missing,
  not zero. Don't calculate annual attainment against a multi-year target.
- **Discovery only.** [D-Portal](https://github.com/IATI/D-Portal) (MIT) returned 960 distinct IDs in
  [KP XML](https://d-portal.org/q.xml?from=act,country&country_code=KP&limit=-1). Only 85 had a nonempty
  `result/indicator/period/actual/@value`, including placeholders. None had a nonempty actual location
  reference. [HDX IATI](https://data.humdata.org/api/3/action/package_show?id=iati-prk) is a filtered
  extract, not independent evidence. Its [MIT collector](https://github.com/OCHA-DAP/hdx-scraper-iati/blob/main/src/hdx/scraper/iati/iati.py#L18-L33)
  filters by end date, not active status. Count distinct `aid`: 1,080 sector rows cover 586 IDs;
  650 location rows cover 259. Check each publisher's licence. Don't map a country point as a project.

## Separated families

- [South Korea's Ministry of Unification](https://unikorea.go.kr/web/unikorea/contents/reunion_current)
  distinguishes official meetings from [private exchanges](https://unikorea.go.kr/web/unikorea/contents/reunion_private).
  Check the [monthly exchange releases](https://reunion.unikorea.go.kr/reuni/home/pds/reqststat/list_exc.do?eqDataDiv=EXCHANGE&eqIndex=0&limit=10&mid=SM00000129&page=1)
  for confirmations of life or death, letters and reunions. Preserve channel and units (cases, families,
  people). [Video messages recorded for future exchange](https://www.unikorea.go.kr/web/eng_unikorea/bbs/bbs_0000000000000034/54876)
  are not proof of delivery. The November 2026 release was listed, but its PDF timed out.
  Keep the last verified month rather than treating a failed download as no contact.
- [Registration CSV 15121056](https://www.data.go.kr/data/15121056/fileData.do): 110 monthly snapshots,
  July 2017 to August 2026, CP949, updated annually. Reuse the [attachment lookup](../../scripts/series/government.ts#L16-L24)
  with this dataset ID. Living applicants are not successful contacts;
  region of origin is not a relative's location. Both the CSV and exchange page specify attribution,
  noncommercial use and no changes (KOGL Type 4). Link to aggregate releases, don't republish a
  transformed dataset or collect individual records.

## Finding the evidence

- **UN Digital Library.** [Search by symbol](https://digitallibrary.un.org/search?p=191__a%3A%5BA%2FHRC%2F60%2F58%5D&of=xm),
  then read [MARCXML](https://digitallibrary.un.org/record/4093396/export/xm): `001` record ID,
  `191$a` symbol, `245` title, `269$a` date, `856$u/$y` file and language. The [archived library resolver](https://github.com/dag-hammarskjold-library/url_resolver/blob/master/app.py#L242-L271)
  illustrates the queries; no licence identified, don't copy code. Link by paragraph, not testimony:
  [A/HRC/25/63, 89(l) and (o)](https://digitallibrary.un.org/record/766464/files/A_HRC_25_63-EN.pdf#page=18)
  covers humanitarian access and family communication. [A/HRC/60/58, 28 and 51](https://digitallibrary.un.org/record/4093396/files/A_HRC_60_58-EN.pdf#page=7)
  is now the [library's primary link](../../src/content/library.ts#L357-L361).
  The [detailed 2014 report](https://digitallibrary.un.org/record/766462/export/xm) has no `856` file.
  Don't infer redistribution rights from access.
- **ReliefWeb.** The [CC0 PHP client](https://github.com/reliefweb/api-php-client) targets retired v1
  (HTTP 410). [v2](https://apidoc.reliefweb.int/) requires a pre-approved `appname`; anonymous reports
  returned 400. With approval, filter [reports](https://apidoc.reliefweb.int/read/resources/reports/)
  by `primary_country.iso3=PRK`, retain `date.original` and publisher links. Source rights vary.
- **Skip [OpenSanctions `kp_rusi_reports`](https://www.opensanctions.org/datasets/kp_rusi_reports/).**
  A non-official entity index, not an aid or UN findings index. The [MIT crawler](https://github.com/opensanctions/opensanctions/blob/main/datasets/kp/rusi_reports/crawler.py)
  drops `Document`, `Source`, `Documentation` and `Event`. Data is CC BY-NC 4.0, not MIT.
