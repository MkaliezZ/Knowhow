// Revisit only the unregistered questions, leaving the seat task aside.
function registerR844(supplement, science, humanities) {
  const d = window.studyData.find(row=>row.name==='science');
  const reviewed = new Set(Object.values(science.review).map(x=>x.topic));
  registerR842(supplement,science);
  for (const key of reviewed) d.tasks[key].note = d.tasks[key].note.replace(/^R842 · /,'R844 · ');
  for (const t of Object.values(d.more)) if (reviewed.has(t.origin) && t.status==='R835 原创双题')
    t.note = t.note.replace('的 R842 登记','的 R844 登记');

  for (const course of window.humanities) {
    const {cards,lessons,practice} = humanities[course.name];
    course.cards.push(...cards);
    const primary = new Set(course.details.map(x=>x.ref));
    for (const item of lessons) {
      const t = course.tasks[item.topic] || course.more[item.topic];
      if (item.card) {
        t.previousCard = t.card;
        t.card = item.card;
      }
      if (!t.card) throw Error('Unassigned lesson '+item.topic);
      course.details.push(item);
      const entry = course.standards[item.ref];
      if (!entry[3].includes(item.topic)) entry[3].push(item.topic);
      if (!primary.has(item.ref)) {
        entry[4] = item.topic;
        primary.add(item.ref);
      }
    }
    // Authored pairs are additional choices. Keep the registered examples as defaults.
    practice.forEach(({grade,title,rule,why,ref,page,card,pair},index)=>{
      const id = course.name+'.r844.'+String(index+1).padStart(3,'0');
      const entry = course.standards[ref];
      if (course.tasks[id] || course.more[id]) throw Error('Duplicate lesson '+id);
      course.more[id] = {
        grade,title,goal:why,card,band:grade<=6?'小学':'初中',ref,refs:[[ref,'新编两题']],
        status:'R844 原创双题',scope:'按课标新编',
        book:['本组为原创练习，未使用教材题号。','课标印刷第'+page+'页',entry[1].split('#')[0]+'#page='+(page+3)],
        note:'原题与新编题分开统计。',
        pair:pair.map(({answer,...q},j)=>({...q,id:id+(j?'.transfer':'.basic'),
          answer:'ABC'[answer]+' · '+q.options[answer]}))
      };
      entry[3].push(id);
      course.details.push({topic:id,title,rule,ref,page});
    });
  }
  return supplement;
}
