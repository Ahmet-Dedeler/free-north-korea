import Link from 'next/link';
import { Footprints, HandCoins } from 'lucide-react';
import { HelpMenu, OrgActions, Stats, Tldr } from '@/components/ArticleBlocks';
import { OrgLink } from '@/components/HoverLinks';
import en from '../how-to-help-north-koreans';
import type { Article } from '../types';

const article: Article = {
  slug: en.slug,
  lang: 'zh',
  title: '2026年如何帮助朝鲜人（真正有用的做法）',
  h1: '如何帮助朝鲜人',
  description:
    '2026年帮助朝鲜人的具体方法：支持难民营救、寄送U盘、辅导脱北青少年、支持记录机构、向政府施压。',
  teaser: '真正有效的具体做法，附上费用。营救、U盘、辅导脱北青少年、保存证据，以及向政府施压。',
  updated: en.updated,
  minutes: 6,
  body: () => (
    <>
      <p className="lede">
        你没法坐在电脑前把朝鲜问题解决掉。但你可以支持难民营救，把一个U盘寄给向朝鲜传递外部信息的机构，或者让一个小小的记录机构再撑一年。做这些事的机构大多很小，2025年又是它们多年来资金最差的一年，所以在这里出一点钱或时间，作用大概比在大多数公益领域都大。
      </p>

      <HelpMenu lang="zh" />

      <h2 id="rescue">支持难民营救</h2>
      <p>
        大多数逃出来的人先越境进入中国。他们在那里没有合法身份，一旦被抓就会被遣返，面临监禁甚至更糟的下场。从中国北方到东南亚的安全地带，要经过中间人和安全屋，走大约4,800公里。
      </p>
      <Stats
        items={[
          { icon: HandCoins, value: '约3,000美元', label: '示例营救费用（因路线而异）', note: 'Liberty in North Korea' },
          { icon: Footprints, value: '1,400+', label: 'LiNK至今营救的人数', note: 'LiNK，2026年' },
        ]}
      />
      <p>
        <OrgLink lang="zh" id="liberty-in-north-korea">Liberty in North Korea</OrgLink>
        （LiNK）资助这样的营救，并以3,000美元作为示例营救费用，同时说明实际费用会因难民出发地点不同而变化。一般捐款用于支持LiNK的营救和安置工作，并不对应某一次特定营救；你也可以在
        <a href="https://fundraise.libertyinnorthkorea.org/">LiNK筹款平台</a>发起募捐。LiNK的2025年报告说，中国的生物识别检查站和AI监控让每条路线都变得更慢、更贵。
      </p>
      <OrgActions lang="zh" ids={['liberty-in-north-korea', 'crossing-borders']} />

      <h2 id="information">把信息送进去</h2>
      <p>
        外部信息是朝鲜人发现政府在骗他们的途径。
        <OrgLink lang="zh" id="flash-drives-for-freedom">Flash Drives for Freedom</OrgLink>
        （由人权基金会运营）目前仅在纽约地址接收邮寄的U盘和SD卡（请在官网查看最新说明），清空后装上电影、韩文维基百科和新闻，再由合作机构送进朝鲜。截至2026年10月，HRF报告已捐赠或承诺捐赠的存储设备为140,259个（为捐赠与承诺合计数，并非经独立核实的送达量）。寄几个旧U盘大概只要十分钟。
      </p>
      <p>
        广播也很重要，而它在2025年受到的打击最大。美国终止资助后，自由亚洲电台的韩语节目在2025年7月停播，随后于2026年在没有美国国际媒体署联邦发射台的条件下，以自筹资金恢复了韩语报道和有限的短波广播。韩国政府也在2025年6月停止了自己的对朝广播。
        <OrgLink lang="zh" id="unification-media-group">国民统一广播（Unification Media Group）</OrgLink>这样的独立机构仍在广播，非常需要支持。
      </p>
      <OrgActions lang="zh" ids={['flash-drives-for-freedom', 'unification-media-group']} />

      <h2 id="escapees">帮助已经逃出来的人</h2>
      <p>
        截至2025年底，共有34,537名朝鲜人抵达韩国（2025年抵达223人，2026年上半年抵达63人，累计34,600人，大多数是女性）。重新开始很难：要学另一种版本的母语，要学英语，要找工作，要面对创伤，还有留在北边的家人。
      </p>
      <p>
        你可以通过<OrgLink lang="zh" id="pscore">PSCORE</OrgLink>志愿为脱北青少年做一对一或小组辅导（首尔面授或在线均可）。
        <OrgLink lang="zh" id="fsi">Freedom Speakers International</OrgLink>（原TNKR）专注于免费的英语演讲指导，并运营由30多名脱北者讲者组成的主题演讲网络；其演讲导师报名截至2026年11月暂时关闭（每次演讲比赛前重新开放）。
      </p>
      <OrgActions lang="zh" ids={['pscore', 'fsi']} />

      <h2 id="evidence">保存证据</h2>
      <p>
        总有一天大概会有审判、真相委员会，还有寻找亲人坟墓的家属。<OrgLink lang="zh" id="nkdb">NKDB</OrgLink>、<OrgLink lang="zh" id="tjwg">TJWG</OrgLink>
        和<OrgLink lang="zh" id="korea-future">Korea Future</OrgLink>
        这样的机构现在就在访谈脱北者，标出监狱和处决地点，好让需要的时候有记录可查。其中好几家在2025年失去了美国的资助。
      </p>
      <OrgActions lang="zh" ids={['nkdb', 'tjwg', 'korea-future']} />

      <h2 id="voice">发出你的声音</h2>
      <ul>
        <li>要求你的议员资助对朝广播，并恢复对人权组织的支持。</li>
        <li>推动各方向中国施压，停止遣返脱北者（仅2023年10月一次，中国就遣返了约500到600人）。</li>
        <li>
          分享脱北者的故事和书（我们的<Link href="/zh/library">书库</Link>有书单）。大多数人对朝鲜的印象来自表情包，所以推荐一本好书，作用比你想的大。
        </li>
      </ul>

      <h2>如果你有特定技能</h2>
      <ul>
        <li>
          <b>开发者和做数据的人：</b>本站是开源的。可以在
          <a href="https://github.com/Ahmet-Dedeler/free-north-korea">GitHub</a>上补充数据、纠正事实、开发工具。
        </li>
        <li>
          <b>会韩语的人：</b>翻译一直是记录机构和媒体项目的瓶颈。
        </li>
        <li>
          <b>写作者和内容创作者：</b>关于朝鲜的好内容少得出奇，中文的更少。搜一下“朝鲜怎样才能获得自由”，看看能搜到多少。
        </li>
      </ul>

      <h2>要小心的</h2>
      <p>经过政权发放、又没有任何监督的援助，以及不肯说清楚自己到底做什么、花多少钱的机构。问他们要数字。好的机构都会公开。</p>

      <Tldr
        lang="zh"
        items={[
          '最便宜：把旧U盘寄给Flash Drives for Freedom（先查看纽约最新邮寄说明）。营救方面，LiNK以约3,000美元作为示例成本，实际费用因路线而异。',
          '你可以通过PSCORE在首尔面授或在线辅导脱北青少年（FSI的演讲导师报名截至2026年11月暂停）。',
          '这些机构规模都小，2025年又失去了大量资金，所以小钱也很重要。',
        ]}
      />
    </>
  ),
  faq: [
    {
      q: '营救一名朝鲜难民要花多少钱？',
      a: 'Liberty in North Korea以3,000美元作为把一名难民从中国北方送到东南亚安全地带的示例费用，同时说明实际费用因出发地和路线而异。该组织已经帮助1,400多人抵达安全地带。',
    },
    {
      q: '我能把U盘寄到朝鲜吗？',
      a: '不能直接寄，但可以把旧U盘或SD卡寄给人权基金会的项目Flash Drives for Freedom（目前仅在纽约地址接收，请在其网站查看最新说明）。他们会清空并装入外部内容，再由合作机构送进朝鲜。',
    },
    {
      q: '韩国有多少朝鲜脱北者？',
      a: '约34,600人。韩国统一部统计，截至2025年底累计入境34,537人（2025年为223人），2026年上半年又有63人入境，累计达34,600人。',
    },
  ],
  sources: en.sources,
};

export default article;
