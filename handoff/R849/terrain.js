// One profile, two investigations. All heights are relative to the valley floor.
// The learner's prediction belongs to this scene only, never to the question bank.
const terrainLab = (root, result, id) => {
  const slope = id === 'geography.contour-slope';
  const panel = document.createElement('div');
  panel.className = 'terrain-lab';
  panel.innerHTML = `
    <div class="terrain-modes" role="group" aria-label="探索方式">
      <button type="button" data-terrain-mode="explore">动手试</button>
      <button type="button" data-terrain-mode="challenge">换个条件</button>
    </div>
    <p class="terrain-question"></p>
    <div class="topic-figure terrain-scene" role="img">
      <svg viewBox="0 0 640 300" preserveAspectRatio="none" aria-hidden="true">
        <g class="terrain-distance"></g>
        <g class="terrain-profile"></g>
      </svg>
      <span class="terrain-station terrain-left"></span>
      <span class="terrain-station terrain-right"></span>
      <span class="terrain-stop" hidden>×</span>
      <span class="terrain-grip"></span>
      <span class="terrain-foot">↔ 坡脚</span>
    </div>
    <div class="terrain-adjust">
      <label class="topic-input"><span></span><input aria-label="山脊高出坡脚" type="range" min="10" max="100" value="80"></label>
      <label class="topic-input"><span></span><input aria-label="坡脚到山顶水平距离" type="range" min="50" max="130" value="90"></label>
    </div>
    <div class="terrain-choices" role="group" aria-label="选择一个条件来验证" hidden></div>`;
  root.append(panel);
  const find = sel => panel.querySelector(sel);
  const [rise, run] = panel.querySelectorAll('input');
  const modes = [...panel.querySelectorAll('[data-terrain-mode]')];
  const question = find('.terrain-question'), options = find('.terrain-choices');
  const scene = find('.terrain-scene'), profile = find('.terrain-profile');
  const peak = find('.terrain-grip'), foot = find('.terrain-foot'), stop = find('.terrain-stop');
  const left = find('.terrain-left'), right = find('.terrain-right');
  const path = (d, color) => `<path d="${d}" fill="${color}"/>`;
  const line = (x, y, endX, endY, color, width, dash = '') =>
    `<line x1="${x}" y1="${y}" x2="${endX}" y2="${endY}" stroke="${color}" stroke-width="${width}"
      stroke-dasharray="${dash || 'none'}" vector-effect="non-scaling-stroke"/>`;
  const tree = (x, y, size) =>
    `<path transform="translate(${x} ${y}) scale(${size})" d="M-1 0v-5h-8l5-10h-3l4-9h-2l5-12 5 12H3l4 9H4l5 10H1v5Z"/>`;
  function backdrop() {
    let sky = path('M0 117L67 85 100 109 168 81 193 94 216 79 320 149 451 82 525 115 599 73 640 96V300H0Z', '#b0ced0');
    sky += path('M37 61q6-5 18-5q6-15 20-10q20-26 37 0q15-8 22 9q14 0 21 6Z M470 42q8-6 20-5q8-18 22-10q17-17 31 3q12-4 19 7l16 5Z', '#fffceace');
    for (let layer = 0; layer < 2; layer++) {
      let outline = 'M0 300', trees = '';
      for (let x = 0; x <= 640; x += 8) {
        const y = Math.round(179 + layer * 39 - 29 * Math.cos(x / 53 + 4 * layer) - 9 * Math.sin(x / 21) - 4 * Math.cos(x / 8));
        outline += ` L${x} ${y}`;
        trees += tree(x, y + 4, (0.23 + 0.15 * Math.sin(x)).toFixed(2));
      }
      sky += `<g fill="${layer ? '#55948b' : '#83b7ad'}"><path d="${outline}V300Z"/>${trees}</g>`;
    }
    find('.terrain-distance').innerHTML = sky;
  }
  backdrop();

  // A and B are 360 m apart. The two straight slopes meet exactly halfway.
  const center = 320, a = 75, b = 565, floor = 265;
  const scaleX = (b - a) / 360, scaleY = 2;
  const yAt = height => floor - height * scaleY;
  const position = (node, x, y) => {
    node.style.left = x / 640 * 100 + '%';
    node.style.top = y / 300 * 100 + '%';
  };
  let challenge = false, choice = null;
  const guesses = (slope ? [72, 96, 120] : [65, 58, 72]).map(value => {
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.terrainGuess = value;
    button.textContent = value + ' 米';
    button.onclick = () => { choice = value; render(); };
    options.append(button);
    return button;
  });
  function render() {
    const waiting = challenge && choice === null;
    const h = !challenge ? rise.valueAsNumber : slope ? 80 : choice ?? 80;
    const w = !challenge ? run.valueAsNumber : slope ? choice ?? 90 : 90;
    const altA = challenge ? 40 : 60, altB = challenge ? 90 : 60;
    const middle = (altA + altB) / 2;
    const low = yAt(altA), high = yAt(altB), top = yAt(h);
    const x0 = center - w * scaleX, x1 = center + w * scaleX;
    const spacing = 10 * w / h;
    const gap = h - middle;
    const visible = gap < 0;
    const showRay = !slope && !waiting;
    panel.dataset.mode = challenge ? 'challenge' : 'explore';
    modes.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.terrainMode === panel.dataset.mode)));
    guesses.forEach(button => button.setAttribute('aria-pressed', String(Number(button.dataset.terrainGuess) === choice)));
    find('.terrain-adjust').hidden = challenge;
    options.hidden = !challenge;
    for (const slider of [rise, run]) {
      slider.previousElementSibling.textContent = slider.getAttribute('aria-label') + ' · ' + slider.value + ' 米';
      slider.setAttribute('aria-valuetext', slider.value + ' 米');
    }
    question.textContent = slope
      ? (challenge ? '每升高 10 米，水平走 12 米。沿直坡升高 80 米，要水平走多远？' : '保持山脊高度，左右拖动坡脚。左坡每升高 10 米标一点。点距变小时，坡度怎样变化？')
      : (challenge ? '甲、乙两点一低一高。正中的山脊选多高，两地可以互相看见？' : '上下拖动黄色标记。山脊降到多高时，甲乙能互相看见？');

    const mountain = `M${x0} ${floor}L${center} ${top} ${x1} ${floor}`;
    let terrain = path('M0 265H640V300H0Z', '#235b5c');
    if (!slope) {
      for (const [x, y, direction] of [[a, low, 1], [b, high, -1]]) {
        terrain += `<g transform="translate(${x} ${y}) scale(${direction} 1)">`;
        const cliff = `M-75 20H12L28 25 42 58 56 ${floor - y - 14} 64 ${floor - y}`;
        terrain += path(cliff + ` H-75Z`, '#235b5c');
        terrain += `<path d="${cliff}" fill="none" stroke="#9fc870" stroke-width="5"/>`;
        terrain += `<g fill="#134945">${[0.52, 0.85, 0.99, 0.79, 0.55].map((s, i) => tree(-19 - i * 13, 18, s)).join('')}</g>`;
        terrain += path('M-7 18L-4 4H4L7 18H3L0 10L-3 18Z', '#86452c') + path('M-9 4H9V8H-9Z', '#d58a45') + '</g>';
      }
    }
    terrain += path(mountain + 'Z', '#498762');
    terrain += path(`M${center} ${top}L${x1} ${floor}H${center + w * .35}L${center + w * .12} ${top + h} ${center - w * .12} ${top + h * .7}Z`, '#326b58');
    terrain += `<path d="${mountain}" fill="none" stroke="#b6d779" stroke-width="3"/>`;
    if (slope) {
      for (let level = 10; level <= h; level += 10) {
        const dx = (h - level) * w * scaleX / h;
        terrain += line(center - dx, yAt(level), center + dx, yAt(level), '#d8eece', 1, '4 4');
        terrain += `<circle cx="${center - dx}" cy="${yAt(level)}" r="4.5" fill="#173c35" stroke="white" stroke-width="1.5"/>`;
      }
      terrain += line(x0, floor, center, floor, 'white', 2);
      terrain += line(center, floor, center, top, 'white', 1.5, '4 4');
    }
    stop.hidden = !showRay || visible;
    if (showRay) {
      // First contact solves h - d*h/w = middle - d*(altB-altA)/360.
      const offset = visible ? 0 : gap / (h / w - (altB - altA) / 360);
      const hitX = center - offset * scaleX, hitY = yAt(middle - offset * (altB - altA) / 360);
      terrain += line(a, low, b, high, 'white', 5);
      terrain += line(a, low, visible ? b : hitX, visible ? high : hitY, '#006959', 2.8);
      if (!visible) {
        terrain += line(hitX, hitY, b, high, '#bf4023', 2.8, '6 4');
        position(stop, hitX, hitY);
      }
    }
    left.hidden = right.hidden = slope;
    left.textContent = '甲 ' + altA + ' 米';
    right.textContent = '乙 ' + altB + ' 米';
    position(left, a, low);
    position(right, b, high);
    const gripY = showRay ? Math.min(top - 34, yAt(middle) - 50) : top - 34;
    terrain += line(center, gripY, center, top, '#203e44', 1.4, '3 3');
    profile.innerHTML = terrain;
    position(peak, center, gripY);
    peak.textContent = waiting && !slope ? '山脊 ？' : h + ' 米';
    position(foot, x0, floor);
    foot.hidden = challenge;
    const description = slope ? '山坡剖面，左坡每升高 10 米标一个点。' : `甲高 ${altA} 米，乙高 ${altB} 米，山脊在正中。`;
    scene.setAttribute('aria-label', description + (waiting ? '请先预测。' : `山脊高 ${h} 米，单侧坡宽 ${w} 米。`));

    if (waiting) {
      result.textContent = '先选一个数值，看看剖面会怎样变化。';
      result.dataset.state = 'waiting';
    } else if (slope) {
      const diff = spacing - 12;
      const compare = challenge ? (diff === 0 ? '刚好符合条件。' : diff < 0 ? '这段坡更陡，试试更远的坡脚。' : '这段坡更缓，试试更近的坡脚。') : '相同高度差下，水平距离越短，坡越陡。';
      result.textContent = `每上升 10 米，水平前进约 ${+spacing.toFixed(1)} 米。${compare}`;
      result.dataset.state = challenge && diff !== 0 ? 'retry' : 'slope';
    } else {
      const status = visible ? `可以通视，视线高出山脊 ${-gap} 米。` : gap === 0 ? '视线刚好碰到山顶，本模型按遮挡处理。' : `不能直接通视，山脊高出视线 ${gap} 米。红叉是从甲看向乙的首个遮挡点。`;
      result.textContent = status + (challenge ? `两端高度相差 50 米，正中视线高 ${middle} 米。` : '只考虑地形。');
      result.dataset.state = visible ? 'clear' : 'blocked';
    }
  }
  modes.forEach(button => button.onclick = () => {
    const next = button.dataset.terrainMode === 'challenge';
    if (next !== challenge) { challenge = next; choice = null; render(); }
  });
  rise.oninput = run.oninput = render;
  // Both handles have native keyboard and screen-reader equivalents below the scene.
  function drag(handle, slider, vertical) {
    let start = null;
    handle.onpointerdown = e => {
      if (challenge || start || e.button !== 0) return;
      e.preventDefault();
      handle.setPointerCapture(e.pointerId);
      const box = scene.getBoundingClientRect();
      start = {id:e.pointerId, value:slider.valueAsNumber, x:e.clientX, y:e.clientY,
               factor:vertical ? 300 / box.height / scaleY : 640 / box.width / scaleX};
    };
    handle.onpointermove = e => {
      if (challenge || start?.id !== e.pointerId) return;
      const delta = vertical ? start.y - e.clientY : start.x - e.clientX;
      const value = Math.round(start.value + delta * start.factor);
      if (value !== slider.valueAsNumber) {
        slider.value = value;
        render();
      }
    };
    handle.onlostpointercapture = handle.onpointercancel = handle.onpointerup = e => {
      if (start?.id === e.pointerId) start = null;
    };
  }
  drag(peak, rise, true);
  drag(foot, run, false);
  render();
};
