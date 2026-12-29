// Run with jsdom on NODE_PATH after building the R831 handoff.
'use strict';

const assert = require('node:assert/strict');
const {execFileSync} = require('node:child_process');
const {readFileSync} = require('node:fs');
const {join} = require('node:path');
const {JSDOM, VirtualConsole} = require('jsdom');

const file = name => join(__dirname, '..', name);
const read = name => readFileSync(file(name), 'utf8');
const json = name => JSON.parse(read(name));
const all = (node, selector) => [...node.querySelectorAll(selector)];
const extra = json('handoff/R831/cards.json');
const standards = json('handoff/R831/standards.json');
const subjects = ['物理', '化学', '生物'];
const chapter = 'science-index.html';
const examples = new Map();
for (const card of extra.cards) {
  for (const row of card.examples) {
    if (!Object.hasOwn(extra.lessons, row[0])) continue;
    assert.ok(!examples.has(row[0]), row[0]);
    examples.set(row[0], {card, row});
  }
}
assert.deepEqual(new Set(examples.keys()), new Set(Object.keys(extra.lessons)));
assert.deepEqual(new Set([...examples.values()].map(v => v.card.subject)), new Set(subjects));

function unpack(name) {
  return execFileSync(process.env.PYTHON || 'python3', ['-B', '-c',
    'import sys,zipfile;sys.stdout.buffer.write(zipfile.ZipFile(sys.argv[1]).read(sys.argv[2]))',
    file('handoff/R831/Knowhow-R831.zip'), name], {encoding:'utf8', maxBuffer:64*1024*1024});
}

function page(hosted, name) {
  const errors = [];
  const virtualConsole = new VirtualConsole();
  virtualConsole.on('jsdomError', e => errors.push(e.message));
  const markup = hosted ? read('ui/' + name) + (name === chapter
    ? read('handoff/R831/standards.json') + ');</script></html>' : '') : unpack(name);
  const dom = new JSDOM(markup, {
    url:(hosted ? 'http://localhost/' : 'file:///') + name,
    runScripts:hosted && name !== chapter ? 'outside-only' : 'dangerously',
    beforeParse(w) { w.HTMLElement.prototype.scrollIntoView = () => {}; },
    virtualConsole
  });
  assert.deepEqual(errors, []);
  return {w:dom.window, errors};
}

function open(panel, label) {
  assert.ok(panel && !panel.open, label);
  panel.querySelector(':scope > summary').click();
  assert.ok(panel.open && !panel.closest('details:not([open]),[hidden]'), label);
}

function question(box, q, inIndex) {
  assert.equal(box.querySelector(':scope > p').textContent, q.prompt, q.id);
  assert.deepEqual(all(box, 'ol li').map(li => li.textContent), q.options || [], q.id);
  const image = box.querySelector('img');
  assert.equal(image?.src, q.image, q.id);
  if (image) assert.equal(image.alt, q.caption, q.id);
  const answer = box.querySelector('details');
  open(answer, q.id);
  if (inIndex) {
    assert.equal(answer.querySelector('strong').textContent, q.answer, q.id);
    assert.equal(answer.querySelector('.note').textContent, q.id);
    assert.equal(answer.querySelector('p').textContent, q.feedback, q.id);
  } else {
    assert.equal(box.dataset.question, q.id);
    assert.deepEqual(all(answer, 'p').map(p => p.textContent), [q.answer, q.feedback], q.id);
  }
}

function reader(hosted) {
  const {w, errors} = page(hosted, 'index.html');
  try {
    if (hosted) {
      w.switchView = view => {
        assert.equal(view, 'concepts');
        w.document.getElementById(view).hidden = false;
      };
      w.eval(read('ui/concepts.js'));
      w.eval(read('ui/review.js'));
      const withRecheck = w.eval(read('ui/recheck.js') + '\nwithRecheck;');
      const mount = w.eval(read('ui/sciences.js') + '\nmountScienceConcepts;');
      mount(extra, json('content/concepts.json'), true, json('content/practice/concept-supplement.json'),
        json('content/practice/grade-concepts.json'),
        withRecheck(json('content/standards/r829.json'), json('content/standards/r830.json')));
    }
    const root = w.document.getElementById('concepts');
    assert.ok(!root.hidden);
    const links = all(root, '.concept-head a').filter(a => a.href === new URL(chapter, w.location.href).href);
    assert.equal(links.length, 1);
    assert.ok(links[0].textContent.trim() && !links[0].closest('[hidden]'));
    const select = label => root.querySelector('select[aria-label="' + label + '"]');
    const search = root.querySelector('input[type=search]');
    for (const [id, {card, row}] of examples) {
      const {pair, book, standard, guidance} = extra.lessons[id];
      assert.equal(pair.length, 2, id);
      assert.notEqual(pair[0].id, pair[1].id, id);
      select('学科').value = card.subject;
      select('学段').value = row[2];
      select('例题年级').value = String(row[1]);
      search.value = card.title;
      search.dispatchEvent(new w.Event('input', {bubbles:true}));
      const panel = all(root, '.concept-card').find(el => el.dataset.key === card.subject + '/' + card.title);
      open(panel, id);
      panel.dispatchEvent(new w.Event('toggle'));
      assert.equal(panel.querySelector('.concept-rule').textContent, card.rule, id);
      const task = panel.querySelector('.concept-example');
      assert.equal(task.querySelector('strong').textContent, row[3], id);
      const buttons = all(task, '.concept-exercises button');
      assert.deepEqual(buttons.map(el => el.textContent), ['基础题', '迁移题'], id);
      for (const [i, q] of pair.entries()) {
        if (i) buttons[i].click();
        assert.equal(buttons[i].getAttribute('aria-pressed'), 'true', id);
        question(task.querySelector('.concept-work'), q, false);
      }
      buttons[0].click();
      assert.equal(task.querySelector('.concept-work').dataset.question, pair[0].id);
      assert.ok(!task.querySelector('.concept-answer').open, id);
      const proof = task.querySelector('.concept-proof');
      open(proof, id);
      assert.deepEqual(all(proof, 'a').map(a => a.getAttribute('href')), [book[2], standard[1]], id);
      for (const label of [guidance, standard[3], ...pair.map(q => q.id)]) {
        assert.ok(proof.textContent.includes(label), id);
      }
    }
    assert.deepEqual(errors, []);
  } finally { w.close(); }
}

async function indexPage(hosted) {
  const {w, errors} = page(hosted, chapter);
  const doc = w.document;
  try {
    const form = doc.querySelector('form');
    const search = form.querySelector('[type=search]');
    const [subject, band] = all(form, 'select');
    const previous = doc.getElementById('previous');
    const next = doc.getElementById('next');
    const articles = () => all(doc, 'article');
    const query = text => {
      search.value = text;
      search.dispatchEvent(new w.Event('input', {bubbles:true}));
    };
    function checkPage(entries, start) {
      assert.deepEqual(articles().map(a => a.dataset.ref), entries.slice(start, start+10).map(e => e.ref));
      assert.equal(previous.disabled, start === 0);
      assert.equal(next.disabled, start+10 >= entries.length);
      assert.equal(doc.getElementById('page').textContent,
        (1 + start/10) + ' / ' + Math.ceil(entries.length/10));
      assert.ok(doc.getElementById('status').textContent.includes('共 ' + entries.length + ' 条'));
    }
    checkPage(standards.entries, 0);
    for (const name of subjects) for (const stage of ['初中', '高中']) {
      const entries = standards.entries.filter(e => e.subject === name && e.band === stage);
      assert.ok(entries.length > 10);
      subject.value = name;
      band.value = stage;
      query('');
      checkPage(entries, 0);
      next.click();
      checkPage(entries, 10);
      previous.click();
      checkPage(entries, 0);
      const e = entries[10];
      query(e.pair[1].id);
      const article = articles().find(a => a.dataset.ref === e.ref);
      assert.ok(article && previous.disabled, e.ref);
      assert.equal(article.querySelector('h2').textContent, e.section);
      assert.deepEqual(all(article, 'nav a').map(a => a.getAttribute('href')), e.urls, e.ref);
      const [work, tasks] = all(article, ':scope > details');
      open(work, e.ref);
      assert.equal(work.querySelector('a').getAttribute('href'), e.book[1]);
      const boxes = all(work, 'aside');
      assert.equal(boxes.length, 2);
      for (const [i, q] of e.pair.entries()) {
        assert.equal(boxes[i].querySelector('strong').textContent, i ? '迁移题' : '基础题');
        question(boxes[i], q, true);
      }
      open(tasks, e.ref);
      assert.deepEqual(all(tasks, 'li .note').map(note => note.textContent), e.tasks);
    }
    query('R831-no-such-question');
    assert.equal(articles().length, 0);
    assert.ok(previous.disabled && next.disabled);
    form.querySelector('[type=reset]').click();
    await Promise.resolve();
    checkPage(standards.entries, 0);
    assert.deepEqual(errors, []);
  } finally { w.close(); }
}

(async () => {
  for (const hosted of [false, true]) {
    reader(hosted);
    await indexPage(hosted);
    console.log(hosted ? 'Hosted' : 'Offline', examples.size, 'new pairs, 6 subject and stage filters');
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
