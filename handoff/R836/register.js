// Apply the reviewed source IDs to the original examples. R835 exercises keep
// their own IDs and never count as evidence for the questions in the bank.
function registerR836({_sources, entries, _pending}) {
  const d = window.studyData.find(row=>row.name==='science');
  for (const [ref, record] of Object.entries(entries)) {
    const {source, section, outcome, pdf_pages, topics, questions, reasons} = record;
    const url = _sources[source].url + '#page=' + pdf_pages.split('–')[0];
    const clause = d.standards[ref] ??= [section, url, outcome, [], null];
    const registered = new Set(questions);
    for (const id of topics) {
      const task = d.tasks[id];
      const [basic, transfer] = task.pair.map(q=>registered.has(q.id));
      const role = basic && transfer ? '两题' : basic ? '基础题' : transfer ? '迁移题' : '仅任务';
      task.refs.push([ref,role]);
      task.status = basic && transfer ? '同条直引两题' : basic || transfer ? '单题直引' : '仅条目';
      task.note = 'R836 · '+reasons[id];
      clause[3].push(id);
      if (!clause[4] && basic && transfer) clause[4] = id;
    }
  }
  for (const [id,reason] of Object.entries(_pending)) {
    d.tasks[id].note = 'R836 暂缓 · '+reason;
  }
  for (const extra of Object.values(d.more)) {
    const original = d.tasks[extra.origin];
    if (extra.status!=='R835 原创双题' || !original?.refs.length) continue;
    const match = original.refs.find(([code])=>entries[code]?.topics.includes(extra.origin));
    if (!match) continue;
    // R835 copied the source note before this review. Replace it even when
    // the original and authored exercises refer to different clauses.
    const [code, role] = match;
    extra.note = '课标登记 '+extra.ref+'。两题为 R835 新编。原任务的 R836 登记为 '+code+'（'+role+'）。';
  }
}
