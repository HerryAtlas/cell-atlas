import * as T from 'three';

type Rect = { x:number, y:number, w:number, h:number };
function overlaps(a:Rect,b:Rect) {
  return Math.abs(a.x-b.x) < a.w+b.w+4 && Math.abs(a.y-b.y) < a.h+b.h+4;
}

// For the 3- and 4-part displays keep names attached to the projected parts
// even after a drag. Only their final, stationary poses are measured.
export function explodedLabels(stage:HTMLElement,parts:Map<string,T.Object3D>,inspect:(node:T.Object3D,anchor:T.Object3D)=>void) {
  const labels = Array.from(parts.values(),node=>{
    // Use a real visible member of a repeated group instead of empty space
    // half way between two leaflets or several distant membrane proteins.
    let anchor=node.children.find(child=>child.userData.representative) || node;
    if(node.name==='Carbohydrate_Chains') anchor=node.children.find(child=>child.userData.anchoredToProtein===false) || anchor;
    if(node.name==='Phospholipids') node.traverse(child=>{
      if (child.userData.explodeY<0) anchor=child;
    });
    const box=new T.Box3().setFromObject(anchor,true);
    const samples = Array.from({length:8},(_,i)=>new T.Vector3(
      i&1 ? box.min.x : box.max.x,i&2 ? box.min.y : box.max.y,i&4 ? box.min.z : box.max.z));
    const button = document.createElement('button');
    button.className='part-link';
    button.textContent=node.userData.displayName;
    button.title='围绕'+button.textContent+'观察';
    button.setAttribute('aria-label','聚焦'+button.textContent);
    button.hidden=true;
    button.onclick=()=>inspect(node,anchor);
    stage.append(button);
    return {node,button,samples,center:box.getCenter(new T.Vector3())};
  });
  const scratch=new T.Vector3();
  function draw(camera:T.Camera,show:boolean,selected:T.Object3D|null) {
    if(!show) {
      for(const {button} of labels) button.hidden=true;
      return false;
    }
    const w=stage.clientWidth,h=stage.clientHeight;
    const projected=labels.map(({center,samples,node,button})=>{
      const c=center.clone().project(camera);
      const x=(1+c.x)*w/2, y=(1-c.y)*h/2;
      let hw=0,hh=0;
      for (const point of samples) {
        const p=scratch.copy(point).project(camera);
        hw=Math.max(hw,Math.abs(p.x-c.x)*w/2);
        hh=Math.max(hh,Math.abs(p.y-c.y)*h/2);
      }
      button.hidden=!node.visible || Math.abs(c.z)>1 || x<0 || y<0 || x>w || y>h;
      // Tighten the eight-corner bounds for rounded organelles.
      return {node,button,x,y,w:hw*.84,h:hh*.84};
    }).filter(p=>!p.button.hidden);
    const sizes=projected.map(({button})=>[button.offsetWidth/2,button.offsetHeight/2]);
    const used:Rect[]=[];
    let hasSelection=false;
    projected.forEach((part,i)=>{
      const {x,y,button,node}=part;
      const [bw,bh]=sizes[i];
      const gap=w<510?8:14;
      const positions=[
        [x,y+part.h+bh+gap,'below'],[x,y-part.h-bh-gap,'above'],
        [x+part.w+bw+gap,y,'right'],[x-part.w-bw-gap,y,'left']
      ] as const;
      // First avoid all projected bounds. In a crowded view, retry with
      // only the solid cores before giving up on the label.
      const order=node.name==='Carbohydrate_Chains' ? [1,2,3,0] : [0,1,2,3];
      for(const clearance of [1,.58]) for(const slot of order) {
        const [ax,ay,side]=positions[slot];
        const cx = side==='above'||side==='below' ? T.MathUtils.clamp(ax,5+bw,w-5-bw) : ax;
        const cy = side==='right'||side==='left' ? T.MathUtils.clamp(ay,4+bh,h-4-bh) : ay;
        const rect={x:cx,y:cy,w:bw,h:bh};
        if(cx-bw<4 || cy-bh<3 || cx+bw>w-4 || cy+bh>h-3 || used.some(r=>overlaps(rect,r))) continue;
        if(projected.some(other=>part!==other && overlaps(rect,{...other,w:other.w*clearance,h:other.h*clearance}))) continue;
        used.push(rect);
        button.dataset.side=side;
        button.style.left=cx+'px';
        button.style.top=cy+'px';
        button.classList.toggle('active',selected===node);
        if(selected===node) hasSelection=true;
        return;
      }
      // When foreshortening leaves no room, preserve the silhouette.
      button.hidden=true;
    });
    return hasSelection;
  }
  return {draw,dispose(){ for(const {button} of labels) button.remove(); }};
}
