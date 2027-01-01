// Original classroom scenes. No personal data collection or external requests.
const lessons887Labs=(()=>{
  const {labs,lab,range:R,choose:C,ink,teal,mint,blue,sky,ochre,gold,orange,ivory,paper,
    rect:b,dot:d,line:l,path:p,txt:t,place:at,repeat:r,tap,drag,grip,tree}=projectLabKit('english880 lessons887');
  const deep='#124663',dark='#113047',sea='#87cddd',lake='#267d9c',leaf='#8cc76f',pine='#226855',grass='#529b60',soil='#a06543',sand='#ecd097',foam='#e6f5f4',
    plum='#7d5395',lilac='#eae0f5',coral='#db795e',rose='#b53f51',pink='#f4a6a0',blush='#ffe4da',steel='#56828e';
  const f=(x,n=2)=>+x.toFixed(n),sin=a=>Math.sin(a*Math.PI/180),cos=a=>Math.cos(a*Math.PI/180),clamp=(x,a,z)=>Math.max(a,Math.min(z,x));
  const oval=(x,y,w,h,c,s='none',sw=1)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+w+'" ry="'+h+'" fill="'+c+'" stroke="'+s+'" stroke-width="'+sw+'"/>';
  const fade=(k,s)=>'<g opacity="'+k+'">'+s+'</g>';
  const size=(s,w,max)=>Math.min(max,w/[...String(s)].reduce((a,c)=>a+(/[^\x00-\xff]/.test(c)?1.04:c===' '?.36:.69),0));
  const T=(x,y,s,w=130,c=ink,h=14)=>'<g data-caption>'+t(x,y,String(s).replaceAll('&','&amp;').replaceAll('<','&lt;'),c,size(s,w,h))+'</g>';
  const tag=(x,y,s,w=112,c=paper,h=ink)=>b(x-w/2,y-12,w,25,c,8)+T(x,y+5,s,w-9,h);
  const field=(color=foam)=>b(0,0,360,200,color,0);
  const box=(x,y,w,h,c=paper)=>b(x+1,y+2,w,h,'#1048661d',10)+b(x,y,w,h,c,10);
  const press=(i,k,n,x,y,s,w)=>tap(i,k,b(x-w/2,y-14,w,28,n===k?gold:paper,8,n===k?ochre:'#a3c5c7',1)+T(x,y+5,s,w-7));
  const tabs=(i,n,labels,y=180,x=8,w=344)=>labels.map((s,k)=>press(i,k,n,x+(k+.5)*w/labels.length,y,s,w/labels.length-5)).join('');
  const rail=(i,n,min,max,y=179,x=27,w=306)=>l(x,y,x+w,y,'#abc8ca',5)+l(x,y,x+(n-min)*w/(max-min),y,teal,5)+grip(x+(n-min)*w/(max-min),y,i,w/(max-min));
  const arrow=(x,y,a,z,c=rose,w=2.6)=>l(x,y,a,z,c,w)+at(a,z,p('M0 0L-10 -5L-8 0L-10 5Z',c),1,Math.atan2(z-y,a-x)*180/Math.PI);
  const grid=(x,y,w,h,n=4,m=3)=>r(n+1,j=>l(x+j*w/n,y,x+j*w/n,y+h,'#679ca750',1))+r(m+1,j=>l(x,y+j*h/m,x+w,y+j*h/m,'#679ca750',1));
  const selectors={};
  function spec(key,numbers,make){for(const n of numbers){if(selectors[n])throw Error('Already illustrated '+n);selectors[n]=[key,make]}}


  // Small composite scenes are keyed by the kind of evidence, not its title.
  const tile=(shape,c=teal)=>b(-25,-27,50,54,ivory,5,c,1.5)+shape;
  const lines=(n=4)=>r(n,j=>l(-17,-12+j*8,17-(j%3)*5,-12+j*8,soil,2));
  const roof=(x,y,c)=>at(x,y,p('M-33 -7L0 -24L33 -7Z',c)+b(-29,-6,58,32,ivory,2)+r(5,j=>b(-25+11*j,-6,6,31,sand,1))+b(-32,24,64,5,c,1));
  const human=(x,y,k=1,c=teal)=>at(x,y,p('M-15 27L-10 -4Q0 -14 10 -4L15 27Z',c)+d(0,-16,10,sand,soil,1)+p('M-10 -17Q-8 -33 7 -25L11 -16Q-1 -24 -10 -17',deep),k);
  const group=(z=0)=>human(-17,-3,.72,pine)+human(16,-4,.74,z?rose:plum)+human(0,5,.91,z?soil:lake);
  const town=(x,y,k=1)=>at(x,y,b(-28,-11,56,37,sand,2)+p('M-34 -11L-6 -28H15L35 -11Z',soil)+r(3,j=>b(-22+17*j,-2,10,18,j===1?soil:ivory,1)),k);
  const railCar=()=>p('M-36 13V-15H9Q26 -15 38 12Q24 20 -36 15Z',paper,deep,2)+r(4,j=>b(-32+11*j,-10,8,11,blue,2))+l(-35,8,33,8,rose,3)+l(-37,21,36,21,deep,3);
  const vessel=()=>p('M-34 9H34L19 25H-18Z',soil)+l(-4,-28,-4,16,soil,3)+p('M-2 -26Q25 -21 28 4L-2 5Z',ivory,ochre)+p('M-8 -19L-28 4H-8Z',sand);
  const plot=()=>p('M-31 -2L-5 -21L31 1L5 23Z',leaf,pine,1.6)+r(4,j=>l(-24+7*j,2+4*j,-2+7*j,-14+4*j,pine,2));
  const ledger=()=>tile(b(-20,-20,40,7,teal,1)+grid(-20,-12,40,31,3,4));
  const calendar=()=>tile(b(-26,-26,52,13,rose,3)+r(3,j=>l(-16+16*j,-30,-16+16*j,-21,deep,4))+grid(-18,-8,36,27,4,3)+d(4,4,4,orange));
  const book=(c=teal)=>b(-22,-25,44,55,ivory,3,soil)+b(-24,-29,48,54,c,3)+l(-17,-28,-17,24,ivory,2)+b(8,-23,10,32,ivory,1)+r(3,j=>l(11,-18+j*9,15,-18+j*9,deep,2));
  const graph=()=>tile(r(4,j=>b(-19+j*10,19-[17,28,22,36][j],7,[17,28,22,36][j],j===3?orange:teal,1)));
  const scroll=(seal=false)=>tile(lines()+(seal?d(10,12,10,rose)+d(10,12,6,'none',sand):''))+b(-30,-27,60,5,soil,2)+b(-30,23,60,5,soil,2);
  const mountain=()=>p('M-36 25L-8 -30L3 -12L14 -21L36 25Z',pine)+p('M-20 -6L-8 -30L3 -12L-7 -6L-14 -11Z',paper);
  const atlas=()=>tile(p('M-18 -9L-1 -22L17 -8L14 16L-12 21Z',leaf)+p('M-16 16L-7 8L6 -7L11 -12','none',rose,2)+d(-16,16,4,rose)+d(11,-12,4,rose));
  const coin=()=>d(1,4,24,ochre)+d(0,0,24,gold,soil,1.5)+d(0,0,19,'none',ochre,2)+b(-7,-7,14,14,ivory,1,soil);
  const pen=()=>at(0,0,b(-4,-31,8,48,soil,2)+p('M-4 13Q-13 18 -3 32Q-7 25 5 20L4 13Z',deep),1,32);
  const stage=()=>b(-30,-24,60,46,deep,3)+p('M-31 -26H-7L-17 -3L-8 19H-31ZM31 -26H7L17 -3L8 19H31Z',rose)+human(0,1,.56,orange)+b(-34,21,68,5,soil,1);
  const store=()=>town(0,0)+r(5,j=>b(-28+j*11,-12,11,14,j%2?paper:rose,3));
  const mark=()=>p('M0 28Q-34 -11 -12 -22Q0 -31 12 -22Q34 -11 0 28Z',rose)+d(0,-10,9,ivory);
  const medallion=()=>d(0,0,27,teal)+d(0,0,20,'none',sand,2)+r(8,j=>at(0,0,oval(0,-9,3,9,gold),1,j*45));
  const photo=()=>b(-34,-25,68,50,ivory,3,soil,2)+b(-29,-20,58,37,sky,1)+at(-7,-1,mountain(),.62)+d(15,-11,6,gold);
  const rowIcons={
    书:book,
    文:scroll,
    图:atlas,
    址:mark,
    人:()=>human(0,0),
    众:group,
    日:calendar,
    表:ledger,
    册:()=>book(plum),
    财:coin,
    船:vessel,
    剧:stage,
    农:plot,
    徽:medallion,
    山:mountain,
    写:pen,
    画:photo,
    校:()=>roof(0,0,lake)+at(0,5,book(plum),.43),
    商:()=>store()+at(19,15,coin(),.55),
    学:()=>human(0,0)+at(0,11,book(plum),.57,-11),
    星:()=>d(0,0,26,deep)+d(-7,-8,7,gold)+r(6,j=>d(18*cos(j*60),18*sin(j*60),2,paper))
  };
  const icon=(key,x=0,y=0,z=1,a=0)=>at(x,y,rowIcons[key](),z,a);
  const split=(x,s='|')=>x.split(s);
  const sample=(points,t)=>{
    const u=clamp(t,0,100)*(points.length-1)/100,j=Math.min(Math.floor(u),points.length-2),q=u-j;
    return points[j].map((v,i)=>v+(points[j+1][i]-v)*q);
  };
  const trail=(points,k,c=rose,w=3)=>points.slice(1).map((target,j)=>l(...points[j],...target,'#92b0ad',w,'5 4')+(k>100*j/(points.length-1)?l(...points[j],...sample(points,Math.min(k,100*(j+1)/(points.length-1))),c,w):'')).join('');

  const colours=[teal,coral,plum,lake,soil],av=(x,y,key=0,mood=0,scale=1,active=false)=>at(x,y,
    oval(0,30,23,4,'#132e3c18')+b(-11,11,7,20,deep,3)+b(4,11,7,20,deep,3)+
    p('M-10 2Q-16 4 -19 '+(active?-12:15)+'M10 2Q16 5 20 12','none',colours[key],6)+
    b(-13,-4,26,24,colours[key],7)+d(0,-15,17,'#ffcd92',soil)+
    (key%2?p('M-17 -12Q-25 -36 -1 -36Q21 -35 18 -12L9 -23Q-6 -15 -10 -21Z',deep):p('M-19 -15Q-19 -38 -1 -36L17 -28L20 -16L14 -22L4 -21L1 -27Q-6 -17 -19 -15',deep))+
    r(2,j=>d(j?7:-7,-14,2,ink)+oval(j?11:-11,-9,3,2,pink))+
    (mood===2?d(0,-7,3,rose):p('M-4 -7Q0 '+(mood===0?-2:mood===1?-7:-11)+' 4 -7','none',soil,1.6)),scale);
  const cloud=(x,y,w,s,c=paper,tail=0)=>b(x-w/2,y-16,w,30,c,11)+p('M'+(x+tail-6)+' '+(y+9)+'l6 13l8 -13Z',c)+T(x,y+5,s,w-10);
  const tick=(x,y,on,c=pine)=>d(x,y,11,on?c:ivory,c,1.3)+(on?p('M'+(x-6)+' '+y+'l4 4l8 -9','none',paper,2.5):l(x-5,y,x+5,y,c,2));
  const parcel=(x,y,z=1)=>at(x,y,b(-23,-19,46,43,sand,3,soil,1.3)+p('M-23 -19L-13 -29H22L23 -19Z',ivory,soil)+l(-6,-18,-6,24,ochre,7)+b(3,-8,15,15,paper,1),z);
  const flower=(x,y,c=gold)=>at(x,y,l(0,0,0,18,pine,2)+r(6,j=>at(0,0,oval(0,-8,4,7,c),1,60*j))+d(0,0,6,soil));
  const light=(x,y,z=1)=>at(x,y,d(0,-7,19,gold,ochre)+b(-9,8,18,17,deep,3)+r(3,j=>l(-8,10+j*5,8,10+j*5,steel,2))+p('M-3 7L-7 -5L0 1L7 -5L3 7','none',ochre,2),z);
  const heart=()=>p('M0 26C-53 -7 -15 -39 0 -15C15 -39 53 -7 0 26',rose);
  const phone=()=>b(-17,-28,34,56,deep,6)+b(-13,-20,26,39,sky,2)+d(0,23,2,paper)+at(0,0,heart(),.45);
  const fish=()=>p('M-12 0L-30 -14V14Z',teal)+oval(5,0,21,13,sea,pine)+d(16,-4,3,deep)+p('M9 -10Q0 0 9 10','none',lake,2);
  const ball=()=>d(0,0,24,orange,soil,2)+p('M0 -24V24M-24 0H24M-17 -15Q1 0 -17 15M17 -15Q-1 0 17 15','none',soil,2);
  const bowl=()=>p('M-28 0H28Q24 26 0 24Q-24 26 -28 0Z',teal)+oval(0,0,28,10,ivory,lake)+r(6,j=>d(j*6-15,sin(j*53)*5-2,4,j%2?orange:leaf));
  const brush=()=>at(0,0,l(0,-31,0,11,soil,5)+b(-15,3,30,20,teal,4)+r(4,j=>l(-10+j*7,17,-10+j*7,26,teal,4)),1,24);
  const gear=()=>d(0,0,20,steel,deep,2)+r(8,j=>at(0,0,b(-5,-25,10,8,steel,2),1,45*j))+d(0,0,8,ivory,deep,2);
  const vote=()=>b(-23,-5,46,30,coral,4)+b(-26,-8,52,8,rose,2)+l(-13,-4,13,-4,deep,2)+at(0,-16,b(-9,-12,18,24,ivory,1,soil)+p('M-6 -1L-2 3L6 -5','none',teal,2),1,9);
  const clockFace=(h=0)=>d(0,0,24,ivory,lake,3)+r(12,j=>at(0,0,l(0,-17,0,-21,deep,1.5),1,30*j))+l(0,0,0,-14,deep,3)+l(0,0,12*sin(h*30),-12*cos(h*30),deep,3)+d(0,0,3,coral);
  Object.assign(rowIcons,{
    孩:()=>av(0,0,0),
    友:()=>av(0,0,1),
    箱:()=>parcel(0,0),
    花:()=>flower(0,0),
    球:ball,
    饭:bowl,
    话:phone,
    灯:()=>light(0,0),
    心:heart,
    时:clockFace,
    扫:brush,
    机:gear,
    票:vote,
    屏:()=>b(-31,-22,62,43,deep,3)+b(-26,-18,52,33,sky,2)+at(0,0,graph(),.5),
    问:()=>d(0,0,22,sky,lake,2)+T(0,10,'?',37,deep,26),
    回:()=>b(-27,-22,54,35,mint,5,teal)+p('M-12 13L-19 25L4 13Z',teal)+r(3,j=>d(-10+j*10,-4,3,pine)),
    队:()=>r(3,j=>av(-19+j*19,0,j,0,.52)),
    听:()=>p('M-18 -5Q-15 -32 6 -24Q26 -17 13 1Q3 10 4 16Q-3 31 -14 17M-9 -6Q-3 -21 6 -11Q11 -7 2 1L-4 9','none',ochre,5),
    缺:()=>d(0,0,24,blush,rose,2)+l(-14,0,14,0,rose,5),
    营:()=>p('M-30 23L0 -22L30 23Z',gold,soil)+p('M-13 23L0 0L13 23Z',soil),
    路:()=>p('M-27 22L-6 -27H6L27 22Z',steel)+l(0,20,0,-20,paper,3,'5 5'),
    水:()=>p('M0 -27Q32 12 11 21Q0 27 -11 21Q-32 12 0 -27',lake)+d(-8,6,5,sky)
  });


  const cycle=(j,n,x,y,s,w=126)=>press(j,(n+1)%s.length,-1,x,y,s[n]+' ›',w);
  const L=s=>split(s,'、');


  const tidy=s=>s.replaceAll('~',''),focusWord=s=>s.split('~')[1]||tidy(s);
  const clean=s=>tidy(s).replace(/[“”]/g,'"');
  const quote=(x,y,s,w=332,isOpen=true,fg=deep)=>{
    const clean=tidy(s),part=s.split('~'),unit=c=>/[ilI .,!':;`]/.test(c)?.37:/[WM]/.test(c)?.95:.64,
      wide=[...clean].reduce((m,v)=>m+unit(v),0),z=Math.min(16,(w-14)/wide);
    return b(x-w/2,y-15,w,29,paper,9)+'<g data-caption><text x="'+x+'" y="'+(y+5)+'" fill="'+fg+'" text-anchor="middle" font-size="'+z+'">'+
      part.map((word,j)=>'<tspan'+(j%2&&isOpen?' fill="'+rose+'" text-decoration="underline" font-weight="800"':'')+'>'+word+'</tspan>').join('')+'</text></g>';
  };
  const hill=()=>field(sky)+d(302,52,19,gold)+p('M0 94Q58 59 172 97T360 78V145H0Z','#afd39c')+tree(23,105,.79)+tree(330,97,.76);
  const room=()=>field('#ffeddb')+b(0,119,360,81,'#e5c49b',1)+r(3,j=>l(36+j*138,119,j*164,200,soil,1.1))+
    b(136,42,88,51,sky,2,paper,4)+d(197,61,10,gold)+l(180,44,180,91,paper,3)+l(136,69,224,69,paper,3);
  const water=()=>field(sky)+d(298,54,15,gold)+p('M0 87L38 62L89 94L287 89L337 68L360 82V117H0Z',leaf)+b(0,97,360,53,sea,0)+
    r(9,j=>p('M'+(7+j*38)+' 118q6 -6 12 0t12 0','none',paper,1.6));
  const sunArt=()=>d(0,0,16,gold)+r(8,j=>at(0,0,l(0,-21,0,-26,ochre,3),1,45*j));
  const house=(color,roofColor=coral)=>b(-24,-10,48,36,color,3,soil)+p('M-33 -9L0 -31L33 -9Z',roofColor,soil)+b(-8,6,16,21,soil,2)+r(2,j=>b(-20+j*30,-4,11,10,sky,2));
  const wings=(o=20)=>r(2,j=>at(0,0,p(j?'M0 0Q-9 -33 -33 -19Q-19 -11 0 0Z':'M0 0Q9 -33 33 -19Q19 -11 0 0Z',j?teal:lake),1,j?-o:o))+d(1,0,6,deep);
  const animal=(type='dog')=>r(2,j=>at(j?19:-19,-16,type==='dog'?oval(0,5,8,19,soil):type==='bear'?d(0,0,11,soil):
    p('M-13 1L0 -15L10 10Z',orange),1,j?18:-18))+
    d(0,0,23,type==='bear'?soil:type==='dog'?sand:orange,soil)+oval(0,8,13,10,ivory)+r(2,j=>d(j?9:-9,-4,3,deep))+d(0,6,4,deep)+p('M-5 13Q0 17 5 13','none',deep,1.5);
  const car=(coach=false)=>b(-34,-20,66,36,coach?gold:teal,7,deep,1.5)+r(4,j=>b(-30+15*j,-15,12,14,sky,1.4))+r(2,j=>d(-20+j*40,17,8,deep)+d(-20+j*40,17,3,paper));
  const aircraft=()=>at(0,0,p('M-35 2L-39 -16L-31 -16L-20 -5L-8 -6L-16 -26L-6 -26L11 -7Q33 -6 39 0Q35 7 10 7L-7 26L-16 26L-8 6L-34 6Z',ivory,lake,1.6)+r(5,j=>d(-17+j*8,0,1.8,lake)),1,-14);
  const bridge=()=>b(-34,-6,68,9,soil,2)+p('M-29 21Q-23 -8 0 -8Q23 -8 29 21','none',steel,7)+l(-38,21,38,21,lake,4)+l(-32,-14,32,-14,soil,2)+r(6,j=>l(-32+13*j,-14,-32+13*j,-5,soil,1.8));
  const microphone=()=>l(0,0,0,21,deep,5)+l(-15,22,15,22,steel,4)+p('M-16 -10V-4A16 14 0 0 0 16 -4V-10','none',teal,3)+b(-10,-28,20,31,deep,10)+r(3,j=>l(-5,-22+5*j,5,-22+5*j,steel,2));
  const pie=()=>oval(0,12,27,11,soil)+p('M-27 9Q-26 -17 0 -17T27 9Q0 28 -27 9Z',gold,ochre,1.5)+r(3,j=>p('M'+(-17+j*13)+' -8q0 6 5 8','none',ivory,2));
  const jersey=()=>p('M-11 -24Q0 -12 11 -24L29 -15L21 -2L15 -6V25H-15V-6L-21 -2L-29 -15Z',teal,deep,1.4)+l(-12,9,12,9,gold,4);
  const cupArt=()=>p('M-18 -13H17V10Q16 24 1 24Q-17 24 -18 10Z',ivory,soil,2)+oval(0,-13,18,6,sand,soil)+p('M17 -6Q38 0 17 12','none',soil,3);
  const bike=()=>d(-21,9,14,'none',deep,3)+d(21,9,14,'none',deep,3)+p('M-21 9L-9 -10L-1 9H-21M-9 -9H13L-1 9M21 9L10 -18H17M-16 -14H-5','none',teal,3);
  const flag=()=>l(-15,-24,-15,28,deep,3)+p('M-14 -25L25 -12L-14 1Z',coral);
  const cloudlet=(k=1)=>b(-25,-10,50,17,'#f7fbfd',8,steel)+d(-8,-12,11,paper)+d(6,-15,14,paper)+r(4,j=>l(-16+12*j,13,-16+12*j-k*5,23,lake,2));
  const boxGift=()=>b(-21,-15,42,39,coral,2)+b(-25,-16,50,8,rose,2)+l(0,-15,0,23,gold,6)+p('M0 -16C-32 -17 -14 -39 0 -16C30 -41 27 -17 0 -16Z',gold,ochre);
  Object.assign(rowIcons,{
    淋:()=>p('M-23 26V-11Q-24 -27 -9 -27Q2 -27 2 -14','none',steel,5)+p('M-13 -8Q2 -24 18 -8Z',lake)+r(6,j=>l(j*5-11,-4+(j%2)*5,j*7-16,15+(j%2)*7,lake,2)),
    练:()=>p('M-26 25L-10 6L1 18L23 -19','none',teal,5)+p('M9 -19L27 -27L25 -7Z',teal),
    刷板:()=>b(-28,-22,56,42,pine,3,soil,3)+at(-1,2,b(-14,-8,28,16,sand,1,soil),1,12)+l(-23,-14,-5,-14,ivory,2),
    犬:()=>animal(),
    狐:()=>animal('fox'),
    风:()=>r(3,j=>p('M-30 '+(-11+j*10)+'q13 8 39 2q14 0 7 -9','none',lake,3)),
    雨:cloudlet,
    桥:bridge,
    巴:()=>car(true),
    汽:()=>car(false),
    航:aircraft,
    骑:bike,
    音:microphone,
    衣:jersey,
    家:()=>house(ivory),
    杯:cupArt,
    包:pie,
    礼:boxGift,
    袋:()=>b(-20,-16,40,40,ochre,5)+p('M-12 -13Q0 -37 12 -13','none',soil,3)+b(-14,1,28,17,sand),
    门:()=>b(-22,-28,44,56,soil,1)+b(-17,-23,32,51,ochre,1)+d(9,0,3,gold),
    钟:()=>p('M-20 11Q-14 10 -14 -8Q0 -32 14 -8Q13 10 20 11Z',gold,ochre,2)+d(0,15,5,soil)+d(0,-19,4,soil),
    馆:()=>roof(0,0,soil),
    胶:()=>b(-10,-14,20,39,paper,4,lake)+b(-9,-23,18,10,rose,5)+b(-8,-7,16,19,sky),
    旗:flag,
    扫:brush,
    林:()=>tree(-14,17,.9)+tree(8,23,1.12),
    河:()=>tile(p('M-9 -22Q22 -18 1 3T2 25','none',lake,9)),
    夕:()=>d(0,0,26,deep)+d(-4,-4,13,ivory)+d(2,-9,11,deep)+d(13,8,3,gold),
    刷:()=>at(0,0,b(-10,-17,20,21,teal)+b(-8,-27,16,10,sand)+l(0,4,0,28,soil,5),1,22),
    摄:()=>b(-27,-18,54,39,deep,6)+b(-12,-24,24,8,steel)+d(0,1,16,sky)+d(0,1,11,lake)+d(-5,-5,4,paper),
    棋:()=>r(4,j=>r(4,m=>b(j*14-28,m*14-28,14,14,(j+m)%2?soil:sand,0))),
    钥:()=>d(-12,-3,12,'none',ochre,6)+l(-1,-3,24,-3,ochre,6)+l(21,-2,21,8,ochre,5),
    罐:()=>b(-11,-23,22,46,lake,4)+oval(0,-22,11,3,ivory)+b(-11,-7,22,17,sky,2),
    帽:()=>p('M-21 9Q-20 -18 0 -18T22 9H-21Z',teal,deep,1.5)+oval(5,10,30,6,gold,soil),
    刀:()=>l(-22,12,23,12,steel,4)+p('M-20 -21H-1L3 -4L24 3V8H-20Z',lake)
  });



  const shade='#d2e1ed',sandstone='#c98f64',night='#24405c',bluegrey='#bfd6df';
  const arr=s=>s.split('/');
  const clock=(h,v=0)=>d(0,0,26,ivory,deep,2)+r(12,j=>at(0,0,l(0,-19,0,-23,steel,1.6),1,j*30))+
    l(0,0,14*sin(30*h+.5*v),-14*cos(30*h+.5*v),deep,3)+l(0,0,18*sin(6*v),-18*cos(6*v),rose,2)+d(0,0,3,gold);
  const raindrops=(x,y,w,h,t,c=lake)=>r(24,j=>{
    const a=x+(j*37%w),u=y+((j*11+3*t)%h);
    return l(a,u,a-2,u+6,c,1.8);
  });
  const folded=(x,y,scale=1)=>at(x,y,b(-17,-23,34,46,ivory,2,steel)+r(4,j=>l(-12,-14+8*j,12,-14+8*j,lake,1.7)),scale);
  const leafArt=(x,y,z=1,c=leaf,o=0)=>at(x,y,p('M-23 3Q-7 -29 26 -5Q9 16 -23 3Z',c,pine,1)+l(-25,4,15,-4,pine,1.8),z,o);
  const rays=(x,y,n=1,c=ochre)=>r(3,j=>at(x,y,l(12,0,17+n*7,0,c,2.3),1,27*(j-1)));
  const bright=(x,y,s,w=109,c=teal)=>b(x-w/2,y-13,w,26,c,8)+T(x,y+5,s,w-9,paper);
  const rock=(x,y,z)=>at(x,y,p('M-20 13L-15 -5L0 -16L17 -7L22 13Z',steel)+p('M-20 13L0 -16L4 0Z',shade),z);
  const pathSlot=(j,z,c)=>tag(60+120*j,19,z,112,c);
  const lineOf=(s)=>s==='—'?'Not selected':s==='✓'?'Selected':s.startsWith('$')?s.slice(1)+' dollars':s.startsWith('★')?s.length+' stars':s;
  const chooseReading=(h,a)=>'试读'+(h?'乙':'甲')+' “'+a[h]+'”';
  const proofFor=(h,a,why,index)=> '试读'+(h?'乙':'甲')+(h!==index?'与记录不符。':'受到记录支持。')+a[index]+' '+why;
  const trialMark=(i,h)=>tap(i,1-h,tag(303,177,h?'试读乙':'试读甲',90,h?blush:gold));
  const rowLabel=(a,b,active,z)=>tap(a,b,b===active?bright(93+174*b,19,z,164,deep):tag(93+174*b,19,z,164,paper));
  const star=(x,y,s=1,c=gold)=>at(x,y,p('M0 -22L6 -8L22 -7L10 4L13 20L0 12L-13 20L-10 4L-22 -7L-6 -8Z',c,ochre,1.4),s);
  const scorer=(x,y,v,out=3,active=v)=>r(out,j=>star(x+25*j,y,.52,j<active?gold:ivory));
  const personBadge=(x,y,s,j=0,active=true)=>av(x,y,j,0,.75,active)+tag(x,y+34,s,93,active?gold:paper);
  const picture=(key,x,y,z=1,n=0)=>at(x,y,d(0,0,31,n?gold:paper,steel,1.4)+icon(key,0,0,.79),z);
  const markers=(read,items,pos=[60,180,300],y=75)=>items.map((s,j)=>tap(0,50*j,at(pos[j],y,
    d(0,0,37,j===read?gold:paper,j===read?ochre:steel,j===read?2:1)+s))).join('');
  const shared=(n,v=20,z=1)=>at(37+2.76*n,83,
    child(0,0,0,v)+d(0,0,28,'transparent'),z);
  const child=(x,y,u,t,k=.76)=>at(x,y,oval(0,30,22,4,'#263a5022')+
    r(2,j=>at(0,5,l(0,0,0,22,deep,6)+l(-3,21,6,21,soil,5),1,(j?1:-1)*32*sin(18*t)))+
    b(-12,-12,24,24,[teal,lake,plum][u],6,paper)+d(0,-23,15,'#ffcd92',soil)+p('M-16 -19Q-18 -44 9 -37L15 -31L5 -26L-9 -28Z',deep)+
    d(8,-22,2,deep)+r(2,j=>at(0,-6,p('M0 0L6 11L15 4','none',deep,4),1,53*(j?1:-1)*cos(18*t))),k);
  const fieldInfo=(caption,alpha,beta)=>[caption,alpha,beta];
  function matrix(kind,list,make){
    spec(kind,list,(i,data)=>{
      const [mode,key,rowA,rowB,yes,no,why]=data,[task,...cols]=arr(key),rows=[arr(rowA),arr(rowB)],names=rows.map(a=>a[0]),vals=rows.map(a=>a.slice(1)),
        claims=i%2?[no,yes]:[yes,no],target=[+mode[1],+mode[2]],opts=make(i,{names,cols,vals,target});
      const [guide,action,scene,custom]=opts;
      const init=custom||R(action,0,100,35,'%',5);
      return [task+'。'+guide+' 点上方换记录，点下方切栏目，拖动金色圆点观察。',
        [C('记录',names),C('栏目',cols),init,C('试读',claims,1)],(j,n,u,h)=>{
          const meta={j,n,u,h,k:(u-init.min)/(init.max-init.min),row:vals[j],name:names[j],val:vals[j][n],col:cols[n],target,cols,names,vals};
          const [art,spoken,hint]=scene(meta),keys=cols.map((c,t)=>c+' · '+vals[j][t]);
          const alignment=(j===target[0]&&n===target[1]?'已找到目标格。':j!==target[0]?'核对目标记录。':'再看另一栏。');
          return [art+r(2,t=>rowLabel(0,t,j,names[t]))+tabs(1,n,keys,141,7,346)+
            rail(2,u,init.min,init.max,177,28,201)+trialMark(3,h),
            sourceSpeech(i,meta,spoken||names[j]+'. '+cols[n]+'. '+lineOf(vals[j][n])+'.'),
            names[j]+' → '+cols[n]+' → '+vals[j][n]+'。'+hint+' '+alignment+chooseReading(h,claims),
            names[target[0]]+' → '+cols[target[1]]+' → '+vals[target[0]][target[1]]+'。'+proofFor(h,claims,why,i%2)];
        }];
    });
  }
  function sequence(key,ids,make){
    spec(key,ids,(i,data)=>{
      const [mode,task,a,b,yes,no,why]=data,elements=arr(a),descs=arr(b),claims=i%2?[no,yes]:[yes,no],j0=+mode[1];
      const [guide,choices,draw]=make(i);
      return [arr(task)[0]+'。'+guide+' 点三个英文标签切换细节，拖动进度查看过程。图示供理解词义。',
        [R('观察进度',0,100,25,'%',5),C('对照',choices),C('试读',claims,1)],(u,h,q)=>{
          const j=u<30?0:u<70?1:2,x=60+2.4*u,[art,hint]=draw(u,h,j,u/100),rule=choices[h];
          return [art+r(3,t=>tap(0,t*50,pathSlot(t,elements[t],j===t?gold:paper)))+
            tap(1,1-h,tag(80,141,rule,144,h?mint:blush))+tap(0,(j+1)%3*50,tag(252,141,descs[j],193,paper))+
            rail(0,u,0,100,177,26,201)+trialMark(2,q),processWords[i][j],
            rule+'。'+hint+' 当前聚焦 '+elements[j]+' → '+descs[j]+'。'+chooseReading(q,claims),
            elements[j0]+' → '+descs[j0]+'。'+proofFor(q,claims,why,i%2)];
        }];
    });
  }



  const maker=(i)=>{
    switch(i){
      case 1:return ['观察底托和笔的相对位置。',['分件查看','合成笔筒'],(u,h,j,k)=>{
        const x=h?114+75*k:123;
        return [room()+tap(1,1-h,oval(187,119,53,6,soil)+oval(187,116,50,6,sand,steel))+
          drag(0,at(x,76,oval(0,-26,24,7,steel,deep)+r(3,t=>at((h?0:158)+14*t-15,-14+10*k,pen(),.87,15*(t-1)))+
            p('M-24 -26Q0 -14 24 -26V20Q0 34 -24 20Z',teal,deep,1.7)+b(-22,-10,44,20,mint,2)),h?.75:1),
          h?'底托在下，铅笔由罐身收纳。':'把容器、铅笔和支撑件分开看。'];
      }];
      case 2:return ['用耙子向身前拉，比较叶子是否聚到一起。',['抬起耙头','接触落叶'],(u,h,j,k)=>{
        const x=273-152*k,y=h?102:79;
        return [hill()+av(54,81,0,0,.92,true)+r(8,t=>leafArt(h?Math.min(124+19*t,x-4):124+19*t,104+t%3*5,.45,t%2?sand:leaf,54*t))+
          drag(0,at(x,y,l(-x+73,65-y,0,0,soil,5)+l(0,-14,0,13,deep,4)+r(5,t=>l(-1,-13+6*t,-11,-12+6*t,deep,2))),-1.52),
          h?'pull 是动作，叶片向同一处靠拢是结果。':'此时耙头没有碰到落叶。'];
      }];
      case 3:return ['放入一张纸，再分别试用文具。',['桌上空白','放入纸张'],(u,h,j,k)=>{
        const scissors=r(2,t=>at(0,0,d(-20,(t?1:-1)*11,8,'none',teal,4)+l(-12,t?9:-9,23,t?-10:10,steel,4),1,(t?1:-1)*k*12))+d(0,0,3,gold);
        return [field(ivory)+(h?b(27,44,306,69,paper,6,steel)+l(47,98,47+k*33,98,deep,2.5)+l(199,43,199,43+k*55,lake,3):'')+
          markers(j,[at(0,-3,pen(),.69),scissors,b(-29,-14,58,28,lake,4)+l(-27,-5,28,-5,sky,2)])+
          drag(0,d(60+2.4*u,117,6,deep)+d(60+2.4*u,117,15,'transparent'),2.4),
          ['笔用来书写。','这对刀刃用于裁纸。','盒内能放文具。'][j]];
      }];
      case 4:return ['比较两人说话、公告和故事开头的线索。',['看版式','找开头'],(u,h,j,k)=>{
        const words=h?['A: Hi!','Closed at 4','Once…']:['A / B','4:00','Story'];
        return [field('#fcf1cf')+r(3,t=>tap(0,t*50,at(60+t*120,79,box(-51,-39,102,77,j===t?mint:paper)+
          (t===0?av(-17,-12,1,0,.5)+av(15,-12,2,0,.48):t===1?at(0,-11,clock(4),.83):icon('书',0,-11,.69))+
          T(0,30,words[t],94))))+drag(0,l(34+2.39*u,119,85+2.39*u,119,rose,3),2.39),
          '同一句信息还要看版式与读者需要。'];
      }];
      case 5:return ['辨认地面行驶与在轨运行。轨迹只示意工作环境。',['只看设备','标出路径'],(u,h,j,k)=>{
        const x=123+102*k;
        return [field(night)+r(15,t=>d(10+t*24,38+(t*41)%52,1.3,ivory))+
          p('M0 89Q98 57 251 99L360 82V140H0Z','#bf8768')+rock(111,106,.6)+rock(278,110,.78)+
          (h?l(52,66,99,38,gold,1.5,'4 5')+l(122,108,230,108,ivory,3,'4 4')+p('M218 61Q268 22 347 62','none',gold,1.4):'')+
          tap(0,0,at(53,73,p('M-14 29L0 0L16 29','none',ivory,3)+at(0,0,b(-27,-7,55,14,sky,1)+b(16,-10,9,20,lake,2),1,-28)))+
          drag(0,at(x,87,b(-22,-7,45,16,gold,3)+l(9,-8,9,-24,steel,3)+b(6,-26,16,9,deep,1)+r(3,t=>d(-15+t*15,12,7,deep,ivory))),1.02)+
          tap(0,100,at(255+57*k,51-7*sin(180*k),b(-31,-10,62,20,lake,1,sky)+grid(-31,-10,62,20,8,2)+b(-7,-14,14,29,ivory,3),.87,21*k)),
          ['望远镜指向远处。','探测车车轮接触地面。','空间站位于上方的轨道示意区。'][j]];
      }];
      case 6:return ['模拟雨落到书包时加盖或揭盖。',['打开','盖住'],(u,h,j,k)=>{
        const y=h?77:105;
        return [field(sky)+b(116,83,123,44,soil,6)+icon('书',181,97,.85)+
          raindrops(117,35,130,y-42,u)+(h?'':fade(k,r(4,t=>icon('水',136+29*t,102,.31))))+
          tap(1,1-h,at(h?178:285,h?73:91,b(-78,-7,156,11,teal,3)+l(-77,2,-79,15,pine,4)+l(77,2,79,15,pine,4),h?1:.72,h?-2:-53))+
          av(55,89,1,h?0:1,.85),h?'雨点被盖片挡开，书本保持干燥。':'开口没有遮住，雨水可以进入。'];
      }];
      case 7:return ['从地下结构跟踪水滴进入根部。',['看根系','跟踪水滴'],(u,h,j,k)=>{
        const pts=[[296,114],[240,111],[205,92],[180,83],[180,64]];
        return [field(sky)+b(0,69,360,63,sandstone)+l(180,43,180,86,pine,5)+leafArt(160,47,.92,leaf,25)+leafArt(199,44,.91,leaf,-21)+
          r(5,t=>p('M180 70L'+(132+t*23)+' 92L'+(115+t*31)+' 119','none',ivory,3))+
          (h?trail(pts,u,lake,3):'')+drag(0,icon('水',...sample(pts,u),.42),-1.16)+icon('水',76,99,.49),
          u<40?'水在根系附近。':u<70?'水滴沿根的路径移动。':'图中水进入根内，支持吸收作用。'];
      }];
    }
  };
  sequence('workshop',[1,2,3,4,5,6,7],maker);

  const information=i=>{
    const [keys,labels,guide]=({
      9:['音缺文',['体验','希望'],'比较亲自试过的语音输入和改进愿望。'],
      10:['书财林',['实际记录','计划用途'],'用时间边界区分已筹的 80 美元和购树计划。'],
      11:['屏册音',['当前功能','可能功能'],'区分已经发生的变化与 may 表达的构想。'],
      24:['羊线围',['从原料到成品','追溯来源'],'从围巾倒查纤维和原料来源，箭头只表示查找方向。'],
      27:['日籽芽',['看顺序','找结果'],'在这幅农事图中，从春天、播种看到冒芽。']
    })[i],future=i<20;
    return [guide,labels,(u,h,j,k)=>{
      const v=i===24&&h?100-u:u;
      const blocks=Array.from(keys,(key,t)=>i===10&&t===1?T(0,8,'$80',62,deep,24):i===11&&t===0?b(-26,-18,52,36,sky,4,lake)+b(-10,-12,20,24,teal):
        i===9&&t===0?at(0,0,microphone(),.72)+rays(6,0,k):i===27&&t===0?at(0,0,sunArt(),.78):icon(key,0,0,.82));
      return [(i===27?hill():field(foam))+markers(j,blocks)+
        (future?tap(1,1-h,at(300,72,d(0,0,38,h?'none':'#ffffffb8',plum,2)+T(21,-14,'?',23,plum,23))):'')+
        arrow(i===24&&h?302:53,120,i===24&&h?53:302,120,h?plum:teal)+
        drag(0,d(60+2.4*v,120,6,gold,deep)+d(60+2.4*v,120,15,'transparent'),i===24&&h?-2.4:2.4),
        future?(h?'右侧问号表示未实现的愿望或想法。':'右侧尚不能写成已经实现。'):
          i===24?(h?'沿箭头从右往左查到来源动物。':'从左往右读出加工过程。'):(h?'右端是新芽，播种发生在此前。':'中间是把种子种下。')];
    }];
  };
  Object.assign(rowIcons,{
    羊:()=>r(8,j=>d(18*sin(j*45),14*cos(j*45),11,ivory,steel))+d(0,3,17,soil)+r(2,j=>d(j?7:-7,-3,2,paper)),
    线:()=>d(0,0,23,lilac,plum,2)+r(5,j=>p('M-20 '+(j*5-11)+'q23 10 40 -3','none',plum,2)),
    围:()=>b(-26,-18,49,22,coral)+b(5,-12,16,39,rose)+r(4,t=>l(6+5*t,26,6+5*t,31,lake,2)),
    籽:()=>b(-25,5,50,19,soil)+r(3,t=>oval(-16+16*t,-19+11*t,4,7,ochre)),
    芽:()=>l(0,21,0,-3,pine,3)+leafArt(-12,-12,.7,leaf,34)+leafArt(13,-12,.7,leaf,-32)
  });
  sequence('sequence',[9,10,11,24,27],information);
  sequence('channel',[12,50],i=>['跟随水流从水源走到农田，箭头表示简化路径。'+(i===50?'切换通道状态比较同一时刻的水流位置。':'切换到支渠看分流。'),
    i===50?['受阻','畅通']:['北支渠','南支渠'],(u,h,j,k)=>{
      const split=i===12,ys=split?[53,103]:[82],pts=ys.map(y=>[[30,78],[120,78],[192,y],[269,y]]),v=split||h?u:u*.49;
      return [field('#d4e6b8')+(split?b(7,36,33,89,sea,4):rock(31,76,1.45)+icon('水',30,72,.52))+
        pts.map((path,t)=>tap(1,split?t:1-h,at(312,ys[t],plot(),1.18))+
          r(3,a=>l(...path[a],...path[a+1],lake,12))+trail(path,split&&t!==h?0:v,sky,4)).join('')+
        (!split&&!h?b(157,53,13,57,soil):'')+drag(0,d(...sample(pts[split?h:0],v),7,gold,deep),v===u?2.39:1.17),
        split?'两条支渠都从同一条河引水。':h?'通道畅通，水沿渠流向作物。':'示意水流被阻滞，位置不能当作实测流速。'];
    }]);
  sequence('solar',[37],()=>['切换明暗条件，顺着图追踪能量来源。该示意没有储能部件。',['遮住光线','有阳光'],(u,h,j,k)=>[
    field(h?sky:shade)+hillStrip()+tap(1,1-h,at(53,74,sunArt(),1.12))+
    (h?r(3,t=>l(81,51+t*18,115+23*k,69+14*t,gold,3)):icon('雨',86,69,1.22))+
    at(173,78,b(-41,-22,82,44,lake,2,deep)+grid(-41,-22,82,44,6,3),1,-12)+l(173,103,173,116,deep,4)+l(173,116,302,116,deep,3)+
    (h?d(173+k*129,116,5,gold):'')+at(302,79,light(0,0)+(h?rays(13,0,k):d(0,-7,18,steel)),1.2),
    h?'光照到面板，图里灯亮。':'没有照到面板的阳光，图里灯灭。']
  ]);
  const hillStrip=()=>p('M0 113Q97 88 170 112T360 109V128H0Z',leaf);



  const ridgeBack=()=>field(sky)+p('M0 122L82 39L155 97L218 87L305 49L360 115V135H0Z','#98be8b')+
    p('M0 122L82 39L66 101L168 130Z',pine)+p('M305 49L311 118L360 114Z','#4f926c');
  const fort=()=>b(-35,-18,70,42,sand,1,soil)+r(6,v=>b(-35+12*v,-26,8,9,sand,0,soil))+b(-9,4,18,20,soil);
  const lakeArt=()=>oval(0,0,48,23,sea,lake,1.3)+r(3,v=>l(-21+v*8,v*9-10,9+v*8,v*9-10,ivory,2));
  const activity=(key,x,y,s=1,v=50)=>{
    switch(key){
      case 'run':case 'runs':case 'walk':case 'walking':return child(x,y,1,v,s*.8);
      case 'read':case 'reads':case 'reading':return at(x,y,av(0,0,1,0,.79)+at(13,10,book(),.55,-17),s);
      case 'spin':return at(x,y,av(0,0,2,0,.89,true),s,18*sin(9*v));
      case 'skate':return at(x,y,child(0,0,0,v,.68)+l(-24,17,20,19,steel,4),s,-11);
      case 'serve':return at(x,y,av(0,0,2,0,.8,true)+oval(19,-8,9,13,ivory,teal,3)+l(16,4,13,12,soil,3)+d(28,-26+10*sin(11*v),4,gold),s);
      case 'swim':case 'swims':return at(x,y,b(-44,-2,88,22,sea,9)+d(16,-4,9,sand,soil)+p('M-31 2L-7 -15L7 2','none',teal,5)+r(3,z=>l(-30+10*z,5+5*z,4+9*z,5+5*z,ivory,2)),s);
      case 'train':return at(x,y,railCar(),s);
      case 'coach':return at(x,y,av(0,0,1,0,.82,true)+icon('旗',30,0,.72),s);
      case 'draw':case 'draws':case 'art':return at(x,y,folded(0,2,1)+icon('刷',15*sin(v*5),0,.85,16),s);
      case 'golf':return at(x,y,l(0,-23,-15,11,steel,3)+b(-19,8,17,8,deep,3)+d(8,11,6,paper,steel),s);
      case 'tennis':return at(x,y,oval(-5,-9,12,17,ivory,teal,3)+grid(-14,-21,18,22,4,5)+l(-5,9,-5,23,soil,5)+d(17,6,6,leaf,pine),s,26);
      case 'works':return at(x,y,av(0,0,0,0,.8,true)+icon('表',12,11,.5),s);
      case 'English':case 'maths':return at(x,y,b(-35,-19,70,41,pine,3,soil)+T(0,7,key==='maths'?'2 + 3':'Aa',55,paper,19),s);
      default:return icon(({bus:'巴',bike:'骑',hill:'山',lake:'河',draw:'刷',sing:'音',music:'音',park:'林',chess:'棋',dance:'剧',pool:'水',room:'家',gym:'球',library:'书',stories:'书',news:'文'})[key],x,y,s);
    }
  };
  const pointer=(x,y,n,v,index=2)=>drag(index,d(x,y,7,n?gold:paper,ink,1.4)+d(x,y,17,'transparent'),v);
  const housing=()=>['楼层剖面只代表这处土楼，移动观察者查看活动。','楼内位置',({j,n,u,k,row,name})=>{
    const y=j?52:94,x=74+191*k;
    return [field(sky)+b(39,45,282,79,sand,2,soil)+p('M27 45L51 34H303L334 45Z',soil)+b(52,48,256,29,paper)+b(52,83,256,36,ivory)+
      tap(0,1,at(178,63,b(-37,1,72,10,soil)+b(-31,-7,64,10,teal)+b(-37,-12,18,7,paper,4,steel)))+
      tap(0,0,r(3,i=>av(144+37*i,101,i,0,.48)))+
      b(44,y-4,269,30,'none',4,n?pine:rose,2)+drag(2,av(x,y+7,3,0,.49,true),1.95)+l(41,79,317,79,soil,3),
      'The '+name.toLowerCase()+' is on the '+row[0]+' floor. People '+row[1]+' there.',n?'圈出该层的活动。':'上层和地面层分别对照。'];
  }];
  matrix('floors',[8],housing);
  const weatherLesson=i=>['两个地点共享日期栏，天气只按示例预报。拖动看同一格的天气示意。','移动云层',({j,n,k,u,val,name,col})=>{
    const x=79+k*197,wet=['wet','rain'].includes(val),mist=val==='foggy',wind=val==='wind';
    return [field(wet||mist?bluegrey:sky)+hillStrip()+r(3,t=>at(77+99*t,99,house(t===1?paper:sand,j?teal:soil),.78))+tree(27,118,.78)+tree(332,110,.9)+
      drag(2,at(x,57,wet?cloudlet(k):mist?r(4,t=>l(-44+t*7,-12+12*t,43+5*t,-12+12*t,ivory,6)):wind?rowIcons.风():sunArt(),1.02),1.97)+
      (mist?fade(.8,r(5,t=>l(37,73+10*t,298+38*k,73+10*t,paper,7))):wet?raindrops(29,56,318,52,u):wind?r(6,t=>leafArt(36+(u*2+t*51)%271,49+(t*67)%66,.4,leaf,t*38+u)):val==='dry'?l(10,120,350,120,sandstone,4):'')+
      tap(1,1-n,bright(278,109,i===19?['Mon','Tue'][n]:col,85,deep)),name+'. '+(i===19?['Monday','Tuesday'][n]:col)+'. '+val+'.',
      '天气示意对应单个日期，拖动不会改变日期。'];
  }];
  matrix('forecast',[19,34],weatherLesson);

  const geoscene=i=>{
    if(i===17)return ['按本图图例寻找颜色代表的对象。','查图位置',({j,n,k,u})=>{
      const x=48+264*k;
      return [field('#e3e9ba')+tap(0,0,at(104,79,lakeArt(),1.41))+tap(0,1,r(4,t=>tree(203+33*t,100+12*sin(t*69),1.22)))+
        drag(2,at(x,76,d(0,0,29,'none',j?pine:lake,4)+l(22,21,35,40,deep,6)+d(0,0,27,'transparent')),2.64)+
        tap(1,1-n,b(18+170*j,41,146,79,'none',7,n?ochre:j?pine:lake,2.4)),null,(j===+(u>50)?'镜头在对应一侧。':'换到另一侧找相符颜色。')];
    }];
    if(i===28)return ['纸签是地理名称，联想图只表示观察者的比喻，不画成大洲轮廓。','标注与联想',({j,n,k,u,row})=>[
      field(ivory)+tap(1,0,at(83,79,b(-62,-22,124,44,teal,7)+T(0,8,row[0],110,paper,21)))+tap(1,1,j?icon('扇',277,80,1.23):leafArt(277,78,1.48,leaf,-28))+
      arrow(158,80,214,80,steel)+drag(2,b(24+u*1.94,44,116,70,'none',7,n===+(u>50)?teal:rose,2.7),1.94),
      null,u<50?'左边是标签。':'右边是外形联想。']];
    if(i===32)return ['按门牌找到图书馆或体育馆，路径为示意。','走廊位置',({j,n,k,u})=>[
      field('#f1e1ba')+r(3,t=>at(75+t*105,82,b(-31,-40,62,79,t===2?pine:soil,2)+d(17,7,3,gold)+T(0,-23,String(1+t),34,paper,17)+T(0,3,['G','—','L'][t],39,ivory,17)))+
      tap(0,0,d(75,80,33,'transparent'))+tap(0,1,d(285,80,33,'transparent'))+
      b(51+j*210,n?45:65,48,23,'none',4,gold,2)+drag(2,child(75+210*k,100,1,u,.63),2.1),null,
      '观察者靠近 '+(u<25?1:u<75?2:3)+' 号门。']];
    if(i===44||i===54)return ['按图上北下南，左西右东。转向目标后区分名称、方位和特点。','视线方向',({j,n,k,u,row})=>{
      const townCase=i===44;
      return [field(sky)+hillStrip()+tap(0,0,townCase?at(274,80,lakeArt(),1.17)+town(285,73,.84):p('M218 106L230 44H264L267 110H285L297 45H333L337 113Z',soil))+
        tap(0,1,townCase?icon('山',68,72,1.16)+town(63,92,.74):at(71,87,lakeArt(),1.15)+oval(70,83,24,7,sand)+tree(67,82,.6))+
        T(22,58,'W',28)+T(338,58,'E',28)+T(181,51,'N',27)+av(180,97,0,0,.77)+
        (n?bright(180,110,row[1],121):'')+arrow(180,76,58+244*k,76,rose,2.3)+pointer(58+244*k,76,1,2.44),null,
        u===50?'还在中心。':(u<50?'面向西边。':'面向东边。')+(j===+(u<50)?'方向吻合。':'需要转向。')];
    }];
    if(i===48)return ['沿山脊走到河谷，分别圈出水系和植被。','剖面位置',({j,n,k,u})=>{
      const pts=[[78,52],[140,89],[216,102]];
      return [ridgeBack()+p('M5 69Q25 98 95 114','none',lake,5)+p('M130 105Q201 92 250 119','none',lake,12)+
        r(8,v=>l(54+v*6,62,51+v*6,55,grass,2))+tree(234,105,.83)+tree(262,100,1.1)+
        tap(0,1-j,b(j?123:21,40,j?159:84,80,'none',4,n?pine:lake,2))+drag(2,icon('址',...sample(pts,u),.52),1.35),null,
        u<50?'移到左方查看高处。':'右方低地可找到较宽的水道。'];
    }];
    if(i===42)return ['相册的两页带不同日期。移开相片角标，露出拍摄日。','翻开照片',({j,n,k,u,row})=>[
      field('#efe5d4')+r(2,t=>tap(0,t,at(86+188*t,81,box(-70,-42,140,85,t===j?gold:paper)+b(-64,-36,128,58,sky)+
        (t?at(0,-5,lakeArt(),.97):at(0,-6,fort(),.83))+T(0,38,t?'June 5':'June 3',120)+b(-60+120*k,21,120*(1-k),20,t===j?gold:paper,0))))+
      drag(2,b(25+120*k,101,5,22,rose),1.2)+l(43+j*188,n?122:92,127+j*188,n?122:92,deep,2),null,k<.5?'日期还有遮挡。':'日期露出了。']];
    return ['交通工具或动作属于哪一段行程？拖到目的地再检查。路线只作示意。','行程位置',({j,n,k,u,row,name})=>{
      const vehicle=i===60?row[n]:i===41?row[0]:row[1],target=i===60?(n?'hill':'school'):i===41?row[1]:row[0];
      return [field(sky)+hillStrip()+tap(1,1-n,target==='school'?icon('校',290,77,1.1):target==='lake'?at(288,91,lakeArt()):activity(target,290,82,1))+l(34,116,329,116,steel,4,'5 5')+
        drag(2,activity(vehicle,51+215*k,91,.85,u)+d(51+215*k,91,25,'transparent'),2.15)+
        bright(62,50,[0,1].includes(n)?(i===60?['School','Trips'][n]:row[n]):name,112,n?plum:deep),
        null,'去往'+(i===60?(n?'出游地':'学校'):target)+'。'+(i===60?'出游地点仅作示意。':'')];
    }];
  };
  Object.assign(rowIcons,{扇:()=>r(8,j=>at(0,22,p('M0 0L-6 -39L6 -39Z',j%2?coral:gold,soil,.7),1,-63+j*18))});
  matrix('place',[17,28,32,39,41,42,44,48,54,60],geoscene);



  const food=(key,x,y,z=1)=>{
    const glass=c=>p('M-16 -24H16L12 21H-12Z',sky,lake,1.3)+p('M-14 -12H14L11 18H-11Z',c);
    const sweet=c=>d(-10,-1,15,c)+d(8,0,16,c)+l(0,-9,4,-23,soil,3)+leafArt(11,-18,.42);
    return at(x,y,({
      rice:bowl,peas:()=>oval(0,8,26,17,ivory,steel)+r(8,t=>d(-16+(t%4)*10+(t>3?4:0),4+(t>3?8:0),5,leaf,pine)),
      noodles:()=>bowl()+r(4,t=>p('M'+(-12+6*t)+' -21q-3 7 0 14t0 12','none',gold,2))+l(-18,-20,31,-27,soil,2.5),
      soup:()=>bowl()+oval(0,-1,23,8,orange)+r(4,t=>d(-14+9*t,t%2?1:-1,2,leaf)),
      apple:()=>sweet(rose),pear:()=>d(0,8,18,gold)+d(0,-8,12,gold)+leafArt(7,-21,.42),
      water:()=>glass(sea),milk:()=>glass(paper),tea:cupArt
    })[key](),z);
  };
  const meals=i=>['把图中的食物或饮品移到选定位置，比较左栏与右栏是否配套。','托盘位置',({j,n,u,k,val,col,row,name})=>{
    const choice=i===30,extra=i===46,foodName=choice?col.toLowerCase():val,x=51+u*2.58;
    return [room()+b(27,49,306,69,extra?ivory:choice?bluegrey:sand,9,soil)+
      r(2,t=>tap(1,t,at(91+178*t,79,oval(0,7,54,26,n===t?gold:paper,t===n?ochre:steel)+food(choice?['tea','milk'][t]:row[t],0,-3,.87)+
       (choice?tick(45,15,row[t]==='✓'):extra&&t?l(-52,-28,52,27,rose,2):''))))+
      (choice?drag(2,av(x,102,j,0,.58,true),2.58):drag(2,at(x,110,oval(0,0,26,9,steel)+l(0,0,41,-9,steel,7),.78),2.58))+
      (extra?b(181,45,2,76,deep):''),choice?name+'. '+foodName+'. '+lineOf(val)+'.':null,
      (u<50?'左栏。':'右栏。')+(choice?'按勾号判断喜欢的饮品。':extra?'划线的表示原图之外的例子。':'这份组合属于 '+name+'。')];
  }];
  matrix('tray',[20,29,30,46],meals);
  const studentPlan=i=>{
    const tasks={
      21:['对照早晨与晚上，追踪同一个人的不同安排。','一天中的位置'],
      22:['阅读勾号，拖动活动卡检查跨人串行。','核对活动'],
      31:['观察姓名末尾，再把社团活动放进正确日期框。','移动社团牌'],
      33:['先选报名者，再查看哪项兴趣打了勾。','标记兴趣'],
      35:['拨动时钟，对照星期和同一天的两节课。','课程时刻'],
      51:['区分恢复阶段与当前情况，示意图只作英语时间线。','叙述时间'],
      52:['两个备选做法均在同一行，移动 or 选择器。','备选位置'],
      56:['把常做的事情与具备的能力分开。','查找证据'],
      64:['在对应场地回放动作，核对图注中的动词。','动作进度'],
      67:['拨动钟面，从六点转到七点，对照谁在哪时做什么。','六点后'],
      68:['自述与同伴说法分开放置，移动采访话筒辨别来源。','话筒位置'],
      70:['试移动改造前后的分界，辨认已建成和希望拥有的设施。','查看愿望'],
      71:['移到球友身边，追问 who 时要找人名。','同伴位置'],
      75:['翻阅故事或新闻，并对照目的短语。','翻页进度']
    };
    if(i===35||i===67)return [...tasks[i],({j,n,u,row,cols})=>{
      const cls=i===35,k=u>=60?1:0,h=cls?9:6,t=h+u/60,who=cls?n:j;
      return [field(lilac)+tap(cls?1:0,1-who,at(67,78,clock(h,u),1.38))+
        drag(2,tag(153,82,Math.floor(t)+':'+String(u%60).padStart(2,'0'),71,k===who?mint:blush),1.5)+
        r(2,a=>tap(cls?1:0,a,at(231+81*a,78,b(-36,-40,72,81,who===a?gold:paper,7)+
          activity(cls?row[a]:a?'read':'run',0,-8,.77,u)+T(0,33,cls?cols[a]:a?'Ana':'Sam',64))))+
        drag(2,b(199+u*1.35,118,64,4,rose),1.35),cls?null:row[0]+'. '+(j?'Ana reads.':'Sam runs.'),
        u%60?'两条整点记录之间不补写额外安排。':k===who?'钟面正好对应这条记录。':'钟面是另一条记录的时间。'];
    },R(tasks[i][1],0,60,15,'分',5)];
    if(i===64)return [...tasks[i],({j,n,u,k,row})=>[
      field(j?'#bbdcc3':sky)+(j?b(22,88,308,35,grass,3,paper)+l(180,59,180,119,steel,3)+grid(154,69,52,19):b(26,80,308,39,sea)+r(3,t=>l(38,84+13*t,312,84+13*t,ivory)))+
      drag(2,activity(row[1],65+(j?83:208)*k,84,.95,u),j?.83:2.08)+tap(1,1-n,tag(280,51,row[n],107,n?mint:ivory)),null,'当前图注核查 '+row[n]+'。']];
    if(i===68||i===71)return [...tasks[i],({j,n,u,k,row,name})=>[
      (i===68?room():hill())+av(67,82,j,0,.88,!n)+av(296,82,i===68&&!j?j:2,0,.88,n)+
      tap(1,1-n,activity(row[0],180,59,.62,u))+drag(2,i===68?icon('音',88+184*k,97,.62):d(88+184*k,107,7,gold,deep,1.5),1.84)+
      T(66,122,name,90)+T(296,122,row[1],100),null,i===68?'右侧表示消息来源。':'右侧是同场的球友。']];
    if(i===70)return [...tasks[i],({j,n,u,k,row})=>[
      field('#daebda')+tap(1,0,b(18,39,153,82,sand,4)+town(91,82)+activity(row[0],137,79,.63))+
      tap(1,1,b(190,39,153,82,shade,4)+activity(row[1],272,83,.97)+d(267,81,34,'none',plum,1.7))+
      drag(2,b(179+1.64*u,35,163*(1-k),88,'#fefefeee',2)+l(179+1.64*u,36,179+1.64*u,123,plum,3),1.64),
      null,'右侧揭开的是希望拥有的设施。']];
    if(i===31||i===75)return [...tasks[i],({j,n,u,k,row,name})=>[
      (i===31?field(sky):room())+av(60,85,j,0,.89,true)+tap(1,1-n,i===31?calendarBoard(275,81,row[1],n):bright(275,80,'to '+row[1],122,n?plum:deep))+
      drag(2,activity(row[0],101+97*k,80,.85,u),.97)+l(116,118,194,118,steel),
      i===31?name+'. '+row[0]+'. '+(j?'Monday':'Friday')+'.':name+' reads '+row[0]+' to '+row[1]+'.',i===31?'姓名末字母是 '+name.slice(-1)+'。':'目的短语要跟在对应活动后。']];
    return [...tasks[i],({j,n,u,k,row,name,cols})=>{
      const marked=i===22||i===33,times=i===21,items=marked?cols.map(x=>x.toLowerCase()):i===51?['walk','coach']:row;
      return [(times&&n?field(night):field(i===52?lilac:i===56?ivory:sky))+
        (times?tap(1,1-n,at(178,59,n?rowIcons.夕():sunArt(),.7)):i===52?bright(180,78,'or',49,plum):'')+
        r(2,t=>tap(1,t,at(84+192*t,80,b(-61,-38,122,76,n===t?gold:paper,9)+activity(items[t],-12,2,.84,u)+
          (marked?tick(37,-12,row[t]==='✓'):t===1&&i===56?icon('徽',30,-12,.43):i===21?av(30,4,j,0,.61):i===51?T(25,28,t?'Now':'Past',47):''))))+
        drag(2,at(82+196*k,118,p('M-9 6L0 -9L9 6Z',rose)+d(0,0,15,'transparent')),1.96),
        marked?name+'. '+cols[n]+'. '+lineOf(row[n])+'.':null,marked?'短横表示未选。':(i===51?'左为恢复阶段，右为现在。':'指针靠近 '+cols[+(u>=50)]+'。')];
    }];
  };
  const calendarBoard=(x,y,s,z=1)=>at(x,y,b(-43,-37,86,74,paper,7,steel)+b(-43,-37,86,19,z?teal:plum,4)+r(2,t=>l(t?22:-22,-42,t?22:-22,-29,deep,4))+T(0,17,s,78,deep,18));
  matrix('schedule',[21,22,31,33,35,51,52,56,64,67,68,70,71,75],studentPlan);
  const life=i=>{
    if(i===26)return ['观察钩刺挂在动物身上、翅片随气流移动的区别。','传播进度',({j,n,u,k})=>{
      const x=55+238*k,y=j?72+18*sin(u*9):74;
      return [hill()+tap(0,1-j,j?icon('风',75,73,.97):at(x,85,animal(),.79))+
        drag(2,at(x,y,j?at(0,0,wings(u*1.3),.78,33*sin(6*u)):r(6,t=>at(0,0,p('M0 0V-16Q6 -24 9 -14','none',pine,3),1,60*t))+d(0,0,8,ochre)),2.38)+
        (n?arrow(48,116,315,116,pine):d(x,y,30,'none',teal,1.7)),null,j?'翼状结构与风相配。':'钩刺可以附着在动物身上。'];
    }];
    if(i===36)return ['比照植物部位和对应产物，移动光圈找到原料。','观察位置',({j,n,u,k,row})=>[
      field('#e6efcd')+r(3,t=>at(54+t*28,88,l(0,26,0,-25,pine,j?10:3)+leafArt(10,-23,.59)+leafArt(-8,-14,.54,leaf,36)+(j?l(-5,-8,5,-8,ivory):'')))+
      tap(1,1-n,j?r(5,t=>b(254+t%3*19,57+Math.floor(t/3)*20,18,18,paper,1,steel)):icon('杯',285,80,1.08))+
      arrow(154,83,225,83,steel)+drag(2,d(77+202*k,79,35,'none',rose,2.2),2.02),null,'从 '+row[0]+' 对照到 '+row[1]+'。']];
    if(i===55)return ['切换花丛完整和缩小的场景，观察蜜蜂能接触的花。','飞行位置',({j,n,u,k})=>[
      hill()+r(7,t=>j&&t>2?b(44+42*t,81,37,35,steel):flower(52+t*42,97,t%2?gold:rose))+
      drag(2,at(50+251*k,75-18*sin(u*3.6),oval(0,0,15,10,gold,soil)+r(2,t=>l(-9+t*10,-7,-9+t*10,7,soil,4))+oval(-6,-13,11,6,paper,steel)+d(12,-2,2,deep)),2.51)+
      (n?d(50+251*k,75-18*sin(u*3.6),21,'none',j?rose:teal,2):''),null,j?'可用花丛减少是问题。':'花间来回有助于传粉。数量为示意。']];
    return ['比对照片和说明。移到证据附近，只报告有依据的内容。','放大镜位置',({j,n,u,k,row})=>{
      const evidence=i===47?j?d(0,0,23,paper,steel)+r(7,z=>l(-16+5*z,-12,-18+5*z,9,bluegrey,2)):p('M-22 10Q34 19 11 -25','none',soil,11):
        j?leafArt(0,0,.96,sand,-35):r(4,t=>d(-10+t%2*15,-8+Math.floor(t/2)*15,5,soil));
      const owl=d(0,2,24,soil)+r(2,t=>d(t?10:-10,-4,9,ivory)+d(t?10:-10,-4,4,deep))+p('M-5 3H5L0 11Z',gold);
      return [field(mint)+tap(1,0,at(82,82,i===57?j?owl:animal('fox'):j?d(0,0,26,paper,steel)+r(2,t=>d(t?8:-8,-3,3,deep)):animal()))+
        tap(1,1,at(281,80,evidence))+(i===47?icon('问',177,73,.72):'')+drag(2,d(75+213*k,80,37,'none',rose,3),2.13),
        null,i===47?'图中展示外形特征，情绪或冷热不能仅凭外形判断。':'图签让我们能对照动物与痕迹。'];
    }];
  };
  matrix('nature',[26,36,47,55,57],life);



  const tShirt=(color,coat=false,buttoned=false)=>p(coat?'M-12 -26L-29 -13L-25 17L-16 18L-14 -2V27H14V-2L16 18L25 17L29 -13L12 -26Z':
    'M-11 -24Q0 -12 11 -24L29 -15L21 -2L15 -6V25H-15V-6L-21 -2L-29 -15Z',color,ink,1.4)+
    (buttoned||coat?p('M-13 -24L0 -10L13 -24H-13Z',ivory)+l(0,-10,0,23,ivory)+r(3,t=>d(4,t*7-5,1.5,deep)):'');
  const shoes=c=>r(2,t=>at(0,t*17-10,p('M-17 -6H-4Q6 2 18 2V8H-17Z',c,soil,1)+l(-17,9,18,9,deep,2)));
  const poster=(i,j,n,k)=>{
    const x=52+239*k;
    if(i===13)return room()+av(72,83,1,0,.92,true)+b(42,107,279,13,soil)+
      (j?b(203,98,75,9,steel)+at(235,72,bowl(),1.43)+at(220+15*sin(540*k),72,l(0,-26,0,5,soil,4)+oval(0,9,6,9,soil),.98,28):
        at(148,85,book(),.8,17)+rectBookcase())+drag(2,b(x-30,43,60,75,'#2d576314',6,n?lake:rose,2),2.39);
    if(i===23)return hill()+tap(0,1-j,j?r(4,t=>flower(229+t*32,88,t%2?rose:gold)):at(249,88,car(),1.35))+
      drag(2,at(81+124*k,93,av(0,0,2,0,.81,true)+p('M12 -5Q35 -28 52 -10','none',lake,4)+r(6,t=>d(54+t*7,-9+t*t,3,sea,steel))),1.24);
    const wardrobe=i===18,color=j?lake:rose;
    return [field('#edf1e5'),b(35,44,292,75,sand),l(38,57,320,57,soil,4),
      r(2,t=>tap(1,t,at(99+160*t,83,b(-63,-39,126,79,n===t?gold:ivory,5)+
        (!wardrobe&&t?b(-38,-18,76,37,color,5)+r(j?2:5,q=>l(-31,-12+6*q,31,-12+6*q,sky,2)):wardrobe&&j?shoes(t?soil:paper):tShirt(wardrobe?teal:color,!wardrobe&&!j,wardrobe&&!!t||!wardrobe))))),
      drag(2,at(x,85,b(-43,-37,86,72,'#267b9111',5,plum,2)+l(-27,-42,27,-42,plum,4)),2.39)].join('');
  };
  const rectBookcase=()=>at(262,78,b(-43,-31,86,59,soil)+r(3,t=>at(-25+t*24,-2,book(t===0?teal:lake),.49)));
  matrix('picture',[13,18,23,49],i=>[({
    13:'在两张示意照片里查找可见动作和房间线索。',18:'对比平时与今天，移动取景框观察衣服或鞋。',23:'移近浇水或洗车的对象，区分 water 在这里的作用。',49:'把同一件衣服的颜色与描述配起来。右格用线条示意材质，保暖或轻便依据文字判断。'
  })[i],i===23?'人物位置':'取景位置',({j,n,u,k,row,name,val,cols})=>[
    poster(i,j,n,k),i===13?'Jo is '+(j?'cooking in the kitchen.':'reading in the study.'):i===23?'She '+(j?'waters flowers.':'washes a car.'):
      i===49?'The '+row[0]+' '+name.toLowerCase()+' is '+row[1]+'.':null,
    i===13?'照片不直接反映喜好。':i===18?'框在 '+cols[+(u>=50)]+' 一侧。':i===23?'核对动作和承受动作的对象。':'请看 '+name+' 的 '+val+' 记录。'
  ]]);
  const framePicture=(x,y,k,body)=>at(x,y,b(-63,-40,126,79,k?gold:paper,6,steel,1)+body);
  const message=i=>{
    if(i===14)return ['向另一位听者移动发言气泡，再试相同功能在两种场合的表达。','发言位置',({j,n,u,k,val,name})=>[
      room()+av(62,92,0,0,.82,true)+av(295,90,1,0,.85)+drag(2,cloud(90+177*k,56,146,val,n?mint:ivory),1.77),
      val+'.',n?'查看示例里的正式用语。':'查看示例里的非正式用语。']];
    if(i===15)return ['这里只读英语图卡。移动标记，在两张卡上分辨动作和时间。','标记位置',({j,n,u,k,row})=>[
      field(foam)+r(2,t=>tap(0,t,framePicture(88+t*184,80,t===j,t?at(0,-7,phone(),.79)+T(0,33,'Help',102):
        icon('门',-11,-9,.74)+tick(19,-3,true)+T(0,33,'Plan',102))))+
        drag(2,l(50+184*k,118,128+184*k,118,rose,3),1.84),null,n?'当前查读时机。':'当前查读卡片上写的动作。']];
    if(i===16)return ['把栏目里的图片从原文拖到图框，核对编织与食谱的配图。','配图位置',({j,n,u,k,row})=>[
      field('#eee6d7')+box(16,42,322,76)+b(200,47,127,66,sky,4)+b(25,47,144,65,ivory)+
        r(3,t=>l(37,82+8*t,147,82+8*t,steel,1.6))+T(95,68,row[0],111)+
        drag(2,at(171+129*k,81,j?p('M-30 -8H30L22 24H-22Z',sand,soil)+grid(-20,-8,42,31,5,4)+p('M-25 -8Q0 -43 25 -8','none',soil,4):food('soup',0,0)),1.29),null,
      u<50?'图还在正文一侧。':'图与栏目主题对照。']];
    if(i===43)return ['在草图和确认稿间切换，移动署名框核实最终分工。','分工位置',({j,n,u,k,row})=>[
      field(bluegrey)+box(42,40,278,81,j?paper:ivory)+at(106,72,photo(),.83)+b(172,53,138,33,teal)+
        T(241,75,'TITLE',119,paper,17)+r(2,t=>tap(1,t,tag(110+t*136,105,row[t],112,n===t?gold:mint)))+
        drag(2,b(51+136*k,42,116,76,'none',5,plum,2.3),1.36),null,
      j?'已确认的分工。':'还在草图阶段。']];
    if(i===58)return ['沿设备和用户之间的路径送出提示，分清文字消息和时间提醒。','传递进度',({j,n,u,k,row})=>[
      field('#f6e9ce')+tap(0,1-j,j?b(51,38,25,85,teal)+at(63,80,clock(4),.9):at(63,80,phone()))+
        av(300,83,j,0,.8,u>75)+arrow(105,87,255,87,steel)+drag(2,at(107+142*k,72-15*sin(180*k),j?rowIcons.钟():rowIcons.回(),.62),1.42),
      row[0]+' gets '+row[1]+'.',j?'钟面没有给出实际提醒时间。':'此处只作消息类型示意。']];
    if(i===61)return ['切换影片类别，再移动放映框对照两个班。只通过标题选片。','放映位置',({j,n,u,k,row})=>[
      field(night)+r(2,t=>tap(1,t,at(91+178*t,81,b(-74,-38,148,76,t===n?mint:paper,3)+r(7,v=>b(-65+20*v,-34,10,7,deep))+
        (j?t?icon('雨',0,-8,.72):icon('山',0,-8,.72):icon(t?'钥':'门',0,-7,.72))+T(0,31,row[t],129))))+
        drag(2,b(22+178*k,48,138,67,'none',3,orange,2.5),1.78),null,'比较同类的两条标题。']];
    if(i===62)return ['移动展品。柜内钱币只能参观，互动区可移动房屋模型。','观察者位置',({j,n,u,k})=>[
      room()+b(16,102,324,14,soil)+tap(0,0,icon('财',85,79,.78)+b(39,46,90,57,'#acdff073',2,lake))+
        drag(2,icon('家',237+j*53*k,75,.99),.53)+drag(2,icon('址',53+260*k,70,.59),2.6),null,
      j?'图中房屋模型随操作移动。':'柜内展品位置保持不变。']];
    return ['升降遮阳顶或铺开斜面，观察它与用途的对应关系。此图没有给出工程尺寸。','展开程度',({j,n,u,k})=>[
      field(sky)+hillStrip()+tap(0,1-j,town(267,85,1.21))+
        (j?at(69,60,sunArt(),.88)+b(90,84,119*k,31,'#21385765',2)+b(92,58,116*k,8,rose)+l(205,62,205,113,soil,4):
          b(223,92,91,25,soil,1)+p('M223 92L'+(223-166*k)+' 117H223Z',steel,deep,1.5)+
          drag(2,d(223-166*k,116,8,gold,deep),-1.66)),
      null,j?'顶篷覆盖范围随展开程度变化。':'斜面把不同高度连接起来。']];
  };
  matrix('media',[14,15,16,43,58,61,62,63],message);



  const money=(x,y,count,t)=>at(x,y,r(count,v=>at(v%5*25,28*Math.floor(v/5),coin(),.45,v*27)));
  const commercial=i=>['选择'+(i===25?'摊主，检查价签和货品。':'场次与票种，对照对应票价。')+'拖动付款金额看是否正好。限题设示例。','试付金额',({j,n,u,row,col,name,vals,val})=>{
    const market=i===25,num=+(market?vals[0][n]:val).slice(1),price='$'+num,paid=u===num;
    const art=market?(hill()+r(2,t=>tap(1,t,at(84+t*183,79,at(0,6,store(),1.43)+b(-48,16,96,21,n===t?gold:mint)+
      (t?at(-6,6,car(),.36):icon('杯',0,2,.41))+T(0,32,j?vals[1][t]:vals[0][t],76))))):
      field(j?night:sky)+at(51,74,j?rowIcons.夕():sunArt(),.97)+at(129,77,stage(),1.22)+
      tap(1,1-n,at(263,76,box(-64,-36,128,75,paper)+av(-36,3,n,0,n?.92:.57,true)+T(23,-8,price,56,deep,23)+T(22,19,col,71,teal)));
    return [art+drag(2,b(28+(market?46:27)*u,110,53,12,paid?pine:rose,4)+d(55+(market?46:27)*u,116,12,'transparent'),market?46:27),
      (market?col+' charges ':name+'. '+col+'. ')+num+' dollars.',price+'。'+(paid?'正好。':u>num?'余下 $'+(u-num)+'。':'还差 $'+(num-u)+'。')];
  },R('试付金额',0,i===25?6:10,2,'美元')];
  matrix('price',[25,45],commercial);
  const compareStars=i=>[i===38?'每颗星表示每周一次。沿图逐颗点数。':'左右两人比较同一运动，星多表示评分较高。','试数星星',({j,n,u,row,name,vals,col,names})=>{
    const chores=i===38,total=(chores?row[1]:row[n]).length;
    return [(chores?room():field(foam))+(chores?
      av(61,82,j,0,.91,true)+icon(j?'扫':'杯',104,85,.73)+scorer(181,81,total,3,total)+T(287,88,'/ week',76,deep,15):
      r(2,v=>tap(0,v,at(93+174*v,81,b(-73,-36,146,70,j===v?ivory:paper)+
        (n?activity('tennis',-38,0,.83):icon('球',-38,0,.82))+scorer(-3,0,vals[v][n].length,3,vals[v][n].length)))))+
      drag(2,at((chores?165:74+174*j)+25*u,111,p('M-7 4L0 -7L7 4Z',rose)+d(0,0,16,'transparent')),25),
      chores?row[0]+'. '+name+'. '+total+' '+(total===1?'time':'times')+' a week.':name+'. '+col+'. '+total+' '+(total===1?'star.':'stars.'),
      u===total?'数量和标记吻合。':u<total?'仍有金色星星未数到。':'已超出金色星星的数量。'];
  },R('试数星星',0,3,1,'颗')];
  matrix('rating',[38,40],compareStars);
  const counts=i=>{
    const [guide,noun,max,step]=({
      65:['每个小人表示一名来访者，每枚票代表一次进入。同人多次访问只增加次数。','点数位置',8,1],
      66:['人像旁看年龄，方格中每个点代表一名同学。','查读位置',29,1],
      69:['把同名的记录移到同一处，试着合并。','合并程度',100,5],
      72:['移动评分尺确认两个七分相同，再单独看报名标记。','比较分值',10,1],
      74:['比较同桌记录。餐盘的个数与人数各自统计。','点数位置',5,1],
      76:['每个蓝格是一小时，橙色圆片是一项选择。','计数',5,1]
    })[i];
    return [guide,noun,({j,n,u,k,row,val,name,col,vals})=>{
      const count=+val,one=+row[0],two=+row[1];
      const info=i===72?'并列不表示同时参加。':i===69?'姓名没有改变。':count===u?'与所查的量相符。':'检查正在数哪一列。';
      let art=field(j?mint:ivory);
      if(i===65)art+=tap(1,0,r(one,t=>at(49+t*35,57,b(-14,-13,28,25,t<u&&!n?teal:paper,3,lake)+l(2,-11,2,11,steel,1.7,'3 3'))))+
        tap(1,1,r(two,t=>av(49+t*35,95,t,0,.61,n&&t<u)))+pointer(30+35*u,n?114:75,1,35);
      if(i===66)art+=tap(1,0,av(57,84,j,0,.89)+tag(109,85,one+' yrs',74,n?paper:gold))+
        tap(1,1,r(two,t=>d(180+(t%10)*15,59+Math.floor(t/10)*22,6,t<u?lake:paper,steel)))+
        pointer(179+u*4.83,117,1,4.83);
      if(i===69)art+=icon('学',62,82,.93)+r(one,t=>drag(2,at(160+(1-k)*107*t,80+t*2,
        box(-43,-38,86,76,paper)+av(0,-8,j,0,.62,n===1)+(one===2&&!t&&k>.6?'':T(0,31,name,69))),t?-1.07:1.07))+
        pointer(279-116*k,119,1,-1.16);
      if(i===72)art+=r(2,t=>tap(0,t,at(29,60+46*t,icon(t?'剧':'刷',0,0,.61)+r(10,g=>b(33+g*22,-11,18,21,g<7?lake:paper,2,steel))+tick(282,0,!!t))))+
        drag(2,l(58+u*22,40,58+u*22,120,rose,3),22);
      if(i===74)art+=tap(1,1,r(two,t=>av(40+51*t,82,t,0,.8,n&&u>t)))+
        tap(1,0,r(one,t=>food(['soup','rice','peas','noodles','pear'][t],148+37*t,81,t<u&&!n?.73:.58)))+
        pointer(128+37*u,115,1,37);
      if(i===76)art+=tap(1,0,at(47,59,clock(12),.75)+r(one,t=>b(95+46*t,43,42,32,u>t&&!n?blue:sky,3,lake)))+
        tap(1,1,icon('表',48,102,.61)+r(two,t=>d(117+46*t,103,16,u>t&&n?orange:sand,ochre)))+
        drag(2,l(93+46*u,40,93+46*u,121,rose,2),46);
      return [art,null,info+(i===74?'菜品种类为示意。':'')];
    },R(noun,0,max,step===5?25:1,step===5?'%':'',step)];
  };
  matrix('counts',[65,66,69,72,74,76],counts);
  matrix('mean',[77],()=>['把 8 分一侧的方格移向 4 分一侧，保持总数十二。到两边相等时对照分档。第一档含零分。','移交分数',({j,n,u,k})=>{
    const a=4+u,z=8-u;
    return [field(ivory)+r(2,t=>at(50,61+43*t,r(10,v=>b(26*v,-15,22,31,v<(t?z:a)?(t?lake:teal):paper,3,steel))+
      T(-24,5,t?z:a,32)))+
      drag(2,l(50+a*26-2,41,50+a*26-2,120,rose,3),26)+
      tap(0,1-j,b(j?178:46,40,132,84,'none',6,n?plum:ochre,2.4)),
      'Four plus eight is twelve. '+a+' and '+z+'.',a===z?'两份都是六分。对照六至十分的区间。':'当前 '+a+' 与 '+z+' 不相等，和仍为 12。'];
  },R('移交分数',0,4,1,'分')]);
  matrix('charts',[53],()=>['左边显示一个整体的组成，右边沿时间取四个示例点。拖动查看部分占比或变化。数据只作示意。','观察位置',({j,n,u,k})=>{
    const pts=[[191,96],[238,67],[280,83],[328,49]],a=360*k;
    return [field(foam)+tap(0,0,d(88,81,40,teal)+
      (!j?(u===100?d(88,81,40,gold):p('M88 81L88 41A40 40 0 '+(a>180?1:0)+' 1 '+(88+40*sin(a))+' '+(81-40*cos(a))+'Z',gold)):p('M88 81V41A40 40 0 0 1 128 81Z',gold)))+
      tap(0,1,l(177,116,341,116,steel)+l(177,116,177,42,steel)+trail(pts,j?u:100,lake,3))+pointer(...sample(pts,u),j,1.37),
      null,j?'右边按先后读折线。':'扇形部分占 '+u+'%。'];
  }]);
  matrix('prediction',[59],()=>['回放赛道或观众席，比较适合记录的量。位置和人数均为示例，图里没有成名指标。','回放进度',({j,n,u,k})=>[
    field(sky)+b(15,100,327,21,coral)+l(293,100,293,122,paper,4)+
    r(5,t=>tap(0,1,av(141+43*t,63,t,0,.58,j&&u>=20*t)))+drag(2,child(39+255*k,97,0,u,.69),2.55)+
    tap(1,1-n,j?bright(62,56,n?Math.floor(k*5)+' / 5':'fans',91):at(66,57,clock(12,u*.6),.8)),
    null,j?'看台可按人数计数。':'比较相同距离的完成时间。']]);
  matrix('poll',[73],()=>['拖动选择标记分别尝试 yes 和 no，看问卷能否记下两种回答。','试填位置',({j,n,u,k,row})=>[
    field(lilac)+cloud(181,53,198,row[0])+r(2,t=>tap(2,t*100,at(90+180*t,98,box(-70,-19,140,38,!t||j?paper:bluegrey)+
      T(0,6,t?'No':'Yes',72)+(t&&!j?l(-29,-13,29,13,rose,2.4):''))))+
    drag(2,tick(51+184*k,98,j||u<50),1.84),null,(j||u<50)?'这里允许记录这个回答。':'当前问题没有“不”这一选项。']]);



  const editCases={
    78:['沿活动表从周四查到周六，找到被圈出的日期。','日期',4,6,4,''],
    79:['沿湖岸移动游客，比较步道和关闭的码头。','步行位置'],
    80:['拖动画笔补全画面，比较活动细节与评价词。','绘画进度'],
    81:['沿着围巾追溯制作者，寻找能解释礼物意义的细节。','追溯进度'],
    82:['把事件定位到时间轴，检查 then 后的动词。','日期',0,2,1,''],
    83:['从首字母滑到句末，核对问句的两处标记。','校对位置'],
    84:['把蓝包拖到句中说到的人物身边。','蓝包位置'],
    85:['滑过两个词根，查看各自的比较级变化。','拼写位置'],
    86:['回放天气记录。地面湿只是结果，还要核对具体天气。','天气记录'],
    87:['沿叙述者到钥匙的路径移动，核对前后人称。','叙述进度'],
    88:['一天一天检查本周记录，点数有标记的日子。','星期',1,7,2,''],
    89:['将信封移到与正文来意相符的主题下。','邮件分类',0,2,0,''],
    90:['拖动年龄标记，观察每个年龄落入几组。修改后逐岁复核。','年龄',6,12,9,'岁'],
    91:['把校名和课程图配到一起，横向检查两所学校。','学校位置'],
    92:['逐层查看范围。图中人数仅示意部分与全体，不代表实际人数。','查看范围',0,2,1,''],
    93:['滑到回复后半段，分清致谢和可以执行的行动。','回应进度'],
    94:['从称呼处往下检查信纸，比较问候语和落款位置。','信纸位置'],
    95:['依次核对提问方式、书本和句末标点。','自查位置',0,2,0,''],
    96:['拖动无声故事板，看相同提示再次出现在哪个画面。只描述个人观察。','镜头进度'],
    97:['拖动把手表示尝试，检查句中有没有足够证据认定门锁住。','观察进度'],
    98:['逐封查读来信，只给明确写过限制的人登记。','来信位置']
  };
  const editArt=(i,t,k,current,a)=>{
    const x=54+252*k;
    const lens=(v,y,w=62)=>drag(3,b(v-w/2,y-16,w,32,'#31877e09',5,rose,2.3),2.52);
    switch(i){
      case 78:return [r(3,j=>tap(3,j+4,at(71+j*108,77,box(-46,-31,92,60,j===1?mint:paper)+
        b(-46,-31,92,12,j===1?teal:steel,4)+T(0,0,['Thu','Fri','Sat'][j],81)+(j===1?tick(0,17,true):l(-10,17,10,17,steel)))))+
        drag(3,b(23+(t-4)*108,43,96,66,'none',6,rose,2.2),108),
        t===5?'活动标在周五。':'这天没有活动标记。'];
      case 79:return [b(20,40,320,76,sea,6)+p('M24 115Q111 58 335 79V118H24Z',sand)+
        l(259,46,271,98,soil,9)+icon('船',285,55,.56)+l(231,44,294,77,rose,5)+
        drag(3,child(x,95-9*k,0,t,.57),2.52),'关闭的是码头。岸边有步行路线。'];
      case 80:return [icon('营',52,79,.97)+box(111,40,215,76)+
        r(3,j=>fade(clamp(3*k-j,0,1),at(144+j*64,91-11*sin(j*100),wings(12),.77)))+
        drag(3,at(131+k*174,74,pen(),.83,14),1.74),'可以具体写在营地画的对象。'];
      case 81:return [av(56,82,1,0,.93,true)+b(32,52,44,8,steel,4)+T(56,119,'Gran',79)+icon('礼',297,79,1.04)+
        l(92,86,257,86,rose,3)+drag(3,icon('围',251-156*k,80,.73),-1.56),'从收到的礼物向左追查制作者。'];
      case 82:return [l(54,94,304,94,deep,3)+r(3,j=>tap(3,j,d(55+j*125,94,6,teal)+T(55+j*125,118,['yesterday','today','tomorrow'][j],103)))+
        icon('家',83,65,.68)+drag(3,child(46+t*125,71,0,25*t,.61),125),
        t===0?'故事发生在昨天。':'这里与故事给出的时间不符。'];
      case 83:return [fieldPhrase('I like art.',93,61,152)+fieldPhrase(current,263,93,148)+
        drag(3,d(230+68*k,94,19,'#ffeab322',rose,2.4),.68),k<.5?'核对首字母。':'核对问号。'];
      case 84:return [av(59,70,1,0,.74,true)+T(59,113,'sister',88)+av(301,70,0,0,.74)+T(301,113,'I',87)+
        drag(3,at(x,88,b(-16,-17,32,30,lake,5,deep)+p('M-8 -17Q0 -39 8 -17','none',deep,3)+b(-13,1,26,9,sky)),2.52),
        k<.5?'包在妹妹一侧。':'妹妹是物主，检查位置。'];
      case 85:return [r(2,j=>at(93+174*j,78,T(0,-19,j?'hot':'dry',114,deep,18)+arrow(0,-9,0,4,pine)+
        fieldPhrase(j?'hott + er':'dri + er',0,23,145)))+lens(92+k*175,99,97),k<.5?'dry 去掉 y，写成 i 后接 er。':'hot 双写 t，再加 er。'];
      case 86:return [b(18,40,324,76,bluegrey)+b(18,94,324,25,steel,1)+l(35,106,326,106,paper,2,'20 15')+
        raindrops(43,42,299,45,t)+r(4,j=>oval(72+65*j,109,7+19*k,5,sea))+
        drag(3,at(x,63,cloudlet(k),.92),2.52),'记录显示的是雨，不能靠猜测添上雪。'];
      case 87:return [icon('钥',300,92,.87)+arrow(82,105,259,105,steel)+
        drag(3,at(53+182*k,86,av(0,0,0,0,.75,true)+tag(0,-33,'Jo',61)),1.82),'讲故事的人仍是 Jo。'];
      case 88:return [r(7,j=>tap(3,j+1,at(39+47*j,80,b(-20,-29,40,61,t===j+1?gold:paper)+
        T(0,-11,['M','Tu','W','Th','F','Sa','Su'][j],39)+tick(0,10,j===0||j===3))))+
        drag(3,l(21+(t-1)*47,115,57+(t-1)*47,115,rose,3),47),'本周截至所查日期有 '+(t<4?1:2)+' 次记录。'];
      case 89:return [r(3,j=>tap(3,j,at(58+122*j,64,j===2?at(0,0,shoes(soil),.89):icon(['山','书'][j],0,0,.74))))+
        drag(3,at(58+t*122,102,b(-24,-12,48,26,paper,3,lake)+p('M-24 -12L0 4L24 -12','none',lake,1.5)),122),
        t===1?'已移到借阅主题一侧。':'正文希望借一本书。'];
      case 90:{
        const lo=+current.split('–')[0],count=+(t<=9)+ +(t>=lo);
        return [r(7,j=>tap(3,j+6,T(58+j*43,113,6+j,31)))+T(24,60,'A',26)+T(24,87,'B',26)+
          b(38,45,169,21,teal,4)+b(38+(lo-6)*43,73,(13-lo)*43-3,21,lake,4)+
          drag(3,b(40+(t-6)*43,39,36,81,'#fff8e73b',7,count===1?pine:rose,2.7),43),
          t+' 岁属于 '+count+' 组。'+(count===1?'该年龄恰好归入一组。':count?'有重叠。':'有遗漏。')];
      }
      case 91:return [r(2,j=>at(88+j*184,81,icon('校',-26,-6,.87)+icon(j?'音':'刷',32,-5,.87)+T(0,34,j?'B':'A',46)))+
        drag(3,b(25+183*k,42,128,78,'none',6,rose,2.4),1.83),'甲校的课程无需改动。'];
      case 92:return [b(19,43,322,74,sky,4)+b(25,47,166,66,paper,4)+r(7,j=>av(53+j*42,86,j%5,0,.58,j<2))+
        T(116,60,'Class 6',105)+drag(3,b(27,64,[85,163,305][t],44,'#ffd26e22',4,rose,2),110),
        ['只圈出部分同学。','整个班级超出记录范围。','全校的范围更大了。'][t]];
      case 93:return [av(64,86,2,0,.77)+icon('日',293,84,.94)+arrow(102,90,245,90,pine)+
        drag(3,cloud(86+172*k,58,157,k<.5?'Thanks.':current),1.72),k<.5?'前半句表达感谢。':'后半句还需提出补救行动。'];
      case 94:return [box(83,40,196,81)+T(131,58,'Dear …',82)+l(108,70,252,70,bluegrey,2)+l(108,79,224,79,bluegrey,2)+
        T(161,96,'Best wishes,',112)+T(225,114,current,93)+drag(3,l(90,53+60*k,272,53+60*k,rose,2),.6,true),k>.66?'结尾应留给寄信人。':'先找到信的结尾。'];
      case 95:return [r(3,j=>tap(3,j,at(67+113*j,80,d(0,0,33,j===t?gold:paper)+
        (j===1?icon('书',0,0,.82):T(0,7,j?'?':'Do',54,deep,20)))))+
        drag(3,b(41+t*113,115,52,5,rose),113),['核对提问的词。','核对是否仍问书。','核对问号。'][t]];
      case 96:return [b(21,37,318,85,night)+r(12,v=>b(28+26*v,41,13,6,paper,1)+b(28+26*v,112,13,6,paper,1))+
        av(70+k*88,80,2,0,.8,true)+av(290-k*88,80,0,0,.8,true)+
        ((t<20||t>=80)?r(3,j=>oval(180,79,23+j*14,17+j*6,'none',gold,1.5)):'')+
        drag(3,d(55+250*k,118,5,rose),2.5),'金色圆环只标示相同配乐出现的两个片段。'];
      case 97:return [av(85,83,1,1,.86)+icon('问',127,61,.61)+b(181,39,104,82,soil,3)+b(195,46,75,74,sandstone)+
        d(211,84,9,gold)+drag(3,at(211,84,l(0,0,42,0,deep,7)+d(42,0,13,'transparent'),1,29*k),.21,true),'把手有动作，图中没有证实锁住或打开。'];
      case 98:return [r(2,j=>at(88+183*j,79,box(-68,-33,136,68,paper)+
        T(0,-10,j?'Kim':'Leo',92)+T(0,18,j?'Tue ×':'—',86,j?rose:steel,19)))+
        drag(3,b(20+182*k,46,136,68,'none',6,teal,2),1.82),k<.5?'Leo 没有写明这一限制。':'Kim 提到周二不能来。'];
    }
  };
  const fieldPhrase=(value,x,y,w)=>b(x-w/2,y-13,w,28,paper,7)+T(x,y+6,value,w-9,deep,16);
  const revision=(i,data)=>{
    const [mode,tagName,issue,raw,good,bad,why]=data,[guide,slider,min=0,max=100,start=30,unit='%']=editCases[i],candidates=i%3?[bad,good]:[good,bad],orig=raw.split('~');
    return [tagName+'。'+issue+'。'+guide+' 点英文标出修改处，选下方批注后拖动“改稿”，对照原稿和新稿。',
      [C('修订',candidates,1),R('改稿',0,1,0,'次'),C('标记',['原貌','圈出问题']),R(slider,min,max,start,unit,max===100?5:1)],
      (n,k,h,t)=>{
        const proposed=candidates[n],current=k?proposed:orig[1],full=orig[0]+'~'+current+'~'+orig[2],z=(t-min)/(max-min);
        const [art,hint]=editArt(i,t,z,current,n);
        return [field(i%2?foam:ivory)+art+
          tap(2,1-h,quote(180,19,full,349,h||k)+(h?b(6,4,348,29,'none',8,rose,2):''))+
          tap(0,1-n,tag(181,141,'拟用 · '+proposed,337,n?lilac:mint))+
          rail(3,t,min,max,179,22,142)+tap(1,1-k,T(218,183,k?'新稿':'原稿',56))+rail(1,k,0,1,179,261,69),
          i===90?'Group A, six to nine. Group B, '+current.replace('–',' to ')+'.':clean(full),(k?'新稿':'原稿')+' · '+hint+' '+(k?proposed!==good?'回查反馈中的限定信息。':'这处改动符合反馈。':'核对拟用文字，再移到新稿。'),
          tidy(orig[0]+good+orig[2])+' '+why];
      }];
  };
  spec('editor',[78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98],revision);



  // Unscored caption readings use the numbers and names from each record.
  // No remote TTS, artificial recordings or personal data.
  const sourceSpeech=(i,{j,n,row:[a,b],name:w,val:v,col:c,cols},fallback)=>{
    switch(i){
      case 13:return n?'The room is the '+v+'.':fallback;
      case 14:return v+'!';
      case 15:return 'The '+w.toLowerCase()+' card says to '+a+' '+b+'.';
      case 16:return n?'The photo shows '+(j?'a basket.':'soup.'):'The text is about '+(j?'weaving.':'a recipe.');
      case 17:return n?'A '+v+' is the example.':w+' stands for '+v+' on this map.';
      case 18:return (n?'Today he is wearing ':'He usually wears ')+(j?v+' shoes.':'a '+v+'.');
      case 19:case 34:return 'The forecast for '+w+' on '+(i===19?n?'Tuesday':'Monday':n?'May second':'May first')+' is '+(v==='rain'?'rainy':v==='wind'?'windy':v)+'.';
      case 20:return 'I have '+v+' for '+w.toLowerCase()+'.';
      case 21:return w+' '+({run:'runs',draw:'draws',sing:'sings',read:'reads'})[v]+' in the '+c.toLowerCase()+'.';
      case 22:return w+(v==='✓'?' chose ':' did not choose ')+(n?'reading.':'running.');
      case 23:return n?(j?'She gives the flowers water.':'She washes the car.'):fallback;
      case 25:return j?c+' sells '+v+'.':c+' charges '+v.slice(1)+' dollars.';
      case 26:return n?(j?'The wind carries seed B.':'Animals carry seed A.'):'Seed '+w+' has '+v+'.';
      case 28:return n?w+' looks like '+v+'.':w+' is marked in '+v+'.';
      case 29:return w+' chose '+(v==='apple'?'an apple':v)+' as the '+(n?'side dish.':'main dish.');
      case 30:return v==='✓'?w+' likes '+c.toLowerCase()+'.':c+' is not ticked for '+w.toLowerCase()+'.';
      case 31:return w+' chose '+a+' on '+(j?'Monday.':'Friday.');
      case 32:return n?'The '+w.toLowerCase()+' is at door '+v+'.':v+' stands for the '+w.toLowerCase()+'.';
      case 33:return w+(v==='✓'?' chose ':' did not choose ')+c.toLowerCase()+'.';
      case 35:return v[0].toUpperCase()+v.slice(1)+' starts at '+(n?'ten':'nine')+' on '+(j?'Tuesday.':'Monday.');
      case 36:return j?'The stem of sugar cane is used to make sugar.':'Tea leaves are used to make a drink.';
      case 38:return (j?'Ben sweeps once a week.':'Ana washes up three times a week.');
      case 39:return j?'We walked on the hill.':'We swam at the park.';
      case 40:return w+' gives '+c.toLowerCase()+' '+v.length+(v.length===1?' star.':' stars.');
      case 41:return w+' takes the '+a+' to the '+b+'.';
      case 42:return 'We saw the '+a+' on '+(j?'June fifth.':'June third.');
      case 43:return (j?'In the agreed plan, ':'In the draft, ')+v+(n?' writes the title.':' draws the picture.');
      case 44:return n?b+' is another name for '+w+'.':w+' is in the '+a.toLowerCase()+'.';
      case 45:return (n?'An adult':'A student')+' pays '+v.slice(1)+' dollars '+(j?'at night.':'during the day.');
      case 46:return (n?'The extra example is ':'The picture shows ')+(({pear:'a pear',apple:'an apple'})[v]||v)+'.';
      case 47:return n?'This is only a guess. The animal may be '+v+'.':'We can see '+(j?'white fur.':'a long tail.');
      case 48:return n?(j?'Trees grow in the valley.':'Grass covers the ridge.'):j?'A river flows in the valley.':'There is a stream on the ridge.';
      case 51:return j?'She coaches now to teach others.':'During recovery, she walked to rebuild her strength.';
      case 52:return 'Will '+w+' '+a+' or '+b+'?';
      case 53:return j?'A line chart shows change over time.':'A pie chart shows parts of a whole.';
      case 54:return n?(j?'Look for an island on the lake.':'Look for cliffs in the gorge.'):'Look '+a+' for the '+w.toLowerCase()+'.';
      case 55:return j?'Losing habitat is a problem for bees.':'Pollination is a benefit.';
      case 56:return w+(n?' can '+(j?'swim.':'draw.'):' regularly '+a+'.');
      case 57:return n?'The sign is '+(j?'a feather.':'a set of tracks.'):w+' shows '+(j?'an owl.':'a fox.');
      case 58:return nameMessage(a,b,w);
      case 59:return n?(j?'Count the fans.':'Record the running time.'):j?'Listen for noise from the fans.':'Look at the training record.';
      case 60:return 'In '+w+' they '+({walk:'walked',bike:'cycled',bus:'took the bus',train:'took the train'})[v]+(n?' on trips.':' to school.');
      case 61:return c+' chose '+v+' for '+w.toLowerCase()+'.';
      case 62:return n?'The topic is '+b+'.':j?'Visitors can use a model.':'There is a coin in the display case.';
      case 63:return j?'The canopy can offer shade.':'The ramp can improve access.';
      case 64:return j?'The player serves on a court.':'The swimmer is in a pool.';
      case 65:return 'On '+(j?'Sunday':'Saturday')+(n?', '+v+' people came.':', there were '+v+' visits.');
      case 66:return n?w+"'s class has "+v+' pupils.':w+' is '+v+' years old.';
      case 67:return j?'Ana reads at seven in the evening.':'Sam runs at six in the evening.';
      case 68:return j?'My partner says Mo likes chess.':'I like dancing.';
      case 69:return w+(n?' counts as one pupil.':j?' has one entry.':' has two entries.');
      case 70:return n?'We would like a '+v+'.':'We have a '+v+' now.';
      case 71:return n?v+' plays with '+w+'.':w+' plays '+v+'.';
      case 72:return n?(j?'I joined the drama club.':'I did not join the art club.'):w+' has seven points.';
      case 73:return n?(j?'The choices are yes and no.':'Yes is the only choice.'):j?'Do you use it?':'Do you love it?';
      case 74:return j?(n?'Two diners ordered food.':'They chose five dishes.'):n?'Mia is one diner.':'Mia chose three dishes.';
      case 76:return n?w+' chose '+(j?'three activities.':'one activity.'):w+' spends '+v+' hours a week.';
      case 77:return n?'The advice is to '+(j?'keep it up.':'start.'):w+' covers scores from '+a+'.';
    }
    return fallback;
  };
  const nameMessage=(a,b,w)=>a+' gets '+b+' on the '+w.toLowerCase()+'.';
  const processWords={
    1:['The tin is an old container.','The base supports the tin.','The tin now holds pencils.'],
    2:['This tool is a rake.','Pull it towards you.','Use a rake to gather leaves.'],
    3:['Use a pen to make marks.','Use scissors to cut paper.','A case holds the tools.'],
    4:['A dialogue has two speakers here.','The notice says the library closes at four.','The story begins with once upon a time.'],
    5:['A telescope helps us see faraway objects.','The rover moves on the surface.','The station works in orbit.'],
    6:['Rain gets into the bag.','The cover goes over the bag.','The books stay dry.'],
    7:['The roots are underground.','Water enters the roots.','The roots take in water.'],
    9:['I tested voice input.','I worry about mistakes.','I hope it improves.'],
    10:['They sold old books.','They raised eighty dollars.','They plan to buy trees.'],
    11:['It got smaller.','It saves notes now.','It may speak in the future.'],
    12:['The water comes from the river.','The channel divides the flow.','The water reaches the fields.'],
    24:['The wool comes from sheep.','Wool is a fibre.','The scarf is made of wool.'],
    27:['Spring brings warmer days.','The farmers sow seeds.','New shoots grow.'],
    37:['The chain begins with sunlight.','The panel makes electricity.','The lamp uses electricity.'],
    50:['The water comes from a spring.','A blocked canal can slow the flow.','The water is for the crops.']
  };



  // The English lines and their target evidence are preserved from the
  // original R865 and R868 teaching examples. No graded answer is consulted.
  const lessons=[
    [1,"english.report-an-upcycled-objects-original-materials-parts-and-use","用英语说明旧物作品的材料、部件和用途",["F2","旧罐做成的作品有什么用？/Old item/New use","Tin/Base/Pen cup","Old container/Bottom support/Holds pencils","The tin now holds pencils.","The pencils form the base.","材料、部件和用途在图上依次标出。"],"译林版小学英语（2024年审定） · 六年级上册（资料 6 年级） 印刷第 82–83 页 "],
    [2,"english.match-an-english-farm-method-to-its-specific-purpose","从英语农场说明中匹配工具、方法与用途",["F2","这把农具最后起什么作用？/Tool/Goal","Rake/Pull/Gather","A hand tool/Move it toward you/Bring leaves together","Use a rake to gather leaves.","Use leaves to make a rake.","动作 pull 和最终目的 gather 属于不同环节。"],"人教版 PEP（三年级起点·新教材） · 四年级下册（资料 4 年级） 印刷第 82 页 "],
    [3,"english.classroom-item-description-kinds-and-useful-action","根据任务区分书写、裁剪和收纳用具的英文称呼",["F1","找能裁纸的工具/Write/Store","Pen/Scissors/Case","Make marks/Cut paper/Hold tools","Use scissors to cut paper.","Use a pen to cut paper.","按用途选名称，别用能写字的笔代替剪刀。"],"译林版小学英语（2024年审定） · 三年级下册（资料 3 年级） 印刷第 40 页 "],
    [4,"english.distinguish-dialogue-story-and-notice-purpose","从开头格式和语言辨认对话、故事和告示的用途",["F1","哪一类会公布闭馆时间？/Talk/Tale","Dialogue/Notice/Story","Two speakers/Library closed at four/Once upon a time","A notice gives the closing time.","All stories are notices.","结合开头样式与内容确定用途。"],"人教版 PEP（三年级起点·新教材） · 四年级下册（资料 4 年级） 学生用书印刷第11页，平台第16图"],
    [5,"english.choose-a-space-tool-for-a-question-in-english","从英文科普卡按任务选用望远镜、探测车或空间站",["F1","选能在地表移动的设备/Observe/Stay","Telescope/Rover/Station","See far objects/Move on the surface/Work in orbit","Use a rover on the surface.","Use a telescope to drive around.","任务是移动探查。望远镜用于观测，空间站用于在轨工作。"],"人教版 PEP（三年级起点·新教材） · 六年级上册（资料 6 年级） 印刷第 83 页 "],
    [6,"english.invention-explanation-problem-part-and-function","从英语发明说明里连起原有问题、部件和作用",["F1","哪个部件解决了原问题？/Problem/Benefit","Wet bag/Cover/Dry books","Rain gets in/A sheet over the bag/Books stay dry","A cover protects the books.","The wet bag is the cover.","中间是解决问题的部件，末端是效果。"],"外研版小学英语（三年级起点·新教材） · 六年级上册（资料 6 年级） Unit 4 We can do it! "],
    [7,"english.explain-a-plant-function-from-an-observed-example","用英语把植物结构、观察结果和具体作用连起来",["F2","根的作用有哪些观察支持？/Part/Role","Roots/Water in/Uptake","Underground part/Water enters/Take in water","Roots take in water here.","Leaves are the part shown here.","图中对象是根，水进入的观察支持吸收作用。"],"冀教版初中英语（2024年审定） · 七年级下册（资料 7 年级） 印刷第 100 页 "],
    [8,"english.fltrp-wusi-seven-upper-distinct-shared-dwelling","在英文土楼介绍中区分公共空间与不同楼层的用途",["T01","这座土楼共用空间的用途/Level/Use","Hall/ground/gather","Bedroom/upper/sleep","People meet in this hall.","The hall is for sleeping.","按题图报告这座建筑的用途，不能推及每座土楼。"],"外研版初中英语（五四学制·新教材） · 七年级上册（资料 7 年级） 印刷第69页（国家平台第74图）"],
    [9,"english.fltrp-wusi-eight-upper-distinct-product-status","区分英语科技博客中作者试过、担心和期待的功能",["F2","未来期待哪一项？/Tried/Hope","Voice input/Errors/Better text","I tested it/I worry about mistakes/I hope it improves","Better text is a hope.","Perfect text is already here.","试过、担心和期待分别有自己的动词标志。"],"外研版初中英语（五四学制·新教材） · 八年级上册（资料 8 年级） 印刷第53页（国家平台第59图）"],
    [10,"english.sh8-help-report-fundraising-method-recorded-total-and-planned-use-as-separate-fields","按英语访谈区分义卖做法、已筹金额和拟使用途",["F2","义卖款打算做什么？/How/Plan","Book sale/$80/New trees","Sold old books/Amount raised/Plan to buy trees","They plan to buy trees.","The trees earned eighty dollars.","已筹金额和计划用途必须分开，计划仍要用 plan。"],"沪教版初中英语（2022课标修订） · 八年级下册（资料 8 年级） 印刷第8页（国家平台第15图）"],
    [11,"english.she-eight-lower-distinct-display-board","给英语发明展板区分过去变化、当前用途与未来构想",["F1","现在已经能做什么？/Past/Future","Got smaller/Save notes/May speak","Size changed/Works today/Still an idea","It saves notes now.","It already speaks.","时间词 now 与 may 标明功能是否已实现。"],"沪教版初中英语（五四学制·新教材） · 八年级下册（资料 8 年级） 印刷第33页（国家平台第40图）"],
    [12,"english.explain-water-control-through-a-process-chain","用英语沿分水路径解释水利设施的作用",["F1","分水路径的中间环节/Source/Goal","River/Channel/Fields","Water arrives/Divides the flow/Water for crops","The channel directs water.","The fields supply the river.","按水流箭头看中间通道如何把来水引向田地。"],"外研版初中英语（五四学制·新教材） · 九年级全一册（资料 9 年级） 印刷第 56 页 "],
    [13,"english.jieli4-review2-choose-a-home-caption-supported-by-the-action-drawn","以虚拟图卡写居家活动图注，只报告图里有证据的事",["T10","Photo B · 可见动作/Action/Room","Photo A/reads/study","Photo B/cooks/kitchen","Jo is cooking.","Jo loves cooking.","正在做饭是可见动作，“喜欢”还需本人说明。"],"接力版小学英语（2022课标修订） · 四年级下册（资料 4 年级） 印刷第60页（国家平台第69图）"],
    [14,"english.organize-learned-english-phrases-in-a-labelled-chart","用有类别和层次的图表整理学过的英语表达",["T01","Greeting 下的正式表达/Informal/Formal","Greeting/Hi/Good day","Thanks/Ta/Thank you","Good day is a greeting.","Thank you is a greeting.","先选问候类别，再从正式一栏取表达。"],"人教版 PEP（三年级起点·新教材） · 五年级上册（资料 5 年级） 印刷第 34 页 "],
    [15,"english.beijing-six-upper-distinguish-a-family-plan-from-an-alarm","分清英语消防图文中的日常准备和安全地点求助",["T10","图卡中哪一项属于求助？/Action/When","Plan/check exits/daily","Help/call for help/once safe","The help card says to call.","Check exits on the help card.","这里只核对英文卡片分类，求助栏和日常准备栏用途不同。"],"北京版小学英语（平台教材） · 六年级上册（资料 6 年级） 印刷第 22 页（国家平台第 29 图）"],
    [16,"english.shanghai-wusi-nine-upper-distinct-booklet","按英文民俗电子册的栏目筛选图文材料",["T11","Crafts 栏目的配图/Text/Photo","Food/recipe/soup","Crafts/weaving/basket","A basket illustrates weaving.","Soup illustrates weaving.","先看电子册栏目再选图，篮子和编织属于同栏。"],"沪教版初中英语（五四学制·新教材） · 九年级上册（资料 9 年级） 印刷第65页（国家平台第72图）"],
    [17,"english.colour-key-read-map-symbol","用英文图例理解题设中颜色符号的作用",["T00","图例 · 蓝色的意义/Means/Example","Blue/water/lake","Green/trees/park","Blue stands for water here.","Blue always means a park.","本图蓝色表示水域，要按给出的图例解释。"],"译林版小学英语（2024年审定） · 三年级下册（资料 3 年级） 印刷第 74 页 "],
    [18,"english.keep-usual-clothing-and-todays-outfit-in-separate-captions","给日常穿着和当天照片分别配英文说明",["T01","今天照片里的上衣/Usually/Today","Top/T-shirt/shirt","Shoes/white/brown","He has a shirt on today.","He usually wears a shirt.","Today 对应眼前照片，不能把今天的穿着换成日常习惯。"],"外研版初中英语（五四学制·新教材） · 六年级下册（资料 6 年级） 印刷第 2 页（国家平台第 7 图，本册原图）"],
    [19,"english.bj-three-lower-report-one-day-from-an-english-weather-week","按城市和星期从英文周表选出当天的播报句",["T10","York · Monday/Mon/Tue","Bath/sunny/foggy","York/wet/dry","York will be wet on Monday.","York will be dry on Monday.","先定城市，再落在星期一这一列。"],"北京版小学英语（2022课标） · 三年级下册（资料 3 年级） 印刷第 19 页（国家平台第 26 图）"],
    [20,"english.pep-three-lower-distinct-meal-plan","在英文一日餐盘计划中把餐次、物品和介绍句对齐",["T01","Lunch · 饮品/Food/Drink","Lunch/rice/milk","Dinner/noodles/water","I have milk for lunch.","I have water for lunch.","同一餐次一行，milk 才是午餐的饮品。"],"人教版 PEP（三年级起点·新教材） · 三年级下册（资料 3 年级） 印刷第47页（国家平台第52图）"],
    [21,"english.read-a-parallel-daily-schedule-by-person-and-period","在双人英语作息表中分别对准人物和晨晚时段",["T11","Jo · 晚间安排/Morning/Evening","Sam/run/draw","Jo/sing/read","Jo reads in the evening.","Sam reads in the morning.","人物和时段都对齐，交点才是 read。"],"外研版小学英语（三年级起点·新教材） · 三年级下册（资料 3 年级） Unit 5 What time is it? "],
    [22,"english.pep-four-upper-original-survey-cell","把英语家庭活动调查的勾记在正确一格",["T01","母亲是否读书？/Run/Read","Mum/—/✓","Dad/✓/—","Mum reads.","Dad reads.","勾在 Mum 行、Read 列。短横在这张表代表未选。"],"人教版 PEP（三年级起点·新教材） · 四年级上册（资料 4 年级） 印刷第10页（PDF 第15页）"],
    [23,"english.picture-caption-matching","用图注里的动作和对象核对图文",["T11","图 B · 动作的对象/Action/Object","A/wash/car","B/water/flowers","She waters flowers.","She washes flowers.","图 B 的 water 在动作列中作动词，和 flowers 配对。"],"外研版小学英语（三年级起点·新教材） · 四年级上册（资料 4 年级） Unit 3 What’s the weather like? "],
    [24,"english.trace-an-english-clothing-material-to-its-origin","根据英语材料图解说明衣物原料来自哪里",["F0","围巾原料的来源/Source/Wear","Sheep/Wool/Scarf","Animal source/Fibre/Finished item","The wool comes from sheep.","The wool comes from a scarf.","逆着加工顺序从围巾追到羊毛和来源动物。"],"外研版小学英语（三年级起点·新教材） · 四年级下册（资料 4 年级） 印刷第 73 页（国家平台第 78 图）"],
    [25,"english.beijing-five-lower-cross-a-seller-column-with-the-right-stall-label","按摊主列和项目行找准英语集市表里的一格",["T01","大集 · Ana 的价格/Ali/Ana","Price/$2/$3","Item/cups/toys","Ana charges three dollars.","Ali charges three dollars.","这次人物在列头。先锁定 Ana，再和 Price 行相交。"],"北京版小学英语（平台教材） · 五年级下册（资料 5 年级） 印刷第 57 页（国家平台第 63 图）"],
    [26,"english.beijing-five-lower-pair-seed-travel-with-the-reason-it-works","把英语种子旅行图中的传播方式和原因对上",["T10","哪种结构帮助随风传播？/Feature/Travel","A/hooks/animals","B/wings/wind","Wings help seed B travel.","Hooks carry B in the wind.","B 的 wings 和 wind 在同一行，钩刺是另一例。"],"北京版小学英语（平台教材） · 五年级下册（资料 5 年级） 印刷第 23 页（国家平台第 29 图）"],
    [27,"english.beijing-five-upper-cycle-of-four-season-openings","沿英语节气图的箭头读四季开始和农事线索",["F1","沿图查开春后的农事/Season/Benefit","Spring/Sow/Grow","Warmer days/Plant seeds/New shoots","Sowing follows spring here.","Sowing comes after growth.","按题图从季节到农事再到生长结果，范围只限这幅图。"],"北京版小学英语（平台教材） · 五年级上册（资料 5 年级） 印刷第 25 页（国家平台第 32 图）"],
    [28,"english.beijing-five-upper-separate-a-map-clue-from-its-location","分辨英语地图对话中的所在洲和轮廓联想",["T00","地图上的大洲标注/Label/Looks like","Site A/Asia/a leaf","Site B/Africa/a fan","Site A is marked in Asia.","Site A is on Leaf Island.","Looks like 记录形状联想，Label 才给地理标注。"],"北京版小学英语（平台教材） · 五年级上册（资料 5 年级） 印刷第 64 页（国家平台第 71 图）"],
    [29,"english.jieli5a-food-enter-both-items-from-one-lunch-answer-in-the-right-row","把一位同学所选的两项午餐写进同一人一行",["T11","Ali 的两项午餐/Main/Side","Jo/soup/apple","Ali/rice/peas","Ali chose rice and peas.","Ali chose rice and an apple.","从 Ali 行连续读两格，别把 Jo 的配菜换进去。"],"接力版小学英语（2022课标修订） · 五年级上册（资料 5 年级） 印刷第35页（国家平台第44图）"],
    [30,"english.jieli5a-fruit-label-family-preferences-with-a-picture-key","按家庭成员与图例写喜好，保留亲属说话视角",["T01","我姐姐喜欢什么？/Tea/Milk","My sister/—/✓","My uncle/✓/—","My sister likes milk.","My uncle likes milk.","保留说话人的 my，按勾号确定饮品。"],"接力版小学英语（2022课标修订） · 五年级上册（资料 5 年级） 印刷第5页（国家平台第14图）"],
    [31,"english.jieli5a-rev-check-a-club-members-name-day-and-choice-in-the-same-survey-row","按报名者核对同一行的社团名和星期",["T01","Lea 报名的星期/Club/Day","Lea/art/Fri","Leo/music/Mon","Lea does art on Friday.","Lea does music on Monday.","姓名只有末字母不同。锁定 Lea 后再横读。"],"接力版小学英语（2022课标修订） · 五年级上册（资料 5 年级） 印刷第30页（国家平台第39图）"],
    [32,"english.jieli5b-facility-check-the-label-and-the-map-legend-before-answering-yes","根据图例与门牌共同核实学校是否有该设施",["T11","L 代表图书馆 · 门牌位置/Sign/Door","Gym/G/1","Library/L/3","The library is at Door 3.","The gym is at Door 3.","用 L 的图例确认设施，再同一行找门牌号。"],"接力版小学英语（三年级起点·2018年第一版） · 五年级下册（资料 5 年级） 印刷第22页（国家平台第28图）"],
    [33,"english.jieli5b-hobby-correct-a-survey-cell-by-reading-the-name-row-and-hobby-column","按姓名行和兴趣列核对调查表的勾选",["T10","Kim 勾选了画画吗？/Art/Chess","Bo/—/✓","Kim/✓/—","Kim chose art.","Bo chose art.","交点的勾属于 Kim，不属于上一行的 Bo。"],"接力版小学英语（三年级起点·2018年第一版） · 五年级下册（资料 5 年级） 印刷第9页（国家平台第15图）"],
    [34,"english.pep-five-upper-original-forecast-cell","按城市与日期交叉查找预报",["T01","Bath · 五月二日/May 1/May 2","Bath/dry/rain","Leeds/rain/wind","Rain in Bath on May 2.","Wind in Bath on May 2.","同一天先核对城市，不能横跨到 Leeds。"],"人教版 PEP（三年级起点·新教材） · 五年级上册（资料 5 年级） 印刷第68页（PDF 第73页）"],
    [35,"english.read-a-weekday-and-time-slot","按星期和时刻交叉查找英语课表",["T11","Tuesday · 十点/9 am/10 am","Mon/music/art","Tue/maths/English","English starts at ten on Tuesday.","English starts at nine on Tuesday.","时间在列头，Tuesday 是行名。"],"北师大版小学英语（平台教材） · 五年级下册（资料 5 年级） 印刷第 8 页（国家平台第 9 图，本册原图）"],
    [36,"english.tell-which-part-of-a-plant-an-english-food-text-uses","按英语图文辨别食用或加工用到的植物部位",["T10","制糖所用部位/Part/Use","Tea/leaf/drink","Cane/stem/sugar","The stem is used for sugar.","The tea leaf is used for sugar.","从用途找到 Cane 行，再向左追到部位。"],"人教版 PEP（三年级起点·新教材） · 五年级上册（资料 5 年级） 印刷第 82 页 "],
    [37,"english.beijing-six-lower-follow-the-energy-source-in-a-picture-chain","读英语能量图示时从用具追到图中标明的来源",["F0","图中灯的能源起点/Source/Device","Sun/Panel/Lamp","Light energy/Makes electricity/Uses electricity","The chain begins with sunlight.","The chain begins with the lamp.","用具在末端，沿图反查源头才是太阳光。"],"北京版小学英语（平台教材） · 六年级下册（资料 6 年级） 印刷第 25 页（国家平台第 29 图）"],
    [38,"english.chores-frequency-key","按图例写出做家务的频率",["T01","图例 · 每星每周一次/Who/Stars","Wash up/Ana/★★★","Sweep/Ben/★","Ana washes up three times a week.","Ana washes up three times a day.","数三颗星并保留图例的每周单位。"],"重庆大学版小学英语（平台教材） · 六年级上册（资料 6 年级） 印刷第 4 页（国家平台第 10 图，本册原图）"],
    [39,"english.fj6b-bye-p67","根据班级出游回忆检查照片说明",["T11","出游照 B · 做了什么？/Where/What","A/park/swim","B/hill/walk","We walked on the hill.","We swam on the hill.","B 行的地点和动作要成对读出。"],"闽教版小学英语（三年级起点·陈维振主编） · 六年级下册（资料 6 年级） 印刷第 67 页（PDF 文件第 38 页，右页）"],
    [40,"english.fltrp-wusi-six-lower-distinct-rating-grid","对照英文星级表判断同一运动的不同评价",["T10","哪位给足球评了三星？/Football/Tennis","Jay/★★/★★★","Kit/★★★/★","Kit rates football higher.","Jay rates football higher.","同一运动沿一列比较，不能混用网球评分。"],"外研版初中英语（五四学制·新教材） · 六年级下册（资料 6 年级） 印刷第32页（国家平台第38图）"],
    [41,"english.jieli6b-plan-p23","把调查表一行转述为完整行程",["T11","Lin 的目的地/How/Where","May/bus/park","Lin/train/lake","Lin takes the train to the lake.","Lin takes the bus to the lake.","同一行把人名、交通方式和终点连成行程。"],"接力版小学英语（三年级起点·刘文渊主编） · 六年级下册（资料 6 年级） 印刷第 23 页（PDF 文件第 29 页）"],
    [42,"english.pep-six-upper-original-scrapbook-dates","让剪贴簿的图注与游览日期相符",["T01","照片 A · 拍摄日期/Site/Date","A/fort/June 3","B/lake/June 5","We saw the fort on June 3.","We saw the fort on June 5.","用照片编号定位，日期要和对应地点配对。"],"人教版 PEP（三年级起点·新教材） · 六年级上册（资料 6 年级） 印刷第11页（PDF 第16页）"],
    [43,"english.yilin-6u-poster-team","根据海报草图和对话核实图文分工",["T11","海报 · 谁负责标题文字？/Picture/Title","Draft/Bo/Jo","Agreed/Jo/Bo","Bo writes the agreed title.","Jo writes the agreed title.","先分清草图和确认分工，再找到标题栏。"],"译林版小学英语（2024年审定） · 六年级上册（资料 6 年级） 印刷第73页（国家平台图74）"],
    [44,"english.atlas-index-english-place-scope-and-aliases","用层级与别名核对英文地图索引",["T01","City A 的别名/Area/Alias","City A/East/Bay Town","City B/West/Hill City","Bay Town is another name for A.","East is another name for A.","Area 是上位区域，Alias 才是同一地点的别称。"],"译林版初中英语（新教材） · 七年级下册（资料 7 年级） 附录 "],
    [45,"english.performance-advert-price","按场次和观众身份读取演出票价",["T10","晚场 · 学生票/Student/Adult","Day/$3/$6","Night/$5/$9","A student pays five at night.","A student pays nine at night.","先辨别场次，再看观众身份。九元对应成人。"],"教科版初中英语（五四学制，平台教材） · 七年级上册（资料 7 年级） 印刷第 5 页（国家平台第 10 图，本册原图）"],
    [46,"english.read-an-english-food-text-by-keeping-a-diagram-example-and-its-group-apart","按英文图例分清类名、例项与图外项目",["T00","图例里属于 Fruit 的例子/Shown/Outside","Fruit/pear/apple","Drink/water/milk","Pear is shown under Fruit.","Apple is pictured here.","同一类里的词也要区分图中例项和图外补充。"],"人教版初中英语（新教材） · 七年级下册（资料 7 年级） 印刷第 68 页（国家平台第 77 图）"],
    [47,"english.she54-seven-lower-distinct-visible-wildlife","用英文动物照片说明区分看得见的特征和猜测",["T10","图 B · 有把握的特征/Visible/Guess","A/long tail/afraid","B/white fur/cold","The animal has white fur.","The animal must be cold.","颜色可见，是否冷是推测。"],"沪教版初中英语（五四学制·新教材） · 七年级下册（资料 7 年级） 印刷第66页（PDF 第73页）"],
    [48,"english.yilin-seven-lower-distinct-landscape-chart","按英文景观导图区分水流信息与植被特征",["T11","Valley · 植被/Water/Plants","Ridge/stream/grass","Valley/river/trees","Trees grow in the valley.","Grass covers the valley.","先对地貌分区，再查 Plants 一列。"],"译林版初中英语（新教材） · 七年级下册（资料 7 年级） 印刷第71页（国家平台第72图）"],
    [49,"english.yilin-seven-upper-distinct-clothing-grid","从英文服饰搭配表提取同一件衣物的颜色和特点",["T01","红外套的特点/Colour/Feature","Coat/red/warm","Shirt/blue/light","The red coat is warm.","The red coat is light.","颜色和特点来自同一件衣服。"],"译林版初中英语（新教材） · 七年级上册（资料 7 年级） 印刷第77页（国家平台第78图）"],
    [50,"english.explain-a-local-water-system-with-flow-and-limits","用英语图解地方输水系统的路径、作用与限制",["F1","水走哪段通道？/Source/Field","Spring/Canal/Crop","Water starts/Flow slows if blocked/Water for crops","The canal carries spring water.","Water starts at the crop.","供水图从泉眼到田地，通道堵塞会影响这张图中的输送。"],"冀教版初中英语（2024年审定） · 八年级下册（资料 8 年级） 印刷第 110 页 "],
    [51,"english.fltrp-eight-upper-distinct-recovery-columns","按英语人物图表区分恢复过程与如今的活动",["T10","现在日常做什么？/Activity/Aim","Recovery/walk/rebuild","Now/coach/teach","She coaches now.","She is still only learning to walk.","恢复过程和当前活动位于不同时段。"],"外研版初中英语（新教材） · 八年级上册（资料 8 年级） 印刷第94页（国家平台第99图）"],
    [52,"english.fltrp-wusi-eight-upper-distinct-precise-options","依据英文图表说明补全成对的选择问句",["T11","Jo 的另一个备选项/Option A/Option B","Ben/swim/skate","Jo/read/draw","Will Jo read or draw?","Will Jo read or skate?","同一行两个可选项用 or 相连，别借用另一人的选项。"],"外研版初中英语（五四学制·新教材） · 八年级上册（资料 8 年级） 印刷第42页（国家平台第48图）"],
    [53,"english.match-an-english-chart-type-to-its-communicative-purpose","按英文图表名称和信息任务选用图表",["T10","呈现变化趋势用哪种图？/Chart/Purpose","Shares/pie/parts","Trend/line/change","Use a line chart for a trend.","Use a pie chart for this trend.","本表把随时间变化分给折线图，把组成分给饼图。"],"冀教版初中英语（2024年审定） · 八年级下册（资料 8 年级） 印刷第 67 页 "],
    [54,"english.nature-visitor-description-match-feature-and-evidence","用地图及说明卡写有依据的英语景观导览",["T00","沿哪一侧看峡谷？/Side/Feature","Gorge/east/cliffs","Lake/west/island","Look east for the gorge.","The gorge lies west of us.","按当前图上的 east 说明方向，悬崖描述景观。"],"人教版初中英语（新教材） · 八年级下册（资料 8 年级） 印刷第40页"],
    [55,"english.pep-eight-upper-distinct-bee-map-branches","从英文蜜蜂导图中分开生物作用与面临的问题",["T11","蜜蜂面临哪类问题？/Category/Example","Role/benefit/pollination","Risk/problem/less habitat","Loss of habitat is a risk.","Pollination is the listed risk.","作用和问题分支不同。传粉归入作用。"],"人教版初中英语（新教材） · 八年级上册（资料 8 年级） 印刷第37页（PDF 第46页）"],
    [56,"english.pep-eight-upper-distinct-partners-habit-strength","在英文同伴比较图中分清日常习惯和能力长处",["T10","Jo 的日常习惯/Habit/Skill","Kim/runs/draws","Jo/reads/swims","Jo regularly reads.","Jo regularly swims.","Skill 只表明会做，Habit 才说明经常做。"],"人教版初中英语（新教材） · 八年级上册（资料 8 年级） 印刷第24页（PDF 第33页）"],
    [57,"english.sh8-wildlife-use-a-confirmed-image-key-before-reusing-an-animal-caption","依据图签确认证据来自哪一个动物图例",["T10","图签 B · 证据来自哪幅图？/Animal/Sign","A/fox/tracks","B/owl/feather","B shows the owl example.","A shows the owl example.","图签与对象同一行。再检查它的说明是否也一致。"],"沪教版初中英语（2022课标修订） · 八年级下册（资料 8 年级） 印刷第68页（国家平台第75图）"],
    [58,"english.she54-eight-upper-distinct-service-map","用英文信息图配对数字设备、使用者与收到的信息",["T11","手表使用者收到什么？/User/Message","Phone/Ben/a text","Watch/Ana/a time alert","Ana gets a time alert.","Ben gets the watch alert.","按设备同一行读出使用者和收到的信息。"],"沪教版初中英语（五四学制·新教材） · 八年级上册（资料 8 年级） 印刷第27页（PDF 第34页）"],
    [59,"english.sports-preview-boundary","从运动主题的图文线索提出可验证的预测",["T01","题图 · 要检验哪项预测？/Clue/Test","Race/training/time","Fans/noise/count","Will the runner finish sooner?","Will the runner become famous?","可以比较跑步时间来检验速度预测，图里没有名气指标。"],"北师大版初中英语（平台教材） · 八年级上册（资料 8 年级） 印刷第 4 页（国家平台第 10 图，本册原图）"],
    [60,"english.yilin-eight-lower-practice-route-axis","按英语出行表的目的和年代配对交通方式",["T10","较晚时期 · 上学方式/School/Trips","1970/walk/bus","2020/bike/train","In 2020 they cycled to school.","In 2020 they took a train to school.","信息来自题设行程。年份相同还要选 School 列。"],"译林版初中英语（新教材） · 八年级下册（资料 8 年级） 印刷第7页（国家平台第8图）"],
    [61,"english.bnu-nine-upper-index-a-festival-plan-by-class-and-event","从英文艺术节听记表的班级列和活动行定位片名与题材",["T01","戏剧行 · 乙班的片名/Class A/Class B","Drama/The Gate/The Key","Nature/Wild Isles/Rain","Class B chose The Key for drama.","Class B chose Rain for drama.","乙班是一列，戏剧是一行。两者交点才是所需片名。"],"北师大版英语（平台教材） · 九年级上册（资料 9 年级） 印刷第 96 页（国家平台第 103 图）"],
    [62,"english.fltrp-nine-upper-distinct-heritage-branches","按英语图解区分历史展示方式与各自实例",["T10","展览的互动形式用什么？/Example/Topic","Case/coin/trade","Hands-on/model/homes","Visitors can use a model.","The coin is the hands-on example.","陈列柜和动手区给了不同例项，不能只看历史主题。"],"外研版初中英语（新教材） · 九年级上册（资料 9 年级） 印刷第46页（国家平台第52图）"],
    [63,"english.shanghai-wusi-nine-upper-distinct-buildings","从英文建筑照片说明推断建筑能满足的需要",["T11","哪项需要与遮阳顶相配？/Feature/Need","Entry/ramp/access","Yard/canopy/shade","The canopy can offer shade.","The canopy provides a ramp.","结构和可能用途要对应。图示支持 can 这样的有限推断。"],"沪教版初中英语（五四学制·新教材） · 九年级上册（资料 9 年级） 印刷第66页（国家平台第73图）"],
    [64,"english.she54-nine-lower-sport-scene","结合英文照片说明中的场地与动作辨认运动",["T11","球场照片 B · 动作/Place/Action","A/pool/swim","B/court/serve","The player serves on a court.","The player swims on a court.","场地和动作相互印证，不能把泳池里的动作带到球场。"],"沪教版初中英语（五四学制·2013年审定） · 九年级下册（资料 9 年级） 印刷第66页（PDF 第76页）"],
    [65,"english.jieli5a-weekend-aggregate-a-survey-without-losing-two-entries-for-one-person","按周末调查表分别汇总活动次数和参与人数",["T11","周日活动 · 实际参与人数/Visits/People","Sat/6/4","Sun/8/5","Five people came on Sunday.","Eight people came on Sunday.","一个人可以来多次。八次来访对应五人。"],"接力版小学英语（2022课标修订） · 五年级上册（资料 5 年级） 印刷第17页（国家平台第26图）"],
    [66,"english.jieli4-numbers-keep-ages-and-tally-counts-in-their-own-survey-columns","从年龄调查中对准人名并区分年龄和人数",["T10","Tom 的年龄/Age/Class size","May/9/28","Tom/10/29","Tom is ten years old.","Tom is twenty-nine.","姓名行和 Age 相交处为年龄，29 是班级人数。"],"接力版小学英语（2022课标修订） · 四年级下册（资料 4 年级） 印刷第15页（国家平台第24图）"],
    [67,"english.jieli5a-time-move-a-person-action-and-clock-time-from-interview-to-report","从作息调查表把人名、动作和时间一起转成报道",["T11","Ana 晚上的活动/Time/Action","Sam/6 pm/runs","Ana/7 pm/reads","Ana reads at seven.","Ana runs at seven.","同一行保留姓名、时间和动作。"],"接力版小学英语（2022课标修订） · 五年级上册（资料 5 年级） 印刷第22页（国家平台第31图）"],
    [68,"english.jieli5b-hobby-mark-which-information-is-first-hand-and-which-a-friend-reports","给兴趣调查标明信息来自本人还是同伴",["T00","哪条爱好是自述？/Interest/Source","I/dance/myself","Mo/chess/partner","I like dancing.","I like chess.","按来源分开自己的陈述和同伴提供的信息。"],"接力版小学英语（三年级起点·2018年第一版） · 五年级下册（资料 5 年级） 印刷第6页（国家平台第12图）"],
    [69,"english.jieli5b-weekend-count-survey-participants-once-when-an-activity-is-reported-twice","同一同学活动被重复记录时只按一位来计",["T01","Bo 的两条记录算几人？/Entries/Pupils","Bo/2/1","Jay/1/1","Bo counts as one pupil.","Bo counts as two pupils.","同一个人重复记录只增加条数，按人名去重后为一人。"],"接力版小学英语（三年级起点·2018年第一版） · 五年级下册（资料 5 年级） 印刷第45页（国家平台第51图）"],
    [70,"english.she54-six-lower-distinct-survey-layers","区分英文问卷中的社区现状和理想条件",["T01","理想社区希望有什么？/Now/Wish","Sport/gym/pool","Study/room/library","We would like a pool.","We have a pool now.","愿望用 would like，当前设施来自 Now 列。"],"沪教版初中英语（五四学制·新教材） · 六年级下册（资料 6 年级） 印刷第59页（PDF 第66页）"],
    [71,"english.she54-six-upper-distinct-sports-survey-companion","用英语追问运动伙伴并把答案记进调查表",["T11","Who plays with Lea？/Sport/Partner","Kai/golf/Tim","Lea/tennis/Fay","Fay plays with Lea.","Tim plays with Lea.","追问 who，答案应写入对应人的同伴格。"],"沪教版初中英语（五四学制·新教材） · 六年级上册（资料 6 年级） 印刷第63页（PDF 第72页）"],
    [72,"english.use-club-survey-score-with-ties-and-choice","用英语社团问卷解释得分、并列和实际选择",["T11","两项同分后实际选哪个？/Points/Joined","Art/7/no","Drama/7/yes","Drama was the final choice.","Both clubs were joined.","并列分数只说明得分一样，实际参加看 Joined。"],"冀教版初中英语（2024年审定） · 七年级下册（资料 7 年级） 印刷第 34 页 "],
    [73,"english.design-a-neutral-english-questionnaire-with-a-clear-time-window","写中性且可统计的英语调查问句",["T11","哪种问法可中立计数？/Question/Choices","A/Love it?/yes only","B/Use it?/yes or no","Do you use it?","You love it, right?","询问是否使用并提供对称选项，避免暗示应该喜欢。"],"外研版初中英语（五四学制·新教材） · 八年级上册（资料 8 年级） 印刷第 46 页 "],
    [74,"english.kepu8-money-count-diners-by-method-without-counting-dishes","按英语表格的人名行计数，不把多道菜当多位用餐者",["T11","同桌两位一共多少人？/Dishes/Diners","Mia/3/1","Both/5/2","Two diners chose five dishes.","Five diners ordered food.","按人名统计用餐人数，再把菜品合计单列。"],"科普版初中英语（2022课标修订） · 八年级下册（资料 8 年级） 印刷第23页（国家平台第32图）"],
    [75,"english.yilin-eight-lower-practice-reading-grid","按英语阅读调查中的对象分清所读内容和阅读目的",["T01","读故事的目的是什么？/Read/Why","Fay/stories/relax","Bo/news/learn","Fay reads stories to relax.","Fay reads news to learn.","保留人名，内容接 read，目的用 to relax。"],"译林版初中英语（新教材） · 八年级下册（资料 8 年级） 印刷第132页（国家平台第133图）"],
    [76,"english.sh9-leisure-read-a-multiple-answer-survey-with-the-correct-time-question-and-denominator","从英语休闲访谈区分多选活动和每周时长再汇报",["T10","Kai 每周活动总时长/Hours/Choices","Ray/4/1","Kai/5/3","Kai spends five hours a week.","Kai spends three hours a week.","三是多选活动数，五才是周时长。"],"沪教版初中英语（2022课标修订） · 九年级上册（资料 9 年级） 印刷第75页（国家平台第82图）"],
    [77,"english.she54-nine-lower-class-score","把英文环保问卷的平均分正确放进反馈区间",["T11","环保问卷 · 4 分与 8 分的平均/Mean/Advice","Band A/0 to 5/start","Band B/6 to 10/keep up","A mean of six fits Band B.","The score is twelve in Band B.","四加八再除以二，平均六分落在第二档。十二只是合计。"],"沪教版初中英语（五四学制·2013年审定） · 九年级下册（资料 9 年级） 印刷第47页（PDF 第57页）"],
    [78,"english.revise-an-english-poster-sentence-and-recheck-the-source","根据反馈改写英文海报句并回查事实",["fact","日期","海报把周五写成了周四","Join us on ~Thursday~.","Friday","Saturday","核对活动表后只替换日期，保留原来的邀请。"],"外研版小学英语（三年级起点·新教材） · 六年级上册（资料 6 年级） Unit 3 Wonderful nature "],
    [79,"english.yilin-seven-lower-distinct-visitor-guide","根据英文读者反馈修改家乡旅行折页",["fact","行程安排","折页说可以乘船，码头却已关闭","You can ~take a boat~ here.","walk by the lake","go sailing","湖畔步行仍可行，关闭码头后不能继续推荐乘船。"],"译林版初中英语（新教材） · 七年级下册（资料 7 年级） 印刷第55页（国家平台第56图）"],
    [80,"english.renai8l-revise-one-criterion-in-a-cultural-food-draft-after-comparing-two-ratings","比较英语习作自评与互评，按一条指出的问题改具体句子",["fact","可见的细节","互评说只写好玩，没写做了什么","At camp, ~it was fun~.","we drew birds","it was very nice","补入一个看得见的活动，比换另一个评价词更具体。"],"科普版初中英语（2022课标修订） · 八年级下册（资料 8 年级） 印刷第86页（国家平台第95图）"],
    [81,"english.sh9-love-revise-a-special-gift-article-by-connecting-its-details-to-personal-meaning","根据英语写后清单补充礼物细节为何有意义",["fact","礼物意义","补出奶奶亲手制作这层意义","The scarf matters ~a lot~.","because Gran made it","very much","because 引出意义来源，very much 只增加程度。"],"沪教版初中英语（2022课标修订） · 九年级上册（资料 9 年级） 印刷第125页（国家平台第132图）"],
    [82,"english.fltrp-wusi-six-lower-distinct-writing-check","应用英文故事互评清单检查时态和顺序词",["fact","过去时","昨天的故事，保留先后顺序","Then we ~go~ home.","went","will go","Then 表示接下来，昨天发生的动作还需用过去式 went。"],"外研版初中英语（五四学制·新教材） · 六年级下册（资料 6 年级） 印刷第90页（国家平台第96图）"],
    [83,"english.she54-six-upper-distinct-reply-boundaries","校对校园英文回帖时给陈述和提问标出正确的开头与结尾",["fact","标点","上一句是陈述，下一句要提问","I like art. ~do you.~","Do you?","do you!","问句开头的 D 要大写，结尾用问号。"],"沪教版初中英语（五四学制·新教材） · 六年级上册（资料 6 年级） 印刷第23页（PDF 第32页）"],
    [84,"english.notice-and-repair-your-own-english-meaning-error","核对自己说写的英语，找出并改正影响意思的一处",["fact","本人核实","原意是妹妹有蓝包，检查代词","My sister loves ~his~ blue bag.","her","my","物主是妹妹，修饰 blue bag 的词应和她相配。"],"冀教版初中英语（2024年审定） · 七年级上册（资料 7 年级） 印刷第 28 页 "],
    [85,"english.sflep-seven-lower-spell-short-comparisons-in-weather-notes","校对英文景区记录里 dry 和 hot 等短形容词的比较形式",["fact","比较级","比较天气，核对 dry 和 hot","It is ~dry and hot~ than here.","drier and hotter","dryer and hot","dry 变 y 为 i 再加 er，hot 双写 t 后加 er。两个词都要用比较级。"],"沪外教版初中英语（平台教材） · 七年级下册（资料 7 年级） 印刷第 28 页（国家平台第 35 图）"],
    [86,"english.kepu8-lower-revise-a-draft-to-show-a-supported-cause","依据英语写作互评意见补出有证据的原因",["fact","证据","路面湿了，记录中写明下过雨","The road was wet ~for a reason~.","because it rained","because it snowed","能核实的是下雨，不能为了加理由就把雨改成雪。"],"科普版初中英语（2022课标修订） · 八年级下册（资料 8 年级） 印刷第 50 页（PDF 文件第 59 页）"],
    [87,"english.revise-a-chain-story-so-the-narrator-and-participants-stay-clear","改英文接龙故事时固定叙述人并核对代词",["fact","叙述者","开头是 Jo 自述，后面保持第一人称","I am Jo. ~She~ found the key.","I","They","叙述者未变，行动者也仍是 Jo，后一句应继续用 I。"],"人教版初中英语（新教材） · 八年级下册（资料 8 年级） 印刷第 50 页（国家平台第 59 图）"],
    [88,"english.revise-a-health-reflection-for-meaning-and-reader-feedback","用衔接与准确的频率改写英语反思并核对反馈",["fact","真实频率","记录只显示周一、周四各一次","I practised ~every day~.","twice this week","once a week","本周两次有记录，不可把这一周的观察扩大到每天。"],"外研版初中英语（五四学制·新教材） · 八年级上册（资料 8 年级） 印刷第 44 页 "],
    [89,"english.revise-application-email-using-feedback-and-format","按反馈修改英语应用邮件并核对主旨与格式",["fact","邮件主题","正文在借书，主题也要反映来意","Subject — ~My holiday~","Borrowing a book","My new shoes","主题行要帮助收件人预测正文内容。"],"人教版初中英语（新教材） · 八年级下册（资料 8 年级） 学生用书印刷第 79 页"],
    [90,"english.sflep-eight-lower-repair-the-exact-boundary-in-a-green-habits-survey","按反馈修订英文环保问卷中重叠或遗漏的边界选项",["fact","不重不漏","问卷面向 6 至 12 岁，避免年龄重叠","A: 6–9. B: ~9–12~.","10–12","11–12","九岁已在 A 栏，B 从十岁起，两个区间才能不重复也不遗漏。"],"沪外教版初中英语（平台教材） · 八年级下册（资料 8 年级） 印刷第 70 页（国家平台第 76 图）"],
    [91,"english.yilin-eight-upper-distinct-schools-comparison","比较英文学校资料时保留各校对应的课程和理由",["fact","学校与课程","甲校教美术，乙校教音乐","A offers art. B offers ~art~.","music","dance","只修订乙校的课程，不能把甲校的信息整行复制。"],"译林版初中英语（新教材） · 八年级上册（资料 8 年级） 印刷第24页（国家平台第25图）"],
    [92,"english.fltrp-wusi-nine-distinct-scope-school","修正英文学校活动概述中被扩大的人数范围和目标",["fact","范围","记录只提到六班的部分同学","~All pupils~ joined the clean-up.","Some pupils in Class 6","Everyone in Class 6","保留班级与部分参与者的范围，不能扩成全班。"],"外研版初中英语（五四学制·新教材） · 九年级全一册（资料 9 年级） 印刷第101页（国家平台第107图）"],
    [93,"english.respond-to-specific-appreciation-and-repair-in-an-english-exchange","在英语对话中致谢、确认反馈并提出必要补救",["fact","回应反馈","感谢后还要说清楚怎样补救","Thanks. ~Goodbye~.","I'll fix the date","Thanks again","说出具体的修订行动才让对方知道问题会怎样处理。"],"冀教版初中英语（2024年审定） · 九年级上册（资料 9 年级） 印刷第 30 页 "],
    [94,"english.sh9-better-me-revise-the-one-email-part-flagged-by-the-advice-checklist","根据英语回信自查项只修订待完善的部分",["fact","末尾缺项","开头和内容已好，结尾缺落款","Best wishes, ~...~","Jo","Dear Jo","此处是发件人签名，不应重新写一遍收信人称呼。"],"沪教版初中英语（2022课标修订） · 九年级上册（资料 9 年级） 印刷第61页（国家平台第68图）"],
    [95,"english.sh9-ideas-revise-a-draft-against-meaning-and-sentence-type-checks","按英语写作自查表同时核内容、句式和标点",["fact","句式与标点","问对方喜不喜欢这本书","~you like the book.~","Do you like the book?","You like a game.","保留对象 the book，用 Do 引出一般疑问句，补好问号。"],"沪教版初中英语（2022课标修订） · 九年级上册（资料 9 年级） 印刷第29页（国家平台第36图）"],
    [96,"english.sh9-leisure-revise-a-film-review-by-filling-one-gap-without-blurring-opinion-and-fact","按英语影评清单补一处缺漏并维持信息顺序",["fact","影评依据","同一段配乐再次出现时人物重逢","The music ~proved the genre~.","drew my eye to the reunion","made everyone cry","写清这处音乐对自己观看的作用，不能替所有观众作判断。"],"沪教版初中英语（2022课标修订） · 九年级上册（资料 9 年级） 印刷第77页（国家平台第84图）"],
    [97,"english.sh9-twain-revise-a-character-description-using-a-matched-thought-speech-or-action","按写后清单给英文人物评论补充吻合的想法和行动",["fact","想法与行动","人物担心门锁着，后来试了把手","She ~knew~ it was locked.","worried","proved","担心不表示已经证实。试把手是核实的行动。"],"沪教版初中英语（2022课标修订） · 九年级上册（资料 9 年级） 印刷第109页（国家平台第116图）"],
    [98,"english.yilin-nine-upper-distinct-correct-a-misattributed-claim","按英语来信中的人物订正错配的信息",["fact","来信人","只有 Kim 提到周二不能来","~Leo~ cannot come on Tuesday.","Kim","Everyone","把限制归回实际提出它的人，不能扩大到所有人。"],"译林版初中英语（新教材） · 九年级上册（资料 9 年级） 印刷第24页（国家平台第25图）"]
  ];
  for(const [index,id,title,data,ref] of lessons){
    const [key,init]=selectors[index], [prompt,controls,scene]=init(index,data);
    lab(id,title,'lessons-887-'+key+'-'+id.slice(8),prompt,controls,'核对英文证据',(values,show)=>{
      const [art,spoken,caption,proof]=scene(...values.map(v=>f(v,7)),show);
      return [art,spoken+'\n'+caption,proof+' ｜ '+ref];
    });
    if(labs[id])englishPlayback880(labs[id],controls[0]);
  }
  return labs;
})();
