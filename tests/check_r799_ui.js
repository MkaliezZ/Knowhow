// Exercise the real UI with both physics registers, including read-only chapter links.
'use strict';
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { JSDOM } = require('jsdom');
const read = path => readFileSync(join(__dirname, '..', path), 'utf8');
const data = key => JSON.parse(read('content/' + key + '.json'));
const senior = data('textbooks/physics-senior-pages');
const junior = { ...data('textbooks/physics-pages'), ...data('textbooks/core-pages').physics };
const readings = data('textbooks/reading-pages');
const topics = [...data('curriculum').topics, ...data('subjects/physics').topics]
  .filter(t => t.subject === '物理' && t.editions.some(e => (e.grade ?? t.grade) >= 10));
const { window: w } = new JSDOM(read('ui/index.html'), { url: 'https://localhost/', runScripts: 'outside-only' });
const tick = () => new Promise(resolve => setImmediate(resolve));
const find = s => w.document.querySelector(s);
const sources = () => [...w.document.querySelectorAll('#detail > .source')].slice(1);
const change = (el, value) => {
  el.value = value;
  assert.equal(el.value, value);
  el.dispatchEvent(new w.Event('change'));
};
const key = e => JSON.stringify([e.grade, e.name, e.volume, e.reference, [...e.diagnostic_questions].sort()]);
const selection = (t, e) => ({ topic: t.id, grade: e.grade ?? t.grade, edition: e.name, volume: e.volume,
  unit: e.unit, chapter: e.chapter, reference: e.reference, diagnostic_questions: e.diagnostic_questions });
const duplicateNumber = p => p.url === 'https://jks-ai.bdfz.net/pdf/b10989ae-52a4-4b32-ad3f-0e8867744635#page=14';
const folio = p => duplicateNumber(p) ? '目录第 1 页 · 实印 3'
  : (p.note?.startsWith('绪论单独编页') ? '绪论第 ' : '第 ') + p.printed + ' 页';

function detailFor(topic) {
  const physics_pages = {}, practice_pages = [];
  for (const [i, e] of topic.editions.entries()) {
    const page = ((e.grade ?? topic.grade) >= 10 ? senior : junior)[e.reference];
    if (!page) continue;
    physics_pages[i] = page;
    if (e.diagnostic_questions?.length) practice_pages.push(i);
  }
  return { topic, physics_pages, practice_pages, practice_sections: [],
    reading_pages: readings[topic.id], sample_questions: [], source: { url: '/', label: '课标' } };
}

function checkLinks(node, e, p, picker = false) {
  const shown = picker ? [e.reference] : [e.reader, e.reference];
  const expected = [...new Set([...shown, p?.url, p?.scan].filter(Boolean))];
  const links = [...node.querySelectorAll('a')];
  assert.deepEqual(links.map(a => a.getAttribute('href')), expected, e.location);
  assert.equal(node.querySelector('.it-note')?.textContent, p?.note);
  const label = node.querySelector('strong');
  if (!p) return assert.equal(label, null);
  const prefix = duplicateNumber(p) || p.note?.startsWith('绪论单独编页') ? ''
    : /未印页码|图面上不可辨/.test(p.note) ? (p.note.includes('目录') ? '目录与邻页定位' : '相邻定位')
      : p.pdf ? '正文印刷' : '书影';
  assert.equal(label.textContent, prefix + folio(p) + (p.pdf ? ' · 整册 PDF 第 ' + p.pdf + ' 页' : ''));
  for (const link of links) {
    if (shown.includes(link.getAttribute('href'))) continue;
    assert.equal(link.target, '_blank');
    assert.equal(link.referrerPolicy, 'no-referrer');
    assert.ok(link.relList.contains('noopener') && link.relList.contains('noreferrer'));
    if (link.href === p.scan) {
      assert.equal(link.textContent, '国家平台第 ' + /\/image\/(\d+)\.jpg$/.exec(p.scan)[1] + ' 图');
    } else assert.equal(link.querySelector('strong'), label);
  }
}

async function check() {
  let detail, submitted, copied;
  w.HTMLCanvasElement.prototype.getContext = () => ({});
  w.navigator.clipboard = { writeText: async url => { copied = url; } };
  w.fetch = async url => {
    const base = '/api/topics/' + detail?.topic.id;
    const value = {
      '/api/coverage': { subjects: { 物理: topics.length } },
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
  w.showStart = config => { submitted = JSON.parse(JSON.stringify(config)); };
  const show = async (t, pick = null) => {
    detail = detailFor(t);
    await w.select(t.id, false, pick);
    assert.ok(find('#notice').hidden);
    return find('#detail .page-picker');
  };
  const start = picker => {
    const button = picker.querySelector('button.primary');
    assert.ok(!button.disabled);
    submitted = null;
    button.click();
    assert.ok(submitted?.page);
    return submitted.page;
  };
  const refs = new Set(), aliases = [];
  const grades = { 10: 0, 11: 0, 12: 0 };
  let paired = 0, readonly = 0, outside = 0, shortcuts = 0, prior = 0, intros = 0, repeated = 0, mixed = 0;
  for (const t of topics) {
    const picker = await show(t);
    const nodes = sources();
    assert.equal(nodes.length, t.editions.length);
    const expected = new Map(), tasks = [];
    if (t.editions.some(e => (e.grade ?? t.grade) < 10)) mixed++;
    for (const [i, e] of t.editions.entries()) {
      const p = detail.physics_pages[i];
      const buttons = nodes[i].querySelectorAll('.source-practice');
      if (p && e.diagnostic_questions?.length) {
        const k = key(e);
        if (!expected.has(k)) expected.set(k, e);
        else if (e.grade >= 10) aliases.push([t, e]);
      }
      if ((e.grade ?? t.grade) < 10) {
        assert.equal(buttons.length, 0);
        continue;
      }
      checkLinks(nodes[i], e, p);
      if (!p) {
        assert.doesNotMatch(e.reference, /jks-ai[.]bdfz[.]net|ykt[.]cbern[.]com[.]cn/);
        assert.equal(buttons.length, 0);
        outside++;
        continue;
      }
      refs.add(e.reference);
      if (e.location.startsWith('教材绪论')) {
        assert.match(p.note, /^绪论单独编页/);
        intros++;
      }
      if (duplicateNumber(p)) {
        assert.deepEqual([p.printed, p.pdf], [1, 14]);
        assert.match(p.note, /页脚实印 3/);
        repeated++;
      }
      if (e.reader) {
        copied = null;
        nodes[i].querySelector('.source-copy').click();
        await tick();
        assert.equal(copied, e.reference);
      }
      if (e.diagnostic_questions?.length) {
        paired++;
        assert.equal(buttons.length, 0);
      } else {
        readonly++;
        tasks.push([i, e]);
      }
    }
    const choices = [...expected.values()];
    if (!expected.size) assert.equal(picker, null);
    else {
      const [book, page] = picker.querySelectorAll('select');
      for (const opt of book.options) {
        change(book, opt.value);
        for (const item of page.options) {
          change(page, item.value);
          if (!item.value) {
            assert.ok(picker.querySelector('button.primary').disabled);
            continue;
          }
          const choice = start(picker);
          const k = key({ ...choice, name: choice.edition });
          const e = expected.get(k);
          assert.ok(e, t.id + ' / ' + k);
          assert.deepEqual(choice, selection(t, e));
          assert.equal(opt.value, [choice.grade + ' 年级', e.band, e.name, e.volume].join(' · '));
          expected.delete(k);
          if (choice.grade < 10) continue;
          const note = picker.querySelector('.meta');
          checkLinks(note, e, senior[e.reference], true);
          if (t.grade > choice.grade) {
            assert.ok(note.textContent.includes('知识点主年级为 ' + t.grade + ' 年级'));
            prior++;
          }
          grades[choice.grade]++;
        }
      }
      assert.equal(expected.size, 0, t.id);
    }
    for (const [i, reading] of tasks) {
      const candidates = choices.filter(e => e.grade === reading.grade && e.name === reading.name
        && e.volume === reading.volume);
      assert.ok(candidates.length);
      for (const [j, e] of candidates.entries()) {
        // Each click re-renders the detail view. Always act on a live button.
        const buttons = sources()[i].querySelectorAll('.source-practice');
        assert.equal(buttons.length, candidates.length);
        const prefix = candidates.length === 1 ? '同册练习' : '同册练习 ' + (j + 1);
        assert.equal(buttons[j].textContent, prefix + ' · ' + folio(senior[e.reference]));
        assert.equal(buttons[j].title, e.location);
        submitted = null;
        buttons[j].click();
        await tick();
        assert.equal(submitted, null);
        const current = find('#detail .page-picker');
        assert.equal(w.document.activeElement, current.querySelector('button.primary'));
        assert.deepEqual(start(current), selection(t, e));
        shortcuts++;
      }
    }
  }
  assert.deepEqual(refs, new Set(Object.keys(senior)));
  assert.deepEqual(grades, { 10: 862, 11: 564, 12: 331 });
  assert.deepEqual([topics.length, mixed, refs.size, paired, readonly, outside, shortcuts, aliases.length, prior],
    [1307, 76, 1838, 1790, 633, 224, 904, 33, 25]);
  assert.deepEqual([intros, repeated], [6, 1]);
  const filters = find('#filters').elements;
  filters.grade.value = '9';
  for (const [t, e] of aliases) {
    assert.deepEqual(start(await show(t, w.practiceKey('page', e, e.grade))), selection(t, e));
  }
  // These two senior readings share a topic and question pair with grade 9.
  // Keep the readings visible, but only offer a shortcut to an eligible exercise.
  const t = topics.find(t => t.id === 'physics.parallel-resistance-equivalent');
  const juniorEntry = t.editions.find(x => x.grade === 9 && x.diagnostic_questions?.length);
  const e = t.editions.find(x => x.grade === 11 && x.diagnostic_questions?.length);
  const filtered = async (scope, expected) => {
    for (const field of ['grade', 'band', 'edition', 'volume', 'unit']) {
      filters[field].value = scope[field] ?? '';
      assert.equal(filters[field].value, String(scope[field] ?? ''));
    }
    const picker = await show(t);
    const nodes = sources();
    assert.equal(nodes.length, t.editions.length);
    assert.deepEqual(nodes.map(n => n.querySelectorAll('.source-practice').length),
      expected === e ? [0, 1, 1, 0, 0] : [0, 0, 0, 0, 0], JSON.stringify(scope));
    if (expected) assert.deepEqual(start(picker), selection(t, expected));
    else assert.equal(picker, null);
  };
  await filtered({ grade: 9 }, juniorEntry);
  assert.deepEqual(start(await show(t, w.practiceKey('page', e, 11))), selection(t, e));
  await filtered({ grade: 10 }, null);
  await filtered({ grade: 11 }, e);
  for (const entry of [juniorEntry, e]) {
    await filtered({ band: entry.band }, entry);
    await filtered({ edition: entry.name }, entry);
    await filtered({ volume: entry.volume }, entry);
  }
  await filtered({ volume: e.volume, unit: juniorEntry.unit }, null);
  await filtered({ edition: e.name, unit: e.unit }, e);
  await filtered({ grade: 11, edition: e.name, volume: e.volume, unit: e.chapter }, e);
  assert.equal(await show(t, w.practiceKey('page', e, 9)), null);
  assert.ok(find('#detail').textContent.includes('与当前教材记录不符'));
  console.log(`R799 physics UI OK · ${paired} entries, ${readonly} readings, ${shortcuts} shortcuts, ${mixed} mixed topics`);
}

check().catch(error => { console.error(error); process.exitCode = 1; }).finally(() => w.close());
