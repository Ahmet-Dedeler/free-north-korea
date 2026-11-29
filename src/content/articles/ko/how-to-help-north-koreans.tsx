import Link from 'next/link';
import { Footprints, HandCoins } from 'lucide-react';
import { HelpMenu, OrgActions, Stats, Tldr } from '@/components/ArticleBlocks';
import { OrgLink } from '@/components/HoverLinks';
import en from '../how-to-help-north-koreans';
import type { Article } from '../types';

const article: Article = {
  slug: en.slug,
  lang: 'ko',
  title: '2026년 북한 사람들을 돕는 방법 (실제로 효과 있는 것)',
  h1: '북한 사람들을 돕는 방법',
  description:
    '2026년에 북한 사람들을 돕는 구체적인 방법: 탈북민 구출 후원, USB 보내기, 탈북 청소년 학습 지도, 기록 단체 후원, 정부 압박.',
  teaser: '비용까지 적은, 효과 있는 구체적인 방법. 구출, USB, 탈북 청소년 학습 지도, 기록, 정부 압박.',
  updated: en.updated,
  minutes: 6,
  body: () => (
    <>
      <p className="lede">
        노트북 앞에서 북한을 고칠 수는 없다. 그래도 탈북민 구출을 후원하거나, 외부 정보를 보내는 단체에 USB를 부치거나, 작은 기록 단체 하나를 1년 더
        버티게 할 수는 있다. 이 일을 하는 단체들은 대부분 아주 작고, 2025년은 오랜만에 최악의 자금난이었다. 그래서 적은 돈이나 시간이
        다른 대의보다 여기서 더 멀리 가는 것 같다.
      </p>

      <HelpMenu lang="ko" />

      <h2 id="rescue">탈북민 구출 후원하기</h2>
      <p>
        탈북하는 사람들은 대부분 먼저 중국으로 넘어간다. 거기서는 법적 신분이 없고, 잡히면 북한으로 돌려보내져 수용소나 그보다 나쁜 일을 겪는다.
        중국 북부에서 동남아시아의 안전한 곳까지는 브로커와 은신처를 거치는 약 3,000마일(약 4,800km)의 여정이다.
      </p>
      <Stats
        items={[
          { icon: HandCoins, value: '약 3,000달러', label: '예시 구출 비용(경로에 따라 다름)', note: 'Liberty in North Korea' },
          { icon: Footprints, value: '1,400명+', label: 'LiNK가 지금까지 구출한 사람', note: 'LiNK, 2026' },
        ]}
      />
      <p>
        <OrgLink lang="ko" id="liberty-in-north-korea">Liberty in North Korea(LiNK)</OrgLink>가 이 여정 비용을 대며, 예시 구출 비용으로 3,000달러를 제시하되
        실제 비용은 출발지에 따라 다르다고 밝힌다. 일반 기부는 특정 한 건을 사는 것이 아니라 LiNK의 구출과 정착 활동 전반을 돕는다.{' '}
        <a href="https://fundraise.libertyinnorthkorea.org/">LiNK 모금 플랫폼</a>에서 직접 모금을 열 수도 있다. LiNK의 2025년
        보고서에 따르면 중국의 생체인식 검문소와 AI 감시 때문에 모든 경로가 더 느리고 더 비싸졌다.
      </p>
      <OrgActions lang="ko" ids={['liberty-in-north-korea', 'crossing-borders']} />

      <h2 id="information">정보 보내기</h2>
      <p>
        바깥 정보는 북한 사람들이 정부가 거짓말하고 있다는 걸 알게 되는 방법이다.{' '}
        <OrgLink lang="ko" id="flash-drives-for-freedom">Flash Drives for Freedom</OrgLink>(인권재단 HRF 운영)은 현재 뉴욕 주소로만 USB와 SD 카드를
        우편 접수하고(최신 안내는 사이트에서 확인), 초기화해 영화, 한국어 위키백과, 뉴스 등을 담은 뒤 협력 단체를 통해 북한 안으로 보낸다.
        2026년 10월 기준 HRF는 기부 또는 약정된 드라이브를 140,259개로 집계한다(기부와 약정을 합한 수치이며, 독립적으로 확인된 반입량은 아니다).
        안 쓰는 USB 몇 개 부치는 데 10분 정도 걸린다.
      </p>
      <p>
        라디오도 중요한데, 2025년에 가장 큰 타격을 입었다. 자유아시아방송 한국어 서비스는 미국 지원금이 끊긴 뒤 2025년 7월 문을 닫았다가,
        2026년에 USAGM 연방 송신기 없이 자체 재원으로 한국어 보도와 제한적인 단파 방송을 재개했다. 한국 정부도 2025년 6월 자체 대북 방송을
        끝냈다. <OrgLink lang="ko" id="unification-media-group">국민통일방송(UMG)</OrgLink> 같은 민간 단체는 여전히 방송하고 있고, 도움이 필요하다.
      </p>
      <OrgActions lang="ko" ids={['flash-drives-for-freedom', 'unification-media-group']} />

      <h2 id="escapees">이미 도착한 탈북민 돕기</h2>
      <p>
        2025년 말까지 34,537명의 북한 사람이 한국에 왔다(2025년 223명, 2026년 상반기 63명 입국으로 누적 34,600명, 대부분 여성). 새로 시작하는 건 어렵다. 같은 언어인데 다른
        말, 영어, 구직, 트라우마, 두고 온 가족.
      </p>
      <p>
        <OrgLink lang="ko" id="pscore">PSCORE</OrgLink>를 통해 서울 대면 또는 온라인으로 탈북 청소년 일대일·소그룹 학습 지도 봉사에 참여할 수 있다.{' '}
        <OrgLink lang="ko" id="fsi">Freedom Speakers International</OrgLink>(옛 TNKR)은 탈북민 무료 영어 연설 멘토링과 30명 이상이 참여하는
        키노트 스피커 네트워크를 운영하며, 스피치 멘토 접수는 2026년 11월 기준 일시 중단 상태다(매 말하기 대회 전에 다시 열린다).
      </p>
      <OrgActions lang="ko" ids={['pscore', 'fsi']} />

      <h2 id="evidence">증거 남기기</h2>
      <p>
        언젠가는 아마 재판, 진실위원회, 그리고 무덤을 찾는 가족들이 있을 거다. <OrgLink lang="ko" id="nkdb">NKDB(북한인권정보센터)</OrgLink>,{' '}
        <OrgLink lang="ko" id="tjwg">TJWG(전환기정의워킹그룹)</OrgLink>, <OrgLink lang="ko" id="korea-future">Korea Future</OrgLink> 같은 단체는 지금 탈북민을
        인터뷰하고 감옥과 처형 장소를 지도로 만든다. 그 기록이 필요할 때 존재하도록. 이 중 몇 곳은 2025년에 미국 지원금을 잃었다.
      </p>
      <OrgActions lang="ko" ids={['nkdb', 'tjwg', 'korea-future']} />

      <h2 id="voice">목소리 내기</h2>
      <ul>
        <li>지역 의원에게 대북 방송 예산과 인권 단체 지원 복원을 요구하자.</li>
        <li>중국이 탈북민 강제송환을 멈추도록 압박을 요구하자 (2023년 10월 한 번에만 약 500~600명을 돌려보냈다).</li>
        <li>
          탈북민 이야기와 책을 공유하자 (<Link href="/ko/library">도서관</Link>에 목록이 있다). 대부분 사람들의 북한 이미지는 밈이라서, 좋은 책
          추천 하나가 생각보다 큰 역할을 한다.
        </li>
      </ul>

      <h2>특별한 기술이 있다면</h2>
      <ul>
        <li>
          <b>개발자와 데이터 하는 사람:</b> 이 사이트는 오픈소스다.{' '}
          <a href="https://github.com/Ahmet-Dedeler/free-north-korea">GitHub</a>에서 데이터를 추가하고, 사실을 고치고, 도구를 만들 수 있다.
        </li>
        <li>
          <b>한국어 할 줄 아는 사람:</b> 번역은 기록 단체와 미디어 프로젝트의 영원한 병목이다.
        </li>
        <li>
          <b>작가와 크리에이터:</b> 북한에 대한 좋은 영어 콘텐츠는 이상할 정도로 드물다. "how to free North Korea"를 검색해 보면 얼마나 적은지 알 수
          있다.
        </li>
      </ul>

      <h2>조심할 것</h2>
      <p>감시 없이 정권을 통해 들어가는 지원, 그리고 실제로 뭘 하는지, 비용이 얼마인지 말 안 하는 단체. 숫자를 물어보자. 좋은 단체는 공개한다.</p>

      <Tldr
        lang="ko"
        items={[
          '가장 싼 방법: Flash Drives for Freedom에 안 쓰는 USB 보내기(뉴욕 최신 접수 안내 확인). 구출은 LiNK가 예시 비용으로 약 3,000달러를 제시하며 경로에 따라 다르다.',
          'PSCORE를 통해 서울 대면 또는 온라인으로 탈북 청소년 학습 지도에 참여할 수 있다(FSI 스피치 멘토 접수는 2026년 11월 기준 중단).',
          '이 단체들은 작고 2025년에 자금을 크게 잃어서, 적은 금액도 의미가 있다.',
        ]}
      />
    </>
  ),
  faq: [
    {
      q: '탈북민 한 명을 구출하는 데 얼마가 드나?',
      a: 'Liberty in North Korea는 중국 북부에서 동남아시아의 안전한 곳까지 구출하는 예시 비용으로 3,000달러를 제시하며, 실제 비용은 출발지에 따라 다르다고 밝힌다. 이 단체는 지금까지 1,400명 넘게 안전한 곳으로 데려왔다.',
    },
    {
      q: '북한에 USB를 보낼 수 있나?',
      a: '직접은 안 되지만, 인권재단(HRF) 프로젝트인 Flash Drives for Freedom에 쓰던 USB나 SD 카드를 우편으로 보낼 수 있다(현재 뉴욕 주소로만 접수하며 최신 안내는 사이트에서 확인). HRF가 초기화해 바깥 콘텐츠를 담고 협력 단체를 통해 북한으로 보낸다.',
    },
    {
      q: '한국에 사는 탈북민은 몇 명인가?',
      a: '약 3만 4,600명이다. 통일부는 2025년 말까지 누적 34,537명(2025년 223명), 2026년 상반기 63명이 입국해 누적 34,600명이라고 집계했다.',
    },
  ],
  sources: en.sources,
};

export default article;
