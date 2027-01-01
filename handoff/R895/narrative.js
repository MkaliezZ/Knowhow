// Each panel is an original two-clue prompt. Diagrams explore its logic
// separately from answers and progress. No scores are recorded here.
const narrative895Labs=(()=>{
  const {labs,lab,choose:C,range:R,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,paper,ivory,
    rect:b,dot:d,line:l,path:p,txt:t,place:at,repeat:r,tap,drag,grip}=projectLabKit('english880 narrative895');
  const {prop,back,frame,txt,caption,shape,draw,box,round,kid,clock,face}=readingArt886;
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
  const part=(role,svg)=>'<g data-part="'+role+'">'+svg+'</g>';
  const label=(s,c=jade)=>box(-22,-12,44,24,c,6,c)+title(0,4.5,s,40,paper,14);
  const layer=(a,z)=>at(-2,-2,a,.85)+at(12,11,z,.56);
  const divide=(a,z)=>at(-12,-3,a,.54)+at(12,3,z,.54);
  const wear=(who,shirt=teal,cap=false,ball=false)=>{
    const topper=cap?at(0,-24,prop.cap,.68):'';
    return at(0,3,kid(shirt)+topper+(ball?at(13,2,prop.ball,.54):''),.77)+at(0,18,label(who),.6);
  };
  const missed=draw('M-17-17L17 17',coral,4);
  const drop=shape('M0-21Q29 15 0 19Q-29 15 0-21Z',sea)+draw('M-8 6Q-7 11-2 12',paper,2.5);
  const raised=at(0,7,prop.box,.72)+arrow(0,-6,0,-22);
  const bench=box(-22,-15,44,10,'#b87349')+box(-23,1,46,7,'#ca9263')+draw('M-17-5V20M17-5V20',ink,3);
  const roof=shape('M-24 9L0-12 24 9Z',coral)+b(-18,9,36,10,ivory,1,ink);
  const mask=q=>shape('M-20-19Q0-25 20-19Q20 18 1 23Q-21 19-20-19Z',gold)+
    r(2,i=>at(i?8:-8,-5,shape('M-5 0Q0-8 5 0Q0 6-5 0Z',paper)))+
    draw('M-10 '+(8-3*q)+'Q0 '+(8+9*q)+' 10 '+(8-3*q),coral,3.6);
  const wing=shape('M-11-1Q-13-18-4-22L7 1Q-6 9-11-1Z',teal);
  const tail=shape('M6 7L-16-7-20-4-13 5-11 9 9 9Z',blue);
  const flare=color=>r(3,j=>at(0,0,l(2,0,14,0,color,3),1,-35+35*j));
  const songbird=at(2,2,prop.bird,.8)+at(-11,1,tail,.7);
  const fence=r(4,i=>at(-18+i*12,0,shape('M-5 16V-8L0-15 5-8V16Z','#e6b878')))+box(-24,-4,48,7,ivory,1);
  const dogShadow=at(0,-10,prop.dog,.55)+'<g opacity=".5" transform="scale(1 -1)">'+at(0,-10,prop.dog,.55)+'</g>'+l(-23,0,23,0,blue);
  const snowman=round(0,8,14)+round(0,-11,11)+box(-14,-4,28,5,coral)+
    d(-4,-12,1.3,ink)+d(4,-12,1.3,ink)+p('M-1-10L10-8-1-7Z',orange)+d(0,8,1.4,ink);
  const paws=r(3,j=>at((j%2?8:-7),-16+j*16,d(0,3,6,'#744531')+
    r(3,i=>d(-5+i*5,i===1?-5:-3,2.5,'#744531')),.94,23));
  const wheel=(x,y,h=8,a=0)=>at(x,y,round(0,0,h)+r(3,j=>at(0,0,l(0,-h,0,h,slate,.85),1,a+j*60))+d(0,0,2,ink));
  const seat=at(0,2,prop.chair,.83)+at(0,-5,kid(blue),.72);
  const shared=at(-10,9,kid(blue),.58)+at(10,9,kid(ochre),.58)+at(0,-7,prop.umbrella,.91);
  const redStop=box(-10,-23,20,46,ink)+r(3,i=>d(0,-14+i*14,5,i?slate:'#ff734f'));
  const target=at(5,-1,prop.goal,.79);
  const well=box(-18,1,36,19,'#c7b8a1')+draw('M-13 0V-16H13V0')+
    l(0,-14,0,-4)+b(-16,15,32,3,sea,1)+at(0,-16,roof,.65);
  const nowLine=box(-23,-17,46,36,paper);
  const crest=draw('M-19 4H-9L-3-14 6 4H18',coral,3);
  const brushHand=at(3,-1,prop.brush,.95,20)+at(0,5,prop.palm,.69,45);
  const snoop=at(-3,0,kid(ochre),.78)+round(10,7,9,sky)+l(17,14,22,21,ink,4);
  const invite=layer(prop.letter,prop.heart);
  const dots=(name,n)=>{
    const cols=n<4?n:Math.ceil(n/2);
    return r(n,i=>at(((i%cols)-(cols-1)/2)*(44/cols),n<4?0:i<cols?-10:10,
      glyph(name),Math.min(.53,.96/cols)));
  };
  const extra={
    me:wear('I'),Jo:wear('Jo'),Ann:wear('Ann',plum),May:wear('May',orange),Bo:wear('Bo',blue),Kim:wear('Kim',plum),
    Lee:wear('Lee',blue),Ben:wear('Ben',coral),Max:wear('Max',orange),Tom:wear('Tom',blue),Lin:wear('Lin',teal),
    Al:wear('Al',plum),Ana:wear('Ana',ochre),Sam:wear('Sam',blue),Nan:wear('Nan',teal),Dad:wear('Dad',blue),
    capJo:wear('Jo',teal,true),capMay:wear('May',orange,true),capMayBall:wear('May',orange,true,true),
    capJoBall:wear('Jo',teal,true,true),goldJo:wear('Jo',gold),goldAl:wear('Al',gold),goldAlBall:wear('Al',gold,false,true),
    childHat:at(0,7,kid(blue)+at(0,-24,prop.cap,.63),.78),TomRun:layer(prop.run,label('Tom',blue)),
    giant:at(0,3,kid(plum),1),builder:layer(kid(orange),prop.tool),artist:layer(kid(blue),prop.brush),
    drop,wetCoat:layer(prop.coat,drop),wetChild:layer(kid(teal),drop),fence,roof,bench,
    roofBird:at(0,7,roof,.94)+at(0,-12,prop.bird,.59),flyingBird:prop.bird+wing,
    fallBox:at(0,-4,prop.box,.77,23)+arrow(-8,7,-8,23,coral),
    lift:raised,heavy:at(0,4,prop.box,.76)+arrow(0,-23,0,-11,coral),
    green:round(0,0,18,'#4a9b48'),yellow:round(0,0,18,gold),
    tail,longTail:songbird,trill:songbird+at(17,-3,flare(ochre),.51),
    glasses:round(-10,0,9,sky)+round(10,0,9,sky)+l(-2,0,2,0),
    pot:shape('M-16-8H16L10 19H-10Z',coral)+box(-21,-14,42,9,orange),
    swim:at(0,-3,prop.child,.67)+r(3,i=>draw('M-21 '+(4+6*i)+'q7-5 14 0t14 0t14 0',blue,3)),
    kick:layer(prop.run,prop.ball),seat,snowman,knock:layer(prop.door,prop.palm),
    locked:layer(prop.door,prop.key),torn:prop.book+draw('M0-13L-3-3 5 3-2 14',coral,3),
    fixed:layer(prop.book,prop.ok),underSeat:prop.chair+round(0,14,6,gold),
    ears:at(0,4,prop.dog,.69)+r(2,i=>at(-13+i*26,-9,b(-5,-13,10,25,'#9b6041',5,ink,1.4),1,i?16:-16)),
    stageShow:at(0,0,back.stage,.45)+at(0,2,kid(teal,'wave'),.52),
    invite,shared,openWindow:layer(prop.window,drop),reflection:dogShadow,
    rug:shape('M-23-5L5-15 24 4-4 15Z',coral)+shape('M-10-4L4-8 11 4-3 8Z',gold),
    recipe:layer(prop.book,prop.egg),redStop,birthday:layer(prop.cake,prop.balloons),
    dance:at(0,1,kid(plum,'run'),.87,17),dryPlant:at(0,3,prop.plant,.8,20)+at(13,-12,drop,.4)+missed,
    tinyBox:at(0,0,prop.box,.6),distance:label('400 m'),timer2:label('2 min',blue),oneMin:label('1 min',plum),
    storm:prop.cloud+shape('M3-4L-8 10H1L-3 21 12 6H5L10-4Z',gold),
    six:label('6'),nine:label('9'),four:label('4'),eight:label('8'),
    rainbow:r(4,i=>draw('M'+(-21+i*4)+' 11a'+(21-i*4)+' '+(21-i*4)+' 0 0 1 '+(42-i*8)+' 0',[coral,gold,teal,blue][i],4)),
    blueFox:at(0,-9,prop.fox,.68)+at(0,10,prop.coat.replaceAll('#79bb65',blue),.67),
    prints:paws,goldLeaf:prop.leaf.replaceAll('#79bb65',gold).replaceAll('#457e5c',ochre),
    snowflake:r(6,i=>at(0,0,draw('M0 0V-22M-5-17L0-11 5-17',blue,2.4),1,i*60)),
    robot:box(-18,-16,36,29,slate,8)+b(-13,-11,26,15,sky)+d(-7,-4,2,ink)+d(7,-4,2,ink)+l(-7,8,7,8,paper)+l(0,-16,0,-23)+round(0,-22,3,gold),
    switch:box(-16,-20,32,40)+box(-8,-13,16,26,sky)+box(-8,-13,16,13,mint),
    plan:prop.paper+at(6,8,prop.clock,.66),
    missGoal:target+at(-14,-13,prop.ball,.54),scoreGoal:target+at(2,2,prop.ball,.54),
    darkRoom:b(-24,-20,48,40,night)+at(0,0,prop.door,.64)+'<g opacity=".55">'+b(-24,-20,48,40,night)+'</g>',
    coatChair:prop.chair+at(-3,0,prop.coat,.88,-9),detective:snoop,steady:nowLine+l(-17,4,17,4,jade,3),spike:nowLine+crest,
    quiet:prop.sound+missed,disc:round(0,0,21,ink)+d(0,0,15,'none',slate)+round(0,0,7,gold)+d(0,0,2,paper),
    flash:at(0,0,prop.star,.8)+l(-23,15,-9,9,paper),probe:layer(prop.rocket,prop.globe),
    alien:round(0,-2,17,mint)+d(-7,-4,4,ink)+d(7,-4,4,ink)+l(-4,7,4,7),
    bleed:at(0,0,prop.paper)+draw('M-11-8L8 8M-6 2L-1 13M6 4L9 11',blue,5),
    clean:prop.paper+l(-11,-8,10,8,blue,2),memory:layer(prop.idea,prop.loop),empty:b(-19,-16,38,32,ivory,5,slate),
    yet:label('yet'),now:label('now'),past:label('past',plum),date:layer(prop.paper,prop.clock),
    june:label('Jun'),fri:label('Fri',coral),thu:label('Thu'),calendar:prop.paper,
    year17:label('2017'),year18:label('2018'),year19:label('2019'),year10:label('2010'),
    late:layer(clock(11),prop.later),timeLate:clock(8),down:at(0,0,prop.up,1,180),
    bigApple:at(0,0,prop.apple,1.28),tinyApple:at(0,0,prop.apple,.65),
    parkSign:layer(prop.tree,prop.sign),afraid:face(-3),wow:face(0)+round(0,6,4,ivory),bored:face(0)+l(-9,6,9,6,ink,2.8),
    maskSad:mask(-1),maskHappy:mask(1),sadSign:label('Sad',plum),
    hidingDog:at(0,-4,prop.chair)+at(0,11,prop.dog,.46),
    share:divide(prop.bread,prop.bread),keep:layer(kid(blue),prop.bread),offer:layer(prop.palm,prop.heart),
    dropCup:at(0,-4,prop.cup,.77,42)+arrow(-9,7,-9,23,coral),
    trip:prop.bus,dryWell:well,lead:layer(kid(blue,'wave'),prop.mic),
    result:layer(prop.paper,prop.ok),wallet:box(-21,-14,42,29,'#b6774c')+box(7,-5,15,11,gold)+d(15,1,2,ink),
    gripTight:brushHand
  };
  function glyph(key){
    if(key.startsWith('!'))return glyph(key.slice(1))+missed;
    if(key.startsWith('?'))return layer(glyph(key.slice(1)),prop.question);
    if(key.startsWith('#'))return clock(+key.slice(1));
    if(key.includes('*')){
      const [name,n]=key.split('*');
      return dots(name,+n);
    }
    const pic=extra[key]||prop[key];
    if(!pic)throw Error('Missing drawing '+key);
    return ['team','friends','family','town','crowd','class','hats'].includes(key)?at(0,0,pic,.55):pic;
  }
  function sketch(raw){
    const [where,pieces]=raw.includes(':')?raw.split(':'):['light',raw];
    const ordered=pieces.includes('>'),objects=pieces.split(/[+>]/);
    return back[where]+objects.map((obj,i)=>at((i-(objects.length-1)/2)*(ordered?58:96/objects.length),
      3,glyph(obj),objects.length===1?1.19:objects.length>2?.59:ordered?.76:.9)).join('')+
      (ordered?arrow(-9,2,9,2,blue):'');
  }
  // Rehearsals use an independent cursor. An alternative state never
  // replaces the original words, nor is it treated as evidence.
  const rehearsals={};
  const lesson=(key,input,view,kind='试演')=>{
    if(rehearsals[key])throw Error('Duplicate rehearsal '+key);
    rehearsals[key]={input,view,kind};
  };
  const shift=(key,name,labels,view,first=0)=>lesson(key,C(name,labels,first),view,'对照');
  const motion=(key,name,draw,explain,start=0)=>lesson(key,R(name,0,100,start,'%',10),v=>[draw(v/100),explain(v/100)]);
  const pair=(x,y,w,h,c=ivory)=>b(x,y,w,h,c,7);
  const sticker=(x,y,s,w,c=jade,size=12)=>b(x-w/2,y-9,w,18,c,5)+title(x,y+4,s,w-4,paper,size);
  const icon=(name,x,y,scale=1,angle=0)=>at(x,y,glyph(name),scale,angle);
  const canvas=(place='day')=>at(76,40,'<g transform="scale('+(place==='park'?1.43:1.48)+' 1.05)">'+back[place]+'</g>');
  const curve=q=>4*q*(1-q);
  const examine=(x,y,radius=21)=>d(x,y,radius,'none',paper,4)+d(x,y,radius,'none',ochre,2.3);
  const fade=(art,q)=>'<g opacity="'+Math.max(0,Math.min(1,q))+'">'+art+'</g>';
  const number=(x,y,v,c=jade)=>d(x,y,10,c)+title(x,y+4,v,17,paper,12);
  const flag=(x,y,s,selected)=>sticker(x,y,s,47,selected?jade:slate);
  const twoIcons=(names,labels,body)=>v=>[
    canvas('light')+names.map((k,j)=>icon(k,j?114:38,28,v===j?1.04:.74)+flag(j?114:38,65,labels[j],j===v)).join('')+
    examine(v===0?38:114,28,25),body[v]
  ];
  const snap=(key,setting,pictures,words,explanations,focus='观察点')=>{
    shift(key,focus,words,v=>{
      const art=canvas(setting)+pictures.map((pic,i)=>{
        const x=(i+.5)*152/pictures.length,active=v===i;
        return tap(3,i,(active?d(x,29,pictures.length===2?26:22,'#ffedaf',ochre,1.8):'')+
          icon(pic,x,29,(active?1.02:.78)*(pictures.length===2?1:.8))+
          sticker(x,66,words[i],pictures.length===2?66:48,active?jade:slate)+
          b(x-76/pictures.length,0,152/pictures.length,80,'transparent'));
      }).join('');
      return [art,explanations[v]];
    });
    rehearsals[key].split=true;
  };
  const path=(key,name,where,objects,how,note,start=0)=>motion(key,name,
    q=>canvas(where)+objects.map(([k,x,y,size,turn])=>icon(k,x,y,size,turn)).join('')+how(q),note,start);
  const crossing=(x,y,u,v,h=15)=>q=>[x+(u-x)*q,y+(v-y)*q-h*curve(q)];
  const carry=(name,route,size=.78,angle=0)=>q=>icon(name,...route(q),size,angle*curve(q));
  // Visual inferences. Compare observed properties with what someone
  // claims, without inventing a second animal or an unreported event.
  shift('s9','观察部位',['长尾','发声'],v=>{
    const bird=shape('M66 42L11 59 36 59 21 66 80 56Z',blue)+
      shape('M50 35Q77 45 89 23Q107 20 102 47Q89 70 50 49Z','#318489')+
      round(93,28,16,teal)+round(97,25,3,ink)+shape('M108 25L124 29 108 34Z',gold)+
      shape('M47 34Q84 28 85 46Q65 58 47 34Z',blue)+draw('M71 56V62M85 55V62',ink,2.3);
    return [canvas('day')+l(55,63,119,63,'#805236',4)+bird+
      (v?at(125,27,flare(ochre),1.35)+sticker(109,68,'can sing',66):
        arrow(33,35,24,54,coral)+sticker(38,23,'has a tail',67)),
      v?'can 后跟动作。嘴边的线只标出发声本领。':'has 说这只鸟长着什么。沿尾羽看到末端。'];
  });
  shift('s30','选择参照',['篱笆','屋顶'],v=>{
    const t=32,end=v?8:45;
    const view=canvas('day')+icon('fence',24,58,.87)+
      b(73,30,6,40,'#91613e')+d(66,47,12,teal)+d(86,47,11,jade)+d(75,43,11,'#559e54')+
      b(109,28,36,42,ivory,1,ink)+shape('M104 28L126 8 150 28Z',coral)+box(119,45,12,25,'#a36c4f')+
      l(v?126:24,end,99,end,ink,1.6,'3 3')+l(75,t,99,t,ink,1.6,'3 3')+arrow(98,end,98,t,coral)+
      sticker(v?44:112,v?14:66,v?'below':'above',47,plum);
    return [view,v?'The tree is below the roof. 换成屋顶作参照，树顶较低。':'The tree is above the fence. 以篱笆为参照，树顶较高。'];
  });
  shift('s34','提到第几次',['第一次','第二次'],v=>[
    canvas('day')+icon('ball',76,57,1.18)+r(v+1,i=>{
      const x=i?114:38;
      return sticker(x,16,'a ball',57,i===v?jade:slate)+arrow(x,27,i?94:58,43,i===v?jade:slate);
    }), '提到 '+(v+1)+' 次，画中始终是同一个球。']);
  shift('s37','查看线索',['猜想','发现'],v=>[
    canvas('room')+icon('box',37,35,1.15)+icon('coat',115,35,1.13)+
    icon(v?'ok':'question',v?115:37,37,.73)+flag(37,66,'guess',!v)+flag(115,66,'found',v),
    v?'found 说明最终在外套里找到了。':'guess 指向盒子。猜想还需要证据。']);
  motion('s50','沿鸟飞行',q=>{
    const fly=crossing(25,39,113,25,19);
    return canvas('day')+icon('bench',25,59,.9)+icon('tree',124,43,1.32)+l(100,36,126,40,'#965433',3)+
      draw('M25 39Q69 -6 113 25',slate,1.6)+icon(q>0&&q<1?'flyingBird':'bird',...fly(q),.61);
  },q=>q===0?'从长凳出发。left 在这里表示离开。':q===1?'落在树上。landed 指明动作的终点。':'正在飞行。拖到终点找它最后停在哪里。',50);
  motion('s51','沿岸移动',q=>{
    const x=32+88*q;
    const dog=at(x,19,
      draw('M-15 4Q-30 3-27-8',ochre,4)+
      shape('M-19 1Q-8-6 3-3L12 1 13 18H7L5 10H-10L-14 18H-20Z','#e6aa63')+
      shape('M-18 0Q-8-5-3-4Q-2 6-10 6Q-16 6-18 0Z','#98603e','none')+
      draw('M1-3L9 6',coral,3.7)+round(12,-3,11,'#f4bd79')+
      shape('M7-11Q-10-15-3 4Q-1 10 6 2Z','#945134')+
      shape('M14 0Q17-4 28 0Q30 8 17 8Q12 7 14 0Z',ivory)+
      d(26,0,3,ink)+d(16,-5,2.2,ink)+d(16.6,-5.4,.8,paper));
    return canvas('day')+b(1,32,150,8,'#8caf75',2)+b(1,40,150,39,'#9edbe6',5)+
      dog+'<g opacity=".47" transform="translate(0 80) scale(1 -1)">'+dog+'</g>'+
      l(3,40,149,40,blue,2)+l(x,37,x,43,coral,2)+
      r(6,i=>l(5+(i*29)%129,49+(13*i)%25,18+(i*29)%129,49+(13*i)%25,paper,1.5));
  },q=>'小狗在'+(q<.35?'左边':q>.65?'右边':'中间')+'，水里的影像和它同时移动。reflection 不能另算一只。',40);
  lesson('s55',R('读钟',7,10,8,'时'),hour=>{
    const i=hour-7,k=['bread','home','bus','flag'][i];
    return [canvas('light')+at(36,31,clock(hour),1.22)+icon(k,107,27,.89)+
      (i===1?arrow(118,28,145,28,coral):'')+
      l(18,65,134,65,sky,5)+r(4,j=>number(19+38*j,65,7+j,j===i?jade:slate)),
      ['7 点 ate，先吃东西。','8 点 left，动身离开。','9 点 rode，乘车在路上。','10 点 arrived，行程终点。'][i]];
  },'回放');
  lesson('s60',R('给 Jo',0,5,2,'个'),n=>{
    const piles=(x,c)=>r(c,j=>icon('apple',x+(j%3-1)*20,j<3?17:38,.5));
    const rest=5-n;
    return [canvas('light')+pair(4,5,68,70,'#fff0cd')+pair(80,5,68,70,mint)+piles(38,rest)+piles(114,n)+
      sticker(38,62,'I · '+rest,56,ochre)+sticker(114,62,'Jo · '+n,56)+arrow(66,39,85,39,blue),
      (n===2?'原句 gave two。':'试改送出的数量。')+'5 − '+n+' = '+rest+'，我还有 '+rest+' 个。两边合计仍为 5 个。'];
  });
  shift('s61','停车次序',['第一次','第二次'],v=>[
    canvas('road')+icon('bus',45,49,1.57)+
    (v?r(5,i=>b(97,49+5*i,42,3,paper,1))+icon('dog',119,40,.91)+arrow(140,22,140,54):
      l(116,34,116,68,ink,4)+icon('redStop',116,23,.88))+
    sticker(39,12,v?'Next':'First',56),v?'Next 这一站看到狗过马路。':'First 这一站是红灯。']);
  shift('s154','看谁的选择',['孩子','爸爸'],v=>[
    canvas('desk')+icon('apple',38,27,1.29)+icon('apple',111,35,.8)+
    (v?icon('heart',126,17,.53):l(12,7,12,52,blue,2)+l(8,7,16,7,blue)+l(8,52,16,52,blue))+
    sticker(38,66,'biggest',64,v?slate:jade)+sticker(114,66,'better taste',70,v?jade:slate),
    v?'爸爸留了小苹果。better taste 指的是味道。':'我选最大的。画图能比较大小，不能直接看出味道。']);

  lesson('p11',R('试改嘴角',-2,2,-2),v=>[
    canvas('stage')+at(55,39,mask(v/2),1.5)+sticker(114,39,'Sad',57,plum,15),
    v<0?'嘴角下弯，表情和展签 Sad 一致。':v>0?'试改后的嘴角上扬，但展签仍是 Sad。':'试改后嘴角变平，原文写的是 turns down。']);
  lesson('p12',R('假设路上用时',1,5,2,'分钟'),m=>[
    canvas('light')+icon('home',20,23,.69)+icon('bus',128,24,.82)+
    l(18,55,138,55,fog,6)+l(18,55,18+24*m,55,teal,5)+r(6,i=>title(18+i*24,74,i,17,slate,11))+
    l(66,23,66,60,coral,2,'3 2')+sticker(66,15,'2 min',46,coral)+number(18+24*m,55,m),
    (m<2?'假设 1 分钟到，还剩 1 分钟。':m===2?'到站和发车同一时刻，未必赶得上。':'按假设，到站时已晚 '+(m-2)+' 分钟。')+'原句只说还有两分钟，实际路程未知。']);
  motion('p16','转动脚踏',q=>{
    const a=q*2*Math.PI,x=15+28*q,u=66+6*Math.cos(a),v=58+6*Math.sin(a);
    const passenger=at(37,35,kid(plum),.65),driver=at(65,35,kid(teal),.65);
    const bike=wheel(25,58,12,360*q)+wheel(88,58,12,360*q)+
      draw('M25 58L36 43H63L66 58H25L63 43 80 41 88 58M66 58L80 41V32H84',coral,2.8)+
      l(29,41,44,41,ink,3.8)+l(56,41,69,41,ink,3.8)+passenger+driver+
      l(68,35,81,33,'#edaf85',3)+l(34,40,40,54,ink,3)+
      l(66,58,u,v,blue,2)+l(66,41,u+3,49,ink,3.7)+l(u+3,49,u,v,ink,3.7)+l(u-3,v,u+4,v,gold,3);
    return canvas('road')+at(x,0,bike)+sticker(x+37,10,'Al',24,plum,11)+sticker(x+65,10,'Jo',24,jade,11)+arrow(117,18,143,18);
  },q=>'车头向右。Jo 在前座踩踏，Al 在她身后。脚踏示意转过 '+Math.round(360*q)+'°。',20);
  motion('p24','晚饭后作画',q=>{
    const art=box(65,9,77,61,paper,2)+d(119,23,8,gold)+
      shape('M69 65L90 32 104 50 116 38 138 65Z',mint);
    return canvas('desk')+at(31,32,clock(7,Math.round(60*q)),1.06)+art+
      r(Math.round(10*q),j=>l(77+j*5.8,60,77+j*5.8,54-10*Math.sin(.36*j)**2,teal,4))+
      icon('brush',77+58*q,38,.65,27)+sticker(30,64,'示意',45,slate);
  },q=>(q===0?'晚饭刚结束。':'钟针向前，画纸还在上色。')+'原句没有给出具体时刻。kept painting 和忘记时间提示他很投入。',50);
  shift('p34','切换场次',['第一场','第二场'],v=>[
    canvas('room')+at(35,45,kid(blue,'wave'),1.16)+
    shape('M65 12H142V62H65V40L50 31 65 30Z',paper,jade)+icon(v?'chair':'water',104,37,.95),
    v?'同一个人现在问 May I sit? 想要坐下。':'第一场说 Water, please. 想要水。']);
  lesson('p41',R('照片放大',100,200,150,'%',10),v=>{
    const f=v/100,unit=15*f,x=76-2*unit,w=4*unit;
    const ruler=box(x-9,40,w+18,31,gold,3)+r(21,i=>l(x+unit*i/5,41,x+unit*i/5,i%5?46:53,ink,i%5?1:1.8))+
      r(5,i=>title(x+unit*i,66,i,13,ink,11));
    const item=box(x,27-4*f,w,8*f,teal,2)+b(x+2,28-4*f,w-4,2.3,'#9cdcd2',1);
    return [canvas('light')+ruler+item+l(x,16,x,40,coral,1.5,'2 2')+l(x+w,16,x+w,40,coral,1.5,'2 2')+
      sticker(76,10,'4 cm',44,jade), '照片按 '+v+'% 显示，物体和尺同倍放大，仍从 0 到 4。读数 4 cm。'];
  });
  motion('p44','回放滑落',q=>canvas('light')+
    icon('palm',53,32,.95,54)+icon('cup',77+31*q,20+40*q*q,.72,63*q)+
    l(15,75,139,75,slate,2)+l(106,13,106,31,slate,1.5,'3 3')+icon('question',126,25,.73),
    q=>(q===0?'试演她的说法。':'It slipped. 画的是她说的滑落。')+'物品仅作示意。是否故意，不能只看动作下结论。',50);
  shift('p50','语法角色',['感受者','触发原因'],v=>[
    canvas('light')+icon('wow',35,28,.97)+icon('paper',117,27,.87)+
    arrow(91,29,61,29,v?coral:jade)+examine(v?117:35,28,23)+
    sticker(35,65,'May',48,v?slate:jade)+sticker(117,65,'the result',66,v?jade:slate),
    v?'by the result 点出引起惊讶的原因。':'May was surprised by the result. 主语 May 感到惊讶。']);
  shift('p60','港口时期',['过去','现在'],v=>[
    canvas('sea')+b(0,32,69,39,'#c4ad81',3)+l(69,32,69,71,ochre,2.8)+
    icon('tower',133,26,.9)+
    (v?icon('train',31,24,1.13)+icon('car',40,54,.89)+icon('boat',99,52,1):
      icon('barn',33,26,.92)+icon('fish',32,55,.85)+icon('boat',97,53,.79)),
    v?'同一地点现在承担运输功能。车船是示意，原句没有列出具体交通方式。':'Long ago 提示过去。先看岸边的鱼和渔船。']);
  shift('p65','注意对象',['周围','内心'],v=>[
    canvas('day')+icon('bird',27,20,.75)+at(47,18,flare(ochre),.63)+
    icon('sad',73,56,.94)+(v?icon('home',116,42,.87)+r(3,i=>d(91+i*4,63-6*i,2+i,paper)):
      l(41,53,63,45,ink,2,'3 3')+examine(27,21,19)),
    v?'I missed home 是自述。阳光下的人仍可能想家。':'阳光和鸟鸣描写外部环境。再读说话者的感受。']);
  // Quantities, time and viewpoint. Read the two clock faces, not the
  // order in which a narrator mentions them. A hypothetical is labelled.
  const hours=(key,titleText,from,to,memo,first=from)=>{
    lesson(key,R(titleText,Math.min(from,to),Math.max(from,to),first,'时'),v=>{
      const x=21+110*(v-from)/(to-from);
      return [canvas('light')+at(34,29,clock(from),1.05)+at(118,29,clock(v),1.05)+arrow(62,29,90,29)+
        l(21,66,131,66,fog,4)+l(21,66,x,66,teal,3)+number(x,66,v,plum),memo(v)];
    });
  };
  hours('s112','试定出发时间',9,8,v=>v===8?'9 − 1 = 8。earlier 要从到达时刻往前推。':'9 点是到达时刻，还没有向前倒推。',9);
  hours('p59','比较两个时刻',9,6,v=>v===6?'现在 6 点已经在喂鸡。两个时刻相差三小时，原句没有写现在几点起床。':v===9?'从前睡到 9 点。再看现在的活动时间。':'假设改成 '+v+' 点，比 9 点早 '+(9-v)+' 小时。',6);
  const coins=(v,n)=>r(n,i=>at(19+28*(i%5),17+26*Math.floor(i/5),round(0,0,10,i<v?gold:paper)+
    (i<v?d(-2,-2,6,'none',ochre,1.2)+l(-4,-5,-1,-5,paper):l(-3,0,3,0,slate))));
  lesson('s147',R('已有硬币',5,10,8,'枚'),v=>[
    canvas('light')+coins(v,10)+sticker(76,67,'10 − '+v+' = '+(10-v),84),
    (v===8?'原句有 8 枚。':'试改已有数量。')+(v===10?'正好达到目标。':'还差 '+(10-v)+' 枚。')]);
  lesson('s104',R('可用硬币',3,8,5,'枚'),v=>{
    const tags=r(2,i=>{
      const cost=i?4:6,x=i?115:37;
      return icon(i?'pen':'book',x-10,17,.69)+number(x+16,17,cost,cost<=v?jade:coral);
    });
    return [canvas('light')+tags+r(8,i=>d(13+18*i,46,i<v?7:4,i<v?gold:paper,i<v?ochre:slate)+(i<v?l(11+18*i,44,14+18*i,44,paper,1.6):''))+
      sticker(76,68,v+' coins',82), (v===5?'原句有 5 枚。':'试改预算。')+
      (v<4?'两件都超出预算。':v<6?'只够买笔，差 '+(6-v)+' 枚才够买书。':'每件单独买都够。两件合计 10 枚，一起买仍不够。')];
  });
  lesson('s106',R('看每周读量',1,5,1,'页'),v=>[
    canvas('desk')+r(5,i=>at(20+i*28,30,fade(prop.paper,v>i?1:.24),.76))+sticker(76,65,v+(v===1?' page':' pages'),63),
    v===1?'起点是每周一页。之后变为每天阅读。':v===5?'现在读完五页，比起点多四页。':'中间量用来比较。原文没有交代每一周的页数。']);
  shift('s115','试选交期',['周四','周五','周六'],v=>[
    canvas('light')+r(2,i=>{
      const y=21+36*i;
      return sticker(23,y,i?'on':'by',36,i?plum:blue)+r(3,j=>{
        const x=61+j*34,allowed=j===1||(!i&&j===0);
        return b(x-15,y-14,30,28,allowed?mint:fog,5,j===v?ochre:paper,j===v?2:1)+
          title(x,y+4,['Thu','Fri','Sat'][j],28,allowed?jade:slate,12);
      });
    })+p('M'+(56+34*v)+' 0h10l-5 7Z',ochre),
    ['Thursday 适合 by Friday，但早于 on Friday 指定的当天。','Friday 这一天同时满足两种说法。','Saturday 已经超过 Friday。两种说法都不匹配。'][v]]);
  lesson('s143',R('核对年份',2017,2019,2018,'年'),v=>[
    canvas('light')+l(26,42,126,42,slate,3)+r(3,i=>{
      const x=26+50*i,y=2017+i;
      return d(x,42,y===v?7:4,y===v?orange:slate)+sticker(x,66,y,45,y===v?jade:slate);
    })+icon('teacher',26+50*(v-2017),19,.63)+l(76,36,76,49,blue,2),
    v===2019?'A year later 表示向后推一年。2018 + 1 = 2019。':v===2018?'这是毕业年份。再向后推一年。':'2017 比毕业早一年，和 later 所指的方向相反。']);
  lesson('s76',R('转动纸面',0,180,0,'°',15),v=>{
    const label6=draw('M6-18Q-12-12-10 5C-10 22 13 21 11 5Q9-6-9 2',ink,5);
    return [canvas('desk')+icon('child',18,42,.6,90)+icon('child',134,42,.6,-90)+
      at(76,40,box(-21,-28,42,56,paper,4)+label6,1,v),
      v===0?'先看到 6。转半圈看看另一端。':v===180?'同一张纸转过半圈，现在像 9。站位不同可以解释两种读法。':'纸面正在转动。中间角度不能直接代替另一端的视角。'];
  });
  lesson('s70',R('假设一分钟跑',200,500,350,'米',50),m=>[
    canvas('day')+b(5,48,142,24,'#b9755d',3)+l(7,61,145,61,paper,1,'4 3')+
    l(113,17,113,70,ink,2)+shape('M113 12H141L136 19 141 26H113Z',gold)+
    icon('run',10+.252*m,45,.64)+sticker(47,15,'400 m',63),
    (m<400?'按假设还差 '+(400-m)+' 米。':m===400?'假设正好跑完 400 米，就能到终点。':'假设可以在一分钟内通过终点。')+'故事只提出挑战，没有给出速度或结果。']);
  shift('s124','查看曲线',['预期','观察'],v=>[
    canvas('light')+l(17,12,17,67,slate)+l(17,67,142,67,slate)+l(17,47,143,47,slate,2,'3 3')+
    draw(v?'M17 47H61L73 11 87 47H141':'M17 47H141',v?coral:jade,3)+
    (v?icon('question',111,20,.59):''),v?'观察到了尖峰。原文说因此改了问题，并未解释峰值成因。':'原来预计曲线平直。图中不设虚构的观测数值。']);
  shift('s8','试加颜料',['黄色','蓝色'],v=>[
    canvas('light')+d(25,38,20,blue)+title(53,43,'+',14,ink,16)+
    (v?box(63,21,28,34,blue,7):d(77,38,17,gold))+arrow(98,38,108,38,ink)+
    shape('M111 29Q113 14 128 20Q151 15 147 38Q153 60 130 58Q106 60 111 29Z',v?blue:'#478c4d'),
    v?'再加蓝色，仍是蓝色。':'按常见课堂颜料示意，蓝色和黄色混出绿色。混合的是颜料。'],1);
  shift('s10','追踪月份',['May','June'],v=>[
    canvas('day')+icon('town',39,42,1.1)+icon('child',v?72:127,43,.86)+
    (v?arrow(133,44,91,44):arrow(62,44,104,44))+sticker(83,13,v?'June':'May',48),
    v?'June 跟着 came back，方向朝家。':'May 跟着 left，人物离开小镇。']);
  shift('p58','核对时点',['准时','迟了'],v=>[
    canvas('light')+l(12,50,141,50,fog,6)+l(78,15,78,71,blue,2,'4 3')+
    sticker(78,13,'on time',62,blue)+icon('clock',v?125:78,50,.78),
    v?'晚于约定时间。说话者希望回到约定点。':'on time 指在约定时间开始。原句没有给出具体几点。'],1);
  // Actions with a fixed actor, a direction or an endpoint. The arrow
  // between two people shows who acts on whom, not a time axis.
  const who=(key,one,other,labels,captions,background='room',direction=1)=>{
    shift(key,'动作方向',labels,v=>{
      const rightward=direction===1?!v:v;
      const x=rightward?34:118;
      return [canvas(background)+icon(one,34,42,1.12)+icon(other,118,42,1.12)+
        arrow(rightward?62:90,40,rightward?90:62,40)+examine(x,41,28),captions[v]];
    });
  };
  who('s1','me','Jo',['I 看 Jo','Jo 看我'],['I 是看见对方的人。Jo 是我在门边看见的人。','换方向后成了 Jo saw me。主语与宾语对调了。']);
  shift('s2','查看物件',['外套','雨伞'],twoIcons(['wetCoat','umbrella'],['wet','school'],[
    '衣服湿了，只凭这一点还不知道原因。','再看落在学校的伞。可能淋过雨，但没有说一定是走路回去的。']));
  shift('s3','原图与续想',['屋顶','飞走'],v=>[
    canvas('day')+icon('barn',77,51,1.25)+icon('dog',26,58,.69)+icon(v?'flyingBird':'bird',v?127:78,15,.61)+
    (v?icon('question',101,11,.48):''),v?'飞走是试想的下一幕。原文没有发生这个动作。':'现在鸟停在屋顶，狗在谷仓旁。']);
  path('s4','路上回放','road',[],q=>icon('bike',74+50*q,54,.85)+icon('bike',22+41*q,54,.76)+
    icon('box',60+42*q,31+29*Math.max(0,(q-.45)/.55)**2,.51,-33*Math.max(0,q-.45)),
    q=>q<=.45?'骑行还在持续。was riding 描写背景。':'骑行过程中箱子落下。fell 指在背景中发生的事。',60);
  path('s5','放大声响','room',[['coat',70,42,1.37]],q=>fade(icon('key',74,51,.54),q)+
    at(97,49,flare(ochre),.45+q*1.15),q=>q<.6?'把声响放大，注意它来自哪里。':'it 指钥匙。声音来自外套，文中没有新钥匙。');
  const identify=(key,feature,second,names,shirts,hats,held,firstHint,lastHint)=>{
    shift(key,'逐步筛选',[feature,second],v=>{
      const art=canvas('light')+r(2,i=>{
        const x=39+i*74;
        return (v&&i===0?'':d(x,31,27,'#fdebab',ochre,1.5))+
          fade(at(x,37,kid(shirts[i])+(hats?at(0,-26,prop.cap,.72):feature==='眼镜'?at(0,-15,extra.glasses,.43):'')+
            (i===1&&v?icon(held,13,1,.59):''),.86),v&&!i?.48:1)+
          sticker(x,67,names[i],46,v&&!i?slate:jade);
      });
      return [art,v?lastHint:firstHint];
    });
  };
  identify('s6','帽子','再看球',['Jo','May'],[teal,orange],true,'ball','两个人都有帽子，暂时都保留。','只有 May 有球，第二条线索排除了 Jo。');
  identify('s11','眼镜','再看书',['?','Bo'],[orange,blue],false,'book','两人都戴眼镜，不能就此认出 Bo。','Bo 读的是这本书，另一位朋友没有这个线索。');
  identify('s108','黄色','再看球',['Jo','Al'],[gold,gold],false,'ball','两个角色都穿黄色衣服。','球只在 Al 手里。穿黄色和持球要同时满足。');
  const paperBoat=shape('M-24 0H24L14 11H-13Z',ivory)+shape('M-14-1L6-15 14-1Z',paper);
  const sail=(key,n)=>path(key,'试放纸船','rain',[],q=>b(2,44,148,34,sea,6)+
    r(n,i=>at(26+(93-12*i)*q,46+22*i,paperBoat,.75,4*Math.sin(q*8+i)))+
    r(3,i=>l(7+47*i,61,23+47*i,61,paper,1.3)),
    q=>q===0?'还在下雨。让船动起来，看看雨带来了什么。':
      n===1?'still 对应持续下雨。人物现在能玩船了。':'结尾在比赛纸船，开头说没法玩只是当时的想法。',20);
  sail('s7',1);sail('s21',2);
  path('s12','抬起箱子','room',[['Nan',38,43,1.2]],q=>icon('box',97,57-32*q,.97)+
    arrow(131,64,131,52-28*q,jade),q=>q<.4?'先看箱子的位置。heavy 表示重。':'Thanks for lifting 指出 Nan 帮忙向上抬。',50);
  path('s13','种子发芽','day',[],q=>b(1,51,150,27,'#9c6848',4)+r(3,i=>{
    const x=34+43*i,y=52-q*(33-4*i);
    return icon('seed',x,58,.4)+l(x,54,x,y,jade,2.4)+at(x,y,prop.leaf,.61*q,i%2?36:-27);
  }),q=>q===0?'重看旧植株留下的 seeds。':'them 指种子。示意图让新植株从种子处长出来。',70);
  path('s14','追踪气味','park',[['ball',130,51,.72]],q=>r(6,i=>d(51+11*i,47+Math.sin(i)*4,2,ochre))+
    icon('dog',25+71*q,42,.96)+icon('nose',26+71*q,51,.31),
    q=>q===1?'找到球以后，人物夸的是 good nose。':'沿气味线靠近球，想一想鼻子起什么作用。',20);
  shift('s15','试放第二组',['鱼游','鸟飞'],v=>[
    canvas('lake')+icon('fish',34,47,.96)+icon(v?'flyingBird':'fish',113,v?23:47,.89)+
    arrow(12,70,56,70)+arrow(91,v?41:70,135,v?41:70),v?'第二次换成了鸟，已经不是同一对。':'两次都是鱼游，角色与动作均保持不变。']);
  shift('s16','切换地点',['夜空','桌面'],v=>[
    canvas(v?'desk':'night')+icon(v?'deskLamp':'star',76,39,1.3),
    v?'桌灯也能发光，却不符合 in the night sky 这个范围。':'夜空里又像小亮点的物体符合两条线索。']);
  path('s17','渡水经过','sea',[['flag',140,34,.49]],q=>icon(q<.4?'swim':'boat',23+94*q,52,.9)+
    (q<.4?icon('tired',52,21,.61):''),q=>q<.4?'先游泳，人物累了。':'后一次乘船，arrived 说的是这次尝试的结果。',20);
  shift('s18','试选活动',['骑车','跑步'],v=>[
    canvas('park')+icon('!bike',32,32,.84)+icon(v?'run':'bike',101,47,1.15)+icon(v?'ok':'cross',136,17,.53),
    v?'人物会跑步，也没有违反这张禁骑标牌。':'虽然会骑车，No bikes 排除了骑车这个选项。']);
  shift('s19','追踪角色',['Ann','Tom'],v=>[
    canvas('day')+icon(v?'question':'kick',36,31,.98)+arrow(63,29,89,29)+icon(v?'run':'seat',115,31,.99)+
    sticker(76,66,v?'Tom':'Ann',54),v?'没有交代 Tom 先前做过什么，只说后来跑了。':'前后都跟住 Ann，她先踢球，然后坐下。']);
  shift('s20','谁在说话',['Jo','Snowman'],v=>[
    canvas('snow')+icon('Jo',31,42,1.18)+icon('snowman',121,44,1.26)+icon(v?'snowflake':'coat',77,25,.65)+
    arrow(v?100:50,48,v?81:73,36,v?blue:jade),v?'雪人自己说喜欢冷。不能替他推断也想暖和。':'Jo 想把自己的外套给雪人。']);
  snap('s22','room',['shout','knock'],['先呼喊','再敲门'],['想进门是目标。先呼叫，没有回应。','Then 提示发生在后面。没有回应后才敲门。']);
  const unlock=(key,proven)=>path(key,'移动钥匙','room',[],q=>
    icon(q===1&&proven?'open':'door',116,41,1.51)+icon('key',23+83*q,44,.83,20*q),q=>
    q<1?'先找到合适的钥匙。':proven?'钥匙匹配，后面的句子确认门已打开。':'有钥匙可以尝试开门。原文没有说门已打开。',10);
  unlock('s23',false);unlock('s53',true);unlock('s132',true);
  shift('s24','追踪 May',['弄破','补好','道歉'],v=>[
    canvas('room')+icon('May',33,42,1.19)+arrow(60,39,81,39)+icon(['torn','fixed','sorry'][v],112,39,1.22),
    ['May 撕破了书。','She 指 May，修补也是她做的。','and 后承接同一主语，她还道了歉。'][v]]);
  path('s25','对比够取高度','room',[['box',112,21,.83],['chair',37,62,.79]],q=>
    l(81,35,145,35,ochre,3)+icon('palm',62+28*q,51-29*q,.73)+l(7,35,79,35,slate,1.6,'3 3'),
    q=>q<.6?'椅子太低，这是没成功的尝试。':'向上比到箱子高度，原文说 Dad 帮忙拿到了。');
  snap('s26','books',['child','book'],['听故事的人','故事'],['at me 是问话人的猜测。','No 排除上一种猜测，对方说笑的是故事。']);
  snap('s27','room',['?cap','bag'],['lost','still had'],['帽子已经丢了。','still had 后跟 bag，书包仍在。']);
  snap('s28','stage',['brush','!mic'],['画画','唱歌'],['can paint 对应美术岗位。','唱歌前有否定词，不能据此推荐歌手。']);
  snap('s29','day',['bike','seat'],['一分钟前','现在'],['rode 描述刚才的动作。','Now 提示现在是坐着。']);
  shift('s31','停止的活动',['骑车','跑步'],v=>[
    canvas(v?'rain':'road')+icon(v?'run':'bike',38,42,1.12)+icon(v?'cloud':'flat',117,41,.97)+arrow(92,43,68,43),
    v?'大雨让人物停止跑步。':'前一次停下来，是因为车胎瘪了。']);
  snap('s32','room',['Jo','Ben'],['expected','found'],['原先预计见到 Jo。','instead 指出实际见到的是 Ben。']);
  shift('s33','查找地点',['书包','椅子下'],v=>[
    canvas('room')+icon('bag',33,41,1.13)+icon('chair',114,38,1.26)+icon(v?'ok':'question',v?114:33,v?54:40,.43)+
    examine(v?114:33,v?54:40,v?13:25),v?'最终确认是在椅子下面。':'thought 引出的书包只是原先认为的地点。']);
  snap('s35','dusk',['book','sleep'],['自述','末图'],['人物说读了一整晚。','图里却睡着了。文字与图画的反差提示笑点。']);
  path('s36','跟随离开','rain',[['umbrella',28,44,.82]],q=>icon('wetChild',71+58*q,43,.91)+
    l(49,64,70+58*q,64,blue,2,'3 3'),q=>q<.5?'警告让人带伞。':'人物离开时没有带伞，后来淋湿了。');
  shift('s38','看面部',['耳朵','鼻子'],v=>[
    canvas('park')+icon('ears',76,42,1.47)+
    (v?examine(76,49,8):examine(57,29,13)+examine(96,29,13)),
    v?'nose 指鼻子，和故事里展示的部位不一致。':'长耳朵在两侧，ears 使用复数。']);
  path('s39','走到门外','room',[['open',99,42,1.56]],q=>
    icon('child',24+101*q,51,.87)+icon('cap',24+101*q-20*q**2,25+43*Math.max(0,(q-.65)/.35)**2,.58,35*q),
    q=>q<.65?'跳舞时还戴着帽子。':'as I went out 表示走出去的同时，帽子掉了。',80);
  shift('s40','参与人数',['独自','一起'],v=>[
    canvas('room')+icon('child',31,45,.99)+(v?icon('boy',119,44,.98):'')+
    icon('box',76,v?33:59,1.12)+(v?arrow(76,66,76,54):''),
    v?'Together 时箱子移动了。只就这次合作而言。':'单独尝试时没有抬动。']);
  snap('s41','road',['Lee','late','bus'],['独自','迟到','等车'],['独自一人提示当时的情况。','late 是公交车迟到。','把两条线索放在一起，可以推测在等车。']);
  snap('s42','books',['book','heart','teacher'],['教阅读','喜欢','职业愿望'],['先帮助 Jo 学阅读。','loved it 表示喜欢这段经历。','这段经历可能解释今天的职业愿望。']);
  path('s43','送还书包','room',[['desk',120,53,1.25]],carry('bag',crossing(25,48,117,32,9)),
    q=>q===1?'书包到桌边了。found 后接 took it to the desk。':'人物先找到书包，跟着它移动到下一处。');
  snap('s44','day',['bike','!ball'],['owns','has no'],['肯定拥有自行车。','has no 否定的是球。']);
  snap('s45','stage',['invite','happy'],['邀请','回答'],['Come 是发出邀请。','Yes 和 can’t wait 合在一起表示迫不及待。']);
  const umbrella=(key,proposed)=>path(key,'移动雨伞','rain',[['child',54,53,.75],['boy',92,53,.75]],
    q=>icon('umbrella',38+36*q,33,1.55),
    q=>q<.8?'把伞移向两个人。':proposed?'让两人都得到遮挡，这是人物提出的办法。':'最后两个人站在同一把伞下。share 指共同使用。',20);
  umbrella('s46',false);umbrella('p6',true);
  const travel=(key,destination,conclusion)=>{
    path(key,'沿地图走','light',[[destination,126,28,.84]],q=>{
      const x=17+111*q,y=57-17*Math.sin(q*Math.PI*2)-23*q;
      return r(23,i=>{const t=i/22;return d(17+111*t,57-17*Math.sin(t*Math.PI*2)-23*t,2,i<=q*22?jade:slate)})+
        icon('child',x,y,.66);
    },q=>q===1?conclusion:'沿图示路线前进。弯道只表示路径，不代表原文给出具体地形。');
  };
  travel('s47','flag','根据 Jo 画的地图走，最终到达。地图是解决迷路的办法。');
  path('s48','看雨的去向','room',[['window',46,36,1.08]],q=>
    r(8,i=>icon('drop',55+q*(43+5*i),21+q*(25+i%3*8),.18)),
    q=>q===0?'提醒只说了开头 Close the…。':'雨从窗户进来。补出 window 合理，但不能说听到了完整提醒。');
  snap('s49','room',['rug','ask'],['宣称','请求'],['说地毯能飞，只是售货者的说法。','show me 是要求演示，顾客还没看到它飞。']);
  path('s52','拉开窗帘','room',[],q=>
    b(19,8,62,43,sky,1,ink)+d(46,24,12,gold)+b(19,6,62-58*q,48,plum,2)+
    fade(p('M46 20L138 42 84 62Z','#ffefab'),q)+icon('plant',112,56-10*q,.66+.64*q),
    q=>q<.3?'植物请求 Light。':'开帘后光线进来，后文交代植物长大。图把生长时间压缩了。');
  shift('s54','旅途片段',['阳光下','一晚'],v=>[
    canvas(v?'night':'day')+(v?icon('tent',38,48,1.06)+d(102,38,26,'#ffdf8790'):arrow(102,28,82,40,ochre))+
    icon('lamp',v?102:72,46,1.01),v?'这次露营的一个夜晚亮了，不能推出永久有效。':'白天借助阳光充电。']);
  // A reading trail joins a claim to the action that supports it.
  snap('s56','books',['recipe','chess'],['食谱','游戏'],['做苹果派需要配料和做法，可先读 recipes。','games 属于同一本指南，但不能说明烹饪步骤。']);
  path('s57','今天动笔','desk',[['paper',78,40,1.69]],q=>
    icon('tree',76,40,.91*q)+icon('pencil',78+26*q,44-24*q,.58),q=>
    q===0?'梦想是成为画家，手边有纸。':'今天可以先画一棵树。这只是可行计划，还没有成为职业画家。');
  shift('s58','查看来客',['准备时','到场时'],v=>[
    canvas('room')+icon('chair',38,43,1.03)+sticker(37,13,'Aunt Jo',63)+
    (v?icon('dog',112,49,1.08)+icon('wow',88,18,.67):icon('spoon',112,42,.88)),
    v?'对小狗的惊呼说明它出乎意料。':'给 Aunt Jo 留了位置，说明本来就等她来。']);
  who('s59','dog','bird',['救小鸟','领回家'],['狗救了小鸟，箭头指向受助的小鸟。','后来小鸟带狗回家，帮助的方向变了。'],'park');
  snap('s62','room',['lantern','cake'],['出发前','见面后'],['来意是拜年。','too 补充了刚听到的生日消息。']);
  shift('s63','找出主语',['疑问','承认'],v=>[
    canvas('room')+icon(v?'Tom':'cat',36,43,1.19)+icon('torn',116,42,1.09)+
    (v?arrow(61,42,88,42):icon('question',75,40,.72)),
    v?'I did 由 Tom 说出。他承认是自己弄破的。':'疑问句里提到猫，还不能确定是它。']);
  path('s64','看两人转身','stage',[],q=>{
    const a=q*Math.PI*2;
    return d(76,48,25,'none','#caafb6',1.7)+
      r(2,j=>at(76+(j?1:-1)*24*Math.cos(a),43+(j?1:-1)*15*Math.sin(a),kid(j?teal:orange,'run'),.81,j?-16:16));
  },q=>'pairs 表示成对。试演转过 '+Math.round(360*q)+'°，结合按节拍移动来判断活动。');
  motion('s65','两株变化',q=>canvas('day')+
    icon('plant',34,50-12*q,.65+.71*q)+at(115,51,prop.plant,.68-.14*q,44*q)+
    icon('drop',17,23,.55)+icon('!drop',139,23,.55)+number(34,70,'A')+number(115,70,'B',plum),
    q=>q===0?'先比较 A 浇水和 B 忘记浇水。':'A 长大，B 萎蔫。图只还原两则故事的差异。',80);
  path('s66','回放让行','road',[],q=>
    icon('bike',82+23*q,51-25*Math.min(1,2*q),.81)+icon('car',26+100*Math.max(0,2*q-1),56,.84),
    q=>q<.5?'骑车人移车，司机在等待。':'等空间腾出以后再通过。双方有不同的配合。',30);
  shift('s67','试选箱子',['小箱','大箱'],v=>[
    canvas('light')+icon('box',41,37,v?1.44:.63)+arrow(75,38,88,38)+
    box(101,19,40,46,sky,3)+draw('M109 19Q120-5 132 19')+icon(v?'cross':'ok',121,43,.73),
    v?'示意大箱放不进袋中。原文也没有给出价格。':'小箱能放得下，fit 在这里说的是大小合适。']);
  snap('s68','day',['plant','note','team'],['发现','记录','后来'],['旅行者最早发现植物。','旅行者写下笔记。','后来的人利用记录查找线索。']);
  shift('s69','查看标牌',['日期','建造者'],v=>[
    canvas('day')+icon('tower',36,42,1.36)+box(69,17,76,49,paper,4)+
    icon(v?'builder':'calendar',92,42,.74)+icon(v?'question':'ok',128,42,.62),
    v?'牌子没有告诉我们是谁建的。':'确实看到日期。原句没有写具体年份。']);
  path('s71','查看巢址','day',[['tree',77,39,1.61],['nest',76,31,.72]],q=>
    icon('bird',22+52*q,19+5*q,.58),q=>q<.5?'观察老树上的巢。':'保留这棵树能保护这里的巢址。不同鸟的需要可能不同。');
  path('s72','存放硬币','room',[['box',110,55,1.06]],carry('coin',crossing(23,39,108,50,21),.67),
    q=>q<.6?'想买车还只是愿望。':'把硬币存进盒子体现积攒的计划。',40);
  snap('s73','desk',['!pen','ask','palm'],['笔停了','想求助','举手'],['笔不能写了。','Why not ask? 是开始想办法。','举手把想法变成行动。']);
  snap('s74','day',['?route','map','calm'],['困难','帮助','心情'],['先是在集市迷路。','地图是帮助。','回来后感到 relieved，松了口气。']);
  shift('s75','查看线索',['承诺','考验'],v=>[
    canvas(v?'rain':'day')+icon('friends',49,44,1.13)+icon(v?'storm':'talk',113,38,.94)+
    (v?sticker(110,65,'?',32,plum):''),v?'暴风雨将到，能否履行承诺还没有答案。':'promise 是将来要陪伴对方的承诺。']);
  shift('s77','打开盒子',['原先想','打开后'],v=>[
    canvas('desk')+icon(v?'opened':'box',78,51,1.26)+icon(v?'book':'?doll',78,20,.87),
    v?'打开后看到的是书。':'expected 说明玩具只在预想中。']);
  path('s78','同伴指读','light',[['paper',78,40,1.7]],q=>
    l(58,24+28*q,99,24+28*q,ochre,3)+icon('palm',114,23+28*q,.67,-90),
    q=>'沿同伴指示移动到文中的一行。原文没有指定哪一行，图中只演示查找。');
  path('s79','画出路径','light',[],q=>r(21,i=>i<=Math.round(q*20)?
    d(12+6*i,42+16*Math.cos(i*.35),2.7,blue):'')+icon('flag',136,43,.54)+(q===1?icon('ok',75,26,.63):''),
    q=>q===1?'画出路线后对方点头。不同语言仍可以用图沟通。':'图画提供另一种传递信息的方式。');
  shift('s80','比喻前后',['孤单时','帮助后'],v=>[
    canvas(v?'day':'dusk')+icon(v?'rainbow':'cloud',82,25,1.01)+icon(v?'friends':'child',74,57,.89),
    v?'rainbow 借彩虹表达帮助带来的希望。':'dark cloud 和独处的心境相连。']);
  shift('s81','收获的含义',['采摘','交友'],v=>[
    canvas('day')+icon('tree',29,39,1.36)+icon('friends',102,46,1.16)+icon(v?'heart':'apple',v?104:33,v?16:34,.56),
    v?'gained a friend 给收获增加了另一层含义。':'先看字面上的收获，大家一起摘苹果。']);
  shift('s82','检查叙述',['只看首尾','找缺口'],v=>[
    canvas('light')+icon('?bag',28,38,.94)+icon('bag',123,38,.91)+
    (v?icon('question',76,39,.97)+l(47,39,57,39,slate)+l(95,39,105,39,slate):arrow(51,40,102,40)),
    v?'How 追问中间怎样拿回，原稿还需补写动作。':'开头丢了，末尾又回来。两点之间发生过什么？']);
  path('s83','送包与错车','road',[['child',20,51,.79]],q=>
    icon('bag',44+22*q,48,.61)+icon('bus',89+43*q,35,.75)+fade(icon('cross',102,59,.6),q),
    q=>q<.45?'车已经到点，没有人监督。':'还包的选择付出了错过车的代价。');
  snap('s84','day',['invite','?team'],['现在','下周'],['先收到试选邀请。','下周才决定，能否加入仍未知。']);
  shift('s85','找出困难',['蓝外套','锁住的门'],v=>[
    canvas('day')+icon('blueFox',38,38,1.11)+icon('locked',114,37,1.08)+examine(v?114:38,38,28),
    v?'门被锁上，又没钥匙，妨碍了进门。':'蓝外套描述狐狸的外表，不会阻止它进屋。']);
  path('s86','跟着脚印','day',[['gate',130,40,.92]],q=>
    r(5,i=>icon('prints',22+19*i,48+5*Math.sin(i),.44,90))+icon('child',19+85*q,31,.7),
    q=>q===1?'脚印引到门口。还不知道狗在哪里。':'续写要围绕找狗，注意脚印的方向。');
  snap('s87','road',['bus','bike'],['标题','正文'],['The Last Bus 只是标题。','cycled 明确说最后骑车回去。']);
  snap('s88','desk',['note','sound','idea'],['纸条','朗读','理解'],['信息在纸条上。','有人为他朗读。','at last 交代随后才明白任务。']);
  shift('s89','改变季节',['秋天','冬天'],v=>[
    canvas(v?'winter':'day')+p('M14 78L70 36H83L136 78Z',v?'#e9f5ff':'#e0b078')+
    r(5,i=>icon(v?'snowflake':'goldLeaf',24+24*i,20+(i*17)%44,.49,i*35)),
    v?'冬天小路被雪覆盖。':'金色叶片是秋天所见。']);
  shift('s90','寻找奇幻处',['坐下','椅子说话'],v=>[
    canvas('room')+icon('seat',62,50,1.24)+(v?icon('talk',111,23,.85)+arrow(81,49,102,37):''),
    v?'椅子竟然开口问名字，幻想从这里开始。':'在家里坐下是日常事件。']);
  snap('s91','desk',['robot','switch','?lamp'],['角色','发现','猜想'],['机器人在工厂。','发现标着 Light 的开关。','尝试开关是可以想象的后续，并非已经发生。']);
  path('s92','画地图','room',[['teacher',30,46,1.06]],q=>
    box(61,9,84,57,paper)+fade(icon('map',100,38,1.07),q)+icon('pen',75+55*q,49,.54),
    q=>q===0?'Mr Wu 教地理。':'draws maps 补充他的课堂做法。',70);
  path('s93','跑到门口','day',[['gate',130,42,.93]],q=>icon('wind',24+92*q,22,.61)+icon('run',24+92*q,52,.93),
    q=>q===1?'in seconds 说明很快。like the wind 比喻速度。':'看看从起点到门口的动作，原文没有提到颜色。');
  snap('s94','room',['child','teacher','friends'],['小时候','现在','传递'],['小时候得到老师的帮助。','长大后自己也教书。','pass that on 表达希望将帮助传下去。']);
  snap('s95','room',['plan','calm'],['办法','结果'],['timetable 是解决家务安排的办法。','fewer arguments 是采取办法后观察到的结果。']);
  const kick=(key,note)=>{
    shift(key,'查看射门',['第一次','进球时'],v=>[
      canvas('day')+icon('goal',116,46,1.25)+icon('run',21,48,.85)+
        r(10,i=>d(33+i*8,56-i*(v?1.2:4.9),1.65,ink))+icon('ball',112,v?44:10,.57),
      v?note:'missed 指没有进球。一次没进不能推出永远不行。']);
  };
  kick('s96','后来进球了。文章在两次尝试之间写了练习。');
  kick('p67','得分后又觉得可以再试。ready 指向下一次尝试。');
  lesson('s97',R('合并布景',1,3,2,'块'),v=>[
    canvas('stage')+r(3,i=>i<v?at(40+36*i,40,box(-16,-19,32,37,[gold,mint,sky][i],1)+
      icon(['tree','home','sun'][i],0,0,.57)+icon('palm',0,27,.45)):''),
    '示意把 '+v+' 块拼在一起。Many Hands 指每人贡献一部分，原句没有说一共几块。']);
  shift('s98','互看草稿',['分工','互查'],v=>[
    canvas('desk')+icon('Jo',28,36,.97)+icon('Al',123,36,.97)+
    icon(v?'write':'art',58,41,.67)+icon(v?'art':'write',94,41,.67)+
    (v?arrow(61,15,95,15)+arrow(96,65,60,65):''),
    v?'把作品交给对方看。Jo 检查文字，Al 检查图。':'Jo 画图，Al 写字，先看各自负责什么。']);
  path('s99','骑行上学','road',[['school',121,23,.85]],carry('bike',crossing(21,57,121,57,1)),
    q=>q===1?'停在学校的是自行车。':'instead of taking the bus 说明没有选择公交。');
  shift('s100','让出通道',['原先','移花盆','收摊位'],v=>{
    const left=v?48:65,right=v===2?108:88;
    return [canvas('light')+b(5,8,left-7,64,'#c4e1cc')+b(right,8,146-right,64,'#d5e2ef')+
      icon('pot',left-17,42,.75)+icon('store',(right+146)/2,42,v===2?.7:1)+
      arrow(left,41,right,41,blue),
      ['先看摊位和花盆之间的通道。','只看 Jo 的动作，移开花盆让出一部分空间。','再加上 Ben 缩窄摊位，两个动作都增大了通道。'][v]+'图中宽度是示意。'];
  });
  motion('s101','试改亮度',q=>canvas('room')+icon('door',97,40,1.38)+fade(b(1,0,150,80,night,7),1-.97*q)+fade(icon('question',47,41,.83),1-q),
    q=>q<.1?'原句的房间太暗，看不见门。':'试着增加亮度，门变得可见。so dark 是原因，that 后接结果。');
  shift('s102','看季节',['冬天在','冬天走'],v=>[
    canvas(v?'day':'winter')+icon(v?'blossoms':'snowflake',75,34,.96)+
    icon('girl',v?132:38,51,.81)+(v?arrow(108,18,141,18):''),
    v?'拟人化的 Winter 离开以后，春天回来。':'只要 Winter 还在，就仍在下雪。']);
  snap('s103','desk',['elder','pattern*2'],['过去','现在'],['最先是奶奶教我图案。','现在把两份作品并排检查。']);
  shift('s105','查看两份消息',['卖车','收到车铃'],v=>[
    canvas('room')+icon('!bike',46,43,1.26)+(v?icon('bell',115,36,.88)+l(72,42,94,39,slate,2,'3 3'):''),
    v?'好意仍然成立，但车已卖掉，新车铃暂时没有车可装。':'had sold 说明自行车已经卖了。']);
  path('s107','设想以后','day',[],q=>icon('seed',76,65,.42)+icon('tree',76,65-25*q,.2+1.08*q)+
    fade(icon('apple',63,40,.52)+icon('question',119,21,.6),q),
    q=>q<.3?'先种下去，当下没有收获更多果实。':'只是在设想以后的收益。might 说明不保证一定结果。');
  shift('s109','谁在选人',['我','Sam'],v=>[
    canvas('light')+icon('book',37,42,.87)+icon('Jo',125,21,.77)+icon('Lee',125,59,.77)+
    arrow(62,43,102,v?59:21)+examine(125,v?59:21,19),
    v?'同一个故事，Sam 喜欢 Lee。':'我选择了 Jo。']);
  snap('s110','stage',['star','art'],['愿望','最终分工'],['wanted 说的是想得到主角。','became 表示最后成了布景设计者。']);
  snap('s111','desk',['friends','calm'],['最初','现在'],['开始画画是想和朋友一起。','还在画是因为觉得平静。']);
  travel('s113','home','迷路后借助地图，在天黑之前回家。缩写要留住这三点。');
  shift('s114','切换观察',['预测','实况'],v=>[
    canvas(v?'day':'rain')+icon(v?'sun':'?cloud',76,44,1.16),
    v?'实际整天晴朗，原来的预测要调整。':'猜测将要下雨，还没有实际观察。']);
  path('s116','给木料上色','desk',[['log',68,43,1.46]],q=>
    b(42,32,54*q,20,teal,2)+icon('brush',43+54*q,22,.69,27),
    q=>q<.3?'worked with wood 中木头是材料。':'painted it with a brush 中画笔是工具。');
  snap('s117','road',['!invite','bus'],['无法赴约','可能原因'],['can’t come 没有说明不喜欢主人。','末班车已走，可以解释交通上的困难。']);
  shift('s118','查看身份',['初见','揭晓'],v=>[
    canvas('night')+icon(v?'probe':'flash',v?96:54,38,1.1)+icon(v?'globe':'question',v?36:116,41,.77),
    v?'揭晓是自己发出的探测器返回。':'引号中的 visitor 暂时只是一道闪光的称呼。']);
  motion('s119','看清轮廓',q=>canvas('room')+icon('coatChair',75,40,1.52)+
    fade(b(1,1,150,78,night,8),.75*(1-q))+fade(icon('?dog',31,23,.86),1-q),
    q=>q<.5?'狗是人物对轮廓的猜测。':'看清以后是椅子上的外套。');
  snap('s120','room',['castle','child','friends'],['最初','独自一人','后来'],['最初渴望宫殿。','住进去却独自一人。','新愿望是有人陪伴。']);
  snap('s121','books',['detective','ask'],['导读','当时的我'],['导读已经说来访者是侦探。','那时的我还在问 Who is he?']);
  snap('s122','room',['nervous','loop'],['低声说','还要试'],['最初担心自己做不到。','Again! 表现出更愿意尝试。']);
  snap('s123','stage',['flute','quiet'],['演奏','安静'],['so beautifully 修饰演奏。乐器只作示意。','that 后交代大家安静下来，这是结果。']);
  shift('s125','换讲述人称',['May','I'],v=>[
    canvas('desk')+icon(v?'me':'May',22,40,.87)+icon('write',56,39,.69)+icon('Ben',99,40,.9)+
    icon('art',132,41,.68)+(v?icon('talk',47,14,.47):''),
    v?'May 讲自己的故事时改成 I wrote。Ben 仍然是画图的人。':'先确定 May 写，Ben 画。']);
  snap('s126','sea',['boat','?child'],['已见','猜测'],['已经发现空船。','Might 引出对是否回来的一种猜测。']);
  shift('s127','互查过程',['交换','修改'],v=>[
    canvas('desk')+icon('Jo',22,44,.81)+icon('paper',62,40,.96)+icon('paper',111,40,.96)+
    (v?icon('pen',104,40,.74)+l(96,50,119,50,coral,2):arrow(62,12,111,12)+arrow(111,68,62,68)),
    v?'借助 Jo 找到一处问题。这不能保证以后不再出错。':'两人先交换草稿，才能互相检查。']);
  snap('s128','room',['sorry','Lee','talk'],['道歉','接受','交谈'],['我先为说过的话道歉。','Lee 接受了道歉。','双方回应后恢复交谈。']);
  shift('s129','检查证据',['看得见','听得见吗'],v=>[
    canvas('books')+icon('disc',48,39,1.18)+(v?icon('?sound',114,41,.81):examine(48,39,29)),
    v?'guessed 表示猜测。未听到唱片播放，不能确认它还能用。':'能确认架子上确有一张唱片。']);
  snap('s130','room',['phone','bed'],['致电','回应'],['洪水过后我打电话给邻居。','邻居提供了一间房。没有写房子重建。']);
  shift('s131','看两个动作',['看表','望路'],v=>[
    canvas('road')+icon('child',36,43,1.09)+(v?l(45,30,131,45,jade,2,'3 3')+icon('?bus',120,31,.84):icon('watch*2',103,39,1.27)),
    v?'再看她望向公交车道，能推测可能在等车。':'看了两次表，还不知道她在等什么。']);
  path('s133','观察雨滴','rain',[['leaf',45,41,1.23],['coat',119,45,1.07]],q=>
    icon('drop',21+43*q,20+26*q*q,.48)+arrow(73,45,91,45),
    q=>q<.5?'先观察叶片上雨滴的运动。':'从叶片获得启发，再设计雨衣。不能说发明了叶片。');
  path('s134','回家路上','road',[['home',128,25,.76]],carry('car',crossing(26,53,113,53,0),.88),
    q=>q<.5?'错过的是末班车。':'最后坐的是亲属的车。叙事结尾要保留这个方式。');
  motion('s135','试改含水量',q=>canvas('desk')+box(10,7,132,66,paper)+
    l(28,22,111,49,blue,2.7+q*5)+r(4,i=>l(41+18*i,27+6*i,41+18*i,28+6*i+q*(16+5*(i%2)),blue,2+q*4))+
    icon('drop',123,24,.35+.5*q),q=>q>.5?'水较多时示意颜料流开。':'照着 less water 再试，画线变清楚。滑块只作相对示意。',90);
  snap('s136','room',['?child','key'],['先前','后来'],['因为怀疑而离开。','给出唯一的钥匙，可能表示更加信任了。']);
  snap('s137','stage',['nervous','clap'],['担心','实际回应'],['先害怕没人关心。','观众要求再演一次，说明感兴趣。']);
  shift('s138','查看池塘',['原先','清晨'],v=>[
    canvas('lake')+(v?icon('question',76,56,.79):icon('fish',76,56,.9)+icon('ok',121,34,.57)),
    v?'看不到鱼了，值得复查。还不能确定鱼为什么不见。':'fine 是当时的判断。']);
  path('s139','两份礼物','room',[['me',20,42,.82],['Jo',132,42,.82]],q=>
    icon('book',51+51*q,23,.66)+icon('book',102-51*q,56,.66)+arrow(53,38,99,38)+arrow(99,43,53,43,plum),
    q=>q<.5?'两本书的书名相同。':'方向相反，各给对方一本。');
  shift('s140','句尾变化',['原先','加 yet'],v=>[
    canvas('light')+sticker(v?61:76,17,v?'I can’t do it yet.':'I can’t do it.',v?110:95)+
    icon('!ok',39,52,.77)+(v?arrow(65,53,92,53)+icon('question',115,52,.73):''),
    v?'yet 给以后留下可能，并不保证一定成功。':'否定句表达目前做不到。']);
  lesson('s141',R('重现回忆',1,3,1,'次'),v=>[
    canvas('rain')+icon('child',26,41,.98)+arrow(51,41,72,41)+r(v,i=>icon('memory',88+i*22,36+12*(i%2),.54)),
    '示意回想 '+v+' 次。once 的经历只有一次，whenever 写的是再次想起。']);
  path('s142','看谁到了','room',[['chair',109,47,1.17]],carry('boy',crossing(22,43,105,39,3),.88),
    q=>q<.5?'起初只看到空位。':'哥哥或弟弟及时到来，可以推测空位是为他留的。');
  shift('s144','跟随叙述',['记忆中','实际位置'],v=>[
    canvas('room')+icon('book',71,55,.92)+icon('home',115,49,.87)+
    (v?examine(115,48,25):icon('school',32,27,.84)+r(3,i=>d(62-i*6,46-i*5,2+i,paper))),
    v?'was reading at home 是当时实际所在。':'reminded 引出学校的回忆，并没有走回学校。']);
  snap('s145','stage',['Jo','mic','clap'],['代班','主持','结果'],['stood in 表示临时代替。','Jo 替主持人工作。','went well 表示播出效果不错。']);
  shift('s146','追踪原因',['灯光','等候'],v=>[
    canvas('night')+d(40,38,27,'#ffcf5180')+icon('lamp',40,39,.99)+
    (v?icon('?Dad',117,39,.89)+icon('watch',83,48,.53):''),
    v?'结尾说在等爸爸，留灯可能与等候有关。':'灯一直亮着，还不能推出忘记睡觉。']);
  path('s148','跟着人物','road',[['bus',108,41,1.6]],q=>
    icon(q===1?'child':'run',21+82*q,54-20*q*q,q===1?.48:.73),
    q=>q===1?'on board 证实已经上车，catch 在此表示赶上。':'看动作的目标，人物正跑向公交车。',40);
  snap('s149','rain',['!run','sofa','happy'],['取消','休息','心情'],['下雨取消了散步。','刚结束长途旅行，意外得到休息。','glad 是本人直接说出的心情。']);
  path('s150','抛接球','day',[['Jo',26,52,.99],['Sam',126,52,.99]],carry('ball',crossing(39,47,114,47,32),.58,72),
    q=>q===0?'Jo 先把球抛出。':q===1?'Sam 接到球，threw 和 caught 分属两个人。':'球从 Jo 飞向 Sam。',50);
  who('s151','me','friends',['曾得到','想传递'],['同学曾经帮助我说话。','下一年我打算帮助别人。计划尚未发生。'],'room',-1);
  shift('s152','回到时间点',['2010','today'],v=>[
    canvas('light')+icon('map',v?112:38,27,.93)+l(24,58,130,58,teal,3)+
    flag(38,64,'2010',!v)+flag(112,64,'today',v),
    v?'still works 说明今天仍在做，使用一般现在时。':'began 和过去的具体年份 2010 对应。']);
  motion('s153','看看门后',q=>canvas('room')+icon('wrapped',78,43,1.21)+
    b(28-24*q,5,50-24*q,70,'#925139',2,ink)+b(78+48*q,5,50-24*q,70,'#925139',2,ink)+
    d(71-48*q,42,3,gold)+d(85+48*q,42,3,gold),q=>q<.35?'门锁着，并不能说明里面是空的。':'揭开画面可见包装礼物，可能是想给惊喜。');
  path('s155','走进舞台','stage',[['open',33,40,1.16]],q=>
    icon('Ana',34+75*q,42,.94)+icon('letter',47+75*q,43,.47),
    q=>q<.5?'Ana 从门口进场。':'位置变了，但信始终拿在手上。',40);
  snap('s156','desk',['Dad','ask','write'],['爸爸','提问','决定'],['Dad 是提问的人。','问题是你打算做什么。','决定写日记的人是我。']);

  // A mood can be inferred from an action or explicitly stated. Respect
  // words such as may, only, also and before when comparing alternatives.
  snap('p1','park',['parkSign','proud'],['参加目的','事后感受'],['to help the park 是动机。','felt proud 描述后来觉得自豪。']);
  path('p2','传递笔记','room',[['Jo',23,43,.87]],q=>icon(q>.8?'calm':'nervous',124,41,.9)+
    icon('note',45+57*q,42,.62),q=>q<.8?'在课堂上原先很困惑。':'收到笔记之后感到 relief，松了口气。');
  shift('p3','听谁说',['旁人','本人'],v=>[
    canvas('room')+icon('boy',31,45,.89)+icon('girl',121,45,.89)+
    icon(v?'nervous':'happy',76,25,.92)+arrow(v?99:52,49,v?85:67,44),
    v?'I’m nervous 是本人说出的心情。':'looks happy 是旁人对外表的判断。']);
  path('p4','后退距离','dusk',[['door',134,44,.8]],q=>icon('child',96-62*q,46,.93)+icon('afraid',78-44*q,17,.59),
    q=>q<.2?'先看人物相对暗处的位置。':'后退和 I’m afraid 一起提示害怕。',30);
  path('p5','靠近球场','day',[['friends',115,46,.95],['ball',88,64,.58]],q=>
    icon('child',21+45*q,51,.87)+icon('talk',41+45*q,23,.67),
    q=>q<.3?'先看到朋友在玩球。':'Let me join! 明确想参加，还没有说已经加入。');
  shift('p7','切换社员',['Jo','May'],v=>[
    canvas('books')+icon(v?'May':'Jo',36,45,1.19)+arrow(62,42,81,42)+icon(v?'friends':'book',112,42,.96),
    v?'May 说 to meet people，想结交朋友。':'Jo 说 to read，参加是为了阅读。']);
  path('p8','给笔找位置','desk',[['box',119,52,1.08]],carry('pen',crossing(23,35,116,42,13),.73,32),
    q=>q<.4?'之前丢过三次笔。':'现在有固定收纳位置，目的是下次更容易找到。');
  snap('p9','day',['sad','calm'],['早晨','现在'],['was sad 描写过去。','Now 说明当前已经没事了。']);
  shift('p10','是否找到',['丢失时','找回时'],v=>[
    canvas('room')+icon(v?'bag':'?bag',39,41,.98)+arrow(66,40,87,40)+icon(v?'happy':'nervous',117,39,1.13),
    v?'Here it is! 后马上微笑，把笑容和找到包连起来。':'担心和丢失书包相连。']);
  snap('p13','room',['tired','idea','calm'],['外观','解释','自述'],['说话人觉得对方看起来累。','本人解释自己只是在思考。','feel fine 才是本人确认的状态。']);
  motion('p14','雪花落下',q=>canvas('winter')+icon('wow',76,43,1.07)+
    r(6,i=>icon('snowflake',16+i*23,8+((12*i+40*q)%58),.29,q*68)),
    q=>'初雪的画面配合 Wow! 和 beautiful，说明说话人感到惊喜。');
  path('p15','观察小狗','room',[['drum',21,39,.82],['chair',118,38,1.1]],q=>
    icon('dog',57+59*q,56,q>.84?.5:.68)+icon('heart',44,17,.57),
    q=>q<.8?'I loved 是人直接陈述的感受。':'小狗躲到椅子下。它可能害怕，但没有开口说话。');
  snap('p17','room',['sad','talk','happy'],['想放弃','再试试','微笑'],['原先已经想放弃。','Try again 是同伴的鼓励。','微笑出现在鼓励之后。']);
  path('p18','递出相册','room',[['child',21,44,.85],['girl',130,44,.84]],
    carry('album',crossing(46,48,105,47,10),.84),q=>q<.5?'for you 标出礼物的接受者。':'听到 I’ll miss you，把相册放回告别的情境。',40);
  snap('p19','books',['bored','book'],['人','事物'],['bored 刻画先前在家的人。','interesting 修饰令他感兴趣的书。']);
  shift('p20','读照片',['看画面','读图注'],v=>[
    canvas('desk')+box(14,7,124,65,paper)+icon('cake',v?52:77,35,1.06)+
    (v?icon('proud',108,36,.77)+sticker(78,62,'proud',50):l(68,17,82,53,ink,2)),
    v?'感受来自图注中的 proud。':'照片能直接看到分蛋糕的动作。']);
  path('p21','试送雨伞','rain',[['Jo',111,54,.76]],carry('umbrella',crossing(30,39,111,28,6),1.03),
    q=>q<.25?'Jo 经常在雨中步行。':'雨伞可以满足日常遮雨需要，不能由此推出讨厌走路。');
  path('p22','加入合影','room',[['cake',46,54,.69]],q=>
    icon('Dad',128-57*q,38,.96)+icon(q>.8?'happy':'sad',32,22,.65)+icon('camera',120,58,.59),
    q=>q<.8?'过生日时很想念爸爸。':'爸爸赶来合影，欢呼紧随其后。');
  snap('p23','stage',['stageShow','happy','home'],['演出','微笑','回家'],['cheered me up 指让心情好转。','微笑提供了第二条线索。','结尾带着笑容回家。']);
  shift('p25','切换线索',['花园','同伴','感受'],v=>[
    canvas('park')+icon('elder',43,48,.93)+icon('child',109,50,.82)+icon('tea',75,55,.64)+
    (v===2?icon('calm',75,21,.62):v?examine(43,48,24)+examine(109,50,22):icon('flower',17,27,.71)),
    ['地点在花园，人物一起喝茶。','人物是 Grandma 和我。','两个人都觉得放松。'][v]]);
  shift('p26','午餐分配',['Jo','Ben'],v=>[
    canvas('desk')+icon(v?'Ben':'Jo',32,31,.91)+icon('child',123,33,.76)+
    icon('bread',34,61,.61)+icon('bread',v?62:121,60,.61),
    v?'Ben 把食物都留给自己，和 selfish 的含义相符。':'Jo 愿意分享，符合 generous。']);
  snap('p27','day',['calendar','trophy','wow'],['等待','获胜','感受'],['等了整整一年。','finally won 说明期盼实现了。','结合感叹号，能推测很兴奋。']);
  snap('p28','day',['town','barn','calm'],['城市','农场','体会'],['从城市离开。','来到农场是发生的事件。','耐心是学到的品质，不是城市名。']);
  path('p29','沿鸟巢绕行','day',[['tree',76,30,1.17],['nest',76,29,.62]],
    carry('child',crossing(17,39,135,39,-25),.67),q=>q<.2?'先注意树上有鸟巢。':'轻声且绕开树，可能是不想打扰。小路只作示意。');
  shift('p30','试选一项',['玩具','陪伴'],v=>[
    canvas('room')+icon('doll',36,39,1.01)+icon('family',112,39,1)+examine(v?112:36,39,28),
    v?'together 解释了她为什么更愿意和爸爸相处。':'玩具是没有选择的那一项。']);
  snap('p31','stage',['tremble','clap','happy'],['事前','掌声','事后'],['轮到自己之前紧张。','听到掌声时已经表演过。','事后可说 What a relief!']);
  path('p32','找回小狗','park',[],q=>icon(q>.8?'happy':'sad',47,33,.87)+icon('dog',129-62*q,56,.84),
    q=>q<.8?'寻找时落泪，表现担心。':'抱住小狗后大笑，感受到喜悦。');
  snap('p33','desk',['nervous','loop','proud'],['太难','再试','我能行'],['最初觉得太难。','人在困难后又尝试一次。','I can do it! 表示自信增强。']);
  snap('p35','day',['shout','child','ask'],['以前','现在','下一步'],['used to shout 是过去的行为。','现在愿意听孩子们说话。','顺着变化，可以预测他会征求意见。']);
  path('p36','沿山路看','day',[['mountain',83,41,1.51]],carry('child',crossing(30,62,85,20,1),.62),
    q=>q===1?'到顶是自豪的原因。':'看脚步是途中做的事，还没有到山顶。',50);
  snap('p37','day',['dog','right','sad'],['散步','离开','想念'],['回忆和 Spot 的散步。','明天就离开。','miss 表示舍不得过去一起做的事。']);
  shift('p38','查看 also',['只读前句','再读后句'],v=>[
    canvas('desk')+icon('tired',37,35,1.02)+(v?title(76,43,'+',15,ink,16)+icon('proud',115,35,1.04):''),
    v?'also 把自豪加上来。两种感受可以同时存在。':'长时间工作让人物疲惫。']);
  path('p39','跟随 Ben','room',[['art',28,31,.87],['door',129,42,1.01]],q=>
    icon('Ben',56+69*q,54,.83)+icon('angry',57+66*q,22,.58),
    q=>q<.4?'前面是关于海报的争吵。':'stormed off 指怒气冲冲地离开。不是气象现象。',40);
  shift('p40','改变活动',['等待','玩耍'],v=>[
    canvas('day')+icon(v?'ball':'watch',37,40,1.03)+arrow(63,40,87,40)+icon(v?'happy':'bored',117,40,1.02),
    v?'great fun 修饰玩耍的感觉。':'boring 评价的是等候。']);
  shift('p42','检查依据',['自评','引文'],v=>[
    canvas('light')+icon('idea',33,40,.96)+arrow(60,42,79,42)+
    (v?sticker(112,41,'“To share.”',69):icon('question',111,41,.88)),
    v?'引出她说过的话，给出具体证据。':'只有 I could explain 的自评，还没有引出原话。']);
  shift('p43','形容的是谁',['演出','我'],v=>[
    canvas('stage')+icon('mic',36,32,.84)+icon('wow',114,32,.88)+arrow(60,30,90,30)+
    sticker(36,64,'exciting',60,v?slate:jade)+sticker(115,64,'excited',60,v?jade:slate)+
    examine(v?114:36,29,22),v?'I was excited. 感到兴奋的是人。':'The show was exciting. 演出引起这种感受。']);
  snap('p45','light',['!trip','write'],['放弃的','保留的'],['miss the trip 意味着错过旅行。','finish my book 是留下来的目标。']);
  shift('p46','读到哪里',['环境','行动'],v=>[
    canvas('day')+icon('dryWell',34,42,1.02)+
    (v?arrow(62,40,78,40)+icon('bag',115,39,.97)+icon('water',95,51,.54):icon('drop',118,39,.55)),
    v?'节水和收拾行李是随后采取的行动。':'almost dry 指井里几乎没水了。']);
  snap('p47','books',['map','book'],['目标','办法'],['想学画地图。','taught herself 是通过读书自学。']);
  path('p48','走向舞台','stage',[['chair',27,48,.84],['mic',113,45,.91]],
    carry('child',crossing(27,34,95,40,5),.81),
    q=>q<.3?'最初只是来宾。':'结尾已经指挥乐队，身份发生变化。');
  shift('p49','走到哪里',['外面','里面'],v=>[
    canvas(v?'room':'day')+icon(v?'quiet':'shout',39,42,.88)+icon(v?'afraid':'crowd',114,42,.95)+
    at(60,40,flare(v?slate:ochre),v?.6:1.7),
    v?'whisper 表示低声说话，里面的气氛令人不安。':'外面传来欢呼声。']);
  snap('p51','stage',['nervous','calm','proud'],['之前','进行中','事后'],['Before hosting 对应 nervous。','During 对应 calm。','Afterwards 对应 proud。']);
  snap('p52','room',['question','ask'],['她的回答','他的追问'],['Maybe 表示犹豫，还没有完全否定。','Please let me try! 表示继续争取。']);
  snap('p53','stage',['mic','nervous','friends'],['触发','感受','计划'],['发言是紧张出现的情境。','nervous 直接描述感受。','本周和 Jo 一起练习是应对计划。']);
  path('p54','打开邮件','desk',[['mail',51,43,1.04]],q=>
    at(64+45*q,45-9*q,prop.paper,.16+.82*q)+fade(icon('calm',126,62,.6),q),
    q=>q<.3?'原先以为文件丢了。':'邮件里找到副本，可以推测松了口气。');
  travel('p55','route','to see for himself 说明到现场的目的是亲自核对。');
  shift('p56','变化步骤',['原形','变词尾','搭配'],v=>[
    canvas('light')+icon(v===2?'nervous':'pen',22,40,.78)+
    sticker(67,40,v?'worried':'worry',62,v?jade:slate,14)+
    (v===2?sticker(124,40,'about',46,blue):v===1?arrow(74,65,82,50,ochre)+title(94,69,'-ied',33,ink,12):
      arrow(85,65,81,50,ochre)+title(94,70,'y',24,ink,12)),
    ['先看动词 worry。','将词尾 y 换成 i 再加 ed，得到 worried。','be worried about 后面可以接 the test。'][v]]);
  snap('p57','stage',['calm','happy'],['第一段','最后一段'],['first 对应平静。','last 对应快乐。']);
  path('p61','回到家乡','day',[['town',25,25,.85],['home',125,26,.82]],q=>
    icon(q===1?'teacher':'child',23+101*q,60,.72),
    q=>q===1?'to teach 说出返回家乡的目的。':'先在城里学习，随后往家走。');
  shift('p62','演出阶段',['开场','结尾'],v=>[
    canvas('light')+r(v?9:4,i=>b(9+i*(v?8:18),20+(i%2)*6,4,40-12*(i%2),teal,2))+
    icon(v?'wow':'calm',118,39,1.06),
    v?'标记更密，表示 quick ending。人物感到兴奋。':'标记较疏，表示 slow opener。人物心情平静。']);
  path('p63','盖好被子','night',[['bed',78,50,1.2]],q=>
    b(57,34,47*q,24,sea,4)+icon('palm',54+47*q,29,.58,70)+icon('quiet',129,21,.57),
    q=>q===0?'故事发生在夜里。':'盖被子的动作可能在传达关心，离开时没有说话。');
  shift('p64','看物品去向',['归还钱包','谢绝报酬'],v=>[
    canvas('day')+icon('Jo',22,45,.9)+icon('child',129,44,.91)+icon(v?'money':'wallet',74,47,.82)+
    (v?arrow(117,21,43,21,slate)+icon('cross',47,22,.52):arrow(40,21,116,21)),
    v?'对方可能给钱，但 Jo 谢绝了报酬。':'钱包回到陌生人手中。']);
  snap('p66','room',['chair','tea','calm'],['留座','倒茶','感受'],['为客人留了位置。','又为客人倒茶。','felt at home 表示感到自在。']);
  motion('p68','调整握笔',q=>{
    const fingers=r(3,i=>at(78+q*7,32+i*9,b(-14-q*9,-5,31,9,'#ffbf93',4,ink),1,i*q*4));
    return canvas('desk')+box(15,10,122,58,paper)+l(38,51,46+42*q,51,ink,2)+
      at(-31+42*q,5,box(73,3,9,48,ochre,2)+fingers,1,-6*q);
  },q=>q<.3?'too tightly 表示一开始握得太紧。':'手指逐渐松开，人物可能变得平静。只凭动作不能确定心情。',20);
  function install([id,name,key,one,two,pass,miss,why],alias,plots,relation){
    if(labs[id])throw Error(id);
    const k=+key.split('-')[1],notes=[one,two],order=(k+name.length+pass.length)%2;
    const options=order?[miss,pass]:[pass,miss],art=i=>sketch(plots[i]),example=rehearsals[alias];
    const variable=example.input;
    const controls=[R('回看线索',1,2,1,'格'),C('判断',options,(k+1)%2),
      C('阅读',['看单格','两格对读']),variable];
    const suggestion=(variable.labels?'点右图切换“':'拖右图调整“')+variable.name+'”，再用原句核对。';
    const question='点左图听读，拖黄钮回看。'+suggestion;
    lab(id,name,'narrative-895-'+key,question,controls,'核对依据',([n,response,both,v],show)=>{
      const selected=n-1,ok=response===order,opened=!!(both||show),source=i=>art(i),idea=i=>art(2+(i===order?0:1));
      const allText=opened?notes.map(plain).join(' '):plain(notes[selected]);
      const entry=(i,y)=>{
        const active=selected===i,visible=active||opened;
        const tile=roundBox(4,y,189,47,active?ivory:paper,active?ochre:fog,active?1.9:1.2);
        const stamp=visible?frame(28,y+26,source(i),active,active?.357:.316):
          r(7,j=>{const h=[4,10,16,8,14,8,5][j];return l(15+j*4,y+25-h/2,15+j*4,y+25+h/2,slate,2.6)});
        const words=visible?block(120,y+23,notes[i],136,opened,ink,14.3):r(3,j=>d(107+j*12,y+24,3.2,slate));
        return tap(0,i+1,tile+part('clue'+i,stamp)+
          d(14,y+11,8.5,active?ochre:slate)+title(14,y+15,i+1,13,paper,12)+words);
      };
      const clues=part('source',entry(0,4)+entry(1,55))+
        roundBox(4,106,189,31,paper)+rail(0,n,1,2,25,90,121)+
        tap(2,+!both,roundBox(116,106,77,31,opened?jade:sky,opened?jade:sea)+title(154,126,both?'看单格':'两格对读',68,opened?paper:ink,13));
      const claim=i=>{
        const active=response===i,x=i?182:4;
        const line=active?(show?(ok?jade:coral):blue):fog;
        const fill=active?(show?(ok?mint:'#ffe3d2'):sky):paper;
        return tap(1,i,roundBox(x,142,174,54,fill,line,active?2:1.2)+
          frame(x+26,170,idea(i),active,active?.375:.31)+block(x+110,169,options[i],120,false,ink,14)+
          (active?p('M'+(x+7)+' 143h16l-8 9Z',line):''));
      };
      const answer=part('reply',claim(0)+claim(1));
      const [stage,note]=example.view(v),kind=example.kind;
      const adjust=variable.labels?
        r(variable.labels.length,j=>{
          const w=150/variable.labels.length,x=201+j*w;
          return tap(3,j,roundBox(x,107,w-2,29,j===v?jade:paper,j===v?jade:fog)+title(x+w/2-1,126,variable.labels[j],w-6,j===v?paper:ink,13));
        }):rail(3,v,variable.min,variable.max,217,334,121);
      const object=part('trial',at(200,24,stage+(example.split?'':b(0,0,152,80,'transparent'))));
      const direct=example.split?object:variable.labels?tap(3,(v+1)%variable.labels.length,object):drag(3,object,117/(variable.max-variable.min));
      const hero=part('figure',roundBox(198,3,156,134,paper,'#b9d6cc')+sticker(221,14,kind,41,jade,12)+
        title(297,18,relation,104,ink,13.5)+direct+adjust);
      const lead='第 '+n+' 格 · '+relation+' → '+options[response];
      const feedback=(ok?'有依据。':'再查两格里的线索。')+pass+' '+why;
      const cue=variable.name+' '+(variable.labels?.[v]??(v+variable.unit))+' · '+note;
      return [part('outer',clues+answer)+hero,allText+'\n'+lead+'\n'+cue,feedback+'\n'+cue];
    });
    const entry=labs[id];
    if(!entry)return;
    englishPlayback880(entry,controls[0]);
    const setup=entry.run;
    entry.run=(root,result)=>{
      setup(root,result);
      const panel=root.querySelector('.narrative895'),stage=panel.querySelector('.project-stage');
      const viewport=document.createElement('div'),cue=document.createElement('p'),detail=document.createElement('p'),toggle=document.createElement('button');
      viewport.className='story-view';cue.className='story-cue';toggle.className='story-zoom';
      detail.className='story-note';detail.setAttribute('aria-hidden','true');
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
      stage.addEventListener('click',e=>{
        if(e.isTrusted&&e.target.closest('[data-tap="0"]'))listen?.click();
      });
      sync();
    };
  }
  // Prompt, evidence pair, supported and unsupported readings, explanation.
  // The four corresponding sketches are independent of option order.
  install(["english.stage-adaptation-preserve-causal-clue-and-viewpoint","把英语叙事改成戏剧时保留关键线索和人物视角","2-0","Jo hid my ~key~.","I saw ~Jo~ by the door.","I saw Jo by the door.","Jo saw me at the door.","改成台词时保持 I 的视角，别把看见和被看见的人互换。"],'s1',["room:Jo+key","room:Jo+door","me>Jo","Jo>me"],'谁看见谁');
  install(["english.implied-story-meaning-check-two-independent-clues","用两个以上叙事线索核对隐含意思","2-1","Lee's coat was ~wet~.","He ~left his umbrella~ at school.","He may have walked in the rain.","He stayed dry all day.","两条线索支持一种可能，不能断定他说过具体经过。"],'s2',["rain:wetCoat","day:school+umbrella","rain:child","day:child+sun"],'湿衣与推测');
  install(["english.yilin3-mark-a-farm-story-continuation-as-imagined","区分农场英语故事已经画出的线索与续编情节","2-2","A ~dog~ runs by the barn.","A bird sits on the ~roof~.","The bird is on the roof.","The bird flies away.","分清已经出现的画面和后来可能发生的情节。"],'s3',["day:dog+barn","day:roofBird","day:roofBird","sky:flyingBird"],'停在哪里');
  install(["english.fltrp-wusi-seven-lower-distinct-past-scene","在英语助人叙事中区分进行中的背景与突然出现的动作","2-3","I ~was riding~ home.","A box ~fell~ off her bike.","I was riding when it fell.","The box fell before I set off.","过去的持续动作构成背景，突然发生的事落在其中。"],'s4',["road:bike+home","road:fallBox","bike>fallBox","fallBox>bike"],'骑行中发生');
  install(["english.yilin-5u-learning-break","从故事里找出让人物突然明白的线索","2-4","I couldn't find my ~key~.","Then I ~heard it~ in my coat.","The sound gave me a clue.","A friend gave me a new key.","听见声音是找到线索的转折，故事没有写到朋友送钥匙。"],'s5',["room:?key","room:coat+sound","sound>key","friends>key"],'听见的线索');
  install(["english.beijing-six-upper-ask-for-a-distinguishing-clue-in-a-quiz","用英语人物猜谜中的第二条线索排除同类人物","2-5","~Jo and May~ wear caps.","Only ~May~ has a ball.","It's May with the ball.","It's Jo with the ball.","先找戴帽子的两个人，再用球排除一人。"],'s6',["day:capJo+capMay","day:capMayBall","capMayBall","capJoBall"],'帽子和球');
  install(["english.beijing-four-upper-same-weather-new-feeling","读懂英语故事中天气未变而喜好改变的原因","2-6","It was ~still raining~.","Now I could ~float my boat~!","Rain made a new game possible.","I liked it because the rain stopped.","天气没有变，变化的是可以玩的活动。"],'s7',["rain:cloud","rain:wetBoat","rain:boat","day:boat"],'雨中的游戏');
  install(["english.beijing-three-upper-recover-a-missing-colour-from-the-result","根据英文调色结果反查漏写的一种颜色","2-7","I mixed ~blue~ with one colour.","My paint turned ~green~.","I added yellow paint.","I added more blue paint.","在常见课堂颜料混色中，蓝与黄可调绿。再加同色不能解释颜色变化。"],'s8',["desk:blue+question","desk:green","yellow","blue"],'颜料混合');
  install(["english.describe-a-drawn-character-s-appearance-and-actions-in-english","用英语分开描述角色的外形和能做的动作","2-8","My bird has a ~long tail~.","It can ~sing~.","Its tail is long. It can sing.","It has a song. It can grow a tail.","has 描述已有的外形，can 后报告本领。"],'s9',["day:longTail","day:trill","longTail>trill","sound>tail"],'外貌与本领');
  install(["english.pep-three-lower-distinct-home-again","根据英文故事的地点变化判断角色是否回到家乡","2-9","We ~left~ our town in May.","In June we came ~back~.","We returned in June.","We left home in June.","left 和 came back 方向相反。"],'s10',["day:town>right","day:left+town","june>home","june>right"],'离开和回家');
  install(["english.pep-three-lower-reading-spot-the-friend","把英文朋友导图改成能猜出人物的线索","2-10","Both friends wear ~glasses~.","Only ~Bo~ reads this book.","Glasses and this book point to Bo.","Glasses alone point to Bo.","共同特征只能圈定范围，要加上能区分两人的线索。"],'s11',["books:glasses*2","books:Bo+book","glasses>book","glasses"],'共同与独有');
  install(["english.pep-three-upper-help-reply","用同伴的英语回应找出故事里的帮助动作","2-11","“This box is ~heavy~.”","“Thanks for ~lifting~ it, Nan.”","Nan helped lift the box.","Nan put more things in the box.","从感谢的话反推具体帮忙动作。"],'s12',["room:heavy","room:Nan+lift","lift","box>plus"],'手上动作');
  install(["english.pep-three-upper-new-plants","在英语植物故事结尾认出新长出的下一代","2-12","The old plant left ~seeds~.","~New plants~ grew from them.","The seeds grew into new plants.","The old plant moved to a new pot.","them 指种子，结尾出现的是下一代。"],'s13',["day:tallPlant+seed","day:sprout*2","seed>sprout","tallPlant>pot"],'种子的去向');
  install(["english.pep-three-upper-story-answer","找出英语动物故事结尾得到肯定的本领","2-13","The dog ~found~ the lost ball.","“What a good ~nose~!”","They praised its sense of smell.","They praised its singing.","结尾称赞的身体部位对应找球时用到的本领。"],'s14',["park:dog+ball","day:nose+happy","nose","sound"],'找球的本领');
  install(["english.beijing-four-lower-carry-a-new-speaker-and-action-through-a-repeated-song","改编英语问答歌时把新角色和动作带到每个重复位置","2-14","New role: ~fish~. Action: ~swim~.","Use the ~same pair twice~.","Fish swim. Fish swim.","Fish swim. Birds fly.","改编时两个重复位置都要换成新角色和动作。"],'s15',["lake:fish+swim","lake:fish*2","fish>fish","fish>bird"],'重复同一对');
  install(["english.beijing-four-upper-lantern-riddle-two-clues","用英语灯谜里的类别和比喻锁定谜底","2-15","I am in the ~night sky~.","I look like a ~tiny light~.","A star fits both clues.","A lamp on the desk fits both.","像小灯是比喻，夜空的范围还要保留。"],'s16',["night:moon","night:star","night:star","desk:deskLamp"],'两条线索');
  install(["english.compare-two-attempts-in-an-english-fable","对照英语寓言中两次尝试的做法和结果","2-16","I ~swam~ and got tired.","I took a ~boat~ and arrived.","The boat got me across.","I swam all the way.","比较两次尝试，选择真正产生结果的做法。"],'s17',["sea:swim+tired","sea:boat+flag","boat","swim"],'如何到岸');
  install(["english.jieli4-care-choose-advice-that-fits-both-a-person-s-ability-and-a-posted-rule","读取角色能力和书面规定，选择同时合适的一项建议","2-17","I can ~ride~ and run.","Sign: ~No bikes~ in the park.","Try running here.","Ride here.","先看能做什么，再排除标牌禁止的活动。"],'s18',["day:bike+run","park:!bike","park:run","park:bike"],'能力与规定');
  install(["english.jieli4-now-track-each-animal-action-as-two-picture-frames-change","按两个画格保持同一角色的动作记录","2-18","~Ann~ kicked a ball.","Then ~Ann~ sat. Tom ran.","Ann kicked and then sat.","Ann kicked and then ran.","保持记录对象是 Ann，最后跑的是 Tom。"],'s19',["day:Ann+kick","park:seat+TomRun","kick>seat","kick>run"],'谁接着做');
  install(["english.pep-four-upper-original-hat-joke","用雪人与人的不同需要解释英语故事的笑点","2-19","“~Wear my coat~,” said Jo.","“I like the ~cold~,” said Snowman.","Jo and Snowman need different things.","Both want to get warm.","人怕冷，故事里的雪人却喜欢冷，笑点来自需要不同。"],'s20',["snow:Jo+coat","winter:snowman","coat>snowman","coat*2"],'两位说话者');
  install(["english.pep-four-upper-original-rain-ending","根据英语故事的结尾修正对雨天活动的判断","2-20","“~No games~ in this rain!”","Then we raced ~paper boats~.","We played after all.","We never played.","结尾的实际行动能修正开头的判断。"],'s21',["rain:!ball","rain:boat*2","rain:boat","rain:!boat"],'顾虑与结果');
  install(["english.read-an-english-story-goal-attempt-and-continuation","从英语故事分清目标、尝试和后续行动","2-21","I ~wanted to get in~. I called.","No reply. Then I ~knocked~.","Calling came before knocking.","Knocking was the first try.","进门是目标，打电话和敲门是先后的尝试。"],'s22',["day:door+shout","day:knock","shout>knock","knock>shout"],'先后尝试');
  install(["english.beijing-five-lower-close-a-problem-story-with-a-lesson-from-its-events","从解决问题的经过写出有根据的英语故事收尾","2-22","The door was ~locked~.","Jo brought the ~right key~.","They could try the key.","They had to break a window.","结尾可顺着眼前已具备的条件续写。"],'s23',["room:locked","room:Jo+key","key","window"],'锁与钥匙');
  install(["english.beijing-five-lower-retell-both-repair-actions-for-the-right-child","转述英语补救经历时保留同一人的两个动作","2-23","~May~ tore my book.","~She~ fixed it and said sorry.","May fixed it and apologised.","I fixed it and May said sorry.","She 指前一句的 May，两个补救动作由同一人完成。"],'s24',["room:May+torn","room:May+fixed","May>fixed","me>fixed"],'代词指向');
  install(["english.beijing-five-lower-separate-an-attempt-from-a-story-ending","从英语小故事分清试过的办法和后来怎样解决","2-24","I tried a ~chair~. Too low!","~Dad~ got the box for me.","Dad solved the problem.","The chair was high enough.","第一次尝试没有解决问题，后一句说清最后的办法。"],'s25',["room:chair+box","room:Dad+box","Dad","chair"],'谁够到箱子');
  install(["english.jieli5a-appendix-keep-who-or-what-follows-laugh-at-explicit","用上下文说明笑声是对着故事还是人","2-25","“Are you laughing ~at me~?”","“No, at the ~funny story~!”","They laughed at the story.","They laughed at the reader.","提问只是一种猜测，答话中的 No 排除了它。"],'s26',["room:ask+me","books:happy+book","book","child"],'笑的对象');
  install(["english.jieli5a-fruit-explain-a-story-ending-with-actions-and-remaining-evidence","用留下和失去的物品解释故事结果","2-26","I ~lost~ my cap.","I ~still had~ my bag.","I kept the bag.","I kept the cap.","lost 表示失去，still had 是仍然持有。"],'s27',["room:?cap","room:bag","bag","cap"],'失去与保留');
  install(["english.jieli5a-jobs-check-a-suggested-role-against-an-explicit-ability","依据故事中的本领选择可尝试的角色","2-27","“I ~can paint~. I can't sing.”","We need a singer and an ~artist~.","Try the artist's job.","Try the singer's job.","同时核对会与不会，再对照所需本领。"],'s28',["stage:art+!mic","stage:mic+brush","brush","mic"],'本领与岗位');
  install(["english.jieli5a-life-update-an-action-record-as-a-story-scene-changes","跟随不同画格更新角色此刻的动作","2-28","A minute ago, I ~rode~.","~Now~ I am sitting down.","I'm sitting now.","I'm riding now.","按 now 更新当前动作。"],'s29',["road:bike","room:seat","seat","bike"],'现在的动作');
  install(["english.jieli5a-rev2-explain-why-two-story-characters-can-report-different-perspectives","根据不同参照理解故事人物的两种看法","2-29","The tree is ~above the fence~.","The ~roof~ is above the tree.","The tree is between them in height.","The tree is higher than both.","同一物体和不同对象比较，可得出不同的高低关系。"],'s30',["day:fence+tree","day:tree+roof","height>tree","tree>up"],'三个高度');
  install(["english.jieli5b-hobby-track-the-attempt-and-its-stated-reason-in-a-story","按故事场次对上尝试内容及停止原因","2-30","I stopped ~riding~. A flat tyre!","I stopped ~running~. Heavy rain!","The rain stopped the run.","The rain caused the flat tyre.","把每次停止的原因放回对应场次。"],'s31',["road:flat","rain:run","rain:run","rain:flat"],'两个原因');
  install(["english.jieli5b-plans-check-whether-a-predicted-story-participant-was-actually-found","把角色预计去处与结尾已发现的人物区分","2-31","I ~expected~ Jo at home.","I found ~Ben~ there instead.","Ben was the one I found.","I met Jo as expected.","instead 提醒结尾与预想不同。"],'s32',["day:?Jo+home","day:Ben+home","Ben","Jo"],'期待与所见');
  install(["english.jieli5b-review-compare-an-expected-object-location-with-the-later-correction","用后来的明示位置更正故事人物最初的预期","2-32","I ~thought~ it was in the bag.","It was ~under the chair~.","The chair was the final clue.","The bag was the final location.","thought 引出早先想法。更新实物位置时看后一句。"],'s33',["room:?bag","room:underSeat","chair","bag"],'猜想与发现');
  install(["english.jieli5b-review-tell-a-repeated-refrain-from-a-new-count-of-objects","区别歌词反复唱一句与故事真的增加物件","2-33","We counted ~one~ ball.","We said “a ball” ~twice~.","There was one ball.","There were two balls.","说出两次不等于实物增加了一个。"],'s34',["day:ball","day:talk*2","ball","ball*2"],'球和提及次数');
  install(["english.jieli5b-season-use-a-picture-to-check-what-a-first-person-story-line-means","用与末幅图同时出现的线索理解叙述者的玩笑","2-34","“I read ~all night~!”","The last picture shows me ~asleep~.","The picture hints at a joke.","The picture proves I stayed awake.","末幅图和夸口不一致，为玩笑提供线索。"],'s35',["night:book","night:sleep","sleep","book"],'说法与画面');
  install(["english.jieli5b-story-cite-an-earlier-notice-before-explaining-the-later-problem","用故事先前的提醒解释后来出现的问题","2-35","“~Take your umbrella~!”","I left it and got ~wet~.","I ignored a useful warning.","I followed the advice.","把 it 接回前句，比较提醒和实际行动。"],'s36',["room:talk+umbrella","rain:wetChild","rain:wetChild","rain:umbrella"],'提醒与行动');
  install(["english.jieli5b-story-separate-the-last-visited-room-from-the-object-actually-found","从末段找到物件实际位置，保持猜测字段独立","2-36","My ~guess~ was the box.","At last I found it in my ~coat~.","Guess: box. Found: coat.","Guess: coat. Found: box.","猜测栏和最终位置栏要分别填写。"],'s37',["room:?box","room:coat","box>coat","coat>box"],'猜想与发现');
  install(["english.yilin-5l-animal-lines","辨认动物对白中身体部位与角色反应","2-37","“Look at my long ~ears~!”","The dog ~smiled~.","The dog showed its ears.","The dog showed its nose.","ears 是说话中提到的部位，微笑是角色反应。"],'s38',["day:ears","day:dog+happy","ears","nose"],'身体部位');
  install(["english.yilin-5l-lost-ribbon","按舞会结束后的动作追踪丢失的物件","2-38","I wore a ~hat~ at the dance.","It fell as I ~went out~.","I lost it on the way out.","I lost it before the dance.","把丢失时刻与舞会后的离开动作相连。"],'s39',["stage:childHat","day:open+cap","open>cap","cap>stageShow"],'帽子何时掉');
  install(["english.fable-infer-lesson-from-action-and-result","从英语寓言的行动和结果提炼有根据的启示","2-39","Alone, we couldn't ~lift~ it.","~Together~ we moved it.","Working together helped here.","Working alone was easier here.","用同一个箱子对照合作前后的结果。"],'s40',["room:child+heavy","room:friends+lift","friends","child"],'独自与合作');
  install(["english.fj6b-plot-p70","确认故事开头的人物与处境","2-40","At first, ~Lee~ was alone.","His bus was ~late~.","Lee was waiting for a late bus.","Lee was already home with friends.","先交代开头人物和遇到的情况。"],'s41',["road:Lee","road:late+bus","Lee>bus","home>friends"],'等候的情境');
  install(["english.fj6b-why-p49","用实际经历解释职业愿望","2-41","I ~taught~ Jo to read. I loved it.","Now I want to be a ~teacher~.","Teaching Jo may explain my wish.","I chose it because I hated reading.","把做过的事、感受和职业愿望连起来。"],'s42',["books:Jo+book","room:teacher","book>teacher","!book"],'过去与愿望');
  install(["english.fltrp-wusi-six-lower-distinct-lost-story","在英文失物故事里用 so 连接发现与后续行动","2-42","I ~found~ her bag.","I ~took it~ to the desk.","I found it, so I took it to the desk.","I lost it, so I took it home.","so 前要保留发现，后面是发现引出的动作。"],'s43',["day:bag","room:bag+desk","bag>desk","?bag>home"],'找到之后');
  install(["english.fltrp-wusi-six-upper-distinct-have-card","依据英文人物卡在肯定和否定的拥有表达间选择","2-43","~Max~ owns a bike.","He ~has no~ ball.","Max has a bike but no ball.","Max has a ball but no bike.","把否定留在 ball 上，不能移到 bike 上。"],'s44',["day:Max+bike","day:!ball","bike+!ball","ball+!bike"],'有与没有');
  install(["english.jieli6a-link-a-story-invitation-and-a-final-reaction","联系英文故事开头的邀请和结尾的回答说明心情","2-44","“~Come~ to my party!”","“Yes! I ~can't wait~!”","The guest sounds excited.","The guest refused to come.","结合肯定答复，can't wait 表示迫不及待。"],'s45',["stage:invite","stage:happy+balloons","happy","!invite"],'回应的语气');
  install(["english.jieli6a-link-a-story-suggestion-to-its-hidden-purpose","从英文故事的前后动作推断角色提议的用意","2-45","“Let's ~share~,” said Kim.","Both stood ~under one umbrella~.","Kim wanted to keep both dry.","Kim wanted to send Lee away.","观察提议以后两个人的行动再推测用意。"],'s46',["rain:Kim+umbrella","rain:shared","shared","Lee>right"],'共用一把伞');
  install(["english.jieli6a-order-a-solution-between-problem-and-result","把解决办法放回英文故事中困难与结果之间","2-46","I was ~lost~. Jo drew a map.","I ~followed~ it and arrived.","The map linked the problem to the result.","I arrived before I got lost.","把困难、地图和到达按因果顺序连接。"],'s47',["day:?route+map","day:route+flag","map>flag","flag>question"],'解决路径');
  install(["english.jieli6a-reconstruct-a-missed-message-from-the-end-of-a-story","根据英语故事结尾补出人物先前没听完的提醒","2-47","“Close the…” I ~ran off~.","Rain came through the open ~window~.","The warning may have been about the window.","It was certainly about a lost pen.","根据结尾补全合理提醒，同时保留推测语气。"],'s48',["rain:run","rain:openWindow","openWindow","?pen"],'缺了哪个词');
  install(["english.jieli6b-plot-p34","从地毯故事看懂顾客如何回应夸张说法","2-48","“This rug can ~fly~!”","“Then please ~show~ me.”","The customer asked for proof.","The customer saw it fly.","要求演示不代表已经看到了结果。"],'s49',["room:rug+talk","room:ask+rug","ask","sky:rug"],'声称与证据');
  install(["english.jieli6b-plot-p46","追踪公园故事里小鸟的去向","2-49","A bird left the ~bench~.","It landed ~in the tree~.","The bird ended up in a tree.","The bird stayed on the bench.","按 left 和 landed 的先后更新位置。"],'s50',["park:bench+bird","day:tree+bird","tree","bench"],'小鸟的落点');
  install(["english.jieli6b-plot-p58","区分故事里真实角色与水中倒影","2-50","One dog looked into the ~pond~.","It saw its own ~reflection~.","There was one real dog.","Two dogs jumped in.","第二幅里出现的是倒影，不能再算一只动物。"],'s51',["lake:dog","lake:reflection","dog","dog*2"],'实物和倒影');
  install(["english.pep-six-upper-original-speaker-message","从拟人角色的行动和结果推断想表达的意思","2-51","“~Light~, please!” said the plant.","I opened the curtains. It ~grew~.","The plant needed light.","The plant wanted a darker room.","拟人话语和随后的变化相互印证。"],'s52',["room:plant+sun","room:window+tallPlant","sun","night:plant"],'光与生长');
  install(["english.read-chapter-summaries-link-clue-across-sections","从有分节结构的短篇串联前后线索并说明结局","2-52","Part 1: Jo kept the ~key~.","Part 2: Jo ~unlocked~ the door.","The key connects the two parts.","The opening never matters again.","前一节留下的物件在下一节发挥作用。"],'s53',["room:Jo+key","room:key+open","key>open","!key"],'前后呼应');
  install(["english.solar-story-distinguish-a-single-observation-from-general-claim","用英语叙事结果支持范围合适的太阳能说明","2-53","Our light ~charged in the sun~.","It lit our tent ~one night~.","It worked on this trip.","It works forever in any weather.","一次成功不能扩大到所有天气和永久使用。"],'s54',["day:sun+lamp","night:tent+lamp","night:lamp","lamp>loop"],'这次与永远');
  install(["english.story-four-times","用四个时间标记核对故事中的动作","2-54","At ~7~ I ate. At 8 I left.","At ~9~ I rode. At 10 I arrived.","I left at 8 and arrived at 10.","I arrived at 8 and left at 10.","将四个时刻分别接回紧随的动作。"],'s55',["day:#7+bread","road:#9+bus","#8>flag","flag>#10"],'旅程的时刻');
  install(["english.yilin-6l-cookbook-search","按角色的做饭计划选择阅读栏目","2-55","I want to ~cook~ an apple pie.","The guide has ~recipes~ and games.","Read the recipes.","Read the games first.","根据实际要完成的事选择阅读栏目。"],'s56',["desk:apple+pie","books:recipe+chess","recipe","chess"],'查哪一页');
  install(["english.yilin-6l-dream-action","把卡通角色的职业愿望改写成近期行动","2-56","I dream of being an ~artist~.","I have some paper ~today~.","I'll sketch a tree today.","I became an artist years ago.","把职业愿望落实成今天能做的行动，保留时间。"],'s57',["day:artist","desk:paper","tree>pencil","past>artist"],'梦想和今天');
  install(["english.yilin-6l-party-guest","从派对准备和现场反应认出意外来客","2-57","We set a place for ~Aunt Jo~.","“A ~puppy~! What a surprise!”","The puppy was unexpected.","Aunt Jo was unexpected.","准备好的位置和现场的惊呼分别指向预期和意外。"],'s58',["room:Jo+chair","room:dog+wow","dog","Jo"],'意外来客');
  install(["english.yilin-6l-return-kindness","按相助的先后读出寓言中友谊的来由","2-58","The dog ~saved~ a bird.","Later the bird ~led him home~.","They helped each other.","Only the dog ever helped.","两次相助方向相反，解释了友谊的来由。"],'s59',["day:dog>bird","day:bird>home","bird>dog","dog>bird"],'互相帮助');
  install(["english.yilin-6l-shopping-bag","用数量变化核对购物故事的结尾","2-59","I ~bought five~ apples.","I gave ~two~ to Jo.","I had three left.","I had seven left.","gave 表示送出，按五减二更新余量。"],'s60',["desk:apple*5","day:Jo+apple*2","apple*3","apple*7"],'苹果移交');
  install(["english.yilin-6l-two-stops","沿行车故事配对两次停车的原因","2-60","First we stopped at a ~red light~.","Next a ~dog~ crossed the road.","The dog caused the second stop.","The dog caused the first stop.","按 first 和 next 分开两次停车。"],'s61',["road:bus+redStop","road:bus+dog","redStop>dog","dog>redStop"],'两次停车');
  install(["english.yilin-6u-birthday-surprise","分清节日探望的原意和听到的生日消息","2-61","We went to wish her ~Happy New Year~.","“It's my ~birthday~ too,” she said.","We learned about her birthday there.","The birthday was our original reason.","拜访原意在前，too 补充现场才听到的信息。"],'s62',["day:lantern","room:cake+birthday","lantern>cake","cake>lantern"],'拜访与新知');
  install(["english.yilin-6u-book-mix-up","根据最后一句修正弄坏图书的猜测","2-62","“Did the ~cat~ tear it?”","“~I did~,” said Tom.","Tom tore the book.","The cat tore the book.","I did 回答刚才的问题，推翻对猫的猜测。"],'s63',["room:?cat+torn","room:Tom+torn","Tom","cat"],'谁承认了');
  install(["english.classify-entertainment-by-performance-evidence","从表演线索辨认常见娱乐活动","2-63","People ~moved to the beat~.","They turned in ~pairs~.","It sounds like a dance.","It sounds like silent reading.","结合节拍和成双转身的动作推断活动。"],'s64',["stage:dance","stage:dance*2","dance","books:book"],'动作线索');
  install(["english.compare-two-fable-actions-and-lessons-using-evidence","比较两个英语故事的做法、结果和可支持的寓意","2-64","A: She ~watered~ it. It grew.","B: He ~forgot~. His plant dried.","Care made a difference here.","Both plants grew without care.","对照两则故事中的照料方式与结果，限定在这两个例子。"],'s65',["day:water+tallPlant","day:dryPlant","water>sprout","tallPlant*2"],'两份照料');
  install(["english.explain-a-neighbourhood-compromise-with-two-actions-and-a-result","用双方行动和通行结果解释邻里协商故事","2-65","One rider ~moved her bike~.","A driver ~waited~. Both passed.","Both made room in different ways.","Only the rider changed anything.","移车和等待由不同人完成，结果是双方都能通过。"],'s66',["road:bike+move","road:car+clock","car+bike","bike"],'让行和等待');
  install(["english.fltrp-seven-lower-distinct-delayed-reason","用英语叙事末尾揭晓的动机解释人物早先的选择","2-66","Jo chose the ~smallest~ box.","“It will ~fit~ his bag,” she said.","She had his bag in mind.","She said it was the cheapest.","结尾解释了大小选择，故事没有提供价格。"],'s67',["desk:tinyBox+box","desk:tinyBox+bag","bag","money"],'选择的依据');
  install(["english.fltrp-seven-lower-distinct-diary-legacy","在英文旅行人物传记里区分实地发现、记录与后世影响","2-67","A traveller ~found~ a plant.","His notes ~guided later teams~.","His record helped others later.","The later teams wrote his notes.","发现和记录属于旅行者，后来的使用属于其他团队。"],'s68',["forest:child+plant","day:note+team","note>team","team>note"],'记录由谁写');
  install(["english.fltrp-seven-lower-distinct-museum-question","从英语游记中识别参观后仍未解决的疑问","2-68","We saw the tower and its ~date~.","~Who built it~? No sign told us.","The builder is still unknown to us.","We never learned its date.","看见日期不代表也知道建造者，注意未回答的问题。"],'s69',["day:tower+date","day:?builder","builder","date"],'已知和未知');
  install(["english.fltrp-seven-lower-distinct-race-tension","按英语比赛报道中的时间与距离线索发现开篇悬念","2-69","Only ~one minute~ left!","The finish was ~400 metres away~.","Could she cover 400 m in a minute?","Had she already finished?","剩余时间配合剩余距离形成悬念，结局尚未揭示。"],'s70',["day:oneMin","day:distance+flag","distance>oneMin","flag>ok"],'剩余的挑战');
  install(["english.fltrp-seven-upper-distinct-animal-message","给英文动物故事结尾配有前文依据的保护启示","2-70","Birds ~nested~ in the old tree.","People ~kept~ the tree.","Keeping nesting places can help birds.","All birds need the same tree.","依据具体巢址提出适度的保护启示。"],'s71',["forest:nest+tree","forest:tree+ok","tree>nest","nest*3"],'例子与范围');
  install(["english.fltrp-seven-upper-distinct-brothers-first","读英文兄弟故事时分清愿望与为此想出的办法","2-71","My brother ~wanted~ a bike.","He put his coins in a ~box~.","Saving was his plan.","He already had the bike.","愿望是买车，存钱是实现愿望的做法。"],'s72',["day:?bike","room:coin+box","coin>box","bike"],'计划与实现');
  install(["english.fltrp-seven-upper-distinct-classroom-pause","从英语课堂叙事中找出停笔和举手之间的想法","2-72","My pen stopped. “~Why not ask~?”","I ~raised~ my hand.","I decided to ask for help.","I had decided to leave.","中间的内心活动说明后来为什么举手。"],'s73',["desk:!pen+talk","room:palm","palm","open"],'提议与决定');
  install(["english.fltrp-seven-upper-distinct-problem-map","用英语分类节日故事中的难题、解决办法和最后感受","2-73","~Lost~ at the fair, I found a map.","I got back and felt ~relieved~.","Problem: lost. Help: map. Feeling: relief.","Problem: map. Help: relief. Feeling: lost.","按发生顺序分辨处境、解决办法和最后的感受。"],'s74',["day:?route+map","day:home+calm","map>calm","calm>question"],'困境到感受');
  install(["english.fltrp-wusi-seven-upper-distinct-fable-hint","根据英文寓言开头的承诺预测后文会考验什么","2-74","“I ~promise~ I'll stay with you.”","A ~storm~ was coming.","Will the friend keep the promise?","Has the friend already left?","承诺和困难预示后面的考验，现有线索没有给出结果。"],'s75',["day:friends+talk","rain:storm","?friends","child>right"],'承诺未揭晓');
  install(["english.fltrp-wusi-seven-upper-distinct-mirror-position","在英文寓言中依据人物站位解释为什么所见不同","2-75","We stood at ~opposite ends~.","I read ~6~. My friend read 9.","The viewing direction may explain it.","One of us must be lying.","从纸的另一端看，数字方向会反转。"],'s76',["desk:friends","desk:six+nine","six>loop","!talk"],'两端视角');
  install(["english.pep-seven-lower-distinct-story-ending","根据英语故事词条判断意外结局与人物预期","2-76","I ~expected~ a toy.","Inside was a ~book~.","The book surprised me.","The toy was inside.","用实物核对预想，不把期待当作结局。"],'s77',["room:?doll","desk:opened+book","book","doll"],'期待与发现');
  install(["english.relate-school-advice-to-a-specific-problem","用学校故事中的行动解释一条建议","2-77","“~Ask~ a partner first.”","Her classmate ~showed~ her the line.","A partner helped her find the clue.","She never asked anyone.","用后来的具体帮助解释建议的作用。"],'s78',["room:ask+friends","desk:friends+line","friends","!friends"],'同伴的帮助');
  install(["english.she54-seven-lower-distinct-culture-action","从英文营地故事里找出用差异促成沟通的行动","2-78","We used ~different languages~.","I ~drew~ the path. He nodded.","Drawing gave us a way to communicate.","We had to speak the same language.","语言不同促使人物改用图画沟通。"],'s79',["day:talk+question","desk:route+ok","route","talk"],'画图沟通');
  install(["english.she54-seven-lower-distinct-rainbow-image","从英文助人故事的结尾解释彩虹与乌云的比喻","2-79","I felt alone under a ~dark cloud~.","Her help was my ~rainbow~.","The rainbow suggests new hope.","She reported tomorrow's weather.","联系孤独和得到帮助的变化理解两处比喻。"],'s80',["dusk:child+cloud","day:rainbow+friends","heart+rainbow","rain:cloud"],'比喻指向');
  install(["english.she54-seven-lower-distinct-repeat-image","联系英文故事结尾解释题目中收获的两层含义","2-80","We picked ~apples~ together.","I also ~gained a friend~.","Our harvest included friendship.","The harvest was only about fruit.","标题里的收获同时指果实和友谊。"],'s81',["day:friends+apple","day:friends+heart","apple+friends","apple"],'收获的两层');
  install(["english.she54-seven-lower-distinct-story-planning","用英文引导问题检查故事草稿缺失的情节","2-81","Draft: ~lost~ a bag, then got it back.","Reader: “~How~ did it return?”","Add the missing action.","Remove the problem.","读者追问的是从丢失到找回之间缺少的经过。"],'s82',["day:?bag>bag","desk:ask+bag","pen+plus","question+minus"],'哪一步缺了');
  install(["english.she54-seven-lower-distinct-unseen-rule","从英文故事里的时间限制解释无人看见时的选择","2-82","The bus was due. ~Nobody saw me~.","I ~returned~ the bag and missed it.","I chose to help despite the delay.","I caught the bus before helping.","时间有代价，又无人监督，人物仍把包送回。"],'s83',["road:bus+child","road:bag+!bus","bag>!bus","bus>bag"],'帮忙与代价');
  install(["english.she54-seven-upper-distinct-opportunity-outcome","读英文故事结尾分清新机会和已经取得的结果","2-83","I got an ~invitation~ to try out.","The team will decide ~next week~.","I have a chance to join.","I've already made the team.","邀请试选带来机会，决定还在未来。"],'s84',["room:invite","day:later+team","?team","team+ok"],'机会和结果');
  install(["english.she54-seven-upper-distinct-review-notes","扫描动画介绍时区分故事冲突、场景和人物造型","2-84","A fox in a ~blue coat~ comes home.","The door is ~locked~. No key!","Getting inside is the problem.","The blue coat is the conflict.","先分清造型和真正妨碍行动的困难。"],'s85',["day:blueFox+home","room:locked+!key","locked","blueFox"],'特征与困难');
  install(["english.story-ending-keep-established-character-goal-and-object","写英语故事结尾时保留前文已确立的目标与线索","2-85","We went to ~find our dog~.","Fresh ~paw prints~ led to a gate.","We followed the prints to the gate.","We forgot the dog and bought a ship.","续写要回应找狗的目标和脚印的去向。"],'s86',["day:?dog","day:prints+gate","prints>gate","boat"],'追踪线索');
  install(["english.test-a-story-preview-against-the-next-scene","依据英语故事的标题或图像预测，并用后文线索修正","2-86","Title: ~The Last Bus~.","I missed it and ~cycled~ home.","The title alone didn't tell how I got home.","The title proves I took the bus.","标题能引出预测，正文里的交通方式用于修正。"],'s87',["desk:book+bus","road:bike+home","bike","bus"],'标题和结局');
  install(["english.write-a-helping-story-with-action-and-change","写帮助他人的经历时交代行动和改变","2-87","I ~read the note aloud~ for him.","He ~understood~ the task at last.","My reading helped him understand.","He understood it before I read it.","按行动和改变写清帮助的作用。"],'s88',["desk:note+sound","room:idea","note>idea","idea>note"],'先听后懂');
  install(["english.yilin-seven-lower-distinct-landscape-season","从英语游记找出季节变化和相应的景观线索","2-88","We saw ~gold leaves~ in autumn.","In winter, ~snow~ covered the path.","Leaves first, then snow.","Snow came before the autumn leaves.","季节与景观线索应一一对应。"],'s89',["day:goldLeaf","snow:route","goldLeaf>snowflake","snowflake>goldLeaf"],'两个季节');
  install(["english.yilin-seven-lower-distinct-magical-clue","从英文故事简介发现使日常场景变成幻想故事的线索","2-89","I sat on a ~chair~ at home.","Then it ~asked my name~.","The talking chair signals fantasy.","Sitting at home is the fantasy.","日常物品做出超常行为，故事才出现幻想色彩。"],'s90',["room:seat","room:chair+talk","chair+talk","home+chair"],'哪一步奇幻');
  install(["english.yilin-seven-lower-distinct-story-prediction","根据英文工厂故事结局选择有前文铺垫的续篇","2-90","A factory robot found a ~switch~.","It was labelled “~Light~.”","It may try the light switch.","It must fly to another planet.","有铺垫的续写应利用刚发现的装置，同时保留推测。"],'s91',["desk:robot+switch","desk:switch+lamp","switch+lamp","rocket"],'猜想的根据');
  install(["english.yilin-seven-upper-distinct-teacher-profile","依据英语人物卡线索介绍老师的学科和课堂行为","2-91","Mr Wu teaches ~geography~.","He ~draws maps~ in class.","He teaches geography with maps.","He teaches only music.","一条说明任教学科，另一条说明课堂行为。"],'s92',["room:teacher+globe","desk:map+pen","globe+map","drum"],'教学内容');
  install(["english.explain-a-simile-by-its-shared-property","从情节线索确定明喻双方的共同点","2-92","“She ran like the ~wind~.”","She reached the gate in ~seconds~.","The comparison is about speed.","The comparison is about colour.","动作快慢有时间线索支撑，颜色没有。"],'s93',["day:run+wind","day:watch+gate","speed","colour"],'比喻的特征');
  install(["english.fltrp-eight-lower-distinct-cause-chain","按英语善意故事图追踪早年帮助如何影响职业选择","2-93","A teacher ~helped~ me as a child.","Now I ~teach~ to pass that on.","Early help shaped my choice.","My job came before that help.","pass that on 把早年经历同现在的职业选择连起来。"],'s94',["room:teacher>child","room:teacher+heart","child>teacher","teacher>child"],'帮助的传递');
  install(["english.fltrp-eight-lower-distinct-family-repair","按英语家庭经历写作框架区分解决办法和结果","2-94","We ~made a timetable~ for chores.","There were ~fewer arguments~.","The timetable was our solution.","Fewer arguments were the method.","排表是办法，争执减少是结果。"],'s95',["desk:plan","room:calm+friends","plan","calm"],'办法和成效');
  install(["english.fltrp-eight-lower-distinct-setback-draft","给英语挫折经历补一条从行动中得出的启示","2-95","I ~missed~ the goal. I practised.","Next time I ~scored~.","Practice helped me improve.","Missing once meant I could never score.","从实际改进概括启示，避免把一次挫折扩大到以后。"],'s96',["day:missGoal","day:scoreGoal","ball>goal","!goal"],'一次和后来');
  install(["english.fltrp-eight-lower-distinct-story-title","根据英语叙事情节解释团队标题的含义","2-96","Title: ~Many Hands~.","Each player ~built part~ of the set.","The title points to teamwork.","One person made the whole set.","用分工搭布景的行动解释标题。"],'s97',["stage:palm*3","stage:team+tool","team","child"],'共同搭景');
  install(["english.fltrp-eight-lower-distinct-team-draft","用英语团队故事中的做法解释成果怎样取得","2-97","Jo ~drew~. Al wrote.","They ~checked each other's work~.","Sharing and checking helped the team.","They completed it without speaking or sharing.","分工与相互检查共同说明成果怎样取得。"],'s98',["desk:art+pen","desk:pages+loop","art>write","!loop"],'分工与互查');
  install(["english.fltrp-eight-upper-distinct-instead-form","在英文经历中用 instead of 表示未选的替代动作","2-98","I ~cycled~ instead of taking the bus.","I parked my ~bike~ at school.","I chose cycling.","I took the bus.","instead of 后面是没有选择的做法。"],'s99',["road:bike+!bus","day:bike+school","bike","bus"],'选择的交通');
  install(["english.fltrp-eight-upper-distinct-mutual-space","从英文邻里故事里辨认双方各让一步形成的结果","2-99","Jo ~moved~ the pots.","Ben ~narrowed~ his stall.","Both made space.","Only Jo gave up space.","两个人分别采取行动，通道因此多出空间。"],'s100',["day:pot+move","day:store+minus","pot+store","pot"],'两人都让位');
  install(["english.fltrp-eight-upper-distinct-result-clause","用 so…that 在英文童话中分出程度和结果","2-100","The room was ~so dark~","~that~ I could not see the door.","Darkness caused the difficulty.","Not seeing caused the darkness.","so 引出程度，that 引出这种程度带来的结果。"],'s101',["dusk:darkRoom","dusk:?door","night:moon>door","door>moon"],'原因和结果');
  install(["english.fltrp-eight-upper-distinct-season-clue","把英文童话中的季节异常与人物去留相连","2-101","While Winter stayed, ~snow~ fell.","When she ~left~, spring returned.","The season changed as she left.","Spring came while she stayed.","拟人化的 Winter 离开，季节才恢复变化。"],'s102',["winter:girl+snowflake","day:blossoms","snowflake>blossoms","snowflake+blossoms"],'离开与换季');
  install(["english.fltrp-wusi-eight-upper-distinct-craft-lineage","按英语工艺传承故事区分学习来源与当下验证作品的行动","2-102","~Grandma~ taught me the pattern.","Today I ~compare~ mine with hers.","Grandma taught it. I check it now.","I taught Grandma before checking.","分开早期学习来源和当下验证作品的动作。"],'s103',["room:elder+pattern","desk:pattern*2","elder>child","child>elder"],'谁教谁学');
  install(["english.fltrp-wusi-eight-upper-distinct-gift-constraint","在英语礼物故事中追踪人物的愿望、有限资源和选择","2-103","I had ~five coins~ for a gift.","A book cost six. A pen cost ~four~.","The pen was within my budget.","Both gifts were affordable.","把已有五枚与每种价格对照，不能只看想买什么。"],'s104',["desk:coin*5","desk:book+pen","pen","pen+book"],'能买哪一件');
  install(["english.fltrp-wusi-eight-upper-distinct-ironic-gift","用英语故事的两条线索解释礼物暂时无用却令人感动的结局","2-104","She had ~sold her bike~.","He had bought a ~new bike bell~ for her.","The thoughtful bell had no bike to go on.","She rode away using the new bell.","好意和暂时用不上可以同时成立，需合并两条线索。"],'s105',["room:!bike","desk:bell+wrapped","bell+!bike","bike+bell"],'礼物的反差');
  install(["english.kepu8-learner-link-a-changed-action-and-a-later-evidence-check","从英语学习经历分读起点、实际改变和后续可见进展","2-105","At first I ~read one page~ a week.","I read daily. Now I finish ~five~.","My routine changed before the gain.","I started with five pages a week.","起点、行动变化和现在的进步要按时间分别记录。"],'s106',["desk:paper","desk:paper*5","paper>pages","pages>paper"],'阅读量变化');
  install(["english.kepu8-lower-explain-cost-of-shortcuts","用英语寓言中长远收益的变化解释人物选择","2-106","I could eat the fruit or ~plant~ it.","The tree might feed us for ~years~.","A later benefit may explain planting.","Planting gives more fruit immediately.","比较眼前和未来收益，保留 might 表示的可能性。"],'s107',["day:apple+seed","day:tree+apple","seed>tree","seed>apple"],'眼前与长远');
  install(["english.kepu8-lower-match-a-character-to-two-clues","用两条英语描述共同锁定故事人物","2-107","Jo and Al wear ~yellow~.","Only ~Al~ holds a ball.","Al fits both details.","Yellow alone identifies Al.","同时满足两条描述才能确定人物。"],'s108',["day:goldJo+goldAl","day:goldAlBall","goldAlBall","goldJo+goldAl"],'颜色与持球');
  install(["english.kepu8-lower-same-novel-different-picks","辨认英语对话中共同阅读与不同人物选择","2-108","We read the ~same story~.","I chose Jo. Sam ~preferred Lee~.","Same text, different favourites.","We both chose Jo.","阅读材料相同不代表人物选择相同。"],'s109',["books:book+Jo","books:Sam+Lee","Jo+Lee","Jo*2"],'同书异选');
  install(["english.kepu8-lower-separate-a-characters-dream-from-its-outcome","在英语作品介绍中区分人物愿望与最终结局","2-109","Lin ~wanted~ the leading role.","She became the ~set designer~.","She designed the set in the end.","She got the leading role.","区分角色愿望和最终职责。"],'s110',["stage:Lin+star","stage:art+tool","art","star"],'期待与分工');
  install(["english.ljpep-eight-upper-distinct-hobby-start","把英语爱好经历的起点和现在坚持的原因放回导图","2-110","I ~started~ drawing to join my friend.","I ~still draw~ because it calms me.","I keep drawing for the calm it brings.","I started because it was calming.","开始和坚持的原因可能不同，留意时间标记。"],'s111',["desk:friends+art","desk:art+calm","art>calm","calm>art"],'开始与坚持');
  install(["english.ljpep-eight-upper-distinct-sequence-clues","用英语故事中的时间标记还原先发生却后交代的经历","2-111","I arrived ~at nine~.","~An hour earlier~, I had left.","I left at eight.","I left at ten.","第二句是补叙。以九点为基准倒推一小时。"],'s112',["day:#9+flag","day:earlier","#8","#10"],'倒推一小时');
  install(["english.pep8-cut-decorative-details-from-an-event-summary","压缩英文故事时保留困境、关键行动和结果","2-112","Lost, we ~followed a map~.","We ~reached home~ before dark.","Lost, we used a map and got home.","We stayed lost and had no map.","缩写要保留困境、关键行动和结果。"],'s113',["forest:map+route","day:home","map>home","?route"],'路线与到达');
  install(["english.revise-an-opening-paragraph-prediction-using-later-reading-evidence","用后文证据修订对故事开头的英文预测","2-113","“It will ~rain~,” I guessed.","The sun shone ~all day~.","I need to revise my prediction.","My guess is proof of rain.","预测要根据后来实际观察到的天气调整。"],'s114',["rain:cloud","day:sun","cloud>sun","cloud+ok"],'预测与实况');
  install(["english.sflep-eight-lower-use-a-rhetorical-question-to-reveal-a-language-mix-up","用英语反问点出语言误会中的反差并交代正确含义","2-114","I heard “~by Friday~” as “on Friday”.","“~Isn't~ Thursday early enough?”","By Friday allows an earlier time.","By Friday forbids doing it earlier.","反问用周四举例，点出截止时间与限定某天的差异。"],'s115',["desk:fri","desk:thu","thu+fri","!thu"],'截止和当天');
  install(["english.sh8-heritage-keep-material-tool-and-craft-action-separate-in-a-profile","用英语把工艺人物的材料、工具和关键做法写到正确栏目","2-115","She worked with ~wood~.","She ~painted~ it with a brush.","Material: wood. Tool: brush.","Material: brush. Tool: wood.","with 后面的成分可表材料或工具，要结合前面的动作。"],'s116',["desk:log","desk:brush+log","log>brush","brush>log"],'材料与工具');
  install(["english.sh8-imagine-choose-refuse-or-cannot-by-distinguishing-willingness-from-ability-in-a-story","按故事线索区分角色拒绝和当时无法做到","2-116","“I ~can't~ come.”","“The last bus has ~gone~.”","Transport may be the barrier.","This proves she dislikes the host.","客观条件可以解释无法到场，不能武断推断态度。"],'s117',["room:!invite","road:bus+right","bus","!heart"],'拒绝的原因');
  install(["english.sh8-imagine-reinterpret-the-visitor-label-after-a-late-narrative-clue","用结尾新线索调整科幻故事中“来访者”的指向","2-117","A “~visitor~” flashed above us.","It was our own ~returning probe~.","The visitor was a probe.","An alien definitely landed.","根据最后揭示的身份重读引号中的称呼。"],'s118',["night:flash","night:probe","probe","alien"],'闪光的身份');
  install(["english.sh8-imagine-revise-a-surprising-ending-so-that-a-clue-explains-the-outcome","回读前文线索，修订英语故事的意外结局","2-118","I thought a ~dog~ was in the hall.","It was my ~coat~ on a chair.","The shape fooled me.","A real dog was on the chair.","意外发现修正前面的猜测。"],'s119',["room:?dog","room:coatChair","coatChair","dog+chair"],'看错的轮廓');
  install(["english.sh8-learn-by-doing-use-matching-story-moments-to-explain-why-a-fairy-tale-character-revises-a-wish","找前后成对的情节说明童话角色为何改了愿望","2-119","I wished for a ~palace~.","Alone there, I wished for ~friends~.","Loneliness may explain the new wish.","I still wanted only a larger home.","比较前后愿望，寻找中间发生的变化。"],'s120',["day:castle","room:child+?friends","child>friends","castle+plus"],'两个愿望');
  install(["english.she-eight-lower-distinct-narrator-knowledge","区分英语小说导读的背景资料和第一人称当时知道的事","2-120","Guide: the visitor is a ~detective~.","“Who ~is~ he?” I wondered then.","The guide knows more than I did.","I recognised him immediately.","导读给出的资料未必是第一人称叙述者当时知道的事。"],'s121',["desk:book+detective","day:ask","?detective","detective+ok"],'谁知道得多');
  install(["english.she-eight-lower-distinct-promise-action","用英语小说中尝试前后的语言和动作追踪信心变化","2-121","“I ~can't~ do it,” I whispered.","After one try I said, “~Again~!”","I sound more confident now.","My confidence clearly fell.","结合前后话语和再次尝试的意愿推断变化。"],'s122',["room:nervous+talk","room:happy+loop","up","down"],'前后的语气');
  install(["english.she-eight-lower-distinct-result-story","用 so 与 that 把英语故事里达到的程度和产生的结果连起来","2-122","She played ~so beautifully~","~that~ everyone fell silent.","The music made the room fall silent.","Silence made her play beautifully.","先辨认 so 修饰的程度，再找 that 后的结果。"],'s123',["stage:flute","stage:crowd+quiet","flute>quiet","quiet>flute"],'演奏与反应');
  install(["english.she-eight-lower-distinct-turning-signal","借英语叙事中的意外信号找出研究方向改变的时刻","2-123","We ~expected~ a flat line.","A ~spike~ made us change our question.","The spike redirected the study.","A flat line made us change plans.","预期中的平线和实际异常信号不能互换。"],'s124',["desk:steady","desk:spike+ask","spike","steady"],'哪一点意外');
  install(["english.she-eight-lower-distinct-witness-voice","将英语第三人称经历改成当事人口述并保留他人动作","2-124","~May~ wrote. Ben drew.","Now ~May~ tells the story.","I wrote and Ben drew.","I drew and Ben wrote.","换成第一人称时只替换讲述者，不交换他人的动作。"],'s125',["desk:May+pen+brush","room:May+talk","pen>brush","brush>pen"],'讲述者换位');
  install(["english.she54-eight-upper-distinct-science-fiction-summary","在英文科幻简介中区分故事已交代的发现与读者的续写预测","2-125","The crew ~found~ an empty ship.","A reader asks, “~Might~ they return?”","The ship was found. A return is uncertain.","The crew saw everyone return.","确认的发现与读者提出的预测要分别表达。"],'s126',["sea:boat+?child","sea:?boat","boat+question","boat+crowd"],'已见与未知');
  install(["english.she54-eight-upper-distinct-team-ending","用团队经历中的具体行动支撑英文故事结尾的收获","2-126","We ~exchanged drafts~ and checked them.","I found a mistake ~with Jo's help~.","Sharing drafts improved my work.","Working with Jo prevented all mistakes forever.","具体行动能支撑这次收获，不能推出永远不再出错。"],'s127',["desk:pages+loop","desk:Jo+pen","pen+pages","!cross"],'互相审阅');
  install(["english.tell-a-reconciliation-story-through-both-sides-actions","写英语和解故事时交代双方行动和解决过程","2-127","I ~apologised~ for the remark.","Lee ~accepted~. We talked again.","My apology and Lee's reply helped.","I solved it without Lee's response.","和解要写双方如何回应以及关系怎样改变。"],'s128',["room:sorry","room:Lee+talk","sorry>talk","sorry"],'致歉与回应');
  install(["english.test-a-fictional-characters-inference-against-what-they-actually-saw","结合人物真正看到的事核对其关于旧媒介的猜测","2-128","I saw a ~record~ on the shelf.","I ~guessed~ it still played.","I saw it, but I didn't hear it play.","I proved the record still worked.","看到实物只能确认存在，能否播放仍是猜测。"],'s129',["books:disc","desk:?sound","disc+?sound","disc+sound"],'看见与猜测');
  install(["english.write-a-recovery-story-with-actions-and-confirmed-support","写英语灾后故事时保留当事人的行动和已知支持","2-129","After the flood, I ~called~ our neighbour.","She ~offered a room~.","I called and she offered shelter.","I rebuilt every house myself.","保留已知行动和得到的支持，不补写没有依据的结果。"],'s130',["rain:phone","room:open+bed","phone>bed","home*3"],'求助与回应');
  install(["english.yilin-eight-lower-practice-snow-story","凭英语短故事的动作细节推断等待的原因","2-130","She checked her ~watch~ twice.","She kept looking ~down the bus lane~.","She may be waiting for a bus.","She is certainly fixing the road.","两项动作支持等车的可能性，推断时保留余地。"],'s131',["road:watch*2","road:child+route","?bus","tool+road"],'两个等候线索');
  install(["english.yilin-eight-lower-story-steps","用英语故事的必要前提复原行动顺序","2-131","You need the ~key~ to enter.","Lee got it and ~opened~ the door.","Getting the key came first.","He entered before he had the key.","在此情境中拿到钥匙是开门的前提。"],'s132',["room:key+locked","room:key+open","key>open","open>key"],'条件与动作');
  install(["english.yilin-eight-upper-distinct-discovery-use","在英文人物传记中区分自然发现和改进日用品的发明","2-132","She ~noticed~ how rain rolled off leaves.","She ~designed~ a new raincoat.","She observed a leaf and made a coat.","She invented the leaf.","自然特征是发现，利用发现设计的物品才是发明。"],'s133',["rain:leaf+drop","rain:coat","leaf>coat","coat>leaf"],'观察和设计');
  install(["english.yilin-eight-upper-distinct-experience-ending","为英文亲历记叙文选择与现场经过一致的结尾","2-133","I ~missed~ the last bus.","My aunt ~drove me home~.","I arrived in my aunt's car.","I caught the last bus home.","第一人称结尾必须与已有交通方式一致。"],'s134',["road:bus+right","day:car+home","car","bus"],'到家方式');
  install(["english.yilin-eight-upper-distinct-story-reorder","在英文手作故事中追踪建议前的事件和建议后的反应","2-134","The paint ran. “Try ~less water~.”","I ~tried again~. The lines stayed sharp.","The change followed the advice.","The lines were sharp before I tried.","按问题、建议、尝试和结果核对先后。"],'s135',["desk:bleed+water","desk:brush+clean","water>clean","clean>water"],'对比画线');
  install(["english.bnu-nine-upper-separate-an-absence-from-a-loss-of-trust","从英文小说的离开原因和后续举动判断人物是否改变信任","2-135","I left because I ~doubted~ him.","Later I gave him ~my only key~.","My trust may have grown.","Nothing suggests any change.","把离开的原因和后来授予信任的动作对照。"],'s136',["room:?child+left","room:key+friends","key>friends","!friends"],'交出唯一钥匙');
  install(["english.fltrp-nine-upper-distinct-art-response","在英语传承故事里追踪观众回应怎样改变表演者的想法","2-136","I feared no one would ~care~.","They asked for ~another performance~.","The audience showed interest.","Everyone refused to listen.","观众的实际反应可以修正原来的担心。"],'s137',["stage:nervous","stage:crowd+loop","clap","!crowd"],'观众的回应');
  install(["english.fltrp-nine-upper-distinct-fantasy-warning","在英语环保寓言里根据结尾异象修正人物的判断","2-137","“The pond is ~fine~,” I thought.","By morning the ~fish had gone~.","I should check my first judgement.","I know exactly why the fish left.","异常现象足以促使复查，但不能单凭这一点确定原因。"],'s138',["lake:fish+ok","lake:?fish","fish>question","idea+ok"],'原判断待查');
  install(["english.fltrp-nine-upper-distinct-gift-twist","沿英文故事两条赠礼线索解释结尾的意外","2-138","I ~bought Jo a book~.","She gave me ~the same title~!","We chose the same book for each other.","I gave both books to Jo.","两份礼物的方向相反，意外在于书名相同。"],'s139',["books:book>Jo","books:Jo>book","book+loop","book*2>Jo"],'礼物的方向');
  install(["english.fltrp-wusi-nine-distinct-not-yet","解释英文成长故事中加入 yet 后自我判断怎样改变","2-139","“I can't do it,” I said.","My friend added “~yet~”.","I may be able to do it later.","I can never learn it.","否定句加 yet 表示目前还没做到，为将来留出可能。"],'s140',["desk:!ok","desk:friends+yet","later+question","!later"],'一个词的变化');
  install(["english.fltrp-wusi-nine-distinct-repeat-trigger","在英文游记中区分一次经历与每逢某事的重现","2-140","~Once~ we walked in the rain.","~Whenever~ it rains, I remember it.","One walk comes back to me many times.","We took that same trip every rainy day.","反复出现的是回忆，不能把一次经历改写成每次都去。"],'s141',["rain:child","rain:cloud+memory","memory*2","child*2"],'回忆和行走');
  install(["english.lujiao-pep-wusi-nine-whole-distinct-twist","用英文戏剧末尾的新信息重读人物早先的决定","2-141","I ~kept a seat~ empty.","My ~brother~ arrived just in time.","I may have saved it for him.","I had no reason to save a seat.","最后到场的人能解释之前留下空位的决定。"],'s142',["room:chair","room:boy+clock","chair>boy","!chair"],'留座的原因');
  install(["english.pep-nine-upper-distinct-life-events-order","从英文人物大事排序题补回未直接标年的经历","2-142","She graduated in ~2018~.","~A year later~ she began teaching.","She started teaching in 2019.","She started teaching in 2017.","以明确年份为参照，向后加一年。"],'s143',["day:year18","room:later+teacher","year19","year17"],'毕业后一年');
  install(["english.sh9-family-distinguish-a-narrators-later-ethical-reminder-from-a-literal-return-to-the-scene","把成年叙述者被提醒的旧经历与实际重返现场区分开","2-143","The smell ~reminded~ me of school.","I was reading ~at home~.","I remembered school from home.","I physically went back to school.","回想过去不等于实际回到那个地点。"],'s144',["room:nose+school","room:home+book","home+memory","school+run"],'回忆与所在');
  install(["english.sh9-leisure-rebuild-a-studio-storys-role-change-and-confirmed-outcome","追踪英语演播故事中的临时代替和最后结果","2-144","Jo ~stood in~ for the host.","Her show ~went well~.","The replacement was a success.","The show was cancelled.","分清临时代替与最终播出效果。"],'s145',["stage:Jo+mic","stage:clap","mic+clap","!mic"],'代班与结果');
  install(["english.sh9-love-interpret-a-surprise-ends-new-explanation-by-matching-it-to-an-earlier-clue","用结尾揭示的原因重读前面同一条异常线索","2-145","Her light stayed ~on~ all night.","She was ~waiting for Dad~.","The light may have been for Dad.","Her light proves she forgot to sleep.","用结尾揭示的等待解释前文反复出现的灯光。"],'s146',["night:lamp","night:Dad+watch","lamp+Dad","!sleep"],'灯和等候');
  install(["english.sh9-love-use-an-available-amount-and-a-stated-goal-to-explain-a-fictional-choice","用英语叙事记下已有数额和目标限制后解释选择","2-146","I had ~eight~ coins.","A ten-coin book was my ~goal~.","I needed two more coins.","I already had two extra coins.","目标十枚减已有八枚，得到缺口。"],'s147',["desk:coin*8","desk:book+ten","coin*2>plus","coin*2>minus"],'目标与差额');
  install(["english.sh9-twain-use-what-happens-around-a-verb-to-choose-its-meaning-in-a-story","从英语故事前后行动选出词语在本句的意义","2-147","I ran to ~catch~ the bus.","A moment later I was ~on board~.","Catch here means get on in time.","Catch here means throw a ball.","随后登车的动作确定 catch 在这里的意思。"],'s148',["road:run+bus","road:bus+child","bus","ball"],'语境中的动词');
  install(["english.shanghai-wusi-nine-upper-distinct-trip-story","把英文旅行故事中的意外、感受与原因写成连贯片段","2-148","Rain ~cancelled~ the walk.","I was ~glad~ to rest after a long trip.","I welcomed the unexpected break.","I was upset because I could not rest.","意外不必对应负面感受，注意人物自己的理由。"],'s149',["rain:!run","room:calm+sofa","happy","sad"],'计划与心情');
  install(["english.she54-nine-lower-scene-cards","按英文故事中的可见动作补齐前后两个场景","2-149","Jo ~threw~ the ball to Sam.","Sam ~caught~ it and smiled.","First Jo threw it. Then Sam caught it.","Sam threw the ball first.","用可见的动作和人物补齐先后两个场景。"],'s150',["day:Jo+ball","day:Sam+ball","Jo>Sam","Sam>Jo"],'投与接的方向');
  install(["english.transition-speech-connect-experience-value-and-future-action","在英语毕业演讲中用一段经历连起收获与未来行动","2-150","A classmate ~helped me speak~.","Next year I'll ~help others~.","I plan to pass that help on.","I plan to stop helping altogether.","把过去得到的帮助和未来打算做的事情连起来。"],'s151',["room:friends+talk","room:child>friends","palm>friends","!palm"],'帮助传下去');
  install(["english.yilin-nine-upper-distinct-career-cloze-inflection","依据职业经历语境选择英文传记中的动词形式","2-151","In ~2010~ she began as a guide.","She ~still works~ there today.","She started then and works there now.","She starts in 2010 and stopped last year.","明确过去时间配过去式，今天仍在做的工作用现在时。"],'s152',["day:year10+map","day:map+now","year10>now","!map"],'过去到现在');
  install(["english.yilin-nine-upper-distinct-ending-reframes-clue","用英文小说结尾的揭示重新解释反常细节","2-152","Why was the room ~locked~?","Inside they were ~wrapping my gift~.","They may have wanted a surprise.","The room was definitely empty.","结尾揭示活动，帮助解释前面不寻常的关门行为。"],'s153',["room:locked","room:wrapped+friends","wrapped","empty"],'门后有什么');
  install(["english.yilin-nine-upper-distinct-peanut-comparison","从英语散文的果实对比读出父亲的评价标准","2-153","I chose the ~biggest~ apple.","Dad kept the small one with ~better taste~.","Dad valued taste over size.","Size mattered most to Dad.","对比相同选择中父子各自看重的标准。"],'s154',["desk:bigApple","desk:Dad+tinyApple","tinyApple+heart","bigApple"],'选择的标准');
  install(["english.yilin-nine-upper-distinct-play-next-entrance","根据英文剧本的入场提示续写下一幕开头","2-154","Direction: ~Ana enters~.","She carries a ~letter~.","Ana walks in with a letter.","Ana leaves empty-handed.","下一幕开头同时保留入场方向和携带物品。"],'s155',["stage:Ana+open","stage:Ana+letter","letter+right","left+!letter"],'登场与道具');
  install(["english.yilin-nine-upper-distinct-reflective-journal-choice","追踪英文日记里从家人提问到个人决定的过程","2-155","“What ~will you do~?” Dad asked.","I decided to ~keep a diary~.","The question led to my own decision.","Dad wrote the diary for me.","把家人提问和本人作出的决定分开记录。"],'s156',["room:Dad+ask","desk:write+book","me+write","Dad+write"],'提问与决定');
  install(["english.fltrp-wusi-seven-upper-distinct-diary-purpose","依据英文志愿者日记判断服务动机和个人感受","13-0","I joined to ~help the park~.","Afterwards I felt ~proud~.","Purpose: help. Feeling: pride.","Purpose: pride. Feeling: help.","to help 交代参加动机，felt 后面才是当时的感受。"],'p1',["park:heart+parkSign","day:proud","parkSign>proud","proud>parkSign"],'目的与感受');
  install(["english.pep-five-upper-original-help-changes-feeling","找出让故事人物心情改变的一次帮助","13-1","I felt ~lost~ in class.","Jo shared her notes. What a ~relief~!","Sharing the notes helped me feel better.","I felt better before Jo helped.","先找改变发生的时刻，再找紧接在它前的帮助。"],'p2',["room:nervous+question","desk:note+calm","note>calm","calm>note"],'帮助前后');
  install(["english.lujiao-pep-wusi-nine-whole-distinct-social-view","从英文舞会场景区分人物当下感受与他人推测","13-2","“She looks ~happy~,” he said.","“I'm ~nervous~,” she whispered.","She says she's nervous.","She says she's happy.","他人的外观判断和当事人的自述分开记录。"],'p3',["room:happy+talk","room:nervous+talk","nervous","happy"],'外表与自述');
  install(["english.feelings-speaker-text-clue","用读到的动作和人物话语理解感受","13-3","He ~stepped back~.","“I'm ~afraid~ of the dark.”","His words and movement suggest fear.","He said he enjoyed the dark.","后退和本人说出害怕形成相互支持的线索。"],'p4',["dusk:child+left","dusk:afraid","afraid","happy"],'话语与动作');
  install(["english.pep-four-upper-original-story-evidence","从人物看到的活动判断英语故事中的心情","13-4","I saw my friends ~playing ball~.","“Let me ~join~!” I called.","I seemed eager to play.","I wanted everyone to stop.","根据看到的活动和主动请求推断心情。"],'p5',["day:friends+ball","day:child+shout","run+ball","!ball"],'想加入吗');
  install(["english.solar-story-separate-setting-problem-and-proposed-idea","从英语故事把场景条件、人物需要和提出的办法分开","13-5","We were ~wet~ and needed cover.","“Let's ~share my umbrella~.”","The umbrella is a proposed solution.","The umbrella caused the rain.","雨是条件，遮雨是需要，共用雨伞是提议。"],'p6',["rain:wetChild","rain:shared","rain:umbrella","umbrella>cloud"],'困境与提议');
  install(["english.renai8l-track-distinct-motives-under-the-same-english-action","从同一社团行动中分辨几位同伴各自说明的动机","13-6","Jo joined the club ~to read~.","May joined ~to meet people~.","May wanted new friends.","May said she joined to read.","同一活动可以有不同动机，按说话人分别记录。"],'p7',["books:Jo+book","room:May+friends","friends","book"],'两个入会目的');
  install(["english.beijing-three-lower-explain-a-tidy-room-ending","从英语找物故事里解释主人公最后为什么要整理","13-7","I ~lost~ my pen three times.","Now it has its ~own box~.","I want to find it more easily.","I plan to lose it more often.","反复丢笔解释最后固定收纳位置的用意。"],'p8',["desk:?pen","desk:pen+box","box+pen","?pen"],'反复丢失之后');
  install(["english.read-feelings-after-a-change","从英语对话里找出人物现在的心情","13-8","I was ~sad~ this morning.","~Now~ I'm fine.","I'm all right now.","I'm still sad now.","现在的心情要以 now 后面的信息为准。"],'p9',["day:sun+sad","day:calm","calm","sad"],'现在的感受');
  install(["english.beijing-four-upper-locate-the-feeling-turn","从英语找物故事中找出心情转好的那一刻","13-9","I worried about my ~lost bag~.","“~Here it is~!” I smiled.","Finding the bag brought relief.","Losing the bag made me smile.","根据找回时刻与微笑动作相邻来判断。"],'p10',["day:?bag+nervous","day:bag+happy","bag>calm","?bag>happy"],'找回前后');
  install(["english.read-feelings-from-mask-and-caption","结合英语展签和面具造型辨认表现的感受","13-10","The label reads “~Sad~”.","The mask's mouth turns ~down~.","The mask shows sadness.","The label says the mask is joyful.","展签文字和嘴角方向共同支持判断。"],'p11',["stage:sadSign","stage:maskSad","maskSad","maskHappy"],'展签与嘴角');
  install(["english.pep-five-upper-original-deadline-worry","从时间限制读出同伴在担心什么","13-11","The bus leaves ~in two minutes~.","We are ~still at home~.","We may be worried about missing it.","We have already caught it.","剩余时间很短，结合当前位置推测担忧。"],'p12',["road:bus+timer2","room:home+friends","nervous+bus","bus+ok"],'两分钟后发车');
  install(["english.pep-five-upper-original-face-or-word","核对表情猜想和本人说出的感受","13-12","“You look ~tired~.”","“I'm just ~thinking~. I feel fine.”","The speaker says they feel fine.","The speaker confirms feeling ill.","不要把旁人对表情的猜测当作本人确认。"],'p13',["room:tired+talk","room:idea+calm","calm","tired"],'观察与自述');
  install(["english.pep-five-upper-original-new-weather-reaction","读出第一次遇到陌生天气时的反应","13-13","It was my ~first~ snow.","“~Wow~! It's beautiful!”","I was amazed.","I sounded bored.","第一次经历加上感叹语帮助判断反应。"],'p14',["snow:snowflake","winter:wow","wow","bored"],'第一次看雪');
  install(["english.pep-five-upper-original-scene-feeling","根据排练场景分别判断角色和宠物的感受","13-14","I ~loved~ the loud drum.","My dog ~hid~ under a chair.","I liked it. The dog may have felt afraid.","My dog said it loved the sound.","区分人的直接感受和从宠物动作作出的推测。"],'p15',["stage:heart+drum","room:hidingDog","drum+afraid","dog+heart"],'我和小狗');
  install(["english.yilin-5l-who-pedals","跟着角色的座位变化分清骑车人与乘客","13-15","~Jo~ took the front seat and pedalled.","~Al~ sat behind her.","Jo rode. Al was the passenger.","Al pedalled in front of Jo.","座位和踩踏动作共同说明谁在骑车。"],'p16',["road:Jo+bike","road:Al+seat","Al>Jo","Jo>Al"],'前排与后座');
  install(["english.yilin-5u-friendly-pass","找出使球场上人物心情变化的那句话","13-16","I wanted to ~give up~.","“~Try again~,” she said. I smiled.","Her encouragement changed my mood.","She told me to stop trying.","抓住情绪改变前同伴说的关键话。"],'p17',["room:sad","room:talk+happy","talk>happy","!loop"],'鼓励与变化');
  install(["english.fj6b-bye-p59","从赠送纪念册的对话辨认心情","13-17","“This album is ~for you~.”","“I'll ~miss~ you so much!”","The gift brought up feelings of parting.","The receiver said the album was boring.","miss 在告别情境中表达想念。"],'p18',["room:album+offer","room:sad+friends","album+sad","album+bored"],'礼物与离别');
  install(["english.fltrp-wusi-six-upper-distinct-bored","依据英文场景区分感到无聊和感到有趣","13-18","I was ~bored~ at home.","Then I found an ~interesting~ book.","The book caught my interest.","I found the book boring.","bored 是人的感受，interesting 描述引起兴趣的事物。"],'p19',["room:bored","books:book+wow","book+heart","book+bored"],'发现前后');
  install(["english.she54-six-upper-distinct-celebration-caption","把英文庆祝照片的活动信息和人物心情分别整理成提纲","13-19","Photo: We ~cut a cake~.","Caption: We felt ~proud~.","Activity: cake. Feeling: pride.","Activity: pride. Feeling: cake.","把照片中能看到的动作和图注中写出的心情分栏。"],'p20',["desk:camera+cake","room:proud+note","cake>proud","proud>cake"],'动作与心情');
  install(["english.story-gift-recipient","按故事人物的需要核对赠物计划","13-20","Jo ~walks in the rain~ every day.","We can give her an ~umbrella~.","The gift fits her daily need.","The gift proves Jo hates walking.","日常需要能说明选礼物的理由，不能据此推断喜恶。"],'p21',["rain:Jo+wetChild","rain:umbrella","rain:umbrella","!run"],'需要和礼物');
  install(["english.yilin-6u-birthday-diary","从生日聚会日记里找合影与心情的联系","13-21","I ~missed~ Dad on my birthday.","He came for the ~photo~. I cheered.","Dad joining us made me happy.","I cheered because Dad never came.","合影时父亲的到来连接前面的想念与后来的欢呼。"],'p22',["room:cake+sad","room:Dad+camera","Dad+happy","!Dad"],'庆生时的变化');
  install(["english.fltrp-seven-lower-distinct-lift-spirits","从英文娱乐短语判断心情变化的方向","13-22","The show ~cheered me up~.","I went home ~smiling~.","My mood improved.","I became more upset.","cheer up 表示情绪转好，结尾微笑提供第二条线索。"],'p23',["stage:happy","day:happy+home","up+happy","down+sad"],'演出后的心情');
  install(["english.fltrp-seven-upper-distinct-action-feeling","从英文爱好故事中用动作描写推断人物心情","13-23","I ~kept painting~ after dinner.","I ~forgot the time~.","I seem absorbed in painting.","I stopped as soon as dinner ended.","持续动作和忘记时间共同表现投入。"],'p24',["desk:art+timeLate","desk:brush+clock","art+clock","!brush"],'专注的线索');
  install(["english.fltrp-seven-upper-distinct-tea-paragraph","把英语家庭饮茶问答接成有地点、人物和感受的短段","13-24","We had tea ~in the garden~.","~Grandma and I~ felt relaxed.","I enjoyed tea with Grandma in the garden.","I drank tea alone in the kitchen.","地点、同伴和感受都要保留。"],'p25',["park:tea","day:elder+child","elder+tea","tea+child"],'人物与地点');
  install(["english.fltrp-wusi-seven-lower-distinct-adjective-opposites","根据人物行为为英语性格形容词寻找反义词","13-25","Jo ~shared~ her lunch.","Ben ~kept it all~ for himself.","Generous contrasts with selfish.","Both actions show equal generosity.","从是否愿意分享判断两个评价词的反义关系。"],'p26',["desk:bread+friends","desk:Ben+bread","share>keep","share*2"],'分享与独享');
  install(["english.fltrp-wusi-seven-upper-distinct-feelings-and-events","依照英文事件选出符合语境的情绪形容词","13-26","I'd waited ~all year~.","My team ~finally won~!","I felt excited.","I felt bored by waiting for nothing.","长期期待的事情终于发生，结合感叹号判断情绪。"],'p27',["day:calendar+clock","day:team+trophy","trophy+wow","bored"],'等待后的反应');
  install(["english.fltrp-wusi-seven-upper-distinct-simple-life","对照英文人物报道中生活方式的变化与作者总结的体会","13-27","She left the city for a ~farm~.","“I learned ~patience~,” she said.","The move is an event. Patience is a lesson.","Patience is the name of a city.","生活地点的变化是事实，人物总结的体会另列。"],'p28',["day:town>barn","day:calm+watch","barn>calm","town"],'事件和收获');
  install(["english.infer-animal-story-view-from-action-and-context","根据行为与情境推断动物故事里人物的看法","13-28","Lee saw a ~nest~.","He ~walked around~ the tree quietly.","He may have wanted to avoid disturbing it.","He was trying to make a loud noise.","绕行、轻声与鸟巢的位置共同支持一种解释。"],'p29',["forest:nest","forest:child+tree","quiet","sound"],'经过鸟巢');
  install(["english.infer-what-a-story-character-values-from-a-choice","从选择和话语中推断故事人物看重什么","13-29","She chose ~time with Dad~ over a toy.","“I want to be ~together~.”","She values being with him.","She said the toy mattered more.","在选择和本人解释中寻找同一条价值线索。"],'p30',["room:Dad+!doll","room:family+heart","family","doll"],'愿望与取舍');
  install(["english.sflep-seven-lower-place-an-unspoken-thought-before-a-change-of-action","从前后动作推选贴合当时心情的英文内心独白","13-30","I ~shook~ before my turn.","They ~clapped~. I smiled.","Afterwards: “What a relief!”","Afterwards: “My turn hasn't come.”","给内心独白安放正确的时间，结尾已经演完。"],'p31',["stage:tremble","stage:clap+happy","calm","nervous"],'上场前后');
  install(["english.she54-seven-upper-distinct-emotion-clue-map","在英文情节图里用动作线索推断心情变化","13-31","I ~searched~ for my puppy in tears.","I ~hugged~ him and laughed.","I went from worry to joy.","I was angry when I found him.","落泪寻找和拥抱欢笑分别对应情节前后。"],'p32',["day:?dog+sad","day:dog+happy","sad>happy","angry"],'找回小狗');
  install(["english.she54-seven-upper-distinct-picture-shift","沿英文组图找出人物面对挑战时的态度变化","13-32","“It's ~too hard~,” she said.","She tried again. “~I can do it~!”","She grew more confident.","She gave up after one try.","由自我否定到肯定，且出现再次尝试的行动。"],'p33',["desk:nervous","desk:loop+proud","up","!loop"],'再试后的信心');
  install(["english.trace-an-escalating-request-across-scenes-of-a-play","在英文短剧中追踪一名角色的要求如何随场次变化","13-33","Scene 1: “~Water~, please.”","Scene 2: “May I ~sit~?”","A drink first, then a seat.","A seat first, then a drink.","按场次更新同一角色的要求。"],'p34',["room:child+water","room:child+chair","water>chair","chair>water"],'两场的请求');
  install(["english.yilin-seven-lower-distinct-continue-story","给英文奇幻故事续写与人物变化一致的下一步","13-34","The giant ~used to shout~.","Now he ~listens~ to every child.","He may ask what they think next.","He has never changed his ways.","续写应承接最近已经发生的变化。"],'p35',["day:giant+shout","day:giant+child","ask","shout"],'今昔变化');
  install(["english.yilin-seven-lower-distinct-proud-focus","在英文户外反思中辨认自豪的原因与专注的对象","13-35","I felt ~proud~ of reaching the top.","On the path, I ~watched my steps~.","The climb was a source of pride.","The steps were my only achievement.","把上山过程中的注意对象与到达后的成就分开。"],'p36',["day:mountain+proud","day:stairs+shoes","mountain","stairs"],'成就与过程');
  install(["english.yilin-seven-lower-distinct-returning-school","从英文宠物书信判断人物即将离开时的心情","13-36","“I'll ~leave~ tomorrow, Spot.”","“I'll ~miss~ our walks.”","The writer is sad to part.","The writer never liked walking with Spot.","在离别信中结合将来离开和舍不得的活动判断感受。"],'p37',["day:dog+right","day:dog+sad","dog+sad","!dog"],'告别的心情');
  install(["english.fltrp-eight-lower-distinct-dual-feeling","根据英语工作回忆区分相伴的两种心情","13-37","Long days made me ~tired~.","I was also ~proud~ of my work.","I felt tired and proud.","Pride meant I was never tired.","also 说明两种感受可以同时存在。"],'p38',["desk:tired","desk:proud","tired+proud","!tired"],'感受可以并存');
  install(["english.fltrp-eight-lower-distinct-storm-off","从英语短语 storm off 读出离开时的情绪","13-38","They ~argued~ over the poster.","Ben ~stormed off~.","Ben left angrily.","A real storm carried Ben away.","根据争吵场景理解短语 storm off。"],'p39',["room:angry+art","room:Ben+right","angry","storm"],'动词的语境');
  install(["english.fltrp-eight-upper-distinct-screen-shift","从英语周末谈话中读出感受如何随活动而变","13-39","Waiting was ~boring~.","Playing was ~great fun~.","The activity changed how I felt.","I liked the wait better.","将评价词分别接回等待和玩球。"],'p40',["day:watch+bored","day:ball+happy","bored>happy","watch+heart"],'等待与玩耍');
  install(["english.good-read-use-a-stable-reference-to-check-a-characters-size-impression","用共同参照核对角色说的变大与场景实际显示的变化","13-40","“It looks ~bigger~ now.”","Both photos show ~4 cm~ on the ruler.","It looks bigger but measures the same.","It has doubled in length.","同一标尺下的读数能检验视觉感受。"],'p41',["desk:scale","desk:ruler+four","ruler+four","ruler+eight"],'放大与读数');
  install(["english.kepu8-lower-evaluate-progress-in-cultural-reading","用读懂人物意图的例证核对英语文化阅读自评","13-41","I said I could explain her ~purpose~.","I pointed to her words: “~To share~.”","The quotation supports my claim.","I provided no evidence at all.","自评要有作品中的具体例子支持。"],'p42',["room:idea","desk:talk+share","talk+note","!note"],'观点与引文');
  install(["english.kepu8-lower-switch-feeling-adjectives-with-subject","改换英语主语时判断感受形容词的词尾","13-42","The show was ~exciting~.","I was ~excited~.","The show excited me.","The show was the person who felt it.","这里 ing 形容事物引起的感受，ed 形容人的状态。"],'p43',["stage:stageShow","stage:wow","stageShow>wow","wow>stageShow"],'事物与感受者');
  install(["english.pep-eight-lower-distinct-retelling-conflict","用英文争执回忆区分无意损坏与故意冒犯的推测","13-43","“You ~meant~ to break it!”","“It ~slipped~,” she said.","She says it was an accident.","She admitted doing it on purpose.","指责和当事人的解释不同，别把指责当作已证事实。"],'p44',["desk:angry+cup","desk:dropCup","dropCup","angry"],'指责与自述');
  install(["english.pep-eight-upper-distinct-decision-cost","从英文小说对话读出人物决定的代价与保留的目标","13-44","“I'll ~miss the trip~.”","“But I'll ~finish my book~.”","The trip is the cost. Writing is the goal.","The book is the goal she abandoned.","牺牲的是旅行，保留的是写完书的目标。"],'p45',["day:!trip","desk:book+write","!trip>book","!book"],'放弃与目标');
  install(["english.she54-eight-upper-distinct-shrinking-pool","用英语叙事中的环境变化解释角色节水与出发准备","13-45","The well was ~almost dry~.","We ~saved water~ and packed to leave.","The shortage shaped our plans.","Rain had filled the well.","把环境变化和随后行动接成因果线索。"],'p46',["day:dryWell","day:water+bag","dryWell>bag","rain:drop"],'缺水与计划');
  install(["english.yilin-eight-upper-distinct-learner-biography","根据英语传记中早年经历辨认自学方式和动机","13-46","She wanted to ~draw maps~.","She ~taught herself~ from books.","Maps were the goal. Books were the method.","A teacher drew everything for her.","want 表示动机，taught herself 指自学。"],'p47',["desk:map","books:book","book>map","teacher+map"],'目标与方法');
  install(["english.yilin-eight-upper-distinct-lesson-at-end","用英文叙事末尾的角色变化识别意外结局","13-47","He came ~as a guest~.","In the end he ~led the band~.","The guest became a performer.","He stayed in his seat all evening.","结尾意外在于角色身份发生了转变。"],'p48',["stage:child+seat","stage:lead","seat>lead","seat"],'从来宾到领队');
  install(["english.yilin-eight-upper-distinct-scene-sound","从英文经历短文中的声音和情绪词辨认场景变化","13-48","From outside came a ~cheer~.","Inside, a ~whisper~ made me uneasy.","The mood changed as I went inside.","It was loud and joyful in both places.","将两处声音和心理感受放回各自场景。"],'p49',["day:crowd+shout","room:quiet+afraid","shout>quiet","shout*2"],'门里门外');
  install(["english.yilin-eight-upper-distinct-surprising-result","用英文 surprised 结构分别标记感受者与引起感受的结果","13-49","~May~ was surprised","by ~the result~.","May felt it. The result caused it.","The result felt surprised by May.","was surprised 的主语是感受者，by 后面是触发因素。"],'p50',["desk:May+wow","desk:result","result>May","May>result"],'谁感到惊讶');
  install(["english.bnu-nine-upper-anchor-stage-notes-to-feeling-clues","按主持活动的三个阶段摘录英文情绪词与原文线索","13-50","~Before~ hosting: nervous. During: calm.","~Afterwards~: proud.","Nervous, then calm, then proud.","Calm, then proud, then nervous.","按主持前、中、后三个时间标记整理感受。"],'p51',["stage:nervous","stage:calm+proud","nervous>proud","calm>nervous"],'主持的三阶段');
  install(["english.bnu-nine-upper-explain-why-an-apparent-refusal-raises-demand","依据英文小说中的迟疑与追问解释他人为何更想争取机会","13-51","“~Maybe~,” she answered.","“~Please let me try~!” he insisted.","Her hesitation made him ask again.","He immediately gave up his chance.","回答并未完全拒绝，追问体现继续争取。"],'p52',["room:question","room:boy+ask","ask+loop","!ask"],'迟疑与坚持');
  install(["english.fl54-nine-match-a-feeling-to-the-action-in-a-weekly-plan","用英语把感受、触发条件和一周计划对应起来","13-52","I feel ~nervous~ before speaking.","This week I'll ~practise with Jo~.","Speaking is the trigger. Practice is the plan.","Jo is the only cause of my nerves.","找引发情绪的条件，再对应未来一周的行动。"],'p53',["stage:nervous+mic","room:Jo+talk","mic>friends","Jo>nervous"],'诱因和计划');
  install(["english.fltrp-wusi-nine-distinct-email-emotion","从英语短邮件的前后句选择能解释情境的感受词","13-53","I thought the file was ~lost~.","Your email had a ~copy~!","I felt relieved.","Your email made the loss certain.","联系前后情况，失而复得符合松一口气的语境。"],'p54',["desk:?paper","desk:mail+paper","mail+calm","!paper"],'邮件里的副本');
  install(["english.fltrp-wusi-nine-distinct-explorer-question","从英文旅行家传记开头找出由阅读转向实地求证的动机","13-54","He ~read~ about a hidden path.","He went there ~to see for himself~.","He wanted to check what he had read.","He made the trip to avoid checking.","to see for himself 明确给出从阅读走向实地的原因。"],'p55',["books:book+route","forest:child+route","book>route","!route"],'读后实地核实');
  install(["english.fltrp-wusi-nine-distinct-feeling-puzzle","用英语形容词的拼写和搭配双重核对情绪词","13-55","The test is tomorrow.","I'm ~worried about~ it.","I'm worried about the test.","I'm worryed of the test.","worry 变 worried 时改 y 为 i，此处与 about 搭配。"],'p56',["desk:paper+later","room:nervous","nervous+paper","cross+paper"],'情绪和搭配');
  install(["english.lujiao-pep-wusi-nine-whole-distinct-concert","依据英文音乐会回忆梳理曲序和心情变化","13-56","The ~first~ piece made me calm.","The ~last~ one filled me with joy.","I felt calm before feeling joyful.","I felt joyful before the quiet opening.","先按曲序定位，再记录各自的感受。"],'p57',["stage:calm","stage:happy","calm>happy","happy>calm"],'两段的感受');
  install(["english.lujiao-pep-wusi-nine-whole-distinct-dissatisfaction","从英文戏剧开场的日常抱怨辨认人物期望","13-57","“It's ~late again~!”","“Can't we start ~on time~?”","The speaker wants an earlier start.","The speaker is asking for more delay.","根据抱怨和反问推断人物希望准时开始。"],'p58',["room:late","room:clock+ask","earlier","later"],'希望怎样调整');
  install(["english.lujiao-pep-wusi-nine-whole-distinct-hardship","用英文时间提示和劳动细节推断人物生活变化","13-58","She ~used to~ sleep until nine.","Now she ~feeds hens at six~.","Her day starts earlier now.","She starts three hours later now.","用以前和现在的具体劳动时间比较。"],'p59',["room:sleep+#9","day:hen+#6","earlier","later"],'作息相差多久');
  install(["english.lujiao-pep-wusi-nine-whole-distinct-history","按英文地方史叙述还原城市角色怎样变化","13-59","Long ago it was ~a fishing port~.","Today it is ~a transport centre~.","Its role has changed.","Its only role today is fishing.","时间标记区分历史角色和当前功能。"],'p60',["sea:fish+boat","day:train+car","boat>train","fish"],'港口的变化');
  install(["english.pep-nine-upper-distinct-life-place-cause","根据英文生平片段区分地点转换和回乡原因","13-60","She studied ~in town~.","She ~returned home to teach~.","Teaching explains her return.","She left home to retire.","地点变化与返回目的分开定位。"],'p61',["day:school+town","room:home+teacher","teacher","!teacher"],'回乡的目的');
  install(["english.pep-nine-upper-distinct-music-response-chain","从英文音乐会回忆连接曲目、听感与情绪变化","13-61","The slow opener ~calmed~ me.","The quick ending ~excited~ me.","The tempo and my mood both changed.","The concert ended with the slow opener.","开头与结尾的速度变化和感受各有线索。"],'p62',["stage:calm+clock","stage:happy+speed","calm>happy","clock+calm"],'快慢与感受');
  install(["english.sh9-family-infer-a-poems-unspoken-message-from-specific-acts","从英文诗歌中的具体行动判断未直接说出的关心","13-62","At night he ~covered me~.","He left ~without a word~.","The action may show care.","Silence proves he did not care.","具体照顾行动可以传达没有直接说出的关心。"],'p63',["night:bed+heart","night:quiet+open","heart","!heart"],'无声的照顾');
  install(["english.sh9-great-connect-a-personal-quality-judgement-to-a-specific-action","用具体行为支持英语人物性格评价","13-63","Jo ~returned~ a stranger's wallet.","She ~refused a reward~.","Her actions suggest honesty.","She kept the wallet for herself.","用返还和拒绝报酬的动作支撑人物评价。"],'p64',["day:Jo+wallet","day:!money","wallet+offer","wallet+keep"],'财物的去向');
  install(["english.sh9-twain-read-the-contrast-between-a-cheerful-setting-and-a-character-s-private-reaction","用英语叙事对照明快环境与人物当时的感受","13-64","The sun shone. Birds ~sang~.","I ~missed~ home terribly.","A bright scene contrasts with sadness.","The sun proves I was happy.","描写环境与表达情绪未必方向相同。"],'p65',["day:bird+sun","day:sad+home","sun+sad","sun+happy"],'环境和内心');
  install(["english.shanghai-wusi-nine-upper-distinct-community","从英文旅行博客的待客细节推断作者感受","13-65","They ~saved me a seat~ and poured tea.","I felt ~at home~.","Their welcome made me comfortable.","I was ignored throughout the visit.","把待客动作与作者的直接感受对应。"],'p66',["room:chair+tea","room:calm+heart","tea>calm","child+!tea"],'招待与感受');
  install(["english.she54-nine-lower-sports-story","沿运动经历的关键事件读出人物的信心变化","13-66","I ~missed~ my first shot.","After scoring, I felt ~ready~ to try again.","Scoring restored some confidence.","I refused to try after scoring.","以进球为关键事件核对前后信心。"],'p67',["day:missGoal","day:scoreGoal+proud","goal+loop","!goal"],'得分后还想试');
  install(["english.yilin-nine-upper-distinct-calligraphy-body-cue","从英文书法随笔的身体反应读出心理变化","13-67","I held the brush ~too tightly~.","My hand ~relaxed~ as I wrote.","The movement suggests I grew calmer.","My grip grew tighter with every line.","从握笔的身体变化推测心理变化，保留适度语气。"],'p68',["desk:gripTight","desk:write+calm","gripTight>calm","calm>gripTight"],'握笔的变化');
  return labs;
})();
