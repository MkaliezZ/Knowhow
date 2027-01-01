// Generated lessons are data. No HTML, JavaScript, external media, selectors
// or executable expressions from a model or imported file are evaluated.
const sceneCoach=(()=>{
  const subjects=new Set('英语 数学 物理 化学 生物 科学 地理 历史 道德与法治 体育与健康 艺术 信息科技 劳动 综合实践活动'.split(' '));
  const palette={teal:'#097665',blue:'#296e99',gold:'#995f13',red:'#bd4b39',violet:'#7050a0'};
  const create=(type,name='',text='')=>{
    const el=document.createElement(type);
    el.className=name; el.textContent=text;
    if(type==='button')el.type='button';
    return el;
  };
  const requireValue=ok=>{if(!ok)throw Error('Invalid scene')};
  function fields(obj,names){
    const keys=names.split(' ');
    requireValue(obj && Object.getPrototypeOf(obj)===Object.prototype &&
      Object.keys(obj).length===keys.length && keys.every(k=>Object.hasOwn(obj,k)));
  }
  function text(v,max=200){
    requireValue(typeof v==='string' && v.trim() && v.length<=max && !/[<>\x00-\x1f]|https?:\/\//i.test(v));
  }
  function valid(scene,model) {
    fields(scene,'title predict explain model settings');
    requireValue(scene.model===model);
    text(scene.title,50);text(scene.predict);text(scene.explain);
    const s=scene.settings;
    if(model==='investigation'){
      fields(s,'title conditions');text(s.title,70);
      requireValue(Array.isArray(s.conditions)&&s.conditions.length>=2&&s.conditions.length<=4);
      const names=new Set();
      for(const item of s.conditions){
        fields(item,'name values');text(item.name,20);
        requireValue(Array.isArray(item.values)&&item.values.length>=1&&item.values.length<=8&&item.values.every(Number.isFinite));
        names.add(item.name.trim());
      }
      requireValue(names.size===s.conditions.length);
    }else if(model==='circuit'){
      fields(s,'voltage resistance closed');
      requireValue(Number.isInteger(s.voltage)&&s.voltage>=0&&s.voltage<=12 &&
        Number.isInteger(s.resistance)&&s.resistance>=1&&s.resistance<=24&&typeof s.closed==='boolean');
    }else if(model==='cell'){
      fields(s,'kind focus');
      requireValue(['plant','animal'].includes(s.kind) &&
        (['membrane','nucleus','cytoplasm','mitochondrion'].includes(s.focus)||
          (s.kind==='plant'&&['wall','chloroplast','vacuole'].includes(s.focus))));
    }else if(model==='plot'){
      fields(s,'relation x k y xStart kStart xMax kMax');
      requireValue(['product','quotient','square'].includes(s.relation));
      for(const name of [s.x,s.k,s.y])text(name,18);
      requireValue([s.xStart,s.kStart,s.xMax,s.kMax].every(Number.isInteger) &&
        s.xMax>=2 && s.xMax<=24 && s.kMax>=2 && s.kMax<=24 &&
        s.xStart>=(s.relation==='quotient'?1:0) && s.xStart<=s.xMax &&
        s.kStart>=1 && s.kStart<=s.kMax);
    }else{
      requireValue(model==='diagram');
      fields(s,'states');
      requireValue(Array.isArray(s.states) && s.states.length>=2 && s.states.length<=5);
      const names=new Set(), drawings=new Set();
      for(const state of s.states){
        fields(state,'name detail parts'); text(state.name,16);text(state.detail);
        requireValue(Array.isArray(state.parts) && state.parts.length>=2 && state.parts.length<=10);
        names.add(state.name);
        const marks=[];
        for(const part of state.parts){
          fields(part,'shape x y w h tone label detail');
          const {shape,x,y,w,h,tone,label,detail}=part;
          text(label,20);text(detail);
          requireValue(typeof tone==='string' && Object.hasOwn(palette,tone) && ['disc','box','arrow'].includes(shape));
          requireValue([x,y,w,h].every(Number.isInteger) && x>=0&&x<=360 && y>=0&&y<=224);
          requireValue(shape==='arrow'?
            (Math.hypot(w,h)>=12 && x+w>=0&&x+w<=360&&y+h>=0&&y+h<=224):
            (w>=6&&h>=6&&x-w/2>=0&&x+w/2<=360&&y-h/2>=0&&y+h/2<=224));
          marks.push([shape,x,y,w,h,tone]);
        }
        drawings.add(JSON.stringify(marks));
      }
      requireValue(names.size===s.states.length && drawings.size>1);
    }
    return scene;
  }
  function diagram(root,result,settings) {
    const modes=create('div','topic-input'),picture=create('div','coach-figure');
    const parts=create('div','topic-input'),note=create('p','coach-note');
    const states=settings.states;
    let state=0,focus=0;
    function select(i) {
      focus=i;
      for(const [j,b] of [...parts.children].entries())b.setAttribute('aria-pressed',String(i===j));
      const {parts:items}=states[state];
      const selected=items[i];
      result.textContent=selected.label+' · '+selected.detail;
      // All geometry is bounded numeric data. Labels are added as text nodes.
      const shapes=items.map(({shape,x,y,w,h,tone},j)=>{
        const ink=palette[tone],active=i===j;
        const style=' stroke="'+ink+'" fill="'+ink+'" fill-opacity="'+(active?.42:.15)+'" stroke-width="'+(active?3:1.6)+'"';
        let mark;
        if(shape==='arrow') {
          const angle=Math.atan2(h,w)*180/Math.PI;
          mark='<path d="M'+x+' '+y+'l'+w+' '+h+'" stroke="'+ink+'" stroke-width="'+(active?5:3)+'"/>'+
            '<path transform="translate('+(x+w)+' '+(y+h)+') rotate('+angle+')" d="M0 0L-11 -5V5Z" fill="'+ink+'"/>';
        }else if(shape==='box'){
          mark='<rect x="'+(x-w/2)+'" y="'+(y-h/2)+'" width="'+w+'" height="'+h+'" rx="6"'+style+'/>';
        }else mark='<ellipse cx="'+x+'" cy="'+y+'" rx="'+w/2+'" ry="'+h/2+'"'+style+'/>';
        return '<g data-item="'+j+'">'+mark+'</g>';
      });
      const labels=items.map(({shape,x,y,w,h,tone},j)=>{
        const cx=Math.max(12,Math.min(348,shape==='arrow'?x+w/2:x));
        const cy=Math.max(12,Math.min(212,shape==='arrow'?y+h/2:y));
        return '<g data-item="'+j+'" transform="translate('+cx+' '+cy+')"><circle r="11" fill="'+palette[tone]+'" stroke="white" stroke-width="2"/><text text-anchor="middle" y="4.5" font-size="13" fill="white">'+(j+1)+'</text></g>';
      });
      picture.innerHTML='<svg viewBox="0 0 360 224" aria-hidden="true">'+shapes.join('')+labels.join('')+'</svg>';
    }
    picture.onclick=e=>{const t=e.target.closest('[data-item]'); if(t)select(+t.dataset.item)};
    function show(i){
      state=i;
      const item=states[i];
      [...modes.children].forEach((b,n)=>b.setAttribute('aria-pressed',String(n===i)));
      note.textContent=item.detail;
      parts.replaceChildren(...item.parts.map((p,j)=>{
        const b=create('button','',(j+1)+' · '+p.label); b.onclick=()=>select(j);return b;
      }));
      select(Math.min(focus,item.parts.length-1));
    }
    states.forEach(({name},i)=>{const b=create('button','',name);b.onclick=()=>show(i);modes.append(b)});
    root.append(modes,picture,note,parts);
    show(0);
  }
  // Only predefined relationships run here. The model supplies quantities,
  // units and initial bounds, never instructions for the browser to execute.
  function plot(root,result,s){
    const figure=create('div','coach-figure coach-plot'),inputs=create('div','coach-values');
    const bookmark=create('button','','记下这一点'),clear=create('button','','清除对照');
    const buttons=create('div','coach-actions'),label=create('p','coach-reading');
    const options={product:(x,k)=>x*k,quotient:(x,k)=>k/x,square:(x,k)=>k*x*x};
    const calc=options[s.relation];
    const start=s.relation==='quotient'?1:0;
    const top=calc(start||s.xMax,s.kMax);
    const X=x=>50+272*(x-start)/(s.xMax-start),Y=y=>185-158*y/top;
    const fmt=x=>String(Number(x.toPrecision(4)));
    let last=null;
    const range=(name,value,min,max)=>{
      const line=create('label'),read=create('span'),slider=create('input');
      slider.type='range';slider.min=min;slider.max=max;slider.step=1;slider.value=value;
      slider.setAttribute('aria-label',name);
      slider.oninput=draw;
      line.append(read,slider);inputs.append(line);
      return ()=>{read.textContent=name+'  '+slider.value;return Number(slider.value)};
    };
    const xValue=range(s.x,s.xStart,start,s.xMax),kValue=range(s.k,s.kStart,1,s.kMax);
    const formula={product:'k × x',quotient:'k ÷ x',square:'k × x²'}[s.relation];
    function draw(){
      const x=xValue(),k=kValue(),y=calc(x,k);
      const marks=(label,x,y,anchor='middle')=>'<text x="'+x+'" y="'+y+'" font-size="12" fill="#28504a" text-anchor="'+anchor+'">'+label+'</text>';
      let grid='';
      for(let i=0;i<=4;i++){
        const v=top*i/4;
        grid+='<path d="M50 '+Y(v)+'h272" stroke="#c9e0da"/>'+marks(fmt(v),44,Y(v)+4,'end');
      }
      for(let i=start;i<=s.xMax;i++){
        if(i!==start&&i!==s.xMax&&s.xMax>10&&i%3!==0)continue;
        if(i!==start&&i!==s.xMax&&s.xMax>15&&i===s.xMax-1)continue;
        grid+=marks(i,X(i),202);
      }
      function curve(k,color,dashed){
        const points=Array.from({length:121},(_,i)=>{
          const a=start+(s.xMax-start)*i/120;
          return X(a)+','+Y(calc(a,k));
        });
        return '<polyline points="'+points.join(' ')+'" stroke="'+color+'" stroke-width="3" fill="none" '+(dashed?'stroke-dasharray="4 4"':'')+'/>';
      }
      const dot=(x,y,color)=>'<circle cx="'+X(x)+'" cy="'+Y(y)+'" r="7" fill="'+color+'" stroke="white" stroke-width="2"/>';
      figure.innerHTML='<svg viewBox="0 0 360 224" aria-hidden="true">'+grid+
        '<path d="M50 17V185H333" fill="none" stroke="#568c86" stroke-width="2"/>'+
        (last?curve(last.k,'#be6c25',true)+dot(last.x,last.y,'#be6c25'):'')+
        curve(k,'#127968',false)+'<path d="M50 '+Y(y)+'H'+X(x)+'V185" fill="none" stroke="#126756" stroke-dasharray="4 3"/>'+
        dot(x,y,'#097665')+marks('x',337,190)+marks('y',50,13)+'</svg>';
      label.textContent='x · '+s.x+'　 k · '+s.k+'　 y · '+s.y;
      result.textContent='y = '+formula+'　'+s.y+' ≈ '+fmt(y)+(last?'。橙色记录　x = '+last.x+'，k = '+last.k+'，y ≈ '+fmt(last.y)+'。':'');
      clear.hidden=!last;
    }
    const move=e=>{
      const r=figure.querySelector('svg').getBoundingClientRect();
      inputs.querySelector('input').value=Math.round(start+((e.clientX-r.left)*360/r.width-50)*(s.xMax-start)/272);
      draw();
    };
    figure.onpointerdown=e=>{figure.setPointerCapture(e.pointerId);move(e)};
    figure.onpointermove=e=>{if(figure.hasPointerCapture(e.pointerId))move(e)};
    bookmark.onclick=()=>{const x=xValue(),k=kValue();last={x,k,y:calc(x,k)};draw()};
    clear.onclick=()=>{last=null;draw()};
    buttons.append(bookmark,clear);
    root.append(label,figure,inputs,buttons);
    draw();
  }
  function mount(c,e,rule,summary,key) {
    const [id,grade]=e;
    if(!subjects.has(c.subject)||!(grade>=1&&grade<=9))return;
    const card=c.title;
    const model=card==='电阻与欧姆定律'?'circuit':card==='细胞结构与功能'?'cell':'explore';
    // Keep the card model available for files saved before a task acquired
    // its own activity. Both options are registered by this lesson.
    const specific=localInvestigations.connect(summary,key,id);
    const shared=localInvestigations.connect(summary?.querySelector(':scope > .shared-workshop'),key,id,false);
    const previous=localInvestigations.connect(summary,key,id,true,true);
    const choices=[specific,shared,previous].filter(Boolean);
    // Pre-upgrade files name the old widget. Resolve a name collision by
    // validating the full set of controls against registered renderers.
    let lab=choices[0],picker;
    const lesson={subject:c.subject,grade,card,topic:e[3],rule:rule||c.rule,model};
    const connected=!!document.querySelector('meta[name="knowhow-coach"][content="1"]');
    const section=create('details','scene-coach');
    const heading=create('summary','','定制互动 · '+(connected?'生成或导入':'导入离线活动'));
    if(lab)heading.textContent=connected?'定制互动 · 编排、生成或导入':'定制互动 · 编排或导入离线活动';
    const actions=create('div','coach-actions'), status=create('small'), stage=create('div');
    status.setAttribute('role','status');
    const warning=create('p','',connected?
      '点击生成后，仅将本科目、年级、知识卡、要点和讲解发给配置的接口，可能产生费用。不会发送答题记录。':
      '可从本机导入此要点的活动文件。需要生成新活动时，在解压目录运行 python3 coach.py，按提示配置接口，再打开终端显示的网址。');
    if(lab){
      warning.textContent='可离线编排两至四组条件，保存为 JSON 后在同一要点导入。'+(connected?
        '点击生成才会向配置的接口发送本课信息。生成对照时还会发送教具名称、选项、范围和默认值。可能产生费用，不发送作答记录。':
        '如需模型生成，在解压目录运行 python3 coach.py 并按提示配置接口。');
    }
    const importButton=create('button','','导入活动'), file=create('input'),save=create('button','','保存到本机');
    file.type='file';file.accept='.json,application/json';file.hidden=true;
    importButton.onclick=()=>file.click();
    save.hidden=true;
    function display(documentData,imported=false) {
      fields(documentData,'version topic grade scene');
      requireValue(documentData.version===1 && documentData.topic===id && documentData.grade===grade);
      const choice=documentData.scene.model;
      requireValue(choice==='investigation'?!!lab:model==='explore'?['diagram','plot'].includes(choice):choice===model);
      const scene=valid(documentData.scene,choice);
      const box=create('section','topic-lab'), out=create('p','topic-result');
      out.setAttribute('role','status');
      const header=create('div','topic-head'),reset=create('button','','重新探索');
      reset.onclick=()=>display(documentData,imported);
      header.append(create('strong','',scene.title),reset);
      box.append(header,create('p','',scene.predict));
      if(choice==='investigation'){
        const matches=(imported?choices:[lab]).filter(item=>item?.plan.title===scene.settings.title);
        const source=matches.find(item=>item.accepts(scene.settings));
        requireValue(!!source);
        source.display(box,out,scene.settings);
        lab=source;
        if(picker)picker.value=String(choices.indexOf(source));
      }
      else ({diagram,plot,cell:cellLab,circuit:circuitLab})[choice](box,out,scene.settings);
      const explanation=create('details','coach-explanation');
      explanation.append(create('summary','','核对推理'),create('p','',scene.explain));
      box.append(out,explanation);
      workshops.dispose(stage);stage.replaceChildren(box);
      status.textContent=(imported?'已导入':'已生成')+' · 请与讲解和原件核对，不计成绩。';
      save.hidden=false;
      save.onclick=()=>{
        const blob=new Blob([JSON.stringify(documentData)],{type:'application/json'});
        const a=create('a');a.href=URL.createObjectURL(blob);
        a.download='knowhow-'+id.replace(/[^a-z0-9_.-]/gi,'_')+'.json';
        a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000);
      };
    }
    file.onchange=async()=>{
      const item=file.files[0];
      if(!item)return;
      try{
        requireValue(item.size<=65536);
        display(JSON.parse(await item.text()),true);
      }catch{status.textContent='活动与当前要点、年级或支持的格式不符，请检查文件。'}
      file.value='';
    };
    if(choices.length>=2){
      const field=create('label','','编排教具');
      picker=create('select');
      picker.setAttribute('aria-label','编排教具');
      picker.style.cssText='display:block;width:100%;min-width:0;max-width:100%;margin:6px 0 10px;padding:7px;border-radius:7px';
      choices.forEach((item,i)=>{
        const option=create('option','',(item===previous?'原活动 · ':item===shared?'共用 · ':'专项 · ')+item.plan.title);
        option.value=String(i);picker.append(option);
      });
      picker.onchange=()=>{
        lab=choices[Number(picker.value)];
        workshops.dispose(stage);stage.replaceChildren();
        save.hidden=true;status.textContent='已选「'+lab.plan.title+'」。';
      };
      field.append(picker);
      section.append(heading,warning,field);
    }
    if(lab){
      const compose=create('button','coach-compose','离线编排对照');
      compose.onclick=()=>{
        workshops.dispose(stage);save.hidden=true;status.textContent='';
        lab.editor(stage,scene=>{
          display({version:1,topic:id,grade,scene});
          status.textContent='已编排 · 可在下方预览，点「保存到本机」导出。';
        },message=>{status.textContent=message});
      };
      actions.append(compose);
    }
    if(connected){
      const generate=create('button','study-primary','生成互动');
      const compare=create('button','coach-generate-plan','用 API 生成对照');
      const request=async comparison=>{
        const payload=comparison?{...lesson,model:'investigation',controls:lab.plan}:lesson;
        const buttons=[...actions.querySelectorAll('button')];
        if(picker)buttons.push(picker);
        buttons.forEach(b=>b.disabled=true);
        status.textContent='正在生成当前要点的活动…';
        const controller=new AbortController();
        section.cancelGeneration=()=>controller.abort();
        const timer=setTimeout(()=>controller.abort(),95000);
        try{
          const res=await fetch('/scene',{method:'POST',headers:{'Content-Type':'application/json','X-Knowhow':'scene'},
            body:JSON.stringify(payload),signal:controller.signal,redirect:'error'});
          if(!res.ok)throw Error();
          const doc=await res.json();
          requireValue(comparison===(doc.model==='investigation'));
          if(section.isConnected)display({version:1,topic:id,grade,scene:doc});
        }catch{status.textContent='接口不可用或活动没有通过格式校验。原有教具和练习可继续使用。'}
        finally{buttons.forEach(b=>b.disabled=false);clearTimeout(timer);section.cancelGeneration=null}
      };
      generate.onclick=()=>request(false);
      compare.onclick=()=>request(true);
      actions.append(generate);
      if(lab)actions.append(compare);
    }
    actions.append(importButton,file,save);
    if(!picker)section.append(heading,warning);
    section.append(actions,status,stage);
    return section;
  }
  return {mount,valid};
})();
