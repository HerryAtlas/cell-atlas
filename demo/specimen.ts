import { observationViews } from '../src/specimens/observation-views.ts';
import { mountObservation, observationSteps } from '../src/observation-steps.js';
import * as T from 'three';
import { membraneComparison } from '../src/specimens/membrane-comparison.ts';
import { channelSample, disposeSample, lipidSample, moleculePick, moleculeText, type MoleculePick } from '../src/specimens/membrane-detail.ts';
import { membraneMarks } from '../src/specimens/membrane-marks.ts';
import { explodedLabels } from './exploded-labels.ts';
import { tissueLight } from './tissue-light.ts';
import { pairDisplay } from './cell-display.ts';
import { detailCopy } from '../src/specimens/surface.ts';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { specimenStudio, specimenShadows } from '../src/specimens/studio.ts';
import { mountProcessPanel } from '../src/process-panel.js';
import { teachingProcesses } from '../src/specimen-stages.js';
import { catalog, createAssembly, type Specimen, type Assembly } from '../src/specimens/catalog.ts';
import { observation } from './specimen-notes.js';
import previews from './model-previews.jpg?inline';

interface Controls {
  models: HTMLSelectElement; parts: HTMLSelectElement; rate: HTMLSelectElement;
  catalog: HTMLDialogElement; files: HTMLDetailsElement;
  exposure: HTMLInputElement; time: HTMLInputElement; address: HTMLInputElement;
  brightness: HTMLOutputElement; percent: HTMLOutputElement;
  reset: HTMLButtonElement; focus: HTMLButtonElement; isolate: HTMLButtonElement; visibility: HTMLButtonElement;
}
function $<K extends string>(id: K): K extends keyof Controls ? Controls[K] : HTMLElement;
function $(id: string) {
  const el = document.getElementById(id);
  if (!el) throw Error('Missing viewer control: ' + id);
  return el;
}
function required<T>(value: T | undefined | null, name: string): T {
  if (value == null) throw Error('Missing model data: '+name);
  return value;
}
const offline = import.meta.env.MODE === 'portable';
const stage = $('stage');
const views: Record<string,[number,number,number]> = {
  '正视': [0,0,1], '侧视': [1,0,0], '俯视': [0,1,.0001],
  '45°': [.8,.55,1], '背面': [0,0,-1],
};
const clipNames = {Demonstration:'过程演示', Explode:'展开', Reassemble:'重新组合'};
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let renderer: T.WebGLRenderer, scene: T.Scene, display: ReturnType<typeof viewer> | null, version = 0;

function button(parent: HTMLElement, name: string, click: () => void) {
  const el = document.createElement('button');
  el.textContent = name;
  el.onclick = click;
  parent.append(el);
  return el;
}
function stepFromHash() {
  const match=/^#(0?[1-9]|1[0-4])\/([1-4])$/.exec(location.hash);
  return match ? Number(match[2])-1 : -1;
}
function currentItem() {
  const hash = location.hash.slice(1).split('/')[0];
  const requested = hash ? 'cell_' + hash.padStart(2,'0') : new URLSearchParams(location.search).get('id');
  return catalog.find(model=>model.id===requested) || catalog[0];
}
function change(id: string) {
  if ($('catalog').open) $('catalog').close();
  if (id !== currentItem().id) location.hash = id.slice(-2);
}
function navigate(delta: number) {
  const i = catalog.indexOf(currentItem());
  change(catalog[(i + delta + catalog.length) % catalog.length].id);
}
function menu() {
  for (const model of catalog) {
    $('models').add(new Option(model.title,model.id));
    const tile = button($('tiles'),model.title,()=>change(model.id));
    const thumb = new Image();
    thumb.decoding = 'async';
    thumb.alt = '';
    // The contact sheet is only used for the small navigation thumbnails.
    thumb.src = previews;
    thumb.style.left = -model.index * 100 + '%';
    const thumbnail = document.createElement('span');
    thumbnail.append(thumb);
    tile.prepend(thumbnail);

  }
  $('browse').onclick = ()=>$('catalog').showModal();
  $('dismiss').onclick = ()=>$('catalog').close();
  $('catalog').onclick = event=>{ if(event.target===$('catalog')) $('catalog').close(); };
  $('models').onchange = ()=>change($('models').value);
  $('next').onclick = ()=>navigate(1);
  $('prev').onclick = ()=>navigate(-1);
  document.addEventListener('click', event=>{
    if (!$('files').contains(event.target as Node)) $('files').open = false;
  });
  window.addEventListener('hashchange', showModel);
}
function downloads(item: Specimen, assembly: Assembly) {
  const procedure=observationSteps(item.route);
  const metadata = {
    procedure,
    id: item.id, route: item.route, title: item.title,
    parts: assembly.parts, clips: assembly.animations.map(({name,duration})=>({name,duration})),
    teaching: teachingProcesses[item.route as keyof typeof teachingProcesses],
  };
  $('downloads').replaceChildren();
  function download(title: string, extension: string, make: () => Blob | Promise<Blob | null>) {
    const el = button($('downloads'), title, async ()=>{
      const file = await make();
      if (!file) return;
      const anchor = document.createElement('a');
      anchor.download = item.id+extension;
      const url = URL.createObjectURL(file);
      anchor.href = url;
      anchor.click();
      setTimeout(()=>URL.revokeObjectURL(url),10000);
      $('files').open = false;
    });
    el.type = 'button';
  }
  download('保存当前视角','.png',()=>new Promise<Blob | null>(resolve=>renderer.domElement.toBlob(resolve,'image/png')));
  if(procedure) {
    const lines=procedure.rows.map(([name,text],i)=> (i+1)+'. '+name+'\r\n'+text);
    const content=[item.title+' · '+procedure.title,...lines].join('\r\n\r\n');
    download('保存'+procedure.title,'.txt',()=>new Blob(['\uFEFF',content],{type:'text/plain;charset=utf-8'}));
  }
  download('结构与动画清单','.json',()=>new Blob([JSON.stringify(metadata,null,2)],{type:'application/json'}));
}
function studio() {
  renderer = new T.WebGLRenderer({antialias:true,alpha:false,powerPreference:'high-performance',preserveDrawingBuffer:true});
  renderer.outputColorSpace = T.SRGBColorSpace;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFShadowMap;
  renderer.setPixelRatio(Math.min(devicePixelRatio,2));
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = Number($('exposure').value)/100;
  stage.prepend(renderer.domElement);
  scene = new T.Scene();
  // Procedural studio background. The specimen itself is always live geometry.
  const backdrop = document.createElement('canvas');
  backdrop.width = backdrop.height = 512;
  const paint = required(backdrop.getContext('2d'),'2D background');
  const wash = paint.createRadialGradient(235,219,14,256,256,268);
  wash.addColorStop(0, '#122637');
  wash.addColorStop(.54, '#050e1a');
  wash.addColorStop(.74, '#061522');
  wash.addColorStop(1, '#091c28');
  paint.fillStyle = wash;
  paint.fillRect(0,0,512,512);
  scene.background = new T.CanvasTexture(backdrop);
  scene.background.colorSpace = T.SRGBColorSpace;
  specimenStudio(renderer,scene);
  for (const child of scene.children) {
    if (child instanceof T.Light) child.layers.enable(2);
  }
  $('exposure').oninput = ()=>{
    renderer.toneMappingExposure = Number($('exposure').value)/100;
    $('brightness').value = $('exposure').value+'%';
    display?.render();
  };
  new ResizeObserver(()=>display?.resize()).observe(stage);
  renderer.domElement.addEventListener('webglcontextlost', event=>{
    event.preventDefault();
    failure('图形上下文已中断，请重新载入模型。');
  });
  let previous = performance.now();
  renderer.setAnimationLoop(now=>{
    const seconds = T.MathUtils.clamp((now-previous)/1000,0,.2);
    previous = now;
    display?.animate(seconds);
  });
}
function release(root: T.Object3D) {
  const materials = new Set<T.Material>();
  const geometries = new Set<T.BufferGeometry>();
  root.traverse(node=>{
    if (!(node instanceof T.Mesh || node instanceof T.Points || node instanceof T.Line)) return;
    if(node instanceof T.InstancedMesh) node.dispose();
    if(node.geometry) geometries.add(node.geometry);
    if(node.material) for(const mat of [node.material].flat()) materials.add(mat);
  });
  for (const obj of [...materials,...geometries]) obj.dispose();
  root.removeFromParent();
}

function viewer(item: Specimen, meta: Assembly) {
  const root = meta.scene;
  const optics = item.index < 8 ? tissueLight(renderer) : null;
  const mixer = new T.AnimationMixer(root);
  const parts = new Map(meta.parts.map(part=>[part.objectId,required(root.getObjectByName(part.objectId),part.objectId)]));
  const clips = new Map(meta.animations.map(clip=>[clip.name,clip]));
  const clipFor = (key: string) => required(clips.get(key),key);
  const demo = clipFor('Demonstration');
  const process = teachingProcesses[item.route as keyof typeof teachingProcesses];
  // A shallow oblique view keeps stacked membranes and optics separated.
  // The five calibrated view buttons are independent of this initial pose.
  const defaultView = ['cell_02','cell_04','cell_07','cell_08','cell_09','cell_10','cell_12'].includes(item.id) ? 'overview' : process || ['cell_01','cell_03','cell_05'].includes(item.id) ? '正视' : '45°';
  const subject = process ? required(parts.get(item.id==='cell_11'?'Fraction_Tubes':'Microtubule'), 'teaching subject') : root;
  const canvas = renderer.domElement;
  const angleButtons = new Map<string,HTMLButtonElement>();
  const controlsByName = new Map<string,HTMLButtonElement>();
  const highlight = new Map<T.Mesh,T.Material>();
  const ray = new T.Raycaster();
  let camera: T.PerspectiveCamera | T.OrthographicCamera, orbit: OrbitControls;
  let selected: T.Object3D | null = null, action: T.AnimationAction | null = null, isolate = false, view = defaultView, target = subject;
  let down: {id:number,x:number,y:number} | null = null;
  let dirty = true;
  let panMode = false, manualView = false;
  const back = $('backToAssembly');
  const marks = item.id==='cell_02' ? membraneMarks(stage) : null;
  let picked:MoleculePick|undefined, molecule:T.Object3D|null=null;
  let sample:T.Object3D|null=null;
  const comparison=marks ? membraneComparison(stage,switchMolecule) : null;
  // A detail view is a temporary excursion. Keep the original projection as
  // well as the pose so returning also works after a zoom anchored off-centre.
  const walkthrough=observationViews(item.route);
  let guided=-1;
  let saved: {
    position:T.Vector3, center:T.Vector3, zoom:number, view:string, manual:boolean,
    hidden:T.Object3D[],
    pan:boolean, time:number|null, picked?:MoleculePick, selected:T.Object3D | null, aspect:number, span:number
  } | null = null;
  let follow:T.Object3D | null = null;
  const followPoint = new T.Vector3(), shift = new T.Vector3();
  const axisNow = () => camera.position.clone().sub(orbit.target).normalize();
  function rememberView(){
    if(saved) return;
    saved = {
      position:camera.position.clone(), center:orbit.target.clone(), zoom:camera.zoom,
      view, manual:manualView, pan:panMode, time:action?.time ?? null, selected, picked,
      aspect:stage.clientWidth / Math.max(1,stage.clientHeight),
      span:camera instanceof T.OrthographicCamera ? camera.top : 0,
      hidden:Array.from(parts.values()).filter(node=>!node.visible),
    };
  }
  function leaveGuide(){
    if(guided<0) return;
    guided=-1;
    procedurePanel?.highlight(-1);
  }
  function forgetDetail() {
    leaveGuide();
    saved = follow = null;
    back.hidden = true;
  }
  const rotateButton = $('rotateView'), panButton = $('panView');
  function setDragMode(pan: boolean) {
    panMode = pan;
    stage.dataset.drag = pan ? 'pan' : 'rotate';
    rotateButton.setAttribute('aria-pressed', String(!pan));
    panButton.setAttribute('aria-pressed', String(pan));
    if (!orbit) return;
    orbit.mouseButtons.LEFT = pan ? T.MOUSE.PAN : T.MOUSE.ROTATE;
    orbit.touches.ONE = pan ? T.TOUCH.PAN : T.TOUCH.ROTATE;
    // Right-drag and two fingers work in either mode.
    orbit.mouseButtons.RIGHT = T.MOUSE.PAN;
    orbit.touches.TWO = T.TOUCH.DOLLY_PAN;
  }
  function freeViewTools(visible: boolean) {
    $('freeView').hidden = $('viewHelp').hidden = !visible;
    if (!visible) setDragMode(false);
  }
  rotateButton.onclick = () => setDragMode(false);
  panButton.onclick = () => setDragMode(true);
  $('centerView').onclick = () => {
    if(guided>=0) returnToAssembly();
    view = defaultView;
    frame((saved || isolate) && selected ? selected : root);
  };
  freeViewTools(false);
  scene.add(root);
  specimenShadows(root);
  function revealFrame(){
    // On a phone the last rows are below the canvas. Bring the still and its
    // caption back together without changing keyboard focus or zoom.
    if(matchMedia('(max-width:820px)').matches && stage.getBoundingClientRect().top < 0) {
      $('viewer').scrollIntoView({block:'start',behavior:'instant'});
    }
  }
  function guideView(index:number){
    if(!walkthrough?.[index]) return;
    if(saved && guided<0) returnToAssembly();
    if(isolate) {choose(null);frame(root);}
    rememberView();
    previousTap=null;
    if(action) action.paused=true;
    choose(null);
    for(const node of parts.values()) node.visible=true;
    guided=index;
    setDragMode(false);
    back.textContent=$('freeView').hidden ? '返回原视角' : '返回展开图';
    back.setAttribute('aria-label',back.textContent);
    back.title='结束分步观察，恢复原视角和进度';
    back.hidden=false;
    timeline();
    procedurePanel?.highlight(-1,guided);
    view='正视';
    frame(root);
    revealFrame();
  }
  const procedurePanel=mountObservation($('procedure'),item.route,(time:number)=>{
    if(action?.getClip()!==demo || saved || isolate || selected) play(demo);
    seek(time,true);
    revealFrame();
  },$('clipText'),walkthrough ? guideView : undefined);
  const processPanel = process ? mountProcessPanel($('process'),process, (time:number)=>{
    if (action?.getClip()!==demo) play(demo);
    seek(time, false);
  }) : null;
  const rims: {node:T.Object3D,label:HTMLSpanElement,point:T.Vector3}[] = [];
  if(item.id==='cell_11'){
    const nodes = subject.children.filter(n=>n instanceof T.Mesh && n.geometry instanceof T.TorusGeometry);
    for(const node of nodes.sort((a,b)=>a.position.x-b.position.x)){
      const label = document.createElement('span');
      label.className = 'tube-label';
      label.textContent = process.stages[rims.length].label;
      stage.append(label);
      rims.push({node,label,point:new T.Vector3()});
    }
  }

  // Project each mesh separately. One box around the entire scene includes
  // a lot of empty space when looking across the pair of cells at an angle.
  function corners(box: T.Box3, matrix: T.Matrix4 | null, points: T.Vector3[]) {
    const {min,max} = box;
    for (let i=0;i<8;i++) {
      const p = new T.Vector3(i&1 ? max.x : min.x, i&2 ? max.y : min.y, i&4 ? max.z : min.z);
      points.push(matrix ? p.applyMatrix4(matrix) : p);
    }
    return points;
  }
  function measure(node: T.Object3D) {
    const points: T.Vector3[] = [], matrix = new T.Matrix4();
    node.updateWorldMatrix(true,true);
    node.traverse(mesh=>{
      if (!(mesh instanceof T.Mesh || mesh instanceof T.Line || mesh instanceof T.Points)) return;
      const geometry = mesh.geometry;
      if (!geometry.boundingBox) geometry.computeBoundingBox();
      if (!(mesh instanceof T.InstancedMesh)) corners(geometry.boundingBox,mesh.matrixWorld,points);
      else for (let i=0;i<mesh.count;i++) {
        mesh.getMatrixAt(i,matrix);
        corners(geometry.boundingBox,matrix.premultiply(mesh.matrixWorld),points);
      }
    });
    return points;
  }
  const basePoints = measure(root);
  const explosion = mixer.clipAction(clipFor('Explode'));
  explosion.setLoop(T.LoopOnce,1);
  explosion.clampWhenFinished = true;
  explosion.play();
  explosion.time = explosion.getClip().duration;
  mixer.update(0);
  const openPoints = basePoints.concat(measure(root));
  const labels = item.index>=1 ? explodedLabels(stage,parts,(node,anchor)=>{
    // The displayed label can point at an inner leaflet or a glycolipid.
    const pick=marks ? moleculePick(node,node.userData.molecule==='lipid'
      ? {object:anchor.children[0],instanceId:0} : {object:anchor}) : undefined;
    inspect(node,true,pick);
  }) : null;
  explosion.stop();
  root.updateMatrixWorld(true);
  const gallery = item.id==='cell_01' ? pairDisplay(required(root.getObjectByName('MAIN_STRUCTURE'),'cell pair') as T.Group) : null;
  const captions: {caption:HTMLElement,part:T.Object3D,point:T.Vector3,assembly:boolean}[]=[];
  if(gallery){
    scene.add(gallery.stands);
    function captionFor(part:T.Object3D,title:string,point:T.Vector3,assembly:boolean){
      const caption=document.createElement(assembly ? 'span' : 'button');
      if (!assembly) {
        caption.onclick=()=>inspect(part,true);
        caption.setAttribute('aria-label','聚焦'+title);
      }
      caption.className=assembly ? 'cell-caption' : 'cell-caption part-caption';
      caption.textContent=title;
      stage.append(caption);
      captions.push({caption,part,point,assembly});
    }
    for(const row of gallery.labels) captionFor(row.object,row.text,row.point,true);
    // Measure the final geometry for labels only once, not on every frame.
    explosion.reset().play();
    explosion.time=explosion.getClip().duration;
    mixer.update(0);
    for(const {objectId,title} of meta.parts){
      const part=parts.get(objectId)!;
      const box = new T.Box3().setFromObject(part,true);
      const point = box.getCenter(new T.Vector3());
      point.y=box.min.y-.02;
      captionFor(part,objectId==='Nucleus'?'细胞核':partTitle(objectId,title),point,false);
    }
    explosion.stop();
    root.updateMatrixWorld(true);
  }
  const subjectBounds = new T.Box3().setFromObject(subject);
  if (item.id==='cell_11') {
    // Leave the arc above the rims free. Show the centrifuge itself again
    // when switching to an equipment view or selecting one of its parts.
    subjectBounds.max.y += subjectBounds.getSize(new T.Vector3()).y * .87;
    root.traverse(node=>{ if(node instanceof T.Mesh || node instanceof T.Line || node instanceof T.Points) node.layers.set(1); });
    subject.traverse(node=>{ if(node instanceof T.Mesh || node instanceof T.Line || node instanceof T.Points) node.layers.set(0); });
  }
  const subjectPoints = corners(subjectBounds,null,[]);
  let pairFraming: {closed:number,open:number}|null=null;
  function detailSubject(node:T.Object3D) {
    return (node===selected && molecule) || node;
  }
  function frame(node: T.Object3D, direction?: T.Vector3) {
    target = node || root;
    const demonstration = process && target===subject && action?.getClip()===demo;
    const aim = guided>=0 && target===root ? walkthrough?.[guided] : undefined;
    const targets = aim?.parts?.map(id=>required(parts.get(id),id)) ?? [];
    if(aim?.anchor) root.traverse(part=>{
      if(part.userData.observationAnchor===aim.anchor) targets.push(part);
    });
    const points = targets.length ? targets.flatMap(measure)
      : demonstration ? subjectPoints : target!==root ? measure(detailSubject(target))
      : action && action.getClip()!==demo ? openPoints : basePoints;
    const width = Math.max(1,stage.clientWidth), height = Math.max(1,stage.clientHeight);
    const aspect = width/height;
    renderer.setSize(width,height,false);
    const axis = aim ? new T.Vector3(...aim.axis).normalize() : direction ?? (view==='overview'?new T.Vector3(.36,.31,1):new T.Vector3(...views[view])).normalize();
    const right = new T.Vector3().crossVectors(new T.Vector3(0,1,0),axis).normalize();
    const up = new T.Vector3().crossVectors(axis,right);
    const perspective = view==='45°' || view==='overview';
    const pad = aim ? (aim.pad ?? 1.11) : demonstration ? 1.24 : labels && action && action.getClip()!==demo ? 1.21 : 1.10;
    const slope = perspective ? Math.tan(19*Math.PI/180)/pad : 0;
    // At depth z, the perspective frustum needs an extra z * slope margin
    // on each side. The midpoint of the resulting limits centres the image.
    const box = new T.Box3(), p = new T.Vector3();
    for (const point of points) {
      const x=point.dot(right), y=point.dot(up), z=point.dot(axis);
      box.min.min(p.set(x-z*slope*aspect, y-z*slope, z));
      box.max.max(p.set(x+z*slope*aspect, y+z*slope, z));
    }
    const mid = box.getCenter(new T.Vector3());
    const center = right.multiplyScalar(mid.x).addScaledVector(up,mid.y).addScaledVector(axis,mid.z);
    const size = box.getSize(new T.Vector3());
    let span = Math.max(.025,size.y/2,size.x/(2*aspect))*pad;
    pairFraming=null;
    if(!aim && gallery && target===root && view==='正视' && axis.z>.9999){
      center.set(0,-.04,0);
      const closed=Math.max(.91,1.67/aspect);
      const open=Math.max(1.7,2.82/aspect);
      pairFraming={closed,open};
      span=closed;
    }
    let depth = Math.max(.02+size.z/2, span/Math.tan(19*Math.PI/180) - (perspective ? mid.z : 0));
    follow = saved && target!==root ? detailSubject(target) : null;
    if (follow) {
      // Frame the same bounding sphere from every angle. A long thin
      // structure can then rotate through a quarter turn without clipping.
      const bounds = new T.Box3().setFromObject(follow,true);
      if (selected?.userData.molecule==='channel' && molecule) molecule.getWorldPosition(center);
      else bounds.getCenter(center);
      let r2=.0001;
      for(const point of points) r2=Math.max(r2,point.distanceToSquared(center));
      span=Math.sqrt(r2)*1.1/Math.min(1,aspect);
      depth=span/Math.sin(19*Math.PI/180);
      follow.getWorldPosition(followPoint);
    }
    camera = perspective ? new T.PerspectiveCamera(38,aspect,.01,200)
      : new T.OrthographicCamera(-span*aspect,span*aspect,span,-span,.01,200);
    if (!(demonstration && item.id==='cell_11')) camera.layers.enable(1);
    if (isolate) camera.layers.set(2);
    ray.layers.mask = camera.layers.mask;
    camera.position.copy(center).addScaledVector(axis,depth);
    orbit?.dispose();
    orbit = new OrbitControls(camera,canvas);
    orbit.target.copy(center);
    orbit.minDistance = .02;
    orbit.maxDistance = Math.max(depth*5,15);
    orbit.minZoom = .18;
    orbit.maxZoom = 15;
    orbit.zoomToCursor = !saved && !$('freeView').hidden;
    orbit.screenSpacePanning = true;
    setDragMode(panMode);
    orbit.update();
    manualView = !!direction || !!aim;
    down = null;
    orbit.addEventListener('change',()=>{
      if (!manualView) {
        manualView = true;
        for (const el of angleButtons.values()) el.setAttribute('aria-pressed','false');
      }
      dirty = true;
    });
    for (const [name,el] of angleButtons) el.setAttribute('aria-pressed',String(!manualView && name===view));
    dirty = true;
  }
  function resize() {
    const width = stage.clientWidth, height = stage.clientHeight;
    if (!width || !height) return;
    if (!manualView) {
      frame(target);
      return;
    }
    // A dock resize or wrapping toolbar must not replace the orbit target,
    // cancel the current drag or throw away a student's chosen magnification.
    renderer.setSize(width,height,false);
    if (camera instanceof T.PerspectiveCamera) camera.aspect = width / height;
    else camera.left = -(camera.right = camera.top * width / height);
    camera.updateProjectionMatrix();
    dirty = true;
  }
  function restoreHighlights() {
    for(const [mesh,original] of highlight){
      if (!Array.isArray(mesh.material)) mesh.material.dispose();
      mesh.material = original;
    }
    highlight.clear();
  }
  function setIsolation(value: boolean) {
    // Use a camera layer instead of rewriting animated visibility. This also
    // isolates lines, point clouds and descendants of transformed parents.
    if (selected && value && marks) {
      picked ??= moleculePick(selected);
      const {unit,index}=picked;
      if(index!==undefined) sample=lipidSample(unit,index);
      else if(selected.userData.molecule==='channel') sample=channelSample(picked);
      if(sample) unit.add(sample);
      molecule=sample || unit;
      comparison?.update(selected,picked);
      const guide=moleculeText(selected.userData.molecule,molecule);
      if(guide) {
        $('note').textContent=guide.text;
        $('tip').textContent=guide.tip;
      }
    }
    if (selected) detailSubject(selected).traverse(node=>{
      if(value && sample) node.layers.set(2);
      else if(value) node.layers.enable(2);
      else node.layers.disable(2);
    });
    if(!value) {
      if(sample) disposeSample(sample);
      sample=molecule=null;
      comparison?.update();
    }
    isolate = value;
    if(camera && !value) {
      camera.layers.set(0);
      if (!(item.id==='cell_11' && action?.getClip()===demo && target===subject)) camera.layers.enable(1);
      ray.layers.mask = camera.layers.mask;
    }
    $('isolate').textContent = value ? '显示整体' : '单独查看';
    $('isolate').setAttribute('aria-pressed',String(value));
    $('visibility').disabled = !selected || value;
    dirty = true;
  }
  function switchMolecule(next:MoleculePick){
    if(!selected || !isolate || !molecule) return;
    // Translate the current orbit by the change in the specimen's centre.
    // A new fit here would silently reset panning, rotation or magnification.
    const center=(n:T.Object3D)=>{
      n.updateWorldMatrix(true,true);
      return selected?.userData.molecule==='channel' ? n.getWorldPosition(new T.Vector3())
        : new T.Box3().setFromObject(n,true).getCenter(new T.Vector3());
    };
    const oldCenter=center(molecule);
    setIsolation(false);
    picked=next;
    setIsolation(true);
    camera.layers.set(2);
    ray.layers.mask=camera.layers.mask;
    const delta=center(molecule).sub(oldCenter);
    camera.position.add(delta);
    orbit.target.add(delta);
    follow=molecule;
    follow.getWorldPosition(followPoint);
    orbit.update();
    dirty=true;
  }
  function choose(node: T.Object3D | null, pick?:MoleculePick) {
    if(isolate) setIsolation(false);
    restoreHighlights();
    selected = node;
    picked = pick;
    const part = meta.parts.find(p=>p.objectId===node?.name);
    $('parts').value = part?.objectId || '';
    const guide = observation(item.id,part?.objectId);
    $('note').textContent = guide.text;
    $('tip').textContent = guide.tip;
    $('focus').disabled = !node?.visible;
    $('visibility').disabled = !node;
    $('isolate').disabled = !node?.visible;
    $('visibility').textContent = node?.visible===false ? '显示结构' : '隐藏结构';
    $('tag').textContent = part?.title || '';
    $('tag').hidden = !node?.visible;
    if(node?.visible){
      node.traverse(mesh=>{
        if(!(mesh instanceof T.Mesh) || !mesh.material?.emissive) return;
        highlight.set(mesh,mesh.material);
        mesh.material = detailCopy(mesh.material);
        mesh.material.emissive.lerp(new T.Color(0x30cfce),item.index < 8 ? .16 : .45);
        mesh.material.emissiveIntensity = Math.max(.6,mesh.material.emissiveIntensity);
      });
    }
    dirty = true;
  }
  function partTitle(objectId:string,title:string) {
    if (objectId==='Plasma_Membrane') return '细菌细胞膜';
    if (objectId==='Animal_Plasma_Membrane') return '动物细胞膜';
    return title;
  }
  $('parts').add(new Option('整体',''));
  for (const part of meta.parts){
    const title = partTitle(part.objectId,part.title);
    $('parts').add(new Option(title,part.objectId));
  }
  function inspect(node:T.Object3D, alone:boolean, pick?:MoleculePick) {
    if (!node.visible) return;
    const fromSplit=!$('freeView').hidden && !!action;
    if (fromSplit || (marks && alone) || saved) {
      rememberView();
      leaveGuide();
      if (action) action.paused = true;
      timeline();
      back.hidden = false;
      back.title='结束观察'+node.userData.displayName+'，恢复之前的视角';
      back.textContent=fromSplit?'返回展开图':'返回整体';
      back.setAttribute('aria-label',back.textContent);
      const name=document.createElement('span');
      name.textContent=partTitle(node.name,node.userData.displayName);
      back.append(name);
      setDragMode(false);
    }
    const axis = axisNow();
    if (selected!==node || isolate) choose(node,pick || (selected===node?picked:undefined));
    if (pick) picked=pick;
    // There is no competing structure in isolation. Keep the original
    // pigment and scattering, without the cyan selection overlay.
    if (alone) restoreHighlights();
    setIsolation(alone);
    frame(node,axis);
  }
  function returnToAssembly() {
    if(!saved) return;
    previousTap=null;
    const before = saved;
    forgetDetail();
    for(const node of before.hidden) node.visible=false;
    choose(before.selected?.visible ? before.selected : null,before.picked);
    view = before.view;
    setDragMode(before.pan);
    if(before.time!==null) seek(before.time,true);
    frame(root);
    if(before.manual || Math.abs(stage.clientWidth/Math.max(1,stage.clientHeight)-before.aspect)<.001) {
      camera.position.copy(before.position);
      orbit.target.copy(before.center);
      camera.zoom=before.zoom;
      if (camera instanceof T.OrthographicCamera && before.span) {
        camera.bottom=-(camera.top=before.span);
        camera.left=-(camera.right=before.span*stage.clientWidth/Math.max(1,stage.clientHeight));
      }
      camera.updateProjectionMatrix();
      orbit.update();
      manualView=before.manual;
      for (const [name,el] of angleButtons) el.setAttribute('aria-pressed',String(!manualView && name===view));
    }
    dirty=true;
  }
  back.onclick = returnToAssembly;
  $('parts').onchange = ()=>{
    if (saved) {
      const next=parts.get($('parts').value);
      if(next?.visible) inspect(next,isolate);
      else {
        returnToAssembly();
        choose(next || null);
      }
      return;
    }
    const zoomed = target!==subject && target!==root;
    choose(parts.get($('parts').value) ?? null);
    if(zoomed || !selected) frame(selected || root);
    else if(item.id==='cell_11' && target===subject && selected!==subject) frame(root);
  };
  $('focus').onclick = ()=>{ if(selected) inspect(selected,isolate); };
  $('isolate').onclick = ()=>{
    if(!selected) return;
    if (isolate) {
      if(saved) returnToAssembly();
      else {choose(selected); frame(root);}
    } else inspect(selected,true);
  };
  $('visibility').onclick = ()=>{
    if(!selected) return;
    const part = selected;
    if(saved) returnToAssembly();
    part.visible = !part.visible;
    choose(part);
    if (!part.visible) frame(root);
  };
  // Only a single stationary primary pointer is a pick. In particular, a
  // pinch ending over a part or a drag returning to its start is not a tap.
  let previousTap:{node:T.Object3D,time:number,x:number,y:number,prior:T.Object3D|null,pick?:MoleculePick}|null=null;
  canvas.onpointerdown = event=>{
    down = event.isPrimary && event.button===0 && !event.shiftKey && !event.ctrlKey && !event.metaKey
      ? {id:event.pointerId,x:event.clientX,y:event.clientY} : null;
  };
  canvas.onpointermove = event=>{
    if (down && (event.pointerId!==down.id || Math.hypot(event.clientX-down.x,event.clientY-down.y)>5)) down = null;
  };
  canvas.onpointercancel = canvas.onlostpointercapture = ()=>{down=null;};
  canvas.onpointerup = event=>{
    const tap = down;
    down = null;
    if(!tap || event.pointerId!==tap.id || event.button!==0 || Math.hypot(event.clientX-tap.x,event.clientY-tap.y)>5) return;
    const rect = canvas.getBoundingClientRect();
    ray.setFromCamera(new T.Vector2((event.clientX-rect.left)/rect.width*2-1,1-(event.clientY-rect.top)/rect.height*2),camera);
    for(const hit of ray.intersectObject(root,true)){
      let node: T.Object3D | null = hit.object, part: T.Object3D | null = null;
      while(node && node.visible){
        if(parts.has(node.name)) part = node;
        node = node.parent;
      }
      if(!node && part){
        const twice=previousTap?.node===part && event.timeStamp-previousTap.time<380 &&
          Math.hypot(previousTap.x-event.clientX,previousTap.y-event.clientY)<12;
        if (isolate && marks) return;
        const prior=selected, oldPick=picked;
        const pick=marks ? moleculePick(part,hit) : undefined;
        if(!back.hidden && selected!==part) inspect(part,isolate,pick);
        else if(twice && (marks || !$('freeView').hidden)) {
          // Returning from a double tap also undoes its transient first highlight.
          if (marks && previousTap && !saved) choose(previousTap.prior,previousTap.pick);
          inspect(part,!!marks || isolate,pick);
        }
        else if (selected!==part) choose(part,pick);
        else if(pick) picked=pick;
        previousTap=twice ? null : {node:part,time:event.timeStamp,x:event.clientX,y:event.clientY,prior,pick:oldPick};
        return;
      }
    }
  };
  function timeline() {
    if(!action) return;
    const t = action.time, duration = action.getClip().duration;
    const pct = Math.round(100*t/duration);
    $('time').value = String(pct);
    $('percent').value = pct+'%';
    $('pause').textContent = t>=duration ? '重播' : action.paused ? '继续' : '暂停';
    if(action.getClip()===demo) processPanel?.update(t);
    procedurePanel?.highlight(action.getClip()===demo ? t : -1,guided);
    dirty = true;
  }
  function seek(time: number, pause: boolean) {
    if(!action) return;
    action.time = time;
    action.paused = pause;
    mixer.update(0);
    timeline();
  }
  function play(clip: T.AnimationClip) {
    forgetDetail();
    previousTap=null;
    const keepAxis = clip!==demo && manualView && target===root ? axisNow() : undefined;
    mixer.stopAllAction();
    for(const node of parts.values()) node.visible = true;
    choose(null);
    action = mixer.clipAction(clip);
    action.reset().setLoop(T.LoopOnce,1);
    action.clampWhenFinished = true;
    action.play();
    if(processPanel) processPanel.panel.hidden = clip!==demo;
    for(const [name,el] of controlsByName) el.setAttribute('aria-pressed',String(name===clip.name));
    freeViewTools(clip!==demo);
    $('playback').hidden = false;
    seek(0,false);
    if(process && clip===demo) view = defaultView;
    frame(clip===demo ? subject : root,keepAxis);
  }
  for(const name of Object.keys(views)){
    angleButtons.set(name,button($('angles'),name,()=>{if(guided>=0) returnToAssembly();view=name;frame((isolate || saved) && selected ? selected : root);}));
  }
  for(const [name,label] of Object.entries(clipNames)){
    controlsByName.set(name,button($('clips'),label,()=>play(clipFor(name))));
  }
  $('pause').onclick = ()=>{
    if(!action) return;
    if(action.time>=action.getClip().duration) seek(0,false);
    else { action.paused = !action.paused; timeline(); }
  };
  $('time').oninput = ()=>action && seek(Number($('time').value)*action.getClip().duration/100,true);
  $('reset').onclick = ()=>{
    forgetDetail();
    previousTap=null;
    mixer.stopAllAction();
    action = null;
    procedurePanel?.highlight(-1);
    choose(null);
    for(const node of parts.values()) node.visible = true;
    freeViewTools(false);
    $('playback').hidden = true;
    for(const el of controlsByName.values()) el.setAttribute('aria-pressed','false');
    if(processPanel) processPanel.panel.hidden = true;
    view = defaultView;
    frame(root);
  };
  function render(){
    root.updateMatrixWorld(true);
    if(follow) {
      follow.getWorldPosition(shift).sub(followPoint);
      camera.position.add(shift);
      orbit.target.add(shift);
      followPoint.add(shift);
    }
    camera.updateMatrixWorld();
    if(gallery){
      const progress=!action || action.getClip()===demo ? 0 : action.getClip()===clipFor('Explode')
        ? action.time/3 : 1-action.time/3;
      if(pairFraming && camera instanceof T.OrthographicCamera){
        const half=T.MathUtils.lerp(pairFraming.closed,pairFraming.open,T.MathUtils.smoothstep(progress,0,.72));
        camera.bottom=-(camera.top=half);
        camera.left=-(camera.right=half*stage.clientWidth/Math.max(stage.clientHeight,1));
        camera.updateProjectionMatrix();
      }
      const alignment=-camera.getWorldDirection(new T.Vector3()).z;
      const pose=guided<0 && target===root && view==='正视' && !isolate;
      const front=pose && alignment>.996 && camera.zoom<1.06;
      const fade=T.MathUtils.smoothstep(alignment,.965,.999)*(1-T.MathUtils.smoothstep(camera.zoom,1,1.24));
      gallery.setFade(pose ? fade*(1-T.MathUtils.smoothstep(progress,0,.19)) : 0);
      for(const {caption,point,part,assembly} of captions){
        caption.hidden= !front || (!assembly && (stage.clientWidth<315 || stage.clientHeight<238)) || !part.visible || (assembly ? progress>.02 || !!selected : progress<.97);
        if(!caption.hidden){
          const p=point.clone().project(camera);
          caption.style.left=(1+p.x)*50+'%';
          caption.style.top=(1-p.y)*50+'%';
          caption.classList.toggle('active',part===selected);
        }
      }
      $('tag').hidden=!selected?.visible || (front && progress>=.97 && stage.clientWidth>=315 && stage.clientHeight>=238);
    }
    const expanded=action?.getClip()===explosion.getClip() && action.time>=action.getClip().duration-.01
      || action?.getClip()===clipFor('Reassemble') && action.time<.01;
    const annotated = labels?.draw(camera,!!expanded && !saved && !isolate && target===root,selected);
    if (labels) $('tag').hidden=!selected?.visible || !!annotated;
    if(saved) $('tag').hidden = true;
    if(selected?.visible && !saved){
      const c = new T.Box3().setFromObject(selected).getCenter(new T.Vector3()).project(camera);
      if (!gallery) $('tag').hidden=!!annotated || Math.abs(c.x)>1 || Math.abs(c.y)>1 || Math.abs(c.z)>1;
      $('tag').style.left = T.MathUtils.clamp((c.x+1)*50,15,85)+'%';
      $('tag').style.top = T.MathUtils.clamp((1-c.y)*50,15,93)+'%';
    }
    rims.forEach(({node,label,point},i)=>{
      label.hidden = action?.getClip()!==demo || !node.parent?.visible || !node.visible;
      if(label.hidden) return;
      node.getWorldPosition(point).project(camera);
      label.style.left = (point.x+1)*50+'%';
      label.style.top = (1-point.y)*50+'%';
      label.classList.toggle('active',i===Math.min(3,Math.floor((action?.time ?? 0)/6)));
    });
    marks?.draw(camera,molecule,selected?.userData.molecule);
    if(optics) optics.render(scene,camera);
    else renderer.render(scene,camera);
    dirty = false;
  }
  function animate(dt: number) {
    if(action && !action.paused){
      mixer.update(dt * Number($('rate').value));
      timeline();
    }
    if(dirty) render();
  }
  function dispose() {
    mixer.stopAllAction();
    restoreHighlights();
    orbit.dispose();
    mixer.uncacheRoot(root);
    optics?.dispose();
    gallery?.dispose();
    if (isolate) setIsolation(false);
    marks?.dispose();
    comparison?.dispose();
    labels?.dispose();
    for(const {caption} of captions) caption.remove();
    for(const rim of rims) rim.label.remove();
    canvas.onpointerdown = canvas.onpointerup = canvas.onpointermove = null;
    canvas.onpointercancel = canvas.onlostpointercapture = null;
    rotateButton.onclick = panButton.onclick = $('centerView').onclick = null;
    forgetDetail();
    back.onclick=null;
    freeViewTools(false);
    release(root);
  }
  choose(null);
  if(process) {
    play(demo);
    if(reduced.matches) seek(0,true);
  } else frame(root);
  render();
  return {dispose, animate, resize, render, procedurePanel};
}

function failure(text: string) {
  $('message').textContent = text;
  $('message').hidden = false;
  $('retry').hidden = false;
}
async function showModel() {
  const token = ++version;
  const item = currentItem();
  const initialStep = stepFromHash();
  if (!offline && location.protocol !== 'file:') {
    const shortUrl = new URL('./m.html#'+item.id.slice(-2),location.href);
    const entry=initialStep<0 ? shortUrl : new URL(shortUrl.href+'/'+(initialStep+1));
    history.replaceState(null,'',entry);
    const copy = $('copyLink'), address = $('address');
    copy.hidden = false;
    copy.textContent = '复制本机网址';
    address.hidden = true;
    address.value = shortUrl.href;
    copy.onclick = async ()=>{
      const index=display?.procedurePanel?.active() ?? -1;
      address.value=shortUrl.href+(index>=0?'/'+(index+1):'');
      try {
        await navigator.clipboard.writeText(address.value);
        if(token===version) copy.textContent = '网址已复制';
      } catch {
        if(token!==version) return;
        address.hidden = false;
        address.select();
      }
    };
  }
  display?.dispose();
  display = null;
  $('procedure').parentElement!.scrollTop = 0;
  $('clipText').hidden=true;
  renderer.clear();
  for(const id of ['parts','process','procedure','angles','clips']) $(id).replaceChildren();
  for(const id of ['focus','visibility','isolate','parts'] as const) $(id).disabled = true;
  for(const id of ['tag','retry','playback']) $(id).hidden = true;
  $('reset').disabled = true;
  $('message').hidden = false;
  $('message').textContent = '正在载入模型…';
  $('status').textContent = '';
  $('title').textContent = item.title;
  $('counter').textContent = item.id.slice(-2) + ' / ' + catalog.length;
  $('models').value = item.id;
  $('note').textContent = observation(item.id, undefined).text;
  $('tip').textContent = observation(item.id, undefined).tip;
  document.title = item.title+' · Cell Atlas';
  Array.from($('tiles').children).forEach((tile,i)=>tile.setAttribute('aria-current',String(catalog[i]===item)));
  $('downloads').replaceChildren();
  try {
    const meta = await createAssembly(item,()=>token===version);
    if (!meta) return;
    display = viewer(item,meta);
    if(initialStep>=0) display.procedurePanel?.openStep(initialStep);
    downloads(item,meta);
    $('reset').disabled = $('parts').disabled = false;
    $('status').textContent = '实时建模 · 已载入 '+meta.parts.length+' 类结构';
    $('message').hidden = true;
  } catch(error) {
    if(token!==version) return;
    console.error(error);
    failure('模型未能载入。请重新载入，或使用离线版。');
  }
}
$('retry').onclick = ()=>location.reload();
try {
  menu();
  studio();
  void showModel();
  if(offline) $('cacheState').textContent = '离线版 · 14 个模型均由本机实时生成';
  else if ('serviceWorker' in navigator && location.hostname==='127.0.0.1') {
    const state = $('cacheState');
    state.textContent = '正在保存 14 个模型，完成后可在此浏览器离线重开…';
    const ready = () => { state.textContent = '模型已保存到此浏览器，可离线重开'; };
    const timer = setTimeout(()=>{state.textContent = '尚未确认离线保存，请保持本地服务运行';},30000);
    navigator.serviceWorker.register('./specimen-worker.js').then(()=>navigator.serviceWorker.ready)
      .then(ready).catch(()=>{
        if(navigator.serviceWorker.controller?.scriptURL.endsWith('/specimen-worker.js')) ready();
        else state.textContent = '离线保存不可用，请保持本地服务运行';
      }).finally(()=>clearTimeout(timer));
  }
} catch(error) {
  console.error(error);
  failure('模型馆启动失败，请检查浏览器的 WebGL 支持。');
}
