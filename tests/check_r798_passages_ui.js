// Run with jsdom. The reading index supplies the API response, the audit supplies expectations.
'use strict';
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { JSDOM } = require('jsdom');

const read = file => readFileSync(join(__dirname, '..', file), 'utf8');
const data = file => JSON.parse(read(file));
const { rows } = data('handoff/R798/legacy.json');
const books = data('content/textbooks/reading-pages.json');
const core = data('content/textbooks/core-pages.json');
const senior = data('content/textbooks/physics-senior-pages.json');
const topics = data('content/curriculum.json').topics.filter(t => books[t.id]);
const { window: w } = new JSDOM(read('ui/index.html'), { url: 'https://localhost/', runScripts: 'outside-only' });
const all = selector => Array.from(w.document.querySelectorAll(selector));

async function check() {
  let detail;
  w.HTMLCanvasElement.prototype.getContext = () => ({});
  w.fetch = async url => {
    const path = '/api/topics/' + detail?.topic.id;
    const result = {
      '/api/coverage': { subjects: { 科学: 1, 物理: 10 } },
      '/api/topics': { items: [], total: 0 },
      '/api/facets': { unit: [], edition: [], volume: [] },
      [path]: detail,
      [path + '/graph']: { nodes: [detail?.topic], links: [] },
    }[url.split('?')[0]];
    assert.ok(result, url);
    return { ok: true, json: async () => result };
  };
  w.eval(read('ui/app.js'));
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(topics.length, 11);
  const counters = { 同版正文: 0, 情境阅读: 0, 补读: 0 };
  for (const topic of topics) {
    const { id, editions } = topic;
    const pages = core[id.split('.')[0]];
    const physics_pages = {};
    if (topic.subject === '物理') {
      editions.forEach((e, i) => {
        const page = ((e.grade ?? topic.grade) > 9 ? senior : pages)[e.reference];
        if (page) physics_pages[i] = page;
      });
    }
    const practice_pages = editions.flatMap((e, i) =>
      e.diagnostic_questions?.length && (physics_pages[i] || pages[e.reference]) ? [i] : []);
    detail = { topic, practice_pages, practice_sections: [], source: { url: '/', label: '课标' }, sample_questions: [] };
    if (topic.subject === '物理') detail.physics_pages = physics_pages;
    const pickers = () => all('#detail .page-picker').map(node => node.outerHTML);
    await w.select(id, false);
    const before = pickers();
    assert.ok(before.length);
    detail.reading_pages = Object.fromEntries(Object.entries(books[id]).map(([i, { previous, ...page }]) => {
      assert.deepEqual(previous, editions[i]);
      return [i, page];
    }));
    await w.select(id, false);
    assert.deepEqual(pickers(), before, id);
    const sources = all('#detail p.source').slice(1); // The topic citation precedes its editions.
    assert.equal(sources.length, editions.length);
    for (const [i, node] of sources.entries()) {
      const row = rows.find(r => r.topic === id && r.index === i);
      const links = Array.from(node.querySelectorAll('a'));
      const readings = links.filter(link => /^(同版正文|情境阅读|补读) · /.test(link.textContent));
      if (!row) {
        assert.equal(readings.length, 0);
        continue;
      }
      assert.ok(!practice_pages.includes(i) && practice_pages.includes(row.practice.index));
      assert.equal(links[0].getAttribute('href'), row.previous.reference);
      assert.equal(readings.length, 1 + row.supplements.length);
      for (const [j, page] of [row, ...row.supplements].entries()) {
        const label = j ? '补读' : row.scope === 'context' ? '情境阅读' : '同版正文';
        const link = readings[j];
        assert.equal(link.textContent, label + ' · 印刷第 ' + page.printed + ' 页（PDF 第 ' + page.pdf + ' 页）');
        assert.equal(link.getAttribute('href'), page.url);
        assert.equal(link.referrerPolicy, 'no-referrer');
        assert.ok(node.textContent.includes(page.note), id);
        counters[label]++;
      }
    }
    assert.ok(w.document.querySelector('#notice').hidden);
  }
  assert.deepEqual(counters, { 同版正文: 12, 情境阅读: 1, 补读: 3 });
}

check().then(() => console.log('R798 reading links OK · 11 topics, 13 original entries, 3 supplements, unchanged practice'))
  .catch(error => { console.error(error); process.exitCode = 1; })
  .finally(() => w.close());
