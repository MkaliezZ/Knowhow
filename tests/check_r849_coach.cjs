// node tests/check_r849_coach.cjs <extracted directory>
// Loopback stub only. The test never contacts an external provider.
'use strict';
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const {spawn}=require('node:child_process');
const {createServer}=require('node:http');
const {once}=require('node:events');
const fs=require('node:fs'),path=require('node:path');
const {pathToFileURL}=require('node:url');
const dir=path.resolve(process.argv[2]);
const secret='offline-test-token-849';
const part=(x,y)=>({shape:'disc',x,y,w:50,h:50,tone:'teal',label:'位置',detail:'观察位置'});
const scene=(model,settings)=>({model,title:'测试活动',predict:'改变一个条件后会怎样？',settings,explain:'结合两次观察核对。'});
const fixtures=[
  ['physics.ohm-test-fixed-resistor','物理/电阻与欧姆定律',scene('circuit',{voltage:8,resistance:16,closed:true}),'.circuit-readings'],
  ['biology.cell-nucleus-function','生物/细胞结构与功能',scene('cell',{kind:'animal',focus:'nucleus'}),'.cell-lab[data-kind=animal]'],
  ['physics.infer-a-steady-traction-force-from-mechanical-output-power-and-speed','物理/功与功率',
    scene('plot',{relation:'quotient',x:'速度 m/s',k:'功率 W',y:'牵引力 N',xStart:2,kStart:12,xMax:8,kMax:24}),'.coach-plot'],
  ['geography.r848.010','地理/等高线与坡度',scene('diagram',{states:[
    {name:'原位',detail:'观察右侧',parts:[part(50,120),part(230,120)]},
    {name:'移动后',detail:'对比前后的位置',parts:[part(50,120),part(230,60)]}
  ]}),'.coach-figure']
];
async function main(){
  const requests=[],errors=[];
  const mock=createServer(async(req,res)=>{
    const chunks=[];
    for await(const chunk of req)chunks.push(chunk);
    const body=JSON.parse(Buffer.concat(chunks));
    const payload=JSON.parse(body.messages[1].content);
    requests.push([req.url,req.headers.authorization,body.model,payload]);
    const doc=fixtures[requests.length-1]?.[2]||{model:payload.model,title:'Malformed'};
    res.end(JSON.stringify({choices:[{message:{content:JSON.stringify(doc)}}]}));
  });
  mock.listen(0,'127.0.0.1');await once(mock,'listening');
  const child=spawn(process.env.PYTHON||'python3',['coach.py','--port','0'],{cwd:dir,env:{
    ...process.env,KNOWHOW_BASE_URL:'http://127.0.0.1:'+mock.address().port+'/v1',
    KNOWHOW_MODEL:'loopback',KNOWHOW_API_KEY:secret},stdio:['ignore','pipe','inherit']});
  let browser;
  try {
    const [data]=await once(child.stdout,'data');
    const url=data.toString().match(/http:\/\/127\.0\.0\.1:\d+\//)[0];
    assert.equal((await fetch(url+'coach.py')).status,404);
    assert.equal((await fetch(url+'scene',{method:'POST'})).status,403);
    browser=await chromium.launch({channel:'chrome'});
    const saved=[];
    for(const offline of [false,true]){
      const p=await browser.newPage({offline,viewport:{width:360,height:800},reducedMotion:'reduce'});
      p.setDefaultTimeout(20000);
      p.on('pageerror',e=>errors.push(e.message));
      p.on('request',req=>{if(/^https?:/.test(req.url())&&(offline||!req.url().startsWith(url)))errors.push(req.url())});
      await p.goto(offline?pathToFileURL(path.join(dir,'index.html')).href:url,{timeout:90000});
      const box=p.locator('.scene-coach');
      for(const [i,[id,course,doc,selector]] of fixtures.entries()){
        await p.evaluate(([example,course])=>{
          history.replaceState(null,'','#'+new URLSearchParams({tab:'catalog',course,example,step:0}));
          dispatchEvent(new PopStateEvent('popstate'));
        },[id,course]);
        await box.locator('summary').first().click();
        const submit=box.getByText('生成互动',{exact:true});
        assert.equal(await submit.count(),Number(!offline));
        const before=await p.locator('.mini-quiz').getAttribute('data-question');
        if(!offline){
          assert.equal(requests.length,i);
          await submit.click();
          await box.locator(selector).first().waitFor();
          const [request,auth,model,payload]=requests[i];
          assert.equal(request,'/v1/chat/completions');
          assert.equal(auth,'Bearer '+secret);
          assert.equal(model,'loopback');
          assert.deepEqual(Object.keys(payload).sort(),['card','grade','model','rule','subject','topic']);
          assert.equal(payload.subject+'/'+payload.card,course);
          const event=p.waitForEvent('download');
          await box.getByText('保存到本机').click();
          const item=await event,b=fs.readFileSync(await item.path());
          assert(!b.toString().includes(secret));
          const parsed=JSON.parse(b);
          assert.equal(parsed.topic,id);assert.deepEqual(parsed.scene,doc);
          saved.push(b);
        }else{
          const load=buffer=>box.locator('input[type=file]').setInputFiles({name:'scene.json',mimeType:'application/json',buffer});
          await load(saved[(i+1)%saved.length]);
          await box.getByText(/活动与当前要点/).waitFor();
          assert.equal(await box.locator('.topic-lab').count(),0);
          const wrong={...JSON.parse(saved[i]),grade:1};
          await load(Buffer.from(JSON.stringify(wrong)));
          await p.waitForFunction(()=>document.querySelector('.scene-coach input[type=file]').files.length===0);
          assert.equal(await box.locator('.topic-lab').count(),0);
          await load(saved[i]);
          await box.locator(selector).first().waitFor();
        }
        if(i===0){
          assert.match(await box.locator('.circuit-readings').innerText(),/0\.500 A/);
          await box.locator('.circuit-toggle').click();
          assert.match(await box.locator('.circuit-readings').innerText(),/0\.000 A/);
        }else if(i===1){
          await box.locator('[data-cell-focus=nucleus]').click();
          await box.locator('.cell-lab[data-view=detail]').waitFor();
        }else if(i===2){
          await box.getByText('记下这一点').click();
          await box.locator('.coach-values input').first().press('End');
          assert.match(await box.locator('.topic-result').innerText(),/1\.5.*橙色/);
        }else{
          await box.getByText('移动后').click();
          assert.match(await box.locator('.coach-note').innerText(),/前后/);
        }
        assert.equal(await p.locator('.mini-quiz').getAttribute('data-question'),before);
        assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),id+' overflow');
      }
      if(!offline){
        await box.getByText('生成互动',{exact:true}).click();
        await box.getByText(/没有通过格式校验/).waitFor();
        assert(await box.locator('.coach-figure').isVisible());
      }
      assert.deepEqual(errors,[]);
      await p.close();
    }
    assert.equal(requests.length,5);
    console.log('R849 coach verified 4 models, offline re-import, scope and malformed responses');
  }finally{
    child.kill();mock.close();if(browser)await browser.close();
  }
}
main().catch(e=>{console.error(e);process.exitCode=1});
