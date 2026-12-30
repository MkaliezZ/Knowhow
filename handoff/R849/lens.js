// Thin converging lens in air. Both distances use f as their unit. In the
// SVG, +x is to the right and +y points down. The object tip is above the axis.
function lensDemo() {
  const box = document.createElement('div');
  box.className = 'lens-demo lens-bench';
  box.innerHTML = `
    <div class="lens-title"><strong>凸透镜成像</strong><span>左右拖动蜡烛，观察像的变化</span></div>
    <svg role="img" aria-label="凸透镜成像光路图" focusable="false"></svg>
    <div class="lens-keys">
      <span>平行主光轴入射</span><span>经过光心</span>
      <button type="button" aria-pressed="true" hidden>反向延长线</button>
    </div>
    <label>物距<input type="range" min="0.5" max="4" step="0.1" value="3"><b></b></label>
    <div class="lens-presets" role="group" aria-label="物距示例">
      <button type="button" data-u="0.7">0.7 f</button>
      <button type="button" data-u="1">1 f</button>
      <button type="button" data-u="1.5">1.5 f</button>
      <button type="button" data-u="2">2 f</button>
      <button type="button" data-u="3">3 f</button>
    </div>
    <output aria-live="polite"></output>
    <small>F 为焦点，f 为焦距。光路图自动缩放，物和像的高度按同一比例绘制。</small>`;
  const slider = box.querySelector('input');
  const svg = box.querySelector('svg');
  const output = box.querySelector('output');
  const extension = box.querySelector('.lens-keys button');
  const presets = box.querySelectorAll('.lens-presets button');
  let width = 550;
  let drag = null;
  let focalPixels, objectHeight;
  const format = n => Number(n.toFixed(2));
  const path = (d, color, extra='') => `<path d="${d}" fill="${color}" ${extra}/>`;
  const label = (x,y,value,fill) =>
    `<text x="${x}" y="${y}" text-anchor="middle" fill="${fill}" font-weight="600" font-size="13">${value}</text>`;

  // The tip of the flame is the point traced by both principal rays.
  function candle(x, scale, virtual, aspect) {
    return `<g transform="translate(${x} 0) scale(${scale * aspect} ${scale})" opacity="${virtual ? .64 : 1}">
      <rect x="-11" y="-60" width="22" height="57" rx="3" fill="#00796d"/>
      <path d="M-10 -58H-3V-3H-10ZM-10 -54Q-2 -59 4 -54T11 -55V-60H-10Z" fill="#48b9a0"/>
      <path d="M0 -59V-69" stroke="#573a20" stroke-width="3"/>
      <path d="M0 -100Q-18 -80 -7 -68Q0 -61 7 -68Q14 -78 0 -100Z" fill="#f48a27"/>
      <path d="M1 -86Q-9 -70 0 -68Q8 -68 1 -86Z" fill="#ffea89"/>
      <rect x="-16" y="-5" width="32" height="5" rx="2.5" fill="#184553"/>
    </g>`;
  }
  function draw() {
    const u = slider.valueAsNumber;
    const v = u === 1 ? null : u/(u-1);
    const magnification = u === 1 ? null : -1/(u-1);
    const virtual = u < 1;
    const extended = extension.getAttribute('aria-pressed') === 'true';
    const W = width/2, H = Math.min(150, Math.round(91 + width*.1));
    // Freeze the map between pixels and physical distances under the
    // pointer. Refit on release, including the long-distance images near F.
    const f = drag ? drag.f : (W-24)/Math.max(4, Math.abs(v));
    const h = drag ? drag.h : Math.min(56, (H-35)/Math.max(1, Math.abs(magnification)));
    const x = -u*f;
    const ix = v*f, iy = -h*magnification;
    const beyond = Math.abs(ix) > W-20 || Math.abs(iy) > H-28;
    focalPixels = f;
    objectHeight = h;
    svg.setAttribute('viewBox', [-W, -H, 2*W, 2*H].join(' '));
    const directions = ['#007865','#b95419'];
    const axis = '#405d68';
    const lensWidth = Math.min(23, .42*f);
    let scene = path(`M${-W} 0H${W}`, 'none', 'stroke="#839fa6" stroke-width="1.4"');
    // Lens geometry is illustrative. Both paths refract in the central plane.
    const lensHalfHeight = H-19;
    scene += path(`M0 ${-lensHalfHeight}Q${lensWidth} 0 0 ${lensHalfHeight}Q${-lensWidth} 0 0 ${-lensHalfHeight}Z`,
      '#a1dce9', 'stroke="#4b95ad" stroke-width="1.4"');
    scene += path(`M0 ${-lensHalfHeight}Q${-lensWidth} 0 0 ${lensHalfHeight}Z`, '#daf3f9');
    // Stop both traces at the projected image. Dashed traces in the virtual
    // case extend outgoing rays backwards, with no actual ray there.
    function ray(startY, slope, color) {
      const end = Math.min(W-5, (H-5-startY)/slope, v > 0 ? ix : W);
      const endY = startY + end*slope;
      const stroke = `stroke="${color}" stroke-width="2" stroke-linejoin="round"`;
      let s = path(`M${x} ${-h}L0 ${startY}L${end} ${endY}`, 'none', stroke);
      if (virtual && extended) {
        s += path(`M0 ${startY}L${ix} ${iy}`, 'none', stroke + ' stroke-dasharray="4 4" opacity=".72"');
      }
      if (-x > 44) {
        const angle = Math.atan2(startY+h, -x) * 180 / Math.PI;
        s += path('M-4 -4L5 0L-4 4Z', color, `transform="translate(${x*.52} ${startY*.48-h*.52}) rotate(${angle})"`);
      }
      if (end > 25) {
        const t = end * .6;
        s += path('M-4 -4L5 0L-4 4Z', color,
          `transform="translate(${t} ${startY+t*slope}) rotate(${Math.atan(slope)*180/Math.PI})"`);
      }
      return s;
    }
    scene += ray(-h,h/f,directions[0]) + ray(0,h/(u*f),directions[1]);
    // Narrow the candle and its image together if they share the left side
    // on a small screen. The height ratio and the ray geometry are unchanged.
    const aspect = virtual ? Math.min(1, Math.abs(ix-x)/(.18*h*(1+magnification))) : 1;
    if (v !== null && !beyond && (!virtual || extended)) {
      scene += candle(ix,-iy/100,virtual,aspect);
      scene += label(ix,virtual ? iy-12 : iy+22,virtual ? '虚像' : '实像', '#814017');
    }
    scene += candle(x,h/100,false,aspect);
    for (const n of [-2,-1,1,2]) {
      if (Math.abs(n) === 2 && f < 23) continue;
      scene += `<circle cx="${n*f}" cy="0" r="2.8" fill="${axis}"/>`;
      scene += label(n*f,n<0 ? 18 : -10,Math.abs(n)===1 ? 'F' : '2F',axis);
    }
    // The handle is aligned with the real candle, even when a magnified
    // virtual image is on the same side of the lens.
    scene += path(`M${x} 25V${H-39}`, 'none', 'stroke="#469e8d" stroke-dasharray="3 3"');
    scene += `<g transform="translate(${x} ${H-28})">
      <rect x="-22" y="-13" width="44" height="26" rx="9" fill="#066d60"/>
      <path d="M-12 -4L-16 0L-12 4M12 -4L16 0L12 4" fill="none" stroke="white" stroke-width="1.7"/>
      ${label(0,5,'物','#fff')}
    </g>`;
    scene += `<rect class="lens-handle" x="${x-22}" y="${-Math.max(h+8,28)}" width="44"
      height="${H+Math.max(h+8,28)}" fill="transparent"/>`;
    svg.innerHTML = scene;
    extension.hidden = !virtual;
    box.querySelector('b').textContent = u.toFixed(1)+' f';
    slider.setAttribute('aria-valuetext', u.toFixed(1)+' 倍焦距');
    for (const b of presets) b.setAttribute('aria-pressed', Number(b.dataset.u)===u);
    const kind = virtual ? '正立、放大的虚像' :
      u === 2 ? '倒立、等大的实像' : u > 2 ? '倒立、缩小的实像' : '倒立、放大的实像';
    output.textContent = u === 1 ? '物体在焦点上，同一点射出的光经透镜后相互平行，有限距离内无法接到清晰的像。' :
      `${kind}。像在透镜${virtual ? '左' : '右'}侧，距透镜约 ${format(Math.abs(v))} 倍焦距，像高约为物高的 ${format(Math.abs(magnification))} 倍。` +
      (beyond ? '像超出画面，松手后查看全图。' :
        virtual ? (extended ? '虚像在两条虚线的交点处，光屏接不到。' : '打开反向延长线，找找虚像在哪里。') :
        '光屏放在成像处可以接到清晰的像。');
  }
  slider.oninput = draw;
  extension.onclick = () => {
    extension.setAttribute('aria-pressed', extension.getAttribute('aria-pressed') !== 'true');
    draw();
  };
  for (const b of presets) b.onclick = () => { slider.value = b.dataset.u; draw(); };
  svg.onpointerdown = e => {
    if (drag || e.button !== 0 || !e.target.matches('.lens-handle')) return;
    svg.setPointerCapture(e.pointerId);
    drag = {id:e.pointerId, x:e.clientX, u:slider.valueAsNumber, f:focalPixels, h:objectHeight};
  };
  svg.onpointermove = e => {
    if (e.pointerId !== drag?.id) return;
    const u = drag.u - (e.clientX-drag.x)/drag.f;
    slider.value = String(Math.round(u*10)/10);
    draw();
  };
  svg.onlostpointercapture = () => { drag = null; draw(); };
  // The host builds each lesson detached. Measure when it first receives
  // a width, and again when the device rotates or the side panel moves.
  const observer = new ResizeObserver(entries => {
    const w = entries[0].contentRect.width;
    if (w > 0 && w !== width) { width = w; draw(); }
  });
  observer.observe(svg);
  draw();
  return box;
}
