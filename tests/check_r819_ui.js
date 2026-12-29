// Exercise the library, page picker and diagnosis request offline. Mock only HTTP.
'use strict';
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { JSDOM } = require('jsdom');
const read = path => readFileSync(join(__dirname, '..', path), 'utf8');
const data = path => JSON.parse(read(path + '.json'));
const notes = data('content/textbooks/lesson-notes');
const pages = data('content/textbooks/it-pages');
const focus = data('handoff/R819/it').filter(row => row.id);
const topics = new Map(), questions = new Map();
for (const subject of ['information-technology', 'information-technology-senior', 'geography']) {
  const bank = data('content/subjects/' + subject);
  for (const t of bank.topics) if (notes[t.id]) topics.set(t.id, t);
  for (const q of bank.questions) if (notes[q.topic]) questions.set(q.id, q);
}
const { window: w } = new JSDOM(read('ui/index.html'), { url: 'https://localhost/', runScripts: 'outside-only' });
const find = selector => w.document.querySelector(selector);
const tick = () => new Promise(resolve => setImmediate(resolve));
const card = find('#detail');
const posted = [];
let detail;

function response(topic) {
  const lesson_readings = {}, practice_pages = [], it_pages = {};
  for (const [i, {previous, title, note, links}] of Object.entries(notes[topic.id])) {
    assert.deepEqual(topic.editions[i], previous, topic.id + ':' + i);
    lesson_readings[i] = {title, note, links};
  }
  topic.editions.forEach((e, i) => {
    if (pages[e.reference]) it_pages[i] = pages[e.reference];
    if (e.diagnostic_questions?.length && /(?:\/transcode\/image\/\d+\.jpg|#page=\d+)$/.test(e.reference))
      practice_pages.push(i);
  });
  return {topic, lesson_readings, practice_pages, it_pages, practice_sections: [],
    sample_questions: [], source: {label: '课标', url: '/'}};
}

w.HTMLCanvasElement.prototype.getContext = () => ({});
w.localStorage.setItem('jenny-knowledge-learner', 'reader');
w.fetch = async (path, options) => {
  if (options.method === 'POST') {
    assert.equal(path, '/api/learners/reader/diagnoses');
    const body = JSON.parse(options.body);
    posted.push(body);
    const {topic, prompt, options: choices} = questions.get(body.page.diagnostic_questions[0]);
    return {ok: true, json: async () => ({names: {}, report: {answered: 0, budget: 2},
      next: {topic, prompt, options: choices}})};
  }
  const base = '/api/topics/' + detail?.topic.id;
  const value = {
    '/api/coverage': {subjects: {信息科技: 1, 地理: 1}},
    '/api/topics': {items: [], total: 0},
    '/api/facets': {unit: [], edition: [], volume: []},
    [base]: detail,
    [base + '/graph']: {nodes: [detail?.topic], links: []},
  }[path.split('?')[0]];
  assert.ok(value, path);
  return {ok: true, json: async () => value};
};

function checkReading(after, expected, tag) {
  const box = after.nextElementSibling;
  assert.equal(Boolean(box?.matches('details.source-supplement')), Boolean(expected), tag);
  if (!expected) return;
  assert.equal(box.open, false, tag);
  assert.equal(box.dataset.code, undefined, tag);
  const summary = box.querySelector('summary');
  assert.equal(summary.textContent, expected.title, tag);
  summary.click();
  assert.ok(box.open, tag);
  assert.equal(box.querySelector('.source-reading p')?.textContent || '', expected.note, tag);
  assert.equal(box.querySelector('button, input, select, form'), null, tag);
  const anchors = [...box.querySelectorAll('.source-reading a')];
  assert.deepEqual(anchors.map(a => ({label: a.textContent, url: a.getAttribute('href')})), expected.links, tag);
  for (const a of anchors) {
    assert.equal(a.protocol, 'https:', tag);
    assert.equal(a.target, '_blank', tag);
    assert.ok(a.relList.contains('noopener') && a.relList.contains('noreferrer'), tag);
  }
  summary.click();
  assert.equal(box.open, false, tag);
}

function checkPicker(box, e, reading) {
  const meta = box.querySelector('.meta');
  assert.equal(meta.querySelector('a').getAttribute('href'), e.reference);
  assert.ok(meta.textContent.includes(e.location), e.chapter);
  assert.equal(box.querySelectorAll('.source-supplement').length, reading ? 1 : 0);
  checkReading(meta, reading, e.chapter);
}

async function start(box, topic, e) {
  const count = posted.length;
  const start = box.querySelector('button.primary');
  assert.ok(!start.disabled);
  start.click();
  await tick();
  assert.ok(find('#quiz .meta').textContent.includes(e.location));
  find('#quiz .actions button.primary').click();
  await tick();
  assert.ok(find('#notice').hidden, find('#notice').textContent);
  assert.equal(posted.length, count + 1);
  assert.deepEqual(posted[count], {budget: 2, page: {topic: topic.id, grade: e.grade, edition: e.name,
    volume: e.volume, unit: e.unit, chapter: e.chapter, reference: e.reference,
    diagnostic_questions: e.diagnostic_questions}});
  assert.equal(find('#quiz .question').textContent, questions.get(e.diagnostic_questions[0]).prompt);
  find('[data-view=library]').click();
}

async function openPractice(topic, index) {
  const e = topic.editions[index];
  await w.select(topic.id, false, w.practiceKey('page', e, e.grade));
  const picked = card.querySelector('.page-picker');
  checkPicker(picked, e, notes[topic.id][index]);
  await start(picked, topic, e);
}

async function check() {
  assert.deepEqual(focus.map(r => r.id).sort(), ['IT054', 'IT056', 'IT081', 'IT085', 'IT114', 'IT118']);
  assert.equal(topics.size, Object.keys(notes).length);
  w.eval(read('ui/app.js'));
  await tick();
  let readings = 0, geography = 0, switches = 0;
  for (const topic of topics.values()) {
    detail = response(topic);
    const group = notes[topic.id];
    await w.select(topic.id, false);
    const sources = [...card.querySelectorAll(':scope > p.source')].slice(1);
    assert.equal(sources.length, topic.editions.length, topic.id);
    assert.equal(card.querySelectorAll(':scope > details.source-supplement').length, Object.keys(group).length);
    for (const [i, e] of topic.editions.entries()) {
      const tag = topic.id + ':' + i;
      const refs = Array.from(sources[i].querySelectorAll('a'), a => a.getAttribute('href'));
      assert.ok(refs.includes(e.reference), tag);
      if (e.reader) assert.ok(refs.includes(e.reader), tag);
      checkReading(sources[i], group[i], tag);
    }
    readings += Object.keys(group).length;
    if (topic.subject === '地理') {
      // The web chapter is read-only. A matching short title exists on
      // a different PDF with its own question pair and no lesson notes.
      const [chapter] = topic.editions;
      assert.ok(!chapter.diagnostic_questions?.length);
      const index = detail.practice_pages.find(i => topic.editions[i].chapter === chapter.chapter);
      assert.ok(index > 0 && topic.editions[index].reference !== chapter.reference);
      await openPractice(topic, index);
      geography++;
    }
    const row = focus.find(r => r.topic === topic.id);
    if (!row) {
      assert.equal(card.querySelector('.page-picker .source-supplement'), null, topic.id);
      continue;
    }
    const e = topic.editions[row.index], reading = group[row.index];
    assert.ok(reading.note.includes(row.note), row.id);
    const box = card.querySelector('.page-picker');
    checkPicker(box, e, reading);
    // IT054 and IT081 have another book with its own questions. For IT081
    // the other book's practice and reading even share the same scan URL.
    const other = detail.practice_pages.find(i => i !== row.index);
    if (other !== undefined) {
      const book = box.querySelector('select');
      const selectBook = i => {
        book.selectedIndex = i;
        book.dispatchEvent(new w.Event('change'));
      };
      assert.equal(book.options.length, 2);
      selectBook(1);
      checkPicker(box, topic.editions[other], undefined);
      await start(box, topic, topic.editions[other]);
      selectBook(0);
      checkPicker(box, e, reading);
      switches++;
    }
    await openPractice(topic, row.index);
  }
  // A bookmark for a reading must not silently pick a neighbouring exercise.
  let rejected = 0;
  for (const topic of topics.values()) {
    detail = response(topic);
    for (const {previous: e} of Object.values(notes[topic.id])) {
      if (e.diagnostic_questions?.length) continue;
      const key = w.practiceKey('page', {...e, diagnostic_questions: []}, e.grade ?? topic.grade);
      await w.select(topic.id, false, key);
      assert.equal(card.querySelector('.page-picker'), null, topic.id);
      assert.match(card.textContent, /练习链接与当前教材记录不符/, topic.id);
      rejected++;
    }
  }
  assert.deepEqual([readings, geography, rejected, switches, posted.length], [301, 2, 295, 2, 10]);
  console.log('R819:', topics.size, 'topics,', readings, 'readings,', rejected, 'read-only,',
    switches, 'book switches and', posted.length, 'exact page requests OK');
}

check().catch(error => { console.error(error); process.exitCode = 1; }).finally(() => w.close());
