// Enhance the existing factories. Their controls remain the single source of
// values, units, numerical feedback, and keyboard input for both subjects.
const compareLabs = (() => {
  const caption = (x,y,value,color='#214346',size=16) =>
    `<text x="${x}" y="${y}" fill="${color}" font-size="${size}" font-weight="600" text-anchor="middle">${value}</text>`;
  function change(field, value) {
    if (field.value === String(value)) return;
    field.value = value;
    field.dispatchEvent(new Event('input', {bubbles:true}));
  }

  function mixture(key) {
    const root = studyLabs.create(key);
    const graph = root.querySelector('svg');
    const masses = [...root.querySelectorAll('input')];
    const bottom = 157, travel = 110;
    root.classList.add('compare-lab', 'mixture-lab');
    root.querySelector('p').textContent =
      '上下拖动两个称量柱，看看溶质占比怎样变化。刻度表示质量，单位为克。假设溶质全部溶解，没有反应或损失。';
    graph.setAttribute('viewBox','0 0 360 262');

    function column(index, x, fill, ink) {
      const field = masses[index];
      const mass = field.valueAsNumber, high = Number(field.max);
      const y = bottom - travel * mass/high;
      let marks = '';
      for (let i=0; i<=4; i++) {
        const py = bottom - travel*i/4;
        marks += `<path d="M-26 ${py}h${i%2 ? 7 : 11}" stroke="${ink}" stroke-width="1.6"/>`;
        if (!(i%2)) marks += caption(index ? -46 : -41,py+5,high*i/4,ink,15);
      }
      return `<g transform="translate(${x} 0)">
        ${caption(-4,25,field.getAttribute('aria-label')+' '+mass+' g',ink)}
        <rect x="-27" y="39" width="54" height="119" rx="5" fill="#fff" stroke="${ink}" stroke-width="1.6"/>
        <rect x="-26" y="${y}" width="52" height="${bottom-y}" rx="2" fill="${fill}"/>
        <path d="M-9 ${y+2}V${bottom-1}" stroke="#fff" stroke-opacity=".26" stroke-width="6"/>
        ${marks}
        <path d="M-26 ${y}H32" stroke="${ink}" stroke-width="2.5"/>
        <g transform="translate(32 ${y})">
          <rect x="-12" y="-16" width="24" height="32" rx="9" fill="${ink}"/>
          <path d="M-5 -3L0 -8 5 -3M-5 3L0 8 5 3" stroke="white" stroke-width="2" fill="none"/>
        </g>
        <rect x="-32" y="28" width="82" height="148" fill="transparent" data-mass="${index}"/>
      </g>`;
    }
    function render() {
      const [solute,solvent] = masses.map(el => el.valueAsNumber);
      const total = solute + solvent, fraction = solute / total;
      const split = 25 + 310 * fraction;
      const sign = Number.isInteger(10000*solute/total) ? '' : '≈ ';
      const percent = sign + Number((100*fraction).toFixed(2)) + '%';
      // The vessel and balance illustrate a finished mixture. Its liquid
      // level is intentionally schematic; the mass ratio is plotted below.
      graph.innerHTML = column(0,58,'#fac476','#924505') +
        column(1,174,'#82d5e6','#165e80') +
        `<g transform="translate(290 0)">
          ${caption(0,25,'溶液 '+total+' g')}
          <ellipse cy="167" rx="53" ry="5" fill="#d6e5e1"/>
          <rect x="-48" y="131" width="96" height="35" fill="#285663" rx="8"/>
          <rect x="-39" y="138" width="78" height="21" rx="4" fill="#edfbf0"/>
          ${caption(0,154,total+' g','#184639',15)}
          <rect x="-51" y="124" width="102" height="10" rx="4" fill="#829da5"/>
          <path d="M-39 51H32L40 53 33 60V115Q33 124 25 124H-25Q-33 124-33 115V59Z"
            fill="#e5f5f5" stroke="#53868d" stroke-width="2"/>
          <path d="M-31 80Q-12 86 0 81T31 80V115Q31 122 25 122H-25Q-31 122-31 115Z" fill="#68c3b6"/>
          <path d="M-23 61V112" stroke="white" opacity=".55" stroke-width="6"/>
          <path d="M31 68H21M31 79H25M31 90H21M31 101H25M31 112H21" stroke="#376977" stroke-width="1.5"/>
        </g>
        ${caption(180,198,'溶质质量分数 '+percent, '#874417')}
        <rect x="25" y="208" width="${split-25}" height="22" fill="#fac476"/>
        <rect x="${split}" y="208" width="${335-split}" height="22" fill="#82d5e6"/>
        <path d="M${split} 204V234" stroke="#924505" stroke-width="2.5"/>
        ${[0,25,50,75,100].map(n => caption(25 + n*3.1,251,n+'%','#416369',14)).join('')}`;
    }
    let active = null;
    function drag(event) {
      if (active?.pointer !== event.pointerId) return;
      const local = new DOMPoint(event.clientX,event.clientY).matrixTransform(graph.getScreenCTM().inverse());
      const field = active.field;
      const step = Number(field.step);
      const value = Math.round((bottom-local.y)*Number(field.max)/travel/step)*step;
      change(field, Math.max(Number(field.min),Math.min(Number(field.max),value)));
    }
    graph.onpointerdown = event => {
      if (active || event.button !== 0 || !event.target.matches('[data-mass]')) return;
      active = {pointer:event.pointerId, field:masses[Number(event.target.dataset.mass)]};
      graph.setPointerCapture(event.pointerId);
      drag(event);
    };
    graph.onpointermove = drag;
    graph.onlostpointercapture = () => { active = null; };
    root.addEventListener('input', render);
    render();
    return root;
  }

  // A synthetic slide, not a specimen measurement. 130 drawing units
  // span 4.5 mm at 4x. Lens changes scale the same features about the
  // orange point, including partial cells at the rim of the field.
  function field(x, objective) {
    const scale = objective/4, diameter = 18/objective;
    const step = objective === 40 ? .1 : objective === 10 ? .5 : 1;
    const length = 130*step/diameter;
    let cells = '';
    const n = Math.ceil(65/(scale*14));
    for (let j=-n; j<=n; j++) {
      for (let i=-n; i<=n; i++) {
        const cx = i*22+(j%2)*11, cy = j*14;
        if (Math.hypot(cx,cy)*scale > 65+14*scale) continue;
        const tint = ['#e6f4c8','#c6e9ba','#d2edb0'][Math.abs(i-j)%3];
        cells += `<g transform="translate(${cx} ${cy})">
          <rect x="-11" y="-7" width="22" height="14" rx="2" fill="${tint}" stroke="#42876e" stroke-width=".6"/>
          <ellipse cx="4" cy="-1.3" rx="2.3" ry="1.8" fill="#559884" opacity=".84"/>
          <path d="M-8 -3H-3M-6 4H1" fill="none" stroke="#fff" stroke-linecap="round" stroke-width="1" opacity=".65"/>
        </g>`;
      }
    }
    return `<g transform="translate(${x} 0)">
      ${caption(0,24,(x===90 ? '参照 ' : '当前 ') + objective*10 + ' 倍')}
      <circle cy="107" r="74" fill="#21485a"/><circle cy="107" r="68" fill="#82b9b7"/>
      <g clip-path="circle(65px at 50% 50%)">
        <g transform="translate(0 107) scale(${scale})">
          ${cells}
          <circle r="1.65" fill="#f28d26" stroke="#8b3912" stroke-width=".36"/>
        </g>
      </g>
      <path d="M${-length/2} 195h${length}m0 -5v10m${-length} -10v10" stroke="#155c56" stroke-width="2.7"/>
      ${caption(0,218,'标尺 '+step+' mm','#0b655b',15)}
      ${caption(0,242,'直径 '+diameter+' mm','#31515a',16)}
    </g>`;
  }
  function microscope(key) {
    const root = studyLabs.create(key);
    const graph = root.querySelector('svg');
    const selector = root.querySelector('select');
    root.classList.add('compare-lab', 'microscope-lab');
    root.querySelector('h3').textContent = '换物镜，观察同一张模拟装片';
    root.querySelector('p').textContent =
      '点一下物镜，比较同一个橙点和周围的格子。目镜固定为 10 倍，视场数为 18 毫米。真实视野还受光学系统限制。';
    graph.setAttribute('viewBox','0 0 360 256');
    const lenses = document.createElement('div');
    lenses.className = 'scope-lenses';
    lenses.setAttribute('role', 'group');
    lenses.setAttribute('aria-label','切换右侧物镜');
    for (const option of selector.options) {
      const lens = document.createElement('button');
      lens.type = 'button';
      lens.dataset.objective = option.value;
      lens.innerHTML = '<span aria-hidden="true"></span>' + option.value + '× 物镜';
      lens.onclick = () => change(selector,option.value);
      lenses.append(lens);
    }
    graph.before(lenses);
    const reference = field(90,4);
    function render() {
      graph.innerHTML = reference + field(270,Number(selector.value));
      for (const lens of lenses.children) lens.setAttribute('aria-pressed', lens.dataset.objective===selector.value);
    }
    root.addEventListener('input',render);
    render();
    return root;
  }
  return {
    ...Object.fromEntries(['化学/溶质质量分数','化学/成分的质量分数','科学/溶质质量分数','科学/成分的质量分数']
      .map(key => [key, () => mixture(key)])),
    ...Object.fromEntries(['生物/显微镜的放大倍数与视野','科学/显微镜的倍率与视野']
      .map(key => [key, () => microscope(key)]))
  };
})();
