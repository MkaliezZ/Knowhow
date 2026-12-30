// Independent workbench for the law on each card. Range controls also
// capture all state needed to replay a comparison, including SVG gestures.
const physicsScenes = (() => {
  const scenes={};
  const ink='#163a4b',blue='#206397',green='#096756',amber='#a64b12',gold='#ffbf66',water='#addbf3';
  const rows=(count,draw)=>Array.from({length:count},(_,i)=>draw(i)).join('');
  const box=(x,y,w,h,c,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" rx="${r}"/>`;
  const disc=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const line=(x,y,a,b,c=ink,w=2,dash='')=>`<path d="M${x} ${y}L${a} ${b}" fill="none" stroke="${c}" stroke-width="${w}" stroke-dasharray="${dash}"/>`;
  const label=(x,y,s,c=ink,size=15)=>`<text x="${x}" y="${y}" fill="${c}" font-size="${size}" font-weight="600" text-anchor="middle">${s}</text>`;
  const grip=(x,y,c=amber)=>disc(x,y,9,'#fff')+disc(x,y,7,c)+disc(x,y,2.5,'#fff');
  const handle=(id,x,y,w,h)=>`<rect data-move="${id}" x="${x}" y="${y}" width="${w}" height="${h}" fill="transparent"/>`;
  const arrow=(x,y,a,b,c)=>line(x,y,a,b,c,3)+
    `<path d="M0 0L-8 -5V5Z" fill="${c}" transform="translate(${a} ${b}) rotate(${Math.atan2(b-y,a-x)*180/Math.PI})"/>`;
  const dial=(x,y,r,f,value,unit)=>{
    const p=(t,l)=>[x-l*Math.cos((1.3*t-.15)*Math.PI),y-l*Math.sin((1.3*t-.15)*Math.PI)];
    return disc(x,y,r,ink)+disc(x,y,r-4,'#fff')+
      rows(21,i=>line(...p(i/20,r-7),...p(i/20,r-(i%5?11:16)),i>16?amber:green,i%5?1:2))+
      line(x,y,...p(f,r-11),amber,3)+disc(x,y,6,ink)+disc(x,y,3,gold)+
      box(x-35,y+9,70,21,ink,5)+label(x,y+25,value,'white',16)+label(x,y+45,unit,ink,13);
  };
  const short=n=>Number(n.toFixed(3));
  const reading=n=>(Math.abs(short(n)-n)<1e-9?'＝ ':'≈ ')+short(n);
  function register(keys,title,guide,height,fields,draw,drag,presets=[]) {
    const create=()=>{
      const node=document.createElement('section');
      node.className='lab-widget physics-scene';
      node.innerHTML=`<div class="physics-top"><h3>${title}</h3><button type="button">重置</button></div>
        <p>${guide}</p><svg role="img" viewBox="0 0 360 ${height}"></svg>
        <div class="physics-choices"></div><output aria-live="polite"></output>`;
      const svg=node.querySelector('svg'),out=node.querySelector('output');
      const inputs=fields.map(([name,min,max,value,step=1])=>{
        const row=document.createElement('label');
        row.innerHTML=`<span>${name}</span><input type="range" aria-label="${name}" min="${min}" max="${max}" value="${value}" step="${step}"><b aria-hidden="true"></b>`;
        out.before(row);
        const input=row.querySelector('input');
        input.oninput=()=>render();
        return input;
      });
      function render(next=[]) {
        const values=inputs.map((input,i)=>{
          if(Number.isFinite(next[i]))input.value=String(next[i]);
          const formatter=fields[i][5];
          const caption=formatter?formatter(input.valueAsNumber):input.value;
          input.nextElementSibling.textContent=caption;
          if(formatter)input.setAttribute('aria-valuetext',caption);
          return input.valueAsNumber;
        });
        const [image,reading]=draw(...values);
        svg.innerHTML=image;
        svg.setAttribute('aria-label',title+'。'+reading);
        out.textContent=reading;
      }
      node.querySelector('button').onclick=()=>render(fields.map(f=>f[3]));
      for(const [name,values] of presets){
        const b=document.createElement('button');
        b.type='button'; b.textContent=name; b.onclick=()=>render(values);
        node.querySelector('.physics-choices').append(b);
      }
      let active=null;
      function move(e) {
        if(active?.id!==e.pointerId)return;
        const pt=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());
        render(drag(active.name,pt.x,pt.y,...inputs.map(i=>i.valueAsNumber)));
      }
      svg.onpointerdown=e=>{
        if(active||e.button!==0||!e.target.hasAttribute('data-move'))return;
        active={id:e.pointerId,name:e.target.dataset.move};
        svg.setPointerCapture(e.pointerId);
        move(e);
      };
      svg.onpointermove=e=>{if(active?.name[0]!=="!")move(e);};
      svg.onlostpointercapture=()=>{active=null;};
      render();
      return node;
    };
    for(const k of keys)scenes[k]=create;
  }

  const car=(x,y,c)=>box(x-15,y-10,30,11,c,3)+box(x-10,y-19,20,11,c,4)+
    box(x-7,y-16,14,6,'#dbf6f8',2)+line(x,y-17,x,y-10,c)+
    [-9,9].map(d=>disc(x+d,y,5,ink)+disc(x+d,y,2,'white')).join('');
  const screen=(x,y,w,value,c=ink)=>box(x,y,w,30,c,6)+label(x+w/2,y+21,value,'white',16);
  const load=(x,y,v)=>box(x-27,y,54,31,'#ce7436',4)+box(x-24,y+3,48,23,gold,2)+
    label(x,y+20,v,ink,14);
  const meter=(x,y,value)=>disc(x,y,14,ink)+disc(x,y,12,'white')+label(x,y+5,value,ink,14);
  const gauge=(x,y,w,f,c)=>box(x,y,w,12,'#d5e3e6',4)+box(x,y,w*f,12,c,4);
  const clock=t=>'12:00:'+String(t).padStart(2,'0');

  register(['物理/平均速度','科学/平均速度','物理/路程与位移','物理/时刻与时间间隔'],
    '小车折返，全程有多远？',
    '小车沿直路向右走 100 m，用时 10 s。横拖小车选择返回了多远，返程速度为 5 m/s。箭头分行画出，停留时间计入全程。',230,
    [['返回路程（m）',0,100,40,5],['中途停留（s）',0,10,2]],(r,wait)=>{
      const x=320-2.8*r,t=10+wait+r/5,s=100+r;
      const image=label(68,25,'出发')+label(292,25,'记录时刻')+screen(15,33,106,clock(15))+
        screen(239,33,106,clock(15+t))+label(180,52,t+' s',green,18)+
        arrow(40,87,320,87,green)+label(180,80,'去程 100 m',green,13)+
        (r?arrow(320,112,x,112,amber):'')+
        box(15,150,330,21,ink,4)+rows(15,i=>box(22+22*i,160,12,2,'white'))+
        car(x,145,amber)+grip(x,138,amber)+
        rows(11,i=>line(40+28*i,171,40+28*i,178,ink,1.5)+(i%2?'':label(40+i*28,194,10*i,ink,13)))+
        label(180,219,'距起点 '+(100-r)+' m',blue)+handle('return',12,98,336,77);
      return [image,`总路程 ${s} m，位移${r===100?'为零':'向右 '+(100-r)+' m'}。总时间 10 ＋ ${wait} ＋ ${r/5} ＝ ${t} s。\n按全程路程计算平均速率，${s} / ${t} ${reading(s/t)} m/s。`];
    },(_,x)=>[(320-x)/2.8],[['只走去程',[0,0]],['原路返回',[100,0]],['加停 5 s',[100,5]]]);

  register(['物理/参照物与相对运动','科学/参照物与相对运动','物理/匀速直线运动'],
    '两车并排出发，谁在后退？',
    '两车从同一条起跑线沿直路向右匀速行驶。拖动底部的时间点，观察每秒留下的位置标记。右方为正方向。',236,
    [['时间（s）',0,6,4],['甲车（m/s）',0,8,6],['乙车（m/s）',0,8,4]],(t,a,b)=>{
      const lane=(y,v,c,n)=>box(30,y,310,14,'#d5e3e6',4)+label(17,y-3,n,c)+
        rows(t+1,j=>disc(40+j*5.8*v,y+6,3,c))+car(40+5.8*t*v,y-5,c);
      const image=label(89,24,'甲行驶 '+a*t+' m',green)+label(265,24,'乙行驶 '+b*t+' m',amber)+
        line(40,36,40,154,ink,1.5,'3 3')+lane(71,a,green,'甲')+lane(129,b,amber,'乙')+
        label(180,174,'经过 '+t+' s',ink)+line(36,197,324,197,green,4)+
        rows(7,i=>disc(36+i*48,197,4,green)+label(36+48*i,223,i,ink,14))+
        grip(36+48*t,197)+handle('time',19,178,322,51);
      return [image,`以地面为参照物，甲每秒行驶 ${a} m，乙每秒行驶 ${b} m。\n以甲为参照物，乙${b===a?'相对静止':(b>a?'向右':'向左')+'运动，速度大小为 '+Math.abs(b-a)+' m/s'}。此时两车相距 ${Math.abs(a-b)*t} m。`];
    },(_,x)=>[(x-36)/48],[['并肩走',[4,5,5]],['甲更快',[4,7,3]],['乙更快',[4,2,6]]]);

  register(['物理/滑轮与机械功','科学/滑轮与机械功','物理/机械效率','科学/机械效率','物理/功与功率'],
    '换个滑轮，省力也省功吗？',
    '上下拖动货箱设定提升高度，比较匀速提升时的拉力和拉绳距离。按设定的效率计入损耗，绳不伸长。效率 100% 表示理想情况。',244,
    [['滑轮类型',1,2,2,1,n=>n===2?'动滑轮':'定滑轮'],['重力（N）',20,100,60,10],
      ['提升高度（m）',1,4,2],['效率（%）',60,100,100,5],['用时（s）',1,10,3]],(n,g,h,eff,t)=>{
      const fixed=n===1, y=163-h*14, wheel=fixed?51:y-21, x=fixed?108:88;
      const pull=fixed?86+14*h:140-28*h, useful=g*h,total=useful*100/eff,f=total/(n*h);
      const discWheel=disc(x,wheel,20,ink)+disc(x,wheel,17,'#6ca7b1')+
        rows(6,i=>line(x,wheel,x+16*Math.cos(i*Math.PI/3+(fixed?1:-1)*14*h/20),wheel+16*Math.sin(i*Math.PI/3+(fixed?1:-1)*14*h/20),'white',2))+
        disc(x,wheel,6,ink)+disc(x,wheel,3,gold);
      const rope=fixed?
        line(108,23,108,51,ink,4)+line(88,51,88,y+7,amber,3)+line(128,51,128,pull,amber,3):
        line(68,22,68,wheel,amber,3)+line(108,wheel,108,pull,amber,3)+line(88,wheel,88,y+7,ink,3);
      const image=box(42,15,fixed?108:46,9,ink,3)+rope+discWheel+
        `<path d="M${x-20} ${wheel}a20 20 0 0 ${fixed?1:0} 40 0" fill="none" stroke="${amber}" stroke-width="3"/>`+
        disc(x+20,pull,6,amber)+arrow(x+36,pull+(fixed?-22:22),x+36,pull+(fixed?12:-12),amber)+
        rows(5,i=>line(27,201-14*i,45,201-14*i,blue)+label(16,206-14*i,i,blue,13))+
        box(31,201,117,5,'#839da8',2)+line(45,y+38,115,y+38,blue,1.3,'3 2')+load(88,y+7,g+' N')+grip(58,y+22,green)+
        label(87,230,'提升 '+h+' m',green)+label(259,32,fixed?'定滑轮 · 向下拉':'动滑轮 · 向上拉',amber)+
        screen(180,45,160,'拉力 '+short(f)+' N',amber)+label(260,101,'拉绳 '+(h*n)+' m',ink)+
        label(260,134,'总功 '+short(total)+' J')+gauge(183,146,154,eff/100,green)+
        label(260,184,'有用功 '+useful+' J',green)+label(260,215,'效率 '+eff+'%',green)+
        handle('height',31,83,99,117);
      return [image,`承重绳有 ${n} 段。拉绳距离 ${n} × ${h} ＝ ${n*h} m。拉力 ${reading(f)} N。\n有用功 ${g} × ${h} ＝ ${useful} J，总功 ${reading(total)} J。用时 ${t} s，有用功率 ${reading(useful/t)} W，输入功率 ${reading(total/t)} W。`];
    },(_,x,y)=>[null,null,(185-y)/14],[['定滑轮',[1,null,null,100]],['动滑轮',[2,null,null,100]],['有损耗',[2,null,null,75]]]);

  register(['物理/质量与重力','物理/弹性形变与弹力','科学/弹性形变与弹力'],
    '给弹簧测力计挂砝码',
    '拖动砝码加载或卸载。弹簧处在弹性限度内，每受 1 N 的拉力伸长 2 cm。静止时读数等于砝码的重力。',250,
    [['质量（g）',0,500,300,50],['重力场',0,1,0,1,n=>n?'月球':'地球']],(m,moon)=>{
      const g=moon?1.6:10,f=m*g/1000,y=81+19*f;
      const image=box(41,14,128,10,ink,4)+line(90,23,90,36,ink,4)+box(70,34,39,149,'#e2edf0',6)+
        rows(10,i=>line(90,36+i*(y-36)/10,75,36+(i+.25)*(y-36)/10,blue)+
          line(75,36+(i+.25)*(y-36)/10,105,36+(i+.75)*(y-36)/10,blue)+
          line(105,36+(i+.75)*(y-36)/10,90,36+(i+1)*(y-36)/10,blue))+
        rows(11,i=>line(127,81+9.5*i,i%2?134:140,81+9.5*i,ink,1.5)+(i%2?'':label(155,86+9.5*i,i/2,ink,13)))+
        label(153,63,'N')+line(90,y,90,y+20,ink,3)+arrow(82,y,125,y,amber)+
        (m?load(90,y+19,m+' g'):line(90,y+20,97,y+16,ink,2))+grip(58,y+33,green)+
        label(262,32,moon?'月球表面':'地球表面',blue)+dial(262,111,63,f/5,short(f),'N')+
        label(262,200,'伸长 '+short(f*2)+' cm',green)+label(262,229,'g ≈ '+g+' N/kg',ink,14)+
        handle('mass',24,88,111,148);
      return [image,`质量为 ${m/1000} kg，重力 G ＝ mg ≈ ${short(f)} N。\n`+
        (m?'换地点只改变这里采用的重力系数，同一砝码的质量不变。':'卸下载荷后，弹簧恢复原长，指针回到零刻度。')];
    },(_,x,y,m,moon)=>[(y-114)*1000/(19*(moon?1.6:10))],[['地球',[null,0]],['月球',[null,1]],['卸载',[0]]]);

  register(['物理/串联与并联','物理/简单电路','科学/简单电路','科学/支路电流与测点'],
    '断开同一个开关，看哪条路还有电流',
    '两只定值电阻接在理想直流电源上。点图中开关控制第二只电阻所在的路径，横拖底部圆点改变电源电压。亮色线路表示有电流。',255,
    [['连接',0,1,1,1,n=>n?'并联':'串联'],['开关',0,1,1,1,n=>n?'闭合':'断开'],
      ['电压（V）',3,12,6,3],['R₂（Ω）',5,30,20,5]],(parallel,on,u,r)=>{
      const i1=parallel?u/10:on*u/(10+r),i2=parallel?on*u/r:i1,total=parallel?i1+i2:i1;
      const idle='#8499a3',main=total?green:idle,c1=i1?green:idle,c2=i2?amber:idle;
      const resistor=(x,y,n,val,col)=>box(x-29,y-10,58,20,col,2)+
        label(x,y+5,val+' Ω','white',14)+label(x,y-18,'R'+n,col,14);
      const sx=parallel?104:219,sy=parallel?153:111;
      const sw=disc(sx,sy,5,c2)+disc(sx+42,sy,5,c2)+
        line(sx,sy,sx+42,sy-Number(!on)*22,c2,4)+grip(sx+42,sy-Number(!on)*22,c2);
      let image=label(180,22,(parallel?'并联':'串联')+' · '+(on?'闭合':'断开')+' · 总电流 '+short(total)+' A')+
        line(37,58,37,101,main,3)+line(37,118,37,177,main,3)+line(21,101,53,101,ink,3)+
        line(28,118,46,118,ink,5)+label(16,91,'＋')+label(16,131,'−')+
        line(37,58,82,58,main,3)+line(37,177,322,177,main,3)+line(322,177,322,132,main,3)+
        meter(61,58,'A');
      if(parallel){
        image+=line(82,58,322,58,c1,3)+line(322,58,322,132,c1,3)+line(82,58,82,153,c2,3)+
          line(82,153,104,153,c2,3)+line(146,153,283,153,c2,3)+line(283,153,283,85,c2,3)+
          line(283,85,322,85,c2,3)+disc(82,58,5,ink)+disc(322,85,5,ink)+
          resistor(205,58,'₁',10,c1)+resistor(205,153,'₂',r,c2)+
          meter(127,58,'A₁')+meter(258,153,'A₂');
      }else{
        image+=line(82,58,219,58,c1,3)+line(219,58,219,111,c1,3)+
          line(261,111,322,111,c2,3)+line(322,111,322,132,c2,3)+
          resistor(151,58,'₁',10,c1)+resistor(290,111,'₂',r,c2)+meter(98,58,'A₁')+meter(264,177,'A₂');
      }
      image+=sw+screen(20,189,155,'A₁  '+short(i1)+' A',c1===idle?ink:c1)+screen(185,189,155,'A₂  '+short(i2)+' A',c2===idle?ink:c2)+
        label(51,244,u+' V',blue)+line(106,239,310,239,blue,4)+grip(38+u*68/3,239,blue)+
        handle('!switch',sx-16,sy-37,78,57)+handle('voltage',85,219,248,36);
      return [image,(parallel?'两支路接在同一对节点上，干路电流等于两支路电流之和。':'只有一条电流路径，三只电流表读数相等。')+
        `\n总电流 ${reading(total)} A。`+(on?'试着断开开关。':parallel?'第二支路断开，第一支路仍连通。':'唯一的回路断开，所有电流表示数都为零。')];
    },(id,x,y,p,on)=>id==='!switch'?[null,1-on]:[null,null,(x-38)*3/68],[['接成串联',[0,1]],['接成并联',[1,1]]]);

  register(['物理/电功与电功率','科学/电功与电功率','物理/焦耳定律与电热比较','物理/电流表与电压表','物理/伏安法测电阻'],
    '同一只电阻，电表怎样读？',
    '理想电流表串联，理想电压表并联在电阻两端。拖动电压调节钮和计时点，观察恒定直流下的纯电阻发热，忽略电阻随温度的变化。',257,
    [['电压（V）',2,12,6],['电阻（Ω）',5,30,10,5],['通电时间（s）',0,60,20,5]],(u,r,t)=>{
      const i=u/r,p=u*i,q=p*t;
      const image=line(45,47,45,94,green,3)+line(45,107,45,167,green,3)+
        line(30,94,60,94,ink,3)+line(36,107,54,107,ink,5)+label(22,93,'＋')+
        line(45,47,170,47,green,3)+line(170,47,170,167,green,3)+line(45,167,170,167,green,3)+
        line(72,47,72,98,blue)+line(72,98,148,98,blue)+line(148,98,148,47,blue)+
        disc(72,47,4,ink)+disc(148,47,4,ink)+meter(110,98,'V')+meter(110,167,'A')+
        box(82,36,56,22,amber,2)+label(110,52,r+' Ω','white')+label(110,24,'发热电阻',amber,14)+
        label(110,130,u+' V',blue)+label(110,199,short(i)+' A',green)+
        dial(269,81,63,p/30,short(p),'W')+label(269,162,'量程 30 W',ink,14)+
        screen(196,176,146,short(q)+' J',amber)+
        line(12,49,12,150,blue,3)+grip(12,150-10*(u-2),blue)+
        label(46,239,t+' s',green)+line(87,234,327,234,green,4)+grip(87+t*4,234,green)+
        handle('u',0,28,37,145)+handle('t',68,212,280,44);
      return [image,`R ＝ U / I ＝ ${r} Ω。电功率 P ＝ UI ${reading(p)} W。\n${t} s 内，电功全部转化为内能，Q ＝ I²Rt ＝ Pt ${reading(q)} J。延长通电时间，功率不变，电热增加。`];
    },(id,x,y)=>id==='u'?[2+(150-y)/10]:[null,null,(x-87)/4],
    [['6 V · 20 s',[6,null,20]],['6 V · 40 s',[6,null,40]],['12 V · 20 s',[12,null,20]]]);

  register(['物理/音调、响度与音色','科学/音调、响度与音色','物理/振动的周期与振幅'],
    '同一把时间尺上，波形差在哪？',
    '横拖底部圆点改变频率，上下拖左侧圆点改变振幅。两条记录共用时间轴和纵向标度，表示同一位置的声压变化。这里只看波形，不播放声音。',251,
    [['频率（Hz）',100,500,200,50],['相对振幅',1,5,3],['波形',0,1,0,1,n=>n?'复合波':'正弦波']],(f,a,harmonic)=>{
      const wave=(center,hz,amp,extra,col)=>{
        const points=rows(501,j=>{
          const phase=j/500*.02*hz*2*Math.PI;
          const signal=extra?(Math.sin(phase)-.25*Math.sin(3*phase))/1.25:Math.sin(phase);
          return (j?'L':'M')+(50+285*j/500)+' '+(center-7*amp*signal);
        });
        return line(50,center,335,center,ink,1)+`<path d="${points}" stroke="${col}" stroke-width="2.3" fill="none"/>`;
      };
      const image=rows(11,j=>line(50+28.5*j,29,50+28.5*j,189,'#cadfe2',1))+
        label(180,21,'参考 · 200 Hz · 振幅 3',green,14)+wave(56,200,3,false,green)+
        label(180,106,'观察 · '+f+' Hz · 振幅 '+a,amber,14)+wave(150,f,a,harmonic,amber)+
        line(24,116,24,180,amber,3)+grip(24,196-16*a)+
        rows(5,j=>label(50+j*71.25,205,j*5,ink,13))+label(24,205,'ms',ink,12)+
        label(49,236,f+' Hz',blue)+line(105,231,330,231,blue,4)+grip(105+(f-100)*225/400,231,blue)+
        handle('freq',80,212,268,39)+handle('amp',0,96,47,102);
      const pitch=f===200?'相同':f>200?'更高':'更低';
      return [image,`20 ms 内振动 ${f/50} 次，周期 ${reading(1000/f)} ms，与参考声相比，音调${pitch}。\n其他条件相同，振幅越大，通常听起来越响。保持频率和振幅不变，切换波形，比较音色差别的来源。`];
    },(id,x,y)=>id==='freq'?[100+(x-105)*400/225]:[null,(196-y)/16],
    [['与参考相同',[200,3,0]],['换波形',[200,3,1]],['频率加倍',[400,3,0]]]);

  register(['物理/声音的产生与传播','科学/声音的产生与传播','物理/波速、波长与频率'],
    '空气中的声波怎样前进？',
    '拖动时间点，观察左右振动的活塞和空气微团。点的疏密表示压缩和稀疏，振幅放大显示。切换真空，看看孤立的接收端是否还能收到声音。',239,
    [['时间（ms）',0,10,2,0.5],['频率（Hz）',170,680,340,170],['介质',0,1,1,1,n=>n?'空气':'真空']],(t,f,air)=>{
      const lambda=340/f,phase=2*Math.PI*f*t/1000,shift=x=>5*Math.sin(phase-2*Math.PI*x/lambda);
      const piston=40+shift(0),receiver=316+(air?shift(2):0);
      const image=label(84,26,'活塞振动',amber)+label(274,26,air?'振动传到右端':'右端静止',blue)+
        box(40,50,276,81,air?'#e2f1f6':'#fdfcf8',3)+
        (air?rows(49,j=>rows(6,k=>disc(40+138*(j+1)/25+shift((j+1)/25),60+k*12,2.1,j===24?amber:blue))):
          label(178,96,'真空 · 无传播介质',ink))+
        box(13,85,piston-13,12,amber)+box(piston-8,48,8,85,amber,3)+box(receiver,48,8,85,green,3)+
        line(40,149,316,149,ink)+rows(5,i=>line(40+69*i,144,40+69*i,154))+
        label(178,176,air?'全长 2 m · '+(2/lambda)+' 个波长':'全长 2 m',ink)+
        label(57,214,t+' ms',blue)+line(111,209,330,209,blue,4)+grip(111+t*21.9,209,blue)+
        handle('time',86,184,262,54);
      return [image,air?`空气中已形成向右传播的周期性声波。微团在原位置附近往复运动。取声速 340 m/s，波长 λ ＝ 340 / ${f} ${reading(lambda)} m。`:
        '活塞仍在振动。真空中没有传递振动的介质，也没有其他传声路径，右端因此保持静止。'];
    },(_,x)=>[(x-111)/21.9],[['空气慢看',[1,170,1]],['振动加快',[1,340,1]],['抽成真空',[1,340,0]]]);

  register(['物理/回声测距','物理/声音传递信息和能量'],
    '等到回声，用了几秒？',
    '声源和接收器在同一处。横拖山崖改变距离，拖动时间点跟随一个声脉冲。取空气中声速 340 m/s。',234,
    [['单程距离（m）',17,170,102,17],['经过时间（ms）',0,1000,500,25]],(s,t)=>{
      const end=42+1.63*s,d=340*t/1000,back=d>=s,done=d>=2*s,x=42+1.63*(back?Math.max(2*s-d,0):d);
      const image=label(180,26,done?'收到回声':back?'声脉冲返回':'声脉冲发出',blue)+
        box(13,135,334,13,'#a6c7af',4)+
        `<path d="M${end} 135V55l13 -16 12 13v83Z" fill="#729082"/>`+
        box(17,78,23,38,ink,4)+disc(29,88,5,gold)+disc(29,104,7,water)+
        arrow(42,79,end,79,green)+arrow(end,115,42,115,amber)+
        grip(end,54,green)+disc(x,back?115:79,8,'white')+disc(x,back?115:79,6,back?amber:green)+
        label(180,171,'单程 '+s+' m · 往返 '+(2*s)+' m')+
        label(55,210,t+' ms',blue)+line(116,205,329,205,blue,4)+grip(116+.213*t,205,blue)+
        handle('wall',44,32,305,111)+handle('time',93,180,264,54);
      return [image,`完整往返用时 ${short(2*s/340)} s。单程距离 ＝ 340 × ${short(2*s/340)} ÷ 2 ＝ ${s} m。\n`+
        (done?'回声已到达，继续等候不会增加测得的距离。':back?'声音已经反射，仍在返回。':'声音还没有到达反射面。')];
    },(id,x)=>id==='wall'?[(x-42)/1.63]:[null,(x-116)/.213],
    [['发出',[null,0]],['近崖返回',[34,200]],['远崖返回',[153,900]]]);

  register(['物理/比热容','科学/比热容','物理/热传递与内能','科学/热传递与内能'],
    '吸收相同热量，两杯谁升温快？',
    '等质量的水和食用油起初都是 20 ℃，杯形与液位为示意。从较热的热源吸收等量热量。横拖热量调节钮，比较温升。假设不发生物态变化，忽略容器吸热和散热。',244,
    [['吸热量（kJ）',0,50,20,5],['每杯质量（g）',500,1500,1000,100]],(q,m)=>{
      const cup=(x,name,c,hue)=>{
        const dt=1e6*q/(m*c),liquid=name==='水'?water:gold;
        const level=dt*1.7;
        return label(x,22,name+' · '+short(20+dt)+' ℃',hue,14)+
          box(x-68,82,68,88,liquid)+line(x-68,56,x-68,170)+line(x,56,x,170)+line(x-68,170,x,170)+
          box(x-59,62,5,100,'#ffffff88',2)+box(x-57,101,47,25,'#ffffffac',4)+label(x-33,119,m+' g',ink,12)+
          box(x+15,39,16,118,'#d4e6e7',8)+disc(x+23,157,11,ink)+
          disc(x+23,157,8,'#c44725')+box(x+20,138-level,6,20+level,'#c44725',3)+
          rows(6,i=>line(x+32,138-i*17,x+39,138-i*17,ink,1.4)+label(x+53,142-i*17,20+i*10,ink,12))+
          label(x,193,'升温 '+short(dt)+' ℃',hue,14);
      };
      const image=cup(92,'水',4200,blue)+cup(268,'油',2000,amber)+
        label(47,228,q+' kJ',ink)+line(100,222,329,222,amber,4)+grip(100+q*4.58,222,amber)+
        handle('heat',76,200,281,43);
      return [image,`按 c水 ＝ 4200、c油 ＝ 2000 J/(kg·℃) 估算。Δt ＝ Q / (cm)。\n`+
        (q?'热量从热源传向液体。油的比热容较小，吸热相同时升温更多。':'尚未吸热，两杯温度相同。')];
    },(_,x)=>[(x-100)/4.58],[['开始',[0]],['吸热 10 kJ',[10]],['热量加倍',[20]]]);

  register(['物理/斜面省力的条件','科学/斜面与省力的代价'],
    '同样的高度，长坡还是短坡？',
    '横拖坡脚，改变无摩擦斜面的长度。货箱匀速沿斜面上移，拉力平行斜面。终点比起点高 2 m，始终不变。',235,
    [['斜面长度（m）',3,8,5],['重力（N）',30,120,60,10]],(s,g)=>{
      const h=2,dx=Math.sqrt(s*s-h*h)*34,x=313-dx,f=g*h/s;
      const image=screen(14,15,155,'拉力 '+short(f)+' N',green)+screen(177,15,167,'拉绳 '+s+' m',amber)+
        box(15,192,330,12,'#bcd1cb',4)+
        `<path d="M${x} 192L313 124V192Z" fill="#acd9c6"/>`+
        line(x,192,313,124,green,4)+line(326,124,326,192,ink)+line(319,124,333,124)+line(319,192,333,192)+
        label(333,115,'2 m',ink,13)+
        `<g transform="translate(${x+.4*dx} 164.8) rotate(${-Math.asin(2/s)*180/Math.PI})">`+
        load(0,-33,g+' N')+arrow(27,-17,56,-17,amber)+'</g>'+
        grip(x,192,amber)+label(179,224,'沿坡走 '+s+' m，升高 2 m',blue)+handle('slope',20,150,245,65);
      return [image,`克服重力做功 ${g} × 2 ＝ ${2*g} J。沿斜面拉力 ${reading(f)} N。\n理想情况下，坡越长，所需拉力越小，移动距离越长，拉力做功不变。`];
    },(_,x)=>[Math.hypot((313-x)/34,2)],[['短坡',[3]],['坡长加倍',[6]]]);

  register(['物理/轮轴的力与半径','科学/轮轴与力臂'],
    '轮子越大，手上越省力吗？',
    '右侧沿轮的切线向下拉，左侧重物随轴上的绳子上升。横拖轮边圆点改变半径。轮轴固定在一起匀速转动，不计摩擦和绳重。',245,
    [['轮半径（cm）',10,30,20],['轴半径（cm）',4,10,6],['重力（N）',20,80,60,10]],(r,a,g)=>{
      const x=107,y=105,R=r*2.8,A=a*2.8,f=g*a/r;
      const image=disc(x,y,R,green)+disc(x,y,R-4,'#d9eee9')+
        rows(6,i=>line(x,y,x+Math.cos(i*Math.PI/3)*(R-3),y+Math.sin(i*Math.PI/3)*(R-3),'#7bb6a4',5))+
        disc(x,y,A,amber)+disc(x,y,A-3,gold)+disc(x,y,5,ink)+
        line(x-A,y,x-A,195,amber,3)+load(x-A,194,g+' N')+
        line(x,y,x+R,y,green,2,'4 2')+line(x+R,y,x+R,164,green,3)+
        arrow(x+R,164,x+R,196,green)+grip(x+R,y,green)+
        label(279,37,'轮 '+r+' cm',green)+label(279,68,'轴 '+a+' cm',amber)+
        screen(213,86,132,short(f)+' N',green)+label(279,141,'拉力',green)+
        label(279,183,'拉绳距离约为',ink,14)+label(279,207,'提升高度的',ink,14)+label(279,231,short(r/a)+' 倍',blue)+
        handle('radius',113,67,96,87);
      return [image,`拉力 × ${r} ＝ ${g} × ${a}，拉力 ${reading(f)} N。\n`+
        (r===a?'轮和轴半径相等，这时不省力。':'轮和轴转过相同角度，外缘移动得更远，省力但不省功。')];
    },(_,x)=>[(x-107)/2.8],[['等半径',[10,10]],['轮半径加倍',[20,10]]]);

  register(['物理/摩擦力','科学/摩擦力','物理/惯性与受力平衡','科学/力与运动状态','科学/二力平衡'],
    '拉了木箱，为什么还不动？',
    '只看水平方向。桌面上有一个 2 kg 的木箱，最大静摩擦力 8 N，滑动摩擦力 6 N。拖动右侧拉环，切换木箱初始状态。',242,
    [['拉力（N）',0,15,6],['初始状态',0,1,0,1,n=>n?'向右滑动':'静止']],(f,moving)=>{
      const sliding=moving||f>8,friction=sliding?6:f,net=f-friction;
      const state=net===0?(sliding?'匀速向右':'保持静止'):net>0?'向右加速':'向右减速';
      const image=label(180,25,state,ink,17)+label(78,57,'摩擦力 '+friction+' N',amber)+label(271,57,'拉力 '+f+' N',green)+
        box(16,132,328,18,'#bacfcd',5)+rows(20,i=>line(27+16*i,138,21+16*i,147,'#749e9b',1.5))+
        box(111,74,74,58,gold,5)+box(116,79,64,48,'#ffe0a9',4)+label(148,108,'2 kg',ink,16)+
        (friction?arrow(111,114,111-9*friction,114,amber):'')+
        (f?arrow(185,92,185+9*f,92,green):'')+grip(196+9*f,92,green)+
        label(180,181,'水平合力 '+(net===0?'0 N':Math.abs(net)+' N '+(net>0?'向右':'向左')),blue)+
        line(45,208,315,208,ink)+rows(5,i=>line(60+i*60,202,60+i*60,214,ink)+label(60+i*60,231,i*5-10,ink,12))+
        grip(180+net*12,208,blue)+handle('pull',172,67,178,65);
      return [image,`${sliding?'木箱相对桌面向右滑动，摩擦力向左。':friction?'静摩擦力与拉力大小相等、方向相反。':'水平方向不受力。'}\n向右为正，水平合力 ${f} − ${friction} ＝ ${net} N。此刻${state}。`+
        (net<0?'减速至静止后，需要重新判断静摩擦力。':'')];
    },(_,x)=>[(x-196)/9],[['将动未动',[8,0]],['开始滑动',[9,0]],['匀速滑动',[6,1]]]);

  return scenes;
})();
