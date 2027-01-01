// Original classroom scenes. No personal data collection or external requests.
const lessons886Labs=(()=>{
  const {labs,lab,range:R,choose:C,ink,teal,mint,blue,sky,ochre,gold,orange,ivory,paper,
    rect:b,dot:d,line:l,path:p,txt:t,place:at,repeat:r,tap,drag,grip,tree}=projectLabKit('english880 lessons886');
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
  const clean=s=>tidy(s).replace(/[“”]/g,'"').replace(/^([AB]): /,(_,a)=>a+' says, ');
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



  const cueStudy=(a,b,c,e,h)=>c+' → '+e+'。'+tidy(a)+' '+tidy(b)+' '+h;
  const actor=(x,y,j,n,z=1,m=0)=>at(x,y,oval(0,27,24,5,j===n?gold:'#13444223')+av(0,0,j,m,.9,j===n),z);
  const markIcon=(key,x,y,on=false,s=1)=>at(x,y,d(0,0,31,on?gold:ivory,on?ochre:steel,on?2.3:1)+icon(key,0,0,.82),s);
  const rays=(x,y,n=1)=>r(3,j=>at(x,y,l(13,0,20+n*7,0,rose,2.2),1,25*(j-1)));
  const storyArt=(i,v,n)=>{
    const travel=v*100,light=n===0?ivory:mint;
    const begin=(fill=sky)=>field(fill)+b(0,111,360,27,light,0);
    switch(i){
      case 1:return hill()+at(67,93,av(0,0,1,0,.76),1,-65*(1-v))+actor(151,87,3,3,1)+
        r(3,j=>av(232+41*j,91-7*sin(j*93),j,0,.73,n===1))+arrow(n?172:133,89,n?218:96,86,rose);
      case 2:return hill()+actor(81,92,1,1,.88)+at(81,63,d(0,0,27,rose,soil)+r(10,j=>d(31*sin(36*j),24*cos(36*j),6,j%2?gold:coral,rose,2))+d(0,-22,7,deep,gold,2)+oval(0,11,20,10,ivory,soil)+p('M-6 5L6 5L0 12Z',deep)+r(2,j=>at(j?16:-16,-12,d(0,0,10,coral)+d(0,0,7,ivory)+d(0,0,5,deep)))+
        p('M-26 -6L-34 10L-24 22L-32 30M26 -6L34 10L24 22L32 30','none',coral,6),.85,12*sin(360*v))+
        actor(229,86,2,n?2:3)+r(2,j=>av(276+43*j,92,j,0,.66))+rays(243,68,v);
      case 3:return hill()+icon('门',81,78,1.44)+at(195,80,animal('bear'),1.36)+at(195,83,animal('dog'),v)+
        (n?icon('犬',293,80,.78):icon('问',292,80,.88));
      case 5:return room()+actor(48,85,2,n?3:2,1.05)+p('M29 72Q29 44 51 53Q67 55 67 71L58 63L46 65L35 61Z','#b6c1c7',steel,1)+actor(313,91,0,n?0:1,.78)+at(106+142*v,96,railCar(),1.05)+
        (n?'':icon('财',98,58,.45));
      case 7:return begin(lilac)+icon('剧',83,84,1.24)+r(4,j=>av(182+45*j,88+6*sin(360*v+j*40),j,0,.79,true))+rays(208,58,v);
      case 11:return hill()+icon('船',292,82,1.1)+icon('灯',147,82,.95)+l(62,113,269,113,steel,3,'5 5')+av(60+54*v,86,0,0,.86)+icon('问',330,49,.62);
      case 13:return water()+at(169,88-7*sin(v*490),vessel(),1.54,-13*v)+fade(v,icon('雨',286,65,1.2)+icon('风',63,76,1));
      case 14:return hill()+l(37,107,321,107,soil,5,'6 6')+arrow(184,86,n?72:255,86,n?rose:pine)+av(168-66*v,84,1,0,.9)+
        at(189+111*v,80-26*v,atlas(),.7,travel*2)+icon('风',78,59,.78);
      case 15:return room()+b(131,75,96,49,sea,3,steel,1.6)+b(124,65,110,15,teal,7)+actor(67,87,1,1,.93,n)+l(222,85,240,89,lake,2)+
        at(244,93+v*22,rowIcons.水(),v*.36);
      case 16:return begin(lilac)+b(127,39,106,88,deep,3)+b(133,45,94,80,n?gold:dark,1)+
        b(132,45,94*(1-v*.94),80,soil,1)+d(133+82*(1-v*.94),88,4,gold)+actor(80,96,1,1,.86);
      case 18:return hill()+actor(77,90,0,0)+icon('犬',125,100,.79)+fade(n?1:.42,icon('衣',282,84,1.1))+l(204,43,204,120,steel,1.7,'4 5');
      case 22:return begin()+at(67,83,calendar(),1.2)+T(67,100,'Tue',48,deep,11)+at(228+53*v,91,car(true),1.12)+l(104,120,343,120,steel,3);
      case 27:return room()+at(170,80,pen(),.93)+icon('杯',177,101,1.11)+fade(v,actor(68,85,2,2)+icon('心',278,83,.87));
      case 28:return begin(ivory)+at(174,83,rowIcons.钟(),1.38,22*sin(500*v))+r(3,j=>at(176,80,oval(0,0,55+j*29*v,36+j*4*v,'none',j?teal:ochre,1.8)));
      case 29:return hill()+at(86,85,wings(30*v),1.13)+arrow(140,71,206,71,pine)+r(9,j=>at(266,116,p('M0 0L-8 -58L8 -58Z',j%2?coral:gold,soil),1,(j-4)*17*v));
      case 30:return hill()+actor(73+42*v,89,1,1,1,n?0:3)+actor(287-42*v,89,2,2,1,n?0:3)+
        (n?icon('徽',180,87,.88):p('M173 47L186 64L174 79L186 95','none',rose,4));
      case 31:return hill()+tree(87,110,1.74)+r(5,j=>l(87,105,54+j*16,126,soil,2.7))+p('M170 125Q196 83 274 88T367 51','none',lake,13)+d(201+96*v,95-8*v,6,ivory);
      case 32:return begin(sand)+p('M0 97Q65 57 164 99T369 75V140H0Z','#d29454')+d(286,57,14,gold)+
        av(48+125*v,86,1,0,.78)+av(96+125*v,92,0,0,.7)+fade(v,icon('心',273,87,.86));
    }
  };
  function story(i,data){
    const [a,b,c,d1,e,g,why]=data,lines=[a,b],q=[c,e],answers=[d1,g],max=i===14?1:100;
    const cues={
      1:'留意一个人和一群人',2:'看看谁在表演，谁在喝彩',3:'从标题的猜测移到服装下的动物',5:'把玩具火车送到收礼人面前',7:'比较舞台与观众反应',
      11:'拖到灯旁，主线目标是否已经实现',13:'逐渐加上电影版的天气',14:'切换风吹走地图前后',15:'查盖子时留意另一处变化',
      16:'把门慢慢推开',18:'把注意力从小狗移到外套',22:'分别核对日期和车种',27:'从笔筒的用途看到赠礼的心意',28:'看钟声线索怎样在结尾再次出现',29:'展开扇面比较翅膀',30:'观察两位朋友的动作和奖品',31:'沿水流看另一种意象',32:'从故事画面切到读者感受'
    };
    return [cues[i]+'。选择要找的信息，拖到进度条上三角所指的位置，点下方英文做摘记。',
      [R('故事进度',0,max,0,'',max===1?1:5),C('要找的信息',q),C('摘记',answers,1)],(n,k,h)=>{
        const v=n/max,j=+(v>=.5),valid=j===k&&h===k;
        return [storyArt(i,v,j)+tap(0,k?max:0,at(k?307:53,128,p('M-8 -8L0 6L8 -8Z',rose,paper,1.5)))+tap(0,j?0:max,quote(180,20,lines[j],348,j===k))+rail(0,n,0,max,145,26,308)+tabs(2,h,answers),
          clean(lines[j]),'第 '+(j+1)+' 句 · '+q[k]+'。'+(valid?'这句支持当前摘记。':j!==k?'还要查看另一句。':'用标出的词再查摘记。'),
          cueStudy(a,b,q[k],answers[k],why)];
      }];
  }
  spec('story',[1,2,3,5,7,11,13,14,15,16,18,22,27,28,29,30,31,32],story);



  const maskText=(s,mode)=>mode===0?s.replace(/~[^~]+~/g,'___'):mode===1?tidy(s):s;
  const pageBook=(i,data)=>{
    const [l0,l1,v0,a0,v1,a1,hint]=data,q=[v0,v1],lines=[l0,l1],answers=[a0,a1];
    const [keys,action]=split(({
      4:'写文|对照写信和寄信，把动词还原',
      6:'船友|把片名与两人后来关系分开',
      8:'家图|同一个词在门牌和地图收藏室中的作用不同',
      9:'回听|辨认角色说了什么以及叙述者怎样提示语气',
      10:'星机|比较海报上的类型与观众喜欢的细节',
      12:'狐家|跟着自述者与故事任务翻页',
      17:'学钟|分清读者所在时代和书内学校',
      19:'船钥|从船上的场景找到交给读者的任务',
      20:'山图|把书上提过的事与地图能证实的细节分开',
      21:'屏心|从介绍的对象定位结尾倡议',
      23:'农写|分清原书讲述与编辑后加的内容',
      24:'听回|辨认观点及新同学到来时的例外',
      25:'时写|找出重视署名的理由与做法',
      26:'袋灯|比较购物情境与动词后的完整内容'
    })[i]),a=['读句','挖空','圈词'];
    return [action+'。点左右插图切换句子，拖动取词框对准需要的记录。点中间图标挖空或圈词。',
      [C('翻页',q),R('取词框',0,100,26,'%'),C('原句处理',a)],(n,k,h)=>{
        const x=45+2.7*k,j=k<50?0:1;
        return [field('#f0e5c6')+b(10,9,340,185,soil,9)+r(2,t=>tap(0,t,box(14+t*167,12,163,177,n===t?ivory:paper)+
          icon(keys[t],96+t*167,60,t===n?.94:.69)+T(96+t*167,31,q[t],150,n===t?rose:steel)+
          T(96+t*167,145,answers[t],154,t===j?deep:steel)))+
          tap(2,(h+1)%3,at(180,59,d(0,0,18,ivory,soil,1.4)+
            (h===1?b(-10,-5,20,10,sky,2,lake,1.4)+l(-9,7,9,7,rose,1.5):h===2?d(-2,-2,8,sky,lake,2)+l(5,5,10,10,lake,3):r(3,j=>l(-9,-6+6*j,9,-6+6*j,steel,2)))))+
          quote(180,108,maskText(lines[n],h===0?1:h===1?0:2),327,h===2)+
          drag(1,b(x-31,127,62,25,'none',7,j===n?pine:rose,2),2.7)+rail(1,k,0,100,174,45,270),
          clean(lines[n]),q[n]+'。当前指向“'+answers[j]+'”，'+(n===j?'与本页线索对应。':'请回查另一页。')+(h===1?'可遮字幕再听原句。':''),
          cueStudy(l0,l1,q[n],answers[n],hint)];
      }];
  };
  spec('book',[4,6,8,9,10,12,17,19,20,21,23,24,25,26],pageBook);



  const pairFacts=data=>{
    const [a,b,c,q,e,g,hint]=data;
    return {lines:[a,b],roles:[c,e],values:[q,g],hint};
  };
  const pairFeedback=(data,n,k,mode=0,j=n)=>{
    const {lines,roles,values,hint}=pairFacts(data),line=lines[n],from=j===n?n:j;
    const notes=roles.map((s,p)=>s+' → '+values[p]).join('。')+'。';
    return [clean(line),'第 '+(n+1)+' 句。'+roles[from]+' → '+values[k]+'。'+(mode===2?'两处信息要一起读。':from===k?'记录与线索对应。':'这张记录需要移到另一栏。'),
      tidy(line)+' '+notes+hint];
  };
  const phrases=['第一句','第二句'];
  // Hand-off and event timing use two independent records. The hand on an
  // analog clock only appears when an hour is supplied by the text.
  spec('roles',[33,38],(i,data)=>{
    const {lines,roles,values}=pairFacts(data),time=i===33;
    return [time?'先找发问人，再让看钟的人回答。交换两张任务牌，点人物换句，再按“听英文”。':'圈出 I 和 you 指谁。交换书本和开门任务，点人物换句，再按“听英文”。',
      [R('交换位置',0,1,1,'次'),C('跟踪',phrases)],(k,n)=>{
        const task=j=>time?j?at(0,0,d(0,0,23,ivory,lake,3)+r(12,u=>at(0,0,l(0,-16,0,-20,deep,1.5),1,u*30))+T(0,7,'?',27,pine,21),.91):icon('问',0,0,.88):j?icon('门',0,0,.75):at(0,0,book(),.73);
        return [room()+tap(1,1-n,quote(180,20,lines[n],348))+
          r(2,j=>tap(1,j,at(75+210*j,0,actor(0,83,j,n)+tag(0,43,roles[j],105,j===n?gold:paper))))+
          r(2,j=>tap(0,1-k,at(75+210*j,0,at(j?-39:39,89,task(k?1-j:j),.87)+tag(0,137,values[k?1-j:j],147,k?blush:mint))))+
          arrow(k?208:154,84,k?154:208,84,k?rose:teal)+rail(0,k,0,1,178,108,144),
          ...pairFeedback(data,n,k?1-n:n)];
      }];
  });
  spec('shift',[37,41,59,72,85,98],(i,data)=>{
    const {lines,roles,values}=pairFacts(data),[keys,hours,labels]=({
      37:['文胶',null,['Mon','Fri']],41:['屏表',[6,7],['6:00','7:00']],59:['刷音',null,['after school','noon']],
      72:['扫扫',[2,3],['2:00','3:00']],85:['书图',null,['early','late']],98:['日时',null,['before noon','at noon']]
    })[i];
    return ['点两个时间标记切换原句，拖动人物卡安排值班或活动。图中只区分句子给出的两个时间，不把情节补成精确时刻。',
      [C('记录',phrases),R('分配位置',0,100,20,'%')],(n,k)=>{
        const pos=k<50?0:1,x=80+2*k;
        return [field(sky)+tap(0,1-n,quote(180,20,lines[n],348))+
          r(2,j=>tap(0,j,at(73+214*j,0,box(-65,41,130,68,j===n?mint:paper)+
            (hours?at(-30,65,clockFace(hours[j]),.76):icon('日',-30,65,.63))+(i===72&&j?at(29,65,oval(0,6,23,11,paper,lake,2)+oval(0,6,13,6,'none',teal,1.3)+b(-16,-13,17,10,gold,4)+r(3,t=>d(6+t*6,-12-6*(t%2),4,sky,lake)),.7):icon(keys[j],29,65,.62))+T(0,103,labels[j],124))))+
          drag(1,at(x,141,av(-50,0,n,0,.59)+tag(17,0,values[n],119,gold)),2)+rail(1,k,0,100,177,80,200),
          clean(lines[n]),'把 '+values[n]+' 放在 '+labels[pos]+'。'+(pos===n?'记录吻合。':'再看时间标记。'),
          roles.map((s,j)=>s+' → '+values[j]).join('。')+'。'+data[6]];
      }];
  });
  const runner=(x,y,n,v,flagged=false)=>at(x,y,oval(0,28,22,4,'#12394233')+r(2,j=>at(0,5,l(0,0,0,21,deep,6)+l(-2,20,6,20,soil,4),1,(j?1:-1)*34*sin(v*1440)))+
    b(-12,-12,24,24,[teal,lake,plum][n],5,paper,1)+d(0,-23,15,'#ffcd92',soil)+p('M-16 -19Q-18 -44 9 -37L15 -31L5 -26L-9 -28Z',deep)+d(9,-22,2,deep)+
    r(2,j=>at(0,-7,p('M0 0L6 11L15 4','none',[teal,lake,plum][n],5),1,(j?1:-1)*55*cos(v*1440)))+
    (flagged?icon('旗',26,-23,.63):''),.81);
  spec('race',[46,65,71,89,128],(i,data)=>{
    const {lines,roles,values}=pairFacts(data);
    return ['拖动赛道上的进度，点选发言或比赛记录。跑速和位置为情节示意，只判断句子写明的角色与先后。'+(i===65?'起初领先不代表最终名次。':''),
      [R('回放',0,100,25,'%',5),C('听哪句',phrases),C('定位角色',values)],(n,k,h)=>{
        const v=n/100,a=i===65?Math.min(1,v*1.28):v,x=45+245*a,w=45+245*v;
        const spectator=[46,89].includes(i),coach=i===128;
        return [field(mint)+b(0,91,360,62,coral,2)+l(0,121,360,121,ivory,1.8)+
          r(6,j=>r(2,k=>b(290+10*k,92+j*10,10,10,(j+k)%2?ivory:deep,0)))+
          tap(1,0,coach?av(58,64,1,0,.74,true)+icon('表',86,64,.53):
            runner(x,104,0,v,i===71)+(i===89?T(x,109,'7',15,paper,12):''))+
          tap(1,1,spectator?r(4,j=>av(132+j*48,64,j,0,.64,true))+rays(282,59,v):runner(w,coach?106:137,1,v)+
            (coach?runner(w+38,134,2,v):''))+
          tap(1,1-k,quote(180,20,lines[k],349))+rail(0,n,0,100,178,26,141)+cycle(2,h,265,178,values,151),
          ...pairFeedback(data,k,h)];
      }];
  });
  const handed=(i,data)=>{
    const {lines,roles,values}=pairFacts(data),[key,left,right,act]=({
      35:['心','Joe','Lin','Joe 帮助 Lin 过街，Lin 道谢'],44:['衣','Kai','Nan','Kai 制作，Nan 收下围巾'],
      67:['骑','Mia','Ana','Mia 想卖车，Ana 想买车。箭头表示意愿，不能认定交易完成'],
      73:['包','I','Jo','先核对面包，再核对留给我的牛奶'],81:['礼','Dad','Gran','盒子由 Dad 找来，惊喜留给 Gran'],
      103:['饭','She','others','区分分享食物的行为与读者的评价'],117:['箱','Mina','I','Mina 帮忙搬箱，受助的人随后道谢'],
      119:['棋','Sam','Ken','Ken 请求学棋，Sam 请求学画。图示拟请的老师和学习者']
    })[i];
    const source=i===73||i===119;
    return [act+'。拖动物件看传递方向，点原句换一个动作。图中仅表示关系，不补写结果。',
      [R('方向示意',0,100,25,'%',5),C('追踪',phrases),C('核对',values)],(n,k,h)=>{
        const rev=source&&k,flow=rev?100-n:n,x=92+1.76*flow,y=100-29*sin(n*1.8),mark=i===119?1-k:k;
        const art=i===44?b(-17,-9,34,16,coral)+b(6,-7,10,27,rose)+r(4,j=>l(7+j*3,20,7+j*3,24,soil,1.2)):icon(rev?i===119?'刷':'杯':key,0,0,.79);
        return [(i===35?hill():room())+r(2,j=>tap(1,i===81||i===119?1-j:j,actor(47+266*j,86,j,i===81?1-k:mark)+tag(47+266*j,137,j?right:left,86,paper)))+
          arrow(rev?270:90,115,rev?90:270,115,pine,2.7)+drag(0,at(x,y,art+d(0,0,21,'transparent')),rev?-1.76:1.76)+tap(1,1-k,quote(180,19,lines[k],348))+
          rail(0,n,0,100,180,23,132)+cycle(2,h,264,180,values,168),...pairFeedback(data,k,h,0,i===119?1-k:k)];
      }];
  };
  spec('give',[35,44,67,73,81,103,117,119],handed);



  const terms={
    34:'包杯|Dad and I|Mum and Jo',36:'人写|Lee|stories',39:'家校|Ray|Lee',40:'图书|guide|writer',
    42:'杯书|Mum|Dad',43:'饭学|Eva|Jay',45:'水书|Mum|Dad',47:'饭航|now|wish',48:'剧书|hall|yard',49:'孩淋|brother|activity',
    50:'话写|Ben|Ana',51:'问心|Moe|Sue',52:'扫心|Joy|Tom',53:'巴校|driver|school',54:'家航|family|job',
    55:'包书|Dad|Mum',56:'饭杯|together|alone',57:'书饭|Mia|Tim',58:'巴饭|Ed|Flo',60:'回书|Sam|Ben',
    61:'写图|Ana|Jo',62:'饭书|job|now',63:'航图|pilot|guide',64:'音剧|singing|dancing',66:'包画|Ed|Kay',
    68:'问商|Jim|May',69:'图旗|Dan|Kim',70:'营农|camp|farm',74:'日写|1985|now',75:'机刷|May|Max',
    76:'饭校|uncle|aunt',77:'学校|job|place',78:'图林|visitors|park',79:'音校|job|act',80:'话摄|Kim|Lee',
    82:'航饭|Amy|Joe',83:'袋球|indoors|outside',84:'农犬|today|hope',86:'馆画|place|job',87:'包航|B|P',
    88:'汽筝|offer|want',90:'音摄|Jo|Lee',91:'图刷|Dee|Dan',92:'孩摄|Jay|Mum',93:'写刷|I|May',94:'写路|Lee|Ms Yu',
    95:'罐表|last time|next time',96:'扫友|Jo|Max',97:'剧写|goal|tasks',99:'饭刷|work|fun',100:'音剧|Jo|Lee',
    101:'练听|practice|support',102:'音旗|host|Lin',104:'河众|Jo|pupils',105:'机桥|engineer|design',106:'刷书|student|later',
    107:'林摄|trees|Max',108:'饭图|hotel|museum',109:'书袋|Tao|Lan',110:'书册|duty|new skill',111:'书剧|Ada|Ray',
    112:'图众|role|reason',113:'衣心|work|feeling',114:'包摄|bakery|studio',115:'写衣|Ben|Joy',116:'航书|I|sister',
    118:'刀饭|Jo|Lee',120:'问心|maybe|sure',121:'回书|idea|action',122:'星航|child|later',123:'书图|East Town|West Town',
    124:'图人|Amy|Lee',125:'球票|players|visitors',126:'写画|stories|pictures',127:'问回|ask|suggest',129:'队友|work|friends',
    130:'袋汽|I|we',131:'图书|Jo|Ed',132:'骑心|work|reason',133:'林表|action|count'
  };
  rowIcons.筝=()=>p('M0 -29L24 -4L0 16L-24 -4Z',gold,soil)+p('M0 -29L0 16Q-9 26 -3 32M-24 -4H24','none',soil,1.7);
  const vocab=i=>{const [keys,x,y]=split(terms[i]);return {keys,a:[x,y]}};
  const personPair=(i,n)=>{
    const same=[36,40,47,49,53,54,62,74,77,78,79,84,86,88,99,105,106,110,112,113,114,120,121,122,126,127,129,132,133].includes(i);
    return same?0:n;
  };
  const extraArt=(i,n,t,x,y)=>{
    if(i===52&&!n)return icon('刷板',x,y,.83);
    if(i===95)return at(x,y,r(10,j=>at((j%5)*15-29,29*Math.floor(j/5)-15,rowIcons.罐(),.52))+(!n?'':d(-29+15*(Math.floor(t*9)%5),Math.floor(t*9/5)*29-15,8,gold,deep)));
    if(i===133)return at(x,y,n?T(0,8,'80',68,pine,30):tree(0,29,.6+t*.7));
    if(i===64&&n)return at(x,y,icon('剧',0,0,.89)+l(-29,25,27,-25,rose,5));
    if(i===104&&n)return at(x,y,r(3,j=>av(-27+28*j,4,j,0,.67,j===2)));
    if(i===91&&!n||i===131&&!n)return at(x,y,b(-33,-27,66,54,paper,3,lake)+grid(-29,-22,58,43)+p('M-24 15V-12H23V-2H12V16Z','none',lake,2));
    return icon(vocab(i).keys[n],x,y,.85);
  };
  const dualJob=(i,data,kind)=>{
    const {lines,roles,values}=pairFacts(data),{a,keys}=vocab(i),single=personPair(i,1)===0;
    const issue=kind==='word'?'比较同一课题中的两个词义或用途':kind==='job'?'核对职业和相应记录':kind==='task'?'检查分工和成果':'区分经历、打算和感受';
    return [issue+'。点人物、物件或英文句子，拖动记录框试放线索。切换到另一句，核对圈出的词。',
      [C('跟踪',phrases),R('记录框位置',0,100,25,'%',5),C('标记',['只看情景','圈出证据'],1)],(n,k,h)=>{
        const j=k<50?0:1,x=38+2.84*k,t=k/100;
        const base=kind==='task'?room():kind==='word'?field(ivory):kind==='then'?hill():field('#deeff0');
        const card=u=>{
          const v=single?2:u,on=n===u,art=extraArt(i,u,t,27,81),bg=on?mint:paper;
          const drawing=kind==='word'?box(-76,39,152,78,bg)+markIcon(keys[u],0,79,on,.9):
            kind==='job'?box(-77,39,154,78,bg)+actor(-36,83,v,on?v:4,.84)+art:
            kind==='then'?actor(-38,85,v,on?v:4,.82,i===120&&!u?1:0)+d(27,81,33,bg)+art:
            box(-76,43,152,69,bg)+b(-69,101,137,9,soil,4)+actor(-36,79,v,on?v:4,.75)+art;
          return tap(0,u,at(92+176*u,0,drawing+tag(0,129,a[u],153,on?gold:paper)));
        };
        return [base+card(0)+card(1)+tap(0,1-n,quote(180,19,lines[n],348,h))+
          drag(1,b(x-30,39,60,73,'#197b9010',9,n===j?teal:rose,2),2.84)+rail(1,k,0,100,155,38,284)+
          tap(2,1-h,tag(180,184,h?values[n]:'点此查词',224,h?mint:ivory)),clean(lines[n]),
          roles[n]+'。框在 '+a[j]+'，'+(n===j?'与当前句相符。':'换到另一侧查看。')+(h?'线索为 “'+focusWord(lines[n])+'”。':''),
          cueStudy(lines[0],lines[1],roles[n],values[n],data[6])];
      }];
  };
  spec('workplace',[40,53,63,66,76,82,87,99,105,114,116,131,132],(i,d)=>dualJob(i,d,'job'));
  spec('wordSense',[36,39,49,54,62,74,77,78,79,86,112,113,126,129],(i,d)=>dualJob(i,d,'word'));
  spec('change',[47,84,93,95,106,110,120,121,122,133],(i,d)=>dualJob(i,d,'then'));
  spec('studio',[52,61,69,75,90,91,92,94,97,107,115],(i,d)=>dualJob(i,d,'task'));

  spec('family',[34,42,43,45,55,56,57,58,96,109,130],(i,data)=>{
    const {lines,roles,values}=pairFacts(data),{a,keys}=vocab(i);
    return ['点两旁的人物读各自线索，拖动物件到其中一边。选另一件物品后，再核实谁与什么事情有关。',
      [C('听原句',phrases),R('摆放物件',0,100,28,'%',4),C('选择物件',values)],(n,k,h)=>{
        const x=76+2.08*k,j=k<50?0:1;
        return [(i===58||i===96||i===109||i===130?hill():room())+r(2,u=>tap(0,u,at(71+218*u,0,
          (i===34||i===56&&!u||i===130&&u?av(-18,69,u,0,.7,n===u)+av(18,72,u+2,0,.59):actor(0,71,u,n,.77))+
          tag(0,142,a[u],123,n===u?gold:paper))))+
          b(44,118,273,12,soil,4)+tap(0,1-n,quote(180,19,lines[n],348))+
          drag(1,d(x,101,23,ivory,ochre,1.2)+icon(keys[h],x,101,.59),2.08)+rail(1,k,0,100,179,25,137)+
          cycle(2,h,265,179,values,160),clean(lines[n]),a[j]+' ← '+values[h]+'。'+(j===h?'配对正确。':'与原句不符。')+(n!==j?'点对应人物调出那一句。':''),
          roles.map((v,j)=>v+' → '+values[j]).join('。')+'。'+data[6]];
      }];
  });
  spec('neighbourhood',[48,70,83,108,123],(i,data)=>{
    const {lines,roles,values}=pairFacts(data),{a,keys}=vocab(i),east=i===123,places=east?['图','书']:
      ({48:['家','林'],70:['营','农'],83:['家','林'],108:['家','馆']})[i];
    return ['按原文找地点。拖动地图标记，再点物件选择活动或人物。地图仅示意两个位置，东镇在右。'.replace('，东镇在右',east?'，东镇在右':''),
      [C('跟踪',phrases),R('查找地点',0,100,30,'%',5),C('选择记录',i===108?roles:values)],(n,k,h)=>{
        const u=+(k>=50),j=east?1-u:u,x=74+k*2.12;
        return [hill()+r(2,v=>at(74+212*v,0,tap(0,east?1-v:v,icon(places[v],0,84,1.12)+tag(0,134,a[east?1-v:v],128,(east?1-v:v)===n?gold:paper))))+
          b(122,94,113,14,steel,2)+l(127,101,230,101,ivory,2,'5 5')+
          tap(2,1-h,markIcon(keys[h],181,63,true,.81))+tap(0,1-n,quote(180,19,lines[n],348))+
          drag(1,icon('址',x,106,.62)+d(x,106,23,'transparent'),2.12)+rail(1,k,0,100,178,73,214),
          clean(lines[n]),a[j]+' · '+(i===108?roles[h]:values[h])+'。'+(j===h?'这项记录与地点相符。':'再查地点词。'),
          roles.map((s,j)=>s+' → '+values[j]).join('。')+'。'+data[6]];
      }];
  });
  spec('dialogue',[50,51,60,64,68,80,88,100,101,102,104,111,118,124,125,127],(i,data)=>{
    const {lines,roles,values}=pairFacts(data),{a,keys}=vocab(i);
    return ['点人物或气泡轮换原句。'+(i===50?'人物标注表示接到请求的人。':'')+'拖动发言标记把短语放入左栏或右栏，核对说话人、听者和实际动作。',
      [C('发言顺序',phrases),R('短语位置',0,100,25,'%',5),C('短语',values)],(n,k,h)=>{
        const pos=k<50?0:1,x=58+2.44*k;
        return [(i===125||i===118?hill():field(sky))+r(2,j=>tap(0,j,at(73+j*214,0,
          actor(0,95,[64,88,127].includes(i)?0:j,n===j?([64,88,127].includes(i)?0:j):3,.82,i===51&&!j?1:0)+cloud(0,54,126,a[j],n===j?gold:paper))))+
          tap(0,1-n,quote(180,19,lines[n],348))+tap(2,1-h,d(180,84,34,paper,teal,2)+extraArt(i,h,k/100,180,84))+
          drag(1,at(x,142,b(-53,-13,106,26,pos===h?mint:blush,7,pine)+T(0,5,values[h],100)),2.44)+rail(1,k,0,100,180,58,244),
          clean(lines[n]),'短语“'+values[h]+'”放在 '+a[pos]+'。'+(h===pos?'当前搭配成立。':'应该对照另一栏。')+(n!==pos?'点这个角色调出原句。':''),
          cueStudy(lines[0],lines[1],roles[n],values[n],data[6])];
      }];
  });



  const connector=(i,data)=>{
    const [roles,concept,s,t,valid,inverted,explain]=data,[first,last]=split(roles,'/'),clause=split(concept,'/')[0];
    const [keys,direction,labels,tips]=split(({
      134:'林心|1|理由、感受|先说喜欢公园，再补充安静这个原因',
      136:'球队|0|行动、目的|想入选是目的。句中没有说已经入选',
      137:'刷众|1|原因、选择|因为喜欢画画，所以参加社团',
      138:'雨时|0|原因、结果|箭头从下雪指向推迟',
      140:'夕门|1|原因、结果|用 so 改写时，把时间太晚移到句首',
      141:'队时|0|愿望、反差|想参加和没时间形成反差',
      142:'书学|0|观点、例子|个人阅读进步举例说明练习有用',
      143:'雨饭|1|原因、结果|because 后接从句，because of 后接名词短语',
      144:'音众|0|兴趣、建议|喜欢唱歌是提出建议的理由，不能推出已入团',
      147:'旗缺|0|付出、反差|努力和失利之间存在转折',
      149:'学校|1|理由、愿望|喜欢教学支持职业愿望，不是已经任教'
    })[i]),a=[first,last],z=L(labels),order=+direction,lines=order?[t,s]:[s,t];
    const whole=clean(s+' '+t),other=({140:'It was late, so we left.',143:'We cancelled the picnic because of the rain.'})[i];
    const both=['按原文',other?'换种说法':'对照说法'];
    return ['拖动关系线上的圆点，从图意出发找英文分句。图中按'+z.join(' → ')+'排列，原文语序另看上方。点图核对方向。',
      [R('关系进度',0,100,25,'%',5),C('对读',both),C('解释',[valid,inverted])],(n,k,h)=>{
        const x=79+n*2.02,j=n<50?0:1;
        const line=other&&k?other:whole;

        const art=u=>i===138&&!u?r(9,v=>d(-21+(v%3)*21,-20+Math.floor(v/3)*15+(n*.14)%15,v%2?4:3,paper,lake,.9)):
          icon(keys[u],0,0,.85);
        const toggle=1-k;
        return [field(ivory)+r(2,u=>tap(0,u?100:0,at(79+202*u,0,
          box(-71,60,142,82,u===j?mint:paper)+at(0,90,art(u))+T(0,134,a[u],133))))+
          tap(1,toggle,quote(180,17,other&&k?'New wording':s,347,!k)+quote(180,47,other&&k?other:t,347,!k))+
          arrow(109,95,249,95,teal,2.8)+drag(0,d(x,95,8,gold,deep,1.5)+d(x,95,22,'transparent'),2.02)+
          rail(0,n,0,100,155,78,204)+tap(2,1-h,tag(180,184,z[j]+' · '+(h?'解释乙':'解释甲'),197,h?blush:mint)),
          line,'当前在'+z[j]+'“'+a[j]+'”。'+(other&&k?other:tidy(lines[j]))+'。'+(k&&!other?'对照 “'+(h?inverted:valid)+'” 。':'')+(h?'再检查解释乙是否改变原意。':tips+'。'),
          valid+' '+explain+' '+tips+'。'];
      }];
  };
  spec('because',[134,136,137,138,140,141,142,143,144,147,149],connector);
  spec('turn',[135],(i,data)=>{
    const [,,a,q,right,wrong,why]=data;
    return ['人面向屏幕上方，向右转后往屏幕右侧。沿路线拖动小人，比较提前转弯和到桥头才转弯。地图为英语指路示意。',
      [R('步行进度',0,100,35,'%',5),C('转弯点',['桥头','提前'])],(n,k)=>{
        const y=k?128:80,steps=[[111,165],[111,y],[300,y]],[x,v]=sample(steps,n);
        return [field(mint)+b(0,51,360,21,sea,0)+r(6,j=>tree(23+60*j,111,.68))+b(91,67,40,117,steel,5)+
          b(101,68,225,25,steel,5)+b(96,115,218,26,steel,5)+
          tap(1,0,at(111,60,bridge(),.61))+trail(steps,n,k?rose:gold,4)+
          drag(0,d(x,v,12,gold,deep,1.5)+at(x,v,p('M0 -9L6 6L0 3L-6 6Z',deep),1,n>=50?90:0)+d(x,v,20,'transparent'),n<50?(y-165)/50:189/50,n<50)+
          tap(1,0,tag(233,64,'bridge',115,k?paper:gold))+tap(1,1,tag(226,111,'early turn',117,k?gold:paper))+
          quote(180,19,n<50?a:q,348)+rail(0,n,0,100,181,42,276),
          clean(a+' '+q),(k?wrong:right)+' '+(k?'这条路线提前转弯。':'在桥头转弯。')+(n<50?'尚在直行阶段。':'已到所选转弯处或经过此处。'),
          right+' '+why];
      }];
  });
  spec('showtime',[146],(i,data)=>{
    const [,,s,t,valid,wrong,hint]=data;
    return ['拖动钟面下方的时间尺，对照 not 与 until。八点是开始的节点，演出结束时间没有给出。',[R('七点后的分钟数',0,60,35,'分',5),C('解释',['开始','结束'])],(n,k)=>{
      const now=n===60,when=now?'8:00':'7:'+String(n).padStart(2,'0'),angle=210+n/2;
      return [field(lilac)+tap(0,60,at(78,94,d(0,0,45,ivory,lake,3)+r(12,j=>at(0,0,l(0,-35,0,-41,deep,2),1,30*j))+
        l(0,0,26*sin(angle),-26*cos(angle),deep,4)+l(0,0,36*sin(6*n),-36*cos(6*n),rose,2.2)+d(0,0,4,ochre)))+
        tap(1,1-k,b(152,47,194,84,deep,5)+av(248,91,1,0,.98,true)+r(2,j=>b(j?now?322:246:152,47,now?24:99,84,rose,3))+
        tag(249,146,k?'end?':'begin?',136,k?blush:mint))+T(77,157,when,116)+quote(180,19,s+' '+t,344)+rail(0,n,0,60,181,31,296),
        clean(s+' '+t),when+'，'+(now?'到达开始时刻。':'演出尚未开始。')+'试读 '+(k?wrong:valid),valid+' '+hint];
      }];
  });
  spec('steady',[139,148],(i,data)=>{
    const [,,s,t,valid,wrong,why]=data,weather=i===139,a=weather?['rain','shine']:['book','flower','cup'];
    return ['点选不同条件或礼物，再拖动观察标记，看后半句的意思能否保持。任务中的例子不代表穷尽所有可能。',
      [C('更换条件',a),R('跟踪到结论',0,100,40,'%',5),C('解读',['第一种','第二种'])],(n,k,h)=>{
        return [(weather?hill():room())+r(a.length,j=>tap(0,j,at(48+46*j,84,d(0,0,23,n===j?gold:paper,steel)+
          (weather?at(0,0,j?sunArt():cloudlet(),.6):icon('书花杯'[j],0,0,.57)))))+
          arrow(139,114,245,114,pine)+drag(1,d(139+k,114,8,gold,deep)+d(139+k,114,17,'transparent'),1)+
          (weather?icon('馆',286,78,1.3):actor(283,77,1,1,1.04)+icon('心',321,60,.63))+
          tap(2,1-h,tag(186,63,h?'解读二':'解读一',72,h?blush:gold))+quote(180,18,s,345)+quote(180,144,t,345)+tabs(0,n,a),
          clean(s+' '+t),a[n]+' · '+(k<50?'条件':'结论')+'。'+(h?wrong:valid)+' '+(h?'换一种条件检查这个解读。':'本例中后半句保持不变。'),
          valid+' '+why];
      }];
  });
  spec('parallel',[145],(i,data)=>{
    const [,,s,t,valid,wrong,why]=data;
    return ['拖动进度核对两件事情。点水龙头模拟关好，点记录单表示已报告。两项操作可以分别完成。',
      [R('查读',0,100,20,'%',5),C('水龙头',['开','关']),C('漏水情况',['未报告','已报告'])],(n,k,h)=>{
        return [field(sky)+r(2,j=>box(7+j*177,43,169,114,(n>=50)===!!j?mint:paper))+
          tap(1,1-k,p('M21 84H92V98','none',steel,17)+l(62,57,62,82,steel,7)+l(40,57,84,57,teal,8)+
            (k?'':r(2,j=>icon('水',92,111+j*19,.29)))+tick(146,128,!!k))+
          tap(2,1-h,icon('表',260,94,1.12)+tick(326,129,!!h))+
          quote(180,21,s+' '+t,349)+rail(0,n,0,100,180,32,296),
          clean(s+' '+t),(n<50?'Turn off':'Report')+'。当前完成 '+(k+h)+' / 2 项。'+(k&&h?'两个动作都已模拟。':k?'第二个动作仍未完成。':'关掉不用的水龙头也是一项动作。'),valid+' '+why];
      }];
  });



  const compareData=d=>({names:split(d[0],'/'),cols:split(d[1],'/'),rows:[split(d[2],'/'),split(d[3],'/')],truth:d[4],distractor:d[5],why:d[6]});
  const readNum=(v,c)=>v.replace(/£(\d+)/,'$1 pounds').replace(' cm',' centimetres').replace(' L',' litres').replace(' Wh',' watt-hours').replace(' m',' metres')+(c==='Days'?' days':'');
  const phraseRow=(m,col)=>m.rows.map((row,j)=>m.names[j]+'. '+m.cols[col]+'. '+readNum(row[col],m.cols[col])+'.').join(' ');
  const capital=(x,y,z=1)=>at(x,y,b(-20,-24,40,52,sand,2,soil)+b(-25,-26,50,6,soil)+p('M-25 -26L0 -45L25 -26Z',rose)+d(0,-9,9,paper)+l(0,-9,0,-15,steel,1.5)+l(0,-9,5,-8,steel,1.5)+b(-6,9,12,19,soil),z);
  const plant=(x,y,h)=>at(x,y,l(0,0,0,-h,grass,3)+r(4,j=>at(j%2?8:-8,-h*(.3+.16*j),oval(0,0,11,5,leaf,pine),1,j%2?-28:28))+b(-15,0,30,9,soil,2));
  const metric=(i,data)=>{
    const m=compareData(data),[u,v,scale,guide]=({
      151:[9,15,5,'观察天数与最终高度是不同量，滑动标尺分别比较。'],
      155:[14,2,10,'把标尺先放到 8 Wh，再移到 12 Wh。时间栏还能核对使用时长。'],
      159:[14,14,10,'容量栏用升，价签用英镑。拖动标尺换一个比较值，注意单位。'],
      164:[5,5,2,'每块砖格表示 1 米。墙面高、宽分开量，切换维度后移动标尺。']
    })[i],max=Math.max(u,v);
    const units={151:['天','厘米'],155:['瓦时','小时'],159:['升','英镑'],164:['米','米']}[i];
    return [guide+' 标尺只移动参照位置，原始记录保持不变。',
      [C('比较栏目',m.cols),R('参照刻度',0,max,scale),C('试读',['甲 · '+m.truth,'乙 · '+m.distractor])],(n,k,h)=>{
        const width=i===164&&n,measure=m.rows.map(row=>parseInt(row[n].replace('£',''),10)),step=76/max,y=117-k*step;
        const content=j=>{
          const num=measure[j],height=num*step;
          const art=i===164?b(-38,117-2*(76/max),(3+j)*step,2*(76/max),sand,1,soil)+grid(-38,117-2*(76/max),(3+j)*step,2*(76/max),3+j,2):
            i===151&&n?plant(0,117,height):b(-37,117-height,74,height,j?lake:teal,3)+
            (i===155&&n?d(0,79,20,sky,lake,2)+T(0,84,'1 h',34):icon(i===155?'灯':i===151?'日':n?'财':'袋',0,92,.71));
          return tap(0,1-n,at(89+181*j,0,tag(0,18,m.names[j],133)+b(-67,38,134,81,paper,5)+
            grid(-67,40,134,77,4,4)+art+T(0,141,m.rows[j][n],159,n?pine:deep,16)));
        };
        return [field(ivory)+content(0)+content(1)+tap(2,1-h,tag(180,18,h?'乙':'甲',38,h?blush:gold))+
          (width?r(2,j=>drag(1,l(51+181*j+k*step,41,51+181*j+k*step,116,rose,2.5),step)):
            drag(1,l(14,y,346,y,rose,2)+d(180,y,9,gold,deep,1.5),-step,true))+
          rail(1,k,0,max,177,21,143)+cycle(0,n,267,177,m.cols,155),phraseRow(m,n),
          m.cols[n]+'，两数相差 '+Math.abs(measure[0]-measure[1])+' '+units[n]+'。刻度 '+k+' '+units[n]+'，'+measure.map((v,j)=>m.names[j]+(v===k?' 正好到线':v>k?' 高于参照值':' 低于参照值')).join('，')+'。'+
          '核查读法'+(h?'乙':'甲')+' “'+(h?m.distractor:m.truth)+'”',
          m.truth+' '+m.why];
      }];
  };
  spec('measure',[151,155,159,164],metric);
  const guideArt=(i,j,n)=>{
    switch(i){
      case 150:return n?j?runner(0,3,1,.21):at(0,-3,oval(0,-6,12,18,'none',steel,4)+grid(-9,-16,18,19,4,6)+l(0,13,0,32,soil,6),1,34)+d(21,12,6,leaf,pine):icon('刷',0,0,.82);
      case 152:return actor(0,6,j,j,.82)+(!j?icon('帽',0,-19,.73):'')+(n?icon('问',42,0,.58):'');
      case 153:return n?cloudlet():j?at(-13,0,vessel(),.82)+icon('时',28,3,.52):actor(0,4,1,1,.77)+l(-27,21,25,-25,rose,4);
      case 154:return n?at(0,0,book(j?plum:teal),1)+r(j?4:2,v=>l(27,-12+v*8,46,-12+v*8,steel,2)):
        av(0,0,1,0,.84)+icon('书',14,10,.44);
      case 156:return j&&n?b(-27,-17,54,35,ivory,7,steel,1.3)+l(-11,0,11,0,steel,2):j?icon('袋',0,0,.91):icon('写',0,0,.9);
      case 157:return av(0,3,j,0,.95)+(j?b(-17,-20,5,19,deep)+b(12,-20,6,19,deep):r(7,t=>d(-17+6*t,-21-6*sin(t*30),5,deep)))+
        (n?l(-34,-32,-34,32,ochre,2)+r(7,t=>l(-34,-32+t*10,-27,-32+t*10,ochre,1.3)):'');
      case 158:return n?fish():j?car(true):at(0,4,car(false),.91)+l(-36,-29,36,-29,steel,2)+p('M-10 -14L0 -29L10 -14Z','none',deep,2)+l(-33,25,35,25,steel,2);
      case 160:return n?icon('水',0,0,.95):j?p('M0 -26Q-15 -18 -2 -2T0 28','none',lake,10)+arrow(11,-27,11,24,rose):
        p('M-44 0Q-14 -18 -4 -2T41 0','none',lake,10)+arrow(-40,19,38,19,rose);
      case 161:return n?j?at(0,0,railCar(),.87):icon('路',0,0,.89):j?b(-40,-11,80,28,steel,3)+r(6,t=>b(-40+14*t,-17,10,8,steel,1)):capital(0,3,.82);
      case 162:return n?j?tree(-10,23,.89)+tree(13,28,1.25):capital(0,4,.8):at(0,0,vessel(),.91);
      case 163:return n?at(0,0,calendar(),.9):j?d(0,4,16,paper,steel)+d(0,-17,10,paper,steel)+r(2,t=>d(t?4:-4,-18,1.7,deep)):sunArt();
    }
  };
  const compareFields=(i,data,mode)=>{
    const m=compareData(data);
    return ['点图切换栏目，拖动圆点逐一查两份英文记录。打开另一张卡时保持栏目不变，检验所选读法。'+(i===160?'上北下南，右侧为东。':''),
      [C('栏目',m.cols),R('查读进度',0,100,45,'%',5),C('试读',['甲 · '+m.truth,'乙 · '+m.distractor])],(n,k,h)=>{
        const x=75+2.1*k,j=k<50?0:1;
        const back=mode==='atlas'?hill():mode==='photo'?room():field(mint);
        return [back+r(2,v=>tap(0,1-n,at(91+178*v,0,box(-81,6,162,126,j===v?ivory:paper)+T(0,26,m.names[v],151)+
          at(0,69,guideArt(i,v,n))+T(0,124,m.rows[v][n],156,v===j?rose:deep))))+
          tap(2,1-h,tag(180,18,h?'乙':'甲',36,h?blush:gold))+drag(1,l(x,38,x,102,ochre,2.4),2.1)+rail(1,k,0,100,149,75,210)+tabs(0,n,m.cols,182),
          phraseRow(m,n),'当前查到 '+m.names[j]+' 的 '+m.cols[n]+' 栏。'+(m.rows[0][n]===m.rows[1][n]?m.rows[0][n]==='unknown'?'两边都没给出，不能确定。':'两边记录相同。':'这两条记录不同。')+'试读 “'+(h?m.distractor:m.truth)+'”',
          m.truth+' '+m.why];
      }];
  };
  spec('photo',[150,152,157],(i,d)=>compareFields(i,d,'photo'));
  spec('notes',[153,154,156,163],(i,d)=>compareFields(i,d,'paper'));
  spec('guide',[158,160,161,162],(i,d)=>compareFields(i,d,'atlas'));



  // The English lines and their target evidence are preserved from the
  // original R863 and R864 teaching examples. No graded answer is consulted.
  const lessons=[
    [1,"english.beijing-three-upper-follow-who-a-dog-can-find","在英文帮忙故事里找出 him 和 them 指向的对象",["Ben fell. I helped ~him~.","His friends came. I thanked ~them~.","him","Ben","them","his friends","代词指向要与人数和事件同时相符。"],"北京版小学英语（2022课标） · 三年级上册（资料 3 年级） 印刷第 34 页（国家平台第 41 图）"],
    [2,"english.beijing-three-upper-keep-spring-festival-performers-and-watchers-apart","在英文春节故事中分清舞狮者和观众",["~Bo~ dances under the lion head.","~Ivy~ cheers in the crowd.","表演者","Bo","观众","Ivy","cheer 在此表示在人群中喝彩。"],"北京版小学英语（2022课标） · 三年级上册（资料 3 年级） 印刷第 70 页（国家平台第 77 图）"],
    [3,"english.picture-title-make-and-test-prediction","用标题和开头图先预测，再读短文核对",["Title: A ~Bear~ at the Gate.","It was my ~dog~ in a bear suit!","标题提示","a bear","正文证实","a dog","预测要回到正文核对。"],"外研版小学英语（三年级起点·新教材） · 三年级上册（资料 3 年级） Unit 3 It’s a colourful world! "],
    [4,"english.pep5b11-index-p74","从单元词汇记录里还原动作原形",["Yesterday I ~wrote~ a note.","Then I ~sent~ it.","wrote 原形","write","sent 原形","send","两个过去式都要查回各自的动词原形。"],"人教版 PEP（三年级起点·2011年课标） · 五年级下册（资料 5 年级） 印刷第 74 页（PDF 文件第 79 页）"],
    [5,"english.jieli6b-plot-p4","在玩具故事里区分购买人与接收人",["~Grandpa~ bought a toy train.","He gave it ~to Leo~.","购买人","Grandpa","接收人","Leo","物品不变，人物角色改变。"],"接力版小学英语（三年级起点·刘文渊主编） · 六年级下册（资料 6 年级） 印刷第 4 页（PDF 文件第 10 页）"],
    [6,"english.fltrp-seven-upper-distinct-film-distance","区分英文影评开头的片名、人物和关系变化",["In ~One Boat~, two rivals meet.","They become ~friends~.","片名","One Boat","关系变化","friends","开头的作品名称和人物关系分别提取。"],"外研版初中英语（新教材） · 七年级上册（资料 7 年级） 印刷第48页（国家平台第53图）"],
    [7,"english.fltrp-wusi-seven-upper-distinct-entertainment-idiom","从英文演出介绍辨认形容人气和笑声的形象说法",["The play was a ~big hit~.","We ~roared with laughter~.","广受欢迎","a big hit","观众大笑","roared","两种形象说法分别描述演出和观众。"],"外研版初中英语（五四学制·新教材） · 七年级上册（资料 7 年级） 印刷第91页（国家平台第96图）"],
    [8,"english.fltrp-wusi-seven-upper-distinct-house-as-verb","从英文建筑注释中判断 house 是住所还是容纳动作",["Our ~house~ is near the park.","These rooms ~house~ old maps.","名词 house","住所","动词 house","存放","看它在句子中作主语的核心词还是谓语动词。"],"外研版初中英语（五四学制·新教材） · 七年级上册（资料 7 年级） 印刷第98页（国家平台第103图）"],
    [9,"english.she54-seven-lower-distinct-direct-speech","把英文故事人物的原话和叙述者提示分开写",["“~I can help~,” said Mia.","She ~spoke softly~.","人物原话","I can help","叙述提示","spoke softly","引号标示人物原话，叙述补充语气。"],"沪教版初中英语（五四学制·新教材） · 七年级下册（资料 7 年级） 印刷第63页（PDF 第70页）"],
    [10,"english.she54-seven-upper-distinct-poster-kind","从英文海报线索判断影片种类并说明观影偏好",["Poster: a ~space adventure~.","I like it for the ~funny robots~.","影片类型","space adventure","喜欢的理由","funny robots","类型信息来自海报，偏好与理由来自观众。"],"沪教版初中英语（五四学制·新教材） · 七年级上册（资料 7 年级） 印刷第77页（PDF 第86页）"],
    [11,"english.she54-seven-upper-distinct-subplot-outline","用英文故事提纲区分主线难题与局部事件的结果",["Our main task: ~find the boat~.","We ~fixed a lamp~ on the way.","主线任务","find the boat","途中结果","fixed a lamp","完成局部任务不能代替主线结局。"],"沪教版初中英语（五四学制·新教材） · 七年级上册（资料 7 年级） 印刷第115页（PDF 第124页）"],
    [12,"english.yilin-seven-lower-distinct-animal-story","从英文动物小说简介提取叙述者视角和主题",["~I am a fox~, and this is my tale.","It is about ~finding a home~.","叙述者","a fox","主题","finding a home","第一人称自述和故事主题分别回答谁与什么。"],"译林版初中英语（新教材） · 七年级下册（资料 7 年级） 印刷第67页（国家平台第68图）"],
    [13,"english.yilin-seven-lower-distinct-film-versus-book","根据英语原著和改编简介判断保留与改动的细节",["Both versions keep ~the boat~.","The film adds ~a storm~.","保留","the boat","新增","a storm","both 指两个版本共有的部分。"],"译林版初中英语（新教材） · 七年级下册（资料 7 年级） 印刷第103页（国家平台第104图）"],
    [14,"english.yilin-seven-lower-distinct-story-key","在英文探险故事中按前因后果核对动作顺序",["We ~lost the map~ in the wind.","So we ~turned back~.","原因","lost the map","后续行动","turned back","so 引出前面情况带来的结果。"],"译林版初中英语（新教材） · 七年级下册（资料 7 年级） 印刷第95页（国家平台第96图）"],
    [15,"english.fltrp-eight-upper-distinct-chance-design","从英文发明介绍辨认偶然发现与原计划",["Jo ~planned~ to test a lid.","She ~happened to notice~ a leak.","原计划","test a lid","偶然发现","a leak","happen to do 表示碰巧做某事。"],"外研版初中英语（新教材） · 八年级上册（资料 8 年级） 印刷第41页（国家平台第46图）"],
    [16,"english.fltrp-eight-upper-distinct-event-aftermath","在英语故事提纲中分清事发时所见和事后变化",["~At first~, we saw a dark door.","~Later~, the door opened.","最初","dark door","后来","door opened","时间词限定叙事先后。"],"外研版初中英语（新教材） · 八年级上册（资料 8 年级） 印刷第88页（国家平台第93图）"],
    [17,"english.fltrp-eight-upper-distinct-future-reader","在英语未来校园故事里分清读书者与书中学校",["~Eva~ reads a story in 2090.","The ~school in the book~ has a bell.","读者","Eva","有铃声的场景","book school","先分清阅读者与书中场景。"],"外研版初中英语（新教材） · 八年级上册（资料 8 年级） 印刷第62页（国家平台第67图）"],
    [18,"english.fltrp-eight-upper-distinct-leave-behind","在英文亲历故事中区分拒绝离开和忘带物品",["I ~refused to leave~ my dog.","I ~forgot~ my coat.","主动决定","stay with the dog","无意遗漏","coat","refused 和 forgot 表达不同意图。"],"外研版初中英语（新教材） · 八年级上册（资料 8 年级） 印刷第120页（国家平台第125图）"],
    [19,"english.good-read-classify-a-book-by-the-reading-question-and-its-blurb","从英文简介选书架时区分故事背景与读者要解决的问题",["The story begins on ~a ship~.","Can you ~find the missing key~?","背景","a ship","读者任务","find the key","书的场景和需要解决的问题分别提取。"],"人教版初中英语（新教材） · 八年级下册（资料 8 年级） 印刷第62页（国家平台第71图）"],
    [20,"english.kepu8-lower-test-a-question-with-a-later-paragraph","用英语阅读记录区分读到的事实与后来证实的答案",["The book mentioned a ~tunnel~.","An old map confirmed its ~location~.","先读到","tunnel","后来证实","location","区分最初材料和后续证据。"],"科普版初中英语（2022课标修订） · 八年级下册（资料 8 年级） 印刷第 44 页（PDF 文件第 53 页）"],
    [21,"english.pep-eight-upper-distinct-advice-purpose","从英文网络主题短文的结尾判断写作目的",["The text describes ~group chats~.","It ends with “~Be kind online~.”","介绍对象","group chats","结尾倡议","be kind online","结尾的祈使句能帮助判断写作目的。"],"人教版初中英语（新教材） · 八年级上册（资料 8 年级） 印刷第92页（PDF 第101页）"],
    [22,"english.repair-only-the-unsupported-field-in-a-story-statement","对照英语故事修正陈述中错误的那一项",["It was ~Tuesday~, not Thursday.","We took a ~bus~, not a train.","日期订正","Tuesday","交通工具订正","bus","逐项找出 not 排除的错误细节。"],"人教版初中英语（新教材） · 八年级下册（资料 8 年级） 印刷第 47 页（国家平台第 56 图）"],
    [23,"english.yilin-eight-lower-practice-classic-source","从英文典籍简介区分内容主题和后人整理",["The book describes ~farms~.","Later editors ~added notes~.","内容主题","farms","后来整理","added notes","区分作品内容与后人的编辑工作。"],"译林版初中英语（新教材） · 八年级下册（资料 8 年级） 印刷第77页（国家平台第78图）"],
    [24,"english.yilin-eight-lower-practice-etiquette-voice","在英语礼仪人物介绍中辨别作者观点和文中反例",["I believe ~silence can be polite~.","But a ~greeting~ helps a newcomer.","作者观点","silence can help","例外情形","a greeting helps","but 引出限制原有观点的情形。"],"译林版初中英语（新教材） · 八年级下册（资料 8 年级） 印刷第136页（国家平台第137图）"],
    [25,"english.yilin-eight-lower-practice-writer-work","从英语阅读短文找出尊重作者劳动的理由",["Writers spend ~time and effort~.","We should ~credit them~.","理由","time and effort","行动","give credit","找出建议背后说明作者劳动的句子。"],"译林版初中英语（新教材） · 八年级下册（资料 8 年级） 印刷第58页（国家平台第59图）"],
    [26,"english.adjunct-clause-versus-embedded-content-edit-for-meaning","在英语环保说明中区分补充情境的从句和补足内容的从句",["We reuse bags ~when we shop~.","We know ~that it helps~.","时间情境","when we shop","知道的内容","that it helps","when 引出情境，that 引出 know 的宾语从句。"],"人教版初中英语（九下公开样本） · 九年级下册（资料 9 年级） 公开样本转录栏目，正式印刷页待核"],
    [27,"english.fltrp-nine-upper-distinct-gift-worth","在英文故事评论中分辨物品用途与人物心意的价值",["The old cup ~holds my pens~.","It reminds me of ~Dad's care~.","物品用途","holds pens","心意","Dad's care","实用功能和情感价值可以并存。"],"外研版初中英语（新教材） · 九年级上册（资料 9 年级） 印刷第30页（国家平台第36图）"],
    [28,"english.fltrp-nine-upper-distinct-plot-echo","在英文故事结构图中核对首尾呼应的物件与声音",["The tale begins with ~a bell~.","It ends with the same ~ring~.","开头物件","a bell","结尾声音","ring","same 让结尾声音和开头物件相互呼应。"],"外研版初中英语（新教材） · 九年级上册（资料 9 年级） 印刷第94页（国家平台第100图）"],
    [29,"english.pep-nine-upper-distinct-design-analogy","在英文少年发明故事中辨认灵感与解决办法的对应",["A bird's ~wings~ gave me the idea.","I designed a ~folding fan~.","灵感来源","wings","解决方案","folding fan","启发来自观察，作品体现设计结果。"],"人教版初中英语（新教材） · 九年级上册（资料 9 年级） 印刷第88页（PDF 第97页）"],
    [30,"english.sh9-family-complete-a-story-map-with-the-conflict-and-the-action-that-resolved-it","用英语故事图分清角色冲突与结局选择",["The two friends ~argued~.","In the end they ~shared the prize~.","矛盾","argued","结局","shared the prize","结局要依据最后实际作出的选择。"],"沪教版初中英语（2022课标修订） · 九年级上册（资料 9 年级） 印刷第38页（国家平台第45图）"],
    [31,"english.sh9-ideas-link-a-natural-image-to-a-philosophical-idea-in-english","从英文文化阅读把自然意象和所说明的观念对应起来",["The ~tree~ stands for family roots.","The ~river~ suggests change.","family roots","tree","change","river","这两个意象的意义以例文解释为限。"],"沪教版初中英语（2022课标修订） · 九年级上册（资料 9 年级） 印刷第30页（国家平台第37图）"],
    [32,"english.sh9-twain-plan-a-story-review-with-introduction-plot-and-reader-comment-in-their-own-places","在英语故事评论计划中分开作品介绍、情节与读者判断",["Two friends ~cross a desert~.","I think the ending is ~moving~.","情节","cross a desert","读者判断","moving","I think 标明个人判断。"],"沪教版初中英语（2022课标修订） · 九年级上册（资料 9 年级） 印刷第108页（国家平台第115图）"],
    [33,"english.starting-line-g2l-give-the-clock-answer-to-the-player-who-holds-that-role","按游戏角色判断谁先问、谁看钟答",["~Ana~ asks for the time.","~Bo~ checks the clock and answers.","Ana","asks","Bo","answers","先看角色，再顺着问答往下读。"],"人教版小学英语（新起点·一年级起点） · 二年级下册（资料 2 年级） 印刷第32页（PDF 文件第36页）"],
    [34,"english.family-shared-actions-from-two-sentences","从两句家庭生活短文找人物和共同活动",["~Dad and I~ bake together.","~Mum and Jo~ wash up.","Dad and I","bake","Mum and Jo","wash up","并列主语共同执行后面的动作。"],"冀教版小学英语（2024年审定） · 三年级上册（资料 3 年级） Unit 6 My family "],
    [35,"english.pep-four-upper-original-community-help","根据社区里的行动说明谁帮助了谁",["~Joe~ helps Lin cross the street.","~Lin~ thanks Joe.","帮助者","Joe","接受帮助者","Lin","help 后接接受帮助的人。"],"人教版 PEP（三年级起点·新教材） · 四年级上册（资料 4 年级） 印刷第38页（PDF 第43页）"],
    [36,"english.jieli5a-appendix-distinguish-work-from-writer-in-a-sign-and-a-sentence","按字段区分工作和从事写作的人",["The ~writer~ is Lee.","Her work is ~writing~ stories.","人物名称","writer","工作内容","writing","writer 指人，writing 指活动。"],"接力版小学英语（2022课标修订） · 五年级上册（资料 5 年级） 印刷第69页（国家平台第78图）"],
    [37,"english.match-party-preparations-to-named-people-materials-and-time","用英语按人物、材料和时点核对活动准备",["~Sam~ brings paper on Monday.","~Jo~ brings glue on Friday.","周一带纸","Sam","周五带胶水","Jo","材料与日期必须同时相符。"],"译林版小学英语（三年级起点，2014年第二版） · 六年级下册（资料 6 年级） 印刷第 48–49 页 "],
    [38,"english.sh54-six-respond-to-a-shared-proposal-or-request","按英语提议和请求的行动人安排分工",["Ann: ~I'll~ carry the books.","Ann: Can ~you~ open the door, Bo?","Ann","carry books","Bo","open the door","区分说话人自愿承担和向别人提出的请求。"],"沪教版初中英语（五四学制·新教材） · 六年级上册（资料 6 年级） 印刷第 132 页 "],
    [39,"english.people-by-setting","按人物与自己的关系整理英文人物表",["~Ray~ is my cousin.","~Lee~ is my classmate.","Ray","cousin","Lee","classmate","my 都以自述者为参照。"],"沪教版初中英语（平台教材） · 七年级下册（资料 7 年级） 印刷第 3 页（国家平台第 10 图，本册原图）"],
    [40,"english.sh8-space-edit-a-biography-same-job-title-by-matching-each-role-to-its-own-mission","给英语人物稿的两次任务各配对应角色和成果",["~As a guide~, Jo led a tour.","~As a writer~, Jo made a book.","guide","led a tour","writer","made a book","同一人物在不同任务中可以承担不同角色。"],"沪教版初中英语（2022课标修订） · 八年级下册（资料 8 年级） 印刷第109页（国家平台第116图）"],
    [41,"english.team-discussion-cut-ambiguity-by-checking-responsibility-and-deadlines","用英语复核团队讨论中的责任人、交接时间和已确认事项",["~Leo~ will send the file at six.","~May~ will check it at seven.","六点发送","Leo","七点检查","May","时间和动作一起确认交接。"],"冀教版初中英语（2024年审定） · 九年级上册（资料 9 年级） 印刷第 24 页 "],
    [42,"english.beijing-three-upper-choose-a-home-task-by-who-benefits","从英语家庭自述找出为谁做了哪件事",["I made tea for ~Mum~.","I got a book for ~Dad~.","Mum","tea","Dad","a book","for 后标明受益人。"],"北京版小学英语（2022课标） · 三年级上册（资料 3 年级） 印刷第 44 页（国家平台第 51 图）"],
    [43,"english.match-ready-for-to-the-next-activity","根据 ready for 判断接下来准备做什么",["Eva is ready for ~lunch~.","Jay is ready for ~class~.","Eva","lunch","Jay","class","ready for 后指出准备参加的活动。"],"清华大学版小学英语（平台教材） · 三年级下册（资料 3 年级） 印刷第 6 页（国家平台第 10 图，本册原图）"],
    [44,"english.pep-three-lower-distinct-family-gift","根据英文家庭场景辨认送礼人和收礼人",["~Kai~ made a scarf.","It was for ~Nan~.","送礼人","Kai","收礼人","Nan","it 指围巾，for 指向收礼人。"],"人教版 PEP（三年级起点·新教材） · 三年级下册（资料 3 年级） 印刷第14页（国家平台第19图）"],
    [45,"english.pep-three-lower-distinct-family-love","用英文动作短句表达对家人的关心",["I bring ~Mum~ some water.","I read ~Dad~ a story.","Mum","water","Dad","a story","同一个人做的两件事有不同接受者。"],"人教版 PEP（三年级起点·新教材） · 三年级下册（资料 3 年级） 印刷第15页（国家平台第20图）"],
    [46,"english.beijing-four-lower-keep-a-cheering-role-out-of-the-player-list","从英语运动会对话分清参赛项目和助威分工",["~Jen~ runs in the race.","~Lee~ cheers for her.","Jen","runs","Lee","cheers","参赛和助威分别找动作动词。"],"北京版小学英语（平台教材） · 四年级下册（资料 4 年级） 印刷第 30 页（国家平台第 36 图）"],
    [47,"english.describe-a-dream-job-by-action-and-reason","区分现在的工作和英语表达中的职业愿望",["~Now~ I am a cook.","I ~want to be~ a pilot.","现职","cook","理想职业","pilot","want to be 后表示愿望。"],"外研版小学英语（三年级起点·新教材） · 四年级下册（资料 4 年级） Unit 1 People at work "],
    [48,"english.jieli4-home-pair-a-confirmed-room-with-a-reported-current-action","把已确认的位置和人物此刻的动作配到同一人",["~In the hall~, Jo is dancing.","~In the yard~, Sam is reading.","Jo","dancing inside","Sam","reading outside","地点和动作需要同时核对。"],"接力版小学英语（2022课标修订） · 四年级下册（资料 4 年级） 印刷第54页（国家平台第63图）"],
    [49,"english.jieli4-vocab-read-kid-as-a-person-and-shower-as-a-washing-activity","把 kid 的人物名称与 shower 的洗浴活动分开",["The ~kid~ is my brother.","He is taking a ~shower~.","人物词","kid","活动词组","take a shower","区分谁在做和正在做什么。"],"接力版小学英语（2022课标修订） · 四年级下册（资料 4 年级） 印刷第65页（国家平台第74图）"],
    [50,"english.luke4b-track-who-delays-which-request-when-roles-reverse","在角色互换的两轮英语对话中判断谁让谁稍后再做什么",["A: Ben, ~call me later~.","B: Ana, ~write to me later~.","Ben 要做","call Ana","Ana 要做","write to Ben","轮换说话人时，me 的指向也变了。"],"鲁科版小学英语（五四学制·新教材） · 四年级下册（资料 4 年级） 印刷第 22 页（国家平台第 30 图）"],
    [51,"english.match-worry-and-excitement-to-speakers","从英文对话分清谁担心谁兴奋",["Moe: I'm ~worried~.","Sue: I'm ~excited~.","Moe","worried","Sue","excited","两次 I 对应不同说话人。"],"北京版小学英语（平台教材） · 四年级上册（资料 4 年级） 印刷第 3 页（国家平台第 10 图，本册原图）"],
    [52,"english.pep-four-lower-original-duty-name","按人名核对值日任务和帮手",["~Joy~ cleans the board.","~Tom~ helps her.","主要值日人","Joy","帮手","Tom","her 指回 Joy。"],"人教版 PEP（三年级起点·新教材） · 四年级下册（资料 4 年级） 印刷第10页（PDF 第15页）"],
    [53,"english.pep-four-upper-original-action-not-title","区分英语看图回答中的职业名称和具体贡献",["Liu works as a ~driver~.","She ~takes us to school~.","职业","driver","具体贡献","school rides","职业名称和具体动作分开填。"],"人教版 PEP（三年级起点·新教材） · 四年级上册（资料 4 年级） 印刷第39页（PDF 第44页）"],
    [54,"english.pep-four-upper-original-family-job","区分英语家庭照片问答中的身份和职业",["That is my ~aunt~.","She works as a ~pilot~.","亲属关系","aunt","职业","pilot","两句指同一人物的不同身份。"],"人教版 PEP（三年级起点·新教材） · 四年级上册（资料 4 年级） 印刷第4页（PDF 第9页）"],
    [55,"english.pep-four-upper-original-family-service-table","把家庭志愿服务短文整理为人物、职业和行动",["Dad is a baker. He ~bakes for us~.","Mum is a teacher. She ~reads to us~.","Dad","bakes","Mum","reads","按给定服务行为作答，不能只猜职业。"],"人教版 PEP（三年级起点·新教材） · 四年级上册（资料 4 年级） 印刷第76页（PDF 第81页）"],
    [56,"english.pep-four-upper-original-shared-load","用 together 说明两人合做的一件家务",["Jo and I ~cook together~.","Later I ~wash up alone~.","共同完成","cook","独自完成","wash up","together 和 alone 是人数线索。"],"人教版 PEP（三年级起点·新教材） · 四年级上册（资料 4 年级） 印刷第2页（PDF 第7页）"],
    [57,"english.pep4-family-keep-drawn-room-and-action-in-the-same-picture-caption","分别看房间线索和人物动作再合成英文图注",["Mia is ~reading in bed~.","Tim is ~cooking in the kitchen~.","Mia","reading","Tim","cooking","地点帮助核实动作和人物。"],"人教版 PEP（三年级起点·新教材） · 四年级下册（资料 4 年级） 印刷第 20 页（国家平台第 25 图）"],
    [58,"english.read-night-work-and-who-benefits","从英语夜班故事说明谁提供了什么帮助",["At night ~Ed~ drives a bus.","~Flo~ serves a hot meal.","Ed","transport","Flo","food","根据具体动作判断所提供的帮助。"],"外研版小学英语（三年级起点·新教材） · 四年级下册（资料 4 年级） 印刷第 7 页（国家平台第 12 图）"],
    [59,"english.volunteer-role-match-skill-and-time","按服务需要、同伴本领和空闲时段做英语分工",["Jo can ~draw~ after school.","Amy can ~sing~ at noon.","放学后画画","Jo","中午唱歌","Amy","能做和有空两项都满足才合适。"],"人教版 PEP（三年级起点·新教材） · 四年级下册（资料 4 年级） 印刷第 81 页 "],
    [60,"english.beijing-five-lower-track-who-suggested-and-who-tried-a-study-tip","转述英语学习经验时分清谁建议和谁尝试",["~Sam suggested~ reading aloud.","~Ben tried~ it on Friday.","建议人","Sam","尝试者","Ben","it 代替建议中的活动。"],"北京版小学英语（平台教材） · 五年级下册（资料 5 年级） 印刷第 8 页（国家平台第 14 图）"],
    [61,"english.jieli5a-festival-choose-cleaning-writing-or-making-from-the-action-object","按人物和动作对象补出正确的进行时动词",["Ana is ~writing~ a note.","Jo is ~drawing~ a map.","Ana","writing","Jo","drawing","is 后保留动作的现在分词。"],"接力版小学英语（2022课标修订） · 五年级上册（资料 5 年级） 印刷第48页（国家平台第57图）"],
    [62,"english.jieli5a-jobs-distinguish-a-regular-job-from-what-someone-is-doing-now","区分询问职业和询问眼前正在进行的动作",["What does Sue ~do~? A chef.","What is she ~doing~? Reading.","询问职业","a chef","眼前活动","reading","问句中 does 和 is doing 分别提示职业与动作。"],"接力版小学英语（2022课标修订） · 五年级上册（资料 5 年级） 印刷第41页（国家平台第50图）"],
    [63,"english.jieli5a-jobs-keep-an-occupation-and-its-given-duty-with-the-same-person","把职业与明确给出的职责一起归给同一人",["A ~pilot~ flies the plane.","A ~guide~ shows visitors around.","pilot","flies a plane","guide","shows people round","看动作和对象是否同时匹配。"],"接力版小学英语（2022课标修订） · 五年级上册（资料 5 年级） 印刷第38页（国家平台第47图）"],
    [64,"english.jieli5a-life-answer-two-contrasting-questions-about-the-same-activity-card","对同一人物的两种活动猜测分别给准确简答",["Is Ben ~singing~? Yes, he is.","Is Ben ~dancing~? No, he isn't.","singing","Yes, he is.","dancing","No, he isn't.","同一人不代表两个猜测的回答相同。"],"接力版小学英语（2022课标修订） · 五年级上册（资料 5 年级） 印刷第51页（国家平台第60图）"],
    [65,"english.jieli5a-rev-distinguish-a-fast-start-from-the-actual-finish-in-a-fable","读多格故事时分清谁开始快、谁最后到达",["~Rob~ took an early lead.","~Max~ was the last to arrive.","起初领先","Rob","最后抵达","Max","early 和 last 分别限定开头和结尾。"],"接力版小学英语（2022课标修订） · 五年级上册（资料 5 年级） 印刷第28页（国家平台第37图）"],
    [66,"english.jieli5a-rev2-correct-a-family-job-chart-with-the-given-person-and-duty","核准人物与职责后只改错掉的职业字段",["~Ed~ makes bread at a bakery.","~Kay~ draws pictures for books.","Ed","baker","Kay","illustrator","工作内容是核对职业的依据。"],"接力版小学英语（2022课标修订） · 五年级上册（资料 5 年级） 印刷第58页（国家平台第67图）"],
    [67,"english.jieli5a-rev2-identify-a-seller-or-buyer-from-a-listed-street-action","从纸面交易记录辨认谁在卖和谁想买",["Mia: I want to ~sell~ my bike.","Ana: I want to ~buy~ it.","seller","Mia","buyer","Ana","buy 和 sell 对应交易两端。"],"接力版小学英语（2022课标修订） · 五年级上册（资料 5 年级） 印刷第57页（国家平台第66图）"],
    [68,"english.jieli5b-lex-record-ask-and-answer-by-speaker-and-the-direction-of-the-exchange","按消息走向分别记录谁 asks、谁 answers",["~Jim asks~, “Where is Tim?”","~May answers~, “At the shop.”","asks","Jim","answers","May","被问到的 Tim 不是这两句的说话人。"],"接力版小学英语（三年级起点·2018年第一版） · 五年级下册（资料 5 年级） 印刷第65页（国家平台第71图）"],
    [69,"english.jieli5b-review-resolve-who-sees-the-visitor-when-two-characters-are-named","两位人物接连出现时根据动作辨认代词",["~Dan~ led us. He held the map.","~Kim~ waved. She had the flag.","held the map","Dan","had the flag","Kim","结合上一句主语和后续动作核对指代。"],"接力版小学英语（三年级起点·2018年第一版） · 五年级下册（资料 5 年级） 印刷第57页（国家平台第63图）"],
    [70,"english.jieli5b-weekend-do-not-assign-an-activity-to-every-person-from-a-shared-weekend-title","小组过周末的标题下仍分别归属每个人报告的活动",["Our weekend: ~Leo~ went camping.","~Mia~ visited a farm.","Leo","camping","Mia","farm visit","共同的标题不表示所有人都做了每件事。"],"接力版小学英语（三年级起点·2018年第一版） · 五年级下册（资料 5 年级） 印刷第45页（国家平台第51图）"],
    [71,"english.pep5b11-change-p68","为运动会现场的两人配联合动作说明",["~Ken~ runs with the flag.","~Jo~ runs beside him.","持旗者","Ken","同行者","Jo","him 回指持旗人。"],"人教版 PEP（三年级起点·2011年课标） · 五年级下册（资料 5 年级） 印刷第 68 页（PDF 文件第 73 页）"],
    [72,"english.yilin-5l-afternoon-jobs","结合房间和时间读午后家务分工",["At two ~Lin~ sweeps the hall.","At three ~Jo~ cleans the kitchen.","2:00 · hall","Lin","3:00 · kitchen","Jo","时刻和房间都要与人物对应。"],"译林版小学英语（三年级起点，2014年第二版） · 五年级下册（资料 5 年级） 印刷第49页（国家平台图52）"],
    [73,"english.yilin-5u-share-lunch","辨别分享对话中谁给谁留了食物",["~I saved~ a bun for Jo.","She ~kept~ some milk for me.","留给 Jo","a bun","留给我","milk","换说话者视角时核对 for 后的人。"],"译林版小学英语（2024年审定） · 五年级上册（资料 5 年级） 印刷第73页（国家平台图74）"],
    [74,"english.beijing-six-lower-put-birth-year-and-occupation-in-the-right-lines","用英语把人物卡上的出生年份和职业写成两句",["Kim was ~born in 1985~.","She works as a ~writer~.","出生年份","1985","职业","writer","出生时间与现职用不同句式。"],"北京版小学英语（平台教材） · 六年级下册（资料 6 年级） 印刷第 13 页（国家平台第 17 图）"],
    [75,"english.fj6b-help-p12","说清要帮谁补哪一科",["I help ~May~ with science.","I help ~Max~ with art.","May","science","Max","art","help 后是帮助对象，with 后给出学科。"],"闽教版小学英语（三年级起点·陈维振主编） · 六年级下册（资料 6 年级） 印刷第 12 页（PDF 文件第 11 页，左页）"],
    [76,"english.fj6b-job-p36","从人物介绍分清职业和亲属关系",["My ~uncle~ is a cook.","My ~aunt~ is a teacher.","uncle","cook","aunt","teacher","按亲属找职业，也能反向核对。"],"闽教版小学英语（三年级起点·陈维振主编） · 六年级下册（资料 6 年级） 印刷第 36 页（PDF 文件第 23 页，左页）"],
    [77,"english.fj6b-job-p37","识别询问职业的句式",["~What do you do~? I teach.","~Where do you work~? At a school.","What do you do?","I teach.","Where do you work?","At a school.","一个问职业，另一个问地点。"],"闽教版小学英语（三年级起点·陈维振主编） · 六年级下册（资料 6 年级） 印刷第 37 页（PDF 文件第 23 页，右页）"],
    [78,"english.fj6b-job-p42","核对职业问答是否答到工作内容",["My ~job~ is to guide visitors.","I ~work in~ a park.","工作内容","guide visitors","地点","a park","问做什么时不能只答在哪里。"],"闽教版小学英语（三年级起点·陈维振主编） · 六年级下册（资料 6 年级） 印刷第 42 页（PDF 文件第 26 页，左页）"],
    [79,"english.fj6b-job-p77","从单元词汇中分辨职业和行动",["She is a ~singer~.","She ~sings~ at school.","职业词","singer","动作词","sings","后缀和句中位置都能提供线索。"],"闽教版小学英语（三年级起点·陈维振主编） · 六年级下册（资料 6 年级） 印刷第 77 页（PDF 文件第 43 页，右页）"],
    [80,"english.fj6b-phone-p33","转述电话中同学的分工",["Kim: ~I'll call~ the team.","Lee: ~I'll send~ the photos.","Kim","call","Lee","send photos","同样的 I'll 指向各自的说话人。"],"闽教版小学英语（三年级起点·陈维振主编） · 六年级下册（资料 6 年级） 印刷第 33 页（PDF 文件第 21 页，右页）"],
    [81,"english.fj6b-thanks-p25","从家庭场景找出惊喜的接受者",["We hid a gift for ~Gran~.","~Dad~ found a box to wrap it.","惊喜给谁","Gran","谁找盒子","Dad","区分帮忙准备和接受惊喜的人。"],"闽教版小学英语（三年级起点·陈维振主编） · 六年级下册（资料 6 年级） 印刷第 25 页（PDF 文件第 17 页，右页）"],
    [82,"english.fj6b-wish-p48","从重复问答中提取职业名称",["What does ~Amy~ do? A pilot.","What does ~Joe~ do? A cook.","Amy","pilot","Joe","cook","重复问句中主要看人名的变化。"],"闽教版小学英语（三年级起点·陈维振主编） · 六年级下册（资料 6 年级） 印刷第 48 页（PDF 文件第 29 页，左页）"],
    [83,"english.jieli6a-compare-two-places-in-one-party-scene","用同一时刻的英语画面说清谁在屋内准备、谁在屋外活动",["~Indoors~, Mia packs the food.","~Outside~, Ben plays ball.","Mia","packs food","Ben","plays ball","两人同时行动，地点不同。"],"接力版小学英语（2022课标修订） · 六年级上册（资料 6 年级） 印刷第1页（国家平台第10图）"],
    [84,"english.jieli6a-distinguish-career-day-placement-from-a-dream-job","分清英语职业体验的临时地点和未来愿望",["~Today~ I am at a farm.","I ~hope to become~ a vet.","临时地点","farm","未来职业","vet","体验的地点不能直接代替职业愿望。"],"接力版小学英语（2022课标修订） · 六年级上册（资料 6 年级） 印刷第7页（国家平台第16图）"],
    [85,"english.jieli6a-match-a-volunteer-shift-to-an-english-offer","根据志愿服务卡说清能在哪一班做什么",["~Early shift~: sort the books.","~Late shift~: guide visitors.","早班","sort books","晚班","guide visitors","任务需要和可参加的时段同时匹配。"],"接力版小学英语（2022课标修订） · 六年级上册（资料 6 年级） 印刷第48页（国家平台第57图）"],
    [86,"english.jieli6a-read-the-workplace-and-the-duty-as-separate-answers","从英语职业日访谈分别提取工作地点和所做的事",["I work at a ~museum~.","I ~design displays~.","工作地点","museum","工作内容","design displays","地点和职责应分别提取。"],"接力版小学英语（2022课标修订） · 六年级上册（资料 6 年级） 印刷第8页（国家平台第17图）"],
    [87,"english.job-initial-clue","用首字母和工作内容核对英文职业名",["~B~: I make bread.","~P~: I fly a plane.","B","baker","P","pilot","首字母和工作内容需要一致。"],"外研社版（主编：刘兆义）小学英语（平台教材） · 六年级下册（资料 6 年级） 印刷第 5 页（国家平台第 10 图，本册原图）"],
    [88,"english.match-offers-and-wants-in-a-barter-dialogue","用英语核对交换双方能提供和想得到的物品",["I can ~offer~ a toy car.","I would ~like~ a kite.","可提供","toy car","想得到","kite","offer 和 would like 给出交换方向。"],"人教版 PEP（三年级起点·新教材） · 六年级上册（资料 6 年级） 印刷第 48 页 "],
    [89,"english.pep-six-upper-original-event-roles","区分参赛者、志愿者和观众做的事",["~Runners~ wear numbers.","~Fans~ cheer from the seats.","runners","wear numbers","fans","cheer","把现场角色和明确动作配对。"],"人教版 PEP（三年级起点·新教材） · 六年级上册（资料 6 年级） 印刷第18页（PDF 第23页）"],
    [90,"english.she54-six-lower-distinct-host-update","用英语将来问答订正活动分工表",["Who ~will speak~? Jo will.","Who ~will film~? Lee will.","Jo","speak","Lee","film","简答中的 will 后省略了问句的动作。"],"沪教版初中英语（五四学制·新教材） · 六年级下册（资料 6 年级） 印刷第11页（PDF 第18页）"],
    [91,"english.she54-six-lower-distinct-person-evidence","在英文人物图片和资料卡之间核实身份与贡献",["~Dee~ designed the hall.","~Dan~ painted the walls.","Dee","designer","Dan","painter","根据明确贡献复核身份。"],"沪教版初中英语（五四学制·新教材） · 六年级下册（资料 6 年级） 印刷第73页（PDF 第80页）"],
    [92,"english.she54-six-upper-distinct-photo-speaker","根据英文家庭合照问答判断人物身份和拍照人",["This is my ~brother~ Jay.","~Mum~ took the photo.","照片人物","Jay","拍摄人","Mum","出现在照片里的人和按快门的人可以不同。"],"沪教版初中英语（五四学制·新教材） · 六年级上册（资料 6 年级） 印刷第31页（PDF 第40页）"],
    [93,"english.team-work-handoff-after-verification","用英语记录工作已完成的部分和下一位同伴要接手的任务",["~I finished~ the sketch.","~May will~ add colour.","已完成","sketch","待接手","colour","时态和人名分别核实。"],"人教版 PEP（三年级起点·新教材） · 六年级上册（资料 6 年级） 印刷第 22 页 "],
    [94,"english.use-the-byline-and-my-or-our-to-identify-the-writers-relationship","用英语校报署名和称谓判断作者与报道人物的关系",["By ~Lee~, a pupil in Class 2.","My teacher, ~Ms Yu~, led the walk.","作者","Lee","报道人物","Ms Yu","署名给出作者，my teacher 交代二人关系。"],"人教版 PEP（三年级起点·新教材） · 六年级上册（资料 6 年级） 印刷第44页（国家平台第49图）"],
    [95,"english.yilin-6u-next-run","听清上次捡跑的收获和下次的分工",["Last time we ~collected ten cans~.","Next time ~I will count~ them.","上回收获","ten cans","下回分工","count cans","last 和 next 对应不同活动记录。"],"译林版小学英语（2024年审定） · 六年级上册（资料 6 年级） 印刷第64页（国家平台图65）"],
    [96,"english.yilin-6u-walk-home","区分街道清扫和陪伴回家的两种帮助",["~Jo~ cleaned the street.","~Max~ walked Gran home.","Jo","cleaning","Max","walking with Gran","walk someone home 指陪人回家。"],"译林版小学英语（2024年审定） · 六年级上册（资料 6 年级） 印刷第61页（国家平台图62）"],
    [97,"english.fltrp-seven-lower-distinct-shared-goal","用英语团队成员的原话解释共同目标和协作",["Our ~goal~ is a class play.","We'll ~share~ the acting and writing.","共同目标","class play","协作方式","share tasks","目标与怎样分工分开说明。"],"外研版初中英语（新教材） · 七年级下册（资料 7 年级） 印刷第29页（国家平台第34图）"],
    [98,"english.fltrp-seven-lower-distinct-take-over","根据英语活动交接情境判断 take over 后谁负责",["~Sam~ is on duty until noon.","~Mia~ takes over at noon.","午前","Sam","中午接手","Mia","until 标明交接前的时间界限。"],"外研版初中英语（新教材） · 七年级下册（资料 7 年级） 印刷第111页（国家平台第116图）"],
    [99,"english.fltrp-seven-upper-distinct-hobby-clue","依据英文人物活动线索辨认爱好而非职业",["I ~work as~ a cook.","I paint ~for fun~.","职业","cook","爱好","painting","for fun 提示休闲爱好。"],"外研版初中英语（新教材） · 七年级上册（资料 7 年级） 印刷第31页（国家平台第36图）"],
    [100,"english.fltrp-seven-upper-distinct-music-team","用英文合作故事说明不同爱好怎样变成共同表演",["Jo loves music. She ~sang~.","Lee likes drama. He ~acted~.","Jo","sang","Lee","acted","各自的爱好支持不同的演出分工。"],"外研版初中英语（新教材） · 七年级上册（资料 7 年级） 印刷第33页（国家平台第38图）"],
    [101,"english.fltrp-seven-upper-distinct-support-balance","分清英语家书里孩子要做的事和家长给的支持",["I will ~practise~ every day.","Dad will ~listen and help~.","孩子","practise","爸爸","listen","核对家书里谁负责练习，谁提供支持。"],"外研版初中英语（新教材） · 七年级上册（资料 7 年级） 印刷第26页（国家平台第31图）"],
    [102,"english.fltrp-seven-upper-distinct-tribute-voice","在英语访谈文字稿中区分主持人介绍与受访者追忆",["Host: ~Meet our guest~, Lin.","Lin: ~I remember~ my first race.","主持人","introduces Lin","受访者","recalls a race","开场介绍和个人回忆有不同的说话人。"],"外研版初中英语（新教材） · 七年级上册（资料 7 年级） 印刷第116页（国家平台第121图）"],
    [103,"english.fltrp-wusi-seven-lower-distinct-hero-interview","从英语采访文字分清英雄事例和受访者的评价",["She ~shared her food~.","I think she was ~generous~.","行动","shared food","评价","generous","评价可由具体行为支撑。"],"外研版初中英语（五四学制·新教材） · 七年级下册（资料 7 年级） 印刷第59页（国家平台第65图）"],
    [104,"english.fltrp-wusi-seven-lower-distinct-service-audience","从英语人物报道核对宣讲者、听众与活动内容",["~Jo~ spoke about the river.","~Pupils~ listened and asked questions.","宣讲人","Jo","听众","pupils","说话与听讲体现不同角色。"],"外研版初中英语（五四学制·新教材） · 七年级下册（资料 7 年级） 印刷第106页（国家平台第112图）"],
    [105,"english.fltrp-wusi-seven-upper-distinct-biography-order","选择英文人物小传中概述身份与叙述成就的材料",["She was ~an engineer~.","She designed ~a new bridge~.","身份","engineer","成就","new bridge","人物身份与其所做的贡献分别登记。"],"外研版初中英语（五四学制·新教材） · 七年级上册（资料 7 年级） 印刷第29页（国家平台第34图）"],
    [106,"english.fltrp-wusi-seven-upper-distinct-life-stages","从英文传记中的阶段词还原人物求学与职业经历",["As a student, Jo studied ~art~.","Later she designed ~books~.","学习阶段","art","工作阶段","book design","按时间标记追溯经历。"],"外研版初中英语（五四学制·新教材） · 七年级上册（资料 7 年级） 印刷第102页（国家平台第107图）"],
    [107,"english.sflep-seven-upper-separate-a-school-vlog-outline-from-a-task-list","给英语校园短片区分内容提纲和成员分工",["Our film is about ~campus trees~.","~Max~ will be the camera operator.","短片主题","campus trees","摄影成员","Max","内容提纲回答拍什么，分工回答谁来拍。"],"沪外教版初中英语（平台教材） · 七年级上册（资料 7 年级） 印刷第 17 页（国家平台第 24 图）"],
    [108,"english.yilin-seven-lower-distinct-neighbour-profile","从英语邻里介绍对齐人物、职业与工作地点",["Jo is a cook at the ~hotel~.","May is a guide at the ~museum~.","Jo · cook","hotel","May · guide","museum","从同一句取人物、职业和工作地点。"],"译林版初中英语（新教材） · 七年级下册（资料 7 年级） 印刷第19页（国家平台第20图）"],
    [109,"english.yilin-seven-lower-distinct-volunteer-map","按英语社区服务图核对志愿者、服务对象和任务",["~Tao~ reads books to children.","~Lan~ carries bags for visitors.","Tao","helps children","Lan","helps visitors","受益者分别在 to 和 for 后。"],"译林版初中英语（新教材） · 七年级下册（资料 7 年级） 印刷第21页（国家平台第22图）"],
    [110,"english.yilin-seven-upper-distinct-chore-benefit","在英语值日短文中关联具体分工与学到的本领",["I ~sorted the books~ on duty.","I learnt to ~use the index~.","值日任务","sort books","学会的本领","use the index","learnt to 引出学习收获。"],"译林版初中英语（新教材） · 七年级上册（资料 7 年级） 印刷第52页（国家平台第53图）"],
    [111,"english.distinguish-reading-the-book-from-watching-its-film-in-a-conversation","从英语对话核对谁读过原著、谁看过改编",["Ada: I ~read the book~.","Ray: I ~saw the film~.","Ada","book","Ray","film","两人接触的作品版本不同。"],"人教版初中英语（新教材） · 八年级下册（资料 8 年级） 印刷第 64 页"],
    [112,"english.fltrp-eight-lower-distinct-future-reason","按英语职业写作提纲分清岗位职责和出现原因",["The job is to ~guide visitors~.","It began because ~visits grew~.","职责","guide visitors","设岗原因","more visits","because 后解释岗位出现的原因。"],"外研版初中英语（新教材） · 八年级下册（资料 8 年级） 印刷第15页（国家平台第20图）"],
    [113,"english.fltrp-eight-lower-distinct-job-guest","按英语职业采访的嘉宾卡区分职责和工作感受",["I ~design costumes~ for the show.","I find the work ~exciting~.","工作职责","design costumes","自身感受","exciting","动作和对工作的感受分栏记录。"],"外研版初中英语（新教材） · 八年级下册（资料 8 年级） 印刷第101页（国家平台第106图）"],
    [114,"english.fltrp-eight-lower-distinct-job-scenes","从工作场景和工具配对英语职业名称",["I use an oven at a ~bakery~.","I use a lens at a ~photo studio~.","bakery","baker","photo studio","photographer","同时核对场所和工具。"],"外研版初中英语（新教材） · 八年级下册（资料 8 年级） 印刷第3页（国家平台第8图）"],
    [115,"english.fltrp-eight-lower-distinct-shared-goal","从英语团队场景辨认共同目标和分工",["For our play, ~Ben~ writes lines.","~Joy~ makes the costumes.","Ben","script","Joy","costumes","两种职责共同服务于演出。"],"外研版初中英语（新教材） · 八年级下册（资料 8 年级） 印刷第35页（国家平台第40图）"],
    [116,"english.job-duty-object","根据英文职责中的动作和对象辨认职业",["I ~fly planes~.","My sister ~writes novels~.","I","pilot","my sister","novelist","从工作动作及其宾语辨认职业。"],"科普版初中英语（平台教材） · 八年级上册（资料 8 年级） 印刷第 2 页（国家平台第 11 图，本册原图）"],
    [117,"english.kepu8-lower-attribute-help-in-a-monologue","从英语独白中分辨帮助者与受益者",["~Mina~ carried my box.","~I~ thanked her afterwards.","帮助者","Mina","受益者","I","独白中 I 指说话人。"],"科普版初中英语（2022课标修订） · 八年级下册（资料 8 年级） 印刷第 3 页（PDF 文件第 12 页）"],
    [118,"english.ljpep-eight-upper-distinct-reciprocal-lessons","从英语对话中的相互提议判断谁教谁哪项本领",["Jo: I can teach you to ~skate~.","Lee: I can show you how to ~cook~.","Jo teaches","skating","Lee teaches","cooking","两人交换技能，说话人分别是教的一方。"],"鲁教人教版初中英语（五四学制·新教材） · 八年级上册（资料 8 年级） 印刷第4页（国家平台第13图）"],
    [119,"english.pep-eight-lower-distinct-hobby-exchange","在英文爱好对话中追踪交换学习时谁教谁",["Ken: Can you teach me ~chess~?","Sam: Yes. Can you teach me ~art~?","Ken teaches","art","Sam teaches","chess","问句中请求者是学习者，you 是拟请的老师。"],"人教版初中英语（新教材） · 八年级下册（资料 8 年级） 印刷第4页（PDF 第13页）"],
    [120,"english.sflep-eight-upper-trace-changing-confidence-by-tone","结合英语语气和措辞判断说话人对职业目标的信心变化",["At first: ~Maybe~ I can teach.","Now: ~I'm sure~ I can teach.","起初","uncertain","现在","confident","关注表达确定程度的词。"],"沪外教版初中英语（平台教材） · 八年级上册（资料 8 年级） 印刷第 30 页（国家平台第 37 图）"],
    [121,"english.she-eight-lower-distinct-belief-action","在英语人物小传中用实际行动核对人物的主张",["Amy says ~we should share~.","She ~lends books~ every week.","主张","share","行动","lend books","具体行动可以核对人物的主张。"],"沪教版初中英语（五四学制·新教材） · 八年级下册（资料 8 年级） 印刷第10页（国家平台第17图）"],
    [122,"english.she54-eight-upper-distinct-interest-career","串联英文人物自述中的早期兴趣、主动学习和职业选择",["As a child I loved ~stars~.","I studied space and became ~a pilot~.","早期兴趣","stars","职业","pilot","学习经历连接起兴趣和后来的职业。"],"沪教版初中英语（五四学制·新教材） · 八年级上册（资料 8 年级） 印刷第41页（PDF 第48页）"],
    [123,"english.yilin-eight-lower-practice-programme-place","在英语志愿项目介绍中对应招募对象、地区与岗位",["We need ~readers~ in East Town.","We need ~guides~ in West Town.","East Town","readers","West Town","guides","招募岗位的地区条件不同。"],"译林版初中英语（新教材） · 八年级下册（资料 8 年级） 印刷第87页（国家平台第88图）"],
    [124,"english.yilin-eight-lower-service-branch","在英语公益项目图中分开直接服务与培训支持",["~Amy~ gives tours to visitors.","~Lee~ trains new guides.","直接服务","Amy","培训支持","Lee","训练服务人员与直接接待游客是两种分工。"],"译林版初中英语（新教材） · 八年级下册（资料 8 年级） 印刷第96页（国家平台第97图）"],
    [125,"english.bnu-nine-upper-tell-audience-sign-up-from-speaker-entry","区分英文比赛通知中选手的任务和观众的入场要求",["~Players~ must bring a ball.","~Visitors~ must show a ticket.","players","bring a ball","visitors","show a ticket","两条要求有不同适用对象。"],"北师大版英语（平台教材） · 九年级上册（资料 9 年级） 印刷第 14 页（国家平台第 21 图）"],
    [126,"english.pep-nine-upper-distinct-multiple-careers","根据英文人物档案保留并列的职业身份",["Jo ~writes stories~.","She also ~paints pictures~.","writes stories","writer","paints pictures","painter","also 表示同一人的另一项职业活动。"],"人教版初中英语（新教材） · 九年级上册（资料 9 年级） 印刷第12页（PDF 第21页）"],
    [127,"english.sflep-nine-upper-ask-why-before-proposing-a-change-of-team-roles","在英语团队讨论中先礼貌追问原因再提出分工调整",["First: ~Could you tell me why~?","Then: ~Shall we swap jobs~?","礼貌追问","ask why","调整分工","swap jobs","先弄清原因，再提调整建议。"],"沪外教版英语（平台教材） · 九年级上册（资料 9 年级） 印刷第 143 页（国家平台第 150 图）"],
    [128,"english.sflep-nine-upper-attribute-teamwork-evidence-to-distinct-roles","按教练、队员和支持人员归属英语团队报道中的贡献",["The ~coach~ planned the race.","The ~team~ ran together.","coach","planning","team","running","核对教练和队员的不同贡献。"],"沪外教版英语（平台教材） · 九年级上册（资料 9 年级） 印刷第 133 页（国家平台第 140 图）"],
    [129,"english.sh9-better-me-distinguish-a-responsibility-phrase-from-a-relationship-idiom","用场景辨认英语短语说的是职责还是关系",["I am ~in charge of~ this group.","I am ~a friend of~ Sam.","工作职责","in charge of","人际关系","a friend of","相同的 of 不能决定整个短语的意思。"],"沪教版初中英语（2022课标修订） · 九年级上册（资料 9 年级） 印刷第55页（国家平台第62图）"],
    [130,"english.sh9-family-reconcile-individual-and-shared-chores-in-a-simulated-dialogue","在纸面模拟英语对话中更新个人家务和共同任务",["~I'll~ take out the rubbish.","~We'll~ wash the car together.","个人任务","take out rubbish","共同任务","wash the car","代词和 together 给出人员范围。"],"沪教版初中英语（2022课标修订） · 九年级上册（资料 9 年级） 印刷第40页（国家平台第47图）"],
    [131,"english.sh9-great-file-an-english-podcast-s-person-field-and-contribution-field-separately","按英语人物讲稿核对职业与具体成果",["As an ~architect~, Jo planned a hall.","As a ~writer~, Ed published a book.","architect","hall plan","writer","book","把成果和职业放回同一句。"],"沪教版初中英语（2022课标修订） · 九年级上册（资料 9 年级） 印刷第8页（国家平台第15图）"],
    [132,"english.shanghai-wusi-nine-upper-distinct-notes","整理英文职业采访时区分工作内容与喜欢它的原因",["I ~repair bikes~.","I love the job because I ~help people~.","工作内容","repair bikes","喜欢的原因","help people","because 后解释原因。"],"沪教版初中英语（五四学制·新教材） · 九年级上册（资料 9 年级） 印刷第26页（国家平台第33图）"],
    [133,"english.trace-restoration-work-and-results-in-an-english-profile","用英语人物报道区分困难、长期行动和已核结果",["For years she ~planted trees~.","The latest count showed ~80 trees~.","长期行动","planting","已核记录","80 trees","行动持续时间和最终核查结果不能合并。"],"译林版初中英语（新教材） · 九年级上册（资料 9 年级） Unit 4 "],
    [134,"english.give-simple-preference-reason-with-because","用 because 把个人喜好和具体理由连起来",["宁静/喜欢公园","because/reason","I like the park","~because~ it's quiet.","Quietness is the reason.","Liking the park makes it quiet.","because 后说明喜好的理由。图中从原因指向感受。"],"冀教版小学英语（2024年审定） · 三年级上册（资料 3 年级） 字母表 "],
    [135,"english.beijing-six-lower-wait-for-the-landmark-before-turning","从 until 和 when 指路句找出走到哪里才该转弯",["到达桥头/右转","until/time","Go straight ~until~ you reach the bridge.","Turn right ~when~ you get there.","Turn at the bridge.","Turn before reaching the bridge.","在桥头结束直行，到达这一地点时转弯。"],"北京版小学英语（平台教材） · 六年级下册（资料 6 年级） 印刷第 52 页（国家平台第 56 图）"],
    [136,"english.although-until-so-that-relation-and-order","在成长经历中用 although、until 和 so that 表明正确关系",["坚持练习/争取入选","so that/goal","I kept practising","~so that~ I could join the team.","Joining was the goal.","Joining had already happened.","so that 在此引出目的，是否入选仍需后文。"],"人教版初中英语（新教材） · 八年级下册（资料 8 年级） 印刷第25页"],
    [137,"english.connect-english-friendship-ideas-with-and-but-because","用 and、but 和 because 说明做法、差异和原因",["喜欢画画/参加社团","because/reason","I joined the club","~because~ I like drawing.","Drawing explains the choice.","Joining caused the original preference.","这里说明原因。添加信息常用 and，表达反差常用 but。"],"外研版小学英语（三年级起点·新教材） · 五年级上册（资料 5 年级） Unit 3 Happy together "],
    [138,"english.fltrp-seven-upper-distinct-extra-versus-result","区分英语补充信息与结果连接语",["开始下雪/比赛推迟","as a result/result","Snow began to fall.","~As a result~, the game was delayed.","The delay was a consequence.","The delay caused the snow.","as a result 引出后果，不能读成简单补充。"],"外研版初中英语（新教材） · 七年级上册（资料 7 年级） 印刷第132页（国家平台第137图）"],
    [139,"english.fltrp-wusi-seven-lower-distinct-regardless-choice","用英文 no matter whether 保留两种情况下都成立的结论",["晴天或雨天/都开放","whether/rule","~No matter whether~ it rains or shines,","the library stays open.","Both cases have the same outcome.","The library opens only in sunshine.","图中合并两种条件，结论保持不变。"],"外研版初中英语（五四学制·新教材） · 七年级下册（资料 7 年级） 印刷第96页（国家平台第102图）"],
    [140,"english.bnu8l-preserve-the-reason-when-switching-between-for-and-so","换用 for 或 so 时让原因和结果保持同一方向",["太晚/离开","for/reason","We left,","~for~ it was late.","It was late, so we left.","We left, so it became late.","改用 so 时将原因移到前面，事件之间的因果方向不变。"],"北师大版初中英语（2022课标修订） · 八年级下册（资料 8 年级） 印刷第73页（国家平台第79图）"],
    [141,"english.connect-two-english-clauses-by-addition-contrast-choice-or-result","按关系选择英语并列连词",["想参加/没有时间","but/contrast","I wanted to join,","~but~ I had no time.","The second part contrasts with my wish.","The second part confirms I joined.","but 提醒后半句与愿望存在反差。"],"外研版初中英语（五四学制·新教材） · 八年级上册（资料 8 年级） 印刷第 6 页 "],
    [142,"english.fltrp-eight-lower-distinct-story-lead","用英语过渡语把讨论引入个人经历",["讨论观点/个人例子","example/example","Practice can help.","~For example~, I now read faster.","My experience illustrates the point.","The second part introduces an unrelated topic.","从一般观点过渡到个人实例，例子应回应原观点。"],"外研版初中英语（新教材） · 八年级下册（资料 8 年级） 印刷第27页（国家平台第32图）"],
    [143,"english.sh8-imagine-edit-because-and-because-of-while-preserving-the-same-reason","改写 because 与 because of 时保持理由及指向",["下雨/取消野餐","because/reason","We cancelled the picnic","~because~ it rained.","We cancelled it because of the rain.","The picnic caused the rain.","把从句 it rained 改成名词短语 the rain，因果方向不变。"],"沪教版初中英语（2022课标修订） · 八年级下册（资料 8 年级） 印刷第121页（国家平台第128图）"],
    [144,"english.she54-eight-upper-distinct-club-reasons","用 since 引出适合社团的理由并分清因果方向",["喜欢唱歌/推荐合唱团","since/reason","~Since~ you like singing,","why not join the choir?","Your interest supports the suggestion.","The suggestion proves you joined.","这里 since 解释推荐理由，没有引出某年某月。"],"沪教版初中英语（五四学制·新教材） · 八年级上册（资料 8 年级） 印刷第77页（PDF 第84页）"],
    [145,"english.she54-eight-upper-distinct-proposal-parallel","按地点或做法组织英文节水倡议并保持并列句式",["第一项关水/第二项报告","and/add","~Turn off~ unused taps","~and report~ leaks.","Both verbs introduce actions.","The sentence lists two places.","沿原句顺序检查两项行动的动词形式是否平行。"],"沪教版初中英语（五四学制·新教材） · 八年级上册（资料 8 年级） 印刷第15页（PDF 第22页）"],
    [146,"english.yilin-eight-lower-until-return","借 not ... until 确定英语否定状态的终点",["到八点/开始表演","not until/time","The show did ~not~ begin","~until~ eight.","The show started at eight.","The show ended at eight.","否定的是八点前已经开始，八点是等待的终点。"],"译林版初中英语（新教材） · 八年级下册（资料 8 年级） 印刷第150页（国家平台第151图）"],
    [147,"english.yilin-eight-upper-distinct-conjunction-function","根据英语分句之间的关系区分并列、转折和结果",["努力/仍失利","but/contrast","We tried hard,","~but~ we lost.","The ending contrasts with our effort.","The ending adds another victory.","结合努力和失利的反差区分转折与并列。"],"译林版初中英语（新教材） · 八年级上册（资料 8 年级） 印刷第164页（国家平台第165图）"],
    [148,"english.fltrp-nine-upper-distinct-no-matter","用 no matter what 读出英语故事中不随物品改变的结果",["任意礼物/都很珍惜","no matter/rule","~No matter what~ you give her,","she will treasure it.","The result is the same for any gift.","There is only one acceptable gift.","no matter what 保留多种可能，结论保持不变。"],"外研版初中英语（新教材） · 九年级上册（资料 9 年级） 印刷第128页（国家平台第134图）"],
    [149,"english.shanghai-wusi-nine-upper-distinct-sentence-mix","按照意思把英语职业志向的短句连成复合句",["喜欢教学/想当老师","because/reason","I want to be a teacher","~because~ I love teaching.","My interest explains my goal.","I became a teacher before I had this goal.","because 应把兴趣引入为职业选择的理由。"],"沪教版初中英语（五四学制·新教材） · 九年级上册（资料 9 年级） 印刷第31页（国家平台第38图）"],
    [150,"english.compare-two-classmates-on-the-same-feature","按同一方面比较两张英文同伴卡",["Max/Sue","Hobby/Sport","drawing/tennis","drawing/running","Both like drawing.","Both play tennis.","同看爱好一栏，不能混入各自运动。"],"沪教版初中英语（五四学制·新教材） · 六年级下册（资料 6 年级） 印刷第 2 页（国家平台第 10 图，本册原图）"],
    [151,"english.farm-observation-chart-keep-conditions","读两条英语种植观察记录并指出能否直接比较",["Plant A/Plant B","Days/Height","5/10 cm","8/12 cm","The observation periods differ.","Both grew for five days.","时间长度不同，不能直接用末高判断谁长得更快。"],"外研版小学英语（三年级起点·新教材） · 四年级下册（资料 4 年级） 印刷第 46 页 "],
    [152,"english.pep-four-upper-original-visible-difference","用英文说出合照中能确认的差异",["Left/Right","Visible hat/Name","yes/unknown","no/unknown","Only the left person wears a hat.","Only the right person wears a hat.","合照能确认帽子，不能凭外形补姓名。"],"人教版 PEP（三年级起点·新教材） · 四年级上册（资料 4 年级） 印刷第14页（PDF 第19页）"],
    [153,"english.compare-seasonal-perspectives-on-one-event","比较同一季节事件对两种生活活动的不同影响",["Walk/Boat trip","Result/Weather","cancelled/rain","delayed/rain","The walk was cancelled.","Both activities were cancelled.","同一场雨对两项活动影响不同。"],"人教版 PEP（三年级起点·新教材） · 五年级下册（资料 5 年级） 印刷第 89 页 "],
    [154,"english.beijing-six-upper-find-a-shared-readership-across-genres","读英文作家介绍找出体裁不同作品的共同读者",["Book A/Book B","Readers/Genre","children/fiction","children/poems","Both books are for children.","Both books are poetry.","读者相同，体裁仍然可以不同。"],"北京版小学英语（平台教材） · 六年级上册（资料 6 年级） 印刷第 53 页（国家平台第 60 图）"],
    [155,"english.energy-use-record-compare-like-for-like","根据英文用能记录在相同条件下比较消耗",["Lamp A/Lamp B","Energy/Time","8 Wh/1 hour","12 Wh/1 hour","A uses less energy in an hour.","B uses less energy in an hour.","相同使用时间下比较耗能，数值差为 4 Wh。"],"人教版 PEP（三年级起点·新教材） · 六年级上册（资料 6 年级） 印刷第 66 页 "],
    [156,"english.fj6b-plot-p72","比较得到的东西和新的要求",["First/Next","Request/Received","a pen/a pen","a bag/nothing yet","The next request is for a bag.","A bag has already arrived.","新提出的要求还没有变成实物。"],"闽教版小学英语（三年级起点·陈维振主编） · 六年级下册（资料 6 年级） 印刷第 72 页（PDF 文件第 41 页，左页）"],
    [157,"english.she54-six-lower-distinct-pictured-difference","按同一个外貌特征比较两名同学",["Mo/Jan","Hair/Height","curly/140 cm","straight/140 cm","Mo has curly hair.","Their hair is the same.","判断发型看 Hair，不用身高代替。"],"沪教版初中英语（五四学制·新教材） · 六年级下册（资料 6 年级） 印刷第3页（PDF 第10页）"],
    [158,"english.she54-six-upper-distinct-city-contrast","用相同栏目比较英文城市介绍中的交通和食物",["Town A/Town B","Travel/Food","tram/fish","bus/fish","The food matches. Travel differs.","Both use trams.","交通与饮食要分别对齐，不能跨栏。"],"沪教版初中英语（五四学制·新教材） · 六年级上册（资料 6 年级） 印刷第101页（PDF 第110页）"],
    [159,"english.she54-seven-upper-distinct-compare-features","沿英文特征表的同一行比较两件物品",["Bag A/Bag B","Capacity/Price","8 L/£12","12 L/£8","B holds four litres more.","A holds four litres more.","注意两栏中相似的数字，容量只看升数。"],"沪教版初中英语（五四学制·新教材） · 七年级上册（资料 7 年级） 印刷第21页（PDF 第30页）"],
    [160,"english.she54-seven-upper-distinct-river-compare","从英文双河比较图中区分各自流向和共同影响",["North river/South river","Direction/Benefit","east/water","south/water","The two rivers flow in different directions.","Both flow east.","水资源作用相同，流向分别读。"],"沪教版初中英语（五四学制·新教材） · 七年级上册（资料 7 年级） 印刷第100页（PDF 第109页）"],
    [161,"english.she54-eight-upper-distinct-compare-city-notes","从英语地名与景点词表中选出可和家乡平行比较的信息",["My town/York","Landmark/Route","a tower/road","city walls/rail","A tower and walls are both landmarks.","A tower and rail are both routes.","示例指南中地标与地标对应，出行路线放在另一栏。"],"沪教版初中英语（五四学制·新教材） · 八年级上册（资料 8 年级） 印刷第103页（PDF 第110页）"],
    [162,"english.yilin-eight-lower-city-columns","对读两城英文导览时按相同字段找共同点",["Port A/Port B","Transport/Attraction","ferry/tower","ferry/park","Both guides mention ferries.","Both list a tower.","在同一交通栏目里找共同点。"],"译林版初中英语（新教材） · 八年级下册（资料 8 年级） 印刷第24页（国家平台第25图）"],
    [163,"english.yilin-eight-upper-distinct-opposite-season","对照英语季节明信片理解同月不同地点的季节差异",["Card A/Card B","Season/Month","summer/July","winter/July","Same month, different seasons.","July always means summer everywhere.","按同月比较两地资料，避免把一地情况扩大到所有地点。"],"译林版初中英语（新教材） · 八年级上册（资料 8 年级） 印刷第139页（国家平台第140图）"],
    [164,"english.she54-nine-lower-same-measure","用 the same 加名词说明英文数据中到底哪一项相等",["Wall A/Wall B","Height/Width","2 m/3 m","2 m/4 m","They have the same height.","They have the same width.","the same 后面的名词必须对应数值相等的那一项。"],"沪教版初中英语（五四学制·2013年审定） · 九年级下册（资料 9 年级） 印刷第41页（PDF 第51页）"]
  ];
  for(const [index,id,title,data,ref] of lessons){
    const [key,init]=selectors[index], [prompt,controls,scene]=init(index,data);
    lab(id,title,'lessons-886-'+key+'-'+id.slice(8),prompt,controls,'核对英文证据',(values,show)=>{
      const [art,spoken,caption,proof]=scene(...values.map(v=>f(v,7)),show);
      return [art,spoken+'\n'+caption,proof+' ｜ '+ref];
    });
    if(labs[id])englishPlayback880(labs[id],controls[0]);
  }
  return labs;
})();
