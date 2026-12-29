// A related exercise or an older edition must never grant the original pair a reference.
function withRecheck(audit, revision) {
  const review = {...audit.review};
  const sources = {...audit._sources};
  const checks = {...audit._checks};
  for (const [id, {slug, reason, judgements, activity}] of Object.entries(revision.review)) {
    const key = 'r830-' + slug;
    sources[key] = {label:'查看练习、答案与原页', url:'review-r830.html#' + slug, sha256:''};
    checks[key] = [key, null, null, '另编练习 · ' + activity.level];
    review[id] = {...review[id], reason, judgements, checks:[key, ...review[id].checks]};
  }
  return {...audit, review, _sources:sources, _checks:checks};
}
