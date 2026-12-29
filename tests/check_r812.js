// NODE_PATH=$PWD/target/R727/main/check-ui/node_modules node tests/check_r812.js
const assert = require('node:assert/strict');
const {execFileSync} = require('node:child_process');
const {readFileSync} = require('node:fs');
const {resolve} = require('node:path');
const {JSDOM, VirtualConsole} = require('jsdom');

const path = file => resolve(__dirname, '..', file);
const read = file => readFileSync(path(file), 'utf8');
const guide = JSON.parse(read('content/textbooks/essential-links.json'));
const {concepts, tasks, links} = guide;
const books = {};
const names = ['数学', '英语', '科学', '物理', '化学', '生物', '地理', '信息科技', '技术与工程'];
const stems = ['math', 'english', 'science', 'physics', 'chemistry', 'biology',
  'geography', 'information-technology', 'technology-engineering'];
const load = stem => JSON.parse(read('content/essentials/' + stem + '.json'));
const expected = {};
for (const [i, name] of names.entries()) {
  books[name] = load(stems[i]);
  for (const card of books[name]) {
    expected[name + '/' + card.title] = card.topics;
    for (const id of card.topics) assert.equal(tasks[id].subject, name, id);
  }
}
assert.deepEqual(concepts, expected);
assert.equal(Object.keys(concepts).length, 215);
assert.equal(Object.keys(tasks).length, 486);
assert.deepEqual(Object.values(concepts).flat().sort(), Object.keys(tasks).sort());
assert.equal(new Set(Object.values(tasks).flatMap(t => [t.basic, t.transfer])).size, 972);
const reviewed = Object.values(tasks).filter(t => t.refs);
assert.equal(reviewed.length, 486);
assert.equal(reviewed.filter(t => t.subject === '英语').length, 59);
assert.equal(reviewed.filter(t => t.subject === '数学').length, 105);
assert.equal(reviewed.flatMap(t => t.refs).length, 839);
assert.equal(reviewed.filter(t => t.status === '复核 · 暂不认定对应').length, 17);
for (const [label, count] of [['两题涉及同一条款', 407], ['两题分条对照', 47],
    ['仅基础题有对应', 6], ['仅迁移题有对应', 9]]) {
  assert.equal(reviewed.filter(t => t.status === '复核 · ' + label).length, count, label);
}
const loop = tasks['tech.locate-the-feedback-sensor-and-disturbance-in-a-control-loop'];
assert.deepEqual(loop.refs.slice(0, 3).map(([label]) => label.match(/第 (\d+) 页/)[1]), ['99','100','101']);
assert.match(loop.refs[1][0], /闭环控制/);
assert.match(tasks['chemistry.pep-organic-isomer-grid'].note, /碳架/);
assert.equal(tasks['physics.displaced-volume'].section, '');
for (const t of reviewed) {
  assert.ok(t.note && t.refs.length && t.status.startsWith('复核 · '), t.title);
  if (!t.section) {
    assert.equal(t.status, '复核 · 暂不认定对应');
    assert.equal(t.refs.length, 1);
    assert.doesNotMatch(t.refs[0][0], /课程标准/);
  }
}
const food = tasks['english.countable-food-quantity'];
assert.match(food.section, /可数名词单复数.*不可数名词/);
assert.match(food.refs[0][1], /#page=141$/);
assert.match(tasks['math.multiplication-distribution'].refs[0][1], /#page=28$/);
assert.match(tasks['math.place-value'].refs[0][1], /#page=21$/);
const eclipse = tasks['science.eclipse-sun-earth-moon-alignment'];
assert.equal(eclipse.grade, 6);
assert.equal(eclipse.section, '');
assert.match(eclipse.note, /四学段/);
assert.match(tasks['it.audit-unequal-errors-and-provide-review'].note, /另设/);

const key = ({from, to}) => from + '>' + to;
const directed = new Map(links.map(link => [key(link), link]));
assert.equal(directed.size, links.length);
assert.equal(directed.get('physics.work-aligned-force>physics.power-work-rate').use, '辅助理解');
const mapChoice = directed.get('geography.map-scale>geography.choose-map-layer-scale-for-task');
assert.equal(mapChoice.use, '辅助理解');
assert.match(mapChoice.reason, /饮水点.*无需先换算实地距离/);
assert.match(directed.get('math.principal-square-root>math.bnu-eight-upper-pair').reason, /81/);
assert.match(directed.get('english.object-pronoun-after-verb>english.inferring-pronoun-reference').reason,
  /介词 with .*动词 hung/);
for (const link of links) {
  assert.notEqual(link.from, link.to);
  const same = tasks[link.from].subject === tasks[link.to].subject;
  assert.equal(link.scope, same ? '同科' : '跨科');
  const uses = same ? ['必要先修', '辅助理解'] : ['必要先修', '方法迁移', '情境拓展'];
  assert.ok(uses.includes(link.use), key(link));
}
const within = links.filter(l => l.scope === '同科');
assert.equal(within.length, 289);
assert.equal(within.filter(l => l.use === '必要先修').length, 99);
assert.equal(within.filter(l => l.use === '辅助理解').length, 190);
assert.equal(links.filter(l => l.scope === '跨科').length, 34);

const all = (root, selector) => Array.from(root.querySelectorAll(selector));
function verifyList(list, ids) {
  const entries = all(list, '.brief-source');
  assert.deepEqual(entries.map(n => n.dataset.task), ids);
  for (const [i, entry] of entries.entries()) {
    const t = tasks[ids[i]];
    assert.equal(entry.querySelector('strong').textContent,
      (i + 1) + '. ' + t.title + ' · ' + t.grade + ' 年级');
    const evidence = entry.querySelector('.brief-link:not([data-from])');
    assert.equal(evidence.querySelector('b').textContent, t.status);
    assert.equal(evidence.querySelector('span')?.textContent || '', t.section);
    assert.deepEqual(all(entry, 'small').map(n => n.textContent),
      [t.note, '基础题 ' + t.basic + '　迁移题 ' + t.transfer].filter(Boolean));
    assert.deepEqual(all(entry, 'a').map(a => {
      assert.equal(a.target, '_blank');
      assert.equal(a.rel, 'noopener noreferrer');
      assert.equal(a.protocol, 'https:');
      return [a.textContent, a.getAttribute('href')];
    }), t.refs || []);
  }
  // An internal edge appears once. An edge between cards appears once on each card.
  const incident = links.filter(l => ids.includes(l.from) || ids.includes(l.to));
  const rows = all(list, '[data-from], [data-to]');
  assert.deepEqual(rows.map(r => key(r.dataset)).sort(), incident.map(key).sort());
  for (const row of rows) {
    const link = directed.get(key(row.dataset));
    const a = tasks[link.from], b = tasks[link.to];
    const owner = row.closest('[data-task]').dataset.task;
    assert.ok(owner === link.from || owner === link.to, key(link));
    assert.equal(row.querySelector('b').textContent, link.scope + ' · ' + link.use);
    const destination = a.subject === b.subject ? b.title : b.subject + ' · ' + b.title;
    assert.equal(row.querySelector('span').textContent, a.subject + ' · ' + a.title + ' → ' + destination);
    assert.equal(row.nextElementSibling.textContent, link.reason);
  }
  return rows.map(row => key(row.dataset));
}

function openCard(card) {
  assert.ok(!card.open && !card.querySelector('.brief-review'));
  card.querySelector('summary').click();
  assert.ok(card.open);
  const win = card.ownerDocument.defaultView;
  card.dispatchEvent(new win.Event('toggle'));
  const buttons = all(card, '.brief-review button');
  assert.equal(buttons.length, 1);
  const button = buttons[0], list = button.parentElement.nextElementSibling;
  function checkState(open) {
    assert.equal(button.textContent, open ? '收起课标与关联' : '查课标与关联');
    assert.equal(button.getAttribute('aria-expanded'), String(open));
    assert.equal(list.hidden, !open);
  }
  checkState(false);
  assert.equal(list.childElementCount, 0);
  button.click();
  checkState(true);
  const ids = concepts[card.dataset.concept];
  const shown = verifyList(list, ids);
  return {shown, close() {
    button.click();
    checkState(false);
    card.dispatchEvent(new win.Event('toggle'));
    assert.equal(all(card, '.brief-review').length, 1);
    button.click();
    checkState(true);
    assert.deepEqual(verifyList(list, ids), shown);
    button.click();
    checkState(false);
    card.querySelector('summary').click();
    assert.ok(!card.open);
  }};
}

function verify(window, hosted) {
  const root = window.document.getElementById('essentials');
  const select = sel => all(root, sel);
  const cards = new Set(), seenLinks = new Set(), seenTasks = new Set();
  const subjects = select('.brief-subjects button');
  assert.deepEqual(subjects.map(n => n.textContent), names);
  for (const subject of subjects) {
    subject.click();
    for (const group of select('.brief-groups button')) {
      group.click();
      for (const card of select('details')) {
        const id = subject.textContent + '/' + card.querySelector('summary strong').textContent;
        assert.equal(card.dataset.concept, id);
        assert.ok(!cards.has(id), id);
        cards.add(id);
        assert.deepEqual(all(card, 'button[data-key]').map(b => b.dataset.key),
          hosted ? concepts[id] : []);
        const panel = openCard(card);
        for (const edge of panel.shown) seenLinks.add(edge);
        for (const entry of all(card, '.brief-review [data-task]')) {
          assert.ok(!seenTasks.has(entry.dataset.task));
          seenTasks.add(entry.dataset.task);
        }
        panel.close();
      }
    }
  }
  assert.deepEqual(cards, new Set(Object.keys(concepts)));
  assert.deepEqual(seenTasks, new Set(Object.keys(tasks)));
  assert.deepEqual(seenLinks, new Set(directed.keys()));

  // The same title exists in two subjects and two stages. Keep both panels open,
  // then filter while one is still expanded and check the newly rendered card.
  const search = root.querySelector('input'), stage = root.querySelector('select');
  search.value = '潮汐';
  search.dispatchEvent(new window.Event('input'));
  const find = id => select('details').find(c => c.dataset.concept === id);
  const primary = find('科学/潮汐'), senior = find('地理/潮汐');
  const first = openCard(primary);
  openCard(senior);
  first.close();
  assert.equal(senior.querySelector('.brief-review button').getAttribute('aria-expanded'), 'true');
  for (const [band, id] of [['小学', '科学/潮汐'], ['高中', '地理/潮汐']]) {
    stage.value = band;
    stage.dispatchEvent(new window.Event('change'));
    assert.equal(select('.brief-review').length, 0);
    assert.deepEqual(select('details').filter(c => c.querySelector('summary strong').textContent === '潮汐')
      .map(c => c.dataset.concept), [id]);
    openCard(find(id)).close();
  }
  console.log(hosted ? 'UI' : 'R812 ZIP', cards.size, 'cards,', seenTasks.size,
    'tasks,', seenLinks.size, 'directed links and stage filters OK');
}

function run(hosted, html) {
  const errors = [];
  const virtualConsole = new VirtualConsole().on('jsdomError', e => errors.push(e.message));
  const {window} = new JSDOM(html, {runScripts: hosted ? 'outside-only' : 'dangerously', virtualConsole});
  try {
    if (hosted) {
      window.switchView = view => assert.equal(view, 'essentials');
      for (const file of ['essentials', 'essential-pages', 'essential-review']) {
        window.eval(read('ui/' + file + '.js'));
      }
      window.mountEssentials(books, load('relations'), true);
      window.mountPageSources(JSON.parse(read('content/textbooks/essential-sources.json')));
      window.mountPracticeReview(guide);
    }
    assert.deepEqual(errors, []);
    verify(window, hosted);
    assert.deepEqual(errors, []);
  } finally {
    window.close();
  }
}

run(true, '<button data-view="essentials"></button><main id="essentials"></main>');
const offline = execFileSync(process.env.PYTHON || 'python3', ['-c',
  'from zipfile import ZipFile; import sys; z=ZipFile(sys.argv[1]); assert z.namelist()==["index.html"]; sys.stdout.buffer.write(z.read("index.html"))',
  path('handoff/R812/Knowhow-R812.zip')], {encoding: 'utf8', maxBuffer: 4 * 1024 * 1024});
run(false, offline);
