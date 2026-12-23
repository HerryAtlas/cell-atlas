import { phases, objectives } from './observation-labs.js';
import { assays } from './measurement.js';
export const voiceLabs = {
  ...assays,
  frap:{aliases:['frap实验','frap实验台','荧光漂白恢复实验','光漂白恢复实验'],example:'把可移动比例调到百分之六十，再把交换速度调到百分之五十'},
  transport:{aliases:['跨膜运输实验','跨膜运输互动课','跨膜运输导学','钠钾泵实验'],example:'把能量供应调到百分之八十，再把钠离子梯度调到百分之五十'}
};
const digit = '零一二三四五六七八九';
const numberToken = /^[-负]?(?:\d+(?:\.\d+)?|[零〇一二两三四五六七八九十百]+(?:点[零〇一二两三四五六七八九]+)?)/;
const change = /^(?:的)?(?:数值|数目|数量|数)?(?:(?:增加|降低|提高|升|降)(?:到|至)|(?:设置|设定|调整|调节|切换|更换|推进|切|换|改|调|设)(?:成|为|到|至|上)?)/;
const filler = /^(?:(?:[，,、；;。！!]|接下来|然后|接着|同时|并且|再|并|先|请|麻烦|帮我|给我|把|将))+/;
const reading = /^(?:(?:根据|结合)(?:当前|现在|这个|眼前)?的?(?:实验)?(?:视野|结果|读数|现象|数据)(?:给我)?(?:讲解|讲讲|解释)(?:一下)?|(?:讲解|讲讲|解读|解释|说说|比较|看看)(?:一下)?(?:当前|现在|这个|两组|眼前|刚才)?的?(?:实验)?(?:视野|结果|读数|现象|数据|对照))/;
const labNames = Object.entries(voiceLabs).flatMap(([key,lab]) =>
  lab.aliases.map(name=>({key,name}))).concat([{key:'frap',name:'frap'},{key:'fret-lab',name:'fret'},{key:'transport',name:'跨膜运输'}]).sort((a,b)=>b.name.length-a.name.length);

function spokenNumber(token) {
  const s=token.replace('负','-').replaceAll('两','二').replaceAll('〇','零');
  if(/^-?\d/.test(s))return Number(s);
  const [integer, fraction='']=s.replace('-','').split('点');
  let value=0, unit=0;
  for(const char of integer){
    if(char==='十' || char==='百'){
      value+=(unit || 1)*(char==='十'?10:100);unit=0;
    }else unit=unit*10+digit.indexOf(char);
  }
  const decimal=Array.from(fraction,c=>digit.indexOf(c)).join('');
  return (s.startsWith('-')?-1:1)*(value+unit+Number('0.'+decimal));
}

// Each rule consumes exactly one imperative and returns its unconsumed tail.
// The caller validates the whole utterance before touching the page.
const numericControls = {
  frap:[
    {name:/^(?:可移动比例|可动比例|移动比例)/,field:'fraction',percent:true,min:0,max:100,step:10,hint:'可移动比例为 0–100%，每档 10%。'},
    {name:/^(?:相对)?交换(?:速度|速率)/,field:'rate',percent:true,min:25,max:200,step:25,hint:'交换速度为 25–200%，每档 25%。'}
  ],
  transport:[
    {name:/^(?:atp|能量)(?:的)?(?:供应量|供应|供给)?/i,field:'atp',percent:true,min:0,max:100,step:5,hint:'ATP 供应为 0–100%，每档 5%。'},
    {name:/^(?:钠离子|钠|na\+?)?(?:浓度)?梯度(?:相对充足度)?/i,field:'gradient',percent:true,min:0,max:100,step:5,hint:'钠离子梯度为 0–100%，每档 5%。'}
  ],
  osmosis:[
    {name:/^(?:外液|细胞外液|胞外|细胞外)(?:的)?(?:渗透)?浓度/,field:'x',unit:/^(?:毫渗摩尔每千克|mosm\/kg)/i,hint:'外液渗透浓度可设为 180–450 mOsm/kg，每档 10。'}
  ],
  'fret-lab':[
    {name:/^(?:(?:供体与受体|供体和受体|供受体|分子)(?:之间|间)?(?:的)?)?距离/,field:'x',unit:/^(?:纳米|nm)/i,hint:'距离可设为 2–10 nm，每档 0.25 nm。'}
  ],
  microscopy:[
    {name:/^(?:物镜(?:倍率|倍数)?|倍率)/,field:'x',unit:/^(?:倍物镜|倍|×)/, convert:n=>objectives.indexOf(n),hint:'物镜可选 4、10 或 40 倍。'},
    {name:/^(?:焦面偏移|焦距偏移|焦面|焦距)/,field:'extra',unit:/^(?:微米|[μµu]m)/i,hint:'焦面偏移可设为 −6 到 6 微米的整数。'}
  ],
  mitosis:[
    {name:/^(?:亲代(?:细胞)?(?:的)?染色体|染色体)(?:数量|数目|数)?/,field:'extra',unit:/^条/,hint:'亲代染色体数可选 2、4 或 6 条。'}
  ],
  diffusion:[
    {name:/^(?:细胞外液|细胞外|外液|胞外)(?:的)?浓度/,field:'x',unit:/^(?:毫摩尔每升|毫摩尔每公升|mmol\/l)/i,hint:'外液浓度可设为 0 到 10 mmol/L 的整数。'},
    {name:/^(?:细胞膜|膜)?(?:的)?通透性/,field:'extra',unit:/^(?:微米每秒|[μµu]m\/s)/i,hint:'膜通透性范围为 0 到 4 μm/s，每档 0.5。'}
  ]
};
function action(text,key,explicitObject) {
  const consume=(match,operation)=>({operation,tail:text.slice(match[0].length)});
  let m=/^(?:当前值|当前状态|当前结果|这组|这一组)?(?:设为|设成|作为|记为|保存为|记录为)对照/.exec(text);
  if(m)return Object.hasOwn(assays,key)?consume(m,{field:'pin'}):{error:'这个实验没有设置对照的控件。'};
  if(key==='transport'){
    m=/^(加入|添加|启用|打开|取消|移除|去掉|关闭)(?:泵)?抑制剂/.exec(text);
    if(m)return consume(m,{field:'inhibitor',value:['加入','添加','启用','打开'].includes(m[1])});
  }
  if(key==='frap' || key==='transport'){
    m=/^(?:运行(?:一次)?(?:新实验|实验|模拟)?|试算(?:一下)?)/.exec(text);
    if(m)return consume(m,{field:'run'});
  }
  m=reading.exec(text);
  if(m)return consume(m,{field:'read'});
  if(key==='microscopy'){
    m=/^(?:自动对焦|重新对焦|对焦|调清楚|调清晰|调到清晰|调准焦距|调焦到清晰)(?:一点|一些)?/.exec(text);
    if(m)return consume(m,{field:'extra',value:0});
    m=/^(?:换成|换上|换到|切到|切换到)(\d+|[一二四十]+)倍物镜/.exec(text);
    if(m)text='物镜换成'+m[1]+'倍'+text.slice(m[0].length);
  }
  if(key==='mitosis'){
    m=/^(?:(?:有丝)?分裂阶段|阶段)?(?:推进|切换|快进|调|换|改|设|回|退|进入|切)(?:到|至|为|成)?(胞质分裂完成|前期|中期|后期|末期)/.exec(text);
    if(m)return consume(m,{field:'x',value:phases.indexOf(m[1])});
    m=/^(?:进入|推进到|退回到|回到|切换到|切到|换到)?(下|上)一(?:个阶段|阶段|期)/.exec(text);
    if(m)return consume(m,{field:'x',delta:m[1]==='下'?1:-1});
  }
  for(const rule of numericControls[key]){
    const label=rule.name.exec(text);
    if(!label)continue;
    let tail=text.slice(label[0].length);
    const verb=change.exec(tail);
    if(!verb && !(numberToken.test(tail) || (rule.percent && tail.startsWith('百分之')))){
      return explicitObject?{error:rule.hint+'请再说一次参数名和目标值。'}:null;
    }
    if(verb)tail=tail.slice(verb[0].length);
    if(rule.percent)tail=tail.replace(/^百分之/,'');
    const num=numberToken.exec(tail);
    if(!num)return {error:rule.hint+'请再说一次参数名和目标值。'};
    const raw=spokenNumber(num[0]), value=rule.convert?rule.convert(raw):raw;
    const range=rule.min!==undefined?rule:rule.field==='x'?assays[key]:assays[key].second;
    if(value<range.min || value>range.max || !Number.isInteger((value-range.min)/range.step))return {error:rule.hint};
    tail=tail.slice(num[0].length).replace(rule.percent?/^[%％]/:rule.unit,'');
    return {operation:{field:rule.field,value},tail};
  }
  return null;
}

export function labCommand(raw,current) {
  let text=raw.trim().toLowerCase().replace(/\s/g,'').replace(/试验/g,'实验');
  const nav=/^(?:(?:请|帮我|带我|我想|我要|先|麻烦|给我|去))*(?:打开|开|进入|做|看|试试|体验)(?:一下|一个|一项)?/.exec(text);
  if(nav && text.slice(nav[0].length).startsWith('far实验')){
    // The recognizer sometimes renders spoken FRAP as "far". Require a FRAP control.
    const tail=text.slice(nav[0].length+'far实验'.length).replace(filler,'');
    if(numericControls.frap.some(rule=>rule.name.test(tail)))text=nav[0]+'frap实验'+tail;
  }
  const named=nav && labNames.find(lab=>text.slice(nav[0].length).startsWith(lab.name));
  const key=named?.key || current;
  if(!Object.hasOwn(voiceLabs,key))return null;
  if(named)text=text.slice(nav[0].length+named.name.length);
  text=text.replace(/(?:吧|谢谢)?[。！!]*$/,'');
  const actions=[];
  while(text){
    const intro=filler.exec(text)?.[0] || '';
    text=text.replace(filler,'');
    if(!text)break;
    const part=action(text,key,/[把将]/.test(intro));
    if(!part){
      if(!actions.length && (!named || !/[把将]/.test(intro)))return null;
      return {error:'请分别说出参数和目标值，例如“'+voiceLabs[key].example+'”。'};
    }
    if(part.error)return {error:part.error};
    actions.push(part.operation);text=part.tail;
  }
  if(!actions.some(a=>a.field!=='read'))return null;
  return {key,actions};
}
