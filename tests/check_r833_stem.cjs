// Run with NODE_PATH pointing to Playwright and a local installation of Chrome.
'use strict';

const assert = require('node:assert/strict');
const {readFileSync} = require('node:fs');
const {join} = require('node:path');
const {chromium} = require('playwright');

const path = name => join(__dirname, '..', name);
const json = file => JSON.parse(readFileSync(path(file), 'utf8'));

function cardKeys() {
  const keys = new Set();
  const add = card => keys.add(card.subject + '/' + card.title);
  for (const file of ['content/concepts', 'content/practice/concept-supplement',
    'content/practice/grade-concepts', 'handoff/R831/cards', 'handoff/R832/cards']) {
    const {cards, retired = []} = json(file + '.json');
    cards.forEach(add);
    retired.forEach(name => keys.delete(name));
  }
  for (const [key, subject] of [['biology', '生物'], ['science', '科学'], ['chemistry', '化学']]) {
    for (const card of json('content/standards/r833-' + key + '.json')) {
      if (card.rule) add({subject, title:card.title});
    }
  }
  return keys;
}

// Drive every legal input combination. Confirm the written result independently of the SVG.
function exercise() {
  const target = document.querySelector('main');
  const {labs} = window;
  const seen = new Set();
  const total = {};
  function run(key, sizes, verify) {
    const make = labs.get(key);
    if (!make || seen.has(make)) throw Error('Missing or repeated model ' + key);
    seen.add(make);
    const box = make();
    target.replaceChildren(box);
    const svg = box.querySelector('svg[role="img"]');
    const output = box.querySelector('output[aria-live="polite"]');
    const fields = [...box.querySelectorAll('input,select')];
    function check(condition, message) {
      if (!condition) throw Error(key + ' ' + fields.map(el => el.value).join('/') + ' ' +
        message + ' ' + (output?.textContent || ''));
    }
    check(box.matches('section.lab-widget') && svg && output && output.textContent, 'initial render');
    const initial = output.textContent;
    check(box.querySelector('h3')?.textContent && box.querySelector('p')?.textContent, 'missing explanation');
    check(!box.querySelector('[href],[src]'), 'expected a self-contained activity');
    check(fields.every(f => f.closest('label')), 'labels');
    const choices = fields.map(f => {
      if (f.tagName === 'SELECT') return [...f.options].map(o => Number(o.value));
      const first = Number(f.min), last = Number(f.max), step = Number(f.step);
      check(f.type === 'range' && step > 0 && last > first, 'bad range');
      return Array.from({length: 1 + (last - first) / step}, (_, i) => first + i * step);
    });
    check(String(choices.map(options => options.length)) === String(sizes), 'unexpected parameter ranges');
    fields.forEach((field, i) => {
      const original = field.value;
      field.value = String(choices[i].find(value => String(value) !== original));
      field.dispatchEvent(new Event('input', {bubbles:true}));
      check(output.textContent !== initial, 'unresponsive control ' + i);
      field.value = original;
      field.dispatchEvent(new Event('input', {bubbles:true}));
      check(output.textContent === initial, 'not reversible');
    });
    let combinations = 0;
    const results = new Set();
    function vary(i, values) {
      if (i < fields.length) {
        for (const v of choices[i]) {
          const field = fields[i];
          field.value = String(v);
          field.dispatchEvent(new Event('input', {bubbles:true}));
          vary(i + 1, [...values, v]);
        }
        return;
      }
      combinations++;
      const result = output.textContent;
      results.add(result);
      const has = (...fragments) => fragments.forEach(t => check(result.includes(t), 'expected ' + t));
      verify(has, svg, ...values);
      check(!/NaN|Infinity|undefined/.test(box.innerHTML), 'non-finite result');
      check(svg.getAttribute('aria-label')?.includes(result), 'inaccessible figure');
      check(box.scrollWidth <= box.clientWidth + 1 && document.body.scrollWidth <= innerWidth + 1, 'overflow');
      const rect = svg.getBBox(), view = svg.viewBox.baseVal;
      check(rect.width > 0 && rect.height > 0 && rect.x >= -1 && rect.y >= -1 &&
        rect.x + rect.width <= view.width + 1 && rect.y + rect.height <= view.height + 1, 'clipped drawing');
      const labels = [...svg.querySelectorAll('text')].map(el => el.getBBox());
      for (let m = 0; m < labels.length; m++) for (let n = 0; n < m; n++) {
        const a = labels[m], b = labels[n];
        const width = Math.min(a.x + a.width, b.x + b.width) - Math.max(a.x, b.x);
        const height = Math.min(a.y + a.height, b.y + b.height) - Math.max(a.y, b.y);
        check(width <= 1 || height <= 1, 'overlapping text');
      }
    }
    vary(0, []);
    check(results.size > 1, 'static result');
    check(make().querySelector('output').textContent === initial, 'shared state on reopen');
    total[key] = combinations;
  }

  run('生物/显微镜的放大倍数与视野', [3], (has, svg, m) => {
    has(10 * m + ' 倍', ({4:4.5, 10:1.8, 40:0.45})[m] + ' 毫米');
  });
  run('生物/光合作用与呼吸', [11], (has, svg, light) => {
    const balance = Math.min(light, 8) - 3;
    has(balance === 0 ? '净交换量为零' : (balance < 0 ? '净释放 ' : '净吸收 ') + Math.abs(balance) + ' 份');
    if (!light) has('呼吸仍在继续');
  });
  run('生物/营养级间的能量传递效率', [11,11], (has, svg, a, b) => {
    has('蝗虫同化 ' + 100 * a + ' 千焦', '蛙同化 ' + a * b + ' 千焦', '＝ ' + (a * b / 100) + '%');
  });
  run('科学/太阳的视运动与影子', [16], (has, svg, angle) => {
    const length = Number(Math.tan((90 - angle) * Math.PI / 180).toFixed(2));
    has(angle === 90 ? '影长为零' : '影长约 ' + length + ' 米');
    if (angle === 45) has('与杆高相等');
  });
  run('化学/溶质质量分数', [6,16], (has, svg, solute, solvent) => {
    const mass = solute + solvent;
    has(solute + ' ÷ ' + mass, Number((solute * 100 / mass).toFixed(2)) + '%');
  });
  run('化学/离子的电荷', [6,5], (has, svg, species, count) => {
    const charge = [0,1,0,2,0,-2][species];
    const sign = n => (n > 0 ? '+' : n < 0 ? '−' : '') + Math.abs(n);
    has('的电荷数为 ' + sign(charge) + '，', '总电荷数为 ' + sign(count * charge) + '。');
  });
  run('化学/溶解度与饱和', [5,18], (has, svg, temperature, mass) => {
    const limit = ({10:10, 20:20, 30:35, 40:55, 50:80})[temperature];
    const rest = Math.max(mass - limit, 0);
    has(mass < limit ? '未饱和' : mass === limit ? '恰好饱和' : '饱和且有剩余固体',
      '未溶 ' + rest + ' 克', '溶液质量 ' + (100 + mass - rest) + ' 克');
  });
  run('化学/质量守恒与配平', [6,6,6], (has, svg, a, b, c) => {
    const ratio = [a,b,c].join('/');
    has(ratio === '1/3/2' ? '最简系数比' : ratio === '2/6/4' ? '还可同时约小' : '尚未配平');
  });
  run('化学/化学反应速率', [11,4], (has, svg, percent, t) => {
    has('减少 ' + percent / (100 * t) + ' mol/L', '增加 ' + percent / (50 * t) + ' mol/L');
  });
  run('化学/比表面积与粒径', [4], (has, svg, n) => {
    const area = 6 * (12 / n) ** 2 * n ** 3;
    has('共 ' + n ** 3 + ' 块', '原来的 ' + (area / 864) + ' 倍');
    if (!svg.textContent.includes(area + ' cm²')) throw Error('incorrect total surface');
  });
  if (seen.size !== new Set(labs.values()).size) throw Error('Untested model');
  return total;
}

(async () => {
  const browser = await chromium.launch({channel:'chrome', headless:true, timeout:20000});
  try {
    const page = await browser.newPage({offline:true, locale:'zh-CN'});
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    page.on('console', e => { if (e.type() === 'error') errors.push(e.text()); });
    await page.setContent('<!doctype html><html lang="zh"><body><main class="study" style="width:100%"></main></body></html>');
    for (const name of ['style', 'study', 'academy']) {
      await page.addStyleTag({path:path('ui/' + name + '.css')});
    }
    // The mobile lesson extends its widget 7px into each side of the surrounding text gutter.
    await page.addStyleTag({content:'@media(max-width:720px){main.study{padding-inline:7px}}'});
    await page.evaluate(() => {
      window.labs = new Map();
      window.studyLabs = {register(names, make) {
        for (const key of names) {
          if (window.labs.has(key)) throw Error('Repeated activity on ' + key);
          window.labs.set(key, make);
        }
      }};
    });
    for (const file of ['biology', 'chemistry']) {
      await page.addScriptTag({path:path('ui/' + file + '-labs.js')});
    }
    const titles = cardKeys();
    const keys = await page.evaluate(() => [...window.labs.keys()]);
    assert.equal(keys.length, 25, 'card entry count');
    for (const key of keys) assert(titles.has(key), 'Unknown card ' + key);
    for (const width of [240, 360, 800]) {
      await page.setViewportSize({width,height:900});
      const totals = await page.evaluate(exercise);
      assert.deepEqual(errors, []);
      console.log(width + 'px', keys.length, 'cards,', Object.keys(totals).length,
        'models,', Object.values(totals).reduce((a,b) => a+b), 'states OK');
    }
  } finally {
    await browser.close();
  }
})().catch(e => {
  console.error(e);
  process.exitCode = 1;
});
