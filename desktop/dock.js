import { procedureHTML, procedureAnswer } from '/docs/experiment-steps.js';
import { runFrapExperiment } from '/src/frap-experiment.js';
import { listen } from './audio.js';
import { createMeasurement } from './measurement.js';
import { labCommand, voiceLabs } from './lab-commands.js';
import {createClassroom} from './classroom-reader.js';
import {observations,findKnowledge,teachingText,frapComparisonAnswer,frapCurveText} from './classroom-knowledge.js';
import {chapters,chapterLabel,sourceLabel,slideFromRoute,slideIntent,slideRoute,spokenSlideText} from './course-slides.js';
import { observationLabs } from './observation-labs.js';
import { createAvatar, speechLevelTrack, questionPace } from './avatar.js';
const $=id=>document.getElementById(id);
$('frapProcedure').innerHTML=procedureHTML('frap');
const measurement=createMeasurement($('measurement'),$('dockSpecimen'));
$('labCount').textContent=$('labCatalog').querySelectorAll('.lesson').length+' 项实验';
$('hubCount').textContent=$('labCount').textContent;
const voiceHint=document.querySelector('.voice-example small');
const defaultVoiceHint=voiceHint.textContent;
const presets=[['初始对照',80,100],['低可移动比例',40,100],['慢交换',80,50]];
const curves=[];
let previousFrapCurve;
let frapMode='intensity';
let selected, courseMode=false, version=0, closeMic, opening=false, history=[];
const player=new Audio();
let micLevel=0;
let playbackLevel=()=>0;
let pendingMove=null, pendingTranscript=null, choiceUntil=0;
let focusName="", offeredModels=[];
const showPhase=createAvatar($('avatar'),()=>player.paused||player.muted?0:playbackLevel(player.currentTime)*player.volume,()=>micLevel);
// A procedural membrane cross-section behind the experiment title.
function drawMembrane(){
  const canvas=$('membrane'),w=canvas.clientWidth,h=canvas.clientHeight;
  const ratio=Math.min(devicePixelRatio,2);
  canvas.width=w*ratio;canvas.height=h*ratio;
  const c=canvas.getContext('2d');c.scale(ratio,ratio);
  c.translate(w*.78,h*.52);c.rotate(-.32);
  const step=Math.max(4,h/24);
  for(let depth=0;depth<15;depth++){
    for(let i=-42;i<42;i++){
      const x=(i+depth*.42)*step;
      const y=Math.sin(i*.12+depth*.18)*h*.15+(depth-7)*step*.58;
      const near=depth/14, span=step*(2+near);
      c.strokeStyle='rgba(92,188,172,'+(.08+.11*near)+')';
      c.beginPath();c.moveTo(x,y-span);c.lineTo(x+2,y);c.lineTo(x-2,y+span);c.stroke();
      for(const sign of [-1,1]){
        c.fillStyle=sign===1?'rgba(242,174,104,'+(.18+.58*near)+')':'rgba(113,240,221,'+(.2+.71*near)+')';
        c.beginPath();c.arc(x,y+sign*span,step*(.12+.14*near),0,Math.PI*2);c.fill();
      }
    }
  }
}
new ResizeObserver(drawMembrane).observe($('membrane'));
function status(text,phase=closeMic?'listening':'idle',pace){
  $('status').textContent=text;
  showPhase(phase,pace);
}
function interrupt(){version++; pendingTranscript?.abort(); pendingMove?.abort(); window.speechSynthesis?.cancel(); player.pause();if(player.src){URL.revokeObjectURL(player.src);player.removeAttribute('src');}}
function select(curve, keepTurn=false){
  if(!keepTurn)interrupt();
  selected=curve;
  if(view==='frap' && curve?.samples){
    if(lastLabCurve!==curve){
      previousFrapCurve=lastLabCurve;
      lastLabCurve=curve;
    }
    $('fraction').value=curve.mobileFraction;
    $('rate').value=curve.exchangeRate;
    $('currentCurveName').textContent=curve.name;
    $('prevCurveRow').hidden=!previousFrapCurve;
    if(previousFrapCurve){
      $('prevCurveName').textContent=previousFrapCurve.name;
      $('prevPlateau').textContent=previousFrapCurve.plateau;
      $('prevEnd').textContent=previousFrapCurve.end;
      $('prevHalf').textContent=previousFrapCurve.halfTime??'无定义';
    }
  }
  status(closeMic?'正在监听，可以随时插话':'待命 · 可以文字提问',closeMic?'listening':'idle');
  $('selection').textContent=curve?'当前曲线 · '+curve.name+'　平台 '+curve.plateau:focusName?'正在讲解 · '+focusName:'当前学习 · '+learningTopic;
  const observation=activeObservation();
  $('biologyNote').hidden=!observation;
  if(observation){
    $('biologyLead').textContent=observation[1];
    $('biologyQuestion').textContent=observation[0];
  }
  $('plateau').textContent=curve?.plateau??'—';
  $('endValue').textContent=curve?.end??'—';
  $('half').textContent=curve ? curve.halfTime??'无定义' : '—';
  for(const button of $('curves').children)button.setAttribute('aria-pressed',button.textContent===curve?.name);
  draw();
}
function draw(){
  if(view!=='frap' || !selected?.samples)return;
  const pair=[previousFrapCurve,selected].filter(Boolean);
  const recovery=frapMode==='recovery';
  const label=recovery?'自身恢复百分比（%）':'归一化荧光强度';
  const legend=previousFrapCurve?'金色虚线为上次，青色实线为当前。':'青色实线为当前。';
  const missing=recovery?pair.filter(v=>v.halfTime==null).map(v=>'「'+v.name+'」没有恢复幅度，百分比无定义。').join(''):'';
  const note=legend+(recovery?'半程位于 50% 水平线。':'圆点标出各自恢复幅度的一半。')+missing;
  $('frapPlotNote').textContent=note;
  const half=curve=>curve.halfTime??'无定义';
  $('dockFrap').querySelector('figcaption').textContent=legend+'半恢复时间（相对单位）：'+
    (previousFrapCurve?'上次 '+half(previousFrapCurve)+'，':'')+'当前 '+half(selected)+'。'+missing;
  for(const canvas of [$('plot'),$('dockFrapPlot')]){
    canvas.setAttribute('aria-label',label+'。'+pair.map(frapCurveText).join('。')+'。'+note);
    const visibleCurves=recovery || canvas.id==='dockFrapPlot' ? pair :
      [...curves.filter(v=>!pair.includes(v)),...pair];
    drawFrapPlot(canvas,visibleCurves,label,recovery);
  }
}
function drawFrapPlot(canvas,visibleCurves,label,recovery){
  const width=canvas.clientWidth, height=canvas.clientHeight;
  if(!width || !height)return;
  canvas.width=width*devicePixelRatio;canvas.height=height*devicePixelRatio;
  const c=canvas.getContext('2d');c.scale(devicePixelRatio,devicePixelRatio);
  const x=t=>40+t*(width-64)/30, y=v=>height-36-v*(height-70)/100;
  c.lineWidth=.5;c.strokeStyle='#34535b';
  for(let time=0;time<=30;time+=5){c.beginPath();c.moveTo(x(time),y(100));c.lineTo(x(time),y(0));c.stroke();}
  c.font='13px sans-serif';c.fillStyle='#b6ccc9';c.fillText(label,10,18);
  for(const v of recovery?[0,50,100]:[0,20,60,100]){c.strokeStyle=recovery && v===50?'#66848c':'#2e484c';c.beginPath();c.moveTo(x(0),y(v));c.lineTo(x(30),y(v));c.stroke();c.fillText(v,7,y(v)+4);}
  for(const t of [0,10,20,30])c.fillText(t,x(t)-4,height-18);
  c.fillText('相对时间',width/2,height-3);
  for(const curve of [previousFrapCurve,selected]){
    if(curve?.halfTime==null)continue;
    const px=x(curve.halfTime), half=recovery?50:(curve.samples[0].intensity+curve.plateau)/2;
    c.strokeStyle=curve===selected?'#60b7a4':'#b58e60';c.setLineDash([2,3]);
    c.beginPath();c.moveTo(px,y(0));c.lineTo(px,y(half));c.stroke();
  }
  for(const curve of visibleCurves){
    if(recovery && curve.halfTime==null)continue;
    const start=curve.samples[0].intensity;
    const level=value=>recovery?100*(value-start)/(curve.plateau-start):value;
    const active=curve===selected;
    const prior=curve===previousFrapCurve;
    c.strokeStyle=active?'#81ffe0':prior?'#f4ba76':'#556776';c.lineWidth=active?2.6:prior?4.8:1;
    c.setLineDash(active?[]:[4,4]);
    c.beginPath();curve.samples.forEach(({time,intensity},i)=>i?c.lineTo(x(time),y(level(intensity))):c.moveTo(x(time),y(level(intensity))));c.stroke();
    if(active){
      c.lineTo(x(30),y(0));c.lineTo(x(0),y(0));c.closePath();
      const haze=c.createLinearGradient(0,y(90),0,y(0));
      haze.addColorStop(0,'rgba(84,244,205,.18)');haze.addColorStop(1,'rgba(84,244,205,0)');
      c.fillStyle=haze;c.fill();c.fillStyle='#aaffeb';
      c.beginPath();c.arc(x(30),y(level(curve.samples.at(-1).intensity)),3.5,0,Math.PI*2);c.fill();
    }
    if((active || prior) && curve.halfTime!=null){
      c.fillStyle=active?'#81ffe0':'#f4ba76';
      const px=x(curve.halfTime), py=y(recovery?50:(start+curve.plateau)/2);
      c.beginPath();c.arc(px,py,prior?5.5:3.7,0,2*Math.PI);c.fill();
    }
  }
}
function add(name,mobileFraction,exchangeRate){
  const result=runFrapExperiment({mobileFraction,exchangeRate},'decrease');
  const curve={name,mobileFraction,exchangeRate,...result,end:+result.samples.at(-1).intensity.toFixed(2)};
  const b=document.createElement('button'); b.textContent=name;b.onclick=()=>select(curve);
  $('curves').append(b);curves.push(curve);return curve;
}
presets.forEach(args=>add(...args));
const plotObserver=new ResizeObserver(draw);
plotObserver.observe($('plot'));
plotObserver.observe($('dockFrapPlot'));
const dockModes=$('frapModes').cloneNode(true);
dockModes.removeAttribute('id');
$('dockFrap').prepend(dockModes);
for(const group of [$('frapModes'),dockModes]){
  group.onclick=event=>{
    const mode=event.target.closest('[data-frap-mode]')?.dataset.frapMode;
    if(!mode)return;
    frapMode=mode;
    for(const button of document.querySelectorAll('[data-frap-mode]'))button.setAttribute('aria-pressed',button.dataset.frapMode===mode);
    draw();
  };
}
function runFrap(fraction,rate,keepTurn=false){
  select(add('实验 '+(curves.length-2),fraction,rate),keepTurn);
}
$('experiment').onsubmit=e=>{e.preventDefault();runFrap(+$('fraction').value,+$('rate').value);};
let view = 'home';
let learningTopic = '细胞探索图谱';
let lastLabCurve = curves[0];
let frameObserver;
let frameEvents;
let citedSlide=null;
let answerView='';
const showSlides=createClassroom();
const cellPages = new Map([
  ['models/prokaryote', {name:'原核细胞', specimen:'细菌', compare:'与真核细胞对照 ↗'}],
  ['models/eukaryote', {name:'真核细胞', specimen:'动物细胞', compare:'与原核细胞对照 ↗'}]
]);

function route(hash) {
  const destinations = {
    home: ['home', '细胞探索图谱'],
    labs: ['lab', '实验台'],
    osmosis: ['lab', '渗透与细胞体积'],
    'fret-lab': ['lab', 'FRET 荧光能量转移'],
    frap: ['lab', 'FRAP 荧光漂白恢复'],
    transport: ['lab', '跨膜运输', '/docs/models.html?model=transport&learn=1'],
    'frap-guide': ['lab', '膜的流动性与 FRAP', '/docs/models.html?model=frap&learn=1'],
    models: ['models', '结构模型馆', '/docs/models.html'],
    book: ['book', '分章教材', '/docs/textbook.html'],
    scene: ['home', '细胞全景', '/docs/index.html']
  };
  const [page, model] = hash.split('/');
  if (cellPages.has(hash)) {
    return ['models', cellPages.get(hash).name, '/docs/models.html?model=prokaryote-eukaryote&focus=' + model];
  }
  if(page==='slides')return ['book',slideFromRoute(hash)?sourceLabel(slideFromRoute(hash)):'课堂课件'];
  if(Object.hasOwn(observationLabs,page)) return ['lab',observationLabs[page].title];
  const destination = destinations[page] || destinations.home;
  if (page === 'models' && model && /^[a-z-]+$/.test(model)) {
    return ['models', '结构模型馆', '/docs/models.html?model=' + model];
  }
  return destination;
}

function navigate(keepTurn=false) {
  const key = location.hash.slice(1) || 'home';
  const wasSlides=view.split('/')[0]==='slides';
  const isSlides=key.split('/')[0]==='slides';
  if (view === 'frap' && selected) lastLabCurve = selected;
  const [tab, title, url] = route(key);
  frameObserver?.disconnect();
  focusName='';
  offeredModels=[];
  choiceUntil=0;
  view = key;
  const cell = cellPages.get(key);
  const heading = $('cellModelHeading');
  document.body.classList.toggle('cell-model-page', Boolean(cell));
  heading.hidden = !cell;
  if (cell) {
    heading.querySelector('h1').textContent = cell.name;
    heading.querySelector('small').textContent = '结构模型馆 · ' + cell.specimen;
    heading.querySelector('a').textContent = cell.compare;
  }
  $('structureGuide').hidden = true;
  $('cellModelLinks').hidden = true;
  courseMode = Boolean(url);
  learningTopic = title;
  showSlides(key);
  $('home').hidden = isSlides || courseMode || tab === 'lab';
  $('bench').hidden = key !== 'frap';
  $('dockFrap').hidden = key !== 'frap';
  $('labHub').hidden = key !== 'labs';
  $(key === 'labs' ? 'hubLabs' : 'homeLabs').append($('labCatalog'));
  $('measurement').hidden = !measurement.open(key);
  $('measureProcedure').innerHTML=$('measurement').hidden ? '' : procedureHTML(key);
  voiceHint.textContent=key==='transport' ? '可以问「钠钾泵为什么需要 ATP」，再追问「加了抑制剂会怎样？」' :
    isSlides ? '直接问 Jarvis 这段知识的原理，也可以让它举个例子。' :
    key==='labs' ? '试着说「打开有丝分裂实验」或「打开显微镜观察实验」。' :
    voiceLabs[key]?.example ? '试着说「'+voiceLabs[key].example+'」。' :
    !$('measurement').hidden ? '设好对照，调整参数，再问「比较两组结果」或「为什么会这样变化？」' : defaultVoiceHint;
  const back=$('courseView').querySelector('.back');
  back.href=tab==='lab'?'#labs':'#home';
  back.textContent=tab==='lab'?'←　实验台':'←　探索总览';
  $('courseView').hidden = !courseMode;
  $('courseLabel').textContent = title;
  document.querySelectorAll('[data-tab]').forEach(link => {
    if (link.dataset.tab === tab) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  if (url && !(wasSlides && !keepTurn && $('course').getAttribute('src')===url)) $('course').src = url;
  else if (!url && !isSlides && $('course').hasAttribute('src')) $('course').removeAttribute('src');
  select(key === 'frap' ? lastLabCurve : null,keepTurn);
  if(wasSlides && !keepTurn && url && $('course').contentDocument?.URL===new URL(url,location.href).href)$('course').onload();
  window.scrollTo(0, 0);
}
document.querySelector('.dock-link').onclick = event => {
  event.preventDefault();
  $('question').focus();
};
window.addEventListener('hashchange', ()=>navigate());
$('course').onload=()=>{
  frameObserver?.disconnect();
  frameEvents?.abort();
  if(!courseMode)return;
  const doc=$('course').contentDocument;
  if(!doc?.body)return;
  doc.documentElement.classList.add('in-voicedock');
  function syncTopic(){
    const activeModel = doc.querySelector('[data-model][aria-current=true]')?.dataset.model;
    $('cellModelLinks').hidden = activeModel !== 'prokaryote-eukaryote' || cellPages.has(view);
    if (cellPages.has(view) && activeModel && activeModel !== 'prokaryote-eukaryote') {
      location.hash = 'models/' + activeModel;
      return;
    }
    const topic=doc.querySelector('#cmTitle')?.textContent.trim() ||
      doc.querySelector('#tbChapterTitle')?.textContent.trim() ||
      doc.querySelector('#title')?.textContent.trim() ||
      doc.title.split('/')[0].trim();
    if(topic && topic!==learningTopic){
      focusName='';
      offeredModels=[];
      choiceUntil=0;
      learningTopic=topic;
      $('courseLabel').textContent=topic;
      select(null,Boolean(pendingMove));
    }
  }
  syncTopic();
  function syncStructure(event) {
    const part = event?.type === 'dissectionchange' ? event.detail : null;
    const selected = doc.querySelector('.cm-structure[aria-pressed="true"]');
    if (!part && (!cellPages.has(view) || !selected)) {
      if (event?.type === 'dissectionchange') { $('structureGuide').hidden = true; focusName = ''; }
      return;
    }
    const text = part?.note || selected.dataset.explanation;
    const guide = $('structureGuide');
    focusName = part?.specimen || cellPages.get(view).name;
    guide.querySelector('h3').textContent = part?.title || selected.textContent;
    guide.querySelector('p').textContent = text;
    guide.hidden = false;
    if (event && (part || event.type === 'structurechange')) {
      interrupt();
      const seq = version;
      status(ready());
      narrate(text, seq).catch(error => {
        if (seq === version) status(error.message);
      });
    }
  }
  syncStructure();
  function addRecordControls(){
    if(!doc.querySelector('#lsnMobileFraction'))return;
    for(const row of doc.querySelectorAll('tr[data-record]')){
      if(row.querySelector('[data-dock-select]'))continue;
      const button=doc.createElement('button');button.type='button';
      button.className='cm-lsn-btn';button.dataset.dockSelect='';
      button.textContent='选给 Jarvis';row.cells[0].append(button);
    }
  }
  addRecordControls();
  frameEvents=new AbortController();
  doc.addEventListener('dissectionchange',syncStructure,{signal:frameEvents.signal});
  doc.addEventListener('structurechange',syncStructure,{signal:frameEvents.signal});
  frameObserver=new MutationObserver(()=>{syncTopic();addRecordControls();});
  frameObserver.observe(doc.body,{childList:true,subtree:true});
  doc?.addEventListener('click',e=>{
    if(!courseMode || !e.isTrusted)return;
    const row=e.target.closest('tr[data-record]');
    if(row && doc.querySelector('#lsnMobileFraction') && (!e.target.closest('button') || e.target.closest('[data-dock-select]'))){
      const cells=row.cells;
      select({name:cells[0].firstChild.textContent,plateau:+cells[1].textContent,halfTime:parseFloat(cells[3].textContent)||null,mobileFraction:parseInt(cells[4].textContent),exchangeRate:parseInt(cells[5].textContent)});
    }else if(e.target.closest('button,a') && !e.target.closest('.cm-structure, .ca-dissection'))select(null);
  },{signal:frameEvents.signal});
};
navigate();
const conversationKey = 'dock.conversation.v1';
let messages = [];
function messageRow(who,text,source){
  const p=document.createElement('p'), author=document.createElement('strong');
  p.dataset.speaker=who==='Jarvis'?'jarvis':'student';
  author.textContent=who+'　';
  p.append(author,text);
  if(source){
    const a=document.createElement('a');a.href='#'+slideRoute(source);a.textContent='打开学习页';
    p.append(' ',a);
  }
  return p;
}
function line(who,text,source){
  messages.push({who, text, source:source ? slideRoute(source) : null});
  $('thread').append(messageRow(who,text,source));
  $('thread').scrollTop=$('thread').scrollHeight;
  try {
    sessionStorage.setItem(conversationKey, JSON.stringify({
      messages, history, answerView, citation: citedSlide ? slideRoute(citedSlide) : null
    }));
  } catch { /* Keep the current conversation usable if session storage is full or disabled. */ }
}
function restoreConversation(){
  let saved;
  try { saved = JSON.parse(sessionStorage.getItem(conversationKey)); }
  catch { return; }
  if (!Array.isArray(saved?.messages)) return;
  messages = saved.messages.filter(m => m && (m.who === '你' || m.who === 'Jarvis') && typeof m.text === 'string');
  history = Array.isArray(saved.history) ? saved.history.filter(m =>
    m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string'
  ).slice(-6) : [];
  citedSlide = slideFromRoute(saved.citation);
  answerView = typeof saved.answerView==='string'?saved.answerView:'';
  const rows = document.createDocumentFragment();
  for (const m of messages) rows.append(messageRow(m.who,m.text,slideFromRoute(m.source)));
  const thread = $('thread');
  thread.replaceChildren(rows);
  thread.scrollTop = thread.scrollHeight;
}
restoreConversation();
window.addEventListener('pageshow', event => { if (event.persisted) restoreConversation(); });
async function post(path,body,signal){
  const response=await fetch(path,{method:'POST',headers:{'X-Dock-Key':document.querySelector('[name=dock-key]').content},body,signal});
  if(!response.ok)throw Error('服务调用失败 '+response.status);
  const result=await response.json();
  if(path==='/listen'){
    const normalized=spokenSlideText(result.text.trim().replace(wakeName,''),view,Boolean(citedSlide));
    if(normalized!==result.text.trim().replace(wakeName,''))return normalized;
  }
  if(path==='/listen' && result.command && result.command!==result.text){
    if(labCommand(result.text.replace(wakeName,''),view)?.actions)return result.text;
    const candidate=labCommand(result.command.replace(wakeName,''),view);
    if(candidate?.actions || candidate?.error)return result.command;
  }
  return result.text;
}
const ready=()=>closeMic?'正在监听，可以随时插话':'麦克风已关闭';
// Spoken names map only to destinations available in this local atlas.
const voiceModels = [
  ['prokaryote-eukaryote','原核细胞','真核细胞','原核生物','真核生物','原核','真核'],
  ['membrane-mosaic','细胞膜','细胞质膜','流动镶嵌','磷脂双分子层','脂双层'],
  ['transport','跨膜运输','钠钾泵','通道与泵','离子通道'],
  ['endomembrane','内膜系统','膜泡运输','内质网','高尔基体','溶酶体'],
  ['mito-chloro','线粒体','叶绿体'],
  ['cytoskeleton','细胞骨架','微管','微丝','中间丝'],
  ['nucleus','细胞核','染色质','核膜'],
  ['ribosome','核糖体','蛋白质翻译'],
  ['light-microscopy','光学显微镜','光学显微','荧光显微镜','荧光成像'],
  ['electron-microscopy','电子显微镜','电镜'],
  ['centrifugation','差速离心','亚细胞分离','离心机'],
  ['cell-culture','细胞培养'],
  ['frap','frap','荧光漂白恢复','光漂白恢复'],
  ['fret','fret','荧光共振能量转移']
];
const voicePages = [
  ...Object.entries(voiceLabs).map(([key,lab])=>[key,...lab.aliases]),
  ['home','首页','主页','探索总览'], ['models','模型馆','模型列表'],
  ['book','教材','课本','分章教材'], ['scene','细胞全景','七幕全景'],
  ['labs','实验台','试验台','互动实验台','实验列表'],
  ['frap-guide','frap导学']
];
// The paired specimens share one WebGL scene but have distinct teaching subjects.
const pairedSubjects={
  'prokaryote-eukaryote':['原核细胞','真核细胞'],
  'mito-chloro':['线粒体','叶绿体']
};
const subjectGuides={
  原核细胞:['先找拟核区。原核细胞的 DNA 集中在这里，外围没有核膜。',
    '再找细胞质中的 70S 核糖体。它们读取信使 RNA，合成蛋白质。',
    '把这两个位置连起来看：DNA 保存遗传信息，核糖体执行合成。两者之间没有核膜把转录和翻译分到两个区室。'],
  真核细胞:['先找细胞核。核膜把核内的遗传物质和细胞质分隔开。',
    '再看细胞质中的 80S 核糖体。信使 RNA 通过核孔离开细胞核后，核糖体才能读取它来合成蛋白质。',
    '观察其他膜性区室。区室让不同反应在各自适宜的环境中进行，也让物质运输成为细胞工作的一部分。'],
  线粒体:['先看线粒体的两层膜。内膜向内折叠形成嵴。',
    '沿着嵴观察，折叠使内膜在有限空间里获得更大的表面积，可以容纳电子传递链和 ATP 合酶。',
    '电子传递释放的能量用来把质子从基质泵向膜间隙。质子经 ATP 合酶流回基质时，推动 ATP 合成。'],
  叶绿体:['先看叶绿体内部一层层扁平的膜囊。每个膜囊叫类囊体，叠起来的部分叫基粒。',
    '沿类囊体膜观察。光系统和电子传递链位于膜上；光反应使类囊体腔内积累质子。',
    '质子通过 ATP 合酶流回叶绿体基质，驱动 ATP 合成。基质中的碳同化反应利用 ATP 和 NADPH 固定二氧化碳。']
};
function subjectFor(id,name){
  return pairedSubjects[id]?.find(term=>term===name || term.slice(0,2)===name.slice(0,2)) || '';
}
const wakeName=/^(?:(?:你好|嗨|嘿|喂)[，,\s]*)?(?:jarvis|[贾佳嘉加甲假家较][维威韦唯为][斯思丝四]|杰维斯)[，,。.!！\s]*/i;
const openPrefix=/^(?:你好|麻烦|请|可以|能不能|能|可不可以|我现在|现在|我想要|我想|我要|我|想|再|先|那就|帮我|给我|带我|让我|咱们|我们|一起|去|来|一下)+/;
const openIntent=/^(?:换成|换到|换个|换一个|切到|瞧瞧|查看|看一看|看看|看下|看一下|看|观察|参观|打开|切换到?|调到|跳转到?|跳到|进入|回到|返回|展示|转到|带到|调出|学一下|学习)/;
const teachPrefix=/^(?:能不能|可以|麻烦|请|再|那就|给我|帮我|我想听|我想|想|听你|详细地?|具体|深入|好好|从头|接着|继续)+/;
const teachIntent=/^(?:讲解|讲讲|讲一讲|讲一下|介绍|解释一下|说说)/;
const detailWords=/详细|讲解|讲讲|介绍|讲一下|讲一讲|细讲|深入|从头讲|解说/;
const specificQuestion=/为什么|为何|怎么|如何|有什么|有何|分别|有无|在哪|怎样|是不是|是否|能否|多少|什么区别|什么作用/;
const generalGuide=/^(?:讲解|讲讲|讲一讲|介绍|解释|说说|讲|细说)(?:一下|下)?(?:这个模型|这个|它们|它|这里|当前模型)?(?:的结构|的特点|的功能|的原理)?(?:吧|好吗|可以吗|吗)?$/;
function voiceIntent(raw, awaitingChoice=false, context={}) {
  const choices=context.choices || [];
  const cleaned=raw.trim().toLowerCase().replace(/\s+/g,'');
  const addressed=wakeName.test(cleaned);
  const words=cleaned.replace(wakeName,'').replace(/^(?:等一下|等会儿|等一等|停一下)[，,、。]?(?=换|切|带我|我想|帮我)/,'').replace(/^[大代]我看/,'带我看').replace(/^[，。,.！!]+|[，。,.？！?!]+$/g,'');
  if (addressed && (!words || /^(你在吗|在吗|你好)$/.test(words))) return {type:'wake'};
  if (/^(?:请|先|可以)?(?:暂停讲解|停止讲解|暂停朗读|停止朗读|先停一下|停一下|先别讲了|不用继续讲了)[吧了]?$/.test(words)) return {type:'pause'};
  if (!words || /(?:不要|不想|不用|别|先别|无需)(?:再|帮我|给我|带我|去)*(?:打开|看|去|切换|跳转|讲)/.test(words)) return null;
  const pick=awaitingChoice && /^(?:那就|就|先|我想|我)?(?:选|看|讲)?(?:第([一二三四五六七八九]|[1-9])个|(前者|后者|前一个|后一个))(?:吧|好了)?$/.exec(words);
  if(pick && choices.length){
    let index=pick[1] ? (/^\d$/.test(pick[1])?Number(pick[1])-1:'一二三四五六七八九'.indexOf(pick[1])) : -1;
    if(pick[2] && choices.length===2)index=pick[2].startsWith('前')?0:1;
    return choices[index] || {type:'clarify',options:choices};
  }
  if(/^(?:那|再看|换成|看看)?(?:另一个|另外一个)(?:呢|吧)?$/.test(words)){
    const id=context.modelId;
    const subjects=pairedSubjects[id];
    if(subjects && !context.focus)return {type:'clarify',options:subjects.map(name=>({type:'model',id,name}))};
    const name=subjects?.find(term=>term!==context.focus);
    if(name) return {type:'model',id,name,detail:false};
  }
  const request=words.replace(openPrefix,'');
  const lesson=words.replace(teachPrefix,'').replace(/[他她](?=的|们)/g,'它');
  const opening=openIntent.exec(request);
  const teaching=teachIntent.test(lesson);
  const subject=opening ? request.slice(opening[0].length).replace(/^[，,]/,'').split(/[,，。；;]|然后|顺便|并且|并详|并讲/)[0] : words;
  const compact=subject.replace(/(?:的)?(?:三维|3d)?模型|^(?:一下|一下子)|(?:吧|好吗|可以吗|谢谢)$/g,'');
  const requestedPage=subject.replace(/^(?:我想|我要|带我|我们)?(?:做|试试|体验|开)(?:一个|一下|一项|下)?/,'').replace(/(?:吧|好吗|谢谢)$/,'').replace(/试验$/,'实验');
  const page=voicePages.find(([, ...names])=>names.includes(requestedPage));
  if(page) return {type:'page',key:page[0]};
  // Resolve recognizer homophones only within an explicit navigation request.
  let target=opening || awaitingChoice || addressed ? compact.replace(/荷塘挺|荷塘体/g,'核糖体').replace(/[叶夜业][立利粒绿律][体]/g,'叶绿体').replace(/正和细胞/g,'真核细胞').replace(/元和细胞|圆核细胞/g,'原核细胞') : compact;
  if(opening && context.focus==='线粒体' && /^一[立粒利]体$/.test(target))target='叶绿体';
  const options=[];
  for(const [id,...names] of voiceModels){
    const seen=new Set();
    for(const name of names){
      const at=target.indexOf(name);
      const label=subjectFor(id,name) || name;
      if(at<0 || seen.has(label))continue;
      seen.add(label);
      options.push({type:'model',id,name:label,at});
      if(!pairedSubjects[id])break;
    }
  }
  options.sort((a,b)=>a.at-b.at);
  const bare=voiceModels.some(([, ...names])=>names.includes(target.replace(/^那|呢$/g,'')));
  if (!opening && specificQuestion.test(words)) return null;
  if(options.length && (opening || bare)){
    const mixed=options.some(item=>item.id!==options[0].id);
    if(mixed || (options.length>1 && /还是|或者/.test(target)))return {type:'clarify',options};
    return {...options[0],name:options.length===1?options[0].name:'',detail:teaching || detailWords.test(words),followup:specificQuestion.test(words)};
  }
  if(generalGuide.test(lesson)) return {type:'guide'};
  if(opening && (addressed || /模型|模型馆/.test(compact)) && !specificQuestion.test(words)) return {type:'unknown'};
  return null;
}

function modelNotes() {
  if(!courseMode) return null;
  const doc=$('course').contentDocument;
  const id=doc?.querySelector('[data-model][aria-current=true]')?.dataset.model;
  if(!id || doc.querySelector('#cmError:not([hidden])')) return null;
  return {id, title:doc.querySelector('#cmTitle').textContent.trim(),
    summary:doc.querySelector('#cmSummary').textContent.trim(),
    points:Array.from(doc.querySelectorAll('#cmPoints li'),item=>item.textContent.trim())};
}
function modelGuide(notes,detail) {
  if(pairedSubjects[notes.id]?.includes(focusName)){
    const parts=subjectGuides[focusName];
    return '现在看'+focusName+'。'+(detail?parts.join('\n\n'):parts[0]);
  }
  if(!detail) return '现在看到的是「'+notes.title+'」。'+notes.summary+' 你可以接着说“详细讲讲它的结构”。';
  if(notes.id==='prokaryote-eukaryote') return [
    '先看模型左侧的原核细胞。它的 DNA 集中在拟核区，周围没有核膜。再看右侧的真核细胞，遗传物质位于核膜包围的细胞核内。',
    '接着找核糖体。左侧标出的 70S 核糖体和右侧细胞质中的 80S 核糖体都能合成蛋白质。这说明原核细胞虽然没有细胞核，仍然具备合成蛋白质所需的结构。',
    '最后比较两侧的内部空间。真核细胞用内膜把不同反应分到不同区域。观察这组模型时，可以先问自己：哪一侧的 DNA 与细胞质之间隔着核膜？'
  ].join('\n\n');
  return '我们一起看「'+notes.title+'」。'+notes.summary+'\n\n'+notes.points.map((p,i)=>'观察'+['一','二','三','四','五'][i]+'：'+p.replace(/[。；;]$/,'')+'。').join('\n');
}

// Resolve only when the requested frame and its course content are ready.
async function openVoicePage(key,seq) {
  const [, , path]=route(key);
  const modelId=key.startsWith('models/') ? new URL(path,location.origin).searchParams.get('model') : null;
  if(modelId && view===key && modelNotes()?.id===modelId) return;
  const frame=$('course');
  const controller=new AbortController();
  pendingMove=controller;
  try {
    const loaded=path ? new Promise((resolve,reject)=>{
      const finish=()=>{
        clearTimeout(timer);
        frame.removeEventListener('load',onLoad);
        controller.signal.removeEventListener('abort',onAbort);
      };
      const onAbort=()=>{finish();reject(new Error('导航已取消'));};
      const onLoad=()=>{
        const doc=frame.contentDocument;
        if(!doc || doc.URL==='about:blank') return;
        const actual=new URL(doc.URL);
        if(actual.pathname!==new URL(path,location.origin).pathname) return;
        if(modelId && actual.searchParams.get('model')!==modelId) return;
        if(modelId && actual.searchParams.get('focus')!==new URL(path,location.origin).searchParams.get('focus')) return;
        finish();
        if(doc.querySelector('#cmError:not([hidden])') || (modelId && modelNotes()?.id!==modelId)) reject(new Error('模型未能载入，请重试'));
        else resolve();
      };
      const timer=setTimeout(()=>{finish();reject(new Error('学习页面加载超时，请重试'));},15000);
      frame.addEventListener('load',onLoad);
      controller.signal.addEventListener('abort',onAbort,{once:true});
    }) : null;
    if(location.hash!=='#'+key) window.history.pushState(null,'','#'+key);
    navigate(true);
    if(loaded) { status('正在打开学习页面','thinking'); await loaded; }
    if(seq!==version) throw new Error('导航已取消');
  } finally {if(pendingMove===controller) pendingMove=null;}
}

function browserNarration(text,seq) {
  const synth=window.speechSynthesis;
  const voice=synth?.getVoices().find(v=>v.localService && /^zh(?:-|_)/i.test(v.lang));
  if(!voice) throw new Error('本机中文朗读不可用，讲解已显示在对话中');
  const sentences=text.match(/[^。！？\n]+[。！？]?/g)||[text];
  function next(index){
    if(seq!==version)return;
    if(index===sentences.length){status(ready());return;}
    const utterance=new SpeechSynthesisUtterance(sentences[index]);
    utterance.voice=voice;utterance.lang=voice.lang;
    utterance.onstart=()=>{if(seq===version)status('Jarvis 正在说话，可以插话','speaking');};
    utterance.onend=()=>next(index+1);
    utterance.onerror=()=>{if(seq===version)status('本机朗读中断，讲解已显示在对话中');};
    synth.speak(utterance);
  }
  next(0);
}
async function narrate(reply,seq) {
  if(!closeMic || seq!==version)return;
  const spoken=reply.replace(/[*`#]/g,'');
  status('正在准备朗读','preparing');
  try {
    const wav=await fetch('/speak',{method:'POST',headers:{'X-Dock-Key':document.querySelector('[name=dock-key]').content},body:JSON.stringify({text:spoken})});
    if(!wav.ok)throw Error('朗读失败');
    const blob=await wav.blob();
    if(seq!==version)return;
    const track=speechLevelTrack(await blob.arrayBuffer());
    if(seq!==version)return;
    playbackLevel=track;
    player.src=URL.createObjectURL(blob);
    player.onended=()=>{if(seq===version)status(ready(),'listening');};
    await player.play();
    if(seq===version)status('Jarvis 正在说话，可以插话','speaking');
  } catch(e) {
    if(seq===version)browserNarration(spoken,seq);
  }
}
function currentLabReading() {
  if(view==='frap' && selected){
    return 'FRAP 当前纵轴是'+(frapMode==='recovery'?'自身恢复百分比':'荧光强度')+'。当前曲线'+frapCurveText(selected)+'。'+(previousFrapCurve?'上一次曲线'+frapCurveText(previousFrapCurve)+'。':'');
  }
  if(view==='transport'){
    const doc=$('course').contentDocument, preview=doc?.getElementById('lsnPreviewResult');
    if(!preview || doc.getElementById('cmLesson')?.hidden)return '';
    const graded=doc.querySelector('#cmLesson .cm-lsn-result:not([hidden])');
    if(preview.hidden && !graded)return '';
    const value=id=>doc.getElementById(id).textContent.trim();
    const result=preview.hidden?graded.querySelector('strong').textContent:value('lsnPreviewRate');
    const observation=preview.hidden?graded.querySelector('p').textContent:value('lsnPreviewObservation');
    return '跨膜运输。ATP 供应 '+value('lsnAtpOut')+'，钠离子梯度 '+value('lsnGradientOut')+'，'+
      (doc.getElementById('lsnInhibitor').checked?'已加入':'未加入')+'抑制剂。钠钾泵的模型相对速率为 '+result.replace(/\s*相对速率$/,'')+'。'+observation;
  }
  return measurement.reading();
}

function runVoiceExperiment(key,actions) {
  if(key==='frap'){
    const params={fraction:Number($('fraction').value),rate:Number($('rate').value)};
    for(const {field,value} of actions)if(Object.hasOwn(params,field))params[field]=value;
    runFrap(params.fraction,params.rate,true);
  }else if(key==='transport'){
    const doc=$('course').contentDocument;
    if(doc?.getElementById('cmLesson')?.hidden)doc.getElementById('cmLearnEntry')?.click();
    doc?.querySelector('#cmLesson [data-stage="2"]')?.click();
    const atp=doc?.getElementById('lsnAtp'),gradient=doc?.getElementById('lsnGradient');
    const inhibitor=doc?.getElementById('lsnInhibitor'),run=doc?.querySelector('[data-act="preview-rate"]');
    if(!atp || !gradient || !inhibitor || !run)return '跨膜运输实验尚未就绪，本次参数未调整。';
    for(const {field,value} of actions){
      if(field==='inhibitor'){
        inhibitor.checked=value;
        inhibitor.dispatchEvent(new Event('change',{bubbles:true}));
      }else if(field==='atp' || field==='gradient'){
        const slider=field==='atp'?atp:gradient;
        slider.value=value;
        slider.dispatchEvent(new Event('input',{bubbles:true}));
      }
    }
    run.click();
    doc.getElementById('lsnPreviewResult').scrollIntoView({block:'center'});
  }else{
    const issue=measurement.apply(actions);
    if(issue)return issue;
  }
  return currentLabReading();
}
function activeObservation(){
  const model=view.startsWith('models') && modelNotes()?.id;
  return observations[model?'models/'+model:view];
}
async function tutorAnswer(question,sources) {
  const {samples,...curve}=selected||{};
  const doc=courseMode ? $('course').contentDocument : null;
  const notes=modelNotes();
  const reading=currentLabReading();
  let material=reading ? reading+(!$('measurement').hidden?$('measureNote').textContent:'') :
    notes ? [notes.summary,...notes.points].join('。') : doc?.querySelector('#tbChapterOverview,#body')?.textContent.trim() || '';
  if (courseMode && !$('structureGuide').hidden) {
    material = '当前模型：' + focusName + '。选中的结构与画面说明：' + $('structureGuide').innerText;
  }
  if(!$('measurement').hidden)material+='\n'+measurement.pictureContext();
  const observation=activeObservation();
  const knowledge=[observation?.[1],...sources.map(teachingText)].filter(Boolean).join('\n');
  try{
    return await post('/ask',JSON.stringify({question,curve,history,topic:focusName ? learningTopic+'（当前讲解对象：'+focusName+'）' : learningTopic,material,knowledge}));
  }catch(error){
    const source=sources[0];
    const explanation=source?.summary || (source && teachingText(source).split('\n')[1]) || observation?.[1] || notes?.summary;
    if(!explanation)throw error;
    return [explanation,reading].filter(Boolean).join('\n\n');
  }
}
async function ask(question){
  interrupt();
  const seq=version;
  line('你',question);
  const request=question.trim().replace(wakeName,'');
  const steps=procedureAnswer(view,request);
  const control=steps ? null : labCommand(request,view);
  let pictureAnswer=!steps && !control && (view==='frap' && selected ? frapComparisonAnswer(request,selected,previousFrapCurve,frapMode) :
    !$('measurement').hidden && measurement.pictureAnswer(request));
  if(view==='frap' && pictureAnswer){
    const fraction=$('fraction').valueAsNumber, rate=$('rate').valueAsNumber;
    if(fraction!==selected.mobileFraction || rate!==selected.exchangeRate){
      if($('experiment').checkValidity()){
        runFrap(fraction,rate,true);
        pictureAnswer='已用调整后的参数运行。'+frapComparisonAnswer(request,selected,previousFrapCurve,frapMode);
      }else pictureAnswer='新参数还不能运行。可移动比例可选 0 到 100%，每档 10%；交换速度可选 25 到 200%，每档 25%。';
    }
  }
  const lesson=steps || control || pictureAnswer ? null : slideIntent(request,view);
  const intent=steps ? {type:'procedure'} : lesson ? {type:'slides'} : control ? {type:'lab-control'} : voiceIntent(question,choiceUntil>Date.now(),{
    choices:offeredModels, modelId:modelNotes()?.id, focus:focusName
  });
  choiceUntil=0;
  offeredModels=[];
  const pace=questionPace(question,history.findLast(turn=>turn.role==='user')?.content);
  const readingQuestion=question.trim().replace(wakeName,'').replace(/[，,。？！?!\s]/g,'');
  status('正在根据你的问题组织回答','thinking',pace);
  try{
    let reply,source,showReference=false;
    if(intent?.type==='pause'){
      line('Jarvis','已暂停讲解。');
      status(ready());return;
    }
    if(steps){
      reply=steps;
    }else if(pictureAnswer){
      reply=pictureAnswer;
    }else if(lesson?.kind==='range'){
      reply=chapterLabel(lesson.chapter)+'共有 '+chapters[lesson.chapter].pages+' 页，请指定这个范围内的 PDF 页码。';
    }else if(lesson?.kind==='open' || lesson?.kind==='specified'){
      const target=lesson.source || citedSlide;
      if(target){
        await openVoicePage(slideRoute(target),seq);
        if($('slideReader').dataset.page!==target.chapter+'/'+target.page)throw new Error('学习页未能打开，请重试。');
        if(seq!==version)return;
        citedSlide=target;
        reply='已打开'+sourceLabel(target)+'。';
      }else reply='你希望看哪一页？可以先问一个课件里的问题，例如“钠钾泵为什么需要 ATP”。';
    }else if(lesson?.kind==='library'){
      await openVoicePage('slides',seq);
      reply='已打开课堂课件，可以选择第二至第六章和第十一章。';
    }else if(lesson?.source){
      source=lesson.source;
      if(source.chapter===11 && source.page===57 && readingQuestion==='膝跳反射中轻叩髌腱为什么会让小腿向前踢')
        reply=source.summary;
      if(lesson.kind==='pump' && /^(?:请问)?(?:钠钾泵|钠钾交换泵|这个泵|它)?(?:为什么|为何|为啥)(?:要|需要|消耗|依赖)(?:消耗)?(?:atp|能量)(?:呢|吗)?$/i.test(readingQuestion)){
        reply=source.summary;
        if(view==='transport')reply+=' '+(currentLabReading() || '这次实验还没有显示运输速率，可以先调节 ATP 供应并自由试算。');
      }
    }else if(intent?.type==='lab-control'){
      if(control.error)reply='本次参数未调整。'+control.error;
      else {
        if(view!==control.key || (control.key==='transport' && modelNotes()?.id!=='transport'))await openVoicePage(control.key,seq);
        if(seq!==version)return;
        reply=runVoiceExperiment(control.key,control.actions);
      }
    }else if(intent?.type==='wake' || intent?.type==='clarify' || intent?.type==='unknown'){
      choiceUntil=Date.now()+60000;
      if(intent.type==='wake')reply='我在。想看哪个模型？';
      if(intent.type==='clarify'){
        offeredModels=intent.options;
        reply='你想先看哪一个？'+offeredModels.map((m,i)=>(i+1)+'、'+m.name).join('；')+'。可以直接说“第一个”。';
      }
      if(intent.type==='unknown')reply='我没有找到对应的模型。你可以说“原核细胞”“线粒体”，或者“打开模型馆”。';
    }else if(intent?.type==='guide' && courseMode && !$('structureGuide').hidden){
      reply='你选中的是'+$('structureGuide').querySelector('h3').textContent+'。'+$('structureGuide').querySelector('p').textContent;
    }else if(intent?.type==='model'){
      const cellRoute = Array.from(cellPages).find(([,cell]) => cell.name === intent.name)?.[0];
      await openVoicePage(cellRoute || 'models/'+intent.id,seq);
      if(seq!==version)return;
      const notes=modelNotes();
      if(!notes || notes.id!==intent.id)throw new Error('当前模型尚未就绪，请重试');
      focusName=subjectFor(notes.id,intent.name || '');
      $('selection').textContent=focusName?'正在讲解 · '+focusName:'当前学习 · '+learningTopic;
      if(!intent.followup)reply=modelGuide(notes,intent.detail);
    }else if(intent?.type==='page'){
      await openVoicePage(intent.key,seq);
      if(seq!==version)return;
      reply='已打开'+route(intent.key)[1]+'。';
    }else if(currentLabReading() && (/^(?:请|帮我)?(?:解读|解释|比较|读出|读一下|讲讲|讲解|说说|看一下)(?:一下)?(?:现在|当前|本次|这次|两组|两次)?(?:的)?(?:实验)?(?:读数|结果|数据|对照)$/.test(readingQuestion) || observationLabs[view]?.question?.test(readingQuestion))){
      reply=currentLabReading();
    }
    const wantsReference=/哪一?页|第几页|课件页码|哪一?章|出处|课件来源/.test(request);
    if(wantsReference && (!lesson || lesson.source && ['pump','topic'].includes(lesson.kind))){
      source=source || findKnowledge(request)[0] || citedSlide;
      if(source){reply=(source.summary || teachingText(source).split('\n')[1])+'\n\n课程出处：'+sourceLabel(source)+'。';showReference=true;}
    }
    const observation=activeObservation();
    if(!reply && observation && request===observation[0])
      reply=[observation[1],currentLabReading()].filter(Boolean).join('\n\n');
    if(!reply){
      const currentPair=pairedSubjects[modelNotes()?.id];
      if(!intent && currentPair && !/(?:它|两者|二者|相比|对比|区别|不同|比较|不讲|别讲|不要)/.test(question)){
        const named=currentPair.filter(name=>question.includes(name));
        if(named.length===1){
          focusName=named[0];
          $('selection').textContent='正在讲解 · '+focusName;
        }
      }
      const hits=findKnowledge(request);
      const continuation=/^(那|它|这样|这时|如果|举个例子|继续|再讲|为什么会这样|能再)/.test(request);
      const prior=continuation && answerView===view ? citedSlide:null;
      const sources=[source,...hits,prior,slideFromRoute(view)].filter(Boolean);
      const unique=sources.filter((s,i)=>sources.findIndex(other=>slideRoute(other)===slideRoute(s))===i).slice(0,3);
      source=unique[0];
      reply=await tutorAnswer(question,unique);
    }
    if(seq!==version)return;
    history=[...history,{role:'user',content:question},{role:'assistant',content:reply}].slice(-6);
    if(source){citedSlide=source;answerView=view;}
    line('Jarvis',reply,showReference?source:null);
    status(ready());
    await narrate(reply,seq);
  }catch(e){if(seq===version)status(e.message);}
}
const questionField = $('question');
function askExample(question){
  $('voice').scrollIntoView({block:'nearest'});
  ask(question);
}
$('biologyExamples').addEventListener('click',event=>{
  const button=event.target.closest('button');
  if(button)askExample(button.textContent);
});
$('biologyQuestion').onclick=()=>askExample($('biologyQuestion').textContent);
const questionForm = $('ask');
const sendQuestion = questionForm.querySelector('button');
const questionHint = $('questionHint');
const typingHint = questionHint.textContent;
const draftKey = 'dock.questionDraft';
let choosingCandidate = false;
function updateSendButton() {
  sendQuestion.disabled = choosingCandidate || !questionField.value.trim();
}
function saveQuestionDraft() {
  if (choosingCandidate) return;
  try {
    if (questionField.value) sessionStorage.setItem(draftKey, questionField.value);
    else sessionStorage.removeItem(draftKey);
  } catch { /* Text entry still works when browser storage is unavailable. */ }
}
function showComposition(active) {
  choosingCandidate = active;
  questionForm.classList.toggle('composing', active);
  questionHint.textContent = active ? '正在选词 · 选好后再发送' : typingHint;
  updateSendButton();
}
questionField.addEventListener('compositionstart', () => showComposition(true));
questionField.addEventListener('compositionend', () => {
  showComposition(false);
  saveQuestionDraft();
});
questionField.addEventListener('input', event => {
  updateSendButton();
  if (!event.isComposing) saveQuestionDraft();
});
window.addEventListener('pagehide', saveQuestionDraft);
window.addEventListener('pageshow', event => {
  try {
    const saved = sessionStorage.getItem(draftKey);
    if (saved !== null || event.persisted) questionField.value = saved ?? '';
  } catch { /* Preserve the browser's current field value. */ }
  showComposition(false);
});
questionField.addEventListener('keydown', event => {
  if (event.key !== 'Enter' || event.shiftKey) return;
  // Let the IME handle candidate selection, including Windows ProcessKey events.
  if (choosingCandidate || event.isComposing || event.keyCode === 229) return;
  event.preventDefault();
  if (!event.repeat && !sendQuestion.disabled) questionForm.requestSubmit();
});
questionForm.onsubmit = event => {
  event.preventDefault();
  const text = questionField.value.trim();
  if (choosingCandidate || !text) return;
  questionField.value = '';
  saveQuestionDraft();
  updateSendButton();
  questionField.focus({ preventScroll: true });
  ask(text);
};
async function start(){
  if(opening||closeMic)return;opening=true;status('正在连接麦克风');
  try{
    closeMic=await listen(()=>{interrupt();status('正在听你说','hearing');},async pcm=>{
      const seq=version;
      const controller=new AbortController();
      pendingTranscript=controller;
      const timer=setTimeout(()=>controller.abort(),20000);
      status('正在本机转写','transcribing');
      try{
        const text=await post('/listen',pcm,controller.signal);
        if(seq===version){
          pendingTranscript=null;
          if(text)ask(text);else status(ready(),'listening');
        }
      }catch(error){
        if(seq===version)status(controller.signal.aborted?'本机转写超时，请再说一次':error.message+'，请再说一次');
      }finally{
        clearTimeout(timer);
        if(pendingTranscript===controller)pendingTranscript=null;
      }
    },()=>{disconnect();status('麦克风已断开，请重新连接');},level=>{micLevel=level;});
    localStorage.setItem('dock.auto','yes');$('consent').hidden=true;$('mute').hidden=false;status(ready(),'listening');
  }catch(e){status('麦克风连接失败 · '+e.message);$('consent').hidden=false;}
  finally{opening=false;}
}
function disconnect(){interrupt();closeMic?.();closeMic=null;micLevel=0;$('mute').hidden=true;$('consent').hidden=false;status(ready());}
function stop(){localStorage.removeItem('dock.auto');disconnect();}
$('allow').onclick=start;$('mute').onclick=stop;
$('allow').disabled=false;
window.addEventListener('pagehide',()=>{interrupt();closeMic?.();});
if(localStorage.getItem('dock.auto')==='yes')start();

// Static, seeded optical illustrations. Only the VoiceDock core needs a frame loop.
function renderSpecimen(canvas) {
  const width = canvas.clientWidth, height = canvas.clientHeight;
  if (!width || !height) return;
  const ratio = Math.min(window.devicePixelRatio, 2);
  canvas.width = Math.round(width * ratio);
  canvas.height = Math.round(height * ratio);
  const c = canvas.getContext('2d');
  c.scale(ratio, ratio);
  const tau = Math.PI * 2;
  let seed = 2387;
  function random() {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  function trace(count, point, color, weight = 1) {
    c.beginPath();
    for (let i = 0; i <= count; i++) {
      const [x, y] = point(i / count);
      if (i) c.lineTo(x, y); else c.moveTo(x, y);
    }
    c.strokeStyle = color;
    c.lineWidth = weight;
    c.stroke();
  }
  function dot(x, y, radius, color) {
    c.fillStyle = color;
    c.beginPath(); c.arc(x, y, radius, 0, tau); c.fill();
  }
  function glow(x, y, size, color) {
    const light = c.createRadialGradient(x,y,0,x,y,size);
    light.addColorStop(0,color); light.addColorStop(1,'transparent');
    c.fillStyle = light; c.fillRect(x-size,y-size,size*2,size*2);
  }
  function shell(rx, ry, phase, color, count) {
    for (let i=0; i<count; i++) {
      const layer=i/count;
      trace(160,t=>{
        const a=t*tau, ripple=1+.034*Math.cos(3*a+phase)+.055*Math.sin(2*a-.3);
        const fold=1-.16*layer + .036*Math.sin(5*a+layer*8+phase);
        return [rx*ripple*fold*Math.cos(a),ry*ripple*fold*Math.sin(a)];
      },color,i%7===0?.9:.4);
    }
  }
  function mitochondrion(x,y,size,tilt) {
    c.save(); c.translate(x,y); c.rotate(tilt); c.scale(size,size);
    glow(0,0,35,'rgba(236,166,107,.14)');
    shell(36,14,2,'rgba(255,198,144,.53)',7);
    for (let k=0; k<9; k++) {
      const base=(k-4)*6.4, side=k%2 ? -1 : 1;
      const extent=10*Math.sqrt(1-(base/36)**2);
      for(let edge=0;edge<3;edge++){
        trace(44,t=>[base+3.4*Math.sin(t*Math.PI*2)+edge*.5,
          side*(extent-(1-Math.cos(t*tau))*extent*.83)],
          'rgba(255,185,139,.58)',.65);
      }
    }
    c.restore();
  }
  function nucleus(x,y,size) {
    c.save(); c.translate(x,y); c.scale(size,size); c.rotate(-.24);
    glow(0,0,59,'rgba(234,158,96,.45)');
    shell(42,34,.4,'rgba(255,209,161,.4)',16);
    for(let k=0;k<58;k++) {
      const a=random()*tau, b=random()*tau, r=12+random()*19;
      trace(50,t=>[r*Math.cos(a+t*4)*Math.sin(b+t*3),r*.75*Math.sin(a+t*4)],
        'rgba(255,190,125,.24)',.65);
    }
    glow(-6,1,12,'rgba(255,209,153,.85)');
    c.restore();
  }
  const art=canvas.dataset.art;
  c.translate(width/2,height/2);
  const scale=Math.min(width/180,height/85);
  c.scale(scale,scale);
  if(art==='mito'){mitochondrion(0,0,1.85,-.27);return;}
  if(art==='nucleus'){nucleus(0,0,1);return;}
  if(Object.hasOwn(observationLabs,art)){
    const lab=observationLabs[art];
    c.scale(.45,.45);c.translate(-165,-80);
    lab.draw(c,330,160,art==='diffusion'?8:lab.initial,lab.second.initial);
    return;
  }
  if(art==='osmosis'){
    for(const [x,r] of [[-42,13],[0,18],[50,23]]){
      glow(x,0,r*1.5,'rgba(94,225,207,.30)');
      trace(90,t=>[x+r*Math.cos(t*tau),r*Math.sin(t*tau)],'#77dad3',1.3);
    }
    return;
  }
  if(art==='fret'){
    for(const [x,color] of [[-36,'#73dfef'],[36,'#d4a2fe']]){
      dot(x,0,6,color);glow(x,0,23,x<0?'rgba(101,231,242,.4)':'rgba(203,141,255,.48)');
    }
    trace(100,t=>[-28+56*t,Math.sin(t*tau*3)*5],'#b2ccec',1.2);return;
  }
  if(art==='fibres'){
    for(let i=0;i<52;i++){
      const y=random()*70-35, angle=random()*2-1;
      trace(90,t=>[(t-.5)*170,y+Math.sin(t*4+i*.12)*12+(t-.5)*angle*62],
        i%4?'rgba(148,206,239,.41)':'rgba(248,193,152,.70)',.75);
    }
    return;
  }
  if(art==='frap'){
    for(let i=0;i<3;i++) {
      const x=(i-1)*52;
      glow(x,0,28,'rgba(80,229,208,.24)');
      for(let k=0;k<390;k++){
        const a=random()*tau, r=20*Math.sqrt(random());
        if(i && r<9 && random()>(i===1?.05:.60))continue;
        dot(x+Math.cos(a)*r,Math.sin(a)*r,.42+random()*.65,'rgba(155,251,225,.72)');
      }
    }
    return;
  }
  c.rotate(-.12);
  for(let side of [-1,1]){
    for(let i=-16;i<=16;i++){
      if(Math.abs(i)<3)continue;
      const x=i*5,y=side*(12+Math.sin(i*.3)*2);
      trace(3,t=>[x+Math.sin(t*5),y*(1-t*.82)],'rgba(184,171,248,.64)',1);
      dot(x,y,1.8,'#c1c1fc');
    }
    trace(50,t=>[side*(7+8*(t-.5)**2*4),-21+t*42],'#a398ea',6);
  }
  for(let i=0;i<7;i++)dot(Math.sin(i*2)*7,(i-3)*10,1.8,'#ffe7ae');
}
const artObserver = new ResizeObserver(entries => {
  for (const entry of entries) renderSpecimen(entry.target);
});
document.querySelectorAll('[data-art]').forEach(canvas=>artObserver.observe(canvas));
