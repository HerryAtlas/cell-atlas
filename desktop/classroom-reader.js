import {chapters,chapterLabel,slideFromRoute,sourceLabel} from './course-slides.js';
import {units,unitFor} from './classroom-units.js';
import {sourceText} from './classroom-text.js';
import {chapterArt,pumpArt} from './classroom-art.js';

const guides={
  2:'元素、水与生物大分子',3:'膜、细胞器与物质运输',4:'细胞周期、分裂与分化',
  5:'从糖酵解到氧化磷酸化',6:'从染色体到基因表达',11:'从受精和胚胎发育到神经与行为'
};
const figures={
  '2/17':'水分子的极性与分子间氢键', '2/47':'淀粉与糖原的链状结构','2/64':'膜脂在双层中的运动','2/91':'DNA 双螺旋中的反向平行链',
  '3/23':'细胞融合后，两种膜蛋白标记逐渐混合','3/57':'离子通道的关闭与开放状态','3/82':'内质网膜囊的电镜切面','3/98':'电镜下的线粒体与内膜嵴',
  '4/18':'显微图中的分裂后期，两组染色体移向相反的细胞极','4/27':'第一次减数分裂中同源染色体的分离',
  '5/64':'ATP 合成酶的跨膜结构','6/30':'同源染色体发生交叉互换后形成新的组合','6/43':'果蝇眼色杂交的后代分布','6/65':'复制叉两侧的前导链与滞后链','6/98':'核糖体翻译的起始、延伸与终止'
};
const labNames={osmosis:'渗透与细胞体积',frap:'FRAP 荧光漂白恢复',transport:'跨膜运输',diffusion:'细胞膜扩散',
  mitosis:'有丝分裂',microscopy:'显微镜观察','fret-lab':'FRET 荧光能量转移','models/ribosome':'核糖体',
  'models/membrane-mosaic':'细胞膜','models/mito-chloro':'线粒体与叶绿体','models/endomembrane':'内膜系统','models/cytoskeleton':'细胞骨架'};
const byId=id=>document.getElementById(id);
const hash=(ch,p)=>'#slides/'+ch+'/'+p;
function element(tag,text,cls){
  const node=document.createElement(tag);
  if(text)node.textContent=text;
  if(cls)node.className=cls;
  return node;
}
export function createClassroom(){
  const library=byId('slideChapters'),reader=byId('slideReader'),pick=byId('unitPick');
  let current=null;
  const images=new ResizeObserver(entries=>{
    for(const {target} of entries){
      if(!target.clientWidth)continue;
      if(target.dataset.classroomArt==='pump')pumpArt(target);
      else chapterArt(target,Number(target.dataset.classroomArt));
    }
  });
  const intro=element('div',null,'class-intro');
  intro.append(element('h1','课堂课件'),element('p','现代生命科学 · 第二至第六章、第十一章'));
  library.append(intro);
  for(const [id,book] of Object.entries(chapters)){
    const link=element('a',null,'class-card');link.href=hash(id,1);
    const art=element('canvas');art.dataset.classroomArt=id;art.setAttribute('aria-hidden','true');
    const copy=element('div');copy.append(element('small',chapterLabel(id)+(book.edition?' · '+book.edition:'')),element('h2',book.title),element('p',guides[id]));
    link.append(art,copy,element('span','↗','class-arrow'));library.append(link);images.observe(art);
    byId('chapterPick').add(new Option(chapterLabel(id)+' · '+book.title,id));
  }
  images.observe(byId('pumpCanvas'));
  images.observe(byId('classMark'));
  byId('chapterPick').onchange=e=>{location.hash=hash(e.target.value,1);};
  pick.onchange=()=>{location.hash=hash(current.chapter,pick.value);};
  byId('slideJump').onsubmit=e=>{
    e.preventDefault();const page=byId('slideNumber').valueAsNumber;
    if(current && Number.isInteger(page) && page>=1 && page<=chapters[current.chapter].pages)location.hash=hash(current.chapter,page);
  };
  function move(dir){
    const all=units[current.chapter],i=all.indexOf(unitFor(current.chapter,current.page));
    if(all[i+dir])location.hash=hash(current.chapter,all[i+dir][0]);
  }
  byId('slidePrev').onclick=()=>move(-1);
  byId('slideNext').onclick=()=>move(1);
  return function render(key){
    const active=key==='slides' || key.startsWith('slides/');
    byId('slides').hidden=!active;
    if(!active)return;
    current=slideFromRoute(key);
    library.hidden=Boolean(current);reader.hidden=!current;
    byId('classBack').href=current?'#slides':'#home';
    byId('classBack').textContent=current?'←　课堂课件':'←　探索总览';
    if(!current)return;
    const {chapter,page}=current,book=chapters[chapter],all=units[chapter];
    const unit=unitFor(chapter,page),index=all.indexOf(unit);
    const [start,title,lead,note,lab]=unit,end=(all[index+1]?.[0]||book.pages+1)-1;
    byId('chapterPick').value=chapter;
    pick.replaceChildren(...all.map(([n,t])=>new Option(t,n)));
    pick.value=start;
    const pump=chapter===3 && page===66;
    const focus=current.summary && page!==start;
    byId('classChapter').textContent=chapterLabel(chapter)+'  /  '+book.title+(book.edition?' · '+book.edition:'');
    byId('slideHeading').textContent=focus?current.title:title;
    byId('classLead').textContent=focus?current.summary:lead;
    const mark=byId('classMark');mark.dataset.classroomArt=chapter;chapterArt(mark,chapter);
    byId('classNote').textContent=note;
    byId('pumpPlate').hidden=!pump;
    const selectedFig=figures[chapter+'/'+page]?page:all[index][0];
    const figure=figures[chapter+'/'+selectedFig];
    const plate=byId('classFigure'),photo=byId('classPhoto');
    plate.hidden=pump || !figure;
    if(!plate.hidden){
      photo.alt=figure;photo.src='/slides/'+chapter+'/figure-'+selectedFig+'.jpg';
      byId('photoLabel').textContent=figure+' · PDF 第 '+selectedFig+' 页';
    }else photo.removeAttribute('src');
    const action=byId('classLab');action.hidden=!lab;
    if(lab){action.href='#'+lab;action.textContent=(lab.startsWith('models/')?'观察模型 · ':'进入实验 · ')+labNames[lab]+'　↗';}
    const ref=byId('classSource');ref.href='/slides/'+chapter+'/'+page+'.jpg';ref.textContent='核对来源 · PDF 第 '+page+' 页 ↗';ref.setAttribute('aria-label',sourceLabel(current)+'，在新标签页核对');
    byId('unitRange').textContent=start===end?'':'主题对应 PDF 第 '+start+'–'+end+' 页';
    const more=byId('classText'),paragraphs=sourceText[chapter][page-1];
    more.open=false;more.hidden=!paragraphs;
    byId('classExtract').textContent=paragraphs;
    const contents=byId('unitContents');contents.hidden=page!==1;
    if(!contents.hidden)contents.replaceChildren(...all.slice(1).map(([p,label])=>{
      const a=element('a');a.href=hash(chapter,p);a.append(element('span',label),element('small','p. '+p));return a;
    }));
    byId('slideNumber').value=page;byId('slideNumber').max=book.pages;
    byId('slideCount').textContent='/ '+book.pages;
    byId('slidePrev').disabled=index===0;byId('slideNext').disabled=index===all.length-1;
    reader.dataset.page=chapter+'/'+page;
  };
}
