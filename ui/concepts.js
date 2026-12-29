// One compact, searchable view for the local service and the offline handoff.
function mountConcepts({cards, links, linked = {}}, hosted = false, supplement = {}, grades) {
  const key = c => c.subject + '/' + c.title;
  const {practice = {}, evidence = {}, clauses = [], notes = {}, originals = {}, pending = {}} = supplement;
  const corrected = new Map((supplement.cards || []).map(c => [key(c), c]));
  cards = cards.map(c => corrected.get(key(c)) || c);
  links = links.concat(supplement.links || []);
  linked = {...linked, ...supplement.linked};
  const lessons = grades?.lessons || {};
  if (grades) {
    const changes = new Map(grades.cards.map(c => [key(c), c]));
    cards = cards.flatMap(c => {
      if (grades.retired.includes(key(c))) return [];
      const replacement = changes.get(key(c));
      changes.delete(key(c));
      return [replacement || c];
    }).concat([...changes.values()]);
    links = links.map(([a, b, note, x, y, scope]) =>
      [grades.moves[x] || a, grades.moves[y] || b, note, x, y, scope]).concat(grades.links);
  }
  const examplesById = new Map(cards.flatMap(c => c.examples.map(e => [e[0], e])));
  for (const e of Object.values(linked)) examplesById.set(e[0], e);
  const root = document.getElementById('concepts');
  const create = (tag, text, cls) => {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (cls) node.className = cls;
    return node;
  };
  function reference(label, url) {
    const link = create('a', label);
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    return link;
  }
  function control(text, act, cls) {
    const node = create('button', text, cls);
    node.type = 'button';
    node.addEventListener('click', act);
    return node;
  }
  const index = new Map(cards.map(c => [key(c), c]));
  const related = new Map(cards.map(c => [key(c), []]));
  for (const [from, to, note, a, b, scoped] of links) {
    related.get(from).push({next:to, note, topic:b, start:a, forward:true, scoped});
    related.get(to).push({next:from, note, topic:a, start:b, forward:false, scoped});
  }
  const norm = value => value.normalize('NFKC').toLowerCase().replace(/\s+/g, '');
  const searchText = cards.map(c => norm([c.subject, c.title, c.rule].join(' ')));
  const selections = new Map();
  const attempts = new Map();
  const head = create('div', '', 'concept-head');
  head.append(create('h1', '核心知识点'), create('span', '展开看例题与关联', 'meta'));
  const filters = create('div', '', 'concept-filters');
  function field(name, node) {
    const label = create('label', name);
    node.setAttribute('aria-label', name);
    label.append(node);
    filters.append(label);
    return node;
  }
  const query = field('搜索知识点', create('input'));
  query.type = 'search';
  query.placeholder = '例如 分数、过去时、运动、史料';
  function choices(label, prompt, values) {
    const sel = field(label, create('select'));
    sel.add(new Option(prompt, ''));
    for (const name of values) sel.add(new Option(name, name));
    return sel;
  }
  const names = [...new Set(cards.map(c => c.subject))];
  const subject = choices('学科', '全部学科', names);
  const stage = choices('学段', '全部学段', ['学前', '小学', '初中', '高中']);
  const grade = choices('例题年级', '全部年级', []);
  const gradeText = n => n ? n + ' 年级' : '学前观察';
  for (let n = 0; n <= 12; n++) grade.add(new Option(gradeText(n), String(n)));
  const info = create('div', '', 'concept-info');
  const status = create('span');
  status.setAttribute('role', 'status');
  const list = create('div', '', 'concept-list');
  const pager = create('div', '', 'concept-pager');
  const previous = control('上一页', () => page(-1));
  const position = create('span');
  const next = control('下一页', () => page(1));
  pager.append(previous, position, next);
  const remember = [];
  let offset = 0;
  const size = 8;
  function clear() {
    query.value = subject.value = stage.value = grade.value = '';
    remember.length = 0;
    refresh();
  }
  const back = control('返回上一个知识点', () => {
    const last = remember.pop();
    if (!last) return;
    if (last.previous === undefined) selections.delete(last.target);
    else selections.set(last.target, last.previous);
    if (last.mode === undefined) attempts.delete(last.topic);
    else attempts.set(last.topic, last.mode);
    [subject.value, stage.value, grade.value, query.value, offset] = last.state;
    render(last.open);
  });
  info.append(status, back, control('清除筛选', clear));
  root.append(head, filters, info, list, pager);

  function showTarget(id, source, task, start) {
    remember.push({state: [subject.value, stage.value, grade.value, query.value, offset],
      open: source, target: id, previous: selections.get(id), topic: task, mode: attempts.get(task)});
    const target = index.get(id);
    selections.set(id, task);
    subject.value = target.subject;
    const example = examplesById.get(task);
    if (grades && example) {
      stage.value = example[2];
      grade.value = String(example[1]);
      attempts.set(task, grades.transferFrom[start]?.includes(task) ? 1 : 0);
    } else stage.value = grade.value = '';
    query.value = target.title;
    offset = Math.floor(matches().findIndex(group => group.some(c => key(c) === id)) / size) * size;
    render(id);
  }
  function matches() {
    const q = norm(query.value);
    const groups = new Map();
    cards.forEach((c, i) => {
      if (subject.value && c.subject !== subject.value) return;
      const selected = linked[selections.get(key(c))];
      const eligible = ex => inScope(ex) && (!q || searchText[i].includes(q) || norm(ex[3]).includes(q));
      if (!c.examples.some(eligible) && !(selected && eligible(selected))) return;
      // A shared rule has one heading. Its examples and links keep the original subject.
      if (!groups.has(c.rule)) groups.set(c.rule, []);
      groups.get(c.rule).push(c);
    });
    return [...groups.values()];
  }
  function inScope([, n, band]) {
    return (!stage.value || stage.value === band) && (!grade.value || n === +grade.value);
  }
  function pairedPractice(task, id) {
    const {pair, quiz, book, standard, usage, guidance, system} = lessons[id];
    const observed = usage === '课堂观察';
    const labels = observed ? ['听说活动一', '听说活动二'] : ['基础题', '迁移题'];
    if (quiz) labels.push(observed ? '口头练习' : '独立自测');
    const buttons = create('div', '', 'concept-exercises');
    const work = create('div', '', 'concept-work');
    function present(n) {
      attempts.set(id, n);
      [...buttons.children].forEach((el, i) => el.setAttribute('aria-pressed', String(n === i)));
      const q = n === 2 ? quiz : pair[n];
      work.replaceChildren();
      work.dataset.question = q.id || 'practice';
      if (observed || n === 2) {
        work.append(create('p', observed ? '课堂观察 · 不计分' : '另编自测 · 不计分', 'meta'));
      }
      if (q.audio) {
        const player = create('audio');
        player.controls = true;
        player.preload = 'none';
        player.setAttribute('aria-label', labels[n] + '录音');
        player.src = (hosted ? '/audio/' : 'audio/') + encodeURIComponent(q.audio);
        work.append(player);
      }
      work.append(create('p', q.prompt));
      if (q.image) {
        const img = create('img');
        img.alt = q.caption;
        img.src = q.image;
        work.append(img);
      }
      if (q.options) {
        const ol = create('ol');
        ol.type = 'A';
        for (const option of q.options) ol.append(create('li', option));
        work.append(ol);
      }
      const answer = create('details', '', 'concept-answer');
      answer.append(create('summary', observed ? '参考回应与观察提示' : '核对答案'),
        create('p', q.answer), create('p', q.feedback));
      work.append(answer);
      if (n === 2) work.append(create('p', '教材与课标记录对应前两项原题。', 'meta'));
    }
    labels.forEach((label, n) => buttons.append(control(label, () => present(n))));
    present(attempts.get(id) || 0);
    const proof = create('details', '', 'concept-proof');
    proof.append(create('summary', '教材、课标与选练建议'),
      create('p', book[0]), reference(book[1], book[2]),
      create('p', system), create('p', usage + ' · ' + guidance),
      reference(standard[0], standard[1]));
    if (standard[2]) proof.append(create('p', (observed ? '' : '本组目标 · ') + standard[2]));
    if (standard[3]) proof.append(create('p', standard[3], 'meta'));
    proof.append(create('p', pair.map(x => x.id).join(' / '), 'meta'));
    task.append(buttons, work, proof);
  }
  function worked(c) {
    const preferred = selections.get(key(c));
    const exact = linked[preferred];
    const examples = c.examples.filter(inScope);
    if (exact && inScope(exact)) {
      const slot = examples.findIndex(ex => ex[1] === exact[1] && ex[2] === exact[2]);
      if (slot >= 0) examples[slot] = exact;
      else examples.push(exact);
    }
    const q = norm(query.value);
    const first = examples.find(ex => ex[0] === preferred)
      || examples.find(ex => q && norm(ex[3]).includes(q)) || examples[0];
    const block = create('section', '', 'concept-example');
    const task = create('div');
    function choose([id, , , title, item, observation, goal]) {
      selections.set(key(c), id);
      task.replaceChildren(create('strong', title));
      const exercise = practice[id];
      if (exercise) {
        const [prompt, answer, explanation] = exercise;
        item = [null, prompt, [], answer, explanation];
        task.append(create('p', '独立自测 · 不计分', 'meta'));
      } else if (goal && !lessons[id]) task.append(create('p', goal));
      if (observation) task.append(create('p', observation.activity), create('p', observation.look_for));
      if (lessons[id]) {
        pairedPractice(task, id);
      } else if (item) {
        const [, prompt, options, answer, explanation] = item;
        task.append(create('p', prompt));
        if (options.length) {
          const ol = create('ol');
          ol.type = 'A';
          for (const opt of options) ol.append(create('li', opt));
          task.append(ol);
        }
        const details = create('details', '', 'concept-answer');
        details.append(create('summary', '核对答案'), create('p', answer), create('p', explanation));
        task.append(details);
      }
      if (evidence[id]) {
        const [kind, clause, label, location] = evidence[id];
        const {book, comparison, scope, transfer, edition_grade, checks, judgements} = supplement.review?.[id] || {};
        const proof = create('details', '', 'concept-proof');
        proof.append(create('summary', '原任务来源与课标'), create('p', label), create('p', location, 'meta'),
          create('p', '原题登记情况 · ' + (transfer ? '两题分条，先列基础题' : kind)));
        if (clause !== null) {
          const [source, section, outcome] = clauses[clause];
          proof.append(create('p', section), create('p', '条目概述 · ' + outcome), create('p', source, 'meta'));
          if (notes[id]) {
            const [why, printed, pages, key] = notes[id];
            const {label, url} = originals[key];
            const link = reference(label + ' · 印刷第 ' + printed + ' 页 · PDF 第 ' + pages + ' 页',
              url + '#page=' + pages.split('–')[0]);
            proof.append(create('p', '对应理由 · ' + why), link);
          }
          if (transfer) {
            const [code, title, goal, why, printed, pages, key] = transfer;
            const {label, url} = originals[key];
            proof.append(create('p', '迁移题 · ' + title), create('p', '条目概述 · ' + goal),
              create('p', code, 'meta'), create('p', '对应理由 · ' + why),
              reference(label + ' · 印刷第 ' + printed + ' 页 · PDF 第 ' + pages + ' 页',
                url + '#page=' + pages.split('–')[0]));
          }
        } else if (pending[id]) {
          proof.append(create('p', '暂缓原因 · ' + pending[id].reason));
          if (comparison) {
            const [key, section, printed, pages] = comparison;
            const prefix = edition_grade ? '仅供' + edition_grade + '年级教材对照' :
              scope === 'XBT' ? '跨科旁证' : '核对原页';
            proof.append(reference(prefix + '（未登记） · ' + section + ' · 印刷第 ' + printed + ' 页',
              originals[key].url + '#page=' + pages.split('–')[0]));
          }
        }
        if (checks) {
          const detail = create('details');
          detail.append(create('summary', '逐题核对与补充原页'),
            create('p', '基础题 · ' + judgements[0]), create('p', '迁移题 · ' + judgements[1]));
          for (const [name, url, , explanation] of checks) {
            detail.append(create('p', explanation), reference(name, url));
          }
          proof.append(detail);
        }
        if (book) {
          const [name, url, , note] = book;
          proof.append(create('p', note), reference('教材原页 · ' + name, url));
        }
        if (exercise) proof.append(create('p', '本页自测另编，以上登记仅供查阅原任务。', 'meta'));
        task.append(proof);
      }
      if (hosted) {
        const btn = control(observation
          ? '查看观察活动' : '查看原任务与练习', () => run(() => select(id)));
        btn.dataset.topic = id;
        task.append(btn);
      }
    }
    const bar = create('div', '', 'concept-years');
    for (const row of [...examples].sort((a,b) => a[1] - b[1])) {
      const peers = examples.filter(e => e[1] === row[1] && e[2] === row[2]);
      const suffix = peers.length > 1 ? ' · ' + (peers.indexOf(row) + 1) : '';
      const label = (row[1] === 6 ? row[2] : '') + gradeText(row[1]) + suffix;
      const btn = control(label, () => {
        for (const el of bar.children) el.setAttribute('aria-pressed', String(el === btn));
        choose(row);
      });
      bar.append(btn);
      btn.setAttribute('aria-pressed', String(row === first));
    }
    choose(first);
    block.append(bar, task);
    return block;
  }
  function card(group, opened) {
    let c = group.find(row => key(row) === opened) || group[0];
    const id = key(c);
    const details = create('details', '', 'concept-card');
    details.dataset.key = id;
    const summary = create('summary');
    summary.append(create('span', group.map(row => row.subject).join(' · '), 'concept-subject'), create('strong', c.title),
      create('span', c.rule, 'concept-rule'));
    details.append(summary);
    function expand() {
      if (details.children.length > 1) return;
      if (group.length > 1) {
        const subjects = create('div', '', 'concept-choices');
        for (const choice of group) {
          const btn = control(choice.subject, () => {
            c = choice;
            for (const el of subjects.children) el.setAttribute('aria-pressed', String(el === btn));
            details.querySelector('.concept-body').replaceWith(body(c));
          });
          btn.setAttribute('aria-pressed', String(c === choice));
          subjects.append(btn);
        }
        details.append(subjects);
      }
      details.append(body(c));
    }
    function body(c) {
      const id = key(c);
      details.dataset.key = id;
      const content = create('div', '', 'concept-body');
      content.append(worked(c));
      if (related.get(id).length) {
        const aside = create('section', '', 'concept-relations');
        aside.append(create('h3', '可以一起学'));
        for (const link of related.get(id)) {
          const target = index.get(link.next);
          const row = create('div');
          const direction = link.scoped === 2 ? '观察活动' : link.forward ? '应用' : '回顾';
          const ex = examplesById.get(link.topic);
          const label = grades && ex ? ' · ' + (ex[1] ? ex[2] + ' ' : '') + gradeText(ex[1]) +
            (ex[1] > 9 && examplesById.get(link.start)[1] <= 9 ? '拓展' : '') : '';
          row.append(create('span', (target.subject === c.subject ? direction : '跨科' + direction) + label, 'meta'),
            control(target.subject + ' · ' + target.title, () => showTarget(link.next, id, link.topic, link.start)),
            create('p', link.note));
          if (hosted && link.scoped) row.append(control('查关联原任务', () => run(() => select(link.topic))));
          aside.append(row);
        }
        content.append(aside);
      }
      return content;
    }
    details.addEventListener('toggle', () => { if (details.open) expand(); });
    if (opened === id) { expand(); details.open = true; }
    return details;
  }
  function render(opened) {
    const rows = matches();
    back.hidden = !remember.length;
    status.textContent = rows.length ? (subject.value || '所有学科') + ' · ' + rows.length + ' 个知识点'
      : '未找到对应的知识点。请更换关键词或清除筛选。';
    list.replaceChildren(...rows.slice(offset, offset + size).map(group => card(group, opened)));
    pager.hidden = rows.length <= size;
    previous.disabled = !offset;
    next.disabled = offset + size >= rows.length;
    position.textContent = (Math.floor(offset / size) + 1) + ' / ' + Math.ceil(rows.length / size);
    const focus = list.querySelector('details[open] summary');
    if (focus) {
      focus.focus();
      focus.scrollIntoView?.({block:'nearest'});
    }
  }
  function refresh() {
    offset = 0;
    remember.length = 0;
    selections.clear();
    attempts.clear();
    render();
  }
  function page(delta) {
    offset += delta * size;
    render();
    info.scrollIntoView?.({block:'start'});
    list.querySelector('summary')?.focus({preventScroll:true});
  }
  query.addEventListener('input', refresh);
  subject.addEventListener('change', () => {
    if (!cards.some(c => (!subject.value || c.subject === subject.value) && c.examples.some(inScope))) {
      stage.value = grade.value = '';
    }
    refresh();
  });
  function reconcile(other) {
    // Grade 6 occurs in both primary and junior secondary programs.
    if (stage.value && grade.value && !cards.some(c => c.examples.some(inScope))) {
      other.value = '';
    }
    refresh();
  }
  stage.addEventListener('change', () => reconcile(grade));
  grade.addEventListener('change', () => reconcile(stage));
  if (hosted) {
    document.querySelector('[data-view=concepts]').addEventListener('click', () => {
      if (location.hash) history.replaceState(null, '', location.pathname + location.search);
      switchView('concepts');
    });
    if (!new URLSearchParams(location.hash.slice(1)).get('topic')) switchView('concepts');
  }
  render();
}
