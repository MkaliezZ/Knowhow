// Read a record, manipulate the evidence and compare a draft. No state
// from these reading or listening activities is part of a scored answer.
const evidence893Labs=(()=>{
  const {labs,lab,choose:C,range:R,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,paper,ivory,
    rect:b,dot:d,line:l,path:p,txt:t,place:at,repeat:r,tap,grip}=projectLabKit('english880 evidence893');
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
  const join=(notes)=>notes.map(plain).join(' ');
  const mount=(id,title,prompt,fields,button,draw,readAt=0)=>{
    if(labs[id])throw Error('Duplicate source '+id);
    lab(id,title,'evidence-893-'+id.slice(8),prompt,fields,button,(values,show)=>{
      const [svg,voice,explain,proof]=draw(values,show);
      return [svg,plain(voice)+'\n'+explain,proof];
    });
    const entry=labs[id];if(!entry)return;
    // The first track in the shared offline player must be the reader.
    // Reorder while binding only. Restore the legacy keyboard/tab order.
    const run=entry.run;
    if(readAt)entry.run=(root,result)=>{
      run(root,result);
      const rows=root.querySelector('.evidence893 .project-tools');
      rows.prepend(rows.children[readAt]);
    };
    englishPlayback880(entry,fields[readAt]);
    const attach=entry.run;
    entry.run=(root,result)=>{
      attach(root,result);
      const box=root.querySelector('.evidence893'),tools=box.querySelector('.project-tools');
      if(readAt)tools.children[readAt].after(tools.firstElementChild);
      const target=box.querySelector('.k-actions button:last-of-type');
      const speak=e=>{if(e.isTrusted&&target)target.click()};
      tools.children[readAt].addEventListener('click',e=>{if(e.target.closest('button'))speak(e)});
      box.querySelector('.project-stage').addEventListener('click',e=>{
        const g=e.target.closest('[data-tap]');
        if(g&&+g.dataset.tap===readAt)speak(e);
      });
    };
  };

  // Local sketches and measurement symbols. All symbols are generated in
  // this lesson's coordinates. The shared illustrations stay immutable.
  const label=(s,c=night)=>roundBox(-23,-12,46,24,c,c)+caption(title(0,4,s,42,paper,13));
  const cold=box(-5,-22,10,34,paper,5)+b(-2,-5,4,16,blue,2)+round(0,14,8,blue)+r(3,i=>l(5,-13+i*7,11,-13+i*7,ink,1.5));
  const lamp=round(0,-6,14,gold)+b(-7,7,14,10,slate,3,ink)+l(-4,19,4,19,ink,2)+r(5,i=>at(0,-6,l(0,-17,0,-22,ochre,1.7),1,-90+i*45));
  const paw=d(0,7,11,'#9b6048')+r(4,i=>d(i*10-15,Math.abs(i-1.5)*7-15,4.6,'#9b6048'));
  const pet=(body,tail=body)=>draw('M10 10Q24 11 18-8',tail,5)+shape('M-12 17Q-17 1-4-3Q10 0 11 17Z',body)+
    shape('M-17-8L-17-22L-8-15L3-15L11-22L9-6Q10 4-4 4Q-17 4-17-8Z',body)+d(-9,-6,1.6,gold)+d(1,-6,1.6,gold)+draw('M-7-1L-4 1-1-1',gold,1.3);
  const silhouette=(n,color=teal)=>r(n,i=>at((i-(n-1)*.5)*Math.min(12,42/n),3,kid(color),Math.min(.61,2.2/n)));
  const week=marks=>roundBox(-23,-17,46,34,paper,slate)+b(-23,-17,46,10,night,3)+r(7,i=>b(-20+i%4*10,-4+Math.floor(i/4)*10,8,8,marks.includes(i)?orange:fog,2)+(marks.includes(i)?d(-16+i%4*10,Math.floor(i/4)*10,1.6,ink):''));
  const flags=draw('M-12 20V-22',night,3)+shape('M-12-21Q-3-25 4-18L19-19V0Q6 7-12-1Z',orange);
  const pair=at(-10,2,kid(),.67)+at(11,1,kid(orange,'wave'),.72);
  const detail={
    snowflake:r(3,i=>at(0,0,draw('M0-21V21M-5-16L0-11L5-16M-5 16L0 11L5 16',blue,2.5),1,i*60)),
    ear:draw('M-16-1Q-19-22 2-21Q22-20 11 1L6 14Q-1 23-8 14V10M-9-4Q-6-14 2-8Q9-2 1 4','#9b6048',4),
    eye:shape('M-24 0Q0-26 24 0Q0 26-24 0Z',paper)+round(0,0,11,teal)+d(0,0,5,ink)+d(2,-3,2,paper),
    quiet:shape('M-20-5H-11L-1-16V16L-11 5H-20Z',night)+draw('M7-9L20 9M7 9L20-9',coral,3),
    cold,lit:lamp,unlit:round(0,-6,14,slate)+b(-7,7,14,10,night,3),
    labels:box(-19,-22,38,44,paper,4)+b(-15,-17,30,8,gold,2)+r(3,i=>l(-12,0+i*6,12,0+i*6,teal,2)),
    clockLate:draw('M-22 4H19M-8-17V18',night,2.1)+arrow(-6,4,17,4,coral)+d(17,4,5,orange,ink,1),
    footprint:paw,catWhite:pet('#8a694a',paper),catBlack:pet(night),
    paleBear:at(0,1,prop.bear.replace(/#\w{6}/g,c=>[ink,'#163c45'].includes(c)?c:ivory),.94),
    missing:round(0,0,18,paper)+t(0,6,'?',slate,20),
    marks:week([1,3,5]),week:week([0,1,2,3,4,5,6]),oneDay:week([0]),
    once:round(0,0,20,gold)+t(0,7,'1',ink,21),flags,pair,group:silhouette(3),crowd:silhouette(5),
    choir:pair+draw('M-6-19L-1-16M4-19L0-13M0-27V-21',plum,2),
    mask:shape('M-18-17Q0-27 18-17V0Q16 18 0 22Q-16 18-18 0Z',coral)+draw('M-16-14L-7-7L-3-11L-6 7M16-14L7-7L2-11L6 7M-5 12H6',paper,2.2),
    nestBox:box(-15,-9,30,26,'#9b6048')+shape('M-21-9L0-24L21-9Z',orange)+d(0,0,7,night)+l(-8,11,8,11,gold,3),
    drop:shape('M0-23Q-34 19 0 21Q34 19 0-23Z',blue)+draw('M-9 10Q-7 14-2 14',paper,2),
    leafyStem:draw('M0 21V-7',jade,4)+shape('M0 6Q-21 6-18-15Q0-12 0 6Z',teal)+shape('M0-2Q18-2 19-20Q-2-21 0-2Z',mint),
    dial:round(0,3,20,ivory)+r(8,i=>at(0,3,l(0,-16,0,-19,ink,1.2),1,45*i))+draw('M15 11L-2 3',slate,4)+shape('M-2 3L0-14L6 3Z',ochre),
    riceField:box(-23,-16,46,34,sky)+r(6,i=>at(-15+i%3*15,-8+Math.floor(i/3)*16,draw('M-4-6L0 7L4-6M0 7V-9',jade,2),.85)),
    steam:at(0,4,prop.bowl)+r(3,i=>at(-12+i*12,-12,draw('M0 0Q-5-3 0-9','#9b6048',1.5))),
    oven:box(-22,-17,44,34,paper)+b(-18,-6,36,19,night,2)+r(3,i=>d(-12+i*12,-11,3,orange))+draw('M-11 4H10',gold,4),
    river:shape('M-20-21C15-12-25-1 4 20H20C-3-1 28-10-2-21Z',blue),
    track:at(-11,-7,paw,.55,-28)+at(11,8,paw,.55,16),
    coach:kid(plum,'wave'),
    pine:draw('M0-5V22','#9b6048',4)+shape('M0-22L-17-3H-9L-20 13H20L9-3H17Z',teal),
    wallet:box(-20,-11,40,25,'#9b6048',5)+box(4,-5,19,10,orange)+d(10,0,2,paper),
    speaking:at(-11,4,kid(teal,'wave'),.81)+at(11,-12,prop.talk,.56),
    germ:draw('M-22 11H22','#9b6048',4)+d(0,4,5,orange,ink),
    flowerBed:r(3,i=>at(-16+i*16,-3,prop.flower,.6))+b(-23,8,46,10,'#9b6048',4),
    beam:r(7,i=>at(0,0,l(0,-10,0,-21,gold,2),1,i*360/7))+round(0,0,8,orange),
    silver:round(0,0,20,'#c5d2dc')+draw('M-11 7L4-13M-5 13L10-7',paper,3),
    test:box(-22,-17,44,35,paper,4)+draw('M-15-9H14M-15-1H3M-15 8H3',teal)+at(13,8,prop.ok,.49),
    dance:at(0,0,kid(orange,'run'),.93,11)+draw('M-20-13Q-15-23-5-23M13-19Q21-14 21-4',plum,2),
    crouch:at(0,4,kid(blue),.86,17),list:box(-15,-21,30,42,paper)+r(3,i=>l(-10,-10+10*i,10,-10+10*i,i===1?orange:jade,2)),
    roof:box(-19,4,38,18,sky)+l(-22,4,22,4,ink,3)+at(0,-9,prop.plant,.62),
    mute:draw('M-13-16L13 16M-13 16L13-16',coral,4),
    wash:at(-7,7,prop.cup,.85)+at(12,-4,prop.soap,.52)+r(3,i=>d(-14+10*i,-11+i%2*4,4,sky,blue,1)),
    lock:box(-17,-4,34,23,gold,4)+draw('M-10-6V-14Q0-28 10-14V-6',ink,4)+d(0,7,3,night),
    mural:box(-23,-16,46,32,sky,3)+shape('M-22 15L-7-9L5 6L17-4L22 15Z',teal)+d(9,-7,4,gold),
    strips:r(6,i=>b(-20+i*7,-17,6,34,i%2?orange:teal,2)),
    blueCap:shape('M-17 5Q-15-18 0-17Q17-16 16 5Z',blue)+box(-21,3,43,8,blue,3),
    blueTop:at(0,0,prop.shirt),
    gloveGrey:at(0,0,prop.glove.replaceAll('#f5a8aa',fog).replaceAll('#e35244',slate)),
    redGate:at(0,0,prop.gate),
    greenGate:at(0,0,prop.gate.replaceAll('#e35244',jade).replaceAll('#b65938',teal)),
    greenBag:at(0,0,prop.bag.replaceAll('#df7149',jade)),
    greenBowl:shape('M-22-3H22Q20 17 0 17Q-20 17-22-3Z',teal),
    clue:round(-4,-4,14,sky)+draw('M6 6L20 20',ink,6),
    runner:at(0,0,kid(orange,'run'))
  };
  const icon=key=>{
    if(key.startsWith('#'))return clock(...key.slice(1).split('.').map(Number));
    if(/^@(?:19|20)\d{2}$/.test(key)){
      const x=-21+42*(Number(key.slice(1))-1900)/130;
      return label(key.slice(1))+l(-21,18,21,18,slate,2.3)+d(x,18,4,orange,ink,1);
    }
    if(/^@\d+s$/.test(key))return label(key.slice(1))+b(-22,15,44,5,fog,2)+b(-22,15,4.4*Number(key.slice(1,-1)),5,teal,2);
    if(key.startsWith('@'))return label(key.slice(1).replaceAll('_',' '));
    if(key.includes('*')){
      const [name,text]=key.split('*'),count=Number(text),cols=count>4?Math.ceil(count/2):count;
      const rows=Math.ceil(count/cols),unit=Math.min(87/cols,62/rows);
      return r(count,i=>at(((i%cols)-(Math.min(cols,count-Math.floor(i/cols)*cols)-1)/2)*unit,rows===1?0:Math.floor(i/cols)*30-15,icon(name),unit/56));
    }
    const item=detail[key]||prop[key];
    if(!item)throw Error('No illustration '+key);
    return item;
  };
  const scene=raw=>{
    const [bg,objects]=raw.includes(':')?raw.split(':'):['light',raw];
    if(!back[bg])throw Error('No background '+bg);
    const items=objects?objects.split('+'):[];
    return back[bg]+items.map((piece,j)=>{
      const [key,x,y,s,angle]=piece.split(','),wide=key.includes('*')||['town','family','friends','team','class','woods','ten','three','later','allRoads'].includes(key);
      const scale=s?+s:Math.min(wide?1/items.length:2,items.length===1?1.1:items.length===2?.81:.55);
      return at(x==null?(j-(items.length-1)*.5)*96/items.length:+x,y==null?2:+y,icon(key),scale,Number(angle||0));
    }).join('');
  };

  const survey=r(10,i=>d(-35+(i%5)*17.5,i<5?-10:10,6.9,i<8?blue:coral,ink,1));
  const joHeight=at(-3,1,prop.curly,.95)+draw('M16-23V20M12-23H20M12 20H20',coral,2);
  Object.assign(detail,{
    survey,joHeight,
    isLong:b(-22,-13,44,26,teal,11,ink)+caption(title(0,6,'is',42,paper,17)),
    hasNoun:shape('M-24-12H15L23 0L15 12H-24Z',plum)+caption(title(-2,5,'has',34,paper,16)),
    down:at(0,0,prop.arrow,1,90),wait:at(0,0,prop.palm),table:box(-22,-8,44,8,'#b97944')+draw('M-18 0V17M18 0V17',ink,5)+at(0,-16,prop.bowl,.44),
    farmTea:at(0,0,prop.leaf,1.15)+at(11,8,prop.tea,.64),
    stoneGate:prop.gate.replaceAll('#e35244','#b5aca6').replaceAll('#b65938',slate),
    townRiver:at(0,0,prop.town,.52)+at(7,3,detail.river,.95),
    salt:box(-12,-11,24,32,paper,6)+box(-13,-17,26,9,slate)+r(3,i=>d(i*7-7,-13,1.3,paper)),
    submerged:at(0,0,prop.bridge)+p('M-25-1Q-18-7-10-1Q-4 4 5-1Q17-6 25-1V21H-25Z',sea)+draw('M-12 6H4M6 11H17',paper,2),
    brokenBridge:at(0,0,prop.bridge)+p('M-4-22L4-3L-3-2L3 23L-12 3L-5 2L-9-22Z',sky,coral,1.8),
    bored:round(0,0,19,gold)+draw('M-12-4H-4M4-4H12M-6 6H6',night,2.3),
    usedBox:detail.nestBox+at(10,6,prop.bird,.67),
    cakeHalf:round(-2,0,17,gold)+shape('M2-17A17 17 0 1 1 2 17Z',orange)+l(-1,-18,-1,18,ink,2),
    broken:at(0,0,prop.paper)+draw('M-11-9L10 12M-11 12L10-9',coral,3),
    stop:round(0,0,19,coral)+b(-11,-3,22,6,paper),
    loose:at(0,2,prop.shoes,.91,-31),
    finish:draw('M-17 23V-21',ink,3)+r(15,i=>b(-16+i%5*7,-19+7*Math.floor(i/5),7,7,i%2?ink:paper,0)),
    handBack:prop.palm+at(0,-18,prop.arrow,.73,180),
    twoDays:week([0,1]),weekFri:week([4]),
    adult:kid(teal),
    edge:shape('M-18-15H18V15L11 9L4 15L-5 9L-11 15L-18 11Z','#d4a45b'),
    smooth:box(-18,-15,36,30,'#d4a45b',6),
    paintOff:prop.brush+detail.mute,
    blueChair:prop.chair.replaceAll('#edb783',blue),
    floors:box(-19,-18,38,36,ivory)+l(-19,0,19,0,ink)+r(4,i=>box(-13+17*(i%2),-14+18*Math.floor(i/2),9,9,sky)),
    crown:shape('M-22-15L-10-3L0-20L10-3L22-15L17 13H-17Z',gold)+l(-16,8,16,8,ochre,3),
    web:shape('M0-22L3-1L20 12L12 8L0 21L-11 8L-20 12L-3-1L-1-22Z',gold)+draw('M-11 8L0 0V19M0 0L11 8',ochre,1.7),
    mapKey:box(-22,-18,44,36,ivory)+d(-12,-8,4,teal)+shape('M-17 12L-12 3L-7 12Z',gold)+draw('M-2-8H15M-2 8H9',night,2.3),
    dumplings:at(0,7,prop.bowl)+r(3,i=>at(-13+13*i,0,shape('M-7 0Q-7-18 7-3Q5 6-7 0Z',ivory)))
  });
  const expand=raw=>raw.map(scene);
  const cap=(x,y,w,str,c=ink)=>title(x,y,str,w,c,13);
  const bracket=(x,y,w,h,col)=>draw(
    'M'+(x+9)+' '+y+'h-9v9M'+(x+w-9)+' '+y+'h9v9M'+(x+9)+' '+(y+h)+'h-9v-9M'+(x+w-9)+' '+(y+h)+'h9v-9',col,3);
  const stamp=(fit,show,otherwise=night)=>show?(fit?jade:coral):otherwise;
  const lens=(x,y,art,fit,show)=>frame(x,y,art,false,.825)+bracket(x-45,y-34,90,68,stamp(fit,show,ochre));
  const quote=(y,i,selected,note,art)=>roundBox(6,y,348,24,selected?ivory:paper,selected?ochre:fog)+
    d(21,y+12,selected?9.5:8.5,selected?night:slate)+title(21,y+16.5,i+1,14,paper,13)+
    (art?frame(50,y+12,art,selected,selected?.274:.22):'')+mark(art?208:190,y+16.5,note,art?275:312,selected);
  const compose=(good,miss,k,g)=>{
    const order=(good.length+k+3*g)%2;
    return [order,order?[miss,good]:[good,miss]];
  };
  // Each trial is a counterexample panel. The observation, playback,
  // original claim and the proof are deliberately independent of it.
  const trials={
    4:['另一天东侧',2,10,5,'人',v=>[[v,5],['E','W'],'另一天西侧假设有 5 人，东侧'+(v>5?'仍更多':v===5?'与西侧一样多':'更少')+'。周一的比较不能保证每天如此。']],
    7:['假设周三',4,12,6,'人',v=>[[5,8,v],['M','Tu','W'],v<8?'周二到周三减少 '+(8-v)+'，always 不成立。':v===8?'周二和周三相同，也不能说一直上升。':'三天的数依次增加，仅就这三天可以说一直上升。']],
    20:['假设再有',0,10,0,'人选红色',v=>[[8,2+v],['蓝','红'],'假设新增的人都选红色，蓝色为 8/'+(10+v)+'，'+(v<6?'仍过半':v===6?'恰好一半':'不过半')+'。仍不能代表所有未受访的人。']],
    25:['假设再有',0,7,0,'人不喜欢',v=>[[7,3+v],['喜欢','其余'],'试吃中喜欢的人占 7/'+(10+v)+'。试吃人数与购买人数含义不同。']],
    30:['游泳另得',0,6,0,'票',v=>[[9,6+v,3],['读','泳','画'],'若游泳另得 '+v+' 票，'+(v<3?'阅读仍领先。':v===3?'阅读与游泳并列。':'游泳反超阅读。')+'这里只能比较这一组票。']],
    46:['8 时后再过',15,120,60,'分钟',v=>[[],[],'假设在 '+(8+Math.floor(v/60))+':'+String(v%60).padStart(2,'0')+' 出芽，两次观察都吻合。首次看到的时间仍是 10:00。'],15],
    53:['假设 B 耗时',3,10,5,'秒',v=>[[8,v],['A','B'],'同一测试下，B '+(v<8?'少用 '+(8-v)+' 秒':v===8?'与 A 用时一样':'多用 '+(v-8)+' 秒')+'。不能外推所有新电脑。']],
    56:['样地外另有',0,8,0,'棵非松树',v=>[[6,4+v],['松','其他'],'合看这两处时，松树为 6/'+(10+v)+'，'+(v<2?'仍过半':v===2?'正好一半':'已不过半')+'。2 号样地的计数没有改变。']],
    62:['假设记录到鸟的巢箱',0,6,2,'个',v=>[[v,6-v],['记录','未记'],'建了 6 个，记录到鸟的是 '+v+' 个。即使看到鸟，也不能仅凭这一点断言已经筑巢。']],
    63:['假设第二次观察',2,9,6,'只鸟',v=>[[4,v],['先','后'],'树长高时鸟数'+(v>4?'也增加':v===4?'不变':'减少')+'。两次记录都不足以检验原因。']],
    80:['假设第 3 个值',3,11,8,'cm',v=>[[3,5,v],['1','2','3'],'最高 '+Math.max(5,v)+' cm，平均 (3+5+'+v+')÷3 '+((8+v)%3?'≈ '+((8+v)/3).toFixed(2):'= '+(8+v)/3)+' cm。最高值与平均值是不同指标。']],
    82:['假设再有',0,6,0,'户做汤',v=>[[4+v,2],['做汤','其余'],'做汤的家庭占 '+(4+v)+'/'+(6+v)+'。原记录只确认 4 户做汤，不能把其余家庭也算作确认。']]
  };

  // Preserve the original mark while moving the hypothetical bar. The
  // maximum belongs to the task, not the current slider position.
  const scales={
    4:[[8,5],10],7:[[5,8,6],12],20:[[8,2],12],25:[[7,3],10],30:[[9,6,3],12],
    53:[[8,5],10],56:[[6,4],12],62:[[2,4],6],63:[[4,6],9],80:[[3,5,8],11],82:[[4,2],10]
  };
  const graph=(serial,trial,value)=>{
    if(!trial)return [];
    const [nums,names,analysis]=trial[5](value);
    const steps=trial[6]||1;
    const change=pic=>parts('trial',tap(3,value===trial[2]?trial[1]:value+steps,roundBox(92,55,176,80,paper,slate)+pic));
    if(serial===46){
      const x=112+136*value/120,minute=8*60+value,h=Math.floor(minute/60),mm=String(minute%60).padStart(2,'0');
      const graph=title(180,70,'假设 '+h+':'+mm+' 出芽',156,coral,13)+
        l(112,107,248,107,teal,3)+r(9,i=>l(112+i*17,105,112+i*17,109,ink,1.4))+
        d(112,107,5,paper,ink,2)+d(248,107,5,paper,ink,2)+at(x,88,prop.sprout,.62)+
        p('M'+(x-5)+' 98h10l-5 9Z',orange,coral)+
        title(132,126,'8:00 未见',75,ink,12)+title(228,126,'10:00 初见',76,ink,12);
      return [change(graph),analysis];
    }
    const [source,high]=scales[serial],width=93/high;
    const legend=d(111,66,4,paper,ink,1.8)+title(139,70,'原记录',48,ink,12)+
      b(175,63,15,6,orange,2)+title(222,70,'假设值',55,coral,12);
    const rows=nums.map((v,i)=>{
      const y=75+(i+.5)*57/nums.length;
      const col=serial===20?[blue,coral][i]:[teal,orange,plum][i];
      const name=title(114,y+4,names[i],34,ink,12);
      const pair=names.length===3?34:37;
      return name+b(134,y-5,93,10,fog,3)+b(134,y-5,width*v,10,col,3)+
        r(high-1,j=>l(134+width*(j+1),y-3,134+width*(j+1),y+3,'#ffffff87',.9))+
        d(134+width*source[i],y,4,paper,ink,1.4)+title(247,y+4,source[i]+'→'+v,pair,ink,12.5);
    }).join('');
    return [change(legend+rows),analysis];
  };

  // On reveal, keep the A/B order and the complete draft in the transcript.
  // The two fragments below are verbatim spans from those same drafts.
  const revision=(control,index,order,spans,vertical=false)=>{
    const w=vertical?255:171,h=vertical?28:26;
    return parts('revision',r(2,i=>{
      const selected=index===i,matched=i===order;
      const x=vertical?99:6+i*177,y=vertical?136+i*30:139;
      const c=matched?jade:coral,back=selected?c:matched?aqua:'#fde6da';
      const textColor=selected?paper:ink;
      const clause=spans[matched?0:1];
      return tap(control,i+(vertical?0:1),
        roundBox(x,y,w,h,back,c,1.3)+
        b(x+5,y+4,23,h-8,selected?paper:c,5)+
        title(x+16.5,y+h/2+4.4,matched?'留':'改',19,selected?c:paper,13)+
        mark(x+28+(w-28)/2,y+h/2+4.4,clause,w-37,false,textColor,14.5));
    }));
  };

  const parts=(name,picture)=>'<g data-part="'+name+'">'+picture+'</g>';
  const pin=(x,y,s,on)=>d(x,y,9.5,on?jade:paper,on?jade:slate,1.5)+title(x,y+4,s,17,on?paper:ink,12);
  const slide=(i,state,x=65,w=230)=>tap(i,1,pin(x-31,183,'A',state===1)+d(x-31,183,14,'transparent'))+
    tap(i,2,pin(x+w+31,183,'B',state===2)+d(x+w+31,183,14,'transparent'))+rail(i,state,1,2,x,x+w);
  const panelTitle=(x,s,w=102)=>title(x,66,s,w,night,13);
  const scope=([id,name,key,type,tag,s1,s2,good,miss,why],art,spans)=>{
    const k=+key.split('-')[1],serial=k+1,trial=trials[serial];
    const notes=[s1,s2],limits=type.split('/'),right=+limits.pop(),[order,opts]=compose(good,miss,k,6);
    const fields=[C('细读',['记录一','记录二','合读'],2),R('取景',1,2,1+k%2,'稿'),C('限定',limits,Math.floor(k/3)%2)];
    if(trial)fields.push(R(trial[0],trial[1],trial[2],trial[3],trial[4],trial[6]||1));
    const prompt='轻点记录听原文，再点取景框换限定。切换右侧草稿，查一查它能否从原话推出。'+
      (trial?'中图可改假设。拖右侧黄钮做比较，核对时仍按原记录。':'两张候选图都只是对文字的演示，不能补充新证据。');
    mount(id,name,prompt,fields,'核对证据范围',([a,j,c,value],show)=>{
      const fits=j===order+1,chosen=c===right,both=a===2;
      const [one,two,local,wide,truePic,over]=expand(art);
      const source=both?back.cool+at(-25,0,one,.48)+at(25,0,two,.48):[one,two][a];
      const [graphPic,comparison]=graph(serial,trial,value);
      const quoteLines=parts(trial?'source':'notes',notes.map((s,i)=>tap(0,a===i?2:i,quote(2+26*i,i,both||i===a,s,trial?[one,two][i]:null))).join(''));
      const x=trial?48:180,z=trial?312:300,m=trial?.708:.824,y0=102-41*m;
      const card=(x,art,head,match)=>panelTitle(x,head,trial?78:101)+frame(x,102,art,false,m)+
        bracket(x-54*m,y0,108*m,82*m,stamp(match,show,ochre));
      const illustration=(trial?graphPic:
          arrow(107,102,132,102,teal,2)+arrow(227,102,252,102,teal,2)+
          parts('source',tap(0,(a+1)%3,panelTitle(60,['读①','读②','合读'][a])+frame(60,102,source,true,m))))+
        parts('limit',tap(2,1-c,card(x,chosen?local:wide,limits[c],chosen)))+
        parts('draft',tap(1,3-j,card(z,fits?truePic:over,j===1?'草稿 A':'草稿 B',fits)));
      const strip=show?revision(1,j-1,order,spans):tap(1,3-j,roundBox(6,139,348,26,stamp(fits,show),'none')+mark(180,157,opts[j-1],330,false,paper,15));
      const adjust=trial?slide(1,j,49,76)+l(175,172,175,194,fog)+cap(197,188,36,'假设',coral)+rail(3,value,trial[1],trial[2],239,338):slide(1,j);
      const voice=both?join(notes):notes[a],claim='草稿 '+(j===1?'A':'B')+' · '+opts[j-1];
      const legend='限定「'+limits[c]+'」 · '+claim+(comparison?'\n仅作对比 · '+comparison:'');
      return [quoteLines+illustration+strip+adjust,voice,legend,
        (fits?'草稿有原文支持。':'草稿超出了记录。')+(chosen?'保留了「':'应回到「')+limits[right]+'」这一限定。'+why+' '+good+
        (comparison?'\n另设条件，不计入原题 · '+comparison:'')];
    });
  };
  const modes=['不引用','甲','乙','甲与乙'];
  const story=([id,name,key,type,tag,s1,s2,good,miss,why],art,spans,link)=>{
    const focus=tag.split('/')[0],k=+key.split('-')[1],[order,opts]=compose(good,miss,k,23);
    const notes=[s1,s2],right=+type;
    const fields=[C('记录一',['不采用甲','采用甲'],k%2),C('记录二',['不采用乙','采用乙'],1-k%2),
      R('评语',1,2,1+Math.floor(k/2)%2,'号'),C('听读',['听甲','听乙','合读'],2)];
    mount(id,name,'点两张记录，把有关的事例连到右侧评语。听甲或乙可以单独核对原句。拖动黄钮换评语，再判断它和所选事例是否吻合。',fields,
      '核对依据和评语',([m,n,j,a],show)=>{
        const mask=m+2*n,exact=right===mask,ok=j===order+1;
        const pics=expand(art),draft=ok?pics[2]:pics[3];
        const header=roundBox(5,3,350,22,night,night)+title(180,19,focus,333,paper,14);
        const hinges=notes.map((s,i)=>{
          const y=55+55*i,on=[m,n][i],reading=a===i||a===2,use=!!(right&(1<<i));
          const col=stamp(use===!!on,show,on?jade:slate);
          const route=on?arrow(226,y,249,i?99:70,col,3)+d(226,y,3.3,col):
            l(226,y,242,y,slate,1.8,'3 3')+d(242,y,3,paper,slate);
          const card=roundBox(6,y-25,220,50,on?aqua:paper,col,on?2:1)+
            parts(i?'record2':'record1',route+frame(56,y,pics[i],on,on?.525:.438))+
            pin(16,y,i?'乙':'甲',on)+block(151,y,s,138,show&&use,ink,14.5)+
            (reading?l(89,y+22,213,y+22,gold,2.6):'');
          return tap(i,1-on,card);
        }).join('');
        const judgement=parts('draft',tap(2,3-j,lens(301,85,draft,ok,show)+
          title(301,42,'评语 '+(j===1?'A':'B'),92,night,13)+title(301,134,'看'+link,93,ink,13)));
        const report=show?revision(2,j-1,order,spans):tap(2,3-j,roundBox(6,139,348,26,stamp(ok,show),'none')+mark(180,157,opts[j-1],330,false,paper,15));
        const listen=parts('reader',r(3,i=>{
          const x=218+54*i;
          return tap(3,i,roundBox(x-24,170,48,26,a===i?gold:paper,a===i?ochre:slate)+
            (a===i?d(x-17,183,2.7,night):'')+title(x+(i===a?2:0),187.5,['听甲','听乙','合读'][i],35,ink,13));
        }));
        const line=a===2?join(notes):notes[a];
        const selection=(mask?'已引'+modes[mask]:'尚未引用记录')+' · 待核评语 '+opts[j-1];
        const proof=(exact?'引用合适。':('看'+link+'，需要'+modes[right]+'。'))+
          (ok?'原文支持这条评语。':'换一条更符合原文的评语。')+why+' '+good;
        return [header+hinges+judgement+report+slide(2,j,47,91)+listen,line,selection,proof];
      },3);
  };

  const notebook=(entry,goal,records)=>{
    const run=entry.run;
    entry.run=(root,result)=>{
      run(root,result);
      const host=root.querySelector('.evidence893');
      host.classList.add('reading866');
      const node=(kind,text='')=>{const el=document.createElement(kind);el.textContent=text;return el};
      const pad=node('details'),feedback=node('p');
      pad.className='my-evidence';
      feedback.setAttribute('aria-live','polite');
      pad.append(node('summary','试写我的证据与下一步'),node('p',goal+' · 只供本次练习，复位或离开即清空。'));
      const fields=['做过什么','有什么证据','下次怎么查'].map((s,i)=>{
        const label=node('label',s),input=node('input');
        input.type='text';input.maxLength=90;input.placeholder=['I tried …','My work shows …','Next time I will …'][i];
        input.autocomplete='off';input.spellcheck=false;input.addEventListener('input',sync);
        label.append(input);pad.append(label);
        return input;
      });
      const take=node('button','引用所选原句'),clear=node('button','清空草稿');
      take.type=clear.type='button';
      take.onclick=()=>{
        if(fields[1].value)return;
        const list=host.querySelector('.project-row .project-choices');
        const selected=Array.from(list.children).findIndex(x=>x.getAttribute('aria-pressed')==='true');
        if(selected<0)return;
        fields[1].value=plain(records[selected]);sync();fields[1].focus();
      };
      clear.onclick=()=>{for(const input of fields)input.value='';sync();fields[0].focus()};
      function sync(){
        const words=fields.map(input=>input.value.trim()),n=words.filter(Boolean).length;
        take.disabled=!!fields[1].value;
        feedback.textContent=n===3?'读一读，能用证据核对第一句吗？ '+words.join(' '):'已填 '+n+' / 3 项 · 自己核对意思。';
      }
      pad.append(feedback,clear,take);host.append(pad);sync();
    };
  };
  const share=([id,name,key,type,tag,s1,s2,good,miss,why],art,spans,clue)=>{
    const task=tag.split('/')[0],k=+key.split('-')[1],[order,opts]=compose(good,miss,k,28);
    const notes=[s1,s2],right=+type;
    const fields=[C('条目',['第一条','第二条'],k%2),C('写在卡片上',opts,Math.floor(k/2)%2),C('底稿',['两条对读','留下选段'])];
    mount(id,name,'给「'+task+'」配图。点资料听原句，留下选段看上下两幅图，点下方卡片换说法。核对时找出保留或改变了哪一层意思。',fields,
      '检查分享卡',([i,j,cut],show)=>{
        const pics=expand(art),ok=j===order,yes=i===right;
        const header=roundBox(5,3,350,23,night,night)+title(180,19,task,333,paper,14);
        const sources=cut?
          tap(0,1-i,roundBox(6,31,348,70,ivory,stamp(yes,show,ochre),2)+
            frame(56,66,pics[i],true,.806)+pin(116,66,i+1,true)+block(238,66,notes[i],209,true,ink,16)):
          notes.map((s,z)=>{
            const x=6+176*z,on=i===z,c=on?stamp(yes,show,ochre):fog;
            return tap(0,z,roundBox(x,31,172,70,on?ivory:paper,c,on?2:1.4)+
              pin(x+16,50,z+1,on)+frame(x+86,51,pics[z],on,.45)+block(x+86,84,s,163,on,ink,13.5));
          }).join('');
        const turn=parts('source',sources);
        const strip=parts('crop',tap(2,1-cut,roundBox(6,105,133,27,cut?gold:aqua,cut?ochre:jade)+
          at(23,118,cut?prop.pages:prop.cut,.42)+title(85,123,cut?'两条对读':'留下选段',91,ink,13)));
        const link=arrow(cut?179:i?210:152,105,170,131,stamp(yes,show,teal),2.7);
        const guide=show?title(280,122,clue.replaceAll('_',' '),139,jade,14):title(280,122,'点下图换草稿',126,ink,13);
        const selected=frame(49,165,ok?pics[2]:pics[3],false,.68);
        const bottom=parts('draft',show?
          tap(1,1-j,selected)+revision(1,j,order,spans,true):
          tap(1,1-j,roundBox(6,135,348,60,night,'none')+selected+block(220,165,opts[j],246,false,paper,16)));
        const summary='第 '+(i+1)+' 条 · '+(cut?'只看选段':'两条对读')+'\n分享草稿 · '+opts[j];
        const proof=(yes?'选的资料与目标相关。':'回看第 '+(right+1)+' 条。')+(ok?'这句符合材料。':'试着改成 '+good)+' '+why;
        return [header+turn+strip+link+guide+bottom,notes[i],summary,proof];
      });
    if(labs[id])notebook(labs[id],task,notes);
  };

  // Source pair, both scopes and two reporting drafts.
  scope(["english.read-an-animal-observation-card-with-a-time-limited-claim","从动物观察卡提取昼夜活动并保留观测范围","6-0","这一晚/每天/0","night","An owl flew ~at night~.","We watched for ~one night~.","We saw it fly that night.","It flies every night.","at night 给出时段，one night 说明只观察了一晚。"],["night:owl","night:oneDay","night:moon+oneDay","night:moon+week","night:owl+moon","night:owl+week"],["that night","every night"]);
  scope(["english.rule-applies-place-time-check","根据英文规则的地点和时间判断它此时是否适用","6-1","只看时间/时间与地点/1","clock","~Hall~ · Keep quiet from ~2 to 3~.","We are in the ~garden~ at two.","The hall rule names no garden.","The garden must be quiet at two.","时间符合，但规则只写了 hall，花园规定仍待查。"],["hall+quiet","park:#2","hall+#2","#2","hall+sign","park:quiet"],["hall rule","garden must"]);
  scope(["english.jieli5a-appendix-check-whether-all-includes-only-the-speakers-stated-group","从说话人的小组判断 all 的实际范围","6-2","所有学生/这个小组/1","people","We are the ~red team~.","~All of us~ have caps.","Everyone on Red has a cap.","Everyone at school has a cap.","us 指说话人所在的红队。all 包含的成员由 us 决定。"],["team+red","hats","team+red","school+crowd","team+hats","school+hats"],["on Red","at school"]);
  scope(["english.compare-school-accounts-by-shared-fields-and-scope","按共同字段比较英文校园记录并保留适用范围","6-3","同一时段/全年/0","bars:8:5","~Monday~ · East had ~8~ readers.","~Monday~ · West had ~5~ readers.","East had more on Monday.","East had more every day.","同一天都统计阅读人数，8 大于 5，其他天没有记录。"],["books:@E+book*8","books:@W+book*5","@Mon+oneDay","@Year+week","@E+up","@E+week"],["on Monday","every day"]);
  scope(["english.yilin-eight-upper-distinct-compare-reference","从英语资料表的不同地区栏目辨认信息适用范围","6-4","南部/全境/0","map","~North~ · There is snow.","~South~ · It is rainy.","It is rainy in the south.","It is rainy everywhere.","栏目限制地区。北部的雪和南部的雨是两条记录。"],["snow:@N","rain:@S","rain:@S","rain:globe","rain:drop+@S","rain:drop+globe"],["in the south","everywhere"]);
  scope(["english.lujiao-pep-wusi-nine-whole-distinct-etiquette","按英文餐桌礼仪文字稿判断建议适用于哪个场合","6-5","所有餐桌/此处的晚餐/1","meal","~At our host's dinner~, wait.","Let the host sit ~first~.","Wait at this dinner.","Wait at every meal everywhere.","这条建议写给这一次做客用餐的人。"],["room:table+wait","room:chair+elder","table+elder","globe+table","room:wait+table","town+table"],["at this dinner","at every meal"]);
  scope(["english.pep-three-lower-reading-always-exception","用英语人数变化的例子检验 always","6-6","一直增加/一次下降/1","bars:5:8:6","Monday ~5~. Tuesday ~8~.","Wednesday ~6~.","The number fell after Tuesday.","The number always went up.","5 到 8 是升，8 到 6 是降。一次下降就足以否定 always。"],["@M5+@T8","@W6","@T8+down","@T8+up","@6+down","@6+up"],["fell after Tuesday","always went up"]);
  scope(["english.read-a-clock-description-with-a-shadow-evidence-limit","从英语日晷说明读出影子证据和适用条件","6-7","有阳光时/全天候/0","sun","Use the dial ~in sunshine~.","Read the ~shadow~ on it.","Look for a shadow in sunlight.","It works in every kind of weather.","说明把读影子和有阳光的条件连在一起。"],["day:dial","dial+beam","day:beam","rain:cloud","day:dial+beam","rain:dial"],["in sunlight","every kind of weather"]);
  scope(["english.yilin3-keep-one-pictured-animal-apart-from-the-group-on-a-card","给英语动物卡分别写图中个体与一类动物的事实","6-8","这只/这一类都/0","animal","~This cat~ has a white tail.","Cats are ~mammals~.","This cat has a white tail.","All cats have white tails.","白尾巴属于被描述的个体。第二句才是类别信息。"],["catWhite","cat+book","catWhite+once","group+catWhite","catWhite","catWhite*4"],["This cat","All cats"]);
  scope(["english.pep4-farm-reading-keep-some-when-reporting-how-farms-differ","用 some 保留课文比较农场时的范围","6-9","每座农场/有些农场/1","plant","~Some~ farms grow rice.","Others grow ~tea~.","Some farms grow rice.","All farms grow rice.","保留 some。第二句也没有说种茶的农场还种什么。"],["riceField","farmTea","riceField+farmTea","riceField*3","riceField+@some","riceField*4"],["Some farms","All farms"]);
  scope(["english.beijing-five-lower-compare-two-seed-travel-captions-without-saying-all","比较英语种子旅行卡时保留 some 所说的范围","6-10","一些种子/所有种子/0","plant","~Some~ seeds float on water.","~Some~ travel in the wind.","Some seeds travel by wind.","All seeds travel by wind.","卡片介绍了不同途径，两处 some 都没有给出全部范围。"],["lake:seed","wind+seed","seed+@some","seed*6","wind+seed","wind+seed*5"],["Some seeds","All seeds"]);
  scope(["english.beijing-five-lower-describe-only-visible-parts-in-a-plant-sketch","用英语只介绍植物画里看得见的部分","6-11","推断根长/可见部分/1","plant","My sketch shows ~two leaves~.","The roots are ~out of sight~.","I can see two leaves.","The plant has no roots.","没画出根只说明看不见，不能由此断定没有根。"],["leafyStem","root+missing","leafyStem+eye","root+clue","leafyStem","root+mute"],["see two leaves","has no roots"]);
  scope(["english.jieli5a-life-distinguish-an-unshown-ending-from-an-observed-action","从最后画格区分看到的动作与仍未证实的结局","6-12","动作片段/最终胜负/0","sport","~Last frame~ · Bo kicks the ball.","It flies ~towards~ the goal.","Bo kicks towards the goal.","Bo wins the match.","towards 只说明方向。是否进球、是否赢球还未知。"],["runner+ball","ball+goal","goal+ball","trophy","runner+goal","runner+trophy"],["kicks towards","wins the match"]);
  scope(["english.jieli5b-hobby-avoid-turning-an-observed-routine-into-a-claimed-interest","区分观察到的习惯和本人明确说出的兴趣","6-13","观察次数/本人说法/1","book","I see Lan ~read~ every day.","Lan says, “~I love chess~.”","Lan says she loves chess.","Lan says she loves reading.","你观察到的是阅读习惯。表达喜好的是本人说出的 love chess。"],["book+week","speaking+chess","speaking","book+marks","chess+heart","book+heart"],["loves chess","loves reading"]);
  scope(["english.beijing-six-lower-leave-an-age-unknown-when-only-class-is-given","合读英语自述时分清同班能推知和不能推知的信息","6-14","所有爱好/共同班级/1","people","Mei · I'm in ~Class 3~. I swim.","Lin · I'm in ~Class 3~ too.","They are in the same class.","They both swim.","两份自述都明确说了班级，只有 Mei 提到游泳。"],["@3+pool","@3+girl","school+@3","pool+pair","@3+pair","pool+pair"],["the same class","both swim"]);
  scope(["english.beijing-six-upper-limit-a-smart-clothing-claim-to-some","保留英文智能服装说明里 some 和 can 的范围","6-15","部分具备能力/全部持续发生/0","work","~Some~ smart coats ~can~ light up.","Press the button to start.","Some coats can light up.","All smart coats shine all day.","some 限制数量，can 说明能力，按下按钮才开始。"],["coat+lit","palm+lit","coat+lit","coat*4+week","lit+coat","lit*3+week"],["Some coats can","shine all day"]);
  scope(["english.beijing-six-upper-preserve-unknown-and-approximate-dates","在英文人物年表里保留问号和 about 所表示的不同情况","6-16","确切年份/约数和未知/1","clock","Born · ~about~ 1900","First show · ~?~","The birth year is approximate.","The first show was in 1900.","about 加年份表示约数。问号单独列在首展一栏，表示年份未知。"],["baby+@≈1900","stage:missing","baby+missing","@1900+oneDay","baby+@≈1900","stage:@1900"],["is approximate","was in 1900"]);
  scope(["english.fltrp-wusi-six-lower-distinct-rare-individual","读英文特殊动物报道时区分个体与种群","6-17","一只个体/种群全体/0","animal","Keepers saw ~one~ pale bear.","~It~ climbed a tree.","One pale bear climbed a tree.","All bears there were pale.","one 和 it 指同一只熊，其他熊的颜色没有被描述。"],["forest:paleBear","paleBear+tree","paleBear+once","paleBear*6","forest:paleBear+tree","forest:paleBear*3"],["One pale bear","All bears"]);
  scope(["english.fltrp-wusi-six-lower-distinct-trip-imagination","在英文古城游记中辨认现存遗迹和想象还原","6-18","眼前遗存/想象复原/0","museum","I ~saw~ an old stone gate.","I ~imagined~ bright flags.","A stone gate was still there.","Bright flags were still there.","saw 引入亲眼所见，imagined 引入想象。"],["eye+stoneGate","idea+flags","eye+stoneGate","flags+idea","stoneGate","stoneGate+flags"],["A stone gate","Bright flags"]);
  scope(["english.fltrp-wusi-six-upper-distinct-survey","用英文班级调查数据选出范围恰当的结论","6-19","全校/受访同学/1","bars:8:2","~10 in my class~ answered.","~8~ chose blue. Two chose red.","Most respondents chose blue.","Most pupils at school chose blue.","8 超过受访 10 人的一半。未调查全校。"],["child*10","survey","child*10","school+crowd","survey","school+blue"],["respondents","pupils at school"]);
  scope(["english.jieli6a-distinguish-a-young-animal-from-the-species-in-a-profile","读英语动物短文时区分幼崽专属信息和常规介绍","6-20","所有年龄/仅幼崽/1","animal","~Cubs~ drink milk.","Bears have fur.","Bear cubs drink milk.","Every adult bear drinks milk.","第一句的主语是 cubs。换成年熊就改变了适用年龄。"],["bear+baby+milk","bear","bear+baby","bear+elder","baby+milk","bear*3+milk"],["Bear cubs","Every adult bear"]);
  scope(["english.jieli6a-retain-some-in-an-animal-colour-caption","用英语介绍动物颜色时保留 some 的范围","6-21","some/all/0","animal","~Some~ cats are black.","Here is ~one~ black cat.","Some cats are black.","Every cat is black.","一个例子可以支持 some，无法推出 every。"],["catBlack+@some","catBlack","catBlack+once","catBlack*5","catBlack+@some","catBlack*4"],["Some cats","Every cat"]);
  scope(["english.jieli6a-tell-a-museum-display-from-an-imagined-ride","用英语区分博物馆里看到的展品与想象中的体验","6-22","展馆所见/假想经历/0","museum","We ~saw~ a model ship.","~Imagine~ sailing on it!","We saw a model ship.","We sailed on a real ship.","第二句邀请读者想象。游记里明确看到的是模型。"],["museum+boat","sea:sail","museum+eye","sea:idea","museum+boat","sea:sail+boy"],["saw a model ship","sailed on a real ship"]);
  scope(["english.museum-note-pair-observation-and-label-evidence","用英语区分自己观察到的特征与展签提供的说明","6-23","说明牌/目测/0","lens","I ~see~ a green bowl.","The ~label~ says it is 200 years old.","The label gives its age.","I can see its age from the colour.","绿色可以直接看到，年代来自展签。"],["greenBowl","labels+@200","labels","eye","labels+@200","greenBowl+eye"],["The label","from the colour"]);
  scope(["english.check-a-future-food-claim-against-evidence-and-limit","用英语食物创新短文区分试验结果和推广预测","6-24","推广保证/试吃结果/1","meal","At a ~trial~, 7 of 10 liked it.","It ~may~ sell well.","Seven liked it in this trial.","It will sell well in every shop.","7 人是已测结果，may 提示销量仅是预测。"],["cake+happy*7","store+missing","cake+@10","store*3","happy*7","store+money"],["in this trial","in every shop"]);
  scope(["english.collect-icebreaker-preferences-with-consent-and-evidence","用英语确认可分享的共同点并写清同伴自述与观察","6-25","印象相似/双方确认/1","chat","I ~like maps~. I saw Jo draw.","Jo says, “~I like maps~, too.”","We both like maps.","We both love drawing.","两人明确说到喜欢地图。看到画画还不能确定喜好。"],["map+art","speaking+map","pair+map","art+eye","map+heart","art+heart"],["like maps","love drawing"]);
  scope(["english.describe-a-food-variation-with-origin-and-observation","比较食物的不同做法时分清观察和起源依据","6-26","做法/起源/0","meal","~Here~ they steam these buns.","~Next door~ they bake them.","The cooking methods differ.","Steamed buns were invented here.","蒸和烤可以直接比较，发源地还需历史资料。"],["steam","oven","steam+oven","clock+home","steam+oven","steam+flagPin"],["methods differ","invented here"]);
  scope(["english.explain-a-river-city-relationship-from-english-evidence","用英语说明一条河流与城市的关系及其证据","6-27","位置关系/建城原因/0","map","Our map shows a ~river~.","It runs ~through~ our town.","The river crosses the town.","The river made people build it.","地图支持空间关系。建城动机要另外找材料。"],["map+river","townRiver","river+town","idea+town","townRiver","town+tool"],["crosses the town","made people build it"]);
  scope(["english.fltrp-seven-lower-distinct-fun-examples","在英语说理段落中判断共同活动怎样支持交友观点","6-28","保证交友/提供机会/1","people","~At choir~ we work together.","I ~met~ two new friends there.","Choir can help us meet people.","Everyone at choir makes friends.","用个人经历说明共同活动提供相识的机会。"],["choir","pair+heart","choir+speaking","choir+crowd","choir+pair","crowd+heart"],["can help","Everyone"]);
  scope(["english.fltrp-seven-lower-distinct-leisure-chart","从英语休闲调查条形图中核对范围与排名","6-29","所有城市/本组排名/1","bars:9:6:3","~Club poll~ · Read 9, swim 6.","Draw ~3~. One vote each.","Reading leads in this poll.","Reading leads in every city.","9 高于 6 和 3。统计对象是参加这次投票的社团成员。"],["book+@9+pool+@6","art+three","group+list","town*4","book+trophy","book+globe"],["in this poll","in every city"]);
  scope(["english.fltrp-seven-lower-distinct-signature-dish","用英语从餐馆介绍中找招牌菜的依据","6-30","菜单标注/价格高低/0","meal","~House special~ · Bean soup $4","Fish $9 · Rice $2","Bean soup is the house special.","Fish is the house special.","house special 直接标出招牌。最贵的鱼没有这个标记。"],["star+soup","fish+rice","labels+star","money+up","star+soup","star+fish"],["Bean soup","Fish"]);
  scope(["english.fltrp-seven-lower-distinct-training-log","给英文运动报道中的长期投入与比赛表现分别找依据","6-31","比赛成绩/训练经历/1","sport","She ~trained for six years~.","She ~came second~ today.","Six years show long practice.","Second place shows six years.","时长说明投入，名次说明今天的比赛表现。"],["runner+@6yrs","medal+@2","runner+week","medal","runner+@6yrs","medal+@6yrs"],["long practice","Second place"]);
  scope(["english.fltrp-seven-upper-distinct-first-morning","用英语从开学准备图中分清眼前活动和人物猜想","6-32","眼前动作/未来计划/0","book","I ~see~ Kai packing books.","~Maybe~ he will go to school.","Kai is packing books.","Kai is certainly off to school.","图片中的装书动作有依据。maybe 后的去向仍是猜想。"],["book+bag","idea+school","eye+book","idea+school","bag+book","school+runner"],["is packing","certainly off"]);
  scope(["english.fltrp-seven-upper-distinct-new-evidence","用英语区分动物博客中的资料发现与回到现场的观察","6-33","资料/现场/1","lens","A book ~says~ foxes live here.","Back at the park I ~saw tracks~.","I saw tracks in the park.","I saw a fox in the park.","书上说有狐狸，亲眼所见是足迹，足迹归属仍待核实。"],["book+fox","park:track","eye+track","book+fox","park:track","park:fox"],["saw tracks","saw a fox"]);
  scope(["english.fltrp-wusi-seven-lower-distinct-smart-city-idea","给英语智慧城市讨论区分原文例子和个人补充设想","6-34","原文实例/个人设想/0","screen","The ~article~ shows smart lights.","~I'd add~ a robot bus.","Smart lights are in the article.","The article shows a robot bus.","I'd add 引出个人补充，不能算到原文里。"],["book+lit","idea+bus","book+eye","idea+bus","book+lit","book+bus"],["Smart lights","a robot bus"]);
  scope(["english.fltrp-wusi-seven-upper-distinct-fable-moral","依据英文寓言结局判断哪条教训有行动支持","6-35","结局支持/无关口号/0","book","A bird ~freed~ a trapped mouse.","Later the mouse ~helped~ the bird.","Kindness can come back.","Speed always wins.","先救助，后得到帮助，两次行动共同支持回报的教训。"],["bird+mouse","mouse+bird","heart+loop","speed","bird+mouse+heart","trophy+speed"],["Kindness","Speed"]);
  scope(["english.fltrp-wusi-seven-upper-distinct-first-person-account","读英文亲历者口述分清个人经历和集体状况","6-36","全体情况/个人经历/1","chat","“~I~ crossed the bridge on foot.”","“~I~ got home at nine.”","The speaker walked across.","Everyone crossed on foot.","第一人称只报告讲述者自己的经历。"],["bridge+child","home+#9","child","crowd","bridge+child","bridge+crowd"],["The speaker","Everyone"]);
  scope(["english.rebut-a-food-myth-with-the-texts-scope-and-qualification","用英文材料的限定条件改写笼统的饮食说法","6-37","所有饭菜/这份做法/1","meal","~In our soup~, beans add flavour.","We ~sometimes~ use less salt.","We sometimes cut salt here.","Every dish needs less salt.","同时保留菜品和频率，不能推出所有菜都要少放盐。"],["soup+bean","marks+salt","soup+bowl","table*3","marks+salt","table+salt"],["sometimes","Every dish"]);
  scope(["english.yilin-seven-upper-distinct-lifestyle-notes","核对英语生活记录中的人物、习惯及频率限定","6-38","经常/每一天/0","clock","Ivy ~often~ walks to school.","On Friday she ~took the bus~.","Ivy often walks to school.","Ivy walks to school every day.","often 允许例外，周五乘公交就给出一个例外。"],["road:child+school","road:bus+@Fri","marks","week","road:child+marks","road:child+week"],["often","every day"]);
  scope(["english.accept-a-future-interview-inference-only-with-its-supported-scope","从英语未来访谈推断观点时保留原话范围","6-39","可能/保证/0","chat","“~I think~ some cars ~may~ fly.”","“It could take years.”","The speaker sees a possibility.","All cars will fly next year.","I think 和 may 都留下余地，原话还把数量限在 some。"],["sky:car+missing","week+loop","car+missing","car+ok","sky:car+ask","sky:car*4"],["a possibility","will fly next year"]);
  scope(["english.bnu-eight-lower-reading-animal-signals","依据英文动物行为描述给推断加上限制","6-40","确定原因/可能解释/1","animal","A cat ~ran~ as the bell rang.","It ~may~ have been afraid.","It may have been afraid.","The bell certainly scared it.","动作和铃声同时出现，害怕是可能的解释。"],["cat+bell","nervous+missing","idea+cat","bell+ok","cat+nervous+missing","bell+nervous+ok"],["may","certainly"]);
  scope(["english.bnu8l-explain-what-a-communication-example-proves-and-where-it-stops","说明英语举例具体支持了什么及结论能推到哪里","6-41","每位乘客/这个例子/1","road","A new path saved ~me~ time.","~My trip~ took ten minutes less.","This path saved me ten minutes.","It saves everyone ten minutes.","事例支持这一次个人体验，其他人的路线和速度可能不同。"],["road:child+clock","minus+@10min","child+route","crowd+route","child+@−10min","crowd+@−10min"],["saved me","saves everyone"]);
  scope(["english.bnu8l-test-a-language-learning-debate-claim-with-a-matching-translation-case","用同一任务的试例核对英语辩论中的翻译主张","6-42","同一句测试/所有翻译/0","screen","~Same line~ · A missed “not”.","B ~kept~ the negative.","B kept the meaning of “not” here.","B always translates perfectly.","比较双方处理同一句否定词的结果，只能说明这一次。"],["@A+@not+mute","@B+@not+ok","note+once","pages*3","@B+@not","@B+ok*3"],["here","always"]);
  scope(["english.compare-money-forms-by-exchange-and-storage-constraint","从英文资料比较直接交换和不同支付媒介的适用条件","6-43","条件相合/普遍通用/0","work","Jo ~wants rice~. I want her tea.","I have rice. This shop takes ~cash~.","Jo and I can swap rice for tea.","Every shop accepts tea as cash.","两人恰好互需才适合直接交换，商店收现金是另一条规则。"],["tea+rice","store+banknote","tea+rice","store*3","tea+loop+rice","store+tea"],["can swap","Every shop"]);
  scope(["english.distinguish-an-english-tradition-account-from-dated-evidence","区分英语节俗来历传说与有日期的习俗记录","6-44","传说情节/有日期的记录/1","book","A ~legend~ tells of a magic lamp.","A ~1920 diary~ mentions a parade.","The diary records a parade.","The diary proves the magic story.","日记只记载游行，不能用它证明传说的情节。"],["book+lamp","@1920+flags","@1920+note","book+idea","note+flags","note+lamp+ok"],["records a parade","proves the magic story"]);
  scope(["english.distinguish-first-observed-growth-from-germination-time-in-english","用英语区分第一次记录到出芽和变化何时发生","6-45","首次发现/精确发生时间/0","plant","At ~8~ there was no shoot.","At ~10~ I first saw a shoot.","I first saw it at ten.","It came up at exactly ten.","两次观察之间有间隔。十点是第一次看见的时刻。"],["#8+germ","#10+sprout","eye+#10","clock+sprout","#10+eye+sprout","#10+sprout"],["first saw","came up at exactly ten"]);
  scope(["english.fltrp-eight-lower-distinct-farewell-scene","从英语告别演讲开场判断时机和回忆范围","6-46","毕业时回望/入学时计划/0","chat","~Today we graduate~.","I recall ~our first school trip~.","The speaker recalls a trip.","The speaker predicts every trip.","开头确定毕业时刻，回忆的范围是第一次学校旅行。"],["school+medal","bus+idea","school+loop","bag+idea","idea+bus","bus+week"],["recalls a trip","predicts every trip"]);
  scope(["english.fltrp-eight-lower-distinct-scientist-common","从英文科学家简介中找出有资料支持的共同点","6-47","记载共同点/推测共同点/0","book","A studied birds ~outdoors~.","B took notes ~in the field~.","Both worked in the field.","Both studied the same birds.","outdoors 和 in the field 都支持实地工作，B 的研究对象尚不清楚。"],["park:boy+bird","park:girl+note","park:pair","bird+pair","park:pair","park:bird+pair"],["in the field","the same birds"]);
  scope(["english.fltrp-eight-upper-distinct-crowd-reading","读英语社交场景图时给不确定的感受留余地","6-48","确切内心/可能感受/1","people","A guest ~looks down~.","Her hands are ~still~.","She might be shy.","She is certainly angry.","姿态可以观察到。感受需要本人说明，用 might 留出其他解释。"],["crouch","palm","crouch+missing","heart+clue","nervous+missing","angry+ok"],["might","certainly"]);
  scope(["english.fltrp-eight-upper-distinct-paired-scenes","比较英文灾害题材的两幅图并标出推测","6-49","可见变化/确定原因/0","map","~Before~ · We see a bridge.","~After~ · Part is ~under water~.","Water now covers part of it.","A storm destroyed the bridge.","图里能看到淹没，桥是否损坏及原因都需另查。"],["lake:bridge","submerged","eye+bridge","wind+idea","submerged","brokenBridge"],["covers part","destroyed"]);
  scope(["english.fltrp-wusi-eight-upper-distinct-digital-audience","区分英文数字展览说明中的记录保存与扩大观看范围","6-50","自动吸引访客/提供观看途径/1","screen","They ~saved scans~ of old art.","Visitors ~can view~ them online.","Online viewing is possible.","All visitors now use the site.","扫描留档，在线提供观看途径。使用人数要看访问记录。"],["mural+laptop","laptop+eye","laptop+open","laptop+crowd","mural+laptop","laptop+crowd"],["is possible","All visitors"]);
  scope(["english.kepu8-learner-preserve-purpose-and-owner-in-an-al-adjective-phrase","用 -al 形容词区分学习材料的用途、范围和内容","6-51","地理范围/用途/1","book","The ~national~ site has maps.","It offers ~educational~ films.","Educational describes a purpose.","Educational means nationwide.","educational 指用于教育，national 才表示国家范围或层级。"],["map+laptop","film+book","film+book","map+town","film+teacher","film+map"],["a purpose","nationwide"]);
  scope(["english.kepu8-lower-limit-a-conclusion-about-computers","从英语电脑发展资料中提炼有数据支持的结论","6-52","两台样机/所有新电脑/0","screen","A ran the ~same test~ in 8 s.","B ran it in ~5 s~.","B took three seconds less.","Every new computer is faster.","只比较相同测试的两条记录，8 减 5 等于 3。"],["laptop+@8s","laptop+@5s","laptop*2","laptop*4","@B+@−3s","laptop*3+speed"],["three seconds less","Every new computer"]);
  scope(["english.ljpep-eight-upper-distinct-cautious-words","改写英语科普判断题时保留 some 与 may 的范围","6-53","部分且可能/全部且必然/0","plant","~Some~ plants ~may~ lose leaves.","Cold is one possible cause.","Some may lose leaves.","All plants must lose leaves.","some 限定对象，may 说明有这种可能性。"],["plant+leaf","cold+missing","leaf+missing","leaf*6","plant+missing","leaf*6+ok"],["Some may","All plants must"]);
  scope(["english.ljpep-eight-upper-distinct-counterexample","辨认英语沙漠说明中的反例究竟推翻了哪一种概括","6-54","几乎不下雨/一定炎热/1","sun","~Some deserts are cold~.","They still get ~little rain~.","Not all deserts are hot.","All deserts get lots of rain.","寒冷沙漠是对全部炎热的反例，少雨这一点没有被推翻。"],["desert:cold","desert:drop","desert:cold","desert:beam","desert:snowflake","rain:dunes,0,0,.83"],["Not all deserts are hot","lots of rain"]);
  scope(["english.pep8-turn-a-brochure-research-question-into-a-supported-caption","用英语资料卡回答研究问题并保留证据范围","6-55","这块样地/整个地区/0","plant","We counted trees in ~Plot 2~.","Of 10 trees, ~6~ were pines.","Six in Plot 2 were pines.","Most trees in town were pines.","分子和分母都来自第二块样地，不能换成全镇。"],["@2+tree","pine*6+tree*4","@2+map","town+map","pine*6+@2","town+pine*5"],["in Plot 2","in town"]);
  scope(["english.renai8l-retain-place-and-speaker-qualifiers-in-an-english-cultural-summary","复述英语文化材料时保留地区、人数和叙述者限定","6-56","全国/说话人的村子/1","chat","“~In my village~, ~some~ families","make lanterns in winter.”","Some local families make them.","Every family in the country does.","叙述者只谈本村的一些家庭，不能扩大到全国。"],["home+family","winter:lantern","home+family","town+crowd","home+lantern","town+lantern*4"],["Some local families","Every family"]);
  scope(["english.sh8-body-compare-two-eye-contact-guidelines-without-merging-audiences-or-geographic-scopes","对读英语礼仪材料时保留具体场景和限定词","6-57","这次拜访/所有地区/0","work","~In this home~, guests ~usually~","leave shoes at the door.","Guests here usually do this.","All visitors everywhere must do it.","in this home 限定场景，usually 留有例外。"],["home+friends","shoes+door","home+marks","globe+week","home+shoes","globe+shoes*4"],["here usually","everywhere must"]);
  scope(["english.sh8-body-explain-a-visitor-s-explicit-reason-separately-from-a-staff-member-s-impression","分别说明别人怎样理解表现与到访者确认的理由","6-58","旁人的解释/本人确认/1","chat","We ~thought~ he was bored.","He ~said~, “I was tired.”","He said he was tired.","He said he was bored.","thought 标出旁人的判断。本人确认的理由是疲倦。"],["idea+bored","speaking+tired","speaking","idea","tired+talk","bored+talk"],["tired","bored"]);
  scope(["english.sh8-comics-compare-firsts-by-medium-region-and-film-length-scope","比较动画史上的“第一”时，把地域、片长和制作方式的范围写全","6-59","省内长篇定格/全球所有形式/0","screen","The province’s first ~feature-length~","~stop-motion~ film here.","First stop-motion feature in this province.","The world's first animated film.","保留省内、长篇和定格三个条件。这里是虚构展签用语。"],["film+map","film+camera","film+map","globe+film*3","map+film+once","globe+film+once"],["in this province","world's first"]);
  scope(["english.sh8-imagine-attach-a-because-clause-to-the-belief-it-supports-rather-than-the-unconfirmed-event","给因为句接上有来源的判断并保持事件证据范围","6-60","一段路况/整个城市/0","road","The ~route report~ says:","Ice blocked ~Hill Road~.","Hill Road closed because of ice.","All roads closed because of ice.","路况报告点名了 Hill Road，because of 后写该路段的原因。"],["route+radio","road:ice+mountain","road:mountain","town+allRoads","road:ice+shut","allRoads+shut"],["Hill Road","All roads"]);
  scope(["english.sh8-wildlife-pair-a-protection-achievement-claim-with-a-record-of-its-effect","从保护行动和已有观测分辨哪条英语陈述有成果依据","6-61","行动数量/观测结果/1","plant","We ~built~ six nest boxes.","We ~recorded~ birds in two.","Birds used two of the boxes.","All six had nesting birds.","建成六个是行动记录，观察到鸟的只有两个。"],["nestBox*6","usedBox*2","usedBox+eye","nestBox+tool","usedBox*2","usedBox*6"],["used two","All six"]);
  scope(["english.she54-eight-upper-distinct-evidence-bins","把英文研究记录分配给对应的观点并判断证据限度","6-62","直接证明原因/记录同时变化/1","bars:4:6","~Same site~ · Trees grew taller.","Bird counts ~rose from 4 to 6~.","Both rose during this study.","Tree height caused the rise.","记录支持两项同时增加，其他因素没有排除。"],["tree+tallPlant","bird*4+bird*6","list+up","idea+tree","tree+up+bird","tree+arrow+bird"],["Both rose","caused"]);
  scope(["english.she54-eight-upper-distinct-opinion-plan","为英语观点文安排理由和对应事例并检查结论范围","6-63","有时能帮助/保证人人受益/0","book","A ~reading pair~ shares ideas.","~I~ learnt a word from my partner.","A partner can help with words.","Partners teach everyone every word.","一个人学会一个词是例证，支持“有可能帮助”。"],["pair+talk","book+idea","pair+book","crowd+dictionary","book+pair","dictionary+crowd"],["can help","everyone every word"]);
  scope(["english.yilin-eight-upper-distinct-narrator-time","根据英文第一人称经历区分听见声音与后来确认的事实","6-64","先听后证实/当时看见/0","night","I ~heard~ a knock in the dark.","~Later~ Jo said, “I knocked.”","I heard it before Jo told me.","I saw Jo knock in the dark.","先听见声音，后来才由 Jo 的话确认，叙述者没说亲眼看见。"],["night:ear+door","speaking+door","ear+talk","eye+door","night:ear+door","night:eye+girl"],["heard it","saw Jo"]);
  scope(["english.yl-eight-limit-solar-term-claims-to-observed-years","给英文节气调查结论保留地点和年份范围","6-65","每年全国/一地一年/1","sun","~Town A~ · Spring survey, ~2024~.","Three families flew kites.","Three did so here in 2024.","All towns do so every spring.","调查标出了地点和年份，不能推广到全国历年。"],["town+@2024","family*3+kite","town+oneDay","town*3+week","@2024+kite","town*3+kite"],["here in 2024","All towns"]);
  scope(["english.classify-listening-claims-as-supported-contradicted-or-not-given","从英语听力记录区分原话支持、反证和未提及","6-66","明确否定/没有提及/0","chat","“I came by bus, ~not by car~.”","“I left at six.” ~No fare given~.","The speaker ruled out a car.","The speaker ruled out a fare.","not by car 是反证。没谈票价不代表免费。"],["bus+car+mute","#6+money+missing","car+mute","money+missing","car+mute","money+mute"],["a car","a fare"]);
  scope(["english.distinguish-a-conservation-organization-from-a-risk-register","在英语保护报告中区分行动来源和物种风险评估","6-67","行动记录/风险评估/0","lens","A ~club report~ lists 5 cleanups.","No ~risk review~ is attached.","The club reports five cleanups.","The species is now out of danger.","清理次数能核对，物种风险要另看评估。"],["list+bin*5","test+missing","list+bin","test+clue","bin*5","bird+ok"],["five cleanups","out of danger"]);
  scope(["english.fltrp-nine-upper-distinct-cultural-evidence","从英语出土物说明判断文化交流推论的范围","6-68","直接确定路线/提供交流线索/1","museum","Two sites had ~similar~ bowls.","No travel record ~survives~.","The bowls may suggest contact.","They prove the exact trade route.","相似器物提供交流线索，路线还要其他证据。"],["bowl*2","route+missing","bowl+missing","map+route","bowl*2+missing","route+ok"],["may suggest","prove"]);
  scope(["english.fltrp-wusi-nine-distinct-belief-clues","从英语受挫自述辨认暂时困难和固定自我评价","6-69","永久能力/这次表现/1","sport","“I missed ~today's~ shot.”","“I'll ~practise~ again.”","I missed one shot today.","I can never play well.","一次未中有时间边界，never 把它变成永久的结论。"],["ball+goal+mute","runner+loop","ball+oneDay","ball+week","goal+mute+oneDay","ball+mute+week"],["one shot today","never"]);
  scope(["english.fltrp-wusi-nine-distinct-rock-evidence","在英文遗址游记中辨别目击形态与用途推测","6-70","眼前形态/确定用途/0","museum","We ~saw~ a round pit.","It ~might~ have held water.","The pit was round.","It certainly held water.","round 是看到的形状。might have 表明用途只是推想。"],["hole+eye","hole+drop+missing","hole+eye","hole+drop","eye+hole","hole+water"],["was round","certainly held water"]);
  scope(["english.identify-a-museum-test-by-the-evidence-it-records","按检验记录的证据类型解读英文藏品说明","6-71","材质检验/作者身份/0","lens","The lab ~identified silver~.","The maker's name is ~missing~.","The test identified silver.","The test identified the maker.","检验结果回答材质，不能补上缺失的署名。"],["test+silver","child+missing","silver+clue","child+clue","test+silver","test+child"],["silver","the maker"]);
  scope(["english.infer-a-presenters-stance-from-observable-details","根据说话人的措辞判断态度并找到支持的细节","6-72","强烈反对/谨慎赞成/1","chat","“I ~like~ this plan, ~but~","let's ~test~ it first.”","The speaker favours a trial.","The speaker rejects the plan.","like 表示认可，but 后加入先试验的条件。"],["heart+note","test+once","heart+test","note+mute","note+test","note+mute"],["favours a trial","rejects the plan"]);
  scope(["english.interpret-an-english-dna-analogy-and-limit-a-trait-claim","读英语 DNA 科普说明并限定性状推断","6-73","可能有影响/由一项决定/0","book","Genes ~can influence~ height.","Other factors ~also~ matter.","Genes can affect height.","DNA alone fixes everyone's height.","can 和 also 保留多种影响因素，alone 取消了第二句信息。"],["height+idea","plus+missing","height+plus","height+once","height+idea","height+lock"],["can affect","alone fixes"]);
  scope(["english.keep-a-teenage-talk-claim-within-the-speakers-evidence","从英语成长话题分清观察范围、建议与概括","6-74","所有人必须/个人建议/1","people","~In my group~, breaks helped.","You ~could~ try a short break.","The writer suggests a break.","Everyone must take a break.","小组观察引出 could 建议。没有足够依据把它改成命令。"],["group+clock","speaking+clock","speaking+idea","crowd+sign","clock+idea","clock+crowd+sign"],["suggests","must"]);
  scope(["english.pep-nine-upper-distinct-concert-prediction","从英文演出讨论区分已公布的消息与节目猜测","6-75","确定演出内容/已公布时间/1","screen","~Poster~ · Show starts at 7.","“~Maybe~ there will be a dance.”","Seven is the announced start.","A dance is on the poster.","时间来自海报，舞蹈只是讨论中的猜测。"],["labels+#7","dance+missing","labels+#7","dance+ok","stage:#7","labels+dance"],["Seven","A dance"]);
  scope(["english.read-school-pathway-labels-with-local-scope","从英语资料中识别学校类型、课程路径与适用地区","6-76","当地课程/全国必修/0","book","~Local arts schools~ offer drama.","Students ~can choose~ it.","Drama is an option there.","All schools require drama.","local 和 arts schools 限定学校，can choose 表明可选。"],["school+mask","mask+fork","mask+fork","school*3+lock","mask+school","mask+school*3"],["an option","require"]);
  scope(["english.see-an-action-in-progress-without-assuming-its-end","从 see somebody doing 判断目击片段能证明什么","6-77","目击片段/全过程/0","lens","I ~saw Jo painting~ at noon.","I ~left~ a minute later.","Jo was painting when I saw her.","I saw her finish the painting.","saw Jo painting 指看到她正在画，不能断定也看到完成。"],["#12+art","child+door","eye+once","eye+week","brush+girl","mural+ok"],["was painting","finish the painting"]);
  scope(["english.separate-a-reported-accusation-from-a-confirmed-finding","区分英语报道中的指控、审核和已证实的结论","6-78","结论已定/仍在审核/1","page","A team ~claims~ a rule was broken.","The review is ~still open~.","A claim is under review.","The report proves a breach.","claims 标出说法的来源，审核尚未结束。"],["team+talk","note+clue","clue+clock","test+ok","note+clue","note+ok"],["under review","proves"]);
  scope(["english.sflep-nine-lower-retain-a-news-reports-maximum-and-source","英文新闻摘要中保留研究来源并区分 as much as 所示高值和平均值","6-79","所报高值/平均数/0","bars:3:5:8","~Lab notes~ · 3, 5 and 8 cm.","Growth was ~as much as~ 8 cm.","The lab reports a high of 8 cm.","The mean growth was 8 cm.","三条记录中 8 最大。取平均需要三项之和除以 3。"],["@3+@5+@8","@8+up","height+up","height+scale","@8+up","@8+scale"],["a high of","mean growth"]);
  scope(["english.sh9-appendix-apply-author-date-and-purpose-to-a-specific-website-claim","按页面用途、署名和更新日期判断网页能证明什么","6-80","今天的开放状态/当次公告/1","screen","~Museum team~ · Visit notice","~May 2023~ · East gate shut.","The team reported a closure then.","The gate is still shut today.","有署名和时间的旧公告能证明当时发布的消息，今天需看更新。"],["museum+note","@2023+shut","@2023+note","oneDay+clock","@2023+shut","@Now+shut"],["then","still shut today"]);
  scope(["english.sh9-family-ask-a-neutral-tradition-survey-question-and-report-only-the-interviewed-sample","提出中立的英语家庭传统问句并限定调研结论","6-81","受访家庭/全部家庭/0","people","“~What, if anything~, do you do?”","~4 of 6~ families make soup.","Four surveyed families do this.","Every family makes soup.","中立提问允许回答没有习惯。结论保留调查样本。"],["mic+ask","soup*4+family","family*6","town+crowd","soup*4","town+soup*4"],["surveyed families","Every family"]);
  scope(["english.sh9-family-infer-a-traditions-frequency-only-from-a-recurring-expression","用英语重复频次线索归类传统并保留未注明情况","6-82","固定每年/只知一次/1","clock","“We had tea ~last year~.”","No words like ~every year~.","Tea last year is confirmed.","Tea is an annual tradition.","last year 只确认一次，重复频次未注明。"],["tea+oneDay","week+missing","oneDay","week","tea+oneDay","tea+week"],["last year","an annual tradition"]);
  scope(["english.sh9-food-revise-a-restaurant-recommendation-to-match-one-documented-visit","根据一次就餐记录修订英文推荐及其范围","6-83","本人此次体验/所有顾客/0","meal","“~Yesterday~ I tried the noodles.”","“~I liked~ them.”","I enjoyed the noodles yesterday.","Every diner will like them.","推荐可以说明自己的感受，保留时间和说话人。"],["child+noodles","speaking+heart","child+oneDay","table+crowd","child+noodles+heart","crowd+noodles+heart"],["I enjoyed","Every diner"]);
  scope(["english.sh9-food-separate-a-drink-labels-addition-claim-from-what-the-interviewer-actually-found","按纸面模拟饮品采访区分标注与已核实的事实","6-84","独立检验/采访转述/1","chat","“The ~label~ says orange juice.”","“We ~haven't checked~ it.”","They report the label's words.","They verified the contents.","说话人只转述标签，第二句明确没有另行核实。"],["labels+juice","test+missing","labels+talk","test+clue","juice+labels","juice+test"],["report","verified"]);
  scope(["english.sh9-great-keep-first-observation-and-later-use-in-different-evidence-stages","读英语发现史时分别标初次观察和后续推广","6-85","初见日期/推广日期/1","clock","~1951~ · First noted in a diary.","~1960~ · Widely used at school.","Wide use is recorded in 1960.","Wide use began in 1951.","日记初次记载和大范围使用属于两个阶段。"],["note+@1951","school+@1960","school+crowd","note+once","school+@1960","school+@1951"],["recorded in 1960","began in 1951"]);
  scope(["english.sh9-leisure-preserve-might-in-an-english-note-on-a-games-origins","转述休闲史注释时保留时间不确定性和证据范围","6-86","大约年代/确切日期/0","clock","Photo note · ~around 1930~","Children ~here~ played a game.","Local play around 1930 is shown.","The game began here in 1930.","around 表示概数。一张照片也不能直接确定活动起源。"],["photo+@≈1930","pair+ball","photo+@≈1930","oneDay+@1930","photo+ball+@≈1930","@1930+ball+once"],["around 1930","began here in 1930"]);
  scope(["english.sh9-leisure-turn-a-studio-narrative-into-an-interview-without-adding-private-feelings","把演播故事改写成英文采访并保留说话视角与证据","6-87","采访者目睹/受访者讲述/1","chat","~Host~ · What did you hear?","~Guest~ · I heard a bell.","The guest reports a bell.","The host heard the bell.","直接引语中的 I 指受访者。改写时标出消息来源。"],["mic+ask","speaking+bell","ear+speaking","mic+eye","speaking+ear+bell","mic+ear+bell"],["The guest","The host"]);
  scope(["english.sh9-love-distinguish-a-characters-belief-from-the-visible-event-that-prompted-it","读英文故事时分开可见物件变化与人物自己的推想","6-88","可见变化/推测原因/0","night","The light ~went out~.","“~Maybe~ the wind did it.”","The light went out.","The wind definitely did it.","灯灭可以确认。maybe 提出的原因还需证实。"],["unlit","wind+missing","eye+unlit","wind+idea","unlit","wind+unlit+ok"],["went out","definitely did it"]);
  scope(["english.sh9-twain-link-a-biographical-experience-to-a-fictional-setting-without-claiming-a-copy","用英语传记说明创作素材来源并保留虚构界限","6-89","传记事实/小说全貌/0","book","The writer ~used her village~.","She ~invented~ the hero.","Her village inspired the story.","The whole story is a true account.","素材有现实来源，人物仍可以虚构。"],["home+book","idea+child","home+eye","book+ok","home+book","book+ok"],["inspired","a true account"]);
  scope(["english.she54-nine-lower-speech-evidence","用英语演讲的原句检验判断是否改变了范围","6-90","每个人/在场的一些人/1","chat","“~Some of us here~ came early.”","“Thank you for helping.”","Some people here arrived early.","Everyone in town arrived early.","保留 some、us 和 here，避免替换人数和地点。"],["group+clock","speaking+heart","group","town+crowd","clock+group","clock+town+crowd"],["Some people here","Everyone in town"]);
  scope(["english.yilin-nine-upper-distinct-influence-not-fate","在英语性格短文中识别举例与有限结论","6-91","一次助人表现/永远如此/0","people","Bo ~once~ helped a new pupil.","He showed her the classroom.","Bo was helpful that day.","Bo always helps everyone.","由具体事例评价当天的表现。always 和 everyone 超出事例。"],["pair+once","room:pair+desk","oneDay+child","week+crowd","oneDay+pair","week+crowd"],["that day","always"]);

  // Supporting events and the judgement they are paired with.
  story(["english.sh54-nine-match-a-craft-claim-to-specific-work-in-two-profiles","比较两则英语人物短文中支持同一品质的不同做法","23-0","3","两件事里的共同品质/people/book","Jo ~guided~ a new pupil.","Lee ~lent a book~ to a classmate.","Both were helpful.","Both ran a race.","带路和借书虽是两种行动，都对同学有帮助。"],["pair+school","pair+book","pair+heart","runner*2"],["helpful","ran a race"],"事例");
  story(["english.yilin-eight-upper-distinct-friend-poem","用英语友情小诗中反复出现的行动概括人物品质","23-1","3","反复出现的行动/chat/chat","At lunch, you ~listened~ to me.","After school, you ~listened~ again.","A patient listener.","A fast runner.","两次都愿意倾听，反复的行为支持人物评价。"],["table+ear","school+ear","ear+clock","runner+speed"],["A patient listener","A fast runner"],"再次");
  story(["english.shanghai6-life-dates-versus-event-date","在英文人物展板上分清生卒年和事迹发生年","23-2","2","哪条记录标出了事迹年份？/clock/book","Her life · 1902 to 1987","She ~opened a school in 1940~.","She founded it in 1940.","She founded it in 1902.","生卒年只是生命的范围，开办学校要找明确的动作和日期。"],["@1902+@1987","school+@1940","@1940+school","@1902+school"],["in 1940","in 1902"],"年代");
  story(["english.friend-hobby-quality-evidence","用朋友的具体行动说明品质","23-3","1","一位体贴的朋友/meal/people","He ~saved me a seat~ at lunch.","He is tall.","He was thoughtful.","He was careless.","留座是考虑到朋友的具体举动，身高与评价无关。"],["table+chair","boy+height","chair+heart","chair+broken"],["thoughtful","careless"],"细节");
  story(["english.beijing-six-upper-tell-a-role-models-work-from-a-pupils-goal","从英语榜样介绍区分人物贡献和学生自己的志向","23-4","1","榜样已经做过的事/book/chat","Mia ~made free books~ for children.","I hope to do the same.","Mia helped young readers.","I have made the books.","署名人物的行动与介绍者自己的志向要分开。"],["child+book+@free","idea+book","child+book","boy+book+ok"],["Mia helped","I have made"],"主语");
  story(["english.pep-four-upper-original-draw-or-tell","区分能画在肖像上的特征与要用事例说明的品质","23-5","2","哪条证据能说明慷慨？/people/meal","She wears a blue hat.","She ~shared her only cake~.","She was generous.","Her hat proves kindness.","外表可画进肖像，慷慨要由分享行动支持。"],["girl+blueCap","cakeHalf+pair","pair+cakeHalf","blueCap+heart"],["generous","hat proves kindness"],"行动");
  story(["english.jieli5b-holiday-explain-a-characters-kindness-with-a-seen-action-instead-of-a-label","用人物具体做过的事解释互相分享的评价","23-6","3","互相分享/work/book","Bo ~gave Jo a pen~.","Jo ~lent Bo a book~.","They shared with each other.","Only Jo shared.","两件事中的给予者与接受者交换了位置。"],["@Bo+pen+@Jo","@Jo+book+@Bo","pen+loop+book","@Jo+book"],["with each other","Only Jo"],"互赠");
  story(["english.beijing-six-upper-support-a-tribute-with-a-dated-detail","用带年份的英语传记细节说明一位人物的坚持","23-7","3","从年份看坚持/clock/book","In 2012 her first design ~failed~.","In 2013 she ~tried again~.","She kept trying.","She gave up in 2012.","一次失败之后还有带年份的新尝试，才体现坚持。"],["@2012+art+mute","@2013+art+loop","art+loop","art+stop"],["kept trying","gave up"],"年代");
  story(["english.trace-a-change-of-mind-in-a-short-chores-story","从英语故事的前后行动说明家务态度怎样改变","23-8","3","家务态度前后如何变化？/people/meal","At first I ~refused to cook~.","Later I ~offered to help~.","I became more willing.","I always refused.","把先前拒绝和后来主动提出帮助放在一起看。"],["oven+mute","oven+palm","palm+heart","oven+mute+week"],["became more willing","always refused"],"先后");
  story(["english.yilin-6u-neighbour-story","用邻里间的具体小事说明选写谁","23-9","2","邻里互助的人物事例/road/people","Ben lives nearby.","May ~carried bags for a neighbour~.","May helped a neighbour.","Ben carried the bags.","住得近只交代关系，人物事例需要实际帮忙动作。"],["@Ben+home","@May+bag+elder","@May+bag+heart","@Ben+bag+elder"],["May helped","Ben carried"],"主语");
  story(["english.yilin-6u-race-finish","找出比赛受阻后仍然完成的证据","23-10","3","受阻后仍然完赛/sport/road","His shoe ~came off~.","He put it on and ~finished~.","He continued after trouble.","He left the race.","同时保留意外和继续完成比赛的行为。"],["runner+loose","runner+finish","loose+arrow+finish","runner+door"],["continued","left the race"],"先后");
  story(["english.festival-duty-profile-with-reader-needs","给节日值守人物短文配上可核的事例","23-11","1","节日值守的事例/clock/night","Rui ~checked tickets on New Year’s Day~.","The streets were bright.","Rui was on duty.","Rui was on holiday.","日期与值守动作都在第一条里，街景无法证明谁在岗。"],["ticket+clue","road:lit*3","ticket+ok","beach:child"],["on duty","on holiday"],"岗位");
  story(["english.fltrp-wusi-seven-lower-distinct-hero-title","把英文人物报道标题里的两个时期分别配上事迹","23-12","3","早年与后来的事迹/plant/book","At twelve he ~planted trees~.","Years later he ~wrote a guide~.","First planting, then writing.","He wrote before he planted.","时间提示和动作不能对调。"],["@12+tree","write+book","tree+arrow+book","book+arrow+tree"],["First planting","wrote before"],"先后");
  story(["english.fltrp-wusi-seven-upper-distinct-legacy-example","用英文人物晚年事迹解释一项评价","23-13","2","晚年仍在学习/clock/book","She grew up on a farm.","At eighty she ~learnt to draw~.","She kept learning.","She stopped at school.","具体年龄与学习行为共同支持晚年仍学习。"],["barn+girl","@80+brush","brush+idea","school+stop"],["kept learning","stopped"],"年龄");
  story(["english.pep-seven-lower-distinct-pet-reasons","在英文动物介绍中用一件事支撑特点判断","23-14","1","哪一件事说明动物警觉？/animal/plant","The dog ~looked up at a faint tap~.","The gate is green.","It noticed a quiet sound.","It slept through the sound.","从轻声和马上抬头建立联系，只评价这次表现。"],["dog+sound","greenGate","ear+sound","dog+sleep"],["noticed","slept through"],"反应");
  story(["english.she54-seven-lower-distinct-honest-action","用英文对话中的实际选择解释诚实","23-15","2","哪项选择体现诚实？/work/meal","He wanted a snack.","He ~gave back the extra change~.","He acted honestly.","He kept the extra money.","主动退回多找的钱比个人愿望更能支持诚实。"],["child+sweet","handBack+coin","coin+handBack","coin+wallet"],["honestly","kept the extra money"],"选择");
  story(["english.she54-seven-upper-distinct-scarce-chance","根据人物前后行为解释机会显得难得时态度为何改变","23-16","3","机会变化与态度/chat/clock","“I ~won't go~,” Jo said at first.","“~Last chance~? I'll go!”","Jo changed her mind.","Jo refused both times.","把拒绝和得知最后机会后的选择进行对照。"],["talk+mute","talk+ok","mute+arrow+ok","mute+arrow+mute"],["changed","refused both times"],"先后");
  story(["english.she54-seven-upper-distinct-strong-mind-evidence","从英文行为证据判断面对挫折的态度","23-17","3","面对挫折/sport/people","His team ~lost~.","He ~asked to practise again~.","He was ready to try again.","He refused to return.","失利本身不能推出态度，还需要失利之后的行动。"],["team+sad","ask+loop","runner+loop","runner+mute"],["try again","refused to return"],"应对");
  story(["english.write-a-team-profile-with-a-verifiable-contribution","写运动队简介时用一项可核行动说明团队表现","23-18","1","团队如何协作？/sport/work","Each runner ~passed the baton~.","They wore blue.","They worked together.","Blue shirts won the race.","队员之间的接棒动作能说明配合，衣服颜色不能说明胜因。"],["runner+relay","blueTop*3","runner+relay+runner","blueTop+trophy"],["worked together","Blue shirts won"],"行动");
  story(["english.yilin-seven-lower-distinct-pet-traits","由英文宠物故事中的重复行为归纳特点","23-19","3","宠物反复做了什么？/animal/clock","On Monday it ~waited by the door~.","On Tuesday it ~waited there again~.","It waited on both days.","It never leaves the door.","两天的同类记录可并列总结，频率仍限于已观察的两天。"],["@Mon+footprint+door","@Tue+footprint+door","footprint+twoDays","footprint+week"],["on both days","never leaves"],"再次");
  story(["english.conversation-attitude-change-compare-before-and-after-evidence","比较对话前后证据判断说话者态度是否变化","23-20","3","态度有没有改变？/chat/chat","“I ~dislike~ the idea.”","“I ~still dislike~ it.”","The view stayed the same.","The speaker now likes it.","still 表示第二次表达仍然延续原来的态度。"],["talk+mute","talk+mute+loop","mute+arrow+mute","mute+arrow+heart"],["stayed the same","now likes"],"先后");
  story(["english.fltrp-eight-lower-distinct-exploration-reflection","在英语探索单元反思中用证据说明探索所需的努力","23-21","3","探索所需的努力/map/lens","We ~checked three routes~.","We ~repeated our measurements~.","We put in effort.","We guessed only once.","比较路线和重复测量是两种能核对的努力。"],["route*3","ruler+loop","map+clue","missing+once"],["put in effort","guessed only once"],"次数");
  story(["english.fltrp-eight-lower-distinct-modesty-detail","从英语科学家传记中的言行判断谦逊品质","23-22","1","哪条言行体现谦逊？/chat/lens","“~My team deserves credit~,” she said.","She kept a notebook.","She shared the credit.","She took all the credit.","主动肯定团队贡献能支持评价，携带记录本与此无关。"],["team+trophy","book","team+trophy","child+trophy"],["shared the credit","took all the credit"],"主语");
  story(["english.fltrp-eight-lower-distinct-team-credit","在英语团队叙事中说明未到终点的成员有何贡献","23-23","1","未到终点的人有什么贡献？/map/road","Lee ~drew the route~ before leaving.","The team wore boots.","Lee helped the team navigate.","Lee did nothing.","给团队提供路线可以独立成为贡献，不以本人到达终点为条件。"],["map+pen","team+shoes","route+team","child+mute"],["helped","did nothing"],"贡献");
  story(["english.fltrp-eight-upper-distinct-support-to-voice","从英文人物报道追踪受鼓励者怎样转而鼓励别人","23-24","3","鼓励怎样传递？/people/chat","A coach ~encouraged Fay~.","Later ~Fay encouraged Jo~.","Fay passed on the support.","Fay received no help.","同一人物从受到鼓励变成鼓励别人，要保留两次行动。"],["coach+heart+@Fay","@Fay+heart+@Jo","coach+arrow+pair","@Fay+mute"],["passed on","received no help"],"传递");
  story(["english.kepu8-lower-profile-support-trait","用故事细节支撑英语人物评语","23-25","2","哪项能解释细心？/work/page","He wore grey gloves.","He ~checked every name twice~.","He checked carefully.","He ignored the list.","every 和 twice 给出核对范围与频次。"],["gloveGrey*2","list+clue*2","list+ok","list+mute"],["checked carefully","ignored the list"],"次数");
  story(["english.kepu8-lower-support-an-inferred-trait-with-an-action","为英语人物内在特点寻找行为依据","23-26","2","内在特点 · 勇于承认问题/people/chat","She has curly hair.","She ~admitted her mistake~.","She owned up to an error.","She hid her mistake.","主动承认可以作行为依据，外貌不说明内在特点。"],["curly","talk+broken","talk+broken","lock+broken"],["owned up","hid"],"言行");
  story(["english.kepu8-lower-turn-a-character-claim-into-a-reading-question","围绕英语文学单元的人物特点提出有证据可查的问题","23-27","1","关于勇气能追问什么？/chat/clock","Jo ~spoke up despite feeling afraid~.","It was Monday.","What did Jo do despite fear?","What colour was the sky?","先提出能回到原文动作核实的问题。"],["nervous+speaking","@Mon+oneDay","nervous+ask","sky:cloud+ask"],["despite fear","What colour"],"追问");
  story(["english.read-an-english-person-s-chronology-without-swapping-facts-and-judgements","读写英语人物材料时分开可核的事迹和评价","23-28","2","哪一条能当作可核事实？/chat/page","I think she is amazing.","She ~published a book in 2018~.","A book came out in 2018.","She is the greatest writer.","评价带有说话人的判断，出版时间可由记录核对。"],["star+heart","book+@2018","@2018+book","book+trophy"],["in 2018","greatest"],"记录");
  story(["english.sflep-eight-upper-match-two-admired-qualities-to-different-examples","给英文榜样介绍中的两种品质各配一件有区别的事例","23-29","3","分别说明耐心和诚实/people/work","She ~explained it five times~.","She ~returned a lost wallet~.","Patient and honest.","Patient and dishonest.","反复解释用来支持耐心，归还钱包用来支持诚实。"],["speaking+@×5","wallet+handBack","ear+wallet+handBack","ear+wallet+lock"],["honest","dishonest"],"两点");
  story(["english.sflep-eight-upper-trim-biographical-details-to-preserve-a-contribution","为英文人物简介删去枝节并按原段顺序保留关键贡献","23-30","3","按原顺序保留两项贡献/plant/book","First he ~built a garden~.","Later he ~taught pupils~ there.","Garden first, then teaching.","Teaching came first.","保留主要动作和时间标记，删去无关装饰。"],["tool+flowerBed","teacher+flowerBed","flowerBed+arrow+teacher","teacher+arrow+flowerBed"],["Garden first","Teaching came first"],"先后");
  story(["english.sh8-heritage-revise-a-craft-profile-using-the-category-that-is-missing","对照英文自查表，补工艺人物文章真正缺少的一类证据","23-31","1","缺少工艺步骤的具体依据/work/chat","She ~joined six strips by hand~.","People admire her work.","Add the joining step.","Add another compliment.","动作、数量和方式能补齐制作过程，称赞仍是评价。"],["palm+strips","clap+heart","strips+loop","clap+loop"],["joining step","compliment"],"步骤");
  story(["english.she-eight-lower-distinct-friendship-evidence","用英语从朋友的具体行动解释友谊中的支持","23-32","1","朋友怎样提供支持？/people/sport","Bo ~rehearsed with me~ before my talk.","Bo likes tennis.","Bo helped me prepare.","Bo avoided my talk.","具体的共同排练比无关爱好更能说明支持。"],["pair+mic","tennis+heart","mic+pair","mic+mute"],["helped me prepare","avoided"],"行动");
  story(["english.she-eight-lower-distinct-friendship-recipe","从英语访谈事例提炼友谊配方中的品质词","23-33","2","用一个词概括友谊中的行为/meal/chat","We met at lunch.","He ~kept my secret~.","Trustworthy.","Unreliable.","从保守秘密的行动提炼值得信赖这一特点。"],["table+pair","talk+lock","lock+heart","talk+broken"],["Trustworthy","Unreliable"],"细节");
  story(["english.she-eight-lower-distinct-specific-action","用英语可见动作代替笼统的友情故事评价","23-34","1","把笼统评语换成动作/people/chat","She ~waited with me~ in the rain.","She is a good friend.","She stayed by my side.","She is just the best.","可以观察的动作用来替换笼统的褒义评价。"],["rain:pair+umbrella","star+heart","rain:pair","trophy+star"],["stayed by my side","just the best"],"细节");
  story(["english.she-eight-lower-distinct-sustained-effort","从英语发现故事中的反复尝试推断研究者的品质","23-35","3","反复尝试体现什么？/lens/page","The first drawing ~did not fit~.","She ~revised it six times~.","She persisted.","She never revised it.","先有困难，随后仍多次修改，这组证据支持坚持。"],["art+mute","pencil+@×6","pencil+loop","pencil+stop"],["persisted","never revised"],"应对");
  story(["english.she54-eight-upper-distinct-backstage-credit","从英文演出结尾判断人物如何改变态度并认可幕后贡献","23-36","3","对幕后人员的看法/screen/people","At first he ~ignored the crew~.","At the end he ~thanked the crew~.","He recognised their work.","He ignored them throughout.","结尾的致谢与先前忽视形成对照。"],["film+mute","film+heart","film+heart+pair","film+mute+week"],["recognised","ignored"],"先后");
  story(["english.yilin-eight-upper-distinct-fable-action","把英语寓言里朋友的承诺与危急时的行为对照","23-37","3","承诺和实际行动/chat/road","“I will ~stay with you~.”","When trouble came, he ~ran away~.","He broke his promise.","He did as he promised.","把说过的话放在危急时候的真实选择旁检查。"],["talk+pair","runner+door","talk+broken","pair+ok"],["broke his promise","did as he promised"],"言行");
  story(["english.yilin-eight-upper-distinct-friend-conversation","从英文朋友对话中的原因和结果补全品质词","23-38","3","人物的行动和结果/chat/people","Jo ~explained the task slowly~.","I ~understood it at last~.","Her help made a difference.","She refused to explain.","行动说明做法，结果进一步说明这次帮助的影响。"],["speaking+clock","child+idea","pair+idea","talk+mute"],["made a difference","refused to explain"],"结果");
  story(["english.yilin-eight-upper-distinct-friend-criteria","用英语把朋友的品质与体现品质的行为对应","23-39","2","守时的证据/people/clock","He smiles a lot.","He ~arrived at the agreed time~.","He was punctual.","He arrived late.","把实际到达时刻与约定时间联系起来才能评守时。"],["happy","watch+ok","clock+ok","watch+clockLate"],["punctual","late"],"时间");
  story(["english.compare-short-tributes-by-documented-action-and-public-impact","比较英语致敬短文中的行动证据与影响","23-40","3","行动与影响/book/people","He ~opened a free reading room~.","More neighbours ~began reading~ there.","People used the new room.","The room stayed empty.","建成是行动，居民开始阅读是使用情况。"],["books:open","books:group","books:group+book","books:chair"],["used the new room","stayed empty"],"结果");
  story(["english.fltrp-wusi-nine-distinct-talent-proof","从英文网络留言中挑出显示解题者坚持的具体事实","23-41","1","哪项留言体现解题坚持？/screen/chat","“I ~tried four ways~ before it worked.”","“It looks easy.”","The writer kept trying.","The writer made no attempt.","四种办法提供了具体尝试的证据，评价容易没有说明尝试次数。"],["@×4+ok","talk+happy","loop+ok","loop+mute"],["kept trying","made no attempt"],"次数");
  story(["english.sh9-great-organize-biography-slides-around-background-contribution-and-a-case-for-admiration","用英语人物展示分开生平、成就和可举证的敬佩理由","23-42","2","为敬佩理由找事迹/clock/plant","She was born in 1970.","She ~restored a village garden~.","She improved a local space.","Her birth year proves skill.","生年是背景，恢复花园才是可说明贡献的事例。"],["baby+@1970","home+flowerBed","flowerBed+ok","@1970+star"],["improved","birth year"],"事迹");
  story(["english.sh9-great-separate-a-factors-branch-from-a-contribution-branch","在人物构思图分开成长因素、贡献和例子","23-43","1","找影响人物成长的经历/people/book","Her aunt ~taught her to draw~.","She published a guide as an adult.","Her aunt influenced her.","The guide taught her aunt.","家庭教学是成长经历，出版作品属于后来成果。"],["elder+brush+child","book+adult","elder+brush+girl","book+arrow+elder"],["aunt influenced her","guide taught her aunt"],"影响");
  story(["english.sh9-twain-support-a-nuanced-character-approval-with-separate-story-actions","用两个具体情节支持有分寸的英文人物评价","23-44","3","两件事能支持多大的判断？/people/meal","He ~held the door~ for a visitor.","He ~shared lunch~ with a pupil.","He was kind on both occasions.","He never makes mistakes.","两件善举支持有边界的评价，不能推出从不犯错。"],["open+pair","table+pair","pair+heart+@×2","ok+week"],["on both occasions","never"],"两次");
  story(["english.shanghai-wusi-nine-upper-distinct-craft","比较英文工匠故事中体现精益求精的行为","23-45","3","工匠怎样把作品做得更好？/work/lens","She ~checked each edge~.","She ~smoothed the rough ones~.","She refined her work.","She ignored the edges.","既检查又处理发现的问题，能说明精细改进。"],["edge+clue","smooth+tool","edge+arrow+smooth","edge+mute"],["refined","ignored"],"先后");
  story(["english.shanghai-wusi-nine-upper-distinct-persistence","根据英文传记中的挫折与后续行动解释坚持","23-46","3","传记中的挫折和回应/page/book","His first book was ~turned down~.","He ~rewrote it and tried again~.","He did not give up.","He stopped writing.","受挫后的再次尝试才是推断坚持的关键。"],["book+mute","write+loop","book+loop","write+stop"],["did not give up","stopped writing"],"应对");
  story(["english.write-a-short-profile-with-a-verifiable-quotation","在人物介绍中准确引用并说明言行之间的联系","23-47","3","所说与所做是否一致？/chat/plant","“~I'll plant a tree~,” said May.","May ~planted one~ the next day.","May did what she said.","May broke her word.","原话中的计划与后来行动可以互相核对。"],["@May+talk+tree","@May+tree+ok","tree+ok","talk+broken"],["did what she said","broke her word"],"言行");
  story(["english.yilin-nine-lower-reading-award-order","区分英语人物传记里的首次成就与后来的表彰","23-48","3","先取得的成就是什么？/work/clock","In 1999 he ~finished his design~.","In 2004 he won an award for it.","The design came first.","The award came first.","1999 年的设计是先完成的成果，2004 年才得到表彰。"],["@1999+art","@2004+trophy","art+arrow+trophy","trophy+arrow+art"],["design came first","award came first"],"年代");
  story(["english.yilin-nine-upper-distinct-influence-concrete-action","从英文榜样介绍写到自己将采取的行动","23-49","2","从榜样写到自己的下一步/people/book","Jo gives free reading lessons.","I ~will read with a younger pupil~.","I plan to help a reader.","I already run a school.","人称变到 I，will 表明是自己准备实施的行动。"],["@Jo+book","idea+book+child","book+idea","school+ok"],["plan to","already"],"主语");

  // Notebook source pair, draft pictures and the English link.
  share(["english.she54-six-lower-distinct-distinctive-note","从英文自我介绍中记下有例子支持的特长","28-0","1","介绍一项特长/plant","I ~like~ flowers.","I ~grew twelve plants~ from seeds.","I can grow plants.","I can design every garden.","用已做过的种植经历支持特长，表达范围不能超出例子。"],["heart+flower","plant*12","seed+arrow+plant","art+flowerBed*3"],["grow plants","design every garden"],"grew_→_can");
  share(["english.club-application-support-a-claim-with-specific-experience","写简短英文入社介绍时用一项经历支持自己的能力","28-1","0","申请加入绘画社/book","I ~drew our class poster~.","I want a new bag.","I can help draw posters.","I have never drawn before.","选曾经完成的海报，说明入社后能做的事。"],["mural+brush","bag+heart","mural+brush","paintOff"],["draw posters","never drawn"],"drew_→_can");
  share(["english.add-a-first-day-detail-to-a-school-introduction","给英文新生介绍补上入学第一天的具体经历","28-2","1","开学第一天的经历/people","My school is big.","~On day one~ I met Jo at the gate.","I met Jo on my first day.","I met Jo every day.","具体事件需要给出当日的动作，校园大小只说明背景。"],["school+height","pair+gate+oneDay","pair+oneDay","pair+week"],["on my first day","every day"],"on_day_one");
  share(["english.give-a-dated-festival-introduction","介绍具体年份的中秋月份和团圆活动","28-3","0","日记里的中秋月份和活动/night","~This September~ we met for dinner.","I like the moon.","We met in September that year.","It is always in September.","这是一年的家庭记录，不能推出每年的公历月份都一样。"],["@Sep+table","moon+heart","table+@Sep","@Sep+loop"],["that year","always"],"this_September");
  share(["english.fltrp-eight-upper-distinct-rule-purpose","用英语讲守规则经历时说明目的与实际收获","28-4","0","守规则的目的与收获/people","We ~took turns~. Everyone spoke.","Our chairs were blue.","Taking turns gave us a voice.","The chairs made us listen.","轮流说话给每个人发言机会，椅子颜色不说明作用。"],["pair+talk+loop","blueChair*2","pair+talk","chair+ear"],["Taking turns","The chairs"],"took_turns");
  share(["english.pep-four-upper-original-booklet-view","在朋友小书里从介绍个人切换到讲两人的共同活动","28-5","1","从个人转到共同活动/sport","~I~ love basketball.","~We~ played together yesterday.","We played together.","I played on my own.","写两人经历时主语变成 we，together 强调共同参与。"],["child+ball+heart","pair+ball","ball+pair","ball+child"],["We played","I played"],"we");
  share(["english.locate-school-activities-on-a-map","从英文校园介绍找到活动场所","28-6","1","校园分享 · 活动场所/book","There are two floors.","We ~read in the library~.","We read in the library.","We read on the roof.","用动作和场所一起定位，楼层数量不等于活动地点。"],["floors","books:pair+book","books:pair+book","roof+book"],["in the library","on the roof"],"library");
  share(["english.retell-a-hobby-with-the-right-person","从本人说爱好换成同伴介绍爱好","28-7","0","向他人介绍同伴的爱好/people","Jo says, “~I like chess~.”","I like drawing.","Jo likes chess.","Jo likes drawing.","把 Jo 原话里的 I 换成 Jo，动词也要改成 likes。"],["@Jo+chess","@I+art","@Jo+chess","@Jo+art"],["likes chess","likes drawing"],"Jo_says");
  share(["english.jieli5a-rev-use-a-self-introduction-map-to-fill-fields-without-switching-them","用自我介绍思维图归类水果、科目和周末活动","28-8","1","思维图 · 周末做什么？/road","I like pears and maths.","I ~ride my bike on Saturdays~.","On Saturdays I ride.","Maths is a weekend trip.","水果和学科不填在周末活动分支里。"],["pear+digits","road:bike+@Sat","bike+@Sat","digits+route"],["I ride","Maths"],"on_Saturdays");
  share(["english.jieli5a-subject-share-a-study-tour-with-both-place-and-observed-action","从研学记录挑地点和可核动作作口头分享","28-9","0","研学地点和动作/museum","We ~sketched a bowl at the museum~.","Lunch was good.","We drew a bowl at the museum.","We made the bowl there.","sketch 是画下展品，不等于亲手制作了展品。"],["museum+brush+bowl","table+heart","brush+bowl","tool+bowl"],["drew","made"],"sketched");
  share(["english.pep-five-upper-original-respect-nature","用一次具体行动说明怎样爱护自然","28-10","1","我怎样爱护自然？/plant","The park looks nice.","I ~picked up my litter~.","I took my waste away.","I cleaned the whole park.","一次具体行动可以支持个人反思，不扩大做过的范围。"],["park:flower","park:child+bin","child+bin","park:bin+ok"],["my waste","the whole park"],"my_litter");
  share(["english.recount-a-volunteer-experience-and-personal-learning","用英语报告一次志愿活动和个人收获","28-11","1","志愿服务中的收获/book","Our club is near the hall.","I ~read to children~ and learnt patience.","Reading to them taught me patience.","I built the hall.","行动和个人收获在同一条记录中，地点不提供这项证据。"],["hall+home","child+book+ear","book+clock+heart","hall+tool"],["taught me patience","built the hall"],"read_to_children");
  share(["english.fj6b-letter-p61","把个人回忆写进班级纪念册","28-12","0","班级纪念册 · 回忆/people","We ~painted a mural last spring~.","I want to go abroad.","We made a mural together.","We will paint next year.","纪念册选已经发生的共同活动，时间保留过去。"],["pair+mural","plane+idea","pair+mural","idea+mural"],["made a mural","will paint"],"painted");
  share(["english.fltrp-wusi-six-upper-distinct-place-hope","用英文人物陈述说明一处非典型学习场所带来的机会","28-13","0","课堂之外的学习/meal","I ~learnt fractions in the kitchen~.","My class starts at eight.","The kitchen was a place to learn.","I learnt nothing outside class.","厨房的学习经历说明日常场所也能带来机会。"],["oven+cakeHalf","#8+school","oven+book","school+lock"],["kitchen","nothing outside"],"kitchen");
  share(["english.jieli6b-letter-p52","从告别信中识别师生共同经历","28-14","1","告别信 · 师生共同经历/people","I often read alone.","You ~helped us plant the first tree~.","We planted a tree with you.","I planted all the trees alone.","you 和 us 出现在同一事件里，可以写进师生回忆。"],["child+book","teacher+tree+group","tree+pair","tree*3+child"],["with you","alone"],"helped_us");
  share(["english.jieli6b-trip-p40","从旅行邮件判断作者已去过的景点","28-15","0","旅行邮件 · 到过哪里？/map","I ~visited the fort~ yesterday.","I ~hope to see~ the harbour.","I went to the fort.","I went to the harbour.","visited 表示已去，hope to see 只是愿望。"],["castle+child","boat+idea","castle+ok","boat+ok"],["the fort","the harbour"],"visited");
  share(["english.pep-six-upper-original-daily-choice","用一项具体行动说明生活习惯","28-16","0","一个能举例的生活习惯/clock","I ~pack my bag every evening~.","My bag is green.","I pack my bag each night.","I buy a new bag each night.","反复的动作和频率共同说明习惯。"],["dusk:book+bag","greenBag","night:book+bag","night:bag+money"],["pack","buy"],"pack");
  share(["english.pep-six-upper-original-impression-evidence","找出旅行印象所依据的一件事","28-17","1","旅行中为什么觉得当地人友好？/map","The station was large.","A stranger ~showed me the way~.","Someone helped me find my way.","I knew every street already.","用陌生人指路这一件事说明个人印象。"],["train+height","pair+sign","pair+map","allRoads+ok"],["helped me","knew every street"],"showed_me");
  share(["english.be-or-have-for-a-personal-feature","在英语人物介绍中分别用 be 和 have 描述状态与所拥有的特征","28-18","0","把状态和特征分开/people","Jo ~is tall~ and ~has curly hair~.","She likes reading.","Jo is tall and has curly hair.","Jo has tall and is curly hair.","be 接描述状态的形容词，have 接拥有的特征。"],["joHeight","book+heart","isLong,-23,-16,.9+joHeight,24,-16,.62+hasNoun,-23,15,.9+curly,23,15,.64","hasNoun,-23,-16,.9+joHeight,24,-16,.62+isLong,-23,15,.9+curly,23,15,.64"],["is tall","has tall"],"is_/_has");
  share(["english.fltrp-seven-lower-distinct-travel-reflection","给英语旅行反思补出见闻带来的新认识","28-19","1","旅行带来的新认识/plant","I own a camera.","I ~saw rice fields~ for the first time.","I learnt where rice grows.","I learnt to grow every crop.","从参观稻田到认识水稻生长地点，避免夸大掌握的技能。"],["camera","eye+riceField","riceField+clue","wheat+tomato+carrot"],["where rice grows","grow every crop"],"saw");
  share(["english.fltrp-seven-lower-reading-food-memory","用具体回忆检验英语食物展示是否说清感受","28-20","1","食物展 · 感受和回忆/meal","These cakes are round.","This cake ~reminds me of Grandma~.","It brings back a family memory.","It has no special meaning to me.","形状只描写食物，第二条才连到个人回忆。"],["cake","cake+elder","elder+cake+heart","cake+mute"],["a family memory","no special meaning"],"reminds_me");
  share(["english.fltrp-seven-upper-distinct-family-review","用英语家庭行动实例支撑反思表中的相处经验","28-21","0","家庭相处 · 合作事例/people","We ~shared the washing-up~ after dinner.","Our kitchen is small.","We worked together after dinner.","I did all the work myself.","用分担家务说明合作，同一空间并不自动表示合作。"],["pair+wash","oven+small","pair+wash","child+wash"],["together","myself"],"shared");
  share(["english.fltrp-seven-upper-distinct-hobby-benefit","给英文兴趣反思中的快乐、知识和友谊选出事例","28-22","1","爱好带来的友谊/people","I learnt two new words.","I ~met a close friend at chess club~.","Chess helped me make a friend.","Only vocabulary improved.","先确定友谊分支，再选择交朋友的事例。"],["dictionary+@2","chess+pair","chess+pair+heart","dictionary+up"],["make a friend","Only vocabulary"],"friend");
  share(["english.pep-seven-lower-distinct-trip-notes","用英语旅行笔记区分做过的事、感受和收获","28-23","0","旅行笔记 · 做了什么？/road","I ~walked across a bridge~.","I felt amazed.","I crossed the bridge on foot.","I flew above the bridge.","第一条包含实际动作，第二条仅记录感受。"],["child+bridge","happy","child+bridge","sky:plane+bridge"],["on foot","flew"],"walked");
  share(["english.pep7-clubs-distinguish-a-habit-form-from-a-modal-form","在同一段英语介绍中分清习惯和能力的动词形式","28-24","1","介绍能力而非习惯/sport","I ~often~ watch tennis.","I ~can~ play tennis.","I can play tennis.","I play every day.","can 说明能力，材料只说经常观看，没给打球频率。"],["eye+tennis","child+tennis","child+tennis","tennis+week"],["can play","play every day"],"can");
  share(["english.separate-a-craft-invention-legend-from-dated-evidence","在英语发明介绍中区分传说、馆藏年代和有证据的贡献","28-25","0","展签里有记录的年份/museum","The museum ~received it in 1950~.","~Legend says~ a king made it.","It entered the museum in 1950.","It was invented in 1950.","入藏年份有记录，与发明时间和传说中的作者分开。"],["museum+@1950","idea+crown","museum+@1950","tool+@1950"],["entered","invented"],"received");
  share(["english.sflep-seven-upper-separate-a-sports-benefit-from-a-goal","从英语运动自述筛出本人已感受到的收获","28-26","1","本人已感到的运动收获/sport","I ~hope to~ win next year.","I ~feel more confident~ now.","I feel more confident now.","I won next year's race.","用现在已能感到的收获，愿望还要留在未来。"],["trophy+idea","proud","child+proud","runner+trophy"],["feel more confident","won"],"feel_now");
  share(["english.sflep-seven-upper-support-a-present-trait-with-a-past-example","写英语朋友介绍时用现在的特点领起一次过去的事例","28-27","0","用过去的事例写现在的朋友/people","Jo ~helped me move last week~.","Jo lives near a station.","Jo is kind. She helped me move.","Jo has never helped me.","概括特点用现在时，具体上周事例用过去时。"],["pair+box","train+home","pair+box+heart","child+mute"],["helped me","never helped"],"helped");
  share(["english.sort-animal-description-details-into-body-structure-and-ability","把英文动物介绍中的身体构造与能力放进不同导图分支","28-28","1","动物资料 · 能力分支/animal","The duck ~has webbed feet~.","The duck ~can swim~.","It can swim.","It can swim only at night.","有蹼是身体构造，游泳才是能力。没有夜间限定。"],["duck+web","lake:duck","lake:duck","night:duck"],["can swim","only at night"],"can");
  share(["english.yilin-seven-lower-distinct-favourite-place","用英语家庭活动记录拟写最喜欢的角落","28-29","0","家庭最爱的角落/book","We ~read together by the window~.","The garden gate is red.","By the window we read together.","We read in the garden.","地点和家庭共同活动在同一条里，可以用做推荐理由。"],["window+pair+book","park:redGate","window+pair+book","park:book"],["By the window","in the garden"],"by_the_window");
  share(["english.yilin-seven-lower-distinct-folk-viewing","为英文民间艺术短片选择有观看依据的分享内容","28-30","1","只分享短片能看到的内容/screen","I guess the craft is ancient.","I ~watched a maker fold paper~.","The maker folded paper.","The film proved its exact age.","镜头能支持制作动作，年代需要另找资料。"],["idea+clock","film+fold","palm+fold","film+clock+ok"],["folded paper","exact age"],"watched");
  share(["english.yilin-seven-upper-distinct-campus-centre","从英语梦想校园文章的分区描写中提取特色活动","28-31","0","梦想校园 · 活动和区域/plant","In my plan, we ~garden on the roof~.","The classrooms are white.","We could grow plants on the roof.","We already have a rooftop farm.","理想方案尚未实现，描述时保留 could。"],["idea+roof","room:wall","idea+roof","roof+ok"],["could grow","already have"],"in_my_plan");
  share(["english.yilin-seven-upper-distinct-strong-subject","在英语自我介绍里为擅长的学科选择事例","28-32","1","自我介绍 · 擅长的学科/book","My favourite colour is blue.","I ~solved three maths puzzles~.","I can solve some maths puzzles.","I can solve all maths problems.","用本人解决过的几道题支持合理范围的能力判断。"],["blue+heart","digits+ok*3","digits+@3","digits+globe+ok"],["some maths puzzles","all maths problems"],"three");
  share(["english.fltrp-eight-lower-distinct-growth-example","为英语成长关键词匹配具体经历","28-33","0","成长关键词 · 独立/road","I ~planned my first trip alone~.","My town has a park.","I planned a trip by myself.","I relied on others for every step.","alone 对应独立，具体行为是规划行程。"],["child+route+pen","town+tree","child+route","crowd+route"],["by myself","relied on others"],"alone");
  share(["english.fltrp-eight-upper-distinct-share-lesson","从英语分享经历中分别提取感受和学到的道理","28-34","1","分享后学到了什么？/people","I felt pleased.","I ~learnt to listen first~.","I learnt to listen before speaking.","I never need to listen.","先区分感受和收获，learnt to 直接给出所学做法。"],["happy","ear+once","ear+arrow+talk","ear+mute"],["listen before","never need"],"listen_first");
  share(["english.kepu8-learner-transfer-a-reading-strategy-by-shared-obstacle","联系个人经验时说清共同障碍和可迁移的解法","28-35","0","同一困难能迁移哪种办法？/book","A ~list helped me remember~ tasks.","Our rooms have the same colour.","A list might help with missed tasks.","A list solves every problem.","先确认障碍相同，再用 might 推荐试过的做法。"],["list+ok","room:colour","list+idea","list+globe+ok"],["might help","solves every problem"],"helped_me");
  share(["english.pep-eight-lower-distinct-volunteer-experience-evidence","从英文志愿对话判断哪些经历是本人做过的","28-36","0","本人做过的志愿服务/people","~I read~ stories at the club.","~Jo carried~ the books.","I read stories there.","I carried the books.","不同主语要分别登记，不能把同伴做的算给自己。"],["@I+book+talk","@Jo+book+bag","@I+book+talk","@I+book+bag"],["I read","I carried"],"I_read");
  share(["english.sh8-imagine-write-a-spoiler-aware-story-poster-with-a-specific-reading-reason","给英语科幻推荐海报选书情开场并以例子支持推荐","28-37","1","科幻海报 · 用故事情节开场/night","I liked this book a lot.","Two children ~build a moon garden~.","Imagine a garden on the moon.","This is a gardening manual.","用虚构情节吸引读者，推荐理由才有可以对应的内容。"],["book+heart","night:pair+moon+flowerBed","night:moon+flowerBed","book+tool+flowerBed"],["garden on the moon","gardening manual"],"moon_garden");
  share(["english.sh8-space-separate-a-narrators-initial-expectation-from-the-detail-that-revised-it","从英语自述找出修正预想的具体经历","28-38","1","什么经历改变了预想？/people","I ~expected~ a silent room.","We ~debated for an hour~ there.","It was livelier than I expected.","Everyone stayed silent.","第一条写预想，第二条记录实际讨论，前后对照能看出改变。"],["room:quiet","room:pair+talk","room:pair+talk","room:pair+quiet"],["livelier","stayed silent"],"debated");
  share(["english.fltrp-wusi-nine-distinct-diary-legacy","区分英文游记中的亲历困难和记录的后续价值","28-39","1","旅行记录后来的用途/map","The path was hard to follow.","My notes ~helped the next group~.","Others used my notes later.","My notes caused the rough path.","亲历的困难发生在先，记录帮助后来者是后续价值。"],["road:route+missing","note+group","note+group+ok","note+arrow+route"],["used my notes","caused"],"helped");
  share(["english.fltrp-wusi-nine-distinct-visit-highlight","给英文参赛游记的亮点补上亲历细节和推荐理由","28-40","0","比赛游记 · 亲历亮点/sport","I ~cheered beside the finish line~.","I saw an advert last month.","I was there to cheer at the finish.","I won the race myself.","现场加油不等于上场获胜，推荐理由可以写现场体验。"],["finish+clap","labels+oneDay","finish+clap","finish+trophy"],["cheer","won"],"cheered");
  share(["english.sh9-family-plan-one-memorable-event-with-time-place-action-and-feeling-in-an-english-map","按时地、所做活动和感受计划一段英语家庭回忆","28-41","1","家庭回忆 · 时地和感受/meal","Dad makes dumplings.","~Last May~ we cooked ~at home~ happily.","We enjoyed cooking at home in May.","We cooked on a trip in June.","检查时间、地点、活动、心情四项是否有据。"],["adult+dumplings","home+@May+happy","@May+home+heart","@Jun+route+oven"],["at home in May","on a trip in June"],"last_May");
  share(["english.sh9-family-use-an-anecdote-to-demonstrate-the-english-objective-about-receiving-care","用一个具体片段回应“家人怎样表达关心”的英语目标","28-42","0","家人怎样表达关心？/people","My sister ~saved dinner for me~.","My sister likes films.","She kept a meal for me.","She forgot about my dinner.","用具体照顾行为回应主题。"],["girl+table+heart","girl+film+heart","table+heart","table+mute"],["kept","forgot"],"saved_dinner");
  share(["english.shanghai-wusi-nine-upper-distinct-journeys","用英文说明一次旅行带来的具体收获","28-43","1","旅行中的具体学习收获/map","I bought a map.","I ~learnt to read map symbols~.","I can now use the map key.","I became a map designer.","拥有地图和会读图例是两件事，收获看实际学会了什么。"],["money+map","mapKey+clue","mapKey+ok","map+pen"],["use the map key","map designer"],"read_symbols");
  share(["english.yilin-nine-upper-distinct-profile-ending","用具体经历收束英文人物介绍并提出启示","28-44","0","人物经历留下的启示/work","After a failed try, ~she started again~.","She owned two pencils.","I learnt to try again.","I learnt to stop after failure.","用受挫后重试这一事例支撑结尾反思。"],["mute+loop","pencil*2","mute+arrow+loop","mute+arrow+stop"],["try again","stop"],"started_again");
  share(["english.yilin-nine-upper-distinct-trigger-versus-training","区分英文爱好故事里的兴趣起点与坚持过程","28-45","1","爱好怎样坚持下来？/clock","I ~first saw~ a race at six.","I ~trained every Friday~ after that.","I kept practising each week.","I only saw the race once.","兴趣起点用 first，持续过程看 every Friday。"],["eye+runner+@6","runner+@Fri","runner+weekFri","eye+runner+once"],["kept practising","only saw"],"every_Friday");
  return labs;
})();
