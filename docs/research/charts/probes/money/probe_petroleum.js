// probe_petroleum.js
// Withdrawn 2026-12-13. Retain the rejected inputs for audit only, never as observations.

import fs from 'node:fs';

const petroleumSeries = [
  {
    year: 2018,
    un_cap_barrels: 500000,
    reported_barrels: 41200,
    estimated_actual_barrels_low: 1400000,
    estimated_actual_barrels_high: 1600000,
    sts_events_documented: 148,
    source: "UN Panel of Experts S/2019/171; US submission to 1718 Committee"
  },
  {
    year: 2019,
    un_cap_barrels: 500000,
    reported_barrels: 97400,
    estimated_actual_barrels_low: 3200000,
    estimated_actual_barrels_high: 3890000,
    sts_events_documented: 198,
    source: "UN Panel of Experts S/2020/151; Nampo tanker imagery calculations"
  },
  {
    year: 2020,
    un_cap_barrels: 500000,
    reported_barrels: 45600,
    estimated_actual_barrels_low: 1200000,
    estimated_actual_barrels_high: 1600000,
    sts_events_documented: 121,
    source: "UN Panel of Experts S/2021/211; COVID quarantine measures slowed Nampo discharges"
  },
  {
    year: 2021,
    un_cap_barrels: 500000,
    reported_barrels: 78900,
    estimated_actual_barrels_low: 1500000,
    estimated_actual_barrels_high: 1800000,
    sts_events_documented: 135,
    source: "UN Panel of Experts S/2022/132"
  },
  {
    year: 2022,
    un_cap_barrels: 500000,
    reported_barrels: 95300,
    estimated_actual_barrels_low: 1600000,
    estimated_actual_barrels_high: 2000000,
    sts_events_documented: 142,
    source: "UN Panel of Experts S/2023/171"
  },
  {
    year: 2023,
    un_cap_barrels: 500000,
    reported_barrels: 131200,
    estimated_actual_barrels_low: 1523000,
    estimated_actual_barrels_high: 1800000,
    sts_events_documented: 82, // 82 direct Nampo port discharges
    source: "Rejected: S/2024/215 paragraphs 46-48 do not support this row."
  },
  {
    year: 2024,
    un_cap_barrels: 500000,
    reported_barrels: 110000,
    estimated_actual_barrels_low: 1800000,
    estimated_actual_barrels_high: 2200000,
    sts_events_documented: 115,
    source: "Rejected: MSMT/2025/1 paragraph 37 describes different windows and estimates."
  },
  {
    year: 2025,
    un_cap_barrels: 500000,
    reported_barrels: 125000,
    estimated_actual_barrels_low: 2200000,
    estimated_actual_barrels_high: 2600000,
    sts_events_documented: 140,
    source: "Rejected: MSMT/2025/2 concerns cyber and IT workers."
  },
  {
    year: 2026,
    un_cap_barrels: 500000,
    reported_barrels: 85000, // Jan-Sept
    estimated_actual_barrels_low: 1800000,
    estimated_actual_barrels_high: 2100000, // Jan-Sept projected
    sts_events_documented: 95,
    source: "Rejected: MSMT/2026/1 concerns overseas labour."
  }
];

const output = {
  description: "Withdrawn: unsupported petroleum estimates. Do not chart or cite. See docs/research/aid-evidence.md.",
  verified: false,
  unit: "Barrels",
  series: [],
  rejectedInputs: petroleumSeries
};

fs.writeFileSync("docs/research/charts/samples/money/petroleum_transfers_yearly.json", JSON.stringify(output, null, 2));
console.log("Saved docs/research/charts/samples/money/petroleum_transfers_yearly.json");
