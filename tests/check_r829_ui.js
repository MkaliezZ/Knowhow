// Exercise the shipped page and the local service's review overlay independently.
'use strict';

const assert = require('node:assert/strict');
const {execFileSync} = require('node:child_process');
const {readFileSync} = require('node:fs');
const {join} = require('node:path');
const {JSDOM, VirtualConsole} = require('jsdom');

const file = name => join(__dirname, '..', name);
const read = name => readFileSync(file(name), 'utf8');
const json = name => JSON.parse(read(name));
const core = json('content/concepts.json');
const supplement = json('content/practice/concept-supplement.json');
const grades = json('content/practice/grade-concepts.json');
const review = json('content/standards/r829.json');
const sources = {...supplement.originals, ...review._sources};
const offline = execFileSync(process.env.PYTHON || 'python3', ['-B', '-c',
  'import sys,zipfile;sys.stdout.buffer.write(zipfile.ZipFile(sys.argv[1]).read("index.html"))',
  file('handoff/R829/Knowhow-R829.zip')], {encoding:'utf8', maxBuffer:32*1024*1024});

const shadow = 'science.shadow-blocking-path-start';
const peer = 'science.shadow-shape-and-direction-change';
const eclipse = 'science.eclipse-sun-earth-moon-alignment';
const gear = 'science.gear-drive-speed-count-mesh';
const alphabet = 'ru.pep7a-review-follow-order-of-the-russian-alphabet';
const originalQuiz = [...supplement.practice[alphabet]];
const tasks = [
  [shadow, 4, ['q1', 'q2']],
  [gear, 6, ['original-records-grade-6-p44-basic', 'original-records-grade-6-p44-transfer']],
  [alphabet, 7],
  ['es.use-spanish-greeting-and-self-introduction', 5],
  ['es.match-colour-word-to-a-labelled-object', 6],
  ['es.follow-spanish-pictorial-signs-for-place', 6]
];
assert.deepEqual(new Set(Object.keys(review.review)), new Set(tasks.map(([id]) => id)));
const cards = new Map(), examples = new Map();
for (const card of [...core.cards, ...supplement.cards]) {
  for (const row of card.examples) {
    cards.set(row[0], card);
    examples.set(row[0], row);
  }
}
examples.set(eclipse, supplement.linked[eclipse] || core.linked[eclipse]);
const questions = new Map();
for (const subject of ['science', 'russian', 'spanish']) {
  const bank = json('content/subjects/' + subject + '.json');
  for (const q of bank.questions) questions.set(q.id, q);
}
const all = (node, selector) => [...node.querySelectorAll(selector)];

function verify(hosted) {
  const errors = [], opened = [];
  const virtualConsole = new VirtualConsole();
  virtualConsole.on('jsdomError', e => errors.push(e.message));
  const dom = new JSDOM(hosted ? read('ui/index.html') : offline, {
    url: hosted ? 'http://localhost/' : 'file:///index.html',
    virtualConsole, runScripts: hosted ? 'outside-only' : 'dangerously'
  });
  const w = dom.window;
  try {
    if (hosted) {
      w.switchView = view => {
        assert.equal(view, 'concepts');
        w.document.getElementById(view).hidden = false;
      };
      w.run = action => action();
      w.select = id => opened.push(id);
      w.eval(read('ui/concepts.js'));
      const mountReviewedConcepts = w.eval(read('ui/review.js') + '\nmountReviewedConcepts;');
      mountReviewedConcepts(core, true, supplement, grades, review);
    }
    assert.deepEqual(errors, []);
    const root = w.document.getElementById('concepts');
    assert.ok(!root.hidden);
    const select = label => root.querySelector('select[aria-label="' + label + '"]');
    const subject = select('学科'), stage = select('学段'), year = select('例题年级');
    const search = root.querySelector('input[type=search]');
    const back = root.querySelector('.concept-info button');
    const state = () => [subject.value, stage.value, year.value, search.value];
    const lookup = key => all(root, '.concept-card').find(el => el.dataset.key === key);
    const title = el => el.querySelector('.concept-example strong').textContent;
    function filter(id, grade) {
      const card = cards.get(id);
      subject.value = card.subject;
      stage.value = examples.get(id)[2];
      year.value = String(grade);
      search.value = card.title;
      search.dispatchEvent(new w.Event('input', {bubbles:true}));
      assert.deepEqual(state(), [card.subject, examples.get(id)[2], String(grade), card.title]);
      return lookup(card.subject + '/' + card.title);
    }
    function expand(el) {
      assert.ok(el);
      if (!el.open) el.querySelector('summary').click();
      assert.ok(el.open);
      el.dispatchEvent(new w.Event('toggle'));
      return el;
    }
    function detail(scope, label) {
      const summary = all(scope, 'summary').find(node => node.textContent === label);
      assert.ok(summary, label);
      return expand(summary.parentElement);
    }
    function jump(from, to, id) {
      const button = all(from, '.concept-relations button').find(b => b.textContent === '科学 · ' + to);
      assert.ok(button, to);
      const grade = id === shadow ? '4' : '6';
      assert.ok(button.parentElement.querySelector('.meta').textContent.includes(grade + ' 年级'));
      button.click();
      assert.deepEqual(state(), ['科学', '小学', grade, to]);
      const target = lookup('科学/' + to);
      assert.ok(target.open);
      assert.equal(title(target), examples.get(id)[3]);
      return target;
    }
    function shadows() {
      assert.equal(filter(shadow, 1), undefined);
      const card = expand(filter(shadow, 4));
      const buttons = all(card, '.concept-years button');
      assert.equal(buttons.length, 2);
      assert.equal(new Set(buttons.map(b => b.textContent)).size, 2);
      const choices = new Map();
      for (const button of buttons) {
        assert.match(button.textContent, /^4 年级/);
        button.click();
        assert.equal(button.getAttribute('aria-pressed'), 'true');
        choices.set(title(card), button);
      }
      assert.deepEqual(new Set(choices.keys()), new Set([shadow, peer].map(id => examples.get(id)[3])));
      choices.get(examples.get(peer)[3]).click();
      assert.ok(card.textContent.includes(examples.get(peer)[4][1]));
      choices.get(examples.get(shadow)[3]).click();
      assert.ok(card.textContent.includes(examples.get(shadow)[4][1]));
      card.querySelector('.concept-exercises button:nth-child(2)').click();
      assert.equal(card.querySelector('.concept-work').dataset.question, shadow + '.q2');
      const initial = state();
      const destination = jump(card, '月相与日月食', eclipse);
      const middle = state();
      jump(destination, '直线传播与影子', shadow);
      for (const [id, saved] of [[eclipse, middle], [shadow, initial]]) {
        assert.ok(!back.hidden);
        back.click();
        assert.deepEqual(state(), saved);
        const restored = lookup('科学/' + saved[3]);
        assert.ok(restored.open);
        assert.equal(title(restored), examples.get(id)[3]);
      }
      assert.ok(back.hidden);
      const restored = lookup('科学/' + initial[3]);
      assert.equal(restored.querySelector('.concept-work').dataset.question, shadow + '.q2');
      restored.querySelector('.concept-exercises button').click();
      return restored;
    }
    function exercises(task, id, suffixes = ['basic', 'transfer']) {
      const labels = ['基础题', '迁移题'];
      const prompts = suffixes.map(suffix => questions.get(id + '.' + suffix));
      if (id === alphabet) {
        labels.push('独立自测');
        const [prompt, answer, feedback] = originalQuiz;
        prompts.push({prompt, answer, feedback});
      }
      const buttons = all(task, '.concept-exercises button');
      assert.deepEqual(buttons.map(b => b.textContent), labels, id);
      assert.equal(task.querySelector('.concept-work').dataset.question, prompts[0].id);
      for (const [i, q] of prompts.entries()) {
        buttons[i].click();
        assert.deepEqual(buttons.map(b => b.getAttribute('aria-pressed')),
          buttons.map((_, j) => String(i === j)), id);
        const work = task.querySelector('.concept-work');
        assert.equal(work.dataset.question, q.id || 'practice', id);
        assert.ok(all(work, ':scope > p').some(p => p.textContent === q.prompt), q.prompt);
        assert.deepEqual(all(work, 'li').map(li => li.textContent), q.options || [], id);
        const answer = work.querySelector('details');
        assert.ok(!answer.open);
        expand(answer);
        const [solution, feedback] = all(answer, 'p').map(p => p.textContent);
        if (q.id) {
          const letter = String.fromCharCode(65 + q.correct);
          assert.equal(solution, letter + ' · ' + q.options[q.correct], q.id);
        } else {
          assert.match(work.textContent, /独立自测|另编自测/);
          assert.match(work.textContent, /不计分/);
          assert.equal(solution, q.answer);
        }
        // The two introductory Spanish answers have a redundant full stop in the source.
        assert.equal(feedback, q.feedback.replace('.。', '。'), id);
        assert.ok(!feedback.includes('.。'), id);
      }
    }
    for (const [id, grade, suffixes] of tasks) {
      const card = id === shadow ? shadows() : expand(filter(id, grade));
      assert.equal(title(card), examples.get(id)[3]);
      const task = card.querySelector('.concept-example');
      exercises(task, id, suffixes);
      const record = review.review[id], old = supplement.review[id];
      const lesson = detail(task, '教材、课标与选练建议');
      assert.ok(lesson.textContent.includes(record.reason), id);
      const [source, , , page] = old.comparison;
      const reference = id === shadow ? sources['science-2017'].url + '#page=29' :
        sources[source].url + '#page=' + page;
      const book = old.book ? old.book[1] : sources['es-2020'].url + '#page=19';
      assert.deepEqual(all(lesson, 'a').map(a => a.getAttribute('href')), [book, reference], id);
      const proof = detail(task, '原任务来源与课标');
      const checks = detail(proof, '逐题核对与补充原页');
      const rows = all(checks, ':scope > p').map(p => p.textContent);
      const additions = record.checks.map(name => review._checks[name]);
      assert.deepEqual(rows, [
        '基础题 · ' + record.judgements[0], '迁移题 · ' + record.judgements[1],
        ...additions.map(row => row[3]), ...old.checks.map(row => row[3])
      ], id);
      const links = all(checks, 'a');
      assert.deepEqual(links.map(a => a.getAttribute('href')), [
        ...additions.map(([key, , pdf]) => sources[key].url + (pdf ? '#page=' + pdf : '')),
        ...old.checks.map(row => row[1])
      ], id);
      for (const link of links) {
        assert.match(link.href, /^https:\/\//);
        assert.ok(link.textContent.trim() && !link.closest('[hidden], details:not([open])'), id);
      }
      assert.ok(all(proof, ':scope > a').some(a => a.getAttribute('href') === reference), id);
      assert.ok(proof.textContent.includes(record.reason), id);
      const status = all(proof, ':scope > p').find(p => p.textContent.startsWith('原题登记情况'));
      if (id === shadow) {
        assert.match(lesson.textContent, /四下选练/);
        assert.match(status.textContent, /四年级下册/);
        assert.match(status.textContent, /基础题和迁移题|两题/);
        assert.doesNotMatch(status.textContent, /未|暂缓|仅列/);
        assert.match(proof.textContent, /r829\/science-2017\/0/);
        assert.doesNotMatch(proof.textContent, /暂缓原因|一年级主任务暂缓/);
      } else {
        assert.match(lesson.textContent, /课标暂缓/, id);
        assert.match(lesson.textContent, /未登记/, id);
        assert.match(status.textContent, /未直接登记|未登记|暂缓/, id);
        assert.match(proof.textContent, /暂缓原因 · .+/, id);
        assert.doesNotMatch(proof.textContent, /对应理由 · |条目概述 · |r829\/science-2017/);
      }
      if (id === gear) {
        const rule = card.querySelector('.concept-rule').textContent;
        assert.match(rule, /链轮|链条|链传动/);
        assert.match(rule, /直接啮合/);
        assert.match(rows[0], /链轮|链条/);
        assert.match(rows[1], /直接啮合|直接咬合/);
      } else if (id === alphabet) {
        assert.ok(links.some(a => a.pathname.endsWith('/7.jpg') && /字母表/.test(a.textContent)));
      } else if (id.startsWith('es.')) {
        assert.ok(links.some(a => a.hash === '#page=33' && /目录/.test(a.textContent)), id);
      }
      if (hosted) {
        task.querySelector('button[data-topic]').click();
        assert.equal(opened.at(-1), id);
      }
    }
    assert.deepEqual(errors, []);
    console.log(hosted ? 'Hosted' : 'Offline', tasks.length,
      'reviews, 12 original questions, 1 quiz, 2 shadow examples, 2 jumps with return');
  } finally { w.close(); }
}
verify(false);
verify(true);
