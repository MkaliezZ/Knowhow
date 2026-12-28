// node tests/check_r810.js [path/to/jenny-knowledge]
const assert = require('node:assert/strict');
const {execFileSync,spawn} = require('node:child_process');
const {readFileSync,rmSync,mkdtempSync} = require('node:fs');
const {resolve,join} = require('node:path');
const {tmpdir} = require('node:os');
const {once} = require('node:events');
const {createServer} = require('node:net');
const {setTimeout: delay} = require('node:timers/promises');
const {JSDOM, VirtualConsole} = require('jsdom');
const root = resolve(__dirname,'..');
const read = file => readFileSync(join(root,file),'utf8');
const json = stem => JSON.parse(read('content/essentials/'+stem+'.json'));
const links = json('relations');
const names = ['数学','英语','科学','物理','化学','生物','地理','信息科技','技术与工程'];
const books = ['math','english','science','physics','chemistry','biology','geography',
  'information-technology','technology-engineering'].map(json);

function verify(window, hosted) {
  const doc = window.document;
  const all = sel => Array.from(doc.querySelectorAll('#essentials ' + sel));
  const subjects = all('.brief-subjects button');
  assert.deepEqual(subjects.map(b => b.textContent),names);
  assert.ok(!doc.getElementById('essentials').hidden);
  const visited = new Set(), checked = new Set();
  for (const [i,subject] of subjects.entries()) {
    subject.click();
    const titles = new Set();
    for (const group of all('.brief-groups button')) {
      group.click();
      for (const node of all('details')) {
        const title = node.querySelector('strong').textContent;
        const item = books[i].find(t => t.title === title);
        assert.equal(item.group,group.textContent);
        assert.equal(node.querySelector('.brief-rule').textContent,item.rule);
        assert.ok(node.textContent.includes(item.example) && node.textContent.includes(item.trap));
        assert.deepEqual(Array.from(node.querySelectorAll('button[data-key]'), b=>b.dataset.key),
          hosted ? item.topics : []);
        assert.ok(!node.open);
        node.querySelector('summary').click();
        assert.ok(node.open);
        visited.add(node.dataset.concept);
        titles.add(title);
      }
    }
    assert.equal(titles.size,books[i].length);
  }
  const box = all('input')[0];
  function find(text) {
    box.value = text;
    box.dispatchEvent(new window.Event('input'));
  }
  for (const [a,b,why] of links) {
    find(a.split('/')[1]);
    const node = all('details').find(n=>n.dataset.concept === a);
    const line = Array.from(node.querySelectorAll('.brief-link')).find(n => n.textContent.includes(why));
    line.querySelector('button').click();
    assert.equal(all('details[open]')[0].dataset.concept,b);
    checked.add(a + '>' + b);
  }
  assert.equal(checked.size,links.length);
  find('潮汐');
  assert.ok(all('details').some(n=>n.dataset.concept === '科学/潮汐'));
  assert.ok(all('details').some(n=>n.dataset.concept === '地理/潮汐'));
  const stage = all('select')[0];
  stage.value = '高中'; stage.dispatchEvent(new window.Event('change'));
  assert.ok(all('details').length && all('small').every(n=>n.textContent.includes('高中')));
  find('不存在的条目ZZZZ');
  assert.equal(all('details').length,0);
  all('.brief-results button')[0].click();
  assert.ok(all('details').length);
  console.log(hosted ? 'app' : 'offline', visited.size, 'concepts', checked.size, 'relations');
}

async function waitFor(test) {
  const stop = Date.now() + 180000;
  while (Date.now() < stop) {
    if (await test()) return;
    await delay(100);
  }
  throw Error('Timed out waiting for server or page');
}

async function app(binary) {
  const socket = createServer().listen(0,'127.0.0.1');
  await once(socket,'listening');
  const port = socket.address().port;
  await new Promise(r => socket.close(r));
  const base = 'http://127.0.0.1:' + port;
  const temp = mkdtempSync(join(tmpdir(),'knowhow-brief-'));
  const child = spawn(resolve(binary),['serve',join(temp,'test.sqlite'),String(port)],{stdio:'inherit'});
  const ended = new Promise(r => child.once('close',r));
  try {
    await waitFor(async () => {
      assert.equal(child.exitCode,null);
      return fetch(base).then(r=>r.ok).catch(()=>false);
    });
    const errors = [];
    const v = new VirtualConsole().on('jsdomError', e=>errors.push(e.message));
    const launch = url => JSDOM.fromURL(url,{runScripts:'dangerously',resources:'usable',virtualConsole:v,
      beforeParse(w) {
        // The original topic detail draws a graph. jsdom has no canvas backend.
        w.HTMLCanvasElement.prototype.getContext = () => ({
          setLineDash() {}, beginPath() {}, moveTo() {}, bezierCurveTo() {}, stroke() {},
          lineTo() {}, strokeRect() {}, arc() {}, fill() {}, fillText() {},
        });
        w.fetch = (path,opts) => {
          assert.ok(path.startsWith('/api/'));
          return fetch(base+path,opts);
        };
      }});
    const {window:w} = await launch(base);
    const get = sel => w.document.querySelector(sel);
    await waitFor(()=>get('.brief-results summary') || errors.length);
    assert.deepEqual(errors,[]);
    verify(w, true);
    get('.brief-results summary').click();
    const first = get('.brief-practice button');
    const key = first.dataset.key;
    first.click();
    await waitFor(()=>get('#detail h2') && !get('#library').hidden);
    assert.ok(w.location.hash.includes(key));
    get('[data-view=essentials]').click();
    assert.ok(!get('#essentials').hidden);
    assert.equal(w.location.hash,'');
    const {window:deep} = await launch(base+'/#topic='+key);
    await waitFor(()=>deep.document.querySelector('#detail h2'));
    assert.ok(deep.document.getElementById('essentials').hidden);
    assert.equal(deep.document.querySelector('#detail h2').textContent,get('#detail h2').textContent);
    assert.deepEqual(errors,[]);
    deep.close(); w.close();
    console.log('practice link, return and deep link OK');
  } finally {
    child.kill(); await ended; rmSync(temp,{recursive:true,force:true});
  }
}

const html = execFileSync(process.env.PYTHON || 'python3',['-c',
  'from zipfile import ZipFile; import sys; z=ZipFile(sys.argv[1]); assert z.namelist()==["index.html"]; sys.stdout.buffer.write(z.read("index.html"))',
  join(root,'handoff/R810/Knowhow-R810.zip')],{encoding:'utf8'});
const offline = new JSDOM(html,{runScripts:'dangerously'});
verify(offline.window,false);
offline.window.close();
if (process.argv[2]) app(process.argv[2]).catch(e=>{console.error(e); process.exitCode=1;});
