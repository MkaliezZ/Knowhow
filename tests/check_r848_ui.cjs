// Run against the extracted HTML or the actual service. No external asset requests.
'use strict';
const assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const {chromium}=require('playwright');
const courses=require('../content/standards/r848-humanities.json');
const science=require('../content/standards/r848.json');
const target=process.argv[2];
const url=/^https?:/i.test(target)?new URL(target):pathToFileURL(target);

async function exercise(browser,width) {
  const errors=[];
  const p=await browser.newPage({viewport:{width,height:800},offline:url.protocol==='file:',reducedMotion:'reduce'});
  p.on('pageerror',e=>errors.push(e.message));
  p.on('request',req=>{ if(/^https?:/.test(req.url())&&new URL(req.url()).origin!==url.origin) errors.push(req.url()); });
  await p.goto(url.href,{timeout:90000});
  assert.deepEqual(errors,[]);
  const totals=await p.evaluate(({courses,science})=>{
    const get=s=>document.querySelector(s);
    const all=s=>Array.from(document.querySelectorAll(s));
    const check=(ok,m)=>{if(!ok)throw Error(m);};
    const fits=id=>check(document.documentElement.scrollWidth<=innerWidth+1,'Overflow '+id);
    const totals={redirects:0,decisions:0,cited:0,models:0,examples:0,readings:0,activities:0};
    const d=window.studyData.find(x=>x.name==='science');
    const coursesByName=Object.fromEntries([d,...window.humanities].map(c=>[c.name,c]));
    const find=id=>{
      const c=coursesByName[id.split('.')[0]];
      return [c,c.tasks[id]||c.more[id]];
    };
    const visit=(id,step=0)=>{
      const [c,t]=find(id);
      history.replaceState(null,'','#'+new URLSearchParams({tab:'catalog',course:t.card||c.subject+'/资料/'+id,example:id,step}));
      dispatchEvent(new PopStateEvent('popstate'));
      check(get('.mini-quiz')?.dataset.question===t.pair[step].id,'Visit '+id);
      return t;
    };
    const fire=(el,value,type='change')=>{
      el.value=value;
      el.dispatchEvent(new Event(type,{bubbles:true}));
    };
    const menu=get('.lab-jump select');
    const items=[...menu.options].slice(1);
    check(items.length===24,'Home menu');
    for(const {value:id} of items){
      fire(get('.lab-jump select'),id);
      check(get('.topic-lab') && get('.mini-quiz')?.dataset.question===find(id)[1].pair[0].id,'Home link '+id);
      totals.redirects++;
      history.replaceState(null,'','#');
      dispatchEvent(new PopStateEvent('popstate'));
    }
    for(const c of window.humanities){
      for(const [id,x] of Object.entries(courses[c.name].review)){
        const t=visit(id);
        const codes=[...new Set([x.basic,x.transfer].filter(Boolean))];
        check(!t.caution && t.ref===(x.basic||x.transfer) && t.refs.length===codes.length,'Scope '+id);
        check(get('.review-result')?.textContent.includes(x.reason) && !get('.evidence-warning'),'Warning '+id);
        const proof=get('.lesson-task .study-fold');
        check(proof.textContent.includes(x.reason),'Proof '+id);
        for(const [code,entry] of Object.entries(c.standards)){
          const n=entry[3].filter(tid=>tid===id).length;
          check(entry[4]!==id && n===Number(codes.includes(code)),'Reverse '+id+code);
        }
        for(const [code,role] of t.refs) {
          const label=x.basic===x.transfer?'两题':x.basic===code?'基础题':'迁移题';
          check(codes.includes(code)&&role===label&&proof.textContent.includes(code),'Role '+id);
        }
        totals.cited+=Number(Boolean(x.basic))+Number(Boolean(x.transfer));
        totals.decisions++;
        fits(id);
      }
      for(const [i,x] of courses[c.name].practice.entries()){
        const id=c.name+'.r848.'+String(i+1).padStart(3,'0');
        visit(id);
        const urls=all('.lesson-task .study-fold a').map(a=>a.href);
        for(const [,href] of x.sources)check(urls.includes(new URL(href).href),'Source '+id+' '+href);
        totals.readings+=x.sources.length;
      }
      const tid=c.details[0].topic;
      visit(tid);
      const flip=()=>get('.recall-tools button:last-child').click();
      get('.recall-tools button').click();
      check(get('.detail-rule span').hidden,tid);
      flip();
      check(!get('.detail-rule span').hidden,tid);
      visit(c.details[1].topic);
      check(get('.detail-rule span').hidden,tid);
      get('.recall-tools button').click();
      check(!get('.detail-rule span').hidden,tid);
    }
    for(const [qid,x] of Object.entries(science.review)) {
      if(!x.activity)continue;
      const t=d.tasks[x.topic];
      visit(x.topic,t.pair.findIndex(q=>q.id===qid));
      const expected=science.directory.url+'#page='+(science.directory.items[x.activity][0]+3);
      check(all('.lesson-task .study-fold a').some(a=>a.href===expected&&a.textContent.includes('非课标直引')),qid);
      totals.activities++;
    }
    const seen=new Set();
    const result=()=>get('.topic-result').textContent;
    const press=(i,j)=>all('.topic-input')[i].querySelectorAll('button')[j].click();
    const adjust=(i,v)=>fire(all('.topic-input input')[i],v,'input');
    const tests={
      mix(){adjust(1,255);adjust(2,255);check(result().includes('呈白色'),result());},
      moon(){adjust(0,29);check(/正月初一.*新月/.test(result()),result());adjust(0,14);check(/腊月十五.*满月/.test(result()),result());},
      sun(){press(0,1);const hours=()=>Number(result().match(/昼长约 ([0-9.]+)/)[1]);check(hours()>14,result());adjust(0,-40);check(hours()<10,result());},
      gears(){press(1,2);adjust(0,6);check(result().includes('逆时针转 4 圈'),result());press(0,2);check(result().includes('右轮顺时针'),result());},
      shadow(){press(0,1);check(result().includes('可见月食'),result());adjust(0,40);check(result().includes('不发生食'),result());},
      level(){adjust(1,5);check(result().includes('右杯升高约 4 厘米'),result());},
      climate(){adjust(0,8);check(result().includes('162 毫米'),result());},
      meridian(){adjust(0,160);check(result().includes('分界线上'),result());},
      budget(){adjust(0,21);check(result().includes('超出 1 元'),result());},
      layers(){press(0,1);check(result().includes('回填'),result());},
      carbon(){adjust(1,70);check(result().includes('平衡'),result());},
      privacy(){press(0,0);press(0,0);check(result().includes('官方入口'),result());},
      team(){press(0,0);press(0,0);press(0,0);check(result().includes('调整分工'),result());}
    };
    for(const c of Object.values(coursesByName))for(const id of [...Object.keys(c.tasks),...Object.keys(c.more)]){
      if(!topicLabs.has(id))continue;
      const task=visit(id);
      const root=get('.topic-lab'), name=root?.dataset.model;
      check(name && result(),'Missing activity '+id);
      fits(id);
      totals.examples++;
      if(seen.has(name))continue;
      seen.add(name);
      const initial=root.innerHTML;
      const boxes=all('.topic-bin');
      if(boxes.length>1){
        for(let j=0;j<14&&!get('.topic-input').hidden;j++){
          const text=get('.topic-case').textContent;
          for(const b of all('.topic-input button')){
            b.click();
            if(text!==get('.topic-case').textContent)break;
          }
          fits(id);
        }
        check(get('.topic-input').hidden && get('.topic-case').textContent.includes('已完成'),id);
      }else if(tests[name])tests[name]();
      else if(get('.topic-input input'))adjust(0,get('.topic-input input').max);
      else press(0,1);
      check(root.innerHTML!==initial && !/NaN|Infinity|undefined/.test(root.innerHTML),'Interaction '+id);
      check(get('.mini-quiz').dataset.question===task.pair[0].id && !get('.mini-quiz .result.correct'),'Grading '+id);
      fits(id);
      get('.topic-head button').click();
      check(initial===get('.topic-lab').innerHTML,'Reset '+id);
      totals.models++;
    }
    return totals;
  },{courses,science});
  assert.deepEqual(totals,{redirects:24,decisions:66,cited:64,models:24,examples:45,readings:211,activities:33});
  assert.deepEqual(errors,[]);
  console.log('R848',url.protocol,width,totals);
  await p.close();
}
(async()=>{
  const browser=await chromium.launch({channel:'chrome',headless:true});
  try {for(const w of [360,1280]) await exercise(browser,w);}
  finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
