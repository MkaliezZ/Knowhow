// Reuse the existing original-question checks, then attach new exercises under
// independent IDs. A supplementary exercise cannot replace a registered example.
function registerR848(supplement, science, humanities) {
  const originals = Object.fromEntries(Object.entries(humanities).map(([name,{cards,lessons}])=>
    [name,{cards,lessons,practice:[]}]));
  registerR844(supplement,science,originals);
  const d = window.studyData.find(row=>row.name==='science');
  const reviewed = new Set(Object.values(science.review).map(x=>x.topic));
  for (const key of reviewed) d.tasks[key].note = d.tasks[key].note.replace(/^R844 · /,'R848 · ');
  for (const t of Object.values(d.more)) if (reviewed.has(t.origin) && t.status==='R835 原创双题')
    t.note = t.note.replace('的 R844 登记','的 R848 登记');

  for (const {topic,activity} of Object.values(science.review)) {
    if (!activity) continue;
    const {items,offset,url}=science.directory;
    const [page,range,name]=items[activity];
    (d.tasks[topic].activities??={})[activity]=[
      '实验目录对照 · '+range+' 年级 · '+name+'（第'+activity+'项，非课标直引）',url+'#page='+(page+offset)
    ];
  }
  for (const course of window.humanities) {
    const {practice,review} = humanities[course.name];
    // Rebuild both directions from the decision for each question. Keep the
    // original IDs, book, grade, pair, related lesson and default examples.
    for (const [id,{basic,transfer,reason}] of Object.entries(review)) {
      const task=course.tasks[id];
      if (!task.caution) throw Error('Unflagged original '+id);
      for (const [code] of task.refs) {
        const entry=course.standards[code];
        if (entry[4]===id) throw Error('Cannot remove a default example '+id);
        entry[3]=entry[3].filter(other=>other!==id);
      }
      const refs=basic && basic===transfer ? [[basic,'两题']] :
        [[basic,'基础题'],[transfer,'迁移题']].filter(([code])=>code);
      for (const [code] of refs) course.standards[code][3].push(id);
      task.refs=refs;
      task.ref=basic || transfer;
      task.status=refs.length===2?'分条直引':!refs.length?'仅作拓展':basic && transfer?'同条直引两题':'单题直引';
      task.note='R848 · '+reason;
      task.reviewed=basic && transfer?'两题已分别复核':basic?'迁移题暂未直引':transfer?'基础题暂未直引':'两题暂未直引';
      delete task.caution;
    }
    practice.forEach(({grade,title,rule,why,ref,page,card,pair,sources},index)=>{
      const id = course.name+'.r848.'+String(index+1).padStart(3,'0');
      const entry = course.standards[ref];
      if (course.tasks[id] || course.more[id]) throw Error('Duplicate lesson '+id);
      course.more[id] = {
        grade,title,goal:why,card,readings:sources,band:grade<=6?'小学':'初中',ref,refs:[[ref,'新编两题']],
        status:'R848 原创双题',scope:'按课标新编',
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
