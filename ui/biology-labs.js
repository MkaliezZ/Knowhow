// Local teaching models. The only variable values in the SVGs are calculated numbers.
(() => {
  const green = '#097668', amber = '#b66022', ink = '#234b4b';
  const caption = (x, y, text, color = ink) =>
    `<text x="${x}" y="${y}" text-anchor="middle" fill="${color}" font-size="16" font-weight="600">${text}</text>`;
  const number = n => Number(n.toFixed(2));

  function model(title, note, controls, draw) {
    const section = document.createElement('section');
    section.className = 'lab-widget';
    section.innerHTML = `<h3>${title}</h3><p>${note}</p>
      <svg viewBox="0 0 360 158" width="100%" role="img" aria-label="${title}"></svg>
      ${controls}<output aria-live="polite"></output>`;
    const svg = section.querySelector('svg');
    const out = section.querySelector('output');
    const inputs = [...section.querySelectorAll('input,select')];
    const update = () => {
      const [image, result] = draw(...inputs.map(control => Number(control.value)));
      svg.innerHTML = image;
      svg.setAttribute('aria-label', title + '。' + result);
      out.textContent = result;
      for (const input of inputs) {
        if (input.type !== 'range') continue;
        const value = input.value + (input.dataset.unit || '');
        input.nextElementSibling.textContent = value;
        input.setAttribute('aria-valuetext', value);
      }
    };
    section.addEventListener('input', update);
    update();
    return section;
  }

  function range(name, min, max, step, value, unit) {
    return `<label><span>${name}</span><input type="range" aria-label="${name}" min="${min}" max="${max}"
      step="${step}" value="${value}" data-unit="${unit}"><b aria-hidden="true"></b></label>`;
  }

  studyLabs.register(['生物/显微镜的放大倍数与视野', '科学/显微镜的倍率与视野'], () =>
    model('换个倍率看同一张点阵', '固定 10 倍目镜，视场数为 18 毫米。左图作参照，右图对准同一个橙点。真实视野还受光学系统限制。',
      '<label><span>物镜倍率</span><select><option value="4">4 倍</option><option value="10" selected>10 倍</option><option value="40">40 倍</option></select></label>',
      objective => {
        const field = (cx, scale) => {
          let dots = '';
          // The dot lattice and central marker grow by the same linear factor.
          const spacing = 13 * scale;
          for (let i = -4; i <= 4; i++) {
            for (let j = -4; j <= 4; j++) {
              if (Math.hypot(i, j) * spacing + 3 * scale > 55) continue;
              dots += `<circle cx="${cx + i * spacing}" cy="${65 + j * spacing}" r="${3 * scale}"
                fill="${i || j ? '#529890' : amber}"/>`;
            }
          }
          return `<circle cx="${cx}" cy="65" r="56" fill="#eff8f5" stroke="${green}" stroke-width="2"/>${dots}`;
        };
        const magnification = 10 * objective;
        const diameter = number(18 / objective);
        return [field(89, 1) + field(271, objective / 4) +
          caption(89, 148, '40 倍 · 4.5 mm') + caption(271, 148, `${magnification} 倍 · ${diameter} mm`),
          `总放大倍数为 10 × ${objective} ＝ ${magnification} 倍，视野直径约 ${diameter} 毫米。` +
          (objective === 4 ? '两边看到的范围相同。' : '橙点的像变大了，能看到的范围变小了。')];
      }));

  studyLabs.register(['生物/光合作用与呼吸', '科学/光合作用与呼吸'], () =>
    model('叶片在吸收还是释放二氧化碳', '比较同一时段的二氧化碳量。假设呼吸恒定，光合作用随光照增强，达到上限后保持不变。图中份数为模型值。',
      range('光照强度', 0, 10, 1, 5, ' 格'), light => {
        const intake = Math.min(light, 8);
        const release = 3;
        const net = intake - release;
        const arrow = (a, b, y, color) => a === b ? '' :
          `<path d="M${a} ${y}H${b}" stroke="${color}" stroke-width="5"/>
           <path d="M${b} ${y} l${Math.sign(a - b) * 11} -8 v16 Z" fill="${color}"/>`;
        const graph = `<circle cx="50" cy="26" r="17" fill="${light ? '#ffc75a' : '#c8d5d3'}" opacity="${0.4 + 0.06 * light}"/>
          <path d="M25 127 Q-1 56 98 52 Q112 131 25 127Z" fill="#7cc8a3" stroke="${green}" stroke-width="2"/>
          <path d="M15 138 L90 61 M36 116 L38 84 M56 96 L84 94" fill="none" stroke="${green}" stroke-width="3" stroke-linecap="round"/>
          <path d="M118 58 H342 M118 116 H342" stroke="#d3e6df" stroke-dasharray="4 5"/>
          ${caption(228, 36, `光合吸收 ${intake} 份`, green)}${arrow(118 + intake * 28, 118, 58, green)}
          ${caption(228, 96, `呼吸释放 ${release} 份`, amber)}${arrow(118, 118 + release * 28, 116, amber)}`;
        const result = net === 0 ? '净交换量为零，光合作用和呼吸作用都在进行。' :
          `叶片净${net > 0 ? '吸收' : '释放'} ${Math.abs(net)} 份二氧化碳。` +
          (light === 0 ? '没有光照时，呼吸仍在继续。' : '');
        return [graph, `吸收 ${intake} 份，释放 ${release} 份。${result}`];
      }));

  studyLabs.register(['生物/营养级间的能量传递效率', '生物/食物链与食物网', '科学/食物链与食物网'], () =>
    model('两次传递，还剩多少能量', '只看一条简化食物链，起点为草固定的 10000 千焦。圆面积代表同一时段各级的同化量，滑块取值只用于算例。',
      range('草到蝗虫', 10, 20, 1, 15, '%') + range('蝗虫到蛙', 10, 20, 1, 10, '%'),
      (a, b) => {
        const levels = [10000, 100 * a, a * b];
        const graph = [58, 180, 302].map((x, i) =>
          `<circle cx="${x}" cy="70" r="${42 * Math.sqrt(levels[i] / levels[0])}" fill="${[green, '#71b599', '#db8843'][i]}"/>` +
          caption(x, 20, ['草', '蝗虫', '蛙'][i]) + caption(x, 141, `${levels[i]} kJ`)).join('') +
          `<path d="M107 70h43l-8 -7m8 7 -8 7 M211 70h59l-8 -7m8 7 -8 7" fill="none" stroke="${ink}" stroke-width="2.5"/>` +
          caption(129, 54, a + '%') + caption(241, 54, b + '%');
        return [graph, `蝗虫同化 ${levels[1]} 千焦，蛙同化 ${levels[2]} 千焦。总传递比例为 ${a}% × ${b}% ＝ ${number(a * b / 100)}%。`];
      }));

  studyLabs.register(['科学/太阳的视运动与影子', '科学/直线传播与影子'], () =>
    model('太阳升高，影子怎么变', '假设阳光平行照射，1 米高的直杆竖直立在水平地面上。太阳高度角从水平面量起，图中忽略杆的粗细。',
      range('太阳高度角', 15, 90, 5, 45, '°'), angle => {
        const t = angle * Math.PI / 180;
        const length = angle === 90 ? 0 : 1 / Math.tan(t);
        const tip = 96 + length * 60;
        const sunX = 96 - 60 * Math.cos(t), sunY = 80 - 60 * Math.sin(t);
        const graph = `<rect x="7" y="137" width="346" height="15" rx="7" fill="#d9eee6"/>
          <path d="M${sunX} ${sunY} L96 80 L${tip} 140" fill="none" stroke="#d98a24" stroke-width="2.5"/>
          <circle cx="${sunX}" cy="${sunY}" r="14" fill="#ffcb62" stroke="#e2a443" stroke-width="1.5"/>
          <path d="M96 140V80" stroke="${green}" stroke-width="6" stroke-linecap="round"/>
          <path d="M96 140H${tip}" stroke="#314e5e" stroke-width="7"/>
          ${caption(56, 118, '1 米', green)}${caption(253, 35, `影长 ${number(length)} 米`)}`;
        return [graph, angle === 90 ? '阳光竖直照射时，影子落在杆脚，影长为零。' :
          `高度角 ${angle}°，影长约 ${number(length)} 米，${angle === 45 ? '与杆高相等' : angle < 45 ? '比杆高长' : '比杆高短'}。影子伸向背光一侧。`];
      }));
})();
