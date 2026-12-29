// Exercise the real chemistry and geography pickers with the two book registers.
'use strict';
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { JSDOM } = require('jsdom');
const read = file => readFileSync(join(__dirname, '..', file), 'utf8');
const data = file => JSON.parse(read('content/' + file + '.json'));
const shared = data('curriculum').topics;
const { window: w } = new JSDOM(read('ui/index.html'), { url: 'https://localhost/', runScripts: 'outside-only' });
const find = selector => w.document.querySelector(selector);
const tick = () => new Promise(resolve => setImmediate(resolve));
const sources = () => [...w.document.querySelectorAll('#detail > .source')].slice(1);
const change = (select, value) => {
  select.value = value;
  assert.equal(select.value, value);
  select.dispatchEvent(new w.Event('change'));
};
const key = e => JSON.stringify([e.grade, e.name, e.volume, e.reference, [...e.diagnostic_questions].sort()]);
const selection = (t, e) => ({ topic: t.id, grade: e.grade, edition: e.name, volume: e.volume,
  unit: e.unit, chapter: e.chapter, reference: e.reference, diagnostic_questions: e.diagnostic_questions });
const folio = page => page.printed ? '第 ' + page.printed + ' 页' : '卷末独立图版 · 元素周期表';

function checkLinks(node, e, page, picker = false) {
  const links = [...node.querySelectorAll('a')];
  const shown = picker ? [e.reference] : [e.reader, e.reference];
  const urls = [...new Set([...shown, page?.url, page?.scan].filter(Boolean))];
  assert.deepEqual(links.map(a => a.getAttribute('href')), urls, e.location);
  assert.equal(node.querySelector('.it-note')?.textContent, page?.note);
  const label = node.querySelector('strong');
  if (!page) return assert.equal(label, null);
  if (!page.printed) {
    assert.match(page.note, /^卷末独立图版/);
    assert.match(e.location, /元素周期表/);
    assert.doesNotMatch(node.textContent, /第\s*0\s*页|目录后导问/);
  }
  const prefix = !page.printed ? '' : /未印页码|图面上不可辨/.test(page.note)
    ? (page.note.includes('目录') ? '目录与邻页定位' : '相邻定位') : page.pdf ? '正文印刷' : '书影';
  assert.equal(label.textContent, prefix + folio(page) + (page.pdf ? ' · 整册 PDF 第 ' + page.pdf + ' 页' : ''));
  for (const a of links) {
    if (shown.includes(a.getAttribute('href'))) continue;
    assert.equal(a.target, '_blank');
    assert.equal(a.referrerPolicy, 'no-referrer');
    assert.ok(a.relList.contains('noopener') && a.relList.contains('noreferrer'));
    if (a.href === page.scan) {
      assert.equal(a.textContent, '国家平台第 ' + /\/image\/(\d+)\.jpg$/.exec(a.href)[1] + ' 图');
    } else assert.equal(a.querySelector('strong'), label);
  }
}

let detail, submitted;
const show = async (t, pick = null) => {
  await w.select(t.id, false, pick);
  assert.ok(find('#notice').hidden);
  return find('#detail .page-picker');
};
const start = box => {
  const button = box.querySelector('button.primary');
  assert.ok(!button.disabled);
  submitted = null;
  button.click();
  assert.ok(submitted?.page);
  return submitted.page;
};

async function checkSubject(subject, stem, stats, outsideBook) {
  const senior = data('textbooks/' + stem + '-senior-pages');
  const junior = data('textbooks/' + stem + '-pages');
  const topics = [...shared, ...data('subjects/' + stem).topics]
    .filter(t => t.subject === subject && t.editions.some(e => (e.grade ?? t.grade) >= 10));
  const refs = new Set(), plates = new Set();
  const priorRefs = new Set();
  const grades = { 10: 0, 11: 0, 12: 0 };
  let paired = 0, readonly = 0, outside = 0, aliases = 0, shortcuts = 0, noMatch = 0, mixed = 0, four = 0, prior = 0;
  const filters = find('#filters');
  for (const t of topics) {
    filters.reset();
    const pages = {}, practice = [], choices = new Map(), duplicate = [], tasks = [];
    for (const [i, e] of t.editions.entries()) {
      const page = (e.grade >= 10 ? senior : junior)[e.reference];
      if (!page) continue;
      pages[i] = page;
      if (!e.diagnostic_questions?.length) continue;
      practice.push(i);
      if (!choices.has(key(e))) choices.set(key(e), e);
      else if (e.grade >= 10) duplicate.push(e);
    }
    detail = { topic: t, [stem + '_pages']: pages, practice_pages: practice,
      practice_sections: [], sample_questions: [], source: { url: '/', label: '课标' } };
    const picker = await show(t);
    const nodes = sources();
    assert.equal(nodes.length, t.editions.length);
    for (const [i, e] of t.editions.entries()) {
      const buttons = nodes[i].querySelectorAll('.source-practice');
      if (e.grade < 10 || !pages[i] || e.diagnostic_questions?.length) assert.equal(buttons.length, 0);
      if (e.grade < 10) continue;
      checkLinks(nodes[i], e, pages[i]);
      if (!pages[i]) {
        if (/ykt[.]cbern[.]com[.]cn|jks-ai[.]bdfz[.]net/.test(e.reference)) {
          if (outsideBook) outsideBook(e, junior);
          else {
            assert.equal(subject, '地理');
            assert.match(e.name, /跨学科|高中化学/);
          }
        }
        outside++;
        continue;
      }
      refs.add(e.reference);
      if (!pages[i].printed) plates.add(e.reference);
      if (e.diagnostic_questions?.length) {
        paired++;
        if (e.diagnostic_questions.length === 4) four++;
      } else {
        readonly++;
        if (/^https:\/\/(moodle\.scnu\.edu\.cn|www\.hxzxs\.cn)\//.test(e.reference)) {
          assert.equal(subject, '化学');
          assert.equal(e.name, '人教版（2017课标）');
          assert.ok(pages[i].note && pages[i].url && pages[i].scan);
          priorRefs.add(e.reference);
        }
        tasks.push([i, e]);
      }
    }
    const all = [...choices.values()];
    if (!choices.size) assert.equal(picker, null);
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
          const pick = start(picker);
          const k = key({ ...pick, name: pick.edition });
          const e = choices.get(k);
          assert.ok(e, t.id + ' / ' + k);
          assert.deepEqual(pick, selection(t, e));
          choices.delete(k);
          if (e.grade < 10) continue;
          assert.equal(opt.value, [e.grade + ' 年级', '高中', e.name, e.volume].join(' · '));
          const note = picker.querySelector('.meta');
          checkLinks(note, e, senior[e.reference], true);
          if (t.grade > e.grade) {
            assert.ok(note.textContent.includes('知识点主年级为 ' + t.grade + ' 年级'));
            prior++;
          }
          grades[e.grade]++;
        }
      }
      assert.equal(choices.size, 0);
    }
    for (const [i, reading] of tasks) {
      const candidates = all.filter(e => e.name === reading.name && e.volume === reading.volume && e.grade === reading.grade);
      assert.equal(sources()[i].querySelectorAll('.source-practice').length, candidates.length);
      if (!candidates.length) noMatch++;
      for (const [j, e] of candidates.entries()) {
        const button = sources()[i].querySelectorAll('.source-practice')[j];
        const caption = candidates.length === 1 ? '同册练习' : '同册练习 ' + (j + 1);
        assert.equal(button.textContent, caption + ' · ' + folio(senior[e.reference]));
        const inferred = subject === '地理' && /图面上不可辨/.test(senior[e.reference].note);
        assert.equal(button.title, inferred ? e.location.replace('印刷第', '书中页序第') : e.location);
        submitted = null;
        button.click();
        await tick();
        assert.equal(submitted, null);
        const current = find('#detail .page-picker');
        assert.equal(w.document.activeElement, current.querySelector('button.primary'));
        assert.deepEqual(start(current), selection(t, e));
        shortcuts++;
      }
    }
    filters.elements.band.value = '初中';
    for (const e of duplicate) {
      assert.deepEqual(start(await show(t, w.practiceKey('page', e, e.grade))), selection(t, e));
      aliases++;
    }
    const high = all.find(e => e.grade >= 10);
    const low = all.find(e => e.grade < 10);
    if (high && low) {
      mixed++;
      filters.elements.grade.value = String(low.grade);
      const scoped = await show(t);
      assert.ok(scoped);
      assert.equal(find('#detail .source-practice'), null);
      for (const option of scoped.querySelector('select').options) assert.ok(option.value.startsWith(low.grade + ' 年级'));
      assert.equal(await show(t, w.practiceKey('page', high, low.grade)), null);
      assert.deepEqual(start(await show(t, w.practiceKey('page', high, high.grade))), selection(t, high));
    }
  }
  assert.deepEqual(refs, new Set(Object.keys(senior)));
  assert.equal(priorRefs.size, subject === '化学' ? 27 : 0);
  assert.deepEqual([paired, readonly, outside, aliases, shortcuts, noMatch, mixed, four, prior,
    plates.size, ...Object.values(grades)], stats);
  console.log(subject, { paired, readonly, outside, aliases, shortcuts, noMatch, mixed, four, grades });
}

async function check(subjects, suites) {
  w.HTMLCanvasElement.prototype.getContext = () => ({});
  w.fetch = async url => {
    const base = '/api/topics/' + detail?.topic.id;
    const value = {
      '/api/coverage': { subjects },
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
  for (const args of suites) await checkSubject(...args);
}

module.exports = (subjects, suites) => check(subjects, suites).finally(() => w.close());
if (require.main === module) {
  module.exports({ 化学: 1058, 地理: 940 }, [
    ['化学', 'chemistry', [1437, 449, 354, 11, 583, 0, 37, 1, 11, 5, 315, 766, 345]],
    ['地理', 'geography', [896, 231, 1034, 60, 283, 13, 21, 0, 32, 0, 291, 524, 21]],
  ]).catch(error => { console.error(error); process.exitCode = 1; });
}
