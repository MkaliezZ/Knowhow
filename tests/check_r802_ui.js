// Run the actual detail and start screens. Only the HTTP boundary is mocked.
'use strict';
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { JSDOM } = require('jsdom');
const read = file => readFileSync(join(__dirname, '..', file), 'utf8');
const data = name => JSON.parse(read('content/' + name + '.json'));
const pairs = data('textbooks/source-pairs');
const sides = ['registered', 'parallel'];
const topics = new Map();
const questions = new Map();
let unrelated;
for (const name of ['curriculum', ...['information-technology-senior', 'history', 'chemistry',
  'biology', 'geography', 'politics', 'science'].map(s => 'subjects/' + s)]) {
  const book = data(name);
  for (const item of book.questions) {
    if (pairs[item.topic]) questions.set(item.id, item);
  }
  for (const topic of book.topics) {
    if (!pairs[topic.id]) {
      if (topic.subject === '地理') unrelated ??= topic;
      continue;
    }
    assert.ok(!topics.has(topic.id));
    topics.set(topic.id, topic);
  }
}
const { window: w } = new JSDOM(read('ui/index.html'), { url: 'https://localhost/', runScripts: 'outside-only' });
const find = s => w.document.querySelector(s);
const tick = () => new Promise(resolve => setImmediate(resolve));
const includes = (node, text) => assert.ok(node.textContent.includes(text), text + ' missing in ' + node.textContent);
const notice = () => assert.ok(find('#notice').hidden, find('#notice').textContent);
const posted = [];
let detail;

function response(topic) {
  const body = { topic, practice_pages: [], practice_sections: [], sample_questions: [],
    source: { url: '/', label: '课标' } };
  if (pairs[topic.id]) {
    body.source_pairs = pairs[topic.id].map(row => {
      const result = { ...row };
      for (const side of sides) {
        const { previous, ...shown } = row[side];
        assert.deepEqual(topic.editions[shown.index], previous, row.id + ' ' + side);
        result[side] = shown;
      }
      return result;
    });
  }
  return body;
}

w.HTMLCanvasElement.prototype.getContext = () => ({});
w.localStorage.setItem('jenny-knowledge-learner', 'reader');
w.fetch = async (url, options) => {
  const base = '/api/topics/' + detail?.topic.id;
  if (options.method === 'POST') {
    assert.equal(url, '/api/learners/reader/diagnoses');
    const body = JSON.parse(options.body);
    posted.push(body);
    const { topic, prompt, options: choices } = questions.get(body.reading.diagnostic_questions[0]);
    return { ok: true, json: async () => ({ names: {}, report: { answered: 0, budget: body.budget },
      next: { topic, prompt, options: choices } }) };
  }
  const value = {
    '/api/coverage': { subjects: { 地理: 1 } },
    '/api/topics': { items: [], total: 0 },
    '/api/facets': { unit: [], edition: [], volume: [] },
    [base]: detail,
    [base + '/graph']: { nodes: [detail?.topic], links: [] },
  }[url.split('?')[0]];
  assert.ok(value, url);
  return { ok: true, json: async () => value };
};

async function checkSide(card, pair, side) {
  const node = card.querySelector('.source-side[data-side="' + side + '"]');
  const { index, locator, url } = pair[side];
  const topic = detail.topic;
  const ed = topic.editions[index];
  const tag = pair.id + ' ' + side;
  assert.ok(node, tag);
  const title = side === 'registered' ? '原登记' : '另册';
  const grade = (ed.grade_range?.join('–') ?? ed.grade) + ' 年级';
  assert.equal(node.querySelector('h3').textContent, title + ' · ' + grade, tag);
  assert.equal(node.querySelector('p').textContent, locator, tag);
  const links = [...node.querySelectorAll('a')];
  const expected = [[ed.name + ' · ' + ed.volume, url]];
  if (pair.extra && side === 'registered') expected.push([pair.extra.label, pair.extra.url]);
  assert.deepEqual(links.map(a => [a.textContent, a.getAttribute('href')]), expected, tag);
  for (const link of links) {
    assert.equal(link.target, '_blank');
    assert.ok(link.relList.contains('noopener') && link.relList.contains('noreferrer'));
  }
  const buttons = [...node.querySelectorAll('button')];
  if (pair.id === 'V065' && side === 'registered') {
    assert.equal(ed.diagnostic_questions?.length || 0, 0);
    assert.equal(buttons.length, 0);
    includes(node, '仅供阅读');
    return;
  }
  assert.equal(buttons.length, 1, tag);
  assert.equal(buttons[0].textContent, '练习' + title + '题组');
  assert.equal(ed.diagnostic_questions.length, 2);
  const count = posted.length;
  buttons[0].click();
  await tick();
  notice();
  assert.equal(posted.length, count);
  assert.ok(!find('#practice').hidden, tag);
  assert.equal(find('#quiz h2').textContent, topic.title);
  includes(find('#quiz .meta'), [pair.id, title, grade, ed.name, ed.volume, locator].join(' · '));
  assert.equal(find('#quiz input[type=number]'), null);
  const start = find('#quiz button.primary');
  assert.ok(start && !start.disabled);
  start.click();
  await tick();
  notice();
  assert.equal(posted.length, count + 1);
  assert.deepEqual(posted[count], { reading: { topic: topic.id, code: pair.id, side, index,
    reference: ed.reference, diagnostic_questions: ed.diagnostic_questions }, budget: 2 }, tag);
  assert.equal(find('#quiz .question').textContent, questions.get(ed.diagnostic_questions[0]).prompt);
  find('[data-view=library]').click();
  assert.ok(!find('#library').hidden && card.isConnected);
}

async function check() {
  assert.equal(topics.size, 70);
  assert.equal(topics.size, Object.keys(pairs).length);
  w.eval(read('ui/app.js'));
  await tick();
  notice();
  const codes = new Set();
  const supplements = [];
  let locators = 0;
  for (const topic of [...topics.values(), unrelated]) {
    detail = response(topic);
    const entries = detail.source_pairs || [];
    const active = entries.at(-1)?.id;
    find('#filters').elements.q.value = entries.length > 1 ? ' ' + active.toLowerCase() + ' ' : '';
    await w.select(topic.id, false);
    notice();
    const cards = [...w.document.querySelectorAll('#detail details.source-pair')];
    assert.deepEqual(cards.map(c => c.dataset.code), entries.map(r => r.id), topic.id);
    assert.deepEqual(cards.filter(c => c.open).map(c => c.dataset.code), active ? [active] : []);
    for (const [i, pair] of entries.entries()) {
      const card = cards[i];
      assert.ok(!codes.has(pair.id));
      codes.add(pair.id);
      card.open = true;
      includes(card.querySelector('summary'), pair.id);
      includes(card, pair.status);
      includes(card, pair.discussion);
      assert.equal(card.querySelectorAll('.source-side').length, 2);
      const more = card.querySelector('.source-supplement');
      assert.equal(Boolean(more), Boolean(pair.supplement), pair.id);
      if (more) {
        supplements.push(pair.id);
        assert.equal(more.open, false);
        assert.equal(more.closest('.source-side'), null);
        includes(more.querySelector('summary'), pair.supplement.title);
        more.querySelector('summary').click();
        assert.equal(more.open, true);
        includes(more, pair.supplement.note);
        assert.deepEqual(Array.from(more.querySelectorAll('a'), a => [a.textContent, a.href]),
          pair.supplement.links.map(l => [l.label, l.url]));
        locators += more.querySelectorAll('a').length;
        assert.equal(more.querySelector('button'), null);
      }
      assert.equal(card.textContent.includes('题号相同'), pair.id === 'V053');
      for (const side of sides) await checkSide(card, pair, side);
    }
  }
  assert.equal(codes.size, 76);
  assert.deepEqual(supplements.sort(), [
    'V016', 'V020', 'V021', 'V022', 'V023', 'V024', 'V025', 'V026', 'V027', 'V028', 'V029',
    'V030', 'V031', 'V032', 'V033', 'V037', 'V041', 'V042',
    'V044', 'V048', 'V049', 'V052', 'V053', 'V054', 'V056', 'V059', 'V060', 'V206']);
  assert.equal(locators, 73);
  assert.equal(posted.length, 151);
  assert.equal(new Set(posted.map(({ reading: r }) => r.topic + '/' + r.index)).size, 145);
  assert.equal(new Set(posted.map(p => p.reading.diagnostic_questions.join(','))).size, 144);
  assert.equal(new Set(posted.flatMap(p => p.reading.diagnostic_questions)).size, 288);
  const shared = posted.filter(p => p.reading.code === 'V053').map(p => p.reading);
  assert.deepEqual(shared[0].diagnostic_questions, shared[1].diagnostic_questions);
  assert.notEqual(shared[0].reference, shared[1].reference);
  console.log('R802: 70 topics, 76 pairs, 151 reading requests, V065 read-only and V053 shared questions OK');
}

check().catch(error => { console.error(error); process.exitCode = 1; }).finally(() => w.close());
