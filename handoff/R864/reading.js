// Fictional classroom scenes. All numbers and clues stay independent of marked work.
const reading864Labs=(()=>{
  const {labs,lab,choose:C,range:R,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,ivory,paper,
    rect:b,dot:d,line:l,path:p,txt:t,place:at,repeat:r,tap,drag,grip,tree,person,card}=projectLabKit('reading864');
  const fit=(x,y,s,w=300,c=ink,n=16)=>t(x,y,s,c,Math.min(n,w/Math.max(1,Array.from(String(s)).reduce((a,z)=>a+(/[^\x00-\x7f]/.test(z)?1:/[MW@%]/.test(z)?.96:/[ iIl.,:]/.test(z)?.34:.65),0))));
  const bg=(c='#e8f1f1')=>b(0,0,360,200,c,0);
  const safe=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  const ellipse=(x,y,rx,ry,c,s='none')=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+c+'" stroke="'+s+'"/>';
  const red='#a7393a',navy='#2b5377',milk='#fff4da',violet='#6c548f',pale='#edf5f1';
  const em=(x,y,title,ss,w,n=15,c=ink)=>{
    const curr=safe(title?ss:ss.replaceAll('~','')),parts=curr.split('~');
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
  const bright='#f6bb3f',white='#fdfcf8',grape='#8a679a',lilac='#e5e0ef';
  const smile=(m,c=ochre)=>d(0,0,15,c,ink,1)+d(-5,-3,1.8,ink)+d(5,-3,1.8,ink)+p(m==='up'?'M-6 3Q0 12 6 3':m==='down'?'M-6 8Q0 0 6 8':'M-6 5L6 5','none',ink,1.9);
  const pet=(cat=false)=>p(cat?'M-15 0L-14-15L-5-10Q0-12 5-10L14-15L15 0Z':'M-14-7Q-25 12-12 7L-8-7M14-7Q25 12 12 7L8-7Z',cat?orange:brown,ink)+
    ellipse(0,2,14,13,cat?orange:'#cd994e',ink)+ellipse(0,7,8,5,milk)+d(-6,0,1.7,ink)+d(6,0,1.7,ink)+d(0,5,2.5,ink);
  const bird=()=>ellipse(1,3,13,10,blue)+d(8,-4,8,blue)+d(10,-5,2,paper)+d(11,-5,1,ink)+p('M14-6L21-3L15-2Z',orange)+p('M4 3Q-3-3-18 0Q-10 15 4 3',teal)+l(-1,11,-3,15,ochre);
  const cloud=()=>d(-9,0,6,white)+d(9,0,6,white)+d(0,-4,10,white)+b(-10,-3,20,9,white);
  const rain=()=>at(0,-4,cloud())+r(4,i=>l(i*7-9,6,i*7-14,14,blue,2.2));
  const umbrella=()=>p('M-17 0Q-14-23 0-16Q14-23 17 0Q8-4 0 0Q-8-4-17 0Z',coral,ink)+p('M0 0V14Q-5 20-8 13','none',ink,2);
  const sun=()=>r(8,i=>at(0,0,l(0,-13,0,-17,ochre,2),1,45*i))+d(0,0,10,bright,ochre);
  const snow=()=>d(0,6,12,white,navy)+d(0,-9,9,white,navy)+b(-11,-3,21,5,coral,1)+d(-3,-11,1,ink)+d(3,-11,1,ink)+p('M0-9L9-8L0-6Z',orange);
  const bike=()=>d(-10,6,8,sky,ink,1.8)+d(10,6,8,sky,ink,1.8)+p('M-10 6L-4-6H7L-10 6M7-10L11 6M-8-8H-2','none',coral,2.2);
  const bus=()=>b(-17,-13,34,23,orange,5,ink)+r(3,i=>b(-13+9*i,-9,7,9,sky,1))+r(2,i=>d(i?10:-10,10,5,ink)+d(i?10:-10,10,2,white));
  const box=()=>b(-14,-6,28,22,'#d2a270',1,brown)+p('M-14-6L-19-15H-3L0-6L5-15H19L14-6Z',gold,brown,1.5)+b(-4,-5,8,11,ivory,1);
  const door=()=>b(-11,-16,22,33,brown,1,ink)+b(-8,-13,16,30,gold,1)+d(5,5,2,ink)+l(-15,17,15,17,ink);
  const key=()=>d(-7,-6,8,gold,ochre,2)+d(-9,-8,3,paper)+p('M-2 0L12 14M4 8L9 4M9 12L14 8','none',ochre,4);
  const flag=()=>l(-8,15,-8,-15,navy,2)+p('M-8-15Q0-20 16-10L13 1Q3-8-8-3Z',orange)+l(-14,15,-2,15,navy,2);
  const star=()=>p('M0-17L5-6L17-5L8 3L11 15L0 8L-11 15L-8 3L-17-5L-5-6Z',gold,ochre,1.5);
  const jar=()=>b(-11,-11,22,26,sky,6,ink)+b(-10,-16,20,6,navy,2)+b(-8,0,16,11,teal,2);
  const lamp=()=>d(0,-4,12,gold,ochre,1.3)+b(-5,6,10,8,blue,2)+l(-6,9,6,9,white)+p('M0 4L-5-5L0-1L5-5L0 4','none',ochre,1.5);
  const gift=()=>b(-14,-6,28,22,coral,2,ink)+b(-16,-8,32,7,orange,1,ink)+b(-3,-8,6,24,gold,1)+p('M0-8Q-22-22-3-17L0-8Q4-26 12-15Q12-8 0-8',gold,ochre);
  const plant=()=>b(-9,4,18,13,orange,3,coral)+p('M0 4Q1-12-15-12Q-16 0 0 2Q-1-16 16-16Q15-2 0 0',jade)+l(0,4,0,-10,jade,2);
  const fish=()=>ellipse(2,1,13,9,orange)+p('M-9-1L-18-10V10L-9 3Z',coral)+d(8,-1,2,ink);
  const boat=()=>p('M-18 6H18L11 14H-10ZM0 3V-16L15 3Z',orange,ink)+p('M-3 2V-13L-12 2Z',white,navy)+l(-20,16,19,16,blue);
  const cap=()=>p('M-14 6Q-17-11 0-12Q13-13 13 4Z',blue,ink)+p('M-3 5L13 3L20 10Q10 14-3 5Z',teal,ink);
  const cake=()=>b(-15,-3,30,18,orange,4,ochre)+b(-15,3,30,6,white,0)+r(3,i=>l(-9+i*9,-3,-9+i*9,-11,teal,2)+d(-9+i*9,-14,2,orange));
  const glass=()=>r(2,i=>d(i*18-9,1,7,sky,ink,2))+l(-2,0,2,0,ink);
  const seat=()=>b(-12,-16,24,17,ochre,2,ink)+b(-15,0,30,6,gold,2,ink)+r(2,i=>l(i*20-10,6,i*20-10,16,brown,3));
  const bulb=()=>d(-6,4,10,orange)+d(6,4,10,coral)+p('M0-5Q-4-15 11-14Q11-8 0-5',jade)+l(-1,-4,-4,-11,brown);
  const pair=()=>person(-8,16,teal,.79)+person(9,16,navy,.73);
  const leaf=()=>p('M-14 14Q-18-13 14-14Q14 12-14 14',teal,ink)+l(-15,15,7,-7,jade);
  const raincoat=()=>p('M-7-14L-16-6L-12 0L-9-2L-11 15H11L9-2L12 0L16-6L7-14L1-10Z',gold,ink)+l(0,-10,0,15,ochre,1.3);
  const sail=()=>at(0,0,boat(),.94);
  const paint=()=>ellipse(0,0,17,12,milk,ochre)+r(4,j=>d(-11+7*j,j%2?-6:1,3,[blue,orange,teal,coral][j]))+d(5,6,3,ochre);
  const phone=()=>b(-12,-17,24,35,navy,4,ink)+b(-9,-14,18,25,sky,1)+d(0,14,1.6,white)+at(0,-2,place(),.48);
  const screen=()=>b(-17,-13,34,23,navy,2)+b(-15,-11,30,19,sky,1)+l(0,8,0,14,ink,4)+l(-8,15,8,15,ink,3)+at(0,-2,book(),.66);
  const parcel=()=>b(-13,1,26,14,brown,4)+p('M-13 0Q-4-5 13 1L12 6H-13Z',ochre)+r(3,j=>d(-7+j*6,4+j%2,1.4,gold));
  const props={phone,screen,parcel,night:()=>d(0,0,15,navy)+d(0,0,11,gold)+d(5,-3,10,navy),globe,book,clock,pin,mail,calendar,house,animal,kit,speaker,ball,drink,zoom,chart,music,who,place,
    smile:()=>smile('up',gold),sad:()=>smile('down',gold),calm:()=>smile('',gold),dog:()=>pet(),cat:()=>pet(true),
    bird,rain,umbrella,sun,snow,bike,bus,box,door,key,flag,star,jar,lamp,gift,plant,fish,boat,cap,cake,glass,seat,
    apple:bulb,pair,leaf,coat:raincoat,paint,tree:()=>tree(0,17,.87),sail};
  const prop=name=>{
    if(props[name])return props[name]();
    if(/^#/.test(name))return d(0,0,14,white,teal,1.6)+fit(0,5,safe(name.slice(1)),25,ink,15);
    throw Error('Unknown prop '+name);
  };
  // Cutaway illustrations refer to the selected piece of evidence, not to
  // a student's guess. Moving to another frame never overwrites the guess.
  const panel=(name,objects,k,x=12,y=7,direct=true)=>{
    let scene='';
    const view=(a,c)=>b(0,0,86,68,a,9)+b(0,44,86,24,c,8)+b(0,44,86,14,c,0);
    switch(name){
      case 'park':case 'field':case 'farm':case 'snow':
        scene=view('#cdeafa',name==='snow'?paper:'#aace99')+
          p('M0 43Q25 12 86 39V51H0Z',name==='snow'?'#e6f4fa':'#80bd9d')+tree(13,48,.79)+at(66,20,cloud(),.72);
        if(name==='farm')scene+=at(69,37,house(),.85);
        else if(name==='snow')scene+=r(5,i=>d(i*17+8,11+6*(i%2),2,white));
        else scene+=tree(73,47,.61);
        break;
      case 'rain':case 'night':
        scene=view(name==='rain'?'#819fb5':'#314974','#537a86')+at(24,19,cloud(),.83)+at(54,25,cloud(),1.28)+at(13,45,house(),.73);
        if(name==='rain')scene+=r(12,i=>l(10+i%6*14,22+15*(i%2),4+i%6*14,33+15*(i%2),paper,1.4));
        else scene+=d(68,15,9,gold)+d(72,12,9,'#314974')+r(5,i=>d(8+i*12,i%2?16:9,1.6,gold));
        break;
      case 'home':case 'class':case 'shop':case 'lab':
        scene=view('#ffe7c5','#c1844e')+b(9,7,32,26,sky,2,brown)+l(25,8,25,32,paper,2)+l(10,20,40,20,paper,2);
        scene+=name==='class'?b(47,9,34,24,jade,1,brown,2)+l(51,15,74,15,paper)+l(51,21,68,21,paper):
          name==='shop'?r(4,j=>b(48+8*j,6,8,14,j%2?paper:coral,3))+l(47,30,81,30,brown,3):
          name==='lab'?at(64,22,jar(),.72):at(66,24,clock(),.75);
        break;
      case 'town':case 'trip':
        scene=view(sky,'#7d8b98')+r(4,j=>{
          let h=22+(j%3)*8;
          return b(3+j*21,45-h,17,h,[grape,blue,teal,ochre][j],2)+r(4,u=>b(6+j*21+7*(u%2),49-h+8*Math.floor(u/2),4,4,milk,1));
        })+l(4,59,82,59,white,2,'9 4');break;
      case 'water':
        scene=view(sky,'#60adbb')+d(16,18,11,gold)+p('M0 38L18 27L38 35L62 16L86 38V44H0Z','#84ada1')+
          r(3,i=>l(6+i*27,53+i%2*6,23+i*27,53+i%2*6,paper,1.8));break;
      case 'stage':
        scene=view('#6a5a86','#af7854')+p('M0 5H86V12H0Z',red)+p('M0 4Q3-1 22 0L11 32L18 56H0ZM86 4Q83-1 64 0L75 32L68 56H86Z',coral)+ellipse(43,54,27,7,gold);break;
      case 'desk':case 'story':
        scene=view('#c8dcd8','#daa875')+b(11,6,64,49,ivory,3,brown)+r(5,i=>l(16,15+i*8,69,15+i*8,'#ccd8e3',1.4))+l(23,9,23,52,orange,1)+b(32,3,22,7,gold,2);break;
      default:throw Error('Unknown background '+name);
    }
    const objectsHere=objects.split(':');
    const foreground=objectsHere.length===1?at(42,39,prop(objectsHere[0]),1.2):
      at(27,42,prop(objectsHere[0]),.91)+at(60,38,prop(objectsHere[1]),.88);
    const drawing=at(x,y,scene+foreground+b(0,0,86,68,'none',9,navy,1));
    return direct?tap(0,2-k,drawing):drawing;
  };
  const text=v=>v.replaceAll('~','');
  const cell=(i,x,y,w,h,c,fill,label,size=14)=>tap(1,i,b(x,y,w,h,fill,8,c,1.4)+fit(x+w/2,y+h/2+5,safe(label),w-15,ink,size));
  function install([id,title,key,design,tiles,one,two,pass,miss,why]){
    const [chapter,k]=key.split('-').map(Number),props=tiles.split('/'),script=[one,two];
    if(props.length!==2||labs[id])throw Error(id);
    const order=(k+title.length+pass.length)%2,options=order?[miss,pass]:[pass,miss];
    if(chapter===19)return table(id,title,key,design,props,script,options,order,why,k);
    if(chapter===18)return compare(id,title,key,design,props,script,options,order,why,k);
    if(chapter===15)return timeline(id,title,key,design,props,script,options,order,why,k);
    if(chapter===16)return join(id,title,key,design,props,script,options,order,why,k);
    const scene=chapter===2?'故事':chapter===13?'人物':chapter===15?'计划':chapter===18?'对照':'记录';
    lab(id,title,'read864-'+key,'拖动黄钮回看两格'+scene+'，点选有依据的说法。可以先猜，再打开两格对读。',[
      R('回看线索',1,2,1,'格'),C('判断',options,(k+1)%2),C('阅读',['看单格','两格对读'],0)
    ],'核对依据',([frame,response,both],show)=>{
      const step=frame-1,hit=order===response,expand=both||show;
      const colors=show?(hit?[jade,mint]:[red,'#ffe5d6']):[ochre,milk];
      const branch=both||show?script.map(text).join(' '):text(script[step]);
      const art=bg('#e6f1ee')+panel(design,props[step],step,11,10)+
        b(107,10,242,68,white,10,'#b0c8c4')+
        r(2,i=>tap(0,i+1,b(110,13+i*32,236,30,i===step?milk:white,7,i===step?'#e6c78d':'none')+
          (i===step||expand?em(228,33+i*32,show||both,script[i],225,15):r(3,z=>d(216+12*z,28+i*32,3,'#83a3a4')))))+
        b(13,87,335,31,navy,15)+fit(58,107,scene+' '+frame+' / 2',81,white,14)+l(120,102,303,102,'#bad4db',5)+
        r(2,i=>tap(0,i+1,d(120+183*i,102,11,white)+fit(120+183*i,106,i+1,18,ink,13)))+grip(120+183*step,102,0,183)+
        r(2,i=>cell(i,12,124+37*i,336,33,i===response?colors[0]:'#bdd3d0',i===response?colors[1]:white,options[i],15));
      return [art,branch+' → '+options[response],(hit?'有依据。':'再查两格里的线索。')+pass+' '+why];
    });
  }
  function timeline(id,title,key,design,tiles,script,options,order,why,k){
    const marks=design.split('-')[1];
    const labels=['意向或猜测','事实或已确定'];
    lab(id,title,'read864-'+key,'逐条区分意向和事实。点标签给划线内容归类，点插图标出线索，再选择下方的摘要。',[
      C('第一条',labels,k%2),C('第二条',labels,1-k%2),C('摘要',options,order^(k%2)),C('聚焦',['第一条线索','第二条线索'],0)
    ],'核对时间和依据',([a,b2,v,focus],show)=>{
      const selected=[a,b2],good=selected.map((n,i)=>n===+marks[i]),hit=v===order;
      const f1=hit?jade:red,f2=hit?mint:'#ffe8dd';
      const upper=r(2,i=>{
        const y=i*59+4,n=selected[i],c=show?good[i]?jade:red:n?navy:ochre;
        return b(7,y,346,54,i===focus?milk:white,7,i===focus?ochre:'#b8cfca')+
          tap(3,i,d(31,y+27,19,n?sky:'#ffe6bb')+at(31,y+27,prop(tiles[i]),.85))+
          tap(3,i,em(197,y+20,true,script[i],280,14.5))+
          r(2,j=>tap(i,j,b(60+j*144,y+26,137,24,j===n?c:'#eff4f2',7)+fit(128+j*144,y+43,labels[j],126,j===n?white:ink,13)));
      });
      const lower=r(2,i=>tap(2,i,b(8,124+37*i,344,32,i===v?(show?f2:milk):white,7,i===v?(show?f1:ochre):'#b6cec6',1.5)+fit(180,145+37*i,safe(options[i]),325,ink,15)));
      const desc=script.map((x,i)=>'第 '+(i+1)+' 条 · '+labels[+marks[i]]).join('，');
      return [bg('#e5efef')+upper+lower,selected.map((n,i)=>(i+1)+' '+labels[n]).join('，')+'。'+options[v],(good.every(Boolean)&&hit?'记录与摘要都符合。':desc+'。')+options[order]+' '+why];
    });
  }
  // The connector is fixed. The two ports on the map let the learner
  // reverse a relation and discover which direction preserves the meaning.
  function join(id,title,key,design,tiles,clauses,options,order,why,k){
    const [a,b2]=design.split('/'),[label,kind]=tiles;
    const parallel=kind==='together',start=(k+label.length)%2,expected=(k+title.length)%2;
    if(!a||!b2||!kind)throw Error(id);
    const ends=expected?[b2,a]:[a,b2];
    lab(id,title,'read864-'+key,'回读两个片段。拖动黄色钮调换关系图的两端，再从底部挑一句解释，检查图和句子能否同时成立。',[
      C('片段',['前半句','后半句'],0),R('换位',0,1,start,'次'),C('解释',options,k%2)
    ],'核对句意',([focus,switchAt,pick],show)=>{
      const swapped=!parallel&&switchAt!==expected,correct=pick===order,fg=show?swapped?red:jade:navy;
      const art=bg('#e7f1f5')+
        r(2,i=>tap(0,i,b(8,5+32*i,344,30,i===focus?white:sky,7,i===focus?navy:'#c2dadc')+
          d(26,20+i*32,10,i===focus?navy:teal)+fit(26,24+i*32,i+1,14,white,12)+em(195,25+i*32,show||i===focus,clauses[i],286,15)))+
        l(83,88,277,88,fg,3)+
        r(2,i=>tap(1,1-switchAt,b(i?242:10,71,108,35,i?lilac:mint,7,fg)+fit(i?296:64,93,ends[(i+switchAt)%2],100,ink,14)))+
        (parallel?l(118,95,242,95,fg,2):p('M226 81L238 88L226 95','none',fg,2.5))+
        b(139,72,82,32,white,11,fg)+fit(180,93,safe(label),74,ink,13)+l(107,119,253,119,teal,4)+
        grip(107+146*switchAt,119,1,146)+r(2,i=>cellFor(i,pick,show,correct,options));
      const arrow=parallel?' ∥ ':' → ',describe=ends[switchAt]+arrow+ends[1-switchAt];
      return [art,describe+'。'+options[pick],(swapped?'两端对调后再读。':correct?'关系和解释都符合。':'关系图已对齐，再看解释。')+a+arrow+b2+'。'+why];
    });
  }
  function cellFor(i,pick,show,correct,options){
    return tap(2,i,b(10,135+i*32,340,29,i===pick?(show?correct?mint:'#ffe3dd':milk):white,7,i===pick?ink:'#acc4c7')+fit(180,155+i*32,safe(options[i]),323,ink,14.7));
  }
  // Both dated illustrations remain fixed while the two captions trade
  // places. The orange handle moves the whole pair in one operation.
  function compare(id,title,key,design,tiles,script,options,order,why,k){
    const initial=(script[1].length+k)%2,back=design.split('/'),clean=script.map(text);
    lab(id,title,'read864-'+key,'左边较早，右边较晚。拖动中间黄钮，给两幅图配上对应的说明，再选择前后对比能支持的结论。',[
      R('调换图注',0,1,k%2,'次'),C('结论',options,(k+1)%2),C('重读',['左图','右图'],0)
    ],'核对前后变化',([move,v,z],show)=>{
      const diff=move!==initial,correct=v===order,col=show?(diff?red:jade):navy;
      const images=r(2,i=>{
        const x=i?269:91,s=script[(i+Number(diff))%2],w=text(s).split(' ');
        let point=0;
        while(point<w.length-1&&w.slice(0,point+1).join(' ').length<=Math.ceil(text(s).length/2)+3)point++;
        const top=w.slice(0,point).join(' '),bottom=w.slice(point).join(' ');
        return tap(2,i,b(x-83,4,166,118,z===i?milk:paper,10,z===i?ochre:sky,1.3)+
          at(x-40,7,panel(back[i],tiles[i],0,0,0,false),.93)+
          fit(x+(i?59:-59),29,i?'2':'1',25,ink,17)+fit(x+(i?60:-60),51,i?'Later':'Earlier',38,ink,11)+
          b(x-78,73,156,45,white,6,col)+fit(x,91,safe(top),147,ink,14)+fit(x,109,safe(bottom),147,ink,14));
      });
      const rail=b(145,22,70,39,white,18,navy)+l(162,41,198,41,teal,5)+grip(162+move*36,41,0,36);
      const answers=r(2,i=>cell(i,9,127+35*i,342,31,i===v?col:sky,i===v?(show?correct?mint:'#ffe6dd':gold):paper,options[i],15));
      return [bg('#e5f0ed')+images+rail+answers,(z?'右图':'左图')+' · '+clean[(z+Number(diff))%2],(diff?'两张图注的时间先后颠倒了。':correct?'图注与结论都符合。':'图注正确，再核对结论。')+clean.join(' ')+' '+why];
    });
  }
  function table(id,title,key,design,tiles,script,options,order,why,k){
    const rows=design.split('/'),values=script.map(s=>s.split('/'));
    if(rows.length!==2||values.some(s=>s.length!==2)||tiles.length!==2)throw Error(id);
    const target=(title.length+k)%2,cols=target?[tiles[1],tiles[0]]:tiles;
    const data=values.map(t=>target?[t[1],t[0]]:t);
    lab(id,title,'read864-'+key,'看「'+tiles[0]+'」这一栏。分别点选上下两行的证据，核对两次是否都看对了栏，再用英语报告结果。',[
      C(rows[0],cols,k%2),C(rows[1],cols,1-k%2),C('报告',options,k%2)
    ],'检查比较依据',([u,v,j],show)=>{
      const edit=(i)=>[u,v][i],ok=j===order,both=u===target&&u===v;
      const art=bg('#f0f4ed')+b(8,5,344,112,white,7,'#ccd8da')+
        b(10,7,88,30,navy,5)+fit(54,28,'Compare',78,white,14)+
        r(2,c=>tap(0,c,b(100+126*c,7,124,30,c===target?jade:navy,5)+fit(162+c*126,28,cols[c],114,white,14)))+
        r(2,i=>{
          const y=39+i*39;
          return b(10,y,88,37,sky,4)+fit(54,y+24,rows[i],81,ink,14)+r(2,c=>{
            const chosen=edit(i)===c,yes=chosen&&c===target;
            return tap(i,c,b(100+c*126,y,124,37,chosen?show?yes?mint:'#ffddd0':milk:pale,4,chosen?show?yes?jade:red:ochre:'#d9e3dd',chosen?2:1)+fit(162+c*126,y+24,data[i][c],114,ink,15));
          });
        })+l(162+126*u,76,162+126*v,78,show?both?jade:red:orange,3)+
        r(2,i=>tap(2,i,b(9,124+i*36,342,32,j===i?(show?ok?mint:'#ffddd0':gold):white,7,j===i?ink:'#bad1ce')+fit(180,145+i*36,safe(options[i]),325,ink,15)));
      const summary=rows.map((name,i)=>name+' · '+cols[edit(i)]+' = '+data[i][edit(i)]).join(' / ');
      return [art,summary,(both&&ok?'两条依据和结论都符合。':both?'比较项相同，再算一算或读一遍。':'按 '+tiles[0]+' 对齐两行。')+options[order]+' '+why];
    });
  }

  [
    ["english.fltrp-wusi-seven-upper-distinct-diary-purpose", "依据英文志愿者日记判断服务动机和个人感受", "13-0", "park", "tree/smile", "I joined to ~help the park~.", "Afterwards I felt ~proud~.", "Purpose: help. Feeling: pride.", "Purpose: pride. Feeling: help.", "to help 交代参加动机，felt 后面才是当时的感受。"],
    ["english.pep-five-upper-original-help-changes-feeling", "找出让故事人物心情改变的一次帮助", "13-1", "class", "sad/book", "I felt ~lost~ in class.", "Jo shared her notes. What a ~relief~!", "Sharing the notes helped me feel better.", "I felt better before Jo helped.", "先找改变发生的时刻，再找紧接在它前的帮助。"],
    ["english.lujiao-pep-wusi-nine-whole-distinct-social-view", "从英文舞会场景区分人物当下感受与他人推测", "13-2", "stage", "pair/sad", "“She looks ~happy~,” he said.", "“I'm ~nervous~,” she whispered.", "She says she's nervous.", "She says she's happy.", "他人的外观判断和当事人的自述分开记录。"],
    ["english.feelings-speaker-text-clue", "用读到的动作和人物话语理解感受", "13-3", "night", "door/sad", "He ~stepped back~.", "“I'm ~afraid~ of the dark.”", "His words and movement suggest fear.", "He said he enjoyed the dark.", "后退和本人说出害怕形成相互支持的线索。"],
    ["english.pep-four-upper-original-story-evidence", "从人物看到的活动判断英语故事中的心情", "13-4", "park", "ball/smile", "I saw my friends ~playing ball~.", "“Let me ~join~!” I called.", "I seemed eager to play.", "I wanted everyone to stop.", "根据看到的活动和主动请求推断心情。"],
    ["english.solar-story-separate-setting-problem-and-proposed-idea", "从英语故事把场景条件、人物需要和提出的办法分开", "13-5", "rain", "rain/umbrella", "We were ~wet~ and needed cover.", "“Let's ~share my umbrella~.”", "The umbrella is a proposed solution.", "The umbrella caused the rain.", "雨是条件，遮雨是需要，共用雨伞是提议。"],
    ["english.renai8l-track-distinct-motives-under-the-same-english-action", "从同一社团行动中分辨几位同伴各自说明的动机", "13-6", "class", "book/pair", "Jo joined the club ~to read~.", "May joined ~to meet people~.", "May wanted new friends.", "May said she joined to read.", "同一活动可以有不同动机，按说话人分别记录。"],
    ["english.beijing-three-lower-explain-a-tidy-room-ending", "从英语找物故事里解释主人公最后为什么要整理", "13-7", "home", "kit/box", "I ~lost~ my pen three times.", "Now it has its ~own box~.", "I want to find it more easily.", "I plan to lose it more often.", "反复丢笔解释最后固定收纳位置的用意。"],
    ["english.read-feelings-after-a-change", "从英语对话里找出人物现在的心情", "13-8", "home", "sad/smile", "I was ~sad~ this morning.", "~Now~ I'm fine.", "I'm all right now.", "I'm still sad now.", "现在的心情要以 now 后面的信息为准。"],
    ["english.beijing-four-upper-locate-the-feeling-turn", "从英语找物故事中找出心情转好的那一刻", "13-9", "class", "kit/smile", "I worried about my ~lost bag~.", "“~Here it is~!” I smiled.", "Finding the bag brought relief.", "Losing the bag made me smile.", "根据找回时刻与微笑动作相邻来判断。"],
    ["english.read-feelings-from-mask-and-caption", "结合英语展签和面具造型辨认表现的感受", "13-10", "stage", "sad/sad", "The label reads “~Sad~”.", "The mask's mouth turns ~down~.", "The mask shows sadness.", "The label says the mask is joyful.", "展签文字和嘴角方向共同支持判断。"],
    ["english.pep-five-upper-original-deadline-worry", "从时间限制读出同伴在担心什么", "13-11", "town", "clock/bus", "The bus leaves ~in two minutes~.", "We are ~still at home~.", "We may be worried about missing it.", "We have already caught it.", "剩余时间很短，结合当前位置推测担忧。"],
    ["english.pep-five-upper-original-face-or-word", "核对表情猜想和本人说出的感受", "13-12", "class", "calm/smile", "“You look ~tired~.”", "“I'm just ~thinking~. I feel fine.”", "The speaker says they feel fine.", "The speaker confirms feeling ill.", "不要把旁人对表情的猜测当作本人确认。"],
    ["english.pep-five-upper-original-new-weather-reaction", "读出第一次遇到陌生天气时的反应", "13-13", "snow", "snow/star", "It was my ~first~ snow.", "“~Wow~! It's beautiful!”", "I was amazed.", "I sounded bored.", "第一次经历加上感叹语帮助判断反应。"],
    ["english.pep-five-upper-original-scene-feeling", "根据排练场景分别判断角色和宠物的感受", "13-14", "stage", "music/dog", "I ~loved~ the loud drum.", "My dog ~hid~ under a chair.", "I liked it. The dog may have felt afraid.", "My dog said it loved the sound.", "区分人的直接感受和从宠物动作作出的推测。"],
    ["english.yilin-5l-who-pedals", "跟着角色的座位变化分清骑车人与乘客", "13-15", "park", "bike/bike", "~Jo~ took the front seat and pedalled.", "~Al~ sat behind her.", "Jo rode. Al was the passenger.", "Al pedalled in front of Jo.", "座位和踩踏动作共同说明谁在骑车。"],
    ["english.yilin-5u-friendly-pass", "找出使球场上人物心情变化的那句话", "13-16", "field", "sad/smile", "I wanted to ~give up~.", "“~Try again~,” she said. I smiled.", "Her encouragement changed my mood.", "She told me to stop trying.", "抓住情绪改变前同伴说的关键话。"],
    ["english.fj6b-bye-p59", "从赠送纪念册的对话辨认心情", "13-17", "class", "gift/book", "“This album is ~for you~.”", "“I'll ~miss~ you so much!”", "The gift brought up feelings of parting.", "The receiver said the album was boring.", "miss 在告别情境中表达想念。"],
    ["english.fltrp-wusi-six-upper-distinct-bored", "依据英文场景区分感到无聊和感到有趣", "13-18", "home", "calm/book", "I was ~bored~ at home.", "Then I found an ~interesting~ book.", "The book caught my interest.", "I found the book boring.", "bored 是人的感受，interesting 描述引起兴趣的事物。"],
    ["english.she54-six-upper-distinct-celebration-caption", "把英文庆祝照片的活动信息和人物心情分别整理成提纲", "13-19", "stage", "cake/smile", "Photo: We ~cut a cake~.", "Caption: We felt ~proud~.", "Activity: cake. Feeling: pride.", "Activity: pride. Feeling: cake.", "把照片中能看到的动作和图注中写出的心情分栏。"],
    ["english.story-gift-recipient", "按故事人物的需要核对赠物计划", "13-20", "shop", "rain/umbrella", "Jo ~walks in the rain~ every day.", "We can give her an ~umbrella~.", "The gift fits her daily need.", "The gift proves Jo hates walking.", "日常需要能说明选礼物的理由，不能据此推断喜恶。"],
    ["english.yilin-6u-birthday-diary", "从生日聚会日记里找合影与心情的联系", "13-21", "home", "cake/pair", "I ~missed~ Dad on my birthday.", "He came for the ~photo~. I cheered.", "Dad joining us made me happy.", "I cheered because Dad never came.", "合影时父亲的到来连接前面的想念与后来的欢呼。"],
    ["english.fltrp-seven-lower-distinct-lift-spirits", "从英文娱乐短语判断心情变化的方向", "13-22", "stage", "sad/music", "The show ~cheered me up~.", "I went home ~smiling~.", "My mood improved.", "I became more upset.", "cheer up 表示情绪转好，结尾微笑提供第二条线索。"],
    ["english.fltrp-seven-upper-distinct-action-feeling", "从英文爱好故事中用动作描写推断人物心情", "13-23", "desk", "paint/clock", "I ~kept painting~ after dinner.", "I ~forgot the time~.", "I seem absorbed in painting.", "I stopped as soon as dinner ended.", "持续动作和忘记时间共同表现投入。"],
    ["english.fltrp-seven-upper-distinct-tea-paragraph", "把英语家庭饮茶问答接成有地点、人物和感受的短段", "13-24", "home", "drink/pair", "We had tea ~in the garden~.", "~Grandma and I~ felt relaxed.", "I enjoyed tea with Grandma in the garden.", "I drank tea alone in the kitchen.", "地点、同伴和感受都要保留。"],
    ["english.fltrp-wusi-seven-lower-distinct-adjective-opposites", "根据人物行为为英语性格形容词寻找反义词", "13-25", "class", "pair/kit", "Jo ~shared~ her lunch.", "Ben ~kept it all~ for himself.", "Generous contrasts with selfish.", "Both actions show equal generosity.", "从是否愿意分享判断两个评价词的反义关系。"],
    ["english.fltrp-wusi-seven-upper-distinct-feelings-and-events", "依照英文事件选出符合语境的情绪形容词", "13-26", "stage", "clock/smile", "I'd waited ~all year~.", "My team ~finally won~!", "I felt excited.", "I felt bored by waiting for nothing.", "长期期待的事情终于发生，结合感叹号判断情绪。"],
    ["english.fltrp-wusi-seven-upper-distinct-simple-life", "对照英文人物报道中生活方式的变化与作者总结的体会", "13-27", "town", "bus/tree", "She left the city for a ~farm~.", "“I learned ~patience~,” she said.", "The move is an event. Patience is a lesson.", "Patience is the name of a city.", "生活地点的变化是事实，人物总结的体会另列。"],
    ["english.infer-animal-story-view-from-action-and-context", "根据行为与情境推断动物故事里人物的看法", "13-28", "park", "bird/tree", "Lee saw a ~nest~.", "He ~walked around~ the tree quietly.", "He may have wanted to avoid disturbing it.", "He was trying to make a loud noise.", "绕行、轻声与鸟巢的位置共同支持一种解释。"],
    ["english.infer-what-a-story-character-values-from-a-choice", "从选择和话语中推断故事人物看重什么", "13-29", "home", "gift/pair", "She chose ~time with Dad~ over a toy.", "“I want to be ~together~.”", "She values being with him.", "She said the toy mattered more.", "在选择和本人解释中寻找同一条价值线索。"],
    ["english.sflep-seven-lower-place-an-unspoken-thought-before-a-change-of-action", "从前后动作推选贴合当时心情的英文内心独白", "13-30", "stage", "sad/smile", "I ~shook~ before my turn.", "They ~clapped~. I smiled.", "Afterwards: “What a relief!”", "Afterwards: “My turn hasn't come.”", "给内心独白安放正确的时间，结尾已经演完。"],
    ["english.she54-seven-upper-distinct-emotion-clue-map", "在英文情节图里用动作线索推断心情变化", "13-31", "park", "sad/dog", "I ~searched~ for my puppy in tears.", "I ~hugged~ him and laughed.", "I went from worry to joy.", "I was angry when I found him.", "落泪寻找和拥抱欢笑分别对应情节前后。"],
    ["english.she54-seven-upper-distinct-picture-shift", "沿英文组图找出人物面对挑战时的态度变化", "13-32", "field", "flag/star", "“It's ~too hard~,” she said.", "She tried again. “~I can do it~!”", "She grew more confident.", "She gave up after one try.", "由自我否定到肯定，且出现再次尝试的行动。"],
    ["english.trace-an-escalating-request-across-scenes-of-a-play", "在英文短剧中追踪一名角色的要求如何随场次变化", "13-33", "stage", "drink/seat", "Scene 1: “~Water~, please.”", "Scene 2: “May I ~sit~?”", "A drink first, then a seat.", "A seat first, then a drink.", "按场次更新同一角色的要求。"],
    ["english.yilin-seven-lower-distinct-continue-story", "给英文奇幻故事续写与人物变化一致的下一步", "13-34", "story", "sad/pair", "The giant ~used to shout~.", "Now he ~listens~ to every child.", "He may ask what they think next.", "He has never changed his ways.", "续写应承接最近已经发生的变化。"],
    ["english.yilin-seven-lower-distinct-proud-focus", "在英文户外反思中辨认自豪的原因与专注的对象", "13-35", "field", "flag/tree", "I felt ~proud~ of reaching the top.", "On the path, I ~watched my steps~.", "The climb was a source of pride.", "The steps were my only achievement.", "把上山过程中的注意对象与到达后的成就分开。"],
    ["english.yilin-seven-lower-distinct-returning-school", "从英文宠物书信判断人物即将离开时的心情", "13-36", "home", "dog/kit", "“I'll ~leave~ tomorrow, Spot.”", "“I'll ~miss~ our walks.”", "The writer is sad to part.", "The writer never liked walking with Spot.", "在离别信中结合将来离开和舍不得的活动判断感受。"],
    ["english.fltrp-eight-lower-distinct-dual-feeling", "根据英语工作回忆区分相伴的两种心情", "13-37", "shop", "clock/smile", "Long days made me ~tired~.", "I was also ~proud~ of my work.", "I felt tired and proud.", "Pride meant I was never tired.", "also 说明两种感受可以同时存在。"],
    ["english.fltrp-eight-lower-distinct-storm-off", "从英语短语 storm off 读出离开时的情绪", "13-38", "class", "speaker/door", "They ~argued~ over the poster.", "Ben ~stormed off~.", "Ben left angrily.", "A real storm carried Ben away.", "根据争吵场景理解短语 storm off。"],
    ["english.fltrp-eight-upper-distinct-screen-shift", "从英语周末谈话中读出感受如何随活动而变", "13-39", "park", "calm/ball", "Waiting was ~boring~.", "Playing was ~great fun~.", "The activity changed how I felt.", "I liked the wait better.", "将评价词分别接回等待和玩球。"],
    ["english.good-read-use-a-stable-reference-to-check-a-characters-size-impression", "用共同参照核对角色说的变大与场景实际显示的变化", "13-40", "desk", "#4/#4", "“It looks ~bigger~ now.”", "Both photos show ~4 cm~ on the ruler.", "It looks bigger but measures the same.", "It has doubled in length.", "同一标尺下的读数能检验视觉感受。"],
    ["english.kepu8-lower-evaluate-progress-in-cultural-reading", "用读懂人物意图的例证核对英语文化阅读自评", "13-41", "story", "book/speaker", "I said I could explain her ~purpose~.", "I pointed to her words: “~To share~.”", "The quotation supports my claim.", "I provided no evidence at all.", "自评要有作品中的具体例子支持。"],
    ["english.kepu8-lower-switch-feeling-adjectives-with-subject", "改换英语主语时判断感受形容词的词尾", "13-42", "stage", "music/smile", "The show was ~exciting~.", "I was ~excited~.", "The show excited me.", "The show was the person who felt it.", "这里 ing 形容事物引起的感受，ed 形容人的状态。"],
    ["english.pep-eight-lower-distinct-retelling-conflict", "用英文争执回忆区分无意损坏与故意冒犯的推测", "13-43", "home", "jar/sad", "“You ~meant~ to break it!”", "“It ~slipped~,” she said.", "She says it was an accident.", "She admitted doing it on purpose.", "指责和当事人的解释不同，别把指责当作已证事实。"],
    ["english.pep-eight-upper-distinct-decision-cost", "从英文小说对话读出人物决定的代价与保留的目标", "13-44", "trip", "kit/book", "“I'll ~miss the trip~.”", "“But I'll ~finish my book~.”", "The trip is the cost. Writing is the goal.", "The book is the goal she abandoned.", "牺牲的是旅行，保留的是写完书的目标。"],
    ["english.she54-eight-upper-distinct-shrinking-pool", "用英语叙事中的环境变化解释角色节水与出发准备", "13-45", "field", "sun/kit", "The well was ~almost dry~.", "We ~saved water~ and packed to leave.", "The shortage shaped our plans.", "Rain had filled the well.", "把环境变化和随后行动接成因果线索。"],
    ["english.yilin-eight-upper-distinct-learner-biography", "根据英语传记中早年经历辨认自学方式和动机", "13-46", "desk", "book/paint", "She wanted to ~draw maps~.", "She ~taught herself~ from books.", "Maps were the goal. Books were the method.", "A teacher drew everything for her.", "want 表示动机，taught herself 指自学。"],
    ["english.yilin-eight-upper-distinct-lesson-at-end", "用英文叙事末尾的角色变化识别意外结局", "13-47", "stage", "seat/music", "He came ~as a guest~.", "In the end he ~led the band~.", "The guest became a performer.", "He stayed in his seat all evening.", "结尾意外在于角色身份发生了转变。"],
    ["english.yilin-eight-upper-distinct-scene-sound", "从英文经历短文中的声音和情绪词辨认场景变化", "13-48", "night", "speaker/door", "From outside came a ~cheer~.", "Inside, a ~whisper~ made me uneasy.", "The mood changed as I went inside.", "It was loud and joyful in both places.", "将两处声音和心理感受放回各自场景。"],
    ["english.yilin-eight-upper-distinct-surprising-result", "用英文 surprised 结构分别标记感受者与引起感受的结果", "13-49", "class", "chart/smile", "~May~ was surprised", "by ~the result~.", "May felt it. The result caused it.", "The result felt surprised by May.", "was surprised 的主语是感受者，by 后面是触发因素。"],
    ["english.bnu-nine-upper-anchor-stage-notes-to-feeling-clues", "按主持活动的三个阶段摘录英文情绪词与原文线索", "13-50", "stage", "sad/smile", "~Before~ hosting: nervous. During: calm.", "~Afterwards~: proud.", "Nervous, then calm, then proud.", "Calm, then proud, then nervous.", "按主持前、中、后三个时间标记整理感受。"],
    ["english.bnu-nine-upper-explain-why-an-apparent-refusal-raises-demand", "依据英文小说中的迟疑与追问解释他人为何更想争取机会", "13-51", "story", "calm/speaker", "“~Maybe~,” she answered.", "“~Please let me try~!” he insisted.", "Her hesitation made him ask again.", "He immediately gave up his chance.", "回答并未完全拒绝，追问体现继续争取。"],
    ["english.fl54-nine-match-a-feeling-to-the-action-in-a-weekly-plan", "用英语把感受、触发条件和一周计划对应起来", "13-52", "class", "sad/calendar", "I feel ~nervous~ before speaking.", "This week I'll ~practise with Jo~.", "Speaking is the trigger. Practice is the plan.", "Jo is the only cause of my nerves.", "找引发情绪的条件，再对应未来一周的行动。"],
    ["english.fltrp-wusi-nine-distinct-email-emotion", "从英语短邮件的前后句选择能解释情境的感受词", "13-53", "desk", "mail/smile", "I thought the file was ~lost~.", "Your email had a ~copy~!", "I felt relieved.", "Your email made the loss certain.", "联系前后情况，失而复得符合松一口气的语境。"],
    ["english.fltrp-wusi-nine-distinct-explorer-question", "从英文旅行家传记开头找出由阅读转向实地求证的动机", "13-54", "trip", "book/place", "He ~read~ about a hidden path.", "He went there ~to see for himself~.", "He wanted to check what he had read.", "He made the trip to avoid checking.", "to see for himself 明确给出从阅读走向实地的原因。"],
    ["english.fltrp-wusi-nine-distinct-feeling-puzzle", "用英语形容词的拼写和搭配双重核对情绪词", "13-55", "class", "book/sad", "The test is tomorrow.", "I'm ~worried about~ it.", "I'm worried about the test.", "I'm worryed of the test.", "worry 变 worried 时改 y 为 i，此处与 about 搭配。"],
    ["english.lujiao-pep-wusi-nine-whole-distinct-concert", "依据英文音乐会回忆梳理曲序和心情变化", "13-56", "stage", "music/smile", "The ~first~ piece made me calm.", "The ~last~ one filled me with joy.", "I felt calm before feeling joyful.", "I felt joyful before the quiet opening.", "先按曲序定位，再记录各自的感受。"],
    ["english.lujiao-pep-wusi-nine-whole-distinct-dissatisfaction", "从英文戏剧开场的日常抱怨辨认人物期望", "13-57", "stage", "clock/sad", "“It's ~late again~!”", "“Can't we start ~on time~?”", "The speaker wants an earlier start.", "The speaker is asking for more delay.", "根据抱怨和反问推断人物希望准时开始。"],
    ["english.lujiao-pep-wusi-nine-whole-distinct-hardship", "用英文时间提示和劳动细节推断人物生活变化", "13-58", "farm", "sun/clock", "She ~used to~ sleep until nine.", "Now she ~feeds hens at six~.", "Her day starts earlier now.", "She starts three hours later now.", "用以前和现在的具体劳动时间比较。"],
    ["english.lujiao-pep-wusi-nine-whole-distinct-history", "按英文地方史叙述还原城市角色怎样变化", "13-59", "town", "boat/bus", "Long ago it was ~a fishing port~.", "Today it is ~a transport centre~.", "Its role has changed.", "Its only role today is fishing.", "时间标记区分历史角色和当前功能。"],
    ["english.pep-nine-upper-distinct-life-place-cause", "根据英文生平片段区分地点转换和回乡原因", "13-60", "trip", "bus/house", "She studied ~in town~.", "She ~returned home to teach~.", "Teaching explains her return.", "She left home to retire.", "地点变化与返回目的分开定位。"],
    ["english.pep-nine-upper-distinct-music-response-chain", "从英文音乐会回忆连接曲目、听感与情绪变化", "13-61", "stage", "music/clock", "The slow opener ~calmed~ me.", "The quick ending ~excited~ me.", "The tempo and my mood both changed.", "The concert ended with the slow opener.", "开头与结尾的速度变化和感受各有线索。"],
    ["english.sh9-family-infer-a-poems-unspoken-message-from-specific-acts", "从英文诗歌中的具体行动判断未直接说出的关心", "13-62", "home", "night/coat", "At night he ~covered me~.", "He left ~without a word~.", "The action may show care.", "Silence proves he did not care.", "具体照顾行动可以传达没有直接说出的关心。"],
    ["english.sh9-great-connect-a-personal-quality-judgement-to-a-specific-action", "用具体行为支持英语人物性格评价", "13-63", "town", "kit/pair", "Jo ~returned~ a stranger's wallet.", "She ~refused a reward~.", "Her actions suggest honesty.", "She kept the wallet for herself.", "用返还和拒绝报酬的动作支撑人物评价。"],
    ["english.sh9-twain-read-the-contrast-between-a-cheerful-setting-and-a-character-s-private-reaction", "用英语叙事对照明快环境与人物当时的感受", "13-64", "park", "sun/sad", "The sun shone. Birds ~sang~.", "I ~missed~ home terribly.", "A bright scene contrasts with sadness.", "The sun proves I was happy.", "描写环境与表达情绪未必方向相同。"],
    ["english.shanghai-wusi-nine-upper-distinct-community", "从英文旅行博客的待客细节推断作者感受", "13-65", "home", "drink/smile", "They ~saved me a seat~ and poured tea.", "I felt ~at home~.", "Their welcome made me comfortable.", "I was ignored throughout the visit.", "把待客动作与作者的直接感受对应。"],
    ["english.she54-nine-lower-sports-story", "沿运动经历的关键事件读出人物的信心变化", "13-66", "field", "ball/star", "I ~missed~ my first shot.", "After scoring, I felt ~ready~ to try again.", "Scoring restored some confidence.", "I refused to try after scoring.", "以进球为关键事件核对前后信心。"],
    ["english.yilin-nine-upper-distinct-calligraphy-body-cue", "从英文书法随笔的身体反应读出心理变化", "13-67", "desk", "paint/calm", "I held the brush ~too tightly~.", "My hand ~relaxed~ as I wrote.", "The movement suggests I grew calmer.", "My grip grew tighter with every line.", "从握笔的身体变化推测心理变化，保留适度语气。"]
  ].forEach(install);
  [
    ["english.fltrp-eight-lower-distinct-explorer-result", "在英语探索者故事里核对原计划与实际结果", "15-0", "trip-01", "place/boat", "I ~planned~ to cross the sea.", "We ~reached~ the island on foot.", "The plan and the actual route differ.", "We sailed to the island.", "plan 是原先打算，on foot 交代实际方式。"],
    ["english.jieli5b-review-separate-dated-past-action-from-tomorrows-plan-and-a-standing-preference", "汇总一篇同时含已做、明天计划和长期喜好的日记", "15-1", "class-10", "book/calendar", "I ~read~ daily. I ~finished~ a story.", "~Tomorrow~ I hope to start a new one.", "I finished one story and plan another.", "I completed both stories today.", "习惯与已经完成的事有事实依据，明天的行动仍是打算。"],
    ["english.sh9-better-me-separate-a-posters-reported-event-from-their-feared-outcome", "区分英语求助帖中已发生的事与发帖人担心的未来", "15-2", "class-10", "book/sad", "I ~lost~ the notes.", "I ~fear~ I may fail.", "The loss is real. Failure is uncertain.", "I have already failed.", "担心未来会发生的事，不能直接写成已发生。"],
    ["english.beijing-three-upper-mark-a-pet-drawing-as-real-or-wished-for", "用 I have 和 I want 分开已有宠物与愿望", "15-3", "home-10", "fish/dog", "I ~have~ a fish.", "I ~want~ a dog.", "I own a fish and hope for a dog.", "I own both animals.", "have 表示已经有，want 表示想要。"],
    ["english.jieli6b-plan-p19", "辨别假期计划与已完成的旅行", "15-4", "trip-01", "place/bus", "I ~plan to visit~ York.", "I ~went~ to Bath last week.", "Bath is the completed trip.", "York is the completed trip.", "核对动词形式与 last week。"],
    ["english.recommend-class-monitor-with-a-duty-and-checkable-action", "用岗位职责、已做的事和可核对的承诺作竞选说明", "15-5", "class-11", "book/calendar", "As monitor, I ~kept~ the class log.", "I ~signed up~ for Monday's duty.", "I kept a log and accepted future duty.", "Monday's duty is already over.", "承诺已经登记，承诺的行动仍在将来。"],
    ["english.separate-a-gift-plan-from-a-purchase", "区分英文礼物故事中的打算与已做的事", "15-6", "shop-01", "gift/book", "I ~wanted~ to send a toy.", "I ~sent~ a book.", "The book was sent.", "The toy was sent.", "wanted to 表示原打算，过去式 sent 给出结果。"],
    ["english.check-story-action-against-a-promise", "用后来发生的事核对英文故事中的承诺", "15-7", "class-11", "speaker/book", "I ~promised~ to return the book.", "I ~returned~ it on Monday.", "The promise was kept.", "The promise was forgotten.", "说出承诺和归还都是已发生的动作，要用第二条检验是否兑现。"],
    ["english.follow-an-english-plan-to-keep-give-or-reuse-items", "从英语旧物计划读出保留、赠送和改作他用", "15-8", "home-00", "coat/kit", "I ~plan~ to keep the cap and give away the coat.", "The old shirt ~could become~ a bag.", "The bag is a reuse idea.", "The shirt is already a bag.", "保留、赠送和改作他用都处在设想中。"],
    ["english.beijing-four-lower-keep-a-story-animals-current-and-wanted-clubs-apart", "从英语动物自述分清已加入和想加入的社团", "15-9", "field-10", "bird/fish", "I ~joined~ the Flying Club.", "I ~want to join~ the Swimming Club.", "Flying is my current club.", "I have joined both clubs.", "动物自述中，已加入和想加入要分栏。"],
    ["english.pep-four-upper-original-change-plan", "读出天气对话里最后达成的替代计划", "15-10", "rain-01", "ball/book", "“~Shall~ we play outside?”", "“It's wet.” We ~agreed~ to read.", "Reading was the final choice.", "Outdoor games were confirmed.", "第一项是提议，第二条才写明双方最后同意的事。"],
    ["english.pep-four-upper-original-extra-task", "读出英语服务讨论中新增而未替换的任务", "15-11", "park-11", "tree/kit", "We ~agreed~ to water the trees.", "We ~also accepted~ litter duty.", "Both jobs are on our list.", "The second job replaced the first.", "also 表示增加，两项都已认领。"],
    ["english.pep4-community-keep-current-place-apart-from-the-next-place-to-visit", "区分英文对话中的当前站点和提议去看的地点", "15-12", "trip-10", "bus/place", "We're ~at the bus stop~.", "“~Shall we visit~ the park?”", "The park is a suggestion.", "We have arrived at the park.", "所在位置和接下来提议去的地点分开。"],
    ["english.pep4-family-distinguish-a-next-day-plan-from-a-finished-story-event", "复述漫画结尾时分清已经发生的事和明天的提议", "15-13", "home-10", "cake/paint", "We ~made~ a cake.", "“~Let's~ paint tomorrow.”", "The cake is done. Painting is proposed.", "We painted and baked yesterday.", "made 表已做，Let's 加明天的时间提出后续活动。"],
    ["english.ask-about-planned-chores", "按人物问答计划做的家务", "15-14", "home-00", "drink/coat", "Jo ~plans~ to wash the cups.", "I ~hope~ to wash clothes.", "Jo plans to do the cups.", "I washed the cups for Jo.", "先分清人物，再保留尚未实施的动作。"],
    ["english.beijing-five-lower-give-time-and-action-for-tomorrows-checklist", "把明天要做的事和时刻配成英语待办清单", "15-15", "desk-00", "clock/book", "~Plan~: read at nine tomorrow.", "~Plan~: write at ten.", "Reading comes before writing on the list.", "Writing is set for nine.", "待办事项有时刻，仍须区分计划与完成记录。"],
    ["english.beijing-five-lower-order-first-try-present-effort-and-dream", "从英语梦想自述分出初次体验、当前坚持和未来心愿", "15-16", "stage-10", "music/star", "I ~started~ at five and ~still practise~.", "I ~dream~ of leading a band.", "Practice is real. Leading is my dream.", "I already lead the band.", "第一条同时含过去的开始与现在的坚持。"],
    ["english.beijing-five-lower-separate-the-givers-hope-from-the-unseen-reaction", "读英语送礼故事时分清送礼人的希望和收礼人的实际反应", "15-17", "home-01", "gift/smile", "I ~hoped~ she'd like the gift.", "She ~smiled~ and thanked me.", "Her smile was an observed response.", "I only imagined her smile.", "希望是送礼人的预期，微笑和致谢是收到礼物后的实际反应。"],
    ["english.jieli5a-festival-separate-a-wish-in-a-letter-from-an-action-in-a-story-scene", "把故事中来信的愿望与后来实际做的事分开", "15-18", "home-01", "mail/house", "“I ~wish~ I could visit,” Jo wrote.", "Jo ~came~ in May.", "The visit happened later.", "The letter alone completed the visit.", "把来信表达的愿望和五月的行动分开。"],
    ["english.jieli5b-sign-record-the-response-to-a-reminder-without-inventing-follow-through", "分别登记回答提醒的话和后来实际做的事", "15-19", "class-11", "speaker/book", "I ~said~ I'd bring it.", "I ~left~ the book at home.", "I replied but didn't bring it.", "My reply proves I brought it.", "答应带书确实说过，实际行动却不一致。"],
    ["english.jieli5b-visit-plan-link-two-stated-interests-to-spoken-venue-evidence", "把两项兴趣和已确认的城市设施配成来访计划", "15-20", "town-10", "book/calendar", "Town ~has~ a library and an art room.", "Jo ~hopes~ to read and paint there.", "The places exist. The visit is a plan.", "Jo has visited both rooms.", "设施存在只说明计划有相应条件。"],
    ["english.pep5b11-plan-p27", "区分节日中谁打算做哪件事", "15-21", "home-00", "cake/gift", "Ben ~wants~ to bake for the festival.", "Ann ~hopes~ to wrap gifts.", "Ben plans food. Ann plans gifts.", "Ann already baked for Ben.", "对照人物和各自打算。"],
    ["english.yilin-5l-family-gift", "分开节日礼物的原计划与家人的回答", "15-22", "home-01", "gift/book", "I ~planned~ to give Dad a tie.", "Dad ~said~, “A book, please.”", "Dad asked for a book.", "Dad confirmed he had received a tie.", "家人已经作出回答，不能由此推出礼物已经送达。"],
    ["english.yilin-5l-help-or-hinder", "对照角色承诺和后来实际发生的事", "15-23", "home-11", "clock/door", "“I'll be back at six,” I ~promised~.", "I ~arrived~ at seven.", "I arrived an hour late.", "I arrived as promised.", "承诺和到达都可以查证，两者时间相差一小时。"],
    ["english.jieli6a-distinguish-suggestions-from-actions-in-a-class-discussion", "分清英语讨论中的多条建议与已经做过的事", "15-24", "class-01", "paint/box", "We ~could~ paint the box.", "We've ~already cleaned~ it.", "Cleaning is done. Painting is optional.", "Both jobs are already done.", "could 提建议，already cleaned 说明已经完成。"],
    ["english.jieli6a-identify-the-last-workable-route-after-a-delay", "读英语迟到说明时找出原计划受阻后实际采用的方式", "15-25", "town-01", "bus/bike", "I ~planned~ to take the bus.", "I missed it and ~cycled~.", "Cycling was the actual way to school.", "I caught the planned bus.", "前面的计划受阻，实际采用的方式在后面。"],
    ["english.pep-six-upper-original-reply-outcome", "从回信中辨认尝试后的真实结果", "15-26", "class-01", "book/smile", "I ~hoped~ the new method would help.", "I ~tried~ it and ~remembered~ more.", "The reply reports an improvement.", "Nobody tried the method.", "回信中既有尝试，也有尝试后具体的结果。"],
    ["english.she54-six-upper-distinct-reading-plan-log", "分清英语阅读计划中的目标和阅读日志中的实际进度", "15-27", "desk-01", "#6/#4", "My ~goal~ is six books.", "My log ~shows four~ finished.", "Two books remain to reach the goal.", "I exceeded my goal by two.", "用日志中的实绩对照目标，不能把目标当完成数。"],
    ["english.yilin-6l-two-balls", "区分取回球的目标和意外收获", "15-28", "park-01", "ball/key", "We ~wanted~ our ball back.", "We ~found~ a key instead.", "The key was an unexpected find.", "The key was our original goal.", "instead 表示实际发现不同于原目标。"],
    ["english.fltrp-seven-upper-distinct-planting-plan", "在英语植树节计划中区分植物价值与本人打算", "15-29", "park-10", "tree/plant", "Trees ~give~ us shade.", "I ~plan~ to plant one in March.", "Shade is a benefit. Planting is a plan.", "I have already planted a tree.", "植物价值是一般信息，本人的具体行动还未完成。"],
    ["english.pep7-clubs-distinguish-stated-activities-from-promoted-benefits", "分清社团招募卡列出的活动和宣传里期待的收获", "15-30", "class-10", "book/smile", "Our club ~meets~ on Fridays.", "We ~hope~ you'll grow in confidence.", "The meeting time is fixed.", "Confidence is guaranteed.", "招募卡的固定安排和期待收益不同。"],
    ["english.sflep-seven-lower-sort-a-profile-into-challenge-support-and-achievement", "从英文人物海报分出挑战、成功助力和已经取得的成绩", "15-31", "stage-11", "pair/star", "I ~trained~ with Jo after failing.", "I finally ~won~ a place.", "The place was earned after help.", "I only hoped for a place.", "按挑战、同伴支持和已获结果读海报。"],
    ["english.she54-seven-lower-distinct-animal-plan", "在英文野生动物对话中分辨眼前困难和下一步打算", "15-32", "park-10", "bird/speaker", "This bird ~cannot fly~.", "We ~plan~ to tell the park staff.", "The call is still a plan.", "The park staff have already arrived.", "现状有观察依据，打算联系不表示对方已到。"],
    ["english.tell-an-english-menu-suggestion-from-the-dish-the-customer-accepts", "用英文对话区分提议、备选和已经同意的菜品", "15-33", "home-01", "apple/drink", "“~Maybe~ apples? Or cake?”", "We ~agreed~ on tea.", "Tea was agreed on.", "Cake was the final agreement.", "最初两个候选均未获明确确认。"],
    ["english.fltrp-eight-lower-distinct-plan-results", "核查英语公益故事中的目标、现有能力和最终筹集量", "15-34", "shop-01", "#50/#42", "Our ~target~ is fifty books.", "We can hold sixty. We ~collected 42~.", "We collected eight fewer than planned.", "Sixty books were collected.", "容量、目标、已经募集的数量各不相同。"],
    ["english.fltrp-eight-lower-distinct-service-fallback", "为英语助人日计划中的具体困难选择备选安排", "15-35", "rain-10", "rain/house", "The field ~is flooded~.", "We ~could~ move the event inside.", "Moving indoors is a backup idea.", "The event already took place indoors.", "场地情况已知，备选方案仍在讨论。"],
    ["english.fltrp-eight-upper-distinct-carriage-start", "从英文车厢叙事中锁定原先期待与第一次打断", "15-36", "trip-01", "book/clock", "I ~hoped~ to read on the train.", "A call ~interrupted~ me first.", "The call broke into the plan.", "The call was the goal of the trip.", "辨认计划和第一次出现的打断。"],
    ["english.fltrp-eight-upper-distinct-character-gift", "从英文书评中区分角色希望得到和已经表现出的品质", "15-37", "story-01", "star/pair", "The hero ~wanted~ to be brave.", "He ~helped~ a frightened child.", "He showed kindness in action.", "He never helped anyone.", "愿望不能代替品质证据，评价要联系实际行动。"],
    ["english.job-now-versus-dream", "区分英语对话中的当前活动与职业愿望", "15-38", "class-10", "paint/house", "I'm ~drawing~ a house now.", "I ~dream~ of being an architect.", "Drawing is current. The job is a dream.", "I work as an architect now.", "现在进行时描述眼前动作，dream of 引出愿望。"],
    ["english.kepu8-lower-separate-future-predictions-from-history", "区分英语通信短文中的历史事实与未来预测", "15-39", "desk-10", "mail/speaker", "People ~used~ letters in the past.", "Future devices ~may change~ again.", "The change is a prediction.", "The future has already happened.", "used 是过去的事实，may 为预测留有余地。"],
    ["english.kepu8-money-separate-accepted-intended-and-recorded-payment", "区分店家接受、顾客打算和已经记账的支付方式", "15-40", "shop-01", "kit/chart", "Cards accepted. I ~intend~ to pay by card.", "Receipt: ~cash paid~.", "The receipt confirms cash.", "Card acceptance proves I used a card.", "第一条待判定的是个人意向。店铺接受卡不等于本次刷卡。"],
    ["english.pep8-communicate-keep-an-invitation-offer-conditional-until-accepted", "区分邀请函提出的有条件安排与已确认的承诺", "15-41", "rain-01", "rain/mail", "We ~might~ meet if it stays dry.", "Ann has ~confirmed~ her indoor talk.", "Ann's talk is confirmed.", "The outdoor meeting is certain.", "if 保留前提，明确确认的讲座另列。"],
    ["english.pep8-distinguish-an-interrupted-intention-from-a-completed-action", "辨认英语故事中被打断的打算", "15-42", "home-01", "book/speaker", "I ~meant to~ read.", "The phone ~rang~ as I sat down.", "A call interrupted my intention.", "The story says I finished the book.", "打算阅读与读完整本书不能混为一谈。"],
    ["english.personal-plan-trace-needed-precondition-and-contingency", "用英语计划表串起目标、前置任务和备用方案", "15-43", "trip-00", "place/bus", "Before the walk, we ~plan~ to get a map.", "If it rains, we ~may~ take a bus.", "The map comes first in the plan.", "The bus trip is already complete.", "准备事项和有条件的备选安排都没有实施记录。"],
    ["english.plan-review-separate-action-completion-from-outcome", "英语计划复盘区分做了什么和达到什么", "15-44", "field-11", "ball/flag", "I ~trained~ for six weeks.", "I ~finished~ the race.", "Training was the action. Finishing was the result.", "I only planned to train.", "复盘时把已经做过的事和达到的结果分开。"],
    ["english.renai8l-separate-discussion-suggestions-from-roles-accepted-in-a-class-programme", "从班会英语对话找出已经认领的工作和仍在提议的做法", "15-45", "class-10", "paint/book", "Jo ~took charge~ of the poster.", "“~How about~ a book table?”", "Jo has a job. The table is a suggestion.", "Someone has accepted both jobs.", "认领任务有明确负责人，建议还需要确认。"],
    ["english.sh8-appendix-past-future-passives-keep-independent-dates", "分别保留已完成和计划中的英语被动动作", "15-46", "class-10", "book/box", "The books ~were sorted~.", "They ~may be delivered~ tomorrow.", "Sorting is done. Delivery is possible.", "The books arrived yesterday.", "保留被动语态中不同的时间与确定程度。"],
    ["english.sh8-help-separate-a-volunteers-recorded-action-from-a-promise-to-return", "按英语志愿记录区分已完成的帮助和计划继续的动作", "15-47", "park-10", "tree/plant", "We ~watered~ five trees.", "We ~hope~ to return next week.", "Five trees were watered.", "Next week's visit is finished.", "记录中的已帮助对象和下一次计划不合并。"],
    ["english.sh8-learn-by-doing-keep-an-opportunity-separate-from-the-skill-someone-actually-acquired", "分开表达获得一次英语机会和实际学会的技能", "15-48", "class-11", "mail/paint", "I ~got~ a place in the art class.", "I ~learned~ to mix colours.", "The second line shows a skill.", "The invitation alone proves mastery.", "获得上课机会和真正学会某个技能是两件事。"],
    ["english.yilin-eight-lower-blog-reference", "从英文旅行日志分清上次所见和下次计划", "15-49", "trip-10", "house/boat", "~Last time~ we saw the old town.", "~Next time~ we hope to sail.", "Sailing is for a future visit.", "We sailed on the last trip.", "切换时间标记后要同步更新活动。"],
    ["english.yilin-eight-lower-practice-progress-words", "读英语环境治理报道时区分已见进展和剩余任务", "15-50", "water-10", "fish/leaf", "The river ~is cleaner~ now.", "We ~aim~ to restore more riverbanks.", "Cleaner water is progress already seen.", "All restoration work is finished.", "已有改善不代表剩余工作完成。"],
    ["english.yilin-eight-upper-distinct-blog-fix", "读英语手作博客时区分原想法和事后补救", "15-51", "desk-01", "gift/paint", "I ~wanted~ a plain box.", "I ~painted~ over a stain.", "Painting was the later repair.", "A painted surface was always the plan.", "分开原来的设计和后来补救的动作。"],
    ["english.yilin-eight-upper-distinct-young-creator", "在英文创意人物故事中追踪好奇心、尝试与成果", "15-52", "lab-11", "zoom/lamp", "Curious, she ~tested~ her idea.", "Her lamp ~worked~.", "She tried it and got a result.", "She stopped at wondering.", "好奇引出尝试，灯亮是可观察到的结果。"],
    ["english.fltrp-wusi-nine-distinct-plan-vs-hope", "在英语交流邮件里区分已定交通安排和寄宿期待", "15-53", "trip-10", "bus/house", "My ticket ~is booked~.", "I ~hope~ to meet my host family soon.", "Travel is booked. Meeting is expected.", "I have already met the host family.", "已确认的车票不能证明期待中的见面已经发生。"],
    ["english.fltrp-wusi-nine-distinct-travel-now-next", "把英文旅游行业资料整理为现在和未来两列", "15-54", "town-10", "house/chart", "The city ~has~ ten hotels.", "Two more ~may open~ next year.", "Ten now, possibly twelve later.", "Twelve are open now.", "将现在数量与未来预测分栏。"],
    ["english.lujiao-pep-wusi-nine-whole-distinct-pathways", "在英文毕业计划中分开已有经历和未来打算", "15-55", "class-10", "book/paint", "I ~edited~ our school paper.", "I ~plan~ to study design after graduation.", "Editing is past experience.", "My design course is complete.", "过去经历和毕业去向用不同时间标记。"],
    ["english.sh9-twain-order-a-surprise-ending-and-separate-the-initial-result-from-the-final-discovery", "从模拟英语叙事依次找预期、当场结果和事后发现", "15-56", "trip-01", "rain/sun", "We ~expected~ rain.", "It was ~sunny~. Later we found a wet path.", "Sun was observed. Rain was expected.", "We watched it rain throughout the trip.", "现场天气和后来发现的湿路面是两条观察记录。"],
    ["english.shanghai-wusi-nine-upper-distinct-deadline", "从英文戏剧时间对白分清约定期限和实际出发时刻", "15-57", "stage-11", "clock/bus", "We ~agreed~ to leave by six.", "We ~left~ at 6:15.", "We left fifteen minutes late.", "We left fifteen minutes early.", "by six 表示六点或更早，实际出发晚了十五分钟。"]
  ].forEach(install);
  [
    ["english.give-simple-preference-reason-with-because", "用 because 把个人喜好和具体理由连起来", "16-0", "宁静/喜欢公园", "because/reason", "I like the park", "~because~ it's quiet.", "Quietness is the reason.", "Liking the park makes it quiet.", "because 后说明喜好的理由。图中从原因指向感受。"],
    ["english.ask-why-and-answer-with-a-stated-reason", "用 Why 询问并用 Because 回答给定的原因", "16-1", "书有趣/借书", "Why/reason", "~Why~ did you borrow it?", "~Because~ it's interesting.", "The second line gives a reason.", "The second line names a time.", "Why 请求解释，Because 引出理由。"],
    ["english.beijing-six-lower-wait-for-the-landmark-before-turning", "从 until 和 when 指路句找出走到哪里才该转弯", "16-2", "到达桥头/右转", "until/time", "Go straight ~until~ you reach the bridge.", "Turn right ~when~ you get there.", "Turn at the bridge.", "Turn before reaching the bridge.", "在桥头结束直行，到达这一地点时转弯。"],
    ["english.sflep-seven-lower-link-a-difficulty-and-an-unexpected-outcome-with-although", "用 although 或 though 串起英语工程故事中遇到的困难和仍做到的事", "16-3", "桥很长/仍完成", "although/contrast", "~Although~ the bridge was long,", "they ~finished~ it on time.", "They succeeded despite the challenge.", "They gave up because it was long.", "让步从句先说困难，主句保留实际成果。"],
    ["english.although-until-so-that-relation-and-order", "在成长经历中用 although、until 和 so that 表明正确关系", "16-4", "坚持练习/争取入选", "so that/goal", "I kept practising", "~so that~ I could join the team.", "Joining was the goal.", "Joining had already happened.", "so that 在此引出目的，是否入选仍需后文。"],
    ["english.sh9-leisure-repair-a-concession-with-although-or-though-without-a-second-but", "用 although 或 though 修改让步句并去掉重复连词", "16-5", "下雨/仍然出门", "though/contrast", "~Though~ it rained,", "we went out.", "No extra but is needed.", "We must insert but before we.", "用 though 连接这两个分句后，不再重复添加 but。"],
    ["english.connect-english-friendship-ideas-with-and-but-because", "用 and、but 和 because 说明做法、差异和原因", "16-6", "喜欢画画/参加社团", "because/reason", "I joined the club", "~because~ I like drawing.", "Drawing explains the choice.", "Joining caused the original preference.", "这里说明原因。添加信息常用 and，表达反差常用 but。"],
    ["english.pep-five-upper-original-feeling-because", "用 because 把心情和原因记在一起", "16-7", "找到猫/开心", "because/reason", "I was happy", "~because~ I found my cat.", "Finding the cat made me happy.", "Happiness made the cat appear.", "保留情绪与触发原因的联系。"],
    ["english.fltrp-seven-upper-distinct-extra-versus-result", "区分英语补充信息与结果连接语", "16-8", "开始下雪/比赛推迟", "as a result/result", "Snow began to fall.", "~As a result~, the game was delayed.", "The delay was a consequence.", "The delay caused the snow.", "as a result 引出后果，不能读成简单补充。"],
    ["english.fltrp-wusi-seven-lower-distinct-instead-replace", "根据英语 instead 与 instead of 区分实际选择和被替换项", "16-9", "放弃乘车/实际步行", "instead/change", "I didn't take the bus.", "I walked ~instead~.", "Walking was my actual choice.", "I rode the bus instead of walking.", "instead 表示改选。也可写 I walked instead of taking the bus."],
    ["english.fltrp-wusi-seven-lower-distinct-regardless-choice", "用英文 no matter whether 保留两种情况下都成立的结论", "16-10", "晴天或雨天/都开放", "whether/rule", "~No matter whether~ it rains or shines,", "the library stays open.", "Both cases have the same outcome.", "The library opens only in sunshine.", "图中合并两种条件，结论保持不变。"],
    ["english.fltrp-wusi-seven-upper-distinct-result-phrase", "辨认英语说明中 as a result 所引出的结果", "16-11", "道路结冰/公交停运", "as a result/result", "The road froze.", "~As a result~, buses stopped.", "The second fact was a result.", "The buses caused the road to freeze.", "先找结果标记，再追溯前因。"],
    ["english.pep-seven-lower-distinct-instead-slot", "用英语词条 instead of 追踪被替换的选择", "16-12", "未选咖啡/实际喝茶", "instead of/change", "I drank tea", "~instead of~ coffee.", "I chose tea.", "I chose coffee.", "instead of 后是被替代的选项，实际选择在前面。"],
    ["english.school-journey-reason", "用 because 说明选择上学方式的理由", "16-13", "学校近/步行上学", "because/reason", "I walk to school", "~because~ it is near my house.", "Distance explains my choice.", "Walking moved my school closer.", "学校近是选择步行的理由。"],
    ["english.sflep-seven-upper-join-a-habit-to-a-time-or-a-reason", "合写英语习惯句时用 when 标明时机、用 because 解释理由", "16-14", "感到困倦/早点休息", "when/time", "~When~ I feel sleepy,", "I rest ~because~ I need a break.", "When sets the occasion.", "When gives the reason for needing rest.", "when 标出什么时候，because 进一步解释为什么。"],
    ["english.sflep-seven-upper-keep-result-and-contrast-when-joining-sports-notes", "改写英语赛场短句时用 so 串起结果、用 but 保留反差", "16-15", "下雨/比赛延期", "so/result", "It rained,", "~so~ we played the next day.", "The next-day game was a result.", "But always signals a result.", "so 引出后果。换成 but 要有反差线索。"],
    ["english.while-link-two-simultaneous-actions-in-a-scene", "用 while 把同一场景里同时进行的两件事连成一句", "16-16", "第一人读/第二人画", "while/together", "I read a book", "~while~ Jo drew a picture.", "The two activities overlapped.", "Jo finished before I began.", "按人物出场顺序填两端，双线表示同时发生，不能推出起止时间完全一致。"],
    ["english.yilin-seven-upper-distinct-foreign-school-reply", "用英语校园回信中的对照词判断双方共有活动", "16-17", "甲游泳/乙也游泳", "too/together", "I swim after class.", "Ben swims ~too~, but not on Fridays.", "Both of us swim.", "Neither of us swims.", "按出场顺序比较两人，too 标出共有活动，but 后面只限制 Ben 的时间。"],
    ["english.bnu8l-preserve-the-reason-when-switching-between-for-and-so", "换用 for 或 so 时让原因和结果保持同一方向", "16-18", "太晚/离开", "for/reason", "We left,", "~for~ it was late.", "It was late, so we left.", "We left, so it became late.", "改用 so 时将原因移到前面，事件之间的因果方向不变。"],
    ["english.bnu8l-read-until-as-the-boundary-of-continuing-or-not-yet-started-action", "读 until 两侧的肯定与否定，分清截止和开始", "16-19", "到六点/开始工作", "not until/time", "I did ~not~ start", "~until~ six.", "Six marks the start.", "Six marks the end of my work.", "not start until 表示到六点才开始，注意否定的范围。"],
    ["english.connect-two-english-clauses-by-addition-contrast-choice-or-result", "按关系选择英语并列连词", "16-20", "想参加/没有时间", "but/contrast", "I wanted to join,", "~but~ I had no time.", "The second part contrasts with my wish.", "The second part confirms I joined.", "but 提醒后半句与愿望存在反差。"],
    ["english.fltrp-eight-lower-distinct-because-form", "按英语原因成分选择 because 或 because of", "16-21", "大雨/待在家", "because of/reason", "We stayed home", "~because of~ the heavy rain.", "A noun phrase follows because of.", "A full clause must follow because of.", "the heavy rain 是名词短语。because 后可以接 it rained heavily。"],
    ["english.fltrp-eight-lower-distinct-story-lead", "用英语过渡语把讨论引入个人经历", "16-22", "讨论观点/个人例子", "example/example", "Practice can help.", "~For example~, I now read faster.", "My experience illustrates the point.", "The second part introduces an unrelated topic.", "从一般观点过渡到个人实例，例子应回应原观点。"],
    ["english.fltrp-eight-upper-distinct-concession-result", "在英文探究故事里保留 even though 引出的让步", "16-23", "第一次失败/继续测试", "even though/contrast", "~Even though~ our first test failed,", "we tried again.", "We continued despite failure.", "We never tried again.", "保留让步关系，不能把首次失败直接改成放弃。"],
    ["english.fltrp-wusi-eight-upper-distinct-by-while", "在英语说明中分清 by 引出的方法和 while 表示的同步活动", "16-24", "画草图/记住路线", "by/method", "I remember the route ~by~ drawing it", "~while~ I walk.", "Drawing is the method.", "While introduces the method.", "by 引出方法，while 后说明同时发生的动作。"],
    ["english.interpret-overlap-without-claiming-matched-starts-and-ends", "从 while 判断活动重叠及能确定的时刻", "16-25", "八点阅读/电话响", "while/time", "~While~ I was reading at eight,", "the phone rang.", "The call came during reading.", "Reading must have lasted exactly an hour.", "图左边是背景，右边是期间的事件。不能由 while 算出总时长。"],
    ["english.kepu8-learner-read-not-until-and-as-soon-as-on-the-same-time-line", "沿时间轴区分 not until 的边界和 as soon as 的触发动作", "16-26", "车到/立即上车", "as soon as/time", "We waited ~until~ the bus came.", "We got on ~as soon as~ it stopped.", "Stopping triggered boarding.", "We got on before the bus stopped.", "until 是等待的边界，as soon as 强调后续动作紧跟触发条件。"],
    ["english.kepu8-lower-explain-culture-choice", "用 because 明确文化活动选择的原因", "16-27", "喜欢戏曲/参加活动", "because/reason", "I joined the festival", "~because~ I love opera.", "My interest was the reason.", "I joined before I had any interest.", "理由应与选择活动的本人兴趣相连。"],
    ["english.kepu8-lower-find-signals-of-an-added-benefit", "跟踪英文网课经历中连接词引出的新增收获", "16-28", "学会画图/又学会分享", "also/add", "I learned to draw online.", "I ~also~ learned to share my work.", "Sharing was an added skill.", "Sharing replaced drawing.", "按叙述先后登记两种技能，also 表示新增。"],
    ["english.kepu8-lower-instead-of-alternative", "还原 instead of 前后的实际选择", "16-29", "未选打车/实际乘车", "instead of/change", "I took the bus", "~instead of~ a taxi.", "The bus was the actual choice.", "The taxi was my actual choice.", "先圈出 instead of 后被替换的出租车，再读主句。"],
    ["english.kepu8-lower-single-contrast-connector", "检查 although 从句与主句的连接", "16-30", "已有困难/仍然继续", "although/contrast", "~Although~ it was hard,", "we kept going.", "The second clause needs no extra but.", "Use although and but together here.", "第一部分已经标明让步，主句直接接上即可。"],
    ["english.reason-result-connector", "按原因和结果所在位置选择连接手段", "16-31", "太冷/关窗", "so/result", "It was cold,", "~so~ I shut the window.", "The cold led to closing the window.", "Closing the window caused the cold.", "遵循原句中原因先、结果后的顺序。"],
    ["english.renai8l-preserve-the-secondary-reason-after-a-not-just-about-contrast", "用 not just ... more about 保留次要动机与强调点", "16-32", "也想赢/更重友谊", "not just/focus", "It was ~not just~ about winning.", "It was ~more about~ friendship.", "Friendship was emphasised.", "Winning was the only aim.", "not just 保留次要动机，more about 指出重点。"],
    ["english.sflep-eight-upper-mark-start-and-end-with-since-and-until", "用 since 和 until 的时间从句说明工作从何时开始和持续到何时", "16-33", "去年九月/现在仍工作", "since/time", "I have worked here", "~since~ last September.", "September was the starting point.", "September was the finishing point.", "since 在这里引出起点，until 可用于说明持续到何时。"],
    ["english.sh8-imagine-edit-because-and-because-of-while-preserving-the-same-reason", "改写 because 与 because of 时保持理由及指向", "16-34", "下雨/取消野餐", "because/reason", "We cancelled the picnic", "~because~ it rained.", "We cancelled it because of the rain.", "The picnic caused the rain.", "把从句 it rained 改成名词短语 the rain，因果方向不变。"],
    ["english.she54-eight-upper-distinct-although-advice", "读懂 although 表示的保留意见并据此提出选择建议", "16-35", "路远/仍值得去", "although/contrast", "~Although~ the museum is far away,", "it's worth a visit.", "Distance is a drawback, not a rejection.", "The speaker rules out visiting.", "保留意见在从句，主句给出的建议依然是值得一去。"],
    ["english.she54-eight-upper-distinct-club-reasons", "用 since 引出适合社团的理由并分清因果方向", "16-36", "喜欢唱歌/推荐合唱团", "since/reason", "~Since~ you like singing,", "why not join the choir?", "Your interest supports the suggestion.", "The suggestion proves you joined.", "这里 since 解释推荐理由，没有引出某年某月。"],
    ["english.she54-eight-upper-distinct-condition-chain", "用 if 和 unless 保留条件方向并接续英文未来句链", "16-37", "下雨/改在室内", "if/rule", "~If~ it rains,", "we'll play inside.", "Rain is a condition.", "Rain has already started.", "if 只设条件。改为 unless 时要核对否定范围。"],
    ["english.she54-eight-upper-distinct-proposal-parallel", "按地点或做法组织英文节水倡议并保持并列句式", "16-38", "第一项关水/第二项报告", "and/add", "~Turn off~ unused taps", "~and report~ leaks.", "Both verbs introduce actions.", "The sentence lists two places.", "沿原句顺序检查两项行动的动词形式是否平行。"],
    ["english.yilin-eight-lower-practice-since-then", "根据英语邻里采访中的 since then 找到持续状态的起点", "16-39", "搬家/持续居住", "since then/time", "We moved here in May.", "We have lived here ~since then~.", "Then refers to the move in May.", "Then means next May.", "追溯 then 指向的已知事件，再找状态的延续范围。"],
    ["english.yilin-eight-lower-until-return", "借 not ... until 确定英语否定状态的终点", "16-40", "到八点/开始表演", "not until/time", "The show did ~not~ begin", "~until~ eight.", "The show started at eight.", "The show ended at eight.", "否定的是八点前已经开始，八点是等待的终点。"],
    ["english.yilin-eight-upper-distinct-as-result", "在英语说明文里用 as a result 定位后果", "16-41", "阳光增加/升温", "as a result/result", "More sunlight reached the panel.", "~As a result~, it warmed up.", "Warming is the reported consequence.", "Warming caused the extra sunlight.", "结果标志之后的现象是要找的后果。"],
    ["english.yilin-eight-upper-distinct-conjunction-function", "根据英语分句之间的关系区分并列、转折和结果", "16-42", "努力/仍失利", "but/contrast", "We tried hard,", "~but~ we lost.", "The ending contrasts with our effort.", "The ending adds another victory.", "结合努力和失利的反差区分转折与并列。"],
    ["english.yilin-eight-upper-distinct-time-relation", "借英文词表区分 since 引出时间与解释理由的语境", "16-43", "去年入社/一直参与", "since/time", "I have attended meetings", "~since~ I joined last year.", "Since marks the starting time.", "Since explains why I like meetings.", "这里 since 从句给出持续状态的起点。"],
    ["english.compare-an-english-condition-with-a-stated-reason", "用 if 和 because 区分行动条件与已有原因", "16-44", "有空/就来帮忙", "if/rule", "~If~ I have time,", "I will help.", "The offer depends on having time.", "The sentence confirms I have time now.", "if 引出待满足的条件，because 才会把后文作为已有理由。"],
    ["english.distinguish-intended-purpose-from-observed-result-in-english", "用 so that、so 或 such…that 区分目的与观察结果", "16-45", "坐在前排/为了听清", "so that/goal", "I sat in front", "~so that~ I could hear.", "Hearing better was my purpose.", "The sentence proves I heard every word.", "目的不保证达成，需与后文的实际观察分开。"],
    ["english.fltrp-nine-upper-distinct-clause-role", "从英语从句功能辨别一次事件发生的时间和原因", "16-46", "铃响/离开", "when/time", "~When~ the bell rang,", "we left.", "The first clause tells when.", "It states the only reason we left.", "时间相邻不能单独证明唯一原因。"],
    ["english.fltrp-nine-upper-distinct-contrast-focus", "借 not ... but ... 核对英语说话者真正强调的事项", "16-47", "排除费用/强调时间", "not … but/focus", "The issue is ~not~ money", "~but~ time.", "Time is the real issue.", "Money is the only issue.", "先排除 not 后的内容，再找 but 后的强调项。"],
    ["english.fltrp-nine-upper-distinct-no-matter", "用 no matter what 读出英语故事中不随物品改变的结果", "16-48", "任意礼物/都很珍惜", "no matter/rule", "~No matter what~ you give her,", "she will treasure it.", "The result is the same for any gift.", "There is only one acceptable gift.", "no matter what 保留多种可能，结论保持不变。"],
    ["english.fltrp-wusi-nine-distinct-cause-as", "依据英语传记上下文判断 as 和 since 是否说明原因", "16-49", "想学画画/参加课程", "as/reason", "~As~ she wanted to paint,", "she joined the course.", "As introduces a reason.", "As gives an exact date.", "愿望解释报名动机，这里的 as 相当于 because。"],
    ["english.fltrp-wusi-nine-distinct-old-new-water", "在英文水利传承叙述中辨别技术补充与完全替代", "16-50", "原有水渠/补充新技术", "also/add", "The village kept its canals.", "It ~also~ uses new tools.", "New tools supplement the canals.", "The old system has disappeared.", "kept 与 also 合读，说明新增技术没有完全取代旧系统。"],
    ["english.sentence-structure-count-independent-and-dependent-clauses", "按分句的独立性辨认简单句、并列句和复合句", "16-51", "独立主句/附加从句", "when/syntax", "I was reading", "~when~ Jo called.", "A main clause and a time clause.", "Two independent sentences with no link.", "先识别可独立使用的主句，再检查从属连词引出的时间从句。"],
    ["english.sflep-nine-lower-anchor-ago-and-since-that-time-to-an-interview-date", "以英文访谈日期为基准还原 years ago 和 since that time 的时间关系", "16-52", "2018年/到2023年", "since then/time", "In 2023: “I began ~five years ago~.”", "“I have worked here ~since then~.”", "The work began in 2018.", "The work began in 2028.", "以采访年份为基准倒推五年，since then 从该年延续到采访时。"],
    ["english.sflep-nine-lower-distinguish-simultaneous-as-from-a-reason", "用英语上下文辨别 as 在说明原因还是交代同时发生的事", "16-53", "我进门/她离开", "as/together", "~As~ I came in,", "she was leaving.", "The actions overlapped.", "The first action caused the second.", "按语序排列两个动作，双线表示同时发生，缺少因果依据。"],
    ["english.shanghai-wusi-nine-upper-distinct-sentence-mix", "按照意思把英语职业志向的短句连成复合句", "16-54", "喜欢教学/想当老师", "because/reason", "I want to be a teacher", "~because~ I love teaching.", "My interest explains my goal.", "I became a teacher before I had this goal.", "because 应把兴趣引入为职业选择的理由。"],
    ["english.unless-marks-the-exception-to-a-stated-rule", "用 unless 表达一条规则成立的例外条件", "16-55", "没有通行证/不能入内", "unless/rule", "You cannot enter", "~unless~ you have a pass.", "Without a pass, entry is not allowed.", "No pass is ever needed.", "unless 有除非的意思。持证是必要条件，其他要求仍需另查。"],
    ["english.yilin-nine-upper-distinct-book-fair-exception", "用 if 和 unless 保持英语书展邀约中的原计划与例外", "16-56", "不下雨/去书展", "unless/rule", "We'll visit the book fair", "~unless~ it rains.", "If it doesn't rain, we'll go.", "If it doesn't rain, we'll stay home.", "将 unless 改写成 if 加否定，保留原来的安排。"],
    ["english.yilin-nine-upper-distinct-reason-clause-order", "合并英语观演叙述时保留原因和结果的方向", "16-57", "演出很长/提前离场", "so/result", "The show was long,", "~so~ we left early.", "We left early because it was long.", "The show was long because we left early.", "改写为 because 时，语序可调整，原因仍是演出时长。"]
  ].forEach(install);
  [
    ["english.season-changes-keep-then-now-same-place", "用 then 和 now 对照同一地点的季节变化记录", "18-0", "park/snow", "leaf/snow", "Then the park was green.", "Now it is snowy.", "The same park looks different.", "We visited two different parks.", "地点没变，变化的是季节景观。"],
    ["english.she54-eight-upper-distinct-contrast-outline", "在英文今昔对照写作中保持比较项一致并选用对照表达", "18-1", "town/town", "bike/bus", "I used to ride a bike.", "Now I go by bus.", "My way of travelling changed.", "I changed my favourite food.", "前后都在比较交通方式。"],
    ["english.yilin-5u-festival-time", "按节日前后对照家庭习俗相同和不同之处", "18-2", "home/home", "cake/cake:gift", "We used to bake a cake.", "Now we bake and give gifts.", "Baking stayed. Gifts were added.", "We stopped baking cakes.", "对照一项保留的习俗和一项新增活动。"],
    ["english.she54-seven-lower-distinct-feeling-inference", "依据英文故事中人物动作的前后变化推断情绪", "18-3", "class/class", "sad/smile", "At first I hid my face.", "Later I smiled at them.", "I seemed more at ease later.", "I became more frightened.", "从先后动作推断情绪，注意这是有依据的推测。"],
    ["english.yilin-6u-home-then-now", "对照家庭购物和家务方式的今昔变化", "18-4", "shop/home", "kit/box", "We once went to the shop.", "Now we order from home.", "Our shopping method changed.", "We stopped shopping.", "对照购买地点与方式，仍然都在购物。"],
    ["english.yilin-nine-lower-reading-parallel-living", "在英文今昔对照表中保持比较项目一致", "18-5", "home/home", "book/speaker", "We used to read the news.", "Now we listen to it.", "We get news in different ways.", "We stopped following the news.", "两边对象都是新闻，变化发生在接收方式。"],
    ["english.beijing-three-lower-notice-colour-changes-between-seasons", "从英文四季小诗中找出同一景物的颜色变化", "18-6", "park/snow", "leaf/snow", "The hill was green in spring.", "It is white in winter.", "The hill changed colour.", "The hill moved to another town.", "季节、颜色和同一景物要保持对应。"],
    ["english.pep-three-lower-distinct-give-away", "从英文旧物歌谣区分手里的东西和已送出的东西", "18-7", "home/home", "cap:book/book", "I had a cap and a book.", "I gave the cap away.", "I kept the book.", "I kept only the cap.", "从原来拥有的物品中扣掉已送出的那件。"],
    ["english.beijing-four-upper-trace-a-change-with-turns-into", "用 turns into 读清自然现象变化的前后方向", "18-8", "snow/water", "snow/boat", "There was snow on the bank.", "It turned into water.", "The snow melted.", "The water turned into snow.", "turn into 的主语是原来的事物，后面接变化结果。"],
    ["english.beijing-four-upper-track-who-is-afraid", "在年兽英语传说里追踪害怕的一方怎样变化", "18-9", "story/story", "sad/pair", "The villagers feared Nian.", "Then Nian feared the noise.", "The one afraid changed.", "The noise feared the villagers.", "传说中害怕的一方随情节改变，核对 fear 的主语。"],
    ["english.pep-four-upper-original-season-change", "比较两张季节图里生活方式的变化", "18-10", "park/snow", "ball/snow", "We played ball in summer.", "In winter we built snowmen.", "Our outdoor games changed.", "We stopped going outdoors.", "对照两季相同的户外活动类别和不同的玩法。"],
    ["english.track-plant-diary-entries-by-day-and-change", "用英语种植日记追踪可见变化及其日期", "18-11", "farm/farm", "parcel/plant", "May 2: only soil.", "May 6: a green shoot!", "The shoot was visible by May 6.", "It was visible on May 2.", "记录只能证明观察时已经出现，不能断定实际出现的精确时刻。"],
    ["english.contrast-height-then-and-now", "用过去和现在的句子描述身高变化", "18-12", "class/class", "#120/#128", "I was 120 cm tall.", "I'm 128 cm now.", "I grew eight centimetres.", "I became eight centimetres shorter.", "同一单位下用现在值减去原值。"],
    ["english.jieli5b-photo-compare-a-matching-attribute-between-then-and-now", "用同一属性对照两幅照片的今昔变化", "18-13", "home/home", "plant/plant:plant", "We had one plant.", "Now we have two.", "The number of plants changed.", "The first plant doubled in height.", "比较项是株数，没有量到单株高度。"],
    ["english.jieli5b-photo-distinguish-a-shared-then-description-from-one-persons-current-detail", "多人共同的旧照描述与个人今天的情况分别写", "18-14", "class/class", "pair/who", "We both wore caps then.", "Today I wear glasses.", "Only my present look is given.", "Both of us wear glasses now.", "旧照的 we 不能直接替换现在的 I。"],
    ["english.jieli5b-room-track-only-the-object-that-changes-between-two-room-images", "比较两幅房间图，只报告真正变化的物件", "18-15", "home/home", "seat:book/seat:lamp", "A chair and a book were here.", "Now a chair and a lamp are here.", "The chair is still present.", "Everything is new.", "两图都能看到椅子，不能把全部物品都写成新增。"],
    ["english.notice-what-a-school-gains", "从故事中找出学校新增的设施或物品", "18-16", "class/class", "book/book:globe", "We had books in our room.", "We have a globe too now.", "A globe was added.", "The books were removed.", "too 标明新增项和旧物同时存在。"],
    ["english.pep5b11-diary-p43", "从连续日记找到首次出现的变化", "18-17", "farm/farm", "#1/leaf", "Day one: no leaves.", "Day two: the first leaf.", "Day two has the first leaf record.", "The first leaf was seen on day one.", "按记录顺序寻找首次出现，不把较早的空白当成已有。"],
    ["english.old-new-technology-compare-what-a-task-can-do", "从英文记录比较沟通方式能传递的信息和时间", "18-18", "desk/home", "mail/speaker", "Letters took days to arrive.", "Now video calls are live.", "We can see each other in real time.", "Old letters always arrived instantly.", "分别比较传递内容与等待时间。"],
    ["english.then-now-compare-same-indicator-with-dated-records", "用有日期的英语记录核对同一地点的今昔变化", "18-19", "town/town", "tree/house", "In 2005 there was a tree.", "In 2020 a hall stood here.", "The hall is in the later record.", "The hall is in the 2005 record.", "保持地点相同，用明确年份确定先后。"],
    ["english.fltrp-seven-upper-distinct-reversed-care", "比较英文家庭故事中小时候与现在照顾角色的交换", "18-20", "home/home", "pair/drink", "Mum once made tea for me.", "Now I make tea for her.", "The person serving tea changed.", "Mum makes all the tea in both records.", "对照动作主语与受益人，照顾角色互换。"],
    ["english.fltrp-wusi-seven-lower-distinct-school-tech", "区分英语课堂科技文章里的旧工具、新用法与未来判断", "18-21", "class/class", "book/globe", "We used printed maps.", "Now we use digital maps.", "Today's tool is digital.", "Printed maps will certainly disappear.", "课堂用具变化已知，未来是否完全取代不能由此断定。"],
    ["english.fltrp-wusi-seven-upper-distinct-stage-versions", "从英文音乐剧报道对比原有形象与新的舞台手法", "18-22", "story/stage", "book/music", "The tale began in a book.", "Now it is a musical.", "The same tale has a new form.", "All the characters must be different.", "改为舞台呈现不代表人物一定全部更换。"],
    ["english.school-week-display-with-checkable-evidence", "给初中第一周海报选择可说明变化的经历", "18-23", "class/class", "sad/pair", "On Monday I knew no one.", "By Friday I had a friend.", "I made a friend in my first week.", "I knew everyone before I arrived.", "首周海报用具体事件支持变化。"],
    ["english.she54-seven-upper-distinct-city-reply", "按使用场景归纳城市英语信息并回应今昔变化", "18-24", "town/town", "place/phone", "We used paper street maps.", "Now we use a map app.", "Both help us find places.", "The app changed every street name.", "同一找路任务可以借助不同工具。"],
    ["english.yilin-seven-lower-distinct-pet-ability", "从英文宠物自述分清过去和现在的能力", "18-25", "field/field", "dog/dog:ball", "I couldn't fetch a ball.", "Now I can bring it back.", "I learned a new skill.", "I can no longer fetch a ball.", "按宠物的第一人称核对过去和现在的能力。"],
    ["english.yilin-seven-upper-distinct-school-archive", "为英文学校沿革介绍核查历史年份与现状", "18-26", "class/class", "#8/#12", "In 1990 we had eight rooms.", "We have twelve now.", "There are four more rooms now.", "Twelve rooms opened in 1990.", "历史年份只约束第一项，现有数量要另记。"],
    ["english.complete-an-instead-of-comparison-with-the-same-task-and-a-specific-benefit", "说明数字工具的改变时保留同一项任务", "18-27", "desk/desk", "book/screen", "We looked up words in books.", "Now we use an online dictionary.", "We still look up words.", "We switched from reading to swimming.", "工具改变了，两项任务仍是查词。"],
    ["english.fltrp-eight-lower-distinct-no-longer", "用 no longer 复述英语自然观察中的过去与现在", "18-28", "water/water", "fish/#0", "Fish once lived in the pond.", "We no longer see them here.", "Fish sightings have stopped here.", "Fish were never seen here.", "no longer 对照以前和现在。未再看到不等于从未有过。"],
    ["english.fltrp-eight-lower-distinct-turning-point", "在英语成长对照图中定位促成转变的建议", "18-29", "class/class", "sad/speaker", "I used to stay silent.", "I spoke up after Jo's advice.", "Jo's advice came before the change.", "I spoke up before hearing Jo.", "把建议放在发生转变的时刻之前。"],
    ["english.fltrp-eight-upper-distinct-mirror-reframe", "在英文自述中找出同一特征获得新名字后的变化", "18-30", "desk/desk", "sad/smile", "I called it being slow.", "Now I call it being careful.", "My view of the same trait changed.", "My speed certainly doubled.", "变化的是命名或看法，不能直接推断实际速度。"],
    ["english.fltrp-eight-upper-distinct-perfect-first", "用 have 和过去分词问答自己截至现在的经历", "18-31", "trip/trip", "#0/#2", "I had never been here.", "Now I've visited twice.", "I have been here twice so far.", "I still haven't been here.", "截至现在的经历可用 have 加过去分词表达。"],
    ["english.fltrp-eight-upper-distinct-rule-change", "用英语规则反思句交代约定随时间的调整", "18-32", "class/class", "clock/calendar", "We once met every day.", "Now we meet on Mondays.", "The meeting rule changed.", "Meetings were cancelled forever.", "区分原约定和调整后的频率。"],
    ["english.kepu8-lower-before-and-now-class-attitudes", "从英语自述中的时间词追踪学习态度", "18-33", "class/class", "sad/smile", "I hated reading at first.", "Now I enjoy it.", "My attitude became positive.", "I still hate reading.", "按 at first 和 now 对照对同一活动的态度。"],
    ["english.pep-eight-lower-distinct-practice-change", "从英文爱好访谈辨别早期困难和目前的练习安排", "18-34", "stage/stage", "sad/music", "I struggled with the rhythm.", "Now I practise each day.", "Daily practice is my current routine.", "I have mastered every rhythm.", "现在的练习安排不能直接证明已经消除所有困难。"],
    ["english.sh8-wildlife-compare-old-and-new-worlds-with-matching-evidence-rows", "沿同一项目对照英语故事里的新旧生活证据", "18-35", "home/home", "lamp/lamp:lamp", "We once had one lamp.", "Now we have two lamps.", "The home has more lamps.", "The home must have doubled in size.", "用同一项目说明生活变化，房屋面积没有资料。"],
    ["english.she-eight-lower-distinct-money-stages", "梳理英文货币简史中直接交换与使用支付媒介的变化", "18-36", "shop/shop", "fish:apple/#5", "We traded fruit for fish.", "Later we paid with coins.", "Coins became a means of payment.", "We always used coins.", "区分物物交换和以货币为中介的交易。"],
    ["english.she54-eight-upper-distinct-before-after-images", "从英语今昔对照图选出同一方面的变化并限制结论", "18-37", "town/town", "bus/bus:bus", "Our street had one bus line.", "It now has two.", "Our street gained a route.", "Every city doubled its bus routes.", "只对资料覆盖的街道作结论。"],
    ["english.she54-eight-upper-distinct-change-question", "按英语提问的比较对象说明教育方式怎样变化", "18-38", "class/home", "book/speaker", "I learned in class before.", "Now I also learn online.", "I added an online option.", "All classrooms have closed.", "also 允许两种学习方式同时存在。"],
    ["english.she54-eight-upper-distinct-transport-dates", "把英语交通图注的年份与描述过去或现在的时间表达配对", "18-39", "town/town", "bike/bus", "In 1980 most people cycled.", "Today many take the bus.", "Cycling was common in 1980.", "No one cycles today.", "用图注年份定位旧记录，many 不代表所有人。"],
    ["english.tell-a-setback-story-through-a-change-and-its-evidence", "在英语成长故事里交代受挫后的尝试和可核查的变化", "18-40", "field/field", "#1/#4", "I scored once at first.", "After practice I scored four.", "My score rose by three.", "My score fell after practice.", "用同一指标核对练习后的变化。"],
    ["english.yilin-eight-lower-city-proof", "用英文报道里的设施变化支持生活改善的具体判断", "18-41", "town/town", "rain/house", "We once waited in the rain.", "Now the stop has a roof.", "The roof gives us shelter.", "It never rains here now.", "设施改变的是候车条件，不能推出天气改变。"],
    ["english.yilin-eight-lower-practice-past-now-body", "用今昔成对的英语细节展开家乡变化段落", "18-42", "town/town", "tree/tree:tree", "Our street once had one tree.", "Now it has two rows of trees.", "Our street looks greener.", "Our town has no trees now.", "街道树木的前后对照能支撑更绿的具体判断。"],
    ["english.yilin-eight-lower-practice-purpose-versus-now", "从英语公益文章分开成立背景和今天的服务", "18-43", "class/class", "book/pair", "The club began as a book drive.", "Today it also tutors children.", "Tutoring is a present service.", "It began as a sports team.", "区分成立背景和现在增加的服务。"],
    ["english.bnu-nine-upper-use-a-growing-up-caption-to-show-a-changed-habit", "为英文成长记录选用能显示习惯变化的前后材料", "18-44", "desk/desk", "calendar/clock", "I wrote once a month.", "Now I write every day.", "I write more often now.", "The two habits are identical.", "用月和日的时间范围比较频率。"],
    ["english.fltrp-wusi-nine-distinct-height-update", "用英语转述山峰测量时分清旧值和新公布值", "18-45", "field/field", "#A/#B", "An old map marked 901 m.", "A later survey reports 903 m.", "The reported height rose by 2 m.", "The mountain definitely grew by 2 m.", "这是虚构的测量记录，数值修订不能单独证明山体真的增高。"],
    ["english.fltrp-wusi-nine-distinct-learning-shift", "追踪英文交换生自述中从求助到独立学习的变化", "18-46", "class/class", "pair/book", "I once asked for every word.", "Now I read alone first.", "I try on my own before asking.", "I never need help in any situation.", "先独立尝试不等于以后绝不求助。"],
    ["english.fltrp-wusi-nine-distinct-retro-label", "在英文怀旧展签中区分昔日常见与当下复兴", "18-47", "desk/shop", "jar/jar:jar", "These jars were once common.", "Now they are popular again.", "They have regained popularity.", "No one used them in the past.", "again 表示重新流行，保留早年常见的背景。"],
    ["english.lujiao-pep-wusi-nine-whole-distinct-artefact", "辨认英文博物馆文字稿中曾经的猜测与后来的解释", "18-48", "story/story", "zoom/lamp", "People thought it was a cup.", "The label now calls it a lamp.", "The earlier idea was revised.", "The cup theory is now confirmed.", "旧猜测要按后来展签的解释更新。"],
    ["english.lujiao-pep-wusi-nine-whole-distinct-sorting", "用英文垃圾分类记录说明做法产生的实际变化", "18-49", "home/home", "box/box:box", "We used a single bin.", "Now we sort waste into two.", "Our sorting practice changed.", "The town produces no waste now.", "记录可证明分类方式变化，没有给出垃圾总量。"],
    ["english.pep-nine-upper-distinct-invention-before-after", "用英文发明访谈中的前后对比说明改变", "18-50", "lab/lab", "clock/lamp", "Lighting used to take a minute.", "Now one tap turns it on.", "The switch makes lighting easier.", "The new lamp cannot be switched on.", "用完成同一动作所需的步骤对照改进。"],
    ["english.shanghai-wusi-nine-upper-distinct-homes", "从英文搬家回忆里分开过去住处与当前住处的特点", "18-51", "town/park", "bus/tree", "My old flat was by a bus stop.", "My new home is near a park.", "I live near a park now.", "The park was beside the old flat.", "保持原住处与现住处的特征分开。"],
    ["english.shanghai-wusi-nine-upper-distinct-prologue", "从英文序章中区分旁观者最初的怀疑与后来的反应", "18-52", "stage/stage", "calm/smile", "The crowd doubted her plan.", "Later they cheered.", "Their response became warmer.", "They kept doubting without a change.", "先前的怀疑和后来欢呼属于同一群人。"],
    ["english.trace-what-a-young-craftsperson-changed-and-what-was-kept", "用英语说明传统手艺中保留的技法与改变的展示方式", "18-53", "desk/stage", "paint/paint:pair", "She painted the design by hand.", "Now she paints it live on stage.", "Handwork remains. The setting changed.", "A machine now paints every line.", "把保留的技法与改变的展示场合分开。"],
    ["english.yilin-nine-upper-distinct-career-change-interaction", "从英文转行叙述中找出工作内容与偏好的变化", "18-54", "desk/park", "book/tree", "I used to work indoors.", "Now I prefer working outside.", "I prefer outdoor work now.", "The old job was entirely outdoors.", "旧工作地点和如今偏好分别有不同证据。"]
  ].forEach(install);
  [
    ["english.compare-friends-on-one-shared-criterion", "在朋友介绍中用同一方面和尺度比较两个人", "19-0", "Lin/Jo", "Height/Age", "146 cm/12", "142 cm/13", "Lin is taller.", "Jo is taller.", "比较身高要用同一单位的长度，不能按年龄选。"],
    ["english.compare-two-classmates-on-the-same-feature", "按同一方面比较两张英文同伴卡", "19-1", "Max/Sue", "Hobby/Sport", "drawing/tennis", "drawing/running", "Both like drawing.", "Both play tennis.", "同看爱好一栏，不能混入各自运动。"],
    ["english.festival-feature-compare-one-shared-dimension", "按相同方面比较不同英语节庆材料", "19-2", "Spring fair/Fall fair", "Food/Month", "rice/May", "rice/October", "Both fairs serve rice.", "Both are in May.", "两则介绍要选择相同方面对比。"],
    ["english.compare-school-journeys-by-route-and-barrier", "比较英文校园报道中的上学路线和通行限制", "19-3", "Route A/Route B", "Access/Distance", "on foot/300 m", "bikes allowed/500 m", "Bikes can use route B.", "The shorter route allows bikes.", "能否骑车看通行限制，不能由路程长短决定。"],
    ["english.fltrp-eight-upper-distinct-before-tools", "用英语对照同一任务在工具出现前后的做法", "19-4", "Then/Now", "Tool/Task", "paper map/find a street", "map app/find a street", "The tool changed.", "The task changed.", "找街道的任务相同，变化发生在使用的工具上。"],
    ["english.sh9-ideas-find-the-matching-condition-and-the-observation-in-an-english-comparison", "找出英文比较中的相同条件和观察差异", "19-5", "Pot A/Pot B", "Light/Water", "sun/50 mL", "shade/50 mL", "Only the light differs here.", "The water amounts differ.", "两条记录中水量相同，照明条件不同。"],
    ["english.pep-three-lower-distinct-people-animals", "读英文对照故事时找出人和动物共有的学习行为", "19-6", "Child/Pet", "Learning/Place", "watching/home", "watching/park", "Both learn by watching.", "Both learn in the park.", "共同点需要同时适用于两个对象。"],
    ["english.pep-three-upper-animal-parts", "从英语动物开篇图辨认正在比较的部位", "19-7", "Cat/Dog", "Tail/Ears", "22 cm/small", "30 cm/large", "The dog's tail is longer.", "The cat's tail is longer.", "先确定身体部位，再对比同栏长度。"],
    ["english.pep-three-upper-family-size", "比较两段英语家庭介绍，分开人数不同和感情相同", "19-8", "Jo's family/Kim's family", "Members/Feeling", "3/loved", "5/loved", "Kim's family has two more people.", "Jo's family has more people.", "感受到关爱相同，人数相差两位。"],
    ["english.farm-observation-chart-keep-conditions", "读两条英语种植观察记录并指出能否直接比较", "19-9", "Plant A/Plant B", "Days/Height", "5/10 cm", "8/12 cm", "The observation periods differ.", "Both grew for five days.", "时间长度不同，不能直接用末高判断谁长得更快。"],
    ["english.pep-four-upper-original-holiday-contrast", "从英语故事读出同一节日里的不同穿着", "19-10", "Ali/Lin", "Clothes/Festival", "coat/spring fair", "shirt/spring fair", "They dress differently.", "They wear the same thing.", "同一节日不代表穿同样的衣物。"],
    ["english.pep-four-upper-original-visible-difference", "用英文说出合照中能确认的差异", "19-11", "Left/Right", "Visible hat/Name", "yes/unknown", "no/unknown", "Only the left person wears a hat.", "Only the right person wears a hat.", "合照能确认帽子，不能凭外形补姓名。"],
    ["english.beijing-five-upper-which-one-or-who-in-a-reading-talk", "从英语读书对话判断比较的是两本书还是两位角色", "19-12", "Book A/Book B", "Pages/Hero", "80/Lee", "90/Jo", "Book B is longer by ten pages.", "Jo is ten years older.", "页数是书的属性，不能套用到角色身上。"],
    ["english.compare-seasonal-perspectives-on-one-event", "比较同一季节事件对两种生活活动的不同影响", "19-13", "Walk/Boat trip", "Result/Weather", "cancelled/rain", "delayed/rain", "The walk was cancelled.", "Both activities were cancelled.", "同一场雨对两项活动影响不同。"],
    ["english.jieli5a-food-find-an-overlapping-lunch-choice-without-losing-individual-orders", "从两人午餐表找共同项并保留各自其他选择", "19-14", "Ana/Bo", "Fruit/Drink", "apple/milk", "apple/tea", "Both chose apples.", "Both chose milk.", "午餐表的共同选择和不同饮品要分别保留。"],
    ["english.jieli5a-rev-report-a-shared-hobby-without-assuming-the-same-school-subject", "对比两人资料时区分共有爱好和各自的科目偏好", "19-15", "Kay/Tim", "Subject/Hobby", "math/skating", "art/skating", "Kay prefers math and Tim prefers art.", "Both prefer art.", "共同爱好不代表最喜欢的科目也相同。"],
    ["english.jieli5b-compare-current-and-favourite-seasons-across-two-place-reports", "比较两地英文来信中眼下的季节与写信人偏爱的季节", "19-16", "Letter A/Letter B", "Season now/Favourite", "summer/winter", "winter/winter", "The writers are in different seasons.", "Both are in winter now.", "分清眼下所处季节和个人偏爱。"],
    ["english.jieli5b-school-report-two-school-facilities-with-the-same-comparison-column", "在同一设施栏比较不同学校的答复", "19-17", "East school/West school", "Library/Pool", "yes/no", "yes/yes", "Both have libraries.", "Only West has a library.", "同一设施要放在同一栏核对。"],
    ["english.anger-coping-contrast", "比较两人平息怒气的方法", "19-18", "Tim/Kai", "Calm down/Feeling", "count to ten/angry", "take a walk/angry", "Kai goes for a walk.", "Both count to ten.", "感到生气是共同背景，平复方式各不相同。"],
    ["english.beijing-six-upper-find-a-shared-readership-across-genres", "读英文作家介绍找出体裁不同作品的共同读者", "19-19", "Book A/Book B", "Readers/Genre", "children/fiction", "children/poems", "Both books are for children.", "Both books are poetry.", "读者相同，体裁仍然可以不同。"],
    ["english.compare-an-english-fable-judgment-under-different-conditions", "对照英语寓言中两个角色作出判断的不同条件", "19-20", "Frog/Bird", "View/Opinion", "a small well/tiny sky", "open field/wide sky", "Their viewpoints differ.", "They see from the same place.", "人物判断需要对照所在位置和能看到的范围。"],
    ["english.energy-use-record-compare-like-for-like", "根据英文用能记录在相同条件下比较消耗", "19-21", "Lamp A/Lamp B", "Energy/Time", "8 Wh/1 hour", "12 Wh/1 hour", "A uses less energy in an hour.", "B uses less energy in an hour.", "相同使用时间下比较耗能，数值差为 4 Wh。"],
    ["english.fj6b-look-p15", "把箱子的大小和轻重分开", "19-22", "Box A/Box B", "Mass/Volume", "2 kg/10 L", "3 kg/6 L", "The larger box is lighter.", "The larger box is heavier.", "体积和质量是不同指标，分别比较两栏。"],
    ["english.fj6b-plot-p72", "比较得到的东西和新的要求", "19-23", "First/Next", "Request/Received", "a pen/a pen", "a bag/nothing yet", "The next request is for a bag.", "A bag has already arrived.", "新提出的要求还没有变成实物。"],
    ["english.fltrp-wusi-six-lower-distinct-tradition-link", "用英文对照服饰的共同点与各自特色", "19-24", "Coat A/Coat B", "Material/Colour", "wool/blue", "wool/red", "Both coats are made of wool.", "Both coats are blue.", "材料相同，颜色是各自特点。"],
    ["english.jieli6b-climate-p14", "读出电话两端的季节差异", "19-25", "Caller A/Caller B", "Season/Time", "summer/10 am", "winter/10 am", "The callers report different seasons.", "Both report summer.", "通话时刻相同不代表两地季节相同。"],
    ["english.jieli6b-wear-p25", "在同一天比较两地的活动与着装", "19-26", "Town A/Town B", "Clothes/Activity", "coat/walking", "shorts/walking", "Both walk but dress differently.", "Both walk in coats.", "保留共同的活动，再对照衣着。"],
    ["english.she54-six-lower-distinct-pictured-difference", "按同一个外貌特征比较两名同学", "19-27", "Mo/Jan", "Hair/Height", "curly/140 cm", "straight/140 cm", "Mo has curly hair.", "Their hair is the same.", "判断发型看 Hair，不用身高代替。"],
    ["english.she54-six-lower-distinct-shared-aspect", "按同一栏目概括两则英文节日帖的共同点", "19-28", "Post A/Post B", "Activity/Dish", "dancing/pie", "dancing/rice", "Dancing appears in both posts.", "Both mention eating pie.", "两则节日分享在活动上有相同记录。"],
    ["english.she54-six-upper-distinct-city-contrast", "用相同栏目比较英文城市介绍中的交通和食物", "19-29", "Town A/Town B", "Travel/Food", "tram/fish", "bus/fish", "The food matches. Travel differs.", "Both use trams.", "交通与饮食要分别对齐，不能跨栏。"],
    ["english.compare-plant-uses-and-plan-evidence", "写植物用途对比或展板时交代来源与比较角度", "19-30", "Bamboo/Cotton", "Product/Source", "basket/stem", "shirt/fibre", "One makes baskets, the other shirts.", "Both products are baskets.", "按成品比较用途，来源部位另外记录。"],
    ["english.read-a-travel-heading-by-checking-shared-comparison-points", "用同一比较角度读懂旅行语篇标题", "19-31", "Trip A/Trip B", "Theme/Transport", "island life/boat", "island life/plane", "Both titles focus on island life.", "Both trips use the same transport.", "比较标题主题时不把出行手段当主旨。"],
    ["english.sflep-seven-upper-distinguish-the-final-gap-from-a-temperature-rise", "用英语区分两组末次读数之差和同一组的升温幅度", "19-32", "Cup A/Cup B", "End/Start", "25°C/20°C", "23°C/12°C", "Their final readings differ by 2°C.", "Cup A warmed by 2°C.", "末值相差 2℃，A 的升温应为 25 减 20，等于 5℃。"],
    ["english.she54-seven-upper-distinct-compare-features", "沿英文特征表的同一行比较两件物品", "19-33", "Bag A/Bag B", "Capacity/Price", "8 L/£12", "12 L/£8", "B holds four litres more.", "A holds four litres more.", "注意两栏中相似的数字，容量只看升数。"],
    ["english.she54-seven-upper-distinct-geography-table", "从英文山河资料表选用同一指标提问和比较", "19-34", "River A/River B", "Length/Depth", "80 km/4 m", "70 km/8 m", "A is ten kilometres longer.", "B is ten kilometres longer.", "长短比较只使用长度，深浅另问。"],
    ["english.she54-seven-upper-distinct-river-compare", "从英文双河比较图中区分各自流向和共同影响", "19-35", "North river/South river", "Direction/Benefit", "east/water", "south/water", "The two rivers flow in different directions.", "Both flow east.", "水资源作用相同，流向分别读。"],
    ["english.she54-seven-upper-distinct-river-route", "在两条河的英文对照段中辨别直接汇入的水体与共同作用", "19-36", "River A/River B", "Flows into/Benefit", "lake/crops", "sea/crops", "Only A flows directly into the lake.", "Both rivers end in the lake.", "区分直接汇入和共同灌溉作用，资料为示例。"],
    ["english.yilin-seven-lower-distinct-desert-class", "比较英文荒漠资料中的温度和临海位置", "19-37", "Desert A/Desert B", "Near sea/Day temp.", "yes/24°C", "no/32°C", "Only A is near the sea.", "The warmer one is by the sea.", "临海位置有单独记录，不能由某次气温推断。"],
    ["english.yilin-seven-lower-distinct-future-town", "比较两段英文未来城市设想的手段和目的", "19-38", "Plan A/Plan B", "Method/Goal", "more buses/less traffic", "bike lanes/less traffic", "The plans share a goal but use different methods.", "Both plans use more buses.", "共同目标与不同做法分开说。"],
    ["english.ljpep-eight-upper-distinct-paired-customs", "给英语习俗比较表选取同一方面的两条记录", "19-39", "Home A/Home B", "Greeting/Meal", "a wave/soup", "a bow/bread", "They greet people differently.", "Both families wave.", "问候语境中对照动作，不能拿饮食习惯代替。"],
    ["english.read-opposite-score-directions-in-an-event-table", "看懂英语成绩表中用时和距离的比较方向", "19-40", "Kay/Jo", "Race time/Jump", "14 s/3 m", "15 s/4 m", "Kay finishes the same race faster.", "Jo finishes the same race faster.", "同一路程用时越少越快，跳远却按距离越大越远。"],
    ["english.separate-direct-from-indirect-resource-use-in-english", "用英语区分物品使用时和生产时的资源消耗", "19-41", "Shirt A/Shirt B", "Water to make/Water in use", "40 L/10 L", "25 L/15 L", "A needs more water to make.", "B needs more water to make.", "示例只比较制作环节，使用阶段另计。"],
    ["english.sh8-body-match-a-cross-cultural-gesture-goal-to-two-comparable-situations", "给“比较交际差异”的英语目标找同类情境", "19-42", "Dialogue A/Dialogue B", "Situation/Words", "greeting/Hi!", "greeting/Hello!", "Both are greetings.", "One is an apology.", "场合相近才便于对比不同表达。"],
    ["english.sh8-space-read-a-first-in-a-station-note-with-its-full-scope-and-duration", "引用英语航天首例时写清比较范围、事项和时长", "19-43", "Mission A/Mission B", "Orbit time/Scope", "3 days/club model", "5 days/club model", "B orbited two days longer in this model.", "B set an actual world record.", "活动范围限定为社团模型，不能由时长推出世界纪录。"],
    ["english.she-eight-lower-distinct-city-outcomes", "比较英文城市灾后短文时把遗址保存与重建结果配对", "19-44", "Town A/Town B", "Old site/Homes", "preserved/rebuilt", "removed/rebuilt", "Only A kept the old site.", "Both removed the old site.", "住宅重建相同，遗址处理不同。"],
    ["english.she54-eight-upper-distinct-compare-city-notes", "从英语地名与景点词表中选出可和家乡平行比较的信息", "19-45", "My town/York", "Landmark/Route", "a tower/road", "city walls/rail", "A tower and walls are both landmarks.", "A tower and rail are both routes.", "示例指南中地标与地标对应，出行路线放在另一栏。"],
    ["english.she54-eight-upper-distinct-unequal-experiences", "在英文历史叙述中按家庭条件区分不同儿童的经历", "19-46", "Family A/Family B", "Study place/Work", "school/farm", "home/shop", "The children studied in different places.", "All children in that period studied at home.", "只概括这两条家庭记录，不能推到整个时期。"],
    ["english.yilin-eight-lower-city-columns", "对读两城英文导览时按相同字段找共同点", "19-47", "Port A/Port B", "Transport/Attraction", "ferry/tower", "ferry/park", "Both guides mention ferries.", "Both list a tower.", "在同一交通栏目里找共同点。"],
    ["english.yilin-eight-upper-distinct-lunch-scope", "在英语午餐比较中保留数量、选择范围和个人偏好", "19-48", "Cafe A/Cafe B", "Choices/Favourite", "3 dishes/rice", "5 dishes/rice", "B offers two more choices.", "Rice is the only choice in both.", "个人偏好相同，不代表可选范围相同。"],
    ["english.yilin-eight-upper-distinct-opposite-season", "对照英语季节明信片理解同月不同地点的季节差异", "19-49", "Card A/Card B", "Season/Month", "summer/July", "winter/July", "Same month, different seasons.", "July always means summer everywhere.", "按同月比较两地资料，避免把一地情况扩大到所有地点。"],
    ["english.report-a-conservation-change-with-comparable-evidence", "用英语报告保护成效并核对测量口径", "19-50", "Lake A/Lake B", "Area checked/Birds seen", "1 km²/8", "3 km²/12", "The areas differ, so totals alone can mislead.", "The larger count proves better protection.", "所查面积不同，单靠总数不能判断保护成效。"],
    ["english.sh9-leisure-compare-first-try-and-regular-participation-without-generalising-one-person-s-benefit", "用英文材料比较初次尝试和经常参加的个人体验", "19-51", "First try/Weekly club", "Feeling/Sport", "nervous/rowing", "relaxed/rowing", "My feelings changed with experience.", "I changed sports.", "同一项目下比较初次与经常参加时的感受。"],
    ["english.she54-nine-lower-alike-and-different", "按同一个观察项目选择英语中相似相同和不同的说法", "19-52", "Leaf A/Leaf B", "Shape/Length", "oval/5 cm", "oval/6 cm", "The shape is the same. The length differs.", "The lengths are identical.", "same 与 different 各要指明比较属性。"],
    ["english.she54-nine-lower-same-measure", "用 the same 加名词说明英文数据中到底哪一项相等", "19-53", "Wall A/Wall B", "Height/Width", "2 m/3 m", "2 m/4 m", "They have the same height.", "They have the same width.", "the same 后面的名词必须对应数值相等的那一项。"],
    ["english.state-sameness-or-difference-with-the-matched-criterion", "按相同的比较项目用英语说明相同与不同", "19-54", "Route A/Route B", "Distance/Time", "2 km/20 min", "2 km/25 min", "Same distance, different times.", "Same time, different distances.", "对照两栏，分别确认相同处和差异。"]
  ].forEach(install);
  [
    ["english.stage-adaptation-preserve-causal-clue-and-viewpoint", "把英语叙事改成戏剧时保留关键线索和人物视角", "2-0", "stage", "key/door", "Jo hid my ~key~.", "I saw ~Jo~ by the door.", "I saw Jo by the door.", "Jo saw me at the door.", "改成台词时保持 I 的视角，别把看见和被看见的人互换。"],
    ["english.implied-story-meaning-check-two-independent-clues", "用两个以上叙事线索核对隐含意思", "2-1", "rain", "rain/umbrella", "Lee's coat was ~wet~.", "He ~left his umbrella~ at school.", "He may have walked in the rain.", "He stayed dry all day.", "两条线索支持一种可能，不能断定他说过具体经过。"],
    ["english.yilin3-mark-a-farm-story-continuation-as-imagined", "区分农场英语故事已经画出的线索与续编情节", "2-2", "farm", "dog/bird", "A ~dog~ runs by the barn.", "A bird sits on the ~roof~.", "The bird is on the roof.", "The bird flies away.", "分清已经出现的画面和后来可能发生的情节。"],
    ["english.fltrp-wusi-seven-lower-distinct-past-scene", "在英语助人叙事中区分进行中的背景与突然出现的动作", "2-3", "park", "bike/box", "I ~was riding~ home.", "A box ~fell~ off her bike.", "I was riding when it fell.", "The box fell before I set off.", "过去的持续动作构成背景，突然发生的事落在其中。"],
    ["english.yilin-5u-learning-break", "从故事里找出让人物突然明白的线索", "2-4", "home", "key/coat", "I couldn't find my ~key~.", "Then I ~heard it~ in my coat.", "The sound gave me a clue.", "A friend gave me a new key.", "听见声音是找到线索的转折，故事没有写到朋友送钥匙。"],
    ["english.beijing-six-upper-ask-for-a-distinguishing-clue-in-a-quiz", "用英语人物猜谜中的第二条线索排除同类人物", "2-5", "class", "cap/ball", "~Jo and May~ wear caps.", "Only ~May~ has a ball.", "It's May with the ball.", "It's Jo with the ball.", "先找戴帽子的两个人，再用球排除一人。"],
    ["english.beijing-four-upper-same-weather-new-feeling", "读懂英语故事中天气未变而喜好改变的原因", "2-6", "rain", "rain/boat", "It was ~still raining~.", "Now I could ~float my boat~!", "Rain made a new game possible.", "I liked it because the rain stopped.", "天气没有变，变化的是可以玩的活动。"],
    ["english.beijing-three-upper-recover-a-missing-colour-from-the-result", "根据英文调色结果反查漏写的一种颜色", "2-7", "lab", "paint/#?", "I mixed ~blue~ with one colour.", "My paint turned ~green~.", "I added yellow paint.", "I added more blue paint.", "在常见课堂颜料混色中，蓝与黄可调绿。再加同色不能解释颜色变化。"],
    ["english.describe-a-drawn-character-s-appearance-and-actions-in-english", "用英语分开描述角色的外形和能做的动作", "2-8", "field", "bird/bird", "My bird has a ~long tail~.", "It can ~sing~.", "Its tail is long. It can sing.", "It has a song. It can grow a tail.", "has 描述已有的外形，can 后报告本领。"],
    ["english.pep-three-lower-distinct-home-again", "根据英文故事的地点变化判断角色是否回到家乡", "2-9", "town", "house/bus", "We ~left~ our town in May.", "In June we came ~back~.", "We returned in June.", "We left home in June.", "left 和 came back 方向相反。"],
    ["english.pep-three-lower-reading-spot-the-friend", "把英文朋友导图改成能猜出人物的线索", "2-10", "class", "glass/book", "Both friends wear ~glasses~.", "Only ~Bo~ reads this book.", "Glasses and this book point to Bo.", "Glasses alone point to Bo.", "共同特征只能圈定范围，要加上能区分两人的线索。"],
    ["english.pep-three-upper-help-reply", "用同伴的英语回应找出故事里的帮助动作", "2-11", "class", "box/pair", "“This box is ~heavy~.”", "“Thanks for ~lifting~ it, Nan.”", "Nan helped lift the box.", "Nan put more things in the box.", "从感谢的话反推具体帮忙动作。"],
    ["english.pep-three-upper-new-plants", "在英语植物故事结尾认出新长出的下一代", "2-12", "farm", "plant/leaf", "The old plant left ~seeds~.", "~New plants~ grew from them.", "The seeds grew into new plants.", "The old plant moved to a new pot.", "them 指种子，结尾出现的是下一代。"],
    ["english.pep-three-upper-story-answer", "找出英语动物故事结尾得到肯定的本领", "2-13", "field", "dog/ball", "The dog ~found~ the lost ball.", "“What a good ~nose~!”", "They praised its sense of smell.", "They praised its singing.", "结尾称赞的身体部位对应找球时用到的本领。"],
    ["english.beijing-four-lower-carry-a-new-speaker-and-action-through-a-repeated-song", "改编英语问答歌时把新角色和动作带到每个重复位置", "2-14", "stage", "bird/fish", "New role: ~fish~. Action: ~swim~.", "Use the ~same pair twice~.", "Fish swim. Fish swim.", "Fish swim. Birds fly.", "改编时两个重复位置都要换成新角色和动作。"],
    ["english.beijing-four-upper-lantern-riddle-two-clues", "用英语灯谜里的类别和比喻锁定谜底", "2-15", "night", "#?/star", "I am in the ~night sky~.", "I look like a ~tiny light~.", "A star fits both clues.", "A lamp on the desk fits both.", "像小灯是比喻，夜空的范围还要保留。"],
    ["english.compare-two-attempts-in-an-english-fable", "对照英语寓言中两次尝试的做法和结果", "2-16", "water", "fish/boat", "I ~swam~ and got tired.", "I took a ~boat~ and arrived.", "The boat got me across.", "I swam all the way.", "比较两次尝试，选择真正产生结果的做法。"],
    ["english.jieli4-care-choose-advice-that-fits-both-a-person-s-ability-and-a-posted-rule", "读取角色能力和书面规定，选择同时合适的一项建议", "2-17", "park", "bike/flag", "I can ~ride~ and run.", "Sign: ~No bikes~ in the park.", "Try running here.", "Ride here.", "先看能做什么，再排除标牌禁止的活动。"],
    ["english.jieli4-now-track-each-animal-action-as-two-picture-frames-change", "按两个画格保持同一角色的动作记录", "2-18", "park", "ball/seat", "~Ann~ kicked a ball.", "Then ~Ann~ sat. Tom ran.", "Ann kicked and then sat.", "Ann kicked and then ran.", "保持记录对象是 Ann，最后跑的是 Tom。"],
    ["english.pep-four-upper-original-hat-joke", "用雪人与人的不同需要解释英语故事的笑点", "2-19", "snow", "snow/coat", "“~Wear my coat~,” said Jo.", "“I like the ~cold~,” said Snowman.", "Jo and Snowman need different things.", "Both want to get warm.", "人怕冷，故事里的雪人却喜欢冷，笑点来自需要不同。"],
    ["english.pep-four-upper-original-rain-ending", "根据英语故事的结尾修正对雨天活动的判断", "2-20", "rain", "rain/boat", "“~No games~ in this rain!”", "Then we raced ~paper boats~.", "We played after all.", "We never played.", "结尾的实际行动能修正开头的判断。"],
    ["english.read-an-english-story-goal-attempt-and-continuation", "从英语故事分清目标、尝试和后续行动", "2-21", "home", "key/door", "I ~wanted to get in~. I called.", "No reply. Then I ~knocked~.", "Calling came before knocking.", "Knocking was the first try.", "进门是目标，打电话和敲门是先后的尝试。"],
    ["english.beijing-five-lower-close-a-problem-story-with-a-lesson-from-its-events", "从解决问题的经过写出有根据的英语故事收尾", "2-22", "home", "key/door", "The door was ~locked~.", "Jo brought the ~right key~.", "They could try the key.", "They had to break a window.", "结尾可顺着眼前已具备的条件续写。"],
    ["english.beijing-five-lower-retell-both-repair-actions-for-the-right-child", "转述英语补救经历时保留同一人的两个动作", "2-23", "class", "book/kit", "~May~ tore my book.", "~She~ fixed it and said sorry.", "May fixed it and apologised.", "I fixed it and May said sorry.", "She 指前一句的 May，两个补救动作由同一人完成。"],
    ["english.beijing-five-lower-separate-an-attempt-from-a-story-ending", "从英语小故事分清试过的办法和后来怎样解决", "2-24", "home", "seat/pair", "I tried a ~chair~. Too low!", "~Dad~ got the box for me.", "Dad solved the problem.", "The chair was high enough.", "第一次尝试没有解决问题，后一句说清最后的办法。"],
    ["english.jieli5a-appendix-keep-who-or-what-follows-laugh-at-explicit", "用上下文说明笑声是对着故事还是人", "2-25", "stage", "book/smile", "“Are you laughing ~at me~?”", "“No, at the ~funny story~!”", "They laughed at the story.", "They laughed at the reader.", "提问只是一种猜测，答话中的 No 排除了它。"],
    ["english.jieli5a-fruit-explain-a-story-ending-with-actions-and-remaining-evidence", "用留下和失去的物品解释故事结果", "2-26", "trip", "kit/cap", "I ~lost~ my cap.", "I ~still had~ my bag.", "I kept the bag.", "I kept the cap.", "lost 表示失去，still had 是仍然持有。"],
    ["english.jieli5a-jobs-check-a-suggested-role-against-an-explicit-ability", "依据故事中的本领选择可尝试的角色", "2-27", "stage", "music/paint", "“I ~can paint~. I can't sing.”", "We need a singer and an ~artist~.", "Try the artist's job.", "Try the singer's job.", "同时核对会与不会，再对照所需本领。"],
    ["english.jieli5a-life-update-an-action-record-as-a-story-scene-changes", "跟随不同画格更新角色此刻的动作", "2-28", "park", "bike/seat", "A minute ago, I ~rode~.", "~Now~ I am sitting down.", "I'm sitting now.", "I'm riding now.", "按 now 更新当前动作。"],
    ["english.jieli5a-rev2-explain-why-two-story-characters-can-report-different-perspectives", "根据不同参照理解故事人物的两种看法", "2-29", "town", "tree/house", "The tree is ~above the fence~.", "The ~roof~ is above the tree.", "The tree is between them in height.", "The tree is higher than both.", "同一物体和不同对象比较，可得出不同的高低关系。"],
    ["english.jieli5b-hobby-track-the-attempt-and-its-stated-reason-in-a-story", "按故事场次对上尝试内容及停止原因", "2-30", "park", "bike/rain", "I stopped ~riding~. A flat tyre!", "I stopped ~running~. Heavy rain!", "The rain stopped the run.", "The rain caused the flat tyre.", "把每次停止的原因放回对应场次。"],
    ["english.jieli5b-plans-check-whether-a-predicted-story-participant-was-actually-found", "把角色预计去处与结尾已发现的人物区分", "2-31", "town", "house/pair", "I ~expected~ Jo at home.", "I found ~Ben~ there instead.", "Ben was the one I found.", "I met Jo as expected.", "instead 提醒结尾与预想不同。"],
    ["english.jieli5b-review-compare-an-expected-object-location-with-the-later-correction", "用后来的明示位置更正故事人物最初的预期", "2-32", "home", "kit/seat", "I ~thought~ it was in the bag.", "It was ~under the chair~.", "The chair was the final clue.", "The bag was the final location.", "thought 引出早先想法。更新实物位置时看后一句。"],
    ["english.jieli5b-review-tell-a-repeated-refrain-from-a-new-count-of-objects", "区别歌词反复唱一句与故事真的增加物件", "2-33", "stage", "ball/#1", "We counted ~one~ ball.", "We said “a ball” ~twice~.", "There was one ball.", "There were two balls.", "说出两次不等于实物增加了一个。"],
    ["english.jieli5b-season-use-a-picture-to-check-what-a-first-person-story-line-means", "用与末幅图同时出现的线索理解叙述者的玩笑", "2-34", "desk", "book/smile", "“I read ~all night~!”", "The last picture shows me ~asleep~.", "The picture hints at a joke.", "The picture proves I stayed awake.", "末幅图和夸口不一致，为玩笑提供线索。"],
    ["english.jieli5b-story-cite-an-earlier-notice-before-explaining-the-later-problem", "用故事先前的提醒解释后来出现的问题", "2-35", "rain", "umbrella/rain", "“~Take your umbrella~!”", "I left it and got ~wet~.", "I ignored a useful warning.", "I followed the advice.", "把 it 接回前句，比较提醒和实际行动。"],
    ["english.jieli5b-story-separate-the-last-visited-room-from-the-object-actually-found", "从末段找到物件实际位置，保持猜测字段独立", "2-36", "home", "box/coat", "My ~guess~ was the box.", "At last I found it in my ~coat~.", "Guess: box. Found: coat.", "Guess: coat. Found: box.", "猜测栏和最终位置栏要分别填写。"],
    ["english.yilin-5l-animal-lines", "辨认动物对白中身体部位与角色反应", "2-37", "field", "dog/smile", "“Look at my long ~ears~!”", "The dog ~smiled~.", "The dog showed its ears.", "The dog showed its nose.", "ears 是说话中提到的部位，微笑是角色反应。"],
    ["english.yilin-5l-lost-ribbon", "按舞会结束后的动作追踪丢失的物件", "2-38", "stage", "cap/door", "I wore a ~hat~ at the dance.", "It fell as I ~went out~.", "I lost it on the way out.", "I lost it before the dance.", "把丢失时刻与舞会后的离开动作相连。"],
    ["english.fable-infer-lesson-from-action-and-result", "从英语寓言的行动和结果提炼有根据的启示", "2-39", "farm", "pair/box", "Alone, we couldn't ~lift~ it.", "~Together~ we moved it.", "Working together helped here.", "Working alone was easier here.", "用同一个箱子对照合作前后的结果。"],
    ["english.fj6b-plot-p70", "确认故事开头的人物与处境", "2-40", "trip", "bus/kit", "At first, ~Lee~ was alone.", "His bus was ~late~.", "Lee was waiting for a late bus.", "Lee was already home with friends.", "先交代开头人物和遇到的情况。"],
    ["english.fj6b-why-p49", "用实际经历解释职业愿望", "2-41", "class", "book/smile", "I ~taught~ Jo to read. I loved it.", "Now I want to be a ~teacher~.", "Teaching Jo may explain my wish.", "I chose it because I hated reading.", "把做过的事、感受和职业愿望连起来。"],
    ["english.fltrp-wusi-six-lower-distinct-lost-story", "在英文失物故事里用 so 连接发现与后续行动", "2-42", "town", "kit/pin", "I ~found~ her bag.", "I ~took it~ to the desk.", "I found it, so I took it to the desk.", "I lost it, so I took it home.", "so 前要保留发现，后面是发现引出的动作。"],
    ["english.fltrp-wusi-six-upper-distinct-have-card", "依据英文人物卡在肯定和否定的拥有表达间选择", "2-43", "desk", "bike/ball", "~Max~ owns a bike.", "He ~has no~ ball.", "Max has a bike but no ball.", "Max has a ball but no bike.", "把否定留在 ball 上，不能移到 bike 上。"],
    ["english.jieli6a-link-a-story-invitation-and-a-final-reaction", "联系英文故事开头的邀请和结尾的回答说明心情", "2-44", "home", "mail/smile", "“~Come~ to my party!”", "“Yes! I ~can't wait~!”", "The guest sounds excited.", "The guest refused to come.", "结合肯定答复，can't wait 表示迫不及待。"],
    ["english.jieli6a-link-a-story-suggestion-to-its-hidden-purpose", "从英文故事的前后动作推断角色提议的用意", "2-45", "park", "rain/umbrella", "“Let's ~share~,” said Kim.", "Both stood ~under one umbrella~.", "Kim wanted to keep both dry.", "Kim wanted to send Lee away.", "观察提议以后两个人的行动再推测用意。"],
    ["english.jieli6a-order-a-solution-between-problem-and-result", "把解决办法放回英文故事中困难与结果之间", "2-46", "town", "place/pin", "I was ~lost~. Jo drew a map.", "I ~followed~ it and arrived.", "The map linked the problem to the result.", "I arrived before I got lost.", "把困难、地图和到达按因果顺序连接。"],
    ["english.jieli6a-reconstruct-a-missed-message-from-the-end-of-a-story", "根据英语故事结尾补出人物先前没听完的提醒", "2-47", "rain", "clock/rain", "“Close the…” I ~ran off~.", "Rain came through the open ~window~.", "The warning may have been about the window.", "It was certainly about a lost pen.", "根据结尾补全合理提醒，同时保留推测语气。"],
    ["english.jieli6b-plot-p34", "从地毯故事看懂顾客如何回应夸张说法", "2-48", "shop", "star/zoom", "“This rug can ~fly~!”", "“Then please ~show~ me.”", "The customer asked for proof.", "The customer saw it fly.", "要求演示不代表已经看到了结果。"],
    ["english.jieli6b-plot-p46", "追踪公园故事里小鸟的去向", "2-49", "park", "bird/tree", "A bird left the ~bench~.", "It landed ~in the tree~.", "The bird ended up in a tree.", "The bird stayed on the bench.", "按 left 和 landed 的先后更新位置。"],
    ["english.jieli6b-plot-p58", "区分故事里真实角色与水中倒影", "2-50", "water", "dog/dog", "One dog looked into the ~pond~.", "It saw its own ~reflection~.", "There was one real dog.", "Two dogs jumped in.", "第二幅里出现的是倒影，不能再算一只动物。"],
    ["english.pep-six-upper-original-speaker-message", "从拟人角色的行动和结果推断想表达的意思", "2-51", "story", "plant/sun", "“~Light~, please!” said the plant.", "I opened the curtains. It ~grew~.", "The plant needed light.", "The plant wanted a darker room.", "拟人话语和随后的变化相互印证。"],
    ["english.read-chapter-summaries-link-clue-across-sections", "从有分节结构的短篇串联前后线索并说明结局", "2-52", "story", "key/door", "Part 1: Jo kept the ~key~.", "Part 2: Jo ~unlocked~ the door.", "The key connects the two parts.", "The opening never matters again.", "前一节留下的物件在下一节发挥作用。"],
    ["english.solar-story-distinguish-a-single-observation-from-general-claim", "用英语叙事结果支持范围合适的太阳能说明", "2-53", "lab", "sun/lamp", "Our light ~charged in the sun~.", "It lit our tent ~one night~.", "It worked on this trip.", "It works forever in any weather.", "一次成功不能扩大到所有天气和永久使用。"],
    ["english.story-four-times", "用四个时间标记核对故事中的动作", "2-54", "desk", "clock/bus", "At ~7~ I ate. At 8 I left.", "At ~9~ I rode. At 10 I arrived.", "I left at 8 and arrived at 10.", "I arrived at 8 and left at 10.", "将四个时刻分别接回紧随的动作。"],
    ["english.yilin-6l-cookbook-search", "按角色的做饭计划选择阅读栏目", "2-55", "home", "apple/book", "I want to ~cook~ an apple pie.", "The guide has ~recipes~ and games.", "Read the recipes.", "Read the games first.", "根据实际要完成的事选择阅读栏目。"],
    ["english.yilin-6l-dream-action", "把卡通角色的职业愿望改写成近期行动", "2-56", "class", "paint/calendar", "I dream of being an ~artist~.", "I have some paper ~today~.", "I'll sketch a tree today.", "I became an artist years ago.", "把职业愿望落实成今天能做的行动，保留时间。"],
    ["english.yilin-6l-party-guest", "从派对准备和现场反应认出意外来客", "2-57", "home", "cake/dog", "We set a place for ~Aunt Jo~.", "“A ~puppy~! What a surprise!”", "The puppy was unexpected.", "Aunt Jo was unexpected.", "准备好的位置和现场的惊呼分别指向预期和意外。"],
    ["english.yilin-6l-return-kindness", "按相助的先后读出寓言中友谊的来由", "2-58", "field", "bird/dog", "The dog ~saved~ a bird.", "Later the bird ~led him home~.", "They helped each other.", "Only the dog ever helped.", "两次相助方向相反，解释了友谊的来由。"],
    ["english.yilin-6l-shopping-bag", "用数量变化核对购物故事的结尾", "2-59", "shop", "#5/#2", "I ~bought five~ apples.", "I gave ~two~ to Jo.", "I had three left.", "I had seven left.", "gave 表示送出，按五减二更新余量。"],
    ["english.yilin-6l-two-stops", "沿行车故事配对两次停车的原因", "2-60", "town", "bus/dog", "First we stopped at a ~red light~.", "Next a ~dog~ crossed the road.", "The dog caused the second stop.", "The dog caused the first stop.", "按 first 和 next 分开两次停车。"],
    ["english.yilin-6u-birthday-surprise", "分清节日探望的原意和听到的生日消息", "2-61", "home", "gift/cake", "We went to wish her ~Happy New Year~.", "“It's my ~birthday~ too,” she said.", "We learned about her birthday there.", "The birthday was our original reason.", "拜访原意在前，too 补充现场才听到的信息。"],
    ["english.yilin-6u-book-mix-up", "根据最后一句修正弄坏图书的猜测", "2-62", "class", "book/cat", "“Did the ~cat~ tear it?”", "“~I did~,” said Tom.", "Tom tore the book.", "The cat tore the book.", "I did 回答刚才的问题，推翻对猫的猜测。"],
    ["english.classify-entertainment-by-performance-evidence", "从表演线索辨认常见娱乐活动", "2-63", "stage", "music/flag", "People ~moved to the beat~.", "They turned in ~pairs~.", "It sounds like a dance.", "It sounds like silent reading.", "结合节拍和成双转身的动作推断活动。"],
    ["english.compare-two-fable-actions-and-lessons-using-evidence", "比较两个英语故事的做法、结果和可支持的寓意", "2-64", "farm", "plant/leaf", "A: She ~watered~ it. It grew.", "B: He ~forgot~. His plant dried.", "Care made a difference here.", "Both plants grew without care.", "对照两则故事中的照料方式与结果，限定在这两个例子。"],
    ["english.explain-a-neighbourhood-compromise-with-two-actions-and-a-result", "用双方行动和通行结果解释邻里协商故事", "2-65", "town", "bike/bus", "One rider ~moved her bike~.", "A driver ~waited~. Both passed.", "Both made room in different ways.", "Only the rider changed anything.", "移车和等待由不同人完成，结果是双方都能通过。"],
    ["english.fltrp-seven-lower-distinct-delayed-reason", "用英语叙事末尾揭晓的动机解释人物早先的选择", "2-66", "shop", "gift/smile", "Jo chose the ~smallest~ box.", "“It will ~fit~ his bag,” she said.", "She had his bag in mind.", "She said it was the cheapest.", "结尾解释了大小选择，故事没有提供价格。"],
    ["english.fltrp-seven-lower-distinct-diary-legacy", "在英文旅行人物传记里区分实地发现、记录与后世影响", "2-67", "trip", "plant/book", "A traveller ~found~ a plant.", "His notes ~guided later teams~.", "His record helped others later.", "The later teams wrote his notes.", "发现和记录属于旅行者，后来的使用属于其他团队。"],
    ["english.fltrp-seven-lower-distinct-museum-question", "从英语游记中识别参观后仍未解决的疑问", "2-68", "trip", "house/zoom", "We saw the tower and its ~date~.", "~Who built it~? No sign told us.", "The builder is still unknown to us.", "We never learned its date.", "看见日期不代表也知道建造者，注意未回答的问题。"],
    ["english.fltrp-seven-lower-distinct-race-tension", "按英语比赛报道中的时间与距离线索发现开篇悬念", "2-69", "field", "clock/flag", "Only ~one minute~ left!", "The finish was ~400 metres away~.", "Could she cover 400 m in a minute?", "Had she already finished?", "剩余时间配合剩余距离形成悬念，结局尚未揭示。"],
    ["english.fltrp-seven-upper-distinct-animal-message", "给英文动物故事结尾配有前文依据的保护启示", "2-70", "field", "bird/tree", "Birds ~nested~ in the old tree.", "People ~kept~ the tree.", "Keeping nesting places can help birds.", "All birds need the same tree.", "依据具体巢址提出适度的保护启示。"],
    ["english.fltrp-seven-upper-distinct-brothers-first", "读英文兄弟故事时分清愿望与为此想出的办法", "2-71", "home", "bike/box", "My brother ~wanted~ a bike.", "He put his coins in a ~box~.", "Saving was his plan.", "He already had the bike.", "愿望是买车，存钱是实现愿望的做法。"],
    ["english.fltrp-seven-upper-distinct-classroom-pause", "从英语课堂叙事中找出停笔和举手之间的想法", "2-72", "class", "book/who", "My pen stopped. “~Why not ask~?”", "I ~raised~ my hand.", "I decided to ask for help.", "I had decided to leave.", "中间的内心活动说明后来为什么举手。"],
    ["english.fltrp-seven-upper-distinct-problem-map", "用英语分类节日故事中的难题、解决办法和最后感受", "2-73", "town", "place/smile", "~Lost~ at the fair, I found a map.", "I got back and felt ~relieved~.", "Problem: lost. Help: map. Feeling: relief.", "Problem: map. Help: relief. Feeling: lost.", "按发生顺序分辨处境、解决办法和最后的感受。"],
    ["english.fltrp-wusi-seven-upper-distinct-fable-hint", "根据英文寓言开头的承诺预测后文会考验什么", "2-74", "field", "pair/rain", "“I ~promise~ I'll stay with you.”", "A ~storm~ was coming.", "Will the friend keep the promise?", "Has the friend already left?", "承诺和困难预示后面的考验，现有线索没有给出结果。"],
    ["english.fltrp-wusi-seven-upper-distinct-mirror-position", "在英文寓言中依据人物站位解释为什么所见不同", "2-75", "desk", "#6/#9", "We stood at ~opposite ends~.", "I read ~6~. My friend read 9.", "The viewing direction may explain it.", "One of us must be lying.", "从纸的另一端看，数字方向会反转。"],
    ["english.pep-seven-lower-distinct-story-ending", "根据英语故事词条判断意外结局与人物预期", "2-76", "home", "gift/book", "I ~expected~ a toy.", "Inside was a ~book~.", "The book surprised me.", "The toy was inside.", "用实物核对预想，不把期待当作结局。"],
    ["english.relate-school-advice-to-a-specific-problem", "用学校故事中的行动解释一条建议", "2-77", "class", "pair/book", "“~Ask~ a partner first.”", "Her classmate ~showed~ her the line.", "A partner helped her find the clue.", "She never asked anyone.", "用后来的具体帮助解释建议的作用。"],
    ["english.she54-seven-lower-distinct-culture-action", "从英文营地故事里找出用差异促成沟通的行动", "2-78", "field", "speaker/paint", "We used ~different languages~.", "I ~drew~ the path. He nodded.", "Drawing gave us a way to communicate.", "We had to speak the same language.", "语言不同促使人物改用图画沟通。"],
    ["english.she54-seven-lower-distinct-rainbow-image", "从英文助人故事的结尾解释彩虹与乌云的比喻", "2-79", "rain", "rain/smile", "I felt alone under a ~dark cloud~.", "Her help was my ~rainbow~.", "The rainbow suggests new hope.", "She reported tomorrow's weather.", "联系孤独和得到帮助的变化理解两处比喻。"],
    ["english.she54-seven-lower-distinct-repeat-image", "联系英文故事结尾解释题目中收获的两层含义", "2-80", "farm", "apple/pair", "We picked ~apples~ together.", "I also ~gained a friend~.", "Our harvest included friendship.", "The harvest was only about fruit.", "标题里的收获同时指果实和友谊。"],
    ["english.she54-seven-lower-distinct-story-planning", "用英文引导问题检查故事草稿缺失的情节", "2-81", "story", "kit/zoom", "Draft: ~lost~ a bag, then got it back.", "Reader: “~How~ did it return?”", "Add the missing action.", "Remove the problem.", "读者追问的是从丢失到找回之间缺少的经过。"],
    ["english.she54-seven-lower-distinct-unseen-rule", "从英文故事里的时间限制解释无人看见时的选择", "2-82", "town", "clock/kit", "The bus was due. ~Nobody saw me~.", "I ~returned~ the bag and missed it.", "I chose to help despite the delay.", "I caught the bus before helping.", "时间有代价，又无人监督，人物仍把包送回。"],
    ["english.she54-seven-upper-distinct-opportunity-outcome", "读英文故事结尾分清新机会和已经取得的结果", "2-83", "stage", "mail/star", "I got an ~invitation~ to try out.", "The team will decide ~next week~.", "I have a chance to join.", "I've already made the team.", "邀请试选带来机会，决定还在未来。"],
    ["english.she54-seven-upper-distinct-review-notes", "扫描动画介绍时区分故事冲突、场景和人物造型", "2-84", "stage", "night/door", "A fox in a ~blue coat~ comes home.", "The door is ~locked~. No key!", "Getting inside is the problem.", "The blue coat is the conflict.", "先分清造型和真正妨碍行动的困难。"],
    ["english.story-ending-keep-established-character-goal-and-object", "写英语故事结尾时保留前文已确立的目标与线索", "2-85", "park", "dog/animal", "We went to ~find our dog~.", "Fresh ~paw prints~ led to a gate.", "We followed the prints to the gate.", "We forgot the dog and bought a ship.", "续写要回应找狗的目标和脚印的去向。"],
    ["english.test-a-story-preview-against-the-next-scene", "依据英语故事的标题或图像预测，并用后文线索修正", "2-86", "town", "bus/bike", "Title: ~The Last Bus~.", "I missed it and ~cycled~ home.", "The title alone didn't tell how I got home.", "The title proves I took the bus.", "标题能引出预测，正文里的交通方式用于修正。"],
    ["english.write-a-helping-story-with-action-and-change", "写帮助他人的经历时交代行动和改变", "2-87", "class", "book/smile", "I ~read the note aloud~ for him.", "He ~understood~ the task at last.", "My reading helped him understand.", "He understood it before I read it.", "按行动和改变写清帮助的作用。"],
    ["english.yilin-seven-lower-distinct-landscape-season", "从英语游记找出季节变化和相应的景观线索", "2-88", "field", "leaf/snow", "We saw ~gold leaves~ in autumn.", "In winter, ~snow~ covered the path.", "Leaves first, then snow.", "Snow came before the autumn leaves.", "季节与景观线索应一一对应。"],
    ["english.yilin-seven-lower-distinct-magical-clue", "从英文故事简介发现使日常场景变成幻想故事的线索", "2-89", "home", "seat/speaker", "I sat on a ~chair~ at home.", "Then it ~asked my name~.", "The talking chair signals fantasy.", "Sitting at home is the fantasy.", "日常物品做出超常行为，故事才出现幻想色彩。"],
    ["english.yilin-seven-lower-distinct-story-prediction", "根据英文工厂故事结局选择有前文铺垫的续篇", "2-90", "lab", "box/lamp", "A factory robot found a ~switch~.", "It was labelled “~Light~.”", "It may try the light switch.", "It must fly to another planet.", "有铺垫的续写应利用刚发现的装置，同时保留推测。"],
    ["english.yilin-seven-upper-distinct-teacher-profile", "依据英语人物卡线索介绍老师的学科和课堂行为", "2-91", "class", "globe/place", "Mr Wu teaches ~geography~.", "He ~draws maps~ in class.", "He teaches geography with maps.", "He teaches only music.", "一条说明任教学科，另一条说明课堂行为。"],
    ["english.explain-a-simile-by-its-shared-property", "从情节线索确定明喻双方的共同点", "2-92", "field", "bird/flag", "“She ran like the ~wind~.”", "She reached the gate in ~seconds~.", "The comparison is about speed.", "The comparison is about colour.", "动作快慢有时间线索支撑，颜色没有。"],
    ["english.fltrp-eight-lower-distinct-cause-chain", "按英语善意故事图追踪早年帮助如何影响职业选择", "2-93", "class", "book/who", "A teacher ~helped~ me as a child.", "Now I ~teach~ to pass that on.", "Early help shaped my choice.", "My job came before that help.", "pass that on 把早年经历同现在的职业选择连起来。"],
    ["english.fltrp-eight-lower-distinct-family-repair", "按英语家庭经历写作框架区分解决办法和结果", "2-94", "home", "calendar/smile", "We ~made a timetable~ for chores.", "There were ~fewer arguments~.", "The timetable was our solution.", "Fewer arguments were the method.", "排表是办法，争执减少是结果。"],
    ["english.fltrp-eight-lower-distinct-setback-draft", "给英语挫折经历补一条从行动中得出的启示", "2-95", "field", "ball/flag", "I ~missed~ the goal. I practised.", "Next time I ~scored~.", "Practice helped me improve.", "Missing once meant I could never score.", "从实际改进概括启示，避免把一次挫折扩大到以后。"],
    ["english.fltrp-eight-lower-distinct-story-title", "根据英语叙事情节解释团队标题的含义", "2-96", "stage", "pair/star", "Title: ~Many Hands~.", "Each player ~built part~ of the set.", "The title points to teamwork.", "One person made the whole set.", "用分工搭布景的行动解释标题。"],
    ["english.fltrp-eight-lower-distinct-team-draft", "用英语团队故事中的做法解释成果怎样取得", "2-97", "class", "paint/book", "Jo ~drew~. Al wrote.", "They ~checked each other's work~.", "Sharing and checking helped the team.", "They completed it without speaking or sharing.", "分工与相互检查共同说明成果怎样取得。"],
    ["english.fltrp-eight-upper-distinct-instead-form", "在英文经历中用 instead of 表示未选的替代动作", "2-98", "trip", "bus/bike", "I ~cycled~ instead of taking the bus.", "I parked my ~bike~ at school.", "I chose cycling.", "I took the bus.", "instead of 后面是没有选择的做法。"],
    ["english.fltrp-eight-upper-distinct-mutual-space", "从英文邻里故事里辨认双方各让一步形成的结果", "2-99", "town", "tree/door", "Jo ~moved~ the pots.", "Ben ~narrowed~ his stall.", "Both made space.", "Only Jo gave up space.", "两个人分别采取行动，通道因此多出空间。"],
    ["english.fltrp-eight-upper-distinct-result-clause", "用 so…that 在英文童话中分出程度和结果", "2-100", "story", "lamp/night", "The room was ~so dark~", "~that~ I could not see the door.", "Darkness caused the difficulty.", "Not seeing caused the darkness.", "so 引出程度，that 引出这种程度带来的结果。"],
    ["english.fltrp-eight-upper-distinct-season-clue", "把英文童话中的季节异常与人物去留相连", "2-101", "snow", "snow/sun", "While Winter stayed, ~snow~ fell.", "When she ~left~, spring returned.", "The season changed as she left.", "Spring came while she stayed.", "拟人化的 Winter 离开，季节才恢复变化。"],
    ["english.fltrp-wusi-eight-upper-distinct-craft-lineage", "按英语工艺传承故事区分学习来源与当下验证作品的行动", "2-102", "desk", "paint/zoom", "~Grandma~ taught me the pattern.", "Today I ~compare~ mine with hers.", "Grandma taught it. I check it now.", "I taught Grandma before checking.", "分开早期学习来源和当下验证作品的动作。"],
    ["english.fltrp-wusi-eight-upper-distinct-gift-constraint", "在英语礼物故事中追踪人物的愿望、有限资源和选择", "2-103", "shop", "#5/gift", "I had ~five coins~ for a gift.", "A book cost six. A pen cost ~four~.", "The pen was within my budget.", "Both gifts were affordable.", "把已有五枚与每种价格对照，不能只看想买什么。"],
    ["english.fltrp-wusi-eight-upper-distinct-ironic-gift", "用英语故事的两条线索解释礼物暂时无用却令人感动的结局", "2-104", "home", "bike/gift", "She had ~sold her bike~.", "He had bought a ~new bike bell~ for her.", "The thoughtful bell had no bike to go on.", "She rode away using the new bell.", "好意和暂时用不上可以同时成立，需合并两条线索。"],
    ["english.kepu8-learner-link-a-changed-action-and-a-later-evidence-check", "从英语学习经历分读起点、实际改变和后续可见进展", "2-105", "class", "book/chart", "At first I ~read one page~ a week.", "I read daily. Now I finish ~five~.", "My routine changed before the gain.", "I started with five pages a week.", "起点、行动变化和现在的进步要按时间分别记录。"],
    ["english.kepu8-lower-explain-cost-of-shortcuts", "用英语寓言中长远收益的变化解释人物选择", "2-106", "farm", "apple/tree", "I could eat the fruit or ~plant~ it.", "The tree might feed us for ~years~.", "A later benefit may explain planting.", "Planting gives more fruit immediately.", "比较眼前和未来收益，保留 might 表示的可能性。"],
    ["english.kepu8-lower-match-a-character-to-two-clues", "用两条英语描述共同锁定故事人物", "2-107", "park", "coat/ball", "Jo and Al wear ~yellow~.", "Only ~Al~ holds a ball.", "Al fits both details.", "Yellow alone identifies Al.", "同时满足两条描述才能确定人物。"],
    ["english.kepu8-lower-same-novel-different-picks", "辨认英语对话中共同阅读与不同人物选择", "2-108", "class", "book/pair", "We read the ~same story~.", "I chose Jo. Sam ~preferred Lee~.", "Same text, different favourites.", "We both chose Jo.", "阅读材料相同不代表人物选择相同。"],
    ["english.kepu8-lower-separate-a-characters-dream-from-its-outcome", "在英语作品介绍中区分人物愿望与最终结局", "2-109", "stage", "star/paint", "Lin ~wanted~ the leading role.", "She became the ~set designer~.", "She designed the set in the end.", "She got the leading role.", "区分角色愿望和最终职责。"],
    ["english.ljpep-eight-upper-distinct-hobby-start", "把英语爱好经历的起点和现在坚持的原因放回导图", "2-110", "class", "paint/pair", "I ~started~ drawing to join my friend.", "I ~still draw~ because it calms me.", "I keep drawing for the calm it brings.", "I started because it was calming.", "开始和坚持的原因可能不同，留意时间标记。"],
    ["english.ljpep-eight-upper-distinct-sequence-clues", "用英语故事中的时间标记还原先发生却后交代的经历", "2-111", "trip", "bus/clock", "I arrived ~at nine~.", "~An hour earlier~, I had left.", "I left at eight.", "I left at ten.", "第二句是补叙。以九点为基准倒推一小时。"],
    ["english.pep8-cut-decorative-details-from-an-event-summary", "压缩英文故事时保留困境、关键行动和结果", "2-112", "trip", "place/house", "Lost, we ~followed a map~.", "We ~reached home~ before dark.", "Lost, we used a map and got home.", "We stayed lost and had no map.", "缩写要保留困境、关键行动和结果。"],
    ["english.revise-an-opening-paragraph-prediction-using-later-reading-evidence", "用后文证据修订对故事开头的英文预测", "2-113", "field", "rain/sun", "“It will ~rain~,” I guessed.", "The sun shone ~all day~.", "I need to revise my prediction.", "My guess is proof of rain.", "预测要根据后来实际观察到的天气调整。"],
    ["english.sflep-eight-lower-use-a-rhetorical-question-to-reveal-a-language-mix-up", "用英语反问点出语言误会中的反差并交代正确含义", "2-114", "class", "book/clock", "I heard “~by Friday~” as “on Friday”.", "“~Isn't~ Thursday early enough?”", "By Friday allows an earlier time.", "By Friday forbids doing it earlier.", "反问用周四举例，点出截止时间与限定某天的差异。"],
    ["english.sh8-heritage-keep-material-tool-and-craft-action-separate-in-a-profile", "用英语把工艺人物的材料、工具和关键做法写到正确栏目", "2-115", "desk", "tree/paint", "She worked with ~wood~.", "She ~painted~ it with a brush.", "Material: wood. Tool: brush.", "Material: brush. Tool: wood.", "with 后面的成分可表材料或工具，要结合前面的动作。"],
    ["english.sh8-imagine-choose-refuse-or-cannot-by-distinguishing-willingness-from-ability-in-a-story", "按故事线索区分角色拒绝和当时无法做到", "2-116", "town", "bus/clock", "“I ~can't~ come.”", "“The last bus has ~gone~.”", "Transport may be the barrier.", "This proves she dislikes the host.", "客观条件可以解释无法到场，不能武断推断态度。"],
    ["english.sh8-imagine-reinterpret-the-visitor-label-after-a-late-narrative-clue", "用结尾新线索调整科幻故事中“来访者”的指向", "2-117", "night", "star/box", "A “~visitor~” flashed above us.", "It was our own ~returning probe~.", "The visitor was a probe.", "An alien definitely landed.", "根据最后揭示的身份重读引号中的称呼。"],
    ["english.sh8-imagine-revise-a-surprising-ending-so-that-a-clue-explains-the-outcome", "回读前文线索，修订英语故事的意外结局", "2-118", "story", "dog/coat", "I thought a ~dog~ was in the hall.", "It was my ~coat~ on a chair.", "The shape fooled me.", "A real dog was on the chair.", "意外发现修正前面的猜测。"],
    ["english.sh8-learn-by-doing-use-matching-story-moments-to-explain-why-a-fairy-tale-character-revises-a-wish", "找前后成对的情节说明童话角色为何改了愿望", "2-119", "story", "gift/pair", "I wished for a ~palace~.", "Alone there, I wished for ~friends~.", "Loneliness may explain the new wish.", "I still wanted only a larger home.", "比较前后愿望，寻找中间发生的变化。"],
    ["english.she-eight-lower-distinct-narrator-knowledge", "区分英语小说导读的背景资料和第一人称当时知道的事", "2-120", "story", "book/zoom", "Guide: the visitor is a ~detective~.", "“Who ~is~ he?” I wondered then.", "The guide knows more than I did.", "I recognised him immediately.", "导读给出的资料未必是第一人称叙述者当时知道的事。"],
    ["english.she-eight-lower-distinct-promise-action", "用英语小说中尝试前后的语言和动作追踪信心变化", "2-121", "stage", "sad/smile", "“I ~can't~ do it,” I whispered.", "After one try I said, “~Again~!”", "I sound more confident now.", "My confidence clearly fell.", "结合前后话语和再次尝试的意愿推断变化。"],
    ["english.she-eight-lower-distinct-result-story", "用 so 与 that 把英语故事里达到的程度和产生的结果连起来", "2-122", "stage", "music/pair", "She played ~so beautifully~", "~that~ everyone fell silent.", "The music made the room fall silent.", "Silence made her play beautifully.", "先辨认 so 修饰的程度，再找 that 后的结果。"],
    ["english.she-eight-lower-distinct-turning-signal", "借英语叙事中的意外信号找出研究方向改变的时刻", "2-123", "lab", "chart/zoom", "We ~expected~ a flat line.", "A ~spike~ made us change our question.", "The spike redirected the study.", "A flat line made us change plans.", "预期中的平线和实际异常信号不能互换。"],
    ["english.she-eight-lower-distinct-witness-voice", "将英语第三人称经历改成当事人口述并保留他人动作", "2-124", "class", "pair/book", "~May~ wrote. Ben drew.", "Now ~May~ tells the story.", "I wrote and Ben drew.", "I drew and Ben wrote.", "换成第一人称时只替换讲述者，不交换他人的动作。"],
    ["english.she54-eight-upper-distinct-science-fiction-summary", "在英文科幻简介中区分故事已交代的发现与读者的续写预测", "2-125", "night", "star/zoom", "The crew ~found~ an empty ship.", "A reader asks, “~Might~ they return?”", "The ship was found. A return is uncertain.", "The crew saw everyone return.", "确认的发现与读者提出的预测要分别表达。"],
    ["english.she54-eight-upper-distinct-team-ending", "用团队经历中的具体行动支撑英文故事结尾的收获", "2-126", "class", "book/pair", "We ~exchanged drafts~ and checked them.", "I found a mistake ~with Jo's help~.", "Sharing drafts improved my work.", "Working with Jo prevented all mistakes forever.", "具体行动能支撑这次收获，不能推出永远不再出错。"],
    ["english.tell-a-reconciliation-story-through-both-sides-actions", "写英语和解故事时交代双方行动和解决过程", "2-127", "park", "speaker/pair", "I ~apologised~ for the remark.", "Lee ~accepted~. We talked again.", "My apology and Lee's reply helped.", "I solved it without Lee's response.", "和解要写双方如何回应以及关系怎样改变。"],
    ["english.test-a-fictional-characters-inference-against-what-they-actually-saw", "结合人物真正看到的事核对其关于旧媒介的猜测", "2-128", "home", "book/speaker", "I saw a ~record~ on the shelf.", "I ~guessed~ it still played.", "I saw it, but I didn't hear it play.", "I proved the record still worked.", "看到实物只能确认存在，能否播放仍是猜测。"],
    ["english.write-a-recovery-story-with-actions-and-confirmed-support", "写英语灾后故事时保留当事人的行动和已知支持", "2-129", "town", "rain/house", "After the flood, I ~called~ our neighbour.", "She ~offered a room~.", "I called and she offered shelter.", "I rebuilt every house myself.", "保留已知行动和得到的支持，不补写没有依据的结果。"],
    ["english.yilin-eight-lower-practice-snow-story", "凭英语短故事的动作细节推断等待的原因", "2-130", "town", "clock/bus", "She checked her ~watch~ twice.", "She kept looking ~down the bus lane~.", "She may be waiting for a bus.", "She is certainly fixing the road.", "两项动作支持等车的可能性，推断时保留余地。"],
    ["english.yilin-eight-lower-story-steps", "用英语故事的必要前提复原行动顺序", "2-131", "home", "key/door", "You need the ~key~ to enter.", "Lee got it and ~opened~ the door.", "Getting the key came first.", "He entered before he had the key.", "在此情境中拿到钥匙是开门的前提。"],
    ["english.yilin-eight-upper-distinct-discovery-use", "在英文人物传记中区分自然发现和改进日用品的发明", "2-132", "lab", "leaf/coat", "She ~noticed~ how rain rolled off leaves.", "She ~designed~ a new raincoat.", "She observed a leaf and made a coat.", "She invented the leaf.", "自然特征是发现，利用发现设计的物品才是发明。"],
    ["english.yilin-eight-upper-distinct-experience-ending", "为英文亲历记叙文选择与现场经过一致的结尾", "2-133", "trip", "bus/house", "I ~missed~ the last bus.", "My aunt ~drove me home~.", "I arrived in my aunt's car.", "I caught the last bus home.", "第一人称结尾必须与已有交通方式一致。"],
    ["english.yilin-eight-upper-distinct-story-reorder", "在英文手作故事中追踪建议前的事件和建议后的反应", "2-134", "desk", "paint/zoom", "The paint ran. “Try ~less water~.”", "I ~tried again~. The lines stayed sharp.", "The change followed the advice.", "The lines were sharp before I tried.", "按问题、建议、尝试和结果核对先后。"],
    ["english.bnu-nine-upper-separate-an-absence-from-a-loss-of-trust", "从英文小说的离开原因和后续举动判断人物是否改变信任", "2-135", "story", "sad/key", "I left because I ~doubted~ him.", "Later I gave him ~my only key~.", "My trust may have grown.", "Nothing suggests any change.", "把离开的原因和后来授予信任的动作对照。"],
    ["english.fltrp-nine-upper-distinct-art-response", "在英语传承故事里追踪观众回应怎样改变表演者的想法", "2-136", "stage", "music/pair", "I feared no one would ~care~.", "They asked for ~another performance~.", "The audience showed interest.", "Everyone refused to listen.", "观众的实际反应可以修正原来的担心。"],
    ["english.fltrp-nine-upper-distinct-fantasy-warning", "在英语环保寓言里根据结尾异象修正人物的判断", "2-137", "water", "fish/zoom", "“The pond is ~fine~,” I thought.", "By morning the ~fish had gone~.", "I should check my first judgement.", "I know exactly why the fish left.", "异常现象足以促使复查，但不能单凭这一点确定原因。"],
    ["english.fltrp-nine-upper-distinct-gift-twist", "沿英文故事两条赠礼线索解释结尾的意外", "2-138", "home", "gift/book", "I ~bought Jo a book~.", "She gave me ~the same title~!", "We chose the same book for each other.", "I gave both books to Jo.", "两份礼物的方向相反，意外在于书名相同。"],
    ["english.fltrp-wusi-nine-distinct-not-yet", "解释英文成长故事中加入 yet 后自我判断怎样改变", "2-139", "class", "sad/smile", "“I can't do it,” I said.", "My friend added “~yet~”.", "I may be able to do it later.", "I can never learn it.", "否定句加 yet 表示目前还没做到，为将来留出可能。"],
    ["english.fltrp-wusi-nine-distinct-repeat-trigger", "在英文游记中区分一次经历与每逢某事的重现", "2-140", "trip", "rain/calendar", "~Once~ we walked in the rain.", "~Whenever~ it rains, I remember it.", "One walk comes back to me many times.", "We took that same trip every rainy day.", "反复出现的是回忆，不能把一次经历改写成每次都去。"],
    ["english.lujiao-pep-wusi-nine-whole-distinct-twist", "用英文戏剧末尾的新信息重读人物早先的决定", "2-141", "stage", "seat/pair", "I ~kept a seat~ empty.", "My ~brother~ arrived just in time.", "I may have saved it for him.", "I had no reason to save a seat.", "最后到场的人能解释之前留下空位的决定。"],
    ["english.pep-nine-upper-distinct-life-events-order", "从英文人物大事排序题补回未直接标年的经历", "2-142", "desk", "calendar/#1", "She graduated in ~2018~.", "~A year later~ she began teaching.", "She started teaching in 2019.", "She started teaching in 2017.", "以明确年份为参照，向后加一年。"],
    ["english.sh9-family-distinguish-a-narrators-later-ethical-reminder-from-a-literal-return-to-the-scene", "把成年叙述者被提醒的旧经历与实际重返现场区分开", "2-143", "home", "house/book", "The smell ~reminded~ me of school.", "I was reading ~at home~.", "I remembered school from home.", "I physically went back to school.", "回想过去不等于实际回到那个地点。"],
    ["english.sh9-leisure-rebuild-a-studio-storys-role-change-and-confirmed-outcome", "追踪英语演播故事中的临时代替和最后结果", "2-144", "stage", "speaker/smile", "Jo ~stood in~ for the host.", "Her show ~went well~.", "The replacement was a success.", "The show was cancelled.", "分清临时代替与最终播出效果。"],
    ["english.sh9-love-interpret-a-surprise-ends-new-explanation-by-matching-it-to-an-earlier-clue", "用结尾揭示的原因重读前面同一条异常线索", "2-145", "night", "lamp/door", "Her light stayed ~on~ all night.", "She was ~waiting for Dad~.", "The light may have been for Dad.", "Her light proves she forgot to sleep.", "用结尾揭示的等待解释前文反复出现的灯光。"],
    ["english.sh9-love-use-an-available-amount-and-a-stated-goal-to-explain-a-fictional-choice", "用英语叙事记下已有数额和目标限制后解释选择", "2-146", "shop", "#8/#10", "I had ~eight~ coins.", "A ten-coin book was my ~goal~.", "I needed two more coins.", "I already had two extra coins.", "目标十枚减已有八枚，得到缺口。"],
    ["english.sh9-twain-use-what-happens-around-a-verb-to-choose-its-meaning-in-a-story", "从英语故事前后行动选出词语在本句的意义", "2-147", "town", "bus/clock", "I ran to ~catch~ the bus.", "A moment later I was ~on board~.", "Catch here means get on in time.", "Catch here means throw a ball.", "随后登车的动作确定 catch 在这里的意思。"],
    ["english.shanghai-wusi-nine-upper-distinct-trip-story", "把英文旅行故事中的意外、感受与原因写成连贯片段", "2-148", "trip", "rain/smile", "Rain ~cancelled~ the walk.", "I was ~glad~ to rest after a long trip.", "I welcomed the unexpected break.", "I was upset because I could not rest.", "意外不必对应负面感受，注意人物自己的理由。"],
    ["english.she54-nine-lower-scene-cards", "按英文故事中的可见动作补齐前后两个场景", "2-149", "park", "ball/pair", "Jo ~threw~ the ball to Sam.", "Sam ~caught~ it and smiled.", "First Jo threw it. Then Sam caught it.", "Sam threw the ball first.", "用可见的动作和人物补齐先后两个场景。"],
    ["english.transition-speech-connect-experience-value-and-future-action", "在英语毕业演讲中用一段经历连起收获与未来行动", "2-150", "stage", "speaker/pair", "A classmate ~helped me speak~.", "Next year I'll ~help others~.", "I plan to pass that help on.", "I plan to stop helping altogether.", "把过去得到的帮助和未来打算做的事情连起来。"],
    ["english.yilin-nine-upper-distinct-career-cloze-inflection", "依据职业经历语境选择英文传记中的动词形式", "2-151", "desk", "calendar/who", "In ~2010~ she began as a guide.", "She ~still works~ there today.", "She started then and works there now.", "She starts in 2010 and stopped last year.", "明确过去时间配过去式，今天仍在做的工作用现在时。"],
    ["english.yilin-nine-upper-distinct-ending-reframes-clue", "用英文小说结尾的揭示重新解释反常细节", "2-152", "night", "door/gift", "Why was the room ~locked~?", "Inside they were ~wrapping my gift~.", "They may have wanted a surprise.", "The room was definitely empty.", "结尾揭示活动，帮助解释前面不寻常的关门行为。"],
    ["english.yilin-nine-upper-distinct-peanut-comparison", "从英语散文的果实对比读出父亲的评价标准", "2-153", "farm", "apple/leaf", "I chose the ~biggest~ apple.", "Dad kept the small one with ~better taste~.", "Dad valued taste over size.", "Size mattered most to Dad.", "对比相同选择中父子各自看重的标准。"],
    ["english.yilin-nine-upper-distinct-play-next-entrance", "根据英文剧本的入场提示续写下一幕开头", "2-154", "stage", "door/who", "Direction: ~Ana enters~.", "She carries a ~letter~.", "Ana walks in with a letter.", "Ana leaves empty-handed.", "下一幕开头同时保留入场方向和携带物品。"],
    ["english.yilin-nine-upper-distinct-reflective-journal-choice", "追踪英文日记里从家人提问到个人决定的过程", "2-155", "home", "speaker/book", "“What ~will you do~?” Dad asked.", "I decided to ~keep a diary~.", "The question led to my own decision.", "Dad wrote the diary for me.", "把家人提问和本人作出的决定分开记录。"]
  ].forEach(install);
  return labs;
})();
