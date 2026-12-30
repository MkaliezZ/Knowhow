// A practice variant owns its questions, evidence, route, and progress. It can
// open the main task's simulator only after an explicit same-goal check. Card
// membership by itself is insufficient, and a dedicated activity wins.
function practiceLinks865(courses,model,grades,workshops){
  const links=new Map();
  for(const course of courses){
    const tasks={...course.tasks,...course.more};
    for(const [id,item] of Object.entries(tasks)){
      const split=id.indexOf('@');
      if(split<=0||workshops.has(id)||workshops.paired(id)||workshops.media(grades.lessons[id]))continue;
      const parent=id.slice(0,split),peer=tasks[parent];
      if(!peer||!workshops.has(parent)||!workshops.focused(parent))continue;
      const grade=model.examples.get(id)?.[1];
      if(!Number.isInteger(grade)||grade<1||grade>9||grade!==model.examples.get(parent)?.[1])continue;
      if(!item.goal||item.goal!==peer.goal||item.title.replace(/ · 加练 \d+$/,'')!==peer.title)continue;
      links.set(id,parent);
    }
  }
  return links;
}
