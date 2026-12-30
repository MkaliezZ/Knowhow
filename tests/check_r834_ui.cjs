// Verify every new explanation and both steps in the reader, offline or served.
'use strict';
const assert = require('node:assert/strict');
const {readFileSync} = require('node:fs');
const {join} = require('node:path');
const {pathToFileURL} = require('node:url');
const {chromium} = require('playwright');

const arg = process.argv[2];
if (!arg) throw Error('Pass an extracted index.html or the local server URL');
const url = arg.startsWith('http') ? new URL(arg) : pathToFileURL(arg);
const offline = url.protocol === 'file:';
const additions = {};
for (const name of ['physics','chemistry','biology','science']) {
  const path = join(__dirname,'../content/standards','r834-'+name+'-details.json');
  additions[name] = JSON.parse(readFileSync(path,'utf8'));
}

async function check(browser) {
  const errors = [];
  const page = await browser.newPage({
    viewport:{width:1280,height:860}, offline, reducedMotion:'reduce'
  });
  page.on('pageerror', err=>errors.push(err.message));
  await page.goto(url.href, {timeout:60000});
  for (const term of ['称重法测浮力','酚酞变色与中和终点','膈肌与呼吸运动','弹簧的伸长量']) {
    await page.locator('[data-tab="catalog"]').click();
    await page.locator('.study-search').fill(term);
    await page.locator('.study-card').filter({hasText:term}).first().locator('.open-card').click();
    assert.ok((await page.locator('.detail-rule').allTextContents()).some(s=>s.includes(term)), term);
  }
  await page.setViewportSize({width:360,height:780});
  const count = await page.evaluate(groups=>{
    let n = 0;
    for (const [name, items] of Object.entries(groups)) {
      const d = window.studyData.find(row=>row.name===name);
      if (JSON.stringify(d.details.slice(-items.length))!==JSON.stringify(items))
        throw Error('Content version mismatch '+name);
      for (const {topic,title,rule} of items) {
        const task = d.tasks[topic] || d.more[topic];
        for (const step of [0,1]) {
          const params = new URLSearchParams({tab:'catalog',course:task.card,example:topic,step});
          history.replaceState(null,'','#'+params);
          dispatchEvent(new PopStateEvent('popstate'));
          const active = document.querySelector('.action-list [aria-pressed="true"]');
          if (active?.textContent!==title || !document.querySelector('.detail-rule')?.textContent.includes(rule) ||
              document.querySelector('.mini-quiz')?.dataset.question!==task.pair[step].id ||
              document.documentElement.scrollWidth>innerWidth+1)
            throw Error('Unreachable or overflowing '+name+' '+title+' '+topic+' step '+step);
          n++;
        }
      }
    }
    return n;
  },additions);
  assert.equal(count, Object.values(additions).flat().length*2);
  assert.deepEqual(errors,[]);
  console.log('R834',offline?'offline':'hosted',count,'question views and four searches passed');
}

(async()=>{
  const browser = await chromium.launch({channel:'chrome',headless:true});
  try {await check(browser);}
  finally {await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
