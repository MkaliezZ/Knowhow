(() => {
  'use strict';
  const {items, tasks} = catalog;
  const teacher = typeof answers !== 'undefined';
  const get = id => document.getElementById(id);
  const [subject,grade,book,page,search,noted,pick] =
    ['subject','grade','book','page','search','noted','pick'].map(get);
  const byId = new Map(items.map(r=>[r.id,r]));
  const year = g => g < 10 ? g+' 年级' : ['高一','高二','高三'][g-10];
  const years = r => r.low===r.high ? year(r.low) : year(r.low)+' 至 '+year(r.high);
  const bookName = r => r.name+' · '+r.volume;
  const letter = i => String.fromCharCode(65+i);
  const element = (tag,text,cls) => {
    const n=document.createElement(tag);
    if (text!==undefined) n.textContent=text;
    if (cls) n.className=cls;
    return n;
  };
  const query = new Map(items.map(r => [r.id, [r.id,r.subject,r.title,r.topic,r.unit,r.chapter,
    r.note,r.review,bookName(r),'PDF'+r.pdf,...r.questions,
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
    const old=select.value;
    select.replaceChildren(new Option(label,''),
      ...values.map(([v,name])=>new Option(name,v)));
    if (values.some(([v])=>String(v)===old)) select.value=old;
  }
  function scoped(r) {
    return (!subject.value || subject.value===r.subject)
      && (!grade.value || (r.low<=Number(grade.value) && r.high>=Number(grade.value)));
  }
  function update() {
    const yearsAvailable=Array.from({length:12},(_,i)=>i+1).filter(n=>
      items.some(r=>(!subject.value || subject.value===r.subject) && n>=r.low && n<=r.high));
    choices(grade,'全部年级',yearsAvailable.map(n=>[n,year(n)]));
    const volumes=new Map(items.filter(scoped).map(r=>[r.uid,bookName(r)]));
    choices(book,'全部册次',[...volumes]);
    filter();
  }
  function filter(preferred=pick.value) {
    const terms=search.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
    results=items.filter(r=>scoped(r) && (!book.value || book.value===r.uid)
      && (!page.value || Number(page.value)===r.printed)
      && (!noted.checked || r.note) && terms.every(term=>query.get(r.id).includes(term)));
    const pos=results.findIndex(r=>r.id===preferred);
    offset=pos<0?0:Math.floor(pos/size)*size;
    get('status').textContent=results.length ? results.length+' 处登记 · '+
      new Set(results.map(r=>r.url)).size+' 个不同书页 · '+
      new Set(results.flatMap(r=>r.questions)).size+' 道不同题目' :
      '没有匹配项。可清除部分条件或重置筛选。';
    get('layout').hidden=!results.length;
    list(pos<0?'':preferred);
  }
  function list(preferred) {
    const part=results.slice(offset,offset+size);
    const old=pick.value;
    pick.replaceChildren(...part.map(r=>new Option([r.id,r.subject,years(r),
      (r.note?'页序 ':'第 ')+r.printed+(r.note?'':' 页'),r.title].join(' · '),r.id)));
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
    if (!r) return;
    header.append(element('small',r.id+'　'+r.subject+' · '+years(r)+' · '+bookName(r)),
      element('h2',r.chapter));
    if (!r.chapter.includes(r.title)) header.append(element('p',r.title));
    if (r.low!==r.high || r.topic_grade!==r.low) {
      header.append(element('p','用书年级为'+years(r)+'，知识点主年级为'+year(r.topic_grade)+'。','meta'));
    }
    const links=element('div',undefined,'links');
    const number=r.note?'按'+r.basis+'定位 · 页序 '+r.printed:'实印第 '+r.printed+' 页';
    links.append(anchor(number+' · 原书影',r.scan),anchor('整册 PDF 第 '+r.pdf+' 页',r.url));
    if (r.current) links.append(anchor('现平台书影',r.current));
    header.append(links);
    if (r.note) header.append(element('p',r.note,'note'));
    if (r.review) header.append(element('p',r.review,'note'));
    const detail=element('details');
    const wording=r.note?r.location.replace(/^印刷第\s*(\d+)\s*页/,'单元首页序 $1'):r.location;
    detail.append(element('summary','教材中的阅读任务'),element('p',wording));
    header.append(detail);
    r.questions.forEach((key,i)=>quiz.append(exercise(key,i)));
  }
  choices(subject,'全部学科',[...new Set(items.map(r=>r.subject))].map(v=>[v,v]));
  subject.onchange=grade.onchange=update;
  book.onchange=noted.onchange=()=>filter();
  page.oninput=search.oninput=()=>filter();
  pick.onchange=show;
  get('prev').onclick=()=>{if (offset>=size) {offset-=size;list();}};
  get('next').onclick=()=>{if (offset+size<results.length) {offset+=size;list();}};
  get('reset').onclick=()=>{
    subject.value=grade.value=book.value=page.value=search.value='';
    noted.checked=false;
    update();
  };
  get('print').onclick=()=>window.print();
  get('clear').onclick=show;
  update();
  filter(items.find(r=>r.topic==='history.sui-zhaozhou-bridge-structure' && r.printed===41)?.id);
})();
