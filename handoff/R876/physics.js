// Local physics workbench. Simulated measurement records, comparisons
// and interactive diagrams are independent from the assessed item. No instruments,
// live measurements or external services are used.
const physics876Labs=(()=>{
  const {labs,lab,range:R,choose:C,ink,jade,teal,mint,blue,sky,ochre,gold,orange,ivory,paper,
    rect,dot,line,path,txt,place,repeat,tap,drag,grip,tree,person,label}=projectLabKit('physics876');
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
  const house=(x,y,s=1,c=clay)=>place(x,y,rect(-13,-17,26,18,ivory,1,slate,1)+path('M-17 -17L0 -31L17 -17Z',c)+rect(-5,-11,9,12,ocean,1),s);
  const peak=(x,y,s=1,c=slate)=>place(x,y,path('M-55 0L-7 -58L4 -68L54 0Z',c)+path('M-20 -42L4 -68L24 -41L10 -49L5 -42L-7 -50Z',snow),s);
  const abs=Math.abs,clamp=(x,min,max)=>Math.max(min,Math.min(max,x)),sum=a=>a.reduce((s,v)=>s+v,0);
  const navy='#153252',ice='#edf6fb',water='#a9dcea',deep='#1d6b86',grass='#dfebc7',rock='#967357',amber='#e9ad61';
  const bar=(x,y,w,a,b,c=teal,d=fog,h=16)=>rect(x,y,w,h,d,4)+rect(x,y,w*clamp(a/b,0,1),h,c,4);
  const bead=(x,y,r,c,s=ink)=>dot(x+1.5,y+2,r,'#1b344522')+dot(x,y,r,c,s,.7)+dot(x-r*.28,y-r*.35,r*.41,'#ffffff47');
  const node=(name,text='',style='')=>{const n=document.createElement(name);n.textContent=text;n.className=style;return n};
  const steps=(n,v,i,lo=1,y=181)=>track(i,v-lo,n-1,35,y,290);
  const brass='#d5a35b',bronze='#9f753b',pine='#153d42',patina='#689b8e',deepGold='#78532a',tea='#ebd5ad',indigo='#3b5085';
  const station=(x,y,active,accent=teal)=>dot(x,y,active?10:7,paper,accent,2.3)+(active?dot(x,y,5,accent):'');
  const zoomArchive=(root,controls,source)=>{
    const box=root.querySelector('.physics876'),stage=box.querySelector('.project-stage'),caption=box.querySelector('.project-legends'),check=box.querySelector('.project-check');
    const rows=[...box.querySelectorAll('.project-row')];
    const read=()=>rows.map(row=>row.querySelector('input')?.valueAsNumber??[...row.querySelectorAll('button')].findIndex(b=>b.getAttribute('aria-pressed')==='true'));
    const details=node('details','','h876-archive'),summary=node('summary','放大图像和对照记录');
    const button=(t,fn)=>{
      const b=node('button',t);b.type='button';b.onclick=fn;return b;
    };
    const still=node('div','','h876-still'),memo=node('p'),note=node('p'),bar=node('div','','h876-tools'),status=node('span');
    let held=null,zoom=1,px=.5,py=.5,shown=false,start=null;
    function crop(){
      const svg=still.firstElementChild;if(!svg)return;
      const w=360/zoom,h=200/zoom;
      px=clamp(px,.5/zoom,1-.5/zoom);py=clamp(py,.5/zoom,1-.5/zoom);
      svg.setAttribute('viewBox',[px*360-w/2,py*200-h/2,w,h].join(' '));
      status.textContent='放大 '+zoom+' 倍';still.classList.toggle('h876-panning',zoom>1);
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
    box.append(node('small','依据 · '+source,'h876-origin'),details);
  };

  const P=(name,min,max,start,unit='',step=1,ms=4500)=>({...R(name,min,max,start,unit,step),ms});
  // Step a single model parameter. Elapsed playback time is independent of
  // the simulation's physical time. Input events use the same path as the sliders.
  const playback=(root,controls)=>{
    const box=root.querySelector('.physics876'),row=box.querySelector('.project-tools');
    const strips=[...row.querySelectorAll('.project-row')],stage=box.querySelector('.project-stage');
    const i=controls.findIndex(c=>c.ms);if(i<0)return;
    const {name,min,max,step,ms}=controls[i],range=strips[i].querySelector('input');
    const bar=node('div','','p876-play'),button=(t,fn)=>{const a=node('button',t);a.type='button';a.onclick=fn;return a};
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
      if(labs[id])throw Error('Duplicate R876 model '+id);
      lab(id,title,'physics-876-'+kind+'-'+id.slice(8),prompt,controls,check,(values,shown)=>{
        const [art,summary,explain='']=draw(values,shown);
        return [art,summary,explain+note];
      });
      const run=labs[id].run;
      labs[id].run=(root,result,id)=>{run(root,result,id);playback(root,controls);zoomArchive(root,controls,source)};
    }
  };
  const cobalt='#225d9b',aqua='#7accdf',copper='#ba7047',rust='#904020',steel='#829cab',silver='#b7cdd3',pale='#f3f8fc',glass='#e3f3f6',lemon='#f8d97d',magenta='#af4371';
  const work=(title,q='',bg=ice)=>board(bg)+tag(180,20,title+(q?' · '+q:''),328,ocean,paper);
  const panel=(x,y,w,h,c=paper,s='#abc4ce')=>rect(x+1.4,y+2.1,w,h,'#14324a19',6)+rect(x,y,w,h,c,6,s,.9);
  const trace=(xs,ys,tone=teal,weight=2.7,dash='')=>repeat(xs.length-1,j=>line(xs[j],ys[j],xs[j+1],ys[j+1],tone,weight,dash));
  const slider=(i,n,min,max,x=29,y=180,w=302)=>track(i,n-min,max-min,x,y,w);


  const marine='#10293f',dusk='#1d3e5a',beamBlue='#8ce6fb',beamGold='#ffda75',tangerine='#ff9d77',pistachio='#a2e3c9';
  const skyBoard=(title,detail)=>board(marine)+frame(9,41,342,117,18,6,'#92c5e31c')+
    tag(106,21,title,194,dusk,ice)+tag(277,21,detail,144,'#285879',paper);
  const bright=(x,y,a,b,c=beamGold,w=2)=>line(x,y,a,b,c+'20',w+6)+line(x,y,a,b,c,w);
  const lit=(x,y,r,c)=>dot(x,y,r*2,c+'21')+dot(x,y,r,c)+dot(x-r*.24,y-r*.26,r*.46,paper);
  const tinyEye=(x,y,s=1)=>place(x,y,path('M-20 0Q0 -22 20 0Q0 22 -20 0Z',ivory,sea)+dot(0,0,9,teal,ocean)+dot(0,0,5,navy)+dot(-3,-2,2,paper),s);
  const opticalLens=(x,y,r,w=7)=>place(x,y,path('M0 -'+r+'q'+(2*w)+' '+r+' 0 '+2*r+'q-'+(2*w)+' -'+r+' 0 -'+2*r+'Z','#8cdaed80',beamBlue,1.6)+
    path('M0 -'+(r-4)+'q-'+(w+1)+' '+r+' 0 '+(2*r-8),'none','#ffffffc9',1.1));
  const litTrack=(i,n,a,b,x=29,y=179,w=302)=>line(x,y,x+w,y,slate,5)+line(x,y,x+w*(n-a)/(b-a),y,beamBlue,4)+grip(x+w*(n-a)/(b-a),y,i,w/(b-a));
  const mirrorRays=parallel=>[
    parallel?'让一束平行光射向曲面，拖动焦距、切换镜面并打开反向延长线。亮线是实际光线，虚线仅用于定位虚焦点。镜面按抛物面截线模拟。':
      '点镜面切换形状。观察模式从眼睛逆推视线，比较同一镜宽下能接收的方向。照明模式把光源放在凹面焦点附近，再移动光源看反射光是否平行。单位为示意格。',
    [C('镜面',['凸面','凹面','平面'],parallel?1:0),P('焦距标度',54,94,72,'格',2),R('光束半宽',14,42,32,'格',2),
      parallel?C('辅助线',['关闭','显示虚焦点'],1):C('使用方式',['眼睛观察','灯源在焦点距离','灯源更远'])],
    ([k,f,w,h])=>{
      const s=[1,-1,0][k],V=241,Y=100,dist=h===1?f:h===2?f+69:174,source=V-dist;
      const xm=u=>V+s*u*u/(4*f),ym=u=>Y+u;
      // Normal to x = V + s u² / 4f. Reflect d by d − 2(d·n)n/|n|².
      const reflect=u=>{
        const x=xm(u),d=parallel?1:x-source,b=parallel?0:u,g=-s*u/(2*f),p=2*(d+b*g)/(1+g*g);
        return (b-p*g)/(p-d);
      };
      const a=2*Math.atan(abs(reflect(w)))*180/PI,focus=V+s*f;
      return [skyBoard(['凸面','凹面','平面'][k]+(parallel?(h?' · 辅助线开':' · 平行光'):h?' · 灯源':' · 逆推视线'),parallel?(s?'f = '+f+' 格':'无有限焦点'):'边缘夹角 '+fmt(a,1)+'°')+
        line(12,Y,348,Y,sea,1,'5 4')+
        repeat(7,j=>{
          const u=w*(j-3)/3,x=xm(u),y=ym(u),m=reflect(u),
            dx=Math.min(x-15,m>0?(156-y)/m:m<0?(42-y)/m:400),a0=parallel?16:source,b0=parallel?y:Y;
          return bright(a0,b0,x,y,beamGold,1.45)+arrow(a0,b0,a0+(x-a0)*.66,b0+(y-b0)*.66,beamGold,1.3)+
            bright(x,y,x-dx,y+dx*m,beamBlue,1.65)+
            (dx>24?arrow(x,y,x-dx*.81,y+dx*m*.81,beamBlue,1.3):'')+
            (parallel&&s===1&&h?line(x,y,focus,Y,tangerine,1.4,'4 4'):'');
        })+
        tap(0,(k+1)%3,repeat(24,j=>line(xm(-48+j*4),ym(-48+j*4),xm(-44+j*4),ym(-44+j*4),ice,4.4)))+
        (parallel?s===-1||s===1&&h?drag(1,lit(focus,Y,5,tangerine),s):'':
          h?lit(source,Y,7,beamGold):tinyEye(source,Y,.8))+
        drag(2,dot(xm(w),Y+w,7,sand,navy,1),1,true)+
        litTrack(1,f,54,94),
        (parallel?'平行光':h===0?'从眼睛逆推':h===1?'灯源距镜顶 '+f+' 格':'灯源距镜顶 '+dist+' 格')+'，半宽 '+w+' 格，焦距标度 '+f+'。'+['凸面。','凹面。','平面，此时不使用焦距。'][k]+
        (parallel?['反射光发散。','反射光会聚于镜前。','反射光仍平行。'][k]+(h?'凸面时显示虚焦点。':'辅助线关闭。'):
          '边缘光线夹角约 '+fmt(a,1)+'°。'+(h===0?'同位置同口径下，可与平面比较视野。':k===1&&h===1?'此时凹面反射光平行。':'查看反射光的方向差。'))];
    },'核对反射方向'];
  const shutter=()=>['同一光圈下，像点匀速向右。改变像面速度和曝光时长，慢放同一曝光过程。上方为所选快门，下方固定 10 ms。拖影长度只按像点在曝光期间的位移估算。',[R('像面速度',0,200,120,'mm/s',10),R('曝光时长',1,40,25,'ms'),P('曝光进度',0,100,70,'%',1)],([v,t,p])=>{
    const d=v*t/1000,b=v*.01;
    return [skyBoard('快门 · 位移轨迹',p+' %')+
      repeat(2,i=>{
        const y=68+61*i,L=32*(i?b:d)*p/100,c=i?beamBlue:beamGold;
        return tap(1,i?10:30,tag(43,y,i?'10 ms':t+' ms',69,dusk,paper)+
          repeat(17,j=>line(80+16*j,y-17,80+16*j,y+17,'#d7f1ff36',1))+
          line(80,y,80+L,y,c+'4d',19)+repeat(14,j=>dot(80+j*L/14,y,8,c+'43'))+
          drag(2,lit(80+L,y,6,c),Math.max(.15,32*(i?b:d)/100)));
      })+litTrack(2,p,0,100),
      '像速 '+v+' mm/s，曝光 '+t+' ms。进度 '+p+'%，已经移动 '+fmt(d*p/100,3)+' mm。全程 '+fmt(d,3)+' mm，对照 '+fmt(b,3)+' mm。'+(v?'同速下曝光越短，运动拖影越短。':'静止时无运动拖影。')];
  },'检查毫秒换算'];
  register([
    ["physics.choose-convex-or-concave-mirror-by-viewing-field-or-outgoing-beam","从扩展可见范围和改变照明光束区分两种曲面镜用途","凸面镜能使来自较广区域的光进入观察者视线。凹面反射器可在适合的光源位置使反射光较集中。观察范围和照明光束是两种目标。","人教版（2022课标） · 八年级上册 · 印刷第 101 页",'mirrorRays',0],
    ["physics.sk8u-curved-mirror","根据平行光反射后的走向辨认曲面镜","凹面镜和凸面镜对比图中，来光平行，反射后的光束分别会聚与发散。","苏科版（2022年课标修订） · 八年级上册 · 印刷第 56 页",'mirrorRays',1],
    ["physics.compare-shutter-durations-with-aperture-fixed-to-interpret-motion-blur","固定光圈后用曝光时间解释运动拖影","图5.3-8和图5.3-9分别比较光圈与清晰范围、快门时间与运动画面。用相同光圈、相同运动速度的两张记录隔离快门时间的影响。","北师大版（2022课标修订·郭玉英主编） · 八年级上册 · 印刷第134页",'shutter']
  ],{mirrorRays,shutter});

  const detail=(x,y,w,h,art,scale=1,u=0,v=0)=>'<svg x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" style="width:'+w+'px;height:'+h+'px;overflow:hidden;border-radius:0" viewBox="'+[u-w/scale/2,v-h/scale/2,w/scale,h/scale].join(' ')+'" overflow="hidden">'+art+'</svg>';
  const objective=()=>['双凸透镜近轴模型。拖动小箭头，比较物镜产生的中间实像。目镜距中间像恰为一个目镜焦距，出射同一物点的光线彼此平行。焦距和图中长度用同一示意格，不代表真实仪器尺寸。',[C('观察',['近处小样','远处目标']),P('距离档',0,12,3,'档'),C('光路',['只到中间像','穿过目镜'],1)],([k,n,h])=>{
    const u=k?100+5*n:20+n,f=k?31:16,v=f*u/(u-f),m=v/u,x=k?176:121,a=x-u,b=x+v,e=b+22,p=k?-35:-8,q=-m*p,Y=100;
    return [skyBoard(k?'远处 · 物镜成像':'近处 · 物镜成像','实像 × '+fmt(m))+
      line(10,Y,351,Y,sea,1,'5 5')+opticalLens(x,Y,50)+
      (h?opticalLens(e,Y,53):'')+
      repeat(3,j=>{
        const r=[0,p,p*.5][j],t=q+22*(q-r)/v,c=[beamGold,beamBlue,tangerine][j];
        return bright(a,Y+p,x,Y+r,c,1.5)+bright(x,Y+r,b,Y+q,c,1.5)+
          (h?bright(b,Y+q,e,Y+t,c,1.5)+bright(e,Y+t,e+25,Y+t-q*25/22,c,1.4):'');
      })+
      drag(1,arrow(a,Y,a,Y+p,paper,3)+dot(a,Y+p,5,ivory,navy),k?-5:-1)+
      arrow(b,Y,b,Y+q,pistachio,3)+lit(b,Y+q,4,pistachio)+
      tap(0,1-k,tag(44,145,'物距 '+u,84,dusk,paper))+tap(2,1-h,tag(308,84,h?'目镜开':'目镜关',87,dusk,paper))+
      litTrack(1,n,0,12),
      '物距 '+u+'，物镜焦距 '+f+'，像距约 '+fmt(v)+'，中间实像倒立'+(m>1?'放大。':m===1?'等大。':'缩小。')+(h?'目镜接收来自中间像的光。':'只看物镜成像。')];
  },'用物距和像距比较'];
  const dialFace=()=>dot(0,0,18,paper,slate,1)+repeat(12,j=>line(15*sin(30*j),15*cos(30*j),17*sin(30*j),17*cos(30*j),navy,.7))+
      line(0,0,2,-11,rose,1.2)+line(0,0,7,4,navy,2)+dot(0,0,1.4,navy);
  const moonFace=()=>dot(0,0,26,'#d7d6cd',slate,1)+repeat(19,j=>{
      const x=18*sin(j*67),y=13*cos(j*41),r=1+j%4*.78;
      return dot(x,y,r,sea)+dot(x+.5,y+.7,r*.72,silver);
  });
  const fibers=()=>repeat(21,j=>{
    const y=(j-10)*5;
    return path('M-63 '+y+'q24 '+(j%3*6)+' 42 0t45 0 38 0','none',[silver,pistachio,beamGold][j%3],1.45)+
      dot(28*sin(j*21),y+2,1.4,ivory);
  });
  const viewAngle=()=>['远处钟面直径固定为 1 m。把目标拉远，再用不同倍率看局部。图中按小角度近似展示视角比例，右侧是模拟局部视野，不表示镜筒大小。',[P('目标距离',50,200,100,'m',5),R('角放大率',1,8,4,'倍'),C('目标',['钟面','风标'])],([d,n,k])=>{
    const art=k?line(0,18,0,-18,silver,2)+arrow(-14,-5,16,-5,beamGold,2)+path('M-14 -11L-7 -6L-14 1Z',tangerine):dialFace(),s=20/d,r=18*s;
    return [skyBoard('远物 · 视角对比','角放大 × '+n)+
      tinyEye(33,100,.83)+line(55,100,138,100-r,beamGold)+line(55,100,138,100+r,beamGold)+
      place(144,100,art,s)+panel(184,43,160,111,dusk)+detail(188,46,152,105,art,s*n)+
      litTrack(0,d,50,200),
      (k?'风标':'钟面')+'跨度 1 m，距离 '+d+' m，裸眼视角约 '+fmt(1000/d)+' 毫弧度，放大 '+n+' 倍后约 '+fmt(1000*n/d)+' 毫弧度。物体本身尺寸不变。'];
  },'比较视角'];
  const tasks=moon=>['把左侧观察任务交给不同设备，再移动右侧窗口的视野中心。设备图按典型用途简化，不含转接拍摄。观察局部能得到更多细节，保留全景还要看是否记录完整图像。',[C('任务',[moon?'观测月面':'远处读钟','观察纤维','保存全景'],moon?0:1),C('设备',['望远镜','显微镜','照相机'],moon?0:1),P('取景中心',-20,20,2,'格')],([k,h,n])=>{
    const scene=k===0?moon?moonFace():dialFace():k===1?fibers():house(-27,16,.83)+tree(8,20,.94)+house(39,20,1.26),
      match=k===h,zoom=match?[2,3,1][h]:.6;
    return [skyBoard(['看远处','看细小结构','保留全景'][k],['望远镜','显微镜','照相机'][h])+
      panel(11,44,146,110,dusk)+detail(14,47,140,104,scene,1)+
      drag(2,rect(61+n,78,46,42,'#ffda7520',3,beamGold,1.8),1)+
      arrow(163,101,190,101,beamGold)+panel(196,44,151,110,dusk)+
      detail(199,48,145,102,scene,zoom,h===2&&match?0:n)+
      litTrack(2,n,-20,20),
      ['远物','近处细节','全景记录'][k]+'配'+['望远镜','显微镜','照相机'][h]+'，局部中心 '+n+' 格。'+(match?h===2?'照相机记录整幅，不随局部框移动。':'示例任务对应，查看放大的局部。':'当前典型用途与任务有差异，切换比较。')];
  },'核对用途'];
  const telescope=()=>['翻转整个镜筒。把标记沿光路从远物移向眼睛。用站在目标端与观察端的相对位置给两片镜命名，镜片尺寸只示意位置。',[C('镜筒朝向',['目标在左','目标在右']),P('沿光路位置',0,100,66,'%',2),C('标记',['先读图','显示镜名'])],([k,n,h])=>{
    const x=a=>k?360-a:a;
    return [skyBoard('单筒望远镜',k?'向右看':'向左看')+
      place(x(26),93,moonFace(),.64)+tinyEye(x(334),94,.88)+
      rect(x(k?280:83),59,197,70,'#b4d6ef1f',11,slate,1.4)+opticalLens(x(83),94,41)+opticalLens(x(280),94,25)+
      repeat(3,j=>{const y=(j-1)*25;return bright(x(49),94+y,x(83),94+y,beamGold,1.4)+
        bright(x(83),94+y,x(280),94-y*47/150,beamGold,1.4)+bright(x(280),94-y*47/150,x(317),94-y*47/150,beamBlue,1.5)})+
      tap(2,1-h,tag(x(83),146,h?'物镜':'近目标端',101,dusk,paper)+tag(x(280),146,h?'目镜':'近眼端',101,dusk,paper))+
      drag(1,lit(x(39+2.82*n),94,7,pistachio),k?-2.82:2.82)+litTrack(1,n,0,100),
      (k?'光向左。':'光向右。')+'位置 '+n+'%，'+(n<16?'接近目标一端。':n>84?'接近观察者。':'经过镜筒内部。')+(h?'翻转后镜名跟随所在端点。':'比较镜片与眼睛的相对位置。')];
  },'核查镜片位置'];
  const microPower=reverse=>['用同一格网检验显微镜的两级放大。左侧是物镜中间像，右侧是再经目镜观察的局部。格距按两级倍率缩放，超过窗口的部分裁去。'+(reverse?'调至总倍率 600，再试不同的组合。':'把当前图留存后换一组倍率。'),[P('物镜',5,40,reverse?40:20,'倍',5),R('目镜',5,20,reverse?10:15,'倍',5),C('样片',['网格','纤维'])],([a,b,k])=>{
    const mag=a*b,art=k?fibers():frame(-100,-100,200,200,20,20,beamBlue)+dot(0,0,1.1,beamGold);
    return [skyBoard(reverse?'目标 × 600':'两级放大','合计 × '+mag)+
      repeat(2,i=>tap(2,1-k,panel(12+i*180,46,153,110,dusk)+detail(16+180*i,49,145,104,art,(i?mag:a)/24)))+
      arrow(167,99,193,99,beamGold)+litTrack(0,a,5,40,25,181,126)+litTrack(1,b,5,20,209,181,126),
      (k?'纤维。':'网格。')+a+' × '+b+' = '+mag+' 倍。'+(reverse?'若保持该物镜，600 ÷ '+a+' ≈ '+fmt(600/a)+' 倍目镜。':'保持视场窗口时，倍率增大会缩小看到的样片范围。')];
  },'核对两级倍率'];
  register([
    ["physics.compare-the-intermediate-images-in-a-microscope-and-a-refracting-telescope","比较显微镜与折射望远镜的中间实像","在教材的双凸透镜模型中，显微镜物镜先使近处小物体成放大的实像，望远镜物镜先使远景成较小的实像。目镜用来观察各自的中间像。","人教版 · 八年级上册 · 2012年审定学生用书印刷第103页，PDF第108页",'objective'],
    ["physics.jiaoke8-upper-distant","从远处风标的观察需求识别望远镜用途","风标的故事将两片透镜组合与观察远处细节联系起来。","教科版（2022年课标修订） · 八年级上册 · 印刷第 91 页",'viewAngle'],
    ["physics.optics-task-class","按观察距离和成像任务区分常见光学仪器","望远镜、显微镜和照相机都能利用光学元件。先分清是观察远物、看清微小细节还是记录影像，再比较仪器的用途。","人教版（2022课标） · 八年级上册 · 印刷第113页",'tasks',0],
    ["physics.sk8u-optics-overview","按任务区分观察远处和观察细小结构的仪器","第三章开篇从视野拓展谈到显微镜、望远镜和照相机的用途。","苏科版（2022年课标修订） · 八年级上册 · 书中第61页",'tasks',1],
    ["physics.sk8u-visual-angle","对照望远镜图识别物镜和目镜","单筒望远镜图从靠近眼睛的一端和靠近目标的一端分别命名镜片。","苏科版（2022年课标修订） · 八年级上册 · 印刷第 78 页",'telescope'],
    ["physics.compose-objective-and-eyepiece-magnification-in-a-microscope","把显微镜两级放大倍率相乘并检验组合","复合显微镜先用物镜成放大的实像，再用目镜放大观察。总放大倍数＝物镜放大倍数×目镜放大倍数。例如 20 倍物镜配 10 倍目镜，总放大倍数为 200 倍。","北师大版（2022课标修订·郭玉英主编） · 八年级上册 · 印刷第135页",'microPower',0],
    ["physics.jiaoke8-upper-micro","把显微镜两级放大合并成总倍率","显微镜图与观察照片将微小物体和放大后的像并列。","教科版（2022年课标修订） · 八年级上册 · 印刷第 93 页",'microPower',1]
  ],{objective,viewAngle,tasks,telescope,microPower});

  const sqrt=Math.sqrt,atan=a=>Math.atan(a)*180/PI,asin=a=>Math.asin(a)*180/PI,tan=a=>Math.tan(a*PI/180);
  const rainbow=['#ff5948','#ff993d','#ffe355','#66ed87','#27d9ef','#5088ff','#bb89ff'];
  const bands=['红','橙','黄','绿','青','蓝','紫'];
  // Solve both refractions on the two 60-degree prism faces.
  const dispersionRay=(z,spread=1)=>{
    const n=1.39+.15*z*spread,left=130-28/sqrt(3),theta=30-asin(sin(48)/n),slope=tan(theta);
    const right=(130*sqrt(3)+28-left*slope)/(sqrt(3)-slope);
    const angle=asin(n*sin(theta+30))-30;
    return {n,left,right,y:76+(right-left)*slope,angle};
  };
  const spectrum=q=>{
    const tasks=['把棱镜换成示意红滤片，再把入射光改成单色红光。检验分开与筛选的区别。','移动观察屏，再比较分开、只取红光和按原比例汇合的光斑。右侧汇合器只表示重新叠加，不展开内部器件。','拉远承接白光色带的屏，查看两端间距怎样改变。由多点近似连续光谱，不把谱线条数当作实际颜色数。','沿光带移动取样指针，区分屏上读到的颜色与对白光成分的解释。','保持入射方向，分别改变分散强弱和光源成分，看棱镜是否能凭空增加颜色。'];
    const extra=[C('器件',['三棱镜','红滤片']),C('出射处理',['分开','只取红光','重新汇合']),C('取样密度',['稀疏七点','加密近似'],1),C('资料层',['只看光斑','追溯光路'],1),R('折射率差',0,15,10,'百分位')][q];
    return [tasks[q]+' 图中使用假设折射率的截面模型，棱镜顶角 60°。几何单位为图上格。',[P('屏位置',245,316,288,'格'),R('色带标记',1,7,q===0?1:5,'号'),extra,C('入射',['白光','红光'])],([x,k,h,j])=>{
      const filter=q===0&&h,merge=q===1&&h===2,red=j||filter||q===1&&h===1,
        only=q===3&&!h,spread=q===4?h/15:1,entry=dispersionRay(0),count=q===2&&h?31:7,
        r=dispersionRay((k-1)/6,spread),x0=entry.left,
        out=(ray,x1)=>ray.y+(x1-ray.right)*tan(ray.angle),pos=ray=>filter?76:merge?112:out(ray,x),
        a=pos(entry),b=red?a:pos(dispersionRay(1,spread)),hit=!red||k===1,
        colors=red?'红光':merge||!spread?'白光':'光带';
      const lines=repeat(count,i=>{
        if(i&&red&&!(q===1&&h===1&&!j))return '';
        const z=i/(count-1),g=dispersionRay(z,spread),c=!spread&&!red?paper:count===7?rainbow[i]:'hsl('+Math.round(z*270)+',95%,65%)',v=pos(g),cut=q===1&&h?214:x;
        return (only?'':filter?line(x0,76,x,v,c,2.4):line(x0,76,g.right,g.y,c,1.5)+line(g.right,g.y,cut,out(g,cut),c,1.3)+
          (merge?line(214,out(g,214),x,112,c,1.5):''))+
          (red&&i?'':rect(x-2,v-2,11,4,merge&&!j?paper:c,1));
      });
      return [skyBoard(['滤光与分光','重合与筛选','承接光带','观察与解释','改变分散程度'][q],colors+' · '+(red||merge?0:fmt(abs(a-b),1))+' 格')+
        (only?'':(filter?rect(x0-5,44,10,96,rose,2,paper):
          path('M130 48L78.04 138H181.96Z','#7bdaef50',beamBlue,1.7))+
          bright(19,filter?76:76+(x0-19)*tan(18),x0,76,j?rainbow[0]:paper,3))+
        line(x+5,41,x+5,156,slate,12)+lines+
        (q===1&&h?line(214,56,214,133,merge?beamBlue:sea,3,'4 3'):'')+
        (hit&&pos(r)>36?arrow(x+29,pos(r),x+11,pos(r),beamGold,2):'')+
        drag(0,rect(x-6,38,22,120,'#ffffff08',2),1)+
        litTrack(0,x,245,316,25,179,135)+litTrack(1,k,1,7,206,179,125),
        '屏位置 '+x+' 格，'+(j?'红光':'白光')+'入射。'+bands[k-1]+'光标记'+(hit?'在输出中。':'无对应光。')+
        [filter?'红滤片只画通过的方向，滤后其余光减弱。':'棱镜按偏折方向分开不同成分。',
         ['保持分开。','只取红光。',j?'单色重新集中仍是红光。':'原比例各色重合时接近白色。'][h],
         (h?'加密示意。':'七点示意。')+'色带跨度 '+fmt(abs(a-b),1)+' 格。',h?'查看来光方向与色带成因。':'先记录实际光斑。',
         '折射率差 '+fmt(spread*.15)+'，所选折射率 '+fmt(r.n,3)+'。'][q]];
    },'追踪原有成分'];
  };
  const retina=full=>['只讨论光学屏模型。远处平行光进入等效薄透镜，屏固定在镜后 20 cm。拖动会聚点，比较焦点和固定屏。在贴近镜片的近似下，两片的光焦度相加。正值加强会聚，负值减弱会聚。',[P('主镜光焦度',4,6.5,full?4:6.25,'m⁻¹',.25),R('附片光焦度',-1.5,1.5,0,'m⁻¹',.25),C('显示',['实际光束','另看原焦点'],1)],([m,c,h])=>{
    const p=m+c,v=100/p,f0=100/m,X=90+6*v,S=210,hit=p===5;
    return [skyBoard(full?'光焦度叠加':'远物成像','焦距 '+fmt(v)+' cm')+
      oval(152,100,71,59,'#357DA735',sea)+line(12,100,339,100,slate,1,'5 4')+
      line(S,48,S,153,ice,4)+opticalLens(90,100,52)+
      repeat(7,i=>{
        const y=(i-3)*12,t=y*(1-20/v);
        return line(11,100+y,90,100+y,beamGold,1.6)+line(90,100+y,S,100+t,beamBlue,1.65)+
          (v>20?line(S,100+t,X,100,beamBlue,1.2,'4 4'):'');
      })+(h?pin(90+6*f0,100,tangerine):'')+
      (c?tap(1,0,c>0?opticalLens(79,100,49,4):
       path('M70 51Q83 100 70 149H84Q72 100 84 51Z','#b1f2f08c',beamBlue)):'')+
      drag(1,lit(X,100,5,beamGold),-600/(p*p))+
      tag(289,62,hit?'落屏':v<20?'屏前':'屏后',103,dusk,paper)+
      tag(286,138,'20 cm',97,dusk,paper)+litTrack(0,m,4,6.5,24,179,135)+litTrack(1,c,-1.5,1.5,206,179,125),
      '主镜 '+m+'、附片 '+c+' m⁻¹，合成 '+fmt(p)+' m⁻¹。'+(h?'原焦距 '+fmt(f0)+' cm。':'只显示合成光束。')+
        '交点距镜 '+fmt(v)+' cm，'+(hit?'正好落屏。':v<20?'在屏前，需减弱会聚。':'在屏后，需加强会聚。')+'屏后虚线表示若移走屏的光路。'];
  },'核对交点与固定屏'];
  register([
    ["physics.explain-why-a-prism-separates-white-light-and-distinguish-dispersion-from-filtering","用不同色光偏折不同解释白光经棱镜分成色带","白光可含多种色光。通过透明棱镜时，不同色光因偏折程度不同而分开，形成色带。这与滤片主要通过某些颜色、减弱其他颜色的作用不同。不含多种成分的入射光不会凭空生成完整可见色带。","北师大版（2022课标修订·郭玉英主编） · 八年级上册 · 印刷第114页",'spectrum',0],
    ["physics.jiaoke8-upper-recombine","追踪分开的色光重新汇合后的颜色","棱镜使白光中的不同色光分开。若将这些色光按原来的比例重新叠加，可以得到白光。若只让分出的红光照到白屏，屏上就只有红色光斑。","教科版（2022年课标修订） · 八年级上册 · 印刷第 95 页",'spectrum',1],
    ["physics.jiaoke8-upper-spectrum","从棱镜后的彩色光带判断白光组成","雨后彩虹与棱镜分光的插图引出白光色散。","教科版（2022年课标修订） · 八年级上册 · 印刷第 94 页",'spectrum',2],
    ["physics.sk8u-rainbow-phenomenon","分开描述彩色光带和解释它的来源","图2-7展示白墙上的彩色光带，练习文字还提到人工虹。","苏科版（2022年课标修订） · 八年级上册 · 书中第40页",'spectrum',3],
    ["physics.sk8u-rainbow-strip","从白光和色带的对应关系解释色散","棱镜图把入射的太阳光与出射的多种色光画在同一光路上。","苏科版（2022年课标修订） · 八年级上册 · 印刷第 37 页",'spectrum',4],
    ["physics.jiaoke8-upper-front-focus","从远景像落在屏前辨认附加镜片的光学作用","模型图把远处物体的成像点与接收屏位置作比较。","教科版（2022年课标修订） · 八年级上册 · 印刷第 88 页",'retina',0],
    ["physics.use-a-fixed-retina-screen-model-to-distinguish-front-and-back-focus-and-counteract-it-with-a-lens","在眼睛的固定屏模型中判断焦点偏前偏后及透镜如何调整","在简化模型中，视网膜像固定光屏。来自远处的光若已在屏前会聚，常用凹透镜先让光束适度发散，使整体焦点后移。若光到屏处仍未会聚，可用凸透镜先加强会聚，使焦点前移。真实配镜需要专业测量。","北师大版（2022课标修订·郭玉英主编） · 八年级上册 · 印刷第141页",'retina',1]
  ],{spectrum,retina});

  const rgb=['#ff0000','#00ff00','#0000ff'];
  const mixed=flags=>'#'+flags.map(x=>x?'ff':'00').join('');
  const colorName=flags=>['黑','红','绿','黄','蓝','品红','青','白'][sum(flags.map((v,i)=>v?2**i:0))];
  const chip=(x,y,c)=>rect(x-22,y-20,44,40,c,5,sea,1);
  const subpixel=display=>['点按 R、G、B 发光条开关，改变观察距离。左图是能辨认三列的放大示意，右图用加色模型显示合看时的色块。图块不模拟真实屏幕分辨极限。',[C('红',['关','开'],1),C('绿',['关','开'],1),C('蓝',['关','开'],display),P('局部倍率',1,8,4,'倍')],([a,b,c,n])=>{
    const flags=[a,b,c],strips=repeat(3*19,j=>rect(-85+j*3,-50,2.7,100,flags[j%3]?rgb[j%3]:marine,.5)),name=colorName(flags);
    return [skyBoard(display?'发光基色':'同一区域 · 两种尺度',name+'色 · × '+n)+
      detail(13,49,162,76,strips,n,0,0)+
      repeat(3,j=>tap(j,1-flags[j],tag(39+j*56,144,'RGB'[j],52,flags[j]?rgb[j]:dusk,j===1&&b?ink:paper)))+
      arrow(184,101,224,101,ice)+tap(2,1-c,rect(239,52,101,93,mixed(flags),11,slate))+
      litTrack(3,n,1,8),
      '局部放大 '+n+' 倍，亮起 '+sum(flags)+' 种基色。RGB 开关 '+flags.join('、')+'，合看为'+name+'色。'+(display?'开关组合改变整块显示。':'同一色块的整体外观与可辨单元需要分别记录。')];
  },'对照局部与整体'];
  const channels=()=>['拖动三条通道，比较当前色块与参考色。建议选绿色起点，保持绿、蓝两条不变，只移动红通道。另按播放键扫描红通道。',[P('红通道',0,255,255,''),R('绿通道',0,255,255,''),R('蓝通道',0,255,0,''),C('参照',['纯绿','白色'])],([r,g,b,k])=>{
    const v=[r,g,b],c='rgb('+v.join(',')+')',diff=v.map((x,i)=>x-(k||i===1?255:0));
    return [skyBoard('通道对照 · RGB',v.join(' / '))+
      repeat(3,j=>{const y=62+44*j,x=42+v[j]*.64;return words(20,y+5,'RGB'[j],22,ice)+
        repeat(32,i=>rect(42+i*5.1,y-9,5.3,18,'rgb('+v.map((_,h)=>h===j?8*i:0).join(',')+')',0))+
        grip(x,y,j,.64)})+
      tap(3,1-k,rect(243,51,48,101,k?paper:rgb[1],2,sea)+rect(292,51,48,101,c,2,sea))+
      words(284,183,'参照 / 当前',141,paper),
      '起点'+(k?'白':'绿')+'色，当前 ('+v.join(', ')+')。各通道增量 '+diff.join('、')+'，共改变 '+diff.filter(Boolean).length+' 项。'];
  },'查保持不变的通道'];
  const colors=q=>{
    const task=['移动取样针，检查不同位置被哪几束照到。再分别关闭一束，模拟局部遮光。','模拟舞台白幕，平移红色聚光灯。切换通道，检查固定演员位置能收到哪些光。','一边移动取样针，一边改变三束光的间距，观察单色、两色、三色重合区。'][q];
    return [task+' 仅考虑三原色等强照明的理想加色，读数以针尖所在位置为准。',[P(q===1?'红光横移':'取样横坐标',-64,64,q===1?-10:0,'格',2),R('灯斑间距标度',10,46,28,'格',2),
      C('通道组合',['全开','关红','关绿','关蓝','仅蓝'],q===1?3:0),R('取样纵坐标',-40,40,q===2?-10:0,'格',2)],([a,b,k,y])=>{
      const points=[[109-b+(q===1?a:0),79],[109+b,79],[109,79+b]],x=109+(q===1?0:a),Y=97+y,
        on=i=>k===0||k===4&&i===2||k!==4&&i!==k-1,
        hits=points.map(([u,v],i)=>on(i)&&Math.hypot(u-x,v-Y)<=43);
      const circles='<g style="isolation:isolate">'+rect(0,0,199,124,'#000000',0)+
        points.map(([u,v],i)=>on(i)?'<g style="mix-blend-mode:screen">'+dot(u-10,v-37,43,rgb[i])+'</g>':'').join('')+'</g>';
      return [skyBoard(q===1?'舞台 · 幕上定点':'加色 · 取样针','接收 '+colorName(hits)+'色')+
        detail(10,37,199,124,circles,1,99.5,62)+
        (q===1?drag(0,rect(14,39,188,118,'#ffffff01',3),1):'')+
        drag(q===1?3:0,dot(x,Y,8,'none',navy,4)+dot(x,Y,8,'none',paper,2),1,q===1)+
        tap(2,(k+1)%5,chip(281,78,mixed(hits))+
          repeat(3,i=>dot(243+i*38,130,12,hits[i]?rgb[i]:marine,on(i)?paper:slate,2)))+
        litTrack(0,a,-64,64,25,181,126)+litTrack(3,y,-40,40,209,181,126),
        (q===1?'红光横移 ':'取样横坐标 ')+a+'，纵坐标 '+y+'，灯斑间距标度 '+b+'。'+['全开','关红','关绿','关蓝','仅蓝'][k]+'，收到 '+hits.filter(Boolean).length+' 路，读数为'+colorName(hits)+'色。'];
    },'核对相加的光束'];
  };
  const response=()=>['模拟两组输入。第一组是一束黄光，第二组为红、绿两束。调节两束相对强度，让三列响应接近。每格为假设响应值，不代表真实视觉测量或光谱数据。',[P('红路强度',0,8,4,'格'),R('绿路强度',0,8,6,'格'),C('视角',['光的组成','响应对照'],1)],([a,b,k])=>{
    const data=k?[[6,6,0],[a,b,0]]:[[0,8,0],[a,0,b]],hits=a===6&&b===6;
    return [skyBoard(k?'响应 · 红绿蓝三栏':'输入 · 红黄绿三路',hits?'响应匹配':'响应有差异')+
      repeat(2,i=>tap(2,1-k,words(91+174*i,59,i?'双色输入':'单色输入',163,ice)+
        repeat(3,j=>rect(29+j*47+i*174,142-9*data[i][j],31,9*data[i][j],(k?rgb:[rgb[0],beamGold,rgb[1]])[j],3)+
        words(44+j*47+i*174,160,data[i][j],45,paper))))+
      litTrack(0,a,0,8,25,181,126)+litTrack(1,b,0,8,209,181,126),
      (k?'对照响应。':'对照输入。')+'红 '+a+'、绿 '+b+'。'+(hits?'在此示意中响应相同，入射组成仍有差异。':'继续调节到两组相对响应相同。')];
  },'区分输入与响应'];
  register([
    ["physics.compare-close-up-display-subpixels-with-the-colour-of-an-unresolved-patch","把逐个可见的发光单元和整块显示色分开记录","彩色显示屏用红、绿、蓝三种色光按不同比例混合来呈现各种颜色。远看呈黄色的区域，放大后可能看到分开的红、绿发光单元。要判断实际发光单元，需看能分辨细节的图。","人教版（2022课标） · 八年级上册 · 印刷第 108 页",'subpixel',0],
    ["physics.isolate-one-rgb-channel-to-predict-a-display-color-change","固定两种色光亮度，预测屏幕单通道调节的效果","在题设的标准加色模型中，RGB三个值依次控制红、绿、蓝通道。固定两项，只改变一项，可以定位哪一种色光改变。三项满档呈白，红绿满档而蓝为零呈黄。实际显示颜色也受设备设置影响。","人教版（2022课标） · 八年级上册 · 印刷第 110 页",'channels'],
    ["physics.jiaoke8-upper-rgb","根据三种色光的开关状态判断重叠区","色光混合图与彩色影子的插图展示红绿蓝三束光。","教科版（2022年课标修订） · 八年级上册 · 印刷第 96 页",'colors',0],
    ["physics.jiaoke8-upper-show","依据受照区域的光色设计舞台变化","联欢会的舞台设计问题要求运用色光混合知识。","教科版（2022年课标修订） · 八年级上册 · 印刷第 97 页",'colors',1],
    ["physics.match-a-colour-perception-card-to-the-response-pattern-not-to-a-surface-label","用简化视觉响应图解释相近色觉来自不同光输入","图4.5-6与科学说明区比较红、绿、蓝三类响应，明确单路的黄色光和合适比例红绿混合都可能产生相近黄色觉。只读教学图卡。","北师大版（2022课标修订·郭玉英主编） · 八年级上册 · 印刷第117页",'response'],
    ["physics.predict-the-color-in-overlapping-regions-of-red-green-and-blue-light-on-a-white-screen","用三色光在白屏上的重叠区域判断加色效果","在常见的加色显示模型里，红、绿、蓝是三种基础色光。红和绿在同一位置可呈黄色，绿和蓝可呈青色，红和蓝可呈品红。适当比例的三色同时到达可呈白色。实际颜色还随各束强度和屏面反射特性变化。","北师大版（2022课标修订·郭玉英主编） · 八年级上册 · 印刷第115页",'colors',2],
    ["physics.sk8u-colour-screen","辨认彩色屏幕的红绿蓝发光单元","色光混合图及显示屏例子说明几种基色光可组合出多种颜色。","苏科版（2022年课标修订） · 八年级上册 · 印刷第 38 页",'subpixel',1]
  ],{subpixel,channels,colors,response});

  const deck=(x,y,w)=>rect(x,y,w,5,slate,2)+repeat(Math.floor(w/9),i=>line(x+6+9*i,y+5,x+2+9*i,y+9,sea,1.2));
  const ledgers=(x,y,values,width=136,unit='J',dy=37)=>repeat(values.length,i=>{
    const [name,v,c,max]=values[i],Y=y+dy*i;
    return words(x+width/2,Y,name+' '+fmt(v)+' '+unit,width,ink,14)+bar(x,Y+5,width,v,max,c,fog,11);
  });
  const ball=(x,y,r,c=clay)=>bead(x,y,r,c,earth)+dot(x-r*.37,y-r*.3,r*.18,'#ffffffbb');
  const rebound=(height,v,loss,t)=>{
    const speed=sqrt(v*v+20*height),fall=(speed-v)/10,u=speed*sqrt(1-loss/100),H=u*u/20,total=fall+u/10;
    const at=total*t/100,z=Math.max(0,at-fall),y=at<fall?height-v*at-5*at*at:u*z-5*z*z;
    const K=.05*(at<fall?v+10*at:u-10*z)**2;
    return {at,fall,H,y:Math.max(0,y),K,sum:height+.05*v*v,loss:(height+.05*v*v)*loss/100};
  };
  const bounce=()=>['球质量 0.10 kg，g 取 10 N/kg，接触地面时球心高度记作零。忽略空气阻力，损失只发生在瞬时碰撞。改变下抛初速和碰撞损失，慢放至反弹顶点。',[R('初高度',1,3,2,'m',.1),R('向下初速',0,6,4,'m/s',.5),R('碰撞损失比例',0,100,20,'%',5),P('至回弹顶点',0,100,86,'%',1)],([h,v,k,t])=>{
    const b=rebound(h,v,k,t),x=99,y=143-20*b.y,top=143-b.H*20,initial=143-20*h;
    return [work('反弹 · '+fmt(b.at)+' s','预期顶点 '+fmt(b.H)+' m')+
      frame(19,43,154,100,2,5)+line(19,initial,173,initial,clay,1.6,'4 3')+line(19,top,173,top,teal,2)+
      drag(0,lit(33,initial,7,orange),-20,true)+deck(12,153,169)+
      repeat(8,i=>fade((i+1)*.065,dot(x,143-20*rebound(h,v,k,t*(i+1)/9).y,7,copper)))+
      ball(x,y,9)+ledgers(196,54,[['动能',b.K,orange,5],['势能',b.y,teal,5],['已转出',b.at>=b.fall?b.loss:0,plum,5]],148,'J',42)+steps(101,t,3,0),
      '从 '+h+' m 向下 '+v+' m/s，初动能 '+fmt(.05*v*v)+' J。损失 '+k+'%，即 '+fmt(b.loss)+' J。进度 '+t+'%，高度 '+fmt(b.y)+' m，顶点'+(abs(b.H-h)<1e-7?'与起点等高。':b.H>h?'高于起点。':'低于起点。')];
  },'比较初动能和损失'];
  const pairedDrop=()=>['两个质量均为 0.10 kg 的球从 2 m 静止释放，g 取 10 N/kg。调整两块地面的回弹高度，查看碰撞损失。两边按各自飞行到顶用时的相同比例慢放，不表示同时到顶。',[R('甲反弹高度',0,2,1,'m',.1),R('乙反弹高度',0,2,1.5,'m',.1),P('各段进度',0,100,80,'%')],([a,b,t])=>[
    work('同一释放高度','初始 2 J / 球')+
    repeat(2,i=>{
      const H=i?b:a,x=92+175*i,z=rebound(2,0,100-50*H,t);
      return panel(x-79,43,155,113)+line(x-66,75,x+65,75,sea,1,'3 3')+
        drag(i,line(x-65,142-H*33.5,x+65,142-H*33.5,teal,2)+grip(x+50,142-H*33.5,i,-33.5,true),-33.5,true)+
        ball(x,142-33.5*z.y,8,i?teal:clay)+deck(x-64,150,127)+words(x,63,label(i)+' · '+H+' m',135);
    })+steps(101,t,2,0),
    '进度 '+t+'%，甲损失 '+fmt(2-a)+' J，乙损失 '+fmt(2-b)+' J。'+(a===b?'损失相同。':(a>b?'甲':'乙')+'回弹高，机械能损失少。')
  ],'核对两个最高点'];
  const wheel=(x,y,r,theta=0)=>place(x,y,dot(0,0,r,night)+dot(0,0,r*.68,silver)+
    repeat(5,i=>line(0,0,r*.6*sin(72*i),r*.6*cos(72*i),slate,1.4))+dot(0,0,2,teal)+dot(0,-r*.8,1.4,sand),1,theta);
  const cart=(x,y,a=0,c=teal)=>place(x,y,rect(-26,-23,52,16,c,4,ocean,1.5)+rect(-18,-34,35,11,tea,3,earth)+
    line(-15,-30,14,-30,bronze,1)+wheel(-16,-7,7,a)+wheel(16,-7,7,a));
  const block=(x,y,w=34)=>rect(x,y-w,w,w,brass,2,earth,1.1)+line(x+5,y-w+4,x+w-4,y-5,deepGold,1.5)+line(x+w-4,y-w+4,x+5,y-5,deepGold,1.5);
  const kinetic=()=>['同一水平面上的碰撞指示模型。基准车质量 2 kg、速度 2 m/s。假定两次都把入射动能的一半转为木块克服 2 N 恒阻力的功。此为换算假设，真实碰撞不保证比例相同。',[R('乙质量',1,4,2,'kg',.5),R('乙速度',1,4,3,'m/s',.5),P('木块制动进度',0,100,80,'%')],([m,v,t])=>{
    const E=m*v*v/2,p=t/100;
    return [work('统一指示量','每格 1 m')+
      repeat(2,i=>{
        const s=(i?E:4)/4,x=98+25*s*p*(2-p),y=87+68*i;
        return frame(98,y-38,225,38,9,1)+deck(98,y,225)+block(x,y,24)+
          cart(65,y,0,i?teal:blue)+words(199,y-39,label(i)+' · 停距 '+fmt(s)+' m',167);
      })+steps(101,t,2,0),
      '乙 '+m+' kg、'+v+' m/s，入射动能 '+fmt(E)+' J。进度 '+t+'%，乙木块位移 '+fmt(E*p*(2-p)/4)+' m。'+
        (m===2&&v!==2?'这对数据只变速度。':v===2&&m!==2?'这对数据只变质量。':m===2?'两组设置完全相同。':'两项同时改变，应固定其中一项。')];
  },'核对比较条件'];
  const transfer=()=>['球与等质量木块的一维理想弹性碰撞模型。球先平动，木块静止，碰后速度交换。木块进入恒阻力为 2 N 的水平面。调节速度，查看木块接收的能量和最终停距。',[R('球初速',1,4,3,'m/s',.5),R('两物各质量',.5,2,1,'kg',.25),P('碰后制动进度',0,100,55,'%')],([v,m,t])=>{
    const E=m*v*v/2,p=t/100,d=E*p*(2-p)/2;
    return [work('碰后减速 · '+fmt(m*v*p/2)+' s','停距 '+fmt(E/2)+' m')+
      ledgers(16,55,[['已克服阻力',2*d,clay,16],['木块动能',E-2*d,teal,16]],139,'J',32)+
      frame(77,104,224,46,8,1)+deck(12,150,331)+ball(64,137,13)+block(77+d*28,150)+
      (t<100?arrow(93+d*28,107,93+d*28+v*(1-p)*12,107,teal,3):'')+
      steps(101,t,2,0),
      '质量 '+m+' kg，初速 '+v+' m/s。木块初获 '+fmt(E)+' J，已走 '+fmt(d)+' m，剩余 '+fmt(E-2*d)+' J。进度 '+t+'%。'];
  },'查能量转移'];
  const stopping=()=>['同一辆 2 kg 滑车分别进入两条水平轨道。甲的恒阻力为 4 N，乙可调。慢放同一时刻，比较各自的速度、停距和最后转出的机械能。',[R('共同初速',1,5,4,'m/s',.5),R('乙恒阻力',2,8,6,'N'),P('时刻',0,5,1,'s',.05,6500)],([v,f,t])=>{
    const E=v*v;
    return [work('两条水平轨道','同一时刻 '+t+' s')+
      repeat(2,i=>{
        const F=i?f:4,V=Math.max(0,v-F*t/2),d=(E-V*V)/F,x=36+16*d,y=90+i*63;
        return deck(9,y,259)+cart(x,y,16*d*180/PI/7,i?teal:blue)+
          line(36,y-40,36+16*E/F,y-40,i?teal:blue,2,'5 4')+
          tag(306,y-18,fmt(V)+' m/s',92,paper);
      })+slider(2,t,0,5),
      '初速 '+v+' m/s，乙阻力 '+f+' N。'+t+' s 时乙已转出 '+fmt(E-Math.max(0,v-f*t/2)**2)+' J。最终停距甲 '+fmt(E/4)+' m、乙 '+fmt(E/f)+' m，都转出 '+fmt(E)+' J。'];
  },'核对停距与总能量'];
  const brake=()=>['在 100 J 刹车示例与假想制冷机能量账之间切换。逐段移动进度，区分运动能量转出与低温侧向高温侧转移，检查还需哪些输入。这里只表达能量去向。',[C('过程',['刹车','制冷机'],1),P('转移进度',0,100,60,'%'),R('外界供能',0,40,20,'J',5)],([k,n,w])=>{
    const q=n*.8,W=n*w/100;
    return [work(k?'制冷机 · 模拟账':'刹车 · 模拟账',k?'外界输入 '+w+' J':'初始 100 J')+
      (k?tap(0,0,tag(64,75,'低温侧',106,sky)+tag(296,75,'高温侧',106,peach)+
        arrow(122,75,237,75,w?teal:sea,4)+arrow(180,148,180,82,w?clay:sea,4)+words(64,120,w?fmt(q)+' J':'待核',106)+words(296,120,w?fmt(q+W)+' J':'待核',106)+words(223,143,fmt(W)+' J',82)):
        cart(48+n*2,119,n*7)+deck(10,120,338)+bar(18,141,324,n,100,clay)+tag(265,59,'分散 '+n+' J',145,peach))+
      steps(101,n,1,0),
      '进度 '+n+'%，'+(k?(w?'按模型低温侧移出 '+fmt(q)+' J，另需外界输入 '+fmt(W)+' J，高温侧收到 '+fmt(q+W)+' J。':'外界供能为零，不能按制冷机模型自行完成这种转移。'):'剩余机械能 '+(100-n)+' J，已转为内能 '+n+' J。制冷机的 '+w+' J 设定不参与。')+'能量账平衡不能单独保证过程可自发逆转。'];
  },'核对系统边界'];
  register([
    ["physics.account-for-initial-kinetic-energy-when-a-ball-rebounds-above-its-release-height","用初动能和机械能损失判断球的反弹高度","用同一高度基准时，若反弹顶点高于释放点，它的重力势能比释放时大。固定、不额外供能的地面可以让球改变运动方向，但不提供多出来的机械能。向下抛出时已有的初动能可弥补过程中的机械能损失并留下增量。","人教版（2022课标） · 八年级下册 · 印刷第 100 页",'bounce'],
    ["physics.suke9-upper-bounce-loss","用小球回弹高度辨认机械能损失","过山车和反弹小球的图示用于说明多种机械能之间的转化。","苏科版（2022年课标修订） · 九年级上册 · 印刷第 35 页",'pairedDrop'],
    ["physics.design-a-fair-kinetic-energy-test-with-a-common-impact-indicator","用统一碰撞指示量分别检验动能与速度或质量的关系","运动的物体具有动能。用小车撞击相同木块，在相同水平面上比较木块被推开的距离。探究速度的影响要用同一小车。探究质量的影响，要让不同质量的小车以相同速度撞击木块。","人教版（2022课标） · 八年级下册 · 印刷第 92 页",'kinetic'],
    ["physics.infer-energy-by-ability-to-transfer-work","根据物体对外做功的证据辨认能量","物体能对外做功，就说明它具有能量。滚动的球推动木块，球对木块做功，把能量传给木块。做功是传递能量的一种方式，不能只凭一张静止的照片判断做了多少功。","人教版（2022课标） · 八年级下册 · 印刷第 91 页",'transfer'],
    ["physics.separate-mechanical-energy-loss-from-total-energy-and-find-the-receiving-parts","沿能量去向说明有阻力时机械能减小","机械能包括动能和势能。真实摩擦、碰撞和空气作用会把其一部分转给物体或环境，例如内能增加、短暂形变或发声。选定足够完整的边界追踪能量时，不把机械能减少解释成总能量消失。","人教版（2022课标） · 八年级下册 · 印刷第 98 页",'stopping'],
    ["physics.suke9-lower-recover","区分守恒与能否自行回到初态","能量守恒不等于所有过程都能自发逆转。刹车时机械能转化为分散的内能，这些内能不会自发集中起来让车重新加速。冰箱把热量从低温处转移到高温处，需要外界供能。","苏科版（2022年课标修订） · 九年级下册 · 印刷第 101 页",'brake']
  ],{bounce,pairedDrop,kinetic,transfer,stopping,brake});

  const sandTest=q=>['对读两张静止释放的示意记录。甲为 100 g、20 cm，乙可以更改。g 取 10 N/kg。下陷深度是另附的假设读数，不从高度线性推算。先匹配其他条件，再解释深度差异。',[R('乙质量',100,300,q?100:200,'g',50),R('乙高度',10,50,40,'cm',5),R('乙下陷记录',1,5,3,'cm'),P('记录进度',0,100,80,'%')],([m,h,d,t])=>{
    const record=(i,M,H,D)=>{
      const x=i?267:90,q=t/100,u=Math.min(1,q/.7),z=clamp((q-.7)/.3,0,1)*3*D,y=110+z,r=8+M*.014;
      return panel(x-79,40,158,119)+rect(x-78,128,156,30,tea,3)+
        repeat(2,j=>rect(x-23+j*40,y,6,24,rock,1))+rect(x-36,y-6,72,6,earth,2)+
        rect(x-r,y-6-2*r-.84*H*(1-u*u),2*r,2*r,steel,2,slate)+
        line(x+40,128,x+72,128,clay,1.4,'3 3')+line(x+52,128,x+52,128+z,plum,3)+
        tag(x-31,144,fmt(M*H/10000,3)+' J',78,ivory);
    };
    return [work(q?'相同条件 · 比下陷':'控制变量 · 比势能','乙记录 '+d+' cm')+
      record(0,100,20,1)+record(1,m,h,d)+steps(101,t,3,0),
      '乙 '+m+' g、'+h+' cm，重力势能 '+fmt(m*h/10000,3)+' J，附下陷记录 '+d+' cm。进度 '+t+'%。'+
      (m!==100&&h!==20?'质量与高度都变了。':!q?m===100&&h===20?'质量与高度都相同。':m===100?'只改变高度。':'只改变质量。':'下陷是比较指标，不能直接换算焦耳或按比例推出能量。')];
  },'检查变量与测量口径'];
  const crate=(x,y,a,s=1)=>place(x,y,block(-16,-1,32)+line(-14,-7,10,-29,deepGold,1.5),s,-a);
  const rampMatch=()=>['两辆 24 N 小车沿无摩擦坡道匀速上升。甲坡长 2 m、高 0.5 m，乙坡任调。拖动高度，看哪一种情况下较长的坡仍需较大的拉力。',[R('乙坡长',1.5,4,3,'m',.1),R('乙升高',.2,1.2,.9,'m',.1),P('共同进度',0,100,55,'%')],([L,H,t])=>{
    const need=24*H/L;
    return [work('理想拉力 = G × h / s',H===.5?'等高比较':'高度不同')+
      repeat(2,i=>{
        const x=18+169*i,h=i?H:.5,l=i?L:2,y=127,dx=32*sqrt(l*l-h*h),dy=32*h;
        return path('M'+x+' '+y+'l'+dx+' -'+dy+'v'+dy+'Z',mint,slate,1.4)+
          crate(x+dx*t/100,y-dy*t/100,asin(h/l),.56)+
          tag(x+68,53,label(i)+' · '+fmt(24*h/l)+' N',131,paper)+
          words(x+68,150,'高 '+h+' / 长 '+l,151);
      })+steps(101,t,2,0),
      '进度 '+t+'%，乙高 '+H+' m、长 '+L+' m，拉力约 '+fmt(need)+' N。'+(abs(need-6)<1e-8?'与甲相同。':need>6?'比甲大。':'比甲小。')+'比较的是高与坡长之比。'];
  },'核对斜面比值'];
  const slopeWork=efficiency=>[efficiency?'80 N 货物沿坡匀速上升。设恒定附加阻力。输入功等于有用功加克服阻力的功。改变高度、长度和阻力，拖箱子查任意阶段。':'恒力沿坡向上推箱子，拖动它到不同位置。图中紫线表示竖直升高，橙线表示同向位移。两条长度中哪条与推力直接配对？',
    [R('坡长',3,6,efficiency?3:5,'m',.2),R('升高',.4,2,efficiency?1.2:2,'m',.2),
      efficiency?R('附加阻力',0,20,8,'N'):R('沿坡推力',20,100,60,'N',5),P('沿坡进度',0,100,68,'%')],([L,H,a,t])=>{
      const p=t/100,dx=36*sqrt(L*L-H*H),dy=36*H,x=39+dx*p,y=151-dy*p,F=efficiency?80*H/L+a:a,W=F*L*p,Q=80*H*p;
      return [work('沿坡 '+fmt(L*p)+' m','上升 '+fmt(H*p)+' m')+
        path('M39 151l'+dx+' -'+dy+'V151Z',sky,slate,1.4)+
        line(39,151,x,y,orange,4)+line(x,151,x,y,plum,3,'4 3')+
        drag(3,crate(x,y,asin(H/L),.83),dx/100)+
        arrow(x+6,y-12,x+6+dx*1.23/L,y-12-dy*1.23/L,rose,2.6)+
        tag(80,56,'力 '+fmt(F)+' N',129,paper)+tag(295,133,efficiency&&t?'η '+fmt(100*Q/W,1)+'%':fmt(W)+' J',109,ivory)+steps(101,t,3,0),
        '坡长 '+L+' m、高 '+H+' m，'+(efficiency?'阻力 '+a+' N，':'')+'力 '+fmt(F)+' N，进度 '+t+'%，做功 '+fmt(W)+' J。'+
        (efficiency?t?'有用功 '+fmt(Q)+' J，额外功 '+fmt(a*L*p)+' J，效率 '+fmt(100*Q/W,1)+'%。':'尚无输入功，不能用 0/0 计算效率。':'竖直高度不能替换沿坡位移。')];
    },'核对位移与功'];
  const halfPipe=()=>['1 kg 质点在对称轨道滑行，g 取 10 N/kg。起点在左，右侧终点等高。可在最低点切换一次能量损失，检验沿途的机械能总和。进度按水平位置，不等于时间。',[R('同一高度',.2,1.2,.8,'m',.1),R('初动能',2,8,6,'J'),R('底部损失',0,2,0,'J'),P('轨道位置',0,100,76,'%')],([h,k,l,t])=>{
    const u=t/50-1,H=10*h*u*u,M=10*h+k-(t>=50?l:0),X=35+150*(u+1),Y=141-63*h*u*u;
    return [work('P 与 Q 同高','总和 '+fmt(M)+' J')+
      path('M35 '+(151-63*h)+'Q185 '+(151+63*h)+' 335 '+(151-63*h),'none',slate,5)+
      line(35,141-63*h,335,141-63*h,teal,1.5,'6 5')+
      repeat(2,j=>pin(35+j*300,141-63*h,j?teal:blue))+
      drag(3,ball(X,Y,8),3)+tag(181,56,'动能 '+fmt(M-H)+' J',138,ivory)+steps(101,t,3,0),
      '位置 '+t+'%，同高 '+h+' m，初动能 '+k+' J。最低点设损失 '+l+' J。当前势能 '+fmt(H)+' J，动能 '+fmt(M-H)+' J。右端动能 '+(k-l)+' J。'];
  },'相加核对机械能'];
  const fallEnergy=()=>['沿竖直标尺追踪质量 1 kg 的球。无阻力时只受重力。另一个示例设定恒定向上阻力。g 取 10 N/kg。从静止释放，进度为各自下落总时间的比例。',[R('起点高度',1,5,3,'m',.5),R('恒阻力',0,6,0,'N'),P('时间进度',0,100,62,'%')],([H,f,t])=>{
    const s=H*(t/100)**2,K=(10-f)*s,U=10*(H-s);
    return [work('下落 '+fmt(s)+' m','机械能 '+fmt(K+U)+' J')+
      frame(22,46,111,100,1,5)+deck(17,155,123)+line(18,146-20*H,139,146-20*H,teal,2)+
      drag(0,grip(30,146-20*H,0,-20,true),-20,true)+ball(84,146-20*(H-s),9)+
      ledgers(165,53,[['动能',K,orange,50],['势能',U,teal,50],['转出',f*s,plum,50]],169,'J',42)+steps(101,t,2,0),
      '高度 '+H+' m，阻力 '+f+' N，时间进度 '+t+'%，速率 '+fmt(sqrt(2*K))+' m/s。动能 '+fmt(K)+' J，势能 '+fmt(U)+' J，克服阻力 '+fmt(f*s)+' J。'];
  },'核对能量流向'];
  register([
    ["physics.drop-control-pairs","按要研究的因素选择重物下落实验的对照组","只研究高度时固定质量，只研究质量时固定高度。还要保持小桌、沙的初始状态和释放方式等条件一致。","北师大版（主编：闫金铎）物理（平台教材） · 九年级全一册 · 印刷第 4 页",'sandTest',0],
    ["physics.sand-depth-indicator","从小桌下陷深度比较重力势能","在桌、沙和碰撞条件相同的情况下，重物从静止释放后使桌腿陷得更深，说明它能对小桌和沙做更多的功。深度可用来比较，不能直接当成能量读数。","北师大版（主编：郭玉英）物理（平台教材） · 九年级全一册 · 印刷第 5 页",'sandTest',1],
    ["physics.eight-lower-compare-ramps-with-a-matched-rise-before-inferring-effort","对准同一个竖直升高量后才从坡长判断理想拉力","无摩擦时沿坡力等于重力乘高度与坡长的比。较长坡的比为 0.30，大于较短坡的 0.25。","人教版（2022课标） · 八年级下册 · 印刷第115页",'rampMatch'],
    ["physics.ramp-push-distance","沿斜面推物时选择与推力同向的路程","推力恒定且沿斜面向上时，推力做的功等于推力乘物体沿斜面移动的距离。竖直升高量用于计算克服重力做的功。","沪科技粤教版物理（平台教材） · 九年级上册 · 印刷第 5 页",'slopeWork',0],
    ["physics.suke9-upper-slope-efficiency","从斜面长度和高度计算机械效率","沿斜面匀速拉物体时，若拉力 F 平行于斜面，输入功为 Fs，提升重物的有用功为 Gh，效率 η＝Gh/(Fs)。s 是沿斜面移动的距离，h 是升高的竖直高度。","苏科版（2022年课标修订） · 九年级上册 · 印刷第 22 页",'slopeWork',1],
    ["physics.eight-lower-test-equal-height-states-by-summing-mechanical-energy","用同高两次通过的成对记录核验理想守恒","三个总和依次为 13、13、12 J。记录能指出何处与全程守恒不符，仍需要别的证据确定损失由什么造成。","人教版（2022课标） · 八年级下册 · 印刷第97页",'halfPipe'],
    ["physics.kinetic-potential-tradeoff","追踪理想运动中动能和重力势能","只有重力或系统内弹力做功时，系统的动能和势能可以互相转化，总机械能保持不变。比较前后状态要选同一势能零点。","人教版（2022课标） · 八年级下册 · 印刷第 96 页",'fallEnergy']
  ],{sandTest,rampMatch,slopeWork,halfPipe,fallEnergy});

  const glide=()=>['同一斜坡忽略阻力，滑板与人合计质量可调，g 取 10 N/kg。设初速 2 m/s，坡高 2 m。与质量 60 kg、速度 6 m/s 的参考车比较。进度按路程。',[R('总质量',30,90,45,'kg',5),P('下坡位置',0,100,75,'%'),C('标尺',['速度','动能'],1)],([m,t,k])=>{
    const p=t/100,v=sqrt(4+40*p),E=m*v*v/2;
    return [work('下坡 · 降低 '+fmt(2*p)+' m',k?'动能 '+fmt(E)+' J':fmt(v)+' m/s')+
      path('M57 97L316 154H57Z',mint,teal)+
      drag(1,place(57+p*259,97+57*p,rect(-23,-9,46,5,clay,3)+wheel(-13,-5,5,21*t)+wheel(13,-5,5,21*t)+
        path('M-13 -10L0 -21L13 -10M0 -21L4 -36L19 -29M4 -33L-17 -27','none',navy,4)+ball(7,-43,7,amber),1,atan(57/259)),2.59)+
      tap(2,1-k,bar(159,53,179,k?E:v,k?2000:7,teal)+bar(159,78,179,k?1080:6,k?2000:7,sea))+
      steps(101,t,1,0),
      '质量 '+m+' kg，进度 '+t+'%，速度 '+fmt(v)+' m/s，动能 '+fmt(E)+' J。上条为当前，下条为参考。'+(k?'参考动能 1080 J。':'参考速度 6 m/s。')];
  },'核对质量与速度'];
  const lightRail=()=>['无阻力、无驱动的示意列车质量 10 t，g 取 10 N/kg。固定进站前速度 10 m/s，沿站台两侧缓坡追踪运动。竖向放大，未模拟停车制动，平台高度 5 m 时刚好耗尽初动能。',[R('站台高度',0,5,3,'m',.5),P('位置标尺',0,100,36,'%')],([H,t])=>{
    const p=H===5?Math.min(t,40):t,u=clamp(Math.min(p,100-p)/40,0,1),h=H*u,v=sqrt(Math.max(0,100-20*h));
    const X=46+2.68*p,Y=154-11*h,a=p<40?-atan(H*11/107.2):p>60?atan(H*11/107.2):0;
    return [work('进站升高 · 出站降低',fmt(v)+' m/s')+
      trace([22,46,153.2,206.8,314,340],[154,154,154-11*H,154-11*H,154,154],slate,5)+
      drag(1,place(X,Y,rect(-28,-26,56,20,teal,6,night)+repeat(3,i=>rect(-23+16*i,-22,13,10,ice,2))+wheel(-15,-5,5,12*p)+wheel(15,-5,5,12*p),1,a),2.68)+
      bar(20,49,151,500-100*h,500,teal)+bar(188,49,151,h,5,bronze)+steps(101,t,1,0),
      '站台高度 '+H+' m，标尺 '+t+'%。动能 '+fmt(500-100*h)+' kJ，势能 '+fmt(100*h)+' kJ。'+(H===5&&t>=40?'列车已停在上坡末端，无外力无法继续越过平台。':'坡上动能转为势能，坡下相反。')];
  },'核算两种能量'];
  const swing=()=>['无阻力单摆近似秋千。摆长 2 m，g 取 10 N/kg，两侧等高点用水平虚线相连。按摆角扫描一次摆动，扫描速度不代表摆球实际速度。',[R('初始摆角',20,65,50,'°',5),P('从左到右',0,100,35,'%'),C('比较',['只看当前位置','标出对称点'],1)],([a,t,h])=>{
    const b=a*(t/50-1),y=47+99*cos(b),dx=99*sin(b),U=20*(1-cos(b)),E=20*(1-cos(a)),v=sqrt(Math.max(0,2*(E-U)));
    return [work('每千克能量','速率 '+fmt(v)+' m/s')+
      path('M'+(170-99*sin(a))+' '+(47+99*cos(a))+'A99 99 0 0 0 '+(170+99*sin(a))+' '+(47+99*cos(a)),'none',sea,2)+
      line(170,47,170+dx,y,slate,3)+station(170,47,true)+
      (h?line(170+dx,y,170-dx,y,teal,1.6,'4 3')+fade(.38,ball(170-dx,y,9)):'')+
      drag(1,ball(170+dx,y,10),198*sin(a)/100)+
      bar(11,51,96,U,E,bronze)+bar(250,51,96,E-U,E,teal)+steps(101,t,1,0),
      '从 '+a+'° 静止释放，标尺 '+t+'%，偏角 '+fmt(abs(b))+'°。每千克势能 '+fmt(U)+' J、动能 '+fmt(E-U)+' J。'+(h?'两侧等高处速度大小相同。':'重力势能零点取最低点。')];
  },'比较两侧等高点'];
  const pulleyWheel=(x,y,r,angle,c=teal)=>place(x,y,dot(0,0,r,c,navy,1.3)+dot(0,0,r-3,ice,slate)+
    repeat(5,j=>line(0,0,(r-4)*sin(72*j),(r-4)*cos(72*j),c,2.5))+dot(0,0,3,navy)+dot(0,-r+3,2,rose),1,angle);
  // Mode 0 direct; 1 fixed; 2 single moving; 3 moving + redirect;
  // modes 4 and 5 are reeved with three / four supporting strands.
  const tackle=(mode,lift,focus=0,kind=0,unit=.4)=>{
    const n=[1,1,2,2,3,4][mode],up=mode===0||mode===2,x0=mode<4?49:24,r=14,
      u=55,b=112-lift,x=j=>x0+2*r*j,rope=focus===1?sea:bronze,
      free=(up?101:73)+(up?-1:1)*n*lift;
    let art=rect(11,34,151,5,slate,2),out='',cx=x0+r*(n-1);
    const segment=(i,y,z,support=false)=>{
      art+=line(x(i),y,x(i),z,support&&focus===1?teal:rope,support&&focus===1?4:2.7);
      if(support&&focus===1&&mode>0)out+=arrow(x(i),b-2,x(i),mode===2&&i===1?Math.max(free,b-21):b-21,teal,2);
    };
    if(!mode){
      segment(0,free,b+16);
    }else{
      if(n%2===0){art+=dot(x0,39,4,night);segment(0,39,b,true)}
      else segment(0,b+16,u,true);
      for(let i=1;i<=n;i++){
        const fixed=(n-i)%2===0;
        if(mode===2&&i===n){segment(i-1,b,free,true);break}
        const cy=fixed?u:b,ax=x(i)-r;
        art+=line(ax,cy,ax,fixed?36:b+16,slate,4)+pulleyWheel(ax,cy,r,(fixed?1:-1)*lift*i/r*180/PI,fixed?slate:teal)+
          path('M'+x(i-1)+' '+cy+'a'+r+' '+r+' 0 0 '+(fixed?1:0)+' '+(r*2)+' 0','none',rope,2.5);
        if(i<n&&!(mode===2&&i===1))segment(i,cy,fixed?b:u,true);
        if(i===n)segment(i,u,free);
      }
      if(n>1)art+=line(x0,b+16,x(n-1),b+16,slate,3);
    }
    const ex=x(mode===2?1:mode?n:0);
    if(focus===2)art+=rect(x0-8,b-(n>1?16:0),2*r*(n-1)+16,n>1?36:19,'none',5,rose,1.6);
    return art+out+
      line(cx,b+16,cx,b+22,slate,2)+
      (kind===1?path('M'+(cx-13)+' '+(b+21)+'h26l-3 21h-20Z',water,deep,1.5):
        rect(cx-12,b+20,24,23,clay,3,earth,1.1)+line(cx-6,b+26,cx+6,b+26,ivory,2))+
      (kind===2?path('M'+(x0+2)+' '+(b-2)+'h24l-6 7 6 7h-24Z',rose):'')+
      arrow(ex+14,free-(up?-7:8),ex+14,free+(up?-16:14),rose,2.5)+dot(ex,free,5,sand,earth,1.2)+
      drag(0,rect(x0-13,b-(n>1?16:0),2*r*(n-1)+26,n>1?59:43,'#ffffff01'),-unit,true)+
      drag(0,dot(ex,free,11,'#ffffff01'),(up?-1:1)*unit*n,true);
  };

  const rise=(start=20)=>P('上升高度',0,40,start,'cm');
  const pureLift='绳不可伸长，忽略绳重、滑轮重和摩擦。匀速提升，拖动重物或黄点。';
  const modeNames=['直接提起','定滑轮','单个动滑轮','两股向下拉','三股向下拉','四股向下拉'];
  const hoist=(q)=>[pureLift+[
    '比较同一水桶用两种办法从井中提起，能从复原图判断使用年代吗？',
    '读三条输入记录。试着满足向下拉、不超过 6 N、拉绳不超过 60 cm 三个限制。',
    '右侧上条表示直接提起参照物，下条表示当前读数。先统一两次的重量再看力的大小。'
  ][q],[rise(),C('装置',modeNames.slice(0,q===1?4:2),1),R('负载重',4,20,10,'N',2),...q===2?[R('参照物重',4,20,8,'N',2)]:[]],([h,m,G,B])=>{
    const n=m<2?1:2,f=G/n,d=h*n,down=m===1||m===3;
    return [work(modeNames[m],(down?'向下':'向上')+'拉 '+d+' cm')+tackle(m,h*.4,0,q===0?1:0)+
      (q===2?ledgers(171,60,[['直接提升',B,slate,20],['当前拉力',f,teal,20]],167,'N',57):
        ledgers(171,55,[['重力',G,slate,20],['拉力',f,teal,20]],167,'N')+(q===0?tag(253,140,'做功 '+fmt(G*h/100)+' J',157):repeat(3,k=>tag(199+54*k,140,['向下','力','路程'][k],50,[down,f<=6,d<=60][k]?mint:peach))))+
      steps(41,h,0,0),
      '升高 '+h+' cm，负载重 '+G+' N。'+modeNames[m]+'需向'+(down?'下':'上')+'拉 '+d+' cm，用力 '+f+' N。'+
      (q===2?'参照物重 '+B+' N，'+(B!==G?'负载不同，比较条件不一致。':'同重时再看方向与读数。'):
        q===1?'已满足 '+(+down+(f<=6)+(d<=60))+' 项限制。':'两种做法都需做功 '+fmt(h*G/100)+' J。年代需另找实物或文献。')];
  },q===1?'核对三个限制':'核对比较条件'];
  const axle=k=>[pureLift+(k?'切换旗杆或吊物模型，用起点重影判断轮轴是否上升。':'看轮辐转动和轮心的位置。把转向轮加入装置，看看是否更省力。'),
    [rise(30),C('轮子',k?['旗杆顶轮','吊物动轮']:['固定轮','随重物移动','加转向轮'],k?0:1),C('轮心标记',['隐藏','起点重影'],1)],([h,j,b])=>{
    const y=112-.4*h,m=j+1;
    return [work('轴心位移',!j?'保持原位':h+' cm')+
      (b?fade(.38,dot(63,j?112:55,14,slate)+line(16,j?112:55,171,j?112:55,night,2,'5 4')):'')+
      tackle(m,h*.4,0,k&&!j?2:0)+
      tag(258,69,'固定轴 '+(j!==1?1:0)+' 个',154)+tag(258,103,'移动轴 '+(+!!j)+' 个',154)+
      (j?line(64,y,169,y,rose,1.5,'4 4'):'')+tag(258,139,k?(j?'吊物':'旗杆'):'拉力为重力的 '+(j?'½':'1'),160)+steps(41,h,0,0),
      (b?'虚线标记起点。':'隐藏起点。')+'上升 '+h+' cm。'+modeNames[m]+'，绳端向'+(j===1?'上':'下')+'移 '+(j?2*h:h)+' cm。'+
      (j?'下轮轴上升 '+h+' cm。':'上轮轴位移为零。')+(j===2?'上轮只起转向作用。':'')];
  },'核对轮轴轨迹'];
  const reeve=q=>[pureLift+['先圈出移动整体，再数向上支承它的绳段。红箭头表示自由端方向。','比较拉力与拉绳距离。看承重段数改变后，输入功会不会变化。','给定拉出的绳长，看每段要缩短多少。右侧把各段缩短量拼回总长。'][q],
    [q===2?P('向下拉出',0,80,54,'cm'):rise(),C('绕法',['甲','乙','丙'],1),q===0?C('观察',['原图','承重段','移动整体'],1):
      q===1?R('重力',12,120,60,'N',12):R('标注升高',5,40,20,'cm')],([d,j,g])=>{
    const n=j+2,h=q===2?d/n:d,s=n*h,G=q===1?g:48,F=G/n;
    return [work('实际提升 '+fmt(h)+' cm',q===2?'标注 '+g+' cm':'拉力 '+F+' N')+
      tackle(j+3,h*.4,q===0?g:1,0,q===2?.4/n:.4)+
      (q===2?tag(257,59,'拉出 '+fmt(s)+' cm',164)+repeat(n,i=>rect(175+i*s*2/n,87,s*2/n,20,i%2?slate:teal,2,paper,.6))+
        bar(175,117,160,g*n,80,clay)+words(255,154,'需 '+(n*g)+' cm',160,earth):
        ledgers(178,54,[['总重',G,slate,120],['每股',F,teal,120]],156,'N')+tag(256,140,q?'输入 '+fmt(G*h/100)+' J':'承重 '+n+' 股',159))+
      steps(q===2?81:41,d,0,0),
      '绕法'+label(j)+'有 '+n+' 股承重，物体升高 '+fmt(h)+' cm，绳端下移 '+fmt(s)+' cm。'+
      (q===2?'标注需拉 '+g*n+' cm，'+(g*n===d?'相符。':g*n>80?'超出 80 cm 刻度。':'与实际不符。'):
        '总重 '+G+' N，拉力 '+F+' N。'+(q===1?'两端功均为 '+fmt(F*s/100)+' J。':['先找移动整体。','绿箭头表示支持力方向。','红框围出承载架，随负载一起升高。'][g]))];
  },q===2?'检验绳长':'核对受力与路程'];
  register([
    ["physics.suke9-upper-kinetic-evidence","从滑板运动辨认速度与动能变化","滑板下滑和道路限速的例子引出物体运动时具有的能量。","苏科版（2022年课标修订） · 九年级上册 · 印刷第 30 页",'glide'],
    ["physics.suke9-upper-station-slope","用势能变化解释轻轨站的缓坡设计","轻轨站示意提出如何借助站台两侧轨道的高低变化节能。","苏科版（2022年课标修订） · 九年级上册 · 印刷第 37 页",'lightRail'],
    ["physics.suke9-upper-swing-energy","追踪秋千下摆过程中的能量变化","秋千图示让学生比较不同位置的速度和相对地面的高度。","苏科版（2022年课标修订） · 九年级上册 · 印刷第 34 页",'swing'],
    ["physics.compare-how-simple-machines-change-a-repeated-work-process","用同任务模型比较古今简单机械改变的操作方式","简单机械可改变施力方向、交换力与位移或提高操作稳定性。比较不同年代或做法时应先说明相同的任务和给定条件，分别检查器物结构、实验记录和使用环境。模型能说明力学可行性，器物何时何地使用还需历史证据。","人教版（2022课标） · 八年级下册 · 印刷第 109 页",'hoist',0],
    ["physics.compare-pulley-force-direction-and-travel-with-a-direct-pull-baseline","用直接拉动当基线，分开核对方向、力和位移","三张图共用向上移动的钩码任务。先将直接拉动作为参照，再表示不同模型的输入箭头、力大小和输入端移动距离。","人教版（2022课标） · 八年级下册 · 印刷第 114 页",'hoist',1],
    ["physics.count-supporting-rope-segments-across-the-moving-boundary","圈出随负载移动的部分，再数有效承重绳段","把动滑轮、与之固定的连接件和负载圈为一个移动整体。判断哪些竖直绳段真实地向上拉这个整体；固定端绕过的非承重绳段不另计。若有效绳段有 n 股，整体升高 h 时，自由端通常要移 n h，理想每股承受约总重的 1/n。","人教版（2022课标） · 八年级下册 · 印刷第 115 页",'reeve',0],
    ["physics.distinguish-fixed-and-moving-pulleys-by-which-center-travels","看轮轴是否随负载移动，区分定滑轮与动滑轮","滑轮能转动，分类要看轮轴是否随重物移动。理想定滑轮的轴固定，能改变用力方向，不能省力。单个理想动滑轮由两段竖直绳承重时，匀速提升只需物重一半的拉力。","人教版（2022课标） · 八年级下册 · 印刷第 113 页",'axle',0],
    ["physics.suke9-upper-axle-motion","根据轮心相对地面的位置识别滑轮","升旗和吊运图用轮轴位置的变化区分两类滑轮。","苏科版（2022年课标修订） · 九年级上册 · 印刷第 10 页",'axle',1],
    ["physics.suke9-upper-fixed-pulley-baseline","把定滑轮读数与直接提升比较","活动记录直接提起钩码和借助滑轮提起钩码时的力与方向。","苏科版（2022年课标修订） · 九年级上册 · 印刷第 11 页",'hoist',2],
    ["physics.suke9-upper-support-segments","由承重绳段数检查力和路程","理想滑轮组有 n 段竖直绳共同承重。忽略绳重、动滑轮重和摩擦，匀速提升时拉力 F＝G/n，重物上升 h，绳的自由端要移动 nh。数绳段时只算托起运动部分的绳段。","苏科版（2022年课标修订） · 九年级上册 · 印刷第 14 页",'reeve',1],
    ["physics.trace-free-end-distance-from-moving-segments","从绳端路程反推滑轮组中载荷上升的高度","滑轮组练习联系了承重绳段、绳端移动和物体上升。绳长不变时，几段承重绳等量缩短，绳端的路程等于它们缩短量的总和。","人教版（2022课标） · 八年级下册 · 印刷第 116 页",'reeve',2]
  ],{glide,lightRail,swing,hoist,reeve,axle});

  // In these plots, one large square is always 0.1 A vertically and
  // 1 V (10 ohms in the right-hand sweep) horizontally. No extrapolation at R=0.
  const amp=a=>fmt(a,3)+' A',volt=u=>fmt(u)+' V',ohm=r=>fmt(r)+' Ω';
  const Utest=(v=4,min=0)=>P('端电压',min,6,v,'V',.25);
  const sourceV=(v=4)=>R('电源电压',1,6,v,'V',.5);
  const resistor=(name='阻值',r=20)=>R(name,10,60,r,'Ω',5);
  const ohmPlot=(heading,rMode,at,i,curves,notes,limit=0,show=0,scale=1)=>{
    const a=rMode?10:0,b=rMode?60:6,unit=180/(b-a),X=v=>47+(v-a)*unit,Y=v=>145-160*v,c=t=>t?beamGold:beamBlue;
    let svg=skyBoard(heading,(rMode?ohm(at):volt(at))+'  →  '+amp(curves[0](at)))+
      frame(47,49,180,96,rMode?5:6,6,'#81afc255')+arrow(47,145,47,41,ice,1.4)+arrow(47,145,239,145,ice,1.4)+
      words(23,55,'0.6 A',40,ice,12)+words(22,103,'0.3',39,ice,12)+words(47,159,a,33,ice,12)+words(218,159,rMode?'60 Ω':'6 V',49,ice,12);
    if(limit)svg+=rect(48,Y(limit),178,145-Y(limit),'#81eda336',0)+line(47,Y(limit),227,Y(limit),pistachio,2,'5 3');
    for(const [j,fn] of curves.entries()){
      let p='';for(let k=0;k<=60;k++){const t=a+(b-a)*k/60;p+=(k?'L':'M')+X(t)+' '+Y(fn(t))}
      if(!show||show===2)svg+=path(p,'none',c(j),2.5);
      if(show)svg+=repeat(7,k=>tap(i,k,dot(X(k),Y(fn(k)),3,c(j))));
    }
    const x=X(at);
    return svg+line(x,145,x,Y(Math.max(...curves.map(f=>f(at)))),paper,1.6,'3 4')+
      drag(i,repeat(curves.length,j=>lit(x,Y(curves[j](at)),j?4.5:5.5,c(j)))+rect(x-12,42,24,114,'#ffffff01'),unit*scale)+
      repeat(notes.length,j=>tag(300,61+36*j,notes[j],104,dusk,ice))+
      litTrack(i,at/scale,a/scale,b/scale,47,181,180);
  };
  const currentLimit=()=>['横轴电阻，纵轴电流。端电压固定时，左移滑块直至刚要离开绿区。读出理论边界和按整欧选择的最小阻值。只作纸面计算。',[P('候选电阻',10,60,24,'Ω'),R('最高端电压',2,6,5,'V',.5),R('上限',50,250,150,'mA',10)],([r,u,t])=>{
    const min=1000*u/t,I=u/r,over=1000*u>t*r;
    return [ohmPlot('限制电流 · '+(over?'超过':'未超过'),true,r,0,[x=>u/x],[t+' mA',ohm(Math.ceil(min)),over?'向右试试':'限制内'],t/1000),
      '端电压 '+u+' V，限值 '+t+' mA。'+ohm(r)+' 对应 '+fmt(1000*I)+' mA，'+(over?'已超过。':'未超过。')+'理论下限约 '+ohm(min)+'，整欧至少 '+ohm(Math.ceil(min))+'。'+(min>60?'图中候选全都不满足。':'')];
  },'核对电压取值'];
  const proportion=()=>['在两种图线间切换，沿横轴逐点对照读数。比值与乘积哪一项保持不变？直线在原点处不作除法。',[C('横轴',['电压','电阻']),P('取样点',0,10,6,'号'),C('预设',['4 V，20 Ω','2 V，40 Ω','6 V，10 Ω'])],([k,t,p])=>{
    const u=[4,2,6][p],r=[20,40,10][p],R0=k?10+5*t:r,U0=k?u:t*.6,I=U0/R0;
    return [ohmPlot(k?'变阻 · 定 '+volt(u):'调压 · 定 '+ohm(r),k,k?R0:U0,1,[x=>k?u/x:x/r],
        ['I R = '+volt(U0),'I / U',U0?fmt(1/R0,4)+' A/V':'无定义'],0,0,k?5:.6),
      '点 '+t+'，当前 '+volt(U0)+'、'+ohm(R0)+'、'+amp(I)+'。乘积 IR = '+volt(U0)+'，比值 I/U '+(U0?fmt(1/R0,4)+' A/V。':'无定义。')+
      (k?'换回电压轴时固定 '+ohm(r)+'。':'换回电阻轴时固定 '+volt(u)+'。')];
  },'解释两种关系'];
  const recordFit=()=>['读取同温定值电阻的电压与电流，以点、线、点线叠合三种方式核对。每一列为 1 V，一行是 0.1 A。可点亮取样点。',[Utest(),resistor(),C('显示',['只看点','只看线','叠合'],2)],([u,r,k])=>{
    const low=Math.floor(u),high=Math.ceil(u);
    return [ohmPlot('同温 · '+ohm(r),0,u,0,[x=>x/r],['每增 1 V','电流增',amp(1/r)],0,[1,0,2][k]),
      ['取样点','理想线','点线对照'][k]+'。'+ohm(r)+'，'+volt(u)+' 时 '+amp(u/r)+'。'+(low===high?'当前在整伏取样点。':'当前在 '+low+' V 到 '+high+' V 两个取样点之间。')];
  },'核对图线斜率'];
  const steep=()=>['同一电压取两点。蓝色为甲，黄色为乙。可把乙换成阻值随端电压升高而增大的假设负载，试试还能否用一个斜率概括。',[Utest(4,.25),resistor('甲的阻值',25),C('乙的特性',['恒为 15 Ω','变化负载'],1)],([u,a,h])=>{
    const b=x=>h?10+3*x:15,I=u/a,J=u/b(u);
    return [ohmPlot('沿纵线比较',0,u,0,[x=>x/a,x=>x/b(x)],['甲 '+amp(I),'乙 '+amp(J),'乙 '+ohm(b(u))]),
      '电压 '+volt(u)+'。甲为 '+ohm(a)+'，乙为 '+ohm(b(u))+'，'+(a===b(u)?'两支电流相等。':(I>J?'甲':'乙')+' 的电流大。')+(h?'此例乙的阻值取 10 加电压伏数的 3 倍，单位 Ω。':'两条理想直线均过原点。')];
  },'检验能否外推'];
  const pairsMeter=()=>['两组模拟记录使用相同的五只电阻。点选一行，分别计算两列的 IR。再改变一条模拟记录，看组内是否仍然一致。',[P('记录',1,5,3,'行',1,6000),R('乙组电压',2,6,4,'V'),C('第 4 行乙数据',['原记录','电流多记 0.02 A'])],([row,u,k])=>{
    const r=row*10,B=j=>u/(j*10)+(k&&j===4?.02:0),I=B(row);
    return [work('配对复核','第 '+row+' 行')+tag(48,49,'Ω',69,ice)+tag(140,49,'甲 / A',102,ice)+tag(237,49,'乙 / A',85,ice)+tag(318,49,'IR / V',69,ice)+
      repeat(5,i=>{const j=i+1,y=73+i*22,t=j===row;return tap(0,j,rect(8,y-16,344,21,t?sand:i%2?paper:sky,5)+
        words(48,y,10*j,58)+words(140,y,fmt(.3/j,4),93)+words(237,y,fmt(B(j),4),84)+words(318,y,t?fmt(I*r):'·',60,t?earth:slate))})+
      track(0,row-1,4,34,181,292),
      '第 '+row+' 行用 '+ohm(r)+'，甲算出 3 V，乙算出 '+volt(I*r)+'。'+(k?'乙组第 4 行比设定 '+volt(u)+' 多出 0.8 V，需复核。':u===3?'两组电压相同。':'两组分别稳定在 3 V 与 '+volt(u)+'。')+'表末列为乙，按未舍入值计算。'];
  },'核验同组数据'];
  register([
    ["physics.bound-a-safe-current-by-comparing-candidate-simple-circuit-resistances","从允许电流反推限流电阻的选择条件","给定所分析电阻的端电压近似恒定时，电阻越大，电流越小。若电流不得超过某值，可按最大实际端电压和限值求出电阻下限，再从候选阻值选满足项。真实元件还要按额定功耗等条件选用。","人教版（2022课标） · 九年级全一册 · 印刷第 105 页",'currentLimit'],
    ["physics.distinguish-linear-current-voltage-from-reciprocal-current-resistance","用比值与乘积区分两类电流关系图","练习并列直线和曲线。电阻固定时查电流与电压的比值，电压固定时查电流与电阻的乘积。","人教版（2022课标） · 九年级全一册 · 印刷第100页",'proportion'],
    ["physics.recover-each-controlled-voltage-from-clusters-of-paired-current-resistance-products","逐列配对电流和电阻，反推各组实验的控制电压","复习第 3 题给出两位学生各五次记录，电阻列相同而电流列不同。按列配对相乘，可看出组内电压大致稳定、两组控制电压不同。","人教版（2022课标） · 九年级全一册 · 印刷第95页",'pairsMeter'],
    ["physics.suke9-upper-graph-current","从电流电压图检查是否成正比","本页让学生把记录画成电流与电压关系图，讨论图线特征。","苏科版（2022年课标修订） · 九年级上册 · 印刷第 95 页",'recordFit'],
    ["physics.use-an-origin-line-and-axis-units-to-interpret-an-iu-plot","用坐标轴、过原点与斜率判断伏安图的定阻条件","横轴为电压、纵轴为电流时，定值电阻的图线是过原点的直线。同一坐标刻度下，图线越陡，相同电压下的电流越大，电阻越小。曲线上的各点不能一概按同一阻值计算。","人教版（2022课标） · 九年级全一册 · 印刷第 94 页",'steep']
  ],{currentLimit,proportion,pairsMeter,recordFit,steep});

  const fixedR=(x,y,r,c=teal,w=80)=>rect(x-w/2,y-13,w,26,c,4,night,1)+
    words(x,y+5,ohm(r),w-6,paper,14);
  const cell=(x,y)=>line(x-17,y,x-5,y,slate,3)+line(x+5,y,x+17,y,slate,3)+line(x-5,y-13,x-5,y+13,night,3)+line(x+5,y-7,x+5,y+7,night,4)+
    line(x-20,y-11,x-12,y-11,rose,1.6)+line(x-16,y-15,x-16,y-7,rose,1.6)+line(x+12,y-11,x+20,y-11,slate,1.6);
  const testLeads=(x,z,y,k,reading)=>{
    const red=k?blue:rose,blk=k?rose:blue,mid=(x+z)/2;
    return trace([x,x,mid],[y,106,106],red,2.3)+trace([z,z,mid],[y,106,106],blk,2.3)+dot(x,y,5,red,paper,1.3)+dot(z,y,5,blk,paper,1.3)+
      tag(mid,106,reading,112,night,paper);
  };
  const loop2=(u,a,b,p=-1,control=-1,probe=-1)=>{
    const I=u/(a+b),v=[I*a,I*b,u][p],c=p===0||p===2?jade:slate,d=p===1||p===2?clay:slate;
    let svg=trace([171,34,34,326,326,189],[143,143,64,64,143,143],slate,3)+cell(180,143)+
      tag(88,143,volt(u),80)+tag(272,143,amp(I),88)+arrow(34,119,34,91,teal,3)+arrow(326,91,326,119,teal,3)+
      fixedR(106,64,a,c)+fixedR(254,64,b,d)+dot(180,64,4,night);
    if(p>=0)svg+=testLeads(p===1?180:50,p===0?180:310,64,0,volt(v));
    if(probe>=0)svg+=repeat(3,t=>tap(probe,t,rect([71,219,143][t],t===2?129:56,73,t===2?28:23,'#ffffff01')));
    if(control>=0){
      const x=214+b*80/60;
      svg+=drag(control,arrow(x,41,x,53,rose,2.5)+dot(x,40,5,sand,earth,1.4)+rect(x-12,35,24,34,'#ffffff01'),80/60);
    }
    return svg;
  };
  const terminal=q=>[[
    '同温串联，左侧是待测电阻。改变右侧附加电阻，用两种电压读数配对同一个电流。哪组数据能代表左侧？',
    '左侧待测电阻换值后，拖动黄点调整右侧的串联阻值，使待测电压回到 3 V。下方左条是实际电压，右条是目标。',
    '左侧为甲，右侧为乙。用相同电流分别配对各段电压。检验用总压除以电流得到哪个阻值。'
  ][q],[q===1?resistor('待测电阻',30):sourceV(),P(q===1?'调节阻值':'右侧电阻',0,60,15,'Ω',1),...q===1?[]:[C('电压表位置',q===2?['甲两端','乙两端','整个支路']:['只测待测电阻','测电源'])]],([s,b,p])=>{
    const u=q===1?6:s,a=q===1?s:20,I=u/(a+b),m=q===1?0:q===0&&p?2:p,r=[a,b,a+b][m],v=I*r;
    return [work(q===1?'恒压 6 V · 左侧目标 3 V':(q===2?'U / I = '+ohm(r):'左侧 '+volt(a*I)),q===1?b===a?'达到':b<a?'左侧偏高':'左侧偏低':'表读 '+volt(v))+
      loop2(u,a,b,m,1)+(q===1?bar(43,166,118,a*I,6,teal)+bar(199,166,118,3,6,bronze):slider(1,b,0,60)),
      '串联 '+ohm(a)+' 与 '+ohm(b)+'，电源 '+volt(u)+'，电流约 '+amp(I)+'。'+
      (q===1?'左侧 IR = '+volt(I*a)+'。'+(a===b?'已回到 3 V。':a>b?'试增大右侧阻值。':'试减小右侧阻值。'):
        ['左段','右段','整体'][m]+'为 '+volt(v)+'。用未舍入的读数作商得 '+ohm(r)+'。'+(q===0&&m===2&&b?'附加电阻分走 '+volt(b*I)+'，不能替代左侧读数。':''))];
  },'核对表笔位置'];
  const ampPair=(i,j,k)=>repeat(2,t=>{
    const a=t?j:i,c=t?clay:teal,y=69+66*t;
    return words(34,y+5,label(t),35)+rect(56,y-16,172,32,paper,9,sea,1)+
      repeat(11,m=>line(62+16*m,y-16,62+16*m,y-(m%5?11:7),slate,1.1))+
      bar(62,y-3,160,a,.6,c,fog,13)+tag(287,y,k?fmt(1000*a,1)+' mA':amp(a),102);
  });
  const matchTrial=q=>[q?'比较甲乙导体的电流大小。试着只增大乙的端电压，能把电流较小的乙调到与甲读数相同吗？':
    '甲组 3 V、20 Ω。调节乙组，分别构成只改变电压和只改变电阻的两次对照。',[P('乙端电压',1,6,4,'V',.25),resistor('乙电阻',q?30:20),q?R('甲端电压',1,6,3,'V',.25):C('要研究的因素',['电压','电阻'])],([v,r,k])=>{
    const u=q?k:3,i=u/20,j=v/r,ok=q?u===v:k?u===v&&r!==20:u!==v&&r===20;
    return [work(q?(ok?'电压相同':'电压不同'):(ok?'仅改变研究量':'再调一调'),'乙 '+volt(v)+' / '+ohm(r))+
      ampPair(i,j,q)+litTrack(0,v,1,6),
      '甲 '+volt(u)+'、20 Ω，乙 '+volt(v)+'、'+ohm(r)+'。'+(u*r===v*20?'两组电流相等。':(i>j?'甲':'乙')+'电流较大。')+
      (q?ok?'同电压下再比较阻值。':'两端电压不同，单看电流无法判断阻值。':
        '研究'+(k?'电阻':'电压')+'时需让'+(k?'电压':'电阻')+'相同。'+(ok?'本次满足。':u===v&&r===20?'两组条件完全相同。':'本次未满足。'))];
  },'核对控制变量'];
  register([
    ["physics.build-two-fair-experiments-to-separate-voltage-and-resistance-from-current","分别固定电阻或其端电压，检验电流的两种关系","研究同一导体一定温度下的 I–U 关系，需要保持其阻值基本不变。研究 I 随 R 的关系时要使不同受测电阻两端的实际电压相同，不能只依靠可调电源的刻度标签。","人教版（2022课标） · 九年级全一册 · 印刷第 96 页",'terminal',0],
    ["physics.suke9-upper-control-review","分清改变的电阻与保持不变的电压","让不同阻值的电阻两端电压保持相同，电流与电阻成反比。更换电阻后要重新调节滑动变阻器，使被测电阻两端的电压恢复原值。也可用 IR 的乘积检查各组电压是否相同。","苏科版（2022年课标修订） · 九年级上册 · 印刷第 104 页",'terminal',1],
    ["physics.suke9-upper-current-conditions","从电压电流电阻三列中找控制量","探究电流关系的页面要求分步研究电压和电阻的影响。","苏科版（2022年课标修订） · 九年级上册 · 印刷第 94 页",'matchTrial',0],
    ["physics.suke9-upper-ohm-relation","在同一段导体上对应电压电流和电阻","教材用欧姆定律概括导体中的电流与电压、电阻之间的联系。","苏科版（2022年课标修订） · 九年级上册 · 印刷第 96 页",'terminal',2],
    ["physics.suke9-upper-opposition","在相同电压下比较导体对电流的阻碍","初识电阻的活动说明电压和导体都会影响电流大小。","苏科版（2022年课标修订） · 九年级上册 · 印刷第 84 页",'matchTrial',1]
  ],{terminal,matchTrial});

  const mA=k=>fmt(k)+' mA';
  const forkFlow=(a,b,rev,total=a+b)=>{
    const network=(x,y,u,v,i,c)=>line(x,y,u,v,c+'2b',i/40+6)+
      (rev?arrow(u,v,x,y,c,1.5+i/95):arrow(x,y,u,v,c,1.5+i/95));
    return network(31,99,130,99,total,beamGold)+network(134,98,220,59,a,beamBlue)+network(134,100,220,140,b,pistachio)+
      dot(132,99,8,paper,dusk,2)+tag(72,66,mA(total),112,dusk,beamGold)+tag(288,59,mA(a),112,dusk,beamBlue)+tag(288,140,mA(b),112,dusk,pistachio);
  };
  const knot=()=>['模拟三条导线相交的节点。上下两支的宽度随电流增大。改变方向后检查流入与流出总量。拖动下方左右两个手柄分别调节上下两支。',[P('上支',50,350,150,'mA',10),R('下支',50,350,240,'mA',10),C('电流方向',['分流','汇合'])],([a,b,k])=>
    [skyBoard(k?'两股汇合':'分成两股','干路 '+amp((a+b)/1000))+forkFlow(a,b,k)+litTrack(0,a,50,350,24,179,134)+litTrack(1,b,50,350,202,179,134),
      (k?'汇合':'分流')+'时，'+mA(a)+' + '+mA(b)+' = '+mA(a+b)+'，流入与流出相等。'+(a===b?'本次支流相等。':'两股不必等大。')],'核对节点规律'];
  const checkKnot=()=>['两行模拟读数。干路可能存在记录偏差。在允许误差内记为通过。沿刻度移动误差边界，看哪些记录需要复查。',[C('记录',['甲','乙'],1),P('乙干路读数',330,430,400,'mA',5),R('允许相差',0,40,15,'mA',5)],([k,t,m])=>{
    const a=k?120:210,b=k?260:130,trunk=k?t:345,e=Math.abs(trunk-a-b);
    return [skyBoard('记录'+label(k)+' · 差 '+mA(e),e<=m?'在范围内':'需复核')+forkFlow(a,b,false,trunk)+
      bar(28,135,120,m,50,pistachio,slate,9)+line(28+e*2.4,130,28+e*2.4,149,beamGold,2.5)+litTrack(1,t,330,430),
      '当前'+label(k)+'支路和 '+mA(a+b)+'，干路 '+mA(trunk)+'。允许差 '+mA(m)+' 时，甲'+(5<=m?'通过':'需查')+'，乙差 '+mA(abs(t-380))+(abs(t-380)<=m?'，通过。':'，需查。')];
  },'核验两行记录'];
  // Branch resistors share the same two nodes. An open switch disconnects
  // its resistor so its terminal voltage, as distinct from branch voltage, is zero.
  const parallel=(u,a,b,on=true,which=2,switchControl=-1,voltage=false,probe=-1)=>{
    const i=u/a,j=on?u/b:0,read=(p,art)=>probe>=0?tap(probe,p,art):art;
    let art=trace([171,39,39,321,321,189],[147,147,57,57,147,147],slate,3)+cell(180,147)+
      tag(100,147,volt(u),83)+read(2,tag(256,147,amp(i+j),94,which===2?sand:paper))+
      arrow(39,137,39,119,teal,3)+arrow(321,119,321,137,teal,3);
    art+=line(39,101,79,101,slate,3)+line(109,101,321,101,slate,3)+dot(39,101,5,night)+dot(321,101,5,night);
    const sw=line(79,101,109,on?101:81,on?jade:rose,3)+dot(79,101,4,night)+dot(109,101,4,night);
    art+=switchControl<0?sw:tap(switchControl,+!on,sw+rect(68,78,50,36,'#ffffff01'));
    return art+repeat(2,t=>{
      const v=t?j:i,y=57+44*t,c=t?clay:teal;
      return fixedR(171,y,t?b:a,c)+read(t,tag(259,y,voltage?volt(t&&!on?0:u):amp(v),86,which===t?sand:paper))+
        (v?arrow(48,y,68,y,c,v*5+1.4):'')+words(94,y+(t?20:-7),t?'乙':'甲',29,t?earth:jade,12);
    });
  };
  const switchBranch=q=>[[
    '甲乙各接在同一对端点之间，比较用电器两端电压。点乙支开关。乙断开时开关两端有电压，乙电阻两端为零。',
    '甲支 20 Ω，乙支 30 Ω。原先只接甲，端电压为 6 V。接入乙后若端电压也改变，干路增量还等于乙的电流吗？',
    '把两只灯近似为定值电阻。点测量位置，看两只灯的读数与干路读数。黄底标记当前电流表位置。',
    '两支由同一电源供电，观察电流比与电阻比的关系。试着让两条支路的电流相同。'
  ][q],[P(q===1?'当前电压':'端电压',1,6,4.5,'V',.25),
    ...q<2?[C('乙支开关',['断开','闭合'],1)]:[resistor('甲阻值',20)],
    ...q===1?[]:q===2?[C('电流表位置',['甲','乙','干路'],2)]:[resistor('乙阻值',30)]],([u,v,w])=>{
    const a=q<2?20:v,b=q===1||q===2?30:w,on=q<2?!!v:true,i=u/a,j=on?u/b:0,z=q===2?w:2,
      info=[on?'两支均接通':'乙支已断开','干路变化 '+amp(i+j-.3),['测甲','测乙','测干路'][z]+' '+amp([i,j,i+j][z]),'甲乙电流比 '+fmt(b/a)+'∶1'][q];
    return [work(info,q===0?'支路 '+volt(u):q===1?'乙 '+amp(j):'乙 '+ohm(b))+parallel(u,a,b,on,z,q<2?1:-1,q===0,q===2?2:-1)+slider(0,u,1,6),
      '端电压 '+volt(u)+'。甲 '+ohm(a)+'、'+amp(i)+'，乙 '+ohm(b)+'、'+amp(j)+'。'+
      (q===0?(on?'两电阻均承受 '+volt(u)+'。':'乙阻两端为零，甲未受影响。'):
      q===1?(on?'接入后':'断开时')+'甲比初始改变 '+amp(i-.3)+'，干路比初始改变 '+amp(i+j-.3)+'。':
      q===2?info+'。两灯均有 '+volt(u)+'，干路电流约 '+amp(i+j)+'。':
        '甲电流是乙的 '+fmt(b/a)+' 倍，等于乙阻值除以甲阻值。')];
  },'核对支路状态'];
  register([
    ["physics.balance-branch-currents-at-splitting-and-merging-junctions","用分流点的电流收支求总电流和未知支路电流","同一时刻，流进分流点的总电流等于各支路流出电流之和。分支的电阻不同，电流可以不同。","人教版（2022课标） · 九年级全一册 · 印刷第 61 页",'knot'],
    ["physics.judge-parallel-current-balance-within-stated-measurement-tolerance","用同组支路与干路读数的差值核对允许误差","第63页表格并列两组不同规格时的三处电流，第一组给出0.14、0.20和0.34 A。练习要求用两组数据检验所推的关系是否一致。","人教版（2022课标） · 九年级全一册 · 学生用书印刷第63页",'checkKnot'],
    ["physics.recover-a-switched-parallel-branch-from-the-change-in-total-current","由接通前后的干路电流差还原新支路电流","理想恒压电源下，接入另一条并联支路不改变原定值支路的电流。两次干路读数之差等于新增支路电流。若电源端电压同时变化，应先重算原支路电流。","人教版（2022课标） · 九年级全一册 · 印刷第 106 页",'switchBranch',1],
    ["physics.suke9-upper-parallel-account","合用分流与等压规则核对并联数据","两表读数练习要求根据各表所处位置计算不同灯泡的电流或电压。","苏科版（2022年课标修订） · 九年级上册 · 印刷第 78 页",'switchBranch',2],
    ["physics.circuit-parallel-voltage","按共同节点判断并联支路电压","并联的各支路都接在相同的两个端点之间，忽略导线电阻时，各支路电压相等，都等于并联部分两端的电压。支路电压相等，不代表支路电流相等。","人教版（2022课标） · 九年级全一册 · 印刷第 74 页",'switchBranch',0],
    ["physics.suke9-upper-parallel-current-ratio","用相同电压比较两支路电流","两个定值电阻并联在同一非零电压下，各支路电流与电阻成反比，I₁/I₂＝R₂/R₁。电阻较小的支路通过的电流较大，干路电流为两支路电流之和。","苏科版（2022年课标修订） · 九年级上册 · 印刷第 101 页",'switchBranch',3]
  ],{knot,checkKnot,switchBranch});

  const seriesRead=q=>[q?
    '同一行是同一时刻、同一组用电器的记录。将 A 表读数换算成毫安再和 B、C 对照。点击圆表选择测点。':
    '用定值电阻模拟两组灯泡。比较 A、B、C 三处。若记录缺一格，能用另一组的读数补入吗？点表头查看。',
    [P('电源',1,6,5,'V',.5),C('负载组合',['10 Ω 与 10 Ω','10 Ω 与 30 Ω']),C('测点',['A','B','C'],1),
      q?C('单位',['统一用 A','后两表用 mA'],1):C('甲组 B 记录',['缺测','补测'],0)],([u,k,z,h])=>{
    const b=k?30:10,I=u/(10+b),missing=!q&&!k&&!h,display=t=>missing&&t===1?'缺测':q&&t&&h?mA(1000*I):amp(I);
    return [work('组'+label(k)+' · '+ohm(10+b),'测点 '+['A','B','C'][z]+' '+display(z))+
      trace([170,27,27,333,333,190],[143,143,76,76,143,143],slate,3)+cell(180,143)+fixedR(107,76,10,teal,76)+fixedR(253,76,b,clay,76)+
      repeat(3,t=>{
        const x=46+t*134;
        return tap(2,t,dot(x,76,19,t===z?sand:paper,night,2)+words(x,81,['A','B','C'][t],22)+tag(x,113,display(t),86,t===z?sand:paper));
      })+tag(251,143,volt(u),90)+arrow(60,143,36,143,teal,3)+slider(0,u,1,6),
      '电源 '+volt(u)+'。组'+label(k)+'，当前 '+display(z)+'。'+(q?
        (h?'后两表换为毫安。':'三表单位相同。')+'本组 '+amp(I)+' = '+mA(1000*I)+'。':
        '甲组 B '+(h?'补测到 '+amp(u/20)+'。':'未登记。')+'乙组为 '+amp(u/40)+'。'+(missing?'模型可以推算，缺测仍应注明。':'本行三点读数可直接比较。'))];
  },'核对同组记录'];
  const divide=q=>[[
    '模拟两灯以定值电阻近似。点左右电阻或电源选择电压表跨接位置，分别读出左右两段和总压。用下方双色条检查能否拼回电源电压。',
    '乙为待推算的电阻。用总压减去甲段电压，再看与电流相除的结果。下方条红色部分表示乙的压降。',
    '同一电源下，拖动右侧滑片改变分压比例。让双色条的分界线与中间刻度重合，再构造一个不均分的反例。',
    '串联电路中拖动右侧滑片。左边电阻固定，两段电压与电流怎样变化？下方蓝条为相对最大电流。'
  ][q],[sourceV(5),P('乙阻值',0,60,35,'Ω',1),q===0?C('测量',['甲段','乙段','整体']):resistor('甲阻值',20)],([u,b,k])=>{
    const a=q?k:20,I=u/(a+b),A=a*I,B=b*I,m=q===0?k:q===1?1:0;
    return [work(q===1?'乙段 '+volt(B):q===2?(a===b?'平分':'按阻值分压'):q===3?'电流 '+amp(I):'电压表测'+['甲段','乙段','整体'][k],q===3?'乙 '+volt(B):'甲 '+volt(A))+
      loop2(u,a,b,m,1,q===0?2:-1)+
      (q===3?bar(29,173,302,I,u/a,deep):rect(29,172,302,15,clay,4)+rect(29,172,302*A/u,15,teal,4)+line(180,168,180,191,night,2))+
      (q===2?drag(1,dot(29+302*A/u,179,9,sand,night,1.7),-302*a/(a+b)**2):''),
      '甲 '+ohm(a)+'，乙 '+ohm(b)+'，电源 '+volt(u)+'。甲 '+volt(A)+'，乙 '+volt(B)+'。'+
        (q===0?'表跨'+['甲段','乙段','整体'][k]+'，读数 '+volt([A,B,u][k])+'。':
        q===1?'乙段压降除以 '+amp(I)+'，用未舍入值得 '+ohm(b)+'。':
        q===2?'甲占 '+fmt(100*A/u)+'%，乙占 '+fmt(100*B/u)+'%。':
        '电流约 '+amp(I)+'，乙为零时可达 '+amp(u/a)+'。')];
  },'核对两段压降'];
  const equiv=()=>['甲固定为 20 Ω。比较原串联电路和用一只电阻替代后的端口电流，调整替代值让两条电流标尺重合。',[P('乙阻值',0,40,15,'Ω'),R('替代阻值',20,60,30,'Ω'),sourceV()],([b,r,u])=>{
    const i=u/(20+b),j=u/r;
    return [work('同为 '+volt(u),r===20+b?'电流相等':'电流相差 '+amp(abs(i-j)))+
      repeat(2,t=>{
        const y=62+t*66,a=t?j:i;
        return line(24,y,232,y,slate,3)+dot(24,y,5,rose)+dot(232,y,5,blue)+
          (t?fixedR(128,y,r,plum,133):fixedR(77,y,20,teal)+fixedR(179,y,b,clay))+
          tag(294,y,amp(a),98)+bar(24,y+18,315,a,.3,t?plum:teal,fog,10);
      })+slider(0,b,0,40),
      '两端均为 '+volt(u)+'。串联总阻 '+ohm(20+b)+'，替代 '+ohm(r)+'。'+(r===20+b?'端口电流一致。':r>20+b?'替代后电流偏小。':'替代后电流偏大。')+'原 20 Ω 单独接入时为 '+amp(u/20)+'。'];
  },'核对等效条件'];
  const topology=()=>['甲为 20 Ω。切换两只电阻的接法，依次跟踪电流和压降。电源电压保持 4 V，忽略导线电阻。',[P('乙阻值',10,60,40,'Ω'),C('接法',['串联','并联']),C('追踪',['电流','电压'])],([r,k,t])=>{
    const i=4/(20+r),A=k?.2:i,B=k?4/r:i,a=A*20,b=B*r;
    return [work(k?'并联':'串联',t?'甲 '+volt(a)+'，乙 '+volt(b):'甲 '+amp(A)+'，乙 '+amp(B))+
      (k?parallel(4,20,r,true,2,-1,t):loop2(4,20,r,t?0:-1,0))+
      slider(0,r,10,60),
      ohm(20)+' 与 '+ohm(r)+(k?' 并联，':' 串联，')+(t?'两段分别为 '+volt(a)+'、'+volt(b)+'，电源为 4 V。':
        '甲 '+amp(A)+'，乙 '+amp(B)+'，干路 '+amp(k?A+B:i)+'。')];
  },'比对两种接法'];
  const coverPath=()=>['三只电阻 10 Ω、20 Ω、10 Ω 串联。红表笔在左时记录正压降。选定要核对的两端，再把各段的读数相加。',[P('电源电压',2,8,6,'V',.5),C('核对范围',['甲乙','甲乙丙'],1),C('乙段表笔',['正向','反向']),C('纳入求和',['仅甲乙','甲乙丙'])],([u,k,m,n])=>{
    const A=u/4,B=u/2,V=u*(k?1:.75),S=A*(1+n)+(m?-B:B);
    return [work('指定范围 '+volt(V),'记录和 '+volt(S))+
      line(22,61,337,61,slate,3)+repeat(3,t=>fixedR(74+t*105,61,t===1?20:10,t===1?clay:teal)+
        fade(t<2||n?1:.37,tag(74+t*105,99,volt(t===1?(m?-B:B):A),88)))+
      trace([22,22,k?337:232,k?337:232],[67,126,126,67],slate,2)+dot(22,61,5,rose)+dot(k?337:232,61,5,blue)+
      tag(k?180:127,132,k?'甲 + 乙 + 丙':'甲 + 乙',150,sand)+slider(0,u,2,8),
      '总压 '+volt(u)+'。指定'+(k?'三段':'两段')+'，乙'+(m?'反接':'正接')+'，相加'+(n?'三段':'两段')+'。'+
      (m?'乙段符号相反。':'')+(k!==n?'求和端点不匹配。':'')+'读数与指定值相差 '+volt(abs(S-V))+'。'];
  },'核对端点和正负'];
  register([
    ["physics.compare-series-current-positions-within-each-device-set","按器件配置逐行核对串联各处电流是否相等","第61页表格按小灯泡规格分行，列A、B、C三点电流。正文要求换另一组不同规格灯泡后重复记录。","人教版（2022课标） · 九年级全一册 · 学生用书印刷第61页",'seriesRead',0],
    ["physics.distinguish-series-voltage-addition-from-equal-sharing","用不等分的反例检验串联电压结论","探究先测各灯和串联整体的电压。各段之和等于总电压，并不要求各灯分得相同电压。","人教版（2022课标） · 九年级全一册 · 印刷第72页",'divide',0],
    ["physics.series-resistance-equivalent","根据串联结构求等效电阻","串联支路各电阻电流相同，总电压等于各段电压和。因此理想电阻的串联等效阻值是各阻值相加。","人教版（2022课标） · 九年级全一册 · 印刷第 105 页",'equiv'],
    ["physics.suke9-upper-series-divider","用电压差求串联元件的分压","本页借用电器电压与电源电压不同的例子讨论串联分压。","苏科版（2022年课标修订） · 九年级上册 · 印刷第 99 页",'divide',1],
    ["physics.suke9-upper-series-parallel-grid","用电路类型选取正确的求和关系","章末知识图将串联和并联的电压、电流特征分别列出。","苏科版（2022年课标修订） · 九年级上册 · 印刷第 81 页",'topology'],
    ["physics.suke9-upper-series-record","在同一行核对串联电路的三处电流","串联探究表分别列出各点电流、各灯电压与总电压。","苏科版（2022年课标修订） · 九年级上册 · 印刷第 76 页",'seriesRead',1],
    ["physics.suke9-upper-series-voltage","检验串联电压之和与平均分配的区别","串联电路两端的总电压等于各段电压之和，U＝U₁＋U₂。若两个定值电阻串联，电流相同，阻值较大的分得电压较大。只有两电阻相等时，才平分非零总电压。","苏科版（2022年课标修订） · 九年级上册 · 印刷第 77 页",'divide',2],
    ["physics.suke9-upper-slider-current","用总电阻变化预测串联电流","练习用电源电压不变时的滑片移动来讨论电表示数变化。","苏科版（2022年课标修订） · 九年级上册 · 印刷第 100 页",'divide',3],
    ["physics.sum-series-voltage-drops-along-a-specified-path","沿同一回路累加串联各段电压并定位漏量","在常见直流串联路径中，同一状态下各段电压降累加等于所覆盖路径的总电压。需统一测点极性、开关状态和端点，避免并用不同电路布置的数据。","人教版（2022课标） · 九年级全一册 · 印刷第 73 页",'coverPath']
  ],{seriesRead,divide,equiv,topology,coverPath});

  // Electrical heating is energy transfer, not a thermometer. Bar lengths
  // have a common scale within each comparison, while each plot follows time.
  const heatGraph=(a,b,t,limit,cap)=>{
    const X=40+t*196/limit,top=Math.max(a,b)*limit,Y=(p,s)=>145-p*s/top*95;
    return frame(40,50,196,95,5,5,'#afd5df37')+arrow(40,145,40,42,paper,1.5)+arrow(40,145,248,145,paper,1.5)+
      words(21,55,'J',24,ice)+words(236,158,'s',22,ice,12)+words(29,151,0,15,ice,12)+
      repeat(2,j=>{
        const p=j?b:a,c=j?beamGold:beamBlue;
        return line(40,145,236,Y(p,limit),c,2.5,j?'6 5':'')+lit(X,Y(p,t),j?4:6,c)+
          words(301,61+j*58,(j?'乙 ':'甲 ')+fmt(p*t)+' J',99,c,14)+bar(259,69+j*58,86,p*t,top,c,slate,10);
      })+drag(0,line(X,48,X,145,ice,1.5,'3 4')+rect(X-11,48,22,97,'#ffffff01'),196/limit)+
      words(144,158,fmt(top)+' J 满格',132,ice,12)+litTrack(0,t,0,limit,40,180,196)+words(300,185,cap,103,ice,13);
  };
  const joule=q=>[[
    '甲为 10 Ω，乙可调。串联时给定电流 0.3 A，并联时给定电压 3 V。拖动时间线看哪只电阻产热快，图中仅比较电热。',
    '甲为 10 Ω 并通过 0.2 A 电流。乙的电阻和电流独立设置。改变乙电流，对照相同时间两条线的高度变化。',
    '保持甲为 10 Ω，调节乙与甲的阻值比。切换同电流 0.4 A 和同电压 4 V，观察产热比能否反过来。'
  ][q],[P('通电时间',0,20,12,'s',.5),
    q===2?R('乙甲阻值比',.5,4,2.5,'倍',.5):R('乙阻值',5,30,q===1?10:20,'Ω'),
    q===1?R('乙电流',.1,.8,.4,'A',.1):C('条件',q===2?['同电流','同电压']:['串联','并联'])],([t,b,k])=>{
    const r=q===2?10*b:b,I=[.3,.2,.4][q],a=I*I*10,j=q===1?k:k?10*I/r:I,B=j*j*r;
    return [skyBoard(q===1?'电流比 '+fmt(j/I)+' 倍':(k?'同压':'同流')+' · 乙 '+ohm(r),t?'乙热量为 '+fmt(B/a)+' 倍':'起始时刻')+
      heatGraph(a,B,t,20,'已过 '+t+' s'),
      '时间 '+t+' s。甲 '+amp(I)+'、10 Ω，乙 '+amp(j)+'、'+ohm(r)+'，功率分别为 '+fmt(a)+' W 与 '+fmt(B)+' W。'+
      (q===1?'乙、甲功率比为 '+fmt(B/a)+'。':(k?'同压按 U²/R 比较。':'同流按 I²R 比较。'))+
      (t?'产热量 '+fmt(a*t)+' J 与 '+fmt(B*t)+' J。':'两者都未积累热量。')];
  },'核对产热条件'];
  register([
    ["physics.compare-resistive-heating-with-current-squared-and-a-controlled-duration","用 I²Rt 及相同观察条件比较电热","导体阻值与电流可视作常量时，电流造成的热量为 I²Rt。导体温升还与散热和热容量有关。串联易保证同电流，理想并联给相同电压，两种条件对“电阻较大是否更热”的结论可能不同。","人教版（2022课标） · 九年级全一册 · 印刷第 121 页",'joule',0],
    ["physics.suke9-lower-square","用焦耳定律分辨一次与平方关系","焦耳定律中的电流取平方，电阻和通电时间各取一次。","苏科版（2022年课标修订） · 九年级下册 · 印刷第 14 页",'joule',1],
    ["physics.separate-fixed-current-and-fixed-voltage-heating-comparisons","比较发热量前先判定相同的是电流还是电压","同时间内，纯电阻在相同电流下发热量随电阻增大，在相同电压下发热量却随电阻增大而减小。","人教版（2022课标） · 九年级全一册 · 印刷第123页",'joule',2]
  ],{joule});

  // Silent, dimensionless example traces. For all mixtures the peak is
  // exactly 1 at x=0. Equal peak displacement does not ensure equal loudness.
  const harmonic=(x,k=0)=>(1-k)*cos(360*x)+k*cos(1080*x);
  const drawTrace=(x,w,fn,c=beamBlue,n=128)=>{
    let p='';for(let k=0;k<=n;k++)p+=(k?'L':'M')+fmt(x+w*k/n)+' '+fmt(fn(k/n));
    return path(p,'none',c+'25',6)+path(p,'none',c,2);
  };
  const scope=(art,t,max,traces,i=0)=>{
    const X=23+232*t/max;
    return art+drag(i,line(X,41,X,158,paper,1.4,'3 3')+rect(X-9,41,18,117,'#ffffff01'),232/max)+
      repeat(traces.length,j=>{
        const [y,h,n,f,name]=traces[j],c=[beamBlue,beamGold,pistachio][j],traceY=p=>y-h*harmonic(n*p,f);
        return line(23,y,255,y,slate,1)+drawTrace(23,232,traceY,c)+
          drag(i,lit(X,traceY(t/max),4.5,c),232/max)+tag(305,y,name,86,dusk,c);
      })+litTrack(i,t,0,max);
  };
  const timbre=q=>[[
    '这里是无声合成波形。设同一听音位置，先让两段的周期与峰值匹配，再改变乙的三倍频成分。相同峰值不能保证听感一样响。',
    '三个假设声源有相同基频和峰值。改变共同的基频，沿竖线比较相同位置的形状。是示意曲线，未使用乐器录音。',
    '同一时间标尺下，上方为单一频率，下方混入了较高频率的成分。缩短时间窗观察峰形，主周期有没有变化？'
  ][q],[P('取样位置',0,100,38,'%'),q===1?R('共同基频',100,400,200,'Hz',50):R('乙三倍频占比',0,45,30,'%',5),
    q===0?C('乙记录',['周期和峰值匹配','周期偏短','峰值偏小']):C('时间窗',['20 ms','5 ms','2.5 ms'],q===2?1:0)],([t,k,v])=>{
    const f=q===1?k:200,w=q?[20,5,2.5][v]:20,n=f*w/1000,m=q===0&&v===1?6:n,
      lines=q===1?[[60,14,n,0,'源甲'],[99,14,n,.15,'源乙'],[139,14,n,.4,'源丙']]:
        [[70,21,n,0,'甲 · 纯波'],[131,!q&&v===2?11:21,m,k/100,'乙 · '+k+'%']];
    return [scope(skyBoard('窗口 '+w+' ms',fmt(t*w/100,3)+' ms 取样'),t,100,lines),
      '取样时刻 '+fmt(t*w/100,3)+' ms。甲基频 '+f+' Hz，周期 '+fmt(1000/f)+' ms。'+
      (q===1?'三条曲线的三倍频权重分别为 0%、15%、40%，都显示 '+fmt(n)+' 个周期。':
        '乙的三倍频权重为 '+k+'%。'+(!q&&v===1?'乙为 300 Hz，音高不同。':!q&&v===2?'峰值不同，比较条件有变。':k?'两者重复间隔相同，细部形状不同。':'两条波形对齐后重合。'))];
  },'核对音色比较条件'];
  const pitch=q=>[[
    '同一音叉模拟两次振动，均为 200 Hz。上方振幅固定为 3 格。拖动下方波形的左端峰顶，观察波峰到中线的距离。',
    '甲固定每 20 ms 振动 4 次，振幅 3 格。改变乙的频率与振幅，比较峰间距和到中线的距离。',
    '同幅簧片的两段无声示意记录。上方保留原速，下方改变播放速率且不作音调补偿。每个时间窗为 20 ms。'
  ][q],[P('观察时刻',0,20,7.5,'ms',.25),
    q===2?R('速度倍数',.5,2,1.5,'倍',.25):R('乙振幅',1,6,q?3:5,'格'),
    ...q===1?[R('乙频率',100,400,300,'Hz',50)]:[]],([t,b,k])=>{
    const f=q===2?200*b:q===1?k:200,h=q===2?3:b;
    return [scope(skyBoard('20 ms · '+(q===2?b+' 倍速':'振幅比较'),t+' ms'),t,20,
      [[70,12,4,0,'甲 200 Hz'],[130,4*h,f/50,0,'乙 '+f+' Hz']])+
      (q===2?'':repeat(2,j=>repeat(7,k=>line(258,70+60*j-4*k,263,70+60*j-4*k,sea,1.1)))+drag(1,line(15,130,15,130-4*h,pistachio,2)+dot(23,130-4*h,5,pistachio)+dot(23,130-4*h,10,'#ffffff01'),-4,true))+
      line(23,58,255,58,beamBlue,1,'4 5')+line(23,130-4*h,255,130-4*h,beamGold,1,'4 5'),
      '在 '+t+' ms 处，乙偏离中线 '+fmt(abs(h*cos(.36*f*t)))+' 格。'+(q===2?'速度倍率 '+b+'，':'乙振幅 '+h+' 格，是甲的 '+fmt(h/3)+' 倍。')+
      '20 ms 内乙振动 '+fmt(f/50)+' 次，'+(f===200?'与甲音调相同。':f>200?'比甲音调高。':'比甲音调低。')];
  },'核对峰距与峰高'];
  const cycleCount=q=>[q?'两条横轴同样长，所代表的时间可不同。甲为 4 周、20 ms。调节乙的时间窗和周期数，看哪一条的频率高。':
      '甲的记录固定为 5 周、20 ms。调节乙的记录时长，先比较周期数再折算到每秒。拖动共同比例尺只能对齐窗口进度。',
    [P('进度',0,100,50,'%'),R('乙完整周期数',1,9,q?4:7,'个'),R('乙时间窗',10,50,q?10:40,'ms',5)],([p,n,t])=>{
    const m=q?4:5,A=m*50,B=1000*n/t;
    return [scope(skyBoard('进度 '+p+'%',A===B?'频率相同':A>B?'甲更高':'乙更高'),p,100,
      [[70,20,m,0,m+' 周/20 ms'],[130,20,n,0,n+' 周/'+t+' ms']]),
      '甲 '+A+' Hz，乙 '+n+' 周 ÷ '+t/1000+' s ≈ '+fmt(B)+' Hz。进度 '+p+'% 时，甲窗经过 '+fmt(p*.2)+' ms，乙窗经过 '+fmt(p*t/100)+' ms。'];
  },'换算同一时间'];
  register([
    ["physics.identify-timbre-by-waveform-shape-after-matching-pitch-and-loudness","在音高和响度接近时用波形形状辨认音色","不同乐器发出音调和响度相近的声音，仍可因振动成分不同而呈现不同的波形和音色。比较音色时，尽量保持音调、响度和听音位置相同。","人教版（2022课标） · 八年级上册 · 印刷第 41 页",'timbre',0],
    ["physics.jiaoke8-upper-amplitude","比较同一音叉轻重敲击时的振幅","轻击和重击的波形对照帮助辨认声音强弱。","教科版（2022年课标修订） · 八年级上册 · 印刷第 46 页",'pitch',0],
    ["physics.jiaoke8-upper-timbre","在音调和响度相近时分辨乐器音色","本页把竹笛、二胡和扬琴的波形并列比较。","教科版（2022年课标修订） · 八年级上册 · 印刷第 47 页",'timbre',1],
    ["physics.separate-amplitude-and-period-when-reading-two-calibrated-sound-waveforms","在相同坐标刻度上分开比较声波振幅与周期","看相同时间内完整波形重复的次数，次数越多，频率越高，音调越高。再按同一纵轴刻度看波峰离中线的距离，振幅越大，相同听音条件下声音通常越响。","人教版（2022课标） · 八年级上册 · 印刷第 40 页",'pitch',1],
    ["physics.sk8u-wave-pattern","用音调和响度相近的波形解释音色差异","音叉和不同乐器的波形并列，提示声音还可以用音色来区分。","苏科版（2022年课标修订） · 八年级上册 · 印刷第 21 页",'timbre',2],
    ["physics.sound-pitch","用振动频率判断音调","音调的高低通常跟频率有关。频率表示每秒振动的次数，振动越快通常听起来音调越高。","人教版（2022课标） · 八年级上册 · 印刷第 38 页",'pitch',2],
    ["physics.jiaoke8-upper-cycles","在同一时间标尺上数完整波形","教材把音调高低与波形的疏密及振动频率相联系。","教科版（2022年课标修订） · 八年级上册 · 印刷第 45 页",'cycleCount',0],
    ["physics.sk8u-wave-scales","核对声波记录的时间刻度再比较高低","章末的两幅波形引导学生把可听差异与可见曲线联系起来。","苏科版（2022年课标修订） · 八年级上册 · 印刷第 34 页",'cycleCount',1]
  ],{timbre,pitch,cycleCount});

  const ticks=()=>['每条竖格代表 0.1 s。每个小珠代表该格内的 10 次振动。拖动标尺，按已走过的时间和总次数检验每秒振动次数。',[P('经过时间',.1,2,.7,'s',.1,6400),R('频率',100,500,300,'Hz',100)],([t,f])=>{
    const n=Math.round(t*10),groups=f/100,x=29+n*15;
    return [skyBoard('计数 '+Math.round(f*t)+' 次',fmt(t)+' s')+
      repeat(20,i=>rect(30+15*i,53,13,92,i<n?dusk:marine,2,slate,.6)+repeat(groups,j=>dot(36+15*i,133-17*j,4,i<n?beamBlue:slate)))+
      drag(0,line(x,45,x,155,beamGold,3)+rect(x-10,42,20,111,'#ffffff01'),150)+litTrack(0,t,.1,2,44,179,285),
      '累计 '+n+' 格，共 '+n*groups+' 组十次振动。'+Math.round(f*t)+' 次 ÷ '+fmt(t)+' s = '+f+' Hz。'];
  },'核对计数单位'];
  const comb=()=>['匀速移动等距梳齿，卡片每过一齿振动一次。示意图只画局部，忽略卡片自己的余振。比较速度和齿距对重复频率的影响。',[P('移动时间',0,20,7,'ms',.5),R('速度',.1,.8,.4,'m/s',.1),R('齿距',1,4,2,'mm')],([t,v,d])=>{
    const f=1000*v/d,n=t*v/d,phase=n-Math.floor(n),pitch=15*d,offset=15*t*v;
    return [work('经过 '+fmt(t*v)+' mm',fmt(f)+' Hz')+
      rect(9,113,342,23,teal,5,night,1)+
      drag(0,repeat(30,i=>{
        const x=175+(i-16+phase)*pitch;
        return x<15||x>345?'':rect(x-4,80,8,38,i===16?orange:teal,4,night,.7);
      }),15*v)+
      rect(150,43,50,10,slate,3)+path('M169 50 Q169 83 '+(169+phase*15)+' 94h11Q181 81 181 50Z',sand,earth,1.2)+
      arrow(28,150,28+offset,150,clay,3)+slider(0,t,0,20),
      '速度 '+fmt(v)+' m/s，齿距 '+d+' mm。'+t+' ms 走过 '+fmt(n)+' 个齿距。频率约 '+fmt(f)+' Hz，周期 '+fmt(1000/f)+' ms。'];
  },'核对时间和齿距'];
  const forkEvidence=q=>[q?'观察音叉与轻球接触的慢放画面。点下方切换“所见”和“解释”。振动夸张显示，球的摆幅只作定性示意。':
    '拖动慢放时间。让同一轻球分别接触振动和静止的音叉，再把球移开。叉尖与球的位移放大示意，不作定量比较。',
    [P('慢放进度',0,100,34,'%'),C('叉尖',['静止','振动'],1),C('轻球',['起初接触','留有间距']),
      ...q?[C('记录',['所见','解释'])]:[]],([t,a,g,h])=>{
    const k=a&&!g,p=t/100,z=a?4*sin(1080*p):0,angle=k?46*sin(180*p):0,x=134+g*31,
      u=x+68*sin(angle),y=44+68*cos(angle),obs=angle>.001?'球已离开起点':'球在起点';
    return [work(q?(h?'解释':'所见'):'对照记录',a?'叉尖振动':'叉尖静止')+
      line(86,130,86,154,slate,11)+path('M'+(55-z)+' 88 Q55 140 86 140 Q117 140 '+(117+z)+' 88','none',slate,10)+
      path('M'+(55-z)+' 88 Q55 140 86 140 Q117 140 '+(117+z)+' 88','none',water,4)+
      line(x-13,43,x+13,43,night,5)+line(x,44,x,112,sea,1,'4 3')+dot(x,112,12,'none',sea,1.3)+
      line(x,44,u,y,slate,2)+dot(x,44,4,night)+drag(0,ball(u,y,12,amber),1.6)+
      tag(279,63,g?'有间距':'起初接触',129)+tag(279,100,obs,129)+
      (q?tap(3,+!h,tag(279,138,h?k?'振动传给球':'缺少传振条件':t+'% 慢放处',135,h?peach:mint)):
        tag(279,138,'进度 '+t+'%',131,mint))+steps(101,t,0,0),
      '慢放 '+t+'%。'+(g?'留有间隔，':'轻球最初接触，')+(a?'叉尖振动。':'叉尖不动。')+obs+'。'+
        (q&&!h?'先写球的位置与运动。':k?'比较整段，可由小球摆动推断音叉传来的振动。':g?'未碰到球，不能仅凭球静止判断音叉状态。':'对照中仅接触并未使球弹开。')];
  },'核对观察与推断'];
  const drumPulse=q=>[q?'观察鼓面上的纸片，在同一次记录中切换发声前、振动中和停止后。慢放分帧只表示起伏趋势，不表示实际跳高数值。':
    '移动听音位置。比较同一次击鼓的两个接收点，再改变振动强弱。声场条为理想均匀扩散下相对幅度的示意，不能直接当作响度。',
    [P('慢放进度',0,100,36,'%'),q?C('状态',['发声前','振动中','停止后'],1):C('击鼓',['轻','重'],1),
      q?C('观察',['纸片与鼓面','只保留鼓面']):R('乙到鼓距离',1,4,3,'m',.5)],([t,k,m])=>{
    const n=q?k===1?1:0:k?1:.5,f=t*3.6,v=n*4*sin(f*3),
      pieces=repeat(5,j=>{
        const x=84+(j-2)*22,y=92-v-n*(15+4*j)*abs(sin(f+j*19))*sin(f/2);
        return q?place(x,y-3,rect(-8,-3,16,6,peach,1,clay,1),1,n*25*sin(f*2)):ball(x,y-4,4,amber);
      });
    return [work(q?['发声前','振动中','停止后'][k]:k?'重击':'轻击',t+'% 慢放处')+
      rect(21,99,126,40,clay,4,earth,1)+oval(84,139,63,13,earth)+
      repeat(6,j=>line(25+j*23,104,25+j*23,136,sand,1.8))+
      oval(84,99,64,14,ivory,earth,2)+oval(84,97-v,57,9,tea,bronze,1.6)+
      (q&&m?'':pieces)+
      (q?tag(254,64,m?'只看鼓面':'保留纸片',148)+line(179,106,330,106,slate,1)+drawTrace(179,151,p=>106-n*17*sin(1080*p),teal,108)+
        drag(0,station(179+1.51*t,106-v*17/4,true),1.51):
        repeat(2,j=>{const y=j?113:64,d=j?m:1;
          return words(248,y,label(j)+' · '+d+' m',136)+bar(182,y+7,145,n/d,1,j?slate:teal)})+
        drag(2,dot(182+145*(m-1)/3,147,7,sand,earth),145/3))+
      steps(101,t,0,0),
      '慢放 '+t+'%。'+(q?['发声前','振动中','停止后'][k]+'。'+(m?'仅看鼓面，微小起伏较难分辨。':n?'纸片上下运动，使振动更明显。':'纸片停在鼓面。'):
        (k?'重击':'轻击')+'时，甲在 1 m，乙在 '+m+' m，乙接收幅度约为甲的 '+fmt(1/m)+' 倍。改变距离未改变鼓面的振幅。')];
  },'区分声源与观察条件'];
  register([
    ["physics.jiaoke8-upper-freq","用振动次数和时间计算频率","频率表示每秒振动的次数。若 t 秒内完成 n 次振动，频率 f＝n/t，单位是赫兹，1 Hz 表示每秒振动一次。振动越快，发出的声音音调越高。","教科版（2022年课标修订） · 八年级上册 · 印刷第 41 页",'ticks'],
    ["physics.sk8u-comb-frequency","从相同时间内的振动次数比较音调","卡片与梳齿的情境说明声音高低和振动快慢有关，频率可用赫兹表示。","苏科版（2022年课标修订） · 八年级上册 · 印刷第 19 页",'comb'],
    ["physics.jiaoke8-upper-fork","借轻球被弹开观察音叉振动","音叉的振动幅度很小，让它接触轻球，轻球被弹开就能把微小的振动显示出来。再用同一轻球接触静止的音叉作对照，可排除仅因接触而使轻球运动的解释。","教科版（2022年课标修订） · 八年级上册 · 印刷第 38 页",'forkEvidence',0],
    ["physics.sk8u-fork-motion","用小球的运动表示音叉正在振动","音叉和悬挂小球的图展示了怎样把不容易看见的振动变得明显。","苏科版（2022年课标修订） · 八年级上册 · 印刷第 12 页",'forkEvidence',1],
    ["physics.sk8u-drum-loudness","在同一听音位置比较鼓面的振幅和响度","击鼓时鼓面上豆子的运动显示振动变化，比较强弱还要固定听音位置。","苏科版（2022年课标修订） · 八年级上册 · 印刷第 18 页",'drumPulse',0],
    ["physics.vibration-indicator","用轻小物体的响应显示不易看见的振动","鼓面振动有时肉眼不易分辨。让轻小物体的运动把变化显示出来，再对照发声前后，可以检验观察是否与振动相符。","鲁科版（五四学制，2022课标） · 八年级上册 · 第 38 页",'drumPulse',1]
  ],{ticks,comb,forkEvidence,drumPulse});

  const airEcho=(d,t,c,scale,rockFace=false)=>{
    const o=30,x=o+d*scale,v=c*t/1000,T=2000*d/c,H=t>=T,back=v>=d,
      pos=o+Math.max(0,Math.min(v,2*d-v))*scale,y=back?113:80;
    const cliff=rockFace?path('M'+x+' 140v-86l11 -13 9 10 4 -1 11 90Z',rock,deepGold,1.2)+
      path('M'+(x+11)+' 43l6 15-7 16 9 21-4 37','none',tea,3):
      rect(x,43,16,98,clay,2,earth,1)+repeat(9,i=>line(x,53+10*i,x+16,53+10*i,tea,1.2));
    return rect(0,38,360,107,sky,0)+cloud(289,64,.64)+rect(0,137,360,8,grass)+person(22,137,deep,1.1)+
      arrow(o,80,x,80,teal,2)+arrow(x,113,o,113,clay,2)+
      drag(0,cliff+rect(x-5,42,28,101,'#ffffff01'),scale)+
      (H?lit(o,113,6,jade):lit(pos,y,5,back?clay:deep)+repeat(3,i=>{
        const x0=pos+(back?1:-1)*(8+i*5);
        return x0<o||x0>x?'':path('M'+x0+' '+(y-10)+'q'+(back?-5:5)+' 10 0 20','none',back?earth:deep,1.6);
      }))+
      words(181,159,'距离 '+d+' m',105,ink,13)+
      words(296,159,H?'已回到起点':back?'回程中':'去程中',126,back?earth:deep,13);
  };
  const hall=q=>[q?
    '厅内声源与接收者在同一处，模型规定间隔严格大于 0.10 s 才能分辨。拖墙选距离，播放后看回波何时抵达。下方橙色刻度为门槛，绿色为回波时刻。':
    '原声和接收点重合，声速取 340 m/s。移动墙面，比较回波时刻与 100 ms。绿色标出返回，橙色标出判断门槛。不能分清时还会有反射吗？',
    [R('墙面距离',5,32,q?17:12,'m'),P('发声后',0,200,55,'ms'),...q?[]:[R('至少间隔',70,130,100,'ms',5)]],([d,t,k])=>{
    const T=2000*d/340,n=q?100:k,ok=q?d>17:2000*d>=340*n;
    return [work('往返 '+fmt(T)+' ms',ok?'可分两声':'未达分辨条件')+airEcho(d,t,340,9)+
      words(63,159,'已过 '+t+' ms',112)+
      line(29+n*1.51,174,29+n*1.51,194,clay,3)+line(29+T*1.51,161,29+T*1.51,181,teal,3)+slider(1,t,0,200),
      '距离 '+d+' m，发声后 '+t+' ms，回波'+(t>=T?'已返回':'尚未返回')+'。声速 340 m/s，往返需 '+fmt(T)+' ms。按'+(q?'超过':'至少')+n+' ms 的规则，'+(ok?'能分开。':'未能分开，但仍有反射。')];
  },'核对临界条件'];
  const canyon=q=>[q?'山谷模型只保留一次回声。人在原处发声和接收，拖动山壁与慢放标尺。辨认两段路程并记录反射时刻。':
    '拖动山壁改变距离。右移时间标尺，看声波先到山壁再回到起点。改变假设声速，比较在相同山壁距离下的往返用时。',
    [R('山壁距离',20,120,85,'m'),P('经过时间',0,800,315,'ms',5),
      q?C('核对长度',['已传播','完整往返']):R('声速',300,360,340,'m/s',5)],([d,t,k])=>{
    const c=q?340:k,T=2000*d/c,s=Math.min(d*2,c*t/1000);
    return [work(t+' ms',q&&k?'全程 '+d*2+' m':'已走 '+fmt(s)+' m')+airEcho(d,t,c,2.4,true)+
      words(63,159,'声速 '+c+' m/s',114)+slider(1,t,0,800),
      '壁距 '+d+' m。声速 '+c+' m/s，单程约 '+fmt(T/2)+' ms，两程约 '+fmt(T)+' ms。'+t+' ms 时'+
      (q&&k?'全程标尺为 '+d*2+' m。':'去程已走 '+fmt(Math.min(d,s))+' m，回程已走 '+fmt(Math.max(0,s-d))+' m。')];
  },'分开去程和回程'];
  const sonar=()=>['两条船同时向正下方发出短脉冲，忽略多次反射。水中声速 1500 m/s。上下拖动海底改变深度，观察哪一路先返回。',[P('发出后',0,80,24,'ms'),R('甲水深',9,60,18,'m',3),R('乙水深',9,60,45,'m',3)],([t,a,b])=>{
    const s=1.5*t;
    return [work('双点测深',t+' ms')+repeat(2,j=>{
      const d=j?b:a,x=j?266:94,y=62+1.5*d,u=x+(s>=d?9:-9),z=62+Math.max(0,Math.min(2*d-s,s))*1.5;
      return rect(x-81,61,162,y-61,water,3)+path('M'+(x-24)+' 51h48l-7 11h-34Z',navy)+rect(x-11,41,18,10,clay,1)+
        arrow(x-9,62,x-9,y,deep,2)+arrow(x+9,y,x+9,62,earth,2)+
        tag(x+47,48,label(j)+' '+d+' m',64)+
        drag(j+1,rect(x-81,y,162,164-y,tea,3)+line(x-77,y,x+77,y,rock,4)+dot(x+52,y,6,sand,earth),1.5,true)+
        tag(x-45,108,s>=2*d?'返回':s>=d?'回程':'去程',63,paper,s>=2*d?jade:deep)+
        lit(u,z,5,s>=2*d?jade:s>=d?rose:deep);
    })+slider(0,t,0,80),
      '经过 '+t+' ms。甲 '+a+' m，回波 '+4*a/3+' ms，乙 '+b+' m，回波 '+4*b/3+' ms。'+(a===b?'同时返回。':'乙、甲往返时间比约 '+fmt(b/a)+'，与两处深度比相同。')];
  },'核对测深计算'];
  register([
    ["physics.distinguish-the-presence-of-a-reflection-from-a-separately-heard-echo","区分反射仍存在与人是否听成两个声音","页末反射段比较原声和反射声的时间间隔，根据能否分辨讲清有反射不一定能听成两个声音。","北师大版（2022课标修订·郭玉英主编） · 八年级上册 · 印刷第71页",'hall',0],
    ["physics.jiaoke8-upper-echo","由原声和回声的时间差还原到墙的距离","回音壁和山崖回声说明声音遇到障碍物会反射。","教科版（2022年课标修订） · 八年级上册 · 印刷第 53 页",'canyon',0],
    ["physics.jiaoke8-upper-reflection","用回声往返时间比较水深","本页以超声的反射应用说明怎样取得物体的位置资料。","教科版（2022年课标修订） · 八年级上册 · 印刷第 55 页",'sonar'],
    ["physics.sk8u-echo-time","从日常回声的往返记录求单程距离","教材介绍动物借返回的声音感知环境，读往返时间时要分出两个路段。","苏科版（2022年课标修订） · 八年级上册 · 印刷第 29 页",'canyon',1],
    ["physics.test-echo-separation-using-round-trip-travel-time","用往返时间判断反射声能否与原声分开听到","声音反射回来，与原声相隔约 0.1 秒或更长时，人耳通常能听成两个声音。若发声和听声在同一地点，声速为 340 m/s，对应的反射面距离约为 17 m。距离更近时仍有反射。","人教版（2022课标） · 八年级上册 · 印刷第 47 页",'hall',1]
  ],{hall,canyon,sonar});

  // Longitudinal pulse, shown slowed down. At 340 m/s the diagram scale
  // is 20 pixels per millisecond. Each dot keeps the same equilibrium site.
  const pulse=q=>[[
    '空气粒子以平衡位置为中心振动。选四周带圈的粒子，跟踪波前传播和粒子位移。虚线是原位置，小点是相邻空气微团的示意。',
    '源薄片发出一次振动。沿下方标尺找接收端首次响应的时刻。换成缺失记录时，区分“没有记录”和“没有响应”。',
    '声源在左，右侧为接收膜的简图。拖动接收端观察距离与到达时间。上方数字为假设空气声速 340 m/s 下的估计。'
  ][q],[P('经过时间',0,18,8,'ms',.1,6000),
    q===0?C('标记位置',['A','B','C'],1):q===1?C('接收记录',['完整','未记录']):R('接收距离',170,442,340,'cm',17)],([t,k])=>{
    const gap=q===2?k/17*10:260,marked=40+80*k,x=38+gap,T=gap/20,missing=q===1&&k,
      dx=s=>t<s/20||t>s/20+4?0:5*sin(90*(t-s/20)),at=dx(0),out=dx(gap),front=38+Math.min(t*20,gap);
    const packet=repeat(gap/10-1,i=>{
      const s=10+i*10,u=38+s+dx(s),selected=!q&&marked===s;
      return repeat(5,h=>dot(u,74+13*h,selected?3.8:2.3,selected?beamGold:abs(dx(s))>.05?beamBlue:sea))+
        (selected?dot(u,100,9,'none',beamGold,1.5)+line(38+s,65,38+s,136,beamGold,1,'3 3'):'');
    });
    return [skyBoard('已过 '+fmt(t,1)+' ms','前沿抵达 '+fmt(T)+' ms')+
      rect(11,82,18,34,dusk)+line(27,99,38+at,99,sea,3)+line(38+at,70,38+at,128,beamBlue,4)+packet+
      line(38,54,front,54,beamGold,2)+dot(front,54,4,beamGold)+
      (!q?repeat(3,j=>tap(1,j,words(78+80*j,151,'ABC'[j],28,j===k?beamGold:ice)+rect(64+80*j,133,28,28,'#ffffff01'))):
        words(116,151,q===1?(missing?'末端无记录':'已记录末端'):'相距 '+k+' cm',185,ice,13))+
      (missing?rect(x-4,70,24,58,slate,8)+words(x+8,105,'?',17,ice):line(x-7,65,x+4,65,sea,4)+line(x-7,133,x+4,133,sea,4)+
        (q===2?drag(1,line(x+out,68,x+out,130,pistachio,5)+dot(x+out,100,7,beamGold,dusk),10/17):
          line(x+out,68,x+out,130,pistachio,5)))+
      litTrack(0,t,0,18),
      '声速 340 m/s，经过 '+fmt(t,1)+' ms。'+(q===0?'前沿在 '+marked/20+' ms 抵达 '+'ABC'[k]+'。该粒子当前'+
        (abs(dx(marked))<.001?'在原位。':dx(marked)>0?'偏右。':'偏左。')+'移动的是扰动。':
        (q===2?'距离 '+k+' cm。':'')+(missing?'未记录接收端，不能判定膜的实际响应。':
          '前沿在 '+fmt(T)+' ms 抵达。'+(t<T?'尚未抵达接收膜。':t<T+4?'接收膜正在响应。':'一次振动已结束。')))];
  },'核对传播过程'];
  const wavelength=q=>[q?'横轴为位置而非时间，图上每小格 1 m。点选同类波峰或波谷，用起点到终点的距离除以间隔个数。':
    '蓝色为绳波，传播方向向右。固定波速改变频率，再固定频率改变波速。浅绿色标记跟随一个绳结，观察它是否前进。',
    [P(q?'图形平移':'时间',0,100,30,q?'%':'ms'),q?R('波长',2,4,3,'m',.5):R('频率',2,5,3,'Hz',.5),
      q?C('同类位置',['波峰','波谷']):R('波速',5,10,9,'m/s'),...q?[R('间隔数',1,3,2,'个')]:[]],([t,k,j,n])=>{
    const w=q?k:j/k,d=q?t/100:t*j/1000,Y=x=>104-29*cos(360*(x-d)/w),s=d+(q&&j?w/2:0),m=q?n:1,
      a=20+s*20,b=a+m*w*20;
    return [skyBoard(q?'横轴 · 每格 1 m':'频率 '+k+' Hz','λ = '+fmt(w)+' m')+
      rect(15,41,330,117,marine,1)+frame(20,49,320,106,16,2,'#cae9ee40')+line(20,104,340,104,slate,1.5)+
      drawTrace(20,320,v=>Y(16*v),beamBlue,240)+line(a,56,b,56,beamGold,2)+
      repeat(m+1,i=>{const x=a+i*w*20;return line(x,56,x,Y(s+i*w),beamGold,1.6,'4 3')+dot(x,Y(s+i*w),4,beamGold)})+
      (q?words(242,151,'横跨 '+fmt(m*w)+' m',148,ice,13):
        line(180,68,180,140,pistachio,1,'5 4')+lit(180,Y(8),5,pistachio)+words(252,151,'波速 '+j+' m/s',125,ice,13))+
      litTrack(0,t,0,100),
      q?'平移 '+fmt(d)+' m。从第一个'+(j?'波谷':'波峰')+'到第 '+(n+1)+' 个，横跨 '+fmt(n*w)+' m，有 '+n+' 个间隔。每段 '+fmt(w)+' m。':
        '经过 '+t+' ms，波形前进 '+fmt(d,3)+' m，标记绳结只上下振动。波速 '+j+' m/s ÷ 频率 '+k+' Hz，波长约 '+fmt(w)+' m。'];
  },q?'核对间隔数':'核对波速公式'];
  register([
    ["physics.eight-upper-sound-track-a-propagating-disturbance-without-moving-all-medium","跟踪波动到达的先后，与介质整体搬移分开","相邻区域可以先后变密。已知的小振幅模型支持扰动传播，不等于一团空气随声最终流到了远处。","人教版（2022课标） · 八年级上册 · 印刷第33页",'pulse',0],
    ["physics.classify-vibration-events-as-the-source-path-or-receiver-of-a-sound","把声源、传播介质与接收处的振动分在不同位置","页首声波传播说明与图3.1-6依次描述空气疏密变化到达耳道、引起鼓膜振动并形成听觉。题面只用虚构图卡标位置。","北师大版（2022课标修订·郭玉英主编） · 八年级上册 · 印刷第71页",'pulse',1],
    ["physics.sk8u-air-speed","追踪声波到达耳朵时的振动与传播","音叉到人耳的示意图标出空气疏密变化，说明声源振动如何传到接收端。","苏科版（2022年课标修订） · 八年级上册 · 印刷第 15 页",'pulse',2],
    ["physics.suke9-lower-wave-product","把波速、频率和波长对应到同一列数据","波的传播关系式说明波速等于频率与波长的乘积。","苏科版（2022年课标修订） · 九年级下册 · 印刷第 70 页",'wavelength',0],
    ["physics.suke9-lower-wavelength","用相邻波峰间距辨认波长","绳波图把波源的振动次数与空间中的完整波形联系起来。","苏科版（2022年课标修订） · 九年级下册 · 印刷第 69 页",'wavelength',1]
  ],{pulse,wavelength});

  return labs;
})();
