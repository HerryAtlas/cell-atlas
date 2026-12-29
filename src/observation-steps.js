// The lesson and the independent viewer share the questions. Only the
// independent viewer has the eight-second instrument clips and a seek bar.
import {fractionGroups,teachingProcesses} from './specimen-stages.js';

const sequences = {
  'prokaryote-eukaryote': [
    ['辨外形','先辨认杆状细菌和动物细胞。沿细菌的剖面，从细胞壁往里找细胞膜。'],
    ['找 DNA','在细菌内找到金色的拟核 DNA，沿着弯曲的细丝看。它外围有一圈核膜吗？'],
    ['看内部','看动物细胞剖面，找出紫色细胞核和橙色线粒体。哪一层膜包围着核内的遗传物质？'],
    ['作判断','用有无核膜包围的细胞核解释两种细胞的差别。'],
  ],
  'membrane-mosaic': [
    ['辨两侧','以糖链所在的一面为细胞外侧，找出两排亲水头部。'],
    ['看尾链','看两排蓝色头部之间的尾链。上、下两层的尾链分别伸向哪一侧？'],
    ['找通道','先看紫色通道的剖面，再转到俯视，找出亚基围成的孔口。'],
    ['看镶嵌','找到尾链间的金色胆固醇，再沿糖链找到它连接的膜脂或蛋白质。'],
  ],
  transport: [
    ['认膜两侧','先辨认磷脂双层，找到横跨膜的两种蛋白质。'],
    ['追踪离子','沿通道的开口追踪粒子，观察它们从膜的一侧到达另一侧。'],
    ['观察泵','找出橙色钠钾泵下方的两个结构域，播放时看它们怎样摆动。'],
    ['对比机制','通道允许离子顺电化学梯度通过。钠钾泵如何借助 ATP 维持离子梯度？'],
  ],
  endomembrane: [
    ['找起点','从青绿色的膜片和管网认出内质网，在边缘找到小囊泡。'],
    ['追踪囊泡','盯住一个小囊泡，对照相邻膜片，观察它移动的方向。'],
    ['认分选站','找到成叠的高尔基体膜囊，比较它和内质网的形状。'],
    ['想去向','找到溶酶体。以送往这里的水解酶为例，回顾它经过哪些结构。'],
  ],
  'mito-chloro': [
    ['分清两者','分别找出线粒体和叶绿体，辨认包在外面的双层膜。'],
    ['看嵴','转到线粒体剖面，沿内膜追踪向内折叠的嵴。'],
    ['看基粒','在叶绿体内找到扁平的类囊体，观察它们怎样叠成基粒。'],
    ['连到功能','比较折叠与堆叠的膜面，思考这些结构怎样增加能量转换所用的膜面积。'],
  ],
  cytoskeleton: teachingProcesses.cytoskeleton.stages.map(stage=>[stage.label,stage.rows[0][1]]),
  nucleus: [
    ['认边界','转到细胞核剖面，沿外缘看核被膜的内外两层。'],
    ['找核孔','在核被膜上找到环状的核孔复合体，看它如何贯通双膜。'],
    ['跟踪运输','从侧面看放大的核孔，播放时追踪青色和橙色标记，区分进出核孔的方向。'],
    ['看核内','在核内找到染色质与核仁，比较二者的形状及分布。'],
  ],
  ribosome: [
    ['找入口','沿 mRNA 找到它穿过核糖体的位置。'],
    ['分亚基','转到侧面，辨认大、小亚基和两者之间的空隙。'],
    ['辨 tRNA','看蓝色和粉色 tRNA 的两端。一端靠近 mRNA，另一端伸向大亚基。'],
    ['找出口','追踪从大亚基伸出的肽链，区分信息模板与合成产物。'],
  ],
  'light-microscopy': [
    ['定位光路','从底部光源向上，依次找出载物台、物镜和目镜。'],
    ['辨认物镜','看物镜转盘下方，找出对准样品的那支物镜。'],
    ['观察间距','从侧面比较物镜前端与载物台的间距。调焦改变的是这个距离。'],
    ['核对光轴','沿照明方向回看，确认光线经过样品后进入哪支物镜。这里展示光路，实际视野可在实验台比较。'],
  ],
  'electron-microscopy': [
    ['找电子源','从镜筒上端找到电子枪，确定电子束的出发点。'],
    ['沿束追踪','向下追踪束流，找到它穿过的光阑小孔。'],
    ['看透镜','找到环绕束流的电磁透镜，观察束流在轴线附近的路径。'],
    ['复述光路','沿镜筒复述电子源、光阑和透镜各自的作用。这里展示电子光路，未显示样品成像结果。'],
  ],
  centrifugation: teachingProcesses.centrifugation.stages.map((stage,i)=>[
    stage.label+' · '+stage.title,
    '管底富集'+fractionGroups[i].name+'。'+(i<3?'沉淀留在原管，只看上清液转入下一管。':'最终上清液中还有'+fractionGroups[4].name+'。'),
  ]),
  'cell-culture': [
    ['辨认容器','找到透明瓶身和滤膜盖，区分瓶内液面与液面上方的空间。'],
    ['定位细胞','从瓶身侧面找到粉红色液面，再沿瓶底找一层扁平的细胞。'],
    ['换角度','俯看瓶底，借紫色细胞核找到每个细胞，比较相邻细胞的轮廓与空隙。'],
    ['核对观察','对照侧面和上方的视图，说明哪些结构贴着瓶底。这里展示空间分布，无法据此判断生长速度。'],
  ],
  frap: [
    ['记录基线','找到标记的圆形区域，比较区域内外的亮度，记住曲线的起始高度。'],
    ['局部漂白','看光脉冲照射的区域。区域内信号骤降，曲线落到低点。'],
    ['观察交换','追踪从周围进入漂白区的亮点。未漂白的分子移入，区域荧光随之回升。'],
    ['判断恢复','比较曲线后段与漂白前的高度。恢复平台反映能恢复多少，半恢复时间反映恢复多快。'],
  ],
  fret: [
    ['辨认信号','找到供体和受体，记住两者间距以及蓝、橙两根信号柱的相对高度。'],
    ['距离拉大','看两者分开时的信号柱。供体信号变强，受体信号变弱。'],
    ['回到基准','看两根柱子重新等高时的间距，与初始画面对照。'],
    ['距离缩短','两者靠近时，橙色信号柱升高。对比最远时的画面，再看它们回到起始位置。'],
  ],
};

// Interval starts and representative stills are in clip seconds, not measurements.
const timings = {
  'light-microscopy': [[0,0],[1,2.5],[4,6],[7,7.85]],
  'electron-microscopy': [[0,0],[.5,2.6],[3.5,4.6],[5,6.7]],
  cytoskeleton: [[0,4],[7,8],[9,11],[14,15]],
  centrifugation: [[0,5],[6,11],[12,17],[18,23]],
  frap: [[0,1],[2,2.12],[2.25,3.15],[5,7.85]],
  fret: [[0,0],[1,2],[3.5,4],[5,6]],
};

export function observationSteps(id) {
  const frames=timings[id];
  const rows=sequences[id];
  if(!Array.isArray(rows)) return null;
  return {
    title:['light-microscopy','electron-microscopy','centrifugation','cell-culture','frap','fret'].includes(id) ? '实验流程' : '观察流程',
    rows,
    frames,
  };
}

// A timed row is a seek target. Without a timeline (e.g. the classroom
// overview), the same questions are a plain, non-interactive reading list.
export function mountObservation(host,id,seek,caption,focus) {
  host.replaceChildren();
  if(caption) caption.hidden=true;
  const data=observationSteps(id);
  if (!data) return;
  const {title,rows,frames}=data;
  const timed=!!(frames && seek);
  const interactive=timed || !!focus;
  const details=document.createElement('details');
  details.className='model-procedure';
  details.open=!!seek && !teachingProcesses[id] && (timed || id==='cell-culture');
  const summary=document.createElement('summary');
  summary.textContent=title;
  const badge=document.createElement('small');
  badge.textContent='4 步';
  summary.append(badge);
  details.append(summary);
  if(interactive){
    const help=document.createElement('div');
    help.className='procedure-hint';
    help.textContent=timed ? '点步骤暂停到对应画面，点「继续」接着看。' : '点步骤切换视角，可拖动旋转。点左上角返回原视角。';
    details.append(help);
  }
  const list=document.createElement('ol');
  function select(index) {
    if(timed) seek(frames[index][1]);
    else focus(index);
  }
  const items=rows.map(([label,body],i)=>{
    const li=document.createElement('li');
    const line=document.createElement(interactive?'button':'div');
    const name=document.createElement('b');
    const text=document.createElement('span');
    name.textContent=label;
    text.textContent=body;
    line.append(name,text);
    if(interactive) {
      line.type='button';
      line.addEventListener('click',()=>select(i));
    }
    li.append(line);
    list.append(li);
    return line;
  });
  details.append(list);
  host.append(details);
  let last=-1;
  function highlight(t,step=-1) {
    if(!interactive) return;
    const index=timed ? frames.findLastIndex(([start])=>start<=t) : step;
    if(last===index) return;
    if(last>=0) items[last].removeAttribute('aria-current');
    if(index>=0) items[index].setAttribute('aria-current','step');
    if(caption) {
      caption.hidden=index<0;
      if(index>=0) {
        const heading=document.createElement('b');
        heading.textContent=(index+1)+' / 4　'+rows[index][0];
        caption.replaceChildren(heading,rows[index][1]);
      }
    }
    badge.textContent=index<0?'4 步':(index+1)+' / 4';
    last=index;
  }
  return {highlight,
    openStep(index) {
      if(!interactive || !Number.isInteger(index) || !items[index]) return;
      details.open=true;
      select(index);
    },
    active:()=>last,
  };
}
