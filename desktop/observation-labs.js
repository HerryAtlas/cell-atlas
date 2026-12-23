// The canvas and the tutor both use the same two controls and specimen model.
export const phases = ['前期', '中期', '后期', '末期', '胞质分裂完成'];

// Visible landmarks in divisionView, in the same orientation as the canvas.
const chromosomeClues = [
  n => `${n} 条 X 形染色体散在细胞中央，还没排成一列`,
  n => `${n} 条 X 形染色体在细胞正中排成一列，左右两极的纺锤丝连到它们中央`,
  n => `中央已经空出来了，两组染色体朝左右两极分开，每组 ${n} 条，尖端朝向各自的一极`,
  n => `左右两组染色体外各出现一圈核膜，每个新核里有 ${n} 条，两个核仍在同一个细胞轮廓里`,
  n => `左右已经有两个独立的细胞轮廓，每个子细胞内各有一个核、${n} 条染色体`
];
const phaseReasons = [
  '染色体已经凝缩到可以逐条辨认，但着丝粒的位置还没有对齐。',
  '这一列就是赤道板所在的位置。每个 X 的两条姐妹染色单体仍连在一起，合计为一条染色体。',
  '原先相连的姐妹染色单体已经分离，各自成为一条子染色体。',
  '染色体已到两极，新的细胞核正在形成，胞质还没有完全分开。',
  '细胞质已经分开，两个子细胞各得到一套与亲代数目相同的染色体。'
];
export function mitosisFrameText(frame) {
  return phases[frame.x] + '，' + chromosomeClues[frame.x](frame.extra);
}
export function mitosisAnswer(question, current, previous) {
  const q = question.replace(/[\s，,。？！?!]/g,'').replace(/^(?:请问|请|你看|帮我看看)/,'');
  const compare = /(?:刚才|刚刚|上一[幅张帧期]|之前|前后|两[幅张次帧]).*(?:变|不同|区别|发生|对比)|^(?:发生了什么|变了什么|有什么变化|哪里变了)[呢吗呀啊]?$/.test(q);
  const identify = /^(?:(?:现在|目前|当前|这个|这一|画面上|图里|图中|图上|这张图|这幅图|细胞|画面|显示的|处于|是|在|属于|有丝分裂的|的))*(?:哪[个一]?期|什么期|哪个阶段|什么阶段|哪一阶段)(?:[呢吗呀啊]|你?是?怎么(?:看|认|判断|辨认)出来的?)?$/.test(q)
    || /^(?:你是|你|是)?怎么(?:看|认|判断|辨认)出来的?[呢吗呀啊]?$/.test(q);
  if (!compare && !identify) return '';
  const {x,extra} = current;
  const now = chromosomeClues[x](extra);
  if (!compare) return `现在是${phases[x]}。看图里，${now}。${phaseReasons[x]}`;
  if (!previous) return `现在是${phases[x]}，${now}。这是你在这个实验里看到的第一幅图。点“下一期”后，就能比较前后两幅了。`;
  if (x === previous.x) return `两幅都是${phases[x]}。你把亲代染色体数从 ${previous.extra} 条调成了 ${extra} 条，分裂阶段没有改变。现在，${now}。`;
  let answer = `刚才是${mitosisFrameText(previous)}。现在${x < previous.x ? '回看' : '看到'}的是${mitosisFrameText(current)}。${phaseReasons[x]}`;
  if (previous.extra !== extra) answer += `两幅图的亲代数也从 ${previous.extra} 条调成了 ${extra} 条，比较分裂过程时可以把这个参数固定。`;
  else if (previous.x === 1 && x === 2) answer += `所以，同一个细胞里按着丝粒计数，从 ${extra} 条变成了 ${extra * 2} 条；这一步没有再次复制 DNA。`;
  return answer;
}
export const objectives = [4, 10, 40];
const focus = z => z === 0 ? '已合焦' : '离焦 ' + Math.abs(z) + ' μm';
const cellWidth = 230, cellHeight = 85; // µm, fixed for this onion epidermis specimen
const microscopeFields = objectives.map(objective => {
  const diameter = 18 / objective; // mm for an eyepiece with field number 18
  const radius = diameter * 500; // µm
  const rows = Math.ceil(radius / cellHeight) + 1, cols = Math.ceil(radius / cellWidth) + 1;
  const cells = [];
  let count = 0;
  for (let row = -rows; row <= rows; row++) {
    for (let col = -cols; col <= cols; col++) {
      const x = (col + (row % 2) * .5) * cellWidth, y = row * cellHeight;
      const nucleusX = x + .22 * cellWidth, nucleusY = y + .13 * cellHeight;
      cells.push({x, y, nucleusX, nucleusY});
      if (Math.hypot(nucleusX, nucleusY) <= radius) count++;
    }
  }
  return {objective, magnification:10 * objective, diameter, cells, count};
});
function microscopeResult(index, z) {
  const {magnification, diameter, count} = microscopeFields[index];
  return `${magnification}× · 视场直径 ${diameter.toFixed(2)} mm · ${count} 个细胞 · ${focus(z)}`;
}
function microscopeFrameText({x, extra}) {
  return objectives[x] + '× 物镜，' + microscopeResult(x, extra);
}
function microscopeAnswer(question, current, previous, previousObjective) {
  const q = question.replace(/[\s，,。？！?!]/g,'');
  const comparesFields = /(?:刚才|刚刚|上一次|前后|两次|换.*镜|换.*倍).*(?:变化|变了|不同|改变|区别)|(?:视[野场]|细胞).*(?:变[多少大小]|更[多少大小]|少了|多了|数量变)/.test(q);
  if (!comparesFields) return '';
  const lensQuestion = /物镜|倍镜|高倍|低倍|细胞.*(?:[多少]|数量)|视[野场].*(?:大|小|宽|窄)/.test(q);
  const focusQuestion = /调焦|对焦|焦面|焦距|清晰|模糊/.test(q);
  const before = lensQuestion && !focusQuestion && previousObjective ? previousObjective : previous;
  if (!before) return `现在用的是 ${microscopeFrameText(current)}。这是这次实验的第一个视野。换一次物镜，就可以比较同一块表皮在两种倍率下的读数。`;
  const oldField = microscopeFields[before.x], field = microscopeFields[current.x];
  if (before.x === current.x) return `两次都是 ${field.objective}× 物镜，总放大 ${field.magnification}×，视场直径都是 ${field.diameter.toFixed(2)} mm，圈内计数都是 ${field.count} 个。焦面偏移从 ${before.extra} μm 调到 ${current.extra} μm，改变的是细胞轮廓的清晰度。`;
  const zoomIn = field.objective > oldField.objective;
  const ratio = Math.max(field.objective,oldField.objective) / Math.min(field.objective,oldField.objective);
  const proportion = r => zoomIn
    ? (Number.isInteger(r) ? '原来的 1/' + r : '原来的 ' + (100 / r) + '%')
    : '原来的 ' + r + ' 倍';
  let reply = `换镜前用 ${oldField.objective}× 物镜，现在用 ${field.objective}×。目镜一直是 10×，总放大倍数从 ${oldField.magnification}× 变为 ${field.magnification}×。看圆形视野里由细胞壁围出的长格子：同一个格子看起来更${zoomIn ? '大' : '小'}了。\n\n`;
  reply += `视场直径等于目镜视场数 18 mm 除以物镜倍数，所以直径从 ${oldField.diameter.toFixed(2)} mm 变为 ${field.diameter.toFixed(2)} mm，是${proportion(ratio)}。圆的面积随直径的平方变化，现在覆盖的表皮面积是${proportion(ratio * ratio)}。按细胞核中心落在圆内计数，前一幅有 ${oldField.count} 个，这一幅有 ${field.count} 个。`;
  if (before.extra !== current.extra) reply += `这两次焦面偏移也从 ${before.extra} μm 调到 ${current.extra} μm，调焦只影响清晰度。`;
  if (before !== previous) reply += '这里比较的是换物镜前和现在的视野。最近一次微调焦面时，视野范围和计数都保持不变。';
  return reply;
}
const inside = 5; // intracellular concentration in mmol/L
const flux = (outside, permeability) => permeability * (outside - inside);
function diffusionResult(outside, permeability) {
  const value = flux(outside,permeability);
  const direction = value > 0 ? '净流入' : value < 0 ? '净流出' : '无净通量';
  return Math.abs(value)+' μmol/(m²·s) · '+direction;
}
function diffusionFrameText({x,extra}) {
  const value = flux(x,extra);
  const arrow = value > 0 ? '箭头向右，指入细胞' : value < 0 ? '箭头向左，指向膜外' : '图中没有净通量箭头';
  return `膜外 ${x}、膜内 ${inside} mmol/L，通透性 ${extra} μm/s，${arrow}，读数为 ${diffusionResult(x,extra)}`;
}
function diffusionAnswer(question,current,previous,beforeReversal) {
  const q = question.replace(/[\s，。！？,.!?]/g,'');
  const asksChange = /反过来|反了|反向|翻转|反转|倒过来|为什么.*(?:向|流|扩散)|方向.*(?:变|相反)|(?:刚才|之前|两次|上一[幅次]|前后).*(?:变|不同|区别)|(?:净通量|箭头).*(?:变|没了|消失)/.test(q);
  if (!asksChange) return '';
  const now = diffusionFrameText(current);
  if (!previous) return `当前${now}。这是第一幅图。把膜外浓度调到膜内浓度的另一侧，就能比较换向前后的箭头和读数。`;
  const before = flux(previous.x, previous.extra), after = flux(current.x,current.extra);
  const views = `上一幅：${diffusionFrameText(previous)}。\n当前：${now}。\n\n`;
  if (!after) {
    if (current.extra === 0) return views+'现在膜对这种溶质的通透性为零，分子仍在各自一侧运动，却无法穿膜，所以净通量为零。';
    return views+'现在两侧等浓，分子仍随机双向穿膜，平均每秒向内和向外通过的数量相等，因此净通量为零。';
  }
  const highSide = current.x > inside ? '膜外' : '膜内';
  let change;
  if (before * after < 0) change = '高浓度的一侧从'+(previous.x > inside ? '膜外' : '膜内')+'换到了'+highSide+'，所以净扩散箭头反向。';
  else if (!before) change = '上一幅的净通量为零，现在出现了指向低浓度一侧的箭头。';
  else change = '两幅图中浓度较高的一侧都是'+highSide+'，所以箭头方向相同。';
  const gradient = current.x - inside;
  const calculation = `若把流入记为正，当前净通量等于通透性乘以膜外减膜内的浓度差，即 ${current.extra} × (${gradient}) = ${after} μmol/(m²·s)。`;
  const earlier = before * after >= 0 && beforeReversal && /反过来|反了|反向|翻转|反转|倒过来|相反/.test(q)
    ? `再往前看，最近一次换向前是${diffusionFrameText(beforeReversal)}。和当时相比，现在浓度较高的一侧换到了${highSide}。` : '';
  return views+change+earlier+'分子随机双向穿膜，浓度较高的一侧平均每秒穿过去的更多。箭头表示两者之差，这就是顺浓度梯度的被动运输。'+calculation;
}
function ellipse(c,x,y,a,b,fill,stroke) {
  c.beginPath(); c.ellipse(x,y,a,b,0,0,2*Math.PI);
  if(fill){c.fillStyle=fill;c.fill();}
  if(stroke){c.strokeStyle=stroke;c.stroke();}
}
function line(c,x,y,u,v,color,width=1) {
  c.beginPath(); c.moveTo(x,y); c.lineTo(u,v); c.strokeStyle=color; c.lineWidth=width; c.stroke();
}

function divisionView(c,w,h,phase,count) {
  c.translate(w/2,h/2);
  const scale=Math.min((w-24)/350,(h-30)/180);
  c.scale(scale,scale);
  if(phase===4){
    for(const side of [-1,1]) ellipse(c,side*85,0,76,67,'#113139','#76e0cd');
  } else {
    ellipse(c,0,0,159,80,'#113139','#76e0cd');
    if(phase===3) {
      for(const side of [-1,1]) line(c,0,side*79,0,side*37,'#8ee6d5',3);
    }
  }
  const separated=phase>=2;
  if(phase>=3) for(const side of [-1,1]) ellipse(c,side*85,0,43,56,'#242440','#a59ad5');
  for(let i=0;i<count;i++){
    const y=(i-(count-1)/2)*Math.min(26,86/(count-1));
    for(const side of [-1,1]){
      const x=phase===0 ? 38*Math.sin(i*2.4+1) : separated ? side*(phase===2?56:85) : 0;
      if(phase===1 || phase===2) line(c,side*139,0,x,y,'#397d8c');
      const color=i%2?'#efbb85':'#d4acff';
      const arm=separated?-side*8:side*8;
      line(c,x,y,x+arm,y-6,color,2.8);
      line(c,x,y,x+arm,y+6,color,2.8);
    }
  }
}

function microscopeView(c,w,h,index,z) {
  const objective=objectives[index], diameter=Math.min(w-28,h-30), radius=diameter/2;
  const field=microscopeFields[index], pixelsPerMicron=diameter/(field.diameter*1000);
  c.translate(w/2,h/2);
  c.save(); c.beginPath(); c.arc(0,0,radius,0,2*Math.PI); c.clip();
  c.fillStyle='#16383c'; c.fillRect(-radius,-radius,diameter,diameter);
  c.filter='blur('+Math.abs(z)*.75+'px)';
  const cellW=cellWidth*pixelsPerMicron, cellH=cellHeight*pixelsPerMicron;
  for(const cell of field.cells){
    const x=cell.x*pixelsPerMicron,y=cell.y*pixelsPerMicron;
    c.strokeStyle='#7bbab2';c.lineWidth=Math.max(.65,pixelsPerMicron*2);
    c.beginPath();c.roundRect(x-cellW/2,y-cellH/2,cellW,cellH,Math.min(7,cellH/5));c.stroke();
    ellipse(c,cell.nucleusX*pixelsPerMicron,cell.nucleusY*pixelsPerMicron,13*pixelsPerMicron,9*pixelsPerMicron,'#e4b698');
  }
  c.restore();
  ellipse(c,0,0,radius,radius,null,'#8bd2cf');
  const barLength=objective===40?100:objective===10?500:1000;
  const bar=barLength*pixelsPerMicron;
  line(c,-bar/2,radius-19,bar/2,radius-19,'#fff',3);
  c.fillStyle='#fff';c.font='12px sans-serif';c.textAlign='center';c.fillText(barLength+' μm',0,radius-25);
}

function diffusionView(c,w,h,outside,p) {
  const mid=w/2,top=37,bottom=h-42;
  c.fillStyle='#102b36';c.fillRect(8,top,mid-8,bottom-top);
  c.fillStyle='#1a2237';c.fillRect(mid,top,mid-8,bottom-top);
  c.font='14px sans-serif';c.textAlign='center';c.fillStyle='#c8e7ec';
  const unit=w<260?'':' mmol/L';
  c.fillText('膜外 '+outside+unit,w*.25,24);c.fillText('膜内 '+inside+unit,w*.75,24);
  for(const [side,concentration] of [[0,outside],[1,inside]]){
    for(let i=1;i<=concentration*6;i++){
      const x=side*mid+12+(i*.618034%1)*(mid-24);
      const y=top+8+(i*.414214%1)*(bottom-top-16);
      ellipse(c,x,y,2.5,2.5,'#a7dfd8');
    }
  }
  for(const x of [mid-3,mid+3]) line(c,x,top,x,bottom,'#c9a9e8',2);
  const f=flux(outside,p);
  if(f){
    const direction=Math.sign(f),dx=direction*(16+Math.abs(f)/20*w*.17),y=h-21;
    line(c,mid-dx,y,mid+dx,y,'#a3f9ec',2);
    for(const offset of [-5,5])line(c,mid+dx,y,mid+dx-direction*8,y+offset,'#a3f9ec',2);
  }else{
    c.fillStyle='#c8e7ec';c.fillText('净通量为零',mid,h-16);
  }
}

function createOsmosisLab() {
  const initial = 300; // mOsm/kg; intracellular and extracellular at the reference volume
  const inactive = 0.25;
  const volume = outside => inactive + (1 - inactive) * initial / outside;
  const tonicity = outside => outside < initial ? '低渗' : outside > initial ? '高渗' : '等渗';
  const movement = outside => outside < initial ? '水净流入' : outside > initial ? '水净流出' : '水无净流动';
  const format = ratio => ratio.toFixed(2) + ' 倍';

  function frameText({x}) {
    const outline = x < initial ? '箭头向内，细胞轮廓超出初始虚线' :
      x > initial ? '箭头向外，细胞轮廓缩到虚线内' : '没有净水流箭头，细胞轮廓与初始虚线重合';
    return `外液 ${x} mOsm/kg（${tonicity(x)}），${outline}，平衡体积为初始体积的 ${format(volume(x))}`;
  }

  function answer(question, current, previous, beforeReversal) {
    const q = question.replace(/[\s，,。？！?!]/g,'');
    const aboutWater = /水流|水.*(?:进|出|流|方向)|渗透方向|箭头/.test(q);
    const aboutSize = /细胞|体积/.test(q) && /缩|胀|大|小|变/.test(q);
    if (!(aboutWater || aboutSize || /刚才.*(?:变|反过来)/.test(q))) return '';
    const now = current.x;
    if (!previous) return `当前${frameText(current)}。这是第一幅图。调节外液浓度后，就可以对照换液前后的细胞轮廓。`;
    let reply = `调整前，${frameText(previous)}。现在，${frameText(current)}。\n\n`;
    if (beforeReversal && /反过来|反向|反了|掉头|相反/.test(q) &&
        (initial-previous.x)*(initial-now) >= 0 && now !== initial) {
      reply += `再往前看，箭头换向前，${frameText(beforeReversal)}。`;
    }
    if (now === previous.x) return reply+'两幅图的外液浓度相同，平衡体积也相同。';
    const higher = now > previous.x;
    reply += '水可以穿过细胞膜，模型中的溶质留在各自一侧。';
    if (previous.x < initial && now > initial) {
      reply += '先前低渗外液比初始胞内液稀，水进入细胞，细胞膨胀。换成高渗外液后，膜外比刚才已平衡的胞内液浓，水净流出，细胞失水缩小。';
    } else if (previous.x > initial && now < initial) {
      reply += '先前高渗外液使细胞失水。换成低渗外液后，膜外比刚才已平衡的胞内液稀，水转为净流入，细胞吸水膨胀。';
    } else {
      reply += `若从上一幅已平衡的细胞换液，新外液比刚才的胞内液更${higher ? '浓，水净流出，体积减小' : '稀，水净流入，体积增大'}。`;
      if (now === initial) reply += '回到等渗条件后，细胞恢复到初始体积。';
    }
    return reply+'图中的箭头表示细胞从共同的初始状态趋向各自平衡时的净水流。达到平衡后，水仍双向穿膜，净流量为零。';
  }

  function draw(c,w,h,outside) {
    const cx=w/2, cy=h/2, base=Math.min(w*.30,h*.32);
    const radius=base*Math.cbrt(volume(outside));
    function circle(r) { c.beginPath(); c.arc(cx,cy,r,0,Math.PI*2); }
    const glow=c.createRadialGradient(cx-radius*.25,cy-radius*.3,0,cx,cy,radius);
    glow.addColorStop(0,'#246274'); glow.addColorStop(1,'#103642');
    circle(radius); c.fillStyle=glow; c.fill();
    c.setLineDash([3,4]); circle(base); c.strokeStyle='#a4a7c7'; c.lineWidth=1; c.stroke();
    c.setLineDash([]); circle(radius); c.strokeStyle='#78e7dd'; c.lineWidth=2; c.stroke();
    const sign=Math.sign(initial-outside);
    if (sign) for (const side of [-1,1]) {
      const edge=cx+side*radius, step=Math.min(12,radius*.32), dx=-side*sign;
      const end=edge+dx*step;
      c.beginPath(); c.moveTo(edge-dx*step,cy); c.lineTo(end,cy);
      c.moveTo(end-dx*step*.48,cy-step*.42); c.lineTo(end,cy); c.lineTo(end-dx*step*.48,cy+step*.42);
      c.strokeStyle='#f5cc88'; c.lineWidth=2.3; c.stroke();
    }
    c.fillStyle='#d8f4ef'; c.font='13px sans-serif'; c.textAlign='center';
    c.fillText(volume(outside).toFixed(2)+'×',cx,cy+4);
  }

  return {
    aliases:['渗透实验','渗透','细胞渗透实验','渗透与细胞体积'], example:'把外液浓度调到两百，讲讲结果',
    title:'渗透与细胞体积', field:'膜运输 / 渗透平衡',
    task:'先把外液调到低于 300 mOsm/kg，再调到高于 300。比较轮廓和箭头，问 Jarvis 水为什么换了方向。',
    input:'外液渗透浓度', unit:'mOsm/kg', min:180,max:450,step:10,initial,
    inputText:x=>x+' mOsm/kg', axis:'水流方向与平衡体积', ticks:[0.75,1,1.25,1.5], bounds:[.7,1.55],
    value:volume, format, draw, frameText, frameAnswer:answer, compareFrames:true, curveTitle:'平衡体积 / 初始体积',
    flowDirection:x=>Math.sign(initial-x), stepLabels:['降低外液浓度','提高外液浓度'],
    explain:x=>movement(x)+'。'+frameText({x})+'。达到平衡后，水无净流动。',
    note:'虚线为初始轮廓，实线为平衡轮廓。箭头表示由初始状态趋向平衡时的净水流。初始胞内液为 300 mOsm/kg，25% 的初始体积不参与渗透，模型忽略破裂和主动调节。'
  };
}

export const osmosis = createOsmosisLab();

export const observationLabs = {
  mitosis: {
    frameText:mitosisFrameText, frameAnswer:mitosisAnswer, stepLabels:['回看上一期','观察下一期'],
    example:'把亲代染色体数设为六条，再推进到后期',
    title:'有丝分裂', aliases:['有丝分裂','有丝分裂实验','细胞分裂实验'], field:'细胞周期 / 染色体计数',
    task:'观察染色体的位置，问 Jarvis「现在是哪一期？」切到下一期，再问「刚才发生了什么变化？」',
    input:'分裂阶段',min:0,max:4,step:1,initial:1, inputText:x=>phases[x],
    second:{label:'亲代染色体数（2n）',min:2,max:6,step:2,initial:4,format:n=>n+' 条'},
    axis:'染色体与纺锤体', draw:divisionView,
    question:/^(?:为什么(?:后期)?染色体(?:数|数量)?(?:变多|翻倍)(?:了)?|(?:现在|这时|每极)(?:有)?几条染色体)$/,
    result:(x,n)=>x===4?'每个子细胞 '+n+' 条':(x>=2?2*n:n)+' 条染色体',
    explain:(x,n)=>['染色体已复制并凝缩，每条含两条姐妹染色单体。','姐妹染色单体仍相连，复制后的染色体排列在赤道板上。',
      '姐妹染色单体分离后各计为一条染色体，每极正在获得 '+n+' 条。','两组染色体到达两极、核膜重建，每个新核有 '+n+' 条。','胞质分裂结束，每个子细胞的染色体数与亲代相同。'][x],
    note:'按着丝粒计数。前四幅按一个尚未完成胞质分裂的细胞统计，最后一幅分别统计两个子细胞。图中以简化线条追踪各条染色体。'
  },
  microscopy: {
    frameText:microscopeFrameText, frameAnswer:microscopeAnswer, stepLabels:['降低物镜倍率','提高物镜倍率'],
    example:'把物镜换成四十倍，再帮我调清楚',
    title:'显微镜观察',aliases:['显微镜观察','显微镜观察实验','显微镜实验','光学显微镜观察实验'],field:'光学显微 / 洋葱表皮',
    task:'先在低倍下沿细胞壁辨认一个个长格子，再把物镜换成 40 倍，问 Jarvis「为什么看到的细胞变少了？」',
    input:'物镜倍率',min:0,max:2,step:1,initial:0,inputText:x=>objectives[x]+'×',
    second:{label:'焦面偏移',min:-6,max:6,step:1,initial:0,format:z=>z+' μm'},
    axis:'洋葱表皮模拟视野',draw:microscopeView,
    question:/^(?:为什么(?:现在)?(?:看不清|这么模糊|视野变小)(?:了)?|现在放大了多少倍|怎么(?:才能)?看清楚)$/,
    result:microscopeResult,
    explain:(x,z)=>'目镜为 10×，物镜为 '+objectives[x]+'×。视场直径等于目镜视场数 18 mm 除以物镜倍率。'+(z?'当前偏离焦面，向 0 μm 微调可让轮廓变清晰。':'当前已合焦，可以辨认细胞壁和细胞核。'),
    note:'同一张模拟洋葱表皮装片，目镜 10×、视场数 18 mm。每个长格子的边界表示细胞壁，金色小点表示细胞核。每个核中心落在圆内的细胞计一次。'
  },
  diffusion: {
    compareFrames:true, flowDirection:(x,p)=>Math.sign(flux(x,p)),
    frameText:diffusionFrameText, frameAnswer:diffusionAnswer, stepLabels:['降低膜外浓度','提高膜外浓度'],
    example:'把外液浓度调到八，再把膜通透性设为二',
    title:'细胞膜扩散',aliases:['细胞膜扩散','细胞膜扩散实验','膜扩散实验','扩散实验','被动扩散实验'],field:'膜运输 / 被动扩散',
    task:'先把膜外浓度调到高于膜内，再调到低于膜内。对照两幅图，问 Jarvis「刚才净扩散的方向为什么反过来了？」',
    input:'细胞外浓度',min:0,max:10,step:1,initial:5,inputText:x=>x+' mmol/L',
    second:{label:'膜通透性',min:0,max:4,step:.5,initial:1,format:p=>p+' μm/s'},
    axis:'溶质分布与净通量',draw:diffusionView,
    question:/^(?:为什么(?:现在)?(?:净通量为零|没有净通量|会流入|会流出)|现在往哪(?:边|里)扩散)$/,
    result:diffusionResult,
    explain:(x,p)=>p===0?'膜对该溶质不通透，净通量为零。':x===5?'两侧浓度相等，两个方向的扩散相互抵消。':'净扩散从高浓度一侧流向低浓度一侧，通量大小是通透性与浓度差绝对值的乘积。',
    note:'中性溶质的瞬时被动通量模型。内液固定为 5 mmol/L，忽略电势、主动运输及浓度随时间的变化。'
  }
};
