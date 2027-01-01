// Local cases workbench. Simulated measurement records, comparisons
// and interactive diagrams are independent from the assessed item. No instruments,
// live measurements or external services are used.
const cases882Labs=(()=>{
  const {labs,lab,range:R,choose:C,ink,jade,teal,mint,blue,sky,ochre,gold,orange,ivory,paper,
    rect,dot,line,path,txt,place,repeat,tap,drag,grip,tree,person,label}=projectLabKit('cases882');
  const ocean='#12435d',sea='#8ca5b1',wash='#eeeafa',forest='#186753',leaf='#81b69c',clay='#ba663e',earth='#80442a',
    plum='#6e5088',rose='#a73553',peach='#ffe2cc',night='#123448',sand='#fed68a',fog='#dce4ec',slate='#527281',snow='#faf8f2';
  const PI=Math.PI,sin=a=>Math.sin(a*PI/180),cos=a=>Math.cos(a*PI/180),fmt=(v,d=2)=>+v.toFixed(d);
  const oval=(x,y,a,b,c,s='none',w=1)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="'+c+'" stroke="'+s+'" stroke-width="'+w+'"/>';
  const fade=(opacity,a)=>'<g opacity="'+opacity+'">'+a+'</g>';
  const words=(x,y,t,w=320,c=ink,size=15)=>txt(x,y,t,c,Math.min(size,w/String(t).length));
  const tag=(x,y,t,w=98,bg=paper,c=ink)=>rect(x-w/2,y-14,w,28,bg,8)+words(x,y+5,t,w-9,c);
  const arrow=(x,y,u,v,c=ocean,w=2)=>line(x,y,u,v,c,w)+place(u,v,path('M1 0L-9 -5V5Z',c),1,Math.atan2(v-y,u-x)*180/PI);
  const track=(i,n,max,x=29,y=178,w=302)=>line(x,y,x+w,y,fog,6)+line(x,y,x+w*n/max,y,ocean,6)+grip(x+w*n/max,y,i,w/max);
  const board=(c=snow)=>rect(0,0,360,200,c,0);
  const pin=(x,y,c=rose)=>dot(x,y,9,paper)+dot(x,y,6,c);
  const frame=(x,y,w,h,dx,dy,c='#b8d8dd')=>repeat(dx+1,i=>line(x+i*w/dx,y,x+i*w/dx,y+h,c,1))+repeat(dy+1,i=>line(x,y+i*h/dy,x+w,y+i*h/dy,c,1));
  const cloud=(x,y,s=1,c=paper)=>place(x,y,dot(-19,0,12,c)+dot(1,-8,17,c)+dot(23,0,12,c)+rect(-20,0,43,12,c),s);
  const peak=(x,y,s=1,c=slate)=>place(x,y,path('M-55 0L-7 -58L4 -68L54 0Z',c)+path('M-20 -42L4 -68L24 -41L10 -49L5 -42L-7 -50Z',snow),s);
  const abs=Math.abs,clamp=(x,min,max)=>Math.max(min,Math.min(max,x)),sum=a=>a.reduce((s,v)=>s+v,0);
  const navy='#153252',ice='#edf6fb',water='#a9dcea',deep='#1d6b86',grass='#dfebc7',rock='#967357',amber='#e9ad61';
  const bar=(x,y,w,a,b,c=teal,d=fog,h=16)=>rect(x,y,w,h,d,4)+rect(x,y,w*clamp(a/b,0,1),h,c,4);
  const bead=(x,y,r,c,s=ink)=>dot(x+1.5,y+2,r,'#1b344522')+dot(x,y,r,c,s,.7)+dot(x-r*.28,y-r*.35,r*.41,'#ffffff47');
  const node=(name,text='',style='')=>{const n=document.createElement(name);n.textContent=text;n.className=style;return n};
  const tea='#ebd5ad';
  const zoomArchive=(root,controls,source)=>{
    const box=root.querySelector('.cases882'),stage=box.querySelector('.project-stage'),caption=box.querySelector('.project-legends'),check=box.querySelector('.project-check');
    const rows=[...box.querySelectorAll('.project-row')];
    const read=()=>rows.map(row=>row.querySelector('input')?.valueAsNumber??[...row.querySelectorAll('button')].findIndex(b=>b.getAttribute('aria-pressed')==='true'));
    const details=node('details','','h882-archive'),summary=node('summary','放大图像和对照记录');
    const button=(t,fn)=>{
      const b=node('button',t);b.type='button';b.onclick=fn;return b;
    };
    const still=node('div','','h882-still'),memo=node('p'),note=node('p'),bar=node('div','','h882-tools'),status=node('span');
    let held=null,zoom=1,px=.5,py=.5,shown=false,start=null;
    function crop(){
      const svg=still.firstElementChild;if(!svg)return;
      const w=360/zoom,h=200/zoom;
      px=clamp(px,.5/zoom,1-.5/zoom);py=clamp(py,.5/zoom,1-.5/zoom);
      svg.setAttribute('viewBox',[px*360-w/2,py*200-h/2,w,h].join(' '));
      status.textContent='放大 '+zoom+' 倍';still.classList.toggle('h882-panning',zoom>1);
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
    box.append(node('small','依据 · '+source,'h882-origin'),details);
  };

  const P=(name,min,max,start,unit='',step=1,ms=4500)=>({...R(name,min,max,start,unit,step),ms});
  // Step a single model parameter. Elapsed playback time is independent of
  // the simulation's physical time. Input events use the same path as the sliders.
  const playback=(root,controls)=>{
    const box=root.querySelector('.cases882'),row=box.querySelector('.project-tools');
    const strips=[...row.querySelectorAll('.project-row')],stage=box.querySelector('.project-stage');
    const i=controls.findIndex(c=>c.ms);if(i<0)return;
    const {name,min,max,step,ms}=controls[i],range=strips[i].querySelector('input');
    const bar=node('div','','p882-play'),button=(t,fn)=>{const a=node('button',t);a.type='button';a.onclick=fn;return a};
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
      if(labs[id])throw Error('Duplicate R882 model '+id);
      lab(id,title,'case-882-'+kind+'-'+id.replaceAll('.','-'),'课堂示意。'+prompt,controls,check,(values,shown)=>{
        const [art,summary,explain='']=draw(values,shown);
        return [art,summary,explain+note];
      });
      const run=labs[id].run;
      labs[id].run=(root,result,id)=>{run(root,result,id);steer(root);playback(root,controls);zoomArchive(root,controls,source)};
    }
  };
  const cobalt='#225d9b',aqua='#7accdf',silver='#b7cdd3',lemon='#f8d97d';
  const slider=(i,n,min,max,x=29,y=180,w=302)=>track(i,n-min,max-min,x,y,w);


  const marine='#10293f',dusk='#1d3e5a',beamBlue='#8ce6fb',beamGold='#ffda75';
  const skyBoard=(title,detail)=>board(marine)+frame(9,41,342,117,18,6,'#92c5e31c')+
    tag(106,21,title,194,dusk,ice)+tag(277,21,detail,144,'#285879',paper);
  const litTrack=(i,n,a,b,x=29,y=179,w=302)=>line(x,y,x+w,y,slate,5)+line(x,y,x+w*(n-a)/(b-a),y,beamBlue,4)+grip(x+w*(n-a)/(b-a),y,i,w/(b-a));
  const shape=(points,c,s='none',w=1)=>path('M'+points.map(q=>q.map(v=>fmt(v,1)).join(' ')).join('L')+'Z',c,s,w);
  const curve=(points,c,w=1.5,dash='')=>'<path d="M'+points.map(q=>q.map(v=>fmt(v,1)).join(' ')).join('L')+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="'+dash+'"/>';
  const series=(n,fn)=>Array.from({length:n},(_,i)=>fn(i));
  const droplet=(x,y,c=river,s=1)=>place(x,y,path('M0 -15Q-6 -6 -8 0A8 8 0 0 0 8 0Q6 -7 0 -15Z',c,paper,1)+dot(-3,-1,2,paper),s);
  const iceBlue='#d8f3ff',mist='#cee3f3';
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

  const cosmos=(a,b)=>skyBoard(a,b)+repeat(66,i=>dot(9+((71*i+17)%339),43+((19*i*i+34*i)%115),.4+i%5*.22,i%3?iceBlue:amber));
  const solar=(x,y,r=16)=>place(x,y,repeat(5,j=>dot(0,0,33-3*j,'#ffba5520'))+
    repeat(12,j=>place(0,0,line(0,20,0,j%2?25:29,lemon,1.4),1,j*30))+
    dot(0,0,16,amber,lemon,1.3)+dot(-3,-2,11,lemon)+dot(5,7,4,sand),r/16);
  const timeOf=h=>String(Math.floor((h+24)%24)).padStart(2,'0')+':'+String(Math.round((h%1+1)%1*60)).padStart(2,'0');
  const house=(x,y,s=1,c=clay)=>place(x,y,rect(-13,-17,26,18,ivory,1,slate,1)+path('M-17 -17L0 -31L17 -17Z',c)+rect(-5,-11,9,12,ocean,1),s);


  const lerp=(a,b,t)=>a+(b-a)*t;
  const sample=(arr,u)=>{const n=arr.length-1,v=n*clamp(u,0,1),j=Math.min(n-1,Math.floor(v));return lerp(arr[j],arr[j+1],v-j)};
  const mapSheet=copy=>[copy?'原图 1∶100000。复印后，道路和尺条同时伸缩。拖长度倍率，把图上长度折回实地。':'两张图纸都宽 6 cm。调右图比例尺，观察同一组地物的间距和可见范围。试着关闭小路图层。',[
    copy?P('长度倍率',50,200,150,'%',5):P('乙图分母万数',2,12,8,'万',.5),copy?R('原图路长',1,6,4,'cm',.5):C('小路图层',['有','无'])
  ],([n,k])=>{
    if(copy){
      const v=n/100,l=24*k*v;
      return [paperChart('复印 '+n+'%','图距 '+fmt(k*v)+' cm')+
        repeat(2,j=>{const y=61+59*j,u=j?v:1;return line(31,y,31+24*k*u,y,clay,5)+dot(31,y,6,ink)+
          dot(31+24*k*u,y,6,ink)+repeat(4,q=>rect(31+24*u*q,y+11,24*u,9,q%2?tea:deep,0))+
          words(276,y+27,j?'复印后的尺条':'原尺条',137)})+slider(0,n,50,200),
        '图长 '+k+' cm 变为 '+fmt(l/24)+' cm，实地仍为 '+k+' km。每格尺条代表 1 km，数字比例尺改为约 1∶'+fmt(100000/v,0)+'。屏幕不按纸张原大显示。'];
    }
    return [paperChart('甲图 1∶5万','乙图 1∶'+n+'万')+repeat(2,j=>{
      const x=92+175*j,w=.6*(j?n:5),dx=142/w;
      return rect(x-71,41,142,119,grass,3,leaf)+line(x-66,95,x+66,95,slate,4)+
        repeat(15,a=>{const d=(a-7)*.5;if(abs(d)>.45*w)return '';const u=x+dx*d;
          return house(u,a%2?76:133,.51)+(!k||!j?line(u,a%2?76:115,u,95,earth,1.7):'')})+
        tag(x,146,'宽 '+fmt(w)+' km',105);
    })+slider(0,n,2,12),
      '甲图宽 3 km，乙图宽 '+fmt(.6*n)+' km，是甲图 '+fmt(n/5)+' 倍。乙图'+(k?'无':'有')+'小路图层。只靠缩放不能补出未记录的路。'];
  }];
  const contourStep=()=>['拖动坡面水平跨度。上图为等高线的俯视位置，下图是同一条路线的剖面。横、纵比例相同。',[
    P('水平跨度',80,300,165,'m',5),R('等高距',5,25,15,'m',5)
  ],([n,k])=>{
    const x=54+.72*n,y=156-2.88*k,d=.72*n/4;
    return [paperChart('线距 '+fmt(n/4)+' m','坡角 '+fmt(180*Math.atan(.72*k/d)/PI,1)+'°')+
      rect(51,43,.72*n+7,29,grass)+repeat(5,j=>line(54+d*j,42,54+d*j,74,forest,2))+
      shape([[54,156],[x,y],[x,156]],tea,earth,2)+repeat(5,j=>dash(54+d*j,73,54+d*j,156-.72*k*j,deep))+
      drag(0,pin(x,y),.72)+slider(0,n,80,300,111.6,181,158.4),
      '同一比例下，四段水平共 '+n+' m，升高 '+4*k+' m。平均每走 100 m 升 '+fmt(400*k/n,1)+' m。改变等高距也会改变坡角，不能只看纸上疏密。'];
  }];
  const dualRidge=()=>['远处两座山脊可能分别挡住视线。升高起点，沿直线读两处净空。短距离地形模型，忽略树木和地球曲率。',[
    P('左端视点标高',40,120,75,'m'),R('近脊高度',50,100,70,'m'),R('远脊高度',50,100,85,'m')
  ],([n,a,b])=>{
    const y=h=>157-.93*h,beam=t=>lerp(n,90,t),d=beam(.3)-a,e=beam(.7)-b;
    const c=h=>h<-.001?rose:h>.001?teal:ochre,free=Math.min(d,e);
    return [paperChart('终点标高 90 m',free<-.001?'山脊遮挡':free>.001?'视线越过':'恰好擦顶')+
      frame(25,45,310,112,10,5)+shape([[25,156],[25,y(23)],[118,y(a)],[180,y(41)],[242,y(b)],[335,y(29)],[335,156]],tea,rock,2)+
      line(25,y(23),25,y(n),slate,4)+line(335,y(29),335,y(90),slate,4)+
      line(25,y(n),335,y(90),c(free),2.6,free<0?'5 4':'')+
      repeat(2,j=>{const x=j?242:118,z=j?e:d,h=j?b:a;
        return tag(x,141,(j?'远 ':'近 ')+fmt(z,1)+' m',112,paper,c(z))+drag(j+1,line(x,y(h),x,y(h+z),c(z),4)+pin(x,y(h),c(z)),-.93,true)})+
      drag(0,pin(25,y(n),ocean),-.93,true)+dot(335,y(90),6,ocean)+slider(0,n,40,120),
      '左端 '+n+' m，右端 90 m。近脊位于全程 30%，净空 '+fmt(d,1)+' m。远脊位于 70%，净空 '+fmt(e,1)+' m。'+(free<-.001?'负值表示山脊高出视线。':free>.001?'两处均有净空。':'擦顶没有余量。')];
  }];
  const terrainColours=()=>['沿地形样带逐点读图例。换一套设色界线，辨别同色能否代表完全相同的高度。',[
    P('样带点号',1,7,3,'',1,6000),C('图例分级',['细分','合并'])
  ],([i,k])=>{
    const samples=[4310,3580,2200,1530,720,415,121],cuts=k?[500,2000]:[200,500,1000,2000,3500],col=k?[leaf,amber,rock]:[leaf,grass,sand,amber,rock,snow];
    const rank=n=>cuts.filter(x=>x<=n).length,r=rank(samples[i-1]),name=(cuts[r-1]||0)+' m 至 '+(r===cuts.length?'更高':cuts[r]+' m 以下');
    return [paperChart('第 '+i+' 点','海拔 '+samples[i-1]+' m')+
      repeat(7,j=>tap(0,j+1,rect(20+46*j,45,44,39,col[rank(samples[j])],2,j===i-1?rose:slate,j===i-1?3:1)))+
      curve(samples.map((h,j)=>[42+46*j,153-.013*h]),earth,2)+drag(0,pin(42+46*(i-1),153-.013*samples[i-1]),46)+slider(0,i,1,7),
      '第 '+i+' 点，当前'+(k?'合并':'细分')+'图例范围是 '+name+'。实测点示例 '+samples[i-1]+' m，数值来自独立标注，仅凭颜色无法精确到米。'];
  }];
  register([
    ["geography.compare-map-coverage-and-detail-at-equal-paper-width","以共同图幅比较比例尺所覆盖的范围和原有细节","图上同样长1厘米，比例尺1∶50000表示实地500米，1∶100000表示1千米。分母变成两倍，同图幅覆盖的实地宽度也变成两倍，查小路还须看图上有无标出。","湘教版（2022年课标修订） · 七年级上册 · 印刷第 11 页",'mapSheet',0],
    ["geography.r848.011","复印地图后怎样使用比例尺","把地图等比例放大或缩小时，线段式比例尺会和图上的道路一起变长或变短，仍可直接用来比较距离。数字比例尺的字样虽然变大，原来标注的数值却需要重新换算。","本组为原创练习，未使用教材题号。 · 课标印刷第20页",'mapSheet',1],
    ["geography.contour-slope","用等高线疏密比较坡度","坡度取决于高度变化和水平距离。在同一幅等高距固定的地图上，等高线越密，山坡越陡。跨图比较时，先按各图比例尺求实地水平距离，再比较同样升高所需的距离。","人教版（2022年课标修订） · 七年级上册 · 印刷第 32 页",'contourStep'],
    ["geography.r848.010","怎样用等高线判断两地能否互相看见","沿两地连线把地势起伏画成剖面，在两处观察位置之间连一条直线。如果中间山脊高出这条视线，视线就会被挡住。判断短距离的地形遮挡时，可以暂不考虑树木、建筑和地球弯曲。","本组为原创练习，未使用教材题号。 · 课标印刷第20页",'dualRidge'],
    ["geography.xiang8-upper-national-terrain-colours","依据分层设色比较我国不同地区的海拔","全国地形图用多级颜色表达不同高度，适合从大范围辨别高低区域分布。","湘教版（2022年课标修订） · 八年级上册 · 印刷第 30 页",'terrainColours']
  ],{mapSheet,contourStep,dualRidge,terrainColours});

  const climateRecord=q=>[q?'两站最热月和最冷月相同。交换中间月份的记录，再让一个月缺测，观察年平均气温的计算条件。':'按月份绘制气温和降水。拖动月份标记读年内记录，蓝柱以右轴零线为底，折线按左轴温度定位。',[
    P('月份',1,12,q?7:5,'月',1,9000),C('记录',['甲站','乙站']),C(q?'完整性':'强调图层',q?['齐全','六月缺测']:['双轴','气温','降水'])
  ],([n,k,b])=>{
    const temps=k?[-8,-6,-1,7,14,19,26,22,15,8,2,-4]:[-8,-4,6,13,20,24,26,25,20,14,3,-2],mm=[21,19,34,51,70,83,132,158,78,45,34,22].map(x=>k?Math.ceil(x*.55):x);
    const missing=q&&b,X=j=>42+j*25,Y=v=>151-2.5*(v+10),nd=n-1;
    let s=paperChart('月均温 · ℃',q?(missing?'缺六月':'全年齐全'):'月降水 · mm')+frame(42,51,275,100,11,4)+dash(42,126,317,126,deep);
    if(!q)s+=fade(b===1 ? 0.24:1,repeat(12,j=>rect(X(j)-7,151-.5*mm[j],14,.5*mm[j],teal,2)))+
      words(338,56,'200',34)+words(338,153,'0',30);
    s+=repeat(3,j=>words(19,155-50*j,j*20-10,33))+
      fade(!q&&b===2 ? 0.35:1,repeat(11,j=>missing&&[4,5].includes(j)?'':line(X(j),Y(temps[j]),X(j+1),Y(temps[j+1]),clay,2))+
        repeat(12,j=>tap(0,j+1,dot(X(j),missing&&j===5?126:Y(temps[j]),5,missing&&j===5?paper:clay,earth))))+
      drag(0,dash(X(nd),43,X(nd),157)+pin(X(nd),missing&&nd===5?126:Y(temps[nd])),25)+slider(0,n,1,12,42,181,275);
    return [s,label(k)+'站 '+n+' 月'+(missing&&nd===5?'缺测。':'月均 '+temps[nd]+'℃。')+
      (q?(missing?'缺一月，不能用零度填补。':'十二月均值求和为 '+sum(temps)+'，再除以 12 得 '+fmt(sum(temps)/12)+'℃。')+'最热最冷两月的平均恰为 9℃。':
      '降水 '+mm[nd]+' mm。'+['灰虚线为气温零线。','突出气温，零度下方仍可描点。','突出降水，柱底为 0 mm。'][b])];
  }];
  const diversion=()=>['简化为两条分水路径。在给定的来水量下调整分水比，核查两边水量与泥沙记录是否支持同一判断。',[
    P('来水量',10,100,60,'份'),R('引入灌渠',10,90,40,'%',5),C('显示',['流量','泥沙记录'])
  ],([n,k,b])=>{
    const a=n*k/100,v=n-a;
    return [paperChart('上游 '+n+' 份',b?'泥沙质量份':'水量份')+rect(9,45,342,114,grass)+
      curve([[20,111],[76,101],[145,101]],deep,4+n*.32)+
      curve([[145,101],[217,69],[344,69]],river,4+v*.32)+curve([[145,101],[217,136],[344,136]],teal,4+a*.32)+
      (b?repeat(30,j=>dot(162+6*j,j<15?91-1.6*j:118+1.1*(j-15),2,earth)):'')+
      tag(275,69,'外江 '+fmt(b?15:v),112)+tag(275,136,'灌渠 '+fmt(b?15:a),112)+
      drag(1,pin(145,70+k*.65,amber),.65,true)+slider(0,n,10,100),
      '上游 '+n+' 份，按 '+k+'% 引入 '+fmt(a)+' 份，其余 '+fmt(v)+' 份。'+(b?'假设泥沙各 15 质量份。即使泥沙总量相同，单位水量的含沙仍可能不同。':'只读分水比例不能直接判断排沙比例。')+'用分流练收支，不拟合都江堰实际调度。'];
  }];
  const strataChange=()=>['看原地岩层如何从海下出露。比较抬升与海面下降两种解释，再检查化石来源。',[
    P('相对变化',0,70,45,'m'),C('变化过程',['岩层上升','海面下降']),C('化石',['原地埋藏','搬来标本'])
  ],([n,k,b])=>{
    const y=87+n*.7*k,h=108-n*.7*(1-k),sx=b?263:120,sy=b?h-6:h;
    return [paperChart('相对变化 '+n+' m',h>y?'仍在海下':h===y?'海平面':'出露')+
      rect(16,y,328,155-y,water)+shape([[18,154],[18,h-10],[175,h-10],[272,h+18],[341,h+19],[341,155]],tea,rock,2)+
      repeat(3,j=>curve([[18,h+11*j],[175,h+11*j],[277,h+28+11*j]],rock,2))+
      place(sx,sy,path('M-14 -6Q0 -19 14 -6L4 9H-4Z',sand,earth,1.6)+repeat(5,j=>line(-11+j*5.5,-6,0,7,earth,1)))+
      line(17,y,343,y,deep,2)+drag(0,pin(36,k?y:h),k ? 0.7:-.7,true)+slider(0,n,0,70),
      (k?'海面下降 ':'岩层上升 ')+n+' m，原先水下约 30 m 的标记层现相对海面 '+fmt(n-30,1)+' m。'+
      (b?'搬来标本不能单独证明当地古环境。':'原地海生化石与海相层可支持当地曾受海水影响。')+'仅凭今天的位置无法唯一确定变迁原因。'];
  }];
  register([
    ["geography.draw-climate-dual-axis-from-monthly-series","用逐月数据绘制气温曲线和降水柱图","横轴按顺序标出月份。气温按摄氏度描点连线，可以低于零度。月降水量用毫米表示，从零刻度起画柱。读同一月份时，各自对准相应单位的纵轴。","人教版（2022年课标修订） · 七年级上册 · 印刷第 84 页",'climateRecord',0],
    ["geography.r848.018","全年平均气温为什么不能用最高温和最低温求","求一个地点的年平均气温，常把十二个月的月平均气温相加再除以十二。最热月和最冷月只代表两个月，其余月份冷暖持续时间也会改变年平均值。缺失的月份不能直接当成零度。","本组为原创练习，未使用教材题号。 · 课标印刷第11页",'climateRecord',1],
    ["geography.dujiangyan-irrigation-diversion-sediment-and-downstream-use","用岷江分流图理解都江堰灌溉工程","都江堰位于岷江，长期用于引水灌溉并兼具防洪等作用。读示意图时先看河水从哪来、分向哪里，再用有关水、沙观测核验引排条件。遗产价值同时涉及工程历史、技术做法和持续使用，可查真实管理与使用记录。","人教版（2022年课标修订） · 八年级下册 · 印刷第 50 页",'diversion'],
    ["geography.marine-fossils-and-changing-land-sea-evidence","用海相沉积和化石证据推断海陆变迁","在现今陆地发现原地海相沉积及可确认的海生化石，可以支持当地某阶段曾处于海洋或受海水影响。要进一步解释海陆位置为何改变，需要结合地层年代、构造抬升和海平面等资料。","人教版（2022年课标修订） · 七年级上册 · 印刷第 57 页",'strataChange']
  ],{climateRecord,diversion,strataChange});

  const hemisphereLight=q=>[q?'按同一纬度对称取南北两点。比较固定一地的全年昼长曲线和当前太阳高度。':'转动一年中的位置。保持斜轴倾角，比较南北半球的昼长和正午太阳高度。改为直立轴再复核。',[
    P('春分起公转角',0,360,65,'°',5,9000),R('南北纬度绝对值',5,60,40,'°',5),C(q?'重点地点':'地轴倾角',q?['北半球','南半球']:['23.5°','假设直立'])
  ],([a,n,k])=>{
    const tilt=q||!k?23.5:0,dec=t=>Math.asin(sin(tilt)*sin(t))*180/PI,d=dec(a);
    const day=(v,t)=>24*Math.acos(clamp(-sin(v)*sin(dec(t))/(cos(v)*cos(dec(t))),-1,1))/PI;
    const chart=frame(25,51,162,100,6,4,slate)+dash(25,101,187,101,sea)+
      repeat(2,j=>{const c=j?beamBlue:beamGold,f=t=>101+(12-day(j?-n:n,t))*4;return fade(q&&k!==j ? 0.28:1,curve(series(91,h=>[25+h*1.8,f(h*4)]),c,2.3)+drag(0,pin(25+a*.45,f(a),c),.45))});
    const orbit=oval(102,100,73,43,'none',slate,2)+solar(102,100,10)+
      repeat(4,j=>{const u=102-73*cos(j*90),v=100+43*sin(j*90);return k?dot(u,v,3,slate):line(u,v,u,v-18,slate,2)})+
      place(102-73*cos(a),100+43*sin(a),dot(0,0,14,cobalt,beamBlue)+(k?dot(0,0,4,lemon):arrow(0,9,0,-20,lemon,2)),1,0);
    return [cosmos('距春分 '+a+'°','直射 '+fmt(d,1)+'°')+(q?chart:orbit)+
      repeat(2,j=>{const v=n*(j?-1:1),h=day(v,a);return words(271,58+j*56,(j?'南纬':'北纬')+n+'° · '+fmt(h,1)+' h',162,j?beamBlue:beamGold)+
        bar(202,68+j*56,138,h,24,j?beamBlue:beamGold,dusk,11)})+litTrack(0,a,0,360),
      '公转 '+a+'°，北纬 '+n+'° 昼长约 '+fmt(day(n,a),1)+' 时，南纬 '+n+'° 约 '+fmt(day(-n,a),1)+' 时。'+
      (q?'重点点位正午高度 '+fmt(90-abs((k?-n:n)-d),1)+'°，夜长 '+fmt(24-day(k?-n:n,a),1)+' 时。':(k?'直立轴假设下季节日照差异消失。':'北端空间方向近似固定。')+'南北正午高度分别约 '+fmt(90-abs(n-d),1)+'°、'+fmt(90-abs(-n-d),1)+'°。')+'圆轨道示意，忽略折射和太阳视直径。'];
  }];
  const timeLines=light=>[light?'黄色为白昼。分别调整日出、日落，比较相对 6 时日出、18 时日落的一天净增减多少分钟。':'两地统一用北京时间，第二条日程可以整体平移。拖起点，比较两场课间活动是否重合。',[
    light?P('日出自零时起',270,450,345,'分',5):P('甲开始',7,12,8,'时',.25),light?R('日落自零时起',990,1170,1100,'分',5):R('乙开始',7,12,9.5,'时',.25)
  ],([n,k])=>{
    const t=light?n/60:n,u=light?k/60:k,start=light?0:7,scale=light?12:48,X=x=>36+scale*(x-start);
    const delta=light?k-n-720:60*(u-t);
    return [skyBoard(light?'日出 '+timeOf(t):'甲 '+timeOf(t),light?'日落 '+timeOf(u):'乙 '+timeOf(u))+
      repeat(2,j=>{const y=73+54*j,a=light?(j?6:t):j?u:t,b=light?(j?18:u):a+1;
        return line(36,y,324,y,slate,9)+line(X(a),y,X(b),y,j?beamBlue:gold,13)+
          (light?j?'':drag(0,pin(X(a),y),.2)+drag(1,pin(X(b),y),.2):drag(j,pin(X(a),y),scale))+
          words(178,y-15,light?j?'参照 12 h':'本日 '+(k-n)+' min':timeOf(a)+' 至 '+timeOf(b),230,ice);
      })+litTrack(0,n,light?270:7,light?450:12),
      light?'日出 '+timeOf(t)+'、日落 '+timeOf(u)+'，昼长 '+(k-n)+' 分，较基准变化 '+delta+' 分。':'甲 '+timeOf(t)+'、乙 '+timeOf(u)+'。乙减甲 '+delta+' 分，两次活动各 1 小时，重叠 '+Math.max(0,60-abs(delta))+' 分。这里没有换时区。'];
  }];
  const longitudeWheel=across=>[across?'以 180° 线为上方。沿赤道追踪两地经度，在最短弧与绕远弧之间比较。':'从北极俯视，分界经线穿过圆心。拖动黄点跨过零度和两条分界线，比较经度和半球读数。',[
    P('经度甲',across?120:-180,180,across?160:45,'°',5,8500),
    across?R('乙的西经度数',120,180,155,'°',5):C('强调线',['半球分界','东经起点'])
  ],([a,k])=>{
    const pt=(v,r=52)=>[111+sin(v)*r,100+cos(v)*r],e=delta(a+20),which=e===0||e===-180?'分界线上':e>0?'东半球':'西半球';
    const span=360-k-a,name=v=>abs(v)===180?'180°':v===0?'0°':abs(v)+'°'+(v<0?'W':'E');
    return [cosmos('甲 '+name(a),across?'乙 '+name(-k):which)+dot(111,100,52,cobalt,beamBlue)+
      repeat(12,j=>line(111,100,...pt(30*j),sea,1))+
      (across?line(111,100,...pt(180),paper,2)+curve(series(41,j=>pt(a+span*j/40,53)),beamGold,4)+pin(...pt(-k),beamBlue):
      place(111,100,path('M0 52A52 52 0 0 0 0 -52Z','#badf854f'),1,20)+line(...pt(-20),...pt(160),lemon,k?1:3)+line(...pt(0),...pt(180),paper,k?3:1))+
      compass(111,100,...pt(a),-1)+words(267,66,'上方 180°',151,beamBlue)+
      tag(267,102,across?'短弧 '+span+'°':k?'本初子午线':'20°W / 160°E',154,dusk,paper)+
      words(267,143,across?'另一弧 '+(360-span)+'°':'下方 0°',158,beamGold)+litTrack(0,a,across?120:-180,180),
      '甲 '+name(a)+'。'+(across?'乙 '+name(-k)+'。到 180° 经线分别差 '+(180-a)+'°、'+(180-k)+'°，短弧共 '+span+'°。':
        '甲在'+which+'，强调'+(k?'白色零度线和相对经线。':'黄色半球分界。')+'浅绿区表示东半球。')];
  }];
  register([
    ["geography.earth-orbit-seasons","用公转和地轴倾斜解释南北季节不同","地球绕太阳公转时，倾斜的地轴指向近似不变。北半球夏至前后，北半球中纬度白昼长、正午太阳高，正值夏季。南半球中纬度白昼短、正午太阳低，正值冬季。","人教版（2022年课标修订） · 七年级上册 · 印刷第 24 页",'hemisphereLight',0],
    ["geography.gded7-upper-season","由昼长变化辨认北半球的季节","北半球中纬度夏至前后白昼最长，冬至前后最短，南半球中纬度正好相反。一天按24小时计，昼长14小时就有10小时黑夜。","粤教粤人版（2022年课标修订） · 七年级上册 · 印刷第 57 页",'hemisphereLight',1],
    ["geography.gded7-upper-clock","在统一计时下比较两地作息","广州和喀什的课程表用于讨论东西方向上的时间差异。","粤教粤人版（2022年课标修订） · 七年级上册 · 印刷第 48 页",'timeLines',0],
    ["geography.gded7-upper-daylight","从日出日落时刻计算白昼长度","同一天从日出到日落的时间是昼长。日出提早、日落推迟，都会使白昼变长。若日出提早15分钟、日落也提早5分钟，前后相抵，白昼仍比原来长10分钟。","粤教粤人版（2022年课标修订） · 七年级上册 · 印刷第 55 页",'timeLines',1],
    ["geography.gded7-upper-hemisphere","按分界经线核对东西半球","以20°W和160°E两条经线为界，从20°W向东经本初子午线到160°E之间是东半球，另一半是西半球。例如10°W虽属西经，却在东半球。","粤教粤人版（2022年课标修订） · 七年级上册 · 印刷第 6 页",'longitudeWheel',0],
    ["geography.r848.009","怎样定位跨过180°经线的两个地点","在经纬网上，180°经线两侧分别是较大的东经和西经。两地都靠近这条经线时，可先求各自到180°经线的经度差，再把两段相加，得到跨过该线的较短经度间隔。","本组为原创练习，未使用教材题号。 · 课标印刷第19页",'longitudeWheel',1]
  ],{hemisphereLight,timeLines,longitudeWheel});

  const moonOverlap=shadow=>[shadow?'看满月附近地影的截面。拖动月心轨迹，检查月面是否进入本影。长度按模型格，忽略半影。':'把圆盘分成明暗两部分。南北观看方向在图上相差半圈，检查亮面比例会不会改变。',[
    shadow?P('经过影心线',-80,80,-24,'格',1,8700):P('离开朔位',0,360,120,'°',5,8400),
    shadow?R('轨道偏高',-45,45,18,'格'):C('观看方向',['原方向','旋转半圈'])
  ],([n,k])=>{
    if(shadow){
      const d=Math.hypot(n,k),zone=d>43?'未进本影':d===43?'外切':d>21?'部分进入':'完全进入';
      const strips=repeat(22,j=>{const x=j-10.5,h=Math.sqrt(121-x*x),m=Math.sqrt(Math.max(0,32*32-(n+x)**2)),lo=Math.max(-h,k-m),hi=Math.min(h,k+m);
        return hi>lo?rect(x-.6,lo,1.2,hi-lo,earth,0):''});
      const moon=place(117+n,100-k,dot(0,0,11,ivory,paper)+strips);
      return [cosmos('影心距 '+fmt(d,1),zone)+dot(117,100,32,'#010c26',clay,2)+dash(27,100-k,203,100-k,beamBlue)+
        line(117,100,117+n,100-k,sand,2)+drag(0,moon,1)+drag(1,pin(28,100-k),-1,true)+
        tag(278,67,'本影半径 32',136,dusk,ice)+tag(278,108,'月球半径 11',136,dusk,ice)+
        words(278,145,'门槛 21 / 43',143,beamGold)+litTrack(0,n,-80,80),
        '月心水平偏 '+n+' 格，竖直偏 '+k+' 格，距影心 '+fmt(d,2)+' 格，'+zone+'。小于两半径和才有重叠，不大于两半径差可完全进入。假设满月时轨道偏高足够大，整段都能错开本影。'];
    }
    const area=(1-cos(n))/2,r=45,rim=series(41,j=>[r*sin(j*4.5),r*cos(j*4.5)]);
    const moon=place(263,98,dot(0,0,r,dusk,slate)+
      (n%360?shape([...rim,...rim.slice().reverse().map(([x,y])=>[x*cos(n),y])],ivory):'')+
      repeat(4,j=>dot(26*sin(j*86),26*cos(j*86),j+3,'#5e728121')),1,180*((n>180?1:0)+k));
    return [cosmos('离朔 '+n+'°','亮面 '+fmt(area*100,1)+'%')+moon+
      frame(27,57,146,88,4,4,slate)+curve(series(73,j=>[27+146*j/72,101+44*cos(j*5)]),beamBlue,2)+
      drag(0,pin(27+146*n/360,101+44*cos(n),gold),146/360)+litTrack(0,n,0,360),
      '转到 '+n+'°，'+(k?'旋转半圈后':'在原视角下')+'可见月面亮部约 '+fmt(100*area,1)+'%。左侧纵向从零到全部，水平为一周相位。忽略食和地球反照。'];
  }];
  register([
    ["geography.r848.004","月亮的亮面为什么会由缺到圆","月球靠反射阳光发亮。通常太阳照亮月球的一半，月球绕地球运行时，我们看到的受光部分所占比例不断改变，形成不同月相。从新月到满月，可见亮面逐渐增大，之后又逐渐减小。","本组为原创练习，未使用教材题号。 · 课标印刷第32页",'moonOverlap',0],
    ["geography.r848.005","为什么满月时不一定有月食","月食要让月球进入地球的影子，此时地球位于太阳和月球之间。月球绕地球的轨道平面相对地球公转轨道平面有倾角，多数满月时，月球从地影上方或下方经过。日食则是月球挡住了部分地区看到的太阳。","本组为原创练习，未使用教材题号。 · 课标印刷第32页",'moonOverlap',1]
  ],{moonOverlap});

  const skyCover=()=>['在十格观测板上移动遮云边界，再开关降水记录，核查两项天气要素能否相互替代。',[
    P('被云遮住',0,10,7,'成',1,6000),C('地面记录',['无降水','有降水'])
  ],([n,k])=>{
    const name=n<3?'晴':n<6?'少云':n<9?'多云':'阴';
    return [paperChart('云量 '+n+' 成',name)+repeat(10,j=>{
      const x=28+31*j;return tap(0,j+1,rect(x,45,30,67,j<n?mist:cobalt,2)+
        (j<n?cloud(x+15,76,.35,slate):'')+(k?droplet(x+15,136,deep,.53):''));
    })+slider(0,n,0,10,28,180,310),
      '天空被遮 '+n+' 成，云量记为'+name+'。独立的地面记录显示'+(k?'有':'无')+'降水。按钮用于区分记录项目，并非所有组合都代表同地同时的实况。'];
  }];
  const rainfall=q=>[q?'回放一次短时降雨。对照十分钟分段雨量与雷暴记录，辨别是降水特征还是累计量。':'给两条同样总量的记录配上不同时段。拖累计雨量，检查分级界线。此处只取 30～69 mm 交叉区。',[
    q?P('经过',0,80,40,'分',10,8000):P('累计',30,69,43,'mm',1,6700),
    C(q?'雷暴记录':'突出时段',q?['无','伴有']:['12 小时','24 小时'])
  ],([n,k])=>{
    if(q){
      const data=[0,0,6,10,2,0,0,0],count=n/10,total=sum(data.slice(0,count)),thunder=count>=4&&k;
      return [paperChart('已观测 '+n+' 分','共 '+total+' mm')+
        repeat(8,j=>tap(0,(j+1)*10,rect(25+j*39,53,36,93,j<count?paper:fog,2)+rect(25+j*39,146-8*data[j],36,8*data[j],j<count?deep:slate,2)))+
        (thunder?path('M170 41L151 65H163L156 84L183 55H169L181 41Z',gold,earth,1):'')+
        drag(0,line(24+39*count,48,24+39*count,151,clay,2)+pin(24+39*count,144),3.9)+slider(0,n,0,80,24,180,312),
        '前 '+n+' 分累计 '+total+' mm。'+(k?'第 4 段有雷暴。':'没有雷暴记录。')+'各格为 10 分钟雨量。开始和停止较快描述的是降水过程，不能据此直接套日雨量等级。'];
    }
    return [paperChart('总量 '+n+' mm',k?'24 小时':'12 小时')+repeat(2,j=>{
      const y=76+j*59,d=j?24:12;return words(177,y-10,d+' 时 · '+(j&&n<50?'大雨':'暴雨'),210,j===k?earth:slate)+
        bar(31,y,300,n,75,j===k?deep:water)+line(31+(j?50:30)*4,y-3,31+(j?50:30)*4,y+19,rose,2);
    })+slider(0,n,30,69),'在 '+(k?24:12)+' 小时内累计 '+n+' mm，按该时段记为'+(k&&n<50?'大雨':'暴雨')+'。两道红线分别是 12、24 小时暴雨分界 30 和 50 mm。'];
  }];
  const snowDepth=()=>['同一块地比较疏松雪与压实雪。守住水当量，查看改变体积和保留旧雪对积雪尺的影响。',[
    P('新增水当量',0,24,12,'mm'),C('等质量雪层',['较疏松','较紧实']),R('旧雪深',0,6,3,'cm')
  ],([n,k,b])=>{
    const layer=k?n/2:n;
    return [skyBoard('水当量 '+n+' mm','雪深 '+(layer+b)+' cm')+
      rect(16,152,160,6,tea)+rect(17,152-3*b,157,b*3,slate,1)+rect(17,152-(layer+b)*3,157,3*layer,ice,1)+
      repeat(31,j=>line(180,152-3*j,180+(j%5?6:14),152-3*j,paper,1))+arrow(203,98,234,98,amber)+
      vessel(248,60,76,92,n/25)+words(283,51,'融化新雪',121,ice)+litTrack(0,n,0,24),
      '假设新雪厚度为融水的 '+(k?5:10)+' 倍。'+n+' mm 水当量对应 '+layer+' cm 新雪，加上旧雪 '+b+' cm，读数 '+(layer+b)+' cm。两图示意尺不同，换算倍数随雪层而变。'];
  }];
  const frozenDrop=()=>['把时间停在接触树枝之前或刚刚接触的那一刻，观察哪一个已经呈固态。',[
    P('下落进度',0,100,72,'%',1,6500),C('观察重点',['过冷雨滴','冰雹'])
  ],([n,k])=>{
    const y=54+n*.78,f=n===100;
    return [skyBoard('接触进度 '+n+'%',k?'冰粒':f?'接触冻结':'过冷液滴')+
      repeat(2,j=>{const x=94+172*j;return fade(j===k?1:.47,curve([[x-66,145],[x-9,139],[x+54,145]],rock,7)+
        curve([[x+24,142],[x+48,125]],rock,4)+(j||f?bead(x,y,9,iceBlue,beamBlue):droplet(x,y,aqua,.91))+
        (f&&!j?line(x-14,136,x+33,138,beamBlue,5):'')+line(x-24,49,x-24,135,sea,1,'4 5'))})+litTrack(0,n,0,100),
      '下落 '+n+'%。'+(k?'右侧冰雹下落前已经是固态冰粒。':f?'左侧雨滴接触冷物体后结冰。':'左侧低温雨滴尚未接触，仍是液态。')+'仅比较相态，不按真实速度播放。'];
  }];
  const visibility=q=>[q?'在同一水平线上安排标靶。调整能见距离，再核对当地风和沙尘来源，比较 1 km 两侧的名称。':'让两幅同样模糊的远景对应不同观测记录。改变可见范围，检查照片之外还缺哪些证据。',[
    P('水平能见度',.1,9.9,1.2,'km',.1),q?C('现场证据',['弱风悬尘','风卷起沙尘'],1):C('附加资料',['仅远景','细小水滴','细颗粒物'])
  ],([n,k])=>{
    const explanation=q?k?(n<1?'需核强风与沙尘暴等级':'扬沙条件'):'符合悬浮特征':k===1?'倾向雾':k===2?'需核颗粒物与湿度':'资料不足';
    return [paperChart('能见 '+n+' km',q?'风沙观察':'远景观察')+
      rect(16,43,329,100,q?tea:sky)+repeat(20,j=>fade(.17+.83*Number((j+1)/2<=n),tree(23+(j+1)*15.5,138,.6)))+
      drag(0,line(23+n*31,68,23+n*31,147,deep,2)+pin(23+n*31,138),31)+
      tag(180,70,explanation,226)+slider(0,n,.1,9.9),
      '能见度 '+n+' km，树距 0.5 km。'+(q?(
        k?'风吹起地面沙尘。'+(n<1?'若为强风卷起大量沙尘，可进入沙尘暴或更强等级。':'符合扬沙区间。'):'弱风下细尘悬浮，考虑浮尘，先核风及来源。'):
        ['没有成分或湿度资料，无法区分。','额外观测到大量近地水滴，支持雾。','查到大量细颗粒，还要核对湿度和其他现象。'][k])];
  }];
  register([
    ["geography.r849.001","晴、少云、多云和阴怎样按云量区分","把整个天空分成十份，估计云遮住了几份。按天气预报基本术语，0～2成记晴，3～5成记少云，6～8成记多云，9～10成记阴。云量只说明云遮住天空的比例，是否降雨还要另看。","讲解资料及对应课标 · 课标印刷第11页",'skyCover'],
    ["geography.r849.002","同样的雨量为什么会报出不同等级","给一段降雨定级，要把累计雨量和累计时段配对。我国降水量等级表中，12小时累计30.0～69.9毫米为暴雨，24小时累计25.0～49.9毫米为大雨，50.0～99.9毫米为暴雨。","讲解资料及对应课标 · 课标印刷第11页",'rainfall',0],
    ["geography.r849.003","阵雨、雷阵雨和雨量等级各说明什么","阵雨往往突然开始又突然停止，雨势变化较大。阵雨同时伴有雷暴，才称为雷阵雨。描述一次降雨的起止和雷电情况，与按时段累计雨量定级，是两种不同的记录。","讲解资料及对应课标 · 课标印刷第11页",'rainfall',1],
    ["geography.r849.004","降雪量和积雪深度为什么不能直接换算","预报中的降雪量要把一段时间内落下的雪融成水，以水层厚度计，常用毫米。积雪深度量的是观测时地面雪层有多厚，常用厘米。雪的疏密、先前积雪和融化情况都会影响厚度。","讲解资料及对应课标 · 课标印刷第11页",'snowDepth'],
    ["geography.r849.005","冻雨和冰雹在什么时候结冰","遇到冻雨，接近地面的雨滴虽然温度低于零摄氏度，却仍是液态，碰到冷的树枝、电线等物体才冻结。冰雹在降落到地面之前就已经是坚硬的冰粒或冰块。","讲解资料及对应课标 · 课标印刷第11页",'frozenDrop'],
    ["geography.r849.006","同样看不清远处，怎样分辨雾和霾","雾主要由近地面悬浮的小水滴或冰晶组成，霾与大量细微颗粒物有关。判断时要结合湿度、颗粒物和天气现象观测。仅凭远景照片模糊，很难排除降雨、扬沙等其他原因。","讲解资料及对应课标 · 课标印刷第11页",'visibility',0],
    ["geography.r849.007","扬沙、浮尘和沙尘暴怎样辨认","浮尘常见于细尘悬浮而当地风较弱的时候。风把地面沙尘明显吹起时，若水平能见度从1千米到不足10千米，可记为扬沙；强风卷起大量沙尘使能见度不足1千米，则进入沙尘暴或更强等级。","讲解资料及对应课标 · 课标印刷第11页",'visibility',1]
  ],{skyCover,rainfall,snowDepth,frozenDrop,visibility});

  const wheatNotes=q=>[q?'回放清晨近地面温度。分别开关白霜和植株受冻记录，观察二者能否互相替代。':'在同一片麦田回放三个气象条件的逐日记录，检查与灌浆期重合的日期。仅看条件共现，不预测产量。',[
    P(q?'清晨时刻':'第几日',1,7,4,q?'时':'日'),C(q?'水汽记录':'作物时期',q?['干燥','表面有凝霜条件']:['正在灌浆','尚未灌浆']),C(q?'植株观察':'地表水分',q?['冻伤痕迹','无冻伤记录']:['偏少','充足'])
  ],([n,k,b])=>{
    const temp=[3,1,-1,-3,-2,0,2][n-1],frost=q&&temp<0&&k,hit=[0,0,1,1,0,1,0][n-1];
    const art=paperChart(q?temp+'℃':'第 '+n+' 日',q?(frost?'有白霜':'无可见霜'):hit?'三项同时出现':'条件未齐')+
      rect(16,137,148,20,b&&!q?rock:tea)+repeat(6,j=>{const x=27+j*24,y=85+(q&&!b?15:0)+5*sin(j*35);
        return line(x,140,x,y,forest,3)+oval(x,y-7,6,16,!q&&k?leaf:q&&b?leaf:amber)+line(x,126,x+10,107,leaf,3)+
          (frost?dot(x,y-20,4,paper,sea):'')})+
      (q?frame(186,53,155,86,6,6)+curve([3,1,-1,-3,-2,0,2].map((t,j)=>[186+25*j,96-12*t]),teal,2)+
        pin(186+25*(n-1),96-12*temp)+dash(186,96,341,96,deep):
        repeat(3,j=>words(268,60+39*j,['高温','干燥','有风'][j],148)+repeat(7,i=>rect(195+21*i,66+39*j,18,14,
          ['0111010','0011110','1011011'][j][i]==='1'?clay:fog,2,n===i+1?ink:paper))))+slider(0,n,1,7);
    return [art,q?n+' 时 '+temp+'℃。'+(k?'有凝霜所需的水汽。':'湿度低。')+(b?'没有冻伤观察记录。':'本次另有冻伤记录。')+'白霜是表面冰晶，冻伤要查植株。':
      '第 '+n+' 天，'+(k?'未到灌浆期。':'灌浆期。')+(b?'水分较足。':'水分偏少。')+(hit?'三项气象条件并存，需再结合作物时期与水分。':'三项气象条件没有同时出现。')];
  }];
  const marshCarbon=()=>['跟踪滨海湿地的一批碳。绿色为植物库，棕色为沉积物库，外移和释放单列。内部转移不增加合计量。',[
    P('观察进度',0,10,6,'期',1,7500),R('每期存入沉积物',2,6,5,'份'),R('每期释放',0,2,1,'份')
  ],([n,k,b])=>{
    const v=80-n*k,t=n*(k-b);
    return [paperChart('初始 80 份','现存 '+(v+t)+' 份')+
      rect(15,110,330,42,tea)+rect(16,91,330,20,water)+repeat(5,j=>tree(38+36*j,110,.7+v/210))+
      tag(264,63,'植物 '+v,127)+tag(264,132,'沉积物 '+t,128)+
      bar(29,125,157,t,80,earth)+slider(0,n,0,10),
      '第 '+n+' 期，每期由植被移入 '+k+' 份，释放 '+b+' 份。剩余植物碳 '+v+' 份，沉积物净留 '+t+' 份，累计释放 '+n*b+' 份。只跟踪同一批碳。'];
  }];
  const mudFlat=()=>['沿一轮潮汐回放，查看选定位置的水深。鱼与水鸟图标只表示适合进入的区域，不表示实际动物数量。',[
    P('潮汐进度',0,100,33,'%',1,8500),R('滩面位置',5,95,33,'%',1)
  ],([n,k])=>{
    const tide=(1-cos(n*3.6))*.5,y=145-80*tide,x=30+3*k,z=65+.8*k,d=z-y;
    return [paperChart('潮程 '+n+'%',d>0?'覆盖':'露滩或水边')+
      shape([[18,60],[340,148],[340,157],[18,157]],tea,rock,2)+
      shape([[30+300*(1-tide),y],[340,y],[340,147]],'#4fafd6ae')+
      (d>17?place(x,y+11,oval(0,0,12,6,deep)+path('M9 0L18 -7V7Z',deep)+dot(-6,-2,1.4,paper)):
      place(x,z,oval(0,-15,10,5,paper,slate)+dot(8,-22,4,slate)+line(10,-21,18,-20,clay,2)+line(1,-14,1,0,slate,2)))+
      drag(1,pin(x,z),3)+slider(0,n,0,100),
      '潮程 '+n+'%，测点在 '+k+'% 处。'+(d>0?'示意水深 '+fmt(d,1)+' 格。':'高出水面 '+fmt(-d,1)+' 格。')+'涨潮时鱼可进入滩地，退潮后泥面与浅水提供水鸟觅食空间。'];
  }];
  const waveRidge=()=>['保持入射波一致。调节礁区的耗能比例，比较向岸传播的波。按相同水深、周期下波能与波高平方成正比示意。',[
    P('波形前移',0,100,30,'%',1,5700),R('耗散比例',0,90,60,'%',5),R('入射波高',1,4,3,'m',.5)
  ],([n,k,a])=>{
    const f=Math.sqrt(1-k/100),v=series(221,i=>{
      const x=11+338*i/220,s=lerp(1,f,clamp((x-136)/80,0,1));
      return [x,86+8*a*s*sin(x*5-n*3.6)];
    });
    return [paperChart('向岸传播 →','波高 '+fmt(f*a)+' m')+shape([...v,[349,156],[11,156]],water)+curve(v,deep,2)+
      shape([[11,155],[125,139],[148,123],[182,115],[220,124],[259,144],[314,124],[349,98],[349,157]],tea,rock,1)+
      repeat(7,j=>dot(143+11*j,123-8*sin(30*j),6,clay))+slider(0,n,0,100),
      '相位进度 '+n+'%。波能耗散 '+k+'%，剩 '+(100-k)+'%。按此处简化条件，波高由 '+a+' m 变为约 '+fmt(f*a)+' m。真实礁区还受水深和地形影响。'];
  }];
  const bloomNotes=()=>['同一幅水色图下，逐日叠加已有监测记录。核对水色、低氧与其他证据能否相互替代。',[
    P('资料日期',1,6,4,'日'),C('记录组',['仅水色','附氧记录','另有毒素记录'])
  ],([n,k])=>{
    const data=[7,6,5,3,2,5],low=data[n-1]<=3;
    return [paperChart('第 '+n+' 日',k?'溶解氧 '+data[n-1]+' mg/L':'缺监测值')+
      rect(15,45,159,109,water)+repeat([8,16,26,35,30,17][n-1],i=>oval(33+i*43%124,62+i*17%79,14,6,'#42845ea0'))+
      frame(198,52,142,95,5,4)+(k?curve(data.map((v,j)=>[198+28*j,147-12*v]),deep,2)+pin(198+28*(n-1),147-12*data[n-1]):words(268,100,'无曲线资料',135))+
      slider(0,n,1,6),
      '第 '+n+' 日。'+(k?'溶解氧 '+data[n-1]+' mg/L，'+(low?'本组相对较低。':'需结合其他资料。'):'水色仅提供表面变化。')+
      (k===2?'另给出毒素检出记录。':'没有毒素证据，不能由颜色推断。')+'读图练习，不据此评价真实水域。'];
  }];
  const iceBreak=()=>['追踪岸边的两种冰。左侧冰层从陆地伸出，右侧斑块由海水冻结。比较崩离前后的连接状态。',[
    P('漂移进度',0,100,55,'%',1,7500),C('海面条件',['形成海冰','无海冰'])
  ],([n,k])=>{
    const x=203+.78*Math.max(0,n-40);
    return [skyBoard('进度 '+n+'%',n>40?'已分离':'仍连接')+
      rect(12,95,336,63,cobalt)+shape([[12,65],[81,92],[123,158],[12,158]],rock)+
      path('M12 47L92 80L203 80V112H99L12 71Z',iceBlue,silver,1)+
      rect(x,80,44,34,paper,1,silver)+line(96,95,348,95,beamBlue,1,'4 4')+
      (k?'':repeat(2,j=>rect(300+24*j,91,18,7,sky,3)))+
      words(139,65,'冰架',90,paper)+words(275,141,k?'无海冰':'薄片为海冰',121,paper)+slider(0,n,0,100),
      '进度 '+n+'%，陆上冰延伸的浮体'+(n>40?'崩离后漂走的一块成为冰山。':'仍与冰盖相连。')+(k?'未形成海冰。':'海面薄片由海水冻结形成。')+'厚度和漂移均为示意。'];
  }];
  register([
    ["geography.r849.008","干热风为什么影响冬小麦灌浆","华北、黄淮等冬麦区，小麦籽粒充实的阶段称为灌浆期。这时高温、空气干燥和一定的风速同时出现，容易使麦株失水过快，影响籽粒充实。农事安排要同时考虑气象预报、作物生长期和土壤水分。","讲解资料及对应课标 · 课标印刷第12页",'wheatNotes',0],
    ["geography.r849.009","没有白霜，作物也会遭受霜冻吗","霜是水汽在低温物体表面凝华形成的冰晶。霜冻是生长季的低温使作物受冻的现象。空气干燥时可能看不见白霜，作物却已受冻。判断农田受害情况，要看温度和植株的实际变化。","讲解资料及对应课标 · 课标印刷第12页",'wheatNotes',1],
    ["geography.r849.010","滨海湿地怎样储存蓝碳","海洋和海岸生态系统吸收并储存的碳常称为蓝碳。红树林、滨海盐沼和海草床都能储存碳。除了植物体，长期积水的土壤和沉积物也能保存大量有机碳。","讲解资料及对应课标 · 课标印刷第11页",'marshCarbon'],
    ["geography.r849.011","潮间带为什么轮流成为鱼和水鸟的觅食场","高潮与低潮时水边线之间的地带叫潮间带。涨潮时，鱼类能游进被海水覆盖的滩地觅食。退潮时，滩面逐渐露出，一些水鸟便于在浅水和泥滩寻找小动物。","讲解资料及对应课标 · 课标印刷第11页",'mudFlat'],
    ["geography.r849.012","珊瑚礁怎样减小海浪对岸线的冲击","海浪通过近岸浅水珊瑚礁时，部分波浪能量在礁区消耗，传到岸边的浪可能减弱。受损的礁体削减波浪的作用可能下降，岸线侵蚀风险随之增加。","讲解资料及对应课标 · 课标印刷第11页",'waveRidge'],
    ["geography.r849.013","近海藻类大量繁殖一定会造成危害吗","水中某些藻类短时间大量增殖，可能形成藻华。并非每次藻华都有害。有的藻类能产生毒素，有的大量聚集后会使水体缺氧，影响鱼类等生物。判断影响要结合种类和水质资料。","讲解资料及对应课标 · 课标印刷第11页",'bloomNotes'],
    ["geography.r849.014","南极岸边的冰架、冰山和海冰","南极大陆冰盖中的冰向海岸缓慢流动，延伸到海上、漂浮且仍与陆上冰体相连的部分可形成冰架。冰架边缘崩落并漂走的大冰块可成为冰山。海冰则主要由海水冻结形成。","讲解资料及对应课标 · 课标印刷第14页",'iceBreak']
  ],{wheatNotes,marshCarbon,mudFlat,waveRidge,bloomNotes,iceBreak});

  const waterHeights=q=>[q?'剖面上移动模拟测压水面，比较地面出水与井内上升。蓝线高于井口时，才可能自行出水。':'把湖底和平均海平面分别作为量尺起点，分开读取水深和负海拔。这里用假定湖面变化练读数。',[
    q?P('测压水面标高',10,90,58,'m'):P('水面标高',-470,-390,-435,'m',5),q?R('井口标高',25,80,50,'m'):R('湖底标高',-700,-500,-650,'m',10)
  ],([n,k])=>{
    const y=u=>q?152-1.2*u:52-.14*u;
    if(q)return [paperChart('测压 '+n+' m','井口 '+k+' m')+
      rect(18,y(k),324,158-y(k),tea,1)+rect(18,142,324,15,deep,2)+rect(155,y(k)-4,42,159-y(k),fog,1,slate)+
      rect(159,y(Math.min(n,k)),34,153-y(Math.min(n,k)),water,1)+
      (n>k?path('M179 '+y(k)+'q12 -15 36 -3','none',deep,5):'')+
      drag(0,line(18,y(n),342,y(n),deep,2,'4 4')+pin(46,y(n)), -1.2,true)+drag(1,pin(317,y(k)),-1.2,true)+slider(0,n,10,90),
      '示意水头相对井口 '+(n-k)+' m。'+(n>k?'有自流条件。':'不能靠该水头自行出流。')+'测压水面表示压力条件，不能直接得出可长期提供多少水。'];
    return [paperChart('湖面 '+n+' m','水深 '+(n-k)+' m')+shape([[16,44],[85,y(n)],[137,y(k)],[224,y(k)],[295,y(n)],[340,63],[340,156],[16,156]],tea,earth,2)+
      shape([[85,y(n)],[137,y(k)],[224,y(k)],[295,y(n)]],water,deep,1.5)+dash(23,52,342,52,deep)+words(180,70,'海平面 0 m',145)+
      drag(0,pin(110,y(n)),-.14,true)+drag(1,pin(170,y(k)),-.14,true)+slider(0,n,-470,-390),
      '湖面标高 '+n+' m，湖底 '+k+' m。水深 = '+n+' − ('+k+') = '+(n-k)+' m。负数只说明在零基面下方。'];
  }];
  const coastFlux=delta=>[delta?'假设河流改变入海口。看旧口与新口收支如何同时改变，岸段位移只作定性演示。':'改变入海径流携带的泥沙，再测相同水深处的相对光照。比较上游减沙对近岸透光的影响。',[
    delta?P('改道后经过',0,8,5,'期',1,7500):P('上游输沙指数',0,10,6,'档'),
    delta?R('每期带走量',1,5,3,'份'):R('对照水深',1,6,3,'格'),delta?C('主流入口',['改到新口','仍在原口']):C('进入水体',['全部','一半'])
  ],([n,k,b])=>{
    if(delta){
      const diff=j=>(j!==b?6:0)-k;
      return [paperChart('第 '+n+' 期','带走 '+k+' 份')+rect(14,45,332,109,water)+
        rect(14,45,55,109,grass,1)+repeat(2,j=>{const y=71+54*j,x=159+diff(j)*n*2;
          return rect(68,y-27,x-68,54,grass,0)+curve([[23,99],[45,99],[68,y],[x,y]],deep,j===b?2:9)+
            line(x,y-25,x,y+25,clay,2)+words(292,y+5,(j?'新口 ':'旧口 ')+n*diff(j),104);
        })+dash(159,43,159,156,slate)+slider(0,n,0,8),
        '主流在'+(b?'旧':'新')+'口，每期输入 6 份。各带走 '+k+' 份。第 '+n+' 期，旧口净 '+n*diff(0)+'，新口净 '+n*diff(1)+' 份。图中虚线是原岸，不据此换算真实后退距离。'];
    }
    const v=b?n/2:n,f=x=>Math.exp(-.045*v*x);
    return [paperChart('近海示意','相对光照 '+fmt(f(k)*100,1)+'%')+
      repeat(6,j=>rect(12,46+j*18,336,18,water,0)+fade(1-f(j+.5),rect(12,46+j*18,336,18,rock,0)))+
      repeat(4,j=>fade(f(k),arrow(47+j*89,49,47+j*89,46+18*k,lemon,5)))+
      drag(1,line(17,46+k*18,342,46+k*18,deep,2)+pin(179,46+k*18),18,true)+slider(0,n,0,10),
      '上游 '+n+' 档，入海相对指数 '+v+'。深 '+k+' 格处剩 '+fmt(f(k)*100,1)+'%。假设透光按深度指数衰减，不作为真实海域测值。'];
  }];
  const lockStage=lift=>[lift?'看侧面断面。选择闸室或承船厢，拖到中途，观察随船一起移动的是水面还是整个容器。':'跟随货船从五大湖向圣劳伦斯河水系下行。这里只放一个代表性船闸，比较进入与离开时的水位。',[
    P('通行进度',0,100,43,'%',1,9300),lift?C('设施',['闸室','升船机']):C('航向',['向海','向湖']),R('水位差',5,35,25,'m',5)
  ],([n,b,d])=>{
    const liftBox=lift&&b,t=!lift&&b?100-n:n,phase=clamp((t-28)/44,0,1),x=t<28?40+t*5:t>72?180+(t-72)*5:180,y=69+2*d*phase;
    const low=69+2*d;
    return [paperChart('进度 '+n+'%',t<28?'高位相平':t>72?'低位相平':liftBox?'厢体升降':'闸内调水')+
      rect(10,69,106,89,water,0)+rect(244,low,106,158-low,water,0)+rect(116,y,128,liftBox?17:158-y,water,0)+
      line(115,t>28?54:88,115,157,slate,5)+line(245,t<72?54:low+17,245,158,slate,5)+
      (liftBox?line(117,y+17,243,y+17,deep,4):'')+
      place(x,y-3,path('M-20 -5H22L15 7H-12Z',clay)+rect(-9,-15,17,10,paper,1,deep))+
      slider(0,n,0,100),
      '进度 '+n+'%，两侧水位差 '+d+' m。所在水面比低位高 '+fmt((1-phase)*d,1)+' m。'+
        (lift?b?'承船厢底随船下降。':'固定闸室内的水位降低。':b?'向湖上行，水面升高。':'向海下行，水面降低。')+'两端以水位相齐后通行为条件。示意单级。'];
  }];
  const cyclone=()=>['固定气旋结构，让测站沿相对路径穿过环带。改变偏离中心的距离，比较两次峰值之间的起伏。只读示意图。',[
    P('沿路径移动',-60,60,-14,'格',1,9200),R('偏离中心',0,45,7,'格')
  ],([n,k])=>{
    const f=x=>8+80*Math.exp(-(((Math.hypot(x,k)-27)/11)**2)),x=266+n*1.18,Y=x=>152-f(x);
    return [cosmos('相对路径 '+n,'强度 '+fmt(f(n),0))+
      repeat(12,j=>place(92,100,path('M16 0Q28 -3 37 12Q48 29 39 44','none',j%2?beamBlue:iceBlue,6),1,j*30))+
      dot(92,100,28,'none',amber,11)+line(32,100+k,152,100+k,sand,2)+drag(0,pin(92+n,100+k),1)+
      frame(195,53,142,99,6,4,slate)+curve(series(121,j=>[195+j*1.18,Y(j-60)]),beamGold,2)+drag(0,pin(x,Y(n)),1.18)+litTrack(0,n,-60,60),
      '偏心 '+k+' 格，当前位置离中心 '+fmt(Math.hypot(n,k))+' 格。强度指标 '+fmt(f(n))+'。'+(k<27?'相对路径两次经过强环带，中间可能暂弱。':'相对路径没有贯穿强环带的内侧。')+'曲线用示意峰形，不提供预报。'];
  }];
  register([
    ["geography.r849.015","死海水面的负海拔表示什么","海拔以平均海平面为起算面，低于这一面的地点可标为负值。死海水面比平均海平面低约四百多米。湖面的负海拔描述它所处的高度，湖水深度则要比较湖面和湖底。","讲解资料及对应课标 · 课标印刷第11页",'waterHeights',0],
    ["geography.r849.018","澳大利亚大自流盆地怎样支持牧业","澳大利亚大自流盆地部分地下含水层中的水承受压力。钻井到达含水层后，水会沿井上升，有些井能自行出水，为内陆牧场提供牲畜饮水。能自流并不意味着供水量没有限度。","讲解资料及对应课标 · 课标印刷第14页",'waterHeights',1],
    ["geography.r849.022","黄河改道后旧河口的岸线为什么会后退","1976年黄河下游入海流路由刁口河改走清水沟，原河口得到的河流泥沙大为减少。海浪和海流仍能带走泥沙，部分旧岸段便向陆地一侧退缩。同一三角洲不同岸段可出现不同变化。","讲解资料及对应课标 · 课标印刷第16页",'coastFlux',1],
    ["geography.r849.016","陆地泥沙怎样影响澳大利亚大堡礁海域","澳大利亚大堡礁附近的陆地上，暴雨径流能把裸地的细土带入河流并输往近海。悬浮泥沙增加会降低水体透光性，影响水下海草和珊瑚生长。保护近海也需要关注上游土地利用。","讲解资料及对应课标 · 课标印刷第14页",'coastFlux',0],
    ["geography.r849.019","五大湖的货船怎样通向大西洋","北美五大湖经圣劳伦斯河水系通向大西洋。美国和加拿大共同利用这条水路，船闸帮助船舶克服湖泊和河段之间的水位差。符合航道条件的货船可把内陆港口与远洋市场连起来。","讲解资料及对应课标 · 课标印刷第12页",'lockStage',0],
    ["geography.r849.023","长江船舶怎样跨过三峡大坝的水位差","三峡大坝上下游有明显水位差。船舶可以进入一级级闸室，随着水位变化逐级升降。符合通行条件的船舶也可以进入装有水的承船厢，由升船机带着船和水一起升降。","讲解资料及对应课标 · 课标印刷第16页",'lockStage',1],
    ["geography.r849.021","台风眼经过时为什么风雨会暂时减弱","结构清楚的台风中心可有风力较弱的台风眼，眼外环绕的眼壁常有强风和强降雨。若风眼正好经过测站，测站可能先后两次受眼壁影响。短暂转静不能用来判断台风影响已经结束。","讲解资料及对应课标 · 课标印刷第17页",'cyclone']
  ],{waterHeights,coastFlux,lockStage,cyclone});

  const inletLine=rail=>[rail?'沿站序追踪兰新高铁。颜色表示所在省区，重复进入同一省份时，经过次数与省区种类数会不同。':'比较黑海到地中海之间相连的海域与两处狭窄海峡。倒转路线，检查先后顺序。',[
    P('走到第几处',1,rail?7:5,3,'',1,8800),C('方向',rail?['向西','向东']:['向地中海','向黑海'])
  ],([n,k])=>{
    const names=rail?['兰州','西宁','张掖','酒泉','哈密','吐鲁番','乌鲁木齐']:['黑海','博斯普鲁斯海峡','马尔马拉海','达达尼尔海峡','爱琴海'];
    const zones=rail?['甘肃','青海','甘肃','甘肃','新疆','新疆','新疆']:['海域','海峡','海域','海峡','海域'];
    const a=k?names.length-n:n-1,X=j=>324-j*(288/(names.length-1)),Y=j=>rail?[125,131,81,78,98,113,61][j]:[63,80,96,119,135][j];
    const route=series(names.length,j=>[X(j),Y(j)]),seq=(k?zones.slice().reverse():zones).slice(0,n);
    return [paperChart(names[a],zones[a])+rect(14,43,332,114,rail?grass:tea)+curve(route,rail?slate:deep,rail?5:10)+
      repeat(names.length,j=>tap(0,k?names.length-j:j+1,
        rail?dot(X(j),Y(j),12,[amber,forest,amber,amber,plum,plum,plum][j],ink,1):
        oval(X(j),Y(j),j%2?9:21,j%2?6:18,water,deep,1)))+pin(X(a),Y(a))+slider(0,n,1,names.length),
      '从'+(k?names[names.length-1]:names[0])+'方向起，第 '+n+' 处到'+names[a]+'。'+(rail?'经过 '+new Set(seq).size+' 个不同省区，跨省界 '+seq.filter((s,j)=>j&&s!==seq[j-1]).length+' 次。':
       '已通过或抵达 '+seq.filter(s=>s==='海峡').length+' 道海峡。爱琴海属于地中海。')+'连通示意，不按距离比例。'];
  }];
  const animalCross=()=>['跟踪一组迁徙中的藏羚羊。桥下通道提供垂直分隔，在公路处比较车辆与羊群通过的时刻。',[
    P('经过时刻',0,100,43,'格',1,7600),C('交叉方式',['铁路桥下','公路平交']),R('车通过时刻',20,80,50,'格')
  ],([n,k,b])=>{
    const x=180+clamp(n-b,-40,40)*3.7,y=154-n*1.08,near=abs(n-50)<=10&&abs(n-b)<=8;
    const animal=(x,y)=>oval(x,y,9,4,rock)+dot(x+7,y-5,4,earth)+line(x+6,y-5,x+3,y-14,ink,1.8);
    const herd=animal(166,y)+animal(184,y+3)+animal(195,y-2),bridge=rect(14,86,332,28,slate)+dash(17,100,343,100,paper)+rect(x-14,92,28,16,amber,3);
    return [paperChart('时刻 '+n,k?near?'时段重合':'分开检查':'上下分层')+rect(12,42,336,118,grass)+
      rect(156,42,48,118,tea,1)+(k?bridge+herd:herd+fade(.68,bridge))+tag(77,66,k?'平交路':'上层桥面',111)+tag(280,138,k?'同层穿越':'下层通道',119)+slider(0,n,0,100),
      '第 '+n+' 格，车辆在 '+b+' 时刻到达交叉点。'+(k?'羊群占用 40 至 60 格，车辆占用 '+(b-8)+' 至 '+(b+8)+' 格，'+(abs(50-b)<=18?'时段相交。':'时间错开。'):'桥上铁路与桥下通道空间分开。')+'仅比较空间与时间关系。'];
  }];
  const tourismLayers=()=>['沿示意山谷移动观景标记。把冰川视野、可到达记录与保护范围分开查，再叠读三项资料。',[
    P('示意点号',1,5,3,'',1,6700),C('图层',['冰川','通达','保护范围','叠合'],3)
  ],([n,k])=>{
    const candidates=[[0,1,0],[1,1,0],[1,0,0],[1,1,1],[1,1,0]],data=candidates[n-1];
    return [paperChart('示意点 '+n,k===3?'三层叠合':['可见景观','通达记录','保护标识'][k])+
      repeat(5,j=>peak(41+68*j,109,.87))+curve([[30,124],[87,110],[148,128],[214,100],[271,120],[333,115]],iceBlue,22)+
      repeat(5,j=>tap(0,j+1,repeat(3,t=>k===t||k===3?
        rect(22+68*j,112+t*14,44,12,candidates[j][t]?[deep,forest,rose][t]:fog,1):'')+
        dot(44+68*j,87,8,j===n-1?gold:paper,ink)))+slider(0,n,1,5),
      '点 '+n+'，'+['蓝色表示有冰川视野。','绿色表示有通达记录。','红色表示落入保护范围。','三项资料合看，'+(data[0]&&data[1]&&!data[2]?'满足这轮纸面筛选。':'不满足这轮纸面筛选。')][k]+'仅为读图示意，无实际路线含义。'];
  }];
  const saltIndustry=()=>['追踪虚构的盐湖生产订单。按每期完成批次比较前后环节，区分原料到厂与产品交付。',[
    P('订单进度',0,6,4,'期',1,7100),R('每期加工能力',1,4,2,'批')
  ],([n,k])=>{
    const a=3*n,b=n*Math.min(3,k),c=Math.max(0,n-1)*Math.min(3,k);
    return [paperChart('第 '+n+' 期','待加工 '+(a-b)+' 批')+
      oval(53,95,43,20,water,deep)+repeat(5,j=>dot(29+11*j,94+j%2*8,5,paper,slate))+
      arrow(96,95,135,95)+house(178,110,1.62)+arrow(208,95,252,95)+repeat(4,j=>rect(260+22*j,68,18,47,leaf,2))+
      repeat(3,j=>tag(56+j*124,141,['到厂 ','加工 ','交付 '][j]+[a,b,c][j],103))+slider(0,n,0,6),
      '第 '+n+' 期，每期有 3 批原料，产能 '+k+' 批。完成 '+b+' 批，交付滞后一期，已交付 '+c+' 批。以同一订单编号跟踪，不能把批数当成加工前后的质量。'];
  }];
  register([
    ["geography.r849.020","土耳其海峡怎样连接黑海和地中海","从黑海驶向地中海，船舶先经博斯普鲁斯海峡进入马尔马拉海，再经达达尼尔海峡进入爱琴海。爱琴海属于地中海。两道狭窄海峡共同影响黑海沿岸港口的对外海运。","讲解资料及对应课标 · 课标印刷第12页",'inletLine',0],
    ["geography.r849.026","兰新高铁为什么在示意图上两次经过甘肃","兰新高铁从甘肃兰州出发，经青海西宁，再进入甘肃，经过张掖、酒泉等地，向西经新疆哈密、吐鲁番到达乌鲁木齐。判断列车沿途经过的省区，要按站点顺序看清每次越过的省界。","讲解资料及对应课标 · 课标印刷第16页",'inletLine',1],
    ["geography.r849.024","藏羚羊迁徙怎样跨越青藏铁路和公路","可可西里一带的藏羚羊在迁徙季会跨越交通线。铁路可用五北大桥等桥下空间保持通路，公路上还有在羊群到来时临时停放车辆、让羊群通过的做法。前者利用空间分离，后者利用时间错开。","讲解资料及对应课标 · 课标印刷第6页",'animalCross'],
    ["geography.r849.017","阿尔卑斯山的冰川景观怎样吸引游客","瑞士阿尔卑斯山的少女峰—阿莱奇地区，高峰、冰川和冰川塑造的山谷共同形成醒目的高山景观。规划观景路线时，要把冰川分布、可到达的观景点和保护范围叠合起来看。","讲解资料及对应课标 · 课标印刷第14页",'tourismLayers'],
    ["geography.r849.025","柴达木盆地的盐湖怎样提供钾肥原料","青海柴达木盆地的察尔汗盐湖蕴藏丰富的钾盐。采盐船采集的光卤石含有钾，可送到生产车间加工成氯化钾等产品。盐湖矿产开采和钾肥生产由此连接到农业生产。","讲解资料及对应课标 · 课标印刷第16页",'saltIndustry']
  ],{inletLine,animalCross,tourismLayers,saltIndustry});

  // The diagrams below use chronology and relationships in the catalog.
  // Themed classroom cards are abstract summaries, never attributed quotations.
  const bandung=q=>{
    const shared=['反对殖民','维护和平','加强合作'],distinct=['制度选择','政策立场'];
    return [[
      '核对 1955 年万隆会议材料。逐张把亚非代表关注的共同议题与各方保留的立场分栏，观察共识范围。',
      '把两份课堂改写的论点叠合。甲乙有共同关切，也各有不同立场。切换筛选条件，看遗漏了哪类信息。',
      '移动代表观点的交集图。从分歧到共识，比较将不同意见留在讨论中与要求全部立场相同。'
    ][q],[P('查看第几条',1,5,3,'条',1,8100),C('关注',[['共同议题','各自保留'],['共同诉求','差异'],['共同基础','不同立场']][q])],([n,k])=>{
      const labels=[shared[0],distinct[0],shared[1],distinct[1],shared[2]],is=[0,1,0,1,0],hits=is.slice(0,n).filter(i=>i===k).length;
      const note=k?'各方的制度与政策立场不需完全相同。':'反殖民、和平与合作提供共同基础。';
      let art=paperChart('万隆 · 第 '+n+' 条',labels[n-1]);
      if(q===0)art+=repeat(2,j=>{const y=68+60*j;
        return tag(70,y,j?'保留':'共识',99)+repeat(5,i=>tap(0,i+1,dot(144+43*i,y,13,i<n&&is[i]===j?(j?amber:teal):fog,j===k?ink:sea,j===k?2:1)+words(144+43*i,y+5,i+1,20)));
      });
      if(q===1)art+=repeat(5,i=>tap(0,i+1,rect(16+67*i,47,62,105,i+1===n?paper:fog,5)+
        words(46+67*i,70,labels[i],57)+repeat(2,j=>tag(46+67*i,96+35*j,i<n?is[i]?label(j):'同':'…',39,
          i<n&&is[i]===k?is[i]?peach:mint:paper))));
      if(q===2)art+=oval(138,99,99,55,k?peach:sky,teal)+oval(222,99,99,55,'#8bd6bc88',forest)+
        words(82,104,'甲',31)+words(279,104,'乙',31)+repeat(5,i=>tap(0,i+1,dot([180,83,180,271,180][i],[68,125,98,125,128][i],10,i<n&&is[i]===k?clay:paper,ink)));
      return [art+slider(0,n,1,5),'第 '+n+' 条「'+labels[n-1]+'」在'+(is[n-1]?'差异':'共识')+'栏。前 '+n+' 条有 '+hits+' 条符合当前筛选。'+note+'图中数字是课堂议题条数，不表示会议票数。'];
    }];
  };
  const qinPhase=()=>['切换政权层与旧地名层。检查同样一批名称在统一前后是否仍能据此统计独立政权。图示前后格局，不按灭国过程逐年展开。',[
    P('材料阶段',1,3,2,'',1,6900),C('符号所指',['政权','地域名称'])
  ],([n,k])=>{
    const names=['秦','韩','赵','魏','楚','燕','齐'],one=!k&&n>1;
    return [paperChart(['战国七雄示意','前 221 年统一','统一后材料'][n-1],k?'地域名称':'政权格局')+
      (one?rect(14,46,332,101,mint,12,forest,2)+words(180,78,'秦朝',200,forest,21):'')+
      repeat(7,j=>tag(40+j*46,one?114:99,names[j],38,one?mint:k?sand:[sky,mint,wash,peach,tea,grass,water][j],one?slate:ink))+
      slider(0,n,1,3),
      '第 '+n+' 幅，'+(k?'地名层仍可显示旧称，不据此计算政权数。':one?'外框为统一后的秦朝，框内只表示地域旧名。':'分列七雄示意。')+'政权格局与名称是否沿用应分开核查。'];
  }];
  const alliances=()=>['固定战前三国同盟与三国协约两组，再核对意大利参战时的归属。只表示课程中点名的关系。',[
    P('时间截面',1,3,2,'',1,7200),C('核对',['战前组合','意大利动向'],1)
  ],([n,k])=>{
    const x=n===1||!k?102:n===2?180:258,tagLine=['战前','1914 年','1915 年参战'][n-1];
    return [paperChart(tagLine,k?'查参战方':'查旧组合')+
      rect(16,46,141,108,tea)+rect(204,46,141,108,sky)+repeat(2,j=>tag(87,65+28*j,['德国','奥匈帝国'][j],122))+
      repeat(3,j=>tag(275,60+27*j,['英国','法国','俄国'][j],109))+
      (k?arrow(102,137,x,137,clay,2):'')+tag(x,138,'意大利',118,forest,paper)+slider(0,n,1,3),
      tagLine+'，'+(k?['曾属三国同盟。','此时还不能由战前条约推断它已为哪方参战。','意大利加入协约国一方参战。'][n-1]:'左组为战前三国同盟，右组为三国协约，保留旧分组作参照。')+'颜色仅区分分组。'];
  }];
  const diplomacy=q=>{
    const events=[
      [[1953,'首次提出'],[1954,'共同倡导']],
      [[1972,'发表上海公报'],[1978,'发表建交公报'],[1979,'正式建交']],
      [[1115,'建立金朝'],[1125,'金灭辽']]
    ][q],start=events[0][0],end=events[events.length-1][0],names=['和平共处五项原则','中美关系','辽与金'];
    return [[
      '沿材料顺序查看首次提出与共同倡导的年份。切换伙伴资料，保持中国与两国分别倡导的关系。',
      '拖到某一年。对照走向正常化、宣布安排和正式建交，计算两个时间节点之间隔了多少个年份。',
      '沿年尺对照两条政权带。移动核对线，观察建立金朝和辽朝退出这一阶段之间的时间跨度。'
    ][q],[P('材料年份',q===0?1952:start,end,q===0?1953:end-1,'年',1,7600),
      C('对照',[['印度','缅甸'],['以访华为起点','以建交公报为起点'],['突出辽','突出金']][q])],
    ([n,k])=>{
      const a=q===0?1952:start,X=t=>30+300*(t-a)/(end-a),last=events.filter(r=>r[0]<=n).at(-1),current=last?last[1]:'尚未到起点';
      const focus=q===0?(k?'缅甸':'印度'):q===1?(k?'1978 年建交公报':'1972 年访华'):(k?'金朝':'辽朝');
      let art=paperChart(names[q],n+' 年')+line(30,128,330,128,slate,3);
      if(q===0)art+=tag(71,75,'中国',94)+arrow(122,75,213,75,n===1954?teal:sea)+tag(272,75,focus,115,n===1954?mint:paper);
      if(q===1)art+=rect(X(k?1978:1972),81,330-X(k?1978:1972),21,mint,4)+words(180,60,current,306);
      if(q===2)art+=repeat(2,j=>rect(30,46+j*39,300,30,j===k?mint:fog)+words(180,67+39*j,j?'金朝':'辽朝',160))+
        line(330,46,330,76,rose,5);
      return [art+repeat(events.length,j=>tap(0,events[j][0],dot(X(events[j][0]),128,6,teal)))+
        drag(0,line(X(n),112,X(n),152,clay,2)+pin(X(n),128),300/(end-a))+slider(0,n,a,end),
        n+' 年，最近节点为'+current+'。聚焦'+focus+'。'+(q===0?'两次共同倡导按国家分别阅读。':q===1?'与所选基准年相差 '+abs(n-(k?1978:1972))+' 年。日期的月日要另查。':'始于 1115 年，两端年份差 10 年。年尺不能反映具体月日。')];
    }];
  };
  const pitSection=()=>['逐层回放形成过程。观察同一深度能否出现来自两次堆积的遗物。保留未扰动剖面，再叠入坑口。',[
    P('堆积进程',1,4,3,'期',1,7300),R('坑底深度',40,90,76,'cm'),C('观察标记',['左侧','坑内'])
  ],([n,d,k])=>{
    const y=58+d,cut=n>=3,fill=n===4;
    return [paperChart('第 '+n+' 期',n===1?'下层':n===2?'增加上层':n===3?'开挖':'回填')+
      rect(21,99,318,57,rock,1)+(n>=2?rect(21,58,318,41,tea,1):'')+
      (cut?shape([[185,56],[208,y],[284,y],[313,56]],fill?sand:ice,clay,2):'')+
      repeat(2,j=>{const x=j?248:108,v=j?y-8:126;
        return (!j||fill?place(x,v,path('M-11 -7L9 -8L15 1L-6 6Z',peach,earth,1.6)):'')+(j===k?dot(x,v,15,'none',rose,2):'')})+
      dash(24,126,337,126,paper)+slider(0,n,1,4),
      '第 '+n+' 期，坑深参数 '+d+' cm。'+(k?fill?'坑内标记物随回填进入，比原层晚。':'坑内回填标记尚未出现。':'左侧标记在未扰动的下层。')+'水平虚线只比较深度，不直接代表同时期。'];
  }];
  register([
    ["history.bandung-afro-asian-cooperation-in-cold-war-context","用参会国与共同议题认识万隆会议在去殖民化中的作用","1955年，亚非国家和地区的代表在印度尼西亚万隆开会，就反对殖民主义、维护和平和加强合作形成共识。各方仍保留各自的政策立场。","统编版（2018年审定） · 九年级下册 · 印刷第 87 页",'bandung',0],
    ["history.bandung-voices","从发言中的分歧和共同关切理解求同存异","1955年万隆会议上，亚非国家的社会制度、意识形态等存在差异。周恩来提出求同存异，主张从反对殖民主义、维护民族独立等共同诉求出发，争取合作。","统编历史（五四学制·2019年审定教材） · 世界历史第二册 · 印刷第 88 页",'bandung',1],
    ["history.r847.062","万隆会议上的求同存异","1955年，亚非会议在印度尼西亚万隆举行。面对各国制度和观点的差异，周恩来提出“求同存异”，倡导从反对殖民主义、维护和平等共同愿望出发开展合作。","本组为原创练习，未使用教材题号。 · 课标印刷第24页",'bandung',2],
    ["history.qin-unification-timeline","用时序比较秦统一前后的政权格局","公元前221年，秦灭六国，嬴政称皇帝，秦朝建立。判断地图所示的政治格局，要看六国名称指独立政权还是旧地名。","统编版 · 七年级上册 · 印刷第 52 页",'qinPhase'],
    ["history.wwi-rivalry-and-prewar-alliance-structure","用条约、殖民地图和军费资料解释一战前的欧洲竞争","德国、奥匈帝国和意大利组成三国同盟，英国、法国和俄国形成三国协约。意大利后来于1915年加入协约国一方参战，战前结盟与参战阵营有别。","统编版（2018年审定） · 九年级下册 · 印刷第 35 页",'alliances'],
    ["history.r844.015","独立自主的和平外交与和平共处五项原则","新中国成立后奉行独立自主的和平外交政策。1953年周恩来首次提出和平共处五项原则，即互相尊重主权和领土完整、互不侵犯、互不干涉内政、平等互利、和平共处。1954年中国分别同印度、缅甸共同倡导这些原则。","本组为原创练习，未使用教材题号。 · 课标印刷第24页",'diplomacy',0],
    ["history.r844.017","从尼克松访华到中美正式建交","1972年尼克松访华，中美双方发表《上海公报》，两国关系开始走向正常化。1978年双方发表建交公报，1979年1月1日中美正式建立外交关系。","本组为原创练习，未使用教材题号。 · 课标印刷第24页",'diplomacy',1],
    ["history.r848.019","完颜阿骨打建金与辽朝灭亡","完颜部逐渐统一女真各部。阿骨打起兵抗辽，1115年建立金朝，推行制度改革，发展生产。金与北宋约定夹击辽，1125年金灭辽，北方政权格局随之改变。","本组为原创练习，未使用教材题号。 · 课标印刷第13页",'diplomacy',2],
    ["history.r847.001","遗址地层和遗物的相对年代","在没有翻动的堆积中，下层一般比上层形成得早。后人挖井、掘坑可以让较晚的遗物进入较深的位置，判断年代必须先看层位和扰动。","本组为原创练习，未使用教材题号。 · 课标印刷第12页",'pitSection']
  ],{bandung,qinPhase,alliances,diplomacy,pitSection});

  const thresholdLab=q=>['虚构科技节登记册。移动周岁标记，检查不同活动的年龄范围。高亮条件只对本行生效。',[
    P('已满周岁',6,15,10,'岁',1,7700),C(q?'核对事项':'参加项目',['标本展','模型展','讲解组'],q?2:1),R('模型展起点',8,12,10,'岁')
  ],([n,k,b])=>{
    const match=[n<10,n>=b,n>=12&&n<15],rules=['未满 10 岁','已满 '+b+' 岁','满 12 未满 15'],X=j=>116+(j-6)*24;
    return [paperChart(n+' 周岁',match[k]?'本行符合':'本行不符')+
      repeat(3,j=>tap(1,j,words(57,65+j*40,['标本展','模型展','讲解组'][j],82)+
        repeat(10,u=>dot(X(u+6),60+j*40,9,[u<4,u+6>=b,u>=6&&u<9][j]?teal:fog,j===k?deep:paper))))+
      drag(0,line(X(n),42,X(n),154,clay,2)+pin(X(n),60+k*40),24)+slider(0,n,6,15,116,181,216),
      '标记 '+n+' 周岁，从 6 岁到 15 岁。所选活动条件为'+rules[k]+'。模型展起点 '+b+' 周岁。'+(q?'另两项各有自己的条件和依据。':'“已满”计入界点，“未满”不算界点。')];
  }];
  const schoolTime=q=>[q?'从 18 时开始一项需要 30 分钟的任务，拖回放时针。比较中间暂停与始终专心两条记录。':'点选周几，按实际在校时长累计。切换活动范围，比较在校时长与课外集体活动。',[
    q?P('已经过',0,60,31,'分'):P('记录到周几',1,5,4,'',1,7100),q?R('暂停',0,30,10,'分'):R('周三实际在校',0,7,4,'时'),q?R('开始暂停',5,25,15,'分'):C('显示',['在校时间','集体活动'])
  ],([n,k,b])=>{
    if(q){
      const work=Math.min(30,n-clamp(n-b,0,k)),clock=m=>timeOf(18+m/60);
      return [paperChart(clock(n),'完成 '+work+' 分')+
        repeat(2,j=>{const y=71+57*j;return words(180,y-9,j?'暂停 '+k+' 分':'连续 30 分',280)+
          rect(30,y,300,18,fog)+rect(30,y,150,18,teal)+(j?rect(30+b*5,y,k*5,18,amber)+rect(30+5*(b+k),y,5*(30-b),18,teal):'')})+
        drag(0,line(30+n*5,66,30+n*5,92,rose,2)+line(30+n*5,123,30+n*5,151,rose,2)+pin(30+n*5,80),5)+slider(0,n,0,60,30,180,300),
        '现在 '+clock(n)+'。第二次从 '+clock(b)+' 开始暂停 '+k+' 分钟，工作已完成 '+work+' 分钟，预计 '+clock(30+k)+' 完成。连续做的完成时刻为 18:30。'];
    }
    const all=[6,7,k,6,5],act=[1,1,Math.min(1,k),1,0],v=b?act:all;
    return [paperChart('本周前 '+n+' 天','共 '+sum(v.slice(0,n))+' 时')+
      repeat(5,j=>tap(0,j+1,rect(23+65*j,145-all[j]*13,53,all[j]*13,j<n?water:fog)+
        rect(23+65*j,145-act[j]*13,53,act[j]*13,j<n?forest:sea)+words(49+65*j,157,'一二三四五'[j],45)))+
      slider(0,n,1,5),
      '截至周'+'一二三四五'[n-1]+'，周三在校参数 '+k+' 时。'+(b?'绿色为集体活动，累计 ':'整根柱为在校时间，累计 ')+sum(v.slice(0,n))+' 时。活动已在在校时间内。'];
  }];
  const sharesGrid=q=>[q?'给地球表面的 100 个等面积格着色。每跨一行增加十格。先还原课程约数，再假设面积比例变化。':'模拟同一地区 1200 km 铁路和世界 2000 km 高铁。改变本地高铁里程，区分两种比较对象。',[
    q?P('海洋面积格数',0,100,71,'格'):P('地区高铁里程',0,1200,600,'km',20),
    C('定位分母',q?['海洋占全表面','陆地占全表面']:['地区全部铁路','世界高铁'])
  ],([n,k])=>{
    const base=q?100:k?2000:1200,a=q&&k?100-n:n,z=a/base*100;
    return [paperChart('分母 '+base+(q?' 格':' km'),'占 '+fmt(z,1)+'%')+
      repeat(100,j=>rect(26+j%10*13,44+Math.floor(j/10)*11,12,10,j<(q?n:z)?deep:q?leaf:fog,2))+
      tag(255,71,q?'海洋 '+n:'本地 '+n,156)+tag(255,123,q?'陆地 '+(100-n):'总体 '+base,156)+slider(0,n,0,q?100:1200),
      (q?(k?'陆地':'海洋')+'面积格数 '+a+'。以 71 格海洋作课本近似，其余为假设。':n+' km 占'+(k?'世界高铁':'地区铁路')+'的 '+fmt(z,1)+'%。')+'格图按整格近似，数值按原数计算。'];
  }];
  const planSpend=q=>[q?'把活动费分到“必须留”“打算用”两格，试着移动两格的分隔线，检查是否有缺口。':'班级展板网上采购。对齐到货日，再检查商品与运费合计。下单日记为第零天。',[
    P(q?'预留金额':'经费上限',0,40,q?16:25,'元'),q?R('计划使用',0,30,13,'元'):R('最晚到货',1,6,3,'天'),
    q?R('总经费',10,40,30,'元'):C('订单',['甲','乙','丙'])
  ],([n,k,b])=>{
    if(q){
      const d=b-n-k;
      return [paperChart('总共 '+b+' 元',d>=0?'还余 '+d+' 元':'缺 '+(-d)+' 元')+
        rect(22,79,b*4.5,27,fog,2)+rect(22,79,4.5*n,27,teal,1)+rect(22+4.5*n,79,4.5*k,27,amber,1)+
        drag(0,pin(22+4.5*n,79),4.5)+line(22+4.5*b,64,22+4.5*b,114,rose,2)+
        words(180,140,'绿为预留，橙为计划，红为总额',330)+slider(0,n,0,40),
        '总额 '+b+' 元。预留 '+n+' 元，'+(n>b?'预留已缺 '+(n-b)+' 元。':'可自由使用 '+(b-n)+' 元。')+'计划花 '+k+' 元，'+(d<0?'合计超出 '+(-d)+' 元。':'合计不超。')];
    }
    const costs=[19,15,24],fees=[3,6,2],days=[5,3,2],v=costs[b]+fees[b];
    return [paperChart('最多 '+n+' 元','不晚于第 '+k+' 天')+repeat(3,j=>{
      const y=51+39*j;return tap(2,j,words(29,y+11,label(j),34)+rect(51,y,5*costs[j],15,teal)+rect(51+5*costs[j],y,5*fees[j],15,amber)+
        tag(297,y+8,days[j]+' 天',97,j===b?night:paper,j===b?paper:ink));
    })+line(51+5*n,43,51+5*n,151,rose,2)+slider(0,n,0,40),
      '订单 '+label(b)+'，货价 '+costs[b]+' 加运费 '+fees[b]+' = '+v+' 元，预算 '+n+' 元。'+days[b]+' 天送达，最晚第 '+k+' 天。'+(v<=n&&days[b]<=k?'同时满足。':'仍有条件不满足。')];
  }];
  const paperParts=()=>['拖开瓶身和标签，或拆分本子与包装。打开材料图层，再观察哪一部分使用了纸。',[
    P('展开程度',0,100,56,'%',1,6700),C('物品',['玻璃瓶','线装本','包装盒']),C('显示',['原色','纸部件着色'])
  ],([n,k,b])=>{
    const v=b?amber:ivory,w=88*n/100;
    return [paperChart('展开 '+n+'%',['瓶身与标签','纸页与线','盒与绑带'][k])+
      (k===0?rect(159-w*.4,44,36,28,water)+rect(132-w*.4,65,90,84,water,12,deep)+
        drag(0,rect(133+w,84,88,41,v,2,earth)+line(150+w,100,201+w,100,earth,3),.88):
       k===1?repeat(6,j=>rect(132+(j-2)*w/3,67-j*4,94,87,v,5,deep))+curve([[141-w,79],[125-w,112],[145-w,129]],rose,4):
       rect(106,64,134,86,v,3,earth,2)+rect(163+w,55,21,104,deep))+
      slider(0,n,0,100),
      '展开 '+n+'%，'+(b?'橙色标记纸制部分。':'当前看各部分原色。')+['瓶外标签用于标注。','纸页用来写字，线把它们订在一起。','纸盒容纳物品，带子用来固定。'][k]];
  }];
  register([
    ["civics.age-rule-endpoints","在年龄条件中读准起算点和适用事项","一张年龄表会把年龄条件和适用事项放在同一行。查表时先确认所问的事情，再看“已满”和“未满”是否包含临界年龄。下面用虚构的活动规则练习读法。","统编版道德与法治（按2022年版课标修订） · 六年级上册 · 印刷第 37 页",'thresholdLab',0],
    ["civics.five-four-six-lower-age-table","对照年龄表逐行配回事项","年龄节点表把周岁、事项和依据并列，摘录时不能把不同行的信息拼在一起。年龄表中的条件针对相应事项。判断公民身份看国籍，不能因为某项权利有年龄条件就否定未成年人的公民身份。","统编版道德与法治（五四学制·义教修订教材） · 六年级下册 · 统编版五四学制六年级下册第 37 页",'thresholdLab',1],
    ["civics.calculate-attendance-time-using-the-recorded-day-count-and-keep-activities-distinct","按实际在校天数累计时长并区分活动范围","本页让学生回顾不同校园活动，并计算一天、一周及一月在校时间。在校时间还包括上课与休息，集体活动要找成员都方便的时段并听取不同需要。","统编版道德与法治（五四学制·义教修订教材） · 三年级上册 · 印刷第 57 页",'schoolTime',0],
    ["civics.focus-and-time","对照开始和结束时刻发现分心的影响","做事时频繁停下来做别的事，完成任务可能用时更长。比较时要确认任务相近，并记录分心的情况。","统编版道德与法治（按2022年版课标修订） · 三年级上册 · 印刷第 20 页",'schoolTime',1],
    ["civics.choose-the-denominator-for-domestic-and-worldwide-rail-shares","分开计算国内线路构成与世界高铁份额","第35页先给2024年末全国铁路和高铁营业里程，再用世界高铁总里程作另一次比较，并介绍一个单独的线路项目。同一高铁里程除以国内铁路总里程和世界高铁总里程，分别反映国内构成和世界份额。","统编版道德与法治 · 九年级下册 · 印刷第 35 页",'sharesGrid',0],
    ["civics.global-classroom-land-share","用海陆面积占比解释人类生活空间的分布背景","地球表面大部分被海洋覆盖。把教材里的海陆比例画成等面积方格，先说清楚整张图代表什么。海洋面积占比描述地表空间，无法单独说明可用淡水或海洋资源的数量。制定行动要考虑具体资源和使用后果。","统编版道德与法治（国家平台在列过渡册） · 六年级下册 · 印刷第50页",'sharesGrid',1],
    ["civics.compare-online-orders-with-deadline","把到货日期和总花费一起放进购物比较表","准备班级用品时，先说明哪天必须到手、最多能花多少，再把运费和到货日期都写进表格。","统编版道德与法治（五四学制） · 四年级下册 · 印刷第 73 页",'planSpend',0],
    ["civics.reserve-spending-for-a-later-need","先为稍后必须用到的物品留足费用","可自由安排的钱，等于现有的钱减去必须预留的开支。有30元，展板费从18元涨到21元，装饰用彩带就只能花9元以内。","统编版道德与法治（五四学制） · 四年级下册 · 印刷第 82 页",'planSpend',1],
    ["civics.find-paper-parts","从不同用处认出生活里的纸","课文请大家寻找天天陪伴自己的纸朋友。纸张经过不同的加工，可以成为本子、纸袋等用品，每一步劳动都解决了具体需要。","统编版道德与法治（按2022年版课标修订） · 二年级下册 · 印刷第28页",'paperParts']
  ],{thresholdLab,schoolTime,sharesGrid,planSpend,paperParts});

  const modalScope=()=>['移动转述卡，比较“可”“须”“禁”三类课堂规则分别允许哪些选择。只核对给出的模拟公告。',[
    P('原文序号',1,3,1,'',1,5100),C('转述词',['可以','必须','不得'],1),C('观察行动',['参加','不参加'])
  ],([n,k,b])=>{
    const names=['可以','必须','不得'],ok=(j,i)=>j===0||i===j-1;
    return [paperChart('原文 '+names[n-1],n-1===k?'含义相同':'含义改变')+
      repeat(2,j=>{const q=j?k:n-1,y=70+j*56;
        return tag(63,y,(j?'转述 ':'原文 ')+names[q],108)+repeat(2,t=>tap(2,t,tag(175+116*t,y,(t?'不参加':'参加')+(ok(q,t)?' ✓':' ×'),110,ok(q,t)?mint:peach,t===b?ink:slate)))})+slider(0,n,1,3),
      (b?'不参加':'参加')+'在原文“'+names[n-1]+'”下'+(ok(n-1,b)?'可选。':'不在选择内。')+'转述用“'+names[k]+'”后，'+(ok(k,b)?'此行动可选。':'此行动不可选。')+'两项都要一致才算保留语气。'];
  }];
  const relationFlow=()=>['沿图中关系移动。主动说法和被动说法各读一次，核对箭头方向与主体。只使用题内的组成和监督关系。',[
    P('沿线位置',0,100,65,'%',1,7000),C('读法',['顺着说','换主语'])
  ],([n,k])=>{
    const v=k?100-n:n,m=v<50?0:1;
    return [paperChart(k?'反向叙述':'顺向叙述',m?'监督':'组成')+tag(64,62,'人大代表',105)+tag(182,138,'人民代表大会',143,mint)+
      tag(293,62,'有关机关',112)+arrow(80,80,148,120)+arrow(214,120,273,80)+
      pin(m?214+(v-50)*1.18:80+v*1.36,m?120-(v-50)*.8:80+v*.8)+slider(0,n,0,100),
      '读到 '+n+'%，'+(k?m?'同级有关机关受人民代表大会监督。':'人民代表大会由人大代表组成。':m?'人民代表大会监督同级有关机关。':'人大代表组成人民代表大会。')+'调换主语时要保留原来关系。'];
  }];
  const permissionLayers=practice=>[practice?'虚构展板上的授权只覆盖一项活动。改变用途与观众，再检查人物图标能否保留。':'用虚构班刊材料做两次核对。读记录卡，确认署名情况，再看展示范围是否在约定内。',[
    P('展示范围',1,3,2,'',1,6500),C('约定范围',['班内','年级','全校']),C(practice?'用途':'署名',practice?['原用途','另一活动']:['已列姓名','未列姓名'])
  ],([n,k,b])=>{
    const names=['班内','年级','全校'],same=n===k+1;
    return [paperChart('当前 '+names[n-1]+' · '+(practice?b?'换活动':'原活动':b?'无署名':'有署名'),'约定 '+names[k])+
      repeat(3,j=>tap(0,j+1,rect(16+j*112,43,103,111,n===j+1?(b?peach:mint):paper,6,j===k?clay:sea,j===k?3:1)+
        repeat(j+1,u=>person(34+112*j+u*26,108,j===k?teal:slate,.68))+words(67+112*j,139,names[j],99)))+
      slider(0,n,1,3),
      '当前 '+names[n-1]+'，记录约定仅限'+names[k]+'。'+(practice?(b?'活动已改变，需重新沟通。':'仍为原活动。'):(b?'署名记录缺失。':'有署名记录。'))+
      (same?'展示范围一致。':'范围变动要重新核对，不扩大原约定。')+'只检查给定材料。'];
  }];
  const riverside=()=>['沿河找场景，按两岸的位置给图起名。换成另一侧观察，地物位置与画面左右不总是一回事。',[
    P('沿河进度',0,100,45,'%',1,6400),C('视角',['上北下南','上南下北'])
  ],([n,k])=>{
    const a=n<34?'山口':n<67?'村边':'田旁',x=27+n*3.06,y=104+11*sin(n*7);
    return [paperChart('沿河 '+n+'%',a)+place(180,100,rect(-166,-55,332,110,grass)+peak(-110,-2,.67)+
      repeat(3,j=>house(-39+33*j,-17,.68))+repeat(4,j=>rect(75+j*21,23,19,29,leaf))+
      curve(series(81,j=>[27+j*3.825-180,4+11*sin(j*8.75)]),river,10)+pin(x-180,y-100),1,k?180:0)+slider(0,n,0,100),
      '沿河 '+n+'%，这里是'+a+'。图纸上面是'+(k?'南，房屋画在河流下方。':'北，房屋画在河流上方。')+'房屋始终在水的北边。'];
  }];
  const shirtFold=()=>['先看折痕，拖动折叠进度，将左袖、右袖与下摆依次收起。反过来展开，再观察折痕位置。',[
    P('折叠进度',0,100,46,'%',1,9500),C('起手侧',['左侧','右侧'])
  ],([n,k])=>{
    const u=cos(180*clamp(n/34,0,1)),v=cos(180*clamp((n-34)/33,0,1)),h=cos(180*clamp((n-67)/33,0,1));
    return [paperChart('进度 '+n+'%',n<34?'收第一袖':n<67?'收另一袖':'折下摆')+
      rect(118,50,124,53,water,4,deep,1)+path('M165 50Q180 72 195 50',paper,deep,2)+
      repeat(2,j=>{const x=j?242:118,s=(j?1:-1)*(k===j?u:v);return shape([[x,50],[x+s*53,63],[x+s*43,92],[x,83]],j?leaf:amber,deep,2)})+
      shape([[118,102],[242,102],[242,102+52*h],[118,102+52*h]],mint,deep,1)+dash(118,102,242,102)+slider(0,n,0,100),
      (k?'右袖':'左袖')+'先收，当前进度 '+n+'%。'+(n<34?'第一条袖子绕侧边折。':n<67?'另一袖也向中间收。':'下摆绕横向折痕向上叠。')];
  }];
  const inventoryTime=()=>['模拟一个依赖原料的环节。将库存条与断供时段对齐，再检查另一个不依赖该原料的环节。',[
    P('断供时间',0,10,6,'日'),R('库存',0,36,18,'件',3),R('每天需要',2,6,4,'件')
  ],([n,k,d])=>{
    const a=k/d;
    return [paperChart('库存可用 '+fmt(a)+' 天','断供 '+n+' 天')+
      repeat(2,j=>words(173,60+j*58,j?'不依赖此原料':'依赖此原料',274)+bar(30,70+j*58,300,j?10:a,10,teal,peach,20))+
      drag(0,line(30+30*n,68,30+30*n,95,rose,2)+line(30+30*n,124,30+30*n,151,rose,2)+pin(30+30*n,80),30)+slider(0,n,0,10),
      '库存 '+k+' 件，每日 '+d+' 件，断供 '+n+' 天，差 '+Math.max(0,n*d-k)+' 件。红线为预计恢复时刻，绿色条显示可供时段，最多显示 10 天。'];
  }];
  register([
    ["civics.five-four-six-lower-modal-cards","读出可以必须和不得的不同含义","三类语句分别表示允许、要求和禁止，转述时需要保留原来的语气。把选择写成强制会增加没有依据的要求，把禁止改成建议又会削弱限制。核对用词才能准确说明规则的作用。","统编版道德与法治（五四学制·义教修订教材） · 六年级下册 · 统编版五四学制六年级下册第 9 页",'modalScope'],
    ["civics.five-four-six-lower-power-arrows","从箭头方向辨认组成与监督","关系图把人民、人大代表、人民代表大会及相关机关相连，连线含义各不相同。图中的选举、组成、产生与监督表示不同关系。人民代表大会由人大代表组成，同级有关国家机关受其监督。","统编版道德与法治（五四学制·义教修订教材） · 六年级下册 · 统编版五四学制六年级下册第 33 页",'relationFlow'],
    ["civics.five-four-six-lower-work-right","区分标明作者和获得转载许可","教材以网站未经同意转载小说为例，分析时应找出作品的使用方式和同意情况。署名和使用授权是不同问题。遇到作品被擅自使用的争议，可保存发布和沟通记录，请可信成年人协助核实与联系。","统编版道德与法治（五四学制·义教修订教材） · 六年级下册 · 统编版五四学制六年级下册第 61 页",'permissionLayers',0],
    ["practice.r849.026","一次同意只覆盖约定的展示范围","邀请同伴参与时明确材料、受众和展示方式。扩大范围前重新确认，允许拒绝，并准备无需公开个人资料的替代方案。","中小学综合实践活动课程指导纲要（2017年） · 七至九年级 · 依据同伴意愿设计毕业交流 · 附件6",'permissionLayers',1],
    ["civics.follow-water-scene","从山水图里找出和水相伴的生活场景","整页画面把山间的流水和岸边的房屋画在一起。","统编版道德与法治（按2022年版课标修订） · 二年级下册 · 印刷第24页",'riverside'],
    ["civics.pep-one-lower-fold-clothes","按示意图学会叠衣服中的一步","图上短袖上衣先平铺，再把两边往中间折，最后叠成小方块。照图看看衣袖往哪里收。","统编版道德与法治（按2022年版课标修订） · 一年级下册 · 教材第 47 页",'shirtFold'],
    ["civics.pep54-9b-supply-buffer","用库存可支撑时长判断供应中断的影响","先确认哪些环节依赖中断的供应，再把库存可维持的时间与恢复供货的时间比较。影响可能延后出现，不能把中断直接等同于所有环节立即停止。同一中断对不同环节的影响取决于依赖关系、现有库存与补给条件。比较方案时要说明假设。","统编版道德与法治（五四学制·义教修订教材） · 九年级下册 · 印刷第 44 页",'inventoryTime']
  ],{modalScope,relationFlow,permissionLayers,riverside,shirtFold,inventoryTime});

  const sheetUse=q=>[q?'把彩纸分给当次任务和下一次任务，找出仍可使用的余量。改变剩余纸片是否完整。':'做贺卡前先清点信封数量。点需求量，检查已有库存和清单缺口。',[
    P(q?'这次需要':'要寄贺卡',1,12,6,q?'格':'张'),R(q?'可用纸片':'已有信封',1,12,8,q?'格':'只'),q?C('余料',['可接着用','已成碎屑']):C('清单',['按缺口','按全数'])
  ],([n,k,b])=>{
    const gap=Math.max(0,n-k),left=Math.max(0,k-n),buy=b?n:gap;
    return [paperChart('现有 '+k+(q?' 格':' 只'),q?'剩 '+left+' 格':'列 '+buy+' 只')+
      repeat(12,j=>{const x=19+j%6*55,y=52+53*Math.floor(j/6);return tap(0,j+1,
        rect(x,y,48,39,j<n?j<k?mint:peach:j<k?(q&&b?fog:sand):paper,2,slate)+
        (q?j>=n&&j<k&&b?line(x,y,x+48,y+39,clay,2):'':curve([[x,y],[x+24,y+25],[x+48,y]],slate,1.5)))})+slider(0,n,1,12),
        '需要 '+n+'，已有 '+k+'，缺 '+gap+'。'+(q?b?'剩余已碎，无法按完整格计。':'完整剩余 '+left+' 格可留用。':
        '清单列 '+buy+' 只，超过本次缺口 '+(buy-gap)+' 只。')];
  }];
  const energyWords=()=>['两户在相同一周的用电记录。按题设换算成符号，改动比例时两户同时重算。',[
    P('甲户用电',0,24,15,'度'),R('乙户用电',0,24,12,'度'),R('每枚代表',1,4,2,'度')
  ],([n,k,b])=>{
    const icons=(z,y)=>repeat(Math.ceil(z/b),j=>rect(34+j*12,y,10,17,fog,2)+rect(34+j*12,y,10*clamp(z/b-j,0,1),17,teal,2));
    return [paperChart('每枚 '+b+' 度','相差 '+fmt(abs(n-k)/b)+' 枚')+
      words(180,57,'甲 '+n+' 度')+icons(n,68)+words(180,117,'乙 '+k+' 度')+icons(k,126)+slider(0,n,0,24),
      '用电量除以每枚 '+b+' 度，甲 '+fmt(n/b)+' 枚，乙 '+fmt(k/b)+' 枚。仅为题设比例，不是实际碳排放系数。'];
  }];
  const economyRows=()=>['四张示例图对齐五个年份，分别读单位，再选其中一张与上期比较。不使用全国实测值。',[
    P('年份',2020,2024,2023,'年',1,7200),C('指标',['毕业生','专利','公路','财政'])
  ],([n,k])=>{
    const d=[[13,15,18,17,20],[17,20,18,23,24],[94,100,112,120,138],[52,49,58,65,63]],unit=['万人','万件','百千米','亿元'],v=n-2020;
    return [paperChart(n+' 年',d[k][v]+' '+unit[k])+repeat(4,j=>{
      const y=47+29*j;
      return tap(1,j,words(57,y+12,['毕业生','专利','公路','财政'][j],88)+
        curve(d[j].map((x,i)=>[120+i*52,y+25-24*x/Math.max(...d[j])]),j===k?clay:teal,2.3)+dot(120+v*52,y+25-24*d[j][v]/Math.max(...d[j]),5,j===k?rose:ink))})+
      drag(0,dash(120+v*52,41,120+v*52,157,deep),52)+slider(0,n,2020,2024,120,181,208),
      '教学样本 '+n+' 年，'+['普通高校毕业生','专利授权','高等级公路里程','财政收入'][k]+' '+d[k][v]+' '+unit[k]+'。'+(v?'较上期变化 '+(d[k][v]-d[k][v-1])+' '+unit[k]+'。':'前一年没有给数。')+'图形各有量尺，不跨图相加。'];
  }];
  const carbonAccount=()=>['模拟同一范围连续八期的排放与移除。把移除线提高，再把峰值过后的下降趋势与净零逐项核对。',[
    P('观察截止期',1,8,6,'期',1,7400),R('每期吸收移除',0,12,6,'份'),C('后期走势',['持续下降','再次升高'])
  ],([n,k,b])=>{
    const values=b?[4,6,8,10,9,8,10,12]:[4,6,8,10,9,8,7,6],v=values[n-1],j=values.slice(0,n).indexOf(Math.max(...values.slice(0,n)));
    const strict=values.slice(j+1,n).every((x,i)=>x<values[j+i]);
    return [paperChart('第 '+n+' 期','净排放 '+(v-k))+
      repeat(8,i=>tap(0,i+1,rect(25+i*40,152-8*values[i],29,values[i]*8,i<n?clay:fog,2)))+
      drag(1,line(15,152-k*8,337,152-k*8,forest,3)+pin(34,152-k*8,forest),-8,true)+slider(0,n,1,8),
      '截至第 '+n+' 期，排放 '+v+' 减吸收移除 '+k+'，净值 '+(v-k)+'。'+(v===k?'本期达到收支平衡。':'本期未达到净零。')+
      (n>j+2&&strict?'已看到峰值后连续下降。':'截至这里还看不出峰后持续下降。')+'后段设为'+(b?'回升。':'下降。')];
  }];
  register([
    ["civics.revise-wish-list-after-checking-supplies","根据手边已有的物品修改心愿清单","把清单和现有物品逐项核对。已经够用的先划掉，确有缺口的写清差多少和何时要用。","统编版道德与法治（五四学制） · 四年级下册 · 印刷第 80 页",'sheetUse',0],
    ["civics.waste-unused-portion","辨认物品中仍然可用却被丢掉的部分","教材用餐桌和文具的例子说明生活中的浪费。判断一件事时，先看本来需要多少，再看还能用的部分去了哪里。","统编版道德与法治（按2022年版课标修订） · 四年级上册 · 印刷第78页",'sheetUse',1],
    ["civics.state-electricity-estimate-assumptions","用同一换算条件比较两份用电估算","用电记录写的是度数，估计排放还需要给出换算关系。比较两种方案时，先说明换算条件和用电时段。","统编版道德与法治（五四学制） · 四年级下册 · 印刷第 114 页",'energyWords'],
    ["civics.read-four-development-graphs-without-ranking-unlike-raw-units","对齐年份分别读取四张发展指标图","第41页以2020—2024年为共同横轴，分别绘普通高校毕业生、发明专利申请授权、高等级公路里程和财政收入四张图。按共同年份分别比较指标，不能将单位不同的数量相加或仅凭同期变化判断原因。","统编版道德与法治 · 九年级下册 · 印刷第 41 页",'economyRows'],
    ["civics.r848.049","碳达峰与碳中和","碳达峰看二氧化碳排放量是否达到峰值后持续下降。碳中和看一定时期、一定范围内，排放与吸收、移除等能否实现平衡，达到净零排放。排放量下降与净排放为零是不同判断。","本组为原创练习，未使用教材题号。 · 课标印刷第16页",'carbonAccount']
  ],{sheetUse,energyWords,economyRows,carbonAccount});

  const colourPrint=style=>[style?'观察两块版的印迹。让第二次接触从左向右推进，检查图案不全与套色错位有何区别。':'给窗景加第二层色版。拖动蓝版套准两组角标，放大局部检查留白和越界。',[
    P('蓝版水平偏移',-25,25,9,'格'),R('竖直偏移',-15,15,-5,'格'),style?R('接触范围',0,100,75,'%',5):C('层次',['只印墨线','两色叠印'],1)
  ],([n,k,b])=>{
    const marks=(c,s)=>repeat(2,j=>{const x=85+187*j,y=65+69*j;return line(x-7,y,x+7,y,c,s)+line(x,y-7,x,y+7,c,s)});
    const area=style?b:b*100;
    const art=board(tea)+titleBar('偏移 '+n+' / '+k,area<100?'未印全':n||k?'角标分离':'已套准')+rect(42,40,276,123,snow)+
      place(n,k,repeat(8,i=>{const left=100+i%4*40;return rect(left,59+42*Math.floor(i/4),clamp(area*1.6-i%4*40,0,37),38,'#56a3c9',1)})+marks(deep,2))+
      repeat(8,i=>rect(100+i%4*40,59+42*Math.floor(i/4),37,38,'none',1,ink,3))+marks(ink,1.5)+
      drag(0,dot(85+n,65+k,15,'#66cdf428'),1)+drag(1,dot(272+n,134+k,14,'#669cd533'),1,true);
    return [art+slider(0,n,-25,25),'蓝版水平偏 '+n+'、竖直偏 '+k+' 格。'+(style?'水平接触范围 '+b+'%，印迹界线只随接触范围改变。':'当前'+(b?'叠印两色。':'只见墨线和套准标。'))+'角标重合只说明位置一致，不代表每处均已接触。'];
  }];
  const tonalLake=compare=>[compare?'左山为固定色样。把右山变化拆成色相、明暗和鲜灰三个控制，观察哪些变化会影响前后层次感。':'调节主色，再选择近似色或对照色点亮小船。保持山影与船的位置不变，观察视线被吸引到哪里。',[
    P('色相角',0,360,210,'°',5,8100),
    compare?R('明度示意',25,75,50,'%'):C('点缀色',['相近','对照'],1),R('饱和度',0,100,75,'%',5)
  ],([n,k,b])=>{
    const h=(n+(k?180:30))%360,col=(a,s,l)=>'hsl('+a+','+s+'%,'+l+'%)',base=col(n,b,50);
    return [paperChart('色相 '+n+'°',compare?'亮度 '+k+'%':'点缀 '+h+'°')+
      rect(16,42,330,117,col(n,25,90))+dot(275,75,18,ivory)+
      path('M16 115L74 53L130 89L166 68L242 118Z',compare?col(210,75,50):base)+
      path('M101 119L193 74L220 86L262 65L346 114V127H102Z',col(n,b,compare?k:35))+
      rect(16,112,330,47,col(n,b,63),1)+repeat(8,j=>line(31+(j%4)*82,118+4*j,66+(j%4)*82,118+4*j,ivory,1))+
      place(188,136,path('M-31 -5H31L16 6H-17Z',navy)+path('M0 -43L23 -8H0Z',compare?paper:col(h,93,54),ink,.8)+line(-1,-43,-1,-6,navy,1.7))+
      slider(0,n,0,360),
      '主色相 '+n+'°、饱和度 '+b+'%。'+(compare?'右山 HSL 亮度 '+k+'%，左山保持 210°、75%、50%。显示参数不代表严格的感知等距。':
      '小船与主色在屏幕色相环上相差 '+(k?180:30)+'°。这里使用 HSL 色环，与颜料色环的具体配对会不同。')];
  }];
  const composition=attention=>[attention?'移动仿真视线，比较斜坡、山路与房屋形成的方向。改变主次大小，判断你的视线是否也沿图中路径。':'三张同主题草图。拖动观察点走一圈，比较视线沿圆形、S 形与三角形线索的移动。',[
    P('观察进度',0,100,34,'%',1,8400),C('动线',attention?['斜向','弯曲']:['圆形','S 形','三角形'],attention?0:1),R('房屋大小',60,160,105,'%',5)
  ],([n,k,b])=>{
    const p=t=>k===0?attention?[35+t*265,149-67*t]:[177+85*sin(t*360),100-41*cos(t*360)]:k===1?[162-83*sin(360*t),150-75*t]:
      [sample([69,167,274,69],t),sample([138,73,138,138],t)];
    const guide=series(121,j=>p(j/120));
    return [board(tea)+titleBar('观察 '+n+'%','房屋 '+b+'%')+rect(14,41,332,119,sky)+
      path('M14 97L63 52L99 98L152 57L215 89L265 66L346 106V160H14Z',leaf)+
      path('M14 124Q75 72 180 110T346 84V160H14Z',grass)+
      curve(guide,tea,13)+repeat(4,j=>tree(...p(.12+.18*j),.49))+
      house(...p(k===1 ? 0.73:.86),b*.0072)+curve(guide,earth,1.5,'4 4')+pin(...p(n/100),rose)+slider(0,n,0,100),
      (attention?['斜向','弯曲']:['圆形','S 形','三角形'])[k]+'引导线，已走 '+n+'%。房屋缩放 '+b+'%。视线标记表示一种读图假设，可以对照自己先注意到的位置。'];
  }];
  const perspective=cylinder=>[cylinder?'眼睛相对圆柱顶面升降。两圆面的中心落在同一轴线上，实线和虚线表示近侧与远侧。':'绕竖棱方向改变立方体朝向。水平边与画面平行时不收敛，转过后比较两组棱延长线的交点。',[
    cylinder?P('眼高相对顶面',0,38,17,'格'):P('转角',0,70,36,'°'),R('相机距离',155,240,170,'格',5),C('辅助',['不显示','加透视线'],1)
  ],([n,k,b])=>{
    const f=cylinder?120:128,H=cylinder?59:68,project=(x,y,z)=>[180+f*x/(k+z),H+f*y/(k+z)];
    let art=paperChart(cylinder?'相对眼高 '+n:'转角 '+n+'°',cylinder?'共用竖轴':n?'两组消失方向':'一个消失方向');
    if(b)art+=dash(13,H,346,H,rose);
    if(cylinder){
      const r=50,low=n+47,pt=(a,t)=>project(r*sin(a),t,-r*cos(a)),a=180*Math.acos(r/k)/PI;
      const half=(t,near)=>series(65,j=>pt(near?lerp(-a,a,j/64):lerp(a,360-a,j/64),t));
      art+=shape([...half(n,true),...half(low,true).reverse()],water,deep,2)+shape([...half(n,true),...half(n,false)],ivory,deep,2)+
        curve(half(low,true),deep,2)+(b?curve(half(low,false),slate,1.3,'4 4')+dash(180,43,180,155,earth):'');
      const rise=t=>fmt(f*t*(1/(k-r)-1/(k+r)));
      return [art+slider(0,n,0,38),'相机距离 '+k+' 格。顶面椭圆的竖向跨度 '+rise(n)+'，底面 '+rise(low)+'。'+(b?'辅助线标出共同轴与不可见后缘。':'隐藏辅助线。')+'眼高与顶面相同，顶面缩为一线。'];
    }
    const pt=(x,y,z)=>project(x*cos(n)+z*sin(n),y,z*cos(n)-x*sin(n));
    const face=(x,z)=>[pt(x,8,z),pt(x,62,z)],A=face(-27,-27),B=face(27,-27),D=face(27,27),E=face(-27,27);
    if(b)for(const [a,v] of [[A,B],[B,D]])for(const j of [0,1]){
      const [x,y]=a[j],[u,w]=v[j],dx=u-x,dy=w-y;
      const reach=d=>Math.min(dx?((dx*d>0?342:18)-x)/(d*dx):1e5,dy?((dy*d>0?156:40)-y)/(d*dy):1e5);
      if(abs(dx)+abs(dy)>.01)art+=line(x-dx*reach(-1),y-dy*reach(-1),x+dx*reach(1),y+dy*reach(1),slate,1,'4 4');
    }
    art+=shape([...A,B[1],B[0]],water,deep,2)+shape([...B,D[1],D[0]],teal,deep,2)+shape([A[0],B[0],D[0],E[0]],ivory,deep,2);
    return [art+slider(0,n,0,70),'旋转 '+n+'°，相机距 '+k+' 格。'+(b?'地平线消失点横坐标 '+(n?fmt(180-f*cos(n)/sin(n),1)+'、':'')+fmt(180+f*sin(n)/cos(n),1)+'，图宽 360。':'只看可见棱。')+'竖直棱保持平行。'];
  }];
  register([
    ["arts.register-layers-and-troubleshoot-a-color-print","用定位记号检查黑白版画和套色版画","先用教师认可的低风险版材试印。多色分层时给版或纸保留相同的角标，以相同位置依序印制；有偏移时查看是哪一层发生变化。","人教版小学艺术·美术 · 五年级上册 · 印刷第 31 页",'colourPrint',0],
    ["arts.choose-print-matrices-and-check-layer-quality-before-export","比较传统版画的版材及印制层次","用固定角标试印黑白或套色，辨别压力、接触与版面定位的影响。","苏少版初中艺术·美术 · 七年级下册 · 印刷第 18 页",'colourPrint',1],
    ["arts.plan-warm-and-cool-color-dominance-for-visual-intent","调节冷暖主调和互补色以表现不同感受","保持主要内容及照明相近，比较色彩关系如何影响画面感受与阅读。","人教版小学艺术·美术 · 六年级上册 · 印刷第 40 页",'tonalLake',0],
    ["arts.evaluate-hue-lightness-and-chroma-in-separate-swatches","用对照色样区分色相、明度、纯度和表达","将色相、明暗和鲜灰程度分别记录，再在对应的画面环境中说明所感受到的效果。","人教版初中艺术·美术 · 八年级上册 · 印刷第 2 页",'tonalLake',1],
    ["arts.compare-circular-s-shaped-and-triangular-compositions","用画面动线比较圆形、S 形与三角构图","用圆形聚集、S 形贯穿与三角稳定等示例比较表达效果，说明线索位置。","人教版小学艺术·美术 · 六年级上册 · 印刷第 33 页",'composition',0],
    ["arts.compare-compositions-by-path-weight-and-focal-changes","以视线路径和重心对照构图方式","让观察者标出先看到的区域和视线走向，再检查形体大小、边缘、方向或对比是否支持解释。","人教版初中艺术·美术 · 八年级上册 · 印刷第 35 页",'composition',1],
    ["arts.differentiate-one-point-and-two-point-cube-perspective","比较立方体的平行透视与成角透视","利用地平线、竖棱和向远处延伸的边复核一个或两个消失方向。","人教版高中艺术 · 选择性必修1 美术创意实践 · 建筑的空间与表现",'perspective',0],
    ["arts.construct-cylinder-ellipses-along-a-shared-perspective-axis","核对圆柱圆面透视和共同轴线","比较由圆面方向和视点造成的椭圆表现，用对称轴、接点和同一圆柱的轮廓复查绘制。","人教版初中艺术·美术 · 八年级下册 · 印刷第 44 页",'perspective',1]
  ],{colourPrint,tonalLake,composition,perspective});

  const foldingDemo=()=>['对齐两边的定位孔。调折线，再慢放合拢，检查左右记号能否同时对准。',[
    P('折叠角',0,180,150,'°',5,7500),R('折线偏移',-20,20,8,'格')
  ],([n,k])=>{
    const x=180+k,u=t=>x+(t-x)*cos(n),d=u(280)-80;
    return [paperChart('折线偏 '+k+' 格',n===180?(k?'未对准':'重合'):'还在折叠')+
      rect(49,47,x-49,108,tea,2,rock)+repeat(2,j=>dot(80,70+j*62,7,deep))+
      shape([[x,47],[u(311),47],[u(311),155],[x,155]],'#78c9b6aa',teal,1.8)+
      repeat(2,j=>oval(u(280),70+j*62,7*abs(cos(n)),7,'none',rose,2))+
      drag(1,dash(x,44,x,157,slate)+pin(x,99),1)+slider(0,n,0,180),
      '折到 '+n+'°，折线偏 '+k+' 格。'+(n===180?'展开前检查，左右标记相差 '+abs(d)+' 格。':'先折到 180° 再判断是否重合。')+'纸面按理想薄片示意。'];
  }];
  const serviceLine=practice=>[practice?'用两段服务记录找出排队位置。改变同一环节每轮能处理的数量，再观察积压。':'学校批准后，按调查得到的服务数分配小组，按期核实完成数和反馈。',[
    P('到第几轮',0,6,4,'轮'),R(practice?'归架能力':'每轮可服务',1,6,3,'份'),R(practice?'每轮接收':'需要总数',practice?1:5,practice?6:25,practice?4:16,'份')
  ],([n,k,b])=>{
    const total=practice?n*b:b,done=Math.min(total,n*k),pending=total-done;
    return [paperChart('第 '+n+' 轮','待处理 '+pending)+
      repeat(36,j=>{const x=41+j%9*35,y=48+26*Math.floor(j/9);
        return rect(x,y,30,22,j<done?teal:j<total?amber:fog,3)+(j<total?line(x+6,y+5,x+6,y+16,paper,2):'')})+slider(0,n,0,6),
      '第 '+n+' 轮，'+(practice?'每轮接收 ':'调查需要 ')+b+' 份，每轮可处理 '+k+' 份，完成 '+done+'，剩 '+pending+'。'+(practice?'再比较提升归架能力后的积压。':'完成数量还需用服务对象的意见复核。')];
  }];
  const shadowSheet=()=>['从上面看方格纸，拖动光源改变照射方向。纸上的黄色印记为原位置，检查两次摆放能否直接叠比。',[
    P('灯的方位',0,360,45,'°',5,8500),R('物体向右移动',0,20,0,'格')
  ],([n,k])=>{
    const x=171+k,y=99,u=171+58*cos(n),v=99+58*sin(n),a=aim([u,v],[x,y]);
    return [paperChart('俯视 · '+n+'°',k?'物体已移':'原位')+frame(23,43,314,112,24,8)+
      rect(115,88,56,22,sand,2)+place(x,y,rect(0,-11,56,22,slate,2),1,a)+
      line(u,v,x,y,ochre,2,'3 4')+dot(171,99,10,'none',clay,1.6)+dot(x,y,8,deep)+compass(171,99,u,v,1)+slider(0,n,0,360),
      '灯的方位 '+n+'°。物体右移 '+k+' 格。'+(k?'先把物体放回原来的记号处。':'影子在与灯相反的一边。')+'只比较方向，图中影子用固定长度表示。'];
  }];
  const routeSign=()=>['沿学校走廊前进，到岔口前能不能看到指路牌？拖动牌子再走一次。',[
    P('行进位置',0,100,45,'格'),R('标志位置',10,90,55,'格',5),C('朝向',['面对来人','背向来人'])
  ],([n,k,b])=>{
    const a=!b&&n>=k-10&&n<=k,ok=!b&&k<70;
    return [paperChart('走到 '+n+' 格',a?'此处可读':'此处看不到')+
      line(29,104,331,104,sea,24)+line(210,54,210,104,sea,24)+house(210,69,.84)+
      (b?'':rect(29+3.02*(k-10),86,30.2,36,mint,2))+
      drag(1,line(29+3.02*k,75,29+3.02*k,105,slate,3)+tag(29+3.02*k,62,b?'背面':'↑',56,b?fog:deep,b?ink:paper),3.02)+
      drag(0,pin(29+3.02*n,104),3.02)+words(180,147,'岔口在 60 格')+slider(0,n,0,100),
      '走到 '+n+' 格，牌子在 '+k+' 格。'+(b?'牌面朝后。':'假设只在牌前 10 格内看得清。')+(ok?'在到达岔口前可以看到。':'改位置或朝向，让人先看到再转弯。')];
  }];
  const sortingFruit=()=>['把六件果蔬依次放到左篮和右篮。换一个观察点，再看哪些会换篮。',[
    P('检查到第几件',1,6,4,'件',1,7200),C('标准',['有无叶片','果身颜色'])
  ],([n,k])=>{
    const d=[[1,0],[0,1],[0,0],[1,1],[1,0],[0,0]],bucket=j=>d[j][k],count=d.slice(0,n).filter(u=>u[k]).length;
    return [paperChart(k?'左 · 红色':'左 · 无叶',k?'右 · 黄色':'右 · 有叶')+
      repeat(2,j=>rect(18+j*171,84,151,69,tea,6,rock))+
      repeat(6,j=>{const side=bucket(j),i=d.slice(0,j).filter(u=>u[k]===side).length,x=j<n?44+171*side+i%3*48:45+53*j,y=j<n?104+29*Math.floor(i/3):60;
        return tap(0,j+1,bead(x,y,12,d[j][1]?gold:clay)+(d[j][0]?oval(x+4,y-12,8,3,forest):''))})+
      slider(0,n,1,6),'已按'+(k?'颜色':'叶片')+'分了 '+n+' 件，左边 '+(n-count)+'，右边 '+count+'。换规则，同一件可以换到另一边。'];
  }];
  const calendarLeaf=()=>['同一天看两个花坛。移动日历线，分别找出第一次看见新芽的日期。',[
    P('距离节气日',-4,6,1,'天'),C('重点',['甲地','乙地'])
  ],([n,k])=>{
    const day=k?4:-1;
    return [paperChart('距节气 '+n+' 天',n<day?'还没记录':'看到新芽')+
      repeat(2,j=>{const x=92+177*j,t=j?4:-1;return rect(x-73,45,146,88,j===k?mint:paper)+
        line(x,118,x,76,forest,4)+(n>=t?oval(x-14,83,15,7,leaf)+oval(x+14,71,16,8,forest):dot(x,76,4,rock))+
        words(x,153,label(j)+'地')})+slider(0,n,-4,6),
      '现在离节气日 '+n+' 天。'+label(k)+'地在节气日'+(day<0?'前 1':'后 4')+' 天第一次见芽。节气日期相同，观察日期可以不同。'];
  }];
  register([
    ["labor.read-a-craft-diagram-before-choosing-a-process","从示意图识别材料和连接，再按步骤制作","图中的折线、孔位或方向提示对应实际操作。选料先看作品用途，再比较材料的强度、尺度或可弯折性。把不影响安全的小问题先在试样上解决。","教育部《义务教育劳动课程标准》（2022年版） · 课程内容、课程实施与劳动素养要求（六三学制） · 印刷第19页",'foldingDemo'],
    ["labor.run-a-community-service-task-from-checklist-to-feedback","按调查、准备和反馈组织小组公益劳动","开展服务前确认对方需要、学校批准的范围，备齐分工与交接。事后比较预期与实际受益情况，保留意见并调整。","教育部《义务教育劳动课程标准》（2022年版） · 课程内容、课程实施与劳动素养要求（六三学制） · 印刷第26页",'serviceLine',0],
    ["practice.r849.008","志愿服务先找出卡在哪一步","观察大家在哪一步停下来，再问负责老师是否确有困难。完成服务后，用同一环节的变化检查是否有帮助。","中小学综合实践活动课程指导纲要（2017年） · 三至六年级 · 按需要做一次校园志愿服务 · 附件3",'serviceLine',1],
    ["practice.r849.001","影子轮廓怎样对齐","先在纸上标出物体的位置和灯的方向。保持纸和物体不动，换一边照，再看两个影子的位置。","中小学综合实践活动课程指导纲要（2017年） · 一至二年级 · 观察光与影的位置变化 · 附件2",'shadowSheet'],
    ["practice.r849.002","标志放在哪里才有用","看标志时要同时看位置。记录它画了什么，在哪里，人走到那里要怎么做。","中小学综合实践活动课程指导纲要（2017年） · 一至二年级 · 找一找身边标志 · 附件2",'routeSign'],
    ["practice.r849.003","分类要说清看的是哪一处","按看得见的特点分组，一次只选一个特点。例如先看有没有叶子，再换成按颜色分。","中小学综合实践活动课程指导纲要（2017年） · 一至二年级 · 认识常见蔬菜 · 附件2",'sortingFruit'],
    ["practice.r849.007","把节气日期和本地观察分开记","日历标注节气的日期，观察记录说明某地当时的实际情况。把两者放在同一张表里，能看到同一节气在不同地方的差异。","中小学综合实践活动课程指导纲要（2017年） · 三至六年级 · 用本地观察认识一个节气 · 附件2",'calendarLeaf']
  ],{foldingDemo,serviceLine,shadowSheet,routeSign,sortingFruit,calendarLeaf});

  const watchPath=q=>[[
    '缓慢回放校园记录。树干挡住视线时保留空白，分开写下能看到的动作和你猜测的动机。',
    '沿固定方向调查。点选观察位置，再叠加另一时段的公开记录。只核对时空重合，不推断来源。',
    '沿样线查看记录。相同外形的重复目击与不能辨认的目击要分开标注。'
  ][q],[P('观察编号',1,6,3,'',1,7600),C('记录层',[['只记动作','加上猜想'],['同一时段','另一时段'],['全部记录','归并同类']][q])],([n,k])=>{
    const a=n-1,X=j=>39+55*j,items=['圆叶','尖叶','圆叶','待核','尖叶','长叶'];
    let art=paperChart('观察 '+n,q===0?(a===2?'遮挡':'树下观察'):q===1?(k?'时段未对齐':'同时'):'样线调查')+rect(12,43,336,115,grass);
    if(q===0){
      const x=X(a),y=[74,112,110,109,105,73][a],high=a===0||a===5;
      art+=line(21,118,337,118,rock,4)+
        place(x,y,oval(0,0,14,7,deep)+dot(10,-6,6,teal)+path('M14 -8L23 -4L14 -3Z',amber)+
          oval(-7,high?-9:-2,7,high?13:4,sea))+
        rect(130,43,45,115,rock)+
        words(247,145,k?'猜想 · 觅食？':'未推断目的',163);
    }else if(q===1){
      const pos=k?4:2;
      art+=curve([[21,84],[158,91],[254,80],[337,84]],water,33)+
        repeat(6,j=>tap(0,j+1,dot(X(j),87,j===2?14:8,j===2?rock:deep)))+
        tag(X(pos),130,'资料点',83)+line(X(pos),114,X(pos),104,clay,2)+pin(X(a),63);
    }else{
      art+=line(39,132,315,132,tea,9)+repeat(6,j=>tap(0,j+1,
        oval(X(j),88,[15,7,15,10,7,8][j],[15,19,15,15,19,28][j],j===3?fog:forest)+
        words(X(j),91,k?items[j]:String(j+1),45,j===3?ink:paper)+dot(X(j),132,j===a?9:5,j===a?rose:teal)));
    }
    const unique=new Set(items.slice(0,n).filter(t=>t!=='待核')).size;
    return [art+slider(0,n,1,6,39,180,275),'第 '+n+' 处。'+(q===0?
      ['张开翅膀。','落到枝上。','被树干挡住，动作待核。','停在枝上。','仍在枝上。','再次张开翅膀。'][a]+(k?'觅食只是猜想。':'只记录动作。'):
      q===1?(a===2?'水色较深。':'画面未见同样的深色。')+(k?'另一时段资料不能替代当时记录。':'同一时段相邻也不能证明来源。'):
      items[a]+'。'+(k?'已归并为 '+unique+' 类可辨外形。':'累计目击 '+n+' 次。')+'待核 '+(n>=4?1:0)+' 次。')];
  }];
  const timeTest=task=>[task?'累加放学后的任务、休息与过渡时间。把实记用时和计划对齐，再判断什么时候可以结束。':'同一个检索任务，比较原做法和加标签后的完成用时。换一组条件，检查是否每次都更快。',[
    P(task?'记录天数':'试验次数',1,5,3,'',1,7800),task?R('过渡休息',0,25,10,'分'):C('任务条件',['相同','第二组物品更少'])
  ],([n,k])=>{
    const A=task?[43,55,47,51,42]:[30,23,18,24,28],B=task?A.map(t=>t+k):[16,20,19,25,21].map(t=>t-k*8);
    return [paperChart('第 '+n+' 次',task?'预算 60 分':'计时 · 秒')+
      repeat(5,j=>{const x=46+j*65,s=task?1.25:3;
        return tap(0,j+1,rect(x-22,152-s*A[j],19,s*A[j],j<n?teal:fog,1)+rect(x+1,152-s*B[j],19,s*B[j],j<n?amber:fog,1)+
          (j===n-1?dot(x,47,5,rose):''))})+(task?dash(18,77,342,77,rose):'')+slider(0,n,1,5),
      '第 '+n+' 次，绿 '+A[n-1]+'、橙 '+B[n-1]+(task?' 分。橙柱补入 '+k+' 分过渡休息。前 '+n+' 次超时 '+B.slice(0,n).filter(t=>t>60).length+' 次。':
      ' 秒。'+(k?'第二组物品较少，不能把差异都归于标签。':'条件相同，前 '+n+' 次有 '+B.slice(0,n).filter((x,j)=>x<A[j]).length+' 次更快。'))];
  }];
  const cameraView=q=>[q?'移动取景框。对照全景与近景，看哪些地物同时进入镜头，哪些仍在画面以外。':'在两幅带日期的街景上移动校准线。以路口和屋顶为参照，检查取景方向是否一致。',[
    P(q?'镜头中心':'后图偏移',q?80:-27,q?280:27,q?130:23,'格'),C('对照',q?['宽幅','窄幅']:['不变地标','改建记录'])
  ],([n,k])=>{
    const half=k?43:80,sites=[60,133,224,289],seen=sites.map((x,i)=>abs(x-n)<=half?['树','屋','路口','水池'][i]:'').filter(Boolean);
    const view=(y,u,g)=>place(u,y,line(16,0,344,0,sea,5)+tree(60,-4,.64)+house(133,-4,.82)+line(224,-34,224,13,slate,7)+
      (g?house(289,-4,.94):oval(289,-11,28,8,water,deep)));
    return [paperChart(q?'全景参照':'旧照 · 新照',q?(k?'近景':'宽景'):(n?'尚未对齐':'对齐'))+
      (q?view(113,0,false)+drag(0,rect(n-half,48,2*half,101,'#ffd96530',3,clay,3)+pin(n,146),1):
      view(83,0,false)+view(147,n,k)+dash(224,46,224,156,rose)+drag(0,pin(224+n,146),1))+
      slider(0,n,q?80:-27,q?280:27),q?'中心 '+n+' 格，'+(k?'近':'宽')+'景按地标中心计，包含'+(seen.join('、')||'零处标记')+'。镜头外的情况需要其他照片。':
      '新图横移 '+n+' 格。'+(n?'先让两次路口重合。':'两幅路口重合。')+(k?'改建资料可以另行核实水池处的新建筑。':'只看稳定地标。')];
  }];
  const sampleBias=()=>['从模拟社区的 20 户中查看自愿回复。开放问法允许报告其他需要和没有困难。换为只问某一困难的问法，比较记录。',[
    P('回复数量',1,20,8,'户'),C('提问方式',['开放询问','只问排队'])
  ],([n,k])=>{
    const responses=[0,2,1,2,0,1,1,2,0,2,0,2,1,1,0,2,2,1,2,0],r=responses.slice(0,n);
    return [paperChart('已回 '+n+' 户','未回 '+(20-n)+' 户')+
      repeat(20,j=>tap(0,j+1,rect(24+31*(j%10),51+32*Math.floor(j/10),26,28,j>=n?fog:k&&responses[j]!==0?sea:[clay,teal,amber][responses[j]])))+
      words(180,144,k?'橙 · 排队，灰蓝 · 其他未分':'橙 · 排队，绿 · 其他，黄 · 无困难',329)+slider(0,n,1,20),
      '有 '+n+' 户回复，'+r.filter(z=>z===0).length+' 户提到排队。'+(k?'其余回复没有细分，可能遗漏其他需要。':'另有 '+r.filter(z=>z===1).length+' 户提到其他需要。')+'结论只覆盖有记录的家庭。'];
  }];
  const shelfCheck=files=>[files?'按同一个目标找“海报第二版”。逐个打开列表，再比较重名或区分版次时的候选数量。':'把彩笔放到约定的小格，回放同伴按一至六号格依次查找的过程，再试一次。',[
    P('查到第几格',1,6,3,'',1,7200),files?C('命名',['都叫海报','带版次']):R('彩笔位置',1,6,4,'号')
  ],([n,k])=>{
    const versions=[3,5,1,6,2,4],placeAt=files?5:k;
    return [paperChart('已查 '+n+' 格',files?(k?'按版次':'名称重复'):'约定第 2 格')+
      rect(14,56,332,85,rock)+repeat(6,j=>{const x=21+54*j;
        return tap(0,j+1,rect(x,63,48,70,j<n?mint:fog)+
          (files?words(x+24,102,k?'版 '+versions[j]:'海报',41):
            j===k-1?repeat(3,r=>rect(x+8+r*11,78,8,43,[teal,amber,rose][r])):words(x+24,102,j+1,40)))})+
      slider(0,n,1,6),'已查 '+n+' 格。'+(files?k?'名称可唯一定位第 5 格。':'六个名称相同，需查内容。':'彩笔在 '+k+' 号格，'+(k===2?'符合约定。':'和约定的位置不同。'))+(n>=placeAt?'已查到目标。':'还未查到目标。')];
  }];
  const marketAccount=()=>['核对义卖交接清单。改变补入、售出和盘点记录，保留待查差异。期初 20 份，已退回 2 份。',[
    P('售出',0,18,12,'份'),R('补入',0,10,6,'份'),R('盘点',0,28,11,'份')
  ],([n,k,b])=>{
    const expected=18+k-n,delta=b-expected;
    return [paperChart('应有 '+expected+' 份','差异 '+delta+' 份')+
      repeat(2,j=>words(180,57+j*57,j?'实物盘点':'期初加补入，减售出与退回',312)+
        bar(29,67+j*57,302,j?b:expected,28,j?clay:teal))+slider(0,n,0,18),
      '20 + '+k+' − '+n+' − 2 = '+expected+' 份，实际 '+b+' 份。'+(delta?'相差 '+abs(delta)+' 份，待核查交接记录。':'本次数量吻合。')];
  }];
  register([
    ["practice.r849.009","把小动物的动作记成观察记录","记下时间、观察地点和看见的动作。把“也许在做什么”另写一栏，保留没有看清的地方。","中小学综合实践活动课程指导纲要（2017年） · 三至六年级 · 观察周围的动植物 · 附件2",'watchPath',0],
    ["practice.r849.024","环境观察要分清现象和来源","按地点、时段记录公开可见的现象，另查对应时间和区域的公开资料。相邻或同时出现只能提示待查线索，不能直接断定原因。","中小学综合实践活动课程指导纲要（2017年） · 七至九年级 · 调查附近的环境污染线索 · 附件2",'watchPath',1],
    ["practice.r849.023","记录观察路线和未识别项","多次观察尽量固定路线、时段和观察时长。遇到无法确认的种类保留特征和待核标记，不能把每次目击都当作一种新生物。","中小学综合实践活动课程指导纲要（2017年） · 七至九年级 · 记录家乡生物多样性 · 附件2",'watchPath',2],
    ["practice.r849.013","给生活小技巧设置对照","把小技巧和原做法放在相近条件下试，用相同标准记结果。重复几次，留意哪些情况下技巧没有起作用。","中小学综合实践活动课程指导纲要（2017年） · 三至六年级 · 检验一个日常小技巧 · 附件2",'timeTest',0],
    ["practice.r849.010","用实际用时修订时间表","先连续几天记下每件事的起止时间，再试一次调整。把过渡和休息也算进去，检查改动能否在普通一天完成。","中小学综合实践活动课程指导纲要（2017年） · 三至六年级 · 比较课余时间安排 · 附件2",'timeTest',1],
    ["practice.r849.015","比较新旧照片要找共同地标","先核对照片日期与地点，再用相对稳定的建筑或路口判断拍摄方向。另找一份有日期的公共记录核实看似明显的变化。","中小学综合实践活动课程指导纲要（2017年） · 三至六年级 · 从两类材料看家乡变化 · 附件2",'cameraView',0],
    ["practice.r849.014","照片能证明哪些空间关系","全景交代位置，近景保留细节。记录拍摄点和方向，避免把镜头外没有拍到的情况说成不存在。","中小学综合实践活动课程指导纲要（2017年） · 三至六年级 · 用摄影记录一个校园场景 · 附件4",'cameraView',1],
    ["practice.r849.019","调查提问避免暗示答案","先询问对方的实际经历，允许回答没有困难或另有需求。汇总时说明受访范围，不能用自愿回答者代替全部居民。","中小学综合实践活动课程指导纲要（2017年） · 七至九年级 · 调查长者公共服务需求 · 附件2",'sampleBias'],
    ["practice.r849.006","用取用结果检查归位","先和家人约好物品的位置。整理后请对方按约定找一找，再确认用完能放回同一处。","中小学综合实践活动课程指导纲要（2017年） · 一至二年级 · 整理自己的日用品 · 附件3",'shelfCheck',0],
    ["practice.r849.012","用同伴检索测试命名规则","文件名应能区分内容和版本。让一名没参与命名的同伴按规则寻找指定文件，记录误选的原因，再修订名称。","中小学综合实践活动课程指导纲要（2017年） · 三至六年级 · 设计可供同伴找到文件的规则 · 附件4",'shelfCheck',1],
    ["practice.r849.017","义卖实物账要能核对去向","期初数量加上补入量，应能用售出、退回和期末结存等去向解释。先对照实物和交接记录，差异未核实前不擅自补数。","中小学综合实践活动课程指导纲要（2017年） · 三至六年级 · 给公益义卖做分工和记录 · 附件3",'marketAccount']
  ],{watchPath,timeTest,cameraView,sampleBias,shelfCheck,marketAccount});

  const attendance=()=>['逐条扫描签到表。蓝点表示首次出现，橙点表示重复参加，缺失标识的记录另放一行。',[
    P('查到第几条',1,10,7,'条',1,8100),C('核查方式',['按人次','按人数'])
  ],([n,k])=>{
    const keys=[0,1,2,1,0,3,4,2,1,4],valid=keys.slice(0,n).filter(x=>x!==4),unique=new Set(valid).size;
    return [paperChart('已查 '+n+' 条',k?unique+' 人':valid.length+' 人次')+
      repeat(5,j=>words(43,56+23*j,['甲','乙','丙','丁','待核'][j],55))+
      repeat(10,j=>{const y=51+23*keys[j],first=keys.indexOf(keys[j])===j;return tap(0,j+1,
        line(79+28*j,47,79+28*j,148,fog,1)+dot(79+28*j,y,9,j>=n||keys[j]===4?fog:first?deep:k?ivory:amber,first?deep:clay))})+
      slider(0,n,1,10,79,181,252),
      '前 '+n+' 条，可核 '+valid.length+' 人次、'+unique+' 人。'+(k?'重复编号画空心，只计首次。':'重复参与也算人次。')+'缺失标识 '+(n-valid.length)+' 条，保留待核。'];
  }];
  const overlayItem=scale=>[scale?'实物长 2 m、宽 1 m。模型用 cm 标注。先核正面长度，再核侧面，比较是否同倍缩小。':'把新纸件盖在参考样上，先对齐左边，再看右边与中间折线是否相合。',[
    scale?P('模型长度',10,30,20,'cm',.5):P('左边偏移',-25,25,11,'格'),
    scale?R('模型宽度',4,16,8,'cm',.5):R('新折痕偏移',-20,20,9,'格'),
    scale?R('缩小倍数',8,20,10,'倍'):C('新纸宽',['相同','较窄'])
  ],([n,k,b])=>{
    const x=scale?52:95+n,w=scale?n*6:b?131:168,h=scale?k*6:82;
    const wr=scale?1200/b:168,hr=scale?600/b:82;
    const valid=scale?n===200/b&&k===100/b:!n&&!k&&!b;
    return [paperChart(scale?'模型与目标':'对照样与新纸',valid?'重合':'还有偏差')+
      rect(scale?52:95,51,wr,hr,tea,2,rock,2)+rect(x,51,w,h,'#337b9d55',1,deep,2)+
      (scale?drag(0,pin(x+w,51+h/2),6)+drag(1,pin(x+w/2,51+h),6,true):
        dash(179,47,179,143,earth)+drag(1,line(x+w/2+k,50,x+w/2+k,136,teal,2)+pin(x+w/2+k,83),1)+drag(0,pin(x,116),1))+
      slider(0,n,scale?10:-25,scale?30:25),
      scale?'缩小 '+b+' 倍，目标 '+fmt(200/b)+' × '+fmt(100/b)+' cm。模型 '+n+' × '+k+' cm，长宽分别偏 '+fmt(n-200/b)+' 与 '+fmt(k-100/b)+' cm。':
      '新纸左边偏 '+n+' 格，宽度'+(b?'较窄。':'相同。')+'新折痕相对自己中点偏 '+k+' 格。先让外边相合，再查折痕。'];
  }];
  const movingPattern=()=>['两片纸样绕同一接点转动。观察两处标记之间需要多长的连接带，保持动作角度不变再改带长。',[
    P('抬起角',0,140,80,'°',2,8000),R('连接带长',10,90,55,'格')
  ],([n,k])=>{
    const x=115,y=99,a=90-n,p=x+45*cos(a),u=y+45*sin(a),d=Math.hypot(p-x,u-y-45);
    return [paperChart('动作 '+n+'°',d<=k?'带长足够':'会受限制')+
      rect(x-53,y-49,53,98,tea)+line(x,y,x,y+45,rock,5)+
      place(x,y,rect(0,-12,57,24,water,5,deep,2),1,a)+dot(x,y,6,deep)+
      line(x,y+45,p,u,d<=k?teal:rose,3,'5 3')+dot(x,y+45,5,earth)+compass(x,y,p,u,-1)+
      tag(269,72,'需 '+fmt(d,1)+' 格',134)+tag(269,122,'有 '+k+' 格',134)+slider(0,n,0,140),
      '目标动作 '+n+'°，两端直距 '+fmt(d,1)+' 格，连带共 '+k+' 格。'+(d<=k?'长度满足几何条件。':'带长不够，虚线为需要的跨度。')+'忽略材料弹性，纸样不能代替成品试穿。'];
  }];
  const ribStudy=()=>['对照同尺寸模型，一块有仿叶脉压纹，另一块无纹。按模拟测量记录查看相同载荷下中心下降距离。',[
    P('载荷',0,5,3,'块'),C('第二块材料',['同规格','更厚']),C('结构',['有压纹','无压纹'])
  ],([n,k,b])=>{
    const d=[0,3,6,9,13,19][n],v=Math.round((b?d:[0,2,3,5,8,12][n])*(k ? 0.7:1));
    return [paperChart('同时加载 '+n+' 块',k?'材料不同':'同规格')+
      repeat(2,j=>{const x=16+176*j,t=j?v:d;return rect(x,99,14,46,rock)+rect(x+131,99,14,46,rock)+
        curve(series(21,i=>[x+7+i*6.5,99+t*sin(i*9)]),teal,j&&k?7:4)+
        (j&&!b?repeat(5,m=>line(x+26+22*m,97+t*sin(30+m*30),x+33+22*m,91+t*sin(30+m*30),forest,2)):'')+
        repeat(n,i=>rect(x+57,91+t-9*i,32,8,amber,2))+words(x+73,149,t+' mm',106)})+slider(0,n,0,5),
      '载荷 '+n+' 块，无纹参考下降 '+d+' mm，第二块'+(b?'无纹':'有压纹')+'下降 '+v+' mm。'+(k?'厚度也改变，不能单归因于结构。':'同规格下比较变形量。')+'数据为课堂模拟记录。'];
  }];
  register([
    ["practice.r849.020","区分参与人数和参加人次","先决定图表要回答有多少人还是参加了多少次。算人数要按匿名标识去重，算人次则保留每次有效参与。缺失记录另作说明。","中小学综合实践活动课程指导纲要（2017年） · 七至九年级 · 从活动数据到可核图表 · 附件4",'attendance'],
    ["practice.r849.004","重复制作时留下对照样","折出第一个合用的小件后，留作样子。后面的纸件按相同顺序折好，再把边和折痕放在一起比。","中小学综合实践活动课程指导纲要（2017年） · 一至二年级 · 用纸或黏土做一件可辨认的作品 · 附件5",'overlayItem',0],
    ["practice.r849.016","用第二处尺寸复核模型比例","先确定实物与模型的单位和缩小倍数，再用另一处已知长度复核。如果只有一个方向偏差大，要检查该方向的量取和制作。","中小学综合实践活动课程指导纲要（2017年） · 三至六年级 · 按比例制作简单建筑模型 · 附件5",'overlayItem',1],
    ["practice.r849.021","纸样试动作要保留同一条件","用同一活动模型做规定动作，观察折叠处或接缝是否限制活动。改一处尺寸后重试。纸样只能初步检查结构，不能代替成品试穿。","中小学综合实践活动课程指导纲要（2017年） · 七至九年级 · 用纸模检验服装结构构思 · 附件5",'movingPattern'],
    ["practice.r849.022","仿生设计要验证结构的作用","先明确自然结构怎样发挥作用，再提取能放进模型的结构特征。用材料和尺寸相近的普通模型作对照，检查目标功能是否改善。","中小学综合实践活动课程指导纲要（2017年） · 七至九年级 · 从生物的结构得到设计灵感 · 附件5",'ribStudy']
  ],{attendance,overlayItem,movingPattern,ribStudy});

  const messageStage=()=>['回放一次小组转述。原建议是在图书角旁增加一个还书盒。改变转述中的地点、数量，分清哪一项需要再次核对。',[
    P('传递步骤',1,3,2,'步',1,6800),C('转述地点',['图书角','门口']),R('转述数量',1,3,2,'个')
  ],([n,k,b])=>{
    const issue=k||b!==1;
    return [paperChart('转述第 '+n+' 步',n<3?'待核对':issue?'内容有变':'原意一致')+
      repeat(2,j=>{const x=14+j*173;
        return rect(x,44,159,110,j&&n===1?fog:grass)+words(x+79,63,j?'转述':'原建议',117)+
          (j&&n===1?'':tag(x+79,92,j&&k?'门口':'图书角',104)+
          repeat(j?b:1,t=>rect(x+24+t*39,117,27,22,teal)+line(x+28+t*39,122,x+46+t*39,122,ink,2)))})+
      slider(0,n,1,3),
      '第 '+n+' 步，转述设为'+(k?'门口':'图书角')+'、'+b+' 个。'+(n===1?'先听清地点和数量。':n===2?'请提出建议的同学再确认。':issue?'变化的部分应单列为自己的想法。':'地点和数量都和原建议一致。')];
  }];
  const museumCards=q=>[[
    '移动展柜编号。比较展签能直接查到的形状与个人推测，试着改错登记的展柜号码。',
    '回放讲解员交接路线。比较只给展品名和附上柜号、位置两种方式，检查接手者能否找到目标。',
    '把“细心整理”改成模拟入库核对任务。逐件检查藏品编号、柜号和架位，跟踪错放是否得到复核。'
  ][q],[
    P('查看柜号',1,4,2,'号',1,6900),
    C('记录',q===0?['展签内容','个人推测']:q===1?['仅名称','补全位置']:['调整前','复核后']),
    R(q===0?'摘记柜号':'目标柜号',1,4,3,'号')
  ],([n,k,b])=>{
    const names=['陶杯','木盒','陶杯','木盒'],real=q===2&&!k?[1,3,2,4]:[1,2,3,4],i=real[n-1];
    const art=paperChart('第 '+n+' 柜',q===2?'编号 '+i:q===0&&k?'个人推测':names[i-1])+
      repeat(4,j=>{const x=53+84*j,v=real[j];
        return tap(0,j+1,rect(x-38,42,76,114,j+1===n?mint:fog,4,j===b-1?clay:slate,2)+
          (v%2?place(x,107,path('M-24 -38H24L15 0H-15Z',v===1?amber:clay,earth,2)+oval(0,-38,24,7,sand,earth)):
            rect(x-22,70,44,37,v===2?tea:rock,2,earth)+line(x-22,81,x+22,81,earth,2))+
          words(x,140,q===2?'件 '+v:q===1&&!k?names[v-1]:'柜 '+(j+1),66))})+slider(0,n,1,4);
    return [art,'查到 '+n+' 柜。'+(q===0?'摘记为 '+b+' 柜，'+(n===b?'编号一致。':'先核对编号。')+(k?'“以前的主人很喜欢它”是推测。':'本例展签注明名称为'+names[n-1]+'。'):
      q===1?'目标是 '+b+' 柜的'+names[b-1]+'。'+(k?'补柜号后能唯一定位。':'同名展品有两件，只报名称易混。'):
      '目标柜 '+b+'。'+(k?'第二、三号已回到对应柜位。':'第二、三号位置对调。')+(i===n?'当前柜号与件号一致。':'应记录差异。'))];
  }];
  const revisedRule=()=>['班级借阅规则试行。按同样的周数比较未及时归还次数，统计已批准延期的情况，再检查调整范围。',[
    P('试行周数',1,5,3,'周',1,7000),C('规则版本',['原来','加提醒']),C('延期记录',['单列','混计'])
  ],([n,k,b])=>{
    const d=k?[3,2,2,2,1]:[5,4,4,2,3],e=[1,2,1,0,2],z=sum(d.slice(0,n)),v=sum(e.slice(0,n));
    return [paperChart('第 '+n+' 周','累计 '+(z+b*v)+' 次')+
      repeat(5,i=>tap(0,i+1,rect(28+65*i,147-14*d[i],42,14*d[i],i<n?teal:fog,1)+
        rect(28+65*i,147-14*(d[i]+e[i]),42,14*e[i],b?teal:amber,1)+words(49+65*i,161,'第'+(i+1)+'周',52)))+slider(0,n,1,5),
      '前 '+n+' 周，'+(k?'加提醒后':'原来')+'实际未及时归还 '+z+' 次，批准延期 '+v+' 次。'+(b?'混计会把例外也算进去。':'橙色例外单独保留。')+'模拟同样借阅规模，变化不等于唯一因果。'];
  }];
  register([
    ["practice.r849.005","转述建议时保留原意","先听清同伴希望改变什么，再用自己的话说一遍，请对方核对。记录时把同伴的建议和自己的想法分开。","中小学综合实践活动课程指导纲要（2017年） · 一至二年级 · 了解少代会代表的任务 · 附件6",'messageStage'],
    ["practice.r849.011","展签事实和个人解读分栏写","记下展品、展柜和展签原意，再把自己根据外形作出的解释标为推测。核查新发现时，要能找到同一件展品。","中小学综合实践活动课程指导纲要（2017年） · 三至六年级 · 从场馆展项找一项可核信息 · 附件6",'museumCards',0],
    ["practice.r849.018","岗位反馈要对准具体动作","先明确岗位交付什么，再记录本人完成的动作。请接手者指出哪里方便、哪里还缺信息，把反馈转成下次能检查的改动。","中小学综合实践活动课程指导纲要（2017年） · 三至六年级 · 体验校内一个真实岗位 · 附件6",'museumCards',1],
    ["practice.r849.027","用可观察的任务理解岗位要求","把岗位介绍中的抽象要求换成可以完成和复核的小任务。记录操作过程及接手者反馈，说明这次体验覆盖了岗位的哪一部分。","中小学综合实践活动课程指导纲要（2017年） · 七至九年级 · 调查岗位条件并做一次职业体验 · 附件6",'museumCards',2],
    ["practice.r849.025","班级规则先试行再修订","写明规则适用于谁、何时生效、有哪些例外。试行后记录具体困难和不同意见，改写对应条款，再看同一类问题是否减少。","中小学综合实践活动课程指导纲要（2017年） · 七至九年级 · 共同制定并试行班规班约 · 附件6",'revisedRule']
  ],{messageStage,museumCards,revisedRule});

  return labs;
})();
