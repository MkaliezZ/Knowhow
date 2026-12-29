// An inferred book position changes display text only. Saved exercise keys use the registration.
'use strict';
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { JSDOM } = require('jsdom');
const read = path => readFileSync(join(__dirname, '..', path), 'utf8');
const data = path => JSON.parse(read('content/' + path + '.json'));
const topics = [...data('curriculum').topics, ...data('subjects/geography').topics]
  .filter(t => t.subject === '地理');
const junior = data('textbooks/geography-pages');
const senior = data('textbooks/geography-senior-pages');
const { window: w } = new JSDOM(read('ui/index.html'), { url: 'https://localhost/', runScripts: 'outside-only' });

async function check() {
  let detail, submitted;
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
  await new Promise(resolve => setImmediate(resolve));
  w.showStart = ({page}, caption) => { submitted = [JSON.parse(JSON.stringify(page)), caption]; };

  const totals = { unnumbered: 0, illegible: 0, practice: 0, reading: 0 };
  const references = new Set();
  for (const topic of topics) {
    const geography_pages = {}, practice_pages = [], changes = [];
    for (const [i, e] of topic.editions.entries()) {
      const grade = e.grade ?? topic.grade;
      const page = (grade >= 10 ? senior : junior)[e.reference];
      if (!page) continue;
      geography_pages[i] = page;
      if (e.diagnostic_questions?.length) practice_pages.push(i);
      const inferred = /未印页码|图面上不可辨/.test(page.note);
      const label = new RegExp('印刷第\\s*' + page.printed + '\\s*页');
      const expected = inferred && label.test(e.location)
        ? e.location.replace(label, text => text.replace('印刷', '书中页序')) : e.location;
      assert.equal(w.pageLocation(topic, e, page), expected, topic.id);
      if (expected === e.location) continue;
      references.add(e.reference);
      totals[page.note.includes('未印页码') ? 'unnumbered' : 'illegible']++;
      changes.push({ i, e, grade, expected });
    }
    if (!changes.length) continue;
    detail = { topic, geography_pages, practice_pages, practice_sections: [], sample_questions: [],
      source: { url: '/', label: '课标' } };
    await w.select(topic.id, false);
    const sources = [...w.document.querySelectorAll('#detail > .source')].slice(1);
    for (const { i, e, grade, expected } of changes) {
      assert.ok(sources[i].textContent.includes(expected), topic.id);
      assert.ok(sources[i].textContent.includes(geography_pages[i].note));
      if (!e.diagnostic_questions?.length) { totals.reading++; continue; }
      const saved = JSON.stringify(['page', grade, e.name, e.volume, e.unit, e.chapter,
        e.reference, e.location, [...e.diagnostic_questions].sort()]);
      assert.equal(w.practiceKey('page', e, grade), saved);
      await w.select(topic.id, false, saved);
      const box = w.document.querySelector('#detail .page-picker');
      assert.ok(box.querySelector('.meta').textContent.startsWith(expected));
      assert.ok(box.querySelectorAll('select')[1].selectedOptions[0].textContent.endsWith(expected));
      submitted = null;
      box.querySelector('button.primary').click();
      assert.deepEqual(submitted, [{ topic: topic.id, grade, edition: e.name, volume: e.volume,
        unit: e.unit, chapter: e.chapter, reference: e.reference, diagnostic_questions: e.diagnostic_questions }, expected]);
      totals.practice++;
    }
  }
  assert.deepEqual(totals, { unnumbered: 13, illegible: 16, practice: 27, reading: 2 });
  assert.equal(references.size, 25);
  console.log('R817 geography', totals, references.size, 'references');
}
check().catch(error => { console.error(error); process.exitCode = 1; }).finally(() => w.close());
