// Exercise the real page picker offline using both IT catalogues and local source maps.
'use strict';
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { JSDOM } = require('jsdom');
const read = name => readFileSync(join(__dirname, '..', name), 'utf8');
const json = name => JSON.parse(read(name));
const pages = json('content/textbooks/it-pages.json');
const contents = json('content/textbooks/it-contents.json');
const topics = ['', '-senior'].flatMap(end => json('content/subjects/information-technology' + end + '.json').topics);
const pending = json('handoff/R792/remaining.json').filter(r => r.id >= 'V020' && r.id <= 'V029');
const { window: w } = new JSDOM(read('ui/index.html'), { url: 'https://localhost/', runScripts: 'outside-only' });
const find = selector => w.document.querySelector(selector);
const tick = () => new Promise(resolve => setImmediate(resolve));
const links = node => Array.from(node.querySelectorAll('a'), a => a.getAttribute('href'));
const change = (node, value) => {
  node.value = value;
  assert.equal(node.value, String(value));
  node.dispatchEvent(new w.Event('change'));
};

// The source maps enrich the links. They cannot turn a catalogue entry into a page exercise.
function detailFor(topic) {
  const it_pages = {}, practice_pages = [];
  topic.editions.forEach((e, i) => {
    const row = contents[topic.id]?.[i];
    if (row) assert.equal(row.reference, e.reference, topic.id);
    const page = row || pages[e.reference];
    if (page) {
      const { printed, pdf, url, note } = page;
      it_pages[i] = { printed, pdf, url, note };
    }
    const ref = new URL(e.reference);
    const fixed = /\/transcode\/image\/\d+\.jpe?g$/i.test(ref.pathname) ||
      /^[1-9]\d*$/.test(new URLSearchParams(ref.hash.slice(1)).get('page'));
    if (fixed && e.unit && e.chapter && e.diagnostic_questions?.length) practice_pages.push(i);
  });
  return { topic, it_pages, practice_pages, practice_sections: [],
    sample_questions: [], source: { label: '课标', url: '/' } };
}

function checkReading(node, page) {
  const link = node.querySelector('a strong')?.parentElement ?? null;
  assert.equal(node.querySelector('.it-note')?.textContent || '', page?.note || '');
  if (page?.url) {
    assert.equal(link.getAttribute('href'), page.url);
    assert.equal(link.referrerPolicy, 'no-referrer');
    assert.equal(link.target, '_blank');
    assert.equal(link.textContent, `${page.note?.includes('未印页码') ? '目录列' : '正文印刷'}第 ${page.printed} 页 · 整册 PDF 第 ${page.pdf} 页`);
  } else {
    assert.equal(link, null);
    assert.ok(!node.textContent.includes('整册 PDF 第'));
    if (page) assert.ok(node.textContent.replace(/\s/g, '').includes(`印刷第${page.printed}页`));
  }
}

async function check() {
  let detail, copied, submitted;
  w.navigator.clipboard = { writeText: async text => { copied = text; } };
  w.HTMLCanvasElement.prototype.getContext = () => ({});
  w.fetch = async path => {
    const key = '/api/topics/' + detail?.topic.id;
    const data = {
      '/api/coverage': { subjects: { 信息科技: topics.length } },
      '/api/topics': { items: [], total: 0 },
      '/api/facets': { unit: [], edition: [], volume: [] },
      [key]: detail,
      [key + '/graph']: { nodes: [detail?.topic], links: [] },
    }[path.split('?')[0]];
    assert.ok(data, path);
    return { ok: true, json: async () => data };
  };
  w.eval(read('ui/app.js'));
  await tick();
  w.showStart = config => { submitted = JSON.parse(JSON.stringify(config)); };
  const show = async (topic, pick = null) => {
    detail = detailFor(topic);
    await w.select(topic.id, false, pick);
    return find('#detail .page-picker');
  };
  const years = new Set(), seen = new Set(), toc = new Set();
  let exercises = 0, selections = 0;
  for (const topic of topics) {
    const picker = await show(topic);
    const sources = Array.from(w.document.querySelectorAll('#detail > .source')).slice(1);
    assert.equal(sources.length, topic.editions.length);
    const expected = new Map();
    for (const [i, e] of topic.editions.entries()) {
      const page = detail.it_pages[i];
      const refs = [e.reader || e.reference];
      if (e.reader && e.reader !== e.reference) refs.push(e.reference);
      if (page?.url) refs.push(page.url);
      assert.deepEqual(links(sources[i]), refs, topic.id);
      checkReading(sources[i], page);
      if (e.reader && e.reader !== e.reference) {
        const original = sources[i].querySelectorAll('a')[1];
        const isContents = contents[topic.id]?.[i] && e.location.includes('目录');
        assert.equal(original.textContent, isContents ? '打开目录' : '打开原页', topic.id);
      }
      if (contents[topic.id]?.[i]) {
        toc.add(topic.id + ':' + i);
        assert.ok(page.note);
        sources[i].querySelector('button').click();
        await tick();
        assert.equal(copied, e.reference);
      } else if (page) seen.add(e.reference);
      if (!detail.practice_pages.includes(i)) continue;
      exercises++;
      const [lo, hi] = e.grade_range || [e.grade, e.grade];
      for (let grade = lo; grade <= hi; grade++) {
        const key = JSON.stringify([grade, e.name, e.volume, e.reference, [...e.diagnostic_questions].sort()]);
        if (!expected.has(key)) expected.set(key, { grade, e, page });
      }
    }
    assert.equal(Boolean(picker), Boolean(expected.size), topic.id);
    if (!picker) continue;
    const [book, place] = picker.querySelectorAll('select');
    const start = picker.querySelector('button');
    for (const option of book.options) {
      change(book, option.value);
      for (const item of place.options) {
        change(place, item.value);
        if (!item.value) { assert.ok(start.disabled); continue; }
        assert.ok(!start.disabled);
        submitted = null;
        start.click();
        await tick();
        const { grade, edition, volume, reference, diagnostic_questions: ids } = submitted.page;
        const key = JSON.stringify([grade, edition, volume, reference, [...ids].sort()]);
        assert.ok(expected.has(key), topic.id + ' ' + key);
        const { e, page } = expected.get(key);
        assert.deepEqual(submitted, { page: { topic: topic.id, grade, edition: e.name, volume: e.volume,
          unit: e.unit, chapter: e.chapter, reference: e.reference, diagnostic_questions: e.diagnostic_questions } });
        assert.ok(option.textContent.startsWith(grade + ' 年级 · '));
        const note = picker.querySelector('.meta');
        assert.deepEqual(links(note), page?.url ? [e.reference, page.url] : [e.reference]);
        checkReading(note, page);
        expected.delete(key);
        years.add(grade);
        selections++;
      }
    }
    assert.equal(expected.size, 0, topic.id);
  }
  assert.equal(seen.size, Object.keys(pages).length);
  assert.equal(toc.size, Object.values(contents).reduce((n, v) => n + Object.keys(v).length, 0));
  assert.ok(seen.size && toc.size);
  assert.deepEqual([topics.length, exercises, selections], [371, 872, 541]);
  assert.deepEqual([...years].sort((a, b) => a - b), Array.from({ length: 12 }, (_, i) => i + 1));

  // Ten project catalogues are readable, but only the other editions have page-based practice.
  assert.equal(pending.length, 10);
  for (const gap of pending) {
    const topic = topics.find(t => t.id === gap.topic);
    const original = topic.editions[0];
    assert.equal(original.reference, gap.reference);
    assert.ok(await show(topic));
    assert.ok(!detail.practice_pages.includes(0));
    assert.ok(detail.practice_pages.every(i => topic.editions[i].reference !== gap.reference));
    assert.equal(await show(topic, w.practiceKey('page', original, 12)), null);
    assert.ok(find('#detail').textContent.includes('与当前教材记录不符'));
  }
  // In textbook search the unit field accepts either a unit or an exact chapter.
  // An unpaired chapter must not silently offer the next chapter in the same volume.
  const filters = find('#filters').elements;
  const credit = topics.find(t => t.id === 'it.credit-the-maker-within-the-agreed-sharing-scope');
  const [unpaired,, paired] = credit.editions;
  filters.edition.value = unpaired.name;
  filters.volume.value = unpaired.volume;
  for (const unit of [unpaired.unit, unpaired.chapter]) {
    filters.unit.value = unit;
    assert.equal(await show(credit), null, unit);
  }
  const checkPlacement = async (t, e) => {
    const picker = await show(t);
    assert.ok(picker, e.chapter);
    const [book, place] = picker.querySelectorAll('select');
    assert.equal(book.options.length, 1);
    assert.equal(place.options.length, 1);
    submitted = null;
    picker.querySelector('button').click();
    await tick();
    assert.equal(submitted.page.chapter, e.chapter);
    assert.equal(submitted.page.reference, e.reference);
    assert.deepEqual(submitted.page.diagnostic_questions, e.diagnostic_questions);
  };
  filters.unit.value = paired.chapter;
  await checkPlacement(credit, paired);

  // Restrict the two units before merging short and long titles on their respective pages.
  const voice = topics.find(t => t.id === 'it.repair-a-simple-device-conversation');
  const [,, longA, shortA, longB, shortB] = voice.editions;
  assert.notEqual(longA.unit, longB.unit);
  for (const [long, short] of [[longA, shortA], [longB, shortB]]) {
    filters.edition.value = long.name;
    filters.volume.value = '';
    filters.unit.value = long.unit;
    await checkPlacement(voice, long);
    filters.edition.value = '';
    filters.volume.value = short.volume;
    filters.unit.value = short.chapter;
    await checkPlacement(voice, short);
  }
  // A topic's own unit (without edition or volume) is not a textbook filter.
  filters.volume.value = '';
  filters.unit.value = voice.unit;
  assert.equal((await show(voice)).querySelectorAll('select')[1].options.length, 3);
  filters.unit.value = '';

  const topic = topics.find(t => t.id === pending.find(g => g.id === 'V020').topic);
  const ranged = topic.editions.find(e => e.grade_range);
  assert.deepEqual(ranged.grade_range, [10, 11]);
  filters.edition.value = ranged.name;
  filters.volume.value = ranged.volume;
  filters.band.value = '高中';
  for (const year of [10, 11, 12]) {
    filters.grade.value = year;
    const picker = await show(topic);
    if (year === 12) { assert.equal(picker, null); continue; }
    assert.equal(picker.querySelector('select').options.length, 1);
    picker.querySelector('button').click();
    await tick();
    assert.equal(submitted.page.grade, year);
    assert.equal(submitted.page.reference, ranged.reference);
  }
  // A valid bookmarked practice must survive even when the filter is set to grade 12.
  const pick = w.practiceKey('page', ranged, 10);
  (await show(topic, pick)).querySelector('button').click();
  await tick();
  assert.equal(submitted.page.grade, 10);
  assert.deepEqual(submitted.page.diagnostic_questions, ranged.diagnostic_questions);
  assert.ok(find('#notice').hidden);
  console.log(`R793 IT: ${topics.length} topics, ${seen.size} images, ${toc.size} contents, ${exercises} placements, ${selections} choices OK`);
}

check().catch(error => { console.error(error); process.exitCode = 1; }).finally(() => w.close());
