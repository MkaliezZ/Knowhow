// Preserve the selected example when it has a registered question. Otherwise
// prefer an actual question among the already grade-filtered options.
function preferRegisteredPair885(course,code,choices) {
  const index=choices.findIndex(id=>(course.tasks[id]||course.more[id])?.refs?.some(
    ([k,scope])=>k===code&&['两题','基础题','迁移题'].includes(scope)));
  if(index>0)choices.unshift(choices.splice(index,1)[0]);
  return choices;
}
// Both the service and the self-contained download use the same ordered layers.
function startStudy(newCards, previous, core, hosted, supplement, grades, audit) {
  registerR851();
  registerR852();
  registerR853();
  registerAtlas854(grades);
  registerDeep855(grades);
  registerEarth856(grades);
  registerR849(core, supplement, grades);
  registerPrimary857(grades);
  registerExpand858(grades);
  registerLearn859(grades);
  registerPractice860(grades);
  registerTopics861(grades);
  registerItExtra861(grades);
  registerTopics862(grades);
  registerTopics863(grades);
  registerTopics864(grades);
  registerTopics865(grades);
  registerTopics866(grades);
  registerTopics867(grades);
  registerTopics868(grades);
  registerTopics869(grades);
  registerTopics870(grades);
  registerTopics871(grades);
  registerTopics872(grades);
  registerTopics873(grades);
  registerTopics874(grades);
  registerTopics875(grades);
  registerTopics876(grades);
  registerTopics877(grades);
  registerTopics878(grades);
  registerTopics879(grades);
  registerTopics880(grades);
  registerTopics881(grades);
  registerTopics882(grades);
  registerTopics883(grades);
  registerTopics884(grades);
  registerTopics885(grades);
  registerTopics886(grades);
  registerTopics887(grades);
  registerTopics888(grades);
  registerTopics889(grades);
  registerTopics890(grades);
  registerTopics891(grades);
  registerTopics892(grades);
  registerTopics893(grades);
  registerTopics894(grades);
  registerTopics895(grades);
  registerTopics896(grades);
  registerTopics897(grades);
  registerTopics898(grades);
  registerTopics899(grades);
  registerTopics900(grades);
  registerTopics901(grades);
  registerEnglishPractice899(pairs901,901,5);
  registerEnglishPractice899(pairs900,900,4);
  registerEnglishPractice899(pairs899,899,3);
  registerRecords898();
  registerRecords897();
  grades.links.push(...bridges897);
  registerRecords896();
  grades.links.push(...bridges896);
  registerRecords895();
  grades.links.push(...bridges895);
  registerRecords894();
  grades.links.push(...bridges894);
  grades.links.push(...bridges893);
  grades.links.push(...comparisons892);
  const extended = {
    ...grades,
    cards:grades.cards.concat(previous.cards, newCards.cards),
    links:grades.links.concat(previous.links, newCards.links),
    lessons:{...grades.lessons, ...previous.lessons, ...newCards.lessons},
    updates:newCards.updates
  };
  mountReviewedConcepts(core, hosted, supplement, extended, audit);
}

// Keep the existing card order and senior examples. Material-only exercises
// remain searchable by ID without adding a card for each textbook example.
function attachCourses(byKey,grades,supplement,materials,owners,standards) {
  for (const d of [...window.humanities,...window.extendedCourses]) {
    const subject=d.subject;
    for (const {title,rule} of d.cards || []) {
      const key=subject+'/'+title;
      if (byKey.has(key)) throw Error('Duplicate lesson card '+key);
      byKey.set(key,{subject,title,rule,examples:[]});
    }
    for (const [ref,entry] of Object.entries(d.standards)) standards.set(ref,entry);
    for (const group of [d.tasks,d.more]) for (const [id,t] of Object.entries(group)) {
      if (t.previousCard) {
        const old=byKey.get(t.previousCard);
        old.examples=old.examples.filter(e=>e[0]!==id);
      }
      const quiz=supplement.practice[id];
      grades.lessons[id]={...t,usage:t.status,
        quiz:quiz && {prompt:quiz[0],answer:quiz[1],feedback:quiz[2]}};
      const k=t.card || subject+'/资料/'+id;
      const row=[id,t.grade,t.band,t.title,null,null,t.goal];
      if (t.card) {
        const c=byKey.get(k);
        const pos = c.examples.findIndex(e=>e[0]===id);
        if (pos < 0) c.examples.push(row);
        else if (window.extendedCourses.includes(d)) c.examples[pos]=row;
      } else materials.push({subject,title:t.title,rule:t.goal,examples:[row],material:k});
      owners.set(id,k);
    }
    for (const detail of d.details) {
      const c=byKey.get(owners.get(detail.topic));
      (c.details??=[]).push(detail);
    }
  }
}

function studyModel(core, supplement, grades) {
  const key = c => c.material || c.subject + '/' + c.title;
  const byKey = new Map(core.cards.map(c=>[key(c), c]));
  for (const c of [...supplement.cards, ...grades.cards]) byKey.set(key(c), c);
  for (const k of grades.retired) byKey.delete(k);
  // Keep the identity of older exercises when a card gains two new steps.
  const previous=new Map();
  for(const c of byKey.values()) for(const e of c.examples) previous.set(e[0],exercises(e));
  for(const e of Object.values({...core.linked,...supplement.linked})) previous.set(e[0],exercises(e));
  const {materials,owners,standards}=academy.attach(byKey,grades,supplement);
  attachCourses(byKey,grades,supplement,materials,owners,standards);
  const examples = new Map();
  const cards = [...byKey.values()];
  for(const c of materials) byKey.set(key(c),c);
  const relations = new Map();
  for (const c of byKey.values()) {
    relations.set(key(c), []);
    for (const e of c.examples) examples.set(e[0], e);
  }
  for (const e of Object.values({...core.linked,...supplement.linked})) if(!examples.has(e[0])) examples.set(e[0],e);
  for (const [from,to,why,a,b,scope] of [...core.links,...supplement.links,...grades.links]) {
    const left = owners.get(a) || grades.moves[a] || from, right = owners.get(b) || grades.moves[b] || to;
    relations.get(left).push({to:right, why, example:b, start:a, scope, forward:true});
    relations.get(right).push({to:left, why, example:a, start:b, scope, forward:false});
  }
  function exercises(e) {
    const [id,,,,item,observation] = e;
    const lesson = grades.lessons[id];
    if (lesson) {
      const labels = lesson.usage === '课堂观察' ? ['听说活动一','听说活动二'] : ['基础题','迁移题'];
      const pair = lesson.pair.map((q,i)=>({...q,label:q.label||labels[i]}));
      if (lesson.quiz) pair.push({...lesson.quiz,label:lesson.usage==='课堂观察'?'口头练习':'独立自测'});
      return pair;
    }
    if (supplement.practice[id]) {
      const [prompt,answer,feedback] = supplement.practice[id];
      return [{prompt,answer,feedback,label:'独立自测'}];
    }
    if (observation) return [{prompt:observation.activity,answer:observation.look_for,feedback:observation.support,label:'课堂观察'}];
    if (!item) return [];
    const [qid,prompt,options,answer,feedback] = item;
    return [{id:qid,prompt,options,answer,feedback,label:'例题'}];
  }
  function migrate(old) {
    const retry={}, last={};
    const remap=({example,step})=>{
      const item=previous.get(example)?.[step];
      const e=examples.get(example);
      if(!item||!e) return;
      const index=exercises(e).findIndex(q=>item.id?q.id===item.id:q.prompt===item.prompt);
      if(index>=0) return {example,step:index};
    };
    for(const [k,items] of Object.entries(old.retry||{})) for(const item of items) {
      const ptr=remap(item);
      if(ptr) (retry[owners.get(ptr.example)||k]??=[]).push(ptr);
    }
    for(const [k,item] of Object.entries(old.last||{})) {
      const ptr=remap(item);
      if(ptr) last[owners.get(ptr.example)||k]=ptr;
    }
    return {...old,retry,last};
  }
  return {cards,key,byKey,examples,relations,exercises,owners,standards,migrate};
}

function mountConcepts(core, hosted, supplement, grades) {
  const model = studyModel(core,supplement,grades);
  const practiceLinks=practiceLinks865([...window.studyData,...window.humanities,...window.extendedCourses],model,grades,workshops);
  const {byKey, cards, key, exercises, examples, relations,owners,standards} = model;
  const supportsMedia=id=>workshops.media(grades.lessons[id]);
  const courses=[...academy.data,...window.humanities,...window.extendedCourses];
  const courseBySubject=new Map(courses.map(d=>[d.subject,d]));
  const {icon,sky,logo} = studyArt;
  const {badge}=academy;
  const $ = id => document.getElementById(id);
  const root = $('concepts');
  const surface = document.querySelector('header.masthead');
  const storageKey = 'knowhow.study.v2';
  let stored = true;
  let saved = {bookmarks:[], recent:[], retry:{}, last:{}, done:{}};
  try {
    let prior = JSON.parse(localStorage.getItem(storageKey));
    if(!prior) {
      const old=JSON.parse(localStorage.getItem('knowhow.study.v1'));
      if(old) prior=model.migrate(old);
    }
    if (prior && Array.isArray(prior.bookmarks) && Array.isArray(prior.recent)) {
      if (!prior.expanded849) remapR849(prior);
      saved = {...saved,...prior};
    }
  } catch { stored = false; }
  saved.expanded849=true;
  const remember = () => {
    try { localStorage.setItem(storageKey,JSON.stringify(saved)); }
    catch { stored=false; }
  };
  let recallMode=false;
  const state = {tab:'home', q:'', subject:'', band:'', grade:'', page:0, course:'', example:'', step:0};
  const sections = {home:'学习首页',catalog:'知识库',reference:'课标与原题',saved:'我的收藏',review:'复习清单',recent:'最近学习'};
  const gradeText = n => n ? n+' 年级' : '学前';
  const norm = s => s.normalize('NFKC').toLowerCase().replace(/\s+/g,'');
  const allSubjects = [...new Set([...academy.subjects, ...cards.map(c=>c.subject)])];
  const searchData = new Map([...byKey.values()].map(c=>[key(c),norm([c.subject,c.title,c.rule].join(' '))]));
  const exampleText = new Map([...examples].map(([id,e])=>[id,norm(e[3]+' '+(grades.lessons[id]?.focus||''))]));
  for(const c of cards) for(const {topic,title,rule} of c.details||[])
    exampleText.set(topic,exampleText.get(topic)+' '+norm(title+' '+rule));
  const node = (tag,cls='',text='') => {
    const n=document.createElement(tag);
    if(cls) n.className=cls;
    n.textContent=text;
    return n;
  };
  const art = (html,cls='symbol') => {
    const span=node('span',cls);
    span.innerHTML=html; // Only static artwork from study-art.js.
    return span;
  };
  function btn(text, action, cls='', glyph='') {
    const b=node('button',cls);
    b.type='button';
    if(glyph) b.append(art(icon(glyph)));
    if(text) b.append(node('span','',text));
    b.onclick=action;
    return b;
  }
  function tool(label, action, glyph, cls='') {
    const b=btn('',action,'icon-btn '+cls,glyph);
    b.title=label;
    b.setAttribute('aria-label',label);
    return b;
  }
  function ref(label,url) {
    const link=node('a','study-ref',label);
    link.href=url;
    link.target='_blank';
    link.rel='noopener noreferrer';
    link.append(art(icon('external')));
    return link;
  }
  function field(name,values,value,change) {
    const select=node('select','study-select');
    select.setAttribute('aria-label',name);
    for (const v of values) select.add(new Option(...(Array.isArray(v)?v:[v,v])));
    select.value=value;
    select.onchange=()=>change(select.value);
    return select;
  }
  function fold(title) {
    const box=node('details','study-fold');
    box.append(node('summary','',title));
    return box;
  }
  const shade = node('div','rail-shade');
  const rail = node('div','rail-body');
  const railNav = node('nav','rail-nav');
  const advanced = [...surface.querySelectorAll('button[data-view]')].filter(b=>b.dataset.view!=='concepts');
  const brand = btn('Knowhow',()=>navigate('home'),'study-brand');
  brand.prepend(art(logo));
  const menu = tool('打开导航',()=>toggleMenu(!document.body.classList.contains('menu-open')),'menu','mobile-menu');
  const brandRow=node('div','brand-row');
  brandRow.append(brand,menu);
  const navButtons = new Map();
  for(const [tab,glyph] of Object.entries({home:'home',catalog:'shelf',saved:'bookmark',review:'repeat',recent:'calendar',reference:'cap'})) {
    const b=btn(sections[tab],()=>navigate(tab),'rail-item',glyph);
    b.dataset.tab=tab;
    if(tab==='home') b.dataset.view='concepts';
    navButtons.set(tab,b);
    railNav.append(b);
  }
  function toggleMenu(open) {
    document.body.classList.toggle('menu-open',open);
    menu.setAttribute('aria-expanded',String(open));
    menu.setAttribute('aria-label',open?'收起导航':'打开导航');
  }
  shade.onclick=()=>toggleMenu(false);
  rail.append(railNav);
  if(hosted) {
    rail.append(node('p','rail-label','进阶学习'));
    const group=node('nav','rail-nav');
    for(const b of advanced) {
      b.className='rail-item';
      b.prepend(art(icon(({essentials:'stack',library:'book',practice:'quiz',history:'chart'})[b.dataset.view])));
      b.addEventListener('click',()=>{
        for(const item of navButtons.values()) item.removeAttribute('aria-current');
        toggleMenu(false);
        window.scrollTo(0,0);
      });
      group.append(b);
    }
    rail.append(group);
  }
  rail.append(node('p','rail-label','教学资料'));
  for(const [label,url,glyph] of [['理化生课标索引','science-index.html','cap'],['五项复核与练习','review-r830.html','quiz']]) {
    const a=ref(label,url);
    a.className='rail-item';
    a.prepend(art(icon(glyph)));
    rail.append(a);
  }
  const help=btn('使用帮助',showHelp,'rail-item','info');
  const foot=node('div','rail-foot');
  foot.append(help,node('small','',hosted?'本地服务 · R833':'离线版 · R833'));
  rail.append(foot);
  surface.replaceChildren(brandRow,rail);
  document.body.append(shade);
  document.body.classList.add('study-app');
  const toolbar=node('header','study-top');
  const title=node('h1','study-title');
  const search=node('input','study-search');
  search.type='search';
  search.setAttribute('aria-label','搜索知识点');
  search.placeholder='搜索知识点、例题…';
  const searchWrap=node('label','search-wrap');
  searchWrap.append(art(icon('search')), search, node('kbd','','/'));
  const year=field('例题年级',[['全部年级',''],...Array.from({length:13},(_,i)=>[gradeText(i),String(i)])],
    '',g=>filter({grade:g,band:state.tab==='reference'||['新增','互动'].includes(state.band)?state.band:''}));
  toolbar.append(title,searchWrap,year);
  const body=node('div','study-body');
  root.replaceChildren(toolbar,body);
  root.classList.add('study');
  const feedback=node('div','study-toast');
  feedback.setAttribute('role','status');
  document.body.append(feedback);
  let timeout;
  function toast(text) {
    feedback.textContent=text;
    feedback.classList.add('visible');
    clearTimeout(timeout);
    timeout=setTimeout(()=>feedback.classList.remove('visible'),2200);
  }
  function showHelp() {
    toggleMenu(false);
    const dialog=node('dialog','study-help');
    dialog.append(tool('关闭',()=>dialog.close(),'close'),node('h2','','怎样使用 Knowhow'),
      node('p','','按 / 搜索，或在知识库里选学科和年级。点卡片读规律，先自己答题，再核对解析。'),
      node('p','','在知识库筛选互动演示，动手调参数或换词。答错的选择题和数值题进入复习清单，下次答对自动移出。其他题可对照参考答案自行判断。'),
      node('p','','课标与原题可查九科的任务、题号、课标条款和来源。年级筛选依据例题，跨年级资料另有说明。'),
      node('p','','收藏、最近学习和复习清单只保存在当前浏览器中。这里的练习独立于本地服务的诊断档案。查看外部教材与课标原页需要联网。'),
      btn('知道了',()=>dialog.close(),'study-primary'));
    dialog.onclose=()=>dialog.remove();
    document.body.append(dialog);
    dialog.showModal();
  }
  const track = () => {
    for(const [tab,b] of navButtons) {
      if(tab===state.tab) b.setAttribute('aria-current','page');
      else b.removeAttribute('aria-current');
      const n=tab==='saved'?saved.bookmarks.length:tab==='review'?Object.keys(saved.retry).length:0;
      b.querySelector('small')?.remove();
      if(n) b.append(node('small','rail-count',String(n)));
    }
    if(!stored && !rail.querySelector('.storage-warning'))
      rail.append(node('small','storage-warning','浏览器不允许保存，本次记录仅在当前页面有效。'));
  };
  let deck=0;
  function address(replace) {
    const url=new URL(location.href);
    const args=new URLSearchParams(Object.entries(state).filter(([,v])=>v!==''&&v!==0));
    url.hash=args.toString();
    try {
      const depth=(history.state?.depth || 0)+(replace?0:1);
      history[replace?'replaceState':'pushState']({study:true,depth},'',url);
    } catch { /* File readers can disable history. The in-page controls still work. */ }
  }
  function show(replace=false,stay=false) {
    toggleMenu(false);
    if(hosted && root.hidden) switchView('concepts');
    address(replace);
    render();
    if(!stay) window.scrollTo(0,0);
  }
  function navigate(tab, opts={}) {
    Object.assign(state,{tab,course:'',example:'',step:0,page:0,q:'',subject:'',band:'',grade:''},opts);
    show();
  }
  function filter(changes) {
    if (state.course && state.tab!=='reference' || state.tab==='home') state.tab='catalog';
    Object.assign(state,{course:'',example:'',step:0,page:0},changes);
    show(true,true);
  }
  search.addEventListener('input',()=>filter({q:search.value}));
  document.addEventListener('keydown',event=>{
    if(event.key==='Escape') toggleMenu(false);
    if(event.key==='/' && !root.hidden && !/INPUT|SELECT|TEXTAREA/.test(event.target.tagName)
      && !document.querySelector('dialog[open]')) {
      event.preventDefault();search.focus();
    }
  });
  function readRoute() {
    const args = new URLSearchParams(location.hash.slice(1));
    if (hosted && args.has('topic')) return;
    const tab=args.get('tab');
    Object.assign(state,{tab:Object.hasOwn(sections,tab)?tab:'home',course:args.get('course')||'',
      q:args.get('q')||'',subject:args.get('subject')||'',grade:args.get('grade')||'',band:args.get('band')||'',
      page:Math.max(0,parseInt(args.get('page'),10)||0),step:Math.max(0,parseInt(args.get('step'),10)||0),
      example:args.get('example')||''});
    // Old bookmarks retain their task ID when its lesson changes card.
    if (state.course && grades.lessons[state.example]?.previousCard===state.course)
      state.course=owners.get(state.example);
    if(!byKey.has(state.course)) state.course='';
    if(hosted) switchView('concepts');
    render();
  }
  window.addEventListener('popstate',readRoute);
  function openCard(c,example='',step=0) {
    const e=c.examples.find(matchesGrade)||c.examples[0];
    Object.assign(state,{course:key(c),example:example||e[0],step});
    show();
  }
  function star(c) {
    const k=key(c);
    const b=tool('收藏',()=>{
      const has=saved.bookmarks.includes(k);
      saved.bookmarks=has?saved.bookmarks.filter(x=>x!==k):[k,...saved.bookmarks];
      remember();track();refreshStar();
      if(state.tab==='saved'&&!state.course) render();
      toast(has?'已取消收藏':'已加入我的收藏');
    },'bookmark','star');
    function refreshStar() {
      const active=saved.bookmarks.includes(k);
      b.setAttribute('aria-pressed',String(active));
      b.title=active?'取消收藏':'收藏';
      b.setAttribute('aria-label',b.title+' · '+c.title);
    }
    refreshStar();
    return b;
  }
  function matchesGrade(e) {
    return (!state.grade||+state.grade===e[1])&&(!state.band||['新增','互动'].includes(state.band)||state.band===e[2]);
  }
  function reviewItems(k) {
    const query=norm(state.q);
    return (saved.retry[k]||[]).filter(({example})=>{
      const row=examples.get(example);
      return row && matchesGrade(row) && (searchData.get(k).includes(query)||exampleText.get(example).includes(query));
    });
  }
  function selection(c) {
    const k=key(c);
    const interactive=state.band==='互动' && !workshops.hasCard(k);
    const available=e=>matchesGrade(e)&&(!interactive||workshops.has(e[0])||supportsMedia(e[0]));
    const detail=state.q&&c.details?.find(x=>norm(x.title).includes(norm(state.q))&&available(examples.get(x.topic)));
    const match=detail?examples.get(detail.topic):c.examples.find(e=>available(e)&&state.q&&exampleText.get(e[0]).includes(norm(state.q)));
    const last=state.tab==='review'?reviewItems(k)[0]:saved.last[k];
    const current=(state.tab==='review' && examples.get(last?.example))||match||
      c.examples.find(e=>available(e)&&e[0]===last?.example)||c.examples.find(available)||c.examples[0];
    const step=current[0]===last?.example?last.step:0;
    return {detail,match,last,current,step};
  }
  function cardGrid(items) {
    const grid=node('div','study-grid');
    for(const c of items) {
      const card=node('article','study-card');
      const k=key(c);
      card.dataset.key=k;
      const {detail,match,last,current,step}=selection(c);
      const open=btn('',()=>openCard(c,current[0],step),'open-card');
      const bar=node('span','tag-line');
      const tag=node('span','study-tag',c.subject);
      tag.dataset.subject=c.subject;
      bar.append(tag,node('span','',gradeText(current[1])));
      if(workshops.hasCard(k)||workshops.has(current[0])||supportsMedia(current[0])||c.material) bar.append(node('span','demo-mark',c.material?'资料':'互动'));
      const hit=match && grades.lessons[match[0]];
      const rule=node('span','study-summary',detail?detail.title+' · '+detail.rule:
        hit?.focus?hit.focus+' · '+(hit.subrule||c.rule):c.rule);
      const status=node('span','card-action',saved.done[k]?'已练习':last?'继续学习':'开始学习');
      status.append(art(icon('next')));
      open.append(bar,node('strong','',c.title),rule,status);
      card.append(open,star(c));
      grid.append(card);
    }
    return grid;
  }
  function sectionHead(text,action,label) {
    const bar=node('div','section-head');
    bar.append(node('h2','',text));
    if(action) {
      const more=btn(label,action,'subtle');
      more.append(art(icon('chevron')));
      bar.append(more);
    }
    return bar;
  }
  const picks=['物理/透镜成像',...academy.sample];
  function home() {
    const resume=saved.recent.find(k=>byKey.has(k));
    const pool=[...new Set([resume,...picks].filter(k=>byKey.has(k)))];
    const k=pool[deck%pool.length], c=byKey.get(k), last=saved.last[k];
    const e=examples.get(last?.example)||c.examples[0];
    const hero=node('section','discovery');
    const intro=node('div','discovery-copy');
    const label=node('div','hero-line');
    label.append(art(icon(last?'repeat':'spark')),node('span','',last?'继续上次学习':'今日探索'),
      node('span','hero-sep',''),node('span','',c.subject+' · '+gradeText(e[1])));
    const actions=node('div','hero-actions');
    const start=btn(last?'继续学习':'开始学习',()=>openCard(c,e[0],last?.step||0),'sunny');
    start.append(art(icon('next')));
    actions.append(start,btn('换一张',()=>{deck++;render();},'swap','refresh'));
    const hook=k==='物理/透镜成像'?'同一枚凸透镜，为什么有时放大，有时缩小？':e[3];
    intro.append(label,node('h2','',c.title),node('p','',hook),actions);
    hero.append(art(sky(),'sky-frame'),intro);
    body.append(hero,sectionHead('按学科学习',()=>navigate('catalog'),'全部 '+allSubjects.length+' 科'));
    const subjects=node('div','subject-tiles');
    for(const s of academy.subjects) {
      const b=btn('',()=>navigate('catalog',{subject:s}),'subject-tile');
      b.dataset.subject=s;
      const copy=node('span');
      copy.append(node('strong','',s),node('small','',cards.filter(c=>c.subject===s).length+' 个知识点'));
      b.append(copy,art(badge(s),'tile-illustration'));
      subjects.append(b);
    }
    body.append(subjects);
    if (window.humanities?.length) {
      const links=node('div','study-filters humanities-links');
      for (const {subject} of window.humanities)
        links.append(btn(subject,()=>navigate('catalog',{subject}),'subtle','book'));
      body.append(links);
    }
    const demos=node('div','quick-demo');
    for(const k of academy.sample) {
      const c=byKey.get(k);
      const demo=btn('',()=>openCard(c));
      demo.dataset.subject=c.subject;
      demo.append(node('span','study-tag',c.subject),node('span','',c.title),art(icon('next')));
      demos.append(demo);
    }
    body.append(sectionHead('互动课堂',()=>navigate('catalog',{band:'互动'}),'全部演示'),demos);
    const jump=node('label','lab-jump');
    jump.append(node('strong','','知识点教具'),field('打开互动教具',
      [['选一项，动手试一试',''],...topicLabs.menu()], '', id=>{
        if(id) openCard(byKey.get(owners.get(id)),id);
      }));
    body.append(jump);
    const recent=saved.recent.map(k=>byKey.get(k)).filter(Boolean);
    const choices=(grades.updates||[]).map(k=>byKey.get(k)).filter(Boolean);
    const recentCards=recent.length?recent:choices.length?choices:picks.slice(1).map(k=>byKey.get(k));
    body.append(sectionHead(recent.length?'最近学习':'新收录的知识点',
      ()=>navigate(recent.length?'recent':'catalog',recent.length?{}:{band:'新增'}),'查看全部'),
      cardGrid(recentCards.slice(0,6)));
  }
  function candidates() {
    const pool=state.tab==='saved'?saved.bookmarks.map(k=>byKey.get(k)):state.tab==='review'?
      Object.keys(saved.retry).map(k=>byKey.get(k)):state.tab==='recent'?saved.recent.map(k=>byKey.get(k)):cards;
    const q=norm(state.q);
    const seen=new Set();
    return pool.filter(c=>{
      if(!c||state.subject&&state.subject!==c.subject) return false;
      if(state.tab==='review') return reviewItems(key(c)).length>0;
      if(state.band==='新增'&&!grades.updates.includes(key(c))) return false;
      const interactive=state.band==='互动'&&!workshops.hasCard(key(c));
      const general=searchData.get(key(c)).includes(q);
      if(!c.examples.some(e=>matchesGrade(e)&&(!interactive||workshops.has(e[0])||supportsMedia(e[0]))&&(general||exampleText.get(e[0]).includes(q)))) return false;
      if(!state.subject&&state.tab==='catalog'&&seen.has(c.rule)) return false;
      seen.add(c.rule);
      return true;
    });
  }
  function browse() {
    const filters=node('div','study-filters');
    const items=candidates();
    const select=field('学科',[['全部学科',''],...allSubjects],state.subject,s=>filter({subject:s}));
    const bands=field('学段',[['全部学段',''],'小学','初中','高中','学前', ...(state.tab==='catalog'?[['互动演示','互动'],['本次新增','新增']]:[])],
      state.band,b=>filter({band:b,grade:''}));
    filters.append(select,bands,btn('清除筛选',()=>filter({grade:'',band:'',subject:'',q:''}),'subtle','refresh'));
    const course=courseBySubject.get(state.subject);
    if (state.tab==='catalog' && course && !state.q && state.band!=='新增') {
      // The selected pair may be a second pair on an existing task.
      const lessons=(course.details||[]).filter(x=>matchesGrade(examples.get(x.topic)) &&
        (state.band!=='互动'||workshops.has(x.topic)||supportsMedia(x.topic)||workshops.hasCard(owners.get(x.topic))));
      if (lessons.length) {
        const picker=field('按年级选学',[['按年级选学','']],'',
          id=>{if(id) openCard(byKey.get(owners.get(id)),id,0);});
        for (let g=1;g<=9;g++) {
          const group=node('optgroup');
          group.label=gradeText(g);
          for (const x of lessons) if (examples.get(x.topic)[1]===g)
            group.append(new Option(gradeText(g)+' · '+x.title,x.topic));
          if (group.children.length) picker.append(group);
        }
        filters.append(picker);
      }
    }
    const count=node('span','match-count',items.length+' 个知识点');
    count.setAttribute('role','status');filters.append(count);
    body.append(filters);
    if(!items.length) {
      const box=node('div','empty-state');
      const reason=(state.q||state.grade||state.subject||state.band)?'没有符合筛选条件的知识点':
        ({saved:'点知识卡上的书签，收进这里',review:'答错的选择题和自己标记的题目会出现在这里',recent:'打开一张知识卡，从这里继续学习'})[state.tab];
      box.append(art(icon('book')),node('h2','',reason),btn('浏览知识库',()=>navigate('catalog'),'study-primary'));
      body.append(box);return;
    }
    paginate(items,rows=>body.append(cardGrid(rows)));
  }
  function paginate(items,draw) {
    const pages=Math.max(1,Math.ceil(items.length/12));
    state.page=Math.min(pages-1,state.page);
    draw(items.slice(state.page*12,state.page*12+12));
    if(pages>1) {
      const bar=node('div','study-pager');
      const move=delta=>{state.page+=delta;show(true);};
      const prev=btn('上一页',()=>move(-1),'','back'),next=btn('下一页',()=>move(1));
      next.append(art(icon('next')));
      prev.disabled=state.page===0;
      next.disabled=state.page+1>=pages;
      bar.append(prev,node('span','',state.page+1+' / '+pages),next);
      body.append(bar);
    }
  }
  // A standard can cite just one question, or only the task. Never infer
  // a full pair from a neighbouring entry or an example in another grade.
  function reference() {
    const mode=state.band;
    const controls=node('div','study-filters');
    const filters=[['全部学科',''],...courses.map(d=>d.subject)];
    const types=[['课标条目',''],['非双题登记','部分'],['全部原任务','任务'],['补充题组','补充'],['仅留资料','资料']];
    controls.append(field('学科',filters,state.subject,s=>filter({subject:s})),
      field('资料类型',types,mode,band=>filter({band})),
      btn('清除筛选',()=>filter({grade:'',band:'',subject:'',q:''}),'subtle','refresh'));
    const found=[], q=norm(state.q);
    const lookup=!mode&&/^[a-z]+\./.test(q);
    const gradeOK=(id,t)=>!state.grade||academy.grade(id,t)===+state.grade;
    for(const d of courses) {
      if(state.subject&&state.subject!==d.subject) continue;
      if(lookup||['资料','任务','补充'].includes(mode)) {
        const groups=lookup?[d.tasks,d.more]:[mode==='补充'?d.more:d.tasks];
        for(const group of groups) for(const [id,t] of Object.entries(group)) {
          if(mode==='资料'&&t.card||!gradeOK(id,t)) continue;
          const hit=q?t.pair.findIndex(x=>norm(x.id).includes(q)||(!lookup&&norm(x.prompt).includes(q))):-1;
          if(q&&hit<0&&!norm(lookup?id:[id,t.title,t.goal,t.card,t.focus].join(' ')).includes(q)) continue;
          found.push({d,id,t,hit});
        }
      } else {
        for(const [code,[section,url,goal,ids,selected]] of Object.entries(d.standards)) {
          if(mode==='部分'&&selected) continue;
          if(q&&!norm([code,section,goal].join(' ')).includes(q)) continue;
          const choices=Array.from(new Set([selected,...ids].filter(Boolean))).filter(id=>gradeOK(id,d.tasks[id]||d.more[id]));
          if(mode!=='部分')preferRegisteredPair885(d,code,choices);
          if(choices.length) found.push({d,code,section,url,goal,choices});
        }
      }
    }
    const count=node('span','match-count',found.length+' 条');
    count.setAttribute('role','status');
    controls.append(count);
    body.append(controls,node('p','source-intro',lookup?'已按编号在原任务和补充题组中查找。':'按例题年级筛选。课标登记到任务、单题或两题的范围各有不同，打开练习可查看教材版本和出处。'));
    if(!found.length) body.append(node('p','empty-state','没有找到匹配的条目，试试其他关键词或年级。'));
    paginate(found,rows=>{
      const list=node('div','source-list');
      for(const {d,t,id,code,section,url,goal,choices,hit} of rows) {
        const row=node('article','source-row');
        const tag=node('span','study-tag',d.subject);
        tag.dataset.subject=d.subject;
        const actions=node('div','source-actions');
        const task=i=>d.tasks[i]||d.more[i];
        let chosen=id||choices[0];
        const scope=i=>code?(task(i).refs.find(([k])=>k===code)?.[1]||'仅任务'):t.status;
        const label=i=>gradeText(academy.grade(i,task(i)))+' · '+scope(i)+' · '+(task(i).origin?'补充 · ':'')+task(i).title;
        row.append(tag,node('small','',code||gradeText(academy.grade(id,t))+' · '+t.status+' · '+t.scope),
          node('h3','',section||t.title),node('p','',goal||t.goal));
        if(code) {
          if(choices.length>1) row.append(field('选取登记任务',choices.map(i=>[label(i),i]),chosen,i=>{chosen=i;refresh();}));
          else row.append(node('p','',label(chosen)));
          actions.append(ref('查看课标原件',url));
        } else {
          row.append(node('small','',t.pair.map(q=>q.id).join(' / ')));
        }
        const go=btn('',()=>{
          const c=byKey.get(owners.get(chosen));
          const transfer=hit===1 || ((hit??-1)<0 && task(chosen).pair.length>1 && scope(chosen)==='迁移题');
          openCard(c,chosen,transfer?1:0);
        },'study-primary');
        const warning=node('p','evidence-warning');
        if((choices||[id]).some(i=>task(i).caution)) row.append(warning);
        function refresh() {
          const reason=task(chosen).caution;
          warning.hidden=!reason;
          warning.textContent=reason?'原登记待核 · '+reason:'';
          const owner=byKey.get(owners.get(chosen));
          go.textContent=owner.material?'打开资料练习':'学习 '+owner.title;
        }
        refresh();
        actions.prepend(go);
        row.append(actions);
        list.append(row);
      }
      body.append(list);
    });
  }
  function render() {
    workshops.dispose(body);
    body.replaceChildren();
    search.value=state.q;
    search.placeholder=state.tab==='reference'?'查课标、任务、题号…':'搜索知识点、例题…';
    year.value=state.grade;
    title.textContent=state.course?(byKey.get(state.course).material?'资料练习':'知识点学习'):sections[state.tab];
    track();
    if(state.course) study(byKey.get(state.course));
    else if(state.tab==='home') home();
    else if(state.tab==='reference') reference();
    else browse();
  }
  function evidencePanel(e) {
    const id=e[0], lesson=grades.lessons[id], evidence=supplement.evidence[id];
    const review=supplement.review[id]||{};
    if(!lesson&&!evidence) return null;
    const proof=fold('教材与课标依据');
    function paragraph(text) {
      if(text) proof.append(node('p','',text));
    }
    if(lesson?.refs) {
      if(lesson.caution) paragraph('以下为原登记，引用前请核对 · '+lesson.caution);
      paragraph(lesson.book[0]);
      proof.append(ref(lesson.book[1]||'查看教材来源',lesson.book[2]));
      paragraph(lesson.scope+' · '+lesson.status);
      paragraph(lesson.note);
      for(const [title,url] of Object.values(lesson.activities||{})) proof.append(ref(title,url));
      for(const [title,url] of lesson.readings||[]) {
        if(!lesson.refs.some(([key])=>standards.get(key)[1]===url) && url!==lesson.book[2])
          proof.append(ref('讲解资料 · '+title,url));
      }
      paragraph(lesson.goal);
      if(supplement.pending[id]) paragraph('暂缓原因 · '+supplement.pending[id].reason);
      for(const [code,scope] of lesson.refs) {
        const [section,url,outcome]=standards.get(code);
        proof.append(ref(scope+' · '+section,url));
        paragraph(outcome);
        paragraph(code);
      }
      paragraph(lesson.pair.map(q=>q.id).join(' / '));
      if(lesson.quiz) paragraph('独立自测另编，教材与课标登记对应前两题。');
    } else if(lesson) {
      const {book,standard,system,usage,guidance,pair}=lesson;
      // A rechecked lesson can also have the original task's separate registration.
      if(evidence) {
        const [kind,clause,label,location]=evidence;
        paragraph(label);
        paragraph(location);
        paragraph('原题登记情况 · '+kind);
        if(clause!==null) {
          const [source,section,goal]=supplement.clauses[clause];
          paragraph(section);paragraph(goal);paragraph(source);
        }
      }
      paragraph(book[0]);
      proof.append(ref(book[1],book[2]));
      paragraph(system);
      paragraph(usage+' · '+guidance);
      proof.append(ref(standard[0],standard[1]));
      paragraph(standard[2]);
      paragraph(standard[3]);
      paragraph(pair.map(q=>q.id).join(' / '));
      if(lesson.quiz) paragraph('独立自测另编，教材与课标登记对应前两题。');
    } else {
      const [kind,clause,label,location]=evidence;
      paragraph(label);paragraph(location);paragraph(review.transfer?'两题分条，先列基础题':kind);
      const cite=(key,printed,pages,section)=>{
        const source=supplement.originals[key];
        proof.append(ref([section||source.label,'印刷第 '+printed+' 页','PDF 第 '+pages+' 页'].join(' · '),
          source.url+'#page='+String(pages).split('–')[0]));
      };
      if(clause!==null) {
        const [source,section,goal]=supplement.clauses[clause];
        paragraph(section);paragraph(goal);paragraph(source);
        if(supplement.notes[id]) {
          const [why,printed,pages,key]=supplement.notes[id];
          paragraph(why);cite(key,printed,pages);
        }
        if(review.transfer) {
          const [code,title,goal,why,printed,pages,key]=review.transfer;
          paragraph('迁移题 · '+title);paragraph(goal);paragraph(code);paragraph(why);cite(key,printed,pages);
        }
      } else if(supplement.pending[id]) {
        paragraph('暂缓原因 · '+supplement.pending[id].reason);
        if(review.comparison) {
          const [key,title,printed,pages]=review.comparison;
          const scope=review.edition_grade?'仅供'+review.edition_grade+'年级教材对照':
            review.scope==='XBT'?'跨科旁证':'对照页';
          cite(key,printed,pages,scope+'（未登记） · '+title);
        }
      }
      if(review.book) {
        paragraph(review.book[3]); proof.append(ref(review.book[0],review.book[1]));
      }
      if(supplement.practice[id]) paragraph('本页自测另编，上述证据只适用于原任务。');
    }
    if(review.checks) {
      for(const text of review.judgements||[]) paragraph(text);
      for(const [title,url,,why] of review.checks) {
        paragraph(why);proof.append(ref(title,url));
      }
    }
    return proof;
  }
  function study(c) {
    const k=key(c), variants=[...c.examples].sort((a,b)=>a[1]-b[1]);
    const target=examples.get(state.example);
    if(target && !variants.some(row=>row[0]===state.example) && relations.get(k).some(r=>r.start===state.example)) variants.push(target);
    const e=variants.find(row=>row[0]===state.example)||variants[0];
    const tasks=exercises(e);
    state.example=e[0];
    if(!tasks[state.step]) state.step=0;
    const task=tasks[state.step];
    const pointer={example:e[0],step:state.step};
    const inQueue=()=> (saved.retry[k]||[]).some(x=>x.example===e[0]&&x.step===state.step);
    saved.last[k]=pointer;
    saved.recent=[k,...saved.recent.filter(s=>s!==k)].slice(0,60);
    remember();
    const nav=node('div','study-breadcrumb');
    nav.append(btn(history.state?.depth>1?'返回上一步':'返回'+sections[state.tab],()=>{
      if(history.state?.depth) history.back();
      else {state.course='';state.example='';state.step=0;show(true);}
    },'subtle','back'),star(c));
    const layout=node('div','lesson-layout');
    const left=node('div','lesson-left');
    const summary=node('section','lesson-rule');
    const flag=node('span','study-tag',c.subject+' · '+e[2]+' '+gradeText(e[1])+(c.material?' · 资料任务':''));
    flag.dataset.subject=c.subject;
    summary.append(flag,node('h2','',c.title),node('p','',c.rule));
    if(c.details?.length) {
      const group=node('div','action-list');
      group.setAttribute('role','group');
      group.setAttribute('aria-label','卡内要点');
      for(const item of c.details) {
        const select=btn(item.title,()=>{
          state.example=item.topic;
          state.step=0;
          show(true,true);
        });
        select.setAttribute('aria-pressed',String(item.topic===e[0]));
        group.append(select);
      }
      const longList=c.details.length>8;
      if (longList) {
        const chooser=fold('切换要点（'+c.details.length+'）');
        chooser.append(group);
        summary.append(chooser);
      } else summary.append(group);
      for(const item of c.details) if(item.topic===e[0]) {
        const text=node('p','detail-rule');
        const body=node('span','',item.rule);
        text.append(node('strong','',item.title+'　'),body);
        summary.append(text);
        if(courseBySubject.has(c.subject) && e[1]>=1 && e[1]<=9) {
          const reveal=btn('',()=>{
            body.hidden=!body.hidden;
            reveal.textContent=body.hidden?'核对讲解':'遮住讲解';
            reveal.setAttribute('aria-expanded',String(!body.hidden));
          });
          const mode=btn('',()=>{
            recallMode=!recallMode;
            update();
          });
          const update=()=>{
            body.hidden=recallMode;
            mode.textContent=recallMode?'退出回忆练习':'回忆练习';
            mode.setAttribute('aria-pressed',String(recallMode));
            reveal.hidden=!recallMode;
            reveal.textContent='核对讲解';
            reveal.setAttribute('aria-expanded',String(!body.hidden));
          };
          const controls=node('div','recall-tools');
          controls.append(mode,reveal);
          summary.append(controls);
          update();
        }
      }
    }
    // A related practice task keeps its own card, grade, evidence and saved progress.
    const lesson=grades.lessons[e[0]];
    const visit=id=>openCard(byKey.get(owners.get(id)),id);
    if(lesson?.reviewed) summary.append(node('p','review-result',lesson.reviewed+' · '+lesson.note));
    if(lesson?.caution) summary.append(node('p','evidence-warning','原登记待核 · '+lesson.caution));
    if(lesson?.explanation) {
      const {topic,title}=lesson.explanation;
      const link=btn('读讲解 · '+gradeText(examples.get(topic)[1])+' · '+title,()=>visit(topic),'related-card','book');
      link.dataset.lesson=topic;
      summary.append(link);
    }
    if(lesson?.extensions?.length) {
      const rows=lesson.extensions.map(id=>examples.get(id)).sort((a,b)=>a[1]-b[1]);
      const label=node('label','switch-subject','拓展练习');
      const options=rows.map(([id,g,,title])=>[gradeText(g)+' · '+title,id]);
      label.append(field('拓展练习',[['选择原题组（'+rows.length+'）',''],...options],'',id=>{if(id) visit(id);}));
      summary.append(label);
    }
    const note=studyR849.notes[e[0]];
    if(note && !c.details?.some(item=>item.topic===e[0]) && note!==c.rule) {
      const aside=fold('回忆要点 · '+e[3]);
      aside.classList.add('example-note');
      aside.append(node('p','',note));
      summary.append(aside);
    }
    const hasDirect=workshops.has(e[0]);
    const pairedLab=practiceLinks.get(e[0]);
    const specific=pairedLab||workshops.focused(e[0]);
    if(pairedLab){
      const hint=node('p','review-result','同一知识点的教具 · 可先操作再做本组练习');
      hint.dataset.practiceSource=pairedLab;
      summary.append(hint,workshops.create(pairedLab));
    }else if(specific)summary.append(workshops.create(e[0]));
    if(workshops.hasCard(k)&&!(hasDirect&&workshops.prefersFocused(k)&&!specific)){
      if(specific){
        const more=fold('再看本课的共用教具');more.classList.add('shared-workshop');
        more.append(workshops.card(k,e[0]));summary.append(more);
      }else summary.append(workshops.card(k,e[0]));
    }
    if(hasDirect&&!specific)summary.append(workshops.create(e[0]));
    const themes=Object.values(lesson?.activities||{}).filter(row=>row.length===5);
    if(themes.length) {
      const list=node('section','activity-deck');
      const label=node('label','','活动方案');
      const choice=field('选择活动方案',themes.map(([title],i)=>[title,String(i)]),'0',draw);
      const steps=node('div');
      label.append(choice);
      list.append(label,steps);
      function draw() {
        const [,url,task,product,lookFor]=themes[choice.selectedIndex];
        const show=fold('自查作品');
        show.append(node('p','',lookFor),ref('查看指导纲要附件',url));
        steps.replaceChildren(node('p','',task),node('strong','','留下的作品'),node('p','',product),show);
      }
      draw();
      summary.append(list);
    }
    const coach=sceneCoach.mount(c,e,c.details?.find(x=>x.topic===e[0])?.rule||note,summary,k);
    if(coach) summary.append(coach);
    const versions=c.material?[]:cards.filter(x=>x.rule===c.rule);
    if(versions.length>1) {
      const pick=node('label','switch-subject','同一规律的学科示例');
      pick.append(field('同一规律的其他学科',versions.map(x=>[x.subject,key(x)]),k,
        value=>openCard(byKey.get(value))));
      summary.append(pick);
    }
    const work=node('section','lesson-task');
    const heading=node('div','lesson-heading');
    heading.append(node('h3','','动手练习'));
    work.append(heading);
    if(variants.length>1) {
      const label=r=>gradeText(r[1])+' · '+(grades.lessons[r[0]]?.focus||r[3]);
      const picker=field('选择例题',variants.map(row=>[label(row),row[0]]),
        e[0],v=>{state.example=v;state.step=0;show(true,true);});
      heading.append(picker);
      if(variants.length>12) {
        const row=node('div','task-picker');
        const input=node('input','study-select');
        input.type='search';
        input.placeholder='在 '+variants.length+' 组题中查找…';
        input.setAttribute('aria-label','查找本卡例题');
        const years=field('本卡年级',[['全部年级',''],...Array.from(new Set(variants.map(r=>r[1])),g=>[gradeText(g),String(g)])],
          '',refresh);
        const go=btn('打开首组',()=>picker.onchange(),'subtle');
        function refresh() {
          const text=norm(input.value);
          const list=variants.filter(r=>(!years.value||+years.value===r[1])&&
            (!text||exampleText.get(r[0]).includes(text)));
          picker.replaceChildren(...list.map(r=>new Option(label(r),r[0])));
          go.disabled=picker.disabled=!list.length;
          go.textContent=list.length?'打开首组':'无匹配';
          if(!list.length) picker.append(new Option('无匹配题组',''));
        }
        input.oninput=refresh;
        input.onkeydown=event=>{if(event.key==='Enter') go.click();};
        row.append(years,input,go);
        work.append(row);
      }
    }
    work.append(node('p','task-title',e[3]));
    if(grades.lessons[e[0]]?.subrule) work.append(node('p','',grades.lessons[e[0]].subrule));
    if(e[6]&&!grades.lessons[e[0]]) work.append(node('p','task-title',e[6]));
    if(!tasks.length) work.append(node('p','','此处仅列学习目标。切换上方例题可继续练习。'));
    function choose(i) {
      state.step=i;
      show(true,true);
      const question=body.querySelector('.lesson-task');
      if(question.getBoundingClientRect().top < 0) question.scrollIntoView({block:'start'});
    }
    if(tasks.length>1) {
      const buttons=node('div','task-tabs');
      tasks.forEach((q,i)=>{
        const b=btn(q.label,()=>choose(i));
        b.setAttribute('aria-pressed',String(i===state.step));
        buttons.append(b);
      });
      work.append(buttons);
      if((supportsMedia(e[0])||lesson?.practiceTopic)&&!workshops.questionMedia(task)){
        const media=tasks.findIndex(workshops.questionMedia);
        if(media>=0) work.append(btn('打开'+tasks[media].label+(tasks[media].image?'的读图互动':'的听读互动'),()=>choose(media),'subtle'));
      }
    }
    const rail=node('aside','lesson-side');
    const actions=node('div','lesson-buttons');
    const queue=btn('',()=>changeQueue(!inQueue()),'subtle');
    function queueLabel() {
      queue.replaceChildren(art(icon(inQueue()?'mark':'repeat')),node('span','',inQueue()?'移出复习清单':'加入复习清单'));
      queue.setAttribute('aria-pressed',String(inQueue()));
    }
    function changeQueue(add,silent=false) {
      const arr=(saved.retry[k]||[]).filter(x=>x.example!==e[0]||x.step!==state.step);
      if(add) {
        if(state.tab==='review') arr.push(pointer);
        else arr.unshift(pointer);
      }
      if(arr.length) saved.retry[k]=arr;
      else delete saved.retry[k];
      queueLabel();track();remember();
      if(!silent) toast(add?'已加入复习清单':'已移出复习清单');
    }
    if(task) {
      queueLabel();
      const quiz=node('div','mini-quiz');
      quiz.dataset.question=task.id||e[0];
      const observed=grades.lessons[e[0]]?.usage==='课堂观察'||task.label==='课堂观察';
      if(observed) quiz.append(node('small','','课堂观察 · 不计分'));
      if(task.audio) {
        const player=node('audio');
        player.controls=true;player.preload='none';
        const file=!hosted&&offlineClips.has(task.audio)?task.audio.replace(/\.wav$/i,'.mp3'):task.audio;
        player.src=(hosted?'/audio/':'audio/')+encodeURIComponent(file);
        player.setAttribute('aria-label','播放题目录音');
        quiz.append(player);
        if(e[1]>=1&&e[1]<=9) listening.mount(quiz,player,task);
      }
      if(!observed&&tasks.length===1 && task.label!=='例题') quiz.append(node('small','',task.label));
      quiz.append(node('p','question-text',task.prompt));
      if(task.image) {
        const picture=node('img');
        picture.src=task.image;picture.alt=task.caption||'题目配图';
        quiz.append(picture);
        if(task.readingFrame)inspectFigure899(quiz,picture,task);
        else if(e[1]>=1&&e[1]<=9) pictures.mount(quiz,picture,task);
      }
      const options=task.options||[];
      let right=options.indexOf(task.answer);
      if(right<0 && options.length) {
        const letter=/^([A-H])\s*[.．·、]/.exec(task.answer);
        if(letter && options[letter[1].charCodeAt(0)-65]!==undefined) right=letter[1].charCodeAt(0)-65;
      }
      if(observed) right=-1;
      const output=node('div','result');
      output.setAttribute('role','status');
      output.hidden=true;
      let choice=-1;
      const optionButtons=[];
      const numeric=!observed && Number.isFinite(task.value);
      const short=!observed && !options.length && Array.isArray(task.shortForms) && task.shortForms.length>0;
      const graded=right>=0||numeric||short;
      const submit=btn(graded?'核对答案':'查看参考答案',reveal,'study-primary');
      if(graded) submit.disabled=true;
      const value=node('input');
      // Follow normalize_short_text in src/catalog.rs, including case-sensitive entries.
      const normal=text=>{
        const joined=text.trim().replace(/\s+/gu,' ').replaceAll('’',"'");
        return task.caseSensitive?joined:joined.toLowerCase();
      };
      if(short){
        const entry=node('label','number-entry word-entry',task.caseSensitive?'区分大小写':'我的答案');
        value.type='text';
        value.lang='en';
        value.autocomplete='off';
        value.autocapitalize='none';
        value.spellcheck=false;
        value.placeholder='填写英文';
        value.setAttribute('aria-label',task.caseSensitive?'填写英文，区分大小写':'填写英文');
        value.oninput=()=>{submit.disabled=!normal(value.value)};
        value.onkeydown=event=>{if(event.key==='Enter'&&!event.isComposing) submit.click()};
        entry.append(value);
        quiz.append(entry);
      }else if(numeric) {
        const entry=node('label','number-entry','我的答案');
        value.type='text';
        value.inputMode='decimal';
        value.placeholder='填写数值';
        value.setAttribute('aria-label','填写数值');
        value.oninput=()=>{submit.disabled=!Number.isFinite(numberAnswer());};
        value.onkeydown=event=>{if(event.key==='Enter') submit.click();};
        entry.append(value,node('span','',task.unit||''));
        quiz.append(entry);
        if(task.tolerance) quiz.append(node('small','','允许误差 ±'+task.tolerance));
      }
      function numberAnswer() {
        const text=value.value.normalize('NFKC').trim().replace(/−/g,'-');
        return /^[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?$/.test(text)?Number(text):NaN;
      }
      options.forEach((text,i)=>{
        const b=btn(text,()=>{
          choice=i;
          optionButtons.forEach((b,n)=>b.setAttribute('aria-pressed',String(n===i)));
          submit.disabled=false;
        },'option-row');
        b.setAttribute('aria-pressed','false');
        b.prepend(node('b','',String.fromCharCode(65+i)));
        optionButtons.push(b);quiz.append(b);
      });
      if(task.hint) {
        const hint=node('details','hint');
        hint.append(node('summary','','给我一点提示'),node('p','',task.hint));
        quiz.append(hint);
      }
      function record(correct) {
        saved.done[k]=true;
        changeQueue(!correct,true);
      }
      function advance() {
        if(state.tab!=='review'&&tasks[state.step+1]) { choose(state.step+1); return; }
        if(state.tab==='reference'||state.tab==='recent'||(c.material&&state.tab!=='review')) {
          state.course='';state.example='';state.step=0;show(true);return;
        }
        const items=candidates();
        const position=items.indexOf(c);
        const next=items[(position+1)%items.length];
        if(state.tab==='review'&&next===c) {
          const remaining=reviewItems(k).find(x=>x.step!==state.step||x.example!==e[0]);
          if(remaining) { state.example=remaining.example; choose(remaining.step); return; }
        }
        if(!next||next===c) navigate(state.tab);
        else {
          const {current,step}=selection(next);
          openCard(next,current[0],step);
        }
      }
      function reveal() {
        if(output.hidden===false||right>=0 && choice<0||numeric&&!Number.isFinite(numberAnswer())||short&&!normal(value.value)) return;
        output.hidden=false;
        const delta=Math.abs(numberAnswer()-task.value);
        const correct=short?task.shortForms.some(form=>normal(form)===normal(value.value)):
          numeric?delta<=task.tolerance+Number.EPSILON*Math.abs(task.value):choice===right;
        actions.replaceChildren();
        if(graded) {
          if(numeric||short) value.disabled=true;
          record(correct);
          optionButtons.forEach((b,i)=>{
            b.disabled=true;
            if(i===right||i===choice) {
              b.classList.add(i===right?'right':'wrong');
              b.append(art(icon(i===right?'mark':'close')));
            }
          });
          output.classList.add(correct?'correct':'incorrect');
          output.append(node('strong','',correct?'答对了':'再想一想 · 已加入复习清单'));
        } else {
          output.append(node('strong','','参考答案'));
          const rate=node('div','rate-answer');
          for(const [text,ok] of [[observed?'已完成':'我答对了',true],['需要再练',false]]) {
            rate.append(btn(text,()=>{record(ok);rate.replaceChildren(node('span','',ok?'已记录本次练习':'已加入复习清单'));}));
          }
          output.append(rate);
        }
        output.append(node('p','',task.answer));
        if(task.feedback) output.append(node('p','',task.feedback));
        const nextLabel=state.tab==='review'?'继续复习':tasks[state.step+1]?.label||
          (state.tab==='reference'||state.tab==='recent'||c.material?'返回列表':'下一个知识点');
        const next=btn(nextLabel,advance,'study-primary');
        next.append(art(icon('next')));
        actions.append(next,btn('重试',()=>choose(state.step),'subtle','refresh'),queue);
        if(output.getBoundingClientRect().bottom>window.innerHeight) actions.scrollIntoView({block:'end'});
      }
      actions.append(submit,queue);
      quiz.append(output,actions);
      work.append(quiz);
    }
    const proof=evidencePanel(e);
    if(proof) work.append(proof);
    const drill=lesson?.drills?.[task?.id];
    if(drill) {
      const box=fold('同学段加练 · '+gradeText(e[1]));
      box.dataset.drill=drill.id;
      const [section,url,goal]=standards.get(drill.ref);
      const result=node('p','result');
      result.setAttribute('role','status');
      result.hidden=true;
      box.append(node('p','','原题的课标依据尚不充分。下面是另编的练习，作答不计入原题成绩。'),
        node('p','question-text',drill.prompt));
      const choices=drill.options.map((option,index)=>{
        const choice=btn(option,()=>{
          choices.forEach((b,i)=>b.setAttribute('aria-pressed',String(index===i)));
          const ok=index===drill.answer;
          result.classList.toggle('correct',ok);
          result.textContent=(ok?'答对了。':'再想一想。')+(ok?drill.feedback:goal);
          result.hidden=false;
        },'option-row');
        choice.setAttribute('aria-pressed','false');
        choice.prepend(node('b','','ABC'[index]));
        return choice;
      });
      box.append(...choices,result,ref(section,url),node('p','',drill.id+' · '+drill.ref));
      work.append(box);
    }
    if(hosted&&(!/\.r(849|851|852|853|854|855|856|857|858|859|860|861b?|862|863|864|865|866|867|868|869|870|871|872|873|874|875|876|877|878|879|880|881|882|883|884|885|886|887|888|889|890|891|892|893|894|895|896|897|898|899|900|901)\./.test(e[0])||lesson?.origin)) work.append(btn('查看原任务与诊断练习',()=>run(async()=>{
      const tid=grades.lessons[e[0]]?.origin||e[0];
      history.pushState(null,'','#topic='+encodeURIComponent(tid));
      await select(tid,false);
      for(const item of navButtons.values()) item.removeAttribute('aria-current');
    }),'subtle','book'));
    left.append(summary,work);
    const relevant=relations.get(k).filter(r=>r.to!==k);
    // Keep the selected example's evidence first, even on densely linked cards.
    const peers=[], linked=new Set();
    // Prefer the selected lesson's own comparisons before removing duplicate destinations.
    // On a compulsory lesson, keep links to the same stage ahead of senior examples.
    const compulsory=id=>examples.get(id)?.[1]>=1&&examples.get(id)[1]<=9;
    const rank=r=>(compulsory(e[0])&&!compulsory(r.example)?4:0)+(r.start===e[0]?0:2)+(r.scope==='compare'?0:1);
    for(const r of relevant.sort((a,b)=>rank(a)-rank(b))) {
      if(linked.has(r.to)) continue;
      peers.push(r); linked.add(r.to);
      if(peers.length===4) break;
    }
    if(peers.length) {
      rail.append(node('h3','','关联知识点'));
      for(const route of peers) {
        const dest=byKey.get(route.to), sample=examples.get(route.example);
        const label=(dest.subject===c.subject?'':'跨科')+(route.scope==='compare'?'对照':route.scope===2?'观察活动':route.forward?'应用':'回顾');
        const b=btn('',()=>openCard(dest,route.example,grades.transferFrom[route.start]?.includes(route.example)?1:0),'related-card');
        b.append(node('small','',label+' · '+dest.subject+' · '+gradeText(sample[1])),
          node('strong','',dest.title+'  →'),node('span','',route.why));
        rail.append(b);
      }
    } else {
      const alternatives=cards.filter(d=>d.subject===c.subject && d!==c && d.examples.some(x=>x[1]===e[1])).slice(0,3);
      if(alternatives.length) rail.append(node('h3','','同科选练'));
      for(const dest of alternatives)
        rail.append(btn(dest.title,()=>openCard(dest,dest.examples.find(x=>x[1]===e[1])[0]),'related-card','book'));
    }
    if(['物理','化学','生物'].includes(c.subject)) rail.append(ref('查理化生课标索引','science-index.html'));
    layout.append(left);
    if(rail.childElementCount) layout.append(rail);
    else left.style.gridColumn='1 / -1';
    body.append(nav,layout);
  }
  readRoute();
}
