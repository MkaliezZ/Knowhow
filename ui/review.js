// Apply the six source checks to the reader, keeping the original catalog and
// the R828 lessons intact. Only a verified edition can override the example year.
function mountReviewedConcepts(core, hosted, supplement, grades, audit) {
  const updated = {...supplement};
  for (const field of ['practice', 'evidence', 'review', 'notes', 'pending']) {
    updated[field] = {...supplement[field]};
  }
  updated.clauses = [...supplement.clauses];
  const sources = {...supplement.originals, ...audit._sources};
  const lessons = {...grades.lessons};
  const years = new Map();
  for (const [id, entry] of Object.entries(audit.review)) {
    const old = supplement.review[id];
    const evidence = [...supplement.evidence[id]];
    const checks = entry.checks.map(name => {
      const [key, printed, page, explanation] = audit._checks[name];
      const {label, url, sha256} = sources[key];
      return [printed ? label + ' · 第' + printed + '页' : label,
        page ? url + '#page=' + page : url, sha256, explanation];
    });
    updated.review[id] = {...old, checks:checks.concat(old.checks), judgements:entry.judgements};
    const [key, section, printed, pages] = old.comparison;
    const origin = sources[key].url + '#page=' + pages.split('–')[0];
    let standard = ['对照页（未登记） · ' + section + ' · 第' + printed + '页', origin, '', ''];
    if (entry.ref) {
      const [, code, index] = entry.ref.split('/');
      const clause = audit[code][index];
      years.set(id, clause.grade);
      evidence[0] = '仅四年级下册 · 同条列出原基础题和迁移题';
      evidence[1] = updated.clauses.push([entry.ref, clause.section, clause.outcome]) - 1;
      evidence[2] = '原库来源 · ' + evidence[2];
      updated.notes[id] = [entry.reason, clause.printed_pages, clause.pdf_pages, code];
      standard = [clause.section, sources[code].url + '#page=' + clause.pdf_pages, '', ''];
      delete updated.pending[id];
    } else {
      updated.pending[id] = {...supplement.pending[id], reason:entry.reason};
    }
    updated.evidence[id] = evidence;
    const book = old.book ? ['教材依据', old.book[0], old.book[1]] :
      ['小学预备级原创活动', '课程结构 · 第10页', sources[key].url + '#page=19'];
    const pair = entry.pair.map(q => ({...q, feedback:q.feedback.replace('.。', '。'),
      answer:'ABCD'[q.correct] + ' · ' + q.options[q.correct]}));
    const lesson = {pair, book, standard, usage:entry.ref ? '四下选练' : '课标暂缓',
      guidance:entry.reason, system:old.book ? old.book[3] : '按小学预备级安排启蒙练习。'};
    if (updated.practice[id]) {
      const [prompt, answer, feedback] = updated.practice[id];
      lesson.quiz = {prompt, answer, feedback};
      delete updated.practice[id];
    }
    lessons[id] = lesson;
  }
  function revise(card) {
    const entry = card.examples.map(e => audit.review[e[0]]).find(r => r?.rule);
    if (!entry && !card.examples.some(e => years.has(e[0]))) return card;
    const examples = card.examples.map(e => years.has(e[0]) ? [e[0], years.get(e[0]), ...e.slice(2)] : e);
    return {...card, examples, rule:entry?.rule || card.rule};
  }
  updated.cards = supplement.cards.map(revise);
  mountConcepts({...core, cards:core.cards.map(revise)}, hosted, updated, {...grades, lessons});
}
