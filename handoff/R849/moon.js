// The observations below are estimates at 20:00 China Standard Time, not a
// forecast of whether a student can see the Moon at a particular location.
const moonLab = (root, result, id) => {
  const prompts = {
    'science.moon-shapes-and-lunar-dates': '选一天记下来，再换一天比一比。哪天的月亮更圆？',
    'science.moon-visible-shape-by-date': '把月亮的样子和自己的观察记录比一比。哪天像一把弯弓？',
    'science.lunar-calendar-and-phase-cycle': '找出腊月十五和正月初一。农历换月时，月亮看起来是什么形状？',
    'science.month-phase-log-sequence': '按日期查看月亮的亮面。什么时候由大变小，又从哪天起变大？',
    'science.moon-phase-viewing-geometry': '沿轨道拖动月球。太阳照亮的一半，地球上的人能看到多少？',
    'geography.r848.004': '沿轨道拖动月球，找出地球上能看到接近整个月面被照亮的位置。'
  };
  let comparing = !['science.moon-phase-viewing-geometry', 'geography.r848.004'].includes(id);
  let saved = 1;
  const names = '初二 初三 初四 初五 初六 初七 初八 初九 初十 十一 十二 十三 十四 十五 十六 十七 十八 十九 二十 廿一 廿二 廿三 廿四 廿五 廿六 廿七 廿八 廿九'.split(' ');
  const days = Array.from({length:31}, (_, i) => {
    const date = i + 1;
    const lunar = i < 28 ? '腊月' + names[i] : '正月' + ['初一','初二','初三'][i-28];
    const {fraction, phase} = SunCalc.getMoonIllumination(new Date(Date.UTC(2025, 0, date, 12)));
    const waxing = phase < .5;
    const name = fraction <= .01 ? '新月' : fraction >= .99 ? '满月' :
      fraction < .45 ? (waxing ? '蛾眉月' : '残月') :
      fraction > .55 ? (waxing ? '盈凸月' : '亏凸月') : (waxing ? '上弦月' : '下弦月');
    // Unwrap the last two days so that dragging past the new moon advances
    // into Jan 30 rather than jumping back to the first day of January.
    return {date, lunar, fraction, name, waxing, turn:phase + (date >= 30 ? 1 : 0)};
  });
  const element = (tag, css, text='') => {
    const el = document.createElement(tag);
    el.className = css;
    el.textContent = text;
    return el;
  };
  const button = (label, click) => {
    const el = element('button', '', label);
    el.type = 'button';
    el.onclick = click;
    return el;
  };
  const percent = day => +(100 * day.fraction).toFixed(1) + '%';
  const label = day => '1 月 ' + day.date + ' 日 · ' + day.lunar;
  // The projected terminator is an ellipse. The two arcs must run on
  // opposite sides for a gibbous moon and on the same side for a crescent.
  function disc(day, detail=true) {
    const sweep = day.waxing ? 1 : 0;
    const terminator = Math.abs(1 - 2 * day.fraction) * 48;
    const shape = 'M0 -48 A48 48 0 0 ' + sweep + ' 0 48 A' + terminator + ' 48 0 0 ' +
      (day.fraction > .5 ? sweep : 1-sweep) + ' 0 -48Z';
    return `<svg viewBox="-50 -50 100 100" aria-hidden="true" focusable="false">
      <circle r="48" fill="#395472" stroke="#7997af" stroke-width=".7"/>
      <path d="${shape}" fill="#ffedb7"/>
      ${detail ? `<g fill="#715444" opacity=".18">
        <path d="M-38 -15Q-39 -23 -30 -24Q-25 -24 -23 -21Q-18 -17 -22 -10Q-20 -6 -28 -2Q-36 2 -39 -4Z
                 M-21 -30Q-17 -39 -6 -36Q6 -35 3 -22Q-2 -14 -14 -15Q-24 -22 -21 -30Z
                 M7 -18Q12 -30 22 -22Q30 -17 26 -10Q34 -10 34 -3Q24 5 18 -2Q16 -8 11 -8Q5 -9 7 -18Z"/>
        <circle cx="-8" cy="21" r="5"/><circle cx="-21" cy="8" r="4"/>
        <circle cx="28" cy="18" r="7"/><circle cx="17" cy="33" r="3"/><circle cx="32" cy="-19" r="3"/>
      </g>` : ''}
    </svg>`;
  }
  const panel = element('div', 'moon-panel');
  const modes = element('div', 'moon-modes');
  modes.setAttribute('role', 'group');
  modes.setAttribute('aria-label', '月相观察方式');
  const compare = button('两天对照', () => { comparing = true; render(); });
  const orbitMode = button('太空与地面', () => { comparing = false; render(); });
  modes.append(compare, orbitMode);
  const sky = element('div', 'moon-sky');
  const orbit = element('div', 'moon-orbit');
  // North ecliptic pole above the scene. The Sun is to the right, so
  // positive phase is counterclockwise, while screen y runs downwards.
  orbit.innerHTML = `<strong>从太空俯看</strong>
    <svg viewBox="0 0 240 194" role="img" focusable="false">
      <g stroke="#ffda80" stroke-width="1.5" fill="none" opacity=".9">
        <path d="M240 53H194l5 -4m-5 4 5 4 M240 97H207l5 -4m-5 4 5 4 M240 141H194l5 -4m-5 4 5 4"/>
      </g>
      <circle cx="110" cy="97" r="73" fill="#87cad8" fill-opacity=".05" stroke="#83c5cd" stroke-dasharray="3 4"/>
      <path d="M70 30l-8 12 14 -2M150 164l8 -12 -14 2" fill="none" stroke="#97dce0" stroke-width="2.2"/>
      <path class="moon-sight" stroke="#d9f7f7" stroke-dasharray="3 3" fill="none"/>
      <g transform="translate(110 97)">
        <circle r="26" fill="#66d5ff" opacity=".12"/>
        <circle r="22" fill="#499ddd" stroke="#a4e2ff"/>
        <path d="M-16 -14Q-6 -24 5 -21L8 -16 17 -14 13 -9 10 -8 6 -1 1 -2 -4 -6 -11 -4 -17 -9Z
          M-6 -1L2 1 7 7 2 14 0 19 -6 17 -8 8 -15 4 -13 -1Z
          M12 6L18 3 20 8 16 12 11 10Z" fill="#8ed7a5"/>
        <path d="M0 -22A22 22 0 0 0 0 22Z" fill="#122846" opacity=".65"/>
      </g>
      <g class="moon-satellite">
        <circle r="21" fill="#ffda80" fill-opacity=".09" stroke="#ffda80" stroke-width="1.4"/>
        <circle r="13" fill="#415a78" stroke="#ffedb7"/>
        <path d="M0 -13A13 13 0 0 1 0 13Z" fill="#ffedb7"/>
      </g>
    </svg>
    <span>← 太阳光从右侧照来</span>`;
  const ring = orbit.querySelector('svg');
  const satellite = orbit.querySelector('.moon-satellite');
  const sight = orbit.querySelector('.moon-sight');
  const earlier = element('div', 'moon-look');
  const current = element('div', 'moon-look');
  sky.append(earlier, orbit, current);
  const row = element('div', 'topic-input moon-day');
  const caption = element('span', '');
  const slider = element('input', '');
  slider.type = 'range';
  slider.min = '1';
  slider.max = '31';
  slider.value = '7';
  slider.setAttribute('aria-label', '2025 年 1 月的日期');
  slider.oninput = render;
  row.append(caption, slider);
  const quick = element('div', 'moon-dates');
  quick.setAttribute('role', 'group');
  quick.setAttribute('aria-label', '跳到观察日期');
  for (const n of [1, 7, 14, 21, 29]) {
    const jump = button('', () => { slider.value = n; render(); });
    jump.dataset.day = n;
    jump.innerHTML = disc(days[n-1], false) + '<span>' + n + ' 日</span>';
    jump.setAttribute('aria-label', label(days[n-1]));
    quick.append(jump);
  }
  const record = button('记下这一天', () => { saved = slider.valueAsNumber; render(); });
  record.className = 'moon-record';
  const controls = element('div', 'moon-tools');
  controls.append(modes, record);
  const prompt = element('p', 'moon-prompt', prompts[id]);
  const scale = element('small', 'moon-limit');
  panel.append(prompt, controls, sky, row, quick, scale);
  root.append(panel);

  function showDisc(box, title, day) {
    box.innerHTML = `<strong>${title}</strong>${disc(day)}<b>${day.date} 日 · ${day.lunar}</b>
      <span>${day.name} · ${percent(day)}</span>`;
  }
  function render() {
    const day = days[slider.valueAsNumber-1];
    const past = days[saved-1];
    compare.setAttribute('aria-pressed', comparing);
    orbitMode.setAttribute('aria-pressed', !comparing);
    earlier.hidden = record.hidden = !comparing;
    orbit.hidden = comparing;
    sky.classList.toggle('moon-split', !comparing);
    showDisc(current, comparing ? '当前日期' : '从地球看', day);
    let feedback;
    if (comparing) {
      showDisc(earlier, '已记录', past);
      feedback = day.date === saved ? '已记下这一天。换个日期，比较亮面的大小。' :
        `与 1 月 ${saved} 日相比，这天看到的亮面更${day.fraction > past.fraction ? '大' : '小'}。`;
    } else {
      const angle = day.turn * 2 * Math.PI;
      const x = 110 + 73 * Math.cos(angle), y = 97 - 73 * Math.sin(angle);
      satellite.setAttribute('transform', 'translate(' + x + ' ' + y + ')');
      sight.setAttribute('d', 'M110 97L' + x + ' ' + y);
      ring.setAttribute('aria-label', '月球在地球' + (y<97?'上':'下') + '方偏' +
        (x<110?'左':'右') + '，右半球受光。可用下方日期滑块改变位置。');
      feedback = '通常，太阳照亮月球的约一半。月球绕着地球转，我们看到的亮面大小也随之改变。';
    }
    caption.textContent = '2025 年 ' + label(day);
    slider.setAttribute('aria-valuetext', label(day));
    for (const choice of quick.children) choice.setAttribute('aria-pressed', choice.dataset.day === slider.value);
    scale.textContent = '北京时间 20 时估算，百分数表示所见月面亮部占比。' +
      (comparing ? '' : '轨道按月相示意，大小与距离未按比例。') +
      '月面按北向朝上示意，不模拟月食和当地可见时段。';
    result.textContent = `农历${day.lunar}，外观接近${day.name}，亮部约占 ${percent(day)}。${feedback}`;
  }

  // Select the nearest daily sample by angle. Track cumulative motion
  // across 0°, since January covers slightly more than one cycle.
  let drag = null;
  function angleAt(event) {
    const p = new DOMPoint(event.clientX, event.clientY).matrixTransform(ring.getScreenCTM().inverse());
    if (Math.hypot(p.x-110, p.y-97) < 29) return null;
    return Math.atan2(97-p.y, p.x-110) / (2*Math.PI);
  }
  const shortest = diff => diff - Math.round(diff);
  function track(event) {
    if (drag?.pointer !== event.pointerId) return;
    const angle = angleAt(event);
    if (angle === null) return;
    drag.turn = Math.max(days[0].turn, Math.min(days[30].turn, drag.turn + shortest(angle-drag.angle)));
    drag.angle = angle;
    const closest = days.reduce((a,b) => Math.abs(a.turn-drag.turn) <= Math.abs(b.turn-drag.turn) ? a : b);
    if (closest.date !== slider.valueAsNumber) { slider.value = closest.date; render(); }
  }
  ring.onpointerdown = event => {
    if (drag || event.button !== 0) return;
    const angle = angleAt(event);
    if (angle === null) return;
    ring.setPointerCapture(event.pointerId);
    let turn = days[slider.valueAsNumber-1].turn;
    if (Math.abs(shortest(angle-turn)) > .045) {
      // A tap away from the handle selects any part of the ring. Only a
      // continuous drag should stop at the boundaries of the calendar.
      const distance = day => Math.abs(shortest(day.turn-angle));
      const closest = days.reduce((a,b) => distance(a) <= distance(b) ? a : b);
      turn = closest.turn;
      slider.value = closest.date;
      render();
    }
    drag = {pointer:event.pointerId, angle, turn};
  };
  ring.onpointermove = track;
  ring.onlostpointercapture = () => { drag = null; };
  render();
};
