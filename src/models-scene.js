// Focused, diagrammatic 3D specimens for the section-level study layer.
// Each model is built procedurally from shared primitives and lit as a
// cinematic "specimen" rather than a textbook illustration.

import * as THREE from 'three';
import { createDissection } from './model-dissection.js';
import { specimenStudio } from './specimens/studio.ts';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { mountProcessPanel } from './process-panel.js';
import { teachingProcesses } from './specimen-stages.js';
import { MODEL_SPECS, modelById } from './model-catalog.js';
import { TAU, add, rand } from './specimens/primitives.ts';
import { buildModelSpecimen } from './specimens/registry.ts';
export { buildModelSpecimen };

function disposeObject(object) {
  object.traverse((child) => {
    if (child.geometry) child.geometry.dispose();
    if (child.material) {
      const materials = Array.isArray(child.material) ? child.material : [child.material];
      materials.forEach((mat) => mat.dispose());
    }
  });
}

export function createModelScene(container, options = {}) {
  const { onReady, onError, onModelChange, onPick } = options;
  const minSize = ['prokaryote','eukaryote'].includes(options.focus) ? 1 : 320;
  const width = () => Math.max(minSize, container.clientWidth || window.innerWidth);
  const height = () => Math.max(minSize, container.clientHeight || window.innerHeight);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.setSize(width(), height());
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  // The classroom slider uses the original 20–70 scale. Calibrate it for
  // the same softbox reflections as the standalone gallery.
  const toExposure = value => value * 2.22;
  renderer.toneMappingExposure = toExposure(.42);
  renderer.domElement.className = 'cm-canvas';
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x102333);
  scene.fog = new THREE.FogExp2(0x142b39, 0.013);
  const camera = new THREE.PerspectiveCamera(38, width() / height(), 0.1, 80);
  camera.position.set(0, 2.4, 13);
  camera.lookAt(0, 0, 0);

  const env = specimenStudio(renderer, scene, false);

  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(4.85, 0.01, 6, 120),
    new THREE.MeshBasicMaterial({ color: 0x7ff7e4, transparent: true, opacity: 0.2 })
  );
  ring.position.y = -3.18;
  ring.rotation.x = Math.PI / 2;
  scene.add(ring);
  const projector = add(new THREE.PlaneGeometry(16,16), new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `varying vec2 point;
      void main() { point = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }`,
    fragmentShader: `varying vec2 point;
      void main() {
        float r = length(point), angle = atan(point.y, point.x);
        float rings = abs(fract(r * 2.1)-.5);
        float line = 1.-smoothstep(.015,.02+fwidth(r)*1.6,rings);
        float arcs = smoothstep(.12,.38,cos(3.*angle + floor(r*2.1)*1.54));
        float fade = 1.-smoothstep(3.,7.3,r);
        float power = fade*(.08*exp(-.4*r)+line*(.16+.64*arcs)) + .5*exp(-1.8*r*r);
        gl_FragColor=vec4(.12,.66,1.,power);
      }`
  }), [0,-3.13,0], [-Math.PI/2,0,0], scene);
  const grid = new THREE.GridHelper(18, 36, 0x153c3c, 0x0c2424);
  grid.position.y = -3.2;
  grid.material.transparent = true;
  grid.material.opacity = 0.1;
  scene.add(grid);

  const dustGeometry = new THREE.BufferGeometry();
  const dustCount = 520;
  const dustPositions = new Float32Array(dustCount * 3);
  const randDust = rand(912);
  for (let i = 0; i < dustCount; i += 1) {
    dustPositions[i * 3] = (randDust() - 0.5) * 22;
    dustPositions[i * 3 + 1] = (randDust() - 0.5) * 11;
    dustPositions[i * 3 + 2] = (randDust() - 0.5) * 18;
  }
  dustGeometry.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3));
  const dust = new THREE.Points(dustGeometry, new THREE.PointsMaterial({ color: 0x9cf8e9, size: 0.022, transparent: true, opacity: 0.32, depthWrite: false }));
  scene.add(dust);

  const root = new THREE.Group();
  scene.add(root);

  const selectionRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.58, 0.018, 8, 64),
    new THREE.MeshBasicMaterial({ color: 0x9fffe8, transparent: true, opacity: 0.9, depthWrite: false, blending: THREE.AdditiveBlending })
  );
  selectionRing.visible = false;
  scene.add(selectionRing);
  let highlightLocal = null;
  const raycaster = new THREE.Raycaster();
  const pickPointer = new THREE.Vector2();

  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new THREE.Vector2(width(), height()), 0.16, 0.42, 0.97);
  composer.addPass(bloom);
  composer.addPass(new OutputPass());

  const labelLayer = document.createElement('div');
  labelLayer.className = 'cm-label-layer';
  container.appendChild(labelLayer);
  const labelNodes = [];
  let current = null;
  const dissection = createDissection(container, () => ({ model: current, spec: modelById(current.userData.modelId) }));
  let labels = [];
  let distance = 13;
  let targetDistance = 13;
  let yaw = 0.15;
  let targetYaw = 0.15;
  let pitch = 0;
  let targetPitch = 0;
  let dragging = false;
  let pointerX = 0;
  let pointerY = 0;
  let pointerStartX = 0;
  let pointerStartY = 0;
  let pointerStartTime = 0;
  let autoRotate = true;
  let ready = false;
  let disposed = false;
  const clock = new THREE.Clock();

  function clearLabels() {
    labelLayer.textContent = '';
    labelNodes.length = 0;
  }
  let leaders = null;
  let acrossMembrane = false;
  const projected = new THREE.Vector3();
  function selectStructure(item) {
    for (const node of labelNodes) node.el.setAttribute('aria-pressed', String(node.item === item));
    options.onStructure?.(item);
  }
  function makeLabels(items) {
    clearLabels();
    labels = items || [];
    const paired = current.userData.modelId === 'prokaryote-eukaryote';
    acrossMembrane = ['membrane-mosaic','transport'].includes(current.userData.modelId);
    leaders = null;
    if (paired || acrossMembrane) {
      const canvas = document.createElement('canvas');
      canvas.setAttribute('aria-hidden','true');
      canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none';
      labelLayer.appendChild(canvas);
      leaders = canvas.getContext('2d');
    }
    labels.forEach((item) => {
      const el = document.createElement(item.explanation ? 'button' : 'div');
      el.className = (paired || acrossMembrane) ? 'cm-label cm-callout' : 'cm-label';
      el.innerHTML = `<i></i><span><b>${item.text}</b>${item.sub ? `<em>${item.sub}</em>` : ''}</span>`;
      if (item.explanation) {
        el.type = 'button';
        el.classList.add('cm-structure');
        el.dataset.explanation = item.explanation;
        el.setAttribute('aria-pressed', String(labelNodes.length === 0));
        el.addEventListener('click', () => selectStructure(item));
      }
      labelLayer.appendChild(el);
      labelNodes.push({ el, item, position: item.position });
    });
    if (acrossMembrane) {
      for (const node of labelNodes) node.top = node.position.y > .22;
    } else if (leaders) {
      for (const left of [true,false]) {
        const bank = labelNodes.filter(n => (n.position.x < 0) === left)
          .sort((a,b) => b.position.y - a.position.y);
        bank.forEach((node,i) => { node.row = (i+.5)/bank.length; });
      }
    }
  }
  function updateLabels() {
    const w = width(), h = height();
    if (leaders) {
      if (leaders.canvas.width !== w || leaders.canvas.height !== h) {
        leaders.canvas.width = w; leaders.canvas.height = h;
      }
      leaders.clearRect(0,0,w,h);
      leaders.lineWidth = .85;
    }
    for (const node of labelNodes) {
      const v = projected.copy(node.position).applyMatrix4(root.matrixWorld).project(camera);
      node.x=(v.x*.5+.5)*w;
      node.y=(.5-v.y*.5)*h;
      node.visible = v.z > -1 && v.z < 1 && Math.abs(v.x) < 1.1 && Math.abs(v.y) < 1.1;
    }
    // Reserve the central strip for the cutaway. Re-sort the projected
    // attachment points as the slab rotates, including when seen from behind.
    if (acrossMembrane) {
      for (const top of [true,false]) {
        const bank=labelNodes.filter(node=>node.top===top).sort((a,b)=>a.x-b.x);
        bank.forEach((node,i)=>{node.slot=(i+.5)/bank.length;});
      }
    }
    labelNodes.forEach((node, index) => {
      const {x,y,visible}=node;
      node.el.style.opacity = visible ? '1' : '0';
      if (!visible) return;
      if (acrossMembrane) {
        const row=h*(node.top ? .20 : .80);
        const rail=w*node.slot;
        node.el.style.transform='translate('+rail+'px,'+row+'px) translate(-50%,-50%)';
        leaders.strokeStyle='rgba(153,208,219,.64)';
        leaders.beginPath(); leaders.moveTo(rail,row);
        leaders.lineTo(rail,row+(node.top?20:-20)); leaders.lineTo(x,y); leaders.stroke();
        leaders.fillStyle='#b1f6ff'; leaders.beginPath(); leaders.arc(x,y,2,0,TAU); leaders.fill();
      } else if (leaders) {
        const single = current.userData.focusedCell;
        const left = single ? node.position.x < 0 : node.position.x * Math.cos(yaw) < 0;
        const inset = Math.min(w*.24, Math.max(82, w*.16));
        const rail = single ? (left ? 12 + node.el.offsetWidth : w - 12 - node.el.offsetWidth) : left ? inset : w-inset;
        const row = single ? h * (.21 + (node.row - .25) * 1.1) : h*.12 + node.row*(h*.71-12);
        node.el.style.transform = `translate(${rail}px,${row}px) translate(${left?'-100%':'0'},-50%)`;
        const selected = node.el.getAttribute('aria-pressed') === 'true';
        leaders.strokeStyle = selected ? '#f3c18b' : 'rgba(144,204,211,.65)';
        leaders.beginPath(); leaders.moveTo(rail,row);
        leaders.lineTo(rail+(left?10:-10),row); leaders.lineTo(x,y); leaders.stroke();
        leaders.fillStyle = selected ? '#ffcb92' : '#9aefff'; leaders.beginPath(); leaders.arc(x,y,selected ? 3 : 1.65,0,TAU); leaders.fill();
      } else {
        node.el.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
      }
      node.el.style.zIndex = String(10 + index);
    });
  }
  function showHighlight(position) {
    highlightLocal = position ? position.clone() : null;
    selectionRing.visible = Boolean(highlightLocal);
  }
  let processTime = 0, processPanel, processDetails;
  function setModel(id) {
    processDetails?.remove();
    processPanel = null;
    processDetails = null;
    processTime = 0;
    if (dissection.visible) dissection.close();
    const spec = modelById(id);
    showHighlight(null);
    if (current) {
      root.remove(current);
      disposeObject(current);
    }
    current = buildModelSpecimen(spec.id, options.focus);
    projector.visible = spec.id === 'prokaryote-eukaryote' && !current.userData.focusedCell;
    current.userData.modelId = spec.id;
    const process = teachingProcesses[spec.id];
    if (process) {
      processDetails = document.createElement('details');
      processDetails.style.cssText = 'position:absolute;bottom:12px;left:12px;max-width:min(360px,94%);z-index:22;max-height:50%;overflow:auto';
      const summary = document.createElement('summary');
      summary.style.cssText = 'cursor:pointer;background:#0b202bef;color:#bdeee7;border-radius:5px;padding:5px 10px;width:fit-content';
      summary.textContent = spec.id === 'centrifugation' ? '四轮离心 · 查看组分' : '微管动态 · 分步观察';
      processDetails.append(summary);
      container.append(processDetails);
      processPanel = mountProcessPanel(processDetails, process, time => { processTime = time; });
    }
    root.add(current);
    labels = current.userData.labels || [];
    makeLabels(labels);
    distance = current.userData.distance || 13;
    targetDistance = distance;
    yaw = 0.15;
    targetYaw = 0.15;
    pitch = 0;
    targetPitch = 0;
    if (onModelChange) onModelChange(spec);
    if (!ready) {
      ready = true;
      if (onReady) onReady(spec);
    }
  }
  function resetView() {
    targetYaw = 0.15;
    targetPitch = 0;
    targetDistance = current?.userData.distance || 13;
  }
  function setAutoRotate(value) {
    autoRotate = Boolean(value);
  }
  function resize() {
    const w = width();
    const h = height();
    renderer.setSize(w, h);
    composer.setSize(w, h);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(container);

  function onPointerDown(event) {
    dragging = true;
    pointerX = event.clientX;
    pointerY = event.clientY;
    pointerStartX = event.clientX;
    pointerStartY = event.clientY;
    pointerStartTime = performance.now();
    renderer.domElement.setPointerCapture?.(event.pointerId);
  }
  function onPointerMove(event) {
    if (!dragging) return;
    const dx = event.clientX - pointerX;
    const dy = event.clientY - pointerY;
    pointerX = event.clientX;
    pointerY = event.clientY;
    targetYaw += dx * 0.006;
    targetPitch = Math.max(-0.65, Math.min(0.65, targetPitch + dy * 0.005));
  }
  function onPointerUp(event) {
    if (!dragging) return;
    dragging = false;
    const moved = Math.hypot(event.clientX - pointerStartX, event.clientY - pointerStartY);
    const elapsed = performance.now() - pointerStartTime;
    if (moved > 6 || elapsed > 550 || !current || !onPick) return;
    const rect = renderer.domElement.getBoundingClientRect();
    pickPointer.set(
      ((event.clientX - rect.left) / rect.width) * 2 - 1,
      -((event.clientY - rect.top) / rect.height) * 2 + 1
    );
    raycaster.setFromCamera(pickPointer, camera);
    const hits = raycaster.intersectObjects(current.children, true);
    for (const hit of hits) {
      let object = hit.object;
      while (object && !object.userData.pick) object = object.parent;
      if (!object?.userData.pick) continue;
      const data = object.userData.pick;
      if (data.structure) {
        const node = labelNodes.find(node => node.item.text === data.structure);
        if (node) selectStructure(node.item);
        return;
      }
      if (data.position) showHighlight(data.position);
      onPick(data);
      return;
    }
  }
  function onWheel(event) {
    event.preventDefault();
    targetDistance = Math.max(7, Math.min(21, targetDistance + event.deltaY * 0.008));
  }
  renderer.domElement.addEventListener('pointerdown', onPointerDown);
  window.addEventListener('pointermove', onPointerMove);
  window.addEventListener('pointerup', onPointerUp);
  renderer.domElement.addEventListener('wheel', onWheel, { passive: false });

  const motionPreference = window.matchMedia?.('(prefers-reduced-motion: reduce)');
  function frame() {
    if (disposed) return;
    if (dissection.visible) { requestAnimationFrame(frame); return; }
    const dt = Math.min(clock.getDelta(), 0.05);
    const elapsed = clock.elapsedTime;
    const reduceMotion = Boolean(motionPreference?.matches);
    if (autoRotate && !dragging && !reduceMotion) targetYaw += dt * 0.1;
    yaw += (targetYaw - yaw) * 0.09;
    pitch += (targetPitch - pitch) * 0.09;
    distance += (targetDistance - distance) * 0.08;
    root.rotation.y = yaw;
    root.rotation.x = pitch;
    const aspectFactor = camera.aspect < 1 ? Math.min(1.8, 1 / Math.max(camera.aspect, 0.55)) : 1;
    const labelClearance = leaders && width() < 520 ? 1.2 : 1;
    camera.position.z = distance * aspectFactor * labelClearance;
    camera.position.y = 2.4 + pitch * 1.3;
    camera.lookAt(0, 0, 0);
    root.updateMatrixWorld(true);
    if (highlightLocal && current) {
      selectionRing.position.copy(highlightLocal).applyMatrix4(current.matrixWorld);
      selectionRing.quaternion.copy(camera.quaternion);
      selectionRing.scale.setScalar(reduceMotion ? 1 : 1 + Math.sin(elapsed * 3) * 0.08);
    }
    if (processPanel) {
      const duration = teachingProcesses[current.userData.modelId].duration;
      if (!reduceMotion) processTime = (processTime + dt) % duration;
      current.userData.update(processTime);
      processPanel.update(processTime);
    } else if (current?.userData.update) current.userData.update(elapsed, dt, { reducedMotion: reduceMotion });
    if (!reduceMotion) dust.rotation.y = elapsed * 0.008;
    updateLabels();
    composer.render();
    renderer.setAnimationLoop(null);
    requestAnimationFrame(frame);
  }

  setModel(MODEL_SPECS[0].id);
  requestAnimationFrame(frame);

  return {
    setModel,
    resetView,
    setAutoRotate,
    setLessonState(state = {}) {
      if (current?.userData.applyLesson) current.userData.applyLesson(state);
    },
    setExperiment(state = {}) {
      if (current?.userData.applyExperiment) current.userData.applyExperiment(state);
    },
    openDissection: dissection.open,
    setLabelsVisible(value) {
      dissection.setAvailable(value);
      labelLayer.style.visibility = value ? 'visible' : 'hidden';
    },
    clearHighlight() {
      showHighlight(null);
    },
    selectPick(id) {
      const data = current?.userData.picks?.[id];
      if (!data) return;
      showHighlight(data.position);
      if (onPick) onPick(data);
    },
    setExposure(value) {
      const next = Math.max(0.2, Math.min(0.8, Number(value) || 0.42));
      renderer.toneMappingExposure = toExposure(next);
    },
    getSpec: () => current && modelById(current.userData.modelId),
    dispose() {
      disposed = true;
      processDetails?.remove();
      dissection.dispose();
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('wheel', onWheel);
      if (current) disposeObject(current);
      renderer.setAnimationLoop(null);
      projector.geometry.dispose();
      projector.material.dispose();
      composer.dispose();
      renderer.dispose();
      env.dispose();
      if (renderer.domElement.parentNode === container) container.removeChild(renderer.domElement);
      if (labelLayer.parentNode === container) container.removeChild(labelLayer);
    },
  };
}
