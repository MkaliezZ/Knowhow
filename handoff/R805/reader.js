(() => {
  'use strict';
  const {items, tasks, comparisons} = catalog;
  const teacher = typeof answers !== 'undefined';
  const get = id => document.getElementById(id);
  const element = (tag, text, cls) => {
    const n = document.createElement(tag);
    if (text !== undefined) n.textContent = text;
    if (cls) n.className = cls;
    return n;
  };
  const [mode,subject,grade,book,page,search,only,noted,pick] =
    ['mode','subject','grade','book','page','search','only','noted','pick'].map(get);
  const byId = new Map([...items, ...comparisons].map(r=>[r.id,r]));
  const bookName = r => [r.name,r.volume].filter(Boolean).join(' · ');
  const area = r => r.subject || '信息科技';
  const year = n => n < 10 ? n+' 年级' : ['高一','高二','高三'][n-10];
  const letter = i => String.fromCharCode(65+i);
  const other = () => mode.value==='other';
  const pageName = r => (['目录与邻页','相邻页'].includes(r.basis) ?
    '书中位置 ' : '书中第 ') + r.printed + ' 页';
  function anchor(label, url) {
    const a = element('a',label);
    a.href=url;
    a.target='_blank';
    a.rel='noopener noreferrer';
    a.referrerPolicy='no-referrer';
    return a;
  }
  function choices(field, label, values, keep, format=s=>s) {
    const old=field.value;
    field.replaceChildren(new Option(label,''),
      ...[...new Set(values)].map(v=>new Option(format(v),v)));
    if (keep && values.some(v=>String(v)===old)) field.value=old;
  }
  function update(reset=false) {
    const rows=other()?comparisons:items;
    choices(subject,'全部学科',rows.map(area),!reset);
    const scoped=rows.filter(r=>!subject.value || area(r)===subject.value);
    choices(grade,'全部年级',scoped.map(r=>r.grade).sort((a,b)=>a-b),!reset,year);
    choices(book,'全部册次',scoped.filter(r=>!grade.value || r.grade===Number(grade.value))
      .map(bookName).sort((a,b)=>a.localeCompare(b,'zh-CN')),!reset);
    only.disabled=other();
    if (reset) {
      only.checked=noted.checked=false;
      page.value=search.value='';
    }
    filter(reset ? '' : pick.value);
  }
  function filter(preferred=pick.value) {
    const terms=search.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const matched=[];
    for (const r of other()?comparisons:items) {
      if (subject.value && area(r)!==subject.value || grade.value && r.grade!==Number(grade.value)
          || book.value && bookName(r)!==book.value || page.value && r.printed!==Number(page.value)
          || only.checked && !r.questions?.length || noted.checked && !r.note) continue;
      if (terms.length) {
        const tokens=[r.id,r.topic,r.title,r.unit,r.chapter,bookName(r),r.note,'PDF'+r.pdf,
          ...(r.questions || [])].join(' ').toLowerCase();
        if (terms.some(term=>!tokens.includes(term))) continue;
      }
      matched.push(r);
    }
    const status=other()?' 个另版对读地址':' 处登记';
    get('status').textContent=matched.length?matched.length+status+' · '+
      new Set(matched.map(r=>r.url)).size+' 个不同文件页'+(other()?' · 仅供对读':
        ' · '+new Set(matched.flatMap(r=>r.questions)).size+' 道不同题目') :
      '没有匹配项。可清除部分条件或重置筛选。';
    get('layout').hidden=!matched.length;
    const current=pick.value;
    pick.replaceChildren(...matched.map(r=>{
      const text=[r.id,area(r),year(r.grade),r.printed+' 页',r.title || r.name].join(' · ');
      return new Option((r.questions?.length || other()?'':'查阅 · ')+text,r.id);
    }));
    if (matched.some(r=>r.id===preferred)) pick.value=preferred;
    else pick.selectedIndex=matched.length?0:-1;
    if (!current || current!==pick.value || !preferred) show();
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
      for (const [code,name,refs] of q.rules) {
        box.append(element('p',name),element('small',code));
        const links=element('div',undefined,'links');
        for (const [printed,pdf,url] of refs) links.append(anchor('课标第 '+printed+' 页（PDF '+pdf+'）',url));
        box.append(links);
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
    get('controls').hidden=!r?.questions?.length;
    if (!r) return;
    header.append(element('small',r.id+'　'+area(r)+' · '+year(r.grade)+' · '+bookName(r)),
      element('h2',r.chapter || r.name));
    if (r.title && !r.chapter.includes(r.title)) header.append(element('p',r.title));
    if (r.topic_grade && r.topic_grade!==r.grade) {
      header.append(element('p','用书年级为'+year(r.grade)+'，知识点主年级为'+year(r.topic_grade)+'。','meta'));
    }
    if (other()) {
      header.append(element('p','另版对读 · 正文和排版可能不同。请以原登记书影核对原题。','note'));
    } else {
      header.append(element('p',r.location,'meta'));
    }
    const row=element('div',undefined,'links');
    row.append(anchor(pageName(r)+' · 原书影',r.scan));
    if (r.other) row.append(anchor('补充书影',r.other));
    row.append(anchor((other()?'另版':'整册')+' PDF 第 '+r.pdf+' 页',r.url));
    header.append(row);
    if (r.method) header.append(element('small','核验范围 · '+r.method+'　页码依据 · '+r.basis));
    if (r.note) header.append(element('p',r.note,'note'));
    if (other()) return;
    if (!r.questions.length) header.append(element('p','这一处只供阅读，没有直接配题。','meta'));
    r.questions.forEach((key,i)=>quiz.append(exercise(key,i)));
  }
  mode.onchange=()=>update(true);
  subject.onchange=grade.onchange=()=>update();
  book.onchange=only.onchange=noted.onchange=()=>filter();
  page.oninput=search.oninput=()=>filter();
  pick.onchange=show;
  get('reset').onclick=()=>update(true);
  get('print').onclick=()=>window.print();
  get('clear').onclick=show;
  update(true);
  const start=items.find(r=>r.questions.includes('geography.xiang8-upper-national-terrain-colours.r393-ge7-p30-basic'));
  if (start) { pick.value=start.id; show(); }
})();
