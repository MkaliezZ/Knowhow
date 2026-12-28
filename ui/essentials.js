// The offline reader and the local service share the same concept view.
function mountEssentials(books, relations, hosted = false) {
  const root = document.getElementById('essentials');
  const make = (tag, text, cls) => {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (cls) node.className = cls;
    return node;
  };
  function control(title, action) {
    const btn = make('button', title);
    btn.type = 'button';
    btn.addEventListener('click', action);
    return btn;
  }
  const entries = Object.entries(books).flatMap(([subject, items]) =>
    items.map(item => ({...item, subject, id: subject + '/' + item.title})));
  const objects = new Map(entries.map(item => [item.id, item]));
  const head = make('div', '', 'brief-head');
  const title = make('h1', '知识提要');
  const find = make('input');
  find.type = 'search';
  find.placeholder = '跨学科搜索，如 浮力、时态';
  find.setAttribute('aria-label', '在全部提要中搜索');
  const stage = make('select');
  stage.setAttribute('aria-label', '提要学段');
  for (const s of ['', '小学', '初中', '高中']) {
    const o = make('option', s || '全部学段');
    o.value = s;
    stage.append(o);
  }
  head.append(title, find, stage);
  const choices = make('div', '', 'brief-subjects');
  const groups = make('div', '', 'brief-groups');
  const results = make('div', '', 'brief-results');
  const live = make('p', '', 'brief-count');
  live.setAttribute('role', 'status');
  const main = make('div', '', 'brief-main');
  const outline = make('div');
  outline.append(groups);
  const page = make('div');
  page.append(live, results);
  main.append(outline, page);
  root.append(head, choices, main);
  let subject = Object.keys(books)[0];
  let group = '';
  const buttons = new Map();
  for (const s of Object.keys(books)) {
    const btn = control(s, () => {
      find.value = ''; subject = s; group = '';
      if (stage.value && !books[s].some(t => t.band === stage.value)) stage.value = '';
      render();
    });
    buttons.set(s, btn);
    choices.append(btn);
  }
  function jump(id) {
    const item = objects.get(id);
    subject = item.subject; group = item.group; find.value = ''; stage.value = '';
    render(id);
    const node = results.querySelector('details[open] summary');
    node.focus();
    node.scrollIntoView?.({block:'nearest'});
  }
  function card(item, expanded) {
    const box = make('details');
    box.dataset.concept = item.id;
    const label = make('summary');
    const row = make('span', '', 'brief-row');
    row.append(make('strong', item.title), make('small', item.subject + ' · ' + item.band));
    label.append(row, make('span', item.rule, 'brief-rule'));
    box.append(label);
    const extra = make('div', '', 'brief-extra');
    for (const [name, text] of [['例子', item.example], ['易错', item.trap]]) {
      const p = make('p');
      p.append(make('b', name), make('span', text));
      extra.append(p);
    }
    for (const [from, to, why] of relations) {
      if (item.id !== to && item.id !== from) continue;
      const target = objects.get(item.id === to ? from : to);
      const line = make('div', '', 'brief-link');
      const next = control(target.subject + ' · ' + target.title, () => jump(target.id));
      const note = target.subject !== item.subject ? '跨科' : item.id === to ? '回顾' : '应用';
      line.append(make('b', note), next, make('span', why));
      extra.append(line);
    }
    if (hosted) {
      const practice = make('div', '', 'brief-practice');
      item.topics.forEach((key, i) => {
        const btn = control(item.topics.length === 1 ? '查看原题与图谱' : '练习与图谱 ' + (i + 1),
          () => run(() => select(key)));
        btn.dataset.key = key;
        practice.append(btn);
      });
      extra.append(practice);
    }
    box.append(extra);
    box.open = expanded;
    return box;
  }
  const norm = text => text.normalize('NFKC').toLowerCase().replace(/\s+/g, '');
  function render(focus) {
    const q = norm(find.value);
    const visible = entries.filter(t => !stage.value || t.band === stage.value);
    const scope = visible.filter(t => q
      ? norm([t.subject,t.group,t.title,t.rule,t.example,t.trap].join(' ')).includes(q)
      : t.subject === subject);
    const list = [...new Set(scope.map(t => t.group))];
    if (!list.includes(group)) group = q ? '' : list[0] || '';
    for (const [s, btn] of buttons) {
      btn.setAttribute('aria-pressed', String(!q && s === subject));
    }
    groups.replaceChildren();
    for (const g of (q || !list.length ? [] : list)) {
      const btn = control(g, () => { group = g; render(); });
      btn.setAttribute('aria-pressed', String(g === group));
      groups.append(btn);
    }
    const shown = scope.filter(t => !group || q || t.group === group);
    main.classList.toggle('brief-single', !groups.childElementCount);
    if (!shown.length) {
      live.textContent = '未找到匹配的提要。';
      results.replaceChildren(control('清除筛选', () => {
        stage.value = ''; find.value = ''; group = ''; render();
      }));
      return;
    }
    live.textContent = (q ? '搜索结果' : group) + ' · ' + shown.length + ' 条　展开看例子和易错点';
    results.replaceChildren(...shown.map(item => card(item, item.id === focus)));
  }
  find.addEventListener('input', () => { group = ''; render(); });
  stage.addEventListener('change', () => {
    group = '';
    if (!find.value.trim() && stage.value && !books[subject].some(t => t.band === stage.value)) {
      subject = entries.find(t => t.band === stage.value)?.subject || subject;
    }
    render();
  });
  if (hosted) {
    document.querySelector('[data-view=essentials]').addEventListener('click', () => {
      if (location.hash) history.replaceState(null, '', location.pathname + location.search);
      switchView('essentials');
    });
    if (!new URLSearchParams(location.hash.slice(1)).get('topic')) switchView('essentials');
  }
  render();
}
