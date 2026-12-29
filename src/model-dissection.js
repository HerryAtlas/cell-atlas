import * as THREE from 'three';
import { membraneComparison } from './specimens/membrane-comparison.ts';
import { channelSample, disposeSample, lipidSample, moleculePick, moleculeText } from './specimens/membrane-detail.ts';
import { membraneMarks } from './specimens/membrane-marks.ts';
import { specimenReflections } from './specimens/studio.ts';

const VIEWS = {
  '正视': [0.06, -0.12, 0], '侧视': [0, -Math.PI / 2, 0], '俯视': [Math.PI / 2, 0, 0],
};

function specimenCopy(node, root) {
  const copy = node.clone(true);
  const transform = root.matrixWorld.clone().invert().multiply(node.matrixWorld);
  transform.decompose(copy.position, copy.quaternion, copy.scale);
  const centered = new THREE.Group();
  centered.add(copy);
  const bounds = new THREE.Box3().setFromObject(copy);
  copy.position.sub(bounds.getCenter(new THREE.Vector3()));
  return centered;
}

// The same three instances form a single lipid: one head and its two tails.
export function partDetail(node, source, hit, pick) {
  if (node.userData.molecule) {
    pick ??= moleculePick(node,hit);
    if(node.userData.molecule==='channel') return new THREE.Group().add(channelSample(pick));
    const {unit,index}=pick;
    if (index===undefined) return specimenCopy(unit,source);
    const lipid=lipidSample(unit,index);
    const center=new THREE.Box3().setFromObject(lipid).getCenter(new THREE.Vector3());
    const detail=new THREE.Group();
    lipid.position.sub(center);
    detail.add(lipid);
    return detail;
  }
  let example;
  node.traverse(child => { if (child.userData.representative) example = child; });
  return specimenCopy(example || node,source);
}

// Snapshot the displayed assembly (including the display mounts). All tracks start
// with the same transforms and meshes as the assembled view, including repeated parts.
export function createSeparation(whole, specimenName, titles) {
  const model = whole.clone(true);
  model.updateMatrixWorld(true);
  const nodes = new Map();
  let specimen = model;
  model.traverse(node => { if (specimenName && node.userData.specimen === specimenName) specimen = node; });
  specimen.traverse(node => {
    if (node.userData.dissection) nodes.set(node.userData.dissection.title, node);
  });
  const tracks = [];
  function track(node, center, destination, factor, delay, duration) {
    const parent = node.parent;
    const origin = node.position.clone();
    const anchor = parent.worldToLocal(center.clone());
    const target = parent.worldToLocal(destination.clone()).addScaledVector(origin.clone().sub(anchor), factor);
    tracks.push({node, origin, target, scale:node.scale.clone(), factor, delay, duration});
  }
  const bounds = new THREE.Box3().setFromObject(specimen);
  const middle = bounds.getCenter(new THREE.Vector3());
  const heights=titles.map(title=>new THREE.Box3().setFromObject(nodes.get(title)).getSize(new THREE.Vector3()).y);
  titles.forEach((title, index) => {
    const node = nodes.get(title);
    node.userData.partIndex = index;
    if (!specimenName) return;
    const box = new THREE.Box3().setFromObject(node);
    const center = box.getCenter(new THREE.Vector3());
    const size = box.getSize(new THREE.Vector3());
    const axial = specimenName === '真核细胞';
    const slot = titles.length-1-index;
    const destination = axial
      ? new THREE.Vector3(middle.x+.14*(slot-3),bounds.min.y+.38+size.y/2+heights.slice(index+1).reduce((sum,h)=>sum+h+.27,0),middle.z)
      : new THREE.Vector3(middle.x+(index%2-.5)*4.85,bounds.min.y+1.28+(2-Math.floor(index/2))*3.0,middle.z);
    const scale = 1;
    const delay = .50*index/Math.max(1,titles.length-1);
    track(node,center,destination,scale,delay,.50);
    // Carry unlabelled cytosolic details together, without leaving particles in mid-air.
    if (title === '细胞质基质' || title === '拟核 DNA') {
      for (const extra of specimen.children.filter(child=>child.isMesh && !child.userData.dissection))
        track(extra,center,destination,scale,delay,.50);
    }
  });
  if (!specimenName) {
    model.traverse(node => {
      const offset = node.userData.explodeY;
      if (!offset) return;
      const center = node.getWorldPosition(new THREE.Vector3());
      const end = center.clone(); end.y += offset;
      track(node,center,end,1,offset>0?0:.39,.61);
    });
  }
  function seek(progress) {
    for (const t of tracks) {
      const f = THREE.MathUtils.smoothstep(progress,t.delay,t.delay+t.duration);
      t.node.position.lerpVectors(t.origin,t.target,f);
      t.node.scale.copy(t.scale).multiplyScalar(THREE.MathUtils.lerp(1,t.factor,f));
    }
  }
  return {model, seek};
}

function button(label, action) {
  const el = document.createElement('button');
  el.type = 'button';
  el.textContent = label;
  el.addEventListener('click', action);
  return el;
}

export function createDissection(container, getCurrent) {
  const entry = button('结构分解', open);
  entry.className = 'cm-dissect-open';
  entry.setAttribute('aria-haspopup', 'dialog');
  const dialog = document.createElement('dialog');
  dialog.className = 'ca-dissection';
  dialog.setAttribute('aria-label', '模型结构分解');
  dialog.innerHTML = `
    <div class="cad-sheet">
      <header class="cad-head"><div><small>CELL ATLAS　/　模型馆</small><h2></h2></div><button type="button" class="cad-close">返回模型　×</button></header>
      <div class="cad-body">
        <section class="cad-main">
          <div class="cad-toolbar">
            <div class="cad-modes" aria-label="模型显示方式"></div>
            <div class="cad-motion" role="group" aria-label="视角控制">
              <button type="button" aria-pressed="true" title="用鼠标左键或单指拖动旋转">旋转</button>
              <button type="button" aria-pressed="false" title="单指或左键拖动平移，也可直接用右键或双指拖动">平移</button>
              <button type="button" title="恢复初始视角，保留当前分解进度">回正</button>
            </div>
          </div>
          <div class="cad-stage"><div class="cad-floor"></div></div><div class="cad-identities" hidden><span>原核细胞</span><span>真核细胞</span></div>
          <label class="cad-scrub" hidden>分解进度<input type="range" min="0" max="100" value="0" step="1"><output>0%</output></label>
          <div class="cad-controls"><span>三视图</span><button type="button" class="cad-back" aria-label="返回展开图" hidden>返回展开图</button><div class="cad-angles" aria-label="观察角度"></div></div>
          <div class="cad-caption" aria-live="polite"><h3></h3><p></p></div>
        </section>
        <aside class="cad-rail"><div class="cad-rail-head"><h3>结构分解</h3><div class="cad-subjects"></div></div><div class="cad-parts"></div></aside>
      </div>
    </div>`;
  container.append(entry, dialog);
  const find = selector => dialog.querySelector(selector);
  const stage = find('.cad-stage');
  let marks=null,comparison=null;
  const back = find('.cad-back');
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.01, 220);
  camera.position.z = 90;
  const pivot = new THREE.Group();
  scene.add(pivot, new THREE.HemisphereLight(0xeaf6ff, 0x4a3a62, .68));
  const key = new THREE.DirectionalLight(0xfff1e5, 1.7);
  key.position.set(4, 6, 7);
  const rim = new THREE.DirectionalLight(0xa3bdff, 1.1);
  rim.position.set(-5, 3, -4);
  scene.add(key, rim);
  let renderer, environment, whole, exploded, source, spec, subject;
  const mounts = [];
  const scrub = find('.cad-scrub');
  const slider = scrub.querySelector('input');
  const sizeBuffer = new THREE.Vector2();
  let separation, animation, thumbnailSource;
  let progress = 0, overview = null, framing = null;
  function stopMotion() {
    cancelAnimationFrame(animation);
    animation = null;
  }
  function setProgress(fraction) {
    progress = fraction;
    framing = null;
    separation.seek(fraction);
    slider.value = Math.round(fraction*100);
    scrub.querySelector('output').value = slider.value+'%';
  }
  function play() {
    stopMotion();
    mode = '展开';
    if (!separation) { update(); return; }
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    setProgress(reduced ? 1 : 0);
    update();
    if (reduced) return;
    let started;
    function tick(time) {
      started ??= time;
      const fraction = Math.min(1,(time-started)/3400);
      setProgress(fraction);
      draw();
      if (fraction<1) animation = requestAnimationFrame(tick);
      else animation = null;
    }
    animation = requestAnimationFrame(tick);
  }
  slider.addEventListener('input', () => {
    if (!separation) return;
    stopMotion(); setProgress(Number(slider.value)/100); draw();
  });
  let parts = [], subjects = [], active = 0, mode = '整体', view = '正视';
  const rotation = new THREE.Euler();
  const fitAngles = new THREE.Euler();
  const raycaster = new THREE.Raycaster();
  const initialRotation = new THREE.Euler();
  const pointers = new Map();
  const pan = new THREE.Vector2();
  let zoom = 1, panMode = false, initialView;
  function centerView() {
    pan.set(0,0);
    zoom = 1;
    fitAngles.copy(rotation);
    framing = null;
  }

  function paint(object, w, h, angles, margin, interactive = false) {
    pivot.clear();
    pivot.add(object);
    // Measure in the calibrated view, not the changing drag orientation.
    // The center follows the assembly in local space; the scale only changes
    // with separation, an explicit preset, user zoom or a viewport resize.
    let fit = interactive ? framing : null;
    if (!fit) {
      pivot.rotation.copy(interactive ? fitAngles : angles);
      const bounds = new THREE.Box3().setFromObject(pivot);
      fit = {
        size: bounds.getSize(new THREE.Vector3()),
        center: pivot.worldToLocal(bounds.getCenter(new THREE.Vector3())),
      };
      if (interactive && mode==='单件' && parts[active]?.kind) {
        // Use an orientation-independent margin so a narrow edge-on
        // projection can still turn through 90 degrees without clipping.
        pivot.rotation.set(0,0,0);
        const local=new THREE.Box3().setFromObject(pivot,true);
        const radius=local.getSize(new THREE.Vector3()).length()*.5;
        fit.center.setScalar(0);
        fit.size.setScalar(2*radius);
      }
      if (interactive) framing = fit;
    }
    pivot.rotation.copy(angles);
    const center = pivot.localToWorld(fit.center.clone());
    const aspect = w / h;
    const half = Math.max(fit.size.y, fit.size.x / aspect, .01) * margin / (interactive ? 2*zoom : 2);
    if (interactive) {
      center.x -= 2 * half * pan.x;
      center.y += 2 * half * pan.y;
    }
    camera.left = -half * aspect;
    camera.right = half * aspect;
    camera.top = half;
    camera.bottom = -half;
    camera.position.set(center.x, center.y, center.z + 90);
    camera.updateProjectionMatrix();
    renderer.getSize(sizeBuffer);
    if (sizeBuffer.x !== w || sizeBuffer.y !== h) renderer.setSize(w, h, false);
    renderer.render(scene, camera);
  }
  function draw() {
    if (!renderer || !dialog.open || !parts.length) return;
    const object = mode === '整体' ? whole : mode === '展开' ? exploded : parts[active].model;
    paint(object, Math.max(1, stage.clientWidth), Math.max(1, stage.clientHeight), rotation, 1.1, true);
    marks?.draw(camera,mode==='单件' ? object.children[0] : null,parts[active].kind);
  }
  function pressStates(selector, value) {
    for (const b of find(selector).children) b.setAttribute('aria-pressed', String(b.textContent === value));
  }
  function update(restore = false) {
    scrub.hidden = !(separation && mode === '展开');
    back.hidden = !(mode === '单件' && overview);
    find('.cad-controls > span').hidden = !back.hidden;
    const shown = mode === '整体' ? whole : mode === '展开' ? exploded : parts[active].model;
    find('.cad-identities').hidden = !(mode === '整体' && subjects.length === 2 && (view === '正视' || view === '斜视'));
    if (thumbnailSource !== shown) {
      if (!restore) centerView();
      const previewEnd = mode === '展开' && separation;
      if (previewEnd) separation.seek(1);
      for (const el of find('.cad-angles').children) {
        paint(shown, 136, 66, new THREE.Euler(...VIEWS[el.textContent]), 1.1);
        el.querySelector('img').src = renderer.domElement.toDataURL();
      }
      if (previewEnd) separation.seek(progress);
      thumbnailSource = shown;
    }
    stage.classList.toggle('cad-mounted', mode !== '单件' && subjects.length === 2);
    pressStates('.cad-modes', mode);
    pressStates('.cad-angles', view);
    pressStates('.cad-subjects', subject.userData.specimen);
    Array.from(find('.cad-parts').children).forEach((b, i) => b.setAttribute('aria-pressed', String(i === active && mode === '单件')));
    const piece = parts[active];
    if(mode==='单件' && piece.kind) comparison?.update(piece.source,piece.pick);
    else comparison?.update();
    find('.cad-caption h3').textContent = mode === '整体' ? spec.title : mode === '展开' ? (subject.userData.specimen || spec.title) + ' · 展开' : piece.title;
    find('.cad-caption p').textContent = mode === '整体' ? spec.summary : mode === '展开' && spec.id === 'membrane-mosaic' ? '上下两个叶层沿膜法线分开，紫色膜蛋白和金色胆固醇留在中间。观察朝向细胞外的糖链，连在脂质上的随外侧叶层上移，连在膜蛋白上的留在原处。' : mode === '展开' && separation ? '展开按顺序平移各部件，保留原有大小与朝向。拖动进度可以停在中间观察。' : mode === '展开' ? '各结构已分开并独立缩放，便于辨认。点选部件可查看其形态与功能。' : piece.note;
    draw();
  }
  function announcePart() {
    const piece = mode === '单件' ? parts[active] : null;
    dialog.dispatchEvent(new CustomEvent('dissectionchange', {bubbles:true,
      detail:piece ? {title:piece.title, note:piece.note, specimen:subject.userData.specimen || spec.title} : null}));
  }
  function switchMolecule(pick) {
    const piece=parts[active];
    disposeSample(piece.model);
    piece.pick=pick;
    piece.model=partDetail(piece.source,piece.basis,null,pick);
    piece.note=moleculeText(piece.kind,piece.model.children[0]).text;
    // Keep the fitted radius, camera, magnification and drag mode.
    update(true);
    announcePart();
  }
  function inspectPart(index, hit, intersection) {
    stopMotion();
    if (mode === '展开') {
      overview = {progress, view, rotation: rotation.clone(), fitAngles: fitAngles.clone(),
        pan: pan.clone(), zoom, panMode};
    }
    const piece=parts[index];
    if (piece.kind) {
      if (hit) {
        // The ray intersects the moving exploded copy, not the catalogue sample.
        disposeSample(piece.model);
        piece.source=hit;
        piece.basis=exploded;
        piece.pick=moleculePick(hit,intersection);
        piece.model=partDetail(hit,exploded,intersection,piece.pick);
      }
      piece.note=moleculeText(piece.kind,piece.model.children[0]).text;
      setPanMode(false);
    }
    active = index;
    mode = '单件';
    update();
    announcePart();
  }
  function returnToOverview() {
    if (!overview) return;
    mode = '展开';
    view = overview.view;
    rotation.copy(overview.rotation);
    fitAngles.copy(overview.fitAngles);
    pan.copy(overview.pan);
    zoom = overview.zoom;
    setPanMode(overview.panMode);
    framing = null;
    if (separation) setProgress(overview.progress);
    overview = null;
    update(true);
    announcePart();
  }
  back.onclick = returnToOverview;
  function makeParts(next) {
    stopMotion();
    overview = null;
    subject = next;
    const nodes = [];
    subject.traverse(node => { if (node.userData.dissection) nodes.push(node); });
    if (subject.userData.specimen === '真核细胞') {
      const order = ['细胞膜','细胞核（含核仁）','内质网','高尔基体','线粒体','溶酶体','细胞质基质'];
      nodes.sort((a,b) => order.indexOf(a.userData.dissection.title) - order.indexOf(b.userData.dissection.title));
    }
    parts = nodes.map(node => {
      const kind=node.userData.molecule;
      const pick=kind ? moleculePick(node) : null;
      return {...node.userData.dissection,kind,pick,source:node,basis:source,model:partDetail(node,source,null,pick)};
    });
    active = 0;
    const membrane = spec.id === 'membrane-mosaic';
    separation = membrane || subject.userData.specimen ? createSeparation(whole,subject.userData.specimen,parts.map(p=>p.title)) : null;
    exploded = separation?.model || new THREE.Group();
    const columns = parts.length > 4 ? 3 : 2;
    const rows = Math.ceil(parts.length / columns);
    const buttons = parts.map((piece, i) => {
      if (!separation) {
        const layer = piece.model.clone(true);
        const size = new THREE.Box3().setFromObject(layer).getSize(new THREE.Vector3());
        // Space each representative part separately. Relative sizes change to show small structures.
        layer.scale.setScalar(Math.min(2.4 / Math.max(size.x, size.z, .01), 1.55 / Math.max(size.y, .01)));
        const row = Math.floor(i / columns);
        const rowWidth = Math.min(columns, parts.length - row * columns);
        layer.position.set((i % columns - (rowWidth-1)/2)*3, ((rows-1)/2-row)*2.05, .34*Math.cos(i*2));
        layer.userData.partIndex = i;
        exploded.add(layer);
      }
      const b = button(piece.title, () => inspectPart(i));
      paint(piece.model, 160, 88, new THREE.Euler(.14, -.19, 0), 1.18);
      const img = document.createElement('img');
      img.alt = '';
      img.src = renderer.domElement.toDataURL();
      b.prepend(img);
      return b;
    });
    find('.cad-parts').replaceChildren(...buttons);
    if (mode === '展开') play(); else update();
  }
  function selectView(label) {
    view = label;
    rotation.set(...VIEWS[label]);
    centerView();
    update();
  }
  function open() {
    if (dialog.open || entry.hidden) return;
    ({ model: source, spec } = getCurrent());
    source.updateWorldMatrix(true, true);
    whole = specimenCopy(source, source);
    subjects = source.children.filter(child => child.userData.specimen);
    if(spec.id==='membrane-mosaic') {
      marks=membraneMarks(stage);
      comparison=membraneComparison(stage,switchMolecule);
    }
    stage.classList.toggle('cad-mounted', subjects.length === 2);
    if (subjects.length === 2) {
      const cells = whole.children[0].children.filter(cell => cell.userData.specimen);
      whole.updateMatrixWorld(true);
      for (const [index,cell] of cells.entries()) {
        const bounds = new THREE.Box3().setFromObject(cell,true);
        cell.position.y -= 1.78 + bounds.min.y;
        cell.position.x += index ? -.24 : .24;
        const shell = cell.children.find(child => ['细胞膜','荚膜与细胞壁'].includes(child.userData.dissection?.title));
        cell.updateWorldMatrix(true,true);
        const center = new THREE.Box3().setFromObject(shell,true).getCenter(new THREE.Vector3());
        const radius = index ? 2.25 : 2.38;
        const profile = [[0,-.23],[radius-.06,-.23],[radius,-.18],[radius,-.035],[radius-.04,0],[0,0]];
        const stand = new THREE.Mesh(new THREE.LatheGeometry(profile.map(([r,y])=>new THREE.Vector2(r,y)),96),
          new THREE.MeshStandardMaterial({color:0x101b24,metalness:.18,roughness:.55}));
        stand.position.set(center.x,-1.87,center.z);
        whole.add(stand);
        mounts.push(stand);
      }
    }
    const next = subjects.at(-1) || source;
    find('.cad-head h2').textContent = spec.title;
    find('.cad-subjects').replaceChildren(...subjects.map(node => button(node.userData.specimen, () => {
      mode = '展开'; makeParts(node); announcePart();
    })));
    mode = '整体';
    const illustrated = ['membrane-mosaic','prokaryote-eukaryote'].includes(spec.id);
    view = illustrated ? '斜视' : '正视';
    rotation.set(...(spec.id === 'membrane-mosaic' ? [.31,-.38,.065] : illustrated ? [.19,-.10,.01] : VIEWS[view]));
    initialView = view;
    initialRotation.copy(rotation);
    setPanMode(false);
    dialog.showModal();
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setClearColor(0x06141e, 0);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.08;
      environment = specimenReflections(renderer,scene);
      stage.append(renderer.domElement);
      makeParts(next);
    } catch (error) { close(); throw error; }
  }
  function release() {
    stopMotion(); separation = null;
    overview = framing = null;
    pointers.clear();
    pivot.clear();
    marks?.dispose();
    comparison?.dispose();
    comparison=marks=null;
    for (const piece of parts) if(piece.kind) disposeSample(piece.model);
    parts = []; subjects = []; thumbnailSource = null;
    whole = exploded = source = subject = null;
    find('.cad-parts').replaceChildren();
    find('.cad-subjects').replaceChildren();
    for (const stand of mounts.splice(0)) { stand.geometry.dispose(); stand.material.dispose(); }
    scene.environment = null;
    environment?.dispose();
    environment = null;
    if (renderer) {
      renderer.domElement.remove();
      renderer.dispose(); renderer.forceContextLoss(); renderer = null;
    }
  }
  function close() {
    if (dialog.open) { dialog.close(); mode = '整体'; announcePart(); }
    release();
  }
  find('.cad-close').addEventListener('click', close);
  dialog.addEventListener('cancel', event => { event.preventDefault(); close(); });
  dialog.addEventListener('keydown', event => event.stopPropagation());
  for (const label of ['整体', '展开', '单件']) find('.cad-modes').append(button(label, () => {
    if (label === '单件') return inspectPart(active);
    if (label === '展开' && overview) return returnToOverview();
    overview = null;
    if (label === '展开') play();
    else { stopMotion(); mode = label; update(); }
    announcePart();
  }));
  for (const label of Object.keys(VIEWS)) {
    const option = button(label, () => selectView(label));
    const image = document.createElement('img');
    image.alt = '';
    option.prepend(image);
    find('.cad-angles').append(option);
  }
  const [rotateButton, panButton, homeButton] = find('.cad-motion').children;
  function setPanMode(value) {
    panMode = value;
    rotateButton.setAttribute('aria-pressed', String(!value));
    panButton.setAttribute('aria-pressed', String(value));
    stage.classList.toggle('cad-panning', value);
  }
  rotateButton.onclick = () => setPanMode(false);
  panButton.onclick = () => setPanMode(true);
  homeButton.onclick = () => {
    view = initialView;
    rotation.copy(initialRotation);
    centerView();
    update();
  };
  function freeView() {
    if (view) {
      view = '';
      find('.cad-identities').hidden = true;
      pressStates('.cad-angles', view);
    }
    draw();
  }
  // Offsets are measured in stage heights. Keep the point under the cursor
  // (or between the fingers) stationary even when the zoom reaches its limit.
  function moveView(from, to, factor) {
    const rect = stage.getBoundingClientRect();
    const center = new THREE.Vector2(rect.left+rect.width/2,rect.top+rect.height/2);
    const scale = THREE.MathUtils.clamp(zoom*factor,.18,15) / zoom;
    pan.multiplyScalar(scale)
      .addScaledVector(from.clone().sub(center), -scale/rect.height)
      .addScaledVector(to.clone().sub(center), 1/rect.height);
    zoom *= scale;
  }
  stage.addEventListener('contextmenu', event => event.preventDefault());
  stage.addEventListener('wheel', event => {
    event.preventDefault();
    const delta = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? stage.clientHeight : 1);
    const point = new THREE.Vector2(event.clientX, event.clientY);
    moveView(point,point,Math.exp(-delta*.0015));
    freeView();
  }, {passive:false});
  stage.addEventListener('pointerdown', event => {
    if (![0,2].includes(event.button) || pointers.size >= 2) return;
    const point = new THREE.Vector2(event.clientX,event.clientY);
    const alternate = event.button === 2 || event.shiftKey;
    pointers.set(event.pointerId,{point, pan:panMode || alternate, moved:false, pick:!alternate});
    if (pointers.size > 1) for (const contact of pointers.values()) contact.pick = false;
    stage.setPointerCapture(event.pointerId);
  });
  stage.addEventListener('pointermove', event => {
    const drag = pointers.get(event.pointerId);
    if (!drag) return;
    const next = new THREE.Vector2(event.clientX,event.clientY);
    if (pointers.size === 2) {
      const other = Array.from(pointers.values()).find(p => p !== drag).point;
      const before = Math.max(1,drag.point.distanceTo(other));
      const after = Math.max(1,next.distanceTo(other));
      moveView(drag.point.clone().lerp(other,.5),next.clone().lerp(other,.5),after/before);
    } else {
      if (!drag.moved && drag.point.distanceTo(next) < 4) return;
      if (drag.pan) moveView(drag.point,next,1);
      else {
        rotation.y += (next.x - drag.point.x)*.008;
        rotation.x += (next.y - drag.point.y)*.008;
      }
    }
    drag.moved = true;
    drag.point.copy(next);
    freeView();
  });
  stage.addEventListener('pointerup', event => {
    const drag = pointers.get(event.pointerId);
    pointers.delete(event.pointerId);
    if (!drag?.pick || drag.moved || mode !== '展开' ||
        Math.hypot(event.clientX-drag.point.x,event.clientY-drag.point.y) >= 4) return;
    const rect = stage.getBoundingClientRect();
    raycaster.setFromCamera(new THREE.Vector2((event.clientX-rect.left)/rect.width*2-1, 1-(event.clientY-rect.top)/rect.height*2), camera);
    const intersection=raycaster.intersectObjects(exploded.children,true)[0];
    let hit=intersection?.object;
    while (hit && hit.userData.partIndex === undefined) hit = hit.parent;
    if (hit) inspectPart(hit.userData.partIndex,hit,intersection);
  });
  const cancel = event => pointers.delete(event.pointerId);
  stage.addEventListener('pointercancel', cancel);
  stage.addEventListener('lostpointercapture', cancel);
  const observer = new ResizeObserver(draw);
  observer.observe(stage);
  return {
    open, close, get visible() { return dialog.open; },
    setAvailable(value) { entry.hidden = !value; if (!value && dialog.open) close(); },
    dispose() { close(); observer.disconnect(); dialog.remove(); entry.remove(); },
  };
}
