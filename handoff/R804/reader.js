(() => {
  'use strict';
  const {entries, standards, topics, links, tasks} = catalog;
  const teacher = typeof solutions !== 'undefined';
  const byId = id => document.getElementById(id);
  const node = (tag, text, cls) => {
    const n = document.createElement(tag);
    if (text !== undefined) n.textContent = text;
    if (cls) n.className = cls;
    return n;
  };
  const mode = byId('mode'), volume = byId('volume'), page = byId('page'), search = byId('search');
  const only = byId('only'), pick = byId('pick'), topic = byId('topic');
  const grade = n => n <= 9 ? n + ' 年级' : ['高一','高二','高三'][n-10];
  const letter = i => String.fromCharCode(65+i);
  const anchors = (label, url) => {
    const a = node('a', label);
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    return a;
  };
  const location = p => '印刷第 ' + p.printed + ' 页（PDF ' + p.pdf + '）';
  const bookView = () => mode.value === 'book';
  const groups = r => r.groups || {[r.topic]:r.questions};
  const source = r => r.volume || r.module;
  const printed = r => r.printed || [r.page.printed, r.page.continuation?.printed].filter(Boolean);
  const label = r => [r.id, source(r), printed(r).join('–') + ' 页', r.chapter || r.title].join(' · ');
  const rows = new Map([...entries, ...standards].map(r => [r.id, r]));
  let matches;
  function sources() {
    const names = new Set((bookView() ? entries : standards).map(source));
    byId('source-label').firstElementChild.textContent = bookView() ? '册次' : '模块';
    volume.replaceChildren(new Option(bookView() ? '全部教材' : '全部模块', ''),
      ...Array.from(names, s => new Option(s,s)));
  }
  function switchTo(id = '', key = '') {
    if (id) mode.value = rows.get(id).volume ? 'book' : 'rule';
    sources();
    search.value = page.value = '';
    only.checked = false;
    filter(id, key);
  }
  function jump(row, key) {
    const b = node('button', label(row), 'goto');
    b.onclick = () => {
      switchTo(row.id, key);
      byId('reference').scrollIntoView?.({block:'start'});
    };
    return b;
  }
  function filter(preferred = pick.value, key = topic.value) {
    const terms = search.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
    matches = new Map();
    const opts = [];
    for (const r of bookView() ? entries : standards) {
      if (volume.value && source(r) !== volume.value) continue;
      if (page.value && !printed(r).includes(Number(page.value))) continue;
      const common = [label(r), r.outcome || r.reading || r.unit].join(' ').toLowerCase();
      const items = Object.entries(groups(r));
      if (only.checked && !items.some(([,ids]) => ids.length)) continue;
      const visible = items.filter(([t,ids]) => terms.every(term =>
        common.includes(term) || topics[t].title.toLowerCase().includes(term) ||
        t.toLowerCase().includes(term) || ids.some(q => q.toLowerCase().includes(term))));
      if (items.length ? !visible.length : !terms.every(term => common.includes(term))) continue;
      matches.set(r.id, visible.map(([t]) => t));
      const prefix = !items.some(([,ids]) => ids.length) ? '查阅 · ' : '';
      opts.push(new Option(prefix + label(r) + (r.reading ? ' · ' + r.reading : ''),r.id));
    }
    pick.replaceChildren(...opts);
    byId('layout').hidden = !opts.length;
    byId('status').textContent = opts.length ? opts.length + (bookView() ? ' 处教材登记' : ' 项课标要求') :
      '没有匹配项。可切换查找范围或重置筛选。';
    if (matches.has(preferred)) pick.value = preferred;
    else pick.selectedIndex = 0;
    choose(key);
  }
  function choose(key) {
    const r = rows.get(pick.value), ref = byId('reference');
    ref.replaceChildren();
    const available = matches.get(pick.value) || [];
    topic.replaceChildren(...available.map(t => new Option(grade(topics[t].grade)+' · '+topics[t].title,t)));
    topic.selectedIndex = available.includes(key) ? available.indexOf(key) : 0;
    byId('topic-label').hidden = available.length <= 1;
    if (!r) return lesson();
    const line = node('div', undefined, 'row');
    if (r.volume) {
      ref.append(node('small',r.id+'　'+grade(r.grade)+' · 人教版 · '+r.volume),node('h2',r.chapter),
        node('p',r.unit,'meta'),node('p',r.location));
      if (r.page.note) ref.append(node('p',r.page.note,'meta'));
      for (const p of [r.page, r.page.continuation].filter(Boolean)) line.append(anchors(location(p),p.url));
      line.append(anchors(r.original.includes('#page=') ? '旧平台原登记（上次访问受限）' : '原登记书影',r.original));
    } else {
      ref.append(node('small',r.id+'　'+catalog.title),node('h2',r.module+' · '+r.title),
        node('p',r.outcome || '查阅主题 · ' + r.reading));
      if (!r.outcome) ref.append(node('p','本项已定位到原件，暂无直接对应的题目。','meta'));
      r.refs.forEach((url,i) => line.append(anchors(location({printed:r.printed[i],pdf:r.pdf[i]}),url)));
    }
    ref.append(line);
    lesson();
  }
  function diagram(f) {
    const fig = node('figure');
    const svg = document.createElementNS('http://www.w3.org/2000/svg','svg');
    const width=f.width+32, height=f.height+24;
    svg.setAttribute('viewBox','-8 -16 '+width+' '+height);
    svg.setAttribute('width',width);
    svg.setAttribute('height',height);
    svg.setAttribute('aria-hidden','true');
    for (const m of f.marks) {
      const line = m.type === 'line';
      const part = document.createElementNS(svg.namespaceURI,line ? 'line' : 'text');
      const attrs = line ? {x1:m.from[0],y1:m.from[1],x2:m.to[0],y2:m.to[1],stroke:'#123957','stroke-width':2}
        : {x:m.at[0],y:m.at[1],'font-size':15};
      if (!line) part.textContent = m.text;
      for (const [k,v] of Object.entries(attrs)) part.setAttribute(k,v);
      svg.append(part);
    }
    fig.append(svg,node('figcaption',f.caption));
    return fig;
  }
  function exercise(id,i) {
    const q = tasks[id], section = node('section',undefined,'question');
    section.append(node('small','第 '+(i+1)+' 题 · '+(q.transfer ? '迁移':'基础')),node('h3',q.prompt));
    if (q.figure) section.append(diagram(q.figure));
    if (q.type === 'choice') q.options.forEach((s,n) => {
      const row = node('label'), choice = node('input');
      choice.type='radio';
      choice.name='q'+i;
      choice.value=n;
      row.append(choice,' '+letter(n)+'. '+s);
      section.append(row);
    });
    else {
      const input = node('input');
      input.type='text';
      input.placeholder='单位 '+q.unit;
      input.setAttribute('aria-label','第 '+(i+1)+' 题答案');
      section.append(input);
    }
    const hint = node('details');
    hint.append(node('summary','提示'),node('p',q.hint));
    section.append(hint);
    if (teacher) {
      const a=solutions[id], answer=node('div',undefined,'answer');
      const text=q.type==='choice' ? letter(a.correct)+'. '+q.options[a.correct] : a.value+' '+q.unit;
      answer.append(node('b','答案　'+text),node('p',a.feedback),node('small',id));
      section.append(answer);
    }
    return section;
  }
  function lesson() {
    const r=rows.get(pick.value), t=topic.value;
    const box=byId('lesson'), quiz=byId('quiz'), routes=byId('routes');
    for (const area of [box,quiz,routes]) area.replaceChildren();
    const ids = r && t ? groups(r)[t] : [];
    byId('controls').hidden = !ids.length;
    if (!t) return;
    box.append(node('h3',grade(topics[t].grade)+' · '+topics[t].title));
    const cross = r.volume ? standards.filter(s => r.standards.includes(s.id)) :
      entries.filter(e => e.topic===t && e.questions.some(q => ids.includes(q)));
    if (cross.length) {
      const more=node('details');
      more.append(node('summary',r.volume ? '查本组题对应的课标要求' : '查直接使用本组题的教材登记'));
      for (const item of cross) {
        const target = groups(item)[t];
        const numbers = ids.flatMap((q,i) => target.includes(q) ? [i+1] : []);
        const button = jump(item,t);
        button.append(' · 对应本组第 ' + numbers.join('、') + ' 题');
        more.append(button);
      }
      box.append(more);
    } else if (!ids.length) {
      box.append(node('p','本条供阅读，没有直接配题。','meta'));
      const related=entries.filter(e=>e.topic===t && e.volume===r.volume && e.questions.length);
      if (related.length) {
        box.append(node('p','同册另有配题的登记'));
        for (const item of related) box.append(jump(item,t));
      }
    }
    // Each side can cite just part of the other side's group.
    ids.forEach((q,i) => quiz.append(exercise(q,i)));
    const edges=links.filter(e=>e.before===t||e.after===t);
    if (edges.length) {
      const more=node('details');
      more.append(node('summary','同科与跨科复习 · '+edges.length+' 条'));
      for (const edge of edges) {
        const before=edge.after===t, target=topics[before?edge.before:edge.after];
        more.append(node('h3',(before?'可先复习':'可接着学')+' · '+target.subject+' · '+grade(target.grade)+' · '+target.title),
          node('p',edge.reason));
      }
      routes.append(more);
    }
  }
  mode.onchange=()=>switchTo();
  volume.onchange=only.onchange=()=>filter();
  page.oninput=search.oninput=()=>filter();
  pick.onchange=()=>choose('');
  topic.onchange=lesson;
  byId('reset').onclick=()=>switchTo();
  byId('clear').onclick=lesson;
  byId('print').onclick=()=>window.print();
  switchTo('B108');
})();
