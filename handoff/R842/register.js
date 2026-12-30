// Apply evidence to the original question pair. A second citation to the same
// question is not evidence for the other question.
function registerR842(supplement, {sources,clauses,review}) {
  const d = window.studyData.find(row=>row.name==='science');
  const notes = new Map();
  for (const [ref,{section,outcome,source,printed}] of Object.entries(clauses)) {
    if (d.standards[ref]) throw Error('Duplicate science code '+ref);
    const book = sources[source];
    d.standards[ref] = [section,book.url+'#page='+(printed+book.offset),outcome,[],null];
  }
  for (const [qid,{topic,ref,source,page,reason}] of Object.entries(review)) {
    const task = d.tasks[topic];
    const role = ['基础题','迁移题'][task.pair.findIndex(q=>q.id===qid)];
    if (!role || !task.refs.length || task.refs.some(([,r])=>r==='两题'||r===role))
      throw Error('Unexpected science question '+qid);
    if (!notes.has(topic)) notes.set(topic,[]);
    const label = role+(ref?'':'暂缓')+'（'+sources[source].year+' 版第'+page+'页）';
    notes.get(topic).push(label+reason);
    if (!ref) continue;
    const row = task.refs.find(([code])=>code===ref);
    if (row) row[1] = row[1]==='仅任务' ? role : '两题';
    else task.refs.push([ref,role]);
    const clause = d.standards[ref];
    if (!clause[3].includes(topic)) clause[3].push(topic);
    if (!clause[4] && row?.[1]==='两题') clause[4] = topic;
  }
  for (const [id,lines] of notes) {
    const task = d.tasks[id];
    const roles = new Set(task.refs.map(([,role])=>role));
    roles.delete('仅任务');
    task.status = roles.has('两题') ? '同条直引两题' : ['仅条目','单题直引','分条直引'][roles.size];
    task.note = 'R842 · '+lines.join(' ');
  }
  for (const extra of Object.values(d.more)) {
    if (extra.status!=='R835 原创双题' || !notes.has(extra.origin)) continue;
    const scopes = d.tasks[extra.origin].refs.map(([code,r])=>code+'（'+r+'）');
    extra.note = '课标登记 '+extra.ref+'。两题为 R835 新编。原任务的 R842 登记为 '+scopes.join('、')+'。';
  }
  return supplement;
}
