// Reuse the Grade 5–6 deduction entry for a guided task, never for its question IDs.
function registerR839(supplement, {sources,review}) {
  const d = window.studyData.find(row=>row.name==='science');
  for (const [id,{ref,questions,reason,checks}] of Object.entries(review)) {
    const task = d.tasks[id];
    if (task.refs.length || questions.length) throw Error('Unexpected citation: '+id);
    task.note = (ref?'R839 · ':'R839 暂缓 · ')+reason;
    const record = supplement.review[id];
    record.checks.push(...checks.map(([key,n,label,why])=>
      [label,sources[key].url+'#page='+n,sources[key].sha256,why]));
    if (!ref) continue;
    if (id!=='science.gear-drive-speed-count-mesh' || ref!=='r838/stm-science/1' || task.grade!==6)
      throw Error('Unexpected guided objective: '+id);
    task.refs.push([ref,'仅任务']);
    task.status = '仅条目';
    d.standards[ref][3].push(id);
    record.useTaskEvidence = true;
    for (const extra of Object.values(d.more)) {
      if (extra.origin===id && extra.status==='R835 原创双题')
        extra.note = '课标登记 '+extra.ref+'。两题为 R835 新编。原任务的 R839 登记为 '+ref+'（仅任务目标）。';
    }
  }
  return supplement;
}
