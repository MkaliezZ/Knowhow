(() => {
  'use strict';
  const {items, tasks, books} = catalog;
  const teacher = typeof answers !== 'undefined';
  const get = id => document.getElementById(id);
  const element = (tag, text, cls) => {
    const n = document.createElement(tag);
    if (text !== undefined) n.textContent = text;
    if (cls) n.className = cls;
    return n;
  };
  function anchor(label, url) {
    const a = element('a',label);
    a.href=url;
    a.target='_blank';
    a.rel='noopener noreferrer';
    a.referrerPolicy='no-referrer';
    return a;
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
  const [grade, lesson, image, printed, hits, pick, search, source, reference, quiz] =
    ['grade','lesson','image','printed','hits','pick','search','source','reference','quiz'].map(get);
  const letter = i => String.fromCharCode(65+i);
  const index = new Map(items.map(r=>[r.id,r]));
  const guide = n => books.find(g=>g.grade===Number(n));
  const page = (b,i) => b.prefix+i+'.jpg';
  const caption = (b,i) => '第 '+i+' 图 · '+(b.printed[i-1]===null?'无印刷页码':'印刷第 '+b.printed[i-1]+' 页');
  const name = (b,d) => (b.grade<3?'活动 '+d.number:'第 '+d.number+' 课')+'　'+d.heading;
  const clean = s => s.replace(/[\s“”()（）]/g,'').toLowerCase();
  const labels = new Map(items.map(r=>{
    const b=guide(r.grade);
    const d=b.lessons[r.lesson-1];
    return [r.id,clean([r.id,b.title,r.topic,r.chapter,r.title,r.location,d?.name,d?.heading,...r.questions].join(' '))];
  }));
  const rowsAt = (b,i) => items.filter(r=>r.grade===b.grade && r.image===i);
  const preferred = rows => rows.find(r=>r.questions.length) || rows[0];

  function openBook(b) {
    grade.value=b.grade;
    lesson.replaceChildren(new Option('按目录选择',''),
      ...b.lessons.map(d=>new Option(name(b,d)+' · '+d.printed+' 页',d.number)));
    if (b.extra['术语']) lesson.add(new Option('主要术语解读 · '+b.extra['术语']+' 页','0'));
    image.replaceChildren(...b.printed.map((p,i)=>new Option(caption(b,i+1),i+1)));
  }

  function position(b,i,selected) {
    if (Number(grade.value)!==b.grade || !image.length) openBook(b);
    hits.replaceChildren();
    image.value=i;
    const p=b.printed[i-1];
    printed.value=p ?? '';
    const d=selected ? b.lessons[selected.lesson-1] : b.lessons.find(x=>x.image===i);
    lesson.value=d ? d.number : (b.extra['术语'] && p>=b.extra['术语']?'0':'');
    get('prev').disabled=i===1;
    get('next').disabled=i===b.printed.length;
    const links=element('div',undefined,'links');
    links.append(anchor('打开原书影',selected?.scan || page(b,i)));
    source.replaceChildren(element('h3',caption(b,i)),links);
    if (b.exceptions[i]) source.append(element('p',b.exceptions[i],'note'));
    if (d) {
      source.append(element('p',name(b,d)));
      if (d.image!==i) links.append(anchor('回到课首 · '+d.printed+' 页',page(b,d.image)));
      if (d.ppt) links.append(anchor('课件 PPTX · '+d.slides+' 张',d.ppt));
      if (d.pdf) links.append(anchor('课件 PDF',d.pdf));
      const key=d.name.replace(/^(?:第\s*\d+课|活动\s*\d+)\s*/,'');
      if (d.heading.replace(/\s/g,'')!==key.replace(/\s/g,''))
        source.append(element('p','课件清单题名为“'+d.name+'”。指南采用本册目录题名。','note'));
      if (!d.ppt && !d.pdf) source.append(element('p','本课仅提供已核准的指南书影。'));
    } else if (b.toc.includes(i)) {
      source.append(element('p','本册目录 · '+b.lessons.length+(b.grade<=2?' 个活动':' 课')));
      for (const leaf of b.toc) if (leaf!==i) links.append(anchor('目录第 '+leaf+' 图',page(b,leaf)));
    }
    source.append(element('small','图号按平台顺序排列。课件张数单独统计。'));
  }

  function choose(row) {
    quiz.replaceChildren();
    reference.replaceChildren();
    get('controls').hidden=!row?.questions.length;
    if (!row) return;
    const b=guide(row.grade);
    position(b,row.image,row);
    reference.append(element('small',row.id+' · '+b.grade+' 年级 · '+b.title+' · '+caption(b,row.image)),
      element('h2',row.title),element('p',row.chapter),element('p',row.location,'meta'));
    if (row.grade!==row.topic_grade) reference.append(element('p',
      '本册按 '+row.grade+' 年级查找，知识点主年级为 '+row.topic_grade+' 年级。','note'));
    if (!row.questions.length) reference.append(element('p','这处登记只供查阅，未配题。','meta'));
    row.questions.forEach((key,i)=>quiz.append(exercise(key,i)));
  }

  function list(rows,scope,desired) {
    const count = new Set(rows.flatMap(r=>r.questions)).size;
    get('status').textContent=scope+' · '+rows.length+' 处登记 · '+count+' 道不同题目';
    get('list').hidden=!rows.length;
    pick.replaceChildren(...rows.map(r=>new Option(
      (r.questions.length?'':'查阅 · ')+r.id+' · '+r.grade+' 年级 · '+r.printed+' 页 · '+r.chapter,r.id)));
    const r=desired || preferred(rows);
    if (r) pick.value=r.id;
    choose(r);
  }

  function go(b,i,keepHits=false) {
    if (!Number.isInteger(i) || i<1 || i>b.printed.length) return;
    search.value='';
    const rows=rowsAt(b,i);
    position(b,i,preferred(rows));
    list(rows,'当前页');
    if (!rows.length) {
      const d=b.lessons.find(x=>x.image===i);
      const next=d && preferred(items.filter(r=>r.grade===b.grade && r.lesson===d.number));
      reference.append(element('p','本页可阅读原书影。'));
      if (next) {
        const btn=element('button','查看本课登记 · 第 '+next.printed+' 页');
        btn.onclick=()=>go(b,next.image);
        reference.append(btn);
      } else reference.append(element('p','可切换课次、翻页或搜索其他登记。','meta'));
    }
    if (keepHits) showDuplicates(b,b.printed[i-1]);
  }
  function showDuplicates(b,p) {
    const pages=b.printed.flatMap((v,j)=>v===p?[j+1]:[]);
    if (pages.length<2) return;
    hits.append(element('p','本册有 '+pages.length+' 张图同印第 '+p+' 页。'));
    for (const i of pages) {
      const btn=element('button','第 '+i+' 图');
      btn.onclick=()=>go(b,i,true);
      hits.append(btn);
    }
  }

  function jump() {
    const b=guide(grade.value), p=printed.valueAsNumber;
    const i=b.printed.indexOf(p);
    if (i<0 || !Number.isInteger(p) || p<1) {
      hits.textContent='本册未见这一印刷页码，请按平台图号查找。';
      return;
    }
    go(b,i+1,true);
  }
  function lookup() {
    const terms=search.value.trim().split(/\s+/).map(clean).filter(Boolean);
    if (!terms.length) { go(guide(grade.value),Number(image.value)); return; }
    const matches=items.filter(r=>terms.every(s=>labels.get(r.id).includes(s)));
    list(matches,'全部年级');
    if (!matches.length) reference.append(element('p','没有匹配的登记。可从左侧目录查找未配题的课次。'));
  }

  grade.replaceChildren(...books.map(b=>new Option(b.grade+' 年级 · '+b.title,b.grade)));
  grade.onchange=()=>{
    const b=guide(grade.value);
    openBook(b);
    go(b,b.toc[0]);
  };
  lesson.onchange=()=>{
    const b=guide(grade.value),key=lesson.value;
    go(b,key===''?b.toc[0]:key==='0'?b.printed.indexOf(b.extra['术语'])+1:b.lessons[Number(key)-1].image);
  };
  image.onchange=()=>go(guide(grade.value),Number(image.value));
  get('toc').onclick=()=>go(guide(grade.value),guide(grade.value).toc[0]);
  for (const [id,delta] of [['prev',-1],['next',1]])
    get(id).onclick=()=>go(guide(grade.value),Number(image.value)+delta);
  printed.onkeydown=e=>{if(e.key==='Enter') jump();};
  get('jump').onclick=jump;
  search.oninput=lookup;
  get('reset').onclick=()=>go(guide(grade.value),Number(image.value));
  pick.onchange=()=>choose(index.get(pick.value));
  get('clear').onclick=()=>choose(index.get(pick.value));
  get('print').onclick=()=>window.print();
  const start=items.find(r=>r.grade===9 && r.printed===97 && r.questions.length) || preferred(items);
  go(guide(start.grade),start.image);
})();
