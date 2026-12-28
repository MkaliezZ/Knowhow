(() => {
  'use strict';
  const {books, rules, lessons, tasks} = catalog;
  const teacher = typeof solutions !== 'undefined';
  const $ = id => document.getElementById(id);
  const element = (tag, text, cls) => {
    const node = document.createElement(tag);
    if (text !== undefined) node.textContent = text;
    if (cls) node.className = cls;
    return node;
  };
  const link = (name, url) => {
    const a = element('a', name);
    a.href = url;
    a.rel = 'noreferrer noopener';
    a.target = '_blank';
    return a;
  };
  const gradeName = n => n < 10 ? n + ' 年级' : ['高一','高二','高三'][n-10];
  const letter = n => String.fromCharCode(65 + n);
  const subject = $('subject'), printed = $('printed'), grade = $('grade'), find = $('find');
  const rule = $('rule'), topic = $('topic');
  const subtitle = book => book.title.split('课程标准')[0];
  for (const [key, book] of Object.entries(books)) subject.add(new Option(subtitle(book), key));
  for (let i = 1; i <= 12; i++) grade.add(new Option(gradeName(i), i));

  // A keyword from another topic or a different question does not qualify this group.
  const rows = rules.map((row, i) => {
    const title = subtitle(books[row.code]) + ' · ' + row.pages.join('–') + ' 页 · ' + row.title;
    const common = [title, row.outcome, row.code].join(' ').toLowerCase();
    const groups = Object.entries(row.groups).map(([key, ids]) => {
      const t = lessons[key];
      const entries = ids.flatMap(id => {
        const books = t.books.filter(b => b.ids.includes(id));
        return books.length ? books.map(b => (id + ' ' + b.name + b.volume).toLowerCase()) : [id.toLowerCase()];
      });
      return {key, text:(key + ' ' + t.title).toLowerCase(), entries};
    });
    return {i, title, common, groups};
  });
  let visible = new Map();
  function filter() {
    const terms = find.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
    const current = rule.value;
    const list = document.createDocumentFragment();
    visible = new Map();
    const unique = new Set();
    for (const {i, title, common, groups} of rows) {
      const row = rules[i];
      if (subject.value && row.code !== subject.value) continue;
      if (printed.value && !row.pages.includes(Number(printed.value))) continue;
      const matches = groups.filter(({key, text, entries}) =>
        (!grade.value || lessons[key].grade === Number(grade.value)) &&
        entries.some(e => terms.every(t => common.includes(t) || text.includes(t) || e.includes(t))));
      if (!matches.length) continue;
      visible.set(i, matches);
      for (const {key} of matches) unique.add(key);
      list.append(new Option(title, i));
    }
    rule.replaceChildren(list);
    $('layout').hidden = !visible.size;
    $('status').textContent = visible.size ?
      visible.size + ' 条要求 · ' + unique.size + ' 个知识点' : '没有匹配项，请调整页码或清空筛选。';
    if (current && visible.has(Number(current))) rule.value = current;
    else rule.selectedIndex = 0;
    choose();
  }
  function choose() {
    const before = topic.value;
    const matches = rule.value ? visible.get(Number(rule.value)) : [];
    topic.replaceChildren(...matches.map(({key}) => {
      const t = lessons[key];
      return new Option(gradeName(t.grade) + ' · ' + t.title, key);
    }));
    if (matches.some(m => m.key === before)) topic.value = before;
    else topic.selectedIndex = 0;
    show();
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
  function reference(title, text) {
    const box = element('details');
    box.append(element('summary', title), element('p', text));
    return box;
  }
  function question(id, number, lesson) {
    const q = tasks[id], box = element('section', undefined, 'question');
    box.append(element('small', '第 ' + number + ' 题 · ' + (q.transfer ? '迁移' : '基础')),
      element('h3', q.prompt));
    if (q.figure) box.append(figure(q.figure));
    if (q.type === 'choice') {
      q.options.forEach((option, i) => {
        const label = element('label');
        const radio = element('input');
        radio.type = 'radio';
        radio.name = 'group-' + number;
        radio.value = i;
        label.append(radio, ' ' + letter(i) + '. ' + option);
        box.append(label);
      });
    } else {
      const field = element('input');
      field.placeholder = q.unit ? '单位 ' + q.unit : '输入答案';
      field.setAttribute('aria-label', '第 ' + number + ' 题作答');
      box.append(field);
    }
    if (q.hint) box.append(reference('提示', q.hint));
    const sources = lesson.books.filter(b => b.ids.includes(id));
    if (sources.length) {
      const refs = element('details', undefined, 'readings');
      refs.append(element('summary', '题目原登记 · 教材与资料 ' + sources.length + ' 处'));
      for (const b of sources) {
        const entry = element('div', undefined, 'reference');
        entry.append(link([gradeName(b.grade), b.name, b.volume].join(' · '), b.url), element('p', b.location));
        refs.append(entry);
      }
      box.append(refs);
    }
    if (teacher) {
      const key = solutions[id];
      const answer = q.type === 'choice' ? letter(key.correct) + '. ' + q.options[key.correct] :
        q.type === 'number' ? key.value + (key.tolerance ? ' ± ' + key.tolerance : '') + ' ' + q.unit :
        key.accepted.join(' / ') + (key.case_sensitive ? '（区分大小写）' : '');
      const panel = element('div', undefined, 'answer');
      panel.append(element('b', '答案　' + answer), element('p', key.feedback), element('small', id));
      box.append(panel);
    }
    return box;
  }
  function show() {
    const detail = $('detail'), questions = $('questions');
    detail.replaceChildren();
    questions.replaceChildren();
    if (!topic.value) return;
    const row = rules[rule.value], lesson = lessons[topic.value], book = books[row.code];
    const links = element('div', undefined, 'links');
    for (const p of row.pages) links.append(link('印刷第 ' + p + ' 页（PDF ' + (p+3) + '）', book.url + '#page=' + (p+3)));
    detail.append(element('span', book.title, 'metadata'), element('h2', row.title), element('p', row.outcome), links,
      element('h3', gradeName(lesson.grade) + ' · ' + lesson.title));
    row.groups[topic.value].forEach((id, i) => questions.append(question(id, i+1, lesson)));
  }
  $('reset').onclick = () => {
    subject.value = printed.value = grade.value = find.value = '';
    filter();
  };
  $('print').onclick = () => window.print();
  $('clear').onclick = show;
  rule.onchange = choose;
  topic.onchange = show;
  for (const input of [grade, subject]) input.onchange = filter;
  for (const input of [printed, find]) input.oninput = filter;
  filter();
})();
