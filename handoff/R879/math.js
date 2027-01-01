// All constructions use a common scale on both axes. Measurements are
// rounded only for display. Proofs use the defining geometric conditions.
const math879Labs=(()=>{
  const {labs,lab,range:R,choose:C,ink,jade,teal,mint,blue,sky,ochre,gold,orange,ivory,paper,
    rect,dot,line,path,txt,place,repeat,tap,drag,grip,label}=projectLabKit('math879');
  const navy='#164449',slate='#4a696a',fog='#d7e4df',leaf='#cbe9de',sun='#ffdf93',red='#ac472b',cold='#225e94',
    hot='#be532e',plum='#875786',rose='#f8dfec',citrus='#ffca65',frost='#d7e8f6',sand='#f5e4bc';
  const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
  const rad=Math.PI/180,sin=x=>Math.sin(x*rad),cos=x=>Math.cos(x*rad),deg=x=>x/rad;
  const abs=Math.abs,rt=Math.sqrt,fmt=(x,d=2)=>+x.toFixed(d),A=x=>fmt(x,1)+'°',eq=(a,b)=>abs(a-b)<1e-7;
  const add=([x,y],[u,v])=>[x+u,y+v],sub=([x,y],[u,v])=>[x-u,y-v],mul=([x,y],k)=>[x*k,y*k];
  const mix=(a,b,k=.5)=>add(a,mul(sub(b,a),k)),dist=(a,b)=>Math.hypot(...sub(b,a));
  const polar=(o,r,a)=>add(o,[r*cos(a),r*sin(a)]),aim=(a,b)=>deg(Math.atan2(b[1]-a[1],b[0]-a[0]));
  const unit=(a,b,r=1)=>mix(a,b,r/(dist(a,b)||1)),delta=x=>(x%360+540)%360-180;
  const ang=(a,o,b)=>abs(delta(aim(o,b)-aim(o,a)));
  const node=(name,text='',style='')=>{const n=document.createElement(name);n.textContent=text;n.className=style;return n};
  const zoomArchive=(root,controls,source)=>{
    const box=root.querySelector('.math879'),stage=box.querySelector('.project-stage'),caption=box.querySelector('.project-legends'),check=box.querySelector('.project-check');
    const rows=[...box.querySelectorAll('.project-row')];
    const read=()=>rows.map(row=>row.querySelector('input')?.valueAsNumber??[...row.querySelectorAll('button')].findIndex(b=>b.getAttribute('aria-pressed')==='true'));
    const details=node('details','','h879-archive'),summary=node('summary','放大图像和对照记录');
    const button=(t,fn)=>{
      const b=node('button',t);b.type='button';b.onclick=fn;return b;
    };
    const still=node('div','','h879-still'),memo=node('p'),note=node('p'),bar=node('div','','h879-tools'),status=node('span');
    let held=null,zoom=1,px=.5,py=.5,shown=false,start=null;
    function crop(){
      const svg=still.firstElementChild;if(!svg)return;
      const w=360/zoom,h=200/zoom;
      px=clamp(px,.5/zoom,1-.5/zoom);py=clamp(py,.5/zoom,1-.5/zoom);
      svg.setAttribute('viewBox',[px*360-w/2,py*200-h/2,w,h].join(' '));
      status.textContent='放大 '+zoom+' 倍';still.classList.toggle('h879-panning',zoom>1);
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
    box.append(node('small','依据 · '+source,'h879-origin'),details);
  };

  const P=(name,min,max,start,unit='',step=1,ms=4500)=>({...R(name,min,max,start,unit,step),ms});
  // Stepping the active parameter updates the same input as dragging a point.
  const playback=(root,controls)=>{
    const box=root.querySelector('.math879'),row=box.querySelector('.project-tools');
    const strips=[...row.querySelectorAll('.project-row')],stage=box.querySelector('.project-stage');
    const i=controls.findIndex(c=>c.ms);if(i<0)return;
    const {name,min,max,step,ms}=controls[i],range=strips[i].querySelector('input');
    const bar=node('div','','p879-play'),button=(t,fn)=>{const a=node('button',t);a.type='button';a.onclick=fn;return a};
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
  const words=(x,y,t,w=100,c=ink,size=14)=>txt(x,y,t,c,Math.min(size,w/Math.max(1,Array.from(String(t)).reduce((r,q)=>r+(/[A-Za-z0-9°./+−= ]/.test(q)?.62:1),0))));
  const board=(legends,art,i,x,ctrl)=>{
    const [head,...notes]=legends,u=300/(ctrl.max-ctrl.min),px=30+u*(x-ctrl.min);
    return rect(0,0,360,200,'#edf7f0',0)+rect(6,5,224,151,paper,10)+
      repeat(10,j=>repeat(7,k=>dot(18+j*22,16+k*21,1.1,'#d6e9e6')))+art+
      rect(236,5,118,151,navy,10)+words(295,27,head,109,paper,15)+
      notes.map((t,j)=>rect(243,37+38*j,104,33,[leaf,sun,paper][j],7)+words(295,59+38*j,t,97,navy,15)).join('')+
      line(30,179,330,179,'#bdd2cf',5)+line(30,179,px,179,jade,5)+
      repeat(5,j=>dot(30+75*j,179,2.5,slate))+grip(px,179,i,u);
  };
  const register=(table,models)=>{
    for(const [id,title,note,source,kind,...args] of table){
      const [prompt,controls,draw,check='核查几何依据']=models[kind](...args);
      const i=controls.findIndex(c=>c.ms);
      if(labs[id]||i<0)throw Error('Invalid R879 route '+id);
      lab(id,title,'math-879-'+kind+'-'+id.slice(5),prompt,controls,check,(v,shown)=>{
        const [art,labels,msg,reason='']=draw(v,shown);
        return [board(labels,art,i,v[i],controls[i]),msg,reason+note];
      });
      const run=labs[id].run;
      labs[id].run=(root,result,id)=>{run(root,result,id);steer(root);playback(root,controls);zoomArchive(root,controls,source)};
    }
  };
  const seg=(a,b,c=navy,w=2,dash='')=>line(...a,...b,c,w,dash);
  const guide=(a,b,c=slate)=>seg(a,b,c,1.5,'4 3');
  const poly=(pts,c=leaf,s=navy,w=2)=>path('M'+pts.join('L')+'Z',c,s,w);
  const marker=(p,t='',dx=0,dy=-10,c=navy)=>dot(...p,3.5,c,paper,1)+(t?words(p[0]+dx,p[1]+dy+4,t,27,c,13):'');
  const outer=(p,o,t,r=13,c=navy)=>marker(p,t,r*cos(aim(o,p)),r*sin(aim(o,p)),c);
  const bead=p=>dot(...p,8,paper,hot,1.5)+dot(...p,5,citrus,ochre,1)+dot(...p,16,'transparent');
  const pin=(p,pixels,i=0,vertical=false)=>drag(i,bead(p),pixels,vertical);
  const compass=(o,p,k=-1,i=0)=>'<g data-compass="'+[i,...o,k]+'">'+bead(p)+'</g>';
  const arrow=(a,b,c=navy,w=2.5)=>seg(a,b,c,w)+place(...b,path('M0 0L-9 -4V4Z',c),1,aim(a,b));
  const arc=(o,r,a,b,c=jade,w=2.4,fill='none')=>{
    const n=Math.ceil(abs(b-a)/4)||1;
    return path('M'+(fill==='none'?'':o+'L')+Array.from({length:n+1},(_,j)=>polar(o,r,a+(b-a)*j/n)).join('L')+(fill==='none'?'':'Z'),fill,c,w);
  };
  const fan=(o,r,a,b,c=jade,fill=leaf)=>arc(o,r,a,b,c,1.35,fill);
  const square=(a,o,b,r=9,c=jade)=>{
    const X=unit(o,a,r),Y=unit(o,b,r),Q=sub(add(X,Y),o);
    return seg(X,Q,c,1.8)+seg(Y,Q,c,1.8);
  };
  const markAngle=(a,o,b,r=14,c=jade,fill=leaf)=>{
    const s=aim(o,a),e=s+delta(aim(o,b)-s);
    return eq(abs(e-s),90)?square(a,o,b,r*.7,c):fan(o,r,s,e,c,fill);
  };
  const tick=(a,b,n=1,c=jade)=>place(...mix(a,b),repeat(n,j=>line(5*j-2.5*(n-1),-5,5*j-2.5*(n-1),5,c,2)),1,aim(a,b));
  const which=a=>a===0?'零角':a<90?'锐角':a===90?'直角':a<180?'钝角':a===180?'平角':a<360?'优角':'周角';
  const stage=(max=3,v=2)=>P('作图步骤',1,max,v,'步',1,4000);

  // A double-scale protractor. The chosen baseline and centre must align.
  const protractor=q=>[
    ['先估锐角还是钝角。拖动金点，从起边零刻度读数。','先定起边，拖动作图进度。标出所需刻度后再画终边。','移动目标，比较两种读法。若从另一圈读起，得到的是哪个角？','将量角器左右滑动，把中心十字对准顶点。再确认哪圈从零开始。','换另一条边作起边时，整体翻转到水平位置，重新从零读数。','先估角的范围，再切换刻度圈验证。'][q]+' 蓝字外圈，棕字内圈。',
    [q===1?stage():P('张角',10,170,[130,90,115,60,75,55][q],'°',5),
      C(q===4?'换起边':'起边',['向右','向左'],q===5?1:0),
      ...q===1?[R('作图角',20,160,65,'°',5)]:q===3?[R('中心横移',-8,8,4,'格')]:[C('读数',['外圈','内圈'],q===0?1:0)]],([n,k,t])=>{
      const a=q===1?t:n,x=q===3?t*2:0,O=[117,132],M=[117+x,132],b=k?180:0,D=k?180-a:a,U=polar(O,94,-b),V=polar(O,93,-D);
      const read=t?D:180-D,sight=q!==1||n>=2,drawn=q!==1||n===3;
      return [fan(M,92,-180,0,slate,'#e4f2f3')+arc(M,45,-180,0,paper,2,paper)+
        repeat(91,j=>seg(polar(M,j%5?87:j%15?83:80,-2*j),polar(M,92,-2*j),slate,j%5?.7:1.4))+
        (q===1||q===3?'':dot(...add(polar(M,t?48:73,t?0:-180),[0,-11]),9,sun))+
        repeat(7,j=>words(...add(polar(M,73,-30*j),[0,j%6?4:-7]),180-30*j,23,cold,11)+words(...add(polar(M,48,-30*j),[0,j%6?4:-7]),30*j,23,red,11))+
        line(M[0],124,M[0],140,slate,1.6)+line(M[0]-7,132,M[0]+7,132,slate,1.6)+
        (drawn?fan(O,32,-b,-D)+seg(O,V,hot,2.1):'')+arrow(O,U,cold)+marker(O,'O',0,14)+
        (sight?q===1?marker(V,'',0,0,red):compass(O,V,k?1:-1):''),
        [q===1?'第 '+n+' 步':which(a),k?'从左端起':'从右端起',x?'中心未对齐':q===1&&n===1?'目标 '+A(a):'外 '+A(180-D),x?'偏 '+t+' 格':q===1&&n===1?'先定零刻线':'内 '+A(D)],
        (k?'左':'右')+'端为起边。'+(q===1?'目标 '+A(a)+'。'+['中心对准顶点。','在'+(k?'外':'内')+'圈标点。','从顶点连到刻度点，得到 '+A(a)+'。'][n-1]:
          x?'中心偏 '+t+' 格，暂不能读数。夹角仍为 '+A(a)+'。':
          q===3?'顶点与中心重合，从'+(k?'外':'内')+'圈读出 '+A(a)+'。':
          '选'+(t?'内':'外')+'圈，读 '+A(read)+'。'+((k?0:1)===t?'零刻线正确。':a===90?'两圈碰巧都读 90°，仍需查起边。':'起点不在本圈零刻线，误差 '+A(abs(a-read))+'。'))];
    },'核查起边和零刻线'];
  register([
    ["math.bnu-seven-upper-measure","用估测结果检查量角器读数","先拿直角作参照，估计角比它大还是小，再选择量角器上与起始边相符的一圈刻度。","北师大版（2022课标） · 七年级上册 · 印刷第 123 页",'protractor',0],
    ["math.draw-angle-mark-terminal-ray","对准给定起边标出所需角度并连接终边","先画角的一条边并标顶点。摆量角器时使中心与顶点重合，同时让0刻度线贴着起边。沿所需一侧找到指定度数并点记号，再从顶点经过标点画第二条射线。","人教版（2022课标） · 四年级上册 · 按指定度数确定角的第二条边",'protractor',1],
    ["math.pep4a-angle-tools","先判断角的范围再选择量角工具的刻度","画角前先预想它是锐角还是钝角，对齐量角器后检查读的刻度是否落在这个范围里。","人教版（2022课标） · 四年级上册 · 教材第 37 页",'protractor',2],
    ["math.protractor-center-zero-and-scale-choice","用量角器对准顶点和起边后从正确的零读数","量角器中心点对准角的顶点，一条边对准0刻度线。视该边所在的一侧，从这一侧的0读取对应一圈刻度，沿开口到另一边读角度。先判断角小于还是大于直角，可及时发现错读一圈。","人教版（2022课标） · 四年级上册 · 量角器按顶点和零线对齐",'protractor',3],
    ["math.protractor-check-other-ray","从角的两边分别量同一个角并找出误读","量角器的中心始终对准顶点，每次都要从和起边对齐的0°开始读。换一条边作起边，角的张口没有变，读数应相同。","北京版（2022课标） · 四年级上册 · 印刷第 37 页",'protractor',4],
    ["math.use-an-estimated-angle-class-to-check-a-scale-reading","用估测出的角类别检查读数是否合理","先把待测角同直角比较，再检查量角器的读数。若本来是锐角却读成钝角，要回到起边检查所用刻度。","沪教版（五四学制，2022课标） · 四年级上册 · 印刷第 89 页",'protractor',5]
  ],{protractor});

  const arm=q=>[
    ['拖动终边，改变两边画出的长度，再核对张角。','书脊像转轴。叠上直角或平角观察两片封面的夹角。','甲、乙两组纸条方向相同。拖转轴外的金点，再改变乙的长度。','把两纸条连到同一铆钉上。转动一条使开口变小。','把上臂和前臂简化为绕肘部转动的两根杆。','让角片顶点和起边对齐，检查红边和直角的关系。','慢慢改变活动角。观察类别在什么时候改变。','给纸板角叠上直角模板。先把顶点与起边对准。'][q],
    [P('张角',15,165,[75,115,60,105,70,115,85,90][q],'°',5),
     q===7?R('顶点偏移',-3,3,2,'格'):q===5?R('偏转',0,30,15,'°',5):
       q===1||q===4||q===6?C('参照',['直角','平角']):R('活动边长',3,7,5,'格')],([a,t])=>{
      const ref=q===1||q===4||q===6,L=ref||q===5||q===7?78:t*12,O=[114,119],J=polar(O,L,-a),B=polar(O,L,0),
        b=q===5?t:0,Q=q===7?add(O,[t*5,0]):O,u=ref&&t?180:90,miss=(q===5||q===7)&&t!==0;
      return [(ref||q===5||q===7?fan(Q,67,-b,-u-b,cold,frost)+guide(Q,polar(Q,94,-b),cold)+marker(Q):
        guide(O,polar(O,94,-a))+guide(O,polar(O,94,0))+
          repeat(2,i=>repeat(7,j=>dot(...polar(O,(j+1)*12,i?-a:0),2,cold))))+
          fan(O,30,0,-a)+seg(O,B,cold,7)+seg(O,J,hot,7)+dot(...O,7,navy,paper,2)+compass(O,J)+
          words(114,145,miss?'先对齐再比较':ref?'参照 '+A(u):q===2?'虚线为甲':'转动红边',142),
        [q===1?'打开封面':q===4?'屈伸示意':q===2?'比较纸条':'量角',A(a),which(a),ref?'基准 '+A(u):q===5||q===7?miss?'尚未对齐':'已对齐':'边长 '+L/12+' 格'],
        '当前夹角 '+A(a)+'，'+which(a)+'。'+(ref?'与 '+A(u)+' 相差 '+A(abs(a-u))+'。':q===5||q===7?miss?'角片'+(q===5?'偏转 '+A(t):'顶点偏移 '+t+' 格')+'，先校准。':'已对齐，可直接与直角比较。':'边长 '+t+' 格，改变长度不会转动方向。')];
    }];
  register([
    ["math.angle-size-opening-rays-length-irrelevant","用两条边张开的程度比较角的大小","角的大小表示从一条边转到另一条边要转多少。比较两个角时可把顶点和其中一条边对齐，再看另一条边的张开情况。只把一条边画长，方向没有改，角的开口就保持。","人教版（2022课标） · 三年级上册 · 第61页起",'arm',0],
    ["math.angle-sort-by-quarter-half-turn","以直角、半周和一周的转动量给角分类","从一条边转四分之一周得到90度，是直角。大于0且小于90度是锐角，大于90而小于180度是钝角。转到180度是平角，沿同一方向完整转一周是360度，也就是周角。","人教版（2022课标） · 四年级上册 · 按转过的大小区分各类角",'arm',1],
    ["math.bnu-three-upper-narrow-arms","边的长短不决定角的大小","两种三角板上的角与动物张嘴的图示引出比较开口的办法","北师大版（2022课标） · 三年级上册 · 北师大版三年级上册第 52 页",'arm',2],
    ["math.bnu-three-upper-pivot-turn","固定活动角的顶点再改变开口","活动角的两根纸条可绕共同连接点改变张开的程度","北师大版（2022课标） · 三年级上册 · 北师大版三年级上册第 50 页",'arm',3],
    ["math.bnu-three-upper-right-benchmark","以直角为界给身体动作分类","方格图和身体动作示意把各种张开的角与直角作比较","北师大版（2022课标） · 三年级上册 · 北师大版三年级上册第 54 页",'arm',4],
    ["math.find-a-right-acute-or-obtuse-angle-by-overlaying-a-reference-corner","用同一顶点和起边比较角与直角的大小","把直角纸片的顶点与待测角顶点重合，并让纸片的一条边沿待测角的一条边。观察角内的另一条边。落在直角里面说明较小，重合说明是直角，超过纸片另一条边且张开不到一条直线说明是钝角。","人教版（2022课标） · 三年级上册 · 第61页起",'arm',5],
    ["math.moving-angle-threshold","判断逐渐张开的活动角什么时候改变类别","固定一边，慢慢把另一边向外转。张口比直角小时是锐角，刚好重合时是直角，再张开一些且没有拉成直线时是钝角。","北京版（2022课标） · 三年级上册 · 印刷第 78 页",'arm',6],
    ["math.pep3a-square-check","用三角尺的直角检验物品上的角","把三角尺的直角顶点与要量的角的顶点重合，再把一条边贴齐。另一条边也吻合，才能判断这是直角。","人教版（2022课标） · 三年级上册 · 教材第 67 页",'arm',7]
  ],{arm});

  const vertex=q=>[
    ['拖动射线，再整体换一组字母。试着交换两端的字母，观察中间的字母。','切换标出顶点或两条边。改变夹角，观察两条射线从哪里出发。','把红色直边的起点移到蓝边起点处，检验两条射线是否从一个点出发。','固定两条残边的方向，把它们向后延长到相交，检验找回的顶点。'][q],
    [P('开口',35,125,65,'°',5),q===0?C('角名',['ABC','CBA','LMN']):q===1?C('着色',['顶点','第一边','第二边']):q===2?R('错开',0,4,2,'格'):R('补回长度',0,5,2,'格')],([a,k])=>{
      const name=q===0?['ABC','CBA','LMN'][k]:'XYZ',o=[90,124],p=add(o,[0,q===2?-8*k:0]),e=polar(o,106,0),f=polar(p,q===2?65:92,-a),cut=q===3?(5-k)*10:0,s=polar(o,cut,0),j=polar(p,cut,-a),ok=eq(dist(s,j),0);
      return [(ok?fan(o,25,0,-a):'')+arrow(s,e,cold,q===1&&k===1?5:2)+arrow(j,f,hot,q===1&&k===2?5:2)+
        (q===3?guide(s,polar(o,50,0))+guide(j,polar(p,50,-a)):'')+
        compass(p,f)+outer(e,o,q===0&&k===1?'A':name[0])+words(...add(f,[0,-12]),q===0&&k===1?'C':name[2],24)+
        (ok?(q===1&&!k?dot(...o,9,sun):'')+marker(o,name[1],-11,12):marker(j)+marker(s)),
        ['共同端点',ok?'∠'+name:'待补齐',ok?'顶点 '+name[1]:'起点不同',ok?name[1]+name[0]+'、'+name[1]+name[2]:q===3?'还差 '+(5-k)+' 格':'错开 '+k+' 格'],
        '方向夹角 '+A(a)+'。'+(ok?'∠'+name+' 的顶点是 '+name[1]+'。'+(q===1?'已标出'+['顶点','第一条射线','第二条射线'][k]+'。':'两条边从同一点出发。'):q===3?'两边各还需补回 '+(5-k)+' 格。':'起点相隔 '+k+' 格，不能直接组成这个角。')];
    }];
  const overlay=q=>[
    ['拖动 OB 穿过 OC，分别观察 OB 在角内和角外时的关系。','在橙色角内从同一起边复制小角，看看剩余部分。','重合顶点和起边，拖动终边比较开口相差多少。','转动纸片，让两条起边重合，再核查另两边。','两角有没有互余或互补关系？点下方控件改变参照条件。','从两个相等总量中去掉同一个角。把一个总量改小，检验结论。'][q],
    [q===3?P('起边偏角',0,45,25,'°',5):P(q===0?'∠AOB':'第一个角',15,q===1?70:q===4?85:140,[70,35,75,0,55,50][q],'°',5),
      q===3?R('纸片角',35,85,65,'°',5):q===4?C('拼合',['直角','平角']):q===5?C('第二个总角',['180°','150°']):R(q===0?'∠AOC':'第二个角',80,155,110,'°',5)],([n,t])=>{
      const a=q===3?t:n,b=q===3?80:q===4?(t?180:90)-n:q===5?(t?150:180):t,o=[116,125],off=q===3?n:0,u=polar(o,93,-a-off),v=polar(o,90,-b),d=abs(a-b);
      const x=q===4?a+b:b;
      return [(q===5?fan(o,94,0,-180,slate,frost):'')+fan(o,75,0,-x,hot,sand)+fan(o,51,-off,-a-off)+
        seg(o,[215,125],cold)+seg(o,polar(o,86,-off),jade)+seg(o,polar(o,90,-x),hot)+seg(o,u,jade,2.7)+marker(o,'O',0,15)+
        (q===3?compass(o,polar(o,86,-off)):compass(o,u))+
        (q===0?marker([215,125],'A',0,14)+words(u[0],u[1]-12,'B',23,jade)+words(v[0],v[1]+14,'C',23,red):''),
        [q===5?'比较余量':q===0?'分割射线':'转动比角',q===5?'余 '+A(180-a):A(a),q===5?'余 '+A(b-a):A(b),
         q===5?t?'总量不等':'总量相等':q===4?t?'互补':'互余':q===3&&n?'未对齐':q===0?a===b?'重合':a<b?'在内部':'在外部':'差 '+A(d)],
        q===5?'同减 '+A(a)+' 后分别为 '+A(180-a)+'、'+A(b-a)+'。'+(t?'两总角不同，余角不等。':'两个剩余角相等。'):
          q===4?A(a)+' + '+A(b)+' = '+A(a+b)+'，两角'+(t?'互补。':'互余。'):
            '绿色 '+A(a)+'，橙色 '+A(b)+'。'+(q===3&&n?'起边还错开 '+A(n)+'，不能直接看终边差。':
              q===0?(a<b?'OB 在内部，∠AOB + ∠BOC = ∠AOC。':a===b?'两射线重合。':'OB 在外部，∠AOC + ∠COB = ∠AOB。')+'∠BOC = '+A(d)+'。':'两角相差 '+A(d)+'。')];
    }];
  register([
    ["math.angle-name-middle-letter-and-context-for-single-vertex","用三字母角名确定顶点和两条边","∠ABC用B作顶点，BA和BC作边。写同一个通常的无向角时可交换两端字母，但中间字母必须保持顶点。当一个顶点处有多个候选角时，只写顶点名称无法确定是哪两条边。","人教版（2022课标） · 七年级上册 · 第171页",'vertex',0],
    ["math.bnu-seven-upper-vertex","从角的两条边找公共端点","角由有公共端点的两条射线组成，用三个字母记角时，把表示顶点的字母放在中间。","北师大版（2022课标） · 七年级上册 · 印刷第 119 页",'vertex',1],
    ["math.joint-origin-angle-check","用共同顶点检查两条直边是否画成一个角","在纸上先点一个点，再用直尺从这里向不同方向画两条直边。如果第二条从别处开始，两条边没有相接，就要先补好共同顶点。","北京版（2022课标） · 三年级上册 · 印刷第 76 页",'vertex',2],
    ["math.pep4a-restore-angle","沿残存的两条直边延长找回角的顶点","顶点破损但两条边各留有一段直线时，可以沿原方向向缺口延长，交点就是原来的顶点。","人教版（2022课标） · 四年级上册 · 教材第 38 页",'vertex',3],
    ["math.adjacent-angle-add-subtract-check-inner-ray","确认分割射线在角内后建立角的和与差","若射线OB在较小角AOC内部，它将该角分成∠AOB与∠BOC，两小角度数相加才等于∠AOC。如果射线落在角外，应先改查哪个角的内部实际包含另一条边，再从正确的外角减去共有部分。","人教版（2022课标） · 七年级上册 · 第173页",'overlay',0],
    ["math.bnu-seven-upper-angleminus","在同侧复制小角求剩余角","从大角中减去小角，先使它们共用顶点和一条边，让小角的另一条边落在大角内部。","北师大版（2022课标） · 七年级上册 · 印刷第 134 页",'overlay',1],
    ["math.bnu-seven-upper-overlap","对齐顶点和一边比较两个角","重叠比较两个角时，除了让顶点和一边重合，还要把另两边放在公共边同侧。","北师大版（2022课标） · 七年级上册 · 印刷第 122 页",'overlay',2],
    ["math.bnu-three-upper-overlay-angle","先对准顶点和一边再比另一边","对照两只小鸟张嘴时形成的角可用纸样重叠比较","北师大版（2022课标） · 三年级上册 · 北师大版三年级上册第 51 页",'overlay',3],
    ["math.complement-supplement-identify-by-total-not-position","按两个角的度数和识别互余或互补","两角的和是90度时互为余角，和是180度时互为补角。关系只依据度数和，角不必画在同一顶点，也不必相邻。知道一个角后，用相应总量减它可求另一个角。","人教版（2022课标） · 七年级上册 · 第176页",'overlay',4],
    ["math.equal-complements-and-supplements-by-shared-total","从同一总量中减去相等的角来证明剩余角相等","若两个角分别与同一个角的和为90度，分别减掉相同部分后，两角相等。与同一个角分别构成180度也一样。若已知的是两个相等的角，分别从相同的90或180度中减去这两个等量，所得结果相等。","人教版（2022课标） · 七年级上册 · 第176页",'overlay',5]
  ],{vertex,overlay});

  const crossAngles=q=>[
    ['选中相邻的角，再用同角的补角相等解释对顶角。','固定甲角，依次转亮其余三个角。检查每一步用的是邻补还是对顶。','转动两条相交直线。把对面的角平分或按三份取一，比较子角。','让右侧射线保持水平。延伸左侧一边，检查是否满足邻补角条件。','从两条边分别找反向射线，再圈出相对的角。','先看两组邻补角，再换公共邻角检验对顶角相等。'][q],
    [P('∠AOC',30,140,[70,55,80,65,60,105][q],'°',5),
      q===1?C('观察角',['甲','乙','丙','丁'],1):q===2?C('分割∠BOD',['一半','三分之一']):q===3?R('左边偏斜',0,20,10,'°',5):q===4?C('延长',['OA','OC','两边'],2):C('公共邻角',['上方','下方'])],([a,k])=>{
      const o=[118,80],R=57,b=q===3?180-k:180,N=[0,-a,-b,-180-a],pts=N.map(t=>polar(o,R,t)),cut=q===2?a/(k?3:2):0,t=q===1?k:0;
      const f=(i,r,c,b)=>fan(o,r,N[i],N[(i+1)%4]-(i===3?360:0),c,b),n=(q===0||q===5)?(k?3:1):1;
      return [(q===3||q===0||q===5?f(n,40,hot,sand):'')+
        (q===1?f(t,34,jade,leaf):f(0,30,jade,leaf)+(q===3||q===4&&k!==2?'':f(2,30,cold,frost)))+
        repeat(4,j=>q===3&&j===3||q===4&&(k===1&&j===2||k===0&&j===3)?'':seg(o,pts[j])+outer(pts[j],o,'ACBD'[j]))+
        (q===2?fan(o,42,180,180-cut,hot,sun)+seg(o,polar(o,52,180-cut),red):'')+
        marker(o)+compass(o,unit(o,pts[1],46)),
        [q===1?'角'+label(k):q===3?'邻补条件':'对顶与邻补',A(a),q===3?'邻角 '+A(b-a):'邻角 '+A(180-a),
          q===3?'和 '+A(b):q===2?'子角 '+A(cut):q===4?k===2?'两边已延长':'还缺一边':q===1?'选中 '+A(k%2?180-a:a):'对角 '+A(a)],
        '∠AOC = '+A(a)+'。'+(q===3?'与 ∠COB 的和为 '+A(b)+'，'+(k?'OA、OB 并不反向。':'另一对边反向，构成邻补角。'):
           q===1?'从 ∠AOC 起逆时针第 '+(k+1)+' 个为 '+A(k%2?180-a:a)+'，用'+['已知角','邻补角','对顶角','邻补角'][k]+'。':
             q===2?'∠BOD 也为 '+A(a)+'，取'+(k?'三分之一':'一半')+'为 '+A(cut)+'。':
               q===4?k===2?'OB、OD 分别与 OA、OC 反向，∠BOD 是对顶角。':'已延长 '+(k?'OC':'OA')+'，还需延长另一边。':
                 (k?'∠DOA':'∠COB')+' = '+A(180-a)+'，∠AOC 和 ∠BOD 都是它的补角。')];
    }];
  const rightPair=q=>[
    ['调两个锐角的差，依照互余条件分别恢复这两个角。再改变它们的和，检查第三角是否仍为直角。','转动红边改变一个锐角。把两锐角移到一起拼，看还缺多少。','改变第一个角，调另一角使三角形恰为直角三角形。'][q],
    [q===0?P('锐角差',0,50,20,'°',2):P('第一个角',25,65,35,'°'),q===1?C('显示',['三角形','并角']):R('两角和',80,100,90,'°')],([n,k])=>{
      const s=q===1?90:k,a=q===0?(s-n)/2:n,b=s-a,c=180-s,O=[44,128],U=[190,128],V=polar(O,146*sin(b)/sin(c),-a);
      return [(q===1&&k?fan(O,91,0,-90,hot,sand)+fan(O,77,0,-a)+seg(O,U)+seg(O,[44,28])+square(U,O,[44,28])+compass(O,polar(O,77,-a)):
        poly([O,U,V],'#ecf6ef')+markAngle(U,O,V,24)+markAngle(O,U,V,24,hot,sand)+markAngle(O,V,U,14,cold,frost)+seg(O,V,red,3)+
        marker(O,'甲',0,13)+marker(U,'乙',0,13)+marker(V,'丙',0,-14)+compass(O,unit(O,V,26),q===0?-.5:-1)),
        ['三角形内角','甲 '+A(a),'乙 '+A(b),'丙 '+A(c)],
        (q===1&&k?'拼角后，':'三角形中，')+A(a)+' + '+A(b)+' = '+A(s)+'，相差 '+A(abs(a-b))+'。第三角 '+A(c)+'，'+(s===90?'两角互余。':'两角不互余。')];
    }];
  const patches=q=>[
    ['沿着直角顶点逐片摆放，换成其他角度的纸片。整周是否留缝或重叠？','两个角共用同一小角作单位。改变两角中小角的个数。','从周角均分出扇格，再高亮若干个格，比较每格和总转角。'][q],
    [q===0?P('拼片',1,6,3,'片'):q===1?P('甲',1,8,3,'个'):P('等分',4,16,10,'格'),
      q===0?C('每片角',['60°','72°','90°']):q===1?R('乙',1,8,6,'个'):R('选中',1,4,3,'格')],([n,k])=>{
      const a=q===0?[60,72,90][k]:q===1?20:360/n,u=q===1?k:n,m=n*a,o=[117,80];
      return [(q===1?repeat(2,j=>repeat(j?k:n,i=>fan([117,72+j*74],58,-10-a*i,-10-a*(i+1),j?ochre:jade,j?sand:leaf))):
        dot(...o,64,paper,slate,1)+repeat(n,j=>tap(q===0?0:1,q===0?j+1:Math.min(j+1,4),fan(o,64,-90+a*j,-90+a*(j+1),slate,(j+1)*a>360+1e-7?rose:q===2&&j<k?sun:j%2?frost:leaf)))+marker(o)),
        [q===1?'共同单位':'周角',A(a)+' / 片',q===1?'甲 '+A(m):q===2?n+' 等分':'共 '+A(m),q===1?'乙 '+A(u*a):q===2?'取 '+A(k*a):eq(m,360)?'恰好':m>360?'重叠':'留缝'],
        q===1?'甲 '+n+' 片，乙 '+k+' 片，各占 '+A(m)+' 和 '+A(u*a)+'，相差 '+abs(n-k)+' 个小角。':
          q===2?'一周分 '+n+' 格，每格为 360° ÷ '+n+'，选 '+k+' 格约为 '+A(k*a)+'。':
            n+' 片共 '+A(m)+'，'+(eq(m,360)?'恰好一周。':(m<360?'留缝 ':'重叠 ')+A(abs(m-360))+'。')];
    }];
  register([
    ["math.bnu-eight-upper-vertical-proof","由同角的补角相等推得对顶角相等","两条直线相交，对顶的两个角都与同一个邻角组成平角，所以用180度减去同一个数便得到相等的角。","北师大版（2022课标） · 八年级上册 · 印刷第 187 页",'crossAngles',0],
    ["math.crossed-lines-recover-four","由两直线交叉处一个角的度数顺次还原另外三个角","两条直线交叉成四个角。沿同一方向绕交点读，每两个紧邻的角能拼成一个平角。用180°减去已知角，得到下一个角，再重复检查。","北京版（2022课标） · 四年级上册 · 印刷第 44 页",'crossAngles',1],
    ["math.intersecting-lines-angle-chain-anchor-relations","用已知角和局部关系逐步确定交点附近的角度","两条直线相交先确定一对相等的对顶角和一对和为180度的邻补角。后来加入的射线可以把这些角继续分开，但须验明在哪个角内部。每一步用已证明的关系把未知角与已知角相连。","人教版（2022课标） · 七年级下册 · 第9页",'crossAngles',2],
    ["math.linear-pair-shared-side-opposite-unshared-rays","用公共边和互为反向射线的两边识别邻补角","邻补角要有共同顶点、一条公共边，且两个角的另两边为从同一点向相反方向延伸的射线。它们合成一个平角，所以两角互补。度数相加是180度本身不能确定位置关系。","人教版（2022课标） · 七年级下册 · 第2页",'crossAngles',3],
    ["math.vertical-angle-opposite-rays","沿两条边的反向延长线找对顶角","对顶角的两边分别是原角两边的反向延长线。多条直线相交时，先固定组成原角的两条直线，再逐边找反向射线。","浙教版（平台教材） · 七年级下册 · 印刷第 6 页",'crossAngles',4],
    ["math.vertical-angle-proof","用邻补角关系解释对顶角相等","两直线交叉时同一个旁边角和一对对顶角分别相加为 180 度。减去同一个角，可得这对角相等。","人教版（2022课标） · 七年级下册 · 第3页",'crossAngles',5],
    ["math.bnu-eight-lower-acute","利用锐角互余反查直角","三角形内两角和为90°时，剩下的角就是直角；已知直角也能反推另两个角互余。","北师大版（2022课标） · 八年级下册 · 印刷第 24 页",'rightPair',0],
    ["math.jj4a-poly-right","用两个锐角的和核对缺角","直角三角形的一个角占去90°，余下两个锐角合起来也是90°。若两个锐角相等，每个就占一半。","冀教版（2022课标） · 四年级上册 · 教材第 53 页",'rightPair',1],
    ["math.right-triangle-two-acute-angles-complement-and-converse","用两个锐角互余识别直角三角形并求未知角","三角形内角和是 180°。有一个 90° 角时，另外两角之和就是 90°；反过来，三角形若有两个角互余，余下的一个角就是直角。","人教版（2022课标） · 八年级上册 · 第14页",'rightPair',2],
    ["math.bnu-four-lower-corner-pack","用拼接点的角度和检验铺法","三角形和四边形的拼接示意展示了图案如何连续延伸","北师大版（2011课标） · 四年级下册 · 北师大版四年级下册第 77 页",'patches',0],
    ["math.bnu-four-upper-angle-repeat","用同一小角作单位比较两个角的张开程度","从直接比较过渡到用小角来量，想一想为什么需要规定共同的单位角。","北师大版（2022课标） · 四年级上册 · 北师大版四年级上册第 31 页",'patches',1],
    ["math.convert-equal-sectors-of-a-full-turn-into-degrees","由一周的等分数算出每格的角度","把周角平均分成360份，每份是1度。把它平均分成其他份数时，可以用360度除以总份数求每份的角度。","沪教版（五四学制，2022课标） · 四年级上册 · 印刷第 86 页",'patches',2]
  ],{crossAngles,rightPair,patches});

  const triangleSum=q=>[q?'三角板给出两个内角。拖动一边改变第一个角，观察第三角，再切回拼角视图。':'先将三角贴纸的两角移到平角上，再检验剩余空隙能不能放下第三角。',
    [P('甲角',35,65,50,'°'),R('乙角',35,65,55,'°'),C('对照',['三角形','拼角'],q?0:1)],([a,b,k])=>{
      const o=[117,126],u=[64,131],v=[169,131],c=180-a-b,w=polar(u,105*sin(b)/sin(c),-a);
      return [k?fan(o,89,-180,-180+b,hot,sand)+fan(o,89,-a,0)+fan(o,79,-180+b,-a,cold,frost)+seg([19,126],[215,126])+marker(o)+compass(o,polar(o,89,-a)):
        poly([u,v,w],'#ecf6ef')+markAngle(v,u,w,29)+markAngle(u,v,w,29,hot,sand)+markAngle(u,w,v,25,cold,frost)+
        compass(u,unit(u,w,40)),['拼成平角','甲 '+A(a),'乙 '+A(b),'第三角 '+A(c)],
        (k?'直线上方':'三角形内')+'，甲乙两角共 '+A(a+b)+'，第三角还占 180° − '+A(a+b)+' = '+A(c)+'。'];
    }];
  const setSquare=q=>[q?'从 30°、60°、90° 三角尺中选一角，与另一块尺的 45° 拼合。也可以只用后一块尺。':'把两块三角尺的顶点和一条直边重合。试试同侧相叠和两侧相拼。',
    [P('共边方向',-30,30,0,'°',5),C('拼法',q?['只画45°','相加','相减']:['相加','相减'],q?1:0),C('另一角',['30°','60°','90°'],1)],([b,k,t])=>{
      const n=[30,60,90][t],o=[119,83],j=k-q,a=45+b,d=b+(j===1?n:-n);
      // Acute templates have their right angle at the end of a short leg.
      const card=(x,col,s,r)=>poly([o,polar(o,r*cos(x-b),b),polar(o,r,x)],col,s,2);
      return [(j<0?'':n===90?poly([o,polar(o,59,b),polar(o,59/rt(3),d)],'#ffbe5c75',hot):card(d,'#ffbe5c90',hot,63))+
        card(a,'#72cfaa65',jade,72)+guide(o,polar(o,84,b))+arc(o,18,a,j<0?b:d,plum)+marker(o)+compass(o,polar(o,84,b),1),
        ['转动三角尺',A(45),j<0?'仅用一块':A(n),A(j<0?45:abs(d-a))],
        '共同起边转到 '+A(b)+'。'+(j<0?'先单用 45° 角。另一块待选 '+A(n)+'。':j===0?'两侧拼接得 '+A(45+n)+'。':'同侧叠合求差，外边夹角 '+A(abs(n-45))+'。')];
    }];
  const sweep=q=>[['把时针从 8 时向前拨动。比较累积转角和两次位置的较小夹角。','按一个矩为直角，半矩为 45°，比较累计角和方向。','从上方起边出发，分别沿短弧、长弧抵达动点。','蓝红两弧连接同一对端点。改变顺时针角，核查逆时针需要多少度。'][q],
    [q===0?P('经过',1,12,8,'时'):q===1?P('半矩数',1,8,3,'个'):P('顺转',15,q===2?165:345,105,'°',5),
      C('高亮',['顺转','逆转'])],([n,k])=>{
      const o=[117,80],a=q===0?n*30:q===1?n*45:n,h=q===0?150:-90,d=h+a;
      return [dot(...o,63,ivory,slate,2)+repeat(q===0?12:8,j=>seg(polar(o,55,-90+j*(q===0?30:45)),polar(o,62,-90+j*(q===0?30:45)),slate))+
        (q===0?repeat(12,j=>words(...add(polar(o,44,-90+j*30),[0,4]),j||12,20,navy,12)):'')+
        arc(o,66,h,d,cold,k?2:5)+arc(o,66,h,d-360,hot,k?5:2)+guide(o,polar(o,58,h))+
        arrow(o,polar(o,40,d))+marker(o)+compass(o,polar(o,63,d),q===0?30:q===1?45:1),
        [q===0?'时针转动':'同一终点','顺 '+A(a),'逆 '+A(360-a),'小角 '+A(Math.min(a,360-a))],
        (q===0?'从 8 时过 '+n+' 小时，时针顺转 '+A(a)+'。':q===1?n+' 个半矩为 '+A(a)+'。':'两条弧合计 360°。')+
          '高亮'+(k?'逆转 '+A(360-a):'顺转 '+A(a))+'。起止方向之间较小角 '+A(Math.min(a,360-a))+'。'];
    }];
  const diameterRay=()=>['拖动圆周点 C，过 A 作直径 AD。观察 AD 在 ∠BAC 内部、重合或外部时，圆周角该相加还是相减。',
    [P('弧 BC 圆心角',30,150,120,'°',5),C('辅助线',['隐去','直径 AD'],1)],([t,k])=>{
      const o=[117,80],a=[117,21],b=[176,80],c=polar(o,59,t),d=[117,139],z=t/2;
      return [dot(...o,59,'#f4fbfa',slate,1.5)+arc(o,59,0,t,teal,4)+fan(o,18,0,t,jade,leaf)+
        markAngle(b,a,c,24,hot,sand)+seg(a,b)+seg(a,c)+guide(o,b)+guide(o,c)+
        (k?seg(a,d,cold,2)+marker(d,'D',t>90?13:-13,1):'')+marker(a,'A',-12,0)+marker(b,'B',12,0)+marker(o,'O',-10,-4)+
        words(...add(c,[t>90?-14:14,4]),t===90&&k?'C=D':'C',26,red,13)+compass(o,c,1),
        ['过 A 作直径','圆心角 '+A(t),'∠BAC '+A(z),!k?'未作图':t===90?'重合':t>90?'内部相加':'外部相减'],
        '∠BOC = '+A(t)+'，∠BAC = '+A(z)+'。'+(k?'∠BAD = 45°。'+(t===90?'AD 与 AC 重合。':'∠CAD = '+A(abs(45-z))+'，应取'+(t>90?'和。':'差。')):'试画出直径分解圆周角。')];
  },'验证两倍关系'];
  const crease=()=>['红边绕折痕翻折。展开线、折痕、折后线成镜面对称，调折痕直到两端精确重合。',[P('折痕角',45,135,75,'°'),R('半条长度',3,6,5,'格')],([a,n])=>{
    const o=[118,80],p=polar(o,10*n,-2*a),target=polar(o,10*n,180);
    return [seg(target,o,teal,7)+guide(o,polar(o,10*n,0))+seg(polar(o,70,-a),polar(o,70,180-a),slate)+
      arc(o,22,0,-a,cold)+arc(o,22,-a,-2*a,hot)+seg(o,p,hot,4)+
      marker(target)+marker(o)+guide(p,target)+compass(o,polar(o,66,-a)),
      ['镜像对折','折痕 '+A(a),'转过 '+A(a*2),a===90?'两端重合':'端点分离'],
      '半段 '+n+' 格，折前后半段的方向相差 '+A(Math.min(2*a,360-2*a))+'，两端相距约 '+fmt(dist(p,target)/10)+' 格。'+(a===90?'折痕恰好垂直长边。':'尚未重合。')];
  }];
  register([
    ["math.bnu-five-upper-corner-gap","借助平角补出三角拼片的未知内角","大小不同的三角形提出内角和是否相同的问题，小组列表测量。","北师大版（2022课标） · 五年级上册 · 北师大版五年级上册第 21 页",'triangleSum',0],
    ["math.jj4a-poly-straight","把三个角拼成平角后找缺少的度数","三角形的三个内角可以拼成一个平角。知道其中两个角时，从180°里减去这两个角的和，就得到第三个角。","冀教版（2022课标） · 四年级上册 · 教材第 52 页",'triangleSum',1],
    ["math.bnu-seven-upper-triangletools","用两块三角尺拼出角的和差","三角尺上的固定角可以拼接或对齐重叠，外缘所成角取决于摆放方向。","北师大版（2022课标） · 七年级上册 · 印刷第 126 页",'setSquare',0],
    ["math.draw-angle-set-square-compound-part","用三角板已有的角在共同顶点拼出指定角","两块常见三角板分别有45、45、90度和30、60、90度的角。把要拼接的角放在同一个顶点，让中间一条边贴合且两个角不重叠，外侧角就是它们的和。重合一部分时也能比较角度差。","人教版（2022课标） · 四年级上册 · 第28页起",'setSquare',1],
    ["math.elapsed-clock-hand-turn","分清时针实际转过的度数和起止位置的较小夹角","时针12小时转一周360°，每走一个大格转30°。按经过的时间顺着数，不能为少走几格改从反向数。","北京版（2022课标） · 四年级上册 · 印刷第 40 页",'sweep',0],
    ["math.half-right-angle-description","把古代量角说法中的一个直角和半个直角换成度","按题注把一个直角换成90°，半个直角是45°。说多半个就加45°，少半个就减45°。再看结果是锐角、直角还是钝角。","北京版（2022课标） · 四年级上册 · 印刷第 38 页",'sweep',1],
    ["math.measure-outside-arc-by-full-turn","按弧线位置用周角减去量得的另一侧角","两条射线从同一点出发，把一周分成两部分。先看弧线在哪一侧。如果标在大于平角的一侧，就量出较小的角，再从 360° 中减去它。","人教版（2022课标） · 四年级上册 · 印刷第 34 页",'sweep',2],
    ["math.use-a-half-or-full-turn-as-a-complement-to-a-directional-rotation","用半周或一周的度数核对转动路径和余角","半周为180°，整周为360°。从同一条起始线到同一条终止线，任选一个方向转动可得到一个转角，向相反方向转到同一终点可走另一路径，两者合成一周。面对直线上的反向射线，可以用半周检查分段的角。","人教版（2022课标） · 四年级上册 · 第28页起",'sweep',3],
    ["math.extend-the-inscribed-angle-proof-by-adding-or-subtracting-angles-along-a-diameter","根据辅助射线在角内还是角外安排加法或减法证明","若新添的过顶点直径射线在原角内部，原角为两个较小角的和；若在同侧外部，则以共享该射线的两个角之差表示原角。相应弧的圆心转角也用同样运算，故二倍关系保留。","人教版（2022课标） · 九年级上册 · 第128页",'diameterRay'],
    ["math.pep4a-crease","根据折痕两侧重合判断是否形成直角","一条直线被折成两半并完全重合时，两边与折痕形成的角相等，合起来是一个平角。","人教版（2022课标） · 四年级上册 · 教材第 76 页",'crease']
  ],{triangleSum,setSquare,sweep,diameterRay,crease});

  // Positive tilt means a clockwise turn of the lower line on the page.
  // The measured lower corresponding angle therefore increases by the tilt.
  const transversal=q=>[
    ['从上方内角出发。转亮它的对顶角，再把上下两个同位角比较。','两直线始终平行。换三种角对，核实哪些相等、哪些互补。','两同旁内角的和要达到多少，才能判定平行？调下方直线直到满足。','先用对顶关系或邻补关系换角，再核查同位角。','已知同位角读数。拖动直线偏转，判断是否具备平行的充分条件。','固定两条平行线，转动截线。用平行这一已知条件推回各角。','切换角对，尝试构造一组不能推出平行的读数。','只改变截线。观察内错角，不要把同旁内角误当成等角。','先补上方邻角，再检查它是否与下角同位且相等。','以角 3 的角度作参照，调下方直线直到两个内错角都等于角 3。','先识别两角相对截线的位置。转动截线，检验分类会不会变。'][q],
    [P('同位基准角',45,135,[70,55,65,80,60,65,70,105,75,75,65][q],'°'),
      ...[1,5,7,10].includes(q)?[]:[R('下线偏转',-15,15,[0,0,10,0,5,0,-10,0,5,-10,0][q],'°')],
      ...[2,4,8,9].includes(q)?[]:[C('标出',q===0?['内错','换同位']:q===3?['内错','同旁','换同位']:['同位角','内错角','同旁内角'],q===7?1:0)]],([a,x,y],shown)=>{
      const fixed=[1,5,7,10].includes(q),b=fixed?0:x,i=fixed?x:y;
      const j=q===0?1-i:q===3?[1,2,0][i]:q===2||q===8?2:q===9?1:q===4?0:i;
      const o=[117,80],at=h=>polar(o,h/sin(a),-a),U=at(32),V=at(-32),v=a+b,u=j===2?180-a:a,forward=[1,5,7].includes(q);
      return [seg([18,48],[214,48])+seg(polar(V,V[0]-20,180+b),polar(V,215-V[0],b))+
        seg(at(-60),at(60),cold,2.3)+
        fan(U,26,[0,180,0][j],[-a,180-a,180-a][j],hot,sand)+
        fan(V,26,b,-a,jade,leaf)+
        ((shown||q===0&&i||q===3&&i===2)?arc(U,33,0,-a,plum,2):'')+
        marker(U)+marker(V)+compass(o,at(56))+
        (fixed?'':compass(V,polar(V,42,b),1,1))+
        words(28,33,'a',20)+words(28,139,'b',20),
        [['同位角','内错角','同旁内角'][j],'上 '+A(u),'下 '+A(v),j===2?'和 '+A(u+v):'差 '+A(abs(u-v))],
        ['同位角','内错角','同旁内角'][j]+'为 '+A(u)+' 和 '+A(v)+'。'+(q===8?'上角的邻补角是 '+A(a)+'。':q===9?'参照角 3 为 '+A(a)+'。':q===10?['相同方位。','夹在两线中，分居截线两侧。','夹在两线中，位于截线同侧。'][j]:'')+
        (forward?'由平行知两角'+(j===2?'互补。':'相等。'):b===0?'满足'+(j===2?'互补':'等角')+'条件，两线平行。':'下线偏 '+A(b)+'，两直线不平行。'),
        j===0?'对应位置相同，比较两个角。':j===1?'上角换为其对顶角，两角改为同位角。':'上角的邻补角是 '+A(a)+'，它与下角同位。'];
    },'补画推理所需的角'];
  register([
    ["math.bnu-eight-upper-alternate-test","把内错角相等转化为同位角相等","用第三条直线截两直线，借一对对顶角把已知相等的内错角转成相等的同位角，就可判定平行。","北师大版（2022课标） · 八年级上册 · 印刷第 190 页",'transversal',0],
    ["math.bnu-eight-upper-parallel-properties","由同位角相等推出内错角相等与同旁内角互补","已知两线平行时，可先使用同位角相等，再结合对顶角或平角关系，分别推出另外两种角关系。","北师大版（2022课标） · 八年级上册 · 印刷第 193 页",'transversal',1],
    ["math.bnu-eight-upper-supplementary-test","由同旁内角互补推出可判平行的等角","同旁内角之和为180度时，其中一个角与另一个角的邻补角相等，能得到相等的同位角。","北师大版（2022课标） · 八年级上册 · 印刷第 191 页",'transversal',2],
    ["math.derive-parallel-angle-relations-by-local-pair-substitution","用交点处对顶或邻补关系把内错角和同旁内角转成同位角","同一幅三线图上，可以用一个角在本交点的对顶角找到对应同位角位置，或用邻补角之间180度的和做转换。要证由内错或同旁条件判平行，应先把该条件转换为同位角相等。已知平行时则可从同位角相等出发，推出其他关系。","人教版（2022课标） · 七年级下册 · 第16页",'transversal',3],
    ["math.distinguish-angle-test-and-consequence","分开使用平行的判定和性质","同位角相等与两线平行可以相互推出，证明时先看哪一个是已经给出的条件。","北师大版（2022课标） · 七年级下册 · 印刷第 55 页",'transversal',4],
    ["math.distinguish-test-and-consequence-for-parallel-lines","区分平行线的判定和性质的推理方向","以角的关系为条件、平行为结论时使用判定。若平行是起点、角的关系是结论，则使用性质。先写清条件和结论再选依据。","人教版（2022课标） · 七年级下册 · 印刷第 34 页",'transversal',5],
    ["math.parallel-criteria-angle-evidence-implies-lines","从截线形成的正确角度关系推出两条直线平行","对同一截线和两条被截线，若一对同位角相等，可推出被截线平行。内错角相等或同旁内角互补也可推出平行。实际应用先辨认位置和共同截线，再验证相应的相等或互补，随后才得到平行结论。","人教版（2022课标） · 七年级下册 · 第14页",'transversal',6],
    ["math.parallel-properties-line-parallelism-implies-angle-relations","从已知两线平行推出同一截线上的角度关系","两条平行线被第三条直线所截，每对同位角相等、每对内错角相等、每对同旁内角互补。计算前辨明要找的是哪个截线上的哪一对角。性质是从已经成立的平行出发，可以给角度补充条件。","人教版（2022课标） · 七年级下册 · 第16页",'transversal',7],
    ["math.recover-parallel-angle-from-neighbor","由邻补角补出可用于判平行的同位角","图上给出的角未必直接配成同位角，先在同一交点用平角求出相邻的角。","北师大版（2022课标） · 七年级下册 · 印刷第 47 页",'transversal',8],
    ["math.route-a-parallel-line-proof-through-a-third-angle","借共同参照角补出能判定平行的内错角关系","先找出两条待判直线被同一条截线截出的内错角。若它们都等于第三个角，或都与第三个角互补，就能推出它们相等。最后使用内错角相等判定平行，参照角可以不在这对内错角中。","北京版（平台教材） · 七年级下册 · 印刷第 128 页",'transversal',9],
    ["math.transversal-angle-pairs-by-inside-and-side","用内外位置和截线两侧辨认三类角对","先找共同截线及两个交点。对应于两个交点同样位置的一对角是同位角。都在被截两线之间且分居截线两侧的是内错角。都在两线之间且在截线同一侧的是同旁内角。两线即使不平行，这些位置关系仍可识别。","人教版（2022课标） · 七年级下册 · 第8页",'transversal',10]
  ],{transversal});

  const family=q=>[
    ['保留 a 与 b 平行，改变 c 相对 b 的倾角。需要哪两个条件才能传递平行关系？','两道刻线都截同一直边。把第二道刻线调到与基准垂直，比较同位角。','过外点 P 试画两条直线。若都与基准平行，二者会有几种方向？','先让上方直线垂直基准，再观察下线也垂直时的平行关系。','固定外点 P，在平行候选上再作一条线。核对两线重合的条件。'][q],
    [P('转角',-15,15,9,'°'),R('间隔',4,7,6,'格')],([a,k])=>{
      const h=k*11,U=[128,124-h],V=[128,124],perp=q===1||q===3,third=q===0,L=[128-h*cos(65)/sin(65),124];
      return [seg([22,124],[215,124],cold,3)+
        (perp?seg([128,16],[128,145])+square([128,30],V,[215,124])+markAngle([128,14],U,polar(U,41,a),19,hot,sand):
          guide([18,U[1]],[216,U[1]],jade))+
        (q===2?seg(polar(U,27,-65),polar(L,26,115),cold)+fan(U,19,-65,a,hot,sand)+fan(L,19,-65,0,jade,leaf):'')+
        seg(polar(U,97,180+a),polar(U,78,a),red,2.6)+
        (third?line(22,98,215,98,jade,2)+words(15,101,'b',15):'')+
        marker(U,perp||third?'':'P',-9,-18)+compass(U,polar(U,75,a),1)+
        words(16,128,perp?'基':'a',18)+words(16,U[1]-4,third?'c':'',18),
        [perp?'共用基准':third?'三条直线':'外点 P','间隔 '+k+' 格',perp?'相应 '+A(90+a):'偏转 '+A(a),a?'不平行':perp||third?'平行':'重合'],
        '基准与上方标记点相距 '+k+' 格。'+(perp?'同位角分别为 90° 与 '+A(90+a)+'，'+(a?'下线和上线方向不同。':'两条线都与基准垂直，故平行。'):
          third?'a ∥ b，c 与 b 的方向差 '+A(abs(a))+'。'+(a?'不满足传递条件。':'由 b ∥ c 得 a ∥ c。'):
            (q===2?'两同位角为 65° 和 '+A(65+a)+'。':'')+'偏转 '+A(a)+'。'+(a?'两条过 P 的线只有虚线平行于 a。':'两候选重合，实际只有一条。'))];
    }];
  register([
    ["math.bnu-eight-upper-common-direction","用共同参照线传递平行关系","同一平面内两条不同直线都平行于第三条直线，可以先用截线得到同位角相等，再判定两线平行。","北师大版（2022课标） · 八年级上册 · 印刷第 194 页",'family',0],
    ["math.bnu-eight-upper-straightedge-check","以同一基准边的两个直角检验平行","在同一平面中，两条直线都垂直于同一条基准直线时，所成同位角都是直角，可以判定它们平行。","北师大版（2022课标） · 八年级上册 · 印刷第 195 页",'family',1],
    ["math.bnu-eight-upper-unique-parallel","用过外点平行线的唯一性解释同位角相等","过一个交点作与另一条直线平行的辅助线，若原来经过该点的直线也满足平行条件，两线就重合。","北师大版（2022课标） · 八年级上册 · 印刷第 192 页",'family',2],
    ["math.common-perpendicular-implies-parallel-and-transfer","用同一条垂线与平行线性质互换直角信息","若同一平面中的两条不同直线都垂直于一条直线，它们与这条截线所得同位角同为90度，可判两线平行。反向应用时，已知a平行于b，若截线垂直于a，由同位角相等可知也垂直于b。","人教版（2022课标） · 七年级下册 · 第14页",'family',3],
    ["math.parallel-through-external-point-unique-and-transitive","用过外点的平行线唯一性判断重合与平行传递","同一平面内，过已知直线外的一个点，有且只有一条直线与已知直线平行。若不同的a、b都与c平行，它们不能有共同点：否则该点就会有两条不同直线与c平行。因此在同一平面中，a、b平行。","人教版（2022课标） · 七年级下册 · 第12页",'family',4]
  ],{family});

  const shortest=q=>[
    ['上下界是平行线。拖动下端点，比较斜跨段与垂直距离。','固定两测点，把上边逐渐转平。检验在不同位置测得的间隔。','改变跨段的倾斜程度，再整体移动测点。哪种测量不受横移影响？','让两条垂直线段沿上下平行线移动，比较它们的长度。','从固定点向直线上不同点连线，找最短的一条。','已画的线段未必包含垂足。移动点 A，看看垂足在延长线上时量哪段。','从线外点 P 尝试作两条垂线。两条候选都垂直时是否还能分开？'][q]+' 每格 1 cm。',
    [q===1?P('上边偏高',-3,3,2,'格'):q===3?P('测点横移',-3,3,0,'格'):q===5?P('相对 C 横移',-3,5,3,'格'):P('下端横移',-5,5,3,'格'),
      q===2?R('平移',-2,2,0,'格'):R('基准高',4,q===1?6:8,5,'格')],([n,k])=>{
      const h=q===2?6:k,T=q===1,Y=q===3,E=q===5,pos=q===2?12*k:E?12*n:0,base=119+pos;
      const o=[base,130-12*h],b=[base,130],p=[base+12*n,130],s=12;
      const d=Math.hypot(h,n),g=[28,130],c=[119,130];
      return [repeat(17,i=>line(23+s*i,126,23+s*i,134,slate,1.2))+
        seg([16,130],[219,130],slate,1.6,E?'4 3':'')+
        (T||Y?(()=>{
          const x=Y?n*s:0,a=[67+x,130-s*h],b=[166+x,130-s*(h+(T?n:0))];
          return seg(a,b,cold)+repeat(2,i=>{
            const u=i?b:a,v=[u[0],130];
            return seg(u,v,i?hot:jade,3)+square(u,v,[v[0]+40,130])+marker(u);
          })+(T?pin(b,-s,0,true):pin(a,s));
        })() :seg(o,b,jade,2.9)+square(o,b,add(b,[-20,0]))+
           (E?seg(g,c,navy,3)+seg(c,o,hot)+marker(g,'B',0,14)+marker(c,'C',0,14)+words(o[0],o[1]-12,'A',20)+marker(b,n?'H':'',11,-10)+pin(o,s):
            (q<4?seg([16,o[1]],[219,o[1]],cold):'')+seg(o,p,hot,2.5)+marker(o,'P',0,-15)+pin(p,s))),
        [T?'间隔检验':Y?'移动测点':E?'直线 BC':'量距离','垂直 '+h+' cm',
         T?'另一处 '+(h+n)+' cm':Y?'另一处 '+h+' cm':(E?'AC ':'连线 ')+fmt(d)+' cm',
         T?n?'不平行':'平行':Y?'两处相等':E?n>0?'在延长线':n===0?'与 C 重合':'在线段上':n?'斜段较长':'垂直最短'],
        T?'两处竖直间隔 '+h+' 与 '+(h+n)+' cm。'+(n?'上边倾斜，与底边不平行。':'间隔一致，上下边平行。'):
         Y?'测点横移 '+n+' 格，两段均为 '+h+' cm，带宽不变。':
           E?'A 相对 C 横移 '+n+' 格，AC 约 '+fmt(d)+' cm。'+(n>0?'垂足 H 在 BC 的延长线上。':'垂足在线段上。')+'A 到直线的距离仍是 '+h+' cm。':
             (q===2?'整组横移 '+k+' 格。':'')+'横向偏差 '+n+' 格，跨段约 '+fmt(d)+' cm，垂距 '+h+' cm。'+(n?'斜段比垂距长。':'两段重合，过该点的垂线唯一。')];
    }];
  register([
    ["math.bnu-eight-lower-rails","用公垂线段表示两平行线间的距离","两条平行直线间的距离按垂线段的长度计算。选取不同的垂足，得到的公垂线段长度相等。","北师大版（2022课标） · 八年级下册 · 印刷第 163 页",'shortest',0],
    ["math.jj4a-poly-strip","用垂直间隔检验两条对边是否平行","两条平行线间的垂直距离处处相等。核对平行四边形时，两组对边都要检查，每组各量各的垂直间隔。","冀教版（2022课标） · 四年级上册 · 教材第 58 页",'shortest',1],
    ["math.measure-the-distance-between-parallel-lines-with-a-common-perpendicular","区分任意斜跨段与垂直跨段，证明换测点不改变平行带的宽度","两条平行线之间的距离是从一条线任一点向另一条线所作垂线段的长度。两条不同位置的公共垂线段与原平行线围成平行四边形，故等长。斜跨段一般比这一距离长。","人教版（2022课标） · 八年级下册 · 第58页",'shortest',2],
    ["math.parallel-lines-constant-perpendicular-separation","用不同位置的垂直线段检验两条平行线间距相等","取平行线上任意一点到另一条平行线作垂线，所得垂线段的长度保持相同。斜向连接两条平行线上的点可以长短不同。测间距要保持测量方向与两条线都垂直。","人教版（2022课标） · 四年级上册 · 量平行线之间的多条垂直线段",'shortest',3],
    ["math.perpendicular-distance-from-point-to-line","在同一个点连向直线的各线段中找到垂直短线","从直线外一点向它作垂线，交点叫垂足。从这个点到垂足的线段最短，所以这截长度用来表示点到直线的距离。沿其他方向接到直线上可能更长。","人教版（2022课标） · 四年级上册 · 用垂直线段量点到直线的距离",'shortest',4],
    ["math.perpendicular-foot-outside-segment","垂足落在延长线上时找准点到直线的距离","直线向两端延伸。先沿线段方向延长到足以作垂线的位置，再从指定点作垂线。点与垂足之间的长度就是所求距离，垂足可以在线段外。","北京版（平台教材） · 七年级上册 · 印刷第 139 页",'shortest',5],
    ["math.unique-perpendicular-through-given-point-in-plane","用平面内过给定点的垂线唯一性检验作图","同一平面内，给定一条直线和一个点，过该点且与已知直线垂直的直线恰有一条。垂直方向的两条反向射线合起来仍是同一条线。点可以位于已知直线上，也可以在它外面。","人教版（2022课标） · 七年级下册 · 第5页",'shortest',6]
  ],{shortest});

  const slideRule=q=>[
    ['推着三角尺沿直尺滑到外点 P，控制转动误差。平行和经过 P 须同时满足。','固定直尺，推动三角尺。比较沿红边和另两条边描线的方向。','沿基准边移动直角顶点。P 在基准线上，哪一个位置才能过 P 作垂线？','先将直角边贴紧已知线，再滑动三角尺。尝试把斜边当作靠边。'][q],
    [P(q<2?'向上滑':'向右滑',0,8,q?3:4,'格'),q===0?R('转动误差',-15,15,0,'°',5):q===1?C('描线',['红边','蓝边','斜边']):C('靠边',['直角边','斜边'])],([v,t])=>{
      const r=q<2,Y=r?120-9*v:128,X=r?55:34+10*v,a=q===0?t:0,o=[X,Y],
        // With the hypotenuse flush on the baseline both other edges are oblique.
        s=!r&&t?[X+32.4,84.8]:o,p=!r&&t?[X+90,128]:polar(s,r?96:72,a),u=!r&&t?[X,128]:polar(s,54,a-90);
      const V=r?[135,66]:[94,q===2?128:77];
      const pts=r?[o,p,polar(o,31,a+90)]:[s,p,u],j=q===1?t:!r?1:0,
        start=[pts[0],pts[0],pts[1]][j],end=[pts[1],pts[2],pts[2]][j],al=r?j===0&&!t:!t;
      const pass=r?eq((V[0]-X)*sin(a), (V[1]-Y)*cos(a)):v===6;
      return [seg([21,r?120:128],[217,r?120:128],slate,2)+
        (r?rect(29,20,26,130,sand,3,ochre)+repeat(14,i=>line(45,30+9*i,55,30+9*i,ochre,1)):
          rect(22,130,194,18,sand,3,ochre)+repeat(18,i=>line(34+10*i,131,34+10*i,139,ochre,1)))+
        poly(pts,'#ffe5ae91',slate,1.3)+square(pts[1],pts[0],pts[2])+
        seg(pts[0],pts[1],red,3)+seg(pts[0],pts[2],cold,3)+seg(start,end,j===1?cold:hot,4)+
        (r?guide(o,polar(o,119,a)):t?'':guide(o,[X,22]))+
        (q===1?'':marker(V,'P',10,-10))+pin(o,r?-9:10,0,r),
        [r?'作平行线':'作垂线',v+' 格',q===1?['红边','蓝边','斜边'][j]:al?'方向正确':'方向偏离',
         q===1?al&&v?'互相平行':al?'重合':'不平行':al&&pass?'作图完成':'继续调整'],
        '已滑 '+v+' 格。'+(q===1?['红边方向不变，'+(v?'已移开原线。':'仍与原线重合。'),'蓝边垂直原线。','斜边方向与原线不同。'][t]:
          (q===0?'转动误差 '+A(t)+'。':t?'用斜边靠线。':'用直角边靠线。')+(al?pass?'方向符合且过 P。':'方向符合，未对准 P。':'方向不满足作图条件。'))];
    }];
  const axisCross=q=>[
    ['沿基准线移动直角顶点，交替标出垂足和两条直线。','转动相交的直线。观察只有在什么角度，四个角才能相等。','沿纸框上边逐条找垂线。改变宽度，观察对角线会不会也垂直上边。'][q],
    [q===1?P('交角',35,145,75,'°',5):q===2?P('框宽',5,12,9,'格'):P('交点位置',-4,4,1,'格'),
      q===1?C('观察',['对顶角','四个角']):q===2?C('检查',['侧边','对角线','下边']):C('标出',['垂足','直线甲','直线乙'])],([n,k])=>{
      if(q===2){
        const a=[117-n*7,39],b=[117+n*7,39],c=add(b,[0,84]),d=add(a,[0,84]),t=deg(Math.atan(6/n));
        return [poly([a,b,c,d],'#edf7f0')+seg(a,b,hot,4)+
          (k===0?seg(a,d,cold,3)+seg(b,c,cold,3)+square(b,a,d)+square(a,b,c):k===1?seg(a,c,cold,3)+seg(b,d,cold,3)+markAngle(b,a,c):seg(c,d,cold,3))+
          pin(b,7),
          ['矩形纸框','宽 '+n+' 格','高 6 格',k===0?'两个直角':k===1?'约 '+A(t):'平行'],
          '框宽 '+n+' 格。'+['左右两条侧边都垂直上边。','对角线与上边成锐角，约 '+A(t)+'。','上下边平行。'][k]];
      }
      const a=q?n:90,o=[q?117:117+14*n,80],p=polar(o,60,-a),z=polar(o,60,180-a);
      return [repeat(k&&q?4:2,j=>{
        const i=k&&q?j:j*2;
        return fan(o,24,[0,-a,-180,-180-a][i],[-a,-180,-180-a,-360][i],i%2?hot:jade,i%2?sand:leaf);
      })+seg([18,80],[216,80],!q&&k===1?hot:navy,!q&&k===1?5:2)+seg(p,z,!q&&k===2?hot:cold,!q&&k===2?5:2)+
      (a===90?square(p,o,[216,80]):'')+marker(o,'P',-16,-13)+
      (q?compass(o,p):pin(o,14)),
      [q?'相交线':'垂直关系',q?'交角 '+A(a):'位置 '+n,q?['对顶 '+A(a),'邻角 '+A(180-a)][k]:['垂足 P','甲水平','乙竖直'][k],a===90?'垂直':'不垂直'],
      q?'交角 '+A(a)+'，'+(k?'邻补角 '+A(180-a)+'。':'对顶角 '+A(a)+'。')+(a===90?'四角全等，两线垂直。':'存在非直角。'):
        'P 在位置 '+n+'。'+['P 是交点，也是垂足。','水平的甲线是乙线的垂线。','竖直的乙线是甲线的垂线。'][k]];
    }];
  register([
    ["math.construct-parallel-through-point-preserve-corresponding-angle","用滑移三角尺或复制同位角过外点作平行线","用三角尺沿固定直尺滑动，可让画线的边保持原方向并经过目标外点。用尺规时可先让一条截线通过外点并交已知直线，再在外点处复制同位角。两种方法都须保持所作直线经过外点并具备平行方向。","人教版（2022课标） · 七年级下册 · 第32页",'slideRule',0],
    ["math.parallel-guide-edge","沿直尺推三角尺时保持同一边贴紧","先沿三角尺的一条边画线，让直尺靠紧它的另一条边。按住直尺，三角尺沿着直尺滑到新位置，仍沿原画线边画第二条线。这样两条线方向一致。","北京版 · 四年级下册 · 印刷第 36 页",'slideRule',1],
    ["math.perpendicular-through-mark","过给定点画垂线时判断直角顶点该放在哪里","三角尺的一条直角边应贴着已知直线。如果给定点就在直线上，直角顶点要对准它。如果点在线外，另一条直角边要经过这个点。","北京版 · 四年级下册 · 印刷第 35 页",'slideRule',2],
    ["math.set-square-perpendicular-through-point","用三角尺的直角边过指定点画已知直线的垂线","把带有直角的三角尺一条直角边沿已知直线放稳。若点不在工具的另一条直角边上，就沿已知线平移三角尺，直到另一条直角边经过该点，再沿它画线。","人教版（2022课标） · 四年级上册 · 用工具过已知点画垂线",'slideRule',3],
    ["math.perpendicular-foot-point","区分垂足这一点和经过它的两条垂线","先找题目说的两条直线，检查相交处有没有直角。两条直线互相垂直时，交点就是垂足。垂足用点名表示，不能用一条线的名字回答。","北京版 · 四年级下册 · 印刷第 34 页",'axisCross',0],
    ["math.perpendicular-intersection-four-right-angles-from-one","由相交角为直角判定两条直线垂直","两直线相交只要其中一个夹角为90度，就称两线互相垂直。其对顶角同为90度，相邻角也因互补成为90度。若已知一对邻补角相等，可先由180度的平角关系得到各90度。","人教版（2022课标） · 七年级下册 · 第4页",'axisCross',1],
    ["math.perpendicular-pairs-in-frame","逐条找出与指定线段垂直的线段","将三角尺的一条直角边沿指定线段放好，沿线寻找能贴合另一条直角边的线段。不要把别处的直角也计入。","北京版 · 四年级下册 · 印刷第 37 页",'axisCross',2]
  ],{slideRule,axisCross});

  const vertexTransfer=q=>[
    ['经过内点 P 分别作两边的平行线，交两边于 C、D。比较 ∠CPD 和它的邻角。','过折点 P 补一条平行线，分别把上、下两个角搬到折点。拖动 P 检验拼角。','拖动三角形顶点。过它作底边的平行线，把两个底角标到这条线上。'][q],
    [q===0?P('原角',35,90,65,'°'):P('顶点横坐标',80,155,130),C('辅助线',q===0?['过 P 作两线','再延长 DP']:['隐藏','作平行线','转移两角'],q?2:0)],([n,k])=>{
      if(q===0){
        const o=[30,126],c=[117,126],d=polar(o,72,-n),v=add(d,[87,0]),z=add(v,[36,0]);
        return [seg(o,polar(o,97,-n))+seg(o,[212,126])+seg(c,v,cold)+seg(d,v,cold)+
          markAngle(c,o,d)+markAngle(c,v,d,21,hot,sand)+(k?seg(v,z,plum)+markAngle(c,v,z,16,plum,rose):'')+
          marker(o,'O',-12,10)+marker(c,'C',0,14)+marker(d,'D',-12,-8)+marker(v,'P',0,-15)+compass(o,polar(o,52,-n)),
          ['过内点作图','原角 '+A(n),'∠CPD '+A(n),k?'邻 '+A(180-n):'两边平行'],
          '原角 '+A(n)+'，PC、PD 指向与原角两边分别相反，∠CPD 同为 '+A(n)+'。'+(k?'向右延长 DP，邻角为 '+A(180-n)+'。':'四边形 OCPD 两组对边平行。')];
      }
      const t=q===2,v=[n,t?52:82],u=[31,t?132:28],w=[t?205:45,132],X=[16,v[1]],Y=[220,v[1]],a=ang([211,u[1]],u,v),b=ang([t?16:213,w[1]],w,v),c=ang(u,v,w);
      return [(t?poly([u,v,w],'#ebf7f1'):line(20,28,215,28)+line(20,132,215,132)+seg(u,v)+seg(v,w))+
        (k?guide(X,Y,cold):'')+markAngle([211,u[1]],u,v,23,hot,sand)+markAngle([t?16:213,w[1]],w,v,20,jade,leaf)+
        (k===2?markAngle(X,v,u,27,hot,sand)+markAngle(t?Y:X,v,w,27,jade,leaf):'')+
        (t?markAngle(u,v,w,22,cold,frost):'')+marker(u,t?'B':'A',-11,3)+marker(w,t?'C':'B',11,5)+
        pin(v,1)+words(n,v[1]-13,t?'A':'P',20),
        [t?'拼成平角':'折线求角',A(a),A(b),'顶角 '+A(c)],
        '横坐标 '+n+'，'+['两角还在原处。','辅助线与底边平行。','两端角由内错角相等移到顶点。'][k]+
         (t?'三角形内角约 '+A(a)+'、'+A(b)+'、'+A(c)+'，精确和为 180°。':'折角约 '+A(c)+'，是 '+A(a)+' 与 '+A(b)+' 的和。')+'显示值取近似。'];
    }];
  register([
    ["math.move-an-angle-to-an-interior-point-with-two-parallel-rays","用过角内点的两条平行线辨认等角和补角","在 ∠AOB 的内部取点 P。过 P 作 PC∥OB、PD∥OA，分别交 OA 于 C、交 OB 于 D。两条射线一起反向仍给出原角，只反向一条则给出原角的补角。","人教版（2022课标） · 七年级下册 · 印刷第 37 页",'vertexTransfer',0],
    ["math.parallel-auxiliary-line-through-bend-connect-two-turns","过折点作辅助平行线，把两个交点的角搬到同一点","当折线的两端分别到达两条已知平行线时，可以过折点再作一条与它们平行的直线。两段折线分别充当截线，把两端的角复制到折点。再按这些角是否分居所选辅助射线两侧，选择相加或相减。","人教版（2022课标） · 七年级下册 · PDF文件第26页",'vertexTransfer',1],
    ["math.triangle-angle-sum-prove-by-parallel-through-vertex","过顶点作对边平行线把三个内角拼成平角","过 A 作直线 l 平行于 BC。以 AB、AC 为截线，B、C 两处内角各与 A 处一个内错角相等。这两个角与 ∠BAC 在 l 的同一侧相邻排列，共同组成平角。","人教版（2022课标） · 八年级上册 · 第12页",'vertexTransfer',2]
  ],{vertexTransfer});

  const pivot=[117,80];
  const halfTurn=(p,o,a)=>polar(o,dist(o,p),aim(o,p)+a);
  const corners=(pts,names='ABCD',o=pivot,r=13)=>pts.map((p,i)=>outer(p,o,names[i],r)).join('');
  const familyName=(right,equal)=>right&&equal?'正方形':right?'矩形':equal?'菱形':'平行四边形';
  const diagonalChart=q=>[
    ['调整两对半段。只让其中一条被平分，四边形一定是平行四边形吗？','改变两条整对角线，比较 AO 和 BO。对照整段差与半段差。','拖动蓝端点改变角度，改变 BD 长度和交点偏差。按平分、等长、垂直依次核查。','绕 O 转动轮廓。看 A、C 配对后，B 和 D 是否也能交换。','拖动 A 改变 AO，观察整个 AC。再调另一条，比较各自的两半。','保持菱形的两条对角线垂直且互相平分。拖动左右端点，分别读出两条的一半。'][q],
    [q===0?P('OD',3,8,5):q===1?P('AC',12,24,20):q===2?P('对角线夹角',45,135,65,'°',5):q===3?P('转动',0,180,140,'°',5):q===4?P('AO',4,11,7):P('AC',10,20,14),
      q===0?R('OC',5,9,7):q===1?R('BD',8,18,12):q===2?R('BD',8,16,10):q===3?R('OD',4,8,6):q===4?R('BO',3,7,5):R('BD',6,16,10),
      ...q===2?[R('OD 比 OB 多',0,2,0,'格')]:[]],([n,k,m])=>{
      const o=pivot,s=q===2||q===3||q===1?6:7,t=q===2?n:q===5?90:64;
      const a=[7,n/2,7,8,n,n/2][q],b=[6,k/2,k/2,6,k,k/2][q],c=q===0?k:a,d=q===0?n:q===2?b+m:q===3?k:b;
      const u=polar(o,a*s,180),v=polar(o,b*s,-t),w=polar(o,c*s,0),z=polar(o,d*s,180-t),pts=[u,v,w,z];
      const ok=a===c&&b===d,name=ok?familyName(a===b,t===90):'未平分';
      return [poly(pts,'#e7f3ec')+seg(u,w,hot,2.6)+seg(v,z,cold,2.6)+
        (a===c?tick(u,o)+tick(o,w):'')+(b===d?tick(v,o,2,cold)+tick(o,z,2,cold):'')+
        (t===90?square(v,o,w):q===2?fan(o,19,0,-t,cold,frost):'')+
        (q===3?poly(pts.map(p=>halfTurn(p,o,n)),'#efaa6355',red,2):'')+
        corners(pts)+marker(o,'O',-10,-12)+
        (q===2?compass(o,v):q===3?compass(o,halfTurn(u,o,n),1):q===0?pin(z,s*sin(t),0,true):pin(u,q===4?-s:-s/2))+
        (q===0?pin(w,s,1):q===2?'':q===3?pin(z,s*sin(t),1,true):''),
        q===0?['交点 O','AO、OC '+a+' / '+c,'BO、OD '+b+' / '+d,name]:
          q===2?['条件检验',ok?'互相平分':'BD 未平分','夹角 '+A(t),name]:
          q===3?['转过 '+A(n),'AO = OC',b===d?'BO = OD':'BO ≠ OD',n!==180?'继续转动':ok?'半转重合':'半转错位']:
          ['两条对角线','AO = '+a,'BO = '+b,q===1?'差 '+fmt(abs(a-b)):'AC = '+(a+c)],
        'AO、OC 分别为 '+a+'、'+c+'，BO、OD 分别为 '+b+'、'+d+'。'+
          (q===3?'转过 '+A(n)+'，B 的像到 D 约 '+fmt(dist(halfTurn(v,o,n),z)/s)+'。':
           q===1?'全长差 '+abs(2*a-2*b)+'，半段差 '+abs(a-b)+'。':
             q===2?'AC = '+(2*a)+'，BD = '+(b+d)+'，∠BOC = '+A(t)+'。':'AC = '+(a+c)+'，BD = '+(b+d)+'。')+
          (ok?'互相平分。由图中条件可知是'+name+'。':'交点并非两条对角线共同中点，不是平行四边形。')];
    },'核查两组半段'];
  const diaSteps=()=>['按顺序定 AC，作中垂线，在两侧截取半长，再连接四个端点。改变任一全长，核对菱形的边。',[stage(4,3),R('AC 全长',10,22,16,'格',2),R('BD 全长',6,16,10,'格',2)],([j,a,b])=>{
    const o=pivot,u=polar(o,a*3.5,180),v=polar(o,b*3.5,-90),w=polar(o,a*3.5,0),z=polar(o,b*3.5,90);
    return [(j===4?poly([u,v,w,z])+tick(u,v)+tick(v,w)+tick(w,z)+tick(z,u):'')+
      seg(u,w,cold)+outer(u,o,'A')+outer(w,o,'C')+
      (j>1?guide([117,15],[117,145])+square(v,o,w)+tick(u,o)+tick(o,w)+marker(o,'O',-12,-12):'')+
      (j>2?seg(v,z,hot)+tick(v,o,2,hot)+tick(o,z,2,hot)+outer(v,o,'B')+outer(z,o,'D')+pin(v,-3.5,2,true):'')+pin(u,-3.5,1),
      ['第 '+j+' 步','AC '+a+' 格',j>1?'一半 '+a/2:'先取中点',j>2?'OB '+b/2:'待作 '+b+' 格'],
      '给定 AC = '+a+'，BD = '+b+'。'+['先画 AC。','O 为中点，AO = OC = '+a/2+'，过 O 作垂线。','在两侧各取 '+b/2+'，不把全长当作半长。','两条对角线垂直且平分，各边约 '+fmt(Math.hypot(a,b)/2)+' 格。'][j-1]];
  },'验证作出的图形'];
  const shrink=q=>[q?'菱形中心到四顶点的中点连起来后，内图周长会变多少？把取点比例从一半改成其他分数，检验关系。':'从中心 O 沿每一条半对角线截取相同比例。比较新旧半段和中点位置。',
    [P('截取份数',1,5,3,'份'),q?R('半对角线 AO',5,10,8,'格'):R('对角线 AC',12,24,18,'格',2)],([n,k])=>{
      const o=pivot,a=q?k:k/2,s=7,b=6,V=[polar(o,a*s,180),polar(o,b*s,q?-90:-60),polar(o,a*s,0),polar(o,b*s,q?90:120)],f=n/6,J=V.map(p=>mix(o,p,f)),m=4*Math.hypot(a,b);
      return [poly(V,'#e8f4ed')+seg(V[0],V[2],slate,1.5)+seg(V[1],V[3],slate,1.5)+
        poly(J,'#fec36b88',red)+corners(V)+marker(o)+repeat(4,i=>marker(J[i],'',0,0,red))+
        pin(J[2],s*a/6)+pin(V[0],q?-s:-s/2,1),
        ['六等分','取 '+n+' / 6',q?'外周长 '+fmt(m):'AO = '+a,q?'内周长 '+fmt(m*f):'新半段 '+fmt(a*f)],
        '取每个半段的 '+n+'/6。'+(q?'外图周长约 '+fmt(m)+' 格，内图周长约 '+fmt(m*f)+' 格。':'原 AC = '+k+' 格，新半段约 '+fmt(f*a)+' 格。两个方向都仍关于 O 对称。')];
    }];
  register([
    ["math.bnu-eight-lower-double-mid","用四条半对角线判定共同中点","要由对角线判定平行四边形，交点应当同时是两条对角线的中点。只平分一条对角线还不够。","北师大版（2022课标） · 八年级下册 · 印刷第 162 页",'diagonalChart',0],
    ["math.bnu-eight-lower-halves","区分对角线互相平分和两条等长","平行四边形的两条对角线互相平分，即交点平分每一条对角线。分别位于不同对角线上的半段未必一样长。","北师大版（2022课标） · 八年级下册 · 印刷第 155 页",'diagonalChart',1],
    ["math.certify-a-square-from-bisecting-equal-perpendicular-diagonals-and-test-missing-conditions","按平分先判平行四边形、等长判矩形、垂直判菱形的顺序建立证据","若普通凸四边形的两对角线互相平分、等长且垂直，先判平行四边形，再分别判为矩形与菱形，所以是正方形。已经给定平行四边形时，平分条件自动满足。","人教版（2022课标） · 八年级下册 · 第78页",'diagonalChart',2],
    ["math.identify-central-symmetry-in-quadrilaterals-from-diagonal-midpoints","从顶点配对与对角线中点核验四边形能否半转重合","简单非退化凸四边形若绕某点半转成为自身，边界次序保持，两个相对顶点分别交换。因而其两条对角线有同一中点。逆向用这个中点把相对顶点和对应边都配对。","人教版（2022课标） · 九年级上册 · 第102页",'diagonalChart',3],
    ["math.parallelogram-diagonals-bisect","用对角线中点关系识别平行四边形","平行四边形的两条对角线互相平分。反过来，在合适的四边形中，两条对角线互相平分可以用来判定平行四边形。","人教版（2022课标） · 八年级下册 · 第57页",'diagonalChart',4],
    ["math.rhombus-diagonal-half-pair","分别对半计算菱形的两条对角线","菱形的对角线互相垂直平分。交点平分每一条对角线，不同对角线的一半不一定等长。","鲁教版（五四学制，平台教材） · 八年级下册 · 印刷第 3 页",'diagonalChart',5],
    ["math.construct-a-rhombus-from-two-full-diagonal-lengths-using-a-common-perpendicular-midpoint","在第一对角线的中点作垂线，向两侧各取第二对角线的一半再连边","给定两条大于零的对角线全长 d₁、d₂，先作长 d₁ 的线段，定其中点 O 并作垂线。沿垂线在 O 两侧各取 d₂/2，最后交替连接两个对角方向的四个端点。得到的四边形因对角线互相平分且垂直而为菱形。","人教版（2022课标） · 八年级下册 · 第82页",'diaSteps'],
    ["math.bnu-eight-lower-fractions-mid","在半对角线上按相同比例截取线段","在两条对角线的四个半段上，从交点起按相同比例截取，便可得到两对以原交点为中点的新线段。","北师大版（2022课标） · 八年级下册 · 印刷第 169 页",'shrink',0],
    ["math.halve-rhombus-radii-to-build-inner-copy","连接菱形中心到各顶点的中点判断内图边长","相邻两条半对角线上的中点连线是三角形的中位线，长为相应外边的一半。四条内边因此等长。","北师大版（2022课标） · 九年级上册 · 印刷第 10 页",'shrink',1]
  ],{diagonalChart,diaSteps,shrink});

  const parallelogram=(w=110,h=68,t=64,o=pivot)=>{
    const side=polar([0,0],h,-t),a=sub(o,mul(add([w,0],side),.5)),b=add(a,[w,0]),d=add(a,side);
    return [a,b,add(d,[w,0]),d];
  };
  const quadAngle=(s,i,h=18,c=jade,f=leaf)=>markAngle(s[(i+1)%4],s[i],s[(i+3)%4],h,c,f);
  const quadSum=q=>[
    ['拖动 A 旁的金点改变第一组角，保持两组对角分别相等。标出邻角和，检验两组平行关系。','左边一对直角保持不变。调节右边倾斜程度，看看第三个角变为直角后还缺什么。','设平行四边形的一个角是直角。检验其余三角，再改变给定值。','由平行关系选择同旁内角。换一组对边作参照，检验其余两角。','用四边形角和反推。先按相等对角配对，再把角和拆成两份，最后找出平行线。'][q],
    [P('基准角',50,130,[75,70,90,65,110][q],'°',5),
      q===4?C('推理',['配对','对半','判平行']):C('标出',q===1?['已有直角','另两角']:['一对对角','相邻角','四角'])],([a,k])=>{
      const h=64,t=q===1?[90,a,180-a,90]:[a,180-a,a,180-a],base=[152,112];
      const pts=q===1?[[43,112],base,[152-h*cos(a)/sin(a),48],[43,48]]:parallelogram(95,72,a);
      const colors=q===1?k?[1,2]:[0,3]:k===0?[0,2]:k===1?[0,1]:[0,1,2,3];
      return [poly(pts,'#edf7ee')+
        colors.map(i=>quadAngle(pts,i,18,i%2?hot:jade,i%2?sand:leaf)).join('')+
        corners(pts)+(q===1?compass(pts[1],unit(pts[1],pts[2],36),1):
          compass(pivot,polar(pivot,36,-a)))+
        (q===1?'':seg(pts[0],pts[3],cold,2)),
        [q===1?'直角检验':q===4?['合并','拆分','推断'][k]:'邻角与对角','A '+A(t[0])+' B '+A(t[1]),'C '+A(t[2])+' D '+A(t[3]),
          q===1?a===90?'是矩形':'仅两个直角':k===0?'对角相等':'A+B=180°'],
        '∠A、B、C、D 依次为 '+t.map(x=>A(x)).join('、')+'。'+
          (q===1?(k?'∠B + ∠C = 180°。':'∠A、∠D 各 90°。')+(a===90?'四个直角使两组对边各自平行。':'仅两个直角还不够。'):
            [0,4].includes(q)?['两组对角分别相等。','2 × (∠A + ∠B) = 360°。','∠A 与 ∠B 互补且 ∠A 与 ∠D 互补，两组对边分别平行。'][k]:
            ['对角相等。','邻角互补。',a===90?'四角都是直角，成为矩形。':'两组对角相等，邻角互补。'][k])];
    }];
  const sides=q=>[
    ['活动框一组对边固定竖直。拖动另一边，跟踪两根竖杆与水平线的夹角。','改变长边，利用对边相等恢复四边。再核查角度关系。','拉动方框，比较小棒的长短，看看两条彩线会不会一样长。','分别标亮两根长棒与两根短棒。转动一条边，看相对位置会不会改变。','拖动邻边让它和底边等长。再改变夹角，检查菱形的必要条件。','按顺序点亮一对边或两个角。顶点名称顺序不随图形变形而改变。','伸缩架装有四根刚性杆。改变张角，对照两条对角线和每根杆的长度。'][q],
    [q===2||q===3?P('活动框位置',1,19,q===2?10:4,'档'):P('张角',45,135,[65,60,90,60,70,70,105][q],'°',5),
     q===0?R('竖杆',4,7,6,'格'):q===1?R('长边',9,13,11,'格'):q===2||q===6?R('杆长',8,12,10,'格'):q===4?R('邻边',6,12,8,'格'):C('着色',q===5?['甲乙及对边','乙丙及对边','甲、丙两角']:['长棒','短棒'])],([j,k])=>{
      const low=q===2||q===3,n=low?40+5*j:j,rod=q===2||q===6,space=q===0?11:rod?7:9,w=rod?k:q===0?9:q===1?k:10,h=q===0||rod||q===4?k:7;
      const s=parallelogram(w*space,h*space,n),pts=q===0?parallelogram(k*9,78,n).map(p=>halfTurn(p,pivot,90)):s;
      const [u,v,b,d]=pts,m=(q===3||q===5)&&k===1?1:0;
      const x=dist(u,b)/space,y=dist(v,d)/space;
      return [poly(pts,'#edf6f5')+
        (rod?seg(u,b,cold,1.9)+seg(v,d,hot,1.9)+repeat(4,i=>seg(pts[i],pts[(i+1)%4],slate,5)+tick(pts[i],pts[(i+1)%4])):
          q===5&&k===2?quadAngle(pts,0)+quadAngle(pts,2):
            repeat(2,i=>seg(pts[m+2*i],pts[(m+2*i+1)%4],hot,4)+tick(pts[m+2*i],pts[(m+2*i+1)%4])))+
        (q===0?guide(u,[218,u[1]])+square([218,u[1]],u,v):quadAngle(pts,0))+
        (low?'':corners(pts,q===5?'甲乙丙丁':'ABCD'))+compass(pivot,mix(d,b),low?-5:-1),
        q===2?['拉动方框','每棒 '+k+' 格','四棒一样长',n===90?'彩线等长':n<90?'蓝线较长':'红线较长']:q===3?['两组对边','长棒 10 格','短棒 7 格',k?'观察短棒':'观察长棒']:
        [rod?'硬杆连动':q===0?'竖直参照':'两组对边',rod?'杆 '+k+' 格':(q===5?'甲乙 ':'AB ')+(q===0?k:w)+' 格',
         rod?'AC '+fmt(x):q===0?'与水平 90°':(q===5?'乙丙 ':'BC ')+h+' 格',
         rod?'BD '+fmt(y):q===4?w===h?'邻边相等':'长短不同':A(n)],
        q===2?'拉到第 '+j+' 档，小棒仍各长 '+k+' 格。'+(n===90?'两条彩线一样长。':n<90?'蓝线较长。':'红线较长。'):q===3?'第 '+j+' 档，'+(k?'两根短棒各长 7 格。':'两根长棒各长 10 格。')+'一样长的小棒在相对的位置。':'张角 '+A(n)+'。'+(rod?'每根杆 '+k+' 格，对角线 AC、BD 约为 '+fmt(x)+'、'+fmt(y)+' 格。周长保持 '+4*k+' 格。':
          q===0?'竖杆 '+k+' 格，左右两根都垂直于水平线。':
            q===1?'AB + CD = '+2*w+' 格，另一组对边各 '+h+' 格，邻角 '+A(180-n)+'。':
              q===4?'两邻边 '+w+' 与 '+h+' 格。'+(w===h?'结合对边相等，四边相等。':'邻边不同长，不能成为菱形。'):
                k===2?'甲、丙均为 '+A(n)+'。':(k?'短棒':'长棒')+'互为对边，各 '+(k?h:w)+' 格。')];
    }];
  register([
    ["math.bnu-eight-lower-angle-rule","借两组对角相等推出两组对边平行","若四边形两组对角分别相等，借内角和可得相邻两角互补，进而推出两组对边分别平行。","北师大版（2022课标） · 八年级下册 · 印刷第 167 页",'quadSum',0],
    ["math.certify-a-rectangle-from-three-right-angles-and-reject-incomplete-corner-checks","用四边形内角和补出第四角，再用平行理由推出矩形","普通凸四边形若有三个直角，角和 360° 使第四角也是 90°。此时相对两边同垂直于某条邻边而分别平行，四边形成为矩形。","人教版（2022课标） · 八年级下册 · 第71页",'quadSum',1],
    ["math.derive-four-right-angles-from-a-single-right-angle-in-a-parallelogram","用对角相等和邻角互补逐一推得其余三个角为直角，核查给定前提","有一个角为直角的平行四边形是矩形。在平行四边形里，对角等大，邻角和 180°，所以一个角为 90° 时其余三个也都是 90°。","人教版（2022课标） · 八年级下册 · 第68页",'quadSum',2],
    ["math.derive-opposite-angle-equality-and-adjacent-supplementarity-in-parallelograms","利用一组平行线同旁内角互补，推出两个对角相等并求未标角","平行四边形的相邻内角是平行线截得的同旁内角，和为 180°。两个相对角各自与同一个角互补，故相等。","人教版（2022课标） · 八年级下册 · 第56页",'quadSum',3],
    ["math.derive-two-parallel-side-pairs-from-equality-of-both-opposite-angle-pairs","先将两组相等对角合进四边形角和，得出相邻角互补，再分别判平行","若凸四边形 ∠A＝∠C 且 ∠B＝∠D，四角和 360° 给出 ∠A＋∠B＝180°，相邻的 ∠B＋∠C 也等于 180°。按同旁内角互补可推出两组对边分别平行。","人教版（2022课标） · 八年级下册 · 第53页",'quadSum',4],
    ["math.bnu-eight-lower-frame","平行四边形框架变形时保持方向的条件","用平行四边形模型观察连杆，固定的一条边若保持竖直，在仍为平行四边形的各个位置，其对边也会保持竖直。","北师大版（2022课标） · 八年级下册 · 印刷第 166 页",'sides',0],
    ["math.bnu-eight-lower-opposite","由对边相等和邻角互补恢复边角","平行四边形的一条对角线把它分为两个全等三角形，从而得出对边相等、对角相等。相邻内角之和是平角。","北师大版（2022课标） · 八年级下册 · 印刷第 154 页",'sides',1],
    ["math.bnu-two-lower-frame-change","拉动活动框找变与不变","拉动用小棒搭出的活动框，对照方格图看边长是否跟着变化。","北师大版（2022课标） · 二年级下册 · 北师大版二年级下册第 54 页",'sides',2],
    ["math.bnu-two-lower-parallel-pair","看平行四边形的两组对边","对照小棒搭出的四边形，观察每一组相对的边朝向和长短。","北师大版（2022课标） · 二年级下册 · 北师大版二年级下册第 53 页",'sides',3],
    ["math.establish-a-rhombus-from-equal-adjacent-sides-in-a-parallelogram-or-four-equal-sides","在平行四边形中把一组邻边等长传到四边，或从普通四边形四边相等先证平行四边形","菱形是有一组邻边相等的平行四边形，此时对边相等会使四边全等。若一个凸四边形本来四边都相等，则先用两组对边分别等长判平行四边形，再得到菱形。","人教版（2022课标） · 八年级下册 · 第74页",'sides',4],
    ["math.pep4a-opposite","按顶点顺序找平行四边形的对边和对角","沿边一圈依次标出四个顶点。没有公共顶点的是对边，隔一个顶点的是对角。","人教版（2022课标） · 四年级上册 · 教材第 79 页",'sides',5],
    ["math.track-what-stays-fixed-in-a-folding-rhombus","跟踪伸缩架张合时边、角和两条对角线的变化","忽略杆的形变，先给四根杆标上固定长度。张合时只让接头转动，观察框的宽和高。框的四边都没有换，周长不变，原来的角度和对角线长可以改变。","青岛版（平台教材） · 八年级下册 · 印刷第 4 页",'sides',6]
  ],{quadSum,sides});

  const construction=q=>[
    ['给定 A、B、D，把 AB 和 AD 当作邻边。拖动步骤，观察哪两条平行线相交于 C。','过下边两点分别作垂线到上边，得到两个垂足。试试改变底边，看看两条垂线段的长度。','从一个直角开始。先确定长和宽，再过两边端点画平行线补齐长方形。','将 AB 绕 A 转过给定角得到 D，再把 B 沿 AD 方向平移等距离得到 C。'][q],
    [stage(4,3),q===0||q===3?R('∠DAB',45,120,60,'°',5):R('高',4,9,7,'格'),R('底边长',6,10,8,'格')],([n,t,w])=>{
      const a=q===0||q===3?t:90,m=q===3?w:q===0?7:t,pts=parallelogram(w*10,m*10,a),[u,v,b,d]=pts;
      const fixed=q===1||q===2,verb=q===0?'过 B 作 AD 的平行线':q===1?'过 B 作第二条垂线':q===2?'过 D 作 AB 的平行线':'把 B 沿 AD 平移到 C';
      return [(q===1?guide([17,u[1]],[218,u[1]])+guide([17,d[1]],[218,d[1]]):'')+
        (n===4?poly(pts):'')+seg(u,v,cold,3)+
        (q===0||n>=2?seg(u,d,jade,3)+outer(d,pivot,q===1?'C':'D'):q===2?guide(u,unit(u,d,78)):'')+
        (q===3&&n>=2?arc(u,w*10,0,-t,slate,1.2)+tick(u,d)+tick(u,v):'')+
        (n>=3?(q===2?seg(d,b,hot,3):arrow(v,b,hot,3))+
          (fixed&&q!==2?square(u,v,b):''):'')+
        (n===4?seg(q===2?v:d,b,hot)+outer(b,pivot,q===1?'D':'C'):'')+
        (n>=2||q===2?markAngle(d,u,v,16):'')+
        outer(u,pivot,'A')+outer(v,pivot,'B',16)+
        (!fixed&&(q===0||n>=2)&&n<4?guide(d,mix(d,b)):'')+
        (fixed?pin(mix(u,v),5,1,true):n>=2||q===0?compass(pivot,mix(d,b),-1,1):'')+
        pin(v,q===3?5*(1-cos(a)):5,2),
        ['第 '+n+' 步','AB '+w+' 格',fixed?'高 '+m+' 格':'∠A '+A(a),
          ['给定条件',q===3?'旋转':'确定邻边',q===3?'平移':'过点作线',q===3?'菱形':fixed?'矩形':'平行四边形'][n-1]],
        'AB 长 '+w+' 格，'+(fixed?'高 '+m+' 格。':'∠DAB = '+A(a)+'。')+
          [q===2?'先作直角。':q===0?'给出两条邻边。':'确定底边。',q===3?'旋转保持距离，AB = AD。':q===1?'过 A 作垂线段 AC。':'沿另一边量取 '+m+' 格。',verb+'。',q===1?'两垂距相等，AC = BD = '+m+' 格。':q===3?'四边均为 '+w+' 格。':'两组对边分别平行。'][n-1]];
    },'核对作图条件'];
  const fourth=q=>[q?'拖动共同顶点的选择。把两条已知邻边分别平移到对端，找到三种不同的补法。':'三点次序未定时，谁是邻边的公共端点？点选候选，或演示三次补点，拖动顶点观察变化。',
    [P('候选序号',1,3,q?2:1,'',1,2800),R('上点偏移',-2,2,0,'格'),C('范围',['单个','三个'],q)],([n,k,t])=>{
      const v=[[85,99],[149,99],[117+9*k,60]],m=n-1;
      const f=j=>sub(add(v[(j+1)%3],v[(j+2)%3]),v[j]),a=v[m],b=v[(m+1)%3],d=v[(m+2)%3],c=f(m);
      return [(t?repeat(3,j=>guide(v[(j+1)%3],f(j))+guide(v[(j+2)%3],f(j))+marker(f(j))):'')+
        poly([a,b,c,d],'#deefd9b3')+arrow(a,b,cold)+arrow(d,c,cold)+arrow(a,d,hot)+arrow(b,c,hot)+
        guide(a,c)+guide(b,d)+marker(mix(a,c))+marker(c,'X',0,m===2?10:-12)+
        repeat(3,j=>tap(0,j+1,dot(...v[j],7,j===m?gold:paper,navy,2)+words(v[j][0],v[j][1]+(j===2?-12:19),'ABD'[j],20)))+
        pin(v[2],9,1),
        ['第 '+n+' 种','共点 '+'ABD'[m],'上偏 '+k+' 格',t?'全部候选':'单个候选'],
        '上点偏移 '+k+' 格。以 '+'ABD'[m]+' 为公共端点，连接两邻边。X 与该端点的中点，也是另两点的中点。'+(t?'此时能看到三个不同位置。':'更换公共端点，X 会移动。')];
    },'核查三种构造'];
  const rotatedTriangle=()=>['沿水平边的中点 O 半转。保持两端点不变，改变上方顶点的位置，检验什么时候拼成矩形、菱形或正方形。',
    [P('转动',0,180,135,'°',5),R('顶点横移',-3,3,0,'格'),R('顶点高度',3,6,5,'格')],([n,k,h])=>{
      const o=pivot,a=[67,80],b=[167,80],v=[117+10*k,80-10*h],r=[a,b,v].map(p=>halfTurn(p,o,n)),right=k*k+h*h===25;
      return [poly([a,b,v],'#daf0e5')+markAngle(a,v,b,12)+poly(r,'#f5c07599',red)+arc(o,27,0,n,plum)+
        (k?'':tick(a,v)+tick(b,v))+guide(o,v)+guide(o,r[2])+marker(o,'O',-9,13)+
        outer(a,o,'A')+outer(b,o,'B')+pin(v,10,1)+compass(o,r[2],1),
        ['半转拼合','转过 '+A(n),'顶角 '+A(ang(a,v,b)),n===180?familyName(right,!k):'尚未拼合'],
        '顶点横移 '+k+' 格，高 '+h+' 格，转过 '+A(n)+'。'+(n===180?'外形为'+familyName(right,!k)+'。'+(right?'共用的边是直角三角形的斜边。':'顶角不是直角。'):'半转到 180° 时两端互换。')];
  }];
  register([
    ["math.bnu-eight-lower-draw","过两邻边端点作平行线补全图形","已知一个顶点和从它出发的两条邻边，过每个外端点作另一条邻边的平行线，两条新直线的交点确定第四个顶点。","北师大版（2022课标） · 八年级下册 · 印刷第 159 页",'construction',0],
    ["math.bnu-eight-lower-same-height","用同向垂线段构造矩形","从一条平行线上两个不同的点向另一条平行线分别作垂线段，两段平行且等长，四个端点可按顺序连成矩形。","北师大版（2022课标） · 八年级下册 · 印刷第 164 页",'construction',1],
    ["math.construct-a-rectangle-from-two-given-lengths-by-transferring-them-onto-perpendicular-rays","把给定的长宽截在直角两臂上，再补出第四个顶点","长与宽共用一个顶点，两条边垂直。定下它们的两个远端后，各过一个远端作所在边的垂线，交点就是第四个顶点。","人教版（2022课标） · 四年级上册 · 印刷第 75 页",'construction',2],
    ["math.construct-a-rhombus-from-a-side-and-an-included-angle-by-rotation-and-translation","给定一条边和邻边夹角，用旋转和平移补全菱形","两条邻边等长仍不能唯一指定第四顶点。让原边平移到对边位置，可同时得到平行和等长。","人教版（2022课标） · 九年级上册 · 印刷第 111 页",'construction',3],
    ["math.bnu-eight-lower-grid-fourth","三点未定顺序时分别补出第四点","格点图上三个不共线的点，若不指定哪两个点相对，就要依次把每一条连线看成对角线，找出其余顶点的对称点。","北师大版（2022课标） · 八年级下册 · 印刷第 168 页",'fourth',0],
    ["math.enumerate-the-three-parallelogram-completions-for-unordered-noncollinear-points","轮流将每个给定点作为两已知边的共同顶点，据此得到三种不同的候选","三个不同且不共线的点可各自充当两已知相邻边的公共顶点。若选 Y 为该顶点，其他点为 X、Z，则第四点为 X＋Z−Y。三种选择给出三个不同的非退化平行四边形。","人教版（2022课标） · 八年级下册 · 第67页",'fourth',1],
    ["math.classify-quadrilaterals-formed-by-half-turn-gluing-two-congruent-triangles","将共同边作两图的对角线，按中点半转配对顶点，判断原三角形怎样决定拼出图形","把一个三角形绕选定边的中点半转，并让两个全等三角形在该边两侧拼合，可得到平行四边形。若选直角三角形的斜边作共同对角线，外轮廓为矩形；若两条外边等长则为菱形；都满足可得到正方形。","人教版（2022课标） · 八年级下册 · 第88页",'rotatedTriangle']
  ],{construction,fourth,rotatedTriangle});

  const trapezoids=q=>[
    ['先固定上下两边平行。把上底长度改变，看两腰相等能否代替同一组对边相等。','两腰等长。拖动上底，看下底角与同侧上底角的关系。','选底和腰，试着让一条腰垂直两底或让两腰一样长。','拖动上端点使两腰等长，分别读出两底和两腰，核对周长。'][q],
    [q===0?P('上边长',5,13,8,'格'):q===1?P('上底',4,9,6,'格'):P('上底横移',-4,4,2,'格'),
      q===2?C('着色',['两底','两腰'],1):R('高',3,7,5,'格')],([n,k])=>{
      const h=q===2?5:k,w=q<2?n:6,x=q<2?0:n;
      const u=[57,120],v=[177,120],b=[117+6*w+x*12,120-12*h],d=[117-6*w+x*12,120-12*h],s=[u,v,b,d];
      const a=ang(d,u,v),e=ang(u,v,b),p=dist(d,u)/12,z=dist(v,b)/12,same=eq(p,z),right=eq(a,90)||eq(e,90),name=w===10?'平行四边形':same?'等腰梯形':right?'直角梯形':'一般梯形';
      return [poly(s,'#f0f7f5')+repeat(2,j=>seg(s[2*j],s[2*j+1],cold,q===2&&k?1.6:3.6)+seg(s[2*j],s[(2*j+3)%4],hot,q===2&&!k?1.6:3.6))+
        (same?tick(u,d)+tick(v,b):'')+
        (q===1?quadAngle(s,0)+quadAngle(s,3,18,hot,sand):right?(eq(a,90)?square(d,u,v):square(u,v,b)):'')+
        corners(s)+pin(b,q<2?6:12),
        [name,'上下 '+w+' / 10',q===1?'∠A '+A(a):q===2?(k?'两腰':'两底'):'腰 '+fmt(p)+' / '+fmt(z),
          q===3?'周长 '+fmt(w+10+p+z):q===1?'∠D '+A(180-a):q===2?right?'有直角':same?'腰等长':'无直角':w===10?'同组满足':'条件分属两组'],
        '上边 '+w+'、下边 10、高 '+h+' 格。'+(q===0?'两腰相等且上下平行。'+(w===10?'上下也等长，满足同组判定。':'上下不等长，不能把两组条件混用。'):
         q===1?'∠A = '+A(a)+'，∠D = '+A(180-a)+'，同旁内角互补。':
           (q===2?k?'标出两腰。':'标出两底。':'')+'偏移 '+x+' 格，两腰约 '+fmt(p)+' 和 '+fmt(z)+' 格，'+name+'。周长约 '+fmt(w+10+p+z)+' 格。')];
    }];
  const pairSegments=q=>[
    ['从相对顶点沿两条平行边取点。改变两侧所取比例，比较两个线段。','把左右两条平行边各分成两段。拖动 E，再改 F，检查是不是同时取到中点。','从 A、C 分别沿 AD、CB 取点，连成 EBFD。比较用于判定的 ED 和 BF。'][q]+' 每一边分成六份。',
    [P('第一侧',1,5,q===2?3:2,'份'),R('第二侧',1,5,q===2?3:4,'份')],([n,k])=>{
      const f=n/6,g=k/6,v=parallelogram(q?112:144,q?90:73,72),[a,b,c,d]=v,x=q?15:12;
      const e=mix(a,q?d:b,f),h=q===0?mix(c,d,g):q===1?mix(b,c,g):mix(c,b,g);
      const p=q===2?d:a,u=q===2||q===1?b:c,l=x*(q===2?1-f:f),r=x*(q===2?1-g:g);
      return [poly(v,'#edf6f5')+
        (q===2?poly([e,b,h,d],'#ffe49a8f',ochre,1.8):guide(e,h))+
        seg(e,p,hot,4)+seg(u,h,cold,4)+
        repeat(5,j=>marker(mix(a,q?d:b,(j+1)/6),'',0,0,slate)+marker(mix(c,q?b:d,(j+1)/6),'',0,0,slate))+
        corners(v)+marker(e,q?'E':'M',q?-15:0,q?0:15)+marker(h,q?'F':'N',q?15:0,q?0:-14)+
        pin(e,q?-15*sin(72):24,0,!!q)+pin(h,q?(q===1?-1:1)*15*sin(72):-24,1,!!q),
        [q===2?'比较剩余':q===1?'中点检验':'相对截取',(q===2?'ED ':q===1?'AE ':'AM ')+fmt(l),(q?'BF ':'CN ')+fmt(r),
          q===1&&n===3&&k===3?'均为中点':n===k?'两段等长':'两段不等'],
        '两条原边都长 '+x+' 格。分别取 '+n+'/6、'+k+'/6。'+(q===2?'ED、BF 分别余下 ':q===1?'AE、BF 分别为 ':'AM、CN 分别为 ')+fmt(l)+'、'+fmt(r)+' 格。'+
          (q===2?n===k?'同组对边平行且相等，EBFD 是平行四边形。':'同组对边不等。':q===1&&n===3&&k===3?'两点均为中点。':'')];
    }];
  const sss=()=>['四边形 AB = CD、AD = BC。依次连两顶点，找公共边，再比较两组三角形。改变形状检验对应关系。',[stage(4,3),R('夹角',50,130,65,'°',5)],([n,k])=>{
    const s=parallelogram(105,74,k),[a,b,c,d]=s;
    return [poly(s,'#eef7f4')+
      (n>1?poly([a,b,c],frost)+poly([a,c,d],sand)+seg(a,c,hot,3):'')+
      tick(a,b)+tick(c,d)+tick(a,d,2,cold)+tick(b,c,2,cold)+(n>2?tick(a,c,3,red):'')+
      (n>3?markAngle(b,a,c)+markAngle(d,c,a):'')+
      corners(s)+compass(pivot,mix(c,d),-1,1),
      ['推理 '+n+'/4','AB = CD','AD = BC',['缺哪一边','连接 AC','AC = CA','三边相等'][n-1]],
      '夹角 '+A(k)+'。'+['先标出两组已知等长的边。','AC 把图形分为 △ABC 与 △CDA。','公共边 AC = CA。','由 SSS 全等得两组内错角分别相等，两组对边平行。'][n-1]];
  },'核对三边对应'];
  register([
    ["math.bnu-eight-lower-paired","一组对边上的两个条件必须配对","一组对边既平行又相等，可以判定四边形是平行四边形。若平行与等长分属不同的两组对边，结论未必成立。","北师大版（2022课标） · 八年级下册 · 印刷第 160 页",'trapezoids',0],
    ["math.bnu-eight-lower-trapezoid","从等腰梯形的平行底推断顶角","等腰梯形同一底边上的两个角相等，沿一条腰的两个内角互补。使用底角相等的性质时要确认两腰相等。","北师大版（2022课标） · 八年级下册 · 印刷第 158 页",'trapezoids',1],
    ["math.classify-right-and-isosceles-trapezoids-by-their-legs-and-base-angles","先确认梯形的底和腰，再辨认直角梯形与等腰梯形","本册把只有一组对边平行的四边形叫作梯形。另一组边是腰；两腰等长得到等腰梯形，有一个直角得到直角梯形。","人教版（2022课标） · 四年级上册 · 印刷第 80 页",'trapezoids',2],
    ["math.jj4a-poly-legs","先认底和腰再检查直角与等长关系","梯形中互相平行的两条边是底，另外两边是腰。有直角的梯形是直角梯形，两腰等长的梯形是等腰梯形。","冀教版（2022课标） · 四年级上册 · 教材第 61 页",'trapezoids',3],
    ["math.bnu-eight-lower-fractions","由对边上的同比分点确定新图形","在平行四边形的相对边上从相对顶点量取同样比例，会得到一对平行且相等的线段。","北师大版（2022课标） · 八年级下册 · 印刷第 179 页",'pairSegments',0],
    ["math.bnu-eight-lower-midpoint-edge","截取两条对边的一半构成新对边","在平行四边形的一组对边上各取中点，若选择的两段互为新四边形的对边，则它们平行且等长。","北师大版（2022课标） · 八年级下册 · 印刷第 161 页",'pairSegments',1],
    ["math.match-opposite-remainders-to-prove-a-new-parallelogram","在平行四边形对边上同向截取等长段，判定新四边形","按新四边形的顶点顺序圈出一组对边。先用原图确认平行，再用等量相减或给出的分点证明这同一组等长。不能把一组对边平行和另一组对边等长合用。","青岛版（平台教材） · 八年级下册 · 印刷第 12 页",'pairSegments',2],
    ["math.bnu-eight-lower-rationale","补齐残缺证明中的判定依据","一段四边形证明中，如果已经找到一组相等的对边，接下来应检查平行条件或另一组对边的等长条件有无根据。","北师大版（2022课标） · 八年级下册 · 印刷第 170 页",'sss']
  ],{trapezoids,pairSegments,sss});

  const centerCut=q=>[
    ['拖动 E，让 EF 经过两条对角线的交点 O。再偏移 F，对照两种情况，看看 O 还在 EF 上吗？','点 E、F 位于两条对边，EF 过中心 O。分步标出两角和夹边，核查两侧三角形为何全等。','过中心 O 截 AD、BC 于 E、F。改变 E 的位置，查看整个 EF 和三角形 AOE 的周长分别用哪一段。'][q],
    [P('E 的位置',20,80,35,'%',5),q===0?R('F 偏差',-15,15,0,'%',5):q===1?C('对应证据',['对顶角','平行线','夹边'],2):R('底边长',8,14,12,'格')],([n,k])=>{
      const pts=parallelogram(q===2?k*10:130,83,73),[a,b,c,d]=pts,o=pivot,t=n/100,j=q===0?k:0;
      const e=mix(a,q===2?d:b,t),f=mix(c,q===2?b:d,t+j/100),v=dist(e,o)/10,w=dist(f,o)/10,
        r=dist(e,a)/10,z=dist(a,o)/10;
      return [poly(pts,'#edf6f5')+
        (q===1?poly([o,a,e],leaf)+poly([o,c,f],sand):q===2?poly([o,a,e],sand):'')+
        guide(a,c)+guide(b,d)+seg(e,f,hot,2.5)+
        (q===1?markAngle(a,o,e)+markAngle(c,o,f)+(k>=1?markAngle(o,a,e,17,hot,sand)+markAngle(o,c,f,17,hot,sand):'')+(k===2?tick(o,a)+tick(o,c):''):'')+
        corners(pts)+marker(o,'O',-12,-11)+
        marker(e,'E',q===2?-14:0,q===2?0:15)+marker(f,'F',q===2?14:0,q===2?0:-14)+
        pin(e,q===2?-.83*sin(73):1.3,0,q===2)+
        (q===0?pin(f,-1.3,1):''),
        [q===1?'角边角':j?'偏离 O':'经过 O','OE '+fmt(v),'OF '+fmt(w),q===2?'局部 '+fmt(z+v+r):'EF '+fmt(dist(e,f)/10)],
        'E 在 '+n+'% 处。OE ≈ '+fmt(v)+'，OF ≈ '+fmt(w)+'。'+
          (q===0?(j?'F 偏移 '+j+'%，EF 不经过 O，不能套用中心平分。':'F 无偏差，O 为 EF 的中点。'):
            q===1?['∠AOE 与 ∠COF 是对顶角。','AB ∥ CD，所以 ∠EAO = ∠FCO。','AO = CO，角边角全等，故 OE = OF。'][k]:
              '底边 '+k+' 格，EF ≈ '+fmt(v+w)+' 格。△AOE 只用一半 OE，另两边 AE ≈ '+fmt(r)+'、AO ≈ '+fmt(z)+'，周长约 '+fmt(z+v+r)+' 格。')];
    }];
  const midline=()=>['D、E 在三角形两边，F 是底边中点。拖动顶点改变 ∠B，再移动 E 检查哪一步需要两个中点。',[P('顶点横移',-5,5,-2,'格'),R('AE 所占',25,75,50,'%',5)],([n,k])=>{
    const a=[117+12*n,28],b=[32,124],c=[202,124],d=mix(a,b),e=mix(a,c,k/100),f=mix(b,c);
    const x=ang(a,b,c),y=ang(a,d,e);
    return [poly([a,b,c],'#f5faf7')+poly([b,d,e,f],frost,cold)+seg(d,e,hot,3)+
      markAngle(a,b,c)+markAngle(a,d,e,17,hot,sand)+tick(a,d)+tick(d,b)+
      (k===50?tick(a,e,2,cold)+tick(c,e,2,cold):'')+
      marker(a,'A',0,-12)+marker(b,'B',-9,10)+marker(c,'C',10,10)+
      marker(d,'D',-14,0)+marker(e,'E',14,0)+marker(f,'F',0,14)+pin(a,12)+pin(e,.96,1,true),
      ['中点连线','∠B '+A(x),'∠ADE '+A(y),k===50?'DE ∥ BC':'E 非中点'],
      '顶点偏移 '+n+' 格，AE 占 AC 的 '+k+'%。'+(k===50?'D、E 都在中点，DE ∥ BC，BDEF 是平行四边形，两角都约 '+A(x)+'。':'E 不是中点，两角相差约 '+A(abs(x-y))+'。')];
  }];
  const bisectProof=()=>['平行四边形 AB 长 9 格。改变 AD，比较对角线分出的两小角。标出两组平行线后，观察相等关系怎样传给对角。',[P('∠DAB',50,125,75,'°',5),R('AD',6,11,9,'格'),C('标出',['A 点','C 点','两端'],2)],([n,k,t])=>{
    const pts=parallelogram(90,10*k,n),[a,b,c,d]=pts,x=ang(c,a,b),y=n-x;
    return [poly(pts,'#eef7f0')+seg(a,c,cold,2.6)+
      (t!==1?markAngle(b,a,c,25)+markAngle(c,a,d,17,hot,sand):'')+
      (t!==0?markAngle(d,c,a,25)+markAngle(a,c,b,17,hot,sand):'')+
      corners(pts)+compass(pivot,mix(c,d)),
      ['对角线分角','∠CAB '+A(x),'∠CAD '+A(y),k===9?'平分':'未平分'],
      '∠A = '+A(n)+'，AD = '+k+' 格。'+['A 点分角','C 点分角','两端分角'][t]+'约为 '+A(x)+' 与 '+A(y)+'。'+(k===9?'AC 同时平分这两个对角。':'两组对应的小角分别相等，但同一顶点的两角不等。')];
  }];
  register([
    ["math.bnu-eight-lower-transversal","过中心的截线被中心平分","一条经过平行四边形中心的直线同两条对边分别相交，两个交点关于中心对称，所以从中心到这两点的距离相等。","北师大版（2022课标） · 八年级下册 · 印刷第 156 页",'centerCut',0],
    ["math.prove-a-central-chord-through-a-parallelogram-diagonal-intersection-is-bisected","用截线与两条对边组成的一对三角形，结合已知对角线被平分推出两半截线相等","平行四边形对角线交于 O。过 O 作直线交 AB、CD 于 E、F。由 AO＝CO、∠AOE＝∠COF 及 ∠EAO＝∠FCO，可用角边角证两侧三角形全等，得到 OE＝OF。","人教版（2022课标） · 八年级下册 · 第58页",'centerCut',1],
    ["math.recover-a-central-cut-from-one-half-and-the-perimeter","由中心截线的平分关系还原整段并核对局部周长","先写清端点，再区分整条对角线、过中心的截线以及三角形实际取用的半段。相对的两边平行，结合相等的半对角线可证中心两侧的截段等长。","青岛版（平台教材） · 八年级下册 · 印刷第 10 页",'centerCut',2],
    ["math.bnu-eight-lower-inserts","用中点连线识别图中的小平行四边形","三角形中连接两边中点的线段平行第三边，可以据此找出两组平行的对边。","北师大版（2022课标） · 八年级下册 · 印刷第 177 页",'midline'],
    ["math.bnu-eight-upper-bisector-parallel","由两组平行关系把角平分条件转到对角","在平行四边形中，对角线作为截线，可把一个顶点处分出的两个角分别转到另一个顶点，再判定是否平分。","北师大版（2022课标） · 八年级上册 · 印刷第 196 页",'bisectProof']
  ],{centerCut,midline,bisectProof});

  const classCheck=q=>[
    ['从矩形或菱形开始。转动夹角或改变邻边，检验何时同时属于两类。','按方格计数长宽，再转动纸卡。检查转动是否会改变原来的边角关系。','A 角都能贴合一个直角。改变右上角的位置或底边长，验证只看一个直角是否可靠。'][q],
    [P(q===1?'横向格数':'底边 AB',5,11,q===2?8:10,'格'),q===0?R('菱形夹角',55,125,70,'°',5):q===1?R('转动纸卡',1,11,8,'档'):R('上边伸长',-3,3,2,'格'),
      ...q===0?[C('已知',['矩形','菱形'],1)]:[]],([n,value,j])=>{
      const k=q===1?(value-6)*5:value,t=q===0&&j?k:90,d=q===0&&j?n:8,w=n*9,h=d*9,base=parallelogram(w,h,t);
      const v=base.map((p,i)=>q===1?halfTurn(p,pivot,k):q===2&&i===2?add(p,[9*k,0]):p),[a,b,c,e]=v;
      const r=t===90&&(q!==2||k===0),same=n===d&&(q!==2||k===0),name=q===2&&k?'直角梯形':familyName(r,same);
      return [poly(v,'#e6f3ef')+(q===0&&!j?guide(a,polar(a,61,-k),plum):'')+
        (q===1?repeat(n-1,z=>seg(mix(a,b,(z+1)/n),mix(e,c,(z+1)/n),fog,1))+
           repeat(d-1,z=>seg(mix(a,e,(z+1)/d),mix(b,c,(z+1)/d),fog,1)):'')+
        repeat(4,i=>quadAngle(v,i,12))+
        (same?repeat(4,i=>tick(v[i],v[(i+1)%4])):'')+
        (q===0&&j?compass(pivot,mix(c,e),-1,1):q===1?compass(pivot,mix(a,b),5,1):q===2?pin(c,9,1):'')+
        (q===1?'':corners(v))+pin(b,q===0&&j?4.5*(1-cos(t)):q===1?4.5*cos(k):4.5),
        q===1?[same?'正方形':'长方形','横边 '+n+' 格','侧边 '+d+' 格','四个方角']:[name,'AB '+n+' 格','AD '+d+' 格',r?'四个直角':q===2?'只有两个':'斜角'],
        q===1?'转到第 '+value+' 档，'+(k<0?'向左转。':k>0?'向右转。':'正放。')+'相邻两边各有 '+n+' 格和 '+d+' 格。四个角都是方角，'+(same?'四边一样长，是正方形。':'长短不同，是长方形。'):(q===2?'上边与底边相差 '+k+' 格，A 是直角。':'从'+(j?'菱形':'矩形')+'出发，'+(j?'夹角 '+A(t)+'。':'四角锁定为 90°，虚线参照角 '+A(k)+' 只在菱形模式生效。'))+
        'AB = '+n+'，AD = '+d+'。'+(same&&r?'四个直角且四边相等，是正方形，也同时是矩形和菱形。':'当前是'+name+'。')];
    }];
  const equalDiagonals=q=>[
    q?'改变矩形中心角 ∠AOB。比较 AB、OA 和对角线 AC，观察什么时候会出现等边三角形。':'切换两块直角三角形，分别比较直角边和斜边。让两条对角线同时出现，再核对四个半段。',
    [q?P('中心角',35,115,60,'°',5):P('矩形长',6,14,11,'格'),
      q?R('半对角线',4,6,5,'格'):R('矩形宽',4,9,7,'格'),...q?[]:[C('对照',['△ABC','△BAD','两条线'],2)]],([n,k,i])=>{
      const w=q?2*k*sin(n/2):n,h=q?2*k*cos(n/2):k,r=Math.hypot(w,h)/2,o=pivot;
      const s=parallelogram(w*10,h*10,90),[a,b,c,d]=s;
      return [poly(s,'#edf8f3')+
        (q?poly([a,b,o],sand,slate)+markAngle(a,o,b,20,hot,sand):
         i===0?poly([a,b,c],frost)+square(a,b,c):i===1?poly([b,a,d],leaf)+square(b,a,d):'')+
        (i===1?'':seg(a,c,cold))+(i===0?'':seg(b,d,hot))+
        (q||i===2?repeat(4,j=>tick(o,s[j]))+marker(o,'O',-13,-2)+(q&&n===60?tick(a,b):''):'')+
        corners(s)+
        (q?compass(o,a,.5):pin(b,5)),
        [q?'中心角 '+A(n):'矩形对角线','AB '+fmt(w),'OA '+fmt(r),'AC '+fmt(2*r)],
        (q?'∠AOB = '+A(n)+'，AB ≈ '+fmt(w)+'。'+(n===60?'OA、OB、AB 等长，故 AC = 2AB。':'AB 与半对角线不等。'):
          '长 '+n+'、宽 '+k+' 格。'+['AC 是 △ABC 的斜边。','BD 是 △BAD 的斜边。','两块直角三角形全等，斜边相等。'][i])+
        'AC = BD ≈ '+fmt(2*r)+' 格，每个半段约 '+fmt(r)+' 格。'];
    }];
  register([
    ["math.classify-a-shape-as-a-square-by-combining-rectangle-and-rhombus-conditions","从已知身份出发，只补缺少的邻边等长或一个直角，并说明正方形的包含关系","正方形同时是矩形与菱形。矩形若有一组邻边等长，就同时成为菱形；菱形若有一个直角，就同时成为矩形。二者任一路线都可判定正方形。","人教版（2022课标） · 八年级下册 · 第77页",'classCheck',0],
    ["math.compare-rectangles-by-square-corners-and-different-side-lengths","用方角和相邻边区分长方形与正方形的常见画法","长方形四个角都是方角，两组对边分别一样长。正方形的四条边还都一样长。图形转过方向，边长和角的形状不变。判断看这些特点，也要能辨认横放、竖放和斜放的画法。","人教版（2022课标） · 一年级下册 · 第1页",'classCheck',1],
    ["math.jj4a-right-corner","分清直角条件与正方形的等边条件","一幅图里出现了矩，可以提示我们去看直角。只看到一个直角，还不能断定整幅图是正方形。","冀教版（2022课标） · 四年级上册 · 教材第 4 页",'classCheck',2],
    ["math.prove-and-use-equal-rectangle-diagonals-and-their-four-equal-half-lengths","用等高等宽的直角三角形证明两对角线等长，再结合互相平分获得四等半段","矩形的两条对角线可作为两块具有相同长、宽的直角三角形的斜边，因边角边全等而等长。矩形也是平行四边形，交点分别平分两条等长对角线，所以它到四个顶点等距。","人教版（2022课标） · 八年级下册 · 第69页",'equalDiagonals',0],
    ["math.use-the-sixty-degree-central-angle-in-a-rectangle","利用矩形中心的六十度角从一条边反求对角线","矩形的两条对角线等长又互相平分，所以中心到四个顶点的距离相等。若某条边对着 60° 的中心角，相应三角形为等边三角形，该边恰等于半条对角线。","青岛版（平台教材） · 八年级下册 · 印刷第 22 页",'equalDiagonals',1]
  ],{classCheck,equalDiagonals});

  return labs;
})();
