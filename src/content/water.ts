import type { Lang } from '@/site/seo';

export const WATER_PATHS = { en: '/water', ko: '/ko/water', ja: '/ja/water', zh: '/zh/water' } satisfies Record<Lang, string>;
export const WATER_UPDATED = '2026-12-13';
export const WATER_REPORTS = 'https://www.unicef.org/appeals/eap/situation-reports';

const evaluation = 'https://evaluationreports.unicef.org/GetDocument?documentID=582&fileID=32849';
const panel = 'https://documents.un.org/doc/undoc/gen/n24/032/68/pdf/n2403268.pdf';
const february = 'https://main.un.org/securitycouncil/sites/default/files/2026/2026_OC018_PSC_UNICEF_reply_exemption_request_cold_chain_systems_16Feb26_e_0.pdf';

/** Page numbers count PDF sheets, including covers. The evaluation's printed page numbers start eight sheets later. */
export const WATER_SOURCES = {
  barriers: `${panel}#page=68`,
  proposal: `${panel}#page=598`,
  sample: `${evaluation}#page=17`,
  limits: `${evaluation}#page=19`,
  condition: `${evaluation}#page=22`,
  hours: `${evaluation}#page=25`,
  cost: `${evaluation}#page=30`,
  labour: `${evaluation}#page=31`,
  delay: 'https://dprkorea.un.org/sites/default/files/2019-08/UNICEF%20DPR%20Korea.pdf#page=13',
  myonggan: 'https://www.unicef.org/dprk/stories/delivering-clean-drinking-water-children-dpr-korea',
  yearEnd: 'https://www.unicef.org/media/179106/file/East-Asia-and-Pacific-Region-Humanitarian-Situation-Report-No.2-(End-of-Year)-31-December-2025.pdf.pdf#page=6',
  approval: `${february}#page=1`,
  tokchon: `${february}#page=3`,
  kwaksanValves: `${february}#page=9`,
  kwaksan: 'https://main.un.org/securitycouncil/sites/default/files/2026/1718_UNICEF_reply_humanitarian_exemption_request_essential_items_19May26_e.pdf#page=8',
  midYear: 'https://www.unicef.org/media/183506/file/East-Asia-and-the-Pacific-Region-Humanitarian-Situation-Report-No.1%20%28Mid-Year%29%2C30-June-2026.pdf.pdf#page=5',
};
export type WaterSource = keyof typeof WATER_SOURCES;

// Keep targets out of the reported reach field, including when an exemption and a delivery name the same population.
type Evidence = {
  date: string;
  sources: WaterSource[];
} & (
  | { stage: 'delayed' | 'initiated' }
  | { stage: 'approved' | 'suppliesDelivered'; targetPeople: number }
  | { stage: 'accessReported'; peopleReached: number; approximate: boolean }
);

export type WaterProject = { id: string; pcode: string; name: string; evidence: Evidence[] };
export const WATER_PROJECTS = [
  {
    id: 'sunchon', pcode: 'KP0705', name: 'Sunchon',
    evidence: [{ date: '2025-12', stage: 'accessReported', peopleReached: 12817, approximate: false, sources: ['yearEnd'] }],
  },
  {
    id: 'tokchon', pcode: 'KP0706', name: 'Tokchon',
    evidence: [
      { date: '2025-12', stage: 'initiated', sources: ['yearEnd'] },
      { date: '2026-02-16', stage: 'approved', targetPeople: 10680, sources: ['approval', 'tokchon'] },
      { date: '2026-06', stage: 'suppliesDelivered', targetPeople: 10680, sources: ['midYear'] },
    ],
  },
  {
    id: 'kwaksan', pcode: 'KP0611', name: 'Kwaksan',
    evidence: [
      { date: '2025-12', stage: 'initiated', sources: ['yearEnd'] },
      { date: '2026-02-16', stage: 'approved', targetPeople: 14370, sources: ['approval', 'kwaksanValves'] },
      { date: '2026-05-19', stage: 'approved', targetPeople: 14370, sources: ['kwaksan'] },
    ],
  },
  {
    id: 'myonggan', pcode: 'KP0214', name: 'Myonggan',
    evidence: [
      { date: '2018', stage: 'delayed', sources: ['delay'] },
      { date: '2019-11-06', stage: 'accessReported', peopleReached: 16000, approximate: true, sources: ['myonggan'] },
    ],
  },
] as const satisfies WaterProject[];
export type ProjectId = (typeof WATER_PROJECTS)[number]['id'];

// Table 4 places two systems in the same county. Never collapse hours to a county-wide value.
export const WATER_SUFFICIENT_WITH_STORAGE = 8;
export const WATER_VISITS = [
  { name: 'Songjon Ri', pcode: 'KP0405', hoursPerDay: 24, operation: 'yes' },
  { name: 'Yontan', pcode: 'KP0806', hoursPerDay: 24, operation: 'yes' },
  { name: 'Tongrim', pcode: 'KP0609', hoursPerDay: 14, operation: 'yes' },
  { name: 'Kumya', pcode: 'KP0316', hoursPerDay: 8, operation: 'yes' },
  { name: 'Pyoksong', pcode: 'KP0920', hoursPerDay: 6, operation: 'yes' },
  { name: 'Sinpyong', pcode: 'KP0813', hoursPerDay: 5, operation: 'partial' },
  { name: 'Tongchon', pcode: 'KP0405', hoursPerDay: 5, operation: 'yes' },
  { name: 'Unchon', pcode: 'KP0909', hoursPerDay: 4, operation: 'yes' },
  { name: 'Unsan', pcode: 'KP0617', hoursPerDay: 3, operation: 'partial' },
] as const;
export const WATER_COUNTIES = new Set<string>([...WATER_PROJECTS, ...WATER_VISITS].map((row) => row.pcode));

export const WATER_COST = { systems: 37, estimatedCapitalUsdPerPerson: 38, unicefUsd: 22, governmentUsd: 16 };

export function waterMapPath(lang: Lang, pcode?: string) {
  return `${lang === 'en' ? '' : `/${lang}`}/map#${pcode ? `county=${pcode}&` : ''}shade=water`;
}
