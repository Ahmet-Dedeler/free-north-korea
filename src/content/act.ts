/**
 * Text for /act in every language. The steps, numbers, and links match the English page.
 * Org names with no local name in orgs.ts stay in English; ActPage wraps those strings in lang="en".
 */
import { REPO_URL } from '@/site/config';
import type { Lang } from '@/site/seo';

export const ACT_PATHS = { en: '/act', ko: '/ko/act', ja: '/ja/act', zh: '/zh/act' } as const;

export type ActStepIcon = 'share' | 'star' | 'mail' | 'book' | 'coins';

/** Links and logos, in the same order as each language's groups and steps. */
export const ACT_GROUPS: {
  steps: { href: string; ext?: boolean; org?: string; icon?: ActStepIcon }[];
}[] = [
  {
    steps: [
      { href: 'https://libertyinnorthkorea.org/donate', ext: true, org: 'liberty-in-north-korea' },
      { href: '/learn/how-can-north-korea-be-freed', icon: 'share' },
      { href: REPO_URL, ext: true, icon: 'star' },
    ],
  },
  {
    steps: [
      { href: 'https://flashdrivesforfreedom.org', ext: true, org: 'flash-drives-for-freedom' },
      { href: '#write', icon: 'mail' },
      { href: '/library', icon: 'book' },
    ],
  },
  {
    steps: [
      { href: 'https://pscore.org/get-involved/join-us/', ext: true, org: 'pscore' },
      { href: '/organizations', icon: 'coins' },
      { href: 'https://fundraise.libertyinnorthkorea.org/', ext: true, org: 'liberty-in-north-korea' },
    ],
  },
];

type StepText = { title: string; text: string; cta: string };
type GroupText = { time: string; intro: string; steps: [StepText, StepText, StepText] };
type SkillText = { who: string; what: string };
type DontText = { title: string; text: string };

/** Official "find your representative" pages, shown in this order. Names stay in the country's own language. */
export const FIND_REP: { country: Record<Lang, string>; label: string; labelLang: string; href: string }[] = [
  { country: { en: 'United States, House', ko: '미국 하원', ja: '米国 下院', zh: '美国众议院' }, label: 'house.gov', labelLang: 'en', href: 'https://www.house.gov/representatives/find-your-representative' },
  { country: { en: 'United States, Senate', ko: '미국 상원', ja: '米国 上院', zh: '美国参议院' }, label: 'senate.gov', labelLang: 'en', href: 'https://www.senate.gov/senators/senators-contact.htm' },
  { country: { en: 'United Kingdom', ko: '영국', ja: '英国', zh: '英国' }, label: 'parliament.uk', labelLang: 'en', href: 'https://members.parliament.uk/FindYourMP' },
  { country: { en: 'Canada', ko: '캐나다', ja: 'カナダ', zh: '加拿大' }, label: 'ourcommons.ca', labelLang: 'en', href: 'https://www.ourcommons.ca/members/en/search' },
  { country: { en: 'European Union', ko: '유럽연합', ja: 'EU', zh: '欧盟' }, label: 'europarl.europa.eu', labelLang: 'en', href: 'https://www.europarl.europa.eu/meps/en/home' },
  { country: { en: 'South Korea', ko: '대한민국 국회', ja: '韓国', zh: '韩国' }, label: 'open.assembly.go.kr', labelLang: 'ko', href: 'https://open.assembly.go.kr/portal/assm/search/memberSchPage.do' },
  { country: { en: 'Japan', ko: '일본', ja: '衆議院', zh: '日本' }, label: 'shugiin.go.jp', labelLang: 'ja', href: 'https://www.shugiin.go.jp/internet/itdb_annai.nsf/html/statics/syu/1giin.htm' },
];

export type ActText = {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  lede: string;
  groups: [GroupText, GroupText, GroupText];
  /** The ready-made letter to a legislator (#write). */
  write: { title: string; intro: string; find: string; copy: string; copied: string; copyFailed: string; background: string; source: string; letter: string };
  skillsTitle: string;
  skillsIntro: string;
  skills: [SkillText, SkillText, SkillText, SkillText, SkillText, SkillText];
  contribute: string;
  dontTitle: string;
  dont: [DontText, DontText, DontText];
};

export const ACT_TEXT: Record<Lang, ActText> = {
  en: {
    metaTitle: 'How to Help North Korea: Things You Can Do Today',
    metaDescription:
      'Practical ways to help North Koreans, sorted by how much time you have: mail USB drives, support refugee rescues, tutor defector youth, contact lawmakers, contribute code.',
    eyebrow: 'Take action',
    h1: 'What you can do, sorted by how much time you have',
    lede: 'North Korea feels too big to touch. But the useful work is cheap, specific and badly underfunded right now, so small help actually moves things. Pick one and do it today.',
    groups: [
      {
        time: '5 minutes',
        intro: 'Small, but real.',
        steps: [
          {
            title: 'Support refugee rescues',
            text: 'Liberty in North Korea gives $3,000 as an example rescue cost from China to safety, noting costs vary by route. General donations support its rescue and resettlement work.',
            cta: 'Liberty in North Korea',
          },
          {
            title: 'Share one explainer',
            text: 'Most people know North Korea from memes. Send someone a page that tells them what is actually going on.',
            cta: 'How could North Korea be freed?',
          },
          {
            title: 'Star and share this project',
            text: 'Search results for "how to free North Korea" are almost empty. Links and stars help this site get found.',
            cta: 'GitHub',
          },
        ],
      },
      {
        time: 'An hour',
        intro: 'Things that put something physical or political in motion.',
        steps: [
          {
            title: 'Mail old USB drives or microSD cards',
            text: 'Flash Drives for Freedom (HRF) accepts drives at its New York address, wipes and loads them, and works with partner groups to send them in. Check current instructions on its site.',
            cta: 'Flash Drives for Freedom',
          },
          {
            title: 'Write to your representatives',
            text: 'Ask them to restore funding for Korean-language broadcasting (RFA Korean halted in July 2025 and resumed reporting with limited self-financed shortwave in 2026 without federal transmitters), support groups that lost grants, and press China to stop forced returns.',
            cta: 'Get the letter',
          },
          {
            title: 'Read one memoir or watch Beyond Utopia',
            text: 'It changes how you talk about North Korea, and people around you will notice.',
            cta: 'Library',
          },
        ],
      },
      {
        time: 'Every week',
        intro: 'The highest-impact thing most people can do is consistent, boring help.',
        steps: [
          {
            title: 'Tutor defector youth with PSCORE',
            text: 'PSCORE offers flexible 1:1 and small-group tutoring in Seoul or online for North Korean defector students. (FSI’s speech mentor intake is paused as of Nov 2026.)',
            cta: 'PSCORE',
          },
          {
            title: 'Give monthly to a group that lost funding',
            text: 'Documentation and media groups like NKDB, TJWG, Daily NK and Unification Media Group were hit by the 2025 US grant cuts.',
            cta: 'Organizations',
          },
          {
            title: 'Run a fundraiser',
            text: 'A school club or birthday campaign can raise funds directly on LiNK’s fundraising platform. LiNK cites $3,000 as an example rescue cost, though costs vary by route.',
            cta: 'Fundraise with LiNK',
          },
        ],
      },
    ],
    write: {
      title: 'A letter you can send',
      intro: 'Copy it, fill in the brackets, and add a line about why you care.',
      find: 'Find who represents you',
      copy: 'Copy the letter',
      copied: 'Copied',
      copyFailed: 'Your browser blocked copying. Select the letter and copy it by hand.',
      background: 'Background to cite',
      source: 'Source for the 1,076: Human Rights Watch, Oct 2025',
      letter: `Subject: Please support broadcasting to North Korea and North Korean refugees

Dear [name],

I live in [town], and I am writing about North Korea, where about 26 million people live cut off from free information.

I would like to ask you for three things:

1. Fund independent Korean-language broadcasting into North Korea. Radio Free Asia's Korean service stopped in July 2025 and has only partly come back.
2. Fund the groups that document abuses and help refugees. Many of them lost grants in 2025.
3. Press China to stop sending North Koreans back. Human Rights Watch counted at least 1,076 forced returns from 2020 to October 2025. People who are returned face prison camps, torture and sometimes execution.

[One or two sentences about why this matters to you.]

Could you tell me what you plan to do on these points?

Thank you,
[your name]
[your address or postcode]`,
    },
    skillsTitle: 'If you have a specific skill',
    skillsIntro: 'These are the gaps.',
    skills: [
      { who: 'Developers', what: 'This site is open source. Add data layers, build tools, improve the maps, fix bugs.' },
      {
        who: 'OSINT & mapping people',
        what: 'Geolocate camps and facilities from satellite imagery, check our coordinates, add sources.',
      },
      {
        who: 'Korean speakers',
        what: 'Translation is a bottleneck for documentation groups. This site is in English, Korean, Japanese and Chinese; check our translations and fix what reads wrong.',
      },
      {
        who: 'Writers & creators',
        what: 'Good English content on North Korea is rare. Write explainers, make videos, pitch them here.',
      },
      {
        who: 'Students',
        what: 'Start a LiNK team, use already-published escapee testimony in research, host an organization-run speaker event (such as through FSI), or screen Beyond Utopia.',
      },
      {
        who: 'Lawyers & policy people',
        what: 'Accountability work (TJWG, Korea Future, the UN Seoul office) needs legal and policy help.',
      },
    ],
    contribute: 'Contribute on GitHub',
    dontTitle: 'Please don’t',
    dont: [
      {
        title: 'Contact people inside or travel there to "help".',
        text: 'It puts them in danger.',
      },
      {
        title: 'Give to aid that goes through the regime unmonitored.',
        text: 'Without independent monitoring there is no way to know who ends up with it.',
      },
      {
        title: 'Share unverified viral stories.',
        text: 'Execution rumors are often wrong. Check against Daily NK, NK News or the UN.',
      },
    ],
  },

  ko: {
    metaTitle: '북한을 자유롭게 하도록 돕는 방법: 오늘 할 수 있는 일',
    metaDescription:
      '북한 사람을 돕는 구체적인 방법을, 가진 시간별로 나눴습니다. USB 보내기, 탈북민 구출 후원, 탈북 청소년 학습 지도, 의원에게 연락하기, 코드 기여.',
    eyebrow: '행동',
    h1: '할 수 있는 일, 가진 시간별로',
    lede: '북한은 손대기에는 너무 크게 느껴집니다. 하지만 쓸모 있는 일은 지금 비용이 적고, 내용이 구체적이며, 자금이 심하게 부족합니다. 그래서 작은 도움이 실제로 일을 움직입니다. 하나를 골라 오늘 해 주세요.',
    groups: [
      {
        time: '5분',
        intro: '작지만, 진짜입니다.',
        steps: [
          {
            title: '탈북민 구출 후원하기',
            text: 'Liberty in North Korea는 중국에서 안전한 곳까지의 구출 예시 비용으로 3,000달러를 제시하며, 실제 비용은 경로에 따라 다릅니다. 일반 기부는 구출과 정착 활동 전반을 돕습니다.',
            cta: 'Liberty in North Korea',
          },
          {
            title: '설명 글 하나 공유하기',
            text: '대부분의 사람은 북한을 밈으로만 압니다. 실제로 무슨 일이 있는지를 알려 주는 페이지를 한 사람에게 보내 주세요.',
            cta: '북한은 어떻게 자유로워질 수 있을까?',
          },
          {
            title: '이 프로젝트에 스타를 누르고 공유하기',
            text: '"how to free North Korea" 검색 결과는 거의 비어 있습니다. 링크와 스타가 이 사이트가 검색되게 합니다.',
            cta: 'GitHub',
          },
        ],
      },
      {
        time: '한 시간',
        intro: '손에 잡히는 것이든 정치적인 것이든, 뭔가를 실제로 움직이게 하는 일입니다.',
        steps: [
          {
            title: '쓰던 USB나 microSD 카드 보내기',
            text: 'Flash Drives for Freedom(HRF)은 현재 뉴욕 주소로만 드라이브를 받아 초기화한 뒤 콘텐츠를 담아 협력 단체와 북한으로 보냅니다. 최신 접수 안내를 사이트에서 확인해 주세요.',
            cta: 'Flash Drives for Freedom',
          },
          {
            title: '의원에게 편지 쓰기',
            text: '한국어 대북 방송 예산 복원(자유아시아방송 한국어 서비스는 2025년 7월 중단된 뒤 2026년 연방 송신기 없이 자체 재원으로 제한적인 단파 방송과 보도를 재개했습니다), 지원금을 잃은 인권 단체 지원, 중국의 강제송환 중단 압박을 요청해 주세요.',
            cta: '편지 보기',
          },
          {
            title: '회고록 한 권을 읽거나 Beyond Utopia 보기',
            text: '북한을 이야기하는 방식이 바뀌고, 주변 사람도 그것을 알아챕니다.',
            cta: '도서관',
          },
        ],
      },
      {
        time: '매주',
        intro: '대부분 사람이 할 수 있는 일 가운데, 효과가 가장 큰 것은 꾸준하고 지루한 도움입니다.',
        steps: [
          {
            title: 'PSCORE에서 탈북 청소년 학습 지도하기',
            text: 'PSCORE는 탈북 학생을 대상으로 서울 대면 또는 온라인 일대일·소그룹 학습 지도를 운영합니다(FSI 스피치 멘토 접수는 2026년 11월 기준 일시 중단 상태입니다).',
            cta: 'PSCORE',
          },
          {
            title: '자금을 잃은 단체에 매달 후원하기',
            text: 'NKDB, TJWG, Daily NK, Unification Media Group 같은 기록 단체와 미디어 단체는 2025년 미국 지원금 삭감의 타격을 받았습니다.',
            cta: '단체',
          },
          {
            title: '모금하기',
            text: '학교 동아리나 생일 모금은 LiNK 공식 모금 플랫폼에서 바로 열 수 있습니다. LiNK는 예시 구출 비용으로 3,000달러를 제시하며 실제 비용은 경로에 따라 다릅니다.',
            cta: 'LiNK에서 모금하기',
          },
        ],
      },
    ],
    write: {
      title: '바로 보낼 수 있는 편지',
      intro: '복사해서 괄호 안을 채우고, 왜 관심을 갖는지 한 줄 덧붙이세요.',
      find: '내 지역 의원 찾기',
      copy: '편지 복사',
      copied: '복사됨',
      copyFailed: '브라우저가 복사를 막았습니다. 편지를 직접 선택해 복사하세요.',
      background: '인용할 배경 자료',
      source: '1,076명의 출처: 휴먼라이츠워치, 2025년 10월',
      letter: `제목: 대북 방송과 탈북민 지원을 요청드립니다

[이름] 의원님께

저는 [지역]에 사는 [이름]입니다. 약 2,600만 명이 자유로운 정보와 단절된 채 살아가는 북한 문제로 편지를 드립니다.

세 가지를 부탁드립니다.

1. 북한으로 보내는 독립적인 한국어 방송을 지원해 주십시오. 자유아시아방송(RFA) 한국어 서비스는 2025년 7월 중단된 뒤 일부만 재개되었습니다.
2. 인권 침해를 기록하고 탈북민을 돕는 단체를 지원해 주십시오. 많은 단체가 2025년에 지원금을 잃었습니다.
3. 중국에 탈북민 강제송환을 중단하도록 요구해 주십시오. 휴먼라이츠워치는 2020년부터 2025년 10월까지 최소 1,076명이 강제송환되었다고 집계했습니다. 송환된 사람들은 수용소와 고문, 때로는 처형의 위험에 놓입니다.

[이 문제가 본인에게 왜 중요한지 한두 문장]

이 사안들에 대해 어떤 계획이 있으신지 알려 주시면 감사하겠습니다.

[이름]
[주소]`,
    },
    skillsTitle: '특정한 기술이 있다면',
    skillsIntro: '비어 있는 자리입니다.',
    skills: [
      {
        who: '개발자',
        what: '이 사이트는 오픈소스입니다. 데이터 레이어를 더하고, 도구를 만들고, 지도를 개선하고, 버그를 고쳐 주세요.',
      },
      {
        who: '공개정보 분석과 지도를 하는 사람',
        what: '위성 영상으로 수용소와 시설의 위치를 찾고, 우리 좌표를 확인하고, 출처를 더해 주세요.',
      },
      {
        who: '한국어를 하는 사람',
        what: '번역은 기록 단체들의 병목입니다. 이 사이트는 영어, 한국어, 일본어, 중국어로 나옵니다. 번역을 읽어 보고 어색한 곳을 고쳐 주세요.',
      },
      {
        who: '글을 쓰고 만드는 사람',
        what: '북한에 대한 좋은 영어 콘텐츠는 드뭅니다. 설명 글을 쓰고, 영상을 만들고, 여기로 제안해 주세요.',
      },
      {
        who: '학생',
        what: 'LiNK 팀을 만들거나, 이미 공개된 탈북민 증언을 연구에 활용하거나, 단체 주관 연사 행사(예: FSI)를 열거나, Beyond Utopia 상영회를 열어 주세요.',
      },
      {
        who: '법률가와 정책을 다루는 사람',
        what: '책임 규명 작업(TJWG, Korea Future, 유엔 서울 사무소)에는 법률과 정책 도움이 필요합니다.',
      },
    ],
    contribute: 'GitHub에 기여하기',
    dontTitle: '하지 말아 주세요',
    dont: [
      {
        title: '북한 안에 있는 사람에게 연락하거나, "돕겠다"며 그곳으로 가는 것.',
        text: '그 사람들을 위험에 빠뜨립니다.',
      },
      {
        title: '독립적인 감시 없이 정권을 거쳐 들어가는 지원에 돈을 내는 것.',
        text: '감시가 없으면 결국 누구 손에 들어가는지 알 방법이 없습니다.',
      },
      {
        title: '확인되지 않고 퍼진 이야기를 공유하는 것.',
        text: '처형 소문은 틀린 경우가 많습니다. Daily NK, NK News 또는 유엔과 대조해 주세요.',
      },
    ],
  },

  ja: {
    metaTitle: '北朝鮮を自由にする手助け：今日できること',
    metaDescription:
      '北朝鮮の人を助ける具体的な方法を、使える時間で分けました。USBを送る、難民救出を支える、脱北した若者の学習支援、議員に連絡する、コードを書く。',
    eyebrow: '行動',
    h1: 'できること。使える時間で分けています',
    lede: '北朝鮮は、触れられないほど大きく感じます。でも、役に立つ仕事は今、費用が少なく、中身が具体的で、資金がひどく足りていません。だから小さな助けが実際に物事を動かします。一つ選んで、今日やってください。',
    groups: [
      {
        time: '5分',
        intro: '小さいけれど、本物です。',
        steps: [
          {
            title: '難民の救出を支える',
            text: 'Liberty in North Koreaは中国から安全な場所への救出費用の例として3,000ドルを挙げていますが、実際の費用はルートにより異なります。一般寄付は救出と定住支援全体を支えます。',
            cta: 'Liberty in North Korea',
          },
          {
            title: '解説を一つシェアする',
            text: 'ほとんどの人は、北朝鮮をミームで知っています。実際に何が起きているかを書いたページを、誰かに送ってください。',
            cta: '北朝鮮はどうすれば自由になれるのか',
          },
          {
            title: 'このプロジェクトにスターを付けてシェアする',
            text: '「how to free North Korea」の検索結果は、ほとんど空です。リンクとスターが、このサイトが見つかる助けになります。',
            cta: 'GitHub',
          },
        ],
      },
      {
        time: '1時間',
        intro: '物としても、政治としても、何かを実際に動かすことです。',
        steps: [
          {
            title: '使わなくなったUSBやmicroSDカードを送る',
            text: 'Flash Drives for Freedom（HRF）は現在ニューヨークの受付先でのみ受け付け、初期化してコンテンツを入れ、協力団体と北朝鮮へ送っています。最新の郵送案内をサイトで確認してください。',
            cta: 'Flash Drives for Freedom',
          },
          {
            title: '議員に手紙を書く',
            text: '朝鮮語放送の予算回復（自由アジア放送の朝鮮語サービスは2025年7月に停止し、2026年に連邦送信機なしで自己資金による限定的な短波放送と報道を再開しました）、助成金を失った人権団体の支援、中国への強制送還停止の圧力を頼んでください。',
            cta: '手紙を見る',
          },
          {
            title: '回想録を一冊読むか、Beyond Utopiaを見る',
            text: '北朝鮮の話し方が変わり、周りの人もそれに気づきます。',
            cta: 'ライブラリー',
          },
        ],
      },
      {
        time: '毎週',
        intro: 'ほとんどの人にとって効果が一番大きいのは、続いていて退屈な助けです。',
        steps: [
          {
            title: 'PSCOREで脱北した若者の学習を支える',
            text: 'PSCOREは脱北者の学生向けに、ソウルでの対面またはオンラインでの柔軟な1対1・少人数チューターを提供しています（FSIのスピーチメンター募集は2026年11月時点で一時停止中です）。',
            cta: 'PSCORE',
          },
          {
            title: '資金を失った団体に毎月寄付する',
            text: 'NKDB、TJWG、Daily NK、Unification Media Groupのような記録団体とメディア団体は、2025年の米国助成金削減の影響を受けました。',
            cta: '団体',
          },
          {
            title: '募金をする',
            text: '学校のクラブや誕生日の募金は、LiNKの公式募金プラットフォームで直接始められます。LiNKは救出費用の例として3,000ドルを挙げていますが、費用はルートにより異なります。',
            cta: 'LiNKで募金する',
          },
        ],
      },
    ],
    write: {
      title: 'そのまま送れる手紙',
      intro: 'コピーして括弧の中を埋め、なぜ関心があるのかを一言足してください。',
      find: '自分の選挙区の議員を探す',
      copy: '手紙をコピー',
      copied: 'コピーしました',
      copyFailed: 'ブラウザがコピーをブロックしました。手紙を選択して手動でコピーしてください。',
      background: '引用できる背景資料',
      source: '1,076人の出典：ヒューマン・ライツ・ウォッチ、2025年10月',
      letter: `件名：北朝鮮向け放送と脱北者への支援のお願い

[氏名]先生

[地域]に住む[氏名]と申します。約2,600万人が自由な情報から切り離されて暮らす北朝鮮について、お手紙を差し上げます。

次の三点をお願いいたします。

1. 北朝鮮に向けた独立した朝鮮語放送を支援してください。自由アジア放送（RFA）の朝鮮語サービスは2025年7月に停止し、再開は一部にとどまっています。
2. 人権侵害を記録し、脱北者を助ける団体を支援してください。多くの団体が2025年に助成金を失いました。
3. 脱北者の強制送還をやめるよう中国に求めてください。ヒューマン・ライツ・ウォッチは、2020年から2025年10月までに少なくとも1,076人が強制送還されたと集計しています。送還された人は収容所や拷問、ときには処刑の危険にさらされます。

[この問題が自分にとってなぜ大切か、一、二文]

これらの点について、どのように取り組まれるお考えかお聞かせください。

[氏名]
[住所]`,
    },
    skillsTitle: '特定のスキルがあるなら',
    skillsIntro: '足りていないところです。',
    skills: [
      {
        who: '開発者',
        what: 'このサイトはオープンソースです。データレイヤーを足し、ツールを作り、地図を良くし、バグを直してください。',
      },
      {
        who: '公開情報分析と地図を扱う人',
        what: '衛星画像から収容所や施設の位置を特定し、こちらの座標を確かめ、出典を足してください。',
      },
      {
        who: '韓国語ができる人',
        what: '翻訳は記録団体のボトルネックです。このサイトは英語、韓国語、日本語、中国語で公開しています。翻訳を読んで、不自然なところを直してください。',
      },
      {
        who: '書き手と作り手',
        what: '北朝鮮についての良い英語のコンテンツは少ないです。解説を書き、動画を作り、ここに提案してください。',
      },
      {
        who: '学生',
        what: 'LiNKのチームを作るか、公開済みの脱北者証言を研究に使うか、団体主催の講演イベント（FSIなど）を開くか、Beyond Utopiaの上映会をしてください。',
      },
      {
        who: '法律と政策の人',
        what: '責任を問う仕事（TJWG、Korea Future、国連ソウル事務所）には、法律と政策の助けが必要です。',
      },
    ],
    contribute: 'GitHubで貢献する',
    dontTitle: 'しないでください',
    dont: [
      {
        title: '北朝鮮の中にいる人に連絡したり、「助ける」ために現地へ行ったりすること。',
        text: 'その人たちを危険にさらします。',
      },
      {
        title: '独立した監視のないまま、体制を通る支援にお金を出すこと。',
        text: '監視がなければ、最後に誰の手に渡るのか確かめようがありません。',
      },
      {
        title: '未確認のまま広がった話をシェアすること。',
        text: '処刑のうわさは間違っていることが多いです。Daily NK、NK News、または国連と照らし合わせてください。',
      },
    ],
  },

  zh: {
    metaTitle: '怎样帮忙让朝鲜获得自由：今天能做的事',
    metaDescription:
      '帮助朝鲜人的具体做法，按你有多少时间来分：寄U盘、支持难民营救、辅导脱北青少年、联系议员、贡献代码。',
    eyebrow: '行动',
    h1: '你能做的事，按你有多少时间来排',
    lede: '朝鲜大得好像碰不到。但有用的工作现在花钱少、内容具体，而且资金严重不足，所以一点小帮助确实能起作用。挑一件，今天就做。',
    groups: [
      {
        time: '5分钟',
        intro: '小，但是实在。',
        steps: [
          {
            title: '支持难民营救',
            text: 'Liberty in North Korea 以3,000美元作为从中国到安全地带的单次营救成本示例，并说明实际费用因路线而异。一般捐款用于支持其营救和安置工作。',
            cta: 'Liberty in North Korea',
          },
          {
            title: '分享一篇说明',
            text: '大多数人是从表情包认识朝鲜的。把一篇讲清楚实际发生了什么的页面，发给一个人。',
            cta: '朝鲜怎样才能获得自由？',
          },
          {
            title: '给这个项目加星并分享',
            text: '搜索“how to free North Korea”，结果几乎是空的。链接和星标能让这个网站被找到。',
            cta: 'GitHub',
          },
        ],
      },
      {
        time: '一小时',
        intro: '让一件实物，或一件政治上的事，真正动起来。',
        steps: [
          {
            title: '寄出旧U盘或microSD卡',
            text: 'Flash Drives for Freedom（HRF）目前仅在纽约地址接收存储设备，清空并装入内容后由合作团体送进朝鲜。请在官网查看最新邮寄说明。',
            cta: 'Flash Drives for Freedom',
          },
          {
            title: '给议员写信',
            text: '请他们恢复韩语广播的经费（自由亚洲电台韩语部于2025年7月停播后，2026年在没有联邦发射台的条件下以自筹资金恢复了报道和有限的短波广播），支持失去拨款的人权机构，并敦促中国停止强制遣返。',
            cta: '查看信件',
          },
          {
            title: '读一本回忆录，或看 Beyond Utopia',
            text: '这会改变你谈论朝鲜的方式，你身边的人也会注意到。',
            cta: '书库',
          },
        ],
      },
      {
        time: '每周',
        intro: '对大多数人来说，作用最大的是持续的、乏味的帮助。',
        steps: [
          {
            title: '通过 PSCORE 辅导脱北青少年',
            text: 'PSCORE 为脱北学生提供首尔面授或在线的灵活一对一和小组辅导（FSI 的演讲导师报名截至2026年11月暂停）。',
            cta: 'PSCORE',
          },
          {
            title: '按月捐给失去资金的机构',
            text: 'NKDB、TJWG、Daily NK 和 Unification Media Group 这类记录机构和媒体机构，受到了2025年美国拨款削减的打击。',
            cta: '机构',
          },
          {
            title: '办一场募捐',
            text: '学校社团或生日募捐可以直接在 LiNK 的筹款平台上发起。LiNK 以3,000美元作为单次营救费用示例，实际费用因路线而异。',
            cta: '在 LiNK 发起筹款',
          },
        ],
      },
    ],
    write: {
      title: '一封可以直接寄出的信',
      intro: '复制下来，填好括号里的内容，再加一句你为什么关心。',
      find: '查找代表你的议员',
      copy: '复制信件',
      copied: '已复制',
      copyFailed: '浏览器阻止了复制。请手动选中信件并复制。',
      background: '可引用的背景',
      source: '1,076人的来源：人权观察，2025年10月',
      letter: `主题：请支持对朝广播和朝鲜难民

尊敬的[姓名]：

我住在[城市]，写信是为了朝鲜的事。那里约有2,600万人无法接触自由的信息。

我想请您做三件事：

1. 资助面向朝鲜的独立韩语广播。自由亚洲电台韩语部于2025年7月停播，至今只恢复了一部分。
2. 资助记录侵权行为、帮助难民的机构。其中许多在2025年失去了拨款。
3. 敦促中国停止遣返朝鲜人。人权观察统计，从2020年到2025年10月，至少有1,076人被强制遣返。被遣返的人面临收容所、酷刑，有时甚至是处决。

[用一两句话说明这件事为什么对你重要。]

能否告诉我，您打算在这些方面做些什么？

谢谢。
[你的姓名]
[你的地址或邮编]`,
    },
    skillsTitle: '如果你有一项具体的技能',
    skillsIntro: '这些是缺口。',
    skills: [
      { who: '开发者', what: '本站是开源的。添加数据图层，做工具，改进地图，修漏洞。' },
      {
        who: '做开源情报和地图的人',
        what: '用卫星图像给收容所和设施定位，核对我们的坐标，补充来源。',
      },
      {
        who: '会韩语的人',
        what: '翻译是记录机构的瓶颈。本站有英文、韩文、日文和中文版。请读一读译文，把不通顺的地方改掉。',
      },
      {
        who: '写作者和创作者',
        what: '关于朝鲜的好英文内容很少。写说明，做视频，投到这里来。',
      },
      {
        who: '学生',
        what: '组建一个 LiNK 团队，在研究中使用已公开发表的脱北者证词，举办由机构组织的讲者活动（如通过 FSI），或者办一场 Beyond Utopia 放映。',
      },
      {
        who: '律师和政策方面的人',
        what: '追责工作（TJWG、Korea Future、联合国首尔办公室）需要法律和政策上的帮助。',
      },
    ],
    contribute: '在 GitHub 上贡献',
    dontTitle: '请不要',
    dont: [
      {
        title: '联系朝鲜境内的人，或为了“帮忙”亲自前往。',
        text: '这会让他们陷入危险。',
      },
      {
        title: '向没有独立监督、经过政权的援助捐钱。',
        text: '没有监督，就无法知道东西最后到了谁手里。',
      },
      {
        title: '转发未经核实的热传故事。',
        text: '关于处决的传闻经常是错的。请对照 Daily NK、NK News 或联合国。',
      },
    ],
  },
};
