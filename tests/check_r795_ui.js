// Exercise the actual app.js for the chemistry register and shared science/physics topics.
'use strict';
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { JSDOM } = require('jsdom');
const read = name => readFileSync(join(__dirname, '..', name), 'utf8');
const data = name => JSON.parse(read('content/' + name + '.json'));
const core = data('textbooks/core-pages');
const physics = data('textbooks/physics-pages');
const indexes = {
  化学: ['chemistry_pages', data('textbooks/chemistry-pages')],
  物理: ['physics_pages', { ...core.physics, ...physics }],
  科学: ['primary_pages', core.science],
};
const topics = [...data('subjects/chemistry').topics,
  ...data('curriculum').topics.filter(t => indexes[t.subject])];
const { window: w } = new JSDOM(read('ui/index.html'), { url: 'https://localhost/', runScripts: 'outside-only' });
const find = selector => w.document.querySelector(selector);
const tick = () => new Promise(resolve => setImmediate(resolve));
const year = (t, e) => e.grade ?? t.grade;
const change = (node, value) => {
  node.value = value;
  assert.equal(node.value, String(value));
  node.dispatchEvent(new w.Event('change'));
};
const key = (t, e) => JSON.stringify([year(t, e), e.name, e.volume, e.reference, [...e.diagnostic_questions].sort()]);

function detailFor(topic) {
  const [field, pages] = indexes[topic.subject];
  const readings = {}, practice_pages = [];
  topic.editions.forEach((e, i) => {
    if (year(topic, e) > 9) return;
    if (pages[e.reference]) readings[i] = pages[e.reference];
    if (!e.diagnostic_questions?.length) return;
    assert.ok(readings[i], topic.id + ' / ' + i);
    practice_pages.push(i);
  });
  return { topic, [field]: readings, practice_pages, practice_sections: [],
    sample_questions: [], source: { label: '课标', url: '/' } };
}

function checkLinks(node, e, reading, picker = false) {
  const original = picker ? [e.reference] : [e.reader, e.reference];
  const urls = [...new Set([...original, reading?.url, reading?.scan].filter(Boolean))];
  const links = [...node.querySelectorAll('a')];
  assert.deepEqual(links.map(a => a.getAttribute('href')), urls, e.location);
  assert.equal(node.querySelector('.it-note')?.textContent ?? '', reading?.note ?? '');
  const labels = node.querySelectorAll('strong');
  assert.equal(labels.length, Number(!!reading), e.location);
  if (!reading) return;
  const { note, pdf, printed, url, scan } = reading;
  const prefix = /未印页码|图面上不可辨/.test(note)
    ? (note.includes('目录') ? '目录与邻页定位' : '相邻定位') : (pdf ? '正文印刷' : '书影');
  assert.equal(labels[0].textContent, prefix + '第 ' + printed + ' 页' + (pdf ? ' · 整册 PDF 第 ' + pdf + ' 页' : ''));
  for (const link of links) {
    const href = link.getAttribute('href');
    if (original.includes(href)) continue;
    assert.equal(link.target, '_blank');
    assert.ok(link.relList.contains('noopener') && link.relList.contains('noreferrer'));
    assert.equal(link.referrerPolicy, 'no-referrer');
    if (href === url) assert.equal(link.querySelector('strong'), labels[0]);
    else {
      assert.equal(href, scan);
      assert.equal(link.textContent, '国家平台第 ' + /\/image\/(\d+)\.jpg$/.exec(scan)[1] + ' 图');
    }
  }
}

async function check() {
  let detail, submitted, copied;
  w.navigator.clipboard = { writeText: async text => { copied = text; } };
  w.HTMLCanvasElement.prototype.getContext = () => ({});
  w.fetch = async path => {
    const root = '/api/topics/' + detail?.topic.id;
    const value = {
      '/api/coverage': { subjects: { 化学: 788, 物理: 11, 科学: 3 } },
      '/api/topics': { items: [], total: 0 },
      '/api/facets': { unit: [], edition: [], volume: [] },
      [root]: detail,
      [root + '/graph']: { nodes: [detail?.topic], links: [] },
    }[path.split('?')[0]];
    assert.ok(value, path);
    return { ok: true, json: async () => value };
  };
  w.eval(read('ui/app.js'));
  await tick();
  w.showStart = config => { submitted = JSON.parse(JSON.stringify(config)); };
  const show = async (t, pick = null) => {
    detail = detailFor(t);
    await w.select(t.id, false, pick);
    assert.ok(find('#notice').hidden);
    return find('#detail .page-picker');
  };
  const start = picker => {
    submitted = null;
    assert.ok(!picker.querySelector('button').disabled);
    picker.querySelector('button').click();
    assert.ok(submitted?.page);
    return submitted.page;
  };
  const counts = { 化学: [0, 0, 0], 物理: [0, 0, 0], 科学: [0, 0, 0] };
  const chemistry = new Set();
  let four = 0, platforms = 0, senior = 0;
  for (const t of topics) {
    if (!t.editions.some(e => year(t, e) <= 9)) continue;
    const picker = await show(t);
    const sources = [...w.document.querySelectorAll('#detail > .source')].slice(1);
    assert.equal(sources.length, t.editions.length);
    const expected = new Map();
    const pages = detail[indexes[t.subject][0]];
    const count = counts[t.subject];
    for (const [i, e] of t.editions.entries()) {
      checkLinks(sources[i], e, pages[i]);
      if (year(t, e) > 9) continue;
      count[0]++;
      if (t.subject === '化学') chemistry.add(e.reference);
      if (e.reader) {
        copied = null;
        sources[i].querySelector('.source-copy').click();
        await tick();
        assert.equal(copied, e.reference);
      }
      if (!detail.practice_pages.includes(i)) continue;
      count[1]++;
      if (e.diagnostic_questions.length === 4) four++;
      if (t.subject === '科学' && e.reference.includes('&page=')) platforms++;
      if (t.grade > 9) senior++;
      if (!expected.has(key(t, e))) expected.set(key(t, e), [i, e]);
    }
    assert.ok(picker && !picker.classList.contains('curriculum-picker'), t.id);
    const [book, place] = picker.querySelectorAll('select');
    for (const option of book.options) {
      change(book, option.value);
      for (const item of place.options) {
        change(place, item.value);
        if (!item.value) { assert.ok(picker.querySelector('button').disabled); continue; }
        const page = start(picker);
        const k = key(t, { ...page, name: page.edition });
        assert.ok(expected.has(k), t.id + ' / ' + k);
        const [i, e] = expected.get(k);
        assert.deepEqual(page, { topic: t.id, grade: year(t, e), edition: e.name, volume: e.volume,
          unit: e.unit, chapter: e.chapter, reference: e.reference, diagnostic_questions: e.diagnostic_questions });
        assert.ok(option.value.startsWith(page.grade + ' 年级 · '));
        const note = picker.querySelector('.meta');
        checkLinks(note, e, pages[i], true);
        if (t.subject !== '科学' && t.grade > page.grade) assert.ok(note.textContent.includes('复习'));
        expected.delete(k);
        count[2]++;
      }
    }
    assert.equal(expected.size, 0, t.id);
  }
  assert.deepEqual(counts, { 化学: [1524, 1392, 1336], 物理: [54, 30, 23], 科学: [13, 11, 8] });
  assert.deepEqual([four, platforms, senior], [14, 2, 3]);
  assert.deepEqual(chemistry, new Set(Object.keys(indexes.化学[1])));

  // A short chapter shares a picker entry but its saved link must preserve the chapter.
  const controls = topics.find(t => t.id === 'science.control-variables');
  const [unverified, , long, short] = controls.editions;
  assert.equal(core.science[unverified.reference], undefined);
  assert.equal(key(controls, long), key(controls, short));
  assert.notEqual(short.chapter, long.chapter);
  const filters = find('#filters').elements;
  filters.grade.value = '4';
  assert.equal(await show(controls), null);
  assert.equal(start(await show(controls, w.practiceKey('page', short, 7))).chapter, short.chapter);
  const shared = topics.find(t => t.id === 'chemistry.read-resin-identification-codes-as-material-labels');
  filters.grade.value = '9';
  assert.equal(start(await show(shared)).grade, 9);
  filters.grade.value = '12';
  assert.equal(await show(shared), null);

  // The two source registers are disjoint today. Replay both on a single
  // detail response and ensure the newer entry never duplicates a PDF or JPG.
  find('#filters').reset();
  const legacy = data('textbooks/science-pages');
  const old = data('subjects/science').topics.find(t => t.id === 'science.floating-object-shape')
    .editions.find(e => e.diagnostic_questions?.length && legacy[e.reference]);
  const mixed = { ...controls, editions: [old, short] };
  const reading = { ...core.science[short.reference], scan: short.reference };
  detail = { ...detailFor(controls), topic: mixed, practice_pages: [0, 1], primary_pages: { 1: reading },
    science_pages: { [old.reference]: legacy[old.reference], [short.reference]: reading } };
  const checkOld = node => {
    const pdf = legacy[old.reference];
    const links = [...node.querySelectorAll('a')].filter(a => a.href === pdf.url);
    assert.equal(links.length, 1);
    assert.equal(links[0].querySelector('strong').textContent, '整册 PDF 第 ' + pdf.pdf + ' 页');
  };
  for (const e of mixed.editions) {
    await w.select(mixed.id, false, w.practiceKey('page', e, year(mixed, e)));
    const [, oldSource, newSource] = w.document.querySelectorAll('#detail > .source');
    checkOld(oldSource);
    checkLinks(newSource, short, reading);
    const meta = find('#detail .page-picker .meta');
    if (e === old) checkOld(meta);
    else checkLinks(meta, short, reading, true);
  }
  console.log('R795 textbook entries, paired entries and picker choices', counts);
}

check().catch(error => { console.error(error); process.exitCode = 1; }).finally(() => w.close());
