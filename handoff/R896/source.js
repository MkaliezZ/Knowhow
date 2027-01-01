// Follow three independent choices from a question to an English note.
// The observation diagram is independent of those three choices.
const source896Labs=(()=>{
  const {labs,lab,choose:C,range:R,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,paper,ivory,
    rect:b,dot:d,line:l,path:p,txt:t,place:at,repeat:r,tap,drag,grip}=projectLabKit('english880 source896');
  const {prop,back,frame,txt,caption,shape,draw,box,round,kid,clock}=readingArt886;
  const slate='#6d878f',fog='#d6e4e7',night='#223e55',sea='#7abed3',plum='#6b588f';
  const plain=s=>s.replaceAll('~',''),escape=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  const title=(x,y,s,w,c=ink,size=14)=>txt(x,y,escape(s),w,c,size);
  const roundBox=(x,y,w,h,c=paper,stroke=fog,wid=1.4)=>b(x,y,w,h,c,8,stroke,wid);
  const arrow=(x,y,u,v,c=jade,w=2.5)=>l(x,y,u,v,c,w)+at(u,v,p('M0 0L-8 -5L-6 0L-8 5Z',c),1,Math.atan2(v-y,u-x)*180/Math.PI);
  const sizeOf=s=>Array.from(s).reduce((a,z)=>a+(/[MW@%]/.test(z)?.97:/[A-Z0-9]/.test(z)?.76:/[ ijtfl'.:!]/.test(z)?.4:/[^\x00-\x7f]/.test(z)?1.03:.64),0);
  const mark=(x,y,s,w,on=false,c=ink,size=15)=>{
    const h=Math.min(size,w/Math.max(1,sizeOf(plain(s))));
    const accent=c===ink?jade:gold;
    return caption(t(x,y,s.split('~').map((v,i)=>on&&i%2?
      '<tspan font-weight="800" text-decoration="underline" fill="'+accent+'">'+escape(v)+'</tspan>':escape(v)).join(''),c,h));
  };
  const split=(s,w)=>{
    if(sizeOf(plain(s))*14<=w)return [s];
    const q=s.split(' ');
    if(q.length<2){
      if(/^[\u4e00-\u9fff]+$/.test(s)&&s.length>6){const mid=Math.ceil(s.length/2);return [s.slice(0,mid),s.slice(mid)]}
      return [s];
    }
    const subsets=q.slice(1).map((_,i)=>[q.slice(0,i+1).join(' '),q.slice(i+1).join(' ')]);
    const cost=v=>Math.max(...v.map(x=>sizeOf(plain(x))));
    const [a,z]=subsets.sort((u,v)=>cost(u)-cost(v))[0];
    return a.split('~').length%2?[a,z]:[a+'~','~'+z];
  };
  const block=(x,y,s,w,on,c=ink,size=14.5)=>{
    const lines=split(s,w);
    return lines.map((line,i)=>mark(x,y+(i-(lines.length-1)*.5)*17+4.5,line,w,on,c,size)).join('');
  };
  const rail=(i,v,lo,hi,x,u,y=183)=>{
    const unit=(u-x)/(hi-lo),mid=x+(v-lo)*unit;
    return l(x,y,u,y,fog,6)+l(x,y,mid,y,teal,5)+grip(mid,y,i,unit);
  };
  const part=(role,svg)=>'<g data-part="'+role+'">'+svg+'</g>';
  const tag=(x,y,s,w,c=jade,n=13)=>b(x-w/2,y-10,w,20,c,5)+title(x,y+4.4,s,w-5,paper,n);
  const sig=(s,c=blue)=>tag(0,0,s,48,c,15);
  const alongside=(a,z)=>at(-12,-1,a,.55)+at(12,1,z,.55);
  const layer=(a,z)=>at(-3,-3,a,.88)+at(12,11,z,.57);
  const disabled=draw('M-18-17L17 17',coral,4);
  const recolor=(item,color,before='#79bb65')=>item.replaceAll(before,color);
  const crossing=(x,y,u,v,h=0)=>q=>[x+q*(u-x),y+q*(v-y)-4*h*q*(1-q)];
  const fade=(a,f)=>'<g opacity="'+Math.max(0,Math.min(1,f))+'">'+a+'</g>';
  const drop=shape('M0-20Q27 11 2 19Q-24 17 0-20Z',sea)+draw('M-8 7Q-7 13-1 12',paper,2.2);
  const dish=round(0,0,19,paper)+d(0,0,13,sky,blue);
  const river=shape('M-7-21C13-10-31 0-8 20H12C-10 2 27-7 6-21Z',sea,blue,1.6);
  const field=box(-22,-16,44,32,'#90c179')+r(5,i=>l(-18+i*7,11,-11+i*7,-11,'#d8eaa4',2.4));
  const nut=shape('M-16 6Q-17-7-3-11L2-20 7-10Q22 1 11 12Q0 22-16 6Z','#b5784b')+draw('M-3-5Q-9 1-4 9',gold,2.4);
  const lens=round(-5,-5,15,sky)+l(6,6,21,21,ink,5)+draw('M-14-7Q-13-13-5-14',paper,3);
  const shoe=shape('M-16-19H-1L3 3Q21 1 20 14H-16Z',ochre)+b(-18,11,40,6,ink,1)+l(-15,-13,-1,-13,gold,3);
  const hockey=draw('M12-20L0 11-17 11',ochre,6)+b(-5,16,15,6,ink);
  const guitar=at(0,1,shape('M-5-10Q8-10 6 0Q18 9 5 18Q-13 20-8 1Q-13-5-5-10Z',orange)+
    box(-3,-26,6,24,'#ab7547',1)+d(0,2,4,ink)+l(-5,12,5,12,ink,2.4)+l(0,-24,0,11,paper,1),.89,42);
  const flower=r(10,i=>at(0,0,d(0,-14,6,gold,ochre,1.1),1,i*36))+round(0,0,10,'#8c541e');
  const bee=round(-8,-11,8,paper)+round(3,-11,7,paper)+shape('M-20 3Q-11-16 12-5Q22 12 0 13Q-15 13-20 3Z','#b26930')+
    l(-9,-4,-9,10,gold,3.8)+l(1,-5,1,11,gold,3.8)+round(12,0,8,'#834328')+d(15,-1,1.7,paper);
  const fence=r(4,i=>at(-18+i*12,0,shape('M-5 16V-8L0-15 5-8V16Z','#e6b878')))+box(-24,-4,48,7,ivory,1);
  const roof=shape('M-24 9L0-12 24 9Z',coral)+box(-18,9,36,10,ivory,1);
  const knife=shape('M-4-2V-13Q-4-21 5-24V0H-4Z',fog)+box(-3,-1,8,22,ochre,2);
  const fork=draw('M0 19V-15M-7-20V-7Q0-1 7-7V-20M0-20V-6',slate,3)+box(-4,0,8,22,ochre,2);
  const bat=at(0,0,shape('M-2 20V5L-5-13Q-4-22 5-18L4 0 2 6V20Z',ochre)+l(-5,20,5,20,ink,3),1,35);
  const whale=shape('M-20 5Q-3-15 12 2L23-9 21 4Q28 10 15 10Q-13 25-20 5Z',blue)+
    d(-11,6,1.7,paper)+draw('M-6-7Q-9-16-13-13M-5-7Q0-19 5-14',sea,2.4);
  const shell=shape('M-22-5Q-10-26 0-16Q12-25 22-5L8 17H-8Z','#f5a883')+
    r(3,i=>l(-13+i*13,-8,-3+i*3,12,ivory,2));
  const wool=d(0,0,18,plum,ink,1.7)+r(4,j=>l(-16+j*5,-5-j*3,-3+j*6,14-j*3,paper,1.3))+
    draw('M-9 15Q-4 22 18 19',plum,2.3);
  const bamboo=r(3,i=>at(-12+i*12,0,box(-4,-20,8,40,'#85b64c',2)+l(-4,-10,4,-10,jade)+l(-4,6,4,6,jade),1,i*6-7));
  const mask=shape('M-20-17Q0-25 20-17Q20 19 1 22Q-21 18-20-17Z',gold)+
    r(2,i=>at(i?8:-8,-5,shape('M-5 0Q0-8 5 0Q0 6-5 0Z',paper)))+draw('M-10 5Q0 17 10 5',coral,3.2);
  const markInk=draw('M-15 11L-5-14 15-3-4 8-9-3',coral,3);
  const bottle=box(-10,-10,20,30,sky,5)+box(-5,-17,10,8,sky,2)+box(-6,-21,12,6,blue,2)+b(-9,0,18,9,teal,0);
  const thermometer=box(-5,-21,10,38,paper,5)+l(0,11,0,-12,orange,4)+round(0,15,8,orange);
  const redCap=recolor(prop.cap,coral,blue),redCoat=recolor(prop.coat,coral);
  const redLeaf=recolor(prop.leaf,coral),yellowLeaf=recolor(prop.leaf,gold);
  const twoTags=tag(-4,-8,'A',24,teal)+tag(5,8,'B',24,plum);
  const snowflake=r(6,i=>at(0,0,draw('M0 0V-22M-5-17L0-11 5-17',blue,2.4),1,i*60));
  const bar=(k=4)=>r(k,i=>box(-20+10*i,-10,10,20,'#9b5d43',2)+b(-17+10*i,-7,4,14,'#d39973',1));
  const sprites={
    sea:at(0,0,back.beach,.44),lids:alongside(dish,dish),
    cheese:shape('M-22-7L4-16 21-8V14H-22Z',gold)+d(2,7,4,ochre)+d(-13,0,3,ochre),
    dishes:alongside(dish,dish),field,guitar,drop,nut,boots:alongside(shoe,shoe),hockey,books:alongside(prop.book,prop.book),
    spin:layer(prop.globe,prop.loop),orbit:at(-11,-2,prop.sun,.54)+at(10,3,prop.globe,.58)+draw('M-22-6Q12-23 21 1Q4 27-19 7',blue,1.4),
    tags:twoTags,cook:layer(kid(paper),prop.bowl),baton:bat,sunflower:flower,bee,park:prop.tree,
    swim:at(0,-4,prop.child,.68)+r(3,i=>draw('M-22 '+(3+6*i)+'q7-5 14 0t14 0t14 0',blue,3)),
    knife,fork,rugby:at(0,0,shape('M-21 0Q0-25 21 0Q0 25-21 0Z','#9c5b37')+
      l(-11,0,11,0,paper)+r(5,i=>l(-9+i*4,-3,-9+i*4,3,paper,1.4)),1,-30),
    stop:round(0,0,18,coral)+l(-10,0,10,0,paper,4),
    look:shape('M-22 0Q0-24 22 0Q0 24-22 0Z',paper)+round(0,0,8,teal)+d(0,0,3,ink),
    roof,fence,children:alongside(kid(blue),kid(orange)),redCap,redCoat,
    ski:at(0,-2,shoe,.83)+draw('M-23 16H14Q21 16 22 10',blue,4),keys:alongside(prop.key,prop.key),
    snowflake,share:alongside(prop.bread,prop.bread),bun:round(0,0,18,ivory)+draw('M-8-8L-3-13M6-8L1-13',ochre),
    recipe:layer(prop.book,prop.bowl),hotel:layer(prop.hall,prop.bed),redLeaf,river,yellow:round(0,0,18,gold),
    lens,stamps:alongside(prop.stamp,prop.stamp),poster:layer(prop.paper,prop.chess),blueScarf:recolor(prop.scarf,blue,'#e35244'),
    dance:at(0,1,kid(plum,'run'),.87,17),mask,rail:l(-22,-10,22,-10,coral,3)+
      r(5,i=>l(-20+i*10,-10,-20+i*10,12,coral,2.4))+l(-22,12,22,12,ink,4),
    badge:layer(prop.identity,prop.star),whale,hand:prop.palm,buyer:layer(kid(blue),prop.coin),
    tap:draw('M-18 17V-10H13V-2M-9-18V-10M-16-18H-2',slate,5)+at(13,10,drop,.37),
    bank:layer(prop.hall,prop.coin),cafe:layer(prop.store,prop.cup),pearl:round(0,0,17,ivory)+d(-5,-4,4,paper),
    cotton:r(5,i=>at(0,0,round(0,-10,10,paper),1,i*72))+d(0,0,9,paper),bamboo,bar:bar(),halfBar:at(10,0,bar(2)),
    percent:sig('%'),shell,noCamera:prop.camera+disabled,skyMap:b(-20,-15,40,30,night)+at(0,0,prop.star,.61),
    calendar:prop.paper,abundant:layer(prop.basket,prop.heart),stick:at(0,0,box(-3,-21,6,42,ochre),1,35),
    wool,linen:box(-19,-19,38,38,ivory)+r(7,i=>l(-15+5*i,-17,-15+5*i,17,ochre,1)+l(-17,-15+i*5,17,-15+i*5,slate,1)),
    skirt:shape('M-10-18H10L22 15H-22Z',night)+l(-10,-12,10,-12,slate,3),ears:shape('M-12 17L-20-19 -4-6 4-6 20-19 12 17Z',plum),
    down:arrow(0,-19,0,18,blue,3),totalScore:sig('80'),meanScore:sig('16',plum),
    prints:alongside(prop.shoes,prop.shoes),parcel:prop.box,sand:prop.dunes,pipe:box(-20,-8,40,16,sky)+l(-19,0,19,0,blue,6),
    pin:shape('M0 22Q-32-12-9-19Q17-28 15-5Q14 8 0 22Z',orange)+round(0,-7,7,paper),
    statue:at(0,-3,kid(slate),.69)+box(-13,12,26,8,fog),print:layer(prop.art,prop.paper),mark:markInk,room6:layer(prop.door,sig(6)),
    bottle,thermometer,tallPair:alongside(kid(teal),kid(orange)),yellowLeaf,quiet:prop.sound+disabled,
    drain:box(-19,-13,38,26,slate)+r(5,i=>l(-14+7*i,-8,-14+7*i,8,ink,3)),
    roundRoof:shape('M-23 7A23 23 0 0 1 23 7Z',teal)+box(-20,7,40,9,ivory),
    h2o:sig('H₂O'),co2:sig('CO₂'),fuel:layer(prop.jar,drop),checklist:layer(prop.paper,prop.ok)
  };
  const glyph=key=>{
    if(key.startsWith('?'))return layer(glyph(key.slice(1)),prop.question);
    if(key.startsWith('!'))return glyph(key.slice(1))+disabled;
    if(key.startsWith('#'))return clock(...key.slice(1).split('.').map(Number));
    if(key.startsWith('@'))return sig(key.slice(1));
    if(key.includes('*')){
      const [id,n]=key.split('*');
      return r(+n,i=>at((i-(n-1)/2)*43/n,0,glyph(id),.96/n));
    }
    const symbol=sprites[key]||prop[key];
    if(!symbol)throw Error(key);
    return ['class','crowd','team','friends','family','town','land','woods'].includes(key)?at(0,0,symbol,.51):symbol;
  };
  const image=(id,x,y,size=1,angle=0)=>at(x,y,glyph(id),size,angle);
  const unpack=code=>code.includes(':')?code.split(':'):['light',code];
  const paint=(code,z=1)=>{
    const [scene,ids]=unpack(code),objects=ids.split('+');
    return back[scene]+objects.map((id,i)=>image(id,(i-(objects.length-1)/2)*45,2,objects.length===1?1.2*z:.87*z)).join('');
  };
  // Observation windows are independent of the three question controls.
  // The local drawing area is 160 × 112 in all full size illustrations.
  const windows={};
  function register(k,input,view,kind='观察',split=false){
    if(windows[k])throw Error('Duplicate observation '+k);
    windows[k]={input,view,kind,split};
  }
  const compare=(k,name,labels,view,start=0)=>register(k,C(name,labels,start),view,'对照');
  const slide=(k,name,view,start=0)=>register(k,R(name,0,100,start,'%',10),v=>view(v/100),'试演');
  const stage=place=>at(80,56,back[place],place==='park'?1.46:1.5);
  const halo=(x,y,r)=>d(x,y,r,'none',paper,5)+d(x,y,r,'none',ochre,2.3);
  const number=(x,y,n,c=jade)=>d(x,y,11,c)+title(x,y+4,n,19,paper,12.5);
  const badge=(x,y,s,active=true,w=66)=>tag(x,y,s,w,active?jade:slate);
  const describe=(s,q)=>s+' · '+(q===0?'开始':q===1?'结束':Math.round(q*100)+'%');
  const bubble=(word,width=92)=>b(-width/2,-12,width,24,paper,8,ink,1.4)+
    shape('M-20 11L-26 21 -9 11',paper)+title(0,5,word,width-8,ink,14);
  const trail=(start,end,q,c=blue)=>l(...start,...end,fog,4)+
    l(...start,start[0]+(end[0]-start[0])*q,start[1]+(end[1]-start[1])*q,c,4);
  const flip=(k,name,keys,view,notes)=>compare(k,name,keys,v=>[view(v),notes[v],keys[v]]);
  const animate=(k,name,where,draw,read,start=30)=>slide(k,name,q=>[
    stage(where)+draw(q),read(q),describe(name,q)
  ],start);
  const transit=(k,name,where,background,thing,route,text,start=20,size=.86)=>{
    animate(k,name,where,q=>background.map(([a,x,y,h,angle])=>image(a,x,y,h,angle)).join('')+
      image(thing,...route(q),size),q=>q<.5?text[0]:text[1],start);
  };
  // Each strip has its own phrases. Pick either object directly to inspect
  // the relation it has to a person, source, intention, or unit.
  const inspect=(k,name,labels,pics,notes,where='light')=>{
    register(k,C(name,labels),v=>{
      const art=stage(where)+pics.map((id,i)=>{
        const x=i?119:41,active=v===i;
        return tap(3,i,(active?d(x,43,33,'#ffedb4',ochre,1.7):'')+
          image(id,x,43,active?1.19:.89)+badge(x,92,labels[i],active,70)+
          b(i*80,0,80,112,'transparent'));
      }).join('');
      return [art,notes[v],labels[v]];
    },'对照',true);
  };
  const actor=(k,who,scenes,items,answers,explain)=>{
    compare(k,'跟随人物',who.map(s=>'看 '+s),v=>{
      const x=v?112:48,other=v?42:118;
      return [stage(scenes[v])+at(x,53,kid(v?plum:blue,'wave'),1.13)+
        image(items[v],other,55,.98)+badge(x,92,who[v],true,68)+
        arrow(v?87:68,58,v?73:84,58,ochre)+badge(other,20,answers[v],true,76),
        explain[v],who[v]+' · '+answers[v]];
    });
  };
  const exchange=(k,who,things,labels,notes,place='room')=>{
    compare(k,'追踪对象',labels,v=>{
      const x=v?126:34;
      return [stage(place)+r(2,j=>at(34+92*j,49,kid(j?orange:blue),1.12)+badge(34+92*j,91,who[j],j===v,60))+
        halo(x,46,30)+image(things[v],80,27,.82)+
        arrow(80,50,v?104:56,54,plum),notes[v],labels[v]];
    });
  };
  // Multiple tags on a single bird, different denominators and different
  // units are represented explicitly. The counts on the source stay fixed.
  flip(1,'切换单位',['看英亩','看住户'],v=>{
    const grid=v?r(30,i=>image('home',18+i%10*14,18+Math.floor(i/10)*26,.287)):
      r(90,i=>b(22+i%10*11.7,5+Math.floor(i/10)*8.55,10.3,7.4,i%3?'#65ae7a':'#96c679',1));
    return stage('light')+grid+tag(80,97,v?'30 × 10 homes':'9 × 10 acres',125);
  },['每小格表示 1 英亩，90 英亩是占地面积。','一个小屋图标表示 10 户，共 300 户。住户数和面积不是同一种量。']);
  slide(2,'单圈进度',q=>{
    const a=2*Math.PI*q,spin=at(40,42,prop.globe,.89)+
      at(40,42,l(0,-16,0,-29,gold,3)+d(0,-29,3,paper),1,360*q);
    const orbit=d(119,42,26,'none',sky,1.5)+image('sun',119,42,.64)+image('globe',119+26*Math.sin(a),42-26*Math.cos(a),.43);
    return [stage('night')+spin+orbit+tag(41,90,Number((14*q).toFixed(1))+' h',66,blue)+tag(119,90,Math.round(50*q)+' d',66),
      '左边一圈是 14 小时，右边一圈是 50 天。这里各看自己周期的同一比例，两个刻度用的单位不同。',
      describe('各自一圈',q)];
  },50);
  register(3,R('双标签的鸟',0,10,3,'只'),v=>{
    const birds=r(10,i=>{
      const x=20+30*(i%5),y=20+39*Math.floor(i/5);
      const flags=i<v?d(x-5,y+13,4.2,orange,ink)+b(x+1,y+9,8,8,plum,1,ink):'';
      return tap(3,i+1,image('bird',x,y,.54)+flags+b(x-15,y-16,30,37,'transparent'));
    });
    return [stage('cool')+birds+tag(80,96,v+' / 10',78),
      (v===3?'原句 Three of them。':'假设改动双标签数。')+'圆点和方块贴在同一只鸟上。观察对象仍是 10 只。',
      '两类重叠 '+v+' 只'];
  },'试改',true);
  const format=t=>Math.floor(t/60)+':'+String(t%60).padStart(2,'0');
  const timed=(k,from,to,first,second,start=0)=>{
    const elapsed=to-from;
    register(k,R('已过去',0,elapsed,start,'分钟',5),v=>{
      const now=from+v,hand=m=>clock(Math.floor(m/60),m%60);
      const x=22+116*v/elapsed;
      return [stage('light')+at(40,42,hand(now),1.35)+at(120,42,hand(to),1.35)+
        tag(40,82,format(now),55,blue)+tag(120,82,format(to),55)+
        trail([22,102],[138,102],v/elapsed)+d(x,102,5,gold,ink,1.2),
        first+'在 '+format(from)+'，'+second+'在 '+format(to)+'。左钟走到 '+format(now)+'，'+
        (v===elapsed?'两个时刻相合。':'还差 '+(elapsed-v)+' 分钟。'),
        (v>0?'还剩 ':'相隔 ')+(elapsed-v)+' 分钟'];
    },'回放');
  };
  timed(8,240,270,'出发','派对开始');
  timed(38,165,180,'当前时刻','工作结束');
  timed(205,490,520,'信号中断','任务结束');
  register(25,R('数活动天数',1,5,3,'天'),v=>[
    stage('light')+box(11,10,138,89,paper,7)+b(11,10,138,25,blue,6)+title(80,28,'March',94,paper,16)+
    r(5,j=>b(17+j*26,47,22,j<v?37:15,j<v?mint:fog,5)+(j<v?number(28+j*26,67,j+1):'')),
    'March 是三月，five days 表示持续五天。格子按活动顺序编号，没有指定在几号开始。',
    '数到第 '+v+' 天'],'数一数');
  register(49,R('试摆钢笔',2,8,4,'支'),v=>[
    stage('desk')+r(v,j=>image('pen',19+j*17,25,.68,-8))+r(6,j=>image('ruler',21+j*23,79,.62,62)),
    '试摆的 '+v+' 支只是一种可能，some 没有给出确数。six rulers 的尺子必须是六把。',
    'some 和 six'],'试改');
  register(58,R('查看位置',1,4,2,'号'),v=>{
    const colors=[coral,blue,coral,gold],words=['red','blue','red','yellow'];
    return [stage('cool')+r(4,i=>{
      const x=23+38*i,on=v===i+1;
      return tap(3,i+1,d(x,46,on?16:13,colors[i],ink,1.4)+
        (on?arrow(x,15,x,27,ochre):'')+number(x,79,i+1,on?jade:slate)+b(x-18,9,36,89,'transparent'));
    }), 'first 和 third 固定两处红色。当前第 '+v+' 项是 '+words[v-1]+'。',v+' · '+words[v-1]];
  },'追踪',true);
  register(59,R('沿标尺走',0,8,4,'km'),v=>{
    const x=20+15*v;
    return [stage('light')+r(2,i=>{
      const y=i?82:39,m=i?8:1;
      return l(20,y,140,y,fog,5)+l(20,y,20+m*15,y,teal,4)+r(9,j=>d(20+j*15,y,2,j>m?slate:jade))+
        image(i?'bus':'child',20+15*Math.min(m,v),y-15,.64);
    })+l(x,9,x,91,ochre,1.8,'4 3')+title(80,105,'1 km × 8',108,ink,12),
      '标尺每格 1 km。步行对应 1 km，Kim 乘车对应 8 km。这里只比较路程，不比较速度。','标到 '+v+' km'];
  });
  register(60,R('逐排数杯子',0,5,3,'排'),v=>[
    stage('cool')+r(30,i=>i<6*v?image('cup',21+i%6*23,13+Math.floor(i/6)*21,.38):
      d(21+i%6*23,13+Math.floor(i/6)*21,3,slate)),
    '已经数出 '+(6*v)+' 个。全部 5 排共 30 个，是上周记录。less waste 是目标。','6 × '+v+' = '+6*v],'清点');
  const dated=(k,name,years,events,icons,scene='light')=>{
    compare(k,name,years.map(String),v=>[
      stage(scene)+image(icons[v],80,35,1.17)+l(35,72,125,72,slate,3)+
      r(2,j=>d(35+90*j,72,j===v?6:3,j===v?orange:slate)+badge(35+90*j,94,years[j],j===v,61)),
      events[v],'相隔 '+(years[1]-years[0])+' 年']);
  };
  dated(63,'发行年份',[2011,2022],['first 标明开头的一枚。','last 标明末枚。两端年份不能说明总共发行多少枚。'],['stamp','stamps']);
  dated(68,'查看年代',[1620,1850],['先是 built a gate，修建城门。','后来 rebuilt the wall，重建城墙。'],['gate','wall'],'day');
  dated(226,'服务年份',[2016,2019],['先开设专栏。','三年后增加求助热线。'],['paper','phone']);
  compare(66,'到访时间',['上午','正午'],v=>[
    stage('room')+at(43,46,clock(v?12:9),1.16)+at(115,47,kid(v?blue:teal,'wave'),1.06)+
    tag(42,91,v?'12:00':'9:00',57)+tag(115,91,v?'Mr Wu':'Mrs Li',65,blue),
    v?'at noon 对应十二点，领队是 Mr Wu。':'at nine 后出现 Mrs Li，是她带大家进去。',v?'noon':'nine']);
  register(82,R('依次看桥',1,2,1,'号'),v=>[
    stage('lake')+r(2,i=>{
      const x=43+76*i;
      return image('bridge',x,57,1.31)+at(x,45,sprites.rail,1.13)+
        (i===v-1?arrow(x,19,x,34,ochre):'')+number(x,91,i+1,i===v-1?jade:slate);
    }), '第 '+v+' 座的栏杆是红色的。both 说明两座桥都有这个特点。','第 '+v+' 座'],'核对');
  register(88,R('沿路读数',0,6,3,'miles'),v=>[
    stage('day')+l(17,83,143,83,ivory,8)+r(7,i=>d(17+i*21,83,3.4,i<=v?jade:slate))+
    image('child',17+v*21,58,.85)+title(80,103,'miles',61,ink,11),
    '沿刻度已走 '+v+' 英里。原句 six miles 是距离，great 是个人的评价。','已走 '+v+' / 6'],'计量');
  register(99,R('试改命中次数',0,20,5,'次'),v=>{
    const shots=r(20,i=>{
      const x=21+i%5*29,y=15+22*Math.floor(i/5);
      return tap(3,i+1,(i<v?d(x,y,9,orange,ink)+l(x-7,y,x+7,y,ink,1.3)+draw('M'+x+' '+(y-8)+'q-6 8 0 16',ink,1.3):
        d(x,y,8,paper,slate,1.6))+b(x-14,y-11,28,22,'transparent'));
    });
    return [stage('light')+shots+tag(80,98,v+' / 20',75),
      (v===5?'原句记录五次命中。':'这里临时改了命中次数。')+'每个圆表示一次尝试，橙色为命中，空心为未中。排列不表示先后。','命中率 '+(v*5)+'%'];
  },'试改',true);
  register(109,R('试留几格',1,4,2,'格'),v=>[
    stage('desk')+at(80,26,bar(),2.12)+at(80,81,bar(v),2.12),
    '上排原来有 4 格，下排剩 '+v+' 格。'+(v===2?'2 是 4 的一半，对应 half-size。':'试改后比例为 '+v+'/4，不是原文的 half-size。'),
    '下排为 '+v+' / 4'],'试改');
  register(111,R('八年级占比',0,100,45,'%',5),v=>{
    const art=[30,v].map((percent,i)=>{
      const y=32+i*53;
      return title(79,y-11,'Grade '+(i?8:5)+' · '+percent+'%',134,i?plum:blue,13.5)+r(20,j=>
        b(11+j*7,y,5.4,j<percent/5?19:8,j<percent/5?(i?plum:blue):fog,1));
    }).join('');
    return [stage('light')+art,(v===45?'原题 45%。':'试改八年级占比。')+
      '两行的分母是各自年级的人数。人数未知，不能直接比较选美术的实际人数。',
      v===30?'两组占比相同':(v>30?'高 ':'低 ')+Math.abs(v-30)+' 个百分点'];
  },'比较');
  compare(129,'选择尺度',['制作','传承'],v=>[
    stage('light')+image('bowl',35,54,1.04)+
    (v?r(5,i=>b(71+i*15,32,12,42,i%2?blue:teal,3)):r(2,i=>image('calendar',85+40*i,54,.76)))+
    tag(104,96,v?'500 years':'2 days',88),v?'每条表示一百年，合起来是五百年的历史。':'每个日历图标代表一天，做一个碗用两天。',v?'历史长度':'单件用时']);
  compare(134,'查看事件',['出发','到达','返回'],v=>{
    const h=[8,10,4][v];
    return [stage('light')+at(40,48,clock(h),1.26)+image(['right','flag','left'][v],114,49,1.07)+tag(80,93,h+':00',64),
      ['left 对应八点。','十点是 arrived，不要填到出发或返程栏。','returned 对应四点。没有注明上下午。'][v],['left','arrived','returned'][v]];
  });
  register(150,R('假设 B 队人数',2,8,5,'人'),n=>[
    stage('light')+tag(80,15,'A · 80',80)+r(5,i=>b(18+i*16,30,14,12,blue,2))+
    r(n,i=>b(18+i*16,56,14,12,teal,2))+tag(80,91,'B · 16 × '+n,96,plum),
    '每格表示 16 分。A 的整条是总分，B 每人的平均分是 16。假设 B 有 '+n+' 人，总分才是 '+(n*16)+'。原文未给人数。',
    '假设 B 总分 '+(n*16)],'试改');
  const coins=(value,total,step,color)=>r(total,j=>at(16+14.3*(j%10),16+22*Math.floor(j/10),
    j<value?round(0,0,6,color)+l(-1,-2,2,-2,paper,1.6):d(0,0,4,'none',slate,1.1),step));
  flip(166,'区分钱的来源',['节省','收到'],v=>stage('light')+
    image(v?'hand':'bowl',35,47,.88)+r(v?5:3,j=>at(73+j%3*27,33+37*Math.floor(j/3),round(0,0,11,gold)+title(0,4,'£',18),.97))+
    tag(80,95,v?'£5':'£3 less',83),['午餐少花 3 英镑，比较的是两次的差额。','收到 5 英镑是新收入。原文没有写最终余额。']);
  register(172,R('试改利息',0,5,2,'英镑'),n=>[
    stage('light')+coins(20,20,1,gold)+at(36,53,coins(n,5,1,teal))+tag(80,95,'£20 + £'+n,93),
    (n===2?'原句利息 2 英镑。':'假设利息改成 '+n+' 英镑。')+'金色本金为 20 英镑，绿色是利息。两项小计不能代表整个账户的余额。','合计 £'+(20+n)],'试改');
  register(182,R('游泳天数',0,7,2,'天'),n=>[
    stage('light')+r(2,j=>image(j?'swim':'book',21,30+52*j,.66)+r(7,i=>b(42+16*i,18+52*j,13,!j||i<n?24:9,!j||i<n?teal:fog,3))),
    (n===2?'原句说一周游泳两天。':'换个假设试试。')+'上面读书七天，下面游泳 '+n+' 天。格子按天计，不指定星期几。这里假设每天只游一次。',
    n===7?'每天都游泳':n===2?'twice a week':n===1?'once a week':n+' days a week'],'试改');
  register(193,R('假设水面',0,60,20,'%',5),n=>{
    const cells=r(20,i=>{
      const col=i<8?mint:i<8+n/5?sky:fog;
      const obj=i<8?'tree':i<8+n/5?'drop':'';
      const x=9+(i%5)*29,y=7+25*Math.floor(i/5);
      return b(x,y,26,23,col,3)+(obj?image(obj,x+13,y+11,.39):d(x+13,y+11,1.4,slate));
    });
    return [stage('light')+cells,(n===20?'原文为 40% 和 20%。':'水面改成了 '+n+'%。')+
      '每格 5%。树木占 40%，其余 '+(60-n)+'% 的用途没有交代。','水面占 '+n+'%'];
  },'试改');
  register(201,R('观察温度计',20,34,28,'°C'),n=>{
    const y=89-(n-20)*5;
    return [stage('light')+image('drop',116,57,1.12)+box(31,9,12,90,paper,6)+l(37,94,37,y,coral,5)+
      round(37,95,10,orange)+r(8,j=>l(45,89-j*10,j%2?51:57,89-j*10,ink,1.3)+(j%2?"":title(69,93-j*10,20+2*j,23,ink,11.4)))+
      tag(119,95,'White Dew',72,blue,12), (n===28?'当天当地正午读数是 28°C。':'这里把温度改为 '+n+'°C。')+
        'White Dew 是节气名称，不规定某个温度。',n+' °C'];
  },'试改');
  // Materials, movement, signs and participants. A question can mention
  // both objects, so each action keeps its speaker and setting attached.
  compare(0,'打开机器',['近处','远处'],v=>{
    const art=stage('room')+r(2,i=>{
      const x=8+i*76;
      const closed=i?round(x+34,54,23,slate)+round(x+34,54,18,sky):box(x+5,31,57,49,sky);
      const dishes=r(3,j=>at(x+20+13*j,56,dish,.48))+l(x+9,67,x+58,67,ink,3);
      const clothes=round(x+34,54,22,sky)+image('shirt',x+34,54,.73,20);
      return box(x,14,67,75,paper,6)+l(x+2,26,x+65,26)+d(x+54,20,3,teal)+
        (i===v?(i?clothes:dishes):closed)+
        (i===v?l(x+5,86,x+61,86,ochre,4):'')+title(x+33,105,i?'that':'this',52,ink,12);
    });
    return [art,v?'That one 换到另一台机器。看 washes 后的 clothes。':'This machine 指这台，里面洗的是 dishes。',
      v?'clothes':'dishes'];
  });
  compare(4,'观察动作',['吹气','拨弦'],v=>[
    stage('light')+(v?image('guitar',86,56,1.71)+image('hand',51,40,.82,39)+arrow(55,75,78,75,coral):
      image('flute',99,66,1.39)+r(3,i=>arrow(18,25+11*i,58,39+11*i,blue,2))),
    v?'pluck 后面提到琴弦，图中箭头标示手的动作。':'blow 指吹气。箭头只表示气流方向。',v?'pluck':'blow']);
  animate(6,'打开饭团','desk',q=>r(2,i=>{
    const x=41+i*78;
    return round(x,47,30,ivory)+r(3,j=>image(i?'nut':'bean',x+(j-1)*13,47+9*(j%2),.34))+
      fade(round(x,47,29,paper),1-q)+tag(x,93,i?'Yours':'My',57,i?plum:jade);
  }),q=>q<.4?'同一种食物，先看 My 和 Yours。':'第一份是豆馅，另一份是坚果馅。',50);
  inspect(7,'看动词',['wear','play'],['boots','hockey'],['wear 后接的是冬天穿的 boots。','play 后面说的是 hockey 这项运动。'],'winter');
  flip(10,'看方向',['树需要','树提供'],v=>stage('day')+image('tree',79,55,1.89)+
    (v?b(84,81,64,8,'#477760',4)+image('child',128,63,.84)+arrow(100,54,121,77,blue):
      image('drop',31,53,.76)+arrow(45,62,69,81,blue)),['水是树木需要的。','树荫是树给人带来的。']);
  actor(11,['Jo','Pat'],['room','lake'],['brush','swim'],['paint','swim'],['和 Jo 一起画画。','和 Pat 一起游泳。']);
  const origin=(k,people,nations,objects=['identity','globe'])=>{
    compare(k,'选择姓名',people.map(w=>'看 '+w),v=>[
      stage('light')+image(objects[v],118,39,.94)+at(40,54,kid(v?plum:orange,'wave'),1.22)+
      arrow(72,48,90,48)+tag(40,91,people[v],64,v?plum:blue)+tag(116,83,nations[v],75),
      '这一句里，'+people[v]+' 和 '+nations[v]+' 对应。用 from 后面的词核实。',people[v]+' · '+nations[v]]);
  };
  origin(12,['Kai','Joy'],['Perth','Leeds']);
  origin(28,['Sam','Tara'],['Canada','India']);
  origin(41,['Max','Jun'],['France','Korea'],['rugby','baton']);
  flip(13,'查看箱子',['蓝箱','红箱'],v=>
    stage('light')+box(15,39,58,50,v?coral:blue)+image(v?'coat':'books',44,37,1.18)+b(16,56,56,31,v?coral:blue,1)+
      arrow(81,58,100,58)+at(128,v?60:68,kid(orange),v?1.32:.87),['蓝箱装书，for kids 指给孩子们。','红箱装外套，for adults 指给成年人。']);
  compare(14,'同班同学',['Jo 家','Ali 家'],v=>[
    stage('day')+image('school',80,20,.73)+image('home',24,61,.82)+image('home',v?135:68,61,.82)+
    tag(24,95,'I',33)+tag(v?135:68,95,v?'Ali':'Jo',42,blue)+l(28,40,79,29,blue,1.2,'4 3')+
    l(v?133:69,40,79,29,blue,1.2,'4 3'),
    v?'Ali 也同班，但住得远。这里只示意相对位置。':'Jo 同时符合 in my class 和 next door。',v?'far away':'next door']);
  flip(15,'调查活动',['做饭','购物'],v=>stage(v?'day':'room')+image('boy',33,52,1.05)+
    image(v?'store':'cook',113,60,1.12)+image(v?'cross':'ok',75,26,.72),['对 cook 回答 Yes。','对 shop 的回答是否定。']);
  flip(16,'听到第几步',['婉拒','改选'],v=>stage('desk')+image(v?'rice':'soup',81,77,1.21)+
    at(80,27,bubble(v?'Rice, please.':'No, thanks.',116)),['婉拒针对 soup。','接下来说 Rice, please. 换成米饭。']);
  flip(17,'查看收纳',['网兜','架子'],v=>stage('room')+
    (v?l(23,75,138,75,ochre,6)+image('baton',66,55,1.12,47)+image('baton',89,39,.84,49):
      r(3,j=>image('ball',56+j*25,47+j%2*11,.78))+draw('M36 30Q43 111 113 81L125 29M42 47H119M52 68H116M56 32L80 85M84 30L101 84M108 31L72 82',jade,2)),
    ['balls 的位置是 in the net。','bats 的收纳位置是 on the shelf。']);
  actor(18,['Ms Li','Rae'],['room','books'],['teacher','book'],['teaches','pupil'],['teaches 提示职业。','Rae 是学生，York 指来源。']);
  transit(19,'蜜蜂来访','day',[['sunflower',119,58,1.44]],'bee',crossing(21,61,99,44,21),
    ['I 指黄色的向日葵。','来访的是棕色蜜蜂。brown 紧跟在 bee 之前。'],50,.77);
  actor(21,['Ria','Noah'],['desk','room'],['note','sound'],['written','voice'],['Ria 阅读写下来的内容。','Noah 听语音记录。']);
  flip(22,'查看地点',['来自','到访'],v=>stage('light')+
    image(v?'plane':'home',44,47,1.17)+tag(117,49,v?'Japan':'Chile',68)+tag(80,91,'Ella',65,blue),
    ['comes from 后是 Chile。','Japan 是去年五月到访的地方。']);
  flip(23,'切换路段',['银行一线','博物馆一线'],v=>{
    const row=v?['museum','pool','books']:['bank','tree','school'];
    return stage('cool')+l(22,50,138,50,slate,5)+row.map((s,i)=>image(s,27+53*i,49,.86)).join('')+
      halo(80,48,24)+tag(80,94,v?'pool':'park',66);
  },['银行和学校之间是公园。','博物馆和图书馆之间是泳池。']);
  inspect(24,'问哪一层',['爱好','哪一种'],['film','happy'],['like 后给出 films。','kind 在这里问影片类型，回答 comedy。']);
  flip(26,'用餐者视角',['左侧','右侧'],v=>stage('desk')+at(80,53,dish,1.59)+image('fork',27,52,1.18)+image('knife',134,52,1.18)+
    halo(v?134:27,52,24)+tag(80,96,'就餐者',71),
    ['按这段说明，从就餐者视角看，fork 在左边。','按这段说明，knife 在右边。这里只读方位词。']);
  inspect(27,'查看说法',['擅长','最爱'],['tennis','rugby'],['good at 指 Lee 擅长的项目。','likes best 才说明最喜欢。'],'day');
  flip(29,'读取例句',['红色','绿色'],v=>stage('road')+box(20,12,45,88,ink,12)+r(2,j=>d(42,35+j*41,15,v===j?(j?'#60c77b':'#fa815d'):slate))+
    image(v?'look':'stop',116,56,1.1)+(v?image('car',117,91,.59):''),
    ['此处把 red 和 wait 配在一起。','原句是 check for cars，只核对这句英文。']);
  const link=(k,name,labels,pairs,read,scene='light')=>{
    compare(k,name,labels,v=>[
      stage(scene)+image(pairs[v][0],37,51,1.06)+arrow(66,51,95,51)+
      image(pairs[v][1],123,51,1.05),read[v],labels[v]]);
  };
  link(30,'查看食品',['面包','奶酪'],[['wheat','bread'],['milk','cheese']],['wheat 是面包的原料。','milk 是奶酪的原料。'],'desk');
  flip(31,'查看设施',['屋顶','篱笆'],v=>stage(v?'day':'rain')+
    (v?image('fence',100,60,1.72)+image('rabbit',34,67,.98):
      image('roof',83,60,1.66)+r(3,j=>image('drop',45+37*j,18,.42))+arrow(96,45,126,73,blue)),
    ['屋顶收集的是 rain。','篱笆用来阻挡 rabbits。']);
  flip(32,'一天的安排',['上学前','放学后'],v=>stage(v?'park':'room')+image('dog',111,68,.87)+
    image(v?'child':'bowl',65,64,1.02)+tag(80,18,v?'After school':'Before school',120),
    ['上学前喂狗。','放学后遛狗。']);
  actor(33,['Mia','Tom'],['books','room'],['children','friends'],['read','cook'],['Mia 为孩子们读书。','Tom 为邻居做饭。']);
  compare(34,'找红色物件',['帽子','外套'],v=>[
    stage('light')+r(2,i=>{
      const x=i?119:41;
      return (v===i?d(x,47,33,'#fbe5b2',ochre,2):'')+
        at(x,54,kid(teal)+(i?at(0,-3,redCoat,.52):at(0,-25,redCap,.69)),1)+
        tag(x,94,i?'Lin':'Kim',56,v===i?jade:slate);
    }), v?'外套在 Lin 身上，和帽子颜色相同。':'红色帽子在 Kim 头上。',v?'red coat':'red cap']);
  const seasons=(k,labels,scenes,subjects,explanations)=>{
    flip(k,'翻看场景',labels,v=>stage(scenes[v])+image(subjects[v],80,52,1.5)+tag(80,97,labels[v],92),explanations);
  };
  seasons(35,['春季','冬季'],['rain','winter'],['coat','scarf'],['春季卡上写 raincoat。','冬季卡上写 scarf。']);
  seasons(36,['晴天','下雪天'],['day','winter'],['skate','ski'],['晴天卡上是 skate。','snowy 对应 ski。']);
  inspect(37,'看物件',['两把钥匙','一个包'],['keys','bag'],['复数 them 指 two keys。','单数 it 指 a bag。'],'desk');
  animate(39,'春天的变化','day',q=>image('mountain',44,49,1.39)+
    image('snowflake',35,41,.81*(1-q))+image('drop',33,76,.58*q)+image('flower',119,78-23*q,.46+q),
    q=>q<.4?'山上有雪，城里有花。':'山上的雪融化，城里的花开放。画面压缩了时间。',40);
  seasons(40,['船上远望','后来到访'],['sea','day'],['castle','barn'],['从船上看到城堡。没有说参观过它。','后来参观的是农场。']);
  animate(42,'分出午餐','desk',q=>image('child',31,46,.93)+image('bread',49,78,.74)+image('bread',75+52*q,77,.74)+
    fade(image('heart',124,34,.81),q),q=>q<.4?'May 把午餐分给别人，这是动作。':'说她 kind 是据此作出的评价。');
  flip(43,'看午餐过程',['制作','交流'],v=>stage('desk')+(v?
    image('recipe',39,56,1.11)+image('recipe',121,54,1.02)+arrow(62,36,91,36)+arrow(94,72,62,72):
    image('bun',80,65,1.14)+r(3,i=>draw('M'+(66+i*14)+' 38q6-6 0-12t0-12',slate,2))),
    ['steamed 说的是制作方式。','午餐时交换 recipes，是人与人之间的交流。']);
  seasons(44,['工作','放松'],['day','lake'],['hotel','tree'],['at a hotel 是 Dad 工作的地方。','by the lake 是他放松的地方。']);
  const often=(k,labels,items,adverbs)=>{
    compare(k,'看频率词',labels,v=>[
      stage('light')+image(items[v],80,40,1.23)+l(22,87,138,87,slate,2)+
      d(adverbs[v]==='sometimes'?54:108,87,7,orange,ink)+title(25,104,'少',26,slate,11)+title(136,104,'多',26,slate,11),
      '频率词是 '+adverbs[v]+'。标记只比较频率的大致高低，原句没有固定次数。',adverbs[v]]);
  };
  often(45,['骑车','步行'],['bike','child'],['sometimes','often']);
  actor(46,['I','brother'],['desk','desk'],['bread','brush'],['bake','paint'],['星期天我烘焙。','哥哥或弟弟在星期天画画。']);
  actor(47,['Leo','Ana'],['beach','beach'],['swim','book'],['swam','read'],['在海边 Leo 游泳。','在海边 Ana 读书。']);
  flip(48,'查阅路牌',['学校','图书馆'],v=>stage('road')+image(v?'books':'school',v?109:53,39,1.41)+
    tag(80,90,v?'East Road':'Hill Road',107),
    ['Lake School 在 Hill Road。','Lake Library 在 East Road。Lake 是两处共有的词。']);
  actor(50,['Jo','Mo'],['stage','room'],['mic','cook'],['hall','kitchen'],['Jo 唱歌的地点是礼堂。','Mo 做饭的地点是厨房。']);
  exchange(51,['Dad','Nan'],['bag','ticket'],['旅行','演出'],['给 Dad 的旅行提醒是收拾行李。','给 Nan 的演出提醒是带票。']);
  compare(52,'食用部位',['胡萝卜','菠菜'],v=>{
    const carrot=shape('M23 52Q39 43 55 52L41 96Z',orange)+
      r(3,i=>at(40,45,at(0,-12,prop.leaf,.61),1,i*38-39));
    const spinach=r(4,i=>at(119,52,at(0,-18,prop.leaf,.87),1,i*33-70))+draw('M118 50L119 82M119 73L108 85M119 68L129 76','#e8d9b2',3);
    return [stage('light')+b(2,50,156,58,'#a77f60',6)+carrot+spinach+
      (v?halo(118,34,28):halo(40,72,25)),v?'菠菜标出地面以上的 leaves。':'胡萝卜重点标出土里的 roots。',v?'leaves':'roots'];
  });
  flip(54,'比较月份',['通常','今年'],v=>stage('light')+image('calendar',80,56,1.91)+
    tag(80,54,v?'June':'May',72,v?plum:jade)+arrow(v?126:34,84,v?95:65,74,ochre),
    ['usually 是通常的安排。','this year 特指今年，月份改为六月。']);
  seasons(55,['春草','秋叶'],['day','forest'],['grass','redLeaf'],['Green 修饰 grass。','Red 修饰 leaves。']);
  flip(56,'查看语气',['可以','必须'],v=>stage('light')+at(78,64,kid(blue),1.5)+
    (v?image('identity',80,64,.75):image('cap',77,26,1.02))+tag(128,91,v?'must':'may',50,v?coral:jade),
    ['may 是允许戴帽子。','must 是要求佩戴名牌。只解读例句。']);
  flip(57,'观察山地',['水流','栖息'],v=>stage('lake')+image('mountain',50,47,1.45)+
    (v?image('tree',114,59,1.11)+image('bird',110,35,.71):
      draw('M48 46Q114 42 76 76T126 99',sea,7)+arrow(108,83,130,101,blue)),
    ['rivers start 指河流从这里发源。','birds rest 表明这里也是鸟类休息的地方。']);
  // Diagrams of instructions and accounts. Only the original statements
  // can validate a note. Trial positions on a drawing are illustrations.
  const detail=(q,x=80,y=56)=>{
    const size=.24+.98*q;
    return at(x,y,markInk,size)+halo(x,y,17+12*q)+l(x+14+9*q,y+13+8*q,x+27+12*q,y+30+7*q,ink,5);
  };
  flip(61,'切换工具',['细小标记','线段长度'],v=>stage('light')+(v?
    l(33,39,128,39,coral,4)+box(25,51,111,29,gold)+r(21,i=>l(32+4.8*i,52,32+4.8*i,i%5?60:69,ink,1.2))+
    l(33,32,33,52,blue)+l(128,32,128,52,blue):detail(1,80,49)),
    ['lens 能让细小形状看得更清。','ruler 要和线段对齐。原句没有给出线段的长度。']);
  animate(62,'跟随两条路线','light',q=>
    b(5,6,150,45,sea,5)+b(5,60,150,45,'#cf8b65',5)+l(10,94,149,94,paper,1.8,'5 3')+
    image('boat',27+105*q,30,.84)+image('run',26+107*q,85,.74),
    q=>'上面小船在湖上移动，下面人物沿跑道前进。只看地点和活动的配对。',40);
  flip(64,'切换材料',['招募','汇报'],v=>stage('light')+
    (v?r(12,j=>image('child',26+j%6*21,27+Math.floor(j/6)*34,.52))+tag(80,93,'12 pupils',88):
      image('chess',80,71,1.31)+at(80,25,bubble('Join us!',94))),
    ['Join 开头的句子邀请参加。','报告记录已经加入的 12 位学生。']);
  seasons(65,['河边','山地'],['marsh','day'],['tent','mountain'],['by the river 说的是露营地点。','in the hills 对应徒步活动。']);
  compare(67,'查看队伍',['A 队','B 队'],v=>[
    stage('light')+r(3,j=>{
      const x=30+j*50,include=j!==2-2*v;
      return image(['run','swim','bike'][j],x,50,include?.93:.65)+
        (include?halo(x,49,23):'')+tag(x,93,['run','swim','cycle'][j],47,include?jade:slate,12);
    }),v?'B 队有游泳和骑行。两队共同的项目是游泳。':'A 队跑步和游泳。先排除只有另一队才有的项目。',v?'Team B':'Team A']);
  flip(69,'查看经历',['出生','后来居住'],v=>stage(v?'day':'room')+image(v?'home':'baby',80,43,1.27)+
    tag(80,87,v?'York':'Leeds',88),['2020 和出生地点 Leeds 连在一起。','York 是后来住的地方，年份没有交代。']);
  flip(70,'查看场合',['集市','赛跑'],v=>stage('day')+image(v?'flag':'store',34,49,.96)+
    at(108,64,kid(orange)+(v?at(0,-24,redCap,.68):image('blueScarf',0,-6,.79)),1.09),
    ['集市上戴蓝围巾。','赛跑时戴红帽子。']);
  seasons(71,['尝试','学习'],['lake','desk'],['oar','art'],['try rowing 表示有机会体验划船。','learn to draw 是这里学的内容。']);
  actor(72,['Ms Day','Mr Hill'],['stage','stage'],['dance','mask'],['dance','drama'],['Ms Day 教舞蹈。','Mr Hill 教戏剧。']);
  flip(73,'查看位置',['谁在等','等的是谁'],v=>stage('day')+image('cafe',118,64,1.24)+image('child',44,63,1.16)+
    (v?at(82,21,bubble('Rob?',66)):halo(44,59,28)),
    ['咖啡馆外等候的是 I。','wait for 后接 Rob。问号表示他是否已到还不知道。']);
  link(74,'指回食物',['汤','馅饼'],[['soup','@salty'],['pie','sweet']],['It 紧接 soup。咸味说的是汤。','第二处 It 指回 pie，甜的是馅饼。'],'desk');
  seasons(75,['白天','夜里'],['sea','night'],['boat','star'],['by day 对应航行。','at night 对应看星星。']);
  actor(76,['I','friend'],['desk','room'],['write','cook'],['writer','cook'],['我想当作家。','朋友想做厨师。两种都是愿望。']);
  flip(77,'切换时段',['早晨','晚上'],v=>stage(v?'dusk':'books')+image(v?'mic':'book',79,51,1.19)+
    tag(79,91,v?'club':'library',76),['图书馆读书安排在早晨。','在俱乐部唱歌安排在晚上。']);
  transit(78,'追踪礼物','day',[['store',30,65,.96],['child',129,73,.79]],'kite',crossing(52,51,108,51,27),
    ['买风筝的地点是 market。','带回的物品是 kite。it 指这份礼物。'],20,.7);
  compare(79,'追踪礼物',['卡片','书'],v=>[
    stage('light')+r(3,j=>{
      const x=28+52*j;
      return at(x,63,kid([teal,orange,plum][j]),.7)+badge(x,94,['Sue',v?'I':'me','Tim'][j],j===v||j===v+1,44);
    })+image(v?'book':'letter',54+52*v,21,.73)+arrow(31+52*v,40,77+52*v,40),
    v?'I 把书给了 Tim。这次是我送别人。':'Sue 给我做了卡片。这里 me 表示我收到了卡片。',v?'I → Tim':'Sue → me']);
  const venues=(k,first)=>compare(k,'选择地点',['泳池','冰场'],v=>[
    stage(v?'winter':'sea')+image(v?'skate':'swim',80,58,1.32)+tag(78,18,v?first:'pool',67),
    v?'在 '+first+' 滑冰。':'在 pool 游泳。',v?'skate':'swim']);
  venues(80,'rink');venues(136,'ice');
  flip(83,'切换场地',['农场','湖边'],v=>stage(v?'lake':'day')+
    image(v?'fish':'barn',80,46,1.26)+tag(80,92,v?'Blue Lake':'Green Farm',115),
    ['ride 和 Green Farm 配在一起。没有交代具体骑什么。','fish 在这里是动词，和 Blue Lake 配对。']);
  inspect(84,'看动词',['想念','保留'],['ball','badge'],['想念的是班级游戏，球只是游戏的示意。','能留作纪念的是校徽。']);
  animate(85,'寻找钥匙','day',q=>image(q<.7?'sad':'happy',37,49,.94)+
    image('key',95,76-45*q,.91)+image('hand',125,34,.81)+tag(124,92,'Li',43),
    q=>q<.7?'丢钥匙的时候很难过。':'Li 找到钥匙时，人物笑了。',10);
  flip(86,'看钱的方向',['赚到','花出'],v=>stage('light')+
    image('child',81,48,.98)+image('car',27,54,.81)+image('books',133,52,.82)+
    image('coin',v?108:54,24,.65)+arrow(v?92:36,79,v?127:69,79),
    ['洗车赚到了钱。','spent it on 后面提到钱用来买书。']);
  compare(87,'证据来源',['自己看到','别人说的'],v=>[
    stage('beach')+image('stone',34,78,.94)+image('child',70,72,.81)+
    (v?box(86,8,68,48,paper,12)+image('whale',119,33,1.01)+tag(119,91,'Ben',48):
      image('seaSeal',116,59,.91)+l(75,61,98,61,jade,2,'3 3')),
    v?'whale 只在 Ben 的转述里。没有说我亲眼见到。':'seal 是我在岩石旁看到的。',v?'Ben said':'I saw']);
  animate(89,'查看两种行动','light',q=>
    image('tap',31,26,.88)+r(4,i=>fade(image('drop',42,55+i*12,.23),1-q))+
    at(113,53,prop.paper,.95,-9)+at(115+12*q,57,flipSheet(q),.84,7),
    q=>q<.5?'左边看水，右边看纸的正面。':'turn off the tap 对应节水，use both sides 对应节纸。',20);
  function flipSheet(q){
    return '<g transform="scale('+Math.max(.05,Math.abs(1-2*q))+' 1)">'+
      box(-17,-22,34,44,paper)+r(q>.5?4:2,i=>l(-10,-12+i*8,10,-12+i*8,q>.5?jade:blue,2.1))+'</g>';
  }
  flip(90,'挑选工具',['细节','时间'],v=>stage('light')+(v?image('clock',80,56,1.65):detail(1)),
    ['lens 让细节更清楚。','clock 显示时间，钟面仅作示意。']);
  flip(91,'看通知哪行',['路名','公交'],v=>stage('light')+
    (v?image('bus',79,62,1.65)+tag(80,19,'Bus 6',72):
      b(9,43,142,34,slate)+l(12,60,147,60,paper,2,'7 4')+image('cross',80,60,.99)+tag(80,19,'River Lane',112)),
    ['模拟通知写 River Lane 关闭。','Bus 6 仍运行，没有给出公交的实际路线。']);
  seasons(92,['星期一','星期二'],['day','desk'],['ball','art'],['Mon 和 sunny 对应户外活动。','Tue 和 rainy 对应室内画画。']);
  flip(93,'查看同一农活',['清晨','傍晚'],v=>stage(v?'dusk':'day')+image('cow',43,57,1.07)+
    image('milk',100,69,.78)+image(v?'calm':'tired',122,29,.67),
    ['清晨觉得挤奶很难。','it 仍指挤奶，但傍晚感觉容易些了。']);
  flip(94,'分辨用途',['征集','报道'],v=>stage('day')+image('run',42,55,.94)+
    (v?image('trophy',111,47,1.11):at(99,27,bubble('Join us!',83))),
    ['Join us! 是面向读者的号召。','won 是已经发生的结果。']);
  flip(95,'查看赛程',['比赛','赛后'],v=>stage('sea')+image('swim',42,66,1.09)+
    (v?image('hand',81,37,.82)+image('swim',121,62,.78):image('medal',108,34,.94)),
    ['Mia 赢得游泳比赛。','afterwards 提示帮助对手是后来的事。']);
  flip(96,'查学习记录',['已知','后来学'],v=>stage('light')+
    (v?b(6,34,148,72,sea,5)+box(55,29,50,50,sky)+l(6,34,154,34,blue,1.5,'4 3'):
      image('ice',39,50,1.1)+arrow(67,52,95,52)+image('drop',123,52,.86)),
    ['冰会融化是已有认识。','后来才学到为什么冰能浮在水上。图只表示浮在水面的状态。']);
  flip(97,'交易双方',['卖家','买家'],v=>stage('room')+image('wheel',45,59,.98,v?0:-18)+
    image(v?'buyer':'tool',115,56,1.11)+(v?arrow(70,61,86,61):examineWheel()),
    ['卖家指出轮子有松动。','anyway 表示听过这个情况以后仍然决定购买。']);
  function examineWheel(){return halo(45,59,26)+l(63,77,80,91,ink,4)}
  link(98,'看谁制作',['看 Jo','看 Tim'],[['lids','wheel'],['box','chair']],['Jo 用旧盖子做轮子。','Tim 用盒子做座位。'],'desk');
  compare(100,'核对姓名',['姓氏','名字'],v=>[
    stage('light')+box(11,13,138,88,paper,8)+b(12,14,136,19,teal,4)+
    r(2,i=>tag(47+i*66,59,i?'Kai':'Lin',55,v===i?jade:slate,16))+
    arrow(v?113:47,89,v?113:47,72,ochre),
    v?'given name 是 Kai。':'本人说 family name 是 Lin，和 surname 对应。',v?'given name':'surname']);
  seasons(101,['Hill Town','Bay Town'],['day','sea'],['tea','pearl'],['Hill Town 以茶闻名。','Bay Town 以珍珠闻名。']);
  transit(102,'看跌倒以后','road',[['flag',137,38,.71]],'run',crossing(24,72,123,72),
    ['镜头从跌倒之后开始。','继续跑这个事例可以支持结尾的 keep trying。']);
  transit(103,'跟随最后一人','road',[['flag',113,52,.83]],'run',crossing(18,71,132,69),
    ['最后一人还在坚持。','最后一人确实到达终点。继续坚持是作者得到的启发。'],60);
  actor(105,['Bo','Kim'],['books','day'],['flute','drum'],['in class','at fairs'],['Bo 在课上用长笛。','Kim 在集市上用鼓。']);
  link(106,'查看物品',['围巾','篮子'],[['cotton','scarf'],['bamboo','basket']],['cotton 是围巾的材料。','bamboo 是篮子的材料。'],'desk');
  animate(107,'巡看大门','day',q=>image('gate',80,55,1.44)+image('lens',31+98*q,45,.93),
    q=>q<.6?'检查大门是能观察的工作。':'说他 careful 是评价，要和检查动作分开。');
  inspect(108,'读到哪一层',['比赛结果','最看重'],['third','team'],['came third 交代名次。','most 对应最看重的 teamwork。']);
  link(110,'查看时间',['多年来','后来'],[['teacher','children'],['children','school']],['Jo 从事教学多年。','后来办学校的是她的学生。']);
  animate(112,'放入名录','light',q=>box(65,6,86,100,paper,6)+
    tag(108,21,'Town Walks',82,blue,12)+r(3,i=>l(73,42+13*i,140,42+13*i,fog,3))+
    tag(39+68*q,82,'Lake Path',74,plum,12),q=>q<.5?'新条目叫 Lake Path。':'Town Walks 是收录它的名录。');
  flip(115,'招募信息',['要做什么','在哪里集合'],v=>stage('light')+
    (v?image('gate',111,52,1.11)+arrow(31,53,79,53,blue)+title(122,96,'E',21,blue):
      r(3,j=>image('book',34+46*j,51,.72,j===1?-7:0))),
    ['sorting books 是要做的任务。','在东门集合。图中上北下南，右边是东。']);
  actor(116,['Jo','Tim'],['room','room'],['teacher','cook'],['teach','cook'],['Jo 教书，并说喜欢这份工作。','Tim 做饭，觉得很累。']);
  compare(117,'切换通话',['开始','回电'],v=>[
    stage('light')+image('phone',31,51,.97)+image('child',116,28,.84)+image('girl',116,77,.68)+
    arrow(58,53,87,v?83:29)+tag(116,50,'Ben',45,v?slate:jade)+tag(116,98,'May',45,v?jade:slate),
    v?'Hi, May! 说明此时正对 May 说话。':'Hello, Ben. 先接话的是 Ben，May 是说话人想找的人。',v?'Hi, May!':'Hello, Ben.']);
  flip(118,'看家庭成员',['姐姐','弟弟'],v=>stage('room')+
    at(44,v?75:60,kid(v?blue:orange),v?.81:1.48)+image(v?'chess':'art',113,56,1.19),
    ['高个子的姐姐喜欢美术。','小弟弟喜欢国际象棋。']);
  actor(119,['Ana','Bo'],['desk','desk'],['happy','question'],['fun','hard'],['Ana 觉得数学有趣。','Bo 对同一门学科的评价是难。']);
  flip(120,'指令范围',['全班','个人'],v=>stage('books')+image(v?'child':'class',49,55,1.24)+
    image('paper',118,57,1.18)+(v?l(106,45,131,45,coral,3):number(118,59,5)),
    ['Everyone 指全班，翻到第五页。','Max 是被点名的个人，要读第一行。']);
  flip(122,'说话视角',['朋友','自己'],v=>stage('room')+
    at(37,75,kid(blue),.93)+at(121,75,kid(orange),.93)+at(v?95:65,24,bubble(v?'I can do this.':'You can sing.',111)),
    ['朋友用 You 来鼓励我。','I 是我心里对自己说的话。']);
  link(123,'回忆线索',['贝壳','徽章'],[['shell','sea'],['badge','run']],['贝壳让人想起海边旅行。','徽章让人想起第一次比赛。']);
  inspect(126,'剧院线索',['标牌','观众'],['noCamera','clap'],['No photos 是标牌上的规定。','clapped 说的是现场反应。'],'stage');
  animate(128,'对齐星图','night',q=>{
    const pos=[[38,45],[61,32],[86,55],[111,31]];
    return pos.map(([x,y])=>d(x,y,3.2,gold)).join('')+
      at(0,35*(1-q),draw('M38 45L61 32 86 55 111 31',sky,1.6)+
        pos.map(([x,y])=>d(x,y,6,'none',paper,1.5)).join(''));
  },q=>q===1?'线条对齐示意星点。学会读星图是收获。':'夜晚看到星星是活动。拖动白线对照星点，示意图不指向具体星座。');
  // Close reading of a diagram, place, underlying process or quoted
  // claim. Photographs and locations below are illustrative, not maps.
  flip(130,'看哪一层',['图案','寓意'],v=>stage('light')+
    box(16,10,128,91,coral,5)+image('fish',55,47,1.01)+at(108,60,'<g transform="scale(-1 1)">'+prop.fish+'</g>',.99)+
    (v?tag(81,84,'plenty',64):r(2,j=>number(52+54*j,85,j+1))),
    ['画面直接呈现两条鱼。','stand for 后的 plenty 是象征意义。']);
  flip(132,'一起做什么',['做饭','阅读'],v=>stage(v?'room':'desk')+
    image(v?'sofa':'bowl',80,78,1.26)+image('family',80,44,1.21)+image(v?'book':'spoon',81,61,.78),
    ['in the kitchen 和 cook 配对。','on the sofa 对应全家读书。']);
  animate(133,'爬坡经过','day',q=>image('mountain',87,66,1.67)+
    image('child',27+62*q,82-59*q,.78)+fade(image('proud',124,26,.77),q),
    q=>q<.9?'hard to climb 是途中遇到的困难。':'到顶后才说 felt proud。');
  compare(135,'查看宾语',['一个','多个'],v=>{
    const labels=v?['Put','them','away']:['Pick','it','up'];
    return [stage('desk')+image(v?'pen*3':'pen',80,35,1.11)+
      labels.map((label,i)=>tag(28+i*52,82,label,48,i===1?plum:jade)).join('')+arrow(80,61,80,71,ochre),
      v?'多个物品对应 them，放在 put 和 away 之间。':'单个物品对应 it，放在 pick 和 up 之间。笔只是示例物品。',
      labels.join(' ')];
  });
  flip(138,'查找方位',['街角','银行对面'],v=>{
    const streets=b(2,3,156,106,'#abd1b1')+b(62,3,35,106,slate,2)+b(2,68,156,30,slate,2)+
      l(80,9,80,102,paper,1.6,'7 4')+l(10,83,150,83,paper,1.6,'7 4');
    return streets+image('bank',33,42,.98)+image('cafe',126,42,.98)+
      (v?arrow(104,42,55,42,paper,3):halo(33,41,26))+tag(v?124:34,97,v?'café':'bank',53,blue);
  },['银行在街角，先以它为参照。','咖啡馆朝向银行，在路的另一边。']);
  animate(139,'按顺序回看','desk',q=>
    at(80,69-36*Math.max(0,2*q-1),draw('M-23 0Q-3-33 16-19Q34-4 11 11Q-8 21-23 0',ochre,4)+
      (q>.5?l(0,9,0,48,ochre,4):''))+
      (q<=.5?image('spoon',52+61*q,35,.86,40):''),
    q=>q<=.5?'first 后先出现 spoon。':'then 交代用 stick 提起图案。只看场景顺序。');
  animate(140,'回看新叶','day',q=>l(72,87,72,47,jade,4)+r(2,i=>
    at(72,59-14*i,at(i?14:-14,-8,prop.leaf,.83*q,i?4:-83)))+
      fade(image('camera',124,25,.92),q),
    q=>q<.6?'先看植株的变化。':'看到的是两片新叶，分享的是照片报告。',90);
  actor(141,['Al','Bo'],['day','day'],['curly','run'],['has','enjoys'],['has curly hair 给出 Al 的外形。','enjoys running 表示 Bo 的兴趣。']);
  flip(142,'校园平面图',['已经有','希望有'],v=>stage('light')+box(13,21,60,73,paper,4)+
    image('art',43,56,.87)+
    (v?image('mask',117,56,.83)+draw('M86 21H146V94H86Z',slate,1.6)+image('question',136,22,.5):halo(43,56,26)),
    ['have 是目前有美术室。','wish for 表示愿望。问号里的剧场尚未确认建成。']);
  animate(143,'看看家人','desk',q=>r(2,i=>at(i?136-31*q:24+31*q,54,kid(i?blue:plum),1.08))+
    image('riceCake',80,84,.91)+fade(image('heart',80,24,.77),q),
    q=>q<.5?'一起做米糕是庆祝活动。':'人物靠近表示家庭关系更亲近。');
  inspect(144,'看表达',['愿望','打算'],['book','write'],['want to read more 表示想多读书。','will start 表示准备开始记阅读日志。没有说已完成。']);
  link(145,'看衣物',['外套','衬衫'],[['wool','coat'],['linen','shirt']],['coat 对应 wool。','shirt 对应 linen。'],'desk');
  const sequence=(k,name,steps,images,hints)=>{
    register(k,C(name,steps),v=>{
      const art=stage('light')+l(26,57,133,57,slate,3)+r(3,j=>{
        const x=28+52*j,active=j===v;
        return tap(3,j,d(x,55,active?24:19,active?ivory:paper,active?ochre:slate,1.6)+
          image(images[j],x,55,active?.78:.61)+number(x,92,j+1,active?jade:slate)+
          (active?arrow(x,11,x,26,jade):'')+b(2+52*j,5,52,102,'transparent'));
      });
      return [art,hints[v],(v+1)+' · '+steps[v]];
    },'顺序',true);
  };
  sequence(146,'剪辑流程',['剪辑','配音','分享'],['film','mic','mail'],[
    'First edit 表示最先剪辑。','加语音在剪辑之后、分享之前。','share 是最后一步。']);
  compare(147,'选衣物',['上衣','裙子'],v=>[
    stage('room')+image('coat',80,33,1.13)+image('skirt',80,76,.99)+
    (v?arrow(23,77,51,77,coral):arrow(144,33,114,33,blue))+tag(v?124:34,v?85:33,v?'black':'green',48,v?night:jade),
    v?'skirt 是下装，颜色是 black。':'top 是上衣，颜色是 green。',v?'black skirt':'green top']);
  flip(148,'选择角度',['分类','外形'],v=>stage('dusk')+image('bat',78,50,1.96)+
    (v?halo(78,37,18)+image('ears',131,28,.58):tag(80,88,'mammal',91)),
    ['mammal 是类别名称。','large ears 描述外形。用放大圈看耳朵所在位置。']);
  animate(149,'观察小球','light',q=>{
    const x=34+99*q,y=25+62*q*q;
    return box(5,39,39,55,'#b3875b',1)+image('hand',14,19,.56,75)+
      draw('M34 25Q83.5 25 133 87',slate,1.4)+image('ball',x,y,.79)+
      (q<.2?arrow(x+12,y,x+42,y,coral):'')+arrow(x,y+12,x,y+23,blue);
  },q=>q<.2?'人物向前推球。蓝箭头标示重力始终向下。':'向前运动的同时向下落。离开手后，重力仍朝下。这里只看方向。',0);
  animate(151,'跟随蜜蜂','day',q=>{
    const x=38+86*q,y=53-26*4*q*(1-q);
    return r(2,i=>image('sunflower',33+i*95,74,1.09))+
      image('drop',33,74,.32)+image('bee',x,y,.81)+
      r(4,j=>d(x-12+j*5,y+12+(j%2)*3,2.2,gold,ochre,.7));
  },q=>q<.4?'第一朵花提供花蜜，先看 flower gives。':'小黄点标出蜜蜂移动时携带的花粉，对应 bee moves。',50);
  flip(152,'核实证据',['看到的','未确定'],v=>stage('light')+r(2,j=>at(49+j*56,54,markInk,.93,j*17))+
    (v?image('question',80,21,.74):number(49,90,1)+number(105,90,2)),
    ['两处标记代表看到的两条踪迹。','原文没有确认谁留下踪迹。图形不指定动物。']);
  flip(153,'地图使用者',['多种职业','具体例子'],v=>stage('room')+
    (v?image('parcel',42,49,.97):image('crowd',42,51,.97))+arrow(68,53,90,53)+image('map',120,52,.93),
    ['many jobs 是总体发现。','couriers 是 for example 后举出的具体职业。']);
  animate(154,'追踪水流','desert',q=>b(1,48,158,62,'#9b6744',4)+
    draw('M10 61L150 86','#563d28',14)+
    l(10,61,10+140*q,61+25*q,sea,7)+arrow(31,44,31,56,ink),
    q=>q<.2?'地表干旱是背景。':'图中水沿地下通道流动。只示意上下位置，不代表工程尺寸。');
  actor(159,['Host','Reader'],['room','road'],['ask','bus'],['Why?','on the bus'],['主持人先问为什么阅读。','读者用自己在公交上读书举例。']);
  animate(160,'查看路线','light',q=>{
    const points=[[23,90],[23,46],[85,46],[85,23],[138,23]];
    const n=Math.min(3,Math.floor(q*4)),j=q*4-n;
    return r(4,i=>l(...points[i],...points[i+1],slate,9))+
      r(4,i=>i<n?l(...points[i],...points[i+1],gold,3):'')+
      l(...points[n],...crossing(...points[n],...points[n+1])(j),gold,3)+
      image('child',24,86,.69)+image('pin',138,21,.77);
  },q=>q===0?'先输入目的地，用红色图钉表示。':'连出的线表示应用返回的路线。地点只是假设。',30);
  flip(161,'选择视角',['现场','虚拟游览'],v=>stage(v?'room':'day')+
    (v?image('screen',80,57,1.72)+image('stairs',80,49,.71):
      image('tower',80,55,1.67)+image('cross',80,80,.77)),
    ['塔关闭了，不能说走进去过。','虚拟游览可以显示里面的情形。图中楼梯仅为示意。']);
  compare(163,'找来源',['看全名','看出处'],v=>[
    stage('light')+(v?image('paper',80,41,1.32)+tag(80,92,'club report',102):
      ['Town','Art','Club'].map((s,i)=>tag(28+i*52,35,s,47,blue)+arrow(28+i*52,49,28+i*52,66)+
        number(28+i*52,86,s[0])).join('')),v?'这些数字来自俱乐部的报告。':'分别取 Town、Art、Club 的首字母。',v?'report':'TAC']);
  animate(164,'让河水升高','light',q=>{
    const h=89-56*q;
    return image('field',40,53,1.45)+image('field',120,53,1.45)+
      fade(b(2,h,156,111-h,sea,3),.76)+l(3,h,156,h,blue,2)+number(41,16,1)+number(120,16,2);
  },q=>q<.5?'水位上升是观察到的现象。':'两块田地受到影响。图按进度示意，不能读出具体水深。',50);
  compare(167,'查看词根',['collect','protect'],v=>{
    const stem=v?'protect':'collect';
    return [stage('light')+image(v?'books':'stamp',80,32,1.03)+tag(v?50:54,83,stem,78,blue,15)+tag(v?111:115,83,'ion',44,plum,15),
      v?'protect 加上 ion，对应保护这个名词。':'collect 加上 ion，得到收藏或收藏品这个名词。',stem+'ion'];
  });
  flip(168,'比较范围',['图一','图二'],v=>stage('light')+
    (v?r(5,j=>at(21+j*29,56,image('map',0,0,.59)+number(0,32,j+1))):
      image('map',80,52,1.52)+number(80,95,1)),['第一幅图只覆盖一个国家。','第二幅图比较五个国家，范围不同。图标不表示实际边界。']);
  flip(169,'查看岗位',['图书馆','公园'],v=>stage(v?'park':'books')+
    image('child',42,62,1.1)+tag(112,53,v?'Fridays':'Sundays',78,blue),['图书馆向导安排在周日。','公园助手安排在周五。']);
  flip(171,'切换图层',['位置','时间'],v=>stage('sea')+image('island',77,35,1.09)+
    (v?image('bridge',80,75,1.12)+tag(124,22,'2019',52):arrow(24,55,24,22)+title(24,16,'N',23,ink,12)),
    ['in the north 是空间信息，图中上方为北。','in 2019 是时间，和桥开放这件事对应。']);
  animate(173,'看笔画变化','light',q=>image('drop',31,54,.98)+
    r(4,j=>l(73+j*19,28,73+j*19-10*q,28+34*q,ink,2))+image('brush',72+55*q,87,.6),
    q=>q<.4?'spring rain 是文字的意思。':'细而迅速的笔画表现书写特点，图只示意笔势。');
  flip(175,'查看对象',['场馆','外面作品'],v=>stage('day')+
    image('hall',50,51,1.31)+image('statue',120,53,.98)+halo(v?120:50,51,v?24:30)+
    tag(80,96,v?'River Song':'Sun Hall',109),
    ['Sun Hall 是有玻璃屋顶的场馆名称。','River Song 是外面的雕像名称。']);
  // From observations to conclusions. Missing information stays open:
  // an illustration cannot identify a maker or authorise a generalisation.
  flip(176,'作品去向',['可以买','已捐出'],v=>stage('light')+
    (v?image('art',43,46,1.08)+image('art',117,46,1.08)+number(43,92,1)+number(117,92,2):
      image('print',78,55,1.4)+image('coin',108,79,.65)),
    ['only 限制在 prints，不能说所有作品都出售。','two paintings 对应已经捐出的两幅画。']);
  flip(177,'作品分类',['看类别','看例子'],v=>stage('light')+box(15,33,130,69,mint,7)+
    tag(80,25,'folk art',86)+(v?image('cut',80,68,.99)+r(6,i=>at(80,67,at(0,-19,shape('M0-8L6 0 0 8-6 0Z',coral),.7),1,60*i)):
      image('art',81,69,.94)),['folk art 是一个类别。','paper cutting 是这个类别中的一个例子，图案只作示意。']);
  flip(178,'辨别载体',['录音','岩画'],v=>stage('light')+
    (v?image('stone',80,55,1.9)+image('deer',81,52,.77):
      image('wind',44,52,.93)+arrow(70,55,89,55)+image('radio',123,56,1.07)),
    ['recording 是声音资料。图表示风声，没有另附录音。','岩画是图像资料。这里用动物轮廓代表图中的景物。']);
  animate(179,'移动放大镜','light',q=>
    r(4,j=>image(j===2?'star':'mark',27+35*j,51,.5))+image('lens',30+102*q,58,1.08),
    q=>q===0?'by chance 是偶然注意到。':'主动移动放大镜寻找相似痕迹，对应 searched。',0);
  flip(180,'查看任务',['共同目标','各自分工'],v=>stage('light')+
    r(3,i=>at(30+50*i,83,kid([teal,blue,orange][i]),.72)+
      (v?image(['pen','tool','map'][i],30+50*i,31,.75):arrow(30+50*i,57,80,34)))+
    (v?'':image('flag',83,20,.73)),
    ['箭头指向同一目标。','分工图的物件只是例子，原句没有规定每个人的具体任务。']);
  link(181,'选择信息栏',['日期栏','地点栏'],[['calendar','@Mon.'],['room6','@Rm.']],['Mon. 是 Monday。看日期栏。','Rm. 是 Room。这里说的是六号房间。']);
  flip(183,'看沙漠特点',['降水','气温'],v=>stage(v?'snow':'desert')+
    image('sand',79,68,1.41)+image(v?'snowflake':'drop',78,32,v?1.18:.68),
    ['little rain 是共同特征。','some 表示有些沙漠很冷。不能说只有炎热地区才有沙漠。']);
  flip(184,'区分时间',['去年','将来愿望'],v=>stage('books')+
    image('book',41,64,1.06)+(v?image('chair',117,66,1.03)+image('question',119,28,.69):image('open',111,57,1.1)),
    ['opened 说明去年已经开了图书馆。','新的阅览室仍是希望增加的设施。']);
  flip(187,'查看报道',['居民原话','记者概述'],v=>stage('road')+
    (v?image('crowd',83,58,1.28):image('child',54,72,.95)+at(83,24,bubble('I walk more.',115))),
    ['I 只代表这一位居民。','a wider trend 是记者概括的更大范围。没有给出人数。']);
  transit(188,'跟随人物','day',[['mountain',78,55,1.51],['book',135,78,.74]],'child',
    q=>[24+85*q,79-52*4*q*(1-q)],
    ['Li 在五月越过山丘。','人物经历和书中内容分开记录，river towns 是她书里写的。'],40,.73);
  flip(189,'访问方式',['到访','只在电视看'],v=>stage(v?'room':'day')+
    (v?image('screen',81,54,1.78)+image('town',81,50,.74):
      image('town',99,49,1.19)+image('child',38,69,.85))+tag(80,96,v?'Bath':'York',62),
    ['亲自去了 York。','only 限制在看电视。不能据此说去过 Bath。']);
  compare(190,'看培训说明',['参与者','学习任务'],v=>[
    stage('park')+image('friends',44,63,1.1)+(v?arrow(71,50,93,50)+image('class',120,59,1.05):halo(44,59,29)),
    v?'learn to 后给出引导游客的任务。':'for 后说明接受培训的是志愿者。',v?'guide visitors':'volunteers']);
  animate(192,'提起篮子','desk',q=>image('bamboo',33,52,.95)+
    image('basket',111,78-45*q,1.09)+arrow(75,73,75,64-36*q),q=>q<.5?'bamboo 是材料。':'light 是拿起篮子时的感受，原文没有给出重量值。');
  seasons(194,['学习方法','使用场合'],['books','room'],['speak','desk'],['by reading aloud 是学习方法。','at work 说明在哪里使用英语。']);
  flip(195,'查看行为',['倾听','保密'],v=>stage('room')+image('sad',36,53,.91)+
    image('child',121,61,.95)+(v?image('quiet',81,31,.72):arrow(61,49,94,49)),
    ['在我不开心时她愿意听。','never tells 表明没有把秘密说出去。']);
  flip(196,'查看影片',['在哪里拍','谈什么'],v=>stage('light')+image('river',81,54,2.24)+
    (v?image('bottle',76,51,1.01,-44)+halo(76,50,27):image('camera',32,53,.89)+arrow(50,52,65,52)),
    ['沿河拍摄，地点看 along a river。','plastic waste 是主题，瓶子只代表一个可能的例子。']);
  animate(197,'跟随分享动作','desk',q=>at(32,42,kid(blue),.95)+tag(32,92,'Ali',47,blue)+image('child',129,42,.95)+
    image('bread',49+67*q,68,.67),q=>q<.5?'开篇说明好友的名字是 Ali。':'分享午餐是用来支持介绍的具体事例。');
  compare(198,'看湿地图',['方位','保护对象'],v=>[
    stage('light')+b(8,28,78,71,sky,8)+image('tree',34,56,.94)+image('town',122,64,.93)+
    (v?image('duck',51,81,.61)+halo(51,80,19):arrow(118,21,34,21,blue)+title(18,24,'W',20,blue,14)),
    v?'waterbirds 表示保护对象，用一只水鸟示意。':'示意图上北下南，湿地在小镇西边。',v?'waterbirds':'west of town']);
  flip(199,'读保护区卡片',['建立时间','保护对象'],v=>stage('forest')+
    (v?image('deer',80,62,1.39):image('calendar',80,55,1.41)+tag(80,47,'2006',57)),
    ['这是示例中的保护区，2006 是建立年份。','wild deer 是这里保护的动物。']);
  animate(200,'观察覆盖','winter',q=>
    image('roof',44,48,1.27)+b(78,68,76,26,sea,12)+
    fade(draw('M14 55L44 33 74 55',paper,6),q)+b(80,69,73*q,10,paper,4),
    q=>q<.4?'分别找到屋顶和湖面。':'屋顶上是雪，湖面上是冰。只作位置示意。');
  flip(202,'逐步辨认',['两个人','只有 Jo'],v=>stage('room')+
    r(2,j=>at(40+80*j,60,kid(j?orange:blue),1.21)+badge(40+80*j,96,j?'Jo':'?',v?j===1:true,52))+
    (v?image('nervous',121,42,.69):l(24,25,137,25,blue,2,'5 3')),
    ['both tall 说的是两人共同的外貌。','only Jo is shy 说的是性格。表情只作提示，以原句为准。']);
  compare(203,'定位词的作用',['第一句主语','第二句动词'],v=>[
    stage(v?'snow':'day')+(v?image('mountain',78,58,1.47)+image('snowflake',76,30,.72):
      image('leaf',39,56,.9)+arrow(63,55,92,55)+image('yellowLeaf',119,55,.92)),
    v?'covers 表示覆盖这个动作。':'Leaves 指发生颜色变化的事物。',v?'covers':'Leaves']);
  flip(206,'看参加范围',['谁参加','为了什么'],v=>stage('park')+image('class',80,60,1.18)+
    (v?image('bin',38,74,.78):tag(80,20,'Grade 7',81)),
    ['All 限定在七年级同学这个范围。','清洁公园是目的。没有报告最终效果。']);
  flip(207,'问题类型',['问职业','问位置'],v=>stage(v?'lake':'light')+
    (v?image('stone',30,60,.87)+arrow(44,53,77,55):image('child',79,64,1.25)+image('lens',111,47,.96)),
    ['根据自述，职业是 archaeologist。','near a lake 是遗址位置。没有给出实际距离。']);
  animate(209,'移过遮挡物','day',q=>
    image('bag',25+108*q,71,1.01)+box(85,35,71,66,slate,4)+image('question',121,60,.84),
    q=>q<.5?'先看到袋子。':'离开视线不能证明塑料已消失。may remain 表示仍可能存在。',20);
  register(211,R('回看尝试',1,7,4,'步'),v=>{
    const marks=r(6,i=>i<v?image('cross',36+43*(i%3),22+Math.floor(i/3)*29,.62):d(36+43*(i%3),22+Math.floor(i/3)*29,3,slate));
    return [stage('light')+marks+(v===7?image('pattern',79,85,.69):''),
      v<7?'先看六次没有成功的尝试。':'后来观察到了规律。不能说所有研究已经完成。',
      v<7?'回看到第 '+v+' 次':'下一步 · pattern'];
  },'回放');
  animate(212,'跟随报警声','day',q=>image('bird',27,56,.74)+r(3,i=>image('bird',121+i%2*15,26+i*28,.55))+
    r(3,i=>at(47+54*q+i*6,50,draw('M0-12Q9 0 0 12',ochre,2),.72+q*.3)),
    q=>q<.4?'左边一只鸟发出报警声。':'右边一群鸟听到了。it 指传来的报警声。');
  inspect(213,'辨别语气',['尽力','无需完美'],['heart','!star'],['do your best 是正面建议。','need not be perfect 表示没有必要做到完美。']);
  flip(214,'行动主体',['Sam','团队'],v=>stage('light')+
    (v?image('team',80,56,1.16)+image('loop',127,28,.71):image('child',74,57,1.2)+image('idea',114,29,.74)),
    ['Sam 提出计划。','团队扭转了局面，turned things around 不指把物品翻过来。']);
  flip(215,'区分信息',['梦想','灵感来源'],v=>stage('day')+
    (v?image('teacher',42,51,1.1)+arrow(69,49,95,49)+image('child',122,54,.95):
      image('run',46,59,.99)+image('flag',124,53,1.03)+image('question',84,20,.62)),
    ['马拉松还属于梦想，原文没有说已跑完。','coach 是给予启发的人。']);
  often(216,['用墨','加色'],['ink','colour'],['usually','sometimes']);
  actor(217,['I','brother'],['light','light'],['drum','mic'],['gentle','clear'],['我喜欢轻柔的节拍。图标只提示节拍。','哥哥或弟弟喜欢清晰的人声。']);
  flip(218,'查看建筑',['全貌','看屋顶'],v=>stage('dusk')+image('hall',80,72,1.49)+image('roundRoof',80,42,1.61)+
    (v?halo(79,41,32):tag(80,16,'Moon Hall',96)),['建筑叫 Moon Hall。','that name 回指建筑名。圆屋顶给了它这个名字。']);
  flip(219,'核对时间',['昨天','明天'],v=>stage('desk')+image('map',77,54,1.49)+
    image(v?'lens':'ok',108,48,v?1.12:.75),['finished 表示地图已经完成。','plan to check 是计划核对，尚未发生。']);
  animate(220,'查看进入路径','light',q=>{
    const path=[[18,20],[84,20],[84,70],[132,70]],i=Math.min(2,Math.floor(3*q)),z=3*q-i;
    return b(3,4,154,35,slate,4)+l(10,20,146,20,paper,1.8,'6 5')+
      b(73,33,66,48,sky,5)+draw('M84 30V70H136',blue,7)+image('drain',84,30,.64)+
      image('river',135,74,1.52)+image('bottle',...crossing(...path[i],...path[i+1])(z),.58,55*q);
  },q=>q<.3?'street 是废物来源。':q<.75?'through drains 标明通行路径。':'河流是接收环境。瓶子只作废物示意。',30);
  actor(221,['Jo','Lee'],['light','light'],['clock','happy'],['short','lively'],['Jo 对长短有要求。','Lee 希望风格活泼，one 指前面说的曲目。']);
  compare(222,'比较称呼',['全名','简称'],v=>[
    stage('night')+image('rocket',76,45,1.13)+tag(79,91,v?'Blue':'Blue Star',v?63:102,blue),
    v?'for short 提示 Blue 是简称。':'全名 Blue Star，两个称呼指同一个示例对象。',v?'Blue':'Blue Star']);
  flip(224,'切换条件',['场地','时间'],v=>stage('park')+image('run',41,74,.93)+image('run',117,74,.93)+
    (v?image('question',42,22,.73)+image('question',117,22,.73)+title(80,30,'≠',22,ink,18):
      tag(80,19,'park',64)),
    ['两场都在同一个公园。','起跑时间不同，具体几点没有给出。']);
  compare(225,'观察分子',['水分子','二氧化碳'],v=>{
    const atom=(x,y,s,c,h)=>d(x,y,h,c,ink,1.6)+title(x,y+5,s,2*h-3,s==='H'?ink:paper,15);
    const angle=52.25*Math.PI/180,dx=Math.sin(angle)*34,dy=Math.cos(angle)*34;
    const oxygen=(x,y)=>atom(x,y,'O',coral,18);
    const pic=v?l(35,46,126,46,slate,6)+atom(80,46,'C',night,17)+oxygen(35,46)+oxygen(125,46):
      r(2,i=>l(80,38,80+(i?dx:-dx),38+dy,slate,4))+
      oxygen(80,38)+r(2,i=>atom(80+(i?dx:-dx),38+dy,'H',paper,11));
    return [stage('light')+pic+tag(80,92,v?'CO₂':'H₂O',64,blue,16),
      v?'C 后没有下标，O 后是 2。一个二氧化碳分子含一个碳原子、两个氧原子。':'H 后是 2，O 后没有下标。一个水分子含两个氢原子、一个氧原子。',
      v?'1 C + 2 O':'2 H + 1 O'];
  });
  sequence(229,'查看阶段',['计划','拍摄','分享前'],['paper','camera','film'],[
    '先规划镜头。第一处 before 说明要在拍摄之前。','拍摄在规划镜头之后。','第二处 before 强调分享之前先检查剪辑。']);
  animate(231,'收集瓶子','day',q=>b(6,56,148,47,'#ceb597',5)+
    r(4,i=>image('bottle',21+25*i+(112-25*i)*q,74-24*q-20*4*q*(1-q),.54,-75*(1-q)))+image('bin',133,70,1.08),
    q=>q<.6?'收集瓶子是学生的行动。数量只作示意。':'看到小路更干净，只能说明当时的变化。',30);
  animate(232,'对照河流与桥','light',q=>
    b(1,2,158,108,'#acd8ac',7)+image('river',80,57,2.29)+fade(image('bridge',80,61,2.11),q),
    q=>q<.3?'先看山谷中的河流，river 是自然景观。':'桥横跨河面，it 指河流。桥属于人工地标。',70);
  inspect(233,'信息类型',['评论','指标'],['leaf','fuel'],['greener 是概括性的说法。','燃料使用量可以查记录比较。原文没有提供具体数值。']);
  flip(234,'分开核对',['行程','书中主题'],v=>stage(v?'beach':'road')+image(v?'town':'train',80,60,1.25)+
    (v?image('book',35,25,.71):''),['作家本人乘火车出行。','书中描写沿海城镇。不能把火车当作这本书的主题。']);
  flip(235,'查看尝试',['已试过','新建议'],v=>stage('desk')+
    image(v?'checklist':'bell',80,58,1.3)+image(v?'question':'cross',121,28,.73),
    ['先前尝试过提醒，但没有奏效。','朋友建议用清单。还没有交代清单的成效。']);
  animate(236,'跟随决定','light',q=>
    image('store',31,54,.94)+image('box',126,74,1.03)+image('coin',...crossing(55,52,125,58,29)(q),.68),
    q=>q<.4?'别人劝我买下来。':'我作出的决定是存钱。盒子表示存下，不指定实际存放方式。',20);
  // Preserve question order, choice IDs and verification from reading863.
  function install([id,name,key,type,first,last,q1,v1,q2,v2,why],images,relation){
    if(labs[id])throw Error('Duplicate '+id);
    const [set,k]=key.split('-').map(Number);
    const notes=[first,last],facts=[q1,q2],values=[v1,v2];
    const order=(set*3+k*5+name.length)%2,shift=(k+q2.length)%2,invert=(k+v1.length+last.length)%2;
    const questions=invert?[q2,q1]:facts,items=order?[v2,v1]:values;
    const probe=windows[k];
    if(!probe)throw Error('No diagram for '+key);
    const raw=probe.input;
    const axis=raw.labels?C(raw.name,raw.labels.map(s=>questions.includes(s)||items.includes(s)?'图中 '+s:s),raw.start):raw;
    const controls=[C('要找的信息',questions),C('定位原句',['第一句','第二句'],shift),
      C('填入记录',items,1-shift),axis];
    const prompt='按问题、原句、记录连线。点原句听读，'+(axis.labels?'点右图切换“':'拖右图调整“')+axis.name+'”。';
    lab(id,name,'source-896-'+key,prompt,controls,'核对三处连线',([a,u,v,n],show)=>{
      const target=a^invert,record=v^order,ok1=u===target,ok2=record===target;
      const pick=ok=>show?(ok?jade:coral):blue;
      const choice=(i,j,x,y,active,word,ok)=>tap(i,j,
        roundBox(x,y,85,36,active?(show?(ok?mint:'#ffdfc8'):ivory):paper,active?(show?pick(ok):ochre):fog,active?1.9:1.25)+
        block(x+42.5,y+18,word,78,false,ink,13.7));
      const x=j=>4+89*j,lineY=70+57*u;
      const goal=part('goal',draw('M'+(46+89*a)+' 37V43H7V'+lineY+'H14',pick(ok1),2.3)+
        r(2,j=>choice(0,j,x(j),3,j===a,questions[j],true))+
        d(46+89*a,39,3.7,pick(ok1)));
      const written=part('reply',draw('M166 '+lineY+'H175V157H'+(46+89*v)+'V164',pick(ok2),2.3)+
        r(2,j=>choice(2,j,x(j),161,j===v,items[j],ok2))+
        d(46+89*v,161,3.7,pick(ok2)));
      const atSource=part('source',r(2,i=>{
        const goalLine=target===i,y=46+57*i,on=i===u;
        return tap(1,i,roundBox(12,y,157,50,on?(show?(ok1?mint:'#ffdfc8'):sky):paper,on?pick(ok1):fog,on?2:1.25)+
          frame(33,y+29,paint(images[i]),on,on?.32:.28)+
          d(21,y+10,8,on?pick(ok1):slate)+title(21,y+14,i+1,12,paper,12)+
          block(109,y+25,notes[i],112,goalLine&&show,ink,14.5));
      }));
      const [pic,readout,short]=probe.view(n);
      const scene=part('trial',at(190,29,pic+(probe.split?'':b(0,0,160,112,'transparent'))));
      const direct=probe.split?scene:axis.labels?tap(3,(n+1)%axis.labels.length,scene):
        drag(3,scene,126/(axis.max-axis.min));
      const knob=axis.labels?r(axis.labels.length,i=>{
        const w=160/axis.labels.length,x=190+i*w;
        return tap(3,i,roundBox(x,162,w-2,31,i===n?jade:paper,i===n?jade:fog)+title(x+w/2-1,182,axis.labels[i],w-7,i===n?paper:ink,13));
      }):rail(3,n,axis.min,axis.max,207,333,178);
      const board=part('figure',roundBox(184,3,172,194,paper,'#b9d6cc')+tag(210,16,probe.kind,42,jade,12.5)+
        title(293,20,relation,117,ink,14)+direct+
        title(270,155,short,154,jade,13.5)+knob);
      const state=questions[a]+' → 第 '+(u+1)+' 句 → '+items[v]+'。';
      const verdict=ok1&&ok2?'配对成立。':!ok1&&!ok2?'原句和记录都属于另一项。':ok1?'原句已定位，记录需要调整。':'记录正确，重新定位依据。';
      const proof=verdict+' '+plain(notes[target])+' → '+values[target]+'。'+why;
      const detail=short+' · '+readout;
      return [part('outer',goal+written+atSource)+board,plain(notes[u])+'\n'+state+'\n'+detail,proof+'\n'+detail];
    });
    const entry=labs[id];
    if(!entry)return;
    // Bind the local voice to the chosen original line and restore the
    // question-first tab order immediately after attaching the player.
    const run=entry.run;
    entry.run=(root,result)=>{
      run(root,result);
      const tools=root.querySelector('.source896 .project-tools');
      tools.prepend(tools.children[1]);
    };
    englishPlayback880(entry,controls[1]);
    const setup=entry.run;
    entry.run=(root,result)=>{
      setup(root,result);
      const tools=root.querySelector('.source896 .project-tools');
      tools.children[1].after(tools.firstElementChild);
      const panel=root.querySelector('.source896'),stage=panel.querySelector('.project-stage');
      const viewport=document.createElement('div'),cue=document.createElement('p'),detail=document.createElement('p'),toggle=document.createElement('button');
      viewport.className='note-view';cue.className='note-cue';toggle.className='note-zoom';
      detail.className='note-detail';detail.setAttribute('aria-hidden','true');
      stage.before(cue,viewport);viewport.append(stage);viewport.after(detail,toggle);
      toggle.type='button';
      let zoom=false;
      const sync=()=>{
        cue.hidden=detail.hidden=!zoom;
        toggle.setAttribute('aria-pressed',String(zoom));
        toggle.textContent=zoom?'显示全图':'放大图示';
        viewport.classList.toggle('enlarged',zoom);
        if(zoom){
          const lines=panel.querySelector('.project-legends').textContent.split('\n');
          if(cue.textContent!==lines[0])cue.textContent=lines[0];
          if(detail.textContent!==lines[2])detail.textContent=lines[2];
        }
      };
      toggle.onclick=()=>{zoom=!zoom;sync()};
      panel.querySelector('.project-check').addEventListener('click',()=>{if(zoom)toggle.click()});
      panel.addEventListener('keydown',e=>{if(zoom&&e.key==='Escape')toggle.click()});
      panel.addEventListener('input',sync);
      panel.addEventListener('click',sync);
      stage.addEventListener('pointermove',e=>{if(zoom&&e.buttons)sync()});
      const listen=panel.querySelector('.k-actions button:last-of-type');
      tools.children[1].addEventListener('click',e=>{
        if(e.isTrusted&&e.target.closest('button'))listen?.click();
      });
      stage.addEventListener('click',e=>{
        if(e.isTrusted&&e.target.closest('[data-tap="1"]'))listen?.click();
      });
      sync();
    };
  }
  install(["english.match-a-household-tool-to-the-chore-listed-in-its-description","从英语家电说明核对工具与具体家务","0-0","home","This machine washes ~dishes~.","That one washes ~clothes~.","这台洗什么","dishes","那台洗什么","clothes","wash 后面的宾语说明清洗对象。"],["room:dishes","room:shirt"],'洗的物品');
  install(["english.fltrp-eight-lower-distinct-power-units","按英语能源介绍中的单位分清占地和供电规模","0-1","count","The farm covers ~90 acres~.","It powers ~300 homes~.","占地","90 acres","供电规模","300 homes","acres 表示面积，homes 表示受益家庭数。"],["day:field","day:home"],'面积和户数');
  install(["english.pep-six-upper-original-research-columns","按研究问题把天体资料填入对应栏","0-2","lab","A day on X lasts ~14 hours~.","Its year lasts ~50 days~.","自转一周","14 hours","公转一周","50 days","虚构星球上的 day 和 year 要与各自单位一起读。"],["night:spin","night:orbit"],'星球的两个周期');
  install(["english.read-overlapping-wildlife-threat-counts-with-a-dated-source","从英语保护资料核对日期及重叠风险类别的计数","0-3","field","We saw ~10 birds~ in May.","~Three of them~ had two risk tags.","五月记录","10 birds","两类重叠","3 birds","of them 表明三只已包含在十只中。"],["marsh:bird","marsh:tags"],'观测和重叠');
  install(["english.yilin-nine-upper-distinct-instrument-by-action","从英语乐器介绍中的动作辨认演奏方式","0-4","music","You ~blow~ into a flute.","You can ~pluck~ a guitar string.","flute","blow","guitar","pluck","根据动词与乐器的组合判断演奏动作。"],["stage:flute","stage:guitar"],'发声的动作');
  install(["english.food-name-does-not-fix-ingredient-list","用英语食物说明核对相同名称下的配料差别","0-6","cafe","My rice balls have ~beans~.","Yours have ~nuts~ inside.","my filling","beans","your filling","nuts","名称相同，代词限定的是不同份食物。"],["desk:bean","desk:nut"],'谁的馅料');
  install(["english.beijing-three-lower-ask-about-clothes-not-play","从英语季节介绍里只取穿戴信息回答 wear 问句","0-7","day","I wear ~boots~ in winter.","I play ~hockey~ in winter.","What do you wear?","boots","What do you play?","hockey","先找动词，不能只按相同季节猜答案。"],["winter:boots","winter:hockey"],'穿戴与运动');
  install(["english.beijing-three-lower-distinguish-a-party-time-and-a-departure","在英文生日故事中分清请柬时间和出发时间","0-8","calendar","The card says ~4:30~.","We leave at ~four~.","派对开始","4:30","出发","4:00","leave 说的是出发动作。"],["light:#4.30","light:#4"],'出发与开场');
  install(["english.distinguish-what-plants-need-and-give","从英文短句分清植物需要什么和提供什么","0-10","nature","Trees need ~water~.","They give us ~shade~.","need","water","give","shade","need 指需要，give 指提供。"],["day:drop","day:tree"],'吸收与提供');
  install(["english.find-a-companion-in-a-hobby-sentence","从英文爱好介绍中找出共同活动的人","0-11","club","I paint ~with Jo~.","I swim ~with Pat~.","painting partner","Jo","swimming partner","Pat","with 后的人要接回同一句的活动。"],["desk:brush","lake:swim"],'一起活动的人');
  install(["english.origin-question-and-speaker","用 from 询问来源并记录对应的人","0-12","profile","Kai is from ~Perth~.","Joy is from ~Leeds~.","Where is Kai from?","Perth","Where is Joy from?","Leeds","用 from 后的地名回答来源。"],["day:@Perth","day:@Leeds"],'来自哪里');
  install(["english.pep-three-lower-distinct-donate-box","从英文捐赠箱标签判断旧物将交给谁使用","0-13","bag","Blue box: books ~for kids~.","Red box: coats ~for adults~.","蓝箱收件人","kids","红箱收件人","adults","for 后的词给出使用者。"],["room:books","room:coat"],'捐赠对象');
  install(["english.pep-three-lower-distinct-double-role","在英文短文中找出同学与邻居身份重合的人","0-14","school","~Jo~ is in my class and lives next door.","~Ali~ is in my class but lives far away.","同班又相邻","Jo","同班但住得远","Ali","and 同时保留两个条件。"],["day:home","day:road"],'距离远近');
  install(["english.pep-three-lower-distinct-family-survey","把英文家庭小调查的是非回答记录到对应动作栏","0-15","chat","Does Dad cook? ~Yes~, he does.","Does Dad shop? ~No~, he doesn't.","cook","Yes","shop","No","每个回答都要放回对应的动词栏。"],["room:cook","room:store"],'肯定与否定');
  install(["english.pep-three-lower-distinct-food-reply","根据英文餐饮短文写出婉拒后的替代选择","0-16","cafe","Soup? ~No, thanks~.","~Rice~, please.","婉拒","soup","改选","rice","先看哪一项被拒绝，再找请对方提供的食物。"],["desk:soup","desk:rice"],'选择与婉拒');
  install(["english.pep-three-lower-distinct-storage-note","读英文收纳留言时按物品类别找回存放处","0-17","note","The balls are ~in the net~.","Put the bats ~on the shelf~.","balls","in the net","bats","on the shelf","物品名称和位置短语共同构成收纳信息。"],["room:ball","room:baton"],'器材位置');
  install(["english.pep-three-lower-distinct-students","从英文班级介绍中分别找出老师、学生与来源地","0-18","profile","~Ms Li~ teaches us.","~Rae~ is a pupil from York.","teacher","Ms Li","pupil from York","Rae","teaches 表明身份，from 后只补充来源。"],["books:teacher","day:child"],'身份与来历');
  install(["english.pep-three-upper-flower-bees","从向日葵自述中分清花和来访者的颜色","0-19","nature","I am a ~yellow~ sunflower.","A ~brown~ bee visits me.","sunflower","yellow","bee","brown","找颜色词所修饰的事物。"],["day:sunflower","day:bee"],'自述和访客');
  install(["english.read-an-accessible-communication-choice-in-a-class-story","根据英语人物介绍选择同伴可用的沟通方式","0-21","profile","~Ria~ reads our written notes.","~Noah~ listens to our voice notes.","written notes","Ria","voice notes","Noah","只按文中列明的沟通方式配对。"],["desk:note","room:sound"],'接收信息的方式');
  install(["english.beijing-four-lower-distinguish-an-athletes-origin-from-a-place-visited","在英文人物报道里区分来自哪里和到访哪里","0-22","travel","Ella comes from ~Chile~.","She visited ~Japan~ last May.","来自","Chile","到访","Japan","come from 和 visit 标记两类地点。"],["day:@Chile","day:@Japan"],'来自和到访');
  install(["english.beijing-four-lower-identify-the-two-landmarks-around-a-middle-building","从英语社区介绍中找出夹在两座建筑之间的地点","0-23","map","Bank – ~park~ – school.","Museum – ~pool~ – library.","bank 与 school 之间","park","museum 与 library 之间","pool","两个端点同时匹配，读中间位置。"],["day:park","pool"],'两个中间地点');
  install(["english.beijing-four-lower-pick-a-favourite-kind-within-a-hobby","问到 What kind 时从英语爱好介绍里找出最喜欢的种类","0-24","club","I like ~films~.","My favourite kind is ~comedy~.","爱好","films","What kind?","comedy","kind 要求给出类别。"],["stage:film","stage:happy"],'类型与子类');
  install(["english.beijing-four-lower-tell-a-festivals-month-from-its-length","从英语节日介绍分清举办月份和持续天数","0-25","calendar","Our fair is in ~March~.","It lasts ~five days~.","月份","March","持续时间","five days","lasts 后的时间段表示持续时长。"],["light:@March","light:five"],'月份和天数');
  install(["english.beijing-four-upper-compare-utensil-descriptions","按英文用餐说明辨认餐具和使用哪只手","0-26","cafe","Hold the knife in your ~right~ hand.","Hold the fork in your ~left~ hand.","knife","right","fork","left","配对以这条用餐说明为准。"],["desk:knife","desk:fork"],'左右手');
  install(["english.distinguish-good-at-from-enjoying-a-sport","从英文运动介绍分清擅长和喜欢","0-27","game","Lee is good at ~tennis~.","He likes ~rugby~ best.","擅长","tennis","最喜欢","rugby","good at 说明能力，likes best 说明偏好。"],["day:tennis","day:rugby"],'擅长和最爱');
  install(["english.match-a-friend-to-their-country","把英文朋友介绍中的姓名和来自的国家配对","0-28","profile","~Sam~ is from Canada.","~Tara~ is from India.","Canada","Sam","India","Tara","核对姓名所在的句子。"],["day:@Sam","day:@Tara"],'地名与人名');
  install(["english.match-a-street-rule-to-a-crossing-signal","从英文过街提示找出对应的行动","0-29","map","A red signal means ~wait~.","A green signal means ~check for cars~.","red","wait","green","check for cars","先核对信号再读动作，这里只解读例句。"],["road:stop","road:look"],'信号和观察');
  install(["english.pep-four-lower-original-farm-meal-link","把一种农场食材连到餐桌上的食物","0-30","cafe","We make bread from ~wheat~.","Our cheese comes from ~milk~.","bread","wheat","cheese","milk","from 后给出来源。"],["day:wheat","desk:milk"],'原料与产品');
  install(["english.pep-four-lower-original-farm-method-detail","从农场短文找出方法与用途的对应证据","0-31","nature","The roof collects ~rain~.","The fence keeps out ~rabbits~.","roof","rain","fence","rabbits","收集和阻挡对应不同对象。"],["rain:roof","day:fence"],'两个设施');
  install(["english.pep-four-lower-original-reorder-day","从短文的时间词还原一天的活动","0-32","clock","~Before school~, I feed my dog.","~After school~, I walk him.","feed","before school","walk","after school","before 和 after 以同一事件为参照。"],["day:bowl","park:dog"],'上学前后');
  install(["english.pep-four-upper-original-beneficiary","在社区服务记录中找出行动的受益人","0-33","field","Mia reads to ~children~.","Tom cooks for ~neighbours~.","Mia 帮助谁","children","Tom 帮助谁","neighbours","动作的受益人和执行人分开记。"],["books:children","room:cook"],'帮助的对象');
  install(["english.pep-four-upper-original-packing-check","同时核对衣物颜色、种类和主人","0-34","bag","~Kim~ has a red cap.","~Lin~ has a red coat.","red cap","Kim","red coat","Lin","颜色相同，还要核对种类。"],["day:redCap","day:redCoat"],'红色物品的主人');
  install(["english.pep-four-upper-original-season-clothes","按歌谣中的季节词找出衣物搭配","0-35","day","Spring card: a ~raincoat~.","Winter card: a ~scarf~.","spring","raincoat","winter","scarf","这里只根据两张季节卡判断。"],["rain:coat","winter:scarf"],'季节和衣物');
  install(["english.pep-four-upper-original-weather-verse","在重复的英语歌谣中找出随天气更换的动作","0-36","day","Sunny day: ~skate~ with me.","Snowy day: ~ski~ with me.","sunny","skate","snowy","ski","重复句尾不变，变化在天气词和动作词。"],["day:skate","winter:ski"],'天气和运动');
  install(["english.pep4-community-link-them-to-things-mentioned-in-a-reading","用 English 短文前句找出 them 指哪些已提到的物品","0-37","bag","I found two ~keys~ and kept them.","I saw a ~bag~ and opened it.","them","two keys","it","a bag","代词单复数与前文名词匹配。"],["desk:keys","desk:bag"],'单数和复数');
  install(["english.read-a-countdown-against-a-deadline","对照英文时钟提示判断任务还剩几分钟","0-38","clock","It is ~2:45~ now.","The job ends at ~3:00~.","当前时间","2:45","结束时间","3:00","先配时间，再算同一小时附近的差值，还剩 15 分钟。"],["light:#2.45","light:#3"],'还剩多少时间');
  install(["english.season-postcard-match-local-evidence","从英文季节明信片分清地点和实际变化","0-39","post","In the hills, the ~snow melts~.","In town, the ~flowers open~.","hills","snow melts","town","flowers open","地点短语限定变化发生在哪里。"],["day:snowflake","day:flower"],'两处春景');
  install(["english.beijing-five-lower-separate-a-viewpoint-from-a-later-stop","从英语游记分清远望景物的地点和后来到访的景点","0-40","travel","From the boat we saw a ~castle~.","Later we visited a ~farm~.","远望对象","castle","后来参观","farm","看见景物与实际到访分开记录。"],["sea:castle","day:barn"],'远望和参观');
  install(["english.beijing-five-upper-verify-each-person-country-and-sport","逐人核对英文介绍中的国家和运动两条配对线索","0-41","game","Max from ~France~ plays rugby.","Jun from ~Korea~ plays baseball.","rugby player 来自","France","baseball player 来自","Korea","把运动和国别连回同一个人。"],["day:rugby","day:baton"],'项目和出处');
  install(["english.describe-an-action-without-labeling-a-person","用材料描述同伴的一次做法并区分它与对人的评价","0-42","profile","May ~shared her lunch~.","I think she is ~kind~.","行为","shared her lunch","评价","kind","具体动作可以支持评价，评价仍是说话人的判断。"],["desk:share","light:heart"],'行为与评价');
  install(["english.explain-a-food-custom-from-what-an-english-source-records","从英语材料中分清食物的做法与交流证据","0-43","cafe","We ~steamed~ the buns.","We ~swapped recipes~ at lunch.","做法","steamed","交流方式","swapped recipes","区分制作过程和人与人之间的交流。"],["desk:bun","desk:recipe"],'制作和交流');
  install(["english.jieli5a-rev-separate-a-work-setting-from-a-place-for-leisure","从人物短文分开工作地点与休闲地点","0-44","work","Dad works at a ~hotel~.","He relaxes by the ~lake~.","work","hotel","relax","lake","两个地点分别跟随不同动作。"],["day:hotel","lake:tree"],'工作与休息');
  install(["english.jieli5a-weekend-reject-a-frequency-claim-that-goes-beyond-story-evidence","用短文证据核对频率，识别把有时改成经常的误读","0-45","day","I ~sometimes~ ride a bike.","I ~often~ walk to school.","ride","sometimes","walk","often","频率词不能随意增强。"],["road:bike","road:child"],'频率对照');
  install(["english.jieli5a-weekend-report-my-or-his-activity-from-a-family-transcript","把第一人称记录与各家人的周末习惯对应","0-46","home","I ~bake~ on Sundays.","My brother ~paints~ on Sundays.","I","bake","my brother","paint","同一天不代表同一个人做两件事。"],["desk:bread","desk:brush"],'同一天两个人');
  install(["english.jieli5b-holiday-fill-two-people-at-the-same-destination-without-sharing-activity-cells","同一目的地出现多次时仍逐人核对活动栏","0-47","travel","At the beach, Leo ~swam~.","At the beach, Ana ~read~.","Leo","swam","Ana","read","同一地点要继续核对人物。"],["sea:swim","beach:book"],'海边的活动');
  install(["english.jieli5b-review-check-a-city-facility-by-reading-the-full-sign-name","用标牌全名确认场所，避免只凭共有单词猜","0-48","map","~Lake School~ is on Hill Road.","~Lake Library~ is on East Road.","Hill Road","Lake School","East Road","Lake Library","共有的 Lake 不能单独确定地点。"],["day:school","books:book"],'路名与地标');
  install(["english.jieli5b-review-write-mixed-bag-inventory-with-some-and-a-counted-plural","按实物记录区分 some 和有明确数目的复数物品","0-49","bag","There are ~some~ pens.","There are ~six~ rulers.","pens","some","rulers","six","some 没有给出确定数目。"],["desk:pen","desk:ruler"],'模糊和确切数量');
  install(["english.jieli5b-room-bind-the-story-character-and-action-to-its-own-room","按正文给行动和角色配准所在房间","0-50","home","Jo ~sings in the hall~.","Mo ~cooks in the kitchen~.","singing","hall","cooking","kitchen","核对人物、动作、房间三个信息。"],["stage:mic","room:cook"],'动作在哪里');
  install(["english.pep-five-upper-original-family-match","把家人的生活记录和提醒一一配对","0-51","note","Dad has a trip. ~Pack a bag~.","Nan has a show. ~Bring her ticket~.","Dad","pack a bag","Nan","bring her ticket","提醒要与那位家人的安排对应。"],["day:bag","stage:ticket"],'出发前准备');
  install(["english.pep-five-upper-original-part-on-plate","区分植物名称与吃到的部位","0-52","nature","We eat carrot ~roots~.","We eat spinach ~leaves~.","carrot","roots","spinach","leaves","标注食用部位，保留名词单复数。"],["day:carrot","day:leaf"],'植物的部位');
  install(["english.pep5b11-notice-p24","从家长通知判断活动通常安排在哪月","0-54","calendar","The show is ~usually in May~.","~This year~ it is in June.","通常","May","今年","June","通常安排和特定年份可能不同。"],["light:@May","light:@June"],'通常和今年');
  install(["english.pep5b11-scene-p15","把四季短句中的色彩与景物配对","0-55","nature","~Green~ grass in spring.","~Red~ leaves in autumn.","grass","green","leaves","red","按名词提取它前面的颜色。"],["day:grass","day:redLeaf"],'季节与颜色');
  install(["english.read-habit-advice-distinguish-tip-and-sign-rule","在生活英语材料中区分建议与必须遵守的规定","0-56","school","You ~may~ wear a hat.","You ~must~ wear your name tag.","可以选择","a hat","必须佩戴","a name tag","may 允许选择，must 表示要求。"],["day:cap","day:identity"],'允许和必须');
  install(["english.read-why-an-english-park-description-calls-it-a-water-source","从英语自然介绍找出“水源地”称呼的证据","0-57","nature","Many ~rivers start~ in these hills.","Many ~birds rest~ here too.","水源地证据","rivers start","栖息线索","birds rest","起源地点需要联系河流的起点。"],["day:river","marsh:bird"],'同一片山地');
  install(["english.use-english-ordinal-cues-to-arrange-a-short-code","按英文序数提示还原保留重复项的短序列","0-58","club","~First~ red, then blue.","~Third~ red, then yellow.","第二项","blue","第四项","yellow","重复的 red 仍需保留原位置。"],["light:blue","light:yellow"],'按位置排色');
  install(["english.yilin-5l-school-route","把家与学校的距离和上学方式配对","0-59","map","It is 1 km. I ~walk~.","It is 8 km. Kim takes the ~bus~.","1 km","walk","8 km","bus","按两人的记录配对，不能只凭距离推测。"],["road:child","road:bus"],'路程和方式');
  install(["english.beijing-six-lower-distinguish-a-campaigns-purpose-from-the-action-proposed","从英语环保活动记录区分目的、行动建议和已有成效","0-60","field","Our ~aim~ is less waste.","We reused ~30 cups~ last week.","目标","less waste","已有记录","30 cups reused","目标要和过去已发生的结果区别开。"],["light:bin","desk:cup"],'目标和已有记录');
  install(["english.beijing-six-lower-keep-materials-with-their-own-instruction-list","从并列英语说明中只提取指定方法的用品","0-61","lab","Use a ~lens~ to see tiny marks.","Use a ~ruler~ to measure lines.","看细小标记","lens","量长度","ruler","根据用途取用对应工具。"],["desk:lens","desk:ruler"],'看清与量长');
  install(["english.beijing-six-lower-keep-travel-images-with-their-own-verse","对读英语歌谣的两段把移动方式与所在场景配对","0-62","travel","We ~sail~ on the lake.","We ~run~ on the track.","lake","sail","track","run","介词短语把动作限定到具体场景。"],["lake:boat","day:run"],'活动空间');
  install(["english.beijing-six-upper-read-first-and-last-in-a-zodiac-stamp-series","按英文生肖邮票介绍区分发行日期和系列首末位置","0-63","calendar","The ~first~ stamp came out in 2011.","The ~last~ one came out in 2022.","首枚","2011","末枚","2022","这里的年份属于示例系列。"],["light:stamp","light:stamps"],'邮票发行年份');
  install(["english.club-poster-choose-readable-format-for-audience","按社团活动海报的读者和用途选择表达格式","0-64","club","~Poster~: Join the chess club!","~Report~: Twelve pupils joined.","邀请新成员","poster","记录参加人数","report","号召读者行动与事后汇报使用不同表达。"],["desk:poster","desk:paper"],'邀请与记录');
  install(["english.fj6b-place-p7","把假期活动放回地点","0-65","travel","We ~camped~ by the river.","We ~hiked~ in the hills.","river","camped","hills","hiked","用活动动词和地点配对。"],["day:tent","day:mountain"],'河流与山地');
  install(["english.fj6b-visit-p53","核对参观记录中的时间和带队人","0-66","calendar","At ~nine~, Mrs Li took us in.","At ~noon~, Mr Wu led the tour.","9:00","Mrs Li","12:00","Mr Wu","先读时间，再确定这个时刻的带队人。"],["light:#9","light:#12"],'谁带领大家');
  install(["english.fltrp-wusi-six-lower-distinct-activity-mix","用英文体育注释辨认混合项目包含哪些组成部分","0-67","game","Team A: ~run and swim~.","Team B: ~swim and cycle~.","Team A","run + swim","Team B","swim + cycle","两队都有游泳，另一个项目不同。"],["day:run+swim","day:swim+bike"],'两队的项目');
  install(["english.fltrp-wusi-six-lower-distinct-ancient-date","核对英文古城注释中年份和事件的对应关系","0-68","field","In 1620 the town ~built a gate~.","In 1850 it ~rebuilt the wall~.","1620","built a gate","1850","rebuilt the wall","例子中的建造和重修各有年份。"],["day:gate","day:wall"],'建造与重建');
  install(["english.fltrp-wusi-six-lower-distinct-born-where","按英文动物注释提取出生地、年份与后来的居住地点","0-69","animal","Pip was ~born in Leeds~ in 2020.","Pip later ~lived in York~.","2020 年出生地","Leeds","后来居住地","York","born 与 lived 标注不同经历。"],["room:baby","day:home"],'出生和居住');
  install(["english.fltrp-wusi-six-lower-distinct-dress-details","读英文服饰自述辨认颜色、饰品与穿戴场合","0-70","bag","I wear a ~blue scarf~ at the fair.","At the race I wear a ~red cap~.","fair","blue scarf","race","red cap","保留颜色、配饰和场合三者的配对。"],["day:blueScarf","day:redCap"],'场合与衣物');
  install(["english.fltrp-wusi-six-lower-distinct-get-to","从英语夏令营注释区分有机会做和学着做","0-71","club","You can ~try rowing~ at camp.","You will ~learn to draw~ here.","体验机会","rowing","学习内容","drawing","can try 与 learn to 所指不同。"],["lake:oar","desk:art"],'体验和学习');
  install(["english.fltrp-wusi-six-lower-distinct-instructor-match","按英文营地介绍找出指导教师和对应课程","0-72","club","Ms Day teaches ~dance~.","Mr Hill teaches ~drama~.","dance teacher","Ms Day","drama teacher","Mr Hill","按所教课程找对应的教师。"],["stage:dance","stage:mask"],'老师与课程');
  install(["english.fltrp-wusi-six-lower-distinct-wait-for","按英文日记注释分辨等待者和等候的对象","0-73","day","~I waited~ outside the café.","I was waiting ~for Rob~.","等待者","I","等谁","Rob","wait for 后面接等候对象。"],["day:child","day:@Rob"],'谁等谁');
  install(["english.fltrp-wusi-six-upper-distinct-flavour","用英文从食物介绍中找出喜欢某道菜的味道理由","0-74","cafe","I like the soup. It is ~salty~.","I love the pie. It is ~sweet~.","soup","salty","pie","sweet","相邻说明中的 it 指回刚提到的菜。"],["desk:soup","desk:pie"],'食物和味道');
  install(["english.fltrp-wusi-six-upper-distinct-forest-day","从英文日常生活介绍区分白天和夜间的活动","0-75","day","By day we ~sail~.","At night we ~watch stars~.","by day","sail","at night","watch stars","保留时间短语的限定。"],["sea:boat","night:star"],'昼夜活动');
  install(["english.fltrp-wusi-six-upper-distinct-profile","从英文个人主页区分作者的梦想与朋友的信息","0-76","profile","My dream is to be a ~writer~.","My friend wants to be a ~cook~.","作者梦想","writer","朋友梦想","cook","my friend 是另一位人物。"],["desk:write","room:cook"],'两个梦想');
  install(["english.jieli6a-locate-one-volunteer-stop-in-an-english-diary","从志愿日记中把服务地点、时段和行动归为一组","0-77","day","~Morning~: read at the library.","~Evening~: sing at the club.","library reading","morning","club singing","evening","先锁定地点和服务，再读所属时段。"],["books:book","stage:mic"],'早上和晚上');
  install(["english.jieli6b-gift-p44","区分旅行带回的礼物和购买地点","0-78","travel","I brought back a ~kite~.","I bought it at the ~market~.","gift","kite","where bought","market","第二句的 it 指礼物。"],["sky:kite","day:store"],'礼物和购买地');
  install(["english.jieli6b-gift-p49","从毕业礼物说明中确认赠送方向","0-79","school","~Sue~ made a card for me.","I gave a book ~to Tim~.","卡片的赠送人","Sue","书的接收人","Tim","注意两句中 I 与 me 的不同角色。"],["desk:letter","desk:book"],'礼物的方向');
  install(["english.jieli6b-plan-p21","将目的地与到达后要做的事配对","0-80","map","At the pool we will ~swim~.","At the rink we will ~skate~.","pool","swim","rink","skate","地点后的动词表示抵达后的计划。"],["day:swim","winter:skate"],'水池和冰场');
  install(["english.jieli6b-view-p41","从家乡介绍中挑出能观察的细节","0-82","home","Our town has ~two bridges~.","Both have ~red railings~.","可观察的数量","two bridges","可观察的颜色","red railings","两条都能现场观察，形容喜爱程度则需另记。"],["day:bridge","day:rail"],'数量和栏杆');
  install(["english.jieli6b-visit-p39","从地点介绍找出可以参加的活动","0-83","travel","You can ~ride~ at Green Farm.","You can ~fish~ at Blue Lake.","Green Farm","ride","Blue Lake","fish","can 后列出当地可参加的活动。"],["day:barn","lake:fish"],'农场与湖区');
  install(["english.jieli6b-wish-p54","从告别短文找出未来的思念","0-84","school","I will miss our ~class games~.","I will keep my ~school badge~.","将想念","class games","会保留","school badge","miss 与 keep 不能互换。"],["day:ball","desk:badge"],'想念和保留');
  install(["english.pep-six-lower-reading-mixed-day","从英文日记里找出坏心情改变的具体原因","0-85","day","I felt sad. I ~lost my key~.","I smiled when ~Li found it~.","心情低落","lost my key","心情转好","Li found it","when 后的事件对应情绪转折。"],["day:?key","day:key"],'失与得');
  install(["english.pep-six-upper-original-income-use","从零用钱报道分清钱从哪来与用到哪去","0-86","count","I earned money by ~washing cars~.","I spent it on ~books~.","来源","washing cars","用途","books","earned 和 spent 给出钱的不同方向。"],["road:car","books:book"],'收支方向');
  install(["english.pep-six-upper-original-personal-report","从两篇旅行短文区分本人见闻和转述","0-87","travel","~I saw~ a seal by the rocks.","~Ben said~ there was a whale.","本人见闻","seal","转述","whale","区分现场观察与他人陈述。"],["beach:seaSeal","sea:whale"],'目击与转述');
  install(["english.pep-six-upper-original-report-fact-view","把活动日记中可核实的事和个人看法分开","0-88","day","We walked ~six miles~.","I think the walk was ~great~.","可核查的量","six miles","个人感受","great","距离可以核对，感受属于作者。"],["day:route","day:happy"],'距离和感受');
  install(["english.pep-six-upper-original-song-save","从环保歌谣的动作词找出节约办法","0-89","home","Save water. ~Turn off the tap~.","Save paper. ~Use both sides~.","water","turn off the tap","paper","use both sides","节约对象要与实际行动对应。"],["desk:tap","desk:pages"],'节水与节纸');
  install(["english.pep-six-upper-original-tool-result","从科普说明找出任务所需的工具","0-90","lab","A ~lens~ makes tiny details clear.","A ~clock~ shows the time.","观察细节","lens","读取时间","clock","找出工具能完成的具体任务。"],["light:lens","light:clock"],'工具与用途');
  install(["english.read-flood-closure-map-and-verified-update","根据模拟汛期通知区分关闭路段和确认可用的安排","0-91","note","Notice: ~River Lane~ is closed.","~Bus 6~ is still running.","关闭的路","River Lane","仍有的服务","Bus 6","仅解释这份模拟通知中明确确认的状态。"],["road:cross","road:bus"],'封路和公交');
  install(["english.she54-six-lower-distinct-diary-header","用英文日记的日期和天气核对正文经历","0-92","day","~Mon, sunny~: We played outside.","~Tue, rainy~: We drew indoors.","played outside","Monday","drew indoors","Tuesday","日期和天气共同限定日记内容。"],["day:sun","rain:cloud"],'日期和天气');
  install(["english.she54-six-upper-distinct-diary-time-feeling","按时间从英文农场日记中找出同一项劳动和感受","0-93","day","At dawn milking was ~hard~.","At dusk it felt ~easier~.","dawn","hard","dusk","easier","it 接回同一项农活，变化的是感受。"],["day:cow","dusk:cow"],'劳动的感受');
  install(["english.she54-six-upper-distinct-poster-purpose","根据英文体育海报的措辞判断写作目的","0-94","game","~Join us~ for a race!","Our team ~won~ the race.","号召参加","Join us","报道结果","won","祈使表达与过去的比赛结果不同。"],["day:run","day:trophy"],'号召和结果');
  install(["english.sports-result-report-shared-place-and-respect","从英语赛事简报辨认项目、结果及材料记录的体育行为","0-95","game","Mia ~won the swim~.","She ~helped a rival~ afterwards.","赛果","won the swim","赛后行为","helped a rival","afterwards 把行为放在赛后。"],["lake:swim","day:hand"],'赛前后线索');
  install(["english.track-known-questions-and-evidence-in-an-english-project","用英语探究记录分清已知、想查和新学到的信息","0-96","school","~We knew~ that ice melts.","~We learnt~ why it floats.","已有认识","ice melts","后来学到","why ice floats","疑问和收获还需按时间核对。"],["light:drop","sea:ice"],'已知和新知');
  install(["english.yilin-6u-honest-stall","读懂卖家主动说明情况后的购买选择","0-97","chat","Seller: It has ~a loose wheel~.","Buyer: I'll ~take it anyway~.","卖家披露","a loose wheel","买家选择","take it","anyway 表明知道情况后仍选择购买。"],["room:wheel","room:buyer"],'披露与决定');
  install(["english.yilin-6u-made-from","用旧物特点核对作品部件和制作人","0-98","club","~Jo~ made wheels from old lids.","~Tim~ made seats from boxes.","lids → wheels","Jo","boxes → seats","Tim","先确认材料和部件，再找制作者。"],["desk:wheel","desk:chair"],'材料和成品');
  install(["english.english-sports-report-distinguish-attempts-hits-and-rate","在英语训练简报里区分次数、命中和按次数计算的比例","0-99","count","I took ~20 shots~.","~Five~ went in.","尝试次数","20","命中次数","5","按命中数除以尝试数，5 除以 20 是 25%。"],["day:ball","day:goal"],'投篮次数');
  install(["english.family-name-and-given-name-check-fields-and-order","按姓名字段和本人说明核对姓、名与显示顺序","0-100","profile","My family name is ~Lin~.","My given name is ~Kai~.","surname","Lin","given name","Kai","按本人说明核对姓名字段，显示顺序可不同。"],["light:@Lin","light:@Kai"],'姓与名');
  install(["english.fltrp-seven-lower-distinct-famous-for","从英语地点介绍提取出名的缘由","0-101","travel","Hill Town is known for ~tea~.","Bay Town is famous for ~pearls~.","Hill Town","tea","Bay Town","pearls","known for 与 famous for 都能说明出名的缘由。"],["day:tea","sea:pearl"],'产地和特产');
  install(["english.fltrp-seven-lower-distinct-race-purpose","根据英文长跑报道的事例和结语判断写作目的","0-102","game","She ~kept running~ after a fall.","The final line says ~keep trying~.","报道事例","kept running","结尾用意","keep trying","事例与结语相互支持。"],["day:run","light:loop"],'行动和启发');
  install(["english.fltrp-seven-lower-distinct-sports-poster","从英文运动瞬间介绍中分清事件与启发","0-103","game","The last runner ~finished~.","I learnt to ~keep going~.","发生的事","finished","带来的启发","keep going","I learnt 引出作者得到的启发。"],["day:flag","light:right"],'终点与启发');
  install(["english.fltrp-seven-upper-distinct-music-contrast","在英语爱好故事中按人物对照乐器和演奏场合","0-105","music","Bo plays the ~flute~ in class.","Kim plays the ~drums~ at fairs.","Bo in class","flute","Kim at fairs","drums","场合、人物和乐器要在同一条记录中对应。"],["books:flute","day:drum"],'人物和乐器');
  install(["english.fltrp-seven-upper-distinct-plant-scenes","用英语把日常场景中的物品和植物来源连起来","0-106","nature","My scarf is made of ~cotton~.","This basket is made of ~bamboo~.","scarf","cotton","basket","bamboo","made of 连接物品与所用材料。"],["desk:cotton","day:bamboo"],'物件与材质');
  install(["english.fltrp-seven-upper-distinct-profile-columns","在英文值守者资料表中分清岗位、工作内容和作者评价","0-107","work","The guard ~checks the gates~.","I think he is ~careful~.","值守工作","checks the gates","作者评价","careful","把能看见的行为和个人判断分开。"],["day:gate","light:lens"],'行动和评价');
  install(["english.fltrp-seven-upper-distinct-shared-win","在英文比赛故事里辨认人物看重的赛果之外的收获","0-108","game","We ~came third~.","I valued our ~teamwork~ most.","赛果","third place","最看重的收获","teamwork","most 限定人物看重的东西。"],["stage:third","day:team"],'名次和收获');
  install(["english.fltrp-wusi-seven-lower-distinct-custom-food","从英语食品科技说明中辨认定制要求和产品设计的关系","0-109","cafe","Request: a ~smaller snack~.","Design: ~half-size bars~.","顾客要求","smaller snack","产品设计","half-size bars","说明设计如何回应要求。"],["desk:bar","desk:halfBar"],'需求和设计');
  install(["english.fltrp-wusi-seven-lower-distinct-dream-result","从英语人物报道中分清愿望、长期工作和后来的影响","0-110","profile","Jo ~taught for years~.","Later her pupils ~opened a school~.","长期工作","teaching","后来影响","a new school","for years 和 later 给出不同的时间线索。"],["room:teacher","day:school"],'教学与影响');
  install(["english.fltrp-wusi-seven-lower-distinct-rate-scope","在英语教育报道中给每项比例保留对应学段与群体","0-111","count","~30% of Grade 5~ chose art.","~45% of Grade 8~ chose art.","Grade 5","30%","Grade 8","45%","两项比例各有自己的学生群体。"],["desk:art","desk:percent"],'百分比的基准');
  install(["english.fltrp-wusi-seven-upper-distinct-add-to-list","在英文名录说明中分清新加入的项目和接收它的名单","0-112","field","New entry: ~Lake Path~.","Added to ~Town Walks~.","新加入项目","Lake Path","接收名单","Town Walks","项目名称和收录项目的名录不是同一级。"],["day:route","desk:pages"],'条目和清单');
  install(["english.fltrp-wusi-seven-upper-distinct-volunteer-poster","从英文志愿海报核实招募任务和集合信息","0-115","club","We need help ~sorting books~.","Meet at the ~east gate~ at ten.","招募任务","sorting books","集合地点","east gate","工作内容和集合安排分别读。"],["books:book","day:gate"],'任务与集合');
  install(["english.pair-neighbour-interview-place-duty-view-and-source","在英语邻里采访中对齐人物、地点、工作和观点","0-116","interview","Jo: I ~teach~ here. I love it.","Tim: I ~cook~ here. It's tiring.","Jo 的工作","teach","Tim 的工作","cook","同一地点仍需按说话人核对工作和感受。"],["room:teacher","room:cook"],'工作和感受');
  install(["english.pep-seven-lower-distinct-call-switch","从英语通话文字稿识别转交电话后的话语对象","0-117","chat","Hello, ~Ben~. May I speak to May?","Hi, ~May~! Thanks for calling back.","最初受话人","Ben","后来受话人","May","称呼语标记当前受话人。"],["room:@Ben","room:@May"],'谁接到电话');
  install(["english.pep-seven-upper-distinct-facts-fit","把外貌和爱好填回正确的英语家庭简介","0-118","home","My tall sister loves ~art~.","My little brother likes ~chess~.","tall sister","art","little brother","chess","人物外形帮助锁定相应的爱好。"],["desk:art","desk:chess"],'姐弟的爱好');
  install(["english.pep-seven-upper-distinct-opinion-pair","对照英语文字稿区分两人评价的同一科目","0-119","interview","Ana: Maths is ~fun~.","Bo: Maths is ~hard~.","Ana","fun","Bo","hard","同一科目可以对应两个人的不同评价。"],["room:happy","room:question"],'不同看法');
  install(["english.pep-seven-upper-distinct-script-turn","依据英语文字稿区分向全班和向个人发话","0-120","school","~Everyone~, turn to page five.","~Max~, read the first line.","对全班","turn to page five","对个人","read the first line","句首称呼界定指令对象。"],["books:class","books:book"],'指令的对象');
  install(["english.she54-seven-lower-distinct-support-or-state","在英文合唱故事里分辨他人的鼓励和自己的信心","0-122","music","My friend said, “~You can sing~.”","I thought, “~I can do this~.”","他人鼓励","You can sing","自我信心","I can do this","两个视角用不同人称表达。"],["room:talk","room:proud"],'鼓励和信心');
  install(["english.she54-seven-upper-distinct-gift-meaning","从英文赠礼报道提取物品与共同经历的联系","0-123","bag","The ~shell~ recalls our beach trip.","The ~badge~ recalls our first race.","beach trip","shell","first race","badge","把物件与共同经历分别配对。"],["beach:shell","day:badge"],'物件唤起回忆');
  install(["english.she54-seven-upper-distinct-theatre-rules","从英文观演记录区分当场的观众反应与剧场规定","0-126","note","Sign: ~No photos~.","The audience ~clapped~.","剧场规定","No photos","当时反应","clapped","标牌说明要求，过去式报告现场发生的事。"],["stage:noCamera","stage:clap"],'规定与反应');
  install(["english.yilin-seven-lower-distinct-camp-card","按英文夏令营短文提取晚间活动和参加收获","0-128","club","At night we ~watched stars~.","I learnt to ~read a sky map~.","晚间活动","watched stars","收获","read a sky map","参加的活动和学会的技能要分别写。"],["night:star","desk:skyMap"],'观察和学习');
  install(["english.yilin-seven-lower-distinct-craft-report","在英文工艺短文中区分制作耗时和传承历史","0-129","count","Each bowl takes ~two days~.","The craft goes back ~500 years~.","单件耗时","two days","传承历史","500 years","数量和时间单位同时保留。"],["desk:bowl","desk:calendar"],'两种时间尺度');
  install(["english.yilin-seven-lower-distinct-festival-picture","按英文年画资料分辨画上题材与节庆寓意","0-130","post","The picture shows ~two fish~.","Here they stand for ~plenty~.","年画题材","two fish","寓意","plenty","stand for 在这里引出象征含义。"],["desk:fish*2","light:abundant"],'题材与寓意');
  install(["english.yilin-seven-lower-distinct-household-blog","追踪英语家居博客中一家人共同做事的地点","0-132","home","We cook together ~in the kitchen~.","We all read ~on the sofa~.","cook","kitchen","read","sofa","共同活动仍有不同地点。"],["room:cook","room:sofa"],'家庭活动');
  install(["english.yilin-seven-lower-distinct-outdoor-reflection","从英文周末日记提取困难和活动后感想","0-133","day","The hill was ~hard to climb~.","At the top I felt ~proud~.","困难","hard to climb","最后感想","proud","动作难点和事后感受按顺序归类。"],["day:mountain","day:proud"],'过程和感想');
  install(["english.yilin-seven-lower-distinct-outdoor-verbs","在英语户外日记中区分出发、抵达和返程动作","0-134","travel","We ~left~ at eight and arrived at ten.","We ~returned~ at four.","出发","eight","返程","four","arrived 的时间属于抵达，不能填在返程栏。"],["light:#8","light:#4"],'三个时刻');
  install(["english.yilin-seven-lower-distinct-put-up","按英文工艺注释识别动词短语中的代词位置","0-135","club","Pick ~it~ up.","Put ~them~ away.","单数代词","it","复数代词","them","这两组短语动词接代词时，代词要放在中间。"],["desk:pen","desk:pen*3"],'代词的数');
  install(["english.yilin-seven-lower-distinct-skating-report","读英文运动拓展材料区分比赛场地和运动方式","0-136","game","On the ice, we ~skate~.","In the pool, we ~swim~.","ice","skate","pool","swim","先找场地短语，再读对应动作。"],["winter:skate","day:swim"],'场地和动作');
  install(["english.yilin-seven-lower-distinct-street-map","按英语街景说明定位街角建筑和对面店铺","0-138","map","The ~bank~ is on the corner.","The ~café~ faces the bank.","街角","bank","银行对面","café","faces 给出参照建筑和相对位置。"],["day:bank","day:cafe"],'街角与对面');
  install(["english.yilin-seven-lower-distinct-sugar-art","依据英文糖画介绍核对工艺次序与工具","0-139","field","First the artist uses a ~spoon~.","Then she lifts the picture with a ~stick~.","开始用具","spoon","后来用具","stick","糖画示例中按 first 和 then 读工具顺序。"],["desk:spoon","desk:stick"],'先后用具');
  install(["english.yilin-seven-upper-distinct-class-farm","从英文班级种植记录分清观察、资料和分享成果","0-140","school","We ~saw two new leaves~.","We shared a ~photo report~.","小组观察","two new leaves","分享成果","photo report","把看见的变化和交流作品分开登记。"],["day:leaf*2","desk:photo"],'观察和记录');
  install(["english.yilin-seven-upper-distinct-classmates-evidence","根据英语同学介绍辨别兴趣和外表陈述的依据","0-141","profile","~Al~ has curly hair.","~Bo~ enjoys running.","外貌描述","Al","兴趣描述","Bo","has 后是外形特征，enjoys 后是喜欢做的事。"],["day:curly","day:run"],'外貌和爱好');
  install(["english.yilin-seven-upper-distinct-dream-campus","依据英文愿景短文区分理想校园和当前实况","0-142","school","We ~have~ one art room.","I ~wish for~ a school theatre.","已有","art room","理想校园","theatre","wish for 表示愿望。"],["room:art","stage:mask"],'现有与理想');
  install(["english.yilin-seven-upper-distinct-festival-meaning","从英文节日说明中分清庆祝方式和家庭意义","0-143","home","We ~make rice cakes~ together.","It brings ~our family closer~.","庆祝方式","make rice cakes","家庭意义","grow closer","动作和动作带来的意义是两层信息。"],["desk:riceCake","room:family"],'活动和意义');
  install(["english.yilin-seven-upper-distinct-journal-intention","从英语日记的愿望与决心辨认尚未实施的改变","0-144","day","I ~want to~ read more.","I ~will start~ a reading log.","愿望","read more","决心","start a log","两句都没有说明行动已完成。"],["books:book","desk:write"],'愿望和行动');
  install(["english.yilin-seven-upper-distinct-made-of","从英文服装注释识别面料和成品的关系","0-145","bag","The coat is made of ~wool~.","The shirt is made of ~linen~.","coat","wool","shirt","linen","面料接在 made of 后面。"],["desk:wool","desk:linen"],'材料和衣物');
  install(["english.yilin-seven-upper-distinct-school-video","按英文校园短片制作说明判断剪辑、配音和分享的次序","0-146","club","First ~edit~ the film.","Add a voice before you ~share~ it.","最先","edit","最后","share","配音发生在剪辑后、分享前。"],["desk:film","desk:mail"],'剪辑和分享');
  install(["english.yilin-seven-upper-distinct-show-caption","根据英语时装展示说明配对上衣、下装和颜色","0-147","bag","Mia wears a ~green top~.","Her skirt is ~black~.","上衣颜色","green","下装颜色","black","top 和 skirt 是两件衣物。"],["room:coat","room:skirt"],'上衣和下装');
  install(["english.animal-class-evidence","从英文动物简介区分类别与外形","0-148","animal","The bat is a ~mammal~.","It has ~large ears~.","类别","mammal","外形","large ears","类别名和可见结构分开记录。"],["dusk:bat","light:ears"],'类别和外形');
  install(["english.distinguish-a-force-and-gravity-in-an-english-observation","从英文观察记录区分一般推拉作用与重力","0-149","lab","I ~pushed~ the ball.","~Gravity~ pulled it down.","人的动作","push","向下的力","gravity","作用者和作用方向都要核对。"],["light:palm","day:down"],'推动和下落');
  install(["english.distinguish-total-from-average-in-an-english-report","在英文记录中按组别区分合计和平均数","0-150","count","Team A: ~total~ 80 points.","Team B: ~average~ 16 points.","总分","80","平均分","16","指标和组别不同，不能直接判断哪组表现更好。"],["light:totalScore","light:meanScore"],'总数与平均数');
  install(["english.explain-two-way-nature-relationship-from-text","从英语说明中分别找出两种生物如何相互作用","0-151","nature","A flower gives the bee ~nectar~.","The bee moves ~pollen~.","花提供","nectar","蜂携带","pollen","看清动作从哪一方出发。"],["day:drop","day:bee"],'花蜜和花粉');
  install(["english.fltrp-eight-lower-distinct-amber-limits","按英语科普短文区分已发现的证据和仍待研究的问题","0-152","lab","We found ~two tracks~.","Who made them is ~unknown~.","已有证据","two tracks","仍待研究","who made them","未解问题不能写成已知结论。"],["day:prints","day:question"],'已知与未知');
  install(["english.fltrp-eight-lower-distinct-job-evidence","在工作变化英文简报中区分总发现和具体例子","0-153","work","~Many jobs~ now use maps.","~Couriers~, for example, use them.","总体发现","many jobs","具体职业","couriers","for example 引出具体事例。"],["desk:map","road:parcel"],'总体和例子');
  install(["english.fltrp-eight-lower-distinct-water-logic","在英语坎儿井说明图中区别建设原因与输水方式","0-154","map","The land is ~dry~.","Water travels ~underground~.","建设背景","dry land","输水方式","underground","坎儿井示例中的干旱是背景，地下通道是方式。"],["desert:sand","desert:pipe"],'地表和地下');
  install(["english.fltrp-eight-upper-distinct-script-roles","从英文节目文字稿分清主持引题与读者举例","0-159","interview","~Host~: Why do people read?","~Reader~: I read on the bus.","提出话题","host","举例","reader","根据台词前的人物标签确认角色。"],["room:ask","road:book"],'提问与举例');
  install(["english.fltrp-wusi-eight-upper-distinct-guide-mechanism","从英文出行指南提取技术输入、系统响应和预期作用","0-160","travel","Enter your ~destination~.","The app shows a ~route~.","用户输入","destination","系统响应","route","输入和反馈来自不同一方。"],["day:pin","day:route"],'输入和响应');
  install(["english.fltrp-wusi-eight-upper-distinct-heritage-purpose","从英语遗产介绍提取参观难题与数字展示的作用链","0-161","travel","The tower is ~closed~.","A virtual tour shows the ~inside~.","参观限制","closed tower","数字展示","inside view","看虚拟展示能解决哪一项限制。"],["day:tower","desk:screen"],'现场与虚拟');
  install(["english.institutional-abbreviation-first-mention-and-source","在英语资料中核对机构全称、缩写和信息来源","0-163","field","The Town Art Club uses ~TAC~.","These figures come from its ~report~.","机构缩写","TAC","资料来源","club report","由全称核对首字母，数字来自报告。"],["light:@TAC","desk:paper"],'缩写与来源');
  install(["english.kepu8-lower-separate-a-weather-event-and-its-impact","在英语自然灾害简报中区分现象和受影响的对象","0-164","field","The river ~rose quickly~.","Water covered ~two fields~.","现象","river rose","受影响对象","two fields","数量要和具体受影响对象一起保留。"],["day:river","day:field"],'两块地的变化');
  install(["english.kepu8-money-classify-avoided-spending-without-booking-income","用英语整理储蓄记录时分开少花的钱和新收到的钱","0-166","count","I spent ~£3 less~ on lunch.","Gran gave me ~£5~.","少花的钱","£3","新收到的钱","£5","前者减少支出，后者增加收入。"],["desk:minus","desk:plus"],'节省和收入');
  install(["english.kepu8-money-recast-ion-verbs-as-noun-phrases-in-a-record","在英文记录中把动作句改成对应的 -ion 名词结构","0-167","school","We ~collect~ stamps.","We ~protect~ old books.","collect 的名词","collection","protect 的名词","protection","按语义和拼写配回名词。"],["desk:stamp","books:book"],'加上名词后缀');
  install(["english.ljpep-eight-upper-distinct-river-ranking","从英语河流介绍区分一国之内和跨国比较的范围","0-168","map","The first map covers ~one country~.","The second compares ~five nations~.","第一幅","one country","第二幅","five nations","河流排名要保留地图限定的区域。"],["light:map","light:map*5"],'地图覆盖范围');
  install(["english.pep-eight-lower-distinct-volunteer-time-slots","用英文志愿采访的组织与岗位反查服务时间","0-169","interview","Library guide: ~Sundays~.","Park helper: ~Fridays~.","library guide","Sundays","park helper","Fridays","按服务组织与岗位查时段。"],["books:book","park:tree"],'地点和日期');
  install(["english.read-a-country-profile-across-language-geography-and-dated-change","从同一份英文国家简介区分地理、语言和有日期的社会变化","0-171","map","Our island is ~in the north~.","A bridge opened ~in 2019~.","地理位置","in the north","通桥时间","in 2019","介词相同，后面的词决定信息类型。"],["sea:island","day:bridge"],'方位和年份');
  install(["english.read-an-english-savings-record-separate-deposit-interest-and-balance","从英语存款记录分清本金变动、利息与余额","0-172","count","I added ~£20~ to my account.","It earned ~£2~ in interest.","存入本金","£20","利息","£2","两项都不是账户的最终余额。"],["desk:money","desk:coin"],'本金与利息');
  install(["english.renai8l-distinguish-written-words-and-personal-style-in-a-calligraphy-reading","从英语书法说明分清字句字面、人写的笔势和作品表现","0-173","field","The words mean ~spring rain~.","The strokes look ~light and quick~.","字面意思","spring rain","笔势","light and quick","先读文字含义，再辨书写特点。"],["rain:drop","desk:brush"],'意思和笔势');
  install(["english.sh8-appendix-separate-named-whole-station-and-module-from-art-title","给英语设施专名核整体、部件和相邻作品题名","0-175","map","~Sun Hall~ has a glass roof.","~River Song~ is the statue outside.","场馆全名","Sun Hall","旁边的作品","River Song","屋顶是场馆部件，雕像另有标题。"],["day:hall","day:statue"],'建筑与作品');
  install(["english.sh8-heritage-preserve-what-an-art-show-offers-and-what-has-actually-been-given","按英语展览说明核对出售范围和已发生的捐赠","0-176","field","Only ~prints~ are for sale.","The artist has donated ~two paintings~.","可购买","prints","已捐赠","two paintings","范围词 only 和完成时信号分别限制陈述。"],["desk:print","desk:art*2"],'售卖和捐赠');
  install(["english.she-eight-lower-distinct-art-example","从英文艺术文化介绍区分类别名称与列举的实例","0-177","field","Category: ~folk art~.","Example: ~paper cutting~.","类别","folk art","实例","paper cutting","上位类别和列举实例不能互换。"],["desk:art","desk:cut"],'类别和例子');
  install(["english.she-eight-lower-distinct-art-medium","按英语说明中的呈现手段区分影像、声音与岩画","0-178","field","A ~recording~ lets us hear the wind.","~Rock art~ shows old hunting scenes.","声音","recording","图像","rock art","hear 和 shows 提示不同的呈现方式。"],["day:wind","day:stone"],'声音和图像');
  install(["english.she-eight-lower-distinct-chance-follow-up","从英语发现日记区分偶然注意到的事与有意追查","0-179","day","I ~noticed~ a strange mark by chance.","I then ~searched~ for similar marks.","偶然看到","strange mark","有意追查","similar marks","by chance 与主动搜寻区分两种行为。"],["desk:mark","desk:lens"],'偶然与主动');
  install(["english.she54-eight-upper-distinct-shared-goal","从英文主题图和任务说明辨认一群人成为团队的依据","0-180","club","We have one ~shared goal~.","Each member has ~a role~.","共同方向","shared goal","成员分工","a role","站在一起不够，还要有共同任务和分工。"],["day:flag","day:team"],'方向和分工');
  install(["english.short-written-forms-and-contractions-in-context","根据语法和资料栏位还原英文简写","0-181","note","~Mon.~ is the day.","~Rm.~ 6 is the place.","Mon.","Monday","Rm.","Room","根据日期栏和地点栏还原缩写。"],["light:@Mon.","room:room6"],'缩写和全称');
  install(["english.survey-usually-versus-always","用一周记录核对英语问卷的频率词","0-182","day","I read on ~all seven days~.","I swim on ~two days~ each week.","read","every day","swim","twice a week","频率对应同一周中的实际记录。"],["books:book","day:swim"],'每周次数');
  install(["english.use-a-cold-desert-example-to-separate-a-defining-feature-from-a-typical-one","从英语说明文的冷沙漠例子区分共同特征和常见印象","0-183","nature","Deserts get ~little rain~.","Some deserts are ~cold~.","共同特征","little rain","反例气温","cold","some 只给出部分情形，不能概括全部。"],["desert:drop","snow:mountain"],'干燥和低温');
  install(["english.yilin-eight-lower-practice-change-profile","从英文公益人物报道分清实际改变与未来心愿","0-184","profile","Ada ~opened a library~ last year.","She ~hopes to add~ a reading room.","实际改变","a library","未来心愿","a reading room","过去式和希望做某事的含义不同。"],["books:book","room:chair"],'实际和希望');
  install(["english.yilin-eight-lower-practice-resident-source","从英语乡村报道中分辨居民引语和记者概述","0-187","field","A resident said, “~I walk more~.”","The reporter noted ~a wider trend~.","居民说法","I walk more","记者概述","a wider trend","一人的直接引语和报道概述覆盖范围不同。"],["road:child","day:crowd"],'个人与趋势');
  install(["english.yilin-eight-lower-practice-traveller-source","从英文旅行家简介区分人物经历和著作记载","0-188","travel","Li ~crossed the hills~ in May.","Her book describes ~river towns~.","人物经历","crossed hills","著作内容","river towns","传记事件和书中记述分别核对。"],["day:mountain","desk:book"],'经历和内容');
  install(["english.yilin-eight-lower-practice-virtual-visit","从英语对话里的补充说明判断是否亲自到访","0-189","chat","I ~went to York~ last year.","I only ~saw Bath on TV~.","亲自到访","York","只在电视看到","Bath","only 对第二句作出限制。"],["day:town","desk:screen"],'亲访与电视');
  install(["english.yilin-eight-lower-practice-volunteer-preparation","按英语赛会报道辨认培训的对象和目的","0-190","game","Training is for ~volunteers~.","They learn to ~guide visitors~.","培训对象","volunteers","培训目的","guide visitors","for 后的人和 learn to 后的任务不同。"],["park:friends","park:map"],'对象和目的');
  install(["english.yilin-eight-upper-distinct-craft-process","从英语传统工艺介绍区分历史、材料和成品效果","0-192","field","The craft uses ~bamboo~.","The finished basket feels ~light~.","材料","bamboo","成品特点","light","从 uses 和 feels 分别找原料与效果。"],["day:bamboo","desk:basket"],'材料和特点');
  install(["english.yilin-eight-upper-distinct-fraction-whole","在英文生态说明中核对 make up 后的比例和整体","0-193","count","Trees make up ~40%~ of the park.","Water makes up ~20%~ of the park.","trees","40%","water","20%","make up 后的百分数都以整个公园为基准。"],["day:tree","day:river"],'公园面积占比');
  install(["english.yilin-eight-upper-distinct-language-strategy","从英文语言学习人物短文提取学习方法与使用场合","0-194","profile","I learn by ~reading aloud~.","I use English ~at work~.","学习方法","reading aloud","使用场合","at work","by 后说明方法，at 后说明场合。"],["books:speak","room:desk"],'学习和使用');
  install(["english.yilin-eight-upper-distinct-listening-friend","从英文朋友介绍中找出倾听和保守秘密的证据","0-195","profile","She ~listens~ when I am upset.","She ~never tells~ my secrets.","倾听","listens","保密","never tells","具体行为支持不同的朋友品质。"],["room:sad","room:quiet"],'朋友的做法');
  install(["english.yilin-eight-upper-distinct-nature-film","核对英语自然纪录片简介中拍摄地点和环境主题","0-196","field","We filmed along a ~river~.","Our topic was ~plastic waste~.","拍摄地点","river","环境主题","plastic waste","介词短语给出地点，topic 限定讨论内容。"],["day:river","day:bottle"],'拍摄地与主题');
  install(["english.yilin-eight-upper-distinct-portrait-structure","按英文好友短文的段落功能选择开头、事例和结尾","0-197","profile","~My best friend~ is Ali.","~For example~, he shares his lunch.","开篇介绍","Ali","事例","shares lunch","人物介绍之后的具体行动用作支撑。"],["day:@Ali","desk:share"],'介绍与事例');
  install(["english.yilin-eight-upper-distinct-reserve-purpose","从英语湿地保护区介绍区分位置、物种和管理目的","0-198","nature","The wetland is ~west of town~.","It protects ~waterbirds~.","位置","west of town","保护对象","waterbirds","湿地的地点和管理目标分开记录。"],["marsh:tree","marsh:duck"],'位置与保护');
  install(["english.yilin-eight-upper-distinct-reserve-report","从英文保护区简介中核实建立时间和保护对象","0-199","nature","The reserve opened ~in 2006~.","It protects ~wild deer~.","建立年份","2006","保护对象","wild deer","这是虚构保护区的说明卡。"],["light:calendar","forest:deer"],'保护区信息');
  install(["english.yilin-eight-upper-distinct-seasonal-coverage","依据英语季节注释辨认覆盖物与被覆盖表面","0-200","nature","Snow covered the ~roof~.","Ice covered the ~lake~.","snow 覆盖","roof","ice 覆盖","lake","covered 后的名词指被覆盖的表面。"],["snow:roof","winter:ice"],'覆盖位置');
  install(["english.yilin-eight-upper-distinct-solar-term","从英文节气资料区分传统名称和当地实测天气","0-201","calendar","The term is called ~White Dew~.","Here it was ~28°C~ at noon.","节气名称","White Dew","实测温度","28°C","名称不能代替当地测量记录。"],["light:drop","day:thermometer"],'名称和实测');
  install(["english.yilin-eight-upper-distinct-trait-table","对照英文人物资料表分清外貌、性格与两人共有的特点","0-202","profile","Both are ~tall~.","Only Jo is ~shy~.","共同外貌","tall","Jo 的性格","shy","both 和 only 限定不同人物范围。"],["day:tallPair","day:nervous"],'共同和独有');
  install(["english.yilin-eight-upper-distinct-weather-core","在英文四季片段中找出主语、动词和后续成分","0-203","nature","~Leaves~ turn yellow.","Snow ~covers~ the hill.","前句主语","leaves","后句动词","covers","逐句找动作或变化及其主体。"],["day:yellowLeaf","snow:mountain"],'主语与动作');
  install(["english.distinguish-signal-stopped-from-object-orbit-ended-in-an-english-record","从英文时间记录分清信号中止和物体任务结束","0-205","clock","The signal stopped at ~8:10~.","The mission ended at ~8:40~.","信号停止","8:10","任务结束","8:40","同一物体的两个节点相差三十分钟。"],["light:#8.10","light:#8.40"],'信号和任务');
  install(["english.fl54-nine-correct-a-claim-about-a-school-programme","核对英文报道中活动的参加范围和目的","0-206","field","~All Grade 7 pupils~ joined.","Their aim was to ~clean the park~.","参加范围","Grade 7","目的","clean the park","all 的范围由后面的群体名限制。"],["books:class","park:bin"],'参加者与目的');
  install(["english.fltrp-nine-upper-distinct-archaeology-opening","从英文考古演讲开场核对讲者身份与遗址位置","0-207","field","I am an ~archaeologist~.","The site is ~near a lake~.","讲者身份","archaeologist","遗址位置","near a lake","先判断问题问人还是问地点。"],["day:lens","lake:stone"],'身份和位置');
  install(["english.fltrp-nine-upper-distinct-plastic-fate","从英文塑料去向说明区分眼前消失与长期存在","0-209","nature","The bag ~left our sight~.","Plastic can ~remain for years~.","眼前变化","out of sight","长期情况","may remain","看不见与不存在是不同判断。"],["day:bag","day:question"],'看不见和消失');
  install(["english.fltrp-nine-upper-distinct-research-persistence","在英语科研人物报道中分辨失败次数与后来取得的进展","0-211","count","~Six attempts~ failed.","Then the team ~found a pattern~.","失败次数","six","后来进展","found a pattern","找到规律不能写成所有研究已经完成。"],["desk:cross","desk:pattern"],'失败与新发现');
  install(["english.fltrp-wusi-nine-distinct-animal-distance","从英文动物说明中辨认信息传递者、内容和接收者","0-212","animal","~A bird~ gave an alarm call.","~The flock~ heard it.","发送者","one bird","接收者","the flock","it 指报警声，传递两端各有主体。"],["day:bird","day:bird*3"],'发送和接收');
  install(["english.fltrp-wusi-nine-distinct-perfection-claim","从英文建议短文辨认做好事情与必须完美之间的差别","0-213","advice","Try to ~do your best~.","You ~need not be perfect~.","正面建议","do your best","无需做到","be perfect","need not 表示没有这种必要。"],["light:heart","light:star"],'尽力与完美');
  install(["english.fltrp-wusi-nine-distinct-plan-change","在英语工程故事中区分提出方案与改变结果的动词短语","0-214","field","Sam ~came up with~ a plan.","The team ~turned things around~.","提出方案","came up with","扭转局面","turned around","短语动词要按完整语境理解。"],["desk:idea","day:team"],'想法和结果');
  install(["english.fltrp-wusi-nine-distinct-sports-voice","把英文运动员报道中的个人梦想和灵感来源分开","0-215","game","I dream of ~running a marathon~.","My ~coach~ inspired me.","个人梦想","run a marathon","灵感来源","coach","目标和激励来源分别提取。"],["day:run","day:teacher"],'愿望和来源');
  install(["english.lujiao-pep-wusi-nine-whole-distinct-comparison","依据英语绘画评论文字稿区分通常做法与绝对断言","0-216","field","The artist ~usually~ uses ink.","She ~sometimes~ adds colour.","使用墨水","usually","加入颜色","sometimes","通常与偶尔都不能改成毫无例外。"],["desk:ink","desk:colour"],'频率差别');
  install(["english.lujiao-pep-wusi-nine-whole-distinct-genre","从英语曲风介绍提取偏好所指的音乐特点","0-217","music","I like the ~gentle beat~.","My brother loves the ~clear voices~.","I","gentle beat","my brother","clear voices","只按人物说出的音乐特点归类。"],["light:drum","light:mic"],'两种喜好');
  install(["english.lujiao-pep-wusi-nine-whole-distinct-landmarks","从英文导游文字稿中找出建筑名称和命名原因","0-218","travel","This is the ~Moon Hall~.","Its ~round roof~ gave it that name.","建筑名称","Moon Hall","命名依据","round roof","that name 要回指上一句中的建筑名称。"],["day:hall","day:roundRoof"],'建筑与得名');
  install(["english.lujiao-pep-wusi-nine-whole-distinct-news","从英语新闻文字稿里区分任务进展和下一步计划","0-219","field","We ~finished the map~ yesterday.","We ~plan to check~ it tomorrow.","已经完成","map","下一步","check it","明确区分完成动作与计划中的动作。"],["desk:map","desk:lens"],'已做和计划');
  install(["english.lujiao-pep-wusi-nine-whole-distinct-pollution","从英文记录区分污染来源、进入途径和受影响环境","0-220","nature","Waste comes from the ~street~.","It enters the river through ~drains~.","来源","street","进入途径","drains","河流是接收环境，through 引出途径。"],["road:bottle","day:drain"],'废物的路线');
  install(["english.lujiao-pep-wusi-nine-whole-distinct-requests","从英语演出筹备文字稿里提取同学提出的曲目要求","0-221","music","Jo wants ~a short piece~.","Lee asks for ~a lively one~.","Jo 的要求","short","Lee 的要求","lively","one 代替前文提到的曲目。"],["light:clock","light:happy"],'长短与风格');
  install(["english.merge-space-records-that-name-the-same-object-two-ways","按英文全称和别名辨认同一航天对象","0-222","lab","The craft is called ~Blue Star~.","The crew call it ~Blue~ for short.","全称","Blue Star","简称","Blue","for short 提示两个名字指同一示例对象。"],["night:rocket","night:blue"],'全称和简称');
  install(["english.pep-nine-upper-distinct-sports-shared-venue","读英文赛事介绍辨别同一场地与同一时间","0-224","game","Both races use ~the park~.","They start at ~different times~.","场地","same place","时间","different times","共用场地不能推出同时开赛。"],["park:tree","light:clock"],'相同与不同');
  install(["english.read-english-compound-names-alongside-chemical-formulas","在英文资料中把化合物名称与化学式对齐","0-225","lab","Water is ~H₂O~.","Carbon dioxide is ~CO₂~.","water","H₂O","carbon dioxide","CO₂","物质名称和化学式要在同一行对应。"],["light:h2o","light:co2"],'元素及数量');
  install(["english.sh9-better-me-distinguish-an-advice-column-s-start-from-its-later-service-formats","用英语资料区分建议栏目创办和后续服务变化","0-226","calendar","We ~started a column~ in 2016.","We ~added a helpline~ in 2019.","2016","a column","2019","a helpline","创办和后续增加服务分别有时间标记。"],["desk:paper","desk:phone"],'新增的服务');
  install(["english.sh9-leisure-use-a-video-workflow-to-find-a-missing-prerequisite-and-the-right-stage-for-a-revision","按英文信息图区分计划、拍摄、编辑和分享前核对","0-229","club","Plan the shots ~before filming~.","Check the edit ~before sharing~.","拍摄前","plan the shots","分享前","check the edit","两个 before 指向不同的后续动作。"],["desk:camera","desk:film"],'计划与检查');
  install(["english.shanghai-wusi-nine-upper-distinct-action","按英文环保项目简介匹配行动、参与者和直接效果","0-231","field","Pupils ~collected bottles~.","The path was ~cleaner~ afterwards.","学生行动","collected bottles","直接变化","cleaner path","观察变化不能延伸为长期结果。"],["day:bottle","day:bin"],'收集前后');
  install(["english.shanghai-wusi-nine-upper-distinct-landmarks","依据英文介绍区分天然景观和人造地标","0-232","travel","A ~river~ runs through the valley.","A ~bridge~ crosses it.","自然景观","river","人工地标","bridge","it 指河流，桥跨越这条河。"],["day:river","day:bridge"],'自然和人造');
  install(["english.she54-nine-lower-cause-replace","把英语环保段落中的笼统说法换成能核对的原因","0-233","nature","People say it is ~greener~.","The town now uses ~less fuel~.","笼统评价","greener","可核对指标","fuel use","要比较燃料用量，还需相同统计范围。"],["day:leaf","day:fuel"],'评论和指标');
  install(["english.she54-nine-lower-writer-profile","把英文旅行作家的经历与著作放进人物介绍的对应部分","0-234","travel","The writer ~travelled by train~.","Her book describes ~coastal towns~.","本人经历","train journey","著作记载","coastal towns","旅行经历与书中主题分别提取。"],["day:train","desk:book"],'旅程和作品');
  install(["english.yilin-nine-upper-distinct-attempt-and-response","从英语求助记录中分开尝试、反应与新建议","0-235","advice","I ~tried a reminder~. It failed.","My friend suggests ~a checklist~.","已尝试","reminder","新建议","checklist","先核对原尝试及反应，再看新的提议。"],["desk:bell","desk:checklist"],'已试和建议');
  install(["english.yilin-nine-upper-distinct-teen-pressure-example","从英语说明文的例子辨认同伴压力和个人选择","0-236","choice","Others urged me to ~buy it~.","I decided to ~save my money~.","同伴压力","buy it","个人决定","save money","urge 与 decide 的主语不同。"],["desk:store","desk:coin"],'朋友和自己');
  return labs;
})();
