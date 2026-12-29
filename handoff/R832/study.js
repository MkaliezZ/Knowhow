// Both the service and the self-contained download use the same ordered layers.
function startStudy(newCards, previous, core, hosted, supplement, grades, audit) {
  const extended = {
    ...grades,
    cards:grades.cards.concat(previous.cards, newCards.cards),
    links:grades.links.concat(previous.links, newCards.links),
    lessons:{...grades.lessons, ...previous.lessons, ...newCards.lessons},
    updates:newCards.updates
  };
  mountReviewedConcepts(core, hosted, supplement, extended, audit);
}

function studyModel(core, supplement, grades) {
  const key = c => c.subject + '/' + c.title;
  const byKey = new Map(core.cards.map(c=>[key(c), c]));
  for (const c of [...supplement.cards, ...grades.cards]) byKey.set(key(c), c);
  for (const k of grades.retired) byKey.delete(k);
  const examples = new Map();
  const cards = [...byKey.values()];
  const relations = new Map();
  for (const c of cards) {
    relations.set(key(c), []);
    for (const e of c.examples) examples.set(e[0], e);
  }
  for (const e of Object.values({...core.linked,...supplement.linked})) examples.set(e[0],e);
  for (const [from,to,why,a,b,scope] of [...core.links,...supplement.links,...grades.links]) {
    const left = grades.moves[a] || from, right = grades.moves[b] || to;
    relations.get(left).push({to:right, why, example:b, start:a, scope, forward:true});
    relations.get(right).push({to:left, why, example:a, start:b, scope, forward:false});
  }
  function exercises(e) {
    const [id,,,,item,observation] = e;
    const lesson = grades.lessons[id];
    if (lesson) {
      const labels = lesson.usage === '课堂观察' ? ['听说活动一','听说活动二'] : ['基础题','迁移题'];
      const pair = lesson.pair.map((q,i)=>({...q,label:labels[i]}));
      if (lesson.quiz) pair.push({...lesson.quiz,label:lesson.usage==='课堂观察'?'口头练习':'独立自测'});
      return pair;
    }
    if (supplement.practice[id]) {
      const [prompt,answer,feedback] = supplement.practice[id];
      return [{prompt,answer,feedback,label:'独立自测'}];
    }
    if (observation) return [{prompt:observation.activity,answer:observation.look_for,label:'课堂观察'}];
    if (!item) return [];
    const [qid,prompt,options,answer,feedback] = item;
    return [{id:qid,prompt,options,answer,feedback,label:'例题'}];
  }
  return {cards,key,byKey,examples,relations,exercises};
}

function mountConcepts(core, hosted, supplement, grades) {
  const model = studyModel(core,supplement,grades);
  const {byKey, cards, key, exercises, examples, relations} = model;
  const {icon,badge,sky,logo} = studyArt;
  const $ = id => document.getElementById(id);
  const root = $('concepts');
  const surface = document.querySelector('header.masthead');
  const storageKey = 'knowhow.study.v1';
  let stored = true;
  let saved = {bookmarks:[], recent:[], retry:{}, last:{}, done:{}};
  try {
    const prior = JSON.parse(localStorage.getItem(storageKey));
    if (prior && Array.isArray(prior.bookmarks) && Array.isArray(prior.recent)) saved = {...saved,...prior};
  } catch { stored = false; }
  const remember = () => {
    try { localStorage.setItem(storageKey,JSON.stringify(saved)); }
    catch { stored=false; }
  };
  const state = {tab:'home', q:'', subject:'', band:'', grade:'', page:0, course:'', example:'', step:0};
  const sections = {home:'学习首页',catalog:'知识库',saved:'我的收藏',review:'复习清单',recent:'最近学习'};
  const gradeText = n => n ? n+' 年级' : '学前';
  const norm = s => s.normalize('NFKC').toLowerCase().replace(/\s+/g,'');
  const allSubjects = [...new Set(['物理','化学','生物','地理', ...cards.map(c=>c.subject)])];
  const searchData = new Map(cards.map(c=>[key(c),norm([c.subject,c.title,c.rule].join(' '))]));
  const exampleText = new Map([...examples].map(([id,e])=>[id,norm(e[3]+' '+(grades.lessons[id]?.focus||''))]));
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
  for(const [tab,glyph] of Object.entries({home:'home',catalog:'shelf',saved:'bookmark',review:'repeat',recent:'calendar'})) {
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
  foot.append(help,node('small','',hosted?'本地服务 · R832':'离线版 · R832'));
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
    '',g=>filter({grade:g,band:''}));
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
      node('p','','选择题答错后会进入复习清单。下次答对自动移出。其他题可对照参考答案自行判断。'),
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
    if (state.course || state.tab==='home') state.tab='catalog';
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
    return (!state.grade||+state.grade===e[1])&&(!state.band||state.band==='新增'||state.band===e[2]);
  }
  function cardGrid(items) {
    const grid=node('div','study-grid');
    for(const c of items) {
      const card=node('article','study-card');
      const k=key(c);
      card.dataset.key=k;
      const match=c.examples.find(e=>matchesGrade(e)&&state.q&&exampleText.get(e[0]).includes(norm(state.q)));
      const last=state.tab==='review'?saved.retry[k]?.[0]:saved.last[k];
      const current=(state.tab==='review' && examples.get(last?.example))||match||
        c.examples.find(e=>matchesGrade(e)&&e[0]===last?.example)||c.examples.find(matchesGrade)||c.examples[0];
      const open=btn('',()=>openCard(c,current[0],current[0]===last?.example?last.step:0),'open-card');
      const bar=node('span','tag-line');
      const tag=node('span','study-tag',c.subject);
      tag.dataset.subject=c.subject;
      bar.append(tag,node('span','',gradeText(current[1])));
      const hit=match && grades.lessons[match[0]];
      const rule=node('span','study-summary',hit?.focus?hit.focus+' · '+hit.subrule:c.rule);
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
  const picks=['物理/透镜成像','化学/酸碱指示剂的变色','生物/鸟的肺与气囊','物理/白光的色散','生物/生态金字塔','化学/金刚石与石墨'];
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
    for(const s of allSubjects.slice(0,4)) {
      const b=btn('',()=>navigate('catalog',{subject:s}),'subject-tile');
      b.dataset.subject=s;
      const copy=node('span');
      copy.append(node('strong','',s),node('small','',cards.filter(c=>c.subject===s).length+' 个知识点'));
      b.append(copy,art(badge(s),'tile-illustration'));
      subjects.append(b);
    }
    body.append(subjects);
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
      if(state.band==='新增'&&!grades.updates.includes(key(c))) return false;
      const general=searchData.get(key(c)).includes(q);
      if(!c.examples.some(e=>matchesGrade(e)&&(general||exampleText.get(e[0]).includes(q)))) return false;
      if(!state.subject&&state.tab==='catalog'&&seen.has(c.rule)) return false;
      seen.add(c.rule);
      return true;
    });
  }
  function browse() {
    const filters=node('div','study-filters');
    const items=candidates();
    const select=field('学科',[['全部学科',''],...allSubjects],state.subject,s=>filter({subject:s}));
    const bands=field('学段',[['全部学段',''],'小学','初中','高中','学前', ...(state.tab==='catalog'?[['本次新增','新增']]:[])],
      state.band,b=>filter({band:b,grade:''}));
    filters.append(select,bands,btn('清除筛选',()=>filter({grade:'',band:'',subject:'',q:''}),'subtle','refresh'));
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
    const pages=Math.ceil(items.length/12);
    state.page=Math.min(pages-1,state.page);
    body.append(cardGrid(items.slice(state.page*12,state.page*12+12)));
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
  function render() {
    body.replaceChildren();
    search.value=state.q;
    year.value=state.grade;
    title.textContent=state.course?'知识点学习':sections[state.tab];
    track();
    if(state.course) study(byKey.get(state.course));
    else if(state.tab==='home') home();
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
    if(lesson) {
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
    if(target && !variants.includes(target) && relations.get(k).some(r=>r.start===state.example)) variants.push(target);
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
    const flag=node('span','study-tag',c.subject+' · '+e[2]+' '+gradeText(e[1]));
    flag.dataset.subject=c.subject;
    summary.append(flag,node('h2','',c.title),node('p','',c.rule));
    if(k==='物理/透镜成像') summary.append(lensDemo());
    const versions=cards.filter(x=>x.rule===c.rule);
    if(versions.length>1) {
      const pick=node('label','switch-subject','同一规律的学科示例');
      pick.append(field('同一规律的其他学科',versions.map(x=>[x.subject,key(x)]),k,
        value=>openCard(byKey.get(value))));
      summary.append(pick);
    }
    const work=node('section','lesson-task');
    const heading=node('div','lesson-heading');
    heading.append(node('h3','','动手练习'));
    if(variants.length>1) heading.append(field('选择例题',variants.map(row=>[gradeText(row[1])+' · '+(grades.lessons[row[0]]?.focus||row[3]),row[0]]),
      e[0],v=>{state.example=v;state.step=0;show(true,true);}));
    work.append(heading,node('p','task-title',e[3]));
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
      if(add) arr.unshift(pointer);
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
        player.src=(hosted?'/audio/':'audio/')+encodeURIComponent(task.audio);
        player.setAttribute('aria-label','播放题目录音');
        quiz.append(player);
      }
      if(!observed&&tasks.length===1 && task.label!=='例题') quiz.append(node('small','',task.label));
      quiz.append(node('p','question-text',task.prompt));
      if(task.image) {
        const picture=node('img');
        picture.src=task.image;picture.alt=task.caption||'题目配图';
        quiz.append(picture);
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
      const submit=btn(right<0?'查看参考答案':'核对答案',reveal,'study-primary');
      if(right>=0) submit.disabled=true;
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
      function record(correct) {
        saved.done[k]=true;
        changeQueue(!correct,true);
      }
      function advance() {
        const remaining=saved.retry[k]?.find(x=>x.step!==state.step||x.example!==e[0]);
        if(state.tab==='review' && remaining) {
          state.example=remaining.example; choose(remaining.step); return;
        }
        if(state.tab!=='review'&&tasks[state.step+1]) { choose(state.step+1); return; }
        const items=candidates();
        const position=items.indexOf(c);
        const next=items[(position+1)%items.length];
        if(!next||next===c) navigate(state.tab);
        else {
          const retry=state.tab==='review' && saved.retry[key(next)]?.[0];
          openCard(next,retry?.example,retry?.step);
        }
      }
      function reveal() {
        if(right>=0 && choice<0) return;
        output.hidden=false;
        const correct=choice===right;
        actions.replaceChildren();
        if(right>=0) {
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
        const nextLabel=state.tab==='review'?'继续复习':tasks[state.step+1]?.label||'下一个知识点';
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
    if(hosted) work.append(btn('查看原任务与诊断练习',()=>run(async()=>{
      history.pushState(null,'','#topic='+encodeURIComponent(e[0]));
      await select(e[0],false);
      for(const item of navButtons.values()) item.removeAttribute('aria-current');
    }),'subtle','book'));
    left.append(summary,work);
    const peers=relations.get(k);
    if(peers.length) {
      rail.append(node('h3','','关联知识点'));
      for(const route of peers) {
        const dest=byKey.get(route.to), sample=examples.get(route.example);
        const label=(dest.subject===c.subject?'':'跨科')+(route.scope===2?'观察活动':route.forward?'应用':'回顾');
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
