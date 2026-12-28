// Replay biology page selection against both real registers, without network calls.
'use strict';
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { JSDOM } = require('jsdom');
const read = file => readFileSync(join(__dirname, '..', file), 'utf8');
const data = stem => JSON.parse(read('content/' + stem + '.json'));
const pages = data('textbooks/biology-pages');
const topics = [...data('subjects/biology').topics, ...data('curriculum').topics]
  .filter(t => t.subject === '生物' && t.editions.some(e => (e.grade ?? t.grade) <= 9));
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
  if (printed === 0) {
    assert.match(note, /未印页码/);
    assert.equal(label.textContent, '目录后导问 · PDF第' + pdf + '页');
    assert.doesNotMatch(label.textContent, /第\s*0\s*页/);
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
      '/api/coverage': { subjects: { 生物: topics.length } },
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
  const openScope = w.showStart;
  w.showStart = config => { selection = JSON.parse(JSON.stringify(config)); };
  const show = async (topic, pick = null) => {
    const biology_pages = {}, practice_pages = [], practice_sections = [];
    for (const [i, e] of topic.editions.entries()) {
      if ((e.grade ?? topic.grade) > 9) continue;
      if (!pages[e.reference]) {
        assert.doesNotMatch(e.reference, /(?:cbern[.]com[.]cn.*transcode|jks-ai[.]bdfz[.]net)/);
        continue;
      }
      biology_pages[i] = pages[e.reference];
      if (e.diagnostic_questions?.length) practice_pages.push(i);
    }
    detail = { topic, biology_pages, practice_pages, practice_sections,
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
  const legacy = new Map();
  const refs = new Set(), pairs = new Set(), ids = new Set(), aliases = [];
  const selected = { 6: 0, 7: 0, 8: 0 };
  let numbered = 0, doubles = 0, paired = 0, unpaired = 0, older = 0, sections = 0, other = 0;
  function expected(topic, e) {
    return { topic: topic.id, grade: e.grade ?? topic.grade, edition: e.name, volume: e.volume,
      unit: e.unit, chapter: e.chapter, reference: e.reference, diagnostic_questions: e.diagnostic_questions };
  }
  for (const topic of topics) {
    const picker = await show(topic);
    const sources = [...w.document.querySelectorAll('#detail > .source')].slice(1);
    assert.equal(sources.length, topic.editions.length);
    const offered = new Map();
    for (const [i, e] of topic.editions.entries()) {
      const page = detail.biology_pages[i];
      checkSource(sources[i], e, page);
      if (!page) {
        if ((e.grade ?? topic.grade) <= 9) other++;
        continue;
      }
      refs.add(e.reference);
      copied = null;
      sources[i].querySelector('.source-copy').click();
      await tick();
      assert.equal(copied, e.reference);
      if (!detail.practice_pages.includes(i)) { unpaired++; continue; }
      paired++;
      if (!page.printed) numbered++;
      if (e.diagnostic_questions.length === 4) doubles++;
      for (let off=0; off<e.diagnostic_questions.length; off+=2) {
        pairs.add(e.diagnostic_questions.slice(off,off+2).join('|'));
      }
      e.diagnostic_questions.forEach(id => ids.add(id));
      const k = key(e, e.grade ?? topic.grade);
      if (offered.has(k)) aliases.push([topic, e]);
      else offered.set(k, e);
    }
    if (offered.size) {
      const [book, place] = picker.querySelectorAll('select');
      for (const option of book.options) {
        change(book, option.value);
        for (const item of place.options) {
          change(place, item.value);
          if (!item.value) { assert.ok(picker.querySelector('button').disabled); continue; }
          const { page } = await start(picker);
          const k = key({ ...page, name: page.edition }, page.grade);
          const e = offered.get(k);
          assert.ok(e, topic.id + ' / ' + k);
          assert.deepEqual(page, expected(topic, e));
          assert.ok(option.value.startsWith(page.grade + ' 年级 · 初中 · '));
          const note = picker.querySelector('.meta');
          checkSource(note, e, pages[e.reference], true);
          if (topic.grade > page.grade) {
            assert.ok(note.textContent.includes('知识点主年级为 ' + topic.grade + ' 年级'));
            older++;
          }
          selected[page.grade]++;
          offered.delete(k);
        }
      }
      assert.equal(offered.size, 0, topic.id);
    }
    for (const e of topic.editions) {
      const grade = e.grade ?? topic.grade;
      if (grade > 9 || pages[e.reference] || !e.diagnostic_questions?.length) continue;
      const scope = {subject:'生物', grade, band:'初中', edition:e.name, volume:e.volume, unit:e.chapter};
      legacy.set(JSON.stringify(scope),scope);
      sections++;
    }
  }
  assert.deepEqual(refs, new Set(Object.keys(pages)));
  assert.deepEqual(selected, {6:84, 7:980, 8:669});
  assert.deepEqual([topics.length, refs.size, paired, unpaired, pairs.size, ids.size, doubles,
    aliases.length, older, other, sections], [1250, 1787, 1806, 260, 1672, 3333, 37, 73, 94, 31, 18]);
  assert.equal(Object.values(pages).filter(p=>p.printed===0).length,3);
  assert.equal(numbered,3);
  for (const [topic, e] of aliases) {
    const box = await show(topic, w.practiceKey('page', e, e.grade ?? topic.grade));
    assert.deepEqual(await start(box), {page: expected(topic,e)});
  }
  const filters = find('#filters').elements;
  const sample = topics.find(t => t.editions.some(e => e.grade === 6 && e.diagnostic_questions?.length));
  const item = sample.editions.find(e => e.grade === 6 && e.diagnostic_questions?.length);
  filters.grade.value='6';
  filters.band.value='小学';
  assert.equal(await show(sample),null);
  filters.band.value='初中';
  filters.edition.value=item.name;
  filters.volume.value=item.volume;
  filters.unit.value=item.chapter;
  const valid = await show(sample);
  const place = valid.querySelectorAll('select')[1];
  if (!place.value) change(place,place.options[1].value);
  assert.equal((await start(valid)).page.grade,6);
  // The external references are still available through the original catalog filters.
  assert.equal(legacy.size,17);
  w.renderQuiz = () => {};
  let requested;
  w.fetch = async (url, init) => {
    if (url === '/api/learners') return {ok:true,json: async()=>({id:'test-reader'})};
    requested = JSON.parse(init.body);
    return {ok:true,json: async()=>({})};
  };
  for (const scope of legacy.values()) {
    find('#filters').reset();
    for (const [key, value] of Object.entries(scope)) filters[key].value = String(value);
    requested = null;
    openScope();
    find('#quiz button.primary').click();
    await tick();
    assert.deepEqual(requested?.scope,scope);
  }
  console.log('R798 biology' , paired, 'paired placements,', doubles, 'double pairs,', sections,
              'sections,', numbered, 'paired unnumbered, picker by grade',selected);
}

check().catch(error => { console.error(error); process.exitCode = 1; }).finally(() => w.close());
