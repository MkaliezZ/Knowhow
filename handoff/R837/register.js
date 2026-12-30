// R837 revisits only tasks that R836 left without a direct reference.
function registerR837(review) {
  const d = window.studyData.find(row=>row.name==='science');
  for (const [id,{ref,question,reason}] of Object.entries(review)) {
    const task = d.tasks[id];
    if (task.refs.length) throw Error('Already registered: '+id);
    task.note = (ref?'R837 · ':'R837 暂缓 · ')+reason;
    if (!ref) continue;
    if (task.pair[1].id!==question) throw Error('Unexpected transfer question: '+id);
    task.refs.push([ref,'迁移题']);
    task.status = '单题直引';
    d.standards[ref][3].push(id);
  }
  for (const extra of Object.values(d.more)) {
    const ref = review[extra.origin]?.ref;
    if (ref && extra.status==='R835 原创双题') {
      extra.note = '课标登记 '+extra.ref+'。两题为 R835 新编。原任务的 R837 登记为 '+ref+'（迁移题）。';
    }
  }
}
