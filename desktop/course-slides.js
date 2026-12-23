// Page numbers are one-based PDF page ordinals in the classroom editions.
export const chapters = {
  2:{title:'生命的化学基础',pages:102,edition:'v2'},
  3:{title:'细胞的结构与功能',pages:111},
  4:{title:'细胞的分裂与繁殖',pages:63},
  5:{title:'能量与代谢',pages:68},
  6:{title:'遗传与基因',pages:135,edition:'v2'},
  11:{title:'动物的结构与功能',pages:161}
};

// Hand-checked anchors for image-only as well as text-based slides.
const topics = [
  [11,6,'动物受精',/动物的?受精|受精过程/,'精卵融合使双方的遗传物质汇集，并激活卵细胞，启动胚胎发育。'],
  [11,26,'卵裂',/卵裂/,'卵裂时细胞不断分裂，胚胎总体积变化很小，每个子细胞分到的细胞质逐渐减少。'],
  [11,31,'三个胚层',/胚层|原肠作用/,'外胚层形成表皮和神经系统，中胚层形成肌肉和骨骼等结构，内胚层形成消化道上皮等结构。'],
  [11,57,'反射弧',/反射弧|膝跳反射/,'反射弧依次经过感受器、传入神经、神经中枢、传出神经和效应器。叩击髌腱使股四头肌受到牵拉，肌梭感受到伸长。传入信号进入脊髓，兴奋支配股四头肌的运动神经元，肌肉收缩，小腿伸出。'],
  [11,68,'神经元的基本结构',/树突|神经元.{0,5}结构/,'在典型神经元中，树突接收信号，胞体整合输入，轴突把信号传向末梢。'],
  [11,72,'突触传递的两种方式',/化学突触|电突触|突触.{0,6}传递/,'电突触通过缝隙连接传递电流。化学突触依靠钙离子内流触发递质释放，递质与突触后受体结合。'],
  [11,87,'动作电位的跳跃式传导',/郎飞结|跳跃式传导|髓鞘/,'髓鞘减少电流泄漏。局部电流传到下一个郎飞结，使该处的膜达到阈值并产生新的动作电位。'],
  [11,99,'前庭系统',/前庭系统|半规管|耳石器官/,'半规管感受头部旋转，耳石器官感受线性加速度和头部相对重力方向的倾斜。'],
  [11,111,'两种条件反射',/经典条件反射|操作性条件反射/,'经典条件反射把两种刺激关联起来，操作性条件反射中行为的后果影响该行为再次出现的可能性。'],
  [11,141,'领域行为',/领域行为/,'动物可以用标记或展示等行为维护领域，影响同类个体对空间和资源的利用。'],
  [11,151,'链状神经系统',/链状神经系统/,'神经元胞体在神经节中集中，神经束将多个神经节连接起来。'],
  [2,16,'水的生理作用',/渗透压|膨压|水的生理作用/,'水的跨膜移动影响细胞体积和膨压。'],
  [2,22,'水的 pH 与缓冲液',/缓冲液|缓冲溶液/,'缓冲体系能减小少量酸或碱引起的 pH 变化。'],
  [2,62,'磷脂',/磷脂双层|磷脂分子|磷脂/,'磷脂有亲水头部和疏水尾部，在水中能够排列成双分子层。'],
  [2,79,'蛋白质的多维结构',/蛋白质的.{0,3}结构|蛋白质折叠/,'氨基酸序列与多肽链的空间折叠共同决定蛋白质的结构和功能。'],
  [2,85,'核苷酸',/核苷酸/,'核苷酸由含氮碱基、五碳糖和磷酸组成，是核酸的基本单位。'],
  [3,23,'膜蛋白的流动性',/膜蛋白.{0,5}流动|膜流动性|膜的流动性|细胞融合实验/,'人鼠细胞融合后，两种标记的膜蛋白逐渐混合，说明部分膜蛋白可以在膜平面内移动。'],
  [3,32,'蛋白质分选信号',/蛋白质分选|分选信号/,'蛋白质上的分选信号帮助细胞将它送往相应的位置。'],
  [3,65,'主动运输',/主动运输|电化学梯度/,'把溶质逆电化学梯度转运需要输入能量。'],
  [3,66,'钠钾泵——ATP 驱动泵',/钠钾泵|钠钾交换泵|钠钾atp酶/,'钠钾泵把钠离子泵出细胞、把钾离子泵入细胞，两者都逆着各自的电化学梯度。每个循环水解一个 ATP，驱动泵改变构象，运出三个钠离子、运入两个钾离子。'],
  [3,98,'线粒体',/线粒体结构|线粒体的结构/,'线粒体内膜向内折叠形成嵴，为能量转换提供膜表面。'],
  [4,13,'细胞周期检查点',/细胞周期检查点|周期检查点/,'检查点协调细胞周期各阶段，复制未完成或染色体排列异常时，细胞可推迟进入下一阶段。'],
  [4,18,'有丝分裂后期',/有丝分裂.{0,3}后期|姐妹染色单体.{0,3}分开/,'有丝分裂后期，姐妹染色单体分开并移向相反的两极。'],
  [4,27,'减数第一次分裂',/减数第一次分裂|减数分裂.{0,2}一/,'减数第一次分裂分开同源染色体，姐妹染色单体仍然连在一起。'],
  [4,57,'干细胞',/干细胞/,'干细胞能够自我更新，也能够分化成其他类型的细胞。'],
  [5,16,'ATP 的水解',/atp.{0,2}水解|水解atp/,'ATP 水解为 ADP 和无机磷酸，能与需要能量的细胞过程偶联。'],
  [5,30,'酶与活化能',/活化能/,'酶能降低反应的活化能，从而加快反应。'],
  [5,43,'葡萄糖酵解',/糖酵解/,'糖酵解把一分子葡萄糖转变为两分子丙酮酸，并产生 ATP 和 NADH。'],
  [5,64,'ATP 合成酶',/atp合成酶|质子梯度/,'质子沿电化学梯度流经 ATP 合成酶，驱动 ADP 和无机磷酸合成 ATP。'],
  [6,9,'分离定律',/分离定律/,'一对等位基因在配子形成过程中分离，每个配子获得其中一个。'],
  [6,30,'交叉互换',/交叉互换/,'交叉互换发生在减数第一次分裂前期同源染色体的非姐妹染色单体之间。'],
  [6,43,'摩尔根的果蝇实验',/摩尔根|果蝇.{0,6}白眼|果蝇.{0,6}伴性遗传/,'摩尔根用果蝇的眼色追踪遗传，发现白眼性状的传递与性别有关。'],
  [6,60,'DNA 半保留复制实验',/半保留复制/,'每个子代 DNA 双链保留一条亲代链，并含有一条新合成的链。'],
  [6,65,'DNA 非对称性复制',/冈崎片段|滞后链|前导链/,'DNA 的两条模板反向平行。前导链连续合成，滞后链分段合成冈崎片段，再由连接酶接合。'],
  [6,98,'蛋白质的合成',/蛋白质.{0,3}合成|翻译.{0,4}阶段/,'蛋白质翻译分为起始、延伸和终止三个阶段，核糖体依照 mRNA 密码子排列氨基酸。']
].map(([chapter,page,title,pattern,summary])=>({chapter,page,title,pattern,summary}));

const numerals=['零','一','二','三','四','五','六','七','八','九','十','十一'];
export const chapterLabel=n=>'第'+numerals[n]+'章';
export const slideRoute=({chapter,page})=>'slides/'+chapter+'/'+page;
export function slideAt(chapter,page){
  const book=chapters[chapter];
  if(!book || !Number.isInteger(page) || page<1 || page>book.pages)return null;
  return topics.find(t=>t.chapter===chapter && t.page===page) || {chapter,page,title:book.title};
}
export function slideFromRoute(route){
  const m=/^slides\/([1-9]\d*)\/([1-9]\d{0,2})$/.exec(route);
  return m && slideAt(Number(m[1]),Number(m[2]));
}
export const sourceLabel=({chapter,page})=>chapterLabel(chapter)+'《'+chapters[chapter].title+'》'+(chapter===6?'（v2）':'')+'第 '+page+' 页';

export function spokenSlideText(raw,view,hasCitation){
  const q=raw.toLowerCase().replace(/[\s，。？！,.!?]/g,'');
  if(hasCitation && /^打开[哪那]一[眼点]$/.test(q))return '打开那一页';
  if(view==='transport' && /^[那纳钠][甲钾假驾架][泵崩蹦笨苯](?:为什么|为何|为啥)需要(?:atp|adb|哎[比逼]{1,2})$/.test(q))return '钠钾泵为什么需要 ATP';
  return raw;
}
export function slideIntent(raw,view){
  const q=raw.toLowerCase().replace(/[\s，。？！,.!?]/g,'');
  const requested=/^(?:请|帮我)?(?:打开|翻到|跳到|看看)?(?:课堂课件|课件)?第(十一|11|[二三四五六2-6])章(?:的)?(?:第([零〇一二三四五六七八九十百\d]+)页|课件)?$/.exec(q);
  if(requested){
    const chapter=Number(requested[1]) || numerals.indexOf(requested[1]);
    const digits='零一二三四五六七八九';
    const token=(requested[2] || '1').replaceAll('〇','零');
    const cn=/^(?:([一二])百零?)?(?:([一二三四五六七八九]?)十)?([零一二三四五六七八九])?$/.exec(token);
    const page=/^\d+$/.test(token)?Number(token):cn?
      (cn[1]?digits.indexOf(cn[1])*100:0)+(cn[2]!==undefined?(digits.indexOf(cn[2]) || 1)*10:0)+(cn[3]?digits.indexOf(cn[3]):0):0;
    const target=slideAt(chapter,page);
    return target?{kind:'specified',source:target}:{kind:'range',chapter};
  }
  if(/^(?:请|帮我|给我)?(?:打开|翻到|跳到|看看)(?:刚才(?:提到|说)的)?(?:那|这)(?:一)?页(?:课件|幻灯片)?(?:吧)?$/.test(q))return {kind:'open'};
  if(/^(?:请|帮我)?(?:打开|看看|进入)(?:课堂|上课)?课件$/.test(q))return {kind:'library'};
  if(!/为什么|为何|为啥|怎么|如何|什么|多少|哪里|哪一?页|哪章|讲讲|解释|介绍|说说|需要|吗/.test(q))return null;
  const pump=/钠钾泵|钠钾交换泵|钠钾atp酶/.test(q) || (view==='transport' && /^(?:它|这个泵|泵|为什|为何|为啥)/.test(q));
  if(pump && /atp|能量|供能|耗能/.test(q))return {kind:'pump',source:slideAt(3,66)};
  const source=topics.find(t=>t.pattern.test(q));
  return source ? {kind:'topic',source} : null;
}
