// Replay geography page selection against both real registers, without network calls.
'use strict';
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { JSDOM } = require('jsdom');
const read = file => readFileSync(join(__dirname, '..', file), 'utf8');
const data = stem => JSON.parse(read('content/' + stem + '.json'));
const pages = data('textbooks/geography-pages');
const topics = [...data('subjects/geography').topics, ...data('curriculum').topics]
  .filter(t => t.subject === '地理' && t.editions.some(e => (e.grade ?? t.grade) <= 9));
const { window: w } = new JSDOM(read('ui/index.html'), { url: 'https://localhost/', runScripts: 'outside-only' });
const tick = () => new Promise(resolve => setImmediate(resolve));
const find = selector => w.document.querySelector(selector);
const key = (e, grade) => JSON.stringify([grade, e.name, e.volume, e.reference, [...e.diagnostic_questions].sort()]);
const change = (node, value) => {
  node.value = value;
  assert.equal(node.value, value);
  node.dispatchEvent(new w.Event('change'));
};

function checkSource(node, e, page, picker = false) {
  const shown = picker ? [e.reference] : [e.reader, e.reference];
  const expected = [...new Set([...shown, page?.url, page?.scan].filter(Boolean))];
  const links = [...node.querySelectorAll('a')];
  assert.deepEqual(links.map(a => a.getAttribute('href')), expected, e.chapter);
  assert.equal(node.querySelector('.it-note')?.textContent, page?.note);
  const label = node.querySelector('strong');
  if (!page) return assert.equal(label, null);
  const { printed, pdf, scan, note } = page;
  const map = e.reference.includes('/4d045a6b-') && [126, 127].includes(pdf);
  if (map) {
    assert.equal(printed, pdf - 5);
    assert.ok(note.startsWith('附图 ' + (pdf - 125) + ' 未印页码'));
    assert.equal(label.textContent, '附图 ' + (pdf - 125) + ' · 册内序号 ' + printed + ' · 整册 PDF 第 ' + pdf + ' 页');
    assert.doesNotMatch(node.textContent, /第\s*12[12]\s*页/);
  } else {
    const prefix = /未印页码|图面上不可辨/.test(note)
      ? (note.includes('目录') ? '目录与邻页定位' : '相邻定位') : (pdf ? '正文印刷' : '书影');
    assert.equal(label.textContent, prefix + '第 ' + printed + ' 页' + (pdf ? ' · 整册 PDF 第 ' + pdf + ' 页' : ''));
  }
  for (const link of links) {
    if (shown.includes(link.href)) continue;
    assert.equal(link.referrerPolicy, 'no-referrer');
    assert.equal(link.target, '_blank');
    assert.ok(link.relList.contains('noopener') && link.relList.contains('noreferrer'));
    if (link.href === scan) assert.equal(link.textContent, '国家平台第 ' + /\/(\d+)\.jpg$/.exec(scan)[1] + ' 图');
    else assert.equal(link.querySelector('strong'), label);
  }
}

async function check() {
  let detail, selection, copied;
  w.navigator.clipboard = { writeText: async url => { copied = url; } };
  w.HTMLCanvasElement.prototype.getContext = () => ({});
  w.fetch = async url => {
    const base = '/api/topics/' + detail?.topic.id;
    const value = {
      '/api/coverage': { subjects: { 地理: topics.length } },
      '/api/topics': { items: [], total: 0 },
      '/api/facets': { unit: [], edition: [], volume: [] },
      [base]: detail,
      [base + '/graph']: { nodes: [detail?.topic], links: [] },
    }[url.split('?')[0]];
    assert.ok(value, url);
    return { ok: true, json: async () => value };
  };
  w.eval(read('ui/app.js'));
  await tick();
  w.showStart = config => { selection = JSON.parse(JSON.stringify(config.page)); };
  const show = async (topic, pick = null) => {
    const geography_pages = {}, practice_pages = [];
    for (const [i, e] of topic.editions.entries()) {
      if ((e.grade ?? topic.grade) > 9) continue;
      assert.ok(pages[e.reference], e.reference);
      geography_pages[i] = pages[e.reference];
      if (e.diagnostic_questions?.length) practice_pages.push(i);
    }
    detail = { topic, geography_pages, practice_pages, practice_sections: [],
      sample_questions: [], source: { url: '/', label: '课标' } };
    await w.select(topic.id, false, pick);
    assert.ok(find('#notice').hidden);
    return find('#detail .page-picker');
  };
  const start = async picker => {
    selection = null;
    picker.querySelector('button').click();
    await tick();
    assert.ok(selection);
    return selection;
  };
  const refs = new Set(), pairs = new Set(), ids = new Set(), aliases = [];
  const selected = { 6: 0, 7: 0, 8: 0 };
  let paired = 0, unpaired = 0, maps = 0, older = 0, senior = 0;
  for (const topic of topics) {
    const picker = await show(topic);
    const sources = [...w.document.querySelectorAll('#detail > .source')].slice(1);
    assert.equal(sources.length, topic.editions.length);
    const expected = new Map();
    for (const [i, e] of topic.editions.entries()) {
      const page = detail.geography_pages[i];
      checkSource(sources[i], e, page);
      if (!page) continue;
      refs.add(e.reference);
      copied = null;
      sources[i].querySelector('.source-copy').click();
      await tick();
      assert.equal(copied, e.reference);
      if (!detail.practice_pages.includes(i)) { unpaired++; continue; }
      paired++;
      pairs.add(e.diagnostic_questions.join('|'));
      e.diagnostic_questions.forEach(id => ids.add(id));
      const k = key(e, e.grade ?? topic.grade);
      if (expected.has(k)) aliases.push([topic, e]);
      else expected.set(k, e);
    }
    const [book, place] = picker.querySelectorAll('select');
    for (const option of book.options) {
      change(book, option.value);
      for (const item of place.options) {
        change(place, item.value);
        if (!item.value) { assert.ok(picker.querySelector('button').disabled); continue; }
        const page = await start(picker);
        const k = key({ ...page, name: page.edition }, page.grade);
        const e = expected.get(k);
        assert.ok(e, topic.id + ' / ' + k);
        assert.deepEqual(page, { topic: topic.id, grade: e.grade ?? topic.grade, edition: e.name, volume: e.volume,
          unit: e.unit, chapter: e.chapter, reference: e.reference, diagnostic_questions: e.diagnostic_questions });
        assert.ok(option.value.startsWith(page.grade + ' 年级 · 初中 · '));
        const note = picker.querySelector('.meta');
        checkSource(note, e, pages[e.reference], true);
        if (pages[e.reference].note?.startsWith('附图')) maps++;
        if (topic.grade > page.grade) {
          assert.ok(note.textContent.includes('知识点主年级为 ' + topic.grade + ' 年级'));
          older++;
          if (topic.grade > 9) senior++;
        }
        selected[page.grade]++;
        expected.delete(k);
      }
    }
    assert.equal(expected.size, 0, topic.id);
  }
  assert.deepEqual(refs, new Set(Object.keys(pages)));
  assert.deepEqual(selected, { 6: 92, 7: 804, 8: 707 });
  assert.deepEqual([topics.length, refs.size, paired, unpaired, pairs.size, ids.size, aliases.length, maps, older, senior],
    [1253, 1671, 1654, 170, 1595, 3186, 51, 2, 129, 3]);

  const filters = find('#filters').elements;
  const globe = topics.find(t => t.id === 'geography.latitude-longitude-labels');
  const [reading, exercise] = globe.editions;
  filters.grade.value = '6';
  filters.band.value = '小学';
  assert.equal(await show(globe), null);
  filters.band.value = '初中';
  assert.equal((await start(await show(globe))).grade, 6);
  find('#filters').reset();
  filters.edition.value = reading.name;
  filters.volume.value = reading.volume;
  filters.unit.value = reading.chapter;
  assert.equal(await show(globe), null);
  filters.unit.value = exercise.chapter;
  assert.equal((await start(await show(globe))).chapter, exercise.chapter);

  // Deep links override filters but must preserve the exact alias and grade.
  for (const [topic, e] of aliases) {
    const page = await start(await show(topic, w.practiceKey('page', e, e.grade)));
    assert.equal(page.chapter, e.chapter);
    assert.equal(page.reference, e.reference);
  }
  const brazil = topics.find(t => t.id === 'geography.brasilia-capital-transfer-inland-site-and-regional-goals');
  const high = brazil.editions.find(e => e.grade === 12 && e.diagnostic_questions?.length);
  assert.equal(await show(brazil, w.practiceKey('page', high, 12)), null);
  assert.ok(find('#detail').textContent.includes('与当前教材记录不符'));
  console.log('R796 geography ·', paired, 'paired placements, picker by grade', selected, 'maps', maps);
}

check().catch(error => { console.error(error); process.exitCode = 1; }).finally(() => w.close());
