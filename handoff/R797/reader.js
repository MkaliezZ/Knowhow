(() => {
  'use strict';
  const byId = id => document.getElementById(id);
  const { teacher, rows } = JSON.parse(byId('data').textContent);
  const subject = byId('subject'), search = byId('search'), picker = byId('picker');
  const answers = new Map(), reviewed = new Set();
  const sides = ['registered', 'parallel'];
  const fields = new Map();
  let visible = [], current = null;

  function node(tag, text = '', cls = '') {
    const item = document.createElement(tag);
    if (cls) item.className = cls;
    item.textContent = text;
    return item;
  }
  function link(text, url, cls) {
    const a = node('a', text, cls);
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    return a;
  }
  function button(label, cls, action) {
    const item = node('button', label, cls);
    item.type = 'button';
    item.addEventListener('click', action);
    return item;
  }
  const letter = n => String.fromCharCode(65 + n);
  const grade = n => Array.isArray(n) ? n.map(grade).join('至') :
    n > 9 ? ['高一', '高二', '高三'][n - 10] : n + ' 年级';
  const normalize = text => String(text).normalize('NFKC').toLowerCase().replace(/\s+/g, '');
  const searchable = rows.map(row => normalize([row.id, row.subject, row.title, row.discussion,
    ...sides.flatMap(side => {
      const item = row[side];
      return [item.title, item.position, ...(item.questions.map(q => q.prompt))];
    })].join(' ')));

  function source(side, item) {
    const header = node('div', '', 'source');
    const strip = node('div', '', 'group');
    const first = side === 'registered';
    const title = node('h3', first ? '原登记 · 仍待核页' : '同点另册 · 书页对读');
    title.id = side + '-title';
    strip.append(title, node('span', [first ? current.status : '', item.grade ? grade(item.grade) : '']
      .filter(Boolean).join(' · ')));
    header.append(strip, node('h4', item.title, 'book'), node('p', item.position, 'position'));
    if (item.url) header.append(link(first ? '查看登记来源 ↗' : '查看另册原页 ↗', item.url, 'original'));
    if (item.extra) header.append('　', link(item.extra.title + ' ↗', item.extra.url, 'supplement'));
    return header;
  }
  function guidance(item) {
    const details = node('details');
    details.append(node('summary', '教师说明与课标'));
    if (item.note) details.append(node('p', item.note, 'note'));
    const list = node('div', '', 'standards');
    for (const rule of item.standards || []) {
      const entry = node('p');
      const page = rule.printed && !rule.section.includes('页') ? ' · 印刷第 ' + rule.printed + ' 页' : '';
      const text = rule.section + page;
      entry.append(node('b', rule.kind), rule.reference ? link(text, rule.reference) : text);
      list.append(entry);
    }
    if (!list.childElementCount) list.textContent = '未登记可核对的课标条款。';
    details.append(list);
    return details;
  }

  function question(q, index) {
    const box = node('fieldset', '', 'question');
    box.dataset.id = q.id;
    const legend = node('legend');
    legend.append(node('span', index ? '迁移题' : '基础题', 'tag'), q.prompt);
    box.append(legend);
    // figureHtml comes exclusively from the build's escaped SVG renderer.
    if (q.figureHtml) box.insertAdjacentHTML('beforeend', q.figureHtml);
    q.options.forEach((option, n) => {
      const label = node('label', '', 'choice');
      const input = node('input');
      input.type = 'radio';
      input.name = q.id;
      input.value = n;
      input.checked = answers.get(q.id) === n;
      input.addEventListener('change', () => {
        answers.set(q.id, n);
        reviewed.delete(q.id);
        update();
      });
      label.append(input, node('span', letter(n), 'letter'), node('span', option));
      box.append(label);
    });
    fields.set(q.id, { q, box });
    return box;
  }
  function score(ids) {
    const answered = ids.filter(id => answers.has(id)).length;
    const correct = ids.filter(id => answers.get(id) === fields.get(id).q.correct).length;
    return '答对 ' + correct + ' / ' + ids.length + ' · 未答 ' + (ids.length - answered);
  }
  function check(ids) {
    for (const id of ids) reviewed.add(id);
    update();
  }
  function update() {
    const ids = [...fields.keys()];
    const count = ids.filter(id => answers.has(id)).length;
    byId('progress').textContent = '已答 ' + count + ' / ' + ids.length;
    if (!teacher) return;
    for (const [id, {q, box}] of fields) {
      box.className = 'question';
      box.querySelector('.feedback')?.remove();
      if (!reviewed.has(id)) continue;
      const state = !answers.has(id) ? 'unanswered' : answers.get(id) === q.correct ? 'correct' : 'incorrect';
      box.classList.add(state);
      const feedback = node('div', '', 'feedback');
      const verdict = {unanswered:'未答', correct:'答对', incorrect:'再想一想'}[state];
      feedback.append(node('strong', verdict + ' · 参考选项 ' + letter(q.correct)), node('p', q.feedback));
      box.append(feedback);
    }
    for (const side of sides) {
      const target = byId(side).querySelector('.summary output');
      if (!target) continue;
      const group = current[side].questions.map(q => q.id);
      target.textContent = group.every(id => reviewed.has(id)) ? score(group) : '';
    }
    byId('result').textContent = ids.every(id => reviewed.has(id)) ? '本组' + score(ids) : '';
  }
  function renderSide(side) {
    const panel = byId(side), item = current[side];
    const expanded = panel.querySelector('details')?.open;
    panel.replaceChildren(source(side, item));
    if (teacher) {
      const details = guidance(item);
      details.open = Boolean(expanded);
      panel.append(details);
    }
    if (!item.questions.length) {
      panel.append(node('p', '原登记未取得可用的正文题对，请阅读另册并完成相应练习。', 'empty'));
      return;
    }
    const ids = [];
    item.questions.forEach((q, i) => {
      if (fields.has(q.id)) return;
      panel.append(question(q, i));
      ids.push(q.id);
    });
    if (!ids.length) {
      panel.append(node('p', '两处共用同一对题。请对照另册书页，在原登记一栏作答一次即可。', 'shared'));
    } else if (teacher) {
      const note = node('div', '', 'summary');
      note.append(button(side === 'registered' ? '核对原登记' : '核对另册', 'check', () => check(ids)),
                  node('output'));
      panel.append(note);
    }
  }

  function show(row) {
    current = row;
    const pos = visible.indexOf(row);
    byId('counter').textContent = (pos + 1) + ' / ' + visible.length;
    byId('prev').disabled = pos <= 0;
    byId('next').disabled = pos < 0 || pos + 1 >= visible.length;
    picker.disabled = !row;
    byId('empty').hidden = Boolean(row);
    byId('lesson').hidden = !row;
    fields.clear();
    if (!row) return;
    picker.value = row.id;
    byId('current').textContent = row.id;
    byId('discipline').textContent = row.subject;
    byId('title').textContent = row.title;
    byId('discussion').textContent = row.discussion;
    for (const side of sides) renderSide(side);
    update();
    const hash = '#' + row.id;
    if (location.hash !== hash) {
      try { history.replaceState(null, '', hash); }
      catch { location.hash = hash; }
    }
  }
  function filter(wanted) {
    const key = normalize(search.value);
    visible = rows.filter((r, i) => (!subject.value || r.subject === subject.value) && searchable[i].includes(key));
    picker.replaceChildren(...visible.map(r => new Option(r.id + ' · ' + r.title, r.id)));
    show(visible.includes(wanted) ? wanted : visible[0]);
  }
  function jump() {
    const row = rows.find(r => r.id === location.hash.slice(1).toUpperCase());
    if (row && row === current) return;
    if (row && !visible.includes(row)) subject.value = search.value = '';
    filter(row);
  }

  byId('role').textContent = teacher ? '教师版' : '学生版';
  if (teacher) {
    for (const [text, href] of [['云图', 'teacher/cloud.md'], ['灾情与水资源', 'teacher/hazards.md'],
                                ['大事记', 'teacher/chronicle.md'], ['课标表', 'standards.csv']]) {
      byId('resources').append(link(text, href));
    }
    const checkAll = button('核对本组', 'strong', () => check(fields.keys()));
    checkAll.id = 'checkAll';
    byId('grade').append(checkAll);
  } else {
    byId('resources').remove();
    byId('grade').remove();
    byId('result').remove();
  }
  for (const s of new Set(rows.map(row => row.subject))) subject.add(new Option(s, s));
  subject.addEventListener('change', () => filter(current));
  search.addEventListener('input', () => filter(current));
  picker.addEventListener('change', () => show(visible[picker.selectedIndex]));
  byId('prev').onclick = () => show(visible[picker.selectedIndex - 1]);
  byId('next').onclick = () => show(visible[picker.selectedIndex + 1]);
  byId('showAll').onclick = () => { subject.value = search.value = ''; filter(); };
  byId('print').onclick = () => window.print();
  byId('clear').onclick = () => {
    for (const id of fields.keys()) { answers.delete(id); reviewed.delete(id); }
    show(current);
  };
  byId('reset').onclick = () => {
    if (!window.confirm('清空全册所有题目的作答记录？此操作无法撤销。')) return;
    answers.clear();
    reviewed.clear();
    show(current);
  };
  window.addEventListener('hashchange', jump);
  jump();
})();
