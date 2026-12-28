// Verify the released server's own API, app.js and HTML against the two independent indexes.
'use strict';
const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');
const { once } = require('node:events');
const { mkdirSync, mkdtempSync, readFileSync, rmSync } = require('node:fs');
const { createServer } = require('node:net');
const { join, resolve } = require('node:path');
const { setTimeout: delay } = require('node:timers/promises');
const { JSDOM } = require('jsdom');

const root = resolve(__dirname, '..');
const read = name => JSON.parse(readFileSync(join(root, 'content', name + '.json'), 'utf8'));
const { topics, questions, sources } = read('subjects/technology-engineering');
const textbook = read('textbooks/engineering-pages');
const standard = 'moe-senior-technology-engineering-2025';
const printedBook = read('textbooks/engineering-standard');

function expectedClauses() {
  const byTopic = new Map(topics.map(t => [t.id, []]));
  const owners = new Map(questions.map(q => [q.id, q.topic]));
  const rules = read('standards/technology-engineering');
  const indexed = new Map();
  for (const m of printedBook.modules) {
    const key = m.category + ' · ' + m.title + ' · ';
    indexed.set(key + '学业要求', m.academic);
    for (const item of m.requirements) indexed.set(key + '内容要求（' + item.number + '）', item.pages);
  }
  assert.equal(topics.length, 61);
  assert.equal(rules['moe-senior-general-technology-2020'].length, 50);
  assert.equal(rules[standard].length, 51);
  assert.equal(printedBook.offset, 3);
  let spans = 0;
  for (const rule of rules[standard]) {
    const { section, outcome } = rule;
    const printed = indexed.get(section);
    assert.deepEqual(printed, rule.printed_pages, section);
    const pages = printed.map(n => ({
      printed: n, pdf: n + 3, url: printedBook.url + '#page=' + (n + 3),
    }));
    if (pages.length > 1) spans++;
    assert.equal(rule.reference, pages[0].url);
    for (const id of rule.topics) {
      const local = rule.questions.filter(q => owners.get(q) === id).sort();
      assert.ok(local.length, section + ' / ' + id);
      byTopic.get(id).push({ standard, title: printedBook.title, section, outcome, pages, questions: local });
    }
  }
  const matches = [...byTopic.values()].flat();
  assert.equal(spans, 5);
  assert.equal(matches.length, 112);
  assert.equal(matches.flatMap(r => r.questions).length, 279);
  assert.equal(new Set(matches.flatMap(r => r.questions)).size, 173);
  return byTopic;
}

function checkStandard(card, expected, detail) {
  const clauses = detail.standard_pages;
  assert.ok(expected.length);
  assert.equal(clauses.length, expected.length);
  const panel = card.querySelector(':scope > details.standard-pages');
  assert.ok(panel && !panel.open);
  const count = new Set(expected.flatMap(row => row.questions)).size;
  const summary = panel.querySelector('summary');
  assert.equal(summary.textContent, '查看课标原页 · ' + expected.length + ' 条要求 · 本知识点 ' + count + ' 题');
  summary.click();
  assert.ok(panel.open);
  const nodes = panel.querySelectorAll(':scope > section');
  assert.equal(nodes.length, expected.length);
  const pending = new Map(expected.map(r => [r.section, r]));
  for (const [i, clause] of clauses.entries()) {
    const row = pending.get(clause.section);
    assert.deepEqual({...clause, questions: [...clause.questions].sort()}, row, detail.topic.id + ' / ' + clause.section);
    pending.delete(row.section);
    const node = nodes[i];
    assert.equal(node.querySelector('.meta').textContent, printedBook.title);
    assert.equal(node.querySelector('h3').textContent, row.section);
    assert.equal(node.querySelector('h3 + p').textContent, row.outcome);
    assert.equal(node.querySelector('span').textContent, '直接对应 ' + row.questions.length + ' 题');
    const links = [...node.querySelectorAll('a')];
    assert.deepEqual(links.map(a => a.href), row.pages.map(p => p.url));
    for (const [j, {printed, pdf}] of row.pages.entries()) {
      const link = links[j];
      assert.equal(link.textContent, '印刷第 ' + printed + ' 页（PDF ' + pdf + '）');
      assert.equal(link.target, '_blank');
      assert.ok(link.relList.contains('noopener') && link.relList.contains('noreferrer'));
    }
  }
  assert.equal(pending.size, 0);
  assert.equal(panel.querySelectorAll('a').length, expected.flatMap(r => r.pages).length);
  summary.click();
  assert.ok(!panel.open);
}

function checkReading(node, e, inPicker = false) {
  const p = textbook[e.reference];
  const expected = [...(inPicker ? [] : [e.reader]), e.reference, p.url];
  const next = p.continuation;
  if (next) {
    assert.equal(p.pdf, 99);
    assert.equal(p.printed, 92);
    assert.deepEqual(next, { printed: 93, pdf: 100, url: p.url.split('#')[0] + '#page=100' });
    expected.push(next.url);
  }
  const links = [...node.querySelectorAll('a')];
  assert.deepEqual(links.map(a => a.getAttribute('href')), expected, e.location);
  const restricted = e.reference.startsWith('https://v2.ykt.cbern.com.cn/');
  const warning = '（上次访问受限）';
  for (const link of links) {
    const old = restricted && [e.reader, e.reference].includes(link.getAttribute('href'));
    assert.equal(link.textContent.endsWith(warning), old, link.href);
  }
  assert.equal(node.textContent.includes('请打开已核对的整册 PDF。'), restricted, e.reference);
  assert.equal(node.querySelector('.it-note')?.textContent, p.note);
  const numbers = [...node.querySelectorAll('strong')];
  assert.equal(numbers.length, next ? 2 : 1);
  assert.equal(numbers[0].textContent, '正文印刷第 ' + p.printed + ' 页 · 整册 PDF 第 ' + p.pdf + ' 页');
  if (next) assert.equal(numbers[1].textContent, '续页 · 印刷第 93 页（PDF 100）');
  for (const [i, number] of numbers.entries()) {
    const a = number.closest('a');
    assert.equal(a.href, (i ? next : p).url);
    assert.equal(a.referrerPolicy, 'no-referrer');
    assert.equal(a.target, '_blank');
    assert.ok(a.relList.contains('noopener') && a.relList.contains('noreferrer'));
  }
}

// Preserve the first registered label for an identical same-book page and pair.
function exercises(entries) {
  const choices = new Map();
  for (const e of entries) if (e.diagnostic_questions?.length) {
    const key = JSON.stringify([e.grade, e.name, e.volume, e.reference, [...e.diagnostic_questions].sort()]);
    if (!choices.has(key)) choices.set(key, e);
  }
  return [...choices.values()];
}

function request(t, e) {
  return { topic: t.id, grade: e.grade, edition: e.name, volume: e.volume, unit: e.unit,
    chapter: e.chapter, reference: e.reference, diagnostic_questions: e.diagnostic_questions || [] };
}

// POST the exact page selected by the UI. Reject bare readings even when they
// share an original image with a separate exercise registration.
async function gradePairs(base, selected) {
  const post = async (path, data, status = 200) => {
    const response = await fetch(base + path, {method: 'POST',
      headers: {'Content-Type': 'application/json'}, body: JSON.stringify(data)});
    const body = await response.json();
    assert.equal(response.status, status, path + ' / ' + (body.error || data.page?.chapter));
    return body;
  };
  const learner = await post('/api/learners', {nickname: 'R804 原页核对'});
  const path = '/api/learners/' + learner.id + '/diagnoses';
  const bank = new Map(questions.map(q => [q.id, q]));
  let answers = 0, rejected = 0;
  for (const t of topics) for (const e of t.editions) {
    const page = request(t, e);
    if (!page.diagnostic_questions.length || page.grade !== t.grade) {
      const invalid = page.diagnostic_questions.length ? {...page, grade: t.grade} : page;
      const result = await post(path, {page: invalid, budget: 2}, 400);
      assert.match(result.error, /未找到这一页的配套题组/);
      rejected++;
    }
    if (!page.diagnostic_questions.length) continue;
    const key = JSON.stringify(page);
    // The 47 extra labels must remain addressable even when folded in the picker.
    const entry = selected.get(key) || page;
    let session = await post(path, {page: entry, budget: 2});
    const pending = new Set(page.diagnostic_questions);
    for (let i = 0; i < 2; i++) {
      const q = bank.get(session.next.id);
      assert.ok(pending.delete(q.id), q.id);
      assert.equal(q.topic, t.id);
      assert.equal(session.next.prompt, q.prompt);
      const answer = q.type === 'number' ? String(q.value) : q.options[q.correct];
      const result = await post(path + '/' + session.id + '/answer', { question: q.id, answer, hint_used: false });
      assert.equal(result.correction.correct, true, q.id);
      session = result.session;
      answers++;
    }
    assert.equal(session.next, null);
    assert.equal(session.report.answered, 2);
    assert.equal(pending.size, 0);
  }
  assert.deepEqual([selected.size, answers, rejected], [69, 232, 37]);
}

async function check(base, byTopic) {
  const get = async path => {
    const response = await fetch(base + path);
    assert.ok(response.ok, path);
    return response.text();
  };
  const { window: w } = new JSDOM(await get('/'), {url: base, runScripts: 'outside-only'});
  const doc = w.document;
  const card = doc.querySelector('#detail');
  const gradeFilter = doc.querySelector('#filters [name=grade]');
  const selected = new Map();
  let detail, selection;
  w.HTMLCanvasElement.prototype.getContext = () => ({
    setLineDash() {}, beginPath() {}, moveTo() {}, bezierCurveTo() {}, stroke() {},
    lineTo() {}, strokeRect() {}, arc() {}, fill() {}, fillText() {},
  });
  w.fetch = async (path, options) => {
    assert.ok(path.startsWith('/api/'), path);
    const response = await fetch(base + path, options);
    assert.ok(response.ok, path);
    if (/^\/api\/topics\/[^/?]+$/.test(path)) detail = await response.clone().json();
    return response;
  };
  const open = async t => {
    detail = null;
    await w.select(t.id);
    assert.ok(doc.querySelector('#notice').hidden);
    assert.equal(w.location.hash, '#topic=' + encodeURIComponent(t.id));
    assert.equal(detail.topic.id, t.id);
    assert.equal(card.querySelector('h2').textContent, t.title);
  };
  const verifyChoice = (t, e) => {
    const picker = card.querySelector('.page-picker');
    const [edition, page] = picker.querySelectorAll('select');
    assert.equal(edition.value, [e.grade + ' 年级', '高中', e.name, e.volume].join(' · '));
    assert.equal(page.selectedOptions[0].textContent, e.chapter + ' · ' + e.location);
    const note = picker.querySelector('p.meta');
    checkReading(note, e, true);
    assert.equal(note.textContent.includes('知识点主年级为 ' + t.grade + ' 年级'), t.grade > e.grade);
    selection = null;
    picker.querySelector('button.primary').click();
    assert.deepEqual(selection, {page: request(t, e)});
    selected.set(JSON.stringify(request(t, e)), selection.page);
    assert.ok(doc.querySelector('#quiz .meta').textContent.includes(e.location));
  };

  try {
    const js = await get('/app.js');
    assert.equal(js, readFileSync(join(root, 'ui/app.js'), 'utf8'), 'rebuild the server after editing ui/app.js');
    w.eval(js);
    // The grade menu is populated asynchronously by the real coverage response.
    const end = Date.now() + 30000;
    while (gradeFilter.options.length < 13 && Date.now() < end) await delay(50);
    assert.equal(gradeFilter.options.length, 13);
    const showStart = w.showStart, select = w.select;
    let jump;
    w.showStart = (config, location) => {
      selection = JSON.parse(JSON.stringify(config));
      showStart(config, location);
    };
    w.select = (...args) => (jump = select(...args));
    const refs = new Set();
    let paired = 0, readonly = 0, options = 0, shortcuts = 0, continued = 0, crossGrade = 0;
    for (const t of topics) {
      await open(t);
      assert.deepEqual(detail.topic.editions, t.editions, t.id);
      checkStandard(card, byTopic.get(t.id), detail);
      const pages = {}, practice = [];
      const citations = [...card.querySelectorAll(':scope > p.source')];
      assert.equal(citations.shift().querySelector('a').href, sources[t.source].url);
      assert.equal(citations.length, t.editions.length);
      const choices = exercises(t.editions);
      const jumps = [];
      for (const [i, e] of t.editions.entries()) {
        const p = textbook[e.reference];
        pages[i] = p;
        if (p.continuation) continued++;
        refs.add(e.reference);
        checkReading(citations[i], e);
        const buttons = citations[i].querySelectorAll('button.source-practice');
        if (e.diagnostic_questions?.length) {
          practice.push(i);
          assert.equal(buttons.length, 0);
          continue;
        }
        readonly++;
        const related = choices.filter(v => e.grade === v.grade && e.name === v.name && e.volume === v.volume);
        assert.ok(related.length);
        assert.equal(buttons.length, related.length);
        for (const [j, target] of related.entries()) {
          assert.ok(buttons[j].textContent.endsWith(' · 第 ' + textbook[target.reference].printed + ' 页'));
          assert.equal(buttons[j].title, target.location);
          jumps.push({i, j, target});
        }
      }
      assert.deepEqual(detail.engineering_pages, pages, t.id);
      assert.deepEqual(detail.practice_pages, practice, t.id);
      assert.deepEqual(detail.practice_sections, []);
      paired += practice.length;
      const picker = card.querySelector('.page-picker');
      assert.equal(card.querySelectorAll('.page-picker').length, 1);
      const [book, page] = picker.querySelectorAll('select');
      assert.equal(book.options.length, 1);
      assert.equal(page.options.length, choices.length + Number(choices.length > 1));
      if (choices.length > 1) assert.ok(picker.querySelector('button.primary').disabled);
      for (const [i, e] of choices.entries()) {
        page.value = String(i);
        page.dispatchEvent(new w.Event('change'));
        verifyChoice(t, e);
        options++;
      }
      for (const {i, j, target} of jumps) {
        // Clicking a shortcut must select the exercise, never the read-only chapter.
        const source = card.querySelectorAll(':scope > p.source')[i + 1];
        jump = null;
        source.querySelectorAll('button.source-practice')[j].click();
        assert.ok(jump);
        await jump;
        verifyChoice(t, target);
        shortcuts++;
      }
      if (t.grade !== choices[0].grade || jumps.length) {
        const different = t.grade !== choices[0].grade;
        if (different) crossGrade++;
        gradeFilter.value = String(different ? t.grade : 12);
        assert.ok(gradeFilter.value);
        await open(t);
        assert.equal(card.querySelector('.page-picker, button.source-practice'), null, t.id);
        assert.equal(card.querySelectorAll(':scope > p.source').length, citations.length + 1);
        if (different) {
          gradeFilter.value = String(choices[0].grade);
          await open(t);
          assert.ok(card.querySelector('.page-picker'));
        }
        gradeFilter.value = '';
      }
    }
    assert.deepEqual([refs.size, paired, readonly, options, shortcuts, continued, crossGrade],
      [85, 116, 33, 69, 40, 1, 4]);
    assert.deepEqual([...refs].sort(), Object.keys(textbook).sort());
    const legacy = topics.flatMap(t => t.editions).filter(e => e.reference.startsWith('https://v2.ykt.cbern.com.cn/'));
    assert.equal(legacy.length, 10);
    assert.equal(legacy.filter(e => e.diagnostic_questions?.length).length, 7);
    await gradePairs(base, selected);
    console.log('R804 OK: 61 topics, 51 revised clauses, 149 book entries, 69 choices, 40 same-book links, 232 graded answers, 37 rejections');
  } finally {
    w.close();
  }
}

async function main() {
  const expected = expectedClauses();
  const socket = createServer().listen(0, '127.0.0.1');
  await once(socket, 'listening');
  const port = socket.address().port;
  await new Promise(resolve => socket.close(resolve));
  const base = 'http://127.0.0.1:' + port;
  const folder = join(root, 'target/R804/app');
  mkdirSync(folder, {recursive: true});
  const temp = mkdtempSync(join(folder, 'test-'));
  const child = spawn(resolve(process.argv[2] || join(root, 'target/release/jenny-knowledge')),
    ['serve', join(temp, 'test.sqlite'), String(port)], {stdio: ['ignore', 'ignore', 'inherit']});
  const ended = new Promise(resolve => child.once('close', resolve));
  let startupError;
  child.once('error', error => { startupError = error; });
  try {
    const deadline = Date.now() + 240000;
    while (Date.now() < deadline) {
      if (startupError) throw startupError;
      assert.equal(child.exitCode, null, 'server stopped during startup');
      const response = await fetch(base).catch(() => null);
      if (response) {
        await response.text();
        return await check(base, expected);
      }
      await delay(300);
    }
    throw new Error('Server startup timed out');
  } finally {
    child.kill();
    await ended;
    rmSync(temp, {force: true, recursive: true});
  }
}

main().catch(error => { console.error(error); process.exitCode = 1; });
