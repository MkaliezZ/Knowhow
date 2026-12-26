'use strict';
(() => {
  const {cards, questions} = window.PRACTICE;
  const guide = window.GUIDE;
  const media = window.MEDIA;
  const root = guide ? 'student/' : '';
  const $ = id => document.getElementById(id);
  const make = (tag, text, cls) => {
    const el = document.createElement(tag);
    if (text !== undefined) el.textContent = text;
    if (cls) el.className = cls;
    return el;
  };
  const button = (title, fn) => {
    const b = make('button', title);
    b.onclick = fn;
    return b;
  };
  function link(parent, url, title) {
    if (!/^https?:\/\//.test(url)) return;
    const a = make('a', title);
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    parent.append(a);
  }
  const kind = c => c.startsWith('L') ? 'listen' : c.startsWith('V') ? 'alt' : 'core';
  const label = (code, item) => code + ' · ' + item.grade + ' 年级' + item.subject;
  const codes = Object.keys(cards).filter(c => !c.startsWith('X'));
  const title = code => guide ? guide.info[code].title :
    ({M:'数学练习', E:'英语练习', X:'跨科复习', L:'英语听力', V:'异版选练'})[code[0]] + ' ' + code;
  const keys = {};
  for (const code of codes) {
    const c = cards[code], r = guide?.info[code];
    keys[code] = [code, title(code), r?.key, r?.book, r?.section, ...c.pair,
      ...c.pair.map(id => guide?.solutions[id].id)].join(' ').toLowerCase();
  }
  let group = 'core', results = [], page = 0, current, tab = 0;
  const pageSize = 20;
  function exercise(id) {
    const q = questions[id], node = make('section', undefined, 'exercise');
    node.append(make('h3', q.mode + '题　' + id), make('p', q.prompt));
    if (q.audio) {
      const sound = make('audio');
      sound.controls = true;
      sound.preload = 'none';
      sound.src = media[q.audio] || root + q.audio;
      sound.setAttribute('aria-label', q.mode + '题录音');
      sound.onerror = () => {
        if (!node.querySelector('.error')) node.append(make('p', '录音未能打开，请检查网络或离线包的 audio 文件夹。', 'note error'));
      };
      node.append(sound);
    }
    if (q.figure) {
      const img = make('img');
      img.src = root + q.figure;
      img.alt = q.caption;
      node.append(img);
    }
    if (q.options) {
      const list = make('ol');
      list.type = 'A';
      for (const text of q.options) list.append(make('li', text));
      node.append(list);
    } else {
      node.append(make('div', q.unit ? '单位　' + q.unit : '', 'line'));
    }
    if (guide) {
      const a = guide.solutions[id], d = make('details');
      d.append(make('summary', '答案与解析'), make('strong', a.answer));
      if (a.transcript) d.append(make('p', '录音文字或声音说明　' + a.transcript));
      d.append(make('p', a.feedback), make('p', '提示　' + a.hint), make('small', a.id));
      node.append(d);
    }
    return node;
  }
  function evidence(code, compare) {
    const r = guide.info[code], d = make('details');
    if (group === 'listen') {
      d.append(make('summary', '听力出处与同点选练'), make('p', r.sourceNote),
        make('p', '同点选练另按教材页配题，题号可能不同。'),
        button('打开本课 ' + r.target, () => jump(r.target)));
      return d;
    }
    const book = compare ? r.comparison.source : r.book;
    const where = compare ? '印刷第 5 页 · ' + r.comparison.basis : r.location;
    d.append(make('summary', '出处与教学建议'), make('strong', book), make('p', where));
    const links = make('p');
    link(links, compare ? r.comparison.url : r.source, '查看资料原页');
    if (code !== 'V241' || compare) {
      if (r.section) d.append(make('p', r.section));
      if (r.goal) d.append(make('p', r.goal));
      link(links, r.standardUrl, '查阅课标');
    }
    d.append(links);
    if (r.system) d.append(make('p', r.system));
    if (!compare && r.advice) d.append(make('p', r.advice));
    if (r.observe) {
      const labels = ['课堂任务', '首次准备', '观察要点', '再次观察', '复查要点'];
      r.observe.forEach((v, i) => d.append(make('p', labels[i] + '　' + v)));
    }
    d.append(make('small', r.key));
    return d;
  }
  function render() {
    const lesson = $('lesson');
    lesson.replaceChildren();
    $('print').disabled = !current;
    if (!current) {
      lesson.append(make('p', '没有符合条件的练习。请更换关键词或清除筛选。'));
      return;
    }
    const main = cards[current];
    const compare = !!(main.compare && tab === 1);
    const target = tab && main.peers ? main.peers[tab - 1] : current;
    const item = cards[target];
    const context = tab && main.peers ? '　/　' + (tab === 1 ? '同科' : '跨科') + ' ' + target :
      compare ? '　/　五下对照' : '';
    lesson.append(make('div', label(current, main) + context, 'byline'), make('h1', title(current)));
    const roles = main.peers ? ['本课', '同科复习', '跨科复习'] : main.compare ? ['六上拓展', '五下对照'] : [];
    if (roles.length) {
      const tabs = make('div', undefined, 'tabs');
      roles.forEach((title, i) => {
        const b = button(title, () => { tab = i; render(); save(); $('lesson').querySelectorAll('.tabs button')[i].focus(); });
        b.setAttribute('aria-pressed', String(i === tab));
        tabs.append(b);
      });
      lesson.append(tabs);
    }
    if (main.peers && tab) {
      lesson.append(make('h2', roles[tab] + ' · ' + item.grade + ' 年级' + item.subject + ' · ' + title(target)));
      if (guide) lesson.append(make('p', guide.info[current].reasons[tab-1], 'note'));
    }
    if (group === 'alt') {
      lesson.append(make('p', compare ? '五年级下册对照题 · 人教 PEP 第 5 页' :
        current === 'V241' ? '沪教五四学制六上拓展题 · 第 23 页' : '六年级异版选练 · 原指定资料页码待核', 'scope'));
    }
    if (guide) {
      const r = guide.info[target];
      if (r.use && !compare) lesson.append(make('p', r.use, 'scope'));
      lesson.append(evidence(target, compare));
    }
    for (const q of compare ? main.compare : item.pair) lesson.append(exercise(q));
    if (item.activity) {
      const task = make('section', undefined, 'activity');
      task.append(make('h3', '关联追问　' + target), make('p', item.activity), make('div', '', 'line'));
      if (guide) {
        const d = make('details');
        d.append(make('summary', '参考答案与依据'), make('p', guide.info[target].rubric),
          make('small', '原创课堂追问，单独评阅。教材页与课标登记见上方两道题。'));
        task.append(d);
      }
      lesson.append(task);
    }
  }
  function save() {
    const hash = current ? '#' + current + (tab ? '/' + tab : '') : '#';
    if (location.hash !== hash) location.replace(hash);
  }
  function showPage() {
    const start = page * pageSize;
    $('list').replaceChildren();
    for (const code of results.slice(start, start + pageSize)) {
      const c = cards[code];
      const b = button('', () => {current = code; tab = 0; select(); render(); save();});
      b.dataset.code = code;
      b.append(make('small', label(code, c)), document.createTextNode(title(code)));
      $('list').append(b);
    }
    select();
    const selected = $('list').querySelector('[aria-current=true]');
    const box = $('list');
    box.scrollTop = selected ? Math.max(0, selected.offsetTop - box.offsetTop - box.clientHeight / 2) : 0;
    $('result').textContent = '共 ' + results.length.toLocaleString('zh-CN') + (group === 'listen' ? ' 题' : ' 组');
    $('page').textContent = results.length ? (page + 1) + ' / ' + Math.ceil(results.length / pageSize) : '';
    $('prev').disabled = page === 0;
    $('next').disabled = start + pageSize >= results.length;
  }
  function select() {
    for (const b of $('list').children) b.setAttribute('aria-current', String(b.dataset.code === current));
  }
  function filter(code, role = 0) {
    const q = $('query').value.trim().toLowerCase();
    const year = $('year').value, sub = $('subject').value, peer = $('peer').value;
    results = codes.filter(id => {
      if (kind(id) !== group) return false;
      const c = cards[id];
      return (!year || c.grade === Number(year)) && (!sub || c.subject === sub) &&
        (!peer || cards[c.peers[1]].subject === peer) &&
        (!q || (q === '追问' ? Boolean(c.activity) : keys[id].includes(q)));
    });
    current = results.includes(code) ? code : results[0];
    tab = role;
    page = current ? Math.floor(results.indexOf(current) / pageSize) : 0;
    showPage();
    render();
    save();
  }
  function reset(name, code, role = 0) {
    group = name;
    for (const key of ['year','subject','peer','query']) $(key).value = '';
    $('peerFilter').hidden = name !== 'core';
    $('subject').disabled = name === 'listen';
    if (name === 'listen') $('subject').value = '英语';
    $('year').disabled = name === 'alt';
    if (name === 'alt') $('year').value = '6';
    for (const b of $('groups').children) b.setAttribute('aria-pressed', String(b.value === name));
    filter(code, role);
  }
  function jump(id, role = 0) {
    if (!Object.hasOwn(cards, id) || id.startsWith('X')) return reset('core');
    const max = cards[id].peers ? 2 : cards[id].compare ? 1 : 0;
    reset(kind(id), id, Number.isInteger(role) && role >= 0 && role <= max ? role : 0);
  }
  function followHash() {
    const expected = current ? '#' + current + (tab ? '/' + tab : '') : '';
    if (location.hash === expected) return;
    const parts = /^#([ME][1-9]-[0-9]{4}|L[0-9]{4}|V[0-9]{3})(?:\/([12]))?$/.exec(location.hash);
    if (parts) jump(parts[1], Number(parts[2] || 0));
    else reset('core');
  }
  for (let y=1; y<=9; y++) $('year').add(new Option(y+' 年级', String(y)));
  const targets = codes.filter(c => cards[c].peers).map(c => cards[cards[c].peers[1]].subject);
  for (const subject of new Set(targets)) $('peer').add(new Option(subject));
  $('query').placeholder = guide ? '组号、知识点、题号或版本' : '组号或短题号';
  for (const b of $('groups').children) b.onclick = () => reset(b.value);
  for (const key of ['year','subject','peer']) $(key).onchange = () => filter();
  $('query').oninput = () => filter();
  function move(i, focus) {
    current = results[i];
    tab = 0;
    page = Math.floor(i / pageSize);
    showPage();
    render();
    save();
    if (focus) $('list').querySelector('[aria-current=true]').focus();
  }
  $('prev').onclick = () => move((page - 1) * pageSize);
  $('next').onclick = () => move((page + 1) * pageSize);
  $('list').onkeydown = e => {
    const i = results.indexOf(e.target.dataset.code);
    if (i < 0 || e.altKey || e.metaKey || e.ctrlKey) return;
    const dest = {ArrowUp:i-1, ArrowDown:i+1, Home:0, End:results.length-1}[e.key];
    if (Number.isInteger(dest)) {
      e.preventDefault();
      move(Math.max(0, Math.min(dest, results.length-1)), true);
    }
  };
  $('reset').onclick = () => reset(group);
  $('print').onclick = () => window.print();
  $('edition').textContent += Object.keys(media).length ? ' · 在线录音' : ' · 离线录音';
  window.addEventListener('hashchange', followHash);
  if (location.hash) followHash(); else reset('core');
})();
