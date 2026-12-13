import Link from 'next/link';
import { ArrowUpRight, Droplets, MapPin } from 'lucide-react';
import AsOf, { formatAsOf } from '@/components/AsOf';
import { Ext } from '@/components/Ext';
import { ACT_PATHS, ACT_TEXT } from '@/content/act';
import { NUM_LOCALE } from '@/content/countiesI18n';
import { SERIES_TEXT, dataPath } from '@/content/series';
import { WATER_COST, WATER_PATHS, WATER_PROJECTS, WATER_REPORTS, WATER_SOURCES, WATER_UPDATED, WATER_VISITS, waterMapPath, type WaterSource } from '@/content/water';
import { WATER_TEXT, waterResult } from '@/content/waterI18n';
import { REPO_URL, SITE_NAME, SITE_URL } from '@/site/config';
import { getCountyShapes, getProvinceShapes, VIEW_H, VIEW_W } from '@/site/geo';
import { absolute, clip, jsonLd, LANG_TAG, pageMeta, type Lang } from '@/site/seo';
import styles from './WaterPage.module.css';

export function waterMetadata(lang: Lang) {
  const t = WATER_TEXT[lang];
  return pageMeta({ title: t.title, description: clip(t.intro), lang, path: WATER_PATHS[lang], languages: WATER_PATHS });
}

function Sources({ ids }: { ids: readonly WaterSource[] }) {
  return ids.map((id, i) => {
    const url = WATER_SOURCES[id];
    const page = url.split('#page=')[1];
    const publisher = url.startsWith('https://documents.un.org/') ? 'S/2024/215' : url.startsWith('https://main.un.org/') ? 'UN 1718' : 'UNICEF';
    return (
      <span key={id}>
        {i > 0 && ' · '}
        <Ext href={url}>{publisher}{page && ` · PDF ${page}`}</Ext>
      </span>
    );
  });
}

function FieldChart({ lang }: { lang: Lang }) {
  const t = WATER_TEXT[lang];
  return (
    <figure className={styles.chart}>
      <figcaption>{t.chart} · 2016</figcaption>
      <ol>
        {WATER_VISITS.map((v) => (
          <li key={v.name} id={v.name.toLowerCase().replace(' ', '-')}>
            <Link href={waterMapPath(lang, v.pcode)}>
              <span>
                <b lang="en">{v.name}</b>
                {v.operation === 'partial' && <small>{t.partial}</small>}
              </span>
              <span className={styles.track} aria-hidden="true">
                <i style={{ width: `${100 * v.hoursPerDay / 24}%` }} />
              </span>
              <strong>{t.hours(v.hoursPerDay)}</strong>
            </Link>
          </li>
        ))}
      </ol>
      <p>{t.scale}</p>
      <Sources ids={['hours', 'condition', 'sample', 'limits']} />
    </figure>
  );
}

function ProjectMap({ lang }: { lang: Lang }) {
  const t = WATER_TEXT[lang];
  const counties = getCountyShapes();
  return (
    <figure className={styles.map}>
      <svg viewBox={`0 0 ${VIEW_W} ${VIEW_H}`} role="group" aria-label={t.mapTitle}>
        {getProvinceShapes().map((p) => <path key={p.pcode} d={p.d} />)}
        {WATER_PROJECTS.map((p, i) => {
          const county = counties.find((c) => c.pcode === p.pcode)!;
          const [x, y] = [county.cx, county.cy];
          // Offset just the labels. The two neighbouring cities still point to their own polygons.
          const left = p.id === 'kwaksan' || p.id === 'myonggan';
          const end = left ? x - 52 : x + 52;
          const top = y + (p.id === 'sunchon' ? 47 : -46);
          return (
            <a key={p.id} href={`#${p.id}`} aria-label={p.name}>
              <path d={county.d} />
              <line x1={x} y1={y} x2={end} y2={top} />
              <circle cx={end} cy={top} r="22" />
              <text x={end} y={top + 9} textAnchor="middle">{i + 1}</text>
            </a>
          );
        })}
      </svg>
      <figcaption>
        <Link className="btn" href={waterMapPath(lang)}><MapPin size={16} /> {t.map}</Link>
        <Ext href="https://data.humdata.org/dataset/cod-ab-prk">UN OCHA</Ext>
      </figcaption>
    </figure>
  );
}

export default function WaterPage({ lang }: { lang: Lang }) {
  const t = WATER_TEXT[lang];
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'Dataset',
    name: t.data,
    description: `${t.intro} ${t.limits}`,
    url: absolute(WATER_PATHS[lang]),
    dateModified: WATER_UPDATED,
    inLanguage: LANG_TAG[lang],
    creator: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL },
    isBasedOn: Object.values(WATER_SOURCES),
    distribution: [{ '@type': 'DataDownload', encodingFormat: 'application/json', contentUrl: absolute('/water.json') }],
  };
  return (
    <article className={styles.story}>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(ld)} />
      <header>
        <p className="eyebrow"><Droplets size={17} aria-hidden /> {t.data}</p>
        <h1>{t.title}</h1>
        <p className="lede">{t.intro} <a className="small" href="#sunchon" lang="en">{WATER_PROJECTS[0].name} ↓</a></p>
      </header>
      <section className={styles.field}>
        <div>
          <AsOf date="2016" lang={lang} />
          <p>{t.chartIntro}</p>
          <p className={styles.finding}>{t.takeaway}</p>
          <p className="muted small">{t.limits}</p>
        </div>
        <FieldChart lang={lang} />
      </section>
      <section className={styles.cost}>
        <strong>${WATER_COST.estimatedCapitalUsdPerPerson}</strong>
        <div>
          <h2>{t.cost}</h2>
          <p>{t.costNote} <Sources ids={['cost']} /></p>
          <p>{t.local} <Sources ids={['labour']} /></p>
        </div>
      </section>
      <section id="projects">
        <h2>{t.projectTitle}</h2>
        <p className="lede">{t.projectNote}</p>
        <div className={styles.projects}>
          <ProjectMap lang={lang} />
          <div>
            {WATER_PROJECTS.map((p, i) => {
              const result = waterResult(p, lang);
              const latest = p.evidence.at(-1)!;
              return (
                <section key={p.id} id={p.id} className={styles.project}>
                  <h3>
                    <span aria-hidden="true">{i + 1}</span>
                    <Link lang="en" href={waterMapPath(lang, p.pcode)}>{p.name} <ArrowUpRight size={16} /></Link>{' '}
                    <AsOf date={latest.date} lang={lang} />
                  </h3>
                  <div className={styles.result} data-reached={latest.stage === 'accessReported'}>
                    <b>{result.number}</b> {result.label}
                  </div>
                  <p>{t.projects[p.id]}</p>
                  <ol>
                    {p.evidence.map((e) => (
                      <li key={e.date}>
                        <time dateTime={e.date}>{formatAsOf(e.date, NUM_LOCALE[lang])}</time>
                        <b>{t.stage[e.stage]}</b>
                        <span><Sources ids={e.sources} /></span>
                      </li>
                    ))}
                  </ol>
                </section>
              );
            })}
            <aside className="callout">
              <h3>{t.barriers}</h3>
              <p>{t.proposal}</p>
              <Sources ids={['barriers', 'proposal']} />
            </aside>
          </div>
        </div>
      </section>
      <section className={styles.follow}>
        <h2>{t.follow}</h2>
        <p>{t.next}</p>
        <div className={styles.links}>
          <Ext className="btn" href={WATER_REPORTS}>{t.reports} ↗</Ext>
          <Ext className="btn" href={`${REPO_URL}/issues/new`}>{t.send} ↗</Ext>
          <a className="btn" href="/water.json" download>JSON</a>
          <a className="btn" href={`${WATER_PATHS[lang]}.md`}>Markdown</a>
        </div>
        <p><Link href={dataPath(lang, 'humanitarian-aid')}>{SERIES_TEXT['humanitarian-aid'][lang].title} →</Link></p>
        <p><Link href={ACT_PATHS[lang]}>{ACT_TEXT[lang].h1} →</Link></p>
      </section>
    </article>
  );
}
