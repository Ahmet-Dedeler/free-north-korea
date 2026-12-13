import Link from 'next/link';
import { Ext } from '@/components/Ext';
import { WATER_PATHS, WATER_PROJECTS, WATER_SOURCES, WATER_VISITS } from '@/content/water';
import { WATER_TEXT, waterResult } from '@/content/waterI18n';
import type { Lang } from '@/site/seo';

/** Same dated observations in the map's click panel and its server-rendered county dossier. */
export default function CountyWater({ pcode, lang }: { pcode: string; lang: Lang }) {
  const projects = WATER_PROJECTS.filter((p) => p.pcode === pcode);
  const visits = WATER_VISITS.filter((v) => v.pcode === pcode);
  if (!projects.length && !visits.length) return null;
  const t = WATER_TEXT[lang];
  return (
    <section className="county-water">
      <h3><Link href={WATER_PATHS[lang]}>{t.mapTitle} →</Link></h3>
      {projects.map((p) => {
        const last = p.evidence.at(-1)!;
        const result = waterResult(p, lang);
        return (
          <p key={p.id}>
            <Link href={`${WATER_PATHS[lang]}#${p.id}`}>{last.date} · {t.stage[last.stage]}</Link><br />
            <b>{result.number}</b> {result.label}
          </p>
        );
      })}
      {visits.length > 0 && (
        <p>
          <Ext href={WATER_SOURCES.hours}>UNICEF · 2016</Ext>
          {visits.map((v) => (
            <span key={v.name}>
              <br /><Link lang="en" href={`${WATER_PATHS[lang]}#${v.name.toLowerCase().replace(' ', '-')}`}>{v.name}</Link>
              {' · '}<b>{t.hours(v.hoursPerDay)}</b>{v.operation === 'partial' && ` (${t.partial})`}
            </span>
          ))}
        </p>
      )}
    </section>
  );
}
