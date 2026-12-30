// Exact question IDs protect unrelated figures. Coordinates refer to the
// original SVG viewBox. No answer keys, grades, or saved selections are read.
const pictures=(()=>{
  const scenes=new Map();
  function scene(qid,width,height,method,instruction,...args){
    scenes.set('english.'+qid,{width,height,method,instruction,args});
  }
  const node=(tag,cls='',text='')=>{const n=document.createElement(tag);n.className=cls;n.textContent=text;return n};
  const button=(label,run)=>{const b=node('button','',label);b.type='button';b.onclick=run;return b};
  function tools(box,labels,choose){
    if(!labels.length)return ()=>{};
    const wrap=node('div','pic-tools');
    const buttons=labels.map((s,i)=>button(s,()=>choose(i)));
    wrap.append(...buttons);box.append(wrap);
    return selection=>buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String([selection].flat().includes(i))));
  }
  function slider(box,name,min,max,value,update){
    const label=node('label','pic-slider'),bar=node('input'),out=node('output');
    bar.type='range';bar.min=min;bar.max=max;bar.value=value;bar.setAttribute('aria-label',name);
    label.append(node('span','',name),bar,out);box.append(label);
    bar.oninput=()=>update(bar.valueAsNumber);
    return (v,s)=>{bar.value=v;out.textContent=s;bar.setAttribute('aria-valuetext',s)};
  }
  function mount(quiz,picture,task){
    const match=scenes.get(task.id);
    if(!match||picture.closest('.pic-lab')||!picture.src.startsWith('data:image/svg+xml;base64,'))return;
    const {width:W,height:H,method,instruction,args}=match;
    const header=atob(picture.src.split(',')[1].slice(0,144));
    if(!header.includes('viewBox="0 0 '+W+' '+H+'"'))return;
    const panel=node('section','pic-lab'),view=node('div','pic-view'),surface=node('div','pic-surface'),note=node('p','pic-note');
    const box=node('div','pic-options'),heading=node('div','pic-heading');
    note.setAttribute('role','status');
    surface.setAttribute('aria-hidden','true');
    view.style.aspectRatio=W+'/'+H;
    panel.setAttribute('aria-label',method.title);
    const reset=button('重置',()=>restore());reset.className='pic-reset';
    heading.append(node('strong','',method.title),reset);
    view.append(picture,surface);
    panel.append(heading,view,node('p','pic-prompt',instruction),box,note);quiz.append(panel);
    const rect=(x,y,w,h,cls='pic-focus')=>{
      const b=node('i',cls);
      Object.assign(b.style,{left:x/W*100+'%',top:y/H*100+'%',width:w/W*100+'%',height:h/H*100+'%'});
      surface.append(b);return b;
    };
    const crop=([x,y,w,h],name='pic-crop')=>{
      const n=node('div',name);
      Object.assign(n.style,{aspectRatio:w+'/'+h,backgroundImage:'url("'+picture.src+'")',backgroundSize:W/w*100+'% '+H/h*100+'%',
        backgroundPosition:(W===w?0:x/(W-w)*100)+'% '+(H===h?0:y/(H-h)*100)+'%'});
      n.setAttribute('aria-hidden','true');return n;
    };
    const coords=e=>{
      const r=surface.getBoundingClientRect();
      return [W*(e.clientX-r.left)/r.width,H*(e.clientY-r.top)/r.height];
    };
    const tap=fn=>surface.onclick=e=>fn(...coords(e));
    const drag=(fn,element=surface)=>{
      let key=null;
      function shift(e){
        const r=element.getBoundingClientRect();
        fn(Math.max(0,Math.min(1,(e.clientX-r.left)/r.width)),Math.max(0,Math.min(1,(e.clientY-r.top)/r.height)));
      }
      element.classList.add('pic-draggable');
      element.onpointerdown=e=>{
        if(key!==null||e.button!==0)return;
        key=e.pointerId;element.setPointerCapture(key);e.preventDefault();shift(e);
      };
      element.onpointermove=e=>{if(e.pointerId===key)shift(e)};
      element.onpointerup=element.onpointercancel=element.onlostpointercapture=()=>{key=null};
    };
    const restore=method({W,H,box,surface,note,rect,crop,tap,drag},...args);
    restore();
  }

  function route({W,H,box,note,surface,tap},grid) {
    const stops=grid?[[62,50],[131,50],[201,50],[62,110],[131,110],[201,110]]:[[20,55],[96,55],[176,55],[256,55]];
    const names=['起点','A','B','C','D','E'];
    const directions=grid?[[-1,0,'左'],[1,0,'右'],[0,-1,'上'],[0,1,'下']]:[[-1,0,'左'],[1,0,'右']];
    const path=[0],status=node('div','pic-log');
    const cols=grid?3:4;
    const neighbor=(a,b)=>Math.abs(a%cols-b%cols)+Math.abs(Math.floor(a/cols)-Math.floor(b/cols))===1;
    function render(){
      const k=path.at(-1),[x,y]=stops[k];
      surface.innerHTML='<svg viewBox="0 0 '+W+' '+H+'"><polyline fill="none" stroke="#007d74" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="2 6" points="'+
        path.map(i=>stops[i][0]+','+(stops[i][1]+13)).join(' ')+'"/><circle cx="'+x+'" cy="'+y+'" r="17" fill="#eca33326" stroke="#be531c" stroke-width="3"/></svg>';
      undo.disabled=path.length<2;
      note.textContent=path.length>1?'走了 '+(path.length-1)+' 步。可以重听一小段，再核对刚才的移动。':'圆圈标出当前位置，移动后会留下足迹。';
      status.textContent=path.map(i=>names[i]).join(' → ');
    }
    function move(next){
      if(next<0||next>=stops.length||!neighbor(path.at(-1),next)){note.textContent='一次只走到相邻位置。试试另一个方向。';return}
      if(path.length>24){note.textContent='已记录 24 步，撤回或重置后可以继续。';return}
      path.push(next);render();
    }
    tap((x,y)=>{
      const i=stops.findIndex(([a,b])=>Math.abs(x-a)<34&&Math.abs(y-b)<30);
      if(i>=0)move(i);
    });
    const row=node('div','pic-tools');
    directions.forEach(([dx,dy,name])=>row.append(button('向'+name,()=>move(path.at(-1)+dx+cols*dy))));
    const undo=button('退一步',()=>{if(path.length>1)path.pop();render()});
    row.append(undo);box.append(row,status);
    return ()=>{path.splice(1);render()};
  }
  route.title='跟着声音走';
  scene('school-map-fix-reference-point-and-view.listen-map-01',320,105,route,'重听路线，点相邻的框，或按方向键一步步走。',false);
  scene('school-map-fix-reference-point-and-view.listen-map-02',262,162,route,'从圆点出发。每听清一个方向，就在图上走一格。',true);

  // Both views are cropped from the original drawing at identical scales.
  function wipe({box,note,crop,tap,W,drag},left,right,names){
    const frame=node('div','pic-wipe'),top=crop(left),bottom=crop(right),seam=node('i','pic-seam');
    frame.style.aspectRatio=left[2]+'/'+left[3];
    frame.style.maxWidth=Math.min(420,left[2]*1.65)+'px';
    frame.append(bottom,top,seam);box.append(frame);
    const set=slider(box,'对照线',0,100,50,render);
    const choose=tools(box,[names[0],'叠看',names[1]],i=>render(100-i*50));
    function render(value){
      top.style.clipPath='inset(0 '+(100-value)+'% 0 0)';
      seam.style.left=value+'%';seam.hidden=value===100||value===0;
      set(value,value+'%');choose(value===100?0:value===0?2:1);
      note.textContent=value===100||value===0?'正在看 '+names[value===100?0:1]+'。移动对照线，把另一幅图拉回来。':
        '对照线左侧来自 '+names[0]+'，右侧来自 '+names[1]+'。上方保留两幅原图。';
    }
    drag(x=>render(Math.round(100*x)),frame);tap(x=>render(x<W/2?100:0));
    return ()=>render(50);
  }
  wipe.title='滑动对照两幅图';
  scene('paired-place-images-match-viewpoint-and-caption-time.q3',520,182,wipe,'对齐相同参照物。拖动下图的竖线，看看同一位置出现了什么变化。',[14,40,230,120],[269,40,230,120],['2018','2025']);
  for(const transfer of [false,true]){
    const part=transfer?'transfer':'basic';
    scene('simultaneous-city-daylight.r671.'+part,390,162,wipe,'移动竖线，观察两座城市上方的符号。再回到原图看城市名。',[11,6,176,123],[205,6,176,123],transfer?['Eastport','Westbay']:['City A','City B']);
    scene('two-classmates-visible-comparison.r671.'+part,390,162,wipe,'让两位同伴重合。比较人物和身边的物件，再分开查看。',[13,0,174,129],[188,0,174,129],['Jo','Sam']);
  }
  scene('landmark-country-key.r671.transfer',390,162,wipe,'把两张轮廓卡放在同一个框里比较，再回看它们原来的字母。',[1,0,192,131],[197,0,192,131],['A','B']);

  function table({W,H,box,surface,note,tap,rect,crop},rows,cols=[]){
    let row=-1,col=-1;
    const selectRow=tools(box,rows.map(r=>r[0]),i=>{row=i===row?-1:i;render()});
    const selectCol=cols.length?tools(box,cols.map(c=>c[0]),i=>{col=i===col?-1:i;render()}):()=>{};
    const preview=node('div','pic-preview');box.append(preview);
    function render(){
      surface.replaceChildren();preview.replaceChildren();selectRow(row);selectCol(col);
      const [name,y,h]=rows[row]||['',0,H],[group,x,w]=cols[col]||['',0,W];
      if(row>=0)rect(4,y,W-8,h,'pic-band');
      if(col>=0)rect(x,3,w,H-6,'pic-band pic-other');
      if(row>=0||col>=0){
        rect(x,y,w,h);
        const cut=crop([x,y,w,h]);cut.style.maxWidth=Math.min(460,2*w)+'px';preview.append(cut);
      }
      preview.hidden=row<0&&col<0;
      note.textContent=preview.hidden?'可以直接点图，也能用下方按钮定位。再次点击同一按钮可取消。':
        '查看 '+[name,group].filter(Boolean).join(' · ')+'。'+(cols.length?'沿行核对对象，沿列核对字段。':'把选取的文字和图中原位置对起来。');
    }
    tap((x,y)=>{
      row=rows.findIndex(([,p,h])=>y>=p&&y<p+h);
      col=cols.findIndex(([,p,w])=>x>=p&&x<p+w);
      render();
    });
    return ()=>{row=col=-1;render()};
  }
  table.title='读图定位尺';
  const rows=(names,y,h)=>names.map((s,i)=>[s,y+i*h,h]);
  const numbered=n=>Array.from({length:n},(_,i)=>'第 '+(i+1)+' 行');
  for(const transfer of [false,true]){
    const part=transfer?'transfer':'basic';
    scene('read-country-card-by-continent-capital-and-language.jijiao5-upper-countries-map-which-row-'+part,374,166,table,
      '选一行和一列。沿交叉位置查资料，切换国家时保持同一列。',rows(['Canada','the US','the UK'],48,35),[['Country',11,117],['Continent',128,112],['Capital',240,134]]);
    scene('sport-timeline-evidence.r677.'+part,390,162,table,'点击一个年份或事件，再沿同一行寻找它的搭档。',
      rows(transfer?['2023']:['2021','2022'],52,49),[['Year',12,83],['Event',95,284]]);
    scene('school-diary-arrival-club.r671.'+part,390,162,table,'让阅读尺停在一行。时间和这一行的活动能对上吗？',rows(numbered(3),48,32));
    scene('track-neighbourhood-change-between-report-and-plan.jijiao7-lower-changes-panels-'+part,542,166,table,
      '重听录音。在几张卡之间切换，按行对照不同时间的信息。',rows(['上行','下行'],56,40),[['A',12,165],['B',186,165],['C',360,165]]);
  }
  scene('number-label-or-quantity-in-context.jijiao3-upper-friends-review-item-record-transfer',384,123,table,'先读一行里的物品名，再读数量。移动阅读尺，看看其他行。',rows(numbered(3),11,33));
  scene('review-an-english-wildlife-note-for-zero-missing-and-comparable-effort.jijiao9-upper-review-science-migration-evidence-transfer',430,125,table,'逐行比对记录，区分写下的内容和空缺的信息。',rows(numbered(3),9,35));
  scene('write-and-review-an-english-experiment-report-by-evidence-stage.jijiao9-upper-demonstration-record-vs-explanation-basic',384,88,table,'沿每一行回看观察记录。留意时间词对应的内容。',rows(['First','Later'],10,33));
  scene('map-scale-label-versus-unscaled-picture-in-english.q4',390,160,table,'用阅读尺分别查看图注和两行距离标记。', [['图注',2,38],['线段 A',41,50],['线段 B',94,54]]);
  scene('caption-an-event-photo-with-participant-action-and-time.q2',350,170,table,'先点一张卡片，再点一个区域，观察日期和内容怎样对应。',[['上半区',12,55],['下半区',67,89]],[['左卡',6,153],['右卡',171,173]]);
  scene('space-brief-separate-mission-goal-measurement-and-interpretation.q3',525,143,table,'点时间轴上的位置，观察同一条竖向区域里的日期和文字。',[],[['第一站',17,145],['第二站',171,155],['第三站',335,188]]);

  function lens({W,H,box,surface,note,rect,crop,drag},anchors){
    let x=.5,y=.5,z=2;
    surface.style.touchAction='pinch-zoom';
    const screen=node('div','pic-preview pic-detail');box.append(screen);
    const choose=tools(box,anchors.map(a=>a[0]),i=>{x=anchors[i][1]/W;y=anchors[i][2]/H;render()});
    const left=slider(box,'左右',0,100,50,v=>{x=v/100;render()});
    const up=slider(box,'上下',0,100,50,v=>{y=v/100;render()});
    const zoom=slider(box,'放大',2,4,2,v=>{z=v;render()});
    function render(){
      const w=W/z,h=Math.min(H*.7,w*.55);
      const a=Math.max(0,Math.min(W-w,x*W-w/2)),b=Math.max(0,Math.min(H-h,y*H-h/2));
      surface.replaceChildren();rect(a,b,w,h);
      screen.replaceChildren(crop([a,b,w,h]));
      choose(anchors.findIndex(([,i,j])=>Math.abs(i/W-x)<.0001&&Math.abs(j/H-y)<.0001));
      left(Math.round(x*100),Math.round(x*100)+'%');up(Math.round(y*100),Math.round(y*100)+'%');zoom(z,z+'×');
      note.textContent='框内的图像已放大 '+z+' 倍。先找局部线索，再回看整幅图。';
    }
    drag((a,b)=>{x=a;y=b;render()});
    return ()=>{x=y=.5;z=2;render()};
  }
  lens.title='移动放大镜';
  scene('caption-an-event-photo-with-participant-action-and-time.q1',350,170,lens,'拖动取景框，分别看相册页上的文字、画面和署名。',[['左上',75,28],['中间',140,88],['下方',102,148]]);
  scene('landmark-country-key.r671.basic',390,162,lens,'移动取景框，读建筑下方的标签，再回头核对题中图例。',[['轮廓',191,85],['标签',190,143]]);
  scene('plant-photo-label-part.q3',300,230,lens,'移动取景框，沿每条引线找到它所指的部位。',[['①',91,101],['②',208,57],['下方',146,189]]);
  scene('picture-title-make-and-test-prediction.q1',290,150,lens,'放大不同位置，找出图里能看见的线索。想想还有哪些事情需要读正文才知道。',[['左侧',70,80],['右侧',186,92]]);

  function ruler({box,surface,note,rect,drag},n){
    const sync=slider(box,'标尺',0,10,5,render);
    function render(i){
      surface.replaceChildren();
      const x=91+24*i;
      rect(x-1,33,2,33*n+4,'pic-guide');
      sync(i,i+' 格');
      note.textContent='标尺离条形起点 '+i+' 格，每格表示一人。把竖线对准要看的条形末端。';
    }
    drag(x=>render(Math.max(0,Math.min(10,Math.round((x*374-91)/24)))));
    return ()=>render(5);
  }
  ruler.title='移动条形尺';
  for(const transfer of [false,true])scene('report-a-lifestyle-sample-with-its-measure-and-denominator.jijiao7-lower-survey-chart-read-'+(transfer?'transfer':'basic'),374,transfer?182:149,ruler,'拖动标尺对齐条形末端。用同一把尺比较各行，再回看顶部的统计范围。',transfer?4:3);

  function interval({W,H,box,surface,note,tap,rect,crop}){
    const coords=[91,220,349],labels=['8:00','12:00','16:00'];
    const chosen=[];
    const preview=node('div','pic-pair');
    const choose=tools(box,labels,pick);box.append(preview);
    function pick(i){
      const idx=chosen.indexOf(i);
      if(idx>=0)chosen.splice(idx,1);
      else{if(chosen.length===2)chosen.shift();chosen.push(i)}
      render();
    }
    function render(){
      choose(chosen);surface.replaceChildren();preview.replaceChildren();preview.hidden=!chosen.length;
      const order=chosen.slice().sort((a,b)=>a-b);
      if(chosen.length===2)rect(coords[order[0]],23,coords[order[1]]-coords[order[0]],136,'pic-band');
      order.forEach(i=>{
        rect(coords[i]-23,21,46,150);
        preview.append(crop([coords[i]-46,20,92,160]));
      });
      note.textContent=chosen.length===2?'正在比较 '+labels[order[0]]+' 至 '+labels[order[1]]+'。再选一个时刻可替换最先选的读数。':
        chosen.length?'再点一个时刻，并排读两个时间点的记录。':'点原图上的时间或下方按钮，可以按任意顺序选取。';
    }
    tap(x=>pick(x<155?0:x<285?1:2));
    return ()=>{chosen.length=0;render()};
  }
  interval.title='比较两次观测';
  scene('weather-series-describe-change-over-given-interval.q3',432,190,interval,'点两个时刻，把记录并排放大。换一个时间段，你观察到的变化一样吗？');
  return {mount,has:id=>scenes.has(id)};
})();
