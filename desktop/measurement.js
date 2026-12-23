import { observationLabs, osmosis } from './observation-labs.js';

const forsterRadius = 5; // nm for this simulated pair
const fretEfficiency = nm => 100 / (1 + (nm / forsterRadius) ** 6);
const percent = value => value.toFixed(1) + '%';
const fretReading = ({x}) => `供受体相距 ${x} nm，转移效率为 ${percent(fretEfficiency(x))}`;

function fretAnswer(question, current, previous) {
  const q = question.replace(/[\s，,。？！?!]/g,'');
  const compare = /刚才|前后|上一次|一点|拉远|拉开|拉近|靠近|变远|变近|变[长短]|降|升|变化|改变|减少|增加/.test(q);
  if (!compare || !/距离|效率|转移|标记|供体|受体|刚才/.test(q)) return '';
  if (!previous) return `目前${fretReading(current)}。这是第一幅图。调节距离后可以对照两幅图，观察哪一次有更多供体激发能转移给受体。`;
  const old = previous.x, now = current.x;
  const frames = `调整前，${fretReading(previous)}。现在，${fretReading(current)}。`;
  if (now === old) return frames+'两幅图的间距相同，效率条一样长。';
  const farther = now > old;
  const delta = Math.abs(fretEfficiency(now) - fretEfficiency(old)).toFixed(1);
  const change = farther ? '拉远' : '拉近';
  const factor = x => ((x / forsterRadius) ** 6).toFixed(3);
  return frames+`两个标记${change}了 ${Math.abs(now-old)} nm，金色效率条变${farther ? '短' : '长'}，对应${farther ? '下降' : '上升'} ${delta} 个百分点。\n\n`+
    `供体吸收光后，可以把激发能直接传给附近的受体。本模型的特征距离 R₀ 是 ${forsterRadius} nm，在这个距离转移效率为 50%。公式 E = 1 / [1 + (r/R₀)⁶] 中，距离比要取六次方：这次 (r/R₀)⁶ 从 ${factor(old)} 变为 ${factor(now)}，所以转移的比例${farther ? '降低' : '提高'}了。\n\n`+
    '联系课件里的蛋白质折叠：如果把两个标记放在同一蛋白质的不同位置，构象变化可以改变它们的空间距离，进而改变 FRET 读数。';
}

function drawFret(c,w,h,distance) {
  const efficiency=fretEfficiency(distance)/100;
  const left=w*.14, spacing=w*.072, right=left+distance*spacing;
  const y=h*.40, radius=Math.min(14,w*.045,h*.085);
  c.strokeStyle='#7197a6'; c.setLineDash([3,4]); c.beginPath();
  c.moveTo(left,y); c.lineTo(right,y); c.stroke(); c.setLineDash([]);
  c.textAlign='center'; c.font='12px sans-serif';
  for (const [x,color,label] of [[left,'#75e4dc','供体'],[right,'#f2ba77','受体']]) {
    c.beginPath(); c.arc(x,y,radius,0,Math.PI*2); c.fillStyle=color; c.fill();
    c.fillText(label,x,y-radius-5);
  }
  c.fillStyle='#d4e8ed'; c.fillText(distance+' nm',(left+right)/2,y+radius+15);
  const barWidth=w*.72, barY=h*.79;
  c.fillStyle='#25404b'; c.fillRect(left,barY,barWidth,5);
  c.fillStyle='#f2ba77'; c.fillRect(left,barY,barWidth*efficiency,5);
  c.fillText('转移效率 '+percent(100*efficiency),w/2,Math.min(h-2,barY+20));
}

export const assays = {
  ...observationLabs,
  osmosis,
  'fret-lab': {
    aliases:['fret实验','荧光能量转移','荧光能量转移实验','能量转移实验','荧光共振能量转移实验'], example:'把供体与受体距离调到十纳米，讲讲结果',
    title: 'FRET 荧光能量转移', field: '荧光显微 / 分子测距', task: '从 5 nm 开始，把两个标记拉远一点。对照间距和金色效率条，问 Jarvis 为什么效率变化这么大。',
    input: '供体与受体距离', unit: 'nm', min: 2, max: 10, step: .25, initial: 5,
    axis: '供受体间距与转移效率', curveTitle:'距离（nm）与转移效率（%）', ticks: [0, 25, 50, 75, 100], bounds: [0, 100],
    stepLabels:['拉近供体和受体','拉远供体和受体'], inputText:x=>x+' nm',
    value:fretEfficiency, format:percent, draw:drawFret, frameText:fretReading, frameAnswer:fretAnswer, compareFrames:true,
    explain: () => '距离与 Förster 半径的比值以六次方影响效率，所以距离翻倍时，效率不会简单减半。',
    note: '单对供受体，Förster 半径固定为 5 nm。图中显示理论转移效率，实际荧光强度还受标记、背景和探测器影响。'
  }
};

export function createMeasurement(root, dockSpecimen) {
  const el = id => root.querySelector('#' + id);
  const input = el('measureInput'), canvas = el('measurePlot');
  const previousView = el('previousDiffusion'), previousCanvas = previousView.querySelector('canvas');
  const curve = el('osmoticCurve');
  const preview = dockSpecimen.querySelector('canvas');
  const [back,next] = dockSpecimen.querySelectorAll('button');
  const sessions = new Map();
  let spec, state, dragStart;
  function setting(x,extra) {
    if (!spec.second) return x+' '+spec.unit;
    return spec.inputText(x)+'，'+spec.second.label+' '+spec.second.format(extra);
  }
  function result(x,extra) {
    return spec.result ? spec.result(x,extra) : spec.format(spec.value(x));
  }
  function describe(x,extra) {
    return setting(x,extra)+' → '+result(x,extra);
  }
  function draw(target = canvas) {
    const w = target.clientWidth, h = target.clientHeight;
    if (!spec || !w || !h) return;
    const scale = Math.min(devicePixelRatio, 2);
    target.width = w * scale; target.height = h * scale;
    const c = target.getContext('2d');
    c.scale(scale, scale);
    if(spec.draw && target !== curve) {
      const frame = target === previousCanvas ? state.previousFrame : state;
      if(frame) spec.draw(c,w,h,frame.x,frame.extra);
      return;
    }
    const left = 46, right = w - 27, top = 24, bottom = h - 33;
    const px = x => left + (x - spec.min) / (spec.max - spec.min) * (right - left);
    const py = y => bottom - (y - spec.bounds[0]) / (spec.bounds[1] - spec.bounds[0]) * (bottom - top);
    c.font = '12px Consolas, monospace';
    for (const tick of spec.ticks) {
      const y = py(tick);
      c.strokeStyle = '#25434e'; c.beginPath(); c.moveTo(left, y); c.lineTo(right, y); c.stroke();
      c.fillStyle = '#b5ccd2'; c.textAlign = 'right'; c.fillText(tick, left - 7, y + 4);
    }
    for (const x of [spec.min, spec.initial, spec.max]) {
      c.textAlign = 'center'; c.fillText(x, px(x), bottom + 19);
    }
    c.strokeStyle = '#70e8e0'; c.lineWidth = 2; c.beginPath();
    for (let i = 0; i <= 160; i++) {
      const x = spec.min + (spec.max - spec.min) * i / 160;
      if (i === 0) c.moveTo(px(x), py(spec.value(x))); else c.lineTo(px(x), py(spec.value(x)));
    }
    c.stroke();
    const rx = px(state.reference), ry = py(spec.value(state.reference));
    c.strokeStyle = '#e6baff'; c.beginPath(); c.moveTo(rx, ry-9); c.lineTo(rx+9, ry);
    c.lineTo(rx, ry+9); c.lineTo(rx-9, ry); c.closePath(); c.stroke();
    c.fillStyle = '#a5fff4'; c.beginPath(); c.arc(px(state.x), py(spec.value(state.x)), 4.5, 0, Math.PI*2); c.fill();
  }
  function render() {
    if (spec.frameText) {
      const last = state.frame;
      if (!last || last.x !== state.x || last.extra !== state.extra) {
        state.previousFrame = dragStart || last;
        if (spec === assays.microscopy && last && last.x !== state.x) state.beforeLensChange = last;
        state.frame = {x:state.x, extra:state.extra};
        if (spec.flowDirection) {
          const direction = spec.flowDirection(state.x,state.extra);
          if (direction && state.lastFlow && direction !== state.lastFlow.direction) {
            state.beforeReversal = state.previousFrame && spec.flowDirection(state.previousFrame.x,state.previousFrame.extra) === -direction
              ? state.previousFrame : state.lastFlow.frame;
          }
          if (direction) state.lastFlow = {direction,frame:state.frame};
        }
      }
      back.disabled = el('phaseBack').disabled = state.x === spec.min;
      next.disabled = el('phaseNext').disabled = state.x === spec.max;
      preview.setAttribute('aria-label',spec.frameText(state.frame));
      dockSpecimen.querySelector('span').textContent=spec === assays.microscopy ? spec.frameText(state.frame) : spec.inputText(state.x)+' · '+result(state.x,state.extra);
      draw(preview);
    }
    previousView.hidden = !spec.compareFrames || !state.previousFrame;
    el('currentDiffusion').hidden = !spec.compareFrames;
    if (spec.compareFrames) {
      const caption = spec.curveTitle ? describe : result;
      el('currentDiffusion').querySelector('span').textContent = caption(state.x,state.extra);
      if (!previousView.hidden) {
        const before = state.previousFrame;
        previousView.querySelector('span').textContent = caption(before.x,before.extra);
        previousCanvas.setAttribute('aria-label','调整前：'+spec.frameText(before));
        draw(previousCanvas);
      }
    }
    el('measureValue').textContent = spec.inputText ? spec.inputText(state.x) : state.x + ' ' + spec.unit;
    input.setAttribute('aria-valuetext',el('measureValue').textContent);
    if(spec.second) {
      el('measureExtraValue').textContent=spec.second.format(state.extra);
      el('measureExtra').setAttribute('aria-valuetext',el('measureExtraValue').textContent);
    }
    el('measureResult').textContent = result(state.x,state.extra);
    el('measureReference').textContent = describe(state.reference,state.referenceExtra);
    canvas.setAttribute('aria-label', spec.axis + '。当前 ' + describe(state.x,state.extra) + '，对照 ' + describe(state.reference,state.referenceExtra));
    draw();
    if (spec.curveTitle) draw(curve);
  }
  input.oninput = () => { state.x = Number(input.value); render(); };
  // Keep the view from the start of one slider gesture while intermediate values repaint.
  for (const slider of [input,el('measureExtra')]) {
    const begin = () => { if(spec?.compareFrames && !dragStart) dragStart = state.frame; };
    const end = () => { dragStart = null; };
    slider.addEventListener('pointerdown',begin);
    slider.addEventListener('keydown',begin);
    for(const event of ['lostpointercapture','pointerup','pointercancel','keyup','blur']) slider.addEventListener(event,end);
  }
  back.onclick = el('phaseBack').onclick = () => { input.stepDown(); input.oninput(); };
  next.onclick = el('phaseNext').onclick = () => { input.stepUp(); input.oninput(); };
  el('measureExtra').oninput = () => { state.extra=Number(el('measureExtra').value); render(); };
  el('measurePin').onclick = () => { state.reference = state.x; state.referenceExtra=state.extra; render(); };
  const observer = new ResizeObserver(entries => entries.forEach(entry => draw(entry.target)));
  observer.observe(canvas);
  observer.observe(preview);
  observer.observe(previousCanvas);
  observer.observe(curve);
  return {
    apply(actions) {
      const next={...state};
      for(const {field,value,delta} of actions){
        if(field==='read')continue;
        if(field==='pin'){
          next.reference=next.x;next.referenceExtra=next.extra;
          continue;
        }
        const range=field==='x'?spec:spec.second;
        const target=delta===undefined?value:next[field]+delta;
        if(target<range.min || target>range.max)return '已到分裂阶段的边界，本次参数未调整。';
        next[field]=target;
      }
      Object.assign(state,next);
      input.value=state.x;
      if(spec.second)el('measureExtra').value=state.extra;
      render();
      return '';
    },
    open(key) {
      dragStart = null;
      spec = Object.hasOwn(assays, key) ? assays[key] : null;
      el('osmoticGraph').hidden = !spec?.curveTitle;
      if(spec?.curveTitle) {
        el('osmoticGraph').querySelector('h2').textContent=spec.curveTitle;
        curve.setAttribute('aria-label',spec.curveTitle+'关系曲线');
      }
      dockSpecimen.hidden = !spec?.frameText;
      if (!spec) return false;
      if (!sessions.has(key)) sessions.set(key, {x: spec.initial, reference: spec.initial, extra:spec.second?.initial, referenceExtra:spec.second?.initial});
      state = sessions.get(key);
      for (const [id, text] of Object.entries({measureTitle: spec.title, measureField: spec.field, measureTask: spec.task,
        measureLabel: spec.input, measureAxis: spec.axis, measureNote: spec.note})) el(id).textContent = text;
      Object.assign(input, {min: spec.min, max: spec.max, step: spec.step, value: state.x});
      el('measureLegend').hidden=Boolean(spec.draw);
      el('phaseSteps').hidden=spec !== assays.mitosis;
      if(spec.stepLabels) {
        back.setAttribute('aria-label',spec.stepLabels[0]);
        next.setAttribute('aria-label',spec.stepLabels[1]);
      }
      el('measureAux').hidden=!spec.second;
      if(spec.second) {
        const {label,min,max,step}=spec.second;
        el('measureExtraLabel').textContent=label;
        Object.assign(el('measureExtra'),{min,max,step,value:state.extra});
      }
      render();
      return true;
    },
    pictureAnswer(question) {
      return spec?.frameAnswer?.(question,state.frame,state.previousFrame,state.beforeLensChange || state.beforeReversal) || '';
    },
    pictureContext() {
      if (!spec?.frameText) return '';
      const previous = state.previousFrame;
      const beforeLens = state.beforeLensChange;
      return '当前画面：' + spec.frameText(state.frame) + '。' +
        (previous ? '上一次显示的画面：' + spec.frameText(previous) + '。' : '这是首次显示的画面。') +
        (beforeLens && beforeLens !== previous ? '最近一次换物镜之前：' + spec.frameText(beforeLens) + '。' : '');
    },
    reading() {
      return spec ? spec.title + '。当前' + spec.input + ' ' + describe(state.x,state.extra) + '，对照 ' +
        describe(state.reference,state.referenceExtra) + '。' + spec.explain(state.x,state.extra) : '';
    }
  };
}
