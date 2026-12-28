(() => {
  'use strict';
  const {items, tasks} = catalog;
  const teacher = typeof answers !== 'undefined';
  const get = id => document.getElementById(id);
  const [subject,grade,book,page,search,activity,kind,pick] =
    ['subject','grade','book','page','search','activity','kind','pick'].map(get);
  const byId = new Map(items.map(r=>[r.id,r]));
  const year = g => g < 10 ? g+' 年级' : ['高一','高二','高三'][g-10];
  const bookName = r => r.name+' · '+r.volume;
  const summary = r => '书影 '+r.pages.map(p=>p.image).join('、');
  const numbers = {书影:'image',印刷:'printed',pdf:'pdf',目录:'contents_page',目录起页:'contents_page'};
  const letter = i => String.fromCharCode(65+i);
  const element = (tag,text,cls) => {
    const n=document.createElement(tag);
    if (text!==undefined) n.textContent=text;
    if (cls) n.className=cls;
    return n;
  };
  const query = new Map(items.map(r => [r.id, [r.id,r.subject,r.title,r.topic,r.unit,r.chapter,
    r.code,year(r.topic_grade),r.location,bookName(r),...r.questions,
    ...r.questions.flatMap(key=>tasks[key].rules.flat())].join(' ').toLowerCase()]));
  const size=80;
  let results=[],offset=0;

  function anchor(label, url) {
    const a=element('a',label);
    a.href=url;
    a.target='_blank';
    a.rel='noopener noreferrer';
    a.referrerPolicy='no-referrer';
    return a;
  }
  function choices(select,label,values) {
    select.replaceChildren(new Option(label,''),
      ...values.map(([v,name])=>new Option(name,v)));
  }
  function filter(preferred=pick.value) {
    const terms=search.value.toLowerCase().trim()
      .replace(/(^|\s)(选修|书影|印刷|pdf|目录|目录起页)\s+(?=\d)/g,'$1$2')
      .split(/\s+/).filter(Boolean);
    const checks=terms.map(term=>{
      const locator=term.match(/^(书影|印刷|pdf|目录|目录起页)(\d+)$/);
      if (locator) return r=>r.pages.some(p=>p[numbers[locator[1]]]===Number(locator[2]));
      if (/^选修[1-7]$/.test(term)) return r=>r.book===Number(term.slice(2));
      if (/^(?:e\d{3}|v\d{3}|g\d+-\d+-\d+)$/.test(term))
        return r=>r.id.toLowerCase()===term || r.code?.toLowerCase()===term;
      return r=>query.get(r.id).includes(term);
    });
    results=items.filter(r=>(!subject.value || r.subject===subject.value)
      && (!grade.value || r.topic_grade===Number(grade.value))
      && (!book.value || r.book===Number(book.value))
      && (!page.value || r.pages.some(p=>p[kind.value]===Number(page.value)))
      && (!activity.value || (r.questions.length?'practice':'read')===activity.value)
      && checks.every(matches=>matches(r)));
    const pos=results.findIndex(r=>r.id===preferred);
    offset=pos<0?0:Math.floor(pos/size)*size;
    get('status').textContent=results.length ? results.length+' 处登记 · '+
      new Set(results.flatMap(r=>r.pages.map(p=>p.url))).size+' 张书影 · '+
      new Set(results.flatMap(r=>r.questions)).size+' 道不同题目' :
      '没有匹配项。可清除部分条件或重置筛选。';
    get('layout').hidden=!results.length;
    list(pos<0?'':preferred);
  }
  function list(preferred) {
    const part=results.slice(offset,offset+size);
    const old=pick.value;
    pick.replaceChildren(...part.map(r=>new Option([r.id,r.code,'选修 '+r.book,summary(r),
      r.questions.length?r.questions.length+' 题':'只读',r.title].filter(Boolean).join(' · '),r.id)));
    pick.selectedIndex=part.length?0:-1;
    if (preferred) pick.value=preferred;
    get('range').textContent=part.length?(offset+1)+'–'+(offset+part.length):'';
    get('prev').disabled=offset===0;
    get('next').disabled=offset+size>=results.length;
    if (!old || old!==pick.value) show();
  }

  function figure(data) {
    const ns = 'http://www.w3.org/2000/svg';
    const group = element('figure');
    const svg = document.createElementNS(ns, 'svg');
    // Label coordinates describe baselines, including labels only 6 units from the top.
    const width = data.width + 32, height = data.height + 24;
    svg.setAttribute('viewBox', '-8 -16 ' + width + ' ' + height);
    svg.setAttribute('width', width);
    svg.setAttribute('height', height);
    svg.setAttribute('aria-hidden', 'true');
    for (const mark of data.marks) {
      const tag = {line:'line', rectangle:'rect', dot:'circle', label:'text'}[mark.type];
      const item = document.createElementNS(ns, tag);
      const [x,y] = mark.from || mark.at, [endX,endY] = mark.to || [];
      const attrs = {
        line: {x1:x, y1:y, x2:endX, y2:endY},
        rect: {x, y, width:endX-x, height:endY-y},
        circle: {cx:x, cy:y, r:4},
        text: {x, y, 'font-size':15},
      }[tag];
      if (tag === 'text') item.textContent = mark.text;
      if (tag === 'line' || tag === 'rect') Object.assign(attrs, {stroke:'#004e61', 'stroke-width':2, fill:'none'});
      for (const [name, value] of Object.entries(attrs)) item.setAttribute(name, value);
      svg.append(item);
    }
    group.append(svg, element('figcaption', data.caption));
    return group;
  }
  function exercise(key,i) {
    const q=tasks[key];
    const node=element('section',undefined,'question');
    node.append(element('small','第 '+(i+1)+' 题 · '+(q.transfer?'迁移':'基础')),
      element('h3',q.prompt));
    if (q.figure) node.append(figure(q.figure));
    if (q.type==='choice') q.options.forEach((option,j)=>{
      const label=element('label'),input=element('input');
      input.type='radio';
      input.name='q'+i;
      input.value=j;
      label.append(input,' '+letter(j)+'. '+option);
      node.append(label);
    });
    else {
      const input=element('input');
      input.type='text';
      input.placeholder=q.unit?'单位 '+q.unit:'填写数值';
      input.setAttribute('aria-label','第 '+(i+1)+' 题的答案');
      node.append(input);
    }
    const hint=element('details');
    hint.append(element('summary','提示'),element('p',q.hint));
    node.append(hint);
    if (q.rules.length) {
      const box=element('details');
      box.append(element('summary','本题在库内对应的课标条款 · '+q.rules.length));
      for (const [code,name] of q.rules) {
        box.append(element('p',name),element('small',code));
      }
      node.append(box);
    } else if (teacher) {
      node.append(element('small','库内未登记本题的直接课标对应。'));
    }
    if (teacher) {
      const a=answers[key],box=element('div',undefined,'answer');
      const text=q.type==='choice'?letter(a.correct)+'. '+q.options[a.correct]:a.value+(q.unit?' '+q.unit:'');
      box.append(element('b','答案　'+text),element('p',a.feedback),element('small',key));
      node.append(box);
    }
    return node;
  }
  function show() {
    const r=byId.get(pick.value);
    const header=get('reference'),quiz=get('quiz');
    header.replaceChildren();
    quiz.replaceChildren();
    get('controls').hidden=!r?.questions.length;
    if (!r) return;
    const label=[r.id,r.code,r.subject,bookName(r)].filter(Boolean).join(' · ');
    header.append(element('small',label),element('h2',r.title),
      element('p',[(r.chapter || '').split(' · ')[0],r.unit].filter((v,i,x)=>v && (i===0 || !x[0].includes(v))).join(' · ')),
      element('p','用书登记 高三　·　知识点主年级 '+year(r.topic_grade),'meta'));
    const school=!r.pages.some(p=>p.url===r.reference);
    for (const p of r.pages) {
      const row=element('div',undefined,'folio');
      const original=p.url===r.reference;
      row.append(anchor('书影 '+p.image+(original?' · 原登记':''),p.url));
      if (p.printed!=null) row.append(element('span','印刷第 '+p.printed+' 页'));
      if (p.pdf!=null) row.append(element('span','PDF 第 '+p.pdf+' 页'));
      if (p.contents_page!=null) row.append(element('span','目录起页 '+p.contents_page+' · 书影未见页码'));
      if (p.pdf==null) row.append(element('span','未核到对应 PDF 页','meta'));
      header.append(row);
    }
    const links=element('div',undefined,'links');
    if (r.reader) links.append(anchor('章节入口',r.reader));
    if (r.catalog) links.append(anchor('学校附件页',r.catalog));
    if (school) links.append(anchor('原登记 · 整册 PDF',r.reference));
    header.append(links,element('p','学校附件及整册下载可能需要验证码。可直接点书影查看。若 PDF 打开在封面，请按文件页翻阅。','meta'));
    const detail=element('details');
    detail.append(element('summary','教材中的阅读任务'),element('p',r.location));
    detail.open=!r.questions.length;
    header.append(detail);
    if (!r.questions.length) header.append(element('small','只读 · 本条未配练习。'));
    r.questions.forEach((key,i)=>quiz.append(exercise(key,i)));
  }
  choices(subject,'全部学科',[...new Set(items.map(r=>r.subject))].map(v=>[v,v]));
  const years=[...new Set(items.map(r=>r.topic_grade))].sort((a,b)=>a-b);
  choices(grade,'全部年级',years.map(n=>[n,year(n)]));
  choices(book,'全部册次',[...new Map(items.map(r=>[r.book,r.volume]))].sort(([a],[b])=>a-b));
  subject.onchange=grade.onchange=book.onchange=kind.onchange=activity.onchange=()=>filter();
  page.oninput=search.oninput=()=>filter();
  pick.onchange=show;
  get('prev').onclick=()=>{if (offset>=size) {offset-=size;list();}};
  get('next').onclick=()=>{if (offset+size<results.length) {offset+=size;list();}};
  const start=items.find(r=>r.code==='V205').id;
  get('reset').onclick=()=>{
    subject.value=grade.value=book.value=page.value=search.value=activity.value='';
    kind.value='image';
    filter(start);
  };
  get('print').onclick=()=>window.print();
  get('clear').onclick=show;
  filter(start);
})();
