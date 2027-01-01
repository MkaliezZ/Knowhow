// Local geography workbench. Simulated measurement records, comparisons
// and interactive diagrams are independent from the assessed item. No instruments,
// live measurements or external services are used.
const geography881Labs=(()=>{
  const {labs,lab,range:R,choose:C,ink,jade,teal,mint,blue,sky,ochre,gold,orange,ivory,paper,
    rect,dot,line,path,txt,place,repeat,tap,drag,grip,tree,person,label}=projectLabKit('geography881');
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
    const box=root.querySelector('.geography881'),stage=box.querySelector('.project-stage'),caption=box.querySelector('.project-legends'),check=box.querySelector('.project-check');
    const rows=[...box.querySelectorAll('.project-row')];
    const read=()=>rows.map(row=>row.querySelector('input')?.valueAsNumber??[...row.querySelectorAll('button')].findIndex(b=>b.getAttribute('aria-pressed')==='true'));
    const details=node('details','','h881-archive'),summary=node('summary','放大图像和对照记录');
    const button=(t,fn)=>{
      const b=node('button',t);b.type='button';b.onclick=fn;return b;
    };
    const still=node('div','','h881-still'),memo=node('p'),note=node('p'),bar=node('div','','h881-tools'),status=node('span');
    let held=null,zoom=1,px=.5,py=.5,shown=false,start=null;
    function crop(){
      const svg=still.firstElementChild;if(!svg)return;
      const w=360/zoom,h=200/zoom;
      px=clamp(px,.5/zoom,1-.5/zoom);py=clamp(py,.5/zoom,1-.5/zoom);
      svg.setAttribute('viewBox',[px*360-w/2,py*200-h/2,w,h].join(' '));
      status.textContent='放大 '+zoom+' 倍';still.classList.toggle('h881-panning',zoom>1);
    }
    const save=button('保留这一幅',()=>{
      held=read();shown=check.getAttribute('aria-expanded')==='true';
      const copy=stage.firstElementChild.cloneNode(true);
      copy.setAttribute('aria-hidden','true');
      for(const item of copy.querySelectorAll('[data-control],[data-tap],[data-compass]')){item.removeAttribute('data-compass');item.removeAttribute('data-control');item.removeAttribute('data-tap')}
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
    box.append(node('small','依据 · '+source,'h881-origin'),details);
  };

  const P=(name,min,max,start,unit='',step=1,ms=4500)=>({...R(name,min,max,start,unit,step),ms});
  // Step a single model parameter. Elapsed playback time is independent of
  // the simulation's physical time. Input events use the same path as the sliders.
  const playback=(root,controls)=>{
    const box=root.querySelector('.geography881'),row=box.querySelector('.project-tools');
    const strips=[...row.querySelectorAll('.project-row')],stage=box.querySelector('.project-stage');
    const i=controls.findIndex(c=>c.ms);if(i<0)return;
    const {name,min,max,step,ms}=controls[i],range=strips[i].querySelector('input');
    const bar=node('div','','p881-play'),button=(t,fn)=>{const a=node('button',t);a.type='button';a.onclick=fn;return a};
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
      const [prompt,controls,draw,check='核查观察证据']=models[kind](...args);
      if(labs[id])throw Error('Duplicate R881 model '+id);
      lab(id,title,'geography-881-'+kind+'-'+id.slice(10),'空间示意，数值为教学例。'+prompt,controls,check,(values,shown)=>{
        const [art,summary,explain='']=draw(values,shown);
        return [art,summary,explain+note];
      });
      const run=labs[id].run;
      labs[id].run=(root,result,id)=>{run(root,result,id);steer(root);playback(root,controls);zoomArchive(root,controls,source)};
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
  const mercury=(x,y,h,t,min,max,step,inkColor=hot)=>{
    const H=(t-min)*h/(max-min);
    return rect(x-8,y-6,16,h+16,paper,6,slate,1.5)+rect(x-4,y+h-H,8,H+12,inkColor,2)+
      dot(x,y+h+11,9,inkColor,slate,1.2)+repeat(Math.floor((max-min)/step)+1,i=>{
        const Y=y+h-i*step*h/(max-min);
        return line(x+10,Y,x+(i%5?17:22),Y,slate,i%5?1:1.5);
      });
  };
  const cubic=(x,y,w,c=teal,n=0)=>{
    const a=.5*w,s=.26*w;
    return rect(x-a,y-w,w,w,c,1,night,1)+
      shape([[x-a,y-w],[x+a,y-w],[x+a+s,y-w-s*.7],[x-a+s,y-w-s*.7]],iceBlue,night,1)+
      shape([[x+a,y],[x+a+s,y-s*.7],[x+a+s,y-w-s*.7],[x+a,y-w]],slate,night,1)+
      (n>1?frame(x-a,y-w,w,w,n,n,'#ffffff72'):'');
  };

  const dist=(a,b)=>Math.hypot(b[0]-a[0],b[1]-a[1]),aim=(a,b)=>180*Math.atan2(b[1]-a[1],b[0]-a[0])/PI;
  const delta=x=>(x%360+540)%360-180,river='#2785a7';
  const compass=(x,y,p,q,k=1,i=0)=>'<g data-compass="'+[i,x,y,k]+'">'+pin(p,q,gold)+dot(p,q,16,'transparent')+'</g>';
  // On a rotated line, a horizontal drag would change sensitivity with the
  // direction. Read the pointer angle in the SVG's coordinate system instead.
  const steer=root=>{
    const stage=root.querySelector('.project-stage'),rows=root.querySelectorAll('.project-row');
    let active;
    stage.addEventListener('pointerdown',e=>{
      const mark=e.target.closest('[data-compass]');
      if(!mark||active||e.button!==0)return;
      const [i,x,y,k]=mark.dataset.compass.split(',').map(Number);
      const field=rows[i].querySelector('input');
      active={id:e.pointerId,O:[x,y],field,k,initial:field.valueAsNumber,last:null,total:0};
      stage.setPointerCapture(e.pointerId);e.preventDefault();steerTo(e);
    });
    function steerTo(e){
      if(active?.id!==e.pointerId)return;
      const {O,field,k,initial,last}=active,box=stage.querySelector('svg');
      const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(box.getScreenCTM().inverse()),pos=[p.x,p.y];
      if(dist(O,pos)<10)return;
      const angle=aim(O,pos);
      if(last!==null)active.total+=delta(angle-last);
      active.last=angle;
      const min=+field.min,step=+field.step,prev=field.value;
      field.value=min+step*Math.round((initial+active.total/k-min)/step);
      if(field.value!==prev)field.dispatchEvent(new Event('input'));
    }
    stage.addEventListener('pointermove',steerTo);
    for(const ev of ['pointerup','lostpointercapture','pointercancel'])stage.addEventListener(ev,e=>{if(e.pointerId===active?.id)active=null});
  };

  // Orbital diagrams are seen from the north. Radii, separation and periods
  // are encoded separately. In the day/night view the rays are parallel.
  const cosmos=(a,b)=>skyBoard(a,b)+repeat(66,i=>dot(9+((71*i+17)%339),43+((19*i*i+34*i)%115),.4+i%5*.22,i%3?iceBlue:amber));
  const solar=(x,y,r=16)=>place(x,y,repeat(5,j=>dot(0,0,33-3*j,'#ffba5520'))+
    repeat(12,j=>place(0,0,line(0,20,0,j%2?25:29,lemon,1.4),1,j*30))+
    dot(0,0,16,amber,lemon,1.3)+dot(-3,-2,11,lemon)+dot(5,7,4,sand),r/16);
  const sphere=(x,y,r,a=0,spin=0,land=true)=>place(x,y,
    dot(0,0,51,'#80c2f920')+dot(0,0,47,land?cobalt:silver,land?aqua:iceBlue,1.4)+
    (land?place(0,0,dot(0,0,36,'none','#95d9ed66',1)+dot(0,0,19,'none','#95d9ed66',1)+
      repeat(6,i=>place(0,0,line(-46,0,46,0,'#b6dfed60',1),1,i*30))+
      path('M-35 -15Q-32 -26 -13 -34L-2 -30L3 -23L-3 -14L-15 -13L-22 -4L-28 -8Z',leaf)+
      path('M38 -13L21 -28L8 -19L14 -9L10 2L16 6L11 16L27 28L39 14L35 4L42 -3Z',grass)+
      path('M-35 10L-24 5L-15 9L-5 25L-18 38L-29 33L-28 22Z',leaf)+
      dot(-1,-1,6,iceBlue),1,spin):repeat(5,i=>dot(27*cos(145*i),27*sin(145*i),4+i,slate)))+
    place(0,0,path('M0 -47A47 47 0 0 1 0 47Z','#010c26bb')+line(0,-46,0,46,'#b5e4eb70',1.2),1,a)+
    dot(0,0,47,'none',land?beamBlue:silver,1.2),r/47);
  const timeOf=h=>String(Math.floor((h+24)%24)).padStart(2,'0')+':'+String(Math.round((h%1+1)%1*60)).padStart(2,'0');
  const house=(x,y,s=1,c=clay)=>place(x,y,rect(-13,-17,26,18,ivory,1,slate,1)+path('M-17 -17L0 -31L17 -17Z',c)+rect(-5,-11,9,12,ocean,1),s);

  // Polar diagrams share bearings. Greenwich is at six o'clock, positive
  // longitude proceeds counterclockwise. Dark sector faces away from the Sun.
  const splitDay=()=>['春分赤道模型，忽略折射。从北极上方看，拖动黄点改变时刻。右栏在同刻的两地和同地的两次观察之间切换。',[
    P('甲地地方时',0,24,9,'时',.5,8000),C('对照方式',['同刻甲乙','同地前后'],1),R('前后间隔',1,12,6,'小时')
  ],([h,j,g])=>{
    const b=-15*h,p=111+44*cos(b),q=100+44*sin(b),z=h+(j?g:12),t=-15*z;
    const status=x=>Math.abs(cos(x*15))<1e-7?'晨昏线':cos(x*15)>0?'暗':'亮',second=j?'甲后':'乙地';
    return [cosmos('北极上空 · 春分',j?'同一地点':'同一时刻')+solar(26,101,10)+sphere(111,100,44,0,b)+
      (j?curve(series(51,k=>[111+54*cos(b-15*g*k/50),100+54*sin(b-15*g*k/50)]),lemon,2,'3 3'):'')+
      pin(111+44*cos(t),100+44*sin(t),beamBlue)+compass(111,100,p,q,-15)+
      repeat(2,r=>{const v=r?z:h,y=63+r*57;
        return words(265,y,(r?second:'甲地')+' '+timeOf(v)+' · '+status(v),164,r?beamBlue:beamGold)+
          rect(189,y+9,152,13,dusk,4)+rect(227,y+9,76,13,amber,1)+dot(189+(v%24)*152/24,y+15.5,5,r?aqua:gold,ice,1.3);
      })+litTrack(0,h,0,24),
      '甲地 '+timeOf(h)+' 在'+status(h)+(status(h)==='晨昏线'?'上。':'区。')+(j?'经过 '+g+' 小时，仍在甲地，转至'+status(z)+(status(z)==='晨昏线'?'上。':'区。'):'同一瞬间，相隔半圈的乙地在'+status(z)+(status(z)==='晨昏线'?'上。':'区。')+'间隔 '+g+' 小时的记录需切换到同地前后查看。')+'亮暗条表示当地的一天。'];
  }];
  const annualRhythm=()=>['调节时间尺度。上图只记相同地点的地方时与地球所在方向，下方记录这一段中经历的周期。',[
    P('播放进度',0,100,25,'%',1,7400),C('时间跨度',['一天','一年'])
  ],([p,y])=>{
    const days=(y?365:1)*p/100,ang=days*360/365,h=days*24,x=104+75*cos(ang),z=100-49*sin(ang);
    return [cosmos('已过 '+fmt(days)+' 天',y?'全年 · 快放':'一天 · 慢放')+oval(104,100,75,49,'none',sea,1.4)+solar(104,100,10)+
      sphere(x,z,12,aim([104,100],[x,z]),-15*h)+tag(267,64,'地方时 '+timeOf(h%24),155,dusk,beamBlue)+
      tag(267,106,'公转 '+fmt(ang)+'°',150,dusk,sand)+bar(200,135,136,ang,360,beamGold,dusk,9)+litTrack(0,p,0,100),
      '从当地零时起，经过 '+fmt(days)+' 天，累计 '+fmt(h)+' 小时，绕日约 '+fmt(ang)+'°。一年按 365 天、圆轨道投影示意。一天内公转角度很小，年视图采样会漏掉多次昼夜变化。'];
  }];
  const meridian=q=>[q?'从北极俯视，转动黄点。比较绿色的东半球范围和东经、东半球两个读数。':'在同一地点切换经度起点。点没有移动，标签是否依旧相同？绿色为相对于当前起点的东侧半圈。',[
    P('以本初子午线为零',-180,180,q?-10:45,'°',5,9000),q?C('显示边界',['半球分界','经度分界']):R('假设起点东移',0,90,30,'°',5)
  ],([v,k])=>{
    const start=q?(k?0:-20):k,a=90-v,x=100,y=100,t=delta(v-start);
    const name=n=>!n?'0°':abs(n)===180?'180°':abs(n)+'°'+(n<0?'W':'E');
    const hemi=delta(v+20),side=hemi===0||hemi===-180?'半球分界':hemi<0?'西半球':'东半球';
    const ray=(angle,w,c)=>line(x-54*cos(angle),y-54*sin(angle),x+54*cos(angle),y+54*sin(angle),c,w);
    return [cosmos('北极上空 · 0° 在下',name(v))+dot(x,y,54,cobalt)+
      place(x,y,path('M0 54A54 54 0 0 0 0 -54Z',forest),1,-start)+
      repeat(12,j=>ray(15*j,1,'#d7f1ff40'))+ray(90,1.4,paper)+ray(90-start,2.5,beamGold)+
      line(x,y,x+54*cos(a),y+54*sin(a),lemon,1.6)+dot(x,y,4,ice)+compass(x,y,x+54*cos(a),y+54*sin(a),-1)+
      words(263,63,q?'所在半球':'新起点下的经度',160,beamBlue)+tag(263,94,q?side:name(t),157,dusk,paper)+
      words(263,140,'金线 '+name(start)+' / '+name(delta(start+180)),157,beamGold)+litTrack(0,v,-180,180),
      '原经度 '+name(v)+'。'+(q?'黄点在'+side+'。当前金线画出'+(k?'经度分界，不代表半球边界。':'东西半球边界。'):'若把起点移到 '+name(k)+'，新读数为 '+name(t)+'。交换坐标前要统一起点。')];
  }];
  const climateBelts=()=>['观察光线与纬线。选择日期，移动纬度，比较全年所属五带和当天的太阳高度。按黄赤交角 23.5° 近似。',[
    P('北纬为正',-90,90,50,'°',.5,10000),C('节令',['二分','北半球夏至','北半球冬至'],1)
  ],([n,k])=>{
    const d=[0,23.5,-23.5][k],high=90-abs(n-d),low=abs(n+d)-90,u=abs(n),h=(n<0?'南':'北'),
      belt=u===23.5?'回归线':u===66.5?'极圈':u<23.5?'热带':u<66.5?h+'温带':h+'寒带',
      light=high<0?'极夜':low>0?'极昼':high===0||low===0?'临界日照':'有昼有夜';
    return [paperChart('纬度 '+n+'°',belt)+dot(103,100,56,water,deep)+
      repeat(5,j=>{const z=[-66.5,-23.5,0,23.5,66.5][j],r=56*cos(z),y=100-56*sin(z);return line(103-r,y,103+r,y,j===2?teal:paper,2)})+
      place(103,100,path('M0 -56A56 56 0 0 0 0 56Z','#0d2246aa'),1,-d)+
      place(103,100,repeat(3,j=>arrow(88,15*j-15,61,15*j-15,ochre,2)),1,-d)+
      compass(103,100,103+56*cos(n),100-56*sin(n),-1)+
      tag(271,62,light,151)+words(271,108,'正午 '+fmt(high,1)+'°',151)+words(271,139,'午夜 '+fmt(low,1)+'°',151)+slider(0,n,-90,90),
      '纬度 '+n+'° 在'+belt+'，直射纬度 '+d+'°。正午太阳高度 '+high+'°，午夜 '+low+'°。'+light+'。负值表示在地平线下，临界按太阳中心贴地平线，忽略折射。'];
  }];
  const axisStudy=()=>['比较平行地轴和错误的向日摆法。横向截取太阳方向，读取直射纬度。左图的椭圆是轨道投影。',[
    P('北半球夏至起',0,360,100,'°',5,8800),C('地轴投影',['保持方向','北端始终向日'])
  ],([a,b])=>{
    const x=111+78*cos(a),y=101-45*sin(a),v=b?aim([x,y],[111,101]):180;
    const dec=b?23.5:180*Math.asin(sin(23.5)*cos(a))/PI;
    return [cosmos('轨道上方 · '+a+'°',b?'错摆假设':'方向保持')+oval(111,101,78,45,'none',sea)+solar(111,101,11)+
      repeat(4,j=>{const x=111+78*cos(90*j),y=101-45*sin(90*j),v=b?aim([x,y],[111,101]):180;
        return dot(x,y,9,dusk,slate)+arrow(x-7*cos(v),y-7*sin(v),x+16*cos(v),y+16*sin(v),slate,1.8)})+
      dot(x,y,11,cobalt,beamBlue)+arrow(x-9*cos(v),y-9*sin(v),x+15*cos(v),y+15*sin(v),gold,2.7)+
      tag(282,72,'直射 '+fmt(dec,1)+'°',143,dusk,paper)+dash(222,124,342,124)+
      curve(series(37,j=>[222+120*j/36,124-(b?23.5:180*Math.asin(sin(23.5)*cos(j*10))/PI)]),beamBlue,2)+pin(222+120*a/360,124-dec,gold)+litTrack(0,a,0,360),
      '离夏至 '+a+'°，直射纬度约 '+fmt(dec,1)+'°（北正南负）。'+(b?'假定倾斜方向也随公转改变，北极始终偏向太阳，南北半球日照的季节交替会被掩盖。':'固定空间方向，一年里朝向太阳倾斜的半球交替。')+'金箭头为北端在轨道面内的投影。'];
  }];
  register([
    ["geography.distinguish-a-hemisphere-lighting-snapshot-from-a-single-places-day-night-sequence","从昼夜半球快照转到同一地点的前后变化证据","本页说明不发光、不透明的地球在同一时刻形成昼夜半球，并由自转出现更替。","湘教版（2022年课标修订） · 七年级上册 · 印刷第 32 页",'splitDay'],
    ["geography.gded7-upper-movement","从现象发生的周期提出运动问题","第三单元以地球的两种运动和生活中的现象引入问题。","粤教粤人版（2022年课标修订） · 七年级上册 · 教材第 47 页",'annualRhythm'],
    ["geography.gded7-upper-prime","从本初子午线的由来认识统一起点","格林尼治的材料说明了国际上统一经度起点的需要。","粤教粤人版（2022年课标修订） · 七年级上册 · 印刷第 10 页",'meridian',0],
    ["geography.separate-east-west-longitude-labels-from-the-chosen-hemisphere-classification","用20°W和160°E分界，解释东经标签与东半球为什么不是一回事","本页对照0°/180°与20°W/160°E两套经线圈，说明半球分界的约定。","湘教版（2022年课标修订） · 七年级上册 · 印刷第 26 页",'meridian',1],
    ["geography.identify-the-earths-thermal-belts-by-reading-tropics-and-polar-circles-as-boundaries","用回归线和极圈同时判断温度带与日照特征","图5-21以南北回归线和极圈划分五带，课表同时列太阳是否直射、是否出现极昼和极夜。","湘教版（2022年课标修订） · 七年级上册 · 印刷第 96 页",'climateBelts'],
    ["geography.pep-seven-upper-orbital-control","发现季节演示中改变地轴指向造成的偏差","图1.24用四个位置表示地球在一年中的运动，地轴相对远处参照的指向应保持近似不变。","人教版（2022年课标修订） · 七年级上册 · 教材第 26 页",'axisStudy']
  ],{splitDay,annualRhythm,meridian,climateBelts,axisStudy});

  const geographicRange=()=>['保持同一时刻，比较东西两端的地方时。改走南北线，再比较北半球冬至正午的太阳高度。',[
    P('路线进度',0,100,45,'%',1,6400),C('路线',['自西向东','自南向北']),R('北京时间',0,24,7,'时')
  ],([n,j,h])=>{
    const lat=j?20+30*n/100:35,lon=j?110:80+50*n/100,t=h+(lon-120)/15,alt=66.5-lat;
    const X=x=>22+(x-80)*3.5,Y=y=>150-(y-20)*3.4;
    return [paperChart('纬度 '+fmt(lat)+'°N','经度 '+fmt(lon)+'°E')+
      frame(22,48,175,102,5,6)+repeat(6,k=>rect(22,48+k*17,175,17,k<2?'#7bb7db77':k<4?'#73c78677':'#eed78e77',1))+
      arrow(j?X(110):22,j?150:Y(35),j?X(110):197,j?48:Y(35),deep,3)+
      drag(0,pin(X(lon),Y(lat)),j?-1.02:1.75,!!j)+tag(278,66,'地方时 '+timeOf(t),141)+
      tag(278,104,'正午 '+fmt(alt,1)+'°',141)+bar(217,132,122,alt,90,amber)+slider(0,n,0,100),
      '北纬 '+fmt(lat)+'°，东经 '+fmt(lon)+'°。北京时间 '+timeOf(h)+'，地方时约 '+timeOf(t)+'，冬至正午太阳高度约 '+fmt(alt,1)+'°。'+(j?'纬度影响日照条件，实际气温还受地形等影响。':'经度影响地方时，晨昏时刻也受季节和纬度影响。')+'格网展示坐标范围。'];
  }];
  const timeCities=()=>['两地钟面同时走。甲地从周一零时开始计，记录乙地在几点跨日。正时差表示乙地比甲地快。',[
    P('甲地经过',0,48,22,'时',.5,9000),R('乙减甲',-12,12,4,'时')
  ],([h,d])=>{
    const week=t=>'周'+['日','一','二','三'][1+Math.floor(t/24)]+' '+timeOf(t);
    const face=(x,t)=>place(x,100,dot(0,0,52,paper,teal,3)+repeat(12,j=>place(0,0,line(0,-47,0,j%3?-44:-38,slate,2),1,30*j))+
      place(0,0,line(0,0,0,-27,deep,5),1,30*t)+place(0,0,line(0,0,0,-40,clay,2),1,t*360)+dot(0,0,4,ink));
    return [paperChart('甲 '+week(h),'乙 '+week(h+d))+face(93,h)+face(269,h+d)+slider(0,h,0,48),
      '甲 '+week(h)+'，加上 '+d+' 小时得到乙 '+week(h+d)+'。'+(Math.floor(h/24)===Math.floor((h+d)/24)?'日期相同。':'两地日期不同。')+'钟面每 12 小时重复，日期按 24 小时进退。'];
  }];
  const pendulum=()=>['俯视理想傅科摆。以初始南北线为参照，播放多个时刻的摆动平面记录。切换实验地点和图层。',[
    P('经过时长',0,24,4,'时',.5,8800),R('北纬为正',-90,90,30,'°',5),C('图层',['只看记录','叠加解释'])
  ],([n,k,z])=>{
    const a=n*15*sin(k),ray=(v,c,w)=>place(101,100,line(0,-50,0,50,c,w),1,v);
    return [cosmos('摆动线 · '+n+' h',k+'° 纬度')+
      dot(101,100,56,dusk,beamBlue,1)+repeat(24,j=>place(101,100,line(0,-55,0,j%3?-52:-46,0===j?paper:sea,2),1,j*15))+
      ray(0,paper,1)+repeat(Math.floor(n),j=>ray(j*15*sin(k),'#8ce6fb57',1.5))+ray(a,beamGold,3)+
      bead(101+49*sin(a),100-49*cos(a),6,amber)+tag(262,68,'累计 '+fmt(abs(a),1)+'°',165,dusk,beamGold)+
      words(262,105,k===0||n===0?'无偏转':k>0?'顺时针':'逆时针',160,ice)+
      (z?words(262,141,'地面随地球转动',157,beamBlue):words(262,141,'白线为初始方向',157,silver))+litTrack(0,n,0,24),
      '纬度 '+k+'°，'+n+' 小时，按连续记录累计转过 '+fmt(abs(a),1)+'°。'+(z?'可用地球相对摆动平面的转动解释。模型约取每小时 15° 乘纬度正弦，赤道为零，两半球方向相反。':'图上能直接比较的是摆动方向相对地面标线的改变。')];
  }];
  const shipSight=()=>['从球面上方看假想赤道航行。换成外部视角，比较航线方向记录和从远处看到的轮廓。',[
    P('向东航行',0,360,125,'°',5,8400),C('观察方式',['沿程经度','远处全貌'])
  ],([n,k])=>{
    const x=108,y=99,u=delta(n),name=u===-180?'180°':u===0?'0°':abs(u)+'°'+(u>0?'E':'W');
    return [cosmos('由本初子午线起',name)+sphere(x,y,47)+
      (k?dot(x,y,47,'none',lemon,2):curve(series(101,j=>[x+53*sin(n*j/100),y+53*cos(n*j/100)]),lemon,3)+
        dot(x,y+53,5,ice)+compass(x,y,x+53*sin(n),y+53*cos(n),-1))+
      words(265,74,k?'远看外缘':'已走圆周比例',160,beamBlue)+tag(265,111,k?'近似圆形':fmt(n/3.6,1)+'%',154,dusk,paper)+
      litTrack(0,n,0,360),
      '假设沿赤道航行 '+n+'°，到 '+name+'。'+(k?'外部观察直接获得可见一侧的轮廓，图用绘制的圆形示意。':'环行可回到出发点，提供一路连接的证据。不能据此算出极半径。')+'这里不复刻真实航线。'];
  }];
  const eclipseProof=()=>['改变光源方向，比较圆球与薄圆片的投影。遮住模型看右图，再打开左图检查解释。',[
    P('偏离圆片法线',0,90,55,'°'),C('被照模型',['球体','薄圆片'],1),C('观察',['光路和影子','只看影子'])
  ],([a,k,j])=>{
    const r=k?44*cos(a):44;
    return [cosmos('平行光 · '+a+'°',j?'观察轮廓':'检验模型')+
      (j?'':repeat(5,z=>arrow(17,63+18*z,180,63+18*z,lemon,1.4))+
      (k?place(97,99,line(0,-44,0,44,water,5),1,a):sphere(97,99,44)))+
      dot(272,99,55,iceBlue)+oval(272,99,r,44,night)+litTrack(0,a,0,90),
      '照明角度改变 '+a+'°，'+(j?'右图所见':'这块'+(k?'圆片':'球体')+'的')+'投影短径约为长径的 '+fmt(r/44*100,1)+'%。'+(k?'正对时也能投出圆影，需要不同角度的记录。':'转动观察方向，球形的投影仍是圆。')+'月食时实际看到的常只是影子边缘的一段。'];
  }];
  const radiusDiff=()=>['将扁平程度逐渐夸大。右栏用相同单位保留实际教材半径，计算相对差时换一下分母。',[
    P('图中半径差放大',1,120,85,'倍'),C('半径单位',['千米','米']),C('比较基准',['赤道半径','极半径'])
  ],([n,k,b])=>{
    const m=k?1000:1,u=k?'米':'千米',f=21/(b?6357:6378),r=55*(1-n*21/6378);
    return [paperChart('半径差放大 '+n+' 倍','相差 '+21*m+u)+dot(90,100,55,'none',sea,1)+oval(90,100,55,r,water,deep,2)+
      oval(90,100,26,r,'none',teal,1)+arrow(90,100,145,100,rose,2)+arrow(90,100,90,100-r,teal,2)+
      tag(254,64,'赤道 '+6378*m,175,paper,rose)+tag(254,101,'两极 '+6357*m,175,paper,forest)+
      words(254,146,'相对差 '+fmt(f*100,4)+'%',180)+slider(0,n,1,120),
      '半径差 = '+6378*m+' − '+6357*m+' = '+21*m+' '+u+'，占'+(b?'极':'赤道')+'半径约 '+fmt(100*f,4)+'%。图中将差放大 '+n+' 倍，实际比例请回到 1 倍看。'];
  }];
  register([
    ["geography.longitude-latitude-span","区分我国南北气温差异和东西晨昏差异的位置线索","比较冬季南北景观要看纬度跨度，同一时刻东西两地天色不同则要看经度位置。观察的现象决定先查哪一组坐标。","人教版（2022年课标修订） · 八年级上册 · 印刷第4页",'geographicRange'],
    ["geography.time-date-rollover","比较同一时刻的钟面和日期","两地钟表可以同时显示不同时间。按给定时差换算，越过午夜时要同步更新日期。","中图版（主编：王民）地理（平台教材） · 八年级上册 · 印刷第 6 页",'timeCities'],
    ["geography.gded7-upper-pendulum","区分傅科摆现象与自转解释","材料用沙盘图案和摆动记录说明地球自转的证据。","粤教粤人版（2022年课标修订） · 七年级上册 · 印刷第 54 页",'pendulum'],
    ["geography.gded7-upper-round","区分环航证据与太空影像","课文沿时间顺序展现人类认识地球形状的过程。","粤教粤人版（2022年课标修订） · 七年级上册 · 印刷第 3 页",'shipSight'],
    ["geography.earth-shape-evidence-chain","区分古代地球模型和检验模型的观察证据","画出想象中的天地结构是一种解释。要比较不同解释，可找能反复观察的现象，检查模型能否说明月食时地球投影的轮廓。","配套商务星球版地理图册（平台教材） · 七年级上册 · 印刷第 6 页",'eclipseProof'],
    ["geography.use-paired-earth-radii-to-report-both-absolute-and-relative-shape-differences","用相同单位的赤道半径与极半径计算绝对差和相对差","本页并列极半径、赤道半径及平均半径，以小差说明近似球体的尺度。","湘教版（2022年课标修订） · 七年级上册 · 印刷第 22 页",'radiusDiff']
  ],{geographicRange,timeCities,pendulum,shipSight,eclipseProof,radiusDiff});

  const planetClues=q=>['三个虚拟天体的资料栏。移动检索标记，把当前证据与其余天体逐项对照。绿色表示该项符合本轮要求，不能据此断言存在生命。',[
    P('检索阶段',1,3,2,'项',1,5600),C('重点天体',['甲','乙','丙'],q?1:0),C('水的证据',['初次记录','新增乙地证据'])
  ],([n,k,b])=>{
    const tables=q?[[410,0,1],[15,b,1],[-63,1,0]]:[[13,0,1],[21,b,1],[18,1,0]],flags=tables.map(([t,w,a])=>[t>0&&t<35,!!w,!!a]);
    const total=flags.filter(a=>a.slice(0,n).every(Boolean)).length;
    return [cosmos('候选 '+total+' 个',['温度','再查液态水','再查大气'][n-1])+repeat(3,j=>{
      const x=66+114*j;return tap(1,j,rect(x-52,41,104,117,dusk,7,j===k?gold:slate,j===k?2:1)+
        bead(x-25,65,14,[clay,cobalt,sea][j])+words(x+14,70,label(j),49,paper)+
        repeat(3,t=>words(x,99+23*t,[tables[j][0]+'℃',tables[j][1]?'有液态水':'水未证实',tables[j][2]?'有大气':'大气未证实'][t],96,t>=n?sea:flags[j][t]?pistachio:tangerine,14)));
    })+litTrack(0,n,1,3),
      '第 '+n+' 项，'+label(k)+'温度 '+tables[k][0]+'℃。乙地液态水'+(b?'已有证据':'未证实')+'。满足现有筛选条件的有 '+total+' 个。温度先按教学区间 0℃ 到 35℃ 初筛，未证实与已证实缺少要区分。'];
  }];
  const scaleOrbits=()=>['两个虚构天体，实际半径比 1∶2，中心距为小天体半径的 30 倍。比较图示大小和距离能否用同一把尺。',[
    P('图中半径倍率',1,3,2,'倍',.1),R('中心距倍率',.6,1,.8,'倍',.1)
  ],([a,b])=>{
    const d=b*240,ratio=d/(8*a);
    return [cosmos('中心距 '+fmt(d)+' 格',a===b?'同比例':'比例不一致')+
      line(42,135,42+d,135,beamGold,2)+repeat(2,j=>line(42+j*d,81,42+j*d,143,sea,1,'3 3'))+
      bead(42,82,a*8,clay)+bead(42+d,82,16*a,cobalt)+dot(42,82,2,paper)+dot(42+d,82,2,paper)+
      words(42+d/2,155,'相当于 '+fmt(ratio,1)+' 个小半径',198,beamBlue)+litTrack(0,a,1,3),
      '半径放大 '+a+' 倍，距离按 '+b+' 倍，图上量得 '+fmt(ratio,1)+' 个小半径。'+(a===b?'与给定数据相符。':'大小和距离不共用比例，不能由外观反推实际间隔。')];
  }];
  const seasons=['立春','雨水','惊蛰','春分','清明','谷雨','立夏','小满','芒种','夏至','小暑','大暑','立秋','处暑','白露','秋分','寒露','霜降','立冬','小雪','大雪','冬至','小寒','大寒'];
  const seasonal=q=>[q?'顺时针翻阅二十四节气，观察相邻两个节气的次序，定位四季起点和一份农事记录。':'按节气翻阅两处校园的同种树木照片记录，比较第一次看到萌芽的时间。',[
    P('立春起的序号',1,24,q?13:3,'',1,11500),C('记录',q?['春播','秋收']:['低地校园','高地校园'])
  ],([i,k])=>{
    const a=(i-1)*15,n=q?(k?16:5):(k?5:3),diff=i-n;
    return [paperChart('第 '+i+' 个 · '+seasons[i-1],['春','夏','秋','冬'][Math.floor((i-1)/6)]+'季')+
      repeat(24,j=>{const c=[teal,amber,clay,deep][Math.floor(j/6)];
        return tap(0,j+1,dot(93+48*sin(15*j),100-48*cos(15*j),j%6===0?6:4,c))})+
      words(93,105,seasons[i-1],65)+compass(93,100,93+48*sin(a),100-48*cos(a),15)+
      tag(253,65,'上个 '+seasons[(i+22)%24],150)+tag(253,104,'下个 '+seasons[i%24],150)+
      words(253,149,(q?(k?'秋收':'春播'):'萌芽')+'记录在'+seasons[n-1],174)+slider(0,i,1,24),
      '第 '+i+' 个节气为'+seasons[i-1]+'，'+(q?'本例'+(k?'秋收':'春播'):(k?'高地':'低地')+'校园首次观察到萌芽')+'在'+seasons[n-1]+'，'+(diff?'相差 '+abs(diff)+' 个位置。':'与当前位置重合。')+'按立春、立夏、立秋、立冬分季，这份样例不适用于所有地方。'];
  }];
  const scaledTime=()=>['在航天展板上给材料标位置。固定起始年，用尺量横向距离，比较等间距排版造成的时间误差。',[
    P('材料年份',2000,2025,2018,'年',1,7600),R('每厘米代表',2,10,5,'年'),C('排版',['按年份','等间距'])
  ],([n,k,b])=>{
    const x=24+24*(n-2000)/k;
    return [paperChart('起点 2000 年','尺距 '+fmt((n-2000)/k)+' cm')+line(24,131,331,131,slate,2)+
      repeat(13,j=>line(24+j*24,131,24+j*24,141,slate,1))+
      repeat(3,j=>{const u=b?24+148*j:24+24*[0,5,25][j]/k;return dot(u,101,6,deep)+line(u,105,u,128,deep,2)})+
      drag(0,line(x,71,x,128,rose,2)+pin(x,73)+tag(clamp(x,54,299),51,n+'年',91),24/k)+
      words(180,156,'蓝点为 2000、2005、2025 年材料',333)+slider(0,n,2000,2025),
      '距起点 '+(n-2000)+' 年，除以 '+k+' 年/厘米，标在 '+fmt((n-2000)/k)+' 厘米处。'+(b?'蓝点用等间距，会掩盖两段真实的 5 年、20 年之差。':'第二段的长度是第一段的 4 倍。')+'用假设展品年份练刻度，屏幕不按厘米原大显示。'];
  }];
  register([
    ["geography.gded7-upper-compare","从行星表中筛选环境证据","探究表格引导学生比较不同行星存在生命的条件。","粤教粤人版（2022年课标修订） · 七年级上册 · 印刷第 39 页",'planetClues',0],
    ["geography.pep-seven-upper-habitability-evidence","综合温度与水等条件判断行星环境","表1.1把不同天体的表面平均温度列在一起，读出冷热之后还要结合水和大气条件。","人教版（2022年课标修订） · 七年级上册 · 教材第 7 页",'planetClues',1],
    ["geography.gded7-upper-space","识别宇宙背景图的比例限制","单元首页的宇宙背景图标明天体未按真实比例绘制。","粤教粤人版（2022年课标修订） · 七年级上册 · 教材第 33 页",'scaleOrbits'],
    ["geography.gded7-upper-terms","区分节气顺序和当地物候","节气资料联系地球公转、农事安排和地方气象变化。","粤教粤人版（2022年课标修订） · 七年级上册 · 印刷第 59 页",'seasonal',0],
    ["geography.xiang8-upper-solar-term-season","依二十四节气图定位农事活动的季节","圆形节气图按月份和季节排列节气，图下活动要求辨别反映时令变化的名称。","湘教版（2022年课标修订） · 八年级上册 · 印刷第 38 页",'seasonal',1],
    ["geography.gded7-upper-timeline","按年份间隔绘制航天时间轴","第二个跨学科主题以航天大事记为素材组织时间轴。","粤教粤人版（2022年课标修订） · 七年级上册 · 印刷第 122 页",'scaledTime']
  ],{planetClues,scaleOrbits,seasonal,scaledTime});

  const lerp=(a,b,t)=>a+(b-a)*t;
  const sample=(arr,u)=>{const n=arr.length-1,v=n*clamp(u,0,1),j=Math.min(n-1,Math.floor(v));return lerp(arr[j],arr[j+1],v-j)};
  const terrainPaint=h=>h<0?water:h<200?leaf:h<500?grass:h<1000?sand:h<2000?amber:h<3500?rock:snow;
  const sectionBook=q=>{
    const rows=[
      ['川西至盆地','先比较西部与东部的大势，再缩小测量窗口，查同侧的起伏。',[4100,4200,3750,4750,3900,3050,3400,1800,560,520,670,820,560,790,520,1640,1980],['川西高原山地','盆地内部','东侧山地'],[8,15]],
      ['天山至昆仑山','穿过盆地。把只看中央一小段得到的印象与整条剖面对照。',[4100,5000,3800,1600,1250,1110,970,900,1040,1150,1280,1450,1980,3120,4700,5100,5300],['北侧山地','盆地内部','南侧山地'],[4,12]],
      ['台湾岛西至东','从西岸移到东岸，先按颜色圈出高处，再查海拔。',[8,10,25,40,85,120,290,710,1360,1810,2350,3250,2180,1190,240,530,12],['西部低地','中东部山地','东岸附近'],[6,14]],
      ['东部至西部','沿近北纬 30° 的抽象分段路线，由东向西核对景观照片该归入哪一段。',[35,47,15,41,120,590,1450,200,1530,640,690,1680,3300,4700,4380,4380,4750],['平原河网','河流峡谷','高原湖区'],[5,12]],
      ['四川盆地','从西缘穿过盆内平地和丘陵。比较全段与局部的高差。',[2750,2410,1800,730,560,527,520,512,525,680,440,830,540,670,410,1310,1990],['西侧山地','盆内平地','丘陵至东缘'],[4,9]]
    ][q];
    const [title,prompt,H,names,cuts]=rows,high=Math.max(...H);
    return [prompt+' 顶条为沿线设色，下面是剖面。横距和高差均简化，不作实测。',[
      P('沿线测点',0,16,q===2?10:7,'号',1,8500),C('高差范围',['本点及相邻','全线'])
    ],([i,b])=>{
      const X=j=>28+j*19,Y=v=>153-77*v/high,lo=b?0:Math.max(i-1,0),hi=b?16:Math.min(16,i+1),arr=H.slice(lo,hi+1),diff=Math.max(...arr)-Math.min(...arr);
      const seg=names[i<cuts[0]?0:i<cuts[1]?1:2];
      let art=paperChart(title,'高差 '+diff+' m')+repeat(17,j=>tap(0,j,rect(X(j)-9,42,18,18,terrainPaint(H[j]),1,j===i?ink:sea)))+
        frame(28,77,304,76,8,4)+shape([[28,153],...H.map((h,j)=>[X(j),Y(h)]),[332,153]],tea,rock,2)+
        rect(X(lo),70,X(hi)-X(lo),85,'#107d912f',1,deep)+line(28,Y(H[i]),332,Y(H[i]),deep,1,'4 4')+
        drag(0,line(X(i),58,X(i),155,rose,1.7)+pin(X(i),Y(H[i])),19);
      if(q===3)art+=line(X(14),Y(4380),X(15),Y(4380),deep,4);
      return [art+slider(0,i,0,16,28,181,304),'第 '+i+' 点，示意海拔 '+H[i]+' m，属于'+seg+'。'+(b?'全线':'第 '+lo+' 至 '+hi+' 点')+'内，最高 '+Math.max(...arr)+' m，最低 '+Math.min(...arr)+' m，高差 '+diff+' m。'+
        (q===2?'绿色为低地，黄褐为较高处。':q===3?'路线向西，峡谷与高原湖区的海拔及起伏特征不同。':'判断盆地等整体形态还要对照其他方向的地形。')];
    }];
  };
  const seabed=()=>['拖动测深标记，从大陆架向外海移动。比较测点前后各 10 千米范围内的深度差和每千米下降量。',[
    P('离岸',10,190,110,'km',1,8200),R('坡降起点',70,110,90,'km',10)
  ],([n,s])=>{
    const f=x=>x<s?2*x:x<s+40?2*s+90*(x-s):2*s+3600+2*(x-s-40),X=x=>24+1.55*x,Y=x=>55+.024*f(x);
    const zone=n<s?'近岸浅缓段':n<s+40?'外缘陡降段':'外海深水段',d=f(n+10)-f(n-10);
    return [paperChart('离岸 '+n+' km','水深 '+f(n)+' m')+rect(24,55,310,98,water)+
      shape([[24,155],...[0,s,s+40,200].map(x=>[X(x),Y(x)]),[334,155]],tea,rock,2)+
      rect(X(n-10),55,31,98,'#0825431e',0,deep)+line(24,55,334,55,deep,2)+
      drag(0,line(X(n),52,X(n),Y(n),rose,2)+pin(X(n),Y(n)),1.55)+slider(0,n,10,190,39.5,180,279),
      '离岸 '+n+' km，水深 '+f(n)+' m。'+zone+'。测深窗口内向外 20 km 深度增加 '+d+' m，平均每千米深 '+fmt(d/20)+' m。坡降起点 '+s+' km，变坡处的窗口可能跨两段。'];
  }];
  const narrowValley=()=>['看垂直于河道的示意断面。收窄两壁，移动测点比较谷底和谷肩，判断是否满足峡谷的形态特征。',[
    P('横距',-150,150,-45,'m',5),R('谷底宽',20,160,60,'m',10),R('单侧坡面水平长度',15,60,40,'m',5)
  ],([n,w,r])=>{
    const high=x=>120*clamp((abs(x)-w/2)/r,0,1),Y=x=>147-.8*high(x),X=x=>180+x;
    return [paperChart('谷底宽 '+w+' m','侧坡 '+fmt(Math.atan(120/r)*180/PI,1)+'°')+
      shape([[30,153],...[-150,-w/2-r,-w/2,w/2,w/2+r,150].map(x=>[X(x),Y(x)]),[330,153]],rock,earth,2)+
      repeat(4,i=>curve(series(81,j=>[30+3.75*j,Math.min(153,Y(3.75*j-150)+9+15*i)]),tea,1.5))+
      rect(172,142,16,7,water,2)+drag(0,line(X(n),47,X(n),151,deep,1,'3 4')+pin(X(n),Y(n)),1)+slider(0,n,-150,150,30,180,300),
      '横距 '+n+' m，比谷底高 '+fmt(high(n))+' m。谷底宽 '+w+' m，两侧各跨 '+r+' m 上升 120 m。越窄越陡，峡谷形态越突出。图上横纵比例稍有差异，坡度按读数计算，不能推断形成时间。'];
  }];
  const loessShape=()=>['俯视等高轮廓，在黄土高地上移动剖面线。将俯视图中长宽比和右侧横向剖面的平顶宽度放在一起看。',[
    P('切线位置',-40,40,5,'格'),C('地貌',['塬','梁','峁'])
  ],([n,k])=>{
    const rx=[54,62,45][k],ry=[48,21,43][k],flat=[.77,.16,.05][k],w=t=>Math.sqrt(Math.max(0,t*t-(n/ry)**2))*rx;
    const height=x=>Math.min(1,Math.max(0,(1-Math.hypot(x/rx,n/ry))/(1-flat)));
    return [paperChart('俯视 · '+['塬','梁','峁'][k],'平顶 '+fmt(2*w(flat),1)+' 格')+
      repeat(5,i=>oval(92,100,rx*(1-i*(1-flat)/4),ry*(1-i*(1-flat)/4),[sand,amber,tea,lime,grass][i],rock,1))+
      drag(0,line(18,100+n,163,100+n,rose,2)+pin(27,100+n),1,true)+
      frame(188,51,156,94,6,4)+shape([[188,145],...series(101,i=>[188+1.56*i,145-height((i-50)*1.4)*78]),[344,145]],tea,earth,2)+slider(0,n,-40,40),
      '切线偏移 '+n+' 格，本条剖面穿过高地 '+fmt(2*w(1),1)+' 格，其中平顶 '+fmt(2*w(flat),1)+' 格。'+['塬顶较平且宽。','梁沿长轴延伸，横向较窄。','峁的轮廓近圆，顶较小。'][k]+'回到中央再比，切线偏远可能错过顶部。'];
  }];
  register([
    ["geography.basin-and-plateau","从地势与地形分别描述川西和四川盆地","比较四川省内的区域差异，既要看川西高原山地的海拔和起伏，也要看四川盆地与周边山地的高低关系。","中图版（王民主编，2022年课标修订） · 七年级下册 · 印刷第 71 页",'sectionBook',0],
    ["geography.gded7-upper-landforms","结合绝对高度和局部起伏识别地形","地形分类把海拔与相对高度作为需要同时考虑的指标。","中华中图版（五四学制·2022年课标修订） · 七年级上册 · 印刷第38页",'sectionBook',1],
    ["geography.island-topography","按分层设色图追踪台湾岛从西到东的地势","分层设色图用不同颜色表示海拔范围。读岛屿地形时要按图例比较同一方向上连续出现的高度带。","中图版（王民主编，2022年课标修订） · 七年级下册 · 印刷第 106 页",'sectionBook',2],
    ["geography.match-regional-scene-notes-to-the-labeled-intervals-of-a-transect","沿同一剖面线路把景观记录和标注区段配对","本页采用跨东部与西北的线路示意，让学生将景观与所经过的区域联系。","中华中图版（五四学制·2022年课标修订） · 七年级上册 · 目录页序第34页",'sectionBook',3],
    ["geography.xiang8-upper-sichuan-interior","分开认识四川盆地外围与内部地形","盆地影像标出四川盆地和成都平原等地点，局部景观补充内部地表特征。","湘教版（2022年课标修订） · 八年级上册 · 印刷第 32 页",'sectionBook',4],
    ["geography.gded7-upper-seafloor","沿海底剖面由浅入深定位大陆坡","海底地形图用坡度和水深表示陆架及其外缘地形。","粤教粤人版（2022年课标修订） · 七年级上册 · 印刷第 67 页",'seabed'],
    ["geography.gorge-cliffs","从岩壁与河道辨认太鲁阁峡谷景观","峡谷照片中陡峭的两壁和受约束的河道能说明谷地形态，单张照片难以确定形成历时。","粤教粤人版（2022年课标修订） · 八年级下册 · 印刷第 40 页",'narrowValley'],
    ["geography.loess-landforms","比较塬梁峁的顶部形态与延伸方向","黄土地貌可以依据外形归类。分辨塬、梁和峁时，可依次观察顶部是否开阔、整体是否狭长。","鲁教版（五四学制·2022年课标修订） · 七年级下册 · 印刷第31页",'loessShape']
  ],{sectionBook,seabed,narrowValley,loessShape});

  const islandProfile=()=>['移动海底测深点，调节岛高。将零线上方与下方量得的长度拼到右侧，比较两点高度。',[
    P('海底水深',0,1600,800,'m',25),R('岛顶海拔',0,1600,975,'m',25)
  ],([d,h])=>{
    const top=100-.036*h,bot=100+.036*d;
    return [paperChart('岛顶 +'+h+' m','海底 '+(-d)+' m')+rect(8,100,232,60,water)+
      shape([[8,161],[8,118],[40,106],[78,top],[130,bot],[217,bot],[240,147],[240,161]],tea,rock,2)+
      line(8,100,245,100,deep,2,'5 5')+drag(1,pin(78,top,forest),-.036,true)+drag(0,pin(176,bot,deep),.036,true)+
      rect(246,top,18,100-top,leaf,1)+rect(246,100,18,bot-100,deep,1)+tag(311,99,(h+d)+' m',82)+slider(0,d,0,1600),
      '水深 '+d+' m 对应海拔 '+(-d)+' m。岛顶比海底高 '+h+' − ('+(-d)+') = '+(h+d)+' m。'];
  }];
  const limestone=()=>['压缩时间的剖面复原。比较沉积层、抬升后的陆地和侵蚀留下的岩柱。关闭侵蚀再播放一次。',[
    P('形成进度',0,100,82,'%',1,8300),C('抬升之后',['继续侵蚀','假设无侵蚀'])
  ],([n,b])=>{
    const settled=Math.min(1,n/30),up=clamp((n-30)/30,0,1),cut=b?0:Math.max(0,(n-60)/40),y=158-47*settled-61*up;
    return [paperChart('阶段 '+n+'%',n<30?'沉积':n<60?'抬升':b?'保留原状':'差异侵蚀')+
      rect(12,85,336,74,water)+repeat(4,j=>line(18+70*j,92,44+70*j,92,paper,2))+
      repeat(84,j=>{const h=y+cut*(28+21*sin(j*15))*Math.pow(abs(sin(24*j)),3),x=12+j*4;
        return rect(x,h,4.3,161-h,rock,0)+repeat(4,k=>{const a=y+11*k*settled;return a>h?rect(x,a,4.3,2,tea,0):''});
      })+
      (n<30?repeat(18,k=>dot(21+18*k,87+(k*11+n)%21,2,rock)):'')+slider(0,n,0,100),
      '进度 '+n+'%。'+(n<30?'颗粒在水下逐渐堆积。':n<60?'已形成的示意岩层整体上升。':b?'已抬升，缺少后期侵蚀，看不到岩柱间的沟槽。':'裂隙附近侵蚀较强，残留岩柱相对突出。')+(n<60?(b?'后段设为无侵蚀。':'稍后加入侵蚀。'):'')+'时间轴不按实际地质年代等分。'];
  }];
  const verticalForest=()=>['在长白山植被带示意中沿山坡移动。在同一高程改看另一侧，再比较两处给定的降水记录。',[
    P('相对高度',0,100,62,'%',1,6000),C('坡面',['西北坡','东南坡'])
  ],([n,j])=>{
    const z=clamp(Math.floor(n/25),0,3),X=k=>j?324-1.44*k:36+1.44*k,Y=k=>153-k;
    const names=['针阔混交林','针叶林','岳桦林','高山苔原'],amount=[690,1160];
    return [paperChart('山脚起 '+n+'%',names[z])+
      repeat(4,k=>shape([[36+36*k,153-k*25],[180,53],[324-36*k,153-k*25]],[forest,leaf,lime,tea][k],slate,.8))+
      repeat(4,k=>{const u=12+k*24;return (k<3?tree(36+u*1.44,Y(u),.39-k*.08)+tree(324-u*1.44,Y(u),.39-k*.08):'')})+
      tag(60,59,'西北 '+amount[0],100)+tag(300,59,'东南 '+amount[1],100)+
      dash(24,Y(n),336,Y(n),deep)+drag(0,pin(X(n),Y(n)),-1,true)+slider(0,n,0,100),
      (j?'东南坡':'西北坡')+'，爬到 '+n+'%，位于'+names[z]+'。本组假设年降水 '+amount[j]+' mm。等高换坡用来比较两侧，沿一坡升高用来观察带谱。带界与降水均作示意。'];
  }];
  const isotherm=()=>['在同长的东西剖面上取两点。改变等温线间距和等温距，看相同距离内的温差。',[
    P('取样横距',0,240,120,'km',5),R('相邻线相距',40,120,60,'km',20),R('等温距',1,4,2,'℃')
  ],([n,k,d])=>{
    const X=u=>30+1.25*u,T=u=>d*u/k;
    return [paperChart('距起点 '+n+' km','温差 '+fmt(T(n))+'℃')+
      repeat(Math.ceil(240/k),j=>rect(X(j*k),76,1.25*Math.min(k,240-k*j),75,[water,sky,grass,tea,sand,amber][j],0))+
      repeat(Math.floor(240/k)+1,j=>line(X(j*k),70,X(j*k),152,deep,2)+words(X(j*k),61,(j*d)+'°',48))+
      arrow(30,111,X(n),111,rose)+drag(0,pin(X(n),111),1.25)+slider(0,n,0,240,30,180,300),
      '每跨 '+k+' km 变 '+d+'℃，每百千米约变 '+fmt(100*d/k)+'℃。在 '+n+' km 中共变 '+fmt(T(n))+'℃。线间按均匀变化估读。等温距不同时，不能只数线。'];
  }];
  const julyHeat=()=>['沿近似同纬度的一条线对照七月温度层和地形层。测点不动，只切换图层，再核对两者的变化。',[
    P('由高地至低地',0,100,29,'%',1,6900),C('专题',['七月气温','地势'])
  ],([n,k])=>{
    const H=[4080,4620,4450,3720,4120,2240,1700,420,830,290,140],T=[12,7,9,10,11,19,20,26,24,28,27],h=sample(H,n/100),t=sample(T,n/100);
    return [paperChart('海拔 '+fmt(h,0)+' m','七月 '+fmt(t,1)+'℃')+
      repeat(50,j=>{const x=30+6*j,v=sample(T,j/50),s=sample(H,j/50);return rect(x,43,6.2,39,k?terrainPaint(s):v<10?cobalt:v<15?water:v<20?grass:v<25?sand:clay,0)})+
      shape([[30,156],...H.map((v,j)=>[30+j*30,156-v/75]),[330,156]],tea,rock,2)+
      drag(0,dash(30+n*3,41,30+n*3,158,deep)+pin(30+n*3,156-h/75),3)+slider(0,n,0,100,30,180,300),
      '位置 '+n+'%，示意海拔 '+fmt(h,0)+' m，气温 '+fmt(t,1)+'℃。'+(k?'顶部设色由低处绿色过渡到高处棕白。':'顶部蓝色较冷，橙色较暖。')+'两条数据分别给定，中间点线性估读。高原凉爽可联系海拔解释，气温也有其他影响因素。'];
  }];
  register([
    ["geography.seabed-profile-zero","从海平面零线比较岛顶与海底","剖面以海平面为零。水深向下量，海拔向上为正。跨零线的高差要把零线上下两段合起来。","配套商务星球版地理图册（平台教材） · 八年级上册 · 印刷第 6 页",'islandProfile'],
    ["geography.order-deposition-uplift-and-erosion-using-their-separate-landscape-traces","从沉积、抬升和侵蚀的证据排地貌形成顺序","石林叙述将石灰岩沉积、岩层抬升和后续侵蚀分阶段呈现。","鲁教版（五四学制·2022年课标修订） · 七年级下册 · 印刷第30页",'limestone'],
    ["geography.compare-changbai-vegetation-with-altitude-and-slope-exposure","把长白山植被带与海拔、坡向分别对照","图6-22用海拔纵轴标出混交林、针叶树、岳桦林和高山苔原。页下另比较东南侧与西北侧的年平均降水量。","湘教版（2022年课标修订） · 八年级下册 · 印刷第35页",'verticalForest'],
    ["geography.read-temperature-change-from-isotherm-spacing-only-on-matched-map-scales","在等温距和距离可比时用疏密判断温差快慢","图5-9画年平均气温等温线，读图提示按数值、疏密和走向读。等温距固定时越密表示单位距离变化越快。","湘教版（2022年课标修订） · 七年级上册 · 印刷第 88 页",'isotherm'],
    ["geography.xiang8-upper-july-plateau-exception","用七月温度图辨认高原低温区","七月平均气温图在大片暖色区之外呈现西南部高地的低温区，可与地形图对照。","湘教版（2022年课标修订） · 八年级上册 · 印刷第 40 页",'julyHeat']
  ],{islandProfile,limestone,verticalForest,isotherm,julyHeat});

  const caveArea=()=>['俯视洞底。取 1∶1000，用尺量洞深和宽度，比较长方形与椭圆两种拟合。横向的跨度不等于洞顶高度。',[
    P('图上洞深',3,12,8,'cm',.5),R('图上宽度',1,5,3,'cm',.5),C('近似形状',['长方形','椭圆'])
  ],([n,w,k])=>{
    const x=31+12*n,y=97,rx=12*n,ry=w*12;
    return [paperChart('平面图 · 1∶1000',k?'椭圆近似':'矩形近似')+
      shape(series(80,j=>[x+rx*cos(j*4.5)*(.96+.07*sin(j*33)),y+ry*sin(j*4.5)*(.94+.1*cos(j*29))]),tea,rock,2)+
      (k?oval(x,y,rx,ry,'none',teal,2):rect(31,y-ry,rx*2,ry*2,'none',1,teal,2))+
      drag(1,pin(x,y-ry),-12,true)+drag(0,pin(x+rx,y,rose),24)+line(31,157,x+rx,157,clay,2)+slider(0,n,3,12),
      '图上 '+n+' × '+w+' cm，对应 '+10*n+' × '+10*w+' m。'+(k?'两条半轴相乘再乘 π':'地面长乘宽')+'，约 '+fmt(100*n*w*(k?PI/4:1),1)+' m²。只改变拟合形状也会改变估算。'];
  }];
  const ridgeRoad=()=>['沿山脊路读路程，检查横向最窄处。横向为了可读放大了 4 倍。下图剖面标海拔，不能把它当成街区宽度。',[
    P('沿路里程',0,6000,3000,'m',50),C('视角',['俯视街区','横切山脊'])
  ],([n,k])=>{
    const w=x=>sample([300,210,155,30,175,105,260],x/6000),Y=x=>104+17*sin(360*x/6000),X=x=>30+x/20;
    const floor=w(n);
    let art=k?shape([[20,151],[80,118],[180-floor/4,75],[180+floor/4,75],[285,121],[339,151]],tea,rock,2)+
      house(180,75,.69)+line(180-floor/4,89,180+floor/4,89,rose,2)+tag(180,132,'海拔约 1700 m',161):
      shape([...series(61,j=>[X(j*100),Y(j*100)-w(j*100)/10]),...series(61,j=>[X(6000-j*100),Y(6000-j*100)+w(6000-j*100)/10])],tea,rock,1)+
      curve(series(61,j=>[X(j*100),Y(j*100)]),deep,3)+drag(0,line(X(n),Y(n)-floor/10,X(n),Y(n)+floor/10,rose,2)+pin(X(n),Y(n)),.05);
    return [paperChart('里程 '+n+' m','宽 '+fmt(floor,1)+' m')+art+slider(0,n,0,6000,30,180,300),
      '距起点 '+n+' m，此处横宽约 '+fmt(floor,1)+' m，全长是这一宽度的 '+fmt(6000/floor,1)+' 倍。'+(k?'山脊剖面展示垂直尺度。':'俯视图展示沿线与横向尺度。')+'沿用案例的总长和宽度范围，中间测点按示意插入。'];
  }];
  const mapScale=()=>['拖红点量图距。选择比例尺，读地面距离。再把相同端点改成沿折线路径测量。',[
    P('直线图距',1,8,6,'cm',.25),R('分母万数',5,40,15,'万',5),C('测量方式',['直线','沿路'])
  ],([n,k,b])=>{
    const m=n*(b?1.25:1),x=28+n*36;
    return [paperChart('比例尺 1∶'+k+'万',fmt(m*k/10,3)+' km')+frame(28,44,288,108,8,3)+
      curve([[28,151],[(x+28)/2,151-13.5*n],[x,151]],b?clay:sea,4)+line(28,151,x,151,b?sea:deep,b?1:4)+
      dot(28,151,6,deep)+drag(0,pin(x,151),36)+slider(0,n,1,8,64,181,252),
      '直线图距 '+n+' cm，'+(b?'折线路长按直线的 1.25 倍构造，':'')+'本次量得 '+fmt(m,4)+' cm。每厘米代表 '+k/10+' km，地面距离约 '+fmt(m*k/10,3)+' km。屏幕格距只作示意。'];
  }];
  const riverSection=()=>['调水位，观察梯形水面宽度如何随之改变。坡岸每升高 1 m，左右各向外展开 1 m。',[
    P('水深',0,6,3,'m',.25),R('河底宽',2,12,7,'m'),C('辅助线',['完整断面','分解面积'])
  ],([n,w,k])=>{
    const s=w+2*n,y=149-16*n,x=180-6*w;
    return [paperChart('水面宽 '+s+' m','面积 '+fmt((w+n)*n,3)+' m²')+
      shape([[9,53],[x-72,53],[x,149],[360-x,149],[432-x,53],[351,53],[351,159],[9,159]],tea,rock,2)+
      shape([[x-n*12,y],[x,149],[360-x,149],[360-x+12*n,y]],water,deep,1.8)+
      (k?rect(x,y,12*w,16*n,'#10639a50',0,deep)+dash(x,y,x,149):'')+
      drag(0,line(x-12*n,y,360-x+12*n,y,teal,2)+pin(180,y),-16,true)+slider(0,n,0,6),
      '上底 '+s+' m，下底 '+w+' m，高 '+n+' m。'+(k?'矩形 '+fmt(w*n,3)+' 加两边三角形共 '+fmt(n*n,3):'两底和的一半乘水深')+'，过水面积 '+fmt((w+n)*n,3)+' m²。'+(!n?'此时无水，上底取极限宽度。':'不含水面以外的岸坡。')];
  }];
  const polarFlow=()=>['比较等质量的两块冰。左侧在陆地，右侧已漂浮。海面线放大示意，忽略盐度与温度差。',[
    P('融化进度',0,100,65,'%',1,7400),C('融化位置',['陆冰','浮冰']),C('陆上融水去向',['入海','暂存陆地'])
  ],([n,k,b])=>{
    const flow=k||b?0:n,y=120-.21*flow,a=k?1:1-n/100,t=k?1-n/100:1;
    return [paperChart('融化 '+n+'%','新增 '+flow+' 份')+rect(8,y,345,157-y,water,0)+
      shape([[7,157],[7,84],[112,84],[170,157]],rock,earth,2)+rect(20,84-37*a,87,37*a,iceBlue,3,deep)+
      rect(232,y-4*t,87,37*t,iceBlue,3,deep)+dash(172,120,345,120,deep)+
      (flow?arrow(108,76,169,119,teal,3):'')+(b&&!k?rect(44,84-14*n/100,62,14*n/100,teal):'')+slider(0,n,0,100),
      (k?'浮冰':'陆冰')+'融化 '+n+'%，'+(b?'假设陆上融水暂存。':'陆上融水流入海洋。')+'相对于初始排水，海洋新增水量折合 '+flow+' 份。浮冰原先已排开等重水，融化的直接影响近似为零。'];
  }];
  register([
    ["geography.cave-estimate","依据洞穴近似形状估算地面面积","自然洞穴形状不规则。估算地面面积时，要说明用什么平面图形近似，并区分宽度、深度与高度的作用。","中图版（王民主编，2022年课标修订） · 七年级下册 · 印刷第 121 页",'caveArea'],
    ["geography.distinguish-a-ridge-settlements-corridor-length-from-its-cross-slope-width","区分山脊聚落的沿路长度、横向宽度和海拔","绿春案例用约6000米主干道、30米至300米的横向尺度和海拔约1700米描述山脊县城，三种读数解释的空间特征不同。","湘教版（2022年课标修订） · 七年级上册 · 印刷第 68 页",'ridgeRoad'],
    ["geography.gded7-upper-scale","把图上厘米换成地面千米","基本要素部分介绍地图比例尺及其表示方式。","粤教粤人版（2022年课标修订） · 七年级上册 · 印刷第 12 页",'mapScale'],
    ["geography.river-section-shape","把河道横截面简化成梯形估算过水面积","河道模型中，水面宽和河底宽是梯形的两条平行边，垂直水深是高。取过水部分的横截面，不把露出水面的河岸算进去。","人教版（2022年课标修订） · 八年级上册 · 印刷第53页",'riverSection'],
    ["geography.polar-land-ice-flow-and-sea-level-evidence","用冰的位置与流向判断海平面影响","陆地冰盖和山地冰川位于陆地。冰盖损失的质量若以入海冰或融水进入海洋，可增加海水量。浮海冰已经在海上占据部分水体，融化对海平面的直接作用小得多。海平面还受海水升温等过程影响。","人教版（2022年课标修订） · 七年级下册 · 印刷第 112 页",'polarFlow']
  ],{caveArea,ridgeRoad,mapScale,riverSection,polarFlow});

  const sedimentStudy=q=>[
    ['同步观察汇流前的两条支流。照片仅示意色差，比较时以同时段的采样读数为准。','读同一时间窗内的断面数据。用下游减去上游得到每立方米的含沙变化。','开启模拟坡面来水，观察河水混合前后，区分含沙量与每秒带走的泥沙总质量。'][q],
    [P('观测时段',1,6,3,'',1,7800),q===2?C('支流',['普通来水','雨后来水']):C('记录方式',['对齐时段','乙错后一期'])],
    ([n,b])=>{
      const z=n-1,i=b&&q!==2?n:z,A=[2,4,7,3,1,4][z],B=[5,7,3,2,7,9,6][i]+(q===2&&b?6:0);
      const v=q===2&&b?3:1,C=(4*A+v*B)/(4+v),m=q===1?B:C;
      const shade=h=>h>=9?rock:h>=6?clay:h>=4?amber:h>=2?sand:water;
      const one=q===1?'入段':'甲流',two=q===1?'出段':'乙流';
      const art=paperChart('第 '+n+' 期','单位 kg/m³')+
        (q===1?curve([[21,104],[62,91],[131,114]],shade(A),17)+curve([[131,114],[203,117],[254,90],[331,104]],shade(B),17):curve([[43,77],[95,94],[134,126]],shade(A),17)+
        curve([[313,77],[211,86],[134,126]],shade(B),q===2?9*v:16)+
        curve([[134,126],[245,134],[336,153]],shade(m),21))+
        tag(89,58,one+' '+A,130)+tag(269,58,two+' '+B,128)+
        (q===2?tag(230,131,'混合 '+fmt(C),140):tag(90,138,'差 '+fmt(B-A),115))+slider(0,n,1,6);
      return [art,'第 '+n+' 期，'+one+' '+A+' kg/m³，'+two+'第 '+(i+1)+' 期 '+B+' kg/m³。'+(q===2?
        '甲流量 4、乙流量 '+v+' m³/s，混合前后无沉降，合计 '+(4*A+v*B)+' kg/s，混合后 '+fmt(C)+' kg/m³。':
        b?'时间没有对齐，不能作同期差异。':(q===1?'本段每立方米变化 ':'乙与甲相差 ')+fmt(B-A)+' kg/m³。仅适用于本次，不外推所有季节。')];
    }];
  const silkRiver=()=>['沿线走到汇合处，再换一条河往上追。这里采用帛地图材料给出的线宽约定，用自绘河道演示。',[
    P('追踪进度',0,100,35,'%',1,6800),C('上游分支',['左支','右支']),C('画法',['按主次区分','改画等粗'])
  ],([n,k,b])=>{
    const pathA=[[27,55],[95,65],[136,88],[180,94]],pathB=[[315,48],[293,81],[225,85],[180,94]],tail=[[180,94],[160,120],[222,130],[278,150]];
    const route=[...(k?pathB:pathA),...tail.slice(1)],p=sample(route.map(v=>v[0]),n/100),u=sample(route.map(v=>v[1]),n/100);
    return [board(tea)+titleBar('示意帛图 · '+n+'%',b?'等宽':'宽者为干流')+curve(pathA,ink,b?5:10)+curve(pathB,ink,b?5:3)+curve(tail,ink,b?5:10)+
      pin(p,u)+arrow(250,116,298,140,clay,2)+slider(0,n,0,100),
      (k?'右':'左')+'支起行 '+n+'%，'+(n<50?'在交汇前。':n===50?'两线交汇。':'进入下游。')+(b?'等宽后失去了原有的主次线索。':'图例约定交汇前较宽的左线是干流。')+'图上线宽不直接给出河道的实测宽度。'];
  }];
  const drainagePath=q=>[q?'选择山地水源，观察支流怎样通过干流抵达最终出口。对比蓝线终点与分水岭。':'沿着河流从山地追到下游，比较终点在盆地内部与汇入海洋时的判断。',[
    P('沿水路进度',0,100,56,'%',1,7600),C('汇水侧',['盆地一侧','临海一侧'],q),C('路线',['北支','南支'])
  ],([n,k,b])=>{
    const branch=(v,j)=>[[180+(v?27:-27),j?146:48],[180+(v?63:-63),j?121:85],[180+(v?84:-84),100],[180+(v?101:-101),115],[180+(v?131:-131),106]];
    const a=branch(k,b),x=sample(a.map(v=>v[0]),n/100),y=sample(a.map(v=>v[1]),n/100);
    return [paperChart('水路 '+n+'%',n===100?(k?'海洋':'内陆湖'):'追到终点')+
      rect(8,40,344,119,grass)+rect(8,40,158,119,tea)+rect(301,40,51,119,water)+oval(50,109,19,23,water,deep)+
      repeat(3,j=>peak(180,81+j*36,.56,rock))+dash(180,40,180,158,clay)+
      repeat(2,j=>repeat(2,v=>tap(1,v,curve(branch(v,j),deep,3.7)+dot(...branch(v,j)[0],6,paper,teal,2))))+
      curve(a,teal,5)+pin(x,y)+slider(0,n,0,100),
      (b?'南':'北')+'支，第 '+n+'%，'+(n<50?'还在支流。':n<100?'已入干流。':'已到终点。')+(k?'河水向海洋汇流，属外流系统。':'水系止于内陆湖，属内流系统。')+'中间虚线示意分水岭。'];
  }];
  const watershed=q=>[q?'拖动测点，观察相同时间中水流的落差和流量怎样共同影响理论水能。':'沿暗渠向前。比较同距离渠段的渠底高程，观察靠重力输水所需的方向。',[
    P('沿线进度',0,100,60,'%',1,6300),q?R('落差',0,120,70,'m',5):R('末端低于起点',-2,6,4,'m'),q?R('流量',0,80,30,'m³/s',5):C('通路',['连通','中途阻断'])
  ],([n,d,v])=>{
    const h=q?120:106,X=i=>28+3*i,Y=i=>q?56+.76*d*i/100:87+9*d*i/100,body=q?
      shape([[18,155],[18,Y(0)],...series(21,j=>[X(j*5),Y(j*5)]),[338,155]],rock,earth,1):
      shape([[20,45],[326,65],[347,149],[18,149]],tea,rock,1)+repeat(5,j=>line(X(15+15*j),49+j*3,X(15+15*j),Y(15+15*j),paper,6));
    const t=q?n:v?Math.min(n,50):n,g=q?.0098*v*d*n/100:0;
    return [paperChart('高程 '+fmt(h-d*n/100)+' m',q?fmt(g)+' MW':d<=0?'无向前落差':v?'中断':'可顺坡')+
      body+line(28,Y(0),328,Y(100),ocean,9)+
      ((q?v>0:d>0)?line(28,Y(0),X(t),Y(t),water,q?1+.08*v:5):'')+
      (!q&&v?rect(174,Y(50)-12,12,24,clay):'')+
      drag(0,dash(X(n),46,X(n),156,deep)+pin(X(n),Y(n)),3)+slider(0,n,0,100,28,180,300),
      '沿线 '+n+'%，高程 '+fmt(h-d*n/100)+' m。'+(q?'全段落差 '+d+' m，流量 '+v+' m³/s。取水密度 1000 kg/m³、g 为 9.8 m/s²，到此累计落差对应的理论功率 '+fmt(g,3)+' MW，实际利用有损耗。':
       '出口比起点低 '+d+' m。'+(d<=0?'渠底水平或逆坡，缺乏重力输水所需的向前落差。':v?'出口较低，但中途被阻断。':'渠底向出口下降，水可顺坡向前。')+'假设无泵且有水，白线是竖井。')];
  }];
  register([
    ["geography.compare-jing-wei-turbidity-at-matching-confluence-times","用同一汇流时段的证据比较泾渭清浊","第88页图8-3-17及正文将清浊与不同时期、季节的流量及泥沙材料联系。","粤教粤人版（2022年课标修订） · 八年级下册 · 印刷第88页",'sedimentStudy',0],
    ["geography.gded8-upper-silt","用上中游含沙记录追溯泥沙来路","黄河中游流经黄土高原，剖面图配合材料说明泥沙变化。","粤教粤人版（2022年课标修订） · 八年级上册 · 印刷第 45 页",'sedimentStudy',1],
    ["geography.xiang8-upper-loess-sediment","用进出高原的观测解释黄河泥沙来源","黄河含沙量阅读材料联系中游地区的地表条件与泥沙变化。","湘教版（2022年课标修订） · 八年级上册 · 印刷第 60 页",'sedimentStudy',2],
    ["geography.gded7-upper-silk","从帛地图河线的宽窄辨认主次","马王堆帛地图材料介绍河流上下游和干支流的画法。","粤教粤人版（2022年课标修订） · 七年级上册 · 印刷第 11 页",'silkRiver'],
    ["geography.gded8-upper-inland","用终点和沿途环境辨认内陆河","内流区分布资料标出塔里木河等河流水系。","粤教粤人版（2022年课标修订） · 八年级上册 · 印刷第 38 页",'drainagePath',0],
    ["geography.xiang8-upper-drainage-divide","按最终去向划分内流区与外流区","全国内外流区图和流域示意图分层说明河流汇水及出口。","湘教版（2022年课标修订） · 八年级上册 · 印刷第 51 页",'drainagePath',1],
    ["geography.read-karez-flow-direction-from-the-underground-channel-profile","沿坎儿井剖面图判断地下输水方向","本页坎儿井活动给出分布与构造资料，引导把工程与当地干旱环境对读。题中的渠底高度和供水量为模拟。","人教版（2022年课标修订） · 八年级下册 · 印刷第 83 页",'watershed',0],
    ["geography.xiang8-upper-valley-energy","联系峡谷河段的水量和落差理解水能","峡谷急流照片与河段说明展示了长江上游的水流和地势条件。","湘教版（2022年课标修订） · 八年级上册 · 印刷第 56 页",'watershed',1]
  ],{sedimentStudy,silkRiver,drainagePath,watershed});

  const slopeTests=q=>[
    ['观察泥沙到达河道前后，比较坡面覆盖和河道拦截各自改变哪一段。','保持坡长、土壤不变，在两块只改变坡度的地块做对照；再加一处差异，能单独判断坡度吗？','相同面积黑土样地，比较秸秆覆盖和裸地的模拟记录，逐项核对坡度、雨量。'][q],
    [P('观测到第',1,5,3,'期',1,6800),C(q?'乙组变化':'措施位置',q?['按计划','另改雨量']:['坡面覆盖','河道拦截']),C('显示',['分场','累计'])],
    ([n,b,k])=>{
      const list=[5,8,4,9,6],r=k?sum(list.slice(0,n)):list[n-1],A=r*2,B=(q===1?3:q===2?1:b?2:1)*r*(q&&b?1.5:1),carried=!q&&b?B*.6:B;
      const art=paperChart(k?'累计 '+n+' 期':'单看第 '+n+' 期',q&&b?'雨量也改变':'雨量相同')+repeat(2,j=>{
        const x=8+175*j,d= j&&q===1?50:32,h=103-d,cov=j&&(q===2||(!q&&!b));
        return shape([[x,109],[x,h],[x+105,103],[x+160,103],[x+160,111]],tea,rock,1)+
          line(x+108,105,x+159,105,deep,6)+(cov?repeat(6,i=>line(x+i*15,h+i*15*d/105-3,x+i*15+12,h+(i*15+12)*d/105-3,forest,4)):'')+
          (!q&&b&&j?rect(x+126,91,8,18,earth):'')+
          repeat(j&&q&&b?12:8,i=>line(x+i*12,42,x+i*12-3,50,blue,1.4))+
          words(x+80,133,label(j)+'出流 '+(j?fmt(carried):A)+' g',155)+bar(x+6,141,150,j?carried:A,144,clay);
      })+slider(0,n,1,5);
      return [art,'第 '+n+' 期，'+(k?'累计':'本期')+'甲出口泥沙 '+A+' g，乙坡面流入沟渠 '+B+' g，乙出口 '+fmt(carried)+' g。'+
        (q?(b?'乙另增一半雨量，不能把差异全归给一项条件。':'只改变'+(q===1?'乙的坡度。':'乙的地表覆盖，产量和成本要另查。')):b?'乙在河道拦下部分泥沙，坡面流入量不变。':'乙坡面覆盖，流入河道前已不同。')+'数据来源为课堂样例。'];
    }];
  const steppedFarm=q=>[q?'拖动改造进度，在原坡和成形梯田间比较。虚线保留原坡，察看挖方和填方位置。':'从坡顶沿坡走到低洼处。再将坡面改为梯田示意，比较林区、茶园和积水位置。',[
    P(q?'整地进度':'沿坡位置',0,100,65,'%',1,7500),C(q?'田埂':'坡形',q?['留埂','无埂']:['原坡','梯田'])
  ],([n,k])=>{
    const a=q?n/100:k,X=u=>29+3*u,Y=u=>60+u*.9;
    const points=series(5,j=>[...([0,20].map(t=>[X(20*j+t),Y(20*j+lerp(t,10,a))]))]).flat();
    const j=Math.min(4,Math.floor(n/20)),y=Y(lerp(n,j*20+10,a));
    let art=paperChart(q?'整地 '+n+'%':'坡面 '+n+'%',q?(k?'不设埂':'田边设埂'):['林地','茶园','茶园','农田','低洼地'][j])+
      shape([[29,159],...points,[329,159]],tea,rock,2)+dash(29,60,329,150,rose)+
      repeat(5,j=>{const [x,y]=points[j*2+1];return q?
        (k?'':rect(x-5,y-9*a,5,9*a,forest,1))+
        (a>.3?arrow(x-41,y-19,x-10,y-19,teal,2):''):
        j===0?tree(x-25,y-6,.6):j===4?oval(x-21,y-3,24,6,deep):repeat(4,k=>dot(x-8-13*k,y-4-(1-a)*k*4,4,j<3?forest:leaf))});
    if(!q)art+=drag(0,pin(X(n),y),3);
    return [art+slider(0,n,0,100),q?'整地 '+n+'%。上侧削低，土移向下侧填高，田面趋平。'+(k?'未设田埂。':'外缘加埂可帮助滞水。')+'示意图无法给出实际减蚀量。':
      '沿坡 '+n+'%，'+(k?'阶梯状坡面':'原坡面')+'。'+(j===4?'水向低处汇集。':j===0?'上部林地覆盖。':j===3?'较低处农田。':'坡面茶园。')];
  }];
  const lakeStorage=()=>['湖泊初存 50 份水。逐期收支，改变出湖量，比较入湖高峰和库存高峰出现的时段。',[
    P('经过时段',0,8,5,'期',1,8500),R('每期出湖',3,9,6,'份')
  ],([n,k])=>{
    const data=[4,6,15,19,13,7,4,3],F=i=>50+sum(data.slice(0,i))-i*k,t=F(n),x=27+n*24;
    return [paperChart('第 '+n+' 期','存水 '+t+' 份')+
      frame(27,48,192,103,8,4)+repeat(8,j=>rect(42+j*24,151-3*data[j],15,3*data[j],water,2))+
      curve(series(9,j=>[27+j*24,151-F(j)]),deep,3)+drag(0,pin(x,151-t),24)+
      vessel(259,49,70,103,t/103)+slider(0,n,0,8),
      '第 '+n+' 期末，累计入湖 '+sum(data.slice(0,n))+'，出湖 '+n*k+'（每期 '+k+'），库存 '+t+' 份。'+(n?'本期变化 '+(data[n-1]-k)+' 份。':'尚未收支。')+'浅柱为当期入湖，曲线为库存，两图纵尺度不同，忽略其他收支。'];
  }];
  const meltFlow=()=>['把积雪融水和本地降水两层分开。暖季增水能否只靠盆地里的降水来解释？',[
    P('月份',1,12,7,'月',1,9100),C('补给情形',['计入高山融水','不计高山融水'])
  ],([n,b])=>{
    const snow=[0,0,1,2,5,8,12,10,6,2,1,0],rain=[1,1,1,1,1,1,2,1,1,1,1,1],f=j=>rain[j]+(b?0:snow[j]);
    return [paperChart('第 '+n+' 月','共 '+f(n-1)+' 份')+
      repeat(12,j=>tap(0,j+1,rect(14+17*j,151-f(j)*7,13,7*f(j),j+1===n?teal:water,2)+rect(14+17*j,151-rain[j]*7,13,rain[j]*7,clay,1)))+
      peak(285,126,1.08)+line(236,138,335,138,deep,f(n-1))+slider(0,n,1,12),
      '第 '+n+' 月，橙色本地补给 '+rain[n-1]+' 份，蓝绿色融水补给 '+(b?0:snow[n-1])+' 份。只比较两项的相对贡献，不表示实测径流。'];
  }];
  const areaRunoff=()=>['保持全国总量为 100 份。划出甲区的面积和径流份额，对照甲乙两地的单位面积值。',[
    P('甲区径流份额',0,100,55,'%',1,5700),R('甲区面积份额',10,90,35,'%',5)
  ],([n,b])=>{
    const a=n/b,c=(100-n)/(100-b);
    return [paperChart('甲 '+fmt(a)+' 倍','乙 '+fmt(c)+' 倍')+
      repeat(2,j=>{const y=75+j*63,t=j?n:b;return words(180,y-14,(j?'径流':'面积')+' · 甲 '+t+'% / 乙 '+(100-t)+'%',315)+
        drag(j?0:1,bar(28,y,304,t,100,teal,sand,15)+pin(28+3.04*t,y+7),3.04)})+slider(0,n,0,100),
      '甲区 '+n+'% ÷ '+b+'% ≈ '+fmt(a)+' 倍，乙区 '+(100-n)+'% ÷ '+(100-b)+'% ≈ '+fmt(c)+' 倍。分母是面积份额，两边共同以全国单位面积径流量为 1。'];
  }];
  register([
    ["geography.forest-and-river","从坡面植被与河道治理材料分辨作用地点","流域中的植树造林和河道整治作用于不同位置。读材料时先找措施所在的坡面或河道，再看所述变化。","鲁教版（五四学制·2022年课标修订） · 七年级下册 · 印刷第36页",'slopeTests',0],
    ["geography.gded7-upper-slope","从坡面记录中选出公平的对照","模拟水土流失的活动说明了坡度和降雨等条件。","粤教粤人版（2022年课标修订） · 七年级上册 · 印刷第 24 页",'slopeTests',1],
    ["geography.northeast-black-soil-cover-erosion-and-yield-evidence","用对照田块检验东北黑土地保护措施","黑土地是东北部分粮食产区的重要资源。风雨侵蚀和不当耕作会影响表层土壤。秸秆覆盖、少耕等措施可用于保护部分地块。比较治理要控制坡度、土壤、作物与观测期，并分别报告侵蚀、产量和成本。","人教版（2022年课标修订） · 八年级下册 · 印刷第 24 页",'slopeTests',2],
    ["geography.gded8-upper-slopes","读坡地利用示意区分坡面和低地","坡地示意图展示林木、茶园、鱼塘和农田所在的不同部位。","粤教粤人版（2022年课标修订） · 八年级上册 · 印刷第 22 页",'steppedFarm',0],
    ["geography.read-terrace-bench-and-riser-against-the-original-slope","从梯田剖面对照原坡面、田面与田埂","图3.3以原始坡面、运土方向、填土、耕作层和人工田埂表现坡地变梯田；正文说明保水保土。图上没有坡地实测流失量。","人教版（2022年课标修订） · 八年级上册 · 印刷第 60 页",'steppedFarm',1],
    ["geography.xiang8-upper-lake-function","从洞庭湖位置图认识湖泊调蓄","探究起页用洞庭湖位置图引出水系联系和湖泊功能。","湘教版（2022年课标修订） · 八年级上册 · 印刷第 68 页",'lakeStorage'],
    ["geography.xiang8-upper-tarim-water-source","把塔里木河的水源和季节变化联系起来","塔里木河的图文材料把干旱区河道、沿河植被和补给条件放在一起。","湘教版（2022年课标修订） · 八年级上册 · 教材第 53 页",'meltFlow'],
    ["geography.xiang8-upper-runoff-regions","用径流份额和面积份额判断水量分布","我国径流带与主要河流径流资料用于说明南北水资源差异。","湘教版（2022年课标修订） · 八年级上册 · 印刷第 88 页",'areaRunoff']
  ],{slopeTests,steppedFarm,lakeStorage,meltFlow,areaRunoff});

  const climateMarker=()=>['沿东部平原从北向南移动。把一月 0℃ 和年降水 800 mm 两处标线叠上去，看它们会不会重合。',[
    P('南行距离',0,800,490,'km',10),R('降水分界位置',320,500,460,'km',10)
  ],([n,k])=>{
    const t=(n-400)/50,r=800+(n-k)*.6,x=28+n*.38;
    return [paperChart('一月 '+fmt(t)+'℃','全年 '+r+' mm')+
      words(180,56,'北 ← 气温参照 → 南',291)+bar(28,65,304,400,800,water,sand,25)+
      words(180,114,'北 ← 降水参照 → 南',291)+bar(28,123,304,k,800,tea,teal,25)+
      drag(0,line(x,65,x,147,rose,2)+pin(x,78)+pin(x,136),.38)+slider(0,n,0,800,28,180,304),
      '南行 '+n+' km，距 800 mm 参照线 '+abs(n-k)+' km。'+(t===0||r===800?'在某一分界上。':t<0&&r<800?'较冷较干，接近北侧特征。':t>0&&r>800?'较暖较湿，接近南侧特征。':'两项指示不同，一条线不能代替另一条。')+'线性过渡为示例。'];
  }];
  const airCalendar=()=>['一周教学日历只含前三档。选一天，改写指数，观察色格与累计天数。按例表 0–50、51–100、101–150 分档。',[
    P('当日指数',0,150,95,'',1,7500),R('改动第几天',1,7,5,'天')
  ],([n,k])=>{
    const data=[44,51,143,47,56,120,49];data[k-1]=n;
    const stage=x=>x<=50?0:x<=100?1:2,col=[leaf,gold,orange],total=data.filter(j=>j<=100).length;
    return [paperChart('优良 '+total+' 天',['优','良','轻度污染'][stage(n)])+
      repeat(7,j=>tap(1,j+1,rect(10+49*j,45,45,58,col[stage(data[j])],6,k===j+1?ink:paper,2)+
        words(32+49*j,67,'一二三四五六日'[j],35)+words(32+49*j,91,data[j],39)))+
      repeat(3,j=>rect(30+100*j,127,100,15,col[j],0))+drag(0,pin(30+n*2,135),2)+slider(0,n,0,150,30,180,300),
      '第 '+k+' 天，指数 '+n+'，当前周有 '+total+' 天不超过 100。跨过 50 只改变优和良的分档，跨过 100 影响优良天数。'];
  }];
  const cloudEvidence=()=>['同一张云图可否读出高度？滑动观测窗，再打开测高记录，区分照片可见的信息和仪器读数。',[
    P('观测方位',0,100,24,'%',1,7200),C('资料',['仅照片','附测高数据'])
  ],([n,b])=>{
    const j=Math.min(2,Math.floor(n*3/100)),s=['顶部隆起，底部较平','成层铺展','细丝状'][j],h=[1400,800,8000][j];
    return [paperChart('方位 '+n+'%',b?'云底 '+h+' m':'高度未知')+
      rect(12,43,336,81,'#76b2d2')+cloud(70,90,1.2)+repeat(3,k=>oval(180,71+11*k,47,9,k===0?paper:ice))+
      repeat(6,k=>path('M246 '+(88+k*4)+'q26 -23 78 -26','none',paper,2))+
      rect(13+111*j,44,111,78,'none',0,ink,2)+drag(0,pin(13+n*3.33,120),3.33)+words(180,152,s,310)+slider(0,n,0,100),
      '扫过 '+n+'%，形态线索为'+s+'。'+(b?'配套测高示例给出云底距地 '+h+' m。':'画面没有标尺或测高数据，不能据此填写精确高度。')];
  }];
  const bulletin=()=>['播报发生在周三。向后推进时间，比较当初的预报、随后实况与回顾，不要把“明天”随阅读日期平移。',[
    P('当前星期',3,6,4,'',1,6500),C('原始用语',['昨天','今天','明天'],2),C('周四实况',['有雨','无雨'])
  ],([n,k,b])=>{
    const dst=k+2,days=['日','一','二','三','四','五','六'],rain=t=>t===2||t===4&&!b;
    return [paperChart('播报 · 周三','阅读 · 周'+days[n])+
      repeat(5,j=>{const d=j+2,x=45+68*j;
        return rect(x-31,44,62,109,d===dst?mint:paper,5,d===n?deep:sea,d===n?3:1)+words(x,67,'周'+days[d],56)+
          (d>n?words(x,104,'？',40):rain(d)?cloud(x,96,.62,sea)+repeat(3,r=>line(x-10+8*r,106,x-13+8*r,114,deep,2)):sun(x,99,.87))+
          words(x,141,d===dst?'指向':'',49,forest);
      })+slider(0,n,3,6),
      '周三说“'+['昨天','今天','明天'][k]+'”，指周'+days[dst]+'，属于'+['回顾','实况','预报'][k]+'。现在是周'+days[n]+'，'+(n===3?'周四实况尚未公布。':b?'周四实况无雨。':'周四实况有雨。')+'假设周四原预报有雨，改周四记录只影响事后核对。'];
  }];
  const carbonStore=()=>['同一林地内合计树木与土壤碳。逐年记入和移出，只统计穿过系统边界的碳，内部转移不再加一次。',[
    P('年末',0,8,4,'年',1,7000),R('每年吸收',2,10,7,'吨碳'),R('每年流出',2,10,4,'吨碳')
  ],([n,a,b])=>{
    const d=a-b,t=90+n*d;
    return [paperChart('林地碳库 '+t+' t',d===0?'收支平衡':d>0?'净吸收':'净释放')+
      rect(94,49,170,106,grass,6,forest)+repeat(4,j=>tree(121+38*j,111,.8+.1*j))+
      rect(98,117,161,32,tea)+bar(104,125,149,t,160,forest)+
      arrow(21,94,86,94,teal,1+a/2)+arrow(269,94,332,94,clay,1+b/2)+
      words(50,73,'入 '+a,64)+words(307,73,'出 '+b,64)+slider(0,n,0,8),
      '初始 90 吨碳。每年流入 '+a+'、流出 '+b+'，净变化 '+d+' 吨碳。经过 '+n+' 年库存为 '+t+' 吨碳。存量和时间段内的净变化是不同读数。'];
  }];
  register([
    ["geography.qinling-two-indicators","结合温度与降水判断南北差异","秦岭—淮河一线附近，1月平均气温0℃和年降水量800毫米是常用参照。实际界线并不处处重合。","中图版（主编：钟作慈）地理（平台教材） · 八年级下册 · 印刷第 6 页",'climateMarker'],
    ["geography.gded7-upper-air","依分级区间判读空气质量日报","日报表把空气质量指数划分到不同的数值区间。","中华中图版（五四学制·2022年课标修订） · 七年级下册 · 印刷第41页",'airCalendar'],
    ["geography.keep-cloud-shape-and-cloud-level-in-separate-columns-in-a-photo-description","分别记录云的外形和图中是否有可核高度","第113页分别介绍积云、层云、卷云的外形分类与高云、中云、低云的高度分类，图片练习要求按外形填写。","湘教版（2022年课标修订） · 七年级上册 · 印刷第 113 页",'cloudEvidence'],
    ["geography.pep-seven-upper-weather-tense","从话语中的时间分清实况、回顾与预报","图4.1中三段对话分别提到今天、昨天和明天。先看发言时间，再分清观察和预测。","人教版（2022年课标修订） · 七年级上册 · 教材第 66 页",'bulletin'],
    ["geography.rainforest-carbon-stock-versus-net-uptake","用存量与净变化解释热带雨林固碳","植物通过光合作用从大气吸收二氧化碳，把其中的碳转入有机物。林地碳库可包括树木及土壤中的碳。呼吸、分解、砍伐和火灾等会影响净变化。判断碳汇需说明计量边界、时段及流入与流出的差。","人教版（2022年课标修订） · 七年级下册 · 印刷第 108 页",'carbonStore']
  ],{climateMarker,airCalendar,cloudEvidence,bulletin,carbonStore});

  // Reference rows are fictitious training cells. They are not a map
  // of any country's boundaries, territorial claims or administrative names.
  const thematicGrid=q=>{
    const layers={
      rain:['年雨量','mm',[920,770,320,190,1160,580,410,110],[tea,sand,water,cobalt]],
      relief:['海拔','m',[280,640,3450,1900,70,1780,4600,2400],[leaf,sand,amber,rock]],
      people:['人口密度','人/km²',[95,110,420,330,45,260,550,570],[sky,water,teal,deep]],
      extent:['模拟辖区','区',['甲','甲','乙','乙','丙','丙','乙','丁'],[water,tea,leaf,wash]],
      group:['文化调查点','处',[1,3,0,2,3,1,2,1],[sky,lime,leaf,forest]],
      tourism:['景点数量','处',[1,2,6,3,5,2,3,3],[tea,sand,amber,clay]],
      output:['工业产值','万元',[104,73,210,96,330,187,325,175],[sky,water,teal,blue]]
    },keys=[['rain','relief'],['extent','people','group'],['extent','people'],['rain','tourism','output'],['people','extent']][q];
    const indexCode=(u,j)=>u==='extent'?'甲乙丙丁'.indexOf(j):Math.min(3,Math.floor(j/({people:150,rain:300,relief:1000,output:100,group:1,tourism:2})[u]));
    return [[
      '按问题切换降水与地形，两图范围相同。找出雨量最多和海拔最高的格子，比较它们是否重合。',
      '按模拟辖区、人口、文化调查点切换图层。只记录每格调查点数，不能由点数直接推出民族人口。',
      '切换辖区和人口图，找出跨界时辖区改变而密度接近的相邻两格。',
      '同一格在不同专题中颜色会变。找出降雨最多和工业产值最高的格子，再问旅游景点在哪里集中。',
      '按辖区读范围、按人口密度读疏密。在同一区内选另一个点，图例数值是否仍相同？'
    ][q]+' 使用假想样区，不表示真实地理边界。',[
      P('格号',1,8,3,'',1,7200),C('专题',keys.map(u=>layers[u][0]))
    ],([n,k])=>{
      const u=keys[k],[name,unit,v,pal]=layers[u],item=j=>v[j]+unit;
      return [paperChart(name,'格 '+n+' · '+item(n-1))+
        repeat(8,j=>{const x=19+82*(j%4),y=44+58*Math.floor(j/4);
          return tap(0,j+1,rect(x,y,79,55,pal[indexCode(u,v[j])],3,j+1===n?rose:slate,j+1===n?4:1)+
            tag(x+38,y+27,String(v[j]),57,'#ffffffe8'));
        })+slider(0,n,1,8),
        '第 '+n+' 格的'+name+'为 '+item(n-1)+'。'+(u==='extent'?'同类同色，该区共有 '+v.filter(a=>a===v[n-1]).length+' 格。':
        '同层最大值 '+Math.max(...v)+unit+'，最小值 '+Math.min(...v)+unit+'。')+'换专题时位置不变。'];
    }];
  };
  const throughCanal=q=>['先沿水道前进，后横穿两岸。指认当前经过的是陆地还是水域。图只表示连通关系。',[
    P('路线进度',0,100,38,'%',1,7500),C('读取方向',['沿水道','跨两岸']),C('水道',q?['假想水道','苏伊士']:['苏伊士','假想水道'])
  ],([n,k,b])=>{
    const real=q?b:!b,[N,S,W,E]=real?['地中海','红海','非洲','亚洲']:['北湾','南湾','甲洲','乙洲'];
    const t=n/100,x=k?55+250*t:180+9*sin(n*3.6),y=k?100:49+102*t;
    const side=k?(n<42?W:n>58?E:'水道'):(n<15?N:n>85?S:'水道');
    return [paperChart(k?'从西向东':'从北向南',side)+rect(12,40,336,119,water)+
      rect(12,64,168,72,tea)+rect(180,64,168,72,grass)+curve(series(49,j=>[180+9*sin(36+6*j),59.2+102*j/60]),water,38)+
      words(87,91,W,90)+words(266,91,E,90)+words(102,58,N,118)+words(264,153,S,118)+
      (k?arrow(55,100,305,100,earth):curve(series(61,j=>[180+9*sin(6*j),49+102*j/60]),deep,2))+
      drag(0,pin(x,y),k?2.5:1.02,!k)+slider(0,n,0,100),
      '进度 '+n+'%，经过'+side+'。'+(real?'苏伊士运河':'这条假想水道')+(k?'两侧为'+W+'和'+E+'。':'沟通'+N+'和'+S+'。')];
  }];
  const riverMouth=timeline=>[timeline?'逐年推进时间轴，对照回归先后与两岸位置。':'转动地图时，参照指北针判断两岸。选定一地，转动图纸后地理位置不变。',[
    timeline?P('时间',1995,2001,1998,'年',1,8000):P('图纸顺时针旋转',0,360,30,'°',5,8500),C('地点',['香港','澳门'])
  ],([n,k])=>{
    const a=timeline?0:n,y=k?1999:1997,side=k?'西':'东',town=k?'澳门':'香港';
    const x=101+36*(k?-1:1)*cos(a),u=100+36*(k?-1:1)*sin(a);
    return [paperChart(timeline?'时间轴 '+n+' 年':'图纸 '+a+'°','珠江口 · '+town)+
      place(101,100,dot(0,0,56,leaf)+path('M-50 23L-19 13L-8 -45L6 -45L18 13L50 23Q0 78 -50 23Z',water)+
        dot(36,0,6,deep)+dot(-36,0,6,deep)+arrow(0,-9,0,-47,ink,2),1,a)+pin(x,u)+
      tag(257,62,town+' · '+side+'岸',145)+
      (timeline?repeat(2,j=>{const Y=102+j*36,t=j?1999:1997;return tag(257,Y,(j?'澳门':'香港')+' '+t+'年',142,n>=t?mint:paper)}) :
        words(250,105,'箭头指北',175)+compass(101,100,101+51*sin(a),100-51*cos(a),1))+slider(0,n,timeline?1995:0,timeline?2001:360),
      town+'位于珠江口'+side+'岸。'+(timeline?n+' 年末，'+(n>=y?'已回归，年份为 ':'尚未到回归年份 ')+y+' 年。':'地图转过 '+a+'°，以北箭头为准定位。')+'图仅示意两岸方位，不描绘行政界线。'];
  }];
  const campusSurvey=q=>[q?'从俯视模型抽取平面符号。逐步省掉装饰，转头检查花圃、水池和球场相对位置有无改变。':'沿调查路线逐格清点。区分树木株数和草坪面积，回到现场标记逐项核对。',[
    P('到达站点',1,4,2,'站',1,7000),q?C('视图',['实景示意','概括符号']):C('记录',['树木','草坪'])
  ],([n,b])=>{
    const T=[3,5,1,4],G=[44,12,23,15],names=['花圃','水池','球场','阅览室'];
    return [paperChart('第 '+n+' 站',q?names[n-1]:b?'单位 m²':'单位 株')+
      repeat(4,j=>{const x=50+86*j;
        return tap(0,j+1,rect(x-39,42,78,116,j+1===n?peach:grass,5,j+1===n?earth:sea)+
        (q?b?tag(x,98,['花','水','球','阅'][j],45):[repeat(8,k=>dot(x-21+k%4*14,87+15*Math.floor(k/4),5,k%2?clay:teal)),oval(x,99,32,20,water,deep),rect(x-28,65,56,62,leaf,2,paper,2)+line(x-28,96,x+28,96,paper,2),house(x,114,1.28)][j]:
          rect(x-25,120-G[j],50,G[j],leaf,1)+repeat(T[j],k=>tree(x-19+k%3*18,78+20*Math.floor(k/3),.57))+
          words(x,144,(b?G:T)[j],54)));
      })+slider(0,n,1,4),
      '第 '+n+' 站，'+(q?names[n-1]+'，'+(b?'已抽取符号。':'上北下南。')+'水池在球场西边；删去细节不改变方位。':
       (b?'草坪累计 '+sum(G.slice(0,n))+' m²。':'树木累计 '+sum(T.slice(0,n))+' 株。')+'不同单位不能相加。')];
  }];
  register([
    ["geography.asia-question-map-match","按亚洲章首问题选取能检验的地图","章首从帕米尔高原景观引出位置、地势与气候问题。","人教版（2022年课标修订） · 七年级下册 · 章首页序1",'thematicGrid',0],
    ["geography.chapter-map-match","按疆域人口和民族三类问题挑选地图","认识一个国家可从疆域、人口、民族等角度入手。先圈出想知道什么，再核对地图标题与图例能提供哪种信息。","人教版（2022年课标修订） · 八年级上册 · 目录所列第1页",'thematicGrid',1],
    ["geography.gded8-upper-maps","为疆域与人口问题选取对应地图","单元首页并列疆域、行政区和人口等不同观察角度。","粤教粤人版（2022年课标修订） · 八年级上册 · 教材第 1 页",'thematicGrid',2],
    ["geography.regionalization-purpose","从分区任务反查地图主题","同一地点在气候、经济和旅游分区中可能有不同的区域名称。比较区界时先说明采用什么指标、要解决什么问题。","配套粤教粤人版地理图册（平台教材） · 八年级下册 · 印刷第 6 页",'thematicGrid',3],
    ["geography.xiang8-upper-land-and-people","从章首图文区分疆域范围与人口问题","章首页把广阔疆域与众多人口并列介绍，配图展示城市中的大型体育场馆。","湘教版（2022年课标修订） · 八年级上册 · 教材第 1 页",'thematicGrid',4],
    ["geography.gded7-upper-canal","辨认运河分开的大陆与沟通的海域","课文按山脉、河流、运河等线索介绍大洲分界。","粤教粤人版（2022年课标修订） · 七年级上册 · 印刷第 64 页",'throughCanal',0],
    ["geography.separate-the-land-groups-beside-a-channel-from-the-waters-it-joins","用两组空间关系分别填写水道两侧与连通水域","同一张表分别询问运河或海峡的两侧大洲和所连通海洋，正文以四大洋介绍。","湘教版（2022年课标修订） · 七年级上册 · 印刷第 43 页",'throughCanal',1],
    ["geography.estuary-side-chronology","把珠江口东西岸位置与港澳回归年份分别核对","本页位置图和正文分别给出香港、澳门的位置与回归日期。","人教版（2022年课标修订） · 八年级下册 · 印刷第62页",'riverMouth',1],
    ["geography.hong-kong-macao","用珠江口两侧的位置关系辨认香港和澳门","将香港和澳门放在珠江口附近的地图中，固定地图的方向和参照物，便能辨认两地的相对位置。","中图版（王民主编，2022年课标修订） · 七年级下册 · 印刷第 99 页",'riverMouth',0],
    ["geography.record-plant-count-and-patch-area-as-different-survey-measures","用适合的单位记录校园植物数量和分布","乔木可逐株计数，连片草坪可按面积记录。数值需要保留单位及分布地点，不能直接把株数与平方米相加。","人教版（2022年课标修订） · 七年级上册 · 学生书印刷第42页",'campusSurvey',0],
    ["geography.replace-photo-detail-with-map-symbols-without-changing-relative-position","把校园照片化成平面符号时保持相对位置和必要提示","本页对照校园模型和平面图，讨论如何在地图上概括景物和标注必要信息。","湘教版（2022年课标修订） · 七年级上册 · 印刷第 8 页",'campusSurvey',1]
  ],{thematicGrid,throughCanal,riverMouth,campusSurvey});

  const layeredRoute=historical=>[historical?'沿山川路线复盘。打开地形与河道图层，检查路线经过的地点。借抽象线段练读图，不表示具体历史走向。':'叠读一条山路与标记的坡面滑动范围。图层对齐后，找可能相交区段。',[
    P('沿线进度',0,100,55,'%',1,7200),C('底图',historical?['地形','河道','叠读']:['只看公路','叠加范围'],historical?2:1),C('路线',['上行线','下行线'])
  ],([n,k,b])=>{
    const y=t=>80+40*b+18*sin(9*t),x=t=>28+t*3,u=x(n),v=y(n);
    const ridge=t=>abs(t-20)<=8||abs(t-76)<=8,river=t=>abs(t-44)<=1.5||abs(t-91)<=1.5,slide=t=>Math.hypot(x(t)-190,y(t)-74)<29;
    const evidence=historical?(ridge(n)?'穿过山带':river(n)?'跨河':'图示平地'):slide(n)?'重叠范围':'未重叠';
    const show=historical?(k===2||k===0&&ridge(n)||k===1&&river(n)):k;
    return [paperChart('路段 '+n+'%',show?evidence:'图层不全')+rect(10,42,340,114,grass)+
      (historical?(k===1?'':[20,76].map(t=>rect(x(t)-24,43,48,112,tea)+repeat(3,j=>peak(x(t),76+37*j,.41,rock))).join(''))+
        (k===0?'':[44,91].map(t=>line(x(t),44,x(t),154,deep,9)).join('')):k?dot(190,74,29,'#ca632699',earth,2):'')+
      curve(series(201,i=>[x(i/2),y(i/2)]),paper,9)+curve(series(201,i=>[x(i/2),y(i/2)]),slate,3)+drag(0,pin(u,v),3)+slider(0,n,0,100,28,181,300),
      (b?'下':'上')+'方路线 '+n+'%，'+(show?evidence:'需再核对另一图层')+'。'+(historical?'山地与河流标明了可能的通行障碍，不能仅据地图推出实际耗时。':'重叠表示需要复核，不能凭图面直接断定中断时长。')];
  }];
  const reliefBridge=q=>[q?'在峡谷剖面试走，比较沿谷坡上下与桥上通行的距离和累计爬升。':'俯视两岸，调整旧渡口距直达路线的距离。比较先绕到渡口与新建桥梁后的里程。',[
    P('走完比例',0,100,45,'%',1,6400),C('路线',['原路线','直达桥']),R(q?'谷深':'渡口偏离',50,200,140,'m',10)
  ],([n,k,d])=>{
    const u=n/100,X=30+n*3,Y=q?58+(!k?Math.min(u,1-u)*.85*d:0):0,h=145-d*.48;
    const dist=q?2*Math.hypot(200,d):400+2*d,points=k?[[30,q?58:145],[330,q?58:145]]:q?[[30,58],[180,58+d*.425],[330,58]]:[[30,145],[30,h],[330,h],[330,145]];
    let p;
    if(q)p=[X,Y];else if(k)p=[X,145];else{const r=u*dist;p=r<d?[30,145-r*.48]:r<d+400?[30+.75*(r-d),h]:[330,h+(r-d-400)*.48]}
    const base=q?shape([[9,156],[9,58],[30,58],[180,58+d*.425],[330,58],[350,58],[350,156]],tea,rock,2)+
      oval(180,58+d*.425,13,6,water,deep)+line(30,58,330,58,slate,5):
      rect(9,42,342,114,grass)+rect(138,42,84,114,water)+line(30,145,330,145,slate,4)+
      curve([[30,145],[30,h],[330,h],[330,145]],sea,4);
    return [paperChart('进度 '+n+'%','全长 '+fmt(k?400:dist,1)+' m')+base+curve(points,clay,4)+pin(...p)+slider(0,n,0,100),
      (k?'直达桥':'原线')+'走完 '+n+'%，已走 '+fmt((k?400:dist)*u,1)+' m。'+(q?'谷深 '+d+' m，原线累计上坡高差 '+d+' m。':'旧渡口偏离 '+d+' m，两岸都要绕行。')+'两端相距 400 m，桥线少走 '+fmt(dist-400,1)+' m。'];
  }];
  const roadSquares=()=>['同样面积的两格，先数经过的道路，再加入交通流量记录。逐条量线段，避免把线密度当作车流。',[
    P('查看前几条线',1,6,4,'条',1,7000),R('右格线路数',1,6,2,'条'),C('时段数据',['未附','附同小时记录'])
  ],([n,m,k])=>{
    const art=paperChart('甲格 '+Math.min(5,n)+' 条','乙格 '+Math.min(m,n)+' 条')+repeat(2,j=>{
      const x=37+j*171,t=Math.min(n,j?m:5);
      return rect(x,43,114,114,grass,1,slate)+repeat(t,i=>line(x+3,54+i*16,x+111,54+i*16,deep,3))+
        (k?tag(x+57,99,t*(j?380:120)+' 辆',95):'');
    });
    return [art+slider(0,n,1,6),'查看前 '+n+' 条。甲共 5 条，乙共 '+m+' 条。'+(k?'完整一小时记录，甲共 600 辆，乙共 '+380*m+' 辆。图中显示已点亮线路的小计。':'没有时段记录，只能比较道路分布。')];
  }];
  const oasisTrace=()=>['读绿洲和聚落两个图层。沿盆地边缘逐个检查，记录样点是否落入绿洲，最后核对盆地中心。',[
    P('样点序号',1,8,3,'',1,7600),C('图层',['城镇','绿洲','叠合'],2)
  ],([n,k])=>{
    const sites=series(8,j=>j===7?[181,99]:[180+112*cos(j*360/7),100+44*sin(j*360/7)]);
    return [paperChart('第 '+n+' 镇',k===2?n<7?'坐落绿洲':'绿洲外':'单图')+
      rect(9,42,342,116,tea)+oval(180,100,137,55,sand,rock,3)+
      (k?repeat(6,j=>oval(...sites[j],25,11,leaf,forest,1)+line(sites[j][0],sites[j][1],180+139*cos(j*360/7),100+56*sin(j*360/7),deep,2)):'')+
      repeat(8,j=>tap(0,j+1,(k===1?'':house(sites[j][0],sites[j][1]+4,.43))+dot(...sites[j],11,'none',j+1===n?rose:'transparent',2.7)))+
      slider(0,n,1,8),'样点 '+n+'。'+(k===2?'已查 '+n+' 个点，其中 '+Math.min(6,n)+' 个在示意绿洲上。图示同时出现还不能证明唯一成因。':'当前只显示'+(k?'绿洲':'城镇')+'层，仅凭单层不能判定相邻关系。')];
  }];
  const gridNodes=()=>['用练习网格复核描点顺序，再回教材核对真实轮廓。图中仅有虚构转折点，不绘制国界。',[
    P('连到第',1,5,3,'点',1,6800),R('第三点横坐标',1,11,7,''),R('第三点纵坐标',1,10,9,'')
  ],([n,x,y])=>{
    const nodes=[[1,1],[3,6],[x,y],[9,7],[11,3]],X=t=>50+10*t,Y=t=>155-10*t,p=nodes[n-1];
    return [paperChart('点 '+n,'('+p.join(', ')+')')+
      frame(50,45,120,110,12,11)+arrow(50,155,182,155,deep)+arrow(50,155,50,38,deep)+
      curve(nodes.slice(0,n).map(([u,v])=>[X(u),Y(v)]),clay,3)+repeat(5,j=>tap(0,j+1,dot(X(nodes[j][0]),Y(nodes[j][1]),6,deep)))+
      dash(X(p[0]),155,X(p[0]),Y(p[1]))+dash(50,Y(p[1]),X(p[0]),Y(p[1]))+pin(X(p[0]),Y(p[1]))+
      tag(274,70,'向右 '+p[0]+' 格',126)+tag(274,120,'向上 '+p[1]+' 格',126)+slider(0,n,1,5),
      '第 '+n+' 点，向右 '+p[0]+' 格，向上 '+p[1]+' 格。第三点设为 ('+x+','+y+')，目标 (7,9)，横向偏差 '+(x-7)+'，纵向偏差 '+(y-9)+'。'];
  }];
  register([
    ["geography.xiang8-upper-route-crossing-relief","用路线图、河流和山地位置解释行程难度","教材从长征经过的山川切入，配有路线和主要地理事物的位置示意图。","湘教版（2022年课标修订） · 八年级上册 · 印刷第 26 页",'layeredRoute',1],
    ["geography.gded8-upper-exposure","叠读山地公路与滑坡分布资料","台湾山地公路案例提示要分别观察坡面变化和交通受影响情况。","粤教粤人版（2022年课标修订） · 八年级上册 · 印刷第 47 页",'layeredRoute',0],
    ["geography.transport-terrain-response","结合地形障碍解释交通工程的选址和作用","桥梁、隧道和高原线路面对的自然条件不同。说明一项工程的作用时，先找出线路跨越的障碍，再说明通行条件发生了什么变化。","人教版（2022年课标修订） · 八年级上册 · 印刷第104页",'reliefBridge',0],
    ["geography.xiang8-upper-bridge-over-valley","从山区桥梁照片解释交通建设的地形约束","活动页配有跨越山谷的桥梁照片，可把山谷起伏与交通工程联系起来。","湘教版（2022年课标修订） · 八年级上册 · 教材第 34 页",'reliefBridge',1],
    ["geography.road-pattern","由高速公路图辨认道路疏密及联系范围","公路图上线路密集表示图示范围内道路联系较多。判断车流量大小还需同一时段的交通记录。","中图版（王民主编，2022年课标修订） · 七年级下册 · 印刷第 39 页",'roadSquares'],
    ["geography.test-the-town-belt-with-oasis-water-and-basin-edge-overlays","叠读绿洲和城镇图检验盆地边缘聚落带","图9.14示意塔里木盆地城镇分布。本页正文指出边缘山麓绿洲的主要水源来自山地降水和冰雪融水。","人教版（2022年课标修订） · 八年级下册 · 印刷第 85 页",'oasisTrace'],
    ["geography.xiang8-upper-outline-grid","按方格坐标与关键点次序复核中国轮廓简图","绘图活动给出部分边界转折点的平面坐标，并要求在轮廓中补入重要地理事物。","湘教版（2022年课标修订） · 八年级上册 · 印刷第 7 页",'gridNodes']
  ],{layeredRoute,reliefBridge,roadSquares,oasisTrace,gridNodes});

  const regionalRoute=()=>['在同一格网上切换三条路线。比较哪一条更容易看出所选指标的总体变化。格网按大致方向简化。',[
    P('路线进度',0,100,40,'%',1,6600),C('行进方向',['东南向西北','由南向北','由西向东']),C('地理指标',['年降水','一月气温','地势'])
  ],([n,k,b])=>{
    const ends=[[[8,6],[0,0]],[[5,6],[5,0]],[[0,3],[8,3]]][k],p=i=>lerp(ends[0][i],ends[1][i],n/100);
    const val=(x,y)=>[80+85*x+100*y,-21+5*y,Math.ceil((9-Math.round(x))/3)][b],unit=[' mm','℃','档'][b],X=x=>32+23*x,Y=y=>49+16*y;
    return [paperChart('取样 '+n+'%',fmt(val(p(0),p(1)),1)+unit)+
      repeat(63,j=>{const x=j%9,y=Math.floor(j/9);return rect(X(x)-11,Y(y)-7,22,15,
        b===2?[leaf,sand,rock][val(x,y)-1]:[tea,grass,water,deep][Math.min(3,Math.floor((b?y/7:val(x,y)/1400)*4))],1)})+
      arrow(X(ends[0][0]),Y(ends[0][1]),X(ends[1][0]),Y(ends[1][1]),rose,3)+pin(X(p(0)),Y(p(1)))+
      tag(287,69,'起 '+val(...ends[0])+unit,122)+tag(287,124,'终 '+val(...ends[1])+unit,122)+slider(0,n,0,100),
      ['东南向西北','由南向北','由西向东'][k]+'，走到 '+n+'%，'+['年降水','一月气温','高低示意'][b]+'为 '+fmt(val(p(0),p(1)),1)+unit+'。'+
      (b===2?'此处 3 档最高，1 档最低。':'先比两端，再看途中。')+'单一指标的教学格网不能代替其他专题图。'];
  }];
  const bayFocus=()=>['比较四个假想湾区的总览和局部成员图。选定一处，再从小图到大图检查成员点是否落在范围线内。',[
    P('局部放大',1,4,3,'倍',.25),C('目标湾区',['甲','乙','丙','丁']),C('城市',['港城','郊城'])
  ],([n,k,b])=>{
    const x=54+(k%2)*65,y=74+Math.floor(k/2)*52,d=b?12:5;
    return [paperChart('查找 '+label(k)+' 湾','局部 × '+n)+rect(16,42,139,115,water)+
      repeat(4,j=>tap(1,j,dot(54+(j%2)*65,74+Math.floor(j/2)*52,9,j===k?sand:leaf,forest,2)))+
      rect(x-18,y-18,36,36,'none',1,earth,2)+arrow(156,100,188,100,clay)+rect(192,43,151,114,water)+
      dot(264,100,10*n,grass,forest,2)+pin(264+n*d,100)+slider(0,n,1,4),
      '总览定位'+label(k)+'湾。局部图放大 '+n+' 倍，'+(b?'郊城':'港城')+'距圆心 '+d+' 个地图单位，示意边界半径 10，点在范围'+(b?'外。':'内。')+'同一份资料的缩放不会增加原本不存在的边界信息。'];
  }];
  register([
    ["geography.relief-rain-transects","选取不同方向的路线观察全国自然差异","图6.1叠示地势阶梯、年降水量和一月平均气温。","人教版（2022年课标修订） · 八年级下册 · 印刷第2页",'regionalRoute'],
    ["geography.switch-world-bay-location-and-local-membership-maps-with-the-question","按问题切换世界湾区区位图和湾区成员详图","图10.20在世界范围标出四个湾区，图10.21在更小范围内标示湾区和周边成员位置。","商务星球版（2022年课标修订） · 八年级下册 · 印刷第123页",'bayFocus']
  ],{regionalRoute,bayFocus});

  const timedLink=q=>[q?'复盘学校给出的两段记录。红线指向当前回放时刻，比较首人到达和全班到齐两个终点。':'沿模拟通行时间轴逐段回放。把口岸等待时间和跨海路段车程分别改动，核对两段如何计入全程。',[
    P('回放进度',0,100,70,'%',1,6800),q?R('全班到齐用时',3,9,6,'分'):R('跨海车程',25,55,40,'分',5),q?C('计时终点',['首人到达','全班到齐'],1):R('等候',0,30,15,'分',5)
  ],([n,k,b])=>{
    const split=q?2:k,all=q?k:k+b,t=n*all/100,xx=31+298*split/all,X=31+298*n/100;
    return [paperChart('回放到 '+fmt(t)+' 分','记录 '+(q&&!b?2:all)+' 分')+
      line(31,94,329,94,amber,15)+line(31,94,xx,94,teal,15)+line(xx,80,xx,112,earth,2)+
      repeat(2,j=>tag(95+j*164,58,[(q?'首人 ':'车程 ')+split+' 分',(q?'再等 ':'口岸 ')+(all-split)+' 分'][j],145))+
      drag(0,pin(X,94),2.98)+words(180,141,t>=all?'全部结束':q?t<2?'尚未到达':'等待其余同学':t<k?'跨海行驶':'口岸等待')+slider(0,n,0,100),
      '回放至 '+fmt(t)+' 分。'+(q?'接令为零点，首人用时 2 分，全班用时 '+k+' 分，选定终点得到 '+(b?k:2)+' 分。':'行车 '+k+' 分加等待 '+b+' 分，共 '+all+' 分。仅计这两段。')];
  }];
  const ratioLab=q=>{
    const cfg=[
      ['粮食流向','地区产量',20,80,40,'吨','地区外售',0,20,16,'吨'],
      ['加工用水','用水量',20,180,90,'吨','生产批次',10,60,30,'批'],
      ['产品出口','出口总额',40,160,120,'万','产品占比',10,90,30,'%'],
      ['产业转型','新产业产值',0,150,50,'万','旧产业产值',20,150,80,'万']
    ][q],[title,lab1,lo,hi,a,u,lab2,m,M,b,v]=cfg;
    const tasks=['全国总产按 100 吨。先改本地产量，再改外销量，比较两个比率的分母。','记录前期用水 100 吨、生产 25 批。与现在比较总量和每批用水量。','前期出口总额 80 万元，其中产品占 40%。改变本期两项，看份额和金额会不会反向变化。','前期两类产业产值分别为 30 万和 90 万元。看新产业占比是否提高，再核查旧产业绝对量。'];
    return [tasks[q],[P(lab1,lo,hi,a,u,2),R(lab2,m,M,b,v,2)],([x,y])=>{
      const pct=q===0?100*y/x:q===1?x/y:q===2?y:100*x/(x+y),money=x*y/100;
      const rows=[
        [['全国',100,100],['地区',x,100],['外售',y,100]],
        [['上期每批',4,18],['本期每批',pct,18],['本期总量',x,180]],
        [['上期产品',32,160],['本期产品',money,160],['本期总额',x,160]],
        [['新产业',x,150],['旧产业',y,150],['新产业占比',pct,100]]
      ][q];
      const summary=[
        '地区占全国 '+x+'%，商品化率用 '+y+' 除 '+x+'，约 '+fmt(pct)+'%。',
        '本期 '+x+' 吨 ÷ '+y+' 批 = 每批约 '+fmt(pct)+' 吨，上期每批 4 吨。',
        '本期总额 '+x+' 万元 × '+y+'% = '+fmt(money)+' 万元。上期这一产品 32 万元。',
        '新 '+x+' 万、旧 '+y+' 万。新占 '+fmt(pct)+'%，原占 25%。'+(pct>25?'占比提高。':'占比尚未提高。')
      ][q];
      return [paperChart(title,q===1?fmt(pct)+' 吨/批':fmt(pct)+'%')+
        rows.map(([name,num,cap],j)=>{const yy=50+j*41,t=q===3&&j===2?'%':q>=2?'万':'吨';
          return words(178,yy+4,name+' '+fmt(num)+t,274)+bar(40,yy+11,280,num,cap,[teal,clay,deep][j],fog,11);
        }).join('')+slider(0,x,lo,hi),summary+(q===1||q===3?'各条只和同量纲、同上限的记录比长度。':'')];
    }];
  };
  const shoreline=q=>[q?'对照两处广场的同日测量。先把时刻对齐，核实记录的都是相同范围内的遮阴面积。':'两段海滩的模拟净滩记录，调查宽度相同。先对齐时长，再换成单位长度的读数。',[
    P(q?'甲观测时刻':'甲海滩长度',q?12:1,q?17:6,q?15:3,q?'时':'km'),
    q?R('乙观测时刻',12,17,14,'时'):R('甲收集量',3,36,21,'kg'),
    q?C('乙记录方式',['面积','树木株数']):C('时长',['均为一小时','甲多一小时'])
  ],([n,k,b])=>{
    const a=q?20+3*(n-12):k/n,d=q?b?6:25+4*(k-12):6;
    return [paperChart('甲乙对照',q?b||n!==k?'条件不齐':'可以比较':b?'时长不同':'同一时长')+
      repeat(2,j=>{const x=26+j*171,r=j?d:a;return (q?rect(x,50,130,62,tea)+rect(x,50,r*1.3,62,slate,1)+tree(x+33,106,1.2):
        rect(x,50,130,62,water)+rect(x,73,(j?2:n)*21,39,sand)+repeat(Math.round(j?12:k),z=>dot(x+4+(z*13)%((j?2:n)*21-6),77+z*5%30,2.5,earth)))+
        tag(x+66,140,label(j)+' '+fmt(r)+(q?j&&b?' 株':' m²':' kg/km'),147)})+slider(0,n,q?12:1,q?17:6),
      q?'甲 '+n+' 时 '+a+' m²，乙 '+k+' 时 '+d+(b?' 株，指标不同。':n===k?' m²，同一时刻可比。':' m²，先对齐时刻。'):
      '甲 '+k+' kg ÷ '+n+' km ≈ '+fmt(a)+' kg/km，乙 12 kg ÷ 2 km = 6 kg/km。'+(b?'甲多收集一小时，不能按相同时长解释。':'同一时长下可以比较。')];
  }];
  const constrainedSite=q=>[q?'横轴向右生态指标上升，纵轴向上经济指标上升。拖动方案点，和基准的横纵坐标分别比。':'沿道路给展台选址，左端为材料库，右端为入口。拖动候选点，比较两项距离限制。',[
    P(q?'生态指标':'距材料库',0,q?100:1000,q?35:400,q?'分':'m',q?1:10),R(q?'经济指标':'距离上限',q?0:300,q?100:900,q?65:550,q?'分':'m',q?1:10)
  ],([n,k])=>{
    const x=35+(q?2.9:.29)*n,y=150-k;
    const ok=q?n>=50&&k>=50:n<=k&&1000-n<=k;
    return [paperChart(q?'基准 (50,50)':'上限 '+k+' m',ok?'同时满足':'尚有缺口')+
      (q?frame(35,50,290,100,10,10)+line(35,100,325,100,deep,2)+line(180,50,180,150,deep,2)+
        line(x,y,180,y,teal,2)+line(x,y,x,100,clay,2)+drag(0,pin(x,y),2.9)+drag(1,pin(180,y,teal),-1,true):
        line(35,102,325,102,slate,4)+line(35,79,35+.29*k,79,teal,9)+line(325,125,325-.29*k,125,amber,9)+
        tag(78,54,'材料库',109)+tag(284,54,'入口',98)+drag(0,line(x,77,x,131,rose,2)+pin(x,101),.29))+
      slider(0,n,0,q?100:1000),
      q?'相对基准，生态指标变化 '+(n-50)+'，经济指标变化 '+(k-50)+'。同时不低于基准才达标。':
      '距库房 '+n+' m，距入口 '+(1000-n)+' m。上限 '+k+' m。'+(k<500?'无解，两段上限之和短于全路。':'两段可行区间为 '+(1000-k)+' 至 '+k+' m。')];
  }];
  register([
    ["geography.bridge-crossing-time","从港珠澳大桥材料区分通行时间和口岸等候时间","评价港珠澳大桥带来的便利，可以把跨海路段的行车时间、口岸通关时间和全程时间分开，避免重复计算或遗漏。","粤教粤人版（2022年课标修订） · 八年级下册 · 印刷第 102 页",'timedLink',0],
    ["geography.drill-time-record","按同一条校园演练路线核对起止事件和用时","整理学校演练资料时，以学校给定的演练路线和集合点为准，标明从哪一刻开始、哪一刻结束。比较用时前先检查记录口径是否一致。","人教版（2022年课标修订） · 八年级上册 · 印刷第117页",'timedLink',1],
    ["geography.check-separate-denominators-for-grain-share-and-commercialization","给全国粮食产量份额和地区商品化率各找分母","页首同时给出东北粮食占全国粮食总产量的比重与东北粮食商品化率；图6-35另显示东北主要粮食作物分布。","湘教版（2022年课标修订） · 八年级下册 · 印刷第42页",'ratioLab',0],
    ["geography.resource-intensity","用单位产品资源消耗判断节约成效","评价产业节约资源的情况，可以把资源用量与产量配对，分别考察总消耗和每件产品的消耗。","粤教粤人版（2022年课标修订） · 八年级下册 · 印刷第 119 页",'ratioLab',1],
    ["geography.export-timeline","辨别台湾出口构成变化与出口额变化","外向型经济联系岛内生产与岛外市场，读出口构成图要分清产品所占份额与出口总额。","粤教粤人版（2022年课标修订） · 八年级下册 · 印刷第 44 页",'ratioLab',2],
    ["geography.xiang8-upper-energy-transition","用产业构成检验资源型城市转型","玉门风能、光能利用与城区分工材料用于探讨可持续发展。","湘教版（2022年课标修订） · 八年级上册 · 印刷第 100 页",'ratioLab',3],
    ["geography.frame-a-geography-comparison-with-a-shared-time-place-and-measure","让两地记录共用时段与观察量，再讨论条件和影响","本页要求通过对比、分析与综合探究地理事物的联系，鼓励使用观察证据。","湘教版（2022年课标修订） · 七年级上册 · 印刷第 14 页",'shoreline',1],
    ["geography.coastal-cleanup","按相同范围和时长比较海滩垃圾记录","净滩记录中的收集量会受调查长度和时长影响。比较两处海滩时，先统一计量单位和记录范围。","中图版（王民主编，2022年课标修订） · 七年级下册 · 印刷第 34 页",'shoreline',0],
    ["geography.dual-development-chart","按经济和生态两条坐标轴选择符合当地条件的方案","双指标图需要分别查看横轴和纵轴各表示什么。根据所在区域的优势和短板选择发展办法，再用这两项指标复查成效。","人教版（2022年课标修订） · 八年级上册 · 印刷第123页",'constrainedSite',1],
    ["geography.compare-two-production-sites-under-a-common-map-criterion","按同一约束比较两个地点的原料、市场与通达条件","本页以农业、加工点位和交通说明生产活动既联系环境又受条件限制。","湘教版（2022年课标修订） · 七年级上册 · 印刷第 5 页",'constrainedSite',0]
  ],{timedLink,ratioLab,shoreline,constrainedSite});

  const surveyFlags=q=>{
    const rows=[
      [['求学','就业'],[1,1,2,1,1,2,2,1],[1,0,3,1,0,2,2,1]],
      [['主动关水','发现滴漏'],[1,2,3,0,2,1,1,3]],
      [['了解分类','实际分类'],[1,1,2,3,3,0,1,3]]
    ][q],[names,d,who]=rows;
    return [['累计活动记录，查看重复参与的人。蓝色方块表示活动类型相符，编号重复时辨认同一名参与者。','同一家庭可以对两个方向相反的问题都回答“有”。把关水习惯和发现滴漏分开汇总。','逐户查看两栏记录，蓝色代表该户回答“是”。用实际做法栏核对是否有只知道却没做到的情况。'][q],
      [P(q?'查到第几户':'收到记录',1,8,5,q?'户':'条',1,6500),C('筛选项目',names)],([n,k])=>{
        const yes=(j,t)=>!!(d[j]&(1<<t)),hits=d.slice(0,n).map((v,i)=>yes(i,k)?i:-1).filter(i=>i>=0),count=hits.length;
        const a=paperChart('截至第 '+n+(q?' 户':' 条'),names[k]+' '+count)+repeat(8,i=>{
          const x=18+41*i;return tap(0,i+1,rect(x,41,37,115,i<n?paper:fog,5,i+1===n?rose:sea)+
          words(x+18,66,q?i+1:'学员'+'甲乙丙丁'[who[i]],36)+
          repeat(2,t=>rect(x+4,79+t*37,29,26,i<n&&yes(i,t)?deep:fog,4,t===k?clay:paper,t===k?2:1)));
        })+slider(0,n,1,8);
        return [a,'前 '+n+(q?' 户':' 条')+'，上排'+names[0]+'、下排'+names[1]+'。'+names[k]+'共 '+count+(q===0?' 人次，实际 '+new Set(hits.map(j=>who[j])).size+' 人。':
          q===1?' 户。'+(k?'蓝色对应需要核查的滴漏。':'蓝色为节水习惯。'):' 户。只了解而没有实际分类的有 '+d.slice(0,n).filter(x=>x===1).length+' 户。')];
      }];
  };
  const pieSurvey=()=>['两地回答相同问题，各自占比相同。调节第二地人数，比较相同圆心角对应的实际数量。',[
    P('认同百分比',0,100,40,'%',1),R('乙地受访人数',100,500,300,'人',100)
  ],([n,k])=>{
    const wedge=shape([[0,0],...series(65,j=>[41*sin(n*3.6*j/64),-41*cos(n*3.6*j/64)])],teal);
    return [paperChart('认同 '+n+'%','圆心角 '+fmt(n*3.6)+'°')+
      repeat(2,j=>{const x=90+180*j,total=j?k:100;return place(x,84,dot(0,0,41,sand)+wedge)+words(x,151,label(j)+' '+total*n/100+' / '+total+' 人',150)})+slider(0,n,0,100),
      '甲 '+n+' 人，乙 '+k+' × '+n+'% = '+k*n/100+' 人。扇形的比例相同，人数相差 '+(k-100)*n/100+' 人。'];
  }];
  const unitRead=q=>[q?'按年检索折线和柱高。切换突出对象，比较增长率降低时总量是否还在增长。':'按实际间距定位所列年份。换单位后，同一根柱代表的总量是否变了？中间空白表示没有给数。',[
    P('年份',2015,2023,2020,'年',1,8000),C(q?'突出显示':'纵轴单位',q?['总量柱','增长率']:['亿元','万元'])
  ],([n,k])=>{
    const year=n-2015,x=35+year*36,rates=[1,1.4,1.6,1.3,1.1,.9,.8,.6,.5],nums=[60];
    for(let j=1;j<=8;j++)nums.push(nums[j-1]*(1+rates[j]/100));
    const gdp=[220,null,null,310,null,260,null,null,405],v=gdp[year],factor=k?10000:1;
    const labelQ=q?(k?'增速 '+rates[year]+'%':'总量 '+fmt(nums[year],1)):(v?v*factor+(k?'万元':'亿元'):'未给出');
    return [paperChart(n+' 年',labelQ)+frame(35,49,288,100,8,4)+
      repeat(9,j=>{const h=q?nums[j]*1.25:gdp[j]/4.5;
        return tap(0,2015+j,rect(26+j*36,149-h,18,h,q&&k?water:deep,1)+rect(19+j*36,47,32,108,'transparent',0))})+
      (q?curve(series(9,j=>[35+36*j,149-50*rates[j]]),clay,k?4:2)+
        words(16,61,'80',24)+words(341,61,'2%',28,earth):'')+drag(0,line(x,45,x,151,rose,2,'4 4')+pin(x,149),36)+slider(0,n,2015,2023,35,181,288),
      n+' 年，'+(q?'左轴总量 '+fmt(nums[year],2)+' 万人，右轴当年增长率 '+rates[year]+'%。当前突出'+(k?'增长率。':'总人数。')+'从相邻年份逐年复合，首年增速另给。':
       '单位 '+(k?'万元':'亿元')+'。'+(v?'柱值 '+v*factor+'，合 '+v+' 亿元。':'缺记录，不应读成零。'))];
  }];
  const shipsPort=()=>['按时间回放港口示意图。挑选一艘入队的船，叠加到港与放行记录，算一算等了多久。',[
    P('回放时刻',6,18,11,'时',.25,7500),C('船只',['甲','乙','丙']),C('证据',['单张分布图','加进出记录'])
  ],([n,k,b])=>{
    const enter=[7,9,10],leave=[12,13,16],wait=j=>Math.max(0,Math.min(n,leave[j])-enter[j]);
    return [paperChart(n+' 时 · '+label(k)+'船',b?'等候 '+wait(k)+' h':'位置记录')+rect(15,45,330,110,water)+
      rect(147,45,51,33,tea)+rect(147,124,51,31,tea)+
      repeat(3,j=>{const x=n<enter[j]?33: n<leave[j]?119-26*j:239+35*j,y=75+j*24;
        return tap(1,j,place(x,y,path('M-16 -9H8L18 0L8 9H-16Z',j===k?clay:deep)+words(0,5,label(j),24,paper,13)));
      })+slider(0,n,6,18),
      '当前 '+n+' 时，'+label(k)+'船'+(n<enter[k]?'尚未入队。':n<leave[k]?'等待中。':'已通过。')+
      (b?'入队 '+enter[k]+' 时，放行 '+leave[k]+' 时，截至画面累计等候 '+wait(k)+' 小时。':'仅凭这一帧不能确定完整等待时长。')];
  }];
  const urbanArea=()=>['在同一块 500 m² 开发用地上叠加楼层。比较建筑占地、楼面总面积与地块面积。每层面积相等。',[
    P('层数',1,10,5,'层'),R('占地',50,400,150,'m²',25),C('视图',['侧视','俯视'])
  ],([n,k,b])=>{
    const width=k/500*170;
    return [paperChart('开发用地 500 m²','共 '+n+' 层')+
      (b?rect(21,51,170,96,grass,3,forest)+rect(21,51,width,96,deep,2):
      repeat(n,j=>rect(21,144-j*10,width,9,j%2?water:deep,1))+rect(21,154,170,5,forest))+
      tag(272,69,'占地 '+k+' m²',147)+tag(272,118,'楼面 '+n*k+' m²',147)+slider(0,n,1,10),
      (b?'俯视只能量建筑占地。':'侧视可数层。')+k+' m² × '+n+' 层 = '+n*k+' m²，地面空余 '+(500-k)+' m²。层数变化不扩大原地块。'];
  }];
  register([
    ["geography.exchange-records","分类整理海峡两岸学习与就业交流记录","从求学、就业等材料观察人员往来时，应区分个人经历、活动人次和不重复的人数。","粤教粤人版（2022年课标修订） · 八年级下册 · 印刷第 47 页",'surveyFlags',0],
    ["geography.interpret-opposite-directions-in-a-water-habits-questionnaire","辨认家庭节水调查中含义相反的“有”","表3.1同时问洗漱时是否关水、水龙头是否漏水等，再据实际记录确定改进重点。题内只判断记录含义。","人教版（2022年课标修订） · 八年级上册 · 印刷第 69 页",'surveyFlags',1],
    ["geography.local-waste-survey","区分垃圾分类问卷中的认识和实际做法","乡村垃圾分类调查可以分别询问了解程度、家庭做法和设施条件。统计时要核对每一题实际问的内容。","中图版（王民主编，2022年课标修订） · 七年级下册 · 印刷第 127 页",'surveyFlags',2],
    ["geography.survey-review","借两张调查扇形图评价资料能支持的结论","调查问卷的每道题可以有自己的扇形图。比较两幅图时要核对题意、选项与参与人数，再解释百分比。","中华中图版（五四学制·2022年课标修订） · 七年级上册 · 印刷第26页",'pieSurvey'],
    ["geography.output-bar-axis","定位国内生产总值图的年份和数量单位","读长期经济发展图先看年份间隔和纵轴单位，只列部分年份时，能比较所列时点，难以还原逐年变化。","粤教粤人版（2022年课标修订） · 八年级下册 · 印刷第 118 页",'unitRead',0],
    ["geography.xiang8-upper-population-rates-dual-axes","分开读取人口总量柱高和年均增长率折线","探究页以双轴统计图呈现历次人口普查的总人数和年均增长率。","湘教版（2022年课标修订） · 八年级上册 · 印刷第 23 页",'unitRead',1],
    ["geography.read-a-dated-vessel-map-as-a-snapshot-before-estimating-transport-delays","区分船舶分布的一次图面观察与延误时长","第126页的苏伊士运河示意图按日期报告受阻时船舶分布，事件叙述另列开始及恢复日期，用途各不同。","湘教版（2022年课标修订） · 七年级上册 · 印刷第 126 页",'shipsPort'],
    ["geography.distinguish-built-footprint-and-floor-area-under-one-land-total","区分开发用地、建筑占地与楼面面积","第65页活动对照建设高层建筑与填海得到城市用地的两种地面条件。","人教版（2022年课标修订） · 八年级下册 · 印刷第 65 页",'urbanArea']
  ],{surveyFlags,pieSurvey,unitRead,shipsPort,urbanArea});

  const grainLoads=()=>['将订单依次装车。每格一个车次，最后一批的余量也需要单独安排车次。',[
    P('订单质量',1,36,23,'吨'),R('每车运力',3,9,6,'吨')
  ],([n,k])=>{
    const m=Math.ceil(n/k),rest=n-(m-1)*k;
    return [paperChart('订单 '+n+' 吨','至少 '+m+' 车次')+repeat(m,i=>{
      const x=15+i%6*56,y=83+56*Math.floor(i/6),load=i===m-1?rest:k;
      return rect(x,y-35,38,32,paper,3,slate)+rect(x,y-32*load/k,38,32*load/k,amber,1)+rect(x+38,y-15,11,20,deep)+
        dot(x+7,y+5,5,slate)+dot(x+39,y+5,5,slate)+words(x+19,y-11,load,31);
    })+slider(0,n,1,36),
      n+' 吨按每车 '+k+' 吨装。前 '+(m-1)+' 车次满载，最后一车运 '+rest+' 吨。总运力空余 '+(m*k-n)+' 吨。'];
  }];
  const oceanBars=()=>['读同一幅教学图中的近似面积。选两栏，把比较方法从相差多少切换为相当于几倍。',[
    P('面积甲',1500,18000,9500,'万 km²',100),C('面积乙',['1500 万','7500 万','9300 万'],1),C('比较',['差值','倍数'])
  ],([n,k,b])=>{
    const m=[1500,7500,9300][k],a=300*n/18000,c=300*m/18000;
    return [paperChart('单位 万 km²',b?fmt(n/m)+' 倍':'相差 '+abs(n-m))+
      words(180,56,'甲 '+n,165)+drag(0,rect(30,63,a,19,deep)+pin(30+a,72),1/60)+
      words(180,115,'乙 '+m,165)+rect(30,121,c,19,teal)+
      (b?repeat(Math.floor(n/m),i=>line(30+(i+1)*c,60,30+(i+1)*c,82,paper,2)):
      line(30+a,93,30+c,93,clay,4))+slider(0,n,1500,18000),
      '甲 '+n+'、乙 '+m+' 万平方千米。'+(b?'甲 ÷ 乙 ≈ '+fmt(n/m)+' 倍。':'用大数减小数，差 '+abs(n-m)+' 万平方千米。')+'拖动后的面积为练习数。'];
  }];
  const comparableRegions=()=>['同一统计年，比较两地总产出、人均产出和服务覆盖。改变甲区人口后，哪些指标会改变？',[
    P('甲区人口',5,40,26,'万人'),C('指标',['总产出','人均','服务覆盖'],1)
  ],([n,k])=>{
    const v=[[60,36],[60/n,36/12],[72,85]][k],u=['亿元','万元/人','%'][k];
    return [paperChart('甲区 '+n+' 万人','乙区 12 万人')+
      repeat(2,j=>words(180,58+j*59,label(j)+' '+fmt(v[j])+u,244)+bar(29,69+j*59,302,v[j],[60,12,100][k],j?teal:clay))+
      slider(0,n,5,40),
      '甲 '+n+' 万人、乙 12 万人。'+['总量 60 与 36 亿元，未除以人口。','人均约 '+fmt(60/n)+' 与 3 万元。','覆盖率为另给的 72% 和 85%。'][k]+'不能用其中一项代表全部发展条件。'];
  }];
  const scopeRows=()=>['同年全域含中心区与外围。切换年份时保持统计范围，观察缩小范围可能产生的错觉。',[
    P('假想城市年份',2018,2024,2022,'年'),C('覆盖范围',['全市','中心区','外围'])
  ],([n,k])=>{
    const a=310+(n-2018)*5,b=142+(n-2018)*2,t=[a+b,a,b][k],u=['全市','中心区','外围'][k];
    return [paperChart(n+' 年 · '+u,t+' 万人')+oval(100,101,78,51,k===1?fog:leaf,teal)+
      oval(100,101,43,30,k===2?fog:water,deep)+words(100,106,a,65)+
      tag(266,69,'外围 '+b+' 万',137)+tag(266,118,'全市 '+(a+b)+' 万',137)+slider(0,n,2018,2024),
      n+' 年该市'+u+'有 '+t+' 万人，折合 '+fmt(t/10000,4)+' 亿人。全市合计 '+a+' + '+b+' 万人。人口里程碑必须同时标出时间、单位和范围。'];
  }];
  register([
    ["geography.gded8-upper-orders","依据订单重量和车辆运力核算批次","货物订单表分别记录货物种类、质量和到达地点。","粤教粤人版（2022年课标修订） · 八年级上册 · 印刷第 107 页",'grainLoads'],
    ["geography.gded7-upper-oceans","对照大洋面积图比较相差多少","四大洋示意图标出了各洋形状和面积的近似数。","粤教粤人版（2022年课标修订） · 七年级上册 · 印刷第 65 页",'oceanBars'],
    ["geography.development-cooperation-indicators-total-and-per-person","用多项可比指标说明地区发展差异","地区发展涉及生产、服务与居民生活。经济总量反映整体规模，人均数值按居民数计平均，公共服务可用覆盖或可达情况衡量。比较时需要统一统计年份、单位和人口定义，也应留意同一地区内部的差异。用日本和印度对照时，可以读联合国开发计划署同年份的健康、教育和收入数据，并说明国家综合指标的统计范围。","人教版（2022年课标修订） · 七年级上册 · 印刷第 111 页",'comparableRegions'],
    ["geography.gded7-upper-milestone","为世界人口里程碑标注时间与范围","世界八十亿人口日的引入材料给出年份与全球范围。","中华中图版（五四学制·2022年课标修订） · 七年级上册 · 印刷第19页",'scopeRows']
  ],{grainLoads,oceanBars,comparableRegions,scopeRows});

  const farmCompare=q=>[q?'在同季同面积田块上对照人工和机械收获。回放单位时间内完成的格数，再看是否能推断单产。':'回放温室的传感器记录。比较测温读数与控制器的开窗指令。指令不保证环境立刻改变。',[
    P(q?'工作时长':'采集时刻',0,8,4,'时',.5,6600),q?R('机械每小时',4,10,6,'格'):R('开窗阈值',22,32,26,'℃')
  ],([n,k])=>{
    const t=sample([19,20,24,27,30,29,29,27,26],n/8),open=t>=k;
    const art=q?repeat(2,j=>{
      const m=Math.floor((j?k:2)*n),x=18+173*j;return repeat(80,a=>rect(x+a%10*15,44+Math.floor(a/10)*11,14,10,a<m?tea:forest,1))+
        words(x+74,153,(j?'机械 ':'人工 ')+m+' 格',140);
    }):shape([[19,150],[19,95],[98,47],[184,95],[184,150]],mint,teal,3)+repeat(3,j=>tree(51+51*j,140,.7))+
      line(98,47,152,open?41:80,clay,5)+tag(266,72,'读数 '+t+'℃',140)+tag(266,123,open?'发开窗指令':'不发指令',139);
    return [paperChart('经过 '+n+' 小时',q?k+' 格/时':'阈值 '+k+'℃')+art+slider(0,n,0,8),
      q?'经过 '+n+' 小时，人工每小时 2 格，机械每小时 '+k+' 格。已完成整格相差 '+(Math.floor(n*k)-Math.floor(n*2))+' 格。面积效率不能代替单产记录。':
      '第 '+n+' 小时测到 '+t+'℃。阈值 '+k+'℃，达到时发指令。显示的是已有环境记录；右侧为根据规则模拟的响应。'];
  }];
  const snowWindow=()=>['播放同一冬季两处观光点的积雪和道路记录。蓝色表示达积雪要求，绿线表示可达。两项都有的月份才入选。',[
    P('月份序号',1,6,3,'',1,6500),R('积雪至少',5,40,25,'cm',5),C('记录',['同一冬季','乙为上年'])
  ],([n,k,b])=>{
    const months=[11,12,1,2,3,4],hs=[[8,25,36,41,26,8],b?[22,35,31,27,26,5]:[13,25,46,36,17,5]],roads=[[1,1,0,1,1,1],[1,0,1,1,1,1]];
    const ok=j=>hs[j][n-1]>=k&&roads[j][n-1];
    return [paperChart(months[n-1]+' 月','门槛 '+k+' cm')+repeat(2,j=>words(28,72+58*j,label(j),30)+
      repeat(6,z=>tap(0,z+1,rect(53+49*z,45+58*j,44,41,hs[j][z]>=k?water:fog,3,z===n-1?rose:paper,2)+
      words(75+49*z,70+58*j,hs[j][z],37)+(roads[j][z]?line(58+49*z,90+58*j,92+49*z,90+58*j,forest,4):''))))+slider(0,n,1,6),
      '从 11 月到次年 4 月。'+months[n-1]+' 月，积雪门槛 '+k+' cm，甲'+(ok(0)?'入选':'未入选')+'，乙'+(ok(1)?'入选':'未入选')+'。'+(b?'乙来自上年，不能直接作同季对照。':'同一冬季，仍不能代表常年情况。')];
  }];
  const grazing=()=>['在两个样区取等大的样方，按相同方向推进。绿色格算覆盖，每格面积相同，比较不同取样位置。',[
    P('向东平移',0,6,2,'格'),R('样方边长',2,6,4,'格'),C('调查轮次',['第一轮','第二轮'])
  ],([n,k,b])=>{
    const counts=[];
    const art=repeat(2,j=>{let c=0;const x=12+j*175;
      const cells=repeat(96,h=>{const u=h%12,v=Math.floor(h/12),g=(h*7+u*(j?13:5)+b*17+j*19)%23<11+j*2;
        if(g&&u>=n&&u<n+k&&v>=1&&v<k+1)c++;
        return rect(x+u*13,41+12*v,12,11,g?forest:tea,1);
      });
      counts.push(c);return cells+drag(0,rect(x+13*n,53,13*k,12*k,'#ffffff10',1,clay,3),13)+words(x+78,157,label(j)+' '+fmt(c/(k*k)*100,1)+'%',148);
    });
    return [paperChart('向东 '+n+' 格',k+' × '+k+' 格')+art+slider(0,n,0,6),
      '第 '+(b+1)+' 轮，向东 '+n+' 格。每个样方 '+k*k+' 格，甲盖 '+counts[0]+' 格，乙盖 '+counts[1]+' 格。再换几处位置，检查单次比较是否稳定。'];
  }];
  const serviceReach=()=>['沿路改变居住起点。新增服务点与旧点分设两端。先检查是否承接所办事项，再比较最近距离。',[
    P('居民距旧址',0,30,19,'km',.5),C('服务清单',['旧点独有','两点都有'],1)
  ],([n,k])=>{
    const d=k?Math.min(n,30-n):n,x=30+n*10;
    return [paperChart('原距离 '+n+' km','现距 '+d+' km')+
      rect(25,49,310,81,grass)+house(31,100,.97)+house(329,100,.97,k?clay:sea)+tag(88,65,'旧点',68)+tag(268,65,'新点',68)+
      line(30,118,330,118,slate,5)+line(x,118,k&&n>15?330:30,118,teal,8)+drag(0,pin(x,118),10)+
      words(180,150,'少走 '+fmt(n-d)+' km')+slider(0,n,0,30,30,180,300),
      '居民距旧点 '+n+' km，距新点 '+(30-n)+' km。'+(k?'两点均可办理。':'新点未承接此事项。')+'单程可减少 '+fmt(n-d)+' km。示例按同路可达测算。'];
  }];
  const cityContrast=()=>['以甲地为对照，选择海拔不同的另一地。保持纬度和距海条件相同后再比较假设温度记录。',[
    P('第二地海拔',100,1600,900,'m',50),C('第二地条件',['同纬近海','高纬近海','同纬内陆'])
  ],([n,k])=>{
    const t=27-.005*(n-100)-[0,6,-2][k];
    return [paperChart('甲地 27℃','乙地 '+fmt(t,1)+'℃')+
      repeat(2,j=>{const x=13+176*j,y=151-.044*(j?n:100);return rect(x,48,157,111,sky)+rect(x,145,157,14,j&&k===2?tea:water)+
        shape([[x,155],[x,y],[x+97,y],[x+138,155]],leaf,rock,1)+house(x+54,y,.66)+
        tag(x+79,58,(j&&k===1?'45':'30')+'°N · '+(j?n:100)+' m',151);
      })+slider(0,n,100,1600),
      '海拔差 '+(n-100)+' m，甲减乙的气温差 '+fmt(27-t,2)+'℃。'+(k===0?'记录中纬度和海陆条件一致，仍未控制坡向等因素。':k===1?'纬度也变化。':'海陆位置也变化。')+'按设定的教学数据比较，只表示可能关联。'];
  }];
  register([
    ["geography.gded8-upper-facility","从设施农业图识别信息采集和生产管理","科技兴农资料展示不同技术参与农业生产管理的场景。","粤教粤人版（2022年课标修订） · 八年级上册 · 印刷第 96 页",'farmCompare',0],
    ["geography.technology-farming","通过机械化和设施农业辨认科技的作用","科技对农业的作用可以落在不同环节。机械收获影响作业效率，设施农业可以调节生长环境。","鲁教版（五四学制·2022年课标修订） · 七年级下册 · 印刷第23页",'farmCompare',1],
    ["geography.screen-a-winter-tourism-season-by-observed-snow-days-and-site-access","用同一季节的积雪记录和通达资料筛选冰雪观光点","第62页长白山林海雪原图注给出一处地点的降雪期实例，活动分析冰雪资源及文旅条件。","粤教粤人版（2022年课标修订） · 八年级下册 · 印刷第62页",'snowWindow'],
    ["geography.separate-pasture-scenery-from-comparable-forage-observations","从草场照片提出假设并用统一样方核查","本页并列内蒙古和新疆草场的牧业景观。练习用虚构样方核查“看上去更绿”与可比较的植被盖度。","人教版（2022年课标修订） · 八年级下册 · 印刷第 81 页",'grazing'],
    ["geography.tongzhou-service-shift","从通州承接功能考察居民办事距离","城市副中心承接部分服务后，不同居住地的出行变化可能不同，应按居民起点分别调查。","粤教粤人版（2022年课标修订） · 八年级下册 · 印刷第 35 页",'serviceReach'],
    ["geography.choose-city-pairs-to-assess-one-climate-factor-with-remaining-differences-noted","按比较目标选城市对并注明仍未配齐的条件","明确想考察的因素，再让其它已知条件尽量靠近。找到最合适的一对后，可说明结果与该因素相符，再注明城市观测中仍无法排除的因素。","人教版（2022年课标修订） · 八年级上册 · 印刷第 41 页",'cityContrast']
  ],{farmCompare,snowWindow,grazing,serviceReach,cityContrast});

  const housing=q=>[[
    '拖分隔线对照两期乡村。以道路、河流为参照，检查两期机位。左早右晚。',
    '拖动街景观察点，同步读取上方的俯视图。切换新旧村，比较道路方向和建筑排列。',
    '访谈称东侧分类桶较少。拖动核验线，逐个核对两侧已标注点位，并检查有无漏记信息。'
  ][q],[P(q===0?'对照片宽度':'沿路位置',0,100,47,'%',1,7200),
    C('条件',[['同一机位','后期向右错位'],['老村','新村'],['记录完整','东部漏记']][q])],([n,k])=>{
    const x=24+3.12*n;
    if(q===0){
      const map=(j,o)=>rect(14,43,332,111,grass)+line(20,107,340,107,slate,4)+line(148+o,44,148+o,154,deep,9)+repeat(4,t=>tree(38+73*t+o,74,.57))+
        repeat(j?7:3,t=>house(58+40*t+o,t%2?101:141,.69,j?clay:rock));
      return [paperChart('旧景与新景',k?'河道错位':'位置相合')+map(1,k*24)+
        '<svg x="14" y="43" width="'+(x-14)+'" height="111" style="width:'+(x-14)+'px;height:111px;overflow:hidden;border-radius:0" viewBox="14 43 '+(x-14)+' 111">'+map(0,0)+'</svg>'+
        drag(0,line(x,43,x,155,paper,5)+pin(x,93),3.12)+slider(0,n,0,100),
        '分隔线 '+n+'%，'+(k?'两期河道错开，先对齐参照物再核对房屋位置。':'河道与道路相合，能比较新增的房屋和分布。')+'示例只比较两个时点，不能直接说明变化原因。'];
    }
    if(q===1){
      const p=[40,75,114,156,214,255,304],f=i=>k?57:(i%2?56:69),near=p.reduce((a,v,j)=>abs(v-x)<abs(p[a]-x)?j:a,0);
      return [paperChart(k?'新村示意':'老村示意','最近 '+(near+1)+' 号')+rect(15,41,330,61,grass)+
        curve(p.map((v,j)=>[v,f(j)+19]),slate,4)+repeat(p.length,j=>rect(p[j]-9,f(j)-8,18,13,j===near?rose:rock,2))+
        drag(0,line(x,41,x,103,deep,1)+pin(x,93),3.12)+house(107,155,1.45,k?clay:rock)+
        words(244,139,'街景 '+(near+1)+' 号',154)+slider(0,n,0,100),
        (k?'新村':'老村')+'沿路 '+n+'%，最近为 '+(near+1)+' 号建筑。平面图看到'+(k?'沿直路排列。':'沿弯路分布。')+'单幅街景主要提供局部细节。'];
    }
    const points=[37,65,113,159,204,243,274,302].slice(0,k?6:8);
    return [paperChart('西侧 · 东侧',k?'记录不全':'记录完整')+rect(17,45,326,110,grass)+line(180,45,180,154,water,11)+
      line(20,99,339,99,slate,5)+repeat(points.length,j=>rect(points[j]-6,j%2?116:67,12,17,teal,2))+
      drag(0,line(x,45,x,155,rose,2)+pin(x,99),3.12)+slider(0,n,0,100),
      '核验到 '+n+'%，线左侧已查西部 '+points.filter(p=>p<=x&&p<180).length+'、东部 '+points.filter(p=>p<=x&&p>180).length+' 个。'+
      (k?'东部漏记，应先补查。':n<100?'尚未查完全图。':'两侧各 4 个。可再查距离和使用体验以理解访谈意见。')];
  }];
  const cooperation=()=>['切换两地所在半球与发展类别。观察哪项改变了交流称谓，哪项只改变了图中位置。',[
    P('乙地纬度',-60,60,-25,'°',5),C('甲地',['发展中','发达']),C('乙地',['发展中','发达'])
  ],([n,a,b])=>{
    const y=100-n*.81,z=a&&b?'两发达经济体':a||b?'南北对话':'南南合作';
    return [paperChart('甲在北半球',z)+frame(33,44,294,112,8,4)+dash(33,100,327,100,teal)+
      line(92,74,260,y,slate,2)+tag(89,74,a?'甲 · 发达':'甲 · 发展中',119,a?peach:mint)+
      drag(0,tag(260,y,b?'乙 · 发达':'乙 · 发展中',120,b?peach:mint)+pin(320,y),-.81,true)+slider(0,n,-60,60),
      '乙纬度 '+n+'°，北正南负。甲为'+(a?'发达':'发展中')+'，乙为'+(b?'发达':'发展中')+'，本题按发展类别判断，'+(a&&b?'两种称谓都不适用。':z+'。')];
  }];
  register([
    ["geography.gded7-upper-village","以同一地点的前后景观核实乡村变化","后沟村材料用不同时期的照片呈现乡村面貌变化。","中华中图版（五四学制·2022年课标修订） · 七年级下册 · 印刷第17页",'housing',0],
    ["geography.village-comparison","对照卫星图和街景比较新村老村的空间形态","卫星图适合观察建筑分布、道路连接和村落范围，街景照片可以补充建筑外观等局部细节。","中图版（王民主编，2022年课标修订） · 七年级下册 · 印刷第 123 页",'housing',1],
    ["geography.waste-interviews","把垃圾分类访谈与地图标注相互核对","村庄垃圾分类调查中，访谈能提供意见和背景，分布图反映点位。报告要保留不同材料的来源。","中图版（王民主编，2022年课标修订） · 七年级下册 · 印刷第 128 页",'housing',2],
    ["geography.pep-seven-upper-cooperation-label","根据参与方发展类别解释合作称谓","图6.3用中非合作论坛举例，正文对比两种合作称谓。南北的含义要联系参与方的发展类别来读。","人教版（2022年课标修订） · 七年级上册 · 教材第 112 页",'cooperation']
  ],{housing,cooperation});

  const agricultureLayers=q=>[q?'叠读作物、地形与加工点分布。在两种产业相邻的地块重点查证，不把图上分界当成固定边界。':'沿海向内陆移动。分别查看海陆位置、年雨量和灌溉地块。单凭一个条件能解释整条生产带吗？',[
    P('样带方格',1,8,4,'格',1,7200),C('图层',q?['作物','地形','加工点','叠读']:['位置','降水','灌溉','叠读'],3)
  ],([n,k])=>{
    const fields=[0,0,1,2,2,1,0,0],values=q?[500,130,90,85,105,125,230,560]:[1140,930,850,780,620,440,310,190],z=values[n-1];
    const art=paperChart('样格 '+n,'第 '+(k+1)+' 层')+repeat(8,j=>{
      const x=12+42*j;
      const t=q?j===4||j===6:j===5||j===7;
      return tap(0,j+1,rect(x,42,40,116,j===n-1?ivory:paper,2,j===n-1?rose:sea)+
        (k===0||k===3?words(x+20,65,q?['牧','玉','兼'][fields[j]]:j?'内陆':'海岸',37):'')+
        (k===1||k===3?rect(x+4,118-values[j]/(q?12:25),32,values[j]/(q?12:25),q?rock:deep,1):'')+
        ((k>=2&&t)?q?house(x+20,151,.72):line(x+7,137,x+32,137,blue,5):''));
    });
    return [art+slider(0,n,1,8),
      '第 '+n+' 格，当前为第 '+(k+1)+' 图层。'+(q?'玉表示玉米，牧表示牧业，兼表示两者并存；棕柱示意海拔，此处 '+z+' m，小屋为加工点。':'蓝柱为年降水量，此处 '+z+' mm，短蓝线为灌溉设施。')+'虚构样带，生产还受到市场、技术等影响。'];
  }];
  const slopeMotion=()=>['慢放坡面物质移动。比较滑动面的整体位移与沟道中散开的泥沙水流，注意形态和运动位置。',[
    P('移动过程',0,100,54,'%',1,6500),C('形态',['岩土整体','泥水夹石'])
  ],([n,k])=>{
    const t=n/100,x=45+245*t,y=x=>52+.34*(x-28);
    return [paperChart('过程 '+n+'%',k?'沿沟谷':'沿滑动面')+
      shape([[15,158],[15,50],[327,154],[349,158]],tea,rock,2)+
      (k?curve([[25,49],[150,91],[328,152]],clay,12)+
        repeat(35,i=>{const u=30+(238+i*1.9)*t;return dot(u,y(u)+6*sin(57*i),i%3+2,i%2?earth:slate)}):
        place(x,y(x)-4,shape([[-18,0],[-15,-13],[1,-18],[27,-12],[29,0]],rock,earth,2)+
          line(-15,-6,23,-6,tea,2),1,18.8))+
      arrow(134,57,222,86,deep,2)+slider(0,n,0,100),
      '进度 '+n+'%。'+(k?'泥水与石块沿沟运动，前后散开，符合泥石流示意。':'岩土体沿斜坡滑动，内部标记相对位置保留，符合滑坡示意。')+'比例仅指回放进度，不能估算真实速度。'];
  }];
  register([
    ["geography.location-conditions-and-work","用位置和自然条件说明不同区域的生产差异","比较不同区域时，可沿地理位置、自然环境、生产活动三层找证据。位置会影响发展条件，具体产业还受到人文因素的影响。","粤教粤人版（2022年课标修订） · 八年级下册 · 第22页",'agricultureLayers',0],
    ["geography.usa-farming-belts-climate-soil-and-market-evidence","用多张地图解释美国农业带","美国农业具有明显的区域专业化特征。一些中部地区具备种植玉米等作物的条件，部分农区靠近饲料、市场或乳品加工。判断农业带应对读农产品、土地、季节和价格运输资料，允许相邻带重叠和随时间调整。","人教版（2022年课标修订） · 七年级下册 · 印刷第 93 页",'agricultureLayers',1],
    ["geography.xiang8-upper-slope-channel","用运动位置和物质形态辨析滑坡与泥石流","地质灾害分布图下配有坡地和沟谷的灾害图像。","湘教版（2022年课标修订） · 八年级上册 · 印刷第 64 页",'slopeMotion']
  ],{agricultureLayers,slopeMotion});

  return labs;
})();
