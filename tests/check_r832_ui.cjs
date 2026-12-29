// NODE_PATH must include playwright. Pass an extracted index.html or the running Knowhow URL.
'use strict';

const assert = require('node:assert/strict');
const {pathToFileURL} = require('node:url');
const {chromium} = require('playwright');

const target = process.argv[2];
if (!target) throw new Error('Usage: node tests/check_r832_ui.cjs <index.html | http://localhost:PORT/>');
const url = /^(https?|file):/i.test(target) ? new URL(target) : pathToFileURL(target);
const hosted = url.protocol !== 'file:';

// Check every added pair in the actual narrow, offline reader, including grouped entries.
async function checkPairs(page) {
  const payload = require('../handoff/R832/cards.json');
  const count = await page.evaluate(({cards, lessons}) => {
    const visited = new Set();
    for (const card of cards) for (const [id] of card.examples) {
      if (!lessons[id]) continue;
      for (const [step, q] of lessons[id].pair.entries()) {
        const route = new URLSearchParams({tab:'catalog', course:card.subject + '/' + card.title, example:id, step});
        history.replaceState(null, '', '#' + route);
        window.dispatchEvent(new PopStateEvent('popstate'));
        const quiz = document.querySelector('.mini-quiz');
        if (quiz?.dataset.question !== q.id || quiz.querySelector('.question-text').textContent !== q.prompt)
          throw new Error('Wrong question ' + q.id);
        if (document.documentElement.scrollWidth > innerWidth) throw new Error('Overflow ' + q.id);
        if (!document.querySelector('.study-fold').textContent.includes(q.id)) throw new Error('Evidence ' + q.id);
        if (q.options) quiz.querySelectorAll('.option-row')[q.answer.charCodeAt(0)-65].click();
        quiz.querySelector('.study-primary').click();
        const result = quiz.querySelector('.result');
        if (result.hidden || !result.textContent.includes(q.answer) || (q.options && !result.classList.contains('correct')))
          throw new Error('Answer ' + q.id);
        visited.add(q.id);
      }
    }
    return visited.size;
  }, payload);
  assert.equal(count, 2 * Object.keys(payload.lessons).length);
  console.log(count, 'science questions and references OK');
}

async function check(browser, width, height) {
  const mobile = width < 600;
  const context = await browser.newContext({
    viewport: {width, height}, isMobile: mobile, hasTouch: mobile, offline: !hosted,
    reducedMotion: 'reduce', locale: 'zh-CN'
  });
  try {
    const errors = [];
    context.setDefaultTimeout(8500);
    context.setDefaultNavigationTimeout(20000);
    context.on('page', page => page.on('pageerror', error => errors.push(error.message)));
    const page = await context.newPage();
    const find = selector => page.locator(selector);
    const shown = locator => locator.waitFor({state: 'visible'});
    const root = find('#concepts');
    const rail = find('.rail-body');
    const byTab = tab => rail.locator('button[data-tab="' + tab + '"]');
    async function fit(stage, p = page) {
      const [viewport, content] = await p.evaluate(() =>
        [innerWidth, Math.max(document.documentElement.scrollWidth, document.body.scrollWidth)]);
      assert.ok(content <= viewport + 1, stage + ' overflow ' + content + ' > ' + viewport);
      assert.deepEqual(errors, [], stage);
    }
    async function menu() {
      if (!await rail.isVisible()) await find('.mobile-menu').click();
      await shown(rail);
    }
    async function navigate(tab) {
      await menu();
      await byTab(tab).click();
      await shown(root);
      assert.equal(await byTab(tab).getAttribute('aria-current'), 'page', tab);
      if (mobile) assert.ok(await rail.isHidden(), 'menu should close after navigation');
      await fit(tab);
    }

    await page.goto(url.href);
    const hero = find('.discovery h2');
    await shown(hero);
    await fit('home');
    const original = await hero.innerText();
    await find('.swap').click();
    const next = await hero.innerText();
    assert.ok(next && next !== original, '换一张');
    await find('.sunny').click();
    assert.equal(await find('.lesson-rule h2').innerText(), next);
    await fit('discovery');
    await navigate('catalog');
    const search = find('.study-search');
    await search.fill('凸透镜成像的大小');
    await find('.study-card[data-key="物理/透镜成像"] .open-card').click();
    const examples = root.getByLabel('选择例题', {exact:true});
    const lensQuestion = await find('.mini-quiz').getAttribute('data-question');
    assert.match(await examples.locator('option:checked').innerText(), /凸透镜成像的大小/);
    await fit('grouped question');
    await examples.selectOption('physics.convex-lens-image');
    assert.notEqual(await find('.mini-quiz').getAttribute('data-question'), lensQuestion);
    const slider = find('.lens-demo input[type=range]');
    const output = find('.lens-demo output');
    await shown(slider);
    for (const [name, value] of [['min', 0.5], ['max', 4], ['step', 0.1]]) {
      assert.equal(Number(await slider.getAttribute(name)), value, name);
    }
    await slider.press('Home');
    assert.equal(Number(await slider.inputValue()), 0.5);
    const near = await output.innerText();
    assert.match(near, /正立.*放大.*虚像/);
    const rays = find('.lens-demo svg');
    await shown(rays);
    const nearDrawing = await rays.innerHTML();
    await slider.press('ArrowRight');
    assert.equal(Number(await slider.inputValue()), 0.6);
    for (let i=0; i<4; i++) await slider.press('ArrowRight');
    assert.equal(Number(await slider.inputValue()), 1);
    assert.match(await output.innerText(), /平行/);
    assert.doesNotMatch(await rays.innerHTML(), /Infinity|NaN/);
    for (let i=0; i<10; i++) await slider.press('ArrowRight');
    assert.equal(Number(await slider.inputValue()), 2);
    assert.match(await output.innerText(), /倒立.*等大.*实像/);
    await slider.press('End');
    assert.equal(Number(await slider.inputValue()), 4);
    assert.match(await output.innerText(), /倒立.*缩小.*实像/);
    assert.notEqual(await rays.innerHTML(), nearDrawing, 'lens diagram must update');
    await fit('lens');
    await navigate('home');
    await find('.subject-tile[data-subject="生物"]').click();
    const subject = root.getByLabel('学科', {exact:true});
    const band = root.getByLabel('学段', {exact:true});
    const grade = root.getByLabel('例题年级', {exact:true});
    const cards = find('.study-card');
    assert.equal(await subject.inputValue(), '生物');
    const first = await cards.first().getAttribute('data-key');
    await find('.study-pager').getByText('下一页').click();
    assert.notEqual(await cards.first().getAttribute('data-key'), first);
    await find('.study-pager').getByText('上一页').click();
    assert.equal(await cards.first().getAttribute('data-key'), first);
    await band.selectOption('高中');
    await search.fill('鸟的肺与气囊');
    await shown(find('.empty-state'));
    await find('.study-filters').getByText('清除筛选').click();
    for (const box of [search, subject, band, grade]) assert.equal(await box.inputValue(), '');
    await shown(cards.first());
    await band.selectOption('新增');
    await shown(cards.first());
    await fit('updates');
    await grade.selectOption('7');
    assert.equal(await band.inputValue(), '');
    await subject.selectOption('生物');
    await search.fill('鸟 的 肺 与 气囊');
    const bird = find('.study-card[data-key="生物/鸟的肺与气囊"]');
    await shown(bird);
    await fit('search');
    await bird.locator('.open-card').click();

    // The transfer question has a different correct answer and review pointer from the basic one.
    const quiz = find('.mini-quiz');
    const id = () => quiz.getAttribute('data-question');
    const bookmark = find('.study-breadcrumb .star');
    const queue = quiz.locator('.lesson-buttons .subtle[aria-pressed]');
    const submit = quiz.locator('.lesson-buttons .study-primary');
    const basic = await id();
    assert.match(basic, /bird-ventilation-and-gas-exchange/);
    await find('.task-tabs').getByText('迁移题', {exact:true}).click();
    const transfer = await id();
    assert.ok(transfer && transfer !== basic);
    await bookmark.click();
    assert.equal(await bookmark.getAttribute('aria-pressed'), 'true');
    const proof = find('.lesson-task details').filter({hasText:'教材与课标依据'});
    await proof.locator('summary').click();
    const proofText = await proof.innerText();
    for (const text of [basic, transfer, 'biology/moe-biology-2025/13']) {
      assert.ok(proofText.includes(text), 'Missing evidence for ' + text);
    }
    const urls = await proof.locator('a').evaluateAll(links => links.map(a => a.href));
    assert.ok(urls.some(link => /^https:.*(#page=101|\/101\.jpg)$/.test(link)), 'Textbook page');
    assert.ok(urls.some(link => /^https:.*#page=15$/.test(link)), 'Standard page');
    await fit('evidence');
    const indexLink = find('.lesson-side a[href*="science-index.html"]');
    const [index] = await Promise.all([page.waitForEvent('popup'), indexLink.click()]);
    try {
      const query = index.locator('input[type=search]');
      await query.fill('biology/moe-biology-2025/13');
      await shown(index.locator('article[data-ref="biology/moe-biology-2025/13"]'));
      await index.getByRole('button', {name:'清除', exact:true}).click();
      assert.equal(await query.inputValue(), '');
      await shown(index.locator('article').nth(1));
      await fit('science index', index);
    } finally {
      await index.close();
    }

    assert.ok(await submit.isDisabled());
    await quiz.locator('.option-row').filter({hasText:'制造氧'}).click();
    await submit.click();
    await shown(quiz.locator('.result.incorrect'));
    assert.equal(await queue.getAttribute('aria-pressed'), 'true');
    assert.equal(await byTab('review').locator('.rail-count').textContent(), '1');
    await fit('incorrect');
    await page.reload();
    await shown(quiz);
    assert.equal(await id(), transfer);
    assert.equal(await bookmark.getAttribute('aria-pressed'), 'true');
    assert.equal(await queue.getAttribute('aria-pressed'), 'true');
    await navigate('saved');
    await shown(bird);
    await navigate('recent');
    assert.equal(await cards.first().getAttribute('data-key'), '生物/鸟的肺与气囊');
    await bird.locator('.open-card').click();
    assert.equal(await id(), transfer);
    await find('.task-tabs').getByText('基础题', {exact:true}).click();
    assert.equal(await id(), basic);
    assert.equal(await queue.getAttribute('aria-pressed'), 'false');
    await navigate('review');
    await bird.locator('.open-card').click();
    assert.equal(await id(), transfer);
    await quiz.locator('.option-row').filter({hasText:'持续换流'}).click();
    await submit.click();
    await shown(quiz.locator('.result.correct'));
    assert.equal(await queue.getAttribute('aria-pressed'), 'false');
    await fit('correct');
    await navigate('review');
    await shown(find('.empty-state'));
    await page.reload();
    await shown(find('.empty-state'));
    assert.equal(await byTab('review').locator('.rail-count').count(), 0);
    await navigate('saved');
    await bird.locator('.star').click();
    await shown(find('.empty-state'));
    // An ungraded observation can have selectable responses and an audio clip.
    const lesson = async (course, example) => {
      const link = new URL(url);
      link.hash = new URLSearchParams({tab:'catalog', course, example});
      await page.goto(link.href);
      await shown(find('.lesson-rule h2').getByText(course.split('/')[1], {exact:true}));
    };
    await lesson('英语/事件中的人物和任务',
      'english.starting-line-g2l-give-the-clock-answer-to-the-player-who-holds-that-role');
    await shown(quiz.getByText('课堂观察 · 不计分'));
    await quiz.locator('.option-row').first().click();
    await quiz.getByText('查看参考答案', {exact:true}).click();
    await shown(quiz.getByText('已完成', {exact:true}));
    assert.equal(await quiz.locator('.result.incorrect,.result.correct').count(), 0);
    assert.equal(await byTab('review').locator('.rail-count').count(), 0);
    await lesson('科学/直线传播与影子','science.shadow-blocking-path-start');
    const source = find('.study-fold');
    await source.locator('summary').click();
    assert.match(await source.innerText(), /原库来源/);
    assert.match(await source.innerText(), /r829\/science-2017\/0/);
    await fit('source');
    if (hosted) {
      const controls = {
        essentials: '#essentials .brief-head input',
        library: '#library #filters',
        practice: '#practice #quiz .actions button',
        history: '#history #profile summary'
      };
      for (const [view, selector] of Object.entries(controls)) {
        await menu();
        const link = rail.locator('button[data-view="' + view + '"]');
        await link.click();
        await shown(find(selector).first());
        assert.ok(await root.isHidden(), view);
        assert.equal(await link.getAttribute('aria-current'), 'page', view);
        await fit(view);
      }
      await navigate('home');
      await shown(hero);
    } else {
      assert.equal(await rail.locator('[data-view=library]').count(), 0);
      if (mobile) await checkPairs(page);
    }
    assert.deepEqual(errors, []);
    console.log('R832', hosted ? 'service' : 'offline', width + 'px', 'OK');
  } finally {
    await context.close();
  }
}

(async () => {
  const browser = await chromium.launch({channel:'chrome', headless:true, timeout:20000});
  try {
    await check(browser, 1366, 900);
    await check(browser, 360, 780);
  } finally {
    await browser.close();
  }
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
