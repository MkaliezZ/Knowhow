// Classroom reading and listening. The marked lesson owns the score.
// Source dialogue, choices and triggers are the original R863/R864 examples.
const lingua892Labs=(()=>{
  const {labs,lab,choose:C,range:R,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,paper,ivory,
    rect:b,dot:d,line:l,path:p,txt:t,place:at,repeat:r,tap,drag,grip}=projectLabKit('english880 lingua892');
  const {prop,back,frame,txt,caption,tab,shape,draw,box,round,kid,clock}=readingArt886;
  const navy='#25475b',warm='#ba5c31',purple='#6b548c',cool='#d0e1e4',cream='#fff2d4',mist='#e9f4f0';
  const strip=s=>s.replaceAll('~','');
  const cue=s=>s.split('~').filter((_,i)=>i%2).join(' … ');
  const safe=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  const write=(x,y,s,w,c=ink,size=15)=>txt(x,y,safe(s),w,c,size);
  const card=(x,y,w,h,fill=paper,edge=cool,sw=1.4)=>b(x,y,w,h,fill,8,edge,sw);
  const noTouch=svg=>'<g pointer-events="none">'+svg+'</g>';
  const dotLine=(x,y,u,v,c)=>l(x,y,u,v,c,2,'4 4');
  const length=s=>Array.from(s).reduce((a,z)=>a+(/[MW@%]/.test(z)?.96:/[A-Z0-9]/.test(z)?.74:/[ ijtfl'.:!]/.test(z)?.4:.665),0);
  // Two lines only where needed. Break between words, never within a word.
  const words=(x,y,s,w,c=ink,size=15)=>{
    const a=s.split(' ');
    if(a.length<2||length(s)*size<w)return write(x,y+size*.31,s,w,c,size);
    const splits=a.slice(1).map((_,i)=>[a.slice(0,i+1).join(' '),a.slice(i+1).join(' ')]);
    const max=v=>Math.max(...v.map(length));
    return splits.sort((u,v)=>max(u)-max(v))[0].map((q,i)=>write(x,y+(i?.86:-.25)*size,q,w,c,size)).join('');
  };
  // Keep the whole sentence in a single text run so commas and contractions
  // remain attached. A highlighted word remains legible without colour.
  const emphasis=(x,y,s,w,highlight,col=ink,size=15)=>{
    const scale=Math.min(size,w/Math.max(1,length(strip(s))));
    const accent=col===ink?jade:gold;
    const parts=s.split('~').map((v,k)=>highlight&&k%2?
      '<tspan text-decoration="underline" font-weight="800" fill="'+accent+'">'+safe(v)+'</tspan>':safe(v));
    return caption(t(x,y,parts.join(''),col,scale));
  };
  // A deliberate tap on an ear, focus picture or line plays its own clip.
  // Animation frames never trigger speech. Use the shared local-only player
  // and keep its stop, slow speed, subtitles and fallback behaviour.
  const directAudio=(item,listenAt,extra=-1)=>{
    const render=item.run;
    item.run=(root,res)=>{
      render(root,res);
      const box=root.querySelector('.lingua892'),stage=box.querySelector('.project-stage');
      const listen=box.querySelector('.k-actions button:last-of-type'),rows=box.querySelectorAll('.project-tools .project-row');
      const speak=e=>{if(e.isTrusted&&listen)listen.click()};
      stage.addEventListener('click',e=>{
        const target=e.target.closest('[data-tap]');
        if(target&&+target.dataset.tap===listenAt)speak(e);
      });
      for(const i of [listenAt,extra])if(i>=0){
        rows[i].addEventListener('click',e=>{if(e.target.closest('button'))speak(e)});
      }
    };
  };
  const mount=(id,title,prompt,controls,check,render,playIndex=0,voiceIndex=3,secondVoiceIndex=-1)=>{
    if(labs[id])throw Error('Duplicate reading '+id);
    lab(id,title,'lingua-892-'+id.slice(8),prompt,controls,check,(vals,show)=>{
      const [art,voice,lesson,reference]=render(...vals,show);
      return [art,strip(voice)+'\n'+lesson,reference];
    });
    const item=labs[id];if(!item)return;
    if(!playIndex){
      englishPlayback880(item,controls[0]);
      directAudio(item,voiceIndex,secondVoiceIndex);return;
    }
    // Auto-play chooses the passage, never the learner's answer.
    const run=item.run;
    item.run=(root,res)=>{
      run(root,res);
      const tools=root.querySelector('.lingua892 .project-tools');
      tools.prepend(tools.children[playIndex]);
    };
    englishPlayback880(item,controls[playIndex]);
    const attach=item.run;
    item.run=(root,res)=>{
      attach(root,res);
      const tools=root.querySelector('.lingua892 .project-tools');
      tools.children[playIndex].after(tools.firstElementChild);
    };
    directAudio(item,voiceIndex,secondVoiceIndex);
  };

  // Small, original SVG additions to the shared reading illustrations.
  const arrow=(x,y,u,v,c=jade,w=3)=>l(x,y,u,v,c,w)+at(u,v,p('M0 0L-8 -5L-6 0L-8 5Z',c),1,Math.atan2(v-y,u-x)*180/Math.PI);
  const calendar=(name,marks=[])=>box(-21,-20,42,40,paper,5)+b(-20,-19,40,17,navy,4)+
    write(0,-6,name,37,paper,12)+r(7,i=>b(-17+i%4*9,2+Math.floor(i/4)*8,7,6,marks.includes(i)?coral:cool,1));
  const sign=(name,c=ink)=>box(-24,-12,48,24,cream,4,ochre)+write(0,4,name,43,c,13);
  const compass=round(0,0,22,paper)+shape('M-2-3L14-14L2 3Z',coral)+shape('M-2-3L-14 14L2 3Z',teal)+d(0,0,3,gold,ink);
  const thermometer=box(-5,-23,10,31,paper,5)+b(-2,-3,4,17,blue,2)+round(0,13,9,blue)+r(3,i=>l(6,-16+i*8,12,-16+i*8,navy,2));
  const week=day=>box(-37,-21,74,42,paper,6)+b(-36,-20,72,17,navy,4)+
    caption(write(0,-7,day===5?'Saturday':'Sunday',64,paper,12))+
    r(7,i=>b(-34+i*10,0,9,16,i===day?gold:mist,1)+caption(write(-29.5+i*10,12,'MTWTFSS'[i],8,ink,9)));
  const named=(name,x,n,mark)=>at(x,4,kid(n?orange:teal,mark?'wave':''),.83)+
    caption(b(x-21,19,42,13,mark?navy:paper,4)+write(x,29,name,38,mark?paper:navy,11));
  const talk=(a,z,k)=>named(a,-23,0,!k)+named(z,23,1,!!k)+arrow(k?15:-15,-23,k?-15:15,-23,blue);
  const podium=k=>r(2,i=>{
    const x=-23+46*i,y=+!!(i!==k)*12;
    return at(x,-4+y,kid(i?teal:orange,i===k?'wave':''),.68)+
      b(x-20,7+y,40,24-y,i===k?gold:sky,3)+caption(write(x,24,i?'Lee':'Mo',34,ink,11));
  });
  const classmates=k=>r(2,i=>{
    const x=-24+48*i;
    return card(x-23,-29,46,64,i===k?cream:mist,i===k?ochre:cool)+
      r(2,j=>at(x-9+18*j,-4,kid([teal,orange,blue,purple][2*i+j],i===k?'wave':''),.54))+
      caption(write(x,25,['Max, May','Ben, Liv'][i],42,ink,11));
  });
  const aux=(name,n)=>at(n?-19:19,2,prop.kite,.92)+at(n?20:-20,3,sign(name),.89)+
    caption(b(-25,21,n?36:20,4,teal,1)+b(n?16:0,21,n?12:29,4,orange,1));
  const tool={
    noFri:calendar('Fri',[4])+draw('M-17-16L16 16',coral,3),
    sat:week(5),sunDay:week(6),eitherDo:aux('Do',0),eitherHave:aux('Have',1),
    pairA:classmates(0),pairB:classmates(1),leeWins:podium(1),moWins:podium(0),
    joFirst:talk('Jo','Ben',0),benFirst:talk('Jo','Ben',1),anaFirst:talk('Ana','Bo',0),boFirst:talk('Ana','Bo',1),
    linFirst:talk('Lin','Jo',0),joNext:talk('Lin','Jo',1),
    parkSign:box(-21,-18,42,24,mint)+draw('M0 6V22',warm,4)+caption(write(0,-2,'Park',38,jade,13)),
    animalHeart:at(-8,0,prop.dog,.86)+at(15,-13,prop.heart,.6),
    baker:at(0,7,kid(orange),.86)+box(-11,-21,22,11,paper)+r(3,i=>d(-9+9*i,-21,7,paper,ink))+b(-13,-21,26,8,paper,1),
    foot:at(0,-1,kid(blue,'run'),.85)+l(-20,19,18,19,navy,2.5),
    autumn:at(0,0,prop.leaf,1)+r(2,i=>at(29*i-14,10-24*i,shape('M0 11Q-15 0 0-13Q14 0 0 11Z',i?orange:gold),.8,20)),
    plans:box(-24,-8,18,20,sky)+box(-3,-15,26,27,mint)+caption(write(-15,6,'A',16,ink,12)+write(10,4,'B',18,ink,12)),
    joint:d(0,0,6,teal,ink)+draw('M-14-13L0 0L16-12',navy,7)+d(-14,-13,5,orange,ink)+d(16,-12,5,orange,ink),
    compareSize:at(-12,6,prop.apple,.47)+at(9,-3,prop.apple,.78),
    bench:box(-22,-13,44,13,'#b77950')+box(-22,5,44,6,warm)+draw('M-16 0V18M16 0V18',ink,3),
    snowHead:round(0,0,16,paper)+d(-6,-3,2,navy)+d(6,-3,2,navy)+shape('M0 0L22 6L0 6Z',orange),
    weight:draw('M-6-13Q-7-26 0-26Q7-26 6-13',ink,5)+shape('M-14-13H14L21 18H-21Z',navy),
    hotel:box(-19,-20,38,40,paper)+b(-17,-18,34,9,navy,1)+r(4,i=>b(-15+i%2*18,-6+Math.floor(i/2)*12,12,9,blue,1)),
    panel:box(-23,-14,46,28,blue)+r(4,i=>l(-15+i*10,-13,-15+i*10,13,cool,1.5))+r(2,i=>l(-22,i*10-5,22,i*10-5,cool,1.5)),
    heat:box(-5,-23,10,31,paper,5)+b(-2,-17,4,28,coral,2)+round(0,13,9,coral)+r(3,i=>l(6,-16+i*8,12,-16+i*8,navy,2)),
    canal:shape('M-25 22L-5-22H5L25 22Z',blue)+draw('M-11 2H11M-15 12H15',sky),
    frontDesk:at(0,-12,prop.screen,.55)+at(0,8,kid(orange),.55)+at(0,15,prop.desk,.59),
    taxi:at(0,5,prop.car,.94)+caption(at(0,-15,sign('Taxi'),.72)),
    cardPay:box(-23,-15,46,30,blue)+b(-22,-10,44,6,navy,1)+b(-16,0,10,8,gold,2)+r(3,i=>d(4+i*6,7,1.3,paper)),
    cashPay:box(-23,-12,46,24,mint)+round(0,0,9,teal)+caption(write(0,4,'$',14,paper,13))+at(14,10,prop.coin,.56),
    fieldFlood:shape('M-27-7H27V17H-27Z',blue)+r(2,i=>at(0,-1+9*i,draw('M-22 1Q-17-3-12 1T-2 1T8 1T18 1',sky))),
    shutWindow:box(-22,-21,44,42,sky)+draw('M0-20V20M-21 0H21',navy,2.5)+box(-6,-2,12,6,gold,1),
    longShow:r(9,i=>b(-23+i*5.3,-6,4,12,i===8?orange:teal,1))+draw('M-23 13H23',ink),
    noRain:at(-4,-7,prop.cloud,.95)+r(3,i=>l(-9+8*i,3,-13+8*i,10,blue,2.3))+at(0,0,prop.no,1.05),
    closedGate:at(0,0,prop.gate,1.03)+l(-18,11,18,11,warm,3),
    rightHand:at(-20,0,prop.palm,.72)+arrow(-1,0,25,0,teal),
    leftHand:at(20,0,prop.palm,.72)+arrow(1,0,-25,0,teal),
    timeLeft:round(0,0,20,paper)+shape('M0 0V-19A19 19 0 0 1 18-7Z',gold)+d(0,0,2,warm),
    openHere:box(-22,-20,44,40,sky)+shape('M-22-20L-6-11V13L-22 20Z',paper)+shape('M22-20L6-11V13L22 20Z',paper),
    cold:thermometer,compass,twice:calendar('week',[1,4]),daily:calendar('week',[0,1,2,3,4,5,6]),
    hour:round(0,0,21,cream)+r(12,i=>at(0,0,l(0,-19,0,-15,navy,2),1,i*30))+write(0,5,'1 h',28,jade),
    skating:at(0,-1,kid(blue,'run'),.86)+draw('M-20 14H-8M4 19H20',navy,2),
    skiers:at(0,0,kid(orange,'run'),.8,-22)+draw('M-23 19L21 8M-17 24L22 14M-20-12L-18 18M15-9L18 10',purple,2.5),
    snowman:round(0,9,14,paper)+round(0,-10,11,paper)+d(-4,-11,1.6,ink)+d(4,-11,1.6,ink)+shape('M0-9L14-5H0Z',orange)+l(-9,-2,9,0,coral,4)+draw('M-10 5L-23 0M10 6L22 2',warm,2.5),
    broom:draw('M-6 5L11-21',warm,4)+shape('M-9-1L1 5L-5 22L-23 9Z',gold)+draw('M-11 6L-16 12M-6 9L-10 16',warm),
    green:d(0,0,19,'#6ebd57',ink,1.5),
    case:box(-22,-12,44,25,orange,8)+l(-19,-3,19,-3,navy,2)+box(6,-5,7,7,paper,2),
    bowlHot:shape('M-22 0H22Q20 18 5 19H-5Q-20 18-22 0Z',coral)+l(-24,-2,24,-2,ink,4)+r(3,i=>at(-11+11*i,0,draw('M0-8Q-6-14 0-19',warm,2.5))),
    whale:shape('M-21 6Q-16-17 1-7Q14 7 16 0L15-12L26-7L25 2L17 0Q10 20-13 16Q-24 13-21 6Z',blue)+d(-12,0,2,paper)+draw('M-6-10Q-4-22 3-16M-6-11Q-6-21-13-19',teal),
    flats:box(-20,-21,40,42,paper)+r(6,i=>b(-16+i%3*11,-16+Math.floor(i/3)*11,8,7,sky,1,ink))+box(-6,7,12,14,warm),
    location:shape('M0 22Q-37-18 0-22Q37-18 0 22Z',coral)+d(0,-5,6,paper),
    arm:draw('M-18-12L-7 14 16 2',navy,12)+draw('M-18-12L-7 14 16 2','#f8d1a6',8)+r(3,i=>at(-5,8,l(0,-10,0,10,coral,2.4),1,60*i)),
    hockey:draw('M13-23L-3 14H-21',warm,5)+d(-18,6,4,ink),
    microphone:box(-7,-21,14,25,coral,7)+draw('M-13-8V0Q-13 12 0 12Q13 12 13 0V-8M0 12V21M-9 21H9',navy,3),
    eye:shape('M-25 0Q0-28 25 0Q0 28-25 0Z',paper)+round(0,0,12,teal)+d(0,0,5,ink)+d(2,-3,2,paper),
    ear:draw('M-17 0Q-22-21 1-21Q23-20 12 0L7 14Q0 25-8 15V10M-9-4Q-6-14 2-8Q9-2 1 4',warm,4),
    pair:at(-10,0,kid(blue),.8)+at(10,0,kid(orange,'wave'),.8),
    stairsUp:b(-19,13,38,7,warm,1)+b(-9,3,28,10,orange,1)+b(1,-6,18,10,gold,1)+arrow(-19,0,0,-19,ink),
    board:box(-21,-19,42,33,paper,3)+draw('M-15-11H9M-15-3H14M-15 5H-4',teal,2.5)+draw('M-8 13L-14 22M8 13L14 22'),
    tie:shape('M-9-20H9L5-11L10 10L0 21L-10 10L-5-11Z',coral)+l(-5,-11,5,-11,ink),
    curtain:box(-23,-20,46,40,sky)+r(7,i=>b(-22,-18+i*5,44,4,'#b9a27e',1)),
    loud:shape('M-22-6H-14L-1-17V17L-14 6H-22Z',teal)+r(3,i=>draw('M'+(5+5*i)+' '+(-6-i*6)+'q'+(6+i*2)+' '+(6+i*6)+' 0 '+(12+i*12),navy,2)),
    silent:shape('M-22-6H-14L-1-17V17L-14 6H-22Z',teal)+draw('M6-8L21 8M6 8L21-8',warm,3),
    watchOut:shape('M0-22L24 18H-24Z',gold)+t(0,12,'!',navy,24),
    hockeyGoal:box(-23,-16,46,28,paper)+r(6,i=>l(-20+i*8,-14,-20+i*8,10,teal,1))+r(3,i=>l(-21,-10+8*i,21,-10+8*i,teal,1))+d(4,18,4,ink),
    seconds:at(-10,0,kid(),.7)+at(10,0,kid(orange),.7)+arrow(-17,-17,15,-17),
    choir:at(-10,0,kid(),.7)+at(10,0,kid(orange),.7)+r(2,i=>l(-11+22*i,-26,-11+22*i,-19,blue,3)),
    shield:shape('M-16-16Q0-8 16-16V5L0 22L-16 5Z',gold)+at(0,0,prop.star,.48),
    dragon:shape('M-18 15Q-8 1-15-12L-23-21L-8-17L2-24L4-14L20-6L16 0L4-2Q-10 6 14 13L23 17Q3 26-18 15Z',teal)+d(-6,-12,2,cream),
    mask:shape('M-18-18Q0-26 18-18V0Q16 18 0 22Q-16 18-18 0Z',coral)+draw('M-15-14L-8-8L-2-11L-7 7M15-14L8-8L2-11L7 7M-6 11H6',paper,3),
    flash:at(-10,0,prop.shine,.7)+at(10,0,prop.shine,.7),
    wait:round(0,0,20,paper)+draw('M0-15V0H8',ink,2.5)+d(0,0,2,warm),
    late:round(0,0,20,paper)+shape('M0 0V-19A19 19 0 0 1 4-18Z',coral)+d(0,0,2,warm),
    pass:box(-22,-13,44,26,paper)+round(-12,-3,5,orange)+l(-17,7,-7,7,blue,3)+l(0,-6,16,-6,teal,3)+l(0,1,10,1,teal,3),
    calendar:calendar('May',[0]),rainPath:draw('M-20 18L-2 9L2 1L17-12',blue,5),
    notebook:box(-18,-22,36,44,ivory)+r(4,i=>l(-14,-10+i*7,13,-10+i*7,i===2?teal:cool,2))+draw('M-22-17H-15M-22-5H-15M-22 6H-15',warm),
    coffee:box(-15,-10,29,26,paper,5)+b(-13,-8,25,6,'#87522f',1)+draw('M15-7Q29 1 15 7',ink,2),
    route:draw('M-22 15Q17 15 4 0T20-15',teal,3)+d(-22,15,5,orange,ink)+d(20,-15,5,gold,ink),
    drop:shape('M0-23Q-36 19 0 21Q36 19 0-23Z',blue)+draw('M-9 10Q-7 14-2 14',paper,2),
    stain:box(-17,-19,34,38,'#debb80')+d(6,4,6,warm),
    magnify:round(-4,-4,14,sky)+draw('M6 6L20 20',navy,6),
    pieChart:round(0,0,20,mint)+p('M0 0V-20A20 20 0 0 1 0 20Z',teal)
  };
  const picture=raw=>{
    const [room,parts='']=raw.includes(':')?raw.split(':'):['light',raw];
    if(!back[room])throw Error('Unknown background '+room);
    const objects=parts?parts.split('+'):[];
    const icon=key=>{
      if(key.startsWith('@'))return caption(sign(key.slice(1).replaceAll('_',' ')));
      if(key.startsWith('!'))return caption(calendar(key.slice(1)));
      if(key.startsWith('#'))return clock(...key.slice(1).split('.').map(Number));
      if(key.includes('*')){
        const [name,n]=key.split('*'),count=+n,cols=count>4?Math.ceil(count/2):count;
        const rows=count>4?2:1,unit=Math.min(85/cols,62/rows);
        return r(count,i=>at(((i%cols)-(Math.min(cols,count-Math.floor(i/cols)*cols)-1)/2)*unit,rows===1?0:Math.floor(i/cols)*30-15,icon(name),unit/58));
      }
      const art=tool[key]||prop[key];if(!art)throw Error('Unknown object '+key);
      return art;
    };
    return back[room]+objects.map((object,k)=>{
      const [key,x,y,size,angle]=object.split(',');
      const wide=['sat','sunDay','pairA','pairB','leeWins','moWins','joFirst','benFirst','anaFirst','boFirst','linFirst','joNext','eitherDo','eitherHave'].includes(key)||key.includes('*')||['class','family','friends','crowd','team','town','woods'].includes(key);
      const scale=size?Number(size):Math.min(objects.length===1?1.18:objects.length===2?.81:.56,wide?1/objects.length:2);
      return at(x==null?(k-(objects.length-1)/2)*96/objects.length:+x,y==null?3:+y,icon(key),scale,+(angle||0));
    }).join('');
  };
  // Only selected lessons allow replacing one fact in a practice reply.
  // Keep the original line available in the comparison at every setting.
  const numeral=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve'];
  const variation=(config,n)=>{
    const [label,unit,lo,hi,base,slot,kind,pattern]=config;
    const title=s=>s[0].toUpperCase()+s.slice(1),N=numeral[n];
    const positions=Array.from({length:n},(_,i)=>Math.floor(i*7/n));
    const alternate=kind==='freq'?(n===1?'Once':n===2?'Twice':title(N)+' times'):title(N);
    const answer=pattern.replace('*',alternate).replace('#',N);
    const attr={slot,base,n,label,unit,answer};
    const tag=label+' '+n+' '+unit;
    let scene,thumb;
    if(kind==='freq'){
      scene=back.park+at(0,0,calendar('week',positions),1.35);
      thumb=at(180,69,r(7,i=>b(-42+12*i,-6,10,12,positions.includes(i)?warm:cool,2)));
    }else if(kind==='age'){
      scene=back.room+at(-20,1,prop.dog)+at(23,2,sign(n+' yr'),.76);
    }else if(['chair','wave','pen','pear'].includes(kind)){
      scene=picture((kind==='wave'?'room:':kind==='pear'?'desk:':'light:')+kind+'*'+n);
    }else if(kind==='area'){
      scene=back.light+r(12,i=>b(-44+i%6*15,-15+Math.floor(i/6)*16,13,13,i<n?teal:cool,1))+
        caption(write(0,29,'+'+n+' m²',80,ink,14));
    }else if(kind==='page'){
      scene=back.desk+at(0,0,prop.book,1.6)+at(22,16,sign(n+''),.68);
    }else if(kind==='time'){
      scene=back.cool+at(0,0,clock(n),1.42);
      thumb=at(180,69,clock(n),.47)+write(154,74,n,26,ink,14)+write(208,74,'时',26,ink,12);
    }
    if(!thumb)thumb=r(hi,i=>b(139+82*i/hi,63,82/hi-2,11,i<n?teal:cool,1));
    const unitStep=70/(hi-lo),x=145+(n-lo)*unitStep;
    const meter=card(126,41,108,76,cream,cool)+write(180,56,tag,101,ink,12.4)+thumb+
      l(145,98,215,98,cool,5)+l(145,98,x,98,teal,4)+grip(x,98,4,unitStep);
    return {...attr,scene,meter};
  };
  // Dialogue. Both cards are explorable while the response can be moved
  // independently. A mixed pair is announced as two comparison clips.
  const pair=(id,title,left,right,clue,start,reversed,config)=>{
    const items=[left,right],context=items.map(x=>x[0]);
    const modes=['听原句','听接话','分开听'];
    const prompt='点左图换情境，点右图或拖下方黄钮换接话。'+(config?'拖中间黄钮试改「'+context[config[5]]+'」，核对时保留原句。':'点中间找提示。')+'点喇叭听单句，两张卡不一定接得上。'+(config?.[6]==='area'?'格子只表示多出的面积，每格 1 m²。':config?.[6]==='freq'?'高亮的天数表示频率，具体星期仅作示例。':'');
    const controls=[C('情境',context,start[0]),R('切换接话',0,1,start[1],'次'),C('线索',['自己试','看提示词']),C('听读',modes,2)];
    if(config)controls.push(R('试改'+config[0],config[2],config[3],config[4],config[1]));
    mount(id,title,prompt,controls,'核对接话',(scene,pos,h,listen,...rest)=>{
      const show=rest.at(-1),v=config?variation(config,rest[0]):null;
      const reply=pos^reversed,[name,a,expected,question]=items[scene],[other,,source,,response]=items[reply];
      const selected=v&&v.slot===reply,z=selected?v.answer:source;
      const matched=scene===reply,tell=h||show,anchor=tell?cue(a):'',edge=show?(matched?jade:warm):teal;
      const voice=listen===0?strip(a):listen===1?z:strip(a)+' … '+z;
      const channel=i=>{
        const active=i===listen||listen===2;
        return tap(3,i,card(14+227*i,163,104,32,active?mint:paper,active?jade:cool)+
          at(32+227*i,179,active?tool.loud:tool.silent,.47)+write(79+i*227,184,modes[i],69,jade,13));
      };
      const torso=at(180,68,h||show?tool.magnify:tool.pair,.96);
      const bridge=v?v.meter:tap(2,1-h,card(126,41,108,76,h?cream:paper,h?ochre:cool)+torso+
        (tell?caption(words(180,99,anchor||name,99,ink,13)):write(180,103,'找提示词',86,jade,14)));
      const body=tap(0,1-scene,frame(65,78,picture(question),listen!==1,1.02))+
        tap(0,1-scene,b(7,2,346,32,navy,8)+emphasis(180,23,a,329,tell,paper,16))+
        tap(1,1-pos,frame(295,78,selected?v.scene:picture(response),listen!==0,1.02))+
        tap(1,1-pos,card(7,122,346,36,show?!matched?cream:mint:paper,edge)+caption(words(180,140,z,329,ink,15)))+
        bridge+
        (tell?noTouch(l(120,77,126,77,edge,4)+l(234,77,240,77,edge,4)):'')+
        channel(0)+channel(1)+l(145,179,215,179,cool,6)+r(2,i=>pos===i?'':tap(1,i,d(145+70*i,179,12,teal)+d(145+70*i,179,18,'transparent')+t(145+70*i,183,i+1,paper,12)))+
        grip(145+70*pos,179,1,70);
      const recap=listen===2?'':listen===1?'原句 '+strip(a)+'　':'接话 '+z+'　';
      const sim=v?'试改'+v.label+'为 '+v.n+v.unit+'，'+(selected?'正在对读这句。':'点右图可试读 '+v.answer+' '):'';
      return [body,voice,recap+'左图 · '+name+'。右图 · 接话 '+(pos+1)+'。'+modes[listen]+'。'+sim+(h?'原句关注 '+(anchor||name)+'。':'比较两幅图和措辞。'),
        (matched?'回应的话题相符。':'所选接话对应「'+other+'」。')+'原例「'+name+'」'+strip(a)+' → '+expected+' '+clue+(v&&v.base!==v.n?' 当前改动只用于试读。':'')];
    });
  };
  // Put each record into the speech bubble (proposal) or physical note
  // (reported fact). The inspection lens is separate from both decisions.
  const status=['意向或猜测','事实或已确定'];
  const answers=(opts,pick,expected,show)=>{
    const edge=show?(pick===expected?jade:warm):ochre;
    return r(2,i=>{
      const x=91+178*i,chosen=pick===i;
      return tap(2,i,card(x-85,155,170,42,chosen?(show?pick===expected?mint:cream:cream):paper,chosen?edge:cool,chosen?2.3:1)+
        caption(words(x,175,opts[i],159,ink,13.5))+(chosen?d(x,155,3.8,edge):''));
    });
  };
  const statusBand=(index,v,mark,show,focus,svg)=>{
    const x=91+178*index,expected=+mark,col=show?v===expected?jade:warm:focus?ochre:blue;
    const style=v?
      card(-69,-37,138,74,paper,col,focus?2.4:1.6)+
      r(2,i=>b(-64+116*i,-34,12,8,navy,2))+b(49,-23,13,50,'#dfedec',3)+r(4,i=>l(53,-14+i*10,58,-14+i*10,teal,2)):
      shape('M-50 28C-86 30-83-15-59-16Q-52-42-25-30Q-12-43 8-32Q43-44 51-23Q78-23 77 3Q77 29 50 28Z',cream,col,focus?2.4:1.7)+
      d(-42,31,5,cream,col)+d(-53,35,3,cream,col);
    const badge=x+(index?67:-67),picture=at(x,41,style+frame(v?-4:0,v?2:-1,svg,focus,.78));
    return tap(3,index,picture+round(badge,19,11,focus?gold:paper)+t(badge,23,index+1,ink,12))+
      r(2,i=>tap(index,i,tab(x-41+82*i,97,79,i?'已明确':'设想',i===v,13.5)));
  };
  // A reading guide for earlier/later times and target/actual figures.
  // Probing a reference position never edits the archived statements.
  const readingGuide=([kind,from,to,cap],pos,records)=>{
    const elapsed=kind==='clock',min=elapsed?0:1,max=cap;
    const images=elapsed?records.map(row=>picture(row[1])):[];
    let insight='';
    if(elapsed){
      const format=n=>Math.floor(n/60)+':'+String(n%60).padStart(2,'0');
      const step=from+pos;
      insight='两处时刻相差 '+(to-from)+' 分钟。小钟走了 '+pos+' 分钟，现为 '+format(step)+'，'+(step===to?'已对齐第二处。':'到第二处还剩 '+(to-step)+' 分钟。');
    }else{
      const n=cap===60?10:cap===12?4:3,rows=cap/n,dx=88/n,dy=62/rows;
      const tile=(j,limit)=>{
        const x=-44+(j%n+.5)*dx,y=-31+(Math.floor(j/n)+.5)*dy;
        const art=cap===60?b(-dx*.38,-dy*.38,dx*.76,dy*.76,j<limit?teal:cool,1):
          j>=limit?b(-dx*.42,-dy*.42,dx*.84,dy*.84,'none',3,cool,1.6):
          at(0,0,cap===12?tool.hotel:prop.book,.82*Math.min(dx,dy)/43);
        const focus=pos===j+1?b(-dx*.5,-dy*.5,dx,dy,'#ffbd3e55',1,ochre,2):'';
        return at(x,y,art+focus);
      };
      images[0]=back.light+r(cap,j=>tile(j,from));
      images[1]=back.cool+r(cap,j=>tile(j,to));
      insight=kind==='hotel'?'第 '+pos+' 家'+(pos<=from?'在现有的十家内。':'在假设新增的两家内。')+'右图演示两家都开业后的情况。':
        '第 '+pos+' 本'+(pos<=to?'已在实绩中。':pos<=from?'属于目标，实绩还没有达到。':'超出原目标，只是仍有空间。')+'目标与实绩相差 '+(from-to)+' 本。';
    }
    const unit=40/(max-min),y=20+(pos-min)*unit;
    const clockGrip=elapsed?drag(4,at(180,y,b(-15,-15,30,30,teal,6)+at(0,0,clock(Math.floor((from+pos)/60),(from+pos)%60),.55)+d(0,0,20,'transparent')),unit,true):'';
    const rail=l(180,20,180,60,cool,5)+l(180,20,180,y,teal,4)+(clockGrip||grip(180,y,4,unit,true));
    return {rail,images,insight};
  };
  const log=(id,title,left,right,opts,correct,reason,initial,probe)=>{
    const records=[left,right],fields=[C('第一条',status,initial[0]),C('第二条',status,initial[1]),C('摘要',opts,initial[2]),C('聚焦',['第一条线索','第二条线索'])];
    let prompt='点图听原话，分别标出设想或已明确的内容，再选摘要。';
    if(probe){
      const [kind,from,to,cap]=probe;
      if(kind==='clock'){
        fields.push(R('从第一时刻走过',0,cap,0,'分钟',cap===60?15:5));
        prompt+='上下拖动中间的小钟，从第一处时刻走到第二处。';
      }else{
        fields.push(R('对照第',1,cap,to>from?from:to,kind==='hotel'?'家':'本'));
        prompt+='上下拖动中间黄钮逐个核对。'+(kind==='hotel'?'左图为现有，右图假设两家都开业。':
          cap===60?'左为目标，右为实绩。每排十格，六排代表容量。':'左为计划，右为实绩。');
      }
    }
    mount(id,title,prompt,fields,'核对时间和依据',(a,z,pick,focus,...rest)=>{
        const show=rest.at(-1),guide=probe?readingGuide(probe,rest[0],records):null;
        const vals=[a,z],actual=records.map(x=>x[2]),source=records[focus][0],hot=cue(source),col=show?vals[focus]===actual[focus]?jade:warm:navy;
        const body=r(2,i=>statusBand(i,vals[i],actual[i],show,focus===i,guide?guide.images[i]:picture(records[i][1])))+(guide?guide.rail:'')+
          tap(3,1-focus,b(6,115,348,35,col,7)+d(23,132,10,paper)+t(23,136,1+focus,ink,13)+
            emphasis(191,138,source,304,true,paper,15.5))+
          answers(opts,pick,correct,show);
        return [body,source,(guide?guide.insight:'')+'第 '+(focus+1)+' 条，关注 '+hot+'。当前归类为 '+status[a]+'、'+status[z]+'。选中的摘要为 '+opts[pick],
          records.map(([s,,n],i)=>(i+1)+' · '+(cue(s)||strip(s))+' 属于'+status[n]+'。').join('')+
          '原句支持 '+opts[correct]+' '+reason];
      },3);
  };

  // Connect ideas by meaning, independently of their order on the page.
  const relations={
    reason:'原因与选择',result:'原因和结果',contrast:'虽有阻碍',change:'代替',method:'方法',
    add:'补充',focus:'重点',rule:'前提',goal:'目的',syntax:'主从结构',together:'同时',time:'时间',
    extra:'同样',during:'期间',since:'延续',until:'时间边界'
  };
  const relation=(kind,c)=>{
    const run=arrow(-45,0,44,0,c);
    switch(kind){
      case 'change':return at(-29,0,prop.cross,.45)+arrow(-10,0,25,0,c)+at(38,0,prop.ok,.4);
      case 'during':return b(-45,-5,90,10,sky,3)+l(-45,0,45,0,c,3)+d(12,0,6,gold,ink)+l(12,-10,12,10,warm,2.5);
      case 'since':return d(-40,0,6,gold,ink)+l(-33,0,40,0,c,5)+l(40,-8,40,8,ink,2);
      case 'until':return dotLine(-44,0,-5,0,blue)+l(0,-10,0,10,warm,3)+arrow(6,0,44,0,c);
      case 'together':return b(-42,-9,64,7,blue,2)+b(-15,2,58,7,teal,2)+dotLine(-15,-11,-15,11,ink)+dotLine(22,-11,22,11,ink);
      case 'add':case 'extra':return l(-38,0,-16,0,c,3)+at(0,0,prop.plus,.47)+l(16,0,38,0,c,3);
      case 'contrast':return p('M-44 5H-20Q-10 5-10-5H10Q10 5 20 5H41','none',c,3)+arrow(24,5,42,5,c)+draw('M-5 8V-1H5V8',warm,2.7);
      case 'syntax':return draw('M-38-8H0V8H38',c,3)+d(-38,-8,5,blue)+d(38,8,5,orange);
      case 'goal':return dotLine(-43,0,19,0,c)+r(3,i=>d(30,0,11-4*i,i===1?paper:coral));
      case 'focus':return d(-35,0,5,cool,ink)+arrow(-21,0,17,0,c)+at(33,0,prop.star,.51);
      case 'rule':return dotLine(-45,0,-13,0,c)+shape('M0-10L11 0L0 10L-11 0Z',gold)+arrow(12,0,44,0,c);
      case 'method':return l(-43,0,-20,0,c,3)+at(-3,0,prop.pencil,.55)+arrow(13,0,45,0,c);
      case 'reason':return d(-41,0,6,blue)+arrow(-32,0,42,0,c);
      case 'result':return arrow(-44,0,29,0,c)+d(39,0,6,teal,ink);
      default:return run;
    }
  };
  const join=(id,title,clauses,events,label,kind,focuses,opts,correct,expected,why,initial)=>{
    const parallel=kind==='together'||kind==='extra',symbol=parallel?' ∥ ':' → ';
    const prompt='点上下两行听片段，也能选整句连读。拖黄钮交换两端图像，按'+relations[kind]+'关系读图，再选合适的解释。'+(parallel?'两端都可以先介绍。':'图中顺序可能与英语语序不同。');
    const fields=[C('片段',['前半句','后半句']),R('换位',0,1,initial[1],'次'),C('解释',opts,initial[2]),C('听读',['听片段','连起来听'])];
    mount(id,title,prompt,fields,'核对句意',(focus,swap,pick,whole,show)=>{
      const flip=swap^expected,active=focuses[focus],col=show?flip&&!parallel?warm:jade:navy;
      const guide=events.map(x=>x[0]),sentence=clauses.map(strip).join(' ');
      const body=r(2,i=>tap(0,i,b(7,3+27*i,346,25,i===focus?navy:paper,5)+
        d(22,16+27*i,10,i===focus?gold:sky)+(i===focus||whole?at(22,16+27*i,tool.loud,.34):t(22,20+27*i,1+i,ink,12))+emphasis(193,20+27*i,clauses[i],303,show||i===focus,i===focus?paper:ink,15)))+
        r(2,j=>{
          const i=j^flip,[name,scene]=events[i],x=65+230*j,lit=active===2||i===active;
          return tap(1,1-swap,frame(x,93,picture(scene),lit,.86)+card(x-58,129,116,22,lit?cream:paper,lit?ochre:cool)+write(x,145,name,110,ink,13));
        })+
        tap(1,1-swap,card(119,59,122,57,paper,cool)+caption(write(180,79,label,111,ink,14))+at(180,98,relation(kind,col)))+
        l(146,136,214,136,teal,5)+grip(146+68*swap,136,1,68)+answers(opts,pick,correct,show);
      const pair=guide[flip]+symbol+guide[1-flip];
      return [body,whole?sentence:clauses[focus],(whole?'连读。':'原句 '+sentence+'　')+(focus?'后半句':'前半句')+'聚焦 '+(cue(clauses[focus])||strip(clauses[focus]))+'。当前连结为 '+pair+'。所选解释为 '+opts[pick],
        '原话支持 '+guide.join(symbol)+'。'+opts[correct]+' '+why];
    },0,0,3);
  };

  // Situations and responses: each turn has its own illustration.
  pair("english.beijing-three-lower-separate-weather-answers-and-advice","区分英语天气问句后的实况回答和行动提醒",
    ["实况","What's the ~weather~ like?","It's raining.","rain:window","rain:cloud"],["行动","~What should I take~ in this rain?","Take an umbrella.","rain:child","rain:umbrella"],"询问天气要描述实况，问怎么办才给行动建议。",[0,1,0],1);
  pair("english.match-season-questions-to-conditions-or-actions","按季节问句分清要回答天气状况还是人物行动",
    ["冬天的天气","How's the ~weather~ in winter?","It's cold.","winter:tree","winter:cold"],["冬天的活动","What do you ~do~ in winter?","I go skating.","snow:girl","snow:skating"],"in winter 相同，区分 weather 和 do。",[1,0,0],1);
  pair("english.jieli5b-holiday-assign-the-visited-place-and-the-confirmed-food-to-the-same-travel-story","从连续旅行问答分别提取去了哪里和实际尝了什么",
    ["去了哪里","Where did you ~go~?","I went to Chengdu.","map+question","day:@Chengdu"],["尝过什么","What did you ~try~ there?","I tried hotpot.","desk:bowl+question","desk:bowlHot"],"there 沿用前面的地点，第二问要补充当地吃过的食物。",[0,1,0],0);
  pair("english.jieli6a-keep-the-holiday-and-traveller-together-in-a-survey","把英语旅行问答记入对应节日和人物的调查行",
    ["Ava 的记录","~Ava~, where were you at New Year?","New Year · Ava · Leeds","room:girl+@New_Year","day:@Leeds"],["Sam 的记录","~Sam~, where were you at Easter?","Easter · Sam · York","desk:boy+@Easter","park:@York"],"问卷里的节日和被访者要保留在同一行。",[1,0,0],1);
  pair("english.she54-seven-lower-distinct-past-clock","按昨天的时刻用英文问答当时正在做什么",
    ["昨晚八点","~What~ were you doing at eight?","I was drawing.","dusk:#8+child","desk:art"],["昨晚画画的时刻","~When~ were you drawing?","At eight last night.","dusk:art","dusk:#8"],"过去某时正在做什么用 was 或 were 加动词的 ing 形式。when 问时间。",[0,1,0],0);
  pair("english.ljpep-eight-upper-distinct-interview-answer","从英语专题问答的追问辨认答句应提供哪类资料",
    ["频率","~How often~ do you train?","Twice a week.","park:run+loop","twice"],["每次时长","~How long~ is each session?","An hour.","run+watch","hour"],"how often 问频率，how long 在此问持续时间。",[1,0,0],0,["每周次数","次",1,7,2,0,"freq","* a week."]);
  pair("english.fltrp-nine-upper-distinct-stress-focus","根据英语问句在书面回答中标出应突出的新信息",
    ["新信息是人","~Who~ brought the book?","JO brought it.","room:question+book","room:@Jo+boy"],["新信息是物","~What~ did Jo bring?","Jo brought the BOOK.","books:boy+question","desk:boy+book"],"这里用大写标记重读。关注问句中尚待补充的部分。 大写标出要突出的信息，本机语音未必能体现重读。",[0,1,0],0);
  pair("english.pep-three-lower-distinct-expressions","依据英文常用表达表区分问身份与借用物品的句子",
    ["问身份","~Who~ is that?","That's my teacher.","room:teacher+question","books:teacher"],["借物品","~May I~ use your pen?","Sure. Here you are.","desk:pen+ask","desk:palm+pen"],"who 要回答身份，请求许可可以同意并递上物品。",[0,1,0],0);
  pair("english.pep-three-lower-distinct-fair-role","在英文集市角色扮演中用回答倒推提问目的",
    ["反推问价格","~Two yuan~, please.","How much is it?","desk:coin+@2","store+money"],["反推问需求","A ~red bag~, please.","What would you like?","store+redBag","redBag+ask"],"先看答语是钱数还是想要的商品。",[1,0,0],0);
  pair("english.pep-three-upper-see-like","把英语问句中的看见和喜欢分开回答",
    ["眼前所见","What can you ~see~?","I see a dog.","park:eye","park:dog"],["个人喜爱","Which pet do you ~like~?","I like cats.","room:heart","room:cat+heart"],"喜欢的动物无需就在眼前。",[0,1,0],0);
  pair("english.pep-three-upper-seen-liked","区分英语颜色问答中眼前所见和个人所爱",
    ["包的颜色","What colour ~is~ the bag?","It's blue.","room:bag+question","desk:blueBag"],["偏好","What colour ~do you like~?","I like green.","desk:heart+question","green+heart"],"is 说明物品现有颜色，like 询问个人偏好。",[1,0,0],1);
  pair("english.yilin3-return-a-fruit-question-to-the-current-partner","用 What about you 把原问题交回给当前同伴",
    ["喜好","I like pears. ~What about you~?","I like apples.","desk:pear+heart","desk:apple+heart"],["数量","I have two. ~What about you~?","I have three.","desk:pear+pear","pear*3"],"省略问句要接回当前话题。",[1,0,0],1,["数量","个",1,8,3,1,"pear","I have #."]);
  pair("english.beijing-four-upper-ask-for-where-or-one","用英语分清问哪里能找到和请求拿一件",
    ["找东西","~Where~ are the pens?","In the box.","desk:pen+location","desk:box,0,6,1.13+pen,0,-10,.62,55"],["请求拿一支","Can I ~have one~?","Sure. Here you are.","desk:ask+pen","desk:palm+pen"],"先找位置，再区分是否请求交给自己一件。",[0,1,0],1);
  pair("english.jieli4-numbers-keep-the-subject-of-a-follow-up-age-question","问完是谁或是什么后，把年龄追问接回同一个对象",
    ["刚介绍妹妹","How old is ~your sister~?","She's six.","room:girl+@Age","girl+@6"],["刚介绍小狗","How old is ~your dog~?","It's two.","room:dog+@Age","dog+@2"],"追问年龄时，代词要和刚才介绍的对象相符。",[1,0,0],1,["狗的年龄","岁",1,9,2,1,"age","It's #."]);
  pair("english.jieli4-reference-select-a-book-expression-by-its-purpose-in-a-new-situation","从表达汇总按交际目的挑能达成任务的问句或答句",
    ["问路","~Ask the way~ to the park.","How can I get there?","road:parkSign+ask","map+question"],["指路","~Give directions~ to the park.","Turn left here.","road:parkSign+route","road:left"],"说话人是问路者还是指路者，决定句子的作用。",[0,1,0],0);
  pair("english.jieli4-school-ask-a-room-location-and-confirm-the-room-at-the-door","分清询问在哪一层和确认眼前是哪间教室",
    ["先找楼层","~Which floor~ is the lab on?","The second floor.","room:science+stairsUp","flats+@2"],["站在门口确认","~Is this~ the lab?","Yes, it is.","room:door+question","room:science+ok"],"which floor 需要楼层，Is this 用来确认眼前这间。",[1,0,0],0);
  pair("english.pep-four-upper-original-call-city","把天气通话里的答语归回刚问的城市",
    ["三亚打来电话","~Sanya~ here. How's Harbin?","It's cold here in Harbin.","beach:phone+sun","snow:cold+@Harbin"],["哈尔滨打来电话","~Harbin~ here. How's Sanya?","It's warm here in Sanya.","winter:phone+cold","beach:sun+@Sanya"],"先确认问句要了解哪座城市，接电话的人在当地回答。",[0,1,0],1);
  pair("english.pep-four-upper-original-helper-pronoun","按家务问句中的人称选 can 的简答",
    ["询问本人","Can ~you~ sweep the floor?","Yes, I can.","room:ask+broom","room:wave+broom"],["询问另一人","Can ~he~ sweep the floor?","Yes, he can.","room:boy+broom","room:boy+ok"],"第一问中的 you 指答话人，作答时换成 I。",[1,0,0],0);
  pair("english.pep-four-upper-original-whose-number","依据衣物数量选择 Whose 问句和简答",
    ["一件外套","Whose ~coat is~ this?","It's Jo's.","room:coat+question","coat+@Jo"],["一双鞋","Whose ~shoes are~ these?","They're Jo's.","room:shoes+question","shoes+@Jo"],"shoes 用复数，即使物主仍然只有一人。",[0,1,0],0);
  pair("english.pep4-farm-interview-ask-for-count-of-a-named-animal","听到动物名称后追问这一类有多少",
    ["追问鸭子","We keep ~ducks~.","How many ducks?","marsh:duck","marsh:duck+question"],["追问母鸡","We keep ~hens~.","How many hens?","day:hen","day:hen+question"],"how many 后面用刚提到的可数名词复数。",[1,0,0],0);
  pair("english.pep4-reading-farm-follow-a-question-back-to-what-this-refers-to","读连续问句时查清 this 和 your food 各指什么",
    ["指向我的盘子","What's ~this~? Look at my plate.","That's your pie.","desk:pie+question","desk:pie"],["问你自己吃的","What's ~your food~ today?","My lunch is rice.","desk:suit+question","desk:rice"],"指示词和物主词的参照不同。",[0,1,0],0);
  pair("english.ask-and-report-a-stated-symptom-in-a-role-play","在英语就诊角色扮演中询问并记录明确说出的不适",
    ["记录对方原话","What ~hurts~?","My arm hurts.","room:ask+arm","arm"],["记录时间","~When~ did it start?","This morning.","room:ask+clock","day:sun+clock"],"只记对方说出的感受和时间，不据此推断病因。",[1,0,0],0);
  pair("english.beijing-five-lower-ask-about-fame-before-personal-travel-experience","在英语旅行通话中接问景点特色和亲身经历",
    ["景点特色","What's it ~famous for~?","Its blue lake.","lake:question","lake:location"],["亲身经历","~Did you visit~ the lake?","Yes, I went there on Friday.","lake:foot+question","lake:!Fri+ok"],"地方特点和说话人的经历分开回答。",[0,1,0],0);
  pair("english.beijing-five-lower-ask-for-a-job-description-after-hearing-its-name","已知职业名后用英语追问具体做什么",
    ["职业名称","What's her ~job~?","She's a baker.","room:girl+question","desk:baker"],["工作内容","What does she ~do at work~?","She makes bread.","desk:girl+spoon","desk:bread"],"听到职业名称后，可以继续追问日常工作内容。",[1,0,0],1);
  pair("english.distinguish-what-someone-is-like-from-what-they-like","从问句结构区分“人怎么样”和“喜欢什么”",
    ["人物特点","~What's~ he ~like~?","He's kind.","room:boy+ask","park:boy+heart"],["爱好","What ~does~ he ~like~?","He likes swimming.","room:boy+heart","sea:pool"],"be like 问特点，does 加 like 问喜好。",[0,1,0],0);
  pair("english.jieli5a-life-carry-the-question-about-current-action-to-a-new-family-group","电话追问换一组人物时保留“此刻在做什么”",
    ["父亲","What's ~Dad~ doing now?","He's cooking.","room:elder+question","desk:bowlHot+spoon"],["孩子们","What are ~Ben and Jo~ doing?","They're reading.","room:pair+question","books:pair+book"],"切换人物后，仍在问此刻正在进行的动作。",[1,0,0],0);
  pair("english.jieli5a-weekend-answer-a-confirmation-while-adding-one-separate-habit","先就来问作答，再另加不同活动作补充",
    ["先答跑步","Do you ~run~ on Fridays?","Yes. I also swim.","park:!Fri+run","park:run+pool"],["先答游泳","Do you ~swim~ on Fridays?","Yes. I also run.","sea:!Fri+pool","sea:pool+run"],"先回答问题，also 后面再另加一项。",[0,1,0],1);
  pair("english.jieli5b-plans-ask-for-a-missing-destination-on-an-action-card","目的地尚未填写时继续问哪里",
    ["缺目的地","Destination ~blank~.","Where are you going?","desk:map+question","map+location"],["缺时间","Destination: park. Time ~blank~.","When are you going?","park:#12+question","clock+question"],"按活动卡中的空格选疑问词。",[1,0,0],1);
  pair("english.pep5b11-chores-p8","从活动清单拼出完整的周末问答",
    ["周六洗衣","What do you do on ~Saturdays~?","I wash clothes.","room:sat","room:shirt+soap"],["周日扫地","What do you do on ~Sundays~?","I sweep the floor.","room:sunDay","room:broom"],"把星期和家务清单上的动作对应好。",[0,1,0],1);
  pair("english.pep5b11-dialog-p80","从常用表达切换归属问答和行为提醒",
    ["说明物主","~Whose~ ball is it?","It's mine.","day:ball+ask","day:boy+ball"],["接受提醒","~Don't~ play here.","OK, I'll stop.","park:ball+no","park:palm"],"归属问句需要物主，行为提醒需要恰当回应。",[1,0,0],1);
  pair("english.pep5b11-rhythm-p71","从生日和动物主题区分问答所需信息",
    ["生日","When's your ~birthday~?","In May.","desk:cake+calendar","!May+cake"],["动物","What's your favourite ~animal~?","The panda.","park:animalHeart","forest:panda"],"先区分所问类别，再选答语。",[1,0,0],0);
  pair("english.pep5b11-weather-p14","从当天的天气过渡到季节话题",
    ["谈今天","How is it ~today~?","It's windy.","day:window+question","day:wind"],["转到季节","Which ~season~ do you like?","I like spring.","day:heart+question","park:blossoms+heart"],"话题从眼前天气转到喜欢的季节。",[0,1,0],1);
  pair("english.beijing-six-lower-identify-the-item-on-loan-while-another-is-missing","分清英语寻物对话中在找的物品和临时要借的东西",
    ["在找铅笔盒","What did you ~lose~?","My pencil case.","desk:bag+question","case+magnify"],["临时借铅笔","What can I ~lend~ you?","A pencil, please.","desk:palm+question","desk:pencil"],"丢失的整件物品与眼下需要借用的东西可以不同。",[1,0,0],0);
  pair("english.fj6b-trip-p2","追问寒假去了哪里",
    ["追问寒假地点","I travelled last ~winter~.","Where did you go?","winter:train","map+question"],["已知地点","I went to ~Suzhou~.","What did you see there?","day:@Suzhou","day:camera+ask"],"已经给出地点时，可用 there 继续追问见闻。",[0,1,0],1);
  pair("english.fltrp-wusi-six-upper-distinct-ask-have","用英文拥有问句采访同伴并选择相符简答",
    ["用 do 问","~Do~ you have a kite?","Yes, I do.","park:eitherDo","park:wave+@do"],["用 have 问","~Have~ you got a kite?","Yes, I have.","park:eitherHave","park:wave+@have"],"简答要跟随问句的助动词。",[1,0,0],1);
  pair("english.jieli6a-answer-about-a-pair-in-a-busy-picture","从多人场景中找出英语问句点名的两个人",
    ["球场上的两人","What are ~Max and May~ doing?","They're playing ball.","park:pairA","park:pair+ball"],["看台上的两人","What are ~Ben and Liv~ doing?","They're watching.","park:pairB","park:pair+eye"],"先锁定两个名字，再观察他们一起做的事。",[0,1,0],1);
  pair("english.jieli6a-pair-revision-questions-with-the-required-answer-shape","根据英语问句的助动词和所问信息选择答语",
    ["确认读过","~Did~ she read it?","Yes, she did.","books:girl+ask","books:girl+ok"],["补充读物","~What~ did she read?","A story about a whale.","books:book+question","sea:whale+book"],"两问都有 did，但第二问仍需补充内容。",[0,1,0],1);
  pair("english.jieli6a-switch-from-an-any-check-to-a-count","在英语接力问答中，先确认有没有，再追问有多少",
    ["确认有无","~Are there any~ pens?","Yes, there are.","desk:case+ask","desk:pen+ok"],["再问数量","~How many~ pens are there?","Four.","desk:pen+question","pen*4"],"先确认有，再用 how many 要求具体数量。",[1,0,0],0,["笔数","支",2,8,4,1,"pen","*."]);
  pair("english.jieli6b-climate-p13","从天气谈话定位讨论的城市",
    ["雨天记录","It's wet ~in York~. Where?","York.","rain:@York","rain:location+@York"],["干燥记录","It's dry ~in Lima~. Where?","Lima.","desert:@Lima","desert:location+@Lima"],"这里说的是两地当天的天气。",[0,1,0],1);
  pair("english.jieli6b-plan-p20","从假期问答找出同行者",
    ["同行者","~Who~ went with you?","My cousins.","day:camera+ask","day:pair"],["目的地","~Where~ did you go together?","To the coast.","beach:pair+location","beach:camera"],"with you 提醒要找一起去的人。",[1,0,0],0);
  pair("english.she54-six-upper-distinct-club-follow-up","在英语社团咨询中按缺少的信息追问活动内容或名额",
    ["问活动内容","Time: 4 pm. Activity ~unknown~.","What do you do?","desk:#4+question","desk:film+ask"],["问剩余名额","Film club. Places ~unknown~.","Can I still join?","room:film+question","desk:chair+question"],"按缺少的信息选择追问，不重复已知时间或内容。",[0,1,0],1);
  pair("english.fltrp-seven-lower-reading-past-check","从英语过去时问句和否定回答还原谁做了事",
    ["第一轮","Did ~Mo~ win? No, ~Lee~ did.","Lee won.","stage:leeWins","stage:@Lee+medal"],["第二轮","Did ~Lee~ win? No, ~Mo~ did.","Mo won.","stage:moWins","stage:@Mo+medal"],"No 否定刚问的人，did 代替前面已出现的 won。",[1,0,0],1);
  pair("english.fltrp-wusi-seven-lower-distinct-question-topic","按英文博客答复的第一句确定读者问的是哪一项",
    ["博客更新频率","I post ~every Friday~.","How often do you post?","desk:!Fri+mail","loop+calendar"],["博客写作目的","I write ~to help new readers~.","Why do you write?","books:write+child","books:ask+book"],"用答复的第一句反推读者问的是什么。",[0,1,0],0);
  pair("english.pep-seven-lower-distinct-option-reply","用英语选择问句中的备选项构成答语",
    ["主食","~Rice or bread~?","Bread, please.","desk:rice+bread","desk:bread"],["饮料","~Water or juice~?","Water, please.","desk:water+juice","desk:water"],"回答直接落在问题给出的备选项内。",[1,0,0],1);
  pair("english.pep-seven-lower-distinct-season-terms","把小学英语天气和季节词放回不同问句",
    ["天气","What's the ~weather~ like?","It's sunny.","day:ask","day:sun"],["季节","What ~season~ is it?","It's summer.","day:!Month+question","beach:sun+ice"],"晴朗是一种天气，夏季是一个季节。",[0,1,0],1);
  pair("english.pep-seven-upper-distinct-room-contrast","对照两间教室时辨认英语问句需要的回答",
    ["教室名称","~Which room~ is larger?","Room B.","room:plans","room:@B"],["面积相差多少","~How much larger~ is it?","Ten square metres.","room:plans+question","desk:@10m²"],"which 确定对象，how much 在这里要求给出差值。",[1,0,0],0,["面积差","m²",2,12,10,1,"area","* square metres."]);
  pair("english.pep7-clubs-turn-a-missing-joining-detail-into-an-email-question","在英语入社邮件中只追问已知资料没有回答的一项",
    ["已知费用","Fee: £2. Start time ~missing~.","What time do we start?","desk:ticket+@£2","clock+ask"],["已知时间","Starts at 4. Fee ~missing~.","How much does it cost?","desk:ticket+#4","desk:money+ask"],"入社邮件只追问资料中缺少的信息。",[0,1,0],0);
  pair("english.yilin-seven-lower-distinct-home-type","从英语住所问答分清房屋类型和最喜欢的房间",
    ["住宅类型","What ~kind of home~ is it?","A flat.","town+question","flats"],["最喜欢的房间","Which ~room~ do you like best?","My bedroom.","room:home+heart","room:bed"],"住宅类型和房间名称属于不同层次。",[1,0,0],0);
  pair("english.yilin-seven-upper-distinct-be-short-answer","核对英语 be 问句肯定简答的完整结尾",
    ["问一个人","Is ~he~ the guide?","Yes, he is.","day:boy+flag","day:boy+ok"],["问几个人","Are ~they~ the guides?","Yes, they are.","day:friends+flag","day:friends+ok"],"肯定简答句末的 be 动词不能和主语缩写在一起。",[0,1,0],1);
  pair("english.yilin-seven-upper-distinct-possession-question","区分英语问句里问物主、问人和问物品的表达",
    ["物主","~Whose~ is this watch?","It's his.","desk:watch+question","watch+boy"],["人物","~Who~ is that man?","He's my uncle.","room:boy+question","room:elder"],"Whose 追问物主，而 Who 要求辨认人。",[1,0,0],0);
  pair("english.fltrp-eight-upper-distinct-guide-turns","读英文展馆讲解稿时把参观者追问接到相应回答",
    ["年代","~When~ was it made?","Around 1800.","museum+calendar","!1800"],["出土地","~Where~ was it found?","Near the river.","museum+location","lake:stone+location"],"展品讲解中把时间线索与地点线索分开。",[0,1,0],0);
  pair("english.fltrp-eight-upper-distinct-perfect-third","在英语完成时问句和简答中配准第三人称助动词",
    ["第三人称单数","~Has~ she been there?","Yes, she has.","day:girl+ticket","day:girl+ok"],["复数","~Have~ they been there?","Yes, they have.","day:friends+ticket","day:friends+ok"],"现在完成时简答保留 has 或 have，与主语一致。",[1,0,0],0);
  pair("english.kepu8-learner-ask-for-purpose-after-a-method-is-described","听懂或读懂建议后，用英语追问它解决什么问题",
    ["听到建议","Try drawing a ~map~.","What will that help us do?","desk:write+map","desk:compass+ask"],["说明目的后","It helps us ~find our way~.","Which route should we draw?","road:map+route","road:route+question"],"先追问方法能解决什么问题，再讨论如何实施。",[0,1,0],0);
  pair("english.yilin-5u-school-response","在校内短对话里把提醒和回应配成一组",
    ["教室提醒","Please ~close~ the door.","OK. I'll close it.","room:open","room:door"],["询问方位","Where is the ~door~?","It's on your left.","room:door+question","room:left+door"],"Please 引出需要做的事，where 问方位。",[0,1,0],0);
  pair("english.pep8-communicate-ask-for-clarification-before-reading-tone-into-text","用英语先追问短信的含义，再判断对方语气",
    ["先问清","Your text says “~Fine~.”","Do you mean you're OK?","desk:message+@Fine","room:ask+question"],["确认后","I ~meant~ I was happy.","Oh, glad to hear that!","room:happy","room:clap"],"单看 Fine 不足以推断情绪，可以追问，再回应对方说明的意思。",[1,0,0],1);
  pair("english.beijing-three-upper-return-the-greeting-with-too","把 too 放在初次见面时回应伙伴的那一句",
    ["自我介绍","~Hi~, I'm Ken.","Hi, I'm Jo.","room:wave+@Ken","room:girl+@Jo"],["见面回应","Nice to ~meet~ you.","Nice to meet you, too.","room:pair","room:pair+happy"],"too 接在对方已经表达的相同心情后。",[0,1,0],1);
  pair("english.address-the-speaker-in-a-morning-greeting","在早晨问候中称呼对方",
    ["Ben 接话","~Jo~: Morning, Ben!","Good morning, Jo!","day:joFirst","day:boy+@Jo"],["Jo 接话","~Ben~: Morning, Jo!","Good morning, Ben!","day:benFirst","day:girl+@Ben"],"问候中称呼的是对方。",[1,0,0],0);
  pair("english.alternative-question-answer-with-offered-choice","按交际目的区分选择问句与是非问句",
    ["确认要不要","Would you like ~tea~?","Yes, please.","desk:tea+ask","desk:tea+ok"],["二选一","~Tea or milk~?","Milk, please.","desk:tea+milk","desk:milk"],"选择问句要求说出选项。",[0,1,0],0);
  pair("english.late-arrival-repair","对迟到致歉作出回应并确认下一步",
    ["先回应","I'm sorry I'm ~late~.","It's OK. Come in.","room:clock+sorry","room:open+wave"],["接着上课","Which ~page~ are we on?","Page six.","books:book+ask","desk:pages+@6"],"先回应歉意，再给出页码。",[1,0,0],0,["页码","页",1,12,6,1,"page","Page #."]);
  pair("english.she54-six-lower-distinct-modal-choice","按英文环保对话的意图选择能力、许可或建议",
    ["询问能力","What ~can~ we recycle?","We can recycle paper.","day:bin+question","day:paper+bin"],["请求许可","~May~ I use this bin?","Yes, you may.","day:ask+bin","day:ok+bin"],"回答 what 要说出具体物品。May I 请求许可，提建议还可以用 Let's。",[0,1,0],1);
  pair("english.jieli4-reference-choose-a-listed-expression-for-a-warning-or-a-reply","按对话目的从附录选提醒、回应或位置表达",
    ["提醒危险","~Watch out~ for the step!","Thanks. I'll be careful.","road:stairs+watchOut","road:palm"],["询问位置","~Where~ is the step?","By the door.","road:stairs+question","room:door+stairs"],"Watch out 是提醒，where 询问位置。",[1,0,0],1);
  pair("english.beijing-three-lower-change-owner-after-a-no","在接连询问物主的英语对话里把肯定答复配给答话人",
    ["问到 Ana","~Ana~, is this yours?","No, it's not mine.","room:anaFirst","room:girl+cross"],["转问 Bo","No. ~Bo~, is this yours?","Yes, it's mine. I'm Bo.","room:boFirst","room:boy+ok"],"Ana 否认后换了答话人，第二个 mine 指 Bo 的物品。",[0,1,0],0);
  pair("english.beijing-three-upper-tell-an-offer-of-help-from-a-request","从两句带 help 的英语里辨认谁在求助",
    ["接受求助","Can you ~help me~?","Of course. What's wrong?","room:ask+girl","room:wave+question"],["接受帮助","Can ~I help you~?","Yes, please carry this.","room:wave+boy","room:box+palm"],"对照 I 和 you，先找谁来帮忙。",[1,0,0],1);
  pair("english.pep-three-lower-distinct-greeting-pair","为英文故事里的首次见面补上相互认识的回应",
    ["介绍自己","Hello, ~my name~ is Amy.","Hi, I'm Li.","room:@Amy+wave","room:@Li+wave"],["礼貌回话","~Nice to meet you~, Li.","Nice to meet you, too.","room:@Li+happy","room:friends+heart"],"姓名对应自我介绍，too 表达同样的见面感受。",[0,1,0],1);
  pair("english.pep-three-lower-distinct-robot-parts","根据英文机器人故事的缺件信息向合适的伙伴求助",
    ["机器人缺轮子","~Lin~ has the spare wheels.","Lin, can I have a wheel?","desk:@Lin+wheel","desk:wheel+ask"],["机器人缺手臂","~Pat~ has the spare arms.","Pat, may I have an arm?","desk:@Pat+joint","desk:joint+ask"],"先认缺什么，再找有这种零件的伙伴。",[1,0,0],1);
  pair("english.pep-three-lower-distinct-welcome","用简短英文问候为初次见面的同学留出回应机会",
    ["刚见面","I'm Kai. ~And you~?","I'm Jo.","room:@Kai+ask","room:wave+@Jo"],["询问近况","~How are~ you, Jo?","Fine, thanks.","room:ask+@Jo","room:happy"],"And you 接回前面的姓名介绍，how are you 问近况。",[0,1,0],1);
  pair("english.pep-three-lower-reading-ask-before-using","按借用进度选择英语请求、同意或致谢",
    ["同意借出","May I ~borrow~ your pen?","Sure. Here you are.","desk:ask+pen","desk:pen+palm"],["拿到后","Sure. ~Here you are~.","Thank you!","desk:palm+pen","room:happy+heart"],"借用请求、同意递交与致谢发生在不同阶段。",[1,0,0],0);
  pair("english.pep-three-upper-gift","用英语送生日卡并从收卡人的位置致谢",
    ["送卡人","It's my ~birthday~!","Happy birthday!","desk:cake","room:balloons+clap"],["收卡人","Here's a ~card~ for you.","Thanks for the card!","desk:letter+heart","room:happy+mail"],"根据物品从谁手里传给谁确定祝福和致谢的对象。",[0,1,0],1);
  pair("english.pep-three-upper-greeting-invite","分清英语交友短句里的问名和邀玩",
    ["认识朋友","What's your ~name~?","I'm Kim.","room:ask+question","room:@Kim+wave"],["邀请同玩","Shall we ~play~?","Yes, let's play!","park:ball+ask","park:ball+pair"],"问名要说姓名，邀玩要回应能不能参加。",[1,0,0],1);
  pair("english.try-a-manageable-english-turn-and-keep-talking-after-a-slip","开口紧张或说错时用短句试说并接回对话",
    ["先开口","Nervous? Try saying ~hi~.","Hi! Can we talk?","room:nervous+wave","room:talk+wave"],["改正名字","Your name is ~Jay~, right?","Jo, actually. And yours?","room:@Jay+ask","room:@Jo+ask"],"试说一句就能开始，对方听错时先更正再接回话题。",[0,1,0],0);
  pair("english.beijing-four-lower-distinguish-a-check-in-an-apology-and-a-promise-after-a-mistake","分清英文交通故事里问平安、道歉和答应改正的话",
    ["摔倒后","Are you ~OK~?","I'm fine, thanks.","road:ask+bike","road:boy+ok"],["听到道歉","~Sorry~. I'll stop here.","Thanks. Ride carefully.","road:bike+palm","road:bike+watchOut"],"先确认平安，再根据对方承诺回应。",[1,0,0],0);
  pair("english.beijing-four-lower-return-a-compliment-with-too","用 too 把英语称赞回赠给刚说话的同伴",
    ["互赞画作","Your ~drawing~ is lovely.","Yours is lovely, too.","desk:art+star","desk:art+art"],["互赞气色","You look ~great~ today.","You do, too!","room:shirt+star","room:pair+happy"],"too 回赠同一方面的称赞。yours 在这里指对方的画。",[0,1,0],1);
  pair("english.beijing-four-upper-read-repeated-feeling-lines","借英文小诗的重复句式为不同情绪配合适的回应",
    ["安慰","I feel ~sad~, so sad.","I'm here for you.","room:sad","room:pair+heart"],["分享喜悦","I feel ~glad~, so glad.","That's wonderful!","day:happy","day:clap+star"],"重复句式里改变情感词，回应的语气也应改变。",[1,0,0],0);
  pair("english.jieli4-care-pass-a-help-request-on-with-the-correct-person-and-need","向第三人转达求助时说对是谁和需要什么",
    ["转达给向导","~Jo~ needs a map.","Can you get Jo a map?","day:@Jo+location","day:map+@Jo"],["转达给领队","~Ben~ needs a light.","Can you get Ben a light?","dusk:@Ben+question","dusk:deskLamp+@Ben"],"转达时保留原来求助的人和所需物品。",[0,1,0],1);
  pair("english.luke4a-keep-season-and-weather-answers-with-the-right-picture-question","跟随英语看图问答区分季节和天气，读懂省略的追问",
    ["时节","What ~season~ is it?","It's autumn.","park:tree+leaf","desk:autumn"],["追问天气","And the ~weather~?","It's cool and windy.","day:cloud+question","day:wind+scarf"],"省略的追问换了对象，留意 weather。",[0,1,0],0);
  pair("english.pep-four-lower-original-light-reminder","按教室当下的光线理解提示",
    ["看不清","It's too ~dark~ in here.","Let's turn on the light.","night:window","room:deskLamp"],["阳光刺眼","The sun is too ~bright~.","Let's close the blinds.","day:sun+window","room:curtain"],"把光线变化和建议产生的效果联系起来。",[1,0,0],1);
  pair("english.pep4-tomato-conversation-ask-about-an-unanswered-property","根据菜地对话追问尚未说出的特征",
    ["缺大小","They're red. Ask about ~size~.","How big are they?","desk:berries+red","desk:compareSize"],["缺味道","They're big. Ask about ~taste~.","Are they sweet?","desk:berries+compareSize","desk:berries+sweet"],"不重复已知特征，追问还没说明的部分。",[0,1,0],1);
  pair("english.read-a-family-story-and-match-a-supportive-agreement","从家庭故事中的困难和回应选出合适约定",
    ["早起约定","I can't ~wake up~ on time.","I'll call you at seven.","room:sleep+clock","room:phone+#7"],["搬家约定","I can't ~carry~ the box.","We'll lift it together.","room:child+box","room:pair+box"],"约定要能解决对方刚说的困难。",[1,0,0],0,["约定时刻","时",5,9,7,0,"time","I'll call you at #."]);
  pair("english.beijing-five-lower-answer-a-city-opinion-question-with-for-example","用 For example 回应别人对英语城市评价的追问",
    ["城市绿化","How is it ~green~?","For example, it has parks.","day:town+leaf","park:tree+bench"],["出行便利","How is it ~convenient~?","For example, buses run at night.","dusk:town+question","dusk:bus"],"For example 后面要举能支持前面评价的事例。",[0,1,0],0);
  pair("english.jieli5a-festival-choose-a-greeting-that-fits-the-named-celebration","按节日卡名称选择合适的问候语",
    ["新年卡","A ~New Year~ card","Happy New Year!","desk:letter+!Jan","day:balloons+!Jan"],["生日卡","A ~birthday~ card","Happy birthday!","desk:letter+cake","room:cake+balloons"],"核对卡片的场合和相应祝福。",[1,0,0],0);
  pair("english.jieli5a-fruit-use-handover-phrases-after-confirming-the-right-item","确认物品后匹配递交语和收取语",
    ["递还","Yes, ~that's~ my bag.","Here you are.","room:bag+ok","room:rightHand+bag"],["收回","~Here~ you are.","Thanks for finding it.","room:bag+leftHand","room:bag+heart"],"确认物品后由拿着的人递出，拿回的人致谢。",[0,1,0],1);
  pair("english.jieli5b-holiday-correct-a-suggested-activity-with-the-travellers-own-record","先回应对方提出的活动，再补一句本人实际做过的事",
    ["冰场经历","Have you tried ~skating~?","Yes. I skated on the lake.","winter:skating+question","snow:skating"],["雪场经历","Have you tried ~skiing~?","Yes. I skied down a hill.","winter:skiers+question","snow:skiers"],"先回答有无经历，再补充同一项活动。",[1,0,0],1);
  pair("english.suggest-a-snow-day-activity","按雪天情境提议并回应户外活动",
    ["提议玩法","Fresh ~snow~! Shall we play?","Let's build a snowman.","snow:friends+ask","winter:snowman"],["接受分工","Let's build a ~snowman~.","Great! I'll make its head.","snow:snowman+child","winter:snowHead"],"提议时说活动，接受后可以明确下一步做什么。",[0,1,0],0);
  pair("english.beijing-six-lower-build-a-graduation-thank-you-from-a-memory","把英语毕业发言中的回忆接到具体的致谢对象和理由",
    ["谢老师","Ms Wu ~taught me to read~.","Thank you for the lessons.","books:teacher+book","books:book+heart"],["谢同学","Dan ~walked me home~.","Thanks for walking with me.","road:pair+home","road:friends+heart"],"把回忆中的行动与感谢对象相配。",[1,0,0],1);
  pair("english.beijing-six-lower-respond-to-a-request-with-a-delay-and-a-promise","用英语回应暂时不能满足的借用请求并说清何时可以",
    ["正在使用","May I borrow it? ~In use~.","Sorry, I still need it.","desk:boy+write","desk:pen+book"],["说明时间","When will you ~finish~?","At two. It's yours then.","desk:pen+clock","desk:pen+#2"],"婉拒说明当前限制，再给出可借的时间。",[0,1,0],1,["借出时刻","时",1,6,2,1,"time","At #. It's yours then."]);
  pair("english.beijing-six-lower-separate-a-welcome-from-entry-permission","从英语校园接待口语分清欢迎、暂不准入和开放时段",
    ["暂未开放","May I ~enter~? The gate is shut.","Welcome! Please wait.","day:gate+no","day:wait"],["开放时间","When does the gate ~open~?","At nine o'clock.","day:gate+clock","day:#9"],"问能否进入和问几点开放需要不同的答复。",[1,0,0],0,["开放时刻","时",6,11,9,1,"time","At # o'clock."]);
  pair("english.encourage-or-warn","区分给同伴打气和提醒当心",
    ["打气","I'm afraid I'll ~lose~.","You can do it!","park:nervous+medal","park:clap"],["提醒风险","There's a ~hole~ ahead!","Watch your step!","park:hole+watchOut","park:foot+watchOut"],"面对信心不足时鼓励，面对眼前危险时提醒。",[1,0,0],1);
  pair("english.fj6b-care-p9","听清缺课原因再回应",
    ["生病缺课","I was away with a ~cold~.","I hope you're better.","room:tired+bed","room:heart"],["误车缺课","I ~missed the bus~.","Let's check the bus times.","road:run+bus","desk:bus+clock"],"缺课原因决定回应的内容。",[0,1,0],1);
  pair("english.fj6b-help-p14","从跟读邀请识别帮助方式",
    ["先听后读","Please ~repeat after~ me.","You first. I'll echo you.","books:teacher+sound","books:seconds"],["一起读","Please ~read with~ me.","Let's start together.","books:book+friends","books:choir"],"after 有先后次序，with 在此表示一起做。",[1,0,0],0);
  pair("english.fltrp-wusi-six-lower-distinct-clothing-shop","在英语买衣对话里提出换颜色与询价的请求",
    ["换颜色","Would you like another ~colour~?","Do you have it in blue?","desk:coat+colour","desk:blue+question"],["询价","Anything else to ask? ~Price~?","How much is it?","desk:ticket+question","desk:coin+ask"],"换颜色要说明想要的颜色，价格用 how much。",[0,1,0],1);
  pair("english.jieli6a-choose-the-line-that-asks-about-a-friend","在英语关心问答中区分询问、说明感受和致谢",
    ["说明感受","~How~ are you feeling?","A bit tired.","room:girl+ask","room:tired"],["接受好意","Let me ~help~ you.","That's kind of you.","room:wave+box","room:happy+heart"],"感受对应 how，回应帮助时可以表示感谢。",[1,0,0],1);
  pair("english.jieli6b-serve-p32","对店员的选择问句作明确回应",
    ["温度","~Hot or cold~?","Cold, please.","desk:teaHot+ice","desk:ice+cup"],["大小","~Small or large~?","Small, please.","desk:compareSize","desk:cup,0,5,.6"],"从对方刚说的两个选项中明确选一个。",[0,1,0],1);
  pair("english.jieli6b-wish-p53","按告别对象选择合适的赠言",
    ["老师退休","My teacher is ~retiring~.","Enjoy your retirement!","books:teacher+calendar","park:elder+heart"],["同伴搬家","My friend is ~moving~ to Leeds.","Good luck in Leeds!","road:van+@Leeds","day:@Leeds+star"],"把告别对象和对方将要做的事一起考虑。",[1,0,0],1);
  pair("english.she54-six-upper-distinct-follow-up-care","英语同伴对话中先询问情况再回应对方的困难",
    ["先了解","I'm stuck. Can you ~help~?","What's wrong?","desk:child+question","desk:ask"],["具体困难","I lost my ~keys~.","Let's look for them.","room:key+question","room:magnify+key"],"先弄清遇到什么困难，再给出针对性的回应。",[1,0,0],0);
  pair("english.she54-six-upper-distinct-food-legend","用英语介绍传统食物时保留起源故事的传说语气",
    ["传说中的起源","~Legend says~ a poet made it.","A poet may have created it.","desk:letter+write","desk:idea+question"],["菜单上的配料","The menu ~lists~ rice.","It contains rice.","desk:notebook+rice","desk:rice"],"转述起源传说保留不确定性，菜单列出的成分可直接说明。",[0,1,0],1);
  pair("english.first-meeting-name-hobby","初次见面时按回答内容选择英语问句",
    ["反推问姓名","I'm ~Lin~.","What's your name?","room:wave+@Lin","room:ask+identity"],["反推问爱好","I love ~drawing~.","What's your hobby?","desk:heart+art","desk:art+ask"],"按答语提供的姓名或爱好推回问句。",[1,0,0],0);
  pair("english.fltrp-seven-lower-distinct-countryside-choice","读懂英语家乡描写中先比较再肯定的语气",
    ["比较","It's ~smaller than~ your town.","How do they differ in size?","day:flats+town","day:plans+question"],["肯定","~Still~, it's a lovely place.","What do you like about it?","day:town+heart","park:tree+ask"],"smaller than 比较大小，still 引出转折后的积极评价。",[0,1,0],1);
  pair("english.fltrp-seven-lower-distinct-sport-followup","在英文运动访谈中用回应和追问延续对话",
    ["了解项目","I play ~hockey~.","Really? Where do you play?","day:hockey","day:hockeyGoal+location"],["了解训练","I train ~every day~.","Every day? For how long?","day:daily+run","day:hour+ask"],"承接对方刚说的信息，再追问地点或时长。",[1,0,0],1);
  pair("english.fltrp-seven-upper-distinct-soften-request","在英语家庭对话中用缓和语提出具体请求",
    ["请调低音量","I'd like some ~quiet~.","Could you turn it down?","room:loud+ask","room:silent"],["请帮忙","This bag is ~heavy~.","Could you give me a hand?","room:bag+weight","room:bag+palm"],"用 Could you 缓和语气，接上具体动作。",[0,1,0],1);
  pair("english.fltrp-seven-upper-distinct-thankful-for","在英语致谢句中区分帮助者和感谢的缘由",
    ["感谢对象","~Who~ helped you?","My sister, Mei.","books:ask+girl","room:girl+@Mei"],["感谢原因","~What~ did she do?","She found my book.","books:girl+ask","books:magnify+book"],"who 问人物，what did she do 问行为。",[1,0,0],0);
  pair("english.fltrp-wusi-seven-lower-distinct-past-or-now","在英语复习对话中根据追问切换完成时和过去时",
    ["经历","~Have~ you ever visited Xi'an?","Yes, I have.","day:@Xi'an+ticket","day:ok+ticket"],["具体过去时间","~When~ did you go?","I went last May.","day:calendar+question","!May+ticket"],"先概括有无经历，再用过去时说明明确的时间。",[0,1,0],0);
  pair("english.fltrp-wusi-seven-upper-distinct-director-view","区分英文演出报道里导演的意图与演员的体验",
    ["创作意图","~Director~, what was your aim?","I wanted to show hope.","stage:film+ask","stage:idea+heart"],["表演体验","~Actor~, how did you feel?","I felt nervous on stage.","stage:child+ask","stage:nervous"],"aim 问创作目标，feel 问个人感受。",[1,0,0],1);
  pair("english.she54-seven-upper-distinct-clarify-club","在英文社团对话中按需要请求重听或解释",
    ["没听清","I didn't ~hear~ that.","Could you say it again?","room:sound+question","room:loop+talk"],["没听懂","I heard it, but what does it ~mean~?","Could you explain it?","room:book+question","room:talk+idea"],"重听能补声音信息，解释能补意思。",[1,0,0],0);
  pair("english.yilin-seven-upper-distinct-introduce-guest","跟踪英语介绍对话中被介绍的人和回应者",
    ["Lin 回应","~Lin~, meet my friend Jo.","Hi, Jo! I'm Lin.","room:linFirst","room:@Lin+wave"],["Jo 回应","~Jo~, meet my friend Lin.","Hi, Lin! I'm Jo.","room:joNext","room:@Jo+wave"],"先听称呼，回应时向刚被介绍的人打招呼。",[0,1,0],0);
  pair("english.yilin-seven-upper-distinct-some-offer","在英语疑问句中分辨普通询问与主动提供食物的语气",
    ["平时喜好","Do you ~like~ tea?","Yes, I drink it every day.","desk:tea+heart","desk:tea+daily"],["当下接待","~Would you like~ some tea now?","Yes, a cup, please.","desk:tea+palm","desk:tea"],"like 问喜好，would you like 在这里是当场提供饮品。",[1,0,0],1);
  pair("english.fltrp-eight-upper-distinct-bank-function","用英语交际库区分安慰、异议和归纳用语",
    ["安慰","I've had a ~bad day~.","I'm sorry to hear that.","room:sad","room:heart+pair"],["归纳","Could you ~sum up~ our ideas?","In short, we need more time.","desk:idea+idea","desk:clock+plus"],"回应困难可先表示理解。sum up 要求概括。",[0,1,0],1);
  pair("english.follow-up-on-an-omitted-category-without-inventing-an-amount","从对话接话判断补问的类别和仍待查的用量",
    ["先确定种类","We need fruit. What ~kind~?","Apples.","desk:basket+question","desk:apple"],["再问数量","We need apples. What ~next~?","How many do we need?","desk:apple+question","desk:apple*3"],"明确种类后仍缺少数量，不能自行补一个数字。",[1,0,0],0);
  pair("english.pep8-match-a-follow-up-question-to-the-missing-detail","按英语对话中缺少的信息选择追问",
    ["缺地点","We meet at noon. Ask ~where~.","Which room shall we use?","room:#12+ask","room:door+question"],["缺时间","We meet here. Ask ~when~.","What time shall we meet?","room:location+ask","room:clock+question"],"把已知的时间或地点划掉，再追问另一项。",[1,0,0],1);
  pair("english.sflep-eight-upper-respond-to-a-neighbour-with-a-commitment","用 promise to 和 agree to 回应英语邻里对话中的具体请求",
    ["作出承诺","Please ~promise~ to keep it quiet.","I promise to keep it down.","day:loud+no","day:silent+palm"],["同意安排","Do you ~agree~ to share the yard?","I agree to share it.","park:gate+pair","park:pair+ok"],"保留对方请求的具体行动，promise 和 agree 后都可以接 to 加动词原形。",[1,0,0],1);
  pair("english.sh8-appendix-bubble-map-separate-reason-and-effect","在英语气泡图分列中心、动机和效果",
    ["节纸的动机","Our goal was to ~save~ paper.","Why did you start?","desk:paper+leaf","desk:idea+ask"],["节纸的效果","We ~used~ half as much.","What was the result?","desk:paper+pieChart","desk:board+ask"],"goal 说明为什么做，实际用量用于描述结果。",[0,1,0],0);
  pair("english.sh8-imagine-plan-a-nonverbal-bridge-with-a-visible-response-in-a-short-story","给科幻故事设计可观察的交流尝试和对方回应",
    ["交流尝试","We ~flashed~ two lights.","What signal did you send?","night:flash+wave","night:flash+ask"],["对方反应","They ~flashed back~ twice.","How did they respond?","dusk:pair+flash","dusk:ask+flash"],"先区分双方可观察的动作，不能只凭重复的灯光断定对方听懂了。",[0,1,0],1);
  pair("english.yilin-eight-lower-practice-appeal-letter","给英语求助信补齐具体需要和参与办法",
    ["具体需求","What do you ~need~?","We need ten chairs.","room:chair+question","chair*10"],["参与方法","How can I ~join~?","Email our team.","room:class+ask","desk:mail"],"先说清所需资源，再说明他人怎样参加。",[0,1,0],1,["所需数量","把",2,12,10,0,"chair","We need # chairs."]);
  pair("english.bnu-nine-upper-distinguish-prohibition-from-a-warning","听读英文提示时辨认禁止行为与提醒风险的不同用意",
    ["禁止通行","~Do not~ enter.","We must stay outside.","day:gate+no","day:gate+child"],["提醒风险","~Mind~ the step.","Watch where you walk.","day:stairs+watchOut","day:foot+stairs"],"一个明确禁止行为，一个提醒路况风险。",[1,0,0],0);
  pair("english.fl54-nine-tell-a-vote-from-a-request-for-confirmation","区分英语讨论中征求认同与报告表决结果",
    ["征求认同","Do you ~agree~ with the plan?","Yes, I do.","desk:board+ask","room:wave+ok"],["报告结果","How many ~voted~ for it?","Six of us voted for it.","room:class+ask","wave*6"],"自己的意见与全组表决结果要分开。",[1,0,0],1,["支持人数","人",2,9,6,1,"wave","* of us voted for it."]);
  pair("english.fltrp-nine-upper-distinct-certainty-scale","按英语交际用语分清赞成一种可能、暂无法判断和否定",
    ["认为有可能","It's ~possible~, I think.","You think it might be true.","desk:idea+question","desk:idea+ask"],["暂时保留","We ~can't tell yet~.","You need more evidence.","desk:question+wait","desk:magnify+board"],"认为可能和暂缓判断均没有否定这种可能。",[0,1,0],1);
  pair("english.fltrp-nine-upper-distinct-implied-message","读英语人物文字时分开字面说法和言外之意",
    ["字面信息","“It's ~cold~,” says Pia.","She feels cold.","winter:girl+scarf","winter:cold"],["可能的言外之意","She points at the ~open window~.","She may want it closed.","room:girl+openHere","room:shutWindow+question"],"结合手势可推测意图，不能当成明确指令。",[1,0,0],0);
  pair("english.fltrp-nine-upper-distinct-little-amount","读英语短篇注释时核对 little 与 a little 的语气差异",
    ["所剩无几","We have ~little~ time.","Hurry! We're nearly out of time.","desk:late","desk:fast"],["还有一点","We have ~a little~ time.","Good. We can check one line.","desk:timeLeft","desk:write+ok"],"不可数名词前 little 强调少，a little 强调还有一些。",[0,1,0],0);
  pair("english.lujiao-pep-wusi-nine-whole-distinct-legend","用英文讲述古城传说时保留来源和存疑语气",
    ["古城传说","~People say~ a dragon lived here.","According to a local legend…","dusk:dragon+talk","dusk:dragon+letter"],["文献线索","The old map ~shows~ a wall.","The wall is marked on the map.","desk:map+wall","desk:wall+ok"],"保留来源，传说不能直接写成已经证实的事实。",[1,0,0],1);
  pair("english.lujiao-pep-wusi-nine-whole-distinct-refrain","根据英文诗反复出现的路途意象推断语气",
    ["期待归去","The road, the long road ~home~!","The speaker longs for home.","road:home+heart","road:home+ask"],["感到漫长","The road, the road with ~no end~.","The journey seems endless.","road:road","road:loop"],"相同的反复意象还需结合修饰词和语境判断语气。",[0,1,0],1);
  pair("english.sflep-nine-lower-ask-separate-questions-about-role-and-makeup","在英语观演交流中按行当和脸谱含义分别追问",
    ["行当","She plays a ~warrior~.","What type of role is that?","stage:robe+shield","stage:shield+ask"],["脸谱","His face is painted ~red~.","What might red suggest?","stage:mask","stage:mask+ask"],"问角色类型和问颜色含义，要接住不同的细节。",[1,0,0],1);
  pair("english.sh9-appendix-match-sentence-function-to-a-dialogue-slot-and-ending-mark","按对话中要达成的目的选择句型及句末标点",
    ["询问","Ask about the ~start time~.","When does it start?","desk:clock+question","desk:ask+watch"],["告知","~Tell~ us the start time.","It starts at six.","desk:watch+talk","desk:#6"],"直接问句用问号，陈述信息用句号。",[1,0,0],0,["开始时刻","时",1,12,6,1,"time","It starts at #."]);
  pair("english.sh9-ideas-choose-a-statement-question-request-or-exclamation-by-its-english-purpose","按陈述、提问、请求或感叹目的选择英语句式",
    ["请求","~Ask~ me to close the gate.","Please close the gate.","day:gate+ask","day:closedGate"],["感叹","~Express surprise~ at its size.","What a huge gate!","day:gate+eye","day:gate,0,0,1.32+child,-33,11,.6"],"表达目的会改变句式和末尾标点。",[0,1,0],0);
  pair("english.shanghai-wusi-nine-upper-distinct-certainty","把英文民俗介绍改成与证据强度相符的语气",
    ["所见来源","One visitor ~reported~ a dance.","A visitor described the dance.","stage:child+eye","desk:write+robe"],["起源时间","~No date~ is given for its origin.","Its exact date is unclear.","desk:calendar+question","desk:question+watch"],"保留目击者和资料范围，不能补出无依据的年代。",[1,0,0],1);

  // Reported events, commitments and intentions.
  log("english.fltrp-eight-lower-distinct-explorer-result","在英语探索者故事里核对原计划与实际结果",
    ["I ~planned~ to cross the sea.","sea:map+route",0],["We ~reached~ the island on foot.","day:island+foot",1],["The plan and the actual route differ.","We sailed to the island."],0,"plan 是原先打算，on foot 交代实际方式。",[0,1,0,0]);
  log("english.jieli5b-review-separate-dated-past-action-from-tomorrows-plan-and-a-standing-preference","汇总一篇同时含已做、明天计划和长期喜好的日记",
    ["I ~read~ daily. I ~finished~ a story.","books:daily+book",1],["~Tomorrow~ I hope to start a new one.","books:!Next+pages",0],["I completed both stories today.","I finished one story and plan another."],1,"习惯与已经完成的事有事实依据，明天的行动仍是打算。",[1,0,0,0]);
  log("english.sh9-better-me-separate-a-posters-reported-event-from-their-feared-outcome","区分英语求助帖中已发生的事与发帖人担心的未来",
    ["I ~lost~ the notes.","desk:notebook+question",1],["I ~fear~ I may fail.","room:nervous",0],["I have already failed.","The loss is real. Failure is uncertain."],1,"担心未来会发生的事，不能直接写成已发生。",[0,1,1,0]);
  log("english.beijing-three-upper-mark-a-pet-drawing-as-real-or-wished-for","用 I have 和 I want 分开已有宠物与愿望",
    ["I ~have~ a fish.","room:fish",1],["I ~want~ a dog.","room:dog+heart",0],["I own a fish and hope for a dog.","I own both animals."],0,"have 表示已经有，want 表示想要。",[1,0,1,0]);
  log("english.jieli6b-plan-p19","辨别假期计划与已完成的旅行",
    ["I ~plan to visit~ York.","day:map+@York",0],["I ~went~ to Bath last week.","day:ticket+@Bath",1],["Bath is the completed trip.","York is the completed trip."],0,"核对动词形式与 last week。",[0,1,0,0]);
  log("english.recommend-class-monitor-with-a-duty-and-checkable-action","用岗位职责、已做的事和可核对的承诺作竞选说明",
    ["As monitor, I ~kept~ the class log.","desk:notebook+pen",1],["I ~signed up~ for Monday's duty.","desk:!Mon+wave",1],["Monday's duty is already over.","I kept a log and accepted future duty."],1,"承诺已经登记，承诺的行动仍在将来。",[1,0,0,0]);
  log("english.separate-a-gift-plan-from-a-purchase","区分英文礼物故事中的打算与已做的事",
    ["I ~wanted~ to send a toy.","desk:doll+letter",0],["I ~sent~ a book.","desk:book+mail",1],["The toy was sent.","The book was sent."],1,"wanted to 表示原打算，过去式 sent 给出结果。",[0,1,1,0]);
  log("english.check-story-action-against-a-promise","用后来发生的事核对英文故事中的承诺",
    ["I ~promised~ to return the book.","books:book+talk",1],["I ~returned~ it on Monday.","books:!Mon+book",1],["The promise was forgotten.","The promise was kept."],1,"说出承诺和归还都是已发生的动作，要用第二条检验是否兑现。",[1,0,0,0]);
  log("english.follow-an-english-plan-to-keep-give-or-reuse-items","从英语旧物计划读出保留、赠送和改作他用",
    ["I ~plan~ to keep the cap and give away the coat.","room:cap+coat",0],["The old shirt ~could become~ a bag.","desk:shirt+bag",0],["The shirt is already a bag.","The bag is a reuse idea."],1,"保留、赠送和改作他用都处在设想中。",[0,1,1,0]);
  log("english.beijing-four-lower-keep-a-story-animals-current-and-wanted-clubs-apart","从英语动物自述分清已加入和想加入的社团",
    ["I ~joined~ the Flying Club.","sky:plane",1],["I ~want to join~ the Swimming Club.","sea:pool",0],["Flying is my current club.","I have joined both clubs."],0,"动物自述中，已加入和想加入要分栏。",[1,0,1,0]);
  log("english.pep-four-upper-original-change-plan","读出天气对话里最后达成的替代计划",
    ["“~Shall~ we play outside?”","day:ball+ask",0],["“It's wet.” We ~agreed~ to read.","rain:book",1],["Outdoor games were confirmed.","Reading was the final choice."],1,"第一项是提议，第二条才写明双方最后同意的事。",[0,1,1,0]);
  log("english.pep-four-upper-original-extra-task","读出英语服务讨论中新增而未替换的任务",
    ["We ~agreed~ to water the trees.","park:tree+drop",1],["We ~also accepted~ litter duty.","park:bin",1],["The second job replaced the first.","Both jobs are on our list."],1,"also 表示增加，两项都已认领。",[1,0,0,0]);
  log("english.pep4-community-keep-current-place-apart-from-the-next-place-to-visit","区分英文对话中的当前站点和提议去看的地点",
    ["We're ~at the bus stop~.","road:bus+sign",1],["“~Shall we visit~ the park?”","park:ask",0],["We have arrived at the park.","The park is a suggestion."],1,"所在位置和接下来提议去的地点分开。",[0,1,1,0]);
  log("english.pep4-family-distinguish-a-next-day-plan-from-a-finished-story-event","复述漫画结尾时分清已经发生的事和明天的提议",
    ["We ~made~ a cake.","desk:cake",1],["“~Let's~ paint tomorrow.”","desk:brush+colour",0],["We painted and baked yesterday.","The cake is done. Painting is proposed."],1,"made 表已做，Let's 加明天的时间提出后续活动。",[1,0,0,0]);
  log("english.ask-about-planned-chores","按人物问答计划做的家务",
    ["Jo ~plans~ to wash the cups.","desk:cup+soap",0],["I ~hope~ to wash clothes.","room:shirt+soap",0],["I washed the cups for Jo.","Jo plans to do the cups."],1,"先分清人物，再保留尚未实施的动作。",[0,1,1,0]);
  log("english.beijing-five-lower-give-time-and-action-for-tomorrows-checklist","把明天要做的事和时刻配成英语待办清单",
    ["~Plan~: read at nine tomorrow.","desk:book+#9",0],["~Plan~: write at ten.","desk:write+#10",0],["Reading comes before writing on the list.","Writing is set for nine."],0,"待办事项有时刻，仍须区分计划与完成记录。",[1,0,1,0],["clock",540,600,60]);
  log("english.beijing-five-lower-order-first-try-present-effort-and-dream","从英语梦想自述分出初次体验、当前坚持和未来心愿",
    ["I ~started~ at five and ~still practise~.","room:daily+drum",1],["I ~dream~ of leading a band.","stage:team",0],["I already lead the band.","Practice is real. Leading is my dream."],1,"第一条同时含过去的开始与现在的坚持。",[0,1,1,0]);
  log("english.beijing-five-lower-separate-the-givers-hope-from-the-unseen-reaction","读英语送礼故事时分清送礼人的希望和收礼人的实际反应",
    ["I ~hoped~ she'd like the gift.","desk:wrapped+heart",0],["She ~smiled~ and thanked me.","room:happy+talk",1],["I only imagined her smile.","Her smile was an observed response."],1,"希望是送礼人的预期，微笑和致谢是收到礼物后的实际反应。",[1,0,0,0]);
  log("english.jieli5a-festival-separate-a-wish-in-a-letter-from-an-action-in-a-story-scene","把故事中来信的愿望与后来实际做的事分开",
    ["“I ~wish~ I could visit,” Jo wrote.","desk:letter+home",0],["Jo ~came~ in May.","day:wave+!May",1],["The visit happened later.","The letter alone completed the visit."],0,"把来信表达的愿望和五月的行动分开。",[0,1,0,0]);
  log("english.jieli5b-sign-record-the-response-to-a-reminder-without-inventing-follow-through","分别登记回答提醒的话和后来实际做的事",
    ["I ~said~ I'd bring it.","room:talk+book",1],["I ~left~ the book at home.","room:book+home",1],["My reply proves I brought it.","I replied but didn't bring it."],1,"答应带书确实说过，实际行动却不一致。",[1,0,0,0]);
  log("english.jieli5b-visit-plan-link-two-stated-interests-to-spoken-venue-evidence","把两项兴趣和已确认的城市设施配成来访计划",
    ["Town ~has~ a library and an art room.","books:art+book",1],["Jo ~hopes~ to read and paint there.","books:brush+pages",0],["The places exist. The visit is a plan.","Jo has visited both rooms."],0,"设施存在只说明计划有相应条件。",[0,1,0,0]);
  log("english.pep5b11-plan-p27","区分节日中谁打算做哪件事",
    ["Ben ~wants~ to bake for the festival.","desk:bread+cake",0],["Ann ~hopes~ to wrap gifts.","desk:wrapped",0],["Ann already baked for Ben.","Ben plans food. Ann plans gifts."],1,"对照人物和各自打算。",[1,0,0,0]);
  log("english.yilin-5l-family-gift","分开节日礼物的原计划与家人的回答",
    ["I ~planned~ to give Dad a tie.","desk:tie",0],["Dad ~said~, “A book, please.”","room:elder+book",1],["Dad confirmed he had received a tie.","Dad asked for a book."],1,"家人已经作出回答，不能由此推出礼物已经送达。",[0,1,1,0]);
  log("english.yilin-5l-help-or-hinder","对照角色承诺和后来实际发生的事",
    ["“I'll be back at six,” I ~promised~.","room:talk+#6",1],["I ~arrived~ at seven.","dusk:home+#7",1],["I arrived as promised.","I arrived an hour late."],1,"承诺和到达都可以查证，两者时间相差一小时。",[1,0,0,0],["clock",360,420,60]);
  log("english.jieli6a-distinguish-suggestions-from-actions-in-a-class-discussion","分清英语讨论中的多条建议与已经做过的事",
    ["We ~could~ paint the box.","desk:box+brush",0],["We've ~already cleaned~ it.","desk:box+soap",1],["Cleaning is done. Painting is optional.","Both jobs are already done."],0,"could 提建议，already cleaned 说明已经完成。",[0,1,0,0]);
  log("english.jieli6a-identify-the-last-workable-route-after-a-delay","读英语迟到说明时找出原计划受阻后实际采用的方式",
    ["I ~planned~ to take the bus.","road:bus",0],["I missed it and ~cycled~.","road:bike",1],["I caught the planned bus.","Cycling was the actual way to school."],1,"前面的计划受阻，实际采用的方式在后面。",[1,0,0,0]);
  log("english.pep-six-upper-original-reply-outcome","从回信中辨认尝试后的真实结果",
    ["I ~hoped~ the new method would help.","desk:idea+notebook",0],["I ~tried~ it and ~remembered~ more.","desk:book+up",1],["Nobody tried the method.","The reply reports an improvement."],1,"回信中既有尝试，也有尝试后具体的结果。",[0,1,1,0]);
  log("english.she54-six-upper-distinct-reading-plan-log","分清英语阅读计划中的目标和阅读日志中的实际进度",
    ["My ~goal~ is six books.","desk:book*6",0],["My log ~shows four~ finished.","desk:book*4",1],["I exceeded my goal by two.","Two books remain to reach the goal."],1,"用日志中的实绩对照目标，不能把目标当完成数。",[1,0,0,0],["books",6,4,6]);
  log("english.yilin-6l-two-balls","区分取回球的目标和意外收获",
    ["We ~wanted~ our ball back.","park:ball+question",0],["We ~found~ a key instead.","park:key+magnify",1],["The key was an unexpected find.","The key was our original goal."],0,"instead 表示实际发现不同于原目标。",[0,1,0,0]);
  log("english.fltrp-seven-upper-distinct-planting-plan","在英语植树节计划中区分植物价值与本人打算",
    ["Trees ~give~ us shade.","park:tree+child",1],["I ~plan~ to plant one in March.","park:sprout+!Mar",0],["Shade is a benefit. Planting is a plan.","I have already planted a tree."],0,"植物价值是一般信息，本人的具体行动还未完成。",[1,0,1,0]);
  log("english.pep7-clubs-distinguish-stated-activities-from-promoted-benefits","分清社团招募卡列出的活动和宣传里期待的收获",
    ["Our club ~meets~ on Fridays.","room:!Fri+friends",1],["We ~hope~ you'll grow in confidence.","stage:wave+star",0],["Confidence is guaranteed.","The meeting time is fixed."],1,"招募卡的固定安排和期待收益不同。",[0,1,1,0]);
  log("english.sflep-seven-lower-sort-a-profile-into-challenge-support-and-achievement","从英文人物海报分出挑战、成功助力和已经取得的成绩",
    ["I ~trained~ with Jo after failing.","park:pair+run",1],["I finally ~won~ a place.","stage:medal",1],["I only hoped for a place.","The place was earned after help."],1,"按挑战、同伴支持和已获结果读海报。",[1,0,0,0]);
  log("english.she54-seven-lower-distinct-animal-plan","在英文野生动物对话中分辨眼前困难和下一步打算",
    ["This bird ~cannot fly~.","park:bird+cross",1],["We ~plan~ to tell the park staff.","park:phone+teacher",0],["The park staff have already arrived.","The call is still a plan."],1,"现状有观察依据，打算联系不表示对方已到。",[0,1,1,0]);
  log("english.tell-an-english-menu-suggestion-from-the-dish-the-customer-accepts","用英文对话区分提议、备选和已经同意的菜品",
    ["“~Maybe~ apples? Or cake?”","desk:apple+cake",0],["We ~agreed~ on tea.","desk:tea",1],["Cake was the final agreement.","Tea was agreed on."],1,"最初两个候选均未获明确确认。",[1,0,0,0]);
  log("english.fltrp-eight-lower-distinct-plan-results","核查英语公益故事中的目标、现有能力和最终筹集量",
    ["Our ~target~ is fifty books.","desk:book",0],["We can hold sixty. We ~collected 42~.","desk:book",1],["Sixty books were collected.","We collected eight fewer than planned."],1,"容量、目标、已经募集的数量各不相同。",[0,1,1,0],["books",50,42,60]);
  log("english.fltrp-eight-lower-distinct-service-fallback","为英语助人日计划中的具体困难选择备选安排",
    ["The field ~is flooded~.","rain:fieldFlood",1],["We ~could~ move the event inside.","room:ball",0],["The event already took place indoors.","Moving indoors is a backup idea."],1,"场地情况已知，备选方案仍在讨论。",[1,0,0,0]);
  log("english.fltrp-eight-upper-distinct-carriage-start","从英文车厢叙事中锁定原先期待与第一次打断",
    ["I ~hoped~ to read on the train.","room:train+book",0],["A call ~interrupted~ me first.","desk:phone+sound",1],["The call was the goal of the trip.","The call broke into the plan."],1,"辨认计划和第一次出现的打断。",[0,1,1,0]);
  log("english.fltrp-eight-upper-distinct-character-gift","从英文书评中区分角色希望得到和已经表现出的品质",
    ["The hero ~wanted~ to be brave.","stage:shield+heart",0],["He ~helped~ a frightened child.","park:child+nervous",1],["He never helped anyone.","He showed kindness in action."],1,"愿望不能代替品质证据，评价要联系实际行动。",[1,0,0,0]);
  log("english.job-now-versus-dream","区分英语对话中的当前活动与职业愿望",
    ["I'm ~drawing~ a house now.","desk:paper+home",1],["I ~dream~ of being an architect.","desk:flats+ruler",0],["Drawing is current. The job is a dream.","I work as an architect now."],0,"现在进行时描述眼前动作，dream of 引出愿望。",[0,1,0,0]);
  log("english.kepu8-lower-separate-future-predictions-from-history","区分英语通信短文中的历史事实与未来预测",
    ["People ~used~ letters in the past.","desk:letter",1],["Future devices ~may change~ again.","desk:laptop+question",0],["The future has already happened.","The change is a prediction."],1,"used 是过去的事实，may 为预测留有余地。",[1,0,0,0]);
  log("english.kepu8-money-separate-accepted-intended-and-recorded-payment","区分店家接受、顾客打算和已经记账的支付方式",
    ["Cards accepted. I ~intend~ to pay by card.","desk:cardPay",0],["Receipt: ~cash paid~.","desk:cashPay",1],["Card acceptance proves I used a card.","The receipt confirms cash."],1,"第一条待判定的是个人意向。店铺接受卡不等于本次刷卡。",[0,1,1,0]);
  log("english.pep8-communicate-keep-an-invitation-offer-conditional-until-accepted","区分邀请函提出的有条件安排与已确认的承诺",
    ["We ~might~ meet if it stays dry.","day:pair+question",0],["Ann has ~confirmed~ her indoor talk.","room:microphone+ok",1],["The outdoor meeting is certain.","Ann's talk is confirmed."],1,"if 保留前提，明确确认的讲座另列。",[1,0,0,0]);
  log("english.pep8-distinguish-an-interrupted-intention-from-a-completed-action","辨认英语故事中被打断的打算",
    ["I ~meant to~ read.","desk:book",0],["The phone ~rang~ as I sat down.","desk:phone+sound",1],["The story says I finished the book.","A call interrupted my intention."],1,"打算阅读与读完整本书不能混为一谈。",[0,1,1,0]);
  log("english.personal-plan-trace-needed-precondition-and-contingency","用英语计划表串起目标、前置任务和备用方案",
    ["Before the walk, we ~plan~ to get a map.","desk:map+foot",0],["If it rains, we ~may~ take a bus.","rain:bus",0],["The bus trip is already complete.","The map comes first in the plan."],1,"准备事项和有条件的备选安排都没有实施记录。",[1,0,0,0]);
  log("english.plan-review-separate-action-completion-from-outcome","英语计划复盘区分做了什么和达到什么",
    ["I ~trained~ for six weeks.","park:run+@6w",1],["I ~finished~ the race.","park:flag+run",1],["I only planned to train.","Training was the action. Finishing was the result."],1,"复盘时把已经做过的事和达到的结果分开。",[0,1,1,0]);
  log("english.renai8l-separate-discussion-suggestions-from-roles-accepted-in-a-class-programme","从班会英语对话找出已经认领的工作和仍在提议的做法",
    ["Jo ~took charge~ of the poster.","room:board+wave",1],["“~How about~ a book table?”","desk:book+ask",0],["Someone has accepted both jobs.","Jo has a job. The table is a suggestion."],1,"认领任务有明确负责人，建议还需要确认。",[1,0,0,0]);
  log("english.sh8-appendix-past-future-passives-keep-independent-dates","分别保留已完成和计划中的英语被动动作",
    ["The books ~were sorted~.","desk:pages+book",1],["They ~may be delivered~ tomorrow.","road:van+box",0],["Sorting is done. Delivery is possible.","The books arrived yesterday."],0,"保留被动语态中不同的时间与确定程度。",[0,1,0,0]);
  log("english.sh8-help-separate-a-volunteers-recorded-action-from-a-promise-to-return","按英语志愿记录区分已完成的帮助和计划继续的动作",
    ["We ~watered~ five trees.","day:tree*5",1],["We ~hope~ to return next week.","desk:!Next+loop",0],["Five trees were watered.","Next week's visit is finished."],0,"记录中的已帮助对象和下一次计划不合并。",[1,0,1,0]);
  log("english.sh8-learn-by-doing-keep-an-opportunity-separate-from-the-skill-someone-actually-acquired","分开表达获得一次英语机会和实际学会的技能",
    ["I ~got~ a place in the art class.","room:art+ok",1],["I ~learned~ to mix colours.","desk:colour+brush",1],["The second line shows a skill.","The invitation alone proves mastery."],0,"获得上课机会和真正学会某个技能是两件事。",[0,1,0,0]);
  log("english.yilin-eight-lower-blog-reference","从英文旅行日志分清上次所见和下次计划",
    ["~Last time~ we saw the old town.","day:town",1],["~Next time~ we hope to sail.","sea:sail",0],["We sailed on the last trip.","Sailing is for a future visit."],1,"切换时间标记后要同步更新活动。",[1,0,0,0]);
  log("english.yilin-eight-lower-practice-progress-words","读英语环境治理报道时区分已见进展和剩余任务",
    ["The river ~is cleaner~ now.","lake:drop",1],["We ~aim~ to restore more riverbanks.","lake:sprout",0],["Cleaner water is progress already seen.","All restoration work is finished."],0,"已有改善不代表剩余工作完成。",[0,1,0,0]);
  log("english.yilin-eight-upper-distinct-blog-fix","读英语手作博客时区分原想法和事后补救",
    ["I ~wanted~ a plain box.","desk:box",0],["I ~painted~ over a stain.","desk:stain+brush",1],["A painted surface was always the plan.","Painting was the later repair."],1,"分开原来的设计和后来补救的动作。",[1,0,0,0]);
  log("english.yilin-eight-upper-distinct-young-creator","在英文创意人物故事中追踪好奇心、尝试与成果",
    ["Curious, she ~tested~ her idea.","desk:idea+tool",1],["Her lamp ~worked~.","desk:lamp+shine",1],["She stopped at wondering.","She tried it and got a result."],1,"好奇引出尝试，灯亮是可观察到的结果。",[0,1,1,0]);
  log("english.fltrp-wusi-nine-distinct-plan-vs-hope","在英语交流邮件里区分已定交通安排和寄宿期待",
    ["My ticket ~is booked~.","desk:ticket+ok",1],["I ~hope~ to meet my host family soon.","room:family",0],["Travel is booked. Meeting is expected.","I have already met the host family."],0,"已确认的车票不能证明期待中的见面已经发生。",[1,0,1,0]);
  log("english.fltrp-wusi-nine-distinct-travel-now-next","把英文旅游行业资料整理为现在和未来两列",
    ["The city ~has~ ten hotels.","day:hotel*10",1],["Two more ~may open~ next year.","day:hotel+hotel",0],["Ten now, possibly twelve later.","Twelve are open now."],0,"将现在数量与未来预测分栏。",[0,1,0,0],["hotel",10,12,12]);
  log("english.lujiao-pep-wusi-nine-whole-distinct-pathways","在英文毕业计划中分开已有经历和未来打算",
    ["I ~edited~ our school paper.","desk:paper+pen",1],["I ~plan~ to study design after graduation.","desk:art+ruler",0],["My design course is complete.","Editing is past experience."],1,"过去经历和毕业去向用不同时间标记。",[1,0,0,0]);
  log("english.sh9-twain-order-a-surprise-ending-and-separate-the-initial-result-from-the-final-discovery","从模拟英语叙事依次找预期、当场结果和事后发现",
    ["We ~expected~ rain.","rain:cloud",0],["It was ~sunny~. Later we found a wet path.","day:rainPath",1],["Sun was observed. Rain was expected.","We watched it rain throughout the trip."],0,"现场天气和后来发现的湿路面是两条观察记录。",[0,1,0,0]);
  log("english.shanghai-wusi-nine-upper-distinct-deadline","从英文戏剧时间对白分清约定期限和实际出发时刻",
    ["We ~agreed~ to leave by six.","room:talk+#6",1],["We ~left~ at 6:15.","dusk:#6.15+foot",1],["We left fifteen minutes late.","We left fifteen minutes early."],0,"by six 表示六点或更早，实际出发晚了十五分钟。",[1,0,1,0],["clock",360,375,15]);

  // Endpoint pictures are in semantic order, not necessarily clause order.
  join("english.ask-why-and-answer-with-a-stated-reason","用 Why 询问并用 Because 回答给定的原因",
    ["~Why~ did you borrow it?","~Because~ it's interesting."],[["书有趣","desk:book+heart"],["借书","books:palm+book"]],"Why","reason",[1,0],["The second line gives a reason.","The second line names a time."],0,1,"Why 请求解释，Because 引出理由。",[0,0,1]);
  join("english.sflep-seven-lower-link-a-difficulty-and-an-unexpected-outcome-with-although","用 although 或 though 串起英语工程故事中遇到的困难和仍做到的事",
    ["~Although~ the bridge was long,","they ~finished~ it on time."],[["桥很长","day:bridge+length"],["仍完成","day:bridge+ok"]],"although","contrast",[0,1],["They succeeded despite the challenge.","They gave up because it was long."],0,1,"让步从句先说困难，主句保留实际成果。",[0,1,1]);
  join("english.sh9-leisure-repair-a-concession-with-although-or-though-without-a-second-but","用 although 或 though 修改让步句并去掉重复连词",
    ["~Though~ it rained,","we went out."],[["下雨","rain:cloud"],["仍然出门","rain:umbrella+foot"]],"though","contrast",[0,1],["No extra but is needed.","We must insert but before we."],0,1,"用 though 连接这两个分句后，不再重复添加 but。",[0,1,1]);
  join("english.pep-five-upper-original-feeling-because","用 because 把心情和原因记在一起",
    ["I was happy","~because~ I found my cat."],[["找到猫","room:magnify+cat"],["开心","room:happy"]],"because","reason",[1,0],["Happiness made the cat appear.","Finding the cat made me happy."],1,1,"保留情绪与触发原因的联系。",[0,0,1]);
  join("english.fltrp-wusi-seven-lower-distinct-instead-replace","根据英语 instead 与 instead of 区分实际选择和被替换项",
    ["I didn't take the bus.","I walked ~instead~."],[["放弃乘车","road:bus"],["实际步行","road:foot"]],"instead","change",[0,1],["I rode the bus instead of walking.","Walking was my actual choice."],1,0,"instead 表示改选。也可写 I walked instead of taking the bus.",[0,0,1]);
  join("english.fltrp-wusi-seven-upper-distinct-result-phrase","辨认英语说明中 as a result 所引出的结果",
    ["The road froze.","~As a result~, buses stopped."],[["道路结冰","road:ice"],["公交停运","road:bus+no"]],"as a result","result",[0,1],["The second fact was a result.","The buses caused the road to freeze."],0,1,"先找结果标记，再追溯前因。",[0,0,1]);
  join("english.pep-seven-lower-distinct-instead-slot","用英语词条 instead of 追踪被替换的选择",
    ["I drank tea","~instead of~ coffee."],[["未选咖啡","desk:coffee"],["实际喝茶","desk:tea"]],"instead of","change",[1,0],["I chose coffee.","I chose tea."],1,1,"instead of 后是被替代的选项，实际选择在前面。",[0,0,0]);
  join("english.school-journey-reason","用 because 说明选择上学方式的理由",
    ["I walk to school","~because~ it is near my house."],[["学校近","day:home+school"],["步行上学","road:foot+school"]],"because","reason",[1,0],["Distance explains my choice.","Walking moved my school closer."],0,0,"学校近是选择步行的理由。",[0,0,1]);
  join("english.sflep-seven-upper-join-a-habit-to-a-time-or-a-reason","合写英语习惯句时用 when 标明时机、用 because 解释理由",
    ["~When~ I feel sleepy,","I rest ~because~ I need a break."],[["感到困倦","room:tired"],["早点休息","room:bed"]],"when","time",[0,1],["When gives the reason for needing rest.","When sets the occasion."],1,0,"when 标出什么时候，because 进一步解释为什么。",[0,0,0]);
  join("english.sflep-seven-upper-keep-result-and-contrast-when-joining-sports-notes","改写英语赛场短句时用 so 串起结果、用 but 保留反差",
    ["It rained,","~so~ we played the next day."],[["下雨","rain:ball"],["比赛延期","day:!Next+ball"]],"so","result",[0,1],["But always signals a result.","The next-day game was a result."],1,0,"so 引出后果。换成 but 要有反差线索。",[0,1,1]);
  join("english.while-link-two-simultaneous-actions-in-a-scene","用 while 把同一场景里同时进行的两件事连成一句",
    ["I read a book","~while~ Jo drew a picture."],[["第一人读","books:book"],["第二人画","desk:art"]],"while","together",[0,1],["The two activities overlapped.","Jo finished before I began."],0,0,"按人物出场顺序填两端，双线表示同时发生，不能推出起止时间完全一致。",[0,1,0]);
  join("english.yilin-seven-upper-distinct-foreign-school-reply","用英语校园回信中的对照词判断双方共有活动",
    ["I swim after class.","Ben swims ~too~, but not on Fridays."],[["甲游泳","sea:pool"],["乙也游泳","sea:pool+noFri"]],"too","extra",[0,1],["Neither of us swims.","Both of us swim."],1,1,"按出场顺序比较两人，too 标出共有活动，but 后面只限制 Ben 的时间。",[0,0,1]);
  join("english.bnu8l-read-until-as-the-boundary-of-continuing-or-not-yet-started-action","读 until 两侧的肯定与否定，分清截止和开始",
    ["I did ~not~ start","~until~ six."],[["到六点","room:#6"],["开始工作","desk:write"]],"not until","until",[1,2],["Six marks the end of my work.","Six marks the start."],1,1,"not start until 表示到六点才开始，注意否定的范围。",[0,0,1]);
  join("english.fltrp-eight-lower-distinct-because-form","按英语原因成分选择 because 或 because of",
    ["We stayed home","~because of~ the heavy rain."],[["大雨","rain:cloud"],["待在家","room:home"]],"because of","reason",[1,0],["A noun phrase follows because of.","A full clause must follow because of."],0,1,"the heavy rain 是名词短语。because 后可以接 it rained heavily。",[0,1,1]);
  join("english.fltrp-eight-upper-distinct-concession-result","在英文探究故事里保留 even though 引出的让步",
    ["~Even though~ our first test failed,","we tried again."],[["第一次失败","desk:idea+cross"],["继续测试","desk:idea+loop"]],"even though","contrast",[0,1],["We continued despite failure.","We never tried again."],0,1,"保留让步关系，不能把首次失败直接改成放弃。",[0,0,1]);
  join("english.fltrp-wusi-eight-upper-distinct-by-while","在英语说明中分清 by 引出的方法和 while 表示的同步活动",
    ["I remember the route ~by~ drawing it","~while~ I walk."],[["画草图","desk:write+map"],["记住路线","road:route+foot"]],"by","method",[2,1],["Drawing is the method.","While introduces the method."],0,0,"by 引出方法，while 后说明同时发生的动作。",[0,0,0]);
  join("english.interpret-overlap-without-claiming-matched-starts-and-ends","从 while 判断活动重叠及能确定的时刻",
    ["~While~ I was reading at eight,","the phone rang."],[["八点阅读","desk:#8+book"],["电话响","room:phone+sound"]],"while","during",[0,1],["Reading must have lasted exactly an hour.","The call came during reading."],1,0,"图左边是背景，右边是期间的事件。不能由 while 算出总时长。",[0,0,1]);
  join("english.kepu8-learner-read-not-until-and-as-soon-as-on-the-same-time-line","沿时间轴区分 not until 的边界和 as soon as 的触发动作",
    ["We waited ~until~ the bus came.","We got on ~as soon as~ it stopped."],[["车到","road:bus"],["立即上车","road:bus+stairs"]],"as soon as","until",[0,1],["Stopping triggered boarding.","We got on before the bus stopped."],0,0,"until 是等待的边界，as soon as 强调后续动作紧跟触发条件。",[0,0,0]);
  join("english.kepu8-lower-explain-culture-choice","用 because 明确文化活动选择的原因",
    ["I joined the festival","~because~ I love opera."],[["喜欢戏曲","stage:mask+heart"],["参加活动","stage:child+flag"]],"because","reason",[1,0],["I joined before I had any interest.","My interest was the reason."],1,0,"理由应与选择活动的本人兴趣相连。",[0,0,1]);
  join("english.kepu8-lower-find-signals-of-an-added-benefit","跟踪英文网课经历中连接词引出的新增收获",
    ["I learned to draw online.","I ~also~ learned to share my work."],[["学会画图","desk:laptop+art"],["又学会分享","desk:mail+art"]],"also","add",[0,1],["Sharing was an added skill.","Sharing replaced drawing."],0,1,"按叙述先后登记两种技能，also 表示新增。",[0,0,0]);
  join("english.kepu8-lower-instead-of-alternative","还原 instead of 前后的实际选择",
    ["I took the bus","~instead of~ a taxi."],[["未选打车","road:taxi"],["实际乘车","road:bus"]],"instead of","change",[1,0],["The bus was the actual choice.","The taxi was my actual choice."],0,0,"先圈出 instead of 后被替换的出租车，再读主句。",[0,1,1]);
  join("english.kepu8-lower-single-contrast-connector","检查 although 从句与主句的连接",
    ["~Although~ it was hard,","we kept going."],[["已有困难","day:mountain"],["仍然继续","day:foot+route"]],"although","contrast",[0,1],["Use although and but together here.","The second clause needs no extra but."],1,0,"第一部分已经标明让步，主句直接接上即可。",[0,0,0]);
  join("english.reason-result-connector","按原因和结果所在位置选择连接手段",
    ["It was cold,","~so~ I shut the window."],[["太冷","winter:cold"],["关窗","room:shutWindow"]],"so","result",[0,1],["The cold led to closing the window.","Closing the window caused the cold."],0,1,"遵循原句中原因先、结果后的顺序。",[0,1,1]);
  join("english.renai8l-preserve-the-secondary-reason-after-a-not-just-about-contrast","用 not just ... more about 保留次要动机与强调点",
    ["It was ~not just~ about winning.","It was ~more about~ friendship."],[["也想赢","stage:trophy"],["更重友谊","day:friends+heart"]],"not just","focus",[0,1],["Friendship was emphasised.","Winning was the only aim."],0,0,"not just 保留次要动机，more about 指出重点。",[0,0,0]);
  join("english.sflep-eight-upper-mark-start-and-end-with-since-and-until","用 since 和 until 的时间从句说明工作从何时开始和持续到何时",
    ["I have worked here","~since~ last September."],[["去年九月","desk:!Sep"],["现在仍工作","desk:case+notebook"]],"since","since",[1,0],["September was the starting point.","September was the finishing point."],0,1,"since 在这里引出起点，until 可用于说明持续到何时。",[0,0,1]);
  join("english.she54-eight-upper-distinct-although-advice","读懂 although 表示的保留意见并据此提出选择建议",
    ["~Although~ the museum is far away,","it's worth a visit."],[["路远","day:route+museum"],["仍值得去","day:museum+heart"]],"although","contrast",[0,1],["The speaker rules out visiting.","Distance is a drawback, not a rejection."],1,1,"保留意见在从句，主句给出的建议依然是值得一去。",[0,1,1]);
  join("english.she54-eight-upper-distinct-condition-chain","用 if 和 unless 保留条件方向并接续英文未来句链",
    ["~If~ it rains,","we'll play inside."],[["下雨","rain:cloud"],["改在室内","room:ball"]],"if","rule",[0,1],["Rain is a condition.","Rain has already started."],0,0,"if 只设条件。改为 unless 时要核对否定范围。",[0,1,1]);
  join("english.yilin-eight-lower-practice-since-then","根据英语邻里采访中的 since then 找到持续状态的起点",
    ["We moved here in May.","We have lived here ~since then~."],[["搬家","road:van+!May"],["持续居住","day:home"]],"since then","since",[0,1],["Then means next May.","Then refers to the move in May."],1,0,"追溯 then 指向的已知事件，再找状态的延续范围。",[0,1,1]);
  join("english.yilin-eight-upper-distinct-as-result","在英语说明文里用 as a result 定位后果",
    ["More sunlight reached the panel.","~As a result~, it warmed up."],[["阳光增加","day:panel+shine"],["升温","desk:panel+heat"]],"as a result","result",[0,1],["Warming is the reported consequence.","Warming caused the extra sunlight."],0,0,"结果标志之后的现象是要找的后果。",[0,0,1]);
  join("english.yilin-eight-upper-distinct-time-relation","借英文词表区分 since 引出时间与解释理由的语境",
    ["I have attended meetings","~since~ I joined last year."],[["去年入社","desk:pen+pass"],["一直参与","room:friends+calendar"]],"since","since",[1,0],["Since explains why I like meetings.","Since marks the starting time."],1,1,"这里 since 从句给出持续状态的起点。",[0,0,1]);
  join("english.compare-an-english-condition-with-a-stated-reason","用 if 和 because 区分行动条件与已有原因",
    ["~If~ I have time,","I will help."],[["有空","desk:wait+ok"],["就来帮忙","room:pair+box"]],"if","rule",[0,1],["The sentence confirms I have time now.","The offer depends on having time."],1,0,"if 引出待满足的条件，because 才会把后文作为已有理由。",[0,0,0]);
  join("english.distinguish-intended-purpose-from-observed-result-in-english","用 so that、so 或 such…that 区分目的与观察结果",
    ["I sat in front","~so that~ I could hear."],[["坐在前排","room:frontDesk"],["为了听清","room:ear"]],"so that","goal",[0,1],["The sentence proves I heard every word.","Hearing better was my purpose."],1,1,"目的不保证达成，需与后文的实际观察分开。",[0,0,1]);
  join("english.fltrp-nine-upper-distinct-clause-role","从英语从句功能辨别一次事件发生的时间和原因",
    ["~When~ the bell rang,","we left."],[["铃响","room:bell"],["离开","day:foot+open"]],"when","time",[0,1],["It states the only reason we left.","The first clause tells when."],1,1,"时间相邻不能单独证明唯一原因。",[0,0,0]);
  join("english.fltrp-nine-upper-distinct-contrast-focus","借 not ... but ... 核对英语说话者真正强调的事项",
    ["The issue is ~not~ money","~but~ time."],[["排除费用","desk:money"],["强调时间","desk:hour"]],"not … but","focus",[0,1],["Time is the real issue.","Money is the only issue."],0,1,"先排除 not 后的内容，再找 but 后的强调项。",[0,0,1]);
  join("english.fltrp-wusi-nine-distinct-cause-as","依据英语传记上下文判断 as 和 since 是否说明原因",
    ["~As~ she wanted to paint,","she joined the course."],[["想学画画","room:brush+heart"],["参加课程","room:board+art"]],"as","reason",[0,1],["As gives an exact date.","As introduces a reason."],1,0,"愿望解释报名动机，这里的 as 相当于 because。",[0,1,1]);
  join("english.fltrp-wusi-nine-distinct-old-new-water","在英文水利传承叙述中辨别技术补充与完全替代",
    ["The village kept its canals.","It ~also~ uses new tools."],[["原有水渠","day:canal"],["补充新技术","day:tool+idea"]],"also","add",[0,1],["The old system has disappeared.","New tools supplement the canals."],1,1,"kept 与 also 合读，说明新增技术没有完全取代旧系统。",[0,0,0]);
  join("english.sentence-structure-count-independent-and-dependent-clauses","按分句的独立性辨认简单句、并列句和复合句",
    ["I was reading","~when~ Jo called."],[["独立主句","desk:book"],["附加从句","room:phone+sound"]],"when","syntax",[0,1],["Two independent sentences with no link.","A main clause and a time clause."],1,1,"先识别可独立使用的主句，再检查从属连词引出的时间从句。",[0,1,1]);
  join("english.sflep-nine-lower-anchor-ago-and-since-that-time-to-an-interview-date","以英文访谈日期为基准还原 years ago 和 since that time 的时间关系",
    ["In 2023: “I began ~five years ago~.”","“I have worked here ~since then~.”"],[["2018年","desk:!2018"],["到2023年","desk:!2023+case"]],"since then","since",[0,1],["The work began in 2028.","The work began in 2018."],1,0,"以采访年份为基准倒推五年，since then 从该年延续到采访时。",[0,0,0]);
  join("english.sflep-nine-lower-distinguish-simultaneous-as-from-a-reason","用英语上下文辨别 as 在说明原因还是交代同时发生的事",
    ["~As~ I came in,","she was leaving."],[["我进门","room:open+right"],["她离开","room:left+door"]],"as","together",[0,1],["The first action caused the second.","The actions overlapped."],1,0,"按语序排列两个动作，双线表示同时发生，缺少因果依据。",[0,1,1]);
  join("english.unless-marks-the-exception-to-a-stated-rule","用 unless 表达一条规则成立的例外条件",
    ["You cannot enter","~unless~ you have a pass."],[["没有通行证","room:pass+cross"],["不能入内","day:gate+no"]],"unless","rule",[1,0],["Without a pass, entry is not allowed.","No pass is ever needed."],0,1,"unless 有除非的意思。持证是必要条件，其他要求仍需另查。",[0,1,1]);
  join("english.yilin-nine-upper-distinct-book-fair-exception","用 if 和 unless 保持英语书展邀约中的原计划与例外",
    ["We'll visit the book fair","~unless~ it rains."],[["不下雨","light:noRain"],["去书展","books:class"]],"unless","rule",[1,0],["If it doesn't rain, we'll stay home.","If it doesn't rain, we'll go."],1,0,"将 unless 改写成 if 加否定，保留原来的安排。",[0,0,0]);
  join("english.yilin-nine-upper-distinct-reason-clause-order","合并英语观演叙述时保留原因和结果的方向",
    ["The show was long,","~so~ we left early."],[["演出很长","stage:longShow"],["提前离场","stage:foot+left"]],"so","result",[0,1],["We left early because it was long.","The show was long because we left early."],0,0,"改写为 because 时，语序可调整，原因仍是演出时长。",[0,1,1]);
  return labs;
})();
