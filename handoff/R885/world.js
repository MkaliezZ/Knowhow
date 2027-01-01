// Original classroom scenes. No personal data collection or external requests.
const world885Labs=(()=>{
  const {labs,lab,range:R,choose:C,ink,jade,teal,mint,blue,sky,ochre,gold,orange,ivory,paper,
    rect:b,dot:d,line:l,path:p,txt:t,place:at,repeat:r,tap,drag,grip,tree,person}=projectLabKit('world885');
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
    '<defs><clipPath id="w885-'+id+'"><circle cx="0" cy="0" r="'+radius+'"/></clipPath></defs><g clip-path="url(#w885-'+id+')">'+art+'</g>'+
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



  spec('shelves',[1,5],(i,c,n,pick,slide,next)=>[i===5?'点粮窖或用尺调整同期记录数量。先看一座窖，再核对其余粮窖。各窖格数为练习数据。':'点格子或拖动记录。用示例清单区分实物、失踪与未核材料，练习数字不作史实。',i===1?(a,u,z)=>{
    const rem=a-u-z;
    return [field()+T(180,23,'战前 '+a+' 册 · 现藏 '+u+' · 散失 '+z,326)+r(20,j=>{
      const x=36+j%10*32,y=51+Math.floor(j/10)*42,seen=j<u,lost=j>=u&&j<u+z;
      return tap(j<10?1:0,j<10?j+1:j+1,b(x-14,y-18,27,36,j>=a?'#deddd7':lost?blush:seen?mint:ivory,4)+
        (seen?icon('书',x,y,.48):lost?l(x-7,y+8,x+7,y-8,rose,3):j<a?T(x,y+5,'?',20,soil):''));
    })+T(180,138,rem<0?'合计超过清单，先复核':'待核 '+rem+' 册',315,rem<0?rose:pine)+
      [a,u,z].map((v,j)=>slide(j,v,179,24+j*119,74)).join(''),
      '分项共 '+(u+z)+' 册。'+(rem<0?'比原清单多 '+(-rem)+' 册，检查重复或范围。':'还有 '+rem+' 册去向待核。')];
  }:(n,k)=>{
    const bins=[4,7,5,3,6],seen=n?k:1;
    return [field(sky)+b(0,69,360,91,sand,0)+r(5,j=>{const x=40+j*70;return tap(1,j+1,oval(x,81,28,57,soil)+
      (j>=seen?T(x,86,'?',40,ivory,18):r(bins[j],u=>b(x-17,119-u*11,34,8,gold,2)))+tag(x,24,j?'窖 '+(j+1):'160号',64));})+
      T(180,155,'同期清单预设 '+k+' 份',265)+pick(0,n,179,4,220)+slide(1,k,179,246,94),
      '可核记录 '+seen+' 份，相应存量 '+sum(bins.slice(0,seen))+' 格。'+(n?'还缺 '+(5-seen)+' 处记录。':'切到同期清单再比较其他窖。')];
  }]);
  spec('venues',[2,3,27],(i,c,N,pick,slide,next)=>[i===27?'切换时期，进入城邦兴起后点选范围，观察周边农村是否计入。图中要素仅作示意。':'点不同事件和地点。切换资料层，检查同一场所是否被重复计算。仅表示相对位置。',(n,h)=>{
    const press=i===2,town=i===3,keys=press?'校榜':town?'众官':n?'居农':'船陶',labels=press?['北京大学','上海']:town?['广西金田',n===2&&!h?'天京':'南京']:n?['市镇','周围农村']:['海上往来','陶器线索'];
    const nodes=press?[[136,42],[252,100]]:town?[[65,104],[270,44]]:[[112,72],[260,80]];
    return [terrain()+p('M-5 97Q63 67 153 95T363 92','none',sea,8)+
      (town?trail([nodes[0],[168,72],nodes[1]],n===0?0:100):press&&h?l(...nodes[0],...nodes[1],rose,4,'5 4'):i===27&&n?oval(h?177:112,74,h?158:66,64,'#ffffff33',pine,2):'')+
      nodes.map(([x,y],j)=>tap(0,town?j?2:0:press?j?0:2:j,icon(keys[j],x,y,.84)+tag(x,y+32,labels[j],94))).join('')+
      next(1,h,68,23,121)+pick(0,n),press?['1915 年陈独秀在上海创办《青年杂志》。','后来刊名为《新青年》。','北京大学与刊物共同推动传播。'][n]+(h?'联系不表示发行量。':'注意刊名所属时期。'):
        town?['1851 年金田起义。','1853 年攻占南京。','南京改名天京并定都。'][n]+'改名不增加地点。':(n?'古希腊城邦':'早期爱琴文明')+'。'+(!n?'应先分清不同历史阶段。':h?'城邦通常含市镇和周边。':'只有市镇还不足以描述城邦。')];
  }]);
  spec('authority',[4],(i,c,N,pick,slide,next)=>['点两阶段的称号和任命凭据，改变后期权限，检查结论依据。为模拟档案。',(n,k,h)=>{
    return [field()+r(2,j=>{const x=87+184*j,last=j===1,decide=last&&k;return box(x-81,10,161,140)+T(x,33,last?'后期':'早期',121)+
      tap(0,1-n,fade(h===1?.36:1,icon(last&&n?'官':'章',x-40,83,.78)+T(x-40,129,last&&n?'新称号':'旧称号',69)))+
      tap(1,1-k,fade(!h?.36:1,icon(decide?'令':'写',x+38,83,.7)+T(x+38,129,decide?'决定':'提名',70)));})+pick(2,h),
      '后期'+N(0)[n]+'，'+N(1)[k]+'。'+(!h?'只看称号不能断定权限。':h===1?'任命记录直接涉及职权。':'两种资料可以分开改变。')];
  }]);
  spec('index',[6],(i,c,N,pick,slide,next)=>['拖动指数点。点击起点从基期换到后来一年，比较指数点数与增幅。',(n,k)=>{
    const a=n?120:100,x=u=>36+4.8*(u-100);
    return [field()+T(180,24,'指数区间 100–160',311)+r(7,j=>l(x(100+j*10),55,x(100+j*10),97,steel,1)+T(x(100+j*10),117,100+j*10,43))+
      l(x(a),75,x(k),75,k<a?rose:teal,9)+tap(0,1-n,d(x(a),57,11,lake))+knob(1,x(k),90,4.8)+T(181,148,'差 '+(k-a)+' 点 · 增幅 '+percent(k-a,a),312)+pick(0,n),
      '（'+k+' − '+a+'）÷ '+a+' × 100% ≈ '+percent(k-a,a)+'。基期指数 100，练习值不代表历史产量。'];
  }]);
  spec('ship',[7],(i,c,N,pick,slide,next)=>['点航向刻度转动船头，点击天空切换天气。罗盘简化为磁北朝上。',(n,h)=>{
    const dir=['北','东北','东','东南','南','西南','西','西北'];
    return [field(deep)+r(7,j=>waves(265,25+22*j,.87))+
      r(8,j=>tap(0,j*45,d(95+70*sin(j*45),98-70*cos(j*45),16,n===45*j?gold:paper)+T(95+70*sin(j*45),103-70*cos(j*45),dir[j],29)))+
      at(95,98,p('M0 -47Q25 -20 12 41H-12Q-25 -20 0 -47Z',sand,ivory,2)+arrow(0,13,0,-33,rose,3),1,n)+
      tap(1,1-h,roseDir(270,85,0,1.27)+T(270,22,'北',51,paper)+
      (h?r(5,j=>d(219+j*24,34+6*sin(75*j),17,'#d4dadecb')):r(6,j=>d(197+j*27,15+13*Math.abs(sin(68*j)),2,gold))))+
      next(1,h,270,176,143),
      '船首朝'+dir[n/45]+'，红色针端仍指北。'+(h?'不靠星空也能辨方向。':'晴夜可以对照星空。')];
  }]);
  spec('perUnit',[8,9,10,13,15,16,18],(i,c,N,pick,slide,next)=>{
    const [label,key,unit,den]=split(({
      8:'产量|箱|人均产量|人口',9:'钢产量|工|人均钢产量|人口',10:'工资|财|可购篮数|篮价',13:'用水量|水|人均用水|人口',15:'资源|盆|人均资源|人口',16:'耕地|农|人均耕地|人口',18:'收入|商|可购数|价格'
    })[i]);
    return ['拖动两把尺，比较同一时期分子、分母和单位量。前期用示例 24 ÷ 8，后期可改。',(n,k)=>{
      const v=n/k;
      return [field()+box(8,8,170,137)+box(187,8,165,137)+T(92,28,label+' '+n,145)+T(270,28,den+' '+k,145)+
        r(48,j=>tap(0,Math.max(12,j+1),j<n?icon(key,26+j%8*19,46+Math.floor(j/8)*17,.236):d(26+j%8*19,46+Math.floor(j/8)*17,3,sky)))+
        r(16,j=>tap(1,Math.max(4,j+1),j<k?icon(den==='人口'?'人':'财',214+j%4*37,51+Math.floor(j/4)*20,.32):d(214+j%4*37,51+Math.floor(j/4)*20,5,sky)))+
        T(274,138,unit+' '+f(v),141)+slide(0,n,178,29,130)+slide(1,k,178,210,119),
        label+number(n,24)+'，'+den+number(k,8)+'。'+unit+'为 '+n+' ÷ '+k+' ≈ '+f(v)+'，比前期'+number(v,3)+'。'];
    }];
  });
  spec('share',[11,12,14,17,19],(i,c,N,pick,slide,next)=>{
    const [key,title]=({11:['居','城镇人口'],12:['财','非生产费'],14:['机','新产业'],17:['工','企业销量'],19:['农','南方产出']})[i];
    return ['点网格换分子，横拖总量。圈图与网格对照，前期占比用练习例数 6 ÷ 20。',(n,k)=>{
      return [field()+T(95,21,title+' '+n+' / '+k,164)+
        r(32,j=>{const x=25+j%8*21,y=43+Math.floor(j/8)*27;return tap(j<12?0:1,j+1,j<n?icon(key,x,y,.32):b(x-8,y-9,16,18,j<k?sea:paper,3));})+
        pie(264,73,54,teal,n/k)+d(264,73,32,ivory)+T(264,78,percent(n,k),59)+T(181,150,'前期 30% · '+number(n/k,.3),310)+slide(0,n,179,29,129)+slide(1,k,179,207,126),
        title+'份额 '+n+' ÷ '+k+' × 100% ≈ '+percent(n,k)+'。示例占比与前期相差 '+f(n*100/k-30)+' 个百分点。'];
    }];
  });



  spec('courier',[20],(i,c,N,pick,slide,next)=>['点击中间邮段改变路况。每段原用两格时间，拖动交接时长，对照七格时限。',(n,k)=>{
    const total=6+n+2*k;
    return [terrain()+r(3,j=>tap(1,1-k,l(42+j*92,93,134+j*92,93,j===1&&k?rose:soil,8)+tag(88+j*92,51,j===1&&k?'4 格':'2 格',65)))+
      r(4,j=>farm(42+j*92,84,.81))+r(total,j=>b(22+29*j,122,26,22,j>=7?rose:j>=6+2*k?sand:teal,2))+
      slide(0,n,179,28,135)+next(1,k,265,178,168),
      '行进 '+(6+2*k)+' 格，交接 '+n+' 格，共 '+total+' 格。'+(total>7?'超过示例时限。':'符合示例时限。')];
  }]);
  spec('roll',[21],(i,c,N,pick,slide,next)=>['拖动新增登记人数，点田块切换制度，核对练习中固定的十格丁银。',(n,k)=>[
    field()+T(93,23,'登记 '+(k+5)+' 人',159)+T(272,23,'丁银总额 10 格',151)+
    r(k+5,j=>av(28+33*(j%5),62+60*Math.floor(j/5),j>4?1:0,1,.64))+
    tap(0,1-n,r(10,j=>icon(n?'农':'财',211+31*(j%5),62+57*Math.floor(j/5),.49)))+
    next(0,n,89,179,157)+slide(1,k,180,202,130),
    '登记人数 '+(5+k)+' 人。'+(n?'丁银摊入田赋，土地负担要查田地情况。':'新增登记不使丁银总额增加。')]]);
  spec('tidal',[22],(i,c,N,pick,slide,next)=>['开关工程层，比较西湖疏浚与江边挡潮的不同方向。',(n,h)=>[
    field(sky)+hill(279,66)+b(0,105,360,48,soil,1)+b(0,67,141,77,lake,1)+
    (n?p('M0 72Q67 32 151 60L'+(h?151:273)+' 105H0Z',sea)+farm(298,81,.89)+arrow(33,81,h?149:253,81,deep):
      b(132,105,198,h?23:5,lake,0)+r(3,j=>at(207+j*58,94,plot(),.75))+arrow(41,115,h?302:137,115,gold))+
    tap(1,1-h,h?n?b(158,38,22,91,steel,2):b(116,104,58,31,sea,1):b(117,92,56,41,sand,2))+
    tag(78,24,n?'钱塘江潮':'西湖引水',139)+next(1,h,277,25,140)+pick(0,n),
    (h?'已显示工程。':'未显示工程。')+(n?'捍海塘用于挡潮。':'疏浚西湖有利引水。')]]);
  spec('gesture',[23],(i,c,N,pick,slide,next)=>['点人物放大对应特征。点击圆镜切换神态与手势，再转动观察朝向。图案均为原创。',(n,k,h)=>{
    const s=j=>(j?-1:1)*(h?-1:1);
    const study=j=>av(0,0,j,j?2:1,1.18,j!==0)+arrow(0,-16,30*s(j),-16,rose,1.5);
    return [field(sand)+r(2,j=>tap(0,j,d(56+94*j,85,45,n===j?gold:ivory)+at(56+j*94,85,study(j))))+
      tap(1,1-k,lens(23,278,79,62,at(k?42:0,k?3:41,study(n),2.75),ivory))+
      T(100,24,N(0)[n]+' · '+N(1)[k],166)+pick(2,h),
      N(0)[n]+'的'+N(1)[k]+'是表达线索，视线'+(h?'朝外。':'相对。')];
  }]);
  spec('type',[24,25],(i,c,N,pick,slide,next)=>['点原版换工艺，点右侧改变印制要求。切换观看原版和目标页，观察整版复用与单字重排。图用符号代替文字。',(n,k,h)=>{
    const board=(x,swap,loose)=>at(x,88,(loose?'':b(-73,-40,146,80,soil,5))+r(3,j=>at(-47+47*j,loose&&j===1?-9:0,b(-21,-25,42,51,loose?pine:soil,2)+[d(0,0,12,ivory),b(-11,-11,22,22,gold,2),p('M-14 11L0 -13L14 11Z',blush)][swap?2-j:j])));
    return [field()+T(86,25,N(0)[n],146)+T(275,25,N(1)[k],137)+tap(0,1-n,board(83,0,n))+arrow(160,88,195,88,deep)+tap(1,1-k,board(276,h&&k,n))+pick(2,h),
      (n?'单字可拆开重排。':'整版可反复印同一页。')+(k?n?'交换首尾字块。':'改字序要另备版面。':'目标为原页。')];
  }]);
  spec('thirds',[26],(i,c,N,pick,slide,next)=>['拖三把尺安排示例席位。点席位调整第一组，观察剩余和每组三分之一的目标。',(n,a,z)=>{
    const rest=n-a-z,target=n/3;
    return [field()+r(n,j=>tap(1,Math.min(8,j+1),at(180,132,d(107*cos(198+j*144/(n-1)),107*sin(198+j*144/(n-1)),8,j<a?teal:j<a+z?coral:plum,paper,1.5))))+
      T(180,83,'目标每组 '+target+' 席',154)+
      T(181,118,rest>=0?a+' ＋ '+z+' ＋ '+rest+' ＝ '+n:'超出 '+(-rest)+' 席',254,rest<0?rose:ink,18)+
      r(3,j=>b(22+105*j,137,Math.max(0,[a,z,rest][j])*4,9,[teal,coral,plum][j],3))+
      [n,a,z].map((v,j)=>slide(j,v,178,23+119*j,77)).join(''),
      '共 '+n+' 席，先分 '+a+' + '+z+' 席。'+(rest<0?'已超额，应减少。':'余 '+rest+' 席。'+(a===target&&z===target?'三组各占三分之一。':'每组目标 '+target+' 席。'))];
  }]);
  spec('brush',[28],(i,c,N,pick,slide,next)=>['拖圆镜下的角尺，让花瓣笔触倾斜。点画面调整冷暖底色，比较同题材的不同构图。原创小样。',(n,h,k)=>{
    const bloom=()=>r(16,j=>at(0,0,at(0,-16,oval(0,0,3,10,j%3?gold:orange,ochre,.5),1,n),1,j*22.5))+d(0,0,10,soil)+r(9,j=>d(6*sin(j*40),6*cos(j*40),1.6,gold));
    const loc=[[89,41],[38,76],[136,78],[141,31],[40,28]];
    return [field(h?'#f3cf91':'#96cccf')+tap(1,1-h,r(k,j=>l(87,135,...loc[j],pine,3))+r(k,j=>at(...loc[j],bloom(),.92))+at(88,134,pot(),.82))+
      lens(28,265,78,64,at(0,0,bloom(),2.4),h?ivory:sky)+T(265,159,n+'°',110)+
      slide(2,k,179,25,126)+slide(0,n,179,206,122),
      k+' 朵。'+N(1)[h]+'背景，笔触倾角 '+n+'°。'+(n<45?'更接近向外伸展。':'斜向笔触更明显。')];
  }]);
  spec('orders',[29],(i,c,N,pick,slide,next)=>['点纺轮换工具，横拖订单量与生产时段。两种示例工具每段分别完成两份与五份。',(n,k,h)=>{
    const cap=h?5:2,v=k*cap;
    return [field()+tap(2,1-h,wheel(67,76,2.15,k*24)+wheel(125,119,.74,-k*77))+r(24,j=>tap(0,Math.max(2,j+1),b(167+30*(j%6),25+30*Math.floor(j/6),25,26,j>=n?paper:j<v?teal:orange,4)))+
      T(85,152,N(2)[h],141)+slide(0,n,180,24,129)+slide(1,k,180,211,117),
      '示例产能 '+cap+' × '+k+' = '+v+' 份，本次订单 '+n+' 份，'+(v<n?'还差 '+(n-v)+' 份。':'可以完成。')];
  }]);



  spec('bays',[30],(i,c,N,pick,slide,next)=>['点一侧切换定位和人口密度，拖乙的边界半径。练习设两区各一百万人，半径单位为千米。',(n,k,h)=>[
    field(sea)+r(2,j=>{const x=87+j*184,a=j?n:4;return tap(2,1-h,at(x,82,p('M-82 -79H72V-58L55 -31L61 14H22L5 -5L-25 8L-17 55L-82 70Z',sand)+r(5,z=>farm(-50+z*24,-41+12*sin(63*z),.44))+
      d(0,0,9*a,'#fffafa44',j?rose:pine,2)+d(0,0,5,deep))+tag(x,23,(j?'乙':'甲')+' · '+a+' km',118)+tag(x,142,h?Math.round(1e6/Math.PI/a/a)+' 人/km²':'位置示意',149));})+
    knob(0,271+9*n,82,9)+next(1,k,80,179,136)+slide(0,n,179,194,140),
    '密度等于人口除以统计面积。乙区面积约 '+f(Math.PI*n*n)+' km²。'+(k?'取自不同年份，先统一时点。':'同年也要核对边界。')]]);
  const palm=(x,y)=>at(x,y,p('M0 0Q10 -32 1 -48','none',soil,5)+r(5,j=>at(1,-46,p('M0 0Q24 -16 32 10Q14 3 0 0',pine),1,j*72)));
  const tuft=(x,y,z=1)=>at(x,y,p('M-5 -10L0 0V-16M0 0L8 -13','none',pine,2.3),z);
  spec('station',[31,32,33,34,35,36,37],(i,c,N,pick,slide,next)=>{
    const title=['同季景物','高原线索','南北对照','区域差异','同季节记录','草地样区','动物生境'][i-31],reference=[7,2,6,4,2,4,3][i-31];
    return ['拖动乙站的热量和降水尺，点图对照记录。画中地物只提供观察线索，不随模拟读数改变真实类别。',(n,k,h)=>{
      const panel=(x,j)=>{
        const a=j?n:reference,z=j?k:5;
        return tap(2,1-h,at(x,0,b(0,0,176,153,a<=3?sky:'#faedd0',7)+d(132,32,8+a,gold)+r(z,u=>l(19+12*u,39,16+12*u,47,lake,1.8))+
          hill(89,78,.96,i===32||i===31&&j===1)+p('M0 87Q72 58 176 100V153H0Z',i===31&&j?paper:i===32?sand:'#bbd79c')+
          (i===31&&!j?palm(52,117):i===32?farm(88,99,.85)+r(5,t=>tuft(22+28*t,119,.67)):i===36?r(15,t=>tuft(22+t%6*26,105+Math.floor(t/6)*12,.8)):i===37?r(j?3:5,t=>pineTree(30+t*26,108,.88))+at(99,103,oval(0,0,19,9,ivory)+d(18,-5,8,soil)+l(-10,3,-10,13,soil,3)+l(12,2,12,13,soil,3)):
            r(j?2:5,t=>pineTree(27+t*30,119,.8))+farm(94,111,.63))+
          tag(64,18,(j?'乙':'甲')+' · '+title,122)+
          (h?box(11,52,154,83,ivory)+r(8,t=>b(29+t*15,69,12,20,t<a?coral:sand,3)+b(29+t*15,98,12,20,t<z?lake:sky,3)):'')+
          T(88,147,'热 '+a+' 档 · 雨 '+z+' 档',158)));
      };
      return [field()+panel(2,0)+panel(182,1)+slide(0,n,180,25,126)+slide(1,k,180,206,126),
        title+' · 乙比甲热量相差 '+Math.abs(n-reference)+' 档，降水相差 '+Math.abs(k-5)+' 档。'+(h?'格数是教学记录，不是实测值。':'点击景观查看气候记录。')];
    }];
  });
  spec('collector',[38,39],(i,c,N,pick,slide,next)=>['拖口径尺，点观测台账调确认条数。比较接收面的几何面积与已经确认的观测。',(n,k)=>[
    field(dark)+r(21,j=>d(9+j*17,59+36*sin(127*j),j%2?2:1,paper))+
    r(2,j=>{const x=54+j*121,R=13*(j?n:1);return b(x-7,76,14,54,steel,2)+d(x,76,R,'#467282',sea,2)+
      r(4,q=>at(x,76,l(-R,0,R,0,sea,1),1,45*q))+d(x,76,4,gold);})+
    knob(0,175+13*n,76,13)+T(120,149,'面积比 1 ∶ '+n*n,203,paper)+
    r(8,j=>tap(1,j+1,b(253+j%2*47,22+32*Math.floor(j/2),42,27,k>j?gold:steel,3)+T(274+j%2*47,41+32*Math.floor(j/2),j+1,30)))+
    slide(0,n,180,24,119)+slide(1,k,180,201,129),'右侧口径为 '+n+' 倍，面积为 '+n*n+' 倍。已确认 '+k+' 条，不能由面积计算发现数量。']]);
  spec('trips',[40,41],(i,c,N,pick,slide,next)=>['橙色延误，红色取消。拖动三把尺调整计划与受影响班次，核对是否重复记了一班。',(n,a,z)=>{
    const ash=i===40,wrong=a+z>n;
    return [field()+b(3,7,113,145,sky,7)+(ash?hill(58,107,.8,false)+r(8,j=>d(58+j*5,74-j*7,9+j,steel)):r(5,j=>at(57,73,p('M0 -11Q55 0 30 38Q38 10 0 11',lake),1,72*j)))+
      T(60,145,ash?'火山影响':'台风影响',104)+
      r(16,j=>tap(0,Math.max(6,j+1),b(128+55*(j%4),9+36*Math.floor(j/4),49,31,j>=n?sky:j<a?blush:j<a+z?gold:mint,5)+T(152+55*(j%4),29+36*Math.floor(j/4),j>=n?'—':j<a?'停':j<a+z?'延':'准',40)))+
      [n,a,z].map((v,j)=>slide(j,v,179,24+119*j,74)).join(''),
      '计划 '+n+' 班，取消 '+a+' 班，延误 '+z+' 班。'+(wrong?'分项超过总计划，检查是否重复。':'受影响占 '+percent(a+z,n)+'，不能换算受影响人数。')];
  }]);
  spec('participation',[42,51],(i,c,N,pick,slide,next)=>[i===51?'点人物调整入职数，拖动岗位和入职记录。说明岗位数与实际就业为什么不能互换。':'点甲校人物切换资料，点乙校人物调总人数，拖动登记人数。分项大于总数时查原记录。',i===42?(n,a,z)=>[
    field()+r(2,j=>{const all=j?a:6,signed=j?z:3,x=90+j*179;return T(x,22,(j?'乙':'甲')+'校 '+100*all+' 人',155)+
      r(12,q=>tap(j?1:0,j?Math.max(4,q+1):(n+1)%3,fade(q<all?1:.15,icon(n===2?q<signed?'学':'人':n?'书':'画',x-57+38*(q%4),49+29*Math.floor(q/4),.4))))+
      T(x,135,n!==2?'待查':signed>all?'核对总数':signed*100+' 人 · '+percent(signed,all),155);})+
      next(0,n,57,179,102)+slide(1,a,179,136,73)+slide(2,z,179,256,73),
      N(0)[n]+'。'+(n!==2?'需另查实际参与登记。':z>a?'乙校参与人数超过总人数。':'乙校有 '+z*100+' 人参与，比例 '+percent(z,a)+'。')]:
    (n,k)=>[field()+r(12,j=>tap(1,j+1,fade(j<k?1:.4,av(39+56*(j%6),40+68*Math.floor(j/6),j%4,1,.62)))+
      tap(0,j+1,b(21+56*(j%6),65+68*Math.floor(j/6),37,10,j<n?teal:sand,4)))+
      slide(0,n,180,27,118)+slide(1,k,180,214,118),'公布 '+n+' 个岗位，入职 '+k+' 人。'+(k>n?'登记人数超过岗位数，复核口径。':'有 '+(12-k)+' 位应聘者没有本期入职记录。')]]);
  spec('energy',[43,44],(i,c,N,pick,slide,next)=>['调节两种能源的构成，独立调整植被。画面中每块色条代表一份示意供应量。',(n,k,h)=>{
    const v=n+k;
    return [terrain()+at(53,78,mill(),1.13)+r(3,j=>at(219+j*48,58,l(0,0,0,56,steel,5)+r(3,q=>at(0,0,p('M0 -2L2 -22L-5 -3Z',paper,lake),1,q*120+k*20))))+
      r(h,j=>pineTree(20+33*j,139,.66))+r(24,j=>b(12+j*14,146,12,11,j<n?soil:j<v?teal:paper,1))+
      tag(90,21,c[0].name+' '+n,149)+tag(269,21,'新能源 '+percent(k,v),164)+
      [n,k,h].map((v,j)=>slide(j,v,183,22+118*j,75)).join(''),
      '合计 '+v+' 份，新能源占 '+percent(k,v)+'。覆盖 '+10*h+'%，能源结构不能代替环境监测。'];
  }]);
  spec('building',[45],(i,c,N,pick,slide,next)=>['点左右样本更换建筑，点圆镜放大屋顶或基座。只比较形态，不推断居民身份。',(n,k,h)=>{
    const house=j=>b(-34,-8,68,50,sand,2)+r(4,t=>b(-29+t*16,0,10,41,ivory,3))+
      (j===0?p('M-39 -8L0 -60L39 -8Z',pine):j===1?p('M-38 -8A38 38 0 0 1 38 -8Z',rose):r(3,t=>p('M'+(-43+7*t)+' '+(-6-12*t)+'l'+(43-7*t)+' -18l'+(43-7*t)+' 18Z',teal,deep)))+b(-42,42,84,7,soil,2);
    return [field()+[n,k].map((u,j)=>tap(j,(u+1)%3,lens(450+j,89+181*j,71,62,at(0,h===1?55:h===2?-48:0,house(u),h?1.89:.94),sky)+T(89+181*j,152,N(j)[u]+' ›',162))).join('')+pick(2,h),
      N(0)[n]+'与'+N(1)[k]+'，'+(h===2?'基座示意形态相同。':n===k?'选取了同类建筑。':'屋顶轮廓不同。')];
  }]);
  spec('farms',[46,47,48,58,59],(i,c,N,pick,slide,next)=>['点方格核对生产与地表层。横拖下方尺，保持总面积 24 格，查看各类占地。',(...args)=>{
    const local=i>50,[a,z,g,h]=args,show=local?g:h,types=local?'水居农':'农盆营水',products=local?'鱼居农':'农盆营鱼',name=local?['水面','居民','农田']:['耕地','森林','草地','水面'],caps=local?[4*a,z,24-4*a-z]:[a,z,g,24-a-z-g];
    const pool=caps.flatMap((v,j)=>Array(v).fill(j));
    return [field()+r(24,j=>{const u=pool[local?(j%6)*4+Math.floor(j/6):j],x=25+j%6*33,y=24+Math.floor(j/6)*36;
      return tap(local?2:3,1-show,b(x-16,y-16,32,33,types[u]==='水'?sea:types[u]==='居'?sand:types[u]==='盆'?mint:'#bfdf96',3)+(show?icon(products[u],x,y,.47):''));})+
      name.map((s,j)=>T(278,28+j*29,s+' '+caps[j]+' 格',128)).join('')+next(local?2:3,show,278,139,130)+
      args.slice(0,-1).map((v,j)=>slide(j,v,180,24+(local?183:117)*j,local?124:77)).join(''),
      name.map((s,j)=>s+' '+caps[j]+' 格').join('，')+'。'+(show?'图标提示可能的生产活动，另查实际用途。':'点图叠加生产线索。')];
  }]);



  spec('coast',[49],(i,c,N,pick,slide,next)=>['点海格调养殖单元；每格供两份。拖绿线换示意环境上限，点右岸调市场需求。',(n,k,h)=>{
    const out=2*n-k;
    return [field(sea)+b(219,0,141,152,sand,0)+r(10,j=>{
      const x=24+j%5*42,y=56+59*Math.floor(j/5);
      return tap(0,j+1,b(x-18,y-23,37,49,j<n?j>=h?gold:sky:lake,5,j<h?pine:paper,2)+(j<n?icon('鱼',x,y,.51):''));})+
      T(108,19,'养殖 '+n+' · 容量 '+h,193)+T(292,21,'需求 '+k,112)+
      r(20,j=>tap(1,j+1,b(226+j%5*25,38+25*Math.floor(j/5),22,22,j<k?j>=2*n?rose:teal:ivory,4)))+
      [n,k,h].map((v,j)=>slide(j,v,178,23+119*j,78)).join(''),
      '在地供应减需求 '+out+' 份。养殖 '+n+' 格，容量 '+h+' 格，'+(n>h?'超过设定上限。':'没有超过示例容量。')+'实际水质另查。'];
  }]);
  spec('series',[50],(i,c,N,pick,slide,next)=>['拖动上下两个时段标记。点柱图换指标，比较末期同累计值。模拟数据只在同口径比较。',(a,z,h)=>{
    const v=h?[[3,4,2,6,1],[8,4,7,4,3]]:[[8,7,6,3,1],[1,2,4,6,8]],x=j=>57+61*j;
    return [field()+r(5,j=>tap(2,1-h,fade(j>=a-1&&j<z?1:.38,r(2,k=>{const n=v[k][j];return b(x(j)-23+24*k,139-11*n,22,n*11,k?coral:teal,3)+T(x(j)-12+k*24,134-11*n,n,24,ink,12);})+T(x(j),155,j+1,39))))+
      l(57,19,301,19,steel)+knob(0,x(a-1),19,61)+l(57,181,301,181,steel)+knob(1,x(z-1),181,61),
      a>z?'起点晚于终点，请先对调。':N(2)[h]+'累计分别为 '+v.map(r=>sum(r.slice(a-1,z))).join('、')+'，末期分别为 '+v.map(r=>r[z-1]).join('、')+'。'];
  }]);
  spec('lake',[52],(i,c,N,pick,slide,next)=>['横拖围垦界，切换新旧水面图层。每格等面积，蓝边保留旧图范围，黄色斜纹表示圩垸。',(n,k,h)=>{
    let old=0,now=0,fill=0;
    const shape=r(60,j=>{
      const x=j%10,y=Math.floor(j/10),a=25+31*x,z=11+y*23,inOld=((x-4.5)/5)**2+((y-2.5)/3.1)**2<=1,land=inOld&&x<n&&y>1,inNew=inOld&&!land&&(!h||y!==0&&y!==5);
      old+=+inOld;now+=+inNew;fill+=+land;
      return tap(1,(k+1)%3,b(a,z,30,22,(k?inNew:inOld)?sea:k&&land?sand:'#c9e2be',2,k===2&&inOld?lake:paper)+
        (k&&land?r(3,t=>l(a+3+8*t,z+19,a+10+8*t,z+3,soil,1.5)):''));
    });
    return [field()+shape+l(24+31*n,9,24+31*n,150,rose,2)+knob(0,24+31*n,81,31)+pick(1,k,178,6,211)+next(2,h,287,178,129),
      '围垦设 '+n+' 列。水面变化 '+(now-old)+' 格，其中转作圩垸 '+fill+' 格。'+(h?'另有水位变化。':'同水位下再查其他因素。')];
  }]);
  spec('grass',[53,54],(i,c,N,pick,slide,next)=>{
    const farmCase=i===53;
    return [farmCase?'点牧场切换资料。调乙牧场产出和饲料量，分别核对管理方式与投入。':'拖两把尺调雨量和放牧压力。点对照区切换降水，比较同雨量下的草量。关系为课堂假设。',(n,k,h)=>{
      const vals=farmCase?[[5,8],[k,h]]:[[n,k],[h?1:n,4]],counts=vals.map(([a,z])=>farmCase?Math.min(z,10):5+a-z);

      return [field()+r(2,j=>{const x=90+180*j,[a,z]=vals[j];
        return tap(farmCase?0:2,farmCase?(n+1)%3:1-h,b(x-86,8,171,145,sky,9)+b(x-86,61,171,91,'#c8df98',3)+hill(x,62,.69)+
          (farmCase?(j?farm(x+15,67,.98):'')+r(a,t=>b(x-72+14*t,109,11,16,ivory,3,lake)):b(x-85,131-6*a,170,a*6,sea,0)+r(a,t=>l(x-66+t*20,38,x-72+t*20,51,blue,2)))+
          r(counts[j],t=>tuft(x-70+15*t,93,.78))+tag(x,24,farmCase?j?'乙 · 舍饲':'甲 · 放牧':j?'对照区':'观察区',138)+T(x,147,farmCase?'奶 '+a+' · 料 '+z:'雨 '+a+' · 草 '+counts[j],155));
      })+slide(farmCase?1:0,farmCase?k:n,180,21,82)+next(farmCase?0:2,farmCase?n:h,180,180,118)+slide(farmCase?2:1,farmCase?h:k,180,253,85),
        farmCase?N(0)[n]+' · 乙牧场饲料 '+h+' 吨，产奶 '+k+' 吨。饲养方式不能代替投入记录。':
          '雨量 '+n+' 与 '+vals[1][0]+' 档。'+(n!==vals[1][0]?'雨量也有变化，不单独归因。':'示例草量相差 '+Math.abs(k-4)+' 份。')];
    }];
  });
  spec('migration',[55],(i,c,N,pick,slide,next)=>['拖动陆路、水路两条记录尺，点图选择是否附人数。两路记录假设不重复。',(n,k,h)=>[
    terrain()+p('M35 114Q160 168 310 92','none',lake,17)+p('M35 83L180 41L312 86','none',soil,6)+
    tap(2,1-h,farm(35,87,.82)+farm(310,83,.93)+
      (h?r(n,j=>d(65+23*j,77-30*sin(18*j),6,gold,soil))+r(k,j=>d(65+23*j,123+10*sin(18*j),6,ivory,deep)):'')+
      tag(157,20,h?'合计 '+(n+k)+' 人':'只看路线 ›',156))+
    slide(0,n,180,28,127)+slide(1,k,180,201,125),
    h?'陆路 '+n+' 人，水路 '+k+' 人，共 '+(n+k)+' 人。':'有路线记录不能直接推算人数。']]);
  spec('ozone',[56,57],(i,c,N,pick,slide,next)=>['拖阈值对照两期格网。点图切换月份。紫色为低于阈值的单元，数据仅举例。',(n,k,h)=>{
    const counts=[0,0],panels=r(2,j=>{const cells=r(49,q=>{
      const x=q%7,y=Math.floor(q/7),score=Math.hypot(x-3.3,y-3)*1.2+(j?k?-.5:1:0),low=score<n;
      counts[j]+=+low;
      return b(22+176*j+x*20,32+y*17,19,16,low?plum:score<5?sea:sky,3);
    });return tap(1,1-k,cells+tag(91+176*j,17,(j?'后':'前')+'期 '+counts[j]+' 格',132));});
    return [field()+panels+slide(0,n,178,22,85)+next(1,k,169,179,96)+next(2,h,290,179,120),
      '低于 '+n+' 级的前后分别为 '+counts.join('、')+' 格。'+(k?'月份不同，先复核季节。':'同期可比。')+(h?'协议说明目标，履行情况另查。':'影像只反映状态。')];
  }]);
  spec('poles',[60],(i,c,N,pick,slide,next)=>['点地球切换日期。比较两极同日与同季节，黄色是向光半球。图示仅说明极点附近昼夜。',(n,k,h)=>{
    return [field(dark)+r(2,j=>{const lit=j&&k?1-n:j?n:1-n,dec=j&&k?1-n:n,x=91+177*j,z=82;
      return tap(0,1-n,tag(x,19,(j?'南极':'北极')+' · '+(dec?'12 月':'6 月'),144)+
        d(x,z,46,lake)+p('M'+x+' 36a46 46 0 0 1 0 92Z','#ffe49c')+
        at(x,z,l(0,-53,0,53,paper,2)+d(0,j?44:-44,7,coral,paper,2),1,dec?-23:23)+T(x,150,h?'仅照片需补日期':lit?'极昼':'极夜',129,paper));
    })+next(1,k,95,178,158)+next(2,h,265,178,158),
      '北极'+N(0)[n]+'前后。'+(k?'南极选择相同季节，月份不同。':'同日两极昼夜相反。')];
  }]);
  spec('scope',[61],(i,c,N,pick,slide,next)=>['点两张范围图，分别纳入或剔除邻区。三省及邻区为统计示意块，不表示疆界。',(n,a,z)=>{
    return [field()+[a,z].map((v,j)=>{const x=93+j*173;return tap(j+1,1-v,
      T(x,23,(j?'后期 ':'前期 ')+(j?14:12)+ (v?' ＋ '+n:''),134)+
      ['黑龙江','吉林','辽宁','邻区'].map((s,k)=>{const u=k===3?x-48:x+16,y=k===3?89:52+37*k;
        return b(u-27,y-(k===3?45:16),54,k===3?90:32,k===3?v?gold:paper:mint,4)+T(u,y+5,s,51);}).join(''));}).join('')+
      slide(0,n,179,29,304),
      '前后两期 '+(12+n*a)+' 与 '+(14+n*z)+' 份。'+(a===z?'统计边界一致。':'两期范围不一致，先统一是否含邻区。')];
  }]);



  spec('restore',[62,63,64,65,66,67],(i,c,N,pick,slide,next)=>{
    const [key,unit]=[['人','百人次'],['器','吨'],['花','百元'],['屏','百千瓦时'],['居','人次'],['机','吨']][i-62];
    return ['点地块调整已绿化数量。另拖成果尺，检查同一地块的覆盖变化是否足以说明其他指标。练习以三格绿地为原状。',(n,k,h)=>{
      const area=h?3:n,value=h?2:k;
      return [field()+T(93,20,'绿化 '+area*5+'%',163)+T(270,20,c[1].name+' '+value,168)+
        r(20,j=>{const x=24+j%5*34,y=45+30*Math.floor(j/5);return tap(0,j+1,b(x-16,y-13,32,28,j<area?mint:sand,4)+
          (j<area?i===64?icon('盆',x,y,.45):pineTree(x,y+10,.46):r(2,t=>l(x-9,y-5+t*9,x+8,y-10+t*9,soil,1))));})+
        r(10,j=>tap(1,j+1,fade(j<value?1:.2,icon(key,208+j%5*31,49+49*Math.floor(j/5),.52))))+
        next(2,h,269,141,133)+slide(0,n,180,21,143)+slide(1,k,180,211,119),
        '绿地比原状变化 '+(n-3)*5+' 个百分点，'+c[1].name+'变化 '+(k-2)+' '+unit+'。两项独立登记。'+(h?'图示原状，换同期图查看调整。':'')];
    }];
  });
  spec('port',[68,69,84],(i,c,N,pick,slide,next)=>{
    const river=i===84;
    return [river?'竖拖河湾，比较河道里程与两点直线距离。点图换比例尺。':'横拖转向位置，竖拖第二段。点图换方向，核对古港、记载单位和示意图比例尺。',(n,k,h,z)=>{
      const a=river?180:33+44*n,u=river?143-n*25:86,bx=river?322:a,by=river?143:86+(h?1:-1)*k*20;
      const pts=river?[[38,143],[a,u],[322,143]]:[[33,86],[a,86],[bx,by]],scale=k?5:2,total=2*Math.hypot(4,n)*scale;
      return [field(sea)+grid(27,21,307,133,8,5)+
        (river?p('M0 0H360V200H0Z','#dcefc9')+l(38,143,322,143,steel,3,'6 4'):icon('船',44,64,.78))+
        trail(pts,100,river?lake:rose,river?9:4)+
        (river?knob(0,a,u,-25,true)+tag(91,23,'直线 '+8*scale+' km',147)+tag(264,23,'河道 '+f(total)+' km',169)+pick(1,k):
          knob(0,a,86,44)+knob(1,a,by,(h?1:-1)*20,true)+next(2,h,69,22,107)+next(3,z,247,179,211)+T(70,184,'东 '+n+' 格',104)),
        river?'直线 '+8*scale+' km，沿河约 '+f(total)+' km，多 '+f(total-8*scale)+' km。':'东行 '+n+' 格，转'+(h?'南':'北')+' '+k+' 格。'+(z?'每格一厘米，合计 '+3*(n+k)+' 千米。':'原单位未核，暂不换算。')];
    }];
  });
  spec('slope',[70,71],(i,c,N,pick,slide,next)=>['拖动覆盖和雨量，点坡面看治理前后。教学假设每档雨量下裸坡流出 20 份，每增加一格覆盖减一份。',(n,k,h)=>{
    const cover=h?0:n,total=k*(20-cover);
    return [field(sky)+p('M0 51L260 126L360 135V153H0Z',i===70?'#d6a16a':soil)+r(10,j=>{
      const x=15+j*25,y=55+j*7.2;return tap(0,j+1,j<cover?i===70?tuft(x,y,1.45):pineTree(x,y,.8):l(x-5,y,x+5,y+3,soil,3));
    })+r(k*6,j=>l(11+j*47%310,15+j*37%46,4+j*47%310,26+j*37%46,lake,2))+
      p('M0 55Q119 100 250 128L360 138','none',lake,2+total*.07)+tag(282,26,'输出 '+total+' 份',139)+
      next(2,h,74,135,131)+slide(0,n,179,22,136)+slide(1,k,179,205,121),
      '雨量 '+k+' 档，覆盖 '+cover+' 格，输出 '+total+' 份。比同期裸坡少 '+k*cover+' 份。示意关系不预测真实流域。'];
  }]);
  spec('flow',[72,73,74],(i,c,N,pick,slide,next)=>{
    const water=i===73;
    return ['拖动供给、运力和沿线需求，观察干线与支线流量。每个点表示一份，图示无损耗，位置仅表示联系。',(n,k,h)=>{
      const sent=Math.min(n,k),branch=Math.min(sent,h),end=sent-branch;
      return [terrain()+l(47,91,311,91,deep,16)+l(175,91,175,39,deep,16)+
        r(10,j=>d(62+j*11,91,4,j<sent?gold:steel)+d(193+j*11,91,4,j<end?gold:steel))+
        r(4,j=>d(175,80-11*j,4,j<branch?gold:steel))+
        icon(water?'水':'工',39,76,.99)+icon('居',311,71,.91)+
        tag(69,26,water?'东江水源':'供给端',104)+tag(178,21,'沿线 '+branch,99)+tag(291,26,'收到 '+end,97)+
        T(72,139,'供应 '+n,117)+T(179,139,'运力 '+k,92)+T(298,139,'需求 '+h,110)+
        [n,k,h].map((v,j)=>slide(j,v,180,24+117*j,76)).join(''),
        '源头可供 '+n+' 份，运力 '+k+' 份，发出 '+sent+' 份。沿线分走 '+branch+' 份，终点收到 '+end+' 份。'+(h>sent?'沿线也未满足。':'发出量等于两处接收量之和。')];
    }];
  });
  spec('target',[75,76,77,78],(i,c,N,pick,slide,next)=>['各项基期都是示例 100 格。拖目标线，再打开实测资料调整当前值。',(n,k,h)=>{
    const goal=100-n,Y=x=>149-.92*x;
    return [field()+grid(30,31,300,118,6,5)+b(47,57,49,92,sea,2)+b(149,Y(goal),49,.92*goal,teal,2)+
      (h?b(251,Y(k),49,.92*k,k>goal?coral:leaf,2)+knob(1,276,Y(k),-.92,true):tap(2,1,icon('问',275,104,1.06)))+
      l(30,Y(goal),329,Y(goal),rose,2.6,'4 3')+knob(0,174,Y(goal),.92,true)+
      T(64,20,'基期 100',99)+T(174,20,'目标 '+goal,102)+T(283,20,h?'实测 '+k:'待补',99)+
      slide(0,n,178,27,127)+next(2,h,264,179,153),
      ['资源单耗','排放目标','用水强度','同口径指标'][i-75]+'示例，拟降 '+n+'%，目标不高于 '+goal+' 格。'+(h?'实测 '+k+(k>goal?'，仍高出 '+(k-goal)+' 格。':'，达到示例目标。'):'只有目标，暂不判断完成。')];
  }]);
  spec('samples',[79],(i,c,N,pick,slide,next)=>['点乙的叶片切换颜色。调节环境档位，比较记录标签是否能支持个体变化的解释。',(n,k,h)=>[
    field()+r(2,j=>tap(2,1-h,box(12+j*171,7,163,126)+
      T(94+j*171,28,(j?'乙 '+k:'甲 3')+' 档',140)+
      at(90+j*171,100,l(0,-47,0,12,pine,4)+r(4,u=>at((u%2?1:-1)*17,-12-u*12,oval(0,0,21,8,j&&h?gold:leaf,pine),1,u%2?-25:25)))+
      r(j?k:3,t=>d(31+j*171+22*t,119,6,orange))))+
    slide(1,k,148,25,310)+pick(0,n),N(0)[n]+'。乙 '+k+' 档，叶色'+N(2)[h]+'。'+(n?'不同批次不能追踪同一个体。':'同一批仍需核对其他条件。')]]);
  spec('camp',[80],(i,c,N,pick,slide,next)=>['拖动转场进度，观察毡布与骨架分开、运输和重组的阶段。图中六件是教学假设。',(k,n)=>{
    const tent=(x,a)=>at(x,86,b(-36,-3,72,39,a?ivory:'none',3,soil,2)+r(5,j=>l(j*16-32,-3,j*16-32,35,soil,1.5))+p('M-44 -2Q0 -49 44 -2Z',a?ivory:'none',soil,2));
    return [terrain()+trail([[48,113],[179,89],[306,113]],k*20,soil)+
      (k<2?tent(52,k===0):k>3?tent(305,k===5):'')+r(k===0||k===5?0:6,j=>parcel(48+k*51+(j%3-1)*22,71+Math.floor(j/3)*28,.44))+
      tag(183,23,['原地','卸毡布','分件','转场','搭骨架','恢复'][k],154)+
      T(180,146,'每趟 '+n+' 件 · 至少 '+Math.ceil(6/n)+' 趟',271)+slide(0,k,179,24,136)+slide(1,n,179,201,133),
      '共 6 件，至少需要 '+Math.ceil(6/n)+' 趟。分件运输和重新搭建相配合。'];
  }]);
  spec('hotSpring',[81],(i,c,N,pick,slide,next)=>['点地下热源、裂隙或山坡上的聚落，判断天然条件和后续利用。剖面为示意，不代表地下真实尺度。',(a,z,h)=>{
    const hot=!a&&!z;
    return [field(sky)+hill(55,50,.96)+p('M0 44Q137 103 204 57L360 77V200H0Z',soil)+
      r(3,j=>p('M0 '+(92+28*j)+'Q85 '+(72+28*j)+' 198 '+(110+28*j)+'T360 '+(92+28*j),'none','#cb9554',13))+
      tap(0,1-a,oval(120,163,70,24,a?sand:coral,ivory,2)+T(120,168,N(0)[a],121,deep))+
      tap(1,1-z,p('M148 152L206 129L182 99L218 68','none',deep,16)+p(z?'M148 152L206 129L187 104':'M148 152L206 129L182 99L218 68','none',a?sea:gold,8)+(z?b(164,88,46,11,sand,2):''))+
      (z?'':oval(219,65,34,8,sea)+r(hot?3:0,j=>p('M'+(201+j*16)+' 54q-9 -7 0 -14t0 -13','none',paper,3)))+
      tap(2,1-h,h?farm(305,52,1.3):pineTree(304,64,1.16))+next(2,h,302,19,112)+next(1,z,284,159,129)+
      tag(85,19,z?'通道不连通':hot?'地热水出露':'普通地下水',141),
      (hot?'热源与出露通道都具备。':z?'裂隙中断，图中水不能经它出露。':'不能仅凭裂隙推定温泉。')+(h?'浴场是人类利用线索，运营另查。':'自然条件不是旅游经营记录。')];
  }]);


  spec('contracts',[82],(i,c,N,pick)=>['客服团队在印度。点选任务线、交付线和费用线，看看横跨国境的部门协作是否都属于外包。',(n,k)=>{
    const names=n?['内部安排','内部交付','无外包费']:['发送委托','交付服务','结算费用'];
    return [field()+pick(0,n,20)+box(7,44,90,109)+box(263,44,90,109,n?paper:ivory)+
      icon('商',52,83,1)+icon(n?'工':'众',307,83,1)+T(52,135,'海外公司',85)+T(307,135,n?'印度部门':'印度公司',85)+
      l(180,39,180,159,steel,1.9,'5 4')+r(3,j=>tap(1,j,at(0,61+39*j,fade(j===k?1:.65,
        j===2&&n?l(102,0,258,0,steel,2,'5 4'):arrow(j===1?257:103,0,j===1?103:257,0,[lake,teal,rose][j],j===k?5:2))+
        tag(180,0,names[j],96,j===k?gold:paper))))+pick(1,k),
      names[k]+'。'+(n?'同一家企业的不同部门之间有跨境协作，未显示外包合同。':'两家企业分别负责委托、承接，服务和费用流向相反。')];
  }]);
  spec('silicon',[83],(i,c,N,pick,slide,next)=>['点地图旋转，辨认北箭头。逐层找硅谷高技术产业的证据，区分硅片生产与矿产开采。',(n,k)=>{
    const x=k?124:126,y=k?49:106,a=k?79:77,z=k?96:61;
    return [field()+tap(1,1-k,at(101,81,d(0,0,79,sea)+p('M-21 -76Q41 -85 71 -31Q93 19 46 64L33 27Q47 2 42 -16L23 -41L-1 -47Z',leaf)+
      p('M-23 -22L-32 -4Q-38 13 -5 41L11 78L46 64L29 22L5 8L-7 -15Z',leaf)+
      p('M-20 -9L-5 12L24 25','none',ivory,4),1,k?-90:0)+
      l(a,z,x,y,deep,2,'4 3')+d(a,z,5,deep)+d(x,y,n===0?9:6,rose,paper,2)+T(a-7,z-11,'旧金山',64)+T(x+7,y+21,'硅谷',54,rose)+
      at(29,34,arrow(0,12,0,-12,deep,3),1,k?-90:0)+T(k?10:29,k?39:17,'北',22))+
      box(188,5,165,153)+next(1,k,270,26,132)+
      [roseDir(270,83,k?-90:0,.75),d(270,83,28,blue,deep,2)+grid(251,64,38,38,5,5),icon('校',240,83,.84)+arrow(270,83,281,83)+icon('工',308,83,.8),icon('山',248,80,.86)+T(304,94,'?',44,rose,32)][n]+
      T(270,140,['硅谷在旧金山东南','硅片加工','高校与企业协作','缺矿源资料'][n],153)+pick(0,n),
      N(1)[k]+'。'+['东南在图上位于'+(k?'右上方':'右下方')+'。','加工硅片属于生产环节。','研发与企业有联系，有利于技术转化和集聚。','生产使用硅片，不能由此断定本地硅矿丰富。'][n]];
  }]);
  spec('date',[85],(i,c,N,pick,slide,next)=>['向东拖动航船。先只记弯折日界线的日期修正，再点时钟叠加当地午夜修正。此处只示意两项修正。',(n,k)=>{
    const x=33+n*49,delta=k-Number(n>=5);
    return [field(sky)+grid(33,13,294,105,6,3)+l(180,9,180,118,steel,2,'5 5')+p('M180 8V40H249V95H180V120','none',rose,3)+
      tag(113,24,'180° 经线',94)+tag(289,24,'日界线',92,blush)+l(33,68,327,68,lake,1,'5 4')+l(33,68,x,68,deep,4)+
      drag(0,icon('船',x,58,.8)+d(x,68,7,gold,ink,1.5),49)+tap(1,1-k,at(33,139,clockFace(k?0:11),.77))+
      next(1,k,126,139,129)+tag(272,139,['净减一天','日期不变','净加一天'][delta+1],141,gold)+slide(0,n,180,33,294),
      (n>=5?'向东跨过日界线，减一日。':'未跨日界线。')+(k?'向前经过午夜，加一日。':'钟面未过午夜。')+'合计'+['减一日','不变','加一日'][delta+1]+'。'];
  }]);
  spec('catchment',[86],(i,c,N,pick,slide,next)=>['从同一学校出发，拖动步行分钟线。把线移到站点上，试着改动是否包含边界。',(n,k)=>{
    const m=[18,23,26],ok=v=>k?v<n:v<=n,X=77+8.2*n;
    return [field()+next(1,k,79,21,129)+tag(253,21,(k?'＜':'≤')+n+' 分钟 · '+m.filter(ok).length+' 处',179,gold)+
      b(77,41,8.2*n,111,'#cae7be',4)+l(X,39,X,153,rose,2,k?'5 5':'')+m.map((v,j)=>at(0,61+37*j,T(38,5,['公园','书店','车站'][j],63)+
        l(77,0,323,0,paper,8)+l(77,0,77+8.2*v,0,ok(v)?pine:steel,3,'6 3')+tap(0,v,d(77+8.2*v,0,13,ok(v)?mint:ivory,ok(v)?pine:steel,2)+T(77+8.2*v,5,v,25)))).join('')+
      drag(0,l(X,39,X,153,'transparent',19),8.2)+slide(0,n,179,77,246)+T(36,184,'分钟',60),
      (k?'不含':'包含')+'边界，有 '+m.filter(ok).length+' 项满足条件。'+(m.includes(n)?'边界上的点'+(k?'不计入。':'计入。'):'没有正好等于阈值的记录。')];
  }]);
  spec('tools',[87,88],(i,c,N,pick,slide,next)=>['点击问句换任务，再点地图右侧切换工具。方位和直线距离都从学校看目标。方格边长见比例尺。',(n,k)=>{
    const station=i===87,x=station?161:53,a=station?53:161,unit=station?200:500,name=station?'车站':'山峰',bearing=station?'东北':'西北';
    return [field()+box(5,5,209,153,'#e8edd2')+grid(26,18,162,135,6,5)+p('M10 94Q86 126 117 59T211 71','none',sea,10)+
      (k===0?arrow(107,122,107,45,deep,3)+T(107,36,'北',34):k===2?l(a,126,x,45,rose,3,'6 3')+l(a,126,x,126,steel,2)+l(x,126,x,45,steel,2):'')+
      icon('校',a,126,.53)+T(a,104,'学校',48)+tap(1,1,icon(station?'车':'山',x,45,.63)+T(x,23,name,61))+
      next(0,n,286,23,133)+r(3,j=>press(1,j,k,286,61+36*j,N(1)[j],131))+
      tag(180,180,['北向上 · '+name+'在学校'+bearing+'方','图中的'+(station?'列车':'山形')+'符号表示'+name,'每格 '+unit+' 米 · 两点相距 5 格'][k],338,n===k?mint:ivory),
      '要查'+N(0)[n]+'，'+N(1)[k]+'帮助核对'+N(0)[k]+'。'+(n!==k?'试着换一种工具。':k===2?'直线是 5 格，合 '+unit*5+' 米，实际路线可能绕行。':'这个工具可用。')];
  }]);
  spec('inflow',[89,90,91,92],(i,c,N,pick,slide,next)=>['点罗盘外围选择风从哪里来，再点右图对调海陆。北向上，沿箭头反向追溯来源。',(n,k)=>{
    const a=n*45,side=k?-1:1,wet=sin(a)*side>.1,parallel=n%4===0,landX=267-side*42,waterX=267+side*42;
    return [field()+d(88,93,78,ivory,steel,1)+roseDir(88,93,a,1.15)+
      r(8,j=>tap(0,j,d(88+68*sin(j*45),93-68*cos(j*45),18,n===j?gold:paper,steel,1)+T(88+68*sin(j*45),98-68*cos(j*45),N(0)[j],30)))+
      tap(1,1-k,b(181,9,172,147,sea,9)+at(267,9,'<g transform="scale('+side+' 1)">'+p('M-86 0H0Q-5 45 0 72T0 147H-86Z','#c6d88c')+'</g>')+
      T(landX,30,'陆地',72)+T(waterX,30,'海洋',72)+
      [town(landX,135,.63)+icon('船',waterX,130,.64),icon('山',landX,135,.71),tree(landX,139,.8),town(landX,135,.62)][i-89]+
      r(4,j=>p('M'+(waterX-25+j*13)+' 48q6 5 12 0','none',paper,2))+
      arrow(267+49*sin(a),84-49*cos(a),267-49*sin(a),84+49*cos(a),wet?blue:deep,5)+d(267+49*sin(a),84-49*cos(a),7,gold,ink,1.3))+
      T(89,194,'来向 · '+N(0)[n],127)+tag(266,179,parallel?'沿海岸吹':wet?'海洋 → 陆地':'陆地 → 海洋',169,wet?mint:paper),
      N(0)[n]+'风吹向'+N(0)[(n+4)%8]+'，'+(parallel?'沿岸流动，图中不能确定最初水汽来源。':wet?'由海上吹向陆地，可带来水汽。':'从陆地吹向海上。')+
      ['港口还可联系海上航线。','海风的来向随海岸位置而变。','有水汽不表示必然降雨。','判断冬夏季风还要联系区域与季节。'][i-89]];
  }]);
  spec('trunk',[93],(i,c,N,pick,slide,next)=>['两栏分别选线路。沿蓝、橙两条线路找共同站，点击圆点可选经过它的甲线。示意省略中间站。',(n,k)=>{
    const pts=[[231,20],[262,75],[168,75],[293,122],[150,139],[43,75],[316,75]],names=['北京','徐州','郑州','上海','广州','兰州','连云港'],routes=[[0,1,3],[0,2,4],[6,1,2,5]],both=j=>routes[n].includes(j)&&routes[k].includes(j);
    const draw=(j,col,w)=>routes[j].slice(1).map((v,h)=>l(...pts[routes[j][h]],...pts[v],col,w)).join('');
    return [field(ivory)+p('M291 0Q334 21 330 58T352 129L360 144V0Z',sea)+r(3,j=>draw(j,'#c7cac5',3))+draw(n,lake,7)+draw(k,orange,n===k?3:6)+
      pts.map(([x,y],j)=>tap(0,routes.findIndex(a=>a.includes(j)),d(x,y,13,'transparent')+d(x,y,7,both(j)?deep:paper,both(j)?gold:steel,3)+
        T(x+[35,-17,0,34,35,0,6][j],y+[5,24,24,5,5,-16,-16][j],names[j],56))).join('')+
      tag(86,24,n===k?'再选另一条线':'交会 · '+names[pts.findIndex((_,j)=>both(j))],143,gold)+
      b(5,159,170,36,lake,8)+b(185,159,170,36,orange,8)+pick(0,n,177,6,168)+pick(1,k,177,186,168),
      (n===k?'两次选择的是同一条铁路。':N(0)[n]+'与'+N(1)[k]+'的示意交会站为'+names[pts.findIndex((_,j)=>both(j))]+'。')+'陇海线从连云港向西，经徐州再到郑州。'];
  }]);
  spec('storage',[94,95],(i,c,N,pick,slide,next)=>['上尺调来量，下尺调暂存。点时段看同一批量分两段通过。假定暂存部分在下一段全数通过，无其他进出。',(n,k,h)=>{
    const water=i===95,bad=k>n,through=h?k:n-k,col=water?lake:soil;
    const blocks=(x,y,u,color)=>r(16,j=>b(x+j%8*14,y+16*Math.floor(j/8),12,13,j<u?color:foam,2));
    return [field()+T(42,24,c[0].name+' '+n,76)+slide(0,n,20,107,227)+
      box(7,42,167,111)+box(184,42,169,111)+
      (water?b(14,48,152,43,leaf,7)+l(23,68,156,68,blue,16)+oval(94,76,22+k*1.1,4+k*.6,h?sea:lake)+arrow(47,68,71,75,paper):
        b(14,48,152,43,sky,7)+p('M14 55L43 91H136L166 55V94H14Z',soil)+r(16,j=>d(51+j*5,88-(j%3)*3,j<k&&!h?4:1.4,j<k?ochre:paper)))+
      blocks(34,95,bad?0:h?0:k,col)+T(90,144,bad?'超出来量':(water?'暂蓄':'暂存')+' '+(h?0:k)+' 格',149)+
      next(2,h,268,65,135)+blocks(214,95,bad?0:through,bad?rose:teal)+T(268,144,bad?'请减小暂存':'通过 '+through+' 格',132)+
      T(47,183,c[1].name+' '+k,88)+slide(1,k,179,107,227),
      c[0].name+' '+n+' 格，'+c[1].name+' '+k+' 格。'+(bad?'暂存不能超过同批来量，请调整。':N(2)[h]+'通过 '+through+' 格，两段合计 '+(n-k)+' + '+k+' = '+n+' 格。'+(water?'分蓄只改变通过时间。':'实际冲沙效果还要核对水流的输沙能力。'))];
  }]);

  spec('exhibit',[96],(i,c,N,pick,slide,next)=>['三人布置展览。点新同学的气泡听意愿，拖动分时尺，再试着换准备方式。每人都能参与吗？',(wish,n,role)=>{
    const match=wish===1?n>0&&role!==2:wish===2&&role===2,time=(6-n)/2;
    return [field(ivory)+T(85,24,'班级展览 · 6 分钟',150)+tap(0,(wish+1)%3,cloud(259,23,170,['还没询问','我愿意讲解','我更想演示'][wish],gold,23))+
      r(3,j=>{const x=[44,118,290][j];return av(x,80,j,j===2?(!wish?1:match?0:2):0,.98,j===2?role!==0:time>0)+T(x,131,['甲 '+time,'乙 '+time,'新同学 '+n][j],96);})+
      tap(2,(role+1)%3,icon(['文','众','器'][role],202,77,.95))+
      b(26,143,308,13,sky,4)+b(26,143,n*308/6,13,plum,4)+b(26+n*308/6,143,time*308/6,13,teal,4)+b(334-time*308/6,143,time*308/6,13,coral,4)+
      knob(1,26+n*308/6,149,308/6)+pick(2,role,182),
      '甲、乙各讲 '+time+' 分钟，新同学讲 '+n+' 分钟。'+(!wish?'还未了解他的想法。':match?'安排中包含他希望尝试的角色。':'还可以再调整分工。')+(n===6?'甲乙本次没有讲解时间。':'')];
  }]);
  spec('entrance',[97],(i,c,N,pick,slide,next)=>['拖连接点上下找齐平台，再拖车。点字牌换字号，切换使用者，核验不同需要。示意只检验端点衔接。',(v,h,z,k)=>{
    const u=v===4?h:Math.min(h,66),x=37+2.7*u,y=151-12*v*Math.min(1,u/66),top=151-v*12;
    return [field(sky)+next(3,k,94,23,171)+tag(93,59,k?(z?'大字指示':'小字指示'):v===4?'入口已衔接':'端点有高差',163,k?ivory:v===4?mint:blush)+
      b(215.2,103,142,48,ivory,3,steel)+r(6,j=>l(200,151-12*j,216,151-12*j,steel,1.4))+
      p('M37 151L215.2 '+top+'V151Z','#8bbcc8')+l(37,151,215.2,top,k?steel:jade,4)+
      tap(2,1-z,b(208,7,145,50,k?gold:ivory,8,deep,1.6)+T(280,39,'阅读室',136,ink,z?24:13))+
      drag(1,at(x,y-2,b(-19,-30,39,20,deep,4)+b(-13,-37,25,8,sand,2)+r(2,j=>d(-12+24*j,-5,6,ochre,ink)),1,u>=66&&v===4?0:-Math.atan(v/14.85)*180/Math.PI),2.7)+
      knob(0,215.2,top,-12,true)+slide(1,h,179,37,270),
      '衔接处'+(v===4?'齐平。':'有 '+Math.abs(4-v)+' 格高差。')+'字牌为'+(z?'大字。':'小字。')+(k?'实际还要听取读者的反馈。':'车到路线的 '+u+'%。'+(u<h?'示意车停在高差处。':''))];
  }]);
  spec('wellbeing',[98],(i,c,N,pick,slide)=>['拖动乙地三项指标，与甲地固定值比较（5%、8 格、60 户）。灰线是甲地，三个单位各自独立，不能把数值相加。',(s,rsc,h)=>{
    const a=[5,8,60],suffix=['%',' 格',' 户'];
    return [field()+[s,rsc,h].map((v,j)=>{
      const y=61+65*j,m=c[j].max;
      return box(5,y-57,350,60)+T(47,y-33,['增速','单位消耗','服务户数'][j],81)+T(47,y-9,v+suffix[j],83,deep,16)+
        l(99,y-37,331,y-37,sky,12)+l(99,y-37,99+232*v/m,y-37,teal,12)+l(99+232*a[j]/m,y-48,99+232*a[j]/m,y-26,steel,4)+
        slide(j,v,y-12,99,232);
    }).join(''),'乙相对甲增速差 '+(s-5)+' 个百分点，单位资源消耗差 '+(rsc-8)+' 格，服务户数差 '+(h-60)+' 户。单位消耗越低表示同样产出耗用更少。'];
  }]);
  spec('steps',[99],(i,c,N,pick,slide,next)=>['保持站定，拖动遮挡量，切换眼前画面。只在图上观察，现实中看不清脚下要停下、请大人帮忙。',(n,k)=>[
    field()+next(1,k,88,22,141)+tag(265,22,'能看清 '+(4-n)+' 级',144,n?blush:mint)+
    (k?r(4,j=>at(180,47+27*j,b(-64-j*18,0,128+j*36,25,j%2?steel:lake,3)+l(-62-j*18,2,62+j*18,2,ivory,2)))+
      (n?b(51,46+27*(4-n),258,27*n,sand,4,soil)+l(180,49+27*(4-n),180,150,soil,5):''):
      b(8,102,78,54,steel,3)+av(52,73,0,n?1:0,.89)+r(4,j=>b(86+61*j,112+j*11,61,44-j*11,steel,2)+
        l(86+j*61,112+j*11,147+j*61,112+j*11,ivory,3)+l(60,60,114+j*61,112+j*11,j<n?rose:teal,1.7,j<n?'5 4':''))+
      (n?b(71,72-n*3,23,26+n*3,sand,3,soil):''))+
    slide(0,n),'遮挡 '+n+' 格，能看清 '+(4-n)+' 格。'+(n?'先停下，请大人帮忙。':'仍要看清脚下，慢慢走。')]]);

  spec('help',[100,101,102,103],(i,c,N,pick,slide,next)=>{
    const [line,item,tryIt]=[
      ['我刚才说错了','书','把发言机会还给同伴'],['我还没学会打结','绳','示范后留一次练习'],
      ['你整理得真清楚','册','观察整理顺序后亲自试试'],['我想自己来','画','由本人决定怎样完成']
    ][i-100];
    return ['点说话气泡换回应，点下方两个交接选项，再核对意愿。留意谁能决定下一步。',(yes,h,k)=>{
      const open=yes===1,ends=!open||!k,col=yes===2?steel:open?teal:ochre;
      const rec=i===102?59:300,x=ends?rec:359-rec;
      return [field()+tap(1,1-h,cloud(84,24,156,h?N(1)[1]:'我来替你做',h?mint:ivory))+
        tap(0,(yes+1)%3,cloud(273,24,161,line,gold))+
        av(59,85,0,h?0:1,.99,h===1)+av(300,85,1,yes===2?1:open?0:2,1,open)+
        (open?arrow(174,101,x===59?92:267,101,col,3):l(104,101,257,101,col,2,'6 4'))+
        tap(2,1-k,at(180,72,item==='绳'?p('M-35 10C-18 -48 34 19 -4 19S-15 -43 34 12','none',soil,6):icon(item,0,0,.82)))+
        pick(0,yes,138)+pick(2,k,179),
        '意愿'+N(0)[yes]+'，提出“'+N(1)[h]+'”，计划'+N(2)[k]+'。'+
        (!yes?'下一步宜先征求同意。':yes===2?'先停下，尊重这次选择。':(h?'':'同意尝试也不表示要全部代办。')+(k?'全部代做会挤掉自主尝试的机会。':tryIt+'。'))];
    }];
  });

  spec('paper',[104],(i,c,N,pick,slide)=>['一页内容占一面，旧纸每张只剩一面可用。上尺调需要的面数，下尺调旧纸数量，点新纸切换单双面。',(n,k,h)=>{
    const old=Math.min(n,k),rest=n-old,count=Math.ceil(rest/(h+1));
    return [field()+T(56,24,'需求 '+n+' 面',103)+slide(0,n,20,122,213)+
      r(12,j=>tap(0,j+1,b(8+29*j,47,25,30,j>=n?sky:j<old?mint:paper,3,j>=n?sea:j<old?pine:steel)+
        (j>=n?'':r(3,a=>l(13+29*j,54+7*a,28+29*j,54+7*a,j<old?teal:steel,1.6)))))+
      T(55,102,'旧纸 '+k+' 张',100)+slide(1,k,97,122,213)+
      tap(2,1-h,r(12,j=>b(8+j*29,120,25,30,j<count?ivory:sky,3,j<count?soil:sea)+(j<count?T(20+j*29,140,Math.min(h+1,rest-j*(h+1)),23):'')))+
      T(63,183,'新纸 '+count+' 张',114)+pick(2,h,178,136,217),
      '用 '+n+' 面，旧纸 '+k+' 张可用其中 '+old+' 面。余 '+rest+' 面，按每张 '+(h+1)+' 面需新纸 '+count+' 张。'+(rest%2&&h?'最后一张仍有一面可用。':'')];
  }]);
  spec('canal',[105],(i,c,N,pick,slide)=>['沿岷江找分水处，再点排沙或灌溉。滑动比较十份示意来水的初次分配，不代表实际工程比例及流量。',(n,k)=>{
    const flow=(q,w,color)=>p(q,'none',color,w);
    return [field('#d3e1bb')+r(3,j=>icon('山',31+63*j,24,.79))+icon('农',311,87,1.15)+icon('农',308,116,.95)+
      flow('M0 78H94',32,lake)+tap(1,0,d(90,78,20,k===0?gold:sea,deep,2))+
      flow('M90 78Q133 36 185 37H360',9+2*(10-n),lake)+flow('M90 78Q144 121 202 107L280 94',9+2*n,blue)+
      arrow(28,78,66,78,paper)+arrow(203,37,260,37,paper)+arrow(216,105,263,97,paper)+
      tap(1,1,p('M180 105Q213 71 193 40','none',k===1?gold:sea,9)+arrow(194,84,194,54,soil,3)+r(6,j=>d(181+j*3,101-j*8,2.8,soil)))+
      tag(43,111,'岷江',62)+tag(292,17,'外江 '+(10-n)+' 份',117)+tap(1,2,tag(144,130,'内江 '+n+' 份',127,k===2?gold:paper))+
      slide(0,n,147,29,301)+pick(1,k,182),
      '示例十份分成 '+n+' 与 '+(10-n)+'。'+['分水使一部分水流向灌区。','水流能携带部分泥沙返回外江，箭头仅示功能，未扣除回流水量。','内江引水通往成都平原农田，实际可用量还要看沿途分水。'][k]];
  }]);
  spec('meal',[106],(i,c,N,pick,slide)=>['三次取用记录相同。点每行的份数，按以往实际用量估计下次先取多少，吃完后还可以再添。',(n,k,h)=>{
    const used=n-k,valid=used>=0;
    return [field(ivory)+[n,k,h].map((v,j)=>at(0,34+65*j,T(52,3,c[j].name+' '+v,96)+
      r(5,a=>tap(j,a+1,oval(124+a*51,0,22,17,a>=v?paper:j===1?blush:j===2&&a>=used?gold:mint,steel,1)+
        (a<v?icon('饭',124+a*51,-1,.55):'')))+slide(j,v,23,123,207))).join(''),
      '取 '+n+' 份、剩 '+k+' 份，下次计划 '+h+' 份。'+(!valid?'剩余量不能大于取用量。':'按三次相同记录，实际用 '+used+' 份，三次共剩 '+k*3+' 份。'+(h>used?'按此量还可能剩 '+(h-used)+' 份。':h<used?'先取少一些，需要时再添。':'和以往用量一致。'))];
  }]);
  spec('bags',[107],(i,c,N,pick,slide)=>['每次购物原计划领一个袋子。点包袋可改带袋次数，拖三个标记核实记录。绿色代表实际替代。',(n,k,h)=>{
    const valid=n>=k&&k>=h;
    return [field()+r(12,j=>{const x=30+j%6*60,y=23+39*Math.floor(j/6);return tap(1,j+1,at(x,y,
      p('M-7 0Q-7 -25 0 -19Q7 -25 7 0','none',steel,2)+b(-17,-11,34,24,j>=n?sky:j<k&&j>=h?mint:ivory,4,steel)+
      T(0,6,j>=n?'—':j<h?'双':j<k?'自':'领',31)));})+
      [n,k,h].map((v,j)=>T(61,102+38*j,c[j].name+' '+v,114)+slide(j,v,97+38*j,142,189)).join(''),
      '共 '+n+' 次、带袋 '+k+' 次、其中又领 '+h+' 次。'+(valid?'少领 '+(k-h)+' 个，仍取 '+(n-k+h)+' 个。双表示两种袋子都用。':'带袋次数不能多于购物次数，又领次数不能多于带袋次数。')];
  }]);
  spec('window',[108],(i,c,N,pick,slide)=>['虚构的阅读应用允许 17 时至 19 时前使用，每天最多 40 分钟。拖时针、调已用量，再切换内容。不会读取设备。',(n,m,k)=>{
    const time=n>=17&&n<19,can=time&&m<40&&!k;
    return [field()+box(6,6,114,142)+box(125,6,114,142)+box(244,6,110,142,can?mint:blush)+
      drag(0,at(63,50,clockFace(n%12),1.3),12)+T(63,108,n+' 时',99)+slide(0,n,131,26,74)+
      drag(1,pie(181,51,33,m>=40?coral:teal,m/60),2)+T(181,108,'已用 '+m+' 分',107)+slide(1,m,131,144,74)+
      tap(2,1-k,icon(k?'册':'书',300,57,1)+T(299,110,can?'可以开始':'检查限制',102))+pick(2,k),
      '当前 '+n+' 时，'+(time?'时段内。':'时段外。')+'已用 '+m+' 分钟，剩 '+Math.max(0,40-m)+' 分钟。'+(k?'内容超出范围。':'内容已允许。')+(can?'目前可开始。':'还有条件不符合。')];
  }]);

  spec('conversation',[109,110,111,112,113,114],(i,c,N,pick,slide,next)=>{
    const [object,ask,direct,agree,other,offer,listen,detail]=[
      ['日','时间方便吗？','周日都来帮忙。','周日可以。','周日我有安排。','一起分担家务','你哪天有空？','改时间时也要问到受影响的人。'],
      ['册','你喜欢什么称呼？','就叫这个外号。','叫名字就好。','别叫那个外号。','改用喜欢的称呼','我听你说。','停止对方不接受的外号。'],
      ['心','你现在感觉如何？','你一定很高兴。','我想说说。','其实有点担心。','我们坐下聊聊','发生了什么？','先了解经历，不能替他断定感受。'],
      ['画','谢谢，有建议吗？','我的画全都不好。','可以聊聊。','我挺喜欢色彩。','再学一种画法','能说说理由吗？','接受具体肯定，也能继续学习。'],
      ['球','为什么想选球类？','我替你决定了。','我愿意试试。','我想先看看。','一起比较能否参加','说说你的想法。','还要评估实际条件并说明安排理由。'],
      ['友','想先安静一会吗？','你得陪我玩。','想独处一会。','我另有安排。','以后再约时间','我尊重你的安排。','不强求对方接受邀约。']
    ][i-109];
    return ['点左右气泡演练开场与回答，再试两种后续行动。观察话语权如何转移，保留暂停的空间。',(askFirst,ans,h)=>{
      const opened=askFirst?ask:direct,reply=[agree,other,'先不说了。'][ans],follow=h?listen:offer;
      const pause=ans===2,fit=askFirst&&!pause&&(h||ans===0||i===110);
      return [field()+tap(0,1-askFirst,cloud(90,25,169,opened,askFirst?paper:blush))+tap(1,(ans+1)%3,cloud(270,25,165,reply,gold))+
        av(80,85,0,h?1:0,1.15,!h)+av(278,85,2,pause?1:ans?2:0,1.15,h&&!pause)+
        tap(2,1-h,icon(object,177,72,.78)+(pause?b(161,95,9,17,rose,1)+b(183,95,9,17,rose,1):arrow(h?235:115,104,h?122:239,104,h?teal:steel)))+
        tap(2,1-h,tag(180,139,follow,263,fit?mint:ivory))+pick(1,ans,180),
        '开场“'+opened+'” 对方回应“'+reply+'” '+(pause?'先暂停，不追问。':!askFirst?'刚才的开场还未给对方表达意见的机会。':fit?'可试着回应“'+follow+'”。':'先听听不同意见，再讨论建议。')+detail];
    }];
  });
  spec('currency',[115],(i,c,N,pick,slide)=>['点大块、长条和圆点计数，也能拖三把尺。十个小单位合成一个大单位。图中的积木不代表真实币样。',(n,k,h)=>{
    const total=100*n+10*k+h,y=Math.floor(total/100),j=Math.floor(total%100/10),m=total%10;
    return [field()+box(7,6,346,45)+r(4,q=>tap(0,q+1,b(19+44*q,11,35,35,q<n?teal:sky,2)+grid(19+44*q,11,35,35,10,10)))+
      T(273,34,n+' 元',85)+box(7,56,346,45)+r(10,q=>tap(1,q+1,b(17+19*q,61,13,35,q<k?gold:sky,2)+grid(17+19*q,61,13,35,1,10)))+T(273,84,k+' 角',85)+
      box(7,106,346,38)+r(10,q=>tap(2,q+1,d(23+q*19,125,8,q<h?coral:sky)))+T(273,130,h+' 分',85)+
      T(180,163,y+' 元 '+j+' 角 '+m+' 分 · 合 '+total+' 分',283)+
      [n,k,h].map((v,q)=>slide(q,v,183,24+119*q,76)).join(''),
      n+' 元 '+k+' 角 '+h+' 分 = '+total+' 分。合为 '+y+' 元 '+j+' 角 '+m+' 分。1 元等于 10 角，1 角等于 10 分。'];
  }]);
  spec('paperCut',[116],(i,c,N,pick,slide,next)=>['点花心换纹样，拖动下方标记观察一周的重复，点背景切换贴窗效果。红色是保留的部分。',(n,k,h)=>{
    const tint=h?'#b91f34':'#e83740',lit=h?ivory:paper,ang=360/k,w=Math.min(22,43*sin(180/k));
    return [field(h?sky:foam)+tap(2,1-h,b(6,5,183,190,h?ivory:paper,9,h?soil:steel,h?4:1.5)+
      (h?l(10,26,184,26,soil,3)+l(10,175,184,175,soil,3)+l(23,9,23,191,soil,3)+l(172,9,172,191,soil,3):''))+
      tap(0,1-n,at(97,100,d(0,0,68,'none',tint,5)+r(k,q=>at(0,0,
        (n?oval(0,-43,w,30,tint)+oval(0,-44,w*.5,15,lit):
          p('M0 -78L'+w+' -43L0 -9L-'+w+' -43Z',tint)+p('M0 -64L'+w*.49+' -43L0 -22L-'+w*.49+' -43Z',lit))+
        d(0,-67,4,tint)+l(0,-17,0,-4,tint,7),1,q*ang))+d(0,0,15,tint)+d(0,0,8,lit)+d(0,0,4,tint)))+
      next(0,n,273,26,141)+next(2,h,273,68,141)+T(273,117,k+' 瓣 · '+f(ang,1)+'°',151,rose,16)+slide(1,k,160,223,102),
      '一周重复 '+k+' 次，每次转过约 '+f(ang,1)+'°。'+(h?'窗光透过镂空处。':'红色纸条把各个花瓣连在一起。')+'各地剪纸纹样可以不同。'];
  }]);


  const lessons=[
    [1,"history.china-modern-ledger-loss","用文献流失实例解释文化损失的统计边界","书页并列了文物流失实例和承认损失难以精确统计的报告。",[{"name":"战前清单","min":10,"max":20,"start":16,"unit":"册","step":1},{"name":"现藏","min":0,"max":10,"start":7,"unit":"册","step":1},{"name":"核实散失","min":0,"max":10,"start":4,"unit":"册","step":1}]],
    [2,"history.new-culture-publications-and-university","从刊物与校园辨认新文化运动的兴起","1915年陈独秀在上海创办《青年杂志》，后来改名《新青年》。该刊编辑部迁往北京后，与北京大学的学术和教学活动发生联系。刊物和校园为知识分子讨论新思想提供了场所。",[{"name":"档案","labels":["创刊","改名后","校园联系"],"start":0},{"name":"一并显示","labels":["刊名","传播渠道"],"start":0}]],
    [3,"history.china-modern-ledger-renaming","用城名变更衔接金田起义和定都天京","资料写到起义队伍抵达南京后改用天京这一名称并将此地定为都城。",[{"name":"事件","labels":["金田起义","攻占南京","定都天京"],"start":0},{"name":"注记","labels":["历史名称","现名对照"],"start":0}]],
    [4,"history.compare-roman-title-ceremony-with-continuing-power","称号沿用与实际权力变化","两个年份可以同时成立，前提是把称号授予和权力变化分成两个事件。",[{"name":"后期称号","labels":["沿用","新称号"],"start":0},{"name":"后期权限","labels":["只能提名","决定任命"],"start":1},{"name":"证据","labels":["称号记录","任命记录","合看"],"start":2}]],
    [5,"history.hanjia-evidence-scale","为含嘉仓考古数字注明对象","含嘉仓遗址给出全址面积、粮窖数量和一座粮窖中炭化谷粒的重量。解释这些数据要分开整体与局部。",[{"name":"查哪组","labels":["仅160号","同期清单"],"start":0},{"name":"存量记录","min":1,"max":5,"start":2,"unit":"份","step":1}]],
    [6,"history.recover-relative-change-from-a-historical-index-and-its-base-year","读懂历史统计表的基期指数，区分指数与增长率","基期为 100 的指数表示当期水平与基期水平之比乘 100。同一序列中指数 125 表示比基期高 25%；比较两个非基期年份，应以较早年份的指数作分母，并记录统计口径。",[{"name":"比较起点","labels":["原基期 100","后来 120"],"start":1},{"name":"结束指数","min":100,"max":160,"start":135,"unit":"","step":5}]],
    [7,"history.song-navigation-compass-observation","说明指南针使用如何帮助宋元航海","宋代文献记录磁针指向，指南针用于航海，为船只判断方向提供辅助。海上航行也结合风向、海岸和天象等信息。讨论指南针外传需要用不同时期和区域的使用记录支持。",[{"name":"船首角","min":0,"max":315,"start":90,"unit":"°","step":45},{"name":"天气","labels":["晴夜","阴云"],"start":0}]],
    [8,"history.compare-historical-output-totals-and-per-capita-indicators-using-population","用同期人口核对历史统计中的总量和人均量","同一时期同一地区的总量除以该时期该地区的人口，才是相应的人均量。总量上升时，如果人口增长更快，人均量仍可能下降。",[{"name":"后期总产量","min":12,"max":48,"start":30,"unit":"份","step":1},{"name":"后期同期人口","min":4,"max":16,"start":12,"unit":"人","step":1}]],
    [9,"history.compare-industrial-starting-points-using-the-years-in-each-table-heading","从表头辨明工业起点比较的国家、年代与口径","表中每一列可能取自不同年份。分别记录国家、统计年份和指标单位，再陈述表内差异。要比较同一年或解释一个国家怎样变化，还需补相应年份的可比材料。",[{"name":"后期钢产量","min":12,"max":48,"start":30,"unit":"吨","step":1},{"name":"后期同期人口","min":4,"max":16,"start":12,"unit":"人","step":1}]],
    [10,"history.industrial-growth-and-worker-living-conditions","用产量、工时、工资与居住证据区分经济增长和生活变化","机器工厂扩大使许多产品产量上升，也重组时间、工作和城镇。在部分工厂，工时很长，妇女和儿童也从事劳动。实得工资要同物价、家庭支出和劳动时间一起看。",[{"name":"后期工资","min":12,"max":48,"start":30,"unit":"元","step":1},{"name":"后期同篮商品价格","min":4,"max":16,"start":12,"unit":"元","step":1}]],
    [11,"history.industrial-urbanization-population-and-migration-measures","用统一人口口径比较工业化中的城镇增长与乡村迁移","工业岗位和交通发展吸引一些人口进入城市。判断城市化通常要比较同一行政范围内城市人口占总人口的比例，并结合迁入、自然增长及边界改动，解释这项比例如何变化。",[{"name":"后期城镇人口","min":1,"max":12,"start":7,"unit":"人","step":1},{"name":"后期总人口","min":12,"max":32,"start":26,"unit":"人","step":1}]],
    [12,"history.interpret-jiangnan-bureau-overhead-share-with-its-denominator-and-peak","读江南机器制造总局经费中大致比例和最高比例","约40%和最高55%都以该机构对应年份全部经费为分母。访问个别年度的账册能查当年数值，比较其他企业也需取得同口径记录。",[{"name":"后期非生产费","min":1,"max":12,"start":7,"unit":"份","step":1},{"name":"后期总经费","min":12,"max":32,"start":26,"unit":"份","step":1}]],
    [13,"history.population-resource-and-sustainable-development-indicators","用人口、资源消耗与可持续发展目标分析全球共同问题","人口变化、资源分配及消费方式都会影响社会发展。2015年联合国通过2030年可持续发展议程，包含社会、经济和环境目标。评价具体进展时应区分目标与测量值，并说明地区及口径。",[{"name":"后期用水量","min":12,"max":48,"start":30,"unit":"吨","step":1},{"name":"后期同期人口","min":4,"max":16,"start":12,"unit":"人","step":1}]],
    [14,"history.postwar-us-growth-and-economic-structure","用家庭消费、工业与科技指标认识战后美国经济的新特点","二战后美国经济在一些阶段增长明显，消费、科技和服务业的发展改变产业结构。增长有阶段差异，收入、就业和公共服务并非在所有群体中同步改善。",[{"name":"后期新产业产出","min":1,"max":12,"start":7,"unit":"份","step":1},{"name":"后期总产出","min":12,"max":32,"start":26,"unit":"份","step":1}]],
    [15,"history.pressure-scale","分别读取人口总量和人均资源的长期变化","讨论现代社会的生态与人口问题，要区分人口总量、资源总量和人均数量。",[{"name":"后期资源总量","min":12,"max":48,"start":30,"unit":"份","step":1},{"name":"后期人口","min":4,"max":16,"start":12,"unit":"人","step":1}]],
    [16,"history.qing-population-growth-and-land-per-person","用人口与土地的比值理解明清人口增长的影响","明清时期人口增长，清代增长较快。人口增加可为生产提供更多劳动力，也可能在耕地增长较慢的地区提高人地压力。应先统一人口与用地统计范围，再用耕地除以人口进行比较。",[{"name":"后期耕地","min":12,"max":48,"start":30,"unit":"亩","step":1},{"name":"后期人口","min":4,"max":16,"start":12,"unit":"人","step":1}]],
    [17,"history.r847.112","第二次工业革命中的生产集中和垄断","市场份额从 30% 到 26.92%，下降。大企业可通过扩产或兼并扩大份额。判定是否有垄断组织还要查协议和控制价格、销路的证据。",[{"name":"后期企业销量","min":1,"max":12,"start":7,"unit":"份","step":1},{"name":"后期市场总销量","min":12,"max":32,"start":26,"unit":"份","step":1}]],
    [18,"history.read-current-price-and-poverty-standard-notes-on-the-1978-2012-living-standards-chart","对读1978—2012年生活水平图的现价口径与扶贫标准注记","现价金额受价格水平影响，不能直接换算购买力增长倍数。两个年份按各自标准列出的农村贫困人口可以各自报告，若求同一标准下的人数变化，则需同口径数据。",[{"name":"后期收入","min":12,"max":48,"start":30,"unit":"元","step":1},{"name":"后期每份价格","min":4,"max":16,"start":12,"unit":"元","step":1}]],
    [19,"history.song-southward-economic-center-evidence","用跨时段和多类指标判断经济重心南移","唐末以来，北方人口继续南迁，南方农业、工商业发展。南宋时，南方尤其江南在经济总量和财政供给的重要性进一步上升，传统上以此说明古代经济重心南移完成。区域比较应统一时间、指标和统计口径。",[{"name":"后期南方产出","min":1,"max":12,"start":7,"unit":"份","step":1},{"name":"后期全国产出","min":12,"max":32,"start":26,"unit":"份","step":1}]],
    [20,"history.yuan-post-relay","把元代急递铺的传递规定与实绩分开","驿站提供往来服务，急递铺之间接续传递紧急文书。材料中一昼夜四百里是规定，判断实际用时还要有交接记录。",[{"name":"交接共耗时","min":0,"max":3,"start":1,"unit":"格","step":1},{"name":"路况","labels":["畅通","中段多耗两格"],"start":0}]],
    [21,"history.r848.022","从固定丁银总额到摊丁入亩","康熙年间固定丁银总额，雍正年间进一步摊入田赋。赋税和登记人口之间的直接联系减弱，户籍中新增人数不一定全是新出生人口。",[{"name":"政策","labels":["康熙固定总额","雍正摊入田赋"],"start":0},{"name":"新增登记","min":0,"max":5,"start":2,"unit":"人","step":1}]],
    [22,"history.qianliu-lake-functions","区分钱镠疏湖和筑塘所应对的问题","五代十国时期西湖淤塞影响饮水和灌溉，钱塘江大潮也会造成灾害。钱镠安排疏浚西湖并修筑捍海塘，两项举措各有侧重。",[{"name":"观察","labels":["西湖一侧","钱塘江一侧"],"start":0},{"name":"工程层","labels":["隐藏","显示"],"start":1}]],
    [23,"history.r846.028","达·芬奇与文艺复兴绘画","意大利画家达·芬奇创作了《蒙娜丽莎》和《最后的晚餐》等作品。他重视观察人的神态、动作与情感，在宗教题材中也着力刻画人物各不相同的反应。",[{"name":"人物","labels":["左侧","右侧"],"start":0},{"name":"线索","labels":["面部","手势"],"start":0},{"name":"朝向","labels":["相对","向外"],"start":0}]],
    [24,"history.r847.031","雕版印刷与整版复制","雕版印刷把整页图文反刻在木板上，刷墨覆纸后印出正向文字。同一块版能重复印制整页，改印另一页则需另备版面。唐代已有雕版印刷品流传。北宋毕昇发明的活字印刷则能把单个字模拆开重排。",[{"name":"版式","labels":["整页雕版","活字排版"],"start":0},{"name":"请求","labels":["印原页","换字序"],"start":0},{"name":"显示","labels":["原版","目标页"],"start":0}]],
    [25,"history.r847.099","欧洲活字印刷与新思想传播","15世纪，古登堡等人在欧洲发展金属活字印刷技术。活字能拆开重排，便利书籍大量复制。印本增多、价格下降有助于扩大阅读范围，推动人文主义等思想传播。",[{"name":"版式","labels":["整页雕版","活字排版"],"start":1},{"name":"请求","labels":["印原页","换字序"],"start":0},{"name":"显示","labels":["原版","目标页"],"start":0}]],
    [26,"history.r848.036","抗日根据地的“三三制”","抗日根据地按照“三三制”原则组建民主政权，共产党员、党外进步人士和中间派各占三分之一。吸收不同抗日力量共同参与政务，有利于巩固抗日民族统一战线。",[{"name":"总席位","min":12,"max":24,"start":18,"unit":"席","step":3},{"name":"共产党员","min":1,"max":8,"start":5,"unit":"席","step":1},{"name":"党外进步人士","min":1,"max":8,"start":7,"unit":"席","step":1}]],
    [27,"history.r848.049","爱琴文明与古希腊城邦的兴起","古代希腊的早期文明出现在爱琴海地区，克里特文明和迈锡尼文明是代表。公元前8至前6世纪，众多城邦兴起，通常以一座城市或市镇为中心，连同周围农村组成国家。",[{"name":"时期","labels":["爱琴文明","城邦兴起"],"start":1},{"name":"范围","labels":["市镇中心","中心与周边"],"start":0}]],
    [28,"history.r847.115","梵高《向日葵》中的色彩和笔触","荷兰画家梵高多次描绘向日葵。他运用鲜明色彩和有方向感的笔触表现花朵的形态与生命力。同一题材有多幅作品，花朵数量、构图等细节会有差异。",[{"name":"笔触倾角","min":0,"max":75,"start":20,"unit":"°","step":5},{"name":"背景","labels":["冷色","暖色"],"start":0},{"name":"花数","min":1,"max":5,"start":4,"unit":"朵","step":1}]],
    [29,"history.r848.056","英国棉纺织业革新的市场动力","英国国内外市场扩大，棉纺织品需求增长。用原有工具生产难以及时满足订单，改进工具、提高效率变得更有吸引力。18世纪60年代以后，棉纺织业率先出现一系列机器。",[{"name":"订单","min":2,"max":24,"start":14,"unit":"份","step":1},{"name":"时段","min":1,"max":5,"start":3,"unit":"段","step":1},{"name":"工具","labels":["原有","改进"],"start":0}]],
    [30,"geography.global-bays","从世界湾区图转到同口径发展指标","世界地图能比较湾区位置，比较人口、面积或经济规模还要查边界、年份及单位一致的指标表。",[{"name":"乙区范围半径","min":2,"max":6,"start":4,"unit":"格","step":1},{"name":"资料年份","labels":["同年","异年"],"start":0},{"name":"查看","labels":["定位","人口密度"],"start":1}]],
    [31,"geography.compare-same-season-climate-landscape-photos-without-turning-them-into-temperature-readings","在同一季节的景观照片里找可见差异和待补量值","图5-6和图5-7并列北半球冬季椰树景观和冰雪景观，用两地同季照片引出气温差别。",[{"name":"乙热量","min":1,"max":8,"start":1,"unit":"档","step":1},{"name":"乙降水","min":1,"max":8,"start":3,"unit":"档","step":1},{"name":"对照","labels":["现场线索","气候记录"],"start":0}]],
    [32,"geography.high-cold-questions","从高原景观提出关于高寒影响的可检验问题","青藏地区章首照片和问题提示从高寒环境考察生产生活。",[{"name":"乙热量","min":1,"max":8,"start":2,"unit":"档","step":1},{"name":"乙降水","min":1,"max":8,"start":3,"unit":"档","step":1},{"name":"对照","labels":["现场线索","气候记录"],"start":0}]],
    [33,"geography.landscape-regional-questions","把南北景观差异转为可以查图的问题","描述不同区域时可以先比较可见的地形与植被，再提出需要用气温、降水等资料核对的问题。",[{"name":"乙热量","min":1,"max":8,"start":3,"unit":"档","step":1},{"name":"乙降水","min":1,"max":8,"start":3,"unit":"档","step":1},{"name":"对照","labels":["现场线索","气候记录"],"start":0}]],
    [34,"geography.local-variation-in-north","判断北方地区的概括能否直接用于某地","章首同时提示北方冬夏特点和区域内部差异。",[{"name":"乙热量","min":1,"max":8,"start":6,"unit":"档","step":1},{"name":"乙降水","min":1,"max":8,"start":3,"unit":"档","step":1},{"name":"对照","labels":["现场线索","气候记录"],"start":0}]],
    [35,"geography.turn-two-landscape-photos-into-a-comparison-with-a-clear-map-variable","从两张景观图提出可用地理资料比较的问题","本页由雾凇、蓝洞、极光和城市景观引出关于空间、季节和成因的问题。",[{"name":"乙热量","min":1,"max":8,"start":6,"unit":"档","step":1},{"name":"乙降水","min":1,"max":8,"start":3,"unit":"档","step":1},{"name":"对照","labels":["现场线索","气候记录"],"start":0}]],
    [36,"geography.xiang8-upper-grassland-distribution","把草地分布和水热条件对照起来","草地分布图配合土地质量说明，引导比较不同地区的生产条件。",[{"name":"乙热量","min":1,"max":8,"start":4,"unit":"档","step":1},{"name":"乙降水","min":1,"max":8,"start":3,"unit":"档","step":1},{"name":"对照","labels":["现场线索","气候记录"],"start":0}]],
    [37,"geography.xiang8-upper-habitat-climate-clues","用动物生境资料核对气候推断","气候比较活动配有象、骆驼及高原动物等照片，可结合分布地的气候特征判断。",[{"name":"乙热量","min":1,"max":8,"start":7,"unit":"档","step":1},{"name":"乙降水","min":1,"max":8,"start":3,"unit":"档","step":1},{"name":"对照","labels":["现场线索","气候记录"],"start":0}]],
    [38,"geography.gded7-upper-telescopes","按证据区分望远镜口径与观测成果","本页对照不同望远镜并列举中国天眼的观测发现。",[{"name":"口径倍数","min":1,"max":4,"start":2,"unit":"倍","step":1},{"name":"已确认记录","min":0,"max":8,"start":3,"unit":"条","step":1}]],
    [39,"geography.technology-use-evidence","用实际用途和工作记录说明重大科技设施的作用","介绍科技成果时，把设施名称、实际用途和可检验的贡献分别写清。照片能显示外观，工作记录更适合说明它完成过什么任务。",[{"name":"口径倍数","min":1,"max":4,"start":4,"unit":"倍","step":1},{"name":"已确认记录","min":0,"max":8,"start":3,"unit":"条","step":1}]],
    [40,"geography.eruption-transport-impacts","区分火山现象与报道中的交通影响","图8.4的说明文字记录火山喷发及后续航班和道路受影响情况。",[{"name":"计划班次","min":6,"max":16,"start":12,"unit":"班","step":1},{"name":"取消","min":0,"max":6,"start":3,"unit":"班","step":1},{"name":"延误","min":0,"max":6,"start":3,"unit":"班","step":1}]],
    [41,"geography.gded8-upper-impact","按受影响对象整理台风期间的交通记录","台风案例用交通班次变化说明自然灾害对社会活动的影响。",[{"name":"计划班次","min":6,"max":16,"start":12,"unit":"班","step":1},{"name":"取消","min":0,"max":6,"start":5,"unit":"班","step":1},{"name":"延误","min":0,"max":6,"start":3,"unit":"班","step":1}]],
    [42,"geography.earthquake-education-evidence","按用途整理日本防灾教育的图文事例","活动以防灾手册、教育场所和学校演习等事例展示不同形式的教育。",[{"name":"资料","labels":["现场照片","手册数量","到场登记"],"start":2},{"name":"乙校人数","min":4,"max":12,"start":8,"unit":"百人","step":1},{"name":"乙到场人数","min":1,"max":8,"start":4,"unit":"百人","step":1}]],
    [43,"geography.xiang8-upper-resource-city","按资源利用变化解释玉门的城市变迁","玉门案例联系资源价值、石油产业和城市发展变化。",[{"name":"石油产业","min":1,"max":12,"start":11,"unit":"份","step":1},{"name":"新能源","min":0,"max":12,"start":5,"unit":"份","step":1},{"name":"植被覆盖","min":0,"max":10,"start":4,"unit":"成","step":1}]],
    [44,"geography.yulin-transition-evidence","分别核实榆林能源结构变化与环境改善","资源型城市发展多种能源和改善生态是相关的两个问题，前者要看实际供能结构，后者还要查环境监测与治理成效。",[{"name":"传统能源","min":1,"max":12,"start":9,"unit":"份","step":1},{"name":"新能源","min":0,"max":12,"start":5,"unit":"份","step":1},{"name":"植被覆盖","min":0,"max":10,"start":4,"unit":"成","step":1}]],
    [45,"geography.describe-visible-forms-of-religious-buildings-without-assigning-beliefs-to-a-place","从题注定位建筑，对照照片形态时限制总体推断","印刷第77页并列带地名的教堂、清真寺、佛塔照片，原书要求观察特征。建筑实例能显示文化景观，不能替代当地居民信仰资料。",[{"name":"左样本","labels":["尖顶样本","穹顶样本","层檐样本"],"start":0},{"name":"右样本","labels":["尖顶样本","穹顶样本","层檐样本"],"start":1},{"name":"取景","labels":["全貌","屋顶","基座"],"start":0}]],
    [46,"geography.gded8-upper-fields","根据生产活动区分主要用地类型","土地利用分布图用不同图例标出耕地、林地和草地等。",[{"name":"耕地","min":0,"max":8,"start":5,"unit":"格","step":1},{"name":"林地","min":0,"max":8,"start":4,"unit":"格","step":1},{"name":"草地","min":0,"max":8,"start":4,"unit":"格","step":1},{"name":"显示","labels":["地类","生产"],"start":0}]],
    [47,"geography.landscape-match","将草地和森林景观同当地农业联系起来","记录地区农业发展特点时，将主要地形、土地利用和相应产业分列，便于比较条件与用途。",[{"name":"耕地","min":0,"max":8,"start":5,"unit":"格","step":1},{"name":"林地","min":0,"max":8,"start":3,"unit":"格","step":1},{"name":"草地","min":0,"max":8,"start":4,"unit":"格","step":1},{"name":"显示","labels":["地类","生产"],"start":1}]],
    [48,"geography.xiang8-upper-scope-farming","用农林牧渔实例说明农业的范围","农业类型示意和讨论任务要求解释农业与种植业的关系。",[{"name":"耕地","min":0,"max":8,"start":5,"unit":"格","step":1},{"name":"林地","min":0,"max":8,"start":5,"unit":"格","step":1},{"name":"草地","min":0,"max":8,"start":4,"unit":"格","step":1},{"name":"显示","labels":["地类","生产"],"start":1}]],
    [49,"geography.read-aquaculture-choices-on-two-qualitative-axes","按养殖与消费两个方向比较海水养殖观点","第80至81页的课堂讨论以消费保障和环保优先两个方向归类观点，图3.28供比较。本题用原创观点卡练习。",[{"name":"养殖单元","min":0,"max":10,"start":6,"unit":"格","step":1},{"name":"市场需求","min":0,"max":20,"start":13,"unit":"份","step":1},{"name":"环境上限","min":2,"max":10,"start":5,"unit":"格","step":1}]],
    [50,"geography.distinguish-a-historical-contribution-indicator-from-an-impact-indicator-in-a-comparative-source","把长期积累、当期影响和比较对象分栏","第121页讨论材料以历史累计、损失损害等不同维度引出地区差异。课堂题给虚构指标，比较不同统计项目的证据范围。",[{"name":"开始","min":1,"max":5,"start":1,"unit":"期","step":1},{"name":"截止","min":1,"max":5,"start":4,"unit":"期","step":1},{"name":"指标","labels":["排放","损失"],"start":0}]],
    [51,"geography.employment-eligibility-vs-outcome","区别应对老龄化的就业安排和实际就业结果","教材以日本为例介绍为有意愿的老年人提供就业机会的措施。",[{"name":"公布岗位","min":0,"max":12,"start":8,"unit":"个","step":1},{"name":"入职记录","min":0,"max":12,"start":5,"unit":"人","step":1}]],
    [52,"geography.xiang8-upper-reclaimed-shore","对照不同时期的洞庭湖岸线与圩垸","洞庭湖两幅地图与围垦、淤积材料用于追查湖区环境问题。",[{"name":"围垦规模","min":0,"max":4,"start":2,"unit":"列","step":1},{"name":"时期","labels":["旧图","新图","叠图"],"start":2},{"name":"水面","labels":["同水位","新图水位下降"],"start":0}]],
    [53,"geography.xiang8-upper-livestock-survey","设计比较不同畜牧业的调查表","活动要求对照畜产品、饲养方式和饲料来源概括地区差异。",[{"name":"调查栏","labels":["饲养方式","草料来源","奶量记录"],"start":0},{"name":"乙牧场奶量","min":1,"max":10,"start":6,"unit":"吨","step":1},{"name":"乙牧场饲料","min":4,"max":16,"start":12,"unit":"吨","step":1}]],
    [54,"geography.sanjiangyuan-wetland-pasture-conservation-and-monitoring","用水位和草地对照评价三江源保护措施","三江源部分湿地和草甸承担储水、支持栖息地等作用。保护措施可包括湿地修复、草地保护和按条件调节放牧。评价时可同步记录雨量、水位、植被和放牧强度，与可比区域及相近时段作对照。",[{"name":"雨量档","min":1,"max":5,"start":3,"unit":"档","step":1},{"name":"放牧压力","min":0,"max":5,"start":2,"unit":"档","step":1},{"name":"对照区雨量","labels":["同雨量","固定为一档"],"start":0}]],
    [55,"geography.separate-historical-northeast-migration-routes-from-movement-totals","从迁居记载区分路线线索与迁居规模","本页介绍从清朝到民国期间，部分关内居民通过山海关或水路前往东北。图6-23为纪念主题的雕像。",[{"name":"陆路","min":0,"max":10,"start":6,"unit":"人","step":1},{"name":"水路","min":0,"max":10,"start":2,"unit":"人","step":1},{"name":"记录","labels":["仅路线","人数"],"start":1}]],
    [56,"geography.gded7-upper-treaty","从多边协议找出共同保护目标","案例学习用蒙特利尔议定书介绍全球环境协作。",[{"name":"阈值","min":1,"max":6,"start":4,"unit":"级","step":1},{"name":"月份","labels":["同月","异月"],"start":0},{"name":"证据","labels":["影像","协议资料"],"start":1}]],
    [57,"geography.pep-seven-upper-ozone-image","分开判断影像显示的变化与合作成效","图6.9用颜色显示不同时期南极上空臭氧浓度显著偏低的区域。读变化和解释原因需要不同材料。",[{"name":"阈值","min":1,"max":6,"start":3,"unit":"级","step":1},{"name":"月份","labels":["同月","异月"],"start":0},{"name":"证据","labels":["影像","协议资料"],"start":0}]],
    [58,"geography.rice-and-fish","把鱼米之乡的两类物产分别对应到自然条件","长江中下游平原的水稻种植和淡水渔业可联系不同地表条件理解，水田和河湖所起的作用有所不同。",[{"name":"河湖列数","min":1,"max":5,"start":3,"unit":"列","step":1},{"name":"居民地","min":0,"max":4,"start":2,"unit":"格","step":1},{"name":"标注","labels":["地表","生产"],"start":0}]],
    [59,"geography.sichuan-scenery","比较四川城乡聚落的外观与土地用途","观察四川城乡景观时，可以从建筑分布和周围用地入手，同时留意地形条件对聚落分布的影响。",[{"name":"河湖列数","min":1,"max":5,"start":1,"unit":"列","step":1},{"name":"居民地","min":0,"max":4,"start":2,"unit":"格","step":1},{"name":"标注","labels":["地表","生产"],"start":0}]],
    [60,"geography.polar-image-question-scope","为极地章首照片与两极比较问题匹配不同证据","章首页以南极企鹅照片引出两极自然环境、考察和保护问题。",[{"name":"北极日期","labels":["六月至日","十二月至日"],"start":0},{"name":"南极对照","labels":["同月","同季节"],"start":0},{"name":"资料","labels":["光照","照片题注"],"start":0}]],
    [61,"geography.keep-broad-and-narrow-northeast-boundaries-with-their-data","把广义、狭义东北的范围说明留在统计值旁","页首区分广义与狭义东北并写明本章范围。图6-3展示三省及邻近地区，图6-4显示其全国方位。",[{"name":"邻区","min":1,"max":6,"start":3,"unit":"份","step":1},{"name":"前期","labels":["三省","三省和邻区"],"start":0},{"name":"后期","labels":["三省","三省和邻区"],"start":1}]],
    [62,"geography.fushun-mine-landscape","分清抚顺老矿区的生态恢复与工业遗产利用","矿区关闭、植被恢复和工业遗产利用反映不同阶段或用途。判断生态变化和旅游发展，需要分别查找相应证据。",[{"name":"已绿化","min":0,"max":20,"start":9,"unit":"格","step":1},{"name":"遗产参访","min":0,"max":10,"start":4,"unit":"百人次","step":1},{"name":"底图","labels":["同期","原状"],"start":0}]],
    [63,"geography.gded8-upper-mine","区分矿区植被恢复与矿物资源再利用","大冶铁矿案例展示了矿区土地和植被的变化。",[{"name":"已绿化","min":0,"max":20,"start":12,"unit":"格","step":1},{"name":"矿物再利用","min":0,"max":10,"start":4,"unit":"吨","step":1},{"name":"底图","labels":["同期","原状"],"start":0}]],
    [64,"geography.loess-orchard-benefits","分列果园的保土成效和生产收益","苹果园材料请读者从生态和农户收益两方面讨论。",[{"name":"已绿化","min":0,"max":20,"start":16,"unit":"格","step":1},{"name":"果品收入","min":0,"max":10,"start":4,"unit":"百元","step":1},{"name":"底图","labels":["同期","原状"],"start":0}]],
    [65,"geography.regional-evidence-solar-functions","分开验证光伏发电与地表植被变化","图10.29展示塔拉滩光伏发电基地，材料还介绍了光伏治沙和板下牧羊。不同变化需要不同记录，不能只看发电规模。",[{"name":"已绿化","min":0,"max":20,"start":10,"unit":"格","step":1},{"name":"光伏发电","min":0,"max":10,"start":4,"unit":"百千瓦时","step":1},{"name":"底图","labels":["同期","原状"],"start":0}]],
    [66,"geography.test-village-restoration-and-tourism-with-timed-records","用分期记录区分乡村生态修复和旅游业变化","图8.22旁的余村案例依次描述资源开采阶段、生态修复与旅游发展的转变。",[{"name":"已绿化","min":0,"max":20,"start":13,"unit":"格","step":1},{"name":"游客接待","min":0,"max":10,"start":4,"unit":"百人次","step":1},{"name":"底图","labels":["同期","原状"],"start":0}]],
    [67,"geography.xiang8-upper-mine-renewal","分别评价资源循环和矿区生态修复","再生资源产业链和绿色矿山活动引导比较两类资源保护实践。",[{"name":"已绿化","min":0,"max":20,"start":15,"unit":"格","step":1},{"name":"再生资源量","min":0,"max":10,"start":4,"unit":"吨","step":1},{"name":"底图","labels":["同期","原状"],"start":0}]],
    [68,"geography.gded7-upper-voyage","用古航海图核对沿途地点","古代地图发展史材料展示了郑和航海图的局部。",[{"name":"先向东","min":1,"max":6,"start":4,"unit":"格","step":1},{"name":"第二段","min":1,"max":3,"start":2,"unit":"格","step":1},{"name":"下一段","labels":["向北","向南"],"start":1},{"name":"单位","labels":["原单位未核","1厘米表示3千米"],"start":1}]],
    [69,"geography.gded8-upper-sail","区分古代航程单位与航行路线资料","南海航道更路经材料把航程记录与海上路线联系起来。",[{"name":"先向东","min":1,"max":6,"start":4,"unit":"格","step":1},{"name":"第二段","min":1,"max":3,"start":2,"unit":"格","step":1},{"name":"下一段","labels":["向北","向南"],"start":0},{"name":"单位","labels":["原单位未核","1厘米表示3千米"],"start":1}]],
    [70,"geography.loess-treatment","区分黄土高原治理措施和治理成效","坡地治理可以记录修成的梯田和恢复的植被。要评价效果，还应比较治理前后的植被覆盖和泥沙流失情况。",[{"name":"保土植被","min":0,"max":10,"start":6,"unit":"格","step":1},{"name":"雨量档","min":1,"max":5,"start":3,"unit":"档","step":1},{"name":"比较","labels":["治理后","原裸坡"],"start":0}]],
    [71,"geography.sichuan-forest","把森林覆盖记录同流域生态作用联系起来","地处长江上游的四川有多种林地。观察森林恢复时，可将覆盖情况和相近降雨条件下的坡面记录一起看。",[{"name":"森林覆盖","min":0,"max":10,"start":8,"unit":"格","step":1},{"name":"雨量档","min":1,"max":5,"start":3,"unit":"档","step":1},{"name":"比较","labels":["治理后","原裸坡"],"start":0}]],
    [72,"geography.energy-flow","把油气产地和跨区输送方向分别标出","资源产地和消费地可以相距较远。能源调配图需要交代供给地、运输线路与接收地。",[{"name":"可供应","min":1,"max":10,"start":8,"unit":"份","step":1},{"name":"干线运力","min":1,"max":10,"start":6,"unit":"份","step":1},{"name":"沿线最多接收","min":0,"max":4,"start":1,"unit":"份","step":1}]],
    [73,"geography.gded8-upper-supply","从东深供水示意图认出水源和受水地","东深供水工程示意以路线表示地区之间的淡水联系。",[{"name":"可供应","min":1,"max":10,"start":8,"unit":"份","step":1},{"name":"干线运力","min":1,"max":10,"start":9,"unit":"份","step":1},{"name":"沿线最多接收","min":0,"max":4,"start":1,"unit":"份","step":1}]],
    [74,"geography.pipeline-links","沿输气管线追踪能源供应的地区联系","管道可持续输送天然气等物资。读管线示意图时，沿流向区分资源供应地、沿线地区和接收地。",[{"name":"可供应","min":1,"max":10,"start":8,"unit":"份","step":1},{"name":"干线运力","min":1,"max":10,"start":9,"unit":"份","step":1},{"name":"沿线最多接收","min":0,"max":4,"start":3,"unit":"份","step":1}]],
    [75,"geography.balanced-development-questions","把发展成就、尚存挑战与未来目标分栏","研究区域发展时，既要说明已有成就，也要标明仍然存在的困难。判断未来愿景能否实现，还要看实施和成效记录。",[{"name":"拟降低","min":0,"max":60,"start":25,"unit":"%","step":1},{"name":"当期实测","min":20,"max":120,"start":80,"unit":"格","step":1},{"name":"资料","labels":["只有目标","补入监测"],"start":1}]],
    [76,"geography.climate-cooperation-caption","用事件资料说明国际气候合作并区分履行结果","页末以巴黎协定签署仪式介绍参与全球气候治理。",[{"name":"拟降低","min":0,"max":60,"start":40,"unit":"%","step":1},{"name":"当期实测","min":20,"max":120,"start":80,"unit":"格","step":1},{"name":"资料","labels":["只有目标","补入监测"],"start":1}]],
    [77,"geography.county-planning","从资源利用和环境两方面提出地方发展建议","规划绿色发展时，先看当地的资源条件，再明确希望改善什么，并选取可以连续观察的指标。",[{"name":"拟降低","min":0,"max":60,"start":35,"unit":"%","step":1},{"name":"当期实测","min":20,"max":120,"start":80,"unit":"格","step":1},{"name":"资料","labels":["只有目标","补入监测"],"start":1}]],
    [78,"geography.separate-a-cooperation-document-goal-from-the-dated-indicators-used-to-check-progress","从合作文本分出目标、基准和用于核对的进度资料","第122页以国际合作文件的目标与讨论示例为材料，既写相对基准的目标，也另外给带年份的进度相关指标。",[{"name":"拟降低","min":0,"max":60,"start":30,"unit":"%","step":1},{"name":"当期实测","min":20,"max":120,"start":80,"unit":"格","step":1},{"name":"资料","labels":["只有目标","补入监测"],"start":1}]],
    [79,"geography.separate-a-climate-boundary-from-a-claim-that-a-plant-changed-its-species","把植物分布记录同物种改变的说法分开","地图能提出气候背景，植物记录回答对象是谁、在哪儿出现。不同地区分别出现相似植物，可以支持分布不同。要判断同一种植物迁地后是否改变了表现，应追踪同一批有身份记录的植株。",[{"name":"样本关系","labels":["同批编号","异批同种","不同种"],"start":0},{"name":"乙处温度档","min":1,"max":6,"start":5,"unit":"档","step":1},{"name":"叶色","labels":["一致","不同"],"start":1}]],
    [80,"geography.r856.016","草原传统毡房为何便于转场","共 6 件，至少需要 2 趟。拆成可搬运部件与传统转场需求相适应。现代草原上的住宅形态还会随生活方式变化。",[{"name":"转场步骤","min":0,"max":5,"start":0,"unit":"步","step":1},{"name":"每趟容量","min":1,"max":4,"start":3,"unit":"件","step":1}]],
    [81,"geography.r854.006","日本温泉聚落怎样利用地热条件","地下水受热，又能沿裂隙出露，形成温泉。天然泉眼本身不能说明已经发展旅游。",[{"name":"热源","labels":["地热较强","普通地温"],"start":0},{"name":"裂隙","labels":["通到地表","中段封闭"],"start":0},{"name":"地面","labels":["自然坡地","修建浴场"],"start":0}]],
    [82,"geography.r854.007","印度服务外包中的跨境委托和交付","判断外包，核对承接团队是否属于外部企业，查清工作和费用由谁承担。",[{"name":"由谁完成","labels":["印度合作企业","同一企业内部"],"start":0},{"name":"看哪条线","labels":["委托","交付","服务费"],"start":0}]],
    [83,"geography.r854.002","从硅片生产看美国硅谷的高技术产业集聚","随图转动的北箭头始终给出北方，硅谷仍在旧金山东南。",[{"name":"图层","labels":["位置","生产","研发","矿源"],"start":0},{"name":"方向","labels":["北向上","东向上"],"start":0}]],
    [84,"geography.distinguish-straight-map-distance-and-a-canal-route","按地图比例尺区分直线距离与河道里程","图8.10使用分段图示比例尺和河湖符号，图8.11是京杭运河杭州段实景。",[{"name":"偏移","min":0,"max":4,"start":3,"unit":"格","step":1},{"name":"每格代表","labels":["2 km","5 km"],"start":0}]],
    [85,"geography.keep-a-local-clock-wrap-and-a-date-line-crossing-separate-in-a-calendar-record","把钟面跨午夜与跨国际日界线的日期变化分开核对","本页图与文字解释日界线大致位置与双向跨越时的日期处理。",[{"name":"向东移动","min":0,"max":6,"start":3,"unit":"格","step":1},{"name":"钟面","labels":["未过午夜","跨过午夜"],"start":0}]],
    [86,"geography.survey-boundary","为公共场所分布调查划定统一范围","公共设施的分布调查要明确起点、范围和记录对象。同一张图中的实查点与范围外资料须分开统计。",[{"name":"阈值","min":0,"max":30,"start":20,"unit":"分钟","step":1},{"name":"规则","labels":["不超过","少于"],"start":0}]],
    [87,"geography.match-a-map-reading-question-to-the-right-map-element","按出行问题选择图例、方向标或比例尺","图例解释颜色和线型，指向标帮助确定方位，比例尺用于换算距离。先认清要找的路线，再沿正确的线量取长度。",[{"name":"要查","labels":["方位","符号含义","直线距离"],"start":1},{"name":"调用","labels":["方向","图例","比例尺"],"start":0}]],
    [88,"geography.pep-seven-upper-map-tools","把方向图例比例尺分别用到合适的问题","图2.1和图2.2旁列出地图的三种语言。用地图介绍一处景物时，先辨符号，再确定方位与距离。",[{"name":"要查","labels":["方位","符号含义","直线距离"],"start":1},{"name":"调用","labels":["方向","图例","比例尺"],"start":0}]],
    [89,"geography.gded8-upper-maritime","联系海陆位置说明水汽来源与对外联系","探究活动从海洋水汽和交通联系分析海陆兼备的条件。",[{"name":"风从哪里来","labels":["北","东北","东","东南","南","西南","西","西北"],"start":3},{"name":"海洋一侧","labels":["东","西"],"start":0}]],
    [90,"geography.gded8-upper-monsoon","根据夏季风箭头判别水汽来向","冬夏季风示意图分别标出了不同风向和气流来源。",[{"name":"风从哪里来","labels":["北","东北","东","东南","南","西南","西","西北"],"start":3},{"name":"海洋一侧","labels":["东","西"],"start":0}]],
    [91,"geography.monsoon-seasonal-rain","用夏季风和水汽解释降水季节性","从海洋吹向陆地的气流可带入水汽。我国东部季风区许多地方的降水在暖季较集中。",[{"name":"风从哪里来","labels":["北","东北","东","东南","南","西南","西","西北"],"start":3},{"name":"海洋一侧","labels":["东","西"],"start":0}]],
    [92,"geography.xiang8-upper-seasonal-wind-origin","从风向箭头追溯冬夏季风的来源","季风示意图用不同箭头表现冬季和夏季的来流方向以及海陆位置。",[{"name":"风从哪里来","labels":["北","东北","东","东南","南","西南","西","西北"],"start":3},{"name":"海洋一侧","labels":["东","西"],"start":0}]],
    [93,"geography.r845.016","京沪、京广和陇海铁路怎样连接城市","京沪铁路连北京和上海，京广铁路连北京和广州，陇海铁路连江苏连云港和甘肃兰州。陇海铁路向西依次经过徐州、郑州等枢纽，分别与京沪、京广铁路交会。",[{"name":"线路甲","labels":["京沪","京广","陇海"],"start":0},{"name":"线路乙","labels":["京沪","京广","陇海"],"start":2}]],
    [94,"geography.r848.029","黄河为什么要调水调沙","黄河来水多的时段和来沙多的时段不一定一致。小浪底等水库可以配合调度，在选定时段集中下泄水流，增强输沙能力，帮助冲刷下游河槽中的部分淤沙。了解成效要比较河床高度和水沙进出量。",[{"name":"来沙","min":1,"max":16,"start":12,"unit":"格","step":1},{"name":"河槽暂存","min":0,"max":16,"start":5,"unit":"格","step":1},{"name":"时段","labels":["当前","下一段"],"start":0}]],
    [95,"geography.r848.030","长江中下游的蓄滞洪区有什么作用","洪峰经过时，堤防可阻挡洪水进入保护区，指定的蓄滞洪区则可按防洪调度暂时容纳部分洪水。洞庭湖区一些堤垸承担这类任务。这样能减轻干流和下游的防洪压力，区内土地利用也要考虑可能受淹的情况。",[{"name":"来水","min":1,"max":16,"start":12,"unit":"格","step":1},{"name":"分蓄","min":0,"max":16,"start":5,"unit":"格","step":1},{"name":"时段","labels":["当前","下一段"],"start":0}]],
    [96,"civics.r848.012","让新同学平等参与","先询问本人。平等参与要看意见有没有被听到、能否承担合适的任务。分配的时间只是一个观察角度。",[{"name":"新同学的想法","labels":["还没询问","愿意讲解","更想演示"],"start":0},{"name":"给新同学的讲解时间","min":0,"max":6,"start":2,"unit":" 分钟","step":1},{"name":"安排","labels":["只排讲解","先结对试讲","安排演示"],"start":0}]],
    [97,"civics.people-first-needs","从使用者实际困难判断服务能否利民","理解利民思想可以从具体服务入手，先问谁有何困难，再看措施能否改善他们的生活。",[{"name":"路径衔接高度","min":0,"max":5,"start":2,"unit":"格","step":1},{"name":"小车进度","min":0,"max":100,"start":80,"unit":"%","step":2},{"name":"字牌","labels":["小字","大字"],"start":0},{"name":"使用者","labels":["推车人","需要大字的读者"],"start":0}]],
    [98,"civics.r848.047","高质量发展为什么不能只看增速","高质量发展是全面建设社会主义现代化国家的首要任务。判断发展质量，要联系创新能力、资源利用、环境状况和群众生活等方面。经济增速能反映变化快慢，单靠它无法判断发展质量。",[{"name":"乙增速","min":0,"max":10,"start":8,"unit":"%","step":1},{"name":"乙单位消耗","min":1,"max":12,"start":11,"unit":"格","step":1},{"name":"乙服务","min":10,"max":100,"start":45,"unit":"户","step":5}]],
    [99,"civics.r845.035","楼梯上要看清脚下的路","上下楼梯时要看清台阶，慢慢走，不推不挤。抱的东西太多，看不见脚下，就请大人帮忙。",[{"name":"遮挡","min":0,"max":4,"start":3,"unit":"格","step":1},{"name":"视角","labels":["从旁边看","眼前台阶"],"start":0}]],
    [100,"civics.r845.023","友善是给别人一个暖心的回应","友善是社会主义核心价值观里的一个词。别人说错话、遇到难为情的事，可以等一等，轻声鼓励，让他愿意再试一次。",[{"name":"对方意愿","labels":["未核对","同意","暂不需要"],"start":0},{"name":"帮助","labels":["主动代办","想再试一次吗"],"start":0},{"name":"交接","labels":["等同伴自己说","替他全部完成"],"start":0}]],
    [101,"civics.r845.058","用“还没学会”说清困难","有些事已经会做，有些还在学。说清卡在哪一步，可以请别人示范，也可以分步练习。一次没做好，不能说明自己什么都不行。",[{"name":"对方意愿","labels":["未核对","同意","暂不需要"],"start":0},{"name":"帮助","labels":["主动代办","需要示范一遍吗"],"start":0},{"name":"交接","labels":["留一步自己试","替他全部完成"],"start":0}]],
    [102,"civics.r848.003","看见伙伴的长处，学会他的办法","想向小伙伴学习，可以看看他是怎样做的，找出自己也能试一试的好办法。",[{"name":"对方意愿","labels":["未核对","同意","暂不需要"],"start":0},{"name":"帮助","labels":["主动代办","能示范一下吗"],"start":0},{"name":"交接","labels":["自己练一遍","替他全部完成"],"start":0}]],
    [103,"civics.r848.034","尊重生命也要尊重个体差异","生命的价值不能用成绩、职业、身体条件排出高低。关怀他人时，要把每个人当作能够表达意愿、有自身需要的个体，提供适当帮助，维护对方的尊严。",[{"name":"对方意愿","labels":["未核对","同意","暂不需要"],"start":0},{"name":"帮助","labels":["主动代办","要我帮一小步吗"],"start":0},{"name":"交接","labels":["留给他自己选","替他全部完成"],"start":0}]],
    [104,"civics.r847.005","认识身边的纸，爱惜每一张纸","纸可以用来书写、印刷，也能做纸盒、标签。完整干净的纸张可以两面用，合适的旧纸盒还能收纳物品。先看看它能做什么，再决定要不要拿新的。",[{"name":"要用","min":1,"max":12,"start":9,"unit":"面","step":1},{"name":"可用旧纸","min":0,"max":6,"start":3,"unit":"张","step":1},{"name":"用新纸","labels":["单面","双面"],"start":0}]],
    [105,"civics.r845.050","都江堰里的古代水利智慧","战国时期，李冰主持修建都江堰。人们借助地势和岷江水流，让河水分流、排沙，再把适量的水引入成都平原灌溉农田。顺应自然条件解决生产难题，体现了古代中国的科技智慧。",[{"name":"引向灌区","min":1,"max":9,"start":5,"unit":"份","step":1},{"name":"查看","labels":["分流","排沙","灌溉"],"start":0}]],
    [106,"civics.r845.053","按需取餐，减少食物浪费","粮食从农田来到餐桌要经过种植、收获、加工和烹调。取餐前想想自己的食量，能添饭时先取适量，吃完还需要再添。这样既能吃好，也能珍惜劳动成果。",[{"name":"每次取","min":1,"max":5,"start":3,"unit":"份","step":1},{"name":"每次剩","min":0,"max":5,"start":1,"unit":"份","step":1},{"name":"下次先取","min":1,"max":5,"start":3,"unit":"份","step":1}]],
    [107,"civics.r848.015","可重复使用的包装要怎样用","减少一次性包装，可以少领不需要的袋子，也可以把耐用的包装多用几次。判断有没有减少一次性用品，要看实际替代了多少次。",[{"name":"购物","min":1,"max":12,"start":8,"unit":"次","step":1},{"name":"带了袋子","min":0,"max":12,"start":6,"unit":"次","step":1},{"name":"其中又领","min":0,"max":12,"start":2,"unit":"次","step":1}]],
    [108,"civics.r848.014","未成年人模式能帮我们管理什么","未成年人模式可以在使用时段、时长、功能和内容等方面提供适合不同年龄的服务。家长还可借助管理功能设置使用时间、权限和消费限制。",[{"name":"当前时间","min":15,"max":21,"start":18,"unit":"时","step":1},{"name":"今天已用","min":0,"max":60,"start":35,"unit":"分钟","step":5},{"name":"内容","labels":["已允许","超出范围"],"start":0}]],
    [109,"civics.r845.009","家庭决定要听取谁的意见","同一个决定对家里每个人的影响可能不同。商量前先了解各自的需要和困难，再比较可行的安排，孩子也可以提出理由并承担力所能及的任务。",[{"name":"开场","labels":["直接做主","先问清楚"],"start":1},{"name":"对方答复","labels":["愿意","有别的想法","暂不想谈"],"start":0},{"name":"继续","labels":["提出建议","听对方说"],"start":0}]],
    [110,"civics.r845.046","怎样称呼同学才算尊重","同学之间可以商量喜欢的称呼。别人表示某个外号让自己不舒服，就应停止使用，改用对方接受的称呼。即使很多人觉得好玩，也要尊重当事人的感受。",[{"name":"开场","labels":["直接做主","先问清楚"],"start":1},{"name":"对方答复","labels":["愿意","有别的想法","暂不想谈"],"start":0},{"name":"继续","labels":["提出建议","听对方说"],"start":0}]],
    [111,"civics.r845.059","从别人的处境理解感受","同一件事带给不同人的感受可能不同。先了解对方经历了什么，再问他的想法，能减少把自己的感受当成别人感受的误会。",[{"name":"开场","labels":["直接做主","先问清楚"],"start":1},{"name":"对方答复","labels":["愿意","有别的想法","暂不想谈"],"start":0},{"name":"继续","labels":["提出建议","听对方说"],"start":0}]],
    [112,"civics.r846.003","谦逊和小看自己有什么不同","谦逊的人知道自己有哪些长处，也愿意听建议、向别人学习。做得好，可以高兴地接受表扬，也可以真心请教别人。",[{"name":"开场","labels":["直接做主","先问清楚"],"start":1},{"name":"对方答复","labels":["愿意","有别的想法","暂不想谈"],"start":0},{"name":"继续","labels":["提出建议","听对方说"],"start":0}]],
    [113,"civics.r846.014","处理孩子的事情要听孩子的意见","处理涉及未成年人的事项，要听取他们的意见，考虑年龄、需要和身心特点，作出最有利于他们的安排。听取意见，也要认真评估和说明哪些意见能采纳。",[{"name":"开场","labels":["直接做主","先问清楚"],"start":1},{"name":"对方答复","labels":["愿意","有别的想法","暂不想谈"],"start":0},{"name":"继续","labels":["提出建议","听对方说"],"start":0}]],
    [114,"civics.r848.032","友谊变化后怎样保持交往边界","友谊可能随着兴趣、时间和经历而变化。朋友有选择其他伙伴和独处的空间。可以主动说明自己的感受、约定相处时间，也要尊重对方拒绝邀约的意愿。",[{"name":"开场","labels":["直接做主","先问清楚"],"start":1},{"name":"对方答复","labels":["愿意","有别的想法","暂不想谈"],"start":0},{"name":"继续","labels":["提出建议","听对方说"],"start":0}]],
    [115,"civics.r848.006","人民币和元、角、分","我国的法定货币是人民币。说一张纸币值多少钱，可以用“元”；买东西时还会用到“角”和“分”。人民币有纸币，也有硬币。",[{"name":"元","min":0,"max":4,"start":1,"unit":"元","step":1},{"name":"角","min":0,"max":10,"start":6,"unit":"角","step":1},{"name":"分","min":0,"max":10,"start":8,"unit":"分","step":1}]],
    [116,"civics.r845.049","从窗花认识中国剪纸","剪纸是我国的传统民间艺术。人们用剪、刻等方法在纸上做出图案，过年时常把窗花贴在窗上。剪纸技艺和相关习俗是中华文化遗产的一部分，各地的图案和手法可以不同。",[{"name":"纸样","labels":["菱花","圆瓣"],"start":0},{"name":"重复","min":3,"max":10,"start":6,"unit":"次","step":1},{"name":"观察","labels":["彩纸","贴窗透光"],"start":0}]]
  ];
  for(const [i,id,title,note,controls] of lessons){
    const [key,init]=selectors[i],names=j=>controls[j].labels,
      picks=(j,v,y=179,x=6,w=348)=>tabs(j,v,names(j),y,x,w),
      slide=(j,v,y=179,x=26,w=308)=>rail(j,v,controls[j].min,controls[j].max,y,x,w),
      next=(j,v,x,y,w=132)=>press(j,(v+1)%names(j).length,-1,x,y,names(j)[v]+' ›',w);
    const [prompt,scene]=init(i,controls,names,picks,slide,next);
    lab(id,title,i===81?'onsen-section':'world-885-'+key+'-'+id,'课堂示意。'+prompt,controls,'核对观察依据',values=>{
      const [art,caption,proof='']=scene(...values.map(v=>f(v,7)));
      return [art,caption,proof+note];
    });
  }
  return labs;
})();
