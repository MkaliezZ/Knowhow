// One visual observation and the original matching exercise share the same board.
const scenes897Labs=(()=>{
  const {labs,lab,choose:C,range:R,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,paper,ivory,
    rect:b,dot:d,line:l,path:p,txt:t,place:at,repeat:r,tap,drag,grip}=projectLabKit('english880 scenes897');
  const {prop,back,txt,caption,shape,draw,box,round,kid,clock}=readingArt886;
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
  const tint=(show,ok)=>!show?sky:ok?mint:'#ffe3d7';
  const edge=(show,ok)=>!show?blue:ok?jade:coral;
  const row=(i,j,x,y,w,h,s,on,show=false,ok=false,point=false)=>
    tap(i,j,roundBox(x,y,w,h,on?tint(show,ok):paper,on?edge(show,ok):fog,on?1.8:1.15)+
      (on?b(x+1,y+h/2-7,3,14,edge(show,ok),1):'')+block(x+w/2,y+h/2,s,w-10,point,ink,13));
  const entries=(i,y,values,choice,show,ok)=>part(i,r(2,j=>row(i,j,4,y+j*39,173,37,values[j],choice===j,show,ok)));
  const clue=(v,name)=>part(2,tap(2,1-v,roundBox(5,162,171,34,v?mint:paper,v?jade:fog)+
    l(20,179,36,179,fog,11)+round(20+16*v,179,6,v?jade:paper)+title(108,184,name,123)));
  // The left-hand tasks keep their old controls, initial order and explanations.
  function roles(k,lines,names,answers,why){
    const offset=(lines[1].length+k)%2;
    return {controls:[R('交换两张记录',0,1,k%2,'次'),C('跟踪',['第一句','第二句'],offset)],voice:1,
      action:'核对两组分工',prompt:'点原句跟踪人物或事物。拖左侧黄钮，或点记录交换分工。',
      render([swap,i],show){
        const diff=swap^offset,c=edge(show,!diff);
        const words=part(1,r(2,h=>{
          const y=4+42*h;
          return row(1,h,4,y,173,40,lines[h],h===i,false,false,show);
        })+r(2,h=>row(1,h,4+88*h,89,85,34,names[h],h===i)));
        const cards=part(0,r(2,h=>row(0,1-swap,4+88*h,161,85,36,answers[h^diff],h===i,show,!diff))+
          r(2,h=>l(46+88*h,124,46+88*h,160,h===i?c:fog,h===i?3:1.7))+
          rail(0,swap,0,1,64,116,142));
        const state=h=>names[h]+' → '+answers[h^diff]+'。';
        return [words+cards,plain(lines[i]),state(i)+state(1-i),
          (diff?'两项交叉了，交换记录后重读。':'两项都符合。')+plain(lines[i])+' '+why,i];
      }};
  }
  function conversation(k,lines,topics,answers,why){
    const order=(k+answers[0].length)%2;
    return {controls:[C('情境',topics,k%2),R('切换接话',0,1,(k+1)%2,'次'),C('线索',['自己试','看提示词'])],voice:0,
      prompt:'点情境听对话。拖左边黄钮调整接话，或点第二个气泡换一句。',action:'核对接话',
      render([i,u,h],show){
        const j=u^order,match=i===j;
        const tabs=part(0,r(2,v=>row(0,v,4+88*v,3,85,36,topics[v],v===i))+
          tap(0,1-i,roundBox(4,44,165,40,sky,blue)+shape('M14 83L8 91L28 83',sky,blue,1)+block(86,64,lines[i],154,h||show,ink,13.3)));
        const answer=part(1,tap(1,1-u,roundBox(12,90,165,38,show?tint(true,match):paper,edge(show,match))+
          shape('M153 127L172 134L165 127',show?tint(true,match):paper,edge(show,match),1)+
          block(94,109,answers[j],154,false,ink,13.3))+rail(1,u,0,1,38,142,145));
        const stem=plain(lines[i]);
        return [tabs+answer+clue(h,h?'已标出提示词':'看提示词'),stem+' '+answers[j],topics[i]+' · '+stem+' → '+answers[j],
          (match?'这句能接上。':'这句更适合「'+topics[j]+'」。')+' '+stem+' → '+answers[i]+' '+why,i];
      }};
  }
  function wires(k,focus,left,right,example,why){
    const order=(left[1].length+k)%2;
    return {controls:[C('例句',left,k%2),R('调换接头',0,1,Math.floor(k/3)%2,'次'),C('提示',['不标记','标出线索'])],voice:0,
      prompt:focus+'。点左端看例句，上下拖黄钮或点右端调整两条连线。',action:'核对配对',
      render([i,j,h],show){
        const yes=order===j,c=edge(show,yes),y=z=>31+63*z;
        const cards=part(0,r(2,z=>row(0,z,3,y(z)-26,65,52,left[z],i===z))+
          roundBox(4,125,173,35)+block(91,142,example[i],164,h||show,ink,13.2));
        const patch=part(1,r(2,z=>draw('M68 '+y(z)+'C85 '+y(z)+' 95 '+y(z^j)+' 113 '+y(z^j),z===i?c:slate,z===i?3.4:1.6)+
          row(1,z^i,112,y(z)-26,66,52,right[z^order],z===(i^j),show,yes))+
          grip(90,y(j),1,63,true));
        return [cards+patch+clue(h,h?'已标出线索':'标出线索'),plain(example[i]),left[i]+' → '+right[i^j^order]+' ｜ '+plain(example[i]),
          (yes?'两组都正确。':'调换两个接头试试。')+left[0]+' → '+right[0]+'，'+left[1]+' → '+right[1]+'。'+why,i];
      }};
  }
  function beforeAfter(k,lines,options,order,why,diagram){
    const initial=(lines[1].length+k)%2;
    return {controls:[R('调换图注',0,1,k%2,'次'),C('结论',options,(k+1)%2),C('重读',['左图','右图'])],voice:2,
      prompt:'左边较早，右边较晚。点小图重读，拖图下注释之间的黄钮交换图注，再选结论。',action:'核对前后变化',
      render([move,j,z],show){
        const diff=move^initial,yes=order===j;
        const photos=part(2,r(2,i=>{
          const x=4+88*i;
          return tap(2,i,roundBox(x,3,85,52,i===z?ivory:paper,i===z?ochre:fog,1.7)+
            at(x+7,5,diagram.preview(i),.435)+
            (i===z?at(x+72,44,d(0,0,8,jade)+shape("M-2-4L4 0L-2 4Z",paper,paper,1)):"")+d(x+10,13,8,i===z?jade:slate)+title(x+10,17,i+1,13,paper,12));
        }));
        const labels=part(0,r(2,i=>row(0,1-move,4+i*88,56,85,36,lines[i^diff],z===i,show,!diff))+
          rail(0,move,0,1,42,138,106));
        const sentence=plain(lines[z^diff]);
        return [photos+labels+entries(1,121,options,j,show,yes),sentence,(z?'右图':'左图')+' · '+sentence,
          (diff?'两张图注的时间先后颠倒了。':yes?'图注与结论都符合。':'图注正确，再核对结论。')+lines.map(plain).join(' ')+' '+why,z];
      }};
  }
  function table(k,heading,names,fields,data,options,order,why){
    const target=(heading.length+k)%2,cols=target?[fields[1],fields[0]]:fields;
    return {controls:[C(names[0],cols,k%2),C(names[1],cols,1-k%2),C('报告',options,k%2)],voice:2,
      prompt:'分别在两行点选「'+fields[0]+'」的依据，比较同一栏，再选英语报告。',action:'检查比较依据',
      render([u,v,j],show){
        const values=[u,v],both=u===v&&u===target,yes=j===order;
        const matrix=r(2,i=>{
          const y=4+58*i;
          return part(i,tag(90,y+9,names[i],125,i?jade:blue,13)+r(2,a=>{
            const x=4+88*a,active=values[i]===a;
            return tap(i,a,roundBox(x,y+20,85,36,active?tint(show,a===target):paper,active?edge(show,a===target):fog,active?1.8:1.2)+
              (active?b(x+1,y+29,3,16,edge(show,a===target),1):'')+
              mark(x+43,y+33,cols[a],76,false,ink,11.5)+mark(x+43,y+50,data[i][a^target],76,false,ink,13.5));
          }));
        });
        const state=names.map((name,i)=>name+' · '+cols[values[i]]+' = '+data[i][values[i]^target]).join(' / ');
        return [matrix+entries(2,121,options,j,show,yes),options[j],state,
          (both&&yes?'两条依据和结论都符合。':both?'比较项相同，再算一算或读一遍。':'按 '+fields[0]+' 对齐两行。')+options[order]+' '+why,j];
      }};
  }
  const diagrams={};
  const insert=(key,name,control,paint,preview=null)=>{
    if(diagrams[key])throw Error('Duplicate '+key);
    diagrams[key]={name,control,paint,preview};
  };
  const plot=(key,name,labels,render,start=0)=>insert(key,name,C(name,labels,start),render);
  const motion=(key,name,draw,words,detail,start=40)=>{
    insert(key,name,R(name,0,100,start,'%',10),(n,i)=>{
      const q=n/100;
      return [draw(i,q),words[i]+' · '+n+'%',typeof detail==='function'?detail(i,q):detail[i]];
    });
  };
  const cosmos=b(1,1,158,110,night,7)+
    [[12,14],[51,10],[126,13],[144,28],[18,82],[38,96],[110,93],[148,89]].map(([x,y])=>d(x,y,1.15,ivory)).join('');
  const stage=(scene='light')=>scene==='space'?cosmos:at(80,56,back[scene],scene==='park'?1.45:1.5);
  const ring=(x,y,r,c=ochre)=>d(x,y,r,'none',paper,5)+d(x,y,r,'none',c,2.6);
  const dash=(x,y,u,v,color=slate)=>l(x,y,u,v,color,1.75,'4 4');
  const trail=(x,y,u,v,q,c=blue)=>dash(x,y,u,v)+l(x,y,x+q*(u-x),y+q*(v-y),c,2.8);
  const glyph=(name,x,y,s=1,rot=0)=>at(x,y,symbol(name),name==="crowd"?s*.8:s,rot);
  const symbol=name=>{
    if(name.startsWith('@'))return sig(name.slice(1));
    const icon=icons[name]||prop[name];
    if(!icon)throw Error('Missing drawing '+name);
    return icon;
  };
  const color=(item,c,old='#79bb65')=>item.replaceAll(old,c);
  const inked=(x,y,w,text,c=jade,n=13.5)=>tag(x,y,text,w,c,n);
  const drop=shape('M0-22Q27 18 0 20Q-25 18 0-22',sea)+draw('M-7 7Q-7 12 1 13',paper,2.7);
  const bolt=shape('M3-22L-16 4H-2L-7 22L17-6H5L9-22Z',gold);
  const capFace=at(0,6,kid(blue),.82)+at(0,-14,prop.cap,.68);
  const glasses=round(-9,0,8)+round(9,0,8)+l(-1,0,1,0);
  const phone=(inside)=>box(-14,-23,28,46,ink,5)+box(-12,-20,24,34,paper,3)+at(0,-3,inside,.43)+d(0,18,2,paper);
  const screen=inside=>box(-25,-21,50,36,sky,4)+l(0,15,0,21,ink,4)+l(-12,21,12,21,ink,4)+at(0,-3,inside,.65);
  const bookStack=r(3,i=>box(-20+i,-16+i*12,39,10,[teal,gold,blue][i],1)+b(-15+i,-14+i*12,34,6,paper,1));
  const wool=round(0,0,20,ivory)+r(5,i=>draw('M-15 '+(-9+4*i)+'q6 -5 10 0t10 0t10 0',ochre,2.1));
  const tree=(shade=true)=>box(-4,-4,8,26,'#ab7b47',2)+(shade?r(3,i=>round(-10+10*i,-6-7*(i%2),11,i===1?teal:'#70ae61')):draw('M0 2V-22M0-9L-15-18M0-5L15-17'));
  const windmill=q=>round(0,0,22,sky)+at(0,0,r(3,i=>at(0,0,shape('M0 0 Q-10-18 0-20Q16-18 0 0',teal),1,120*i)),1,q*350)+round(0,0,3.1,gold);
  const flowers=r(6,i=>at(0,0,round(0,-11,7,ivory),1,i*60))+round(0,0,8,gold);
  const insect=at(1,-9,round(-5,-3,8,paper)+round(5,-3,8,paper))+
    box(-17,-10,32,20,gold,10)+l(-6,-8,-6,8,ink,5)+l(3,-8,3,8,ink,5)+d(10,-4,2,ink);
  const icons={
    seed:shape('M-15-10Q15-23 17 14Q-9 20-15-10Z','#b07942')+draw('M-10-7L10 11',ivory,2.4),
    lid:shape('M-22 8Q-22-14 0-14Q22-14 22 8Z','#9fd2df88')+box(-6,-17,12,5,slate),
    strap:draw('M-16 17V-6Q-16-19 0-19Q16-19 16-6V17',ochre,6)+l(-22,16,-9,16,teal,5)+l(9,16,22,16,teal,5),
    watchCase:box(-21,-19,42,38,blue,8)+box(-14,-13,28,26,sky,5)+at(0,0,prop.watch,.52),
    scissors:round(-8,11,6,sky)+round(8,11,6,sky)+draw('M-5 6L13-20M5 6L-13-20',slate,3.5)+round(0,-1,2,gold),
    dancer:at(0,0,kid(plum,'wave'),.95,16)+l(9,2,20,-9,'#f8b183',4),
    pond:shape('M-20-4Q-13-21 11-15Q27-13 20 7Q9 20-11 14Q-27 10-20-4Z',sea)+draw('M-14 1Q-9-3-5 1T5 1T15 1',paper,2),
    snowPerson:round(0,8,15,paper)+round(0,-10,11,paper)+d(-4,-13,1.8,ink)+d(4,-13,1.8,ink)+box(-12,-4,24,6,coral),
    animalMask:round(0,0,19,coral)+r(2,i=>round(-9+18*i,-6,7,ivory)+d(-9+i*18,-6,3,ink))+draw('M-10 7Q0 12 10 7',paper),
    drop,bolt,capFace,glasses,tree:tree(),bare:tree(false),flower:flowers,insect,books:bookStack,
    routeMap:phone(prop.map),call:screen(prop.child),forecast:screen(prop.cloud),online:screen(prop.book),
    mapScreen:screen(prop.map),
    redCoat:color(prop.coat,coral),blueCoat:color(prop.coat,blue),wool,
    reader:at(-3,-5,kid(),.88)+at(3,10,prop.book,.7),
    shelf:box(-23,-21,46,42,'#b18a6c')+r(2,j=>r(5,i=>box(-20+i*8,-18+j*20,6,15,[coral,gold,teal,mint,blue][(i+j)%5],1))),
    calendar:box(-20,-22,40,43)+box(-20,-22,40,11,coral)+r(9,i=>b(-14+i%3*10,-5+8*Math.floor(i/3),7,6,i===4?gold:teal,1)),
    ribbon:shape('M-12-18H12L4 1H-4Z',blue)+round(0,6,13,gold),
    fanRoof:shape('M-25 4Q0-32 25 4L0 21Z',ivory)+r(7,i=>at(0,21,l(0,0,0,-28,teal,1.25),1,-53+17.5*i)),
    talking:kid(blue,'wave'),worker:kid(ochre),
    waving:kid(blue,'wave'),
    pack:prop.wrapped,clock:clock(10),batteries:box(-12,-20,24,41,mint,3)+box(-6,-24,12,5,slate)+at(0,1,bolt,.7),
    coin:round(0,0,17,gold)+round(0,0,11,gold)+d(0,0,4,ochre),
    smile:round(0,0,20,gold)+d(-7,-5,2.6,ink)+d(7,-5,2.6,ink)+draw('M-8 5Q0 14 8 5'),
    shelter:box(-19,-10,4,28,teal)+box(15,-10,4,28,teal)+box(-23,-17,46,8,blue),
    wallet:box(-21,-15,42,30,'#a66645',4)+box(1,-5,21,10,ivory)+d(9,0,2,ink),
    tablet:phone(prop.book),
    sensor:box(-22,-15,44,30,mint,5)+round(-7,0,9,blue)+round(-7,0,4,sky)+d(10,-6,3,teal),
    team:prop.friends
  };
  const label=(i,text)=>inked(80,95,138,text,i?jade:blue);
  const avatar=(name,x,y,side=0)=>at(x,y,kid(side?teal:blue,'wave'))+tag(x,92,name,66,side?jade:blue);
  const roof=(height=23)=>shape('M16 '+height+'L80 '+(height-21)+'L144 '+height+'Z',coral);
  const rain=(q,snow=false,cut=92)=>r(16,j=>{
    const x=8+(j*31)%144,y=7+((j*19+q*64)%(cut-12));
    return snow?d(x,y,2.8,paper,blue,.6):l(x,y,x-2,y+5,blue,1.6);
  });
  // Follow the subject of each original sentence. Moving a marker in the
  // illustration never assigns an unmentioned action to the other person.
  function rolesPair(k,name,places,objects,labels,notes){
    plot('a'+k,name,['前一幕','后一幕'],(v,i)=>{
      const x=v?112:48,z=v?44:116;
      const [who,what]=objects[v];
      const art=stage(places[v])+glyph(who,x,47,1.07)+
        glyph(what,z,46,.92)+arrow(v?94:66,50,v?71:89,50,ochre)+label(v,labels[v]);
      return [art,labels[v],(i===v?'这幅图对应当前句。':'这幅图对应另一句。')+notes[v]];
    });
  }
  const follow=(id,name,places,bearers,items,words,notes)=>motion('a'+id,name,(i,q)=>
    stage(places[i])+glyph(bearers[i],i?127:33,50,1.09)+
    trail(i?106:54,59,i?28:132,59,q,ochre)+glyph(items[i],i?106-78*q:54+78*q,39,.7)+
    label(i,words[i]),words,notes);
  motion('a13','栖息和传播',(i,q)=>stage('cool')+glyph('tree',41,65,1.55)+
    glyph('nest',37,43,.55)+glyph('bird',i?45+86*q:131-86*q,i?30+q*5:35-5*q,.63)+
    (i?glyph('seed',45+86*q,46+44*q*q,.41):ring(40,45,23)),['shelter','carry seeds'],
    ['第一句里的树为鸟提供栖息地。','第二句的主语变成鸟。种子跟着鸟离开。']);
  rolesPair(14,'同伴和活动',['park','desk'],[['run','run'],['child','art']],['Max · run','Tia · paint'],['跟 Max 一起跑。','跟 Tia 一起画画。']);
  motion('a16','对折布片',(i,q)=>{
    const n=i?q:0,w=57;
    return stage('desk')+box(23,22,w,61,sky)+box(80+Math.min(0,57-114*n),22+4*n,Math.abs(57-114*n),61-8*n,mint)+
      dash(80,17,80,89)+arrow(137-52*q,96,111-52*q,96,ochre)+(!i?ring(36+84*q,50,17):'');
  },['cloth','fold it'],['先辨认布料，虚线是下一步要用的对折线。','把右边对到左边。it 就是第一句的布。']);
  follow(39,'值日交接',['room','room'],['child','waving'],['note','note'],['Ann · yesterday','Pat · today'],['昨天由 Ann 值日。','今天轮到 Pat，take over 指接手。']);
  motion('a43','翅膀和手臂',(i,q)=>stage('lake')+glyph('duck',42,61,1.08)+at(39,63,prop.leaf,.55,45-110*q)+
    at(116,59,kid(blue),1.09)+at(108,54,l(0,0,-21,0,'#f6aa83',6),1,i?110*q-45:0)+
    ring(i?115:42,55,31),['duck','Ray'],['扇动翅膀的是鸭子。','Ray 的动作模仿鸭子。']);
  motion('a44','帽子的去向',(i,q)=>stage('park')+avatar('Ted',32,54)+avatar('Dee',128,54,1)+
    glyph('cap',i?80+28*q:42+38*q,i?73-29*q:20+53*q*q,.63,18-60*q),
    ['dropped','picked up'],['第一句说明帽子从 Ted 身边掉下去。','捡起来的人是 Dee，for him 指帮 Ted。']);
  follow(47,'地址与称呼',['desk','desk'],['worker','child'],['note','mail'],['Li · address','to Kay'],['Li 提供了地址。','Dear Kay 说明收信人是 Kay。']);
  rolesPair(49,'两段旅程',['lake','park'],[['train','pool'],['bus','mountain']],['Bo · train','Amy · bus'],['Bo 是火车和游泳的那一位。','Amy 是公交和爬山的那一位。']);
  rolesPair(50,'营地分工',['park','park'],[['worker','tent'],['waving','camera']],['Ted · tent','Jo · photos'],['Ted 搭帐篷。','Jo 在同一营地拍照。']);
  motion('a59','看颜色和动作',(i,q)=>stage('park')+at(32+(i?36:53*q),57,kid(coral,'run'))+
    at(128,56,kid(blue))+at(122,49,l(0,0,-18,-8,'#f6aa83',5),1,28+(i?49*q:0))+
    arrow(i?128:32+53*q,95,i?128:32+53*q,81),['red · run','blue · wave'],
    ['跟着红衣服找 running。','蓝衣服对应 waving。']);
  motion('a69','雨和伞',(i,q)=>stage('cool')+rain(q,false,i?29:86)+glyph('child',82,79,1.1)+
    (i?glyph('umbrella',83,40,.92+.66*q):''),['rain','umbrella'],['下雨是天气条件。','撑伞是 Kim 的应对。']);
  motion('a75','往哪个方向',(i,q)=>stage('park')+glyph('insect',32,54,1.1)+glyph('flower',128,57,1.22)+
    arrow(i?42:114,21,i?114:42,21)+
    (i?r(4,j=>d(54+49*q+j%2*7,52+Math.floor(j/2)*8,3,gold,ochre)):glyph('drop',109-q*54,55,.51)),
    ['nectar → bee','pollen → flower'],['蜜蜂从花得到花蜜，图中用水滴形表示。','花从蜜蜂得到花粉，注意箭头方向。']);
  rolesPair(76,'作者与书',['desk','books'],[['child','pen'],['book','@title']],['Kim','Lake Walk'],['Kim 是人名，也是作者。','Lake Walk 是书名，图标只示意书的主题。']);
  motion('a79','向导与照料',(i,q)=>stage(i?'room':'park')+
    glyph('dog',i?124:78+57*q,65,1)+glyph('child',i?36:25+57*q,56,1.2)+
    (i?glyph('bowl',53+50*q,55+21*q,.69):arrow(35+57*q,24,79+57*q,24)),['guides','feeds'],['狗走在前面带路。','主人把食物送到狗跟前。']);
  const disc=(solar,q)=>stage('space')+round(80,52,44,solar?gold:'#d5dbde')+r(6,j=>{
    const x=[54,88,65,106,81,60][j],y=[37,32,67,53,79,52][j],size=[6,9,4,5,6,3][j];
    return d(x,y,size*(solar?.64:1),solar?'#934d35':'#aab7ba',solar?ochre:slate,1.4);
  })+at(51+58*q,43+19*q,draw('M9 9L25 25',paper,5)+d(0,0,15,'none',paper,2.7));
  motion('a86','探测目标',(i,q)=>disc(i,q),['Moon Eye','Sun Eye'],['月面凹陷示意环形山 craters。','太阳表面较暗的斑点示意 sunspots。两图均为资料示意。']);
  motion('a90','同样的树',(i,q)=>stage(i?'lake':'park')+glyph(i?'pond':'gate',37,52,1.06)+glyph('tree',119,59,1.27)+
    (i?glyph('pen',79,78-41*q,.65):glyph('drop',87+21*q,31+48*q,.42)),['Leo · gate','Sue · pond'],['浇水的是 Leo，地点在门旁。','Sue 画的是池塘旁的树。']);
  rolesPair(91,'诗里的职业',['room','day'],[['worker','bowl'],['waving','plane']],['Dad · chef','Mum · pilot'],['在诗句里 Dad 是厨师。','下一句把 Mum 写成飞行员。']);
  motion('a92','看扇面作画',(i,q)=>stage('desk')+at(80,54,icons.fanRoof,1.98)+
    draw('M60 55q20 -22 '+(42*(i?1:q))+' 0',blue,4)+(!i?glyph('brush',65+40*q,40,.73):ring(80,57,36+10*q)),
    ['brush','fan'],['正在用的是画笔。','扇子是完成的作品。']);
  rolesPair(96,'周末两天',['desk','lake'],[['child','art'],['child','pool']],['Li · Saturday','Jo · Sunday'],['Li 周六画画。','Jo 周日游泳。']);
  motion('a98','行为与品质',(i,q)=>stage('room')+
    (i?at(80,52,clock(1,60*q),1.87):avatar('Jo',36,51)+glyph('child',130,51)+glyph('pencil',52+62*q,52,.77)),
    ['share','wait'],['Jo 分享最后一支铅笔，表现慷慨。','用钟面示意 Ted 安静等一小时，原句没有给出起始钟点。']);
  follow(103,'行动与品质',['park','room'],['child','talking'],['wallet','bowl'],['Ted · returned','Ana · shared'],['归还钱包体现诚实。','分享食物体现慷慨。']);
  motion('a104','遇到路障',(i,q)=>stage('park')+l(16,66,144,66,paper,8)+draw('M25 66L65 26H113L141 66',paper,6)+
    glyph('cross',86,65,.68)+glyph('child',i?24+115*q:22+39*q,i?58-Math.min(38,q*148,(1-q)*148):54,.55),
    ['road blocked','another path'],['路障使行程停下来。','第二条路线绕过了原路的障碍。']);
  rolesPair(105,'故事与心得',['books','desk'],[['book','loop'],['reader','write']],['the hero','I learnt'],['继续尝试的是故事人物。','面对错误是读者得到的启发。']);
  rolesPair(108,'分段阅读',['books','desk'],[['book','identity'],['pages','science']],['opening','next part'],['开篇介绍科学家是谁。','后面才列出发现。']);
  motion('a111','消息接力',(i,q)=>stage('forest')+r(3,j=>glyph(['fox','owl','bear'][j],26+54*j,67,.85))+
    glyph('message',26+54*(i+q),26,.64)+arrow(30+54*i,95,76+54*i,95),
    ['fox → owl','owl → bear'],['先接到的是猫头鹰。','熊从猫头鹰那里得到消息。']);
  rolesPair(112,'谁带队',['stage','stage'],[['dancer','friends'],['mic','friends']],['Jo · Bo','Kim · Ray'],['Jo 带舞，Bo 是同伴。','Kim 领唱，Ray 是同伴。']);
  rolesPair(114,'封面与正文',['books','desk'],[['book','pen'],['pages','child']],['Pat Wood','Tim Lake'],['封面署名对应作者。','故事里行动的是主要人物。']);
  motion('a115','从屏前看幕后',(i,q)=>stage('stage')+box(16,12,128,88,i?'#fff5d9':'#ffebbe',3)+
    (i?l(53+52*q,52,53+52*q,104,slate,4):'')+
    at(53+52*q,53,prop.rabbit.replace(/fill="(?!none)[^"]+"/g,i?'fill="'+orange+'"':'fill="'+night+'"'),1.35,38*q-19),
    ['shadow','figure'],['观众看到影子。兔子是示意造型。','Ann 在幕后移动道具。']);
  motion('a117','队伍的位置',(i,q)=>stage('park')+glyph('friends',122,52,1.08)+
    glyph('child',i?23+70*q:37-q*15,58,.86)+dash(80,21,80,89),['stayed away','joined in'],['第一句里 Lee 待在队伍之外。','第二句里 Lee 加入队伍。']);
  rolesPair(120,'读书活动',['books','desk'],[['reader','child'],['calendar','books']],['young children','reading habits'],['孩子是活动对象。','养成习惯是长期目标。']);
  rolesPair(121,'行动可行性',['park','desk'],[['run','cross'],['pen','map']],['not yet','can draw'],['yet 把不能跑限定在目前。','Ben 还可以画地图。']);
  motion('a123','制作封面',(i,q)=>stage('desk')+box(42,12,76,87,paper,5)+
    draw('M49 82 Q71 '+(i?33:82-49*q)+' 111 79',teal,4)+glyph(i?'pen':'brush',52+59*q,i?36:62,.61)+
    (i?b(52,24,54*q,4,ink,2):''),['Amy · cover','Ken · title'],['Amy 先设计封面图画。','随后 Ken 在封面上加标题。']);
  rolesPair(125,'署名栏',['desk','stage'],[['pen','note'],['worker','pattern']],['Words · Jan','Design · Kai'],['Jan 负责文字。','Kai 负责舞美。']);
  motion('a126','发现和接收',(i,q)=>stage('park')+(i?glyph('waving',124,55,1.2)+glyph('message',27+73*q,50,.89):
    glyph('sensor',32,35)+glyph('paper',120,79,.62)+trail(46,46,108,69,q,coral)),
    ['sensor','volunteer'],['检测到垃圾的是传感器。','收到消息的是志愿者。']);
  rolesPair(127,'通知的两栏',['desk','stage'],[['pen','child'],['ribbon','note']],['local hero','notebook'],['写作对象是本地英雄。','笔记本是奖品。']);
  motion('a128','观察星体',(i,q)=>stage('space')+glyph(i?'globe':'moon',111,54,1.39)+
    glyph('rocket',31,70-42*q,.84,72)+trail(48,70-42*q,82,54,q,paper),['Probe A','Probe B'],['A 观察月球。','B 观察地球。']);
  motion('a129','谁在折丝绸',(i,q)=>stage('room')+avatar('Jo',38,54)+avatar('Mia',122,54,1)+
    box(39,48,47-23*q,25,sky)+box(39,48,24*q,25,mint)+
    (i?arrow(108,35,76,44):arrow(17,19,34,40)),['Jo · fold','Mia · watch'],['手里拿着丝绸的是 Jo。','watch 后面是 Mia 看到的人和动作。']);
  rolesPair(131,'帮助关系',['room','room'],[['waving','child'],['child','waving']],['Tom helped','Ann got help'],['挥手的是帮助 Ann 的男孩 Tom。','Ann 是接受帮助的人。']);
  rolesPair(137,'比赛中的角色',['park','stage'],[['camera','run'],['worker','ribbon']],['Pat · filmed','Kit · prize'],['Pat 拍摄比赛。','Kit 之后获奖。']);
  motion('a138','辨认舞台动作',(i,q)=>stage('stage')+(i?rain(q)+glyph('sound',80,56,1.1):
    glyph('door',117,50,1.54)+glyph('child',47,58,1.24)+glyph('palm',72+16*q,46,.6)),
    ['May · knock','Ben · rain'],['May 演敲门的孩子。','Ben 做雨声音效。图中雨滴代表音效内容。']);
  motion('a140','发现和收集',(i,q)=>stage('lake')+glyph('paper',119,76,.59)+
    (i?glyph('boat',32+83*q,61,1.12):glyph('sensor',32,32)+trail(48,44,110,70,q,coral)),
    ['sensor · finds','boat · collects'],['先定位垃圾。','船负责收集。']);
  rolesPair(141,'两处工作',['lake','room'],[['worker','bin'],['teacher','talk']],['river clean-up','school talks'],['河边开展清理。','学校里做宣讲。']);
  // The reply can be changed without changing the physical situation.
  insert('b21','放大或缩小',R('物体比例',50,150,120,'%',10),(n,i)=>{
    const w=60*n/100;
    const pic=i?box(80-72*n/200,54-38*n/200,72*n/100,38*n/100,paper)+title(80,55+6*n/100,'LOOK',64*n/100,ink,19*n/100):
      draw('M50 31V89H110V31',blue,5)+b(80-w/2,80-w*.58,w,w*.58,gold,2,ochre,1.5)+dash(50,20,50,97)+dash(110,20,110,97);
    return [stage('light')+pic,n+'%',i?'展牌不容易看清时，要找 larger。图中只比较大小。':
      '原句说积木太大。试改后，'+(n>100?'它仍宽于两边的虚线。':n===100?'它恰与两线等宽。':'它已经窄于两线间隔。')];
  });
  motion('b34','绕谁转动',(i,q)=>{
    const x=80+58*Math.sin(Math.PI*2*q),y=56-34*Math.cos(Math.PI*2*q);
    const orbit='<ellipse cx="80" cy="56" rx="58" ry="34" fill="none" stroke="'+paper+'" stroke-width="1.5"/>'+
      glyph('sun',80,56,.97)+glyph('globe',x,y,.81);
    const a=q*2*Math.PI;
    const spin=at(80,56,draw('M0-55V55',paper,2)+round(0,0,35,blue)+draw('M-25-23Q0-16 25-23M-35 0H35M-25 23Q0 16 25 23',sky,1.3)+r(4,j=>draw('M0 -35Q'+(62*Math.sin(a+j*Math.PI/2))+' 0 0 35',sky,1.15))+
      d(Math.sin(a)*32,0,5,q>.5?'none':gold,q>.5?paper:ink,1.8)+arrow(-29,-32,17,-32,gold),.83,22);
    return stage('space')+(i?orbit:spin)+b(8,107,144*q,2.4,gold,1);
  },['rotate','orbit'],['看地轴和赤道附近标记。实心点转到背面时变空心，地轴方向不变。','参照太阳看地球沿轨道运行。两图只区分参照对象，时间、大小、距离和视角都没有按真实比例。']);
  insert('b42','零上与零下',R('读数',-10,10,-5,'°C'),(v,i)=>{
    const x=80+6*v;
    return [stage('cool')+l(20,62,80,62,blue,5)+l(80,62,140,62,coral,5)+r(21,j=>l(20+j*6,60,20+j*6,j%5?64:71,ink,1.1))+
      r(5,j=>title(20+30*j,88,['−10','−5','0','+5','+10'][j],27,ink,11.8))+
      arrow(x,18,x,55,v<0?blue:coral,3.5)+round(x,35,5,gold),(v>0?'+':'')+v+' °C',
      (v<0?'below zero 在零的左边。':v>0?'above zero 在零的右边。':'零点本身既非正也非负。')+
      (v===(i?5:-5)?'与所选情境相符。':'当前句子给出的是 '+(i?'+5':'−5')+'，可把指针移到这一读数。')];
  });
  plot('b52','树的哪一部分',['地面以下','树干上方'],(n,i)=>[
    stage('day')+b(1,63,158,48,'#b78c5f',5)+l(80,95,80,17,'#83572e',8)+draw('M80 81L56 74L48 89M80 77L102 80L112 95M80 92L63 102',ivory,3)+
    draw('M80 44L53 29L49 14M80 50L100 35L110 18M80 34L95 17','#83572e',5)+
    r(4,j=>glyph('leaf',[51,77,97,115][j],[18,13,17,16][j],.5))+
    arrow(20,n?38:84,48,n?28:81,coral,3),n?'branches':'roots',
    (n===i?'对应当前问句。':'对应另一问句。')+(n?'树干分出的部分叫 branches。':'泥土里的部分叫 roots。')]);
  plot('b58','设备和用途',['看设备','看词义'],(v,i)=>[
    stage('desk')+at(80,52,v?prop.dictionary:phone(prop.dictionary),v?1.51:1.94)+
    (v?tag(80,88,'look up',83):''),v?'look up':'tablet',
    (i?'Which device 要说设备。':'Why 问用途。')+(v?'查生词是动作。':'平板是工具。')]);
  motion('b60','给机器人找线索',(i,q)=>stage('cool')+glyph('sensor',65,27,1.2)+box(43,50,44,41,slate,8)+
    (i?draw('M86 65H107V45L'+(106+29*q)+' 45',ink,4)+glyph('box',106+29*q,69,.69)+arrow(98,97,141,97):
      glyph('batteries',18+47*q,70,.65)+glyph('bolt',119,50,1.08)),
    ['battery','sort boxes'],['电池给机器人提供能量。','看箱子移入分拣区。sort boxes 是它能做的事。']);
  motion('b63','追踪光的方向',(i,q)=>stage('cool')+glyph('sun',28,28,.94)+glyph('leaf',126,76,.94)+
    arrow(44,37,109,68,ochre,3)+d(45+61*q,37+30*q,4.8,gold,ink)+ring(i?126:28,i?76:28,24),
    ['start','end'],['starts at 指光从太阳出发。','ends at 指这条箭头指到叶片。']);
  plot('b65','交叠的地点条件',['只看北边','再看大门'],(v,i)=>[
    stage('park')+b(37,72,86,33,'#77bdd7',14)+title(80,93,'lake',65)+
    r(2,j=>d(36+j*59,34,13,v&&!j?paper:gold,ink)+title(36+j*59,39,j?'B':'A',20)+
      (!v||j?ring(36+j*59,34,18):glyph('cross',36,34,.76)))+
    glyph('gate',136,34,.86)+arrow(18,95,18,62)+title(18,56,'N',16),v?'B':'A / B',
    (i?'第二句用 also 叠加条件。':'第一句只给出相对于湖的方向。')+(v?'只有 B 还靠近门。':'A、B 都在湖的北边。')]);
  motion('b68','调整限制条件',(i,q)=>stage('desk')+(i?
    glyph('pen',42,55,1.2)+r(5,j=>b(81+j*13,79-(40-27*q),10,40-27*q,j%2?orange:gold,3))+arrow(112,21,112,29+27*q):
    glyph('bag',80,60,1.72-.87*q)+arrow(12+26*q,56,33+21*q,56)+arrow(148-26*q,56,127-21*q,56)),
    ['smaller','cheaper'],['把包的尺寸缩小。图中比例是示意值。','笔的问题是价格。下降的柱形示意 cheaper，原文没有标价。']);
  motion('b76','朗读者和听者',(i,q)=>stage('books')+avatar('I',34,55)+avatar('you',126,55,1)+
    glyph('book',i?111:47,62,.73)+glyph('sound',i?94-31*q:66+31*q,41,.48)+arrow(i?112:46,16,i?48:110,16),
    ['me to read','you to read'],['有 me，是说话人提出自己帮忙读。','没有 me，请听者来读。箭头从朗读者指向听者。']);
  motion('c7','沿棋盘走格',(i,q)=>stage('light')+r(2,j=>box(12+72*j,24,65,70,i===j?mint:paper,8)+glyph(j?'jump':'pool',43+72*j,60,.95))+
    round(i?47+68*q:115-68*q,26,8,gold),['swim','jump'],['移到游泳格要问 Can you swim?','移到跳跃格要问 Can you jump?']);
  motion('c8','看窗外天气',(i,q)=>stage(i?'dusk':'cool')+rain(q,i)+
    draw('M6 6H154V106H6ZM80 6V106M6 79H154',ivory,5)+tag(80,93,i?'evening':'morning',95),
    ['rainy','snowy'],['早上窗外有斜落的雨丝。','傍晚看到雪花。now 按当前窗外回答。']);
  motion('c9','声音与复数',(i,q)=>stage(i?'park':'lake')+r(2,j=>glyph(i?'cow':'duck',32+54*j+34*q,63+8*j,.97))+
    tag(78,21,i?'Moo!':'Quack!',88),['ducks','cows'],['池塘边的叫声提示鸭子。图里有两只，所以用复数。','草地上的叫声提示牛，回答时用 cows。']);
  motion('c14','按位置寻找',(i,q)=>stage('park')+b(1,67,92,40,sea,16)+r(2,j=>glyph('duck',17+35*j+21*q,79,.61))+
    glyph('tree',124,41,1.26)+glyph('dog',126,84,.72)+arrow(i?107:29,i?52:43,i?119:23+21*q,67),
    ['on the pond','under the tree'],['水面上有两只鸭子。','树下有一只狗。']);
  motion('c34','分开水面上下',(i,q)=>stage('sky')+b(0,54,160,58,sea,5)+r(3,j=>
    glyph('bird',19+j*39+(i?20:44*q),24+5*(j%2),.53)+glyph('fish',22+j*40+(i?34*q:17),78+7*(j%2),.54)),
    ['flying','swimming'],['鸟在空中飞。','鱼在水里游。']);
  insert('c41','数一数蜡烛',R('数到第几支',1,9,5,'支'),(v,i)=>[
    stage('room')+box(16,62,128,37,ivory,7)+box(16,64,128,14,'#f4b7ab',5)+
    r(9,j=>box(22+13.5*j,41,7,21,j<v?jade:sky)+d(25.5+13.5*j,35,4.6,j<v?gold:fog,ochre,.85))+
    tag(80,90,'Ana',60)+arrow(25.5+13.5*(v-1),9,25.5+13.5*(v-1),25,blue),v+' / 9',
    (i?'how many 问总数。':'whose 问寿星是谁。')+'已数到 '+v+' 支。蛋糕上共有九支，寿星是 Ana。']);
  // Animate the object named in the selected example, independent of
  // which socket the learner has connected it to.
  const purpose=(k,name,paint,notes)=>insert('d'+k,name,R('动作进度',0,100,50,'%',10),(v,i,row)=>{
    const q=v/100;
    return [paint(i,q),row[5].split('/')[i]+' · '+v+'%',typeof notes==='function'?notes(i,q):notes[i]];
  });
  const match=(k,name,scenes,left,right,notes)=>plot('d'+k,name,['找物件','看用途'],(n,i,row)=>{
    const art=stage(scenes[i])+glyph(left[i],40,54,n?.94:1.2)+glyph(right[i],120,54,n?1.18:.84)+
      arrow(69,54,91,54,n?jade:slate)+ring(n?120:40,54,34,n?jade:ochre);
    return [art,row[n?6:5].split('/')[i],(n?'看箭头指向的结果。':'看圆圈中的线索。')+notes[i]];
  });
  const paddle=q=>stage('lake')+b(1,55,158,56,sea,3)+at(66,26,
    l(0,-12,0,41,ochre,6)+shape('M-7 41L-18 64L0 59L17 65L6 41Z',orange),1,33-58*q)+
    r(3,j=>arrow(88,65+j*14,108+32*q,65+j*14,paper));
  const waterDrop=(x,y)=>glyph('drop',x,y,.35);
  const wind=q=>r(3,j=>draw('M85 '+(36+18*j)+'q19 '+(9*Math.sin(5*q+j+1))+' '+(39+27*q)+' 0',blue,3));
  const lit=q=>stage('room')+glyph('deskLamp',45,42,1.28)+
    p('M55 38L'+(118+28*q)+' 88H'+(59-26*q)+'Z','rgba(255,218,99,'+(.28+q*.65)+')')+glyph('book',101,86,.95);
  const lens=q=>round(72,45,34,sky)+l(97,70,126,99,ink,8)+
    title(72,50,'Aa',62,ink,10+24*q)+l(35,86,35+45*q,86,coral,3.2);
  purpose(0,'作用相似的设计',(i,q)=>i?stage('cool')+glyph('sun',26,24,.73)+
    glyph('child',91,79,1.15)+at(59+32*q,27,prop.leaf,1.21,38)+
    draw('M42 37L'+(57+25*q)+' 52',ochre,3):paddle(q),
    ['脚蹼向后推水，动作像桨。','叶顶和帽子都可挡在阳光与人之间。']);
  purpose(2,'调焦与看清小字',(i,q)=>stage('desk')+(i?lens(q):round(79,52,38,slate)+
    r(12,j=>at(79,52,l(0,-30,0,-34,paper,2),1,30*j))+
    at(79,52,l(0,4,0,-28,gold,6),1,-115+230*q)+d(79,52,7,paper)),
    ['turn 是操作步骤，focus 是调焦。','示意看清小字这一用途。图中字号变化不代表实际光学放大倍数。']);
  purpose(3,'实测与预测',(i,q)=>i?stage('desk')+glyph('note',32,52)+glyph('forecast',124,52)+
    trail(55,51,97,51,q)+glyph('question',75,20,.5):stage('rain')+rain(q,false,38)+
    box(55,38,50,63,paper)+b(58,95-48*q,44,3+48*q,sea,1)+r(6,j=>l(89,47+j*9,102,47+j*9,ink,1.2)),
    ['水位示意收集到的降水资料。','观测资料用来预测天气，问号表示预测未必发生。']);
  purpose(5,'把例子放回用途',(i,q)=>i?stage('park')+glyph('tree',106,52,1.3)+glyph('camera',26+40*q,69,.91)+
    box(78,15,54,71,'none',3,blue):stage('desk')+box(26,14,106,86,paper)+r(4,j=>l(39,31+j*16,40+q*(66-j*5),31+j*16,teal,3))+
    glyph('pencil',56+q*56,59,.75),['把新词写进本子里。','相机拍树，留下图片。']);
  purpose(6,'放大与垫高',(i,q)=>i?stage('room')+box(45,96-39*q,70,39*q+5,slate)+glyph('child',80,74-39*q):
    stage('desk')+lens(q),['镜片让小字显得更大。','垫高站立面可以够到更高处，示意工具的作用。']);
  purpose(8,'画线和擦除',(i,q)=>stage('desk')+box(10,9,140,92,paper)+
    (i?'':box(22,58,116,26,gold,2)+r(20,j=>l(26+5.5*j,58,26+5.5*j,j%5?63:70,ink,1.25)))+
    l(i?25+110*q:25,54,i?135:25+110*q,54,i&&q===1?'none':ink,2.2)+
    glyph(i?'rubber':'pencil',25+110*q,i?53:38,.75),
    ['直边引导笔画直线。','橡皮经过的位置，线条消失。']);
  purpose(11,'钟和指南针',(i,q)=>stage('cool')+(i?round(80,56,47,paper)+title(80,25,'N',24)+
    at(80,56,shape('M0-25L-6 0H6Z',coral)+shape('M0 24L-6 0H6Z',blue),1,(1-q)*40)+round(80,56,4,gold):
    at(80,56,clock(3,q*60),2.16)),['时针与分针显示时间。示例只回放一小时。','演示指针从偏转到指北，图中北方在上。']);
  purpose(12,'看衣物怎样起作用',(i,q)=>i?stage('space')+glyph('dark',113,58,1.52)+
    b(96,55,34,8,gold,1)+r(2,j=>arrow(j?96:19,53+13*j,j?96-75*q:19+75*q,53+13*j,j?paper:gold)):
    stage('cool')+rain(q,false,24)+glyph('child',80,76,1.28)+draw('M55 55Q80 4 105 55',gold,11),
    ['兜帽遮住头部。','入射和返回的箭头示意反光，反光条本身不发光。']);
  purpose(13,'从农场得到了什么',(i,q)=>stage('park')+glyph(i?'tree':'hen',42,52,1.41)+glyph('basket',125,83,1.09)+
    glyph(i?'apple':'egg',58+66*q,33+32*q,.55),
    ['lay eggs 是产蛋。','autumn 是采摘时间，产出是苹果。']);
  match(14,'屏幕上的活动',['desk','room'],['teacher','video'],['talk','film'],['课堂上回答老师的问题。','这里说的是看下一集。']);
  match(15,'事务与目的地',['day','day'],['rice','letter'],['store','mail'],['买米要去超市。','寄信要去邮局。']);
  plot('d16','问句与陈述',['第一词','第二词','句末'],(v,i)=>{
    const words=i?['You','are','busy.']:['Are','you','busy?'];
    return [stage('cool')+r(3,h=>tag(28+52*h,56,words[h],48,h===v?jade:blue))+
      arrow(28+v*52,15,28+v*52,38,ochre)+glyph(i?'talk':'question',80,90,.63),
      words[v],i?'You 在 are 前。句末用句号，告诉别人一件事。':'Are 放在 you 前面，问对方是否正忙。'];
  });
  match(17,'产地和用途',['park','desk'],['rice','rice'],['town','riceCake'],['grown in 后接产地。','used for 后面说用途，例子是做糕。']);
  purpose(18,'口袋和拉链',(i,q)=>stage('light')+glyph('shirt',80,55,2.25)+
    (i?l(80,96,80,28,ink,3.4)+r(13,j=>j<q*13?l(75,91-5*j,85,91-5*j,ivory,2):l(67,91-5*j,72,91-5*j,ivory,2)+l(88,91-5*j,93,91-5*j,ivory,2))+
      box(72,87-62*q,16,13,gold):glyph('identity',91,22+45*q,.71)+shape('M71 49H111V75L91 87L71 75Z',teal)),
    ['把卡片放入口袋，观察露在外面的部分。','拉链头向上移动时两边合拢，close 在这里是动词。']);
  match(19,'选对帮助功能',['books','desk'],['question','talk'],['dictionary','loop'],['要查单词意思，选词典。','漏听上一句，可用重播再听一次。']);
  match(21,'旧衣去哪里',['room','room'],['coat','shirt'],['child','bag'],['给亲友继续穿，用途不变。','改成包，原材料得到新用途。']);
  purpose(23,'同用电力',(i,q)=>i?lit(q):stage('desk')+at(46,56,windmill(q),1.49)+wind(q),
    ['风扇推动空气。','灯照亮书桌。']);
  purpose(24,'到站和到店',(i,q)=>stage(i?'books':'road')+glyph(i?'store':'sign',25,55,.76)+
    glyph(i?'book':'bus',124-64*q,63,1.04),['bus stop 是候车的地方。','book shop 是买书的地方。']);
  purpose(26,'沿物体边缘描线',(i,q)=>{
    const a=q*Math.PI*2,x=80+37*Math.sin(a),y=56-37*Math.cos(a);
    return stage('desk')+(i?round(80,56,37,paper)+round(80,56,28,ivory)+
      (q>0?draw('M80 19A37 37 0 '+(q>.5?1:0)+' 1 '+(q===1?79.999:x)+' '+y,blue,4):'')+glyph('pencil',x+7,y-4,.56):
      box(25,45,110,53,sky,3)+l(25,45,25+110*q,45,blue,4)+glyph('pencil',29+107*q,29,.7));
  },['直边能帮助描直线。','盘子的圆边会留下曲线。']);
  match(27,'材料和部件',['desk','room'],['lid','strap'],['bowl','bag'],['透明玻璃盖让人看见里面。','柔软的带子可搭在肩上。']);
  purpose(28,'在交易中找角色',(i,q)=>stage('desk')+avatar(i?'seller':'buyer',33,52,i)+
    (i?r(3,j=>glyph('pen',85+j*20,55-17*q,.77)):box(78,34,54,40,paper)+
      dash(87,52,100,52)+glyph('pen',93+31*q,41,.55)),['买方说笔没墨了。','卖方向对方展示出售的笔。']);
  purpose(29,'能源和设备',(i,q)=>i?stage('room')+at(44,55,windmill(q),1.39)+wind(q):
    stage('cool')+glyph('sun',41,29,.9)+r(3,j=>trail(43+9*j,45,76+13*j,78,q,ochre))+box(56,80,80,18,blue),
    ['sunlight 说明来源。','fan 是用电设备，作用是推动空气。']);
  purpose(30,'身体结构的作用',(i,q)=>i?stage('snow')+glyph('bear',80,54,1.71)+r(3,j=>draw('M'+(35+11*j)+' '+(84-51*q)+'q26 -9 57 0',orange,2.1)):
    paddle(q),['有蹼的脚向后推水。','厚毛有助于保温。色线示意保留的热量。']);
  match(33,'树对谁有用',['park','park'],['bird','reader'],['nest','tree'],['鸟在枝头筑巢。','孩子在树荫下读书。']);
  plot('d35','观察和推测',['看记录','用途猜想'],(v,i)=>[
    stage('desk')+glyph('bowl',80,71,1.65)+(v?glyph('wheat',80,46,.87)+glyph('question',122,24,.71):
      glyph('note',49,30,.81)),v?'may':'found',(i?'may 引出可能的用途。':'found 指向发现的实物。')+
    (v?'谷物只是推测，缺少进一步证据。':'实物记录里只有石碗。')]);
  purpose(37,'让光和人进来',(i,q)=>stage('room')+(i?box(48,4,64,104,slate,5)+
    box(52,57-49*q,56,46,sky)+glyph('child',80,81-49*q,.75):box(53,7,54,12,sky)+
    p('M54 19H106L'+(113+31*q)+' 95H'+(47-31*q)+'Z','#ffe47fb5')),
    ['天窗让日光进入房间。','升降装置把人送到上层。']);
  plot('d38','末尾字母的位置',['找第四个','找第五个','对照意思'],(n,i)=>{
    const word=i?'quite':'quiet',x=25+27*(3+n%2);
    return [stage('light')+r(5,j=>b(12+27*j,24,24,33,j<3?paper:j===3+n?gold:sky,3)+title(24+27*j,46,word[j],24,ink,20))+
      (n===2?glyph(i?'ice':'calm',80,83,.91):arrow(x,93,x,65,plum,3.4)),
      n===2?(i?'quite cold':'be quiet'):(n+4)+' · '+word[3+n],
      i?'先 t 后 e。quite 修饰 cold，告诉我们冷的程度。':'先 e 后 t。quiet 要求放低声音、保持安静。'];
  });
  purpose(39,'沿根和茎追踪水',(i,q)=>stage('day')+b(1,68,158,43,'#b88d5f',5)+
    draw('M80 73L35 93M80 73L65 101M80 73L116 99',ivory,4)+
    l(80,71,80,16,jade,7)+glyph('leaf',96,30,.75)+
    (i?waterDrop(80,68-50*q):waterDrop(34+46*q,92-19*q)),['水从根的部位进入。','水在茎中向上运输。']);
  purpose(40,'外层遮雨',(i,q)=>stage('cool')+rain(q,false,30)+
    (i?box(35,52,90,54,ivory)+roof(51)+r(4,j=>l(33+21*j,47,51+21*j,47,ochre,2)):
      glyph('coat',80,71,1.42))+r(2,j=>waterDrop(j?122+q*19:38-q*19,36+56*q)),
    ['外套挡雨，里面是穿衣的人。','屋瓦挡雨，里面是房间。']);
  plot('d41','已知与待验证',['只看物件','追问功能'],(n,i)=>[
    stage('room')+glyph('screen',48,43,1.06)+(n?dash(71,42,113,42)+glyph('question',93,39,.57)+glyph('deskLamp',132,56,.88):
      ring(48,44,34)),n?'Can it ...?':'I see',
    (i?'问句提出要查证的能力。':'陈述句只说墙上有屏幕。')+'图示没有证据显示它能开灯。']);
  plot('d42','校报版面',['看报头','看栏目'],(n,i)=>[
    stage('desk')+box(13,6,134,100,paper)+tag(80,24,'Nature News',114,n?slate:blue)+
    tag(80,49,'Tree Watch',112,n?jade:slate)+glyph('tree',42,79,.75)+r(4,j=>l(66,67+8*j,129,67+8*j,n?jade:fog,3))+
    arrow(7,n?49:24,22,n?49:24,ochre),n?'Tree Watch':'Nature News',
    (i?'tree reports 是更新的内容。':'every issue 提示各期共用同一报头。')+(n?'栏目用来汇集树木报道。':'报头标识报纸名称。')]);
  purpose(43,'空气通过哪里',(i,q)=>stage('cool')+(i?r(4,j=>l(61+j*12,18,61+j*12,94,slate,4))+
    r(5,j=>l(54,20+j*18,106,20+j*18,slate,5))+r(4,j=>arrow(19,29+18*j,41+101*q,29+18*j,blue)):
    glyph('wool',80,56,1.65)+r(3,j=>draw('M'+(52+13*j)+' '+(74-36*q)+'q14 -8 35 0',orange,2))),
    ['羊毛有助于保温。色线示意保留的热量。','网眼有空隙，箭头示意空气穿过。']);
  match(45,'校园目的地',['books','room'],['book','ball'],['shelf','hall'],['借书要去图书馆。','室内打球要找有球场的体育馆。']);
  purpose(46,'编辑按钮的作用',(i,q)=>stage('desk')+glyph('laptop',52,57,1.38)+
    (i?box(94,58-q*36,55,8+66*q,paper)+r(4,j=>l(99,60+(15*j-33)*q,144,60+(15*j-33)*q,teal,2)):
      glyph('note',74+50*q,50,.76)+glyph('ok',130,83,.69)),['Save 表示保留草稿。','Preview 是先看排版的样子。']);
  match(48,'仍是原用途吗',['desk','desk'],['tool','jar'],['loop','flower'],['修好后继续原任务。','改作花瓶有了新用途。']);
  purpose(50,'共同单位和形状',(i,q)=>stage('light')+(i?d(110,55,31,slate,night,3)+glyph('coin',37+73*q,55,1.56):
    r(2,j=>glyph(j?'apple':'pear',29,32+46*j,.82)+r(j+2,z=>glyph('coin',65+29*z,32+46*j,.44+.24*q)))),
    ['用相同的钱币作单位可以比较价格。数量只是示例。','圆形钱币与圆形凹槽相配。']);
  purpose(53,'固定或收纳',(i,q)=>stage('space')+(i?glyph('apple',80,24+43*q,.61)+
    shape('M42 50H118L110 100H50Z',ivory)+l(48,56,48+64*q,56,teal,5):
    glyph('tool',80,53,1.55)+r(2,j=>l(28,39+j*23,28+104*q,39+j*23,gold,6))),
    ['工具可能飘走，带子用来把它固定。','袋子把食物收在里面。']);
  purpose(57,'看得见和被遮挡',(i,q)=>stage('park')+
    (i?draw('M18 96Q83 98 76 53T148 16',ivory,12)+
      box(58,19,9+53*q,81,'#b77249',1)+r(4,j=>l(62+17*q*j,27,62+17*q*j,91,ivory,1.7)):
      glyph('tree',80,59,1.41)+box(16+18*q,9+8*q,128-36*q,94-16*q,'none',2,'#7c4c35')+
      r(2,j=>l(j?145-18*q:15+18*q,12+8*q,j?145-18*q:15+18*q,103-8*q,'#805136',7))),
    ['用框圈住树，观察 frame a view。','屏风遮住了部分路径，路径本身仍在那里。']);
  purpose(58,'包裹里有什么',(i,q)=>stage('desk')+glyph('box',85,78,1.38)+
    glyph('books',i?59:82,26+29*q,.84)+(i?glyph('doll',108,27+25*q,.71):''),
    ['only 限定只放书。','too 表示也放玩具。']);
  plot('d59','证据是否存在',['猜测内容','检查记录'],(v,i)=>[
    stage('desk')+glyph('jar',44,53,1.18)+glyph(v?'note':i?'bread':'drop',112,51,1.03)+
    glyph('question',v?133:82,21,.56)+(v?dash(79,87,141,87):''),
    v?'no record':i?'may · food':'may · oil',
    i?'没有食物残留的报告，不能判断曾装食物。':'没有油的检测记录。没有报告也不能反推检验为阴性。']);
  plot('d62','价格与个人意义',['看价签','看联想'],(v,i)=>[
    stage(v?'day':'desk')+(v?glyph('home',79,51,1.47)+glyph('heart',118,37,.64):
      glyph('coin',47,43,1.16)+glyph('coin',113,43,1.16)+tag(80,86,'$2',65)),
    v?'home':'two dollars',(i?'reminds 说明回忆。':'cost 给出金额。')+'价签是两美元，不能用它衡量个人意义。']);
  match(63,'活动和目标',['park','desk'],['ball','note'],['team','write'],['团队游戏要求合作。','日记帮助回想当天的生活。']);
  plot('d64','used to 后面的词',['看结构','看含义'],(v,i)=>[
    stage('cool')+tag(80,23,'used to',91)+arrow(80,35,80,51,blue)+
    (v?glyph(i?'loop':'scissors',80,79,1.03):tag(80,73,i?'it':'cut',64,plum)),
    v?(i?'habit':'purpose'):(i?'to + it':'to + cut'),
    i?'这里 it 是代词，be used to it 表示已经习惯。':'cut 是动词原形，说明这个工具被用来做什么。']);
  purpose(65,'读数与放大',(i,q)=>stage('light')+(i?lens(q):at(79,56,clock(0,q*60),2.15)),
    ['计时工具量出持续多久。这里的指针只作示意。','镜片让小字显得更大。']);
  purpose(66,'卫星资料里的线索',(i,q)=>stage('cool')+glyph('globe',80,56,1.96)+
    (i?glyph('flagPin',52+57*q,40+21*q,.62):r(3,j=>glyph('cloud',42+31*j+13*q,41+14*(j%2),.63))),
    ['云层分布对应天气资料。','标记位置对应定位信息，图中不指实际地点。']);
  purpose(67,'已有和设想',(i,q)=>stage('room')+glyph('camera',75,56,i?1.14+.77*q:1.18)+
    (i?glyph('question',133,23,.64):ring(75,56,31+13*q)),['today 说明这台相机已经在用。','might 表示更大的相机还在设想中。']);
  match(68,'功能与赠品',['park','desk'],['watch','watch'],['clock','watchCase'],['记录每圈时间是手表功能。','附送的盒子不属于计时功能。']);
  match(69,'用户与用途',['books','desk'],['watch','watch'],['reader','clock'],['for whom 问使用者。','what for 问用途。']);
  purpose(70,'定语从句里的动作',(i,q)=>stage('desk')+box(22,18,115,78,paper)+
    (i?box(25,14,115,78,ivory)+at(42+27*q,32,draw('M0 8V-8Q0-16-6-16Q-12-16-12-8V12Q-12 22-4 22Q3 22 4 12V-6',slate,3)):
      draw('M33 61Q54 42 '+(36+84*q)+' 59',blue,3)+glyph('pen',44+84*q,42,.67)),
    ['which writes in ink 修饰 pen。','which holds pages together 修饰 clip。']);
  match(72,'目的和时间',['room','light'],['tablet','tablet'],['book','@12:00'],['what for 问使用目的。','when 问的是时间。']);
  purpose(73,'屋檐和门',(i,q)=>stage('day')+box(41,36,78,70,ivory)+roof(34)+
    (i?glyph('door',79,74,1.31)+glyph('child',20+61*q,87,.65):
      r(2,j=>waterDrop(j?138:22,44+q*48))),['看雨滴从屋檐外边落下。','观察人从门口进入的路径。']);
  purpose(74,'包装的两个阶段',(i,q)=>stage('desk')+
    (i?glyph('bin',127,80,1.1)+glyph('paper',41+83*q,41+9*q,.64):
      glyph('cup',80,56,1.16)+box(47,26,6+60*q,64,'#86cbda77',8,teal)),
    ['包装在使用时保护玻璃制品。','用后要处理包装废物。']);
  // The two thumbnail pictures are fixed to their places in time, even
  // when a caption is moved. Only the right-hand demonstration can vary.
  const snapshots=(k,name,pic,labels,notes)=>{
    const pair=[pic(0),pic(1)];
    insert('e'+k,name,C('观察方式',['看早期','并排','看后期'],1),(n,z)=>{
      if(n===1)return [stage('cool')+r(2,i=>at(3+78*i,15,pair[i],.475)+
        tag(41+78*i,88,labels[i],74,i?jade:blue,12)),labels.join(' → '),notes[2]||notes.slice(0,2).join('')];
      const i=n/2;
      return [pair[i],labels[i],notes[i]+(z===i?'现在重读的是这张图的图注。':'可以在左侧重读这张图的图注。')];
    },i=>pair[i]);
  };
  function album(k,name,scene,objects,labels,notes){
    snapshots(k,name,i=>{
      const things=objects[i].split('/');
      const illustration=things.length===1?glyph(things[0],80,46,1.48):
        things.map((s,j)=>glyph(s,43+74*j,46,1.1)).join('');
      return stage(scene[i])+illustration+label(i,labels[i]);
    },labels,notes);
  }
  const change=(k,title,spec,draw,result,first=spec.min,last=spec.max)=>{
    insert('e'+k,title,spec,v=>[draw(v),...result(v)],i=>draw(i?last:first));
  };
  const transition=(k,title,draw,notes)=>change(k,title,R('演示进度',0,100,50,'%',10),
    v=>draw(v/100),v=>v===0?['较早',notes[0]]:v===100?['较晚',notes[1]]:
      ['演示 '+v+'%',notes[2]||'中间画面帮助观察前后的差别，原句没有记录变化经过。']);
  const hill=snow=>stage(snow?'snow':'day')+
    shape('M1 89Q46 1 95 41Q139 24 159 78V110H1Z',snow?paper:'#7ab756',slate,1.2)+
    glyph(snow?'bare':'tree',107,53,1.12)+(snow?rain(.53,true,54):'');
  snapshots(0,'同一公园',i=>hill(i)+glyph('chair',52,82,.84),['green','snowy'],
    ['较早时有绿色。','后来同一座公园积雪了。','认准位置相同的座椅，对照积雪前后的公园。']);
  album(1,'通勤方式',['road','road'],['bike','bus'],['bike','bus'],['used to 表示过去常骑车。','now 改为乘公交。']);
  album(2,'庆祝方式',['room','room'],['cake','cake/pack'],['cake','cake + gift'],['以前烤蛋糕。','现在烤蛋糕，还送礼物。','前后都有蛋糕，新增的是礼物。']);
  snapshots(3,'人物反应',i=>stage('room')+
    (i?glyph('smile',80,58,1.7):glyph('nervous',80,57,1.7)+r(2,j=>glyph('palm',61+j*38,63,.98))),
    ['hid','smiled'],['一开始挡住脸。','后来微笑。','外在动作让人觉得后来放松了些，不能据此断定所有感受。']);
  album(4,'购物方式',['day','room'],['store/child','home/laptop'],['shop','home'],['曾去店里购买。','现在在家下单。']);
  album(5,'消息来源',['books','room'],['pages','radio/sound'],['read','listen'],['先读新闻。','后来靠听。收音机只是示意，原文未指定设备。']);
  snapshots(6,'同一山坡',hill,['spring','winter'],['春天的山坡是绿色。','冬天同一山坡变白。']);
  transition(7,'帽子的去向',q=>stage('desk')+glyph('book',38,65,1.15)+
    glyph('cap',72+61*q,42,.91)+dash(105,13,105,95)+arrow(84,79,126,79),
    ['原来有帽子和书。','帽子送出去了，书仍留下。','虚线区分送出方和接收方。注意书没有跟着动。']);
  transition(8,'岸边的雪',q=>stage('lake')+b(1,49,158,39,'#9c8163',5)+
    b(22,77-4*q,116,1+12*q,sea,4)+
    r(3,j=>d(46+33*j,66-6*(j%2),Math.max(0,21-21*q),paper)),
    ['岸上原来有积雪。','现在雪化成水。','雪堆缩小，水面出现。只是融化示意，图中面积不表示质量。']);
  snapshots(9,'害怕的是谁',i=>stage('dusk')+glyph(i?'sound':'crowd',38,50,1.02)+
    glyph('animalMask',118,49,1.04)+ring(i?118:38,50,35),['villagers','Nian'],
    ['先是村民害怕。','后来是年兽怕响声。','看圆圈里是谁。图形用面具代表故事里的年兽。']);
  album(10,'季节与游戏',['park','snow'],['ball','snowPerson'],['summer','winter'],['夏天玩球。','冬天堆雪人。']);
  const sprout=(q,leaf)=>stage('cool')+b(0,78,160,33,'#a97a4f',7)+
    l(80,85,80,78-49*(leaf?1:q),jade,5)+
    (q?glyph('leaf',80+15*q,77-44*(leaf?1:q),.96*q):'');
  transition(11,'土里冒出新芽',q=>sprout(q,false),['5 月 2 日只见泥土。','5 月 6 日已看见绿芽。','中间是演示，不能确定最早发芽的日期。']);
  change(12,'沿同一标尺比身高',R('标尺位置',120,128,124,'cm'),v=>{
    const y=101-.69*v;
    return stage('cool')+l(122,7,122,101,ink,2)+l(26,101,142,101,ink)+r(14,j=>l(122,101-6.9*j,130,101-6.9*j,ink,1.1))+
      at(68,101-.294*v,kid(blue),.014*v)+l(35,y,124,y,coral,2)+dash(35,18.2,124,18.2)+tag(36,74,v+' cm',61);
  },v=>[v+' cm',v===120?'起始身高为 120 cm。':v===128?'128 − 120 = 8 cm，身高增加了 8 cm。':'这是试读刻度，比 120 cm 高 '+(v-120)+' cm。只有两端是原记录。']);
  album(13,'盆栽数量',['desk','desk'],['plant','plant/plant'],['one','two'],['原来一盆。','现在两盆，增加一盆。']);
  snapshots(14,'外貌记录',i=>stage('light')+(i?at(80,60,kid(jade),1.4)+at(80,39,glasses,.65):
    glyph('capFace',41,50,1.26)+glyph('capFace',118,50,1.26)),['both','I'],
    ['以前两人都戴帽子。','现在只描述了我戴眼镜。','第二张只展示叙述者，另一位的近况没有交代。']);
  album(15,'没变的家具',['room','room'],['chair/book','chair/deskLamp'],['book','lamp'],['先有椅子和书。','后有椅子和灯。','两图都有椅子。']);
  album(16,'房间中添了什么',['room','room'],['books','books/globe'],['books','globe too'],['房间里原来有书。','后来还多了地球仪。']);
  transition(17,'第一片叶的记录',q=>sprout(q,true),['第一天未见叶片。','第二天记录到第一片叶。','只有两天的观察点，中间形态是示意。']);
  album(18,'通信方式',['desk','room'],['letter/calendar','call'],['days','live'],['信件要几天才到。','视频通话是实时的。']);
  album(19,'同一地点',['park','park'],['tree','hall'],['2005','2020'],['2005 年记录一棵树。','2020 年看到大厅。','两张记录相差 15 年，不能据此确定施工日期。']);
  transition(20,'谁给谁泡茶',q=>stage('room')+avatar('Mum',33,50)+avatar('I',127,50,1)+glyph('tea',108-56*q,44,.73)+
    (q<.5?arrow(47,16,113,16):arrow(113,16,47,16)),['原先由妈妈给我泡茶。','现在由我为妈妈泡茶。','箭头从泡茶的人指向对方，比较两次的方向。']);
  album(21,'地图载体',['desk','desk'],['map','mapScreen'],['printed','digital'],['较早用印刷地图。','后来用数字地图。']);
  album(22,'故事形式',['books','stage'],['book','mic/child'],['book','stage'],['先是书中的故事。','后来改成音乐剧。形式改变，不是另一个故事。']);
  album(23,'认识新朋友',['room','room'],['child','friends'],['Mon','Fri'],['周一还不认识人。','到周五已经交到朋友。']);
  album(24,'同样要找路',['desk','desk'],['map','routeMap'],['paper','app'],['街道图印在纸上。','地图出现在手机里。','两种工具都用来找路。']);
  transition(25,'把球带回来',q=>stage('park')+glyph('dog',110-81*q,55,.99)+glyph('ball',135-81*q,66,.67)+glyph('flag',18,57,.55),
    ['以前不能捡回球。','后来能把球带回来。','旗子表示返回点，观察球和小狗一起移动。']);
  change(26,'数房间',R('房间数',8,12,10,'间'),v=>stage('light')+r(12,j=>{
    const x=12+35*(j%4),y=8+32*Math.floor(j/4);
    return j<v?box(x,y,31,29,j<8?sky:mint,3)+glyph('door',x+15,y+15,.48):b(x,y,31,29,fog,3);
  }),v=>[v+' rooms',v===8?'1990 年有 8 间。':v===12?'12 减去 8，增加 4 间。':'试摆 '+v+' 间，比 8 间多 '+(v-8)+' 间，途中数量是模拟。']);
  album(27,'查词工具',['desk','desk'],['dictionary','online'],['books','online'],['以前用纸质书。','现在用在线词典。','工具变了，查词的目的相同。']);
  snapshots(28,'池塘里的记录',i=>stage('lake')+(i?glyph('question',80,58,1.25):
    glyph('fish',63,68)+glyph('fish',111,79,.72)),['fish','not seen'],['原来见过鱼。','现在没有再见到。','没有再见到不等同于这里一条鱼也没有。']);
  album(29,'开始表达',['room','room'],['calm','talking/talk'],['silent','spoke up'],['过去没有开口。','Jo 劝说后才开始表达。']);
  album(30,'评价的变化',['desk','desk'],['note/clock','note/pen'],['slow','careful'],['曾用 slow 评价。','后来用 careful 评价。','改变的是看法，不能断言行为本身改变了。']);
  change(31,'到访次数',R('试记次数',0,2,1,'次'),n=>stage('park')+glyph('gate',41,54,1.2)+
    r(2,j=>j<n?glyph('flagPin',106+29*j,59,.62):d(106+29*j,59,8,'none',slate,1.7)),n=>[
      n+' / 2',['never 对应零次。','试数到第一次。','twice 对应累计两次。'][n]]);
  const week=days=>stage('light')+r(7,j=>b(7+21*j,27,19,53,j<days?teal:fog,4)+
    title(16+21*j,49,'MTWTFSS'[j],17,j<days?paper:ink,11)+(j<days?d(16+21*j,66,4,gold):''));
  snapshots(32,'一周内哪天见面',i=>week(i?1:7),['every day','Monday'],['旧安排一周每天见。','现在在星期一见。']);
  album(33,'阅读态度',['books','books'],['book/sad','book/happy'],['hated','enjoy'],['起初不喜欢阅读。','后来开始喜欢阅读。']);
  snapshots(34,'困难与现在的安排',i=>i?week(7):stage('room')+glyph('nervous',49,53,1.19)+glyph('drum',114,57,1.02),
    ['rhythm','daily'],['开始觉得节奏很难。','现在天天练习。','文中只说明练习频率，没说已经熟练。']);
  album(35,'灯的数量',['room','room'],['deskLamp','deskLamp/deskLamp'],['one','two'],['原来一盏。','现在两盏，多一盏。']);
  album(36,'交换方式',['desk','desk'],['apple/fish','coin'],['trade','pay'],['水果换鱼。','后来用钱币支付。只画一种支付工具，不表示标价。']);
  snapshots(37,'公交线路',i=>stage('cool')+draw('M11 31H84V76H149',blue,5)+glyph('bus',46,26,.66)+
    (i?draw('M17 94H62V47H126V13',coral,5)+glyph('bus',126,32,.64):''),['one line','two lines'],
    ['原来只有一条线路。','新增红色路线。','数的是不同路线，不是确定车辆总数。']);
  album(38,'学习渠道',['room','room'],['teacher','teacher/online'],['class','also online'],['先有课堂学习。','also 表示又增加线上渠道。']);
  album(39,'出行的时间线',['road','road'],['bike','bus'],['1980','today'],['过去 most people 骑车。','如今 many 人乘公交。','most 表示大多数，many 没有给出具体比例。']);
  change(40,'计分记录',R('得分',1,4,3,'分'),v=>stage('light')+r(4,j=>j<v?glyph('ball',26+36*j,52,.63):
    d(26+36*j,52,13,'none',slate,2)),v=>[v+' / 4',v===4?'从 1 增至 4，增加 3。':v===1?'较早记录是 1。':'试数到 '+v+'，原文只记录 1 和 4。']);
  snapshots(41,'雨中的车站',i=>stage('cool')+rain(.42,false,i?30:96)+glyph('child',80,75,1.13)+
    (i?glyph('shelter',80,59,1.87):''),['rain','roof'],['过去在雨中等车。','后来站点多了顶棚。']);
  snapshots(42,'数树还是数行',i=>stage('road')+(i?r(8,j=>glyph('tree',22+38*(j%4),28+Math.floor(j/4)*52,.72)):
    glyph('tree',30,58,1.08)),['one tree','two rows'],['较早只有一棵树。','现在有两排，图中每排棵数只是示意。','one 数树，two 数排。不能从 two rows 判断总棵数。']);
  album(43,'读书社团',['books','books'],['books','teacher/child'],['book drive','tutoring'],['最初活动是募书。','辅导孩子是目前增加的服务。']);
  snapshots(44,'写作频率',i=>stage('light')+r(28,j=>{
    const x=13+j%7*20,y=13+Math.floor(j/7)*24;
    return b(x,y,15,16,i||j===0?teal:fog,3)+(i||j===0?d(x+7,y+7,3,gold):'');
  }),['monthly','daily'],['图中选一天表示每月一次，原文没有指定几号。','现在每天一格。','图取四周示意 once a month 与 every day 的区别。']);
  change(45,'对照海拔标注',R('标示高度',901,903,902,'m'),v=>{
    const y=96-22*(v-900);
    return stage('day')+shape('M7 100L58 27L99 100Z',slate)+l(104,21,104,99,ink,1.7)+r(4,j=>l(109,96-j*22,118,96-j*22)+title(137,100-j*22,900+j,38,ink,11))+
      arrow(73,y,107,y,coral,3);
  },v=>[v+' m',v===901?'旧图标注 901 米。':v===903?'新测量值高 2 米。不能据此断言山体长高了。':'读数刻度 902 米。纵轴只显示 900 到 903 米。']);
  album(46,'先问还是先读',['books','books'],['reader/question','reader'],['asked','read alone'],['原来每个词都问。','现在先独立阅读。first 没说以后都不问。']);
  album(47,'再度流行',['desk','desk'],['jar','jar/heart'],['common','again'],['过去常见。','后来再次流行，again 表示再次。']);
  snapshots(48,'同一件展品',i=>stage('desk')+glyph('jar',63,43,1.28)+glyph(i?'deskLamp':'cup',119,38,.79)+label(i,i?'lamp':'cup'),
    ['cup','lamp'],['以前被当成杯子。','现在标签称它为灯。','器物没有变，改变的是关于它的解释。']);
  album(49,'分类的变化',['park','park'],['bin','bin/bin'],['one bin','two bins'],['以前合用一个桶。','后来分成两个桶。']);
  album(50,'点亮的方式',['room','room'],['clock/deskLamp','palm/deskLamp'],['a minute','one tap'],['以前花一分钟。','现在轻点一下。动作次数不等同于时间。']);
  album(51,'住处附近',['road','park'],['home/bus','home/tree'],['by a stop','near a park'],['原来靠近车站。','新住处靠近公园。']);
  album(52,'观众的反应',['stage','stage'],['crowd/question','crowd/clap'],['doubted','cheered'],['开始有疑问。','后来为她欢呼。']);
  album(53,'创作地点',['desk','stage'],['brush/art','brush/art'],['by hand','on stage'],['手工作画。','后来在台上作画。','手工创作没有改变，变的是展示场合。']);
  album(54,'工作地点',['room','park'],['child/desk','child/tree'],['inside','outside'],['以前在室内工作。','现在更喜欢在外面。偏好不说明每次都在室外。']);
  // Compare like quantities. Units never share an axis when they differ.
  // The two source columns may be shuffled. Names remain attached to
  // the actual quantities, not to the left or right position.
  const comparisons={
    0:'身高/年龄',2:'食物/月份',3:'通行/距离',4:'工具/任务',5:'光照/水量',6:'学法/地点',
    7:'尾长/耳朵',8:'成员/感受',10:'衣服/节日',12:'页数/主人公',14:'水果/饮品',15:'学科/爱好',
    16:'当前季节/偏爱季节',17:'图书馆/泳池',18:'怎样平静/原来感受',20:'位置/看法',
    22:'质量/容积',24:'材料/颜色',25:'季节/时间',26:'衣物/活动',28:'活动/餐食',
    30:'制品/原料',31:'主题/交通',34:'长度/深度',36:'流向/受益对象',37:'海边/气温',38:'办法/目标',
    39:'问候/餐食',40:'赛跑用时/跳远距离',41:'制作时/使用时',42:'情境/用词',43:'绕行时长/适用范围',
    44:'旧址/住房',46:'学习地点/工作地点',48:'可选菜品/最喜欢',51:'感受/运动',52:'形状/长度',54:'距离/用时'
  };
  const column=(k,name,render,notes,labels=null)=>{
    insert('f'+k,name,C('比较列',labels||comparisons[k].split('/')),(n,i,row)=>{
      const rows=row[3].split('/'),cols=row[4].split('/'),values=[row[5].split('/'),row[6].split('/')];
      const raw=values.map(v=>v[n]);
      return [render(n,rows,raw),n<2?cols[n]:labels[n],notes[n]];
    });
  };
  const badges=(rows,raw)=>r(2,j=>tag(40+80*j,15,rows[j],74,j?jade:blue,12.4)+title(40+80*j,103,raw[j],75,ink,13.25));
  const bars=(rows,values,max,valuesText,unit=1)=>stage('light')+r(2,j=>{
    const y=14+51*j,len=137*values[j]/max;
    return title(48,y+4,rows[j],74,j?jade:blue,12.8)+title(122,y+4,valuesText[j],58,ink,13)+
      b(11,y+12,137,20,fog,3)+b(11,y+12,len,20,j?jade:blue,3)+
      r(Math.min(15,Math.max(0,Math.floor(max/unit)-1)),z=>l(11+137*(z+1)*unit/max,y+12,11+137*(z+1)*unit/max,y+32,paper,1));
  });
  const twin=(n,rows,vals,pic)=>stage('cool')+badges(rows,vals)+r(2,j=>pic(j,40+80*j));
  const subjects=(k,name,ids,notes)=>column(k,name,(n,rows,values)=>
    twin(n,rows,values,(j,x)=>glyph(ids[n][j],x,56,1.04)),notes);
  const scales=(k,name,max,step,notes)=>column(k,name,(n,rows,values)=>bars(rows,values.map(v=>parseFloat(v)),max[n],values,step[n]),notes);
  const sets=(k,name,object,other,notes)=>column(k,name,(n,rows,values)=>n?
    twin(n,rows,values,(j,x)=>glyph(other[j],x,56,1)):
    stage('light')+r(2,j=>tag(46,15+53*j,rows[j],82,j?jade:blue,12)+
      title(127,19+53*j,values[j],53)+r(parseInt(values[j]),z=>glyph(object,22+28*z,39+53*j,.49))),notes);
  scales(0,'身高和年龄',[150,15],[10,1],['每格 10 cm，Lin 比 Jo 高 4 cm。','每格 1 岁，Jo 比 Lin 大 1 岁。']);
  subjects(2,'食物和月份',[['rice','rice'],['@May','@Oct.']],['两个活动都供应米饭。','一个在五月，一个在十月。']);
  column(3,'通行方式与距离',(n,rows,v)=>n?bars(rows,[300,500],500,v,100):
    twin(n,rows,v,(j,x)=>glyph(j?'bike':'child',x,56,1.1)),
    ['只有 B 明确说可以骑车。','每格 100 m。B 长 200 m，长度不等于通行规定。']);
  subjects(4,'任务相同吗',[['map','routeMap'],['road','road']],['地图载体变了。','任务都是找一条街。']);
  column(5,'植物观察条件',(n,rows,v)=>twin(n,rows,v,(j,x)=>n?
    box(x-16,32,32,51,paper,3)+b(x-14,43,28,38,sea,2)+r(5,h=>l(x+6,43+h*8,x+14,43+h*8)):
    glyph('plant',x,65,.79)+(j?box(x-28,32,56,7,slate)+l(x-25,39,x-25,81,slate):
      glyph('sun',x+15,40,.52))),
    ['一个有阳光，一个在遮阴处。未给出长势。','两份水量相同，各为 50 mL。']);
  subjects(6,'观察和地点',[['child','dog'],['home','tree']],['孩子和宠物都通过观察来学。','一个在家，一个在公园。']);
  column(7,'尾长和耳朵',(n,rows,v)=>n?twin(n,rows,v,(j,x)=>glyph(j?'dog':'cat',x,58,j?1.15:.86)):
    bars(rows,[22,30],30,v,2),['每格 2 cm。狗尾长 30 cm，比猫的长 8 cm。','small、large 描述耳朵，不代表尾长。']);
  sets(8,'成员和感受','child',['heart','heart'],['每个小人代表一个人。两家相差两人。','两份记录都写到被爱。']);
  subjects(10,'着装和节日',[['coat','shirt'],['balloons','balloons']],['一人穿外套，另一人穿衬衫。','参加的是同一个春季集市。']);
  column(12,'页数和主人公',(n,rows,v)=>n?twin(n,rows,v,(j,x)=>glyph(j?'worker':'child',x,57)):
    bars(rows,[80,90],90,v,10),['每格 10 页。Book B 多 10 页。','这一列写角色名，不能用来比较厚薄。']);
  subjects(14,'水果和饮品',[['apple','apple'],['milk','tea']],['两人都选苹果。','饮品分别是牛奶和茶。']);
  subjects(15,'学科和爱好',[['@1+2','art'],['skate','skate']],['Kay 喜欢数学，Tim 喜欢美术。','两人都喜欢滑冰。']);
  subjects(16,'季节和偏好',[['sun','snowPerson'],['snowPerson','snowPerson']],['信中的当前季节分别是夏冬。','偏好的季节都是冬天。']);
  column(17,'设施逐项核对',(n,rows,v)=>twin(n,rows,v,(j,x)=>glyph(n?'pool':'shelf',x,56)+
    (n&&j===0?glyph('cross',x,55,.84):'')),['两校都有图书馆。','只有 West school 有泳池。']);
  subjects(18,'反应和感受',[['@1 ... 10','child'],['angry','angry']],['Tim 数到十，Kai 去散步。','两人原先都生气。']);
  column(20,'位置影响视野',(n,rows,v)=>stage('cool')+badges(rows,v)+
    (n?b(29,40,22,29,sea,3)+b(89,35,62,39,sea,4):b(7,40,24,43,slate)+b(49,40,24,43,slate)+glyph('bird',117,52,.9))+
    r(2,j=>r(2,z=>l(40+j*80,83,40+j*80+(z?1:-1)*(j?29:9),35,ochre,1.5))),
    ['两条视线分别从井底和开阔处出发。','tiny 和 wide 是各自看到的范围。天空并没有随它们的位置改变。']);
  column(22,'质量和容积',(n,rows,v)=>twin(n,rows,v,(j,x)=>n?
    r(j?6:10,z=>box(x-30+12*(z%5),41+15*Math.floor(z/5),11,14,sea,1)):
    r(j?3:2,z=>box(x-26+18*z,46,15,18,slate,1)+round(x-19+18*z,44,3,ink))),
    ['每个砝码代表 1 kg。A 比 B 轻 1 kg。','每个格子代表 1 L。A 比 B 大 4 L。容积较大的箱子反而较轻。']);
  subjects(24,'材料和颜色',[['wool','wool'],['blueCoat','redCoat']],['两件都是羊毛制的。','颜色分别是蓝色与红色。']);
  subjects(25,'季节和钟点',[['sun','snowPerson'],['clock','clock']],['电话里两人分别说夏季和冬季。','两份口述记录都写上午十点。']);
  subjects(26,'穿着和活动',[['coat','shorts'],['child','child']],['一个地方穿外套，一个穿短裤。','两个地方都提到散步。']);
  subjects(28,'活动和食物',[['dancer','dancer'],['pie','rice']],['两篇都写到跳舞。','吃到的东西分别是馅饼和米饭。']);
  subjects(30,'产品和原料',[['basket','shirt'],['stems','wool']],['竹篮和棉衫是制成品。','竹茎和棉纤维是原料。图中线团示意纤维。']);
  subjects(31,'主题和交通',[['island','island'],['boat','plane']],['两次都围绕岛上生活。','分别乘船和飞机。']);
  column(32,'终值和升温量',(n,rows,raw)=>{
    const points=[[25,23],[20,12],[5,11]][n],tags=points.map(z=>(n===2?'+':'')+z+'°C');
    return twin(n,rows,tags,(j,x)=>{
      const reading=n===2?[25,23][j]:points[j];
      const y=82-reading*2,base=82-[20,12][j]*2;
      return box(x-8,29,16,57,paper,6)+b(x-5,y,10,reading*2,n===2?slate:coral,3)+
        round(x,82,7,n===2?slate:orange)+r(6,z=>l(x+10,82-z*10,x+16,82-z*10,slate,1.1))+
        (n===2?b(x-5,y,10,base-y,orange,1)+arrow(x-17,base,x-17,y,coral)+l(x-17,base,x+6,base,ink,1.4):'');
    });
  },['终值相差 25 − 23 = 2°C。','起点相差 20 − 12 = 8°C。','A 上升 25 − 20 = 5°C。B 上升 23 − 12 = 11°C。题目问终值差。'],['看终值','看起点','看升温']);
  column(34,'沿河与向下量',(n,rows,v)=>n?twin(n,rows,v,(j,x)=>b(x-27,30,54,j?56:28,sea,4)+
    arrow(x,30,x,j?86:58,ink)):bars(rows,[80,70],80,v,10),
    ['沿河长度每格 10 km。A 更长，多 10 km。','竖直箭头只比较深度，B 比 A 深 4 m。']);
  subjects(36,'流向和受益对象',[['pond','ocean'],['wheat','wheat']],['A 直接流入湖，B 流入海。','两条河都为庄稼供水。']);
  column(37,'位置和温度',(n,rows,v)=>n?bars(rows,[24,32],32,v,4):
    twin(n,rows,v,(j,x)=>at(x,52,prop.dunes,.61)+(j?'':b(8,68,62,14,sea,5))),
    ['只有 A 靠海。','两地白天相差 8°C。这组记录不能单独证明温差成因。']);
  subjects(38,'手段和目的',[['bus','bike'],['car','car']],['一项增加公交，另一项修自行车道。','目标都是缓解交通，实际效果没有记录。']);
  column(39,'问候和餐食',(n,rows,v)=>twin(n,rows,v,(j,x)=>n?glyph(j?'bread':'soup',x,56):
    glyph(j?'child':'waving',x,58,1,j?42:0)),['分别挥手和鞠躬。','餐桌上分别有汤和面包。']);
  scales(40,'时间和距离',[15,4],[1,1],['同一场比赛用时短的更快，Kay 少用 1 秒。','跳远成绩另用米来量，Jo 多 1 米。']);
  scales(41,'分阶段计算用水',[40,40],[5,5],['制作阶段 A 多用 15 L。','使用阶段 B 多用 5 L。两栏不能互换。']);
  subjects(42,'场合和词语',[['waving','waving'],['@Hi!','@Hello!']],['两次都是打招呼。','措辞分别是 Hi 和 Hello。']);
  column(43,'绕行时间和范围',(n,rows,v)=>n?twin(n,rows,v,(j,x)=>glyph('globe',x,57)):
    bars(rows,[3,5],5,v,1),['每格一天。B 在模型中多绕行两天。','两者只是社团中的模型，没有给出真实航天任务资料。']);
  subjects(44,'老址和住房',[['tower','cross'],['home','home']],['A 保留旧址，B 移除旧址。','两处住房都重建了。']);
  subjects(46,'学习和工作地点',[['school','home'],['barn','store']],['分别在学校和家里学习。','农场和商店是工作地点。']);
  sets(48,'选项与喜好','bowl',['rice','rice'],['每个碗代表一种可选的菜。B 多两种。','两处最喜欢的都是米饭。']);
  column(50,'观察面积和鸟数',(n,rows,raw)=>{
    const data=[[1,3],[8,12],[8,4]][n],unit=[' km²',' 只',' 只/km²'][n];
    return stage('light')+r(2,j=>tag(40,14+53*j,rows[j],68,j?jade:blue)+
      title(116,18+53*j,data[j]+unit,78,ink,12.5)+r(data[j],z=>n===0?box(14+24*z,26+53*j,21,21,sea,1):
        glyph('bird',15+z*(n===2?17.5:11.7),39+53*j,n===2?.33:.21)));
  },['B 调查的面积是 A 的三倍。','总数 12 比 8 多，但调查面积也不同。','A 为 8 ÷ 1 = 8，B 为 12 ÷ 3 = 4。只能比较这次调查范围内的每平方千米观察数。'],['看面积','看总数','每平方千米']);
  subjects(51,'经历和感受',[['nervous','calm'],['oar','oar']],['第一次紧张，后来放松。','运动都是划船。']);
  column(52,'叶形和叶长',(n,rows,v)=>n?bars(rows,[5,6],6,v,1):
    twin(n,rows,v,(j,x)=>at(x,55,shape('M0-23C21-23 21 23 0 23C-21 23-21-23 0-23Z',teal)+l(0,-18,0,25,ink,2))),
    ['两片叶子的形状都写 oval。','每格 1 cm，B 长 1 cm。']);
  scales(54,'路程与用时',[2,25],[1,5],['两条路线长度都是 2 km。','B 需要的时间多 5 分钟。']);
  function install(row){
    const [id,name,key,type]=row,[chapter,k]=key.split('-').map(Number);
    const alias=({3:'a',9:'b',14:'c',10:'d',18:'e',19:'f'})[chapter]+k;
    if(labs[id])throw Error('Duplicate '+id);
    const [one,two,pass,miss,why]=row.slice(5),order=(k+name.length+pass.length)%2;
    const choices=order?[miss,pass]:[pass,miss];
    const diagram=diagrams[alias];
    if(!diagram)throw Error('Missing diagram '+alias);
    let task;
    if(chapter===3||chapter===9||chapter===14){
      task=(chapter===3?roles:conversation)(k,row.slice(4,6),[row[6],row[8]],[row[7],row[9]],row[10]);
    }else if(chapter===10)task=wires(k,row[4].split('/')[0],one.split('/'),two.split('/'),[pass,miss],why);
    else if(chapter===18)task=beforeAfter(k,[one,two],choices,order,why,diagram);
    else task=table(k,name,type.split('/'),row[4].split('/'),[one.split('/'),two.split('/')],choices,order,why);
    const old=task.controls,used=new Set(old.flatMap(q=>q.labels||[])),idx=old.length,extra=diagram.control;
    const axis=extra.labels?C(extra.name,extra.labels.map(z=>used.has(z)?'图中 '+z:z),extra.start):extra;
    const words=task.prompt+(axis.labels?'点右图切换':'拖右图调整')+'「'+extra.name+'」。';
    lab(id,name,'scenes-897-'+key,words,[...old,axis],task.action,(values,show)=>{
      const n=values[idx],[cards,spoken,current,proof,i]=task.render(values,show);
      const [art,status,detail]=diagram.paint(n,i,row);
      const scene=part('trial',at(190,29,art+b(0,0,160,112,'transparent')));
      const handle=axis.labels?tap(idx,(n+1)%axis.labels.length,scene):drag(idx,scene,126/(axis.max-axis.min));
      const buttons=axis.labels?r(axis.labels.length,z=>{
        const w=160/axis.labels.length,x=190+z*w;
        return tap(idx,z,roundBox(x,162,w-2,31,z===n?jade:paper,z===n?jade:fog)+title(x+w/2-1,182,axis.labels[z],w-7,z===n?paper:ink,13));
      }):rail(idx,n,axis.min,axis.max,207,333,178);
      const whole=roundBox(184,3,172,194,paper,'#b9d6cc')+tag(210,16,axis.labels?'对照':'演示',42,jade,12.5)+
        title(293,20,diagram.name,116,ink,14)+handle+title(270,155,status,154,jade,13.5)+buttons;
      const extraInfo=chapter===18?'所选结论 '+choices[values[1]]+'。':
        chapter===10||chapter===14||chapter===9?(values[2]?'已标出原句线索。':'提示未展开。'):'';
      const note=status+' · '+detail+extraInfo;
      return [part('outer',cards)+part('figure',whole),spoken+'\n'+current+'\n'+note,proof+'\n'+note];
    });
    const entry=labs[id];
    if(!entry)return;
    // Animation follows the illustration. The chosen source supplies the audio.
    // Restore the classroom's tab and notebook order before handling any input.
    const run=entry.run;
    entry.run=(root,result)=>{
      run(root,result);
      const tools=root.querySelector('.scenes897 .project-tools');
      tools.prepend(tools.lastElementChild);
    };
    englishPlayback880(entry,axis);
    const setup=entry.run;
    entry.run=(root,result)=>{
      setup(root,result);
      const tools=root.querySelector('.scenes897 .project-tools');
      tools.append(tools.firstElementChild);
      const panel=root.querySelector('.scenes897'),stage=panel.querySelector('.project-stage');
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
      tools.children[task.voice].addEventListener('click',e=>{
        if(e.isTrusted&&e.target.closest('button'))listen?.click();
      });
      stage.addEventListener('click',e=>{
        if(e.isTrusted&&e.target.closest('[data-tap="'+task.voice+'"]'))listen?.click();
      });
      sync();
    };
  }
  install(["english.pep-three-upper-plant-help","从英语植物主题图找谁给谁提供了什么","3-13","nature","~Trees~ give birds a home.","~Birds~ carry seeds away.","trees","give shelter","birds","carry seeds","交换主语后，动作方向也会变化。"]);
  install(["english.beijing-four-lower-check-who-is-doing-a-weekend-activity-with-whom","借 with 给英语周末图补上一起活动的人","3-14","day","I run with ~Max~.","I paint with ~Tia~.","run with","Max","paint with","Tia","with 后的人要连到对应活动。"]);
  install(["english.beijing-four-upper-ingredients-versus-steps","用英语清单和顺序词分清需要什么与下一步做什么","3-16","bag","First, we need ~cloth~.","Next, ~fold it~ in half.","需要的材料","cloth","下一步","fold it","it 指向前一句中的材料。"]);
  install(["english.jieli5b-plans-use-a-previous-turn-as-a-reason-without-reassigning-the-next-turn","根据昨天的轮值说明今天是谁负责","3-39","day","~Yesterday~, Ann was on duty.","~Today~, Pat takes over.","昨天","Ann","今天","Pat","take over 表示接手。"]);
  install(["english.pep5b11-mime-p53","分清被观察的动物与正在模仿的人","3-43","animal","A ~duck~ flapped its wings.","~Ray~ copied the duck.","观察对象","duck","模仿者","Ray","copy 后的对象是被模仿的一方。"]);
  install(["english.write-a-short-helping-poem-with-readable-action-and-rhyme","用简短英语诗写清谁需要帮助及做了什么","3-44","story","~Ted~ dropped his hat.","~Dee~ picked it up for him.","需要帮助","Ted","提供帮助","Dee","it 指帽子，him 指 Ted。"]);
  install(["english.beijing-six-lower-keep-the-introducer-out-of-the-to-field","给朋友的朋友写英语自我介绍时分清介绍人和收信人","3-47","note","~Li~ gave me your address.","Dear ~Kay~, let me introduce myself.","介绍人","Li","收信人","Kay","称呼语指出信写给谁。"]);
  install(["english.beijing-six-upper-keep-the-travel-and-activity-columns-apart","按人物分栏记录英文暑假介绍的去法和活动","3-49","travel","~Bo~ went by train and swam.","~Amy~ went by bus and climbed.","Bo","train · swim","Amy","bus · climb","按姓名把交通和活动整理在同一栏。"]);
  install(["english.family-outing-roles","核对家庭出游地点和各人任务","3-50","travel","At camp, ~Ted~ put up the tent.","~Jo~ took photos there.","Ted","tent","Jo","photos","there 指同一地点，任务分别完成。"]);
  install(["english.fltrp-wusi-six-lower-distinct-clothes-diary","从英文街头日记对准人物服饰和当下动作","3-59","day","The boy in ~red~ is running.","The girl in ~blue~ is waving.","red","running","blue","waving","颜色是人物线索，后面才是动作。"]);
  install(["english.she54-six-lower-distinct-weather-photo","在英文天气图注中区分天气现象与人物行动","3-69","day","It was ~raining~ hard.","Kim ~opened an umbrella~.","天气","rain","人物行动","umbrella","天气现象和人的反应分别说明。"]);
  install(["english.animal-interaction-map-each-direction-of-evidence","在英语动物观察材料中分别写清两个方向上的行动与结果","3-75","animal","Bees get ~nectar~ from flowers.","Flowers get ~pollen~ from bees.","bees get","nectar","flowers get","pollen","get 和 from 之间的对象表示得到的东西。"]);
  install(["english.distinguish-field-for-english-names-places-and-titles","在双语索引中区分人物、地点、活动和作品题名","3-76","book","~Kim~ is the author.","~Lake Walk~ is the book.","作者","Kim","作品","Lake Walk","专名需要结合所在栏目判断类别。"]);
  install(["english.fltrp-seven-upper-distinct-animal-help","在英语动物单元总结中分清帮助的方向","3-79","animal","The dog ~guides~ its owner.","The owner ~feeds~ the dog.","dog","guides","owner","feeds","同一对伙伴互换行动方向。"]);
  install(["english.fltrp-wusi-seven-lower-distinct-space-roles","用英语把航天项目的名称、任务与观测对象对应起来","3-86","lab","~Moon Eye~ maps craters.","~Sun Eye~ tracks sunspots.","Moon Eye","craters","Sun Eye","sunspots","对照这两项虚构观测任务中的项目名和对象。"]);
  install(["english.she54-seven-lower-distinct-tree-scene","从英文树木主题图分清环境、人物和动作","3-90","nature","~Leo~ watered the tree by the gate.","~Sue~ drew the tree by the pond.","gate","Leo watered","pond","Sue drew","把环境线索同人物动作组合。"]);
  install(["english.she54-seven-upper-distinct-jobs-mentioned","核对英文歌曲文字稿里实际提到的职业","3-91","music","In our class verse, ~Dad~ is a chef.","~Mum~ is a pilot in the next line.","Dad","chef","Mum","pilot","只提取文字说明明确提到的职业。"]);
  install(["english.yilin-seven-lower-distinct-cut-words","按英文工艺术语区分工具与成品","3-92","bag","A ~brush~ is used to paint.","The finished work is a ~fan~.","工具","brush","成品","fan","工具用于制作，成品是制作结果。"]);
  install(["english.yilin-seven-upper-distinct-hobby-correction","按英文爱好材料改正人物与周末活动的错配","3-96","day","On Saturdays ~Li~ draws.","On Sundays ~Jo~ swims.","Li","drawing","Jo","swimming","订正错配时保留人物对应的周末活动。"]);
  install(["english.fltrp-eight-lower-distinct-evidence-comment","从英语助人故事中挑选能支持人物评价的行动","3-98","story","~Jo~ shared her last pencil.","~Ted~ waited quietly for an hour.","generous","Jo","patient","Ted","行为支持一次情境中的评价。"]);
  install(["english.fltrp-eight-upper-distinct-hero-comment","把英文人物卡上的具体行动改写为有依据的短评","3-103","story","~Ted~ returned the lost wallet.","~Ana~ shared a meal with a guest.","honest","Ted","generous","Ana","短评需要与具体行为对应。"]);
  install(["english.fltrp-eight-upper-distinct-profile-check","在英语人物稿中补出应对困难的具体行动","3-104","story","The road was ~blocked~.","Sam ~found a second path~.","困难","blocked road","应对","another path","困难出现后寻找采取的具体行动。"]);
  install(["english.good-read-keep-novel-events-out-of-a-readers-learning-column","把英文读书报告的人物行动与报告者学到的内容填入不同栏","3-105","book","The hero ~kept trying~.","I learnt to ~face mistakes~.","人物行动","kept trying","读者收获","face mistakes","读者的 I 和书中人物分开记录。"]);
  install(["english.kepu8-lower-revising-a-character-outline","按英语人物写作提纲检查段落分工","3-108","book","The opening ~names the scientist~.","The next part ~lists discoveries~.","开篇","identity","下一段","discoveries","把人物背景和主要成果分开组织。"]);
  install(["english.pep-eight-upper-distinct-message-route","沿英文动物故事还原求助消息的传递路线","3-111","animal","The fox called ~the owl~.","The owl passed the news to ~the bear~.","先接到消息","owl","后接到消息","bear","把上一句的接收者和下一句的发送者接起来。"]);
  install(["english.renai8l-enter-a-class-event-task-with-its-correct-owner-and-partner","按英语节目表对齐负责人、共同表演者和各自活动","3-112","music","~Jo leads~ the dance with Bo.","~Kim leads~ the song with Ray.","dance leader","Jo","song leader","Kim","with 后是共同表演者。"]);
  install(["english.sh8-appendix-check-role-before-promoting-a-person-name-to-author","从专名人名栏回查作者或人物身份","3-114","book","Author: ~Pat Wood~.","Main character: ~Tim Lake~.","作者","Pat Wood","主要人物","Tim Lake","完整人名要与栏目对应。"]);
  install(["english.sh8-comics-read-visible-and-audible-evidence-from-opposite-sides-of-a-screen","从英语皮影叙述分清屏前观众所见所闻与幕后人员做的事","3-115","field","The audience ~saw shadows~.","Backstage, Ann ~moved the figures~.","屏前","saw shadows","幕后","moved figures","画面与实现画面的操作分开说明。"]);
  install(["english.she-eight-lower-distinct-narrative-turn","用英语人物前后的行动说明态度怎样改变","3-117","story","First Lee ~stayed away~.","Later he ~joined the team~.","起初","stayed away","后来","joined in","前后行为变化能支持态度变化的解释。"]);
  install(["english.yilin-eight-lower-practice-project-target","从英语公益项目表拆开直接服务对象和最终目标","3-120","field","We read to ~young children~.","Our goal is to ~grow reading habits~.","服务对象","children","长期目标","reading habits","受益人和希望发生的变化分开看。"]);
  install(["english.yilin-eight-lower-sequel-state","在英文续写中保留人物当时的动作限制","3-121","story","Ben cannot ~run~ yet.","He can ~draw a map~.","暂时受限","run","可行行动","draw a map","续写要保留原文给出的动作边界。"]);
  install(["english.yilin-eight-upper-distinct-craft-diary","用英语日记的次序词追踪合作作品各自完成的部分","3-123","day","~First~, Amy drew the cover.","~Then~, Ken added a title.","Amy","cover","Ken","title","先按次序词追踪，再核对成员。"]);
  install(["english.compile-english-production-credits-from-recorded-roles","从多份记录整理英文演出分工与署名","3-125","music","Words by ~Jan~.","Stage design by ~Kai~.","文字署名","Jan","舞台设计","Kai","by 后分别标注负责人。"]);
  install(["english.fltrp-nine-upper-distinct-alert-chain","依照英语环保发明说明追踪接收信号和作出回应的人","3-126","lab","A sensor ~detects litter~.","A volunteer ~gets a message~.","检测方","sensor","消息接收人","volunteer","检测与接收信息由不同角色完成。"]);
  install(["english.fltrp-wusi-nine-distinct-competition-check","读英文征文启事时区分参赛者要写的内容和可获奖品","3-127","note","Write about ~a local hero~.","The winner gets ~a notebook~.","征文内容","local hero","奖品","notebook","指令说明要写什么，奖品说明可能得到什么。"]);
  install(["english.lujiao-pep-wusi-nine-whole-distinct-probes","按英文任务描述区分航天器与观测对象","3-128","lab","Probe A watches ~the Moon~.","Probe B watches ~Earth~.","Probe A","Moon","Probe B","Earth","探测器是执行者，观测天体是对象。"]);
  install(["english.lujiao-pep-wusi-nine-whole-distinct-textile","从英文丝绸故事判断动作的执行者与承受者","3-129","story","~Jo~ held the silk.","~Mia~ watched Jo fold it.","折丝绸的人","Jo","观察的人","Mia","watch 后还要核对实际执行动作的人。"]);
  install(["english.pep9-read-the-missing-role-in-a-relative-clause","读英语关系从句时分辨谁做了动作、谁接受动作","3-131","story","The boy who helped ~Ann~ waved.","The boy was ~Tom~.","帮助者","Tom","被帮助者","Ann","who 连接 boy，Ann 是 helped 的宾语。"]);
  install(["english.sh9-leisure-keep-a-filming-role-separate-from-a-later-award-in-a-two-part-transcript","用两段模拟英语播音区分拍摄分工与后来奖项","3-137","field","~Pat~ filmed the race.","~Kit~ won a prize afterwards.","拍摄者","Pat","获奖者","Kit","报道中的拍摄工作和奖项归属分别核对。"]);
  install(["english.sh9-twain-adapt-a-source-clue-into-a-visible-stage-action-and-assign-the-supporting-role","把英文故事的关键线索写成可演动作并明确舞台分工","3-138","story","~May~ plays the child who knocks.","~Ben~ makes the sound of rain.","May","knock","Ben","rain sound","动作表演与音效分工共同呈现故事线索。"]);
  install(["english.shanghai-wusi-nine-upper-distinct-robot","梳理英文环保发明报道中探测、收集和回传的分工","3-140","lab","The sensor ~finds litter~.","The boat ~collects it~.","sensor","finds","boat","collects","it 指垃圾，检测与收集是不同任务。"]);
  install(["english.she54-nine-lower-routine-outline","把英文环保人物介绍中的具体行动分配到对应段落","3-141","field","Our ~river work~ included clean-ups.","Our ~school work~ included talks.","河流行动","clean-ups","校园行动","talks","按活动场景分配具体事例。"]);
  install(["english.jieli4-review2-read-size-judgements-against-two-different-character-needs","用角色的具体需求解释为何同样是拒绝却有不同原因","9-21","bag","No, it's ~too big~ for my box.","No, it's ~too small~ to read.","收小积木","Try a smaller block.","远处看展牌","Try a larger sign.","都说 No，收纳时受盒子限制，看展牌时受距离影响。"]);
  install(["english.earth-space-english-rotate-versus-orbit","用英语从示意图分清天体自转和绕行","9-34","lab","Earth spins on ~its axis~.","Earth travels ~around the Sun~.","地轴","It rotates.","太阳","It orbits the Sun.","绕自身轴转和绕太阳运行，参照对象不同。"]);
  install(["english.shanghai6-below-zero-temperature","把英语气温中的 below zero 和 minus 对回负号","9-42","clock","It's ~five below zero~.","It's ~plus five~.","零下","Minus five degrees.","零上","Five degrees above zero.","below zero 和 minus 都可用来表示零下。"]);
  install(["english.she54-seven-lower-distinct-tree-parts","读英文树木示意图辨认树干、树枝和根","9-52","nature","What grows ~under the ground~?","What grows ~from the trunk~?","地下部分","The roots.","树干分出的部分","The branches.","树干 trunk 支撑树枝 branches，树根 roots 通常伸入土中。"]);
  install(["english.kepu8-lower-separate-purpose-from-device-in-pictures","给英语网络活动图补充目的明确的对话","9-58","club","Why do you go ~online~?","Which ~device~ do you use?","说明目的","To look up new words.","说明设备","My tablet.","why 要说明目的或原因，device 问使用的设备。"]);
  install(["english.sflep-eight-lower-separate-robot-build-power-and-task-labels","按英文机器人示意图的指向分清外形、动力和可执行任务","9-60","lab","What ~powers~ the robot?","What can the robot ~do~?","动力","A battery.","任务","It can sort boxes.","动力来源不同于外形和用途。powers 在这里是动词。"]);
  install(["english.sh8-help-use-health-article-headings-and-directional-roles-as-reading-evidence","按提问定位英语说明文栏目并看清示意图的箭头角色","9-63","field","Arrow ~starts~ at the Sun.","Arrow ~ends~ at the leaf.","起点","Where does light come from?","终点","What receives the light?","先弄清箭头表示光的传播方向，再读起点和终点。"]);
  install(["english.sh8-space-read-an-english-position-diagram-by-checking-matching-constraints","用英语位置示意图核对多条线索是否指向同一候选点","9-65","map","A and B are ~north~ of the lake.","Only B is also ~by the gate~.","第一条线索","A or B could fit.","再加第二条","Only B fits both.","保留同时满足两个位置条件的候选点。"]);
  install(["english.bnu-nine-upper-recognise-politeness-before-a-gift-objection","辨认英语礼物建议里先肯定再婉拒的真实限制","9-68","bag","A lovely bag, ~but too big~.","A nice pen, ~but too costly~.","尺寸限制","Let's find a smaller one.","预算限制","Let's find a cheaper one.","but 后面的限制决定如何调整礼物建议。"]);
  install(["english.sflep-nine-lower-distinguish-an-offer-to-help-from-a-request","听辨 Would you like me to 和 Would you like to 里的行动者","9-76","chat","Would you like ~me to~ read it?","Would you ~like to~ read it?","说话人提议帮忙","Yes, please read it to me.","邀请对方行动","Yes, I'll read it aloud.","留意 me。没有 me 时，第二句邀请听者朗读。"]);
  install(["english.starting-line-g2l-use-the-new-board-square-before-asking-about-a-game","到新格后按那一格的动作图提问","14-7","game","New square: ~swim~.","New square: ~jump~.","游泳格","Can you swim?","跳跃格","Can you jump?","走到新格后要按新图示换动词。"]);
  install(["english.answer-weather-for-the-current-scene","根据眼前的天气回答英文提问","14-8","nature","What's the ~weather~ like?","What's the ~weather~ like now?","早上窗外","It's rainy.","傍晚窗外","It's snowy.","问句相似，按当前窗外的画面描述天气。"]);
  install(["english.name-plural-animal-groups-in-an-english-exchange","围绕一组动物用 What are they 和 They’re 交流","14-9","animal","What are they? ~Quack~!","What are they? ~Moo~!","池塘边","They're ducks.","草地上","They're cows.","they 指多只动物，回答也用复数形式。"]);
  install(["english.yilin3-find-a-farm-group-from-a-location-clue-before-naming-it","先按英语处所线索定位，再从多组动物中认出问的是哪组","14-14","animal","What do you see ~on the pond~?","What do you see ~under the tree~?","水面","Two ducks.","树下","A dog.","先确定所问位置，再匹配该处动物。"]);
  install(["english.pep5b11-now-p56","从动物群体的动作判断复数问句的回答","14-34","animal","What are the birds doing ~up there~?","What are the fish doing ~in the lake~?","空中的鸟","They're flying.","水里的鱼","They're swimming.","they 指一群动物，动作应和观察到的场景相符。"]);
  install(["english.jieli6a-keep-owner-and-candle-count-apart","读英语生日问答，分别确认过生日的人和蜡烛数量","14-41","day","~Whose~ birthday is it?","~How many~ candles are there?","寿星","It's Ana's.","蜡烛","Nine.","whose 问归属，how many 问数量，不能拿数量代替人物。"]);
  install(["english.trace-an-english-design-analogy-by-a-shared-function","从英语设计叙述里核对借鉴的共同功能","10-0","L","哪一对有相同作用？/duck/plant","Duck foot/Leaf roof","push water/block sun","Like a paddle, it ~pushes water~.","Like a hat, it ~shades~ us.","设计从自然中借鉴共同功能，别只比外形。"]);
  install(["english.fltrp-nine-upper-distinct-tool-demo","在英语工具介绍中分开操作顺序和最终用途","10-2","L","操作步骤和最终用途/work/lens","Turn a dial/Read print","adjust focus/see letters","First, turn it ~to focus~.","Then use it ~to read small print~.","调焦是操作，读清小字才是使用目的。"]);
  install(["english.ljpep-eight-upper-distinct-research-summary","在英语气象职业摘要里分清收集的资料和资料的用途","10-3","L","天气资料与用途/sun/page","Rainfall/Forecast","data collected/prediction","We ~measure~ rainfall.","We use data ~to predict~ the weather.","measure 接记录的数据，predict 说明资料的用途。"]);
  install(["english.beijing-five-lower-group-examples-under-their-main-uses","读英语分点说明时把例子归回用途要点","10-5","L","把两个例子归入用途/page/screen","Notebook/Camera","store words/save pictures","Write down ~new words~.","Take a ~photo~ of a tree.","看例子实际保存的内容，匹配用途标题。"]);
  install(["english.pep-three-lower-distinct-tools-contrast","读懂英文动物观察故事中能力差异和工具的作用","10-6","L","工具补足哪种能力？/lens/book","Lens/Step","see detail/reach higher","Small marks look ~larger~.","I stand ~higher~ on it.","放大观察和垫高位置是两种不同作用。"]);
  install(["english.pep-three-lower-distinct-tools-learn","从英文学习任务中选出能完成任务的文具","10-8","L","按学习任务挑文具/page/work","Ruler/Eraser","draw a line/remove marks","I need a ~straight line~.","I want this pencil mark ~gone~.","直尺用于画直线，橡皮可以擦掉铅笔印。"]);
  install(["english.jieli4-watch-match-an-invention-label-to-the-evidence-given-by-the-display","在英语展签里根据已给用途核对发明名称","10-11","L","按展签认发明/clock/map","Clock/Compass","tell time/find direction","It shows ~hours and minutes~.","Its needle shows ~north~.","两样展品都有指针，用途词才能区分。"]);
  install(["english.match-a-clothing-design-to-a-user-need","从英语服装要求判断设计能否解决使用问题","10-12","L","设计解决什么问题？/work/night","Hood/Reflector","cover head/be seen","It keeps rain off ~my head~.","It shines back ~light at night~.","防雨帽和反光部件应分别对齐需求。"]);
  install(["english.pep-four-lower-original-farm-products","分开介绍农场里有什么和能得到什么","10-13","L","农场有哪些产出？/animal/plant","Hens/Apple trees","eggs/fruit","The hens lay ~eggs~.","We pick ~apples~ in autumn.","左侧是农场里有的，右侧是能得到的。"]);
  install(["english.jieli5a-life-use-screen-content-to-tell-studying-online-from-watching-a-programme","依据屏幕内容区分在线学习和看节目","10-14","L","辨认屏幕上的活动/screen/screen","A lesson/A show","practise/watch a story","I answer the teacher's ~questions~.","I watch the next ~episode~.","媒介相同，具体动作才能说明在学习还是看节目。"]);
  install(["english.jieli5b-direct-supermarket-and-post-office-by-the-service-requested","按购买食品与寄送邮件定位 supermarket 或 post office","10-15","L","按事务选择地点/meal/page","Supermarket/Post office","buy food/mail a letter","I need to ~buy rice~.","I need to ~send a letter~.","事务对应地点，post office 作为整体理解。"]);
  install(["english.jieli5b-review-identify-a-question-first-before-reading-a-reordered-sentence","从词序区分提问和陈述，再记录句子用途","10-16","L","词序决定句子用途/chat/page","Are you ...?/You are ...","ask/tell","~Are you~ busy?","~You are~ busy.","一般疑问句把 are 放在主语前，陈述句把主语放前面。"]);
  install(["english.listen-to-a-food-origin-and-keep-its-use-separate","从英语食物介绍中分清产地与用途","10-17","L","食物介绍的两栏/map/meal","Grown in/Used for","origin/purpose","This rice is grown ~in town~.","We use it ~for cakes~.","in 后接产地，for 后面给出用途。"]);
  install(["english.beijing-six-lower-explain-a-uniform-feature-by-its-use","用英语为校服设计中的一个细节说明用处","10-18","L","校服的细节与用途/work/page","Pocket/Zip","hold a card/close a coat","My card fits ~inside~.","Pull it up to ~close~ the coat.","从细节能完成的动作说明为什么这样设计。"]);
  install(["english.beijing-six-upper-choose-a-learning-tool-by-the-missing-step","从英语学习工具介绍选出能解决眼前困难的功能","10-19","L","哪项功能能帮上忙？/book/screen","Dictionary/Replay","check meaning/hear it again","I don't know this word's ~meaning~.","I missed ~the last sentence~.","查词义和重新听是两种需求。"]);
  install(["english.beijing-six-upper-tell-handing-down-from-repurposing","从英文旧衣记录分清转给别人穿和改作新用途","10-21","L","旧衣的两条去向/people/work","Pass on/Make a bag","wear again/new use","My cousin ~wears~ the old coat.","This shirt ~became a bag~.","保留穿着用途和改变用途要分别记录。"]);
  install(["english.energy-use-to-purpose-complete-the-action","用 use…to… 说明电力给设备带来的用途","10-23","L","用 use ... to ... 说明功能/screen/sun","Fan/Lamp","move air/give light","We use power ~to move air~.","We use power ~to light the desk~.","to 后面的动作说明用电实现的功能。"]);
  install(["english.fltrp-wusi-six-lower-distinct-town-compounds","从英文城镇地点复习辨认复合地名和对应事务","10-24","L","把复合地名作为整体/road/book","Bus stop/Book shop","catch a bus/buy a book","We wait here ~for a bus~.","They ~sell books~ here.","末词 stop 和 shop 改变场所的用途。"]);
  install(["english.jieli6b-tool-p8","没有尺子时辨认可替代的直边","10-26","L","哪条边可以替代直尺？/book/meal","Book edge/Plate rim","straight/curved","My book has a ~straight side~.","My plate is ~round~.","只用于辅助画直线，书边没有长度刻度。"]);
  install(["english.material-objects-adjective-properties-and-suitable-use","用 made of 和材料特性词说明物件的部分及用途","10-27","L","材料特点与部件/work/meal","Glass lid/Cloth strap","see inside/carry easily","The lid is ~clear~ glass.","A ~soft~ strap goes on my shoulder.","made of 介绍材料，clear 和 soft 再说明为什么合用。"]);
  install(["english.pep-six-lower-reading-stage-sale","从英文短剧的接话顺序判断交易双方和物品用途","10-28","L","短剧中的角色和用途/work/chat","Buyer/Seller","needs ink/offers pens","“My pen is ~out of ink~.”","“These pens are ~for sale~.”","从需要和提供商品的台词确定角色。"]);
  install(["english.pep-six-upper-original-source-use","在能源话题中分清来源和使用场景","10-29","L","能源来源和设备/sun/work","Sunlight/Fan","source/end use","Power comes ~from the sun~.","We use power ~to move air~.","from 找来源，to 后面读使用的目的。"]);
  install(["english.animal-description-link-feature-to-a-supported-function","从动物说明中核对特征和材料明确给出的作用","10-30","L","动物特征与作用/duck/animal","Webbed feet/Thick fur","push water/keep warm","These feet help it ~swim~.","Its coat ~keeps heat in~.","只用材料明确给出的作用，分别对准身体部位。"]);
  install(["english.fltrp-seven-upper-distinct-plant-review","区分英语植物反思中对自然和对人的作用","10-33","L","对自然和对人的作用/animal/people","Birds/Readers","nest site/shade","Birds ~nest~ in the branches.","Children read ~in the shade~.","同一棵树对两类对象可以起不同作用。"]);
  install(["english.fltrp-wusi-seven-upper-distinct-object-caption","给英文历史展签区分实物记录与用途推测","10-35","L","展签上什么仍是推测？/lens/museum","We found/May hold","record/possible use","We found a ~stone bowl~.","It ~may~ have held grain.","出土物有记录，用途说明里的 may 需要保留。"]);
  install(["english.fltrp-wusi-seven-upper-distinct-special-feature","从英文理想住宅范文说明特别设施如何解决生活需要","10-37","L","根据住宅需求选设施/sun/work","Skylight/Lift","let light in/go upstairs","The room needs ~more daylight~.","I need to ~reach the top floor~.","采光和竖向通行需要不同设施。"]);
  install(["english.pep-seven-lower-distinct-quiet-quite","辨认英语近形词 quiet 与 quite 的字母顺序和用途","10-38","L","检查 i 后面的字母/book/chat","quiet/quite","not noisy/to a degree","Please be ~quiet~.","It is ~quite~ cold.","quiet 的结尾是 et，quite 是 te，第二词可以修饰 cold。"]);
  install(["english.plant-structure-claim-evidence","把英语植物说明中的器官和作用用证据连起来","10-39","L","把植物器官接到作用/plant/plant","Roots/Stem","take in water/carry water","Water ~enters~ through roots.","Water goes ~up the stem~.","从进入与向上运输两种观察定位相应功能。"]);
  install(["english.she54-seven-upper-distinct-layer-diagrams","对照两张英文分层图找出起相似作用的部分","10-40","L","不同材料的同一作用/work/plant","Raincoat/Roof tiles","keep body dry/keep room dry","The outer coat ~keeps rain off~.","The top layer ~keeps rain out~.","两层都起挡雨作用，但保护的对象不同。"]);
  install(["english.she54-seven-upper-distinct-smart-picture","区分智能家居插图里的物件和待求证的功能","10-41","L","哪些功能仍需确认？/screen/lens","In the picture/A question","what we see/what to test","I see ~a screen~ on the wall.","~Can~ it turn on the lights?","问句提出待确认功能，仅凭图中屏幕无法断定。"]);
  install(["english.yilin-seven-lower-distinct-school-paper","辨认英文自然主题校报的报头和栏目功能","10-42","L","报头和栏目各做什么？/page/plant","Masthead/Tree Watch","name the paper/collect news","~Nature News~ heads every issue.","We add ~tree reports~ each week.","报头标明整份报纸，栏目组织一类内容。"]);
  install(["english.yilin-seven-upper-distinct-design-purpose","写英文服装设计说明时用功能解释选材","10-43","L","根据衣服功能解释选材/work/work","Wool/Mesh","hold warmth/let air pass","Choose it to ~keep warm~.","Open spaces ~let air through~.","功能性理由要对应具体材料特征。"]);
  install(["english.yilin-seven-upper-distinct-room-purpose","依据英语校园地点的用途选择目的地","10-45","L","校园里应该去哪儿？/book/sport","Library/Gym","borrow books/play indoors","I want to ~borrow a book~.","We need ~an indoor court~.","按空间能提供的服务选目的地。"]);
  install(["english.digital-pictures-match-visible-control-labels-to-a-specific-action","从数字场景的按钮文字辨认可做的事","10-46","L","按钮文字说明什么？/screen/screen","Save/Preview","keep a copy/look first","I need to ~keep this draft~.","I want to ~see the layout~ first.","保存和预览执行不同动作，先读按钮动词。"]);
  install(["english.fltrp-eight-upper-distinct-rethink-failure","用英语区分失败后继续尝试和改换用途两种做法","10-48","L","失败后走哪条路？/work/work","Try again/Reuse","same goal/new purpose","I fixed it ~for the same task~.","I made it ~into a vase~.","修好后继续原任务和另作花瓶是不同策略。"]);
  install(["english.kepu8-money-match-shared-standard-and-physical-design-to-functions","分别解释共同交换标准与钱币形制的实用功能","10-50","L","共同标准和钱币形状/work/meal","Shared unit/Round coin","compare value/fit a holder","One unit helps ~compare prices~.","This shape ~fits the slot~.","共同单位用于比较，形状在这个例子里关系到实物放置。"]);
  install(["english.sh8-space-read-a-daily-task-detail-as-a-response-to-its-own-condition","把航天日常的动作分别对应它要解决的问题","10-53","L","航天日常动作要解决什么？/work/meal","Strap down/Use a pouch","hold tools/contain food","Loose tools ~float away~.","The pouch ~keeps food inside~.","动作要和被固定或收纳的对象一起读。"]);
  install(["english.yilin-eight-lower-practice-garden-design","从英文园林说明中解释建筑细节如何影响所见景物","10-57","L","园林细节怎样改变视野？/museum/plant","Window/Screen","frame a view/hide a path","We see a tree ~inside a frame~.","Part of the path ~disappears~.","框景和遮挡从所见范围的变化判断。"]);
  install(["english.yilin-eight-lower-practice-parcel-scope","用英语公益包裹说明核实 only 是否缩小了用途","10-58","L","核对 only 的范围/page/work","Only books/Books too","books alone/other items","Send ~only books~.","Send toys and ~books too~.","第一组排除玩具，第二组把书也包括在内。"]);
  install(["english.archaeology-description-compare-hypotheses-and-needed-evidence","比较英语考古说明的两项用途推测及证据缺口","10-59","L","用途推测和证据缺口/museum/lens","May hold oil/May hold food","oil traces/food remains","~No oil test~ is recorded.","~No food remains~ are reported.","两条推测分别还缺对应证据，不能把未检验当成已证实。"]);
  install(["english.fltrp-nine-upper-distinct-money-values","用英语消费情境说明金钱用途和无法只用价格衡量的价值","10-62","L","价格与个人价值/work/people","Price tag/Memory","cost/meaning","It ~cost~ two dollars.","It ~reminds me of home~.","价格可以比较开销，回忆说明物品的个人意义。"]);
  install(["english.fltrp-wusi-nine-distinct-course-fit","按英文成长课程简介把课堂活动与希望提高的能力对应","10-63","L","成长课程 · 活动与目标/people/page","Team game/Diary","cooperate/reflect","Players must ~work together~.","I ~look back~ on my day.","课程活动与希望发展出的能力分开，将目标对回做法。"]);
  install(["english.fltrp-wusi-nine-distinct-used-purpose","在英语设施介绍中区分用途和习惯于做某事","10-64","L","同样的 used to 如何区分？/work/people","is used to cut/is used to it","purpose/habit","This tool is used ~to cut~.","I am ~used to it~ now.","前者是工具被用来做什么，后者表示已经习惯。"]);
  install(["english.lujiao-pep-wusi-nine-whole-distinct-gadget","根据英文用途说明选出能完成任务的发明","10-65","L","按工作要求选工具/clock/lens","Timer/Lens","measure time/magnify","How long did it ~take~?","Make small print look ~bigger~.","计时和放大都需对应明确的任务。"]);
  install(["english.lujiao-pep-wusi-nine-whole-distinct-orbit","从英文卫星介绍判断用途与获得的信息是否匹配","10-66","L","卫星资料提供哪类信息？/sun/map","Weather/Navigation","cloud cover/position","This image shows ~clouds~.","The receiver finds our ~location~.","天气图像与定位服务提供的信息类型不同。"]);
  install(["english.lujiao-pep-wusi-nine-whole-distinct-space-benefit","区分英语太空访谈中已经实现与仍有可能的用途","10-67","L","已用与设想/screen/night","We use/We might","in service/possibility","We ~use~ this camera today.","We ~might~ build a bigger one.","情态词影响能否把设想写成现有功能。"]);
  install(["english.lujiao-pep-wusi-nine-whole-distinct-specs","从英语展会书面对话区分已展示功能与附赠物品","10-68","L","展会里的功能和附赠品/screen/work","Tracks time/Free case","feature/extra item","The watch ~records~ each lap.","A case ~comes with it~.","记录时间是功能，表盒是附赠的物品。"]);
  install(["english.pep-nine-upper-distinct-exhibit-user-function","读英文展品问答区分服务对象与具体功能","10-69","L","展品说明回答哪类问题？/people/clock","For whom?/What for?","users/purpose","~Young readers~ use it.","They use it ~to keep time~.","第一个问题找人，第二个找用途。"]);
  install(["english.sflep-nine-lower-define-a-tool-by-class-and-function","用类别名和 which 从句为英文工具词条写功能定义","10-70","L","用 which 补工具定义/page/work","A pen/A clip","writes/holds papers","A tool ~which writes~ in ink.","A tool ~which holds~ pages together.","先给类别名，再用 which 从句说明特有的功能。"]);
  install(["english.sh9-ideas-respond-with-a-concrete-application-after-a-definition-question","读清应用提问并用具体用途回答","10-72","L","按提问目的选择回答/screen/clock","What for?/When?","to read/at noon","I use the app ~to read~.","I use the app ~at noon~.","问用途给出动作，问时间给出时点。"]);
  install(["english.shanghai-wusi-nine-upper-distinct-design","从英文古建筑段落提取部件设计与实际作用","10-73","L","建筑部件的作用/museum/map","Eaves/Gate","shed rain/allow entry","The roof edge ~sheds rain~.","People ~enter~ through it.","从部件名和具体动作搭配确定建筑功能。"]);
  install(["english.weigh-a-materials-useful-service-and-environmental-cost","用英语比较材料提供的功能与处理负担","10-74","L","材料的功能与处理负担/work/plant","In use/After use","protect/remove waste","The wrap ~protects the glass~.","We must ~deal with the waste~.","包装有保护作用，使用后产生的处理任务属于另一阶段。"]);
  install(["english.season-changes-keep-then-now-same-place","用 then 和 now 对照同一地点的季节变化记录","18-0","park/snow","leaf/snow","Then the park was green.","Now it is snowy.","The same park looks different.","We visited two different parks.","地点没变，变化的是季节景观。"]);
  install(["english.she54-eight-upper-distinct-contrast-outline","在英文今昔对照写作中保持比较项一致并选用对照表达","18-1","town/town","bike/bus","I used to ride a bike.","Now I go by bus.","My way of travelling changed.","I changed my favourite food.","前后都在比较交通方式。"]);
  install(["english.yilin-5u-festival-time","按节日前后对照家庭习俗相同和不同之处","18-2","home/home","cake/cake:gift","We used to bake a cake.","Now we bake and give gifts.","Baking stayed. Gifts were added.","We stopped baking cakes.","对照一项保留的习俗和一项新增活动。"]);
  install(["english.she54-seven-lower-distinct-feeling-inference","依据英文故事中人物动作的前后变化推断情绪","18-3","class/class","sad/smile","At first I hid my face.","Later I smiled at them.","I seemed more at ease later.","I became more frightened.","从先后动作推断情绪，注意这是有依据的推测。"]);
  install(["english.yilin-6u-home-then-now","对照家庭购物和家务方式的今昔变化","18-4","shop/home","kit/box","We once went to the shop.","Now we order from home.","Our shopping method changed.","We stopped shopping.","对照购买地点与方式，仍然都在购物。"]);
  install(["english.yilin-nine-lower-reading-parallel-living","在英文今昔对照表中保持比较项目一致","18-5","home/home","book/speaker","We used to read the news.","Now we listen to it.","We get news in different ways.","We stopped following the news.","两边对象都是新闻，变化发生在接收方式。"]);
  install(["english.beijing-three-lower-notice-colour-changes-between-seasons","从英文四季小诗中找出同一景物的颜色变化","18-6","park/snow","leaf/snow","The hill was green in spring.","It is white in winter.","The hill changed colour.","The hill moved to another town.","季节、颜色和同一景物要保持对应。"]);
  install(["english.pep-three-lower-distinct-give-away","从英文旧物歌谣区分手里的东西和已送出的东西","18-7","home/home","cap:book/book","I had a cap and a book.","I gave the cap away.","I kept the book.","I kept only the cap.","从原来拥有的物品中扣掉已送出的那件。"]);
  install(["english.beijing-four-upper-trace-a-change-with-turns-into","用 turns into 读清自然现象变化的前后方向","18-8","snow/water","snow/boat","There was snow on the bank.","It turned into water.","The snow melted.","The water turned into snow.","turn into 的主语是原来的事物，后面接变化结果。"]);
  install(["english.beijing-four-upper-track-who-is-afraid","在年兽英语传说里追踪害怕的一方怎样变化","18-9","story/story","sad/pair","The villagers feared Nian.","Then Nian feared the noise.","The one afraid changed.","The noise feared the villagers.","传说中害怕的一方随情节改变，核对 fear 的主语。"]);
  install(["english.pep-four-upper-original-season-change","比较两张季节图里生活方式的变化","18-10","park/snow","ball/snow","We played ball in summer.","In winter we built snowmen.","Our outdoor games changed.","We stopped going outdoors.","对照两季相同的户外活动类别和不同的玩法。"]);
  install(["english.track-plant-diary-entries-by-day-and-change","用英语种植日记追踪可见变化及其日期","18-11","farm/farm","parcel/plant","May 2: only soil.","May 6: a green shoot!","The shoot was visible by May 6.","It was visible on May 2.","记录只能证明观察时已经出现，不能断定实际出现的精确时刻。"]);
  install(["english.contrast-height-then-and-now","用过去和现在的句子描述身高变化","18-12","class/class","#120/#128","I was 120 cm tall.","I'm 128 cm now.","I grew eight centimetres.","I became eight centimetres shorter.","同一单位下用现在值减去原值。"]);
  install(["english.jieli5b-photo-compare-a-matching-attribute-between-then-and-now","用同一属性对照两幅照片的今昔变化","18-13","home/home","plant/plant:plant","We had one plant.","Now we have two.","The number of plants changed.","The first plant doubled in height.","比较项是株数，没有量到单株高度。"]);
  install(["english.jieli5b-photo-distinguish-a-shared-then-description-from-one-persons-current-detail","多人共同的旧照描述与个人今天的情况分别写","18-14","class/class","pair/who","We both wore caps then.","Today I wear glasses.","Only my present look is given.","Both of us wear glasses now.","旧照的 we 不能直接替换现在的 I。"]);
  install(["english.jieli5b-room-track-only-the-object-that-changes-between-two-room-images","比较两幅房间图，只报告真正变化的物件","18-15","home/home","seat:book/seat:lamp","A chair and a book were here.","Now a chair and a lamp are here.","The chair is still present.","Everything is new.","两图都能看到椅子，不能把全部物品都写成新增。"]);
  install(["english.notice-what-a-school-gains","从故事中找出学校新增的设施或物品","18-16","class/class","book/book:globe","We had books in our room.","We have a globe too now.","A globe was added.","The books were removed.","too 标明新增项和旧物同时存在。"]);
  install(["english.pep5b11-diary-p43","从连续日记找到首次出现的变化","18-17","farm/farm","#1/leaf","Day one: no leaves.","Day two: the first leaf.","Day two has the first leaf record.","The first leaf was seen on day one.","按记录顺序寻找首次出现，不把较早的空白当成已有。"]);
  install(["english.old-new-technology-compare-what-a-task-can-do","从英文记录比较沟通方式能传递的信息和时间","18-18","desk/home","mail/speaker","Letters took days to arrive.","Now video calls are live.","We can see each other in real time.","Old letters always arrived instantly.","分别比较传递内容与等待时间。"]);
  install(["english.then-now-compare-same-indicator-with-dated-records","用有日期的英语记录核对同一地点的今昔变化","18-19","town/town","tree/house","In 2005 there was a tree.","In 2020 a hall stood here.","The hall is in the later record.","The hall is in the 2005 record.","保持地点相同，用明确年份确定先后。"]);
  install(["english.fltrp-seven-upper-distinct-reversed-care","比较英文家庭故事中小时候与现在照顾角色的交换","18-20","home/home","pair/drink","Mum once made tea for me.","Now I make tea for her.","The person serving tea changed.","Mum makes all the tea in both records.","对照动作主语与受益人，照顾角色互换。"]);
  install(["english.fltrp-wusi-seven-lower-distinct-school-tech","区分英语课堂科技文章里的旧工具、新用法与未来判断","18-21","class/class","book/globe","We used printed maps.","Now we use digital maps.","Today's tool is digital.","Printed maps will certainly disappear.","课堂用具变化已知，未来是否完全取代不能由此断定。"]);
  install(["english.fltrp-wusi-seven-upper-distinct-stage-versions","从英文音乐剧报道对比原有形象与新的舞台手法","18-22","story/stage","book/music","The tale began in a book.","Now it is a musical.","The same tale has a new form.","All the characters must be different.","改为舞台呈现不代表人物一定全部更换。"]);
  install(["english.school-week-display-with-checkable-evidence","给初中第一周海报选择可说明变化的经历","18-23","class/class","sad/pair","On Monday I knew no one.","By Friday I had a friend.","I made a friend in my first week.","I knew everyone before I arrived.","首周海报用具体事件支持变化。"]);
  install(["english.she54-seven-upper-distinct-city-reply","按使用场景归纳城市英语信息并回应今昔变化","18-24","town/town","place/phone","We used paper street maps.","Now we use a map app.","Both help us find places.","The app changed every street name.","同一找路任务可以借助不同工具。"]);
  install(["english.yilin-seven-lower-distinct-pet-ability","从英文宠物自述分清过去和现在的能力","18-25","field/field","dog/dog:ball","I couldn't fetch a ball.","Now I can bring it back.","I learned a new skill.","I can no longer fetch a ball.","按宠物的第一人称核对过去和现在的能力。"]);
  install(["english.yilin-seven-upper-distinct-school-archive","为英文学校沿革介绍核查历史年份与现状","18-26","class/class","#8/#12","In 1990 we had eight rooms.","We have twelve now.","There are four more rooms now.","Twelve rooms opened in 1990.","历史年份只约束第一项，现有数量要另记。"]);
  install(["english.complete-an-instead-of-comparison-with-the-same-task-and-a-specific-benefit","说明数字工具的改变时保留同一项任务","18-27","desk/desk","book/screen","We looked up words in books.","Now we use an online dictionary.","We still look up words.","We switched from reading to swimming.","工具改变了，两项任务仍是查词。"]);
  install(["english.fltrp-eight-lower-distinct-no-longer","用 no longer 复述英语自然观察中的过去与现在","18-28","water/water","fish/#0","Fish once lived in the pond.","We no longer see them here.","Fish sightings have stopped here.","Fish were never seen here.","no longer 对照以前和现在。未再看到不等于从未有过。"]);
  install(["english.fltrp-eight-lower-distinct-turning-point","在英语成长对照图中定位促成转变的建议","18-29","class/class","sad/speaker","I used to stay silent.","I spoke up after Jo's advice.","Jo's advice came before the change.","I spoke up before hearing Jo.","把建议放在发生转变的时刻之前。"]);
  install(["english.fltrp-eight-upper-distinct-mirror-reframe","在英文自述中找出同一特征获得新名字后的变化","18-30","desk/desk","sad/smile","I called it being slow.","Now I call it being careful.","My view of the same trait changed.","My speed certainly doubled.","变化的是命名或看法，不能直接推断实际速度。"]);
  install(["english.fltrp-eight-upper-distinct-perfect-first","用 have 和过去分词问答自己截至现在的经历","18-31","trip/trip","#0/#2","I had never been here.","Now I've visited twice.","I have been here twice so far.","I still haven't been here.","截至现在的经历可用 have 加过去分词表达。"]);
  install(["english.fltrp-eight-upper-distinct-rule-change","用英语规则反思句交代约定随时间的调整","18-32","class/class","clock/calendar","We once met every day.","Now we meet on Mondays.","The meeting rule changed.","Meetings were cancelled forever.","区分原约定和调整后的频率。"]);
  install(["english.kepu8-lower-before-and-now-class-attitudes","从英语自述中的时间词追踪学习态度","18-33","class/class","sad/smile","I hated reading at first.","Now I enjoy it.","My attitude became positive.","I still hate reading.","按 at first 和 now 对照对同一活动的态度。"]);
  install(["english.pep-eight-lower-distinct-practice-change","从英文爱好访谈辨别早期困难和目前的练习安排","18-34","stage/stage","sad/music","I struggled with the rhythm.","Now I practise each day.","Daily practice is my current routine.","I have mastered every rhythm.","现在的练习安排不能直接证明已经消除所有困难。"]);
  install(["english.sh8-wildlife-compare-old-and-new-worlds-with-matching-evidence-rows","沿同一项目对照英语故事里的新旧生活证据","18-35","home/home","lamp/lamp:lamp","We once had one lamp.","Now we have two lamps.","The home has more lamps.","The home must have doubled in size.","用同一项目说明生活变化，房屋面积没有资料。"]);
  install(["english.she-eight-lower-distinct-money-stages","梳理英文货币简史中直接交换与使用支付媒介的变化","18-36","shop/shop","fish:apple/#5","We traded fruit for fish.","Later we paid with coins.","Coins became a means of payment.","We always used coins.","区分物物交换和以货币为中介的交易。"]);
  install(["english.she54-eight-upper-distinct-before-after-images","从英语今昔对照图选出同一方面的变化并限制结论","18-37","town/town","bus/bus:bus","Our street had one bus line.","It now has two.","Our street gained a route.","Every city doubled its bus routes.","只对资料覆盖的街道作结论。"]);
  install(["english.she54-eight-upper-distinct-change-question","按英语提问的比较对象说明教育方式怎样变化","18-38","class/home","book/speaker","I learned in class before.","Now I also learn online.","I added an online option.","All classrooms have closed.","also 允许两种学习方式同时存在。"]);
  install(["english.she54-eight-upper-distinct-transport-dates","把英语交通图注的年份与描述过去或现在的时间表达配对","18-39","town/town","bike/bus","In 1980 most people cycled.","Today many take the bus.","Cycling was common in 1980.","No one cycles today.","用图注年份定位旧记录，many 不代表所有人。"]);
  install(["english.tell-a-setback-story-through-a-change-and-its-evidence","在英语成长故事里交代受挫后的尝试和可核查的变化","18-40","field/field","#1/#4","I scored once at first.","After practice I scored four.","My score rose by three.","My score fell after practice.","用同一指标核对练习后的变化。"]);
  install(["english.yilin-eight-lower-city-proof","用英文报道里的设施变化支持生活改善的具体判断","18-41","town/town","rain/house","We once waited in the rain.","Now the stop has a roof.","The roof gives us shelter.","It never rains here now.","设施改变的是候车条件，不能推出天气改变。"]);
  install(["english.yilin-eight-lower-practice-past-now-body","用今昔成对的英语细节展开家乡变化段落","18-42","town/town","tree/tree:tree","Our street once had one tree.","Now it has two rows of trees.","Our street looks greener.","Our town has no trees now.","街道树木的前后对照能支撑更绿的具体判断。"]);
  install(["english.yilin-eight-lower-practice-purpose-versus-now","从英语公益文章分开成立背景和今天的服务","18-43","class/class","book/pair","The club began as a book drive.","Today it also tutors children.","Tutoring is a present service.","It began as a sports team.","区分成立背景和现在增加的服务。"]);
  install(["english.bnu-nine-upper-use-a-growing-up-caption-to-show-a-changed-habit","为英文成长记录选用能显示习惯变化的前后材料","18-44","desk/desk","calendar/clock","I wrote once a month.","Now I write every day.","I write more often now.","The two habits are identical.","用月和日的时间范围比较频率。"]);
  install(["english.fltrp-wusi-nine-distinct-height-update","用英语转述山峰测量时分清旧值和新公布值","18-45","field/field","#A/#B","An old map marked 901 m.","A later survey reports 903 m.","The reported height rose by 2 m.","The mountain definitely grew by 2 m.","这是虚构的测量记录，数值修订不能单独证明山体真的增高。"]);
  install(["english.fltrp-wusi-nine-distinct-learning-shift","追踪英文交换生自述中从求助到独立学习的变化","18-46","class/class","pair/book","I once asked for every word.","Now I read alone first.","I try on my own before asking.","I never need help in any situation.","先独立尝试不等于以后绝不求助。"]);
  install(["english.fltrp-wusi-nine-distinct-retro-label","在英文怀旧展签中区分昔日常见与当下复兴","18-47","desk/shop","jar/jar:jar","These jars were once common.","Now they are popular again.","They have regained popularity.","No one used them in the past.","again 表示重新流行，保留早年常见的背景。"]);
  install(["english.lujiao-pep-wusi-nine-whole-distinct-artefact","辨认英文博物馆文字稿中曾经的猜测与后来的解释","18-48","story/story","zoom/lamp","People thought it was a cup.","The label now calls it a lamp.","The earlier idea was revised.","The cup theory is now confirmed.","旧猜测要按后来展签的解释更新。"]);
  install(["english.lujiao-pep-wusi-nine-whole-distinct-sorting","用英文垃圾分类记录说明做法产生的实际变化","18-49","home/home","box/box:box","We used a single bin.","Now we sort waste into two.","Our sorting practice changed.","The town produces no waste now.","记录可证明分类方式变化，没有给出垃圾总量。"]);
  install(["english.pep-nine-upper-distinct-invention-before-after","用英文发明访谈中的前后对比说明改变","18-50","lab/lab","clock/lamp","Lighting used to take a minute.","Now one tap turns it on.","The switch makes lighting easier.","The new lamp cannot be switched on.","用完成同一动作所需的步骤对照改进。"]);
  install(["english.shanghai-wusi-nine-upper-distinct-homes","从英文搬家回忆里分开过去住处与当前住处的特点","18-51","town/park","bus/tree","My old flat was by a bus stop.","My new home is near a park.","I live near a park now.","The park was beside the old flat.","保持原住处与现住处的特征分开。"]);
  install(["english.shanghai-wusi-nine-upper-distinct-prologue","从英文序章中区分旁观者最初的怀疑与后来的反应","18-52","stage/stage","calm/smile","The crowd doubted her plan.","Later they cheered.","Their response became warmer.","They kept doubting without a change.","先前的怀疑和后来欢呼属于同一群人。"]);
  install(["english.trace-what-a-young-craftsperson-changed-and-what-was-kept","用英语说明传统手艺中保留的技法与改变的展示方式","18-53","desk/stage","paint/paint:pair","She painted the design by hand.","Now she paints it live on stage.","Handwork remains. The setting changed.","A machine now paints every line.","把保留的技法与改变的展示场合分开。"]);
  install(["english.yilin-nine-upper-distinct-career-change-interaction","从英文转行叙述中找出工作内容与偏好的变化","18-54","desk/park","book/tree","I used to work indoors.","Now I prefer working outside.","I prefer outdoor work now.","The old job was entirely outdoors.","旧工作地点和如今偏好分别有不同证据。"]);
  install(["english.compare-friends-on-one-shared-criterion","在朋友介绍中用同一方面和尺度比较两个人","19-0","Lin/Jo","Height/Age","146 cm/12","142 cm/13","Lin is taller.","Jo is taller.","比较身高要用同一单位的长度，不能按年龄选。"]);
  install(["english.festival-feature-compare-one-shared-dimension","按相同方面比较不同英语节庆材料","19-2","Spring fair/Fall fair","Food/Month","rice/May","rice/October","Both fairs serve rice.","Both are in May.","两则介绍要选择相同方面对比。"]);
  install(["english.compare-school-journeys-by-route-and-barrier","比较英文校园报道中的上学路线和通行限制","19-3","Route A/Route B","Access/Distance","on foot/300 m","bikes allowed/500 m","Bikes can use route B.","The shorter route allows bikes.","能否骑车看通行限制，不能由路程长短决定。"]);
  install(["english.fltrp-eight-upper-distinct-before-tools","用英语对照同一任务在工具出现前后的做法","19-4","Then/Now","Tool/Task","paper map/find a street","map app/find a street","The tool changed.","The task changed.","找街道的任务相同，变化发生在使用的工具上。"]);
  install(["english.sh9-ideas-find-the-matching-condition-and-the-observation-in-an-english-comparison","找出英文比较中的相同条件和观察差异","19-5","Pot A/Pot B","Light/Water","sun/50 mL","shade/50 mL","Only the light differs here.","The water amounts differ.","两条记录中水量相同，照明条件不同。"]);
  install(["english.pep-three-lower-distinct-people-animals","读英文对照故事时找出人和动物共有的学习行为","19-6","Child/Pet","Learning/Place","watching/home","watching/park","Both learn by watching.","Both learn in the park.","共同点需要同时适用于两个对象。"]);
  install(["english.pep-three-upper-animal-parts","从英语动物开篇图辨认正在比较的部位","19-7","Cat/Dog","Tail/Ears","22 cm/small","30 cm/large","The dog's tail is longer.","The cat's tail is longer.","先确定身体部位，再对比同栏长度。"]);
  install(["english.pep-three-upper-family-size","比较两段英语家庭介绍，分开人数不同和感情相同","19-8","Jo's family/Kim's family","Members/Feeling","3/loved","5/loved","Kim's family has two more people.","Jo's family has more people.","感受到关爱相同，人数相差两位。"]);
  install(["english.pep-four-upper-original-holiday-contrast","从英语故事读出同一节日里的不同穿着","19-10","Ali/Lin","Clothes/Festival","coat/spring fair","shirt/spring fair","They dress differently.","They wear the same thing.","同一节日不代表穿同样的衣物。"]);
  install(["english.beijing-five-upper-which-one-or-who-in-a-reading-talk","从英语读书对话判断比较的是两本书还是两位角色","19-12","Book A/Book B","Pages/Hero","80/Lee","90/Jo","Book B is longer by ten pages.","Jo is ten years older.","页数是书的属性，不能套用到角色身上。"]);
  install(["english.jieli5a-food-find-an-overlapping-lunch-choice-without-losing-individual-orders","从两人午餐表找共同项并保留各自其他选择","19-14","Ana/Bo","Fruit/Drink","apple/milk","apple/tea","Both chose apples.","Both chose milk.","午餐表的共同选择和不同饮品要分别保留。"]);
  install(["english.jieli5a-rev-report-a-shared-hobby-without-assuming-the-same-school-subject","对比两人资料时区分共有爱好和各自的科目偏好","19-15","Kay/Tim","Subject/Hobby","math/skating","art/skating","Kay prefers math and Tim prefers art.","Both prefer art.","共同爱好不代表最喜欢的科目也相同。"]);
  install(["english.jieli5b-compare-current-and-favourite-seasons-across-two-place-reports","比较两地英文来信中眼下的季节与写信人偏爱的季节","19-16","Letter A/Letter B","Season now/Favourite","summer/winter","winter/winter","The writers are in different seasons.","Both are in winter now.","分清眼下所处季节和个人偏爱。"]);
  install(["english.jieli5b-school-report-two-school-facilities-with-the-same-comparison-column","在同一设施栏比较不同学校的答复","19-17","East school/West school","Library/Pool","yes/no","yes/yes","Both have libraries.","Only West has a library.","同一设施要放在同一栏核对。"]);
  install(["english.anger-coping-contrast","比较两人平息怒气的方法","19-18","Tim/Kai","Calm down/Feeling","count to ten/angry","take a walk/angry","Kai goes for a walk.","Both count to ten.","感到生气是共同背景，平复方式各不相同。"]);
  install(["english.compare-an-english-fable-judgment-under-different-conditions","对照英语寓言中两个角色作出判断的不同条件","19-20","Frog/Bird","View/Opinion","a small well/tiny sky","open field/wide sky","Their viewpoints differ.","They see from the same place.","人物判断需要对照所在位置和能看到的范围。"]);
  install(["english.fj6b-look-p15","把箱子的大小和轻重分开","19-22","Box A/Box B","Mass/Volume","2 kg/10 L","3 kg/6 L","The larger box is lighter.","The larger box is heavier.","体积和质量是不同指标，分别比较两栏。"]);
  install(["english.fltrp-wusi-six-lower-distinct-tradition-link","用英文对照服饰的共同点与各自特色","19-24","Coat A/Coat B","Material/Colour","wool/blue","wool/red","Both coats are made of wool.","Both coats are blue.","材料相同，颜色是各自特点。"]);
  install(["english.jieli6b-climate-p14","读出电话两端的季节差异","19-25","Caller A/Caller B","Season/Time","summer/10 am","winter/10 am","The callers report different seasons.","Both report summer.","通话时刻相同不代表两地季节相同。"]);
  install(["english.jieli6b-wear-p25","在同一天比较两地的活动与着装","19-26","Town A/Town B","Clothes/Activity","coat/walking","shorts/walking","Both walk but dress differently.","Both walk in coats.","保留共同的活动，再对照衣着。"]);
  install(["english.she54-six-lower-distinct-shared-aspect","按同一栏目概括两则英文节日帖的共同点","19-28","Post A/Post B","Activity/Dish","dancing/pie","dancing/rice","Dancing appears in both posts.","Both mention eating pie.","两则节日分享在活动上有相同记录。"]);
  install(["english.compare-plant-uses-and-plan-evidence","写植物用途对比或展板时交代来源与比较角度","19-30","Bamboo/Cotton","Product/Source","basket/stem","shirt/fibre","One makes baskets, the other shirts.","Both products are baskets.","按成品比较用途，来源部位另外记录。"]);
  install(["english.read-a-travel-heading-by-checking-shared-comparison-points","用同一比较角度读懂旅行语篇标题","19-31","Trip A/Trip B","Theme/Transport","island life/boat","island life/plane","Both titles focus on island life.","Both trips use the same transport.","比较标题主题时不把出行手段当主旨。"]);
  install(["english.sflep-seven-upper-distinguish-the-final-gap-from-a-temperature-rise","用英语区分两组末次读数之差和同一组的升温幅度","19-32","Cup A/Cup B","End/Start","25°C/20°C","23°C/12°C","Their final readings differ by 2°C.","Cup A warmed by 2°C.","末值相差 2℃，A 的升温应为 25 减 20，等于 5℃。"]);
  install(["english.she54-seven-upper-distinct-geography-table","从英文山河资料表选用同一指标提问和比较","19-34","River A/River B","Length/Depth","80 km/4 m","70 km/8 m","A is ten kilometres longer.","B is ten kilometres longer.","长短比较只使用长度，深浅另问。"]);
  install(["english.she54-seven-upper-distinct-river-route","在两条河的英文对照段中辨别直接汇入的水体与共同作用","19-36","River A/River B","Flows into/Benefit","lake/crops","sea/crops","Only A flows directly into the lake.","Both rivers end in the lake.","区分直接汇入和共同灌溉作用，资料为示例。"]);
  install(["english.yilin-seven-lower-distinct-desert-class","比较英文荒漠资料中的温度和临海位置","19-37","Desert A/Desert B","Near sea/Day temp.","yes/24°C","no/32°C","Only A is near the sea.","The warmer one is by the sea.","临海位置有单独记录，不能由某次气温推断。"]);
  install(["english.yilin-seven-lower-distinct-future-town","比较两段英文未来城市设想的手段和目的","19-38","Plan A/Plan B","Method/Goal","more buses/less traffic","bike lanes/less traffic","The plans share a goal but use different methods.","Both plans use more buses.","共同目标与不同做法分开说。"]);
  install(["english.ljpep-eight-upper-distinct-paired-customs","给英语习俗比较表选取同一方面的两条记录","19-39","Home A/Home B","Greeting/Meal","a wave/soup","a bow/bread","They greet people differently.","Both families wave.","问候语境中对照动作，不能拿饮食习惯代替。"]);
  install(["english.read-opposite-score-directions-in-an-event-table","看懂英语成绩表中用时和距离的比较方向","19-40","Kay/Jo","Race time/Jump","14 s/3 m","15 s/4 m","Kay finishes the same race faster.","Jo finishes the same race faster.","同一路程用时越少越快，跳远却按距离越大越远。"]);
  install(["english.separate-direct-from-indirect-resource-use-in-english","用英语区分物品使用时和生产时的资源消耗","19-41","Shirt A/Shirt B","Water to make/Water in use","40 L/10 L","25 L/15 L","A needs more water to make.","B needs more water to make.","示例只比较制作环节，使用阶段另计。"]);
  install(["english.sh8-body-match-a-cross-cultural-gesture-goal-to-two-comparable-situations","给“比较交际差异”的英语目标找同类情境","19-42","Dialogue A/Dialogue B","Situation/Words","greeting/Hi!","greeting/Hello!","Both are greetings.","One is an apology.","场合相近才便于对比不同表达。"]);
  install(["english.sh8-space-read-a-first-in-a-station-note-with-its-full-scope-and-duration","引用英语航天首例时写清比较范围、事项和时长","19-43","Mission A/Mission B","Orbit time/Scope","3 days/club model","5 days/club model","B orbited two days longer in this model.","B set an actual world record.","活动范围限定为社团模型，不能由时长推出世界纪录。"]);
  install(["english.she-eight-lower-distinct-city-outcomes","比较英文城市灾后短文时把遗址保存与重建结果配对","19-44","Town A/Town B","Old site/Homes","preserved/rebuilt","removed/rebuilt","Only A kept the old site.","Both removed the old site.","住宅重建相同，遗址处理不同。"]);
  install(["english.she54-eight-upper-distinct-unequal-experiences","在英文历史叙述中按家庭条件区分不同儿童的经历","19-46","Family A/Family B","Study place/Work","school/farm","home/shop","The children studied in different places.","All children in that period studied at home.","只概括这两条家庭记录，不能推到整个时期。"]);
  install(["english.yilin-eight-upper-distinct-lunch-scope","在英语午餐比较中保留数量、选择范围和个人偏好","19-48","Cafe A/Cafe B","Choices/Favourite","3 dishes/rice","5 dishes/rice","B offers two more choices.","Rice is the only choice in both.","个人偏好相同，不代表可选范围相同。"]);
  install(["english.report-a-conservation-change-with-comparable-evidence","用英语报告保护成效并核对测量口径","19-50","Lake A/Lake B","Area checked/Birds seen","1 km²/8","3 km²/12","The areas differ, so totals alone can mislead.","The larger count proves better protection.","所查面积不同，单靠总数不能判断保护成效。"]);
  install(["english.sh9-leisure-compare-first-try-and-regular-participation-without-generalising-one-person-s-benefit","用英文材料比较初次尝试和经常参加的个人体验","19-51","First try/Weekly club","Feeling/Sport","nervous/rowing","relaxed/rowing","My feelings changed with experience.","I changed sports.","同一项目下比较初次与经常参加时的感受。"]);
  install(["english.she54-nine-lower-alike-and-different","按同一个观察项目选择英语中相似相同和不同的说法","19-52","Leaf A/Leaf B","Shape/Length","oval/5 cm","oval/6 cm","The shape is the same. The length differs.","The lengths are identical.","same 与 different 各要指明比较属性。"]);
  install(["english.state-sameness-or-difference-with-the-matched-criterion","按相同的比较项目用英语说明相同与不同","19-54","Route A/Route B","Distance/Time","2 km/20 min","2 km/25 min","Same distance, different times.","Same time, different distances.","对照两栏，分别确认相同处和差异。"]);
  return labs;
})();
