// Verify both kinds of science material in the live picker code, using the real chapter data.
'use strict';
const assert = require('node:assert/strict');
const {readFileSync} = require('node:fs');
const {join} = require('node:path');
const {JSDOM} = require('jsdom');
const read = path => readFileSync(join(__dirname, '..', path), 'utf8');
const pages = JSON.parse(read('content/textbooks/science-pages.json'));
const records = JSON.parse(read('handoff/R792/pages.json'));
const {topics} = JSON.parse(read('content/subjects/science.json'));
const {window} = new JSDOM(read('ui/index.html'), {url:'https://localhost/', runScripts:'outside-only'});
const find = selector => window.document.querySelector(selector);

async function check() {
  let detail, selected;
  window.HTMLCanvasElement.prototype.getContext = () => ({});
  window.fetch = async url => {
    const path = url.split('?')[0];
    const data = {
      '/api/coverage': {subjects:{科学:1}},
      '/api/topics': {items:[], total:0},
      '/api/facets': {unit:[], edition:[], volume:[]},
      '/api/topics/probe': detail,
      '/api/topics/probe/graph': {nodes:[detail?.topic], links:[]},
    }[path];
    assert.ok(data, path);
    return {ok:true, json:async () => data};
  };
  window.eval(read('ui/app.js'));
  await new Promise(resolve => setImmediate(resolve));
  window.showStart = cfg => { selected = cfg.page; };
  const mixed = [];
  for (const row of records) {
    const topic = topics.find(t => t.id === row.topic);
    const practice_pages = topic.editions.flatMap((e,i) =>
      (i === row.index || (pages[e.reference] && e.diagnostic_questions)) ? [i] : []);
    detail = {topic, practice_pages, science_pages:pages, source:{label:'课程标准',url:'/'}, sample_questions:[]};
    await window.select('probe', false);
    const picker = find('.curriculum-picker');
    assert.equal(picker.querySelector('h3').textContent, '按科学课标练习');
    const note = picker.querySelector('.meta');
    assert.deepEqual(Array.from(note.querySelectorAll('a'), a => a.href), [row.reference]);
    assert.ok(note.textContent.includes(row.location));
    assert.equal(note.textContent.includes('八年级拓展题') || note.textContent.includes('8年级拓展题'), !row.direct);
    assert.equal(picker.querySelectorAll('select')[1].value, '0');
    picker.querySelector('button').click();
    assert.equal(selected.topic, row.topic);
    assert.equal(selected.reference, row.reference);
    assert.equal(selected.grade, row.grade);
    assert.equal(selected.chapter, row.chapter);
    assert.deepEqual(selected.diagnostic_questions, row.questions);
    const other = find('.page-picker:not(.curriculum-picker)');
    assert.equal(!!other, practice_pages.length > 1);
    if (other) {
      mixed.push(row.id);
      assert.equal(other.querySelector('h3').textContent, '按教材页练习');
      assert.ok(!other.textContent.includes(row.name));
      const entry = topic.editions[practice_pages.find(i => i !== row.index)];
      await window.select('probe', false, window.practiceKey('page', entry, entry.grade));
      assert.ok(!find('.curriculum-picker'));
      assert.ok(find('.page-picker .meta').textContent.includes('整册 PDF'));
    }
    const active = topic.editions[row.index];
    await window.select('probe', false, window.practiceKey('page', active, active.grade));
    assert.ok(find('.curriculum-picker'));
    assert.ok(!find('.page-picker:not(.curriculum-picker)'));
    const grade = find('#filters [name=grade]');
    grade.value = String(row.direct ? row.grade + 1 : row.topic_grade);
    assert.ok(grade.value);
    await window.select('probe', false);
    assert.ok(!find('.curriculum-picker'));
    grade.value = '';
  }
  assert.equal(records.length, 31);
  assert.ok(mixed.length > 0);
  console.log('R792 OK · 31 curriculum selectors,', mixed.length, 'topics with separate book pickers');
}

check().catch(error => {console.error(error); process.exitCode = 1;}).finally(() => window.close());
