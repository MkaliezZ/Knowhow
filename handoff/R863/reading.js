// Fictional classroom scenes. All numbers and clues stay independent of marked work.
const reading863Labs=(()=>{
  const {labs,lab,choose:C,range:R,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,ivory,paper,
    rect:b,dot:d,line:l,path:p,txt:t,place:at,repeat:r,tap,drag,grip,tree,person,card}=projectLabKit('reading863');
  const fit=(x,y,s,w=300,c=ink,n=16)=>t(x,y,s,c,Math.min(n,w/Math.max(1,Array.from(String(s)).reduce((a,z)=>a+(/[^\x00-\x7f]/.test(z)?1:/[MW@%]/.test(z)?.96:/[ iIl.,:]/.test(z)?.34:.65),0))));
  const bg=(c='#e8f1f1')=>b(0,0,360,200,c,0);
  const rail=(n,i,lo,hi,y=175,x=37,w=286)=>{
    const step=w/(hi-lo),ticks=Math.min(10,hi-lo);
    return l(x,y,x+w,y,'#bacdca',5)+r(ticks+1,j=>d(x+w*j/ticks,y,3,teal))+grip(x+step*(n-lo),y,i,step)+t(x-23,y+4,lo,ink,12)+t(x+w+23,y+4,hi,ink,12);
  };
  const tab=(x,y,w,s,on=false,c=gold)=>b(x-w/2,y-15,w,30,on?c:paper,7,on?ink:'#aacdc5')+fit(x,y+5,s,w-10,ink,14);
  const tabs=(i,n,a,y=176)=>a.map((s,j)=>tap(i,j,tab(12+(j+.5)*336/a.length,y,336/a.length-5,s,j===n))).join('');
  // The clue cards are part of the scene. Choosing one changes the path drawn
  // between a question, the source text and the proposed note. No marks are saved.
  const safe=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  const ellipse=(x,y,rx,ry,c,s='none')=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+c+'" stroke="'+s+'"/>';
  const red='#a7393a',navy='#2b5377',milk='#fff4da',violet='#6c548f',pale='#edf5f1';
  const em=(x,y,title,ss,w,n=15,c=ink)=>{
    const curr=safe(ss),parts=curr.split('~');
    const wide=[...curr].reduce((a,v)=>a+(/[MW@%]/.test(v)?.98:/[ ijltf.,:]/.test(v)?.35:/[^\x00-\x7f]/.test(v)?1:.64),0);
    const f=Math.min(n,w/Math.max(1,wide)),fg=title?red:c;
    return '<text x="'+x+'" y="'+y+'" font-size="'+f+'" text-anchor="middle" fill="'+c+'">'+
      parts.map((s,i)=>i%2?'<tspan font-weight="800" fill="'+fg+'"'+(title?' text-decoration="underline"':'')+'>'+s+'</tspan>':s).join('')+'</text>';
  };
  const globe=()=>d(0,0,14,sky,blue)+ellipse(0,0,6,14,'none',blue)+l(-13,0,13,0,blue)+l(0,-14,0,14,blue);
  const book=()=>p('M0-9Q-4-14-14-11V10Q-6 7 0 12Q6 7 14 10V-11Q4-14 0-9Z',ivory,navy,1.5)+l(0,-9,0,10,navy,1)+r(2,j=>l(-10,-5+j*5,-4,-4+j*5,ochre,1));
  const clock=()=>d(0,0,14,ivory,ink,1.5)+l(0,0,0,-10,ink)+l(0,0,8,3,orange)+d(0,0,2,ink);
  const pin=()=>p('M0 15C-35-25 35-25 0 15Z',orange,coral,1.5)+d(0,-4,5,paper);
  const mail=()=>b(-15,-10,30,21,ivory,2,ink,1.3)+p('M-14-9L0 3L14-9','none',coral,1.6);
  const calendar=()=>b(-13,-12,26,25,paper,3,ink)+b(-13,-12,26,8,coral,2)+r(6,j=>b(j%3*7-9,Math.floor(j/3)*6,4,4,j===3?orange:teal,1));
  const house=()=>b(-11,-3,22,16,ivory,1,navy)+p('M-15-3L0-15L15-3Z',orange,coral)+b(-4,3,8,10,blue,1);
  const animal=()=>ellipse(0,5,10,8,ochre)+r(4,j=>ellipse(-12+8*j,j===1||j===2?-10:-5,3.6,4.6,ochre));
  const kit=()=>b(-13,-8,26,21,gold,5,ochre)+p('M-6-8Q-5-19 0-16Q5-19 6-8','none',ochre,2)+b(-8,1,16,9,ivory,2,ochre);
  const speaker=()=>b(-13,-10,26,18,paper,5,teal)+p('M-3 7L-7 14L7 7',paper,teal)+r(3,j=>d(-7+7*j,-1,2,blue));
  const ball=()=>d(0,0,14,orange,coral,1.4)+l(-13,0,13,0,ink,1.5)+l(0,-13,0,13,ink,1.5)+p('M-10-9Q0 0-10 9M10-9Q0 0 10 9','none',ink,1.4);
  const drink=()=>b(-13,-6,22,18,ivory,4,ochre)+p('M10-3C19-5 19 7 10 8M-6-9Q-1-12-6-15M2-9Q7-12 2-15','none',brown,2);
  const brown='#945e31';
  const zoom=()=>d(-3,-3,10,sky,navy,2)+l(5,5,14,14,navy,4)+p('M-8-5Q-7-8-3-9','none',paper,2);
  const chart=()=>r(3,j=>b(j*10-13,5-j*9,7,8+j*9,[teal,orange,navy][j],1));
  const music=()=>l(0,-13,0,7,ink,3)+l(0,-13,11,-8,ink,4)+ellipse(-5,8,7,5,ink);
  const who=()=>person(0,15,teal,.78);
  const place=()=>p('M-15 11V-9L-4-14L5-9L15-13V8L5 14L-5 9Z',ivory,navy)+l(-5,-11,-5,8,teal)+l(5,-8,5,13,teal)+d(3,4,4,orange);
  const tags={
    note:['Notes',mail],home:['At home',house],map:['Town map',place],clock:['Time',clock],day:['Diary',calendar],
    club:['Our club',kit],story:['Story',book],profile:['Profile',who],animal:['Wildlife',animal],bag:['Things',kit],
    nature:['Nature',()=>tree(0,15,.7)],cafe:['Food',drink],chat:['Talk',speaker],game:['Sports',ball],
    field:['Report',zoom],lab:['Science',globe],post:['Postcard',mail],calendar:['Dates',calendar],music:['Music',music],
    travel:['Trip',pin],book:['Reading',book],work:['Job card',kit],school:['School',book],count:['Data',chart],
    choice:['Decision',zoom],advice:['Advice',speaker],reply:['Reply',mail],interview:['Who said it?',speaker]
  };
  const lineOf=(n,k,offset=0)=>((n+k+offset)%2+2)%2;
  function install([id,title,key,type,s1,s2,q1,v1,q2,v2,why]){
    const [tag,icon]=tags[type];
    const [set,index]=key.split('-').map(Number),lines=[s1,s2],q=[q1,q2],values=[v1,v2];
    if(set===9||set===14)return chat(id,title,key,type,lines,q,values,why,index);
    if(set===3)return roles(id,title,key,type,lines,q,values,why,index);
    const order=(set*3+index*5+title.length)%2,shift=(index+q2.length)%2;
    const invert=(index+v1.length+s2.length)%2;
    const items=order?[v2,v1]:values;
    const kind=['chat','advice','reply','interview','choice'].includes(type)?1:['story','book','day','travel','clock','calendar'].includes(type)?2:
      ['lab','count','field','map','nature','animal'].includes(type)?3:0;
    const cue=kind===1?'对话':kind===2?'前后两条记录':kind===3?'两条资料':'英文卡片';
    const note=x=>x.replaceAll('~','');
    const actions=[C('要找的信息',invert?[q2,q1]:q),C('定位原句',['第一句','第二句'],shift),C('填入记录',items,1-shift)];
    if(labs[id])throw Error(id);
    lab(id,title,'read863-'+key,'读'+cue+'，点选要找的信息、支持它的原句和应填的记录。换一项再核对。',actions,'核对三处连线',([a,u,v],show)=>{
      const left=a?262:98,right=v?262:98,ci=lineOf(v,order);
      const target=lineOf(a,invert),ok1=u===target,ok2=ci===target,link=show?(ok1?jade:red):navy,link2=show?(ok2?jade:red):navy;
      const base=bg([pale,'#e7eff6','#fff2dc','#e5f1eb'][kind])+b(11,43,338,113,paper,10,'#d0e4df');
      const paperIcon=kind===1?'':b(18,51,70,98,kind===2?milk:sky,7)+at(53,85,icon(),1.2)+fit(53,125,tag,64,ink,12.5);
      const buttons=r(2,i=>tap(0,i,tab(98+i*164,21,157,safe(q[lineOf(i,invert)]),i===a)))+
        r(2,i=>tap(2,i,tab(98+i*164,179,157,safe(items[i]),i===v,show?(i===v&&ok2?mint:'#ffe1ce'):gold)));
      const clue=r(2,i=>{
        const y=77+i*46,c=i===u?(show?(ok1?mint:'#ffe4d3'):milk):'#f0f5f4';
        const start=kind===1?i?19:60:94,w=kind===1?278:246;
        return tap(1,i,(kind===1?at(i?323:37,y+14,person(0,0,i?navy:teal,.78)):'')+
          b(start,y-19,w,38,c,kind===1?16:6,i===u?link:'#b8cfcd',i===u?1.8:1)+
          d(start+14,y,9,i===u?link:teal)+fit(start+14,y+4,i+1,14,paper,12)+em(start+11+w/2,y+5,show&&target===i,lines[i],w-31,16));
      });
      const top=u?104:58,bot=u?142:96;
      const track=p('M'+left+' 36V42H'+(kind===1?15:90)+'V'+(top+19)+'H'+(kind===1&&u===0?57:kind===1?19:94),'none',link,2)+
        p('M'+(kind===1&&u?297:kind===1?338:340)+' '+(bot-19)+'H345V158H'+right+'V164','none',link2,2);
      const state=q[target]+' → 第 '+(u+1)+' 句 → '+items[v]+'。';
      const verdict=ok1&&ok2?'配对成立。':!ok1&&!ok2?'原句和记录都属于另一项。':ok1?'原句已定位，记录需要调整。':'记录正确，重新定位依据。';
      return [base+paperIcon+track+clue+buttons,state,verdict+' '+note(lines[target])+' → '+values[target]+'。'+why];
    });
  }
  // Move an assignment card across the desk to change both roles at once.
  function roles(id,title,key,type,lines,q,values,why,n) {
    const [,icon]=tags[type],from=n%2,offset=(lines[1].length+n)%2;
    const who=['profile','game','home','chat','interview','work','club','school','advice'].includes(type);
    lab(id,title,'read863-'+key,'拖动黄色换位钮，把两张记录分给对应的一栏。点上方原句，跟踪一条线索。',[R('交换两张记录',0,1,from,'次'),C('跟踪',['第一句','第二句'],offset)],'核对两组分工',([swap,k],show)=>{
      const order=lineOf(swap,offset),hit=order===0;
      const art=bg('#e7f1f6')+r(2,i=>tap(1,i,b(10,5+34*i,340,30,i===k?milk:paper,6,i===k?ochre:'#d5e3e3')+
        d(27,20+34*i,10,i?blue:teal)+fit(27,25+34*i,i+1,15,paper,12)+em(195,25+34*i,show,lines[i],290,15)))+
        r(2,j=>{
          const x=92+176*j,y=99,c=j?navy:jade,source=lineOf(j,order),edge=show?(hit?jade:red):c;
          return tap(1,j,b(x-81,78,162,43,j===k?c:paper,6,c,1.2)+
            (who?person(x-59,115,j===k?gold:c,.77):at(x-58,99,icon(),.84))+
            fit(x+17,105,safe(q[j]),113,j===k?paper:ink,16))+
            p('M'+x+' 122V151','none',edge,k===j?4:1.8)+
            tap(0,1-swap,tab(x,170,162,safe(values[source]),j===k,show?(hit?mint:'#ffe4d4'):gold));
        })+
        b(139,122,82,27,sky,13,ink)+l(158,136,202,136,navy,3)+grip(158+swap*44,136,0,44);
      const a=q[k]+' → '+values[lineOf(k,order)],h=q[1-k]+' → '+values[lineOf(1-k,order)];
      return [art,a+'。'+h+'。',(hit?'两项都符合。':'两项交叉了，交换记录后重读。')+lines[k].replaceAll('~','')+' '+why];
    });
  }
  // The small prop follows the chosen prompt, independent of the proposed reply.
  function prop(key,k,icon){
    const world=(x,y,s=1)=>at(x,y,d(0,0,13,blue)+p('M-11-6L-6-10L1-10L0-4L-6-2L-6 3L-10 0ZM2 3L9 0L9 6L3 11Z',mint),s);
    const down=(x,y,c=ink)=>p('M'+x+' '+y+'h10l-3-3m3 3l-3 3','none',c,1.6);
    const plant=()=>tree(0,4,.8)+p('M0 1V12M0 4L-8 12M0 6L9 11M0-4L-7-10M0-6L7-11','none',brown,2)+l(-20,4,20,4,ochre,1);
    const duck=()=>ellipse(0,3,8,5,gold,ochre)+d(5,-3,4,gold,ochre)+p('M8-5L14-2L8-1Z',orange);
    const cloud=()=>d(-8,-8,6,paper)+d(7,-9,7,paper)+d(0,-13,8,paper)+b(-9,-14,18,12,paper);
    const rain=()=>cloud()+r(4,i=>l(i*6-9,2,i*6-14,12,blue,2));
    const snow=()=>cloud()+r(3,i=>at(i*11-11,i%2?13:6,r(3,j=>at(0,0,l(0,-5,0,5,navy,1.4),1,j*60))));
    switch(key){
      case '9-21':return k?b(-15,-14,30,19,paper,1,navy)+l(0,5,0,17,brown,3)+l(-10,17,10,17,brown,2)+fit(0,0,'ABC',25,blue,11):
        b(-18,0,36,16,gold,2,ochre,1.6)+b(-9,-18,18,17,teal,2,jade)+b(-4,-22,8,4,teal,1);
      case '9-34':return k?ellipse(0,0,21,14,'none',navy)+d(0,0,8,gold,ochre)+world(21,0,.5)+down(-6,-14,navy):
        world(0,0)+l(-6,-20,6,20,ink)+p('M-18-2Q-21 12 13 5L10 2M13 5L10 10','none',orange,2);
      case '9-42':return b(-6,-20,12,33,paper,6,navy)+d(0,12,8,orange,navy)+b(-3,k?-15:2,6,k?29:12,orange,2)+l(-12,-3,12,-3,navy,1.5,'2 2')+fit(18,1,'0',11,ink,11);
      case '9-52':return plant()+ellipse(0,k?-9:10,13,7,'none',orange);
      case '9-58':return b(-14,-19,28,38,navy,5)+b(-11,-15,22,27,paper,3)+at(0,-2,k?speaker():book(),.61)+d(0,15,1.7,paper);
      case '9-60':return b(-14,-15,28,20,teal,5,ink)+d(-5,-6,2,paper)+d(5,-6,2,paper)+l(0,-15,0,-21)+d(0,-21,2,orange)+
        (k?b(-7,7,14,12,gold,1,ochre):b(-11,9,20,9,paper,1,navy)+b(9,11,3,5,navy,1)+b(-9,11,12,5,jade,1));
      case '9-63':return d(-14,-8,7,gold,ochre)+p('M-4-4L7 5L6 0M7 5L1 5','none',ink,1.8)+p('M7 17Q4 5 22 6Q21 20 7 17Z',jade)+d(k?14:-14,k?12:-8,11,'none',orange,2);
      case '9-65':return ellipse(0,9,23,8,sky,blue)+b(10,-17,14,18,brown,1)+b(14,-13,6,15,paper,1)+
        fit(-17,-6,'A',13,k?'#809da2':ink,13)+fit(1,-6,'B',13,ink,13)+b(k?-7:-26,-20,k?16:35,19,'none',4,orange,2);
      case '9-68':return k?at(0,0,b(-2,-18,5,31,orange,2,ochre)+p('M-2 13L0 21L3 13Z',ink),1,41):kit();
      case '9-76':return person(-15,16,k?teal:orange,.77)+person(15,16,k?orange:teal,.77)+at(k?8:-8,0,book(),.61);
      case '14-7':return k?person(0,10,teal,.68)+l(-17,19,17,19,navy):d(0,-4,7,ochre)+r(2,i=>at(0,i*8,p('M-20 4Q-15-3-10 4T0 4T10 4T20 4','none',blue,2)));
      case '14-8':return k?snow():rain();
      case '14-9':return k?b(-14,-12,28,25,ivory,9,brown)+ellipse(0,8,11,6,'#eeab83')+r(2,i=>d(-6+i*12,-4,2,ink)+d(-4+i*8,8,1.4,brown)+ellipse(-15+i*30,-8,5,4,brown)):at(0,-3,duck(),1.45)+l(-20,12,20,12,blue);
      case '14-14':return k?tree(-11,16,.9)+ellipse(8,9,10,6,brown)+d(16,3,6,brown)+d(19,2,1,paper)+l(3,12,3,19,brown,3)+l(13,12,13,19,brown,3):ellipse(0,5,25,9,sky,blue)+at(-11,2,duck(),.82)+at(7,2,duck(),.82);
      case '14-34':return k?r(2,i=>at(i*15-7,i*16-8,ellipse(0,0,9,5,orange)+p('M-6 0L-13-6V6Z',orange)+d(4,-1,1.5,ink)))+l(-21,-17,21,-17,blue):r(2,i=>at(i*14-7,15*i-8,p('M-12-3Q-6-4 0 3Q6-4 12-3','none',navy,2.4)));
      case '14-41':return b(-20,0,40,15,orange,4,ochre)+r(9,i=>l(-16+i*4,0,-16+i*4,-8,teal,2)+d(-16+i*4,-12,1.6,ochre))+fit(0,12,'Ana',32,paper,11);
      default:return icon();
    }
  }
  // Replay either branch, then expose the words that prompted the response.
  function chat(id,title,key,type,lines,q,values,why,n){
    const [,icon]=tags[type],order=(n+values[0].length)%2,reply=order?[values[1],values[0]]:values;
    const stem=lines.map(s=>s.replaceAll('~',''));
    const face=(x,y,c,flip)=>{
      const smile=p('M-5 5Q0 10 5 5','none',ink,1.5);
      return at(x,y,d(0,0,19,paper,c,1.5)+d(0,0,14,flip?'#e8ac73':'#ffce99')+
        p(flip?'M-15 0Q-17-17 0-16Q15-14 14-1L6-6Q-5-1-9-8Z':'M-14-1Q-17-16 1-16Q14-16 15-1Q7-2 6-10Q-2-2-14-1',c)+
        d(-6,0,1.55,ink)+d(6,0,1.55,ink)+smile);
    };
    lab(id,title,'read863-'+key,'点上方情境切换对话。拖动中间的黄色钮换一句接话，再点「看提示词」找依据。',[
      C('情境',q,n%2),R('切换接话',0,1,(n+1)%2,'次'),C('线索',['自己试','看提示词'],0)
    ],'核对接话',([k,u,h],show)=>{
      const j=lineOf(u,order),hit=k===j,c=show?(hit?jade:red):navy;
      const art=bg('#e5f0f5')+tabs(0,k,q.map(safe),20)+
        tap(0,1-k,face(28,65,navy,0)+p('M48 70L59 60V72Z',paper)+b(56,43,294,44,paper,12)+em(203,70,h||show,h||show?lines[k]:stem[k],279,16))+
        tap(1,1-u,b(10,99,294,41,c,12)+p('M311 128L300 116V129Z',c)+face(332,118,jade,1)+fit(157,125,safe(reply[u]),275,paper,16))+
        tap(0,1-k,at(33,170,prop(key,k,icon),1.07))+fit(96,175,'回复 '+(u+1)+' / 2',80,ink,14)+b(154,150,192,39,paper,18)+l(179,170,321,170,sky,8)+
        r(2,i=>tap(1,i,d(179+142*i,170,15,i===u?teal:sky)+t(179+142*i,175,i+1,ink,14)))+grip(179+142*u,170,1,142);
      return [art,q[k]+' · '+stem[k]+' → '+reply[u],(hit?'这句能接上。':'这句更适合「'+q[j]+'」。')+' '+stem[k]+' → '+values[k]+' '+why];
    });
  }

  [
    ["english.match-a-household-tool-to-the-chore-listed-in-its-description", "从英语家电说明核对工具与具体家务", "0-0", "home", "This machine washes ~dishes~.", "That one washes ~clothes~.", "这台洗什么", "dishes", "那台洗什么", "clothes", "wash 后面的宾语说明清洗对象。"],
    ["english.fltrp-eight-lower-distinct-power-units", "按英语能源介绍中的单位分清占地和供电规模", "0-1", "count", "The farm covers ~90 acres~.", "It powers ~300 homes~.", "占地", "90 acres", "供电规模", "300 homes", "acres 表示面积，homes 表示受益家庭数。"],
    ["english.pep-six-upper-original-research-columns", "按研究问题把天体资料填入对应栏", "0-2", "lab", "A day on X lasts ~14 hours~.", "Its year lasts ~50 days~.", "自转一周", "14 hours", "公转一周", "50 days", "虚构星球上的 day 和 year 要与各自单位一起读。"],
    ["english.read-overlapping-wildlife-threat-counts-with-a-dated-source", "从英语保护资料核对日期及重叠风险类别的计数", "0-3", "field", "We saw ~10 birds~ in May.", "~Three of them~ had two risk tags.", "五月记录", "10 birds", "两类重叠", "3 birds", "of them 表明三只已包含在十只中。"],
    ["english.yilin-nine-upper-distinct-instrument-by-action", "从英语乐器介绍中的动作辨认演奏方式", "0-4", "music", "You ~blow~ into a flute.", "You can ~pluck~ a guitar string.", "flute", "blow", "guitar", "pluck", "根据动词与乐器的组合判断演奏动作。"],
    ["english.beijing-three-upper-follow-who-a-dog-can-find", "在英文帮忙故事里找出 him 和 them 指向的对象", "0-5", "story", "Ben fell. I helped ~him~.", "His friends came. I thanked ~them~.", "him", "Ben", "them", "his friends", "代词指向要与人数和事件同时相符。"],
    ["english.food-name-does-not-fix-ingredient-list", "用英语食物说明核对相同名称下的配料差别", "0-6", "cafe", "My rice balls have ~beans~.", "Yours have ~nuts~ inside.", "my filling", "beans", "your filling", "nuts", "名称相同，代词限定的是不同份食物。"],
    ["english.beijing-three-lower-ask-about-clothes-not-play", "从英语季节介绍里只取穿戴信息回答 wear 问句", "0-7", "day", "I wear ~boots~ in winter.", "I play ~hockey~ in winter.", "What do you wear?", "boots", "What do you play?", "hockey", "先找动词，不能只按相同季节猜答案。"],
    ["english.beijing-three-lower-distinguish-a-party-time-and-a-departure", "在英文生日故事中分清请柬时间和出发时间", "0-8", "calendar", "The card says ~4:30~.", "We leave at ~four~.", "派对开始", "4:30", "出发", "4:00", "leave 说的是出发动作。"],
    ["english.beijing-three-upper-keep-spring-festival-performers-and-watchers-apart", "在英文春节故事中分清舞狮者和观众", "0-9", "story", "~Bo~ dances under the lion head.", "~Ivy~ cheers in the crowd.", "表演者", "Bo", "观众", "Ivy", "cheer 在此表示在人群中喝彩。"],
    ["english.distinguish-what-plants-need-and-give", "从英文短句分清植物需要什么和提供什么", "0-10", "nature", "Trees need ~water~.", "They give us ~shade~.", "need", "water", "give", "shade", "need 指需要，give 指提供。"],
    ["english.find-a-companion-in-a-hobby-sentence", "从英文爱好介绍中找出共同活动的人", "0-11", "club", "I paint ~with Jo~.", "I swim ~with Pat~.", "painting partner", "Jo", "swimming partner", "Pat", "with 后的人要接回同一句的活动。"],
    ["english.origin-question-and-speaker", "用 from 询问来源并记录对应的人", "0-12", "profile", "Kai is from ~Perth~.", "Joy is from ~Leeds~.", "Where is Kai from?", "Perth", "Where is Joy from?", "Leeds", "用 from 后的地名回答来源。"],
    ["english.pep-three-lower-distinct-donate-box", "从英文捐赠箱标签判断旧物将交给谁使用", "0-13", "bag", "Blue box: books ~for kids~.", "Red box: coats ~for adults~.", "蓝箱收件人", "kids", "红箱收件人", "adults", "for 后的词给出使用者。"],
    ["english.pep-three-lower-distinct-double-role", "在英文短文中找出同学与邻居身份重合的人", "0-14", "school", "~Jo~ is in my class and lives next door.", "~Ali~ is in my class but lives far away.", "同班又相邻", "Jo", "同班但住得远", "Ali", "and 同时保留两个条件。"],
    ["english.pep-three-lower-distinct-family-survey", "把英文家庭小调查的是非回答记录到对应动作栏", "0-15", "chat", "Does Dad cook? ~Yes~, he does.", "Does Dad shop? ~No~, he doesn't.", "cook", "Yes", "shop", "No", "每个回答都要放回对应的动词栏。"],
    ["english.pep-three-lower-distinct-food-reply", "根据英文餐饮短文写出婉拒后的替代选择", "0-16", "cafe", "Soup? ~No, thanks~.", "~Rice~, please.", "婉拒", "soup", "改选", "rice", "先看哪一项被拒绝，再找请对方提供的食物。"],
    ["english.pep-three-lower-distinct-storage-note", "读英文收纳留言时按物品类别找回存放处", "0-17", "note", "The balls are ~in the net~.", "Put the bats ~on the shelf~.", "balls", "in the net", "bats", "on the shelf", "物品名称和位置短语共同构成收纳信息。"],
    ["english.pep-three-lower-distinct-students", "从英文班级介绍中分别找出老师、学生与来源地", "0-18", "profile", "~Ms Li~ teaches us.", "~Rae~ is a pupil from York.", "teacher", "Ms Li", "pupil from York", "Rae", "teaches 表明身份，from 后只补充来源。"],
    ["english.pep-three-upper-flower-bees", "从向日葵自述中分清花和来访者的颜色", "0-19", "nature", "I am a ~yellow~ sunflower.", "A ~brown~ bee visits me.", "sunflower", "yellow", "bee", "brown", "找颜色词所修饰的事物。"],
    ["english.picture-title-make-and-test-prediction", "用标题和开头图先预测，再读短文核对", "0-20", "book", "Title: A ~Bear~ at the Gate.", "It was my ~dog~ in a bear suit!", "标题提示", "a bear", "正文证实", "a dog", "预测要回到正文核对。"],
    ["english.read-an-accessible-communication-choice-in-a-class-story", "根据英语人物介绍选择同伴可用的沟通方式", "0-21", "profile", "~Ria~ reads our written notes.", "~Noah~ listens to our voice notes.", "written notes", "Ria", "voice notes", "Noah", "只按文中列明的沟通方式配对。"],
    ["english.beijing-four-lower-distinguish-an-athletes-origin-from-a-place-visited", "在英文人物报道里区分来自哪里和到访哪里", "0-22", "travel", "Ella comes from ~Chile~.", "She visited ~Japan~ last May.", "来自", "Chile", "到访", "Japan", "come from 和 visit 标记两类地点。"],
    ["english.beijing-four-lower-identify-the-two-landmarks-around-a-middle-building", "从英语社区介绍中找出夹在两座建筑之间的地点", "0-23", "map", "Bank – ~park~ – school.", "Museum – ~pool~ – library.", "bank 与 school 之间", "park", "museum 与 library 之间", "pool", "两个端点同时匹配，读中间位置。"],
    ["english.beijing-four-lower-pick-a-favourite-kind-within-a-hobby", "问到 What kind 时从英语爱好介绍里找出最喜欢的种类", "0-24", "club", "I like ~films~.", "My favourite kind is ~comedy~.", "爱好", "films", "What kind?", "comedy", "kind 要求给出类别。"],
    ["english.beijing-four-lower-tell-a-festivals-month-from-its-length", "从英语节日介绍分清举办月份和持续天数", "0-25", "calendar", "Our fair is in ~March~.", "It lasts ~five days~.", "月份", "March", "持续时间", "five days", "lasts 后的时间段表示持续时长。"],
    ["english.beijing-four-upper-compare-utensil-descriptions", "按英文用餐说明辨认餐具和使用哪只手", "0-26", "cafe", "Hold the knife in your ~right~ hand.", "Hold the fork in your ~left~ hand.", "knife", "right", "fork", "left", "配对以这条用餐说明为准。"],
    ["english.distinguish-good-at-from-enjoying-a-sport", "从英文运动介绍分清擅长和喜欢", "0-27", "game", "Lee is good at ~tennis~.", "He likes ~rugby~ best.", "擅长", "tennis", "最喜欢", "rugby", "good at 说明能力，likes best 说明偏好。"],
    ["english.match-a-friend-to-their-country", "把英文朋友介绍中的姓名和来自的国家配对", "0-28", "profile", "~Sam~ is from Canada.", "~Tara~ is from India.", "Canada", "Sam", "India", "Tara", "核对姓名所在的句子。"],
    ["english.match-a-street-rule-to-a-crossing-signal", "从英文过街提示找出对应的行动", "0-29", "map", "A red signal means ~wait~.", "A green signal means ~check for cars~.", "red", "wait", "green", "check for cars", "先核对信号再读动作，这里只解读例句。"],
    ["english.pep-four-lower-original-farm-meal-link", "把一种农场食材连到餐桌上的食物", "0-30", "cafe", "We make bread from ~wheat~.", "Our cheese comes from ~milk~.", "bread", "wheat", "cheese", "milk", "from 后给出来源。"],
    ["english.pep-four-lower-original-farm-method-detail", "从农场短文找出方法与用途的对应证据", "0-31", "nature", "The roof collects ~rain~.", "The fence keeps out ~rabbits~.", "roof", "rain", "fence", "rabbits", "收集和阻挡对应不同对象。"],
    ["english.pep-four-lower-original-reorder-day", "从短文的时间词还原一天的活动", "0-32", "clock", "~Before school~, I feed my dog.", "~After school~, I walk him.", "feed", "before school", "walk", "after school", "before 和 after 以同一事件为参照。"],
    ["english.pep-four-upper-original-beneficiary", "在社区服务记录中找出行动的受益人", "0-33", "field", "Mia reads to ~children~.", "Tom cooks for ~neighbours~.", "Mia 帮助谁", "children", "Tom 帮助谁", "neighbours", "动作的受益人和执行人分开记。"],
    ["english.pep-four-upper-original-packing-check", "同时核对衣物颜色、种类和主人", "0-34", "bag", "~Kim~ has a red cap.", "~Lin~ has a red coat.", "red cap", "Kim", "red coat", "Lin", "颜色相同，还要核对种类。"],
    ["english.pep-four-upper-original-season-clothes", "按歌谣中的季节词找出衣物搭配", "0-35", "day", "Spring card: a ~raincoat~.", "Winter card: a ~scarf~.", "spring", "raincoat", "winter", "scarf", "这里只根据两张季节卡判断。"],
    ["english.pep-four-upper-original-weather-verse", "在重复的英语歌谣中找出随天气更换的动作", "0-36", "day", "Sunny day: ~skate~ with me.", "Snowy day: ~ski~ with me.", "sunny", "skate", "snowy", "ski", "重复句尾不变，变化在天气词和动作词。"],
    ["english.pep4-community-link-them-to-things-mentioned-in-a-reading", "用 English 短文前句找出 them 指哪些已提到的物品", "0-37", "bag", "I found two ~keys~ and kept them.", "I saw a ~bag~ and opened it.", "them", "two keys", "it", "a bag", "代词单复数与前文名词匹配。"],
    ["english.read-a-countdown-against-a-deadline", "对照英文时钟提示判断任务还剩几分钟", "0-38", "clock", "It is ~2:45~ now.", "The job ends at ~3:00~.", "当前时间", "2:45", "结束时间", "3:00", "先配时间，再算同一小时附近的差值，还剩 15 分钟。"],
    ["english.season-postcard-match-local-evidence", "从英文季节明信片分清地点和实际变化", "0-39", "post", "In the hills, the ~snow melts~.", "In town, the ~flowers open~.", "hills", "snow melts", "town", "flowers open", "地点短语限定变化发生在哪里。"],
    ["english.beijing-five-lower-separate-a-viewpoint-from-a-later-stop", "从英语游记分清远望景物的地点和后来到访的景点", "0-40", "travel", "From the boat we saw a ~castle~.", "Later we visited a ~farm~.", "远望对象", "castle", "后来参观", "farm", "看见景物与实际到访分开记录。"],
    ["english.beijing-five-upper-verify-each-person-country-and-sport", "逐人核对英文介绍中的国家和运动两条配对线索", "0-41", "game", "Max from ~France~ plays rugby.", "Jun from ~Korea~ plays baseball.", "rugby player 来自", "France", "baseball player 来自", "Korea", "把运动和国别连回同一个人。"],
    ["english.describe-an-action-without-labeling-a-person", "用材料描述同伴的一次做法并区分它与对人的评价", "0-42", "profile", "May ~shared her lunch~.", "I think she is ~kind~.", "行为", "shared her lunch", "评价", "kind", "具体动作可以支持评价，评价仍是说话人的判断。"],
    ["english.explain-a-food-custom-from-what-an-english-source-records", "从英语材料中分清食物的做法与交流证据", "0-43", "cafe", "We ~steamed~ the buns.", "We ~swapped recipes~ at lunch.", "做法", "steamed", "交流方式", "swapped recipes", "区分制作过程和人与人之间的交流。"],
    ["english.jieli5a-rev-separate-a-work-setting-from-a-place-for-leisure", "从人物短文分开工作地点与休闲地点", "0-44", "work", "Dad works at a ~hotel~.", "He relaxes by the ~lake~.", "work", "hotel", "relax", "lake", "两个地点分别跟随不同动作。"],
    ["english.jieli5a-weekend-reject-a-frequency-claim-that-goes-beyond-story-evidence", "用短文证据核对频率，识别把有时改成经常的误读", "0-45", "day", "I ~sometimes~ ride a bike.", "I ~often~ walk to school.", "ride", "sometimes", "walk", "often", "频率词不能随意增强。"],
    ["english.jieli5a-weekend-report-my-or-his-activity-from-a-family-transcript", "把第一人称记录与各家人的周末习惯对应", "0-46", "home", "I ~bake~ on Sundays.", "My brother ~paints~ on Sundays.", "I", "bake", "my brother", "paint", "同一天不代表同一个人做两件事。"],
    ["english.jieli5b-holiday-fill-two-people-at-the-same-destination-without-sharing-activity-cells", "同一目的地出现多次时仍逐人核对活动栏", "0-47", "travel", "At the beach, Leo ~swam~.", "At the beach, Ana ~read~.", "Leo", "swam", "Ana", "read", "同一地点要继续核对人物。"],
    ["english.jieli5b-review-check-a-city-facility-by-reading-the-full-sign-name", "用标牌全名确认场所，避免只凭共有单词猜", "0-48", "map", "~Lake School~ is on Hill Road.", "~Lake Library~ is on East Road.", "Hill Road", "Lake School", "East Road", "Lake Library", "共有的 Lake 不能单独确定地点。"],
    ["english.jieli5b-review-write-mixed-bag-inventory-with-some-and-a-counted-plural", "按实物记录区分 some 和有明确数目的复数物品", "0-49", "bag", "There are ~some~ pens.", "There are ~six~ rulers.", "pens", "some", "rulers", "six", "some 没有给出确定数目。"],
    ["english.jieli5b-room-bind-the-story-character-and-action-to-its-own-room", "按正文给行动和角色配准所在房间", "0-50", "home", "Jo ~sings in the hall~.", "Mo ~cooks in the kitchen~.", "singing", "hall", "cooking", "kitchen", "核对人物、动作、房间三个信息。"],
    ["english.pep-five-upper-original-family-match", "把家人的生活记录和提醒一一配对", "0-51", "note", "Dad has a trip. ~Pack a bag~.", "Nan has a show. ~Bring her ticket~.", "Dad", "pack a bag", "Nan", "bring her ticket", "提醒要与那位家人的安排对应。"],
    ["english.pep-five-upper-original-part-on-plate", "区分植物名称与吃到的部位", "0-52", "nature", "We eat carrot ~roots~.", "We eat spinach ~leaves~.", "carrot", "roots", "spinach", "leaves", "标注食用部位，保留名词单复数。"],
    ["english.pep5b11-index-p74", "从单元词汇记录里还原动作原形", "0-53", "book", "Yesterday I ~wrote~ a note.", "Then I ~sent~ it.", "wrote 原形", "write", "sent 原形", "send", "两个过去式都要查回各自的动词原形。"],
    ["english.pep5b11-notice-p24", "从家长通知判断活动通常安排在哪月", "0-54", "calendar", "The show is ~usually in May~.", "~This year~ it is in June.", "通常", "May", "今年", "June", "通常安排和特定年份可能不同。"],
    ["english.pep5b11-scene-p15", "把四季短句中的色彩与景物配对", "0-55", "nature", "~Green~ grass in spring.", "~Red~ leaves in autumn.", "grass", "green", "leaves", "red", "按名词提取它前面的颜色。"],
    ["english.read-habit-advice-distinguish-tip-and-sign-rule", "在生活英语材料中区分建议与必须遵守的规定", "0-56", "school", "You ~may~ wear a hat.", "You ~must~ wear your name tag.", "可以选择", "a hat", "必须佩戴", "a name tag", "may 允许选择，must 表示要求。"],
    ["english.read-why-an-english-park-description-calls-it-a-water-source", "从英语自然介绍找出“水源地”称呼的证据", "0-57", "nature", "Many ~rivers start~ in these hills.", "Many ~birds rest~ here too.", "水源地证据", "rivers start", "栖息线索", "birds rest", "起源地点需要联系河流的起点。"],
    ["english.use-english-ordinal-cues-to-arrange-a-short-code", "按英文序数提示还原保留重复项的短序列", "0-58", "club", "~First~ red, then blue.", "~Third~ red, then yellow.", "第二项", "blue", "第四项", "yellow", "重复的 red 仍需保留原位置。"],
    ["english.yilin-5l-school-route", "把家与学校的距离和上学方式配对", "0-59", "map", "It is 1 km. I ~walk~.", "It is 8 km. Kim takes the ~bus~.", "1 km", "walk", "8 km", "bus", "按两人的记录配对，不能只凭距离推测。"],
    ["english.beijing-six-lower-distinguish-a-campaigns-purpose-from-the-action-proposed", "从英语环保活动记录区分目的、行动建议和已有成效", "0-60", "field", "Our ~aim~ is less waste.", "We reused ~30 cups~ last week.", "目标", "less waste", "已有记录", "30 cups reused", "目标要和过去已发生的结果区别开。"],
    ["english.beijing-six-lower-keep-materials-with-their-own-instruction-list", "从并列英语说明中只提取指定方法的用品", "0-61", "lab", "Use a ~lens~ to see tiny marks.", "Use a ~ruler~ to measure lines.", "看细小标记", "lens", "量长度", "ruler", "根据用途取用对应工具。"],
    ["english.beijing-six-lower-keep-travel-images-with-their-own-verse", "对读英语歌谣的两段把移动方式与所在场景配对", "0-62", "travel", "We ~sail~ on the lake.", "We ~run~ on the track.", "lake", "sail", "track", "run", "介词短语把动作限定到具体场景。"],
    ["english.beijing-six-upper-read-first-and-last-in-a-zodiac-stamp-series", "按英文生肖邮票介绍区分发行日期和系列首末位置", "0-63", "calendar", "The ~first~ stamp came out in 2011.", "The ~last~ one came out in 2022.", "首枚", "2011", "末枚", "2022", "这里的年份属于示例系列。"],
    ["english.club-poster-choose-readable-format-for-audience", "按社团活动海报的读者和用途选择表达格式", "0-64", "club", "~Poster~: Join the chess club!", "~Report~: Twelve pupils joined.", "邀请新成员", "poster", "记录参加人数", "report", "号召读者行动与事后汇报使用不同表达。"],
    ["english.fj6b-place-p7", "把假期活动放回地点", "0-65", "travel", "We ~camped~ by the river.", "We ~hiked~ in the hills.", "river", "camped", "hills", "hiked", "用活动动词和地点配对。"],
    ["english.fj6b-visit-p53", "核对参观记录中的时间和带队人", "0-66", "calendar", "At ~nine~, Mrs Li took us in.", "At ~noon~, Mr Wu led the tour.", "9:00", "Mrs Li", "12:00", "Mr Wu", "先读时间，再确定这个时刻的带队人。"],
    ["english.fltrp-wusi-six-lower-distinct-activity-mix", "用英文体育注释辨认混合项目包含哪些组成部分", "0-67", "game", "Team A: ~run and swim~.", "Team B: ~swim and cycle~.", "Team A", "run + swim", "Team B", "swim + cycle", "两队都有游泳，另一个项目不同。"],
    ["english.fltrp-wusi-six-lower-distinct-ancient-date", "核对英文古城注释中年份和事件的对应关系", "0-68", "field", "In 1620 the town ~built a gate~.", "In 1850 it ~rebuilt the wall~.", "1620", "built a gate", "1850", "rebuilt the wall", "例子中的建造和重修各有年份。"],
    ["english.fltrp-wusi-six-lower-distinct-born-where", "按英文动物注释提取出生地、年份与后来的居住地点", "0-69", "animal", "Pip was ~born in Leeds~ in 2020.", "Pip later ~lived in York~.", "2020 年出生地", "Leeds", "后来居住地", "York", "born 与 lived 标注不同经历。"],
    ["english.fltrp-wusi-six-lower-distinct-dress-details", "读英文服饰自述辨认颜色、饰品与穿戴场合", "0-70", "bag", "I wear a ~blue scarf~ at the fair.", "At the race I wear a ~red cap~.", "fair", "blue scarf", "race", "red cap", "保留颜色、配饰和场合三者的配对。"],
    ["english.fltrp-wusi-six-lower-distinct-get-to", "从英语夏令营注释区分有机会做和学着做", "0-71", "club", "You can ~try rowing~ at camp.", "You will ~learn to draw~ here.", "体验机会", "rowing", "学习内容", "drawing", "can try 与 learn to 所指不同。"],
    ["english.fltrp-wusi-six-lower-distinct-instructor-match", "按英文营地介绍找出指导教师和对应课程", "0-72", "club", "Ms Day teaches ~dance~.", "Mr Hill teaches ~drama~.", "dance teacher", "Ms Day", "drama teacher", "Mr Hill", "按所教课程找对应的教师。"],
    ["english.fltrp-wusi-six-lower-distinct-wait-for", "按英文日记注释分辨等待者和等候的对象", "0-73", "day", "~I waited~ outside the café.", "I was waiting ~for Rob~.", "等待者", "I", "等谁", "Rob", "wait for 后面接等候对象。"],
    ["english.fltrp-wusi-six-upper-distinct-flavour", "用英文从食物介绍中找出喜欢某道菜的味道理由", "0-74", "cafe", "I like the soup. It is ~salty~.", "I love the pie. It is ~sweet~.", "soup", "salty", "pie", "sweet", "相邻说明中的 it 指回刚提到的菜。"],
    ["english.fltrp-wusi-six-upper-distinct-forest-day", "从英文日常生活介绍区分白天和夜间的活动", "0-75", "day", "By day we ~sail~.", "At night we ~watch stars~.", "by day", "sail", "at night", "watch stars", "保留时间短语的限定。"],
    ["english.fltrp-wusi-six-upper-distinct-profile", "从英文个人主页区分作者的梦想与朋友的信息", "0-76", "profile", "My dream is to be a ~writer~.", "My friend wants to be a ~cook~.", "作者梦想", "writer", "朋友梦想", "cook", "my friend 是另一位人物。"],
    ["english.jieli6a-locate-one-volunteer-stop-in-an-english-diary", "从志愿日记中把服务地点、时段和行动归为一组", "0-77", "day", "~Morning~: read at the library.", "~Evening~: sing at the club.", "library reading", "morning", "club singing", "evening", "先锁定地点和服务，再读所属时段。"],
    ["english.jieli6b-gift-p44", "区分旅行带回的礼物和购买地点", "0-78", "travel", "I brought back a ~kite~.", "I bought it at the ~market~.", "gift", "kite", "where bought", "market", "第二句的 it 指礼物。"],
    ["english.jieli6b-gift-p49", "从毕业礼物说明中确认赠送方向", "0-79", "school", "~Sue~ made a card for me.", "I gave a book ~to Tim~.", "卡片的赠送人", "Sue", "书的接收人", "Tim", "注意两句中 I 与 me 的不同角色。"],
    ["english.jieli6b-plan-p21", "将目的地与到达后要做的事配对", "0-80", "map", "At the pool we will ~swim~.", "At the rink we will ~skate~.", "pool", "swim", "rink", "skate", "地点后的动词表示抵达后的计划。"],
    ["english.jieli6b-plot-p4", "在玩具故事里区分购买人与接收人", "0-81", "story", "~Grandpa~ bought a toy train.", "He gave it ~to Leo~.", "购买人", "Grandpa", "接收人", "Leo", "物品不变，人物角色改变。"],
    ["english.jieli6b-view-p41", "从家乡介绍中挑出能观察的细节", "0-82", "home", "Our town has ~two bridges~.", "Both have ~red railings~.", "可观察的数量", "two bridges", "可观察的颜色", "red railings", "两条都能现场观察，形容喜爱程度则需另记。"],
    ["english.jieli6b-visit-p39", "从地点介绍找出可以参加的活动", "0-83", "travel", "You can ~ride~ at Green Farm.", "You can ~fish~ at Blue Lake.", "Green Farm", "ride", "Blue Lake", "fish", "can 后列出当地可参加的活动。"],
    ["english.jieli6b-wish-p54", "从告别短文找出未来的思念", "0-84", "school", "I will miss our ~class games~.", "I will keep my ~school badge~.", "将想念", "class games", "会保留", "school badge", "miss 与 keep 不能互换。"],
    ["english.pep-six-lower-reading-mixed-day", "从英文日记里找出坏心情改变的具体原因", "0-85", "day", "I felt sad. I ~lost my key~.", "I smiled when ~Li found it~.", "心情低落", "lost my key", "心情转好", "Li found it", "when 后的事件对应情绪转折。"],
    ["english.pep-six-upper-original-income-use", "从零用钱报道分清钱从哪来与用到哪去", "0-86", "count", "I earned money by ~washing cars~.", "I spent it on ~books~.", "来源", "washing cars", "用途", "books", "earned 和 spent 给出钱的不同方向。"],
    ["english.pep-six-upper-original-personal-report", "从两篇旅行短文区分本人见闻和转述", "0-87", "travel", "~I saw~ a seal by the rocks.", "~Ben said~ there was a whale.", "本人见闻", "seal", "转述", "whale", "区分现场观察与他人陈述。"],
    ["english.pep-six-upper-original-report-fact-view", "把活动日记中可核实的事和个人看法分开", "0-88", "day", "We walked ~six miles~.", "I think the walk was ~great~.", "可核查的量", "six miles", "个人感受", "great", "距离可以核对，感受属于作者。"],
    ["english.pep-six-upper-original-song-save", "从环保歌谣的动作词找出节约办法", "0-89", "home", "Save water. ~Turn off the tap~.", "Save paper. ~Use both sides~.", "water", "turn off the tap", "paper", "use both sides", "节约对象要与实际行动对应。"],
    ["english.pep-six-upper-original-tool-result", "从科普说明找出任务所需的工具", "0-90", "lab", "A ~lens~ makes tiny details clear.", "A ~clock~ shows the time.", "观察细节", "lens", "读取时间", "clock", "找出工具能完成的具体任务。"],
    ["english.read-flood-closure-map-and-verified-update", "根据模拟汛期通知区分关闭路段和确认可用的安排", "0-91", "note", "Notice: ~River Lane~ is closed.", "~Bus 6~ is still running.", "关闭的路", "River Lane", "仍有的服务", "Bus 6", "仅解释这份模拟通知中明确确认的状态。"],
    ["english.she54-six-lower-distinct-diary-header", "用英文日记的日期和天气核对正文经历", "0-92", "day", "~Mon, sunny~: We played outside.", "~Tue, rainy~: We drew indoors.", "played outside", "Monday", "drew indoors", "Tuesday", "日期和天气共同限定日记内容。"],
    ["english.she54-six-upper-distinct-diary-time-feeling", "按时间从英文农场日记中找出同一项劳动和感受", "0-93", "day", "At dawn milking was ~hard~.", "At dusk it felt ~easier~.", "dawn", "hard", "dusk", "easier", "it 接回同一项农活，变化的是感受。"],
    ["english.she54-six-upper-distinct-poster-purpose", "根据英文体育海报的措辞判断写作目的", "0-94", "game", "~Join us~ for a race!", "Our team ~won~ the race.", "号召参加", "Join us", "报道结果", "won", "祈使表达与过去的比赛结果不同。"],
    ["english.sports-result-report-shared-place-and-respect", "从英语赛事简报辨认项目、结果及材料记录的体育行为", "0-95", "game", "Mia ~won the swim~.", "She ~helped a rival~ afterwards.", "赛果", "won the swim", "赛后行为", "helped a rival", "afterwards 把行为放在赛后。"],
    ["english.track-known-questions-and-evidence-in-an-english-project", "用英语探究记录分清已知、想查和新学到的信息", "0-96", "school", "~We knew~ that ice melts.", "~We learnt~ why it floats.", "已有认识", "ice melts", "后来学到", "why ice floats", "疑问和收获还需按时间核对。"],
    ["english.yilin-6u-honest-stall", "读懂卖家主动说明情况后的购买选择", "0-97", "chat", "Seller: It has ~a loose wheel~.", "Buyer: I'll ~take it anyway~.", "卖家披露", "a loose wheel", "买家选择", "take it", "anyway 表明知道情况后仍选择购买。"],
    ["english.yilin-6u-made-from", "用旧物特点核对作品部件和制作人", "0-98", "club", "~Jo~ made wheels from old lids.", "~Tim~ made seats from boxes.", "lids → wheels", "Jo", "boxes → seats", "Tim", "先确认材料和部件，再找制作者。"],
    ["english.english-sports-report-distinguish-attempts-hits-and-rate", "在英语训练简报里区分次数、命中和按次数计算的比例", "0-99", "count", "I took ~20 shots~.", "~Five~ went in.", "尝试次数", "20", "命中次数", "5", "按命中数除以尝试数，5 除以 20 是 25%。"],
    ["english.family-name-and-given-name-check-fields-and-order", "按姓名字段和本人说明核对姓、名与显示顺序", "0-100", "profile", "My family name is ~Lin~.", "My given name is ~Kai~.", "surname", "Lin", "given name", "Kai", "按本人说明核对姓名字段，显示顺序可不同。"],
    ["english.fltrp-seven-lower-distinct-famous-for", "从英语地点介绍提取出名的缘由", "0-101", "travel", "Hill Town is known for ~tea~.", "Bay Town is famous for ~pearls~.", "Hill Town", "tea", "Bay Town", "pearls", "known for 与 famous for 都能说明出名的缘由。"],
    ["english.fltrp-seven-lower-distinct-race-purpose", "根据英文长跑报道的事例和结语判断写作目的", "0-102", "game", "She ~kept running~ after a fall.", "The final line says ~keep trying~.", "报道事例", "kept running", "结尾用意", "keep trying", "事例与结语相互支持。"],
    ["english.fltrp-seven-lower-distinct-sports-poster", "从英文运动瞬间介绍中分清事件与启发", "0-103", "game", "The last runner ~finished~.", "I learnt to ~keep going~.", "发生的事", "finished", "带来的启发", "keep going", "I learnt 引出作者得到的启发。"],
    ["english.fltrp-seven-upper-distinct-film-distance", "区分英文影评开头的片名、人物和关系变化", "0-104", "book", "In ~One Boat~, two rivals meet.", "They become ~friends~.", "片名", "One Boat", "关系变化", "friends", "开头的作品名称和人物关系分别提取。"],
    ["english.fltrp-seven-upper-distinct-music-contrast", "在英语爱好故事中按人物对照乐器和演奏场合", "0-105", "music", "Bo plays the ~flute~ in class.", "Kim plays the ~drums~ at fairs.", "Bo in class", "flute", "Kim at fairs", "drums", "场合、人物和乐器要在同一条记录中对应。"],
    ["english.fltrp-seven-upper-distinct-plant-scenes", "用英语把日常场景中的物品和植物来源连起来", "0-106", "nature", "My scarf is made of ~cotton~.", "This basket is made of ~bamboo~.", "scarf", "cotton", "basket", "bamboo", "made of 连接物品与所用材料。"],
    ["english.fltrp-seven-upper-distinct-profile-columns", "在英文值守者资料表中分清岗位、工作内容和作者评价", "0-107", "work", "The guard ~checks the gates~.", "I think he is ~careful~.", "值守工作", "checks the gates", "作者评价", "careful", "把能看见的行为和个人判断分开。"],
    ["english.fltrp-seven-upper-distinct-shared-win", "在英文比赛故事里辨认人物看重的赛果之外的收获", "0-108", "game", "We ~came third~.", "I valued our ~teamwork~ most.", "赛果", "third place", "最看重的收获", "teamwork", "most 限定人物看重的东西。"],
    ["english.fltrp-wusi-seven-lower-distinct-custom-food", "从英语食品科技说明中辨认定制要求和产品设计的关系", "0-109", "cafe", "Request: a ~smaller snack~.", "Design: ~half-size bars~.", "顾客要求", "smaller snack", "产品设计", "half-size bars", "说明设计如何回应要求。"],
    ["english.fltrp-wusi-seven-lower-distinct-dream-result", "从英语人物报道中分清愿望、长期工作和后来的影响", "0-110", "profile", "Jo ~taught for years~.", "Later her pupils ~opened a school~.", "长期工作", "teaching", "后来影响", "a new school", "for years 和 later 给出不同的时间线索。"],
    ["english.fltrp-wusi-seven-lower-distinct-rate-scope", "在英语教育报道中给每项比例保留对应学段与群体", "0-111", "count", "~30% of Grade 5~ chose art.", "~45% of Grade 8~ chose art.", "Grade 5", "30%", "Grade 8", "45%", "两项比例各有自己的学生群体。"],
    ["english.fltrp-wusi-seven-upper-distinct-add-to-list", "在英文名录说明中分清新加入的项目和接收它的名单", "0-112", "field", "New entry: ~Lake Path~.", "Added to ~Town Walks~.", "新加入项目", "Lake Path", "接收名单", "Town Walks", "项目名称和收录项目的名录不是同一级。"],
    ["english.fltrp-wusi-seven-upper-distinct-entertainment-idiom", "从英文演出介绍辨认形容人气和笑声的形象说法", "0-113", "story", "The play was a ~big hit~.", "We ~roared with laughter~.", "广受欢迎", "a big hit", "观众大笑", "roared", "两种形象说法分别描述演出和观众。"],
    ["english.fltrp-wusi-seven-upper-distinct-house-as-verb", "从英文建筑注释中判断 house 是住所还是容纳动作", "0-114", "book", "Our ~house~ is near the park.", "These rooms ~house~ old maps.", "名词 house", "住所", "动词 house", "存放", "看它在句子中作主语的核心词还是谓语动词。"],
    ["english.fltrp-wusi-seven-upper-distinct-volunteer-poster", "从英文志愿海报核实招募任务和集合信息", "0-115", "club", "We need help ~sorting books~.", "Meet at the ~east gate~ at ten.", "招募任务", "sorting books", "集合地点", "east gate", "工作内容和集合安排分别读。"],
    ["english.pair-neighbour-interview-place-duty-view-and-source", "在英语邻里采访中对齐人物、地点、工作和观点", "0-116", "interview", "Jo: I ~teach~ here. I love it.", "Tim: I ~cook~ here. It's tiring.", "Jo 的工作", "teach", "Tim 的工作", "cook", "同一地点仍需按说话人核对工作和感受。"],
    ["english.pep-seven-lower-distinct-call-switch", "从英语通话文字稿识别转交电话后的话语对象", "0-117", "chat", "Hello, ~Ben~. May I speak to May?", "Hi, ~May~! Thanks for calling back.", "最初受话人", "Ben", "后来受话人", "May", "称呼语标记当前受话人。"],
    ["english.pep-seven-upper-distinct-facts-fit", "把外貌和爱好填回正确的英语家庭简介", "0-118", "home", "My tall sister loves ~art~.", "My little brother likes ~chess~.", "tall sister", "art", "little brother", "chess", "人物外形帮助锁定相应的爱好。"],
    ["english.pep-seven-upper-distinct-opinion-pair", "对照英语文字稿区分两人评价的同一科目", "0-119", "interview", "Ana: Maths is ~fun~.", "Bo: Maths is ~hard~.", "Ana", "fun", "Bo", "hard", "同一科目可以对应两个人的不同评价。"],
    ["english.pep-seven-upper-distinct-script-turn", "依据英语文字稿区分向全班和向个人发话", "0-120", "school", "~Everyone~, turn to page five.", "~Max~, read the first line.", "对全班", "turn to page five", "对个人", "read the first line", "句首称呼界定指令对象。"],
    ["english.she54-seven-lower-distinct-direct-speech", "把英文故事人物的原话和叙述者提示分开写", "0-121", "story", "“~I can help~,” said Mia.", "She ~spoke softly~.", "人物原话", "I can help", "叙述提示", "spoke softly", "引号标示人物原话，叙述补充语气。"],
    ["english.she54-seven-lower-distinct-support-or-state", "在英文合唱故事里分辨他人的鼓励和自己的信心", "0-122", "music", "My friend said, “~You can sing~.”", "I thought, “~I can do this~.”", "他人鼓励", "You can sing", "自我信心", "I can do this", "两个视角用不同人称表达。"],
    ["english.she54-seven-upper-distinct-gift-meaning", "从英文赠礼报道提取物品与共同经历的联系", "0-123", "bag", "The ~shell~ recalls our beach trip.", "The ~badge~ recalls our first race.", "beach trip", "shell", "first race", "badge", "把物件与共同经历分别配对。"],
    ["english.she54-seven-upper-distinct-poster-kind", "从英文海报线索判断影片种类并说明观影偏好", "0-124", "book", "Poster: a ~space adventure~.", "I like it for the ~funny robots~.", "影片类型", "space adventure", "喜欢的理由", "funny robots", "类型信息来自海报，偏好与理由来自观众。"],
    ["english.she54-seven-upper-distinct-subplot-outline", "用英文故事提纲区分主线难题与局部事件的结果", "0-125", "story", "Our main task: ~find the boat~.", "We ~fixed a lamp~ on the way.", "主线任务", "find the boat", "途中结果", "fixed a lamp", "完成局部任务不能代替主线结局。"],
    ["english.she54-seven-upper-distinct-theatre-rules", "从英文观演记录区分当场的观众反应与剧场规定", "0-126", "note", "Sign: ~No photos~.", "The audience ~clapped~.", "剧场规定", "No photos", "当时反应", "clapped", "标牌说明要求，过去式报告现场发生的事。"],
    ["english.yilin-seven-lower-distinct-animal-story", "从英文动物小说简介提取叙述者视角和主题", "0-127", "book", "~I am a fox~, and this is my tale.", "It is about ~finding a home~.", "叙述者", "a fox", "主题", "finding a home", "第一人称自述和故事主题分别回答谁与什么。"],
    ["english.yilin-seven-lower-distinct-camp-card", "按英文夏令营短文提取晚间活动和参加收获", "0-128", "club", "At night we ~watched stars~.", "I learnt to ~read a sky map~.", "晚间活动", "watched stars", "收获", "read a sky map", "参加的活动和学会的技能要分别写。"],
    ["english.yilin-seven-lower-distinct-craft-report", "在英文工艺短文中区分制作耗时和传承历史", "0-129", "count", "Each bowl takes ~two days~.", "The craft goes back ~500 years~.", "单件耗时", "two days", "传承历史", "500 years", "数量和时间单位同时保留。"],
    ["english.yilin-seven-lower-distinct-festival-picture", "按英文年画资料分辨画上题材与节庆寓意", "0-130", "post", "The picture shows ~two fish~.", "Here they stand for ~plenty~.", "年画题材", "two fish", "寓意", "plenty", "stand for 在这里引出象征含义。"],
    ["english.yilin-seven-lower-distinct-film-versus-book", "根据英语原著和改编简介判断保留与改动的细节", "0-131", "book", "Both versions keep ~the boat~.", "The film adds ~a storm~.", "保留", "the boat", "新增", "a storm", "both 指两个版本共有的部分。"],
    ["english.yilin-seven-lower-distinct-household-blog", "追踪英语家居博客中一家人共同做事的地点", "0-132", "home", "We cook together ~in the kitchen~.", "We all read ~on the sofa~.", "cook", "kitchen", "read", "sofa", "共同活动仍有不同地点。"],
    ["english.yilin-seven-lower-distinct-outdoor-reflection", "从英文周末日记提取困难和活动后感想", "0-133", "day", "The hill was ~hard to climb~.", "At the top I felt ~proud~.", "困难", "hard to climb", "最后感想", "proud", "动作难点和事后感受按顺序归类。"],
    ["english.yilin-seven-lower-distinct-outdoor-verbs", "在英语户外日记中区分出发、抵达和返程动作", "0-134", "travel", "We ~left~ at eight and arrived at ten.", "We ~returned~ at four.", "出发", "eight", "返程", "four", "arrived 的时间属于抵达，不能填在返程栏。"],
    ["english.yilin-seven-lower-distinct-put-up", "按英文工艺注释识别动词短语中的代词位置", "0-135", "club", "Pick ~it~ up.", "Put ~them~ away.", "单数代词", "it", "复数代词", "them", "这两组短语动词接代词时，代词要放在中间。"],
    ["english.yilin-seven-lower-distinct-skating-report", "读英文运动拓展材料区分比赛场地和运动方式", "0-136", "game", "On the ice, we ~skate~.", "In the pool, we ~swim~.", "ice", "skate", "pool", "swim", "先找场地短语，再读对应动作。"],
    ["english.yilin-seven-lower-distinct-story-key", "在英文探险故事中按前因后果核对动作顺序", "0-137", "story", "We ~lost the map~ in the wind.", "So we ~turned back~.", "原因", "lost the map", "后续行动", "turned back", "so 引出前面情况带来的结果。"],
    ["english.yilin-seven-lower-distinct-street-map", "按英语街景说明定位街角建筑和对面店铺", "0-138", "map", "The ~bank~ is on the corner.", "The ~café~ faces the bank.", "街角", "bank", "银行对面", "café", "faces 给出参照建筑和相对位置。"],
    ["english.yilin-seven-lower-distinct-sugar-art", "依据英文糖画介绍核对工艺次序与工具", "0-139", "field", "First the artist uses a ~spoon~.", "Then she lifts the picture with a ~stick~.", "开始用具", "spoon", "后来用具", "stick", "糖画示例中按 first 和 then 读工具顺序。"],
    ["english.yilin-seven-upper-distinct-class-farm", "从英文班级种植记录分清观察、资料和分享成果", "0-140", "school", "We ~saw two new leaves~.", "We shared a ~photo report~.", "小组观察", "two new leaves", "分享成果", "photo report", "把看见的变化和交流作品分开登记。"],
    ["english.yilin-seven-upper-distinct-classmates-evidence", "根据英语同学介绍辨别兴趣和外表陈述的依据", "0-141", "profile", "~Al~ has curly hair.", "~Bo~ enjoys running.", "外貌描述", "Al", "兴趣描述", "Bo", "has 后是外形特征，enjoys 后是喜欢做的事。"],
    ["english.yilin-seven-upper-distinct-dream-campus", "依据英文愿景短文区分理想校园和当前实况", "0-142", "school", "We ~have~ one art room.", "I ~wish for~ a school theatre.", "已有", "art room", "理想校园", "theatre", "wish for 表示愿望。"],
    ["english.yilin-seven-upper-distinct-festival-meaning", "从英文节日说明中分清庆祝方式和家庭意义", "0-143", "home", "We ~make rice cakes~ together.", "It brings ~our family closer~.", "庆祝方式", "make rice cakes", "家庭意义", "grow closer", "动作和动作带来的意义是两层信息。"],
    ["english.yilin-seven-upper-distinct-journal-intention", "从英语日记的愿望与决心辨认尚未实施的改变", "0-144", "day", "I ~want to~ read more.", "I ~will start~ a reading log.", "愿望", "read more", "决心", "start a log", "两句都没有说明行动已完成。"],
    ["english.yilin-seven-upper-distinct-made-of", "从英文服装注释识别面料和成品的关系", "0-145", "bag", "The coat is made of ~wool~.", "The shirt is made of ~linen~.", "coat", "wool", "shirt", "linen", "面料接在 made of 后面。"],
    ["english.yilin-seven-upper-distinct-school-video", "按英文校园短片制作说明判断剪辑、配音和分享的次序", "0-146", "club", "First ~edit~ the film.", "Add a voice before you ~share~ it.", "最先", "edit", "最后", "share", "配音发生在剪辑后、分享前。"],
    ["english.yilin-seven-upper-distinct-show-caption", "根据英语时装展示说明配对上衣、下装和颜色", "0-147", "bag", "Mia wears a ~green top~.", "Her skirt is ~black~.", "上衣颜色", "green", "下装颜色", "black", "top 和 skirt 是两件衣物。"],
    ["english.animal-class-evidence", "从英文动物简介区分类别与外形", "0-148", "animal", "The bat is a ~mammal~.", "It has ~large ears~.", "类别", "mammal", "外形", "large ears", "类别名和可见结构分开记录。"],
    ["english.distinguish-a-force-and-gravity-in-an-english-observation", "从英文观察记录区分一般推拉作用与重力", "0-149", "lab", "I ~pushed~ the ball.", "~Gravity~ pulled it down.", "人的动作", "push", "向下的力", "gravity", "作用者和作用方向都要核对。"],
    ["english.distinguish-total-from-average-in-an-english-report", "在英文记录中按组别区分合计和平均数", "0-150", "count", "Team A: ~total~ 80 points.", "Team B: ~average~ 16 points.", "总分", "80", "平均分", "16", "指标和组别不同，不能直接判断哪组表现更好。"],
    ["english.explain-two-way-nature-relationship-from-text", "从英语说明中分别找出两种生物如何相互作用", "0-151", "nature", "A flower gives the bee ~nectar~.", "The bee moves ~pollen~.", "花提供", "nectar", "蜂携带", "pollen", "看清动作从哪一方出发。"],
    ["english.fltrp-eight-lower-distinct-amber-limits", "按英语科普短文区分已发现的证据和仍待研究的问题", "0-152", "lab", "We found ~two tracks~.", "Who made them is ~unknown~.", "已有证据", "two tracks", "仍待研究", "who made them", "未解问题不能写成已知结论。"],
    ["english.fltrp-eight-lower-distinct-job-evidence", "在工作变化英文简报中区分总发现和具体例子", "0-153", "work", "~Many jobs~ now use maps.", "~Couriers~, for example, use them.", "总体发现", "many jobs", "具体职业", "couriers", "for example 引出具体事例。"],
    ["english.fltrp-eight-lower-distinct-water-logic", "在英语坎儿井说明图中区别建设原因与输水方式", "0-154", "map", "The land is ~dry~.", "Water travels ~underground~.", "建设背景", "dry land", "输水方式", "underground", "坎儿井示例中的干旱是背景，地下通道是方式。"],
    ["english.fltrp-eight-upper-distinct-chance-design", "从英文发明介绍辨认偶然发现与原计划", "0-155", "story", "Jo ~planned~ to test a lid.", "She ~happened to notice~ a leak.", "原计划", "test a lid", "偶然发现", "a leak", "happen to do 表示碰巧做某事。"],
    ["english.fltrp-eight-upper-distinct-event-aftermath", "在英语故事提纲中分清事发时所见和事后变化", "0-156", "story", "~At first~, we saw a dark door.", "~Later~, the door opened.", "最初", "dark door", "后来", "door opened", "时间词限定叙事先后。"],
    ["english.fltrp-eight-upper-distinct-future-reader", "在英语未来校园故事里分清读书者与书中学校", "0-157", "book", "~Eva~ reads a story in 2090.", "The ~school in the book~ has a bell.", "读者", "Eva", "有铃声的场景", "book school", "先分清阅读者与书中场景。"],
    ["english.fltrp-eight-upper-distinct-leave-behind", "在英文亲历故事中区分拒绝离开和忘带物品", "0-158", "story", "I ~refused to leave~ my dog.", "I ~forgot~ my coat.", "主动决定", "stay with the dog", "无意遗漏", "coat", "refused 和 forgot 表达不同意图。"],
    ["english.fltrp-eight-upper-distinct-script-roles", "从英文节目文字稿分清主持引题与读者举例", "0-159", "interview", "~Host~: Why do people read?", "~Reader~: I read on the bus.", "提出话题", "host", "举例", "reader", "根据台词前的人物标签确认角色。"],
    ["english.fltrp-wusi-eight-upper-distinct-guide-mechanism", "从英文出行指南提取技术输入、系统响应和预期作用", "0-160", "travel", "Enter your ~destination~.", "The app shows a ~route~.", "用户输入", "destination", "系统响应", "route", "输入和反馈来自不同一方。"],
    ["english.fltrp-wusi-eight-upper-distinct-heritage-purpose", "从英语遗产介绍提取参观难题与数字展示的作用链", "0-161", "travel", "The tower is ~closed~.", "A virtual tour shows the ~inside~.", "参观限制", "closed tower", "数字展示", "inside view", "看虚拟展示能解决哪一项限制。"],
    ["english.good-read-classify-a-book-by-the-reading-question-and-its-blurb", "从英文简介选书架时区分故事背景与读者要解决的问题", "0-162", "book", "The story begins on ~a ship~.", "Can you ~find the missing key~?", "背景", "a ship", "读者任务", "find the key", "书的场景和需要解决的问题分别提取。"],
    ["english.institutional-abbreviation-first-mention-and-source", "在英语资料中核对机构全称、缩写和信息来源", "0-163", "field", "The Town Art Club uses ~TAC~.", "These figures come from its ~report~.", "机构缩写", "TAC", "资料来源", "club report", "由全称核对首字母，数字来自报告。"],
    ["english.kepu8-lower-separate-a-weather-event-and-its-impact", "在英语自然灾害简报中区分现象和受影响的对象", "0-164", "field", "The river ~rose quickly~.", "Water covered ~two fields~.", "现象", "river rose", "受影响对象", "two fields", "数量要和具体受影响对象一起保留。"],
    ["english.kepu8-lower-test-a-question-with-a-later-paragraph", "用英语阅读记录区分读到的事实与后来证实的答案", "0-165", "book", "The book mentioned a ~tunnel~.", "An old map confirmed its ~location~.", "先读到", "tunnel", "后来证实", "location", "区分最初材料和后续证据。"],
    ["english.kepu8-money-classify-avoided-spending-without-booking-income", "用英语整理储蓄记录时分开少花的钱和新收到的钱", "0-166", "count", "I spent ~£3 less~ on lunch.", "Gran gave me ~£5~.", "少花的钱", "£3", "新收到的钱", "£5", "前者减少支出，后者增加收入。"],
    ["english.kepu8-money-recast-ion-verbs-as-noun-phrases-in-a-record", "在英文记录中把动作句改成对应的 -ion 名词结构", "0-167", "school", "We ~collect~ stamps.", "We ~protect~ old books.", "collect 的名词", "collection", "protect 的名词", "protection", "按语义和拼写配回名词。"],
    ["english.ljpep-eight-upper-distinct-river-ranking", "从英语河流介绍区分一国之内和跨国比较的范围", "0-168", "map", "The first map covers ~one country~.", "The second compares ~five nations~.", "第一幅", "one country", "第二幅", "five nations", "河流排名要保留地图限定的区域。"],
    ["english.pep-eight-lower-distinct-volunteer-time-slots", "用英文志愿采访的组织与岗位反查服务时间", "0-169", "interview", "Library guide: ~Sundays~.", "Park helper: ~Fridays~.", "library guide", "Sundays", "park helper", "Fridays", "按服务组织与岗位查时段。"],
    ["english.pep-eight-upper-distinct-advice-purpose", "从英文网络主题短文的结尾判断写作目的", "0-170", "book", "The text describes ~group chats~.", "It ends with “~Be kind online~.”", "介绍对象", "group chats", "结尾倡议", "be kind online", "结尾的祈使句能帮助判断写作目的。"],
    ["english.read-a-country-profile-across-language-geography-and-dated-change", "从同一份英文国家简介区分地理、语言和有日期的社会变化", "0-171", "map", "Our island is ~in the north~.", "A bridge opened ~in 2019~.", "地理位置", "in the north", "通桥时间", "in 2019", "介词相同，后面的词决定信息类型。"],
    ["english.read-an-english-savings-record-separate-deposit-interest-and-balance", "从英语存款记录分清本金变动、利息与余额", "0-172", "count", "I added ~£20~ to my account.", "It earned ~£2~ in interest.", "存入本金", "£20", "利息", "£2", "两项都不是账户的最终余额。"],
    ["english.renai8l-distinguish-written-words-and-personal-style-in-a-calligraphy-reading", "从英语书法说明分清字句字面、人写的笔势和作品表现", "0-173", "field", "The words mean ~spring rain~.", "The strokes look ~light and quick~.", "字面意思", "spring rain", "笔势", "light and quick", "先读文字含义，再辨书写特点。"],
    ["english.repair-only-the-unsupported-field-in-a-story-statement", "对照英语故事修正陈述中错误的那一项", "0-174", "story", "It was ~Tuesday~, not Thursday.", "We took a ~bus~, not a train.", "日期订正", "Tuesday", "交通工具订正", "bus", "逐项找出 not 排除的错误细节。"],
    ["english.sh8-appendix-separate-named-whole-station-and-module-from-art-title", "给英语设施专名核整体、部件和相邻作品题名", "0-175", "map", "~Sun Hall~ has a glass roof.", "~River Song~ is the statue outside.", "场馆全名", "Sun Hall", "旁边的作品", "River Song", "屋顶是场馆部件，雕像另有标题。"],
    ["english.sh8-heritage-preserve-what-an-art-show-offers-and-what-has-actually-been-given", "按英语展览说明核对出售范围和已发生的捐赠", "0-176", "field", "Only ~prints~ are for sale.", "The artist has donated ~two paintings~.", "可购买", "prints", "已捐赠", "two paintings", "范围词 only 和完成时信号分别限制陈述。"],
    ["english.she-eight-lower-distinct-art-example", "从英文艺术文化介绍区分类别名称与列举的实例", "0-177", "field", "Category: ~folk art~.", "Example: ~paper cutting~.", "类别", "folk art", "实例", "paper cutting", "上位类别和列举实例不能互换。"],
    ["english.she-eight-lower-distinct-art-medium", "按英语说明中的呈现手段区分影像、声音与岩画", "0-178", "field", "A ~recording~ lets us hear the wind.", "~Rock art~ shows old hunting scenes.", "声音", "recording", "图像", "rock art", "hear 和 shows 提示不同的呈现方式。"],
    ["english.she-eight-lower-distinct-chance-follow-up", "从英语发现日记区分偶然注意到的事与有意追查", "0-179", "day", "I ~noticed~ a strange mark by chance.", "I then ~searched~ for similar marks.", "偶然看到", "strange mark", "有意追查", "similar marks", "by chance 与主动搜寻区分两种行为。"],
    ["english.she54-eight-upper-distinct-shared-goal", "从英文主题图和任务说明辨认一群人成为团队的依据", "0-180", "club", "We have one ~shared goal~.", "Each member has ~a role~.", "共同方向", "shared goal", "成员分工", "a role", "站在一起不够，还要有共同任务和分工。"],
    ["english.short-written-forms-and-contractions-in-context", "根据语法和资料栏位还原英文简写", "0-181", "note", "~Mon.~ is the day.", "~Rm.~ 6 is the place.", "Mon.", "Monday", "Rm.", "Room", "根据日期栏和地点栏还原缩写。"],
    ["english.survey-usually-versus-always", "用一周记录核对英语问卷的频率词", "0-182", "day", "I read on ~all seven days~.", "I swim on ~two days~ each week.", "read", "every day", "swim", "twice a week", "频率对应同一周中的实际记录。"],
    ["english.use-a-cold-desert-example-to-separate-a-defining-feature-from-a-typical-one", "从英语说明文的冷沙漠例子区分共同特征和常见印象", "0-183", "nature", "Deserts get ~little rain~.", "Some deserts are ~cold~.", "共同特征", "little rain", "反例气温", "cold", "some 只给出部分情形，不能概括全部。"],
    ["english.yilin-eight-lower-practice-change-profile", "从英文公益人物报道分清实际改变与未来心愿", "0-184", "profile", "Ada ~opened a library~ last year.", "She ~hopes to add~ a reading room.", "实际改变", "a library", "未来心愿", "a reading room", "过去式和希望做某事的含义不同。"],
    ["english.yilin-eight-lower-practice-classic-source", "从英文典籍简介区分内容主题和后人整理", "0-185", "book", "The book describes ~farms~.", "Later editors ~added notes~.", "内容主题", "farms", "后来整理", "added notes", "区分作品内容与后人的编辑工作。"],
    ["english.yilin-eight-lower-practice-etiquette-voice", "在英语礼仪人物介绍中辨别作者观点和文中反例", "0-186", "book", "I believe ~silence can be polite~.", "But a ~greeting~ helps a newcomer.", "作者观点", "silence can help", "例外情形", "a greeting helps", "but 引出限制原有观点的情形。"],
    ["english.yilin-eight-lower-practice-resident-source", "从英语乡村报道中分辨居民引语和记者概述", "0-187", "field", "A resident said, “~I walk more~.”", "The reporter noted ~a wider trend~.", "居民说法", "I walk more", "记者概述", "a wider trend", "一人的直接引语和报道概述覆盖范围不同。"],
    ["english.yilin-eight-lower-practice-traveller-source", "从英文旅行家简介区分人物经历和著作记载", "0-188", "travel", "Li ~crossed the hills~ in May.", "Her book describes ~river towns~.", "人物经历", "crossed hills", "著作内容", "river towns", "传记事件和书中记述分别核对。"],
    ["english.yilin-eight-lower-practice-virtual-visit", "从英语对话里的补充说明判断是否亲自到访", "0-189", "chat", "I ~went to York~ last year.", "I only ~saw Bath on TV~.", "亲自到访", "York", "只在电视看到", "Bath", "only 对第二句作出限制。"],
    ["english.yilin-eight-lower-practice-volunteer-preparation", "按英语赛会报道辨认培训的对象和目的", "0-190", "game", "Training is for ~volunteers~.", "They learn to ~guide visitors~.", "培训对象", "volunteers", "培训目的", "guide visitors", "for 后的人和 learn to 后的任务不同。"],
    ["english.yilin-eight-lower-practice-writer-work", "从英语阅读短文找出尊重作者劳动的理由", "0-191", "book", "Writers spend ~time and effort~.", "We should ~credit them~.", "理由", "time and effort", "行动", "give credit", "找出建议背后说明作者劳动的句子。"],
    ["english.yilin-eight-upper-distinct-craft-process", "从英语传统工艺介绍区分历史、材料和成品效果", "0-192", "field", "The craft uses ~bamboo~.", "The finished basket feels ~light~.", "材料", "bamboo", "成品特点", "light", "从 uses 和 feels 分别找原料与效果。"],
    ["english.yilin-eight-upper-distinct-fraction-whole", "在英文生态说明中核对 make up 后的比例和整体", "0-193", "count", "Trees make up ~40%~ of the park.", "Water makes up ~20%~ of the park.", "trees", "40%", "water", "20%", "make up 后的百分数都以整个公园为基准。"],
    ["english.yilin-eight-upper-distinct-language-strategy", "从英文语言学习人物短文提取学习方法与使用场合", "0-194", "profile", "I learn by ~reading aloud~.", "I use English ~at work~.", "学习方法", "reading aloud", "使用场合", "at work", "by 后说明方法，at 后说明场合。"],
    ["english.yilin-eight-upper-distinct-listening-friend", "从英文朋友介绍中找出倾听和保守秘密的证据", "0-195", "profile", "She ~listens~ when I am upset.", "She ~never tells~ my secrets.", "倾听", "listens", "保密", "never tells", "具体行为支持不同的朋友品质。"],
    ["english.yilin-eight-upper-distinct-nature-film", "核对英语自然纪录片简介中拍摄地点和环境主题", "0-196", "field", "We filmed along a ~river~.", "Our topic was ~plastic waste~.", "拍摄地点", "river", "环境主题", "plastic waste", "介词短语给出地点，topic 限定讨论内容。"],
    ["english.yilin-eight-upper-distinct-portrait-structure", "按英文好友短文的段落功能选择开头、事例和结尾", "0-197", "profile", "~My best friend~ is Ali.", "~For example~, he shares his lunch.", "开篇介绍", "Ali", "事例", "shares lunch", "人物介绍之后的具体行动用作支撑。"],
    ["english.yilin-eight-upper-distinct-reserve-purpose", "从英语湿地保护区介绍区分位置、物种和管理目的", "0-198", "nature", "The wetland is ~west of town~.", "It protects ~waterbirds~.", "位置", "west of town", "保护对象", "waterbirds", "湿地的地点和管理目标分开记录。"],
    ["english.yilin-eight-upper-distinct-reserve-report", "从英文保护区简介中核实建立时间和保护对象", "0-199", "nature", "The reserve opened ~in 2006~.", "It protects ~wild deer~.", "建立年份", "2006", "保护对象", "wild deer", "这是虚构保护区的说明卡。"],
    ["english.yilin-eight-upper-distinct-seasonal-coverage", "依据英语季节注释辨认覆盖物与被覆盖表面", "0-200", "nature", "Snow covered the ~roof~.", "Ice covered the ~lake~.", "snow 覆盖", "roof", "ice 覆盖", "lake", "covered 后的名词指被覆盖的表面。"],
    ["english.yilin-eight-upper-distinct-solar-term", "从英文节气资料区分传统名称和当地实测天气", "0-201", "calendar", "The term is called ~White Dew~.", "Here it was ~28°C~ at noon.", "节气名称", "White Dew", "实测温度", "28°C", "名称不能代替当地测量记录。"],
    ["english.yilin-eight-upper-distinct-trait-table", "对照英文人物资料表分清外貌、性格与两人共有的特点", "0-202", "profile", "Both are ~tall~.", "Only Jo is ~shy~.", "共同外貌", "tall", "Jo 的性格", "shy", "both 和 only 限定不同人物范围。"],
    ["english.yilin-eight-upper-distinct-weather-core", "在英文四季片段中找出主语、动词和后续成分", "0-203", "nature", "~Leaves~ turn yellow.", "Snow ~covers~ the hill.", "前句主语", "leaves", "后句动词", "covers", "逐句找动作或变化及其主体。"],
    ["english.adjunct-clause-versus-embedded-content-edit-for-meaning", "在英语环保说明中区分补充情境的从句和补足内容的从句", "0-204", "book", "We reuse bags ~when we shop~.", "We know ~that it helps~.", "时间情境", "when we shop", "知道的内容", "that it helps", "when 引出情境，that 引出 know 的宾语从句。"],
    ["english.distinguish-signal-stopped-from-object-orbit-ended-in-an-english-record", "从英文时间记录分清信号中止和物体任务结束", "0-205", "clock", "The signal stopped at ~8:10~.", "The mission ended at ~8:40~.", "信号停止", "8:10", "任务结束", "8:40", "同一物体的两个节点相差三十分钟。"],
    ["english.fl54-nine-correct-a-claim-about-a-school-programme", "核对英文报道中活动的参加范围和目的", "0-206", "field", "~All Grade 7 pupils~ joined.", "Their aim was to ~clean the park~.", "参加范围", "Grade 7", "目的", "clean the park", "all 的范围由后面的群体名限制。"],
    ["english.fltrp-nine-upper-distinct-archaeology-opening", "从英文考古演讲开场核对讲者身份与遗址位置", "0-207", "field", "I am an ~archaeologist~.", "The site is ~near a lake~.", "讲者身份", "archaeologist", "遗址位置", "near a lake", "先判断问题问人还是问地点。"],
    ["english.fltrp-nine-upper-distinct-gift-worth", "在英文故事评论中分辨物品用途与人物心意的价值", "0-208", "story", "The old cup ~holds my pens~.", "It reminds me of ~Dad's care~.", "物品用途", "holds pens", "心意", "Dad's care", "实用功能和情感价值可以并存。"],
    ["english.fltrp-nine-upper-distinct-plastic-fate", "从英文塑料去向说明区分眼前消失与长期存在", "0-209", "nature", "The bag ~left our sight~.", "Plastic can ~remain for years~.", "眼前变化", "out of sight", "长期情况", "may remain", "看不见与不存在是不同判断。"],
    ["english.fltrp-nine-upper-distinct-plot-echo", "在英文故事结构图中核对首尾呼应的物件与声音", "0-210", "story", "The tale begins with ~a bell~.", "It ends with the same ~ring~.", "开头物件", "a bell", "结尾声音", "ring", "same 让结尾声音和开头物件相互呼应。"],
    ["english.fltrp-nine-upper-distinct-research-persistence", "在英语科研人物报道中分辨失败次数与后来取得的进展", "0-211", "count", "~Six attempts~ failed.", "Then the team ~found a pattern~.", "失败次数", "six", "后来进展", "found a pattern", "找到规律不能写成所有研究已经完成。"],
    ["english.fltrp-wusi-nine-distinct-animal-distance", "从英文动物说明中辨认信息传递者、内容和接收者", "0-212", "animal", "~A bird~ gave an alarm call.", "~The flock~ heard it.", "发送者", "one bird", "接收者", "the flock", "it 指报警声，传递两端各有主体。"],
    ["english.fltrp-wusi-nine-distinct-perfection-claim", "从英文建议短文辨认做好事情与必须完美之间的差别", "0-213", "advice", "Try to ~do your best~.", "You ~need not be perfect~.", "正面建议", "do your best", "无需做到", "be perfect", "need not 表示没有这种必要。"],
    ["english.fltrp-wusi-nine-distinct-plan-change", "在英语工程故事中区分提出方案与改变结果的动词短语", "0-214", "field", "Sam ~came up with~ a plan.", "The team ~turned things around~.", "提出方案", "came up with", "扭转局面", "turned around", "短语动词要按完整语境理解。"],
    ["english.fltrp-wusi-nine-distinct-sports-voice", "把英文运动员报道中的个人梦想和灵感来源分开", "0-215", "game", "I dream of ~running a marathon~.", "My ~coach~ inspired me.", "个人梦想", "run a marathon", "灵感来源", "coach", "目标和激励来源分别提取。"],
    ["english.lujiao-pep-wusi-nine-whole-distinct-comparison", "依据英语绘画评论文字稿区分通常做法与绝对断言", "0-216", "field", "The artist ~usually~ uses ink.", "She ~sometimes~ adds colour.", "使用墨水", "usually", "加入颜色", "sometimes", "通常与偶尔都不能改成毫无例外。"],
    ["english.lujiao-pep-wusi-nine-whole-distinct-genre", "从英语曲风介绍提取偏好所指的音乐特点", "0-217", "music", "I like the ~gentle beat~.", "My brother loves the ~clear voices~.", "I", "gentle beat", "my brother", "clear voices", "只按人物说出的音乐特点归类。"],
    ["english.lujiao-pep-wusi-nine-whole-distinct-landmarks", "从英文导游文字稿中找出建筑名称和命名原因", "0-218", "travel", "This is the ~Moon Hall~.", "Its ~round roof~ gave it that name.", "建筑名称", "Moon Hall", "命名依据", "round roof", "that name 要回指上一句中的建筑名称。"],
    ["english.lujiao-pep-wusi-nine-whole-distinct-news", "从英语新闻文字稿里区分任务进展和下一步计划", "0-219", "field", "We ~finished the map~ yesterday.", "We ~plan to check~ it tomorrow.", "已经完成", "map", "下一步", "check it", "明确区分完成动作与计划中的动作。"],
    ["english.lujiao-pep-wusi-nine-whole-distinct-pollution", "从英文记录区分污染来源、进入途径和受影响环境", "0-220", "nature", "Waste comes from the ~street~.", "It enters the river through ~drains~.", "来源", "street", "进入途径", "drains", "河流是接收环境，through 引出途径。"],
    ["english.lujiao-pep-wusi-nine-whole-distinct-requests", "从英语演出筹备文字稿里提取同学提出的曲目要求", "0-221", "music", "Jo wants ~a short piece~.", "Lee asks for ~a lively one~.", "Jo 的要求", "short", "Lee 的要求", "lively", "one 代替前文提到的曲目。"],
    ["english.merge-space-records-that-name-the-same-object-two-ways", "按英文全称和别名辨认同一航天对象", "0-222", "lab", "The craft is called ~Blue Star~.", "The crew call it ~Blue~ for short.", "全称", "Blue Star", "简称", "Blue", "for short 提示两个名字指同一示例对象。"],
    ["english.pep-nine-upper-distinct-design-analogy", "在英文少年发明故事中辨认灵感与解决办法的对应", "0-223", "story", "A bird's ~wings~ gave me the idea.", "I designed a ~folding fan~.", "灵感来源", "wings", "解决方案", "folding fan", "启发来自观察，作品体现设计结果。"],
    ["english.pep-nine-upper-distinct-sports-shared-venue", "读英文赛事介绍辨别同一场地与同一时间", "0-224", "game", "Both races use ~the park~.", "They start at ~different times~.", "场地", "same place", "时间", "different times", "共用场地不能推出同时开赛。"],
    ["english.read-english-compound-names-alongside-chemical-formulas", "在英文资料中把化合物名称与化学式对齐", "0-225", "lab", "Water is ~H₂O~.", "Carbon dioxide is ~CO₂~.", "water", "H₂O", "carbon dioxide", "CO₂", "物质名称和化学式要在同一行对应。"],
    ["english.sh9-better-me-distinguish-an-advice-column-s-start-from-its-later-service-formats", "用英语资料区分建议栏目创办和后续服务变化", "0-226", "calendar", "We ~started a column~ in 2016.", "We ~added a helpline~ in 2019.", "2016", "a column", "2019", "a helpline", "创办和后续增加服务分别有时间标记。"],
    ["english.sh9-family-complete-a-story-map-with-the-conflict-and-the-action-that-resolved-it", "用英语故事图分清角色冲突与结局选择", "0-227", "story", "The two friends ~argued~.", "In the end they ~shared the prize~.", "矛盾", "argued", "结局", "shared the prize", "结局要依据最后实际作出的选择。"],
    ["english.sh9-ideas-link-a-natural-image-to-a-philosophical-idea-in-english", "从英文文化阅读把自然意象和所说明的观念对应起来", "0-228", "book", "The ~tree~ stands for family roots.", "The ~river~ suggests change.", "family roots", "tree", "change", "river", "这两个意象的意义以例文解释为限。"],
    ["english.sh9-leisure-use-a-video-workflow-to-find-a-missing-prerequisite-and-the-right-stage-for-a-revision", "按英文信息图区分计划、拍摄、编辑和分享前核对", "0-229", "club", "Plan the shots ~before filming~.", "Check the edit ~before sharing~.", "拍摄前", "plan the shots", "分享前", "check the edit", "两个 before 指向不同的后续动作。"],
    ["english.sh9-twain-plan-a-story-review-with-introduction-plot-and-reader-comment-in-their-own-places", "在英语故事评论计划中分开作品介绍、情节与读者判断", "0-230", "book", "Two friends ~cross a desert~.", "I think the ending is ~moving~.", "情节", "cross a desert", "读者判断", "moving", "I think 标明个人判断。"],
    ["english.shanghai-wusi-nine-upper-distinct-action", "按英文环保项目简介匹配行动、参与者和直接效果", "0-231", "field", "Pupils ~collected bottles~.", "The path was ~cleaner~ afterwards.", "学生行动", "collected bottles", "直接变化", "cleaner path", "观察变化不能延伸为长期结果。"],
    ["english.shanghai-wusi-nine-upper-distinct-landmarks", "依据英文介绍区分天然景观和人造地标", "0-232", "travel", "A ~river~ runs through the valley.", "A ~bridge~ crosses it.", "自然景观", "river", "人工地标", "bridge", "it 指河流，桥跨越这条河。"],
    ["english.she54-nine-lower-cause-replace", "把英语环保段落中的笼统说法换成能核对的原因", "0-233", "nature", "People say it is ~greener~.", "The town now uses ~less fuel~.", "笼统评价", "greener", "可核对指标", "fuel use", "要比较燃料用量，还需相同统计范围。"],
    ["english.she54-nine-lower-writer-profile", "把英文旅行作家的经历与著作放进人物介绍的对应部分", "0-234", "travel", "The writer ~travelled by train~.", "Her book describes ~coastal towns~.", "本人经历", "train journey", "著作记载", "coastal towns", "旅行经历与书中主题分别提取。"],
    ["english.yilin-nine-upper-distinct-attempt-and-response", "从英语求助记录中分开尝试、反应与新建议", "0-235", "advice", "I ~tried a reminder~. It failed.", "My friend suggests ~a checklist~.", "已尝试", "reminder", "新建议", "checklist", "先核对原尝试及反应，再看新的提议。"],
    ["english.yilin-nine-upper-distinct-teen-pressure-example", "从英语说明文的例子辨认同伴压力和个人选择", "0-236", "choice", "Others urged me to ~buy it~.", "I decided to ~save my money~.", "同伴压力", "buy it", "个人决定", "save money", "urge 与 decide 的主语不同。"]
  ].forEach(install);
  [
    ["english.beijing-three-lower-separate-weather-answers-and-advice", "区分英语天气问句后的实况回答和行动提醒", "14-0", "nature", "What's the ~weather~ like?", "~What should I take~ in this rain?", "实况", "It's raining.", "行动", "Take an umbrella.", "询问天气要描述实况，问怎么办才给行动建议。"],
    ["english.match-season-questions-to-conditions-or-actions", "按季节问句分清要回答天气状况还是人物行动", "14-1", "nature", "How's the ~weather~ in winter?", "What do you ~do~ in winter?", "冬天的天气", "It's cold.", "冬天的活动", "I go skating.", "in winter 相同，区分 weather 和 do。"],
    ["english.jieli5b-holiday-assign-the-visited-place-and-the-confirmed-food-to-the-same-travel-story", "从连续旅行问答分别提取去了哪里和实际尝了什么", "14-2", "map", "Where did you ~go~?", "What did you ~try~ there?", "去了哪里", "I went to Chengdu.", "尝过什么", "I tried hotpot.", "there 沿用前面的地点，第二问要补充当地吃过的食物。"],
    ["english.jieli6a-keep-the-holiday-and-traveller-together-in-a-survey", "把英语旅行问答记入对应节日和人物的调查行", "14-3", "calendar", "~Ava~, where were you at New Year?", "~Sam~, where were you at Easter?", "Ava 的记录", "New Year · Ava · Leeds", "Sam 的记录", "Easter · Sam · York", "问卷里的节日和被访者要保留在同一行。"],
    ["english.she54-seven-lower-distinct-past-clock", "按昨天的时刻用英文问答当时正在做什么", "14-4", "clock", "~What~ were you doing at eight?", "~When~ were you drawing?", "昨晚八点", "I was drawing.", "昨晚画画的时刻", "At eight last night.", "过去某时正在做什么用 was 或 were 加动词的 ing 形式。when 问时间。"],
    ["english.ljpep-eight-upper-distinct-interview-answer", "从英语专题问答的追问辨认答句应提供哪类资料", "14-5", "interview", "~How often~ do you train?", "~How long~ is each session?", "频率", "Twice a week.", "每次时长", "An hour.", "how often 问频率，how long 在此问持续时间。"],
    ["english.fltrp-nine-upper-distinct-stress-focus", "根据英语问句在书面回答中标出应突出的新信息", "14-6", "school", "~Who~ brought the book?", "~What~ did Jo bring?", "新信息是人", "JO brought it.", "新信息是物", "Jo brought the BOOK.", "这里用大写标记重读。关注问句中尚待补充的部分。"],
    ["english.starting-line-g2l-use-the-new-board-square-before-asking-about-a-game", "到新格后按那一格的动作图提问", "14-7", "game", "New square: ~swim~.", "New square: ~jump~.", "游泳格", "Can you swim?", "跳跃格", "Can you jump?", "走到新格后要按新图示换动词。"],
    ["english.answer-weather-for-the-current-scene", "根据眼前的天气回答英文提问", "14-8", "nature", "What's the ~weather~ like?", "What's the ~weather~ like now?", "早上窗外", "It's rainy.", "傍晚窗外", "It's snowy.", "问句相似，按当前窗外的画面描述天气。"],
    ["english.name-plural-animal-groups-in-an-english-exchange", "围绕一组动物用 What are they 和 They’re 交流", "14-9", "animal", "What are they? ~Quack~!", "What are they? ~Moo~!", "池塘边", "They're ducks.", "草地上", "They're cows.", "they 指多只动物，回答也用复数形式。"],
    ["english.pep-three-lower-distinct-expressions", "依据英文常用表达表区分问身份与借用物品的句子", "14-10", "school", "~Who~ is that?", "~May I~ use your pen?", "问身份", "That's my teacher.", "借物品", "Sure. Here you are.", "who 要回答身份，请求许可可以同意并递上物品。"],
    ["english.pep-three-lower-distinct-fair-role", "在英文集市角色扮演中用回答倒推提问目的", "14-11", "bag", "~Two yuan~, please.", "A ~red bag~, please.", "反推问价格", "How much is it?", "反推问需求", "What would you like?", "先看答语是钱数还是想要的商品。"],
    ["english.pep-three-upper-see-like", "把英语问句中的看见和喜欢分开回答", "14-12", "animal", "What can you ~see~?", "Which pet do you ~like~?", "眼前所见", "I see a dog.", "个人喜爱", "I like cats.", "喜欢的动物无需就在眼前。"],
    ["english.pep-three-upper-seen-liked", "区分英语颜色问答中眼前所见和个人所爱", "14-13", "bag", "What colour ~is~ the bag?", "What colour ~do you like~?", "包的颜色", "It's blue.", "偏好", "I like green.", "is 说明物品现有颜色，like 询问个人偏好。"],
    ["english.yilin3-find-a-farm-group-from-a-location-clue-before-naming-it", "先按英语处所线索定位，再从多组动物中认出问的是哪组", "14-14", "animal", "What do you see ~on the pond~?", "What do you see ~under the tree~?", "水面", "Two ducks.", "树下", "A dog.", "先确定所问位置，再匹配该处动物。"],
    ["english.yilin3-return-a-fruit-question-to-the-current-partner", "用 What about you 把原问题交回给当前同伴", "14-15", "cafe", "I like pears. ~What about you~?", "I have two. ~What about you~?", "喜好", "I like apples.", "数量", "I have three.", "省略问句要接回当前话题。"],
    ["english.beijing-four-upper-ask-for-where-or-one", "用英语分清问哪里能找到和请求拿一件", "14-16", "bag", "~Where~ are the pens?", "Can I ~have one~?", "找东西", "In the box.", "请求拿一支", "Sure. Here you are.", "先找位置，再区分是否请求交给自己一件。"],
    ["english.jieli4-numbers-keep-the-subject-of-a-follow-up-age-question", "问完是谁或是什么后，把年龄追问接回同一个对象", "14-17", "profile", "How old is ~your sister~?", "How old is ~your dog~?", "刚介绍妹妹", "She's six.", "刚介绍小狗", "It's two.", "追问年龄时，代词要和刚才介绍的对象相符。"],
    ["english.jieli4-reference-select-a-book-expression-by-its-purpose-in-a-new-situation", "从表达汇总按交际目的挑能达成任务的问句或答句", "14-18", "map", "~Ask the way~ to the park.", "~Give directions~ to the park.", "问路", "How can I get there?", "指路", "Turn left here.", "说话人是问路者还是指路者，决定句子的作用。"],
    ["english.jieli4-school-ask-a-room-location-and-confirm-the-room-at-the-door", "分清询问在哪一层和确认眼前是哪间教室", "14-19", "school", "~Which floor~ is the lab on?", "~Is this~ the lab?", "先找楼层", "The second floor.", "站在门口确认", "Yes, it is.", "which floor 需要楼层，Is this 用来确认眼前这间。"],
    ["english.pep-four-upper-original-call-city", "把天气通话里的答语归回刚问的城市", "14-20", "nature", "~Sanya~ here. How's Harbin?", "~Harbin~ here. How's Sanya?", "三亚打来电话", "It's cold here in Harbin.", "哈尔滨打来电话", "It's warm here in Sanya.", "先确认问句要了解哪座城市，接电话的人在当地回答。"],
    ["english.pep-four-upper-original-helper-pronoun", "按家务问句中的人称选 can 的简答", "14-21", "home", "Can ~you~ sweep the floor?", "Can ~he~ sweep the floor?", "询问本人", "Yes, I can.", "询问另一人", "Yes, he can.", "第一问中的 you 指答话人，作答时换成 I。"],
    ["english.pep-four-upper-original-whose-number", "依据衣物数量选择 Whose 问句和简答", "14-22", "bag", "Whose ~coat is~ this?", "Whose ~shoes are~ these?", "一件外套", "It's Jo's.", "一双鞋", "They're Jo's.", "shoes 用复数，即使物主仍然只有一人。"],
    ["english.pep4-farm-interview-ask-for-count-of-a-named-animal", "听到动物名称后追问这一类有多少", "14-23", "animal", "We keep ~ducks~.", "We keep ~hens~.", "追问鸭子", "How many ducks?", "追问母鸡", "How many hens?", "how many 后面用刚提到的可数名词复数。"],
    ["english.pep4-reading-farm-follow-a-question-back-to-what-this-refers-to", "读连续问句时查清 this 和 your food 各指什么", "14-24", "cafe", "What's ~this~? Look at my plate.", "What's ~your food~ today?", "指向我的盘子", "That's your pie.", "问你自己吃的", "My lunch is rice.", "指示词和物主词的参照不同。"],
    ["english.ask-and-report-a-stated-symptom-in-a-role-play", "在英语就诊角色扮演中询问并记录明确说出的不适", "14-25", "chat", "What ~hurts~?", "~When~ did it start?", "记录对方原话", "My arm hurts.", "记录时间", "This morning.", "只记对方说出的感受和时间，不据此推断病因。"],
    ["english.beijing-five-lower-ask-about-fame-before-personal-travel-experience", "在英语旅行通话中接问景点特色和亲身经历", "14-26", "map", "What's it ~famous for~?", "~Did you visit~ the lake?", "景点特色", "Its blue lake.", "亲身经历", "Yes, I went there on Friday.", "地方特点和说话人的经历分开回答。"],
    ["english.beijing-five-lower-ask-for-a-job-description-after-hearing-its-name", "已知职业名后用英语追问具体做什么", "14-27", "interview", "What's her ~job~?", "What does she ~do at work~?", "职业名称", "She's a baker.", "工作内容", "She makes bread.", "听到职业名称后，可以继续追问日常工作内容。"],
    ["english.distinguish-what-someone-is-like-from-what-they-like", "从问句结构区分“人怎么样”和“喜欢什么”", "14-28", "profile", "~What's~ he ~like~?", "What ~does~ he ~like~?", "人物特点", "He's kind.", "爱好", "He likes swimming.", "be like 问特点，does 加 like 问喜好。"],
    ["english.jieli5a-life-carry-the-question-about-current-action-to-a-new-family-group", "电话追问换一组人物时保留“此刻在做什么”", "14-29", "home", "What's ~Dad~ doing now?", "What are ~Ben and Jo~ doing?", "父亲", "He's cooking.", "孩子们", "They're reading.", "切换人物后，仍在问此刻正在进行的动作。"],
    ["english.jieli5a-weekend-answer-a-confirmation-while-adding-one-separate-habit", "先就来问作答，再另加不同活动作补充", "14-30", "game", "Do you ~run~ on Fridays?", "Do you ~swim~ on Fridays?", "先答跑步", "Yes. I also swim.", "先答游泳", "Yes. I also run.", "先回答问题，also 后面再另加一项。"],
    ["english.jieli5b-plans-ask-for-a-missing-destination-on-an-action-card", "目的地尚未填写时继续问哪里", "14-31", "map", "Destination ~blank~.", "Destination: park. Time ~blank~.", "缺目的地", "Where are you going?", "缺时间", "When are you going?", "按活动卡中的空格选疑问词。"],
    ["english.pep5b11-chores-p8", "从活动清单拼出完整的周末问答", "14-32", "home", "What do you do on ~Saturdays~?", "What do you do on ~Sundays~?", "周六洗衣", "I wash clothes.", "周日扫地", "I sweep the floor.", "把星期和家务清单上的动作对应好。"],
    ["english.pep5b11-dialog-p80", "从常用表达切换归属问答和行为提醒", "14-33", "bag", "~Whose~ ball is it?", "~Don't~ play here.", "说明物主", "It's mine.", "接受提醒", "OK, I'll stop.", "归属问句需要物主，行为提醒需要恰当回应。"],
    ["english.pep5b11-now-p56", "从动物群体的动作判断复数问句的回答", "14-34", "animal", "What are the birds doing ~up there~?", "What are the fish doing ~in the lake~?", "空中的鸟", "They're flying.", "水里的鱼", "They're swimming.", "they 指一群动物，动作应和观察到的场景相符。"],
    ["english.pep5b11-rhythm-p71", "从生日和动物主题区分问答所需信息", "14-35", "calendar", "When's your ~birthday~?", "What's your favourite ~animal~?", "生日", "In May.", "动物", "The panda.", "先区分所问类别，再选答语。"],
    ["english.pep5b11-weather-p14", "从当天的天气过渡到季节话题", "14-36", "nature", "How is it ~today~?", "Which ~season~ do you like?", "谈今天", "It's windy.", "转到季节", "I like spring.", "话题从眼前天气转到喜欢的季节。"],
    ["english.beijing-six-lower-identify-the-item-on-loan-while-another-is-missing", "分清英语寻物对话中在找的物品和临时要借的东西", "14-37", "bag", "What did you ~lose~?", "What can I ~lend~ you?", "在找铅笔盒", "My pencil case.", "临时借铅笔", "A pencil, please.", "丢失的整件物品与眼下需要借用的东西可以不同。"],
    ["english.fj6b-trip-p2", "追问寒假去了哪里", "14-38", "map", "I travelled last ~winter~.", "I went to ~Suzhou~.", "追问寒假地点", "Where did you go?", "已知地点", "What did you see there?", "已经给出地点时，可用 there 继续追问见闻。"],
    ["english.fltrp-wusi-six-upper-distinct-ask-have", "用英文拥有问句采访同伴并选择相符简答", "14-39", "bag", "~Do~ you have a kite?", "~Have~ you got a kite?", "用 do 问", "Yes, I do.", "用 have 问", "Yes, I have.", "简答要跟随问句的助动词。"],
    ["english.jieli6a-answer-about-a-pair-in-a-busy-picture", "从多人场景中找出英语问句点名的两个人", "14-40", "game", "What are ~Max and May~ doing?", "What are ~Ben and Liv~ doing?", "球场上的两人", "They're playing ball.", "看台上的两人", "They're watching.", "先锁定两个名字，再观察他们一起做的事。"],
    ["english.jieli6a-keep-owner-and-candle-count-apart", "读英语生日问答，分别确认过生日的人和蜡烛数量", "14-41", "day", "~Whose~ birthday is it?", "~How many~ candles are there?", "寿星", "It's Ana's.", "蜡烛", "Nine.", "whose 问归属，how many 问数量，不能拿数量代替人物。"],
    ["english.jieli6a-pair-revision-questions-with-the-required-answer-shape", "根据英语问句的助动词和所问信息选择答语", "14-42", "school", "~Did~ she read it?", "~What~ did she read?", "确认读过", "Yes, she did.", "补充读物", "A story about a whale.", "两问都有 did，但第二问仍需补充内容。"],
    ["english.jieli6a-switch-from-an-any-check-to-a-count", "在英语接力问答中，先确认有没有，再追问有多少", "14-43", "bag", "~Are there any~ pens?", "~How many~ pens are there?", "确认有无", "Yes, there are.", "再问数量", "Four.", "先确认有，再用 how many 要求具体数量。"],
    ["english.jieli6b-climate-p13", "从天气谈话定位讨论的城市", "14-44", "map", "It's wet ~in York~. Where?", "It's dry ~in Lima~. Where?", "雨天记录", "York.", "干燥记录", "Lima.", "这里说的是两地当天的天气。"],
    ["english.jieli6b-plan-p20", "从假期问答找出同行者", "14-45", "map", "~Who~ went with you?", "~Where~ did you go together?", "同行者", "My cousins.", "目的地", "To the coast.", "with you 提醒要找一起去的人。"],
    ["english.she54-six-upper-distinct-club-follow-up", "在英语社团咨询中按缺少的信息追问活动内容或名额", "14-46", "club", "Time: 4 pm. Activity ~unknown~.", "Film club. Places ~unknown~.", "问活动内容", "What do you do?", "问剩余名额", "Can I still join?", "按缺少的信息选择追问，不重复已知时间或内容。"],
    ["english.fltrp-seven-lower-reading-past-check", "从英语过去时问句和否定回答还原谁做了事", "14-47", "game", "Did ~Mo~ win? No, ~Lee~ did.", "Did ~Lee~ win? No, ~Mo~ did.", "第一轮", "Lee won.", "第二轮", "Mo won.", "No 否定刚问的人，did 代替前面已出现的 won。"],
    ["english.fltrp-wusi-seven-lower-distinct-question-topic", "按英文博客答复的第一句确定读者问的是哪一项", "14-48", "post", "I post ~every Friday~.", "I write ~to help new readers~.", "博客更新频率", "How often do you post?", "博客写作目的", "Why do you write?", "用答复的第一句反推读者问的是什么。"],
    ["english.pep-seven-lower-distinct-option-reply", "用英语选择问句中的备选项构成答语", "14-49", "cafe", "~Rice or bread~?", "~Water or juice~?", "主食", "Bread, please.", "饮料", "Water, please.", "回答直接落在问题给出的备选项内。"],
    ["english.pep-seven-lower-distinct-season-terms", "把小学英语天气和季节词放回不同问句", "14-50", "nature", "What's the ~weather~ like?", "What ~season~ is it?", "天气", "It's sunny.", "季节", "It's summer.", "晴朗是一种天气，夏季是一个季节。"],
    ["english.pep-seven-upper-distinct-room-contrast", "对照两间教室时辨认英语问句需要的回答", "14-51", "school", "~Which room~ is larger?", "~How much larger~ is it?", "教室名称", "Room B.", "面积相差多少", "Ten square metres.", "which 确定对象，how much 在这里要求给出差值。"],
    ["english.pep7-clubs-turn-a-missing-joining-detail-into-an-email-question", "在英语入社邮件中只追问已知资料没有回答的一项", "14-52", "club", "Fee: £2. Start time ~missing~.", "Starts at 4. Fee ~missing~.", "已知费用", "What time do we start?", "已知时间", "How much does it cost?", "入社邮件只追问资料中缺少的信息。"],
    ["english.yilin-seven-lower-distinct-home-type", "从英语住所问答分清房屋类型和最喜欢的房间", "14-53", "home", "What ~kind of home~ is it?", "Which ~room~ do you like best?", "住宅类型", "A flat.", "最喜欢的房间", "My bedroom.", "住宅类型和房间名称属于不同层次。"],
    ["english.yilin-seven-upper-distinct-be-short-answer", "核对英语 be 问句肯定简答的完整结尾", "14-54", "profile", "Is ~he~ the guide?", "Are ~they~ the guides?", "问一个人", "Yes, he is.", "问几个人", "Yes, they are.", "肯定简答句末的 be 动词不能和主语缩写在一起。"],
    ["english.yilin-seven-upper-distinct-possession-question", "区分英语问句里问物主、问人和问物品的表达", "14-55", "bag", "~Whose~ is this watch?", "~Who~ is that man?", "物主", "It's his.", "人物", "He's my uncle.", "Whose 追问物主，而 Who 要求辨认人。"],
    ["english.fltrp-eight-upper-distinct-guide-turns", "读英文展馆讲解稿时把参观者追问接到相应回答", "14-56", "field", "~When~ was it made?", "~Where~ was it found?", "年代", "Around 1800.", "出土地", "Near the river.", "展品讲解中把时间线索与地点线索分开。"],
    ["english.fltrp-eight-upper-distinct-perfect-third", "在英语完成时问句和简答中配准第三人称助动词", "14-57", "profile", "~Has~ she been there?", "~Have~ they been there?", "第三人称单数", "Yes, she has.", "复数", "Yes, they have.", "现在完成时简答保留 has 或 have，与主语一致。"],
    ["english.kepu8-learner-ask-for-purpose-after-a-method-is-described", "听懂或读懂建议后，用英语追问它解决什么问题", "14-58", "advice", "Try drawing a ~map~.", "It helps us ~find our way~.", "听到建议", "What will that help us do?", "说明目的后", "Which route should we draw?", "先追问方法能解决什么问题，再讨论如何实施。"]
  ].forEach(install);
  [
    ["english.starting-line-g2l-give-the-clock-answer-to-the-player-who-holds-that-role", "按游戏角色判断谁先问、谁看钟答", "3-0", "game", "~Ana~ asks for the time.", "~Bo~ checks the clock and answers.", "Ana", "asks", "Bo", "answers", "先看角色，再顺着问答往下读。"],
    ["english.family-shared-actions-from-two-sentences", "从两句家庭生活短文找人物和共同活动", "3-1", "home", "~Dad and I~ bake together.", "~Mum and Jo~ wash up.", "Dad and I", "bake", "Mum and Jo", "wash up", "并列主语共同执行后面的动作。"],
    ["english.pep-four-upper-original-community-help", "根据社区里的行动说明谁帮助了谁", "3-2", "profile", "~Joe~ helps Lin cross the street.", "~Lin~ thanks Joe.", "帮助者", "Joe", "接受帮助者", "Lin", "help 后接接受帮助的人。"],
    ["english.jieli5a-appendix-distinguish-work-from-writer-in-a-sign-and-a-sentence", "按字段区分工作和从事写作的人", "3-3", "work", "The ~writer~ is Lee.", "Her work is ~writing~ stories.", "人物名称", "writer", "工作内容", "writing", "writer 指人，writing 指活动。"],
    ["english.match-party-preparations-to-named-people-materials-and-time", "用英语按人物、材料和时点核对活动准备", "3-4", "club", "~Sam~ brings paper on Monday.", "~Jo~ brings glue on Friday.", "周一带纸", "Sam", "周五带胶水", "Jo", "材料与日期必须同时相符。"],
    ["english.sh54-six-respond-to-a-shared-proposal-or-request", "按英语提议和请求的行动人安排分工", "3-5", "chat", "Ann: ~I'll~ carry the books.", "Ann: Can ~you~ open the door, Bo?", "Ann", "carry books", "Bo", "open the door", "区分说话人自愿承担和向别人提出的请求。"],
    ["english.people-by-setting", "按人物与自己的关系整理英文人物表", "3-6", "home", "~Ray~ is my cousin.", "~Lee~ is my classmate.", "Ray", "cousin", "Lee", "classmate", "my 都以自述者为参照。"],
    ["english.sh8-space-edit-a-biography-same-job-title-by-matching-each-role-to-its-own-mission", "给英语人物稿的两次任务各配对应角色和成果", "3-7", "work", "~As a guide~, Jo led a tour.", "~As a writer~, Jo made a book.", "guide", "led a tour", "writer", "made a book", "同一人物在不同任务中可以承担不同角色。"],
    ["english.team-discussion-cut-ambiguity-by-checking-responsibility-and-deadlines", "用英语复核团队讨论中的责任人、交接时间和已确认事项", "3-8", "club", "~Leo~ will send the file at six.", "~May~ will check it at seven.", "六点发送", "Leo", "七点检查", "May", "时间和动作一起确认交接。"],
    ["english.beijing-three-upper-choose-a-home-task-by-who-benefits", "从英语家庭自述找出为谁做了哪件事", "3-9", "home", "I made tea for ~Mum~.", "I got a book for ~Dad~.", "Mum", "tea", "Dad", "a book", "for 后标明受益人。"],
    ["english.match-ready-for-to-the-next-activity", "根据 ready for 判断接下来准备做什么", "3-10", "profile", "Eva is ready for ~lunch~.", "Jay is ready for ~class~.", "Eva", "lunch", "Jay", "class", "ready for 后指出准备参加的活动。"],
    ["english.pep-three-lower-distinct-family-gift", "根据英文家庭场景辨认送礼人和收礼人", "3-11", "home", "~Kai~ made a scarf.", "It was for ~Nan~.", "送礼人", "Kai", "收礼人", "Nan", "it 指围巾，for 指向收礼人。"],
    ["english.pep-three-lower-distinct-family-love", "用英文动作短句表达对家人的关心", "3-12", "home", "I bring ~Mum~ some water.", "I read ~Dad~ a story.", "Mum", "water", "Dad", "a story", "同一个人做的两件事有不同接受者。"],
    ["english.pep-three-upper-plant-help", "从英语植物主题图找谁给谁提供了什么", "3-13", "nature", "~Trees~ give birds a home.", "~Birds~ carry seeds away.", "trees", "give shelter", "birds", "carry seeds", "交换主语后，动作方向也会变化。"],
    ["english.beijing-four-lower-check-who-is-doing-a-weekend-activity-with-whom", "借 with 给英语周末图补上一起活动的人", "3-14", "day", "I run with ~Max~.", "I paint with ~Tia~.", "run with", "Max", "paint with", "Tia", "with 后的人要连到对应活动。"],
    ["english.beijing-four-lower-keep-a-cheering-role-out-of-the-player-list", "从英语运动会对话分清参赛项目和助威分工", "3-15", "game", "~Jen~ runs in the race.", "~Lee~ cheers for her.", "Jen", "runs", "Lee", "cheers", "参赛和助威分别找动作动词。"],
    ["english.beijing-four-upper-ingredients-versus-steps", "用英语清单和顺序词分清需要什么与下一步做什么", "3-16", "bag", "First, we need ~cloth~.", "Next, ~fold it~ in half.", "需要的材料", "cloth", "下一步", "fold it", "it 指向前一句中的材料。"],
    ["english.describe-a-dream-job-by-action-and-reason", "区分现在的工作和英语表达中的职业愿望", "3-17", "work", "~Now~ I am a cook.", "I ~want to be~ a pilot.", "现职", "cook", "理想职业", "pilot", "want to be 后表示愿望。"],
    ["english.jieli4-home-pair-a-confirmed-room-with-a-reported-current-action", "把已确认的位置和人物此刻的动作配到同一人", "3-18", "home", "~In the hall~, Jo is dancing.", "~In the yard~, Sam is reading.", "Jo", "dancing inside", "Sam", "reading outside", "地点和动作需要同时核对。"],
    ["english.jieli4-vocab-read-kid-as-a-person-and-shower-as-a-washing-activity", "把 kid 的人物名称与 shower 的洗浴活动分开", "3-19", "home", "The ~kid~ is my brother.", "He is taking a ~shower~.", "人物词", "kid", "活动词组", "take a shower", "区分谁在做和正在做什么。"],
    ["english.luke4b-track-who-delays-which-request-when-roles-reverse", "在角色互换的两轮英语对话中判断谁让谁稍后再做什么", "3-20", "chat", "A: Ben, ~call me later~.", "B: Ana, ~write to me later~.", "Ben 要做", "call Ana", "Ana 要做", "write to Ben", "轮换说话人时，me 的指向也变了。"],
    ["english.match-worry-and-excitement-to-speakers", "从英文对话分清谁担心谁兴奋", "3-21", "chat", "Moe: I'm ~worried~.", "Sue: I'm ~excited~.", "Moe", "worried", "Sue", "excited", "两次 I 对应不同说话人。"],
    ["english.pep-four-lower-original-duty-name", "按人名核对值日任务和帮手", "3-22", "school", "~Joy~ cleans the board.", "~Tom~ helps her.", "主要值日人", "Joy", "帮手", "Tom", "her 指回 Joy。"],
    ["english.pep-four-upper-original-action-not-title", "区分英语看图回答中的职业名称和具体贡献", "3-23", "work", "Liu works as a ~driver~.", "She ~takes us to school~.", "职业", "driver", "具体贡献", "school rides", "职业名称和具体动作分开填。"],
    ["english.pep-four-upper-original-family-job", "区分英语家庭照片问答中的身份和职业", "3-24", "home", "That is my ~aunt~.", "She works as a ~pilot~.", "亲属关系", "aunt", "职业", "pilot", "两句指同一人物的不同身份。"],
    ["english.pep-four-upper-original-family-service-table", "把家庭志愿服务短文整理为人物、职业和行动", "3-25", "home", "Dad is a baker. He ~bakes for us~.", "Mum is a teacher. She ~reads to us~.", "Dad", "bakes", "Mum", "reads", "按给定服务行为作答，不能只猜职业。"],
    ["english.pep-four-upper-original-shared-load", "用 together 说明两人合做的一件家务", "3-26", "home", "Jo and I ~cook together~.", "Later I ~wash up alone~.", "共同完成", "cook", "独自完成", "wash up", "together 和 alone 是人数线索。"],
    ["english.pep4-family-keep-drawn-room-and-action-in-the-same-picture-caption", "分别看房间线索和人物动作再合成英文图注", "3-27", "home", "Mia is ~reading in bed~.", "Tim is ~cooking in the kitchen~.", "Mia", "reading", "Tim", "cooking", "地点帮助核实动作和人物。"],
    ["english.read-night-work-and-who-benefits", "从英语夜班故事说明谁提供了什么帮助", "3-28", "work", "At night ~Ed~ drives a bus.", "~Flo~ serves a hot meal.", "Ed", "transport", "Flo", "food", "根据具体动作判断所提供的帮助。"],
    ["english.volunteer-role-match-skill-and-time", "按服务需要、同伴本领和空闲时段做英语分工", "3-29", "club", "Jo can ~draw~ after school.", "Amy can ~sing~ at noon.", "放学后画画", "Jo", "中午唱歌", "Amy", "能做和有空两项都满足才合适。"],
    ["english.beijing-five-lower-track-who-suggested-and-who-tried-a-study-tip", "转述英语学习经验时分清谁建议和谁尝试", "3-30", "advice", "~Sam suggested~ reading aloud.", "~Ben tried~ it on Friday.", "建议人", "Sam", "尝试者", "Ben", "it 代替建议中的活动。"],
    ["english.jieli5a-festival-choose-cleaning-writing-or-making-from-the-action-object", "按人物和动作对象补出正确的进行时动词", "3-31", "school", "Ana is ~writing~ a note.", "Jo is ~drawing~ a map.", "Ana", "writing", "Jo", "drawing", "is 后保留动作的现在分词。"],
    ["english.jieli5a-jobs-distinguish-a-regular-job-from-what-someone-is-doing-now", "区分询问职业和询问眼前正在进行的动作", "3-32", "work", "What does Sue ~do~? A chef.", "What is she ~doing~? Reading.", "询问职业", "a chef", "眼前活动", "reading", "问句中 does 和 is doing 分别提示职业与动作。"],
    ["english.jieli5a-jobs-keep-an-occupation-and-its-given-duty-with-the-same-person", "把职业与明确给出的职责一起归给同一人", "3-33", "work", "A ~pilot~ flies the plane.", "A ~guide~ shows visitors around.", "pilot", "flies a plane", "guide", "shows people round", "看动作和对象是否同时匹配。"],
    ["english.jieli5a-life-answer-two-contrasting-questions-about-the-same-activity-card", "对同一人物的两种活动猜测分别给准确简答", "3-34", "chat", "Is Ben ~singing~? Yes, he is.", "Is Ben ~dancing~? No, he isn't.", "singing", "Yes, he is.", "dancing", "No, he isn't.", "同一人不代表两个猜测的回答相同。"],
    ["english.jieli5a-rev-distinguish-a-fast-start-from-the-actual-finish-in-a-fable", "读多格故事时分清谁开始快、谁最后到达", "3-35", "game", "~Rob~ took an early lead.", "~Max~ was the last to arrive.", "起初领先", "Rob", "最后抵达", "Max", "early 和 last 分别限定开头和结尾。"],
    ["english.jieli5a-rev2-correct-a-family-job-chart-with-the-given-person-and-duty", "核准人物与职责后只改错掉的职业字段", "3-36", "work", "~Ed~ makes bread at a bakery.", "~Kay~ draws pictures for books.", "Ed", "baker", "Kay", "illustrator", "工作内容是核对职业的依据。"],
    ["english.jieli5a-rev2-identify-a-seller-or-buyer-from-a-listed-street-action", "从纸面交易记录辨认谁在卖和谁想买", "3-37", "chat", "Mia: I want to ~sell~ my bike.", "Ana: I want to ~buy~ it.", "seller", "Mia", "buyer", "Ana", "buy 和 sell 对应交易两端。"],
    ["english.jieli5b-lex-record-ask-and-answer-by-speaker-and-the-direction-of-the-exchange", "按消息走向分别记录谁 asks、谁 answers", "3-38", "chat", "~Jim asks~, “Where is Tim?”", "~May answers~, “At the shop.”", "asks", "Jim", "answers", "May", "被问到的 Tim 不是这两句的说话人。"],
    ["english.jieli5b-plans-use-a-previous-turn-as-a-reason-without-reassigning-the-next-turn", "根据昨天的轮值说明今天是谁负责", "3-39", "day", "~Yesterday~, Ann was on duty.", "~Today~, Pat takes over.", "昨天", "Ann", "今天", "Pat", "take over 表示接手。"],
    ["english.jieli5b-review-resolve-who-sees-the-visitor-when-two-characters-are-named", "两位人物接连出现时根据动作辨认代词", "3-40", "profile", "~Dan~ led us. He held the map.", "~Kim~ waved. She had the flag.", "held the map", "Dan", "had the flag", "Kim", "结合上一句主语和后续动作核对指代。"],
    ["english.jieli5b-weekend-do-not-assign-an-activity-to-every-person-from-a-shared-weekend-title", "小组过周末的标题下仍分别归属每个人报告的活动", "3-41", "club", "Our weekend: ~Leo~ went camping.", "~Mia~ visited a farm.", "Leo", "camping", "Mia", "farm visit", "共同的标题不表示所有人都做了每件事。"],
    ["english.pep5b11-change-p68", "为运动会现场的两人配联合动作说明", "3-42", "game", "~Ken~ runs with the flag.", "~Jo~ runs beside him.", "持旗者", "Ken", "同行者", "Jo", "him 回指持旗人。"],
    ["english.pep5b11-mime-p53", "分清被观察的动物与正在模仿的人", "3-43", "animal", "A ~duck~ flapped its wings.", "~Ray~ copied the duck.", "观察对象", "duck", "模仿者", "Ray", "copy 后的对象是被模仿的一方。"],
    ["english.write-a-short-helping-poem-with-readable-action-and-rhyme", "用简短英语诗写清谁需要帮助及做了什么", "3-44", "story", "~Ted~ dropped his hat.", "~Dee~ picked it up for him.", "需要帮助", "Ted", "提供帮助", "Dee", "it 指帽子，him 指 Ted。"],
    ["english.yilin-5l-afternoon-jobs", "结合房间和时间读午后家务分工", "3-45", "home", "At two ~Lin~ sweeps the hall.", "At three ~Jo~ cleans the kitchen.", "2:00 · hall", "Lin", "3:00 · kitchen", "Jo", "时刻和房间都要与人物对应。"],
    ["english.yilin-5u-share-lunch", "辨别分享对话中谁给谁留了食物", "3-46", "chat", "~I saved~ a bun for Jo.", "She ~kept~ some milk for me.", "留给 Jo", "a bun", "留给我", "milk", "换说话者视角时核对 for 后的人。"],
    ["english.beijing-six-lower-keep-the-introducer-out-of-the-to-field", "给朋友的朋友写英语自我介绍时分清介绍人和收信人", "3-47", "note", "~Li~ gave me your address.", "Dear ~Kay~, let me introduce myself.", "介绍人", "Li", "收信人", "Kay", "称呼语指出信写给谁。"],
    ["english.beijing-six-lower-put-birth-year-and-occupation-in-the-right-lines", "用英语把人物卡上的出生年份和职业写成两句", "3-48", "profile", "Kim was ~born in 1985~.", "She works as a ~writer~.", "出生年份", "1985", "职业", "writer", "出生时间与现职用不同句式。"],
    ["english.beijing-six-upper-keep-the-travel-and-activity-columns-apart", "按人物分栏记录英文暑假介绍的去法和活动", "3-49", "travel", "~Bo~ went by train and swam.", "~Amy~ went by bus and climbed.", "Bo", "train · swim", "Amy", "bus · climb", "按姓名把交通和活动整理在同一栏。"],
    ["english.family-outing-roles", "核对家庭出游地点和各人任务", "3-50", "travel", "At camp, ~Ted~ put up the tent.", "~Jo~ took photos there.", "Ted", "tent", "Jo", "photos", "there 指同一地点，任务分别完成。"],
    ["english.fj6b-help-p12", "说清要帮谁补哪一科", "3-51", "school", "I help ~May~ with science.", "I help ~Max~ with art.", "May", "science", "Max", "art", "help 后是帮助对象，with 后给出学科。"],
    ["english.fj6b-job-p36", "从人物介绍分清职业和亲属关系", "3-52", "home", "My ~uncle~ is a cook.", "My ~aunt~ is a teacher.", "uncle", "cook", "aunt", "teacher", "按亲属找职业，也能反向核对。"],
    ["english.fj6b-job-p37", "识别询问职业的句式", "3-53", "work", "~What do you do~? I teach.", "~Where do you work~? At a school.", "What do you do?", "I teach.", "Where do you work?", "At a school.", "一个问职业，另一个问地点。"],
    ["english.fj6b-job-p42", "核对职业问答是否答到工作内容", "3-54", "work", "My ~job~ is to guide visitors.", "I ~work in~ a park.", "工作内容", "guide visitors", "地点", "a park", "问做什么时不能只答在哪里。"],
    ["english.fj6b-job-p77", "从单元词汇中分辨职业和行动", "3-55", "work", "She is a ~singer~.", "She ~sings~ at school.", "职业词", "singer", "动作词", "sings", "后缀和句中位置都能提供线索。"],
    ["english.fj6b-phone-p33", "转述电话中同学的分工", "3-56", "chat", "Kim: ~I'll call~ the team.", "Lee: ~I'll send~ the photos.", "Kim", "call", "Lee", "send photos", "同样的 I'll 指向各自的说话人。"],
    ["english.fj6b-thanks-p25", "从家庭场景找出惊喜的接受者", "3-57", "home", "We hid a gift for ~Gran~.", "~Dad~ found a box to wrap it.", "惊喜给谁", "Gran", "谁找盒子", "Dad", "区分帮忙准备和接受惊喜的人。"],
    ["english.fj6b-wish-p48", "从重复问答中提取职业名称", "3-58", "interview", "What does ~Amy~ do? A pilot.", "What does ~Joe~ do? A cook.", "Amy", "pilot", "Joe", "cook", "重复问句中主要看人名的变化。"],
    ["english.fltrp-wusi-six-lower-distinct-clothes-diary", "从英文街头日记对准人物服饰和当下动作", "3-59", "day", "The boy in ~red~ is running.", "The girl in ~blue~ is waving.", "red", "running", "blue", "waving", "颜色是人物线索，后面才是动作。"],
    ["english.jieli6a-compare-two-places-in-one-party-scene", "用同一时刻的英语画面说清谁在屋内准备、谁在屋外活动", "3-60", "home", "~Indoors~, Mia packs the food.", "~Outside~, Ben plays ball.", "Mia", "packs food", "Ben", "plays ball", "两人同时行动，地点不同。"],
    ["english.jieli6a-distinguish-career-day-placement-from-a-dream-job", "分清英语职业体验的临时地点和未来愿望", "3-61", "work", "~Today~ I am at a farm.", "I ~hope to become~ a vet.", "临时地点", "farm", "未来职业", "vet", "体验的地点不能直接代替职业愿望。"],
    ["english.jieli6a-match-a-volunteer-shift-to-an-english-offer", "根据志愿服务卡说清能在哪一班做什么", "3-62", "club", "~Early shift~: sort the books.", "~Late shift~: guide visitors.", "早班", "sort books", "晚班", "guide visitors", "任务需要和可参加的时段同时匹配。"],
    ["english.jieli6a-read-the-workplace-and-the-duty-as-separate-answers", "从英语职业日访谈分别提取工作地点和所做的事", "3-63", "interview", "I work at a ~museum~.", "I ~design displays~.", "工作地点", "museum", "工作内容", "design displays", "地点和职责应分别提取。"],
    ["english.job-initial-clue", "用首字母和工作内容核对英文职业名", "3-64", "work", "~B~: I make bread.", "~P~: I fly a plane.", "B", "baker", "P", "pilot", "首字母和工作内容需要一致。"],
    ["english.match-offers-and-wants-in-a-barter-dialogue", "用英语核对交换双方能提供和想得到的物品", "3-65", "chat", "I can ~offer~ a toy car.", "I would ~like~ a kite.", "可提供", "toy car", "想得到", "kite", "offer 和 would like 给出交换方向。"],
    ["english.pep-six-upper-original-event-roles", "区分参赛者、志愿者和观众做的事", "3-66", "game", "~Runners~ wear numbers.", "~Fans~ cheer from the seats.", "runners", "wear numbers", "fans", "cheer", "把现场角色和明确动作配对。"],
    ["english.she54-six-lower-distinct-host-update", "用英语将来问答订正活动分工表", "3-67", "club", "Who ~will speak~? Jo will.", "Who ~will film~? Lee will.", "Jo", "speak", "Lee", "film", "简答中的 will 后省略了问句的动作。"],
    ["english.she54-six-lower-distinct-person-evidence", "在英文人物图片和资料卡之间核实身份与贡献", "3-68", "profile", "~Dee~ designed the hall.", "~Dan~ painted the walls.", "Dee", "designer", "Dan", "painter", "根据明确贡献复核身份。"],
    ["english.she54-six-lower-distinct-weather-photo", "在英文天气图注中区分天气现象与人物行动", "3-69", "day", "It was ~raining~ hard.", "Kim ~opened an umbrella~.", "天气", "rain", "人物行动", "umbrella", "天气现象和人的反应分别说明。"],
    ["english.she54-six-upper-distinct-photo-speaker", "根据英文家庭合照问答判断人物身份和拍照人", "3-70", "home", "This is my ~brother~ Jay.", "~Mum~ took the photo.", "照片人物", "Jay", "拍摄人", "Mum", "出现在照片里的人和按快门的人可以不同。"],
    ["english.team-work-handoff-after-verification", "用英语记录工作已完成的部分和下一位同伴要接手的任务", "3-71", "club", "~I finished~ the sketch.", "~May will~ add colour.", "已完成", "sketch", "待接手", "colour", "时态和人名分别核实。"],
    ["english.use-the-byline-and-my-or-our-to-identify-the-writers-relationship", "用英语校报署名和称谓判断作者与报道人物的关系", "3-72", "school", "By ~Lee~, a pupil in Class 2.", "My teacher, ~Ms Yu~, led the walk.", "作者", "Lee", "报道人物", "Ms Yu", "署名给出作者，my teacher 交代二人关系。"],
    ["english.yilin-6u-next-run", "听清上次捡跑的收获和下次的分工", "3-73", "club", "Last time we ~collected ten cans~.", "Next time ~I will count~ them.", "上回收获", "ten cans", "下回分工", "count cans", "last 和 next 对应不同活动记录。"],
    ["english.yilin-6u-walk-home", "区分街道清扫和陪伴回家的两种帮助", "3-74", "profile", "~Jo~ cleaned the street.", "~Max~ walked Gran home.", "Jo", "cleaning", "Max", "walking with Gran", "walk someone home 指陪人回家。"],
    ["english.animal-interaction-map-each-direction-of-evidence", "在英语动物观察材料中分别写清两个方向上的行动与结果", "3-75", "animal", "Bees get ~nectar~ from flowers.", "Flowers get ~pollen~ from bees.", "bees get", "nectar", "flowers get", "pollen", "get 和 from 之间的对象表示得到的东西。"],
    ["english.distinguish-field-for-english-names-places-and-titles", "在双语索引中区分人物、地点、活动和作品题名", "3-76", "book", "~Kim~ is the author.", "~Lake Walk~ is the book.", "作者", "Kim", "作品", "Lake Walk", "专名需要结合所在栏目判断类别。"],
    ["english.fltrp-seven-lower-distinct-shared-goal", "用英语团队成员的原话解释共同目标和协作", "3-77", "club", "Our ~goal~ is a class play.", "We'll ~share~ the acting and writing.", "共同目标", "class play", "协作方式", "share tasks", "目标与怎样分工分开说明。"],
    ["english.fltrp-seven-lower-distinct-take-over", "根据英语活动交接情境判断 take over 后谁负责", "3-78", "club", "~Sam~ is on duty until noon.", "~Mia~ takes over at noon.", "午前", "Sam", "中午接手", "Mia", "until 标明交接前的时间界限。"],
    ["english.fltrp-seven-upper-distinct-animal-help", "在英语动物单元总结中分清帮助的方向", "3-79", "animal", "The dog ~guides~ its owner.", "The owner ~feeds~ the dog.", "dog", "guides", "owner", "feeds", "同一对伙伴互换行动方向。"],
    ["english.fltrp-seven-upper-distinct-hobby-clue", "依据英文人物活动线索辨认爱好而非职业", "3-80", "profile", "I ~work as~ a cook.", "I paint ~for fun~.", "职业", "cook", "爱好", "painting", "for fun 提示休闲爱好。"],
    ["english.fltrp-seven-upper-distinct-music-team", "用英文合作故事说明不同爱好怎样变成共同表演", "3-81", "club", "Jo loves music. She ~sang~.", "Lee likes drama. He ~acted~.", "Jo", "sang", "Lee", "acted", "各自的爱好支持不同的演出分工。"],
    ["english.fltrp-seven-upper-distinct-support-balance", "分清英语家书里孩子要做的事和家长给的支持", "3-82", "home", "I will ~practise~ every day.", "Dad will ~listen and help~.", "孩子", "practise", "爸爸", "listen", "核对家书里谁负责练习，谁提供支持。"],
    ["english.fltrp-seven-upper-distinct-tribute-voice", "在英语访谈文字稿中区分主持人介绍与受访者追忆", "3-83", "interview", "Host: ~Meet our guest~, Lin.", "Lin: ~I remember~ my first race.", "主持人", "introduces Lin", "受访者", "recalls a race", "开场介绍和个人回忆有不同的说话人。"],
    ["english.fltrp-wusi-seven-lower-distinct-hero-interview", "从英语采访文字分清英雄事例和受访者的评价", "3-84", "interview", "She ~shared her food~.", "I think she was ~generous~.", "行动", "shared food", "评价", "generous", "评价可由具体行为支撑。"],
    ["english.fltrp-wusi-seven-lower-distinct-service-audience", "从英语人物报道核对宣讲者、听众与活动内容", "3-85", "school", "~Jo~ spoke about the river.", "~Pupils~ listened and asked questions.", "宣讲人", "Jo", "听众", "pupils", "说话与听讲体现不同角色。"],
    ["english.fltrp-wusi-seven-lower-distinct-space-roles", "用英语把航天项目的名称、任务与观测对象对应起来", "3-86", "lab", "~Moon Eye~ maps craters.", "~Sun Eye~ tracks sunspots.", "Moon Eye", "craters", "Sun Eye", "sunspots", "对照这两项虚构观测任务中的项目名和对象。"],
    ["english.fltrp-wusi-seven-upper-distinct-biography-order", "选择英文人物小传中概述身份与叙述成就的材料", "3-87", "profile", "She was ~an engineer~.", "She designed ~a new bridge~.", "身份", "engineer", "成就", "new bridge", "人物身份与其所做的贡献分别登记。"],
    ["english.fltrp-wusi-seven-upper-distinct-life-stages", "从英文传记中的阶段词还原人物求学与职业经历", "3-88", "profile", "As a student, Jo studied ~art~.", "Later she designed ~books~.", "学习阶段", "art", "工作阶段", "book design", "按时间标记追溯经历。"],
    ["english.sflep-seven-upper-separate-a-school-vlog-outline-from-a-task-list", "给英语校园短片区分内容提纲和成员分工", "3-89", "club", "Our film is about ~campus trees~.", "~Max~ will be the camera operator.", "短片主题", "campus trees", "摄影成员", "Max", "内容提纲回答拍什么，分工回答谁来拍。"],
    ["english.she54-seven-lower-distinct-tree-scene", "从英文树木主题图分清环境、人物和动作", "3-90", "nature", "~Leo~ watered the tree by the gate.", "~Sue~ drew the tree by the pond.", "gate", "Leo watered", "pond", "Sue drew", "把环境线索同人物动作组合。"],
    ["english.she54-seven-upper-distinct-jobs-mentioned", "核对英文歌曲文字稿里实际提到的职业", "3-91", "music", "In our class verse, ~Dad~ is a chef.", "~Mum~ is a pilot in the next line.", "Dad", "chef", "Mum", "pilot", "只提取文字说明明确提到的职业。"],
    ["english.yilin-seven-lower-distinct-cut-words", "按英文工艺术语区分工具与成品", "3-92", "bag", "A ~brush~ is used to paint.", "The finished work is a ~fan~.", "工具", "brush", "成品", "fan", "工具用于制作，成品是制作结果。"],
    ["english.yilin-seven-lower-distinct-neighbour-profile", "从英语邻里介绍对齐人物、职业与工作地点", "3-93", "work", "Jo is a cook at the ~hotel~.", "May is a guide at the ~museum~.", "Jo · cook", "hotel", "May · guide", "museum", "从同一句取人物、职业和工作地点。"],
    ["english.yilin-seven-lower-distinct-volunteer-map", "按英语社区服务图核对志愿者、服务对象和任务", "3-94", "profile", "~Tao~ reads books to children.", "~Lan~ carries bags for visitors.", "Tao", "helps children", "Lan", "helps visitors", "受益者分别在 to 和 for 后。"],
    ["english.yilin-seven-upper-distinct-chore-benefit", "在英语值日短文中关联具体分工与学到的本领", "3-95", "school", "I ~sorted the books~ on duty.", "I learnt to ~use the index~.", "值日任务", "sort books", "学会的本领", "use the index", "learnt to 引出学习收获。"],
    ["english.yilin-seven-upper-distinct-hobby-correction", "按英文爱好材料改正人物与周末活动的错配", "3-96", "day", "On Saturdays ~Li~ draws.", "On Sundays ~Jo~ swims.", "Li", "drawing", "Jo", "swimming", "订正错配时保留人物对应的周末活动。"],
    ["english.distinguish-reading-the-book-from-watching-its-film-in-a-conversation", "从英语对话核对谁读过原著、谁看过改编", "3-97", "chat", "Ada: I ~read the book~.", "Ray: I ~saw the film~.", "Ada", "book", "Ray", "film", "两人接触的作品版本不同。"],
    ["english.fltrp-eight-lower-distinct-evidence-comment", "从英语助人故事中挑选能支持人物评价的行动", "3-98", "story", "~Jo~ shared her last pencil.", "~Ted~ waited quietly for an hour.", "generous", "Jo", "patient", "Ted", "行为支持一次情境中的评价。"],
    ["english.fltrp-eight-lower-distinct-future-reason", "按英语职业写作提纲分清岗位职责和出现原因", "3-99", "work", "The job is to ~guide visitors~.", "It began because ~visits grew~.", "职责", "guide visitors", "设岗原因", "more visits", "because 后解释岗位出现的原因。"],
    ["english.fltrp-eight-lower-distinct-job-guest", "按英语职业采访的嘉宾卡区分职责和工作感受", "3-100", "interview", "I ~design costumes~ for the show.", "I find the work ~exciting~.", "工作职责", "design costumes", "自身感受", "exciting", "动作和对工作的感受分栏记录。"],
    ["english.fltrp-eight-lower-distinct-job-scenes", "从工作场景和工具配对英语职业名称", "3-101", "work", "I use an oven at a ~bakery~.", "I use a lens at a ~photo studio~.", "bakery", "baker", "photo studio", "photographer", "同时核对场所和工具。"],
    ["english.fltrp-eight-lower-distinct-shared-goal", "从英语团队场景辨认共同目标和分工", "3-102", "club", "For our play, ~Ben~ writes lines.", "~Joy~ makes the costumes.", "Ben", "script", "Joy", "costumes", "两种职责共同服务于演出。"],
    ["english.fltrp-eight-upper-distinct-hero-comment", "把英文人物卡上的具体行动改写为有依据的短评", "3-103", "story", "~Ted~ returned the lost wallet.", "~Ana~ shared a meal with a guest.", "honest", "Ted", "generous", "Ana", "短评需要与具体行为对应。"],
    ["english.fltrp-eight-upper-distinct-profile-check", "在英语人物稿中补出应对困难的具体行动", "3-104", "story", "The road was ~blocked~.", "Sam ~found a second path~.", "困难", "blocked road", "应对", "another path", "困难出现后寻找采取的具体行动。"],
    ["english.good-read-keep-novel-events-out-of-a-readers-learning-column", "把英文读书报告的人物行动与报告者学到的内容填入不同栏", "3-105", "book", "The hero ~kept trying~.", "I learnt to ~face mistakes~.", "人物行动", "kept trying", "读者收获", "face mistakes", "读者的 I 和书中人物分开记录。"],
    ["english.job-duty-object", "根据英文职责中的动作和对象辨认职业", "3-106", "work", "I ~fly planes~.", "My sister ~writes novels~.", "I", "pilot", "my sister", "novelist", "从工作动作及其宾语辨认职业。"],
    ["english.kepu8-lower-attribute-help-in-a-monologue", "从英语独白中分辨帮助者与受益者", "3-107", "profile", "~Mina~ carried my box.", "~I~ thanked her afterwards.", "帮助者", "Mina", "受益者", "I", "独白中 I 指说话人。"],
    ["english.kepu8-lower-revising-a-character-outline", "按英语人物写作提纲检查段落分工", "3-108", "book", "The opening ~names the scientist~.", "The next part ~lists discoveries~.", "开篇", "identity", "下一段", "discoveries", "把人物背景和主要成果分开组织。"],
    ["english.ljpep-eight-upper-distinct-reciprocal-lessons", "从英语对话中的相互提议判断谁教谁哪项本领", "3-109", "chat", "Jo: I can teach you to ~skate~.", "Lee: I can show you how to ~cook~.", "Jo teaches", "skating", "Lee teaches", "cooking", "两人交换技能，说话人分别是教的一方。"],
    ["english.pep-eight-lower-distinct-hobby-exchange", "在英文爱好对话中追踪交换学习时谁教谁", "3-110", "chat", "Ken: Can you teach me ~chess~?", "Sam: Yes. Can you teach me ~art~?", "Ken teaches", "art", "Sam teaches", "chess", "问句中请求者是学习者，you 是拟请的老师。"],
    ["english.pep-eight-upper-distinct-message-route", "沿英文动物故事还原求助消息的传递路线", "3-111", "animal", "The fox called ~the owl~.", "The owl passed the news to ~the bear~.", "先接到消息", "owl", "后接到消息", "bear", "把上一句的接收者和下一句的发送者接起来。"],
    ["english.renai8l-enter-a-class-event-task-with-its-correct-owner-and-partner", "按英语节目表对齐负责人、共同表演者和各自活动", "3-112", "music", "~Jo leads~ the dance with Bo.", "~Kim leads~ the song with Ray.", "dance leader", "Jo", "song leader", "Kim", "with 后是共同表演者。"],
    ["english.sflep-eight-upper-trace-changing-confidence-by-tone", "结合英语语气和措辞判断说话人对职业目标的信心变化", "3-113", "interview", "At first: ~Maybe~ I can teach.", "Now: ~I'm sure~ I can teach.", "起初", "uncertain", "现在", "confident", "关注表达确定程度的词。"],
    ["english.sh8-appendix-check-role-before-promoting-a-person-name-to-author", "从专名人名栏回查作者或人物身份", "3-114", "book", "Author: ~Pat Wood~.", "Main character: ~Tim Lake~.", "作者", "Pat Wood", "主要人物", "Tim Lake", "完整人名要与栏目对应。"],
    ["english.sh8-comics-read-visible-and-audible-evidence-from-opposite-sides-of-a-screen", "从英语皮影叙述分清屏前观众所见所闻与幕后人员做的事", "3-115", "field", "The audience ~saw shadows~.", "Backstage, Ann ~moved the figures~.", "屏前", "saw shadows", "幕后", "moved figures", "画面与实现画面的操作分开说明。"],
    ["english.she-eight-lower-distinct-belief-action", "在英语人物小传中用实际行动核对人物的主张", "3-116", "profile", "Amy says ~we should share~.", "She ~lends books~ every week.", "主张", "share", "行动", "lend books", "具体行动可以核对人物的主张。"],
    ["english.she-eight-lower-distinct-narrative-turn", "用英语人物前后的行动说明态度怎样改变", "3-117", "story", "First Lee ~stayed away~.", "Later he ~joined the team~.", "起初", "stayed away", "后来", "joined in", "前后行为变化能支持态度变化的解释。"],
    ["english.she54-eight-upper-distinct-interest-career", "串联英文人物自述中的早期兴趣、主动学习和职业选择", "3-118", "profile", "As a child I loved ~stars~.", "I studied space and became ~a pilot~.", "早期兴趣", "stars", "职业", "pilot", "学习经历连接起兴趣和后来的职业。"],
    ["english.yilin-eight-lower-practice-programme-place", "在英语志愿项目介绍中对应招募对象、地区与岗位", "3-119", "club", "We need ~readers~ in East Town.", "We need ~guides~ in West Town.", "East Town", "readers", "West Town", "guides", "招募岗位的地区条件不同。"],
    ["english.yilin-eight-lower-practice-project-target", "从英语公益项目表拆开直接服务对象和最终目标", "3-120", "field", "We read to ~young children~.", "Our goal is to ~grow reading habits~.", "服务对象", "children", "长期目标", "reading habits", "受益人和希望发生的变化分开看。"],
    ["english.yilin-eight-lower-sequel-state", "在英文续写中保留人物当时的动作限制", "3-121", "story", "Ben cannot ~run~ yet.", "He can ~draw a map~.", "暂时受限", "run", "可行行动", "draw a map", "续写要保留原文给出的动作边界。"],
    ["english.yilin-eight-lower-service-branch", "在英语公益项目图中分开直接服务与培训支持", "3-122", "profile", "~Amy~ gives tours to visitors.", "~Lee~ trains new guides.", "直接服务", "Amy", "培训支持", "Lee", "训练服务人员与直接接待游客是两种分工。"],
    ["english.yilin-eight-upper-distinct-craft-diary", "用英语日记的次序词追踪合作作品各自完成的部分", "3-123", "day", "~First~, Amy drew the cover.", "~Then~, Ken added a title.", "Amy", "cover", "Ken", "title", "先按次序词追踪，再核对成员。"],
    ["english.bnu-nine-upper-tell-audience-sign-up-from-speaker-entry", "区分英文比赛通知中选手的任务和观众的入场要求", "3-124", "game", "~Players~ must bring a ball.", "~Visitors~ must show a ticket.", "players", "bring a ball", "visitors", "show a ticket", "两条要求有不同适用对象。"],
    ["english.compile-english-production-credits-from-recorded-roles", "从多份记录整理英文演出分工与署名", "3-125", "music", "Words by ~Jan~.", "Stage design by ~Kai~.", "文字署名", "Jan", "舞台设计", "Kai", "by 后分别标注负责人。"],
    ["english.fltrp-nine-upper-distinct-alert-chain", "依照英语环保发明说明追踪接收信号和作出回应的人", "3-126", "lab", "A sensor ~detects litter~.", "A volunteer ~gets a message~.", "检测方", "sensor", "消息接收人", "volunteer", "检测与接收信息由不同角色完成。"],
    ["english.fltrp-wusi-nine-distinct-competition-check", "读英文征文启事时区分参赛者要写的内容和可获奖品", "3-127", "note", "Write about ~a local hero~.", "The winner gets ~a notebook~.", "征文内容", "local hero", "奖品", "notebook", "指令说明要写什么，奖品说明可能得到什么。"],
    ["english.lujiao-pep-wusi-nine-whole-distinct-probes", "按英文任务描述区分航天器与观测对象", "3-128", "lab", "Probe A watches ~the Moon~.", "Probe B watches ~Earth~.", "Probe A", "Moon", "Probe B", "Earth", "探测器是执行者，观测天体是对象。"],
    ["english.lujiao-pep-wusi-nine-whole-distinct-textile", "从英文丝绸故事判断动作的执行者与承受者", "3-129", "story", "~Jo~ held the silk.", "~Mia~ watched Jo fold it.", "折丝绸的人", "Jo", "观察的人", "Mia", "watch 后还要核对实际执行动作的人。"],
    ["english.pep-nine-upper-distinct-multiple-careers", "根据英文人物档案保留并列的职业身份", "3-130", "profile", "Jo ~writes stories~.", "She also ~paints pictures~.", "writes stories", "writer", "paints pictures", "painter", "also 表示同一人的另一项职业活动。"],
    ["english.pep9-read-the-missing-role-in-a-relative-clause", "读英语关系从句时分辨谁做了动作、谁接受动作", "3-131", "story", "The boy who helped ~Ann~ waved.", "The boy was ~Tom~.", "帮助者", "Tom", "被帮助者", "Ann", "who 连接 boy，Ann 是 helped 的宾语。"],
    ["english.sflep-nine-upper-ask-why-before-proposing-a-change-of-team-roles", "在英语团队讨论中先礼貌追问原因再提出分工调整", "3-132", "chat", "First: ~Could you tell me why~?", "Then: ~Shall we swap jobs~?", "礼貌追问", "ask why", "调整分工", "swap jobs", "先弄清原因，再提调整建议。"],
    ["english.sflep-nine-upper-attribute-teamwork-evidence-to-distinct-roles", "按教练、队员和支持人员归属英语团队报道中的贡献", "3-133", "game", "The ~coach~ planned the race.", "The ~team~ ran together.", "coach", "planning", "team", "running", "核对教练和队员的不同贡献。"],
    ["english.sh9-better-me-distinguish-a-responsibility-phrase-from-a-relationship-idiom", "用场景辨认英语短语说的是职责还是关系", "3-134", "work", "I am ~in charge of~ this group.", "I am ~a friend of~ Sam.", "工作职责", "in charge of", "人际关系", "a friend of", "相同的 of 不能决定整个短语的意思。"],
    ["english.sh9-family-reconcile-individual-and-shared-chores-in-a-simulated-dialogue", "在纸面模拟英语对话中更新个人家务和共同任务", "3-135", "home", "~I'll~ take out the rubbish.", "~We'll~ wash the car together.", "个人任务", "take out rubbish", "共同任务", "wash the car", "代词和 together 给出人员范围。"],
    ["english.sh9-great-file-an-english-podcast-s-person-field-and-contribution-field-separately", "按英语人物讲稿核对职业与具体成果", "3-136", "work", "As an ~architect~, Jo planned a hall.", "As a ~writer~, Ed published a book.", "architect", "hall plan", "writer", "book", "把成果和职业放回同一句。"],
    ["english.sh9-leisure-keep-a-filming-role-separate-from-a-later-award-in-a-two-part-transcript", "用两段模拟英语播音区分拍摄分工与后来奖项", "3-137", "field", "~Pat~ filmed the race.", "~Kit~ won a prize afterwards.", "拍摄者", "Pat", "获奖者", "Kit", "报道中的拍摄工作和奖项归属分别核对。"],
    ["english.sh9-twain-adapt-a-source-clue-into-a-visible-stage-action-and-assign-the-supporting-role", "把英文故事的关键线索写成可演动作并明确舞台分工", "3-138", "story", "~May~ plays the child who knocks.", "~Ben~ makes the sound of rain.", "May", "knock", "Ben", "rain sound", "动作表演与音效分工共同呈现故事线索。"],
    ["english.shanghai-wusi-nine-upper-distinct-notes", "整理英文职业采访时区分工作内容与喜欢它的原因", "3-139", "interview", "I ~repair bikes~.", "I love the job because I ~help people~.", "工作内容", "repair bikes", "喜欢的原因", "help people", "because 后解释原因。"],
    ["english.shanghai-wusi-nine-upper-distinct-robot", "梳理英文环保发明报道中探测、收集和回传的分工", "3-140", "lab", "The sensor ~finds litter~.", "The boat ~collects it~.", "sensor", "finds", "boat", "collects", "it 指垃圾，检测与收集是不同任务。"],
    ["english.she54-nine-lower-routine-outline", "把英文环保人物介绍中的具体行动分配到对应段落", "3-141", "field", "Our ~river work~ included clean-ups.", "Our ~school work~ included talks.", "河流行动", "clean-ups", "校园行动", "talks", "按活动场景分配具体事例。"],
    ["english.trace-restoration-work-and-results-in-an-english-profile", "用英语人物报道区分困难、长期行动和已核结果", "3-142", "profile", "For years she ~planted trees~.", "The latest count showed ~80 trees~.", "长期行动", "planting", "已核记录", "80 trees", "行动持续时间和最终核查结果不能合并。"]
  ].forEach(install);
  [
    ["english.yilin-5u-school-response", "在校内短对话里把提醒和回应配成一组", "9-0", "school", "Please ~close~ the door.", "Where is the ~door~?", "教室提醒", "OK. I'll close it.", "询问方位", "It's on your left.", "Please 引出需要做的事，where 问方位。"],
    ["english.pep8-communicate-ask-for-clarification-before-reading-tone-into-text", "用英语先追问短信的含义，再判断对方语气", "9-1", "note", "Your text says “~Fine~.”", "I ~meant~ I was happy.", "先问清", "Do you mean you're OK?", "确认后", "Oh, glad to hear that!", "单看 Fine 不足以推断情绪，可以追问，再回应对方说明的意思。"],
    ["english.beijing-three-upper-return-the-greeting-with-too", "把 too 放在初次见面时回应伙伴的那一句", "9-2", "chat", "~Hi~, I'm Ken.", "Nice to ~meet~ you.", "自我介绍", "Hi, I'm Jo.", "见面回应", "Nice to meet you, too.", "too 接在对方已经表达的相同心情后。"],
    ["english.address-the-speaker-in-a-morning-greeting", "在早晨问候中称呼对方", "9-3", "chat", "~Jo~: Morning, Ben!", "~Ben~: Morning, Jo!", "Ben 接话", "Good morning, Jo!", "Jo 接话", "Good morning, Ben!", "问候中称呼的是对方。"],
    ["english.alternative-question-answer-with-offered-choice", "按交际目的区分选择问句与是非问句", "9-4", "cafe", "Would you like ~tea~?", "~Tea or milk~?", "确认要不要", "Yes, please.", "二选一", "Milk, please.", "选择问句要求说出选项。"],
    ["english.late-arrival-repair", "对迟到致歉作出回应并确认下一步", "9-5", "school", "I'm sorry I'm ~late~.", "Which ~page~ are we on?", "先回应", "It's OK. Come in.", "接着上课", "Page six.", "先回应歉意，再给出页码。"],
    ["english.she54-six-lower-distinct-modal-choice", "按英文环保对话的意图选择能力、许可或建议", "9-6", "nature", "What ~can~ we recycle?", "~May~ I use this bin?", "询问能力", "We can recycle paper.", "请求许可", "Yes, you may.", "回答 what 要说出具体物品。May I 请求许可，提建议还可以用 Let's。"],
    ["english.jieli4-reference-choose-a-listed-expression-for-a-warning-or-a-reply", "按对话目的从附录选提醒、回应或位置表达", "9-7", "map", "~Watch out~ for the step!", "~Where~ is the step?", "提醒危险", "Thanks. I'll be careful.", "询问位置", "By the door.", "Watch out 是提醒，where 询问位置。"],
    ["english.beijing-three-lower-change-owner-after-a-no", "在接连询问物主的英语对话里把肯定答复配给答话人", "9-8", "bag", "~Ana~, is this yours?", "No. ~Bo~, is this yours?", "问到 Ana", "No, it's not mine.", "转问 Bo", "Yes, it's mine. I'm Bo.", "Ana 否认后换了答话人，第二个 mine 指 Bo 的物品。"],
    ["english.beijing-three-upper-tell-an-offer-of-help-from-a-request", "从两句带 help 的英语里辨认谁在求助", "9-9", "chat", "Can you ~help me~?", "Can ~I help you~?", "接受求助", "Of course. What's wrong?", "接受帮助", "Yes, please carry this.", "对照 I 和 you，先找谁来帮忙。"],
    ["english.pep-three-lower-distinct-greeting-pair", "为英文故事里的首次见面补上相互认识的回应", "9-10", "story", "Hello, ~my name~ is Amy.", "~Nice to meet you~, Li.", "介绍自己", "Hi, I'm Li.", "礼貌回话", "Nice to meet you, too.", "姓名对应自我介绍，too 表达同样的见面感受。"],
    ["english.pep-three-lower-distinct-robot-parts", "根据英文机器人故事的缺件信息向合适的伙伴求助", "9-11", "lab", "~Lin~ has the spare wheels.", "~Pat~ has the spare arms.", "机器人缺轮子", "Lin, can I have a wheel?", "机器人缺手臂", "Pat, may I have an arm?", "先认缺什么，再找有这种零件的伙伴。"],
    ["english.pep-three-lower-distinct-welcome", "用简短英文问候为初次见面的同学留出回应机会", "9-12", "chat", "I'm Kai. ~And you~?", "~How are~ you, Jo?", "刚见面", "I'm Jo.", "询问近况", "Fine, thanks.", "And you 接回前面的姓名介绍，how are you 问近况。"],
    ["english.pep-three-lower-reading-ask-before-using", "按借用进度选择英语请求、同意或致谢", "9-13", "bag", "May I ~borrow~ your pen?", "Sure. ~Here you are~.", "同意借出", "Sure. Here you are.", "拿到后", "Thank you!", "借用请求、同意递交与致谢发生在不同阶段。"],
    ["english.pep-three-upper-gift", "用英语送生日卡并从收卡人的位置致谢", "9-14", "day", "It's my ~birthday~!", "Here's a ~card~ for you.", "送卡人", "Happy birthday!", "收卡人", "Thanks for the card!", "根据物品从谁手里传给谁确定祝福和致谢的对象。"],
    ["english.pep-three-upper-greeting-invite", "分清英语交友短句里的问名和邀玩", "9-15", "game", "What's your ~name~?", "Shall we ~play~?", "认识朋友", "I'm Kim.", "邀请同玩", "Yes, let's play!", "问名要说姓名，邀玩要回应能不能参加。"],
    ["english.try-a-manageable-english-turn-and-keep-talking-after-a-slip", "开口紧张或说错时用短句试说并接回对话", "9-16", "chat", "Nervous? Try saying ~hi~.", "Your name is ~Jay~, right?", "先开口", "Hi! Can we talk?", "改正名字", "Jo, actually. And yours?", "试说一句就能开始，对方听错时先更正再接回话题。"],
    ["english.beijing-four-lower-distinguish-a-check-in-an-apology-and-a-promise-after-a-mistake", "分清英文交通故事里问平安、道歉和答应改正的话", "9-17", "game", "Are you ~OK~?", "~Sorry~. I'll stop here.", "摔倒后", "I'm fine, thanks.", "听到道歉", "Thanks. Ride carefully.", "先确认平安，再根据对方承诺回应。"],
    ["english.beijing-four-lower-return-a-compliment-with-too", "用 too 把英语称赞回赠给刚说话的同伴", "9-18", "chat", "Your ~drawing~ is lovely.", "You look ~great~ today.", "互赞画作", "Yours is lovely, too.", "互赞气色", "You do, too!", "too 回赠同一方面的称赞。yours 在这里指对方的画。"],
    ["english.beijing-four-upper-read-repeated-feeling-lines", "借英文小诗的重复句式为不同情绪配合适的回应", "9-19", "story", "I feel ~sad~, so sad.", "I feel ~glad~, so glad.", "安慰", "I'm here for you.", "分享喜悦", "That's wonderful!", "重复句式里改变情感词，回应的语气也应改变。"],
    ["english.jieli4-care-pass-a-help-request-on-with-the-correct-person-and-need", "向第三人转达求助时说对是谁和需要什么", "9-20", "chat", "~Jo~ needs a map.", "~Ben~ needs a light.", "转达给向导", "Can you get Jo a map?", "转达给领队", "Can you get Ben a light?", "转达时保留原来求助的人和所需物品。"],
    ["english.jieli4-review2-read-size-judgements-against-two-different-character-needs", "用角色的具体需求解释为何同样是拒绝却有不同原因", "9-21", "bag", "No, it's ~too big~ for my box.", "No, it's ~too small~ to read.", "收小积木", "Try a smaller block.", "远处看展牌", "Try a larger sign.", "都说 No，收纳时受盒子限制，看展牌时受距离影响。"],
    ["english.luke4a-keep-season-and-weather-answers-with-the-right-picture-question", "跟随英语看图问答区分季节和天气，读懂省略的追问", "9-22", "nature", "What ~season~ is it?", "And the ~weather~?", "时节", "It's autumn.", "追问天气", "It's cool and windy.", "省略的追问换了对象，留意 weather。"],
    ["english.pep-four-lower-original-light-reminder", "按教室当下的光线理解提示", "9-23", "school", "It's too ~dark~ in here.", "The sun is too ~bright~.", "看不清", "Let's turn on the light.", "阳光刺眼", "Let's close the blinds.", "把光线变化和建议产生的效果联系起来。"],
    ["english.pep4-tomato-conversation-ask-about-an-unanswered-property", "根据菜地对话追问尚未说出的特征", "9-24", "nature", "They're red. Ask about ~size~.", "They're big. Ask about ~taste~.", "缺大小", "How big are they?", "缺味道", "Are they sweet?", "不重复已知特征，追问还没说明的部分。"],
    ["english.read-a-family-story-and-match-a-supportive-agreement", "从家庭故事中的困难和回应选出合适约定", "9-25", "home", "I can't ~wake up~ on time.", "I can't ~carry~ the box.", "早起约定", "I'll call you at seven.", "搬家约定", "We'll lift it together.", "约定要能解决对方刚说的困难。"],
    ["english.beijing-five-lower-answer-a-city-opinion-question-with-for-example", "用 For example 回应别人对英语城市评价的追问", "9-26", "map", "How is it ~green~?", "How is it ~convenient~?", "城市绿化", "For example, it has parks.", "出行便利", "For example, buses run at night.", "For example 后面要举能支持前面评价的事例。"],
    ["english.jieli5a-festival-choose-a-greeting-that-fits-the-named-celebration", "按节日卡名称选择合适的问候语", "9-27", "post", "A ~New Year~ card", "A ~birthday~ card", "新年卡", "Happy New Year!", "生日卡", "Happy birthday!", "核对卡片的场合和相应祝福。"],
    ["english.jieli5a-fruit-use-handover-phrases-after-confirming-the-right-item", "确认物品后匹配递交语和收取语", "9-28", "bag", "Yes, ~that's~ my bag.", "~Here~ you are.", "递还", "Here you are.", "收回", "Thanks for finding it.", "确认物品后由拿着的人递出，拿回的人致谢。"],
    ["english.jieli5b-holiday-correct-a-suggested-activity-with-the-travellers-own-record", "先回应对方提出的活动，再补一句本人实际做过的事", "9-29", "game", "Have you tried ~skating~?", "Have you tried ~skiing~?", "冰场经历", "Yes. I skated on the lake.", "雪场经历", "Yes. I skied down a hill.", "先回答有无经历，再补充同一项活动。"],
    ["english.suggest-a-snow-day-activity", "按雪天情境提议并回应户外活动", "9-30", "nature", "Fresh ~snow~! Shall we play?", "Let's build a ~snowman~.", "提议玩法", "Let's build a snowman.", "接受分工", "Great! I'll make its head.", "提议时说活动，接受后可以明确下一步做什么。"],
    ["english.beijing-six-lower-build-a-graduation-thank-you-from-a-memory", "把英语毕业发言中的回忆接到具体的致谢对象和理由", "9-31", "school", "Ms Wu ~taught me to read~.", "Dan ~walked me home~.", "谢老师", "Thank you for the lessons.", "谢同学", "Thanks for walking with me.", "把回忆中的行动与感谢对象相配。"],
    ["english.beijing-six-lower-respond-to-a-request-with-a-delay-and-a-promise", "用英语回应暂时不能满足的借用请求并说清何时可以", "9-32", "bag", "May I borrow it? ~In use~.", "When will you ~finish~?", "正在使用", "Sorry, I still need it.", "说明时间", "At two. It's yours then.", "婉拒说明当前限制，再给出可借的时间。"],
    ["english.beijing-six-lower-separate-a-welcome-from-entry-permission", "从英语校园接待口语分清欢迎、暂不准入和开放时段", "9-33", "school", "May I ~enter~? The gate is shut.", "When does the gate ~open~?", "暂未开放", "Welcome! Please wait.", "开放时间", "At nine o'clock.", "问能否进入和问几点开放需要不同的答复。"],
    ["english.earth-space-english-rotate-versus-orbit", "用英语从示意图分清天体自转和绕行", "9-34", "lab", "Earth spins on ~its axis~.", "Earth travels ~around the Sun~.", "地轴", "It rotates.", "太阳", "It orbits the Sun.", "绕自身轴转和绕太阳运行，参照对象不同。"],
    ["english.encourage-or-warn", "区分给同伴打气和提醒当心", "9-35", "game", "I'm afraid I'll ~lose~.", "There's a ~hole~ ahead!", "打气", "You can do it!", "提醒风险", "Watch your step!", "面对信心不足时鼓励，面对眼前危险时提醒。"],
    ["english.fj6b-care-p9", "听清缺课原因再回应", "9-36", "school", "I was away with a ~cold~.", "I ~missed the bus~.", "生病缺课", "I hope you're better.", "误车缺课", "Let's check the bus times.", "缺课原因决定回应的内容。"],
    ["english.fj6b-help-p14", "从跟读邀请识别帮助方式", "9-37", "school", "Please ~repeat after~ me.", "Please ~read with~ me.", "先听后读", "You first. I'll echo you.", "一起读", "Let's start together.", "after 有先后次序，with 在此表示一起做。"],
    ["english.fltrp-wusi-six-lower-distinct-clothing-shop", "在英语买衣对话里提出换颜色与询价的请求", "9-38", "bag", "Would you like another ~colour~?", "Anything else to ask? ~Price~?", "换颜色", "Do you have it in blue?", "询价", "How much is it?", "换颜色要说明想要的颜色，价格用 how much。"],
    ["english.jieli6a-choose-the-line-that-asks-about-a-friend", "在英语关心问答中区分询问、说明感受和致谢", "9-39", "chat", "~How~ are you feeling?", "Let me ~help~ you.", "说明感受", "A bit tired.", "接受好意", "That's kind of you.", "感受对应 how，回应帮助时可以表示感谢。"],
    ["english.jieli6b-serve-p32", "对店员的选择问句作明确回应", "9-40", "cafe", "~Hot or cold~?", "~Small or large~?", "温度", "Cold, please.", "大小", "Small, please.", "从对方刚说的两个选项中明确选一个。"],
    ["english.jieli6b-wish-p53", "按告别对象选择合适的赠言", "9-41", "post", "My teacher is ~retiring~.", "My friend is ~moving~ to Leeds.", "老师退休", "Enjoy your retirement!", "同伴搬家", "Good luck in Leeds!", "把告别对象和对方将要做的事一起考虑。"],
    ["english.shanghai6-below-zero-temperature", "把英语气温中的 below zero 和 minus 对回负号", "9-42", "clock", "It's ~five below zero~.", "It's ~plus five~.", "零下", "Minus five degrees.", "零上", "Five degrees above zero.", "below zero 和 minus 都可用来表示零下。"],
    ["english.she54-six-upper-distinct-follow-up-care", "英语同伴对话中先询问情况再回应对方的困难", "9-43", "chat", "I'm stuck. Can you ~help~?", "I lost my ~keys~.", "先了解", "What's wrong?", "具体困难", "Let's look for them.", "先弄清遇到什么困难，再给出针对性的回应。"],
    ["english.she54-six-upper-distinct-food-legend", "用英语介绍传统食物时保留起源故事的传说语气", "9-44", "story", "~Legend says~ a poet made it.", "The menu ~lists~ rice.", "传说中的起源", "A poet may have created it.", "菜单上的配料", "It contains rice.", "转述起源传说保留不确定性，菜单列出的成分可直接说明。"],
    ["english.first-meeting-name-hobby", "初次见面时按回答内容选择英语问句", "9-45", "profile", "I'm ~Lin~.", "I love ~drawing~.", "反推问姓名", "What's your name?", "反推问爱好", "What's your hobby?", "按答语提供的姓名或爱好推回问句。"],
    ["english.fltrp-seven-lower-distinct-countryside-choice", "读懂英语家乡描写中先比较再肯定的语气", "9-46", "home", "It's ~smaller than~ your town.", "~Still~, it's a lovely place.", "比较", "How do they differ in size?", "肯定", "What do you like about it?", "smaller than 比较大小，still 引出转折后的积极评价。"],
    ["english.fltrp-seven-lower-distinct-sport-followup", "在英文运动访谈中用回应和追问延续对话", "9-47", "game", "I play ~hockey~.", "I train ~every day~.", "了解项目", "Really? Where do you play?", "了解训练", "Every day? For how long?", "承接对方刚说的信息，再追问地点或时长。"],
    ["english.fltrp-seven-upper-distinct-soften-request", "在英语家庭对话中用缓和语提出具体请求", "9-48", "home", "I'd like some ~quiet~.", "This bag is ~heavy~.", "请调低音量", "Could you turn it down?", "请帮忙", "Could you give me a hand?", "用 Could you 缓和语气，接上具体动作。"],
    ["english.fltrp-seven-upper-distinct-thankful-for", "在英语致谢句中区分帮助者和感谢的缘由", "9-49", "chat", "~Who~ helped you?", "~What~ did she do?", "感谢对象", "My sister, Mei.", "感谢原因", "She found my book.", "who 问人物，what did she do 问行为。"],
    ["english.fltrp-wusi-seven-lower-distinct-past-or-now", "在英语复习对话中根据追问切换完成时和过去时", "9-50", "day", "~Have~ you ever visited Xi'an?", "~When~ did you go?", "经历", "Yes, I have.", "具体过去时间", "I went last May.", "先概括有无经历，再用过去时说明明确的时间。"],
    ["english.fltrp-wusi-seven-upper-distinct-director-view", "区分英文演出报道里导演的意图与演员的体验", "9-51", "interview", "~Director~, what was your aim?", "~Actor~, how did you feel?", "创作意图", "I wanted to show hope.", "表演体验", "I felt nervous on stage.", "aim 问创作目标，feel 问个人感受。"],
    ["english.she54-seven-lower-distinct-tree-parts", "读英文树木示意图辨认树干、树枝和根", "9-52", "nature", "What grows ~under the ground~?", "What grows ~from the trunk~?", "地下部分", "The roots.", "树干分出的部分", "The branches.", "树干 trunk 支撑树枝 branches，树根 roots 通常伸入土中。"],
    ["english.she54-seven-upper-distinct-clarify-club", "在英文社团对话中按需要请求重听或解释", "9-53", "club", "I didn't ~hear~ that.", "I heard it, but what does it ~mean~?", "没听清", "Could you say it again?", "没听懂", "Could you explain it?", "重听能补声音信息，解释能补意思。"],
    ["english.yilin-seven-upper-distinct-introduce-guest", "跟踪英语介绍对话中被介绍的人和回应者", "9-54", "chat", "~Lin~, meet my friend Jo.", "~Jo~, meet my friend Lin.", "Lin 回应", "Hi, Jo! I'm Lin.", "Jo 回应", "Hi, Lin! I'm Jo.", "先听称呼，回应时向刚被介绍的人打招呼。"],
    ["english.yilin-seven-upper-distinct-some-offer", "在英语疑问句中分辨普通询问与主动提供食物的语气", "9-55", "cafe", "Do you ~like~ tea?", "~Would you like~ some tea now?", "平时喜好", "Yes, I drink it every day.", "当下接待", "Yes, a cup, please.", "like 问喜好，would you like 在这里是当场提供饮品。"],
    ["english.fltrp-eight-upper-distinct-bank-function", "用英语交际库区分安慰、异议和归纳用语", "9-56", "chat", "I've had a ~bad day~.", "Could you ~sum up~ our ideas?", "安慰", "I'm sorry to hear that.", "归纳", "In short, we need more time.", "回应困难可先表示理解。sum up 要求概括。"],
    ["english.follow-up-on-an-omitted-category-without-inventing-an-amount", "从对话接话判断补问的类别和仍待查的用量", "9-57", "cafe", "We need fruit. What ~kind~?", "We need apples. What ~next~?", "先确定种类", "Apples.", "再问数量", "How many do we need?", "明确种类后仍缺少数量，不能自行补一个数字。"],
    ["english.kepu8-lower-separate-purpose-from-device-in-pictures", "给英语网络活动图补充目的明确的对话", "9-58", "club", "Why do you go ~online~?", "Which ~device~ do you use?", "说明目的", "To look up new words.", "说明设备", "My tablet.", "why 要说明目的或原因，device 问使用的设备。"],
    ["english.pep8-match-a-follow-up-question-to-the-missing-detail", "按英语对话中缺少的信息选择追问", "9-59", "clock", "We meet at noon. Ask ~where~.", "We meet here. Ask ~when~.", "缺地点", "Which room shall we use?", "缺时间", "What time shall we meet?", "把已知的时间或地点划掉，再追问另一项。"],
    ["english.sflep-eight-lower-separate-robot-build-power-and-task-labels", "按英文机器人示意图的指向分清外形、动力和可执行任务", "9-60", "lab", "What ~powers~ the robot?", "What can the robot ~do~?", "动力", "A battery.", "任务", "It can sort boxes.", "动力来源不同于外形和用途。powers 在这里是动词。"],
    ["english.sflep-eight-upper-respond-to-a-neighbour-with-a-commitment", "用 promise to 和 agree to 回应英语邻里对话中的具体请求", "9-61", "home", "Please ~promise~ to keep it quiet.", "Do you ~agree~ to share the yard?", "作出承诺", "I promise to keep it down.", "同意安排", "I agree to share it.", "保留对方请求的具体行动，promise 和 agree 后都可以接 to 加动词原形。"],
    ["english.sh8-appendix-bubble-map-separate-reason-and-effect", "在英语气泡图分列中心、动机和效果", "9-62", "club", "Our goal was to ~save~ paper.", "We ~used~ half as much.", "节纸的动机", "Why did you start?", "节纸的效果", "What was the result?", "goal 说明为什么做，实际用量用于描述结果。"],
    ["english.sh8-help-use-health-article-headings-and-directional-roles-as-reading-evidence", "按提问定位英语说明文栏目并看清示意图的箭头角色", "9-63", "field", "Arrow ~starts~ at the Sun.", "Arrow ~ends~ at the leaf.", "起点", "Where does light come from?", "终点", "What receives the light?", "先弄清箭头表示光的传播方向，再读起点和终点。"],
    ["english.sh8-imagine-plan-a-nonverbal-bridge-with-a-visible-response-in-a-short-story", "给科幻故事设计可观察的交流尝试和对方回应", "9-64", "story", "We ~flashed~ two lights.", "They ~flashed back~ twice.", "交流尝试", "What signal did you send?", "对方反应", "How did they respond?", "先区分双方可观察的动作，不能只凭重复的灯光断定对方听懂了。"],
    ["english.sh8-space-read-an-english-position-diagram-by-checking-matching-constraints", "用英语位置示意图核对多条线索是否指向同一候选点", "9-65", "map", "A and B are ~north~ of the lake.", "Only B is also ~by the gate~.", "第一条线索", "A or B could fit.", "再加第二条", "Only B fits both.", "保留同时满足两个位置条件的候选点。"],
    ["english.yilin-eight-lower-practice-appeal-letter", "给英语求助信补齐具体需要和参与办法", "9-66", "note", "What do you ~need~?", "How can I ~join~?", "具体需求", "We need ten chairs.", "参与方法", "Email our team.", "先说清所需资源，再说明他人怎样参加。"],
    ["english.bnu-nine-upper-distinguish-prohibition-from-a-warning", "听读英文提示时辨认禁止行为与提醒风险的不同用意", "9-67", "map", "~Do not~ enter.", "~Mind~ the step.", "禁止通行", "We must stay outside.", "提醒风险", "Watch where you walk.", "一个明确禁止行为，一个提醒路况风险。"],
    ["english.bnu-nine-upper-recognise-politeness-before-a-gift-objection", "辨认英语礼物建议里先肯定再婉拒的真实限制", "9-68", "bag", "A lovely bag, ~but too big~.", "A nice pen, ~but too costly~.", "尺寸限制", "Let's find a smaller one.", "预算限制", "Let's find a cheaper one.", "but 后面的限制决定如何调整礼物建议。"],
    ["english.fl54-nine-tell-a-vote-from-a-request-for-confirmation", "区分英语讨论中征求认同与报告表决结果", "9-69", "club", "Do you ~agree~ with the plan?", "How many ~voted~ for it?", "征求认同", "Yes, I do.", "报告结果", "Six of us voted for it.", "自己的意见与全组表决结果要分开。"],
    ["english.fltrp-nine-upper-distinct-certainty-scale", "按英语交际用语分清赞成一种可能、暂无法判断和否定", "9-70", "chat", "It's ~possible~, I think.", "We ~can't tell yet~.", "认为有可能", "You think it might be true.", "暂时保留", "You need more evidence.", "认为可能和暂缓判断均没有否定这种可能。"],
    ["english.fltrp-nine-upper-distinct-implied-message", "读英语人物文字时分开字面说法和言外之意", "9-71", "story", "“It's ~cold~,” says Pia.", "She points at the ~open window~.", "字面信息", "She feels cold.", "可能的言外之意", "She may want it closed.", "结合手势可推测意图，不能当成明确指令。"],
    ["english.fltrp-nine-upper-distinct-little-amount", "读英语短篇注释时核对 little 与 a little 的语气差异", "9-72", "clock", "We have ~little~ time.", "We have ~a little~ time.", "所剩无几", "Hurry! We're nearly out of time.", "还有一点", "Good. We can check one line.", "不可数名词前 little 强调少，a little 强调还有一些。"],
    ["english.lujiao-pep-wusi-nine-whole-distinct-legend", "用英文讲述古城传说时保留来源和存疑语气", "9-73", "story", "~People say~ a dragon lived here.", "The old map ~shows~ a wall.", "古城传说", "According to a local legend…", "文献线索", "The wall is marked on the map.", "保留来源，传说不能直接写成已经证实的事实。"],
    ["english.lujiao-pep-wusi-nine-whole-distinct-refrain", "根据英文诗反复出现的路途意象推断语气", "9-74", "story", "The road, the long road ~home~!", "The road, the road with ~no end~.", "期待归去", "The speaker longs for home.", "感到漫长", "The journey seems endless.", "相同的反复意象还需结合修饰词和语境判断语气。"],
    ["english.sflep-nine-lower-ask-separate-questions-about-role-and-makeup", "在英语观演交流中按行当和脸谱含义分别追问", "9-75", "interview", "She plays a ~warrior~.", "His face is painted ~red~.", "行当", "What type of role is that?", "脸谱", "What might red suggest?", "问角色类型和问颜色含义，要接住不同的细节。"],
    ["english.sflep-nine-lower-distinguish-an-offer-to-help-from-a-request", "听辨 Would you like me to 和 Would you like to 里的行动者", "9-76", "chat", "Would you like ~me to~ read it?", "Would you ~like to~ read it?", "说话人提议帮忙", "Yes, please read it to me.", "邀请对方行动", "Yes, I'll read it aloud.", "留意 me。没有 me 时，第二句邀请听者朗读。"],
    ["english.sh9-appendix-match-sentence-function-to-a-dialogue-slot-and-ending-mark", "按对话中要达成的目的选择句型及句末标点", "9-77", "school", "Ask about the ~start time~.", "~Tell~ us the start time.", "询问", "When does it start?", "告知", "It starts at six.", "直接问句用问号，陈述信息用句号。"],
    ["english.sh9-ideas-choose-a-statement-question-request-or-exclamation-by-its-english-purpose", "按陈述、提问、请求或感叹目的选择英语句式", "9-78", "school", "~Ask~ me to close the gate.", "~Express surprise~ at its size.", "请求", "Please close the gate.", "感叹", "What a huge gate!", "表达目的会改变句式和末尾标点。"],
    ["english.shanghai-wusi-nine-upper-distinct-certainty", "把英文民俗介绍改成与证据强度相符的语气", "9-79", "field", "One visitor ~reported~ a dance.", "~No date~ is given for its origin.", "所见来源", "A visitor described the dance.", "起源时间", "Its exact date is unclear.", "保留目击者和资料范围，不能补出无依据的年代。"]
  ].forEach(install);
  return labs;
})();
