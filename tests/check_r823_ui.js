// Exercise the release as shipped and the same controls mounted in the local app.
'use strict';

const assert = require('node:assert/strict');
const {execFileSync} = require('node:child_process');
const {readFileSync} = require('node:fs');
const {join} = require('node:path');
const {JSDOM, VirtualConsole} = require('jsdom');

const file = name => join(__dirname, '..', name);
const read = name => readFileSync(file(name), 'utf8');
const base = JSON.parse(read('content/concepts.json'));
const extra = JSON.parse(read('content/practice/concept-supplement.json'));
const offline = execFileSync(process.env.PYTHON || 'python3', ['-B', '-c',
  'import sys,zipfile; sys.stdout.buffer.write(zipfile.ZipFile(sys.argv[1]).read("index.html"))',
  file('handoff/R823/Knowhow-R823.zip')], {encoding: 'utf8', maxBuffer: 12 * 1024 * 1024});

const nameOf = c => c.subject + '/' + c.title;
const cards = new Map(base.cards.map(c => [nameOf(c), c]));
for (const c of extra.cards) {
  assert.ok(cards.has(nameOf(c)), nameOf(c));
  cards.set(nameOf(c), c);
}
const tasks = new Map([...cards.values()].flatMap(c => c.examples.map(e => [e[0], e])));
for (const [id, row] of Object.entries({...base.linked, ...extra.linked})) {
  assert.equal(id, row[0]);
  tasks.set(id, row);
}
const edges = [...base.links, ...extra.links];
const routes = new Map([...cards.keys()].map(k => [k, []]));
for (const [a, b, note, first, second, scope] of edges) {
  routes.get(a).push([b, second, note, scope, '应用']);
  routes.get(b).push([a, first, note, scope, '回顾']);
}
const all = (node, selector) => [...node.querySelectorAll(selector)];
const texts = (node, selector) => all(node, selector).map(el => el.textContent);
const keys = obj => new Set(Object.keys(obj));

async function verify(hosted) {
  const errors = [], opened = [];
  const virtualConsole = new VirtualConsole();
  virtualConsole.on('jsdomError', e => errors.push(e.message));
  const dom = new JSDOM(hosted ? read('ui/index.html') : offline, {
    url: hosted ? 'https://localhost/' : 'file:///index.html',
    virtualConsole, runScripts: hosted ? 'outside-only' : 'dangerously'
  });
  const w = dom.window;
  try {
    if (hosted) {
      w.switchView = view => assert.equal(view, 'concepts');
      w.select = id => opened.push(id);
      w.run = action => action();
      w.eval(read('ui/concepts.js') + '\nmountConcepts;')(base, true, extra);
    } else {
      assert.equal(w.document.querySelector('[src],iframe,link[rel=stylesheet]'), null);
    }
    assert.deepEqual(errors, []);
    const root = w.document.getElementById('concepts');
    const one = s => root.querySelector(s);
    const page = () => all(root, '.concept-card');
    const back = one('.concept-info button');
    const seen = new Set(), examples = new Set(), practice = new Set(), proof = new Set();
    const observations = new Set();
    let jumps = 0, restoredPeer = 0;
    function filter(label, value) {
      const field = one('select[aria-label="' + label + '"]');
      field.value = String(value);
      assert.equal(field.value, String(value));
      field.dispatchEvent(new w.Event('change', {bubbles: true}));
    }
    function expand(key) {
      const card = page().find(c => c.dataset.key === key);
      assert.ok(card, key);
      if (!card.open) {
        card.querySelector('summary').click();
        card.dispatchEvent(new w.Event('toggle'));
      }
      assert.ok(card.open && card.querySelector('.concept-example'), key);
      assert.equal(card.querySelector('.concept-rule').textContent, cards.get(key).rule);
      return card;
    }
    function checkTask(card, id) {
      const [tid, , , title, item, observation, goal] = tasks.get(id);
      assert.equal(tid, id);
      const block = card.querySelector('.concept-example > div:last-child');
      assert.equal(block.querySelector('strong').textContent, title, id);
      const action = block.querySelector('[data-topic]');
      if (hosted) {
        assert.equal(action.dataset.topic, id);
        action.click();
        assert.equal(opened.pop(), id);
      } else assert.equal(action, null);
      const answer = block.querySelector('.concept-answer');
      const exercise = extra.practice[id];
      const paragraphs = texts(block, ':scope > p');
      if (observation) {
        assert.equal(answer, null, id);
        assert.equal(block.querySelector('input,select,textarea,ol'), null, id);
        assert.deepEqual(paragraphs, [observation.activity, observation.look_for], id);
        if (hosted) assert.equal(action.textContent, '查看观察活动');
        observations.add(id);
      } else if (exercise) {
        const [prompt, result, explanation] = exercise;
        assert.deepEqual(paragraphs, ['独立自测 · 不计分', prompt], id);
        assert.equal(block.querySelector('ol,input,textarea'), null, id);
        assert.ok(answer && !answer.open, id);
        const summary = answer.querySelector('summary');
        summary.click();
        assert.ok(answer.open, id);
        assert.deepEqual(texts(answer, 'p'), [result, explanation], id);
        summary.click();
        practice.add(id);
      } else if (item) {
        assert.deepEqual(paragraphs, [item[1]], id);
        assert.deepEqual(texts(block, 'li'), item[2], id);
        assert.deepEqual(texts(answer, 'p'), item.slice(3), id);
      } else {
        assert.deepEqual(paragraphs, [goal], id);
        assert.equal(answer, null, id);
      }
      const registration = block.querySelector('.concept-proof');
      if (extra.evidence[id]) {
        const [kind, ref, label, location] = extra.evidence[id];
        const {comparison, book, scope, transfer, edition_grade, checks = [], judgements} = extra.review[id] || {};
        const lines = [label, location, '原题登记情况 · ' + (transfer ? '两题分条，先列基础题' : kind)];
        if (ref !== null) {
          const [source, section, outcome] = extra.clauses[ref];
          lines.push(section, '条目概述 · ' + outcome, source);
          if (extra.notes[id]) {
            const [why, printed, pages, key] = extra.notes[id];
            const {label, url} = extra.originals[key];
            lines.push('对应理由 · ' + why);
            const link = registration.querySelector('a');
            assert.equal(link.href, url + '#page=' + pages.split('–')[0], id);
            assert.equal(link.textContent, label + ' · 印刷第 ' + printed + ' 页 · PDF 第 ' + pages + ' 页', id);
            assert.equal(link.rel, 'noopener noreferrer', id);
          }
        } else {
          lines.push('暂缓原因 · ' + extra.pending[id].reason);
          if (comparison) {
            const [key, section, printed, pages] = comparison;
            const link = registration.querySelector('a');
            assert.equal(link.href, extra.originals[key].url + '#page=' + pages.split('–')[0], id);
            const prefix = edition_grade ? '仅供' + edition_grade + '年级教材对照' :
              scope === 'XBT' ? '跨科旁证' : '核对原页';
            assert.equal(link.textContent, prefix + '（未登记） · ' + section + ' · 印刷第 ' + printed + ' 页', id);
          }
        }
        const proofLinks = all(registration, 'a');
        assert.equal(proofLinks.length, Number(!!(comparison || extra.notes[id])) + Number(!!book) +
          Number(!!transfer) + checks.length, id);
        if (transfer) {
          const [code, title, goal, why, printed, pages, key] = transfer;
          lines.push('迁移题 · ' + title, '条目概述 · ' + goal, code, '对应理由 · ' + why);
          const {label, url} = extra.originals[key];
          assert.equal(proofLinks[1].href, url + '#page=' + pages.split('–')[0], id);
          assert.equal(proofLinks[1].textContent, label + ' · 印刷第 ' + printed + ' 页 · PDF 第 ' + pages + ' 页', id);
        }
        if (checks.length) {
          const detail = registration.querySelector('details');
          assert.equal(detail.querySelector('summary').textContent, '逐题核对与补充原页', id);
          lines.push('基础题 · ' + judgements[0], '迁移题 · ' + judgements[1]);
          assert.deepEqual(all(detail, 'a').map(a => [a.textContent, a.href]), checks.map(c => c.slice(0, 2)), id);
          lines.push(...checks.map(c => c[3]));
        }
        if (book) {
          lines.push(book[3]);
          assert.equal(proofLinks.at(-1).textContent, '教材原页 · ' + book[0], id);
          assert.equal(proofLinks.at(-1).href, book[1], id);
        }
        for (const a of proofLinks) assert.equal(a.rel, 'noopener noreferrer', id);
        if (exercise) lines.push('本页自测另编，以上登记仅供查阅原任务。');
        assert.deepEqual(texts(registration, 'p'), lines, id);
        proof.add(id);
      } else assert.equal(registration, null, id);
      examples.add(id);
    }
    function checkYears(card, rows) {
      const choices = all(card, '.concept-years button');
      assert.equal(choices.length, rows.length, card.dataset.key);
      assert.equal(new Set(choices.map(b => b.textContent)).size, rows.length, card.dataset.key);
      const ordered = [...rows].sort((a, b) => a[1] - b[1]);
      for (const [i, button] of choices.entries()) {
        button.click();
        assert.deepEqual(choices.filter(b => b.getAttribute('aria-pressed') === 'true'), [button]);
        checkTask(card, ordered[i][0]);
      }
      return ordered.at(-1)[0];
    }
    function jump(start, last, [end, id, note, scope, direction]) {
      const from = expand(start);
      const dest = cards.get(end);
      const button = all(from, '.concept-relations button')
        .find(b => b.textContent === dest.subject + ' · ' + dest.title);
      assert.ok(button, start + ' → ' + end);
      const row = button.parentElement;
      assert.equal(row.querySelector('p').textContent, note);
      const cross = cards.get(start).subject !== dest.subject ? '跨科' : '';
      assert.equal(row.querySelector('.meta').textContent, cross + (scope === 2 ? '观察活动' : direction));
      if (hosted && scope) {
        row.querySelector('button:last-child').click();
        assert.equal(opened.pop(), id);
      }
      // Visiting a linked task must not displace a previously selected representative.
      const targetRow = extra.linked[id];
      let peer;
      if (!restoredPeer && targetRow && page().some(c => c.dataset.key === end)) {
        const rows = [...dest.examples].sort((a, b) => a[1] - b[1]);
        const slot = rows.findIndex(r => r[1] === targetRow[1] && r[2] === targetRow[2]);
        if (slot !== -1) {
          peer = rows[slot][0];
          const previous = expand(end);
          all(previous, '.concept-years button')[slot].click();
          checkTask(previous, peer);
        }
      }
      const before = texts(root, '.concept-pager span');
      button.click();
      const target = one('.concept-card[open]');
      assert.equal(target.dataset.key, end);
      checkTask(target, id);
      assert.ok(!back.hidden);
      back.click();
      assert.ok(back.hidden);
      assert.deepEqual(texts(root, '.concept-pager span'), before);
      const restored = one('.concept-card[open]');
      assert.equal(restored.dataset.key, start);
      checkTask(restored, last);
      if (peer) {
        checkTask(expand(end), peer);
        restoredPeer++;
      }
      jumps++;
    }
    // Walk pages directly. A jump replaces the entire list, so resolve each card afresh.
    const subjects = new Set([...cards.values()].map(c => c.subject));
    for (const subject of subjects) {
      filter('学科', subject);
      for (;;) {
        for (const key of page().map(card => card.dataset.key)) {
          assert.ok(!seen.has(key), key);
          seen.add(key);
          const card = expand(key);
          const last = checkYears(card, cards.get(key).examples);
          assert.equal(all(card, '.concept-relations > div').length, routes.get(key).length, key);
          for (const route of routes.get(key)) jump(key, last, route);
        }
        await new Promise(resolve => setImmediate(resolve));
        const next = one('.concept-pager button:last-child');
        if (next.disabled) break;
        next.click();
      }
    }
    // The corrections introduced multiple legitimate tasks in the same grade and stage.
    let repeated = 0;
    for (const c of extra.cards) {
      for (const row of c.examples) {
        const peers = c.examples.filter(r => r[1] === row[1] && r[2] === row[2]);
        if (peers.length < 2 || peers[0] !== row) continue;
        filter('学科', c.subject);
        filter('学段', row[2]);
        filter('例题年级', row[1]);
        const input = one('input[type=search]');
        input.value = c.title;
        input.dispatchEvent(new w.Event('input'));
        checkYears(expand(nameOf(c)), peers);
        repeated++;
      }
    }
    assert.ok(repeated && observations.size && practice.size && restoredPeer);
    assert.deepEqual(seen, new Set(cards.keys()));
    assert.deepEqual(examples, new Set(tasks.keys()));
    assert.deepEqual(practice, keys(extra.practice));
    assert.deepEqual(proof, keys(extra.evidence));
    assert.equal(jumps, 2 * edges.length);
    assert.deepEqual(errors, []);
    console.log(hosted ? 'Local' : 'Offline', 'R823 OK', examples.size, 'tasks,', practice.size,
      'self-checks,', proof.size, 'registrations,', observations.size, 'observations,',
      repeated, 'same-grade groups,', jumps, 'jumps and returns');
  } finally {
    w.close();
  }
}

(async () => { await verify(false); await verify(true); })().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
