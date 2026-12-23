import * as THREE from 'three';
import { microSurface, volumeNoise } from '../surface.ts';
import { beadInstances } from '../geometry.ts';
import { TAU, material, add, ball, organic, cisterna, torus, tube, specimenPart, label, rand, setDistance } from '../primitives.ts';

/* ------------------------------------------------------------------ */
/* 01 · prokaryote / eukaryote                                         */
/* ------------------------------------------------------------------ */
// A grazing-angle highlight leaves the organelles visible through the membrane.
function opticalMembrane(tint: THREE.ColorRepresentation) {
  return new THREE.ShaderMaterial({
    uniforms: { tint: { value: new THREE.Color(tint) } },
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `varying vec3 n; varying vec3 eye; varying vec3 local;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        n = normalMatrix * normal; eye = -mv.xyz; local = position;
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `${volumeNoise}
      uniform mat3 normalMatrix;
      uniform vec3 tint; varying vec3 n; varying vec3 eye; varying vec3 local;
      void main() {
        vec3 normal = normalize(n), view = isOrthographic ? vec3(0.,0.,1.) : normalize(eye);
        float facing = clamp(abs(dot(normal,view)),0.,1.);
        float grazing = 1.-facing;
        float span=max(length(dFdx(local)),length(dFdy(local)));
        // Trace pigment below the surface along the refracted view ray.
        // The transpose of the normal matrix returns the transmitted
        // direction to the rotating shell's local coordinate system.
        vec3 ray=normalize(transpose(normalMatrix)*refract(-view,normal,1./1.36));
        vec4 macro=bioSample(local*6.9);
        float coarse=macro.w;
        float fine=1.-smoothstep(.009,.03,span);
        float pin=1.-smoothstep(.004,.013,span);
        float depth=.034+.052*coarse;
        vec3 sub=local+ray*depth;
        vec4 ridges=bioSample(local*21.8+coarse*1.47);
        float cells=ridges.w;
        vec4 micro=bioSample(local*61.+cells*1.7);
        float grain=micro.w;
        float body=bioNoise(sub*19.+coarse*2.);
        float fleck=bioNoise(sub*54.+body*.82);
        vec4 grit=bioSample(local*131.+grain*.8);
        vec3 slope=macro.xyz+.97*ridges.xyz+micro.xyz*.86*fine+grit.xyz*.7*pin;
        vec3 grad=normalMatrix*slope;
        grad*=length(slope)/max(.0001,length(grad));
        vec3 nm=normalize(normal-.13*(grad-normal*dot(normal,grad)));
        vec3 reflection=reflect(-view,nm);
        float window=pow(max(0.,dot(reflection,normalize(vec3(-.57,.74,.16)))),18.);
        float strip=pow(max(0.,dot(reflection,normalize(vec3(.61,.66,-.68)))),22.);
        float rim=grazing*grazing;
        float particles=smoothstep(.69,.93,fleck)*fine+.64*smoothstep(.7,.92,grit.w)*pin;
        float seam=1.-smoothstep(.018,.107+span*5.,abs(cells-.54));
        vec3 film=mix(vec3(.75,.097,.34),tint,smoothstep(-.52,.38,nm.y+.25*(coarse-.5)));
        vec3 ice=mix(film,vec3(.82,.95,1.),.22+.58*window);
        float density=(.63+.44*coarse+.38*body)*(.07+.25*rim);
        float wet=(.28+.49*grain)*window+.54*strip+.57*rim;
        float pores=particles*(.135+wet*.72)+.032*seam*fine;
        vec3 transmitted=film*(density+pores)*(.28+.63*body);
        vec3 glint=ice*wet*(.14+.71*cells+.51*pores);
        gl_FragColor=vec4(transmitted+glint,.45);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  });
}

// Geometry-local relief keeps the cut edges, mottling and silhouette attached as a specimen turns.
function tissueSurface(geometry: THREE.BufferGeometry, color: THREE.ColorRepresentation, relief: number) {
  const positions = geometry.attributes.position, normals = geometry.attributes.normal, colors = [];
  const base = new THREE.Color(color);
  for (let i=0; i<positions.count; i++) {
    const x=positions.getX(i), y=positions.getY(i), z=positions.getZ(i);
    const warp=.68*Math.sin(3*y+4*z)+.53*Math.cos(5*x+3*y);
    const ripple=Math.sin(7*x+2*y+warp)*Math.cos(6*y-3*z)+.43*Math.sin(15*z+8*x+4*y+warp);
    const grain=.5+.5*Math.sin(35*x+13*y)*Math.cos(23*z-19*y);
    const h=relief*(ripple+.22*grain);
    positions.setXYZ(i,x+h*normals.getX(i),y+h*normals.getY(i),z+h*normals.getZ(i));
    const shade=.69+.17*ripple+.24*grain;
    colors.push(base.r*shade, base.g*shade, base.b*(shade+.08*grain));
  }
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors,3));
  geometry.computeVertexNormals();
  return geometry;
}
function specimenTissue(opacity = 1) {
  const tissue = new THREE.MeshPhysicalMaterial({vertexColors:true,roughness:.345,metalness:.014,clearcoat:.46,
    clearcoatRoughness:.23,ior:1.39,side:THREE.DoubleSide,transparent:opacity<1,opacity,depthWrite:opacity===1});
  return microSurface(tissue,'membrane');
}

// Scatter low, lens-like relief along the actual cut surface. Sample by
// triangle area: uniform vertex sampling would cluster at the poles.
function membraneRelief(parent:THREE.Group, geometry:THREE.BufferGeometry, count:number, scale:number) {
  const index=geometry.getIndex()!;
  const position=geometry.getAttribute('position');
  const a=new THREE.Vector3(), b=new THREE.Vector3(), c=new THREE.Vector3();
  function triangle(i:number) {
    a.fromBufferAttribute(position,index.getX(i*3));
    b.fromBufferAttribute(position,index.getX(i*3+1)).sub(a);
    c.fromBufferAttribute(position,index.getX(i*3+2)).sub(a);
  }
  const cumulative=new Float32Array(index.count/3);
  const normal=new THREE.Vector3(), axis=new THREE.Vector3(0,0,1);
  let area=0;
  for(let i=0;i<cumulative.length;i++){
    triangle(i);
    area+=normal.crossVectors(b,c).length();
    cumulative[i]=area;
  }
  const rng=rand(8703+count);
  const finish=new THREE.MeshStandardMaterial({roughness:.24,metalness:.034,
    transparent:true,depthWrite:false,opacity:.48});
  const bumps=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,0),finish,count);
  const transform=new THREE.Object3D();
  const tone=new THREE.Color(), blue=new THREE.Color(0x9ebde3),rose=new THREE.Color(0xd283b7);
  for(let i=0;i<count;i++) {
    let lo=0,hi=cumulative.length-1;
    const sample=rng()*area;
    while(lo<hi){
      const mid=(lo+hi)>>1;
      if(cumulative[mid]<sample) lo=mid+1;
      else hi=mid;
    }
    triangle(lo);
    const u=Math.sqrt(rng()),v=rng();
    const p=transform.position.copy(a).addScaledVector(b,u*(1-v)).addScaledVector(c,u*v);
    normal.crossVectors(b,c).normalize();
    const radius=scale*(.42+1.24*rng()**3);
    transform.quaternion.setFromUnitVectors(axis,normal);
    transform.rotateZ(TAU*rng());
    transform.scale.set(radius*(1+.73*rng()),radius*.91,radius*(.32+.47*rng()));
    transform.updateMatrix();
    bumps.setMatrixAt(i,transform.matrix);
    tone.copy(rose).lerp(blue,THREE.MathUtils.clamp(.42+.31*p.y+.17*rng(),0,1));
    bumps.setColorAt(i,tone.multiplyScalar(.42+1.35*rng()));
  }
  bumps.name='hydrated-surface-grain';
  bumps.raycast=()=>{};
  parent.add(bumps);
}

// The exposed edge is sampled from the displaced cap, so the cut stays watertight
// as the local surface ripples. The tilt opens a window above the front lip.
function cutShell(parent: THREE.Group, radius: number, aperture: number, tilt: number,
  color: number, edge: number, relief: number, opacity: number) {
  const segments = 112;
  const surface = new THREE.SphereGeometry(radius, segments, 56, 0, TAU, aperture, Math.PI-aperture);
  surface.rotateX(Math.PI/2-tilt);
  const geometry = tissueSurface(surface,color,relief);
  add(geometry,specimenTissue(opacity),null,null,parent);
  if(radius>1.5) membraneRelief(parent,geometry,2450,.018);
  else if(radius>.94) membraneRelief(parent,geometry,540,.011);
  const boundary = Array.from({length:segments},(_,i)=>new THREE.Vector3().fromBufferAttribute(geometry.attributes.position,i));
  const curve = new THREE.CatmullRomCurve3(boundary,true);
  add(new THREE.TubeGeometry(curve,176,radius*(radius > 1.5 ? .010 : .014),8,true),
    material(edge,{roughness:.27,metalness:.08}), null,null,parent);
  return geometry;
}

function addProkaryote(group: THREE.Group, focus?: string) {
  const pro = new THREE.Group();
  pro.userData.specimen = '原核细胞';
  pro.rotation.set(.08,-.10,.21);
  pro.position.set(-3.13, -.21, 0);
  const envelope = specimenPart(pro, '荚膜与细胞壁', '半透明荚膜覆盖在细胞壁外。向内看，细胞壁支撑杆状外形；这幅剖面保留了后半侧的壁层。');
  const lipids = specimenPart(pro, '细胞膜', '细胞壁内侧的薄膜包围细胞质，并选择性地运输物质。');
  const pili = specimenPart(pro, '菌毛', '密布于表面的短突起可参与黏附。它们比伸出一端的运动鞭毛短得多。');
  const capSteps = 24, sides = 80, barrelSteps = 42;
  const rod = (r: number) => new THREE.CapsuleGeometry(r,1.94,capSteps,sides,barrelSteps).rotateZ(Math.PI/2);
  // A continuous oblique window in each wall, with its rim traced directly
  // on the retained vertices. The two perfectly round ends remain closed.
  function windowedLayer(host:THREE.Group, radius:number, pigment:number, alpha:number, rim:number) {
    const geometry=tissueSurface(rod(radius),pigment,.012);
    const pos=geometry.attributes.position;
    const edgeL:THREE.Vector3[]=[],edgeR:THREE.Vector3[]=[];
    const rows=capSteps*2+barrelSteps;
    const indices:number[]=[];
    for(let row=0;row<=rows;row++){
      const start=row*(sides+1);
      const x=pos.getX(start);
      const arc=Math.min(1,Math.sin(Math.PI*row/rows)*2.8);
      const opening=arc*(1.155+.071*Math.sin(3.7*x));
      const tilt=.26+.105*Math.sin(x*2.1);
      for(let k=0;k<=sides;k++){
        // Map the existing ring to the arc opposite the viewing window.
        const id=start+k;
        const turn=Math.PI/2+opening-tilt-2*opening*k/sides;
        const y=pos.getY(id), z=pos.getZ(id);
        pos.setXYZ(id,pos.getX(id),y*Math.cos(turn)+z*Math.sin(turn),-y*Math.sin(turn)+z*Math.cos(turn));
        if (row===rows || k===sides) continue;
        const next=id+sides+1;
        if(row!==0) indices.push(id,id+1,next);
        if(row!==rows-1) indices.push(id+1,next+1,next);
      }
      edgeL.push(new THREE.Vector3().fromBufferAttribute(pos,start));
      if (row!==0 && row!==rows) edgeR.push(new THREE.Vector3().fromBufferAttribute(pos,start+sides));
    }
    geometry.setIndex(indices);
    geometry.computeVertexNormals();
    add(geometry,specimenTissue(alpha),null,null,host);
    if(host===envelope) membraneRelief(host,geometry,1680,.014);
    const edge=new THREE.CatmullRomCurve3(edgeL.concat(edgeR.reverse()),true);
    add(new THREE.TubeGeometry(edge,256,.014,8,true),
      material(rim,{roughness:.22,opacity:.77,transparent:true}),null,null,host);
  }
  windowedLayer(envelope,1.01,0x4b5388,.53,0xbfb4ea);
  windowedLayer(lipids,.94,0x824876,.38,0xf7a6c6);
  // These two full shells only carry glints. Picking must reach the cut
  // wall, the chromosome and ribosomes through the translucent window.
  const capsule=tissueSurface(rod(1.066),0x8e94cc,.009);
  add(capsule,specimenTissue(.032),null,null,envelope).raycast=()=>{};
  add(capsule,opticalMembrane(0xb5dfff),null,null,envelope).raycast=()=>{};
  const dna = specimenPart(pro, '拟核 DNA', '金色长链在拟核区内反复盘曲，周围没有核膜。');
  // A single closed, locally coiled path with roughly even spacing at the two poles.
  const chromosome = [];
  for (let k=0;k<1056;k++) {
    const a = k*TAU/1056;
    const coil = 40*a + 2.2*Math.sin(5*a) + .82*Math.sin(13*a) + .44*Math.sin(23*a);
    const span = .28+.052*Math.sin(7*a)+.058*Math.cos(19*a);
    chromosome.push(new THREE.Vector3(
      Math.asin(.965*Math.cos(a)) + .148*Math.sin(coil+2*a+1.2*Math.sin(5*a))+.051*Math.sin(3*coil+11*a),
      .14*Math.sin(3*a)+span*Math.cos(coil)+.069*Math.sin(2*coil+7*a)+.074*Math.cos(13*a),
      .32*Math.sin(a)+span*Math.sin(coil)+.063*Math.cos(3*coil-5*a)
    ));
  }
  const path = new THREE.CatmullRomCurve3(chromosome,true);
  path.arcLengthDivisions = 3000;
  const fiber = new THREE.TubeGeometry(path,1820,.016,8,true);
  const tones=[];
  for (let i=0;i<fiber.attributes.position.count;i++){
    const z=fiber.attributes.position.getZ(i);
    const light=.31+1.11*THREE.MathUtils.smoothstep(z,-.46,.44);
    tones.push(light,.86*light+.16*z,.58*light);
  }
  fiber.setAttribute('color',new THREE.Float32BufferAttribute(tones,3));
  const chromatin=material(0xffa018,{roughness:.26,metalness:.085,emissive:0xe36800,emissiveIntensity:.24});
  chromatin.vertexColors=true;
  add(fiber,microSurface(chromatin,'chain'),null,null,dna);
  const proRng = rand(19);
  const specks=[], tips=[];
  for (let i=0;i<693;i++) {
    const a=proRng()*TAU, x=(proRng()-.5)*3.99;
    const axis = THREE.MathUtils.clamp(x,-.97,.97);
    const radius=Math.sqrt(1.047**2-(x-axis)**2);
    const start = new THREE.Vector3(x,Math.cos(a)*radius,Math.sin(a)*radius);
    // Keep the exposed interior free of surface fibres crossing the DNA.
    if (start.z>.52-.21*start.y && Math.abs(x)<1.76) continue;
    specks.push(start.toArray());
    if (i%4 || x < -1.94) continue;
    const normal=start.clone().sub(new THREE.Vector3(axis,0,0)).normalize();
    const tip=start.clone().addScaledVector(normal,.15+.18*proRng());
    tip.x+=.068*Math.sin(a*3)+.03;
    const bend=start.clone().lerp(tip,.56).add(new THREE.Vector3(.023*Math.sin(x*8),-.024*Math.sin(a),.024*Math.cos(a)));
    tube(pili,[start.toArray(),bend.toArray(),tip.toArray()],.016,0xaea1cb,{roughness:.32,segments:7});
    tips.push(tip.toArray());
  }
  beadInstances(pili,tips,.026,0xd0acd9);
  beadInstances(envelope,specks,.013,0xe1b9d1);
  const motor = new THREE.Group();
  motor.position.set(-1.99, 0.05, 0.18);
  const collar=new THREE.LatheGeometry([[.059,-.19],[.082,-.136],[.095,-.077],[.175,-.012],
    [.184,.03],[.131,.075],[.087,.175],[.048,.18]].map(([r,y])=>new THREE.Vector2(r,y)),36);
  add(collar,microSurface(material(0x694da5,{roughness:.26}),'protein'),null,[0,0,-Math.PI/2],motor);
  for (const [x,r] of [[-.068,.108],[.017,.179],[.094,.13]]) {
    torus(motor,r,.014,0x8fd9ff,[x,0,0],[0,Math.PI/2,0],{roughness:.24});
  }
  ball(motor, 0.07, 0x9fefff, [0, 0, 0], { glow: 0.8, segments: 8, rings: 6 });
  const flagellum = specimenPart(pro, '鞭毛', '长丝与基部马达相连，旋转时可推动细菌。');
  flagellum.add(motor);
  const ribosomes = specimenPart(pro, '70S 核糖体', '大小亚基一同读取 mRNA 并合成蛋白质。');
  const large=[], small=[];
  for(let i=0;i<108;i++) {
    const a=proRng()*TAU, x=(proRng()-.5)*3.4;
    const r=(.55+.28*proRng())*Math.sqrt(1-Math.max(0,Math.abs(x)-.97)**2);
    const y=r*Math.cos(a), z=r*Math.sin(a);
    large.push([x,y,z]);
    small.push([x+.034*Math.cos(i),y+.036*Math.sin(i),z+.012]);
  }
  beadInstances(ribosomes,large,.036,0xd57887);
  beadInstances(ribosomes,small,.026,0xffc175);
  const tail = [];
  for (let i = 0; i <= 64; i += 1) {
    const u = i / 64, a = u * TAU * 1.12, envelope = Math.min(1, u * 5);
    tail.push([-1.99-u*1.43,.05+Math.sin(a)*.29*envelope,.18+(Math.cos(a)-1)*.26*envelope]);
  }
  const filament=tube(flagellum,tail,.054,0x7899d4,{roughness:.26,segments:90});
  const strand=filament.geometry.attributes.position;
  for(let i=0;i<strand.count;i++){
    const u=filament.geometry.attributes.uv.getX(i);
    const point=filament.geometry.parameters.path.getPointAt(u);
    const radial=new THREE.Vector3().fromBufferAttribute(strand,i).sub(point);
    point.addScaledVector(radial,1.45-.55*u+.48*Math.exp(-u*22));
    strand.setXYZ(i,point.x,point.y,point.z);
  }
  filament.geometry.computeVertexNormals();
  microSurface(filament.material,'chain');
  group.add(pro);

  const visibleRibosome = large.reduce((best,p)=>p[2]-p[1]*.4>best[2]-best[1]*.4?p:best);
  if (focus === 'prokaryote') {
    pro.position.set(0, 0, 0);
    const structures: Array<[string, number[], string]> = [
      ['拟核 DNA', [-.38,.16,.21], '橙色长链是折叠的染色体 DNA。它集中在拟核区，周围没有核膜与细胞质相隔。'],
      ['鞭毛', tail[48], '沿着细胞一端看，伸出表面的长丝是鞭毛。在这类细菌中，基部的马达带动鞭毛旋转，推动细胞在液体中游动。'],
      ['细胞壁与荚膜', [1.32,.91,.32], '从外向内看，这个细菌模型的最外层是荚膜，有助于黏附和保护。它下面的细胞壁维持细胞形状，帮助抵抗渗透压。并非所有细菌都有荚膜。'],
      ['70S 核糖体', visibleRibosome, '细胞质中的小颗粒是核糖体。它们读取信使 RNA，按顺序连接氨基酸，合成蛋白质。70S 指核糖体的沉降系数。'],
    ];
    for (const [text, position, explanation] of structures) {
      label(group, text, new THREE.Vector3(...position).applyQuaternion(pro.quaternion).toArray());
      group.userData.labels.at(-1).explanation = explanation;
    }
  } else {
    const mark=(text:string,point:number[],sub:string)=>{
      label(group,text,new THREE.Vector3(...point).applyQuaternion(pro.quaternion).add(pro.position).toArray(),sub);
    };
    mark('原核细胞',[.85,1.04,0],'PROKARYOTE');
    mark('拟核 DNA',[-.38,.16,.21],'NUCLEOID');
    mark('70S 核糖体',visibleRibosome,'RIBOSOME');
    mark('细胞壁 / 荚膜',[-.46,.95,.36],'CELL WALL / CAPSULE');
    mark('鞭毛',tail[20],'FLAGELLUM');
  }
}

export default function buildProkaryoteEukaryote(focus?: string): THREE.Group {
  const group = new THREE.Group();
  group.userData.focusedCell = focus === 'prokaryote' || focus === 'eukaryote';
  if (focus !== 'eukaryote') addProkaryote(group, focus);
  if (focus === 'prokaryote') return setDistance(group, 9.6);
  const single = focus === 'eukaryote';
  const euk = new THREE.Group();
  euk.userData.specimen = '真核细胞';
  if (!single) euk.position.set(2.85, 0.1, 0);
  function organelle(name: string) {
    const part = new THREE.Group();
    part.name = name;
    if (single) part.userData.pick = { structure: name };
    euk.add(part);
    return part;
  }
  const nucleus = organelle('细胞核');
  const mitochondria = organelle('线粒体');
  const membranes = organelle('内膜系统');
  nucleus.userData.dissection = { title: '细胞核（含核仁）', note: '双层核膜包围染色质，内部的核仁参与核糖体亚基的形成。' };
  mitochondria.userData.dissection = { title: '线粒体', note: '橙色细胞器内膜折叠成嵴，为氧化磷酸化提供表面。' };
  if (single) {
    nucleus.position.set(-0.4, 0.38, 0);
    mitochondria.position.set(.03,.06,.02);
    membranes.position.set(-.08,-.14,0);
  }
  nucleus.position.add(new THREE.Vector3(-.12,.16,-.29));
  const surface = specimenPart(euk, '细胞膜', '半透明外层围出细胞边界，选择性地交换物质。');
  const erSheets = specimenPart(membranes, '内质网', '青蓝色膜片上可见核糖体，粗面内质网参与分泌蛋白的合成。');
  const golgiStack = specimenPart(membranes, '高尔基体', '扁平膜囊成叠排列，对运来的蛋白质进行加工和分选。');
  const cytoplasm = specimenPart(euk, '细胞质基质', '剖面上细胞器之间的区域是细胞质基质，许多代谢反应在这里进行。底层切片显示它与细胞器的位置关系。');
  const shell = new THREE.Group();
  surface.add(shell);
  shell.scale.set(1.04,.91,1);
  const cortex = cutShell(shell,2.1,1.19,.49,0x633870,0xc289ba,.047,.73);
  add(cortex,opticalMembrane(0xb2dfff),null,null,shell);
  // Cup the cytosolic slice against the rear wall instead of intersecting the rim.
  const slice = new THREE.SphereGeometry(1.92,80,42);
  const sectionZ = (z:number) => -.48-.218*z*z+.17*z;
  const coordinates = slice.attributes.position;
  for(let i=0;i<coordinates.count;i++) coordinates.setZ(i,sectionZ(coordinates.getZ(i)));
  slice.computeVertexNormals();
  const matrix = add(tissueSurface(slice,0x40365b,.028),specimenTissue(.94),
    null,null,cytoplasm,[1,.87,1]);
  const granules=[];
  const scatter=rand(725);
  for(let k=0;k<340;k++) {
    const a=scatter()*TAU,r=Math.sqrt(scatter())*1.90;
    granules.push([r*Math.cos(a),r*Math.sin(a),sectionZ(Math.sqrt(1.92**2-r*r))+.018]);
  }
  beadInstances(matrix,granules,.025,0xbf7994);
  const nuclearShell = new THREE.Group();
  nuclearShell.position.set(.2,.25,.05);
  nucleus.add(nuclearShell);
  cutShell(nuclearShell,.96,1.19,.35,0x8245ad,0xd7a2ee,.016,1);
  const inner = new THREE.Group();
  nuclearShell.add(inner);
  cutShell(inner,.903,1.18,.35,0x5c277d,0xb675cf,.012,1);
  organic(nucleus,.35,0x962797,[.29,.30,.26],[1, .96,1],3,{granular:true,roughness:.4});
  // Place pores only on the retained portion of the nuclear envelope.
  for (let i=0;i<46;i++) {
    const a=i*2.39996, y=1-2*(i+.5)/46, r=Math.sqrt(1-y*y);
    const p=new THREE.Vector3(r*Math.cos(a),y,r*Math.sin(a));
    if (p.y*Math.sin(.35)+p.z*Math.cos(.35)>.28) continue;
    const pore=add(new THREE.TorusGeometry(.048,.015,6,14),material(0xd29cd8),
      p.clone().multiplyScalar(.962).toArray(),null,nuclearShell);
    pore.quaternion.setFromUnitVectors(new THREE.Vector3(0,0,1),p);
  }
  for(let i=0;i<4;i++) {
    const loop=[];
    for(let k=0;k<=120;k++) {
      const a=k/120*TAU+i*1.51, phase=i*2.4;
      const r=.53+.115*Math.sin((3+i)*a+phase)+.064*Math.cos(11*a-phase)+.035*Math.sin(17*a+phase);
      loop.push([r*Math.cos(a)+.072*Math.cos(9*a+phase),r*Math.sin(a),-.18+.27*Math.sin(3*a+i)+.07*Math.cos(11*a)]);
    }
    tube(nuclearShell,loop,.013,i%2?0xb965c7:0x984daf,{roughness:.45,segments:142});
    beadInstances(nuclearShell,loop.filter((_,i)=>i%5===1),.032,i%2?0xca8ddd:0x8544a2,[1,.86,1]);
  }
  // The slice normal is pitched above the viewer. Leave enough of the curved
  // outer membrane below the cut for its volume to read from the front.
  function buildMitochondrion() {
    const organelle = new THREE.Group();
    const bend = (x:number) => .49*x*x + .009*Math.cos(x*14);
    const breadth = (x:number) => 1 + .40*(x/.54)**2;
    const cutAngle = Math.acos(.22);
    const outer = new THREE.SphereGeometry(1,64,28,0,TAU,cutAngle,Math.PI-cutAngle);
    outer.rotateX(Math.PI/2);
    const v = outer.attributes.position;
    for (let k=0;k<v.count;k++) {
      const x = .54*v.getX(k), width=breadth(x);
      v.setXYZ(k,x,.252*v.getY(k)*width+bend(x),.307*v.getZ(k)*width);
    }
    outer.computeVertexNormals();
    const skin = microSurface(material(0xe86324,{roughness:.35,metalness:.035,
      side:THREE.DoubleSide,emissive:0xb8340d,emissiveIntensity:.19}),'tissue');
    add(outer,skin,null,null,organelle);
    const edge = Array.from({length:64},(_,i)=>new THREE.Vector3().fromBufferAttribute(v,i));
    const lip = new THREE.CatmullRomCurve3(edge,true);
    add(new THREE.TubeGeometry(lip,96,.014,7,true),material(0xff9c4b,{roughness:.39}),null,null,organelle);

    // One continuous inner membrane. The six cristae form pockets with narrow
    // necks, alternating along the long axis. Recess each wall into the matrix.
    const path:THREE.Vector3[]=[];
    for (const side of [1,-1]) {
      for (let j=0;j<144;j++) {
        const a=Math.PI*j/144;
        const x=side*.495*Math.cos(a), height=.206*Math.sin(a)*breadth(x);
        let inset=0;
        for (let k=0;k<3;k++) {
          const center=side*((k-1)*.264+.066);
          const u=(x-center)/(.036+.004*Math.cos(k+side));
          inset+= (1.28+.17*Math.sin(k*5+side))*Math.exp(-Math.pow(u,4));
        }
        path.push(new THREE.Vector3(x+.012*inset,bend(x)+side*height*(1-inset),
          .051*breadth(x)+.012*Math.cos(a*8)));
      }
    }
    const fold=new THREE.CatmullRomCurve3(path,true);
    fold.arcLengthDivisions=960;
    add(new THREE.TubeGeometry(fold,320,.013,7,true),material(0xffc45e,{roughness:.33}),null,null,organelle);
    const wall=new THREE.PlaneGeometry(1,1,320,6);
    const tint=[];
    for (let i=0;i<wall.attributes.position.count;i++) {
      const p=fold.getPointAt(wall.attributes.uv.getX(i));
      const depth=wall.attributes.uv.getY(i);
      const fraction=Math.sqrt(Math.max(0,1-(p.x/.54)**2-((p.y-bend(p.x))/(.252*breadth(p.x)))**2));
      wall.attributes.position.setXYZ(i,p.x,p.y,THREE.MathUtils.lerp(p.z,-.292*fraction*breadth(p.x),depth));
      tint.push(1-.77*depth,.97-.82*depth,.74-.57*depth);
    }
    wall.setAttribute('color',new THREE.Float32BufferAttribute(tint,3));
    wall.computeVertexNormals();
    const film=microSurface(material(0xfb832c,{roughness:.41,side:THREE.DoubleSide}),'tissue');
    film.vertexColors=true;
    add(wall,film,null,null,organelle);
    return organelle;
  }
  // The three poses share buffers and materials, including the folded membrane.
  const example = buildMitochondrion();
  for (const [x,y,z,yaw,pitch,scale] of [
    [1.31,.84,-.18,-.75,-.51,.81],
    [1.07,-.66,1.16,.59,-.75,1.11],
    [-1.41,-.18,.98,-1.02,-.68,1.02]
  ]) {
    const organelle = z<0 ? example : example.clone();
    organelle.userData.representative = z<0;
    organelle.position.set(x,y,z);
    organelle.rotation.set(pitch,-.085,yaw,'ZYX');
    organelle.scale.setScalar(scale);
    mitochondria.add(organelle);
  }

  // Sweep a flattened, closed lumen around the lower half of the nucleus.
  // Rounded ends and a lowered leading edge keep its cut face in view.
  const ribosomeSites: number[][] = [], smallSubunits:number[][] = [];
  const nc = nuclearShell.position.clone().add(nucleus.position).sub(membranes.position);
  const around=18, along=100;
  const erAnchor=new THREE.Vector3();
  for (let i=0;i<6;i++) {
    const sheet = new THREE.SphereGeometry(1,around,along);
    const vertices=sheet.attributes.position;
    const gradient:number[]=[];
    for (let row=0;row<=along;row++) {
      const u=row/along;
      const a=(u-.5)*(3.97-.090*i)+.08*Math.sin(i*1.4);
      const end=Math.sin(Math.PI/2*Math.min(1,Math.min(u,1-u)*16));
      const wave=.030*Math.sin(6*a+.56*i)+.014*Math.cos(11*a-.44*i);
      const y=.063-.127*i-(.351-.018*i)*Math.cos(a)+wave;
      const radius=1.08-.056*i+.046*Math.sin(5*a+.84*i);
      const width=(.203-.009*i+.033*Math.cos(4*a-.76*i))*end;
      for (let col=0;col<=around;col++) {
        const phase=TAU*(col/around-.5);
        const radial=Math.cos(phase), height=Math.sin(phase);
        const r=radius+width*radial;
        let x=.064+1.035*r*Math.sin(a), z=-.145+r*Math.cos(a);
        const py=y+(.040+.034*radial*radial)*height*end-.077*(r-radius);
        // In the focused view the nucleus is shifted relative to the sheets.
        const dx=x-nc.x, dz=z-nc.z;
        const clearance=Math.sqrt(Math.max(0,.985**2-(py-nc.y)**2));
        const dilation=Math.max(1,clearance/Math.hypot(dx,dz));
        x=nc.x+dx*dilation;
        z=nc.z+dz*dilation;
        vertices.setXYZ(row*(around+1)+col,x,py,z);
        const rim=THREE.MathUtils.smoothstep(radial,.46,1);
        const shade=.62+.20*height+.10*Math.cos(3*a+2*i);
        gradient.push(.014*shade+.064*rim,.19*shade+.131*rim,.32*shade+.16*rim);
      }
    }
    sheet.computeVertexNormals();
    if (i===0) erAnchor.fromBufferAttribute(vertices,34*(around+1)+around/2);
    sheet.setAttribute('color',new THREE.Float32BufferAttribute(gradient,3));
    const sac=microSurface(material(0xffffff,{metalness:.05,roughness:.38,
      emissive:0x105371,emissiveIntensity:.19}),'tissue');
    sac.vertexColors=true;
    add(sheet,sac,null,null,erSheets);
    // Anchor both subunits to the same point and normal on the cytosolic face.
    for (let k=0;k<32;k++) {
      const row=4+Math.floor((k+scatter())*92/32);
      const col=8+Math.floor(scatter()*8);
      const vertex=row*(around+1)+col;
      const target=new THREE.Vector3().fromBufferAttribute(vertices,vertex);
      const normal=new THREE.Vector3().fromBufferAttribute(sheet.attributes.normal,vertex);
      ribosomeSites.push(target.addScaledVector(normal,.020).toArray());
      smallSubunits.push(target.addScaledVector(normal,.022).toArray());
    }
  }
  beadInstances(erSheets,ribosomeSites,.025,0x9cc6cd);
  beadInstances(erSheets,smallSubunits,.016,0xffcc99);

  // Golgi cisternae have a pinched central lumen and fuller budding margins.
  if (single) golgiStack.position.set(.08,.14,.04);
  const buds:number[][]=[];
  for (let i=0;i<5;i++) {
    const sac=cisterna(golgiStack,.492-.014*i,.210,.031, i%2 ? 0xe96522 : 0xf98028,
      [-.424+.019*i,-1.091+i*.098,1.118+.014*i],.095,i*.52);
    const p=sac.geometry.attributes.position;
    for (let k=0;k<p.count;k++) {
      const t=sac.geometry.attributes.uv.getY(k);
      const rim=Math.sin(t*Math.PI);
      const edgeScale=1+.35*(1-rim*rim);
      const x=p.getX(k)*edgeScale, z=p.getZ(k)*edgeScale;
      const height=-Math.cos(t*Math.PI)*(.024+.026*rim*rim);
      p.setXYZ(k,x,height+.42*x*x+.014*Math.sin(x*10+z*6+i*.41),z);
    }
    sac.geometry.computeVertexNormals();
    sac.rotation.set(-.30,.13,-.153);
    sac.material.transparent=false;
    sac.material.opacity=1;
    sac.material.roughness=.43;
    sac.updateMatrix();
    for (const side of [-1,1]) {
      const tip=new THREE.Vector3(side*(.54-.014*i),.102,.046*Math.sin(i*2));
      buds.push(tip.applyMatrix4(sac.matrix).toArray());
    }
  }
  beadInstances(golgiStack,buds,.038,0xff922e,[1.1,.94,1]);
  // Lysosomes and other small vesicles in the cytoplasm.
  const lysosome = specimenPart(euk, '溶酶体', '酸性腔室内的水解酶参与分解和回收大分子。');
  for (const [vesicle,x,y,z,color] of [
    [lysosome,-1.045,-.876,1.305,0xc357be],
    [euk,.33,-1.105,1.25,0xc05689],
    [euk,.26,-.65,1.28,0x4ba9d1]
  ] as const) {
    const core=ball(vesicle, .14, color, [x, y, z], { roughness:.28, segments: 28, rings: 20 });
    microSurface(core.material,'sugar');
    ball(vesicle, .162, color, [x, y, z], { glass: true, opacity: .47, segments: 22, rings: 16 });
    for (let k = 0; k < 4; k += 1) {
      const a = k / 4 * TAU;
      ball(vesicle, 0.022, 0xffe6ab, [x + Math.cos(a) * 0.07, y + Math.sin(a) * 0.06, z + .123], { glow: .17, segments: 6, rings: 4 });
    }
  }
  const inclusions=[];
  for(let i=0;i<115;i++){
    const a=scatter()*TAU, r=1.38+.47*scatter();
    inclusions.push([r*Math.cos(a),r*.88*Math.sin(a),(scatter()-.5)*1.38]);
  }
  beadInstances(cytoplasm,inclusions,.034,0xf09b90);
  group.add(euk);

  if (single) {
    const annotations: Array<[THREE.Group, number[], string]> = [
      [nucleus, [-0.22, 0.9, 0.61], '淡紫色球体是细胞核，双层核膜将核内空间与细胞质隔开。细胞的大部分 DNA 保存在这里。信使 RNA 在核内转录、加工，经核孔进入细胞质后由核糖体翻译。'],
      [mitochondria, example.position.toArray(), '橙色短棒是线粒体。它的内膜向内折叠成嵴，增加了可容纳呼吸链和 ATP 合酶的膜面积。细胞有氧呼吸产生的大部分 ATP 在这里合成。'],
      [membranes, erAnchor.toArray(), '沿青绿色膜片看，标线指向粗面内质网。附着的核糖体合成分泌蛋白，蛋白质进入内质网后由囊泡送往高尔基体加工、分拣。这些协作的膜性区室属于内膜系统。'],
    ];
    for (const [part, position, explanation] of annotations) {
      const anchor = new THREE.Vector3(...position).add(part.position);
      label(group, part.name, anchor.toArray());
      group.userData.labels.at(-1).explanation = explanation;
    }
    return setDistance(group, 10.2);
  }

  const ribosome=ribosomeSites.reduce((best,p)=>p[2]+p[0]*.35>best[2]+best[0]*.35?p:best);
  label(group, '真核细胞', [2.85,1.98,0], 'EUKARYOTE');
  label(group, '细胞核', [2.93,.51,-.24], 'NUCLEUS');
  label(group, '线粒体', mitochondria.children[1].position.clone().add(euk.position).toArray(), 'MITOCHONDRION');
  label(group, '内膜系统', erAnchor.add(euk.position).toArray(), 'ENDOMEMBRANE');
  label(group, '80S 核糖体', new THREE.Vector3(...ribosome).add(euk.position).toArray(), '80S RIBOSOME');
  return setDistance(group, 20.2);
}
