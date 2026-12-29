// Run with node and jsdom. All fetch responses are local.
'use strict';
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { JSDOM } = require('jsdom');

const read = path => readFileSync(join(__dirname, '..', path), 'utf8');
const pages = JSON.parse(read('content/textbooks/science-pages.json'));
const { topics } = JSON.parse(read('content/subjects/science.json'));
const { window } = new JSDOM(read('ui/index.html'), { url: 'https://localhost/', runScripts: 'outside-only' });
const find = selector => window.document.querySelector(selector);
const links = parent => Array.from(parent.querySelectorAll('a'), a => a.href);
const tick = () => new Promise(resolve => setImmediate(resolve));

async function check() {
  let detail, copied;
  window.navigator.clipboard = { writeText: async value => { copied = value; } };
  window.HTMLCanvasElement.prototype.getContext = () => ({});
  window.fetch = async url => {
    const path = url.split('?')[0];
    const data = {
      '/api/coverage': { subjects: { 科学: 1 } },
      '/api/topics': { items: [], total: 0 },
      '/api/facets': { unit: [], edition: [], volume: [] },
      '/api/topics/probe': detail,
      '/api/topics/probe/graph': { nodes: [detail?.topic], links: [] },
    }[path];
    assert.ok(data, path);
    return { ok: true, json: async () => data };
  };
  window.eval(read('ui/app.js'));
  await tick();
  async function show(editions, science_pages, subject = '科学', pick = null) {
    const topic = { id: 'probe', title: '读图', grade: 5, subject, editions };
    detail = { topic, science_pages, practice_pages: editions.map((_, i) => i),
      source: { label: '教材', url: '/' }, sample_questions: [] };
    await window.select('probe', false, pick);
    return find('#detail .page-picker + .source');
  }

  const pair = topics.find(t => t.id === 'science.floating-object-shape').editions
    .filter(e => e.reference.endsWith('/image/50.jpg'));
  assert.equal(pair.length, 2);
  assert.notEqual(pair[0].chapter, pair[1].chapter);
  const [first] = pair;
  const page = pages[first.reference];
  const table = { [first.reference]: page };
  const options = () => find('.page-picker label + label select').options;
  const note = () => find('.page-picker .meta');
  const source = await show(pair, table);
  assert.equal(options().length, 1);
  assert.deepEqual(links(source), [first.reader, first.reference, page.url]);
  assert.deepEqual(links(note()), [first.reference, page.url]);
  for (const parent of [source, note()]) {
    const pdf = parent.querySelector('strong').parentElement;
    assert.equal(pdf.referrerPolicy, 'no-referrer');
    assert.equal(pdf.textContent, '整册 PDF 第 50 页');
    assert.match(parent.textContent, /印刷第45页/);
  }
  source.querySelector('button').click();
  await tick();
  assert.equal(copied, first.reference);

  // Both aliases remain addressable even when only one menu item is shown.
  let submitted;
  window.showStart = config => { submitted = config.page; };
  for (const entry of pair) {
    const pick = window.practiceKey('page', entry, entry.grade);
    await show(pair, table, '科学', pick);
    assert.equal(options().length, 1);
    find('.page-picker button').click();
    assert.equal(submitted.chapter, entry.chapter);
    assert.equal(submitted.reference, entry.reference);
    assert.deepEqual(submitted.diagnostic_questions, entry.diagnostic_questions);
  }
  const other = { ...first, diagnostic_questions: ['other.a', 'other.b'] };
  await show([...pair, other], table);
  assert.equal(options().length, 3); // prompt and two distinct pairs

  const existing = topics.find(t => t.id === 'science.trace-wireless-signals-across-media').editions
    .find(e => e.reference.endsWith('/image/51.jpg'));
  const same = await show([existing], undefined);
  assert.deepEqual(links(same), [existing.reader, existing.reference]);
  assert.deepEqual(links(note()), [existing.reference, existing.reader]);
  assert.match(same.textContent, /整册 PDF 第 51 页/);

  const unmatched = { ...first, reference: first.reference + '?different' };
  assert.deepEqual(links(await show([unmatched], table)), [first.reader, unmatched.reference]);
  assert.deepEqual(links(note()), [unmatched.reference]);
  // These subjects merge aliases in their own pickers. None can inherit a science PDF.
  for (const subject of ['物理', '化学', '地理', '生物', '历史']) {
    assert.deepEqual(links(await show(pair, table, subject)), [first.reader, first.reference]);
    assert.deepEqual(links(note()), [first.reference]);
    assert.equal(options().length, 1);
  }
  assert.deepEqual(links(await show(pair, table, '语文')), [first.reader, first.reference]);
  assert.deepEqual(links(note()), []);
  assert.equal(options().length, 3);
  const web = topics.find(t => t.id === 'science.junior-food-web-alternatives').editions[3];
  const diagram = await show([web], pages);
  assert.deepEqual(links(diagram), [web.reader, web.reference, pages[web.reference].url]);
  assert.match(diagram.textContent, /图6\.19.*箭头指向捕食者.*取食关系由题目另给/);
  assert.match(note().textContent, /整册 PDF 第 182 页/);
  assert.ok(find('#notice').hidden);
}

check().then(() => console.log('R791 science page links, aliases, exact selections and subject isolation OK'))
  .catch(error => { console.error(error); process.exitCode = 1; })
  .finally(() => window.close());
