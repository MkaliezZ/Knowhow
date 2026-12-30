// Direct citations belong to question IDs. Authored exercises use a separate namespace.
function registerR841(supplement, {clauses, review}, practice) {
  const subjects = new Map(window.studyData.map(d=>[d.name,d]));
  const science = subjects.get('science');
  const source = science.standards['r838/stm-science/1'][1].split('#')[0];
  const notes = new Map();
  for (const [code,{section,printed,outcome}] of Object.entries(clauses)) {
    if (science.standards[code]) throw Error('Duplicate clause '+code);
    science.standards[code] = [section,source+'#page='+(printed+3),outcome,[],null];
  }
  for (const [qid,{topic,ref,reason,page}] of Object.entries(review)) {
    const task = science.tasks[topic];
    const index = task.pair.findIndex(q=>q.id===qid);
    const role = ['基础题','迁移题'][index];
    if (!role || !task.refs.length || task.refs.some(([,r])=>r==='两题'||r===role))
      throw Error('Unexpected question '+qid);
    if (!notes.has(topic)) notes.set(topic,[]);
    notes.get(topic).push(role+(ref?'':'暂缓')+'（印刷第'+page+'页）'+reason);
    if (!ref) continue;
    const existing = task.refs.find(([code])=>code===ref);
    if (existing) existing[1] = existing[1]==='仅任务' ? role : '两题';
    else task.refs.push([ref,role]);
    const clause = science.standards[ref];
    if (!clause[3].includes(topic)) clause[3].push(topic);
    if (existing?.[1]==='两题' && !clause[4]) clause[4] = topic;
  }
  for (const [id,lines] of notes) {
    const task = science.tasks[id];
    const roles = task.refs.map(([,role])=>role).filter(role=>role!=='仅任务');
    task.status = roles.includes('两题') ? '同条直引两题' : ['仅条目','单题直引','分条直引'][roles.length];
    task.note = 'R841 · '+lines.join(' ');
  }
  for (const extra of Object.values(science.more)) {
    if (extra.status!=='R835 原创双题' || !notes.has(extra.origin)) continue;
    const scopes = science.tasks[extra.origin].refs.map(([code,r])=>code+'（'+r+'）');
    extra.note = '课标登记 '+extra.ref+'。两题为 R835 新编。原任务的 R841 登记为 '+scopes.join('、')+'。';
  }
  for (const [name,rows] of Object.entries(practice.subjects)) {
    const d = subjects.get(name);
    rows.forEach(({origin,grade,title,rule,why,ref,pair},i)=>{
      const id = name+'.r841.'+String(i+1).padStart(3,'0');
      const original = d.tasks[origin];
      if (d.more[id] || !original.card) throw Error('Invalid exercise '+id);
      if (!d.standards[ref]) {
        const {section,outcome,url} = practice.clauses[ref];
        d.standards[ref] = [section,url,outcome,[],null];
      }
      const [, , ,ids,selected] = d.standards[ref];
      if (selected) ids.push(id);
      else ids.unshift(id);
      d.more[id] = {
        origin,grade,card:original.card,band:original.band,title,goal:why,
        status:'R841 原创双题',scope:'同卡原例资料供对照',
        book:['同卡原例资料 · '+original.book[0], original.book[1] || '查看原例资料',original.book[2]],
        ref,refs:[[ref,'新编两题']],note:'本组按课标另编，原题登记按原题号单独核对。',
        pair:pair.map(({answer,...q},j)=>({...q,id:id+(j?'.transfer':'.basic'),
          answer:'ABC'[answer]+' · '+q.options[answer]}))
      };
      d.details.push({title,rule,topic:id});
    });
  }
  return supplement;
}
