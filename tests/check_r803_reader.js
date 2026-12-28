// Exercise the two entry points in the distributed ZIP, without network access.
'use strict';
const assert = require('node:assert/strict');
const {execFileSync} = require('node:child_process');
const {join} = require('node:path');
const {runInContext} = require('node:vm');
const {JSDOM} = require('jsdom');

const pack = join(__dirname, '..', 'handoff', 'R803', 'Knowhow-R803-handoff.zip');
const files = JSON.parse(execFileSync(process.env.PYTHON || 'python3', ['-X', 'utf8', '-B', '-c', `
import json, sys, zipfile
with zipfile.ZipFile(sys.argv[1]) as z:
    print(json.dumps({p:z.read(p).decode() for p in z.namelist() if p.endswith(('.html','.js','.css'))},ensure_ascii=False))
`, pack], {encoding:'utf8', maxBuffer:32 * 1024 * 1024}));
const answerKeys = JSON.parse(files['keys.js'].replace(/^const solutions=/, '').replace(/;\s*$/, ''));
const v017 = 'it.encrypted-file-and-key-separation';

function check(teacher) {
  const entry = teacher ? 'teacher.html' : 'index.html';
  const dom = new JSDOM(files[entry], {url:'file:///R803/' + entry, runScripts:'outside-only'});
  const w = dom.window, doc = w.document;
  const $ = id => doc.getElementById(id);
  const scripts = [...doc.scripts].map(s => s.getAttribute('src'));
  assert.deepEqual(scripts, teacher ? ['data.js', 'keys.js', 'reader.js'] : ['data.js', 'reader.js']);
  assert.ok(doc.title.includes(teacher ? '教师版' : '学生版'));
  assert.ok(files[doc.querySelector('link[rel=stylesheet]').getAttribute('href')]);
  const context = dom.getInternalVMContext();
  for (const src of scripts) runInContext(files[src], context, {filename:src});
  assert.equal(runInContext('typeof solutions', context), teacher ? 'object' : 'undefined');
  const {rules, books, lessons, tasks} = runInContext('catalog', context);
  assert.deepEqual([Object.keys(books).length, rules.length, Object.keys(lessons).length,
    Object.keys(tasks).length], [6, 1282, 4956, 13269]);
  assert.deepEqual(Object.keys(tasks).sort(), Object.keys(answerKeys).sort());
  for (const [id, q] of Object.entries(tasks)) {
    assert.ok(Object.keys(q).every(k => ['prompt','type','transfer','hint','figure','unit','options'].includes(k)), id);
  }
  function set(id, value) {
    const node = $(id);
    node.value = String(value);
    assert.equal(node.value, String(value));
    node.dispatchEvent(new w.Event(node.tagName === 'SELECT' ? 'change' : 'input', {bubbles:true}));
  }
  const options = id => Array.from($(id).options, o => o.value);
  const questions = () => [...doc.querySelectorAll('#questions .question')];
  function inspect() {
    const row = rules[$('rule').value], lesson = lessons[$('topic').value];
    const ids = row.groups[$('topic').value];
    const links = [...doc.querySelectorAll('#detail .links a')];
    assert.equal(links.length, row.pages.length);
    row.pages.forEach((p, i) => {
      assert.equal(links[i].href, books[row.code].url + '#page=' + (p+3));
      assert.ok(links[i].textContent.includes('印刷第 ' + p + ' 页'));
    });
    assert.equal(questions().length, ids.length);
    questions().forEach((box, i) => {
      const id = ids[i], q = tasks[id], key = answerKeys[id];
      assert.equal(box.querySelector('h3').textContent, q.prompt);
      const sources = lesson.books.filter(b => b.ids.includes(id));
      const refs = box.querySelectorAll('.reference');
      assert.equal(refs.length, sources.length);
      refs.forEach((ref, j) => {
        assert.equal(ref.querySelector('a').getAttribute('href'), sources[j].url);
        assert.equal(ref.querySelector('p').textContent, sources[j].location);
      });
      const solution = box.querySelector('.answer');
      assert.equal(Boolean(solution), teacher);
      if (!teacher) {
        assert.ok(!box.textContent.includes(id));
        assert.ok(!key.feedback || !box.textContent.includes(key.feedback));
      } else {
        const expected = q.type === 'choice' ? String.fromCharCode(65 + key.correct) + '. ' + q.options[key.correct] :
          q.type === 'number' ? key.value + (key.tolerance ? ' ± ' + key.tolerance : '') + ' ' + q.unit :
          key.accepted.join(' / ') + (key.case_sensitive ? '（区分大小写）' : '');
        assert.equal(solution.querySelector('b').textContent.trim(), ('答案　' + expected).trim());
        assert.equal(solution.querySelector('small').textContent, id);
        assert.equal(solution.querySelector('p').textContent, key.feedback);
      }
    });
  }

  assert.equal(options('grade').length, 13);
  assert.equal(options('rule').length, rules.length);
  assert.equal($('status').textContent, '1282 条要求 · 4956 个知识点');
  inspect();
  // Page 16 continues the general rule but includes only one of the three subrules.
  set('subject','moe-senior-chemistry-2025');
  set('find', '2.7  学生必做实验');
  set('grade', 10);
  for (const [page, count] of [[15,3],[16,2]]) {
    set('printed', page);
    assert.equal(options('rule').length, count);
    for (const n of options('rule')) assert.ok(rules[n].pages.includes(page));
    const general = options('rule').find(n => rules[n].pages.length === 2);
    set('rule', general);
    assert.deepEqual([...rules[general].pages], [15,16]);
    assert.equal(options('topic').length, 3);
    set('topic', options('topic')[2]);
    inspect();
    set('rule', options('rule').find(n => n !== general));
    assert.equal(options('topic').length, 1);
    inspect();
  }
  set('grade', 1);
  assert.ok($('layout').hidden && $('status').textContent.includes('没有匹配项'));
  for (const id of ['rule','topic','detail','questions']) assert.equal($(id).childElementCount, 0);
  $('reset').click();
  for (const id of ['subject','printed','grade','find']) assert.equal($(id).value, '');
  assert.ok(!$('layout').hidden);
  assert.equal(options('rule').length, rules.length);

  // The 2022 edition is used by another question on this topic.
  set('find', 'pep8u2012-p49-basic 人教版（2022课标）');
  assert.ok($('layout').hidden);
  set('find', 'pep8u2012-p49-basic 人教版 八年级上册');
  assert.ok(!$('layout').hidden);
  inspect();
  $('reset').click();

  // Main grade 7, book grade 8. Only the page 35 rule cites the guide's two questions.
  set('grade', 7);
  set('find', v017);
  assert.equal(options('rule').length, 5);
  set('find', v017.toUpperCase() + ' 物联网实践与探索');
  assert.equal(options('rule').length, 1);
  assert.deepEqual(options('topic'), [v017]);
  assert.deepEqual([...rules[$('rule').value].pages], [35]);
  inspect();
  assert.deepEqual(questions().map(q => q.querySelectorAll('.reference').length), [0,1,0,1]);
  const [a,b] = questions();
  assert.ok(b.querySelector('.reference a').textContent.startsWith('8 年级'));
  const optionsA = tasks[v017 + '.q1'].options;
  assert.deepEqual([...a.querySelectorAll('label')].map(n => n.textContent.trim()),
    Array.from(optionsA, (o,i) => String.fromCharCode(65+i) + '. ' + o));
  a.querySelector('label').click();
  b.querySelector('label').click();
  assert.equal(doc.querySelectorAll('input:checked').length, 2);
  $('clear').click();
  assert.equal(doc.querySelectorAll('input:checked').length, 0);
  assert.equal($('topic').value, v017);
  set('grade', 8);
  assert.ok($('layout').hidden);
  $('reset').click();
  set('subject', 'moe-information-technology-2025');
  set('grade', 5);
  set('find', 'r740-sci5a');
  assert.equal(options('rule').length, 2);
  for (const page of [8,10]) {
    set('printed',page);
    assert.equal(options('rule').length,1);
    assert.equal(options('topic').length,1);
    inspect();
    assert.equal(doc.querySelectorAll('input:checked').length, 0);
    questions()[0].querySelector('label').click();
  }
  $('reset').click();

  for (const [id, input] of [
    ['physics.read-below-zero-thermometer-marks-by-checking-scale-direction-and-division-value.q1','-6'],
    ['chemistry.cross-check-element-symbol-capitalization-against-bilingual-element-names.pep-appendix-5-basic','Co'],
  ]) {
    set('find',id);
    inspect();
    const q = tasks[id], ids = rules[$('rule').value].groups[$('topic').value];
    const box = questions()[ids.indexOf(id)], field = box.querySelector('input:not([type=radio])');
    assert.equal(field.placeholder, q.unit ? '单位 ' + q.unit : '输入答案');
    if (q.type === 'number') {
      const svg = box.querySelector('figure svg');
      assert.equal(svg.children.length, q.figure.marks.length);
      const [left, top, width, height] = svg.getAttribute('viewBox').split(' ').map(Number);
      assert.ok(left <= 0 && top <= -12 && width + left >= q.figure.width && height + top >= q.figure.height);
      assert.equal(Number(svg.getAttribute('width')), width);
      assert.equal(Number(svg.getAttribute('height')), height);
      assert.equal(box.querySelector('figcaption').textContent, q.figure.caption);
      assert.ok(!svg.outerHTML.includes('undefined'));
    } else assert.equal(q.type,'text');
    field.value = input;
    let printed = false;
    w.print = () => { printed = true; assert.equal(field.value, input); };
    $('print').click();
    assert.ok(printed);
    $('clear').click();
    assert.equal(questions()[ids.indexOf(id)].querySelector('input').value, '');
  }
  dom.window.close();
}
check(false);
check(true);
console.log('R803 ZIP 师生版通过，6 份课标、1282 条要求、4956 个知识点、13269 道题。');
