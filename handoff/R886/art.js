// Original classroom scenes. No personal data collection or external requests.
const art886Labs=(()=>{
  const {labs,lab,range:R,choose:C,ink,jade,teal,mint,blue,sky,ochre,gold,orange,ivory,paper,
    rect:b,dot:d,line:l,path:p,txt:t,place:at,repeat:r,tap,drag,grip,tree,person}=projectLabKit('art886');
  const deep='#124663',dark='#113047',sea='#87cddd',lake='#267d9c',leaf='#8cc76f',pine='#226855',grass='#529b60',soil='#a06543',sand='#ecd097',foam='#e6f5f4',
    plum='#7d5395',violet='#cdb1e5',lilac='#eae0f5',coral='#db795e',rose='#b53f51',pink='#f4a6a0',blush='#ffe4da',blood='#b83349',steel='#56828e';
  const f=(x,n=2)=>+x.toFixed(n),sin=a=>Math.sin(a*Math.PI/180),cos=a=>Math.cos(a*Math.PI/180),sum=a=>a.reduce((x,y)=>x+y,0),clamp=(x,a,z)=>Math.max(a,Math.min(z,x));
  const oval=(x,y,w,h,c,s='none',sw=1)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+w+'" ry="'+h+'" fill="'+c+'" stroke="'+s+'" stroke-width="'+sw+'"/>';
  const fade=(k,s)=>'<g opacity="'+k+'">'+s+'</g>';
  const size=(s,w,max)=>Math.min(max,w/[...String(s)].reduce((a,c)=>a+(/[^\x00-\xff]/.test(c)?1.04:c===' '?.36:.69),0));
  const T=(x,y,s,w=130,c=ink,h=14)=>t(x,y,s,c,size(s,w,h));
  const tag=(x,y,s,w=112,c=paper,h=ink)=>b(x-w/2,y-12,w,25,c,8)+T(x,y+5,s,w-9,h);
  const field=(color=foam)=>b(0,0,360,200,color,0);
  const box=(x,y,w,h,c=paper)=>b(x+1,y+2,w,h,'#1048661d',10)+b(x,y,w,h,c,10);
  const press=(i,k,n,x,y,s,w)=>tap(i,k,b(x-w/2,y-14,w,28,n===k?gold:paper,8,n===k?ochre:'#a3c5c7',1)+T(x,y+5,s,w-7));
  const tabs=(i,n,labels,y=180,x=8,w=344)=>labels.map((s,k)=>press(i,k,n,x+(k+.5)*w/labels.length,y,s,w/labels.length-5)).join('');
  const rail=(i,n,min,max,y=179,x=27,w=306)=>l(x,y,x+w,y,'#abc8ca',5)+l(x,y,x+(n-min)*w/(max-min),y,teal,5)+grip(x+(n-min)*w/(max-min),y,i,w/(max-min));
  const knob=(i,x,y,u,vertical=false)=>drag(i,at(x,y,d(0,2,14,'#162e3930')+d(0,0,12,gold,ink,1.6)+p('M-3 -4L-7 0L-3 4M3 -4L7 0L3 4','none',ink,2)+d(0,0,21,'transparent'),1,vertical?90:0),u,vertical);
  const arrow=(x,y,a,z,c=rose,w=2.6)=>l(x,y,a,z,c,w)+at(a,z,p('M0 0L-10 -5L-8 0L-10 5Z',c),1,Math.atan2(z-y,a-x)*180/Math.PI);
  const grid=(x,y,w,h,n=4,m=3)=>r(n+1,j=>l(x+j*w/n,y,x+j*w/n,y+h,'#679ca750',1))+r(m+1,j=>l(x,y+j*h/m,x+w,y+j*h/m,'#679ca750',1));
  const layer=(x,y,rx,ry,c,accent)=>oval(x,y+ry*.08,rx,ry,accent)+oval(x,y,rx*.986,ry*.978,c)+fade(.44,oval(x-rx*.23,y-ry*.36,rx*.62,ry*.42,paper));
  const lens=(id,x,y,radius,art,color=foam)=>at(x,y,d(0,2,radius+4,dark)+d(0,0,radius+2,sea,deep,1.5)+d(0,0,radius,color)+
    '<defs><clipPath id="a886-'+id+'"><circle cx="0" cy="0" r="'+radius+'"/></clipPath></defs><g clip-path="url(#a886-'+id+')">'+art+'</g>'+
    d(0,0,radius,'none',deep,1.3)+p('M'+(-radius*.81)+' '+(-radius*.45)+'Q'+(-radius*.59)+' '+(-radius*.81)+' '+(-radius*.2)+' '+(-radius*.88),'none','#ffffffa6',3));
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
  const mill=()=>b(-31,-4,62,30,sand,2)+p('M-31 1V-7L-13 -17V-7L5 -17V1Z',soil)+b(14,-28,10,28,rose,1)+r(4,j=>b(-25+13*j,6,8,13,deep,1));
  const wheel=(x,y,z=1,o=0)=>at(x,y,d(0,0,21,'none',soil,5)+r(8,j=>l(0,0,20*sin(j*45),20*cos(j*45),soil,2.6))+d(0,0,5,gold,soil),z,o);
  const ledger=()=>tile(b(-20,-20,40,7,teal,1)+grid(-20,-12,40,31,3,4));
  const calendar=()=>tile(b(-26,-26,52,13,rose,3)+r(3,j=>l(-16+16*j,-30,-16+16*j,-21,deep,4))+grid(-18,-8,36,27,4,3)+d(4,4,4,orange));
  const book=(c=teal)=>b(-22,-25,44,55,ivory,3,soil)+b(-24,-29,48,54,c,3)+l(-17,-28,-17,24,ivory,2)+b(8,-23,10,32,ivory,1)+r(3,j=>l(11,-18+j*9,15,-18+j*9,deep,2));
  const graph=()=>tile(r(4,j=>b(-19+j*10,19-[17,28,22,36][j],7,[17,28,22,36][j],j===3?orange:teal,1)));
  const scroll=(seal=false)=>tile(lines()+(seal?d(10,12,10,rose)+d(10,12,6,'none',sand):''))+b(-30,-27,60,5,soil,2)+b(-30,23,60,5,soil,2);
  const pot=(z=0)=>p('M-16 -26H16L13 -17Q42 0 14 26H-14Q-42 0 -13 -17Z',sand,soil,2)+b(-26,-6,52,13,soil,2)+
    (z?r(4,j=>d(-17+11*j,0,4,sand)):p('M-22 4L-14 -4L-6 4L2 -4L10 4L18 -4','none',sand,2.4));
  const mountain=()=>p('M-36 25L-8 -30L3 -12L14 -21L36 25Z',pine)+p('M-20 -6L-8 -30L3 -12L-7 -6L-14 -11Z',paper);
  const atlas=()=>tile(p('M-18 -9L-1 -22L17 -8L14 16L-12 21Z',leaf)+p('M-16 16L-7 8L6 -7L11 -12','none',rose,2)+d(-16,16,4,rose)+d(11,-12,4,rose));
  const coin=()=>d(1,4,24,ochre)+d(0,0,24,gold,soil,1.5)+d(0,0,19,'none',ochre,2)+b(-7,-7,14,14,ivory,1,soil);
  const pen=()=>at(0,0,b(-4,-31,8,48,soil,2)+p('M-4 13Q-13 18 -3 32Q-7 25 5 20L4 13Z',deep),1,32);
  const stage=()=>b(-30,-24,60,46,deep,3)+p('M-31 -26H-7L-17 -3L-8 19H-31ZM31 -26H7L17 -3L8 19H31Z',rose)+human(0,1,.56,orange)+b(-34,21,68,5,soil,1);
  const store=()=>town(0,0)+r(5,j=>b(-28+j*11,-12,11,14,j%2?paper:rose,3));
  const news=()=>tile(b(-19,-21,38,9,rose,2)+b(-19,-8,15,20,sand,1)+r(4,j=>l(1,-6+6*j,18,-6+6*j,deep,2))+l(-18,18,18,18,deep,2));
  const gate=()=>b(-28,0,56,26,soil,1)+p('M-10 26V15Q0 0 10 15V26Z',dark)+b(-22,-17,44,18,coral,1)+p('M-35 -16Q-9 -18 0 -29Q9 -18 35 -16Z',pine)+b(-34,-5,68,7,pine,1);
  const mark=()=>p('M0 28Q-34 -11 -12 -22Q0 -31 12 -22Q34 -11 0 28Z',rose)+d(0,-10,9,ivory);
  const seal=()=>b(-24,-24,48,48,ivory,5,rose,3)+p('M-15 17V-14H-4V-4H-10M-4 17V3H-10M5 -14V14H11V-14H17V15','none',rose,4);
  const drums=()=>oval(0,0,23,22,sand,soil,2)+d(0,0,17,ivory,rose,2)+l(-25,-22,2,3,soil,3)+d(2,3,4,soil);
  const scales=()=>l(0,-26,0,23,deep,3)+l(-20,24,20,24,deep,4)+l(-24,-18,24,-18,deep,3)+r(2,j=>at(j?21:-21,-14,p('M0 0L-11 24H11Z','none',soil,1.5)+p('M-13 24H13Q0 44 -13 24',ochre)));
  const medallion=()=>d(0,0,27,teal)+d(0,0,20,'none',sand,2)+r(8,j=>at(0,0,oval(0,-9,3,9,gold),1,j*45));
  const table=()=>b(-34,-2,68,10,soil,1)+b(-28,5,5,23,soil)+b(22,5,5,23,soil)+at(0,-8,book(),.5,80);
  const photo=()=>b(-34,-25,68,50,ivory,3,soil,2)+b(-29,-20,58,37,sky,1)+at(-7,-1,mountain(),.62)+d(15,-11,6,gold);
  const rowIcons={
    书:book,文:scroll,图:atlas,址:mark,人:()=>human(0,0),众:group,居:()=>town(0,0),官:gate,庭:scales,章:seal,榜:news,日:calendar,表:ledger,证:()=>scroll(true),令:()=>scroll(true),册:()=>book(plum),算:graph,财:coin,船:vessel,剧:stage,贸:store,工:mill,器:()=>wheel(0,0),农:plot,徽:medallion,殿:()=>roof(0,0,soil),山:mountain,国:gate,印:seal,写:pen,画:photo,案:table,陶:pot,乐:drums,车:railCar,
    校:()=>roof(0,0,lake)+at(0,5,book(plum),.43),商:()=>store()+at(19,15,coin(),.55),
    学:()=>human(0,0)+at(0,11,book(plum),.57,-11),
    星:()=>d(0,0,26,deep)+d(-7,-8,7,gold)+r(6,j=>d(18*cos(j*60),18*sin(j*60),2,paper)),地:()=>d(0,0,26,lake)+oval(0,0,13,26,'none',sky)+l(-26,0,26,0,sky,2)+p('M-16 -7L-3 -17L17 9L2 21Z',leaf)};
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
  const disk=(x,y,s,iconKey,n,z=.85)=>d(x,y,34*z,n?gold:paper,n?ochre:'#b9d6d6',1.4)+icon(iconKey,x,y,.8*z)+T(x,y+33*z+13,s,110,deep,13);
  const parcel=(x,y,z=1)=>at(x,y,b(-23,-19,46,43,sand,3,soil,1.3)+p('M-23 -19L-13 -29H22L23 -19Z',ivory,soil)+l(-6,-18,-6,24,ochre,7)+b(3,-8,15,15,paper,1),z);
  const flower=(x,y,c=gold)=>at(x,y,l(0,0,0,18,pine,2)+r(6,j=>at(0,0,oval(0,-8,4,7,c),1,60*j))+d(0,0,6,soil));
  const light=(x,y,z=1)=>at(x,y,d(0,-7,19,gold,ochre)+b(-9,8,18,17,deep,3)+r(3,j=>l(-8,10+j*5,8,10+j*5,steel,2))+p('M-3 7L-7 -5L0 1L7 -5L3 7','none',ochre,2),z);
  const heart=()=>p('M0 26C-53 -7 -15 -39 0 -15C15 -39 53 -7 0 26',rose);
  const phone=()=>b(-17,-28,34,56,deep,6)+b(-13,-20,26,39,sky,2)+d(0,23,2,paper)+at(0,0,heart(),.45);
  const fish=()=>p('M-12 0L-30 -14V14Z',teal)+oval(5,0,21,13,sea,pine)+d(16,-4,3,deep)+p('M9 -10Q0 0 9 10','none',lake,2);
  const sprout=()=>l(0,5,0,-15,pine,3)+at(10,-13,oval(0,0,12,6,leaf,pine),1,-30)+at(-10,-18,oval(0,0,13,7,leaf,pine),1,27)+p('M-17 0H17L12 23H-12Z',soil)+b(-20,-2,40,8,coral,2);
  const ball=()=>d(0,0,24,orange,soil,2)+p('M0 -24V24M-24 0H24M-17 -15Q1 0 -17 15M17 -15Q-1 0 17 15','none',soil,2);
  const seat=()=>b(-25,-19,50,18,lake,3)+b(-28,2,56,8,teal,3)+r(2,j=>l(20*(j?1:-1),10,20*(j?1:-1),22,deep,5));
  const bowl=()=>p('M-28 0H28Q24 26 0 24Q-24 26 -28 0Z',teal)+oval(0,0,28,10,ivory,lake)+r(6,j=>d(j*6-15,sin(j*53)*5-2,4,j%2?orange:leaf));
  const brush=()=>at(0,0,l(0,-31,0,11,soil,5)+b(-15,3,30,20,teal,4)+r(4,j=>l(-10+j*7,17,-10+j*7,26,teal,4)),1,24);
  const gear=()=>d(0,0,20,steel,deep,2)+r(8,j=>at(0,0,b(-5,-25,10,8,steel,2),1,45*j))+d(0,0,8,ivory,deep,2);
  const vote=()=>b(-23,-5,46,30,coral,4)+b(-26,-8,52,8,rose,2)+l(-13,-4,13,-4,deep,2)+at(0,-16,b(-9,-12,18,24,ivory,1,soil)+p('M-6 -1L-2 3L6 -5','none',teal,2),1,9);
  const clockFace=(h=0)=>d(0,0,24,ivory,lake,3)+r(12,j=>at(0,0,l(0,-17,0,-21,deep,1.5),1,30*j))+l(0,0,0,-14,deep,3)+l(0,0,12*sin(h*30),-12*cos(h*30),deep,3)+d(0,0,3,coral);
  Object.assign(rowIcons,{孩:()=>av(0,0,0),友:()=>av(0,0,1),箱:()=>parcel(0,0),花:()=>flower(0,0),球:ball,饭:bowl,鱼:fish,盆:sprout,椅:seat,话:phone,灯:()=>light(0,0),心:heart,时:clockFace,扫:brush,机:gear,票:vote,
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


  const pineTree=(x,y,z=1)=>at(x,y,b(-2,-17,4,18,soil,1)+r(3,j=>p('M-13 '+(-7-j*9)+'l13 -18l13 18Z',[pine,grass,leaf][j])),z);
  const hill=(x,y,z=1,snow=true)=>at(x,y,p('M-70 26L-19 -29L-12 -23L0 -43L19 -12L28 -19L69 26Z',steel)+(snow?p('M-17 -11L0 -43L16 -13L4 -18L0 -13L-6 -21Z',paper):''),z);
  const farm=(x,y,z=1)=>at(x,y,b(-19,-15,38,31,ivory,1)+p('M-24 -13L-3 -28L25 -13Z',soil)+b(-5,0,10,16,soil,1)+b(9,-6,7,10,sea),z);
  const waves=(x,y,z=1)=>at(x,y,p('M-32 0q8 8 16 0t16 0t16 0t16 0','none','#ffffffb8',2),z);
  const terrain=(c='#badf9b')=>field(sky)+d(318,32,17,gold)+hill(75,68,1.1)+hill(258,63,.86)+p('M0 93Q81 50 152 98T360 69V152H0Z',c);
  const number=(s,min=0)=>s>min?'增加':s<min?'减少':'不变';
  const percent=(a,b)=>f(a*100/b,1)+'%';
  const pie=(x,y,R,tint,q)=>d(x,y,R,paper,sea,2)+(q>=1?d(x,y,R,tint):q<=0?'':p('M'+x+' '+y+'v-'+R+'A'+R+' '+R+' 0 '+(q>.5?1:0)+' 1 '+(x+R*sin(360*q))+' '+(y-R*cos(360*q))+'Z',tint));
  const roseDir=(x,y,n,s=.9)=>at(x,y,d(0,0,41,ivory,steel,2)+r(16,j=>at(0,0,l(0,-33,0,-39,steel,j%4?.9:2.5),1,j*22.5))+
    at(0,0,p('M0 -29L6 0L0 29L-6 0Z',lake)+p('M0 -29L6 0H-6Z',rose),1,n)+d(0,0,4,deep),s);


  // No recordings, lyrics, repertoire or transcribed passages. The positions,
  // lengths, beat markers and material symbols below are isolated visual aids.
  const stageSet=(light=gold)=>field('#1c3152')+r(3,i=>at(62+i*119,0,p('M-4 5L-54 149H54L4 5Z',light+'27')+b(-12,0,24,10,light,4)))+
    b(0,125,360,38,'#784d53',1)+r(6,j=>l(60*j+11,125,60*j,163,'#412e45',1))+r(2,j=>at(j?358:2,0,
      '<g transform="scale('+(j?-1:1)+' 1)">'+p('M0 0H56Q47 38 15 75Q32 100 27 132H0Z',rose)+
      p('M5 0Q15 55 8 125M26 0Q20 59 9 75','none','#812347',4)+l(0,74,18,73,gold,6)+'</g>'));
  const muteName=(x,y,s)=>tag(x,y,s,131,'#223d60',paper);
  const bars=(x,y,n,hi,space=11,tint=teal)=>r(n,j=>b(x+space*j,y-hi(j),Math.max(3,space*.55),hi(j)*2,tint,3));
  const bracket=(x,y,u,v,col=lake)=>p('M'+x+' '+(y+6)+'v-6H'+u+'v6','none',col,2)+T((x+u)*.5,y-6,v,Math.max(u-x,63),col);
  const closedFile=(x,y)=>at(x,y,b(-49,-22,94,58,ochre,5)+b(-45,-32,43,20,ochre,4)+at(7,-9,ledger(),.83,-6)+p('M-46 36L-53 -13H51L44 36Z',gold,soil)+d(0,9,9,ivory)+l(-4,9,4,9,orange,2));
  spec('audience',[0,2,24],(i,c,N,pick,slide,next)=>['点舞台更换活动环节，点前排切换情形。观察后排同伴的视线和交流时机。无声示意。',(n,k)=>{
    const ceremony=i===0&&!n,talk=k===2,blocked=k===1;
    return [stageSet(ceremony?ivory:gold)+next(0,n,180,23,142)+tap(0,1-n,
      (i===24?icon('剧',246,78,.89):i===2?icon('乐',259,80,.78):'')+
      av(305,77,1,ceremony?1:0,.87,n===1))+
      tap(1,(k+1)%3,l(62,83,305,63,blocked?coral:gold,2,'5 5')+
      av(64,106,0,blocked||!n&&talk?2:0,1.32)+av(144,blocked?90:122,3,0,blocked?1.46:.95,blocked)+
      av(205,122,2,0,.97,talk)+(talk?cloud(179,72,94,n?'轮到谁？':'聊一聊？',ivory):''))+
      pick(1,k),N(0)[n]+'。'+(blocked?'前排挡住了后排视线，调整站位后再查。':talk?(n?'交流时也要等别人说完。':'前排交谈可能打断他人。'):'前方留有空间。')+
      (ceremony?'正式环节要庄重，听从现场安排。':i===24?'试排时从后排再看一次。':'')];
  }]);
  spec('height',[1,6,11],(i,c,N,pick,slide,next)=>['上下拖两个标记，点顺序按钮换先后。每条线是一个音阶级，线距不代表半音数。',(a,z,k)=>{
    const st=k?z:a,en=k?a:z,q=Math.abs(en-st),y=v=>163-v*19;
    const read=i===6?(q?q+1+' 度':'同度'):i===11?(q===0?'同音反复':q===1?'级进':'跳进'):q?en>st?'后一个更高':'后一个更低':'一样高';
    return [field()+box(6,4,222,153)+r(7,j=>at(0,y(7-j),T(23,5,7-j,22)+l(39,0,214,0,sky,2)))+
      (i===6?r(q+1,j=>d(120,y(Math.min(st,en)+j),5,gold,soil)):tap(2,1-k,arrow(k?165:85,y(st),k?85:165,y(en),teal,3)))+
      r(2,j=>{const x=j?183:66,v=j?z:a;return drag(j,d(x,y(v),16,j?plum:lake,deep,1.5)+T(x,y(v)+5,j?'乙':'甲',24,paper)+d(x,y(v),22,'transparent'),-19,true);})+
      next(2,k,295,29,105)+tag(295,75,read,107,gold)+T(295,122,'级距 '+q,106)+pick(2,k),
      '先在第 '+st+' 级，后在第 '+en+' 级。相差 '+q+' 个级距，'+read+'。'+(i===6?'两个端点都计入，度数为级距加一。':'')];
  }]);
  spec('duration',[4,10,14,26,29],(i,c,N,pick,slide,next)=>{
    const cue={4:'人声与乐器',10:'行腔长短',14:'同比伸缩',26:'念白长短',29:'附点增时'}[i];
    return ['横拖上条圆点调整原长，点下条切换处理。上下每格等时。'+(i===14?'不同颜色分出两段等长材料。':'图示只比时长。'),(n,k)=>{
      const u=n*(i===29?[1,1.5][k]:[.5,1,2][k]),q=i===29?'加原长一半':'时长比 '+f(u/n);
      return [field()+tag(85,19,cue,143)+tag(260,19,i===29&&!k?'未加附点':q,167,gold)+
        [n,u].map((v,j)=>at(0,70+j*60,T(42,5,v+' 格',70)+r(12,t=>b(83+t*21,-18,19,36,t>=v?paper:i===29&&j&&t>=n?orange:j?teal:lake,3))+
          (i===14?l(82+10.5*v,-25,82+10.5*v,26,rose,3):i===4?icon(j?'乐':'人',55,-23,.39):
            i===10||i===26?r(v,t=>d(92+t*21,0,3,ivory)):'')+
          (j?tap(1,(k+1)%N(1).length,b(82,-20,252,40,'transparent')):knob(0,82+n*21,0,21)))).join('')+pick(1,k),
        '原来 '+n+' 格，现在 '+u+' 格。'+(u===n?'时长相同。':u>n?'多了 '+(u-n)+' 格。':'减少 '+(n-u)+' 格。')+
        ({4:'时长不能确定声源。',10:'还要对照字音密度和节拍伸缩。',14:'两半各由 '+n/2+' 格变为 '+u/2+' 格。',26:'还须比较字音和语调。',29:k?'附点部分为 '+n/2+' 格。':'先以原时值作基准。'})[i]];
    }];
  });
  spec('pulse',[8,12,17,27],(i,c,N,pick,slide,next)=>['拖金色竖线逐格对齐。圆点是拍点，下行显示动作，点下行换安排。相邻两拍之间平分两格。',(n,k)=>{
    const active=j=>k===2?j%2===1:j%2===0&&(!k||j!==2),x=j=>68+38*j;
    return [field(dark)+T(29,56,'拍',43,paper)+T(29,111,({8:'击',12:'乙',17:'动',27:'答'})[i],43,paper)+
      r(8,j=>tap(0,j+1,b(x(j)-17,26,34,104,j+1===n?'#426789':'#294560',5)+
        (j%2?d(x(j),51,3,steel):d(x(j),51,9,paper))+T(x(j),19,j+1,30,paper))+
        tap(1,(k+1)%3,b(x(j)-17,75,34,54,'transparent')+
          (active(j)?i===8?icon('乐',x(j),103,.48):i===27?av(x(j),100,1,0,.55,true):b(x(j)-10,91,20,23,leaf,4):l(x(j)-6,103,x(j)+6,103,steel,2))))+
      drag(0,l(x(n-1),30,x(n-1),142,gold,2.5),38)+knob(0,x(n-1),142,38)+pick(1,k,181),
      '第 '+n+' 格位于'+(n%2?'共同拍点上。':'两拍之间。')+(active(n-1)?'这里有动作。':'这里保留等待。')+
      (i===12?'竖线对齐同一时点，唱名仍看原谱。':i===27?'停顿也要占满对应的格数。':'')];
  }]);
  spec('harmony',[9,16,18],(i,c,N,pick,slide,next)=>['点根音或图中音块。色块表示一个独立和弦的成员，左边为原位，右边按选择改变。示意不播放音乐。',(n,k)=>{
    const names=['do','re','mi','fa','sol','la','si'],base=Array.from({length:i===16&&k?4:3},(_,j)=>n+2*j),shift=i===18?k:0;
    const tones=base.map((v,j)=>v+(j<shift?7:0)).sort((a,z)=>a-z),spread=i===9&&k;
    const draw=(v,j,right)=>{const x=right?spread?225+43*j:266:80,y=149-v*8.4;return tap(right?1:0,right?(k+1)%N(1).length:(n+1)%4,
      b(x-22,y-9,44,19,v%7===n?gold:right?mint:sky,6)+T(x,y+5,names[v%7],40,ink,13));};
    return [field()+pick(0,n,19)+b(5,39,145,122,deep,10)+b(185,39,169,122,deep,10)+
      r(6,j=>l(16,49+20*j,136,49+20*j,steel,1)+l(199,49+20*j,340,49+20*j,steel,1))+
      base.map((v,j)=>draw(v,j,false)).join('')+arrow(155,103,180,103,rose,3)+tones.map((v,j)=>draw(v,j,true)).join('')+pick(1,k,181),
      '根音为 '+names[n]+'，当前最低音为 '+names[tones[0]%7]+'。'+(i===9?spread?'错开横向位置，表示分开出现。':'竖直对齐表示同时。':i===18?'已把 '+k+' 个低音移至高八度。':'从根音按三度关系叠成 '+base.length+' 个音。')];
  }]);
  spec('formations',[5],(i,c,N,pick,slide)=>['拖动人数，对照排开和围圈。点击图中人物增加场景或图案，判断哪些细节能说明活动。',(n,k)=>[
    field()+r(2,j=>tap(1,(k+1)%3,at(90+180*j,75,
      b(-85,-67,170,133,j?mint:ivory,10)+(k===2?r(12,q=>d(-72+13*q,-55,4,q%2?plum:teal)):'')+
      (j&&k?d(0,0,38,'none',steel,1.4):'')+r(n,q=>av(j?51*sin(360*q/n):26*(q-(n-1)/2),j?39*cos(360*q/n):-9,q%4,0,.56,k>0&&j))+
      (!j&&k?b(-75,6,150,32,soil,5)+r(n,q=>icon('画',26*(q-(n-1)/2),21,.3)):''))))+
    slide(0,n,151,38,282)+pick(1,k,182),'每边 '+n+' 人，甲排开、乙围成圈。'+(k?'甲有桌面和画纸，乙有伸开的手臂。':'先只比较站位。')]]);
  spec('family',[15],(i,c,N,pick,slide,next)=>['点击两支箭头改线。约定每支从长一辈指向下一辈，小满与奶奶应沿两支连线读出。',(n,k)=>[
    field(ivory)+r(3,j=>av(60+j*120,62,j+1,0,1)+T(60+j*120,115,['奶奶','爸爸','小满'][j],78))+
    tap(0,1-n,n?p('M60 31Q179 -14 300 31','none',rose,4)+arrow(284,25,300,31,rose):arrow(87,57,151,57,teal,5))+
    tap(1,1-k,arrow(k?270:208,57,k?208:270,57,k?rose:teal,5))+pick(0,n,143)+pick(1,k,181),
    (n?'奶奶指向小满，跳过了一代。':'奶奶指向爸爸。')+(k?'小满指向爸爸，方向相反。':'爸爸指向小满。')+(!n&&!k?'现在能沿两条线读出祖孙关系。':'')]]);

  const samples={
    origins:[['节目单甲','节目单乙'],['人声为主','器乐为主']],
    contrast:[['较轻','渐强'],['较慢','加快']],
    timing:[['间距均匀','间距均匀'],['标记更密','间距保持']],
    phrases:[['同句数','同句数'],['收尾较短','收尾延长']],
    layers:[['弦乐','弦乐'],['一条主线','两线交织']]
  };
  const trace=(mode,n,j)=>{
    if(mode==='origins')return n?(j?icon('乐',0,0,1):av(0,0,2,2,.9)):b(-42,-29,84,58,j?mint:blush,6)+icon('文',-18,0,.69)+T(19,9,j?'乙':'甲',27,ink,22);
    if(mode==='contrast'&&!n)return bars(-56,0,11,q=>j?3+2*q:5,11,j?plum:teal);
    if(mode==='timing'||mode==='contrast'){
      const xs=mode==='contrast'&&j?[0,32,58,79,95,107,115]:Array.from({length:n&&!j&&mode==='timing'?9:5},(_,q)=>q*(n&&!j&&mode==='timing'?14:28));
      return l(-57,0,56,0,steel,2)+xs.map(x=>d(x-56,0,5,j?plum:teal)).join('');
    }
    if(mode==='phrases')return r(3,q=>b(-54,-25+q*18,n&&q===2?j?111:47:92,12,n&&q===2?orange:teal,3));
    return n?p('M-56 -19Q-30 26 0 1T56 -16','none',teal,5)+(j?p('M-56 18Q-30 -25 0 1T56 17','none',plum,5):''):
      at(0,0,oval(-20,0,19,19,soil)+oval(2,0,14,14,sand)+b(8,-4,44,9,soil,1)+r(4,q=>l(-31,q*2-3,51,q*2-3,ivory,1)),.95,-23);
  };
  spec('origins',[3,22,31,36],listen('origins'));
  spec('dynamics',[7,30],listen('contrast'));
  spec('review',[13,33],listen('timing'));
  spec('wording',[25],listen('phrases'));
  spec('texture',[34],listen('layers'));
  function listen(mode){
    return (i,c,N,pick,slide,next)=>{
      const goal={3:'找地域证据',7:'寻找情绪线索',13:'注明听赏位置',22:'分清唱与奏',25:'同名曲牌比较',30:'核实情绪变化',31:'检验体裁判断',33:'复听修订',34:'辨认织体',36:'比较不同出处'}[i];
      return ['比较虚构的无声听赏记录。点甲框换观察维度，点乙框收起或找回证据。图形代表相对关系。',(n,k)=>{
        const labels=samples[mode][n],same=labels[0]===labels[1];
        return [field()+T(92,27,goal,162)+next(1,k,270,22,159)+r(2,j=>tap(j,j?1-k:1-n,at(91+178*j,96,
          box(-81,-53,162,114,j&&k?sky:paper)+((j&&k)?closedFile(0,-8):at(0,-10,trace(mode,n,j)))+
          T(0,50,(j?'乙 · ':'甲 · ')+(j&&k?'未展开':labels[j]),152))))+pick(0,n),
          '比较'+N(0)[n]+'。甲为'+labels[0]+'。'+(k?'缺了乙份，不宜下比较结论。':'乙为'+labels[1]+'，这项记录'+(same?'相同。':'不同。'))+
          ({origins:'出处与声源是两类证据。',contrast:n?'间隔缩短表示加快。':'柱高只表示力度。',timing:'标记间距不说明音高。',phrases:'句数相同不意味着收尾一样长。',layers:'线条表示同一时段中的声部关系。'})[mode]];
      }];
    };
  }
  spec('form',[19,20,21,28,32,35],(i,c,N,pick)=>{
    const roles=i===21,context={19:'保留形状，比较尾段的小改动。',20:'找出材料返回处。',21:'把乐句功能和实际材料分开检查。',28:'用材料标记约定各组出场。',32:'两次按同一标准辨认各段。',35:'核对材料次序能否用于复演。'}[i];
    return [context+'点前段换方案，点最后一格换末段。相同符号表示同类材料，红点标局部变动。',(n,k)=>{
      const seq=roles?[[0,1],[0,1,2],[0,1,2,0]][n]:[[0,1],[0,1,0],[0,1,0,2,0]][n],last=seq.length-1;
      if(k===2)seq[last]=3;
      const name=seq.map((v,q)=>'ABCD'[v]+(k===1&&q===last?'′':''));
      return [field(dark)+pick(0,n,21)+seq.map((v,j)=>{
        const x=13+334*(j+.5)/seq.length;
        return tap(j===last?1:0,j===last?(k+1)%3:(n+1)%3,at(x,82,
          b(-28,-36,56,78,ivory,8,j===last?gold:sky,j===last?3:1)+
          [d(0,-7,15,teal),p('M0 -24L18 8H-18Z',plum),b(-15,-22,30,30,lake,4),icon('花',0,-5,.49)][v]+
          (k===1&&j===last?d(14,-21,6,rose):'')+T(0,31,roles?'起承转合'[j]+' · '+name[j]:name[j],52)));
      }).join('')+T(180,149,'首段材料及变体共 '+seq.filter(v=>!v).length+' 次',305,paper)+pick(1,k,180),
       '按图例顺序为 '+name.join('、')+'。'+(k===1?'末段有局部改动。':k===2?'换材料后需重新检查结尾。':'')+(roles?'相同材料也能承担不同乐句功能。':seq[last]===0?'末段回到首段材料。':'末段没有回归首段。')];
    }];
  });
  spec('repertoire',[23,37],(i,c,N,pick,slide,next)=>['上方四列代表四首不同的练习曲目。拖第一列增加记录，点末列改状态。记录总数不等于背唱曲目数。',(n,k)=>[
    field()+r(4,j=>at(49+87*j,49,
      box(-40,-42,80,150)+T(0,-20,'曲目 '+(j+1),70)+r(j?1:n,q=>at(0,19+22*q,
        b(-24,-23,47,38,j===3&&k?blush:mint,4,steel)+r(2,a=>l(-16,-15+7*a,11,-15+7*a,steel,1))+
        (j===3&&k?T(0,9,k===1?'片段':'提示',44,rose,13):p('M-8 2L-3 7L8 -3','none',pine,3))))+
      (j===0?knob(0,24,6+22*n,22,true):j===3?tap(1,(k+1)%3,b(-37,-37,74,140,'transparent')):'')))+
    pick(1,k,179),'本例记录 '+(n+3)+' 份，四首曲目中完整背唱 '+(k?3:4)+' 首。'+(k?'末列仍需补完整记录。':'四列均有完整记录。')]]);

  const mirror=(flip,s)=>'<g transform="scale('+(flip?-1:1)+' 1)">'+s+'</g>';
  const ceramic=(off,z)=>at(0,0,
    p('M-39 -61L-10 -61L3 -38L-8 -13L2 3L-6 26L5 58H-32Q-74 13 -59 -11L-35 -38Z','#dfa66e',soil,1.8)+
    p('M-10 -61H39L35 -38L59 -11Q74 13 32 58H5L-6 26L2 3L-8 -13L3 -38Z','#c68853',soil,1.8)+
    b(-40,-65,80,10,soil,4)+l(-32,59,32,59,soil,6)+l(-43,-25,-4,-25,ivory,5)+l(-4,-25+off,43,-25+off,ivory,5)+
    p('M-56 1L-44 13L-32 1L-20 13L-8 1L-1 8','none',deep,5)+at(0,off,p('M-1 8L5 13L17 1L29 13L41 1L53 13','none',deep,5))+
    l(-51,24,-5,24,deep,3)+l(-5,24+off,51,24+off,deep,3)+
    p('M-10 -55L3 -38L-8 -13L2 3L-6 26L5 56','none',ivory,1.4),z);
  spec('sherd',[38],(i,c,N,pick,slide,next)=>['上下拖接缝旁的圆点，点右边镜片放大。白线和深色折纹都能接上吗？模拟器形没有文物编号。',(n,k)=>[
    field('#f4e8d6')+tap(0,1-n,at(86,80,ceramic(k*5,1))+lens('sherd',263,81,68,at(0,0,ceramic(k*5,n?2.15:1.15)),ivory,ivory))+
    l(90,88,191,81+5*k,rose,2,'4 5')+knob(1,171,81+18*k,18,true)+next(0,n,86,179,146)+tag(264,179,k?'纹样偏移 '+k:'两处纹样接续',163,k?ivory:mint),
    '断口尺寸固定。'+(k?'两处纹样偏移 '+Math.abs(k)+' 格。':'两道纹样都接上了。')+(n?'放大后看交界处的折线。':'点镜片放大。')]] );
  const leafDetail=(n,col)=>{
    const edge=side=>'M0 -61'+r(19,q=>'L'+side*((n===2&&q%2?32:38)*sin((q+1)*9))+' '+(-61+6*(q+1)))+'L0 59';
    return p(edge(1)+' '+edge(-1),col,pine,2)+(n?l(0,-56,0,65,pine,3)+r(6,j=>r(2,q=>{
      const y=40-j*14;return p('M0 '+y+'q'+((q?1:-1)*22)+' -9 '+((q?1:-1)*(20+6*sin(33*j)))+' -18','none',pine,1.7);
    })):l(0,57,0,66,pine,3));
  };
  spec('botanical',[39],(i,c,N,pick,slide,next)=>['点叶片换观察层次，点镜片对照深浅。先对照外缘，再看枝脉。',(n,k)=>{
    const s=leafDetail(n,k?'#b2cb54':'#45985b');
    return [field(ivory)+tap(0,(n+1)%3,at(84,76,s,1.08,-23))+tap(1,1-k,lens('veins',245,76,68,at(-36,5,s,1.91,-11),paper))+
      T(330,80,['缘','脉','齿'][n],37,deep,18)+pick(0,n,180,3,228)+next(1,k,296,180,114),['叶尖收窄，叶片中部宽。','主脉向叶尖延伸，侧脉从中部分出。','叶缘增加连续的小锯齿。'][n]+'现在是'+N(1)[k]+'色。'];
  }]);
  const publicMark=(n,k)=>mirror(k,n===0?p('M0 -45L53 39H-53Z',gold,ink,5)+l(0,-17,0,8,deep,7)+d(0,24,5,deep):
    n===1?d(0,0,46,paper,rose,7)+b(-15,-7,31,33,deep,9)+r(4,j=>b(-15+8*j,-21-(j%3)*4,7,30,deep,3))+l(-32,-32,32,32,rose,7):
    b(-53,-40,106,80,pine,10)+arrow(-36,0,36,0,ivory,11));
  spec('sign',[40],(i,c,N,pick,slide,next)=>['点大标识左右翻转，点小标识更换用途。比较哪些意思依赖方向。仅作图形示意。',(n,k)=>[
    field()+box(8,6,190,146)+tap(1,1-k,at(103,79,publicMark(n,k),1.15))+
    r(3,j=>tap(0,j,at(235,30+j*49,publicMark(j,0),.42)+tag(307,30+j*49,N(0)[j],89,n===j?gold:paper)))+
    pick(1,k),[k?'镜像后仍有警示三角。':'黄色三角提示注意。','红圈和斜线仍表示禁止。',k?'箭头改为向左，指引方向改变。':'箭头向右，镜像后要检查是否指错路。'][n]]]);
  const printedFish=(n,k,body,tail)=>mirror(!k,(n===2?p('M-46 0L-79 -31Q-70 0 -79 31Z',tail,deep,1.6)+p('M-25 -20Q-6 -49 22 -21',tail,deep,1.6):'')+
    oval(0,0,54,29,body,deep,1.6)+r(9,q=>p('M'+(-24+12*(q%3))+' '+(-17+12*Math.floor(q/3))+'q9 5 0 9','none','#ffffff77',2))+
    (n?d(32,-8,8,ivory)+d(35,-8,4,deep):'')+(n===2?p('M21 -24Q5 0 21 24M41 7Q47 11 51 6','none',deep,2):''));
  spec('imprint',[41],(i,c,N,pick,slide,next)=>['点印痕逐步添画，点方向按钮换游动方向。检查原来的椭圆有没有保留。',(n,k)=>[
    field('#d5ebe4')+r(4,j=>waves(24+87*j,131,1.14))+r(3,j=>d(k?285+9*j:75-9*j,62-j*14,7-j,sky,paper,1.7))+
    tap(0,(n+1)%3,at(180,81,printedFish(n,k,teal,gold),1.37))+
    pick(0,n,179,3,216)+next(1,k,285,179,132),['只看底形还不能确定朝向。','眼睛靠近'+(k?'右':'左')+'端。','头尾相对，鱼向'+(k?'右':'左')+'游。'][n]]]);
  spec('palette',[46],(i,c,N,pick,slide,next)=>['点鱼切换观察时点，拖分界线改变尾色在十格色卡中的面积。比较主体色与点缀色的位置和分量。',(n,k)=>{
    const tail=n?'#d85a47':'#b6d8dc',body='#648e9f';
    return [field(ivory)+box(6,10,170,141,foam)+tap(0,1-n,at(103,73,printedFish(2,1,body,tail),1.09))+
      T(91,139,'观察稿',101)+b(193,19,145,101,body,4)+b(193,19,k*14.5,101,tail,2)+r(11,j=>l(193+14.5*j,19,193+14.5*j,120,ivory,1))+
      knob(1,193+14.5*k,69,14.5)+T(265,141,'点缀 '+k+' / 10',152)+pick(0,n,179,3,172)+slide(1,k,180,204,126),
      (n?'再看时鱼尾偏红。':'先看时鱼尾偏浅青灰。')+'色卡的点缀色占 '+k+' 格。'+(k>2?'比观察稿中的鱼尾更醒目，试着缩小。':'主体保留为大色块。')];
  }]);
  spec('wayfinding',[42,64,74,79],(i,c,N,pick,slide,next)=>{
    const [item,where,goal]=({42:['校','学校','核对行进方向。'],64:['陶','陶器展厅','还须查展厅的开放安排。'],74:['书','借阅室','请初到者按图试读。'],79:['殿','原有大殿','只在示意图上改临时提示。']})[i];
    return ['从下方入口出发，到中央分岔时右转去'+where+'。点路牌调方向，点道路移动提示。',(n,k)=>{
      const x=k?302:58;
      return [field('#cde4cc')+r(3,j=>tree(107+j*67,46,.8))+l(56,82,304,82,ivory,34)+l(180,82,180,159,ivory,34)+
        tap(0,1-n,l(180,149,180,82,lake,4)+arrow(180,82,x,82,lake,4)+l(56,82,304,82,'transparent',43))+
        icon(item,302,34,.75)+icon('居',58,34,.75)+T(305,119,where,103)+T(57,119,'另一侧',93)+
        tap(1,1-k,at(n?k?250:110:179,n?81:115,publicMark(2,!k),.45))+T(180,154,'入口',76)+pick(0,n,180,4,199)+next(1,k,280,180,141),
        (n?'提示到了转弯后才出现。':'分岔前可以看到提示。')+(k?'箭头指向'+where+'。':'方向偏离目标。')+goal];
    }];
  });
  spec('layout',[43,44,58,60,61,62],(i,c,N,pick,slide,next)=>{
    const [head,info,emblem,task]=({43:['小组画展','周五 · 二楼','画','对照两版后记录分工'],44:['青叶组','小禾','盆','读出组名和姓名'],58:['舞台日','周三 · 礼堂','剧','先找活动，再找地点'],60:['借还处','走廊右侧','书','用同一距离试读'],61:['新邮件','给社团同学','文','核对收信人和留白'],62:['游园会','周六 · 北门','花','找到时间和入口']})[i];
    return [task+'。点卡片调远近，点字色样比较明暗对比。远看为缩尺示意。',(n,k,h)=>{
      const text=k?deep:'#e5e3cb',card=(v,u)=>b(-115,-54,230,108,ivory,8,soil,1.4)+b(-110,-49,58,98,i===61?sky:mint,7)+
        icon(emblem,-81,1,.77)+T(28,-9,head,154,text,v===0?25/u:v===1?13/u:17/u)+l(-41,2,101,2,k?teal:ivory,1)+T(28,30,info,147,text,v===1?24/u:v===0?14/u:17/u);
      const s=h?.74:1;
      return [field()+tap(2,1-h,at(125,70,card(n,1),s))+next(2,h,301,28,98)+tap(1,1-k,b(255,53,92,22,k?deep:'#e5e3cb',4)+b(255,79,92,22,ivory,4,steel))+
        next(1,k,299,133,110)+pick(0,n,180),
        (h?'远看缩尺。':'近看原样。')+(k?'深字配浅底。':'浅字浅底，对比弱。')+['标题较大。','信息较大。','两级文字大小相同。'][n]+task+'。'];
    }];
  });

  const lattice=(n,k,kind=0,tint=rose)=>{
    const inner=kind===1?r(3,q=>d(34*q-34,0,18,'none',tint,7)):
      r(kind===2?8:4,q=>at(0,0,oval(0,-34,kind===2?11:17,20,'none',tint,7)+l(0,-15,0,0,tint,7),1,360*q/(kind===2?8:4)))+d(0,0,12,tint);
    return b(-68,-67,136,134,'none',9,tint,9)+
      (n?'':r(kind===1?2:4,j=>at(0,0,l(51,0,66,0,tint,8),1,j*(kind===1?180:90))))+
      (n&&k?'':inner);
  };
  spec('paperwork',[45,49,65],(i,c,N,pick,slide,next)=>['点外框提起纸样，点连接处选保留或断开。切换背景，检查镂空处与背景的关系。',(n,k,h)=>{
    const kind=i===49?1:i===65?2:0;
    return [field()+tap(2,1-h,b(5,4,172,155,h?sky:blue,6)+(h?hill(91,111,.97)+tree(26,145,.87)+tree(150,148,.92):''))+
      tap(1,1-k,at(91,81,lattice(n,k,kind),.99))+
      box(187,7,165,145,ivory)+tap(0,1-n,lens('join',269,72,50,at(-119,0,lattice(n,0,kind),2.05),h?sky:blue))+
      T(270,143,n&&k?'中心留在桌面':n?'中间留有断口':'内外相连',149)+
      next(0,n,60,181,108)+next(1,k,180,181,118)+next(2,h,301,181,103),
      (n?'纸桥断开。':'纸桥贯通外框。')+(k?n?'只有外框被提起。':'中心随外框一同移动。':'平放时孤立部分也可能看似相连。')];
  }]);
  const relief=(n,mode=0)=>{
    const col=mode===0?soil:mode===1?deep:steel;
    return b(-61,-50,122,100,col,8)+r(4,q=>p('M-56 '+(-35+q*23)+'q21 -20 40 0t41 0t32 0','none',mode===0?deep:ivory,mode===0?6:n===2?1:6))+
      (mode===2?r(26,j=>l(j*4.4-56,-47,j*4.4-56,47,'#ffffff77',1.4)):'')+
      (n===1&&mode?oval(-13,-12,26,20,ivory):'');
  };
  spec('impression',[47,48,76],(i,c,N,pick,slide,next)=>['点样张放大观察，点左图切换条件。比较凸面、凹线和局部未着色处。图中纹样为示意。',(n,k)=>{
    const rub=i===48;
    return [field(ivory)+T(83,22,rub?'覆纸拓纹':i===76?'材料表面':'原版',123)+next(1,k,263,22,150)+
      tap(0,(n+1)%3,at(84,96,relief(n,rub?2:0),1.06))+
      arrow(159,94,190,94,rose,3)+tap(1,1-k,k?lens('print',271,97,62,at(17,14,mirror(true,relief(n,1)),1.74),ivory):
        at(269,97,mirror(true,relief(n,1)),1.07))+pick(0,n,180),
      ['凸面着色，凹线对应浅色纹样。','局部漏印留下不规则空白。','凹处积色，白线变细，局部可能消失。'][n]+(rub?'左侧为纸上拓纹，右侧为着色面转印。':i===76?'比较材料时先保持用色和压力相同。':'右侧为转印结果。')];
  }]);
  const flagPrint=(flip,col)=>mirror(flip,l(-21,-42,-21,45,col,8)+p('M-19 -39H36L13 -16L36 6H-19Z',col)+d(2,-15,8,col===ivory?rose:ivory));
  spec('stamp',[54],(i,c,N,pick)=>['点左侧小旗改印面，预测纸上朝向。点右侧揭开纸面，保持两边上端对齐。',(n,k)=>[
    field('#f0e5d2')+T(82,24,'印面',120)+T(275,24,'试印纸',120)+
    tap(0,1-n,b(17,35,132,116,rose,9)+at(82,94,flagPrint(!n,ivory),1.04))+
    arrow(157,93,199,93)+tap(1,1-k,b(209,35,132,116,ivory,9)+
      (k?tag(275,92,'揭开纸面',106,gold):at(274,94,flagPrint(n,rose),1.04)))+
    pick(0,n,180,3,143)+pick(1,k,180,146,213),
    '印面小旗朝'+(n?'右':'左')+'。'+(k?'上边仍朝上，试着预测左右。':'纸上小旗朝'+(n?'左':'右')+'。')]]);
  const actorFace=(a,z)=>d(0,0,63,'#ffd297',soil,1.8)+p('M-61 -5Q-76 -40 -38 -59Q3 -85 39 -54Q73 -38 61 -11L47 -26Q33 -22 7 -41Q-20 -17 -49 -29Z',deep)+
    r(2,j=>at(j?24:-24,-3,oval(8*(j?1:-1),18,12,7,pink)+
      p('M-13 -12Q0 '+[ -16,-26,-25][a]+' 13 -12','none',soil,4)+
      (a===1?p('M-10 5Q0 -4 10 5','none',deep,4):oval(0,2,7,a?11:7,deep)+d(1,-1,2.7,ivory))))+
    (z===2?oval(0,33,9,11,rose):p('M-17 27Q0 '+(z?48:27)+' 17 27','none',soil,5));
  spec('portrait',[55],(i,c,N,pick)=>['点眼睛或嘴形分别调整，观察两处组合。右侧是局部放大。保留同一张脸的轮廓和发型。',(n,k)=>{
    const face=actorFace(n,k);
    return [field(ivory)+at(90,85,face,1.06)+tap(0,(n+1)%3,b(17,29,145,71,'transparent')+lens('eyes',263,44,37,at(-42,6,face,1.8)))+
      tap(1,(k+1)%3,b(16,101,146,56,'transparent')+lens('mouth',263,124,36,at(0,-54,face,1.7)))+
      pick(0,n,180,3,177)+pick(1,k,180,180,177),'眉眼'+N(0)[n]+'，嘴形'+N(1)[k]+'。结合其他细节和处境描述神情。'];
  }]);
  spec('ink',[56],(i,c,N,pick,slide,next)=>['点笔杆改变用锋，点墨碟切换浓淡。看笔尖相对笔痕的位置，以及线和面的差别。',(n,k)=>{
    const tint=k?'#8f9998':'#203239',width=n?44:13;
    return [field('#f6efd9')+tap(1,1-k,layer(57,53,44,31,'#565d60',deep)+oval(57,51,34,21,tint,ink,1.5))+
      fade(.3,r(8,j=>l(31,95+8*j,335,95+8*j,'#d6be90',.8)))+
      tap(0,1-n,p('M49 134Q116 89 170 113T278 118','none',tint,width)+
        r(4,j=>p('M44 '+(135+j*2)+'Q111 '+(96+j*3)+' 168 '+(117+j*3)+'T277 '+(122+j*3),'none',tint,1.1))+
        at(277,n?100:119,p('M0 0Q-11 -9 -8 -24H8Q11 -12 0 0Z',tint,ink,1)+b(-8,-98,16,73,sand,3,soil)+b(-8,-37,16,14,deep,2)+d(0,0,4,rose),1,n?46:9))+
      tag(166,34,n?'笔锋偏向一侧':'笔锋居中',122)+pick(0,n,180,3,176)+pick(1,k,180,181,175),
      (n?'侧锋偏向一侧，形成较宽色面。':'笔锋沿线条中间行进，笔痕较细。')+(k?'本次墨色较淡。':'本次墨色较浓。')];
  }]);
  spec('road',[57],(i,c,N,pick,slide,next)=>['向上或下拖远灯底部，点路面切换辅助线。两盏灯实际同高，滑尺各格为图面上的等距离。',(n,k)=>{
    const z=1-.13*n,place=s=>at(180-115*s,47+120*s,l(0,0,0,-90,deep,5)+b(-9,-6,18,8,steel,3)+d(0,-91,11,gold,deep,2),s);
    return [field(sky)+d(327,34,17,gold)+hill(75,44,.85)+hill(259,49,.78)+
      b(0,47,360,153,'#a4ccac',0)+tap(1,1-k,p('M180 47L60 200H300Z',steel)+
      r(9,j=>{const a=1/(1+.52*j);return l(180,47+116*a,180,47+143*a,paper,6*a);}))+
      r(5,j=>{const a=1/(1+.67*j);return pineTree(180+140*a,47+114*a,1.87*a);})+
      (k?'':l(180,47,33,200,plum,1.8,'6 4')+l(180,47,327,200,plum,1.8,'6 4')+
        l(180,47,65,76,plum,1.6,'5 4')+d(180,47,4,rose)+tag(177,21,'消失点',91))+
      place(1)+drag(0,place(z),-15.6,true)+knob(0,180-115*z,47+120*z,-15.6,true)+next(1,k,294,25,89)+
      slide(0,n,181,89,222),'此时远处灯的图上高度约是近处的 '+Math.round(z*100)+'%。'+(k?'比较两盏灯的图上高度。':'虚线指向同一个点。')];
  }]);
  spec('diagrams',[51,53],(i,c,N,pick,slide,next)=>{
    const food=i===51;
    return ['点击甲栏轮换统一图例，点击乙栏改变口径。数值用于练习读图。',(n,k)=>{
      const u=n+2,v=k&&!food?4:u;
      return [field()+[u,v].map((unit,j)=>{
        const count=6*(j+1),D=food?'克':'人';
        return tap(j,j?1-k:1-n,at(0,j*76,box(7,6,346,70)+
          icon(food?j?'农':'饭':j?'队':'众',40,39,.71)+T(101,28,(j?'乙 ':'甲 ')+count+D,65)+
          r(count/unit,q=>d(151+35*q,27,12,j?teal:plum)+T(151+35*q,32,unit,20,paper))+
          T(191,62,(food?'每 '+(j&&k?50:100)+' 克样品 · ':'')+'每点 '+unit+' '+D,275)));
      }).join('')+next(0,n,62,180,110)+pick(1,k,180,118,240),
      '甲 '+6/u+' 点，乙 '+12/v+' 点。'+(k?'两栏口径不同。'+(food?'若按相同比例折合，乙每 100 克样品含 24 克。':'应先统一每点代表的人数。'):'两栏可以按相同图例比较。')];
    }];
  });
  spec('balance',[59,70],(i,c,N,pick,slide,next)=>['横拖红色重心标记或底座边界，点插接处切换松紧。只讨论静止和水平放置的简化模型。',(n,k,h)=>{
    const x=131+k*22,w=n*22;
    return [field(ivory)+grid(21,32,220,121,10,4)+b(15,151,241,13,sand,3)+b(131-w,138,2*w,13,pine,3)+
      p('M131 139L'+x+' 84','none',teal,16)+tap(2,1-h,b(x-14,71,28,23,soil,4)+
        at(x+(h?12:0),50,b(-25,-23,50,48,teal,9)+r(2,j=>d(j?10:-10,-5,5,paper))+b(-9,21,18,9,ochre,2),1,h?21:0))+
      l(x,69,x,151,rose,2,'5 4')+drag(1,d(x,69,10,rose,paper,2)+d(x,69,20,'transparent'),22)+knob(0,131+w,144,22)+
      next(2,h,307,31,94)+tag(308,91,k>n?'越界':n===k?'在边缘':'投影在内',87,k>=n?blush:mint)+
      slide(0,n,181,25,114)+slide(1,k,181,217,114),
      '重心投影'+(k>n?'越过支撑范围，有倾倒趋势。':n===k?'在支撑边缘，处于临界位置。':'位于支撑范围内。')+(h?'还要检查松开的接口。':'接口已对齐。')];
  }]);

  const performer=(arm,x,y,s,cloth,low=0,step=0)=>at(x,y,
    oval(0,1,28,4,'#15233555')+r(2,j=>{const a=j?1:-1;
      return p('M'+(a*6)+' '+(-27+low)+'L'+(a*(9+low*.7))+' '+(-15+low/2)+'L'+(a*(10+step))+' -3','none',dark,6)+
        l(a*(8+step),-2,a*(14+step),-2,ivory,3)+
        at(a*7,-47+low,p('M0 0L'+(a*13)+' 12L'+(a*25)+' 19','none',cloth,7)+d(a*26,20,5,sand),1,-a*arm);
    })+b(-11,-52+low,22,29,cloth,7)+d(0,-66+low,14,sand,soil)+
    p('M-13 '+(-69+low)+'q5 -23 26 0l-12 -4Z',deep)+d(-5,-66+low,2,deep)+d(5,-66+low,2,deep),s);
  spec('choreography',[50,66,68,71],(i,c,N,pick,slide,next)=>{
    const hint={50:'对照肢体停顿和人物回应。',66:'比较两版的展开时点。',68:'检查侧移后何时收脚。',71:'检查动作如何进入、延续和结束。'}[i];
    return [hint+'点拍点换时刻，点左侧换幅度，点右侧换表现方式。仅观察图中角色。',(n,k,h)=>{
      const pose=(j,q)=>{
        const t=(j&&k===1?[0,.1,.12,1]:i===71?[0,.45,1,.73]:[0,.33,.66,1])[q-1],arm=(h?85:53)*t+5,low=j&&k===2?[0,11,8,2][q-1]:0;
        return performer(arm,(i===68?[-13,0,13,13][q-1]:0),0,.98,j?gold:sea,low,i===68&&q===2?10:1);
      };
      return [stageSet()+r(4,j=>press(0,j+1,n,84+j*64,21,(j+1)+' 拍',59))+
        r(2,j=>tap(j?1:2,j?(k+1)%3:1-h,at(93+j*174,137,
          (n>1?fade(.31,pose(j,n-1)):'')+pose(j,n)))+T(93+174*j,158,j?'乙 · '+N(1)[k]:'甲 · 逐拍',135,paper))+
        pick(1,k,182,3,245)+next(2,h,300,182,99),
        '第 '+n+' 拍。'+['两版展开进度相同。','乙版在前几拍停留，最后一拍迅速打开。','乙版在中间两拍降低重心。'][k]+
        (i===68?['准备。','侧移。','收脚。','停住。'][n-1]:'')+'当前幅度'+N(2)[h]+'。'];
    }];
  });
  const shadowFigure=move=>{
    const piece=(x,y,a)=>at(x,y,b(-6,-3,12,43,dark,5)+d(0,1,4,coral),1,a);
    return b(-18,-15,36,63,dark,6)+d(0,-31,23,dark)+p('M-28 -48L-6 -70L26 -48Z',rose)+
      d(12,-36,4,ivory)+piece(-15,-3,move?93:21)+piece(16,0,move?-125:-36)+b(-17,41,11,29,dark,4)+b(6,41,11,29,dark,4);
  };
  spec('craft',[52],(i,c,N,pick,slide,next)=>['点击画面换底或操演，再改换工艺。观察哪些地方透底、哪些关节能动、哪些仍有纸面。',(n,k)=>{
    const art=n===0?lattice(0,0,2):n===1?shadowFigure(k):b(-69,-62,138,124,ivory,5,soil,3)+at(0,0,printedFish(2,1,teal,rose),.78);
    return [field()+tap(1,1-k,b(8,5,194,154,k?sky:'#ffe0a7',8)+at(105,82,art,.93))+
      next(1,k,279,54,132)+T(279,103,['纸桥连通','关节活动','纸面保留'][n],134)+pick(0,n),
      ['镂空处透出背景，内外有纸桥。','关节把不同部件连接成影偶，操演时手臂改变方向。','印画保留整张纸上的色块与留白。'][n]+(k?'背景已换为蓝色。':'当前背景偏黄。')];
  }]);
  const film=(w,h)=>b(-w/2,-h/2,w,h,dark,6)+r(2,j=>r(8,a=>b(-w/2+7+a*(w-13)/8,(j?1:-1)*(h/2-5)-1.5,6,3,paper,1)));
  spec('seconds',[63],(i,c,N,pick,slide)=>['开头末尾合计 30 秒不变。拖动台前和后台画面核算时长，检查三分钟片长。时长不能证明同时发生。',(a,z)=>{
    const t=a+z+30,X=v=>19+1.4*v;
    return [field()+r(2,j=>drag(j,at(j?267:92,49,film(164,86)+b(-75,-34,150,68,j?sky:ivory,2)+
      (j?icon('机',0,1,.84)+icon('屏',45,1,.58):av(-25,2,1,0,.87,true)+av(24,2,2,0,.87)),1),1.4))+
      T(92,111,'台前 '+a+' 秒',143)+T(267,111,'后台 '+z+' 秒',143)+
      [15,a,z,15].map((v,j)=>b(X([0,15,15+a,15+a+z][j]),124,1.4*v,21,[steel,teal,plum,steel][j],1)).join('')+
      l(X(180),116,X(180),152,rose,3)+slide(0,a,178,26,113)+slide(1,z,178,222,113),
      '合计 '+t+' 秒，'+(t>180?'超出 '+(t-180)+' 秒。':t<180?'还可以安排 '+(180-t)+' 秒。':'恰好三分钟。')+'灰色是开场和收束，红线是时长上限。'];
  }]);
  const shotFrame=(i,k)=>{
    const shot=i===67?b(-45,6,90,13,leaf)+l(-42,1,42,1,teal,4)+(k?icon('众',0,-2,.64):''):
      i===72?k?icon('剧',0,-1,.67):av(0,-1,1,0,.6,true):
      i===73?k?town(0,-1,.65)+av(-31,2,0,0,.46,true):icon('扫',11,-1,.71)+icon('箱',-16,1,.53):
      k?icon('文',-12,-1,.62)+icon('问',20,-4,.47):icon('问',-27,0,.58)+icon('文',5,-2,.6);
    return film(126,76)+b(-58,-29,116,57,k?ivory:sky,1)+at(0,-8,shot,.91);
  };
  spec('cut',[67,72,73,78],(i,c,N,pick,slide,next)=>{
    const names={67:['空操场','人群出现'],72:['人物手势','场地变化'],73:['整理场地','重新开放'],78:['提前交代','末尾揭示']}[i];
    return ['点上排镜头交换次序，点下排副本切换同步。核对两版观众先获得的线索。',(n,k)=>[
      field()+r(2,j=>tap(j,j?1-k:1-n,T(41,49+j*89,j?k?'旧副本':'已同步':'剪辑',70)+
        r(2,q=>{const s=q^(j&&k?0:n);return at(148+139*q,47+j*89,shotFrame(i,s)+T(0,24,names[s],110));})))+
      T(179,194,k?n?'顺序不同':'旧版恰好同序':'两版次序同步',285),
      '编辑版先看「'+names[n]+'」，再看「'+names[1-n]+'」。'+(k?n?'副本仍是反向次序。':'旧副本恰好同序，调换剪辑试试。':'当前两版次序同步。')+
      ({67:n?'更像散场。':'更像聚集。',72:'手势表演和场地转换是两类手段。',73:'先后顺序不等同于因果证据。',78:'比较原文时也标出线索在哪一段揭示。'})[i]]];
  });

  spec('gutter',[69],(i,c,N,pick,slide,next)=>['点书页换封面或图表，点右侧换版本。红色带代表装订遮挡区。虚拟报名活动可多选。',(n,k)=>{
    const x=k?110:79;
    return [field('#eee0c9')+tap(0,1-n,b(22,7,211,154,ivory,7,soil,1.3)+
      (n?T(135,31,'多选报名人数',175)+r(3,j=>T(88,64+j*36,['画','舞','剧'][j],25)+b(107,49+j*36,[96,72,48][j]*(k?1:[.5,1,1.5][j]),18,[teal,lake,plum][j],4)+
        T(219,64+j*36,[8,6,4][j],23)):T(x,49,'艺苑作品集',107,deep,20)+at(128,110,printedFish(2,0,teal,coral),.91))+
      b(25,7,32,154,'#c5484888',2)+r(6,j=>l(14,26+j*22,38,26+j*22,steel,6)))+
      next(1,k,296,51,110)+T(296,99,n?k?'统一尺度':'尺度混用':k?'标题移出':'标题被压',112)+pick(0,n),
      n?k?'三条共用每人 12 单位长度，多选人数可以分别比较。':'原稿用了不同尺，条长会误导。':k?'标题移出订口。':'标题左边压进订口。'];
  }]);
  spec('provenance',[75,77,82],(i,c,N,pick,slide,next)=>{
    const [a,z,n1,n2]=({75:['文','剧','旧信原件','情景重演'],77:['图','画','历史资料','馆藏说明'],82:['册','众','修缮记载','重演画面']})[i];
    return ['比较两类课堂示意材料。点其中一幅追查出处，点底部切换题注，看看单写主题会遗漏什么。',(n,k)=>[
      field(ivory)+r(2,q=>tap(0,q,at(91+178*q,75,b(-81,-68,162,142,q===n?mint:paper,8,q===n?pine:steel,q===n?2:1)+
        T(0,-41,N(0)[q],152)+icon(q?z:a,0,1,1.1)+tag(0,51,k?q?n2:n1:'同一主题',136,k?ivory:sky))))+
      pick(1,k),N(0)[n]+'。'+(k?'该查'+(n?n2:n1)+'。':'只写主题不能识别两者的出处。')+
      (i===77?'画面所描绘的时间不等于版本年代。':n?'表演细节无法仅凭左侧材料核定。':'原始记录仍需查作者、时间与保存来源。')]];
  });
  spec('forum',[80,81],(i,c,N,pick,slide,next)=>{
    const council=i===81;
    return ['演练一次校园展览讨论。点任务换提问，点人物看双方如何接话。',(n,k)=>{
      const line=council?[['为何选择这张图？','能查到拍摄时间。'],['来源不清能展出吗？','先查原件，也可换图。']][n]:
        [['为什么挡住门？','我想让观众先登记。'],['换个位置试试？','我把登记桌移到侧边。']][n];
      return [stageSet()+tap(1,1-k,cloud(k?234:109,35,202,line[k],gold)+av(74,110,0,0,1.07,!k)+av(287,110,2,0,1.07,!!k))+
        tap(0,1-n,council?icon(n?'文':'画',171,94,1.12):b(152,65,55,62,ivory,2)+b(160,74,39,53,soil,1)+icon('案',n&&k?227:178,117,.88))+
        T(180,158,k?'角色回应':'观众提问',137,ivory)+pick(0,n,182),
        N(0)[n]+'。'+N(1)[k]+'“'+line[k]+'” '+(council?'听两侧同学的理由，再以策展顾问身份核对证据。':n?'再看门口通行与登记是否兼顾。':'先追问角色目标，再考虑换行动。')];
    }];
  });
  const mistPeak=(x,y,s,height,tint)=>at(x,y,'<g transform="scale(1 '+height+')">'+
    p('M-75 0Q-48 -19 -39 -48Q-31 -60 -16 -55Q-9 -68 -3 -89Q5 -103 13 -82L31 -49L41 -43L52 -14L73 0Z',tint)+
    r(8,j=>p('M'+(1+j*2)+' '+(-82+j*6)+'q-3 16 -17 33l-10 26','none','#ffffff30',2.2))+
    p('M-75 0Q-48 -19 -39 -48Q-31 -60 -16 -55Q-9 -68 -3 -89Q5 -103 13 -82L31 -49L41 -43L52 -14','none','#3b51565c',1.4)+'</g>',s);
  spec('landscape',[83],(i,c,N,pick,slide,next)=>['点山水切换高远、深远、平远，点远山色样换笔调。沿人物与远山之间的留白寻找视线。',(n,k)=>{
    const pale=k?'#9fc1b3':'#aeb7b0',mid=k?'#71988a':'#748886';
    const scene=[mistPeak(82,134,.94,1.28,pale)+mistPeak(182,148,1.13,1.33,mid)+mistPeak(252,161,.9,.75,ink),
      mistPeak(165,102,.77,.89,pale)+mistPeak(236,136,1.14,1.1,mid)+mistPeak(59,154,1.33,1.12,ink)+mistPeak(293,154,1.11,.69,deep),
      r(5,j=>mistPeak(32+j*76,102+9*sin(j*81),.93,.37+.12*sin(j*63),j%2?pale:mid))+r(9,j=>l(53+28*j,116+j%3*7,102+26*j,116+j%3*7,'#97aba8',1.4))][n];
    return [field('#f8f1de')+tap(0,(n+1)%3,scene+
      p('M0 124Q42 138 94 139L151 162H0Z','#2f5956')+pineTree(33,141,1.13)+pineTree(57,142,.78)+person(89,140,rose,.54))+
      next(1,k,292,22,116)+pick(0,n,182),
      ['从谷底小人仰望峰顶。','在近山前沿谷地探向后山。','视线越过开阔水面望向远处。'][n]+'远山用'+N(1)[k]+'。'];
  }]);

  const animal=(n,detail=true)=>{
    const fur=detail?[gold,ivory,'#ddae84'][n]:sand;
    return (detail?r(2,j=>at(j?23:-23,-17,
      [d(0,0,11,fur,soil,2)+d(0,0,6,pink),at(j?-8:8,-7,oval(0,0,8,24,fur,soil,1.6)+oval(0,0,4,17,pink),1,j?13:-13),
       mirror(!j,p('M-8 5Q9 -4 12 -22Q17 -3 8 10Z',ivory,soil,2))][n])):'')+
      oval(0,5,31,27,fur,soil,1.6)+r(2,j=>d(j?12:-12,5,3,deep))+
      (detail&&n===0?r(3,j=>l(-8+8*j,-17,-8+8*j,-9,soil,3)):'')+
      (detail&&n===2?oval(0,18,15,9,pink,soil,1.5)+d(-6,18,2,soil)+d(6,18,2,soil):
        p('M-5 12H5L0 17Z',rose)+p('M-9 21Q-5 25 0 18Q4 25 9 21','none',soil,1.5));
  };
  spec('zodiac',[84],(i,c,N,pick,slide,next)=>['点边框统一版式，点头像切换动物特征。哪些细节帮助你把同一组中的三只动物区分开？',(n,k)=>[
    field('#e2e4da')+r(3,j=>at(61+j*119,81,
      tap(0,1-n,b(-54,-70,108,137,n?ivory:[ivory,sky,mint][j],n?5:[5,26,3][j],n?rose:[rose,teal,blue][j],3)+
        r(6,q=>b(-46+17*q,-62,9,5,n?rose:[rose,teal,blue][j],2)))+
      tap(1,1-k,at(0,4,animal(j,!k),1.06)+T(0,54,k?'辨认线索少':['虎','兔','牛'][j],99))))+
    pick(0,n,180,3,188)+pick(1,k,180,192,164),
    (n?'统一边框和点缀色。':'三张边框和配色不同。')+(k?'特征隐去后很难辨别。':'保留额纹、长耳和弯角，三种形象仍能分辨。')]]);
  spec('lantern',[85],(i,c,N,pick,slide,next)=>['点灯罩推进透光设计，点背景或右上角换明暗。哪些形状来自反光，哪些来自开窗？',(n,k)=>{
    const shell=n?'#293852':'#e3a169',edge=n?'#6985a2':soil,eye=k?'#ffe6a1':shell;
    return [tap(0,1-n,field(n?'#12233d':'#f6e9bc'))+tap(1,(k+1)%3,at(107,84,
      r(2,j=>at(j?45:-45,-39,d(0,0,23,shell,edge,2)))+oval(0,1,63,58,shell,edge,2)+
      r(2,j=>at(j?25:-25,-8,(n&&k?fade(.2,d(0,0,22,gold)):'')+d(0,0,11,eye,k?gold:edge,2)))+
      p('M-21 19Q0 42 21 19','none',k===2?gold:edge,k===2?9:2)))+
      next(0,n,270,27,126)+b(213,57,116,76,deep,8)+r(2,j=>d(249+43*j,81,8,k?gold:steel))+l(248,111,294,111,k===2?gold:steel,8)+
      T(271,153,'透光位置',130,n?paper:ink)+pick(1,k,181),
      ['没有开透光窗。','两眼可透光。','眼睛和嘴都能透光。'][k]+(n?'暗处主要看透出的光。':'白天还可看到外壳颜色和线条。')];
  }]);
  const bird=(col,scarf,pose)=>p('M-12 4L-37 -9L-27 16L-4 22',col,soil)+oval(0,5,26,22,col,soil,1.6)+
    at(-4,5,oval(-8,1,14,7,ivory,soil),1,pose)+d(14,-14,16,col,soil,1.5)+p('M29 -17L40 -11L29 -9Z',orange)+d(19,-18,3,ink)+
    (scarf?l(-1,-3,26,-2,rose,6)+p('M-1 -4L-27 -18L-25 -10L-31 -5Z',rose):'');
  spec('sequence',[86],(i,c,N,pick,slide,next)=>['点中格改变外形，试着把颜色和围巾分别改掉。对照固定的首末两格，找出还能认出同一形象的理由。',(n,k,h)=>[
    field()+r(3,j=>tap(0,1-n,at(60+120*j,85,film(114,137)+b(-51,-57,102,113,sky,3)+d(-34,-40,9,gold)+
      p('M-49 38Q-10 26 49 40V54H-49Z',mint)+
      at(0,j===1?-7:10,j!==1?bird(gold,true,j===0?24:-21):n?printedFish(2,1,k?blue:gold,teal)+(h?'':l(11,-19,11,18,rose,7)):bird(k?blue:gold,!h,9),j===1&&n?.59:1.08))))+
    next(0,n,57,181,98)+next(1,k,172,181,99)+next(2,h,294,181,109),
    '首末格是黄色小鸟配红围巾。中格'+(n?'换成小鱼。':'保留鸟的轮廓。')+(k?'颜色改变。':'颜色相同。')+(h?'围巾隐藏。':'红围巾保留。')]]);
  spec('reviewArt',[87],(i,c,N,pick,slide,next)=>['点人物改变手势和关注方向。再切换读图任务，分清可直接观察的细节与自己的推断。',(n,k)=>{
    const comment=['三个人和一幅画。',n?'手势指向不同位置。':'手势都朝向画面中心。',n?'可能在分头完成任务，还需了解情境。':'可能在讨论这幅画，还需了解情境。',n?'若想突出中心，可试着收拢视线再比较。':'若要突出画作，手势使视线集中。'][k];
    return [field(ivory)+tap(0,1-n,icon('画',180,48,1.07)+r(3,j=>{
      const x=65+115*j;
      return av(x,120,j,0,.77,true)+arrow(x,90,n?x+[-34,28,30][j]:180,n?[57,65,70][j]:62,k===1?rose:steel,k===1?4:2);}))+
      next(0,n,289,21,112)+tag(79,21,N(1)[k],112,gold)+pick(1,k,180),comment];
  }]);
  spec('stencil',[88],(i,c,N,pick,slide,next)=>['拖动连接数，点左框把版提起，再比对右侧印迹。只使用能随外框移动的部分转印。',(n,k)=>{
    const y=100-18*k,joins=(x,y,col)=>r(n,j=>at(x,y,b(-5,-53,10,33,col,1),1,360*j/n));
    return [field()+box(9,6,162,155,sky)+tap(1,1-k,b(25,y-58,129,116,soil,4)+d(90,y,48,sky)+
      d(90,n?y:100,27,soil)+joins(90,y,soil))+
      box(187,6,166,155,ivory)+d(270,92,48,blue)+(n?d(270,92,27,ivory)+joins(270,92,ivory):'')+
      T(271,30,'印迹',127)+next(1,k,84,180,132)+slide(0,n,180,190,144),
      n?'保留 '+n+' 处连接，中心连在版上，环纹被分出 '+n+' 处断口。':'中心没有连接，提版后中心留在原处。仅用外版会印成实心圆。'];
  }]);
  spec('inbetweens',[89],(i,c,N,pick,slide)=>['横拖第一把尺增加过渡帧，第二把尺调帧率。橙色是过渡位置，灰线表示每张画面开始的时刻。比较同一段 18 格位移。',(n,k)=>{
    const count=n+2,span=n+1;
    return [field()+T(94,21,count+' 张 · '+span+' 段',171)+T(270,21,k+' 帧／秒',156)+
      grid(27,34,306,60,18,1)+drag(0,r(count,j=>{
        const q=j/span,x=27+306*q;
        return at(x,65,at(0,0,bird(!j||j===span?teal:orange,true,35*cos(360*q)),.58)+T(0,44,j+1,25));
      }),29)+l(28,136,332,136,steel,2)+drag(1,r(count,j=>l(28+133*j/k,126,28+133*j/k,145,j===span?rose:dark,j===span?4:2)),-10)+
      slide(0,n,179,23,119)+slide(1,k,179,220,112),
      '共 '+count+' 张、'+span+' 段。每段约 '+f(18/span)+' 格，首末帧开始时刻相差约 '+f(span/k)+' 秒。帧率越高，固定帧数播放越快。'];
  }]);


  const lessons=[
    [0,"arts.anthem-use-and-singing-etiquette","在学校国歌环节辨认合适的演唱与礼仪","学校演唱国歌时，听从现场安排，态度庄重，以获准的标准材料学习歌曲。班级正式活动和日常唱游各有明确的任务。",[{"name":"阶段","labels":["正式环节","日常唱游"],"start":0},{"name":"状态","labels":["留出空间","遮挡视线","前排交流"],"start":0}]],
    [1,"arts.listen-for-pitch-order","比较声音的高低和出现顺序","高低描述声音的音高。高音可以很轻，低音也可以很响。比较时听音调位置。",[{"name":"甲位置","min":1,"max":7,"start":2,"unit":"级","step":1},{"name":"乙位置","min":1,"max":7,"start":5,"unit":"级","step":1},{"name":"顺序","labels":["甲先","乙先"],"start":0}]],
    [2,"arts.listen-respectfully-and-compare-afterward","在共同听赏时专注并给别人留出聆听空间","准备好再播放，讨论留到共同约好的暂停或结束时点。有需要可按老师安排调整座位、音量或获得同等的体验方式。",[{"name":"阶段","labels":["共同听赏","交流时间"],"start":0},{"name":"状态","labels":["留出空间","遮挡视线","前排交流"],"start":0}]],
    [3,"arts.compare-short-music-from-different-cultural-settings","从地方童谣、戏曲和其他短曲里找听赏线索","先记录教师给出的曲目、来源与常见表演情境，再听语言、发声、节奏和伴奏的差别。把听到的细节和介绍中的背景分别说明，也欢迎表达自己对不同音乐的感受。",[{"name":"维度","labels":["资料出处","听到的特点"],"start":0},{"name":"材料","labels":["两份都看","暂收乙份"],"start":0}]],
    [4,"arts.compare-sound-duration-and-performing-sources","在真人与乐器的示范中比较长短和声源","相同音高的声音可持续不同时间。比较同一课堂听赏中的童声、成人歌声和打击乐时，要先听清样例怎样发声，再用自己的词描述。真实声源可用教师提供的音响或现场演示复查。",[{"name":"原长","min":2,"max":6,"start":4,"unit":"格","step":2},{"name":"处理","labels":["缩短一半","保持原长","扩大一倍"],"start":1}]],
    [5,"arts.compare-two-childhood-artworks-by-visible-details","用看得见的细节比较表现儿童生活的作品","先看作品画了谁、他们在做什么，并注意重复花纹或颜色的变化。可以补查作品出处再说文化背景。",[{"name":"每幅人数","min":3,"max":6,"start":4,"unit":"人","step":1},{"name":"线索","labels":["站位","加场景","加图案"],"start":1}]],
    [6,"arts.count-interval-degrees-including-both-notes","把起音和止音都数进去，读出两个音相隔几度","把音名当成台阶。两个音完全相同时是同度。从 2 到 4，依次数 2、3、4，一共三个音名，是三度。音程向下也用这种数法。先后弹或同时弹，同一对音的度数相同。",[{"name":"甲位置","min":1,"max":7,"start":2,"unit":"级","step":1},{"name":"乙位置","min":1,"max":7,"start":5,"unit":"级","step":1},{"name":"顺序","labels":["甲先","乙先"],"start":0}]],
    [7,"arts.listen-to-a-short-piece-and-name-a-clue","用听到的线索说出音乐的情绪和形象","可用轻柔、活泼等词说感受，并指出哪一处声音给了自己这个印象。童谣、民歌、戏曲片段或器乐片段可作适龄比较。",[{"name":"维度","labels":["力度","速度"],"start":0},{"name":"材料","labels":["两份都看","暂收乙份"],"start":0}]],
    [8,"arts.percussion-layer-and-drum-syllable","用口念节奏和简单打击乐伴奏","先跟教师学一小组节奏口令，稳稳念出并击打，再加入歌曲。伴奏听得见歌声，也要与歌唱同时收尾。",[{"name":"观察位置","min":1,"max":8,"start":3,"unit":"格","step":1},{"name":"动作","labels":["落在拍上","留出空格","移到拍间"],"start":0}]],
    [9,"arts.change-block-chords-to-a-broken-accompaniment","用同一组和弦音改编柱式与分解伴奏","和弦各音从同一时点一起响，形成柱式效果。保持和弦成员，让这些音先后出现，就能得到分解伴奏。",[{"name":"根音","labels":["do","re","mi","fa"],"start":0},{"name":"处理","labels":["同时出现","分别出现"],"start":0}]],
    [10,"arts.compare-long-and-short-song-phrasing-against-the-beat","从行腔和节拍辨认蒙古族长调与短调的典型唱段","有的唱段一个字铺开多个音，句子舒展，节拍伸缩较自由。另一些唱段字音较集中，乐句方整，拍点容易跟随。比较长调、短调要合看这些特征，曲名或演唱总时长不能单独决定体裁。",[{"name":"原长","min":2,"max":6,"start":4,"unit":"格","step":2},{"name":"处理","labels":["缩短一半","保持原长","扩大一倍"],"start":1}]],
    [11,"arts.hear-movement-in-melody-by-step-and-leap","听辨旋律的级进、跳进与同音反复","逐个对比相邻音的高度。级进沿音阶相邻位置移动，跳进跨过至少一个音阶级，重复音留在相同位置。听到的走向可先用点和线标记。",[{"name":"甲位置","min":1,"max":7,"start":2,"unit":"级","step":1},{"name":"乙位置","min":1,"max":7,"start":5,"unit":"级","step":1},{"name":"顺序","labels":["甲先","乙先"],"start":0}]],
    [12,"arts.read-solfege-and-layered-beats-from-a-short-score","按简谱唱名、音符和共同时点读两行节奏谱","先定每格一拍，读出休止和发声位置。简谱中的数字可按给出的调对应唱名，然后跟老师分声部读出两行。音名如 C、D，唱名如 do、re，用途有区别。",[{"name":"观察位置","min":1,"max":8,"start":3,"unit":"格","step":1},{"name":"动作","labels":["落在拍上","留出空格","移到拍间"],"start":0}]],
    [13,"arts.record-claims-after-a-complete-listening","完整聆听并用听到的具体证据交流","先听完整的指定片段，再在笔记上标出大致时点和听到什么。班内讨论时可以提出不同解释，也可约定重放同一部分。",[{"name":"维度","labels":["开头","后段"],"start":0},{"name":"材料","labels":["两份都看","暂收乙份"],"start":0}]],
    [14,"arts.scale-note-durations-with-a-fixed-pulse","保持拍点和音序，用时值紧缩或放大同一旋律","同样的音序可以换一组时值。这里练习把每音时值同时放大一倍或缩短一半。拍点保持原速，改动能写进谱里，原来的音序和长短比例也能辨认。",[{"name":"原长","min":2,"max":6,"start":4,"unit":"格","step":2},{"name":"处理","labels":["缩短一半","保持原长","扩大一倍"],"start":2}]],
    [15,"arts.show-family-relationships-with-a-readable-picture-tree","用家庭树中的连线说明人物关系","先说清图中连线表示哪一种关系，再按同一规则连接每一组人物。图形和颜色不应掩盖关键的连接。",[{"name":"第一支箭头","labels":["奶奶到爸爸","奶奶到小满"],"start":1},{"name":"第二支箭头","labels":["爸爸到小满","小满到爸爸"],"start":0}]],
    [16,"arts.stack-diatonic-thirds-from-a-starting-note","从指定音向上叠三度构成原位和弦","在顺序排列的唱名中，每次隔一个唱名取下一个音。以 re 为起点可以得到 re、fa、la，接着是高音 do。最低音仍是起点时，这组音按原位排列。",[{"name":"根音","labels":["do","re","mi","fa"],"start":0},{"name":"处理","labels":["叠三音","再叠一音"],"start":0}]],
    [17,"arts.stay-with-a-common-meter-while-rhythm-varies","分辨共同节拍与在其上变化的节奏型","节拍是较稳定的拍点组织，节奏是声音或休止的具体长短组合。可用脚保持稳定拍点，手按另一组节奏轻拍，再检验它们在哪一拍相会。",[{"name":"观察位置","min":1,"max":8,"start":3,"unit":"格","step":1},{"name":"动作","labels":["落在拍上","留出空格","移到拍间"],"start":0}]],
    [18,"arts.track-a-triad-through-bass-inversion","和弦转位时辨认低音与根音","把原位三和弦的最低音移高八度，最低声部随之更换，三个音的名称仍相同。根音由还原为三度叠置时的起点决定。",[{"name":"根音","labels":["do","re","mi","fa"],"start":0},{"name":"处理","labels":["原位","第一转位","第二转位"],"start":0}]],
    [19,"arts.develop-a-short-motif-by-controlled-repetition-and-change","用复现与局部变化创编短节奏或旋律","可以保留开头两拍作为线索，再改变末音、节奏或力度。试听时说明改动是否服务于故事、情绪或节奏游戏。",[{"name":"方案","labels":["两段","三段","多次返回"],"start":1},{"name":"末段","labels":["按原设计","局部变化","换材料"],"start":0}]],
    [20,"arts.listen-for-theme-return-in-three-simple-forms","用主题的出现和返回听辨二段体、三段体和回旋","先给第一个清楚可记的主题标记 A。改换材料记作 B 或 C，听到同一主题回来继续用 A。二段、三段和回旋可通过各段顺序作初步比较。",[{"name":"方案","labels":["两段","三段","多次返回"],"start":0},{"name":"末段","labels":["按原设计","局部变化","换材料"],"start":0}]],
    [21,"arts.shape-a-four-phrase-period-by-opening-continuation-contrast-and-close","按起、承、转、合组织四个乐句","先听第一句提出什么旋律，再听第二句怎样接续，第三句用哪些变化造成对比，第四句怎样回应前句并收束。判断看乐句间的实际联系，具体回到哪段材料，应对照曲例。",[{"name":"方案","labels":["提出和承接","增加转折","有收束"],"start":2},{"name":"末段","labels":["按原设计","局部变化","换材料"],"start":0}]],
    [22,"arts.use-style-cues-from-folders-of-folk-music-and-opera","用音乐材料的出处解释民歌、器乐与戏曲的特点","民歌、民族器乐和戏曲可以在旋律、语言、伴奏与场合上各有特点。观察戏曲的唱念及动作在场景中的作用。用实际呈现的特征描述不同地区与群体的音乐。",[{"name":"维度","labels":["资料出处","听到的特点"],"start":0},{"name":"材料","labels":["两份都看","暂收乙份"],"start":0}]],
    [23,"arts.build-a-singing-repertoire-with-verified-complete-performances","用演唱记录检查曲目积累和背唱的完整度","课标要求每学年背唱四至六首，包括中国民歌或戏曲类片段。可用作品来源、合适的演出场合和完整演唱记录追踪自己的进步。",[{"name":"第一列记录","min":1,"max":4,"start":2,"unit":"份","step":1},{"name":"末列","labels":["完整背唱","仅片段","需提示"],"start":1}]],
    [24,"arts.plan-a-small-school-or-family-music-sharing","按实际听众和场地组织一次音乐分享","先了解活动地点、参加者和听众需要。与伙伴确认进场、独立或合作表演、音量和收尾；用一项听众反馈复查安排。",[{"name":"阶段","labels":["共同听赏","交流时间"],"start":0},{"name":"状态","labels":["留出空间","遮挡视线","前排交流"],"start":0}]],
    [25,"arts.compare-qupai-verse-pattern-and-melodic-treatment","从句格与曲调比较同名曲牌的不同唱段","曲牌有名称，也有相对稳定的曲调、句数、字数等格式。不同剧种可按自身声腔运用同名曲牌。先核对唱词分句和曲调线索，再说明具体唱法怎样相同、怎样不同。",[{"name":"维度","labels":["词格","字腔"],"start":0},{"name":"材料","labels":["两份都看","暂收乙份"],"start":0}]],
    [26,"arts.distinguish-stylized-and-dialect-speech-in-opera","用字腔和语调分辨戏曲韵白与方言白","一些剧种会使用规范化的韵白，也会采用接近地方口语的方言白。韵白的字音与抑扬常经明显处理；方言白可保留地方生活语气，也有舞台节奏。比较宜听语音和语调，不能只看角色或音量。",[{"name":"原长","min":2,"max":6,"start":4,"unit":"格","step":2},{"name":"处理","labels":["缩短一半","保持原长","扩大一倍"],"start":1}]],
    [27,"arts.map-improvised-movement-and-sound-to-a-graphic-score","用图形谱记录声势、动作与音乐问答","演出后与同伴尝试按谱复现，发现符号含义不清时修改。",[{"name":"观察位置","min":1,"max":8,"start":3,"unit":"格","step":1},{"name":"动作","labels":["落在拍上","留出空格","移到拍间"],"start":0}]],
    [28,"arts.organize-a-theme-project-in-a-small-musical-form","用二段、三段或短回旋组织合作音乐作品","确定表演材料和人员进入，试演后用同伴反馈说明一处实际变化。",[{"name":"方案","labels":["两段","三段","多次返回"],"start":1},{"name":"末段","labels":["按原设计","局部变化","换材料"],"start":0}]],
    [29,"arts.read-dotted-durations-against-common-pulse","在共同拍点中读附点时值与短节奏","附点增加原时值的一半，合唱时可先用语言或动作读出，再把节奏放回乐谱。",[{"name":"原长","min":2,"max":6,"start":4,"unit":"格","step":2},{"name":"处理","labels":["原长","附点后"],"start":1}]],
    [30,"arts.trace-an-emotion-change-to-more-than-one-musical-cue","用多项听觉线索解释音乐情绪转折","可比较力度、速度、配器或旋律方向，区分实际听到的线索与情感联想。",[{"name":"维度","labels":["力度","速度"],"start":0},{"name":"材料","labels":["两份都看","暂收乙份"],"start":0}]],
    [31,"arts.justify-a-genre-or-style-judgment-with-two-checkable-clues","用两项可核实证据说明体裁与音乐风格","比较中国民歌、器乐、戏曲及世界音乐时注明节目出处，遇到特征重叠可保留不确定判断。",[{"name":"维度","labels":["资料出处","听到的特点"],"start":0},{"name":"材料","labels":["两份都看","暂收乙份"],"start":0}]],
    [32,"arts.revise-a-multi-scene-music-piece-against-agreed-criteria","按共同标准修订多场景音乐作品","说明自己创作的意图，依据试演完整度、主题和音乐配合的记录修订一处。",[{"name":"方案","labels":["两段","三段","多次返回"],"start":0},{"name":"末段","labels":["按原设计","局部变化","换材料"],"start":0}]],
    [33,"arts.revisit-listening-claims-with-clear-criteria-and-evidence","按听赏标准复听并修订原先判断","得到反证时修改判断，保留前后记录。",[{"name":"维度","labels":["开头","后段"],"start":0},{"name":"材料","labels":["两份都看","暂收乙份"],"start":0}]],
    [34,"arts.infer-musical-expression-from-timbre-texture-and-meter","用音色、织体和节拍证据解释表达","分别记录同一时点的节拍、层次与声源，不用情绪词反推出所有声响都发生改变。",[{"name":"维度","labels":["声源","层次"],"start":0},{"name":"材料","labels":["两份都看","暂收乙份"],"start":0}]],
    [35,"arts.build-a-closed-instrumental-form-and-peer-review","用课堂乐器完成结构清楚的编奏及复演","规划开始、对比和收束，说明技法怎样服务主题；根据同伴记录的演奏时点，重复验证一次改动。",[{"name":"方案","labels":["两段","三段","多次返回"],"start":1},{"name":"末段","labels":["按原设计","局部变化","换材料"],"start":0}]],
    [36,"arts.compare-chinese-and-world-music-through-context-and-form","按来源和可听证据比较中外音乐风格","并列呈现传统民歌、器乐、戏曲或创作作品的听觉和演出情境证据，以代表性曲例说明风格并保留例外。",[{"name":"维度","labels":["资料出处","听到的特点"],"start":0},{"name":"材料","labels":["两份都看","暂收乙份"],"start":0}]],
    [37,"arts.plan-an-annual-song-repertoire-with-folk-and-opera-evidence","以民歌、戏曲唱段及经典歌曲留存演唱成果","曲目档案标明民歌、京剧或地方戏曲片段及其他歌曲的体裁和出处；用教师核查和可比录音说明进步。",[{"name":"第一列记录","min":1,"max":4,"start":2,"unit":"份","step":1},{"name":"末列","labels":["完整背唱","仅片段","需提示"],"start":0}]],
    [38,"arts.match-a-pottery-fragment-by-edge-and-pattern","同时按器物断口与纹样拼找残片","把纸片转到合适方向，先看边缘是否能合上，再看跨过接缝的纹样能否接续。证据不足时可以先留空。",[{"name":"观察","labels":["比对","放大接缝"],"start":0},{"name":"纹样偏移","min":-2,"max":2,"start":1,"unit":"格","step":1}]],
    [39,"arts.observe-outline-color-and-texture-in-nature","用外形、颜色和肌理说出自然物的特点","外形说轮廓像什么，色彩说颜色怎样变化，肌理说表面看起来或摸起来怎样。观察时保护周边生物，未经允许不触碰。",[{"name":"观察","labels":["外形","添叶脉","添锯齿"],"start":0},{"name":"颜色","labels":["深绿","黄绿"],"start":0}]],
    [40,"arts.read-a-public-sign-by-its-shape-and-lines","从形状、线条和颜色看公共标识的用处","标识通常用少量容易区分的图形传递意思。辨认方向要看箭头尖端与实际场景，并可结合文字确认。",[{"name":"图案","labels":["注意","禁止触摸","指路"],"start":0},{"name":"方向","labels":["原向","镜像"],"start":0}]],
    [41,"arts.build-an-image-by-adding-lines-to-a-simple-print","根据印痕的方向与轮廓添画出形象","先印一个形或转动画纸再看。找出可以当身体、头或翅的那部分，再添少量线条，不必盖住原来的形状。",[{"name":"步骤","labels":["底形","加眼睛","补齐外形"],"start":1},{"name":"朝向","labels":["向左","向右"],"start":0}]],
    [42,"arts.choose-and-place-landmarks-for-an-illustrated-route-map","用路线、转弯和地标画一幅能带路的图","把要走的路线先连通，再把看得见的标志放在路的相应一侧。由同伴从入口试走，检查在哪个路口需要补画。",[{"name":"提示","labels":["分路前","转弯后"],"start":0},{"name":"转向","labels":["左转","右转"],"start":0}]],
    [43,"arts.choose-and-revise-a-group-art-role-with-peer-feedback","根据小组分工完成美术作品并交流改进","可选择画背景、制作纸件、设计座位或记录过程。共同主题相同，具体做法可以有不同。反馈应引用可见的作品细节。",[{"name":"层级","labels":["标题突出","信息突出","相同字号"],"start":0},{"name":"背景","labels":["浅底浅字","留白深字"],"start":1},{"name":"预览","labels":["近看","远看"],"start":0}]],
    [44,"arts.compose-a-name-or-place-card-with-a-clear-layout","为小组活动设计看得清的名片或席卡","先确定名片或席卡给谁使用及摆在哪里。名字和最重要的标记留出清楚的位置，再加简单纹样。",[{"name":"层级","labels":["标题突出","信息突出","相同字号"],"start":0},{"name":"背景","labels":["浅底浅字","留白深字"],"start":1},{"name":"预览","labels":["近看","远看"],"start":0}]],
    [45,"arts.leave-connected-bars-when-designing-a-paper-window","用有连接的纸条和空处组成花窗","用纸条先排出窗格再固定。把小窗举起检查：需要保留的纸条要和窗框或别的窗格相连，需要透景的空处要留出来。",[{"name":"连接","labels":["保留","断开"],"start":0},{"name":"检查","labels":["平放","提起纸框"],"start":0},{"name":"背景","labels":["蓝纸","窗外"],"start":1}]],
    [46,"arts.make-a-season-or-animal-colour-palette-from-observation","从实物或画面提取能说明对象的配色","先找最大的色块，再找局部变化。要画不同季节或同一动物不同阶段，可把小色块并排比较，并说出颜色来自哪里。",[{"name":"时点","labels":["先看","再看"],"start":0},{"name":"点缀面积","min":1,"max":8,"start":4,"unit":"格","step":1}]],
    [47,"arts.shape-an-art-surface-by-stamping-and-inking-a-relief-plate","分清版上凹线与着色凸面印出的不同痕迹","把泡沫试版压出浅槽，只给凸面薄薄着色后按印。槽内未沾色就会留下底纸色；印迹不清时先查是凹线被颜料填满还是凸面涂色不匀。",[{"name":"条件","labels":["正常接触","局部漏印","凹处积色"],"start":0},{"name":"视图","labels":["版与印迹","放大纸样"],"start":0}]],
    [48,"arts.transfer-a-texture-by-rubbing-or-printing","选择拓印或压印得到想表现的纹样","把薄纸覆在经允许的起伏物上轻擦可得到拓印纹样。把带颜色的简易版压到纸上可留下压印。先试印再选效果。",[{"name":"条件","labels":["正常接触","局部漏印","凹处积色"],"start":0},{"name":"视图","labels":["版与印迹","放大纸样"],"start":0}]],
    [49,"arts.use-cutting-and-weaving-to-make-a-small-craft","用撕、剪或编织完成小工艺品并检查连接","剪纸和编织要保留足够连接的位置。使用教师认可的安全工具。完成后检查纸条、装饰或挂点是否松脱，并听同伴建议。",[{"name":"连接","labels":["保留","断开"],"start":0},{"name":"检查","labels":["平放","提起纸框"],"start":0},{"name":"背景","labels":["蓝纸","窗外"],"start":0}]],
    [50,"arts.compare-dance-and-drama-gestures-before-imitation","观察舞蹈和戏剧动作特点后作有依据的模仿","舞蹈常通过连续身体动作与音乐呈现形象；戏剧动作也跟说唱、角色和情境配合。模仿要关注老师说明的安全空间和具体动作特征。",[{"name":"拍点","min":1,"max":4,"start":2,"unit":"拍","step":1},{"name":"乙版","labels":["连贯","停顿","低位屈伸"],"start":1},{"name":"幅度","labels":["较小","展开"],"start":1}]],
    [51,"arts.design-food-picture-cards-with-a-shared-comparison-key","让一套食物图卡用共同分量和图例表示成分","在每张卡上说明比较的是多少克食物，用相同长度、数量或颜色规则表示同一种成分。食物图案用来辨认食物，表示多少的标记则应能跨卡比较。",[{"name":"图例","labels":["每点 2","每点 3"],"start":0},{"name":"口径","labels":["均按100克","乙按50克"],"start":0}]],
    [52,"arts.distinguish-folk-art-by-material-process-and-occasion","从工艺和场合区分剪纸、皮影和年画","剪纸用纸上保留与剪去的部分形成图案，皮影用影偶与幕布配合表演，年画常用于岁时装饰，可有印制等做法。看合适的实例核对类别。",[{"name":"对象","labels":["剪纸","影偶","印画"],"start":0},{"name":"状态","labels":["静置","换底并操演"],"start":0}]],
    [53,"arts.keep-a-counting-unit-consistent-in-a-class-picture-chart","在创意图表中用一致的图例表示人数","先定一个图形代表多少人，再为每一类按同一单位画图形。完成后让同伴只看图例读出各栏人数并对照原记录。",[{"name":"图例","labels":["每点 2","每点 3"],"start":0},{"name":"口径","labels":["相同","乙另用每点 4"],"start":0}]],
    [54,"arts.predict-the-reading-direction-of-a-seal-imprint","用试印检查姓氏印和图形印的左右方向","先看希望纸上出现的正向图案，再在印面安排左右反向的字或形。用废纸试印，把结果和读者看到的样张比对。",[{"name":"印面","labels":["朝左","朝右"],"start":0},{"name":"试印","labels":["已盖印","先遮住纸面"],"start":0}]],
    [55,"arts.trace-a-facial-expression-to-changing-feature-shapes","观察眉眼和嘴角的变化来画同一个人的表情","先比较中性表情与要画的表情，找出眉毛、眼睑、嘴角发生的变化，再决定改哪几笔。脸形和稳定的五官位置能保留人物身份。",[{"name":"眉眼","labels":["放松","弯起","睁大"],"start":2},{"name":"嘴形","labels":["平直","上扬","张圆"],"start":0}]],
    [56,"arts.compare-center-and-side-brush-strokes-with-ink-values","用笔锋位置与墨色试样选择中国画表现方法","笔锋较集中地从线中经过可形成较匀的线，侧着用笔可出现更宽和有变化的笔迹。焦、浓、重、淡、清是传统墨色变化的说法，可通过试画认识水分和笔迹效果。",[{"name":"用锋","labels":["中锋","侧锋"],"start":0},{"name":"墨色","labels":["浓墨","淡墨"],"start":0}]],
    [57,"arts.compare-relative-size-and-parallel-perspective-in-a-scene","用近大远小和消失方向看一个场景的纵深","观察位置固定时，同样大小的物体远处常显得更小。平视正面场景中，朝画面深处的一组平行线在画面上可趋向同一点。正面对着观看者的横边仍可保持水平。",[{"name":"远端深度","min":1,"max":6,"start":4,"unit":"格","step":1},{"name":"辅助线","labels":["开","关"],"start":0}]],
    [58,"arts.organize-essential-information-in-a-school-event-design","用视觉层次设计标识、邀请卡或活动海报","先确定设计的用途和阅读距离。给主要信息安排清楚位置，合理用重复与对比组织版面，并以可辨文字或图形提示读者。",[{"name":"层级","labels":["标题突出","信息突出","相同字号"],"start":0},{"name":"背景","labels":["浅底浅字","留白深字"],"start":1},{"name":"预览","labels":["近看","远看"],"start":0}]],
    [59,"arts.test-join-and-support-in-a-built-sculpture","用组合、插接与支撑检查立体作品的结构","先从不同方向画或观察作品。对插接、叠放或捏塑的接合处做安全试验，记录稳定度和构图变化。改变一个连接再复测。",[{"name":"支撑半宽","min":1,"max":5,"start":2,"unit":"格","step":1},{"name":"重心右移","min":0,"max":5,"start":3,"unit":"格","step":1},{"name":"接口","labels":["对齐","松开"],"start":0}]],
    [60,"arts.compare-two-prototypes-using-feedback-and-a-shared-rubric","用同一场景试验和互评复核跨学科作品","先约定要解决的问题、观察条件和任务分工。比较两件小样时保留相同的观察范围，区分作品事实、同伴意见和自己要验证的改动。",[{"name":"层级","labels":["标题突出","信息突出","相同字号"],"start":0},{"name":"背景","labels":["浅底浅字","留白深字"],"start":1},{"name":"预览","labels":["近看","远看"],"start":0}]],
    [61,"arts.compose-an-illustrated-letter-around-readable-words","把电子书信的字体、留白和配图安排给收信人阅读","先确定收信人、称呼、正文和落款的阅读次序，再选择背景和字体。用实际显示尺寸试读，把遮字的图案移开或减弱。",[{"name":"层级","labels":["标题突出","信息突出","相同字号"],"start":0},{"name":"背景","labels":["浅底浅字","留白深字"],"start":1},{"name":"预览","labels":["近看","远看"],"start":0}]],
    [62,"arts.adapt-a-poster-or-invitation-to-its-viewing-distance","根据使用方式设计学校海报与请柬","比较观看距离、媒介、空间提示与需执行的行动，再做同条件试读。",[{"name":"层级","labels":["标题突出","信息突出","相同字号"],"start":0},{"name":"背景","labels":["浅底浅字","留白深字"],"start":1},{"name":"预览","labels":["近看","远看"],"start":0}]],
    [63,"arts.assemble-a-three-minute-class-film-and-a-role-handoff","给三分钟班级微电影安排剪辑、分工与声音","记录谁拍、谁剪、谁审阅，版本和素材按共同要求交接。",[{"name":"台前","min":20,"max":100,"start":80,"unit":"秒","step":5},{"name":"后台","min":20,"max":100,"start":85,"unit":"秒","step":5}]],
    [64,"arts.plan-a-museum-route-from-an-art-viewing-question","依据观展问题和场馆信息安排参观路线","把想弄清的问题写在前面，查出相关展品在哪个展厅、何时可看。选出可执行的参观顺序，同时给观察、速写或笔记留下时间。",[{"name":"提示","labels":["分路前","转弯后"],"start":0},{"name":"转向","labels":["左转","右转"],"start":0}]],
    [65,"arts.preserve-the-key-process-when-making-a-traditional-craft-sample","按传统工艺的主要步骤试制并核查小样","标记小样中的连接和缺陷再试改。",[{"name":"连接","labels":["保留","断开"],"start":0},{"name":"检查","labels":["平放","提起纸框"],"start":0},{"name":"背景","labels":["蓝纸","窗外"],"start":1}]],
    [66,"arts.adapt-a-representative-dance-combination-to-stage-space","用中外代表性舞蹈的动作线索改编舞台组合","保留关键风格动作，在教师安排下按舞台和合作者需要组织个人或集体舞。",[{"name":"拍点","min":1,"max":4,"start":2,"unit":"拍","step":1},{"name":"乙版","labels":["连贯","停顿","低位屈伸"],"start":1},{"name":"幅度","labels":["较小","展开"],"start":1}]],
    [67,"arts.compare-two-clip-orders-and-review-an-internet-ready-cut","比较镜头组接效果并核查网络分享副本","以原有素材做两种顺序，观察意义变化；给网络分享副本核对用途、访问范围、署名和个人信息。",[{"name":"剪辑顺序","labels":["先甲后乙","先乙后甲"],"start":0},{"name":"副本","labels":["跟随修订","仍是旧版"],"start":0}]],
    [68,"arts.follow-dance-phrases-and-adjust-range-from-a-model","依示范调整舞步节奏和可控幅度","先用小幅度完成重心转移，再根据动作能否稳定连接调整空间、速度与伸展范围。",[{"name":"拍点","min":1,"max":4,"start":2,"unit":"拍","step":1},{"name":"乙版","labels":["连贯","停顿","低位屈伸"],"start":1},{"name":"幅度","labels":["较小","展开"],"start":1}]],
    [69,"arts.select-an-information-structure-for-a-cover-book-or-chart","为封面、装帧和统计图表选择便于阅读的结构","用标题、图例、单位与阅读顺序确保读者找到信息并解释可比关系。",[{"name":"书页","labels":["封面","图表"],"start":0},{"name":"排版","labels":["原稿","修订"],"start":0}]],
    [70,"arts.use-an-artwork-revision-log-to-persist-through-material-or-media-problems","针对媒介问题保存试作并提出可复查的改法","用作品事实和传统技法资料解释改动，最后准备复演或归位并交代仍待验证处。",[{"name":"支撑半宽","min":1,"max":5,"start":2,"unit":"格","step":1},{"name":"重心右移","min":0,"max":5,"start":3,"unit":"格","step":1},{"name":"接口","labels":["对齐","松开"],"start":1}]],
    [71,"arts.compare-dance-shape-with-transitions-and-musical-dynamics","用进入、延续与收束观察舞蹈动律","从同一姿态前后各看两拍，区分动作经过的节奏与最终外形，试用安全幅度体验并比较。",[{"name":"拍点","min":1,"max":4,"start":2,"unit":"拍","step":1},{"name":"乙版","labels":["连贯","停顿","低位屈伸"],"start":1},{"name":"幅度","labels":["较小","展开"],"start":1}]],
    [72,"arts.compare-expressive-media-in-an-integrated-stage-scene","比较歌舞、戏曲、曲艺与影视舞台手段","在片段中定位唱、念、动作、声响、景片和镜头，解释各自承载的故事、气氛与提示。",[{"name":"剪辑顺序","labels":["先甲后乙","先乙后甲"],"start":0},{"name":"副本","labels":["跟随修订","仍是旧版"],"start":0}]],
    [73,"arts.construct-a-documentary-sequence-from-observation-and-interview","用观察、采访与证据顺序表达纪实主题","把主题问题与每个片段所证明的内容对应，用片名、时间标注和声音过渡组织实际镜头。",[{"name":"剪辑顺序","labels":["先甲后乙","先乙后甲"],"start":0},{"name":"副本","labels":["跟随修订","仍是旧版"],"start":0}]],
    [74,"arts.design-accessible-visual-communication-for-a-reported-need","用真实需求验证标识、手绘地图及其他公共设计","按对象和场所选择信息容器，从实际使用者取得可见证据，再改布局、材料或传播方式。",[{"name":"提示","labels":["分路前","转弯后"],"start":0},{"name":"转向","labels":["左转","右转"],"start":0}]],
    [75,"arts.differentiate-historical-film-records-from-dramatized-scenes","用独立材料区分历史影像、重演和叙事推断","建立对照表，标明原始图像、访谈、文学改编、演员重演和仍未核实之处，区分表达效果与证据强度。",[{"name":"画面","labels":["旧信所记日期","表演中的衣色"],"start":0},{"name":"标记","labels":["只写主题","分开标注"],"start":0}]],
    [76,"arts.plan-print-and-sculpture-tests-by-material-and-join-behavior","按材质、印痕和连接效果试制作版画与雕塑","先做小样观察压痕、连接和重心；按教师确认的工具准备、操作及收纳，留存改动记录。",[{"name":"条件","labels":["正常接触","局部漏印","凹处积色"],"start":0},{"name":"视图","labels":["版与印迹","放大纸样"],"start":0}]],
    [77,"arts.read-revolution-era-art-against-corroborated-history","用图像、馆藏与史料比较革命和建设题材美术","先区分画作表现的事件与作品创作年代，再和档案、照片或作品说明对照，分析主题与观众感受。",[{"name":"画面","labels":["表现的事件","作品的版本"],"start":0},{"name":"标记","labels":["只写主题","分开标注"],"start":0}]],
    [78,"arts.compare-screen-adaptations-by-point-of-view-and-sequence","用视角、时间和线索比较叙事影视与文本","并列文本、两种影视处理或舞台材料，检查提早或延迟出现的信息如何改变人物塑造及情节理解。",[{"name":"剪辑顺序","labels":["先甲后乙","先乙后甲"],"start":0},{"name":"副本","labels":["跟随修订","仍是旧版"],"start":0}]],
    [79,"arts.document-a-local-historic-site-and-test-a-protection-model","给历史空间做图文调查与可验证改进方案","区分原有构件与当下使用，标注史料、访谈、尺寸和限制，给出可试用方案与保护条件。",[{"name":"提示","labels":["分路前","转弯后"],"start":0},{"name":"转向","labels":["左转","右转"],"start":0}]],
    [80,"arts.plan-a-forum-theatre-event-with-an-audience-intervention","用角色追问、观演互动和剧场论坛策划主题活动","用坐针毡让观众针对角色提问，用剧场论坛试演不同做法；安排主持、适龄与自愿参与、路线以及反馈环节。",[{"name":"任务","labels":["追问动机","尝试别的行动"],"start":0},{"name":"交流","labels":["观众发起","角色回应"],"start":0}]],
    [81,"arts.teach-in-role-and-compare-solutions-through-educational-drama","用教师入戏、良心巷及专家外衣组织学科学习","教师入戏可置入共同的任务，良心巷让犹豫角色听到多面意见，专家外衣让参与者以临时专家身份共同处理证据。",[{"name":"任务","labels":["提出理由","比较取舍"],"start":0},{"name":"交流","labels":["观众发起","角色回应"],"start":0}]],
    [82,"arts.translate-attributed-archive-materials-into-an-historical-short","用注明出处的历史材料制作视听短片","用史料对应表和分镜说明如何选择图像、声音、字幕与重演，核实公开范围，保留还原与创作边界。",[{"name":"画面","labels":["修缮记录","人群场景"],"start":0},{"name":"标记","labels":["只写主题","分开标注"],"start":0}]],
    [83,"arts.use-three-distances-and-painting-treatment-for-a-landscape","用三远法和用笔设色表现中国画空间","用山、坡、云气和留白组织前后关系；区分勾勒、点染和没骨方式，说明形似与表现神韵的选择。",[{"name":"视线","labels":["高远","深远","平远"],"start":0},{"name":"远山","labels":["淡墨","浅设色"],"start":0}]],
    [84,"arts.r865.009","生肖系列要同时保留共同格式和不同动物的识别特征","系列感可由相同边框和点缀色建立，个体特征则帮助辨认不同动物。",[{"name":"版式","labels":["各自不同","统一"],"start":0},{"name":"细节","labels":["保留","去掉"],"start":0}]],
    [85,"arts.r865.011","发光玩具的外壳要把透光区和遮光区一起设计","外壳遮挡与窗口透光共同决定暗处图案。",[{"name":"环境","labels":["白天","暗处"],"start":0},{"name":"透光窗","labels":["无","眼睛","眼睛和嘴"],"start":0}]],
    [86,"arts.r865.028","连续画面要留下能让读者认出同一角色的线索","连续画面保留外形和识别特征，可帮助观众跟随同一个角色。",[{"name":"中间造型","labels":["小鸟","小鱼"],"start":0},{"name":"颜色","labels":["黄色","蓝色"],"start":0},{"name":"围巾","labels":["保留","隐藏"],"start":0}]],
    [87,"arts.r865.036","描述、分析、解释和评价要分清各自的依据","描述、分析、解释和评价需要不同证据。",[{"name":"动作","labels":["集中","分散"],"start":0},{"name":"观察卡","labels":["描述","分析","解释","评价"],"start":0}]],
    [88,"arts.r865.060","镂空花版中的连接处能留住封闭图案的中心","封闭的中心需靠连接处随版移动，实心和镂空的印迹不同。",[{"name":"连接处","min":0,"max":5,"start":2,"unit":"段","step":1},{"name":"版的位置","labels":["平放","提起"],"start":0}]],
    [89,"arts.r877.086","相同关键姿势之间，增加过渡帧能减小位置跳变","等距补帧能减小每次位置跳变。播放全片时长还需计入最后一张画面的停留时间。",[{"name":"中间画面","min":0,"max":8,"start":4,"unit":"张","step":1},{"name":"每秒播放","min":4,"max":12,"start":6,"unit":"帧","step":1}]]
  ];
  for(const [i,id,title,note,controls] of lessons){
    const [key,init]=selectors[i],names=j=>controls[j].labels,
      picks=(j,v,y=179,x=6,w=348)=>tabs(j,v,names(j),y,x,w),
      slide=(j,v,y=179,x=26,w=308)=>rail(j,v,controls[j].min,controls[j].max,y,x,w),
      next=(j,v,x,y,w=132)=>press(j,(v+1)%names(j).length,-1,x,y,names(j)[v]+' ›',w);
    const [prompt,scene]=init(i,controls,names,picks,slide,next);
    lab(id,title,'art-886-'+key+'-'+id,'课堂示意。'+prompt,controls,'核对观察依据',values=>{
      const [art,caption,proof='']=scene(...values.map(v=>f(v,7)));
      return [art,caption,proof+note];
    });
  }
  return labs;
})();
