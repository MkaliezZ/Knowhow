// The lesson sources and registration routine are identical for both readers.
function registerR835(groups, links) {
  const subjects = new Map(window.studyData.map(d=>[d.name,d]));
  for (const [group, rows] of Object.entries(groups)) {
    const [name, layer] = group.split('-');
    const d = subjects.get(name);
    rows.forEach(({title, rule, why, ref, origin, grade, pair}, i)=>{
      // File order is part of the saved practice IDs for this edition.
      const id = name + (layer ? '.r835-old.' : '.r835.') + String(i+1).padStart(3,'0');
      const original = d.tasks[origin];
      const [section, url, outcome, ids, selected] = d.standards[ref];
      const questions = pair.map(({answer, ...q}, step)=>({
        ...q, id:id+(step ? '.transfer' : '.basic'),
        answer:'ABC'[answer]+' · '+q.options[answer]
      }));
      const scope = original.scope.startsWith('同年级') ? '同年级原例资料供对照' : '跨年级或学段资料供对照';
      d.more[id] = {
        card:original.card, origin, grade, band:original.band, title, goal:why,
        status:'R835 原创双题', scope, pair:questions, ref,
        book:['同卡原例资料 · '+original.book[0], original.book[1] || '查看原例资料', original.book[2]],
        refs:[[ref,'新编两题']], note:'课标登记 '+ref+
          '。两题为本版新编，原库直引范围仍按原题号核对。'+
          (ids.includes(origin) ? '' : '本条未直接登记该原任务。')+(original.note || '')
      };
      d.details.push({title,rule,topic:id});
      // Keep the original selection flag for the historical registration filter.
      const options = selected ? [...ids,id] : [id,...ids];
      d.standards[ref] = [section,url,outcome,options,selected];
    });
  }
  for (const [from,to,why] of links) {
    const a = subjects.get(from.split('.')[0]);
    const b = subjects.get(to.split('.')[0]);
    a.links.push([(a.tasks[from] || a.more[from]).card, (b.tasks[to] || b.more[to]).card, why, from, to, 0]);
  }
}
