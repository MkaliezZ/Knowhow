// Local observation tool. Only diagrams drawn by the reader can be captured.
// An imported activity supplies numbers to the model, never an image or markup.
const observationCompare=(()=>{
  let serial=0;
  const el=(tag,cls='',text='')=>{
    const node=document.createElement(tag);
    if(cls)node.className=cls;
    if(text)node.textContent=text;
    return node;
  };
  const button=(name,act,cls='')=>{
    const node=el('button',cls,name);
    node.type='button';node.onclick=act;
    return node;
  };
  function picture(svg){
    const copy=svg.cloneNode(true);
    // SVG ids are document-scoped. Keep gradients and masks tied to the right frame.
    const all=[copy,...copy.querySelectorAll('*')],prefix='obs'+(++serial)+'-';
    const ids=new Map(all.filter(x=>x.id).map(x=>[x.id,prefix+x.id]));
    for(const n of all){
      for(const attr of [...n.attributes])if(attr.name.startsWith('data-'))n.removeAttribute(attr.name);
      n.removeAttribute('tabindex');n.removeAttribute('role');
      if(!ids.size)continue;
      if(n.id)n.id=ids.get(n.id);
      for(const attr of [...n.attributes]){
        if(attr.name.endsWith('href')&&attr.value.startsWith('#')&&ids.has(attr.value.slice(1)))attr.value='#'+ids.get(attr.value.slice(1));
        else if(attr.value.includes('url('))attr.value=attr.value.replace(/url\(["']?#([^"')]+)["']?\)/g,(ref,key)=>ids.has(key)?'url(#'+ids.get(key)+')':ref);
      }
    }
    copy.setAttribute('focusable','false');copy.setAttribute('aria-hidden','true');
    return copy;
  }
  // Two older lessons use HTML grids or lists. Draw their actual state
  // with SVG primitives, keeping names as text, not executable markup.
  function snapshotList(list){
    const rows=[...list.querySelectorAll('.order-handle')].map(n=>n.textContent);
    const split=rows.map(text=>{
      const parts=[];let part='',width=0;
      for(const char of text){
        const w=char.codePointAt(0)>255?1:.62;
        if(width+w>20){parts.push(part);part='';width=0}
        width+=w;part+=char;
      }
      return [...parts,part];
    });
    const height=split.reduce((h,parts)=>h+parts.length*22+14,6);
    const svg=graphic(null,'svg',{viewBox:'0 0 360 '+height});
    let y=5;
    for(const [i,words] of split.entries()){
      const h=22*words.length+9;
      graphic(svg,'rect',{x:5,y,width:350,height:h,rx:4,fill:i%2?'#ecf4fa':'#e0f3ed'});
      graphic(svg,'text',{x:23,y:y+21,'font-size':15,'text-anchor':'middle',fill:'#206353'},i+1);
      words.forEach((part,j)=>graphic(svg,'text',{x:43,y:y+21+j*22,'font-size':15,fill:'#1a394d'},part));
      y+=h+5;
    }
    return svg;
  }
  function graphic(parent,name,attrs,text){
    const n=document.createElementNS('http://www.w3.org/2000/svg',name);
    for(const [k,v] of Object.entries(attrs))n.setAttribute(k,v);
    if(text!==undefined)n.textContent=String(text);
    parent?.append(n);
    return n;
  }
  function pictureGrid(grid){
    const svg=graphic(null,'svg',{viewBox:'0 0 360 200'});
    [...grid.querySelectorAll('.pixel-grid')].forEach((half,side)=>{
      const x=10+side*180;
      graphic(svg,'text',{x:x+76,y:23,fill:'#244c5c','font-size':15,'text-anchor':'middle'},side?'接收':'发送');
      [...half.children].forEach((square,i)=>{
        const on=side?square.dataset.on==='true':square.getAttribute('aria-pressed')==='true';
        graphic(svg,'rect',{x:x+i%4*40,y:32+40*Math.floor(i/4),width:38,height:38,rx:3,fill:on?'#196e67':'#e1ecec'});
      });
    });
    return svg;
  }
  function adapter(stage,box,rows){
    const list=box.querySelector('.lab-sequence'),pixels=box.querySelector('.pixel-stage');
    const moon=box.querySelector('.moon-sky');
    const query=selector=>[...box.querySelectorAll(selector)].filter(e=>!e.closest('.obs-pair'));
    const values=()=>Array.from(rows,row=>{
      const input=row.querySelector('input[type=range]');
      const options=[...row.querySelectorAll('button[aria-pressed]')];
      const value=input?input.valueAsNumber:options.findIndex(b=>b.getAttribute('aria-pressed')==='true');
      const text=input?(input.getAttribute('aria-valuetext')||input.value):(options[value]?.textContent||'');
      const label=row.querySelector('strong')?.textContent||row.getAttribute('aria-label')||input?.getAttribute('aria-label')||'条件';
      return {value,text,label};
    });
    function read(){
      if(rows.length)return values();
      if(list)return [...list.children].map((node,i)=>{
        const text=node.querySelector('.order-handle').textContent;
        return {value:text,text,node,label:'第 '+(i+1)+' 位'};
      });
      if(pixels){
        const data=[...pixels.querySelectorAll('button')].map(btn=>btn.getAttribute('aria-pressed')==='true'?'1':'0').join('');
        const mode=query('.topic-input button[aria-pressed=true]')[0];
        return [{value:data,text:data.match(/..../g).join(' '),label:'编码'},{value:mode.textContent,text:mode.textContent,label:'接收'}];
      }
      const inputs=query('input[type=range], select').map((field,i)=>({
        label:field.getAttribute('aria-label')||'条件 '+(i+1),value:field.value,
        text:field.selectedOptions?.[0]?.textContent||field.getAttribute('aria-valuetext')||field.value
      }));
      const picks=query('button[aria-pressed=true]').map(e=>e.getAttribute('aria-label')||e.textContent.trim()).join('、');
      inputs.push({value:picks,text:picks||'无',label:'选择'});
      return inputs;
    }
    function restore(saved){
      if(list){
        // Use the widget's own keyboard actions so numbering, focus and
        // feedback stay consistent with its drag-and-drop handler.
        saved.forEach(({node},i)=>{
          for(let n=[...list.children].indexOf(node);n>i;n--)node.querySelector('button').click();
        });
        return;
      }
      if(pixels){
        [...pixels.querySelectorAll('button')].forEach((b,i)=>{
          if((b.getAttribute('aria-pressed')==='true')!==(saved[0].value[i]==='1'))b.click();
        });
        query('.topic-input button').find(b=>b.textContent===saved[1].value)?.click();
        return;
      }
      for(const [i,row] of rows.entries()){
        const input=row.querySelector('input[type=range]'),v=saved[i].value;
        if(input){
          input.value=String(v);
          input.dispatchEvent(new Event('input',{bubbles:true}));
        }else{
          const choice=row.querySelectorAll('button[aria-pressed]')[v];
          if(choice?.getAttribute('aria-pressed')==='false')choice.click();
        }
      }
    }
    function image(){
      if(list)return snapshotList(list);
      if(pixels)return pictureGrid(pixels);
      const svg=moon?moon.querySelector('.moon-look:last-child svg'):stage.querySelector('svg');
      return svg?picture(svg):null;
    }
    return {read,restore,image,canRestore:!!(rows.length||list||pixels)};
  }
  function mount(box){
    if(box.querySelector('.obs-pair'))return;
    const stage=box.querySelector('.project-stage,.physics-plus,.cp-screen,.art-stage,.layers-section,.moon-sky,.terrain-scene,.atom-stage,.hist-view,.earth-scene,.src-figure,.ap-figure,.pixel-stage,.lab-sequence,.topic-figure');
    if(!stage)return;
    const rows=stage.className==='topic-figure'?box.querySelectorAll(':scope > .topic-input'):
      box.querySelectorAll('.project-tools .project-row,.px-row,.cp-row,.art-tools .topic-input,.earth-scene label,.ap-single .ap-rail,.src-single .src-rail');
    const panel=el('details','obs-pair');
    // Wait until the learner asks for the comparison. Thousands of lessons
    // can use this hook without starting any background observers or timers.
    panel.append(el('summary','','留图对照 · 拖动分界线看变化'));
    panel.ontoggle=()=>{
      if(!panel.open){panel.stopCapture?.();return}
      if(!panel.isConnected||!stage.isConnected)return;
      if(panel.resumeCapture)panel.resumeCapture();
      else connect(panel,stage,rows,box);
    };
    box.append(panel);
  }
  function connect(panel,stage,rows,box){
    const {read,restore,image,canRestore}=adapter(stage,box,rows);
    const legend=()=>box.querySelector('.project-legends')?.textContent||box.querySelector('.topic-result')?.textContent||'';
    const content=el('div','obs-body'),instructions=el('p','obs-tip','已留下刚才的图。回到上图改一项条件，用分界线切换同一位置的两幅图，也可并排查看。放大后可拖动图面或按方向键。');
    const viewport=el('div','obs-viewport'),now=el('div','obs-frame'),clip=el('div','obs-clip'),pin=el('div','obs-frame');
    viewport.tabIndex=0;
    viewport.setAttribute('aria-label','局部对照图，按加减号缩放，方向键平移，按 0 复原视野');
    viewport.setAttribute('role','group');
    const split=el('input','obs-range'),divider=el('div','obs-divider');
    split.type='range';split.min='0';split.max='100';split.value='50';
    split.setAttribute('aria-label','留图所占百分比');
    const heading=el('div','obs-caption'),left=el('strong','','甲 · 留图'),right=el('strong','','乙 · 当前');
    const well=el('div','obs-well'),modes=el('div','obs-modes');
    let paired=false;
    const select=mode=>{
      paired=mode;
      divider.hidden=split.hidden=paired;
      viewport.classList.toggle('obs-together',paired);
      side.setAttribute('aria-pressed',String(mode));curtain.setAttribute('aria-pressed',String(!mode));
      slide(split.valueAsNumber);
    };
    const side=button('并排查看',()=>{select(true);home()});
    const curtain=button('拖动对照',()=>{select(false);home()});
    modes.append(curtain,side);
    const ratio=el('span'),badge=el('span','obs-loupe','1×');
    heading.append(left,ratio,right);
    const slide=value=>{
      const v=Math.max(0,Math.min(100,Math.round(value)));
      split.value=v;
      viewport.style.setProperty('--obs-pos',v+'%');
      ratio.textContent=paired?'同倍率':v+'% ／ '+(100-v)+'%';
      split.setAttribute('aria-valuetext','留图 '+v+'%，当前 '+(100-v)+'%');
    };
    divider.append(el('span','','↔'));
    divider.setAttribute('aria-hidden','true');
    split.oninput=()=>slide(split.valueAsNumber);
    const slideTo=e=>{
      const r=viewport.getBoundingClientRect();
      if(r.width)slide(100*(e.clientX-r.left)/r.width);
    };
    divider.onpointerdown=e=>{
      if(!e.isPrimary||e.button!==0)return;
      e.preventDefault();e.stopPropagation();
      divider.setPointerCapture(e.pointerId);slideTo(e);
    };
    divider.onpointermove=e=>{if(divider.hasPointerCapture(e.pointerId))slideTo(e)};
    clip.append(pin);well.append(now);viewport.append(clip,well,divider);
    const note=el('div','obs-difference'),meters=el('div','obs-readings'),a=el('p'),b=el('p');
    note.setAttribute('role','status');meters.append(a,b);
    let saved,observer,frame=0;
    const refresh=()=>{
      const current=image();
      if(!current)return;
      now.replaceChildren(current);
      const values=read(),changes=[];
      for(const [i,c] of saved.entries()){
        if(values[i]?.value!==c.value)changes.push(c.label+' '+c.text+' → '+(values[i]?.text??'—'));
      }
      const count=changes.length;
      note.textContent=count===0?(canRestore?'两组参数相同，试着改变上图的一个条件。':'试着改变上图的一个条件，比较两次读数。'):
        changes.join(' · ')+(count>1?'。共变了 '+count+' 项。要分清各自影响，可每次只改一项。':'');
      b.textContent='乙　'+legend();
      again.disabled=count===0;
    };
    const capture=()=>{
      const source=image();if(!source)return;
      saved=read();pin.replaceChildren(source);
      const [, ,width,height]=source.getAttribute('viewBox').split(/[,\s]+/).map(Number);
      if(width>0&&height>0)viewport.style.setProperty('--obs-ratio',String(width/height));
      a.textContent='甲　'+legend();
      refresh();
    };
    // Investigation tabs replace the entire lab, even if only one
    // control changed. Transfer a plain parameter vector and a local
    // drawing only between successive displays of this same model.
    if(canRestore&&rows.length)panel.reference=()=>({
      values:saved.map(c=>({...c})),svg:pin.firstElementChild,
      label:a.textContent,paired,split:split.valueAsNumber
    });
    const again=button('恢复甲图',()=>{
      restore(saved);refresh();again.focus({preventScroll:true});
    });
    again.hidden=!canRestore;
    const bar=el('div','obs-buttons');
    content.append(instructions,modes,heading,viewport,split,bar,note,meters);
    panel.append(content);
    const magnifier=observationPanzoom(now,{
      noBind:true,contain:'outside',minScale:1,maxScale:5,panOnlyWhenZoomed:true,
      step:Math.log(1.5),animate:false,duration:0,touchAction:'none',
      setTransform:(element,{x,y,scale})=>{
        const transform='scale('+scale+') translate('+x+'px,'+y+'px)';
        pin.style.transform=element.style.transform=transform;
        badge.textContent=Number(scale.toFixed(2))+'×';
      }
    });
    // Local capture avoids global pointer listeners on closed or removed lessons.
    const pointers=new Set();
    viewport.onpointerdown=e=>{
      if(e.button!==0||e.target.closest('.obs-divider'))return;
      pointers.add(e.pointerId);
      viewport.setPointerCapture(e.pointerId);
      magnifier.handleDown(e);
    };
    viewport.onpointermove=e=>{if(pointers.has(e.pointerId))magnifier.handleMove(e)};
    viewport.onlostpointercapture=viewport.onpointercancel=viewport.onpointerup=e=>{
      if(pointers.delete(e.pointerId))magnifier.handleUp(e);
    };
    const home=()=>magnifier.reset({animate:false});
    const shift=(x,y)=>magnifier.pan(x/magnifier.getScale(),y/magnifier.getScale(),{relative:true,animate:false});
    viewport.onkeydown=e=>{
      const move={ArrowLeft:()=>shift(30,0),ArrowRight:()=>shift(-30,0),ArrowUp:()=>shift(0,30),ArrowDown:()=>shift(0,-30),
        '+':()=>magnifier.zoomIn(),'=':()=>magnifier.zoomIn(),'-':()=>magnifier.zoomOut(),'0':home}[e.key];
      if(move){e.preventDefault();move()}
    };
    const minus=button('−',()=>magnifier.zoomOut()),plus=button('＋',()=>magnifier.zoomIn());
    minus.setAttribute('aria-label','缩小两图');plus.setAttribute('aria-label','放大两图');
    bar.append(minus,badge,plus,button('全图',home),again,button('更新甲图',capture));
    split.value='50';select(false);capture();
    const keep=panel.previous;
    delete panel.previous;
    if(keep&&canRestore&&rows.length===keep.values.length&&keep.svg){
      saved=keep.values;
      pin.replaceChildren(picture(keep.svg));
      a.textContent=keep.label;slide(keep.split);select(keep.paired);
    }
    const schedule=()=>{
      if(frame)return;
      frame=requestAnimationFrame(()=>{
        frame=0;
        if(panel.isConnected&&panel.open)refresh();
      });
    };
    panel.stopCapture=()=>{
      if(frame)cancelAnimationFrame(frame);frame=0;
      observer?.disconnect();
    };
    panel.resumeCapture=()=>{
      observer??=new MutationObserver(schedule);
      observer.observe(stage,{childList:true,subtree:!stage.classList.contains('project-stage')});
      const result=box.querySelector('.topic-result');
      if(result)observer.observe(result,{childList:true,subtree:true});
      refresh();
    };
    panel.release=()=>{panel.stopCapture();magnifier.destroy()};
    panel.resumeCapture();
  }
  function dispose(parent){
    if(parent.classList?.contains('investigation-view')){
      const old=parent.firstElementChild;
      const previous=old?.querySelector('.obs-pair[open]')?.reference?.();
      if(previous)queueMicrotask(()=>{
        const box=parent.firstElementChild;
        if(!parent.isConnected||!box||box===old||old.dataset.model!==box.dataset.model)return;
        const panel=box.querySelector('.obs-pair');
        if(panel){panel.previous=previous;panel.open=true}
      });
    }
    parent.querySelectorAll('.obs-pair').forEach(panel=>panel.release?.());
  }
  return {mount,dispose};
})();
