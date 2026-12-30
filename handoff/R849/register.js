// Called after the legacy registrations have resolved the reviewed question scopes.
function registerR849(core, supplement, grades) {
  window.extendedCourses=studyR849.courses;
  for (const [card, row] of studyR849.adaptation) {
    const c=core.cards.find(c=>c.subject==='学前发展与幼小衔接' && c.title===card);
    if (!c) throw Error('Unknown adaptation card '+card);
    if (!c.examples.some(e=>e[0]===row[0])) c.examples.push(row);
  }
  for (const course of window.humanities) {
    const added=studyR849.lessons[course.name] || [];
    added.forEach(({title,rule,grade,ref,why,page,pair,sources,card},i)=>{
      const id=course.name+'.r849.'+String(i+1).padStart(3,'0');
      const clause=course.standards[ref];
      if (!clause || course.tasks[id] || course.more[id]) throw Error('R849 registration '+id);
      course.more[id]={
        grade, title, card, goal:why, readings:sources, band:grade<=6?'小学':'初中',
        ref, refs:[[ref,'新编两题']], scope:'按课标新编', status:'R849 原创双题',
        book:['讲解资料及对应课标','课标印刷第'+page+'页',clause[1].split('#')[0]+'#page='+(page+3)],
        note:'两题为独立练习，不计入教材原题登记。',
        pair:pair.map(({answer,...q},j)=>({...q,id:id+(j?'.transfer':'.basic'),
          answer:'ABC'[answer]+' · '+q.options[answer]}))
      };
      clause[3].push(id);
      course.details.push({topic:id,title,rule,ref,page});
    });
  }
  grades.links.push(...studyR849.links);
}

// The old independent quizzes keep their original prompt after the new pair.
function remapR849(saved) {
  const move=ptr=>{
    if (ptr?.step===0 && studyR849.moved.includes(ptr.example)) ptr.step=2;
  };
  for (const list of Object.values(saved.retry||{})) list.forEach(move);
  Object.values(saved.last||{}).forEach(move);
}
