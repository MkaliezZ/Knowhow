// DC teaching model. An ideal ammeter is in series. The voltmeter spans
// only the resistor, not the supply. An open switch drops the entire voltage.
const circuitLab = (root, result, settings = {}) => {
  const valid = (n,min,max) => Number.isInteger(n) && n >= min && n <= max;
  const source = valid(settings.voltage,0,12) ? settings.voltage : 6;
  const load = valid(settings.resistance,1,24) ? settings.resistance : 12;
  let closed = settings.closed === true;
  let previous = null, task = 0;
  const panel = document.createElement('div');
  panel.className = 'circuit-panel';
  panel.innerHTML = `
    <p>点上方的开关，左右拖动电源旋钮，再点下方电阻换档。电压表接在电阻两端，电流表串联在回路里。</p>
    <div class="circuit-board">
      <svg viewBox="0 0 372 280" role="img" focusable="false"></svg>
      <div class="circuit-dial" aria-hidden="true"></div>
      <button type="button" class="circuit-toggle"></button>
      <button type="button" class="circuit-swap" aria-label="切换到下一档示例电阻"></button>
    </div>
    <div class="circuit-readings">
      <span>电阻两端 <b></b></span><span>回路电流 <b></b></span>
    </div>
    <label class="topic-input"><span></span><input type="range" aria-label="电源电压" min="0" max="12" value="${source}"></label>
    <label class="topic-input"><span></span><input type="range" aria-label="电阻" min="1" max="24" value="${load}"></label>
    <div class="circuit-options" role="group" aria-label="更换电阻">
      <button type="button" data-ohms="6">6 Ω</button>
      <button type="button" data-ohms="12">12 Ω</button>
      <button type="button" data-ohms="24">24 Ω</button>
      <button type="button" class="circuit-save">记录读数</button>
    </div>
    <p class="circuit-comparison" hidden></p>
    <div class="circuit-task">
      <strong></strong>
      <button type="button" class="circuit-check">检查电路</button>
      <button type="button" class="circuit-next">换个目标</button>
      <p role="status" hidden></p>
    </div>
    <small>指针从左到右共 12 格，每格 1 V 或 1 A。箭头表示约定电流方向。模型采用理想电源和电表，忽略导线电阻和温升。实际器材有量程和功率限制。</small>`;
  root.append(panel);
  const find = s => panel.querySelector(s);
  const svg = find('svg'), toggle = find('.circuit-toggle');
  const [voltage,resistance] = panel.querySelectorAll('input');
  const loads = [...panel.querySelectorAll('[data-ohms]')];
  const comparison = find('.circuit-comparison');
  const check = find('.circuit-task p');
  const goals = [
    ['保持电源 6 V，让电流表显示 0.250 A。','voltage',6,.25],
    ['用 12 Ω 电阻，让电流表显示 0.750 A。','resistance',12,.75],
    ['保持电源 4 V，让电流表显示 0.500 A。','voltage',4,.5]
  ];
  function read() {
    const u = voltage.valueAsNumber, r = resistance.valueAsNumber;
    return {voltage:u, resistance:r, closed, drop:closed ? u : 0, current:closed ? u/r : 0};
  }

  const circle = (x,y,r,color) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`;
  const rect = (x,y,w,h,r,color) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${color}"/>`;
  const label = (x,y,text,color,size=16,mono=false) =>
    `<text x="${x}" y="${y}" text-anchor="middle" fill="${color}" font-weight="650" font-size="${size}"
      ${mono?'font-family="ui-monospace,monospace"':''}>${text}</text>`;
  const wire = (path,color,w=6) =>
    `<path d="${path}" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
  const red = '#c85135', black = '#22465a', ink = '#133944';
  const terminal = (x,y,color) => circle(x,y,7,'#e8eff0') + circle(x,y,5.6,color) + circle(x,y,2.6,'#e4c17a');
  function meter(x,y,title,number,value) {
    const angle = (value/12-.5)*132;
    let ticks = '';
    for (let n=0; n<=12; n++) {
      ticks += `<path transform="rotate(${(n-6)*11} 0 73)" d="M0 38v${n%3===0 ? 7 : 4}" stroke="#31525a" stroke-width="1.6"/>`;
    }
    return `<g transform="translate(${x} ${y})">
      ${rect(-52,3,104,116,12,'#102b3c44')}${rect(-52,0,104,116,12,'#28566a')}
      ${rect(-48,4,96,107,9,'#ecf3eb')}${label(0,25,title,ink)}
      ${ticks}
      <g transform="rotate(${angle} 0 73)">${wire('M0 73V42',red,2.5)}</g>
      ${circle(0,73,4,ink)}
      ${rect(-44,81,88,26,5,'#112d38')}${label(0,100,number,'#b8ffcc',17,true)}
    </g>`;
  }

  function draw({voltage:u, resistance:r, drop, current:i}) {
    const flowing = i > 0;
    const gap = closed ? 'L210 47' : 'L200 17';
    const paths = ['M56 85V47H132','M210 47H310V85','M310 201V242H222','M136 242H56V201'];
    // Conventional current arrows only appear on the conducting main loop.
    // The ideal voltmeter branch never shows a current, even when closed.
    const arrows = flowing ?
      `<path fill="#fff4c2" d="M88 41l11 6 -11 6Z M258 41l11 6 -11 6Z
        M280 236l-11 6 11 6Z M97 236l-11 6 11 6Z"/>` : '';
    svg.innerHTML = `
      ${paths.map((p,n)=>wire(p,n===3 ? black : red)).join('')}
      ${wire('M114 242V148H131',black,4)}${wire('M244 242V148H235',red,4)}
      ${circle(114,242,5,black)}${circle(244,242,5,red)}
      ${arrows}
      ${rect(113,38,116,22,6,'#315462')}${rect(114,36,114,18,5,'#65808b')}
      ${wire('M132 47'+gap,'#86521f',10)}${wire('M132 46'+gap,'#f0bd5d',6)}
      <g transform="translate(132 47) rotate(${closed ? 0 : -24})">
        ${rect(43,-10,27,18,5,'#0a645a')}${rect(46,-7,21,4,2,'#4ca794')}
      </g>
      ${terminal(132,47,black)}${terminal(210,47,black)}
      ${label(171,77,closed?'已闭合':'已断开',closed?'#036b54':ink,15)}
      <g transform="translate(56 85)">
        ${rect(-44,3,88,116,10,'#102b3c44')}${rect(-44,0,88,116,10,ink)}
        ${rect(-39,5,78,106,7,'#dde9eb')}${label(0,30,'电源',ink)}
        ${rect(-34,38,68,28,4,'#0e2a39')}${label(0,58,u+' V','#b8ffcc',18,true)}
        ${circle(0,88,16,'#7d9ead')}${circle(0,88,13,'#315663')}
        <g transform="rotate(${(u/12-.5)*230} 0 88)">${wire('M0 83V77','#ffdd89',3)}</g>
      </g>
      ${terminal(56,85,red)}${terminal(56,201,black)}
      ${label(83,105,'+',red,16)}${label(83,191,'−',black,16)}
      ${meter(183,85,'电压表',drop.toFixed(2)+' V',drop)}
      ${terminal(131,148,black)}${terminal(235,148,red)}
      ${label(145,160,'−',black,14)}${label(221,160,'+',red,15)}
      ${meter(310,85,'电流表',i.toFixed(3)+' A',i)}
      ${terminal(310,85,red)}${terminal(310,201,black)}
      ${label(346,104,'+',red,16)}${label(336,218,'−',black,18)}
      ${rect(133,226,92,36,7,'#74401f')}${rect(134,222,90,37,7,'#e7ae66')}
      ${rect(144,225,70,31,5,'#ffe6ae')}
      ${label(179,247,r+' Ω','#5b3619',19,true)}
      ${terminal(135,242,black)}${terminal(223,242,red)}`;
    svg.setAttribute('aria-label',`开关${closed?'闭合':'断开'}，电源 ${u} 伏，电阻 ${r} 欧，电压表示数 ${drop} 伏，电流表示数 ${i.toFixed(3)} 安。`);
  }
  function render() {
    const reading = read();
    const {voltage:u,resistance:r,drop,current:i} = reading;
    draw(reading);
    toggle.setAttribute('aria-pressed',closed);
    toggle.setAttribute('aria-label',closed?'断开开关':'闭合开关');
    for (const [field,name,unit] of [[voltage,'电源电压',' V'],[resistance,'电阻',' Ω']]) {
      field.previousElementSibling.textContent = name+' · '+field.value+unit;
      field.setAttribute('aria-valuetext',field.value+unit);
    }
    for (const b of loads) b.setAttribute('aria-pressed',Number(b.dataset.ohms)===r);
    const [vReading,iReading] = panel.querySelectorAll('.circuit-readings b');
    vReading.textContent = drop.toFixed(2)+' V';
    iReading.textContent = i.toFixed(3)+' A';
    const sign = (1000*u)%r === 0 ? '＝' : '≈';
    result.textContent = !closed ?
      `开关断开，电流为 0 A。电阻两端电压为 0 V，开关两端电压为 ${u} V。` :
      `I ＝ U ÷ R ＝ ${u} V ÷ ${r} Ω ${sign} ${i.toFixed(3)} A。` +
      (u===0 ? '开关已闭合，但电源电压为零。' : '电流从电源正极经开关、电流表和电阻回到负极。');
    if (previous) {
      const {voltage:beforeU,resistance:beforeR,current:beforeI} = previous;
      const sameR = beforeR===r, sameU = beforeU===u;
      const advice = !previous.closed || !closed ? '要检验电流关系，两次测量都应闭合开关。' :
        sameR && sameU ? '改变一个量再对照。' :
        !sameR && !sameU ? '电压和电阻都变了，无法单独比较其中一个量的作用。' :
        sameR ? '电阻相同，电流与电压成正比。' :
        !u ? '电源为零伏，不能用这两次测量检验反比关系。' : '电压相同，电流与电阻成反比。';
      comparison.textContent = `上次${previous.closed?'闭合':'断开'}，电源 ${beforeU} V，电阻 ${beforeR} Ω，电流 ${beforeI.toFixed(3)} A。${advice}`;
    }
    find('.circuit-task strong').textContent = goals[task][0];
    check.hidden = true;
    check.textContent = '';
  }
  function setLoad(value) {
    resistance.value = value;
    render();
  }
  const dial = find('.circuit-dial');
  let drag = null;
  dial.onpointerdown = event => {
    if (drag || event.button!==0) return;
    drag = {pointer:event.pointerId, x:event.clientX, start:voltage.valueAsNumber};
    dial.setPointerCapture(event.pointerId);
  };
  dial.onpointermove = event => {
    if (event.pointerId!==drag?.pointer) return;
    const delta = Math.round(12*(event.clientX-drag.x)/Math.max(100,dial.clientWidth));
    voltage.value = String(drag.start+delta);
    render();
  };
  dial.onlostpointercapture = () => { drag=null; };
  toggle.onclick = () => { closed=!closed; render(); };
  for (const b of loads) b.onclick = () => setLoad(b.dataset.ohms);
  find('.circuit-swap').onclick = () => setLoad(loads.find(b=>Number(b.dataset.ohms)>resistance.valueAsNumber)?.dataset.ohms || 6);
  voltage.oninput = resistance.oninput = render;
  find('.circuit-save').onclick = () => {
    previous = read();
    comparison.hidden = false;
    render();
  };
  find('.circuit-next').onclick = () => { task=(task+1)%goals.length; render(); };
  find('.circuit-check').onclick = () => {
    const [prompt,condition,value,current] = goals[task];
    const reading = read();
    const increase = reading.current<current;
    check.textContent = !closed ? '电路还没接通。先闭合开关。' :
      reading[condition]!==value ? '先满足限定条件。'+prompt :
      reading.current===current ? '目标达成。电源电压、电阻和电流均符合条件。' :
      (increase ? '电流偏小。' : '电流偏大。') + (condition==='voltage' ?
        (increase ? '试着减小电阻。' : '试着增大电阻。') :
        (increase ? '试着调高电源电压。' : '试着调低电源电压。'));
    check.hidden=false;
  };
  render();
};
