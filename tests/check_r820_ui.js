// Run the real library and page picker against a small offline topic API.
'use strict';
const assert = require('node:assert/strict');
const {readFileSync} = require('node:fs');
const {join} = require('node:path');
const {JSDOM} = require('jsdom');
const read = path => readFileSync(join(__dirname, '..', path), 'utf8');
const companions = JSON.parse(read('content/textbooks/companion-pages.json'));
const ranges = {...JSON.parse(read('content/textbooks/reading-ranges.json')), ...companions};
const {window: w} = new JSDOM(read('ui/index.html'), {url: 'https://localhost/', runScripts: 'outside-only'});
const find = s => w.document.querySelector(s);
const tick = () => new Promise(resolve => setImmediate(resolve));
const dam = 'geography.dujiangyan-irrigation-diversion-sediment-and-downstream-use';
const port = 'geography.shanghai-industrial-transition-evidence-and-value-chain-upgrading';
const ac = 'physics.count-current-direction-changes-from-complete-ac-cycles';
const station = 'geography.field-station-id-map-position-photo-and-field-book-link';
const specimen = 'geography.field-materials-sampling-permission-coding-and-origin-trace';
const terrace = 'geography.river-terrace-relative-sequence-deposits-surface-and-incision';
const ethics = 'biology.biotech-ethics-benefits-burdens-and-fair-access';
// Page permissions come from the topic API, independently of linked readings and question IDs.
const permitted = {
  [dam]: [2, 3], [port]: [1, 2], [ac]: [0, 1, 2, 3],
  'science.ruler-offset-endpoint-length': [0], 'science.land-water-heating-rate-model': [0],
  'science.count-equal-tiles-to-measure-length': [1], 'science.diagram-flowchart-decision': [2],
  [station]: [1], [specimen]: [], [terrace]: [], [ethics]: [],
};
const companionPages = {
  [station]: {0: [[352, 12]]}, [specimen]: {1: [[355, 15]]}, [terrace]: {0: [[143, 151]]},
  [ethics]: {0: [[77, 4], [78, 5]], 2: [[77, 4], [78, 5]]},
};
const fixtures = new Map(), prompts = new Map(), posted = [];
for (const subject of ['geography', 'physics', 'science', 'biology']) {
  const bank = JSON.parse(read('content/subjects/' + subject + '.json'));
  for (const topic of bank.topics.filter(t => permitted[t.id])) {
    const lesson_readings = {};
    for (const [i, {previous, ...reading}] of Object.entries(ranges[topic.id])) {
      assert.deepEqual(previous, topic.editions[i]);
      lesson_readings[i] = reading;
    }
    fixtures.set('/api/topics/' + topic.id, {topic, lesson_readings, practice_pages: permitted[topic.id],
      practice_sections: [], sample_questions: [], source: {label: '课标', url: '/'}});
    fixtures.set('/api/topics/' + topic.id + '/graph', {nodes: [topic], links: []});
  }
  for (const q of bank.questions) if (q.topic === ac) prompts.set(q.id, q);
}
fixtures.set('/api/coverage', {subjects: {地理: 5, 物理: 1, 科学: 4, 生物: 1}});
fixtures.set('/api/topics', {items: [], total: 0});
fixtures.set('/api/facets', {unit: [], volume: [], edition: []});
w.HTMLCanvasElement.prototype.getContext = () => ({});
w.localStorage.setItem('jenny-knowledge-learner', 'reader');
w.fetch = async (path, options) => {
  if (options.method === 'POST') {
    assert.equal(path, '/api/learners/reader/diagnoses');
    const body = JSON.parse(options.body);
    posted.push(body);
    const {topic, prompt, options: choices} = prompts.get(body.page.diagnostic_questions[0]);
    const next = {topic, prompt, options: choices};
    return {ok: true, json: async () => ({next, names: {}, report: {answered: 0, budget: 2}})};
  }
  const item = fixtures.get(path.split('?')[0]);
  assert.ok(item, path);
  return {ok: true, json: async () => item};
};

function checkBox(box, row) {
  assert.ok(box.matches('details.source-supplement') && !box.open);
  assert.equal(box.querySelector('summary').textContent, row.title);
  box.querySelector('summary').click();
  assert.ok(box.open);
  assert.equal(box.querySelector('p')?.textContent || '', row.note);
  assert.equal(box.querySelector('button,select,input,form'), null);
  const links = [...box.querySelectorAll('a')];
  assert.deepEqual(links.map(a => ({label: a.textContent, url: a.getAttribute('href')})), row.links);
  assert.ok(links.every(a => a.protocol === 'https:' && a.target === '_blank' &&
    a.relList.contains('noopener') && a.relList.contains('noreferrer')));
  return links;
}

async function check() {
  w.eval(read('ui/app.js'));
  await tick();
  let rejected = 0, companionsChecked = 0;
  for (const id of Object.keys(permitted)) {
    await w.select(id, false);
    const editions = fixtures.get('/api/topics/' + id).topic.editions;
    const sources = [...find('#detail').querySelectorAll(':scope > p.source')].slice(1);
    assert.equal(Boolean(find('.page-picker')), Boolean(permitted[id].length), id);
    if (id === station) assert.equal(find('.page-picker .meta a').href, editions[1].reference);
    const denied = [];
    for (const [k, row] of Object.entries(ranges[id])) {
      const links = checkBox(sources[k].nextElementSibling, row);
      const pdf = links.map(a => a.hash);
      if (id === dam) {
        assert.deepEqual(pdf, ['#page=87', '#page=88', '#page=89', '#page=55']);
        assert.match(links[3].textContent, /八年级下册.*50 页/);
        assert.equal(links[3].href, editions[0].reference);
      } else if (id === port) {
        assert.deepEqual(pdf, ['#page=57', '#page=59', '#page=60']);
        assert.match(links[2].textContent, /相邻页定位.*55 页/);
      } else if (id === ac) {
        assert.deepEqual(pdf, k < 2 ? ['#page=178', '#page=176'] : ['#page=149', '#page=147']);
        assert.deepEqual(links.map(a => Number(a.textContent.match(/印刷第 (\d+) 页/)[1])),
          k < 2 ? [171, 169] : [142, 140]);
        assert.equal(links[0].origin + links[0].pathname, links[1].origin + links[1].pathname);
      } else if (companions[id]) {
        assert.deepEqual(links.map(a => [Number(a.textContent.match(/印刷第 (\d+) 页/)[1]),
          Number(a.hash.slice('#page='.length))]), companionPages[id][k]);
        assert.ok([...sources[k].querySelectorAll('a')].some(a => a.href === row.previous.reference));
        assert.ok(links.every(a => !editions.some(e => e.reference === a.href)));
        if (id === terrace) {
          assert.match(links[0].href, /type=print_pdf#page=151$/);
          assert.match(editions[5].reference, /type=pdf#page=155$/);
        }
        companionsChecked++;
      }
      if (!permitted[id].includes(Number(k))) denied.push(row.previous);
    }
    if (id !== ac) assert.equal(find('.page-picker .source-supplement'), null);
    for (const entry of denied) {
      const key = w.practiceKey('page', {diagnostic_questions: [], ...entry}, entry.grade);
      await w.select(id, false, key);
      assert.equal(find('.page-picker'), null, id);
      assert.match(find('#detail').textContent, /练习链接与当前教材记录不符/);
      rejected++;
    }
  }
  assert.equal(companionsChecked, 5);
  assert.equal(rejected, 11);
  assert.equal(posted.length, 0);
  await w.select(ac, false);
  const book = find('.page-picker select');
  assert.equal(book.options.length, 2);
  for (const i of [2, 0]) {
    book.selectedIndex = i / 2;
    book.dispatchEvent(new w.Event('change'));
    const row = ranges[ac][i], e = row.previous;
    assert.equal(w.document.querySelectorAll('.page-picker .source-supplement').length, 1);
    checkBox(find('.page-picker .source-supplement'), row);
    find('.page-picker button.primary').click();
    await tick();
    find('#quiz .actions button.primary').click();
    await tick();
    assert.deepEqual(posted.at(-1), {budget: 2, page: {topic: ac, grade: e.grade, edition: e.name,
      volume: e.volume, unit: e.unit, chapter: e.chapter, reference: e.reference,
      diagnostic_questions: e.diagnostic_questions}});
    assert.equal(find('#quiz .question').textContent, prompts.get(e.diagnostic_questions[0]).prompt);
    find('[data-view=library]').click();
  }
  assert.equal(posted.length, 2);
  console.log('R820–821: cross-volume and nonconsecutive pages, AC switches, 5 companions and 11 read-only links OK');
}

check().catch(error => { console.error(error); process.exitCode = 1; }).finally(() => w.close());
