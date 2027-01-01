// Count eligible local diagrams in the assembled reader. Exercise the first
// occurrence of each subject, renderer and combination of input types.
'use strict';
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const {pathToFileURL}=require('node:url');
const path=require('node:path');
(async()=>{
  const browser=await chromium.launch({channel:'chrome'});
  try{
    const p=await browser.newPage({offline:true,viewport:{width:360,height:830},reducedMotion:'reduce'});
    const errors=[];
    p.on('pageerror',e=>errors.push(e.message));
    p.on('request',req=>{if(/^https?:/.test(req.url()))errors.push(req.url())});
    await p.goto(pathToFileURL(path.resolve(process.argv[2])).href,{timeout:120000});
    const stats=await p.evaluate(async()=>{
      const root=document.createElement('section'),seen=new Set(),bySubject={},bad=[];
      document.body.append(root);
      root.style='width:310px;position:absolute;left:0;top:0;contain:layout style;';
      let diagrams=0,checked=0;const missing=[];
      const ids=new Set(workshops.ids()),cases=[];
      for(const course of [...studyData,...humanities,...extendedCourses]){
        for(const id of Object.keys({...course.tasks,...course.more})){
          if(!ids.has(id)&&workshops.has(id)){
            const earlier=workshops.create(id);
            if(earlier.querySelector('.topic-case'))cases.push(id);
            else ids.add(id);
          }
        }
      }
      for(const id of ids){
        const box=workshops.create(id),panel=box.querySelector('.obs-pair');
        if(!panel){missing.push(id);continue}
        const subject=id.split('.')[0];
        bySubject[subject]=(bySubject[subject]||0)+1;diagrams++;
        const type=box.querySelector('.project-lab')?.className||box.children[1].className;
        const rowTypes=[...box.querySelectorAll('.project-tools .project-row,.cp-row,.px-row,.art-tools .topic-input,.earth-scene label,.ap-single .ap-rail,.src-single .src-rail')].map(el=>el.querySelector('input')?'r':'b').join('');
        const signature=subject+':'+type+':'+rowTypes;
        if(seen.has(signature)&&!box.querySelector('.topic-figure,.lab-sequence,.pixel-stage,.earth-scene,.ap-single,.src-single,.art-tools'))continue;
        seen.add(signature);checked++;
        try{
          root.replaceChildren(box);
          const text=()=>box.querySelector('.project-legends,.topic-result').textContent;
          const inputs=()=>JSON.stringify([...box.querySelectorAll('input:not(.obs-range),button[aria-pressed],select')].filter(n=>!n.closest('.obs-pair')).map(c=>c.tagName==='BUTTON'?c.getAttribute('aria-pressed'):c.value));
          const label=text(),before=inputs();
          panel.open=true;panel.ontoggle();
          const frames=panel.querySelectorAll('.obs-frame');
          if(frames.length!==2||!frames[0].querySelector('svg')||!frames[1].querySelector('svg'))throw Error('missing frame');
          if(panel.querySelector('[data-control],[data-tap]'))throw Error('copy kept an original control');
          const range=box.querySelector('input[type=range]:not(.obs-range)');
          const pick=box.querySelector('.project-row [aria-pressed=false],.cp-row [aria-pressed=false],.px-row [aria-pressed=false],.topic-input [aria-pressed=false],.pixel-grid button');
          const list=box.querySelector('.lab-sequence'),names=()=>list?.textContent;
          const order=names();
          if(range){
            range.value=range.value===range.min?range.max:range.min;
            range.dispatchEvent(new Event('input',{bubbles:true}));
          }else if(pick)pick.click();
          else if(list)list.children[0].querySelectorAll('button')[1].click();
          else throw Error('untested input');
          panel.resumeCapture();
          const restore=panel.querySelector('.obs-buttons button:nth-last-child(2)');
          if(box.querySelector('.earth-scene,.ap-single,.src-single,.art-tools')&&restore.hidden)throw Error('no restore button');
          if(!restore.hidden){
            if(!panel.querySelector('.obs-difference').textContent.includes('→'))throw Error('no difference');
            restore.click();
            if(before!==inputs()||order!==names()||label!==text())throw Error('restore mismatch');
          }
          if(root.scrollWidth>root.clientWidth+1&&panel.scrollWidth>panel.clientWidth+1)throw Error('panel overflow');
        }catch(e){bad.push([id,signature,e.message]);}
        finally{workshops.dispose(root);root.replaceChildren()}
        if(checked%24===0)await new Promise(res=>setTimeout(res,0));
      }
      root.remove();
      return {diagrams,checked,bySubject,choiceActivities:cases.length,bad,missing};
    });
    console.log(JSON.stringify(stats).slice(0,1900));
    assert.equal(stats.missing.length,0);assert.equal(Object.keys(stats.bySubject).length,14);
    assert(stats.diagrams>20000&&stats.checked>900);
    assert.deepEqual(stats.bad,[]);assert.deepEqual(errors,[]);
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
