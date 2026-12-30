// Reuse the existing original-question checks, then attach new exercises under
// independent IDs. A supplementary exercise cannot replace a registered example.
function registerR845(supplement, science, humanities) {
  const originals = Object.fromEntries(Object.entries(humanities).map(([name,{cards,lessons}])=>
    [name,{cards,lessons,practice:[]}]));
  registerR844(supplement,science,originals);
  const d = window.studyData.find(row=>row.name==='science');
  const reviewed = new Set(Object.values(science.review).map(x=>x.topic));
  for (const key of reviewed) d.tasks[key].note = d.tasks[key].note.replace(/^R844 · /,'R845 · ');
  for (const t of Object.values(d.more)) if (reviewed.has(t.origin) && t.status==='R835 原创双题')
    t.note = t.note.replace('的 R844 登记','的 R845 登记');

  for (const course of window.humanities) {
    const {practice} = humanities[course.name];
    practice.forEach(({grade,title,rule,why,ref,page,card,pair},index)=>{
      const id = course.name+'.r845.'+String(index+1).padStart(3,'0');
      const entry = course.standards[ref];
      if (course.tasks[id] || course.more[id]) throw Error('Duplicate lesson '+id);
      course.more[id] = {
        grade,title,goal:why,card,band:grade<=6?'小学':'初中',ref,refs:[[ref,'新编两题']],
        status:'R845 原创双题',scope:'按课标新编',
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
