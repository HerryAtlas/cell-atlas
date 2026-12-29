import * as THREE from 'three';
import { collar, grip, opticalGlass, ticks, tray } from '../instruments.ts';
import { material, glass, add, ball, box, organic, specimenPart, label, rand, tube } from '../primitives.ts';

/* ------------------------------------------------------------------ */
/* 12 · cell culture                                                  */
/* ------------------------------------------------------------------ */
export default function buildCellCulture(_focus?: string): THREE.Group {
  const group = new THREE.Group();
  group.userData.distance = 11.2;
  // Lab bench
  tray(group,5.61,3.27,-1.278);
  box(group,4.52,.157,2.497,0x203e4a,[-.034,-1.102,0],null,{metalness:.35});
  // Low-profile T-flask with tapered shoulders, generated from its outline.
  const outline = new THREE.Shape();
  outline.moveTo(-2,-.916);
  outline.quadraticCurveTo(-2,-1.05,-1.866,-1.05);
  outline.lineTo(1.18, -1.05);
  outline.quadraticCurveTo(1.6, -0.95, 2.18, -0.32);
  outline.lineTo(2.18, 0.32);
  outline.quadraticCurveTo(1.6, 0.95, 1.18, 1.05);
  outline.lineTo(-1.866,1.05);
  outline.quadraticCurveTo(-2,1.05,-2,.916);
  outline.closePath();
  const flaskGeometry = new THREE.ExtrudeGeometry(outline, {
    depth: 1.15, steps: 1, bevelEnabled: true, bevelSize: 0.06, bevelThickness: 0.04, bevelSegments: 3, curveSegments: 12,
  });
  flaskGeometry.rotateX(-Math.PI / 2);
  const vessel = specimenPart(group, '培养瓶', '瓶体为培养液和细胞提供容纳空间。');
  add(flaskGeometry, opticalGlass(0x99d2e5,.043), [0, -0.98, 0], null, vessel).name = 'culture-flask-shell';
  // Moulded shoulders and bevels catch the light along the full contour.
  const rim = (parent: THREE.Group, y: number, scale: number, color: number, width: number, opacity: number) => {
    const path = outline.getSpacedPoints(144);
    path.pop();
    const contour = new THREE.CatmullRomCurve3(path.map(p => new THREE.Vector3(p.x*scale,y,-p.y)), true);
    add(new THREE.TubeGeometry(contour,188,width,7,true),glass(color,opacity),null,null,parent);
  };
  rim(vessel,.17,1.023,0xb1dcf3,.018,.34);
  rim(vessel,-.975,1.023,0xb1dcf3,.019,.34);
  // A flared neck continues into the shoulder rather than floating above it.
  const neckWall = [[.315,-.752],[.353,-.673],[.38,-.563],[.35,-.39],[.312,-.169],
    [.299,.321],[.303,.526],[.283,.526],[.281,.321],[.294,-.169],[.329,-.394]]
    .map(([r,y])=>new THREE.Vector2(r,y));
  add(new THREE.LatheGeometry(neckWall,48),opticalGlass(0xa7dcea,.064),[2.25,.65,0],[0,0,-.56],vessel);
  add(new THREE.CylinderGeometry(.38,.35,.28,36),material(0x2b6d69,{metalness:.35}),[2.56,1.13,0],[0,0,-.56],vessel);
  const cap = new THREE.Group();
  cap.position.set(2.63, 1.26, 0);
  cap.rotation.z = -0.56;
  collar(cap,[0,0,0],.402,.343,0x197c91);
  grip(cap,[0,.009,0],.404,.262,0x53b3c6,44);
  collar(cap,[0,-.184,0],.398,.052,0x225670);
  collar(cap,[0,.187,0],.327,.048,0x145875,.223);
  add(new THREE.CylinderGeometry(.219,.219,.035,36),material(0xb1c4c7,{roughness:.87}),[0,.177,0],null,cap);
  group.add(cap);
  cap.userData.dissection = { title: '滤膜盖', note: '滤膜盖允许气体交换。' };
  const neck = new THREE.Group();
  neck.position.set(2.25,.65,0);
  neck.rotation.z = -.56;
  vessel.add(neck);
  for(let i=0;i<3;i++) {
    add(new THREE.CylinderGeometry(.343+i*.005,.35+i*.005,.036,36,1,true),glass(0xc0e8eb,.44),[0,.348-i*.079,0],null,neck);
  }
  ticks(vessel,13,0xb3dfed,(item,i)=>{
    const length = i%4===0 ? .358 : .17;
    item.scale.set(length,.017,.009);
    item.position.set(-1.829+length/2,-.843+i*.073,1.114);
  });
  const medium = specimenPart(group, '培养基', '液体为培养的细胞提供营养物质。');
  // The deeper side faces are saturated; the thin top surface lets the
  // attached cells show through. One surface avoids coincident transparent caps.
  const liquid = new THREE.ExtrudeGeometry(outline,{depth:.48,steps:1,bevelEnabled:false,curveSegments:14});
  liquid.rotateX(-Math.PI/2);
  liquid.scale(.993,1,.993);
  const pos = liquid.getAttribute('position'), normal = liquid.getAttribute('normal');
  const rgba = new Float32Array(4*pos.count);
  const tint = new THREE.Color();
  for (let i=0; i<pos.count; i++) {
    const wall = Math.abs(normal.getY(i))<.5, atTop = pos.getY(i)>.4;
    tint.setHex(wall ? (atTop ? 0xff8e83 : 0xd13254) : 0xff967b);
    tint.toArray(rgba,i*4);
    rgba[i*4+3] = wall ? (atTop ? .35 : .49) : (atTop ? .089 : .225);
  }
  liquid.setAttribute('color',new THREE.BufferAttribute(rgba,4));
  add(liquid,glass(0xffffff,1,{vertexColors:true,roughness:.123,emissive:0x471018,emissiveIntensity:.45}),[0,-.94,0],null,medium);
  rim(medium,-.45,.989,0xff9c82,.021,.44);
  rim(medium,-.419,.994,0xffc096,.008,.39);
  const r = rand(222);
  for(let i=0;i<18;i++){
    const x = -1.831 + r()*3.22, z = (i%2 ? 1 : -1) * (.812 + r()*.137);
    ball(medium,.015+r()*.032,0xffebcc,[x,-.46,z],{glass:true,opacity:.36,segments:12,rings:8});
  }
  // Low, asymmetrical cells attach to the bottom in a staggered monolayer.
  // Small processes and a domed nucleus remain distinguishable in top view.
  for(let i=0;i<62;i++){
    const row = Math.floor(i/10);
    const x = -1.724 + (i%10)*.334 + (row%2)*.132 + (r()-.5)*.159;
    const z = -.822 + row*.273 + (r()-.5)*.14;
    const y = -.909 + (r()-.5)*.012;
    const dividing = i%9 === 0;
    const shade = dividing ? 0xcb779c : i%3 ? 0x68bdb1 : 0x569eab;
    const cell = organic(group,.101,shade,[x,y,z],[dividing?1.01:1.37+r()*.267,.315,.838+r()*.182],
      i,{strength:.195, roughness:.47});
    cell.userData.observationAnchor='attached-cells';
    cell.rotation.y = (r()-.5)*1.746;
    if(!dividing) {
      for(const s of [-1,1]) {
        tube(cell,[[s*.054,0,-.025],[s*.083,-.01,.006],[s*(.111+r()*.04),-.032,.042]],
          .008,shade,{segments:6});
      }
    }
    const nucleus = ball(group,.044,0x9981cb,[x-.01,y+.022,z],{roughness:.32,segments:14,rings:9,scale:[1.17,.634,1]});
    nucleus.rotation.y = cell.rotation.y;
    ball(group,.014,0xffb6e4,[x+.008,y+.043,z+.009],{segments:8,rings:5});
    if(dividing){
      ball(group,.074,0xd796ab,[x+.129,y+.007,z+.05],{scale:[1.125,.624,1],segments:14,rings:9});
      ball(group,.034,0x9981cb,[x+.135,y+.036,z+.05],{scale:[1,.703,1],segments:10,rings:7});
    }
  }
  // Floating dead/detached cells and a few bubbles
  for (let i = 0; i < 7; i += 1) {
    ball(group, 0.05, 0x9ad8c4, [-1.2 + r() * 2.4, -0.74 + r() * 0.18, -0.4 + r() * 0.8], { glow: 0.18, segments: 8, rings: 6 });
  }
  // Pipette with bulb and drop
  const pipette = new THREE.Group();
  pipette.position.set(-2.65, 1.6, 0.25);
  pipette.rotation.z = 0.3;
  const pipetteBody = [[.021,-1.223],[.048,-1.05],[.101,-.83],[.101,.7],[.157,.76],[.16,.88]]
    .map(([r,y]) => new THREE.Vector2(r,y));
  add(new THREE.LatheGeometry(pipetteBody,32),opticalGlass(0xbfe9f9,.12),null,null,pipette);
  collar(pipette,[0,.754,0],.166,.158,0x126578);
  grip(pipette,[0,.754,0],.166,.103,0x278f94,26);
  ball(pipette,.234,0x26859a,[0,1.069,0],{scale:[1,1.64,1],roughness:.48});
  add(new THREE.CylinderGeometry(.086,.084,.872,22),glass(0xf65748,.515),[0,-.398,0],null,pipette);
  add(new THREE.CylinderGeometry(.084,.018,.38,22),glass(0xff8e75,.448),[0,-1.024,0],null,pipette);
  ticks(pipette,16,0xb2dae4,(item,i) => {
    item.position.set(0,-.677+i*.079,.102);
    item.scale.set(i%5===0?.136:.069,.012,.01);
  });
  ball(pipette,.068,0xff9570,[0,-1.303,0],{glass:true,opacity:.655,scale:[1,1.43,1]});
  group.add(pipette);
  pipette.userData.dissection = { title: '移液管', note: '移液管用于转移液体。' };
  label(group, 'T 培养瓶', [-1.7, 1.15, 0.5], 'T-FLASK');
  label(group, '滤膜盖', [2.85, 1.65, 0.2], 'FILTER CAP');
  label(group, '培养基 / 液面', [0.35, -0.3, 0.8], 'MEDIUM / MENISCUS');
  label(group, '贴壁细胞单层', [-0.8, -1.05, 0.5], 'CELL MONOLAYER');
  label(group, '移液管（分开展示）', [-2.1, 2.35, 0.3], 'PIPETTE');
  group.userData.update = (time: number) => {
    pipette.position.y = 1.6 + Math.sin(time * 0.5) * 0.02;
  };
  return group;
}
