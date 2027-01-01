// Loopback only. Check the provider contract, offline authoring and replay on the same lesson.
'use strict';
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const {spawn}=require('node:child_process');
const {createServer}=require('node:http');
const {once}=require('node:events');
const fs=require('node:fs'),path=require('node:path');
const {pathToFileURL}=require('node:url');
const dir=process.argv[2],secret='test-only-provider-key';
async function main(){
  const inputs=[],errors=[];
  const mock=createServer(async(req,res)=>{
    const chunks=[];
    for await(const chunk of req)chunks.push(chunk);
    const body=JSON.parse(Buffer.concat(chunks));
    const data=JSON.parse(body.messages[1].content),{title,fields}=data.controls;
    inputs.push({data,key:req.headers.authorization});
    const v=fields.map(s=>s.start),w=v.slice();
    w[0]=inputs.length===1?fields[0].max:fields[0].max+1;
    const doc={model:'investigation',title:'观察受力变化',predict:'增大挠度，标记间的距离会怎样变？',
      settings:{title,conditions:[{name:'起点',values:v},{name:'弯得更深',values:w}]},explain:'比较同一层的两个标记。'};
    res.end(JSON.stringify({choices:[{message:{content:JSON.stringify(doc)}}]}));
  });
  mock.listen(0,'127.0.0.1');await once(mock,'listening');
  const child=spawn(process.env.PYTHON||'python3',['coach.py','--port','0'],{cwd:dir,env:{
    ...process.env,KNOWHOW_BASE_URL:'http://127.0.0.1:'+mock.address().port+'/v1',
    KNOWHOW_MODEL:'loopback',KNOWHOW_API_KEY:secret},stdio:['ignore','pipe','inherit']});
  let browser;
  try{
    const [data]=await once(child.stdout,'data');
    const url=data.toString().match(/http:\/\/127\.0\.0\.1:\d+\//)[0];
    browser=await chromium.launch({channel:'chrome'});
    let saved;
    for(const offline of [false,true]){
      const p=await browser.newPage({offline,viewport:{width:offline?1280:360,height:940},hasTouch:!offline,reducedMotion:'reduce'});
      p.setDefaultTimeout(45000);
      p.on('pageerror',e=>errors.push(e.message));
      p.on('request',req=>{if(/^https?:/.test(req.url())&&(offline||!req.url().startsWith(url)))errors.push(req.url())});
      await p.goto(offline?pathToFileURL(path.join(dir,'index.html')).href:url,{timeout:90000});
      const id='science.read-compression-and-extension-in-a-simply-supported-beam';
      const goto=async(course,example='')=>p.evaluate(([course,example])=>{
        history.replaceState(null,'','#'+new URLSearchParams({tab:'catalog',course,example,step:0}));
        dispatchEvent(new PopStateEvent('popstate'));
      },[course,example]);
      await goto('科学/结构强度与稳定性',id);
      const box=p.locator('.scene-coach');
      await box.locator('summary').first().click();
      const before=await p.locator('.mini-quiz').getAttribute('data-question');
      // R881 exposes both the new diagram and the original three-field
      // beam experiment. Replay the old format through the real model picker.
      const prior=box.locator('select[aria-label="编排教具"] option').filter({hasText:'原活动 · 弯曲时'});
      const legacyBeam=await prior.count();
      if(legacyBeam){
        const drop=box.locator('select[aria-label="编排教具"]');
        assert.equal(await drop.inputValue(),'0');
        await p.locator('.lesson-rule > .topic-lab > .case-extension > summary').first().click();
        if(!offline)await drop.selectOption(await prior.getAttribute('value'));
      }
      const orig=p.locator('.lesson-rule > .topic-lab .field-lab input').first();
      await orig.press('Home');
      const submit=box.locator('.coach-generate-plan');
      assert.equal(await submit.count(),Number(!offline));
      const upload=async doc=>{
        await box.locator('input[type=file]').setInputFiles({name:'activity.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(doc))});
        await p.waitForFunction(()=>!document.querySelector('.scene-coach input[type=file]').files.length);
      };
      const download=async()=>{
        const [file]=await Promise.all([p.waitForEvent('download'),box.getByText('保存到本机',{exact:true}).click()]);
        return JSON.parse(fs.readFileSync(await file.path()));
      };
      const status=box.locator(':scope > small');
      if(!offline){
        assert.equal(inputs.length,0);
        await submit.tap();
        await box.locator('.investigation-tabs').waitFor();
        assert.equal(inputs[0].key,'Bearer '+secret);
        assert.equal(inputs[0].data.controls.fields[0].start,28);
        assert.deepEqual(Object.keys(inputs[0].data).sort(),['card','controls','grade','model','rule','subject','topic']);
        assert.equal(inputs[0].data.controls.fields.length,3);
        saved=await download();
        assert.equal(saved.topic,id);assert.equal(saved.scene.model,'investigation');
        assert(!JSON.stringify(saved).includes(secret));
        await submit.tap();
        await box.getByText(/没有通过格式校验/).waitFor();
        assert.equal(inputs.length,2);
        assert.equal(await box.locator('.investigation-tabs button').count(),2);
      }else{
        const bad=[];
        for(const change of [
          obj=>obj.grade=1,
          obj=>obj.scene.settings.title='其他教具',
          obj=>obj.scene.settings.conditions[0].values[0]=4000,
          obj=>obj.scene.settings.conditions[0].values[1]=1,
          obj=>obj.scene.settings.conditions[1].values[0]=29,
          obj=>obj.scene.settings.conditions[0].name='<script>',
          obj=>obj.scene.settings.conditions[0].values=['1','2','3'],
          obj=>obj.scene.settings.conditions[0].extra='field',
          obj=>obj.scene.settings.conditions[1].values=[28,0,0]
        ]){
          const obj=structuredClone(saved);change(obj);bad.push(obj);
        }
        for(const obj of bad){
          await upload(obj);assert.match(await status.innerText(),/不符/);
          assert.equal(await box.locator('.investigation-tabs').count(),0);
        }
        await upload(saved);assert.match(await status.innerText(),/已导入/);
      }
      if(legacyBeam)assert.equal(await box.locator('select[aria-label="编排教具"]').inputValue(),await prior.getAttribute('value'));
      await box.getByRole('button',{name:'弯得更深'}).click();
      const selected=box.locator('.investigation-view input').first();
      assert.equal(await selected.inputValue(),'40');
      await selected.press('ArrowLeft');
      assert.equal(await selected.inputValue(),'38');
      await box.getByRole('button',{name:'弯得更深'}).click();
      assert.equal(await selected.inputValue(),'40');
      assert.equal(await orig.inputValue(),'0');
      if(offline&&process.argv[3]){
        await p.mouse.move(1,1);
        await box.screenshot({animations:'disabled',path:path.join(process.argv[3],'guided-comparison.png')});
      }
      await box.getByText('离线编排对照').click();
      await box.getByText('记下第 1 组').click();
      await box.getByText('记下第 2 组').click();
      assert.match(await status.innerText(),/只改一个条件/);
      await selected.press('Home');
      await box.getByText('记下第 2 组').click();
      await box.getByText('预览活动').click();
      const local=await download();
      assert.deepEqual(local.scene.settings.conditions.map(x=>x.values[0]),[28,0]);
      assert.equal(await p.locator('.mini-quiz').getAttribute('data-question'),before);
      assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
      if(legacyBeam){
        const models=box.locator('select[aria-label="编排教具"]');
        await models.selectOption('0');
        await box.getByText('离线编排对照').click();
        await box.getByText('记下第 1 组').click();
        await selected.press('Home');
        await box.getByText('记下第 2 组').click();
        await box.getByText('预览活动').click();
        const newer=await download();
        assert.deepEqual(newer.scene.settings.conditions.map(c=>c.values),[[57,0],[0,0]]);
        await upload(saved);
        assert.equal(await models.inputValue(),await prior.getAttribute('value'));
        await upload(newer);
        assert.equal(await models.inputValue(),'0');
        assert.equal(await selected.inputValue(),'57');
      }
      await goto('化学/元素周期律');
      await box.locator('summary').first().click();
      await upload(local);assert.match(await status.innerText(),/不符/);
      const choose=box.locator('[aria-label="编排教具"]');
      if(await choose.count()){
        assert.equal(await choose.inputValue(),'0');
        await choose.selectOption('1');
      }
      await box.getByText('离线编排对照').click();
      await box.getByText('记下第 1 组').click();
      await box.locator('.investigation-view input').first().press('Home');
      await box.getByText('记下第 2 组').click();
      await box.getByText('预览活动').click();
      await box.locator('.investigation-tabs button').last().click();
      assert.match(await box.locator('.matter-scene output').first().innerText(),/氢/);
      if(await choose.count()){
        const legacy=await download();
        await choose.selectOption('0');
        await box.getByText('离线编排对照').click();
        await box.getByText('记下第 1 组').click();
        await box.locator('.investigation-view .project-choices').getByText('加上第一周期',{exact:true}).click();
        await box.getByText('记下第 2 组').click();
        await box.getByText('预览活动').click();
        const current=await download();
        assert.notEqual(legacy.scene.settings.title,current.scene.settings.title);
        await upload(legacy);
        assert.equal(await choose.inputValue(),'1');
        await box.locator('.investigation-tabs button').last().click();
        assert.match(await box.locator('.matter-scene output').first().innerText(),/氢/);
        await upload(current);assert.equal(await choose.inputValue(),'0');
        await box.locator('.investigation-tabs button').last().click();
        assert.match(await box.locator('.project-stage svg').textContent(),/氢 H/);
      }
      assert.equal(inputs.length,2);assert.deepEqual(errors,[]);
      await p.close();console.log('R854 guided',offline?'offline':'loopback','verified');
    }
  }finally{await browser?.close();child.kill();mock.close()}
}
main().catch(e=>{console.error(e);process.exitCode=1});
