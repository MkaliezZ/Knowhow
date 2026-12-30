// Apply the same question-level merge as R842 to its remaining IDs only.
function registerR843(supplement, science, practice, humanities) {
  const subjects = new Map(window.studyData.map(d=>[d.name,d]));
  const d = subjects.get('science');
  const reviewed = new Set(Object.values(science.review).map(x=>x.topic));
  registerR842(supplement,science);
  for (const key of reviewed) d.tasks[key].note = d.tasks[key].note.replace(/^R842 · /,'R843 · ');
  for (const t of Object.values(d.more)) if (reviewed.has(t.origin) && t.status==='R835 原创双题')
    t.note = t.note.replace('的 R842 登记','的 R843 登记');

  for (const [name,rows] of Object.entries(practice)) {
    const subject = subjects.get(name);
    rows.forEach(({origin,grade,title,rule,why,ref,pair},index)=>{
      const id = name+'.r843.'+String(index+1).padStart(3,'0');
      const task = subject.tasks[origin];
      if (!task.card || task.grade!==grade || subject.more[id]) throw Error('Invalid lesson '+id);
      subject.more[id] = {
        origin,grade,title,goal:why,card:task.card,band:task.band,ref,refs:[[ref,'新编两题']],
        status:'R843 原创双题',scope:'同卡原例资料供对照',
        book:['同卡原例资料 · '+task.book[0],task.book[1] || '查看原例资料',task.book[2]],
        note:'本组按课标另编，原题登记按原题号单独核对。',
        pair:pair.map(({answer,...q},j)=>({...q,id:id+(j?'.transfer':'.basic'),
          answer:'ABC'[answer]+' · '+q.options[answer]}))
      };
      subject.standards[ref][3].push(id);
      subject.details.push({topic:id,title,rule});
    });
  }
  for (const course of window.humanities) {
    const {cards,lessons} = humanities[course.name];
    course.cards = cards;
    for (const item of lessons) {
      const t = course.tasks[item.topic] || course.more[item.topic];
      if (item.card) {
        t.previousCard = t.card;
        t.card = item.card;
      }
      if (!t.card) throw Error('Unassigned lesson '+item.topic);
      course.details.push(item);
    }
    // A detail can illustrate several clauses only if both IDs were registered on each.
    const chosen = new Set();
    for (const {topic} of course.details) {
      const t = course.tasks[topic] || course.more[topic];
      for (const [code,role] of t.refs) if (role==='两题' && !chosen.has(code)) {
        const entry = course.standards[code];
        if (!entry[3].includes(topic)) entry[3].push(topic);
        entry[4] = topic;
        chosen.add(code);
      }
    }
  }
  return supplement;
}
