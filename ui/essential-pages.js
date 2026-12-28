// The concise reader works offline. Load external sources only on explicit navigation.
function mountPageSources(groups) {
  const root = document.getElementById('essentials');
  function element(tag, text, cls) {
    const el = document.createElement(tag);
    if (text) el.textContent = text;
    if (cls) el.className = cls;
    return el;
  }
  function link(url, label) {
    const a = element('a', label);
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    return a;
  }
  function page(row) {
    const line = element('div', '', 'brief-link');
    if (row.label) line.append(element('span', row.label));
    line.append(element('b', '印刷第 ' + row.page + ' 页'));
    if (row.scan) line.append(link(row.scan, '看书影'));
    if (row.document) line.append(link(row.document, 'PDF 第 ' + row.pdf + ' 页'));
    return line;
  }
  function source(row, i) {
    const block = element('div', '', 'brief-source');
    const title = element('div', '', 'brief-link');
    title.append(element('strong', (i + 1) + '. ' + row.title));
    const grade = row.grade === row.book_grade ? '' :
      ' · 任务 ' + row.grade + ' 年级，教材 ' + row.book_grade + ' 年级';
    title.append(element('span', row.kind + ' · ' + row.edition + grade));
    block.append(title);
    for (const other of row.context || []) block.append(page(other));
    block.append(page(row));
    if (row.note) block.append(element('small', row.note));
    return block;
  }
  // New cards are created on search, filtering and related-concept jumps.
  root.addEventListener('toggle', event => {
    const box = event.target;
    if (!box.open || !box.dataset.concept || box.querySelector('.brief-sources')) return;
    const records = groups[box.dataset.concept];
    if (!records) return;
    const area = element('div', '', 'brief-sources');
    const buttons = element('div', '', 'brief-practice');
    const button = element('button', '查原页');
    button.type = 'button';
    button.setAttribute('aria-expanded', 'false');
    const list = element('div');
    list.hidden = true;
    button.addEventListener('click', () => {
      if (!list.childElementCount) {
        list.append(element('small', '打开书影或 PDF 需要联网。页码指向学习材料，练习由题库另编。'));
        list.append(...records.map(source));
      }
      list.hidden = !list.hidden;
      button.setAttribute('aria-expanded', String(!list.hidden));
      button.textContent = list.hidden ? '查原页' : '收起原页';
    });
    buttons.append(button);
    area.append(buttons, list);
    box.querySelector('.brief-extra').append(area);
  }, true);
}
