// A comparison reuses a bundled model. Only numbers select the conditions.
// The lesson determines the widget. A saved file cannot supply DOM selectors.
const localInvestigations=(()=>{
  const allow='.number-scene,.earth-scene,.math-scene,.physics-scene,.forces-scene,.ap-unit';
  const node=(tag,text='',cls='')=>{
    const n=document.createElement(tag);n.textContent=text;n.className=cls;
    if(tag==='button')n.type='button';
    return n;
  };
  const clean=(s,max=70)=>String(s||'').replace(/\s+/g,' ').trim().slice(0,max);
  const requireOk=ok=>{if(!ok)throw Error('Invalid comparison')};
  function getControls(host){
    if(host.matches('.source-scene')){
      const choices=[...host.querySelectorAll(':scope > div > .src-tabs > button')];
      const read=()=>choices.findIndex(b=>b.getAttribute('aria-pressed')==='true');
      return [{spec:{label:'定位线索',min:0,max:choices.length-1,step:1,start:read(),options:choices.map(b=>clean(b.textContent,36))},
        read,set(v){choices[v].click()}}];
    }
    const project=host.querySelector('.project-lab,.physics-plus,.cell-plus');
    const root=project||host.matches(allow)&&host||host.querySelector(allow);
    if(!root)return [];
    const rows=project?[...root.querySelectorAll('.project-row,.px-row,.cp-row')]:[...root.querySelectorAll('input[type=range]')];
    if(!rows.length||rows.length>8)return [];
    return rows.map(row=>{
      const input=project?row.querySelector('input[type=range]'):row;
      const label=clean(input?.getAttribute('aria-label')||row.querySelector('strong')?.textContent||input?.parentElement.querySelector('span')?.textContent);
      if(input){
        const min=+input.min,max=+input.max,step=Number(input.step||1),start=input.valueAsNumber;
        return {spec:{label,min,max,step,start},read:()=>input.valueAsNumber,
          set(v){input.value=String(v);input.dispatchEvent(new Event('input',{bubbles:true}))}};
      }
      const buttons=[...row.querySelectorAll('button[aria-pressed]')];
      const read=()=>buttons.findIndex(el=>el.getAttribute('aria-pressed')==='true');
      return {spec:{label,min:0,max:buttons.length-1,step:1,start:read(),options:buttons.map(el=>clean(el.textContent,36))},read,
        set(v){if(v!==read())buttons[v].click()}};
    });
  }
  const validValue=(s,v)=>typeof v==='number'&&Number.isFinite(v)&&v>=s.min&&v<=s.max&&
    Number.isFinite((v-s.min)/s.step)&&Math.abs((v-s.min)/s.step-Math.round((v-s.min)/s.step))<1e-6;
  const equal=(a,b)=>a.length===b.length&&a.every((v,i)=>Math.abs(v-b[i])<1e-7);
  function identify(host){
    const rows=getControls(host);
    if(!rows.length)return;
    const fields=rows.map(o=>o.spec);
    if(!fields.every(s=>s.label&&Math.abs(s.min)<=1000000&&Math.abs(s.max)<=1000000&&s.max>s.min&&s.step>0&&validValue(s,s.start)&&
       (!s.options||s.options.length<=16&&s.options.every(Boolean))))return;
    const title=clean(host.getAttribute('aria-label')||host.querySelector('h3,.topic-head strong,strong')?.textContent)
      .replaceAll('<','＜').replaceAll('>','＞');
    if(!title||JSON.stringify(fields).length>2600)return;
    return {title,fields};
  }
  function connect(summary,key,id,direct=workshops.has(id),previous=false){
    if(!summary||!key)return;
    const host=previous?workshops.previous(id):[...summary.children].find(n=>n.matches(direct?'.topic-lab':'.lab-widget,.topic-lab'));
    if(!host)return;
    const plan=identify(host);
    // Only keep the descriptor. Every replay gets a fresh registered renderer.
    if(previous)workshops.dispose(host);
    if(!plan)return;
    const fresh=()=>previous?workshops.previous(id):direct?workshops.create(id):workshops.card(key,id);
    const {fields,title}=plan;
    const describe=(values,i)=>fields[i].label+' '+(fields[i].options?.[values[i]]??values[i]);
    function prepare(values){
      requireOk(Array.isArray(values)&&fields.length===values.length&&fields.every((s,i)=>validValue(s,values[i])));
      const lab=fresh(),inputs=getControls(lab);
      requireOk(inputs.length===fields.length);
      // A dependent range may shrink after a preceding control moves.
      for(const [i,c] of inputs.entries())if(c.read()!==values[i])c.set(values[i]);
      requireOk(equal(values,getControls(lab).map(c=>c.read())));
      return lab;
    }
    function validate(settings){
      requireOk(settings.title===title&&settings.conditions.length>=2&&settings.conditions.length<=4);
      let last;
      return settings.conditions.map(({name,values})=>{
        workshops.dispose(prepare(values));
        if(last)requireOk(last.filter((n,i)=>Math.abs(n-values[i])>1e-7).length===1);
        last=values;
        return {name,values};
      });
    }
    function display(box,out,settings){
      const steps=validate(settings);
      const group=node('div','','investigation-tabs'),view=node('div','','investigation-view'),diff=node('p','','investigation-delta');
      group.setAttribute('role','group');group.setAttribute('aria-label','对照条件');
      const buttons=steps.map(({name},i)=>{
        const btn=node('button',name);
        btn.onclick=()=>show(i);
        group.append(btn);return btn;
      });
      const show=i=>{
        const {values}=steps[i];
        const current=prepare(values);
        buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
        if(view.firstElementChild)workshops.dispose(view);
        view.replaceChildren(current);
        const previous=steps[i-1]?.values;
        if(!previous)diff.textContent='起点 · '+values.map((v,j)=>describe(values,j)).join(' · ');
        else{
          const j=values.findIndex((n,k)=>Math.abs(n-previous[k])>1e-7);
          diff.textContent='相比上一组 · '+describe(previous,j)+' → '+(fields[j].options?.[values[j]]??values[j]);
        }
        const update=()=>{
          const now=getControls(view.firstElementChild).map(c=>c.read());
          out.textContent=equal(now,values)?'这是第 '+(i+1)+' 组设定。可继续操作图形或切换条件。':'你改变了条件。再点「'+steps[i].name+'」恢复本组。';
        };
        view.oninput=update;view.onclick=update;view.onpointerup=update;update();
      };
      box.append(group,diff,view);
      show(0);
    }
    function editor(stage,accept,notify){
      const form=node('section','','investigation-editor'),controls=node('div','','investigation-editor-fields');
      const history=node('div','','investigation-list'),bar=node('div','','coach-actions');
      const name=node('input'),question=node('input'),explain=node('textarea');
      const labelled=(input,label,placeholder,max=180)=>{
        const line=node('label',label);
        input.maxLength=max;input.placeholder=placeholder;line.append(input);controls.append(line);
      };
      labelled(question,'先猜一猜','哪一个条件会改变结果？');
      labelled(explain,'核对时的提示','列出需要比较的读数和理由');
      labelled(name,'本组名称','例如短镜',20);
      const stageView=node('div','','investigation-view');
      stageView.append(fresh());
      const steps=[];
      const record=node('button','记下第 1 组'),undo=node('button','撤销一组'),run=node('button','预览活动');
      const sync=()=>{
        undo.disabled=!steps.length;run.disabled=steps.length<2;
        record.disabled=steps.length>=4;
        record.textContent=record.disabled?'已记满 4 组':'记下第 '+(steps.length+1)+' 组';
        history.replaceChildren(...steps.map(({name,values})=>node('p',name+' · '+values.map((v,i)=>describe(values,i)).join(' · '))));
      };
      record.onclick=()=>{
        const values=getControls(stageView.firstElementChild).map(c=>c.read());
        const last=steps.at(-1)?.values;
        if(last&&last.filter((v,i)=>Math.abs(values[i]-v)>1e-7).length!==1){notify('对照每次只改一个条件。请和最近记录比较。');return}
        const label=clean(name.value,20)||'条件 '+(steps.length+1);
        if(steps.some(s=>s.name===label)){notify('请给这组换一个不同的名称。');return}
        try{prepare(values)}catch{notify('当前条件互相影响，无法复现。请调整后重试。');return}
        steps.push({name:label,values});name.value='';sync();notify('已记录。调节一个条件，再记录下一组。');
      };
      undo.onclick=()=>{steps.pop();sync();notify('已撤销最近一组。')};
      run.onclick=()=>{
        try{
          accept({model:'investigation',title:clean(title,50),predict:clean(question.value,180)||'每次只改一个条件，先预测读数或图形怎样变化。',
            explain:clean(explain.value,180)||'对照变化前后的图形与读数，再用本课讲解检查推理。',settings:{title,conditions:steps}});
        }catch{notify('请检查各组条件和文字，避免链接、尖括号或控制字符。')}
      };
      sync();bar.append(record,undo,run);
      form.append(node('strong','用本课教具编排对照'),node('p','在下图调节起始条件，记录两至四组。相邻两组只改一项。'),stageView,controls,bar,history);
      stage.replaceChildren(form);
    }
    function accepts(settings){
      try{validate(settings);return true}catch{return false}
    }
    return {plan,display,editor,accepts};
  }
  return {identify,connect};
})();
