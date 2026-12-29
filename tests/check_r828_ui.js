// Walk both deployed views, with the actual offline JS, assets and grade selectors.
'use strict';

const assert = require('node:assert/strict');
const {readFileSync} = require('node:fs');
const {execFileSync} = require('node:child_process');
const {join} = require('node:path');
const {JSDOM, VirtualConsole} = require('jsdom');

const file = name => join(__dirname, '..', name);
const read = name => readFileSync(file(name), 'utf8');
const json = name => JSON.parse(read(name));
const core = json('content/concepts.json');
const extra = json('content/practice/concept-supplement.json');
const grades = json('content/practice/grade-concepts.json');
const offline = execFileSync(process.env.PYTHON || 'python3', ['-B', '-c',
  'import sys,zipfile;sys.stdout.buffer.write(zipfile.ZipFile(sys.argv[1]).read("index.html"))',
  file('handoff/R828/Knowhow-R828.zip')], {encoding:'utf8', maxBuffer:32*1024*1024});
const all = (n, selector) => Array.from(n.querySelectorAll(selector));
const cards = new Map();
for (const card of [...core.cards, ...extra.cards, ...grades.cards]) {
  cards.set(card.subject + '/' + card.title, card);
}
for (const k of grades.retired) cards.delete(k);
const topics = new Map([...cards.values()].flatMap(c => c.examples.map(x => [x[0], x])));
for (const x of Object.values({...core.linked, ...extra.linked})) topics.set(x[0], x);
const routes = new Map([...cards.keys()].map(k => [k, []]));
for (const [x,y,note,a,b] of [...core.links, ...extra.links, ...grades.links]) {
  const left = grades.moves[a] || x, right = grades.moves[b] || y;
  routes.get(left).push([right, note, a, b]);
  routes.get(right).push([left, note, b, a]);
}

function verify(hosted) {
  const errors = [];
  const virtualConsole = new VirtualConsole();
  virtualConsole.on('jsdomError', e => errors.push(e.message));
  const dom = new JSDOM(hosted ? read('ui/index.html') : offline, {
    url: hosted ? 'http://localhost/' : 'file:///index.html',
    virtualConsole, runScripts: hosted ? 'outside-only' : 'dangerously'
  });
  const w = dom.window;
  try {
    if (hosted) {
      w.switchView = view => assert.equal(view, 'concepts');
      w.eval(read('ui/concepts.js') + '\nmountConcepts;')(core, true, extra, grades);
    }
    assert.deepEqual(errors, []);
    const root = w.document.getElementById('concepts');
    const sel = label => root.querySelector('select[aria-label="'+label+'"]');
    const stage = sel('学段'), year = sel('例题年级'), subject = sel('学科');
    const search = root.querySelector('input[type=search]');
    const back = root.querySelector('.concept-info button');
    const state = () => [stage.value, year.value, subject.value, search.value];
    function open(key) {
      const card = all(root,'.concept-card').find(el => el.dataset.key === key);
      assert.ok(card,key);
      card.open = true;
      card.dispatchEvent(new w.Event('toggle'));
      assert.equal(card.querySelector('.concept-rule').textContent, cards.get(key).rule);
      return card;
    }
    const checked = new Set();
    let jumps = 0, speed = 0;
    function lesson(card, id, mode) {
      const record = grades.lessons[id];
      const task = card.querySelector('.concept-example');
      assert.equal(task.querySelector('strong').textContent, topics.get(id)[3], id);
      if (!record) return;
      const proof = task.querySelector('.concept-proof');
      assert.deepEqual(all(proof, 'a').map(a => a.getAttribute('href')), [record.book[2], record.standard[1]], id);
      assert.ok(proof.textContent.includes(record.guidance), id);
      assert.ok(proof.textContent.includes(record.standard[2]), id);
      const buttons = all(task, '.concept-exercises button');
      const prompts = [...record.pair];
      if (record.quiz) prompts.push(record.quiz);
      assert.equal(buttons.length, prompts.length);
      if (mode !== undefined) {
        assert.equal(task.querySelector('.concept-work').dataset.question, prompts[mode].id || 'practice',id);
      }
      for (const [i,q] of prompts.entries()) {
        buttons[i].click();
        const area = task.querySelector('.concept-work');
        assert.equal(area.dataset.question, q.id || 'practice');
        assert.ok(all(area, ':scope > p').some(el => el.textContent === q.prompt),id);
        assert.deepEqual(all(area,'li').map(el => el.textContent), q.options || []);
        const answer = area.querySelector('details');
        assert.ok(!answer.open);
        answer.querySelector('summary').click();
        assert.ok(answer.open);
        assert.deepEqual(all(answer,'p').map(el => el.textContent), [q.answer,q.feedback]);
        assert.equal(area.querySelector('audio')?.getAttribute('src'),
          q.audio ? (hosted ? '/audio/' : 'audio/') + encodeURIComponent(q.audio) : undefined);
        assert.equal(area.querySelector('img')?.getAttribute('src'), q.image);
        if (record.usage === '课堂观察') assert.match(area.textContent,/课堂观察 · 不计分/);
      }
      checked.add(id);
    }
    for (const [key,card] of cards) {
      if (!card.examples.some(r => grades.lessons[r[0]]) && !routes.get(key).length) continue;
      const sample = card.examples.find(r => grades.lessons[r[0]]) || card.examples[0];
      subject.value = card.subject;
      stage.value = year.value = '';
      search.value = card.title;
      search.dispatchEvent(new w.Event('input'));
      let el = open(key);
      const buttons = all(el, '.concept-years button');
      const sorted = [...card.examples].sort((a,b) => a[1]-b[1]);
      assert.equal(buttons.length, sorted.length);
      for (const [n,row] of sorted.entries()) {
        buttons[n].click();
        lesson(el,row[0]);
      }
      stage.value = sample[2];
      year.value = String(sample[1]);
      year.dispatchEvent(new w.Event('change'));
      el = open(key);
      const before = state();
      const last = el.querySelector('.concept-exercises button:last-child');
      last?.click();
      const old = el.querySelector('.concept-work')?.dataset.question;
      for (const [end,note,a,b] of routes.get(key)) {
        const to = cards.get(end);
        const target = topics.get(b);
        const button = all(el,'.concept-relations button').find(n => n.textContent === to.subject + ' · ' + to.title);
        assert.ok(button,key + ' → ' + end);
        const label = button.parentElement.querySelector('.meta').textContent;
        assert.ok(label.includes(target[1] ? target[1] + ' 年级' : '学前观察'),label);
        if (target[1]>9 && topics.get(a)[1]<=9) assert.match(label,/拓展/);
        assert.equal(button.parentElement.querySelector('p').textContent,note);
        button.click();
        const next = open(end);
        assert.deepEqual(state(),[target[2],String(target[1]),to.subject,to.title]);
        const special = a === 'math.uniform-speed-distance-time-roles' && b === 'english.comparison-adjective-than';
        if (special) {
          assert.equal(next.querySelector('.concept-work').dataset.question,b+'.fltrp54-g6-lower-than-transfer');
          assert.match(next.querySelector('.concept-answer').textContent,/faster/);
          speed++;
        }
        lesson(next,b,special ? 1 : 0);
        back.click();
        assert.deepEqual(state(),before);
        el = open(key);
        assert.equal(el.querySelector('.concept-work')?.dataset.question,old, key);
        jumps++;
      }
    }
    assert.equal(speed,1);
    assert.deepEqual(checked,new Set(Object.keys(grades.lessons)));
    assert.deepEqual(errors,[]);
    console.log(hosted?'Hosted':'Offline',checked.size,'paired lessons,',jumps,'jumps with return');
  } finally { w.close(); }
}
verify(false);
verify(true);
