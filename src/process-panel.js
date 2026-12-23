import { fractionGroups, fractionPhase, stageAt } from './specimen-stages.js';

export function mountProcessPanel(host, process, seek) {
  const panel = document.createElement('section');
  const shadow = panel.attachShadow({mode:'open'});
  shadow.innerHTML = `<style>
    :host{display:block;color:#e7f3f5;font:14px/1.5 system-ui,"Microsoft YaHei",sans-serif}
    :host([hidden]){display:none}article{padding:12px 14px;border:1px solid #3b5967;border-radius:9px;background:#0b202bf2}
    nav{display:flex;gap:5px;flex-wrap:wrap}button{border:1px solid #476573;background:#0f2936;color:#c8e0e6;padding:4px 8px;border-radius:5px;cursor:pointer;font:inherit}
    button[aria-current=step]{background:#1d4651;color:#c2fff6;border-color:#79d5c7}
    h2{font-size:16px;margin:9px 0 5px}dl{margin:0}dt{font-size:12px;color:#94d7c9;margin-top:4px}dd{margin:0}
  </style><article><nav aria-label="教学阶段"></nav><h2></h2><dl></dl></article>`;
  host.append(panel);
  const nav = shadow.querySelector('nav'), title = shadow.querySelector('h2'), rows = shadow.querySelector('dl');
  const buttons = process.stages.map(stage => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = stage.label;
    button.onclick = () => seek(stage.start);
    nav.append(button);
    return button;
  });
  let current;
  const isFractionation = process.stages[0].label === '第一轮';
  function update(time) {
    const stage = stageAt(process, time);
    const heading = stage.title + (isFractionation ? ' · ' + fractionPhase(time) : '');
    if (title.textContent !== heading) title.textContent = heading;
    if (stage === current) return;
    current = stage;
    buttons.forEach((b,i) => b.setAttribute('aria-current', process.stages[i] === stage ? 'step' : 'false'));
    rows.replaceChildren();
    for (const [term, value] of stage.rows) {
      const dt = document.createElement('dt'), dd = document.createElement('dd');
      dt.textContent = term;
      if (isFractionation && term !== '本轮样品') {
        for(const group of fractionGroups.filter(g => value.includes(g.name))) {
          const line = document.createElement('div');
          const dot = document.createElement('span');
          dot.style.cssText = 'display:inline-block;width:.6em;height:.6em;margin-right:.45em;border-radius:50%;background:#'+group.color.toString(16).padStart(6,'0');
          line.append(dot,group.name);
          dd.append(line);
        }
      } else dd.textContent = value;
      rows.append(dt, dd);
    }
  }
  update(0);
  return {panel, update};
}
