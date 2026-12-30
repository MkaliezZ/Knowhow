// Open each supported widget directly and round-trip a pair of conditions.
'use strict';
const assert=require('node:assert/strict');
const {chromium}=require('playwright'),{pathToFileURL}=require('node:url');
const path=require('node:path');
(async()=>{
  const browser=await chromium.launch({channel:'chrome'});
  try{
    const p=await browser.newPage({viewport:{width:360,height:800},offline:true,reducedMotion:'reduce'});
    const errors=[];
    p.on('pageerror',e=>errors.push(e.message));p.on('request',r=>{if(/^https?:/.test(r.url()))errors.push(r.url())});
    await p.goto(pathToFileURL(path.join(process.argv[2],'index.html')).href,{timeout:90000});
    const result=await p.evaluate(()=>{
      const subjects=[...studyData,...humanities,...extendedCourses],owners=new Map(),byCard=new Map();
      for(const d of subjects)for(const [id,t] of Object.entries({...d.tasks,...d.more})){
        const k=t.card||d.subject+'/资料/'+id;
        owners.set(id,k);
        if(!byCard.has(k))byCard.set(k,[]);
        if(!workshops.has(id))byCard.get(k).push(id);
      }
      const trials=[],bad=[],tested={};
      for(const k of workshops.keys()){
        const sample=byCard.get(k)?.find(id=>!workshops.paired(id));
        if(sample)trials.push([k,sample,false]);
      }
      for(const id of workshops.ids())trials.push([owners.get(id),id,true]);
      for(const [k,id,direct] of trials){
        const root=document.createElement('div'),stage=document.createElement('div');
        try{
          const widget=direct?workshops.create(id):workshops.card(k,id);
          root.append(widget);
          const lab=localInvestigations.connect(root,k,id);
          if(!lab)continue;
          const {fields,title}=lab.plan;
          const values=fields.map(f=>f.start);
          let ok=false;
          for(const [i,f] of fields.entries()){
            const v=values.slice();
            v[i]=v[i]+f.step<=f.max?v[i]+f.step:v[i]-f.step;
            if(v[i]<f.min)continue;
            const settings={title,conditions:[{name:'第一组',values},{name:'第二组',values:v}]};
            try{
              sceneCoach.valid({title:'测试',model:'investigation',settings,predict:'观察',explain:'对照'},'investigation');
              lab.display(stage,document.createElement('output'),settings);
              stage.querySelector('.investigation-tabs button:last-child').click();
              if(!stage.querySelector('.investigation-delta').textContent.includes('→'))throw Error('No reading');
              ok=true;break;
            }catch(e){if(i===fields.length-1)throw e}
          }
          if(!ok)throw Error('No adjustable field');
          const subject=k.split('/')[0];
          const count=tested[subject]??=[0,0];
          count[Number(direct)]++;
        }catch(e){bad.push([id,k,e.message])}
        finally{workshops.dispose(stage);workshops.dispose(root)}
      }
      return {trials:trials.length,tested,bad};
    });
    console.log(JSON.stringify(result).slice(0,1500));
    assert.equal(Object.keys(result.tested).length,14);
    assert.equal(result.bad.length,0);assert.deepEqual(errors,[]);
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
