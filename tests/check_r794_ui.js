// Drive the real physics reading and page selectors with local data only.
'use strict';
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { JSDOM } = require('jsdom');
const read = name => readFileSync(join(__dirname, '..', name), 'utf8');
const pages = JSON.parse(read('content/textbooks/physics-pages.json'));
const { topics } = JSON.parse(read('content/subjects/physics.json'));
const { window: w } = new JSDOM(read('ui/index.html'), { url: 'https://localhost/', runScripts: 'outside-only' });
const find = selector => w.document.querySelector(selector);
const tick = () => new Promise(resolve => setImmediate(resolve));
const change = (node, value) => {
  node.value = value;
  assert.equal(node.value, String(value));
  node.dispatchEvent(new w.Event('change'));
};
const year = (t, e) => e.grade ?? t.grade;
const junior = (t, e) => [8, 9].includes(year(t, e));
const key = (t, e) => JSON.stringify([year(t, e), e.name, e.volume, e.reference, [...e.diagnostic_questions].sort()]);

function detailFor(topic) {
  const physics_pages = {}, practice_pages = [];
  topic.editions.forEach((e, i) => {
    if (!junior(topic, e)) return;
    assert.ok(pages[e.reference], topic.id + ' / ' + i);
    physics_pages[i] = pages[e.reference];
    if (e.diagnostic_questions?.length) practice_pages.push(i);
  });
  return { topic, physics_pages, practice_pages, practice_sections: [],
    sample_questions: [], source: { label: '课标', url: '/' } };
}

function checkReading(node, e, page, inPicker = false) {
  const expected = inPicker ? [e.reference] : [...new Set([e.reader, e.reference].filter(Boolean))];
  const extra = page?.url && !expected.includes(page.url);
  if (extra) expected.push(page.url);
  if (page?.scan) expected.push(page.scan);
  const links = [...node.querySelectorAll('a')];
  assert.deepEqual(links.map(a => a.getAttribute('href')), expected, e.chapter);
  assert.equal(node.querySelector('.it-note')?.textContent ?? '', page?.note ?? '');
  if (!page) return;
  const label = node.querySelector('strong');
  assert.ok(label, e.reference);
  const prefix = /未印页码|图面上不可辨/.test(page.note)
    ? (page.note.includes('目录') ? '目录与邻页定位' : '相邻定位') : (page.pdf ? '正文印刷' : '书影');
  assert.equal(label.textContent, prefix + '第 ' + page.printed + ' 页' +
    (page.pdf ? ' · 整册 PDF 第 ' + page.pdf + ' 页' : ''));
  if (extra) {
    const pdf = links.find(a => a.getAttribute('href') === page.url);
    assert.equal(pdf.querySelector('strong'), label);
    assert.equal(pdf.referrerPolicy, 'no-referrer');
    assert.equal(pdf.target, '_blank');
  }
  if (page.scan) {
    const image = links.at(-1);
    const match = /\/image\/(\d+)\.jpg$/.exec(page.scan);
    assert.ok(match, page.scan);
    assert.equal(image.textContent, '国家平台第 ' + match[1] + ' 图');
    assert.equal(image.target, '_blank');
    assert.equal(image.referrerPolicy, 'no-referrer');
    assert.ok(image.relList.contains('noopener'));
    assert.ok(label.compareDocumentPosition(image) & w.Node.DOCUMENT_POSITION_FOLLOWING);
  }
}

async function check() {
  let detail, submitted, copied;
  w.navigator.clipboard = { writeText: async text => { copied = text; } };
  w.HTMLCanvasElement.prototype.getContext = () => ({});
  w.fetch = async path => {
    const k = '/api/topics/' + detail?.topic.id;
    const data = {
      '/api/coverage': { subjects: { 物理: topics.length } },
      '/api/topics': { items: [], total: 0 },
      '/api/facets': { unit: [], edition: [], volume: [] },
      [k]: detail,
      [k + '/graph']: { nodes: [detail?.topic], links: [] },
    }[path.split('?')[0]];
    assert.ok(data, path);
    return { ok: true, json: async () => data };
  };
  w.eval(read('ui/app.js'));
  await tick();
  // The PDF and the alternate edition's image are independent links.
  const old = 'https://example.org/old/image/39.jpg';
  const scan = 'https://example.org/new/image/39.jpg';
  for (const [note, label] of [['目录列起点，未印页码', '目录与邻页定位'], ['本页未印页码，参照前后页', '相邻定位'],
                               ['可对读另一版本', '书影']]) {
    const block = w.document.createElement('p');
    w.physicsReading(block, { reference: old }, { printed: 30, pdf: null, url: null, note, scan });
    assert.equal(block.querySelector('strong').textContent, label + '第 30 页');
    assert.deepEqual([...block.querySelectorAll('a')].map(a => a.href), [scan]);
    assert.equal(block.querySelector('a').textContent, '国家平台第 39 图');
    assert.ok(!block.textContent.includes('PDF'));
  }
  const blurred = w.document.createElement('p');
  const url = 'https://example.org/book.pdf#page=50';
  const note = '本页页码在图面上不可辨，PDF 文本层有 43，依据前后第 42、44 页定位。';
  w.physicsReading(blurred, { reference: url }, { printed: 43, pdf: 50, url, note });
  assert.equal(blurred.querySelector('strong').textContent, '相邻定位第 43 页 · 整册 PDF 第 50 页');
  assert.equal(blurred.querySelectorAll('a').length, 0);
  w.showStart = config => { submitted = JSON.parse(JSON.stringify(config)); };
  const show = async (topic, pick = null) => {
    detail = detailFor(topic);
    await w.select(topic.id, false, pick);
    assert.ok(find('#notice').hidden);
    return find('#detail .page-picker');
  };
  const start = async picker => {
    submitted = null;
    const button = picker.querySelector('button');
    assert.ok(!button.disabled);
    button.click();
    await tick();
    assert.ok(submitted?.page);
    return submitted.page;
  };
  const seen = new Set(), pairs = new Set(), ids = new Set();
  let active = 0, exercises = 0, choices = 0, older = 0, unpaired = 0;
  for (const topic of topics) {
    if (!topic.editions.some(e => junior(topic, e))) continue;
    active++;
    const picker = await show(topic);
    const sources = [...w.document.querySelectorAll('#detail > .source')].slice(1);
    assert.equal(sources.length, topic.editions.length);
    const expected = new Map();
    for (const [i, e] of topic.editions.entries()) {
      const page = detail.physics_pages[i];
      checkReading(sources[i], e, page);
      if (!page) continue;
      seen.add(e.reference);
      if (e.reader) {
        copied = null;
        sources[i].querySelector('.source-copy').click();
        await tick();
        assert.equal(copied, e.reference);
      }
      if (!detail.practice_pages.includes(i)) { unpaired++; continue; }
      exercises++;
      pairs.add(e.diagnostic_questions.join('|'));
      for (const id of e.diagnostic_questions) ids.add(id);
      if (!expected.has(key(topic, e))) expected.set(key(topic, e), e);
    }
    assert.ok(picker, topic.id);
    const [book, place] = picker.querySelectorAll('select');
    for (const option of book.options) {
      change(book, option.value);
      for (const item of place.options) {
        change(place, item.value);
        if (!item.value) { assert.ok(picker.querySelector('button').disabled); continue; }
        const page = await start(picker);
        const current = key(topic, { ...page, name: page.edition });
        const e = expected.get(current);
        assert.ok(e, topic.id + ' / ' + current);
        assert.deepEqual(page, { topic: topic.id, grade: year(topic, e), edition: e.name, volume: e.volume,
          unit: e.unit, chapter: e.chapter, reference: e.reference, diagnostic_questions: e.diagnostic_questions });
        assert.ok(option.textContent.startsWith(page.grade + ' 年级 · 初中 · '));
        const note = picker.querySelector('.meta');
        checkReading(note, e, pages[e.reference], true);
        if (topic.grade > page.grade) {
          older++;
          assert.ok(note.textContent.includes('复习'), note.textContent);
        }
        expected.delete(current);
        choices++;
      }
    }
    assert.equal(expected.size, 0, topic.id);
  }
  assert.equal(seen.size, Object.keys(pages).length);
  const linked = Object.entries(pages).filter(([, page]) => page.scan);
  const fromPDF = linked.filter(([ref]) => ref.includes('#page='));
  assert.equal(fromPDF.length, 645);
  for (const [ref, page] of fromPDF) {
    const [book, leaf] = ref.split('/pdf/')[1].split('#page=');
    assert.ok(page.scan.includes('/' + book + '.t/') && page.scan.endsWith('/image/' + leaf + '.jpg'), ref);
  }
  const alternate = linked.filter(([ref]) => ref.endsWith('.jpg'));
  assert.equal(alternate.length, 1);
  const [[primary, second]] = alternate;
  assert.ok(primary.includes('/7d279671-') && primary.endsWith('/image/39.jpg'));
  assert.equal(second.scan, primary.replace('/1754905654175/', '/1787020597290/'));
  assert.deepEqual([second.printed, second.pdf, second.url], [32, null, null]);
  assert.deepEqual([active, seen.size, exercises, unpaired, choices, pairs.size, ids.size, older],
    [1180, 1743, 1778, 418, 1655, 1641, 3260, 4]);

  // A reading-only chapter must not enable practice in the next chapter.
  // A saved short chapter must still select its own entry after de-duplication.
  const filters = find('#filters').elements;
  const sound = topics.find(t => t.id === 'physics.sound-vibration');
  const [, reading,, paired, long, short] = sound.editions;
  filters.edition.value = reading.name;
  filters.volume.value = reading.volume;
  filters.unit.value = reading.chapter;
  assert.equal(await show(sound), null);
  filters.unit.value = paired.chapter;
  assert.equal((await start(await show(sound))).chapter, paired.chapter);
  assert.equal(key(sound, short), key(sound, long));
  assert.notEqual(short.chapter, long.chapter);
  filters.grade.value = '9';
  const pick = w.practiceKey('page', short, 8);
  assert.equal((await start(await show(sound, pick))).chapter, short.chapter);

  // Never expose the high-school edition of a shared topic as junior practice.
  find('#filters').reset();
  const resistance = topics.find(t => t.id === 'physics.parallel-resistance-equivalent');
  const senior = resistance.editions.find(e => e.grade > 9 && e.diagnostic_questions);
  filters.grade.value = '9';
  assert.equal((await start(await show(resistance))).grade, 9);
  filters.grade.value = '10';
  assert.equal(await show(resistance), null);
  assert.equal(await show(resistance, w.practiceKey('page', senior, senior.grade)), null);
  assert.ok(find('#detail').textContent.includes('与当前教材记录不符'));
  console.log(`R794 physics: ${active} topics, ${seen.size} pages, ${exercises} placements, ${choices} choices OK`);
}

check().catch(error => { console.error(error); process.exitCode = 1; }).finally(() => w.close());
