// Keep teacher evidence out of the one-sentence summary until requested.
function mountPracticeReview({ concepts, tasks, links }) {
  const root = document.getElementById('essentials');
  const byTopic = new Map();
  links.forEach(link => {
    for (const id of [link.from, link.to]) {
      if (!byTopic.has(id)) byTopic.set(id, []);
      byTopic.get(id).push(link);
    }
  });
  function node(tag, value, cls) {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    if (value) el.textContent = value;
    return el;
  }
  function render(list, ids) {
    const displayed = new Set();
    list.append(node('small', '“复核”说明两道题实际考到的内容。其余仅显示题号登记。原件链接需联网。'));
    ids.forEach((id, i) => {
      const task = tasks[id];
      const entry = node('div', '', 'brief-source');
      entry.dataset.task = id;
      entry.append(node('strong', (i + 1) + '. ' + task.title + ' · ' + task.grade + ' 年级'));
      const evidence = node('div', '', 'brief-link');
      evidence.append(node('b', task.status));
      if (task.section) evidence.append(node('span', task.section));
      entry.append(evidence);
      if (task.note) entry.append(node('small', task.note));
      if (task.refs?.length) {
        const sources = node('div', '', 'brief-link');
        for (const [label, url] of task.refs) {
          const a = node('a', label);
          a.href = url;
          a.target = '_blank';
          a.rel = 'noopener noreferrer';
          sources.append(a);
        }
        entry.append(sources);
      }
      const idsLine = node('div');
      idsLine.append(node('small', '基础题 ' + task.basic + '　迁移题 ' + task.transfer));
      entry.append(idsLine);
      for (const link of byTopic.get(id) || []) {
        if (displayed.has(link)) continue;
        displayed.add(link);
        const from = tasks[link.from], to = tasks[link.to];
        const row = node('div', '', 'brief-link');
        row.dataset.from = link.from;
        row.dataset.to = link.to;
        row.append(node('b', link.scope + ' · ' + link.use),
          node('span', from.subject + ' · ' + from.title + ' → ' +
            (from.subject === to.subject ? '' : to.subject + ' · ') + to.title));
        entry.append(row, node('div', link.reason));
      }
      list.append(entry);
    });
  }
  root.addEventListener('toggle', event => {
    const card = event.target;
    const ids = concepts[card.dataset.concept];
    if (!card.open || !ids || card.querySelector('.brief-review')) return;
    const section = node('div', '', 'brief-review');
    const actions = node('div', '', 'brief-practice');
    const button = node('button', '查课标与关联');
    button.type = 'button';
    button.setAttribute('aria-expanded', 'false');
    const list = node('div');
    list.hidden = true;
    button.addEventListener('click', () => {
      if (!list.childElementCount) render(list, ids);
      list.hidden = !list.hidden;
      button.setAttribute('aria-expanded', String(!list.hidden));
      button.textContent = list.hidden ? '查课标与关联' : '收起课标与关联';
    });
    actions.append(button);
    section.append(actions, list);
    card.querySelector('.brief-extra').append(section);
  }, true);
}
