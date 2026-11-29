import Link from 'next/link';
import { Footprints, HandCoins } from 'lucide-react';
import { HelpMenu, OrgActions, Stats, Tldr } from '@/components/ArticleBlocks';
import { OrgLink } from '@/components/HoverLinks';
import en from '../how-to-help-north-koreans';
import type { Article } from '../types';

const article: Article = {
  slug: en.slug,
  lang: 'ja',
  title: '2026年に北朝鮮の人々を助ける方法（本当に効果があること）',
  h1: '北朝鮮の人々を助ける方法',
  description:
    '2026年に北朝鮮の人々を助ける具体的な方法：難民救出の支援、USBを送る、脱北した若者の学習支援、記録団体の支援、政府への働きかけ。',
  teaser: '費用つきの、効果のある具体的な方法。救出、USB、脱北した若者の学習支援、記録、政府への働きかけ。',
  updated: en.updated,
  minutes: 6,
  body: () => (
    <>
      <p className="lede">
        ノートパソコンの前から北朝鮮を変えることはできない。でも、難民の救出活動を支えること、外の情報を送る団体にUSBを郵送すること、小さな記録団体をもう1年続けさせることはできる。この仕事をしている団体はほとんどがとても小さく、2025年はここ何年かで最悪の資金難だった。だから少しのお金や時間が、他の分野よりここでずっと遠くまで届くんだと思う。
      </p>

      <HelpMenu lang="ja" />

      <h2 id="rescue">難民の救出を支援する</h2>
      <p>
        脱出する人のほとんどはまず中国に渡る。そこでは法的な身分がなく、捕まれば送り返されて収容所かそれ以上にひどい目にあう。中国北部から東南アジアの安全な場所までは、ブローカーと隠れ家をつなぐ約3,000マイル（約4,800km）の旅だ。
      </p>
      <Stats
        items={[
          { icon: HandCoins, value: '約3,000ドル', label: '救出費用の例（ルートにより異なる）', note: 'Liberty in North Korea' },
          { icon: Footprints, value: '1,400人以上', label: 'LiNKがこれまでに救出した人', note: 'LiNK、2026年' },
        ]}
      />
      <p>
        <OrgLink lang="ja" id="liberty-in-north-korea">Liberty in North Korea（LiNK）</OrgLink>がこの旅の費用を出しており、救出費用の例として3,000ドルを挙げつつ、実際の費用は出発地により異なるとしている。一般寄付は特定の1件を買うのではなく救出と定住支援全体を支える。
        <a href="https://fundraise.libertyinnorthkorea.org/">LiNKの募金プラットフォーム</a>でキャンペーンを始めることもできる。LiNKの2025年の報告によると、中国の生体認証検問所とAI監視のせいで、どのルートも遅く高くなった。
      </p>
      <OrgActions lang="ja" ids={['liberty-in-north-korea', 'crossing-borders']} />

      <h2 id="information">情報を送る</h2>
      <p>
        外の情報は、北朝鮮の人々が政府に嘘をつかれていると知る手段だ。<OrgLink lang="ja" id="flash-drives-for-freedom">Flash Drives for Freedom</OrgLink>
        （人権財団HRFが運営）は現在ニューヨークの受付先のみでUSBやSDカードの郵送を受け付け（最新の案内はサイトで確認）、初期化して映画、韓国語版ウィキペディア、ニュースなどを入れ、協力団体が国内に送る。2026年10月時点でHRFは140,259本が寄付・寄付予定と報告している（寄付と予定の合算であり、独立して確認された搬入数ではない）。使わないUSBを何本か送るのに10分くらいしかかからない。
      </p>
      <p>
        ラジオも大事だけど、2025年にいちばん打撃を受けた。自由アジア放送の朝鮮語サービスは米国の助成金が打ち切られて2025年7月に停止した後、2026年にUSAGMの連邦送信機なしで自己資金による朝鮮語報道と限定的な短波放送を再開した。韓国政府も2025年6月に独自の対北放送をやめた。
        <OrgLink lang="ja" id="unification-media-group">国民統一放送（UMG）</OrgLink>のような民間団体は今も放送していて、支援を必要としている。
      </p>
      <OrgActions lang="ja" ids={['flash-drives-for-freedom', 'unification-media-group']} />

      <h2 id="escapees">すでにたどり着いた脱北者を助ける</h2>
      <p>
        2025年末までに34,537人の北朝鮮の人が韓国に着いた（2025年に223人、2026年上半期に63人が入国し、累計34,600人、ほとんどが女性）。一からやり直すのは大変だ。同じ言語なのに違う言葉、英語、仕事探し、トラウマ、残してきた家族。
      </p>
      <p>
        <OrgLink lang="ja" id="pscore">PSCORE</OrgLink>では、ソウルでの対面またはオンラインで脱北者の若者向けの1対1・少人数チューターとしてボランティアできる。
        <OrgLink lang="ja" id="fsi">Freedom Speakers International</OrgLink>（旧TNKR）は無料の英語スピーチ指導と30人以上の脱北者による基調講演ネットワークを運営しており、スピーチメンターの募集は2026年11月時点で一時停止中だ（各スピーチ大会の前に再開される）。
      </p>
      <OrgActions lang="ja" ids={['pscore', 'fsi']} />

      <h2 id="evidence">証拠を残す</h2>
      <p>
        いつかはたぶん裁判や真実委員会があり、墓を探す家族が出てくる。<OrgLink lang="ja" id="nkdb">NKDB（北韓人権情報センター）</OrgLink>、
        <OrgLink lang="ja" id="tjwg">TJWG（移行期正義ワーキンググループ）</OrgLink>、<OrgLink lang="ja" id="korea-future">Korea Future</OrgLink>
        のような団体は、今のうちに脱北者に聞き取りをし、刑務所や処刑場所を地図にしている。必要になったときにその記録があるように。このうちいくつかは2025年に米国の助成金を失った。
      </p>
      <OrgActions lang="ja" ids={['nkdb', 'tjwg', 'korea-future']} />

      <h2 id="voice">声を上げる</h2>
      <ul>
        <li>議員に、北朝鮮向け放送の予算と人権団体への支援の回復を求める。</li>
        <li>中国が脱北者を送り返すのをやめるよう、圧力を求める（2023年10月だけで推定500〜600人を送り返した）。</li>
        <li>
          脱北者の話や本をシェアする（<Link href="/ja/library">ライブラリー</Link>に一覧がある）。ほとんどの人の北朝鮮のイメージはミームなので、いい本を一冊すすめるだけで思っている以上の意味がある。
        </li>
      </ul>

      <h2>特別なスキルがあるなら</h2>
      <ul>
        <li>
          <b>開発者やデータ系の人：</b>このサイトはオープンソースだ。<a href="https://github.com/Ahmet-Dedeler/free-north-korea">GitHub</a>
          でデータを足したり、事実を直したり、ツールを作ったりできる。
        </li>
        <li>
          <b>韓国語ができる人：</b>翻訳は記録団体やメディアプロジェクトのずっと続くボトルネックだ。
        </li>
        <li>
          <b>書き手やクリエイター：</b>北朝鮮についての良い英語コンテンツは不思議なくらい少ない。「how to free North Korea」で検索すると、どれだけ少ないかわかる。
        </li>
      </ul>

      <h2>気をつけたいこと</h2>
      <p>監視なしに体制を通して入る支援と、実際に何をしているのか、いくらかかるのかを言わない団体。数字を聞こう。良い団体は公開している。</p>

      <Tldr
        lang="ja"
        items={[
          'いちばん安い：Flash Drives for FreedomにUSBを送る（ニューヨークの最新案内を確認）。救出についてLiNKは約3,000ドルを費用の例として挙げるが、ルートにより異なる。',
          'PSCOREを通じてソウルでの対面またはオンラインで脱北した若者の学習支援ができる（FSIのスピーチメンター募集は2026年11月時点で停止中）。',
          'これらの団体は小さく、2025年に資金を大きく失ったので、少額でも意味がある。',
        ]}
      />
    </>
  ),
  faq: [
    {
      q: '脱北者1人の救出にはいくらかかる？',
      a: 'Liberty in North Koreaは中国北部から東南アジアの安全な場所までの救出費用の例として3,000ドルを挙げており、実際の費用は出発地によって異なるとしている。これまでに1,400人以上が安全にたどり着くのを助けた。',
    },
    {
      q: '北朝鮮にUSBを送れる？',
      a: '直接は無理だけど、人権財団（HRF）のプロジェクトFlash Drives for Freedomに使ったUSBやSDカードを郵送できる（現在はニューヨークの受付先のみで、最新案内はサイトで確認）。HRFが初期化して外のコンテンツを入れ、協力団体が北朝鮮へ送る。',
    },
    {
      q: '韓国に住む脱北者は何人？',
      a: '約3万4,600人だ。韓国の統一部は2025年末までに累計34,537人（2025年は223人）、2026年上半期に63人が入国し、累計34,600人と集計している。',
    },
  ],
  sources: en.sources,
};

export default article;
