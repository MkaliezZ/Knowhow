// The same two find spots in alternative contexts, not a time-lapse of one dig.
const layersLab = (root, result, id) => {
  const panel = document.createElement('div');
  panel.className = 'layers-lab';

  // The fixed viewBox maps ground level to 45 and each centimetre to two units.
  // Keep the two profiles registered while the divider moves across them.
  function soil() {
    let dots = '', grass = '';
    for (let i = 0; i < 158; i++) {
      const x = (211 * i + 31) % 600, y = 50 + (137 * i * i + 97 * i) % 232;
      const color = i % 3 ? '#fff2ca' : '#5e3125';
      dots += `<path d="M${x} ${y}l${4 + i % 7} -1" stroke="${color}" stroke-width="${1 + i % 4}" stroke-linecap="round"/>`;
    }
    for (let x = 3; x < 600; x += 8) {
      const len = 5 + Math.round(4 * Math.sin(x * .15));
      grass += `<path d="M${x} 46l-4 -${len} 6 4 3 -${len + 2} 1 9Z"/>`;
    }
    return `<svg aria-hidden="true" viewBox="0 0 600 290" preserveAspectRatio="none">
      <path fill="#c2e2de" d="M0 0H600V46H0Z"/>
      <path fill="#9cc4a3" d="M0 40Q72 4 119 26T258 21T404 18T600 14V46H0Z"/>
      <path fill="#537f57" d="M0 35Q45 22 150 37T340 33T500 39T600 30V47H0Z"/>
      <g fill="#7faa5f">${grass}</g>
      <path fill="#daa372" d="M0 45H600V115H0Z"/>
      <path fill="#a55a42" d="M0 115H600V290H0Z"/>
      <path fill="#934831" d="M0 177Q85 196 225 182T453 197T600 172V290H0Z" opacity=".48"/>
      <path fill="#754437" d="M0 245Q111 224 254 249T600 241V290H0Z" opacity=".46"/>
      <g opacity=".38">${dots}</g>
      <path stroke="#814130" stroke-width="3" d="M0 115H600"/>
      <path stroke="#efc38b" stroke-width="2" d="M0 113H600"/>
      <g class="layers-fill">
        <path fill="#f1c88f" d="M183 45H417L401 105 391 154 381 213Q379 268 301 268T219 213L210 165 197 103Z"/>
        <path fill="#d5a066" d="M208 102Q259 142 398 94L388 150Q305 173 217 148Z M222 202Q307 178 382 212Q378 265 305 263T222 202" opacity=".48"/>
        <g fill="#b26947">
          <path d="M235 80l29-5 8 9-17 5Z M328 63l18 7-12 10-12-3Z M247 151l20 7-7 7-21-6Z M334 173l17 3 8-10-24-1Z M255 231l18-7 10 7-13 8Z M337 212l20-5 11 13-22 5Z"/>
        </g>
        <path fill="none" d="M218 62l5 1m18 50 14 4m-14 12 29 3m2-26 10-2m83-6 12-5m-53 51 20-2m4-25 8-2m-115 71 11 2m66 44 8 1m13-38 20-5m-94 54 13 3" stroke="#ffebbc" stroke-width="5" stroke-linecap="round"/>
        <path class="layers-outline" d="M183 45L197 103 210 165 219 213Q223 268 301 268T381 213L391 154 401 105 417 45" fill="none" stroke="#6a4127" stroke-width="3" stroke-dasharray="7 4"/>
      </g>
      <path class="layers-edge" stroke="#ffe494" stroke-width="5" d="M0 115H600"/>
      <path fill="#7ca94d" d="M0 45H600V49H0Z"/>
    </svg>`;
  }

  function sherd(which, name, artwork) {
    return `<button type="button" data-layer-evidence="${which}" class="layers-sherd" aria-label="观察陶片${name}">
      <svg aria-hidden="true" viewBox="0 0 52 48">${artwork}</svg>
      <span>${name}</span>
    </button>`;
  }
  const a = sherd('a', '甲', `
    <path d="M3 9Q20 12 46 3L45 18 40 21 41 34 22 44 17 35 11 36Z" fill="#e38d43" stroke="#512719" stroke-width="2"/>
    <path d="M6 13Q25 15 44 7L43 17Q31 23 9 22Z" fill="#763624"/>
    <path d="M9 15l5 5 4-5 6 4 4-6 6 3 6-7M12 26Q29 26 40 20" stroke="#fbd07e" stroke-width="2.5" fill="none"/>
    <path d="M17 29l6 9 11-12-10 5Z" fill="#9e4226"/>`);
  const b = sherd('b', '乙', `
    <path d="M4 14L15 5 46 12 42 27 28 37 26 43 11 34 13 25Z" fill="#ce7044" stroke="#502a1b" stroke-width="2"/>
    <path d="M10 12L43 20M12 17L40 24M16 26L33 31" fill="none" stroke="#f9d59c" stroke-width="3"/>
    <path d="M12 14L42 22M16 24l19 5" fill="none" stroke="#693021" stroke-width="1.5"/>`);
  panel.innerHTML = `
    <div class="topic-input layers-modes" role="group" aria-label="埋藏情形">
      <button type="button" data-layer-mode="original">原状</button>
      <button type="button" data-layer-mode="filled">挖坑回填</button>
      <button type="button" data-layer-mode="compare">对照</button>
    </div>
    <p class="layers-prompt"></p>
    <div class="topic-figure layers-section" role="group" aria-label="遗址剖面示意图">
      ${soil()}
      <span class="layers-upper">上层</span>
      <span class="layers-lower">下层</span>
      <button type="button" data-layer-evidence="edge" class="layers-mark">层界</button>
      ${a}${b}
      <span class="layers-before">原状</span>
      <span class="layers-after">回填</span>
      <div class="layers-divider" aria-hidden="true"><span>↔</span></div>
    </div>
    <label class="topic-input layers-depth">
      <span></span><input type="range" aria-label="陶片甲埋深" min="15" max="100" value="84">
    </label>
    <label class="topic-input layers-compare">
      <span>左右对照</span><input type="range" data-layer-compare aria-label="左侧原状占比" min="0" max="100" value="50">
    </label>
    <div class="layers-judgment">
      <strong>仅凭埋深，能确定甲比乙制作得早吗？</strong>
      <div class="layers-choices" role="group" aria-label="判断制作先后">
        <button type="button" data-layer-guess="yes">能确定</button>
        <button type="button" data-layer-guess="unknown">还不能</button>
      </div>
    </div>`;
  root.append(panel);
  const find = s => panel.querySelector(s);
  const modes = [...panel.querySelectorAll('[data-layer-mode]')];
  const evidence = [...panel.querySelectorAll('[data-layer-evidence]')];
  const guesses = [...panel.querySelectorAll('[data-layer-guess]')];
  const section = find('.layers-section'), marker = find('.layers-mark');
  const depth = find('.layers-depth input'), compare = find('[data-layer-compare]');
  const divider = find('.layers-divider'), note = find('.layers-prompt');
  let mode = 'original', selected = '', prediction = '';
  function render() {
    const split = mode === 'compare', filled = mode === 'filled';
    const d = depth.valueAsNumber, partition = compare.valueAsNumber;
    const pos = d < 35 ? '上层' : d > 35 ? '下层' : '上下层交界处';
    panel.dataset.mode = mode;
    section.dataset.evidence = selected;
    modes.forEach(btn => btn.setAttribute('aria-pressed', String(btn.dataset.layerMode === mode)));
    evidence.forEach(btn => {
      btn.setAttribute('aria-pressed', String(btn.dataset.layerEvidence === selected));
      btn.disabled = split;
    });
    guesses.forEach(btn => btn.setAttribute('aria-pressed', String(btn.dataset.layerGuess === prediction)));
    marker.textContent = filled ? '切口' : '层界';
    find('.layers-depth span').textContent = '陶片甲埋深 · ' + d + ' 厘米';
    depth.setAttribute('aria-valuetext', d + ' 厘米');
    compare.setAttribute('aria-valuetext', '原状 ' + partition + '%，回填 ' + (100 - partition) + '%');
    find('.layers-compare').hidden = !split;
    find('.layers-judgment').hidden = split;
    find('[data-layer-evidence=a]').style.top = (45 + 2 * d) / 290 * 100 + '%';
    section.style.setProperty('--layers-cut', (split ? partition : filled ? 0 : 100) + '%');
    note.textContent = split
      ? '左右拖动分隔线，比较同一位置的两种埋藏情形。'
      : '乙埋在地表下 20 厘米。点' + marker.textContent + '或陶片找证据，再判断。';
    result.dataset.state = prediction || 'observe';
    if (split) {
      result.textContent = `左侧原状占 ${partition}%，右侧回填占 ${100 - partition}%。甲在原状图的${pos}，在回填图中却落在坑里。埋深相同，埋藏过程可能不同。`;
    } else if (prediction) {
      const reason = filled ? '后挖的坑切断了原地层，回填能把遗物带到深处。' : '未受扰动的层位能帮助判断堆积先后，遗物也可能在制成很久之后才被埋入。';
      result.textContent = (prediction === 'unknown' ? '判断正确。' : '再想想陶片从制成到埋入经历了多久。') + reason + '判断制作先后还需要其他证据。';
    } else if (selected === 'edge') {
      result.textContent = filled
        ? '层界在坑壁处中断。先有被切开的地层，后来才有坑和回填土。'
        : '距地表 35 厘米处是一条连续的层界。这里没有看见后挖的坑。';
    } else if (selected === 'a') {
      result.textContent = `甲埋深 ${d} 厘米，` + (filled ? '位于后挖坑的回填土中。请沿着坑壁找被切断的层界。' : '位于' + pos + '。试试保持这个深度，切换到挖坑回填。');
    } else if (selected === 'b') {
      result.textContent = '乙埋深 20 厘米，位于上层。' + (filled ? '回填坑没有切到乙所在的位置。' : '观察甲和乙之间是否隔着连续的层界。');
    } else {
      result.textContent = filled ? '后人挖坑回填，甲落在回填土里。原来的层界还连续吗？' : '原状堆积中，甲在' + pos + '。找找地层之间的分界。';
    }
  }
  function clear() {
    selected = prediction = '';
    render();
  }
  modes.forEach(button => button.onclick = () => { mode = button.dataset.layerMode; clear(); });
  evidence.forEach(button => button.onclick = () => {
    selected = button.dataset.layerEvidence;
    prediction = '';
    render();
  });
  guesses.forEach(button => button.onclick = () => {
    prediction = button.dataset.layerGuess;
    render();
  });
  depth.oninput = clear;
  compare.oninput = render;
  // Pointer capture stays on the divider, even when it reaches the edge of the section.
  let active = null;
  divider.onpointerdown = event => {
    if (active !== null || event.button !== 0) return;
    event.preventDefault();
    divider.setPointerCapture(event.pointerId);
    active = event.pointerId;
  };
  divider.onpointermove = event => {
    if (event.pointerId !== active) return;
    const rect = section.getBoundingClientRect();
    compare.value = Math.round(100 * (event.clientX - rect.left) / rect.width);
    render();
  };
  divider.onlostpointercapture = divider.onpointerup = divider.onpointercancel = event => {
    if (active === event.pointerId) active = null;
  };
  render();
};
