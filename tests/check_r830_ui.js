// Check the five routes from the reader to the supplementary exercises.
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
const compact = text => text.replace(/\s+/g, '');
const core = json('content/concepts.json');
const supplement = json('content/practice/concept-supplement.json');
const grades = json('content/practice/grade-concepts.json');
const audit = json('content/standards/r829.json');
const revision = json('content/standards/r830.json');
const expected = {
  'ru.pep7a-review-follow-order-of-the-russian-alphabet': 'alphabet',
  'science.gear-drive-speed-count-mesh': 'gear',
  'es.use-spanish-greeting-and-self-introduction': 'hello',
  'es.match-colour-word-to-a-labelled-object': 'objects',
  'es.follow-spanish-pictorial-signs-for-place': 'doors'
};
const tasks = Object.entries(expected);
assert.deepEqual(new Set(Object.keys(revision.review)), new Set(Object.keys(expected)));
const examples = new Map();
for (const card of [...core.cards, ...supplement.cards]) {
  for (const row of card.examples) examples.set(row[0], {card, row});
}
const chapter = 'review-r830.html';
function unpack(name) {
  return execFileSync(process.env.PYTHON || 'python3', ['-B', '-c',
    'import sys,zipfile;sys.stdout.buffer.write(zipfile.ZipFile(sys.argv[1]).read(sys.argv[2]))',
    file('handoff/R830/Knowhow-R830.zip'), name], {encoding:'utf8', maxBuffer:32*1024*1024});
}

function checkChapter() {
  const dom = new JSDOM(unpack(chapter), {url:'file:///' + chapter});
  const doc = dom.window.document;
  try {
    const articles = all(doc, 'article');
    assert.equal(articles.length, tasks.length);
    assert.deepEqual(new Set(articles.map(a => a.id)), new Set(Object.values(expected)));
    assert.equal(all(doc, 'img').length, 2);
    for (const [id, slug] of tasks) {
      const article = doc.getElementById(slug);
      assert.ok(articles.includes(article), slug);
      const {prompt, answer} = revision.review[id].activity;
      assert.ok(compact(article.textContent).includes(compact(prompt)), slug);
      const panel = all(article, 'details').find(el => compact(el.textContent).includes(compact(answer)));
      assert.ok(panel && !panel.open, slug);
      const summary = panel.querySelector(':scope > summary');
      assert.ok(summary?.textContent.trim(), slug);
      summary.click();
      assert.ok(panel.open && !panel.closest('[hidden], details:not([open])'), slug);
      summary.click();
      assert.ok(!panel.open, slug);
      if (slug !== 'objects' && slug !== 'doors') continue;
      const img = article.querySelector('img');
      assert.ok(img?.alt.trim(), slug);
      const prefix = 'data:image/svg+xml;base64,';
      assert.ok(img.src.startsWith(prefix), slug);
      const svg = Buffer.from(img.src.slice(prefix.length), 'base64').toString('utf8');
      assert.equal(svg.trim(), read('handoff/R830/' + slug + '.svg').trim(), slug);
      const parsed = new dom.window.DOMParser().parseFromString(svg, 'image/svg+xml');
      assert.equal(parsed.documentElement.localName, 'svg', slug);
      assert.equal(parsed.querySelector('script, foreignObject, parsererror'), null);
    }
    return new Set(articles.map(a => a.id));
  } finally { dom.window.close(); }
}

const anchors = checkChapter();
function verify(hosted) {
  const errors = [];
  const virtualConsole = new VirtualConsole();
  virtualConsole.on('jsdomError', e => errors.push(e.message));
  const dom = new JSDOM(hosted ? read('ui/index.html') : unpack('index.html'), {
    url: hosted ? 'http://localhost/' : 'file:///index.html',
    virtualConsole, runScripts: hosted ? 'outside-only' : 'dangerously'
  });
  const w = dom.window;
  try {
    if (hosted) {
      w.switchView = view => {
        assert.equal(view, 'concepts');
        w.document.getElementById(view).hidden = false;
      };
      w.eval(read('ui/concepts.js'));
      const mount = w.eval(read('ui/review.js') + '\nmountReviewedConcepts;');
      const withRecheck = w.eval(read('ui/recheck.js') + '\nwithRecheck;');
      mount(core, true, supplement, grades, withRecheck(json('content/standards/r829.json'), revision));
    }
    assert.deepEqual(errors, []);
    const root = w.document.getElementById('concepts');
    assert.ok(!root.hidden);
    const select = name => root.querySelector('select[aria-label="' + name + '"]');
    const search = root.querySelector('input[type=search]');
    for (const [id, slug] of tasks) {
      assert.equal(revision.review[id].slug, slug);
      const {card, row} = examples.get(id);
      select('学科').value = card.subject;
      select('学段').value = row[2];
      select('例题年级').value = String(row[1]);
      search.value = card.title;
      search.dispatchEvent(new w.Event('input', {bubbles:true}));
      const panel = all(root, '.concept-card').find(el => el.dataset.key === card.subject + '/' + card.title);
      assert.ok(panel, id);
      panel.querySelector('summary').click();
      panel.dispatchEvent(new w.Event('toggle'));
      const task = panel.querySelector('.concept-example');
      assert.equal(task.querySelector('strong').textContent, row[3], id);
      const buttons = all(task, '.concept-exercises button');
      const pair = audit.review[id].pair;
      assert.equal(pair.length, 2);
      for (const [i, q] of pair.entries()) {
        buttons[i].click();
        const work = task.querySelector('.concept-work');
        assert.equal(work.dataset.question, q.id, id);
        assert.ok(all(work, ':scope > p').some(p => p.textContent === q.prompt), q.id);
        assert.deepEqual(all(work, 'li').map(el => el.textContent), q.options, q.id);
        const answer = work.querySelector('details');
        assert.ok(!answer.open, q.id);
        answer.querySelector('summary').click();
        assert.ok(answer.open, q.id);
        assert.equal(answer.querySelector('p').textContent,
          String.fromCharCode(65 + q.correct) + ' · ' + q.options[q.correct], q.id);
      }
      const links = all(task, '.concept-proof details a').filter(a => a.pathname.endsWith('/' + chapter));
      assert.equal(links.length, 1, id);
      const [link] = links;
      const proof = link.closest('.concept-proof');
      const checks = link.closest('details');
      assert.notEqual(proof, checks);
      for (const block of [proof, checks]) {
        if (!block.open) block.querySelector(':scope > summary').click();
        assert.ok(block.open, id);
      }
      const status = all(proof, ':scope > p').find(p => p.textContent.startsWith('原题登记情况'));
      assert.match(status.textContent, /未直接登记|未登记|暂缓/, id);
      assert.ok(link.textContent.trim() && !link.closest('[hidden], details:not([open])'), id);
      assert.equal(link.href, new URL(chapter + '#' + slug, w.location.href).href, id);
      assert.ok(anchors.has(link.hash.slice(1)), id);
    }
    assert.deepEqual(errors, []);
    console.log(hosted ? 'Hosted' : 'Offline', '5 exercise links, 10 original questions, 5 deferred reviews');
  } finally { w.close(); }
}
verify(false);
verify(true);
console.log('Supplement: 5 articles with answers, 2 embedded diagrams');
