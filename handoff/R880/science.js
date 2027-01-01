// Local science workbench. Simulated measurement records, comparisons
// and interactive diagrams are independent from the assessed item. No instruments,
// live measurements or external services are used.
const science880Labs=(()=>{
  const {labs,lab,range:R,choose:C,ink,jade,teal,mint,blue,sky,ochre,gold,orange,ivory,paper,
    rect,dot,line,path,txt,place,repeat,tap,drag,grip,tree,person,label}=projectLabKit('science880');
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
    const box=root.querySelector('.science880'),stage=box.querySelector('.project-stage'),caption=box.querySelector('.project-legends'),check=box.querySelector('.project-check');
    const rows=[...box.querySelectorAll('.project-row')];
    const read=()=>rows.map(row=>row.querySelector('input')?.valueAsNumber??[...row.querySelectorAll('button')].findIndex(b=>b.getAttribute('aria-pressed')==='true'));
    const details=node('details','','h880-archive'),summary=node('summary','放大图像和对照记录');
    const button=(t,fn)=>{
      const b=node('button',t);b.type='button';b.onclick=fn;return b;
    };
    const still=node('div','','h880-still'),memo=node('p'),note=node('p'),bar=node('div','','h880-tools'),status=node('span');
    let held=null,zoom=1,px=.5,py=.5,shown=false,start=null;
    function crop(){
      const svg=still.firstElementChild;if(!svg)return;
      const w=360/zoom,h=200/zoom;
      px=clamp(px,.5/zoom,1-.5/zoom);py=clamp(py,.5/zoom,1-.5/zoom);
      svg.setAttribute('viewBox',[px*360-w/2,py*200-h/2,w,h].join(' '));
      status.textContent='放大 '+zoom+' 倍';still.classList.toggle('h880-panning',zoom>1);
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
    box.append(node('small','依据 · '+source,'h880-origin'),details);
  };

  const P=(name,min,max,start,unit='',step=1,ms=4500)=>({...R(name,min,max,start,unit,step),ms});
  // Step a single model parameter. Elapsed playback time is independent of
  // the simulation's physical time. Input events use the same path as the sliders.
  const playback=(root,controls)=>{
    const box=root.querySelector('.science880'),row=box.querySelector('.project-tools');
    const strips=[...row.querySelectorAll('.project-row')],stage=box.querySelector('.project-stage');
    const i=controls.findIndex(c=>c.ms);if(i<0)return;
    const {name,min,max,step,ms}=controls[i],range=strips[i].querySelector('input');
    const bar=node('div','','p880-play'),button=(t,fn)=>{const a=node('button',t);a.type='button';a.onclick=fn;return a};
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
      if(labs[id])throw Error('Duplicate R880 model '+id);
      lab(id,title,'science-880-'+kind+'-'+id.slice(8),'教学模型。'+prompt,controls,check,(values,shown)=>{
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
  const dayFace=q=>[
    ['从北极上方看，太阳方向固定，地球向东自转。换成随地面转动的视角，比较恒星背景中光源的相对运动。','拖动赤道上的黄点，使它先进入有光的一侧，再进入背光的一侧。比较相隔半圈的两点。','用东经 120° 的平均地方时作北京时间。调经度，检验地方正午在同一个钟面上如何移动。'][q]+' 赤道春分示意，忽略大气折射与均时差。',
    [P(q===2?'北京时间':'地方时',0,24,9,'时',.5,7200),
      q===2?R('东经',75,135,105,'°',5):C('参照',q?['黄点','对面蓝点']:['远处固定','随地面转'])],([h,k])=>{
      const ground=q===0&&k,other=q===1&&k,offset=q===2?(k-120)/15:0,t=(h+offset+(other?12:0)+24)%24;
      const a=ground?15*h:0,b=ground?0:-15*(h+offset),x=111,y=99,p=x+42*cos(b),v=y+42*sin(b);
      const noon=abs(t-12)<1e-6,face=abs(t-6)<1e-6||abs(t-18)<1e-6?'晨昏线上':t>6&&t<18?'白昼':'夜晚';
      return [cosmos(q===2?'北京 '+timeOf(h):ground?'随地球转动':other?'与黄点相对':'北极上空',face)+
        place(x,y,ground?solar(-53,0,5.8):repeat(3,j=>arrow(-67,-17+j*17,-48,-17+j*17,beamGold,1.7))+solar(-83,0,10),1,a)+
        sphere(x,y,42,a,ground?0:-15*h)+
        (q===1?pin(x-42*cos(b),y-42*sin(b),beamBlue):'')+
        (q===2?dot(x+42*cos(-15*h),y+42*sin(-15*h),5,beamBlue,paper,1.5):'')+
        (ground?pin(p,v,gold)+compass(x,y,x-53*cos(a),y-53*sin(a),15):compass(x,y,p,v,-15))+
        words(271,62,q===2?'东经 '+k+'°':other?'蓝点地方时':'黄点地方时',144,ice)+
        tag(271,94,timeOf(t),140,face==='白昼'?sand:ice)+
        words(271,136,q===2?'正午 '+timeOf(12-offset):noon?'当地正午':q===0?'相对东升西落':other?'与黄点相差半天':'标记随地球转',155,beamBlue)+litTrack(0,h,0,24),
        (q===2?'北京时间 '+timeOf(h)+'，东经 '+k+'° 的平均地方时为 '+timeOf(t)+'，当地正午对应北京时间 '+timeOf(12-offset)+'。':
          q===1?(other?'蓝点':'黄点')+'当地 '+timeOf(t)+'，与对面相差 12 小时。':
            (ground?'随地面看，光源相对地面向西移动。':'远处看地球逆时针自转，光源方向不动。')+'当地 '+timeOf(t)+'。')+face+'。'];
    },'核对运动与光照'];
  const orbitStudy=q=>[
    ['从轨道斜上方观察，地球绕太阳公转。用四幅快照检验地轴北端的指向。','分别用一天和一年作播放时长。注意轨道中心与自转中心不同。','从北面示意公转。在同一昼夜时刻看背向太阳一侧，比较两个相隔半年的方向。'][q]+' 轨道和天体大小不按比例，轨道投影呈椭圆。',
    [P(q===1?'经过比例':'公转进度',0,100,25,'%',1,7000),C(q===0?'地轴':q===1?'时长':'显示',
      q===0?['固定方向','假设始终向日']:q===1?['一天','一年']:['本次方向','半年后对照'])],([n,k])=>{
      const d=q===1&&!k?n/100:365*n/100,v=d/365*360,x=121+91*cos(v),y=97-42*sin(v),theta=aim([121,97],[x,y]);
      const ax=(x,y,a,s)=>place(x,y,sphere(0,0,12,aim([121,97],[x,y])-a,0)+arrow(0,18,0,-21,lemon,2),s,a);
      const disc=(x,y)=>ax(x,y,q===0&&k?aim([x,y],[121,97])+90:23.5,1);
      return [cosmos(q===0?'黄箭头为北端':q===1?k?'一年':'一天':'午夜朝外观察',fmt(n)+'%')+
        oval(121,97,91,42,'none',sea,1.2)+solar(121,97,13)+
        (q===0?repeat(4,i=>tap(0,i*25,fade(.48,disc(121+91*cos(i*90),97-42*sin(i*90))))):
          q===1?line(121,97,x,y,beamBlue,1,'3 4')+
            sphere(291,98,33,theta,-360*d*(366/365))+pin(291+29*cos(-360*d*366/365),98+29*sin(-360*d*366/365),gold):
            arrow(x,y,x+19*cos(theta),y+19*sin(theta),beamBlue,3)+(k?arrow(242-x,194-y,242-x-19*cos(theta),194-y-19*sin(theta),tangerine,3):''))+
        (q===0?disc(x,y):sphere(x,y,10,theta))+
        (q===1?words(291,153,'自转放大',102,paper,13):
          tag(288,81,q===0?k?'方向改变':'方向保持':k?'半年对照':'只有本次',119,dusk,paper)+
          words(288,120,q===0?k?'反例':'近似平行':k?'方向相反':'背向太阳',120,beamBlue))+
        litTrack(0,n,0,100),
        '示意进度 '+n+'%。'+(q===0?k?'假设北端朝向太阳，地轴方向会随位置改变，与实际模型不符。':'在各位置，地轴均近似指向空间同一方向。':
          q===1?(k?'按一年 365 天':'按一天')+'，经过 '+fmt(d)+' 天，公转约 '+fmt(v)+'°。相对远方恒星自转按每年约 366 圈演示。':
            (k?'相隔半年，朝外方向相反。':'朝外箭头指向这一位置午夜的观测方向。')+'改变的是观察方向。')];
    }];
  register([
    ["science.apparent-sky-motion-earth-rotation","在固定光源和转动地球模型间比较两种运动描述","地球自西向东自转。从地面观察，太阳和多种天体有每天总体东升西落的视运动。这可以用转动观察位置而非转动固定灯来模拟。","人教/鄂教版（2017课标） · 五年级下册 · 印刷第5–6页",'dayFace',0],
    ["science.day-night-earth-spin","用地球自转模型解释昼夜交替","太阳照亮地球朝向它的一半，背面在阴影中。地球自转使同一地点轮流进入两侧。","人教/鄂教版（2017课标） · 五年级下册 · 印刷第3–4页",'dayFace',1],
    ["science.local-solar-time-and-beijing-standard-time","区分地方太阳时与全国使用的北京时间","地球自西向东自转，通常经度偏东的位置先迎来地方太阳正午。平均地方太阳时随经度约每 15°相差 1 小时。北京时间是东八区标准时间，按东经 120°的标准定时，与一个城市的实际正午不是同一说法。计算练习约定使用平均地方太阳时，忽略一年中真太阳时的细小变化。","武汉出版社《科学》（2022年版课程标准修订教材） · 科学七年级下册 · 印刷第92-93页",'dayFace',2],
    ["science.earth-axis-orbit-almost-parallel","在四个轨道位置核对地轴是否仍近似指向同一远方","用同一年的示意模型时，地球公转到不同位置，地轴仍近似保持同一空间指向。不能把地轴画成每到新位置都转向太阳。","人教/鄂教版（2017课标） · 五年级下册 · 印刷第7–9页",'orbitStudy',0],
    ["science.orbit-rotation-cycle-distinct","在地球运动模型里同时辨认自转、公转各自的中心和周期","自转指地球绕自身轴转，约一天完成一圈。公转指地球整体绕太阳运行，约一年一圈。实际可以同时发生。","人教/鄂教版（2017课标） · 五年级下册 · 印刷第7–9页",'orbitStudy',1],
    ["science.seasonal-night-sky-direction-relative-sun","用地球公转模型解释同一时刻的夜空背景随季节变换","夜间观察朝向远离太阳的一侧。地球在公转轨道上的位置随季节改变，同一地点在相近的夜间时刻可面向不同星空背景。","人教/鄂教版（2017课标） · 六年级下册 · 印刷第40–42页",'orbitStudy',2]
  ],{dayFace,orbitStudy});

  const lunarView=()=>['左图俯视月球绕地球的圆轨道，右图看地面所见月面。切换日照，观察同一位置还能否看见亮面。方向采用北半球常见示意，忽略食和地球反照。',[P('离开朔位',0,360,120,'°',5,8000),C('光照',['太阳照明','假设撤去'])],([a,k])=>{
    const x=130-49*cos(a),y=99+49*sin(a),lit=(1-cos(a))/2,r=43;
    const rim=series(33,i=>[r*sin(i*180/32),r*cos(i*180/32)]);
    const phase=place(281,99,dot(0,0,r,dusk,slate)+(k||a%360===0?'':shape(rim.concat(rim.slice().reverse().map(([x,y])=>[x*cos(a),y])),ivory)),a>180?-1:1);
    return [cosmos(k?'没有入射光':'月面反射阳光',k?'无反射':'可见亮面 '+fmt(lit*100,1)+'%')+
      dot(130,99,49,'none',slate,1.4)+(k?'':solar(26,99,10)+repeat(3,i=>arrow(48,76+23*i,72,76+23*i,lemon,1.6)))+
      sphere(130,99,19)+sphere(x,y,9,0,0,false)+
      (k?'':line(x-24,y,x-9,y,lemon,2)+(lit>.001?arrow(x+13*cos(a),y-13*sin(a),130-21*cos(a),99+21*sin(a),iceBlue):''))+
      phase+'<g data-compass="0,130,99,-1">'+dot(x,y,12,'none',gold,2)+dot(x,y,17,'transparent')+'</g>'+litTrack(0,a,0,360),
      '从朔位起 '+a+'°。'+(k?'假设撤去太阳光，月面自身不发出可见亮光。':
        '可见月面中约 '+fmt(100*lit,1)+'% 明亮。太阳照亮月面，反射光抵达地面。')];
  }];
  const travel=q=>[q?'模拟地面站 9 时整发出消息，火星站收到即回复。调节单程时间，分开观察到达和返回。':'让一束光通过几种不同距离。进度尺表示全程的百分数，各行程不是按同一个时间比例播放。',
    [q?P('已过',0,40,10,'min'):cycle('进度',60),q?R('单程',4,20,7,'min'):C('尺度',['地月','日地','一光年'],1)],([n,k])=>{
      const f=q?Math.min(1,1-abs(1-Math.min(2,n/k))):n/100,x=48+263*f,y=q&&n>=k?117:79,t=q?timeOf(9+n/60):['约 1.27 s','约 500 s','1 年'][k];
      return [cosmos(q?'发出 '+timeOf(9):['地月平均距离','约 1 天文单位','光走一年的距离'][k],t)+
        (q||!k?sphere(31,99,14):solar(31,83,12))+
        (q?ball(328,99,17,clay):k===0?sphere(328,79,12,0,0,false):k===1?sphere(328,79,15):solar(328,79,7))+
        arrow(48,79,311,79,beamBlue)+(q?arrow(311,117,48,117,tangerine):'')+
        dot(x,y,14,'#ffe29e3d')+dot(x,y,7,lemon,paper)+
        (q?words(180,55,'单程 '+k+' min',160,paper):tag(180,125,['38 万 km','1.5 亿 km','1 光年'][k],170,dusk,paper))+
        words(180,153,q?n>=2*k?'地球收到回复':n>=k?'已达火星，回传中':'去程中':'已走 '+n+'%',225,iceBlue)+
        litTrack(0,n,0,q?40:100),
        q?'经过 '+n+' 分钟。火星 '+timeOf(9+k/60)+' 收到，地球最早 '+timeOf(9+2*k/60)+' 收到回复。单程时间由情境给定。':
          '按每秒约 30 万千米估算，全程 '+t+'。进度 '+n+'%，已过 '+(k===2?fmt(f)+' 年':fmt(f*(k===1?500:38/30))+' 秒')+'。光年是长度。'];
    }];
  const planetNames=['水星','金星','地球','火星','木星','土星','天王星','海王星'];
  const worlds=q=>[q?'查看行星的平均轨道顺序。切换彗星和小行星带的示意位置，不能把所有绕日成员都算作行星。':'由近到远拖动序号，再点图中的星球核实相邻轨道。行星按平均轨道距离排开。图中间距和大小都不按实际比例。',
    [P('由内向外',1,8,4,'号',1,5500),q?C('补充成员',['小行星带','彗星','冥王星']):C('查邻居',['内侧','外侧'],1)],([n,k])=>{
      const px=i=>55+39*i,name=planetNames[n-1],other=planetNames[n-1+(k?1:-1)]||'无相邻行星';
      return [cosmos('距日顺序 '+n,name)+solar(13,91,11)+
        (q?(k===0?repeat(22,j=>dot(190+6*cos(213*j),54+3*j,1.4,sand)):
          k===1?oval(132,87,118,39,'none',beamBlue,1)+path('M221 61l26 -18 -20 23Z',iceBlue)+dot(222,61,4,paper):
            dot(347,121,4,slate,ivory)):'')+
        repeat(8,i=>{
          const x=px(i),r=[5,8,8,6,16,14,11,10][i],c=[sea,amber,blue,clay,sand,brass,aqua,cobalt][i];
          return tap(0,i+1,dot(x,91,18,n===i+1?'#80e3fc45':'transparent',n===i+1?beamBlue:'none',2)+
            (i===2?sphere(x,91,8):bead(x,91,r,c,slate))+(i===5?oval(x,91,17,4,'none',ivory,1.8):'')+
            words(x,i%2?126:66,planetNames[i],38,iceBlue,12));
        })+
        words(180,153,q?['小行星带 · 火星与木星之间','彗星 · 扁长轨道示意','冥王星 · 矮行星'][k]:(k?'外侧 · ':'内侧 · ')+other,308,lemon)+litTrack(0,n,1,8),
        '第 '+n+' 颗行星是'+name+'。'+(q?['主要小行星带在火星、木星轨道之间。','彗星轨道常呈扁长形，图中只示意轨道形态。','冥王星属于矮行星，不计入八颗行星。'][k]:(k?'相邻外轨道是':'相邻内轨道是')+other+'。')];
    }];
  const galaxy=(x,y,r)=>place(x,y,repeat(5,i=>oval(0,0,48-i*6,19-i*2,'#6fc2ed1f'))+
    repeat(80,j=>dot((j%39+5)*cos(153*j),.46*(j%39+5)*sin(153*j),j%3?.8:1.2,j%2?lemon:paper))+dot(0,0,4,sand),r/48,-24);
  const scaleSpace=()=>['在太阳、银河系和更大范围之间切换。拖动宇宙时间尺，检验太阳何时已形成。右侧均为今天的结构示意，时间尺只作事件定位。',[P('距今',0,138,28,'亿年'),C('范围',['太阳系','银河系','多星系'],1)],([n,k])=>
    [cosmos('距今 '+n+' 亿年',['一颗恒星','众多恒星','众多星系'][k])+
      (k===0?solar(245,99,10)+repeat(4,j=>oval(245,99,37+15*j,17+7*j,'none',sea,1)+dot(282+15*j,99,3,lemon)):
       k===1?galaxy(248,100,89)+dot(290,82,5,gold,paper)+words(273,156,'太阳距中心约 2.6 万光年',160,ice,12):
         repeat(6,i=>galaxy(188+60*(i%3),72+52*(i>2),25)))+
      tag(83,65,'宇宙年龄约',125,dusk,ice)+words(83,103,138-n+' 亿年',116,lemon)+
      words(83,137,n>46?'太阳尚未形成':n===46?'太阳形成前后':'已有太阳',120,paper)+litTrack(0,n,0,138),
      '距今 '+n+' 亿年，对应宇宙演化约第 '+(138-n)+' 亿年。'+['太阳约于 46 亿年前形成。','银河系恒星盘直径约 10 万光年。','银河系只是众多星系之一。'][k]],'分清时间与空间单位'];
  register([
    ["science.moon-reflected-light","用反射光解释月亮为何可见","月面反射照到它的阳光。地面观察者看到的是达眼的反射光。","人教/鄂教版（2017课标） · 五年级上册 · 印刷第56页",'lunarView'],
    ["science.astronomical-distances-and-units","用天文单位和光年比较天体距离","月球距地球的平均距离约 38 万千米，日地距离约 1.5 亿千米，是约 1 个天文单位。光年是光在真空中一年走过的距离，是长度单位。光速约每秒 30 万千米；光到月球约需 1.3 秒，从太阳到地球约需 8 分 20 秒。这些量级不表示距离在公转中一成不变。","华东师范大学出版社《科学》（2022年版课程标准修订教材） · 科学七年级上册 · 印刷第186-187页",'travel',0],
    ["science.mars-signal-delay-round-trip","在模拟火星任务时间线上区分单程信号和来回等待","地球和火星之间的信号传播需要时间。看到地球站的回复，要经历信号到达另一端和回传两个阶段。课堂时间线用题目给定的时间，不把任意日期的数值当成恒定值。","人教/鄂教版（2017课标） · 六年级下册 · 印刷第56–57页",'travel',1],
    ["science.planet-order-inner-outer-model","按离太阳平均距离的顺序定位行星","从靠太阳向外，八颗行星依次为水星、金星、地球、火星、木星、土星、天王星和海王星。顺序表示典型的轨道远近，不等同某时哪颗距地球最近。","人教/鄂教版（2017课标） · 六年级下册 · 印刷第36–39页",'worlds',0],
    ["science.solar-system-members-and-dwarf-planets","按太阳系成员和轨道位置辨认行星矮行星彗星","太阳系是由受太阳引力作用绕太阳运转的天体组成的系统，有八颗行星，按离太阳由近到远为水星、金星、地球、火星、木星、土星、天王星、海王星。冥王星在 2006 年被确认为矮行星；小行星大多分布在火星与木星之间；彗星轨道扁长，拖着尾巴；流星是尘粒或固体块闯入大气摩擦燃烧发光，未烧尽的落到地面成为陨石。","人教/鄂教版（2017课标） · 六年级下册 · 印刷第36–39页",'worlds',1],
    ["science.sun-milky-way-and-universe-scale-timeline","用尺度和时间线分开恒星、星系与宇宙演化","太阳是银河系中的一颗恒星，约位于离银河中心 2.6 万光年的盘面区域。银河系含许多恒星，恒星盘直径约 10 万光年；它只是宇宙中众多星系之一。宇宙目前约有 138 亿年历史，早期更热、更密，随后扩张并逐步出现星系；太阳约 46 亿年前形成，将来会演化成红巨星并最终留下白矮星。不同尺度的事件不能合为一条恒星生命线。","武汉出版社《科学》（2022年版课程标准修订教材） · 科学九年级上册 · 印刷第18-19页",'scaleSpace']
  ],{lunarView,travel,worlds,scaleSpace});

  // Direction cosines in an east / north / up frame. The shadow tip of a
  // unit pole is the intersection of the parallel ray with the ground.
  const solarClock=q=>[
    ['面朝南看天空，俯视图则上北右东。拖动时间，看太阳和影子大致在哪边。','保持杆和位置不动，把上午、正午和下午的影子放在同一张俯视图比较。','先在同一天标出整点影尖，再换日期参数，检验旧标记还能否对准。','按整点回看影子。选有云时段，查看为什么缺少影子记录。','看地面的光影来记录白天和傍晚的变化。云挡住天空时也要记下来。'][q]+
    (q===4?' 画面是示意情境。':' 北纬 30° 示意，按地方太阳时。'),
    [P('时刻',q===4?12:8,q===4?19:16,q===4?17:10,'时',1,6100),
      q===2?C('更换日期',['同日','改日示例']):q>=3?C('天空',['晴朗','厚云']):q===0?C('提示',['指太阳','指影子']):R('杆高',1,2,1,'格',.25)],([t,k])=>{
      const h=q===1?k:1,d=q===2&&k?10:0,cloudy=q>=3&&k,nightSky=q===4&&t>=18;
      const pos=(time,D=d)=>{
        const a=(time-12)*15,U=.5*sin(D)+cos(30)*cos(D)*cos(a),E=-cos(D)*sin(a),N=cos(30)*sin(D)-.5*cos(D)*cos(a);
        return [275-11*h*E/Math.max(.01,U),98+11*h*N/Math.max(.01,U),U,E,N];
      };
      const [x,y,u,e,j]=pos(t),length=h*Math.hypot(e,j)/Math.max(.01,u),hidden=nightSky||cloudy;
      return [paperChart('同地 '+t+' 时',hidden?cloudy?'云遮':'入夜':t===12?'地方正午':t<12?'上午':'下午')+
        rect(11,42,170,111,nightSky?dusk:t>=16?sand:water,6)+
        (nightSky?repeat(9,i=>dot(28+16*i,60+23*sin(i*121),1.3,paper)):solar(96-68*e,119-71*u,10))+
        (cloudy?cloud(92,82,2.2,slate)+cloud(150,84,.72,ice):'')+
        rect(11,121,170,32,nightSky?night:grass,3)+rect(94,88,4,48,earth)+
        (hidden?'':line(96,136,96+clamp(17*e/Math.max(u,.01),-56,56),136,slate,3))+
        words(28,147,'东',26,nightSky?paper:ink)+words(162,147,'西',26,nightSky?paper:ink)+
        (q===4?tag(271,98,cloudy?'有云遮挡':nightSky?'星星可见':'地上有影',132):
          dot(275,98,53,paper,sea,1.5)+dash(231,98,319,98)+dash(275,54,275,142)+
          words(275,59,'北',22)+words(213,104,'西',18)+words(338,104,'东',20)+
          (q===1||q===2?repeat(9,i=>tap(0,i+8,dot(...pos(i+8,0).slice(0,2),3.4,sea))):'')+
          (hidden?'':line(275,98,x,y,ocean,3)+dot(x,y,4,rose)+
            (q===0?arrow(275,98,275+(k?-1:1)*42*e/Math.hypot(e,j),98-(k?-1:1)*42*j/Math.hypot(e,j),orange):''))+
          dot(275,98,4,navy)+words(275,140,hidden?'缺测':q===0?k?'影子方向':'太阳方向':'影长 '+fmt(length)+' 格',110,ink,13))+
        slider(0,t,q===4?12:8,q===4?19:16),
        t+' 时。'+(cloudy?'有云遮挡，未见清晰影子，应记缺测。':nightSky?'示意天空变暗，开始看见星点。':
          q===4?'地面有清晰的影子。':q===0?(k?'影子朝':'太阳在')+(t===12?k?'北。':'南。':(t<12)!==!!k?'东边一带。':'西边一带。'):
          q===3?'示意图中，太阳位置'+(t===12?'最高。':t<12?'在升高。':'在降低。'):
          '杆高 '+h+' 格，影长约 '+fmt(length)+' 格。'+(q===2?k?'日期改变，影尖与原刻度偏离。':'同日影尖落在对应刻度。':'灰点标出各整点影尖。'))];
    }];
  const solarFlux=q=>[['一束平行光照在足够大的面上。拖动金点，比较光斑面积和每格得到的光量。','让集热面正对或偏离光束，再改变涂层和反光条件，比较相同时间内的有效得热。','同一块光伏板，保持照度和负载条件一致。调光线与板面法线的夹角，再加遮挡。'][q]+' 理想模型，不计漫射。',
    [P('偏角',0,65,35,'°',5),...q===1?[C('涂层',['浅','深'],1),C('反光板',['无','有'])]:[R(q?'遮挡':'光束宽',q?0:2,q?50:8,q?10:4,q?'%':'格',q?5:1)]],([a,v,k])=>{
      const b=q===0?5*v:88*cos(a),w=q?88:b/cos(a),z=q===1?(v?.75:.35)*(k?1.2:1):q===2?1-v/100:1;
      const flux=100*z*cos(a),x=97+58*cos(a),y=107+58*sin(a);
      return [paperChart('偏角 '+a+'°',fmt(flux,1)+'%')+
        shape([[97-b/2,40],[97+b/2,40],[97+b/2,107+w/2*sin(a)],[97-b/2,107-w/2*sin(a)]],'#ffdf817a')+
        repeat(5,j=>{const u=(j/4-.5)*(q?w*cos(a):b);return arrow(97+u,42,97+u,106+u*sin(a)/cos(a),amber,1.8)})+
        place(97,107,rect(-58,-2,116,5,slate)+rect(-w/2,-4,w,7,q===1?(v?night:sand):q===2?blue:amber,2)+
          (q===2?rect(-w/2,-5,w*v/100,10,night,2):'')+dash(0,-54,0,15),1,a)+
        compass(97,107,x,y)+
        (q===1&&k?arrow(27,116,80,87,orange):'')+
        tag(267,65,q===0?'面积 × '+fmt(1/cos(a)):q===2?'遮挡 '+v+'%':v?'深色层':'浅色层',151)+
        words(267,110,q===0?'单位面积光量':q===1?'得热 / 入射基准':'相对满功率',150)+bar(196,127,142,flux,100,teal)+slider(0,a,0,65),
        '偏角 '+a+'°。'+(q===0?'初始束宽按 '+v+' 格示意，光斑面积增至正射的 '+fmt(1/cos(a))+' 倍，单位面积光量为正射的 ':
          q===1?'假设吸收率 '+(v?75:35)+'%，'+(k?'反光增益 20%。':'不加反光。')+'有效得热为正射入射基准的 ':
            '遮挡 '+v+'%，理想输出为正射无遮挡时的 ')+fmt(flux,1)+'%。'];
    }];
  register([
    ["science.rough-east-west-shadow-reference","用晨昏位置或影子作大致的东西方向线索","太阳位置随一天变化。早晨升起位置通常在东方一带，傍晚落下位置通常在西方一带；建筑、季节与地点会影响所见，结果不总是严格正东正西。","人教/鄂教版（2022课标） · 二年级下册 · 印刷第17–20页",'solarClock',0],
    ["science.sun-shadow-daily-pattern-and-instruments","记录一天中阳光下影子的变化并认识测影仪器","阳光下物体的影子随太阳位置变化。一天中，早晨和傍晚太阳较低，影子较长；正午太阳较高，影子较短；影子方向与太阳方向相反。观测时要固定地点、方向、杆和测量方法，并在同一时刻记录。圭表利用正午表影长短推算节气和一年时间，日晷利用晷针影子位置计时，正方案用于测定方向。","人教/鄂教版（2017课标） · 四年级下册 · 印刷第53–54页",'solarClock',1],
    ["science.sundial-calibrate-shadow-time","用钟表与影尖记录校对简易日晷","在教师指导下，只看落在晷面上的影子，把固定杆在已知时刻的影尖位置作为刻度。在相同地点、朝向和相近日期验证。季节变化时同一钟表时刻的影位也可能改变，要重新校对。","人教/鄂教版（2017课标） · 四年级下册 · 印刷第59–61页",'solarClock',2],
    ["science.track-sun-position-through-day","在同一地点按时记录太阳位置和视运动","观察太阳位置要选同一安全地点，按相同时间间隔记录，并标出观察时间。太阳每天从东方升起、在西方落下，一天中先升高后降低，这是太阳的视运动。不能用眼睛直接看太阳，可用专业滤光片或在安全处看影子和亮斑；阴天看不到时如实记录。","人教/鄂教版（2022课标） · 二年级下册 · 印刷第17–20页",'solarClock',3],
    ["science.sky-view-safe-day-evening","在安全位置比较白天与傍晚可见的天空现象","白天可以从天空整体亮度和地面光影记录日照，勿直接看太阳。傍晚天空变暗时，有时开始看见月亮和星。云层遮挡要另记。","人教/鄂教版（2022课标） · 一年级上册 · 印刷第26–30页",'solarClock',4],
    ["science.solar-beam-angle-area-energy","用同束光照出的光斑面积解释直射和斜射的差别","同束光正对平面时落在较集中的区域；平面倾斜时分散到较大的光斑。同样总光量分到较大面积，每一小块平均得到的光量较少。","人教/鄂教版（2017课标） · 五年级下册 · 印刷第7–9页",'solarFlux',0],
    ["science.solar-collector-color-angle-reflector","用颜色角度和反光板解释太阳能集热","太阳能热水器用集热管接收太阳能并转化为水的热能。深色物体容易吸热，所以集热管外壁多为黑色金属涂层。物体表面越垂直于阳光照射方向，吸收的能量越多；我国大部分地区正午太阳偏南，热水器朝向以正南为最佳，倾角可按当地纬度调整。反光板能把更多阳光反射到集热器上，增加吸热。","人教/鄂教版（2022课标） · 五年级上册 · 印刷第93–98页",'solarFlux',1],
    ["science.solar-panel-angle-output-control","比较受光方向怎样影响同一太阳能板的输出","同一块光伏板面对光源的方向变化时，单位面积接收的光可能改变。用课堂模型给定的测量读数比较，保持灯距、板的遮挡和负载一致。","苏教版（2022课标） · 六年级上册 · 印刷第82页",'solarFlux',2]
  ],{solarClock,solarFlux});

  const pinhole=q=>[q?'给发光箭头的顶端、底端分别着色。只显示其中一束，跟踪它穿过小孔后落到哪里。':'物和孔之间 10 cm。左右拖动屏，核对像高。挡住针孔后，再看屏上是否还能形成原像。',
    [P('孔屏距',5,15,11,'cm'),q?C('跟踪',['两端','上端','下端']):C('孔口',['开','封']),R('物高',3,6,4,'cm')],([n,k,h])=>{
      const X=158+11*n,H=5.5*h,Y=n*H/10,on=q||!k;
      return [skyBoard('屏距 '+n+' cm',on?'像高 '+fmt(n*h/10)+' cm':'孔已封')+
        rect(154,43,8,112,sea,2)+(on?rect(154,96,8,6,marine,1):'')+line(X,44,X,155,paper,6)+
        arrow(48,99+H,48,99-H,beamGold,5)+
        (on?arrow(X,99-Y,X,99+Y,orange,4):'')+
        repeat(2,j=>{
          if(q&&k&&k!==j+1)return '';
          const y=99+(2*j-1)*H,u=99-(2*j-1)*Y,c=j?beamBlue:tangerine;
          return line(48,y,158,99,c,1.8)+dot(48,y,4,c)+(on?line(158,99,X,u,c,1.8)+dot(X,u,4,c,navy):'');
        })+words(107,148,'10 cm',77,paper)+drag(0,pin(X,50),11)+litTrack(0,n,5,15),
        '物高 '+h+' cm，孔屏距 '+n+' cm。'+(on?'倒像高 '+fmt(n*h/10)+' cm。'+(q&&k?k===1?'上端光到屏下方。':'下端光到屏上方。':'两束光在孔口交叉。'):'原光路被阻挡，倒像消失。')];
    }];
  const beamStop=()=>['比较同一细光束穿过三张卡片的条件。拖动中间孔，再试着移动最右孔。只看屏中央原光点。',[P('中孔偏移',-4,4,2,'格'),R('末孔偏移',-3,3,0,'格')],([n,k])=>{
    const hit=n?171:k?236:315;
    return [skyBoard('直线路径',hit===315?'到达屏幕':'遇到卡片')+
      rect(25,86,37,26,teal)+dot(62,99,7,lemon)+line(315,54,315,145,paper,7)+
      repeat(3,j=>{
        const x=106+65*j,y=99-[0,n,k][j]*10;
        const art=rect(x-4,44,8,y-50,sea,2)+rect(x-4,y+6,8,147-y,sea,2);
        return j?drag(j-1,art+pin(x,y-11,amber),-10,true):art;
      })+line(62,99,hit,99,'#ffdf734b',8)+line(62,99,hit,99,lemon,2)+dot(hit,99,5,lemon)+litTrack(0,n,-4,4),
      '中孔偏 '+n+' 格，末孔偏 '+k+' 格。'+(n?'第二张先挡住原路径。':k?'第三张挡住原路径。':'孔心在同一直线上，屏中央有亮点。')];
  }];
  const shadowCast=q=>[q?'点光源和屏固定。向左拖动不透明片，比较挡片和影子的高度。':'上下移灯，比较遮挡区方向；再移动纸片。只显示屏上截到的部分。',
    [q?P('灯到片',4,11,7,'格'):P('灯高度变化',-2,2,1,'格'),q?R('片高',1,3,2,'格'):R('灯到片',5,11,8,'格')],([n,k])=>{
      const d=q?n:k,h=q?k:2,x=42+d*20,y=q?99:99-9*n,m=14/d,lo=y+(99-4.5*h-y)*m,hi=lo+9*h*m;
      return [skyBoard('距离 '+d+' 格','影高 '+fmt(h*m)+' 格')+
        rect(316,41,15,116,ivory,2)+rect(317,clamp(lo,41,157),13,Math.max(0,Math.min(157,hi)-Math.max(41,lo)),slate,2)+
        shape([[42,y],[x,99-h*4.5],[322,lo],[322,hi],[x,99+h*4.5]],'#efb55f42')+
        line(42,y,322,lo,beamGold,1.6)+line(42,y,322,hi,beamGold,1.6)+
        drag(q?0:1,rect(x-5,99-h*4.5,10,h*9,teal,2)+pin(x,76,amber)+dash(x,84,x,99),20)+
        (q?solar(42,y,8):drag(0,solar(42,y,9),-9,true))+
        words(150,150,'灯到屏 14 格',161,ice)+litTrack(0,n,q?4:-2,q?11:2),
        '纸片高 '+h+' 格，灯到纸片 '+d+' 格。'+(q?'影高是纸片的 '+fmt(m)+' 倍。':'灯上下位移 '+n+' 格，影中心向相反一侧移动 '+fmt(abs(n)*(m-1))+' 格。')+'足够大屏上的影高约 '+fmt(h*m)+' 格。'];
    }];
  const lightSource=q=>[q?'改变示意灯的亮度。比较反光书页和另一只独立发光的小灯。':'让观察窗从遮盖到透光，再换成磨砂或不透光板。分别看亮度与边缘清楚程度。',
    [P(q?'主灯亮度':'打开观察窗',0,100,q?60:85,'%'),C('对象',q?['书页','独立灯']:['透明板','磨砂板','遮光板'])],([n,k])=>{
      const f=n/100;
      return [skyBoard(q?'主灯 '+n+'%':'开口 '+n+'%',(q?['书页','独立灯']:['透明板','磨砂板','遮光板'])[k])+
        (q?fade(f,solar(52,91)+shape([[72,91],[162,59],[162,126]],'#ffdd7488'))+
          (k?solar(170,93):rect(157,58,29,70,slate)+fade(f,rect(157,58,29,70,ivory)))+fade(k?1:f,arrow(194,91,279,91,beamGold))+tinyEye(311,91):
          panel(76,46,208,106,dusk,slate)+
          (k===2?'':k===1?repeat(9,i=>dot(180+12*cos(i*110),98+13*sin(127*i),35,'#ffe39f44')):
            path('M180 55L191 85L227 85L198 106L210 140L180 119L150 140L162 106L133 85L169 85Z',lemon))+
          rect(76+n*2.08,46,208*(1-f),106,slate,4)+grip(76+n*2.08,98,0,2.08))+
        litTrack(0,n,0,100),
        (q?'主灯 '+n+'%。'+(k?'独立灯发光，不随主灯变化。':n?'书页靠反射照来的光才显亮。':'撤去主灯后，书页的亮光消失。'):
          '开口 '+n+'%。'+(!n?'观察窗仍盖住。':['光线可通过，图案边缘清楚。','有光通过，图案模糊。','光被遮住。'][k]))];
    }];
  const refraction=()=>['在同一入射角下比较入水和反射两束。角度都从虚线法线量起。水的折射率近似取 4/3。',[P('入射角',0,75,40,'°',5),C('显示',['折射','反射','两束'],2)],([a,k])=>{
    const b=Math.asin(.75*sin(a))*180/PI;
    const X=147-54*sin(a),Y=95-54*cos(a);
    return [skyBoard('空气 → 水',a+'° 入射')+rect(0,95,360,66,deep,0)+line(0,95,360,95,iceBlue,2)+
      dash(147,38,147,157,paper)+arrow(X,Y,147,95,beamGold,2.5)+compass(147,95,X,Y,-1)+
      (k===1?'':arrow(147,95,147+62*sin(b),95+62*cos(b),beamBlue,3))+
      (k===0?'':arrow(147,95,147+54*sin(a),95-54*cos(a),tangerine,2.5))+
      (k!==1?tag(280,130,'折射 '+fmt(b,1)+'°',121,iceBlue):'')+
      (k!==0?tag(280,63,'反射 '+a+'°',121,peach):'')+litTrack(0,a,0,75),
      '入射角 '+a+'°。'+(k!==0?'反射角 '+a+'°。':'')+(k!==1?'折射角约 '+fmt(b,1)+'°。'+(a?'入水光线靠近法线。':'正入射不偏转。'):'反射光回到原介质。')];
  }];
  register([
    ["science.distinguish-projected-shadows-from-pinhole-images","用屏距和遮挡对照辨认针孔成像与投影","在同种均匀介质中光直线传播，物体上下端光线穿过小孔后在屏上交换上下位置。","浙江教育出版社《科学》（2022年版课程标准修订教材） · 科学七年级上册 · 印刷第159页",'pinhole',0],
    ["science.pinhole-inverted-light-path","追踪两条直线光路解释针孔像为何上下倒置","经过同一小孔的直线光路会交叉。物体顶部经过孔的光落到屏下方，物体底部经过孔的光落到屏上方，因此可形成倒像。","人教/鄂教版（2022课标） · 五年级上册 · 印刷第72–76页",'pinhole',1],
    ["science.light-aligned-hole-card-test","用多张小孔卡片检验直线光路","在空气中用固定的小灯和小孔比较光路。三孔排在同一条线上时，来自灯的光可以依次通过；只移走中间孔的位置时，原路径会被不透明纸板挡住。只观察屏上的亮点。","人教/鄂教版（2022课标） · 五年级上册 · 印刷第72–76页",'beamStop'],
    ["science.shadow-shape-and-direction-change","改变光源和物体位置制造不同影子","行进中的光被阻挡时，就形成阻挡物的阴影。影子形成需要光源、阻挡物和屏。改变光源照射方向、物体位置或屏的距离，影子的方向、形状和大小会变化。用同一物体可以制造一组不同的影子。无影灯把多个方向的光源组合起来，使各方向的影子互相减弱，所以不明显。","人教/鄂教版（2017课标） · 四年级下册 · 印刷第50–52页",'shadowCast',0],
    ["science.shadow-size-vary-one-distance","用同一小光源和屏幕检验遮挡物位置对影子大小的影响","纸片能挡住一部分来自灯的光，白屏对应区域较暗，形成影子。小光源和屏固定时，把纸片移向小灯通常会使屏上的影子变大。","人教/鄂教版（2017课标） · 四年级下册 · 印刷第50–52页",'shadowCast',1],
    ["science.light-passage-transparency","用亮暗和清晰度区分透光表现","透过清玻璃可看清图案，磨砂材料可能让光通过却看不清细节。用同样照明和图案比较时更容易看出差异。","人教/鄂教版（2022课标） · 一年级下册 · 印刷第35–39页",'lightSource',0],
    ["science.light-source-vs-reflection-test","通过撤去照明区分物体发光和物体反射来的光","发光体可以向外发出光。普通书页、镜面里的亮斑等依靠别处的光照射后反射，撤去照明时相应亮光通常消失。","人教/鄂教版（2017课标） · 五年级上册 · 印刷第46页",'lightSource',1],
    ["science.refraction-light-bending","用光从空气斜射入水中解释折射现象","光从空气斜射入水中时，在空气和水面交界处会发生偏折，传播方向改变，这种现象叫光的折射。斜插入水中的筷子看起来弯折、放大镜和眼镜成像等都利用了光的折射。折射和反射不同：反射是光遇到物体返回，折射是光进入另一种介质时改变方向。","人教/鄂教版（2022课标） · 五年级上册 · 印刷第84–88页",'refraction']
  ],{pinhole,beamStop,shadowCast,lightSource,refraction});

  const cloudWatch=q=>[
    ['把同一观察窗分成十格，改变被云覆盖的格数。对照上午图，比较云量和排列。','同一房顶作参照，拖动时刻。改变云形，比较云中心的位置与云的边缘。','滑动观察时刻，再换观察点。对照两处同时的记录，描述这一时刻能看见什么。'][q]+' 模拟记录。',
    [q===0?P('云量',0,10,6,'格'):P('时刻',8,16,11,'时'),C(q===0?'云形':q===1?'变化方式':'位置',q===0?['集中','分散']:q===1?['平移','原地展宽']:['操场','山脚'])],([n,k])=>{
      if(!q)return [paperChart('观察窗 '+n+'/10',k?'分散':'集中')+
        repeat(2,i=>{
          const x=17+i*173;
          return rect(x,44,152,75,sea)+repeat(10,j=>rect(x+1+30*(j%5),45+37*(j>4),29,36,((k&&i?j*3%10:j)<(i?n:4))?paper:blue,1))+
            words(x+76,145,(i?'下午 '+n:'上午 4')+' 格',144);
        })+slider(0,n,0,10),
        '蓝是晴空，白是云。上午 4 格，下午 '+n+' 格，'+(k?'改为分散排列。':'集中排列。')+'同样大小的观测范围中，相差 '+abs(n-4)+' 格。'];
      const x=q===1?(k?72:72+24*(n-8)):125+13*(n-8),s=q===1&&k?1+.09*(n-8):1;
      return [paperChart(n+' 时',q===1?k?'形状改变':'移动':'观测地点 '+(k?'山脚':'操场'))+
        rect(0,38,360,119,water,0)+sun(289,66)+
        (q===2&&k?peak(235,149,1.35):'')+rect(0,133,360,24,grass,0)+
        rect(46,109,52,34,ivory,2)+path('M38 111L72 91L106 111Z',clay)+rect(64,122,16,21,earth)+
        (q===1?dash(72,45,72,149):tree(189,144,1.3))+
        cloud(x,71,s)+pin(x,71,deep)+
        (q===2&&k?cloud(313,67,.9,mist)+cloud(250,78,.8,mist):'')+slider(0,n,8,16),
        q===1?n+' 时，云心'+(k?'仍对着屋顶，宽度是原来的 '+fmt(s)+' 倍。':'已向右移 '+(n-8)+' 小格。'):
          n+' 时，'+(k?'山脚上方还有两团云。':'操场上方有一团云。')+'只用于这次观测。'];
    }];
  const dailyWeather=()=>['查看一周的模拟天气图。逐日移动边框，检查活动需要的连续晴天。天气线索只说明有可能安排。',[P('起始日',1,6,3,'日'),C('要求',['连续两天','连续三天'])],([n,k])=>{
    const x=21+(n-1)*46,a=['晴','雨','晴','晴','晴','云','晴'],enough=n+k+1<=7,ok=enough&&a.slice(n-1,n+1+k).every(s=>s==='晴');
    return [paperChart('连续 '+(2+k)+' 天',ok?'满足':enough?'不符':'记录不足')+
      repeat(7,i=>tap(0,Math.min(6,i+1),place(42+46*i,50,words(0,9,'日'+(i+1),35)+rect(-20,21,40,60,water,3)+
        (a[i]==='晴'?sun(0,48,.87):cloud(0,44,.56)+(i===1?droplet(0,64,deep,.45):''))+words(0,100,a[i],37))))+
      drag(0,rect(x,42,Math.min(7-n+1,2+k)*46-4,116,'#ffffff01',7,ok?jade:clay,2.8),46)+slider(0,n,1,6),
      '从第 '+n+' 天开始查 '+(2+k)+' 天。'+(ok?'连续晴天。实际是否举办还要看通知。':enough?'中间有云或雨。':'下周情况没有记录。')];
  }];
  const airFilter=()=>['每个时刻的滤网质量中都含原来的 1 mg。用同一时段的增量和空气体积归一，再比较读数。效率相同，不推断真实空气等级。',[P('抽气体积',1,10,5,'m³'),R('质量增加',.5,4,1.5,'mg',.25)],([v,m])=>
    [paperChart('颗粒 '+m+' mg',fmt(m/v,3)+' mg/m³')+
      rect(32,58,292,67,water,4)+repeat(4,i=>arrow(52,70+14*i,189,70+14*i,deep,1.6))+
      repeat(m*12,i=>dot(194+7*cos(i*88),66+i*21%55,2.5,rock))+rect(204,50,5,84,slate)+
      tag(266,93,(1+m)+' mg',97)+bar(32,143,292,v,10)+slider(0,v,1,10),
      '滤网由 1 mg 增到 '+(1+m)+' mg。通过 '+v+' m³，平均每立方米约 '+fmt(m/v,3)+' mg。'],'检查分母与增量'];
  const weatherLine=q=>[
    ['拖动月份。左边读红线气温，右边读蓝柱降水。单独显示一种量再叠合。','沿同一地点读温度。改变采样间隔，观察漏掉部分时点会怎样影响温差。','在示例站点间切换。比较气温和降水年内分配，关注暖季与雨季能否重合。'][q]+' 采用虚构的课堂样本，非真实站点实测。',
    [P(q===1?'截至时刻':'月份',q===1?7:1,q===1?17:12,q===1?15:7,q===1?'时':'月'),
     C(q===1?'采样':q===2?'站点':'图层',q===1?['逐时','隔两小时']:q===2?['赤道湿润','地中海沿岸','中国东部示例','内陆干旱']:['气温','降水','同图'],q===0?2:0)],([n,k])=>{
      const air=[[26,27,27,27,28,27,26,26,27,26,26,26],[8,9,12,15,19,23,27,26,23,18,14,10],[1,4,8,14,20,25,28,26,21,15,9,3],[1,3,9,15,21,26,30,28,21,13,6,2]];
      const rain=[[169,172,145,165,182,179,163,181,172,185,173,180],[130,100,89,52,24,9,3,7,23,51,104,144],[15,24,45,70,93,186,148,132,76,58,38,17],[6,5,9,12,18,20,20,24,13,8,8,6]];
      const a=q===2?k:2,T=q===1?[10,11,13,15,16,19,18,21,17,16,14]:air[a],D=rain[a],id=n-(q===1?7:1);
      const read=series(T.length,i=>i).filter(i=>q!==1||i<=id&&i%(k+1)===0),showT=q||k!==1,showD=q===2||q===0&&k!==0,
        temp=read.map(i=>T[i]),hi=Math.max(...temp),lo=Math.min(...temp),X=i=>46+24*i;
      return [paperChart(q===1?'截至 '+n+' 时':n+' 月 · 示意',q===1?'温差 '+(hi-lo)+'℃':showD?D[id]+' mm':T[id]+' ℃')+
        frame(34,49,288,90,12,3)+rect(X(id)-11,45,22,95,'#ffca6c55',2)+
        (showD?read.map(i=>rect(X(i)-7,139-D[i]*.45,14,D[i]*.45,deep,1)).join('')+words(340,54,'200',34,deep,13)+words(340,140,'0',31,deep,13):'')+
        (showT?curve(read.map(i=>[X(i),139-3*T[i]]),hot,2.5)+read.map(i=>dot(X(i),139-3*T[i],3.5,hot,paper,1)).join('')+words(17,54,'30',30,hot,13)+words(17,140,'0',31,hot,13):'')+
        repeat(T.length,i=>tap(0,i+(q===1?7:1),words(X(i),155,i+(q===1?7:1),22,ink,12)))+
        drag(0,rect(X(id)-12,43,24,99,'#ffffff01'),24)+slider(0,n,q===1?7:1,q===1?17:12),
        q===1?'自 7 时至 '+n+' 时，每 '+(k+1)+' 小时采样。最高 '+hi+'℃、最低 '+lo+'℃，记录温差 '+(hi-lo)+'℃，未必代表全天。':
          n+' 月，'+(showT?'左轴气温 '+T[id]+'℃。':'')+(showD?'右轴降水 '+D[id]+' mm。':'')+
          (q===2?['全年较暖湿润。','夏季雨少，冬季雨多。','暖季降水集中。','全年降水较少，温差较大。'][k]:'不能用柱高直接与曲线高度比较。')];
    }];
  register([
    ["science.cloud-cover-tenths-estimate","用十等份云量记录天空被云遮蔽的程度","云量是指云遮蔽天空的情况。把观察范围内的天空均分为 10 份，估计云遮蔽的份数，就是云量。根据云量的多少，可以确定晴、多云和阴等天气。比较不同时间或地点的云量，要用相同的划分方法、观察方向和记录格式。","人教/鄂教版（2017课标） · 四年级下册 · 印刷第9–10页",'cloudWatch',0],
    ["science.cloud-movement-fixed-landmark","用不动的地面参照判断云在天空中的位置变化","站在同一处朝同一方向看，可用房沿等作为参照。云边相对屋顶移开可以记录位置变化。云形有时也变，需要区别移动和形状变化。","人教/鄂教版（2017课标） · 四年级下册 · 印刷第9–10页",'cloudWatch',1],
    ["science.weather-time-location-record","在天气观察中同时标明时间、地点和可见现象","天气描述要带时间与地点。一处短时看见阴云或感到风大，只反映那一地点那一时段，不能自动代表整个城市或整天。","人教/鄂教版（2017课标） · 二年级下册 · 印刷第5页",'cloudWatch',2],
    ["science.find-consecutive-suitable-days-in-a-local-weather-record","从逐日天气表找连续适合活动的日期，分开推测和实际安排","先读每天的图例，再检查符合条件的日期是不是挨在一起。天气合适表示有可能举办，实际哪天办还需校历、通知或活动记录。","人教/鄂教版（2022课标） · 二年级下册 · 教材印刷第 14 页",'dailyWeather'],
    ["science.compare-air-particle-mass-per-sampled-volume","用采样空气体积比较单位体积的颗粒物质量","记录该时段滤网上颗粒物的质量增量，再除以同一时段通过的空气体积。在采集效率等条件可比时，用每立方米的质量比较测点。","浙江教育出版社《科学》（2022年版课程标准修订教材） · 科学八年级下册 · 印刷第 31 页",'airFilter'],
    ["science.draw-and-check-climate-graphs","把逐月气温和降水正确绘成曲线与柱状图","横轴标月份，纵轴用摄氏度表示气温、毫米表示降水。气温用点连成曲线，降水用从零起画的同宽柱。降水最高与气温最高可以不在同月；不能从柱比线高就断定二者的物理量孰大。","义务教育科学课程标准（2022年版2025年修订） · 第四学段（七至九年级） · 课标印刷第 80 页",'weatherLine',0],
    ["science.weather-temperature-range-observed","用带时点的记录确定已测到的高低与温差","在同一地点用可比方法记录气温，可计算已记录的最高值与最低值之差。样点有限时，应写明这只是所记录时段的结果。","人教/鄂教版（2017课标） · 四年级下册 · 印刷第3–5页",'weatherLine',1],
    ["science.world-climates-and-china-monsoon-evidence","从分布图和月资料解释世界及中国气候特点","赤道附近常年较暖，部分地区全年多雨；中纬度内陆往往温差更大，地中海气候夏干冬雨。我国东部许多地区受季风影响，降水集中在暖季，北方和南方的温度、雨季等也不同；西北许多内陆地区比较干旱。具体地点还要看海拔和地图，不能把整个中国的气候概括成单一类型。","浙江教育出版社《科学》（2022年版课程标准修订教材） · 科学八年级下册 · 印刷第49-51页",'weatherLine',2]
  ],{cloudWatch,dailyWeather,airFilter,weatherLine});

  const rainTrack=q=>[
    ['跟随一个水点，改变降落后的分支。注意地表和地下的两条回程。','路面或草地接受相同降水，拖动时间。比较土中的湿痕和排水沟的流向。','改变坡面覆盖率，观察入渗和沿坡流动的水量。对照同一次降水的冲刷条件。','沿蒸发、输送、降水和回流的顺序移动。比较入海快慢，区分海洋面积与储水量。'][q]+' 图中比例是假设，省略中途损失。',
    [cycle('示意进度',65),q===1?C('地面',['铺路','草地']):q===2?R('覆盖率',0,100,60,'%',10):C('支路',['地表','地下'])],([n,k])=>{
      const runoff=q===1?k?30:90:90-.7*k,delta=q===1||q===2,f=delta?runoff/100:k?0:1;
      const route=[[46,126],[46,68],[199,67],[242,93],[242,137],[117,145],[46,137]];
      const surf=route.slice(0,4).concat([[146,115],[98,121],[46,137]]);
      const carryDot=(pts,p,c)=>{const v=Math.min(5.999,p*6),i=Math.floor(v),a=pts[i],b=pts[i+1];
        return dot(a[0]+(v-i)*(b[0]-a[0]),a[1]+(v-i)*(b[1]-a[1]),6,c,paper,2)};
      return [paperChart(delta?'同雨量 100 份':q===3?'海水约占总水量 97%':'海陆循环',delta?'径流 '+fmt(runoff)+' 份':k?'地下回流':'地表回流')+
        rect(0,39,360,119,sky,0)+sun(93,63)+rect(0,119,360,39,water,0)+
        path('M82 125L289 79L360 96V158H110Z',tea)+line(89,123,291,79,delta&&runoff>60?slate:forest,6)+
        repeat(Math.floor((1-f)*8),i=>tree(141+19*i,111-4*i,.5))+
        cloud(201,65,1.1,paper)+cloud(46,67,.77,paper)+
        curve(route.slice(0,4),deep,1.6,'4 3')+
        curve(surf.slice(3),cobalt,1+4*f)+curve(route.slice(3),forest,1+4*(1-f),'5 3')+
        arrow(46,108,46,78,deep)+arrow(92,68,156,68,deep)+
        (f?carryDot(surf,n/100,blue):'')+(f<1?carryDot(route,n/100,jade):'')+
        tag(302,138,delta?'入渗 '+fmt(100-runoff):['蒸发','输送','降水','回程'][Math.min(3,Math.floor(n/100*6))],102)+slider(0,n,0,100),
        '进度 '+n+'%。'+(delta?(q===1?k?'草地':'铺装':k+'% 覆盖')+'，模拟地表径流 '+fmt(runoff)+'、入渗 '+fmt(100-runoff)+' 份。'+(q===2?'连续裸露面越多，冲刷机会通常越大。':'蓝线到沟口，绿虚线进土。'):
          (k?'绿虚线经过地下，水也可能停留。':'蓝线沿坡回水体。')+(q===3?'约 71% 指海洋面积占比，约 97% 指海水占总水量。':''))];
    }];
  const mistSky=q=>[
    q?'微粒聚集长大，追踪何时有降水落下。假设下落路径全程为暖层或全程为冷层。':'空气冷却到水汽凝结的条件，拖动冷却进度。换到不同高度查看雾和云。',
    [cycle(q?'聚集阶段':'冷却阶段',70),C(q?'情境':'高度',q?['暖层','冷层']:['地面附近','山间'])],([n,k])=>{
      const wet=n>=40,fall=n>=65,H=q?76:k?77:122;
      return [paperChart(q?'微粒长大':'冷却示意',q?fall?k?'下雪':'降雨':'云内聚集':wet?k?'云':'雾':'水汽不可见')+
        rect(0,40,360,116,water,0)+peak(258,151,1.5)+tree(73,149)+rect(0,149,360,10,leaf,0)+
        (q||wet?fade(q?.9:n/100,cloud(157,H,1.32)+cloud(218,H,1.15)+cloud(90,H,1.2)):'')+
        (q?repeat(10,i=>{
          const x=73+18*i,y=H+(fall?(n-65)*1.88:0)+8*sin(i*103);
          return k?place(x,y,repeat(3,j=>place(0,0,line(-5,0,5,0,paper,2),1,60*j)),.3+n*.008):droplet(x,y,deep,.15+n*.005);
        }):'')+slider(0,n,0,100),
        '进度 '+n+'%。'+(q?(k?'低温层中有冰晶。':'暖层中有水滴。')+(fall?'长大到能降落。':'仍在云中聚集。'):
          (k?'山间':'地面附近')+(wet?'冷却后出现小水滴。身处其中看似雾，远处高空看作云。':'空气中仍有不可见水汽。'))+'阶段位置是示意，不是实测阈值。'];
    }];
  const rockLayers=()=>['拖动地层形成的先后进度，切换是否整体倒转。上、下只表示当前位置，记录中的先后标记为 1 至 5。',[P('已沉积',1,5,4,'层'),C('岩层',['原位','整体倒转'])],([n,k])=>
    [paperChart('相对年代',k?'已扰动':'未倒转')+
      repeat(n,j=>{const y=133-22*(k?n-1-j:j);
        return tap(0,j+1,rect(26,y,218,21,[rock,sea,tea,slate,leaf][j],1)+repeat(19,i=>oval(42+10*i,y+10+5*sin(i*97+j),2.3,1.7,slate))+words(289,y+15,'第 '+(j+1)+' 层',97));
      })+slider(0,n,1,5),
      '已形成 '+n+' 层。'+(k?'倒转后，不能直接把下方判为较老。':'未受扰动，后来的沉积覆盖在先沉积之上。')+(n===1?'仅一层，尚不能比较。':'最早的第 1 层在最'+(k?'上':'下')+'方。')]];
  const frostCrack=()=>['两块同材石样反复经历冻融，左侧缝内有水，右侧无水。比较每一轮的初始缝和现在的缝。宽度放大，仅示意一种可能结果。',[P('循环',0,6,4,'轮'),C('时点',['结冰','融化'])],([n,k])=>
    [paperChart(n+' 轮',k?'融化后':'结冰阶段')+
      repeat(2,j=>{const x=89+182*j,w=2+(j?0:2*n);
        return rect(x-66,46,132,82,rock)+repeat(20,i=>dot(x-60+i*17%120,51+i*i*13%69,2,tea))+
          curve([[x,46],[x-5,68],[x+11,91],[x,113]],j?night:k?deep:iceBlue,w)+
          dash(x,43,x,121,sand)+tag(x,146,j?'干缝':'含水缝',122);
      })+slider(0,n,0,6),
      '第 '+n+' 轮，'+(k?'冰融化后可留下更宽的缝。':'缝内的水结冰体积可增大。')+'干缝缺少这种影响，不能推论所有岩石都会同样开裂。']];
  const bendReach=()=>['同一河弯的俯视叠图。拖动时间，灰虚线为原岸，橙色为新沉积。切换有无明显冲刷。河宽变化仅为课堂示意。',[P('时点',0,6,4),C('流动条件',['变化明显','变化微弱'])],([n,k])=>{
    const d=n*(k?.6:3),bank=(r,c,w,dash='')=>curve(series(61,i=>[180+r*cos(180+i*3),151+r*.86*sin(180+i*3)]),c,w,dash);
    return [paperChart('时点 '+n,k?'微弱变化':'明显变化')+
      rect(0,38,360,119,grass,0)+bank(83+d,water,44)+bank(61+d/2,sand,1+d)+bank(105,slate,1.5,'5 3')+bank(61,slate,1.5,'5 3')+
      arrow(159,151-(83+d)*.86,196,151-(83+d)*.86,deep)+
      words(180,132,'内侧堆积',114)+words(50,67,'外侧冲刷',90)+
      slider(0,n,0,6),
      '同位置观测 '+n+'。'+(k?'岸线变化较小。':'外弯易被冲刷，内弯可能留沙。')+'要比较旧岸线与当前河岸，实际河道还受地形和来沙条件影响。'];
  }];
  const settling=q=>[q?'水流进入宽缓区，拖动颗粒出发后的进度，比较同材的粗粒、细粒落在哪里。':'沿河段追踪岸边颗粒。依次看坡面冲刷、流中搬运和低处沉积。',
    [cycle('追踪进度',65),R('流速档',1,3,2,'档')],([n,k])=>{
      const u=q?n:Math.max(0,(n-25)/.75);
      return [paperChart('粗粒与细粒','流速 '+k+' 档')+rect(0,52,360,103,water,0)+path('M0 45H40L91 119L215 137H360V155H0Z',tea)+
        repeat(3,j=>arrow(83,64+j*13,96+k*15,64+j*13,deep,1.4))+
        repeat(24,i=>{
          const j=i%2,m=q?1:Math.min(1,n/25),p=Math.min(1,u/(j?90:40)),x=37+m*47+k*(j?75:38)*p+8*sin(i*67);
          const bed=119+18*clamp((x-91)/124,0,1);
          return dot(x,(52+32*m)*(1-p)+(bed-4)*p+3*sin(i*133),j?1.8:3.8,j?deepGold:clay);
        })+slider(0,n,0,100),
        '进度 '+n+'%，流速 '+k+' 档。'+(!q&&n<25?'坡面颗粒被带离。':u<40?'颗粒仍在水中移动。':u<90?'粗粒先落，细粒继续移动。':'颗粒在下游沉积。')+'假设同材粗粒沉得较快，轨迹简化。'];
    }];
  register([
    ["science.connected-water-cycle-route","把蒸发、降水、径流和下渗连成具有分支的循环路径","水从地表可进入空气，形成云并向地面降落。落到地面的水可入渗、流进水体，也可再回到空气。循环是多条相连的路线。","教科版（2022课标） · 五年级上册 · 印刷第 120 页",'rainTrack',0],
    ["science.rainfall-grass-drain-vs-concrete","按地面入渗与管道出口追踪雨水的两条去向","部分雨水可进到土壤，另一些在地表沿低路汇入沟口。遇到不同地面和路缘时，依据雨后积水、可相连排水路线和土壤湿印判断去向。","苏教版（2022课标） · 三年级上册 · 印刷第12页",'rainTrack',1],
    ["science.soil-structure-vegetation-and-land-protection","用土壤与植被证据选择适宜种植和土地防护","土颗粒大小和团聚方式影响通气、排水及保水，适合的植物要查实际需求。覆盖植物可减弱雨滴打击和径流冲刷。土壤污染宜先控制污染源并调查用途和风险；荒漠化治理宜减轻不合理利用并恢复适地植被；坡地控蚀可保留覆盖、减少沿坡长距离集中径流。不同成因不能靠同一办法处理。","义务教育科学课程标准（2022年版2025年修订） · 第四学段（七至九年级） · 课标印刷第 80 页",'rainTrack',2],
    ["science.water-stores-and-cross-boundary-cycle","用水库份额和过程箭头解释地球上的水循环","地表约 71% 被海洋覆盖，这是面积比例。水量上绝大部分是海水，淡水只占少量，又有很大一部分在冰体或地下。海洋蒸发、水汽输送、陆地降水、地表和地下径流可连成回海的路径；水也可能先储存在陆地。总水量、淡水量和当时可用水量的分母不同。","浙江教育出版社《科学》（2022年版课程标准修订教材） · 科学八年级上册 · 印刷第146-151页",'rainTrack',3],
    ["science.fog-and-cloud-formation","用遇冷凝结解释雾和云的形成","空气中水蒸气遇冷会变成小水滴或小冰晶，看起来白白的，这就是云或雾。云在高空中形成，雾发生在地面附近的低空中；半山腰的云飘过来时，身处其中的人感觉是雾，山脚下的人看它是云。云和雾本质相同，只是形成高度不同。","人教/鄂教版（2022课标） · 六年级上册 · 印刷第42–45页",'mistSky',0],
    ["science.rain-snow-formation-and-flood-drought","从云滴增长解释雨雪并联系洪涝干旱","陆地和海洋表面的水蒸发成水蒸气，上升遇冷形成小水滴或小冰晶组成云。云中小水滴、小冰晶互相碰撞合并成大水滴或冰晶，重到空气托不住时从云中下落；气温高于 0 ℃ 时是雨，低于 0 ℃ 时是雪。持续暴雨可能引发洪涝，长期少雨可能造成干旱。","人教/鄂教版（2022课标） · 六年级上册 · 印刷第46–49页",'mistSky',1],
    ["science.layer-order-disturbance-check","用未倒转岩层的上下关系判断相对先后","在未倒转的沉积层中，新沉积通常覆盖早已有的层。若层被倾覆、开挖或重新堆置，仅凭现在谁在下方，无法保证形成先后。","教科版（2022课标） · 六年级上册 · 印刷第124、125页",'rockLayers'],
    ["science.rock-freeze-thaw-crack-model","用缝内有水与无水的模拟对照解释反复冻融可扩大裂缝","水进入裂缝后结冰时体积可增加，对周围材料产生作用。多次冻融可能让一些裂缝变宽。模型用受控对照演示机制，不代表所有岩石结果相同。","苏教版（2017课标） · 四年级下册 · 印刷第11、12页",'frostCrack'],
    ["science.river-bend-inner-outer-bank-evidence","用连续岸线与沉积记录区分河弯两侧的地形变化","在不少河流弯道，外侧容易冲刷，内侧容易堆积颗粒，但河道结构和水流会影响表现。判断具体河段，要用前后同位置的岸线和沉积记录。","人教/鄂教版（2017课标） · 六年级下册 · 印刷第15–17页",'bendReach'],
    ["science.running-water-erosion-and-landforms","用模拟冲刷解释流水侵蚀搬运和堆积","流水对地表物质有侵蚀、搬运、冲刷和堆积作用，长时间作用会形成不同地貌。黄土高原沟壑纵横与流水冲刷有关；河流上游以侵蚀为主，中游搬运和冲刷明显，下游以堆积为主。泥石流是山区暴雨等引发的挟带大量泥沙石块的特殊洪流，发现后要向两侧高处逃离，不能往下游跑。","人教/鄂教版（2022课标） · 六年级上册 · 印刷第54–57页",'settling',0],
    ["science.sediment-deposition-current-model","从水流变慢解释不同颗粒的沉积位置","在常见流水中，流速减小时水流携带颗粒的能力减弱；同种材料的较粗颗粒往往比细颗粒更早沉降。自然地形还受洪水、物质来源等影响。","人教/鄂教版（2017课标） · 六年级下册 · 印刷第15–17页",'settling',1]
  ],{rainTrack,mistSky,rockLayers,frostCrack,bendReach,settling});

  const diaryBranch=q=>[
    ['回看一周同一树枝的日记。把有空缺的记录和完整记录对照。','拖动月份，标出气温和叶片同向变化的连续区间。试试只看一天。','看同一地点几个季节的树木、动物和人的变化。切换是否只看一类线索。','对照一周里同一枝上的叶片，再看树下的落叶。能判定地上的叶子从哪来吗？'][q]+' 模拟记录。',
    [P(q===0||q===3?'日期':'月份',1,q===0||q===3?7:12,q===3?5:4,q===0||q===3?'日':'月'),
     C('范围',q===0?['全记录','漏记一天']:q===3?['树枝','枝下']:['多种线索','单一线索'])],([n,k])=>{
      const daily=q===0||q===3,m=daily?7:12,a=daily?9:n,j=daily?n-1:0,count=daily?9-j:[0,0,1,4,7,9,9,9,8,6,3,0][n-1],miss=!q&&k&&n===4;
      return [paperChart('同一棵树 · '+n+(daily?' 日':' 月'),miss?'缺测':daily?n%3?'晴':'有云':a<3||a>11?'冬季':a<6?'春季':a<9?'夏季':'秋季')+
        rect(10,40,340,106,sky,6)+rect(10,124,340,22,grass,0)+
        (miss?words(180,90,'未观察，不能推测叶片数',220):
          line(84,132,102,55,earth,6)+repeat(count,i=>{
            const x=97+(i%2?21:-23),y=57+i*7;
            return line(95,y+1,x,y,rock,2)+oval(x,y,9,5,daily||a>=9?amber:leaf);
          })+(daily?(n%3?sun(254,76):cloud(254,78))+
            (q===3&&k?repeat(n,i=>oval(65+14*i,137,6,3,amber)):tag(242,109,'枝上 '+count+' 片',121)):
            k?tag(243,86,q===1?'某一天降温':'只看树木',132):
              person(213,131,a<3||a>11?plum:orange,1.05)+
              tag(276,68,[1,3,8,14,18,24,27,26,22,13,6,2][n-1]+' ℃',78)+
              words(277,107,a>=4&&a<=9?'有虫鸣':'未闻虫鸣',116)))+
        repeat(m,i=>tap(0,i+1,words(31+298*i/(m-1),161,i+1,22,n===i+1?rose:ink,13)))+slider(0,n,1,m),
        n+(daily?' 日':' 月')+'。'+(miss?'未观察，不能把空白写作零。':daily?q===3&&k?'地面有 '+n+' 片叶，不能判定来自同一枝。':(n%3?'晴，':'有云，')+'固定枝条还有 '+count+' 片叶。'+(q===0&&k?'第 4 日缺测。':''):
          k?'单条线索不能判定整个季节。':'看连续月份，比较树叶、气温和虫鸣，判读这个地点的季节变化。')];
    }];
  const sampleSea=()=>['模拟从等可能面积单元取样。改变样本量或记录组，比较海洋比例与约 71% 的差别。不把平面投影面积当球面面积。',[P('样本量',10,100,40,'次',10),C('记录',['甲','乙','丙'])],([n,k])=>{
    const record=series(100,i=>((i*71+29*k+17*i*i)%103)<73),c=record.slice(0,n).filter(Boolean).length;
    return [paperChart('海洋样本 '+c,fmt(100*c/n,1)+'%')+
      repeat(100,j=>dot(41+11*(j%10),48+11*Math.floor(j/10),5,j>=n?fog:record[j]?blue:leaf))+
      ledgers(176,65,[['海洋',c,blue,n],['陆地',n-c,leaf,n]],160,'次',52)+slider(0,n,10,100),
      '记录'+label(k)+'，'+n+' 次中海洋 '+c+' 次，约 '+fmt(100*c/n,1)+'%。较 71% 相差 '+fmt(abs(100*c/n-71),1)+' 个百分点，样本波动并不保证逐步变小。'];
  }];
  const partitions=q=>[
    ['在 16 格假想土地中，调节被占用的格数。核对可长植物的土地还剩多少。','把一张代表地表的纸分成四块，取一块作陆地。每次只对上次留下的部分再取一半。','缩小分母。对比同一批冰雪占全部水和占淡水的比例。','把一千份水按类别展开。对比水量和较容易取用的那一部分。'][q]+' 比例仅作教学演示。',
    [q<2?P(q?'再折':'占用',0,q?3:16,q?1:5,q?'次':'格'):P('淡水中的冰雪',10,24,20,'份'),C('观察',q<2?['整体','留下部分']:['全部水','只看淡水'])],([n,k])=>{
      const land=q<2,z=q===0?16-n:q===1?8/(2**n):n,D=q===0?16:q===1?32:k?30:1000;
      return [paperChart(land?'留下 '+z+' 格':'冰雪 '+n+' 份',z+' / '+D)+
        (land?repeat(D,i=>{
          const x=42+35*(i%8),y=50+26*Math.floor(i/8);
          return tap(0,q?n===3?0:n+1:16-i,rect(x,y,32,24,i<z?leaf:k?fog:q&&i>=8?water:rock,2)+(i<z?tree(x+16,y+22,.54):''));
        })+(q?'':words(178,132,k?'只看保留区':'褐色是占用区',170)):
          ledgers(41,64,[['冰雪',z,deep,D],['其他淡水',30-n,teal,D],...k?[]:[['海水',970,cobalt,D]]],278,'份'))+
        slider(0,n,land?0:10,[16,3,24,24][q]),
        land?(k?'只看绿色保留部分。':'查看整个模型。')+(q?'起初用 8 格代表陆地，再折 '+n+' 次，留下 '+z+' 格。':'16 格占用 '+n+' 格，余 '+z+' 格。'):
          '冰雪 '+n+' 份在'+(k?'淡水 30 份':'全部水 1000 份')+'中占 '+fmt(n*100/D,1)+'%。其余淡水也未必都容易利用。'];
    }];
  register([
    ["science.natural-diary-dated-observation","用日期和天气串起同一对象的自然日记","自然日记要记日期、天气、植物新变化和动物新变化，并尽量固定同一株植物或同一地点。连续记录才能看出变化；漏记的日期要注明未观察，不能凭想象补写。一天的气温变化不能代表季节变化，要结合多天气温和动植物线索判断。竺可桢坚持记录 38 年，说明长期连续记录能积累可比较的资料。","人教/鄂教版（2022课标） · 二年级下册 · 印刷第10–12页",'diaryBranch',0],
    ["science.season-from-several-local-records","用同地点多条逐月记录判断季节有没有变化","同一个地点随季节会出现一段时间的天气与生物变化。一次突然变冷或一株植物落叶，只记录了局部情况；比较连续月份的几种迹象更合适。","人教/鄂教版（2022课标） · 二年级下册 · 印刷第24–28页",'diaryBranch',1],
    ["science.seasonal-changes-plants-animals-people","用四季记录说明动植物和人的变化","春季发芽开花、冰雪融化、春雨和春耕，夏季生长旺盛，秋季叶黄果熟，冬季落叶或休眠；动物活动和人的衣着也随季节变化。判断季节要看同一地点多天的气温和多种动植物线索，不同植株反应有先后，不能凭一天冷暖或一种花断定。","人教/鄂教版（2022课标） · 二年级下册 · 印刷第24–28页",'diaryBranch',2],
    ["science.small-seasonal-leaf-fall-absence","用固定树枝记录落叶前后的变化","追踪校园同一枝条，分日期记叶片还在、数量减少或缺测。枝下看见叶片只表示地上有落叶，可能来自多棵树。","人教/鄂教版（2017课标） · 二年级下册 · 印刷第22页",'diaryBranch',3],
    ["science.ocean-land-distribution-estimate","用统计估测地球表面海洋和陆地的比例","地球表面海洋和陆地分布不均，海洋约占 71%，陆地约占 29%。把地球仪向上抛接 100 次，统计拇指落在海洋和陆地的次数，可以估计海陆比例；次数越多，估计越稳定。平面地图经过投影会变形，不能直接用来比较球面面积。","人教/鄂教版（2022课标） · 四年级上册 · 印刷第59–64页",'sampleSea'],
    ["science.soil-resource-limits-and-protection","用比例和填埋观察说明土壤资源的珍贵","土壤支持植物生长、储存雨水、过滤吸附杂质，也为动植物提供栖息地。地球上能被人类利用的土壤只占地球表面很小部分，形成慢、数量有限，是珍贵资源。垃圾填埋、污水、建设用地、农药和过度放牧会破坏土壤；垃圾分类、植树、清扫和合理用药能保护土壤。","人教/鄂教版（2022课标） · 三年级下册 · 印刷第48–51页",'partitions',0],
    ["science.track-the-changing-whole-in-a-land-resource-paper-model","读出可利用土壤模型每次取哪一部分","原纸代表地球表面。第一次留下的陆地纸片成为下一次分割的对象。模型给出简化比例，具体地点的土地条件仍需调查。","人教/鄂教版（2022课标） · 三年级下册 · 印刷第 49 页",'partitions',1],
    ["science.volume-saltwater-freshwater-subsets","用整体与部分关系解释有水不等于容易利用的淡水多","地球的水分布中海水占很大部分，淡水又有不同储存形式。比较比例前先问分母是地球总水量，还是只考虑淡水。","人教/鄂教版（2022课标） · 六年级上册 · 印刷第66–70页",'partitions',2],
    ["science.water-resources-and-conservation","从水体类型和淡水比例说明节水意义","地球上的水体包括海洋、河流、湖泊、冰川、地下水、大气水等，海洋是最大的水体。海水含盐不能直接饮用；淡水只占地球水量很少部分，其中大部分又以固态冰川形式存在，人类容易利用的淡水更少。一水多用、修理滴漏、使用节水器具和减少污染都有助于节约和保护水资源。","人教/鄂教版（2022课标） · 四年级上册 · 印刷第59–64页",'partitions',3]
  ],{diaryBranch,sampleSea,partitions});

  // Particle symbols represent equal portions, not the size or true spacing
  // of molecules. These displays use simplified classroom records.
  const compression=q=>[
    ['改变活塞刻度，对照开口和封口。小点代表留下的空气份数。','软袋截面积固定、外压不变，比较升温和补气都让袋子变大时，袋内份数有没有改变。','同样推进条件下比较水和空气。封闭气体近似等温，压强比用初体积与现体积之比估算。'][q],
    [P(q===1?'体积增加':'向内推',0,q===1?4:6,3,'份'),C('条件',q===0?['封闭','开口']:q===1?['仅升温','仅补气']:['空气','水'])],([n,k])=>{
      const f=q===1?12+n:q===2&&k?12:12-n,x=46+17*f,N=k&&q!==2?f:12;
      return [paperChart('体积 '+f+' 份',q===2&&!k?'压强比 '+fmt(12/f):'保留 '+N+' 份')+
        rect(46,60,f*17,71,q===2&&k?water:paper,2,slate,2)+
        repeat(N*(q===2&&k?6:2),j=>dot(51+((j*73)%97)/97*(17*f-10),67+(j*29)%55,3.4,q===1&&!k?hot:blue))+
        (q===1?drag(0,rect(x-6,56,12,80,teal)+pin(x,96),17):line(x,95,310,95,slate,8)+drag(0,rect(x-8,60,16,71,teal)+pin(x,95),q===2&&k?-1:-17))+
        (q===0&&k&&n?arrow(44,95,10,95,hot):'')+
        words(178,151,q===1?k?'补入空气':'原有空气膨胀':q===0?k?'空气可逸出':'份数不变':k?'水不易压缩':'间距缩小',250)+slider(0,n,0,q===1?4:6),
        '条件变化 '+n+' 档，'+(q===1?'体积由 12 增至 '+f+' 份，'+(k?'因补气增加 '+n+' 份。':'封口升温，仍有 12 份空气。'):
          q===2&&k?'水在本刻度下仍约 12 份，点只表示排列紧密。':
            '空间由 12 变为 '+f+' 份。'+(q===0&&k?'开口，留下 '+N+' 份空气。':'封闭，份数不变，平均间距缩小或保持。'))];
    }];
  const composition=q=>['干空气体积按约 78% 氮、21% 氧、1% 其他气体估算。换样本量，再点选格子查成分。',[P('空气体积',100,1000,500,'mL',100),C('跟踪',['氮气','氧气','其他'],q)],([v,k])=>{
    const p=[78,21,1][k],name=['氮气','氧气','其他'][k];
    return [paperChart(v+' mL 空气',name+' '+p+'%')+
      repeat(100,i=>{
        const j=i<78?0:i<99?1:2;
        return tap(1,j,rect(35+12*(i%10),41+12*Math.floor(i/10),10,10,[teal,amber,plum][j],2,k===j?navy:'none'));
      })+ledgers(179,56,[['氮',.78*v,teal,v],['氧',.21*v,amber,v],['其他',.01*v,plum,v]],156,'mL')+slider(0,v,100,1000),
      v+' mL 中，'+name+'约 '+fmt(v*p/100)+' mL。'+(q?'用总体积乘体积分数。':['氮气比例最大。','呼吸利用其中的氧气。','包括二氧化碳等，不能全算作一种气体。'][k])];
  }];
  const hiddenLoad=()=>['两只密封盒大小相同、空盒各 20 g。改变乙盒里装的材料份数，再查看内部，比较合计质量。',[P('乙盒份数',1,6,4,'份'),C('观察',['只看外形','透视'])],([n,k])=>
    [paperChart('相同外形',n===3?'等重':n<3?'甲重':'乙重')+
      repeat(2,j=>{
        const x=44+170*j,m=j?n:3;
        return rect(x,49,103,71,k?paper:sea,4,navy,2)+(k?repeat(m,i=>rect(x+9+i%3*29,88-29*Math.floor(i/3),25,25,clay)):words(x+51,89,label(j),45))+
          tag(x+51,145,20+10*m+' g',120);
      })+slider(0,n,1,6),'乙盒 '+n+' 份，每份 10 g，连盒 '+(20+10*n)+' g。甲盒 50 g。'+(k?'内部份数决定这里的质量差别。':'仅凭外形看不出装入多少。')]];
  const pour=q=>[
    ['同一液面高度下改变右杯宽度。用左杯的同一分度比较体积。','改变水量。对照上方空气占的位置，再改变杯形。','将同样多的水倒入两种宽度的容器，比较液面与原来的刻度。','从左杯向右杯倒水，再把右杯换成更宽的。假设不洒出。'][q]+' 方杯前后一样深。',
    [P(q===0?'液面高度':q===3?'倒出':'水量',q===3?0:1,8,5,'格'),R('右杯宽',5,10,8,'格')],([n,k])=>{
      const a=q===3?8-n:n,b=q===0?n*k/5:n;
      return [paperChart(q===0?'液面等高':'方杯比较','右宽 '+k+' 格')+
        repeat(2,j=>{
          const w=13*(j?k:5),x=(j?264:93)-w/2,v=j?b:a,f=5*v/(j?k:5)/8;
          return vessel(x,44,w,84,f)+
            (q===1?repeat(14,i=>dot(x+12+i*29%(w-18),128-84*f-(2+i*13%74)*(1-f),2*(1-f),slate)):'')+
            tag(x+w/2,148,q===0?fmt(5*v)+' 份':v+' 格水',130);
        })+slider(0,n,q===3?0:1,8),
        q===0?'液面高 '+n+' 格。左宽 5，右宽 '+k+'，同深时体积分别为 '+5*n+'、'+n*k+' 份。':
          '左杯 '+a+' 格水，右杯 '+b+' 格水。右杯宽 '+k+' 格。'+(q===1?'小点标记未被水占据的空间。':q===3?'两杯合计仍为 8 格水。':'水量相同，液面还与杯宽有关。')];
    }];
  register([
    ["science.air-compress-syringe-trapped","用封口条件和活塞移动说明空气可压缩","堵住不带针头的注射器口后，推动活塞会使同一团空气占的体积变小。只要密封有效，体积变小不表示空气跑掉。","人教/鄂教版（2017课标） · 三年级下册 · 印刷第33页",'compression',0],
    ["science.air-thermal-expansion-flex-boundary","用可动边界区分空气升温膨胀与从外面添入空气","同一份空气在有可动边界的装置里受热，通常能占据更大空间。演示只看给定记录，封口无泄漏可以控制空气不会从外面添入。","人教/鄂教版（2017课标） · 四年级上册 · 印刷第 29 页",'compression',1],
    ["science.explain-different-compression-by-mean-particle-spacing","由水和空气的压缩记录推断粒子间隙","空气和水都由粒子构成。受压时气体的粒子更有空间靠近，液体的粒子原本靠得较近。密闭样品体积改变时，不能将体积刻度当作粒子的数量或直径。","浙江教育出版社《科学》（2022年版课程标准修订教材） · 科学七年级下册 · 印刷第56页",'compression',2],
    ["science.air-is-mixture-role-by-example","用组成和用途区分空气中的几种气体","空气中含氮气、氧气和少量二氧化碳等。人和许多动物进行呼吸需要氧；绿色植物在有光等条件时可利用二氧化碳和水制造有机物。空气不是纯氧，这些气体在不同过程中承担不同作用。","人教/鄂教版（2022课标） · 五年级上册 · 印刷第26–29页",'composition',0],
    ["science.apply-dry-air-volume-fractions","按干燥空气体积份额计算气体量","各组分的体积分数均以相同条件下的整份干空气为分母。","浙江教育出版社《科学》（2022年版课程标准修订教材） · 科学八年级下册 · 印刷第3页",'composition',1],
    ["science.balance-compare-identical-volume","用相同外形的样品检验大小不能单独决定质量","两个物体即使外形一样大，填充物、材料或空心部分不同，也可有不同质量。比较应核对其外形尺寸并分别测量质量。","苏教版（2022课标） · 五年级上册 · 印刷第44页",'hiddenLoad'],
    ["science.compare-liquid-volume-level","用带分度容器比较液体体积","瓶身有宽有窄，液面高度不能直接跨容器比较。量筒水平放置，读清单位和每小格的量，读水面时视线与凹液面的最低处齐平。","人教/鄂教版（2022课标） · 三年级上册 · 印刷第26–28页",'pour',0],
    ["science.compare-water-and-air-properties","比较水和空气的可见特点与空间表现","水和空气都没有颜色、没有气味、没有味道，都能流动，没有确定的形状。水通常看得见、摸得着，空气通常看不见、摸不着。空气会流动、占据空间；气味能提供安全信息，例如燃气味提示可能泄漏，应立即告诉大人。","人教/鄂教版（2022课标） · 二年级上册 · 印刷第27–28页",'pour',1],
    ["science.liquid-flow-shape-and-volume","归纳液体特征并用同一量具比较体积","水、油、洗手液都能流动，没有确定形状，有确定体积和质量；静止时液面一般保持水平。容器形状不同时，液面高低不能直接比较多少，要倒入同一量筒或量杯测量；读数时视线与凹液面最低处相平，单位是毫升。","人教/鄂教版（2022课标） · 三年级上册 · 印刷第26–28页",'pour',2],
    ["science.water-flow-and-no-fixed-shape","从流动和容器变化说明水没有固定形状","水会从高处流向低处，装在什么形状的容器里就呈现什么形状，没有确定的形状。水位高低还受容器粗细影响，不能只凭两个不同杯子的水面高低比较水的多少；要比较水量需用同样量杯或看刻度。","人教/鄂教版（2022课标） · 二年级上册 · 印刷第18–22页",'pour',3]
  ],{compression,composition,hiddenLoad,pour});

  const kettle=q=>[q?'沿时间轴读温度记录。把偶尔小泡和持续上升的大泡同温度趋势一起比较。':'常压下纯水升温。改变净供热量，记录什么时候气泡能持续到水面。模拟常压沸腾。' ,
    [P('时刻',0,60,35,'s'),R('净功率',70,140,105,'W',7)],([t,p])=>{
      const T=x=>Math.min(100,80+x*p/210),b=T(t)===100;
      return [paperChart('水温 / ℃',fmt(T(t),1)+' ℃')+plot(0,60,80,105,t,T,{unit:'s',knots:[0,4200/p,60]})+
        vessel(247,49,70,93,.79)+repeat(b?13:3,i=>dot(258+i*19%48,b?137-(i*13+t*4)%66:131+i*3,b?2+(i*13+t*4)%66/17:1.8,paper,deep,1))+
        rect(248,146,70,7,hot)+slider(0,t,0,60),
        t+' s，净功率 '+p+' W，50 g 水样比热容按 4.2 J/(g·℃)。水温约 '+fmt(T(t),1)+' ℃。'+(b?'内部和表面持续汽化，继续供热，温度近似不变。':q?'底部小泡不能单独证明沸腾。':'水温还在升高。')];
    },'核查气泡和温度'];
  const iceWater=q=>[
    ['常压下纯水从 4℃ 开始冷却。追踪冰水共存的温度，再看水位。','观察标记线。比较结冰前和结冰后的空间，保持容器和水量不变。','分别播放融冰和结冰，注意固液共存时温度会怎样。'][q]+' 体积变化示意不计热胀冷缩，进度不代表等时段。',
    [cycle('变化阶段',55),q===2?C('方向',['结冰','融化']):R('初始水量',40,80,60,'mL',10)],([n,k])=>{
      const a=q===2&&k?100-n:n,f=clamp((a-20)/60,0,1),T=a<20?4-a*.2:a>80?(80-a)*.2:0,v=q===2?70:k;
      return [paperChart(q===2&&k?'融冰':'水结冰',fmt(T,1)+' ℃')+
        vessel(48,48,107,103,v*(1-f)/100)+rect(50,151-v*1.03*(1+.09*f),103,v*1.03*1.09*f,iceBlue,1,f?deep:'none')+
        dash(29,151-v*1.03,176,151-v*1.03,clay)+
        ledgers(185,67,[['液态',100-100*f,blue,100],['固态',100*f,teal,100]],156,'%',51)+slider(0,n,0,100),
        '进度 '+n+'%。'+(q===2&&k?'从冰开始。':'初始水 '+v+' mL。')+'当前 '+fmt(T,1)+' ℃，'+(f===0?'液态':f===1?'固态':'冰水共存')+'。按全部结冰时体积约增 9% 示意，质量不变。'];
    }];
  const dewdrop=q=>[
    ['两块表面接触同一湿空气。调节右侧温度，与左侧较暖的表面对照。','表面逐步变冷。比较湿度条件对凝结或凝华的影响。','模拟湿空气进入不同温度环境，白色小点代表水滴，不可见水汽没有颜色。'][q]+' 设课堂样本在 8 ℃ 以下易形成可见水珠，零下只示意直接凝华。',
    [P('温度',q===1?-10:1,22,6,'℃'),C('水汽',['较多','很少'])],([t,k])=>{
      const n=k||t>=8?0:12-t;
      return [paperChart(t+' ℃',!n?'没有可见变化':t<0?'霜':'水滴')+
        (q===2?cloud(171,87,2.8,n?paper:ice)+arrow(58,97,111,97,teal):
          repeat(2,j=>rect(25+j*171,58,138,61,j?water:peach,8,sea)))+
        repeat(n,i=>{const x=(q===2?130:209)+i*19%106,y=72+i*19%41;
          return t<0?place(x,y,repeat(3,j=>place(0,0,line(-5,0,5,0,paper,2),1,j*60))):droplet(x,y,blue,.52);
        })+tag(90,143,q===2?'空气进入':'暖面 22 ℃',128)+tag(267,143,k?'很干':'较湿',123)+slider(0,t,q===1?-10:1,22),
        '环境 '+t+' ℃，'+(k?'水汽很少。':'水汽较多。')+(!n?'在此模型中没有可见水滴或霜。':t<0?'直接由水汽凝华成小冰晶。':q===2?'可见白雾由小水滴组成。':'水汽遇冷凝结为液滴。')+'阈值取决于湿度，不是固定常数。'];
    }];
  const drying=q=>[q?'两条布起始含水相同。只改变乙的一项条件，比较剩余水量。':'同样的湿布在两种边界内。密闭盒中的总水量包含布上和空气里的水。对照敞开组。' ,
    [cycle('经过阶段',55),C('乙条件',q?['折起','铺开','加风','升温']:['密闭','敞开'])],([t,k])=>{
      const a=Math.max(0,100-t),b=q?Math.max(0,100-t*[.5,1,1.5,1.25][k]):k?a:Math.max(85,100-t);
      return [paperChart('起始各 100 份',q?['折起','铺开','加风','升温'][k]:k?'敞开':'密闭')+
        repeat(2,i=>{
          const x=30+i*170,v=i?b:a;
          return (!q&&i&&!k?rect(x-5,41,145,88,glass,5,slate):'')+rect(x,99,q&&i&&!k?66:130,23,tea,4)+
            rect(x,99,(q&&i&&!k?66:130)*v/100,23,blue,4)+repeat(Math.ceil((100-v)/8),j=>dot(x+8+j*19%110,54+j*17%37,2.5,deep))+
            tag(x+65,148,label(i)+' 余 '+fmt(v),125);
        })+slider(0,t,0,100),
        '示意进度 '+t+'%，乙'+(q?['折起','铺开','加风','升温'][k]:k?'敞开':'密闭')+'。布上甲余 '+a+'、乙余 '+fmt(b)+' 份。'+(q?'示意变化趋势，不用作真实干燥时间。':'水离开布后进入周围空气，密闭组中总量不变。')];
    }];
  register([
    ["science.boiling-temperature-and-state-change","从气泡和温度记录认识水的沸腾与沸点","给水加热时，水温先上升；当水中出现大量气泡、气泡上升变大、水面剧烈翻腾时，水沸腾了。一般情况下水在 100 ℃ 沸腾，这个温度叫沸点；沸腾时继续吸热，温度基本不变，水量逐渐减少。看到的“白汽”是水蒸气遇冷凝结成的小水滴，水蒸气本身看不见。气压越低，沸点越低。","人教/鄂教版（2022课标） · 四年级上册 · 印刷第51–54页",'kettle',0],
    ["science.water-boiling-plateau-evidence","用气泡分布和温度记录辨认沸腾","在外界气压比较稳定时，水沸腾会有大量气泡在内部形成并上升；持续供热时，液体温度可在一段时间内近似保持。","人教/鄂教版（2022课标） · 四年级上册 · 印刷第51–54页",'kettle',1],
    ["science.freezing-point-and-volume-change","用温度和水位记录认识水的冰点与结冰膨胀","水结冰时的温度叫冰点，一般情况下是 0 ℃。水结冰过程中会放热，但温度基本保持在 0 ℃ 左右。结冰后体积变大，所以冰能浮在水面上；冰层像盖子一样起隔热作用，使水下不易完全冻结。用碎冰加食盐可制造低于 0 ℃ 的环境，加快试管中的水结冰。","人教/鄂教版（2022课标） · 四年级上册 · 印刷第55–58页",'iceWater',0],
    ["science.freezing-water-expands-space","借刻度或容器位置证据判断水结冰时体积可变大","在普通条件下，水结冰通常体积增加。若始终没有物质进出，体积变化不等于水和冰的总质量增加。","人教/鄂教版（2017课标） · 四年级上册 · 印刷第39页",'iceWater',1],
    ["science.water-freezing-melting-state","按温度变化辨认冻冰和融冰的方向","水冷却可凝固成冰，冰吸收热可融化为液态水。判断变化的名称时，先看变化前后的状态和材料从哪里来。","教科版（2022课标） · 三年级上册 · 印刷第40、42、43、44页",'iceWater',2],
    ["science.condensation-on-cold-surface","用冷热表面对比说明水蒸气遇冷凝结","水蒸气遇冷会变成小水珠，这种现象叫凝结。热水杯上盖冷玻璃片，杯内水蒸气碰到冷玻璃凝结成水珠；热玻璃片温度较高，水珠少。冷饮杯外壁和冬天窗玻璃内侧的水珠，都来自空气中的水蒸气遇冷，而不是杯内或室外直接渗水。","人教/鄂教版（2022课标） · 四年级上册 · 印刷第46–50页",'dewdrop',0],
    ["science.dew-and-frost-formation","比较露和霜形成时的水汽与温度条件","露一般出现在晴朗少云、夜间地面物体降温的清晨，是空气中的水蒸气遇冷凝结成的小水滴。霜出现在寒冷天气，是水蒸气直接凝华成的小冰晶。二者都需要水蒸气遇冷，但露形成时温度高于 0 ℃，霜形成时温度低于 0 ℃，出现的季节和天气条件也不同。","人教/鄂教版（2022课标） · 六年级上册 · 印刷第50–53页",'dewdrop',1],
    ["science.water-cycle-condensation","用冷凝解释小水滴的形成","空气里的水蒸气遇冷时，在合适条件下可凝成很小的液滴。可见的水雾或云常含许多并聚的小液滴。","人教/鄂教版（2022课标） · 四年级上册 · 印刷第46–50页",'dewdrop',2],
    ["science.evaporation-air-and-sealed-control","用敞开与密封对照判断水蒸发进入空气","常温下液态的水会慢慢变成水蒸气散发到空气中，这种现象叫蒸发。水蒸气通常无色透明，肉眼看不见。把湿布敞开放在空气中会变干，密封在袋中则不易散发；袋内水蒸气遇冷还会凝结成小水珠。用敞开与密封对照，可以排除“水凭空消失”的想法。","人教/鄂教版（2022课标） · 四年级上册 · 印刷第46–50页",'drying',0],
    ["science.evaporation-surface-wind","用水面、风和温度解释晒干时间","一定条件下，铺开湿物品增大蒸发面积，流动空气能带走近表面的湿空气，较高温度也常使蒸发较快。","人教/鄂教版（2017课标） · 六年级上册 · 印刷第28页",'drying',1]
  ],{kettle,iceWater,dewdrop,drying});

  const saltWater=q=>[
    ['模拟蒸发池。水越来越少，追踪晶体何时开始出现。','杯里盐粒看不见以后，能再找到盐吗？改变放入的量，拖动蒸发进度。','假设已经分散均匀。对比去水后的盐和没有加盐的对照，留意蒸发前后。','设某物质在固定温度下每 100 g 水最多溶 30 g。先算限度，再判断还可溶多少。','同一杯均匀盐水上下取等量样品，假设每四份水最多溶一份盐。拖动去水比例，比较留下的盐。','给两杯同量的水各加同样多的盐。用已知限度的两种模型检查什么时候会出现残留。'][q]+
      (q<=2?' 理想化示例，按每五份水最多容纳一份盐计算。':''),
    [q===3?P('加入',0,40,12,'g'):q===5?P('每杯',1,8,4,'勺'):P('去水比例',0,100,60,'%',5),
      q===3?R('水质量',50,100,50,'g',10):q===5?R('乙杯限度',2,7,5,'勺'):q===4?R('盐质量分数',5,20,10,'%',5):R('原有盐',1,4,3,'份')],([n,k])=>{
      const dose=q===3||q===5,waterLeft=dose?k:(q===4?20-k/5:20)*(100-n)/100,m=dose?n:q===4?k/5:k,max=q===3?.3*k:waterLeft/(q===4?4:5),p=Math.min(m,max);
      const crystal=(x,f,u)=>{
        const d=Math.max(0,u);
        return vessel(x,48,101,83,f,water)+repeat(Math.ceil(d*4-1e-8),i=>rect(x+9+i%12*7,123-Math.floor(i/12)*6,5,5,paper,1,slate));
      };
      return [paperChart(dose?'加入 '+n+(q===3?' g':' 勺'):'去水 '+n+'%',q===5?'乙限 '+k+' 勺':q===3?m>=max?'饱和':'未饱和':q===4?'同量取样':q===2?'空白对照':m>max?'出现晶体':'全部溶解')+
        crystal(42,q===3?k/110:q===5?.8:waterLeft/22,q===5?n-3:m-p)+
        (q===5||q===4||q===2?crystal(212,q===5?.8:waterLeft/22,q===5?n-k:q===4?m-p:0)+
          words(92,150,q===5?'甲余 '+Math.max(n-3,0)+' 勺':q===4?'上层':'有盐',129)+words(261,150,q===5?'乙余 '+Math.max(n-k,0)+' 勺':q===4?'下层':'纯水',130):
          ledgers(173,59,[['溶解',p,blue,Math.max(4,m)],['固体',m-p,clay,Math.max(4,m)]],164,q===3?'g':'份',55))+
        slider(0,n,q===5?1:0,q===3?40:q===5?8:100),
        q===5?'加入 '+n+' 勺，甲限 3、乙限 '+k+' 勺，残留 '+Math.max(0,n-3)+' 和 '+Math.max(0,n-k)+' 勺。量水和量勺应相同。':
          q===3?k+' g 水的限度 '+fmt(max)+' g。共加 '+n+' g，已溶 '+fmt(p)+' g，还可溶 '+fmt(max-p)+' g。':
            q===4?'上、下层各取 20 g，盐占 '+k+'%。去水 '+n+'% 后两份各含盐 '+fmt(m)+' g，全部去水时留下的质量一样。':
              '去水 '+n+'%，剩水 '+fmt(waterLeft)+' 份。盐共 '+m+' 份，仍溶解 '+fmt(p)+' 份，析出 '+fmt(m-p)+' 份。'+(q===2?'纯水对照不留下盐。':'晶粒只示意固体出现。')];
    }];
  const suspended=q=>[
    ['对照刚搅动和静置后的情况，区分颗粒消失与下沉。','选定一种分散物，拖动时间，检验静置后的稳定性。','换一杯水做对照，观察油滴暂时散开后怎样聚回上面。','两杯水各加一种材料。调节时间，查看杯底与液面。'][q]+' 只比较课堂示例，蓝色代表水。',
    [cycle('静置进度',45),C('观察乙杯',['少量糖','沙粒','油滴'],[1,2,2,1][q])],([n,k])=>{
      const m=n/100;
      return [paperChart('静置 '+n+'%',['少量糖','沙粒','油滴'][k])+
        repeat(2,j=>{
          const x=41+167*j,a=j?k:0;
          return vessel(x,46,108,87,.87)+
            (a===2?rect(x+2,57,104,14*m,amber,1):'')+
            repeat(22,i=>{
              const v=64+i*23%62,X=x+11+i*17%88;
              return a?dot(X,a===1?v+(128-i%3*2-v)*m:v+(61-v)*m,a===1?2.3:3.7*(1-m),a===1?rock:amber):
                fade(Math.max(0,1-5*m),rect(X,v,4,4,paper,1,sea));
            })+tag(x+54,150,j?'乙':'甲 · 糖',112);
        })+slider(0,n,0,100),
        '静置进度 '+n+'%。乙杯加入'+['少量糖','沙粒','油滴'][k]+'。'+['少量糖在水里溶解，颗粒不再可见。','沙粒可沉底，和甲的均匀溶液不同。','油滴会聚合上浮，重新出现分界。'][k]];
    }];
  const screen=q=>[
    ['改变过滤进度和网孔，核对哪些颗粒被留下。即使看起来变清，也不能断定所有成分都已去掉。','模拟泥沙和可溶物混合物。改变孔径，看哪些物质随液体通过。','先追踪过滤，再切换到去水后的残留，核查可溶物在何处。','两个粒径分别是 2 和 6 格，假设只有严格小于网孔才能落下。调孔径试分离。'][q]+' 粒子符号只表示相对大小。',
    [P('网孔',1,7,4,'格'),R('进度',0,100,75,'%'),...q===2?[C('滤液',['原样','去水后'])]:[]],([n,t,k])=>{
      const v=t/100;
      return [paperChart('孔径 '+n+' 格',q===3?n<=2?'都留下':n>6?'都通过':'只过细粒':k?'去水后':'分离过程')+
        vessel(62,48,232,104,q===3||k?0:.43)+
        repeat(18,i=>line(65+i*12,92,65+i*12+12-n,92,slate,3))+
        repeat(18,i=>{
          const size=q===3?i%2?6:2:i%2?6:.25,x=71+i*12,y=59+i*7%21,pass=size<n;
          return dot(x,pass?y+v*((k?145:124+i%4*5)-y):Math.min(88-size/2,y+80*v),size===6?4:2,size===6?rock:q===3?amber:blue);
        })+slider(0,n,1,7),
        '孔径 '+n+' 格，进度 '+t+'%。'+(q===3?'细粒'+(n>2?'能过':'留下')+'，粗粒'+(n>6?'能过。':'留下。'):
          '图中蓝点表示可溶成分，能随水通过。'+(n<=6?'棕色颗粒被拦下。':'孔太大，棕色颗粒也能过。')+(k?'去水后可溶成分仍留下。':''))];
    }];
  const liquidTube=()=>['同一份水处于普通室温范围。标记 20 ℃ 液面，改变水温再次比较。窄管将液面位移放大，示意刻度不表示精确体积。',[P('水温',10,40,30,'℃'),C('管径',['较细','较粗'])],([t,k])=>{
    const w=k?24:12,H=96-(t-20)*(k?1:2);
    return [paperChart(t+' ℃',t===20?'回到标线':t>20?'上升':'下降')+
      rect(130,113,96,43,water,10,deep)+rect(178-w/2,44,w,74,paper,0,deep)+rect(179-w/2,H,w-2,124-H,water,0)+
      dash(86,96,268,96,hot)+words(72,88,'20 ℃',74)+drag(0,pin(178,H),k?-1:-2,true)+slider(0,t,10,40),
      '当前 '+t+' ℃，管径'+(k?'较粗':'较细')+'。'+(t===20?'液面回到初始标线。':t>20?'同一份水受热膨胀，液面上升。':'同一份水冷却收缩，液面下降。')];
  }];
  register([
    ["science.crystallization-and-salt-sources","用蒸发结晶析出食盐并了解盐的来源","盐水中的水蒸发后，溶解的食盐以晶体状态析出，这叫析出。加热浓盐水要戴护目镜、用外焰、慢慢搅拌，不碰发热的蒸发皿。海盐来自海水，池盐来自咸水湖，岩盐来自地下盐层，井盐来自深井盐水；其他可溶固体也可能通过蒸发析出。","人教/鄂教版（2022课标） · 三年级下册 · 印刷第6–8页",'saltWater',0],
    ["science.dissolve-vs-disappear","用回收证据解释溶解","食盐能分散在水里形成溶液。肉眼看不到原来的颗粒，不等于盐已经消失。","人教/鄂教版（2022课标） · 三年级下册 · 印刷第2–5页",'saltWater',1],
    ["science.dissolving-recovery-and-separation","用蒸发回收和静置分层检验溶解","盐水中的水蒸发后，盐会重新形成晶体，说明盐还溶在水里，没有消失。油搅拌后暂时分散，静置又和水明显分层，说明没有均匀稳定地溶解。盐水、糖水和白醋能与水均匀混合，食用油难溶于水；沙子最难溶解。","人教/鄂教版（2022课标） · 二年级上册 · 印刷第23–26页",'saltWater',2],
    ["science.distinguish-saturation-from-mass-concentration","按溶解限度与实际含量分别判断浓稀和饱和","先固定溶剂质量与温度，用已溶质量判是否到限度，用质量分数比较浓稀。","浙江教育出版社《科学》（2022年版课程标准修订教材） · 科学八年级上册 · 印刷第157页",'saltWater',3],
    ["science.identify-solute-and-solvent-through-sampling","用分层取样和析晶记录解释溶液","均匀稳定溶液中任意等质量样品的组成相同，析晶后需再看母液。","浙江教育出版社《科学》（2022年版课程标准修订教材） · 科学八年级上册 · 印刷第153页",'saltWater',4],
    ["science.solubility-limit-and-fair-test","测量一定量水的溶解限度并做公平对照","一定条件下，一定量的水只能溶解一定量的食盐；加到不再溶解时，前一勺完全溶解、后一勺开始有剩余。比较搅拌、加热、压碎对溶解快慢的影响时，只改变一个条件，其他条件相同，并用“看不见剩余固体”作为统一终点。","人教/鄂教版（2022课标） · 三年级下册 · 印刷第2–5页",'saltWater',5],
    ["science.dissolving-uniform-stable-evidence","用均匀稳定分散的证据辨认溶解","白糖和酸梅晶充分搅拌后均匀、稳定地分散在水中，颗粒看不见，这是溶解。沙子、木屑搅拌后可能暂时被搅起，静置后会沉底或浮起，没有均匀稳定地分散。只看搅拌时水变浑或短时看不见颗粒，不能直接判定溶解。","人教/鄂教版（2022课标） · 二年级上册 · 印刷第23–26页",'suspended',0],
    ["science.identify-dispersed-droplets-and-suspended-solids","按分散相和静置记录辨别液体混合物","记录分散的是分子、固体颗粒还是液滴，并检查静置后的变化及溶剂条件。","浙江教育出版社《科学》（2022年版课程标准修订教材） · 科学八年级上册 · 印刷第154页",'suspended',1],
    ["science.liquid-oil-water-layering","用静置后重新出现的界面区分暂时分散与均匀混合","食用油和水在一般条件下不能像盐水那样成为均匀的一层。搅动可使油散成小滴，静置后通常会重新分层。","人教/鄂教版（2022课标） · 二年级上册 · 印刷第23–26页",'suspended',2],
    ["science.water-dissolving-versus-settling-in-small-samples","用搅拌和静置后的现象分辨哪些颗粒能在水中溶解","少量食盐或白糖能在水中溶解，充分搅拌后通常不再看见颗粒。沙可能一时在水里散开，静置后仍能寻到杯底的颗粒。有些液体与水也不能均匀混合，例如食用油，静置后通常会重新分层。","人教/鄂教版（2022课标） · 二年级上册 · 印刷第23–26页",'suspended',3],
    ["science.filter-turbidity-no-potability","用可见浑浊变化说明过滤结果的边界","拦住大于空隙的悬浮颗粒后，水可能看起来清一些。透明的水里仍可能有肉眼看不见的东西，课堂模型只能检验记录到的外观变化。","人教/鄂教版（2022课标） · 三年级下册 · 印刷第10、11页",'screen',0],
    ["science.select-water-cleanup-by-impurity-form","按杂质的状态和去向选择净水环节","说明某个环节拦下或留下什么，并说明哪项杂质还能通过。","浙江教育出版社《科学》（2022年版课程标准修订教材） · 科学八年级上册 · 印刷第184页",'screen',1],
    ["science.separation-salt-sand-two-step","用两步验证分开不溶颗粒与可溶物的方案","沙和盐的小模型中，水可溶盐，过滤拦下沙，盐留在滤过的水里。若让滤液自然蒸发，可看到盐留在容器中。","人教/鄂教版（2017课标） · 三年级上册 · 印刷第23页",'screen',2],
    ["science.sieve-size-threshold-separation","用孔径与颗粒尺寸的关系选择筛网","孔径选在两类颗粒的典型尺寸之间，有机会让小颗粒通过、大颗粒留下。两类粒径有重叠时，单个筛网可能不能完全分开。","人教/鄂教版（2022课标） · 三年级下册 · 印刷第9页",'screen',3],
    ["science.water-thermal-expansion-no-state-change","读液面前后变化检验普通温区内水的热胀冷缩","在普通室温附近，升温可使同一份保持液态的水略膨胀，降温可使它回落。细管能放大液面变化，需排除增减水量、容器挤压等原因。","人教/鄂教版（2017课标） · 四年级上册 · 印刷第 24 页",'liquidTube']
  ],{saltWater,suspended,screen,liquidTube});

  // A rectangular tray displaces water up to its rim. Ignore film
  // thickness and sway. The cargo is distributed symmetrically.
  const floatTray=q=>[
    q?'同一张 8 cm × 6 cm 薄片，四角折起不剪去。改变折边高度，比较相同载荷。薄片 2 g，货物每个 2 g，水每毫升 1 g。':
      '任务是装下 6 块货物并且不进水。换船形再逐块试装。只比较平静水面上的浮载，模型不检查左右晃动。',
    [q?P('折边高度',.5,2,1,'cm',.25):P('货物',0,9,5,'块'),
      q?R('货物',0,12,6,'块'):C('船形',['浅船','深船']),...q?[]:[C('接缝',['合好','漏水'])]],([n,k,leak])=>{
      const h=q?n:k?2:.5,a=8-2*h,b=6-2*h,v=a*b*h,c=q?k:n,m=2+2*c,limit=m>=v,wet=limit||leak,base=111+20*Math.min(h,m/(a*b)),w=22*a;
      return [paperChart(q?'同量薄片':'目标 6 块',wet?'水到舱口':q?'未满舷':c>=6?'达到载荷':'可再试装')+
        rect(0,111,360,48,water,0)+repeat(10,i=>line(3+i*36,115,29+i*36,115,deep,1))+
        place(114,base,path('M-'+w/2+' -'+20*h+'v'+20*h+'h'+w+'v-'+20*h,wet?water:ivory,rock,4)+
          repeat(c,i=>rect(-35+i%4*18,-13-13*Math.floor(i/4),16,12,amber,2,earth,.8)))+
        (leak?droplet(111,114,deep,.8):'')+
        tag(279,70,q?'容积 '+fmt(v)+' mL':k?'窄而深':'宽而浅',138)+
        tag(279,136,q?'共 '+m+' g':c+' 块货物',120)+slider(0,n,q?.5:0,q?2:9),
        q?'折高 '+h+' cm 后底面 '+a+' × '+b+' cm。'+k+' 块和船共 '+m+' g，满舷排水质量约 '+fmt(v)+' g。'+(limit?'水已到船舷。':'水面在舷边以下。'):
          (k?'深船':'浅船')+'已装 '+n+' 块。'+(leak?'接缝漏水，需改进。':limit?'水已到船舷。':n>=6?'载荷达标，再查稳定性。':'再按相同步骤加货。')];
    }];
  const brace=q=>[
    ['移动屋顶载荷，改变两支柱间距。若建筑模型本体重 2 份、顶块重 4 份，合重线落在底面哪里？','把纸牌两脚拉开再测试。金点向右表示推力产生的倾倒作用增大。','折叠支架的两杆一样长。拖动两脚，观察铰接点和杆顶的高度。试着安装横撑。'][q]+' 理想平面示意，接触处不滑动。',
    [q===2?P('半跨',2,7,5,'格'):P(q?'推力档':'载荷位置',q?0:-8,8,q?4:5,'格'),q===2?C('横撑',['未装','装上']):R('底座半宽',2,7,4,'格')],([n,k])=>{
      const r=q===2?n:k,y=q===2?142-10*Math.sqrt(100-r*r):58,L=165-r*10,U=165+r*10,b=q===0?2*n/3:n;
      return [paperChart(q===2?'铰接点与横撑':'检查支承',q===2?'顶高 '+fmt((142-y)/10)+' 格':abs(b)<r?'可稳定':abs(b)===r?'临界':'会倾倒')+
        deck(24,144,308)+
        (q?line(L,142,165,y,teal,7)+line(U,142,165,y,teal,7)+dot(165,y,7,gold,ink,1)+
          (q===2?k?line(165-r*5,(142+y)/2,165+r*5,(142+y)/2,clay,4):'':tag(165,88,'归还',57)):rect(L,72,8,69,rock)+rect(U-8,72,8,69,rock)+rect(71,68,188,8,deep)+drag(0,rect(151+n*10,46,28,22,amber),10))+
        (q!==2?dash(165+b*10,52,165+b*10,146,rose)+pin(165+b*10,141,amber):'')+
        pin(L,143,navy)+drag(q===2?0:1,pin(U,143,navy),10)+slider(0,n,q===2?2:q?0:-8,q===2?7:8),
        q===2?'两杆各长 10 格，两脚相距 '+(2*r)+' 格。'+(k?'横撑接中点，长 '+r+' 格。':'缺少横撑。')+'中心圆点是铰接处。':
          '底座宽 '+(2*k)+' 格。'+(q?'推力档 '+n+'，示意落点':'载荷位置 '+n+'，合重线')+'距中线 '+fmt(abs(b))+' 格。'+(abs(b)<r?'在两脚之间。':'已到边缘或越出。')];
    }];
  register([
    ["science.build-boat-from-plan-and-material-choice","按任务单、设计图和材料清单制作小船","制作前把需求写成可检查的任务单，如具有船的结构、能平稳漂浮、船舱不进水、能载一定重量。设计图要画出部件位置、材料和连接方式，别人才能照图制作。选船身材料要看是否轻、能浮、易加工且不漏水；材料变更要回到图上记录，并保持任务要求不变。","人教/鄂教版（2022课标） · 二年级上册 · 印刷第53–58页",'floatTray',0],
    ["science.floating-object-shape","比较同量材料形状对浮船载重的影响","同一团材料做成紧实块或有空腔的小船，排开的水量可能不同。可用每次只改变形状的载重试验比较。","人教/鄂教版（2017课标） · 三年级下册 · 印刷第44页",'floatTray',1],
    ["science.building-model-task-design-and-test","按任务单设计制作并测试建筑模型","建筑模型任务单要写清外形特征、尺寸、连接牢固、结构稳定、承载要求和美观等可检查要求。设计图要标出名称、设计人、部件、材料和连接方式。做好后按任务单量尺寸、加规定重物、轻推测稳定并检查连接；发现承载不够时，先找最先变形或松开的部位，针对它加固，再用相同载荷和位置复测。","人教/鄂教版（2022课标） · 三年级上册 · 印刷第92–97页",'brace',0],
    ["science.low-grade-sketch-test-revise","用能看懂的草图试做并改进一件小作品","给草图标出来风或推放的方向、底座和纸牌的位置即可开始试做。先说希望作品做到什么，遇到倒落或卡住时只改一处。给伙伴看改前与改后用相同办法试的结果，避免把想达到的结果写成已经做到。","人教/鄂教版（2022课标） · 二年级上册 · 印刷第53–58页",'brace',1],
    ["science.sketch-location-assembly-annotation","用简图和注释交代原型部件的位置与连接关系","简图应传达装配必需信息，比装饰更重要。标出关键视角、部件和相连线，可减少照图制作时的歧义。","人教/鄂教版（2022课标） · 四年级上册 · 印刷第93–96页",'brace',2]
  ],{floatTray,brace});

  const forcePair=()=>['标牌只受两个力。先把拉力调到与重力等大，再移动作用线，检查有没有转动趋势。图为释放瞬间。',[P('拉力',2,10,6,'N'),R('水平偏距',-4,4,2,'cm')],([n,k])=>{
    const x=134+k*14;
    return [paperChart('竖直合力 '+(n-6)+' N',n===6&&!k?'平衡':'不平衡')+
      rect(54,88,160,25,grass,4,teal)+dash(134,42,134,156)+
      arrow(134,101,134,131,hot,3)+arrow(x,100,x,100-5*n,blue,3)+drag(1,pin(x,100,amber),14)+
      ledgers(226,69,[['拉力',n,blue,10],['重力',6,hot,10]],120,'N',49)+slider(0,n,2,10),
      '向上 '+n+' N、向下 6 N。偏距 '+k+' cm，关于重心的转动作用大小 '+abs(k*n)+' N·cm。'+(n!==6?'两力不等。':k?'虽等大反向，却不共线。':'两力同体、等大、反向且共线。')];
  }];
  const valve=()=>['上端铰接的门片可向右打开。切换来水方向，比较有无挡块。角度只示意开合，不代表实测流量。',[P('来水档',0,5,4),C('来水',['左侧','右侧']),C('挡块',['装好','移走'])],([n,k,s])=>{
    const angle=k?s?n*12:0:-12*n,pass=angle!==0;
    return [paperChart(k?'右侧来水':'左侧来水',pass?'通过':'门片关闭')+rect(14,54,332,87,water)+
      line(12,54,348,54,slate,5)+line(12,141,348,141,slate,5)+(!s?rect(165,128,12,12,earth):'')+
      place(180,56,line(0,0,0,82,deep,6)+dot(0,0,7,amber),1,angle)+
      (n?repeat(3,i=>arrow(k?320:40,85+i*17,k?276:84,85+i*17,deep,2)+(pass?arrow(k?106:254,85+i*17,k?55:305,85+i*17,teal,2):'')):'')+slider(0,n,0,5),
      '来水档 '+n+'，从'+(k?'右':'左')+'侧。'+(s?'无挡块。':'挡块在左。')+(pass?'门片转开。':n?'反向推门压住挡块。':'暂时不流动。')];
  }];
  const doorway=()=>['手推车正面宽 50 cm。俯视图中拖动车的位置，调节门宽，检查两侧是否都留下 5 cm。只预测平直通过，省略转弯与把手凸出。',[P('车横移',-10,10,3,'cm'),R('门宽',50,80,60,'cm',2)],([n,k])=>{
    const x=180+3*n,r=1.5*k,a=(k-50)/2+n,b=a-2*n;
    return [paperChart('门宽 '+k+' cm',Math.min(a,b)>=5?'间距达标':Math.min(a,b)<0?'有碰撞':'余量不足')+
      rect(9,91,171-r,18,slate)+rect(180+r,91,171-r,18,slate)+
      repeat(2,i=>dash(180+(2*i-1)*r,42,180+(2*i-1)*r,159))+
      drag(0,rect(x-75,48,150,96,water,10,deep,2)+rect(x-62,56,124,80,paper,3)+arrow(x,123,x,67,jade,5)+pin(x,100),3)+
      tag(50,141,'左 '+a,81)+tag(310,141,'右 '+b,81)+slider(0,n,-10,10),
      '门宽 '+k+' cm。车偏移 '+n+' cm，左余 '+a+'、右余 '+b+' cm。'+(Math.min(a,b)>=5?'尺寸预测满足，仍需同方向验证。':'未满足两侧各 5 cm。')];
  }];
  const doorPath=()=>['俯视模拟门从闭合到打开的整个扫过区。拖动金点，改变立柱离铰链的距离，检查中途会不会先碰到。忽略门厚。',[P('开门角',0,90,60,'°'),R('柱距',60,124,88,'格',2)],([a,d])=>{
    const x=90,y=145,r=97,c=12,X=x+d*cos(43),Y=y-d*sin(43);
    const t=Math.min(a,43),s=Math.min(r,d*cos(43-t)),gap=Math.hypot(X-x-s*cos(t),Y-y+s*sin(t))-c;
    const min=Math.min(r,d*cos(43-a)),now=Math.hypot(X-x-min*cos(a),Y-y+min*sin(a))-c;
    return [paperChart('转过 '+a+'°',gap>0?'途中畅通':'曾碰到柱')+
      shape([[x,y],...series(a+1,j=>[x+r*cos(j),y-r*sin(j)])],water,sea)+
      line(32,y,212,y,slate,3)+
      line(x,y,x+r*cos(a),y-r*sin(a),now<=0?rose:jade,5)+dot(x,y,7,deep)+
      dot(X,Y,c,gap<=0?clay:amber,earth)+dash(x,y,X,Y)+
      compass(x,y,x+r*cos(a),y-r*sin(a),-1)+tag(283,88,'柱距 '+d,110)+tag(283,128,now<=0?'此刻相碰':'此刻分离',110)+slider(0,a,0,90),
      '转到 '+a+'°，柱心距 '+d+' 格。'+(gap>0?'整个已扫过范围都没碰到。':now>0?'末位置分开，但扫过区已经穿过立柱。':'当前门扇与立柱相碰。')+'真实门一旦被挡就会停下。'];
  }];
  register([
    ["science.check-balance-with-object-and-lines-of-action","用受力对象和作用线检验两力平衡","两力平衡要求同体、等大、反向、共线；错开作用线还会产生转动作用。","浙江教育出版社《科学》（2022年版课程标准修订教材） · 科学八年级上册 · 印刷第71页",'forcePair'],
    ["science.check-valve-water-one-way","用两向低压模型记录判断单向门有无阻止回流","装置内的单向活动门可在一个方向受水时打开，反方向压到门框时关上。要验证它主要让水从一侧通过，需要从两边分别测试。","人教/鄂教版（2022课标） · 六年级上册 · 印刷第94页",'valve'],
    ["science.engineering-prediction-check-model-limits","依据证据设定工程验收并核对模型预测","模型需要回答一个明确的问题。若要求一辆手推车通过窄门，可用门宽、车宽和转弯余量作初步判断。模型预测通过以后，仍要用相同的入门角度试实物。模型省略的条件应记录，不能把一次模型通过写成所有场地都适用。","浙江教育出版社《科学》（2022年版课程标准修订教材） · 科学七年级上册 · 印刷第193-194页",'doorway'],
    ["science.paper-parts-layout-motion-clearance","在纸图和试装中检查可动部件是否会互相挡住","工程草图标部件位置后，还要检查活动部件转动时经过的范围。两个静止时不相碰的部件，在活动时也可能挡住彼此。","人教/鄂教版（2022课标） · 三年级下册 · 印刷第 93 页",'doorPath']
  ],{forcePair,valve,doorway,doorPath});

  const feedback=q=>[q?'设置初始水位。低于 4 格则补 3 格，否则停。每轮末流出 1 格，再重新测量。目标 4 到 7 格。':'沿模拟雨量记录器追踪一次读数。逐次改变水位，查找哪一段停止更新。初始显示 3。',[P(q?'运行轮次':'实际读数',0,10,6),q?R('初始',1,10,3,'格'):C('状态',['正常','测量停住','连线断开','屏幕停住'])],([n,k])=>{
    let v=k,last=k;
    if(q)for(let j=0;j<n;j++){last=v;v=v+(v<4?3:0)-1}
    const first=q?last:k===1?3:n,second=q?last<4?3:0:k===2?3:first,third=q?v:k===3?3:second;
    return [paperChart(q?'第 '+n+' 轮':'水位 '+n,q?v>7?'偏高':v<4?'偏低':'范围内':k?'未更新':'正常')+
      vessel(33,48,80,110,(q?v:n)/10)+
      (q?dash(25,81,121,81,hot)+dash(25,114,121,114,hot):'')+
      repeat(3,j=>{
        const y=59+37*j;
        return tag(229,y,(q?['前测 ','补水 ','复测 ']:['传感 ','传输 ','显示 '])[j]+
          (q&&n===0&&j===1?'待启动':[first,second,third][j]),167,!q&&k===j+1?peach:paper)+
          (j<2?arrow(229,y+13,229,y+24,slate,1):'');
      })+slider(0,n,0,10),
      q?'初始 '+k+' 格。第 '+n+' 轮，'+(!n?'尚未启动。':'前测 '+last+'，补 '+second+'，流出 1，复测 '+v+'。')+'下一轮按新读数判断。':
        '实际 '+n+'，'+['正常传递','传感器停住','信号未传出','屏幕未刷新'][k]+'，屏幕为 '+third+'。'+(n===3?'读数碰巧一样时，再改水位检验。':'逐段查看记录。')];
    }];
  const drips=q=>[
    q?'计时瓶初始有 60 格，比较相同流量下的两次刻度，再改变滴速。流量按每分钟整格计算。':'比较两处在同一时段内的滴漏。调节乙的流量，核对每分钟平均值。模型假设流量不变。',
    [P('经过',0,10,6,'min'),R('流量',1,6,3,q?'格/min':'mL/min')],([n,k])=>
      [paperChart('经过 '+n+' min',k+(q?' 格/min':' mL/min'))+
        repeat(2,j=>{
          const x=49+181*j,v=q?j?k*n:60-k*n:(j?k:2)*n;
          return vessel(x,59,80,68,v/60)+
            ((!q||j)&&v>0?droplet(x+39,51,deep,.66):'')+
            tag(x+40,147,(q?j?'流入 ':'剩余 ':j?'乙 ':'甲 ')+v+(q?' 格':' mL'),141);
        })+slider(0,n,0,10),
        n+' 分钟，'+(q?'每分钟 '+k+' 格，已流走 '+n*k+' 格，余 '+(60-n*k)+' 格。匀速时可用流走的格数除以流率计时。':
          '甲每分钟 2 mL，乙每分钟 '+k+' mL，收集量相差 '+abs(k-2)*n+' mL。')]];
  const supply=q=>[
    ['跟踪回收物。假设收集 100 kg，扣去杂质，再看实际进入新品的质量。','一条流水线每轮最多切 8 件。改变粘合工位的能力，检查几个轮次以后积压在哪里。','按课内示例，每吨废纸可产 800 kg 再生纸。把混入的其他垃圾分开，核实能作为纸料的质量。'][q],
    [q===1?P('轮次',0,8,4):q===2?P('收集',1,10,5,'袋'):P('非金属',0,50,15,'kg',5),q===1?R('每轮粘合',2,12,5,'件'):q===2?R('纸料质量占比',0,100,80,'%',10):R('利用率',50,100,80,'%',5)],([n,k])=>{
      const a=q===1?n*8:q===2?n*100:100,b=q===1?n*Math.min(8,k):q===2?a*k/100:a-n,c=q===1?a-b:q===2?b*.8:b*k/100,
        names=q===1?['剪切','完成','积压']:q===2?['收集','废纸','再生纸']:['收集','金属','进新品'];
      return [paperChart(q===1?'同轮比较':'质量去向',q===1?k<8?'粘合较慢':k>8?'剪切较慢':'两端相同':fmt(c)+' kg')+
        ledgers(38,56,names.map((name,j)=>[name,[a,b,c][j],[deep,teal,clay][j],Math.max(a,1)]),284,q===1?'件':'kg')+
        slider(0,n,q===2?1:0,[50,8,10][q]),
        q===1?n+' 轮，粘合每轮最多 '+k+' 件。完成 '+b+' 件，待粘合 '+c+' 件。改进应先看较慢工位。':
          q===2?'每袋 100 kg，'+n+' 袋中废纸质量占 '+k+'%，有 '+fmt(b)+' kg，按示例可得 '+fmt(c)+' kg。':
            '非金属 '+n+' kg，金属料 '+b+' kg。利用率 '+k+'%，实际进新品 '+fmt(c)+' kg。'];
    }];
  const schoolCar=(x,y,s=1,rot=0)=>place(x,y,rect(-29,-19,58,15,teal)+rect(-17,-34,31,18,deep)+rect(-10,-31,18,10,ice)+
    repeat(2,i=>place(-18+i*36,-7,dot(0,0,8,night)+line(0,-6,0,6,paper,2),1,rot)),s);
  const resistance=()=>['同速进入水平面，初速 4 m/s。改变示意匀减速大小。到达静止后保持不动，零阻力是理想推断。',[P('时间',0,6,3,'s',.25),R('减速大小',0,2,1,'m/s²',.25)],([t,a])=>{
    const s=a?Math.min(4/a,t):t,x=4*s-.5*a*s*s;
    return [paperChart('经过 '+t+' s',fmt(4-a*s)+' m/s')+
      repeat(2,i=>{const u=i?x:4*t;return deck(18,86+65*i,323)+schoolCar(39+11.6*u,85+65*i,.87,90*u)+
        words(177,48+65*i,(i?'本次 ':'理想 ')+fmt(u)+' m',120)})+slider(0,t,0,6),
      '经过 '+t+' s，减速大小 '+a+' m/s²，本次走 '+fmt(x)+' m。若无阻力，仍以 4 m/s 匀速运动，走 '+fmt(4*t)+' m。'];
  }];
  register([
    ["science.engineering-system-interfaces-and-failure-evidence","沿组件接口解释工程系统怎样协作和为何失效","一个系统可由测量、传递、执行和反馈等部件组成。检查传感器是否测到、读数是否传到控制端、执行部件是否做了预期动作。每一步的正常表现不保证下一步也正常。排查时保留运行条件和当时的记录。","浙江教育出版社《科学》（2022年版课程标准修订教材） · 科学八年级下册 · 印刷第198-199页",'feedback',0],
    ["science.feedback-check-target-level-loop","用测量、动作、再测量说明如何把水位维持在范围内","要把模型水位保在约定的上下限内，可以看读数决定补水、停止或提示。每次作出动作后还要重新测量，才能检验水位是否回到了范围。","人教/鄂教版（2017课标） · 六年级上册 · 印刷第60页",'feedback',1],
    ["science.leak-rate-water-conservation-model","根据同时间的收集量比较漏水前后并估计影响","漏水可通过指定时间内的收集量估计。短时数据换算到更长时段，需要假设漏率基本相同；检查措施效果应对比前后相同观察时长。","教科版（2017课标） · 五年级下册 · 印刷第 43 页",'drips',0],
    ["science.water-and-sand-clock-rate","用水的滴漏和沙的流动解释简易计时","水漏（水钟）以壶盛水，利用水均衡滴漏，通过壶中浮箭上的刻度计时；沙漏利用沙的流动计时。沙漏计时长短与沙量、连接管道孔径和容器刻度有关，水流或沙流越均匀，计时越稳定。使用时要统一开始和结束的标志。","人教/鄂教版（2017课标） · 四年级下册 · 印刷第57–58页",'drips',1],
    ["science.audit-metal-recycling-material-balances","用流量台账核对废金属的实际再利用","把收集总量、分选后金属和进入新产品的数量分别记账。","武汉出版社《科学》（2013年审定） · 科学九年级下册 · 印刷第88页",'supply',0],
    ["science.operation-throughput-bottleneck-queues","用相同时间内的合格产出找工程流程的瓶颈","工程改进可按相同时间内合格作品数量来比较。前一工序堆积而下一工序来不及处理，常提示后一工序限制总体产出。","人教/鄂教版（2022课标） · 六年级上册 · 印刷第 92 页",'supply',1],
    ["science.paper-recycling-calculation-and-waste-sorting","计算废纸再生效益并按四类分垃圾","制造 1 吨纸约消耗 2.5 吨木材，还会消耗水和煤。回收 1 吨废纸可生产 800 千克再生纸，相当于少砍 17 棵树。垃圾传统填埋和焚烧会污染环境，可回收物、有害垃圾、厨余垃圾和其他垃圾要分类投放；厨余堆肥、建筑垃圾再利用和焚烧发电都能变废为宝。","人教/鄂教版（2022课标） · 六年级上册 · 印刷第75–79页",'supply',2],
    ["science.infer-inertia-from-matched-release-trials","从同速对照推断无阻力时的运动","比较同一辆车在不同表面的滑行距离，用阻力减小时减速变慢的规律作理想推断。","浙江教育出版社《科学》（2022年版课程标准修订教材） · 科学八年级上册 · 印刷第68页",'resistance']
  ],{feedback,drips,supply,resistance});

  const insulation=q=>[
    q?'相同水样和容器，环境 20 ℃。切换包裹样件，比相同时间内的温降。模型按固定散热系数示意。':
      '从同一初温开始，跟踪黑、白纸袋的升温。再换成一个袋子被遮挡，检查能否单独归因于颜色。短时线性示例，不能外推。',
    [P('经过',0,q?20:10,7,'min'),q?R('乙散热系数',1,6,3,'档'):C('光照',['同条件','黑袋遮半','白袋遮半'])],([t,k])=>{
      const T=q?60:22,f=(x,j)=>q?20+40*Math.exp(-(j?k:4)*x/100):22+(j?.45:.82)*x*(k===j+1?.5:1);
      return [paperChart('温度 / ℃',t+' 分钟')+plot(0,q?20:10,20,q?60:34,t,x=>f(x,0),{alt:x=>f(x,1)})+
        repeat(2,j=>{const x=245+68*j;
          return rect(x-24,62,48,56,q?j?water:sand:j?paper:night,7,slate)+
            (q?repeat(4,i=>line(x-22,70+i*11,x+22,70+i*11,sea,2)):k===1+j?rect(x-24,62,24,56,slate):'')+
            words(x,52,j?q?'乙':'白袋':q?'甲':'黑袋',61,j?jade:hot)+
            words(x,141,fmt(f(t,j),1)+'℃',65,j?jade:hot);
        })+slider(0,t,0,q?20:10),
        '初始 '+T+' ℃，经过 '+t+' 分钟。'+(q?'甲散热 4 档，乙 '+k+' 档，降温分别为 ':'光照'+['一致','仅黑袋遮半','仅白袋遮半'][k]+'，黑白两袋温升分别为 ')+
          fmt(abs(f(t,0)-T),1)+'、'+fmt(abs(f(t,1)-T),1)+' ℃。'+(q?'同条件下降温少的样件保温较好。':k?'光照也改变了。':'只比较本次温升。')];
    }];
  const collector=q=>[
    q?'改变水量与集热板接触，跟踪能量传递和水温。约定光照稳定，热损失已计入传给水的净功率。':'200 mL 水样，用 15 分钟温升至少 10 ℃ 作测试条件。更换方案，比较成本和传给水的净功率。示例预算 15 元，只评估温升与预算。',
    [P('照射',0,15,12,'min'),q?R('水量',100,300,200,'mL',50):C('方案',['基础','深色层','加反光面'],1),...q?[C('传热',['贴合','留空隙'])]:[]],([t,k,x])=>{
      const m=q?k:200,p=q?x?4:11:[7,10,13][k],money=[8,12,17][k],heat=p*60*t,T=heat/(m*4.2),enough=p*900/(m*4.2)>=10;
      return [paperChart('光照 '+t+' 分钟','升温 '+fmt(T,1)+' ℃')+
        solar(51,66,14)+repeat(3,i=>arrow(74+23*i,53,112+23*i,123-10*i,amber,2))+
        line(66,146,191,98,night,10)+line(66,146-(x?15:4),191,98-(x?15:4),hot,4)+
        arrow(194,99,238,99,hot,3)+vessel(239,50,78,89,m/320)+
        tag(280,153,p+' W',109)+slider(0,t,0,15),
        '照射 '+t+' 分钟，'+(q?(x?'留空隙':'贴合')+'。'+m+' mL 水得到 ':money+' 元，'+p+' W。水得到 ')+heat+' J，按 1 mL 水为 1 g、每克每度 4.2 J，温升约 '+fmt(T,1)+' ℃。'+
          (q?'光能先转化为集热板的热能，再传给水。':'若照足 15 分钟，'+(enough?'温升达标。':'温升不足。')+(money>15?'超预算。':'预算内。'))];
    }];
  const repeatRead=()=>['移动读数次数。甲组在同一杯连续读数，乙组独立准备等温样本。改变共用的零点偏差，看多读能否自动消除。',[P('次数',1,6,4),R('共同偏差',-2,2,1,'℃')],([n,k])=>{
    const data=[[.2,-.1,0,.1,-.2,0],[.1,-.2,.2,0,.1,-.1]].map(v=>v.slice(0,n).map(x=>25+x+k));
    return [paperChart('参照 25 ℃','共同偏差 '+k+'℃')+frame(34,44,193,100,5,5)+dash(31,94,228,94,hot)+
      repeat(2,j=>data[j].map((v,i)=>dot(34+i*38+j*4,94-(v-25)*20,4,j?clay:blue)).join('')+words(289,73+j*46,label(j)+' '+fmt(sum(data[j])/n)+' ℃',111,j?clay:blue))+
      slider(0,n,1,6),
      '各 '+n+' 次，均值分别 '+fmt(sum(data[0])/n)+'、'+fmt(sum(data[1])/n)+' ℃。共同偏差 '+k+' ℃。独立复做也可能受到同一零点偏差影响。'];
  }];
  register([
    ["science.compare-sunlight-warming-of-black-and-white-paper-bags","用黑白纸袋的同条件温升比较日照下的吸热表现","用末温减去起温，比较同一时段的温升。两袋所受光照或起始温度不同时，先检查条件。记录支持本次纸袋的比较，无法直接预测海岸温差。","苏教版（2022课标） · 五年级上册 · 学生书印刷第27页",'insulation',0],
    ["science.material-thermal-insulation","用同条件温降比较材料的保温性","保温材料可以减慢物体与环境之间的热传递。公平比较时，只换包裹材料，记录相同时间内的温度变化。","人教/鄂教版（2017课标） · 五年级上册 · 印刷第13页",'insulation',1],
    ["science.solar-heater-design-criteria-and-cost","按升温任务和成本要求设计简易太阳能热水器","制作简易太阳能热水器要明确任务要求：200 mL 水在 15 分钟内升温 10 ℃ 以上，越高越好；有储水箱、集热装置和支架；结构简单、美观、方便携带。设计要画图并列出材料、数量、单价和成本，比较不同方案能否达到要求、材料是否易得、成本是否节约，再选择可行方案制作。","人教/鄂教版（2022课标） · 五年级上册 · 印刷第99–102页",'collector',0],
    ["science.solar-thermal-collector-water-path","用集热面与水温记录追踪太阳热水器的能量路径","太阳热水器可直接把光照中的能量变成集热部件的热，再传给水。比较设计时，需核对水量、起温、照射时段与位置。","人教/鄂教版（2017课标） · 五年级上册 · 印刷第58页",'collector',1],
    ["science.independent-groups-replication","区分同一组反复读数与另一组独立复做","同一组多次读数可反映同套装置的波动。另一组依照公开步骤，独立准备可比装置并测量，可以检验结果是否仍出现。若各组都用同一件校准错误的仪器，结论仍可能一起偏差。","教科版（2022课标） · 六年级上册 · 印刷第109页",'repeatRead']
  ],{insulation,collector,repeatRead});

  const paperTests=bridge=>['同一批纸的模拟试载记录。先调最低需求，再圈定可用材料，点不同方案比较。',[
    P(bridge?'所需积木':'所需书本',1,8,5,bridge?'块':'本'),R('用料上限',1,8,bridge?3:5,bridge?'张':'根'),C('试载方案',['甲','乙','丙'],1)
  ],([n,b,i])=>{
    const data=bridge?[[1,2],[2,5],[4,7]]:[[3,3],[5,6],[7,7]],u=bridge?'张':'根',v=bridge?'块':'本';
    const valid=([m,f])=>b>=m&&n<=f,list=data.map((a,j)=>valid(a)?label(j):'').filter(Boolean),[used,cap]=data[i];
    const art=paperChart('最多用 '+b+u,'需求 '+n+v)+repeat(3,j=>{
      const [m,f]=data[j],x=65+115*j,y=108+(f<n?7:0);
      return tap(2,j,rect(x-55,39,110,121,j===i?paper:fog,8,j===i?ocean:'none',2)+
        (bridge?rect(x-51,110,17,21,slate)+rect(x+34,110,17,21,slate)+repeat(m,k=>line(x-49,108+3*k,x,Math.min(y+3*k,126),rock,2)+line(x,y+3*k,x+49,108+3*k,rock,2)):
        repeat(m,k=>rect(x-42+k*80/(m-1),y,5,132-y,teal,2))+rect(x-49,y-4,98,4,slate))+
        repeat(n,k=>rect(bridge?x-33+(k%4)*17:x-40+10*k,y-5-(bridge?18*(1+Math.floor(k/4)):43),bridge?15:9,bridge?16:42,k>=f?rose:amber,2))+
        words(x,57,label(j)+' '+m+u,85,b<m?rose:ink)+words(x,151,'可托 '+f+v,101,valid([m,f])?forest:rose));
    })+slider(0,n,1,8);
    return [art,label(i)+'用 '+used+u+'，'+(b>=used?'未超限':'超限 '+(used-b)+u)+'。最多托住 '+cap+v+'，'+(n<=cap?'达到 '+n+v:'距 '+n+v+' 还差 '+(n-cap)+v)+'。两项都达到的方案有 '+(list.join('、')||'0 个')+'。红色载荷超出试载记录。'];
  }];
  const stationery=()=>['按筒内深度画草图。短笔要露出至少两格才方便捏住，筒里还要放得下全部彩笔。',[
    P('筒内深度',2,10,7,'格'),R('笔的长度',4,11,8,'格'),R('笔数',1,7,4,'枝')
  ],([h,l,n])=>{
    const a=Math.max(0,l-h),y=145-9*h;
    const pen=(x,j)=>rect(x-8,145-9*l,16,9*l,[clay,plum,ochre,teal,indigo,rose,slate][j],4)+line(x-4,144-9*l+8,x-4,136,paper,1);
    return [paperChart('每筒放 5 枝',a>=2?'容易拿':'露出不够')+deck(8,147,344)+repeat(n,j=>pen(39+j*22,j))+
      drag(0,rect(22,y,122,h*9,'#86d4da99',5,deep,2)+line(22,y,144,y,deep,4)+pin(22,y),-9,true)+
      repeat(11,j=>line(208,145-9*j,218,145-9*j,sea,2))+tag(287,72,'露出 '+a+' 格',112)+tag(287,115,n<=5?'能装下':'剩 '+(n-5)+' 枝',112)+slider(0,h,2,10),
      '笔长 '+l+' 格，筒深 '+h+' 格，露出 '+a+' 格。共 '+n+' 枝。'+(n<=5&&a>=2?'两项通过。':'再改一处试试。')+'半透明的是筒壁。这张图还不能检查站得稳不稳。'];
  }];
  const roundMat=()=>['从上往下看，拖杯心或改垫子大小。检查杯底最远处，并读这块样垫的试放记录。',[
    P('杯心右移',0,4,1,'格',.5),R('垫子半径',2,6,4,'格',.5),C('样垫',['平整','翘边'])
  ],([d,r,b])=>{
    const x=97+10*d,s=r-d-3;
    return [paperChart('杯底半径 3 格',s>=0?'完全盖住':'超出边缘')+dot(97,99,r*10,b?peach:mint,teal,2)+
      repeat(12,j=>dot(97+10*r*cos(30*j),99+10*r*sin(30*j),1.8,forest))+
      drag(0,dot(x,99,30,'#ffffffbd',deep,3)+line(x,99,x+30,99,deep,2)+pin(x,99),10)+
      line(97+10*r,59,97+10*r,139,rose,1,'4 4')+tag(267,68,b?'试放会晃':'试放平稳',150)+
      place(264,128,rect(-57,0,114,5,teal)+path('M-22 0L-28 -39H28L22 0Z',water,deep,2),1,b?-6:0)+deck(190,139,149)+slider(0,d,0,4),
      '杯心偏 '+d+' 格，杯底最远到 '+(d+3)+' 格，垫子半径 '+r+' 格。'+(s>=0?'余 '+s+' 格。':'差 '+(-s)+' 格。')+(b?'这块样垫翘起，要换平整的再试。':'这块样垫放得平稳。')];
  }];
  const reachable=()=>['拖动借书架上的贴纸。先看伸手高度，再看能读清的范围，换一位读者复核。',[
    P('贴纸高度',2,11,8,'格'),C('读者',['小禾','小风']),C('字样',['小字','放大字'])
  ],([n,i,k])=>{
    const reach=7+i*3,eye=5+i*3,r=1+k,y=150-9*n,visible=abs(n-eye)<=r;
    return [paperChart('伸手到 '+reach+' 格',visible?'读得清':'难看清')+deck(16,150,328)+rect(150,42,170,108,tea)+
      rect(148,150-(eye+r)*9-4,174,18*r+8,mint)+line(65,150-reach*9,327,150-reach*9,rose,2,'4 5')+
      rect(56,150-9*eye+9,37,9*eye-9,teal)+dot(75,150-eye*9,14,amber)+dot(82,150-eye*9,3,ink)+
      line(96,150-eye*9+12,124,150-reach*9,forest,8)+drag(0,tag(232,y,'借书处',85,paper)+pin(299,y),-9,true)+slider(0,n,2,11),
      '贴在 '+n+' 格，'+(reach>=n?'够得到':'够不到')+'。'+(i?'小风':'小禾')+'试读'+(k?'大':'小')+'字，可读区为 '+(eye-r)+' 至 '+(eye+r)+' 格，'+(visible?'看得清。':'还要调整。')+'绿带来自这次模拟试读。'];
  }];
  register([
    ["science.compare-designs-two-criteria","按共同限制与证据比较多个设计方案","先在同一条件测试方案，核对必须达到的界线。若两个设计都合格但各有优点，应明确当前优先目标，用数据说明选择。","人教/鄂教版（2022课标） · 五年级上册 · 印刷第99–102页",'paperTests',0],
    ["science.design-criteria-vs-constraints","把想达到的效果与必须遵守的限制写成可检验要求","一个方案要说明想达到的效果，也要交代不能越过的范围。例如桥的承重是效果，所用纸张数量是限制。两者应便于实际核对。","人教/鄂教版（2022课标） · 四年级上册 · 印刷第93–96页",'paperTests',1],
    ["science.design-and-build-a-pencil-holder-for-given-stationery","从文具需求画图并制作笔筒","看已有笔筒的样子和材料，再列出自己要放的文具。筒要装得下指定数量，短文具要露出能捏住的一截，装上长文具也要试是否站稳。设计图画出高低筒、分格和底板，用字标材料和固定办法。选干净完好的旧材料，用老师认可的工具照图做；试放后记下哪项达到了要求、哪项还需改。","人教/鄂教版（2022课标） · 一年级下册 · 印刷第58–61页",'stationery'],
    ["science.trace-cut-and-test-a-round-coaster","按使用要求描圆、裁剪并对照试用杯垫","先说杯垫给哪只杯子用、需要多大和怎样才好用。选合适大小的圆形模板沿边描线，按线裁剪。用同一只常温杯、同一桌面试用不同材料，比较覆盖杯底、平稳和水有没有到桌面等。出现垫片太小、太软或放不平时，记录缺点，只改一处后再试。材料好不好要看这次用途和试用结果。","人教/鄂教版（2022课标） · 一年级上册 · 印刷第58–61页",'roundMat'],
    ["science.use-object-access-different-users","从使用者实际动作找出需要改善的日常产品","改进先从谁要用、在哪用、遇到什么困难找证据。比如标记贴得太高时，先看实际使用者能不能在原位置读到，而后再试合适的高度。","人教/鄂教版（2017课标） · 二年级下册 · 印刷第40页",'reachable']
  ],{paperTests,stationery,roundMat,reachable});

  const testWheel=motor=>[motor?'平面短道上的喷气小车。拖时间，反转喷口，看空气方向和车的运动有什么关系。':'从上面看车轴和卡扣。对好后沿短道试滑，比较各轮转过的角度。',[
    P('试行时间',0,4,2,'秒',.2),motor?C('喷口方向',['向左','向右']):C('右上轮',['装正','卡住']),
    motor?C('动力座',['锁紧','未连接']):C('前轴',['接上','缺失'])
  ],([t,i,b])=>{
    const v=motor?(i?-1:1):1,d=motor?(b?0:5*t*t):(b?0:(i?10:25)*t),x=(motor?180:53)+d*v,rot=d*v*180/(8*PI);
    let body=rect(x-32,71,64,55,teal)+rect(x-19,77,29,43,deep);
    for(const a of [-1,1])for(const h of [-1,1]){
      if(a>0&&b&&!motor)continue;
      const stuck=!motor&&a>0&&h<0&&i;
      body+=line(x+a*20,98,x+a*20,98+h*38,slate,5)+rect(x+a*20-13,91+h*38,26,14,stuck?rose:ink)+
        repeat(3,j=>{const k=(j*120+(stuck?0:rot))%360;return cos(k)>0?line(x+a*20+10*sin(k),94+h*38,x+a*20+10*sin(k),102+h*38,paper,2):''});
    }
    body+=motor?place(x,98-(b?32:0),oval(2,0,22,15,amber)+rect(-25,-4,14,8,clay)+(t?arrow(-26,0,-39-5*t,0,clay,3):'')+(!b&&t?arrow(21,0,44,0,paper,3):''),1,i?180:0):'';
    return [paperChart('俯视 · '+t+' 秒',motor?(b?'动力脱离':'反冲'):(b?'少了前轴':i?'一轮卡住':'四轮滚动'))+
      rect(10,43,340,111,sea)+line(14,98,346,98,paper,2,'8 7')+body+slider(0,t,0,4),
      '试行 '+t+' 秒。'+(motor?'喷气向'+(i?'右':'左')+'。'+(b?'动力座脱离车身，车保持静止。':'取短时间匀加速的示意，车向'+(i?'左':'右')+'走 '+fmt(d)+' 格。'):
      (b?'前轴没接上，先停下修正。'+(i?'右上轮也需检查。':'轮子已对正。'):'沿导轨移动 '+fmt(d)+' 格，'+(i?'红轮不转，其他轮转约 ':'每轮转约 ')+fmt(rot,0)+'°。'))+'数值为示意，实物需在相同条件下试行。'];
  }];
  const houseAngle=()=>['保持屋子不动。移动观察位置，比较小地图上的目光和右侧看到的那一面。',[
    P('绕到哪一面',0,3,1,'号位',1,7000),C('背面设计',['有窗','无窗'])
  ],([j,k])=>{
    const x=83+56*sin(90*j),y=101+56*cos(90*j),seen=j===2&&!k;
    return [paperChart('位置 '+j+' · '+['正面','右侧','背面','左侧'][j],j===2?(seen?'看见窗':'没有窗'):'看不到背面')+
      rect(54,72,58,58,tea)+rect(76,125,14,5,rock)+(k?'':rect(76,72,14,4,teal))+
      repeat(4,a=>tap(0,a,dot(83+50*sin(90*a),101+50*cos(90*a),9,a===j?rose:paper,deep)))+
      arrow(x,y,83+.66*(x-83),101+.66*(y-101),rose)+rect(191,87,143,64,tea,1)+
      path(j%2?'M180 88L192 61H333L345 88Z':'M180 88L262 43L345 88Z',clay)+
      (j===0?rect(239,102,44,49,rock)+dot(272,126,3,amber):seen?rect(237,99,51,35,water,3,teal,3)+line(262,100,262,131,teal,3):'')+
      deck(176,151,171)+slider(0,j,0,3),
      '在 '+j+' 号位看到'+['门','右墙',seen?'窗户':'一整面墙','左墙'][j]+'。图纸设成背面'+(k?'无窗':'有窗')+'。'+(j===2?'现在可以核对图纸。':'在这里改图纸，看得出差别吗？')];
  }];
  const scratchTrace=()=>['播放两种样品成对比较的模拟观察。擦拭前先保存一幅，再透过放大的中点剖面寻找凹槽。',[
    P('已擦过的比例',0,100,45,'%',5),C('接触方向',['甲划乙','乙划甲']),C('另一组样品',['组一','组二'])
  ],([n,i,b])=>{
    const gouge=i===b,x=36+2.9*n;
    const art=paperChart('俯视 · 已擦 '+n+'%','剖面放大')+rect(20,46,320,38,tea)+line(36,65,326,65,gouge?earth:tea,6)+
      (n===100?'':line(x,65,326,65,slate,8))+drag(0,rect(x-14,42,28,45,mint,6,teal,2),2.9)+
      path('M25 153V111H149L180 '+(gouge?139:111)+'L211 111H335V153Z',sand,rock,2)+
      (n<50?path('M149 111Q180 88 211 111L180 '+(gouge?139:111)+'Z',slate):'')+slider(0,n,0,100);
    return [art,'第 '+(b+1)+' 组，'+(i?'乙划甲':'甲划乙')+'，已擦 '+n+'%。'+(n<50?'中点仍有粉末，先擦到中间再读剖面。':gouge?'擦过处有凹槽，留下持久划痕。':'擦过处表面平整，这一道颜色来自附着粉末。')+'再换方向复核。'];
  }];
  const bending=()=>['俯视圆筒和等长试条。把试条绕上去，比较两种试条弯到哪里仍然完整。',[
    P('目标绕角',0,360,220,'°',10),C('模拟试条',['柔韧','易断']),C('圆筒',['小筒','大筒'])
  ],([n,i,k])=>{
    const r=k?48:34,max=i?(k?160:80):360,length=240,room=length/r*180/PI,a=Math.min(max,room,n),broken=a<n&&a===max;
    return [paperChart('目标 '+n+'°',broken?'有断口':a<n?'条长不够':'保持完整')+
      repeat(2,j=>{const x=89+181*j,t=j?a:n,pts=series(81,p=>[x+r*sin(t*p/80),101-r*cos(t*p/80)]);
        return dot(x,101,r,tea,rock,2)+curve(pts,j?teal:slate,5,j?'':'4 6')+pin(...pts[80],j&&broken?rose:clay)+
          words(x,106,j?fmt(a,0)+'°':'目标',59);
      })+slider(0,n,0,360),
      (k?'大':'小')+'筒，'+(i?'易断':'柔韧')+'试条。想绕 '+n+'°，到 '+fmt(a,1)+'°'+(broken?'出现断口。':a<n?'已用尽。':'仍完整。')+'卷绕能力采用样例数据；只凭弯曲表现不能判定承重能力。'];
  }];
  register([
    ["science.design-and-install-power-device","按小车结构设计并安装动力装置","给小车加动力要考虑车的形状、结构、需要行驶的距离、动力是否足够以及可用材料和工具。橡皮筋靠形变恢复的弹力，气球靠喷气反冲，电动机带动螺旋桨或车轮。设计方案要写清动力装置、选择原因、材料和工具，制作时把装置固定牢，动力才能传到车轮。","人教/鄂教版（2022课标） · 三年级下册 · 印刷第91–93页",'testWheel',1],
    ["science.reassemble-a-toy-car-using-parts-and-order","按零件位置和顺序拆装玩具小车并试行","拆之前先看结构图或给完好的小车拍一张照片。拆下的零件按顺序排好，标清轮子、车轴和固定件的位置。装回时先做图上要求先完成的连接，选与螺钉相配的工具。装好后让小车在平面上短距离试行；若某个轮子卡住，先核对零件位置，再用同样办法复试。课堂只使用教师选定的手动玩具。","人教/鄂教版（2022课标） · 一年级上册 · 印刷第54–57页",'testWheel',0],
    ["science.look-from-other-side-hidden-part","换一个观察位置发现被挡住的部件","从杯子正面可能看不见背后的把手。物体保持不动，绕到侧面或背面观察，并写清每次从哪面看。","人教/鄂教版（2017课标） · 一年级上册 · 印刷第8页",'houseAngle'],
    ["science.mineral-scratch-resistant-evidence","用成对划痕结果判断相对硬度并排除擦痕","硬度比较关注一种材料是否能在另一种表面留下持久的刻划痕。落在表面的粉末颜色可擦去，不一定代表已留下凹槽。","教科版（2017课标） · 四年级下册 · 印刷第45、48页",'scratchTrace'],
    ["science.material-flex-fit-purpose","按能否弯成所需形状为制作用途选材料","圆环零件要能弯到所需程度并保持完整，直的支撑件希望受力不易弯。对比同样大小的小样，记录是能弯、回弹还是折坏。","苏教版（2022课标） · 二年级上册 · 印刷第12页",'bending']
  ],{testWheel,houseAngle,scratchTrace,bending});

  const hiddenWire=all=>['封闭的低压教学模型。先检查检测灯，再'+(all?'依次检测，读出每一对的记录。':'选择两端，把记录和两条候选走线比较。'),[
    P(all?'检测进度':'检测组合',0,6,3,'组'),C('检测器',['正常','灯坏了']),C('查看盒内',['盖上','候选甲','候选乙'])
  ],([n,b,v])=>{
    const pairs=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]],pt=[[43,60],[150,60],[43,140],[150,140]],ok=k=>k===2||k===3;
    const on=!b&&(!n||ok(n-1)),name=k=>pairs[k].map(label).join(''),k=n?name(n-1):'灯自检';
    const drawing=paperChart(k+' · '+(on?'亮':'灭'),b?'记录无效':n?'对照记录':'灯自检')+
      rect(21,40,151,119,night)+
      (v===1?curve([pt[0],pt[3]],gold,4)+curve([pt[1],pt[2]],water,4):
       v===2?curve([pt[0],[76,60],[76,140],pt[3]],gold,4)+curve([pt[1],[150,98],[43,98],pt[2]],water,4):'')+
      (v?dot(...(v===1?[96.5,100]:[76,98]),5,water,night,2):'')+
      repeat(4,j=>{const [x,y]=pt[j];return dot(x,y,14,n&&pairs[n-1].includes(j)?amber:paper)+words(x,y+5,label(j),24)})+
      (v?'':dot(97,99,23,on?gold:slate,sea,2)+line(89,99,105,99,ink,3))+
      repeat(6,j=>{const x=219+(j%2)*86,y=61+38*Math.floor(j/2),known=!b&&(all?j<n:j===n-1);
        return tap(0,j+1,tag(x,y,name(j)+' '+(known?ok(j)?'亮':'灭':'—'),80,j===n-1?ocean:paper,j===n-1?paper:ink));
      })+slider(0,n,0,6);
    return [drawing,'进度 '+n+'，'+k+'，'+(b?'灯坏了，不可用灭灯判断两端不通。':!n?'灯能亮。':on?'灯亮，两端导通。':'灯灭，模型中两端不通。')+(v?'候选'+label(v-1)+'中两色线交叉但不相接。两种走线的通断表现一样。':'保留记录，再换一对。')];
  }];
  const pencilShell=()=>['把彩色笔芯放在三种模拟外杆里。播放轻压再松开、削开笔头的两项试验。',[
    P('试验进度',0,10,4,'格'),C('外杆样品',['甲','乙','丙'])
  ],([n,i])=>{
    const bend=(i===2?32:5)*Math.max(0,1-abs(3-n)/3),cut=i===1?0:Math.max(0,n-6)*9,broken=n>=3&&i===2;
    const pts=series(45,j=>[32+6*j,101+bend*sin(j*180/44)]),col=[sand,fog,leaf][i];
    return [paperChart('外杆 '+label(i),n<=6?'按压记录':'削笔记录')+line(22,101,337,101,sea,1,'3 4')+
      curve(pts,col,28)+line(296,101,333-cut,101,col,27)+curve(pts.slice(0,broken?21:45),indigo,6)+
      (broken?curve(pts.slice(24),indigo,6)+pin(164,101+bend,rose):'')+line(296,101,339,101,indigo,6)+
      (n<=6?arrow(164,46,164,80+bend,rose,4):tag(269,61,'露出 '+(cut/9)+' 格',130))+
      rect(20,115,23,30,slate)+rect(286,115,23,30,slate)+slider(0,n,0,10),
      label(i)+'杆，第 '+n+' 格。'+(n<3?'还在按压。':broken?'这次笔芯折断。':'这次笔芯完好。')+(n<=6?'再看第二项记录。':'比原来多露出 '+cut/9+' 格笔芯。')+'只根据这两项表现判断这支笔。'];
  }];
  const wireSamples=()=>['拉丝记录和导电记录分开读。根据试样在两项测试中的实际表现决定用途。',[
    P('目标拉伸长度',2,12,8,'格'),C('样品',['甲','乙','丙']),C('部件要求',['导电内芯','绝缘外层'])
  ],([n,k,b])=>{
    const limit=[12,4,10][k],conduct=k!==2,len=Math.min(n,limit),pass=conduct!==Boolean(b)&&n<=limit,x=41+22*len;
    return [paperChart('样品 '+label(k)+' · '+(conduct?'导电':'绝缘'),pass?'两项通过':'不能兼顾')+
      line(41,93,41+22*n,93,slate,30,'1 5')+
      rect(41,93-22/Math.sqrt(len),22*len,44/Math.sqrt(len),[clay,slate,teal][k],4)+rect(20,66,23,54,deep)+
      (n>limit?pin(x,93):'')+drag(0,rect(41+22*n,68,23,50,indigo)+pin(52+22*n,93,amber),22)+
      tag(176,143,'连成一段 '+len+' 格',216)+slider(0,n,2,12),
      label(k)+'样品'+(conduct?'能导电':'绝缘')+'，模拟加工要达到 '+n+' 格，能保持完整到 '+limit+' 格。'+(b?'外层本次要求绝缘且能拉长。':'内芯本次要求导电且能拉长。')+'未计实际导线设计的耐热、强度等要求。'];
  }];
  const drainCap=()=>['改变出水口和收集盒的位置，用格数检查水滴能否落入盒内。假设水滴从静止自由下落，忽略风。',[
    P('落下时间',0,.4,.28,'秒',.02),R('出口横坐标',0,10,5,'格'),R('盒中心',1,9,6,'格')
  ],([t,i,b])=>{
    const x=47+i*26,y=61+500*t*t,c=47+b*26,d=abs(i-b),inside=d<1,border=d===1;
    return [paperChart('下落 '+fmt(5*t*t,3)+' 米',border?'对着边框':inside?'对着盒内':'落在外侧')+
      frame(47,61,260,80,10,8,'#cae0e8')+line(15,41,x,52,rock,6)+line(x,61,x,148,deep,1,'3 4')+
      drag(1,pin(x,52,clay),26)+drag(2,curve([[c-26,124],[c-26,153],[c+26,153],[c+26,124]],teal,6)+pin(c,153,forest),26)+
      bead(x,y,8,deep)+slider(0,t,0,.4),
      '取 g≈10 米/秒²，'+t+' 秒下落约 '+fmt(5*t*t,3)+' 米。出口在 '+i+' 格，盒口从 '+(b-1)+' 到 '+(b+1)+' 格。'+(border?'要留余量，贴着边框不能保证收集。':inside?'下落线穿过盒口内部。':'下落线在盒口以外。')+'实际还要复核飞溅和气流。'];
  }];
  register([
    ["science.circuit-hidden-pairs-by-testing","用端点的成对检测推断暗盒中哪些端子导通","在封闭的低压课堂模型中，外部测试只能说明哪些端子相通，不能单凭通断看出里面导线具体形状。逐对测试可以核对漏掉的端点。","人教/鄂教版（2017课标） · 三年级上册 · 印刷第34页",'hiddenWire',0],
    ["science.systematic-circuit-fault-detection","按顺序检测电路故障和暗箱连接","电路不亮可能由电池没电、灯泡损坏、导线断开或开关接触不良等引起。检测前先确认检测器本身能使灯泡发光，再逐项检测并记录。检测暗箱要按固定顺序覆盖所有触点组合，记录亮/不亮，最后综合判断；单个结果不能说明整个暗箱。家庭电路只能由持证电工检修。","人教/鄂教版（2022课标） · 三年级上册 · 印刷第45–49页",'hiddenWire',1],
    ["science.choose-materials-for-parts-using-test-evidence","按部件用途和样品表现解释选材","同一件用具的各部分要做的事可能不同。木杆可包住笔芯且能削开，转笔刀的刀片要能削木头，手握的外壳要便于拿稳；展盒的观察窗要能看清里边，底座要让用具放稳。先说清这个部件要做到什么，再用样品的实测表现或标明来源的产品资料判断。结论只适用于所试样品和任务。","人教/鄂教版（2022课标） · 一年级下册 · 印刷第35–39页",'pencilShell'],
    ["science.choose-wire-materials-from-property-tests","用多项实测性质选择导线材料","把导电、抗弯或可拉丝分别与导体、外皮及加工要求对应。","浙江教育出版社《科学》（2022年版课程标准修订教材） · 科学八年级上册 · 印刷第114页",'wireSamples'],
    ["science.invention-combine-science-math-and-user-needs","把科学原理、测量和使用需求结合为发明方案","以采光或导水为例，先把使用者需要写成可观察结果，再根据反射、重力等原理画路线。用测量与计算明确长度、角度或可用空间；模型只回答某个机制，不代替实地复查。科学能指导工程，工程的测量工具也能反过来支持新的科学观测。","武汉出版社《科学》（2022年版课程标准修订教材） · 科学七年级上册 · 印刷第20-21页",'drainCap']
  ],{hiddenWire,pencilShell,wireSamples,drainCap});

  return labs;
})();
