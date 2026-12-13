import { getCountyBySlug } from '@/content/counties';
import { WATER_COST, WATER_COUNTIES, WATER_PROJECTS, WATER_SOURCES, WATER_SUFFICIENT_WITH_STORAGE, WATER_UPDATED, WATER_VISITS } from '@/content/water';

export const dynamic = 'force-static';

export function GET() {
  const counties = Object.fromEntries([...WATER_COUNTIES].map((pcode) => {
    const county = getCountyBySlug(pcode);
    if (!county || county.pcode !== pcode) throw new Error(`Unknown water project county: ${pcode}`);
    return [pcode, { name: county.name, province: county.province, slug: county.slug }];
  }));
  return Response.json({
    updated: WATER_UPDATED,
    scope: 'Selected UNICEF-supported water systems in DPR Korea. Administrative areas only. No record means no example here, not no aid.',
    dates: 'Reporting periods or document dates, not necessarily dates of construction or delivery.',
    counting: 'Only accessReported gives reported reach. Never sum targets, repeat reports or overlapping populations.',
    counties,
    projects: WATER_PROJECTS,
    fieldEvaluation: {
      year: 2016,
      evaluationDate: '2017-01-14',
      sufficientWithStorage: WATER_SUFFICIENT_WITH_STORAGE,
      scope: 'Non-random visits to completed gravity-fed systems. Estimated daily hours, not a schedule, water quality test, county average or current service.',
      sources: ['sample', 'limits', 'condition', 'hours'],
      systems: WATER_VISITS,
      programmeCost: { ...WATER_COST, scope: 'Includes estimated overhead. Not audited or specific to the visited systems.', sources: ['cost', 'labour'] },
    },
    sources: WATER_SOURCES,
  }, { headers: { 'Access-Control-Allow-Origin': '*' } });
}
