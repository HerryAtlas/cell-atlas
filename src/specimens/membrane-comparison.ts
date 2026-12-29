import type {Object3D} from 'three';
import type {MoleculePick} from './membrane-detail.ts';

export interface Pair {
  labels:[string,string];
  options:[MoleculePick,MoleculePick];
  active:number;
}

// Choose a real counterpart once, and keep the clicked molecule for the
// reverse trip. Re-running nearest neighbour lookup could give a third unit.
export function compareMolecules(part:Object3D,pick:MoleculePick):Pair|null {
  const {unit,index}=pick;
  const kind=part.userData.molecule;
  if(kind==='channel'){
    const section=pick.section ?? !!unit.userData.representative;
    const other={unit,section:!section};
    return {labels:['完整','剖面'],options:section?[other,pick]:[pick,other],active:section?1:0};
  }
  const attribute=kind==='glycan'?'anchoredToProtein':kind==='lipid'?'explodeY':'leaflet';
  const first=(n:Object3D)=>Number(n.userData[attribute])>0;
  const neighbors=unit.parent?.children.filter(n=>n.userData[attribute]!==undefined && first(n)!==first(unit));
  if(!neighbors?.length) return null;
  const distance=(n:Object3D)=>unit.position.distanceToSquared(n.position);
  const other={unit:neighbors.sort((a,b)=>distance(a)-distance(b))[0],index};
  return {labels:kind==='glycan'?['糖蛋白','糖脂']:['外层','内层'],
    options:first(unit)?[pick,other]:[other,pick],active:first(unit)?0:1};
}

export function membraneComparison(stage:HTMLElement,select:(pick:MoleculePick)=>void){
  const strip=document.createElement('div');
  strip.className='membrane-compare';
  strip.setAttribute('role','group');
  strip.setAttribute('aria-label','对照观察');
  strip.hidden=true;
  let pair:Pair|null=null;
  const buttons=[0,1].map(index=>{
    const b=document.createElement('button');
    b.type='button';
    b.onclick=()=>{
      if(!pair || index===pair.active) return;
      pair.active=index;
      const option=pair.options[index];
      select(option);
    };
    strip.append(b);
    return b;
  });
  // The classroom viewer uses pointer capture on the entire stage.
  strip.addEventListener('pointerdown',e=>e.stopPropagation());
  stage.append(strip);
  function update(part?:Object3D,pick?:MoleculePick){
    if(!part || !pick){strip.hidden=true;return;}
    if(!pair || pair.options[pair.active]!==pick) pair=compareMolecules(part,pick);
    strip.hidden=!pair;
    if(!pair) return;
    for(const [i,button] of buttons.entries()){
      button.textContent=pair.labels[i];
      button.setAttribute('aria-pressed',String(i===pair.active));
    }
  }
  return {update,dispose(){strip.remove();pair=null;}};
}
