// Local geography studio. Terrain, routes and symbols are illustrative and
// do not trace administrative boundaries. The model never modifies assessed data.
const geography877Labs=(()=>{
  const {labs,lab,range:R,choose:C,ink,jade,teal,mint,blue,sky,ochre,gold,orange,ivory,paper,
    rect,dot,line,path,txt,place,repeat,tap,drag,grip,tree,person,label}=projectLabKit('geography877');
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
  const node=(name,text='',style='')=>{const n=document.createElement(name);n.textContent=text;n.className=style;return n};
  const steps=(n,v,i,lo=1,y=181)=>track(i,v-lo,n-1,35,y,290);
  const brass='#d5a35b',bronze='#9f753b',pine='#153d42',patina='#689b8e',deepGold='#78532a',tea='#ebd5ad',indigo='#3b5085';
  const station=(x,y,active,accent=teal)=>dot(x,y,active?10:7,paper,accent,2.3)+(active?dot(x,y,5,accent):'');
  const zoomArchive=(root,controls,source)=>{
    const box=root.querySelector('.geography877'),stage=box.querySelector('.project-stage'),caption=box.querySelector('.project-legends'),check=box.querySelector('.project-check');
    const rows=[...box.querySelectorAll('.project-row')];
    const read=()=>rows.map(row=>row.querySelector('input')?.valueAsNumber??[...row.querySelectorAll('button')].findIndex(b=>b.getAttribute('aria-pressed')==='true'));
    const details=node('details','','h877-archive'),summary=node('summary','放大图像和对照记录');
    const button=(t,fn)=>{
      const b=node('button',t);b.type='button';b.onclick=fn;return b;
    };
    const still=node('div','','h877-still'),memo=node('p'),note=node('p'),bar=node('div','','h877-tools'),status=node('span');
    let held=null,zoom=1,px=.5,py=.5,shown=false,start=null;
    function crop(){
      const svg=still.firstElementChild;if(!svg)return;
      const w=360/zoom,h=200/zoom;
      px=clamp(px,.5/zoom,1-.5/zoom);py=clamp(py,.5/zoom,1-.5/zoom);
      svg.setAttribute('viewBox',[px*360-w/2,py*200-h/2,w,h].join(' '));
      status.textContent='放大 '+zoom+' 倍';still.classList.toggle('h877-panning',zoom>1);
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
    box.append(node('small','依据 · '+source,'h877-origin'),details);
  };

  const P=(name,min,max,start,unit='',step=1,ms=4500)=>({...R(name,min,max,start,unit,step),ms});
  // Step a single model parameter. Elapsed playback time is independent of
  // the simulation's physical time. Input events use the same path as the sliders.
  const playback=(root,controls)=>{
    const box=root.querySelector('.geography877'),row=box.querySelector('.project-tools');
    const strips=[...row.querySelectorAll('.project-row')],stage=box.querySelector('.project-stage');
    const i=controls.findIndex(c=>c.ms);if(i<0)return;
    const {name,min,max,step,ms}=controls[i],range=strips[i].querySelector('input');
    const bar=node('div','','p877-play'),button=(t,fn)=>{const a=node('button',t);a.type='button';a.onclick=fn;return a};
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
    bar.append(node('span',name+' · 逐步观察'),button('上一步',()=>jog(-1)),go,button('下一步',()=>jog(1)),reset);
    stage.after(bar);
    for(const ev of ['click','pointerdown','keydown','input'])box.addEventListener(ev,e=>{
      if(!bar.contains(e.target)&&(ev!=='input'||e.isTrusted)){
        stop();manual=true;
      }
    },true);
  };
  const register=(table,models)=>{
    for(const [id,title,note,source,kind,...args] of table){
      const [prompt,controls,draw,check='核对地理依据']=models[kind](...args);
      if(labs[id])throw Error('Duplicate R877 model '+id);
      lab(id,title,'geography-877-'+kind+'-'+id.slice(10),'教学示意，非实测。'+prompt,controls,check,(values,shown)=>{
        const [art,summary,explain='']=draw(values,shown);
        return [art,summary,explain+note];
      });
      const run=labs[id].run;
      labs[id].run=(root,result,id)=>{run(root,result,id);playback(root,controls);zoomArchive(root,controls,source)};
    }
  };
  const panel=(x,y,w,h,c=paper,s='#abc4ce')=>rect(x+1.4,y+2.1,w,h,'#14324a19',6)+rect(x,y,w,h,c,6,s,.9);
  const trace=(xs,ys,tone=teal,weight=2.7,dash='')=>repeat(xs.length-1,j=>line(xs[j],ys[j],xs[j+1],ys[j+1],tone,weight,dash));
  const slider=(i,n,min,max,x=29,y=180,w=302)=>track(i,n-min,max-min,x,y,w);
  const detail=(x,y,w,h,art,scale=1,u=0,v=0)=>'<svg x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" style="width:'+w+'px;height:'+h+'px;overflow:hidden;border-radius:0" viewBox="'+[u-w/scale/2,v-h/scale/2,w/scale,h/scale].join(' ')+'" overflow="hidden">'+art+'</svg>';

  const medium='#b4d9ae',river='#2783ad',spruce='#386851',ridge='#8a593a',dune='#ce945a',hay='#eacf89',golden='#f5cb66',meadow='#a8cc80';
  const banner=(a,b,c=forest)=>tag(103,19,a,190,c,paper)+tag(275,19,b,145,ivory,earth);
  const strip=(x,y,w,name,k,hit,value)=>tap(k,value,rect(x+1,y-14,w-2,20,hit?ocean:paper,5)+words(x+w/2,y+1,name,w-4,hit?paper:ink,13));
  const shape=(points,c,s='none',w=1)=>path('M'+points.map(q=>q.map(v=>fmt(v,1)).join(' ')).join('L')+'Z',c,s,w);
  const curve=(points,c,w=1.5,dash='')=>'<path d="M'+points.map(q=>q.map(v=>fmt(v,1)).join(' ')).join('L')+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="'+dash+'"/>';
  const series=(n,fn)=>Array.from({length:n},(_,i)=>fn(i));
  const compass=(x,y,a=0,s=1)=>place(x,y,dot(0,0,18,paper,sea,1.3)+path('M0 -17L-6 7L0 3L6 7Z',rose)+path('M0 15L-6 8L0 4L6 8Z',slate),s,a);
  const grove=(x,y,s=1)=>place(x,y,repeat(3,j=>tree(j*10-10,j===1?-5:1,j===1?1:.75)),s);
  const settlement=(x,y,s=1)=>place(x,y,house(-10,0,.85)+house(8,2,.68,teal)+tree(20,3,.63),s);
  const sun=(x,y,s=1)=>place(x,y,dot(0,0,12,sand,orange,1.2)+repeat(10,j=>place(0,0,line(0,-16,0,-19,amber,2),1,j*36)),s);
  const sample=(table,position)=>{
    const q=clamp(position,0,1)*(table.length-1),i=Math.floor(q);
    return table[i]+(q-i)*((table[i+1]??table[i])-table[i]);
  };
  const rises=['#7db6a6','#8dbf96','#9dc889','#bfd28a','#e0cf8e','#ebbc79','#d99363','#be8059','#a2664e','#875b4c'];
  const hue=h=>rises[clamp(Math.round(h),0,9)];
  const reliefName=h=>h<2.5?'低段':h<5.5?'中段':'高段';
  const east=['西','东'],north=['北','南'];
  // Profiles are qualitative, independent drawings. Equal horizontal spans
  // do not represent equal ground distances or real survey transects.
  const transects=[
    [east,'655546 211111 57895','西部高原 中部平原 东部山地','定位东部大分水岭。从分水岭两侧对照径流方向。',
      '西段高于中部，但地表并不处处一样高。|中部较低，东侧邻近山地。|东部山地是分水岭。蓝箭头仅示意水流分向两侧。','divide'],
    [['西北','东南'],'868675 432 111110','山地 河谷出口 华北平原','从北京西北侧向东南观察。俯视图中的谷地逐渐张开，观察哪一端地势较低。',
      '北有燕山，西有太行山余脉。|河流从较窄的山谷进入开阔地带。|向东南连接华北平原。','valley'],
    [east,'878778 644443 211121','第一级 第二级 第三级','从高原面移向低地。对照每一级平台和交界处的高差，辨认水流大势。',
      '西部高原山地是高段。|阶梯交界可能有较大落差，河段落差仍需上下游数据。|地势较低，许多大河向东注入海洋。','downhill'],
    [east,'64756647565 2111221111','黄土高原 华北平原','两处都叫黄土地。观察覆盖层和下游沉积纹理，再比较地面的起伏。',
      '深厚的黄色覆盖层不能单独说明完整形成史。|平坦地带有河流搬运、沉积泥沙的线索。','sediment'],
    [east,'888888 555555 111111','第一级 第二级 第三级','把阶梯积木转为俯视。调转观察方向，试着从低地出发，找最高的平台。',
      '最高平台在西。|中段高度居中。|最低平台在东。模型不能量出真实高差。','blocks'],
    [east,'787788 4564354 121211','青藏高原 高原与盆地 平原丘陵','沿纬线读图。将剖面从东向西倒读，再观察局地反向起伏。',
      '第一阶梯以青藏高原为主。|局部山峰可以高于相邻地点。|由低地向西返回，先经过第三阶梯。','ridge'],
    [north,'79786 21111 4454543','北部山地 恒河平原 德干高原','在印度的南北向示意截线上找最低的一段，翻转方向检验位置关系。',
      '北段有喜马拉雅山地。|平原在两侧较高地形之间。|南段海拔相对平原又升高。','plain'],
    [east,'647567 876 111112','黄土高原 太行山 华北平原','比较黄土高原和华北平原的地势，在图上找出较容易连成大片的低平地。',
      '北方并非处处平坦。|中间的山地不能被平原的照片代表。|连片农田是平原局地的证据。东北也有广阔平原。','fields'],
    [east,'45444 7878 211111','内蒙古高原 大兴安岭 东北平原','以大兴安岭为界，记录山脉两侧的地形区。再切换到天山。',
      '位于大兴安岭西侧。|翻过这段山地，要看起点在哪一侧。|位于大兴安岭东侧。','boundary'],
    [north,'3222 7879 22221','准噶尔盆地 天山 塔里木盆地','用天山分出南北两盆地。',
      '处在天山以北。|两盆地之间横亘高山。|位于天山以南。','boundary'],
    [east,'767 22221 789 2221 767','山地 盆地 山脊 盆地 山地','比较两片绿色区之间的剖面。两处相近高度的地点能否直接相连而不翻山？',
      '起点在山地。|一侧盆地相对低。|中间有较高的山脊阻隔。|另一处低地并非原来的同一片低地。|再次出现山地。','pass'],
    [north,'565454 2112 865687','黄土高原 关中盆地 秦巴山区','从陕北向南，在渭河沿线低地和秦岭之间追踪地势和水系的转换。',
      '北部为高原区。|沿渭河展开，西安位于关中。|向南越过秦岭，进入长江流域。','basins'],
    [east,'88787687 643 2122211','川西高地 过渡段 盆地内部','沿北纬 30° 的四川东西剖面，比较两端高度。要核实气温差，还需哪些地点资料？',
      '资料西段多在 3000 m 以上。|高度落差不能直接当作温度读数。|资料东段多在 1000 m 以下。需两地同一时段的气温和海拔。','stations'],
    [east,'67665 22 4434 1111','云贵高原 谷地 丘陵 沿江平原','从南方西部高原到东部沿江低地。寻找途中先降后升的部分，再比较两端。',
      '起点较高。|局部低谷比后面的丘陵低。|局地隆起没有改变两端高差。|终点地势总体比高原低。','local'],
    [east,'778787 454643 121111','高原面 较低平台 东部低地','把色带与同一位置的剖面对齐。切换平滑与原始起伏，辨别局部峰谷和大范围格局。',
      '第一阶梯高。|第二阶梯的个别峰不是另一级大阶梯。|东部低地较低。','smooth'],
    [north,'878 2332 878 2222 898','阿尔泰山 准噶尔盆地 天山 塔里木盆地 昆仑山','从北到南越过天山，点下方地名在相邻山地和盆地之间跳转。',
      '北侧山地。|北邻阿尔泰山，南邻天山。|中部山地分开两个盆地。|在天山以南，昆仑山以北。|南侧山地。','boundary']
  ];

  const scan=()=>P('沿线位置',0,100,40,'%',1,6200);
  const project=(i,reverse,tilt,avg=0)=>{
    const [axis,code,labels,,notes,theme]=transects[i],groups=code.split(' '),raw=groups.join('').split('').map(Number),n=raw.length,guide=notes.split('|'),names=labels.split(' ');
    const rank=x=>reverse?1-x:x,scale=56,X=(x,z=0)=>tilt?41+295*x-23*z:20+320*x;
    const points=avg?raw.map((h,i)=>sum([-2,-1,0,1,2].map(j=>raw[clamp(i+j,0,n-1)]))/5):raw;
    const layer=(p,z=0)=>{
      const u=rank(p),v=theme==='blocks'?raw[Math.min(n-1,Math.floor(n*u))]:sample(points,clamp((u*n-.5)/(n-1),0,1));
      return theme==='blocks'?v:clamp(v+z*(.68*sin(1866*u+144*z)+.64*cos(u*818)),.3,9);
    };
    const Y=(p,z=0)=>fmt(tilt?137-z*45-scale*layer(p,z)/9:145-scale*layer(p)/9,1);
    const xy=(x,z)=>[X(x,z),tilt?Y(x,z):74-35*z];
    const strata=new Map(),addFace=(k,points)=>{
      const face='M'+points.map(q=>q.map(v=>fmt(v,1)).join(' ')).join('L')+'Z';
      strata.set(k,(strata.get(k)||'')+face);
    };
    const cols=2*n;
    for(let row=5;row>=0;row--)for(let j=0;j<cols;j++){
      const a=j/cols,b=(j+1)/cols,u=row/6,v=(row+1)/6,h=layer((a+b)/2,(u+v)/2);
      addFace(hue(h),[xy(a,u),xy(a,v),xy(b,v),xy(b,u)]);
    }
    let base=board('#edf4ea')+(tilt?cloud(277,53,.76)+cloud(73,62,.6):'');
    for(const [tone,d]of strata)base+=path(d,tone,tone,.7);
    const y0=148,edge=series(cols+1,j=>[X(j/cols),Y(j/cols)]);
    base+=shape(edge.concat([[X(1),y0],[X(0),y0]]),tea,'#977857',.6);
    for(let j=0;j<cols;j++){
      const a=j/cols,b=(j+1)/cols,c=hue(layer((a+b)/2)),w=X(b)-X(a);
      base+=shape([edge[j],edge[j+1],[X(b),y0],[X(a),y0]],c,c,.7);
      if(theme==='sediment')base+=repeat(rank(a)<.5?3:2,k=>line(X(a),146-k*2,X(b),146-k*2,earth,.55));
    }
    if(tilt)base+=shape([xy(0,1),xy(0,0),[X(0),148],[X(0,1),102]],rock,ridge,.5);
    base+=curve(edge,night,1.8);
    if(!tilt)base+=line(X(0),74,X(1),74,night,1.8);
    const p=x=>X(rank(x)),y=x=>Y(rank(x));
    if(theme==='divide')base+=arrow(p(.87),y(.87)-4,p(.61),y(.61)-5,river,2.4)+arrow(p(.87),y(.87)-4,p(1),y(1)-6,river,2.4);
    if(theme==='valley'||theme==='downhill')base+=theme==='valley'?arrow(p(.35),y(.35)-6,p(.64),y(.64)-6,river,2.4):arrow(p(.274),y(.274)-6,p(.415),y(.415)-4,river,2.4)+arrow(p(.57),y(.57)-8,p(.73),y(.73)-7,river,2.4);
    if(theme==='valley'&&!tilt)base+=shape([[p(.23),57],[p(1),41],[p(1),71]],'#a7cc8ab5')+curve(series(23,j=>[p(j/22),57+4*sin(700*j/22)]),river,3);
    if(theme==='stations')base+=repeat(2,j=>{const t=j?.86:.14;return house(p(t),y(t),.49,j?clay:forest)});
    if(theme==='basins'||theme==='plain')base+=dot(p(.455),y(.455),5,river,paper,1.4)+(tilt?'':line(p(.455),39,p(.455),73,river,3.7));
    if(theme==='fields')base+=repeat(4,j=>{const t=.73+j*.073;return settlement(p(t),y(t),.36)});
    let pos=0;
    const sections=groups.map((g,i)=>{
      const a=pos/n;pos+=g.length;
      return {a,b:pos/n,name:names[i],memo:guide[i]};
    });
    if(theme==='boundary'||theme==='pass')for(const {a,b} of sections){
      const x=(a+b)/2;
      if(layer(rank(x))>5)base+=peak(p(x),y(x)+1,.29,rock);
    }
    return t=>{
      const s=t/100,u=rank(s),at=sections.findIndex(({b})=>u<b-1e-8),index=at<0?sections.length-1:at,{name,memo}=sections[index];
      const [A,B]=reverse?[...axis].reverse():axis,z=layer(s);
      const text=scale*abs(z-layer(0))/9<3?'与起点高度接近':z<layer(0)?'比起点低':'比起点高';
      const cursor=drag(0,line(X(s),tilt?Y(s)-23:38,X(s),148,rose,1.7,'3 4')+
        pin(X(s),Y(s))+(!tilt?pin(X(s),74):'')+rect(X(s)-10,37,20,113,'#ffffff01'),X(1)/100-X(0)/100);
      const buttons=sections.map(({a,b,name},j)=>strip(X(rank(reverse?b:a))-1,162,X(b)-X(a)+2,name,0,j===index,Math.round(rank((a+b)/2)*100))).join('');
      return [base+banner(A+' → '+B+' · '+t+'%',name+' · '+reliefName(z))+buttons+cursor+track(0,t,100,X(0),185,X(1)-X(0)),
        (tilt?'立体面':'图上方为设色带，下方为剖面')+'。从'+A+'向'+B+'的 '+t+'%，'+name+'，'+text+'。'+memo+(theme==='smooth'?(avg?' 已平滑局部起伏。':' 显示原有起伏。'):'')];
    };
  };
  const cross=i=>{
    const [axis,,,question,,theme]=transects[i],toggle=theme==='smooth'||i===8,variants=series(8,()=>null);
    return [question+' 拖动红点或点地名。绿色较低，棕色较高。为相对高低示意，距离和高度不按比例。',
      [scan(),C('视图',['设色与剖面','立体剖切'],+(i%2===0)),C('方向',i===8?['从第一侧','从另一侧']:axis.map((a,j)=>'从'+a+'出发')),
        ...toggle?[C(i===8?'分界山脉':'细节',i===8?['大兴安岭','天山']:['保留起伏','平滑对照'])]:[]],
      ([t,k,r,s=0])=>{
        const slot=k+2*r+4*s,id=i===8?i+s:i;
        return (variants[slot]??=project(id,r,k,i===8?0:s))(t);
      },'核对方向和地势'];
  };
  register([
    ["geography.australian-relief-zones","对照大分水岭和中部平原排列澳大利亚三大地形区","从东岸向西依次是以大分水岭为代表的东部山地、中部平原和西部高原。大分水岭把东侧流向海洋的河流与西侧水系分开。","人教版（2022年课标修订） · 七年级下册 · 印刷第83页",'cross',0],
    ["geography.beijing-relief","由山地和平原说明北京的自然地理位置","北京位于华北平原西北缘，北面有燕山，西面是太行山余脉，地势由西北向东南降低。沿永定河从山区向城区一带行进，可见河谷逐渐向平原敞开。","鲁教版（五四学制·2022年课标修订） · 七年级下册 · 印刷第37页",'cross',1],
    ["geography.china-three-elevation-steps-profile-and-river-direction","用东西向地形剖面解释中国的地势阶梯","我国地势总体西高东低，呈现三级阶梯特征。西部有高原山地，中部有高原和盆地，东部有较多低山丘陵和平原。地势总体特征可帮助解释许多河流向东流和地势过渡处较大的落差，具体线路要追踪河谷。","人教版（2022年课标修订） · 八年级上册 · 印刷第 25 页",'cross',2],
    ["geography.distinguish-northern-yellow-land-label-from-landform-process","从图文证据区分同称黄土地的高原与平原","黄土高原与华北平原都常被称为黄土地，但地形与形成线索不同。本页说明前者有深厚黄土覆盖，后者与河流携带泥沙在下游堆积有关。共同称呼不能替代具体的地形和物质来源证据，本页也没有给出黄土覆盖层的完整形成史。","人教版（2022年课标修订） · 八年级下册 · 印刷第 14 页",'cross',3],
    ["geography.gded8-upper-model","核对阶梯模型的方向与相对高度","地势模型活动要求把平面图上的阶梯范围转成立体高低关系。","粤教粤人版（2022年课标修订） · 八年级上册 · 印刷第 54 页",'cross',4],
    ["geography.gded8-upper-steps","沿纬线剖面辨认三级阶梯的高低关系","从西向东看，第一阶梯以青藏高原为主，第二阶梯多高原和盆地，第三阶梯多平原和丘陵。阶梯表示大范围的高度变化，剖面经过山地时也会局部升高。","粤教粤人版（2022年课标修订） · 八年级上册 · 印刷第 23 页",'cross',5],
    ["geography.north-south-india-relief","沿南北方向排列印度的山地平原与高原","印度北部有喜马拉雅山地，中部是低平的恒河平原，南部为德干高原等高地。沿一条穿过这三处的南北剖面，地势先降低，再升高，中间的平原最低。","人教版（2022年课标修订） · 七年级下册 · 印刷第39页",'cross',6],
    ["geography.northern-relief-farming","用东西位置说明北方平原和高原分布","北方地区既有辽阔的东北平原、华北平原，也有黄土高原。描述农业条件要说明具体地形区。","粤教粤人版（2022年课标修订） · 八年级下册 · 印刷第 11 页",'cross',7],
    ["geography.range-side-lookup","以山脉为界核对两侧的地形区","大兴安岭东侧为东北平原，西侧为内蒙古高原。天山北侧是准噶尔盆地，南侧是塔里木盆地。按剖面图读地形时，先确认起点在哪一侧，再沿路线依次标出地形区。","人教版（2022年课标修订） · 八年级上册 · 印刷第30页",'cross',8],
    ["geography.read-mountain-and-basin-sequences-from-a-northwest-relief-map","沿读图线辨认西北地形中的山地和盆地","图9.1为西北地区地形图，图例给出海拔色阶，地名显示西部高山与盆地相间。题内截线与高程档位为模拟资料。","人教版（2022年课标修订） · 八年级下册 · 印刷第 78 页",'cross',10],
    ["geography.shaanxi-profile-belts","按南北顺序定位陕西三大地形区","陕西北部是黄土高原，中部的关中盆地沿渭河展开，南部是秦巴山区。由西安向南跨过秦岭进入陕南，沿途从关中低地进入山地，河流水系也由黄河流域转向长江流域。","粤教粤人版（2022年课标修订） · 八年级下册 · 印刷第 81 页",'cross',11],
    ["geography.sichuan-profile","沿北纬三十度剖面读四川东西地势变化","沿纬线绘制的剖面图展现一条线上的地势变化。结合两地海拔与衣着线索，可提出气温差异的问题。","中图版（王民主编，2022年课标修订） · 七年级下册 · 印刷第 70 页",'cross',12],
    ["geography.southern-east-west-relief","沿南方地形图比较东西两段的地势","南方地区地形图标明云贵高原、东南丘陵和沿江平原。","人教版（2022年课标修订） · 八年级下册 · 印刷第48页",'cross',13],
    ["geography.xiang8-upper-west-east-elevation","对照分层设色图与剖面归纳三级阶梯","全国地势示意图与下方剖面从两个角度呈现地表高度由西向东的变化。","湘教版（2022年课标修订） · 八年级上册 · 印刷第 36 页",'cross',14],
    ["geography.xinjiang-relief-bands","借天山作参照整理新疆山地盆地次序","新疆从北向南依次分布阿尔泰山、准噶尔盆地、天山、塔里木盆地和昆仑山。天山横贯中部，从一个盆地越过天山进入另一个盆地，地势会先升高再降低。","粤教粤人版（2022年课标修订） · 八年级下册 · 印刷第 49 页",'cross',15]
  ],{cross});

  // The section on the right uses the same field as the plan view.
  const bumpy=(x,y)=>.8*sin(x*39+y*14)*cos(y*34-x*13);
  const trench=y=>51+9*sin(5*y);
  const terrainHeight=(q,x,y)=>{
    const h=bumpy(x,y);
    if(q===0)return 1.2+5*clamp((abs(x-trench(y))-(7+5*cos(4*y)))/9,0,1)+h;
    if(q===1)return 1.3+5*clamp(Math.max(0,24-x,x-74,27-y)/15,0,1)+h;
    if(q===2){
      const rim=Math.hypot((x-51)/45,(y-49)/40);
      const plains=Math.hypot((x-27)/12,(y-47)/17)<1||Math.hypot((x-73)/6,(y-61)/6)<1;
      return plains?1.2:4+.8*sin(x*29+y*14)+h+3.6*clamp((rim-.8)*2.5,0,1);
    }
    return 1.2+h*.5+6.8*clamp(Math.min((x-32)/25,(82-x)/15),0,1)+3.8*clamp((x-91)/6,0,1);
  };
  const shade=(x,y,w,h,m,n,fill)=>{
    const palette=new Map();
    for(let i=0;i<m;i++)for(let j=0;j<n;j++){
      const color=fill(100*(i+.5)/m,100*(j+.5)/n);
      palette.set(color,(palette.get(color)||'')+'M'+fmt(x+w*i/m)+' '+fmt(y+h*j/n)+'h'+fmt(w/m+.12)+'v'+fmt(h/n+.12)+'h-'+fmt(w/m+.12)+'Z');
    }
    return [...palette].map(([color,d])=>path(d,color,color,.2)).join('');
  };
  const sliceMap=q=>{
    const title=['黄土高原河谷','东北平原','四川盆地','台湾岛东西截线'][q];
    const tasks=[
      '保持蓝色河线同宽，上下拖剖切线，数一数低地包含多少个采样点。低地范围能用来量河道宽度吗？',
      '把剖切线从北侧向南移动。打开山地或河流图层，看平原的位置和松花江经过的方向。',
      '寻找盆地边缘、盆内丘陵和绿地斑块。拖动剖切线经过西侧的成都平原，再向两侧对照。',
      '查找西侧连片低地，再找东侧狭窄河谷。比较低地与聚落图层。切换研究季风时还需降水记录。'
    ];
    const layers=[['地势','河道'],['外围山地','松花江'],['地势','低平区'],['聚落','风向假设']][q];
    const X=x=>12+1.95*x,Y=y=>39+1.2*y,H=(x,y)=>terrainHeight(q,x,y);
    let base=shade(12,39,195,120,50,30,(x,y)=>hue(H(x,y)));

    if(q===1)base+=curve([[X(74),Y(94)],[X(56),Y(76)],[X(43),Y(62)],[X(63),Y(50)],[X(72),Y(35)],[X(94),Y(28)]],river,3);
    return [tasks[q]+' 左图上北下南，右图为同一横线由西向东的剖面，绿色较低。只显示局部大势。',[P('由北向南',0,100,45,'%',1,6100),R('由西向东',0,100,30,'%'),C('专题图层',layers,q===3?0:1)],([y,x,k])=>{
      const h=H(x,y),f=series(21,j=>H(j*5,y)),c=f.filter(z=>z<2.5).length;
      const side=series(51,j=>[224+2.44*j,132-H(2*j,y)*8.3]),v=X(x),u=Y(y);
      let layer=base;
      if(q===0&&k)layer+=curve(series(35,i=>[X(trench(100*i/34)),Y(100*i/34)]),deep,3.2);
      if(q===1)layer+=k?arrow(X(63),Y(50),X(72),Y(35),ocean,2.6)+tag(83,127,'松花江',74,water):repeat(3,j=>tag([49,112,169][j],[89,54,99][j],['大兴安岭','小兴安岭','长白山脉'][j],74,ivory,earth));
      if(q===2&&k)layer+=oval(X(27),Y(47),24,21,'none',paper,2)+oval(X(73),Y(61),13,8,'none',paper,2)+words(X(27),Y(47)+35,'成都平原',65,ink,13);
      if(q===3)layer+=k?repeat(3,j=>arrow(196,61+40*j,143,61+40*j,deep,2.4)):repeat(6,j=>settlement(X([11,28,20,18,8,86][j]),Y(20+13*j),.43));
      const art=board('#edf5e7')+banner(title,reliefName(h)+' · '+layers[k])+layer+
        line(12,u,207,u,night,2.5)+line(v,40,v,158,night,1.2,'4 3')+
        drag(0,pin(v,u)+rect(9,u-9,202,18,'#ffffff01'),1.2,true)+
        panel(215,38,139,123)+frame(224,59,122,73,6,4,fog)+
        shape([[224,137],...side,[346,137]],hay)+curve(side,earth,2.3)+
        repeat(21,j=>dot(224+j*6.1,135,2.3,f[j]<2.5?teal:slate))+
        words(284,53,'低处 '+c+' / 21 点',122,ink,13)+words(227,154,'西',18,ink,13)+words(341,154,'东',18,ink,13)+
        drag(1,pin(224+1.22*x,132-8.3*h)+rect(211+1.22*x,57,26,76,'#ffffff01'),1.22)+
        track(1,x,100,224,181,122)+track(0,y,100,22,181,171);
      return [art,'剖线从北向南 '+y+'%，剖面点由西向东 '+x+'%。'+layers[k]+'图层，当前'+reliefName(h)+'。21 个等距采样点有 '+c+' 个低点。'+
        ['蓝线是符号。低处宽窄有别，不能当作河宽。','西、北、东外围山地较高，松花江流经平原。','盆地内部也有丘陵，绿色低平地并不连成一片。',k?'箭头仅模拟东风，实际研究还需风向和降水。':'低平地便于建设，东侧也有零散聚落。'][q]];
    },'核对平面和剖面'];
  };
  register([
    ["geography.loess-map-valley-road","在黄土高原地形图上分辨河谷低地与沿岸高地","图7.18同时表示黄河、支流与两侧分层设色。","人教版（2022年课标修订） · 八年级下册 · 印刷第27页",'sliceMap',0],
    ["geography.northeast-framing-ranges","在东北地形图上按方位描述平原和外围山地","东北平原西有大兴安岭，北有小兴安岭，东有长白山脉。松花江流经平原，向东北方向汇入黑龙江。读图时先用山脉围出平原的大致范围，再沿河道看水流经过哪里。","粤教粤人版（2022年课标修订） · 八年级下册 · 印刷第 61 页",'sliceMap',1],
    ["geography.read-sichuan-basin-rim-inner-hills-and-discontinuous-plains","从分层设色图判断四川盆地的边缘、内部丘陵和分散平原","四川盆地四周有山地和高原环绕，内部地势相对较低，但仍有大片丘陵。成都平原位于盆地西部，向东可见成片丘陵和山岭。盆地描述的是四周与内部的相对高低关系。","粤教粤人版（2022年课标修订） · 八年级下册 · 印刷第71页",'sliceMap',2],
    ["geography.taiwan-relief-rainfall-and-western-settlement-pattern","用台湾岛东西地形剖面解释生产和聚居差异","台湾岛西部平原较广，便于耕作、修路和城市发展，人口较密集。中部偏东山地较多，东部一些地势较低的河谷也有农田和聚落。","人教版（2022年课标修订） · 八年级下册 · 印刷第 69 页",'sliceMap',3]
  ],{sliceMap});

  const hillSheet=(x=12,y=39,w=210,h=118)=>rect(x,y,w,h,'#efeaca',7)+
    shape([[x,y+h],[x,y+h*.23],[x+w*.24,y+h*.42],[x+w*.51,y+h*.27],[x+w*.77,y+h*.49],[x+w,y+h*.29],[x+w,y+h]],medium)+
    shape([[x,y+h],[x,y+h*.46],[x+w*.31,y+h*.56],[x+w*.6,y+h*.44],[x+w*.81,y+h*.68],[x+w,y+h*.47],[x+w,y+h]],'#cde2ac')+
    frame(x+2,y+2,w-4,h-4,10,6,'#73856828');
  const badge=(x,y,k,c=deep)=>k===0?dot(x,y,5,c,paper,1.4):k===1?dot(x,y,8,paper,c,2)+dot(x,y,3,c):
    k===2?place(x,y,path('M0 -7L7 6H-7Z',c,paper,1)):k===3?rect(x-5,y-5,11,11,c,1,paper,1):dot(x,y,9,paper,c,1.5)+dot(x,y,5,'none',c,1.5);
  const rail=(x,y,u,v)=>line(x,y,u,v,night,5.3)+line(x,y,u,v,paper,2.8,'8 6');
  const border=(x,y,u,v,c=plum)=>line(x,y,u,v,c,2.2,'9 4 2 4');
  const residential=(x,y)=>rect(x-22,y-16,44,32,peach,2,clay,1)+repeat(6,i=>rect(x-19+13*(i%3),y-13+14*(i>2),10,11,'#cf886d',1));
  const lensTask=[
    ['换到街区详图，观察城市符号怎样变化。查山峰旁的数字和湖泊所涂范围。',['小比例尺','街区详图']],
    ['两种圆点外形相似。换到本图专用图例，核对内部记号和注记。',['常用图例','专题图例']],
    ['三处蓝三角代表同一类设施。查哪一处是柳岸站，还缺什么？',['不显示站名','显示站名']],
    ['同一条铁路与附近河道都经过小城。切换为同色，观察线型能否保留区别。',['彩色图','同色印刷']],
    ['对照断续蓝线和黑白相间的线路。切换到简化画法时，哪些要素会混淆？',['原线型','去掉虚线']],
    ['同一块绿色可按政区或地势着色。切换图例，检验能否从一种图直接推出另一种结论。',['区域色块','地势色带']]
  ];
  const inspect=q=>[lensTask[q][0]+' 点地图上的符号，或移动镜头沿三个观察点放大。仅以本图约定为准。',
    [P('镜头进度',0,100,50,'%'),C('图面',lensTask[q][1],+(q===2)),C('镜头',['近看','看周围'])],([t,k,z])=>{
      const X=[47,113,185],Y=[[76,114,66],[70,115,80],[112,66,110],[120,96,69],[80,113,89],[101,73,112]][q];
      const x=sample(X,t/100),y=sample(Y,t/100),j=Math.round(t/50),near=abs(t-50*j)<12;
      let map=hillSheet(),keys=[],help='';
      if(q===0){
        map+=badge(X[0],Y[0],2,night)+words(49,65,'1830',54,ink,11)+(k?residential(113,114):badge(113,114,0))+
          oval(185,66,23,14,water,river,1.7);
        keys=['山峰 1830 m',k?'街区范围':'城市位置','湖泊范围'];
        help='点状标记突出位置，色块表示范围。同一座城市在不同尺度下画法不同。';
      }else if(q===1){
        map+=border(76,40,142,155)+repeat(3,i=>badge(X[i],Y[i],i===0?1:i===1?4:0,night));
        keys=k?['客运枢纽','换乘站','停靠点']:['中心城市','行政中心','其他城市'];
        help=k?'专题图按交通职能分类，须读本图说明。':'双圈、圈加点和单点在这份示例图中不同。';
      }else if(q===2){
        map+=rail(14,135,113,66)+rail(113,66,219,131)+badge(163,81,3,forest)+badge(30,70,3,forest);
        const names=['青石','柳岸','南桥'];
        map+=repeat(3,i=>badge(X[i],Y[i],2,blue)+(k?words(X[i],Y[i]-12,names[i],42,night,12):''));
        keys=names.map(a=>k?a+'站':'车站');
        help=k?'蓝三角加注记可确定站名，绿方块是公园。':'同类符号只能认出车站，尚不知站名。';
      }else if(q===3){
        map+=curve([[16,137],[47,120],[113,96],[139,55],[185,48]],k?night:river,3)+rail(16,145,113,96)+rail(113,96,216,57)+badge(113,96,1,rose);
        keys=['河道','城区','铁路'];help='黑白相间线代表铁路，连续细线表示河道。';
      }else if(q===4){
        map+=line(16,101,91,50,river,3)+line(67,154,166,65,river,3,k?'':'8 6')+rail(122,155,222,50);
        keys=['常年河',k?'实线待核':'时令河','铁路'];help=k?'蓝线同为实线，原有的时令信息丢失。':'时令河为断续蓝线，铁路为黑白相间线。';
      }else{
        map=k?hillSheet()+shape([[12,39],[222,39],[222,80],[149,71],[87,78],[12,65]],dune):
          rect(12,39,210,118,peach)+rect(12,39,101,118,medium,0)+border(113,39,113,157);
        map+=badge(47,101,4,night)+badge(185,112,0,night);
        keys=k?['低地 · 双圈','色带过渡','低地 · 点']:['甲区中心','区域边界','乙区城市'];
        help=k?'绿色标低地，双圈表示中心。':'绿与橙仅分区，不能表示海拔。';
      }
      const target=near?keys[j]:'两点之间';
      return [board(ice)+banner('放大镜 · '+t+'%',target)+map+
        repeat(3,i=>tap(0,50*i,dot(X[i],Y[i],17,'#ffffff01')))+
        drag(0,dot(x,y,17,'none',paper,4)+dot(x,y,17,'none',rose,2)+line(x+12,y+12,x+21,y+21,rose,5)+dot(x,y,17,'#ffffff01'),1.38)+
        panel(232,39,116,118)+detail(235,42,110,86,map.replace(/<text[^>]*>[^<]*<\/text>/g,''),z?1.4:2.6,x,y)+words(289,147,z?'1.4 倍':'2.6 倍',108,deep,14)+
        track(0,t,100,29,181,302),
        '取景 '+t+'%，'+lensTask[q][1][k]+'，'+(z?'1.4':'2.6')+' 倍。'+(near?'此处为'+target+'。':'靠近第 '+(j+1)+' 处标志。')+help];
    },'核对符号和注记'];
  register([
    ["geography.atlas-legend","用本册图例区分点状线状和面状要素","小比例尺地图常用点表示山峰或城市的位置，用线表示河道和界线，用面表示湖泊和地形区的范围。同一城市在全国图上可以用点表示，在城市详图上则可画出街区范围。","中华中图版（五四学制·2022年课标修订） · 七年级上册 · 印刷第36页",'inspect',0],
    ["geography.atlas-legend-readback","查常用图例时同时核对形状、线型和注记","图例说明地图符号的含义。相似的点状、线状图例要比较细部，同一对象在不同地图上的符号应以当图说明为准。","粤教粤人版（2022年课标修订） · 八年级下册 · 印刷第 131 页",'inspect',1],
    ["geography.gded7-upper-legend","对照图例与注记找出车站","图例一栏说明地图中符号、线条和文字能表达不同信息。","鲁教版（五四学制·2022年课标修订） · 七年级下册 · 印刷第44页",'inspect',2],
    ["geography.gded8-upper-legend","按图例选择表示地点与线路的符号","常用地图图例附录把不同地理要素和相应符号逐项并列。","粤教粤人版（2022年课标修订） · 八年级上册 · 印刷第 133 页",'inspect',3],
    ["geography.legend-symbol-matching","按图例区分河流符号和交通线符号","附录将常年河、时令河、铁路和公路等符号放在同一表里。","人教版（2022年课标修订） · 八年级下册 · 印刷第111页",'inspect',4],
    ["geography.map-key-two-sheets","用常用地图图例核对政区图与地形图的不同符号","读卷末地图时，先在图例里查点、线、面各表示什么。政区界线与海拔色带含义不同，同一种颜色也不能跨图直接套用。","人教版（2022年课标修订） · 八年级上册 · 印刷第124页",'inspect',5]
  ],{inspect});

  const borough=q=>[[
    '在街区模型上从西向东移动。比较两份相隔五年的图，实线表示该年已建，虚线表示设想。点击图层隐藏或显示设想。',
    '本图模拟北京功能布局的读法。移动观察点，区分绿色生态涵养区与圈出的副中心示意。对照规划目标与现状记录。',
    '沿长江一段模拟走廊观察。蓝线为河道，紫色虚线为行政界，浅绿为城市群。收起通道线看范围是否仍越界。',
    '点划线是市界，绿色为生态功能区，粗线为发展轴。移动村址，比较它是否位于生态区、哪一侧、离轴线远近。'
  ][q],[P('位置',0,100,q===1?72:54,'%'),q===3?R('由北至南',0,100,60,'%'):
      C(q===2?'线路':'资料',q===0?['第 1 年','第 6 年']:q===1?['规划图','现况摘录']:['通道隐藏','显示通道'],+(q===2)),
    C('叠加',q===0?['只看建成','含规划']:q===1?['区域','区域与点']:['只看范围','显示市界'],1)],([t,k,h])=>{
      const x=21+3.15*t,y=q===3?48+k:yRoad(x),v=q===0?(k?223:148):0;
      function yRoad(a){return 124-.16*a}
      const zone=q===1?[[14,39],[183,39],[166,64],[86,126],[53,156],[14,156]]:
        q===2?[[79,87],[178,63],[276,48],[301,111],[195,143],[91,153]]:
        [[14,39],[324,39],[270,105],[166,139],[94,144],[14,132]];
      let art=board('#eff3e8')+hillSheet(14,39,332,117),note='',detailText='',layer='';
      if(!q){
        art+=line(21,yRoad(21),v,yRoad(v),deep,5)+
          (h?line(v,yRoad(v),336,yRoad(336),deep,4,'7 7'):'')+badge(v,yRoad(v),1,deep)+
          rect(52,58,56,29,leaf,6,forest)+(k||h?rect(203,118,60,29,k?leaf:paper,6,forest,1.2)+(k?'':line(207,133,259,133,forest,2,'4 4')):'');
        layer=(k?'第 6 年':'第 1 年')+(h?' · 含规划':' · 仅现状');detailText=x<=v?'已建段':h?'设想段':'无现况标记';
        note='模拟现况到进度 '+fmt((v-21)/3.15)+'%。末段仍未列为已建。';
      }else{
        const inside=zone.reduce((j,p,i)=>{
          const [x1,y1]=p,[x2,y2]=zone[(i+1)%zone.length];
          return (y1>y)!==(y2>y)&&x<(x2-x1)*(y-y1)/(y2-y1)+x1?!j:j;
        },false);
        const ecology=q===1&&k;
        if(!ecology)art+=shape(zone,leaf,forest,1.5);
        if(q===1){
          art+=line(166,48,166,149,slate,2)+residential(166,92)+(h&&!k?oval(248,yRoad(248),24,20,'#fff8e7ad',rose,3):'');
          layer=(k?'现况摘录':'规划图')+(h?' · 含点':' · 范围');
          detailText=k?'缺少对应资料':inside?'生态区':h&&abs(x-248)<23?'副中心圈内':'其他区域';
          note=k?'这份现况摘录只标中心街区，未给出规划项目的建成时间。':'规划年限只能帮助确认资料范围。';
        }else{
          const side=abs(x-184)<1?'边界':x<184?'界西':'界东';
          art+=(h?border(184,39,184,155):'')+(q===3||k?line(21,yRoad(21),336,yRoad(336),clay,4):'');
          if(q===2)art+=curve(series(27,i=>[18+i*12.4,yRoad(18+i*12.4)+17+10*sin(36*i)]),river,4)+
            repeat(5,i=>badge(76+53*i,yRoad(76+53*i),1,ink));
          layer=(q===3?'村址':k?'通道开启':'通道关闭')+(h?' · '+side:' · 隐界');
          detailText=(q===2?'城市群':'生态区')+(inside?'内':'外');
          note=q===2?'城市群范围跨过市界。交通线所经地点与范围是两层信息。':'南北位置 '+k+'%，村址与轴线'+(abs(y-yRoad(x))<=4?'接近。':'有间隔。');
        }
      }
      return [art+banner(layer,detailText)+drag(0,line(x,43,x,152,night,1.6,'4 3')+pin(x,y)+dot(x,y,14,'#ffffff01'),3.15)+
        (q===3?drag(1,house(x,y,.53)+dot(x,y-10,10,'#ffffff01'),1,true):'')+track(0,t,100,21,182,315),
        '由西向东 '+t+'%，'+layer+'，'+detailText+'。'+note];
  },'核对年份和图层'];
  const passing=q=>[[
    '横向拖动记录每次跨省界的位置。切换到经过行政中心的支线，比较“越界”和“到达中心”的不同。',
    '按图例区分国界和省界。模拟线路只取省区的先后关系，不表示真实轮廓。切换图层核对经过几条省界。',
    '按旅行记录跨过两道省界。换向后再检查中间是否经过其他省区。图上只示相邻顺序，不推断两端省区是否另有共同边界。',
    '在示意路线的两段之间切换起点方向，点图下区域建立简称记录。图距分别为 4 cm 与 6 cm，改变比例尺求算里程。'
  ][q],[P('行程',0,100,55,'%'),q===0?C('走向',['沿干线','经中心']):C('方向',['顺行','回看']),
    q===3?R('每厘米代表',20,60,30,'km',5):C('标注',q===0?['点符号','叠加省界']:q===1?['保留国界','叠加省界']:['省名','简称'],1)],([t,k,z])=>{
    const p=q&&k?100-t:t,one=q===0,ns=[['甲省','乙省'],['湖南','江西','福建'],['新疆','甘肃','陕西'],['江西','福建','广东']][q],
      ab=q===2?['新','甘','陕']:['赣','闽','粤'],breaks=one?[0,50,100]:[0,20,70,100],
      idx=u=>u<(one?50:20)?0:one||u<70?1:2,ix=idx(p),X=w=>16+3.28*w;
    const count=q&&k?breaks.length-2-ix:ix,show=q>=2||z;
    let a=board(ice)+banner(ns[ix],q===3?'经过 '+fmt(t*z/10)+' km':show?'已跨 '+count+' 次':'省界隐藏');
    a+=repeat(ns.length,j=>{
      const x=X(breaks[j]),w=X(breaks[j+1])-x;
      return rect(x,41,w,101,show?[grass,tea,medium][j]:grass,0)+
        (j&&show?border(x,41,x,142):'')+
        strip(x,158,w,q>1&&z?ab[j]:ns[j],0,ix===j,q&&k?100-(breaks[j]+breaks[j+1])/2:(breaks[j]+breaks[j+1])/2);
    });
    if(one)a+=badge(X(25),71,4,night)+badge(X(75),71,4,night);
    if(q===1)a+=rect(88,45,143,29,ivory,7,slate,1)+line(98,60,141,60,night,3,'9 4 2 4')+words(186,65,'国界图例',75,ink,13);
    if(q===3)a+=repeat(2,j=>words([82,246][j],77,j?'6 cm':'4 cm',92,ink,14))+line(X(40),95,X(40),131,slate,2);
    const curveY=u=>one&&k?116-45*abs(sin(180*u/50)):116;
    a+=curve(series(51,j=>[X(j*2),curveY(j*2)]),earth,3)+
      curve(series(51,j=>{const v=q&&k?100-t*j/50:t*j/50;return [X(v),curveY(v)]}),teal,4)+
      drag(0,pin(X(p),curveY(p))+dot(X(p),curveY(p),15,'#ffffff01'),q&&k?-3.28:3.28);
    return [a+slider(0,t,0,100),t+'% · '+(q&&k?'逆向':'正向')+'，当前 '+ns[ix]+(q>1&&z?'（'+ab[ix]+'）':'')+'。'+
      (show?'已跨省界 '+count+' 次。':'省界隐藏，先恢复线型再数。')+
      (one?(k?'路径经过双圈。':'路径未经过双圈。'):q===1?'图上方只展示国界线型，不在本行程内。':q===2?'中间的甘肃应单独入列。':'图上已走 '+t/10+' cm，按每厘米 '+z+' km 换算约 '+fmt(t*z/10)+' km。')];
  },'核对行程记录'];
  register([
    ["geography.beijing-plan-legend","用图例区分北京现有设施与规划设想","一张图同时表达现状和设想时，要用能区分两者的符号并注明年份。设想不能当作已建成的设施。","晋教版地理（平台教材） · 八年级下册 · 印刷第 3 页",'borough',0],
    ["geography.beijing-zones","用规划图例辨认北京不同功能区及其空间关系","阅读城市空间规划图时，需要把图例中的功能说明同区域位置相对应。规划年限能帮助区分规划意图和现状。","鲁教版（五四学制·2022年课标修订） · 七年级下册 · 印刷第43页",'borough',1],
    ["geography.river-city-corridor","辨认长江沿线城市群和连接通道","相邻城市通过通勤、货运和公共服务形成密切联系，可能跨越行政区界。城市群图上的范围表示哪些地方联系紧密，连接各地的铁路、河道等通道则可以用线表示。","粤教粤人版（2022年课标修订） · 八年级下册 · 印刷第 96 页",'borough',2],
    ["geography.tell-planning-axes-from-functional-zones-and-administrative-lines","把功能区、发展轴与行政线分别标在规划图上","功能区用范围表示某种主要用途或保护任务，发展轴常沿交通走廊等方向串联城镇。一个发展轴可以经过多个功能区，同一功能区也可能跨越市界。读图时要分别核对面和线的图例。","商务星球版（2022年课标修订） · 八年级下册 · 印刷第118页",'borough',3],
    ["geography.point-line-key","分清行政中心点符号和省界线符号","点符号标出行政中心所在位置，线符号表示区域分界。判断前要先查这幅图的图例。","配套湘教版地理图册（平台教材） · 八年级上册 · 印刷第 6 页",'passing',0],
    ["geography.xiang8-upper-map-border-symbols","分辨中国政区图中的国界与省级界线","全国政区图通过图例和不同线型表示多级界线，图上还标注主要城市。","湘教版（2022年课标修订） · 八年级上册 · 印刷第 11 页",'passing',1],
    ["geography.adjacency-chain","沿省区连续路线检查是否跨过中间省区","按线路经过的顺序列出省区，每次跨越省界就更新所在省区。经过中间省区不代表起点和终点直接相邻。","配套粤教粤人版地理图册（平台教材） · 八年级上册 · 印刷第 6 页",'passing',2],
    ["geography.gded8-upper-route","按途经顺序制作省级行政区地图名片","主题活动要求把历史路线与今天的行政区名称及简称对应。","粤教粤人版（2022年课标修订） · 八年级上册 · 印刷第 18 页",'passing',3]
  ],{borough,passing});

  const inline=(points,v)=>{
    const t=clamp(v,0,1)*(points.length-1),i=Math.min(Math.floor(t),points.length-2);
    return points[i].map((a,j)=>a+(t-i)*(points[i+1][j]-a));
  };
  const pump=(x,y)=>rect(x-10,y-11,20,21,paper,3,deep,1.7)+dot(x,y,6,water,deep,1.4)+line(x+3,y-5,x-3,y+5,deep,1.4);
  const aqueduct=q=>[[
    '把调水画成取水、跨流域和配水三环。顺着蓝色干线到调入区后，换用绿色配水线跟踪城镇。只落在同一流域内够吗？',
    '模拟一个月的调水。年设计能力 1200 万 m³，源头本月 80 万 m³，调节末端读数。选择资料类型，比较能否列入本月调入量。',
    '沿管渠看实线、在建线和规划虚线。切换两份不同年份的图，再叠加运行记录。不要由建设状态推断实到水量。'
  ][q],[scan(),C('支路',['北城','南城']),q===1?R('本月末端读数',10,80,66,'万 m³'):C('资料',q===2?['初年图','五年后','运行表']:['只看干线','叠加配水'],1),
    ...q===1?[C('统计依据',['年设计','本月源头','本月受端'],1)]:[]],([t,k,z,d])=>{
      const leg=[[31,94],[99,73],[175,99],[249,k?116:75],[315,k?134:61]],location=inline(leg,t/100),[x,y]=location;
      const status=!q?k?3:z?0:3:q===1?k?2:0:k?z===0?2:1:z?0:1;
      const names=['已建','在建','规划','无线路记录'],read=names[status];
      let art=hillSheet(13,40,334,119)+path('M12 59Q44 44 59 83T27 153H12Z',water)+border(126,42,126,157)+
        curve(leg.slice(0,3),river,5)+arrow(96,74,120,82,deep,2.5);
      for(let i=0;i<2;i++){
        const h=!q?i||!z?3:0:q===1?i?2:0:i?z?1:2:z?0:1,a=leg[2],b=[249,i?116:75],c=[315,i?134:61];
        if(h<3)art+=curve([a,b,c],h===0?forest:h===1?ochre:slate,4,['','3 5','11 6'][h]);
        art+=tap(1,i,settlement(c[0],c[1]+8,.68)+dot(c[0],c[1],18,'#ffffff01')+(k===i?oval(c[0],c[1],25,21,'none',rose,1.6):''));
      }
      art+=pump(31,94)+pump(175,99)+words(73,140,'调出区',80)+words(178,148,'调入区',77);
      const displayed=q===1?['年 1200 万','头 80 万','末 '+z+' 万'][d]:read;
      let message=!q?(status?'缺少明确连通线，不能确认已配水。':'可追至该城，还需调度记录核实实际配水。'):
        q===1?'本月源头 80 万 m³，受端 '+z+' 万 m³。'+(k?'规划支路不使用上述读数。':d===2?'可登记受端读数。':'所选口径和本月受水不同。'):
        (z===2?status===0?'北城有当期送水记录。':'南城在建，未见送水证明。':'建设图不能替代运行记录。');
      if(q===1)art+=bar(234,141,53,z,80,river,fog,8);
      return [board(ice)+art+banner((k?'南城':'北城')+' · '+read,displayed)+
        drag(0,(t>50&&status?dot(x,y,9,paper,slate,1.8)+words(x,y+5,'?',16):pin(x,y))+dot(x,y,16,'#ffffff01'),2.84)+slider(0,t,0,100),
        '追踪至 '+t+'%，'+(t<50?'干线跨区':t===50?'调入枢纽':'受水支路')+'。'+(k?'南城':'北城')+'线'+read+'。'+
        (q===1?'所选 '+displayed+' m³。':q===2?['初年图。','五年后图。','核对运行记录。'][z]:z?'已叠加配水线。':'只看干线。')+message];
  },'核实服务范围'];
  const openRail=()=>['拖动列车沿走廊移动。三段长度依次为 180、120、60 km。切换两期记录，虚线只展示拟建联系。按所选范围测量后，对照允许计入的运营里程。',
    [P('检查里程',0,360,210,'km',5),C('时间',['初期','次期']),C('量取范围',['仅开通','含在建','含规划'],2)],([p,k,z])=>{
      const n=k?300:180,h=z===2?360:z===1?300:n,x=t=>21+t*.88;
      return [board(ice)+banner(k?'次期记录':'初期记录','已开通 '+n+' km')+
        hillSheet(13,41,334,112)+rail(x(0),101,x(n),101)+
        (k?'':line(x(180),101,x(300),101,clay,5,'4 6'))+line(x(300),101,x(360),101,slate,4,'9 7')+
        [0,180,300,360].map(d=>dot(x(d),101,5,paper,ink,1.6)).join('')+
        words(93,63,'运营',98)+words(232,63,k?'运营':'在建',76)+words(312,63,'规划',58)+
        line(x(0),131,x(h),131,teal,5)+line(x(h),123,x(h),139,deep,2)+
        drag(0,dot(x(p),101,10,p<=n?sand:paper,rose,2.2),.88)+track(0,p,360,21,181,316.8),
        '检查 '+p+' km 处，'+(p<=n?'处在运营范围。':p<=300?'在建，不计开通。':'只见规划。')+
        '本期运营 '+n+' km，所选总长 '+h+' km，'+(h===n?'与运营里程一致。':'若全部计入会多 '+(h-n)+' km。')];
  },'核对统计时点'];
  const cropSign=(x,y,q,t)=>place(x,y,
    q===0?t?dot(-7,-3,4,paper,earth)+dot(7,-3,4,paper,earth)+oval(0,1,6,8,earth)+dot(-2,-1,1,paper)+dot(2,-1,1,paper):
      line(0,-7,0,9,forest,2)+repeat(6,i=>place(i%2?-3:3,5-5*Math.floor(i/2),oval(0,0,2.1,4,gold,earth,.7),1,i%2?-39:39)):
    q===1?t?path('M-9 -6Q-4 9 8 -3Q7 8 -3 8Q-11 6 -9 -6Z',gold,earth,1)+path('M-4 -7Q1 2 9 -6Q5 5 -4 0Z',sand,earth,1):
      repeat(3,j=>rect(-4,-11+7*j,8,7,leaf,1,forest,.8))+path('M0 -5Q-15 -15 -8 -4L1 0Z',forest):
      badge(0,0,t?0:3,t?clay:slate));
  const works=(x,y,s=.7)=>place(x,y,path('M-20 8V-9L-7 -4V-10L9 -4V-20H17V8Z',slate,paper,1)+repeat(3,i=>rect(-16+10*i,-2,6,5,ivory,1)),s);
  const symbolPlot=q=>{
    const keys=[['种植','畜牧'],['甘蔗','香蕉'],['铁矿','铜矿']][q];
    const points=[
      [[19,38,0],[23,74,0],[34,58,0],[44,82,1],[63,28,1],[69,60,1],[78,86,0],[87,24,1],[93,61,1]],
      [[9,23,0],[17,70,0],[29,48,1],[38,85,0],[51,15,1],[58,63,1],[77,83,1]],
      [[12,30,0],[15,72,1],[28,56,0],[43,24,1],[62,48,1],[65,85,1],[85,76,0],[87,19,0]]
    ][q];
    return [[
      '左为甲区，右为乙区。移动两区分界，比较麦穗和羊头标记的数量。叠加地形，核对两地的主要活动。',
      '在台湾岛农业局部的模拟图上比较甘蔗与香蕉。图只标部分主要产地。滑动观察框后，未见符号能否证明没有种植？',
      '移动模拟冶炼厂选址。点矿种单独显示相应矿点，读出最近标记的图上距离。能由距离直接证明供货关系吗？'
    ][q],[P(q===0?'分区位置':q===1?'取样中心':'厂址位置',10,90,50,'%'),C('筛选',keys.concat('全部'),2),q===2?R('厂址纵向',0,100,40,'%'):C('底图',['空白','地形'],1)],([v,k,h])=>{
      const X=x=>15+2.13*x,Y=y=>42+1.12*y;
      const list=points.filter(p=>k===2||p[2]===k),count=list.filter(p=>q===1?abs(p[0]-v)<=10:p[0]<v),n=count.filter(p=>p[2]===0).length,m=count.length-n;
      const distances=list.map(([x,y])=>Math.hypot((x-v)*2.13,(y-h)*1.12));
      let art=q===2||!h?panel(13,39,219,119):hillSheet(13,39,219,119)+
        repeat(4,i=>peak(132+i*23,83+24*(i%2),.47,rock));
      if(q===0)art+=rect(14,39,X(v)-14,118,'#e4f7ff50',0)+line(X(v),39,X(v),157,rose,2);
      if(q===1)art+=rect(X(v-10),39,42.6,118,'#f9feba55',1,rose,2);
      if(q===2)art+=repeat(list.length,i=>line(X(v),Y(h),X(list[i][0]),Y(list[i][1]),distances[i]===Math.min(...distances)?rose:slate,1.7,'4 3'));
      art+=list.map(([x,y,t])=>cropSign(X(x),Y(y),q,t)).join('')+
        drag(0,(q===2?works(X(v),Y(h)):pin(X(v),49))+rect(X(v)-10,39,20,118,'#ffffff01'),2.13);
      const names=keys.concat('全部');
      return [board(ice)+banner(q===0?'两区计数':q===1?'主要产地':'厂址与矿点',q===2?'最近 '+fmt(Math.min(...distances)/10)+' 格':(q?'框内 ':'甲区 ')+count.length+' 处')+
        art+repeat(3,i=>tap(1,i,tag(296,55+i*41,names[i],103,k===i?sand:paper)+
          (i===2?'':cropSign(256,54+i*41,q,i))))+slider(0,v,10,90),
        names[k]+'图层，位置 '+v+'%。'+(q===2?'纵向 '+h+'%，距最近标记 '+fmt(Math.min(...distances)/10)+' 格。只比较直线距离，不能确认供货。':
          (h?'已叠加地形。':'空白底图。')+(q?'取样区':'甲区')+'内显示'+keys[0]+n+' 处、'+keys[1]+m+' 处。'+
          (q?'框外或未标处不能据此排除种植。':'乙区显示'+keys[0]+(list.filter(p=>p[2]===0).length-n)+' 处、'+keys[1]+(list.filter(p=>p[2]===1).length-m)+' 处。'))];
    },'核对符号范围'];
  };
  register([
    ["geography.separate-transfer-water-intake-from-distribution-in-a-basin-map","沿调水工程的两个图例分辨流域取水与城镇配水","图8-3-1以不同线型标示引汉济渭的调水工程和输配水工程，正文给出起止流域。","粤教粤人版（2022年课标修订） · 八年级下册 · 印刷第80页",'aqueduct',0],
    ["geography.distinguish-water-transfer-route-status-from-delivered-volume","从调水路线图分清规划线路、输水方向与实际到水量","图上的线路能说明标出的路线和方向。把调水计入某期供水量，要另查该期的运行记录，区分方案、设计能力、源头放水和受水口实测。","人教版（2022年课标修订） · 八年级上册 · 印刷第 68 页",'aqueduct',1],
    ["geography.label-a-water-transfer-line-with-its-map-status-and-edition-date","按调水图线式区分已建线路与规划线路","调水管渠和输气管线的地图常用不同线型区分已建、在建和规划线路。规划箭头用于了解拟联系的地点。判断某地现在能否收到水或天然气，还要核对通水或供气记录。","中图版（王民主编，2022年课标修订） · 七年级下册 · 印刷第8页",'aqueduct',2],
    ["geography.rail-plan-stage","区分高速铁路规划线路和已开通线路","规划图说明线路布局设想，列车时刻表和开通公告记录具体服务。说明交通变化时应保留年份，不能把规划图上的线全部计作已开通里程。","人教版（2022年课标修订） · 八年级上册 · 印刷第103页",'openRail'],
    ["geography.farming-pattern","用农业图例比较两地主要农业活动","农业分布图上的符号代表不同农业活动。认清图例，再用区域内出现的主要符号概括分布。","中图版（王民主编，2022年课标修订） · 七年级下册 · 印刷第 15 页",'symbolPlot',0],
    ["geography.match-product-symbols-to-the-area-that-was-actually-mapped","核对台湾岛农矿产品图的图例和标记范围","图8.46用不同符号表示主要农矿产品，并配有逐项图例，图旁文字另述西部平原的作物。","人教版（2022年课标修订） · 八年级下册 · 印刷第 73 页",'symbolPlot',1],
    ["geography.metal-symbols","分类读金属矿产符号并对照工业布局","一张图中常有多种金属矿产。先按矿种分组，再与工业分布图对照，能提出关于原料联系的问题。","鲁教版（五四学制·2022年课标修订） · 七年级下册 · 印刷第26页",'symbolPlot',2]
  ],{aqueduct,openRail,symbolPlot});

  const season=()=>['两条模拟河流使用不同图例。选择月份逐格查看水量记录，或只看所选月份的快照。比较连续记录后判断一次有水能说明什么。',
    [P('月份',1,12,6,'月',1,9000),C('水道',['甲','乙'],1),C('记录跨度',['单月','全年'],1)],([t,k,h])=>{
      const a=[3,2,2,3,4,6,7,6,5,4,3,3],b=[0,0,0,0,1,3,6,4,2,1,0,0],s=k?b:a;
      return [board(ice)+banner(label(k)+'道 · '+t+' 月',s[t-1]?'有水':'断流')+hillSheet(12,41,337,59)+
        repeat(2,i=>{
          const active=(i?b:a)[t-1],points=series(27,j=>[21+j*12,57+i*27+7*sin(j*36)]);
          return tap(1,i,curve(points,active?river:rock,(k===i?3.5:2.2)+(active?active*.37:0),i?'8 6':'')+words(31,60+i*27,label(i),20));
        })+repeat(12,i=>{
          const x=29+27.4*i,both=h||i===t-1;
          return tap(0,i+1,rect(x-11,106,22,54,i+1===t?sand:paper,3)+
            (both?rect(x-6,142-5*s[i],12,1+5*s[i],river,2):dot(x,124,2,sea))+words(x,157,i+1,20,ink,12));
        })+track(0,t-1,11,29,181,301.4),
        t+' 月，'+label(k)+'道'+(s[t-1]?'有水':'断流')+'。'+(h?'本年 '+s.filter(Boolean).length+' 个月有水，长期特点还要对照更多年份。':'快照不能判定全年。')+'甲用常年河实线，乙用时令河虚线。'];
  },'核对水体图例'];
  const monitors=()=>['一张模拟监测图按停产、在产未超、在产超标着色。改变停产数，保持红点数不变。比较用全部企业和用在产读数作分母的差别。',
    [P('停产',0,7,3,'处'),R('在产超标',1,5,2,'处'),C('分母',['所有点','在产有读数'],1)],([n,r,k])=>{
      const alive=12-n,v=k?alive:12;
      return [board(ice)+banner('红 '+r+' · 绿 '+(alive-r)+' · 灰 '+n,fmt(100*r/v)+'%')+hillSheet()+
        repeat(12,i=>{const x=40+i%4*49,y=58+38*Math.floor(i/4);
          return fade(k&&i>=alive?.46:1,works(x,y,.85)+dot(x+12,y+5,7,i<r?rose:i>=alive?slate:jade,paper,1.65));
        })+tag(291,58,'分母 '+v,100)+
        tag(291,100,r+' ÷ '+v,100)+bar(244,135,94,r,v,rose)+steps(8,n,0,0),
        '灰点 '+n+' 处停产。当前 '+r+' ÷ '+v+' ≈ '+fmt(100*r/v)+'%。'+
        (k?'已排除停产点。':'所选分母含全部点。')+'在产有记录的 '+alive+' 处中，超标占 '+fmt(100*r/alive)+'%。'];
  },'复核分母'];
  register([
    ["geography.read-perennial-and-intermittent-water-symbols-without-inferring-todays-flow","用图例区分常年和时令水体","时令河只在一年中的某些时段有水流动，例如雨季或集中融雪的季节。常年河一般全年有水流动。地图符号反映长期水文特点，雨后一次见到流水还无法确定河流全年都有水。","人教版（2022年课标修订） · 七年级上册 · 学生书印刷第30页，国家平台第35图",'season'],
    ["geography.separate-monitoring-status-from-a-measured-environmental-value","按监测图例区分停产、未超标和超标","监测图上的颜色由图例规定。灰色若表示停产，就不能算作监测合格。统计在产且有读数的企业时，6处未超标、2处超标，超标占比为2÷8＝25%。","人教版（2022年课标修订） · 七年级上册 · 学生书印刷第39页，国家平台第44图",'monitors']
  ],{season,monitors});

  const depot=(x,y,s=.7)=>place(x,y,rect(-19,-17,38,18,ivory,2,earth,1.3)+rect(-7,-12,14,13,ocean,1)+path('M-22 -16L0 -31L22 -16Z',clay)+dot(0,-19,5,paper,earth,1)+line(0,-19,3,-17,ocean,1)+line(0,-19,0,-22,ocean,1),s);
  const parcel=(x,y,s=1,c=amber)=>place(x,y,rect(-9,-8,18,16,c,1,earth,1)+line(0,-7,0,7,paper,2)+path('M-9 -8L-4 -12H13L9 -8Z',tea)+path('M9 8L13 4V-12L9 -8Z',earth),s);
  const lorry=(x,y,s=.8)=>place(x,y,rect(-22,-21,28,18,teal,2,night,1)+path('M6 -18H16L23 -11V-3H6Z',amber,earth)+rect(9,-15,7,6,ice,1)+dot(-12,-3,4,night)+dot(15,-3,4,night)+line(-15,-12,0,-12,paper,2.2),s);
  const locomotive=(x,y,s=.8,left=false)=>place(x,y,'<g transform="scale('+(left?-1:1)+' 1)">'+path('M-28 -21H14Q24 -19 30 -4L24 -2H-28Z',ivory,night,1.6)+
    path('M11 -18H16L24 -10H11Z',ocean)+repeat(4,i=>rect(-25+9*i,-17,7,6,deep,1))+line(-26,-7,24,-7,clay,2.6)+dot(-18,-3,3,night)+dot(19,-3,3,night)+'</g>',s);
  const vessel=(x,y,s=1)=>place(x,y,path('M-28 -12H30L18 0H-18Z',navy,slate)+rect(-16,-26,10,14,ivory,2,slate,1)+
    rect(-18,-24,14,5,deep,1)+repeat(3,i=>rect(-3+8*i,-21,8,9,[clay,sand,teal][i],1,paper,.5))+
    curve(series(13,i=>[i*6-36,2+sin(90*i)*2]),river,2),s);
  const airplane=(x,y,s=.74,a=0)=>place(x,y,path('M-27 -3H-9L-18 -23H-10L7 -3H22Q35 0 22 4H7L-10 23H-18L-9 4H-27L-34 10H-38L-35 1L-38 -10H-34Z',ivory,deep,1.5)+rect(10,-2,11,4,teal,1),s,a);
  const seas=(x,y,w,h)=>rect(x,y,w,h,water,0)+repeat(5,j=>curve(series(23,i=>[x+6+(w-12)*i/22,y+7+(h-14)*j/4+2*sin(i*102)]),'#e7fbff',1.5));
  const timeOf=t=>Math.floor(t/60)+':'+String(t%60).padStart(2,'0');
  const flight=()=>['同一时区、当天转机。图上两段航线都存在。调第一段抵达时间，点第二段起飞班次，再按本次要求核算转机间隔。',[P('到达时刻比 10 时晚',0,120,40,'分钟',5),C('乙地起飞',['12:00','13:00','14:00'],1),R('所需间隔',60,150,120,'分钟',15)],([t,k,n])=>{
    const gap=120+60*k-t,left=gap-n,x=t=>30+1.2*t;
    return [board(ice)+banner('抵达 '+timeOf(600+t),'可用 '+gap+' 分钟')+
      curve(series(31,i=>[30+i*10,97-40*abs(sin(i*12))]),teal,2.5,'5 3')+
      repeat(3,j=>station(30+j*150,97,true)+words(30+j*150,120,label(j),35))+airplane(107,56,.58)+airplane(256,56,.58)+
      line(30,141,330,141,slate,2.5)+rect(x(t),135,Math.min(n,250-t)*1.2,12,left>=0?teal:orange,2)+
      repeat(3,j=>tap(1,j,dot(x(120+60*j),141,j===k?8:5,j===k?sand:paper,earth,1.4)+dot(x(120+60*j),141,15,'#ffffff01')))+
      drag(0,line(x(t),126,x(t),154,rose,3)+pin(x(t),136),1.2)+track(0,t,120,29,181,302),
      '第一段到达 '+timeOf(600+t)+'，第二段起飞 '+timeOf(720+60*k)+'。可用 '+gap+' 分钟，需要 '+n+' 分钟。'+
      (left>=0?'满足模拟条件，余 '+left+' 分钟。':'还差 '+(-left)+' 分钟。')+'最早应选 '+timeOf(600+t+n)+' 或之后的班次。'];
  },'核对中转条件'];
  const trackTrip=q=>[q?'青藏铁路沿途示意。两处景物为假设的观察点，方块是模拟车站。点景点或沿轨道拖动车辆，返程时重看先后。':
      '四座城市在同一条高铁线上。圆环是本班停站，空点表示通过。点站名，切换行进方向和车次，找出下一停站。',
    [P('行程比例',0,100,34,'%'),C('行进方向',q?['向拉萨','向西宁']:['向南','向北']),C('信息',q?['线路略图','模拟停靠表']:['站站停','越过乙','越过丙'],1)],
    ([t,k,d])=>{
      const list=q?['西宁','湖泊','山峰','拉萨']:['甲','乙','丙','丁'],ps=[0,33,67,100],v=k?100-t:t,X=p=>32+2.96*p;
      const stops=q?[0,100]:ps.filter((p,i)=>!d||i!==d),next=(k?[...stops].reverse():stops).find(p=>k?p<v:p>v);
      const after=ps.filter(p=>k?p>=v:p<=v),j=ps.indexOf(k?after[0]:after.at(-1));
      return [board(ice)+banner((k?list[3]:list[0])+' → '+(k?list[0]:list[3]),q&&!d?'停站未知':next===undefined?'已到终点':'下站 '+list[ps.indexOf(next)])+
        hillSheet(15,40,330,91)+(q?oval(128,72,36,18,water,river,2)+peak(235,90,.73):repeat(4,i=>settlement(X(ps[i]),79,.67)))+
        rail(32,109,328,109)+repeat(4,i=>{
          const x=X(ps[i]),can=stops.includes(ps[i]);
          return tap(0,k?100-ps[i]:ps[i],(!q||d&&can?station(x,109,can):dot(x,109,4,slate))+
            rect(x-31,132,62,28,i===j?sand:paper,7)+words(x,151,list[i],57));
        })+drag(0,locomotive(X(v),104,.83,k),k?-2.96:2.96)+slider(0,t,0,100),
        '行程 '+t+'%，从'+(k?list[3]:list[0])+'出发，已抵或经过'+list[j]+'。'+(q?(k?'山峰先、湖泊后。':'湖泊先、山峰后。')+
         (d?'模拟表只列两端停靠，景物不是停站证据。':'线路图只能确认沿途相对位置。'):(d?'该班越过'+list[d]+'。':'该班各站均停。')+
          (next===undefined?'已到终点。':'前方下一停站为'+list[ps.indexOf(next)]+'。'))];
  },'核对行经和停站'];
  const customs=q=>[q?'新疆口岸模拟图，紫色点划线表示国境的局部符号。切换运行记录，沿铁路核对实际通过的口岸。路线不表示地理坐标。':
    '中国内陆经口岸到欧洲市场的班列示意。改变口岸作业时长，播放同一批货物的全程。线路资料能否单独证明实际成交？',
    [P(q?'跟踪进度':'运输时钟',0,q?100:16,q?30:6,q?'%':'天',q?1:.25,7000),
      q?C('路线',['北口岸','南口岸']):R('口岸用时',1,4,2,'天'),C('资料',['仅线路','运行记录'],1)],([t,k,d])=>{
    const wait=q?0:k,p=q?t:t<=4?t*12.5:t<4+wait?50:50+Math.min(8,t-4-wait)*6.25,
      route=i=>[[35,109],[105,102],[178,q?i?134:65:86],[249,99],[324,109]],active=route(k),[x,y]=inline(active,p/100);
    let m=hillSheet(13,42,334,116)+border(178,44,178,157)+works(35,104)+settlement(321,101,.73);
    for(let i=0;i<=(q?1:0);i++){
      const pts=route(i);
      m+=curve(pts,d&&(!q||k===i)?teal:slate,5)+curve(pts,paper,2,'7 7')+tap(q?1:2,q?i:+!d,depot(178,pts[2][1],.69));
    }
    const state=q?(k?'南口岸':'北口岸'):t<4?'境内运输':t<4+k?'口岸作业':t<12+k?'口岸至市场':'到达市场';
    return [board(ice)+banner(q?'新疆陆路货运':'沿线历时 '+t+' 天',state)+m+
      words(55,147,q?'内陆':'中国',75)+words(305,147,q?'邻国':'欧洲',74)+
      (d?drag(0,locomotive(x,y-3,.67),q?2.89:18):dot(x,y,9,paper,slate,2))+
      slider(0,t,0,q?100:16),
      (q?'查到 '+t+'%，选择'+state+'。':'已过 '+t+' 天，口岸用 '+k+' 天，全程 '+(12+k)+' 天。')+
      (d?'运行记录已标记，'+(q?'本批实际通过'+state+'。':'此刻为'+state+'。'):'只有线路。空点表示拟查位置，不能确认实际运行。')];
  },'核对线路与运单'];
  const mineralRail=()=>['矿区与工厂之间有直线和两条模拟铁路。拖动货车查看里程，改变季节与目标运量，比较哪条线能按期供货。距离用线路记录，忽略比例。',[scan(),C('铁路',['北侧线','南侧线']),C('季节',['常态','冬季'],1),R('日目标',20,90,60,'车',10)],([t,k,s,n])=>{
    const pts=[[30,102],[100,k?140:63],[215,k?148:69],[324,99]],d=k?570:480,cap=s?k?70:42:k?72:80,[x,y]=inline(pts,t/100);
    return [board(ice)+banner('已行 '+fmt(d*t/100)+' km','运能 '+cap+' / '+n)+hillSheet(12,40,336,120)+
      peak(153,126,.86)+peak(207,123,.68)+line(30,102,324,99,slate,2,'4 4')+
      curve(pts,deep,5)+curve(pts,paper,2,'6 8')+works(323,94)+badge(30,102,3,night)+
      drag(0,locomotive(x,y-1,.76),2.94)+slider(0,t,0,100),
      '沿'+(k?'南':'北')+'侧为 '+d+' km，当前 '+t+'%。'+(s?'冬季':'常态')+'日运力 '+cap+' 车，要求 '+n+' 车，'+(cap<n?'缺 '+(n-cap)+' 车。':'可满足模拟要求。')+'虚线直距不代表实际里程。'];
  },'核对线路里程与运力'];
  register([
    ["geography.air-network","利用航线和班次资料判断航空联系","航线图显示机场间的连接。判断某次出行是否可行，还要结合班次时间及转乘要求。","中图版（王民主编，2022年课标修订） · 七年级下册 · 印刷第 40 页",'flight'],
    ["geography.rail-corridor","按城市先后读懂高速铁路的联系","从铁路图上追踪城市之间的联系，既要看线路方向与经过的站点，还要查相应车次的停靠安排。","中图版（王民主编，2022年课标修订） · 七年级下册 · 印刷第 37 页",'trackTrip',0],
    ["geography.rail-sights-itinerary","依据青藏铁路沿线示意图区分景点顺序和停车信息","图10.6并列铁路、湖泊和沿途景点，人物提出不同旅行愿望。","人教版（2022年课标修订） · 八年级下册 · 印刷第93页",'trackTrip',1],
    ["geography.gded7-upper-rail","借中欧班列线路解释区域联系","中欧班列通过陆上铁路联系中国与欧洲及沿线国家。在我国内陆装运的货物可以沿铁路运往欧洲市场，沿途口岸的通关和换装条件会影响全程运输时间。","粤教粤人版（2022年课标修订） · 七年级上册 · 印刷第 115 页",'customs',0],
    ["geography.interior-gateway","在陆路交通图上辨认新疆的对外联系","新疆地处内陆，与多个国家陆地相邻。跨境铁路和公路在口岸与邻国线路衔接，为货物进出提供通道。看列车从哪里出境，要沿实际运行线路找到经过的口岸。","粤教粤人版（2022年课标修订） · 八年级下册 · 印刷第 55 页",'customs',1],
    ["geography.russia-resource-railways-and-distance-cost","沿俄罗斯铁路和资源图追踪货物流向","俄罗斯地域辽阔，内陆矿区和工业城市相隔较远，铁路能承担大批矿石的长距离运输。严寒可能影响部分线路的冬季运力，距离较短的线路未必全年都能及时供货。","人教版（2022年课标修订） · 七年级下册 · 印刷第 52 页",'mineralRail']
  ],{flight,trackTrip,customs,mineralRail});

  const dockBase=(road=false)=>hillSheet(12,42,336,116)+seas(183,42,165,116)+rect(165,103,58,13,earth,1)+
    path('M174 103V59H216L184 69L174 103Z','none',ochre,3)+line(211,59,211,79,slate,1.5)+
    settlement(35,105,.64)+(road?line(35,112,165,112,slate,6)+line(35,112,165,112,paper,1,'6 4'):rail(35,112,165,112));
  const harbors=q=>[[
    '点选运输方式。沿同一票货追踪海轮或飞机卸载后，在哪里换成货车？看港机和停机坪的位置。',
    '两份独立的景观示意。沿香港货流或澳门访客行程移动，切换资料层。仅有景观时，哪些经济活动还能确认？',
    '用铁路运单与装船单对接。保持记录先后顺序，改变第二份的批号，核验能否把海运与内陆货源连起来。',
    '两条管道通往波斯湾一处假设港口。沿管道追到船，再从消费地回查。仅凭油轮记录能否分辨油田？'
  ][q],[P('追踪位置',0,100,65,'%'),C(q===3?'油田':'路线',[['海轮','货机'],['香港','澳门'],['甲港','乙港'],['北田','南田']][q]),
    C('记录',[['只查干线','含接驳'],['景观','业务记录'],['同批','异批'],['仅油轮','加管线记录']][q],q===2?0:1)],([p,k,d])=>{
    const reverse=q===0,u=reverse?100-p:p,cargo=!(q===1&&k),air=q===0&&k,
      x=34+2.9*u,y=q===3&&u<50?110+(k?33:-39)*(1-u/50):110;
    const nodeName=q===1?k?'澳门街区':'香港港口':q===2?k?'乙港':'甲港':air?'机场':'港口';
    let m=dockBase(q===0);
    if(q===3){
      m+=rect(16,44,147,107,tea,2)+repeat(2,i=>tap(1,i,line(34,i?143:71,179,110,d&&k===i?deep:slate,d&&k===i?5:2)+
        path('M20 '+(i?142:70)+'l12 -25 12 25Z','none',earth,3)+dot(34,i?143:71,5,earth)));
    }
    if(air)m=hillSheet(12,42,336,116)+rect(154,84,190,42,slate,3)+line(167,105,334,105,paper,2,'8 8')+depot(174,80)+line(32,110,154,110,night,5);
    if(q===1&&cargo)m=seas(12,42,336,116)+rect(135,61,96,83,grass,18)+depot(182,89)+parcel(172,120,.86)+parcel(192,118,.92);
    if(!cargo)m=hillSheet(12,42,336,116)+line(31,110,330,110,slate,4)+depot(60,106)+
      repeat(4,i=>house(141+i*45,102,.85,i%2?clay:deep));
    if(q===2)m+=tag(76,141,'批 17',89)+tag(280,141,d?'批 18':'批 17',89);
    const mark=q===3&&u<50?dot(x,y,9,night,amber,2):!cargo?person(x,110,plum,.81):
      abs(u-50)<5?parcel(x,y-6):u>50||q===1?air?airplane(x,y,.64,180):vessel(x,y,.76):q===2?locomotive(x,y,.76):lorry(x,y);
    const part=abs(u-50)<5?nodeName:!cargo?u<50?'进入街区':'住宿餐饮':q===3?u<50?'管道':'油轮':q===1?u<50?'进口':'再出口':u<50?q===2?'铁路':'公路':air?'航空':'海运';
    return [board(ice)+m+banner(nodeName+' · '+part,d?['接驳可查','业务记录','批次不同','管线可查'][q]:['只有干线','只有景观','批次一致','只查油轮'][q])+
      drag(0,mark,reverse?-2.9:2.9)+slider(0,p,0,100),
      '追踪 '+p+'%，'+nodeName+' · '+part+'。'+[
        (k?'航空':'海运')+(d?'在此转公路。':'只见干线记录，公路部分为设想。'),
        !d?'景观还不足以判定业务。':k?'已见住宿和餐饮消费记录。':'单据显示进口后未经实质加工即再出口。',
        d?'运单批次不同，不能认作同一批。':'铁路批号与后续装船单一致，可继续核对起运地。',
        d?'管线记录对应'+(k?'南':'北')+'田。':'暂选'+(k?'南':'北')+'田查看，油轮记录只能追到出口港。'
      ][q]];
  },'核对运输与服务记录'];
  const delivery=q=>[[
    '设计图交给工厂，工厂制成商品后送港。模拟珠三角三城分工。改变运输时间，检验能否赶上当批出港。',
    '模拟长三角两地软件服务。切换网络图与合同摘录，分清研发支持与工厂生产。改变人员通行时间会影响哪项记录？',
    '原料、零件和装配分布在三地，统一装运箱能缩短换装时间。比较两种方式的交付时长。',
    '外地零件送至台湾岛内工厂组装，再将电子产品送到外地市场。改变箭头层，核对物品与方向。'
  ][q],[P('追踪',0,100,63,'%'),q===3?C('目的地',['市场一','市场二']):R(q===2?'换装前等待':'通行时长',1,6,3,'小时'),
    C('核对',q===0?['当日出港','次日出港']:q===1?['交通图','项目记录']:q===2?['分件换装','通用箱']:['进料','出货','全程'],1)],([p,k,d])=>{
    const hour=q===2?k+6+(d?1:4):k+5,target=q===0?d?18:7:12,
      tags=[['设计城','制造城','港口'],['软件研发','制造企业','用户'],['原料地','零件厂','装配地'],['零件来源','岛内工厂','外地市场']][q],
      row=[[40,110],[171,81],[319,q===3&&k?64:110]],part=p<45?0:p<55?1:2,[x,y]=inline(row,p/100);
    let a=q===3?seas(12,42,336,105)+oval(171,91,46,42,grass,forest):hillSheet(12,42,336,105);
    a+=repeat(2,i=>{
      const [l,r]=row[i],[u,v]=row[i+1],on=q!==3||d===2||d===i;
      return line(l,r,u,v,slate,2,'5 6')+(on?arrow(l,r,u-(u-l)*.17,v-(v-r)*.17,i?earth:teal,3.5):'');
    });
    a+=(q===0?seas(280,103,68,42):'')+(q===2?grove(37,96,.82):depot(36,99,.78))+works(171,79,.94)+(q===0?vessel(319,104,.83):q===2?works(314,99):settlement(318,row[2][1]-3,.73))+
      repeat(3,j=>strip(12+112*j,153,111,tags[j],0,j===part,j*50))+
      drag(0,(q===1||q===0&&p<50)?person(x,y,rose,.76):parcel(x,y-4,.93,part===2?leaf:amber),2.79);
    const topic=q===0?hour+' / '+target+' h':q===1?(d?'项目':'线路')+' · '+k+' h':q===3?(k?'市场二':'市场一')+' · '+['进料','出货','全程'][d]:'历时 '+hour+' h';
    return [board(ice)+a+banner(tags[part],topic)+slider(0,p,0,100),
      '进度 '+p+'%，'+tags[part]+'。'+[
        '设计与生产合计 5 h，运输 '+k+' h，合计 '+hour+' h。出港窗口 '+target+' h，'+(hour<=target?'赶得上。':'错过本班。'),
        '人员通行需 '+k+' h。'+(d?'合同显示首城研发软件，次城负责生产。':'交通线只证明有通道，协作是待查假设。'),
        '运输 6 h、等待 '+k+' h，换装 '+(d?1:4)+' h，交付共 '+hour+' h。'+(hour<=target?'在 12 h 内。':'超过 12 h。'),
        topic+'。'+(p<45?'外地零件运入。':p<55?'本地组装。':'电子产品销往外地。')
      ][q]];
  },'按记录核对分工'];
  register([
    ["geography.cargo-network","从港口和机场的服务对象区分水运与航空","海港连接海上航线和陆地运输，机场承担航空运输。整理交通记录时应分别标明设施和运输方式。","中图版（王民主编，2022年课标修订） · 七年级下册 · 印刷第 41 页",'harbors',0],
    ["geography.harbour-functions","从港澳城市景观追问港口和服务活动","香港从外地进口货物，未经实质加工再出口到其他市场，形成转口贸易。澳门的历史街区等吸引游客，带动住宿、餐饮等服务业。分析两地经济时，可分别追踪货物流向和游客活动。","中图版（王民主编，2022年课标修订） · 七年级下册 · 印刷第 101 页",'harbors',1],
    ["geography.port-hinterland-transfer","沿运输线路辨认港口的陆海衔接作用","铁路把内陆工厂的货物运到港口，货物在那里换装海船，运往其他港口。把同一批货物的铁路运单和装船记录按时间接起来，可以看出港口实际服务的内陆地区。","人教版（2022年课标修订） · 八年级上册 · 印刷第77页",'harbors',2],
    ["geography.west-asia-oil-field-port-and-shipping-gateway","追踪西亚石油从产地到港口与消费区","波斯湾沿岸及附近有许多油田。部分原油经管道输到港口，再由油轮运往消费地区。出口港可以汇集多地原油，追查产地还要顺管道往回找。","人教版（2022年课标修订） · 七年级下册 · 印刷第 61 页",'harbors',3],
    ["geography.bay-area-cooperation","从地区分工和运输网络理解区域协作","珠江三角洲地区的城市可在研发、制造和运输等方面形成分工。识别协作需要说明各环节如何相互衔接。","中图版（王民主编，2022年课标修订） · 七年级下册 · 印刷第 102 页",'delivery',0],
    ["geography.delta-tech-supply","追踪长三角研发服务沿交通网的联系","长三角一座城市的企业可以为另一座城市的工厂设计生产软件。交通网络方便人员往来，判断两地是否已在合作，还需查看具体项目中谁负责研发、谁负责生产。","粤教粤人版（2022年课标修订） · 八年级下册 · 印刷第 97 页",'delivery',1],
    ["geography.international-cooperation-transport-roles-and-reliable-routes","用运输链解释国际合作如何支持生产与消费","原料、零件、组装和销售分散在不同国家时，交通运输把各环节连接起来。即使两地已经通航，也要看班次、运力和换装时间能否满足交货要求。","人教版（2022年课标修订） · 七年级上册 · 印刷第 114 页",'delivery',2],
    ["geography.island-economy","分别追踪生产资料来源和制成品销售方向","画出零部件运入、岛内加工和制成品销往各地的路线，可以看出一件产品在哪些地方完成了哪些生产环节。读图时要同时核对箭头方向和所运商品。","中图版（王民主编，2022年课标修订） · 七年级下册 · 印刷第 110 页",'delivery',3]
  ],{harbors,delivery});

  const cardinal=['北','东','南','西'],pageSide=['上','右','下','左'];
  const orientation=q=>[q?'以台湾岛为中心，先辨认北箭头，再沿四个方向看相邻水域。用滑块把东转到纸面上方，点水域反查方向。仅示相对位置。':
    '旋转方位架，改变参照点。点中国或太平洋从两处互相观察。箭头随纸面转动，判断海陆位置时仍用东与西。',
    [P('纸面逆转',0,270,90,'°',90,7600),C('从哪里看',q?['向北','向东','向南','向西']:['从中国','从太平洋'],q?3:0)],([v,k])=>{
    const angle=-v,base=q?k:k?3:1,side=pageSide[(base+4-v/90)%4],names=['东海','太平洋','南海','台湾海峡'];
    let map=board('#e8f4fa')+compass(37,65,angle,.88)+words(37,96,'北针',48,ink,13);
    if(q){
      map+=oval(180,116,53,54,water,river,1.5)+place(180,116,oval(0,0,10,21,meadow,forest,1.6),1,angle+18)+
        repeat(4,i=>{
          const a=angle+90*i,r=cos(a)?63:101,x=180+r*sin(a),y=116-r*cos(a);
          return tap(1,i,tag(x,y,names[i],80,i===k?sand:paper));
        })+arrow(180,116,180+40*sin(angle+90*k),116-40*cos(angle+90*k),rose,2.6);
    }else{
      map+=place(180,114,rect(-73,-74,146,148,water,9)+path('M-73 -74H-15L12 -41L-4 -11L6 22L-9 43L3 74H-73Z',medium),1,angle)+
        repeat(2,i=>tap(1,i,tag(180+(i?43:-43)*cos(angle),114+(i?43:-43)*sin(angle),i?'太平洋':'中国',78,i===k?sand:paper)))+
        arrow(180,114,180+(k?-18:18)*cos(angle),114+(k?-18:18)*sin(angle),rose,2);
    }
    return [map+banner('上方朝'+cardinal[v/90],cardinal[base]+'在纸面'+side)+
      (q?'':words(311,97,'亚洲',65)+words(311,119,'东部',65))+track(0,v,270,277,162,58),
      '纸面上方为'+cardinal[v/90]+'，'+cardinal[base]+'在'+side+'。'+(q?'从台湾岛向'+cardinal[k]+'看是'+names[k]+'。'+(k===3?'隔海与福建相望。':''):
        k?'从太平洋向西看我国位于太平洋西岸。':'从我国向东看是太平洋，我国位于亚洲东部。')];
  },'按参照点核对'];
  const coastal=()=>['示意航程只保留海域的相对次序，不表示边界或航线长度。拖船从北向南经过四处邻海，再反向查看。点击海名可跳转。',[scan(),C('航向',['向南','向北']),C('核对',['入海口','半岛线索'])],([t,r,k])=>{
    const p=r?100-t:t,names=['渤海','黄海','东海','南海'],s=Math.min(3,Math.floor(p/25)),y=46+p*1.36,x=w=>160-40*sin(w*3.5)+21*cos(w*10);
    return [seas(0,0,360,200)+shape([[0,0],...series(37,i=>[x(i/36*100)-36,31+169*i/36]),[0,200]],grass)+
      curve(series(41,i=>[x(i*2.5),46+3.4*i]),deep,1.8,'5 4')+banner(r?'由南向北':'由北向南','第 '+(r?4-s:s+1)+' 处')+
      repeat(4,j=>tap(0,r?88-25*j:12+25*j,tag(296,61+35*j,names[j],94,j===s?sand:paper)))+
      (k?tag(61,79,'山东半岛',97):tag(71,128,'长江口',95)+tag(56,171,'珠江口',89))+
      drag(0,vessel(x(p),y,.68),r?-1.36:1.36,true),
      '行程 '+t+'%，'+(r?'向北':'向南')+'经过 '+names[s]+'。'+(names[s+(r?-1:1)]?'下一处 '+names[s+(r?-1:1)]+'。':'这是最后一处。')+
      (k?'山东半岛北面可联系渤海、黄海。':'长江口面向东海，珠江口面向南海。')];
  },'核对返程次序'];
  const centralAxis=()=>['上北下南。拖动中轴标记，查明古城原段两端。横向看院落布局，纵向看北部延长线。圆形地点为假设的现代设施。',
    [P('从南向北',0,100,62,'%'),C('轴线',['只读原段','叠加延长'],1),R('新设施位置',50,100,90,'%',5)],([t,k,s])=>{
    const y=u=>181-1.34*u;
    return [board('#f3ead7')+frame(17,40,326,147,14,9,tea)+
      repeat(2,j=>repeat(4,i=>rect(72+j*67,100+19*i,55,15,i%2?peach:ivory,2,bronze,1.1)))+
      compass(37,64)+line(132,y(0),132,y(68),clay,4)+(k?line(132,y(68),132,y(100),plum,4,'6 5'):'')+
      repeat(2,j=>{const v=j?68:0;return tap(0,v,depot(132,y(v),.67)+tag(267,y(v),j?'钟鼓楼':'永定门',139))})+
      drag(2,line(134,y(s),156,y(s),teal,2)+station(164,y(s),true),-1.34,true)+
      drag(0,line(109,y(t),143,y(t),rose,2)+pin(132,y(t)),-1.34,true)+
      tag(267,138,'设施 '+s+'%',121,mint)+banner('向北 '+t+'%',t>68?k?'北向延长线':'原段以北':t===68?'北端':t?'古城原段':'南端'),
      '行进 '+t+'%，'+(k?'叠加虚线。':'只看实线。')+'示意北端设在 68%，设施位置 '+s+'%，'+(s>68?'已在原段北端之外。':s===68?'落在北端处。':'在原段范围内。')+'百分比仅为本图位置刻度。'];
  },'核对历史范围'];
  const riverCity=()=>['选择两条示例河观察沿岸城市。第三项用假想界线模拟跨境河道。沿水流方向移动，核查哪一类证据能确定国家。',[scan(),C('河流',['红河','昭披耶河','跨界示意'],2),C('标注',['只见河流','城市与国界'],1)],([t,k,h])=>{
    const x=u=>123+30*sin(5*u+74*k),y=u=>42+1.4*u,loc=[72,79,68][k],city=['河内','曼谷','丙城'][k],nation=['越南','泰国',t<45?'甲国':'乙国'][k];
    return [board(ice)+hillSheet(13,38,208,150)+repeat(4,j=>peak(49+j%2*138,79+47*Math.floor(j/2),.5))+
      curve(series(41,i=>[x(2.5*i),y(2.5*i)]),river,5)+
      (h?(k===2?border(14,y(45),220,y(45)):'')+badge(x(loc),y(loc),1,night)+tag(286,104,city,104):'')+
      tag(286,63,['红河','昭披耶河','模拟河'][k],109)+
      drag(0,vessel(x(t),y(t),.54),1.4,true)+track(0,t,100,245,154,83)+banner('顺水 '+t+'%',h&&k===2?nation:'顺流定位'),
      ['红河','昭披耶河','跨界河'][k]+'，已走 '+t+'%。'+(h?(k===2?'当前在'+nation+'，丙城在下游乙国。':city+'所在国为'+nation+'。'):'只见河线，城址和国别仍需资料。')];
  },'核对城市与国别'];
  register([
    ["geography.gded8-upper-asia","以大陆和大洋为参照说出中国海陆位置","我国位于亚洲东部、太平洋西岸。从我国向东看是太平洋，从太平洋向西看是亚洲大陆。参照对象改变，描述同一位置所用的方向也会改变。","粤教粤人版（2022年课标修订） · 八年级上册 · 印刷第 3 页",'orientation',0],
    ["geography.strait-neighbours","沿台湾岛海岸辨认邻海与隔海相望的陆地","台湾岛是我国第一大岛，西隔台湾海峡与福建省相望，东临太平洋，北临东海，南临南海。若把地图转到上方朝东，太平洋就位于岛的上方，福建在下方。","粤教粤人版（2022年课标修订） · 八年级下册 · 印刷第 38 页",'orientation',1],
    ["geography.xiang8-upper-coastal-seas","沿中国大陆海岸由北向南识别邻海","沿我国大陆海岸由北向南，依次临渤海、黄海、东海和南海。山东半岛北面临渤海和黄海，长江口面向东海，珠江口面向南海。换成向北的航线，海域顺序随之反转。","湘教版（2022年课标修订） · 八年级上册 · 印刷第 5 页",'coastal'],
    ["geography.axis-core-and-extension","用图例与方位区分北京中轴线和北向延长线","北京古城中轴线南起永定门，北至钟鼓楼，串联古都的重要建筑。辨认现代城市沿轴线的发展，要先标出古城段的端点，再读图例中的延长线。","粤教粤人版（2022年课标修订） · 八年级下册 · 印刷第 23 页",'centralAxis'],
    ["geography.river-city-country-table","沿中南半岛河道把城市与所在国配成一行","中南半岛山河相间，许多大河大致由北向南流。河内在越南红河沿岸，曼谷在泰国昭披耶河沿岸。河流可跨越国界，确定沿岸城市所在国要对照城址和国界线。","人教版（2022年课标修订） · 七年级下册 · 印刷第36页",'riverCity']
  ],{orientation,coastal,centralAxis,riverCity});

  const hierarchy=q=>[q?'从山东省向夏津县、新盛店镇逐层放大。调大或调小图框，观察图框大小改变后隶属关系是否变化。图中矩形只示包含关系。':
    '沿地址放大定位。选择普通地址或自治地方示例，点省级、县级、乡级观察其所属关系。图为层级示意，省略其他中间层次。',
    [P('放大级别',0,2,1,'级',1,5200),q?R('图框大小',60,100,90,'%'):C('地址',['海南示例','自治地方示例'])],([t,k])=>{
    const names=q?['山东省','夏津县','新盛店镇']:k?['某自治区','某自治县','某乡']:['海南省','定安县','某镇'],colors=[leaf,sand,peach],
      layer=series(3-t,j=>rect(14+31*j,40+21*j,184-62*j,117-42*j,colors[t+j],6,earth,1)).join(''),
      zoom=q?k/100:1;
    return [board(ice)+banner(names[t],['省级','县级','乡级'][t])+place(106*(1-zoom),99*(1-zoom),layer+settlement(106,103,.7),zoom)+
      repeat(3,j=>tap(0,j,tag(276,58+j*42,names[j],135,t===j?colors[j]:paper)))+steps(3,t,0,0),
      (q?'图框 '+k+'%。':'地址 '+names.join(' → ')+'。')+'当前放大到'+names[t]+'，属于'+['省级','县级','乡级'][t]+'。'+
        (t?'所选上一级示例为'+names[t-1]+'。':'下层示例为'+names[1]+'。')];
  },'核对所选层级'];
  const tally=()=>['模拟名册列出省、自治区和已经包含在各省内的县。把县分配到上级图框，比较按名字数和按省级单位数的差异。',
    [P('县数',0,12,7,'个'),R('省数',1,4,3,'个'),C('口径',['全部名称','只算省级'],1)],([n,m,k])=>{
    const w=328/(m+1);
    return [board(ice)+banner('另有 1 个自治区','计入 '+(m+1+(k?0:n))+' 个')+
      repeat(m+1,j=>panel(16+j*w,42,w-5,111,j===m?tea:mint)+words(13+(j+.5)*w,65,j===m?'自治区':label(j)+'省',w-9)+
        fade(k?.45:1,repeat(n,i=>i%m===j?badge(30+w*j+((i/m|0)%3)*14,81+17*Math.floor(i/(3*m)),3,deep):'')))+
      steps(13,n,0,0),
      m+' 个省，1 个自治区，另列 '+n+' 个县。'+(k?'按省级统计为 '+(m+1)+' 个。':'共 '+(m+n+1)+' 个名称，若全按省级会多计 '+n+' 个。')];
  },'复核统计口径'];
  const shares=q=>[q?'用乌拉尔山作方位参照。两个条形分别表示面积与人口。比例为演示数据，只用于比较哪一部分所占较多，不能作为俄罗斯统计资料。':
    '区分海外资金流与本国工业点。调节投资记录的金额或换算单位，再叠加厂址分布。哪些资料有助判断沿海集聚？',
    [P(q?'欧洲部分模拟人口份额':'资金记录',q?55:10,q?85:90,q?75:40,q?'%':'百万美元',5),
      C('查看',q?['面积','人口']:['资金流','厂址图']),q?R('欧洲部分模拟面积份额',15,40,25,'%',5):C('单位',['百万美元','万美元'])],([v,k,u])=>{
    const share=k?v:u;
    if(q)return [board(ice)+banner('俄罗斯 · '+(k?'人口':'面积'),'欧洲部分 '+share+'%')+
      hillSheet(12,39,336,76)+repeat(3,i=>peak(163,69+21*i,.41))+badge(65,84,1,rose)+words(68,63,'莫斯科',91)+words(253,66,'亚洲部分',125)+
      repeat(2,j=>tap(1,j,words(43,138+23*j,j?'人口':'面积',60)+bar(79,125+23*j,256,j?v:u,100,teal,amber,16)))+
      drag(0,dot(79+2.56*v,156,6,paper,night),2.56)+track(0,v-55,30),
      '模拟面积欧洲 '+u+'%，模拟人口欧洲 '+v+'%。当前'+(k?'人口':'面积')+'图，亚洲部分 '+(100-share)+'%。莫斯科在乌拉尔山以西。'];
    return [board(ice)+banner(k?'国内工业点':'对外投资',(u?v*100:v)+(u?' 万美元':' 百万美元'))+hillSheet(13,41,333,112)+seas(134,41,k?212:108,112)+
      (k?repeat(6,j=>works([33,75,112,112,112,112][j],[130,93,59,85,110,137][j]))+words(251,102,'沿海 4 / 6',162):
        arrow(79,101,286,101,clay,1+v/12)+settlement(69,102,.87)+settlement(299,102,.91)+words(182,80,'资金方向',114))+
      slider(0,v,10,90),
      v+' 百万美元，所选单位为'+(u?'万美元，计 '+v*100:'百万美元，计 '+v)+'。'+(k?'局部图中 6 个厂址有 4 个邻海，不能外推全国。':'资金流向无法定位国内工厂。')];
  },'核对图层与单位'];
  register([
    ["geography.address-level","按地址中的行政区名称辨认省县乡不同层级","我国行政区划基本分为省、县、乡三级。自治区与省同级，自治县与县同级，镇与乡同级。例如海南省定安县某镇，依次给出了省级、县级和乡级行政区。","人教版（2022年课标修订） · 八年级上册 · 印刷第7页",'hierarchy',0],
    ["geography.province-county-town","沿放大图追踪省县乡三级隶属关系","逐幅放大时要追踪被选中的区域。镇属于乡级，县属于县级，省属于省级，名称不能按图面大小排序。","配套人教版地理图册（平台教材） · 八年级上册 · 印刷第 6 页",'hierarchy',1],
    ["geography.gded8-upper-tiers","按行政层级剔除重复统计的下级区域","行政区划介绍省级、县级和乡级等不同层次的管理范围。","粤教粤人版（2022年课标修订） · 八年级上册 · 印刷第 6 页",'tally'],
    ["geography.russia-europe-asia-spatial-span-and-settlement-skew","用欧洲与亚洲两部分说明俄罗斯空间差异","俄罗斯领土跨过乌拉尔山脉，亚洲部分面积较大，人口却主要分布在欧洲部分。首都莫斯科位于乌拉尔山以西，属于欧洲。读两张扇形图时应分别核对面积和人口。","人教版（2022年课标修订） · 七年级下册 · 印刷第 47 页",'shares',1],
    ["geography.investment-flow-map","区别对外投资流向图与国内工业区分布图","对外投资图可用箭头表示资金从哪个国家流向哪里，金额按图例单位读取。研究投资国国内的工厂分布，则要查看工业点、工业区及交通位置等国内资料。","人教版（2022年课标修订） · 七年级下册 · 印刷第28页",'shares',0]
  ],{hierarchy,tally,shares});

  const stem=(x,y,s=1,tone=forest)=>place(x,y,path('M-4 -8Q-1 -5 0 0Q0 -8 1 -10M0 0Q3 -6 6 -7','none',tone,1.8),s);
  const shower=(x,y,s=1,n=5)=>cloud(x,y,s,'#e0f4fe')+repeat(n,j=>line(x+7*s*(j-2),y+15*s,x+7*s*(j-2)-3,y+24*s,river,1.6));
  const thermal=q=>{
    const color=q?['#eab676','#eed597','#bcd397','#71beaf','#408bac']:['#bddeef','#8dc7cc','#b3da91','#f5cf81','#f39a6a'];
    const climate=(x,y)=>q?100*2**((x+y)/50):3+.24*y;
    const base=shade(14,41,205,115,40,28,(x,y)=>color[q?Math.min(4,Math.floor((x+y)/48)):Math.floor(y*.05)]);
    return [q?'沿右下东南端向左上西北内陆移动。白线是等降水量线，蓝端较湿、黄端较干。切换解释资料，分清图上趋势与成因。':
      '沿北半球一条低地样线向北移动。左为假设等温线，右为同纬山地站。山地每高 100 m 假设低 0.6 ℃。改变海拔再判断能否直接比较。',
      [P(q?'走向西北':'由南往北',0,100,25,'%'),
        q?C('资料',['仅图面','加水汽假说']):R('相对高差',0,3500,2000,'m',250)],([p,k])=>{
      const x=q?100-p:50,y=100-p,value=climate(x,y),u=14+2.05*x,v=41+y*1.15,w=value-.006*k;
      return [board(ice)+banner(q?'东南 → 西北':'低纬 → 高纬',q?fmt(value,1)+' mm':fmt(value,1)+' ℃')+base+
        repeat(q?3:4,j=>{const a=50*(j+1),t=20*(j+1);
          return q?line(14+2.05*Math.max(0,a-100),41+1.15*Math.min(100,a),14+2.05*Math.min(100,a),41+1.15*Math.max(0,a-100),ivory,1.7)+
            words(14+j*80+20,41+1.15*(a-10-39*j),200*2**j,53,ink,12):
            line(14,41+1.15*t,219,41+1.15*t,ivory,1.6)+words(39,36+1.15*t,fmt(climate(x,t),1),42,night,12);
        })+
        (q?k?shower(285,66,.83)+arrow(317,128,261,99,deep,3)+words(288,151,'假设水汽',107,ink,13):
          tag(288,66,'西北较干',114,tea)+tag(288,132,'东南较湿',114,water):
          peak(286,143,.34+.95*k/3500,slate)+tag(285,57,fmt(w,1)+' ℃',114)+words(285,158,'高 '+k+' m',129,ink,13))+
        drag(0,pin(u,v)+dot(u,v,13,'#ffffff01'),-1.15,true)+slider(0,p,0,100),
        '进度 '+p+'%。'+(q?'模拟年降水约 '+fmt(value,1)+' mm。'+(k?'水汽来源需其他资料印证。':'只读图可见向内陆递减。'):
          '低地 '+fmt(value)+' ℃，同纬高 '+k+' m 的站为 '+fmt(w)+' ℃。'+(k?'需排除高差影响。':'两站同高，便于比较。'))];
    },'核查空间趋势'];
  };
  const desert=q=>[q?'从东部草原向西部荒漠观察。点绿洲位置，切换灌溉状态。查接入水渠前后当地降水条是否改变。':
    '沿东西样带查看降水和植被。比较迎风坡与绿洲所在的小范围。两种补水情形改变的是同一个量吗？两条采用相同的相对标度。',[P('从东向西',0,100,74,'%'),C('局部条件',q?['不灌溉','灌溉']:['区域背景','迎风坡','引水绿洲'],1)],
    ([p,k])=>{
      const oasis=q?!!k:k===2,slope=!q&&k===1,special=slope||oasis,x=327-p*2.94,
        wet=t=>Math.max(0,1-abs(t-74)/11)*52,rain=t=>82-.7*t+(slope?wet(t):0),moist=t=>rain(t)+(oasis?wet(t):0);
      const section=p<35?'草原':p<66?'荒漠草原':'荒漠';
      return [board(ice)+banner((q?'绿洲':'样带')+' · 向西 '+p+'%',special&&wet(p)>0?slope?'坡面多雨':'引水范围':section)+
        rect(14,72,332,37,tea,3)+peak(112,80,.6,rock)+
        repeat(33,j=>{const t=j*3.125,m=moist(t),x=327-2.94*t;return rect(x-5,77,10,32,m>54?meadow:m>36?hay:tea,0)+
          repeat(Math.floor(m/20),i=>stem(x+(i%2?2:-1),86+i*6,.57))})+
        (oasis?curve([[123,62],[130,78],[128,90],[88,97]],river,3)+settlement(109,100,.57):slope?shower(92,51,.64):'')+
        tap(0,74,dot(109,92,17,'none',forest,1.4)+dot(109,92,19,'#ffffff01'))+
        words(278,57,'东部',80,ink,13)+words(43,57,'西部',66,ink,13)+
        words(54,126,'降水',88,ink,13)+words(54,151,'可用水',88,ink,13)+
        bar(104,115,232,rain(p),100,river)+bar(104,140,232,moist(p),100,teal)+
        drag(0,line(x,60,x,108,rose,2)+pin(x,103),-2.94)+slider(0,p,0,100),
        '向西 '+p+'%，区域背景为'+section+'。'+(slope?'迎风坡增加局地降水。':oasis?'引水在绿洲补水，降水条未增加。':'只显示区域背景。')+
        '当前降水指数 '+fmt(rain(p))+'，可用水指数 '+fmt(moist(p))+'。'];
  },'解释区域与局地'];
  const pasture=()=>['两个半干旱模拟点都年降水 360 mm，雨季长短不同。拖动月份，比较水点与牧草。假设水点在连续雨季和结束后一个月可用。这里只比较假设时段。',[P('月份',1,12,9,'月',1,8400),R('甲地雨季',2,6,3,'个月'),C('观察',['降雨','可用水点'],1)],([m,L,h])=>{
    const available=n=>m>=5&&m<5+n+h;
    return [board(ice)+banner('萨赫勒 · '+m+' 月',h?'可用水点':'当月有雨')+
      repeat(2,j=>{
        const a=j?4:L,x=j?185:13,v=available(a);
        return rect(x,41,162,115,tea,8)+tag(x+81,58,label(j)+' · '+fmt(360/a)+' mm/月',145)+
          oval(x+81,108,37,v?10:3,v?water:dune)+
          (v?repeat(5,k=>stem(x+22+k*28,100+4*sin(47*k),.95)):peak(x+37,110,.34,rock))+
          repeat(12,i=>tap(0,i+1,rect(x+5+i*12.8,127,12,19,i+1===m?sand:i>=4&&i<4+a?river:ivory,2,i+1===m?rose:paper,1)));
      })+steps(12,m,0),
      m+' 月，'+(h?'水点可用':'有降雨')+'判定为甲'+(available(L)?'是':'否')+'、乙'+(available(4)?'是':'否')+'。甲从五月起雨季 '+L+' 个月，乙为 4 个月。年雨量相同，季节安排还需逐月看。'];
  },'核对降水时段'];
  const habitats=()=>['对照两地的季节和森林生境。拖动季节时针，轮流查看气候和保护对象。季节底色仅突出冬季差异，不代表真实积雪记录。',[P('月份',1,12,1,'月',1,7200),C('国家公园',['海南热带雨林','东北虎豹'],1),C('图层',['森林气候','保护对象'],1)],([m,k,z])=>{
    const win=k&&(m<3||m>11);
    const gibbon=place(182,100,dot(0,3,12,earth)+dot(0,-9,10,earth)+dot(0,-8,7,tea)+path('M-5 6Q-23 -11 -35 -39M7 6Q29 8 35 -10M-2 9L-13 25M5 9L17 20','none',earth,6)+dot(2,-11,1.5,ink)+dot(-3,-11,1.5,ink));
    const cat=place(176,126,oval(0,0,30,13,amber,earth)+dot(24,-12,13,amber,earth,1)+dot(20,-15,1.8,ink)+dot(29,-15,1.8,ink)+
      repeat(4,i=>line(-18+i*11,-11,-13+i*11,1,night,3))+line(-19,6,-22,21,earth,6)+line(13,5,12,21,earth,6)+path('M-22 1Q-53 -2 -49 -23','none',earth,4));
    return [board(win?'#dae6ec':sky)+banner(k?'东北虎豹':'海南热带雨林',z?k?'东北虎等':'海南长臂猿':k?'温带':'热带')+
      rect(0,108,360,51,win?paper:grass,1)+
      repeat(15,j=>{const x=15+23*j;return k?place(x,128+j%2*18,path('M0 0V-48','none',earth,4)+path('M-21 -12L0 -67L21 -12Z',j%2?pine:forest)+(win?path('M-9 -43L0 -68L10 -43Z',snow):''),.8+.3*cos(43*j)):
        grove(x,118+j%2*24,1.3+.4*cos(46*j))})+
      (win?repeat(22,i=>dot(11+15*i,41+(i*17)%66,2,paper)):sun(290,65,.8))+
      tag(58,56,m+' 月',83)+
      (z?k?cat:line(112,61,171,61,earth,5)+gibbon:'')+steps(12,m,0),
      m+' 月。'+(k?'东北温带森林，冬季寒冷。':'海南热带雨林，林木常绿。')+
      (z?k?'保护对象包括东北虎、东北豹。':'保护对象包括海南长臂猿。':'只看森林还需核对具体保护对象。')];
  },'核对生境与动物'];
  register([
    ["geography.gded7-upper-gradient","从等温线图识别气温纬度变化","比较各地年平均气温，先选海拔接近的地点看从低纬向高纬变冷的趋势。低纬高山也可能很冷，判读等温线时还要对照地形图。","中华中图版（五四学制·2022年课标修订） · 七年级上册 · 印刷第41页",'thermal',0],
    ["geography.xiang8-upper-rainfall-distance","从等降水量线归纳沿海到内陆的降水变化","年降水量图显示东南沿海和西北内陆的色阶差异，页下附干旱地区景观。","湘教版（2022年课标修订） · 八年级上册 · 教材第 42 页",'thermal',1],
    ["geography.northwest-aridity-transect-and-vegetation-sequence","沿西北地区东西剖面对读水分和植被","西北地区远离海洋，季风水汽进入部分内陆的机会较少，山地也会改变水汽路径。可在选定的东西样带观察草原、荒漠草原到荒漠的总体变化。迎风山坡、河谷和灌溉绿洲可能比同经度的邻近低地湿润。","人教版（2022年课标修订） · 八年级下册 · 印刷第 79 页",'desert',0],
    ["geography.northwest-local-green","区分西北植被大势和局地绿洲","我国西北地区由东向西，降水总体逐渐减少，自然植被大致由草原过渡到荒漠草原、荒漠。在河西走廊等地，山区来水可以灌溉农田，干旱地区也能出现局部绿洲。","粤教粤人版（2022年课标修订） · 八年级下册 · 印刷第 16 页",'desert',1],
    ["geography.sub-saharan-africa-rainfall-zones-and-seasonal-land-use","用降水带与资源季节性解释非洲区域土地利用","萨赫勒位于撒哈拉沙漠以南的半干旱过渡地带。草场和水源随季节变化，部分牧民会随之转移。年雨量相近的两地，雨季长短和可放牧时段仍可能不同。","人教版（2022年课标修订） · 七年级下册 · 印刷第 77 页",'pasture'],
    ["geography.park-habitats","比较海南和东北两处国家公园的保护对象","海南热带雨林国家公园地处热带，林木常绿，保护对象包括海南长臂猿等。东北虎豹国家公园地处温带，冬季寒冷，大片森林为东北虎、东北豹等动物提供栖息地。","粤教粤人版（2022年课标修订） · 八年级下册 · 印刷第 117 页",'habitats']
  ],{thermal,desert,pasture,habitats});

  const bird=(x,y,s=.8)=>place(x,y,path('M-12 -3Q-4 -7 0 0Q4 -7 11 -3','none',navy,2.1),s);
  const droplet=(x,y,c=river,s=1)=>place(x,y,path('M0 -15Q-6 -6 -8 0A8 8 0 0 0 8 0Q6 -7 0 -15Z',c,paper,1)+dot(-3,-1,2,paper),s);
  const riverTrace=q=>[[
    '追踪支流进入河口湿地。切换上游记录与河口水鸟记录。移动蓄水刻度，模拟同一轮来水暂存多少，不能把暂存理解为永久消失。',
    '沿厂区排水路径向下游移动。切换两份证据，比较照片、汇入口上下游的同一水质指标。检查河段连通时注意另一条支流。',
    '密西西比河水系的教学模型。主河上游每秒通过 5 g，农田支流汇入后继续向海湾输送。调支流流量与浓度，再接入另一条支流，忽略途中损失。'
  ][q],[scan(),q===0?R('暂存份数',0,8,3,'份'):q===1?C('路径',['连通','无连通记录']):R('支流流量',1,8,4,'m³/s'),
    q===2?R('支流浓度',1,5,2,'mg/L'):C('证据',q?['堆场照片','上下游水样']:['水量记录','水鸟记录'],1),...q===2?[C('其他支流',['忽略','另有 3 g/s'])]:[]],([t,v,h,k])=>{
    const legs=[[36,79],[109,105],[180,87],[252,113],[325,100]], [x,y]=inline(legs,t/100),flow=q===2?5+v*h+3*k:0;
    let a=hillSheet(11,40,338,119)+seas(303,40,46,119)+curve(legs,river,6)+curve([[25,147],[103,133],legs[2]],river,10);
    if(q===0)a+=oval(269,110,40,19,water,river,1.7)+repeat(9,i=>stem(242+i*7,125+7*sin(i*34),.95))+
      (h?bird(259,62)+bird(280,70)+bird(299,56):'')+bar(195,141,116,v,10,deep,paper,11);
    if(q===1){
      a+=works(52,67,.93)+peak(93,69,.32,rock)+(v?'':line(54,67,36,79,slate,3))+
        (h?tag(104,147,'上游 2',78)+tag(250,145,'下游 4',81):'');
    }
    if(q===2)a+=repeat(4,i=>cropSign(37+i*19,58,0,0))+(k?line(191,47,252,113,river,4):'')+
      tag(94,147,'5 g/s',77)+tag(253,146,flow+' g/s',89);
    const title=q===0?'暂存 '+v+' / 10':q===1?v?'路径待核':'排水连通':'支流 '+v*h+' g/s';
    return [board(ice)+a+banner(title,t<50?'汇入前':t<75?'干流':'河口段')+drag(0,droplet(x,y,deep),2.89)+steps(101,t,0,0),
      '沿支流走过 '+t+'%。'+(q===2?v+' m³/s × '+h+' mg/L = '+v*h+' g/s。'+(k?'另有 3 g/s。':'未计其他来源。')+'合计 '+flow+' g/s，浓度不能代替输送量。':
        q===1?(v?'未见排口接入记录。':'排口与支流连通。')+(h?'同口径模拟指标从 2 变为 4，仍需排查其他输入。':'仅有堆场照片，水质未核实。'):
        '本轮 10 份水，暂存 '+v+' 份，先出 '+(10-v)+' 份。'+(h?'鸟类停歇说明栖息功能，不直接证明上游影响。':'蓄水记录要与上游来水对照。'))];
  },'区分路径和证据'];
  const slideEvent=()=>['复看山体扰动、坡面破坏和沟谷堆积的假设发展过程。切换两条滑移路径，再隐藏中间影像，区分事件顺序与因果证据。',[P('分帧',0,100,66,'%'),C('路径',['到达河谷','停在坡脚']),C('记录',['完整过程','只见首尾'])],([t,k,h])=>{
    const u=clamp((t-20)/54,0,1),a=67+u*(k?80:118),b=65+u*(k?63:77),blocked=!k&&u===1,missing=h&&t>14&&t<80;
    let m=rect(0,38,360,124,sky,0)+rect(0,139,360,25,tea)+
      path('M0 60L52 46L147 125L190 146H0Z',rock)+path('M360 56L321 70L245 146H360Z',dune)+
      rect(174,139,68,11,water,2)+
      (t>=13?path('M65 58l-8 14 11 6-19 14 8 5-12 13','none',night,2):'')+
      (t>=20?line(67,65,a,b,deepGold,2,'4 6'):'')+
      repeat(7,j=>dot(a+(j%4)*10-11,b+(j>3?5:-5),7,clay,earth,1.2))+
      (blocked?rect(172,132,63,17,earth,6)+rect(222,125,22,13,water,2):'');
    if(missing)m=rect(14,40,332,122,fog)+tag(180,105,'缺少中段影像',210);
    return [board(ice)+m+banner('进度 '+t+'%',missing?'证据断点':blocked?'谷内堆积':t>20?'坡体移动':'初始坡面')+
      slider(0,t,0,100),'分帧 '+t+'%。'+(k?'选定坡脚停止路径。':'选定到达河谷路径。')+
      (h?'只有首尾，需中间影像核实滑移过程。':blocked?'可见滑移物已进入谷底。':'现阶段不能认定河道堵塞。')];
  },'核对先后与路径'];
  const sheep=(x,y,s=.8)=>place(x,y,line(-5,3,-5,10,earth,2)+line(6,3,6,10,earth,2)+oval(0,0,12,8,paper,rock,1)+dot(10,1,5,earth)+dot(12,0,1,paper),s);
  const paddock=()=>['草场初有 70 份牧草，每期最多恢复 9 份，牧草不足 30 份时只恢复 5 份。调采食量，比较持续利用和隔期休养。草量为零时不再恢复。模型只展示反馈方向，不作生产预测。',[P('期数',0,10,6,'期',1,7200),R('每次采食',4,20,14,'份'),C('方式',['持续','隔期休养'])],([t,d,k])=>{
    const list=[70];for(let i=1;i<=10;i++){
      const prev=list.at(-1),eat=k&&i%2===0?0:d;
      list.push(clamp(prev+(prev>=30?9:prev?5:0)-eat,0,100));
    }
    const grassNow=list[t],rest=k&&t>0&&!(t%2);
    return [board(ice)+banner('第 '+t+' 期','剩 '+grassNow+' 份')+rect(8,42,163,112,tea,7)+
      repeat(grassNow,j=>stem(16+15*(j%10),54+10*Math.floor(j/10),.84))+
      (rest?'':repeat(Math.ceil(d/4),j=>sheep(27+29*j,88+13*(j%2))))+
      frame(190,49,145,100,10,5)+curve(list.map((v,i)=>[190+14.5*i,149-v]),forest,3)+
      drag(0,pin(190+14.5*t,149-grassNow),14.5)+steps(11,t,0,0),
      t+' 期后有 '+grassNow+' 份。'+(k?'隔期休养，':'持续利用，')+'每次计划采食 '+d+' 份。'+(rest?'本期休养。':'')+(grassNow<30?'恢复能力减弱，裸露范围增大。':'留意长期净变化。')];
  },'解释利用和恢复'];
  const belt=()=>['比较三北防护林范围内三处假设样点。分别追踪五期覆盖率和风沙天数。切换指标，区分覆盖提高与长期防风效果。',[P('监测期',1,5,4,'期',1,7000),C('样点',['西北','华北','东北']),C('指标',['覆盖率','风沙天数'])],([t,k,h])=>{
    const c=[[10,12,14,13,16],[20,23,24,24,26],[29,32,33,35,35]][k],d=[[18,14,11,15,9],[10,12,7,6,5],[6,5,7,5,3]][k],data=h?d:c,v=data[t-1],unit=h?'天':'%';
    return [board(ice)+banner(['西北','华北','东北'][k]+' · 第 '+t+' 期',v+unit)+
      rect(10,121,156,34,tea)+repeat(3,i=>arrow(17,57+21*i,64,57+21*i,slate,1.6))+
      repeat(Math.ceil(c[t-1]/6),j=>tree(76+j*12,142+(j%2)*7,.9))+
      repeat(d[t-1],i=>dot(17+(i*37)%48,102+5*(i%9),2,dune))+
      repeat(5,j=>tap(0,j+1,rect(185+32*j,148-data[j]*(h?5:2.6),25,data[j]*(h?5:2.6),j===t-1?clay:teal,3)+words(198+j*32,161,j+1,25,ink,12)))+
      steps(5,t,0),
      ['西北','华北','东北'][k]+'点第 '+t+' 期，'+(h?'风沙 '+v+' 天，相对首期变化 '+(v-data[0])+' 天。':'覆盖率 '+v+'%，相对首期变化 '+(v-data[0])+' 个百分点。')+'还要比较多年的水分条件。'];
  },'核实指标和时段'];
  const solar=()=>['塔拉滩案例的简化对照。两地都有光伏板，甲有羊、乙无羊。调节同一观察期降水与板面清洗补水，再比较除草工作量。数值只作假设。',[P('甲地降水',0,8,4,'份'),R('羊群采食',1,5,3,'份'),C('乙地降水',['固定 6 份','与甲相同']),C('清洗补水',['无','均加 2 份'],1)],([t,n,k,d])=>{
    const r=k?t:6,g=(v,i)=>Math.max(0,v+2*d-(i?0:n));
    return [board(ice)+banner('板下对比',t===r?'同降水':'降水不同')+repeat(2,i=>{
      const a=i?r:t,x=14+172*i;
      return rect(x,44,158,112,tea,5)+sun(x+25,66,.65)+line(x+92,87,x+92,126,slate,4)+
        place(x+92,84,rect(-46,-16,92,32,blue,3)+frame(-44,-14,88,28,6,2,water),1,15)+oval(x+89,127,55,11,'#163c4535')+
        repeat(g(a,i),j=>stem(x+21+13*j,137,1.2))+(i?'':sheep(x+55,123,.9))+
        tag(x+89,54,label(i)+' · 余 '+g(a,i)+' 份',135)+bar(x+16,141,126,a+2*d,10,river,paper,8);
    })+steps(9,t,0,0),
      '降水甲 '+t+'、乙 '+r+'，各补水 '+2*d+'。甲计划采食 '+n+' 份，余草甲 '+g(t,0)+'、乙 '+g(r,1)+'。'+
        (k?'已统一降水。':t===r?'当前恰好同雨量。':'雨量不同，不能把差异全归给放牧。')+'模型假设余草越多人工作量越大。'];
  },'核对对照条件'];
  register([
    ["geography.gded8-upper-coast","将上游活动与滨海湿地放在同一水系里","河口湿地为水鸟提供栖息和觅食场所，也能暂时蓄水。上游的水、泥沙和部分污染物会沿河到达河口。调查湿地变化时，可将沿河监测记录与河口的水质和生物变化相互对照。","粤教粤人版（2022年课标修订） · 八年级上册 · 印刷第 87 页",'riverTrace',0],
    ["geography.industrial-waste","根据污染物的去向识别工业环境问题","沿工厂排水口、沟渠和河道追踪废水去向，可帮助寻找可能受影响的河段。矿渣堆放的位置只能提示风险，判断河水是否受到影响还需比较相关河段的水质数据。","中图版（王民主编，2022年课标修订） · 七年级下册 · 印刷第 25 页",'riverTrace',1],
    ["geography.mississippi-upstream-land-use-and-downstream-water-evidence","沿密西西比河检验农业用地的下游影响","雨水可把农田里的营养物质带入支流，再随干流流向海湾。浓度乘以流量可估算单位时间的输送量。对比降雨前后汇入口上、下游的记录，还要查沿途其他支流的输入。","人教版（2022年课标修订） · 七年级下册 · 印刷第 90 页",'riverTrace',2],
    ["geography.secondary-event","依时间和因果线索整理次生灾害记录","地震可使山坡岩土松动或失稳，滑坡的岩土落入河谷又可能堵塞河道。判断是否发生了这类次生灾害，要核对先后次序，并查找坡体破坏、河道堆积等连接各环节的证据。","中图版（王民主编，2022年课标修订） · 七年级下册 · 印刷第 55 页",'slideEvent'],
    ["geography.cultivation-pressure-feedback","串联草地利用增加、退化与粮食压力","牲畜采食量长期超过牧草恢复能力，植被会变稀，裸露土壤容易受到风和流水侵蚀。草场产草量下降后再增加牲畜，可能加剧退化。恢复牧草需要给草场留出休养时间。","人教版（2022年课标修订） · 七年级下册 · 印刷第78页",'paddock'],
    ["geography.gded8-upper-belt","用区域范围和长期指标说明防护林成效","三北防护林工程涉及西北、华北和东北。适合当地水分条件的林草带能减弱近地面风速，根系有助于固定土壤。评价防风固沙效果，除了看林草覆盖变化，还要比较多年风沙活动。","粤教粤人版（2022年课标修订） · 八年级上册 · 印刷第 53 页",'belt'],
    ["geography.trace-water-and-grazing-links-in-plateau-photovoltaic-pasture","从用水、地表湿度和牧草维护解释“光伏羊”","塔拉滩部分光伏板遮阴、减弱地表蒸发，清洗板面的水还能湿润地面，有利于牧草生长。适量放牧又可减少电站人工除草的工作量。比较成效时还得考虑各年降水的差异。","人教版（2022年课标修订） · 八年级下册 · 印刷第 96 页",'solar']
  ],{riverTrace,slideEvent,paddock,belt,solar});

  const fish=(x,y,c=deep,s=.8)=>place(x,y,path('M-5 0L-18 -9V9Z',c)+oval(3,0,13,7,c)+dot(11,-1,1.7,paper),s);
  const oceanFood=()=>['模拟近岸渔业。先分别统计捕捞与养殖，再调整捕捞量。浅色小鱼表示本期结束时的资源存量。模型省略繁殖与迁移，仅对照生产和资源口径。',[P('捕捞量',0,10,6,'份'),R('养殖收获',0,8,5,'份'),C('统计',['海洋食物供给','天然资源余量'])],([a,b,k])=>
    [board(ice)+banner(k?'天然余量':'海洋食品',(k?12-a:a+b)+' 份')+seas(9,70,342,91)+vessel(88,74,.94)+
      rect(202,79,136,72,'#28587922',7,deep,2)+frame(202,79,136,72,8,5,'#e3f2fa')+
      repeat(12-a,i=>fish(32+i%4*39,92+24*Math.floor(i/4),paper,.72))+
      repeat(b,i=>fish(218+i%4*35,98+27*Math.floor(i/4),jade,.65))+
      tag(270,54,'养殖 '+b+' 份',129)+steps(11,a,0,0),
      '天然存量起初 12 份，本期捕捞 '+a+' 份，养殖 '+b+' 份。'+(k?'期末天然存量 '+(12-a)+' 份。':'供给合计 '+(a+b)+' 份。')+'养殖收获不能直接补入天然存量。'],'核对资源和供给'];
  const reserve=()=>['模型初有 24 份煤，每期计划取用 4 份。另一侧是假设的光伏供能，每期可用量受日照条件影响。两者不按同一单位折算。',[P('观察期',0,8,4,'期'),R('本期光照指数',0,10,7,'格'),C('查看',['已用煤','剩余煤'],1)],([t,n,k])=>{
    const used=Math.min(24,4*t);
    return [board(ice)+banner('第 '+t+' 期',(k?'剩余煤 ':'已用煤 ')+(k?24-used:used)+' 份')+
      panel(9,41,164,117,tea)+panel(184,41,166,117,sky)+
      repeat(24,i=>fade(i>=used?1:.17,place(29+i%6*25,63+24*Math.floor(i/6),path('M-8 -5L-2 -11L9 -4L7 4L-8 6Z',slate,night,1))))+
      fade(.15+.085*n,sun(267,70,1.1))+rect(218,101,98,22,blue,4)+frame(219,102,96,20,6,2,water)+bar(210,133,115,n,10,amber,paper)+steps(9,t,0,0),
      '第 '+t+' 期，'+(k?'剩余煤 '+(24-used):'累计取煤 '+used)+' 份，未模拟短期再生成煤。光照 '+n+' 格，可用太阳能随当地条件改变。'];
  },'检查再生时间'];
  const oilInputs=()=>['一组工厂使用石油作为化工原料，另一组将其制成交通燃料。拖动两条输入量，比较只统计交通用油会漏掉多少。份数代表模拟的原料投入。',[P('化工原料',0,10,6,'份'),R('燃料投入',2,10,4,'份'),C('化工产品',['塑料','合成纤维','合成橡胶'])],([n,b,k])=>{
    const item=[rect(276,103,14,6,teal,2)+rect(270,109,25,28,water,3,teal,2),
      repeat(7,j=>path('M262 '+(108+j*4)+'q12 -4 24 0t24 0','none',plum,1.8)),
      dot(280,120,20,slate)+dot(280,120,10,ice)][k];
    return [board(ice)+banner('总投入 '+(n+b)+' 份','漏计 '+n+' 份')+droplet(42,97,night,1.7)+
      repeat(2,i=>{
        const y=i?121:66,c=i?teal:clay,v=i?n:b;
        return line(68,92,120,y,c,v||.5)+bar(116,y-6,118,v,10,c)+words(175,y+23,(i?'化工 ':'燃料 ')+v,100);
      })+lorry(285,75)+tap(2,(k+1)%3,item)+steps(11,n,0,0),
      '燃料投入 '+b+' 份，生产'+['塑料','合成纤维','合成橡胶'][k]+'用 '+n+' 份。只看交通会少计 '+fmt(n*100/(b+n))+'%。'];
  },'核对原料用途'];
  const soybean=()=>['选择甜菜或大豆，追踪根或种子的用途。调节模拟投料，把同一批原料与加工品类别分开计数。副产品只标去向，不估算产量。',[P('加工进度',0,100,55,'%'),C('原料',['甜菜','大豆'],1),C('显示',['主产品','含副产品'],1)],([t,k,h])=>{
    const item=k?repeat(4,j=>oval(52+(j%2)*16,72+(j>1?19:0),9,8,sand,earth,1.3)):
      path('M41 69Q40 57 59 60Q76 64 71 80L56 112Q49 93 41 69Z',ivory,clay,1.5)+stem(57,63,1.9);
    return [board(ice)+banner(k?'大豆 · 种子':'甜菜 · 肉质根','加工 '+t+'%')+item+
      arrow(94,99,146,99,teal,3)+works(169,106,1.1)+arrow(187,94,244,69,teal,3)+
      (k&&h?arrow(187,101,244,125,clay,3)+tag(295,127,'豆粕饲料',103):'')+
      tag(295,68,k?'豆油':'糖',99)+drag(0,parcel(95+t*1.49,99-30*Math.max(0,t-55)/45,.7),1.49)+
      words(71,143,'原料 1 种',124)+steps(101,t,0,0),t+'% · '+(k?'同一批大豆种子可榨油。':'这批甜菜利用肉质根制糖。')+
      (h?k?'再列豆粕饲料，原料仍为一种。':'本例只列糖，不推断其他用途。':'只显示主产品。')];
  },'核对用途和种类'];
  register([
    ["geography.gded8-upper-food","从水产品供给理解蓝色粮仓的含义","鱼虾、贝类和海带等都能为人们提供食物。它们有的来自天然水域捕捞，有的来自海水养殖。评估海洋食物供给，应分别了解海洋生物资源状况和渔业生产情况。","粤教粤人版（2022年课标修订） · 八年级上册 · 印刷第 129 页",'oceanFood'],
    ["geography.resource-origin","从天然来源和再生时间判断资源类别","水能、太阳能等在自然过程中可以不断获得，属于可再生资源。煤、石油等形成极慢，开采后很难在人类生活的时间尺度内补充，属于非可再生资源。利用可再生资源仍要考虑当地条件。","中图版（王民主编，2022年课标修订） · 七年级下册 · 印刷第 4 页",'reserve'],
    ["geography.xiang8-upper-oil-end-uses","从日用品反查石油的原料用途","石油可以炼制汽油、柴油等燃料，也能提供制造塑料、合成纤维和合成橡胶的原料。统计一个地区的石油需求，除了交通运输用油，还要考虑化工生产等用途。","湘教版（2022年课标修订） · 八年级上册 · 印刷第 79 页",'oilInputs'],
    ["geography.crop-use-columns","按利用部位和产品区分北方旱作作物","北方旱作区常见甜菜和大豆。甜菜的肉质根含糖，可作制糖原料。大豆种子能榨油，榨油后剩下的豆粕还可作饲料。按用途整理作物时，同一作物可能出现在多个栏目里。","人教版（2022年课标修订） · 八年级下册 · 印刷第15页",'soybean']
  ],{oceanFood,reserve,oilInputs,soybean});

  const industry=()=>['大庆产业变迁的模拟记录。沿年份标尺比较油田开发相关产业与新产业的产值和就业份额。试着把两年资料换成单个企业名录。数值只作证据练习。',
    [P('观察期',1,6,4,'期'),C('指标',['产值','就业']),C('资料',['分类统计','单个企业名录'])],([t,k,h])=>{
    const v=k?[8,13,12,16,20,24]:[5,7,12,21,28,32];
    const art=h?rect(111,61,150,69,paper,6)+works(144,111)+words(206,95,'新材料厂',86):repeat(6,i=>{
      const x=23+53*i,y=149-v[i];
      return tap(0,i+1,fade(i===t-1?1:.69,rect(x,49,42,100,slate,3)+rect(x,y,42,v[i],teal,2)+words(x+21,67,v[i]+'%',40,paper,12)));
    });
    return [board(ice)+banner('第 '+t+' 期 · '+(k?'就业':'产值'),h?'只有名录':'新产业 '+v[t-1]+'%')+art+
      (h?'':line(44,157,44+(t-1)*53,157,rose,2.3)+dot(44+(t-1)*53,157,4,rose))+steps(6,t,0),
      '第 '+t+' 期，研究'+(k?'就业':'产值')+'。'+(h?'企业存在不能说明所占份额。':'绿色为新产业，份额比首期增加 '+(v[t-1]-v[0])+' 个百分点。还要对照另一指标。')];
  },'核实产业变化'];
  const brazil=()=>['木材采集、矿产开采、咖啡种植沿教材示意顺序展开，不把它们视为彼此排斥的阶段。切换两份假设的咖啡产量序列，检验相同首尾是否能确定逐年变化。',
    [P('活动线索',1,3,2,'段'),C('产量资料',['无记录','等增假设','波动假设'])],([t,k])=>{
    const names=['木材采集','矿产开采','咖啡种植'],seriesA=[1,2,3,4,5],seriesB=[1,4,2,6,5];
    return [board(ice)+banner(names[t-1],k?'另表 · 假设量':'仅知顺序')+
      repeat(3,j=>tap(0,j+1,rect(11,42+39*j,153,34,j===t-1?sand:paper,5)+
        [grove(37,70,.46),peak(36,104,.36),oval(37,137,7,10,earth)+line(37,129,37,144,tea,1)][j]+words(104,64+39*j,names[j],94)))+
      frame(182,51,154,94,4,6)+
      (k?curve((k===1?seriesA:seriesB).map((v,i)=>[182+i*38.5,145-15*v]),teal,3)+
        dot(182,130,5,rose)+dot(336,70,5,rose):tag(258,103,'缺逐年数据',135))+steps(3,t,0),
      '第 '+t+' 段强调'+names[t-1]+'。'+(k?(k===1?'等增假设':'波动假设')+'的首尾均为 1、5，不能据时间轴断言中间走势。':'缺少年产量表，不能由阶段描述计算增速。')];
  },'检查时间与数据'];
  const dish=()=>['在假想地方饮食档案里，旧交易条记录外来作物，本地食谱记录怎样搭配。切换旧档案，拖动时间查看哪些事实已有证据。时间点为虚构场景。',[P('距今天',0,120,35,'年',5),C('材料',['今天的配料单','另有百年前交易条','再有六十年前食谱'],2)],([t,k])=>{
    const traded=k>0&&t<=100,recipe=k===2&&t<=60;
    return [board(ice)+banner('距今 '+t+' 年',recipe?'已见配方':traded?'只见交易':t?'证据不足':'当日配料')+
      oval(84,89,64,42,ivory,blue,2)+
      (recipe||!t?repeat(6,i=>curve(series(17,j=>[42+j*5,71+i*7+3*sin(j*97)]),dune,2.5))+repeat(6,i=>dot(60+i*10,81+i%3*9,4,clay)):words(84,94,'待核实',92))+
      repeat(3,i=>tap(1,i,tag(256,54+34*i,['现有配料','百年前交易','旧食谱'][i],147,i<=k?mint:paper)))+
      line(30,154,330,154,slate,2)+repeat(3,i=>tap(0,[120,60,0][i],dot(30+i*150,154,6,teal)))+
      drag(0,pin(330-2.5*t,154),-2.5)+slider(0,t,0,120),
      '距今 '+t+' 年。查到'+(k===2?'三份':k?'两份':'一份')+'档案。'+(traded?'交易条能证明当时已有流通。':'该时点缺早期流通记录。')+
        (recipe?'食谱证明已有本地搭配。':'不能据今天的菜谱倒推旧时做法。')];
  },'核对证据年代'];
  register([
    ["geography.daqing-new-business","从大庆产业资料区分原有基础和多元发展","油田开发带动大庆的石油采掘及相关产业发展。考察产业多样化时，要追踪新材料等行业在产值和就业中的比重，看这些行业是否逐渐成为重要的收入和就业来源。","粤教粤人版（2022年课标修订） · 八年级下册 · 印刷第 67 页",'industry'],
    ["geography.read-successive-resource-specializations-without-inventing-a-continuous-output-series","用巴西农矿产品时间轴辨认主导活动的先后","在巴西的开发历史中，木材采集、矿产开采和咖啡种植等活动曾在不同时期占有重要地位。时间轴能表示发展重心的变化。了解一种产品的产量如何变化，还需逐年记录。","人教版（2022年课标修订） · 七年级下册 · 学生用书印刷第101页",'brazil'],
    ["geography.pep-seven-upper-recipe-evidence","用地方菜的材料辨认引入与本地变化","一种作物传入后，当地人可能把它和原有主食搭配，逐渐形成新的地方吃法。今天的菜谱能说明现有做法，追查作物何时传入还可查地方志和旧时交易记录。","人教版（2022年课标修订） · 七年级上册 · 教材第 119 页",'dish']
  ],{industry,brazil,dish});

  const textile=(x,y,j,s=1)=>place(x,y,[
    dot(0,0,10,paper,sea,.5)+dot(-8,-4,8,paper,sea,.5)+dot(7,-5,9,paper,sea,.5)+stem(0,13,.86),
    oval(0,0,14,15,sand,earth,1)+repeat(5,i=>line(-8+i*4,-9,-5+i*3,9,bronze,1.5)),
    rect(-15,-9,30,20,water,2,blue,1)+frame(-14,-9,28,18,6,4,deep),
    path('M-6 -14L-17 -8L-13 0L-8 -2V13H8V-2L13 0L17 -8L6 -14Q0 -4 -6 -14Z',teal,night,1)
  ][j],s);
  const loaf=(x,y)=>place(x,y,path('M-19 6Q-22 -11 -1 -12Q19 -11 19 6L16 10H-15Z',amber,earth,1)+
    repeat(3,i=>line(i*8-10,-6,i*8-6,1,ivory,2)));
  const notePage=(x,y)=>place(x,y,rect(-14,-17,28,34,paper,2,sea,1)+repeat(4,j=>line(-8,-9+6*j,8,-9+6*j,slate,1.1)));
  const bread=()=>['五份小麦已在农场备好，面包店有订单。拖动配送时钟。让加工厂或配送车辆暂停，比较同一时刻货物停在哪里。份数跟踪订单，不计算实际出品率。',[P('时钟',0,10,5,'格'),C('条件',['正常流转','工厂暂停','配送暂停'])],([t,k])=>{
    const milled=k===1?0:clamp(t,0,5),sold=k?0:clamp(t-3,0,5),baskets=[5-milled,milled-sold,sold];
    return [board(ice)+banner('第 '+t+' 格',k===1?'加工停':k?'配送停':'正常')+
      repeat(3,j=>{
        const x=12+j*115;
        return panel(x,41,105,91,j===0?grass:ivory)+words(x+53,59,['农场','面包厂','面包店'][j],99)+
          [repeat(3,j=>cropSign(x+32+18*j,78,0,0)),works(x+50,92),depot(x+53,97,.77)][j]+
          repeat(baskets[j],i=>j?place(x+13+i*20,116,loaf(0,0),.46):cropSign(x+13+i*20,116,0,0));
      })+line(35,158,317,158,slate,2)+lorry(k?178:178+clamp((t-1)/3,0,1)*129,156,.71)+steps(11,t,0,0),
      '时钟 '+t+' 格，'+['正常流转','加工暂停','配送暂停'][k]+'。原料待加工 '+baskets[0]+' 份，成品待运 '+baskets[1]+' 份，已送达 '+sold+' 份。'];
  },'核对部门分工'];
  const garments=()=>['从棉田到衣柜有四个工位。移动半成品，分辨原料、制造与工位间的运输。抽掉一道工序，再看是否可以直接加工。',[scan(),C('流程',['完整','缺纺纱','缺织布'])],([t,k])=>{
    const at=Math.min(3,Math.floor((t+12)/33)),stop=k&&at>=k,labels=['采收棉花','纺纱','织布','制衣'];
    return [board(ice)+banner('第 '+(at+1)+' 处',stop?'前序缺失':labels[at])+
      repeat(4,i=>{
        const x=46+i*89;
        return tap(0,[0,33,67,100][i],fade(k&&i>=k?.34:1,panel(x-39,41,78,89,at===i?tea:paper)+textile(x,75,i,1.35)+words(x,116,labels[i],72)))+
          (i===k&&k?line(x-26,49,x+26,99,rose,3):'');
      })+line(46,155,313,155,slate,3,'5 5')+
      drag(0,lorry(46+2.67*t,155,.7),2.67)+steps(101,t,0,0),
      '进度 '+t+'%，工位为'+labels[at]+'。'+(k?'缺少'+labels[k]+'。':'流程完整。')+
        (stop?'当前无法由前一环节取得所需材料。':at===0?'棉田提供农业原料。':'本工位属加工制造，车辆负责运输。')];
  },'核对材料变化'];
  const chains=q=>{
    const names=[
      [['果园','果汁厂','外地商店'],['棉田','纺织厂','布店']],
      [['甲 · 设计','乙 · 加工','丙 · 销售'],['乙 · 设计','甲 · 加工','丙 · 销售']],
      [['橡胶园','橡胶加工','轮胎'],['油棕园','榨油厂','棕榈油']],
      [['森林','纸厂','纸张'],['铁矿石','钢厂','钢材']]
    ][q];
    return [[
      '沿商品路线追踪生产和配送。切换成只看运输的图层，分别查哪两段涉及原料和成品。',
      '两份模拟订单让甲乙交换设计和加工任务。切换联络线，看传图纸和运输背包的起讫地怎样变化。',
      '在热带种植园与工厂之间追踪实物。用模拟采购记录核验原料和收货点能否对应，地图只有可能路径。',
      '顺着资源加工成产品，再从成品逆向追查。放大终点图标，比较自然来源与加工品。'
    ][q],[scan(),C('对象',[['果汁','棉布'],['原分工','交换分工'],['橡胶树','油棕'],['木材制纸','铁矿炼钢']][q]),
      C('查验',[['部门','只看运输'],['图纸流','成品物流'],['仅示意','同一批记录','批号不同'],['从原料出发','倒查来源']][q],1)],([t,k,z])=>{
      const reverse=q===3&&z,list=names[k],p=reverse?100-t:t,idx=p<25?0:p<75?1:2,x=47+p*2.66;
      const pack=place(0,0,rect(-11,-12,22,26,clay,5,earth,1.5)+rect(-8,1,16,10,sand,3)+path('M-4 -12Q0 -22 5 -12','none',earth,2));
      const fruit=q===0&&!k;
      const art=[
        [fruit?tree(0,15,.94)+dot(1,-9,5,orange):textile(0,0,0),works(0,9,.96),fruit?droplet(0,5,orange):textile(0,0,2)],
        [notePage(0,0),works(0,10,.9),pack],
        [k?grove(0,17,.99):tree(0,15),works(0,9,.96),k?droplet(0,5,gold):dot(0,0,16,night)+dot(0,0,8,paper)],
        [k?peak(0,16,.48):grove(0,17,.85),works(0,9,.95),k?repeat(3,j=>rect(-18,-10+8*j,36,7,slate,1,night,.5)):notePage(0,0)]
      ][q];
      return [board(ice)+banner((q===2?['路线','同批','异批'][z]+' · ':'进度 ')+t+'%',list[idx])+
        repeat(3,j=>tap(0,reverse?100-j*50:j*50,rect(9+133*j,40,76,80,j===idx?tea:paper,8)+
          fade(q===0&&z?.36:1,place(47+133*j,68,art[j],q===3&&idx===j?1.29:1))+
          words(47+j*133,111,list[j],73)))+
        repeat(2,j=>{const a=93+133*j,b=a+41;return arrow(reverse?b:a,78,reverse?a:b,78,q===1&&z!==j?sea:teal,q===1&&z!==j?1:3)})+
        line(48,152,311,152,slate,2.5)+drag(0,q===1&&p<50?notePage(x,141):lorry(x,152,.79),reverse?-2.66:2.66)+steps(101,t,0,0),
        '进度 '+t+'%，'+(reverse?[...list].reverse():list).join(' → ')+'。'+[
          z?'当前'+(p<50?'从产地把原料送往工厂。':'把厂内成品送往商店。'):'按顺序为种植、工业加工和销售。',
          z?'成品由'+list[1].slice(0,1)+'送至丙。':'图纸由'+list[0].slice(0,1)+'交付'+list[1].slice(0,1)+'。',
          z===1?'收货单和发货单同批，可核实联系。':z?'批号不同，不能认作同一批。':'图示不能直接证明采购关系。',
          reverse?'从成品向左追查原料。':'从自然资源向右追踪加工过程。'
        ][q]];
    },'核对实物流与分工'];
  };
  register([
    ["geography.gded8-upper-chain","按原料生产、加工和运输整理产业联系","单元首页将农业生产、工业制造和交通运输放在一起。","粤教粤人版（2022年课标修订） · 八年级上册 · 教材第 90 页",'bread'],
    ["geography.gded8-upper-factory","沿原料到成品的变化辨认工业部门","棉田提供原料，纺织厂把棉花加工成纱和布，制衣厂再把布加工成衣。运输把这些环节连接起来。判断一个环节属于哪个行业，要看它实际完成的生产或服务。","粤教粤人版（2022年课标修订） · 八年级上册 · 印刷第 99 页",'garments'],
    ["geography.economic-stages","沿生活用品的来源区分农业工业和交通运输环节","从日常衣食住行追溯产品，先找原料来自哪里，再找加工环节和运输路线。一件商品往往牵涉多个经济部门。","人教版（2022年课标修订） · 八年级上册 · 目录所列第85页",'chains',0],
    ["geography.gded7-upper-chain","沿产品分工图追踪生产环节","全球化材料用产品示例表示不同地区承担的环节。","粤教粤人版（2022年课标修订） · 七年级上册 · 印刷第 114 页",'chains',1],
    ["geography.rubber-product-chain","从热带作物到加工品梳理原料联系","东南亚许多地方常年高温、水分充足，适合种植橡胶树和油棕。天然橡胶可运到工厂制造轮胎，油棕果能榨取棕榈油。交货记录能把种植园与实际加工地联系起来。","人教版（2022年课标修订） · 七年级下册 · 印刷第33页",'chains',2],
    ["geography.xiang8-upper-natural-endowments","分清自然资源与加工产品","森林、铁矿石等来自自然界，可以为人类提供原料。木材制成纸张、铁矿石冶炼加工成钢材，都经历了生产加工。沿着产品追查原料来源，就能看出生活与自然资源的联系。","湘教版（2022年课标修订） · 八年级上册 · 教材第 71 页",'chains',3]
  ],{bread,garments,chains});

  return labs;
})();
