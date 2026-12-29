// Exercise the distributed HTML and the same view embedded in the local app.
'use strict';
const assert = require('node:assert/strict');
const {execFileSync} = require('node:child_process');
const {readFileSync} = require('node:fs');
const {join} = require('node:path');
const {JSDOM, VirtualConsole} = require('jsdom');
const local = name => join(__dirname, '..', name);
const read = name => readFileSync(local(name), 'utf8');
const data = JSON.parse(read('content/concepts.json'));
const html = execFileSync(process.env.PYTHON || 'python3', ['-B', '-c',
  'from zipfile import ZipFile; import sys; sys.stdout.buffer.write(ZipFile(sys.argv[1]).read("index.html"))',
  local('handoff/R822/Knowhow-R822.zip')], {encoding:'utf8', maxBuffer:12*1024*1024});
function check(hosted, deepLink) {
  const errors = [], opened = [], views = [];
  const vc = new VirtualConsole();
  vc.on('jsdomError', err => errors.push(err.message));
  const dom = new JSDOM(hosted ? read('ui/index.html') : html, {
    url: hosted ? 'https://localhost/' + (deepLink ? '#topic=math.place-value' : '') : 'file:///index.html',
    runScripts: hosted ? 'outside-only' : 'dangerously', virtualConsole:vc
  });
  const {window:w} = dom;
  try {
    const root = w.document.getElementById('concepts');
    const one = selector => root.querySelector(selector);
    const all = selector => [...root.querySelectorAll(selector)];
    function change(selector, value) {
      const c = one(selector);
      c.value = value;
      assert.equal(c.value, value);
      c.dispatchEvent(new w.Event(c.type === 'search' ? 'input' : 'change'));
    }
    if (hosted) {
      w.switchView = name => views.push(name);
      w.run = f => f();
      w.select = key => opened.push(key);
      w.eval(read('ui/concepts.js') + '\nmountConcepts(' + JSON.stringify(data) + ',true);');
      assert.deepEqual(views, deepLink ? [] : ['concepts']);
      w.document.querySelector('[data-view=concepts]').click();
      assert.equal(w.location.hash, '');
    } else {
      assert.equal(w.document.querySelector('[src], link[rel=stylesheet], iframe'), null);
    }
    const seen = new Set();
    const count = new Set(data.cards.map(c => c.rule)).size;
    assert.ok(one('[role=status]').textContent.includes(String(count)));
    const search = 'input[type=search]', subj = 'select[aria-label=学科]';
    const stage = 'select[aria-label=学段]', grade = 'select[aria-label=例题年级]';
    assert.equal(one(subj).options.length, 24);
    if (!hosted) {
      for (;;) {
        for (const card of all('.concept-card')) {
          const rule = card.querySelector('.concept-rule').textContent;
          assert.ok(!seen.has(rule) && rule.trim());
          seen.add(rule);
        }
        const next = one('.concept-pager button:last-child');
        if (next.disabled) break;
        next.click();
      }
      assert.equal(seen.size, count);
    }
    function expand(label) {
      const node = all('.concept-card').find(c => c.querySelector('strong').textContent === label);
      assert.ok(node, label);
      node.open = true;
      node.dispatchEvent(new w.Event('toggle'));
      assert.ok(node.querySelector('.concept-example'));
      return node;
    }
    change(search, ' 汽化 与液化 ');
    const shared = expand('汽化与液化');
    const buttons = [...shared.querySelectorAll('.concept-choices button')];
    assert.ok(buttons.length >= 2);
    for (const button of buttons) {
      button.click();
      assert.equal(button.getAttribute('aria-pressed'), 'true');
      assert.ok(shared.dataset.key.startsWith(button.textContent + '/'));
      assert.equal(shared.querySelectorAll('.concept-body').length, 1);
    }
    change(search, '');
    change(subj, '学前发展与幼小衔接');
    change(grade, '0');
    expand('共同活动与轮流');
    assert.equal(one('.concept-answer'), null);
    assert.ok(all('.concept-example p').length >= 2);
    change(subj, '英语');
    change(grade, '6');
    change(search, '比较的共同标准');
    const comparison = expand('比较的共同标准');
    const sixth = [...comparison.querySelectorAll('.concept-years button')];
    assert.deepEqual(sixth.map(b => b.textContent).sort(), ['初中6 年级', '小学6 年级']);
    const examples = new Set();
    for (const button of sixth) {
      button.click();
      examples.add(comparison.querySelector('.concept-example strong').textContent);
    }
    assert.equal(examples.size, 2);
    change(stage, '初中');
    const junior = expand('比较的共同标准');
    assert.deepEqual([...junior.querySelectorAll('.concept-years button')]
      .map(b => b.textContent), ['初中6 年级']);
    change(grade, '');
    change(search, '一般现在时');
    const english = expand('一般现在时');
    assert.ok([...english.querySelectorAll('.concept-years button')]
      .every(b => [7,8,9].includes(parseInt(b.textContent))));
    change(search, 'xyz未找到');
    assert.equal(all('.concept-card').length, 0);
    one('.concept-info button:last-child').click();
    assert.equal(one(search).value, '');
    assert.equal(one(stage).value, '');
    const link = data.links.find(([a,b]) => a.startsWith('数学/') && !b.startsWith('数学/'));
    assert.ok(link);
    const [s, label] = link[0].split('/');
    change(subj, s);
    change(search, label);
    const from = expand(label);
    const chosen = from.querySelector('.concept-years button:last-child');
    chosen.click();
    const before = from.querySelector('.concept-example strong').textContent;
    if (hosted) {
      const task = from.querySelector('[data-topic]');
      task.click();
      assert.deepEqual(opened, [task.dataset.topic]);
    }
    const jump = [...from.querySelectorAll('.concept-relations button')]
      .find(b => b.textContent === link[1].replace('/', ' · '));
    jump.click();
    assert.equal(one('details[open]').dataset.key, link[1]);
    one('.concept-info button').click();
    assert.equal(one('details[open]').dataset.key, link[0]);
    assert.equal(one('details[open] .concept-example strong').textContent, before);
    assert.equal(one(search).value, label);
    if (hosted && !deepLink) {
      const subjects = new Set();
      // Each arrow must open the specific task used as evidence, in either direction.
      for (const [a, b, note, first, second, scope] of data.links) {
        for (const [start, end, id] of [[a, b, second], [b, a, first]]) {
          const [subject, title] = start.split('/');
          subjects.add(subject);
          change(subj, subject);
          change(search, title);
          const card = expand(title);
          const button = [...card.querySelectorAll('.concept-relations button')]
            .find(btn => btn.textContent === end.replace('/', ' · '));
          assert.ok(button, start + ' → ' + end);
          assert.equal(button.parentNode.querySelector('p').textContent, note);
          if (scope === 2) assert.ok(button.parentNode.textContent.includes('观察活动'));
          button.click();
          assert.equal(one('details[open]').dataset.key, end);
          assert.equal(one('details[open] .concept-example [data-topic]').dataset.topic, id);
        }
      }
      assert.equal(subjects.size, 23);
      console.log('Verified', data.links.length * 2, 'jumps across', subjects.size, 'subjects');
    }
    assert.deepEqual(errors, []);
    console.log(hosted ? 'Local' : 'Offline', 'R822 OK', count, 'unique concepts,', data.links.length, 'links');
  } finally { w.close(); }
}
check(false, false);
check(true, false);
check(true, true);
