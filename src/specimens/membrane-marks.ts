import * as T from 'three';

type Pin = {
  name:string, at:T.Vector3, hue:string,
  owner?:T.Object3D, atoms?:[number,number], candidates?:T.Vector3[]
};
const blue='#83dcff', lilac='#d0b7ff', gold='#ffcd78', pink='#f7a3e1';

function instanceCenter(mesh:T.InstancedMesh,index:number){
  const matrix=new T.Matrix4();
  mesh.getMatrixAt(index,matrix);
  return new T.Vector3().setFromMatrixPosition(matrix);
}

// Average one ring of the actual swept tube, in local molecule coordinates.
// This also accounts for the different bend and azimuth of each picked tail.
function chainCenter(mesh:T.InstancedMesh,u:number){
  const {position,uv}=mesh.geometry.attributes;
  let gap=Infinity, count=0;
  const center=new T.Vector3(), point=new T.Vector3(), matrix=new T.Matrix4();
  for(let i=0;i<position.count;i++){
    const d=Math.abs(uv.getX(i)-u);
    if(d<gap-1e-6){gap=d;count=0;center.setScalar(0);}
    if(d<=gap+1e-6){center.add(point.fromBufferAttribute(position,i));count++;}
  }
  mesh.getMatrixAt(0,matrix);
  return center.divideScalar(count).applyMatrix4(matrix);
}

export function membranePins(kind:string,node:T.Object3D):Pin[]{
  if(kind==='lipid') {
    const [head,straight,bent]=node.children as T.InstancedMesh[];
    return [{name:'亲水头部',at:instanceCenter(head,0),hue:blue,owner:head},
      {name:'较直的尾链',at:chainCenter(straight,.75),hue:blue,owner:straight},
      {name:'弯折的尾链',at:chainCenter(bent,.54),hue:'#60c4ee',owner:bent}];
  }
  if(kind==='sterol') {
    const atoms=node.children[0] as T.InstancedMesh;
    return [{name:'羟基',at:instanceCenter(atoms,0),hue:'#fff2ae',owner:atoms,atoms:[0,0]},
      {name:'四环骨架',at:instanceCenter(atoms,9),hue:gold,owner:atoms,atoms:[1,17]},
      {name:'烃链',at:instanceCenter(atoms,24),hue:'#ffaf62',owner:atoms,atoms:[20,27]}];
  }
  if(kind==='glycan') {
    const beads=node.children.filter(mesh=>mesh instanceof T.Mesh && mesh.geometry.type==='SphereGeometry');
    return [{name:'糖链末端',at:beads.at(-1)!.position,hue:pink,owner:beads.at(-1)},
      {name:'分支点',at:beads[1].position,hue:pink,owner:beads[1]},
      {name:node.userData.anchoredToProtein?'连接蛋白质':'连接膜脂',at:new T.Vector3(),hue:lilac,owner:node.children[0]}];
  }
  if(kind==='channel') {
    const walls=node.children[0].children.map(part=>{
      const geometry=(part as T.Mesh).geometry;
      if(!geometry.boundingBox) geometry.computeBoundingBox();
      return geometry.boundingBox!.getCenter(new T.Vector3());
    });
    return [{name:node.userData.representative?'亲水孔道':'孔口',at:new T.Vector3(),hue:blue},
      {name:'通道亚基',at:walls[0],hue:lilac,candidates:walls}];
  }
  return [];
}

// The ray stops at the molecular landmark. A wall behind the aperture must
// not suppress it, and a hidden tail cannot be labelled on top of the head.
export function visibleLandmarks(camera:T.Camera,node:T.Object3D,kind:string,pins=membranePins(kind,node)){
  const ray=new T.Raycaster(), ndc=new T.Vector2();
  ray.layers.mask=camera.layers.mask;
  const view=camera.getWorldDirection(new T.Vector3()).negate()
    .transformDirection(node.matrixWorld.clone().invert());
  function project(p:T.Vector3){
    const world=p.clone().applyMatrix4(node.matrixWorld);
    return {world,screen:world.clone().project(camera)};
  }
  function inFront({world,screen}:ReturnType<typeof project>) {
    ray.setFromCamera(ndc.set(screen.x,screen.y),camera);
    ray.far=world.distanceTo(ray.ray.origin);
    return ray.intersectObject(node,true)[0];
  }
  return pins.map((pin,i)=>{
    if(kind==='channel'){
      if(i===0){
        if(node.userData.representative){
          const center=project(pin.at);
          if(!inFront(center)) return {screen:center.screen,name:'亲水孔道'};
        }
        // A foreshortened entrance becomes visible before the constriction.
        if(Math.abs(view.y)<.25) return null;
        const mouth=project(new T.Vector3(0,Math.sign(view.y)*.61,0));
        return inFront(mouth) ? null : {screen:mouth.screen,name:'孔口'};
      }
      // The label describes one of the surrounding subunits. Prefer a
      // camera-facing wall with a large offset from the channel axis.
      const axis=project(new T.Vector3()).screen;
      const candidates=(pin.candidates || []).map((q,j)=>{
        const point=project(q);
        const front=q.dot(view);
        const offset=point.screen.distanceTo(axis);
        const score=offset+front*.24-(point.screen.x>axis.x ? .04 : 0);
        return {point,j,score};
      });
      candidates.sort((a,b)=>b.score-a.score);
      for(const {j,point} of candidates){
        const hit=inFront(point);
        if(hit?.object===node.children[0].children[j]) return {screen:point.screen,name:pin.name};
      }
      return null;
    }
    const point=project(pin.at);
    const hit=inFront(point);
    if(hit && hit.object!==pin.owner) return null;
    if(hit && pin.atoms && (hit.instanceId===undefined ||
        hit.instanceId<pin.atoms[0] || hit.instanceId>pin.atoms[1])) return null;
    return {screen:point.screen,name:pin.name};
  });
}

// Project fixed 3-D landmarks into a non-interactive layer. Separate the two
// nearest strokes on each side, and omit pins outside the camera frustum.
export function membraneMarks(stage:HTMLElement) {
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
  svg.setAttribute('class','molecule-marks');
  svg.setAttribute('aria-hidden','true');
  svg.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none;overflow:hidden;z-index:1';
  stage.append(svg);
  const rows=Array.from({length:3},()=>{
    const el=document.createElementNS(svg.namespaceURI,'g') as SVGGElement;
    el.innerHTML='<path fill="none" stroke-width="1" stroke-opacity=".68"/><circle r="3" stroke-width="1.4" fill="#092031"/><text font-weight="500" fill="#ecf8ff" stroke="#061420" stroke-width="4" stroke-linejoin="round" paint-order="stroke" dominant-baseline="central"/>';
    svg.append(el);
    return {el,line:el.children[0],dot:el.children[1],text:el.children[2]};
  });
  let last:T.Object3D|null=null, pins:Pin[]=[];
  function draw(camera:T.Camera,node:T.Object3D|null,kind?:string) {
    if(last!==node){
      last=node;
      pins=node && kind ? membranePins(kind,node) : [];
    }
    svg.style.display=pins.length?'block':'none';
    if(!node || !pins.length) return;
    const w=stage.clientWidth, h=stage.clientHeight, font=w<460?12:w<760?13:15;
    const north=stage.querySelector('#backToAssembly:not([hidden]),.membrane-compare:not([hidden])') ? 54 : 18;
    const sideY=[[] as number[],[] as number[]];
    const projected=visibleLandmarks(camera,node,kind!,pins);
    const shown:T.Vector2[]=[];
    rows.forEach(({el,line,dot,text},i)=>{
      el.style.display='none';
      const pin=pins[i],mark=projected[i];
      if(!mark) return;
      const {screen:p,name}=mark;
      if(Math.abs(p.z)>1 || Math.abs(p.x)>.97 || Math.abs(p.y)>.96) return;
      const x=w*(1+p.x)/2, y=h*(1-p.y)/2;
      if(shown.some(dot=>Math.hypot(dot.x-x,dot.y-y)<font*.88)) return;
      const paired=projected[3-i];
      const sign=kind==='lipid' && i>0 && paired ? (p.x<paired.screen.x?-1:1)
        : Math.abs(p.x)>.12 ? Math.sign(p.x) : i%2===0?1:-1;
      const edge=name.length*font+16;
      let side=sign;
      if((side>0?w-x:x)<edge+28) side=-sign;
      const used=sideY[side>0?1:0];
      const tx=T.MathUtils.clamp(x+side*Math.min(.24*w, .38*h),edge,w-edge);
      if((tx-x)*side<24) return;
      const offsets=[0,30,-30,60,-60];
      const base=T.MathUtils.clamp(y+(y-h*.5)*.17,north,h-18);
      const ty=offsets.map(d=>base+d).find(v=>v>=north&&v<=h-16&&used.every(o=>Math.abs(o-v)>=27));
      if(ty===undefined) return;
      shown.push(new T.Vector2(x,y));
      used.push(ty);
      line.setAttribute('d',`M${x} ${y} L${x+side*Math.min(Math.abs(tx-x)*.58,Math.abs(ty-y)+12)} ${ty} H${tx}`);
      line.setAttribute('stroke',pin.hue);
      dot.setAttribute('cx',String(x));dot.setAttribute('cy',String(y));dot.setAttribute('stroke',pin.hue);
      text.setAttribute('x',String(tx+side*7));text.setAttribute('y',String(ty));
      text.setAttribute('text-anchor',side>0?'start':'end'); text.setAttribute('font-size',String(font));
      text.textContent=name;
      el.style.display='';
    });
  }
  return {draw,dispose(){svg.remove();}};
}
