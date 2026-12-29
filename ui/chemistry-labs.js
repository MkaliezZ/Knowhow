// Numerical teaching models. No external content or measurements are loaded.
(() => {
  const ink = '#234b4b', green = '#087668', blue = '#287491', orange = '#ae551e';
  const fmt = n => Number(n.toFixed(4));
  const signed = n => n > 0 ? '+' + n : n < 0 ? '−' + -n : '0';
  const text = (x, y, label, fill = ink, size = 16) =>
    `<text x="${x}" y="${y}" font-size="${size}" font-weight="600" fill="${fill}" text-anchor="middle">${label}</text>`;
  const bar = (x, y, width, height, fill) =>
    `<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="3" fill="${fill}"/>`;
  const range = (name, min, max, step, value, unit = '') =>
    `<label><span>${name}</span><input type="range" aria-label="${name}" min="${min}" max="${max}" step="${step}"
      value="${value}" data-unit="${unit}"><b aria-hidden="true"></b></label>`;
  function register(keys, title, note, controls, draw) {
    studyLabs.register(keys, () => {
      const box = document.createElement('section');
      box.className = 'lab-widget';
      box.innerHTML = `<h3>${title}</h3><p>${note}</p>
        <svg viewBox="0 0 360 154" width="100%" role="img" aria-label="${title}"></svg>
        ${controls}<output aria-live="polite"></output>`;
      const fields = [...box.querySelectorAll('input,select')];
      const image = box.querySelector('svg');
      const out = box.querySelector('output');
      const refresh = () => {
        // Only numeric controls and the fixed local labels below supply SVG values.
        const [graph, result] = draw(...fields.map(field => Number(field.value)));
        image.innerHTML = graph;
        image.setAttribute('aria-label', title + '。' + result);
        out.textContent = result;
        fields.forEach(field => {
          if (field.type !== 'range') return;
          const label = field.value + field.dataset.unit;
          field.nextElementSibling.textContent = label;
          field.setAttribute('aria-valuetext', label);
        });
      };
      box.addEventListener('input', refresh);
      refresh();
      return box;
    });
  }

  register(['化学/溶质质量分数', '化学/成分的质量分数', '科学/溶质质量分数', '科学/成分的质量分数'],
    '溶质占整份溶液的多少', '假设溶质全部溶解，没有反应或损失。上图按质量分段，下图把整份溶液看作 100%。',
    range('溶质', 5, 30, 5, 20, ' g') + range('溶剂', 50, 200, 10, 80, ' g'),
    (solute, solvent) => {
      const total = solute + solvent;
      const fraction = solute / total;
      const percent = Number((100 * fraction).toFixed(2));
      const graph = text(87, 23, `溶质 ${solute} g`, green) + text(271, 23, `溶剂 ${solvent} g`, blue) +
        bar(19, 37, 322, 24, '#e5eeed') + bar(19, 37, 1.4 * solute, 24, green) +
        bar(19 + 1.4 * solute, 37, 1.4 * solvent, 24, blue) +
        text(180, 94, `溶液共 ${total} g`) +
        bar(19, 109, 322 * fraction, 24, green) + bar(19 + 322 * fraction, 109, 322 * (1 - fraction), 24, blue);
      const sign = Number.isInteger(10000 * solute / total) ? '＝' : '≈';
      return [graph, `溶质质量分数为 ${solute} ÷ ${total} × 100% ${sign} ${percent}%。溶质质量不变时，溶剂越多，溶质占比越小。`];
    });

  const particles = [
    ['钠原子', 11, 11], ['钠离子', 11, 10], ['镁原子', 12, 12],
    ['镁离子', 12, 10], ['氧原子', 8, 8], ['氧离子', 8, 10]
  ];
  register(['化学/元素与原子结构', '化学/离子的电荷', '科学/元素与原子结构'],
    '一个微粒带多少电', '每个质子带一个单位正电荷，每个电子带一个单位负电荷。点阵只表示数目，不表示空间排布。',
    '<label><span>微粒</span><select>' + particles.map(([name], i) =>
      `<option value="${i}"${i === 1 ? ' selected' : ''}>${name}</option>`).join('') +
    '</select></label>' + range('微粒数', 1, 5, 1, 2, ' 个'),
    (index, count) => {
      const [name, p, e] = particles[index];
      const charge = p - e;
      const dots = (n, y, color, symbol) => Array.from({length:n}, (_, i) =>
        `<circle cx="${81 + i * 23}" cy="${y}" r="10" fill="${color}"/>` +
        text(81 + i * 23, y + 5, symbol, 'white', 15)).join('');
      const graph = text(34, 36, '质子', orange) + dots(p, 31, orange, '+') +
        text(34, 78, '电子', blue) + dots(e, 73, blue, '−') +
        text(180, 129, `${p} − ${e} ＝ ${signed(charge)}`, ink, 21);
      return [graph, `每个${name}的电荷数为 ${signed(charge)}，${count} 个的总电荷数为 ${signed(charge * count)}。` +
        (charge ? '电子数变化不改变元素种类。' : '正负电荷相抵。')];
    });

  const limits = [10, 20, 35, 55, 80];
  register(['化学/溶解度与饱和', '科学/溶解度与饱和', '化学/溶解与结晶', '科学/溶解与结晶'],
    '温度变了，最多能溶多少', '假设 100 克水中只有一种固体，已达到平衡。图中溶解度是虚拟数据，其他物质的变化趋势可能不同。',
    range('温度', 10, 50, 10, 30, ' ℃') + range('固体总量', 5, 90, 5, 40, ' g'),
    (temperature, mass) => {
      const index = temperature / 10 - 1;
      const limit = limits[index], dissolved = Math.min(limit, mass);
      const graph = text(180, 17, '每 100 克水最多溶解的质量') +
        limits.map((value, i) => {
          const x = 40 + 70 * i, color = i === index ? green : '#badbd3';
          return bar(x - 19, 122 - value, 38, value, color) +
            text(x, 115 - value, value + ' g', i === index ? green : ink) +
            text(x, 145, (i + 1) * 10 + '℃', i === index ? green : ink);
        }).join('') +
        `<path d="M${61+70*index} ${122 - mass} l13 -6 v12 Z" fill="${orange}"/>`;
      const state = mass < limit ? '未饱和' : mass === limit ? '恰好饱和' : '饱和且有剩余固体';
      return [graph, `三角标记表示固体总量。此时${state}，溶解 ${dissolved} 克，未溶 ${mass - dissolved} 克。溶液质量 ${100 + dissolved} 克。`];
    });

  register(['化学/质量守恒与配平', '科学/质量守恒与配平', '化学/化学反应中的元素守恒'],
    '让两边的原子数相等', 'X 和 Y 代表两种假想原子。只改变式前系数，检查每一种原子在箭头两边的总数。试着找最简整数比。',
    range('X₂ 系数', 1, 6, 1, 1) + range('Y₂ 系数', 1, 6, 1, 1) + range('XY₃ 系数', 1, 6, 1, 1),
    (a, b, c) => {
      const row = (name, y, left, right, color) =>
        text(180, y + 6, name, color, 19) +
        bar(163 - 7 * left, y - 9, 7 * left, 18, color) +
        bar(197, y - 9, 7 * right, 18, color) +
        text(145 - 7 * left, y + 5, left) + text(215 + 7 * right, y + 5, right);
      const graph = text(180, 27, `${a} X₂  +  ${b} Y₂   →   ${c} XY₃`, ink, 21) +
        text(85, 60, '反应前') + text(275, 60, '反应后') +
        row('X', 92, 2 * a, c, green) + row('Y', 132, 2 * b, 3 * c, orange);
      const counts = `左右两边的 X 原子分别有 ${2 * a}、${c} 个，Y 原子分别有 ${2 * b}、${3 * c} 个。`;
      const result = 2 * a !== c || 2 * b !== 3 * c ? '尚未配平。' :
        a === 1 ? '已配平，最简系数比为 1∶3∶2。' : '已配平，三个系数还可同时约小。';
      return [graph, counts + result];
    });

  register(['化学/化学反应速率'], '同一反应的两种速率读数',
    '恒容模型 A → 2B，初始浓度分别为 1 和 0 mol/L。条形只比较两个时刻，不能据此断定中途速率不变。',
    range('A 消耗比例', 0, 100, 10, 40, '%') +
      '<label><span>时间间隔</span><select>' +
      [10, 20, 40, 50].map(t => `<option value="${t}">${t} 秒</option>`).join('') + '</select></label>',
    (percent, seconds) => {
      const delta = percent / 100;
      const pair = (x, label, a, b) => text(x, 144, label) +
        bar(x - 47, 112 - a * 32, 40, a * 32, green) + text(x - 27, 105 - a * 32, fmt(a), green) +
        bar(x + 7, 112 - b * 32, 40, b * 32, blue) + text(x + 27, 105 - b * 32, fmt(b), blue);
      const graph = text(90, 22, 'A 的浓度', green) + text(261, 22, 'B 的浓度', blue) +
        pair(82, '起始', 1, 0) + pair(271, seconds + ' 秒后', 1 - delta, 2 * delta);
      return [graph, `平均每秒 A 的浓度减少 ${fmt(delta / seconds)} mol/L，B 的浓度增加 ${fmt(2 * delta / seconds)} mol/L。` +
        (percent ? 'B 的变化量是 A 的两倍。' : '两种浓度都没有变化。')];
    });

  register(['化学/比表面积与粒径'], '等体积分割，表面积怎样变',
    '把边长 12 厘米的正方体沿三个方向等分，每个小块都分离并露出所有表面。忽略切割损耗，右图的间隙只为看清分块。',
    range('每边等分', 1, 4, 1, 2, ' 份'), n => {
      // Draw rows from the back toward the viewer, then the next layer up.
      function cubes(cx, parts) {
        const d = 54 / parts, gap = parts === 1 ? 0 : 2;
        const offset = d + gap;
        let faces = '';
        for (let z = 0; z < parts; z++) for (let x = 0; x < parts; x++) for (let y = 0; y < parts; y++) {
          const left = cx + (x - y) * offset;
          const top = 18 + ((x + y) * 0.48 + parts - 1 - z) * offset;
          faces += `<g transform="translate(${left},${top}) scale(${d})" stroke="white" stroke-width=".035">
            <path d="M0 0L1 .48 0 .96 -1 .48Z" fill="#9dd7bf"/>
            <path d="M-1 .48L0 .96V1.96L-1 1.48Z" fill="#209681"/>
            <path d="M1 .48L0 .96V1.96L1 1.48Z" fill="#166d68"/></g>`;
        }
        return faces;
      }
      const graph = cubes(84, 1) + cubes(276, n) +
        text(84, 149, '864 cm²') + text(276, 149, 864 * n + ' cm²');
      return [graph, `共 ${n ** 3} 块，边长均为 ${12 / n} 厘米。总体积仍为 1728 立方厘米，总表面积是原来的 ${n} 倍。`];
    });
})();
