'use strict';
(() => {
  const el = id => document.getElementById(id);
  const teacher = document.body.dataset.role === 'teacher';
  const groups = JSON.parse(el('data').textContent);
  const book = el('book'), search = el('find'), picker = el('which');
  const result = el('result'), questions = el('questions');
  const states = new Map();
  let current, visible = [];

  function node(tag, text, style) {
    const element = document.createElement(tag);
    if (text !== undefined) element.textContent = text;
    if (style) element.className = style;
    return element;
  }
  function teacherControl(parent, tag, id, text) {
    const element = node(tag, text);
    element.id = id;
    parent.append(element);
    return element;
  }
  el('role').textContent = teacher ? '教师版' : '学生版';
  document.title = el('role').textContent + ' · ' + document.title;
  if (teacher) {
    teacherControl(el('actions'), 'a', 'student', '打开学生版');
    teacherControl(el('lesson'), 'section', 'standards');
    const check = teacherControl(el('tools'), 'button', 'check', '核对本组');
    el('tools').prepend(check);
    check.onclick = checkGroup;
  }
  for (const volume of new Set(groups.map(row => row.volume))) {
    book.add(new Option(volume, volume));
  }

  const normalized = value => value.normalize('NFKC').toLowerCase().replace(/\s+/g, '');
  // Keep book folios, curriculum folios, PDF leaves and platform images distinct.
  const index = groups.map(row => {
    const entries = [row, ...row.readings];
    const fields = [row.id, row.subject, row.volume, row.title,
      ...entries.flatMap(item => [item.chapter, item.previous || '', item.page])];
    const pages = entries.flatMap(item => {
      const labels = normalized(item.page).matchAll(/(课标印刷|印刷|pdf|国家平台)?第?(\d+)(页|图)/g);
      return Array.from(labels, ([, prefix, n, suffix]) =>
        ({kind: suffix === '图' ? '图' : prefix || '印刷', number: Number(n)}));
    });
    return {row, fields: fields.map(normalized), pages};
  });

  function match(item, query) {
    const page = /^(课标(?:印刷)?|印刷|pdf|(?:国家)?平台|图)?第?(\d+)(页|图)?$/.exec(query);
    if (!page) return item.fields.some(text => text.includes(query));
    const [, prefix, digits, suffix] = page;
    const image = prefix === '图' || prefix?.endsWith('平台');
    const kind = image ? '图' : prefix?.startsWith('课标') ? '课标印刷' : prefix;
    return item.pages.some(p => p.number === Number(digits) &&
      (!suffix || (suffix === '图') === (p.kind === '图')) &&
      (!kind || p.kind === kind || (kind === '印刷' && p.kind === '课标印刷')));
  }

  function link(parent, label, url) {
    if (!teacher || !url) return;
    const a = node('a', label);
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    parent.append(a);
  }

  function pageBlock(parent, item) {
    parent.append(node('p', item.chapter, 'chapter'), node('p', item.page, 'page'));
    link(parent, '打开原件', item.reference);
    if (teacher && item.catalog) {
      parent.append(document.createTextNode('　'));
      link(parent, '备用入口 · 选附件8', item.catalog);
    }
  }

  function showReading(row) {
    const practice = el('practice'), readings = el('readings');
    practice.replaceChildren(node('h3', '配题页'));
    pageBlock(practice, row);
    const labels = {direct: '原页依据', context: '课堂背景', conflict: '已纠正课序'};
    const curriculum = row.readings.every(item => item.page.startsWith('课标'));
    readings.replaceChildren(node('h3', curriculum ? '课标阅读页' : '阅读页'));
    if (curriculum) readings.append(node('p', '本页列出课程要求，配套题目为课堂练习。', 'note'));
    for (const item of row.readings) {
      const block = node('div', undefined, 'entry');
      block.append(node('span', labels[item.scope], 'tag ' + item.scope));
      if (item.scope === 'conflict') block.append(node('p', '原目录定位 · ' + item.previous, 'revision'));
      if (item.scope === 'context' && !teacher) block.append(node('p', '仅作背景，答题请看题干条件。', 'note'));
      pageBlock(block, item);
      if (teacher && item.note) block.append(node('p', item.note, 'note'));
      readings.append(block);
    }
    if (!teacher) return;
    const section = el('standards');
    section.replaceChildren(node('h3', row.standards.some(s => s.kind === '实验目录') ? '实验目录对照' : '课标对照'));
    for (const standard of row.standards) {
      const block = node('div', undefined, 'entry');
      block.append(node('span', standard.kind, 'tag'), node('p', standard.section));
      link(block, standard.kind === '实验目录' ? '查看实验目录' : '查看课标', standard.reference);
      section.append(block);
    }
    if (!row.standards.length) section.append(node('p', '本组暂无直接对应的课标条目。'));
  }

  function choiceLabel(index) {
    return String.fromCharCode(65 + index);
  }
  function resetResult() {
    result.textContent = '';
    for (const field of questions.children) {
      const badge = field.querySelector('.verdict');
      if (badge) badge.remove();
      const detail = field.querySelector('details');
      if (detail) detail.open = false;
    }
  }

  function task(question, i, saved) {
    const field = node('fieldset');
    const title = node('legend');
    title.append(node('span', i ? '02　迁移题' : '01　基础题', 'kind'), node('span', question.prompt));
    field.append(title);
    if (question.figureHtml) field.insertAdjacentHTML('beforeend', question.figureHtml);
    const name = 'q' + i;
    if (question.type === 'number') {
      const label = node('label', '填写数字', 'number');
      const input = node('input');
      input.type = 'text';
      // Some phone decimal keyboards have no minus key.
      input.inputMode = 'text';
      input.autocomplete = 'off';
      input.name = name;
      input.value = saved[i] ?? '';
      input.oninput = () => { saved[i] = input.value; resetResult(); };
      label.append(input, node('span', question.unit));
      field.append(label);
    } else {
      question.options.forEach((value, j) => {
        const label = node('label', undefined, 'option');
        const input = node('input');
        input.type = 'radio';
        input.name = name;
        input.value = String(j);
        input.checked = saved[i] === j;
        input.onchange = () => { saved[i] = j; resetResult(); };
        label.append(input, node('span', choiceLabel(j), 'letter'), node('span', value));
        field.append(label);
      });
    }
    if (teacher) {
      const answer = question.type === 'number' ? question.value + ' ' + question.unit :
        choiceLabel(question.correct) + '　' + question.options[question.correct];
      const detail = node('details');
      detail.append(node('summary', '查看答案与解析'), node('p', '参考答案　' + answer, 'key'), node('p', question.feedback));
      field.append(detail);
    }
    return field;
  }

  function checkGroup() {
    let right = 0, wrong = 0, blank = 0;
    resetResult();
    current.questions.forEach((q, i) => {
      const field = questions.children[i];
      const numeric = q.type === 'number';
      const input = field.querySelector(numeric ? 'input' : 'input:checked');
      const value = input ? input.value.normalize('NFKC').trim().replace(/^−/, '-') : '';
      const score = numeric ?
        /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(value) && Math.abs(Number(value) - q.value) <= q.tolerance :
        Number(value) === q.correct;
      let state;
      if (!value) { blank++; state = '未答'; }
      else if (score) { right++; state = '正确'; }
      else { wrong++; state = '答错'; }
      field.querySelector('legend').append(node('span', state, 'verdict' + (value && score ? ' good' : '')));
      field.querySelector('details').open = true;
    });
    result.textContent = '答对 ' + right + '　答错 ' + wrong + '　未答 ' + blank;
  }

  function setHash(id) {
    const hash = id ? '#' + id : '';
    if (location.hash === hash) return;
    try {
      history.replaceState(null, '', location.href.split('#')[0] + hash);
    } catch (error) {
      // Some browsers restrict History API updates on local files.
      if (error.name !== 'SecurityError') throw error;
      location.replace(hash || '#');
    }
  }
  const gradeNames = ['','一年级','二年级','三年级','四年级','五年级','六年级','七年级','八年级','九年级','高一','高二','高三'];
  function show(i, update = true) {
    current = visible[i];
    el('lesson').hidden = !current;
    el('empty').hidden = !!current;
    picker.disabled = !current;
    el('prev').disabled = !current || i === 0;
    el('next').disabled = !current || i + 1 === visible.length;
    el('print').disabled = !current;
    el('count').textContent = current ? (i + 1) + ' / ' + visible.length + ' 组' : '0 组';
    questions.replaceChildren();
    result.textContent = '';
    if (teacher) el('student').href = 'index.html' + (current ? '#' + current.id : '');
    if (update) setHash(current ? current.id : '');
    if (!current) return;
    const row = current;
    picker.value = row.id;
    el('code').textContent = row.id;
    el('volume').textContent = row.volume.includes(row.subject) ? row.volume : row.volume + ' · ' + row.subject;
    el('grades').textContent = '知识点主年级 · ' + gradeNames[row.topic_grade];
    el('topic').textContent = row.title;
    showReading(row);
    if (!states.has(row.id)) states.set(row.id, []);
    const saved = states.get(row.id);
    row.questions.forEach((q, i) => questions.append(task(q, i, saved)));
  }

  function filter(id, update = true) {
    const query = normalized(search.value).replace(/^#/, '');
    visible = index.filter(item => (!book.value || item.row.volume === book.value) && match(item, query)).map(item => item.row);
    picker.replaceChildren(...visible.map(row => new Option(row.id + '　' + row.title, row.id)));
    const i = visible.findIndex(row => row.id === id);
    show(i < 0 ? 0 : i, update);
  }
  function reset() {
    search.value = '';
    book.value = '';
  }
  function navigate() {
    const code = location.hash.slice(1).toUpperCase();
    const id = groups.find(row => row.id.toUpperCase() === code)?.id;
    if (!visible.some(item => item.id === id)) reset();
    filter(id, false);
  }
  book.onchange = search.oninput = () => filter();
  el('reset').onclick = () => { reset(); filter(); };
  picker.onchange = () => show(picker.selectedIndex);
  el('prev').onclick = () => show(picker.selectedIndex - 1);
  el('next').onclick = () => show(picker.selectedIndex + 1);
  el('clear').onclick = () => {
    states.delete(current.id);
    show(picker.selectedIndex);
  };
  window.onhashchange = () => {
    if ((current ? '#' + current.id : '') !== location.hash) navigate();
  };
  let closed = [];
  window.onbeforeprint = () => {
    if (!teacher || closed.length) return;
    closed = Array.from(questions.querySelectorAll('details:not([open])'));
    closed.forEach(detail => { detail.open = true; });
  };
  window.onafterprint = () => {
    closed.forEach(detail => { detail.open = false; });
    closed = [];
  };
  el('print').onclick = () => window.print();
  navigate();
})();
