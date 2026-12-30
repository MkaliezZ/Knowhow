// Use the existing reader evidence panel. Comparison pages are not citations.
function registerR838(supplement, {sources,clause,review}) {
  const d = window.studyData.find(row=>row.name==='science');
  const page = (key,n)=>sources[key].url+'#page='+n;
  for (const [id,{ref,questions,reason,book,checks}] of Object.entries(review)) {
    const task = d.tasks[id];
    if (task.refs.length || questions.length) throw Error('Unexpected citation: '+id);
    task.note = (ref?'R838 · ':'R838 暂缓 · ')+reason;
    if (ref) {
      if (ref!==clause.ref || d.standards[ref]) throw Error('Unexpected reference: '+ref);
      task.refs.push([ref,'仅任务']);
      task.status = '仅条目';
      d.standards[ref] = [clause.section,page(clause.source,clause.page),clause.outcome,[id],null];
    }
    if (book) {
      const [key,n,label,location] = book;
      task.book = [label,location,page(key,n)];
      task.scope = '同年级教材活动对照';
    }
    const record = supplement.review[id] ??= {};
    record.checks = [...(record.checks||[]), ...checks.map(([key,n,label,why])=>
      [label,page(key,n),sources[key].sha256,why])];
  }
  return supplement;
}
