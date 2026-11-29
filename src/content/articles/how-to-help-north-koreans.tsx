import Link from 'next/link';
import { Footprints, HandCoins } from 'lucide-react';
import { HelpMenu, OrgActions, Stats, Tldr } from '@/components/ArticleBlocks';
import { OrgLink } from '@/components/HoverLinks';
import type { Article } from './types';

const article: Article = {
  slug: 'how-to-help-north-koreans',
  title: 'How to Help North Korean People in 2026 (What Actually Works)',
  h1: 'How to help North Korean people',
  description:
    'Concrete ways to help North Koreans in 2026: support refugee rescues, send USB drives, tutor defector youth, fund documentation groups, and press governments.',
  teaser: 'Concrete things that work, with costs. Rescues, USB drives, tutoring defector youth, documentation, and pressure on governments.',
  updated: '2026-11-29',
  minutes: 6,
  body: () => (
    <>
      <p className="lede">
        You can't fix North Korea from your laptop. But you can help support refugee rescues, mail a USB drive to a group sending outside
        media in, or keep a small documentation group alive for another year. Most of the groups doing this are tiny, and 2025 was their
        worst funding year in a long time, so a bit of money or time probably goes further here than in most causes.
      </p>

      <HelpMenu />

      <h2 id="rescue">Support refugee rescues</h2>
      <p>
        Most people who escape cross into China first. There they have no legal status, and if they're caught they get sent back to face
        prison or worse. Getting from northern China to safety in Southeast Asia is a roughly 3,000-mile trip through brokers and safe
        houses.
      </p>
      <Stats
        items={[
          { icon: HandCoins, value: '~$3,000', label: 'example rescue cost (varies by route)', note: 'Liberty in North Korea' },
          { icon: Footprints, value: '1,400+', label: 'people rescued by LiNK so far', note: 'LiNK, 2026' },
        ]}
      />
      <p>
        <OrgLink id="liberty-in-north-korea">Liberty in North Korea</OrgLink> funds these trips and cites $3,000 as an example rescue cost,
        noting that actual costs vary depending on where a refugee starts. General donations support LiNK's rescue and resettlement work
        rather than buying one specific outcome; you can also start a campaign on{' '}
        <a href="https://fundraise.libertyinnorthkorea.org/">LiNK's fundraising platform</a>. LiNK's 2025 report says China's biometric
        checkpoints and AI surveillance make every route slower and more expensive.
      </p>
      <OrgActions ids={['liberty-in-north-korea', 'crossing-borders']} />

      <h2 id="information">Send information in</h2>
      <p>
        Outside information is how North Koreans find out their government is lying to them.{' '}
        <OrgLink id="flash-drives-for-freedom">Flash Drives for Freedom</OrgLink> (run by the Human Rights Foundation) currently accepts
        donated USB drives and SD cards at its New York address only (check current instructions on its site), wipes them, loads films,
        Korean Wikipedia and news, and sends them in through partner groups. As of October 2026, HRF reports 140,259 drives donated or
        pledged (a combined intake and pledge count, not independently verified delivery). Mailing a few old drives takes about ten minutes.
      </p>
      <p>
        Radio matters too, and it got hit hardest in 2025. Radio Free Asia's Korean service shut down in July 2025 after US grants ended,
        then resumed Korean reporting and limited self-financed shortwave broadcasts in 2026 without USAGM's federal transmitters. South
        Korea ended its own government broadcasts in June 2025. Independent groups like{' '}
        <OrgLink id="unification-media-group">Unification Media Group</OrgLink> still broadcast and need support.
      </p>
      <OrgActions ids={['flash-drives-for-freedom', 'unification-media-group']} />

      <h2 id="escapees">Help escapees who already made it</h2>
      <p>
        34,537 North Koreans had reached South Korea by the end of 2025 (223 arrived in 2025, and 63 in the first half of 2026, bringing
        the cumulative total to 34,600, mostly women). Starting over is hard: a new version of your own language, English, job hunting,
        trauma, and family left behind.
      </p>
      <p>
        You can volunteer as a 1:1 or small-group tutor (in Seoul or online) for defector youth through{' '}
        <OrgLink id="pscore">PSCORE</OrgLink>. <OrgLink id="fsi">Freedom Speakers International</OrgLink> (formerly TNKR) focuses on free
        English public-speaking mentorship and runs a Keynote Speakers Network of 30+ refugee speakers; its speech mentor intake is
        temporarily paused as of November 2026 (it reopens before each speech contest).
      </p>
      <OrgActions ids={['pscore', 'fsi']} />

      <h2 id="evidence">Keep the evidence</h2>
      <p>
        One day there'll probably be trials, truth commissions and families looking for graves. Groups like{' '}
        <OrgLink id="nkdb">NKDB</OrgLink>, <OrgLink id="tjwg">TJWG</OrgLink> and <OrgLink id="korea-future">Korea Future</OrgLink>{' '}
        interview escapees and map prisons and execution sites now, so that record exists when it's needed. Several of them lost US grants
        in 2025.
      </p>
      <OrgActions ids={['nkdb', 'tjwg', 'korea-future']} />

      <h2 id="voice">Use your voice</h2>
      <ul>
        <li>Ask your representatives to fund broadcasting into North Korea and to restore support for human rights groups.</li>
        <li>Push for pressure on China to stop sending escapees back (it sent back an estimated 500-600 people in October 2023 alone).</li>
        <li>
          Share escapee stories and books (our <Link href="/library">library</Link> has a list). Most people's picture of North Korea is
          memes, so one good book recommendation does more than you'd expect.
        </li>
      </ul>

      <h2>If you have a specific skill</h2>
      <ul>
        <li>
          <b>Developers and data people:</b> this site is open source. Add data, fix facts, build tools on{' '}
          <a href="https://github.com/Ahmet-Dedeler/free-north-korea">GitHub</a>.
        </li>
        <li>
          <b>Korean speakers:</b> translation is a constant bottleneck for documentation groups and media projects.
        </li>
        <li>
          <b>Writers and creators:</b> good English content on North Korea is weirdly rare. Search "how to free North Korea" and see how
          little comes up.
        </li>
      </ul>

      <h2>Be careful with</h2>
      <p>
        Aid that goes through the regime with no monitoring, and groups that won't say what they actually do or what it costs. Ask for
        numbers. The good ones publish them.
      </p>

      <Tldr
        items={[
          'Cheapest: mail an old USB drive to Flash Drives for Freedom (check current New York instructions). For rescues, LiNK cites ~$3,000 as an example cost, though costs vary by route.',
          'You can tutor defector youth in Seoul or online through PSCORE (FSI speech mentor intake is paused as of Nov 2026).',
          'These groups are small and lost major funding in 2025, so small amounts matter.',
        ]}
      />
    </>
  ),
  faq: [
    {
      q: 'How much does it cost to rescue a North Korean refugee?',
      a: 'Liberty in North Korea gives $3,000 as an example cost to help a refugee travel from northern China to safety in Southeast Asia, noting that actual costs vary depending on where the journey begins. The organization has helped more than 1,400 people reach safety.',
    },
    {
      q: 'Can I send USB drives to North Korea?',
      a: 'Not directly, but you can mail used USB drives or SD cards to Flash Drives for Freedom, a Human Rights Foundation project (currently accepting mail-ins at its New York address only; check its site for current instructions). HRF wipes and loads them and works with partner groups to send them into North Korea.',
    },
    {
      q: 'How many North Korean defectors live in South Korea?',
      a: 'About 34,600. South Korea’s Unification Ministry counted 34,537 arrivals in total by the end of 2025 (223 in 2025) and 63 in the first half of 2026, bringing the cumulative total to 34,600.',
    },
  ],
  sources: [
    { label: 'Liberty in North Korea: refugee rescues', url: 'https://libertyinnorthkorea.org/refugee-rescues' },
    { label: 'Liberty in North Korea: fundraising platform', url: 'https://fundraise.libertyinnorthkorea.org/' },
    { label: 'Liberty in North Korea 2025 annual report', url: 'https://libertyinnorthkorea.org/blog/helping-north-korean-people-win-their-freedom-liberty-in-north-koreas-2025-annual-report' },
    { label: 'Flash Drives for Freedom (current intake instructions)', url: 'https://flashdrivesforfreedom.org/' },
    { label: 'Reuters (Jan 16, 2026): Radio Free Asia to resume Korean broadcasts', url: 'https://www.reuters.com/world/asia-pacific/radio-free-asia-resume-korean-broadcasts-reach-north-2026-01-16/' },
    { label: 'RFA (Sept 29, 2026): limited self-financed shortwave without USAGM transmitters', url: 'https://www.rfa.org/english/about/releases/2026/09/29/rfa-builds-on-major-milestone/' },
    { label: 'Ministry of Unification: Policy on North Korean Defectors statistics', url: 'https://unikorea.go.kr/web/eng_unikorea/contents/statistics_defectors' },
    { label: 'Yonhap (Aug 6, 2026): 63 N. Korean defectors arrive in S. Korea in H1 2026', url: 'https://en.yna.co.kr/view/AEN20260806007400315' },
    { label: 'PSCORE: Volunteer and tutoring opportunities', url: 'https://pscore.org/get-involved/join-us/' },
    { label: 'Freedom Speakers International: Get Involved', url: 'https://lovefsi.org/get-involved/' },
    { label: "NBC News: 600 North Koreans deported from China have 'vanished' (TJWG, Dec 2023)", url: 'https://www.nbcnews.com/news/world/north-koreans-deported-china-vanished-rcna128280' },
    { label: 'LiNK: crisis for North Korean human rights NGOs', url: 'https://libertyinnorthkorea.org/blog/crisis-for-north-korean-human-rights-ngos-urgent-support-needed' },
  ],
};

export default article;
