// Check the assembled runtime, including assignments, not just the JSON on disk.
// node tests/check_r849.cjs <unpacked-directory> [--write]
'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.resolve(__dirname,'..'), dir=process.argv[2];
const read=name=>fs.readFileSync(path.join(dir,name),'utf8');
let code='';
for(const match of read('index.html').matchAll(/<script(?: src="([^"]+)")?>([\s\S]*?)<\/script>/g))
  code+=(match[1]?read(match[1]):match[2])+'\n';
const hook='const model = studyModel(core,supplement,grades);';
assert.equal(code.split(hook).length,2);
const context=vm.createContext({window:{},URL,URLSearchParams,console});
try{
  vm.runInContext(code.replace(hook,hook+`window.capture={model,grades,workshops,studyR849,remapR849,
    r901:typeof topics901==='undefined'?null:{topics901,labs901,topic901Key,evidencePlus901Labs,force901Labs,land901Labs,pairs901,englishPracticeKey899},
    r900:typeof topics900==='undefined'?null:{topics900,labs900,topic900Key,dialogue900Labs,wave900Labs,solids900Labs,pairs900,englishPracticeKey899},
    r899:typeof topics899==='undefined'?null:{topics899,labs899,topic899Key,meaning899Labs,motion899Labs,pairs899,englishPracticeKey899},
    r898:typeof topics898==='undefined'?null:{topics898,labs898,topic898Key,contrast898Labs,kinetic898Labs,recordLabs898,pairs898,recoveredKey898},
    r897:typeof topics897==='undefined'?null:{topics897,labs897,topic897Key,scenes897Labs,spectrum897Labs,recordLabs897,pairs897,recoveredKey897,bridges897},
    r896:typeof topics896==='undefined'?null:{topics896,labs896,topic896Key,source896Labs,horizon896Labs,recordLabs896,pairs896,additional896,recoveredKey896,bridges896},
    r895:typeof topics895==='undefined'?null:{topics895,labs895,topic895Key,narrative895Labs,field895Labs,recordLabs895,pairs895,additional895,recoveredKey895,bridges895},
    r894:typeof topics894==='undefined'?null:{topics894,labs894,topic894Key,passage894Labs,explorer894Labs,recordLabs894,pairs894,recoveredKey894,bridges894},
    r893:typeof topics893==='undefined'?null:{topics893,labs893,topic893Key,evidence893Labs,mechanism893Labs,bridges893},
    r892:typeof topics892==='undefined'?null:{topics892,labs892,topic892Key,lingua892Labs,inquiry892Labs,focus892Labs,comparisons892},
    r891:typeof topics891==='undefined'?null:{topics891,labs891,topic891Key,stats891Labs,quantity891Labs},
    r890:typeof topics890==='undefined'?null:{topics890,labs890,topic890Key,human890Labs,math890Labs},
    r889:typeof topics889==='undefined'?null:{topics889,labs889,topic889Key,nature889Labs,math889Labs},
    r888:typeof topics888==='undefined'?null:{topics888,labs888,topic888Key,civicMore888Labs,reading888Labs,pages888Labs},
    r887:typeof topics887==='undefined'?null:{topics887,labs887,topic887Key,civicMore887Labs,reading887Labs,lessons887Labs},
    r886:typeof topics886==='undefined'?null:{topics886,labs886,topic886Key,civics886Labs,art886Labs,reading886Labs,lessons886Labs},
    r885:typeof topics885==='undefined'?null:{topics885,labs885,topic885Key,history885Labs,world885Labs,science885Labs,remaining885Labs,timetable885Labs},
    r884:typeof topics884==='undefined'?null:{topics884,labs884,topic884Key,biology884Labs,chemistry884Labs,studio884Labs},
    r883:typeof topics883==='undefined'?null:{topics883,labs883,topic883Key,geography883Labs,physics883Labs,models883Labs},
    r882:typeof topics882==='undefined'?null:{topics882,labs882,topic882Key,cases882Labs,digital882Labs,storyboard882Labs},
    r881:typeof topics881==='undefined'?null:{topics881,labs881,topic881Key,geography881Labs,evidence881Labs,variants881Labs},
    r880:typeof topics880==='undefined'?null:{topics880,labs880,topic880Key,science880Labs,english880Labs,reasoning880Labs},
    r879:typeof topics879==='undefined'?null:{topics879,labs879,topic879Key,math879Labs,chemistry879Labs,evidence879Labs},
    r878:typeof topics878==='undefined'?null:{topics878,labs878,topic878Key,physics878Labs,biology878Labs,cases878Labs},
    r877:typeof topics877==='undefined'?null:{topics877,labs877,topic877Key,geography877Labs,chemistry877Labs},
    r876:typeof topics876==='undefined'?null:{topics876,labs876,topic876Key,physics876Labs,science876Labs,civics876Labs},
    r875:typeof topics875==='undefined'?null:{topics875,labs875,topic875Key,history875Labs,biology875Labs,civics875Labs},
    r874:typeof topics874==='undefined'?null:{topics874,labs874,topic874Key,chemistry874Labs,science874Labs,practice874Labs},
    r873:typeof topics873==='undefined'?null:{topics873,labs873,topic873Key,history873Labs,biology873Labs,reading873Labs},
    r872:typeof topics872==='undefined'?null:{topics872,labs872,topic872Key,civics872Labs,atlas872Labs,reading872Labs},
    r871:typeof topics871==='undefined'?null:{topics871,labs871,topic871Key,lab871Labs,maths871Labs,reading871Labs},
    r870:typeof topics870==='undefined'?null:{topics870,labs870,topic870Key,historyLabs,history870Labs,maths870Labs,reading870Labs},
    r869:typeof topics869==='undefined'?null:{topics869,labs869,topic869Key,atlas869Labs,maths869Labs,reading869Labs},
    r868:typeof topics868==='undefined'?null:{topics868,labs868,topic868Key,other868Labs,maths868Labs,reading868Labs},
    r867:typeof topics867==='undefined'?null:{topics867,labs867,topic867Key,human867Labs,maths867Labs,reading867Labs},
    r866:typeof topics866==='undefined'?null:{topics866,labs866,topic866Key,civics866Labs,maths866Labs,reading866Labs},
    r865:typeof topics865==='undefined'?null:{topics865,labs865,topic865Key,history865Labs,maths865Labs,reading865Labs},
    r864:typeof topics864==='undefined'?null:{topics864,labs864,topic864Key,biology864Labs,maths864Labs,reading864Labs},
    r863:typeof topics863==='undefined'?null:{topics863,labs863,topic863Key,chemistry863Labs,maths863Labs,reading863Labs,discovery863Labs},
    r862:typeof topics862==='undefined'?null:{topics862,labs862,topic862Key,physical862Labs,geometry862Labs,plantsLabs,chem862Labs},
    r861:typeof topics861==='undefined'?null:{topics861,topics861Labs,topic861Key,itExtra861Topics,itExtra861Labs,itExtra861Key,physics861Labs,maths861Labs,humanLabs},
    r860:typeof practiceMoreTopics==='undefined'?null:{practiceMoreTopics,practiceMoreLabs,geoPlusLabs,numbersLabs,englishMoreLabs,practice860Key},
    r859:typeof learnTopics==='undefined'?null:{learnTopics,learnLabs,artsMoreLabs,algebraLabs,timetableLabs,learn859Key},
    r858:typeof expandTopics==='undefined'?null:{expandTopics,expandLabs,itPlusLabs,sportMoreLabs,mechanicsLabs,expand858Key},
    r857:typeof primaryMoreTopics==='undefined'?null:{primaryMoreTopics,primaryMoreLabs,artsPlusLabs,sportPlusLabs,laborPlusLabs,primary857Key},
    r856:typeof earthMoreTopics==='undefined'?null:{opticLabs,chemPlusLabs,historyPlusLabs,earthMoreTopics,earthMoreLabs},
    r855:typeof deepTopics==='undefined'?null:{mathPlusLabs,geometryLabs,englishPlusLabs,deepLabs,deepTopics},
    r854:typeof geoNewTopics==='undefined'?null:{cellPlusLabs,physicsPlusLabs,geoNewTopics,geoNewLabs},
    recent:typeof inquiries==='undefined'?null:{inquiries,inquiryEdges,atlasPlusLabs,forumLabs,organismScenes,organismLabs,fieldLabs},
    next:typeof sciencePoints==='undefined'?null:{sciencePoints,scienceConnections,studioCards,natureCards,forcesScenes,matterScenes,sourceScenes,scienceEarthScenes},
    current:typeof lifeLessons==='undefined'?null:{lifeLessons,lifeLinks,lifeStart,languagePairs,lifeCards,civicCards,languageScenes,numberScenes,earthScenes}};return;`),context);
}catch(e){throw Error(e.message)}
const {model:m,grades,workshops:w,studyR849:data,remapR849}=context.window.capture;
const subjects=new Set(data.courses.map(c=>c.subject));
const banks='english-primary english-junior-grade7 english-junior-grade8 english-junior-grade9 math physics chemistry biology science history geography civics information-technology arts physical-education labor integrated-practice'.split(' ');
const source=new Map(), expected=new Set(), groups=new Map();
for(const name of banks){
  const bank=JSON.parse(fs.readFileSync(path.join(root,'content/subjects',name+'.json')));
  for(const t of bank.topics)if(t.grade>=1&&t.grade<=9) {
    assert(!source.has(t.id),t.id);
    source.set(t.id,t.subject);
    const c=m.byKey.get(m.owners.get(t.id)), e=m.examples.get(t.id);
    assert(c&&e&&c.examples.includes(e)&&e[1]>=1&&e[1]<=9&&c.subject===t.subject,t.id);
    assert(m.exercises(e).length>=2&&grades.lessons[t.id],t.id);
    if(subjects.has(t.subject))assert(c.details.some(d=>d.topic===t.id&&d.rule===t.explanation),t.id);
    else assert.equal(data.notes[t.id],t.explanation,t.id);
    const key=c.material?c.subject+'/仅资料':m.key(c);
    if(!groups.has(key))groups.set(key,[]);
    groups.get(key).push(t.id);
  }
  for(const q of bank.questions)if(subjects.has(source.get(q.topic)))expected.add(q.id);
}
assert.equal(source.size,18192);
for(const [from,to,why,a,b] of data.links) {
  assert(source.has(a)&&source.has(b)&&why,a);
  assert(m.relations.get(m.owners.get(a)).some(x=>x.to===m.owners.get(b)&&x.start===a&&x.example===b),a);
}
let originals=0,audio=0,images=0,extra=0,themes=0;
for(const d of data.courses) {
  for(const [id,t] of Object.entries({...d.tasks,...d.more})){
    const e=m.examples.get(id);
    assert(e&&e[1]===t.grade&&m.owners.get(id)===t.card,id);
    const actual=m.exercises(e);
    themes+=Object.values(t.activities||{}).filter(a=>a.length===5).length;
    for(const [i,q] of t.pair.entries()) {
      assert(q.prompt&&q.answer&&q.feedback&&actual[i].id===q.id,q.id);
      if(id.includes('.r849.')||id.includes('.r857.')||id.includes('.r858.')||id.includes('.r859.')||id.includes('.r860.')||/\.r861b?\./.test(id)||id.includes('.r865.')||id.includes('.r866.')||id.includes('.r867.')||id.includes('.r868.')||id.includes('.r869.')||id.includes('.r870.')||id.includes('.r871.')||id.includes('.r872.')||id.includes('.r874.')||id.includes('.r875.')||id.includes('.r876.')||id.includes('.r877.')||id.includes('.r878.')||id.includes('.r880.')||id.includes('.r881.')||id.includes('.r883.')||id.includes('.r887.')||id.includes('.r890.')||id.includes('.r898.')||id.includes('.r899.')||id.includes('.r900.')||id.includes('.r901.'))extra++;
      else {assert(expected.delete(q.id),q.id);originals++}
      if(q.audio){assert(fs.existsSync(path.join(dir,'audio',q.audio)),q.audio);audio++}
      if(q.image)images++;
    }
    for(const [code] of t.refs)assert(d.standards[code][3].includes(id),code);
  }
}
assert.equal(expected.size,0);
assert.equal(extra,54+(context.window.capture.r857?48:0)+(context.window.capture.r858?54:0)+(context.window.capture.r859?72:0)+(context.window.capture.r860?124:0)+(context.window.capture.r861?228:0)+(context.window.capture.r865?.topics865.length||0)*2+(context.window.capture.r866?.topics866.length||0)*2+(context.window.capture.r867?.topics867.length||0)*2+(context.window.capture.r868?.topics868.length||0)*2+(context.window.capture.r869?.topics869.length||0)*2+(context.window.capture.r870?.topics870.length||0)*2+(context.window.capture.r871?.topics871.length||0)*2+(context.window.capture.r872?.topics872.length||0)*2+(context.window.capture.r874?.topics874.length||0)*2+(context.window.capture.r875?.topics875.length||0)*2+(context.window.capture.r876?.topics876.length||0)*2+(context.window.capture.r877?.topics877.length||0)*2+(context.window.capture.r878?.topics878.length||0)*2+(context.window.capture.r880?.topics880.length||0)*2+(context.window.capture.r881?.topics881.length||0)*2+(context.window.capture.r883?.topics883.length||0)*2+(context.window.capture.r887?.topics887.length||0)*2+(context.window.capture.r890?.topics890.length||0)*2+(context.window.capture.r898?.topics898.length||0)*2+(context.window.capture.r899?.topics899.length||0)*2+(context.window.capture.r900?.topics900.length||0)*2+(context.window.capture.r901?.topics901.length||0)*2);
assert.equal(themes,125+(context.window.capture.r859?36:0)+(context.window.capture.r860?62:0)+(context.window.capture.r868?.topics868.length||0)+(context.window.capture.r876?.topics876.length||0)+(context.window.capture.r883?.topics883.length||0));
const geographic=context.window.humanities.find(d=>d.name==='geography');
for(let i=1;i<=26;i++){
  const id='geography.r849.'+String(i).padStart(3,'0'),t=geographic.more[id];
  assert(t&&t.pair.length===2&&t.readings.length&&geographic.standards[t.ref][3].includes(id),id);
  assert(m.examples.get(id)&&m.owners.get(id)===t.card,id);
}
for(const id of data.moved){
  const saved={last:{a:{example:id,step:0}},retry:{a:[{example:id,step:0}]}};
  remapR849(saved);remapR849(saved);
  assert.equal(saved.last.a.step,2);assert.equal(saved.retry.a[0].step,2);
  assert.equal(m.exercises(m.examples.get(id))[2].label,'独立自测');
}
for(const k of w.keys())assert(m.byKey.has(k),k);
for(const id of w.ids())assert(m.examples.has(id)&&m.examples.get(id)[1]<=9,id);
if(context.window.capture.current){
  const {lifeLessons,lifeLinks,lifeStart,languagePairs,lifeCards,civicCards,languageScenes,numberScenes,earthScenes}=context.window.capture.current;
  const course=context.window.studyData.find(d=>d.name==='biology');
  const prompts=new Set(),names=new Set(),ids=new Set();
  for(const [key,t] of Object.entries({...course.tasks,...course.more})){
    if(!key.includes('.r851.')){
      names.add(t.title);
      for(const q of t.pair)prompts.add(q.prompt);
    }
  }
  assert.equal(lifeLessons.length,20);
  for(const [code,grade] of lifeLessons){
    const id='biology.r851.'+code, t=course.more[id], entry=course.standards[t.ref];
    assert(t&&t.grade===grade&&[7,8].includes(grade)&&lifeStart[id],id);
    assert(t.title&&!names.has(t.title)&&t.goal&&t.book[2]===entry[1]&&entry[1].includes('#page='),id);
    names.add(t.title);
    assert.deepEqual(Array.from(entry[3]).filter(name=>name===id),[id]);
    assert.equal(m.owners.get(id),t.card);
    assert(m.byKey.get(t.card).details.some(p=>p.topic===id&&p.rule&&p.page>0),id);
    assert(m.relations.get(t.card).some(x=>x.start===id),id);
    const qs=m.exercises(m.examples.get(id));
    assert.equal(qs.length,2);
    for(const [i,q] of qs.entries()){
      assert(q.prompt&&!prompts.has(q.prompt)&&q.hint&&q.feedback,q.id);
      assert.equal(new Set(q.options).size,3);
      assert.equal(q.answer.slice(4),q.options['ABC'.indexOf(q.answer[0])]);
      assert(q.id===id+(i?'.transfer':'.basic')&&!ids.has(q.id),q.id);
      prompts.add(q.prompt);ids.add(q.id);
    }
  }
  for(const [a,b] of lifeLinks){
    const from='biology.r851.'+a,to=b.length===3?'biology.r851.'+b:b;
    for(const [x,y] of [[from,to],[to,from]])
      assert(m.relations.get(m.owners.get(x)).some(r=>r.start===x&&r.example===y&&r.to===m.owners.get(y)&&r.why),x);
  }
  for(const [id,start] of Object.entries(lifeStart))
    assert.equal(lifeCards[m.owners.get(id)]?.model,start.model,id);
  assert.equal(languagePairs.size,311);
  for(const [id,pairs] of languagePairs){
    assert(w.paired(id)&&languageScenes[m.owners.get(id)]&&pairs.length>=2,id);
    for(const i of [0,1]){
      const lines=pairs.map(row=>row[i]);
      assert(lines.every(Boolean)&&new Set(lines).size===lines.length,id);
    }
  }
  const sizes={};
  for(const [group,cards] of Object.entries({lifeCards,civicCards,languageScenes,numberScenes,earthScenes})){
    sizes[group]=Object.keys(cards).length;
    for(const key of Object.keys(cards))assert(m.byKey.has(key)&&w.hasCard(key),key);
  }
  console.log('R851',sizes,new Set(Object.values(lifeCards).map(v=>v.model)).size,'biology models,',
    Object.keys(lifeStart).length,'targeted starts,',ids.size,'new questions,',lifeLinks.length,'new links');
}
if(context.window.capture.next){
  const {sciencePoints,scienceConnections,...buckets}=context.window.capture.next;
  const sci=context.window.studyData.find(d=>d.name==='science');
  const years=new Set(),labels=new Set(),qids=new Set(),asked=new Set(),used=new Set();
  for(const [id,t] of Object.entries({...sci.tasks,...sci.more})){
    if(id.includes('.r852.'))continue;
    labels.add(t.title);
    for(const q of t.pair)asked.add(q.prompt);
  }
  for(const [code,grade,point,topic,title,rule] of sciencePoints){
    const id='science.r852.'+code,t=sci.more[id],entry=sci.standards[t.ref];
    assert(t.grade===grade&&m.examples.get(id)[1]===grade&&grade>=1&&grade<=9,id);
    assert.equal(t.ref,'science/moe-science-2025/'+point);
    assert.equal(t.card,'科学/'+topic);
    assert.equal(m.owners.get(id),t.card);
    assert(w.hasCard(t.card)&&t.title===title&&!labels.has(title),id+' '+title);
    assert(t.book[2]===entry[1]&&entry[1].includes('#page='),id);
    assert.equal(entry[3].filter(x=>x===id).length,1);
    assert(m.byKey.get(t.card).details.some(d=>d.topic===id&&d.rule===rule&&d.page>0),id);
    assert(m.relations.get(t.card).some(x=>x.start===id),id);
    labels.add(title);years.add(grade);
    const qs=m.exercises(m.examples.get(id));
    assert.equal(qs.length,2);
    for(const [i,q] of qs.entries()){
      assert(q.id===id+(i?'.transfer':'.basic')&&!qids.has(q.id),id);
      assert(q.prompt&&q.feedback&&q.hint&&!asked.has(q.prompt),q.id);
      assert.equal(new Set(q.options).size,3);
      assert.equal(q.answer.slice(4),q.options['ABC'.indexOf(q.answer[0])]);
      asked.add(q.prompt);qids.add(q.id);
    }
  }
  assert.equal(years.size,9);
  assert.equal(qids.size,30);
  for(const [a,b] of scienceConnections){
    const from='science.r852.'+a,to=b.length===3?'science.r852.'+b:b;
    for(const [x,y] of [[from,to],[to,from]])
      assert(m.relations.get(m.owners.get(x)).some(r=>r.start===x&&r.example===y&&r.to===m.owners.get(y)&&r.why),x);
  }
  const sizes={};
  for(const [name,cards] of Object.entries(buckets)){
    sizes[name]=Object.keys(cards).length;
    for(const k of Object.keys(cards)){
      assert(m.byKey.has(k)&&w.hasCard(k),name+' '+k);
      assert(!used.has(k),'Duplicate R852 '+name+' '+k);
      used.add(k);
    }
  }
  console.log('R852',sizes,sciencePoints.length,'science points,',qids.size,'new questions,',scienceConnections.length,'new links');
}
if(context.window.capture.recent){
  const {inquiries,inquiryEdges,atlasPlusLabs,forumLabs,organismScenes,organismLabs,fieldLabs}=context.window.capture.recent;
  const sci=context.window.studyData.find(d=>d.name==='science'),used=new Set(),labels=new Set(),asked=new Set();
  for(const [id,t] of Object.entries({...sci.tasks,...sci.more})){
    if(id.includes('.r853.'))continue;
    labels.add(t.title);
    for(const q of t.pair)asked.add(q.prompt);
  }
  for(const k of Object.keys(organismScenes))assert(m.byKey.has(k)&&w.hasCard(k),k);
  assert.equal(Object.keys(organismScenes).length,91);
  for(const [obj,expected,subject] of [[atlasPlusLabs,364,'地理'],[forumLabs,189,'道德与法治'],[organismLabs,46,'生物'],[fieldLabs,70,'科学']]){
    assert.equal(Object.keys(obj).filter(id=>source.has(id)).length,expected);
    for(const [id,activity] of Object.entries(obj)){
      const card=m.byKey.get(m.owners.get(id));
      assert(!used.has(id)&&activity.model&&activity.title&&typeof activity.run==='function',id);
      assert(card?.subject===subject&&w.has(id),id);used.add(id);
    }
  }
  const key=i=>'science.r853.'+String(i).padStart(3,'0');
  const years=new Set();
  let added=0;
  for(const [grade,from,point,title,rule] of inquiries){
    const id=key(grade),t=sci.more[id],entry=sci.standards[t.ref];
    assert(t.grade===grade&&m.examples.get(id)[1]===grade&&grade>=1&&grade<=9,id);
    assert.equal(t.ref,typeof point==='number'?'science/moe-science-2025/'+point:point);
    assert.equal(t.card,sci.tasks['science.'+from].card);
    assert.equal(m.owners.get(id),t.card);
    assert(w.has(id)&&t.title===title&&!labels.has(title),id+' '+title);
    assert(t.book[2]===entry[1]&&entry[1].includes('#page='),id);
    assert.equal(entry[3].filter(x=>x===id).length,1);
    assert(m.byKey.get(t.card).details.some(d=>d.topic===id&&d.rule===rule&&d.page>0),id);
    assert(m.relations.get(t.card).some(x=>x.start===id),id);
    labels.add(title);years.add(grade);
    const qs=m.exercises(m.examples.get(id));
    assert.equal(qs.length,2);
    for(const [i,q] of qs.entries()){
      assert(q.id===id+(i?'.transfer':'.basic')&&!used.has(q.id),id);
      assert(q.prompt&&q.feedback&&q.hint&&!asked.has(q.prompt),q.id);
      assert.equal(new Set(q.options).size,3);
      assert.equal(q.answer.slice(4),q.options['ABC'.indexOf(q.answer[0])]);
      asked.add(q.prompt);used.add(q.id);added++;
    }
  }
  assert.equal(years.size,9);
  assert.equal(added,18);
  for(const [a,b] of inquiryEdges){
    const from=key(a),to=typeof b==='number'?key(b):b;
    for(const [x,y] of [[from,to],[to,from]])
      assert(m.relations.get(m.owners.get(x)).some(r=>r.start===x&&r.example===y&&r.to===m.owners.get(y)&&r.why),x);
  }
  console.log('R853',inquiries.length,'inquiries,',added,'new questions,',inquiryEdges.length,'links,',
    new Set(Object.values(fieldLabs).map(x=>x.model)).size,'science models');
}
if(context.window.capture.r854){
  const {cellPlusLabs,physicsPlusLabs,geoNewTopics,geoNewLabs}=context.window.capture.r854;
  const seen=new Set();
  for(const [bank,subject] of [[cellPlusLabs,'生物'],[physicsPlusLabs,'物理'],[geoNewLabs,'地理']]){
    for(const [id,lab] of Object.entries(bank)){
      assert(!seen.has(id)&&lab.title&&lab.model&&typeof lab.run==='function',id);
      assert(w.focused(id)&&w.has(id)&&m.byKey.get(m.owners.get(id))?.subject===subject,id);
      seen.add(id);
    }
  }
  assert.equal(geoNewTopics.length,Object.keys(geoNewLabs).length);
  const questions=new Set(),titles=new Set();
  for(const [id,t] of Object.entries({...geographic.tasks,...geographic.more})){
    if(!id.includes('.r854.')){
      titles.add(t.title);
      for(const q of t.pair)questions.add(q.prompt);
    }
  }
  for(const [n,page,point,key,title,rule,peer] of geoNewTopics){
    const id='geography.r854.'+String(n).padStart(3,'0'),to='geography.'+peer;
    const t=geographic.more[id],record=geographic.standards[t.ref];
    assert.equal(t.grade,7);assert.equal(t.title,title);
    assert(!titles.has(title)&&t.card==='地理/'+key&&geoNewLabs[id],title);
    titles.add(title);
    assert.equal(t.ref,'geography/moe-junior-geography-2025/'+point);
    assert.equal(record[3].filter(x=>x===id).length,1);
    assert(t.book[2].endsWith('/'+(page+5)+'.jpg')&&t.book[1].includes('印刷第'+page+'页'),id);
    assert.equal(m.owners.get(id),t.card);
    assert(m.byKey.get(t.card).details.some(d=>d.topic===id&&d.rule===rule&&d.page===14),id);
    for(const [a,b] of [[id,to],[to,id]])
      assert(m.relations.get(m.owners.get(a)).some(x=>x.start===a&&x.example===b&&x.why&&x.to===m.owners.get(b)),a);
    const qs=m.exercises(m.examples.get(id));
    assert.equal(qs.length,2);
    for(const [i,q] of qs.entries()){
      assert(q.id===id+(i?'.transfer':'.basic')&&q.prompt&&!questions.has(q.prompt)&&q.feedback&&q.hint,q.id);
      assert.equal(new Set(q.options).size,3);
      assert.equal(q.answer.slice(4),q.options['ABC'.indexOf(q.answer[0])]);
      questions.add(q.prompt);
    }
  }
  console.log('R854',Object.keys(cellPlusLabs).length,'cell and tissue tasks,',
    Object.keys(physicsPlusLabs).length,'physics tasks,',geoNewTopics.length,'new geography topics');
}
if(context.window.capture.r855){
  const {mathPlusLabs,geometryLabs,englishPlusLabs,deepLabs,deepTopics}=context.window.capture.r855;
  const seen=new Set(),sci=context.window.studyData.find(d=>d.name==='science');
  for(const [group,subject] of [[mathPlusLabs,'数学'],[geometryLabs,'数学'],[englishPlusLabs,'英语'],[deepLabs,'科学']]){
    for(const [id,lab] of Object.entries(group)){
      const example=m.examples.get(id);
      assert(!seen.has(id)&&lab.title&&lab.model&&typeof lab.run==='function',id);
      assert(w.focused(id)&&w.has(id)&&m.byKey.get(m.owners.get(id))?.subject===subject,id);
      assert(example&&example[1]>=1&&example[1]<=9&&m.exercises(example).length>=2,id);
      if(group===englishPlusLabs)assert(!w.paired(id)&&!w.media(grades.lessons[id]),id);
      seen.add(id);
    }
  }
  const questions=new Set(),titles=new Set();
  for(const [id,t] of Object.entries({...sci.tasks,...sci.more})){
    if(!id.includes('.r855.')){
      titles.add(t.title);
      for(const q of t.pair)questions.add(q.prompt);
    }
  }
  assert.equal(deepTopics.length,Object.keys(deepLabs).length);
  for(const [n,page,title,rule,peer] of deepTopics){
    const id='science.r855.'+String(n).padStart(3,'0'),to='science.'+peer;
    const t=sci.more[id],record=sci.standards[t.ref],pdf=page+(n>15?6:7);
    assert.equal(t.grade,n>15?9:7);
    assert.equal(t.title,title);
    assert(!titles.has(title)&&deepLabs[id],id);titles.add(title);
    assert.equal(t.ref,'science/moe-science-2025/'+(n>=18?329:330));
    assert.equal(record[3].filter(x=>x===id).length,1);
    assert(t.book[2].endsWith('#page='+pdf)&&t.book[1].includes('印刷第'+page+'页'),id);
    assert.equal(m.owners.get(id),t.card);
    assert(m.byKey.get(t.card).details.some(d=>d.topic===id&&d.rule===rule&&d.page===62),id);
    for(const [a,b] of [[id,to],[to,id]])
      assert(m.relations.get(m.owners.get(a)).some(x=>x.start===a&&x.example===b&&x.why&&x.to===m.owners.get(b)),a);
    const qs=m.exercises(m.examples.get(id));
    assert.equal(qs.length,2);
    for(const [i,q] of qs.entries()){
      assert(q.id===id+(i?'.transfer':'.basic')&&q.prompt&&!questions.has(q.prompt)&&q.feedback&&q.hint,q.id);
      assert.equal(new Set(q.options).size,3);
      assert.equal(q.answer.slice(4),q.options['ABC'.indexOf(q.answer[0])]);questions.add(q.prompt);
    }
  }
  console.log('R855',Object.keys(mathPlusLabs).length,'primary math,',Object.keys(geometryLabs).length,'secondary math,',
    Object.keys(englishPlusLabs).length,'English tasks,',deepTopics.length,'new science topics');
}
if(context.window.capture.r856){
  const {opticLabs,chemPlusLabs,historyPlusLabs,earthMoreTopics,earthMoreLabs}=context.window.capture.r856;
  const seen=new Set();
  for(const [bank,subject] of [[opticLabs,'物理'],[chemPlusLabs,'化学'],[historyPlusLabs,'历史'],[earthMoreLabs,'地理']]){
    for(const [id,lab] of Object.entries(bank)){
      assert(!seen.has(id)&&lab.title&&lab.model&&typeof lab.run==='function',id);
      assert(w.focused(id)&&w.has(id)&&m.byKey.get(m.owners.get(id))?.subject===subject,id);
      seen.add(id);
    }
  }
  assert.equal(earthMoreTopics.length,Object.keys(earthMoreLabs).length);
  const questions=new Set(),titles=new Set();
  for(const [id,t] of Object.entries({...geographic.tasks,...geographic.more})){
    if(!id.includes('.r856.')){
      titles.add(t.title);
      for(const q of t.pair)questions.add(q.prompt);
    }
  }
  for(const [n,volume,page,point,key,title,rule,peer] of earthMoreTopics){
    const id='geography.r856.'+String(n).padStart(3,'0'),to='geography.'+peer;
    const t=geographic.more[id],record=geographic.standards[t.ref];
    assert.equal(t.grade,8);assert.equal(t.title,title);
    assert(t.book[0].includes('八年级'+volume+'册'),id);
    assert(!titles.has(title)&&t.card==='地理/'+key&&earthMoreLabs[id],title);
    titles.add(title);
    assert.equal(t.ref,'geography/moe-junior-geography-2025/'+point);
    assert.equal(record[3].filter(x=>x===id).length,1);
    assert(t.book[2].endsWith('/'+(page+5)+'.jpg')&&t.book[1].includes('印刷第'+page+'页'),id);
    assert.equal(m.owners.get(id),t.card);
    assert(m.byKey.get(t.card).details.some(d=>d.topic===id&&d.rule===rule&&d.page===(point<47?16:17)),id);
    for(const [a,b] of [[id,to],[to,id]])
      assert(m.relations.get(m.owners.get(a)).some(x=>x.start===a&&x.example===b&&x.why&&x.to===m.owners.get(b)),a);
    const qs=m.exercises(m.examples.get(id));
    assert.equal(qs.length,2);
    for(const [i,q] of qs.entries()){
      assert(q.id===id+(i?'.transfer':'.basic')&&q.prompt&&!questions.has(q.prompt)&&q.feedback&&q.hint,q.id);
      assert.equal(new Set(q.options).size,3);
      assert.equal(q.answer.slice(4),q.options['ABC'.indexOf(q.answer[0])]);
      questions.add(q.prompt);
    }
  }
  console.log('R856',Object.keys(opticLabs).length,'optics,',Object.keys(chemPlusLabs).length,'chemistry,',
    Object.keys(historyPlusLabs).length,'history,',earthMoreTopics.length,'new geography topics');
}
if(context.window.capture.r857){
  const {primaryMoreTopics,primaryMoreLabs,artsPlusLabs,sportPlusLabs,laborPlusLabs,primary857Key}=context.window.capture.r857;
  const seen=new Set(),models=new Set(),prompts=new Set(),titles=new Set();
  for(const [bank,subject,total] of [[artsPlusLabs,'艺术',270],[sportPlusLabs,'体育与健康',234],[laborPlusLabs,'劳动',40],[primaryMoreLabs,null,25]]){
    assert.equal(Object.keys(bank).length,total);
    for(const [id,entry] of Object.entries(bank)){
      assert(!seen.has(id)&&entry.title&&entry.model&&typeof entry.run==='function',id);
      assert(!models.has(entry.model),entry.model);models.add(entry.model);
      assert(w.has(id)&&w.focused(id),id);
      if(subject)assert.equal(m.byKey.get(m.owners.get(id))?.subject,subject,id);
      seen.add(id);
    }
  }
  assert.equal(primaryMoreTopics.length,25);
  for(const d of [data.courses.find(x=>x.name==='labor'),context.window.studyData.find(x=>x.name==='math')]){
    for(const [id,t] of Object.entries({...d.tasks,...d.more}))if(!id.includes('.r857.')){
      titles.add(t.title);
      for(const q of t.pair)prompts.add(q.prompt);
    }
  }
  for(const [n,grade,page,clause,card,title,rule,peer] of primaryMoreTopics){
    const id=primary857Key(n),math=n===25,name=math?'math':'labor',to=name+'.'+peer;
    const d=(math?context.window.studyData:data.courses).find(x=>x.name===name),t=d.more[id];
    assert(m.examples.has(id)&&t.grade===grade&&t.title===title&&!titles.has(title),id);
    titles.add(title);
    assert(m.owners.get(id)===t.card&&t.card===d.subject+'/'+card&&primaryMoreLabs[id],id);
    assert(t.ref===name+'/moe-'+name+'-2025/'+clause&&d.standards[t.ref][3].filter(x=>x===id).length===1,id);
    assert(t.book[1].includes('印刷第'+page+'页')&&t.book[2].endsWith(math?'/78.jpg':'#page='+(page+8)),id);
    assert(m.byKey.get(t.card).details.some(x=>x.topic===id&&x.rule===rule),id);
    for(const [a,b] of [[id,to],[to,id]])assert(m.relations.get(m.owners.get(a)).some(x=>x.start===a&&x.example===b&&x.why&&x.to===m.owners.get(b)),a);
    const qs=m.exercises(m.examples.get(id));
    assert.equal(qs.length,2);
    for(const [i,q] of qs.entries()){
      assert(q.id===id+(i?'.transfer':'.basic')&&q.prompt&&!prompts.has(q.prompt)&&q.feedback&&q.hint,q.id);
      assert.equal(new Set(q.options).size,3);
      assert.equal(q.answer.slice(4),q.options['ABC'.indexOf(q.answer[0])]);
      prompts.add(q.prompt);
    }
  }
  console.log('R857',seen.size,'individual models,',primaryMoreTopics.length,'new topics');
}
if(context.window.capture.r858){
  const {expandTopics,expandLabs,itPlusLabs,sportMoreLabs,mechanicsLabs,expand858Key}=context.window.capture.r858;
  const seen=new Set(),models=new Set(),prompts=new Set(),titles=new Set();
  for(const [bank,subject,total] of [[itPlusLabs,'信息科技',203],[sportMoreLabs,'体育与健康',152],[mechanicsLabs,'物理',76],[expandLabs,'劳动',27]]){
    assert.equal(Object.keys(bank).length,total);
    for(const [id,entry] of Object.entries(bank)){
      assert(!seen.has(id)&&entry.title&&entry.model&&typeof entry.run==='function',id);
      assert(!models.has(entry.model),entry.model);models.add(entry.model);
      assert(w.has(id)&&w.focused(id),id);
      if(subject)assert.equal(m.byKey.get(m.owners.get(id))?.subject,subject,id);
      seen.add(id);
    }
  }
  assert.equal(expandTopics.length,27);
  for(const d of [data.courses.find(x=>x.name==='labor')]){
    for(const [id,t] of Object.entries({...d.tasks,...d.more}))if(!id.includes('.r858.')){
      titles.add(t.title);
      for(const q of t.pair)prompts.add(q.prompt);
    }
  }
  for(const [n,grade,page,clause,card,title,rule,peer] of expandTopics){
    const id=expand858Key(n),name='labor',to=name+'.'+peer;
    const d=data.courses.find(x=>x.name===name),t=d.more[id];
    assert(m.examples.has(id)&&t.grade===grade&&t.title===title&&!titles.has(title),id);
    titles.add(title);
    assert(m.owners.get(id)===t.card&&t.card===d.subject+'/'+card&&expandLabs[id],id);
    assert(t.ref===name+'/moe-'+name+'-2025/'+clause&&d.standards[t.ref][3].filter(x=>x===id).length===1,id);
    assert(t.book[1].includes('印刷第'+page+'页')&&t.book[2].endsWith('#page='+(page+8)),id);
    assert(m.byKey.get(t.card).details.some(x=>x.topic===id&&x.rule===rule),id);
    for(const [a,b] of [[id,to],[to,id]])assert(m.relations.get(m.owners.get(a)).some(x=>x.start===a&&x.example===b&&x.why&&x.to===m.owners.get(b)),a);
    const qs=m.exercises(m.examples.get(id));
    assert.equal(qs.length,2);
    for(const [i,q] of qs.entries()){
      assert(q.id===id+(i?'.transfer':'.basic')&&q.prompt&&!prompts.has(q.prompt)&&q.feedback&&q.hint,q.id);
      assert.equal(new Set(q.options).size,3);
      assert.equal(q.answer.slice(4),q.options['ABC'.indexOf(q.answer[0])]);
      prompts.add(q.prompt);
    }
  }
  console.log('R858',seen.size,'individual models,',expandTopics.length,'new topics');
}
if(context.window.capture.r859){
  const {learnTopics,learnLabs,artsMoreLabs,algebraLabs,timetableLabs,learn859Key}=context.window.capture.r859;
  const seen=new Set(),models=new Set(),prompts=new Set(),titles=new Set();
  for(const [bank,subject,total] of [[artsMoreLabs,'艺术',150],[algebraLabs,'数学',254],[timetableLabs,'英语',133],[learnLabs,'综合实践活动',36]]){
    assert.equal(Object.keys(bank).length,total);
    for(const [id,entry] of Object.entries(bank)){
      assert(!seen.has(id)&&entry.title&&entry.model&&typeof entry.run==='function',id);
      assert(!models.has(entry.model),entry.model);models.add(entry.model);
      assert(w.has(id)&&w.focused(id),id);
      assert.equal(m.byKey.get(m.owners.get(id))?.subject,subject,id);
      seen.add(id);
    }
  }
  const d=data.courses.find(x=>x.name==='practice');
  const catalog=JSON.parse(fs.readFileSync(path.join(root,'content/standards/integrated-practice.json'))).themes;
  const used=new Set();
  for(const [id,t] of Object.entries({...d.tasks,...d.more}))if(!id.includes('.r859.')&&!id.includes('.r868.')&&!id.includes('.r876.')&&!id.includes('.r883.')){
    titles.add(t.title);
    for(const q of t.pair)prompts.add(q.prompt);
    for(const [ref] of t.refs)if(ref.startsWith('integrated-practice/themes/'))used.add(ref);
  }
  assert.equal(learnTopics.length,36);
  for(const [n,grade,index,title,rule,goal,peer,why] of learnTopics){
    const id=learn859Key(n),to='practice.'+peer,t=d.more[id],row=catalog[index];
    assert(m.examples.has(id)&&t.grade===grade&&t.title===title&&!titles.has(title),id);
    assert(row.grade_range.includes(grade)||row.grade_range[0]<=grade&&grade<=row.grade_range[1],id);
    titles.add(title);
    assert(m.owners.get(id)===t.card&&learnLabs[id]&&t.origin===row.topic,id);
    assert(t.ref==='integrated-practice/themes/'+index&&!used.has(t.ref),id);
    used.add(t.ref);
    assert.equal(t.book[2],row.reference);
    assert.equal(t.book[1],row.locator);
    assert.equal(t.activities[row.id].length,5);
    assert(t.activities[row.id].every(Boolean)&&t.book[0].endsWith(t.activities[row.id][0]),id);
    assert(d.standards[t.ref][3].filter(x=>x===id).length===1,id);
    assert(m.byKey.get(t.card).details.some(x=>x.topic===id&&x.rule===rule),id);
    for(const [a,b] of [[id,to],[to,id]])assert(m.relations.get(m.owners.get(a)).some(x=>x.start===a&&x.example===b&&x.why&&x.to===m.owners.get(b)),a);
    const qs=m.exercises(m.examples.get(id));
    assert.equal(qs.length,2);
    for(const [i,q] of qs.entries()){
      assert(q.id===id+(i?'.transfer':'.basic')&&q.prompt&&!prompts.has(q.prompt)&&q.feedback&&q.hint,q.id);
      assert.equal(new Set(q.options).size,3);
      assert.equal(q.answer.slice(4),q.options['ABC'.indexOf(q.answer[0])]);
      prompts.add(q.prompt);
    }
  }
  const key='math.recognize-a-quadratic-equation-after-collecting-terms';
  const record=context.window.studyData.find(x=>x.name==='math').tasks[key].pair[0];
  assert.equal(record.feedback,fs.readFileSync(path.join(root,'handoff/R859/quadratic.txt'),'utf8').trim());
  assert(record.answer.includes('4x²−3x=7')&&!record.feedback.includes('第一式'),record.id);
  console.log('R859',seen.size,'individual models,',learnTopics.length,'new topics');
}
if(context.window.capture.r860){
  const {practiceMoreTopics,practiceMoreLabs,geoPlusLabs,numbersLabs,englishMoreLabs,practice860Key}=context.window.capture.r860;
  const seen=new Set(),models=new Set(),prompts=new Set(),titles=new Set();
  for(const [bank,subject,total] of [[geoPlusLabs,'地理',733],[numbersLabs,'数学',459],[englishMoreLabs,'英语',470],[practiceMoreLabs,'综合实践活动',62]]){
    assert.equal(Object.keys(bank).length,total);
    for(const [id,entry] of Object.entries(bank)){
      assert(!seen.has(id)&&entry.title&&entry.model&&typeof entry.run==='function',id);
      assert(!models.has(entry.model),entry.model);models.add(entry.model);
      assert(w.has(id)&&w.focused(id),id);
      assert.equal(m.byKey.get(m.owners.get(id))?.subject,subject,id);
      seen.add(id);
    }
  }
  const d=data.courses.find(x=>x.name==='practice');
  const catalog=JSON.parse(fs.readFileSync(path.join(root,'content/standards/integrated-practice.json'))).themes;
  const used=new Set();
  for(const [id,t] of Object.entries({...d.tasks,...d.more}))if(!id.includes('.r860.')&&!id.includes('.r868.')&&!id.includes('.r876.')&&!id.includes('.r883.')){
    titles.add(t.title);
    for(const q of t.pair)prompts.add(q.prompt);
    for(const [ref] of t.refs)if(ref.startsWith('integrated-practice/themes/'))used.add(ref);
  }
  assert.equal(practiceMoreTopics.length,62);
  for(const [n,grade,index,title,rule,goal,peer,why] of practiceMoreTopics){
    const id=practice860Key(n),to='practice.'+peer,t=d.more[id],row=catalog[index];
    assert(m.examples.has(id)&&t.grade===grade&&t.title===title&&!titles.has(title),id);
    assert(row.grade_range.includes(grade)||row.grade_range[0]<=grade&&grade<=row.grade_range[1],id);
    titles.add(title);
    assert(m.owners.get(id)===t.card&&practiceMoreLabs[id]&&t.origin===row.topic,id);
    assert(t.ref==='integrated-practice/themes/'+index&&!used.has(t.ref),id);
    used.add(t.ref);
    assert.equal(t.book[2],row.reference);
    assert.equal(t.book[1],row.locator);
    assert.equal(t.activities[row.id].length,5);
    assert(t.activities[row.id].every(Boolean)&&t.book[0].endsWith(t.activities[row.id][0]),id);
    assert(d.standards[t.ref][3].filter(x=>x===id).length===1,id);
    assert(m.byKey.get(t.card).details.some(x=>x.topic===id&&x.rule===rule),id);
    for(const [a,b] of [[id,to],[to,id]])assert(m.relations.get(m.owners.get(a)).some(x=>x.start===a&&x.example===b&&x.why&&x.to===m.owners.get(b)),a);
    const qs=m.exercises(m.examples.get(id));
    assert.equal(qs.length,2);
    for(const [i,q] of qs.entries()){
      assert(q.id===id+(i?'.transfer':'.basic')&&q.prompt&&!prompts.has(q.prompt)&&q.feedback&&q.hint,q.id);
      assert.equal(new Set(q.options).size,3);
      assert.equal(q.answer.slice(4),q.options['ABC'.indexOf(q.answer[0])]);
      prompts.add(q.prompt);
    }
  }
  const targets=catalog.flatMap((row,j)=>row.grade_range[0]<=9?['integrated-practice/themes/'+j]:[]);
  assert.equal(targets.length,125);
  assert.equal(used.size,125);
  for(const ref of targets)assert(used.has(ref),ref);
  console.log('R860',seen.size,'individual models,',practiceMoreTopics.length,'new topics,',used.size,'distinct recommended themes');
}
if(context.window.capture.r861){
  const {topics861,topics861Labs,topic861Key,itExtra861Topics,itExtra861Labs,itExtra861Key,physics861Labs,maths861Labs,humanLabs}=context.window.capture.r861;
  const seen=new Set(),models=new Set(),prompts=new Set(),titles=new Set(),pages=new Set(),clauses=new Set();
  for(const [bank,subject,total] of [[physics861Labs,'物理',700],[maths861Labs,'数学',363],[humanLabs,'生物',217],[topics861Labs,'信息科技',43],[itExtra861Labs,'信息科技',71]]){
    assert.equal(Object.keys(bank).length,total);
    for(const [id,entry] of Object.entries(bank)){
      assert(!seen.has(id)&&entry.title&&entry.model&&typeof entry.run==='function',id);
      assert(!models.has(entry.model),entry.model);models.add(entry.model);
      assert(w.has(id)&&w.focused(id),id);
      assert.equal(m.byKey.get(m.owners.get(id))?.subject,subject,id);
      seen.add(id);
    }
  }
  const d=data.courses.find(x=>x.name==='it');
  for(const [id,t] of Object.entries({...d.tasks,...d.more}))if(!/\.r861b?\./.test(id)){
    titles.add(t.title);
    for(const q of t.pair)prompts.add(q.prompt);
  }
  for(const [rows,bank,key] of [[topics861,topics861Labs,topic861Key],[itExtra861Topics,itExtra861Labs,itExtra861Key]]){
    assert.equal(rows.length,Object.keys(bank).length);
    for(const [n,grade,page,clause,card,title,rule,goal,peer,why] of rows){
      const id=key(n),to='it.'+peer,t=d.more[id];
      assert(m.examples.has(id)&&t.grade===grade&&t.title===title&&!titles.has(title),id);
      assert.equal(m.owners.get(id),'信息科技/'+card);
      titles.add(title);
      assert.equal(t.ref,'information-technology/moe-information-technology-2025/'+clause);
      assert.equal(t.refs[0][1],'学段对照');
      const fig=page+(grade===2?2:1);
      assert(t.book[1]==='印刷第'+page+'页（国家平台第'+fig+'图）',id);
      assert(t.book[2].startsWith('https://r2-ndr.ykt.cbern.com.cn/')&&t.book[2].endsWith('/transcode/image/'+fig+'.jpg'),id);
      pages.add(t.book[2]);clauses.add(t.ref);
      assert(d.standards[t.ref][3].filter(x=>x===id).length===1,id);
      assert(m.byKey.get(t.card).details.some(x=>x.topic===id&&x.rule===rule&&x.page>0),id);
      for(const [a,b] of [[id,to],[to,id]])assert(m.relations.get(m.owners.get(a)).some(x=>x.start===a&&x.example===b&&x.why&&x.to===m.owners.get(b)),a);
      const qs=m.exercises(m.examples.get(id));
      assert.equal(qs.length,2);
      for(const [i,q] of qs.entries()){
        assert(q.id===id+(i?'.transfer':'.basic')&&q.prompt&&!prompts.has(q.prompt)&&q.feedback&&q.hint,q.id);
        assert.equal(new Set(q.options).size,3);
        assert.equal(q.answer.slice(4),q.options['ABC'.indexOf(q.answer[0])]);
        prompts.add(q.prompt);
      }
    }
  }
  console.log('R861',seen.size,'individual models,',topics861.length+itExtra861Topics.length,'new topics,',pages.size,'guide pages,',clauses.size,'stage references');
}
if(context.window.capture.r862){
  const {topics862,labs862,topic862Key,chem862Labs,physical862Labs,geometry862Labs,plantsLabs}=context.window.capture.r862;
  const seen=new Set(),models=new Set(),prompts=new Set(),titles=new Set(),pages=new Set(),clauses=new Set();
  for(const [bank,subject,total] of [[physical862Labs,'物理',165],[geometry862Labs,'数学',247],[plantsLabs,'生物',212],[chem862Labs,'化学',271],[labs862,'科学',86]]){
    assert.equal(Object.keys(bank).length,total);
    for(const [id,entry] of Object.entries(bank)){
      assert(!seen.has(id)&&entry.title&&entry.model&&typeof entry.run==='function',id);
      assert(!models.has(entry.model),entry.model);models.add(entry.model);
      assert(w.has(id)&&w.focused(id),id);
      assert.equal(m.byKey.get(m.owners.get(id))?.subject,subject,id);
      seen.add(id);
    }
  }
  const d=context.window.studyData.find(x=>x.name==='science');
  for(const [id,t] of Object.entries({...d.tasks,...d.more}))if(!/\.r862\./.test(id)){
    titles.add(t.title);
    for(const q of t.pair)prompts.add(q.prompt);
  }
  for(const [rows,bank,key] of [[topics862,labs862,topic862Key]]){
    assert.equal(rows.length,Object.keys(bank).length);
    for(const [n,grade,volume,page,clause,card,title,rule,goal,peer,why] of rows){
      const id=key(n),to='science.'+peer,t=d.more[id];
      assert(m.examples.has(id)&&t.grade===grade&&t.title===title&&!titles.has(title),id);
      assert.equal(m.owners.get(id),'科学/'+card);
      titles.add(title);
      assert.equal(t.ref,'science/moe-science-2025/'+clause);
      assert.equal(t.refs[0][1],'学段对照');
      const fig=page+({'7a':7,'7b':7,'8a':6,'8b':7,'9a':6})[volume];
      assert(t.book[1]==='印刷第'+page+'页（PDF 第'+fig+'页）',id);
      assert(t.book[2].startsWith('https://jks-ai.bdfz.net/pdf/')&&t.book[2].endsWith('#page='+fig),id);
      pages.add(t.book[2]);clauses.add(t.ref);
      assert(d.standards[t.ref][3].filter(x=>x===id).length===1,id);
      assert(m.byKey.get(t.card).details.some(x=>x.topic===id&&x.rule===rule&&x.page>0),id);
      for(const [a,b] of [[id,to],[to,id]])assert(m.relations.get(m.owners.get(a)).some(x=>x.start===a&&x.example===b&&x.why&&x.to===m.owners.get(b)),a);
      const qs=m.exercises(m.examples.get(id));
      assert.equal(qs.length,2);
      for(const [i,q] of qs.entries()){
        assert(q.id===id+(i?'.transfer':'.basic')&&q.prompt&&!prompts.has(q.prompt)&&q.feedback&&q.hint,q.id);
        assert.equal(new Set(q.options).size,3);
        assert.equal(q.answer.slice(4),q.options['ABC'.indexOf(q.answer[0])]);
        prompts.add(q.prompt);
      }
    }
  }
  console.log('R862',seen.size,'individual models,',topics862.length,'new topics,',pages.size,'textbook pages,',clauses.size,'stage references');
}
if(context.window.capture.r863){
  const {topics863,labs863,topic863Key,discovery863Labs,chemistry863Labs,maths863Labs,reading863Labs}=context.window.capture.r863;
  const seen=new Set(),models=new Set(),prompts=new Set(),titles=new Set(),pages=new Set(),clauses=new Set();
  for(const [bank,subject,total] of [[chemistry863Labs,'化学',312],[maths863Labs,'数学',437],[reading863Labs,'英语',519],[discovery863Labs,'科学',621],[labs863,'科学',81]]){
    assert.equal(Object.keys(bank).length,total);
    for(const [id,entry] of Object.entries(bank)){
      assert(!seen.has(id)&&entry.title&&entry.model&&typeof entry.run==='function',id);
      assert(!models.has(entry.model),entry.model);models.add(entry.model);
      assert(w.has(id)&&w.focused(id),id);
      assert.equal(m.byKey.get(m.owners.get(id))?.subject,subject,id);
      seen.add(id);
    }
  }
  const d=context.window.studyData.find(x=>x.name==='science');
  for(const [id,t] of Object.entries({...d.tasks,...d.more}))if(!/\.r863\./.test(id)){
    titles.add(t.title);
    for(const q of t.pair)prompts.add(q.prompt);
  }
  for(const [rows,bank,key] of [[topics863,labs863,topic863Key]]){
    assert.equal(rows.length,Object.keys(bank).length);
    for(const [n,grade,volume,page,clause,card,title,rule,goal,peer,why] of rows){
      const id=key(n),to='science.'+peer,t=d.more[id];
      assert(m.examples.has(id)&&t.grade===grade&&t.title===title&&!titles.has(title),id);
      assert.equal(m.owners.get(id),'科学/'+card);
      titles.add(title);
      assert.equal(t.ref,'science/moe-science-2025/'+clause);
      assert.equal(t.refs[0][1],'学段对照');
      const fig=page+({'7a':7,'7b':7,'8a':6,'8b':7,'9a':6})[volume];
      assert(t.book[1]==='印刷第'+page+'页（PDF 第'+fig+'页）',id);
      assert(t.book[2].startsWith('https://jks-ai.bdfz.net/pdf/')&&t.book[2].endsWith('#page='+fig),id);
      pages.add(t.book[2]);clauses.add(t.ref);
      assert(d.standards[t.ref][3].filter(x=>x===id).length===1,id);
      assert(m.byKey.get(t.card).details.some(x=>x.topic===id&&x.rule===rule&&x.page>0),id);
      for(const [a,b] of [[id,to],[to,id]])assert(m.relations.get(m.owners.get(a)).some(x=>x.start===a&&x.example===b&&x.why&&x.to===m.owners.get(b)),a);
      const qs=m.exercises(m.examples.get(id));
      assert.equal(qs.length,2);
      for(const [i,q] of qs.entries()){
        assert(q.id===id+(i?'.transfer':'.basic')&&q.prompt&&!prompts.has(q.prompt)&&q.feedback&&q.hint,q.id);
        assert.equal(new Set(q.options).size,3);
        assert.equal(q.answer.slice(4),q.options['ABC'.indexOf(q.answer[0])]);
        prompts.add(q.prompt);
      }
    }
  }
  console.log('R863',seen.size,'individual models,',topics863.length,'new topics,',pages.size,'textbook pages,',clauses.size,'stage references');
}
if(context.window.capture.r864){
  const {topics864,labs864,topic864Key,biology864Labs,maths864Labs,reading864Labs}=context.window.capture.r864;
  const seen=new Set(),models=new Set(),prompts=new Set(),titles=new Set(),pages=new Set(),clauses=new Set();
  for(const [bank,subject,total] of [[biology864Labs,'生物',642],[maths864Labs,'数学',273],[reading864Labs,'英语',450],[labs864,'科学',84]]){
    assert.equal(Object.keys(bank).length,total);
    for(const [id,entry] of Object.entries(bank)){
      assert(!seen.has(id)&&entry.title&&entry.model&&typeof entry.run==='function',id);
      assert(!models.has(entry.model),entry.model);models.add(entry.model);
      assert(w.has(id)&&w.focused(id),id);
      assert.equal(m.byKey.get(m.owners.get(id))?.subject,subject,id);
      seen.add(id);
    }
  }
  const d=context.window.studyData.find(x=>x.name==='science');
  for(const [id,t] of Object.entries({...d.tasks,...d.more}))if(!/\.r864\./.test(id)){
    titles.add(t.title);
    for(const q of t.pair)prompts.add(q.prompt);
  }
  for(const [rows,bank,key] of [[topics864,labs864,topic864Key]]){
    assert.equal(rows.length,Object.keys(bank).length);
    for(const [n,grade,volume,page,clause,card,title,rule,goal,peer,why] of rows){
      const id=key(n),to='science.'+peer,t=d.more[id];
      assert(m.examples.has(id)&&t.grade===grade&&t.title===title&&!titles.has(title),id);
      assert.equal(m.owners.get(id),'科学/'+card);
      titles.add(title);
      assert.equal(t.ref,'science/moe-science-2025/'+clause);
      assert.equal(t.refs[0][1],'学段对照');
      assert.equal(grade,Number(volume[0]),id);
      assert(d.standards[t.ref][0].startsWith('第'+'一二三'[Math.floor((grade-1)/2)]+'学段'),id);
      const fig=page+({'1a':5,'1b':5,'2a':5,'2b':5,'3a':5,'3b':5,'4a':5,'4b':3,'5a':5,'5b':3,'6a':5,'6b':3})[volume];
      assert(t.book[1]==='印刷第'+page+'页（PDF 第'+fig+'页）',id);
      assert(t.book[2].startsWith('https://jks-ai.bdfz.net/pdf/')&&t.book[2].endsWith('#page='+fig),id);
      pages.add(t.book[2]);clauses.add(t.ref);
      assert(d.standards[t.ref][3].filter(x=>x===id).length===1,id);
      assert(m.byKey.get(t.card).details.some(x=>x.topic===id&&x.rule===rule&&x.page>0),id);
      for(const [a,b] of [[id,to],[to,id]])assert(m.relations.get(m.owners.get(a)).some(x=>x.start===a&&x.example===b&&x.why&&x.to===m.owners.get(b)),a);
      const qs=m.exercises(m.examples.get(id));
      assert.equal(qs.length,2);
      for(const [i,q] of qs.entries()){
        assert(q.id===id+(i?'.transfer':'.basic')&&q.prompt&&!prompts.has(q.prompt)&&q.feedback&&q.hint,q.id);
        assert.equal(new Set(q.options).size,3);
        assert.equal(q.answer.slice(4),q.options['ABC'.indexOf(q.answer[0])]);
        prompts.add(q.prompt);
      }
    }
  }
  console.log('R864',seen.size,'individual models,',topics864.length,'new topics,',pages.size,'textbook pages,',clauses.size,'stage references');
}
if(context.window.capture.r865){
  const {topics865,labs865,topic865Key,history865Labs,maths865Labs,reading865Labs}=context.window.capture.r865;
  const seen=new Set(),models=new Set(),prompts=new Set(),titles=new Set(),pages=new Set(),clauses=new Set();
  for(const [bank,subject,total] of [[history865Labs,'历史',589],[maths865Labs,'数学',308],[reading865Labs,'英语',502],[labs865,'艺术',80]]){
    assert.equal(Object.keys(bank).length,total);
    for(const [id,entry] of Object.entries(bank)){
      assert(!seen.has(id)&&entry.title&&entry.model&&typeof entry.run==='function',id);
      assert(!models.has(entry.model),entry.model);models.add(entry.model);
      assert(w.has(id)&&w.focused(id),id);
      assert.equal(m.byKey.get(m.owners.get(id))?.subject,subject,id);
      seen.add(id);
    }
  }
  const d=data.courses.find(x=>x.name==='arts');
  for(const [id,t] of Object.entries({...d.tasks,...d.more}))if(!/\.r865\./.test(id)){
    titles.add(t.title);
    for(const q of t.pair)prompts.add(q.prompt);
  }
  for(const [rows,bank,key] of [[topics865,labs865,topic865Key]]){
    assert.equal(rows.length,Object.keys(bank).length);
    for(const [n,grade,volume,page,clause,card,title,rule,goal,peer,why] of rows){
      const id=key(n),to='arts.'+peer,t=d.more[id];
      assert(m.examples.has(id)&&t.grade===grade&&t.title===title&&!titles.has(title),id);
      assert.equal(m.owners.get(id),'艺术/'+card);
      titles.add(title);
      assert.equal(t.ref,'arts/moe-arts-2025/'+clause);
      assert.equal(t.refs[0][1],'学段对照');
      assert.equal(grade,Number(volume[0]),id);
      assert(d.standards[t.ref][0].startsWith('第'+'一二三四'[grade<3?0:grade<6?1:grade<8?2:3]+'学段'),id);
      const fig=page+(['4b','5b','6b','9b'].includes(volume)?5:7);
      assert(t.book[1]==='印刷第'+page+'页（国家平台第'+fig+'图）',id);
      assert(t.book[2].startsWith('https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/')&&t.book[2].endsWith('/transcode/image/'+fig+'.jpg'),id);
      pages.add(t.book[2]);clauses.add(t.ref);
      assert(d.standards[t.ref][3].filter(x=>x===id).length===1,id);
      assert(m.byKey.get(t.card).details.some(x=>x.topic===id&&x.rule===rule&&x.page>0),id);
      for(const [a,b] of [[id,to],[to,id]])assert(m.relations.get(m.owners.get(a)).some(x=>x.start===a&&x.example===b&&x.why&&x.to===m.owners.get(b)),a);
      const qs=m.exercises(m.examples.get(id));
      assert.equal(qs.length,2);
      for(const [i,q] of qs.entries()){
        assert(q.id===id+(i?'.transfer':'.basic')&&q.prompt&&!prompts.has(q.prompt)&&q.feedback&&q.hint,q.id);
        assert.equal(new Set(q.options).size,3);
        assert.equal(q.answer.slice(4),q.options['ABC'.indexOf(q.answer[0])]);
        prompts.add(q.prompt);
      }
    }
  }
  console.log('R865',seen.size,'individual models,',topics865.length,'new topics,',pages.size,'textbook pages,',clauses.size,'stage references');
}
if(context.window.capture.r866){
  const {topics866,labs866,topic866Key,civics866Labs,maths866Labs,reading866Labs}=context.window.capture.r866;
  const seen=new Set(),models=new Set(),prompts=new Set(),titles=new Set(),pages=new Set(),clauses=new Set();
  for(const [bank,subject,total] of [[civics866Labs,'道德与法治',1210],[maths866Labs,'数学',353],[reading866Labs,'英语',572],[labs866,'体育与健康',77]]){
    assert.equal(Object.keys(bank).length,total);
    for(const [id,entry] of Object.entries(bank)){
      assert(!seen.has(id)&&entry.title&&entry.model&&typeof entry.run==='function',id);
      assert(!models.has(entry.model),entry.model);models.add(entry.model);
      assert(w.has(id)&&w.focused(id),id);
      assert.equal(m.byKey.get(m.owners.get(id))?.subject,subject,id);
      seen.add(id);
    }
  }
  const d=data.courses.find(x=>x.name==='pe');
  for(const [id,t] of Object.entries({...d.tasks,...d.more}))if(!/\.r866\./.test(id)){
    titles.add(t.title);
    for(const q of t.pair)prompts.add(q.prompt);
  }
  for(const [rows,bank,key] of [[topics866,labs866,topic866Key]]){
    assert.equal(rows.length,Object.keys(bank).length);
    for(const [n,grade,volume,page,clause,card,title,rule,goal,peer,why] of rows){
      const id=key(n),to='pe.'+peer,t=d.more[id];
      assert(m.examples.has(id)&&t.grade===grade&&t.title===title&&!titles.has(title),id);
      assert.equal(m.owners.get(id),'体育与健康/'+card);
      titles.add(title);
      assert.equal(t.ref,'physical-education/moe-pe-health-2025/'+clause);
      assert.equal(t.refs[0][1],'水平对照');
      const level='水平'+'一二三四'[grade<=2?0:grade<=4?1:grade<=6?2:3];
      const manual=volume.startsWith('j');
      assert(d.standards[t.ref][0].startsWith(level+' · '),id);
      if(manual)assert(t.book[0].includes('教师用书')&&t.note.includes('教师用书按项目编排'),id);
      else assert.equal(grade,Number(volume[0]),id);
      assert.equal(t.bookGrade,manual?null:grade,id);
      assert.equal(t.scheduledGrade,grade,id);
      assert.equal(t.level,level,id);
      const fig=page+({'1a':3,'5a':7,'5b':5,'7a':5,'8a':5,jm:9,jf:7,jb:9,jv:9,jd:7,jp:7,jt:9})[volume];
      assert(t.book[1]==='印刷第'+page+'页（国家平台第'+fig+'图）',id);
      assert(t.book[2].startsWith('https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/')&&t.book[2].endsWith('/transcode/image/'+fig+'.jpg'),id);
      pages.add(t.book[2]);clauses.add(t.ref);
      if(n===8||n===12){
        assert.equal(t.bookExtra[0],t.book[0]);
        assert.equal(t.bookExtra[1],'印刷第'+(page+1)+'页（国家平台第'+(fig+1)+'图）');
        assert.equal(t.bookExtra[2],t.book[2].slice(0,-(String(fig).length+4))+(fig+1)+'.jpg');
        pages.add(t.bookExtra[2]);
      }
      assert(d.standards[t.ref][3].filter(x=>x===id).length===1,id);
      assert(m.byKey.get(t.card).details.some(x=>x.topic===id&&x.rule===rule&&x.page>0),id);
      for(const [a,b] of [[id,to],[to,id]])assert(m.relations.get(m.owners.get(a)).some(x=>x.start===a&&x.example===b&&x.why&&x.to===m.owners.get(b)),a);
      const qs=m.exercises(m.examples.get(id));
      assert.equal(qs.length,2);
      for(const [i,q] of qs.entries()){
        assert(q.id===id+(i?'.transfer':'.basic')&&q.prompt&&!prompts.has(q.prompt)&&q.feedback&&q.hint,q.id);
        assert.equal(new Set(q.options).size,3);
        assert.equal(q.answer.slice(4),q.options['ABC'.indexOf(q.answer[0])]);
        prompts.add(q.prompt);
      }
    }
  }
  console.log('R866',seen.size,'individual models,',topics866.length,'new topics,',pages.size,'textbook pages,',clauses.size,'stage references');
}
if(context.window.capture.r867){
  const {topics867,labs867,topic867Key,human867Labs,maths867Labs,reading867Labs}=context.window.capture.r867;
  const seen=new Set(),models=new Set(),prompts=new Set(),titles=new Set(),pages=new Set(),clauses=new Set();
  for(const [bank,subject,total] of [[human867Labs,null,443],[maths867Labs,'数学',247],[reading867Labs,'英语',468],[labs867,'劳动',79]]){
    assert.equal(Object.keys(bank).length,total);
    for(const [id,entry] of Object.entries(bank)){
      assert(!seen.has(id)&&entry.title&&entry.model&&typeof entry.run==='function',id);
      assert(!models.has(entry.model),entry.model);models.add(entry.model);
      assert(w.has(id)&&w.focused(id),id);
      const expected=subject||({geography:'地理',civics:'道德与法治',history:'历史'})[id.split('.')[0]];
      assert(expected&&m.byKey.get(m.owners.get(id))?.subject===expected,id);
      if(!subject){
        const course=context.window.humanities.find(d=>d.name===id.split('.')[0]);
        assert((course.more[id]||course.tasks[id])&&!source.has(id)&&!id.includes('@'),id);
      }
      seen.add(id);
    }
  }
  const d=data.courses.find(x=>x.name==='labor');
  for(const [id,t] of Object.entries({...d.tasks,...d.more}))if(!/\.r867\./.test(id)){
    titles.add(t.title);
    for(const q of t.pair)prompts.add(q.prompt);
  }
  for(const [rows,bank,key] of [[topics867,labs867,topic867Key]]){
    assert.equal(rows.length,Object.keys(bank).length);
    for(const [n,grade,volume,page,clause,card,title,rule,goal,peer,why] of rows){
      const id=key(n),to='labor.'+peer,t=d.more[id];
      assert(m.examples.has(id)&&t.grade===grade&&t.title===title&&!titles.has(title),id);
      assert.equal(m.owners.get(id),'劳动/'+card);
      titles.add(title);
      assert.equal(volume,'ld');
      assert.equal(t.ref,'labor/moe-labor-2025/'+clause);
      assert.equal(t.refs[0][1],'学段对照');
      const level='第'+'一二三四'[grade<=2?0:grade<=4?1:grade<=6?2:3]+'学段';
      assert(d.standards[t.ref][0].startsWith(level+' · '),id);
      assert(t.book[0].includes('劳动课程标准')&&t.book[0].includes('2022年版')&&t.note.includes('2025'),id);
      assert.equal(t.bookGrade,null,id);
      assert.equal(t.scheduledGrade,grade,id);
      assert.equal(t.level,level,id);
      assert.equal(t.book[1],'劳动情境 · 印刷第'+page+'页（PDF 第'+(page+8)+'页）',id);
      assert.equal(t.book[2],'https://www.moe.gov.cn/srcsite/A26/s8001/202204/W020220420582367012450.pdf#page='+(page+8),id);
      pages.add(t.book[2]);clauses.add(t.ref);
      assert(d.standards[t.ref][3].filter(x=>x===id).length===1,id);
      assert(m.byKey.get(t.card).details.some(x=>x.topic===id&&x.rule===rule&&x.page>0),id);
      for(const [a,b] of [[id,to],[to,id]])assert(m.relations.get(m.owners.get(a)).some(x=>x.start===a&&x.example===b&&x.why&&x.to===m.owners.get(b)),a);
      const qs=m.exercises(m.examples.get(id));
      assert.equal(qs.length,2);
      for(const [i,q] of qs.entries()){
        assert(q.id===id+(i?'.transfer':'.basic')&&q.prompt&&!prompts.has(q.prompt)&&q.feedback&&q.hint,q.id);
        assert.equal(new Set(q.options).size,3);
        assert.equal(q.answer.slice(4),q.options['ABC'.indexOf(q.answer[0])]);
        prompts.add(q.prompt);
      }
    }
  }
  console.log('R867',seen.size,'individual models,',topics867.length,'new topics,',pages.size,'source pages,',clauses.size,'stage references');
}
if(context.window.capture.r868){
  const {topics868,labs868,topic868Key,other868Labs,maths868Labs,reading868Labs}=context.window.capture.r868;
  const seen=new Set(),models=new Set(),prompts=new Set(),titles=new Set(),pages=new Set(),clauses=new Set();
  for(const [bank,subject,total] of [[other868Labs,null,305],[maths868Labs,'数学',214],[reading868Labs,'英语',412],[labs868,'综合实践活动',100]]){
    assert.equal(Object.keys(bank).length,total);
    for(const [id,entry] of Object.entries(bank)){
      assert(!seen.has(id)&&entry.title&&entry.model&&typeof entry.run==='function',id);
      assert(!models.has(entry.model),entry.model);models.add(entry.model);
      assert(w.has(id)&&w.focused(id),id);
      const expected=subject||({science:'科学',physics:'物理',chemistry:'化学',biology:'生物',math:'数学',english:'英语'})[id.split('.')[0]];
      assert(expected&&m.byKey.get(m.owners.get(id))?.subject===expected,id);
      if(!subject){
        const course=context.window.studyData.find(d=>d.name===id.split('.')[0]);
        assert((course.more[id]||course.tasks[id])&&!source.has(id)&&!id.includes('@'),id);
      }
      seen.add(id);
    }
  }
  const d=data.courses.find(x=>x.name==='practice');
  const catalog=JSON.parse(fs.readFileSync(path.join(root,'content/standards/integrated-practice.json'))).themes;
  for(const [id,t] of Object.entries({...d.tasks,...d.more}))if(!/\.r868\./.test(id)){
    titles.add(t.title);
    for(const q of t.pair)prompts.add(q.prompt);
  }
  for(const [rows,bank,key] of [[topics868,labs868,topic868Key]]){
    assert.equal(rows.length,Object.keys(bank).length);
    for(const [n,grade,index,title,rule,goal,peer,why,artifact,observation] of rows){
      const id=key(n),to='practice.'+peer,t=d.more[id],row=catalog[index];
      assert(m.examples.has(id)&&t.grade===grade&&t.title===title&&!titles.has(title),id);
      titles.add(title);
      assert(row.grade_range[0]<=grade&&grade<=row.grade_range[1],id);
      assert(m.owners.get(id)===t.card&&bank[id]&&t.origin===row.topic,id);
      assert.equal(t.ref,'integrated-practice/themes/'+index);
      assert.equal(t.refs[0][1],'仅主题');
      assert.equal(t.bookGrade,null,id);
      assert.equal(t.scheduledGrade,grade,id);
      assert.equal(t.book[2],row.reference);
      assert.equal(t.book[1],row.locator);
      assert(t.activities[row.id].length===5&&t.activities[row.id].every(Boolean)&&t.book[0].endsWith(t.activities[row.id][0]),id);
      assert.deepEqual(Array.from(t.activities[row.id]).slice(1),[row.reference,goal,artifact,observation]);
      assert(d.standards[t.ref][3].some(x=>!x.includes('.r868.')),id);
      pages.add(t.book[2]);clauses.add(t.ref);
      assert(d.standards[t.ref][3].filter(x=>x===id).length===1,id);
      assert(m.byKey.get(t.card).details.some(x=>x.topic===id&&x.rule===rule),id);
      for(const [a,b] of [[id,to],[to,id]])assert(m.relations.get(m.owners.get(a)).some(x=>x.start===a&&x.example===b&&x.why&&x.to===m.owners.get(b)),a);
      const qs=m.exercises(m.examples.get(id));
      assert.equal(qs.length,2);
      for(const [i,q] of qs.entries()){
        assert(q.id===id+(i?'.transfer':'.basic')&&q.prompt&&!prompts.has(q.prompt)&&q.feedback&&q.hint,q.id);
        assert.equal(new Set(q.options).size,3);
        assert.equal(q.answer.slice(4),q.options['ABC'.indexOf(q.answer[0])]);
        prompts.add(q.prompt);
      }
    }
  }
  console.log('R868',seen.size,'individual models,',topics868.length,'new topics,',pages.size,'source documents,',clauses.size,'recommended themes');
}
if(context.window.capture.r869){
  const {topics869,labs869,topic869Key,atlas869Labs,maths869Labs,reading869Labs}=context.window.capture.r869;
  const seen=new Set(),models=new Set(),prompts=new Set(),titles=new Set(),pages=new Set(),clauses=new Set();
  for(const [bank,subject,total] of [[atlas869Labs,null,309],[maths869Labs,'数学',239],[reading869Labs,'英语',374],[labs869,'信息科技',77]]){
    assert.equal(Object.keys(bank).length,total);
    for(const [id,entry] of Object.entries(bank)){
      assert(!seen.has(id)&&entry.title&&entry.model&&typeof entry.run==='function',id);
      assert(!models.has(entry.model),entry.model);models.add(entry.model);
      assert(w.has(id)&&w.focused(id),id);
      const expected=subject||'地理';
      assert.equal(m.byKey.get(m.owners.get(id))?.subject,expected,id);
      if(!subject)assert.equal(context.window.capture.recent.atlasPlusLabs[id]?.model,'atlas-plus',id);
      seen.add(id);
    }
  }
  const d=data.courses.find(x=>x.name==='it');
  for(const [id,t] of Object.entries({...d.tasks,...d.more}))if(!/\.r869\./.test(id)){
    titles.add(t.title);
    for(const q of t.pair)prompts.add(q.prompt);
  }
  for(const [rows,bank,key] of [[topics869,labs869,topic869Key]]){
    assert.equal(rows.length,Object.keys(bank).length);
    for(const [n,grade,page,clause,card,title,rule,goal,peer,why] of rows){
      const id=key(n),to='it.'+peer,t=d.more[id];
      assert(m.examples.has(id)&&t.grade===grade&&t.title===title&&!titles.has(title),id);
      assert.equal(m.owners.get(id),'信息科技/'+card);
      titles.add(title);
      assert.equal(t.ref,'information-technology/moe-information-technology-2025/'+clause);
      assert.equal(t.refs[0][1],'学段对照');
      const fig=page+(grade===2?2:1);
      assert(t.book[1]==='印刷第'+page+'页（国家平台第'+fig+'图）',id);
      assert(t.book[2].startsWith('https://r2-ndr.ykt.cbern.com.cn/')&&t.book[2].endsWith('/transcode/image/'+fig+'.jpg'),id);
      pages.add(t.book[2]);clauses.add(t.ref);
      assert(d.standards[t.ref][3].filter(x=>x===id).length===1,id);
      assert(m.byKey.get(t.card).details.some(x=>x.topic===id&&x.rule===rule&&x.page>0),id);
      for(const [a,b] of [[id,to],[to,id]])assert(m.relations.get(m.owners.get(a)).some(x=>x.start===a&&x.example===b&&x.why&&x.to===m.owners.get(b)),a);
      const qs=m.exercises(m.examples.get(id));
      assert.equal(qs.length,2);
      for(const [i,q] of qs.entries()){
        assert(q.id===id+(i?'.transfer':'.basic')&&q.prompt&&!prompts.has(q.prompt)&&q.feedback&&q.hint,q.id);
        assert.equal(new Set(q.options).size,3);
        assert.equal(q.answer.slice(4),q.options['ABC'.indexOf(q.answer[0])]);
        prompts.add(q.prompt);
      }
    }
  }
  console.log('R869',seen.size,'individual models,',topics869.length,'new topics,',pages.size,'guide pages,',clauses.size,'stage references');
}
if(context.window.capture.r870){
  const {topics870,labs870,topic870Key,history870Labs,maths870Labs,reading870Labs}=context.window.capture.r870;
  const seen=new Set(),models=new Set(),prompts=new Set(),titles=new Set(),pages=new Set(),clauses=new Set();
  for(const [bank,subject,total] of [[history870Labs,null,347],[maths870Labs,'数学',296],[reading870Labs,'英语',324],[labs870,'信息科技',104]]){
    assert.equal(Object.keys(bank).length,total);
    for(const [id,entry] of Object.entries(bank)){
      assert(!seen.has(id)&&entry.title&&entry.model&&typeof entry.run==='function',id);
      assert(!models.has(entry.model),entry.model);models.add(entry.model);
      assert(w.has(id)&&w.focused(id),id);
      const expected=subject||'历史';
      assert.equal(m.byKey.get(m.owners.get(id))?.subject,expected,id);
      if(!subject)assert.equal(context.window.capture.r870.historyLabs[id]?.model,'history-timeline',id);
      seen.add(id);
    }
  }
  const d=data.courses.find(x=>x.name==='it');
  for(const [id,t] of Object.entries({...d.tasks,...d.more}))if(!/\.r870\./.test(id)){
    titles.add(t.title);
    for(const q of t.pair)prompts.add(q.prompt);
  }
  for(const [rows,bank,key] of [[topics870,labs870,topic870Key]]){
    assert.equal(rows.length,Object.keys(bank).length);
    for(const [n,grade,page,clause,card,title,rule,goal,peer,why] of rows){
      const id=key(n),to='it.'+peer,t=d.more[id];
      assert(m.examples.has(id)&&t.grade===grade&&t.title===title&&!titles.has(title),id);
      assert.equal(m.owners.get(id),'信息科技/'+card);
      titles.add(title);
      assert.equal(t.ref,'information-technology/moe-information-technology-2025/'+clause);
      assert.equal(t.refs[0][1],'学段对照');
      const fig=page+(grade===2?2:1);
      assert(t.book[1]==='印刷第'+page+'页（国家平台第'+fig+'图）',id);
      assert(t.book[2].startsWith('https://r2-ndr.ykt.cbern.com.cn/')&&t.book[2].endsWith('/transcode/image/'+fig+'.jpg'),id);
      pages.add(t.book[2]);clauses.add(t.ref);
      assert(d.standards[t.ref][3].filter(x=>x===id).length===1,id);
      assert(m.byKey.get(t.card).details.some(x=>x.topic===id&&x.rule===rule&&x.page>0),id);
      for(const [a,b] of [[id,to],[to,id]])assert(m.relations.get(m.owners.get(a)).some(x=>x.start===a&&x.example===b&&x.why&&x.to===m.owners.get(b)),a);
      const qs=m.exercises(m.examples.get(id));
      assert.equal(qs.length,2);
      for(const [i,q] of qs.entries()){
        assert(q.id===id+(i?'.transfer':'.basic')&&q.prompt&&!prompts.has(q.prompt)&&q.feedback&&q.hint,q.id);
        assert.equal(new Set(q.options).size,3);
        assert.equal(q.answer.slice(4),q.options['ABC'.indexOf(q.answer[0])]);
        prompts.add(q.prompt);
      }
    }
  }
  console.log('R870',seen.size,'individual models,',topics870.length,'new topics,',pages.size,'guide pages,',clauses.size,'stage references');
}
if(context.window.capture.r871){
  const {topics871,labs871,topic871Key,lab871Labs,maths871Labs,reading871Labs}=context.window.capture.r871;
  const seen=new Set(),models=new Set(),prompts=new Set(),titles=new Set(),pages=new Set(),clauses=new Set();
  for(const [bank,subject,total] of [[lab871Labs,null,89],[maths871Labs,'数学',385],[reading871Labs,'英语',318],[labs871,'艺术',112]]){
    assert.equal(Object.keys(bank).length,total);
    for(const [id,entry] of Object.entries(bank)){
      assert(!seen.has(id)&&entry.title&&entry.model&&typeof entry.run==='function',id);
      assert(!models.has(entry.model),entry.model);models.add(entry.model);
      assert(w.has(id)&&w.focused(id),id);
      const got=m.byKey.get(m.owners.get(id))?.subject;
      if(subject)assert.equal(got,subject,id);
      else assert(['物理','化学','生物','生物学','科学'].includes(got),id);
      seen.add(id);
    }
  }
  const d=data.courses.find(x=>x.name==='arts');
  for(const [id,t] of Object.entries({...d.tasks,...d.more}))if(!/\.r871\./.test(id)){
    titles.add(t.title);
    for(const q of t.pair)prompts.add(q.prompt);
  }
  for(const [rows,bank,key] of [[topics871,labs871,topic871Key]]){
    assert.equal(rows.length,Object.keys(bank).length);
    for(const [n,grade,volume,page,clause,card,title,rule,goal,peer,why] of rows){
      const id=key(n),to='arts.'+peer,t=d.more[id];
      assert(m.examples.has(id)&&t.grade===grade&&t.title===title&&!titles.has(title),id);
      assert.equal(m.owners.get(id),'艺术/'+card);
      titles.add(title);
      assert.equal(t.ref,'arts/moe-arts-2025/'+clause);
      assert.equal(t.refs[0][1],'学段对照');
      assert.equal(grade,Number(volume[0]),id);
      assert(d.standards[t.ref][0].startsWith('第'+'一二三四'[grade<3?0:grade<6?1:grade<8?2:3]+'学段'),id);
      const fig=page+(['4b','5b','6b','9b'].includes(volume)?5:7);
      assert(t.book[1]==='印刷第'+page+'页（国家平台第'+fig+'图）',id);
      assert(t.book[2].startsWith('https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/')&&t.book[2].endsWith('/transcode/image/'+fig+'.jpg'),id);
      pages.add(t.book[2]);clauses.add(t.ref);
      assert(d.standards[t.ref][3].filter(x=>x===id).length===1,id);
      assert(m.byKey.get(t.card).details.some(x=>x.topic===id&&x.rule===rule&&x.page>0),id);
      for(const [a,b] of [[id,to],[to,id]])assert(m.relations.get(m.owners.get(a)).some(x=>x.start===a&&x.example===b&&x.why&&x.to===m.owners.get(b)),a);
      const qs=m.exercises(m.examples.get(id));
      assert.equal(qs.length,2);
      for(const [i,q] of qs.entries()){
        assert(q.id===id+(i?'.transfer':'.basic')&&q.prompt&&!prompts.has(q.prompt)&&q.feedback&&q.hint,q.id);
        assert.equal(new Set(q.options).size,3);
        assert.equal(q.answer.slice(4),q.options['ABC'.indexOf(q.answer[0])]);
        prompts.add(q.prompt);
      }
    }
  }
  console.log('R871',seen.size,'individual models,',topics871.length,'new topics,',pages.size,'textbook pages,',clauses.size,'stage references');
}
if(context.window.capture.r872){
  const {topics872,labs872,topic872Key,civics872Labs,atlas872Labs,reading872Labs}=context.window.capture.r872;
  const seen=new Set(),models=new Set(),prompts=new Set(),titles=new Set(),pages=new Set(),clauses=new Set();
  for(const [bank,subject,total] of [[civics872Labs,'道德与法治',171],[atlas872Labs,'地理',84],[reading872Labs,'英语',310],[labs872,'体育与健康',80]]){
    assert.equal(Object.keys(bank).length,total);
    for(const [id,entry] of Object.entries(bank)){
      assert(!seen.has(id)&&entry.title&&entry.model&&typeof entry.run==='function',id);
      assert(!models.has(entry.model),entry.model);models.add(entry.model);
      assert(w.has(id)&&w.focused(id),id);
      assert.equal(m.byKey.get(m.owners.get(id))?.subject,subject,id);
      seen.add(id);
    }
  }
  const d=data.courses.find(x=>x.name==='pe');
  for(const [id,t] of Object.entries({...d.tasks,...d.more}))if(!/\.r872\./.test(id)){
    titles.add(t.title);
    for(const q of t.pair)prompts.add(q.prompt);
  }
  for(const [rows,bank,key] of [[topics872,labs872,topic872Key]]){
    assert.equal(rows.length,Object.keys(bank).length);
    for(const [n,grade,volume,page,clause,card,title,rule,goal,peer,why] of rows){
      const id=key(n),to='pe.'+peer,t=d.more[id];
      assert(m.examples.has(id)&&t.grade===grade&&t.title===title&&!titles.has(title),id);
      assert.equal(m.owners.get(id),'体育与健康/'+card);
      titles.add(title);
      assert.equal(t.ref,'physical-education/moe-pe-health-2025/'+clause);
      assert.equal(t.refs[0][1],'水平对照');
      const level='水平'+'一二三四'[grade<=2?0:grade<=4?1:grade<=6?2:3];
      const manual=volume.startsWith('j');
      assert(d.standards[t.ref][0].startsWith(level+' · '),id);
      if(manual)assert(t.book[0].includes('教师用书')&&(t.note.includes('教师用书按项目编排')||(volume==='jm'&&[1,2].includes(grade)&&t.note.includes('年级参照教师用书'+'一二'[grade-1]+'年级教学设计示例，来源按基本运动技能项目编排。'))),id);
      else assert.equal(grade,Number(volume[0]),id);
      assert.equal(t.bookGrade,manual?null:grade,id);
      assert.equal(t.scheduledGrade,grade,id);
      assert.equal(t.level,level,id);
      const fig=page+({'1a':3,'5a':7,'5b':5,'7a':5,'8a':5,jm:9,jf:7,jb:9,jv:9,jd:7,jp:7,jt:9})[volume];
      assert(t.book[1]==='印刷第'+page+'页（国家平台第'+fig+'图）',id);
      assert(t.book[2].startsWith('https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/')&&t.book[2].endsWith('/transcode/image/'+fig+'.jpg'),id);
      pages.add(t.book[2]);clauses.add(t.ref);
      if(t.bookExtra){
        assert.equal(t.bookExtra[0],t.book[0]);
        assert.equal(t.bookExtra[1],'印刷第'+(page+1)+'页（国家平台第'+(fig+1)+'图）');
        assert.equal(t.bookExtra[2],t.book[2].slice(0,-(String(fig).length+4))+(fig+1)+'.jpg');
        pages.add(t.bookExtra[2]);
      }
      assert(d.standards[t.ref][3].filter(x=>x===id).length===1,id);
      assert(m.byKey.get(t.card).details.some(x=>x.topic===id&&x.rule===rule&&x.page>0),id);
      for(const [a,b] of [[id,to],[to,id]])assert(m.relations.get(m.owners.get(a)).some(x=>x.start===a&&x.example===b&&x.why&&x.to===m.owners.get(b)),a);
      const qs=m.exercises(m.examples.get(id));
      assert.equal(qs.length,2);
      for(const [i,q] of qs.entries()){
        assert(q.id===id+(i?'.transfer':'.basic')&&q.prompt&&!prompts.has(q.prompt)&&q.feedback&&q.hint,q.id);
        assert.equal(new Set(q.options).size,3);
        assert.equal(q.answer.slice(4),q.options['ABC'.indexOf(q.answer[0])]);
        prompts.add(q.prompt);
      }
    }
  }
  console.log('R872',seen.size,'individual models,',topics872.length,'new topics,',pages.size,'textbook pages,',clauses.size,'stage references');
}
if(context.window.capture.r873){
  const {topics873,labs873,topic873Key,history873Labs,biology873Labs,reading873Labs}=context.window.capture.r873;
  const seen=new Set(),models=new Set(),prompts=new Set(),titles=new Set(),pages=new Set(),clauses=new Set();
  for(const [bank,subject,total] of [[history873Labs,'文史实践',59],[biology873Labs,'生物',89],[reading873Labs,'英语',321],[labs873,'英语',74]]){
    assert.equal(Object.keys(bank).length,total);
    for(const [id,entry] of Object.entries(bank)){
      assert(!seen.has(id)&&entry.title&&entry.model&&typeof entry.run==='function',id);
      assert(!models.has(entry.model),entry.model);models.add(entry.model);
      assert(w.has(id)&&w.focused(id),id);
      assert.equal(m.byKey.get(m.owners.get(id))?.subject,subject==='文史实践'?(id.startsWith('history.')?'历史':'综合实践活动'):subject,id);
      seen.add(id);
    }
  }
  const d=context.window.studyData.find(x=>x.name==='english');
  for(const [id,t] of Object.entries({...d.tasks,...d.more}))if(!/\.r873\./.test(id)){
    titles.add(t.title);
    for(const q of t.pair)prompts.add(q.prompt);
  }
  for(const [rows,bank,key] of [[topics873,labs873,topic873Key]]){
    assert.equal(rows.length,Object.keys(bank).length);
    for(const [n,grade,volume,page,unit,card,title,rule,goal,peer,why] of rows){
      const id=key(n),to='english.'+peer,t=d.more[id];
      assert(m.examples.has(id)&&t.grade===grade&&t.title===title&&!titles.has(title),id);
      assert.equal(m.owners.get(id),'英语/'+card);
      titles.add(title);
      assert([1,2].includes(grade)&&grade===Number(volume[0]),id);
      assert.equal(t.ref,null,id);
      assert.equal(t.refs.length,0,id);
      assert.equal(t.status,'课堂观察',id);
      assert.equal(t.level,'预备级',id);
      assert.equal(t.bookGrade,grade,id);
      assert.equal(t.scheduledGrade,grade,id);
      const pdf=page+(volume.endsWith('a')?5:4);
      assert(t.book[1].includes(unit)&&t.book[1].includes('印刷第'+page+'页')&&t.book[1].includes('PDF第'+pdf+'页'),id);
      assert(t.book[2].includes('TapXWorld/ChinaTextbook/b35804d')&&t.book[2].endsWith('#page='+pdf),id);
      pages.add(t.book[2]);clauses.add(volume);
      assert(m.byKey.get(t.card).details.some(x=>x.topic===id&&x.rule===rule&&x.title===title),id);
      for(const [a,b] of [[id,to],[to,id]])assert(m.relations.get(m.owners.get(a)).some(x=>x.start===a&&x.example===b&&x.why&&x.to===m.owners.get(b)),a);
      const qs=m.exercises(m.examples.get(id));
      assert.equal(qs.length,2);
      assert.equal(grades.lessons[id].usage,'课堂观察',id);
      assert(qs.every(q=>q.label.startsWith('听说活动')),id);
      for(const [i,q] of qs.entries()){
        assert(q.id===id+(i?'.transfer':'.basic')&&q.prompt&&!prompts.has(q.prompt)&&q.feedback&&q.hint,q.id);
        assert.equal(new Set(q.options).size,3);
        assert.equal(q.answer.slice(4),q.options['ABC'.indexOf(q.answer[0])]);
        prompts.add(q.prompt);
      }
    }
  }
  assert.equal(prompts.size>=2*topics873.length,true);
  console.log('R873',seen.size,'individual models,',topics873.length,'new topics,',pages.size,'textbook pages,',clauses.size,'books');
}
if(context.window.capture.r874){
  const {topics874,labs874,topic874Key,chemistry874Labs,science874Labs,practice874Labs}=context.window.capture.r874;
  const seen=new Set(),models=new Set(),prompts=new Set(),titles=new Set(),pages=new Set(),clauses=new Set();
  for(const [bank,subject,total] of [[chemistry874Labs,'化学',94],[science874Labs,'科学',86],[practice874Labs,null,49],[labs874,'劳动',99]]){
    assert.equal(Object.keys(bank).length,total);
    for(const [id,entry] of Object.entries(bank)){
      assert(!seen.has(id)&&entry.title&&entry.model&&typeof entry.run==='function',id);
      assert(!models.has(entry.model),entry.model);models.add(entry.model);
      assert(w.has(id)&&w.focused(id),id);
      const expected=subject||({it:'信息科技',pe:'体育与健康',sport:'体育与健康',labor:'劳动',practice:'综合实践活动'})[id.split('.')[0]];
      assert(expected&&m.byKey.get(m.owners.get(id))?.subject===expected,id);
      if(bank===practice874Labs){
        assert(id.includes('@')&&w.has(id.split('@')[0]),id);
        const course=data.courses.find(d=>d.name===id.split('.')[0]);
        const lookup=key=>course.tasks[key]||course.more[key];
        const {title,goal,grade}=lookup(id),parent=lookup(id.split('@')[0]);
        assert.equal(title.replace(/ · 加练 \d+$/,''),parent.title,id);
        assert.equal(grade,parent.grade,id);
        assert.equal(goal,parent.goal,id);
      }
      seen.add(id);
    }
  }
  const d=data.courses.find(x=>x.name==='labor');
  for(const [id,t] of Object.entries({...d.tasks,...d.more}))if(!/\.r874\./.test(id)){
    titles.add(t.title);
    for(const q of t.pair)prompts.add(q.prompt);
  }
  for(const [rows,bank,key] of [[topics874,labs874,topic874Key]]){
    assert.equal(rows.length,Object.keys(bank).length);
    for(const [n,grade,volume,page,clause,card,title,rule,goal,peer,why] of rows){
      const id=key(n),to='labor.'+peer,t=d.more[id];
      assert(m.examples.has(id)&&t.grade===grade&&t.title===title&&!titles.has(title),id);
      assert.equal(m.owners.get(id),'劳动/'+card);
      titles.add(title);
      assert.equal(volume,'ld');
      assert.equal(t.ref,'labor/moe-labor-2025/'+clause);
      assert.equal(t.refs[0][1],'学段对照');
      const level='第'+'一二三四'[grade<=2?0:grade<=4?1:grade<=6?2:3]+'学段';
      assert(d.standards[t.ref][0].startsWith(level+' · '),id);
      assert(t.book[0].includes('劳动课程标准')&&t.book[0].includes('2022年版')&&t.note.includes('2025'),id);
      assert.equal(t.bookGrade,null,id);
      assert.equal(t.scheduledGrade,grade,id);
      assert.equal(t.level,level,id);
      assert.equal(t.book[1],'劳动情境 · 印刷第'+page+'页（PDF 第'+(page+8)+'页）',id);
      assert.equal(t.book[2],'https://www.moe.gov.cn/srcsite/A26/s8001/202204/W020220420582367012450.pdf#page='+(page+8),id);
      pages.add(t.book[2]);clauses.add(t.ref);
      assert(d.standards[t.ref][3].filter(x=>x===id).length===1,id);
      assert(m.byKey.get(t.card).details.some(x=>x.topic===id&&x.rule===rule&&x.page>0),id);
      for(const [a,b] of [[id,to],[to,id]])assert(m.relations.get(m.owners.get(a)).some(x=>x.start===a&&x.example===b&&x.why&&x.to===m.owners.get(b)),a);
      const qs=m.exercises(m.examples.get(id));
      assert.equal(qs.length,2);
      for(const [i,q] of qs.entries()){
        assert(q.id===id+(i?'.transfer':'.basic')&&q.prompt&&!prompts.has(q.prompt)&&q.feedback&&q.hint,q.id);
        assert.equal(new Set(q.options).size,3);
        assert.equal(q.answer.slice(4),q.options['ABC'.indexOf(q.answer[0])]);
        prompts.add(q.prompt);
      }
    }
  }
  console.log('R874',seen.size,'individual models,',topics874.length,'new topics,',pages.size,'source pages,',clauses.size,'stage references');
}
if(context.window.capture.r875){
  const {topics875,labs875,topic875Key,history875Labs,biology875Labs,civics875Labs}=context.window.capture.r875;
  const seen=new Set(),models=new Set(),prompts=new Set(),titles=new Set(),pages=new Set(),clauses=new Set();
  for(const [bank,subject,total] of [[history875Labs,'历史',80],[biology875Labs,'生物',91],[civics875Labs,'道德与法治',95],[labs875,'信息科技',76]]){
    assert.equal(Object.keys(bank).length,total);
    for(const [id,entry] of Object.entries(bank)){
      assert(!seen.has(id)&&entry.title&&entry.model&&typeof entry.run==='function',id);
      assert(!models.has(entry.model),entry.model);models.add(entry.model);
      assert(w.has(id)&&w.focused(id),id);
      assert.equal(m.byKey.get(m.owners.get(id))?.subject,subject,id);
      seen.add(id);
    }
  }
  const d=data.courses.find(x=>x.name==='it');
  for(const [id,t] of Object.entries({...d.tasks,...d.more}))if(!/\.r875\./.test(id)){
    titles.add(t.title);
    for(const q of t.pair)prompts.add(q.prompt);
  }
  for(const [rows,bank,key] of [[topics875,labs875,topic875Key]]){
    assert.equal(rows.length,Object.keys(bank).length);
    for(const [n,grade,page,clause,card,title,rule,goal,peer,why] of rows){
      const id=key(n),to='it.'+peer,t=d.more[id];
      assert(m.examples.has(id)&&t.grade===grade&&t.title===title&&!titles.has(title),id);
      assert.equal(m.owners.get(id),'信息科技/'+card);
      titles.add(title);
      assert.equal(t.ref,'information-technology/moe-information-technology-2025/'+clause);
      assert.equal(t.refs[0][1],'学段对照');
      const fig=page+(grade===2?2:1);
      assert(t.book[1]==='印刷第'+page+'页（国家平台第'+fig+'图）',id);
      assert(t.book[2].startsWith('https://r2-ndr.ykt.cbern.com.cn/')&&t.book[2].endsWith('/transcode/image/'+fig+'.jpg'),id);
      pages.add(t.book[2]);clauses.add(t.ref);
      assert(d.standards[t.ref][3].filter(x=>x===id).length===1,id);
      assert(m.byKey.get(t.card).details.some(x=>x.topic===id&&x.rule===rule&&x.page>0),id);
      for(const [a,b] of [[id,to],[to,id]])assert(m.relations.get(m.owners.get(a)).some(x=>x.start===a&&x.example===b&&x.why&&x.to===m.owners.get(b)),a);
      const qs=m.exercises(m.examples.get(id));
      assert.equal(qs.length,2);
      for(const [i,q] of qs.entries()){
        assert(q.id===id+(i?'.transfer':'.basic')&&q.prompt&&!prompts.has(q.prompt)&&q.feedback&&q.hint,q.id);
        assert.equal(new Set(q.options).size,3);
        assert.equal(q.answer.slice(4),q.options['ABC'.indexOf(q.answer[0])]);
        prompts.add(q.prompt);
      }
    }
  }
  console.log('R875',seen.size,'individual models,',topics875.length,'new topics,',pages.size,'guide pages,',clauses.size,'stage references');
}
if(context.window.capture.r876){
  const {topics876,labs876,topic876Key,physics876Labs,science876Labs,civics876Labs}=context.window.capture.r876;
  const seen=new Set(),models=new Set(),prompts=new Set(),titles=new Set(),pages=new Set(),clauses=new Set();
  for(const [bank,subject,total] of [[physics876Labs,'物理',100],[science876Labs,'科学',102],[civics876Labs,'道德与法治',91],[labs876,'综合实践活动',89]]){
    assert.equal(Object.keys(bank).length,total);
    for(const [id,entry] of Object.entries(bank)){
      assert(!seen.has(id)&&entry.title&&entry.model&&typeof entry.run==='function',id);
      assert(!models.has(entry.model),entry.model);models.add(entry.model);
      assert(w.has(id)&&w.focused(id),id);
      assert.equal(m.byKey.get(m.owners.get(id))?.subject,subject,id);
      seen.add(id);
    }
  }
  const d=data.courses.find(x=>x.name==='practice');
  const catalog=JSON.parse(fs.readFileSync(path.join(root,'content/standards/integrated-practice.json'))).themes;
  for(const [id,t] of Object.entries({...d.tasks,...d.more}))if(!/\.r876\./.test(id)){
    titles.add(t.title);
    for(const q of t.pair)prompts.add(q.prompt);
  }
  for(const [rows,bank,key] of [[topics876,labs876,topic876Key]]){
    assert.equal(rows.length,Object.keys(bank).length);
    for(const [n,grade,index,title,rule,goal,peer,why,artifact,observation] of rows){
      const id=key(n),to='practice.'+peer,t=d.more[id],row=catalog[index];
      assert(m.examples.has(id)&&t.grade===grade&&t.title===title&&!titles.has(title),id);
      titles.add(title);
      assert(row.grade_range[0]<=grade&&grade<=row.grade_range[1],id);
      assert(m.owners.get(id)===t.card&&bank[id]&&t.origin===row.topic,id);
      assert.equal(t.ref,'integrated-practice/themes/'+index);
      assert.equal(t.refs[0][1],'仅主题');
      assert.equal(t.bookGrade,null,id);
      assert.equal(t.scheduledGrade,grade,id);
      assert.equal(t.book[2],row.reference);
      assert.equal(t.book[1],row.locator);
      assert(t.activities[row.id].length===5&&t.activities[row.id].every(Boolean)&&t.book[0].endsWith(t.activities[row.id][0]),id);
      assert.deepEqual(Array.from(t.activities[row.id]).slice(1),[row.reference,goal,artifact,observation]);
      assert(d.standards[t.ref][3].some(x=>!x.includes('.r876.')),id);
      pages.add(t.book[2]);clauses.add(t.ref);
      assert(d.standards[t.ref][3].filter(x=>x===id).length===1,id);
      assert(m.byKey.get(t.card).details.some(x=>x.topic===id&&x.rule===rule),id);
      for(const [a,b] of [[id,to],[to,id]])assert(m.relations.get(m.owners.get(a)).some(x=>x.start===a&&x.example===b&&x.why&&x.to===m.owners.get(b)),a);
      const qs=m.exercises(m.examples.get(id));
      assert.equal(qs.length,2);
      for(const [i,q] of qs.entries()){
        assert(q.id===id+(i?'.transfer':'.basic')&&q.prompt&&!prompts.has(q.prompt)&&q.feedback&&q.hint,q.id);
        assert.equal(new Set(q.options).size,3);
        assert.equal(q.answer.slice(4),q.options['ABC'.indexOf(q.answer[0])]);
        prompts.add(q.prompt);
      }
    }
  }
  console.log('R876',seen.size,'individual models,',topics876.length,'new topics,',pages.size,'source documents,',clauses.size,'recommended themes');
}
if(context.window.capture.r877){
  const {topics877,labs877,topic877Key,geography877Labs,chemistry877Labs}=context.window.capture.r877;
  const seen=new Set(),models=new Set(),prompts=new Set(),titles=new Set(),pages=new Set(),clauses=new Set();
  for(const [bank,subject,total] of [[geography877Labs,'地理',92],[chemistry877Labs,'化学',103],[labs877,'艺术',93]]){
    assert.equal(Object.keys(bank).length,total);
    for(const [id,entry] of Object.entries(bank)){
      assert(!seen.has(id)&&entry.title&&entry.model&&typeof entry.run==='function',id);
      assert(!models.has(entry.model),entry.model);models.add(entry.model);
      assert(w.has(id)&&w.focused(id),id);
      assert.equal(m.byKey.get(m.owners.get(id))?.subject,subject,id);
      seen.add(id);
    }
  }
  const d=data.courses.find(x=>x.name==='arts');
  for(const [id,t] of Object.entries({...d.tasks,...d.more}))if(!/\.r877\./.test(id)){
    titles.add(t.title);
    for(const q of t.pair)prompts.add(q.prompt);
  }
  for(const [rows,bank,key] of [[topics877,labs877,topic877Key]]){
    assert.equal(rows.length,Object.keys(bank).length);
    for(const [n,grade,volume,page,clause,card,title,rule,goal,peer,why] of rows){
      const id=key(n),to='arts.'+peer,t=d.more[id];
      assert(m.examples.has(id)&&t.grade===grade&&t.title===title&&!titles.has(title),id);
      assert.equal(m.owners.get(id),'艺术/'+card);
      titles.add(title);
      assert.equal(t.ref,'arts/moe-arts-2025/'+clause);
      assert.equal(t.refs[0][1],'学段对照');
      assert.equal(grade,Number(volume[0]),id);
      assert(d.standards[t.ref][0].startsWith('第'+'一二三四'[grade<3?0:grade<6?1:grade<8?2:3]+'学段'),id);
      const fig=page+(['4b','5b','6b','9b'].includes(volume)?5:7);
      assert(t.book[1]==='印刷第'+page+'页（国家平台第'+fig+'图）',id);
      assert(t.book[2].startsWith('https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/')&&t.book[2].endsWith('/transcode/image/'+fig+'.jpg'),id);
      pages.add(t.book[2]);clauses.add(t.ref);
      assert(d.standards[t.ref][3].filter(x=>x===id).length===1,id);
      assert(m.byKey.get(t.card).details.some(x=>x.topic===id&&x.rule===rule&&x.page>0),id);
      for(const [a,b] of [[id,to],[to,id]])assert(m.relations.get(m.owners.get(a)).some(x=>x.start===a&&x.example===b&&x.why&&x.to===m.owners.get(b)),a);
      const qs=m.exercises(m.examples.get(id));
      assert.equal(qs.length,2);
      for(const [i,q] of qs.entries()){
        assert(q.id===id+(i?'.transfer':'.basic')&&q.prompt&&!prompts.has(q.prompt)&&q.feedback&&q.hint,q.id);
        assert.equal(new Set(q.options).size,3);
        assert.equal(q.answer.slice(4),q.options['ABC'.indexOf(q.answer[0])]);
        prompts.add(q.prompt);
      }
    }
  }
  console.log('R877',seen.size,'individual models,',topics877.length,'new topics,',pages.size,'textbook pages,',clauses.size,'stage references');
}
if(context.window.capture.r878){
  const {topics878,labs878,topic878Key,physics878Labs,biology878Labs,cases878Labs}=context.window.capture.r878;
  const seen=new Set(),models=new Set(),prompts=new Set(),titles=new Set(),pages=new Set(),clauses=new Set();
  for(const [bank,subject,total] of [[physics878Labs,'物理',139],[biology878Labs,'生物',109],[cases878Labs,'情境',7],[labs878,'体育与健康',82]]){
    assert.equal(Object.keys(bank).length,total);
    for(const [id,entry] of Object.entries(bank)){
      assert(!seen.has(id)&&entry.title&&entry.model&&typeof entry.run==='function',id);
      assert(!models.has(entry.model),entry.model);models.add(entry.model);
      assert(w.has(id)&&w.focused(id),id);
      assert.equal(m.byKey.get(m.owners.get(id))?.subject,subject==='情境'?(id.startsWith('civics.')?'道德与法治':'历史'):subject,id);
      seen.add(id);
    }
  }
  const d=data.courses.find(x=>x.name==='pe');
  for(const [id,t] of Object.entries({...d.tasks,...d.more}))if(!/\.r878\./.test(id)){
    titles.add(t.title);
    for(const q of t.pair)prompts.add(q.prompt);
  }
  for(const [rows,bank,key] of [[topics878,labs878,topic878Key]]){
    assert.equal(rows.length,Object.keys(bank).length);
    for(const [n,grade,volume,page,clause,card,title,rule,goal,peer,why] of rows){
      const id=key(n),to='pe.'+peer,t=d.more[id];
      assert(m.examples.has(id)&&t.grade===grade&&t.title===title&&!titles.has(title),id);
      assert.equal(m.owners.get(id),'体育与健康/'+card);
      titles.add(title);
      assert.equal(t.ref,'physical-education/moe-pe-health-2025/'+clause);
      assert.equal(t.refs[0][1],'水平对照');
      const level='水平'+'一二三四'[grade<=2?0:grade<=4?1:grade<=6?2:3];
      const manual=volume.startsWith('j');
      assert(d.standards[t.ref][0].startsWith(level+' · '),id);
      if(manual)assert(t.book[0].includes('教师用书')&&(t.note.includes('教师用书按项目编排')||(volume==='jm'&&[1,2].includes(grade)&&t.note.includes('年级参照教师用书'+'一二'[grade-1]+'年级教学设计示例，来源按基本运动技能项目编排。'))),id);
      else assert.equal(grade,Number(volume[0]),id);
      assert.equal(t.bookGrade,manual?null:grade,id);
      assert.equal(t.scheduledGrade,grade,id);
      assert.equal(t.level,level,id);
      const fig=page+({'1a':3,'5a':7,'5b':5,'7a':5,'8a':5,jm:9,jf:7,jb:9,jv:9,jd:7,jp:7,jt:9})[volume];
      assert(t.book[1]==='印刷第'+page+'页（国家平台第'+fig+'图）',id);
      assert(t.book[2].startsWith('https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/')&&t.book[2].endsWith('/transcode/image/'+fig+'.jpg'),id);
      pages.add(t.book[2]);clauses.add(t.ref);
      if(t.bookExtra){
        assert.equal(t.bookExtra[0],t.book[0]);
        assert.equal(t.bookExtra[1],'印刷第'+(page+1)+'页（国家平台第'+(fig+1)+'图）');
        assert.equal(t.bookExtra[2],t.book[2].slice(0,-(String(fig).length+4))+(fig+1)+'.jpg');
        pages.add(t.bookExtra[2]);
      }
      assert(d.standards[t.ref][3].filter(x=>x===id).length===1,id);
      assert(m.byKey.get(t.card).details.some(x=>x.topic===id&&x.rule===rule&&x.page>0),id);
      for(const [a,b] of [[id,to],[to,id]])assert(m.relations.get(m.owners.get(a)).some(x=>x.start===a&&x.example===b&&x.why&&x.to===m.owners.get(b)),a);
      const qs=m.exercises(m.examples.get(id));
      assert.equal(qs.length,2);
      for(const [i,q] of qs.entries()){
        assert(q.id===id+(i?'.transfer':'.basic')&&q.prompt&&!prompts.has(q.prompt)&&q.feedback&&q.hint,q.id);
        assert.equal(new Set(q.options).size,3);
        assert.equal(q.answer.slice(4),q.options['ABC'.indexOf(q.answer[0])]);
        prompts.add(q.prompt);
      }
    }
  }
  console.log('R878',seen.size,'individual models,',topics878.length,'new topics,',pages.size,'textbook pages,',clauses.size,'stage references');
}
if(context.window.capture.r879){
  const {topics879,labs879,topic879Key,math879Labs,chemistry879Labs,evidence879Labs}=context.window.capture.r879;
  const seen=new Set(),models=new Set(),prompts=new Set(),titles=new Set(),pages=new Set(),clauses=new Set();
  for(const [bank,subject,total] of [[math879Labs,'数学',125],[chemistry879Labs,'化学',126],[evidence879Labs,'情境',37],[labs879,'科学',93]]){
    assert.equal(Object.keys(bank).length,total);
    for(const [id,entry] of Object.entries(bank)){
      assert(!seen.has(id)&&entry.title&&entry.model&&typeof entry.run==='function',id);
      assert(!models.has(entry.model),entry.model);models.add(entry.model);
      assert(w.has(id)&&w.focused(id),id);
      assert.equal(m.byKey.get(m.owners.get(id))?.subject,subject==='情境'?(({'science':'科学','pe':'体育与健康','practice':'综合实践活动'})[id.split('.')[0]]):subject,id);
      seen.add(id);
    }
  }
  const d=context.window.studyData.find(x=>x.name==='science');
  for(const [id,t] of Object.entries({...d.tasks,...d.more}))if(!/\.r879\./.test(id)){
    titles.add(t.title);
    for(const q of t.pair)prompts.add(q.prompt);
  }
  for(const [rows,bank,key] of [[topics879,labs879,topic879Key]]){
    assert.equal(rows.length,Object.keys(bank).length);
    for(const [n,grade,volume,page,clause,card,title,rule,goal,peer,why] of rows){
      const id=key(n),to='science.'+peer,t=d.more[id];
      assert(m.examples.has(id)&&t.grade===grade&&t.title===title&&!titles.has(title),id);
      assert.equal(m.owners.get(id),'科学/'+card);
      titles.add(title);
      assert.equal(t.ref,'science/moe-science-2025/'+clause);
      assert.equal(t.refs[0][1],'学段对照');
      const level='第'+'一二三四'[grade<=2?0:grade<=4?1:grade<=6?2:3]+'学段';
      assert(d.standards[t.ref][0].startsWith(level),id);
      assert.equal(grade,Number(volume[0]),id);
      const fig=page+(grade<7?(['4b','5b','6b'].includes(volume)?3:5):(['8a','9a'].includes(volume)?6:7));
      assert(t.book[1]==='印刷第'+page+'页（PDF 第'+fig+'页）',id);
      assert(t.book[2].startsWith('https://')&&t.book[2].endsWith('#page='+fig),id);
      pages.add(t.book[2]);clauses.add(t.ref);
      if(t.bookExtra)pages.add(t.bookExtra[2]);
      assert(d.standards[t.ref][3].filter(x=>x===id).length===1,id);
      assert(m.byKey.get(t.card).details.some(x=>x.topic===id&&x.rule===rule&&x.page>0),id);
      for(const [a,b] of [[id,to],[to,id]])assert(m.relations.get(m.owners.get(a)).some(x=>x.start===a&&x.example===b&&x.why&&x.to===m.owners.get(b)),a);
      const qs=m.exercises(m.examples.get(id));
      assert.equal(qs.length,2);
      for(const [i,q] of qs.entries()){
        assert(q.id===id+(i?'.transfer':'.basic')&&q.prompt&&!prompts.has(q.prompt)&&q.feedback&&q.hint,q.id);
        assert.equal(new Set(q.options).size,3);
        assert.equal(q.answer.slice(4),q.options['ABC'.indexOf(q.answer[0])]);
        prompts.add(q.prompt);
      }
    }
  }
  console.log('R879',seen.size,'individual models,',topics879.length,'new topics,',pages.size,'textbook pages,',clauses.size,'stage references');
}
if(context.window.capture.r880){
  const {topics880,labs880,topic880Key,science880Labs,english880Labs,reasoning880Labs}=context.window.capture.r880;
  const seen=new Set(),models=new Set(),prompts=new Set(),titles=new Set(),pages=new Set(),clauses=new Set();
  for(const [bank,subject,total] of [[science880Labs,'科学',128],[english880Labs,'英语',117],[reasoning880Labs,'情境',46],[labs880,'劳动',65]]){
    assert.equal(Object.keys(bank).length,total);
    for(const [id,entry] of Object.entries(bank)){
      assert(!seen.has(id)&&entry.title&&entry.model&&typeof entry.run==='function',id);
      assert(!models.has(entry.model),entry.model);models.add(entry.model);
      assert(w.has(id)&&w.focused(id),id);
      assert.equal(m.byKey.get(m.owners.get(id))?.subject,subject==='情境'?(({'math':'数学','english':'英语','it':'信息科技'})[id.split('.')[0]]):subject,id);
      seen.add(id);
    }
  }
  const d=data.courses.find(x=>x.name==='labor');
  for(const [id,t] of Object.entries({...d.tasks,...d.more}))if(!/\.r880\./.test(id)){
    titles.add(t.title);
    for(const q of t.pair)prompts.add(q.prompt);
  }
  for(const [rows,bank,key] of [[topics880,labs880,topic880Key]]){
    assert.equal(rows.length,Object.keys(bank).length);
    for(const [n,grade,volume,page,clause,card,title,rule,goal,peer,why] of rows){
      const id=key(n),to='labor.'+peer,t=d.more[id];
      assert(m.examples.has(id)&&t.grade===grade&&t.title===title&&!titles.has(title),id);
      assert.equal(m.owners.get(id),'劳动/'+card);
      titles.add(title);
      assert.equal(volume,'ld');
      assert.equal(t.ref,'labor/moe-labor-2025/'+clause);
      assert.equal(t.refs[0][1],'学段对照');
      const level='第'+'一二三四'[grade<=2?0:grade<=4?1:grade<=6?2:3]+'学段';
      assert(d.standards[t.ref][0].startsWith(level+' · '),id);
      assert(t.book[0].includes('劳动课程标准')&&t.book[0].includes('2022年版')&&t.note.includes('2025'),id);
      assert.equal(t.bookGrade,null,id);
      assert.equal(t.scheduledGrade,grade,id);
      assert.equal(t.level,level,id);
      assert.equal(t.book[1],'劳动情境 · 印刷第'+page+'页（PDF 第'+(page+8)+'页）',id);
      assert.equal(t.book[2],'https://www.moe.gov.cn/srcsite/A26/s8001/202204/W020220420582367012450.pdf#page='+(page+8),id);
      pages.add(t.book[2]);clauses.add(t.ref);
      assert(d.standards[t.ref][3].filter(x=>x===id).length===1,id);
      assert(m.byKey.get(t.card).details.some(x=>x.topic===id&&x.rule===rule&&x.page>0),id);
      for(const [a,b] of [[id,to],[to,id]])assert(m.relations.get(m.owners.get(a)).some(x=>x.start===a&&x.example===b&&x.why&&x.to===m.owners.get(b)),a);
      const qs=m.exercises(m.examples.get(id));
      assert.equal(qs.length,2);
      for(const [i,q] of qs.entries()){
        assert(q.id===id+(i?'.transfer':'.basic')&&q.prompt&&!prompts.has(q.prompt)&&q.feedback&&q.hint,q.id);
        assert.equal(new Set(q.options).size,3);
        assert.equal(q.answer.slice(4),q.options['ABC'.indexOf(q.answer[0])]);
        prompts.add(q.prompt);
      }
    }
  }
  console.log('R880',seen.size,'individual models,',topics880.length,'new topics,',pages.size,'source pages,',clauses.size,'stage references');
}
if(context.window.capture.r881){
  const {topics881,labs881,topic881Key,geography881Labs,evidence881Labs,variants881Labs}=context.window.capture.r881;
  const seen=new Set(),models=new Set(),prompts=new Set(),titles=new Set(),pages=new Set(),clauses=new Set();
  for(const [bank,subject,total] of [[geography881Labs,'地理',112],[evidence881Labs,'情境',99],[variants881Labs,'情境',31],[labs881,'信息科技',72]]){
    assert.equal(Object.keys(bank).length,total);
    for(const [id,entry] of Object.entries(bank)){
      assert(!seen.has(id)&&entry.title&&entry.model&&typeof entry.run==='function',id);
      assert(!models.has(entry.model),entry.model);models.add(entry.model);
      assert(w.has(id)&&w.focused(id),id);
      assert.equal(m.byKey.get(m.owners.get(id))?.subject,subject==='情境'?(({'chemistry':'化学','biology':'生物','science':'科学','english':'英语','arts':'艺术','history':'历史'})[id.split('.')[0]]):subject,id);
      seen.add(id);
    }
  }
  const d=data.courses.find(x=>x.name==='it');
  for(const [id,t] of Object.entries({...d.tasks,...d.more}))if(!/\.r881\./.test(id)){
    titles.add(t.title);
    for(const q of t.pair)prompts.add(q.prompt);
  }
  for(const [rows,bank,key] of [[topics881,labs881,topic881Key]]){
    assert.equal(rows.length,Object.keys(bank).length);
    for(const [n,grade,page,clause,card,title,rule,goal,peer,why] of rows){
      const id=key(n),to='it.'+peer,t=d.more[id];
      assert(m.examples.has(id)&&t.grade===grade&&t.title===title&&!titles.has(title),id);
      assert.equal(m.owners.get(id),'信息科技/'+card);
      titles.add(title);
      assert.equal(t.ref,'information-technology/moe-information-technology-2025/'+clause);
      assert.equal(t.refs[0][1],'学段对照');
      const fig=page+(grade===2?2:1);
      assert(t.book[1]==='印刷第'+page+'页（国家平台第'+fig+'图）',id);
      assert(t.book[2].startsWith('https://r2-ndr.ykt.cbern.com.cn/')&&t.book[2].endsWith('/transcode/image/'+fig+'.jpg'),id);
      pages.add(t.book[2]);clauses.add(t.ref);
      assert(d.standards[t.ref][3].filter(x=>x===id).length===1,id);
      assert(m.byKey.get(t.card).details.some(x=>x.topic===id&&x.rule===rule&&x.page>0),id);
      for(const [a,b] of [[id,to],[to,id]])assert(m.relations.get(m.owners.get(a)).some(x=>x.start===a&&x.example===b&&x.why&&x.to===m.owners.get(b)),a);
      const qs=m.exercises(m.examples.get(id));
      assert.equal(qs.length,2);
      for(const [i,q] of qs.entries()){
        assert(q.id===id+(i?'.transfer':'.basic')&&q.prompt&&!prompts.has(q.prompt)&&q.feedback&&q.hint,q.id);
        assert.equal(new Set(q.options).size,3);
        assert.equal(q.answer.slice(4),q.options['ABC'.indexOf(q.answer[0])]);
        prompts.add(q.prompt);
      }
    }
  }
  console.log('R881',seen.size,'individual models,',topics881.length,'new topics,',pages.size,'source pages,',clauses.size,'stage references');
}
if(context.window.capture.r882){
  const {topics882,labs882,topic882Key,cases882Labs,digital882Labs,storyboard882Labs}=context.window.capture.r882;
  const seen=new Set(),models=new Set(),prompts=new Set(),titles=new Set(),pages=new Set(),clauses=new Set();
  for(const [bank,subject,total] of [[cases882Labs,'情境',109],[digital882Labs,'信息科技',104],[storyboard882Labs,'情境',68],[labs882,'科学',78]]){
    assert.equal(Object.keys(bank).length,total);
    for(const [id,entry] of Object.entries(bank)){
      assert(!seen.has(id)&&entry.title&&entry.model&&typeof entry.run==='function',id);
      assert(!models.has(entry.model),entry.model);models.add(entry.model);
      assert(w.has(id)&&w.focused(id),id);
      assert.equal(m.byKey.get(m.owners.get(id))?.subject,subject==='情境'?(({'it':'信息科技','labor':'劳动','geography':'地理','civics':'道德与法治','practice':'综合实践活动','english':'英语','arts':'艺术','history':'历史'})[id.split('.')[0]]):subject,id);
      seen.add(id);
    }
  }
  const d=context.window.studyData.find(x=>x.name==='science');
  for(const [id,t] of Object.entries({...d.tasks,...d.more}))if(!/\.r882\./.test(id)){
    titles.add(t.title);
    for(const q of t.pair)prompts.add(q.prompt);
  }
  for(const [rows,bank,key] of [[topics882,labs882,topic882Key]]){
    assert.equal(rows.length,Object.keys(bank).length);
    for(const [n,grade,volume,page,clause,card,title,rule,goal,peer,why] of rows){
      const id=key(n),to='science.'+peer,t=d.more[id];
      assert(m.examples.has(id)&&t.grade===grade&&t.title===title&&!titles.has(title),id);
      assert.equal(m.owners.get(id),'科学/'+card);
      titles.add(title);
      assert.equal(t.ref,'science/moe-science-2025/'+clause);
      assert.equal(t.refs[0][1],'学段对照');
      const level='第'+'一二三四'[grade<=2?0:grade<=4?1:grade<=6?2:3]+'学段';
      assert(d.standards[t.ref][0].startsWith(level),id);
      assert.equal(grade,Number(volume[0]),id);
      const fig=page+(grade<7?(['4b','5b','6b'].includes(volume)?3:5):(['8a','9a'].includes(volume)?6:7));
      assert(t.book[1]==='印刷第'+page+'页（PDF 第'+fig+'页）',id);
      assert(t.book[2].startsWith('https://')&&t.book[2].endsWith('#page='+fig),id);
      pages.add(t.book[2]);clauses.add(t.ref);
      if(t.bookExtra)pages.add(t.bookExtra[2]);
      assert(d.standards[t.ref][3].filter(x=>x===id).length===1,id);
      assert(m.byKey.get(t.card).details.some(x=>x.topic===id&&x.rule===rule&&x.page>0),id);
      for(const [a,b] of [[id,to],[to,id]])assert(m.relations.get(m.owners.get(a)).some(x=>x.start===a&&x.example===b&&x.why&&x.to===m.owners.get(b)),a);
      const qs=m.exercises(m.examples.get(id));
      assert.equal(qs.length,2);
      for(const [i,q] of qs.entries()){
        assert(q.id===id+(i?'.transfer':'.basic')&&q.prompt&&!prompts.has(q.prompt)&&q.feedback&&q.hint,q.id);
        assert.equal(new Set(q.options).size,3);
        assert.equal(q.answer.slice(4),q.options['ABC'.indexOf(q.answer[0])]);
        prompts.add(q.prompt);
      }
    }
  }
  console.log('R882',seen.size,'individual models,',topics882.length,'new topics,',pages.size,'source pages,',clauses.size,'stage references');
}
if(context.window.capture.r883){
  const {topics883,labs883,topic883Key,geography883Labs,physics883Labs,models883Labs}=context.window.capture.r883;
  const seen=new Set(),models=new Set(),prompts=new Set(),titles=new Set(),pages=new Set(),clauses=new Set();
  for(const [bank,subject,total] of [[geography883Labs,'地理',244],[physics883Labs,'物理',175],[models883Labs,'情境',101],[labs883,'综合实践活动',91]]){
    assert.equal(Object.keys(bank).length,total);
    for(const [id,entry] of Object.entries(bank)){
      assert(!seen.has(id)&&entry.title&&entry.model&&typeof entry.run==='function',id);
      assert(!models.has(entry.model),entry.model);models.add(entry.model);
      assert(w.has(id)&&w.focused(id),id);
      assert.equal(m.byKey.get(m.owners.get(id))?.subject,subject==='情境'?(({'math':'数学','english':'英语','arts':'艺术','history':'历史'})[id.split('.')[0]]):subject,id);
      seen.add(id);
    }
  }
  const d=data.courses.find(x=>x.name==='practice');
  const catalog=JSON.parse(fs.readFileSync(path.join(root,'content/standards/integrated-practice.json'))).themes;
  for(const [id,t] of Object.entries({...d.tasks,...d.more}))if(!/\.r883\./.test(id)){
    titles.add(t.title);
    for(const q of t.pair)prompts.add(q.prompt);
  }
  for(const [rows,bank,key] of [[topics883,labs883,topic883Key]]){
    assert.equal(rows.length,Object.keys(bank).length);
    for(const [n,grade,index,title,rule,goal,peer,why,artifact,observation] of rows){
      const id=key(n),to='practice.'+peer,t=d.more[id],row=catalog[index];
      assert(m.examples.has(id)&&t.grade===grade&&t.title===title&&!titles.has(title),id);
      titles.add(title);
      assert(row.grade_range[0]<=grade&&grade<=row.grade_range[1],id);
      assert(m.owners.get(id)===t.card&&bank[id]&&t.origin===row.topic,id);
      assert.equal(t.ref,'integrated-practice/themes/'+index);
      assert.equal(t.refs[0][1],'仅主题');
      assert.equal(t.bookGrade,null,id);
      assert.equal(t.scheduledGrade,grade,id);
      assert.equal(t.book[2],row.reference);
      assert.equal(t.book[1],row.locator);
      assert(t.activities[row.id].length===5&&t.activities[row.id].every(Boolean)&&t.book[0].endsWith(t.activities[row.id][0]),id);
      assert.deepEqual(Array.from(t.activities[row.id]).slice(1),[row.reference,goal,artifact,observation]);
      assert(d.standards[t.ref][3].some(x=>!x.includes('.r883.')),id);
      pages.add(t.book[2]);clauses.add(t.ref);
      assert(d.standards[t.ref][3].filter(x=>x===id).length===1,id);
      assert(m.byKey.get(t.card).details.some(x=>x.topic===id&&x.rule===rule),id);
      for(const [a,b] of [[id,to],[to,id]])assert(m.relations.get(m.owners.get(a)).some(x=>x.start===a&&x.example===b&&x.why&&x.to===m.owners.get(b)),a);
      const qs=m.exercises(m.examples.get(id));
      assert.equal(qs.length,2);
      for(const [i,q] of qs.entries()){
        assert(q.id===id+(i?'.transfer':'.basic')&&q.prompt&&!prompts.has(q.prompt)&&q.feedback&&q.hint,q.id);
        assert.equal(new Set(q.options).size,3);
        assert.equal(q.answer.slice(4),q.options['ABC'.indexOf(q.answer[0])]);
        prompts.add(q.prompt);
      }
    }
  }
  console.log('R883',seen.size,'individual models,',topics883.length,'new topics,',pages.size,'source documents,',clauses.size,'recommended themes');
}
if(context.window.capture.r884){
  const {topics884,labs884,topic884Key,biology884Labs,chemistry884Labs,studio884Labs}=context.window.capture.r884;
  const seen=new Set(),models=new Set(),prompts=new Set(),titles=new Set(),pages=new Set(),clauses=new Set();
  for(const [bank,subject,total] of [[biology884Labs,'生物',173],[chemistry884Labs,'情境',77],[studio884Labs,'情境',161],[labs884,'英语',104]]){
    assert.equal(Object.keys(bank).length,total);
    for(const [id,entry] of Object.entries(bank)){
      assert(!seen.has(id)&&entry.title&&entry.model&&typeof entry.run==='function',id);
      assert(!models.has(entry.model),entry.model);models.add(entry.model);
      assert(w.has(id)&&w.focused(id),id);
      assert.equal(m.byKey.get(m.owners.get(id))?.subject,subject==='情境'?(({'chemistry':'化学','physics':'物理','it':'信息科技','pe':'体育与健康','labor':'劳动','practice':'综合实践活动','english':'英语','arts':'艺术','history':'历史'})[id.split('.')[0]]):subject,id);
      seen.add(id);
    }
  }
  const d=context.window.studyData.find(x=>x.name==='english');
  for(const [id,t] of Object.entries({...d.tasks,...d.more}))if(!/\.r884\./.test(id)){
    titles.add(t.title);
    for(const q of t.pair)prompts.add(q.prompt);
  }
  for(const [rows,bank,key] of [[topics884,labs884,topic884Key]]){
    assert.equal(rows.length,Object.keys(bank).length);
    for(const [n,grade,volume,page,clause,card,title,rule,goal,peer,why] of rows){
      const id=key(n),to='english.'+peer,t=d.more[id];
      assert(m.examples.has(id)&&t.grade===grade&&t.title===title&&!titles.has(title),id);
      assert.equal(m.owners.get(id),'英语/'+card);
      titles.add(title);
      assert.equal(t.ref,'english/en-comp-2025/'+clause);
      const text=d.standards[t.ref][0],appendix=text.startsWith('附录 4 ');
      assert.equal(t.refs[0][1],appendix?'语法附录对照':'学段对照');
      const level=grade<=4?'一级':grade<=6?'二级':'三级';
      assert(appendix||text.startsWith(level+' '),id);
      assert.equal(t.level,level,id);
      assert.equal(grade,Number(volume[0]),id);
      const fig=page+(volume==='5b'?6:grade<7?5:9);
      assert(t.book[1]==='印刷第'+page+'页（PDF 第'+fig+'页）',id);
      assert(t.book[2].startsWith('https://')&&t.book[2].endsWith('#page='+fig),id);
      pages.add(t.book[2]);clauses.add(t.ref);
      for(const row of t.readings||[])pages.add(row[1]);
      assert(d.standards[t.ref][3].filter(x=>x===id).length===1,id);
      assert(m.byKey.get(t.card).details.some(x=>x.topic===id&&x.rule===rule&&x.page===Number(d.standards[t.ref][1].split("#page=")[1])-3&&x.page>0),id);
      for(const [a,b] of [[id,to],[to,id]])assert(m.relations.get(m.owners.get(a)).some(x=>x.start===a&&x.example===b&&x.why&&x.to===m.owners.get(b)),a);
      const qs=m.exercises(m.examples.get(id));
      assert.equal(qs.length,2);
      for(const [i,q] of qs.entries()){
        assert(q.id===id+(i?'.transfer':'.basic')&&q.prompt&&!prompts.has(q.prompt)&&q.feedback&&q.hint,q.id);
        assert.equal(new Set(q.options).size,3);
        assert.equal(q.answer.slice(4),q.options['ABC'.indexOf(q.answer[0])]);
        prompts.add(q.prompt);
      }
    }
  }
  console.log('R884',seen.size,'individual models,',topics884.length,'new topics,',pages.size,'source pages,',clauses.size,'stage references');
}
if(context.window.capture.r885){
  const {topics885,labs885,topic885Key,history885Labs,world885Labs,science885Labs,remaining885Labs,timetable885Labs}=context.window.capture.r885;
  const seen=new Set(),models=new Set(),prompts=new Set(),titles=new Set(),pages=new Set(),clauses=new Set();
  for(const [bank,subject,total] of [[history885Labs,'历史',268],[world885Labs,'情境',116],[science885Labs,'情境',213],[remaining885Labs,'情境',206],[timetable885Labs,'英语',34],[labs885,'数学',76]]){
    assert.equal(Object.keys(bank).length,total);
    for(const [id,entry] of Object.entries(bank)){
      assert(!seen.has(id)&&entry.title&&entry.model&&typeof entry.run==='function',id);
      assert(!models.has(entry.model),entry.model);models.add(entry.model);
      assert(w.has(id)&&w.focused(id),id);
      assert.equal(m.byKey.get(m.owners.get(id))?.subject,subject==='情境'?(({'math':'数学','biology':'生物','geography':'地理','civics':'道德与法治','science':'科学','chemistry':'化学','physics':'物理','it':'信息科技','pe':'体育与健康','labor':'劳动','practice':'综合实践活动','english':'英语','arts':'艺术','history':'历史'})[id.split('.')[0]]):subject,id);
      seen.add(id);
    }
  }
  const d=context.window.studyData.find(x=>x.name==='math');
  for(const [id,t] of Object.entries({...d.tasks,...d.more}))if(!/\.r885\./.test(id)){
    titles.add(t.title);
    for(const q of t.pair)prompts.add(q.prompt);
  }
  for(const [rows,bank,key] of [[topics885,labs885,topic885Key]]){
    assert.equal(rows.length,Object.keys(bank).length);
    for(const [n,grade,volume,page,clause,card,title,rule,goal,peer,why] of rows){
      const id=key(n),to='math.'+peer,t=d.more[id];
      assert(m.examples.has(id)&&t.grade===grade&&t.title===title&&!titles.has(title),id);
      assert.equal(m.owners.get(id),'数学/'+card);
      titles.add(title);
      assert.equal(t.ref,'math/moe-math-2025/'+clause);
      const label=d.standards[t.ref][0],level=['第一学段','第二学段','第三学段','第四学段'][Math.min(3,Math.ceil(grade/2)-1)];
      assert(label.startsWith(level+' '),id);
      assert.equal(t.level,level,id);
      assert.equal(grade,Number(volume[1]),id);
      const offset={p1a:5,p1b:5,b2b:4,p3b:5,p4a:5,b5a:5,b6b:4,p7a:7,p8b:7,p9a:7}[volume];
      const img=['p1a','p1b','p3b','p4a'].includes(volume),pos=page+offset;
      assert(t.book[1]==='印刷第'+page+'页（'+(img?'平台图':'PDF')+'第'+pos+'页）',id);
      assert(t.book[2].startsWith('https://')&&t.book[2].endsWith(img?'/'+pos+'.jpg':'#page='+pos),id);
      assert.equal(t.refs[0][1],'学段对照');
      pages.add(t.book[2]);clauses.add(t.ref);
      assert(d.standards[t.ref][3].filter(x=>x===id).length===1,id);
      assert(m.byKey.get(t.card).details.some(x=>x.topic===id&&x.rule===rule&&x.page===Number(d.standards[t.ref][1].split("#page=")[1])-3&&x.page>0),id);
      for(const [a,b] of [[id,to],[to,id]])assert(m.relations.get(m.owners.get(a)).some(x=>x.start===a&&x.example===b&&x.why&&x.to===m.owners.get(b)),a);
      const qs=m.exercises(m.examples.get(id));
      assert.equal(qs.length,2);
      for(const [i,q] of qs.entries()){
        assert(q.id===id+(i?'.transfer':'.basic')&&q.prompt&&!prompts.has(q.prompt)&&q.feedback&&q.hint,q.id);
        assert.equal(new Set(q.options).size,3);
        assert.equal(q.answer.slice(4),q.options['ABC'.indexOf(q.answer[0])]);
        prompts.add(q.prompt);
      }
    }
  }
  if(topics885.length){
    for(const n of [284,289])assert(clauses.has('math/moe-math-2025/'+n));
  }
  console.log('R885',seen.size,'individual models,',topics885.length,'new topics,',pages.size,'source pages,',clauses.size,'stage references');
}
if(context.window.capture.r886){
  const {topics886,labs886,topic886Key,civics886Labs,art886Labs,reading886Labs,lessons886Labs}=context.window.capture.r886;
  const seen=new Set(),models=new Set(),prompts=new Set(),titles=new Set(),pages=new Set(),clauses=new Set();
  for(const [bank,subject,total] of [[civics886Labs,'道德与法治',269],[art886Labs,'艺术',90],[reading886Labs,'英语',296],[lessons886Labs,'英语',164],[labs886,'生物',66]]){
    assert.equal(Object.keys(bank).length,total);
    for(const [id,entry] of Object.entries(bank)){
      assert(!seen.has(id)&&entry.title&&entry.model&&typeof entry.run==='function',id);
      assert(!models.has(entry.model),entry.model);models.add(entry.model);
      assert(w.has(id)&&w.focused(id),id);
      assert.equal(m.byKey.get(m.owners.get(id))?.subject,subject==='情境'?(({'math':'数学','biology':'生物','geography':'地理','civics':'道德与法治','science':'科学','chemistry':'化学','physics':'物理','it':'信息科技','pe':'体育与健康','labor':'劳动','practice':'综合实践活动','english':'英语','arts':'艺术','history':'历史'})[id.split('.')[0]]):subject,id);
      seen.add(id);
    }
  }
  const d=context.window.studyData.find(x=>x.name==='biology');
  for(const [id,t] of Object.entries({...d.tasks,...d.more}))if(!/\.r886\./.test(id)){
    titles.add(t.title);
    for(const q of t.pair)prompts.add(q.prompt);
  }
  for(const [rows,bank,key] of [[topics886,labs886,topic886Key]]){
    assert.equal(rows.length,Object.keys(bank).length);
    for(const [n,grade,volume,page,clause,card,title,rule,goal,peer,why] of rows){
      const id=key(n),to='biology.'+peer,t=d.more[id];
      assert(m.examples.has(id)&&t.grade===grade&&t.title===title&&!titles.has(title),id);
      assert.equal(m.owners.get(id),'生物/'+card);
      titles.add(title);
      assert.equal(t.ref,'biology/moe-biology-2025/'+clause);
      const [label,url]=d.standards[t.ref],printed=Number(url.split('#page=')[1])-3;
      assert(label.includes('第'+printed)&&printed>0,id);
      assert.equal(t.level,'第四学段',id);
      assert.equal(grade,Number(volume[1]),id);
      assert([7,8].includes(grade)&&grade===t.bookGrade&&grade===t.scheduledGrade,id);
      const offset={p7a:9,p7b:5,p8a:5,p8b:5}[volume];
      assert(Number.isInteger(offset)&&Number.isInteger(page)&&page>0,id);
      const pos=page+offset;
      assert(t.book[1]==='印刷第'+page+'页（'+'PDF'+'第'+pos+'页）',id);
      assert(t.book[2].startsWith('https://')&&t.book[2].endsWith('#page='+pos),id);
      assert.equal(t.refs[0][1],'学段对照');
      pages.add(t.book[2]);clauses.add(t.ref);
      assert(d.standards[t.ref][3].filter(x=>x===id).length===1,id);
      assert(m.byKey.get(t.card).details.some(x=>x.topic===id&&x.rule===rule&&x.page===Number(d.standards[t.ref][1].split("#page=")[1])-3&&x.page>0),id);
      for(const [a,b] of [[id,to],[to,id]])assert(m.relations.get(m.owners.get(a)).some(x=>x.start===a&&x.example===b&&x.why&&x.to===m.owners.get(b)),a);
      const qs=m.exercises(m.examples.get(id));
      assert.equal(qs.length,2);
      for(const [i,q] of qs.entries()){
        assert(q.id===id+(i?'.transfer':'.basic')&&q.prompt&&!prompts.has(q.prompt)&&q.feedback&&q.hint,q.id);
        assert.equal(new Set(q.options).size,3);
        assert.equal(q.answer.slice(4),q.options['ABC'.indexOf(q.answer[0])]);
        prompts.add(q.prompt);
      }
    }
  }
  console.log('R886',seen.size,'individual models,',topics886.length,'new topics,',pages.size,'source pages,',clauses.size,'stage references');
}
if(context.window.capture.r887){
  const {topics887,labs887,topic887Key,civicMore887Labs,reading887Labs,lessons887Labs}=context.window.capture.r887;
  const seen=new Set(),models=new Set(),prompts=new Set(),titles=new Set(),pages=new Set(),clauses=new Set();
  for(const [bank,subject,total] of [[civicMore887Labs,'情境',230],[reading887Labs,'情境',276],[lessons887Labs,'情境',98],[labs887,'情境',28]]){
    assert.equal(Object.keys(bank).length,total);
    for(const [id,entry] of Object.entries(bank)){
      assert(!seen.has(id)&&entry.title&&entry.model&&typeof entry.run==='function',id);
      assert(!models.has(entry.model),entry.model);models.add(entry.model);
      assert(w.has(id)&&w.focused(id),id);
      assert.equal(m.byKey.get(m.owners.get(id))?.subject,subject==='情境'?(({'math':'数学','biology':'生物','geography':'地理','civics':'道德与法治','science':'科学','chemistry':'化学','physics':'物理','it':'信息科技','pe':'体育与健康','labor':'劳动','practice':'综合实践活动','english':'英语','arts':'艺术','history':'历史'})[id.split('.')[0]]):subject,id);
      seen.add(id);
    }
  }
  const d=data.courses.find(x=>x.name==='arts');
  for(const [id,t] of Object.entries({...d.tasks,...d.more}))if(!/\.r887\./.test(id)){
    titles.add(t.title);
    for(const q of t.pair)prompts.add(q.prompt);
  }
  for(const [rows,bank,key] of [[topics887,labs887,topic887Key]]){
    assert.equal(rows.length,Object.keys(bank).length);
    for(const [n,grade,volume,page,clause,card,title,rule,goal,peer,why] of rows){
      const id=key(n),to='arts.'+peer,t=d.more[id];
      assert(m.examples.has(id)&&t.grade===grade&&t.title===title&&!titles.has(title),id);
      assert.equal(m.owners.get(id),'艺术/'+card);
      titles.add(title);
      assert.equal(t.ref,'arts/moe-arts-2025/'+clause);
      assert.equal(t.refs[0][1],'学段对照');
      assert.equal(grade,Number(volume[0]),id);
      assert(d.standards[t.ref][0].startsWith('第'+'一二三四'[grade<3?0:grade<6?1:grade<8?2:3]+'学段'),id);
      const fig=page+({'5b':5,'7z':-9,'7w':5,'8d':5,'8m':5,'9e':6,'9m':5,'9d':5}[volume]??7);
      assert(t.book[1]==='印刷第'+page+'页（国家平台第'+fig+'图）',id);
      assert(['r1','r2','r3'].some(server=>t.book[2].startsWith('https://'+server+'-ndr.ykt.cbern.com.cn/edu_product/esp/assets/'))&&t.book[2].endsWith('/transcode/image/'+fig+'.jpg'),id);
      pages.add(t.book[2]);clauses.add(t.ref);
      assert(d.standards[t.ref][3].filter(x=>x===id).length===1,id);
      assert(m.byKey.get(t.card).details.some(x=>x.topic===id&&x.rule===rule&&x.page>0),id);
      for(const [a,b] of [[id,to],[to,id]])assert(m.relations.get(m.owners.get(a)).some(x=>x.start===a&&x.example===b&&x.why&&x.to===m.owners.get(b)),a);
      const qs=m.exercises(m.examples.get(id));
      assert.equal(qs.length,2);
      for(const [i,q] of qs.entries()){
        assert(q.id===id+(i?'.transfer':'.basic')&&q.prompt&&!prompts.has(q.prompt)&&q.feedback&&q.hint,q.id);
        assert.equal(new Set(q.options).size,3);
        assert.equal(q.answer.slice(4),q.options['ABC'.indexOf(q.answer[0])]);
        prompts.add(q.prompt);
      }
    }
  }
  console.log('R887',seen.size,'individual models,',topics887.length,'new topics,',pages.size,'source pages,',clauses.size,'stage references');
}
if(context.window.capture.r888){
  const {topics888,labs888,topic888Key,civicMore888Labs,reading888Labs,pages888Labs}=context.window.capture.r888;
  const seen=new Set(),models=new Set(),prompts=new Set(),titles=new Set(),pages=new Set(),clauses=new Set();
  for(const [bank,subject,total] of [[civicMore888Labs,'情境',220],[reading888Labs,'情境',184],[pages888Labs,'情境',214],[labs888,'情境',66]]){
    assert.equal(Object.keys(bank).length,total);
    for(const [id,entry] of Object.entries(bank)){
      assert(!seen.has(id)&&entry.title&&entry.model&&typeof entry.run==='function',id);
      assert(!models.has(entry.model),entry.model);models.add(entry.model);
      assert(w.has(id)&&w.focused(id),id);
      assert.equal(m.byKey.get(m.owners.get(id))?.subject,subject==='情境'?(({'math':'数学','biology':'生物','geography':'地理','civics':'道德与法治','science':'科学','chemistry':'化学','physics':'物理','it':'信息科技','pe':'体育与健康','labor':'劳动','practice':'综合实践活动','english':'英语','arts':'艺术','history':'历史'})[id.split('.')[0]]):subject,id);
      seen.add(id);
    }
  }
  const d=context.window.studyData.find(x=>x.name==='science');
  for(const [id,t] of Object.entries({...d.tasks,...d.more}))if(!/\.r888\./.test(id)){
    titles.add(t.title);
    for(const q of t.pair)prompts.add(q.prompt);
  }
  for(const [rows,bank,key] of [[topics888,labs888,topic888Key]]){
    assert.equal(rows.length,Object.keys(bank).length);
    for(const [n,grade,volume,page,clause,card,title,rule,goal,peer,why] of rows){
      const id=key(n),to='science.'+peer,t=d.more[id];
      assert(m.examples.has(id)&&t.grade===grade&&t.title===title&&!titles.has(title),id);
      assert.equal(m.owners.get(id),'科学/'+card);
      titles.add(title);
      assert.equal(t.ref,'science/moe-science-2025/'+clause);
      assert.equal(t.refs[0][1],'学段对照');
      const level='第'+'一二三四'[grade<=2?0:grade<=4?1:grade<=6?2:3]+'学段';
      assert(d.standards[t.ref][0].startsWith(level),id);
      assert.equal(grade,Number(volume[0]),id);
      const fig=page+(grade<7?(['4b','5b','6b'].includes(volume)?3:5):(['8a','9a'].includes(volume)?6:7));
      assert(t.book[1]==='印刷第'+page+'页（PDF 第'+fig+'页）',id);
      assert(t.book[2].startsWith('https://')&&t.book[2].endsWith('#page='+fig),id);
      pages.add(t.book[2]);clauses.add(t.ref);
      if(t.bookExtra)pages.add(t.bookExtra[2]);
      assert(d.standards[t.ref][3].filter(x=>x===id).length===1,id);
      assert(m.byKey.get(t.card).details.some(x=>x.topic===id&&x.rule===rule&&x.page>0),id);
      for(const [a,b] of [[id,to],[to,id]])assert(m.relations.get(m.owners.get(a)).some(x=>x.start===a&&x.example===b&&x.why&&x.to===m.owners.get(b)),a);
      const qs=m.exercises(m.examples.get(id));
      assert.equal(qs.length,2);
      for(const [i,q] of qs.entries()){
        assert(q.id===id+(i?'.transfer':'.basic')&&q.prompt&&!prompts.has(q.prompt)&&q.feedback&&q.hint,q.id);
        assert.equal(new Set(q.options).size,3);
        assert.equal(q.answer.slice(4),q.options['ABC'.indexOf(q.answer[0])]);
        prompts.add(q.prompt);
      }
    }
  }
  console.log('R888',seen.size,'individual models,',topics888.length,'new topics,',pages.size,'source pages,',clauses.size,'stage references');
}
if(context.window.capture.r889){
  const {topics889,labs889,topic889Key,nature889Labs,math889Labs}=context.window.capture.r889;
  const seen=new Set(),models=new Set(),prompts=new Set(),titles=new Set(),pages=new Set(),clauses=new Set();
  for(const [bank,subject,total] of [[nature889Labs,'情境',261],[math889Labs,'情境',76],[labs889,'情境',24]]){
    assert.equal(Object.keys(bank).length,total);
    for(const [id,entry] of Object.entries(bank)){
      assert(!seen.has(id)&&entry.title&&entry.model&&typeof entry.run==='function',id);
      assert(!models.has(entry.model),entry.model);models.add(entry.model);
      assert(w.has(id)&&w.focused(id),id);
      assert.equal(m.byKey.get(m.owners.get(id))?.subject,subject==='情境'?(({'math':'数学','biology':'生物','geography':'地理','civics':'道德与法治','science':'科学','chemistry':'化学','physics':'物理','it':'信息科技','pe':'体育与健康','labor':'劳动','practice':'综合实践活动','english':'英语','arts':'艺术','history':'历史'})[id.split('.')[0]]):subject,id);
      seen.add(id);
    }
  }
  const d=context.window.humanities.find(x=>x.name==='geography');
  for(const [id,t] of Object.entries({...d.tasks,...d.more}))if(!/\.r889\./.test(id)){
    titles.add(t.title);
    for(const q of t.pair)prompts.add(q.prompt);
  }
  for(const [rows,bank,key] of [[topics889,labs889,topic889Key]]){
    assert.equal(rows.length,Object.keys(bank).length);
    for(const [n,grade,volume,page,clause,card,title,rule,goal,peer,why] of rows){
      const id=key(n),to='geography.'+peer,t=d.more[id];
      assert(m.examples.has(id)&&t.grade===grade&&t.title===title&&!titles.has(title),id);
      assert.equal(m.owners.get(id),'地理/'+card);
      titles.add(title);
      assert.equal(t.ref,'geography/moe-junior-geography-2025/'+clause);
      const [expectedGrade,printedPage,register,at]=[[7, 7, 1, 8],[7, 8, 2, 8],[7, 21, 4, 9],[7, 22, 5, 9],[7, 23, 71, 50],[7, 26, 6, 10],[7, 24, 7, 10],[7, 25, 90, 10],[7, 55, 10, 11],[7, 36, 63, 20],[7, 79, 69, 20],[7, 80, 69, 20],[7, 41, 84, 57],[7, 42, 84, 57],[7, 61, 28, 14],[7, 73, 29, 14],[7, 105, 75, 52],[8, 34, 40, 16],[8, 41, 72, 50],[8, 43, 40, 16],[8, 51, 41, 16],[8, 52, 41, 16],[8, 55, 67, 20],[8, 7, 74, 52]][n-1];
      assert.equal(t.refs[0][1], [71,84,75,72,74].includes(clause)?'活动示例对照':'学段对照');
      assert.equal(grade,Number(volume[0]),id);
      assert(grade===expectedGrade&&page===printedPage&&clause===register,id);
      assert(d.standards[t.ref][1].endsWith('#page='+(at+3)),id);
      const fig=page+5;
      assert(t.book[1]==='印刷第'+page+'页（国家平台第'+fig+'图）',id);
      assert(['r1','r2','r3'].some(server=>t.book[2].startsWith('https://'+server+'-ndr.ykt.cbern.com.cn/edu_product/esp/assets/'))&&t.book[2].endsWith('/transcode/image/'+fig+'.jpg'),id);
      pages.add(t.book[2]);clauses.add(t.ref);
      assert(d.standards[t.ref][3].filter(x=>x===id).length===1,id);
      assert(m.byKey.get(t.card).details.some(x=>x.topic===id&&x.rule===rule&&x.page>0),id);
      for(const [a,b] of [[id,to],[to,id]])assert(m.relations.get(m.owners.get(a)).some(x=>x.start===a&&x.example===b&&x.why&&x.to===m.owners.get(b)),a);
      const qs=m.exercises(m.examples.get(id));
      assert.equal(qs.length,2);
      for(const [i,q] of qs.entries()){
        assert(q.id===id+(i?'.transfer':'.basic')&&q.prompt&&!prompts.has(q.prompt)&&q.feedback&&q.hint,q.id);
        assert.equal(new Set(q.options).size,3);
        assert.equal(q.answer.slice(4),q.options['ABC'.indexOf(q.answer[0])]);
        prompts.add(q.prompt);
      }
    }
  }
  console.log('R889',seen.size,'individual models,',topics889.length,'new topics,',pages.size,'source pages,',clauses.size,'stage references');
}
if(context.window.capture.r890){
  const {topics890,labs890,topic890Key,human890Labs,math890Labs}=context.window.capture.r890;
  const seen=new Set(),models=new Set(),prompts=new Set(),titles=new Set(),pages=new Set(),clauses=new Set();
  for(const [bank,subject,total] of [[human890Labs,'情境',250],[math890Labs,'情境',85],[labs890,'情境',48]]){
    assert.equal(Object.keys(bank).length,total);
    for(const [id,entry] of Object.entries(bank)){
      assert(!seen.has(id)&&entry.title&&entry.model&&typeof entry.run==='function',id);
      assert(!models.has(entry.model),entry.model);models.add(entry.model);
      assert(w.has(id)&&w.focused(id),id);
      assert.equal(m.byKey.get(m.owners.get(id))?.subject,subject==='情境'?(({'math':'数学','biology':'生物','geography':'地理','civics':'道德与法治','science':'科学','chemistry':'化学','physics':'物理','it':'信息科技','pe':'体育与健康','labor':'劳动','practice':'综合实践活动','english':'英语','arts':'艺术','history':'历史'})[id.split('.')[0]]):subject,id);
      seen.add(id);
    }
  }
  const d=data.courses.find(x=>x.name==='pe');
  for(const [id,t] of Object.entries({...d.tasks,...d.more}))if(!/\.r890\./.test(id)){
    titles.add(t.title);
    for(const q of t.pair)prompts.add(q.prompt);
  }
  for(const [rows,bank,key] of [[topics890,labs890,topic890Key]]){
    assert.equal(rows.length,Object.keys(bank).length);
    for(const [n,grade,volume,page,clause,card,title,rule,goal,peer,why] of rows){
      const id=key(n),to='pe.'+peer,t=d.more[id];
      assert(m.examples.has(id)&&t.grade===grade&&t.title===title&&!titles.has(title),id);
      assert.equal(m.owners.get(id),'体育与健康/'+card);
      titles.add(title);
      assert.equal(t.ref,'physical-education/moe-pe-health-2025/'+clause);
      const [scheduled,anchor,figure,register,printed,sourceGrade,location]=[
        [1, 54, 59, 4, 12, 1, 0],
        [1, 57, 62, 71, 12, 1, 0],
        [1, 13, 20, 5, 12, null, 1],
        [2, 35, 40, 94, 107, 2, 2],
        [2, 39, 44, 559, 9, 2, 2],
        [2, 38, 43, 560, 9, 2, 2],
        [3, 34, 41, 162, 29, null, 3],
        [3, 31, 38, 149, 28, null, 4],
        [3, 37, 44, 155, 28, null, 5],
        [3, 31, 38, 148, 28, null, 6],
        [4, 43, 48, 134, 105, 4, 7],
        [4, 42, 47, 134, 105, 4, 7],
        [5, 59, 66, 183, 32, null, 4],
        [5, 63, 70, 182, 32, null, 6],
        [5, 58, 65, 180, 31, null, 3],
        [5, 65, 72, 181, 32, null, 5],
        [6, 35, 40, 573, 7, 6, 8],
        [6, 36, 41, 198, 33, 6, 8],
        [6, 38, 43, 199, 33, 6, 8],
        [6, 39, 44, 581, 9, 6, 8],
        [7, 36, 41, 583, 7, 7, 9],
        [7, 37, 42, 430, 60, 7, 9],
        [7, 44, 49, 584, 8, 7, 9],
        [7, 88, 95, 212, 35, null, 10],
        [7, 90, 97, 216, 36, null, 6],
        [7, 96, 103, 216, 36, null, 6],
        [7, 95, 102, 217, 36, null, 4],
        [7, 98, 105, 227, 37, null, 4],
        [7, 91, 98, 218, 36, null, 3],
        [7, 96, 103, 235, 37, null, 5],
        [8, 26, 31, 583, 7, 8, 11],
        [8, 33, 38, 136, 105, 8, 11],
        [8, 34, 39, 215, 36, 8, 11],
        [8, 34, 39, 217, 36, 8, 11],
        [8, 35, 40, 233, 37, 8, 11],
        [8, 93, 100, 217, 36, null, 4],
        [8, 94, 101, 215, 36, null, 5],
        [8, 98, 105, 226, 36, null, 3],
        [8, 94, 101, 216, 36, null, 6],
        [8, 96, 103, 218, 36, null, 3],
        [9, 106, 113, 216, 36, null, 6],
        [9, 108, 115, 217, 36, null, 4],
        [9, 112, 119, 217, 36, null, 4],
        [9, 115, 122, 215, 36, null, 4],
        [9, 106, 113, 214, 35, null, 3],
        [9, 107, 114, 215, 36, null, 5],
        [9, 133, 140, 215, 36, null, 12],
        [9, 144, 151, 227, 37, null, 12]
      ][n-1];
      assert.equal(t.refs[0][1],'水平对照');
      assert.equal(t.bookGrade,sourceGrade,id);
      assert.equal(t.scheduledGrade,scheduled,id);
      assert.equal(grade,scheduled,id);
      assert.equal(page,anchor,id);
      assert.equal(clause,register,id);
      if(sourceGrade===null)assert(t.note.includes('学习页年级')&&t.book[0].includes('教师'),id);
      const level='水平'+'一二三四'[grade<=2?0:grade<=4?1:grade<=6?2:3];
      assert.equal(t.level,level,id);
      assert(d.standards[t.ref][0].startsWith(level+' · '),id);
      assert(d.standards[t.ref][1].endsWith('#page='+(printed+3)),id);
      const fig=figure;
      assert(t.book[1]==='印刷第'+page+'页（国家平台第'+fig+'图）',id);
      const sources=[
        'https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/282c8a4c-66b6-908c-1fae-114312e5421c.t/zh-CN/1754905660024/transcode/image',
        'https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/49781dd8-a3fe-cea7-03b4-1f7a40981502.t/zh-CN/1772437063283/transcode/image',
        'https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/thematic_course/b5a8e8f4-30e8-f2b1-fac5-8578755886c1.t/zh-CN/1755147126510/transcode/image',
        'https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/6ab795b9-2ebe-7c8d-127a-5ed215232a9a.t/zh-CN/1725451865215/transcode/image',
        'https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/ad6540b0-fa57-ece5-e40a-9a92c692c4ff.t/zh-CN/1754905660996/transcode/image',
        'https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/d9bce3ae-f4d9-1540-25e0-5630cd54d31e.t/zh-CN/1725451867228/transcode/image',
        'https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/9c23702c-b53f-d87c-eb29-26e26ba6e7ef.t/zh-CN/1754905661915/transcode/image',
        'https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/bf729bf1-560b-6352-08ba-025588bfb2a1.t/zh-CN/1787733895365/transcode/image',
        'https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/f862b68f-fbfc-90d1-e6f7-ab93f48513b0.t/zh-CN/1754905628320/transcode/image',
        'https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/ad768586-8c18-79a4-8192-26c00b302c69.t/zh-CN/1754905627437/transcode/image',
        'https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/9c23702c-b53f-d87c-eb29-26e26ba6e7ef.t/zh-CN/1754905661915/transcode/image',
        'https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/thematic_course/6a8a4a6a-fa93-6177-6f92-0e81d798da36.t/zh-CN/1755147435262/transcode/image',
        'https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/3601957f-70c9-9d43-45ce-826f49b25197.t/zh-CN/1725451869561/transcode/image'
      ];
      assert.equal(t.book[2],sources[location]+'/'+fig+'.jpg',id);
      pages.add(t.book[2]);clauses.add(t.ref);
      assert(d.standards[t.ref][3].filter(x=>x===id).length===1,id);
      assert(m.byKey.get(t.card).details.some(x=>x.topic===id&&x.rule===rule&&x.page>0),id);
      for(const [a,b] of [[id,to],[to,id]])assert(m.relations.get(m.owners.get(a)).some(x=>x.start===a&&x.example===b&&x.why&&x.to===m.owners.get(b)),a);
      const qs=m.exercises(m.examples.get(id));
      assert.equal(qs.length,2);
      for(const [i,q] of qs.entries()){
        assert(q.id===id+(i?'.transfer':'.basic')&&q.prompt&&!prompts.has(q.prompt)&&q.feedback&&q.hint,q.id);
        assert.equal(new Set(q.options).size,3);
        assert.equal(q.answer.slice(4),q.options['ABC'.indexOf(q.answer[0])]);
        prompts.add(q.prompt);
      }
    }
  }
  console.log('R890',seen.size,'individual models,',topics890.length,'new topics,',pages.size,'source pages,',clauses.size,'stage references');
}
if(context.window.capture.r891){
  const {topics891,labs891,topic891Key,stats891Labs,quantity891Labs}=context.window.capture.r891;
  const starts=topics891.filter(([,g])=>g<=2);
  assert.equal(starts.length,12);
  assert.equal(new Set(topics891.map(([,g])=>g)).size,9);
  assert.equal(new Set(topics891.map(([,g,v])=>v)).size,17);
  const seen=new Set(),models=new Set(),prompts=new Set(),titles=new Set(),pages=new Set(),clauses=new Set();
  for(const [bank,subject,total] of [[stats891Labs,'情境',116],[quantity891Labs,'情境',82],[labs891,'情境',91]]){
    assert.equal(Object.keys(bank).length,total);
    for(const [id,entry] of Object.entries(bank)){
      assert(!seen.has(id)&&entry.title&&entry.model&&typeof entry.run==='function',id);
      assert(!models.has(entry.model),entry.model);models.add(entry.model);
      assert(w.has(id)&&w.focused(id),id);
      assert.equal(m.byKey.get(m.owners.get(id))?.subject,subject==='情境'?(({'math':'数学','biology':'生物','geography':'地理','civics':'道德与法治','science':'科学','chemistry':'化学','physics':'物理','it':'信息科技','pe':'体育与健康','labor':'劳动','practice':'综合实践活动','english':'英语','arts':'艺术','history':'历史'})[id.split('.')[0]]):subject,id);
      seen.add(id);
    }
  }
  const d=context.window.studyData.find(x=>x.name==='english');
  for(const [id,t] of Object.entries({...d.tasks,...d.more}))if(!/\.r891\./.test(id)){
    titles.add(t.title);
    for(const q of t.pair)prompts.add(q.prompt);
  }
  for(const [rows,bank,key] of [[topics891,labs891,topic891Key]]){
    assert.equal(rows.length,Object.keys(bank).length);
    for(const [n,grade,volume,page,clause,card,title,rule,goal,peer,why] of rows){
      const id=key(n),to='english.'+peer,t=d.more[id];
      assert(m.examples.has(id)&&t.grade===grade&&t.title===title&&!titles.has(title),id);
      assert.equal(m.owners.get(id),'英语/'+card);
      titles.add(title);
      assert.equal(t.bookGrade,grade,id);
      assert.equal(t.scheduledGrade,grade,id);
      assert.equal(grade,Number(volume[0]),id);
      const fig=page+(grade<3?(volume.endsWith('a')?5:4):volume==='5b'?6:grade<7?5:9);
      if(grade<=2){
        assert.equal(t.ref,null,id);
        assert.equal(t.refs.length,0,id);
        assert.equal(t.status,'课堂观察',id);
        assert.equal(t.level,'预备级',id);
        assert.equal(grades.lessons[id].usage,'课堂观察',id);
        assert(t.book[1].includes(clause)&&t.book[2].includes('TapXWorld/ChinaTextbook/b35804d'),id);
        assert(t.readings[0][1].endsWith('W020220420582343217634.pdf#page=14'),id);
        assert(m.exercises(m.examples.get(id)).every(q=>q.label.startsWith('听说活动')),id);
      }else{
        assert.equal(t.ref,'english/en-comp-2025/'+clause);
        const text=d.standards[t.ref][0],appendix=text.startsWith('附录 4 ');
        assert.equal(t.refs[0][1],appendix?'语法附录对照':'学段对照');
        const level=grade<=4?'一级':grade<=6?'二级':'三级';
        assert(appendix||text.startsWith(level+' '),id);
        assert.equal(t.level,level,id);
        assert(d.standards[t.ref][3].filter(x=>x===id).length===1,id);
        clauses.add(t.ref);
      }
      assert(t.book[1].endsWith('印刷第'+page+'页（PDF 第'+fig+'页）'),id);
      assert(t.book[2].startsWith('https://')&&t.book[2].endsWith('#page='+fig),id);
      pages.add(t.book[2]);
      for(const row of t.readings||[])if(!row[0].includes('课程方案'))pages.add(row[1]);
      assert(m.byKey.get(t.card).details.some(x=>x.topic===id&&x.rule===rule&&x.title===title&&
        (grade<=2?!x.ref:x.page===Number(d.standards[t.ref][1].split("#page=")[1])-3&&x.page>0)),id);
      for(const [a,b] of [[id,to],[to,id]])assert(m.relations.get(m.owners.get(a)).some(x=>x.start===a&&x.example===b&&x.why&&x.to===m.owners.get(b)),a);
      const qs=m.exercises(m.examples.get(id));
      assert.equal(qs.length,2);
      for(const [i,q] of qs.entries()){
        assert(q.id===id+(i?'.transfer':'.basic')&&q.prompt&&!prompts.has(q.prompt)&&q.feedback&&q.hint,q.id);
        assert.equal(new Set(q.options).size,3);
        assert.equal(q.answer.slice(4),q.options['ABC'.indexOf(q.answer[0])]);
        prompts.add(q.prompt);
      }
    }
  }
  console.log('R891',seen.size,'individual models,',topics891.length,'new topics,',pages.size,'source pages,',clauses.size,'stage references');
}
if(context.window.capture.r892){
  const {topics892,labs892,topic892Key,lingua892Labs,inquiry892Labs,focus892Labs,comparisons892}=context.window.capture.r892;
  const seen=new Set(),models=new Set(),prompts=new Set(),titles=new Set(),pages=new Set(),clauses=new Set();
  for(const [bank,subject,total] of [[lingua892Labs,'情境',223],[inquiry892Labs,'情境',170],[focus892Labs,'情境',14],[labs892,'情境',64]]){
    assert.equal(Object.keys(bank).length,total);
    for(const [id,entry] of Object.entries(bank)){
      assert(!seen.has(id)&&entry.title&&entry.model&&typeof entry.run==='function',id);
      assert(!models.has(entry.model),entry.model);models.add(entry.model);
      assert(w.has(id)&&w.focused(id),id);
      assert.equal(m.byKey.get(m.owners.get(id))?.subject,subject==='情境'?(({'math':'数学','biology':'生物','geography':'地理','civics':'道德与法治','science':'科学','chemistry':'化学','physics':'物理','it':'信息科技','pe':'体育与健康','labor':'劳动','practice':'综合实践活动','english':'英语','arts':'艺术','history':'历史'})[id.split('.')[0]]):subject,id);
      seen.add(id);
    }
  }
  // Confirm both routes and both worked examples in each comparison.
  const curated=new Set(), endpoints=new Set();
  let cross=0;
  for(const [from,to,why,a,b,kind] of comparisons892){
    assert.equal(kind,'compare');
    assert(why&&why.length>=15&&from!==to&&a!==b);
    assert.equal(m.owners.get(a),from);
    assert.equal(m.owners.get(b),to);
    const pair=[from,to].sort().join('|');
    assert(!curated.has(pair),pair);
    curated.add(pair);
    if(m.byKey.get(from).subject!==m.byKey.get(to).subject)cross++;
    for(const [k,t,id,peer] of [[from,to,a,b],[to,from,b,a]]){
      endpoints.add(k);
      assert(!m.byKey.get(k).material&&!id.includes('@'),id);
      assert(m.examples.get(id)[1]>=1&&m.examples.get(id)[1]<=9,id);
      assert(w.has(id)&&w.focused(id),id);
      assert(m.exercises(m.examples.get(id)).length>=2,id);
      assert.equal(m.relations.get(k).filter(r=>r.start===id&&r.example===peer&&r.scope===kind&&r.why===why&&r.to===t).length,1,id);
    }
  }
  assert.equal(curated.size,114);
  assert.equal(cross,35);
  assert.equal(endpoints.size,195);
  const inScope=id=>id&&!id.includes('@')&&m.examples.has(id)&&m.examples.get(id)[1]>=1&&m.examples.get(id)[1]<=9;
  const scopedCards=new Set([...m.owners].filter(([id,k])=>inScope(id)&&!m.byKey.get(k).material).map(([,k])=>k));
  for(const k of scopedCards){
    const links=m.relations.get(k).filter(r=>r.to!==k&&scopedCards.has(r.to)&&inScope(r.start)&&inScope(r.example)&&r.why);
    assert(links.length,k+' has no grade 1–9 comparison');
  }
  console.log('R892 comparisons',curated.size,'cross-subject',cross,'linked grade 1–9 cards',scopedCards.size);
  const d=context.window.studyData.find(x=>x.name==='physics');
  for(const [id,t] of Object.entries({...d.tasks,...d.more}))if(!/\.r892\./.test(id)){
    titles.add(t.title);
    for(const q of t.pair)prompts.add(q.prompt);
  }
  for(const [rows,bank,key] of [[topics892,labs892,topic892Key]]){
    assert.equal(rows.length,Object.keys(bank).length);
    for(const [n,grade,volume,page,clause,card,title,rule,goal,peer,why] of rows){
      const id=key(n),to='physics.'+peer,t=d.more[id];
      assert(m.examples.has(id)&&t.grade===grade&&t.title===title&&!titles.has(title),id);
      assert.equal(m.owners.get(id),'物理/'+card);
      titles.add(title);
      assert.equal(t.ref,'physics/moe-physics-2025/'+clause);
      const [label,url]=d.standards[t.ref],printed=Number(url.split('#page=')[1])-3;
      assert(label.includes('第'+printed)&&printed>0,id);
      assert.equal(t.level,'第四学段',id);
      assert.equal(grade,Number(volume[1]),id);
      assert([8,9].includes(grade)&&grade===t.bookGrade&&grade===t.scheduledGrade,id);
      const offset={p8a:7,p8b:5,p9a:7}[volume];
      assert(Number.isInteger(offset)&&Number.isInteger(page)&&page>0,id);
      const pos=page+offset;
      assert(t.book[1]==='印刷第'+page+'页（'+'PDF'+'第'+pos+'页）',id);
      assert(t.book[2].startsWith('https://')&&t.book[2].endsWith('#page='+pos),id);
      assert.equal(t.refs[0][1],'学段对照');
      pages.add(t.book[2]);clauses.add(t.ref);
      assert(d.standards[t.ref][3].filter(x=>x===id).length===1,id);
      assert(m.byKey.get(t.card).details.some(x=>x.topic===id&&x.rule===rule&&x.page===Number(d.standards[t.ref][1].split("#page=")[1])-3&&x.page>0),id);
      for(const [a,b] of [[id,to],[to,id]])assert(m.relations.get(m.owners.get(a)).some(x=>x.start===a&&x.example===b&&x.why&&x.to===m.owners.get(b)),a);
      const qs=m.exercises(m.examples.get(id));
      assert.equal(qs.length,2);
      for(const [i,q] of qs.entries()){
        assert(q.id===id+(i?'.transfer':'.basic')&&q.prompt&&!prompts.has(q.prompt)&&q.feedback&&q.hint,q.id);
        assert.equal(new Set(q.options).size,3);
        assert.equal(q.answer.slice(4),q.options['ABC'.indexOf(q.answer[0])]);
        prompts.add(q.prompt);
      }
    }
  }
  console.log('R892',seen.size,'individual models,',topics892.length,'new topics,',pages.size,'source pages,',clauses.size,'stage references');
}
if(context.window.capture.r893){
  const {topics893,labs893,topic893Key,evidence893Labs,mechanism893Labs,bridges893}=context.window.capture.r893;
  const seen=new Set(),models=new Set(),prompts=new Set(),titles=new Set(),pages=new Set(),clauses=new Set();
  for(const [bank,subject,total] of [[evidence893Labs,'情境',188],[mechanism893Labs,'情境',218],[labs893,'情境',56]]){
    assert.equal(Object.keys(bank).length,total);
    for(const [id,entry] of Object.entries(bank)){
      assert(!seen.has(id)&&entry.title&&entry.model&&typeof entry.run==='function',id);
      assert(!models.has(entry.model),entry.model);models.add(entry.model);
      assert(w.has(id)&&w.focused(id),id);
      assert.equal(m.byKey.get(m.owners.get(id))?.subject,subject==='情境'?(({'math':'数学','biology':'生物','geography':'地理','civics':'道德与法治','science':'科学','chemistry':'化学','physics':'物理','it':'信息科技','pe':'体育与健康','labor':'劳动','practice':'综合实践活动','english':'英语','arts':'艺术','history':'历史'})[id.split('.')[0]]):subject,id);
      seen.add(id);
    }
  }
  const sourceIds=new Set(),targetIds=new Set(),reasons=new Set();
  let cross=0;
  for(const [from,to,why,a,b,kind] of bridges893){
    assert.equal(kind,'compare');
    assert(why&&why.length>=15&&!reasons.has(why));
    reasons.add(why);
    assert.equal(m.owners.get(a),from);
    assert.equal(m.owners.get(b),to);
    assert(m.byKey.get(from).material&&!m.byKey.get(to).material,a);
    assert(!sourceIds.has(a)&&!targetIds.has(b),a);
    sourceIds.add(a);targetIds.add(b);
    if(m.byKey.get(from).subject!==m.byKey.get(to).subject)cross++;
    for(const [k,t,id,peer] of [[from,to,a,b],[to,from,b,a]]){
      assert(!id.includes('@')&&m.examples.get(id)[1]>=1&&m.examples.get(id)[1]<=9,id);
      assert(w.has(id)&&w.focused(id),id);
      assert(m.exercises(m.examples.get(id)).length>=2,id);
      assert.equal(m.relations.get(k).filter(r=>r.start===id&&r.example===peer&&r.scope===kind&&r.why===why&&r.to===t).length,1,id);
    }
  }
  assert.equal(sourceIds.size,123);
  assert.equal(cross,64);
  console.log('R893 material comparisons',sourceIds.size,'cross-subject',cross);
  const d=context.window.studyData.find(x=>x.name==='chemistry');
  for(const [id,t] of Object.entries({...d.tasks,...d.more}))if(!/\.r893\./.test(id)){
    titles.add(t.title);
    for(const q of t.pair)prompts.add(q.prompt);
  }
  for(const [rows,bank,key] of [[topics893,labs893,topic893Key]]){
    assert.equal(rows.length,Object.keys(bank).length);
    for(const [n,grade,volume,page,clause,card,title,rule,goal,peer,why] of rows){
      const id=key(n),to='chemistry.'+peer,t=d.more[id];
      assert(m.examples.has(id)&&t.grade===grade&&t.title===title&&!titles.has(title),id);
      assert.equal(m.owners.get(id),'化学/'+card);
      titles.add(title);
      assert.equal(t.ref,'chemistry/moe-chemistry-2025/'+clause);
      const [label,url]=d.standards[t.ref],printed=Number(url.split('#page=')[1])-3;
      assert(label.includes('第'+printed)&&printed>0,id);
      assert.equal(t.level,'第四学段',id);
      assert.equal(grade,Number(volume[1]),id);
      assert([9].includes(grade)&&grade===t.bookGrade&&grade===t.scheduledGrade,id);
      const offset={c9a:8,c9b:8}[volume];
      assert(Number.isInteger(offset)&&Number.isInteger(page)&&page>0,id);
      const pos=page+offset;
      assert(t.book[1]==='印刷第'+page+'页（'+'PDF'+'第'+pos+'页）',id);
      assert(t.book[2].startsWith('https://')&&t.book[2].endsWith('#page='+pos),id);
      assert.equal(t.refs[0][1],'学段对照');
      pages.add(t.book[2]);clauses.add(t.ref);
      assert(d.standards[t.ref][3].filter(x=>x===id).length===1,id);
      assert(m.byKey.get(t.card).details.some(x=>x.topic===id&&x.rule===rule&&x.page===Number(d.standards[t.ref][1].split("#page=")[1])-3&&x.page>0),id);
      for(const [a,b] of [[id,to],[to,id]])assert(m.relations.get(m.owners.get(a)).some(x=>x.start===a&&x.example===b&&x.why&&x.to===m.owners.get(b)),a);
      const qs=m.exercises(m.examples.get(id));
      assert.equal(qs.length,2);
      for(const [i,q] of qs.entries()){
        assert(q.id===id+(i?'.transfer':'.basic')&&q.prompt&&!prompts.has(q.prompt)&&q.feedback&&q.hint,q.id);
        assert.equal(new Set(q.options).size,3);
        assert.equal(q.answer.slice(4),q.options['ABC'.indexOf(q.answer[0])]);
        prompts.add(q.prompt);
      }
    }
  }
  console.log('R893',seen.size,'individual models,',topics893.length,'new topics,',pages.size,'source pages,',clauses.size,'stage references');
}
if(context.window.capture.r894){
  const {topics894,labs894,topic894Key,passage894Labs,explorer894Labs,recordLabs894,pairs894,recoveredKey894,bridges894}=context.window.capture.r894;
  const seen=new Set(),models=new Set(),prompts=new Set(),titles=new Set(),pages=new Set(),clauses=new Set();
  for(const [bank,subject,total] of [[passage894Labs,'情境',177],[explorer894Labs,'情境',228],[recordLabs894,'情境',11],[labs894,'情境',54]]){
    assert.equal(Object.keys(bank).length,total);
    for(const [id,entry] of Object.entries(bank)){
      assert(!seen.has(id)&&entry.title&&entry.model&&typeof entry.run==='function',id);
      assert(!models.has(entry.model),entry.model);models.add(entry.model);
      assert(w.has(id)&&w.focused(id),id);
      assert.equal(m.byKey.get(m.owners.get(id))?.subject,subject==='情境'?(({'math':'数学','biology':'生物','geography':'地理','civics':'道德与法治','science':'科学','chemistry':'化学','physics':'物理','it':'信息科技','pe':'体育与健康','labor':'劳动','practice':'综合实践活动','english':'英语','arts':'艺术','history':'历史'})[id.split('.')[0]]):subject,id);
      seen.add(id);
    }
  }
  {
    const phy=context.window.studyData.find(c=>c.name==='physics');
    const original=name=>JSON.parse(fs.readFileSync(path.join(root,'content',name,'physics.json'),'utf8'));
    const bank=new Map(original('subjects').questions.map(q=>[q.id,q]));
    const refs=original('standards')['moe-physics-2025'];
    const codes=new Set(),lookups=new Set(),answers=new Set();
    for(const [i,[parent,entries,used,raw]] of pairs894.entries()){
      const id=used||recoveredKey894(i);
      const t=phy.more[id],ex=m.examples.get(id);
      assert(t&&ex&&t.book?.[2],id);
      assert.equal(m.owners.get(id),t.card);
      assert(used||Object.hasOwn(recordLabs894,id),id);
      const qs=m.exercises(ex);
      assert.equal(qs.length,2);
      for(const [j,q] of qs.entries()){
        assert.equal(q.id,used?raw[j]:raw[j][0]);
        assert(!answers.has(q.id),q.id);
        answers.add(q.id);
        const source=bank.get(q.id);
        assert.equal(source.topic,parent);
        assert.equal(source.transfer,j===1);
        assert.equal(q.prompt,source.prompt);
        assert.deepEqual([...q.options],source.options);
        assert.equal(q.answer.slice(4),source.options[source.correct]);
        assert.equal(q.feedback,source.feedback);
        for(const n of entries)assert(refs[n].questions.includes(q.id),q.id);
      }
      for(const n of entries){
        const ref='physics/moe-physics-2025/'+n;
        const [, , ,linked]=phy.standards[ref];
        assert(!linked.includes(parent)&&linked.filter(k=>k===id).length===1,ref);
        assert(t.refs.some(([k,scope])=>k===ref&&scope==='两题'),ref);
        codes.add(n);lookups.add(id+"#"+n);
      }
    }
    assert.equal(codes.size,13);assert.equal(lookups.size,15);
    assert.equal(answers.size,24);
    assert.equal(phy.tasks[pairs894[0][0]].card,'物理/平面镜成像');
    assert.equal(phy.more[recoveredKey894(2)].card,'物理/透镜成像');
    console.log('R894 recovered physics lookups',lookups.size,'original questions',answers.size);
  }
  const sourceIds=new Set(),targetIds=new Set(),reasons=new Set();
  let cross=0;
  for(const [from,to,why,a,b,kind] of bridges894){
    assert.equal(kind,'compare');
    assert(why&&why.length>=15&&!reasons.has(why));
    reasons.add(why);
    assert.equal(m.owners.get(a),from);
    assert.equal(m.owners.get(b),to);
    assert(m.byKey.get(from).material&&!m.byKey.get(to).material,a);
    assert(!sourceIds.has(a)&&!targetIds.has(b),a);
    assert(m.examples.get(a)[1]>=m.examples.get(b)[1],a);
    sourceIds.add(a);targetIds.add(b);
    if(m.byKey.get(from).subject!==m.byKey.get(to).subject)cross++;
    for(const [k,t,id,peer] of [[from,to,a,b],[to,from,b,a]]){
      assert(!id.includes('@')&&m.examples.get(id)[1]>=1&&m.examples.get(id)[1]<=9,id);
      assert(w.has(id)&&w.focused(id),id);
      assert(m.exercises(m.examples.get(id)).length>=2,id);
      assert.equal(m.relations.get(k).filter(r=>r.start===id&&r.example===peer&&r.scope===kind&&r.why===why&&r.to===t).length,1,id);
    }
  }
  assert.equal(sourceIds.size,184);
  assert.equal(cross,104);
  console.log('R894 material comparisons',sourceIds.size,'cross-subject',cross);
  const d=context.window.humanities.find(x=>x.name==='history');
  for(const [id,t] of Object.entries({...d.tasks,...d.more}))if(!/\.r894\./.test(id)){
    titles.add(t.title);
    for(const q of t.pair)prompts.add(q.prompt);
  }
  for(const [rows,bank,key] of [[topics894,labs894,topic894Key]]){
    assert.equal(rows.length,Object.keys(bank).length);
    for(const [n,grade,volume,page,clause,card,title,rule,goal,peer,why] of rows){
      const id=key(n),to='history.'+peer,t=d.more[id];
      assert(m.examples.has(id)&&t.grade===grade&&t.title===title&&!titles.has(title),id);
      assert.equal(m.owners.get(id),'历史/'+card);
      titles.add(title);
      assert.equal(t.ref,'history/moe-junior-history-2025/'+clause);
      const [label,url]=d.standards[t.ref],printed=Number(url.split('#page=')[1])-3;
      assert(label&&printed>0,id);
      assert.equal(t.level,'第四学段',id);
      assert.equal(grade,Number(volume[1]),id);
      assert([7,8,9].includes(grade)&&grade===t.bookGrade&&grade===t.scheduledGrade,id);
      const offset={h7a:5,h7b:5,h8a:5,h8b:5,h9a:5,h9b:5}[volume];
      assert(Number.isInteger(offset)&&Number.isInteger(page)&&page>0,id);
      const pos=page+offset;
      assert(t.book[1]==='印刷第'+page+'页（'+'PDF'+'第'+pos+'页）',id);
      assert(t.book[2].startsWith('https://')&&t.book[2].endsWith('#page='+pos),id);
      assert.equal(t.refs[0][1],'学段对照');
      pages.add(t.book[2]);clauses.add(t.ref);
      assert(d.standards[t.ref][3].filter(x=>x===id).length===1,id);
      assert(m.byKey.get(t.card).details.some(x=>x.topic===id&&x.rule===rule&&x.page===Number(d.standards[t.ref][1].split("#page=")[1])-3&&x.page>0),id);
      for(const [a,b] of [[id,to],[to,id]])assert(m.relations.get(m.owners.get(a)).some(x=>x.start===a&&x.example===b&&x.why&&x.to===m.owners.get(b)),a);
      const qs=m.exercises(m.examples.get(id));
      assert.equal(qs.length,2);
      for(const [i,q] of qs.entries()){
        assert(q.id===id+(i?'.transfer':'.basic')&&q.prompt&&!prompts.has(q.prompt)&&q.feedback&&q.hint,q.id);
        assert.equal(new Set(q.options).size,3);
        assert.equal(q.answer.slice(4),q.options['ABC'.indexOf(q.answer[0])]);
        prompts.add(q.prompt);
      }
    }
  }
  console.log('R894',seen.size,'individual models,',topics894.length,'new topics,',pages.size,'source pages,',clauses.size,'stage references');
}
if(context.window.capture.r895){
  const {topics895,labs895,topic895Key,narrative895Labs,field895Labs,recordLabs895,pairs895,additional895,recoveredKey895,bridges895}=context.window.capture.r895;
  const seen=new Set(),models=new Set(),prompts=new Set(),titles=new Set(),pages=new Set(),clauses=new Set();
  for(const [bank,subject,total] of [[narrative895Labs,'情境',224],[field895Labs,'情境',230],[recordLabs895,'情境',21],[labs895,'情境',52]]){
    assert.equal(Object.keys(bank).length,total);
    for(const [id,entry] of Object.entries(bank)){
      assert(!seen.has(id)&&entry.title&&entry.model&&typeof entry.run==='function',id);
      assert(!models.has(entry.model),entry.model);models.add(entry.model);
      assert(w.has(id)&&w.focused(id),id);
      assert.equal(m.byKey.get(m.owners.get(id))?.subject,subject==='情境'?(({'math':'数学','biology':'生物','geography':'地理','civics':'道德与法治','science':'科学','chemistry':'化学','physics':'物理','it':'信息科技','pe':'体育与健康','labor':'劳动','practice':'综合实践活动','english':'英语','arts':'艺术','history':'历史'})[id.split('.')[0]]):subject,id);
      seen.add(id);
    }
  }
  {
    const chemistry=context.window.studyData.find(c=>c.name==='chemistry');
    const original=name=>JSON.parse(fs.readFileSync(path.join(root,'content',name,'chemistry.json'),'utf8'));
    const bank=new Map(original('subjects').questions.map(q=>[q.id,q]));
    const refs=original('standards')['moe-chemistry-2025'];
    const codes=new Set(),lookups=new Set(),answers=new Set();
    for(const [i,[parent,n,pair]] of pairs895.entries()){
      const id=recoveredKey895(i),item=chemistry.more[id];
      assert(item&&item.book?.[2]&&Object.hasOwn(recordLabs895,id),id);
      assert.equal(m.owners.get(id),item.card);
      const qs=m.exercises(m.examples.get(id));
      assert.equal(qs.length,2);
      const extra=additional895.filter(([j])=>j===i).map(([,row])=>row);
      const direct=refs[n].questions.filter(q=>bank.get(q)?.topic===parent);
      assert.deepEqual([...pair,...extra].map(row=>row[0]).sort(),direct.sort());
      for(const [j,[key,prompt,options,answer,hint,feedback]] of [...pair,...extra].entries()){
        const q=bank.get(key);
        assert(!answers.has(key)&&q.topic===parent&&q.type==='choice',key);
        answers.add(key);
        assert.equal(q.transfer,j===1);
        assert.equal(prompt,q.prompt);
        assert.deepEqual([...options],q.options);
        assert.equal(answer,q.correct);
        assert.equal(hint,q.hint);
        assert.equal(feedback,q.feedback);
        if(j>1)continue;
        assert.equal(qs[j].id,key);
        assert.equal(qs[j].prompt,prompt);
        assert.deepEqual([...qs[j].options],q.options);
        assert.equal(qs[j].answer.slice(4),options[answer]);
        assert.equal(qs[j].feedback,feedback);
      }
      const ref='chemistry/moe-chemistry-2025/'+n;
      const [, , ,linked]=chemistry.standards[ref];
      assert(!linked.includes(parent)&&linked.filter(k=>k===id).length===1,ref);
      assert(item.refs.some(([k,scope])=>k===ref&&scope==='两题'),ref);
      codes.add(n);lookups.add(id+'#'+n);
    }
    assert.equal(codes.size,17);
    assert.equal(lookups.size,21);
    assert.equal(answers.size,44);
    assert.equal(additional895.length,2);
    console.log('R895 chemistry lookups',lookups.size,'original questions',answers.size,'including 2 for ungraded practice');
  }
  const sourceIds=new Set(),targetIds=new Set(),reasons=new Set();
  let cross=0;
  for(const [from,to,why,a,b,kind] of bridges895){
    assert.equal(kind,'compare');
    assert(why&&why.length>=15&&!reasons.has(why));
    reasons.add(why);
    assert.equal(m.owners.get(a),from);
    assert.equal(m.owners.get(b),to);
    assert(m.byKey.get(from).material&&!m.byKey.get(to).material,a);
    assert(!sourceIds.has(a)&&!targetIds.has(b),a);
    assert(m.examples.get(a)[1]>=m.examples.get(b)[1],a);
    sourceIds.add(a);targetIds.add(b);
    if(m.byKey.get(from).subject!==m.byKey.get(to).subject)cross++;
    for(const [k,t,id,peer] of [[from,to,a,b],[to,from,b,a]]){
      assert(!id.includes('@')&&m.examples.get(id)[1]>=1&&m.examples.get(id)[1]<=9,id);
      assert(w.has(id)&&w.focused(id),id);
      assert(m.exercises(m.examples.get(id)).length>=2,id);
      assert.equal(m.relations.get(k).filter(r=>r.start===id&&r.example===peer&&r.scope===kind&&r.why===why&&r.to===t).length,1,id);
    }
  }
  assert.equal(sourceIds.size,170);
  assert.equal(cross,60);
  console.log('R895 material comparisons',sourceIds.size,'cross-subject',cross);
  const d=context.window.humanities.find(x=>x.name==='civics');
  for(const [id,t] of Object.entries({...d.tasks,...d.more}))if(!/\.r895\./.test(id)){
    titles.add(t.title);
    for(const q of t.pair)prompts.add(q.prompt);
  }
  for(const [rows,bank,key] of [[topics895,labs895,topic895Key]]){
    assert.equal(rows.length,Object.keys(bank).length);
    for(const [n,grade,volume,page,clause,card,title,rule,goal,peer,why] of rows){
      const id=key(n),to='civics.'+peer,t=d.more[id];
      assert(m.examples.has(id)&&t.grade===grade&&t.title===title&&!titles.has(title),id);
      assert.equal(m.owners.get(id),'道德与法治/'+card);
      titles.add(title);
      assert.equal(t.ref,'civics/moe-civics-2025/'+clause);
      const [label,url]=d.standards[t.ref],printed=Number(url.split('#page=')[1])-3;
      assert(label&&printed>0,id);
      assert.equal(t.level,'第'+'一二三四'[Math.min(3,Math.floor((grade-1)/2))]+'学段',id);
      assert.equal(grade,Number(volume[1]),id);assert(label.startsWith(t.level),id);
      assert(grade>=1&&grade<=9&&grade===t.bookGrade&&grade===t.scheduledGrade,id);
      const offset={c1a:5,c1b:5,c2a:5,c2b:5,c3a:5,c3b:5,c4a:5,c4b:5,c5a:5,c5b:5,c6a:5,c6b:5,c7a:7,c8a:7,c9a:7}[volume];
      assert(Number.isInteger(offset)&&Number.isInteger(page)&&page>0,id);
      const pos=page+offset;
      assert(t.book[1]==='印刷第'+page+'页（'+'PDF'+'第'+pos+'页）',id);
      assert(t.book[2].startsWith('https://')&&t.book[2].endsWith('#page='+pos),id);
      assert.equal(t.refs[0][1],'学段对照');
      pages.add(t.book[2]);clauses.add(t.ref);
      assert(d.standards[t.ref][3].filter(x=>x===id).length===1,id);
      assert(m.byKey.get(t.card).details.some(x=>x.topic===id&&x.rule===rule&&x.page===Number(d.standards[t.ref][1].split("#page=")[1])-3&&x.page>0),id);
      for(const [a,b] of [[id,to],[to,id]])assert(m.relations.get(m.owners.get(a)).some(x=>x.start===a&&x.example===b&&x.why&&x.to===m.owners.get(b)),a);
      const qs=m.exercises(m.examples.get(id));
      assert.equal(qs.length,2);
      for(const [i,q] of qs.entries()){
        assert(q.id===id+(i?'.transfer':'.basic')&&q.prompt&&!prompts.has(q.prompt)&&q.feedback&&q.hint,q.id);
        assert.equal(new Set(q.options).size,3);
        assert.equal(q.answer.slice(4),q.options['ABC'.indexOf(q.answer[0])]);
        prompts.add(q.prompt);
      }
    }
  }
  console.log('R895',seen.size,'individual models,',topics895.length,'new topics,',pages.size,'source pages,',clauses.size,'stage references');
}
if(context.window.capture.r896){
  const {topics896,labs896,topic896Key,source896Labs,horizon896Labs,recordLabs896,pairs896,additional896,recoveredKey896,bridges896}=context.window.capture.r896;
  const seen=new Set(),models=new Set(),prompts=new Set(),titles=new Set(),pages=new Set(),clauses=new Set();
  for(const [bank,subject,total] of [[source896Labs,'情境',205],[horizon896Labs,'情境',220],[recordLabs896,'情境',8],[labs896,'情境',48]]){
    assert.equal(Object.keys(bank).length,total);
    for(const [id,entry] of Object.entries(bank)){
      assert(!seen.has(id)&&entry.title&&entry.model&&typeof entry.run==='function',id);
      assert(!models.has(entry.model),entry.model);models.add(entry.model);
      assert(w.has(id)&&w.focused(id),id);
      assert.equal(m.byKey.get(m.owners.get(id))?.subject,subject==='情境'?(({'math':'数学','biology':'生物','geography':'地理','civics':'道德与法治','science':'科学','chemistry':'化学','physics':'物理','it':'信息科技','pe':'体育与健康','labor':'劳动','practice':'综合实践活动','english':'英语','arts':'艺术','history':'历史'})[id.split('.')[0]]):subject,id);
      seen.add(id);
    }
  }
  {
    const course=context.window.studyData.find(c=>c.name==='biology');
    const original=name=>JSON.parse(fs.readFileSync(path.join(root,'content',name,'biology.json'),'utf8'));
    const bank=new Map(original('subjects').questions.map(q=>[q.id,q]));
    const refs=original('standards')['moe-biology-2025'];
    const codes=new Set(),lookups=new Set(),answers=new Set(),covered=new Set();
    let direct=0,shared=0,routes=0;
    for(const [i,[parent,targets,pair,book,serial,separate]] of pairs896.entries()){
      const id=recoveredKey896(i),item=course.more[id],peer=course.tasks[parent];
      assert(item&&item.book?.[2]&&peer,id);
      assert.equal(Object.hasOwn(recordLabs896,id),separate,id);
      assert.equal(m.owners.get(id),item.card);
      assert.equal(peer.title,item.title.replace(/ · 加练 \d+$/,''),id);
      assert.equal(peer.grade,item.grade,id);
      assert.equal(peer.goal,item.goal,id);
      assert.equal(m.owners.get(parent),item.card,id);
      assert(w.focused(parent),id);
      if(separate)direct++;
      else{assert(id.startsWith(parent+'@'),id);shared++}
      const qs=m.exercises(m.examples.get(id));
      assert.equal(qs.length,2);
      const extra=additional896.filter(([j])=>j===i).map(([,row])=>row);
      assert(!extra.length||separate,id);
      for(const [j,[key,prompt,options,answer,hint,feedback,unit,tolerance,figure]] of [...pair,...extra].entries()){
        const q=bank.get(key);
        assert(!answers.has(key)&&q.topic===parent,key);
        answers.add(key);
        if(j<2)assert.equal(Boolean(q.transfer),j===1,key);
        assert.equal(prompt,q.prompt);
        assert.equal(hint,q.hint);
        assert.equal(feedback,q.feedback);
        assert(targets.some(([n])=>refs[n].questions.includes(key)),key);
        if(q.type==='number'){
          assert.equal(answer,q.value);
          assert.equal(unit,q.unit);assert.equal(tolerance,q.tolerance);
          assert.equal(JSON.stringify(figure),JSON.stringify(q.figure));
          assert.equal(qs[j].value,q.value);assert.equal(qs[j].caption,q.figure.caption);
          assert(qs[j].image.startsWith('data:image/svg+xml'),key);
        }else{
          assert.equal(q.type,'choice');
          assert.deepEqual([...options],q.options);
          assert.equal(answer,q.correct);
          if(j<2){
            assert.deepEqual([...qs[j].options],q.options);
            assert.equal(qs[j].answer.slice(4),options[answer]);
          }
        }
        if(j<2){
          assert.equal(qs[j].id,key);
          assert.equal(qs[j].prompt,prompt);
          assert.equal(qs[j].feedback,feedback);
        }
      }
      for(const [n,kind] of targets){
        const ref='biology/moe-biology-2025/'+n,linked=course.standards[ref][3];
        assert(!linked.includes(parent)&&linked.filter(k=>k===id).length===1,ref);
        const hits=pair.map(row=>refs[n].questions.includes(row[0]));
        assert(hits[0]||hits[1],id);
        assert.equal(kind,hits[0]&&hits[1]?'两题':hits[0]?'基础题':'迁移题',id);
        assert(item.refs.some(([k,scope])=>k===ref&&scope===kind),ref);
        for(const key of refs[n].questions)if(bank.get(key)?.topic===parent)covered.add(key);
        codes.add(n);lookups.add(parent+'#'+n);routes++;
      }
    }
    assert.deepEqual(covered,answers);
    assert.deepEqual([codes.size,lookups.size,routes,direct,shared,answers.size,additional896.length],[56,75,76,8,43,111,9]);
    console.log('R896 biology lookups',lookups.size,'original questions',answers.size,'including 9 for ungraded practice');
  }
  const sourceIds=new Set(),targetIds=new Set(),reasons=new Set();
  let cross=0;
  for(const [from,to,why,a,b,kind] of bridges896){
    assert.equal(kind,'compare');
    assert(why&&why.length>=15&&!reasons.has(why));
    reasons.add(why);
    assert.equal(m.owners.get(a),from);
    assert.equal(m.owners.get(b),to);
    assert(m.byKey.get(from).material&&!m.byKey.get(to).material,a);
    assert(!sourceIds.has(a)&&!targetIds.has(b),a);
    assert(m.examples.get(a)[1]>=m.examples.get(b)[1],a);
    sourceIds.add(a);targetIds.add(b);
    if(m.byKey.get(from).subject!==m.byKey.get(to).subject)cross++;
    for(const [k,t,id,peer] of [[from,to,a,b],[to,from,b,a]]){
      assert(!id.includes('@')&&m.examples.get(id)[1]>=1&&m.examples.get(id)[1]<=9,id);
      assert(w.has(id)&&w.focused(id),id);
      assert(m.exercises(m.examples.get(id)).length>=2,id);
      assert.equal(m.relations.get(k).filter(r=>r.start===id&&r.example===peer&&r.scope===kind&&r.why===why&&r.to===t).length,1,id);
    }
  }
  assert.equal(sourceIds.size,170);
  assert.equal(cross,51);
  console.log('R896 material comparisons',sourceIds.size,'cross-subject',cross);
  const d=context.window.studyData.find(x=>x.name==='science');
  for(const [id,t] of Object.entries({...d.tasks,...d.more}))if(!/\.r896\./.test(id)){
    titles.add(t.title);
    for(const q of t.pair)prompts.add(q.prompt);
  }
  for(const [rows,bank,key] of [[topics896,labs896,topic896Key]]){
    assert.equal(rows.length,Object.keys(bank).length);
    for(const [n,grade,volume,page,clause,card,title,rule,goal,peer,why] of rows){
      const id=key(n),to='science.'+peer,t=d.more[id];
      assert(m.examples.has(id)&&t.grade===grade&&t.title===title&&!titles.has(title),id);
      assert.equal(m.owners.get(id),'科学/'+card);
      titles.add(title);
      assert.equal(t.ref,'science/moe-science-2025/'+clause);
      assert.equal(t.refs[0][1],'学段对照');
      const level='第'+'一二三四'[grade<=2?0:grade<=4?1:grade<=6?2:3]+'学段';
      assert(d.standards[t.ref][0].startsWith(level),id);
      assert.equal(grade,Number(volume[0]),id);assert(grade<=6&&t.scheduledGrade===grade&&t.bookGrade===grade,id);
      const fig=page+(['4b','5b','6b'].includes(volume)?3:5);
      assert(t.book[1]==='印刷第'+page+'页（PDF第'+fig+'页）',id);
      assert(t.book[2].startsWith('https://')&&t.book[2].endsWith('#page='+fig),id);
      pages.add(t.book[2]);clauses.add(t.ref);
      if(t.bookExtra)pages.add(t.bookExtra[2]);
      assert(d.standards[t.ref][3].filter(x=>x===id).length===1,id);
      assert(m.byKey.get(t.card).details.some(x=>x.topic===id&&x.rule===rule&&x.page>0),id);
      for(const [a,b] of [[id,to],[to,id]])assert(m.relations.get(m.owners.get(a)).some(x=>x.start===a&&x.example===b&&x.why&&x.to===m.owners.get(b)),a);
      const qs=m.exercises(m.examples.get(id));
      assert.equal(qs.length,2);
      for(const [i,q] of qs.entries()){
        assert(q.id===id+(i?'.transfer':'.basic')&&q.prompt&&!prompts.has(q.prompt)&&q.feedback&&q.hint,q.id);
        assert.equal(new Set(q.options).size,3);
        assert.equal(q.answer.slice(4),q.options['ABC'.indexOf(q.answer[0])]);
        prompts.add(q.prompt);
      }
    }
  }
  console.log('R896',seen.size,'individual models,',topics896.length,'new topics,',pages.size,'source pages,',clauses.size,'stage references');
}
if(context.window.capture.r897){
  const {topics897,labs897,topic897Key,scenes897Labs,spectrum897Labs,recordLabs897,pairs897,recoveredKey897,bridges897}=context.window.capture.r897;
  const seen=new Set(),models=new Set(),prompts=new Set(),titles=new Set(),pages=new Set(),clauses=new Set();
  for(const [bank,subject,total] of [[scenes897Labs,'情境',205],[spectrum897Labs,'情境',226],[recordLabs897,'情境',15],[labs897,'情境',56]]){
    assert.equal(Object.keys(bank).length,total);
    for(const [id,entry] of Object.entries(bank)){
      assert(!seen.has(id)&&entry.title&&entry.model&&typeof entry.run==='function',id);
      assert(!models.has(entry.model),entry.model);models.add(entry.model);
      assert(w.has(id)&&w.focused(id),id);
      assert.equal(m.byKey.get(m.owners.get(id))?.subject,subject==='情境'?(({'math':'数学','biology':'生物','geography':'地理','civics':'道德与法治','science':'科学','chemistry':'化学','physics':'物理','it':'信息科技','pe':'体育与健康','labor':'劳动','practice':'综合实践活动','english':'英语','arts':'艺术','history':'历史'})[id.split('.')[0]]):subject,id);
      seen.add(id);
    }
  }
  {
    const course=context.window.studyData.find(c=>c.name==='science');
    const original=name=>JSON.parse(fs.readFileSync(path.join(root,'content',name,'science.json'),'utf8'));
    const source=original('subjects'),bank=new Map(source.questions.map(q=>[q.id,q])),topics=new Map(source.topics.map(q=>[q.id,q]));
    const refs=original('standards')['moe-science-2025'];
    const codes=new Set(),lookups=new Set(),answers=new Set(),covered=new Set();
    let companions=0,linked=0,figures=0,numeric=0,direct=0,shared=0,routes=0;
    for(const [i,[parent,targets,pair,book,serial,separate]] of pairs897.entries()){
      const id=recoveredKey897(i),item=course.more[id],peer=course.tasks[parent];
      assert(item&&item.book?.[2]&&peer,id);
      assert.equal(Object.hasOwn(recordLabs897,id),separate,id);
      assert.equal(m.owners.get(id),item.card);
      assert.equal(peer.title,item.title.replace(/ · 加练 \d+$/,''),id);
      assert.equal(peer.grade,item.grade,id);
      assert.equal(item.grade,item.scheduledGrade,id);
      if(book){
        assert(topics.get(parent).editions.some(e=>e.grade===item.bookGrade&&book[3]===e.grade&&e.reference===item.book[2]&&e.location===item.book[1]&&pair.every(([k])=>e.diagnostic_questions?.includes(k))),id);
        if(book[3]!==item.grade)assert(item.note.includes(book[3]+'年级教材'),id);
      }
      assert.equal(peer.goal,item.goal,id);
      assert.equal(m.owners.get(parent),item.card,id);
      assert(w.focused(parent),id);
      if(separate)direct++;
      else{assert(id.startsWith(parent+'@'),id);shared++}
      const qs=m.exercises(m.examples.get(id));
      assert.equal(qs.length,2);
      for(const [j,[key,prompt,options,answer,hint,feedback,unit,tolerance,figure]] of pair.entries()){
        const q=bank.get(key);
        assert(!answers.has(key),key);
        if(!q){
          assert(key.startsWith(parent+'.r897-practice-')&&separate,key);
          assert(!refs.some(row=>row.questions.includes(key)),key);
          assert(options.length===3&&new Set(options).size===3&&options[answer]&&prompt&&hint&&feedback,key);
          assert(qs[j].id===key&&qs[j].prompt===prompt&&qs[j].feedback===feedback&&qs[j].answer.slice(4)===options[answer],key);
          companions++;
          continue;
        }
        assert.equal(q.topic,parent);
        answers.add(key);
        if(j<2)assert.equal(Boolean(q.transfer),j===1,key);
        assert.equal(prompt,q.prompt);
        assert.equal(hint,q.hint);
        assert.equal(feedback,q.feedback);
        if(targets.some(([n])=>refs[n].questions.includes(key)))linked++;
        else assert(!refs.some(row=>row.questions.includes(key)),key);
        if(figure){
          figures++;
          assert.equal(JSON.stringify(figure),JSON.stringify(q.figure));
          assert.equal(qs[j].caption,q.figure.caption);
          assert(qs[j].image.startsWith('data:image/svg+xml'),key);
        }else assert(!q.figure,key);
        if(q.type==='number'){
          assert.equal(answer,q.value);
          assert.equal(unit,q.unit);assert.equal(tolerance,q.tolerance);
          assert.equal(qs[j].value,q.value);numeric++;
        }else{
          assert.equal(q.type,'choice');
          assert.deepEqual([...options],q.options);
          assert.equal(answer,q.correct);
          if(j<2){
            assert.deepEqual([...qs[j].options],q.options);
            assert.equal(qs[j].answer.slice(4),options[answer]);
          }
        }
        if(j<2){
          assert.equal(qs[j].id,key);
          assert.equal(qs[j].prompt,prompt);
          assert.equal(qs[j].feedback,feedback);
        }
      }
      for(const [n,kind] of targets){
        const ref='science/moe-science-2025/'+n,linked=course.standards[ref][3];
        assert(!linked.includes(parent)&&linked.filter(k=>k===id).length===1,ref);
        const hits=pair.map(row=>refs[n].questions.includes(row[0]));
        assert(hits[0]||hits[1],id);
        assert.equal(kind,hits[0]&&hits[1]?'两题':hits[0]?'基础题':'迁移题',id);
        assert(item.refs.some(([k,scope])=>k===ref&&scope===kind),ref);
        for(const key of refs[n].questions)if(bank.get(key)?.topic===parent)covered.add(key);
        codes.add(n);lookups.add(parent+'#'+n);routes++;
      }
    }
    for(const key of covered)assert(answers.has(key),key);
    assert.deepEqual([codes.size,lookups.size,routes,direct,shared,answers.size,companions,covered.size,linked,figures,numeric],[86,111,122,15,59,140,8,134,134,2,3]);
    console.log('R897 science lookups',lookups.size,'registered originals',covered.size,'unregistered companions',answers.size-covered.size+companions);
  }
  const sourceIds=new Set(),targetIds=new Set(),reasons=new Set();
  let cross=0;
  for(const [from,to,why,a,b,kind] of bridges897){
    assert.equal(kind,'compare');
    assert(why&&why.length>=15&&!reasons.has(why));
    reasons.add(why);
    assert.equal(m.owners.get(a),from);
    assert.equal(m.owners.get(b),to);
    assert(m.byKey.get(from).material&&!m.byKey.get(to).material,a);
    assert(!sourceIds.has(a)&&!targetIds.has(b),a);
    assert(m.examples.get(a)[1]>=m.examples.get(b)[1],a);
    sourceIds.add(a);targetIds.add(b);
    if(m.byKey.get(from).subject!==m.byKey.get(to).subject)cross++;
    for(const [k,t,id,peer] of [[from,to,a,b],[to,from,b,a]]){
      assert(!id.includes('@')&&m.examples.get(id)[1]>=1&&m.examples.get(id)[1]<=9,id);
      assert(w.has(id)&&w.focused(id),id);
      assert(m.exercises(m.examples.get(id)).length>=2,id);
      assert.equal(m.relations.get(k).filter(r=>r.start===id&&r.example===peer&&r.scope===kind&&r.why===why&&r.to===t).length,1,id);
    }
  }
  assert.equal(sourceIds.size,169);
  assert.equal(cross,35);
  console.log('R897 material comparisons',sourceIds.size,'cross-subject',cross);
  const d=context.window.studyData.find(x=>x.name==='science');
  for(const [id,t] of Object.entries({...d.tasks,...d.more}))if(!/\.r897\./.test(id)){
    titles.add(t.title);
    for(const q of t.pair)prompts.add(q.prompt);
  }
  for(const [rows,bank,key] of [[topics897,labs897,topic897Key]]){
    assert.equal(rows.length,Object.keys(bank).length);
    for(const [n,grade,volume,page,clause,card,title,rule,goal,peer,why] of rows){
      const id=key(n),to='science.'+peer,t=d.more[id];
      assert(m.examples.has(id)&&t.grade===grade&&t.title===title&&!titles.has(title),id);
      assert.equal(m.owners.get(id),'科学/'+card);
      titles.add(title);
      assert.equal(t.ref,'science/moe-science-2025/'+clause);
      assert.equal(t.refs[0][1],'学段对照');
      const level='第'+'一二三四'[grade<=2?0:grade<=4?1:grade<=6?2:3]+'学段';
      assert(d.standards[t.ref][0].startsWith(level),id);
      assert.equal(grade,Number(volume[0]),id);assert(grade>=7&&grade<=9&&t.scheduledGrade===grade&&t.bookGrade===grade,id);
      const fig=page+(['8a','9a'].includes(volume)?6:7);
      assert(t.book[1]==='印刷第'+page+'页（PDF第'+fig+'页）',id);
      assert(t.book[2].startsWith('https://')&&t.book[2].endsWith('#page='+fig),id);
      pages.add(t.book[2]);clauses.add(t.ref);
      if(t.bookExtra)pages.add(t.bookExtra[2]);
      assert(d.standards[t.ref][3].filter(x=>x===id).length===1,id);
      assert(m.byKey.get(t.card).details.some(x=>x.topic===id&&x.rule===rule&&x.page>0),id);
      for(const [a,b] of [[id,to],[to,id]])assert(m.relations.get(m.owners.get(a)).some(x=>x.start===a&&x.example===b&&x.why&&x.to===m.owners.get(b)),a);
      const qs=m.exercises(m.examples.get(id));
      assert.equal(qs.length,2);
      for(const [i,q] of qs.entries()){
        assert(q.id===id+(i?'.transfer':'.basic')&&q.prompt&&!prompts.has(q.prompt)&&q.feedback&&q.hint,q.id);
        assert.equal(new Set(q.options).size,3);
        assert.equal(q.answer.slice(4),q.options['ABC'.indexOf(q.answer[0])]);
        prompts.add(q.prompt);
      }
    }
  }
  console.log('R897',seen.size,'individual models,',topics897.length,'new topics,',pages.size,'source pages,',clauses.size,'stage references');
}
if(context.window.capture.r898){
  const {topics898,labs898,topic898Key,contrast898Labs,kinetic898Labs,recordLabs898,pairs898,recoveredKey898}=context.window.capture.r898;
  const seen=new Set(),models=new Set(),prompts=new Set(),titles=new Set(),pages=new Set(),clauses=new Set();
  for(const [bank,subject,total] of [[contrast898Labs,'情境',180],[kinetic898Labs,'情境',220],[recordLabs898,'情境',41],[labs898,'情境',56]]){
    assert.equal(Object.keys(bank).length,total);
    for(const [id,entry] of Object.entries(bank)){
      assert(!seen.has(id)&&entry.title&&entry.model&&typeof entry.run==='function',id);
      assert(!models.has(entry.model),entry.model);models.add(entry.model);
      assert(w.has(id)&&w.focused(id),id);
      assert.equal(m.byKey.get(m.owners.get(id))?.subject,subject==='情境'?(({'math':'数学','biology':'生物','geography':'地理','civics':'道德与法治','science':'科学','chemistry':'化学','physics':'物理','it':'信息科技','pe':'体育与健康','labor':'劳动','practice':'综合实践活动','english':'英语','arts':'艺术','history':'历史'})[id.split('.')[0]]):subject,id);
      seen.add(id);
    }
  }
  {
    const course=context.window.studyData.find(c=>c.name==='math');
    const original=name=>JSON.parse(fs.readFileSync(path.join(root,'content',name,'math.json'),'utf8'));
    const source=original('subjects'),bank=new Map(source.questions.map(q=>[q.id,q])),topics=new Map(source.topics.map(q=>[q.id,q]));
    const refs=original('standards')['moe-math-2025'];
    const codes=new Set(),lookups=new Set(),answers=new Set(),covered=new Set();
    let linked=0,figures=0,numeric=0,direct=0,shared=0,routes=0;
    for(const [i,[parent,targets,pair,book,serial,separate]] of pairs898.entries()){
      const id=recoveredKey898(i),item=course.more[id],peer=course.tasks[parent];
      assert(item&&item.book?.[2]&&peer,id);
      assert.equal(Object.hasOwn(recordLabs898,id),separate,id);
      assert.equal(m.owners.get(id),item.card);
      assert.equal(separate,Boolean(book&&book[3]>peer.grade),id);
      if(separate){
        assert.equal(item.grade,book[3],id);
        assert.equal(item.title,recordLabs898[id].title,id);
        assert.equal(item.goal,recordLabs898[id].goal,id);
      }else{
        assert.equal(peer.title,item.title.replace(/ · 加练 [0-9]+$/,''),id);
        assert.equal(peer.grade,item.grade,id);
        assert.equal(peer.goal,item.goal,id);
      }
      assert.equal(item.grade,item.scheduledGrade,id);
      if(book){
        assert(topics.get(parent).editions.some(e=>e.grade===item.bookGrade&&book[3]===e.grade&&e.reference===item.book[2]&&e.location===item.book[1]&&pair.every(([k])=>e.diagnostic_questions?.includes(k))),id);
        if(book[3]!==item.grade)assert(item.note.includes(book[3]+'年级教材'),id);
      }
      assert.equal(m.owners.get(parent),item.card,id);
      assert(w.focused(parent),id);
      if(separate)direct++;
      else{assert(id.startsWith(parent+'@'),id);shared++}
      const qs=m.exercises(m.examples.get(id));
      assert.equal(qs.length,2);
      for(const [j,[key,prompt,options,answer,hint,feedback,unit,tolerance,figure]] of pair.entries()){
        const q=bank.get(key);
        assert(!answers.has(key),key);
        assert(q,key);
        assert.equal(q.topic,parent);
        answers.add(key);
        if(j<2)assert.equal(Boolean(q.transfer),j===1,key);
        assert.equal(prompt,q.prompt);
        assert.equal(hint,q.hint);
        assert.equal(feedback,q.feedback);
        if(targets.some(([n])=>refs[n].questions.includes(key)))linked++;
        else assert.fail(key);
        if(figure){
          figures++;
          assert.equal(JSON.stringify(figure),JSON.stringify(q.figure));
          assert.equal(qs[j].caption,q.figure.caption);
          assert(qs[j].image.startsWith('data:image/svg+xml'),key);
        }else assert(!q.figure,key);
        if(q.type==='number'){
          assert.equal(answer,q.value);
          assert.equal(unit,q.unit);assert.equal(tolerance,q.tolerance);
          assert.equal(qs[j].value,q.value);numeric++;
        }else{
          assert.equal(q.type,'choice');
          assert.deepEqual([...options],q.options);
          assert.equal(answer,q.correct);
          if(j<2){
            assert.deepEqual([...qs[j].options],q.options);
            assert.equal(qs[j].answer.slice(4),options[answer]);
          }
        }
        if(j<2){
          assert.equal(qs[j].id,key);
          assert.equal(qs[j].prompt,prompt);
          assert.equal(qs[j].feedback,feedback);
        }
      }
      for(const [n,kind] of targets){
        const ref='math/moe-math-2025/'+n,linked=course.standards[ref][3];
        assert(!linked.includes(parent)&&linked.filter(k=>k===id).length===1,ref);
        const hits=pair.map(row=>refs[n].questions.includes(row[0]));
        assert(hits[0]||hits[1],id);
        assert.equal(kind,hits[0]&&hits[1]?'两题':hits[0]?'基础题':'迁移题',id);
        assert(item.refs.some(([k,scope])=>k===ref&&scope===kind),ref);
        for(const key of refs[n].questions)if(bank.get(key)?.topic===parent)covered.add(key);
        codes.add(n);lookups.add(parent+'#'+n);routes++;
      }
    }
    for(const key of answers)assert(covered.has(key),key);
    assert.deepEqual([codes.size,lookups.size,routes,direct,shared,answers.size,covered.size,linked,figures,numeric],[128,232,232,41,164,410,537,410,13,115]);
    console.log('R898 math lookups',lookups.size,'registered originals selected',answers.size,'available',covered.size);
  }
  const d=data.courses.find(x=>x.name==='arts');
  for(const [id,t] of Object.entries({...d.tasks,...d.more}))if(!/\.r898\./.test(id)){
    titles.add(t.title);
    for(const q of t.pair)prompts.add(q.prompt);
  }
  for(const [rows,bank,key] of [[topics898,labs898,topic898Key]]){
    assert.equal(rows.length,Object.keys(bank).length);
    for(const [n,grade,volume,page,clause,card,title,rule,goal,peer,why] of rows){
      const id=key(n),to='arts.'+peer,t=d.more[id];
      assert(m.examples.has(id)&&t.grade===grade&&t.title===title&&!titles.has(title),id);
      assert.equal(m.owners.get(id),'艺术/'+card);
      titles.add(title);
      assert.equal(t.ref,'arts/moe-arts-2025/'+clause);
      assert.equal(t.refs[0][1],'学段对照');
      assert.equal(grade,Number(volume[0]),id);
      assert(d.standards[t.ref][0].startsWith('第'+'一二三四'[grade<3?0:grade<6?1:grade<8?2:3]+'学段'),id);
      const fig=page+(['4b','5b','6b','9b'].includes(volume)?5:7);
      assert(t.book[1]==='印刷第'+page+'页（国家平台第'+fig+'图）',id);
      assert(t.book[2].startsWith('https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/')&&t.book[2].endsWith('/transcode/image/'+fig+'.jpg'),id);
      pages.add(t.book[2]);clauses.add(t.ref);
      assert(d.standards[t.ref][3].filter(x=>x===id).length===1,id);
      assert(m.byKey.get(t.card).details.some(x=>x.topic===id&&x.rule===rule&&x.page>0),id);
      for(const [a,b] of [[id,to],[to,id]])assert(m.relations.get(m.owners.get(a)).some(x=>x.start===a&&x.example===b&&x.why&&x.to===m.owners.get(b)),a);
      const qs=m.exercises(m.examples.get(id));
      assert.equal(qs.length,2);
      for(const [i,q] of qs.entries()){
        assert(q.id===id+(i?'.transfer':'.basic')&&q.prompt&&!prompts.has(q.prompt)&&q.feedback&&q.hint,q.id);
        assert.equal(new Set(q.options).size,3);
        assert.equal(q.answer.slice(4),q.options['ABC'.indexOf(q.answer[0])]);
        prompts.add(q.prompt);
      }
    }
  }
  console.log('R898',seen.size,'individual models,',topics898.length,'new topics,',pages.size,'source pages,',clauses.size,'stage references');
}
if(context.window.capture.r899){
  const {topics899,labs899,topic899Key,meaning899Labs,motion899Labs,pairs899,englishPracticeKey899}=context.window.capture.r899;
  const seen=new Set(),models=new Set(),prompts=new Set(),titles=new Set(),pages=new Set(),clauses=new Set();
  for(const [bank,subject,total] of [[meaning899Labs,'情境',197],[motion899Labs,'情境',220],[labs899,'情境',48]]){
    assert.equal(Object.keys(bank).length,total);
    for(const [id,entry] of Object.entries(bank)){
      assert(!seen.has(id)&&entry.title&&entry.model&&typeof entry.run==='function',id);
      assert(!models.has(entry.model),entry.model);models.add(entry.model);
      assert(w.has(id)&&w.focused(id),id);
      assert.equal(m.byKey.get(m.owners.get(id))?.subject,subject==='情境'?(({'math':'数学','biology':'生物','geography':'地理','civics':'道德与法治','science':'科学','chemistry':'化学','physics':'物理','it':'信息科技','pe':'体育与健康','labor':'劳动','practice':'综合实践活动','english':'英语','arts':'艺术','history':'历史'})[id.split('.')[0]]):subject,id);
      seen.add(id);
    }
  }
  {
    const d=context.window.studyData.find(x=>x.name==='english');
    const load=name=>JSON.parse(fs.readFileSync(path.join(root,'content',name+'.json'),'utf8'));
    const raw=[load('curriculum'),...['english-primary','english-junior-grade7','english-junior-grade8','english-junior-grade9'].map(n=>load('subjects/'+n))];
    const indexed=new Map(raw.flatMap(a=>a.questions.map(q=>[q.id,q])));
    const topics=new Map(raw.flatMap(a=>a.topics.map(t=>[t.id,t])));
    const refs=load('standards/english')['en-comp-2025'];
    const sources=new Set(),lookups=new Set(),keys=new Set(),codes=new Set();
    let drawings=0,texts=0,caps=0,routes=0,books=0,media=0;
    for(const [i,[parent,targets,pair,book]] of pairs899.entries()){
      const id=englishPracticeKey899(pairs899,899,i),item=d.more[id],peer=d.tasks[parent];
      assert(peer&&item&&item.book?.[2]&&id.startsWith(parent+'@')&&w.focused(parent),id);
      assert.equal(peer.title,item.title.replace(/ · 加练 \d+$/,''),id);
      assert.equal(peer.grade,item.grade,id);
      assert.equal(peer.goal,item.goal,id);
      assert.equal(item.grade,3,id);
      assert.equal(item.grade,item.scheduledGrade,id);
      assert.equal(peer.card,item.card,id);
      assert.equal(m.owners.get(id),item.card,id);
      if(book){
        books++;
        assert(!book[3]||book[3]<=item.grade,id);
        assert(topics.get(parent).editions.some(e=>book[3]===(e.grade??null)&&e.reference===item.book[2]&&e.location===item.book[1]&&pair.every(([k])=>e.diagnostic_questions?.includes(k))),id);
      }
      sources.add(parent);
      const qs=m.exercises(m.examples.get(id));
      assert.equal(qs.length,2);
      for(const [slot,v] of qs.entries()){
        const q=indexed.get(v.id);
        assert(q&&q.topic===parent&&!keys.has(q.id),v.id);
        keys.add(q.id);
        assert.equal(Boolean(q.transfer),slot===1,v.id);
        for(const name of ['prompt','feedback','hint','audio'])assert.equal(v[name],q[name],v.id);
        if(q.audio)media++;
        if(q.figure){
          drawings++;
          assert.equal(v.caption,q.figure.caption);
          assert(v.image.startsWith('data:image/svg+xml'),v.id);
          assert.equal(JSON.stringify(pair[slot][7]),JSON.stringify(q.figure));
        }
        if(q.type==='choice'){
          assert.deepEqual([...v.options],q.options,v.id);
          assert.equal(v.answer,'ABCDEFG'[q.correct]+' · '+q.options[q.correct],v.id);
        }else{
          texts++;
          if(q.case_sensitive)caps++;
          assert.equal(q.type,'text',v.id);
          assert.deepEqual([...v.shortForms],q.accepted,v.id);
          assert.equal(v.answer,q.accepted[0],v.id);
          assert.equal(v.caseSensitive,Boolean(q.case_sensitive),v.id);
        }
        assert(targets.some(([n])=>refs[n].questions.includes(q.id)),v.id);
      }
      for(const [n,kind] of targets){
        const ref='english/en-comp-2025/'+n,items=d.standards[ref][3];
        assert(!items.includes(parent)&&items.filter(k=>k===id).length===1,ref);
        const hits=qs.map(q=>refs[n].questions.includes(q.id));
        assert(hits[0]||hits[1],id);
        assert.equal(kind,hits[0]&&hits[1]?'两题':hits[0]?'基础题':'迁移题',id);
        assert(item.refs.some(([k,scope])=>k===ref&&scope===kind),ref);
        codes.add(n);lookups.add(parent+'#'+n);routes++;
      }
    }
    assert.deepEqual([sources.size,lookups.size,routes,pairs899.length,codes.size,books,drawings,texts,caps,media],[83,374,374,279,70,252,9,42,7,0]);
    console.log('R899 English lookups',routes,'registered questions',keys.size,'short answers',texts);
  }
  const peRegister=JSON.parse(fs.readFileSync(path.join(root,'content/standards/physical-education.json'),'utf8'))['moe-pe-health-2025'];
  const d=data.courses.find(x=>x.name==='pe');
  for(const [id,t] of Object.entries({...d.tasks,...d.more}))if(!/\.r899\./.test(id)){
    titles.add(t.title);
    for(const q of t.pair)prompts.add(q.prompt);
  }
  for(const [rows,bank,key] of [[topics899,labs899,topic899Key]]){
    assert.equal(rows.length,Object.keys(bank).length);
    for(const [n,grade,volume,page,clause,card,title,rule,goal,peer,why] of rows){
      const id=key(n),to='pe.'+peer,t=d.more[id];
      assert(m.examples.has(id)&&t.grade===grade&&t.title===title&&!titles.has(title),id);
      assert.equal(m.owners.get(id),'体育与健康/'+card);
      titles.add(title);
      assert.equal(t.ref,'physical-education/moe-pe-health-2025/'+clause);
      const sources={
        '7a':'assets/c69f01a4-4ecb-4efa-beec-02cbf1fef9e7.t/zh-CN/1754905908137',
        '7b':'assets/ad768586-8c18-79a4-8192-26c00b302c69.t/zh-CN/1754905627437',
        '8a':'assets/efbc9534-f1ec-4c16-82d5-523084db1606.t/zh-CN/1754905909057',
        '8b':'thematic_course/6a8a4a6a-fa93-6177-6f92-0e81d798da36.t/zh-CN/1755147435262'
      };
      assert.equal(t.refs[0][1],'水平对照');
      assert.equal(grade,Number(volume[0]),id);
      assert.equal(t.scheduledGrade,grade,id);
      assert.equal(t.bookGrade,grade,id);
      assert.equal(t.level,'水平四',id);
      assert(t.note.includes('学生用书')&&!t.note.includes('教师用书'),id);
      const expected=peRegister[clause];
      assert.equal(expected.stage,4,id);
      assert(d.standards[t.ref][0].startsWith(expected.section),id);
      assert.equal(d.standards[t.ref][1],expected.reference,id);
      const fig=page+5;
      assert(t.book[1]==='印刷第'+page+'页（国家平台第'+fig+'图）',id);
      const pageURL=new URL(t.book[2]);
      assert(/^https:\/\/r[123]-ndr\.ykt\.cbern\.com\.cn$/.test(pageURL.origin),id);
      assert.equal(pageURL.pathname,'/edu_product/esp/'+sources[volume]+'/transcode/image/'+fig+'.jpg',id);
      pages.add(t.book[2]);clauses.add(t.ref);
      assert(d.standards[t.ref][3].filter(x=>x===id).length===1,id);
      assert(m.byKey.get(t.card).details.some(x=>x.topic===id&&x.rule===rule&&x.page>0),id);
      for(const [a,b] of [[id,to],[to,id]])assert(m.relations.get(m.owners.get(a)).some(x=>x.start===a&&x.example===b&&x.why&&x.to===m.owners.get(b)),a);
      const qs=m.exercises(m.examples.get(id));
      assert.equal(qs.length,2);
      for(const [i,q] of qs.entries()){
        assert(q.id===id+(i?'.transfer':'.basic')&&q.prompt&&!prompts.has(q.prompt)&&q.feedback&&q.hint,q.id);
        assert.equal(new Set(q.options).size,3);
        assert.equal(q.answer.slice(4),q.options['ABC'.indexOf(q.answer[0])]);
        prompts.add(q.prompt);
      }
    }
  }
  console.log('R899',seen.size,'individual models,',topics899.length,'new topics,',pages.size,'source pages,',clauses.size,'stage references');
}
if(context.window.capture.r900){
  const {topics900,labs900,topic900Key,dialogue900Labs,wave900Labs,solids900Labs,pairs900,englishPracticeKey899}=context.window.capture.r900;
  const seen=new Set(),models=new Set(),prompts=new Set(),titles=new Set(),pages=new Set(),clauses=new Set();
  for(const [bank,subject,total] of [[dialogue900Labs,'情境',183],[wave900Labs,'情境',210],[solids900Labs,'数学',32],[labs900,'情境',50]]){
    assert.equal(Object.keys(bank).length,total);
    for(const [id,entry] of Object.entries(bank)){
      assert(!seen.has(id)&&entry.title&&entry.model&&typeof entry.run==='function',id);
      assert(!models.has(entry.model),entry.model);models.add(entry.model);
      assert(w.has(id)&&w.focused(id),id);
      assert.equal(m.byKey.get(m.owners.get(id))?.subject,subject==='情境'?(({'math':'数学','biology':'生物','geography':'地理','civics':'道德与法治','science':'科学','chemistry':'化学','physics':'物理','it':'信息科技','pe':'体育与健康','labor':'劳动','practice':'综合实践活动','english':'英语','arts':'艺术','history':'历史'})[id.split('.')[0]]):subject,id);
      seen.add(id);
    }
  }
  {
    const d=context.window.studyData.find(x=>x.name==='english');
    const load=name=>JSON.parse(fs.readFileSync(path.join(root,'content',name+'.json'),'utf8'));
    const raw=[load('curriculum'),...['english-primary','english-junior-grade7','english-junior-grade8','english-junior-grade9'].map(n=>load('subjects/'+n))];
    const indexed=new Map(raw.flatMap(a=>a.questions.map(q=>[q.id,q])));
    const topics=new Map(raw.flatMap(a=>a.topics.map(t=>[t.id,t])));
    const refs=load('standards/english')['en-comp-2025'];
    const sources=new Set(),lookups=new Set(),keys=new Set(),codes=new Set();
    let drawings=0,texts=0,caps=0,routes=0,books=0,media=0;
    for(const [i,[parent,targets,pair,book]] of pairs900.entries()){
      const id=englishPracticeKey899(pairs900,900,i),item=d.more[id],peer=d.tasks[parent];
      assert(peer&&item&&item.book?.[2]&&id.startsWith(parent+'@')&&w.focused(parent),id);
      assert.equal(peer.title,item.title.replace(/ · 加练 \d+$/,''),id);
      assert.equal(peer.grade,item.grade,id);
      assert.equal(peer.goal,item.goal,id);
      assert.equal(item.grade,4,id);
      assert.equal(item.grade,item.scheduledGrade,id);
      assert.equal(peer.card,item.card,id);
      assert.equal(m.owners.get(id),item.card,id);
      if(book){
        books++;
        assert(!book[3]||book[3]<=item.grade,id);
        assert(topics.get(parent).editions.some(e=>book[3]===(e.grade??null)&&e.reference===item.book[2]&&e.location===item.book[1]&&pair.every(([k])=>e.diagnostic_questions?.includes(k))),id);
      }
      sources.add(parent);
      const qs=m.exercises(m.examples.get(id));
      assert.equal(qs.length,2);
      for(const [slot,v] of qs.entries()){
        const q=indexed.get(v.id);
        assert(q&&q.topic===parent&&!keys.has(q.id),v.id);
        keys.add(q.id);
        assert.equal(Boolean(q.transfer),slot===1,v.id);
        for(const name of ['prompt','feedback','hint','audio'])assert.equal(v[name],q[name],v.id);
        if(q.audio)media++;
        if(q.figure){
          drawings++;
          assert.equal(v.caption,q.figure.caption);
          assert(v.image.startsWith('data:image/svg+xml'),v.id);
          assert.equal(JSON.stringify(pair[slot][7]),JSON.stringify(q.figure));
        }
        if(q.type==='choice'){
          assert.deepEqual([...v.options],q.options,v.id);
          assert.equal(v.answer,'ABCDEFG'[q.correct]+' · '+q.options[q.correct],v.id);
        }else{
          texts++;
          if(q.case_sensitive)caps++;
          assert.equal(q.type,'text',v.id);
          assert.deepEqual([...v.shortForms],q.accepted,v.id);
          assert.equal(v.answer,q.accepted[0],v.id);
          assert.equal(v.caseSensitive,Boolean(q.case_sensitive),v.id);
        }
        assert(targets.some(([n])=>refs[n].questions.includes(q.id)),v.id);
      }
      for(const [n,kind] of targets){
        const ref='english/en-comp-2025/'+n,items=d.standards[ref][3];
        assert(!items.includes(parent)&&items.filter(k=>k===id).length===1,ref);
        const hits=qs.map(q=>refs[n].questions.includes(q.id));
        assert(hits[0]||hits[1],id);
        assert.equal(kind,hits[0]&&hits[1]?'两题':hits[0]?'基础题':'迁移题',id);
        assert(item.refs.some(([k,scope])=>k===ref&&scope===kind),ref);
        codes.add(n);lookups.add(parent+'#'+n);routes++;
      }
    }
    assert.deepEqual([sources.size,lookups.size,routes,pairs900.length,codes.size,books,drawings,texts,caps,media],[74, 394, 394, 296, 62, 274, 12, 37, 1, 0]);
    console.log('R900 English lookups',routes,'registered questions',keys.size,'short answers',texts);
  }
  const d=data.courses.find(x=>x.name==='labor');
  for(const [id,t] of Object.entries({...d.tasks,...d.more}))if(!/\.r900\./.test(id)){
    titles.add(t.title);
    for(const q of t.pair)prompts.add(q.prompt);
  }
  for(const [rows,bank,key] of [[topics900,labs900,topic900Key]]){
    assert.equal(rows.length,Object.keys(bank).length);
    for(const [n,grade,volume,page,clause,card,title,rule,goal,peer,why] of rows){
      const id=key(n),to='labor.'+peer,t=d.more[id];
      assert(m.examples.has(id)&&t.grade===grade&&t.title===title&&!titles.has(title),id);
      assert.equal(m.owners.get(id),'劳动/'+card);
      titles.add(title);
      assert.equal(volume,'ld');
      assert.equal(t.ref,'labor/moe-labor-2025/'+clause);
      assert.equal(t.refs[0][1],'学段对照');
      const level='第'+'一二三四'[grade<=2?0:grade<=4?1:grade<=6?2:3]+'学段';
      assert(d.standards[t.ref][0].startsWith(level+' · '),id);
      assert(t.book[0].includes('劳动课程标准')&&t.book[0].includes('2022年版')&&t.note.includes('2025'),id);
      assert.equal(t.bookGrade,null,id);
      assert.equal(t.scheduledGrade,grade,id);
      assert.equal(t.level,level,id);
      assert.equal(t.book[1],'劳动情境 · 印刷第'+page+'页（PDF 第'+(page+8)+'页）',id);
      assert.equal(t.book[2],'https://www.moe.gov.cn/srcsite/A26/s8001/202204/W020220420582367012450.pdf#page='+(page+8),id);
      pages.add(t.book[2]);clauses.add(t.ref);
      assert(d.standards[t.ref][3].filter(x=>x===id).length===1,id);
      assert(m.byKey.get(t.card).details.some(x=>x.topic===id&&x.rule===rule&&x.page>0),id);
      for(const [a,b] of [[id,to],[to,id]])assert(m.relations.get(m.owners.get(a)).some(x=>x.start===a&&x.example===b&&x.why&&x.to===m.owners.get(b)),a);
      const qs=m.exercises(m.examples.get(id));
      assert.equal(qs.length,2);
      for(const [i,q] of qs.entries()){
        assert(q.id===id+(i?'.transfer':'.basic')&&q.prompt&&!prompts.has(q.prompt)&&q.feedback&&q.hint,q.id);
        assert.equal(new Set(q.options).size,3);
        assert.equal(q.answer.slice(4),q.options['ABC'.indexOf(q.answer[0])]);
        prompts.add(q.prompt);
      }
    }
  }
  console.log('R900',seen.size,'individual models,',topics900.length,'new topics,',pages.size,'source pages,',clauses.size,'stage references');
}
if(context.window.capture.r901){
  const {topics901,labs901,topic901Key,evidencePlus901Labs,force901Labs,land901Labs,pairs901,englishPracticeKey899}=context.window.capture.r901;
  const seen=new Set(),models=new Set(),prompts=new Set(),titles=new Set(),pages=new Set(),clauses=new Set();
  for(const [bank,subject,total] of [[evidencePlus901Labs,'情境',186],[force901Labs,'情境',217],[land901Labs,'地理',32],[labs901,'情境',48]]){
    assert.equal(Object.keys(bank).length,total);
    for(const [id,entry] of Object.entries(bank)){
      assert(!seen.has(id)&&entry.title&&entry.model&&typeof entry.run==='function',id);
      assert(!models.has(entry.model),entry.model);models.add(entry.model);
      assert(w.has(id)&&w.focused(id),id);
      assert.equal(m.byKey.get(m.owners.get(id))?.subject,subject==='情境'?(({'math':'数学','biology':'生物','geography':'地理','civics':'道德与法治','science':'科学','chemistry':'化学','physics':'物理','it':'信息科技','pe':'体育与健康','labor':'劳动','practice':'综合实践活动','english':'英语','arts':'艺术','history':'历史'})[id.split('.')[0]]):subject,id);
      seen.add(id);
    }
  }
  {
    const d=context.window.studyData.find(x=>x.name==='english');
    const load=name=>JSON.parse(fs.readFileSync(path.join(root,'content',name+'.json'),'utf8'));
    const raw=[load('curriculum'),...['english-primary','english-junior-grade7','english-junior-grade8','english-junior-grade9'].map(n=>load('subjects/'+n))];
    const indexed=new Map(raw.flatMap(a=>a.questions.map(q=>[q.id,q])));
    const topics=new Map(raw.flatMap(a=>a.topics.map(t=>[t.id,t])));
    const refs=load('standards/english')['en-comp-2025'];
    const sources=new Set(),lookups=new Set(),keys=new Set(),codes=new Set();
    let drawings=0,texts=0,caps=0,routes=0,books=0,media=0;
    for(const [i,[parent,targets,pair,book]] of pairs901.entries()){
      const id=englishPracticeKey899(pairs901,901,i),item=d.more[id],peer=d.tasks[parent];
      assert(peer&&item&&item.book?.[2]&&id.startsWith(parent+'@')&&w.focused(parent),id);
      assert.equal(peer.title,item.title.replace(/ · 加练 \d+$/,''),id);
      assert.equal(peer.grade,item.grade,id);
      assert.equal(peer.goal,item.goal,id);
      assert.equal(item.grade,5,id);
      assert.equal(item.grade,item.scheduledGrade,id);
      assert.equal(peer.card,item.card,id);
      assert.equal(m.owners.get(id),item.card,id);
      if(book){
        books++;
        assert(!book[3]||book[3]<=item.grade,id);
        assert(topics.get(parent).editions.some(e=>book[3]===(e.grade??null)&&e.reference===item.book[2]&&e.location===item.book[1]&&pair.every(([k])=>e.diagnostic_questions?.includes(k))),id);
      }
      sources.add(parent);
      const qs=m.exercises(m.examples.get(id));
      assert.equal(qs.length,2);
      for(const [slot,v] of qs.entries()){
        const q=indexed.get(v.id);
        assert(q&&q.topic===parent&&!keys.has(q.id),v.id);
        keys.add(q.id);
        assert.equal(Boolean(q.transfer),slot===1,v.id);
        for(const name of ['prompt','feedback','hint','audio'])assert.equal(v[name],q[name],v.id);
        if(q.audio)media++;
        if(q.figure){
          drawings++;
          assert.equal(v.caption,q.figure.caption);
          assert(v.image.startsWith('data:image/svg+xml'),v.id);
          assert.equal(JSON.stringify(pair[slot][7]),JSON.stringify(q.figure));
        }
        if(q.type==='choice'){
          assert.deepEqual([...v.options],q.options,v.id);
          assert.equal(v.answer,'ABCDEFG'[q.correct]+' · '+q.options[q.correct],v.id);
        }else{
          texts++;
          if(q.case_sensitive)caps++;
          assert.equal(q.type,'text',v.id);
          assert.deepEqual([...v.shortForms],q.accepted,v.id);
          assert.equal(v.answer,q.accepted[0],v.id);
          assert.equal(v.caseSensitive,Boolean(q.case_sensitive),v.id);
        }
        assert(targets.some(([n])=>refs[n].questions.includes(q.id)),v.id);
      }
      for(const [n,kind] of targets){
        const ref='english/en-comp-2025/'+n,items=d.standards[ref][3];
        assert(!items.includes(parent)&&items.filter(k=>k===id).length===1,ref);
        const hits=qs.map(q=>refs[n].questions.includes(q.id));
        assert(hits[0]||hits[1],id);
        assert.equal(kind,hits[0]&&hits[1]?'两题':hits[0]?'基础题':'迁移题',id);
        assert(item.refs.some(([k,scope])=>k===ref&&scope===kind),ref);
        codes.add(n);lookups.add(parent+'#'+n);routes++;
      }
    }
    assert.deepEqual([sources.size,lookups.size,routes,pairs901.length,codes.size,books,drawings,texts,caps,media],[85, 294, 294, 252, 77, 225, 4, 56, 11, 0]);
    console.log('R901 English lookups',routes,'registered questions',keys.size,'short answers',texts);
  }
  const d=data.courses.find(x=>x.name==='it');
  for(const [id,t] of Object.entries({...d.tasks,...d.more}))if(!/\.r901\./.test(id)){
    titles.add(t.title);
    for(const q of t.pair)prompts.add(q.prompt);
  }
  for(const [rows,bank,key] of [[topics901,labs901,topic901Key]]){
    assert.equal(rows.length,Object.keys(bank).length);
    for(const [n,grade,page,clause,card,title,rule,goal,peer,why] of rows){
      const id=key(n),to='it.'+peer,t=d.more[id];
      assert(m.examples.has(id)&&t.grade===grade&&t.title===title&&!titles.has(title),id);
      assert.equal(m.owners.get(id),'信息科技/'+card);
      titles.add(title);
      assert.equal(t.ref,'information-technology/moe-information-technology-2025/'+clause);
      assert.equal(t.refs[0][1],'学段对照');
      const fig=page+(grade===2?2:1);
      assert(t.book[1]==='印刷第'+page+'页（国家平台第'+fig+'图）',id);
      assert(t.book[2].startsWith('https://r2-ndr.ykt.cbern.com.cn/')&&t.book[2].endsWith('/transcode/image/'+fig+'.jpg'),id);
      pages.add(t.book[2]);clauses.add(t.ref);
      assert(d.standards[t.ref][3].filter(x=>x===id).length===1,id);
      assert(m.byKey.get(t.card).details.some(x=>x.topic===id&&x.rule===rule&&x.page>0),id);
      for(const [a,b] of [[id,to],[to,id]])assert(m.relations.get(m.owners.get(a)).some(x=>x.start===a&&x.example===b&&x.why&&x.to===m.owners.get(b)),a);
      const qs=m.exercises(m.examples.get(id));
      assert.equal(qs.length,2);
      for(const [i,q] of qs.entries()){
        assert(q.id===id+(i?'.transfer':'.basic')&&q.prompt&&!prompts.has(q.prompt)&&q.feedback&&q.hint,q.id);
        assert.equal(new Set(q.options).size,3);
        assert.equal(q.answer.slice(4),q.options['ABC'.indexOf(q.answer[0])]);
        prompts.add(q.prompt);
      }
    }
  }
  console.log('R901',seen.size,'individual models,',topics901.length,'new topics,',pages.size,'guide pages,',clauses.size,'stage references');
}
const bySubject={};
const version=w.version||(w.media?'R850':'R849');
const includesMedia=id=>w.media?.(grades.lessons[id]);
const bound=id=>w.has(id)||includesMedia(id)||w.paired?.(id);
if(w.media){
  const ear=[],pictures=[];
  for(const [id,e] of m.examples)if(e[1]>=1&&e[1]<=9&&id.startsWith('english.')){
    for(const q of m.exercises(e)){
      const parent=grades.lessons[id]?.practiceTopic;
      if(parent){
        assert(id.startsWith(parent+'@')&&w.focused(parent)&&!includesMedia(id),id);
        if(q.audio||q.image)assert(w.questionMedia(q),q.id);
        if(q.image)assert(q.readingFrame?.marks.length,q.id);
        continue;
      }
      if(q.audio)ear.push(q);
      if(q.image)pictures.push(q);
      if(q.audio||q.image)assert(includesMedia(id)&&w.questionMedia(q),q.id);
    }
  }
  assert.equal(ear.filter(q=>q.id).length,644);
  assert.equal(ear.filter(q=>!q.id).length,37);
  assert.equal(new Set(ear.filter(q=>q.id).map(q=>q.audio)).size,642);
  assert.equal(new Set(ear.map(q=>q.audio)).size,647);
  assert.equal(pictures.length,29);
  console.log('English with media',ear.length,pictures.length);
}
const table=[['学科','知识卡或资料','原库主任务','按要点接入','仅共享卡片教具','尚无内置教具']];
for(const k of [...groups.keys()].sort()){
  const ids=groups.get(k),subject=source.get(ids[0]);
  const specific=ids.filter(bound).length, shared=w.hasCard(k)?ids.length-specific:0;
  const row=[ids.length,specific,shared,ids.length-specific-shared];
  const sums=bySubject[subject]??=[0,0,0,0];
  row.forEach((v,i)=>sums[i]+=v);
  table.push([subject,k.slice(subject.length+1),...row]);
}
const report='\ufeff'+table.map(row=>row.map(x=>'"'+String(x).replaceAll('"','""')+'"').join(',')).join('\n')+'\n';
const file=path.join(root,'handoff',version,'interaction-coverage.csv');
if(process.argv.includes('--write'))fs.writeFileSync(file,report);
assert(fs.readFileSync(file,'utf8')===report,'Regenerate interaction-coverage.csv with --write');
if(context.window.capture.recent)for(const [subject,row] of Object.entries(bySubject))assert.equal(row[3],0,subject);
console.table(bySubject);
console.log({originals,extra,images,audio,themes,registered:w.ids().length,keys:w.keys().length,
  specific:Object.values(bySubject).reduce((n,r)=>n+r[1],0),
  shared:Object.values(bySubject).reduce((n,r)=>n+r[2],0),
  missing:Object.values(bySubject).reduce((n,r)=>n+r[3],0)});
