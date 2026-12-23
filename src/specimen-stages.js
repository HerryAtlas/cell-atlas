// Times are shared by the procedural scene, the native mixer and the teaching captions.
export const fractionGroups = [
  {name:'细胞核、未破碎细胞和大碎片', color:0xb993ef},
  {name:'线粒体、溶酶体和过氧化物酶体', color:0xffa560},
  {name:'微粒体（膜碎片形成的小囊泡）', color:0x58cec3},
  {name:'游离核糖体', color:0xf7ce69},
  {name:'胞质溶胶中的可溶性蛋白和小分子', color:0x8bc8ff},
];

const forces = ['低速','中速','高速','超高速'];
const fractions = forces.map((force, i) => ({
  start: i * 6, label: '第' + ['一','二','三','四'][i] + '轮',
  title: force + '离心',
  rows: [
    ['本轮样品', i ? '上一轮转移来的上清液' : '动物细胞匀浆'],
    ['沉淀富集', fractionGroups[i].name],
    [i === 3 ? '最终上清液' : '上清液 → 下一轮', fractionGroups.slice(i + 1).map(g => g.name).join('；')],
  ],
}));

export const teachingProcesses = {
  centrifugation: {duration:24, stages:fractions},
  cytoskeleton: {duration:16, stages:[
    {start:0,label:'组装',title:'正端逐步延长',rows:[['看右端','青色标记跟随正端。深、浅蓝两个小球是一对 α/β 微管蛋白，二聚体接到原丝末端，管壁随之延长。']]},
    {start:7,label:'帽消退',title:'末端失去稳定',rows:[['看青色标记','新二聚体的补充放缓，β 微管蛋白上的 GTP 水解。稳定帽逐渐消退，此时微管仍接近最长。']]},
    {start:9,label:'解聚',title:'原丝外翻，正端回缩',rows:[['看同一端','失去稳定帽后，末端原丝向外弯曲，二聚体从末端脱落。左侧参照段留在原位。']]},
    {start:14,label:'解聚后',title:'比较微管长度',rows:[['看右端和周围','管壁回缩，游离二聚体回到周围。重新播放可对照同一根微管的生长与缩短。']]},
  ]},
};

export function stageAt(process, time) {
  return process.stages.findLast(stage => time >= stage.start) || process.stages[0];
}

export function fractionPhase(time) {
  const local = time % 6;
  if (time >= 22) return '保留最终上清液';
  if (local < 2.7) return '颗粒沉降';
  if (local < 4) return '观察管底沉淀';
  return '保留沉淀，转移上清液';
}
