// Local physics workbench. Simulated measurement records, comparisons
// and interactive diagrams are independent from the assessed item. No instruments,
// live measurements or external services are used.
const physics878Labs=(()=>{
  const {labs,lab,range:R,choose:C,ink,jade,teal,mint,blue,sky,ochre,gold,orange,ivory,paper,
    rect,dot,line,path,txt,place,repeat,tap,drag,grip,tree,person,label}=projectLabKit('physics878');
  const ocean='#12435d',sea='#8ca5b1',wash='#eeeafa',forest='#186753',leaf='#81b69c',lime='#d7e8a3',clay='#ba663e',earth='#80442a',
    plum='#6e5088',rose='#a73553',peach='#ffe2cc',night='#123448',sand='#fed68a',fog='#dce4ec',slate='#527281',snow='#faf8f2';
  const PI=Math.PI,sin=a=>Math.sin(a*PI/180),cos=a=>Math.cos(a*PI/180),fmt=(v,d=2)=>+v.toFixed(d);
  const oval=(x,y,a,b,c,s='none',w=1)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="'+c+'" stroke="'+s+'" stroke-width="'+w+'"/>';
  const fade=(opacity,a)=>'<g opacity="'+opacity+'">'+a+'</g>';
  const words=(x,y,t,w=320,c=ink,size=15)=>txt(x,y,t,c,Math.min(size,w/String(t).length));
  const tag=(x,y,t,w=98,bg=paper,c=ink)=>rect(x-w/2,y-14,w,28,bg,8)+words(x,y+5,t,w-9,c);
  const arrow=(x,y,u,v,c=ocean,w=2)=>line(x,y,u,v,c,w)+place(u,v,path('M1 0L-9 -5V5Z',c),1,Math.atan2(v-y,u-x)*180/PI);
  const track=(i,n,max,x=29,y=178,w=302)=>line(x,y,x+w,y,fog,6)+line(x,y,x+w*n/max,y,ocean,6)+grip(x+w*n/max,y,i,w/max);
  const board=(c=snow)=>rect(0,0,360,200,c,0);
  const choose=(labels,k,i,y=178)=>repeat(labels.length,j=>{const w=343/labels.length;return tap(i,j,tag(8.5+(j+.5)*w,y,labels[j],w-6,k===j?ocean:paper,k===j?paper:ink))});
  const pin=(x,y,c=rose)=>dot(x,y,9,paper)+dot(x,y,6,c);
  const frame=(x,y,w,h,dx,dy,c='#b8d8dd')=>repeat(dx+1,i=>line(x+i*w/dx,y,x+i*w/dx,y+h,c,1))+repeat(dy+1,i=>line(x,y+i*h/dy,x+w,y+i*h/dy,c,1));
  const cloud=(x,y,s=1,c=paper)=>place(x,y,dot(-19,0,12,c)+dot(1,-8,17,c)+dot(23,0,12,c)+rect(-20,0,43,12,c),s);
  const peak=(x,y,s=1,c=slate)=>place(x,y,path('M-55 0L-7 -58L4 -68L54 0Z',c)+path('M-20 -42L4 -68L24 -41L10 -49L5 -42L-7 -50Z',snow),s);
  const abs=Math.abs,clamp=(x,min,max)=>Math.max(min,Math.min(max,x)),sum=a=>a.reduce((s,v)=>s+v,0);
  const navy='#153252',ice='#edf6fb',water='#a9dcea',deep='#1d6b86',grass='#dfebc7',rock='#967357',amber='#e9ad61';
  const bar=(x,y,w,a,b,c=teal,d=fog,h=16)=>rect(x,y,w,h,d,4)+rect(x,y,w*clamp(a/b,0,1),h,c,4);
  const bead=(x,y,r,c,s=ink)=>dot(x+1.5,y+2,r,'#1b344522')+dot(x,y,r,c,s,.7)+dot(x-r*.28,y-r*.35,r*.41,'#ffffff47');
  const node=(name,text='',style='')=>{const n=document.createElement(name);n.textContent=text;n.className=style;return n};
  const steps=(n,v,i,lo=1,y=181)=>track(i,v-lo,n-1,35,y,290);
  const brass='#d5a35b',bronze='#9f753b',pine='#153d42',patina='#689b8e',deepGold='#78532a',tea='#ebd5ad',indigo='#3b5085';
  const zoomArchive=(root,controls,source)=>{
    const box=root.querySelector('.physics878'),stage=box.querySelector('.project-stage'),caption=box.querySelector('.project-legends'),check=box.querySelector('.project-check');
    const rows=[...box.querySelectorAll('.project-row')];
    const read=()=>rows.map(row=>row.querySelector('input')?.valueAsNumber??[...row.querySelectorAll('button')].findIndex(b=>b.getAttribute('aria-pressed')==='true'));
    const details=node('details','','h878-archive'),summary=node('summary','放大图像和对照记录');
    const button=(t,fn)=>{
      const b=node('button',t);b.type='button';b.onclick=fn;return b;
    };
    const still=node('div','','h878-still'),memo=node('p'),note=node('p'),bar=node('div','','h878-tools'),status=node('span');
    let held=null,zoom=1,px=.5,py=.5,shown=false,start=null;
    function crop(){
      const svg=still.firstElementChild;if(!svg)return;
      const w=360/zoom,h=200/zoom;
      px=clamp(px,.5/zoom,1-.5/zoom);py=clamp(py,.5/zoom,1-.5/zoom);
      svg.setAttribute('viewBox',[px*360-w/2,py*200-h/2,w,h].join(' '));
      status.textContent='放大 '+zoom+' 倍';still.classList.toggle('h878-panning',zoom>1);
    }
    const save=button('保留这一幅',()=>{
      held=read();shown=check.getAttribute('aria-expanded')==='true';
      const copy=stage.firstElementChild.cloneNode(true);
      copy.setAttribute('aria-hidden','true');
      for(const item of copy.querySelectorAll('[data-control],[data-tap]')){item.removeAttribute('data-control');item.removeAttribute('data-tap')}
      still.replaceChildren(copy);bar.hidden=back.hidden=false;zoom=1;px=py=.5;crop();
      memo.textContent=controls.map((c,i)=>c.name+' · '+(c.labels?c.labels[held[i]]:held[i]+c.unit)).join('，');
      note.textContent=caption.textContent;summary.textContent='已保留一幅，改变上图进行对照';save.textContent='更新留图';
    });
    const back=button('恢复这一组',()=>{
      if(!held)return;
      rows.forEach((row,i)=>{
        const input=row.querySelector('input');
        if(input){input.value=held[i];input.dispatchEvent(new Event('input'))}
        else row.querySelectorAll('button')[held[i]].click();
      });
      if(shown!==(check.getAttribute('aria-expanded')==='true'))check.click();
    });
    back.hidden=bar.hidden=true;status.setAttribute('aria-live','polite');
    const pan=(x,y)=>{px+=x/zoom;py+=y/zoom;crop()};
    bar.append(button('放大',()=>{zoom=Math.min(4,zoom+1);crop()}),button('缩小',()=>{zoom=Math.max(1,zoom-1);crop()}),status);
    [['左',-.32,0],['右',.32,0],['上',0,-.32],['下',0,.32]].forEach(([dir,x,y])=>{
      bar.append(button('向'+dir+'看',()=>pan(x,y)));
    });
    still.onpointerdown=e=>{
      if(zoom===1||e.button!==0||start)return;
      still.setPointerCapture(e.pointerId);start=[e.clientX,e.clientY,px,py,e.pointerId];
    };
    still.onpointermove=e=>{
      if(!start||e.pointerId!==start[4])return;
      const r=still.getBoundingClientRect();
      px=start[2]-(e.clientX-start[0])/r.width/zoom;
      py=start[3]-(e.clientY-start[1])/r.height/zoom;crop();
    };
    still.onlostpointercapture=still.onpointercancel=still.onpointerup=()=>{start=null};
    details.append(summary,save,back,memo,still,bar,note);
    box.append(node('small','依据 · '+source,'h878-origin'),details);
  };

  const P=(name,min,max,start,unit='',step=1,ms=4500)=>({...R(name,min,max,start,unit,step),ms});
  // Step a single model parameter. Elapsed playback time is independent of
  // the simulation's physical time. Input events use the same path as the sliders.
  const playback=(root,controls)=>{
    const box=root.querySelector('.physics878'),row=box.querySelector('.project-tools');
    const strips=[...row.querySelectorAll('.project-row')],stage=box.querySelector('.project-stage');
    const i=controls.findIndex(c=>c.ms);if(i<0)return;
    const {name,min,max,step,ms}=controls[i],range=strips[i].querySelector('input');
    const bar=node('div','','p878-play'),button=(t,fn)=>{const a=node('button',t);a.type='button';a.onclick=fn;return a};
    let timer=0,manual=false;
    const stop=()=>{
      if(timer)cancelAnimationFrame(timer);
      timer=0;go.textContent='播放';go.setAttribute('aria-pressed','false');
    };
    const set=v=>{
      range.value=Math.max(min,Math.min(max,v));
      range.dispatchEvent(new Event('input'));
    };
    const go=button('播放',()=>{
      if(timer){stop();return}
      const v=range.valueAsNumber;
      if(v>=max||!manual)set(min);
      const start=range.valueAsNumber,origin=performance.now(),frames=Math.round((max-min)/step);
      let frame=0;manual=true;
      go.textContent='暂停';go.setAttribute('aria-pressed','true');
      const advance=now=>{
        if(!box.isConnected||document.hidden){stop();return}
        const t=Math.min(frames,Math.floor((now-origin)*frames/ms));
        if(t>frame){frame=t;set(start+t*step)}
        if(range.valueAsNumber>=max){stop();return}
        timer=requestAnimationFrame(advance);
      };
      timer=requestAnimationFrame(advance);
    });
    go.setAttribute('aria-pressed','false');
    const jog=d=>{stop();manual=true;set(range.valueAsNumber+d*step)};
    const reset=button('复位',()=>{
      stop();manual=false;
      strips.forEach((el,j)=>{
        const s=controls[j],slider=el.querySelector('input');
        if(slider){slider.value=s.start;slider.dispatchEvent(new Event('input'))}
        else el.querySelectorAll('button')[s.start].click();
      });
      const check=box.querySelector('.project-check');if(check.getAttribute('aria-expanded')==='true')check.click();
    });
    bar.append(node('span',name+' · 慢放示意'),button('上一步',()=>jog(-1)),go,button('下一步',()=>jog(1)),reset);
    stage.after(bar);
    for(const ev of ['click','pointerdown','keydown','input'])box.addEventListener(ev,e=>{
      if(!bar.contains(e.target)&&(ev!=='input'||e.isTrusted)){
        stop();manual=true;
      }
    },true);
  };
  const register=(table,models)=>{
    for(const [id,title,note,source,kind,...args] of table){
      const [prompt,controls,draw,check='核对物理依据']=models[kind](...args);
      if(labs[id])throw Error('Duplicate R878 model '+id);
      lab(id,title,'physics-878-'+kind+'-'+id.slice(8),'教学模型。'+prompt,controls,check,(values,shown)=>{
        const [art,summary,explain='']=draw(values,shown);
        return [art,summary,explain+note];
      });
      const run=labs[id].run;
      labs[id].run=(root,result,id)=>{run(root,result,id);playback(root,controls);zoomArchive(root,controls,source)};
    }
  };
  const cobalt='#225d9b',aqua='#7accdf',copper='#ba7047',rust='#904020',steel='#829cab',silver='#b7cdd3',pale='#f3f8fc',glass='#e3f3f6',lemon='#f8d97d',magenta='#af4371';
  const panel=(x,y,w,h,c=paper,s='#abc4ce')=>rect(x+1.4,y+2.1,w,h,'#14324a19',6)+rect(x,y,w,h,c,6,s,.9);
  const slider=(i,n,min,max,x=29,y=180,w=302)=>track(i,n-min,max-min,x,y,w);


  const marine='#10293f',dusk='#1d3e5a',beamBlue='#8ce6fb',beamGold='#ffda75',tangerine='#ff9d77',pistachio='#a2e3c9';
  const skyBoard=(title,detail)=>board(marine)+frame(9,41,342,117,18,6,'#92c5e31c')+
    tag(106,21,title,194,dusk,ice)+tag(277,21,detail,144,'#285879',paper);
  const tinyEye=(x,y,s=1)=>place(x,y,path('M-20 0Q0 -22 20 0Q0 22 -20 0Z',ivory,sea)+dot(0,0,9,teal,ocean)+dot(0,0,5,navy)+dot(-3,-2,2,paper),s);
  const litTrack=(i,n,a,b,x=29,y=179,w=302)=>line(x,y,x+w,y,slate,5)+line(x,y,x+w*(n-a)/(b-a),y,beamBlue,4)+grip(x+w*(n-a)/(b-a),y,i,w/(b-a));
  const detail=(x,y,w,h,art,scale=1,u=0,v=0)=>'<svg x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" style="width:'+w+'px;height:'+h+'px;overflow:hidden;border-radius:0" viewBox="'+[u-w/scale/2,v-h/scale/2,w/scale,h/scale].join(' ')+'" overflow="hidden">'+art+'</svg>';
  const deck=(x,y,w)=>rect(x,y,w,5,slate,2)+repeat(Math.floor(w/9),i=>line(x+6+9*i,y+5,x+2+9*i,y+9,sea,1.2));
  const ledgers=(x,y,values,width=136,unit='J',dy=37)=>repeat(values.length,i=>{
    const [name,v,c,max]=values[i],Y=y+dy*i;
    return words(x+width/2,Y,name+' '+fmt(v)+' '+unit,width,ink,14)+bar(x,Y+5,width,v,max,c,fog,11);
  });
  const ball=(x,y,r,c=clay)=>bead(x,y,r,c,earth)+dot(x-r*.37,y-r*.3,r*.18,'#ffffffbb');
  const drawTrace=(x,w,fn,c=beamBlue,n=128)=>{
    let p='';for(let k=0;k<=n;k++)p+=(k?'L':'M')+fmt(x+w*k/n)+' '+fmt(fn(k/n));
    return path(p,'none',c+'25',6)+path(p,'none',c,2);
  };
  const shape=(points,c,s='none',w=1)=>path('M'+points.map(q=>q.map(v=>fmt(v,1)).join(' ')).join('L')+'Z',c,s,w);
  const curve=(points,c,w=1.5,dash='')=>'<path d="M'+points.map(q=>q.map(v=>fmt(v,1)).join(' ')).join('L')+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="'+dash+'"/>';
  const series=(n,fn)=>Array.from({length:n},(_,i)=>fn(i));
  const sun=(x,y,s=1)=>place(x,y,dot(0,0,12,sand,orange,1.2)+repeat(10,j=>place(0,0,line(0,-16,0,-19,amber,2),1,j*36)),s);
  const droplet=(x,y,c=river,s=1)=>place(x,y,path('M0 -15Q-6 -6 -8 0A8 8 0 0 0 8 0Q6 -7 0 -15Z',c,paper,1)+dot(-3,-1,2,paper),s);
  const cycle=(name='观察进度',v=45)=>P(name,0,100,v,'%',1,6700);
  const hot='#ba4d34',cool='#187994',steam='#faf9f4',iceBlue='#d8f3ff',mist='#cee3f3',shade='#34667a',boilRed='#ed8253';
  const titleBar=(a,b)=>tag(106,20,a,194,ocean,paper)+tag(277,20,b,144,ivory,earth);
  const paperChart=(a,b)=>board(ice)+titleBar(a,b);
  const dash=(a,b,c,d,e=sea)=>line(a,b,c,d,e,1.3,'4 4');
  const vessel=(x,y,w,h,level,c=water)=>{
    const f=h*clamp(level,0,1);
    return rect(x,y,w,h,'#ffffff70',4)+rect(x+2,y+h-f,w-4,f,c,1)+
      path('M'+x+' '+y+'v'+h+'h'+w+'v-'+h,'none',slate,2.5)+
      repeat(5,i=>line(x+1,y+7+i*(h-8)/5,x+(i%2?6:11),y+7+i*(h-8)/5,slate,1))+
      line(x+w-6,y+6,x+w-6,y+h-7,'#ffffff8c',2);
  };
  const crystal=(x,y,s=.75)=>place(x,y,path('M-14 -11L7 -11L14 -16L-7 -16Z',paper,deep,1)+path('M7 -11L14 -16V5L7 11Z',aqua,deep,1)+
    rect(-14,-11,21,22,iceBlue,3,deep,1.2)+line(-10,-5,-5,-8,paper,2.8)+dot(0,4,2,paper),s);
  const snowflake=(x,y,s=.75)=>place(x,y,repeat(6,i=>place(0,0,path('M0 0V-15M0 -8L5 -11M0 -8L-5 -11','none',deep,1.5),1,i*60)),s);
  const temp=(v,d=1)=>fmt(v,d)+' ℃';
  const steamFlow=(x,y,t,width=36)=>repeat(3,i=>{const v=(t+31*i)%100;return fade(.8-.006*v,dot(x-width/3+i*width/3+2*sin(7*v),y-v*.42,4+.05*v,paper))});
  const heatSign=(x,y,n,q=true)=>repeat(n,j=>arrow(x+j*19,y+(q?8:-8),x+j*19,y+(q?-8:8),q?hot:cool,2.3));

  // A chart and its specimen use the very same time coordinate. Horizontal
  // spans denote coexistence only where the accompanying phase record says so.
  const plot=(start,end,low,high,moment,fn,opts={})=>{
    const X=t=>33+166*(t-start)/(end-start),Y=v=>141-90*(v-low)/(high-low);
    let a=frame(33,51,166,90,6,5)+arrow(33,141,33,41,slate,1.3)+arrow(33,141,210,141,slate,1.3)+
      words(18,57,fmt(high,1),25,ink,12)+words(18,143,fmt(low,1),26,ink,12)+
      words(39,156,start,38,ink,12)+words(182,156,end+' '+(opts.unit||'min'),65,ink,12);
    if(opts.interval){
      const [x0,x1]=opts.interval;
      a+=rect(X(x0),51,X(x1)-X(x0),90,'#ffcf715f',0);
    }
    if(opts.alt)a+=drawTrace(33,166,k=>Y(opts.alt(start+(end-start)*k)),teal,58);
    if(opts.reference!==undefined)a+=dash(33,Y(opts.reference),199,Y(opts.reference));
    if(opts.points)a+=opts.points.map(t=>tap(opts.index||0,t,dot(X(t),Y(fn(t)),4,teal))).join('');
    const xs=opts.knots||series(51,i=>start+(end-start)*i/50);
    a+=curve(xs.map(x=>[X(x),Y(fn(x))]),hot,2.7);
    return a+drag(opts.index||0,dash(X(moment),50,X(moment),141,night)+pin(X(moment),Y(fn(moment)))+
      rect(X(moment)-10,46,20,99,'#ffffff01'),(opts.slope||1)*166/(end-start));
  };
  const phaseCup=(fraction,heat=true,visible=true,x=242)=>{
    if(!visible)return rect(x,49,87,73,fog,6)+words(x+43,92,'无状态记录',85,slate,14);
    return vessel(x,49,87,75,.7*fraction)+
      (fraction>=1?'':repeat(6,i=>{
        const s=.76*Math.sqrt(1-fraction),y=113-38*fraction;
        return crystal(x+20+24*(i%3),y-21*s*(i>2)/.76,s);
      }))+heatSign(x+15,139,4,heat);
  };
  const plateauAt=(t,m,a,b,coolDown=false)=>{
    const sign=coolDown?-1:1,p=clamp((t-a)/(b-a),0,1);
    return {v:m+sign*(t<a?(t-a)*2:t>b?(t-b)*1.5:0),liquid:coolDown?1-p:p,
      phase:t<a?coolDown?'液态':'固态':t===a?coolDown?'开始凝固':'开始熔化':t<b?'固液共存':t===b?coolDown?'刚凝固完':'刚熔完':coolDown?'固态':'液态'};
  };
  const readPlateau=q=>{
    const cooling=q===5;
    const prompts=[
      '两种模拟晶体分别用甲、乙表示。红线为选中的材料，绿线作参照。拖到同一时刻，用右侧容器对照。',
      '拖到恒温段，切换观察记录。比对持续吸热的冰和另一种晶体，哪一个温度应记为各自的熔点？',
      '改变熔化开始和完成时刻。黄色范围是对应区间，核算历时，并在红点处观察物态。',
      '每个绿点代表一行记录。改变记录间隔，按包含起点和终点的规则计数。非采样时刻只作模拟。',
      '蓝色示意物只表示固相、液相。切换状态记录是否可见，查找水平段两端和固液证据。',
      '把冷却曲线和状态记录一起查。加热与冷却采用同一纯晶体。在恒压下对照转变温度和能量方向。'
    ];
    return [prompts[q]+' 横轴时间，纵轴温度（℃），只对照记录，不由曲线外推真实供热功率。',
      [P('时刻',0,12,5,'min',.5,7200),...[
        [C('红线',['甲','乙'])],[C('样品',['冰','晶体乙'])],
        [R('开始',1,4,3,'min'),R('完成',7,10,9,'min')],[C('每隔',['1 分','2 分','3 分'],1)],
        [C('物态栏',['缺失','有记录'],1),R('平台起点',1,4,3,'min')],
        [C('过程',['加热','冷却'],1),C('观察栏',['未记录','记录完整'],1)]
      ][q]],([t,k,h])=>{
        const m=[k?44:48,k?46:0,25,0,36,32][q],a=q===2?k:q===4?h:3,b=q===2?h:q===0&&k?6:8,
          coolDown=cooling&&k,show=q===4?k:cooling?h:true,interval=k+1,state=plateauAt(t,m,a,b,coolDown),{v,liquid,phase}=state;
        const other=q===0?(u=>plateauAt(u,k?48:44,3,k?8:6).v):null;
        const details=[(k?'乙':'甲')+'记录',k?'晶体乙':'冰','历时 '+(b-a)+' min','共 '+(12/interval+1)+' 行','平台从 '+a+' min 起',coolDown?'放热中':'吸热中'][q];
        const report=q===3?(t%interval?'当前为非采样时刻。':'采样表第 '+(1+t/interval)+' 行。'):
          q===0?'另一份同刻为 '+temp(other(t))+'。':q===1?'当前材料转变温度为 '+temp(m)+'。':
          q===2?'从第 '+a+' 到第 '+b+' 分钟。':!show?'缺观察证据，单靠水平线不能确定相变。':'黄色时段为 '+a+' 至 '+b+' 分钟。';
        return [paperChart(t+' min · '+temp(v,2),details)+
          plot(0,12,q===0?36:m-9,q===0?58:m+9,t,u=>plateauAt(u,m,a,b,coolDown).v,
            {interval:[a,b],knots:[0,a,b,12],points:q===3?series(12/interval+1,i=>i*interval):null,alt:other})+
          phaseCup(liquid,!coolDown,show)+tag(286,178,show?phase:'待核',119)+slider(0,t,0,12,33,178,166),
          t+' min 时红点为 '+temp(v,2)+'，'+(show?phase+'。':'未记录物态。')+details+'。'+report];
      },'核对转折点与记录'];
  };
  const iceCurve=q=>[[
    '让 60 g 冰和同温等质量液态水分别吸收相同热量。初温为 0 ℃，图上红线为冰样，绿线为液态水。拖动热量进度看温度与物态。',
    '冰起初低于熔点。调整起始温度，比较两个时刻处在平台哪侧。每秒每克样品获得 1 J。',
    '每克冰吸收 1 J/s，先到达 0 ℃，再继续吸热。切换能量条，核对温度不变时增加的能量去向。'
  ][q]+' 设标准大气压，不计热损失和体积功。冰、水比热容分别取 2.1、4.2 J/(g·℃)，熔化热取 334 J/g。',
    [P(q?'时间':'每克吸热',0,q?450:390,210,q?'s':'J/g',1,8400),
      ...q===1?[R('初温',-30,-10,-20,'℃',5),R('参照时刻',0,450,400,'s',10)]:
        q===0?[R('进度参照',0,390,340,'J/g',10)]:[C('能量条',['已吸收','尚需熔化热'])]],([t,k,r])=>{
      const a=q?(q===1?-2.1*k:42):0,b=a+334,n=q?450:390,calc=u=>u<a?(u-a)/2.1:u>b?(u-b)/4.2:0,
        L=clamp((t-a)/334,0,1),compare=q===1?r:k,E=q===2&&k?334*(1-L):t,stage=u=>u<a?'冰升温':u===a?'刚到熔点':u<b?'熔化中':u===b?'刚熔完':'水升温';
      return [paperChart(temp(calc(t),2),stage(t))+
        plot(0,n,q?-32:0,q?24:95,t,calc,{knots:[0,a,b,n],interval:[a,b],unit:q?'s':'J/g',alt:q?null:u=>u/4.2})+
        phaseCup(L)+slider(0,t,0,n,33,180,166)+
        (q===2?bar(222,172,123,E,k?334:n,hot):tag(284,180,'参照 '+temp(calc(compare)),130)),
        (q?t+' s，':'每克吸收 '+t+' J，')+'冰样 '+temp(calc(t),2)+'，液相 '+fmt(L*100)+'%。'+
        (q===1?'初温 '+temp(k)+'。'+r+' s 时为'+stage(r)+'，'+temp(calc(r),2)+'。':
          q===2?(k?'每克剩余熔化热 ':'每克已吸收 ')+fmt(E)+' J。忽略体积功时内能较初始每克增加 '+t+' J。':
          '同热量下水样为 '+temp(t/4.2,2)+'。冰样在 '+compare+' J/g 时为'+stage(compare)+'。')];
  },'核对吸热与温度'];
  const coldBag=()=>['模拟保温盒中两份 100 g 冷源，初温都是 0 ℃。比较各自吸收相同热量后冰袋还剩多少冰，水袋升高多少。假设外界持续供热，冰熔化热取 334 J/g，水比热取 4.2 J/(g·℃)。',[P('吸热量',0,25,12,'kJ',.5),C('观察',['两袋对照','只看余冰'])],([Q,k])=>{
    const m=1000*Q/334,T=1000*Q/420;
    return [paperChart('各吸热 '+Q+' kJ','余冰 '+fmt(100-m)+' g')+phaseCup(m/100,true,true,46)+tag(87,58,'冰 · 0 ℃',97)+
      (k?ledgers(176,70,[['冰',100-m,deep,100],['熔水',m,teal,100]],159,'g',45):
        vessel(221,58,94,65,.7)+tag(267,58,'水 '+temp(T),130)+heatSign(236,139,4))+
      slider(0,Q,0,25),
      '吸收 '+Q+' kJ 后熔化约 '+fmt(m)+' g，剩 '+fmt(100-m)+' g，冰水仍为 0 ℃。'+(k?'以熔化质量记录吸热。':'水袋约 '+temp(T)+'。')];
  },'核对冷源差异'];
  register([
    ["physics.align-observation-and-temperature-entries-by-time-before-transcribing-a-phase-change-curve","把温度和物态按同一时刻对齐再画曲线","表1.2-1按时间分列两种物质的温度和观察现象，图1.2-5要求用同一时间坐标取点。","北师大版（2022课标修订·郭玉英主编） · 八年级上册 · 印刷第16页",'readPlateau',0],
    ["physics.jiaoke8-upper-melting","把熔点和恒温期间的吸热分开判断","本页给出熔点定义，并用冰的熔化曲线显示恒温段。","教科版（2022年课标修订） · 八年级上册 · 印刷第 108 页",'readPlateau',1],
    ["physics.jiaoke8-upper-plateau","从熔化曲线读取固液共存的时段","本页要求比较晶体在熔化前、中、后三个阶段的温度。","教科版（2022年课标修订） · 八年级上册 · 印刷第 107 页",'readPlateau',2],
    ["physics.jiaoke8-upper-time-row","给熔化记录配上同一时刻的温度和状态","熔化记录表将时间、温度和状态分别列出。","教科版（2022年课标修订） · 八年级上册 · 印刷第 106 页",'readPlateau',3],
    ["physics.melt-plateau-window","从温度曲线与物态记录确定晶体的熔化区间","读熔化曲线时，找出温度不再上升和恢复上升的时刻，再用固液状态记录核对这段平台的意义。","人教版（2022课标） · 八年级上册 · 印刷第66页",'readPlateau',4],
    ["physics.recognize-solidification-from-cooling-data-and-explain-heat-release-during-a-plateau","用冷却曲线识别晶体凝固并解释恒温时仍可放热","在相同压强下，同一种纯晶体的熔点和凝固点相同。缓慢凝固时，固液共存阶段温度保持不变，物质仍在放热。","人教版（2022课标） · 八年级上册 · 印刷第 67 页",'readPlateau',5],
    ["physics.phase-change-melting","区分熔化过程中的吸热和温度变化","晶体达到熔点后，输入的能量可用于克服原有结构，使固态转为液态。在压强不变且固液共存时温度基本稳定。","人教版（2022课标） · 八年级上册 · 印刷第 68 页",'iceCurve',0],
    ["physics.sk8u-ice-timeline","从冰的加热图读取熔化前后两个时刻","练习图用两个时刻标出了冰的加热曲线在零摄氏度附近的水平段。","苏科版（2022年课标修订） · 八年级上册 · 印刷第 108 页",'iceCurve',1],
    ["physics.suke9-upper-isothermal-melting","用熔化过程辨析吸热和升温","本页要求判断晶体熔化时温度与内能是否同步变化。","苏科版（2022年课标修订） · 九年级上册 · 印刷第 40 页",'iceCurve',2],
    ["physics.sk8u-ice-carton","用冰熔化吸热解释短程保鲜","保鲜用冰的照片展示食品周围有碎冰时的冷却作用。","苏科版（2022年课标修订） · 八年级上册 · 印刷第 107 页",'coldBag']
  ],{readPlateau,iceCurve,coldBag});

  const soften=q=>[q?'分别看两份独立的课堂记录。冰的曲线在 0 ℃ 有平台，另一份材料在 35 ℃ 至 51 ℃ 逐渐软化。两图的温度刻度不同。':
    '同一时间坐标下观察形状。把开头和末尾两个时刻对齐，比较材料变软时的温度变化。记录数值只作示意。',
    [P('时间',0,12,6,'min',.5),C('记录',[q?'冰':'晶体','逐渐软化'],q?0:1),
      ...q?[]:[R('参照时刻',0,12,2,'min')]],([t,k,z])=>{
    const m=q?0:42,fn=u=>k?29+2*u:plateauAt(u,m,3,8).v,v=fn(t),s=k?clamp((v-35)/16,0,1):clamp((t-3)/5,0,1);
    return [paperChart('时刻 '+t+' min',temp(v,2))+
      plot(0,12,k?27:m-9,k?55:m+9,t,fn,{knots:[0,3,8,12],interval:k?null:[3,8]})+
      (k?rect(232,123,104,6,slate)+rect(263-26*s,68+38*s,42+52*s,55-38*s,amber,4+9*s,earth,1):phaseCup(s))+
      tag(285,168,q?(k?'软化记录':'晶体记录'):'参照 '+z+' min',125)+slider(0,t,0,12,33,180,166),
      (k?'软化材料':'晶体')+'，'+t+' min 时 '+temp(v,2)+'。'+(q?(k?'没有固定温度的平台。':'冰共存阶段吸热。'):'参照 '+z+' min，相差 '+temp(abs(v-fn(z)),2)+'。')];
  },'对照曲线形状'];
  const catalogue=()=>['两份虚构材料记录仅给熔点，不给受热时间。移动温度线，对照已知阈值。恰好达到熔点不能推出全部熔完。',[P('温度记录',50,190,125,'℃'),R('甲熔点',100,175,140,'℃',5),C('乙资料',['熔点 95 ℃','成分待核'])],([v,m,k])=>{
    const X=t=>29+(t-50)*302/140,status=t=>v<t?'未达':v===t?'恰好达到':'已超过';
    return [paperChart(temp(v),'温度与熔点')+repeat(2,j=>{
      const h=j?95:m,y=83+j*57;
      return words(89,y-14,label(j)+' '+(j&&k?'未明确':temp(h)),117)+words(265,y-14,j&&k?'不能比':status(h),133)+
        line(29,y,331,y,sea,4)+(!j||!k?line(X(h),y-9,X(h),y+9,teal,4):'');
    })+drag(0,line(X(v),78,X(v),151,rose,2.3),302/140)+slider(0,v,50,190),
      '温度 '+temp(v)+'。甲熔点 '+temp(m)+'，'+status(m)+'。乙'+(k?'缺明确阈值。':'熔点 95 ℃，'+status(95)+'。')];
  },'检查材料条件'];
  const froth=(x,bottom,H,t,p=6)=>{
    const s=clamp(H,0,1);
    return repeat(p,i=>{
      const u=((t+29*i)%100)/100,dx=7+(i*23)%69;
      return dot(x+dx+sin(720*u+30*i)*3,bottom-2-u*45*s,1.5+u*(s>.8?3:1),iceBlue,cool,1);
    });
  };
  const boiling=q=>[[
    '比较三个假设气压下的沸点。初温 80 ℃，同一份水每秒每克吸收 2.1 J。保持气压不变，观察平台高度。',
    '固定沸点 100 ℃，追踪开始沸腾时两份各 150 g 的水。比较同一时长、不同供热下汽化质量的差异。',
    '在曲线上点选一个时刻。只看温度或连同水中的气泡观察，判断能否确认沸腾。',
    '同一位置对照持续供热和提前停止供热的记录。假设停止供热后完全保温。恒温能证明水在沸腾吗？',
    '初温相同，改变每克水每秒获得的热量。观察小气泡和持续上升的气泡何时出现。比较到达沸点的用时。'
  ][q]+' 取水的比热容 4.2 J/(g·℃)，沸点时汽化热近似 2260 J/g，忽略热损失、预热期蒸发和气压对比热的影响。',
    [P('时间',0,q===1?120:90,q===1?70:q===2?20:52,'s'),
      [C('气压',['较低','标准附近','较高'],1),R('乙净功率',75,450,225,'W',75),
        C('观察',['只留温度','同步气泡'],1),C('供热',['持续','第 30 秒停止'],1),R('每秒每克吸热',1.4,4.2,2.8,'J',.7)][q]],([t,k])=>{
      const T=q===0?[94,100,106][k]:100,rate=q===4?fmt(k):2.1,entry=q===0?(T-80)*2:fmt(84/rate,8),
        on=q!==3||!k,boil=t>=entry&&on,end=on?entry:30,f=u=>Math.min(T,80+Math.min(u,end)*rate/4.2);
      if(q===1){
        const grams=p=>t*p/2260;
        return [paperChart('沸腾 '+t+' s','同为 100 ℃')+
          repeat(2,i=>{
            const p=i?k:150,x=45+i*175,H=.79*(1-grams(p)/150);
            return vessel(x,44,89,84,H)+froth(x,124,H/.75,t*2,3+p/30|0)+words(x+44,150,p+' W',122);
          })+steps(121,t,0,0),
          t+' s，甲 150 W 汽化 '+fmt(grams(150))+' g，乙 '+k+' W 汽化 '+fmt(grams(k))+' g。温度都保持 100 ℃。'];
      }
      const hidden=q===2&&!k,v=f(t),ratio=on?Math.max(0,(t-entry)*rate/2260):0;
      return [paperChart(t+' s · '+temp(v,2),hidden?'缺气泡记录':boil?'沸腾':t<end?'升温中':'停止供热')+
        plot(0,90,78,108,t,f,{knots:[0,end,90],unit:'s',reference:T})+
        (hidden?tag(285,93,'未记录',114):vessel(240,48,90,77,.75*(1-ratio))+
          froth(240,122,boil?1:.22,t*3,boil?14:2)+(boil?steamFlow(285,71,t,52):'')+
          (on||t<30?heatSign(254,141,q===4?Math.round(rate/.7):3):''))+
        slider(0,t,0,90),
        t+' s，记录 '+temp(v,2)+'。'+(q===0?'假设此气压下沸点为 '+temp(T)+'。':q===4?'净供热 '+fmt(rate)+' J/(g·s)。':'')+
        (hidden?'没有气泡资料，仍需观察内部和表面。':!on?'供热只到 30 s，之后保温，未沸腾。':
         '第 '+fmt(entry)+' s 达沸点。'+(boil?'气泡持续上升，已汽化约 '+fmt(100*ratio)+'%。':'零星小气泡不足以判定。'))];
  },'核实沸腾证据'];
  register([
    ["physics.jiaoke8-upper-softening","区分逐渐软化与定温熔化","对照曲线说明非晶体从硬到软时温度逐渐上升。","教科版（2022年课标修订） · 八年级上册 · 印刷第 109 页",'soften',0],
    ["physics.sk8u-wax-plateau","对照冰和石蜡熔化时曲线的差别","一定压强下给纯晶体持续加热，熔化时温度保持在熔点，温度随时间变化的曲线上出现水平段。非晶体没有固定熔点，通常随温度升高逐渐软化。","苏科版（2022年课标修订） · 八年级上册 · 印刷第 106 页",'soften',1],
    ["physics.read-a-historical-material-caption-by-pairing-the-reported-temperature-with-the-right-melting-point","读材料史前先对准材料与标示的熔点","古代冶铁拓展阅读区分材料成分与熔点。练习只比较题给材料展示卡的温度栏目。","北师大版（2022课标修订·郭玉英主编） · 八年级上册 · 印刷第20页",'catalogue'],
    ["physics.boiling-pressure","用气压解释水的沸点变化","同种液体表面气压越低，沸点通常越低。高山上气压较低，水不到 100 ℃ 就可能沸腾。压力锅中气压较高，水能在更高温度下沸腾。水沸腾时的温度并不总是 100 ℃。","人教版（2022课标） · 八年级上册 · 印刷第 72 页",'boiling',0],
    ["physics.boiling-rate-evidence","根据沸腾时的记录区分温度与汽化快慢","沸腾是液体内部和表面同时发生的剧烈汽化。一定压强下，纯液体沸腾时持续吸热，温度保持不变。","人教版（2022课标） · 八年级上册 · 印刷第83页",'boiling',1],
    ["physics.jiaoke8-upper-boiling","对照气泡与温度记录确认沸腾阶段","水开时的观察图与温度曲线任务要求比较沸腾前后。","教科版（2022年课标修订） · 八年级上册 · 印刷第 111 页",'boiling',2],
    ["physics.sk8u-boil-pair","联系气泡与温度平台判断沸腾阶段","沸腾前后的记录框和气泡说明提示应同时关注温度与现象。","苏科版（2022年课标修订） · 八年级上册 · 印刷第 101 页",'boiling',3],
    ["physics.use-bubble-behavior-and-a-temperature-plateau-to-identify-boiling-under-continued-heating","用内外汽化迹象和稳定示数判断液体是否沸腾","沸腾前，偶尔出现的小气泡可能来自水中溶解的气体。沸腾时，大量气泡在水中上升、变大并破裂。气压不变时，加大加热功率可使水较早沸腾，却不会提高沸点。","人教版（2022课标） · 八年级上册 · 印刷第 72 页",'boiling',4]
  ],{soften,catalogue,boiling});

  const river='#287aa1';
  const phases=['固态','液态','气态'],processes=[['','熔化','升华'],['凝固','','汽化'],['凝华','液化','']];
  const heatLabel=(a,b)=>a===b?'起止相同':processes[a][b]+' · '+(b>a?'吸热':'放热');
  const stateIcon=(x,y,k,s=1)=>k===0?crystal(x,y,s):k===1?droplet(x,y,river,s):
    place(x,y,repeat(6,j=>dot(14*cos(60*j),10*sin(60*j),2.7,slate)),s);
  const particle=(j,state,t)=>{
    const p=j%6,q=Math.floor(j/6);
    return state===0?[35+10*p+.4*sin(t*7+j*15),62-10*q]:
      state===1?[26+13*p+2*sin(j*40+t*5),66-10*q+2*sin(117*j+t*9)]:
      [13+18*p+6*cos(172*j+t*7),13+18*q+6*sin(95*j+t*9)];
  };
  const samplePhase=(x,y,a,b,t)=>{
    const k=Math.round(.24*t),tones=[cobalt,teal,slate];
    return rect(x,y,120,80,paper,8,steel,1.3)+repeat(24,j=>{
      const state=j<k?b:a,[u,v]=particle(j,state,t);
      return bead(x+u,y+v,3.8,tones[state]);
    });
  };
  const phaseWheel=q=>[[
    '先选一对物态，再切换回程。红箭头表示热量传入，蓝箭头表示传出。每个点代表一份示意物质。',
    '选择起点和终点。顺着两者的直连箭头辨认过程，拖动进度观察变化。若两端相同，检查是否足以确定变化。',
    '从冰、水或水蒸气出发，对照来回两个方向上的名称与能量箭头。微粒示意中的气态点不表示可见白雾。'
  ][q],[cycle(),q===1?C('起点',phases):C('比较',q?['冰与水','水与水蒸气','冰与水蒸气']:['固与液','液与气','固与气'],1),
    q===1?C('终点',phases,2):C('过程',['往程','回程'],q===0?1:0)],([p,m,d])=>{
    const pair=[[0,1],[1,2],[0,2]][m],a=q===1?m:pair[d],b=q===1?d:pair[1-d],colors=[cobalt,teal,slate],P=[[45,136],[158,136],[102,60]];
    return [paperChart(phases[a]+' → '+phases[b],heatLabel(a,b))+
      repeat(3,i=>line(...P[i],...P[(i+1)%3],sea,2,'5 4'))+
      (a===b?'':arrow(...P[a],P[a][0]*.24+P[b][0]*.76,P[a][1]*.24+P[b][1]*.76,b>a?hot:cool,3.4))+
      repeat(3,i=>{const [x,y]=P[i];return (q===1?tap(2,i,dot(x,y,20,paper,i===b?rose:sea,1.5)+stateIcon(x,y,i)):dot(x,y,19,paper,i===a?hot:colors[i],1.7)+stateIcon(x,y,i))})+
      samplePhase(218,47,a,b,p)+(a===b?'':heatSign(246,144,4,b>a))+
      (q===1?'':tap(2,+!d,tag(102,98,'反向',55,ivory,ink)))+steps(101,p,0,0),
      phases[a]+'到'+phases[b]+'，进度 '+p+'%。'+(a===b?'仅凭相同起止状态，不能判断是否有中间过程。':
        heatLabel(a,b)+'，'+(q===1?'这是不经过第三态的直接转化。':'反向为'+heatLabel(b,a)+'。'))];
  },'核对箭头方向'];
  const bypass=q=>[[
    '比较两条路径。一路直接转化，另一路先出现液体。改变方向，观察为什么两步不能并作一步。',
    '沿结冰表面观察干燥情形。选择“直接减少”或“先有融水”，核对每一段的热量传递。',
    '模拟冷果实表面形成冰晶的两份记录。看终点都成晶体时，中间有没有液滴会改变哪项解释。',
    '冻衣服上的冰可直接变成气态水，也可先出现液水。逐帧比较，实体形状只是示意。'
  ][q],[cycle('进度',65),C('路径',['直接转变','经过液态'],q===0?1:0),
    ...q===0?[C('方向',['固到气','气到固'])]:[C('资料',['完整观察','只见首尾'])]],([p,k,d])=>{
    const back=q===2||q===0&&d,start=back?2:0,end=2-start,first=p<50||!k,a=first?start:1,b=first&&k?1:end,
      t=k?(p%50)*2:p,u=p===100?100:t,missing=q&&d&&p>0&&p<100;
    let specimen=[vessel(43,54,102,88,0),rect(20,131,152,13,water,3,river),dot(94,101,41,clay,earth,1.6)+stemLeaf(95,63),
      path('M59 53L24 72L38 97L51 90V149H132V90L147 97L160 72L129 53Q94 81 59 53Z',aqua,deep)][q];
    return [paperChart('进度 '+p+'%',missing?'缺中间记录':heatLabel(a,b))+specimen+
      (missing?tag(94,97,'未记录',98):repeat(8,i=>stateIcon(46+(i%4)*30,84+34*(i>3),i<Math.round(u*.08)?b:a,.66)))+
      (missing?tag(274,99,'无法判别路径',146):samplePhase(218,49,a,b,u))+
      tag(278,145,k?'两步模型':'一步模型',119)+steps(101,p,0,0),
      '进度 '+p+'%，'+(k?'设有液态中间环节。':'设直接转变。')+(q&&d?'缺中间记录，不能由终点判定。':
        '当前段从'+phases[a]+'到'+phases[b]+'，'+heatLabel(a,b)+'。')+'点阵为粒子示意。'];
  },'核实中间阶段'];
  const stemLeaf=(x,y,s=1)=>place(x,y,path('M0 0Q0 -17 22 -15Q18 1 0 0Z',leaf,forest,1)+line(0,0,15,-10,forest,1),s);
  const heatPipe=q=>[q?'热管两端温度不同。追踪工质从热端到冷端，再观察回流。换观察端点判断热量传给谁。理想稳定状态下忽略管壁散热。':
    '冰箱内外各有一段盘管，压缩机还需外界输入功。追踪工质在两段的变化，调整每循环吸热和输入功，核算向外放热。',
    [cycle('循环位置',35),R('每循环吸热',20,100,60,'J',5),
      q?C('关注端',['热端','冷端']):R('外界输入功',5,40,15,'J',5)],([p,Q,d])=>{
    const x=52+256*(p<50?p/50:2-p/50),y=p<=50?79:126,w=q?0:d;
    return [paperChart('吸热 '+Q+' J','放热 '+(Q+w)+' J')+
      rect(25,50,91,101,q?peach:water,9)+rect(245,50,91,101,q?water:peach,9)+
      rect(53,79,254,48,'none',15,slate,8)+
      arrow(94,79,265,79,clay,2.8)+arrow(265,126,94,126,river,2.8)+
      words(72,65,q?'热端':'箱内',76)+words(289,65,q?'冷端':'箱外',76)+
      tag(72,141,'汽化',76,ivory)+tag(289,141,'液化',76,ivory)+
      (q?rect(d?245:25,50,91,102,'none',9,rose,2):
        tag(180,102,'功 '+w+' J',104)+dot(180,79,9,earth)+path('M171 118L189 135V118L171 135Z',night))+
      drag(0,stateIcon(x,y,p<=50?2:1),p<=50?5.12:-5.12)+steps(101,p,0,0),
      '循环 '+p+'%，'+(p<=50?'上段蒸气流动。':'下段液体回流。')+(q?(d?'冷端液化放热':'热端汽化吸热')+Q+' J。':
        '箱内吸热 '+Q+' J，加上外界功 '+w+' J，向箱外放热 '+(Q+w)+' J。')];
  },'核对传热方向'];
  const printer=()=>['跟踪一份成形材料。沿材料路径拖动，依次看进入熔融区、流出和成形。改变冷却区长度，定位第二次转变。仅表示物态。',[cycle('材料位置',33),R('凝固起点',50,75,60,'%',5)],([p,t])=>{
    const s=p<17?'入料':p<32?'熔化吸热':p<t?'液态流出':p<t+15?'凝固放热':'成形';
    return [paperChart(p+'% · '+s,'冷却起点 '+t+'%')+
      rect(25,89,310,18,water,3)+rect(25,91,53,14,steel)+rect(78,64,47,70,peach,5,clay)+
      heatSign(89,149,2)+rect(25+3.1*t,64,47,70,water,5,deep)+heatSign(38+3.1*t,149,2,false)+
      rect(25+3.1*(t+15),90,3.1*(85-t),16,steel,2)+drag(0,pin(25+3.1*p,97),3.1)+steps(101,p,0,0),
      '追踪 '+p+'%，当前'+s+'。第 17% 到 32% 为熔化区，凝固区为 '+t+'% 到 '+(t+15)+'%。'];
  },'核对两次转化'];
  const sealed=()=>['密闭盒中 20 个标记代表等质量的水，起初 4 个为气态。切换加热或冷却，观察液态数和气态数之和。气态点是不可见水蒸气的符号。',[P('已转变',0,4,2,'份'),C('过程',['汽化','液化'])],([v,k])=>{
    const n=4+(k?-v:v);
    return [paperChart((k?'液化 ':'汽化 ')+v+' 份','总数 '+20)+vessel(28,49,158,98,(20-n)/31)+rect(22,42,170,10,slate,3)+
      repeat(n,j=>dot(46+18*j,61+8*(j%3),4,slate))+repeat(20-n,j=>bead(49+29*(j%5),136-11*Math.floor(j/5),4,deep))+
      ledgers(205,73,[['液态',20-n,teal,20],['气态',n,slate,20]],132,'份',50)+steps(5,v,0,0),
      (k?'液化放热':'汽化吸热')+v+' 份。液态 '+(20-n)+'，气态 '+n+'，总质量未变。'];
  },'核对系统边界'];
  register([
    ["physics.audit-a-phase-change-review-map-by-checking-paired-arrows-and-their-heat-labels","核对物态复习图的反向箭头与吸放热","概念整合图把固、液、气的相反方向配对附上物态变化名和吸放热，配文提示用图呈现物理过程。","人教版（2022课标） · 八年级上册 · 印刷第84页",'phaseWheel',0],
    ["physics.jiaoke8-upper-arrows","按起点和终点检查六种物态变化箭头","本页要求在气体、液体、固体之间补上热量方向。","教科版（2022年课标修订） · 八年级上册 · 印刷第 118 页",'phaseWheel',1],
    ["physics.sk8u-reverse-thermal","给水的相反物态变化配上吸放热标记","本页复习图在冰、水和水蒸气之间画出成对的转化箭头。","苏科版（2022年课标修订） · 八年级上册 · 印刷第 116 页",'phaseWheel',2],
    ["physics.distinguish-direct-solid-gas-changes-from-liquid-mediated-paths-using-state-evidence","按是否有液态中间阶段判断升华或凝华","升华是固体直接变为气体，凝华是气体直接形成固体。外观变小、出现白色颗粒等只提示可能有转变，需结合中间是否经过液相、环境条件和材料性质判断。若先液化再冻结，应当作两步。","人教版（2022课标） · 八年级上册 · 印刷第 77 页",'bypass',0],
    ["physics.jiaoke8-upper-sublime","从没有液态阶段的固体减少判断吸热","本页说明升华和凝华过程的热量交换方向。","教科版（2022年课标修订） · 八年级上册 · 印刷第 117 页",'bypass',1],
    ["physics.sk8u-berry-crystals","从冷冻果实表面的白晶辨认凝华","空气中的水蒸气遇冷直接变成小水滴，属于液化，叶面上的露就是这样形成的。水蒸气直接变成小冰晶，属于凝华，可形成霜。若先有水滴再结冰，结冰这一步是凝固。","苏科版（2022年课标修订） · 八年级上册 · 印刷第 111 页",'bypass',2],
    ["physics.sk8u-winter-drying","用有无液态过渡区分冬衣变干的两条路径","结冰衣物的照片引出冰在低温下直接变成水蒸气的现象。","苏科版（2022年课标修订） · 八年级上册 · 印刷第 109 页",'bypass',3],
    ["physics.heat-transport-cycle","根据汽化吸热与液化放热确定热量搬运方向","冰箱制冷剂在箱内由液态变成气态，吸收箱内热量。到箱外又由气态变成液态，向周围放热。压缩机消耗电能维持这一循环，使热量从较冷的箱内转移到较暖的环境。","人教版（2022课标） · 八年级上册 · 印刷第75页",'heatPipe',0],
    ["physics.locate-heat-intake-and-release-on-separate-arrows-of-a-phase-change-diagram","在相变图上把吸热箭头和放热箭头各归其处","图1.3-10是热管原理示意。热端汽化吸热、冷端液化放热，两处物态变换对应热量的方向。","人教版（2022课标） · 八年级上册 · 印刷第64页",'heatPipe',1],
    ["physics.identify-melting-and-solidification-in-the-stages-of-an-extrusion-print-model","按材料所在阶段识别打印模型中的熔化与凝固","教材描述的挤出成形示意图中，固态材料先加热变为液态，属熔化并吸收热量。材料流出后冷却，由液态转为固态，属凝固并向周围放热。流程中的材料连续经过两个转化阶段。","人教版（2022课标） · 八年级上册 · 印刷第 85 页",'printer'],
    ["physics.reverse-vapor-state","从密闭容器里的物态变化辨认汽化和液化","液体变成气体后仍可留在容器内。读密闭模型的记录时，分别追踪里面液体和气体的去向。","人教版（2022课标） · 八年级上册 · 印刷第70页",'sealed']
  ],{phaseWheel,bypass,heatPipe,printer,sealed});

  const stateTrail=q=>[[
    '点选杯中冰、水或上方空间。拖动熔化进度，检查此处能否继续观察到所选物态。气态水用虚线框提示位置。',
    '从积雪和冰川追到谷地流水。沿山坡移动，观察融化前后改变了物态还是物质种类。',
    '追踪一份冰雪融水。倒转观察路径，假设同一份水继续冷却，检查回到冰态时吸放热方向。',
    '屋檐下方既可能看到冰柱，也可能见到小水滴悬浮。沿光标移动，区分各处的主要物态。',
    '沿模拟降水路径观察雨滴落到屋檐。切换屋面条件，检查是否有液态水先结冰才形成冰挂。',
    '比较积雪、枝叶霜与山雾。切换放大观察，看微小冰晶与液滴的差别。'
  ][q],[cycle('位置',54),C('观察',[
    ['杯内冰','杯内水','上方空气'],['远景','水的状态'],['冰雪融化','回冻结冰'],['冬日','融化后'],['保持液态','出现结冰'],['景物','细部']
  ][q],q===0?0:q===3?0:1)],([p,k])=>{
    const t=q===2&&k?100-p:p,x=33+2.96*p;
    let a='',state='',text='';
    if(q===0){
      a=phaseCup(p/100)+repeat(3,j=>tap(1,j,tag(106,60+40*j,['固态冰','液态水','气态水'][j],139,j===k?sand:paper)))+
        rect(246,44,79,17,'none',3,sea,1);
      state=['冰','液态水','水蒸气'][k];
      text=k===2?'气态水无色透明，不能把白雾当作水蒸气。':k?p?'液态水会铺开。':'此处冰尚未开始熔化。':p<100?'仍有保持形状的冰。':'冰已熔尽。';
    }else if(q<3){
      const u=33+2.96*t,y=58+.76*t;
      a=rect(0,37,360,122,sky,1)+path('M0 82L42 42L320 137H360V159H0Z',rock)+
        path('M1 77L42 42L165 84L143 93L89 77L58 96L26 73Z',paper)+
        curve([[36,61],[135,90],[197,121],[314,143],[356,137]],river,6)+
        drag(0,(t<50?crystal(u,y,1.1):droplet(u,y,river,1.1)),q===2&&k?-2.96:2.96);
      state=(q===1&&k?'物态 · ':'')+(t<50?'冰雪':'流水');text=(q===2?k?'流水回冻，凝固放热。':'融化吸热，流向低处。':k?'只改变物态，前后都是水。':'沿山谷追踪相同物质。');
    }else if(q===4){
      const y=Math.min(102,44+p*1.1),cold=k&&p>=60;
      a=cloud(184,63,1.2)+path('M26 125L121 93L320 115L300 123L115 104L35 135Z',clay)+
        (cold?path('M184 105H209L198 155Z',iceBlue,deep,2):droplet(195,y+Math.max(0,p-55),river));
      state=cold?'冰挂':k?'低温 · 雨滴':'雨滴';text=k?'示意雨水先到屋檐，后凝固成冰。':'本段液滴未发生凝固。';
    }else{
      const a0=q===3?(k?'融水':'冰柱'):'积雪',a1=q===3?'屋面降水':'枝霜',items=[a0,a1,'山雾'],j=Math.min(2,Math.floor(p*.03));
      state=items[j];
      const solid=q===3?j===0&&!k:j<2;
      a=rect(9,41,342,110,water,7)+peak(64,138,.99)+(q===3?
        path('M26 81L56 62L139 85H116L77 77Z',clay)+(k?droplet(90,116):path('M76 75H94L84 128Z',iceBlue,deep))+droplet(174,87):
        tree(179,137,1.7)+repeat(3,i=>snowflake(163+i*16,78+7*(i%2),.52)))+
        cloud(284,93,1.34)+line(x,49,x,144,rose,2,'3 4')+
        drag(0,pin(x,135),2.96)+(q===5&&k?dot(x,84,21,paper,night,1.7)+(solid?snowflake(x,84):droplet(x,84)):'');
      text=(solid?'细看为固态。':'此处按液滴表示。')+(q===5?k?'已放大。':'先看景物。':k?'冰柱已融化。':'屋檐下有冰柱。');
    }
    return [paperChart('进度 '+p+'%',state)+a+steps(101,p,0,0),'进度 '+p+'%，查到'+state+'。'+text];
  },'对照水的状态'];
  const atmospheric=q=>[[
    '给同一团云改变云底位置和外形。分别读高低层次和成分记录，区分分类标准与物态变化。',
    '沿海面到高空再回到陆地追踪一次简化水循环。区分实际落下的雨滴与水蒸气，点击阶段跳转。'
  ][q],[cycle(q?'水循环进度':'云底位置',45),C(q?'读图':'云形',q?['流向','物态']:['层状','团块'],1)],([t,k])=>{
    const u=q?53+t*2.6:175,y=q?Math.max(58,138-2.3*t,58+2.5*(t-68)):130-.75*t;
    const phase=t<37?'蒸发上升':t<70?'云滴形成':'降水回落';
    return [paperChart(q?'海陆循环':'云底 '+t+'%',q?phase:k?'团块':'层状')+
      rect(5,40,350,122,water,6)+path('M188 153L234 109L269 128L332 103V162H188Z',leaf)+rect(5,137,186,25,river,2)+sun(43,70,.75)+
      (q?arrow(63,121,137,63,earth,2.3)+arrow(139,61,226,61,slate,2)+arrow(233,63,288,124,deep,2)+
        cloud(193,65,1.02)+tap(0,0,dot(53,138,10,sand))+tap(0,50,dot(184,60,13,'#ffffff01'))+tap(0,100,dot(313,138,10,sand))+
        drag(0,dot(u,y,16,ice,slate,1.6)+(k?stateIcon(u,y,t<37?2:1,.75):pin(u,y)),2.6):
        drag(0,dash(53,y+11,313,y+11,night)+(k?cloud(u,y,1.2):oval(u,y,102,12,paper)), -.75,true))+
      steps(101,t,0,0),
      q?'进度 '+t+'%，'+phase+'。'+(k?t<37?'水汽点阵不表示肉眼能看到水蒸气。':t<70?'冷却成小液滴，液化放热。':'液滴降落不必再次改变物态。':'箭头只标水移动方向。'):
        '云底相对位置 '+t+'%，外观'+(k?'团块状':'层状')+'。若由水蒸气变为液滴，则为液化，高度不能代替成分记录。'];
  },'核对分类与过程'];
  const leafDew=q=>[[
    '枝条已有水，随时间出现薄冰。沿进度追踪水与冰的份额，看热量由哪一方获得。',
    '两份叶片观察记录。第一份水汽直接形成冰晶，第二份水汽先成露，再结冰。比较相同终点前的步骤。',
    '切换气温条件合适时两类小液滴的位置，区分叶面附着与空气中悬浮。',
    '模拟清晨到午间，水蒸气先变为叶面露珠，再由露珠回到空气。改变观察点，比较露珠最多时刻两侧的热量方向。'
  ][q],[cycle('时段进度',q===3?30:65),C('资料',[
    ['看枝条','看热量'],['直接结霜','先露后冻'],['叶面','空气'],['只看露珠','加热量箭头']
  ][q],q===1?0:1)],([t,k])=>{
    const phase=q===0?'凝固':q===1?k?t<50?'液化':'凝固':'凝华':q===2?k?'雾':'露':t<50?'液化':'汽化',
      v=q===3?1-abs(t/50-1):t/100,loss=phase!=='汽化';
    return [paperChart('观察 '+t+'%',phase)+rect(14,40,331,115,sky,6)+
      path('M19 136Q137 152 309 109','none',earth,7)+repeat(4,i=>stemLeaf(35+i*72,129-i*4,2.3))+
      repeat(12,i=>{
        const x=43+(i%3)*9+Math.floor(i/3)*72,y=114-Math.floor(i/3)*4-(i%3)*5,j=(i*5)%12,r=j<Math.round(v*12);
        if(!q)return r?crystal(x,y,.42):droplet(x,y,river,.43);
        if(q===1)return k?j/12<t*.02?(j/12<t*.02-1?snowflake(x,y,.56):droplet(x,y,river,.45)):'':r?snowflake(x,y,.59):'';
        if(q===2)return k?dot(x+22*sin(i*57+t),y-42+12*sin(i*40+3*t),4,paper,river,.8):droplet(x,y,river,.38+t*.002);
        return r?droplet(x,y,river,.44):'';
      })+((!q||q===3)&&k?repeat(5,i=>arrow(79+52*i,loss?83:55,79+52*i,loss?55:83,loss?hot:deep,2)):'')+steps(101,t,0,0),
      '时段 '+t+'%，'+phase+'。'+[
        '已有水逐渐冻结。'+(k?'箭头向外，周围获得热量。':'比较剩余液滴。'),k?'先有液滴，随后凝固。':'未经过液态，气态直接形成固体。',
        k?'悬浮的小液滴为雾。':'附在叶片上的液滴是露。',k?loss?'变成液态，向外放热。':'蒸发时吸收热量。':'叶面露珠先多后少。'
      ][q]];
  },'检查水汽来源'];
  register([
    ["physics.jiaoke8-upper-ice","分辨冰块、液滴和空气中的水蒸气","本页通过观察冰块变化引导分辨水的不同状态。","教科版（2022年课标修订） · 八年级上册 · 印刷第 100 页",'stateTrail',0],
    ["physics.jiaoke8-upper-water","从冰与流水判断水变了什么","章首页以冰、流水和看不见的水蒸气引入状态变化。","教科版（2022年课标修订） · 八年级上册 · 教材第 99 页",'stateTrail',1],
    ["physics.sk8u-glacier-stream","从冰雪融水与回冻结冰辨认相反过程","冰川照片和江河源头介绍展示固态冰雪变成流水的情景。","苏科版（2022年课标修订） · 八年级上册 · 印刷第 105 页",'stateTrail',2],
    ["physics.sk8u-cloud-shapes","由云雾与冰柱图辨认水的状态","引言将云雾和冰柱放在一起，提示同一种物质可有不同状态。","苏科版（2022年课标修订） · 八年级上册 · 印刷第 2 页",'stateTrail',3],
    ["physics.sk8u-drop-tour","为自然水景标出水的存在形式","章首页以小水滴的经历串联云雨、霜雪等自然现象。","苏科版（2022年课标修订） · 八年级上册 · 书中第91页",'stateTrail',4],
    ["physics.use-winter-water-images-to-separate-physical-state-from-the-name-of-a-scene","读冬景时把水的物态和景物名称分开","章前页并列积雪、冰霜与云雾，引出水以不同状态出现在景物中。","人教版（2022课标） · 八年级上册 · 印刷第57页",'stateTrail',5],
    ["physics.jiaoke8-upper-cloud","按分类标准区分云的高度与形态","本页分别按云底高度和外观形态介绍云的分类。","教科版（2022年课标修订） · 八年级上册 · 印刷第 122 页",'atmospheric',0],
    ["physics.sk8u-cloud-arrows","按水汽来源和产物解读海陆上空的箭头","水循环示意图右半部画出水汽升空、云滴形成及降雨回落等路径。","苏科版（2022年课标修订） · 八年级上册 · 印刷第 113 页",'atmospheric',1],
    ["physics.jiaoke8-upper-freezing","从液体结冰判断对周围的热量影响","自我评价中的霜冻情境引出水结冰时的热量交换。","教科版（2022年课标修订） · 八年级上册 · 印刷第 110 页",'leafDew',0],
    ["physics.jiaoke8-upper-frost","根据水汽直接变成冰晶识别凝华","本节用初冬白霜引出气态和固态之间的直接转化。","教科版（2022年课标修订） · 八年级上册 · 印刷第 116 页",'leafDew',1],
    ["physics.sk8u-dew-mist","依据小水滴所在位置辨认露与雾","山间雾和叶面露珠照片显示液化后小水滴可以悬浮或附着。","苏科版（2022年课标修订） · 八年级上册 · 印刷第 103 页",'leafDew',2],
    ["physics.trace-the-same-dew-water-through-air-leaf-and-air-in-a-two-stage-observation","沿空气、叶面、空气读露珠的形成和消失","图1.3-1和配文用早晨叶面露珠与中午露珠消失，分别对应液化和汽化。","人教版（2022课标） · 八年级上册 · 印刷第76页",'leafDew',3]
  ],{stateTrail,atmospheric,leafDew});

  const dewGlass=q=>[q?'给杯外水滴追溯来源。表面低于露点时湿空气中的部分水蒸气液化。拖动表面温度，标出热量交换方向。':
    '比较外壁擦干后两份记录。改变空气湿度对应的露点，再降低容器表面温度。密封且不渗漏，内部是有色液体。',
    [P('外壁温度',2,24,9,'℃'),R('露点',6,19,15,'℃'),
      q?C('视图',['外壁','热量方向'],1):C('擦干后',['立即','一段时间后'],1)],([T,d,h])=>{
    const n=(q||h)?clamp(d-T,0,9):0;
    return [paperChart('外壁 '+temp(T),'露点 '+temp(d))+
      vessel(65,56,94,87,.71,plum)+rect(66,50,92,9,slate,3)+
      repeat(n,i=>droplet(i%2?165:59,65+i*9,river,.48))+
      (q&&h&&n?repeat(3,j=>arrow(203,79+20*j,172,79+20*j,hot,2)):'')+
      words(275,56,'比较温度',116)+bar(221,69,106,T,24,deep)+bar(221,106,106,d,24,teal)+
      tag(272,146,n?'出现液滴':T===d?'处在露点':'未见液滴',131)+steps(23,T,0,2),
      '表面 '+temp(T)+'，露点 '+temp(d)+'。'+(q?h?'显示热量方向。':'看外壁。':h?'擦干一段时间后。':'刚刚擦干。')+
        (n?'外侧水蒸气液化，向冷表面放热。':!h&&!q?'需继续观察。':'没有模拟出明显结露。')+'滴数不代表质量。'];
  },'核对杯内外'];
  const mistJet=q=>[[
    '沿壶口向外移动标尺。先查看透明区，再看悬浮液滴。改变模拟冷空气条件，观察出现可见雾滴的位置变化。',
    '揭开温水上方的白雾层次。拖动标记跟随一团水，改变远处空气条件，观察雾滴是否消散。',
    '切换温水壶与冷柜。寻找水汽来自哪里。点阵标水蒸气，白色云团表示液滴，二者不可混同。'
  ][q],[cycle('气流位置'),C('条件',[['较暖空气','较冷空气'],['远处湿润','远处较干'],['温水壶','冷柜']][q],1)],([t,k])=>{
    const cold=q===2&&k,lo=q===0?k?22:43:25,hi=q===1&&k?70:99;
    const visible=t>=lo&&t<=hi;
    const X=p=>cold?311-p*2.3:99+2.26*p,Y=p=>cold?62+p*.7:126-p*.64;
    return [skyBoard(cold?'空气水汽':'水面水汽',visible?'可见雾滴':'透明区')+
      (cold?rect(17,45,61,111,iceBlue,5)+rect(31,54,45,44,water,2)+crystal(54,82):
        vessel(18,68,65,80,.67)+path('M76 103L99 123L101 139L73 124Z',water,ice,2))+
      repeat(31,j=>{const p=100*j/30;return p>=lo&&p<=hi?fade(.7,dot(X(p),Y(p)+11*sin(76*j+t),6+4*sin(p*7),paper)):
        dot(X(p),Y(p),1.8,beamBlue)})+
      drag(0,dot(X(t),Y(t),15,'none',beamGold,2.4)+dot(X(t),Y(t),15,'#ffffff01'),cold?-2.3:2.26)+litTrack(0,t,0,100),
      '进度 '+t+'%。'+(q===2?cold?'水汽来自柜外的湿空气。':'壶中水蒸发提供水汽。':q?k?'远处较干，小滴会再蒸发。':'远处湿润，小滴保留较久。':k?'较冷条件下较早出现白雾。':'较暖时示意透明区较长。')+
      (visible?'此处有悬浮小液滴。':'透明处仍可能有气态水。')];
  },'核对水汽和白雾'];
  register([
    ["physics.identify-the-source-of-water-droplets-on-a-cold-surface-using-a-closed-container-control","用水汽来源和封闭容器对照解释冷表面结露","含水汽的空气接触足够冷的表面时，部分水汽可以液化成液滴。封闭且不渗漏的容器仍可在外表面结露。需查看水滴位置、容器完整性和周围空气温湿条件来判断来源。","人教版（2022课标） · 八年级上册 · 印刷第 74 页",'dewGlass',0],
    ["physics.jiaoke8-upper-droplets","追踪冷表面水滴的来源与放热方向","本页介绍水蒸气变成液体以及这一变化伴随的热量交换。","教科版（2022年课标修订） · 八年级上册 · 印刷第 113 页",'dewGlass',1],
    ["physics.sk8u-mist-gap","沿壶嘴外的距离区分水蒸气和可见白雾","水蒸气是看不见的气体。壶嘴附近透明的气流里也可能有水蒸气，它遇冷液化成悬浮的小水滴，才出现可见的白雾。","苏科版（2022年课标修订） · 八年级上册 · 印刷第 102 页",'mistJet',0],
    ["physics.trace-visible-steam-and-paired-phase-changes-around-warm-water-without-treating-mist-as-gas","沿温水到空气的路径说明白雾的形成及后来消失","温水表面产生水汽，水汽遇较冷空气可液化成可见微小液滴。通常看到的白雾是悬浮液滴，不是无色的气态水本身。液滴散开、回到较干或较温暖的空气也可能继续蒸发。","人教版（2022课标） · 八年级上册 · 印刷第 82 页",'mistJet',1],
    ["physics.sk8u-two-mists","比较热锅和冷柜旁白雾的水汽来源","章末思考题把烹饪时的白气和冷柜附近的白气放在一起讨论。","苏科版（2022年课标修订） · 八年级上册 · 印刷第 119 页",'mistJet',2]
  ],{dewGlass,mistJet});

  const streaks=(x,y,width,t,c=deep)=>repeat(3,i=>{
    const s=((t+i*25)%100)/100;
    return arrow(x+s*(width-21),y+i*8,x+s*(width-21)+20,y+i*8,c,1.5);
  });
  const drying=q=>[q?
    '两缕湿发起初均有 5 g 附着水。假设同温同湿下静风每分减少 0.2 g，通风时减少 0.4 g。比较吹风与无风下先干的是哪一缕。':
    '同温同湿，甲为基准液面，乙可改变面积和气流。为算例设蒸发速率与面积成正比，吹风使其增至 1.5 倍。比较平均速率时注意液体有无蒸完。',
    [P('经过时间',0,25,10,'min',.5),C('乙气流',['静风','通风'],1),...q?[]:[R('乙面积比例',1,2,1,'倍',.25)]],([t,k,r=1])=>{
      const rate=.2*r*(k?(q?2:1.5):1),left=Math.max(0,5-t*rate);
      return [paperChart(t+' min','乙剩 '+fmt(left)+' g')+
        repeat(2,j=>{
          const x=91+j*176,v=j?left:5-.2*t,w=j?r:1;
          return panel(x-78,39,156,121)+
            (j&&k?streaks(x-65,50,130,4*t):'')+
            (q?repeat(10,i=>path('M'+(x-59+12*i)+' 78q13 13 0 31t0 23','none',earth,2))+
              repeat(Math.ceil(v*2),i=>droplet(x-52+12*i,112+7*sin(i*73),river,.53)):
              vessel(x-32*w,75,64*w,57,.9*v/(5*w)))+
            words(x,151,label(j)+' · '+fmt(v)+' g',134,ink,14);
        })+slider(0,t,0,25),
        '经过 '+t+' min。乙面积为甲的 '+r+' 倍，'+(k?'通风':'静风')+'，干完约需 '+fmt(5/rate)+' min。'+
        (t?'本段甲平均 0.2 g/min，乙平均 '+fmt((5-left)/t,3)+' g/min。':'尚不能计算观测平均值。')+
        (k&&r!==1?'两项条件都变了，不能只归因于气流。':'')];
  },'复查变化条件'];
  const chill=q=>[[
    '在同样的表面上比较湿润与干燥。设蒸发每克需要 2.4 kJ，表面等效热容量为 0.6 kJ/℃。调节周围补充的热量比例。',
    '一块湿布起初含有 5 g 水。追踪布上水的减少量与温度计。假设蒸发每克吸热 2.4 kJ，热容量 1.2 kJ/℃。',
    '瓷砖不吸水。拖动蒸发进度，看表面水珠为什么会缩小。假设蒸发 1 g 水需 2.4 kJ，等效热容量 1.2 kJ/℃。'
  ][q]+' 起初 25 ℃，忽略其他热交换。',
    [P('水分散失',0,5,2,'g',.1),R('外界补热',0,100,40,'%',10),...q===0?[C('表面',['湿润','干对照'])]:[]],([m,r,k])=>{
      const v=k?0:m,Q=2.4*v,T=25-Q*(1-r/100)/(q?1.2:.6);
      let base=q===2?rect(17,123,157,19,slate)+frame(18,123,155,18,4,1,ice):
        rect(17,116,157,25,q?teal:peach,8)+(q?frame(23,119,145,19,15,4,mint):'');
      return [paperChart('蒸发 '+v+' g',temp(T,2))+base+
        (!k&&v<5?repeat(q===2?1:5,i=>droplet(q===2?94:39+28*i,106,river,Math.cbrt((5-v)/5)*(q===2?2.6:.86))):'')+
        (v?heatSign(52,63,5):'')+ledgers(192,58,[['蒸发所需',Q,teal,12],['环境补充',Q*r/100,amber,12],['表面供给',Q*(1-r/100),hot,12]],149,'kJ')+
        slider(0,m,0,5),
        (k?'干对照无水，调节的是对应湿样蒸发量 '+m+' g。':'水余 '+fmt(5-v)+' g。')+'环境承担 '+r+'%，表面供给 '+fmt(Q*(1-r/100))+' kJ。温度 '+temp(T,2)+'。'];
  },'核对能量来源'];
  const canal=q=>[q?'沿山前暗渠追水，切换俯视风场和剖面。假设出口连接一段明渠，比较三处地点受风和直射光影响的条件。':
    '扩大暗渠长度，比较同一股水在到达田间前的蒸发损失。模型假设每段明渠损失 2 份、暗渠 0.5 份，初始 100 份，忽略渗漏。',[P('经过渠段',0,10,7,'段'),R('地下段数',2,9,6,'段'),
      ...q?[C('显示',['地层剖面','风和日照'],1)]:[]],([p,d,k])=>{
    const x=33+29*p,u=33+29*d,y=85+4.9*p,left=100-Math.min(p,d)*.5-Math.max(0,p-d)*2;
    return [paperChart(p<=d?'暗渠':'明渠',q?'第 '+p+' 段':'剩 '+left+' 份')+
      rect(0,39,360,118,sky,2)+path('M0 58H'+(u-18)+'L'+u+' '+(85+4.9*d)+'L360 143V157H0Z',tea)+
      repeat(Math.ceil(d/2),j=>line(35+58*j,56,35+58*j,85+9.8*j,earth,5))+
      line(33,85,323,134,deep,8)+(q&&!k?'':sun(295,62,.87)+streaks(77,42,156,10*p))+
      repeat(3,j=>tree(302+18*j,128+j*4,.5))+
      drag(0,pin(x,y),29)+steps(11,p,0,0),
      '前 '+d+' 段位于地下，经过 '+p+' 段。'+(q?(k?'显示风与日照。':'查看剖面。')+(p<=d?'此段地下遮蔽较多。':'流至露天渠，水面暴露更多。'):
        '已蒸发 '+(100-left)+' 份。全程若均明渠会损失 20 份。')];
  },'核对地表暴露条件'];
  const exposed=()=>['模拟两种水分减少记录，一种只有表面逸出，另一种在恒定气压下内外同时剧烈汽化。对照气泡来源与液面变化。',[cycle(),C('观察',['室温浅盘','持续沸腾']),C('显示',['只看液面','颗粒去向'],1)],([p,k,h])=>{
    const level=82+.3*p;
    return [paperChart(k?'内部和表面':'液面',p+'% 进度')+vessel(68,62,224,93,(155-level)/93)+
      (k?repeat(12,i=>dot(85+17*i,150-(146-level)*((p*3+i*29)%100)/100,4,iceBlue,deep,1)):'')+
      (h?repeat(6,i=>arrow(92+34*i,level,92+34*i,level-23,cool,2)):dash(87,level,276,level,deep))+
      steps(101,p,0,0),p+'%，'+(h?'箭头标出表面逸出。':'只标液面。')+(k?'持续沸腾有内部气泡上升。':'室温下也可有表面蒸发。')+'两个进度为独立记录，不能按相同时间比较速度。'];
  },'核对汽化位置'];
  const atomize=()=>['同体积球形水滴被分成许多等体积小球。令原半径为 1，新半径为其 1/n，核对总表面积。改变蒸发质量，区分分散与吸热。',[P('半径缩小倍数',1,5,3,'倍'),R('随后蒸发量',0,3,1,'g',.25)],([n,m])=>{
    const count=n**3,N=Math.ceil(Math.sqrt(count)),r=5.1*3/n,gap=Math.min(26,108/Math.max(1,N-1));
    return [paperChart('分成 '+count+' 滴','总面积 '+n+' 倍')+
      dot(62,96,15.3,river)+arrow(91,96,138,96,cool,3)+
      repeat(count,i=>dot(232+(i%N-(N-1)/2)*gap,101+(Math.floor(i/N)-(N-1)/2)*gap,r,water,deep,.9))+
      bar(27,144,97,m,3,hot)+steps(5,n,0),
      '分散前后总量相同，'+count+' 滴的总面积是原来的 '+n+' 倍。图为蒸发前的水滴。随后蒸发 '+m+' g，按 2.4 kJ/g 吸热 '+fmt(2.4*m)+' kJ。'];
  },'分开面积和热量'];
  register([
    ["physics.design-a-single-variable-evaporation-comparison-and-normalize-loss-by-time","用同条件比较液面面积或气流对蒸发快慢的影响","同种液体在其他条件相同时，温度越高、表面积越大或液面上方空气流动越快，通常蒸发越快。比较不同时间段的平均蒸发速率，要用蒸发掉的质量除以所用时间。","人教版（2022课标） · 八年级上册 · 印刷第 73 页",'drying',0],
    ["physics.jiaoke8-upper-wind","用气流变化解释湿发变干快慢","章末问题讨论空气流动对水分蒸发的影响。","教科版（2022年课标修订） · 八年级上册 · 印刷第 124 页",'drying',1],
    ["physics.evaporation-cooling","用蒸发吸热解释表面降温","液体在表面可蒸发，蒸发需要能量。液体及附近物体因此可能降温，气流可把水蒸气带走。","人教版（2022课标） · 八年级上册 · 印刷第 74 页",'chill',0],
    ["physics.jiaoke8-upper-cool","从水分减少和降温记录判断蒸发吸热","本页用蒸发带走热量说明冷却现象。","教科版（2022年课标修订） · 八年级上册 · 印刷第 114 页",'chill',1],
    ["physics.sk8u-evaporation","从无沸腾的水面变化辨认蒸发吸热","本页从地面水迹消退等日常经验引出蒸发及其吸热现象。","苏科版（2022年课标修订） · 八年级上册 · 印刷第 99 页",'chill',2],
    ["physics.jiaoke8-upper-canal","用蒸发条件说明暗渠的输水特点","坎儿井示意图把地下暗渠与地表明渠分开标注。","教科版（2022年课标修订） · 八年级上册 · 印刷第 115 页",'canal',0],
    ["physics.sk8u-tunnel-water","从坎儿井剖面找出减少水分损失的线索","坎儿井示意图标有暗渠和明渠，可比较不同渠段的暴露情况。","苏科版（2022年课标修订） · 八年级上册 · 印刷第 100 页",'canal',1],
    ["physics.jiaoke8-upper-evaporate","按发生位置区分蒸发和沸腾","本页对照液体表面的蒸发与液体内部和表面的沸腾。","教科版（2022年课标修订） · 八年级上册 · 印刷第 112 页",'exposed'],
    ["physics.sk8u-spray-cooling","辨认喷雾降温中真正吸热的环节","练习中的喷雾风扇把水分散成细滴，可从表面积与吸热角度解释。","苏科版（2022年课标修订） · 八年级上册 · 印刷第 104 页",'atomize']
  ],{drying,chill,canal,exposed,atomize});

  // Finite-volume classroom model: no flux across the ends. Advective
  // transport only occurs when a comparison explicitly adds bulk flow.
  const spread=(source,steps,d,drift)=>{
    let a=source.slice();
    for(let t=0;t<steps;t++){
      const b=a.slice();
      for(let i=0;i<a.length-1;i++){
        const flux=d*(a[i]-a[i+1])+drift*a[i];
        b[i]-=flux;b[i+1]+=flux;
      }
      a=b;
    }
    return a;
  };
  const diffuser=q=>[[
    '静置且温度均匀，八格相互交换示踪物。拖动时间，点色柱读该格含量。用初始位置作对照。',
    '比较只扩散与叠加向右整体流动的记录。拖动时间后查看示踪物最集中的位置。',
    '在两端封闭的八格内观察混合。先用均匀起点，查看微粒抽样，再换成左半有色的起点。',
    '把左端少量示踪物当作花香。观察到达另一侧需要经历的时间，比较有气流与近似静止的空气。',
    '两块固体长期接触。慢放示相邻层交换成分，拉开接触面后只保留各自内部交换。时间格只代表先后。',
  ][q]+' 深色表示含量较高，色柱以当前最高格为满格。近似模型仅演示分布变化。',
    [P('时间格',0,80,q===4?58:22,'格',1,7000),R('采样格',1,8,q===3?7:5,'号'),
      C('对照',[
        ['从左端','从中部'],['静置','叠加流动'],['左半有色','已均匀'],['无明显气流','有气流'],['接触','分开']
      ][q],q===2?1:0)],([t,s,k])=>{
      const initial=series(8,i=>q===4||q===2?k&&q===2?12:i<4?24:0:i===(k&&q===0?3:0)?96:0);
      const a=q===4&&k?initial:spread(initial,t,q===4?.018:.29,k&&(q===1||q===3)?.17:0),m=Math.max(...a);
      return [paperChart('第 '+t+' 格时刻',s+' 号 · '+fmt(a[s-1])+' 份')+
        repeat(8,i=>{
          const x=16+41*i,h=66*a[i]/m;
          return tap(1,i+1,rect(x,54,40,96,i===s-1?sand:paper,4)+
            rect(x+1,122-h,38,h,q===3?plum:q===4?rock:deep,2)+words(x+20,143,i+1,28)+
            (q===2?repeat(4,j=>dot(x+6+9*j+3*sin(t*71+110*j),73+15*cos(j*190+37*t+i*90),2.5,clay)):''));
        })+(q===4?line(180,42,180,152,k?night:bronze,k?5:1.5,'5 4'):'')+
        (q===3?stemLeaf(14,58,.72):'')+steps(81,t,0,0),
        '第 '+t+' 时刻，'+s+' 号含 '+fmt(a[s-1])+' 份，总量 '+fmt(sum(a))+' 份。'+
        [k?'起初在中部。':'起初在左端。',k?'叠加整体流动，不能只归因于扩散。':'没有叠加整体流动。',k?'宏观各处保持同色，抽样微粒仍运动。':'从不均匀走向较均匀。',k?'气流也携带气味运动。':'只有相邻交换，空气无定向流动。',k?'两块分开，不交换成分。':'接触面两侧逐渐出现对方成分。'][q]];
  },'检查局部和整体'];
  const cups=q=>[[
    '保持内容物不变，拖动杯壁。容器用相同的前后深度，比较形状和所占空间。点右侧状态切换样品。',
    '同一份固态冰不融化不破碎，换到不同宽度的容器。再分别看水和水蒸气。比较每一种物态自身的变化。',
    '密闭容器中拖动活塞。分别看气体和较难压缩的液体。液体按体积不变近似，观察活塞何时接触液面。',
    '移动容器，看杯中液体的粒子是否只有随杯平移一种运动。点选杯子暂停整体运动，时间仍能推进。',
    '以相同的点数比较固液气的粒子间隔。拖动气体空间，结合散点疏密辨别物态。'
  ][q],[q===3?cycle('时间'):P(q===2?'压入行程':'容器宽度',q===2?0:90,q===2?65:170,q===2?35:130,q===2?'格':'格'),q===3?
      C('杯子',['静止','平移']):C('物态',q===2?['液态','气态']:phases,q===1?0:q===2?1:2)],([u,m])=>{
    const k=q===2?m+1:q===3?1:m,w=q===2||q===3?130:u,h=q===2?105-u:100,L=(q===2?5200:4500)/w,a=120-w/2+(q===3&&m?.83*u:0),
      top=151-(k===2?h:k===1?L:48),height=151-top;
    const box=vessel(a,151-h,w,h,k===1?L/h:0)+(k===0?rect(a+w/2-34,103,68,48,iceBlue,3,deep):'')+
      (k===2||q===2?rect(a,146-h,w,6,slate):'')+
      repeat(24,j=>{
        const fx=j%6,fy=Math.floor(j/6),dx=k===0?11:(w-12)/6,
          x=a+w/2+dx*(fx-2.5)+(k?sin(u*19+151*j)*3:0),y=top+height*(fy+.5)/4+(k?2.3*cos(u*13+j*35):0);
        return dot(x,y,3,k===0?cobalt:k===1?teal:plum);
      });
    return [paperChart(phases[k],q===3?m?'杯子平移':'杯子静止':'微粒 24 个')+
      (q===3?tap(1,+!m,box):drag(0,box,q===2?1:.5,q===2))+
      (q===3?'':tag(290,76,k===2?'充满空间':k===1?'体积不变':'形状固定',111)+tag(290,118,'高 '+fmt(height)+' 格',119))+
      (q===2?steps(66,u,0,0):q===3?steps(101,u,0,0):slider(0,u,90,170)),
      phases[k]+'。'+(q===3?'时间 '+u+'%，'+(m?'容器平移。':'容器静止。')+'微粒相对容器仍在运动。':
        (q===2?'压入 '+u+' 格。':'宽度 '+w+' 格。')+'所占截面积 '+fmt(k===0?68*48:k===1?w*L:w*h)+' 格²，'+
          (k===2?'在密闭空间内随容器改变。':k===1?q===2?(u===65?'活塞刚好到达液面。':'液面不变，上方留出空间。'):'宽度变大时液面降低。':'固体自身尺寸保持。'))];
  },'对照形状和体积'];
  const ordering=q=>[q?'用大小两种珠子作间隙类比。调节小珠半径，检查能否放在正方形四角大珠之间，珠子只作几何示意。':
    '以晶体内部排列的平面示意为例。沿图案移动观察框，比较相隔相同距离的两处图案是否能重合。没有规则不代表粒子之间没有作用。',[P(q?'小珠半径':'观察窗',q?2:0,q?12:6,q?6:2,q?'格':'列'),C('排列',q?['大珠相切','留出间隔']:['整齐重复','无序'])],([p,k])=>{
    const gap=q?36+8*k:25,limit=gap/Math.sqrt(2)-18,ok=p<=limit;
    const art=q?repeat(4,j=>bead(113+gap*((j%2)-.5),98+gap*(Math.floor(j/2)-.5),18,teal))+
      drag(0,dot(113,98,p,ok?gold:'#eb7f6e87',earth,1.4),1)+tag(264,97,'上限 '+fmt(limit),126):
        repeat(65,j=>{const i=j%13,y=j/13|0;return bead(29+25*i+6*k*sin(j*82),54+23*y+4*k*sin(j*135),7,i%2?teal:brass)})+
        drag(0,rect(18+p*25,42,97,112,'#e8f4ff30',3,rose,2)+rect(68+p*25,42,47,112,'none',3,night,2),25);
    return [paperChart(q?'大珠半径 18 格':'左右两列一组',q?ok?'可放入':'会重叠':k?'不重复':'重复')+art+steps(q?11:7,p,0,q?2:0),
      q?'中心间距 '+gap+' 格，空隙可容半径约 '+fmt(limit)+' 格。选定 '+p+' 格，'+(ok?'能容下。':'超过空隙。'):
      '从第 '+(1+p)+' 列起对照。'+(k?'两组局部排列不重复。':'每两列规则重复。')];
  },'检查结构模型'];
  register([
    ["physics.diffusion-colour-front","依据颜色分布的时间记录识别扩散","温度均匀的静置液体中，若排除明显的整体流动，色素逐渐散开可用粒子不停地做无规则运动解释。颜色均匀后粒子仍在运动。","教科版物理（平台教材） · 九年级上册 · 印刷第 3 页",'diffuser',0],
    ["physics.distinguish-diffusion-from-bulk-flow-with-a-tracer-control","用无搅拌对照区分扩散和整体流动","扩散源于粒子的无规则运动，会使物质从高浓度区域逐渐散到低浓度区域。宏观流动也能让颜色移动，探究宜减少扰动、统一溶液条件与判定终点，并用较稳定的材料作对照。","人教版（2022课标） · 九年级全一册 · 印刷第 12 页",'diffuser',1],
    ["physics.separate-uniform-diffusion-pattern-from-stopped-particle-motion","分清扩散后的宏观均匀和分子继续运动","两种物质接触后，彼此进入对方的现象叫扩散。即使混合已很均匀、各处颜色不再明显改变，分子仍不停地做无规则运动。整体看不出变化，不能说明分子静止。","鲁科版（五四学制，2022课标） · 九年级上册 · 印刷第 30 页",'diffuser',2],
    ["physics.suke8-lower-aroma","从诗中花香的传播识别气体扩散","页末练习用诗句中的花香引导解释分子运动。","苏科版（2022年课标修订） · 八年级下册 · 印刷第 105 页",'diffuser',3],
    ["physics.suke8-lower-diffuse","从固体相互渗入认识扩散","图示用长期接触的两种金属说明固体之间也能出现扩散。","苏科版（2022年课标修订） · 八年级下册 · 印刷第 102 页",'diffuser',4],
    ["physics.classify-a-snapshot-by-separate-shape-and-volume-observations","用形状和体积两栏判别常见物态","图1.1-2及正文用石块、液体和气球里的空气说明常见固、液、气三态的形状与体积特点。","北师大版（2022课标修订·郭玉英主编） · 八年级上册 · 印刷第7页",'cups',0],
    ["physics.sk8u-state-grid","用容器变化比较水的三态","冰块、水和水蒸气的讨论可按形状与体积两栏比较。","苏科版（2022年课标修订） · 八年级上册 · 印刷第 92 页",'cups',1],
    ["physics.use-particle-spacing-and-interactions-to-explain-compression-and-shape","用粒子间距与相互作用解释物态的形状和可压缩性","气体微粒间的空隙较大，气体受压时，微粒间的平均距离容易变小。液体微粒排列较紧密，倒入不同容器时能重新排列、改变形状，体积却不容易被压小。","人教版（2022课标） · 九年级全一册 · 印刷第 10 页",'cups',2],
    ["physics.suke9-upper-random-motion","区分杯子的整体运动与分子热运动","内能一节用分子无规则运动解释物体内部的能量。","苏科版（2022年课标修订） · 九年级上册 · 印刷第 38 页",'cups',3],
    ["physics.suke8-lower-states","用粒子间隔示意图辨认气体","图中用微粒间距离比较固液气三种状态，正文还介绍纳米。","苏科版（2022年课标修订） · 八年级下册 · 印刷第 104 页",'cups',4],
    ["physics.jiaoke8-upper-crystal","依据内部排列图区分晶体和非晶体","从雪花和常见固体的规则结构引出晶体分类。","教科版（2022年课标修订） · 八年级上册 · 印刷第 105 页",'ordering',0],
    ["physics.suke8-lower-spaces","比较有无间隙的微粒排列模型","本页给出微粒间有空隙的模型，并引入分子和扩散现象。","苏科版（2022年课标修订） · 八年级下册 · 印刷第 101 页",'ordering',1]
  ],{diffuser,cups,ordering});

  const mercury=(x,y,h,t,min,max,step,inkColor=hot)=>{
    const H=(t-min)*h/(max-min);
    return rect(x-8,y-6,16,h+16,paper,6,slate,1.5)+rect(x-4,y+h-H,8,H+12,inkColor,2)+
      dot(x,y+h+11,9,inkColor,slate,1.2)+repeat(Math.floor((max-min)/step)+1,i=>{
        const Y=y+h-i*step*h/(max-min);
        return line(x+10,Y,x+(i%5?17:22),Y,slate,i%5?1:1.5);
      });
  };
  const tempCompare=q=>{
    const lo=q===3?-240:q===2?10:-25,hi=q===3?-120:q===2?40:25;
    return [[
      '两个地点共用一条摄氏刻度。把读数分别拖过零点，读两者之间的跨度和有向变化。',
      '复原冰箱两个分区的温度记录。切换分区温度，确认数值更低的位置，再交换比较方向。这里只比较记录。',
      '纸面估计先行，打开测量栏再比较两数误差。调整估测，观察测量结果是否随估测改变。',
      '两份材料的临界温度仅作负数比较。调节上方标记，让甲的临界温度高于乙，观察与零点的远近。'
    ][q],[P(q===2?'估测':'甲',lo,hi,[6,5,25,-180][q],'℃',q===3?5:1),R(q===2?'测量':'乙',lo,hi,[-7,-15,21,-210][q],'℃',q===3?5:1),
      C('查看',q===2?['只看估测','核对测量']:['从甲到乙','从乙到甲'],q===2?1:0)],([a,b,k])=>{
      const X=v=>32+296*(v-lo)/(hi-lo),unknown=q===2&&!k,delta=k&&q!==2?a-b:b-a,n=q===3?24:q===2?30:50;
      const names=q===2?['估测','实测']:['甲','乙'];
      return [paperChart(unknown?'估测记录':'相差 '+temp(abs(a-b)),unknown?'未展开':q===2?'核对实测':a===b?'等温':a>b?'甲较高':'乙较高')+
        line(32,100,328,100,slate,3)+repeat(n+1,i=>line(32+296*i/n,100,32+296*i/n,i%5?107:112,slate,1.3))+
        repeat(2,j=>{
          if(j&&unknown)return '';
          const p=j?b:a,x=X(p),y=j?141:62,c=j?teal:clay;
          return drag(j,line(x,y,x,100,c,2)+dot(x,100,5,c)+tag(clamp(x,65,295),y,names[j]+' '+temp(p),120,j?mint:peach),296/(hi-lo));
        })+(q!==2&&a!==b?arrow(X(k?b:a),94,X(k?a:b),94,rose,2):'')+(lo<0&&hi>0?line(X(0),81,X(0),121,night,2.5):'')+
        slider(0,a,lo,hi),
        names[0]+' '+temp(a)+'，'+names[1]+' '+temp(b)+'。'+(unknown?'测量标记尚未展开。':
        (q===2?'测量减估测':k?'从乙到甲':'从甲到乙')+'变化 '+temp(delta)+'，相差 '+temp(abs(delta))+'。')];
    },'核对有向变化'];
  };
  const tactile=q=>[q?'两名观察者同看一杯水。改变此前接触的条件，比较感受记录能否代替同一时刻的测温。':
    '模拟久置的金属、木材与泡沫块，三者与环境同温。比较文字感受和传感器数值。仅用预录的感受词。',
    [P('测得温度',16,27,22,'℃'),C('对象',q?['此前较凉','此前较暖']:['金属','木材','泡沫']),C('工具',['感受词','温度记录'],1)],([v,k,h])=>{
      const impression=q?k?'偏凉':'偏暖':['偏凉','不太凉','较暖'][k];
      return [paperChart(q?'同一杯水':'同一室温',h?temp(v):impression)+
        (q?vessel(52,58,111,89,.65)+tag(108,65,k?'先前较暖':'先前较凉',124):repeat(3,j=>tap(1,j,
          rect(24+j*61,72,56,50,[steel,rock,paper][j],4,j===k?rose:slate,j===k?3:1)+
          words(52+j*61,141,['金属','木材','泡沫'][j],57))))+
        mercury(246,51,86,v,10,30,2)+tag(310,110,h?temp(v):impression,75)+steps(12,v,0,16),
        '模拟记录 '+temp(v)+'。'+(q?k?'此前较暖，':'此前较凉，':['金属','木材','泡沫'][k])+'感受为“'+impression+'”。'+(h?'仪器数值便于同一标尺比较。':'感受词不能充当温度单位。')];
  },'区分感觉与读数'];
  const customScale=()=>['模拟刻度 B 与摄氏刻度 C 等分，两者满足 B = aC + b。拖动摄氏读数，再改变对应零点，看相对 10 ℃ 的差是否受影响。',[P('摄氏值',-10,30,20,'℃'),R('倍率 a',1,4,2,'倍'),R('零点 b',-20,20,10,'格',5)],([v,a,b])=>{
    const x=33+(v+10)*7.35;
    return [paperChart('C = '+v,'B = '+(a*v+b))+
      repeat(2,j=>line(33,79+32*j,327,79+32*j,slate,2)+repeat(41,i=>{
        const x=33+i*7.35,y=79+32*j,t=i-10;
        return line(x,y,x,y+(j?1:-1)*(i%5?5:11),slate,1.2)+(i%10?'':words(x,j?142:60,j?t*a+b:t,54,j?deep:clay,13));
      }))+drag(0,dash(x,65,x,127,rose)+pin(x,94),7.35)+steps(41,v,0,-10),
      temp(v)+' 对应 '+a+' × '+v+' + ('+b+') = '+(a*v+b)+'。相对 10 ℃ 变化 '+(v-10)+' ℃，B 变化 '+a*(v-10)+' 格。'];
  },'核对零点与温差'];
  const calibrate=q=>[[
    '已知 0 ℃ 与 100 ℃ 对应液柱长度。假设两点间均匀变化。调节细管截面型号，看同温时液柱长度是否相同。',
    '比较液柱高度和电子示数，改变同一温度。先隐藏标定再恢复，思考单独看到一根液柱能否准确报告温度。',
    '零上和零下共用同一根刻度。调节分度值，从零线起逐格数到液柱顶。负号应在何时出现？',
    '20 ℃ 和 30 ℃ 之间插入不同数量的短刻线。观察相同液柱位置，看一格代表多少度。'
  ][q],[P(q===2?'离零格数':q===3?'区间进度':'温度',q===2?-5:0,q===2?5:100,q===2?-3:q===3?60:45,q===2?'格':q===3?'%':'℃'),
    q===2?R('每格',1,4,2,'℃'):q===3?C('短线数',['4 条','9 条','19 条']):C('观察',q?['未标定','已标定']:['细管','较粗管'],q)],([v,k])=>{
      const h=q===0&&k?55:95,low=q===2?-5*k:q===3?20:0,high=q===2?5*k:q===3?30:100,
        T=q===2?v*k:q===3?20+v/10:v,step=q===2?k:q===3?[2,1,.5][k]:10,Y=145-(T-low)*h/(high-low);
      return [paperChart(q===1&&!k?'刻度未标':temp(T),q===0?(k?'较粗管':'细管'):q===1?'电子 '+temp(T):'每格 '+temp(step))+
        mercury(84,145-h,h,T,low,high,step)+
        (q===1&&!k?'':words(138,151,low,51)+words(138,150-h,high,51))+
        drag(0,pin(84,Y)+dash(95,Y,196,Y,rose),-h/(q===2?10:100),true)+
        tag(271,103,q===0?fmt(100*h/95*v/100)+' mm':q===2?v+' 格':q===3?(10/step-1)+' 条短线':temp(T),129)+
        slider(0,v,q===2?-5:0,q===2?5:100),
        '液柱示意温度 '+temp(T)+'。'+[
          (k?'较粗管':'细管')+'，零线至顶端 '+fmt(v*h/95)+' mm。此管 100 ℃ 对应 '+fmt(100*h/95)+' mm。',
          k?'液体膨胀使顶端升高，刻度与电子记录对应。':'液柱只有相对位置，需用已知温度标定。',
          '零线'+(v<0?'向下':'向上')+abs(v)+' 格，每格 '+temp(k)+'。',
          (10/step-1)+' 条短线形成 '+10/step+' 个间隔，每格 '+temp(step)+'。'
        ][q]];
  },'检查标定和分度'];
  const probe=q=>[[
    '在纸面记录中判断 60 ℃ 样杯的测温条件。玻璃泡要在液面下且不碰杯底，选合适量程再等示数稳定。',
    '移动玻璃泡和杯子相对位置。记录泡是否全部入水、与底壁是否接触。绿色仅表示位置满足。',
    '同时拖动温度计和观察者眼睛。先查玻璃泡位置，再看眼睛是否与液柱顶端齐平。',
    '液柱与前方刻线有距离。拖动视线追踪与前置标尺的交点，查哪个高度能减少视差。'
  ][q],[P(q>=2?'眼睛相对高度':'玻璃泡距底',q>=2?-18:8,q>=2?18:68,q>=2?8:29,'格'),
    q===3?R('液柱高度',10,56,32,'格'):q===2?R('玻璃泡距底',8,50,36,'格'):C('横向',['居中','贴壁']),
    ...q===0?[C('量程上限',['50 ℃','100 ℃'],1),C('记录',['提前','稳定'],1)]:[]],([t,k,b,c])=>{
    const p=q===3?21:q===2?k:t,v=q>=2?t:0,x=q<2&&k?182:123,base=154-p,top=q===3?base-11-k:base-28,inWater=p<=46,good=inWater&&p>9&&(q>=2||!k);
    const note=q===0&&!b?'超量程':!inWater?'未完全入液':!good?'接触杯壁或底':q===0&&!c?'示数未稳':v?'视线偏离':'位置满足';
    return [paperChart(q===3?'液柱高 '+k+' 格':'泡距底 '+p+' 格',note)+vessel(55,77,136,77,55/77)+
      drag(q>=2?1:0,q===3?mercury(x,base-67,56,k,0,56,7):mercury(x,base-45,34,40,0,80,10),-1,true)+
      (q>=2?line(x,top,281,top-v,rose,1.8)+dash(x,top,289,top,ink)+
        drag(0,tinyEye(288,top-v),-1,true)+line(163,top-16,163,top+16,slate,2)+dot(163,top-v*40/(281-x),3,rose):
        tag(274,99,q?'水深 55 格':b?'上限 100 ℃':'上限 50 ℃',146))+
      slider(0,t,q>=2?-18:8,q>=2?18:68),
      (q===3?'液柱 '+k+' 格，':'泡中心距底 '+p+' 格，')+(q>=2?'视线相对高度 '+v+' 格。':k?'贴壁。':'居中。')+
        (q===0?'上限 '+(b?100:50)+' ℃，'+(c?'稳定记录。':'提前读数。'):'')+note+'。刻线仅标示位置，不作温度读数。'];
  },'核查测量条件'];
  register([
    ["physics.celsius-zero-crossing","跨过零摄氏度比较温度记录","摄氏温度轴上，负数在零以下。跨过零点时要合并零点两侧的温差，不能只比较数值的绝对值。","沪科技版物理（平台教材） · 九年级全一册 · 印刷第 3 页",'tempCompare',0],
    ["physics.jiaoke8-upper-zones","用冰箱分区记录比较温度","拓展任务要求把电冰箱内部不同位置的温度画在图上。","教科版（2022年课标修订） · 八年级上册 · 印刷第 104 页",'tempCompare',1],
    ["physics.keep-temperature-estimates-and-sensor-results-in-distinct-table-cells","温度估测和测量结果各记一格","表1.1-2在同一对象下设估测和温度计测量两行，表头保留摄氏单位。","北师大版（2022课标修订·郭玉英主编） · 八年级上册 · 印刷第11页",'tempCompare',2],
    ["physics.suke9-upper-critical-temperature","在负温标上比较两种材料的临界温度","超导研究事例介绍不同材料的临界温度以及发展变化。","苏科版（2022年课标修订） · 九年级上册 · 印刷第 88 页",'tempCompare',3],
    ["physics.compare-temperature-readings-before-trusting-a-touch-description","把触感词与可比较的实际温度记录分列","图1.1-4并列室内久置的金属块、木块和泡沫塑料块，讨论靠触感判断冷热的可靠性。","人教版（2022课标） · 八年级上册 · 印刷第58页",'tactile',0],
    ["physics.lk54-9a-sensation-reading","区分冷热感受与可复核的温度测量","冷热感受会受到此前接触条件的影响。比较温度时要用合适的测温工具，保留测量对象、时刻、数值和单位，避免把不同观察者的感受当作同一标尺。","鲁科版（五四学制，2022课标） · 九年级上册 · 印刷第 2 页",'tactile',1],
    ["physics.lk54-9a-scale-origin","在温标换算中分清零点偏移与温差倍率","在等分温标之间换算，先找每变化一度时另一标尺变化多少，再看零点对应的读数。求两次读数之差时相同的偏移量会抵消。","鲁科版（五四学制，2022课标） · 九年级上册 · 印刷第 6 页",'customScale'],
    ["physics.explain-a-liquid-in-glass-thermometer-reading-by-thermal-expansion-and-calibration","用液体热胀与刻度标定解释液体温度计为何能显示温度","常用液体温度计利用感温液体热胀冷缩的性质。温度升高，液体膨胀，细管中的液柱上升。要读出温度，还需要用已知温度标定液柱高度和温度的对应关系。","人教版（2022课标） · 八年级上册 · 印刷第 59 页",'calibrate',0],
    ["physics.jiaoke8-upper-thermometer","按温度变化时可观测的量辨别温度计","本页从冷热程度引出不同形式的温度计。","教科版（2022年课标修订） · 八年级上册 · 印刷第 101 页",'calibrate',1],
    ["physics.read-below-zero-thermometer-marks-by-checking-scale-direction-and-division-value","读零下温度时核对刻度方向与每格数值","读温度计时，先看液柱顶端在 0 ℃ 刻线的哪一侧，再按分度值数格。在示数向上增大的温度计上，若每格表示 2 ℃，液柱顶端在零线下第三格，应记为 −6 ℃。","人教版（2022课标） · 八年级上册 · 印刷第 63 页",'calibrate',2],
    ["physics.sk8u-degree-divisions","从温标的标记间隔读出一小格的温度","摄氏温标说明与液体温度计图展示刻度怎样表示温度。","苏科版（2022年课标修订） · 八年级上册 · 印刷第 93 页",'calibrate',3],
    ["physics.check-thermometer-range-bulb-placement-equilibration-and-eye-level-before-recording","检查温度计的量程、玻璃泡位置和稳定读数时机","先检查温度可能落在仪器量程内，再使玻璃泡完全浸入待测液体，不碰杯底和杯壁。示数稳定后在待测液体中读取，让视线与液柱顶端齐平。接触其他物体或过早读取可能改变读数。","人教版（2022课标） · 八年级上册 · 印刷第 61 页",'probe',0],
    ["physics.sk8u-bulb-placement","核对被测液体与玻璃泡的位置关系","本页示意图呈现玻璃泡的位置和读数时视线的高度。","苏科版（2022年课标修订） · 八年级上册 · 印刷第 94 页",'probe',1],
    ["physics.jiaoke8-upper-eye-level","检查液体温度计的读数视线和测量位置","图中给出测温泡位置与读取液柱顶端的视线示例。","教科版（2022年课标修订） · 八年级上册 · 印刷第 103 页",'probe',2],
    ["physics.sk8u-line-of-sight","按液柱顶端位置辨认正确的读数视线","练习图并列给出数种温度计摆放方式和观察视线。","苏科版（2022年课标修订） · 八年级上册 · 印刷第 97 页",'probe',3]
  ],{tempCompare,tactile,customScale,calibrate,probe});

  const ch=4.2;
  const heatTwin=q=>[q?'甲水与乙沙均取 200 g，初温相同，示例比热容分别取 4.2 和 0.84 J/(g·℃)。调乙功率，核对两条曲线使用相同热量吗？':
    '甲样 200 g，比热容 2 J/(g·℃)。乙样比热容 4 J/(g·℃)。调乙质量和净吸热功率，再比较曲线。同温起始，甲 40 W。绿线甲，红线乙。',
    [P('净加热时间',0,120,68,'s'),R('乙净功率',20,80,q?60:40,'W',5),q?C('参照',['同时间','同热量']):R('乙质量',100,400,200,'g',25)],([t,P0,m])=>{
      const B=q?200:m,ca=q?ch:2,cb=q?.84:4,A=u=>20+40*u/200/ca,B0=u=>20+P0*u/B/cb,ta=q&&m?t*P0/40:t,va=A(ta),vb=B0(t);
      return [paperChart('甲 '+temp(va,2),'乙 '+temp(vb,2))+
        plot(0,120,20,q?80:46,t,B0,{alt:A,unit:'s',knots:[0,120]})+
        ledgers(216,71,[['甲',ta*40,teal,9600],['乙',t*P0,hot,9600]],128,'J',52)+slider(0,t,0,120),
        '绿线甲 '+fmt(ta)+' s，净吸热 '+fmt(40*ta)+' J。红线乙 '+B+' g，'+P0+' W，'+t+' s，吸热 '+t*P0+' J。'+
        (q&&m?'右侧把甲按同热量折算，左图仍用同一时刻。':!t?'尚未吸热。':40*ta===t*P0&&B===200?'质量、实际吸热一致，可比较温升。':'未控制质量或实际吸热。')];
  },'核对实际功率与质量'];
  const rates=()=>['两杯质量均为 100 g，净吸热功率均为 50 W。甲用 60 s 升温 10 ℃。改变乙的时间与温升，算出每升高 1 ℃ 需要多少秒。',[P('乙用时',10,90,45,'s'),R('乙温升',2,15,6,'℃')],([t,v])=>{
    const a=t/v;
    return [paperChart('乙 '+fmt(a)+' s/℃',a===6?'耗时相同':a>6?'乙每度较慢':'甲每度较慢')+
      frame(33,43,292,111,9,5)+arrow(33,154,339,154,slate,1.4)+arrow(33,154,33,37,slate,1.4)+
      line(33,154,33+60*292/90,80,teal,3)+line(33,154,33+t*292/90,154-v*7.4,clay,3)+
      drag(0,pin(33+t*292/90,154-v*7.4),292/90)+steps(81,t,0,10),
      '横轴每格 10 s，纵轴每格 3 ℃。绿色甲每度 6 s，红色乙 '+t+' s ÷ '+v+' ℃ ≈ '+fmt(a)+' s/℃。乙比热容约 '+fmt(.5*a)+' J/(g·℃)。'];
  },'核对温升与时间'];
  const heatBudget=q=>[[
    '同质量水和模拟干地层昼夜吸放相同热量。改变放热幅度，跟踪两处材料从 25 ℃ 起的温度。仅比较材料，不直接预测气温。',
    '两份液体初温都为 25 ℃。试着保持质量相同，再改变乙质量，比较相同吸热下的温升。',
    '两种冷却液各 1 kg。将温升上限从低向高调，比较可带走的热量。设一轮循环中液体不发生相变。',
    '甲水乙沙各 1 kg，在 25 ℃ 附近吸收或放出相同热量。核对有多少能量穿过边界，不把热量当作样品含有的物质。'
  ][q]+' 比热容用 kJ/(kg·℃) 计，甲水取 4.2。',
    [q===2?P('温升上限',1,15,7,'℃'):P('热量',0,16,12,'kJ',.5),
      [C('时段',['白天吸收','夜间放出']),R('乙质量',.5,2,1,'kg',.25),R('乙比热容',1,4,2,'kJ/(kg·℃)',.5),C('方向',['吸热','放热'])][q]],([v,k])=>{
      const dir=(q===0||q===3)&&k?-1:1,cb=q===2?k:q===1?2:.84,m=q===1?k:1,cooling=q===2,A=cooling?v*ch:v/ch,B=cooling?v*cb:v/(cb*m);
      let a=q?board(ice):board(k?dusk:sky)+(k?dot(44,59,10,ivory):sun(44,59,.75));
      a+=titleBar(cooling?'温升 '+temp(v):(dir<0?'放出 ':'吸收 ')+v+' kJ',cooling?'带走热量':'初温 25 ℃');
      return [a+repeat(2,j=>{
        const x=16+j*172,h=j?B:A;
        return panel(x,47,156,110)+words(x+78,72,label(j)+' · '+(cooling?fmt(h)+' kJ':temp(25+dir*h,2)),141)+
          bar(x+16,87,123,h,cooling?63:20,j?clay:river)+
          (cooling?curve([[x+17,125],[x+52,125],[x+52,139],[x+111,139],[x+111,124],[x+136,124]],j?clay:river,4):
          v?heatSign(x+41,129,5,dir>0):'');
      })+slider(0,v,cooling?1:0,cooling?15:16),
      '乙 '+m+' kg，甲 1 kg。乙比热容 '+cb+' kJ/(kg·℃)。'+
      (cooling?'升温 '+temp(v)+' 时，甲吸收 '+fmt(A)+' kJ，乙吸收 '+fmt(B)+' kJ。':
        '各'+(dir>0?'吸热':'放热')+' '+v+' kJ，甲变化 '+temp(dir*A,2)+'，乙变化 '+temp(dir*B,2)+'。')];
  },'对照单位质量的温升'];
  const equalQ=()=>['只看净吸热量。甲固定 40 W 加热 45 s，乙功率可调。移动乙时间标尺，寻找与甲吸热量相同的点。',[P('乙时间',0,100,45,'s'),R('乙功率',20,80,60,'W',5)],([t,w])=>{
    const goal=1800/w;
    return [paperChart('甲 1800 J','乙 '+w*t+' J')+plot(0,100,0,8000,t,u=>u*w,{unit:'s',knots:[0,100],reference:1800})+
      tag(282,74,'相等时刻',116)+tag(282,119,fmt(goal)+' s',116,mint)+steps(101,t,0,0),
      '乙 '+w+' W × '+t+' s = '+w*t+' J。'+(w*t===1800?'相等。':w*t<1800?'乙尚少。':'乙已经超过。')+'相等点在 '+fmt(goal)+' s，横虚线为甲，纵轴 J。'];
  },'核对等热量'];
  const heatTrial=()=>['模拟同一电流下的串联电热。甲 10 Ω，乙可调。各有 100 g 水，忽略容器吸热。把乙的散热或水量改动后，温升还能直接比较吗？',[P('时间',0,120,60,'s'),R('电流',.5,2,1,'A',.25),R('乙电阻',5,30,20,'Ω'),C('乙条件',['同条件','散失一半','水量加倍'])],([t,i,r,k])=>{
    const A=i*i*10*t,B=i*i*r*t;
    return [paperChart('甲 '+fmt(A)+' J','乙 '+fmt(B)+' J')+
      repeat(2,j=>{
        const x=36+171*j,T=(j?B:A)/420/(j&&k?2:1);
        return vessel(x,43,111,75,j&&k===2?.85:.47)+curve(series(29,l=>[x+14+3*l,102+6*sin(l*97)]),hot,2.6)+
          tag(x+56,140,'升 '+temp(T,2),134);
      })+steps(121,t,0,0),
      t+' s、'+i+' A，乙 '+r+' Ω。上方为两电阻的产热量。'+(k===1?'乙水只吸收一半，散热不同。':k===2?'乙水量加倍，不宜只比较温升。':'两杯条件一致。')];
  },'检查电热对照'];
  const calculateQ=q=>[q===1?'绿色条代表质量，蓝色条为升温格数。固定每千克每升高 1 ℃ 吸收的热量，观察质量和温差分别加倍的结果。':
    '两条温度线代表初态和末态。假设全程无相变，输入温度和质量计算热量。比热容用 kJ/(kg·℃) 计。',
    [q===1?P('温升',1,10,4,'℃'):P('末温',5,80,45,'℃'),R('质量',.25,3,1.5,'kg',.25),
      q===0?R('比热容',.5,4,2,'kJ/(kg·℃)',.5):C('材料',['水 4.2','金属 0.5'],q===2?1:0),
      ...q===2?[R('初温',5,75,60,'℃')]:[]],([v,m,k,t=20])=>{
    const c=q?k?.5:4.2:k,delta=q===1?v:v-t,Q=m*c*abs(delta);
    return [paperChart(delta>0?'吸热':delta<0?'放热':'温差为零',fmt(Q,3)+' kJ')+
      (q===1?bar(35,62,288,m,3,teal)+repeat(10,i=>rect(35+i*29,107,25,30,i<v?blue:paper,4)):
        repeat(2,i=>{const x=61+i*166,s=i?v:t;return mercury(x,50,89,s,0,80,5)+tag(x+73,98,temp(s),87)}))+
      slider(0,v,q===1?1:5,q===1?10:80),
      '比热容 '+c+'，质量 '+m+' kg，'+(q===1?'升高 '+v+' ℃。':'从 '+temp(t)+' 到 '+temp(v)+'。')+
        '热量大小 '+c+' × '+m+' × '+abs(delta)+' = '+fmt(Q,4)+' kJ，即 '+fmt(Q*1000)+' J。'];
  },'核对质量和温差'];
  register([
    ["physics.infer-heat-capacity-from-matched-heating-and-temperature-time-curves","对齐加热功率与样品质量，再读温度—时间图比较比热容","取等质量的两种物质，在物态不变、实际吸热功率相同的条件下加热相同时间，温升较小的比热容较大。用相同加热器作比较时，还要尽量保持容器和散热条件相同。","人教版（2022课标） · 九年级全一册 · 印刷第 2 页",'heatTwin',0],
    ["physics.suke9-upper-heating-record","从同一时间的升温记录比较吸热能力","水与沙的温度记录用于比较质量和吸收热量相同时的温升。","苏科版（2022年课标修订） · 九年级上册 · 印刷第 42 页",'heatTwin',1],
    ["physics.normalize-heating-time-by-temperature-rise-before-inferring-specific-heat","比较不同升温终点时先按实际温升归一","练习与应用比较两种液体达到不同沸点前的吸热。","人教版（2022课标） · 九年级全一册 · 印刷第7页",'rates'],
    ["physics.separate-heat-buffer-material-comparison-from-local-weather-claims","用同热量对照解释水的热缓冲作用","图13.1-4用海边和沙漠的昼夜温差比较不同材料吸放热后的变化。","沪科技版（五四学制·2022年课标修订） · 九年级上册 · 印刷第 6 页",'heatBudget',0],
    ["physics.specific-heat-comparison","在等质量吸热时比较温升","质量、吸收能量相同时，比热容大的物质温度变化较小。比较时应尽量减少不同散热的干扰。","人教版（2022课标） · 九年级全一册 · 印刷第 3 页",'heatBudget',1],
    ["physics.suke9-upper-cooling-medium","比较冷却液带走热量的能力","练习用循环冷却说明水的比热容较大在生活中的价值。","苏科版（2022年课标修订） · 九年级上册 · 印刷第 45 页",'heatBudget',2],
    ["physics.suke9-upper-heat-quantity","用热量描述传递过程中的能量","海水与沙子的温度差引出热量含义和物质吸热特点。","苏科版（2022年课标修订） · 九年级上册 · 印刷第 41 页",'heatBudget',3],
    ["physics.suke9-upper-heat-evidence","检查两份样品吸热相同的证据","复习页回看水与沙吸热升温的比较，讨论怎样保证提供相等的热量。","苏科版（2022年课标修订） · 九年级上册 · 印刷第 54 页",'equalQ'],
    ["physics.suke9-lower-controls","用温升记录比较电热时需控制哪些量","可用液体的温升比较电阻丝产生的热量，要保持液体种类、质量和散热条件相同。若研究电阻大小的影响，还应让通过电阻丝的电流和通电时间相同。","苏科版（2022年课标修订） · 九年级下册 · 印刷第 13 页",'heatTrial'],
    ["physics.calculate-sensible-heat-with-the-actual-temperature-change","用实测温差和质量计算不变物态时的吸放热量","同一种物质不发生相变且比热容在温区内可视作定值时，吸收或放出热量的大小等于比热容、质量与温度变化量大小的乘积。降温用初温减末温表示放热的正值。","人教版（2022课标） · 九年级全一册 · 印刷第 3 页",'calculateQ',0],
    ["physics.suke9-upper-specific-heat-unit","读懂比热容数值中每千克和每摄氏度","单位质量的某种物质在物态不变时，温度升高 1 ℃ 所吸收的热量，数值上等于它的比热容。水的比热容约为 4.2×10³ J/(kg·℃)，即 1 kg 水升温 1 ℃ 约吸热 4200 J。","苏科版（2022年课标修订） · 九年级上册 · 印刷第 43 页",'calculateQ',1],
    ["physics.suke9-upper-temperature-difference","从初末温度算吸收或放出的热量","热量计算式把温度变化量同物质质量和比热容相乘。","苏科版（2022年课标修订） · 九年级上册 · 印刷第 44 页",'calculateQ',2]
  ],{heatTwin,rates,heatBudget,equalQ,heatTrial,calculateQ});

  const equil=q=>[[
    '温水和较冷的有限空气层组成隔热整体。只看热量交换。观察两边温度接近后，能量能否自行集中回温水。',
    '观察高处水流和高温向低温传热的方向。改变两侧温度，再看传热箭头是否总与水流方向一致。水流仅作并列类比。',
    '金属块甲与乙接触。甲热容量 100 J/℃，乙可调。拖动热平衡进度，观察相同热量对不同热容量的影响。',
    '两块同种金属，甲热容量 100 J/℃。调节乙质量，在等温与不等温之间切换。质量能单独决定方向吗？'
  ][q]+' 进度为达到热平衡前已转移的能量比例，并非按时间匀速。',[cycle('交换进度',55),R(q?'甲初温':'初温',20,80,60,'℃',5),
    q===3?R('乙质量倍数',1,6,2,'倍'):q===2?R('乙热容量',50,400,250,'J/℃',50):R('乙初温',10,70,20,'℃',5),
      ...q===3?[C('乙初温',['同甲','20 ℃'],1)]:[]],([p,a,k,d])=>{
    const b=q===3?d?20:a:q===2?20:k,C=q===2?k:q===3?k*100:q===0?350:100,
      Q=(a-b)*100*C/(100+C)*p/100,A=a-Q/100,B=b+Q/C,no=p===100||a===b;
    const pair=repeat(2,j=>{
      const x=67+226*j,T=j?B:A;
      return q===0?(j?cloud(291,77,1.06,water):vessel(32,46,74,70,.64))+
        tag(x,139,temp(T,2),107):rect(x-40,106-(j?Math.min(60,C/6):38),80,j?Math.min(60,C/6):38,T>=40?boilRed:water,4,steel,1)+tag(x,136,temp(T,2),115);
    });
    return [paperChart('已交换 '+fmt(abs(Q))+' J',no?'无净传热':A>B?'甲 → 乙':'乙 → 甲')+pair+
      (no?tag(180,92,'同温',77):arrow(A>B?119:241,92,A>B?241:119,92,hot,3))+
      (q===1?path('M119 41H159L195 72H237','none',river,6)+arrow(163,46,192,69,deep,2):
        bar(124,112,112,p,100,teal))+
      steps(101,p,0,0),
      '进度 '+p+'%，初温甲 '+temp(a)+'、乙 '+temp(b)+'，乙热容量 '+C+' J/℃。'+
      '甲 '+temp(A,2)+'，乙 '+temp(B,2)+'。'+(no?'无净传热。':A>B?'热量由甲传给乙。':'热量由乙传给甲。')+
      (q===0?'能量仍在整体内。':q===1?'高处水向低处流。':'达到热平衡时同温。')];
  },'核对能量去向'];
  const sink=()=>['理想化热模型，散热片恒为 25 ℃，芯片热容量 10 J/℃，初温也为 25 ℃。每秒散热的焦耳数 = 温差 × 散热系数。观察温度趋稳前后的收支。',[P('时间',0,60,18,'s'),R('发热功率',5,25,15,'W'),R('散热系数',1,4,2,'W/℃')],([t,p,h])=>{
    const T=u=>25+p/h*(1-Math.exp(-u*h/10)),q=h*(T(t)-25);
    return [paperChart('芯片 '+temp(T(t),2),'净增 '+fmt(p-q,3)+' W')+
      plot(0,60,25,50,t,T,{unit:'s',reference:25+p/h})+
      rect(241,56,83,34,night,5)+repeat(7,j=>rect(244+11*j,93,7,31,steel,2))+
      (t?heatSign(255,91,4,false):'')+bar(241,132,86,q,p,teal)+steps(61,t,0,0),
      '已过 '+t+' s，发热 '+p+' W，系数 '+h+' W/℃，散热 '+fmt(q,4)+' W。芯片趋近 '+temp(25+p/h,2)+'，稳态下仍向散热片放热。'];
  },'核对稳定状态'];
  const rubbing=q=>[q?'同一物体热容量 20 J/℃，初温 20 ℃。分别由温差传热或摩擦做功得到能量。比较相同终温能否证明能量输入方式相同。':
    '水平滑动时木块与桌面合看作系统。初始动能 30 J，滑动摩擦力恒定。调节位移，检查机械能减少和内能增加是否相等。忽略其他能量转移。',
    [q?P('输入能量',0,75,40,'J'):P('滑行目标',0,10,4,'m',.1),q?C('来源',['热传递','摩擦做功']):R('摩擦力',3,10,5,'N')],([t,k])=>{
      const s=q?t:Math.min(30/k,t),E=q?t:k*s,x=q?48+s*3.3:37+s*28;
      return [paperChart(q?'输入 '+t+' J':'已滑 '+fmt(s)+' m',q?temp(20+t/20,2):'内能增 '+fmt(E)+' J')+
        deck(13,123,334)+(q&&!k?rect(45,86,265,37,peach,5)+heatSign(107,105,9):
          drag(0,rect(x-22,83,44,39,amber,4,earth)+(q||E<30?arrow(x+16,74,x-19,74,rose,2.5):''),q?3.3:28))+
        bar(39,144,285,E,q?75:30,hot)+slider(0,t,0,q?75:10),
        q?(k?'摩擦做功':'由温差传热')+'输入 '+t+' J，升温 '+temp(t/20,2)+'。相同终温不能判定来源。':
        '目标 '+t+' m，阻力 '+k+' N。到 '+fmt(30/k)+' m 时停止。剩余动能 '+fmt(30-E)+' J，转入内能 '+fmt(E)+' J。'];
  },'核对跨界方式'];
  const gasWork=q=>[q?'气体为系统。压缩对气体做功记正，膨胀对外做功记负，热量流入为正。改变外界传热，比较内能变化。活塞位移只表示方向。':
    '同一隔热气体先被压缩，再推动活塞。分两段记功，用内能改变的代数和检查方向。图按功的进度变化，不作压强计算。',[cycle('过程位置',68),
    R('输入功',5,40,25,'J'),R('输出功',5,40,15,'J'),...q?[R('全程净吸热',-20,20,10,'J',5)]:[]],([p,a,b,h=0])=>{
    const A=a*Math.min(p,50)/50,B=b*Math.max(0,p-50)/50,Q=p*h/100,E=A-B+Q,y=91+(A-B)*1.14;
    return [paperChart('内能变化 '+fmt(E)+' J',p<=50?'压缩':'膨胀')+
      rect(26,45,110,110,paper,3,slate,2)+rect(29,y+3,104,152-y,E>0?peach:water,2)+
      line(80,39,80,y,slate,7)+rect(29,y-4,104,8,steel,1)+
      repeat(15,i=>dot(41+i%5*20,y+6+(1+(i/5|0))*(146-y)/4,3,deep))+
      arrow(151,p<=50?62:119,151,p<=50?119:62,earth,3)+
      ledgers(177,55,[['输入功',A,teal,40],['输出功',B,clay,40]],159)+
      tag(257,142,'净吸热 '+fmt(Q)+' J',162)+steps(101,p,0,0),
      '进度 '+p+'%。全程输入功 '+a+' J、输出功 '+b+' J、热量 '+h+' J。当前 ΔU = '+fmt(A)+' − '+fmt(B)+' + ('+fmt(Q)+') = '+fmt(E)+' J。'];
  },'核对正负号'];
  const fuelTable=q=>[[
    '假设某燃料完全燃烧，分别查看按质量和按体积列的两张独立记录。调节被加热对象吸收的份额，比较放热与吸热。',
    '模拟燃料热值 24 MJ/kg。改变总质量，再平均分份。比较每份的理论放热和每千克的热值。',
    '选择热值表的计量依据。若收据只记另一种单位，改变数量后能否计算总放热？不自行假定密度。'
  ][q],[P(q===1?'总质量':'数量',1,10,6,q===1?'kg':'单位'),
    q===1?R('分份',1,5,3,'份'):C('热值表',['24 MJ/kg','32 MJ/m³']),
    ...q===1?[]:[q===0?R('吸收比例',10,90,60,'%',5):C('收据',['kg','m³'])]],([n,k,z])=>{
      const v=q===1?24:k?32:24,Q=n*v,ok=q!==2||z===k,part=q===0?Q*z/100:q===1?Q/k:v*1000;
      return [paperChart(v+' MJ/'+(q!==1&&k?'m³':'kg'),ok?Q+' MJ':'单位不符')+
        repeat(n,i=>rect(22+32*i,48,28,28,amber,4,earth,.8))+
        (q===1?repeat(k,i=>rect(22+i*315/k,99,315*n/10/k,30,teal,4,paper,1.4)):
        q===2?tag(180,114,part+' kJ/'+(k?'m³':'kg'),182):bar(22,106,315,part,Q,teal))+
        steps(10,n,0),
        q===1?n+' kg 分 '+k+' 份，每份理论放热 '+fmt(part)+' MJ，热值仍是 24 MJ/kg。':
        '热值 '+v+' MJ/'+(k?'m³':'kg')+'，记录 '+n+(q===0?k?' m³':' kg':z?' m³':' kg')+'。'+
          (ok?'完全放热 '+Q+' MJ。'+(q===0?'按 '+z+'% 吸收 '+fmt(part)+' MJ。':''): '缺少换算资料，不能直接相乘。')];
  },'检查单位口径'];
  register([
    ["physics.distinguish-conserved-energy-from-the-direction-and-availability-of-recovery","用自发传热的方向说明能量守恒与可回收性","热传递通常自发从温度较高处到温度较低处。能量分散到接近环境温度的物体后仍存在，但在原条件下不会自行聚集并完全恢复为可用机械输出。改变过程方向需要额外条件或输入。","人教版（2022课标） · 九年级全一册 · 印刷第 191 页",'equil',0],
    ["physics.suke9-lower-flow","用水流和热传递的方向判断自然变化","瀑布和冰水的图例提出自然过程能否沿原路径自动倒转的问题。","苏科版（2022年课标修订） · 九年级下册 · 印刷第 100 页",'equil',1],
    ["physics.suke9-upper-thermal-direction","根据两物体的温差判断能量转移方向","金属汤勺和食品的例子用来说明热传递与内能变化。","苏科版（2022年课标修订） · 九年级上册 · 印刷第 39 页",'equil',2],
    ["physics.temperature-thermal-transfer","按温差判断自发热传递方向","仅考虑热传递时，能量自发由温度较高处向较低处转移。达到同温时没有这样的净传热。","人教版（2022课标） · 九年级全一册 · 印刷第 15 页",'equil',3],
    ["physics.suke9-lower-heat-flow","从散热示意图追踪芯片放出的热量","芯片和散热片的图片用于说明热量的传递方向。","苏科版（2022年课标修订） · 九年级下册 · 印刷第 15 页",'sink'],
    ["physics.suke9-upper-friction-warming","用摩擦中的做功解释内能增加","滑梯等情境让人们思考机械运动和内能变化之间的联系。","苏科版（2022年课标修订） · 九年级上册 · 印刷第 46 页",'rubbing',0],
    ["physics.suke9-upper-two-heating-paths","区分做功与热传递两种升温路径","手捧暖手袋变暖，是因温差发生热传递。双手摩擦变暖，主要是克服摩擦做功，机械能转化为内能。只知道物体温度升高，不能断定是哪一种方式。","苏科版（2022年课标修订） · 九年级上册 · 印刷第 47 页",'rubbing',1],
    ["physics.add-opposite-work-transfers-for-one-thermal-system","按同一气体系统合计方向相反的两段功","图13.3-5并列外界向气体做功与气体向外做功。","人教版（2022课标） · 九年级全一册 · 印刷第16页",'gasWork',0],
    ["physics.trace-work-and-heat-across-the-same-system-boundary","沿同一系统边界分辨做功与热传递改变内能","内能可通过做功或热传递改变。短时近似隔热的压缩中，外界对气体做功可增大其内能；气体膨胀推动部件时可将一部分内能转为机械输出。由温差跨界转移的能量计作热量。","人教版（2022课标） · 九年级全一册 · 印刷第 15 页",'gasWork',1],
    ["physics.calculate-released-fuel-energy-from-quantity-and-calorific-value","用燃料质量或体积与对应热值计算完全燃烧放热","热值按单位质量给出时，完全燃烧放热 Q＝mq。按单位体积给出时，Q＝Vq。计算前先看热值单位是 J/kg 还是 J/m³。燃料放出的热量只有一部分能被加热对象吸收。","人教版（2022课标） · 九年级全一册 · 印刷第 31 页",'fuelTable',0],
    ["physics.suke9-upper-energy-per-mass","从相同质量的放热资料认识热值","本页讨论相等质量不同物质放热量的比较，建立热值概念。","苏科版（2022年课标修订） · 九年级上册 · 印刷第 51 页",'fuelTable',1],
    ["physics.suke9-upper-table-units","核查热值表的表头与数值单位","本页分类列出多种物质的热值，数值按不同计量基准给出。","苏科版（2022年课标修订） · 九年级上册 · 印刷第 52 页",'fuelTable',2]
  ],{equil,sink,rubbing,gasWork,fuelTable});

  // Ideal slider-crank, radius 18 and rod length 51 in drawing units.
  // Valve overlap and ignition advance are omitted. At a dead centre the
  // arrow indicates the next stroke, not instantaneous piston velocity.
  const motor=q=>[[
    '慢放五个完整循环。设转速恒定，从吸气起点开始计时。观察转速改变后，同一角度下的循环数和已用时间。',
    '转动曲轴。单看活塞向下，比较吸气和做功，再看两个气门。简化模型忽略气门重叠，止点显示下一冲程。',
    '连续播放单缸四冲程模型。点下方四色带回到本轮某一冲程，观察曲轴角度和完成的冲程数。'
  ][q]+' 图中绘制理想连杆，动画时长不同于实际时间。',
    [P('曲轴总转角',0,[3600,720,2160][q],q===1?450:825,'°',5,q===1?8800:18000),
      q===0?R('转速',120,1200,600,'r/min',120):C('显示',q===1?['只看气门','加运动方向']:['累计冲程','累计循环'],1)],([v,k])=>{
      const a=v%720,phase=Math.floor(a/180),X=90+18*sin(a),Y=136-18*cos(a),p=Y-Math.sqrt(51**2-(X-90)**2),
        names=['吸气','压缩','做功','排气'],c=[water,sand,boilRed,sea][phase],time=q===0?v/(6*k):0;
      const up=phase%2,count=Math.floor(v/720),valves=['进气门开','两门关闭','两门关闭','排气门开'];
      let svg=paperChart(names[phase]+' · '+valves[phase],q===0?fmt(time,4)+' s':'已转 '+fmt(v/360)+' 周')+
        rect(40,43,100,p-42,c,1)+path('M40 117V43H140V117','none',slate,4)+
        repeat(2,j=>{
          const x=j?119:61,open=phase===3*j;
          return rect(x-8,40,16,6,ice,1)+line(x,37,x,open?54:43,night,3)+
            line(x-8,open?54:43,x+8,open?54:43,night,4)+
            (open?j?arrow(128,56,128,37,deep,2):arrow(52,37,52,56,deep,2):'');
        })+
        rect(43,p-6,94,13,steel,2,night,1.5)+dot(90,136,23,paper,slate,2)+
        line(90,p,X,Y,slate,7)+line(90,136,X,Y,clay,6)+dot(X,Y,4,sand,earth,1)+
        dot(90,p,5,night)+dot(90,136,4,earth);
      if(q!==1||k)svg+=arrow(25,up?108:68,25,up?68:108,up?cool:hot,2.8);
      const status=q===2&&!k?'完成 '+Math.floor(v/180)+' 冲程':'完整 '+count+' 循环';
      return [svg+tag(252,59,status,157)+tag(252,92,'已做功 '+Math.floor((v+180)/720)+' 次',157)+
        repeat(4,j=>tap(0,Math.min(count,[4,0,2][q])*720+j*180,rect(167+j*43,120,41,33,phase===j?navy:paper,5)+
          words(187+j*43,142,names[j],38,phase===j?paper:ink,14)))+slider(0,v,0,[3600,720,2160][q]),
        '总角度 '+v+'°，完成 '+Math.floor(v/180)+' 冲程、'+count+' 轮。'+
        (q===0?k+' r/min，历时 '+fmt(time,4)+' s。':q===1?k?'箭头指示行程。':'只看气门。':status+'。')+
        names[phase]+'阶段，'+valves[phase]+'，'+(v%180===0?'当前为止点。':up?'活塞上行。':'活塞下行。')+'做功次数按已完成的做功冲程计算。'];
  },'核对气门与行程'];
  register([
    ["physics.count-work-strokes-from-complete-four-stroke-cycles","用曲轴转数核对四冲程循环中的做功次数","单缸四冲程内燃机完成一个工作循环，活塞往复两次，共经历四个冲程，曲轴转两周，其中只有一个做功冲程。因此每分钟做功次数为曲轴每分钟转数的一半。","人教版（2022课标） · 九年级全一册 · 印刷第29页",'motor',0],
    ["physics.recognize-four-stroke-engine-phases-from-valves-and-piston-motion","从阀门和活塞运动识别四冲程及做功阶段","四冲程内燃机中，活塞下行时，进气门开是吸气冲程，两气门关是做功冲程。活塞上行时，两气门关是压缩冲程，排气门开是排气冲程。只看活塞方向不能确定冲程。","人教版（2022课标） · 九年级全一册 · 印刷第 26 页",'motor',1],
    ["physics.suke9-upper-cycle-count","区分冲程数与完整工作循环数","本页用四幅状态图展示常见四冲程热机一个循环的先后次序。","苏科版（2022年课标修订） · 九年级上册 · 印刷第 48 页",'motor',2]
  ],{motor});

  const cubic=(x,y,w,c=teal,n=0)=>{
    const a=.5*w,s=.26*w;
    return rect(x-a,y-w,w,w,c,1,night,1)+
      shape([[x-a,y-w],[x+a,y-w],[x+a+s,y-w-s*.7],[x-a+s,y-w-s*.7]],iceBlue,night,1)+
      shape([[x+a,y],[x+a+s,y-s*.7],[x+a+s,y-w-s*.7],[x+a,y-w]],slate,night,1)+
      (n>1?frame(x-a,y-w,w,w,n,n,'#ffffff72'):'');
  };
  const grams=x=>fmt(x,3)+' g',cc=x=>fmt(x,2)+' cm³';
  const density=(v,si=0)=>si?fmt(v*1000)+' kg/m³':fmt(v,4)+' g/cm³';
  const blockVolume=(x,y,v,c)=>cubic(x,y,13*Math.cbrt(v),c);
  const scaleDensity=q=>[[
    '将一个边长 1 cm 的小立方体沿三轴重复。改变每边的个数，体积按三次方增加。切换单位核验质量和体积应分别怎样换算。',
    '同一组质量与体积测量。在两种单位表示之间切换，检查密度数值改变后样品是否改变。',
    '左样品只给 g/cm³，右样品只给 kg/m³。先统一单位，在同一体积下调到两块质量相同。'
  ][q],[q===0?P('每边个数',1,5,3,'个'):q===1?P('质量',10,180,126,'g'):P('甲密度',.4,2.5,1.1,'g/cm³',.1),
    q===0?R('每立方厘米质量',.5,4,2.5,'g',.25):q===1?R('体积',10,60,45,'cm³'):R('乙密度',400,2500,1700,'kg/m³',100),
    C('统一单位',['g/cm³','kg/m³'],1)],([a,b,k])=>{
    const v=!q?a**3:q===1?b:20,r=!q?b:q===1?a/b:a,m=r*v;
    return [paperChart(q===2?'同体积 20 cm³':cc(v),density(r,k))+
      (q===2?repeat(2,j=>{
        const x=88+j*174,R0=j?b/1000:r;
        return blockVolume(x,101,v,j?steel:teal)+tag(x,120,grams(R0*v),115)+words(x,151,density(R0,k),161);
      }):cubic(81,143,q===0?a*16:17*Math.cbrt(v),teal,q===0?a:0)+
        tag(262,66,k?fmt(m/1000,6)+' kg':grams(m),165)+
        tag(262,105,k?fmt(v/1e6,6)+' m³':cc(v),165)+words(262,148,'质量 ÷ 体积',162))+
      slider(0,a,q===0?1:q===1?10:.4,q===0?5:q===1?180:2.5),
      q===2?'甲 '+density(a,k)+'，乙 '+density(b/1000,k)+'。密度相差 '+density(abs(a-b/1000),k)+'。':
        (q===0?'每边 '+a+' 个，共 '+v+' 个小立方体，每块 '+grams(b)+'。':'')+
        '样品 '+grams(m)+'，体积 '+cc(v)+'，密度 '+density(r,k)+'。1 cm³ 为百万分之一 m³。'];
  },'统一密度单位'];
  const twoBlocks=q=>[[
    '铁样取 7.8 g/cm³，某木样取 0.65 g/cm³。固定一小块铁，改变木块大小。试着让木块质量反而较大。',
    '甲乙体积可不同。先比较总质量，再切换成每 1 cm³。上面的方块表示原样，下面的条表示用于比较的量。',
    '同色实心样品只给质量和体积。改变乙的大小与密度，检验是否出现总质量较大却不那么致密的反例。'
  ][q],[P('乙体积',5,100,q?30:80,'cm³',5),
    q===0?R('甲体积',5,20,5,'cm³',5):R('乙密度',1,8,2,'g/cm³',.25),
    C('质量比较',['原样','各取 1 cm³'],q===1?1:0)],([b,k,d])=>{
    const a=q?15:k,R1=q?3:7.8,R2=q?k:.65,ma=R1*(d?1:a),mb=R2*(d?1:b);
    return [paperChart(d?'每立方厘米':'原样质量',abs(ma-mb)<1e-8?'质量相同':ma>mb?'甲较大':'乙较大')+
      repeat(2,j=>{
        const x=88+j*177,v=j?b:a,m=j?mb:ma,c=j||q===2?bronze:steel;
        return blockVolume(x,111,v,c)+words(x,131,label(j)+' '+grams(m),161)+bar(x-67,141,136,m,Math.max(ma,mb),c);
      })+slider(0,b,5,100),
      '甲 '+cc(a)+'，密度 '+density(R1)+'。乙 '+cc(b)+'，密度 '+density(R2)+'。'+
      (d?'各取 1 cm³ 后':'比较原样时')+'甲 '+grams(ma)+'，乙 '+grams(mb)+'。'];
  },'核对比较体积'];
  const candidate=q=>[q?'两件外形都为 100 cm³ 的制品。剖开乙，调节中空部分的份额，忽略其中空气质量。留意外形体积与实际材料体积的差异。':
    '在 20 cm³ 的均匀样品上改质量和测量范围。两组候选密度为假设表值。只保留落入测量区间者，不能仅凭相合就断定成分。',
    [q?P('乙空腔比例',0,80,30,'%'):P('样品质量',10,180,56,'g'),q?R('材料密度',1,8,4,'g/cm³',.5):R('密度误差范围',0,.5,.2,'±g/cm³',.05),
      q?C('取体积',['外廓','实体']):C('候选表',['相近','相差较大'])],([v,r,k])=>{
    if(q){
      const m=(100-v)*r,h=54*Math.cbrt(v/100),b=m/(k?100-v:100);
      return [paperChart('切开乙观察',density(b))+
        repeat(2,j=>{const x=80+170*j;
          return cubic(x,122,54,steel)+(j?rect(x-h/2,95-h/2,h,h,ice,1,ink,1):'')+
            words(x,150,grams(j?m:r*100),129);
        })+steps(81,v,0,0),
        '甲实心 '+density(r)+'。乙空腔 '+v+'%，质量 '+grams(m)+'。'+(k?'用实际材料':'用外廓')+'体积，得 '+density(b)+'。'];
    }
    const rho=v/20,table=[2.7,k?7.9:2.9],matches=table.filter(d=>abs(d-rho)<=r+1e-9).length,X=v=>14+32*(v+.5);
    return [paperChart('平均 '+density(rho),matches+' 项相符')+
      line(30,108,329,108,slate,3)+rect(X(rho-r),88,64*r,41,water,2)+
      repeat(2,j=>tap(0,table[j]*20,line(X(table[j]),73+45*j,X(table[j]),108,deep,2.4)+tag(X(table[j]),59+j*83,label(j)+' '+table[j],72)))+
      drag(0,pin(X(rho),108),1.6)+slider(0,v,10,180),
      '质量 '+grams(v)+'。密度范围 '+fmt(rho-r)+' 至 '+fmt(rho+r)+' g/cm³。表 '+table.join(' 和 ')+' 中有 '+matches+' 项落入，仍需核实其他性质。'];
  },'核对筛选条件'];
  const porous=()=>['小样和大块的疏松程度可能不同。调节两份含孔隙平均密度，比较用小样推算的体积与假设实际体积。点状纹理只表示疏松程度。',[P('大块平均密度',.3,1,.5,'g/cm³',.05),R('样本平均密度',.3,1,.75,'g/cm³',.05),R('大块质量',60,300,180,'g',15)],([r,b,m])=>
    [paperChart('同质量 '+grams(m),abs(r-b)<1e-8?'相同':r<b?'推算偏小':'推算偏大')+
      repeat(2,i=>{
        const d=i?r:b,V=m/d,h=4.5*Math.cbrt(V),x=i?265:93;
        return oval(x,92,h*1.34,h,rock,earth,1.6)+repeat(Math.round((1.1-d)*45),j=>dot(x+h*sin(j*163),92+h*.55*cos(j*71),1.9,deepGold))+
          tag(x,149,(i?'实际 ':'推算 ')+cc(V),155);
      })+slider(0,r,.3,1),
      '大块质量 '+grams(m)+'。按样本 '+density(b)+' 得 '+cc(m/b)+'。按假设实际 '+density(r)+' 得 '+cc(m/r)+'，相差 '+cc(abs(m/b-m/r))+'。'],'检验样本代表性'];
  const selection=()=>['三个搭扣形状、体积相同。模拟档案给出同一条件下的质量和可承受拉力。先调最低拉力，再筛选较轻的合格样品。样品仅为课堂代号。',[P('最低拉力',40,120,90,'N',5),C('排序',['先看质量','再查拉力'],1)],([n,k])=>{
    const force=[60,85,110],mass=[18,22,29],choice=force.findIndex(f=>f>=n);
    return [paperChart('最低 '+n+' N',k?choice<0?'无合格项':'首选 '+label(choice):'最轻为甲')+
      repeat(3,j=>{
        const y=59+40*j;
        return tap(0,force[j],words(69,y,label(j)+' '+grams(mass[j]),98)+bar(124,y-13,180,force[j],120,k&&force[j]<n?clay:teal)+words(329,y,force[j]+' N',55));
      })+drag(0,line(124+n*1.5,40,124+n*1.5,150,rose,2.7),1.5)+slider(0,n,40,120),
      '最低 '+n+' N。'+(k?'先看门槛，'+(choice<0?'没有样品满足。':'满足后质量最小的是'+label(choice)+'。'):'甲质量最小，尚未检查承受条件。')];
  },'核对两条限制'];
  register([
    ["physics.convert-density-units-by-scaling-both-mass-and-cubed-length","同时换算质量和立方长度单位来比较密度","1 g＝0.001 kg，1 cm³＝10⁻⁶ m³，所以 1 g/cm³＝1000 kg/m³。把克每立方厘米换成千克每立方米，数值乘 1000。体积换算要把长度的换算倍数立方。","人教版（2022课标） · 八年级上册 · 印刷第 146 页",'scaleDensity',0],
    ["physics.jiaoke8-upper-rho","用密度表的两种单位表示同一个数值","密度定义和物质密度表给出质量与体积的比值。","教科版（2022年课标修订） · 八年级上册 · 印刷第 131 页",'scaleDensity',1],
    ["physics.suke8-lower-table","统一单位后比较密度表数据","常见物质密度表区分物态并注明相应的数值单位。","苏科版（2022年课标修订） · 八年级下册 · 印刷第 9 页",'scaleDensity',2],
    ["physics.jiaoke8-upper-iron","给铁与木头的轻重比较补上体积条件","本章开篇从铁和木头的比较提出质量与密度的问题。","教科版（2022年课标修订） · 八年级上册 · 教材第 125 页",'twoBlocks',0],
    ["physics.jiaoke8-upper-normalize","把不同体积的样本换到同一体积比较","铝和铁的比较要求同时考察质量与体积两个量。","教科版（2022年课标修订） · 八年级上册 · 印刷第 130 页",'twoBlocks',1],
    ["physics.suke8-lower-compare","比较不同大小物块时先核对体积","同色铁块和塑料块的讨论提出不能只看总质量判断材料。","苏科版（2022年课标修订） · 八年级下册 · 印刷第 7 页",'twoBlocks',2],
    ["physics.jiaoke8-upper-identify","用密度数值筛选候选材料并限定结论","密度应用与练习引导根据测量结果辨认可能的金属。","沪科技版（五四学制·2022年课标修订） · 八年级下册 · 印刷第 8 页",'candidate',0],
    ["physics.use-density-as-conditional-evidence-for-material-identity-and-test-voids-or-mixtures","用密度筛选材料并检查空心、混合和温度造成的偏差","单一材料均匀实心样品的密度可与同条件下的密度表比较。密度相近还要核对其他性质。空心或混合材料制品的总质量除以外形体积，得到的是整体平均密度。","人教版（2022课标） · 八年级上册 · 印刷第 154 页",'candidate',1],
    ["physics.jiaoke8-upper-pumice","用代表性样本的平均密度估计浮石体积","交流会首个报告从多孔浮石的质量和密度估计体积。","教科版（2022年课标修订） · 八年级上册 · 印刷第 136 页",'porous'],
    ["physics.material-mass-control","在相同体积条件下比较轻质材料的质量","比较材料是否轻便时，要把相同体积和相同质量分开。相同体积下质量较小的材料密度较小，还需另看它是否符合使用要求。","沪科技版（五四学制·2022年课标修订） · 八年级下册 · 印刷第 1 页",'selection']
  ],{scaleDensity,twoBlocks,candidate,porous,selection});

  const massPlot=q=>[['拖动红点，从横轴和纵轴同时取数。青线代表参照物，每立方厘米为 2 g。','固定材料，改变体积。对照小样和当前记录的质量与体积之比。','用同一批材料的两个样块检验质量与体积是否成正比。改用其他材料作参照，结论还成立吗？','改变空杯质量，查看图线与纵轴的交点。拖红点，比较总质量与两个读数的差。'][q],
    [P('体积',0,50,24,'cm³'),R('样品密度',.2,3.4,[.8,2.6,.6,1.2][q],'g/cm³',.2),...q===2?[C('参照块',['同批','另一种'])]:q===3?[R('杯质量',10,40,30,'g')]:[]],([v,r,k])=>{
      const b=q===3?k:0,m=r*v+b,ref=q===2&&k?1.8:q===0?2:r,s=10*ref;
      return [paperChart((q===3?'总':'')+'质量 / g','体积 '+cc(v))+
        plot(0,50,0,220,v,x=>r*x+b,{unit:'cm³',knots:[0,50],alt:q===0||q===2&&k?x=>x*ref:null})+
        tag(280,58,grams(m),132,peach)+
        (q===3?vessel(257,81,46,45,v/50):repeat(2,j=>{
          const d=j?v:10;
          return d?cubic(239+j*66,124,13*Math.cbrt(d),j?clay:teal):'';
        }))+tag(280,146,q===3?'截距 '+grams(b):'10 cm³ · '+grams(s),138)+slider(0,v,0,50),
        '当前 '+cc(v)+' 对应 '+grams(m)+'。'+(q===3?'扣空杯 '+grams(b)+'，液体 '+grams(m-b)+'。':q===0?'参照密度 '+density(ref)+'。':q===2&&k?'材料不同，无法据此检验同种材料的关系。':'同种材料小样 10 cm³、'+grams(s)+'。')+(v?'当前样品的质量与体积之比为 '+density((m-b)/v)+'。':'体积为零时不能作除数。')];
    },'比对两轴读数'];
  const pouring=()=>['饮品均匀、无损失。拖动滑块分装 200 mL，比较分装前后的密度。',[P('倒出',0,200,80,'mL',5),R('密度',.8,1.4,1.15,'g/cm³',.05)],([v,r])=>
    [paperChart('原有 '+grams(200*r),'倒出 '+v+' mL')+
      repeat(2,j=>{
        const x=86+j*185,n=j?v:200-v;
        return vessel(x-44,43,88,78,n/200,amber)+words(x,89,n+' mL',80)+tag(x,145,(j?'分杯 ':'余下 ')+grams(n*r),154);
      })+arrow(141,82,213,82)+slider(0,v,0,200),
      '倒出 '+v+' mL、'+grams(r*v)+'，剩 '+(200-v)+' mL、'+grams((200-v)*r)+'。'+(v&&v<200?'两杯中液体的密度都为 ':'空杯无法用比值测密度。另一杯中液体密度为 ')+density(r)+'。'],'核对物质与份量'];
  const readMeter=()=>['在同一温度下，滑动密度计示数。参照液 1.10 g/cm³。比较相同体积下的净质量，再试着更换体积。示意刻度自上向下增大。',[P('示数',.8,1.4,1.05,'g/cm³',.01),R('体积',20,100,60,'mL',5)],([r,v])=>{
    const y=78-(r-.8)*48;
    return [paperChart(density(r),'参照 1.10')+vessel(18,43,103,112,.66)+drag(0,rect(58,y,20,40,paper,4,slate)+
      repeat(7,i=>line(58,y+4+i*4.8,70,y+4+i*4.8,slate,1))+oval(68,y+53,13,21,slate),-48,true)+line(22,81,118,81,teal,2)+
      ledgers(140,61,[['待测',r*v,clay,140],['参照',1.1*v,teal,140]],196,'g',51)+slider(0,r,.8,1.4),
      '同取 '+v+' mL，待测液净质量 '+grams(r*v)+'，参照液 '+grams(1.1*v)+'。待测液密度 '+density(r)+(r===1.1?'等于':r>1.1?'大于':'小于')+'参照液。密度越大，同一密度计浸入越浅。'];
  },'核对量与单位'];
  const capacity=()=>['先调装载质量，预测容器能否装下。再换液体，查看同一容积的装载上限。',[P('拟装质量',2,36,21,'kg'),R('密度',.7,1.4,1.15,'kg/L',.05),R('容积',10,25,20,'L')],([m,r,v])=>{
    const n=m/r;
    return [paperChart('需 '+fmt(n)+' L',n>v?'装不下':'可装下')+
      vessel(38,47,95,102,n/v,amber)+words(85,106,v+' L',85)+ledgers(156,65,[['装满',v*r,teal,36],['拟装',m,n>v?rose:teal,36]],184,'kg',52)+slider(0,m,2,36),
      '容积 '+v+' L，装满为 '+fmt(v*r)+' kg。按 '+r+' kg/L，'+m+' kg 需要 '+fmt(n)+' L。'+(n>v?'超过容积 ':'尚余 ')+fmt(abs(v-n))+' L。'];
  },'核对容量'];
  register([
    ["physics.suke8-lower-graph","用质量体积图中一点求比值","蜡块记录与图像以体积和质量为两轴，可据坐标求密度。","苏科版（2022年课标修订） · 八年级下册 · 教材第 11 页",'massPlot',0],
    ["physics.suke8-lower-ratio","按质量与体积比计算材料密度","密度数据表在质量、体积两列之外还列出它们的比。","苏科版（2022年课标修订） · 八年级下册 · 印刷第 8 页",'massPlot',1],
    ["physics.pair-one-materials-different-volumes-before-testing-proportional-mass","选同种材料的不同体积来检验质量比例","第2节从同体积的两种柱体起问，探究转而比较同种材料的不同体积，并要求各组质量和体积对应。","沪科技版（五四学制·2022年课标修订） · 八年级下册 · 印刷第 2 页",'massPlot',2],
    ["physics.read-density-from-mass-versus-volume-slope-and-distinguish-an-empty-container-offset","从质量—体积图的斜率读密度，并识别空容器质量形成的截距","横轴为液体体积、纵轴为杯和液体的总质量时，直线斜率 Δm/ΔV 是液体的密度，纵截距是空杯质量。图线不过原点时，不能直接用总质量除以液体体积。","人教版（2022课标） · 八年级上册 · 印刷第 145 页",'massPlot',3],
    ["physics.jiaoke8-upper-halve","判断取走一部分后均匀液体的密度","章末练习要求先求液体密度，再分析剩余液体的密度。","沪科技版（五四学制·2022年课标修订） · 八年级下册 · 印刷第 7 页",'pouring'],
    ["physics.suke8-lower-liquid","按同一标准核对液体密度记录","液体测量方案与密度计示例都要求先读清所测物理量。","苏科版（2022年课标修订） · 八年级下册 · 印刷第 13 页",'readMeter'],
    ["physics.suke8-lower-tank","根据固定容积判断能否装下液体","容器装载练习需要把液体质量还原成占用的体积。","苏科版（2022年课标修订） · 八年级下册 · 印刷第 10 页",'capacity']
  ],{massPlot,pouring,readMeter,capacity});

  const weighing=q=>[['更换承载容器，拖动样品质量，找到最后一个不超量程的读数。','把样品存入空盒，比较去皮之前和去皮之后秤面数值。可称上限会不会跟着变？','同一只杯子换用两台秤，分别检查最大称量和分度值。刻度值只决定读数的精细程度。'][q],
    [P('样品',0,q?520:240,q?365:130,'g',5),R('容器',10,q?180:90,[50,120,80][q],'g',5),C('去皮',['关','开'],q===1?1:0),...q===2?[C('秤型',['500 g / 1 g','1 kg / 5 g'])]:[]],([m,b,t,a])=>{
      const M=q===0?200:a?1000:500,z=m+b,g=M-b,over=z>M,d=a?5:1;
      return [paperChart('量程上限 '+grams(M),over?'超 '+grams(z-M):'可再加 '+grams(M-z))+
        vessel(36,41,103,64,m/(q?520:240),amber)+rect(19,105,135,8,slate)+
        tap(2,1-t,rect(25,113,123,40,ocean)+rect(34,120,105,25,over?peach:mint)+words(86,138,over?'超量程':grams(z-t*b),100))+
        ledgers(173,60,[['容器',b,deep,M],['样品',m,clay,M],['合计',z,over?rose:teal,M]],172,'g')+
        slider(0,m,0,q?520:240),
        (t?'已去皮':'未去皮')+'。每格 '+grams(d)+'，最大称量 '+grams(M)+'，扣除 '+grams(b)+' 容器，最多可放 '+grams(g)+' 样品。现合计 '+grams(z)+'。'+(over?'超限，不给出有效读数。':'显示 '+grams(z-t*b)+'，'+(t?'去皮只改显示零点。':'包括容器。'))];
    },'复核实际承载'];
  const maxWater=()=>['拖动曲线读入水温，辨认体积最低点和密度最高点。仅表示常压下 0 至 8 ℃ 液态纯水的变化趋势，纵轴为相对变化示意，幅度放大。',[P('水温',0,8,6,'℃',.25),C('比较量',['体积','密度'])],([t,h])=>{
    const V=x=>(x-4)**2/16,f=x=>h?1-V(x):V(x),y=121-60*V(t);
    return [paperChart((h?'密度':'体积')+'变化 / 示意',t+' ℃')+
      plot(0,8,0,1,t,f,{unit:'℃',points:[0,4,8]})+
      vessel(244,45,72,91,(136-y)/91)+line(235,121,330,121,clay,2,'4 3')+
      words(280,156,'虚线为 4 ℃',123)+slider(0,t,0,8),
      '温度 '+t+' ℃，水的质量不变。'+(t===4?'约 4 ℃，密度最大、体积最小。':'若从当前温度'+(t>4?'降':'升')+'至约 4 ℃，'+(h?'密度增大。':'体积减小。'))+(h?'纵轴 1 表示密度高端。':'纵轴 0 表示本区间体积低端。')];
  },'检查变化方向'];
  const sameMass=q=>[q?'封闭一份物质，质量固定。拖动红点，从图线观察体积增大时密度如何变化。':'用给定的实测体积比较同一金属块的两种状态。尺寸差异在放大窗内示意，温度与体积不预设线性关系。',
    q?[P('体积',10,60,30,'cm³'),R('质量',30,90,60,'g',5)]:[P('另一状态体积',19.9,20.1,20.05,'cm³',.01),R('质量',40,160,100,'g',5)],([v,m])=>{
      const d=m/v,b=m/20;
      return [paperChart(q?'密度 / (g/cm³)':'参照 '+cc(20),grams(m))+
        (q?plot(10,60,0,10,v,x=>m/x,{unit:'cm³',points:[10,20,40,60]})+
          cubic(264,119,17*Math.cbrt(v),teal,3)+tag(275,147,cc(v),116):
          cubic(71,129,68,teal,4)+
          rect(177,47,159,86,paper,7,slate)+frame(184,50,145,78,10,5)+line(256.5,48,256.5,132,deep,2,'4 4')+
          drag(0,line(256.5+725*(v-20),52,256.5+725*(v-20),129,rose,3),725)+
          words(256,150,'体积差 '+fmt(v-20)+' cm³',166))+
        slider(0,v,q?10:19.9,q?60:20.1),
        '质量固定为 '+grams(m)+'。参照体积 20 cm³ 时为 '+density(b)+'。当前 '+cc(v)+'，密度 '+density(d)+'，'+(v===20?'与参照相同。':v>20?'所占空间变大，密度变小。':'所占空间变小，密度变大。')];
    },'比较相同质量'];
  register([
    ["physics.check-a-balance-load-limit-including-the-container","把称量容器的质量计入衡器最大载荷","容器本身也由衡器承担。去皮改变显示的零点，选择量程时仍按容器和样品的总质量判断。","人教版 · 八年级上册 · 2012年审定学生用书印刷第109页，PDF第114页",'weighing',0],
    ["physics.separate-a-scales-gross-load-limit-from-its-net-display","区分秤显示的净质量和秤面承受的总质量","该页给出不同秤的用途，并说明称量是器具可称量的最大质量，所称质量不得超过该上限。","沪科技版（五四学制·2022年课标修订） · 八年级上册 · 印刷第 23 页",'weighing',1],
    ["physics.suke8-lower-limit","根据最大称量和分度值选择衡器","质量测量工具的图文提示最大称量与分度值各有含义。","苏科版（2022年课标修订） · 八年级下册 · 印刷第 4 页",'weighing',2],
    ["physics.identify-the-density-maximum-in-water-cooling-data","从同一份水的体积变化找密度最大处","常压下，纯水在约 4 ℃ 时密度最大。同一份液态水从 4 ℃ 冷却到 0 ℃ 时，质量不变，体积反而增大，密度减小。","沪科技版（五四学制·2022年课标修订） · 八年级下册 · 印刷第 5 页",'maxWater'],
    ["physics.predict-the-direction-of-density-change-from-volume-change-at-constant-mass","在质量不变时用体积增减判断密度变化方向","当同一份物质没有进出时，质量保持。如果体积变大，则单位体积内的质量变小；若体积变小则密度变大。一般受热膨胀是常见趋势，水在接近结冰和相变时有特殊表现，不能从温度变化单独套用所有材料。","人教版（2022课标） · 八年级上册 · 印刷第 147 页",'sameMass',0],
    ["physics.suke8-lower-relation","用质量不变解释物态变化中的密度变化","章末梳理要求联系质量含义、体积变化和密度公式。","苏科版（2022年课标修订） · 八年级下册 · 印刷第 24 页",'sameMass',1]
  ],{weighing,maxWater,sameMass});

  const crossingMass=()=>['桥上的圆牌给出示例质量 12 t。拖动模型的质量，对照 kg 和 N 的不同。重力用 G = mg 估算，场景只用来辨认单位。',[P('总质量',1,18,9,'t',.5),C('取 g',['10 N/kg','9.8 N/kg'])],([m,a])=>{
    const G=m*(a?9.8:10),h=10+1.5*m;
    return [paperChart('车辆 '+m+' t',fmt(m*1000)+' kg')+
      rect(0,141,360,25,water,0)+repeat(3,i=>rect(20+i*137,119,26,39,slate,2))+rect(0,110,360,12,rock,2)+
      line(49,71,49,112,night,4)+dot(49,66,25,paper,rose,5)+words(49,71,'12 t',44)+
      rect(100,95-h,98,h,ochre)+rect(199,62,38,34,teal,5)+rect(215,68,19,15,sky)+
      rect(99,94,143,8,night,1)+repeat(3,j=>dot([118,145,218][j],101,9,night)+dot([118,145,218][j],101,4,paper))+
      arrow(164,90,164,105+G*.31,rose,4)+tag(284,146,fmt(G)+' kN',126)+slider(0,m,1,18),
      '标志的吨是质量单位。当前质量 '+m+' t = '+fmt(m*1000)+' kg，'+(m>12?'大于':m<12?'小于':'等于')+'标示值。取 g 为 '+(a?9.8:10)+' N/kg，则重力约 '+fmt(G*1000)+' N。'];
  },'核对物理量'];
  const clayPair=()=>['用不同单位记录同批黏土。拖动甲的质量，使两份所含物质一样多，再试着让乙多 100 g。',[P('甲',.1,1,.45,'kg',.05),R('乙',100,1000,650,'g',50)],([m,n])=>{
    const d=Math.round(m*1000)-n;
    return [paperChart('两份黏土',!d?'质量相等':(d>0?'甲':'乙')+'多 '+grams(abs(d)))+
      repeat(2,j=>{
        const x=91+178*j,t=j?n:m*1000;
        return oval(x,126,58,5,tea)+ball(x,125-4*Math.cbrt(t),4*Math.cbrt(t),j?clay:amber)+
          tag(x,146,label(j)+' '+(j?grams(t):m+' kg'),151);
      })+slider(0,m,.1,1),
      '甲 '+m+' kg = '+grams(m*1000)+'，乙 '+grams(n)+'。相差 '+grams(abs(d))+'，'+(!d?'所含物质一样多。':(d>0?'甲':'乙')+'所含物质较多。')];
  },'统一质量单位'];
  const deform=()=>['横向拖动压扁黏土，再更换地点。忽略黏土压缩，画面是厚度固定的截面，模拟未掉屑的变化。',[P('宽度倍数',1,2.5,1.5,'倍',.05),C('地点',['地面','轨道舱'])],([k,a])=>{
    const x=180-47*k;
    return [paperChart(a?'轨道舱':'地面','质量 150 g')+
      (a?rect(16,41,328,119,ocean,17)+repeat(15,i=>dot(28+i*21,93+39*sin(i*103),1.4,paper)):rect(18,41,324,119,grass,10))+
      oval(180,101,47,47,'none',a?paper:slate,1.6)+
      drag(0,oval(180,101,47*k,47/k,clay,earth,2)+
        repeat(8,i=>dot(x+14*k+9.5*i*k,101+12*sin(95*i)/k,3,amber)),47)+
      grip(180+47*k,101,0,47)+slider(0,k,1,2.5),
      (a?'换到轨道舱':'地面上')+'，宽度变为原来的 '+k+' 倍，高度约为原来的 '+fmt(100/k,1)+'%。材料未增减，质量仍是 150 g。'];
  },'核对材料是否增减'];
  const escapedMass=()=>['设轻杯质量 20 g，原有水 100 g。改变已经离开液面的水量，切换核算边界。虚线表示统计范围，水蒸气用点示意。',[P('已蒸发',0,100,30,'g',5),C('核算范围',['杯与余水','含逸出水'])],([n,a])=>
    [paperChart(a?'统计所有水和杯':'只统计杯与余水',grams(a?120:120-n))+
      vessel(42,60,83,88,1-n/100)+repeat(n/5,j=>dot(170+34*(j%5),60+22*Math.floor(j/5),4,deep))+
      arrow(110,43,155,43)+path('M23 52 H'+(a?337:143)+' V157 H23Z','none',teal,1.5).replace('stroke=', 'stroke-dasharray="4 3" stroke=')+
      words(247,147,'已逸出 '+grams(n),157)+slider(0,n,0,100),
      '余水 '+grams(100-n)+'，逸出 '+grams(n)+'。'+(a?'把水蒸气计入，连杯合计仍为 120 g。':'只算杯与余水，合计 '+grams(120-n)+'。若有水逸出，该读数变小。')],'检查统计范围'];
  const pans=q=>[['等臂天平已调零，每一帧都是一组平衡记录。切换左右放置方式，判断游码在等式的哪端。','游码示数与砝码质量分别读取。更换砝码组合，拖游码查看所对应的平衡样品。','先辨认每格，拖游码数格，算出与砝码共同平衡的物体质量。标尺放大显示。'][q],
    [P('游码位置',0,20,q===1?14:12,'格'),q===0?C('放置方式',['左物右码','左码右物'],1):q===1?C('砝码组',['20 + 10 g','50 + 10 g','50 + 20 g']):C('每格',['0.1 g','0.2 g'],1)],([n,k])=>{
      const rev=q===0&&k,w=q===1?[[20,10],[50,10],[50,20]][k]:[20,5],W=sum(w),delta=q===2&&!k?.1:.2,r=n*delta,m=W+(rev?-r:r),X=111+6.9*n;
      return [paperChart('每格 '+grams(delta),'游码 '+grams(r))+
        rect(94,42,172,32,tea,4,bronze)+repeat(21,j=>line(111+j*6.9,72,111+j*6.9,72-(j%5?8:14),earth,1))+
        repeat(5,j=>words(111+34.5*j,55,fmt(j*5*delta),27,earth,12))+
        drag(0,path('M'+X+' 59l-7 15h14Z',rose)+rect(X-13,40,26,36,'#ffffff01'),6.9)+
        line(61,79,299,79,slate,6)+shape([[180,79],[159,133],[201,133]],deep)+dot(180,79,6,brass,deepGold,2)+rect(147,130,66,8,night)+
        repeat(2,j=>{
          const x=j?299:61,weight=rev?!j:j;
          return line(x,80,x-43,131,slate,1.6)+line(x,80,x+43,131,slate,1.6)+
            (weight?repeat(2,l=>{
              const u=x-17+34*l,h=17+.23*w[l];
              return rect(u-6,126-h,12,6,deepGold)+rect(u-15,131-h,30,h,brass,5,bronze)+words(u,129-h*.35,w[l],26,night,13);
            }):ball(x,111,20,clay))+
            rect(x-49,131,98,6,ocean,2)+words(x,155,(weight?'砝码 ':'样品 ')+grams(weight?W:m),117);
        })+steps(21,n,0,0),
        '右侧游码 '+n+' × '+delta+' g = '+grams(r)+'。'+(rev?'砝码在左，砝码 = 样品 + 游码。':'砝码在右，样品 = 砝码 + 游码。')+'样品质量为 ('+w.join(' + ')+') g '+(rev?'− ':'+ ')+grams(r)+' = '+grams(m)+'。'];
    },'检查平衡等式'];
  register([
    ["physics.suke8-lower-limits","区分限重标志中的质量单位和力的单位","章末练习用桥梁标志引出日常说法与物理量的区别。","苏科版（2022年课标修订） · 八年级下册 · 印刷第 46 页",'crossingMass'],
    ["physics.suke8-lower-mass","用质量描述所含物质的多少","质量概念从不同大小的同种物品所含物质多少引入。","苏科版（2022年课标修订） · 八年级下册 · 印刷第 2 页",'clayPair'],
    ["physics.jiaoke8-upper-amount","从物体形状或位置改变判断质量","包装标识和太空情境引出物体所含物质的多少。","教科版（2022年课标修订） · 八年级上册 · 印刷第 126 页",'deform'],
    ["physics.track-the-mass-of-the-same-material-through-reshaping-or-phase-change-by-fixing-the-system-boundary","先定称量边界，再判断改变形状或物态时质量是否改变","质量表示物体所含物质的多少。物质没有增减时，改变物体的形状或物态，质量不变。杯中水蒸发后，部分水进入空气，若只称杯和剩余水，读数会减小。","人教版（2022课标） · 八年级上册 · 印刷第 140 页",'escapedMass'],
    ["physics.infer-a-mass-bias-when-an-item-and-riders-swap-pans","用左右两侧的等量关系纠正放反托盘的读数","天平调零后称量，达到平衡时，左盘物品质量等于右盘物品质量加上游码示数。按左物右码称量，物体质量等于砝码总质量加游码示数。若误把物体放在右盘，则要从砝码总质量中减去游码示数。","北师大版（2022课标修订·郭玉英主编） · 八年级下册 · 印刷第6页",'pans',0],
    ["physics.jiaoke8-upper-rider","合计托盘天平的砝码与游码读数","仪器说明将砝码总质量与游码刻度值相加得到示数。","教科版（2022年课标修订） · 八年级上册 · 印刷第 128 页",'pans',1],
    ["physics.suke8-lower-beam","根据砝码和游码位置合计天平读数","天平结构图把砝码质量与标尺上的游码读数分开。","苏科版（2022年课标修订） · 八年级下册 · 印刷第 3 页",'pans',2]
  ],{crossingMass,clayPair,deform,escapedMass,pans});

  return labs;
})();
