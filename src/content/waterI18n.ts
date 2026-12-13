import type { Lang } from '@/site/seo';
import type { ProjectId, WaterProject } from './water';
import { formatCount } from './countiesI18n';

type Stage = WaterProject['evidence'][number]['stage'];
interface WaterText {
  title: string;
  intro: string;
  projects: Record<ProjectId, string>;
  stage: Record<Stage, string>;
  reached: string;
  target: string;
  about: (n: string) => string;
  mapTitle: string;
  map: string;
  hours: (n: number) => string;
  partial: string;
  chart: string;
  chartIntro: string;
  scale: string;
  takeaway: string;
  limits: string;
  cost: string;
  costNote: string;
  local: string;
  projectTitle: string;
  projectNote: string;
  barriers: string;
  proposal: string;
  follow: string;
  next: string;
  reports: string;
  send: string;
  data: string;
}

export const WATER_TEXT: Record<Lang, WaterText> = {
  en: {
    title: 'Does water aid reach people in North Korea?',
    intro: 'Yes. UNICEF reported that a water project in Sunchon served 12,817 people in 2025. But even when a system is finished, how often does water come out of the tap?',
    chart: 'Hours of running water a day',
    chartIntro: 'In 2016, an evaluator visited nine completed systems that UNICEF helped build. Water flowed downhill from the mountains, so it could reach homes even when the electricity went out.',
    scale: 'One block is one hour of supply, not the time of day. Select a system to see its county.',
    takeaway: 'Only two supplied water around the clock. In the same county, Songjon Ri had 24 hours of water a day and Tongchon town had five.',
    limits: 'People stored water between deliveries. Counting that water, the evaluator found enough for basic needs at eight of nine sites. That doesn’t mean it was safe to drink. Hours are estimates from visits and interviews. The sample deliberately included older and struggling systems. It cannot tell us how often water runs across North Korea today.',
    partial: 'Partly working', hours: (n) => `${n} h/day`,
    cost: 'What did it cost per person?',
    costNote: 'The 2016 evaluation estimated the cost of building 37 systems, including overhead. It put UNICEF’s share at $22 per person and the government’s at $16. The evaluator could not check those estimates against project accounts.',
    local: 'Residents dug much of the trench for the pipes by hand. In Kumya, a smaller pipe saved money but left the system unable to supply water all day. The estimate is not a price for helping someone today.',
    projectTitle: 'What happened after approval?',
    projectNote: 'These are separate reports, not follow-ups to the nine visits. The dates below are report periods or document dates. A target can appear in several letters. We count it only as a target until someone reports that water reached people.',
    mapTitle: 'Water projects', map: 'See all on the map',
    stage: { initiated: 'Project started', delayed: 'Delayed', approved: 'Import approved', suppliesDelivered: 'Supplies delivered', accessReported: 'Water access reported' },
    reached: 'people reached, according to UNICEF', target: 'people targeted, reach unconfirmed', about: (n) => `About ${n}`,
    projects: {
      sunchon: 'UNICEF reported that the completed system supplied safe water to two schools and two health facilities.',
      tokchon: 'UNICEF reported a nine-month wait for UN sanctions approval. Pipes and fittings arrived, so construction could begin. The report does not say water was flowing.',
      kwaksan: 'The UN approved valves in February and a pump in May. Both lists give the same target. Neither confirms delivery or service.',
      myonggan: 'In 2018, UNICEF said delays getting an exemption for metal parts held up water supplies. In 2019 it reported piped water for residents, six schools and two health facilities.',
    },
    barriers: 'Were sanctions the only obstacle?',
    proposal: 'No. In the UN’s 2024 report, some aid groups said border restrictions left sanctions with little direct effect. Two said the combination made things worse. One respondent suggested allowing several years at a time for imports of items like water pipes. That was a proposal, not an approval.',
    follow: 'How to check the next report',
    next: 'Look for Tokchon and Kwaksan under DPR Korea in UNICEF’s regional reports. If a report says the water is running, send us the public link and page number, without anyone’s personal details.',
    reports: 'UNICEF reports', send: 'Share a source', data: 'Water projects in North Korea',
  },
  ko: {
    title: '북한에 보낸 식수 지원은 주민에게 닿을까요?',
    intro: '네. 유니세프는 2025년 순천의 급수 사업으로 12,817명이 물을 공급받았다고 보고했습니다. 그런데 공사가 끝나면 수도꼭지에서 하루에 몇 시간이나 물이 나올까요?',
    chart: '하루에 수돗물이 나온 시간',
    chartIntro: '2016년 평가자는 유니세프가 건설을 지원해 완공된 급수 시설 9곳을 방문했습니다. 산에서 물이 저절로 흘러 내려와 전기가 끊겨도 가정까지 물을 보낼 수 있는 방식입니다.',
    scale: '한 칸은 급수 한 시간입니다. 실제 급수 시간대는 아닙니다. 시설을 선택하면 지도에서 해당 시·군을 볼 수 있습니다.',
    takeaway: '하루 종일 물이 나온 곳은 두 곳뿐이었습니다. 같은 군에서도 송전리는 24시간, 통천읍은 5시간이었습니다.',
    limits: '주민들은 물이 나올 때 받아 두었습니다. 평가자는 저장한 물까지 합하면 9곳 중 8곳에서 기본 생활에 필요한 물이 충분하다고 봤습니다. 마셔도 안전하다는 뜻은 아닙니다. 급수 시간은 현장 방문과 면담으로 추정했습니다. 오래됐거나 문제가 있는 시설도 일부러 포함해 오늘날 북한 전체의 급수 상황을 알 수는 없습니다.',
    partial: '일부만 가동', hours: (n) => `하루 ${n}시간`,
    cost: '한 사람당 얼마가 들었나요?',
    costNote: '2016년 평가에서는 간접비를 포함해 37개 시설의 건설비를 추산했습니다. 1인당 유니세프 부담액은 22달러, 북한 정부 부담액은 16달러였습니다. 사업별 회계 자료로 확인할 수는 없었습니다.',
    local: '주민들이 수도관을 묻을 땅의 상당 부분을 직접 팠습니다. 금야에서는 비용을 아끼려고 관을 좁게 만들어 하루 종일 물을 공급할 수 없었습니다. 이 추정액이 지금 한 사람을 돕는 데 드는 비용은 아닙니다.',
    projectTitle: '승인 뒤에는 어떻게 됐을까요?',
    projectNote: '앞서 방문한 9곳의 후속 조사가 아니라 별도의 보고들입니다. 날짜는 보고 대상 기간이나 문서 날짜입니다. 여러 승인서에 같은 목표 인원이 나와도 실제 급수가 보고되기 전까지는 목표로만 표시합니다.',
    mapTitle: '식수 지원 사업', map: '지도에서 모두 보기',
    stage: { initiated: '사업 착수', delayed: '지연', approved: '반입 승인', suppliesDelivered: '자재 도착', accessReported: '급수 확인 보고' },
    reached: '명이 물을 공급받음 (유니세프 보고)', target: '명 목표, 실제 급수 미확인', about: (n) => `약 ${n}`,
    projects: {
      sunchon: '유니세프에 따르면 완공된 시설에서 학교 2곳과 의료 시설 2곳에 안전한 물을 공급했습니다.',
      tokchon: '유니세프는 유엔 제재 면제 승인에 9개월이 걸렸다고 보고했습니다. 관과 연결 부품이 도착해 공사를 시작할 수 있게 됐지만 급수가 시작됐다는 보고는 없습니다.',
      kwaksan: '유엔은 2월에 밸브, 5월에 펌프 반입을 승인했습니다. 두 목록의 목표 인원은 같습니다. 어느 쪽도 자재 도착이나 급수를 확인해 주지는 않습니다.',
      myonggan: '2018년 유니세프는 금속 부품의 제재 면제 승인이 늦어져 급수가 지연됐다고 밝혔습니다. 2019년에는 주민과 학교 6곳, 의료 시설 2곳에 수돗물이 공급됐다고 보고했습니다.',
    },
    barriers: '제재만 문제였을까요?',
    proposal: '아닙니다. 2024년 유엔 보고서에서 일부 구호 단체는 국경 통제로 제재의 직접적 영향이 작았다고 답했습니다. 두 단체는 국경 통제와 제재가 겹쳐 상황이 악화됐다고 봤습니다. 한 단체는 수도관 같은 물품의 반입을 한 번에 여러 해 동안 허용하자고 제안했습니다. 승인된 조치는 아니었습니다.',
    follow: '다음 보고서에서 확인할 내용',
    next: '유니세프 지역 보고서의 북한(DPR Korea) 항목에서 덕천(Tokchon)과 곽산(Kwaksan)을 찾아보세요. 급수가 시작됐다는 내용이 있으면 개인정보를 제외하고 공개 링크와 쪽수를 알려 주세요.',
    reports: '유니세프 보고서', send: '자료 제보', data: '북한의 식수 지원 사업',
  },
  ja: {
    title: '北朝鮮への給水支援は住民に届くのか？',
    intro: '届いた例があります。ユニセフによると、2025年に順川の給水事業で12,817人が水を使えるようになりました。では、工事が終わった後、蛇口から水が出るのは1日に何時間でしょうか。',
    chart: '1日に水が出た時間',
    chartIntro: '2016年、評価担当者はユニセフの支援で完成した9つの給水施設を訪れました。山からの高低差を利用して水を送るので、停電中でも家庭に水を届けられます。',
    scale: '1マスは給水1時間分。給水の時間帯ではありません。施設を選ぶと地図で市・郡を確認できます。',
    takeaway: '24時間水が出たのは2か所だけでした。同じ郡でも、Songjon Riでは24時間、通川の町では5時間でした。',
    limits: '住民は給水時に水をためていました。評価担当者は貯水分を含めると9か所中8か所で生活に必要な水を確保できたと判断しました。安全に飲めたという意味ではありません。時間は現地視察と聞き取りによる推定です。古い施設や問題のある施設も意図的に選んでおり、現在の全国の給水状況は分かりません。',
    partial: '一部のみ稼働', hours: (n) => `1日${n}時間`,
    cost: '1人当たりいくらかかったのか？',
    costNote: '2016年の評価では、37施設の建設費を間接費込みで推計しました。1人当たりの負担はユニセフが22米ドル、北朝鮮政府が16米ドルです。事業ごとの会計記録と照合することはできませんでした。',
    local: '配管用の溝の多くは住民が手で掘りました。金野では費用を抑えるため管を細くし、終日給水できなくなりました。この推計は、今1人を支援する費用ではありません。',
    projectTitle: '承認の後、どうなったのか？',
    projectNote: '先ほどの9施設の追跡調査ではなく、別の報告です。日付は報告対象期間または文書の日付です。複数の承認書に同じ人数が出ても、実際の給水が報告されるまでは目標として扱います。',
    mapTitle: '給水支援事業', map: '地図ですべて見る',
    stage: { initiated: '事業開始', delayed: '遅延', approved: '搬入承認', suppliesDelivered: '資材到着', accessReported: '給水の報告あり' },
    reached: '人に給水（ユニセフ報告）', target: '人が目標、実際の給水は未確認', about: (n) => `約${n}`,
    projects: {
      sunchon: 'ユニセフによると、完成した施設から学校2校と医療施設2か所に安全な水が供給されました。',
      tokchon: 'ユニセフによると、国連の制裁免除の承認に9か月かかりました。管と継ぎ手が届き着工できる段階になりましたが、給水開始の記載はありません。',
      kwaksan: '国連は2月にバルブ、5月にポンプの搬入を承認しました。両方の目標人数は同じです。どちらも資材の到着や給水の証明にはなりません。',
      myonggan: 'ユニセフは2018年、金属部品の制裁免除の承認が遅れ、給水が滞っていると説明しました。2019年には住民、学校6校、医療施設2か所に水道が通ったと報告しました。',
    },
    barriers: '障害は制裁だけだったのか？',
    proposal: 'いいえ。国連の2024年の報告書で、一部の支援団体は国境規制の下では制裁の直接的な影響は小さいと答えました。2団体は両方が重なり状況が悪化したと述べました。ある団体は水道管などの搬入を一度に数年分認めるよう提案しました。承認ではなく提案です。',
    follow: '次の報告で確認すること',
    next: 'ユニセフ地域報告の北朝鮮（DPR Korea）の項で徳川（Tokchon）と郭山（Kwaksan）を探してみてください。給水開始の記載があれば、個人情報を含めず公開リンクとページ番号をお知らせください。',
    reports: 'ユニセフの報告書', send: '出典を知らせる', data: '北朝鮮の給水支援事業',
  },
  zh: {
    title: '对朝鲜的供水援助到了居民家中吗？',
    intro: '有。联合国儿童基金会报告称，2025年顺川的供水项目让12,817人用上了水。不过，工程完工后，水龙头一天能出几个小时的水？',
    chart: '每天有自来水的时长',
    chartIntro: '2016年，评估人员走访了联合国儿童基金会援建的9个已完工的供水系统。水靠重力从山上流下来，即使停电也能送到家里。',
    scale: '一格代表一小时的供水时长，不代表具体时段。选择一个供水系统，即可在地图上查看所在市郡。',
    takeaway: '只有两处能全天供水。同一个郡里，Songjon Ri每天供水24小时，通川镇却只有5小时。',
    limits: '居民会在供水时储水。评估人员认为，算上储水，9处中有8处能满足基本生活用水需求。这不代表水能安全饮用。供水时长根据实地走访和访谈估算。样本特意纳入了一些老旧或存在问题的设施，不能代表今天朝鲜全国的供水状况。',
    partial: '部分运行', hours: (n) => `每天${n}小时`,
    cost: '人均花了多少钱？',
    costNote: '2016年的评估估算了37个系统的建设费用，包括间接成本。联合国儿童基金会人均承担22美元，朝鲜政府承担16美元。评估人员无法用项目账目核实这些估算。',
    local: '铺设管道的沟槽大多由居民手工挖掘。金野为了省钱用了较细的水管，结果无法全天供水。这个估算不代表今天帮助一个人要花多少钱。',
    projectTitle: '获批后发生了什么？',
    projectNote: '这些是另外的报告，并非对前述9处设施的跟踪调查。日期是报告所涉时期或文件日期。同一目标人数可能出现在多封批准函中。在有实际供水报告前，我们只把它作为目标。',
    mapTitle: '供水援助项目', map: '在地图上查看全部',
    stage: { initiated: '项目启动', delayed: '延误', approved: '进口获批', suppliesDelivered: '物资运抵', accessReported: '据报已供水' },
    reached: '人已用上水（据联合国儿童基金会报告）', target: '人为目标，实际供水人数未确认', about: (n) => `约${n}`,
    projects: {
      sunchon: '联合国儿童基金会报告称，该系统完工后向两所学校和两家医疗机构供应了安全用水。',
      tokchon: '联合国儿童基金会报告称，等待联合国制裁豁免审批耗时9个月。水管和配件已运抵，工程可以开工。报告没有说已经供水。',
      kwaksan: '联合国在2月批准进口阀门，5月批准进口水泵。两份清单的目标人数相同，都不能证明物资已经运抵或已经供水。',
      myonggan: '联合国儿童基金会2018年表示，金属零件的制裁豁免迟迟未获批准，影响了供水。2019年，该机构报告称居民、6所学校和两家医疗机构用上了自来水。',
    },
    barriers: '制裁是唯一的障碍吗？',
    proposal: '不是。在联合国2024年的报告中，一些援助机构说，在边境管控之下，制裁的直接影响很小。两家机构认为两者叠加使情况恶化。一家机构建议对水管等物资给予多年进口豁免。这只是建议，不是批准。',
    follow: '如何核查下一份报告',
    next: '在联合国儿童基金会区域报告的朝鲜（DPR Korea）部分查找德川（Tokchon）和郭山（Kwaksan）。如果报告提到已经供水，请告诉我们公开链接和页码，不要附上个人信息。',
    reports: '联合国儿童基金会报告', send: '提供来源', data: '朝鲜的供水援助项目',
  },
};

export function waterResult(project: WaterProject, lang: Lang) {
  const t = WATER_TEXT[lang];
  const last = project.evidence.at(-1)!;
  if ('peopleReached' in last) {
    const n = formatCount(last.peopleReached, lang);
    return { number: last.approximate ? t.about(n) : n, label: t.reached };
  }
  if ('targetPeople' in last) return { number: formatCount(last.targetPeople, lang), label: t.target };
  return { number: '', label: t.stage[last.stage] };
}
