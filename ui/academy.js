// A lesson is assembled from the registered card and the selected example.
// Widgets only illustrate the rule. They cannot change answers or evidence.
const studyLabs = (() => {
  const factories = new Map([['物理/透镜成像',lensDemo],['科学/透镜成像',lensDemo]]);
  return {
    register(keys,create) {
      for(const k of keys) {
        if(factories.has(k)) throw new Error('Duplicate widget for '+k);
        factories.set(k,create);
      }
    },
    has:key=>factories.has(key),
    create:key=>factories.get(key)(),
    keys:()=>[...factories.keys()]
  };
})();

const academy = (() => {
  const data=window.studyData;
  const subjects=data.map(d=>d.subject);
  const years=new Map();
  const grade=(id,t)=>years.get(id)??t.grade;
  const artwork={
    英语:'<g transform="rotate(-9 50 50)" stroke-linejoin="round"><path fill="#ffbb8c" stroke="#c76741" stroke-width="3" d="M35 41h52v35h-8v12L62 76H35Z"/><path fill="#fff9df" stroke="#ad492e" stroke-width="3" d="M11 14h59v42H38L22 67V56H11Z"/><path stroke="#ad492e" stroke-width="5" fill="none" d="M30 46l10-22 10 22m-16-7h12"/><path stroke="#ad492e" stroke-width="4" d="M51 65h7m4 0h7m4 0h7"/></g>',
    数学:'<g transform="rotate(-14 50 50)" stroke="#24647c" stroke-linejoin="round" stroke-width="3"><path fill="#57c5c7" fill-rule="evenodd" d="M16 10v70h70Zm13 30v27h27Z"/><path fill="#ffda87" d="M78 21L33 67l-6 15 16-5 45-46Z"/><path fill="#ff9370" d="M72 27l10 10 8-8-10-10Z"/><path fill="none" d="m35 66 8 10M17 27h7m-7 12h6m-6 12h7m-7 12h6"/></g>',
    科学:'<g stroke="#a86d21" stroke-width="3" stroke-linecap="round"><path stroke="#745136" fill="#ffcc57" d="M39 68c0-12-15-13-15-30a26 26 0 0 1 52 0c0 17-15 18-15 30Z"/><path fill="#fff4bf" d="M33 36q2-12 14-15" stroke="#fff9e7" stroke-width="6"/><path fill="#4f9c9a" stroke="#745136" d="M38 69h24v13l-7 6H45l-7-6Z"/><path d="M46 67l-6-24 10 7 10-7-6 24M38 76h24M18 16l-6-6m4 30H6m76-24 6-6m-4 30h10m-14 20 8 6M19 60l-7 6" fill="none"/></g>'
  };
  function badge(subject) {
    return artwork[subject] ? '<svg class="art" viewBox="0 0 100 100" aria-hidden="true">'+artwork[subject]+'</svg>'
      :studyArt.badge(subject);
  }
  const sample=['英语/间接疑问和宾语从句','数学/二次函数的图像','物理/杠杆平衡',
    '化学/溶质质量分数','生物/显微镜的放大倍数与视野','科学/太阳的视运动与影子'];

  function attach(byKey,grades,supplement) {
    const materials=[];
    const owners=new Map();
    const standards=new Map();
    const updates=[];
    for(const d of data) {
      const {subject}=d;
      grades.links.push(...d.links);
      for(const [k,v] of Object.entries(d.standards)) standards.set(k,v);
      for(const c of d.cards) {
        const key=subject+'/'+c.title;
        byKey.set(key,{...c,subject,examples:[]});
      }
      const priority=new Map();
      for(const [k,c] of byKey) if(c.subject===subject) {
        for(const [id,year] of c.examples) {
          if(supplement.review[id]?.judgements) years.set(id,year);
        }
        priority.set(k,new Map(c.examples.map((e,i)=>[e[0],i])));
        byKey.set(k,{...c,examples:[]});
      }
      for(const group of [d.tasks,d.more]) for(const [id,t] of Object.entries(group)) {
        const old=grades.lessons[id];
        const review=supplement.review[id];
        const quiz=supplement.practice[id];
        if(old && review?.useTaskEvidence) {
          // Keep the checked questions and the earlier comparison alongside the new task citation.
          review.checks.unshift([old.standard[0],old.standard[1],'','']);
          delete supplement.pending[id];
          grades.lessons[id]={...t,usage:t.status,pair:old.pair,quiz:old.quiz};
        } else if(!review?.judgements||!old) {
          grades.lessons[id]={...old,...t,usage:t.status,quiz:old?.quiz||
            (quiz && {prompt:quiz[0],answer:quiz[1],feedback:quiz[2]})};
        }
        const row=[id,grade(id,t),t.band,t.title,null,null,t.goal];
        const k=t.card||subject+'/资料/'+id;
        if(!t.card) {
          materials.push({subject,title:t.title,rule:t.goal,examples:[row],material:k});
        } else {
          byKey.get(k).examples.push(row);
        }
        owners.set(id,k);
      }
      for(const [k,ranks] of priority) {
        const c=byKey.get(k);
        const rank=e=>e[0]===c.primary?-1:(ranks.get(e[0])??Infinity);
        c.examples.sort((a,b)=>rank(a)-rank(b)||a[1]-b[1]);
      }
      for(const item of d.details) {
        const c=byKey.get(owners.get(item.topic));
        (c.details??=[]).push(item);
      }
    }
    for(let i=0;data.some(d=>i<d.cards.length);i++) {
      for(const d of data) if(d.cards[i]) updates.push(d.subject+'/'+d.cards[i].title);
    }
    grades.updates=updates;
    return {materials,owners,standards};
  }
  return {data,subjects,sample,attach,badge,grade};
})();
