import {unitFor} from './classroom-units.js';
import {sourceText} from './classroom-text.js';
import {slideAt} from './course-slides.js';

// Bridges between the lecture material and what a student can see or change in the Atlas.
export const observations={
  frap:['为什么这次曲线最后停得更低，是恢复变慢了吗？','第三章第 23 页的人鼠细胞融合实验中，两种标记逐渐混合，说明膜蛋白能在膜上侧向移动。FRAP 里，周围未漂白的标记分子移入漂白区，荧光就会回升。'],
  transport:['钠钾泵为什么需要 ATP？','细胞外的钠离子较多，细胞内的钾离子较多。钠钾泵消耗 ATP 改变构象，每轮向外运三个钠离子、向内运两个钾离子，维持这种分布。'],
  diffusion:['刚才净扩散的方向为什么反过来了？','第三章的被动运输示意图用箭头表示净移动。这里观察中性溶质，先找粒子更密的一侧，再看净通量箭头指向哪边。'],
  osmosis:['刚才水流的方向为什么反过来了，细胞怎么又缩小了？','第二章第 16 页讲到水有助于维持细胞形态。看膜两侧的净水流箭头，再比较平衡轮廓和初始虚线，就能把吸水、失水和体积读数联系起来。'],
  mitosis:['现在是哪一期，你是怎么看出来的？','中期的染色体排列在赤道板附近，姐妹染色单体仍相连。进入后期后，两条姐妹染色单体分离，分别移向纺锤体两极。'],
  microscopy:['刚才视野发生了什么变化，为什么看到的细胞变少了？','第三章讲到植物细胞具有细胞壁。沿着洋葱表皮相邻的细胞壁看，每个长格子就是一个细胞。换物镜时盯住视野中心的同一个格子，比较它和圆形视野的大小。'],
  'fret-lab':['刚才距离只增加了一点，为什么能量转移效率降了这么多？','第二章第 79 页讲到，多肽链进一步折叠形成整体构象。设想在链上两处各放一个标记：它们沿链的位置固定，空间距离却可以随折叠改变。金色条表示供体激发能转移给受体的比例。'],
  'models/mito-chloro':['线粒体内膜为什么折叠成嵴？','嵴增大内膜面积，为呼吸链和 ATP 合酶提供更多位置。呼吸链将质子从基质泵入膜间隙；质子再经 ATP 合酶回到基质，驱动 ATP 合成。实际合成速率还取决于底物、氧和 ADP 的供应。'],
  'models/membrane-mosaic':['膜蛋白怎样在膜上移动？','脂双层允许部分膜蛋白侧向移动。人鼠细胞融合后，两种颜色标记的膜蛋白逐渐混合，这为膜的流动性提供了证据。'],
  'models/ribosome':['核糖体怎么把密码子读成一串氨基酸？','核糖体沿 mRNA 逐个读取密码子。匹配的 tRNA 携带氨基酸进入，核糖体催化肽键形成并向前移一个密码子，多肽链随之延长。'],
  'models/endomembrane':['分泌蛋白怎样从内质网到达细胞外？','粗面内质网上的核糖体合成分泌蛋白。蛋白进入内质网腔，再经囊泡运往高尔基体加工、分选，最后由分泌囊泡与细胞膜融合释放。'],
  'models/prokaryote-eukaryote':['模型里两种细胞的 DNA 分别在哪里？','原核细胞的染色体位于拟核区，与细胞质之间没有核膜。真核细胞的大部分 DNA 位于有双层核膜包围的细胞核中。']
};
observations['frap-guide']=['漂白区为什么会重新变亮？',observations.frap[1]];
observations['models/frap']=observations['frap-guide'];
observations['models/fret']=observations['fret-lab'];
observations['models/transport']=observations.transport;

export function frapCurveText(c) {
  const half=c.halfTime==null?'无定义':c.halfTime+' 个相对时间单位';
  return `「${c.name}」可移动比例 ${c.mobileFraction}%，交换速度 ${c.exchangeRate}%，长期平台 ${c.plateau}，观察末端 ${c.end}，半恢复时间${c.halfTime==null?'':'为 '}${half}`;
}

export function frapComparisonAnswer(question,current,previous,mode='intensity') {
  const q=question.replace(/[\s，,？！?!。]/g,'');
  if (!/平台|停得|停在|半恢复|恢复半时|恢复.{0,4}[快慢]|曲线.{0,8}[高低]|最后.{0,6}[高低]|半程|重[合叠]|自身恢复百分比/.test(q)) return '';
  if (!previous) return `当前${frapCurveText(current)}。选另一条曲线，或调整可移动比例再运行一次，就能比较两次恢复。`;
  const readings=`上一次${frapCurveText(previous)}。这一次${frapCurveText(current)}。`;
  const lesson='周围未漂白的标记分子沿膜移入漂白区，使荧光回升。';
  const mobile=current.mobileFraction-previous.mobileFraction;
  const amplitude=mobile===0?'两次可移动比例相同，长期平台也相同。':
    (mobile<0?'能参与交换的标记分子比例降低，能恢复的荧光量变少，所以平台降低':'能参与交换的标记分子比例提高，能恢复的荧光量变多，所以平台升高')+
    `，从 ${previous.plateau} 变到 ${current.plateau}。`;
  if (previous.halfTime==null || current.halfTime==null) return readings+'\n\n'+lesson+amplitude+
    '可移动比例为零的曲线停在漂白后的起点，没有可恢复的幅度，所以无法用半恢复时间比较快慢。';
  const recovery=c=>c.plateau-c.samples[0].intensity;
  const halfway=c=>c.plateau-recovery(c)/2;
  const pace=current.halfTime===previous.halfTime?'两条曲线到达各自半程所用的时间相同，恢复没有变慢。':
    (current.halfTime>previous.halfTime?'这一次到达自身半程需要更久，恢复确实变慢了。':'这一次更早到达自身半程，恢复变快了。');
  if(mode==='recovery'){
    const shape=current.exchangeRate===previous.exchangeRate?'两次交换速度相同，每个时刻走完的比例都相同，所以两条曲线重合。':
      '交换速度不同，两条曲线在不同时间穿过 50% 水平线。';
    return readings+'\n\n现在的纵轴是各自已恢复的百分比。每条曲线都把漂白后的起点定为 0%，把自己的长期平台定为 100%。'+shape+
      `上次恢复幅度是 ${recovery(previous)}，这次是 ${recovery(current)}。切回「荧光强度」就能看到实际恢复量。`;
  }
  const height=mobile===0 && current.end!==previous.end?'观察在 t = 30 截止，此时高度不同，两条曲线仍会趋向同一平台。':
    mobile!==0?`两条曲线从漂白后的 ${current.samples[0].intensity} 起步，可恢复的幅度分别为 ${recovery(previous)} 和 ${recovery(current)}。`:'';
  return readings+'\n\n'+lesson+amplitude+height+`看图上的圆点：上一条在强度 ${halfway(previous)} 处走完自身恢复幅度的一半，这一条在 ${halfway(current)} 处达到半程。`+pace;
}

// Index editorial explanations and individual PDF text pages. Diagram-only pages use their edited unit.
const stopWords=new Set('为什么 怎么 为什么会 什么 怎样 如何 哪些 有没有 那么 这些 这个 这里 一下 可以 解释 介绍 讲讲 课件 当前 实验 模型 结果 是否 发生 如果 需要 继续 刚才 多少 它们 我们 一个 时候 意思 原因 哪一 对应 例子 举例 比方 详细 具体 通俗 换个 换一种 说法 比喻 举个 情况 问题'.split(' '));
const segmenter=new Intl.Segmenter('zh',{granularity:'word'});
function terms(text){
  const compounds=/交换速度|恢复速度|恢复平台|长期平台|可移动比例|钠钾泵|冈崎片段|肌梭/g;
  const normalized=text.toLowerCase();
  const words=Array.from(segmenter.segment(normalized.replace(compounds,' ')),s=>s.segment)
    .filter(s=>s.length>=2 && /[\p{L}]/u.test(s) && !stopWords.has(s));
  return [...new Set([...normalized.matchAll(compounds)].map(m=>m[0]).concat(words))];
}
let index;
function knowledgeIndex(){
  if(index)return index;
  const docs=[],frequency=new Map();
  for(const [chapter,pages] of Object.entries(sourceText)){
    pages.forEach((text,i)=>{
      const page=i+1,unit=unitFor(chapter,page),start=unit[0]===page;
      const anchor=slideAt(Number(chapter),page);
      if(!text&&!start&&!anchor.summary)return;
      const heading=(start?unit[1]:'')+' '+(anchor.summary?anchor.title:'');
      const body=[start?unit[2]+' '+unit[3]:'',anchor.summary,text].filter(Boolean).join(' ');
      const words=new Set(terms(heading+' '+body));
      for(const word of words)frequency.set(word,(frequency.get(word)||0)+1);
      docs.push({chapter:Number(chapter),page,heading,words});
    });
  }
  return index={docs,frequency};
}
export function findKnowledge(question){
  const {docs,frequency}=knowledgeIndex(),query=terms(question);
  return docs.map(doc=>{
    let score=0;
    for(const word of query){
      if(!doc.words.has(word))continue;
      const weight=Math.log((docs.length+1)/(1+frequency.get(word)));
      score+=weight*(doc.heading.includes(word)?2.5:1);
    }
    return {doc,score};
  }).filter(hit=>hit.score>=4.3).sort((a,b)=>b.score-a.score).slice(0,3).map(({doc})=>slideAt(doc.chapter,doc.page));
}
export function teachingText(slide){
  const [start,title,lead]=unitFor(slide.chapter,slide.page);
  const lines=[title,lead,slide.summary];
  if(start!==1 || slide.page!==1)lines.push(sourceText[slide.chapter][slide.page-1]?.slice(0,580));
  return [...new Set(lines.filter(Boolean))].join('\n');
}

