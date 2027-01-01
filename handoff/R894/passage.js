// Listen locally and inspect a quoted clue. Original observations stay fixed
// while exploring alternative times, amounts or messages. No graded events.
const passage894Labs=(()=>{
  const {labs,lab,choose:C,range:R,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,paper,ivory,
    rect:b,dot:d,line:l,path:p,txt:t,place:at,repeat:r,tap,grip}=projectLabKit('reading865 passage894');
  const {prop,back,frame,txt,caption,shape,draw,box,round,kid,clock}=readingArt886;
  const slate='#6d878f',fog='#d6e4e7',night='#223e55',sea='#7abed3',plum='#6b588f',aqua='#e6f4ee';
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
    if(s.length<11||sizeOf(plain(s))*14<=w)return [s];
    const q=s.split(' ');
    if(q.length<2)return [s];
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

  // Signed notes, dates, objects and two-person exchanges are composed
  // locally. Limits below keep each symbol in the same 52-unit square.
  const part=(role,svg)=>'<g data-part="'+role+'">'+svg+'</g>';
  const tag=(s,shade=night,w=46,h=22)=>roundBox(-w/2,-h/2,w,h,shade,shade)+caption(title(0,5,s,w-4,paper,15));
  const pair=(a,c,scale=.63)=>at(-11,1,a,scale)+at(11,2,c,scale);
  const layer=(base,badge,x=13,y=11,scale=.56)=>at(-5,-3,base,.83)+at(x,y,badge,scale);
  const group=(n,shade=teal)=>r(n,i=>at((i-(n-1)*.5)*Math.min(17,39/n),2,kid(i%2?orange:shade),Math.min(.74,1.95/n)));
  const circleWord=(s,shade=blue)=>round(0,0,20,shade)+title(0,6,s,36,paper,18);
  const dayLabel=(word,c=coral)=>box(-22,-17,44,35,paper,5)+b(-22,-17,44,10,c,4)+
    r(2,i=>l(-12+24*i,-21,-12+24*i,-13,ink,3))+caption(title(0,10,word,39,ink,15));
  const dots=(a,n,shade=teal)=>r(n,i=>{
    const x=-18+i%4*12,y=-6+Math.floor(i/4)*13;
    return b(x-5,y-5,10,10,i<a?shade:fog,2)+(i<a?d(x,y,1.8,paper):'');
  });
  const calendar=(n,captionText='')=>roundBox(-24,-20,48,40,paper,slate)+b(-23,-19,46,9,coral,3)+dots(n,7)+
    (captionText?at(0,19,tag(captionText,night,44,15),.81):'');
  const timebar=(count,goal)=>l(-19,0,19,0,slate,4)+l(-19,0,-19+38*count/goal,0,teal,5)+d(-19+38*count/goal,0,4,paper,ink,1.5);
  const points=(n,sym=prop.child)=>r(n,i=>at((i-(n-1)*.5)*15,1,sym,Math.min(.6,1.55/n)));
  const splitBill=(n,unit=true)=>box(-22,-12,44,24,mint,4)+r(2,i=>l(-17+34*i,-7,-17+34*i,7,jade,2))+
    caption(title(0,5,(unit?'$':'')+n,28,ink,15));
  const notes=(lines=3,c=blue)=>box(-18,-21,36,42,paper)+r(lines,i=>l(-12,-12+i*7,i%2?5:10,-12+i*7,c,2.4));
  const face=(eyes,lip,c='#ffd6a4')=>round(0,0,20,c)+draw(eyes,night,2.4)+draw(lip,ink,2.6);
  const runner=kid(orange,'run'),adult=kid(plum),person=kid(),duo=group(2);
  const target=round(0,0,19,coral)+round(0,0,13,paper)+d(0,0,6,coral)+arrow(-16,-19,-1,-1,night,2.4);
  const timepiece=(mins,unit='m')=>round(0,0,20,ivory)+r(12,i=>at(0,0,l(0,-16,0,-19,ink,1.5),1,30*i))+
    b(-4,-24,8,5,slate,2,ink)+caption(title(0,5,mins+unit,30,ink,14));
  const earlier=draw('M-20-11V11M-14 0H20M-2-9L-14 0L-2 9',jade,3);
  const later=draw('M20-11V11M14 0H-20M2-9L14 0L2 9',coral,3);
  const eye=shape('M-23 0Q0-25 23 0Q0 25-23 0Z',paper)+round(0,0,10,blue)+d(0,0,4,ink)+d(3,-3,1.5,paper);
  const question=round(0,0,19,ivory)+t(0,7,'?',night,22);
  const clue=round(-4,-4,14,sky)+draw('M7 7L20 20',ink,6);
  const sound=shape('M-23-6H-13L-2-17V17L-13 6H-23Z',night);
  const pin=shape('M0 23Q-28-7-11-18Q0-26 11-18Q28-7 0 23Z',orange)+round(0,-8,8,ivory);
  const timer=n=>at(0,0,timepiece(n),1);
  const calendarTime=n=>calendar(n,n+' days');
  const list=notes(4)+r(4,i=>d(12,-12+i*7,1.6,coral));
  const tail=c=>draw('M5 10Q24 14 20-9',ink,7)+draw('M5 10Q24 14 20-9',c,4.5)+
    shape('M-17 19Q-20-2-8-4Q9-4 8 19Z','#a8633d')+shape('M-20-10L-20-23L-10-16H-1L9-23L7-8Q3 1-6 0Q-18 0-20-10Z','#aa7545')+d(-12,-9,2,night)+d(0,-9,2,night);
  const table=box(-20,-4,40,8,'#c39364')+draw('M-17 4V18M17 4V18',night,4)+at(0,-13,prop.bowl,.58);
  const noteLabel=(word)=>notes(4)+at(5,11,tag(word,night,40,15),.9);
  const gift=box(-20,-6,40,26,coral,2)+box(-22,-10,44,9,orange)+b(-4,-9,8,28,gold,1)+
    draw('M0-12Q-16-27-17-16Q-14-7 0-12Q14-26 16-18Q17-10 0-12',ochre,3);
  const lunch=box(-20,-13,40,28,teal,6)+b(-20,-8,40,5,mint,2,ink)+b(-5,-8,10,11,paper,1,ink);
  const station=s=>l(0,-10,0,22,slate,5)+at(0,-7,tag(s,blue,48,22));
  const timeline=(n,col=jade)=>at(0,13,timebar(n,100))+at(0,-7,tag(n+'%',col,44,19));
  const actions={
    eye,clue,table,food:table,lunchBox:lunch,runner,gift,list,group:group(3),trio:group(3),pair:duo,alone:person,
    student:kid(teal,'wave'),standing:person,visitor:kid(orange),parents:pair(kid(blue),kid(orange)),uncle:kid(plum,'wave'),
    coach:layer(kid(blue),prop.watch),brother:kid(orange,'wave'),buyer:layer(person,prop.money),pilot:layer(kid(blue),prop.plane),
    nurse:layer(kid(paper),prop.heart),artist:layer(kid(plum),prop.brush),cook:layer(kid(paper),prop.bowl),
    member:layer(person,prop.identity),dancer:at(0,0,kid(blue,'run'),.94,15),practice:layer(runner,prop.loop),
    worried:face('M-12-8L-6-4M6-4L12-8','M-9 10Q0 1 9 10'),
    eager:face('M-13-3Q-8-12-4-3M4-3Q9-12 13-3','M-10 6Q0 18 10 6'),
    reluctant:face('M-12-5H-5M5-6H12','M-6 9L8 6'),
    lonely:at(0,2,kid(slate),.83)+d(-20,-9,2,slate)+d(19,-9,2,slate),
    kind:layer(person,prop.heart),worse:layer(prop.sad,at(0,0,prop.arrow,1,90)),
    thanks:at(-9,1,prop.palm,.71,15)+at(11,-5,prop.heart,.67),
    hand:prop.palm,handBack:prop.palm+at(0,-17,prop.arrow,.72,180),
    quote:roundBox(-23,-14,46,28,paper,slate)+t(0,12,'“ ”',blue,28),
    invite:layer(prop.letter,prop.heart),help:layer(prop.palm,question),think:layer(prop.cloud,prop.idea),
    maybe:question,missing:layer(eye,question),wish:layer(prop.cloud,prop.heart),memory:layer(prop.idea,prop.loop),
    focusLost:layer(eye,prop.no),next:later,past:earlier,early:layer(prop.watch,earlier),late:layer(prop.watch,later),
    age10:circleWord('10'),pct60:timeline(60),pct35:timeline(35,plum),date3:dayLabel('3'),days3:calendarTime(3),
    days5:calendarTime(5),days6:calendarTime(6),tomorrow:layer(dayLabel('+1'),prop.arrow),today:dayLabel('Now',jade),
    week:calendar(7),month:dayLabel('1 mo'),rare:calendar(1),never:calendar(0),often:calendar(5),calendar:calendar(0),
    once:circleWord('1'),twice:circleWord('×2'),times10:circleWord('×10'),twoHours:timepiece(2,'h'),hour:timepiece(1,'h'),
    timer10:timer(10),timer2:timer(2),alarm:prop.clock+draw('M-22-13L-13-22M13-22L22-13',coral,4),
    breakTime:layer(prop.watch,prop.bell),free:layer(calendar(0),prop.ok),
    score8:dots(8,8),coin20:splitBill(20,false),coin100:splitBill(100,false),save5:layer(splitBill(5),target),
    exact:dots(5,5)+at(14,9,prop.ok,.6),gap1:dots(4,5)+at(14,9,prop.minus,.6),
    challenge:target,effort:layer(target,prop.loop),or:circleWord('or',plum),test:layer(notes(3),prop.ok),
    snowflake:r(3,i=>at(0,0,draw('M0-20V20M-5-16L0-10L5-16M-5 16L0 10L5 16',blue,2.8),1,i*60)),
    cold:box(-5,-21,10,34,paper,4)+b(-2,-4,4,17,blue,2)+round(0,13,8,blue),
    dawnSun:p('M-20 9A20 20 0 0 1 20 9Z',gold)+l(-23,9,23,9,ochre,3)+l(-15,16,12,16,orange,3),
    yellow:round(0,0,17,gold),blueBoat:prop.boat,blueTop:prop.shirt,blueClock:prop.clock.replaceAll('#fff',sky),
    redCoat:prop.coat.replaceAll('#79bb65',coral),blackCoat:prop.coat.replaceAll('#79bb65',night),
    greenMitts:pair(prop.glove,prop.glove).replaceAll('#e35244',jade).replaceAll('#f5a8aa',teal),
    greenScarf:prop.scarf.replaceAll('#e35244',jade).replaceAll('#df7149',teal),
    whiteTail:tail(paper),blackTail:tail(night),darkBox:box(-20,-16,40,32,night)+l(-18,-8,18,-8,slate,3),
    ear:draw('M-15 0Q-20-21 1-20Q21-20 11 1L6 14Q0 22-8 14V10M-9-4Q-6-14 2-8Q9-2 1 4',ochre,4),
    foot:shape('M-14-20H0V0L19 9Q25 18 16 18H-15Z','#f4ad73'),
    knee:draw('M-21-16L4-1L10 20',ink,13)+draw('M-21-16L4-1L10 20','#f4ad73',9)+round(4,-1,6,coral),
    point:at(0,0,prop.palm,.8,-90),loud:sound+draw('M4-7Q10 0 4 7M11-14Q23 0 11 14',blue,3),
    quiet:sound+draw('M5-8L19 8M5 8L19-8',coral,3),
    hat:prop.cap,jacket:prop.coat,heavy:layer(prop.box,at(0,0,prop.arrow,1,90)),workBag:prop.bag,
    bookFair:layer(prop.store,prop.book),poem:notes(4,plum),page:notes(5),news:noteLabel('News'),
    sportNews:layer(notes(4),prop.ball),bookmark:layer(prop.book,prop.cut),cards:at(-6,-4,notes(2),.86,-12)+at(7,3,notes(2),.85,10),
    paragraph:box(-18,-21,36,42,paper)+b(-14,-16,28,12,mint,2)+r(2,i=>l(-10,-12+5*i,9,-12+5*i,jade,1.7)),
    suggest:tag('suggest',plum),ing:tag('-ing',jade),toInf:tag('to + v',blue),
    lines:notes(2),title:notes(1),meaning:layer(prop.dictionary,question),post:layer(prop.laptop,prop.pen),
    stock:at(-10,-9,prop.box,.52)+at(10,-9,prop.box,.52)+at(0,11,prop.box,.52),
    nameTag:layer(prop.paper,prop.pen),unlit:round(0,-4,15,slate)+b(-7,9,14,9,night,4),
    card:prop.letter,paint:prop.colour
  };

  const flags=draw('M-16 22V-22',ink,3)+shape('M-14-21Q-6-26 2-19L19-20V-2Q10 7-14-1Z',orange);
  const reeds=r(5,i=>at(-17+8*i,4,draw('M0 16V-13',jade,2.4)+b(-2,-25,5,15,ochre,2),.9,(i-2)*9));
  const tiles=(rows,cols)=>r(rows,i=>r(cols,j=>b(-21+j*42/cols,-17+i*34/rows,40/cols,32/rows,i===j?teal:sky,2)));
  const typeLine=(word,col)=>roundBox(-22,-12,44,24,col,col)+caption(title(0,5,word,42,paper,14));
  const finishFlag=(word,col)=>at(0,-4,flags,.81)+at(0,12,typeLine(word,col),.8);
  const signs=draw('M0-22V22',ink,3)+shape('M-20-16H10L22-8L10 0H-20Z',gold)+shape('M21 3H-10L-21 10L-10 17H21Z',orange);
  const weave=r(6,i=>b(-18+6*i,-19,5,39,i%2?ochre:teal,1))+
    r(5,i=>r(3,j=>b(-19+j*12+6*(i%2),-15+i*7,10,5,gold,1)));
  const fence=r(4,i=>b(-20+11*i,-18,7,36,'#d8a469',3,ink,1.6))+
    r(2,i=>b(-23,-11+16*i,46,6,'#bb763f',1,ink));
  const speaker=(word,shade)=>{
    const c=shade||(word==='Jo'||word==='Kim'||word==='May'||word==='Mia'||word==='Sue'?plum:word==='Ben'||word==='Bo'||word==='Ken'?blue:jade);
    return at(0,-3,kid(c),.74)+at(0,14,tag(word,c,43,17));
  };
  const device=box(-23,-17,46,32,night,3)+draw('M-10 20H10M0 16V20',ink,3);
  const burr=round(0,0,11,'#7f9936')+r(11,i=>at(0,0,draw('M0-10V-19L3-17',jade,2.2),1,i*360/11));
  const vase=shape('M-10-20H10Q3-8 14 0Q20 10 11 19H-11Q-21 6-11-4L-7-9Z',blue)+draw('M-13 4H14M-12 13H11',sky,2.4);
  const alarmRing=draw('M-19-7Q-18-15-9-19M19-7Q18-15 9-19',coral,2.5);
  const birdhouse=box(-16,-8,32,27,'#d39560')+shape('M-22-8L0-24L22-8Z',orange)+d(0,0,7,night)+l(-8,11,8,11,gold,3);
  Object.assign(actions,{
    airCar:at(0,0,prop.car,.77)+draw('M-8 0L-24-10L-14 6M8 0L24-10L14 6',blue,3),
    alerts:at(0,1,prop.bell,.77)+alarmRing,assign:layer(list,person),backRow:at(0,7,group(3))+r(3,i=>d(-13+i*13,-17,4,slate)),
    bank:layer(prop.museum,prop.coin),blankScreen:device,bottle:shape('M-7-21H7V-11L13-4V20H-13V-4L-7-11Z',sky)+l(-7,-20,7,-20,jade,4),
    burr,care:layer(prop.tree,prop.heart),clip:draw('M-11 10V-8C-10-21 10-22 10-8V11C9 24-5 22-5 12V-7C-4-14 4-12 4-6V8',plum,3),
    cord:draw('M-8-21C-24-10 12 9-4 20M-1-21C-13-6 19 6 4 20M7-21C-4-6 26 4 13 20',ink,2.6),
    court:box(-22,-15,44,30,teal)+draw('M0-15V15M-22-8H22M-22 8H22',paper,2.2),
    cups:r(3,i=>at(-12+i*12,8-(i%2)*14,prop.cup,.58)),direction:signs,down:at(0,0,prop.arrow,1,90),
    empty:round(0,0,17,paper)+t(0,6,'0',ink,16),feather:shape('M-17 14Q-14-22 19-19Q17 9-17 14Z',sky)+l(-22,20,10,-11,teal,3),
    fence,game:box(-22,-12,44,25,slate,9)+draw('M-15 0H-5M-10-5V5',paper,3)+d(9,4,3,gold)+d(14,-3,3,orange),
    highShelf:draw('M-21 21V-5H21V21',ink,3)+at(0,-14,prop.book,.48),
    hotel:box(-18,-19,36,31,sky)+tiles(2,3)+draw('M-19 19Q-13 14-7 19Q-1 23 5 19Q11 14 18 19',blue,3),
    lid:round(0,0,19,gold)+round(0,0,14,orange)+d(0,-1,6,ivory),
    litter:at(-10,-3,prop.paper,.55,-37)+at(11,7,prop.cup,.6,40),
    lock:box(-16,-4,32,24,gold)+draw('M-11-4V-10Q0-27 11-10V-4',ink,4)+d(0,6,3,ink),
    meetFlag:flags,nestBox:birdhouse,newYear:at(0,8,prop.lantern,.72)+r(7,i=>at(10,-12,l(0,-5,0,-11,orange,2),1,i*50)),
    noCake:layer(prop.cake,prop.no),northPark:station('North Park'),parkSt:station('Park St.'),
    office:layer(prop.school,prop.laptop),outside:layer(prop.tree,prop.sun),
    oven:box(-22,-17,44,35,sky)+b(-18,-6,36,19,night,2)+r(3,i=>d(-12+12*i,-12,3,orange))+l(-11,6,11,6,gold,3),
    overlap:duo+at(-7,-12,prop.talk,.59)+at(6,-17,prop.talk,.52),
    pairedTalk:at(-15,6,person,.59)+at(15,6,adult,.59)+at(-12,-16,prop.talk,.44)+arrow(-1,-16,12,-16,teal,2),
    phoneAway:at(0,-10,prop.phone,.61)+at(0,9,prop.bag,.77),
    pieces:shape('M-19-18L-2-8L-17 0Z',sky)+shape('M3 1L10-19L21-3Z',sky)+shape('M-7 7L15 5L-1 20Z',sea),
    pinNow:pin,planting:layer(prop.tree,prop.tool),potato:at(0,0,round(0,0,17,'#cc9d64'),1,23)+d(-5,4,2,ochre)+d(8,-6,2,ochre),
    power:shape('M-4-22H15L4-4H15L-10 23L-5 4H-17Z',gold),redBeans:r(5,i=>at(i%3*13-13,i<3?-7:9,prop.bean.replaceAll('#79bb65',coral),.36)),
    reeds,room:prop.desk,room2:layer(prop.door,circleWord('2')),sameJob:layer(duo,list),schedule:box(-23,-20,46,40,paper)+tiles(3,4),
    sheep:draw('M-11 8V20M9 8V20',night,4)+r(6,i=>at(0,0,d(0,-9,10,paper,slate),1,60*i))+
      d(0,0,12,paper)+round(13,1,9,night)+d(16,-2,2,paper),
    shield:shape('M0-22L18-14V5L0 22L-18 5V-14Z',jade)+draw('M-9-3L-3 5L10-7',paper,3),
    skyPin:layer(prop.cloud,pin),slow:draw('M-14 0H8L3-5M8 0L3 5',jade,4)+r(3,i=>d(-19+i*13,13,2,ochre)),
    smallBall:at(0,0,prop.ball,.72),square:box(-22,-19,44,38,'#d8c5a9')+r(3,i=>l(-20,-9+i*10,20,-9+i*10,paper,2)),
    start:finishFlag('start',jade),station:signs,tile:shape('M-19-15L14-21L19 10L-15 16Z',orange)+l(-17,7,17,1,coral,2),
    travel:layer(prop.bag,prop.plane),vase,weave
  });
  const weekdays=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
  const symbol=key=>{
    if(key[0]==='@')return speaker(key.slice(1));
    if(key[0]==='%')return dayLabel(weekdays[+key.slice(1)-1]);
    if(key[0]==='$')return splitBill(+key.slice(1));
    if(key[0]==='#')return clock(...key.slice(1).split('.').map(Number));
    if(key.includes('*')){
      const [name,n]=key.split('*');
      return points(+n,symbol(name));
    }
    const glyph=actions[key]||prop[key];
    if(!glyph)throw Error('Not illustrated: '+key);
    if(['crowd','class','family','team','digits','town'].includes(key))return at(0,0,glyph,.52);
    return glyph;
  };
  const locations={...back,dawn:back.dusk,field:back.park,meal:back.desk};
  const scene=(raw,zoom=false)=>{
    const [where,list]=raw.includes(':')?raw.split(':'):['cool',raw];
    if(!locations[where])throw Error('Unknown place '+where);
    const items=list.split('+'),focused=Math.max(0,items.findIndex(k=>k.startsWith('!')));
    const render=id=>symbol(id.replace('!',''));
    const composed=items.map((item,i)=>{
      const s=items.length===1?1.25:items.length===2?.9:.605;
      return at((i-(items.length-1)/2)*(96/items.length),2,render(item),s);
    }).join('');
    if(!zoom)return locations[where]+composed;
    const item=render(items[focused]);
    return locations[where]+at(-10,3,item,1.21)+
      d(-10,1,32,'none',paper,5)+d(-10,1,32,'none',ochre,2.3)+l(13,23,34,31,ink,6)+
      at(33,-18,layer(prop.paper,clue),.53);
  };

  // The two spoken lines and their positions are retained verbatim.
  // Playing another line does not alter the learner's chosen evidence.
  function replay(entry,notes,dictation,wide){
    const run=entry.run;
    entry.run=(root,result)=>{
      run(root,result);
      const panel=root.querySelector('.passage894'),stage=panel.querySelector('.project-stage');
      const tools=document.createElement('div'),status=document.createElement('span');
      tools.className='transcript-tools';status.setAttribute('role','status');
      const lineName=i=>dictation?'第'+(i+1)+'句':i?'下句':'上句';
      const button=(label,fn)=>{
        const el=document.createElement('button');
        el.type='button';el.textContent=label;el.addEventListener('click',fn);tools.append(el);
        return el;
      };
      const slow=button('慢速',()=>{
        const was=slow.getAttribute('aria-pressed')==='true';
        slow.setAttribute('aria-pressed',String(!was));
        status.textContent=was?'下次按常速读。':'下次慢速读。';
      });
      const cover=button('遮住原文',()=>{
        const closed=panel.classList.contains('hide-lines');
        if(!closed&&check.getAttribute('aria-expanded')==='true')check.click();
        mask(!closed);
        status.textContent=closed?'已显示原句。':'先对照画面听，再显示原文。';
      });
      const mask=on=>{
        panel.classList.toggle('hide-lines',on);cover.setAttribute('aria-pressed',String(on));
        cover.textContent=on?'显示原文':'遮住原文';
      };
      const check=panel.querySelector('.project-check');
      check.addEventListener('click',()=>mask(false));
      slow.setAttribute('aria-pressed','false');mask(false);
      let reading=null,observer=null;
      const halt=(cancel=false)=>{
        const active=reading;reading=null;delete panel.dataset.hearing;
        observer?.disconnect();observer=null;
        if(active&&cancel)window.speechSynthesis?.cancel?.();
      };
      function listen(i,both=false){
        halt(true);
        try{
          const synth=window.speechSynthesis;
          const voices=synth?.getVoices()?.filter(v=>v.localService===true&&/^en(?:[-_]|$)/i.test(v.lang))||[];
          const voice=voices.find(v=>/^en[-_]US/i.test(v.lang))||voices[0];
          if(!voice||!window.SpeechSynthesisUtterance)throw Error('Offline voice unavailable');
          const speaking=new window.SpeechSynthesisUtterance(plain(notes[i]));
          speaking.voice=voice;speaking.lang=voice.lang;
          speaking.rate=slow.getAttribute('aria-pressed')==='true'?.74:1;
          speaking.onend=()=>{
            if(reading!==speaking)return;
            halt();
            if(both&&panel.isConnected&&!document.hidden)listen(1);
            else status.textContent=lineName(i)+'已读完。';
          };
          speaking.onerror=()=>{
            if(reading!==speaking)return;
            halt();mask(false);status.textContent='本机朗读失败，可看文字核对。';
          };
          reading=speaking;panel.dataset.hearing=String(i);
          status.textContent='本机朗读'+lineName(i)+(speaking.rate===1?' · 常速':' · 慢速');
          observer=new MutationObserver(()=>{if(!panel.isConnected)halt(true)});
          observer.observe(document.body,{childList:true,subtree:true});
          synth.speak(speaking);
        }catch{
          halt();mask(false);
          status.textContent='没有可用的本机英语语音。请看文字，或安装离线语音后重试。';
        }
      }
      const a=button(dictation?'读第一句':'读上句',()=>listen(0));
      const z=button(dictation?'读第二句':'读下句',()=>listen(1));
      tools.prepend(a,z);
      button('连读两句',()=>listen(0,true));
      button('停止朗读',()=>{halt(true);status.textContent='已停止朗读。'});
      status.textContent='只用本机英语语音，听读和试改都不计分。';
      tools.append(status);stage.after(tools);
      // Zoom the live stage rather than cloning the chart. The stage
      // retains its full scaled width for projectLabKit pointer math.
      if(!wide){
        const viewport=document.createElement('div'),cue=document.createElement('p');
        viewport.className='passage-viewport';cue.className='passage-cue';cue.hidden=true;
        stage.before(cue,viewport);viewport.append(stage);
        let active=false;
        const sync=()=>{
          if(!active)return;
          const row=panel.querySelector('.project-row .project-choices');
          const chosen=Array.from(row.children).findIndex(b=>b.getAttribute('aria-pressed')==='true');
          if(chosen<0)return;
          const label=panel.classList.contains('hide-lines')?'先听原句':plain(notes[chosen]);
          cue.textContent=lineName(chosen)+' · '+label;
        };
        const enlarge=button('放大图示',()=>{
          active=!active;
          viewport.classList.toggle('enlarged',active);cue.hidden=!active;
          enlarge.setAttribute('aria-pressed',String(active));
          enlarge.textContent=active?'显示全图':'放大图示';
          sync();
        });
        enlarge.setAttribute('aria-pressed','false');tools.classList.add('has-zoom');tools.append(status);
        panel.addEventListener('click',sync);panel.addEventListener('input',sync);
        panel.addEventListener('keydown',e=>{if(e.key==='Escape'&&active)enlarge.click()});
        check.addEventListener('click',()=>{if(active)enlarge.click()});
      }

      panel.addEventListener('click',e=>{
        if(e.target.closest('.transcript-tools'))return;
        const hit=e.target.closest('[data-tap="0"]');
        if(hit&&e.isTrusted)listen(Number(hit.dataset.value));
        else if(reading){halt(true);status.textContent='已停止朗读。'}
      });
      panel.addEventListener('input',()=>{if(reading){halt(true);status.textContent='已停止朗读。'}});
    };
  }

  // Keep original examples separate from the hypothetical question.
  // An experiment changes the right-hand diagram and the explanation,
  // never the source, which evidence is relevant, or the draft key.
  const numberWord=n=>['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen'][n];
  const dayWord=n=>['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'][n-1];
  const weekdayTrial=(original,earlier)=>['改约在周几',1,7,original,'',1,'weekday',original,v=>
    'Let’s meet on '+dayWord(v)+'. '+(v===earlier?'这一天原先被婉拒，改约时要再征得同意。':'改约要看最后确认的星期。')];
  const priceTrial=(price,amount)=>['假设递出',price,15,amount,'美元',1,'money',price,v=>
    'I pay '+numberWord(v)+' dollars. '+v+' − '+price+' = '+(v-price)+'。支付 '+v+' 美元，找回 '+(v-price)+' 美元。'];
  const experiments={
    '5-0':weekdayTrial(7,5),
    '5-16':weekdayTrial(2,1),
    '5-23':priceTrial(6,10),
    '5-28':['假设树有',1,6,3,'棵',1,'trees',2,v=>
      'There '+(v===1?'is one tree':'are '+numberWord(v)+' trees')+' by the lake. 树在岸边，船仍是两只。'],
    '5-31':['假设 Ken 在',7,12,9,'点',1,'clock',10,v=>
      'Ken reads a poem at '+numberWord(v)+'. '+(v===10?'与 Mia 的时间相同，仍须区分是谁表演。':'只移动 Ken 的节目，Mia 仍在十点讲话。')],
    '5-32':['假设停留',1,7,5,'天',1,'days',2,v=>
      'We stayed there for '+numberWord(v)+(v===1?' day.':' days.')+' 赶路仍用 two hours。天和小时在这里分别对应停留与赶路。'],
    '5-36':priceTrial(5,10),
    '5-52':['假设改订',5,12,8,'点',1,'clock',8,v=>
      'The bus is booked for '+numberWord(v)+'. booked for 后换成预订时刻，兴奋是感受。'],
    '5-55':['假设离开',1,7,6,'天',1,'duration',3,v=>
      'We’ll be away for '+numberWord(v)+(v===1?' day.':' days.')+' 出发日期还是 the third，for 后说明持续多久。'],
    '5-77':['假设每月还',10,50,20,'',10,'balance',100,v=>
      'Return '+v+' each month. 在总额 100、没有其他增减的例子中，最后一次还 '+(100%v||v)+'，共需 '+Math.ceil(100/v)+' 次。'],
    '5-80':['假设余款',0,8,4,'美元',1,'goal',5,v=>
      'I have '+numberWord(v)+' dollar'+(v===1?'':'s')+' left. '+(v===5?'刚好达到目标。':v>5?'超过目标 '+(v-5)+' 美元。':'还差 '+(5-v)+' 美元。')],
    '5-98':['假设更正为',1,12,6,'点',1,'clock',5,v=>
      'Sorry, I mean '+numberWord(v)+'. '+(v===5?'两次时刻相同，属于重申，不能说明时间有变。':'用更正后的 '+v+' 点替换最初的五点。')],
    '5-99':['假设使用两种语言',0,100,60,'%',5,'percent',35,v=>
      v+' percent use two languages. 35% 说的是另一项经历，两项可能重叠，不能当成互补部分。'],
    '12-6':['假设第二次想起',0,10,8,'个',1,'recall',4,v=>
      v===4?'Recall stayed the same. 与原来一样，不能说提高了。':v>4?'Recall rose by '+numberWord(v-4)+'. 提高量等于两次之差。':'Recall fell by '+numberWord(4-v)+'. 第二次比第一次少。'],
    '12-29':['假设实际用时',5,60,60,'分钟',5,'game',10,v=>
      'It took '+v+' minutes. '+(v===10?'正好用满十分钟。':v>10?'超过计划 '+(v-10)+' 分钟。':'比计划少 '+(10-v)+' 分钟。')],
    '12-53':['假设试讲',60,210,150,'秒',15,'speech',120,v=>
      'The talk lasts '+v+' seconds. 两分钟是 120 秒，'+(v>120?'还需至少缩短 '+(v-120)+' 秒。':v===120?'恰好合适。':'已在时限内。')+'原记录没给实测时长。'],
    '12-54':['假设现在改到',7,12,12,'点',1,'clock',9,v=>
      'Now Jo is free at '+(v===12?'noon':numberWord(v))+'. '+(v===9?'与原来时间相同。':'used to 后的九点是过去的情况。')],
    '12-67':['假设完成于',1,7,4,'点',1,'clock',4,v=>
      'I finish at '+numberWord(v)+'. 在同一下午，'+(v<=4?'符合 by four 的期限。':'已经超过四点。')+'then 仍把玩放在完成之后。'],
    '12-69':['假设活动在周几',1,7,2,'',1,'weekday',5,v=>
      'The group meets on '+dayWord(v)+'. '+(v===5?'这次日期与空闲时间相合。':'没有落在唯一空闲的周五。')]
  };

  // A miniature rehearsal belongs to one lesson only. It previews what
  // the currently chosen wording would put on the page. It neither
  // changes the source nor assumes the events really happened.
  const iconAt=(x,y,name,s=.7,rot=0)=>at(x,y,symbol(name),s,rot);
  const meter=(a,z,t)=>a+(z-a)*t;
  const sweep=(x,y,u,v,t,c=teal)=>l(x,y,u,v,fog,3)+l(x,y,meter(x,u,t),meter(y,v,t),c,3)+d(meter(x,u,t),meter(y,v,t),3.5,ink);
  const toolAt=(a,b,x,y,name,t,s=.65)=>iconAt(meter(a,x,t),meter(b,y,t),name,s);
  const bookGrid=()=>b(-46,-20,92,47,'#d0ae82',4,ink,1.4)+r(10,i=>b(-42+8.5*i,-16+i%3,7.5,38-i%3,[plum,jade,blue,orange][i%4],1.5,paper,.7));
  const stack=(name,z=0)=>r(3,i=>iconAt(-31+31*i,5-z*i,name,.55));
  const route=()=>box(-47,-27,94,54,paper,4)+draw('M-40 12L-16-10L5 6L37-12',teal,4)+
    r(4,i=>d([-40,-16,5,37][i],[12,-10,6,-12][i],3.8,paper,ink,1.5));
  const waves=(t,on)=>r(3,i=>at(-6+8*i,2,draw('M0-14Q10 0 0 14',teal,2),Math.max(.04,(on?t:1-t)*.92)));
  const sceneMap={
    // 5 · Listen and compare actions, referents and roles.
    '5-3':['答复','把孤单的感受接到一起参加活动的建议上。','复述感受还没有给出建议。',(t,ok)=>
      back.park+iconAt(25,4,'trio',.96)+toolAt(-36,6,ok?1:-23,5,'child',t,.74)+(ok?'':iconAt(-21,-21,'sad',.48))],
    '5-6':['早餐桌','桌上摆的是 rice。','想要 bread 不能证明桌上已经有面包。',(t,ok)=>
      back.room+b(-47,9,94,18,'#c9936a',5,ink)+toolAt(-34,-17,1,-1,ok?'rice':'bread',t,.83)],
    '5-10':['找替代','把瓶盖当作故事里代替车轮的圆片。','wheel 指原本缺少的那个部件。',(t,ok)=>
      back.desk+b(-37,-8,55,20,blue,5,ink)+b(-19,-19,29,13,sky,5,ink)+round(-23,13,9,slate)+
      d(6,13,9,paper,slate,1.5)+toolAt(34,-12,6,13,ok?'lid':'wheel',t,.42)],
    '5-12':['试上色','blue 跟 boat 搭配。','yellow 是给太阳的颜色。',(t,ok)=>{
      const c=ok?blue:gold;
      return back.cool+b(-50,13,100,23,sea,5)+d(32,-21,10,gold)+
        shape('M-37 3H30L17 19H-19Z',paper)+p('M-36 4H'+(-36+65*t)+'L'+(-19+36*t)+' 18H-19Z',c)+
        draw('M-3 3V-25L11-6H-3',ink,2)+iconAt(-33+60*t,-5,'brush',.59,-20);
    }],
    '5-19':['购物篮','顾客说想买围巾。','两件都是绿色，手套是店员补充的选择。',(t,ok)=>
      back.desk+iconAt(20,14,'basket',.98)+toolAt(-27,-9,22,2,ok?'greenScarf':'greenMitts',t,.72)],
    '5-21':['指地点','舞蹈地点是银行旁的广场。','bank 只帮助定位广场。',(t,ok)=>
      back.day+iconAt(-23,10,'square',1.03)+iconAt(26,3,'bank',.9)+toolAt(2,-21,ok?-23:25,2,'pinNow',t,.58)],
    '5-27':['送餐','给 May 的是汤。','fish 属于 Tim 的那份。',(t,ok)=>
      back.room+iconAt(-27,-12,'@Tim',.68)+iconAt(27,-12,'@May',.68)+b(-47,7,94,22,'#c79460',6)+
      toolAt(-31,18,24,15,ok?'soup':'fish',t,.67)],
    '5-43':['下车站','从 North Park 出发，在 Park Street 下车。','把出发站当成了下车站。',(t,ok)=>
      back.cool+iconAt(-25,-10,'northPark',.9)+iconAt(25,-10,'parkSt',.9)+draw('M-40 21H40M-40 26H40',ink,1.7)+
      toolAt(-29,13,ok?27:-14,13,'train',t,.63)],
    '5-49':['找猫','white 修饰 tail。','black 修饰 box。给尾巴换色就改了原话。',(t,ok)=>
      back.room+iconAt(-23,8,'darkBox',1.03)+toolAt(-20,-5,24,6,ok?'whiteTail':'blackTail',t,.99)],
    '5-53':['共同点','两人都做了灯笼。','蛋糕只出现在第一人的作品里。',(t,ok)=>
      back.desk+iconAt(-24,-11,'child',.8)+iconAt(24,-11,'boy',.8)+
      toolAt(-24,15,-5,15,ok?'lantern':'cake',t,.68)+(ok?toolAt(24,15,6,15,'lantern',t,.68):iconAt(24,15,'noCake',.64))],
    '5-56':['换乘','先乘火车，再换乘公交。','只保留公交会漏掉第一段。',(t,ok)=>{
      const train=ok&&t<.5;
      return back.road+l(-39,20,39,20,slate,3)+r(3,i=>d(-39+39*i,20,4,paper,night,1.5))+
        iconAt(0,-17,'station',.6)+iconAt((ok?78*t-39:38*t),5,train?'train':'bus',.59);
    }],
    '5-64':['帮助方向','Lee 把数学方面的帮助给 Kim。','Kim 向 Lee 致谢，不能把帮助方向反过来。',(t,ok)=>
      back.room+iconAt(-27,-8,'@Lee',.84)+iconAt(27,-8,'@Kim',.84)+arrow(ok?-30:30,20,ok?30:-30,20,teal,2.8)+
      toolAt(ok?-28:28,18,ok?28:-28,18,'digits',t,.61)],
    '5-75':['可选范围','最后的问题在茶和果汁之间二选一。','把牛奶也列入，会把库存当成可选项。',(t,ok)=>
      back.desk+roundBox(-47,-24,94-(ok?31*t:0),48,'#cff1e9',jade,2.5)+
      r(3,i=>iconAt(-31+31*i,0,['tea','juice','milk'][i],.54+t*(ok&&i===2?-.16:.1)))],
    '5-90':['手工动作','篮子用交织的纸条表示。','折纸对应小鸟。两种动作不同。',(t,ok)=>
      back.desk+(ok?r(5,i=>b(-35+8*i,-20,6,40,teal,1))+r(5,i=>b(-36,-19+8*i,39*t,5,gold,1))+iconAt(27,5,'basket',.77):
        at(-24,1,shape('M-18-19L18-19L18 18H'+(-18+34*t)+'Z',paper),1,30*t)+iconAt(26,3,'bird',.78))],
    '5-94':['瓶子的去向','完整的瓶子成了花瓶。','打碎是提问中的猜测。',(t,ok)=>
      back.desk+(ok?toolAt(28,-20,0,-10,'flower',t,.76)+iconAt(0,11,'bottle',.9):
        at(-18*t,5,actions.pieces,.84,55*t)+at(23*t,-11,actions.pieces,.58,-30*t))]
  };
  Object.assign(sceneMap,{
    // 12 · Act out each proposal against the situation in the note.
    '12-0':['前一晚','先把午餐放进书包，对应经常漏带。','提早乘车处理时间问题，不能代替收拾午餐。',(t,ok)=>
      back.dusk+iconAt(24,10,'bag',1.05)+toolAt(-33,-3,ok?22:-31,ok?3:18,'lunchBox',t,.69)+
      (ok?'':toolAt(31,-19,-30,-19,'bus',t,.57))],
    '12-4':['阅读环境','否定式让噪声减弱，回应阅读受干扰。','肯定式会把噪声带回阅读场景。',(t,ok)=>
      back.room+at(-20,1,sound,.8)+waves(t,!ok)+iconAt(30,3,'book',.71)],
    '12-5':['故事送餐','兔子要树叶。这里只看故事台词。','鱼是猫要的食物，故事角色换了。',(t,ok)=>
      back.park+iconAt(-27,0,'cat',.79)+iconAt(26,0,'rabbit',.84)+toolAt(-23,20,25,19,ok?'leaf':'fish',t,.52)],
    '12-8':['找门口','箭头给出走向门口的办法。','走失描述困难，没有说明最后怎样找到门。',(t,ok)=>
      back.road+iconAt(30,-5,'gate',.77)+arrow(-41,21,27,21,teal,2.7)+
      toolAt(-35,4,ok?26:-14,ok?0:-17,'child',t,.67)],
    '12-10':['图书室','增加座位回应阅览室没有空位的问题。','改变大厅温度帮不了图书室缺座的问题。',(t,ok)=>
      back.books+iconAt(-24,10,'pair',.87)+(ok?toolAt(37,-17,14,12,'chair',t,.79):toolAt(4,-19,26,-13,'sun',t,.65))],
    '12-14':['通过大门','建议是到门口放慢。示意图比较相同时段的位移。','rode 复述已发生的事，没有提出降低速度。',(t,ok)=>
      back.road+iconAt(13,-5,'gate',.88)+iconAt(-35+70*(ok?t-.46*t*t:t),9,'bike',.64)],
    '12-15':['短途出行','drive less 减少开车，walk more 增加步行。','把 less 接到 walk 会调转变化方向。',(t,ok)=>{
      const q=(ok?1:-1)*t;
      return back.road+iconAt(-32,-10,'car',.57)+iconAt(-32,13,'child',.55)+
        b(-13,-14,30-q*23,10,orange,4)+b(-13,9,30+q*23,10,jade,4);
    }],
    '12-18':['主动帮忙','从对方手边接过一个箱子，体现愿意帮忙。','只询问颜色，箱子仍留在原处。',(t,ok)=>
      back.room+iconAt(-33,5,'girl',.78)+iconAt(32,5,'boy',.78)+iconAt(-14,16,'box',.57)+
      (ok?toolAt(-15,-4,16,13,'box',t,.56):iconAt(-13,-4,'box',.55)+toolAt(31,-20,3,-16,'ask',t,.53))],
    '12-26':['地图找站','给上车地点加上标记是可以执行的步骤。','只要求计划周全，图上没有标出哪一站。',(t,ok)=>
      back.light+route()+toolAt(-37,-14,ok?5:28,ok?-2:-16,ok?'pinNow':'idea',t,.65)],
    '12-27':['回信给 Ray','书签保留读到的位置。','日期提醒对应 Kim 的困难。',(t,ok)=>
      back.desk+at(-12,3,prop.book,1.28)+toolAt(35,-12,ok?-2:28,ok?8:11,ok?'cut':'alarm',t,.58)],
    '12-28':['池塘变化','恢复池塘植物直接回应芦苇减少。','重画路牌不会改变池塘植被。',(t,ok)=>
      back.lake+(ok?r(2,i=>at(-17+i*38,23-16*t,reeds,.14+.65*t)):toolAt(-36,9,22,3,'sign',t,.66))],
    '12-35':['够到书架','帮助拿取上方的书，回应高度困难。','搬包没有改变书架的高度。',(t,ok)=>
      back.room+box(2,-12,39,5,'#bd8c63')+iconAt(-24,9,'child',.77)+
      (ok?toolAt(22,-20,-5,11,'book',t,.57):iconAt(22,-20,'book',.57)+toolAt(-4,19,17,4,'bag',t,.61))],
    '12-36':['树根旁边','Jo 说要用围栏保护树根。','Ana 提出加名牌，不能把 Jo 的目的换给她。',(t,ok)=>
      back.park+iconAt(-9,-5,'tree',.93)+iconAt(-9,16,'root',.49)+
      toolAt(35,12,ok?-10:12,ok?11:-4,ok?'fence':'nameTag',t,.88)],
    '12-38':['整理绳线','夹子是实际做出的工具。','果实提供灵感，还没有变成工具。',(t,ok)=>
      back.desk+iconAt(-12,3,'cord',1.19)+toolAt(36,-9,ok?-12:15,2,ok?'clip':'burr',t,.81)],
    '12-43':['谁先开口','两个人轮流开口，对应 take turns。','换房间后两人仍可能同时说话。',(t,ok)=>
      back.room+iconAt(-24,10,'child',.77)+iconAt(24,10,'boy',.77)+
      (ok?toolAt(-24,-19,24,-19,'talk',t,.65):iconAt(-15+t*8,-18,'talk',.66)+iconAt(15-t*8,-18,'talk',.66))],
    '12-44':['传到后排','确认后排是否听得见，才能核对声音问题。','改标题没有改变声音能否传到后排。',(t,ok)=>
      back.stage+iconAt(-29,7,'mic',.68)+iconAt(29,9,'group',.77)+
      (ok?sweep(-15,2,22,2,t):toolAt(-18,-20,19,-20,'title',t,.55))],
    '12-48':['备用地图','一次黑屏后换用纸图，记录的是替代方法。','把一次停屏说成永远故障，时间范围过大。',(t,ok)=>
      back.desk+iconAt(-17,0,'blankScreen',1.04)+toolAt(34,-13,ok?-10:20,10,ok?'map':'never',t,.84)],
    '12-58':['分配任务','每条任务都与一名负责人对应。','人数增加后，仍需核对有没有人做重复的事。',(t,ok)=>
      back.cool+iconAt(-26,0,'list',.97)+(ok?r(2,i=>iconAt(29-22*t,-12+25*i,i?'boy':'child',.46)):
        toolAt(35,16,18,-5,'group',t,.72))],
    '12-59':['操场上','垃圾箱和操场都在校内行动的范围里。','改变全镇超出了通知的受众和地点。',(t,ok)=>
      back.park+iconAt(27,9,'bin',.7)+toolAt(-33,12,ok?23:-15,ok?0:15,'litter',t,.46)+
      (ok?'':iconAt(0,-12,'town',.62))],
    '12-60':['保护行动','箱子被装上了。有没有鸟利用还要另外观察。','原话报告了安装行动，没有说又失去了多少棵树。',(t,ok)=>
      back.park+iconAt(-13,4,'tree',1.19)+(ok?toolAt(34,19,-12,1,'nestBox',t,.63):toolAt(30,1,30,23,'down',t,.58))],
    '12-61':['书架检索','分类标签能为查找提供线索。','刷窗户不会为书架增加检索线索。',(t,ok)=>
      back.room+bookGrid()+(ok?r(3,i=>at(-30+30*i,19-13*t,tag('ABC'[i],night,19,16),.92)):toolAt(-25,-12,23,4,'brush',t,.7))],
    '12-63':['接上动词','I suggest putting up a new sign. put 在这里改为 putting。','这里不能用 suggest to put up。',(t,ok)=>
      back.cool+shape('M-49-15H-4V-4H2V5H-4V16H-49Z',night)+caption(title(-26,5,'suggest',42,paper,13))+
      at(24,ok?17*(1-t):17-14*t,
        shape(ok?'M-27-15H25V16H-27V5H-21V-4H-27Z':'M-16-15H25V16H-16V5H-19V-4H-16Z',plum)+
        caption(title(ok?2:5,-2,ok?'putting':'to put',ok?43:36,paper,12.8)+title(ok?2:5,11,'up',27,paper,12.8)))+
      arrow(-20,-23,-18+36*t,-23,teal,2.2)],
    '12-66':['行动段','带自己的杯子描述能采取的行动。','杯子越来越多仍然在讲问题。',(t,ok)=>
      back.desk+iconAt(-23,9,'cups',.81)+toolAt(29,-19,ok?19:-5,ok?6:5,ok?'bottle':'cups',t,.74)],
    '12-68':['阅读单位','从短段入手回应一页也难的反馈。','增加篇幅没有照顾到反馈中的难度。',(t,ok)=>
      back.desk+roundBox(-30,-29,60,58,paper,slate)+r(7,i=>l(-23,-20+7*i,i%2?12:21,-20+7*i,ink,2))+
      b(-26,-24,52,23+(ok?-10:27)*t,'#f4b93373',3,ochre,1.4)],
    '12-72':['小溪旁','把废弃物放入垃圾箱是行动建议。','鱼受影响解释后果，仍需要可执行的动作。',(t,ok)=>
      back.lake+iconAt(31,5,'bin',.75)+toolAt(-31,17,ok?25:9,ok?-2:17,ok?'litter':'fish',t,.62)]
  });
  const rehearsal=(demo,ok,n,show)=>{
    const [name,positive,caution,paint]=demo,progress=n/100;
    const graphic=tap(3,n===100?0:n+10,b(236,30,118,73,'transparent')+
      title(295,44,name,115,jade,13.5)+frame(295,75,paint(progress,ok),false,.732));
    return [part('trial',roundBox(236,30,118,104,paper,jade)+graphic+rail(3,n,0,100,257,331,116)),
      '试演当前说法 '+n+'% · '+(show?(ok?positive:caution):name)];
  };

  // A second set of scenes traces the direction of a gift, the partners
  // in a conversation, and the gap between a suggestion and a decision.
  const routeTo=(left,right,item,t,forward)=>back.light+
    iconAt(-29,-6,left,.79)+iconAt(29,-6,right,.79)+l(-28,21,28,21,slate,2)+
    d(forward?28:-28,21,4,gold,ink)+toolAt(0,6,forward?28:-28,22,item,t,.54);
  Object.assign(sceneMap,{
    '5-8':['向谁介绍','Dad 是第一句的称呼，Jo 被介绍给他。','第二句转向 Jo，介绍的是妹妹。',(t,ok)=>
      back.room+iconAt(-28,5,'@Dad',.79)+iconAt(28,5,'@Sis',.79)+
      iconAt(0,11,'@Jo',.66)+arrow(0,-10,(ok?-28:28)*(.1+.9*t),-20,teal,2.9)],
    '5-13':['帽子给谁','付款人和收礼人不同，for 指明帽子给弟弟或哥哥。','付款动作说明谁买，不能推出他自己戴。',(t,ok)=>
      back.desk+iconAt(-25,9,'buyer',.85)+iconAt(25,10,'brother',.9)+toolAt(0,-22,ok?25:-25,-11,'hat',t,.55)],
    '5-17':['辨认词形','ship 有 i，两轮学习都需要帮助。','shop 有 o，最后一轮已能自己完成。',(t,ok)=>
      back.books+at(0,9,roundBox(-40,-13,80,26,night,night)+title(-23,6,'sh',22,paper,17)+title(26,6,'p',16,paper,17))+
      at(2,-21+30*t,tag(ok?'i':'o',plum,15,20))+
      iconAt(-27,-15,ok?'boat':'store',.62)],
    '5-18':['走到这里','从过去提过的音乐室走到当前的美术室。','was 标出先前地点，在那里停下会遗漏 here。',(t,ok)=>
      back.room+iconAt(-30,-9,'drum',.77)+iconAt(30,-9,'brush',.77)+
      l(-33,22,33,22,slate,3)+toolAt(0,9,ok?30:-30,9,'child',t,.57)],
    '5-25':['当下与下次','借铅笔处理眼前困难。','放进书包的备用笔是下次的准备。',(t,ok)=>
      back.desk+iconAt(-26,8,'bag',.89)+iconAt(28,8,'palm',.76)+toolAt(1,-14,ok?29:-27,0,'pencil',t,.67)],
    '5-34':['组成一对','把 Jo 和 Sam 连起来，Ben 仍独自完成。','不能把明确独自工作的 Ben 接进小组。',(t,ok)=>
      back.cool+iconAt(-32,-6,'@Sam',.68)+iconAt(0,-6,'@Jo',.68)+iconAt(32,-6,'@Ben',.68)+sweep(-32,15,ok?0:32,15,t)],
    '5-37':['最后选礼物','书得到双方确认，可以写进最终清单。','How about 只提出帽子，还没有确认。',(t,ok)=>
      back.desk+iconAt(22,10,'gift',.86)+toolAt(-31,-8,15,-6,ok?'book':'hat',t,.78)],
    '5-38':['谁到公园','too 补入 Jo。只有 May 游泳，但三个人都去过。','only 限定的是游泳，不能把到场者也减为 May。',(t,ok)=>
      back.park+iconAt(-35,14,'@May',.64)+toolAt(-9,-14,-7,ok?14:-5,'@Bo',t,.67)+toolAt(30,-14,29,ok?14:-5,'@Jo',t,.67)],
    '5-41':['递送风筝','to Lee 表示 Lee 收到了风筝。','说话人给出风筝，Lee 回以感谢。',(t,ok)=>routeTo('@I','@Lee','kite',t,ok)],
    '5-45':['野餐准备','苹果还缺，放入采购篮。','已有鸡蛋，再把它列进采购篮不能补上苹果。',(t,ok)=>
      back.desk+iconAt(23,6,'basket',1.02)+iconAt(-21,16,'egg',.66)+toolAt(-27,-12,21,0,ok?'apple':'egg',t,.63)],
    '5-50':['换观察点','拉远到太空视角，可以看到蓝色行星。','街道是在地面看到的局部。',(t,ok)=>
      (ok?back.night:back.road)+at(0,0,ok?prop.globe:prop.road,ok?1.52-.54*t:.68+.66*t)+
      toolAt(-34,13,-30,ok?-19:6,'eye',t,.54)],
    '5-58':['看馅料','红豆馅来自明确的食物说明。','鸡蛋是由名称想到的，不能直接填进馅料栏。',(t,ok)=>
      back.desk+round(0,0,26,'#e6b566')+round(0,0,20,ivory)+iconAt(0,0,ok?'redBeans':'egg',.84)+
      at(29*t,0,shape('M0-23A23 23 0 1 1 0 23Z',gold))],
    '5-61':['提醒做什么','put away 是把手机收好。','thought 说的是原先的想法，不是当前提醒。',(t,ok)=>
      back.room+iconAt(28,10,'bag',.92)+iconAt(-28,13,'palm',.65)+toolAt(-28,0,ok?28:-15,ok?5:-15,'phone',t,.64)],
    '5-62':['球拍归属','否定前一句猜测，球拍归 Ben。','Jo 打得好，并不能确认这是 Jo 的球拍。',(t,ok)=>routeTo('@Jo','@Ben','tennis',t,ok)],
    '5-76':['对应到住户','停电的是 Li 家。Wu 家损失屋瓦。','把停电放到 Wu 家会调换两条事件。',(t,ok)=>
      back.night+r(2,i=>{
        const x=-25+50*i,loses=i===(ok?0:1);
        return iconAt(x,2,'home',.82)+b(x-7,-1,13,10,gold,2)+b(x-7,-1,13*t*(loses?1:0),10,night,1)+
          (loses?'':toolAt(x-11,-16,x-17,15,'tile',t,.34))+caption(title(x,31,i?'Wu':'Li',40,paper,13));
      })],
    '5-91':['练习过程','写满一页是能观察、记录的日常做法。','talented 是别人给的评价，不能代替练习过程。',(t,ok)=>
      back.desk+box(-25,-28,50,56,paper)+
      (ok?r(5,i=>l(-16,-18+9*i,-16+33*Math.max(0,Math.min(1,t*5-i)),-18+i*9,blue,2.3)):
        at(22-22*t,-9+8*t,prop.star,.43+t*.41))],
    '12-1':['从提议到行动','时间表是已经做出来的记录。','提议共用门口只说明有人提出想法。',(t,ok)=>
      back.room+iconAt(-25,5,'gate',.9)+toolAt(-11,-12,22,7,ok?'schedule':'idea',t,.88)],
    '12-2':['有没有试过','两人一起读说明已尝试。','只保留建议，会漏掉周一的行动。',(t,ok)=>
      back.books+iconAt(-20,4,'child',.87)+iconAt(20,4,'boy',.87)+toolAt(0,-19,0,ok?13:-6,ok?'book':'idea',t,.53)],
    '12-11':['去 2 号房','带路回应此刻找不到房间的困难。','未来买地图不是当下的帮助。',(t,ok)=>
      back.room+iconAt(28,4,'room2',.96)+toolAt(-33,9,ok?10:-19,7,'pair',t,.79)+
      (ok?'':iconAt(0,-11,'money',.59))],
    '12-16':['总体和例子','向下变化表示节约用电的总体方向。','只换一盏灯把总体目标缩成了一个具体例子。',(t,ok)=>
      back.light+iconAt(-32,-8,'power',.6)+b(-12,-15,54,13,fog,3)+
      b(-12,-15,54*(ok?1-.52*t:1),13,teal,3)+toolAt(-33,14,26,14,ok?'down':'lamp',t,.56)],
    '12-20':['写出第一步','在纸上列出任务，回答可以写在哪儿、怎样写。','笼统地要求做得更好，纸上仍没有可查的任务。',(t,ok)=>
      back.desk+box(-26,-27,52,54,paper)+
      (ok?r(4,i=>l(-18,-15+10*i,-18+36*t,-15+10*i,jade,2.8)):toolAt(-24,-8,15,8,'star',t,.65))],
    '12-21':['几条办法','set an alarm 与 leave earlier 是并列的两种办法。','只记录一种做法会漏掉 or 后面的选择。',(t,ok)=>
      back.cool+iconAt(-28,0,'bus',.77)+sweep(-12,0,18,-16,t)+iconAt(29,-16,'alarm',.54)+
      (ok?sweep(-12,0,18,16,t,orange)+iconAt(29,16,'early',.55):'')],
    '12-24':['具体办法','把纸再用一次，正是 reuse 的动作。','绿色校园只给出话题，没有说明怎样操作。',(t,ok)=>
      back.desk+(ok?at(0,0,prop.paper,.99,180*t)+iconAt(23,14,'loop',.55):toolAt(-28,0,26,0,'school',t,.85))],
    '12-32':['找哪条信息','知道房间号后，接下来用学校图确认位置。','只再找一遍门牌号，仍没有确定房间位置。',(t,ok)=>
      back.light+route()+toolAt(-31,-20,ok?30:8,ok?-15:8,ok?'pinNow':'digits',t,.55)],
    '12-40':['先列出再分工','把任务与小组配对，是 then 引出的下一步。','再列一遍清单仍停在第一步。',(t,ok)=>
      back.cool+iconAt(-27,0,'list',1.02)+
      (ok?r(2,i=>sweep(-6,-10+20*i,15,-14+28*i,t)+iconAt(29,-13+26*i,'pair',.58)):
        toolAt(-17,0,24,0,'list',t,.95))],
    '12-52':['谁的方法','两次经过书页表示说话人提出的复读。','画导图是自己想到的办法。',(t,ok)=>
      back.desk+iconAt(-14,0,'book',1.22)+
      (ok?toolAt(-34,-16,8,18,'eye',t,.5)+iconAt(29,2,'twice',.61):toolAt(-36,-13,25,14,'map',t,.73))],
    '12-57':['检查故障点','先确认打印按钮按下后发生了什么。','改校名没有检验按钮的反应。',(t,ok)=>
      back.room+iconAt(-23,3,'printer',.97)+toolAt(34,-15,ok?-22:18,ok?1:8,ok?'clue':'school',t,.59)],
    '12-65':['给任务标日期','任务和日期配对后才有可查的截止时间。','多要一项任务仍未写下期限。',(t,ok)=>
      back.desk+iconAt(-23,5,'list',.89)+toolAt(32,-11,8,1,ok?'calendar':'list',t,.78)],
    '12-70':['再听一次','重复最后一个词能回应没有听清的部分。','相约明天见没有补回刚才漏听的词。',(t,ok)=>
      back.cool+iconAt(-27,0,'ear',.83)+toolAt(30,6,ok?-2:15,ok?1:-10,ok?'talk':'tomorrow',t,.63)]
  });

  const axisPair={
    '5-0':['原约','改约'],'5-16':['原约','改约'],'5-31':['Mia','Ken'],'5-52':['原订','假设'],
    '5-98':['最初','改口'],'12-54':['过去','假设'],'12-67':['期限','完成'],'12-69':['空闲','活动']
  };
  const labels={
    money:['价格','递出',15],goal:['目标','余款',8],balance:['总额','每月',100],
    percent:['成长','使用',100],recall:['首次','后来',10],game:['计划','实际',60],speech:['时限','试讲',210]
  };
  const trialPlot=(key,spec,value,index=3)=>{
    const [,lo,hi,,,step,mode,fixed,explain]=spec;
    const y=31,cx=295;
    let picture='';
    if(mode==='clock'||mode==='weekday'){
      const isTime=mode==='clock',legends=axisPair[key];
      picture=[fixed,value].map((v,j)=>{
        const x=266+57*j;
        return title(x,43,legends[j],49,j?coral:jade,12.5)+at(x,65,isTime?clock(v):dayLabel(weekdays[v-1]),isTime?.84:.91)+
          caption(title(x,96,isTime?v+':00':dayWord(v),54,ink,12));
      }).join('')+arrow(287,65,301,65,ink,1.8);
    }else if(mode==='duration'||mode==='days'){
      const duration=mode==='duration';
      picture=title(267,44,duration?'日期':'赶路',47,jade,12)+title(325,44,'假设天数',55,coral,12)+
        at(267,69,duration?dayLabel('3'):actions.twoHours,.97)+at(325,69,calendarTime(value),.97);
    }else if(mode==='trees'){
      picture=title(cx,44,'假设岸边 '+value+' 棵',109,coral,12.5)+
        b(243,51,103,43,sky,6)+b(243,64,103,12,'#91be81',1)+b(243,76,103,18,sea,4)+
        r(value,i=>at(295+(i-(value-1)*.5)*16,63,prop.tree,.47))+
        r(2,i=>at(271+48*i,83,prop.boat,.48));
    }else{
      const [first,second,top]=labels[mode];
      picture=[fixed,value].map((v,j)=>{
        const yy=41+j*31,col=j?coral:jade;
        return title(264,yy+3,j?second:first,43,col,12)+title(323,yy+3,v+(mode==='percent'?'%':''),40,col,12.5)+
          b(244,yy+8,102,8,fog,4)+b(244,yy+8,102*v/top,8,j?orange:teal,4)+
          d(244+102*v/top,yy+12,3.75,paper,col,1.5);
      }).join('');
      if(!['percent','balance'].includes(mode)){
        const x=244+102*fixed/top;
        picture+=l(x,59,x,78,night,1.2,'2 3');
      }
    }
    const graphic=roundBox(236,y,118,103,paper,slate)+
      tap(index,value===hi?lo:value+step,b(237,y,116,68,'transparent')+picture)+rail(index,value,lo,hi,257,331,116);
    return [part('trial',graphic),explain(value)];
  };
  const pill=(x,y,v,c,w=42)=>{
    return roundBox(x-w/2,y-9,w,18,c,c)+title(x,y+4.3,v,w-3,paper,12);
  };
  const chosen=(yes,show,otherwise=night)=>show?(yes?jade:coral):otherwise;
  const quoteLine=(x,y,words,w,cue,seed)=>{
    const wave=r(16,i=>{
      const height=4+Math.sin((i+seed)/2)*4+Math.abs(6-i%7)*.76;
      return l(x+(i-7.5)*w/22,y-height,x+(i-7.5)*w/22,y+height,teal,3.2);
    });
    return '<g class="dictation-line">'+block(x,y,words,w,cue,ink,14.5)+'</g><g class="dictation-mask">'+wave+'</g>';
  };
  const numberPin=(x,y,i,active)=>d(x,y,active?9.5:8.5,active?night:paper,active?night:slate,1.2)+
    title(x,y+4.5,i+1,15,active?paper:ink,13);
  const record=(i,y,note,chosenRow,hint,picture,correct,show,wide=false)=>{
    const yes=chosenRow===i,accent=chosen(i===correct,show,yes?ochre:slate),highlight=show||(hint&&yes);
    const x=5,w=wide?350:225,h=wide?48:50;
    const tile=roundBox(x,y-h/2,w,h,yes?ivory:paper,yes||show?accent:fog,yes?2:1.25);
    const photo=frame(55,y,scene(picture,highlight&&yes),yes,yes?.513:.441);
    const meter=yes?draw('M86 '+(y-18)+'v36',accent,3):'';
    const bubble=quoteLine(wide?192:159,y,note,wide?192:130,highlight,plain(note).length%3);
    const art='<g data-row="'+i+'">'+tile+numberPin(17,y,i,yes)+part('photo'+i,photo)+meter+bubble+'</g>';
    return tap(0,i,art);
  };
  const camera=(i,hint,role,text,picture,show)=>{
    const zoom=hint||show,clues=text.split('~').filter((w,j)=>j%2).join(' · ');
    const shot=scene(picture,zoom);
    const label=zoom?role:'点图放大';
    const focus=zoom&&clues?'<g class="dictation-line">'+mark(295,126,clues,108,false,ink,14)+'</g>'+
      '<g class="dictation-mask">'+title(295,126,'听第'+(i+1)+'句',102,ink,13)+'</g>':title(295,126,'第 '+(i+1)+' 句',100,ink,13);
    return tap(2,hint?0:1,part('zoom',roundBox(236,30,118,104,zoom?ivory:aqua,zoom?ochre:teal)+
      frame(295,79,shot,zoom,.84)+pill(295,40,label,zoom?coral:jade,84)+focus));
  };
  const hintButton=(x,y,on,label)=>{
    const pic=on?draw('M-5 0L-1 5L7-5',jade,3):at(0,0,clue,.4);
    return tap(2,on?0:1,part('zoom',roundBox(x-27,y-18,54,36,on?aqua:ivory,on?jade:ochre)+
      at(x,y-7,pic)+title(x,y+13,on?label:'找线索',49,on?jade:ink,11.5)));
  };
  const setOptions=(index,pics,labels,active,order,shift,show)=>{
    return part('reply',r(2,i=>{
      const x=6+177*i,sel=i===active,hit=order===i,stroke=chosen(hit,show,sel?ochre:slate);
      const bg=sel?(show?hit?jade:coral:night):paper;
      const mark=sel?draw('M'+(x+8)+' 144h17',gold,3.5):'';
      return tap(index,i+shift,roundBox(x,143,171,52,bg,sel||show?stroke:fog,sel?2:1.25)+
        frame(x+31,169,scene(pics[i]),sel,sel?.485:.407)+
        block(x+113,169,labels[i],108,false,sel?paper:ink,14.5)+mark);
    }));
  };
  const photoStory=([id,titleText,key,type,tag,s1,s2,good,miss,why],pictures,hints)=>{
    const [g,k]=key.split('-').map(Number),dictation=g===5,shift=dictation?0:1;
    const goal=(dictation?type:tag).split('/')[0];
    const right=+(dictation?type.split('/')[1]:type),order=(good.length+g*3+k)%2;
    const notes=[s1,s2],opts=order?[miss,good]:[good,miss];
    const actions=order?[pictures[3],pictures[2]]:[pictures[2],pictures[3]];
    const fields=dictation?[C('证据',['第一句','第二句'],k%2),C('记下',opts,Math.floor(k/3)%2),C('提示',['自己找','标关键词'])]:
      [C('依据',['上句','下句'],Math.floor(k/4)%2),R('便笺',1,2,1+k%2,'号'),C('提示',['原文','划出关键词'])];
    const spec=experiments[key],demo=sceneMap[key];
    if(spec)fields.push(R(...spec.slice(0,6)));
    if(demo)fields.push(R('试演进度',0,100,50,'%',10));
    const wide=!dictation&&!spec&&!demo;
    const prompt=(dictation?'点选原句听一遍，再选下方要记的内容。':'点选留言里最切题的一句，再点选便笺或拖动黄钮。')+
      (demo?'拖动右图的黄钮试演所选说法。图中过程是假设，核对时听原句。':spec?'右上图可以试改条件。核对只看原始两句。':wide?'点右边的放大镜，找出这句在说什么。':'点右图放大线索，听清后再看原文。');
    if(labs[id])throw Error('Duplicate passage: '+id);
    lab(id,titleText,'passage-894-'+id.slice(8),prompt,fields,dictation?'对照原话':'核对留言',([i,n,hint,v],show)=>{
      const active=n-shift,yes=i===right,ok=active===order;
      const tone=chosen(yes,show),label=show?'依据 '+(right+1):hint?hints[i]:'找线索';
      const head=roundBox(5,3,350,22,night,night)+title(155,19,goal,284,paper,14)+
        tap(2,1-hint,pill(326,14,label,show?tone:hint?coral:jade,52)+b(299,3,54,23,'transparent'));
      const records=part('source',notes.map((sentence,z)=>record(z,(wide?53:55)+(wide?51:54)*z,sentence,i,hint,pictures[z],right,show,wide)).join(''));
      const [experiment,contrast]=demo?rehearsal(demo,ok,v,show):spec?trialPlot(key,spec,v):['',''];
      const top=wide?hintButton(322,53+51*i,hint,hints[i]):
        (spec||demo)?experiment:camera(i,hint,hints[i],notes[i],pictures[i],show);
      const lead=wide?l(41,129,41,137,teal,2):l(111,134,111,138,teal,2);
      const pos=91+177*active;
      const track=dictation?l(111,138,pos,138,teal,2.4)+d(pos,138,4,orange,ink):
        rail(1,n,1,2,wide?91:63,wide?268:193,wide?134:137);
      const responses=setOptions(1,actions,opts,active,order,shift,show);
      const summary=(dictation?'第 '+(i+1)+' 句':i?'下句':'上句')+' · '+goal+' → '+opts[active]+(hint?'\n线索 · '+hints[i]+'。再听一遍这句能回答什么。':'');
      const feedback=(yes?'找到了直接依据。':'关键内容在第 '+(right+1)+' 句。')+
        (ok?'记录符合原话。':'应记 '+good+(good.match(/[.!?]$/)?' ':'。'))+why;
      const comparison=contrast?(demo?'\n':'\n另设条件 · ')+contrast:'';
      return [head+records+top+part('chooser',lead+responses+track),summary+comparison,feedback+comparison];
    });
    if(labs[id])replay(labs[id],notes,dictation,wide);
  };

  // Listening and short notes. The leading ! marks the object to magnify.
  photoStory(["english.group-conversation-keep-proposal-and-agreement-separate","从小组聚会对话区分提议、反对和最终约定","5-0","最终约哪天？/1","clock","Friday? ~No~, I'm busy.","Let's meet on ~Sunday~. Agreed!","Sunday","Friday","Friday 遭拒，Agreed 确认了第二个提议。"],["!%5+no","!%7+ok","%7","%5"],["婉拒","约定"]);
  photoStory(["english.she54-seven-upper-distinct-rarely-not-never","借英文访谈中的记录分清极少发生和从未发生","5-1","还会去吗？/0","road","I ~hardly ever~ walk there now.","I ~never~ go by bus.","Very rarely on foot","Never on foot","hardly ever 仍允许极少几次。never 说的是公交。"],["road:child+!rare","road:bus+!never","child+rare","child+never"],["少有","从不"]);
  photoStory(["english.ljpep-eight-upper-distinct-repair-turn","把英语和解对话中的道歉、解释与后续承诺分开","5-2","下一次会怎么做？/1","chat","~Sorry~ I was late. I missed the bus.","~Next time~ I'll leave early.","Leave early","Miss the bus","错过公交解释本次迟到，下一次的承诺在 I'll 后面。"],["road:bus+!sorry","dawn:!early+runner","early+runner","bus+sad"],["前因","下次"]);
  photoStory(["english.beijing-four-lower-split-a-puppet-symptom-and-a-quoted-suggestion","把英语纸偶对话中的自述和对方的建议分栏记录","5-3","纸偶给了什么建议？/1","people","I ~feel~ a little lonely.","~Why not~ join a team?","Join a team","Feel lonely","I feel 是自述，Why not 引出对方的办法。"],["room:!lonely","team+!ask","team","lonely"],["感受","提议"]);
  photoStory(["english.lujiao-pep-wusi-nine-whole-distinct-art-view","把英文博物馆对话中的观察和个人感受分开","5-4","亲眼看到了什么？/0","museum","I ~saw~ a blue vase at the museum.","I ~felt~ excited in that room.","A blue vase","Excitement","saw 接观察到的物品，felt 接感受。"],["museum+!vase","room:!happy","vase","happy"],["所见","感受"]);
  photoStory(["english.jieli5a-weekend-continue-a-weekend-interview-without-switching-its-topic","把周末对话的追问接到已听清的活动","5-5","周末做过什么？/0","road","I ~rode a bike~ on Saturday.","Really? ~Where~ did you ride?","A bike ride","A new place","追问沿用 ride，想进一步问地点，活动已经明确。"],["road:%6+!bike","bike+!map+ask","bike","destination"],["做过","追问"]);
  photoStory(["english.beijing-three-lower-record-a-breakfast-choice-not-the-full-menu","听英语早餐对话时区分桌上有的和自己想要的","5-6","早餐桌上有什么？/1","meal","I'd ~like~ some bread.","There ~is~ some rice on the table.","Rice","Bread","想吃面包是愿望，there is 交代已有米饭。"],["!wish+bread","table+!rice","rice","bread"],["想吃","现有"]);
  photoStory(["english.beijing-three-upper-separate-a-first-try-from-an-ability-claim","在英语运动对话中分清已经会和愿意试","5-7","已经会哪项运动？/0","sport","I ~can~ swim.","I'd ~like to try~ tennis.","Swimming","Tennis","can 指已具备的能力，try 指愿意尝试。"],["!pool+ok","!tennis+wish","pool","tennis"],["已会","想试"]);
  photoStory(["english.beijing-three-upper-switch-between-a-guest-and-the-host-family","在英语做客对话中分清向谁介绍朋友和家人","5-8","朋友介绍给谁？/0","people","~Dad~, this is my friend Jo.","Jo, this is ~my sister~.","Dad","My sister","第一句开头呼唤 Dad，第二句是在向 Jo 介绍姐姐或妹妹。"],["!@Dad+@Jo","@Jo+!@Sis","@Dad","@Sis"],["听者","换人"]);
  photoStory(["english.distinguish-a-group-origin-from-an-individual-introduction","在结伴初次见面的英语对话中分清谁代表大家回答","5-9","谁代表大家回答？/1","people","~Tom~ asks, “Are you all ready?”","~Mia~ says, “Yes, we are.”","Mia","Tom","we 把其他成员包括在回答里，看清谁说了这句话。"],["!@Tom+ask","!@Mia+talk","@Mia","@Tom"],["发问","回答"]);
  photoStory(["english.match-a-needed-toy-part-with-an-offered-replacement-in-dialogue","从英语对话找出玩具缺少的部件和可代用的旧物","5-10","什么能代替缺件？/1","work","My toy car needs a ~wheel~.","Try an ~old lid~ instead.","An old lid","A wheel","wheel 是缺的零件，instead 把替代品引出来。"],["car+!wheel","car+!lid","lid","wheel"],["缺件","替代"]);
  photoStory(["english.pep-three-lower-distinct-food-stall","在英文美食节对话里区分自我介绍和递让邀请","5-11","哪一句在递让食物？/1","meal","~I'm~ Alex from the food club.","~Would you like~ a cake?","An offer","A name","Would you like 面向听者发出邀请。第一句只介绍自己。"],["!@Alex+talk","!cake+palm","cake+palm","@Alex"],["自介","邀请"]);
  photoStory(["english.pep-three-upper-art-plan","把英语画画对话里的不同配色分给对应物体","5-12","船刷成什么颜色？/0","map","Paint the ~boat blue~.","Make the ~sun yellow~.","Blue","Yellow","boat 和 blue 配成一组，黄色属于太阳。"],["!blueBoat+brush","!sun+brush","blue","yellow"],["船","太阳"]);
  photoStory(["english.yilin3-distinguish-the-shopper-from-the-recipient-in-a-colour-dialogue","从英语购物对话区分开口购买的人和物品领取人","5-13","帽子给谁戴？/1","work","~I'll buy~ this hat, please.","It's ~for my brother~.","My brother","The buyer","for 指明接受者，说话人负责购买。"],["hat+!money","hat+!brother","brother","buyer"],["付款","收礼"]);
  photoStory(["english.beijing-four-lower-follow-here-as-a-doctor-changes-the-pointed-place","按问诊英语对话中 here 的指向记录哪处疼","5-14","手指哪里就说哪里/0","people","I point to my ~knee~. It hurts here.","My ~foot~ feels fine.","Knee","Foot","here 随手势定位。fine 排除了脚。"],["!knee+point","!foot+ok","knee","foot"],["指向","无恙"]);
  photoStory(["english.beijing-four-lower-tell-a-park-scene-from-a-standing-interest","从公园英语对话区分眼前动作和一贯兴趣","5-15","平常喜欢什么？/1","sport","~Now~ I'm running in the park.","I ~love~ skating.","Skating","Running","now 交代眼前动作，love 直接说出兴趣。"],["park:!run","skate+!heart","skate","run"],["此刻","喜爱"]);
  photoStory(["english.check-whether-a-suggested-day-was-actually-accepted","在英文约时间的对话中区分提出、排除和答应的日子","5-16","确定哪天见面？/1","clock","Monday? I ~can't~ on Monday.","Tuesday? ~Yes~, see you then.","Tuesday","Monday","can't 排除周一，see you then 确认刚提到的周二。"],["!%1+no","!%2+ok","%2","%1"],["拒绝","约定"]);
  photoStory(["english.check-which-english-words-still-need-a-prompt","比对两次认读或听辨记录，选择仍需提示的词再练","5-17","第二轮仍需提示的词/0","book","~Ship~ needed help both times.","For ~shop~, I did it alone at last.","Ship","Shop","both times 包括第二轮。at last 指后来已经能独立认出。"],["!boat+help","store+!ok","boat","store"],["需帮助","已掌握"]);
  photoStory(["english.jieli4-home-interpret-here-in-a-room-tour-from-the-current-stop","从带访对话找出 here 当前指的房间","5-18","here 是哪个房间？/1","road","That ~was~ our music room.","~Here~ we are in the art room.","Art room","Music room","过去时指刚参观过的地方，here 随人移动到了美术室。"],["!drum+past","!art+pinNow","art","drum"],["刚才","此处"]);
  photoStory(["english.pep-four-lower-original-shop-for-what","从购物对话中找出要买的物品","5-19","客人想买什么？/0","work","I'd ~like~ a green scarf.","We have green ~gloves~ too.","A scarf","Gloves","商家还提供手套，顾客点名要围巾。"],["!greenScarf+heart","!greenMitts+store","greenScarf","greenMitts"],["顾客","店员"]);
  photoStory(["english.pep-four-lower-original-visit-log","从农场参观对话选出现在就能记录的事","5-20","今天能记下什么？/0","animal","I ~see~ two cows now.","We ~may~ see sheep later.","Two cows","Some sheep","see 和 now 指当前观察。may 与 later 表示之后有可能。"],["field:!cow*2","!sheep+maybe","cow*2","sheep"],["所见","可能"]);
  photoStory(["english.pep4-community-find-the-place-referred-to-by-locative-there","在英文社区对话中找出动作发生的 there 指哪里","5-21","there 指哪儿？/0","map","Look at the ~square~ by the bank.","We often dance ~there~.","The square","The bank","地点中心词是 square，by the bank 用于定位。"],["!square+bank","!square+dancer","square","bank"],["位置","指代"]);
  photoStory(["english.reply-to-praise-after-a-race","在英文比赛对话中分清称赞和致谢","5-22","哪句在称赞对方？/1","sport","~Thanks~ for coming.","You ~played really well~!","The second line","The first line","played really well 是对表现的肯定。Thanks 表示感谢。"],["!thanks+talk","!trophy+clap","clap","thanks"],["道谢","称赞"]);
  photoStory(["english.tell-price-from-money-handed-over","在英文购物对话中区分标价与递出的钱数","5-23","顾客递了多少钱？/1","work","That comes to ~six dollars~.","Here's ~ten dollars~.","Ten dollars","Six dollars","comes to 是总价，Here’s 报出递出的钱。"],["meal:!$6+food","!$10+palm","$10","$6"],["价格","递交"]);
  photoStory(["english.beijing-five-lower-distinguish-jobs-known-from-personal-interest","从英语职业访谈分清知道的工作和本人感兴趣的工作","5-24","本人对什么职业有兴趣？/0","work","I'd ~love to be~ a pilot.","My aunt is a ~nurse~.","Pilot","Nurse","第一句才谈到个人理想。nurse 属于姑姨的职业信息。"],["!pilot+wish","!nurse+elder","pilot","nurse"],["志向","亲属"]);
  photoStory(["english.beijing-five-lower-tell-help-for-now-from-a-reminder-for-next-time","接英语求助对话时分清眼下帮忙和下次预防","5-25","这次马上能做什么？/0","book","~Use my pencil~ for now.","~Next time~, pack a spare one.","Lend a pencil","Pack a spare","for now 区分眼下的帮助和下次的预防。"],["!pencil+palm","bag+!pencil*2","pencil+palm","bag+pencil*2"],["当下","下次"]);
  photoStory(["english.beijing-five-upper-count-the-travellers-including-the-speaker","从英语旅行对话分清同行的人与到当地才见的人","5-26","和谁一起出发？/1","road","We ~met~ Jo in Paris.","I ~went with~ Ben.","Ben","Jo","went with 说明同行，met 表示到达后相见。"],["@Jo+!tower","@Ben+!travel","@Ben","@Jo"],["遇见","同行"]);
  photoStory(["english.jieli5a-food-keep-a-dinner-answer-with-the-guest-and-dish-who-chose-it","读一桌多人对话时按人名记录菜品选择","5-27","May 点了哪道菜？/1","meal","~Tim~ would like fish.","~May~ wants soup.","Soup","Fish","听人名再接 want 的宾语，别把同桌的选择记给 May。"],["@Tim+!fish","@May+!soup","soup","fish"],["谁点","谁点"]);
  photoStory(["english.listen-for-natural-features-and-their-locations-in-a-park","听懂英语公园介绍中有什么、在哪里及有多少","5-28","湖边有几棵树？/0","plant","There are ~three trees~ by the lake.","~Two boats~ are on the water.","Three","Two","three 跟 trees 和 by the lake，two 描述的是船。"],["lake:!tree*3","lake:!boat*2","tree*3","boat*2"],["岸上","水上"]);
  photoStory(["english.yilin-5u-club-motive","从报名对话分开社团名称和参加理由","5-29","为什么要报名？/1","work","I'd like to join the ~art club~.","~Because~ I love drawing.","I love drawing","The art club","because 提供原因，第一句给出社团名称。"],["!art+group","!brush+heart","brush+heart","art+group"],["目标","原因"]);
  photoStory(["english.yilin-5u-pool-reply","根据泳池对话辨认迟来的认同","5-30","什么时候开始同意？/1","sport","At first I ~wasn't sure~.","~Now~ I agree about the pool.","Now","At first","从犹豫到认同有时间转换，now 是分界。"],["!maybe+pool","!ok+pool","ok","maybe"],["起初","现在"]);
  photoStory(["english.beijing-six-lower-align-a-performer-an-act-and-its-time","听英语典礼安排把人名、节目和时刻配成一行","5-31","九点是谁的节目？/0","clock","~Ken~ reads a poem at ~nine~.","Mia speaks at ~ten~.","Ken · poem","Mia · speech","姓名、节目和时间必须来自同一行安排。"],["stage:@Ken+!poem+#9","stage:@Mia+!mic+#10","@Ken+poem","@Mia+mic"],["表演","演说"]);
  photoStory(["english.beijing-six-lower-distinguish-journey-time-from-stay-length","在英语旅行对话中分开路上用时和当地停留时间","5-32","在当地待了多久？/0","road","We ~stayed~ there for five days.","The ~trip there~ took two hours.","Five days","Two hours","stay 交代停留，trip there 指去程。"],["!days5+home","!twoHours+travel","days5","twoHours"],["停留","赶路"]);
  photoStory(["english.beijing-six-lower-identify-the-helper-in-do-you-want-me-to","听懂 Do you want me to … 提供帮助时谁来做事","5-33","谁愿意拿包？/1","work","~My bag~ is heavy.","Do you want ~me~ to carry it?","The second speaker","The first speaker","me 由说第二句话的人说出，表示自己愿意帮忙。"],["!bag+heavy","!palm+bag","palm+bag","bag+heavy"],["难处","提议"]);
  photoStory(["english.beijing-six-lower-match-solo-and-paired-names-to-activities","听英语活动连线时分清单人姓名和两人一组的姓名","5-34","谁组成一对？/0","people","~Sam and Jo~ work together.","~Ben~ works alone.","Sam and Jo","Sam and Ben","and 把搭档连在一起，alone 单独列一人。"],["!@Sam+@Jo","!@Ben+alone","@Sam+@Jo","@Sam+@Ben"],["合作","独自"]);
  photoStory(["english.beijing-six-lower-pair-age-and-description-with-separate-questions","听英语人物介绍时分两栏记年龄与人物特点","5-35","描述性格的词/1","people","She is ~ten~.","She is ~kind~ to everyone.","Kind","Ten","ten 是年龄，kind 描述人物特点。"],["child+!age10","child+!kind","kind","age10"],["年龄","品质"]);
  photoStory(["english.beijing-six-lower-read-change-as-money-given-back-at-lunch","从英语午餐结账对话找出 change 所问的找零","5-36","对话中的找零是多少？/1","meal","Lunch costs five. I give ten.","Your ~change~ is five dollars.","Five dollars","Ten dollars","change 指找零，十元减五元得五元。"],["!$5+food+$10","!$5+palm","$5","$10"],["付款","找零"]);
  photoStory(["english.beijing-six-lower-trace-three-stages-of-birthday-gift-talk","从英语生日选礼对话分清已备礼物、待选建议和最终选择","5-37","最后决定送什么？/1","work","I have a card. ~How about~ a hat?","~Let's get~ the book. Yes!","A book","A hat","已有的是卡片，帽子只是提议。最后对买书说了 Yes。"],["card+!hat+ask","!book+ok","book","hat"],["提议","决定"]);
  photoStory(["english.beijing-six-upper-use-all-with-holiday-comments","用三个人的英语暑假留言核对 all 能概括什么","5-38","哪些人都去了公园？/1","plant","~May and Bo~ went to the park.","~Jo went too~. Only May swam.","All three","Only May","第一句两人加第二句 Jo 正好三人。只有 May 是针对游泳说的。"],["park:!@May+@Bo","park:!@Jo+pool","trio","@May"],["同去","也去"]);
  photoStory(["english.fj6b-feel-p11","从探望对话找出仍在担心的事","5-39","仍在担心哪件事？/1","book","I feel ~better~ today.","I'm ~still worried~ about the test.","The test","Feeling worse","still worried 后接的 test 是还没放下的事。"],["!happy+up","!test+worried","test","worse"],["变化","仍担忧"]);
  photoStory(["english.fj6b-feel-p16","从家人询问听出身体感受","5-40","孩子此刻感觉怎样？/1","chat","Are you ~cold~?","No, I'm just ~tired~.","Tired","Cold","问题里的 cold 是猜测，回答明确纠正为 tired。"],["!cold+ask","!tired+talk","tired","cold"],["猜测","本人"]);
  photoStory(["english.fj6b-thanks-p28","听出歌谣里礼物的赠送方向","5-41","礼物送给谁？/0","work","I ~gave a kite to Lee~.","Lee ~thanked me~ for it.","Lee","The speaker","give 后的 to Lee 指明礼物去向。"],["!kite+@Lee","@Lee+!thanks","@Lee","@I"],["递给","致谢"]);
  photoStory(["english.fltrp-wusi-six-lower-distinct-shopping-now","在英文购物对话中区分习惯、正在进行的事和当前需求","5-42","此刻需要什么？/1","meal","I usually buy tea. I'm looking.","~Today I need~ milk.","Milk","Tea","usually 表习惯，today 和 need 给出当下需求。"],["!tea+often","!milk+today","milk","tea"],["平常","今天"]);
  photoStory(["english.jieli6a-count-distinct-london-place-labels-in-a-spoken-list","按完整英文地名勾选听到的不同地点","5-43","完整站名是什么？/1","map","The train leaves ~North Park~.","Get off at ~Park Street~.","Park Street","North Park","下车听 get off at，两个地名虽然都有 Park，但组合不同。"],["train+!northPark","train+!parkSt","parkSt","northPark"],["出发","下车"]);
  photoStory(["english.jieli6a-keep-the-plan-question-apart-from-the-feeling-question","在英语关心对话中把感受问题和能否赴约的问题分开","5-44","哪句问能否赴约？/0","chat","~Can you still come~ at six?","~How are you feeling~ now?","The first line","The second line","come 和具体时间一起问能否出席。feeling 在问感受。"],["!#6+ask","!heart+ask","#6+ask","heart+ask"],["赴约","感受"]);
  photoStory(["english.jieli6b-buy-p31","从野餐购物对话区分已有和待购食品","5-45","野餐还得买什么？/1","meal","We ~already have~ eggs.","We ~still need~ apples.","Apples","Eggs","already have 和 still need 把备好与欠缺分开。"],["!egg*2+ok","!apple*2+basket","apple*2","egg*2"],["已有","仍需"]);
  photoStory(["english.jieli6b-letter-p50","从卡片对话辨认制卡目的","5-46","制卡的目的是什么？/0","page","It's ~to thank~ our teacher.","I made it ~on Sunday~.","Say thanks","Mark Sunday","不定式 to thank 说明目的。星期日是制作时间。"],["!thanks+teacher","!%7+card","thanks","%7"],["目的","日期"]);
  photoStory(["english.jieli6b-look-p1","从找人对话提取当下服饰","5-47","现在穿着什么？/0","people","She's ~wearing~ a red coat now.","She ~usually wears~ a black one.","A red coat","A black coat","找人看现在进行时，平时的衣服只作背景。"],["!redCoat+today","!blackCoat+often","redCoat","blackCoat"],["此刻","平常"]);
  photoStory(["english.listen-for-a-visit-place-action-and-reason","听英语旅行对话时记录去处、活动和印象","5-48","旅行印象怎样？/1","road","I climbed a hill in ~Bath~.","It was ~wonderful~.","Wonderful","Bath","第二句评价经历，第一句交代地点和活动。"],["!mountain+@Bath","!happy+star","happy+star","@Bath"],["地点","评价"]);
  photoStory(["english.match-a-lost-pet-to-a-description","从寻宠对话提取外貌特征","5-49","寻找的猫长什么样？/0","animal","My cat has a ~white tail~.","She sleeps in a ~black box~.","A white tail","A black tail","颜色要紧跟正确名词，black 描述盒子。"],["!whiteTail+eye","!darkBox+sleep","whiteTail","blackTail"],["猫尾","盒子"]);
  photoStory(["english.read-the-view-from-earth-or-space-in-an-english-caption","听读英语说明时分清地面和太空看到的景物","5-50","太空视角看到什么？/1","map","On the ~ground~ I saw a street.","From ~space~ I saw a blue planet.","A blue planet","A street","先锁定 from space，再记下所见。"],["road:!town","sky:!globe","globe","road"],["地面","太空"]);
  photoStory(["english.record-an-english-oral-history-interview-with-source-and-permission","在英语口述访谈中记录来源并核对使用许可","5-51","口述者允许做什么？/1","chat","~Jo~ told me a story.","“You ~may quote~ me in class.”","Quote in class","Publish online","may 给出许可，in class 限定使用场合。"],["!@Jo+talk","!class+quote","class+quote","laptop+globe"],["人物","许可"]);
  photoStory(["english.relay-a-stated-health-concern-and-confirmed-plan","听英语对话转述感受和已经确认的安排","5-52","已经敲定的安排/1","clock","I'm ~excited~ about the trip.","The bus is ~booked for eight~.","Bus at eight","Being excited","booked 确认时间和交通，excited 只表达感受。"],["!happy+travel","!bus+#8+ok","bus+#8","happy"],["情绪","预订"]);
  photoStory(["english.she54-six-lower-distinct-festival-interview","从同伴的英文节日访谈里区分两人共有和各自的经历","5-53","两人都做过什么？/1","people","I made a lantern ~and~ a cake.","I made a ~lantern too~, but no cake.","Make a lantern","Make a cake","too 和 but no 划出了两人经历的交集。"],["!lantern+cake","!lantern+noCake","lantern","cake"],["两项","共同"]);
  photoStory(["english.she54-six-upper-distinct-missing-shopping-item","根据英语备料对话找出还需购买的食品","5-54","还需购买什么？/0","meal","We ~need to buy~ carrots.","There are ~enough~ potatoes.","Carrots","Potatoes","need to buy 标出待购项，enough 表明已经足够。"],["!carrot+basket","!potato+ok","carrot","potato"],["需买","足够"]);
  photoStory(["english.yilin-6l-summer-message","从假期留言核对出发日和在外天数","5-55","要在外待多少天？/1","clock","We leave ~on the third~.","We'll be away ~for six days~.","Six days","Three days","on 引出出发日期，for 引出持续时间。"],["!date3+travel","!days6+home","days6","days3"],["日期","时长"]);
  photoStory(["english.yilin-6l-travel-reply","听懂朋友是换了交通工具还是增加一段行程","5-56","火车是否取消？/0","road","~After the train~, take a bus.","I'll meet you ~at the end~.","No, both legs stay","Yes, only the bus","after 表示追加一段行程，火车仍在前面。"],["!train+arrow+bus","!meetFlag+pair","train+bus","bus"],["换乘","终点"]);
  photoStory(["english.fltrp-seven-upper-distinct-because-notes","根据英语爱好访谈表中的问法分开原因与所学","5-57","学到了什么？/1","plant","I garden ~because~ it's relaxing.","I've ~learnt to~ care for trees.","Tree care","Relaxation","because 回答原因。learnt to 后面才是学到的技能。"],["plant+!calm","!tree+care","care+tree","calm"],["原因","学会"]);
  photoStory(["english.fltrp-seven-upper-distinct-dish-name","用英文餐桌对话区分菜名引起的误会与实际食材","5-58","馅里实际有什么？/0","meal","The filling is ~red bean paste~.","The name made me ~think of eggs~.","Red beans","Eggs","filling 直接给出馅料，think of 是听菜名产生的联想。"],["!redBeans+cake","!egg+think","redBeans","egg"],["实际","联想"]);
  photoStory(["english.fltrp-seven-upper-distinct-note-in-story","从英文故事里的一张留言辨认新的邀请","5-59","哪一句是新邀请？/1","page","~Thanks~ for last week's visit.","~Would you come~ again on Friday?","The second line","The first line","again 和 Friday 指向将来的拜访，上一句只是在致谢。"],["!thanks+past","!%5+invite","invite","thanks"],["回顾","邀请"]);
  photoStory(["english.fltrp-seven-upper-distinct-tact-script","读家庭对话文字稿分清拒绝安排和嫌弃家人","5-60","拒绝的是哪件事？/1","people","I ~love spending time~ with you.","I ~can't make~ dinner tonight.","Dinner tonight","All family visits","拒绝的时间和活动都有边界。第一句还表达了亲近。"],["!family+heart","night:table+!no","night:table","family+loop"],["珍惜","婉拒"]);
  photoStory(["english.pep-seven-lower-distinct-script-fix","从英语校规对话中提取提醒后的正确行动","5-61","听到提醒要做什么？/0","book","Please ~put your phone away~.","Oh, I thought I ~could use~ it.","Put it away","Use it","please 引出现在的要求，thought 描述过去的理解。"],["!phoneAway+palm","!phone+think","phoneAway","phone"],["提醒","原想"]);
  photoStory(["english.pep-seven-upper-distinct-owner-not-player","按英语访谈中的更正区分物主和擅长者","5-62","球拍是谁的？/1","sport","Jo plays well. Is it ~Jo's~?","No, it's ~Ben's~.","Ben's","Jo's","擅长不等于拥有。No 后的所有格纠正物主。"],["!@Jo+tennis+ask","!@Ben+tennis","@Ben+tennis","@Jo+tennis"],["提问","确认"]);
  photoStory(["english.sflep-seven-lower-distinguish-a-prior-plan-from-an-offer-made-now","从英语对话的决定时间分清原有计划和当场提议","5-63","哪件事是当场决定的？/0","clock","No seats? ~I'll stand~ then.","I ~booked~ the train yesterday.","Standing","Booking the train","then 承接现场情况，yesterday 表明订车票早已发生。"],["!standing+chair","!train+ticket","standing","train+ticket"],["临时","已定"]);
  photoStory(["english.she54-seven-lower-distinct-help-survey","在英文互助访谈中分清提供帮助与接受帮助的人","5-64","谁帮助了谁？/0","people","~Lee helped Kim~ with maths.","~Kim thanked Lee~ afterwards.","Lee helped Kim","Kim helped Lee","两个句子的主语变了，感谢的方向与帮忙相反。"],["@Lee+!digits+@Kim","@Kim+!thanks+@Lee","@Lee+arrow+@Kim","@Kim+arrow+@Lee"],["帮助","回谢"]);
  photoStory(["english.she54-seven-upper-distinct-job-interview-impression","在英文职业访谈中区分日常任务与个人感受","5-65","哪项是日常职责？/1","work","The work ~feels rewarding~.","I ~check the stock~ each day.","Checking stock","Feeling rewarded","each day 搭配实际工作动作，feels 表评价。"],["!happy+workBag","!stock+today","stock","happy"],["感受","职责"]);
  photoStory(["english.she54-seven-upper-distinct-keeping-a-hobby","在英文访谈中区分开始一项爱好与坚持下去的原因","5-66","坚持下去的原因/1","sport","I ~started~ because of a friend.","I ~keep going~ for the challenge.","The challenge","A friend","开始的契机和持续的动力分别跟着 started 和 keep going。"],["!pair+start","!challenge+loop","challenge","pair"],["开始","坚持"]);
  photoStory(["english.symptom-and-feeling-keep-speaker-and-evidence","转述英语对话时区分自述感受、他人观察和已确认信息","5-67","本人说的感受是什么？/0","chat","“~I'm nervous~,” says Fay.","Jo ~thinks~ Fay looks calm.","Nervous","Calm","Fay 自述紧张，Jo 只是觉得她看起来镇定。"],["@Fay+!nervous","@Jo+!calm","nervous","calm"],["自述","他人"]);
  photoStory(["english.yilin-seven-lower-distinct-neighbour-plans","从英文邻里周末对话区分日常习惯与即将实行的计划","5-68","这周末确定做什么？/1","plant","I ~usually~ read on Sundays.","~This Sunday~ I'm planting trees.","Plant trees","Read","指定日期和表示安排的进行时把计划从日常习惯中分出。"],["%7+!book","%7+!planting","planting","book"],["常规","本周"]);
  photoStory(["english.yilin-seven-upper-distinct-festival-preference","在英语节日对话中分清介绍的节日与最喜欢的节日","5-69","最喜欢的节日/1","chat","~Today I'll describe~ New Year.","My ~favourite~ is the Moon Festival.","Moon Festival","New Year","介绍对象与最爱可以不同，抓住 favourite。"],["!newYear+talk","!moon+heart","moon","newYear"],["介绍","喜爱"]);
  photoStory(["english.yilin-seven-upper-distinct-hobby-model","从英文爱好访谈中区分榜样、原因和活动安排","5-70","谁是学习榜样？/0","people","I draw ~like my uncle~. He's my hero.","I practise ~after school~.","My uncle","A schoolmate","like 引出模仿对象。放学后是时间信息。"],["!uncle+brush","!school+brush","uncle","student"],["榜样","时间"]);
  photoStory(["english.bnu-eight-lower-reading-attention-channel","从英文对话识别沟通工具带来的便利和干扰","5-71","哪一项造成干扰？/0","screen","~Alerts~ break my focus.","Video calls ~help~ us talk.","Alerts","Video calls","break my focus 指打断注意力，help 标记便利之处。"],["!alerts+focusLost","!video+pair","alerts","video"],["干扰","交流"]);
  photoStory(["english.fltrp-eight-lower-distinct-job-host","根据英语职业访谈回答为主持人补出对应问题","5-72","主持人该追问什么？/1","work","We know ~where~ you work.","“I ~repair bikes~ there.”","What do you do?","Where is it?","repair bikes 在回答工作内容。地点已经知道了。"],["!map+ok","!bike+tool","bike+tool","map+ask"],["已知","工作"]);
  photoStory(["english.fltrp-eight-upper-distinct-reluctant-yes","读英语对话文字稿时分清勉强同意与主动期待","5-73","听出了什么态度？/1","chat","“Do come with us.”","“~If I must~, I suppose.”","Reluctant assent","Eager interest","if I must 和 I suppose 让同意显得勉强。"],["!invite+pair","!reluctant+talk","reluctant","eager"],["邀请","回应"]);
  photoStory(["english.fltrp-eight-upper-distinct-talk-example","在英语访谈文字稿中把概括和随后的例子配对","5-74","举了哪一个具体例子？/0","page","~For example~, I run the book fair.","I like ~helping out~ at school.","The book fair","Helping at school","书展是具体活动，帮忙是在概括一类行为。"],["!bookFair+teacher","!school+heart","bookFair","school+heart"],["举例","意愿"]);
  photoStory(["english.hear-continuation-and-completion-in-choices-and-lists","听辨英语列举和选择问句的接续与结束","5-75","最后选哪两种之一？/1","meal","We have ~tea, juice and milk~.","Would you like ~tea or juice~?","Tea or juice","All three drinks","and 列库存，or 把最后的问题缩到两个选项。"],["!tea+juice+milk","!tea+or+juice","tea+or+juice","tea+juice+milk"],["清单","二选一"]);
  photoStory(["english.kepu8-lower-keep-outcomes-with-their-households","在英文风暴对话中分清不同家庭的情况","5-76","哪家停了电？/0","night","~The Li family~ lost power.","~The Wus~ lost a roof tile.","The Lis","The Wus","停电对应 lost power。两家在同一场风暴中的情况不同。"],["night:!@Li+unlit","!@Wu+tile","@Li","@Wu"],["停电","掉瓦"]);
  photoStory(["english.kepu8-lower-repayment-note-from-dialogue","从借款英语对话记录每月归还额","5-77","每月归还多少？/0","clock","I'll return ~twenty each month~.","I borrowed ~a hundred~.","Twenty","A hundred","each month 标出每期数目，borrowed 是借到的总额。"],["!coin20+month","!coin100+handBack","coin20","coin100"],["每月","总额"]);
  photoStory(["english.ljpep-eight-upper-distinct-hobby-reason","在英语爱好访谈里把活动、时段和意图分开记录","5-78","为什么画速写？/1","plant","I sketch birds ~at dawn~.","It's ~to remember~ their shapes.","Remember shapes","At dawn","to remember 引出意图，at dawn 是时段。"],["dawn:!bird+pen","!memory+bird","memory+bird","dawnSun"],["时间","目的"]);
  photoStory(["english.ljpep-eight-upper-distinct-object-meaning","从英语争执对话找出普通物品对当事人的特殊意义","5-79","物品为何重要？/1","work","It's an ~ordinary~ pencil.","It was ~my grandfather's~.","Family connection","High price","普通铅笔有特别的家庭来历，对话没把价值归于价钱。"],["!pencil+paper","!elder+pencil","elder+heart","money"],["物品","来历"]);
  photoStory(["english.ljpep-eight-upper-distinct-shopping-goal","在英语购物对话里区分能买得起和符合储蓄目标","5-80","买完能达到储蓄目标吗？/1","work","The bag leaves me ~four~ dollars.","I want to ~save five~. That's short.","No, a dollar short","Yes, just enough","剩余四元比目标五元少一元，买得起也可能影响储蓄目标。"],["!bag+$4","!save5+gap1","gap1","exact"],["余款","目标"]);
  photoStory(["english.pep-eight-lower-distinct-activity-or-purpose","从英文兴趣访谈辨认活动名称和参加目的","5-81","参加活动的目的/1","book","I'm in the ~book club~.","I joined ~to meet other readers~.","Meet readers","The book club","to meet 说明目的。club 只给出组织名称。"],["!book+group","!pair+talk+book","pair+book","book+group"],["活动","目的"]);
  photoStory(["english.pep-eight-lower-distinct-feelings-not-facts","从英文同伴争执对话区分触发事件、情绪与后续行动","5-82","争执后做了什么？/1","chat","Ben took my pen. I ~felt cross~.","~Then~ I asked for it back.","Asked for it back","Felt cross","先是物品被拿走，再出现情绪，then 后才是后续行动。"],["!angry+pen","!ask+pen","ask+pen","angry"],["感受","行动"]);
  photoStory(["english.pep-eight-lower-distinct-repair-promise","从英文和解对话中分开道歉、解释和以后承诺","5-83","以后怎样做？/0","chat","~I'll ask first~ next time.","~Sorry~, I thought it was mine.","Ask first","Assume it's mine","I'll 和 next time 表示承诺，thought 在解释先前的误会。"],["!ask+next","!think+sorry","ask","think"],["打算","解释"]);
  photoStory(["english.pep-eight-upper-distinct-guide-to-cook","根据英文听力文字稿的角色和动词识别话题切换","5-84","新话题转到什么？/1","work","The ~coach~ tells us to run.","~Now the cook~ shows us how to bake.","Baking","Running","人物从教练换成厨师，动作也从跑步换成烘焙。"],["!runner+coach","!cook+oven","oven","runner"],["原话题","新话题"]);
  photoStory(["english.sh8-help-use-english-plan-phrases-with-the-confirmation-shown-in-the-conversation","按对话中的确认信息把志愿计划与设想分开说","5-85","志愿计划已确认哪一项？/0","book","Our reading slot is ~confirmed~.","We ~might~ also clean the park.","Reading","Park cleanup","confirmed 给出确定事项。might 保留可能性。"],["!book+ok","park:!bin+maybe","book","bin"],["确定","可能"]);
  photoStory(["english.sh8-heritage-keep-a-present-craft-audience-distinct-from-a-possible-new-group","从英语工艺访谈区分已在参加的群体和以后可能加入的人","5-86","谁已经参与？/0","people","~Parents are weaving~ with us.","Teachers ~might join~ next term.","Parents","Teachers","进行时表示已经参与，下一学期可能参加的是教师。"],["!parents+weave","!teacher+maybe","parents","teacher"],["参与","可能"]);
  photoStory(["english.she-eight-lower-distinct-second-opinion","在英语选衣对话中辨认向同伴再次求证的说法","5-87","哪句在再次求证？/1","work","I ~like~ this jacket.","The blue one, ~right~?","The second line","The first line","句末 right 带问号，邀请同伴确认刚才的选择。"],["!jacket+heart","!blueTop+ask","blueTop+ask","jacket+heart"],["喜欢","确认"]);
  photoStory(["english.yilin-eight-lower-address-turn","在英语对话里分清怎样称呼与怎样问候","5-88","希望别人怎样称呼？/1","chat","~Good morning~!","Please ~call me~ Alex.","Alex","Good morning","call me 给出希望使用的称呼。第一句只是问候。"],["!dawnSun+wave","!@Alex+talk","@Alex","dawnSun+wave"],["问候","称呼"]);
  photoStory(["english.yilin-eight-lower-change-collocation","用英语城市访谈中的搭配区分吸引人才与赢得荣誉","5-89","城市吸引了什么？/0","map","The city ~attracts artists~.","It ~wins awards~ for its parks.","Artists","Awards","attracts 的宾语是人，wins 的宾语才是奖项。"],["town+!artist","park:!trophy","artist","trophy"],["吸引","获得"]);
  photoStory(["english.yilin-eight-upper-distinct-diy-match","从英文手作对话匹配作品和所需活动","5-90","编篮子用哪个动作？/0","work","~Weave~ strips to make a basket.","~Fold~ paper for the bird.","Weave","Fold","动作与作品配对，编织对应篮子，折纸对应小鸟。"],["!weave+basket","!fold+bird","weave","fold"],["编织","折叠"]);
  photoStory(["english.yilin-eight-upper-distinct-talent-habit","用英语学习对话区分天赋判断与实际练习行为","5-91","具体练习行为是什么？/1","book","“She's ~talented~,” they say.","She ~writes a page~ each day.","Writes a page","Is talented","writes 指可观察的行动。talented 是他人的评价。"],["!star+talk","!write+today","write","star"],["评价","做法"]);
  photoStory(["english.yilin-eight-upper-distinct-weather-preference","在英语季节对话中区分当天状况和通常偏好","5-92","通常更喜欢什么季节？/0","sun","I ~prefer winter~.","It's hot ~today~.","Winter","Summer","prefer 直接表达偏好，today 只说当天状况。"],["winter:!snowflake+heart","!sun+today","snowflake","sun"],["偏好","当天"]);
  photoStory(["english.bnu-nine-upper-keep-a-viewers-history-apart-from-film-judgements","听英文改编作品访谈时分栏记录接触原著的经历和影片褒贬","5-93","怎样评价改编电影？/1","screen","I ~read the book~ last year.","I ~found the film slow~.","It felt slow","I read the book","第二句是影评。第一句只是交代读原著的经历。"],["!book+past","!film+slow","film+slow","book"],["经历","评价"]);
  photoStory(["english.fltrp-nine-upper-distinct-reuse-method","根据英语访谈文字区分拆解再制和保留物体另作新用","5-94","怎样处理了这个瓶子？/1","work","Did you ~break it up~?","No. I ~kept it whole~ as a vase.","Reused it whole","Took it apart","No 否认拆解，kept it whole 表示保留整体改变用途。"],["!pieces+ask","!bottle+flower","bottle+flower","pieces"],["提问","确认"]);
  photoStory(["english.fltrp-wusi-nine-distinct-prediction-list","在英文未来旅行访谈前区分交通、住宿和活动预测","5-95","预测将住在哪里？/0","road","We ~might stay~ in a floating hotel.","We ~could travel~ by air taxi.","Floating hotel","Air taxi","stay 搭配住宿地点。两句都是预测，交通不能填入住宿。"],["sea:!hotel","!airCar+skyPin","hotel","airCar"],["住宿","交通"]);
  photoStory(["english.lujiao-pep-wusi-nine-whole-distinct-spectators","在英文观赛对话中分清本人和家人的选择","5-96","谁想看篮球赛？/0","sport","~I~ want to watch basketball.","~My dad~ prefers tennis.","The speaker","The speaker's dad","I 与父亲各有选择，先听主语再记项目。"],["!@I+ball","@Dad+!tennis","@I","@Dad"],["本人","父亲"]);
  photoStory(["english.pep-nine-upper-distinct-admiration-motive","在英文敬佩人物对话中把事实与个人志向分开","5-97","哪一项是个人志向？/1","people","My aunt ~teaches~ science.","~I hope to~ teach too.","Teach one day","My aunt's job","hope to 指未来愿望。第一句陈述现在的工作。"],["!teacher+science","!wish+teacher","wish+teacher","teacher+science"],["亲属","志向"]);
  photoStory(["english.pep-nine-upper-distinct-correction-effective-time","从英文对话纠正语中确定最后确认的时间","5-98","更正后几点见面？/1","clock","Let's meet at ~five~.","Sorry, ~I mean six~.","Six","Five","I mean 标记修正，后一时刻替换原来的五点。"],["!#5+pair","!#6+loop","#6","#5"],["原话","改口"]);
  photoStory(["english.sflep-nine-lower-distinguish-mother-tongue-from-bilingual-ability","读英语访谈时分清母语占比与能使用两种语言的比例","5-99","会用两种语言的占比/0","bars:60:35","~Sixty percent~ use two languages.","~Thirty-five percent~ grew up with A.","60 percent","35 percent","use two 是使用能力，grew up with A 是成长语言背景。"],["!pct60+talk","!pct35+home","pct60","pct35"],["使用","成长"]);
  photoStory(["english.sflep-nine-lower-share-a-paper-by-depth-of-reading","根据英语读报对话区分浏览标题和细读版面并安排分阅","5-100","想细读哪一版？/1","book","I'll ~skim~ the headlines.","Pass me sports ~to read closely~.","Sports","Headlines","skim 是浏览。to read closely 指出细读目的和版面。"],["!news+speed","!sportNews+clue","sportNews","news"],["浏览","细读"]);
  photoStory(["english.sh9-food-compare-a-diet-description-with-whats-on-one-meal-record","把英文对话中的餐次记录与笼统自述对照","5-101","当天有没有吃早餐？/1","meal","“I ~always~ have breakfast.”","“But ~today I skipped it~.”","No","Yes","概括中说 always，具体到今天的记录给出了例外。"],["!table+week","!table+no","table+no","table+ok"],["通常","今天"]);
  photoStory(["english.she54-nine-lower-hobby-phrases","从英语对话分清开始一项爱好与继续原有活动","5-102","新开始的是哪一项？/0","sport","I ~took up~ tennis in May.","I ~still~ go swimming.","Tennis","Swimming","took up 表明开始，still 说明原有活动还在继续。"],["!tennis+start","!pool+loop","tennis","pool"],["新学","继续"]);
  photoStory(["english.yilin-nine-upper-distinct-quiet-credit","根据英文对话区分谦虚和缺少自信","5-103","哪一句承认自己能做到？/1","chat","“Your talk was excellent!”","“Thanks. ~I can do it~ with practice.”","The reply","The praise","回答承认自己能做到，同时提到练习。没有否定自己的能力。"],["!clap+talk","!ok+loop","ok+loop","clap"],["赞美","回应"]);

  // Message selection. The leading ! marks the object to magnify.
  photoStory(["english.fltrp-eight-lower-distinct-advice-pair","在英语邮件摘要中把困难与对应建议配成一组","12-0","0","给遗忘物品的困难配建议/work","I often ~forget my lunch~.","My friend is late for school.","Pack it the night before.","Catch an earlier bus.","只回应来信人的午餐问题，公交建议更适合另一件事。"],["!lunchBox+missing","school+!late","night:lunchBox+bag","bus+early"],["忘带","迟到"]);
  photoStory(["english.yilin-5u-neighbor-step","从邻里来信追踪建议和双方的后续行动","12-1","1","记录邻居已经采取的行动/people","I suggested we ~share the gate~.","The neighbours ~made a timetable~.","They made a schedule.","I offered an idea.","建议是第一步。后续实际行动要保留执行者。"],["!gate+idea","!schedule+group","schedule","gate+idea"],["建议","实行"]);
  photoStory(["english.follow-a-problem-suggestion-and-response-in-an-english-message","在英语短文和回信中配对困难、建议与实际跟进","12-2","1","找回信里的实际跟进/book","“Try reading in pairs.”","“We ~tried it on Monday~.”","They gave it a try.","They only got advice.","tried 和具体日期表明建议已经实施。"],["!book+pair+idea","%1+!book+pair","pair+book+ok","idea"],["建议","尝试"]);
  photoStory(["english.sh9-better-me-label-empathy-understanding-advice-and-closing-in-a-reply","辨认英文回信中的同理、复述问题、建议和结尾","12-3","0","找表示理解的开头/chat","“That ~sounds hard~.”","“Make a list. ~Best wishes~.”","I see how hard it is.","Write it down.","复述感受能表达理解，命令式才是下一步建议。"],["!ear+heart","!list+letter","ear+heart","list+pen"],["理解","指令"]);
  photoStory(["english.fltrp-wusi-seven-lower-distinct-modal-context","用英语复习短文中的理由判断建议是否需要否定","12-4","0","按理由决定是否加否定/book","~Noise~ keeps me from reading.","I have a pencil and paper.","Don't play loud music.","Play loud music.","噪音干扰阅读，建议应减少噪音，所以加否定。"],["!loud+book","!pencil+paper","quiet","loud"],["干扰","文具"]);
  photoStory(["english.pep-three-lower-distinct-animal-menu","读英文动物餐桌故事时分清每个角色的饮食建议","12-5","1","给兔子选故事中的食物/animal","The cat says, “Fish for me!”","The ~rabbit~ asks for ~leaves~.","Offer it leaves.","Give it fish.","先找说话角色再匹配食物。这里按故事台词选择。"],["!cat+fish","!rabbit+leaf","leaf","fish"],["小猫","兔子"]);
  photoStory(["english.beijing-five-lower-match-a-study-strategy-to-a-specific-difficulty","用英语说明为哪种学习困难试了什么办法并核对效果","12-6","1","找检验方法效果的记录/book","I used cards for ~new words~.","I ~recalled eight~ instead of four.","Recall rose by four.","I used word cards.","使用卡片是方法，前后记住的数量才用来核对效果。"],["!cards+book","!score8+up","score8+up","cards"],["做法","结果"]);
  photoStory(["english.follow-conditional-english-habit-advice-for-the-right-person","听英语生活建议时保留适用人、条件和时段","12-7","0","保留建议的对象和时段/clock","~New pupils~ can ask ~at lunch~.","Parents can email after school.","Ask at lunch if new.","All can ask any time.","只对新同学说的午间安排不能推广给所有人。"],["!student+lunchBox","!parents+mail","student+lunchBox","crowd+week"],["新同学","家长"]);
  photoStory(["english.jieli5a-time-distinguish-the-obstacle-and-the-response-in-a-picture-story","从图画故事分开角色的困难和后来采取的办法","12-8","1","图画结尾用的办法/road","Bo couldn't ~find the gate~.","He ~followed the arrows~.","Follow the signs.","Get lost.","迷路是困难，顺着箭头走是解决办法。"],["!gate+missing","!direction+gate","direction","missing"],["困难","解决"]);
  photoStory(["english.pep-five-upper-original-advice-examples","区分生活建议和举出的例子","12-9","0","摘录一般建议/plant","~Spend time outside~ each day.","~For example~, walk in the park.","Go outdoors daily.","Only walk in parks.","for example 引出做法之一，没有限制只能在公园。"],["!outside+today","park:!child","outside+week","park:lock"],["总体","举例"]);
  photoStory(["english.pep-five-upper-original-letter-place","按来信中的地点找准需要解决的问题","12-10","1","图书室来信该处理哪件事？/book","It's cold in the hall.","The ~library~ has ~no seats~ left.","Add reading seats.","Heat the hall.","地点是题目条件，把建议留给图书室。"],["!hall+cold","books:!chair+no","books:chair+plus","hall+sun"],["门厅","图书室"]);
  photoStory(["english.pep-five-upper-original-offer-one-step","针对同伴眼前的困难提出一项帮助","12-11","1","回应现在遇到的困难/map","I had a map yesterday.","I ~can't find Room 2~ now.","I'll show you the way.","Buy a map next year.","now 指眼前需要，可以提出带路。"],["!map+past","!room2+missing","map+arrow","map+money"],["过去","当前"]);
  photoStory(["english.pep-five-upper-original-should-habit","用 should 回应同伴关于生活习惯的提问","12-12","0","用 should 回应习惯问题/night","“I ~stay up late~. Any ideas?”","“I have a blue clock.”","You should go to bed earlier.","You should buy a clock.","针对晚睡提出作息建议。时钟颜色与困难无关。"],["night:!late","room:!blueClock","bed+early","blueClock+money"],["习惯","物品"]);
  photoStory(["english.pep-five-upper-original-who-to-ask","按学校建议判断什么时候向谁求助","12-13","0","按校内通知选求助人和时间/people","~At break~, ask the ~duty teacher~.","The office opens at four.","Teacher at break.","Office at break.","把同一条通知中的时间和对象一起写出。"],["!teacher+breakTime","!office+#4","teacher+breakTime","office+breakTime"],["课间","开放"]);
  photoStory(["english.beijing-six-upper-separate-a-bike-incident-from-advice","把英文骑行情境中的已发生事件和安全建议分开","12-14","1","抄下骑行建议/road","I ~rode~ along the path.","“~Slow down~ at the gate.”","Go slowly at the gate.","I rode on the path.","祈使句提出建议，过去时讲已经发生的事。"],["road:!bike","!slow+gate","slow+gate","bike"],["经历","建议"]);
  photoStory(["english.energy-advice-less-after-an-action-keeps-the-same-object","从 drive less 一类英语建议读出哪种行动变少","12-15","0","什么行动应变少？/road","“~Drive less~ for short trips.”","“We can ~walk more~.”","Less driving.","Less walking.","less 修饰 drive，第二句的 more 和 walk 相连。"],["!car+down","!child+up","car+down","child+down"],["减少","增加"]);
  photoStory(["english.energy-discussion-tell-advice-from-a-possible-action","听读英语用能讨论时分辨总体建议和可选做法","12-16","0","找节能的总体建议/sun","“Let's ~use less power~.”","“We ~could~ switch off a lamp.”","Save energy.","Only change one lamp.","could 说明可选做法，总目标是少用电。"],["!power+down","!unlit+palm","power+down","lamp+once"],["总体","示例"]);
  photoStory(["english.fj6b-care-p13","在安慰后补足一个可行动的建议","12-17","1","在安慰之后补一步行动/chat","“It'll be OK.”","“I ~can't start my letter~.”","Write a greeting first.","Don't worry.","再次安慰还没有给出做法，先写称呼就能开始。"],["!heart+talk","!letter+missing","letter+wave","heart"],["安慰","难处"]);
  photoStory(["english.fj6b-help-p10","给搬东西的人提出帮助","12-18","0","主动提出搬运帮助/work","“These ~boxes are heavy~.”","“The room is blue.”","Shall I carry one?","What colour is it?","Shall I 主动提出可以实施的帮忙行动。"],["!box*2+heavy","room:!blue","box+palm","paint+ask"],["重物","颜色"]);
  photoStory(["english.fj6b-party-p58","用英语向伙伴提出建议","12-19","1","邀请同伴一起想办法/people","“We are on the same team.”","“We ~need a place to meet~.”","Let's meet by the gate.","I met Tom yesterday.","Let's 加地点构成共同提议，过去经历不能解决碰面地点。"],["!team+ok","!map+ask","pair+gate","@Tom+past"],["成员","需求"]);
  photoStory(["english.fj6b-party-p63","检查建议里是否有具体行动","12-20","0","选能马上执行的步骤/book","“Where can I ~write my plan~?”","“Good planning matters.”","List tasks on a page.","Be a better planner.","动作和落笔位置都具体，评价性口号还不好照做。"],["!pen+ask","!idea+star","pen+list","idea+star"],["写在哪","评价"]);
  photoStory(["english.jieli6a-record-two-suggestions-for-one-speakers-problem","整理英语建议表时保留同一困难的多条对策","12-21","1","同一困难有几种对策？/clock","“I keep missing the bus.”","“~Set an alarm or leave earlier~.”","Two possible actions.","One action only.","or 连着设闹钟和早出门两个不同做法。"],["!bus+late","!alarm+or+early","alarm+early","alarm"],["难处","选择"]);
  photoStory(["english.jieli6a-separate-observation-from-a-sports-suggestion","分清英语现场描述与体育活动建议","12-22","1","找运动建议/sport","“The court is ~empty~.”","“~Why not~ play tennis?”","Try tennis.","The court is empty.","第一句描述场地，Why not 提出建议。"],["!court+empty","!tennis+ask","tennis","court"],["情况","建议"]);
  photoStory(["english.jieli6b-way-p10","从学习建议中提取实际做法","12-23","0","提取实际学习做法/book","“~Read each word aloud~.”","“This can improve your English.”","Say the words aloud.","Improve your English.","读出每个词是具体动作，进步只是预期结果。"],["!talk+book","!english+up","book+talk","english+up"],["动作","目标"]);
  photoStory(["english.pep-six-upper-original-class-meeting-note","把班会主题和同伴建议分别记下","12-24","1","记下同学提出的办法/plant","Class topic · A greener school","Mia said, “~Reuse our paper~.”","Use paper again.","A greener school.","标题交代主题。署名发言提出用纸建议。"],["!school+leaf","!paper+loop","paper+loop","school+leaf"],["主题","提议"]);
  photoStory(["english.pep-six-upper-original-feeling-or-advice","把同伴说出的感受与收到的建议分开","12-25","0","先记录本人感受/chat","“I ~feel lonely~ after school.”","“You could join our club.”","Feeling lonely.","Joining a club.","feel 后是本人感受，could 给出伙伴建议。"],["!lonely+school","!group+invite","lonely","group+invite"],["感受","建议"]);
  photoStory(["english.pep-six-upper-original-guide-useful-step","给生活指南补上一条能照做的建议","12-26","1","给生活指南补具体动作/map","Plan your trip well.","“I ~don't know which stop~.”","Mark the stop on your map.","Plan better.","在地图上标站名有对象、有动作，照着就能做。"],["!map+idea","!station+missing","map+pinNow","map+idea"],["笼统","难处"]);
  photoStory(["english.pep-six-upper-original-signed-advice","按署名评论给有具体需求的人选建议","12-27","0","按署名给 Ray 回信/book","~Ray~ · I ~lose my place~ in books.","Kim · I forget the date.","Use a bookmark.","Set a date alert.","书签回应读到哪里，提醒日期是给另一位留言者的建议。"],["!@Ray+book+missing","!@Kim+date3+missing","bookmark+book","date3+alarm"],["署名","署名"]);
  photoStory(["english.fltrp-seven-lower-distinct-problem-response","在英语自然保护表中配对环境变化和对应行动","12-28","1","按栖息地变化选保护行动/plant","The town needs more signs.","The pond has ~lost its reeds~.","Restore pond plants.","Paint road signs.","要回应的是池塘植被减少，行动需直接指向该变化。"],["!town+sign","lake:!reeds+no","lake:reeds","sign+brush"],["城镇","池塘"]);
  photoStory(["english.fltrp-seven-lower-distinct-screen-plan","给英语问题解决图匹配时间失控的迹象和改法","12-29","0","处理用时超出计划/clock","My ~ten-minute~ game took ~an hour~.","I play with a friend.","Set a ten-minute timer.","Find a new teammate.","对比计划和实际时长，提示结束时间更切题。"],["!hour+game","!pair+game","timer10","pair+game"],["超时","同伴"]);
  photoStory(["english.fltrp-seven-lower-distinct-targeted-advice","用英文给休闲建议补出切题的好处","12-30","1","给散步建议配理由/road","“You could walk in the park.”","“I ~want some fresh air~.”","It gets you outside.","It helps you buy books.","理由需指向诉求，公园散步提供户外时间。"],["park:!child","!wind+heart","outside","book+money"],["建议","理由"]);
  photoStory(["english.fltrp-seven-upper-distinct-advice-handoff","从英语问答的追问中辨明建议的下一步","12-31","1","接着该向谁确认？/chat","“Try joining a team.”","“Which one? ~Ask the coach~.”","Talk to the coach.","Ask every visitor.","追问把宽泛建议落到下一位可以询问的人。"],["!team+ask","!coach+talk","coach+talk","crowd+ask"],["尝试","求证"]);
  photoStory(["english.fltrp-seven-upper-distinct-first-day-map","把英语入学问题分成已有信息、待查问题和查找办法","12-32","1","为入学待查项选来源/page","“I know my room number.”","“Where is it? ~Check the map~.”","Use the school map.","Find my room number.","房间号已经知道，位置才是待解决的问题。"],["!door+digits","!map+ask","school+map","door+digits"],["已知","待查"]);
  photoStory(["english.read-a-balance-advice-text-by-testing-the-limit","阅读休闲建议时核对主张适用的条件和限度","12-33","0","保留休闲建议的条件/sun","“~If it is dry~, try a picnic.”","“I often have free time.”","Picnic on a dry day.","Picnic in any weather.","if 从句给出天气条件，不能在转述中删去。"],["day:!basket","!free+clock","day:basket","rain:basket"],["条件","时间"]);
  photoStory(["english.respond-to-a-friendship-post-with-a-feasible-optional-step","用英语回帖回应同伴的顾虑并提出一步可选行动","12-34","0","回应担忧并留出选择/chat","“I ~fear speaking to a crowd~.”","“There is a school talk.”","Try one friend first if you like.","You must speak to all.","从一个听众开始，if you like 保留对方选择。"],["!nervous+crowd","!school+mic","pair+talk","crowd+talk"],["担忧","事件"]);
  photoStory(["english.she54-seven-lower-distinct-needed-help","按英文助人场景匹配对方需要和可行的行动","12-35","1","按具体需要提供帮助/work","“My bag is light.”","“I ~can't reach the shelf~.”","Can I get it for you?","Let me carry your bag.","帮助够到东西才对应困难，不要只看见 bag 就提搬包。"],["!bag+feather","books:!highShelf+ask","highShelf+palm","bag+palm"],["轻重","够不到"]);
  photoStory(["english.she54-seven-lower-distinct-tree-advice","把英文护树报告中的建议配回提出者和理由","12-36","0","配回护树建议的提出者和理由/plant","~Jo~ · Fence it to ~protect roots~.","Ana · Add a name tag.","Jo wants to guard roots.","Ana wants to guard roots.","署名和目的短语在同一条发言中。"],["!@Jo+fence+root","!@Ana+nameTag","@Jo+root","@Ana+root"],["保护","标记"]);
  photoStory(["english.she54-seven-upper-distinct-first-attempt-plan","按困难、办法和感受规划英文尝试故事","12-37","1","找尝试后的感受/sport","“I tried a smaller ball.”","“~Afterwards~ I ~felt proud~.”","I was proud.","I changed the ball.","先写尝试的办法，之后的感受用 felt 引出。"],["!smallBall+hand","!proud+past","proud","smallBall"],["尝试","感受"]);
  photoStory(["english.she54-seven-upper-distinct-invention-outline","用问题、灵感和办法概括英文发明故事","12-38","1","分清灵感和最后办法/work","Burrs gave her ~an idea~.","She ~made a clip~ for loose cords.","She built a clip.","She noticed burrs.","看到带钩的果实带来灵感，制成夹子才是解决方案。"],["!burr+idea","!clip+cord","clip+cord","burr"],["灵感","成果"]);
  photoStory(["english.she54-seven-upper-distinct-review-ending","用已有评价写影评结句并保留观影建议的适用对象","12-39","0","给影评限定推荐对象/screen","“~Fans of slow stories~ may like it.”","“I saw it twice.”","Try it if you like slow films.","Everyone will love it.","结尾建议保留原先的观众偏好和可能性。"],["!slow+film+heart","!film+twice","slow+heart","crowd+heart"],["受众","次数"]);
  photoStory(["english.yilin-seven-lower-distinct-neighbour-speech","为英文社区演讲补充有次序的行动建议","12-40","1","社区行动的下一步/people","“First list the jobs.”","“~Then~ choose a team for each.”","Assign the teams.","List the jobs again.","then 指向第二步，不能把第一步原样重做。"],["!list+once","!team+arrow+list","team+list","list+loop"],["第一步","接下来"]);
  photoStory(["english.check-if-a-friend-wants-listening-or-advice","用英语先确认朋友需要倾听还是建议","12-41","0","首先确认朋友的需要/chat","“Can I ~talk about my day~?”","“I have a plan for tomorrow.”","Listen or offer ideas?","Here's what you must do.","朋友只提出想说话，可以先确认是否还希望得到建议。"],["!talk+ask","!tomorrow+list","ear+or+idea","palm+lock"],["需要","计划"]);
  photoStory(["english.fltrp-eight-upper-distinct-advice-table","把英文网络建议里的限制和准许对象同时填入表内","12-42","1","记录获准使用的对象/screen","The site is ~closed to visitors~.","~Only members~ can post.","Members only.","Every visitor.","closed to 限制访客，only 标明谁有发帖权限。"],["!visitor+shut","!member+post","member","visitor"],["限制","权限"]);
  photoStory(["english.fltrp-eight-upper-distinct-guide-pair","在英语相处指南中使每条办法回应明确困难","12-43","0","回应轮流发言的困难/people","“We ~talk at the same time~.”","“Our room is small.”","Take turns speaking.","Move to another room.","问题涉及发言时序，轮流说话直接回应。"],["!overlap","room:!small","pairedTalk","room+right"],["同时","地点"]);
  photoStory(["english.fltrp-wusi-eight-upper-distinct-reasoned-reply","在英语同伴回帖中把演讲困难、建议和理由对应起来","12-44","0","给演讲问题配改进办法/chat","“They ~can't hear~ my speech.”","“I like my title.”","Speak up and check the back row.","Change the title.","听不清要检查声音能否传到后排，标题不解决音量问题。"],["!ear+no","!title+heart","loud+backRow","title+pen"],["音量","题目"]);
  photoStory(["english.kepu8-learner-reply-to-the-right-thread-with-a-checkable-first-step","按英文留言板的问题回复，把第一步和核查办法说具体","12-45","1","写出第一步和检查办法/book","“I need to revise.”","“I ~mix up~ these ~two words~.”","Make two cards and test both.","Try harder.","制两张对照卡是第一步，再分别测试就能核查效果。"],["!book+loop","!cards+missing","cards+test","effort"],["一般","困难"]);
  photoStory(["english.ljpep-eight-upper-distinct-advice-turn","区分英语模拟问诊中的情况陈述、求建议和给建议","12-46","1","识别在询问建议的句子/chat","“I feel tired.”","“~What should I do~?”","A request for advice.","A report of a feeling.","第一句陈述感受，问句才在征求建议。"],["!tired","!ask+talk","ask","tired"],["感受","求建议"]);
  photoStory(["english.ljpep-eight-upper-distinct-opinion-advice","区分英语倾诉对话里朋友的解释和建议","12-47","0","找朋友作出的解释/chat","“Maybe she ~missed your call~.”","“You could send a note.”","She may have missed it.","Write a note.","maybe 引出对原因的推想，could 建议接下来的行动。"],["!phone+maybe","!note+pen","phone+maybe","pen+note"],["推测","建议"]);
  photoStory(["english.log-a-temporary-digital-service-failure-and-its-specific-workaround","分清一次系统故障、备用做法和服务能力","12-48","1","记录一次故障后的备用做法/screen","The screen ~went blank~ once.","We ~used the paper map~.","Use a printed map.","The service never works.","一次黑屏只能说明本次故障。用纸图是这次采用的备用方案。"],["!blankScreen+once","!map+paper","map+paper","blankScreen+never"],["故障","备用"]);
  photoStory(["english.pep-eight-lower-distinct-letter-cultural-benefit","从英语来信的文化建议中找出作者解释的好处","12-49","1","找文化建议带来的好处/people","“Ask your host what to bring.”","“~That helps avoid mistakes~.”","Avoid a mix-up.","Ask about a gift.","that 回指建议，helps 后写出了预期好处。"],["!gift+ask","!ok+shield","shield+ok","gift+ask"],["做法","益处"]);
  photoStory(["english.pep8-communicate-infer-the-reader-from-the-problem-in-the-opening","从英文建议文开头写出的困难判断目标读者","12-50","0","这篇指南写给哪类读者？/book","“Do you ~lose track of new words~?”","“Here are three tips.”","Vocabulary learners.","All sports fans.","开头点出记词困难，能据此确定建议面对的读者。"],["!cards+missing","!idea*3","cards+book","team+heart"],["受众","内容"]);
  photoStory(["english.pep8-distinguish-a-request-for-advice-from-the-reply","分清英语对话中谁在求建议、谁在回应","12-51","1","谁在回应求助？/chat","~Ben~ · How can I get there?","~Sue~ · You could take a bus.","Sue gives advice.","Ben gives advice.","Ben 问办法，Sue 用 could 回应。"],["!@Ben+ask","!@Sue+bus","@Sue+talk","@Ben+talk"],["问路","回应"]);
  photoStory(["english.sflep-eight-upper-separate-heard-strategies-from-an-added-idea","听英语建议时区分原话提到的办法和讨论时自己补充的主意","12-52","0","找原话中的方法/book","The ~speaker~ said, “~Read twice~.”","My own idea is to draw a map.","Read it twice.","Make a map.","只转述说话人给出的办法，自己的补充需另列。"],["!book+twice","!map+idea","book+twice","map+pen"],["原话","自想"]);
  photoStory(["english.sh8-body-give-and-accept-specific-presentation-feedback-with-a-checkable-next-step","用英语给出并回应一条可检查的演讲改进建议","12-53","1","给演讲加可核查的目标/clock","“My speech is too long.”","“It must ~fit two minutes~.”","Time it and cut to two minutes.","Make it nicer.","时限可以用计时结果复核。nicer 没有给出检查办法。"],["!mic+hour","!timer2+mic","timer2+cut","star+mic"],["问题","目标"]);
  photoStory(["english.sh8-learn-by-doing-select-and-revise-time-sensitive-advice-after-a-deadline-changes","根据时间条件变化改写英语建议的对象和做法","12-54","0","按变化后的时段改写/clock","“~Now~ Jo is ~free at noon~.”","“Jo used to be free at nine.”","Ask Jo to come at noon.","Ask Jo to come at nine.","used to 属于过去，now 说明现有的安排。"],["@Jo+!#12","@Jo+!#9","@Jo+#12","@Jo+#9"],["现在","过去"]);
  photoStory(["english.she-eight-lower-distinct-reply-diagnosis","由英语匿名回帖的对象和建议反推原帖困扰","12-55","1","从回帖反推可能的困难/clock","“Hi, new classmate!”","“~Set two alarms~ to wake in time.”","Maybe they wake late.","They dislike reading.","从建议的直接用途倒推原困扰，仍用 maybe 保留不确定。"],["!student+wave","!alarm*2","late","book+no"],["招呼","线索"]);
  photoStory(["english.she-eight-lower-distinct-suggestion-tone","给英语求助帖写出尊重对方选择的具体建议","12-56","0","尊重对方选择的建议/chat","“I'm ~not ready for a big group~.”","“They practise on Friday.”","Try a pair if you want.","Join the whole group now.","两人练习符合目前限制，也让同伴自己决定。"],["!nervous+crowd","%5+!practice","pair+open","crowd+lock"],["意愿","日期"]);
  photoStory(["english.she54-eight-upper-distinct-complaint-detail","向英语客服描述具体故障并配对针对性的建议","12-57","0","向客服说明具体故障/screen","“The ~print button does nothing~.”","“I use it at school.”","Check the print button.","Change the school name.","明确哪一个控件和什么现象，才便于提出针对性核查。"],["!printer+no","!school+laptop","printer+clue","school+pen"],["故障","地点"]);
  photoStory(["english.she54-eight-upper-distinct-team-advice","读英文求助卡把队内困难与具体合作建议配对","12-58","1","处理队里分工重复/people","“We have enough players.”","“~Two people did the same job~.”","List a name for each task.","Add more players.","重复劳动要把任务和负责人对应，新增队员不能直接解决。"],["!team+ok","!pair+sameJob","list+assign","group+plus"],["人够","重复"]);
  photoStory(["english.yilin-eight-upper-distinct-ocean-proposal","用英语倡议书的受众和问题决定建议内容","12-59","1","向读者发出合适的倡议/plant","“To all pupils in this school.”","“~Litter~ covers our ~playground~.”","Use the playground bins.","Redesign the entire town.","建议要在受众能做的范围内，并指向操场垃圾。"],["!student+school","!litter+court","court+bin","town+tool"],["对象","问题"]);
  photoStory(["english.yilin-eight-upper-distinct-panda-measure","从英语保护动物文章中分清生境压力和已采取的措施","12-60","1","找已经实行的保护措施/animal","The birds ~lost nesting places~.","The team ~put up nest boxes~.","Boxes were added.","More trees were lost.","第一句是生境压力，过去时 put up 对应已经落实的行动。"],["!bird+missing","!nestBox+group","nestBox*2","tree+down"],["失去","行动"]);
  photoStory(["english.yilin-eight-upper-distinct-school-proposal","给英语校园建议信补齐问题、改动和预期作用","12-61","0","补全改动和预期效果/book","“It's ~hard to find books~.”","“There are windows on both sides.”","Add labels to help us search.","Paint the windows.","图书标签回应查找困难，to help 说明希望达到的效果。"],["books:!book+ask","!window*2","book+nameTag","window+brush"],["问题","布局"]);
  photoStory(["english.yilin-eight-upper-distinct-study-cause","将英文学习建议与它针对的实际问题配对","12-62","1","给易混近义词挑方法/book","“I can spell both words.”","“Their ~meanings confuse me~.”","Compare two example sentences.","Copy the spelling ten times.","已经会拼，当前要通过例句对照词义。"],["!cards+ok","!meaning+missing","lines+clue","cards+times10"],["拼写","含义"]);
  photoStory(["english.yilin-eight-upper-distinct-suggest-gerund","把英语校园建议中的行动写成 suggest 后的正确形式","12-63","0","给 suggest 补正确动词形式/page","“I ~suggest~ ... a new sign.”","“It's for the library.”","putting up","to put up","这里 suggest 直接接动作，使用动名词 putting up。"],["!suggest+sign","!book+sign","ing+sign","toInf+sign"],["搭配","地点"]);
  photoStory(["english.fltrp-wusi-nine-distinct-advice-tone","给英文回信配上语气适当且针对具体问题的建议","12-64","0","给紧张的同伴写得体建议/chat","“I'm ~nervous about my talk~.”","“Our class meets at ten.”","Could you rehearse with me?","Stop being silly.","温和邀请排练，比评价对方更能回应困难。"],["!nervous+mic","!#10+group","mic+pair","angry+talk"],["紧张","时间"]);
  photoStory(["english.fltrp-wusi-nine-distinct-homework-pair","用英语作业安排建议回应不同的计划困难","12-65","1","安排作业的第一步/clock","“I know what to do.”","“I ~forget when it is due~.”","Put dates on a calendar.","Ask for another task.","到期日才是遗忘的内容，日历能把任务和日期对齐。"],["!list+ok","!calendar+missing","calendar+pen","list+plus"],["已知","待记"]);
  photoStory(["english.lujiao-pep-wusi-nine-whole-distinct-plastic","给英文塑料材料说明区分问题段和解决办法段","12-66","1","把文字放进解决办法段/plant","“Plastic cups ~pile up~.”","“~Bring a reusable cup~.”","Take your own cup.","Waste keeps growing.","问题段说堆积，行动段写如何少用一次性杯子。"],["!cups+up","!bottle+loop","bottle+loop","cups+up"],["问题","行动"]);
  photoStory(["english.pep-nine-upper-distinct-plan-deadlines","把英文拖延建议写成带截止时间和奖励的行动表","12-67","0","把期限和奖励写在一起/clock","“~Finish by four~, ~then play~.”","“I often put homework off.”","Finish by four, then play.","Play now, finish later.","by 给出最晚时间，then 把奖励安排在完成之后。"],["!#4+ok+game","!late+book","#4+arrow+game","game+arrow+clock"],["先后","平常"]);
  photoStory(["english.pep-nine-upper-distinct-reading-advice-adjustment","根据英文学习者的困难调整原来的阅读建议","12-68","1","按阅读困难调整原建议/book","“Try a longer book.”","“But ~even one page is hard~.”","Start with a short paragraph.","Read a longer book today.","补充信息改变了难度要求，可先把阅读单位缩小。"],["!pages+plus","!page+missing","paragraph","pages+plus"],["原建议","新困难"]);
  photoStory(["english.sh9-better-me-check-a-peer-suggestion-for-fit-and-keep-the-public-example-anonymous","在匿名英语案例里检验建议与具体限制是否相符","12-69","1","核对是否满足现实条件/clock","“Try the club on Tuesday.”","“I'm ~only free on Friday~.”","Look for a Friday group.","Keep the Tuesday plan.","only 排除周二。方案要和实际可用时间一致。"],["!%2+group","!%5+ok","%5+group","%2+group"],["原建议","空闲"]);
  photoStory(["english.sh9-family-match-a-family-communication-tip-to-the-actual-barrier-in-the-case","把英语沟通建议配给时机、没听懂或需求分歧","12-70","0","解决没听懂的问题/chat","“I ~didn't catch~ the last word.”","“My friend is here.”","Could you repeat it?","Let's meet tomorrow.","请对方重说可以直接补上刚才漏听的词。"],["!ear+missing","!pair+today","talk+loop","tomorrow+pair"],["漏听","同伴"]);
  photoStory(["english.sh9-ideas-plan-an-english-article-with-distinct-problem-person-mechanism-and-influence","把英语作文素材分到问题、人物、办法和影响四栏","12-71","1","从素材中找解决后的影响/people","“Li ~made a job list~.”","“We ~finished earlier~ after that.”","The team saved time.","Li wrote a list.","人物采取的做法与随后产生的影响分两栏。"],["!list+pen","!early+ok","early+ok","list+pen"],["做法","影响"]);
  photoStory(["english.shanghai-wusi-nine-upper-distinct-cause-map","用英文环保折页区分原因、影响及行动建议","12-72","1","为折页选行动建议/plant","“Litter in the stream harms fish.”","“~Use the bins~ near the path.”","Put waste in a bin.","Fish are affected.","受影响的鱼用于说明后果，祈使句才给出行动。"],["lake:!fish+litter","road:!bin","bin","fish+sad"],["影响","建议"]);
  return labs;
})();
