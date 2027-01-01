// Original classroom scenes. No personal data collection or external requests.
const remaining885Labs=(()=>{
  const {labs,lab,range:R,choose:C,ink,jade,teal,mint,blue,sky,ochre,gold,orange,ivory,paper,
    rect:b,dot:d,line:l,path:p,txt:t,place:at,repeat:r,tap,drag,grip,tree,person}=projectLabKit('remaining885');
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
    '<defs><clipPath id="r885-'+id+'"><circle cx="0" cy="0" r="'+radius+'"/></clipPath></defs><g clip-path="url(#r885-'+id+')">'+art+'</g>'+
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


  // Every number manipulated below is a classroom example, not measured
  // survey data or a forecast. Historical dates, where present, stay fixed.
  const cycle=(j,n,x,y,s,w=126)=>press(j,(n+1)%s.length,-1,x,y,s[n]+' ›',w);
  const L=s=>split(s,'、');
  const bench=(x,y,n)=>r(6,j=>at(x+(j%3)*36,y+Math.floor(j/3)*41,fade(j<n?1:.23,av(0,0,j%5,0,.55,j<n))));
  const panel=(x,y,w,s,c=paper)=>b(x-w/2,y-12,w,24,c,6)+T(x,y+5,s,w-6);
  const nature=()=>field(sky)+d(316,33,19,gold)+p('M0 81Q82 36 170 87T360 62V149H0Z','#bdd79a')+r(4,j=>tree(19+106*j,95,.71));
  const series=(a,z,h,unit='项')=>[a,z,h].map((v,j)=>T(62+118*j,141,v+unit,102)).join('');
  const rails=(a,z,h,opts)=>[a,z,h].map((v,j)=>rail(j,v,opts[j][0],opts[j][1],179,24+118*j,77)).join('');
  const equal=(n,k)=>n===k?'一致':n>k?'较少':'较多';


  // Information technology. A sandbox with no external links or accounts.
  const windowBox=(x,y,w,h,title,art)=>at(x,y,box(0,0,w,h)+b(0,0,w,24,deep,6)+r(3,j=>d(9+8*j,12,2.4,[coral,gold,mint][j]))+T(w/2+13,17,title,w-37,paper,13)+art);
  const missing=(x,y)=>b(x-27,y-21,54,42,blush,4,rose)+l(x-18,y-14,x+18,y+14,rose,2)+l(x+18,y-14,x-18,y+14,rose,2);
  const preview=(key,on)=>on?icon(key,77,61,.96):missing(77,61);
  spec('publish',[1,4,12,14],i=>{
    const [name,key,types,rights,details,limits,tip]=split(({
      1:'小组共享|书|个人文件、分享给同组|未授权、同组可读|附阅读任务、未说明用途|打不开文件、缺少查看权限、能打开文件、看到文件仍不知道读哪里|本例只需要小组成员查看，附上要读的页和问题',
      4:'素材选择|画|仅有文字、提供图片|只许浏览、许课堂展示|来源明确、出处缺失|没有所需图片、尚未获准展示、可按说明在课堂展示、需要补查来源|课堂展示许可不能自动扩展到剪辑或公开发布',
      12:'网页预览|画|漏传图片、图片在原位|仅本人可读、读者可读|路径正确、地址失配|图像文件缺失、读者没有读取权限、图文均能呈现、路径失配导致图片缺失|正文能读只说明页面本身可用，应分别核实配图路径与权限',
      14:'资料迁移|表|仅可预览、提供导出|迁移未确认、允许迁移|保留字段说明、缺字段说明|未取得可用副本、须核对迁移条件、具备复原核验条件、字段对应关系待核|能够导出后还要在替代工具对照字段和值，抽查原记录'
    })[i]),a=L(types),q=L(rights),z=L(details),m=L(limits);
    const receiver=i===1?'伙伴视角':i===14?'替代工具':i===4?'课堂展示':'读者预览';
    return [name+'。点原件切换供给条件，点右侧切换权限，点底部核对附加信息。所有记录均为离线模拟。',
      [C('材料',a,1),C('使用范围',q),C('附加条件',z)],(n,k,h)=>{
        const ok=n&&k&&(!h||i===1||i===4),why=!n?0:!k?1:h?3:2;
        return [field()+tap(0,1-n,windowBox(8,9,153,119,'提供端',preview(n?key:'文',true)+T(76,107,a[n],145)))+
          tap(1,1-k,windowBox(199,9,153,119,receiver,preview(key,ok)+T(76,107,q[k],145)))+
          arrow(162,64,196,64,ok?pine:rose)+r(3,j=>d(167+j*11,87,4,[n,k,!h][j]?teal:coral))+
          tag(180,147,h?'附加项待查':'附加项已核',165,h?blush:mint)+tabs(2,h,z),
          a[n]+'，'+q[k]+'，'+z[h]+'。'+m[why]+'。'+tip+'。'];
      }];
  });
  spec('trial',[2,3,8,15,16],i=>{
    const [name,labels,units,lesson,disturb]=split(({
      2:'分开评价|读者赞同、任务成功、分工已核|票、人、项|读者投票说明偏好，使用结果反映易用性，合作者分工要用交接记录核查|高票并不自动说明分工已核齐',
      3:'方法迁移|观看次数、照例完成、独立完成|次、题、题|两组各六道同难度任务。迁移应采用未练习的任务，保持条件可比|观看次数不能代替独立完成数',
      8:'创新验证|现场展示、原法成功、新法成功|次、次、次|两种方法分别在同样六个样例上复测，还需核对首次提出、适用条件和长期记录|传播或展示次数不能证明首创',
      15:'版本复测|旧版通过、新版通过、原功能保留|人、人、项|同一组六人完成相同任务，另测六个旧功能。应围绕用户遇到的困难修改，再做复测|改版后还要检查原有功能',
      16:'智能工具|演示通过、新环境通过、人工复核|例、例、例|每组各有六个样例。迁移到新条件须复测失败类型，交由人复核|演示时的成功率不能直接推广到新环境'
    })[i]),a=L(labels),u=L(units);
    return [name+'。在模拟记录中点格子或拖动各行圆点，比较三个观察指标。每行最多六格，各行独立记录。',
      a.map((s,j)=>R(s,0,6,[5,4,2][j],u[j])),(n,k,h)=>{
        const values=[n,k,h],delta=i===16?k-n:i===15?k-n:h-k;
        return [field(ivory)+r(3,j=>at(0,31+53*j,T(51,5,a[j],95)+r(6,k=>tap(j,k===values[j]-1?k:k+1,b(102+k*35,-21,32,32,k<values[j]?[teal,lake,plum][j]:paper,6)+
          (k<values[j]?p('M'+(110+k*35)+' -5l6 6l10 -13','none',paper,2):d(118+k*35,-5,3,steel))))+
          rail(j,values[j],0,6,18,104,205)+T(334,4,values[j]+u[j],42)))+
          tag(180,181,i===2?'分工未核 '+(6-h)+' 项':(i===16?'跨环境':i===15?'新版比旧版':i===8?'新法比原法':'独立比照例')+' '+(delta>0?'+':'')+delta+u[1],260),
          a.map((s,j)=>s+' '+values[j]+u[j]).join('，')+'。'+lesson+'。'+disturb+'。'];
      }];
  });
  spec('workflow',[5,6,7,9,10,11],i=>{
    const [name,keys,stages,proofs,failures,limit]=split(({
      5:'探究证据集|画册表|保存原件、摘录归档、同伴复查|原始照片、记录来源与条件、核对推论出处|找不到原始证据、摘录不能准确追溯、缺少他人复查记录|保留自己的判断与观察原件之间的区别',
      6:'自主维护条件|令器表|权限、维护工具、更新验证|授权范围、可用的工具、测试记录|没有操作依据、不具备自修条件、不能断言更新成功|掌握工具还要遵守授权并完成复测',
      7:'系统恢复演练|屏人表|状态记录、人员处置、恢复验收|状态可查看、人员能诊断修正、复核原有功能|无法判断运行状态、无人执行必要维护、恢复结果仍待验收|不以产地或标志判断能否自主维护',
      9:'研究交接|图器众|研究、试制、试用|方法条件、接入实际流程、现场失败记录|有效范围不清、未证明可投入试用、实际表现尚待调查|个体可以兼任不同角色，仍须保留各环节的证据',
      10:'自动化分工|人机友|协商需求、自动排版、人工核验|双方约定、自动产生页面、核对异常|交付要求未确认、该步需另行完成、输出不等于交付合格|工具只承接排版，沟通、异常处置及核验仍需负责人',
      11:'替换组件|机册令|接通、文档、迁移|一次连接结果、接口约定可查、迁移许可已核|连通情况未知、无法对照兼容条件、许可范围仍待查|当次接通不能代替持续可维护性验证'
    })[i]),a=L(stages),z=L(proofs),w=L(failures),m=['齐全',...a.map(v=>'缺'+v)];
    return [name+'。点击环节模拟缺少对应资料，拖动检查位置追踪到当前步骤。本例按顺序核对。',
      [C('记录',m,2),R('查到第',1,3,3,'步')],(n,k)=>{
        const ok=!n||n>k,last=ok?k:n-1;
        return [field()+r(3,j=>{
          const x=62+j*118,gone=n===j+1;
          return (j?arrow(x-84,73,x-36,73,j<=last?pine:steel):'')+tap(0,gone?0:j+1,tag(x,23,a[j],106,j===k-1?gold:paper)+
            d(x,73,32,gone?blush:j<last?mint:paper,steel)+icon(gone?'缺':keys[j],x,73,.77)+T(x,127,gone?'待补':z[j],111));
        })+l(62,146,298,146,steel,3)+l(62,146,62+118*(k-1),146,teal,5)+knob(1,62+118*(k-1),146,118)+
          tag(180,182,ok?'当前资料已核':'第 '+n+' 步待补',192,ok?mint:blush),
        '检查至'+a[k-1]+'。'+(ok?'该段记录齐全。':w[n-1]+'。')+limit+'。'];
      }];
  });
  spec('scan',[13],()=>{
    const m=['可读取','未读取'],q=['已核对一致','来源不明','地址不符'];
    const mark=(x,y)=>b(x,y,28,28,deep,0)+b(x+4,y+4,20,20,paper,0)+b(x+8,y+8,12,12,deep,0);
    return ['二维码示意图不含链接。点扫描框切换读出报告，点核对结果，拖横线模拟扫描。读取状态与来源核对分别设置。',
      [R('扫描',0,100,100,'%'),C('读出报告',m),C('来源核对',q,1)],(n,k,h)=>{
        const ready=n===100&&!k;
        return [field()+tap(1,1-k,box(12,9,150,150)+r(17,j=>r(17,g=>(j*7+g*23+j*g)%9<4?b(19+j*8,16+g*8,8,8,deep,0):'')))+
          tap(1,1-k,mark(19,16)+mark(126,16)+mark(19,123))+drag(0,l(9,16+n*1.35,164,16+n*1.35,coral,4),1.35,true)+
          windowBox(177,10,174,148,'核对发布方入口',tap(2,(h+1)%3,icon(ready?h?'问':'证':'屏',87,62,1))+T(87,117,ready?q[h]:n<100?'扫描中':'尚未读取',160))+
          rail(0,n,0,100,180,23,136)+cycle(2,h,267,180,q,166),
          '扫描 '+n+'%。'+(ready?'已得到地址。'+q[h]+'，'+(h?'暂不访问，向发布单位核对。':'来源核对与读取是两步，仍要判断内容。'):'尚无可用的读出结果。')+
          '教材说明小块破损后仍有可能读出，不能由图形完整程度判断来源。'];
      }];
  });



  // Tissue and cell diagrams show relative locations only.
  const cellArt=(x,y,j)=>at(x,y,
    oval(0,0,43,52,j?mint:'#eadaf6',j?pine:plum,2)+
    r(35,m=>d(31*cos(m*19)*sin(m*9),42*sin(m*29),m%3?.9:1.4,j?'#6ab294':'#b292c9'))+
    oval(0,0,13,16,j?teal:plum,deep,1.2)+d(3,3,4,j?mint:lilac)+
    r(6,m=>d(7*cos(m*65),11*sin(m*65),1.1,ivory))+
    p('M-29 -29Q-5 -58 22 -34','none',paper,3));
  spec('membrane',[167],()=>{
    const modes=['甲细胞','乙细胞'],zoom=['局部观察','加大倍率'];
    return ['口腔上皮细胞模式图。点细胞指定研究对象，沿中线拖动取样点。比较图框、细胞边界与核边界，点圆镜放大。',
      [R('取样位置',0,200,58,'格'),C('判断对象',modes),C('放大镜',zoom)],(n,k,h)=>{
        const x=12+n,centers=[59,173],delta=Math.abs(x-centers[k]);
        const loc=delta===43?'细胞边界':delta>43?'细胞外':delta===13?'核边界':delta<13?'核内':'细胞质';
        const pair=()=>r(2,j=>tap(1,j,cellArt(centers[j],85,j)));
        return [field(sky)+box(6,5,214,148)+pair()+r(2,j=>tap(1,j,tag(centers[j],21,j?'乙':'甲',52,j===k?gold:sky)))+
          l(10,85,216,85,deep,1,'3 4')+drag(0,l(x,37,x,136,rose,1.3)+d(x,85,6,gold,rose,2)+d(x,85,19,'transparent'),1)+
          tap(2,1-h,lens('epithelial',289,73,54,at(0,0,cellArt(59-x,0,0)+cellArt(173-x,0,1),h?3.3:1.7)+d(0,0,5,'none',rose,2),paper))+
          T(289,152,loc,125)+rail(0,n,0,200,178,14,195)+cycle(1,k,286,179,modes,115),
          '以'+modes[k]+'为准，取样点在'+loc+'。'+(Math.abs(x-centers[1-k])<43?'点落入另一细胞，仍不在选中细胞内。':'沿膜围成的范围判断，不能只看图框。')+'圆镜显示 '+(h?3.3:1.7)+' 倍图样。'];
      }];
  });
  const leafArt=(x,y,z=1,a=0,on=true)=>at(x,y,p('M0 0Q-42 -25 -16 -69Q23 -59 0 0',on?leaf:sand,on?pine:soil,2)+
    p('M0 0L-15 -59M-5 -21L-20 -29M-7 -28L0 -44M-10 -41L-22 -49','none',on?pine:soil,1.3),z,a);
  const plantFrame=()=>l(104,52,104,131,grass,12)+leafArt(105,74,.75,75)+leafArt(102,99,.87,-46)+
    b(6,130,191,32,sand,3)+r(7,j=>p('M104 124Q'+(75+12*j)+' 132 '+(60+j*14)+' 158','none',soil,2));
  const ring=(x,y,n)=>at(x,y,d(0,0,58,leaf,pine,2)+d(0,0,51,sand,soil)+d(0,0,33,ivory,soil)+r(10,j=>at(0,0,
    tap(0,1,oval(0,-48,7,4,n?rose:coral))+tap(0,0,d(0,-37,6,n?sky:lake,deep)),1,j*36)));
  spec('transport',[168,172],i=>{
    const a=L('导管、筛管'),q=i===168?L('横切定位、纵向追踪'):L('运向叶片、运向地下');
    return ['点环带或茎内通道选择结构，沿输导路径拖动标记。示意双子叶植物茎的一部分。'+(i===168?'对照横切面与纵向位置。':'筛管以成熟叶向需要有机物的部位运输为例。'),
      [C('输导结构',a),R('沿途位置',0,100,40,'%'),C('对照图',q)],(n,k,h)=>{
        const leafTarget=i===172&&!h;
        const water=[[76,152],[97,131],[97,85],[97,66],[133,42]],food=[[65,66],[112,91],...(leafTarget?[[112,66],[140,45]]:[[112,134],[144,154]])];
        const route=n?food:water,c=n?rose:lake,pos=sample(route,k);
        return [field()+plantFrame()+leafArt(104,54,.48,10)+r(2,j=>tap(0,j,l(97+15*j,54,97+15*j,128,j?coral:sea,10)))+
          trail(route,k,c,3)+drag(1,d(...pos,7,gold,c,2)+d(...pos,15,'transparent'),n&&!leafTarget?.86:-.86,true)+
          tap(2,1-h,tag(104,18,i===168?a[n]:n?leafTarget?'到生长区':'到地下部':h?'根到叶 · 对照地下部':'根到叶 · 对照生长区',137))+
          (i===168&&!h?ring(275,73,n):r(2,j=>tap(0,j,at(240+61*j,75,box(-23,-58,46,116,j===n?j?blush:sky:paper)+
            l(-13,-47,-13,47,j?rose:teal,3)+l(13,-47,13,47,j?rose:teal,3)+(j?r(4,m=>l(-13,-39+26*m,13,-39+26*m,coral,3,'3 3')):'')+
            arrow(0,j&&!leafTarget?-35:35,0,j&&!leafTarget?35:-35,j?rose:lake)))))+
          T(273,151,n?'韧皮部 · 有机物':'木质部 · 水和无机盐',163)+rail(1,k,0,100,180,22,156)+tabs(0,n,a,179,194,160),
          a[n]+'，示意路径 '+k+'%。'+(n?'韧皮部中的筛管运输有机物。这里从成熟叶送往'+(leafTarget?'上方生长部位':'地下部位')+'，实际方向要看来源和需求。':'木质部中的导管主要将水和无机盐由根部送往地上部分。')+
          (i===168?'可用横切面查所在环带，纵向图查输导任务。':'切换目标时，导管仍以根向叶输送为例。')];
      }];
  });
  spec('fibres',[169],()=>{
    const mode=L('外观、纤维示意');
    return ['香蒲茎叶示意。拖动叶梢，打开内部视图观察同向延伸的纤维。弯曲幅度是绘图参数，不是实测强度。',
      [R('偏转',0,90,42,'格'),C('观察层',mode,1)],(n,k)=>{
        const stroke=(j,w,c)=>p('M'+(74+j)+' 158Q'+(78+j)+' 60 '+(78+j+n)+' 20','none',c,w);
        return [field()+r(2,j=>leafArt(65+j*24,152,1.32,j?37:-14))+stroke(0,24,grass)+
          (k?r(5,j=>stroke(-8+4*j,2,gold)):stroke(0,2,leaf))+drag(0,d(78+n,22,10,gold,deep,2)+d(78+n,22,24,'transparent'),1)+
          tap(1,1-k,lens('fiber',271,75,60,k?r(11,j=>at(-61+12*j,0,p('M-5 79L-3 -44L2 -91L5 42L3 89Z',j%2?leaf:sand,pine,1.4),1,n/6)):b(-68,-68,136,136,leaf)))+
          T(273,154,k?'机械组织提供支持':'仅凭颜色不能判断',158)+rail(0,n,0,90,178,23,169)+cycle(1,k,279,178,mode,139),
          '偏转 '+n+' 格。'+(k?'机械组织中的长纤维有助于增强支持和抗拉能力，解释茎叶的韧性。':'外观只能观察到弯曲，要解释材料特点还须结合组织结构。')];
      }];
  });
  spec('cutway',[170],()=>{
    const a=['横看','纵看'];
    return ['百合花茎局部的管状结构示意。点一条管或对应圆环追踪同一结构，拖动截面检查不同位置。只画出选取的三条。',
      [C('标记管',['甲','乙','丙'],1),R('切面高度',0,100,62,'%'),C('观察方式',a)],(n,k,h)=>{
        const y=132-k*.97,jobs=['甲','乙','丙'];
        return [field(ivory)+b(12,27,153,118,mint,6)+r(3,j=>tap(0,j,at(44+45*j,88,b(-13,-59,26,113,j===n?teal:steel,2)+b(-9,-59,6,113,j===n?leaf:sky,1)+
          oval(0,-57,13,6,j===n?gold:paper,deep,2)+oval(0,53,13,6,j===n?gold:paper,deep,2)+T(0,-70,jobs[j],45))))+
          drag(1,p('M9 '+y+'l12 -8H171l-12 17H7Z','#ed88668f',rose,2),-.97,true)+
          tap(2,1-h,d(267,81,69,mint,pine,2))+
          r(3,j=>tap(0,j,h?b(213+42*j,49,22,62,n===j?gold:sky,5,pine,3):d(226+41*j,81,13,j===n?gold:paper,pine,5)))+
          T(268,141,jobs[n]+'管 · '+(h?'长条':'圆环'),118)+rail(1,k,0,100,180,22,145)+tabs(2,h,a,180,182,165),
          '截面高度 '+k+'%。视图中'+jobs[n]+'管呈'+(h?'纵向延伸的长条':'横断面上的圆环')+'。同一管状结构的两种视图可以互相核对，改变切面高度并没有增加管数。'];
      }];
  });
  spec('tuber',[171],()=>{
    const a=L('叶片、输导、块茎');
    return ['马铃薯示意。点器官观察功能，改变完整叶片数量，追踪从制造到贮藏的路径。虚线仅示方向，不换算产量。',
      [C('观察位置',a),R('完整叶片',0,4,3,'片'),R('追踪位置',0,100,35,'%')],(n,k,h)=>{
        const route=[[75,35],[112,55],[112,120],[158,137]],pt=sample(route,h);
        return [field(sky)+d(34,26,18,gold)+b(6,112,348,53,sand,5)+tap(1,4,l(112,45,112,152,grass,8))+
          r(4,j=>tap(0,0,leafArt(112,57+16*j,.73,j%2?70:-41,j<k)))+
          r(3,j=>tap(0,2,l(112,113,53+j*52,137,grass,4)+oval(53+j*52,137,21,13,ochre,soil,2)+r(3,v=>d(43+j*52+v*10,136+v%2*4,1.8,sand))))+
          tap(0,1,trail(route,k?h:0,rose,2.8))+drag(2,d(...pt,7,k?gold:paper,rose,2),.96,true)+
          tap(0,(n+1)%3,lens('storage',276,74,56,n===0?r(4,j=>r(4,v=>b(-57+29*j,-56+29*v,27,27,mint,4,pine)+d(-44+29*j,-42+29*v,7,k?grass:soil))):n===1?r(4,j=>l(-40+j*26,-61,-40+j*26,61,teal,9)+arrow(-40+j*26,-37,-40+j*26,30,gold)):r(28,j=>oval(41*cos(j*117),39*sin(j*37),9,6,sand,soil))))+
          T(276,153,['光合作用','筛管运输','地下茎贮藏'][n],144)+rail(1,k,0,4,181,25,127)+rail(2,h,0,100,181,209,123),
          '完整叶片 '+k+' 片，追踪尺 '+h+'%。'+(!k?'示意图没有完整叶片，空心标记仅表示路径位置。':'')+
          ['叶片通过光合作用制造有机物。叶片受损可能影响有机物供应。','筛管可以将叶片制造的有机物送往块茎。','马铃薯块茎是地下茎，可贮藏淀粉。贮藏地和主要制造部位不同。'][n]];
      }];
  });



  // Relative locations and section profiles are symbolic, never a base map.
  const fieldRows=(x,y,wet=false)=>at(x,y,b(-58,-24,116,48,wet?sea:sand,6,soil)+r(4,j=>p('M-45 '+(j*10-14)+'q44 -6 90 0','none',wet?ivory:soil,2))+
    r(3,j=>at(-37+j*37,6,l(0,0,0,-34,grass,2)+r(6,h=>at(0,-10-h*5,oval(h%2?6:-6,0,6,3,wet?grass:ochre),1,h%2?-30:30)))));
  const terrain=(x,y,shape)=>at(x,y,p(['M-73 4H-58L-43 -32L-16 -26L5 -31L22 -28L35 -35L58 3H73V14H-73Z',
    'M-73 3L-57 -30L-26 0H24L50 -36L73 -5V14H-73Z','M-73 1L-27 -2L10 2L43 -2L73 0V14H-73Z',
    'M-73 3Q-46 -36 -18 -7T29 -10T73 2V14H-73Z'][shape],shape<2?ochre:leaf,soil,1.4));
  spec('crossland',[125,128,133,134],i=>{
    const [name,sides,layers,west,east,tips]=split(({
      125:'秦岭淮河南北|北方、南方|耕地、作物|常见旱地、小麦|常见水田、水稻|按热量、水分与耕地类型联系作物。示意为常见组合，并非只能种这一种',
      128:'贺兰山东西|西侧、东侧|夏季风、干湿状况|影响较弱、较干旱|有影响、半干旱示例|山体是地理分界的参考，两侧内部也有差异',
      133:'南方地形|西部、东部|地貌甲、地貌乙|云贵高原、四川盆地|长江中下游平原、东南丘陵|四种地形按所在方位归纳，示意轮廓不表示实测高度',
      134:'典型耕地|北方旱作区、南方湿润平原|耕地、作物|旱地、小麦|水田、水稻|先从耕地分布图认出地类，再对照作物，林地需另看林地图'
    })[i]),a=L(sides),q=L(layers),z=[L(west),L(east)];
    return [name+'。左右为对照栏，方向以栏名为准。拖动观察标切换区域，点下方更换图层。',
      [R('定位',0,100,23,'%'),C('图层',q)],(n,k)=>{
        const h=n<50?0:1,x=26+3.08*n;
        return [field(sky)+r(2,j=>tap(0,j?75:25,at(92+176*j,0,tag(0,21,a[j],155,j===h?gold:paper)+
          (i===128?b(-82,92,164,26,j?leaf:sand,3)+r(j?6:1,t=>l(-60+t*24,46,-66+t*24,56,lake,2))+(k?tree(20,95,j?1:.5):arrow(40,75,-15,75,j?lake:steel,j?4:1.5)):
          i===133?terrain(0,96,j*2+k):k?fieldRows(0,91,j):b(-61,49,122,63,j?sea:sand,6)+grid(-61,49,122,63,5,3))+
          tag(0,124,z[j][k],150,j===h?mint:ivory))))+
          (i===128?icon('山',180,86,1.1):l(180,10,180,139,steel,2,'3 4'))+drag(0,l(x,40,x,116,rose,2.6),3.08)+
          rail(0,n,0,100,150,26,308)+tabs(1,k,q,182,79,202),
          '观察'+a[h]+'，'+q[k]+'为'+z[h][k]+'。对照'+a[1-h]+'，相应为'+z[1-h][k]+'。'+tips+'。'];
      }];
  });
  spec('regions',[119,120,121,122],i=>{
    const [name,locales,kind,description,overlay,tip]=split(({
      119:'亚洲内部位置|中国、印度半岛|东亚、南亚|中国位于东亚、印度半岛在南亚|都在赤道北侧|南亚的“南”说的是亚洲内位置，不能直接读成南半球',
      120:'澳大利亚|内陆示例、东南沿海|较干燥、城市较集中|不少地方水源条件较受限制、许多城市依托滨海区位|两地都在南半球|联系降水和水源，再看港口、交通、历史和就业，不能只靠海陆位置判断',
      121:'巴西区域|北部流域、东部沿海、巴西利亚|亚马孙河、沿海城市、内陆首都|大面积热带雨林分布、许多大城市在大西洋沿海一带、首都巴西利亚在内陆|对照北部流域和海陆|沿海集中是一种分布特点，也有重要内陆城市',
      122:'半球与例外|德国、澳大利亚、新西兰|北半球、南半球、南半球|原页北半球例子、原页南侧例子、另一南侧例子|先找赤道|教材中的分布概括说明总体特点，南侧的例子能检验“全都在北半球”的说法'
    })[i]),a=L(locales),z=L(kind),details=L(description),globe=i===119||i===122,
      xy=({119:[[128,43],[97,65]],120:[[93,73],[146,111]],121:[[74,45],[156,84],[105,89]],122:[[93,49],[123,115],[148,135]]})[i],layers=globe?['定位','看赤道']:['位置','看环境'];
    return [name+'。点选地标比较位置。示意图不按比例，不表示行政边界。切换图层寻找补充依据。',
      [C('地标',a),C('图层',layers,1)],(n,k)=>{
        const coast=i===120?180:174;
        const base=globe?oval(103,83,87,76,lake,deep,1.6)+r(3,j=>oval(103,83,29+28*j,76,'none',sea))+r(5,j=>oval(103,83,87,15+j*14,'none','#bbe6f569'))+
          (k?l(12,83,194,83,gold,3):''):
          b(9,8,186,148,sea,12)+p('M9 9H170Q161 42 '+coast+' 82L148 150H9Z',i===120?sand:leaf)+
          (k?i===120?r(7,j=>l(131+j*5,74,125+j*5,85,lake,2))+r(3,j=>icon('居',122+j*13,125,.32)):
          r(7,j=>tree(37+j*13,46+sin(j*51)*9,.5))+p('M16 39Q66 77 108 52T178 67','none',lake,4)+r(4,j=>icon('居',163-5*j,93+j*12,.25)):'');
        return [field()+base+xy.map(([x,y],j)=>tap(0,j,d(x,y,10,j===n?gold:ivory,rose,j===n?3:1)+T(x,y+5,'甲乙丙'[j],17))).join('')+
          box(201,10,151,143)+tag(277,30,'甲乙丙'[n]+' · '+a[n],136,sky)+
          tap(1,1-k,icon((i===119?'图山':i===120?'山居':i===121?'水居官':'地地地')[n],277,76,1.01))+
          T(277,124,k?z[n]:layers[0],146)+T(277,144,k?overlay:'点图查看图层',146,steel,12)+
          tabs(0,n,a,181,6,260)+cycle(1,k,315,181,layers,78),
          a[n]+'。'+(k?details[n]+'，'+z[n]+'。'+overlay+'。':'先按点位对照，再换图层核实。')+tip+'。'];
      }];
  });
  spec('rains',[123,130],i=>{
    const bands=i===123?L('森林、草原、荒漠'):L('湿润示例、半湿润示例、干旱示例'),m=i===123?L('植被、降水'):L('温度带、干湿图、气候图');
    return ['同纬度附近的教学样带，左湿右干，横向距离和雨滴为示意。拖动定位线，比对同一点的不同图层。',
      [R('定位',0,90,47,'格'),C('图层',m)],(n,k)=>{
        const x=18+3.6*n,h=Math.min(2,Math.floor(n/30)),same=i===130&&!k;
        const layer=j=>i===123?k?['较多','居中','较少'][j]:bands[j]:k===0?'同一温度带':k===1?bands[j]:['季风区示例','季风区示例','大陆性示例'][j];
        return [field(sky)+r(3,j=>tap(0,15+j*30,at(72+108*j,0,b(-54,32,108,87,same?sand:[leaf,'#d0de86',sand][j],1)+
          (same?r(5,m=>l(-39+m*19,55,-39+m*19,96,ochre,3)):i===123&&k?r(12-j*5,m=>l(-41+m%4*26,40+Math.floor(m/4)*26,-47+m%4*26,51+Math.floor(m/4)*26,lake,3)):
          !j?r(5,m=>tree(-36+m*18,102-sin(m*78)*12,.9)):j===1?r(7,m=>at(-38+m*12,95-10*sin(m*67),p('M-4 -9L0 0L6 -11','none',pine,2))):p('M-51 99Q-16 57 50 93','none',ochre,3))+
          tag(0,18,'甲乙丙'[j]+'地',92,j===h?gold:paper)+tag(0,114,layer(j),104,j===h?mint:paper))))+
          drag(0,l(x,34,x,100,rose,3),3.6)+rail(0,n,0,90,145,18,324)+tabs(1,k,m,181),
          '甲乙丙'[h]+'地 · '+m[k]+' · '+layer(h)+'。'+(i===123?'同属温带大陆性气候，降水变化能伴随不同景观，高纬针叶林需另外考虑纬度。':'本例用温度带和干湿类别缩小范围，最后读气候图确认。同色不能跨图直接套用。')];
      }];
  });
  spec('repurpose',[126,132],i=>{
    const a=i===126?L('古代工程、当代利用'):L('钢铁生产、文化活动');
    return [(i===126?'都江堰':'首钢园')+'。拖竖线叠看两个时期的示意图。点证据栏切换问题。分屏面积不表示工程规模。',
      [R('比较位置',0,100,52,'%'),C('查证时期',a)],(n,k)=>{
        const x=20+3.2*n,water=j=>field(mint)+r(6,m=>tree(12+m*65,76+14*sin(33*m),.72))+
          p('M-10 76Q113 143 202 74T379 80','none',lake,33)+p('M120 95Q169 131 360 124','none',lake,16)+
          p('M114 96Q138 102 177 94L162 108Z',sand,soil)+r(3,m=>j?at(57+m*113,138,plot(),.7):icon('器',68+106*m,138,.56)),
          factory=j=>field(sky)+b(8,66,344,84,sand,4)+r(3,m=>p('M'+(8+m*112)+' 67l58 -29l55 29Z',soil))+
            r(3,m=>b(23+m*112,79,91,65,j?deep:ivory,7)+icon(j?'剧':'机',68+m*112,105,.79)+r(3,z=>av(50+m*112+z*18,134,z,0,.28))),
          render=i===126?water:factory;
        return [render(1)+'<defs><clipPath id="r885-site-'+i+'">'+b(0,0,x,166,paper,0)+'</clipPath></defs><g clip-path="url(#r885-site-'+i+')">'+render(0)+'</g>'+
          r(2,j=>tap(1,j,tag(87+181*j,19,a[j],153,j===k?gold:paper)))+drag(0,l(x,34,x,157,rose,3),3.2)+knob(0,x,93,3.2)+tabs(1,k,a),
          '左侧 '+n+'%，右侧 '+(100-n)+'%。'+(i===126?['古代水利建设说明历史价值，需要核对营建材料。','今天的使用资料可说明持续发挥灌溉等功能。']:['旧生产资料说明原厂房用途。','保留建筑可以转换为文化活动场所，要查更新后实际使用记录。'])[k]];
      }];
  });
  spec('matching',[124,127,129,131],i=>{
    const [name,keys,objects,fields,clues,rule]=split(({
      124:'海洋资源|鱼船|海上牧场、航运|生物资源、空间资源|利用养殖鱼贝、利用海上航道|同一海域中要根据实际利用对象区分',
      127:'矿产用途|机工|煤、铁矿石|能源矿产、金属矿产|用作燃料、用来炼铁|以主要用途区分，不凭颜色判断',
      129:'河段报告|水图|南京、兰州|水质达标、断面优良率|入江支流、黄河干支流断面|报告涉及的河段与指标口径不同，不能直接比较高低',
      131:'文化比较|剧饭|戏曲、菜肴|川剧、麻婆豆腐|北京的京剧、北京烤鸭|同一列比较相同文化项目，不拿饮食同戏曲相比较'
    })[i]),a=L(objects),z=L(fields),q=L(clues);
    return [name+'。点对象，拖配对标记到两个类别，打开对照说明核实。',[C('观察对象',a),R('拟配栏',1,2,2,'栏'),C('线索',['现象','展开说明'])],(n,k,h)=>{
      const j=k-1;
      const art=i===124?b(8,57,344,56,sea)+at(87,89,fish(),.89)+at(269,59,vessel(),.84):
        i===127?r(2,v=>r(5,m=>at(47+176*v+20*m,79+sin(m*48)*7,p('M-18 14L-20 -5L-6 -22L13 -17L19 2L14 16Z',v?soil:steel,deep),.84))):
        i===129?r(2,v=>at(92+176*v,71,p('M-65 -12Q-6 31 67 -10M-1 6L12 -26','none',lake,8)+r(v?3:1,m=>d(v?-32+m*37:8,v?5:-15,6,gold,deep)))):r(2,v=>icon(keys[v],92+176*v,70,.86));
      return [field(i===124?sky:ivory)+art+r(2,v=>tap(0,v,tag(92+176*v,20,a[v],157,n===v?gold:paper)+b(12+176*v,36,156,68,'transparent',8,v===n?teal:'none',2)))+
        arrow(92+176*n,106,92+176*j,137,h&&n!==j?rose:teal)+r(2,v=>tap(1,v+1,tag(92+176*v,147,z[v],148,j===v?gold:paper)))+
        rail(1,k,1,2,181,33,136)+cycle(2,h,265,181,['现象','展开说明'],154),
        a[n]+' → '+z[j]+'。'+(h?q[n]+'，'+(n===j?'两栏对应。':'需改查“'+z[n]+'”。')+rule+'。':'先观察再展开说明。')];
    }];
  });



  const gcd=(n,k)=>k?gcd(k,n%k):Math.abs(n),frac=(n,k=1)=>{
    if(k===0)return '无定义';
    if(!n)return '0';
    const g=gcd(n,k),u=n/g*Math.sign(k),v=Math.abs(k)/g;
    return v===1?String(u):u+'/'+v;
  };
  const signed=n=>n<0?' − '+(-n):' + '+n;
  const numberLine=(control,n,lo,hi,y,banned=[],x=28,w=304)=>{
    const step=w/(hi-lo);
    return l(x-10,y,x+w+10,y,steel,2.4)+r(hi-lo+1,j=>tap(control,j+lo,at(x+j*step,y,
      d(0,0,6,banned.includes(j+lo)?paper:teal,banned.includes(j+lo)?rose:pine,1.8)+T(0,23,lo+j,27)+d(0,0,13,'transparent'))))+
      knob(control,x+(n-lo)*step,y,step);
  };
  const fraction=(x,y,num,den,w,c=ink)=>T(x,y-8,num,w,c,16)+l(x-w/2,y,x+w/2,y,c,1.5)+T(x,y+19,den,w,c,15);
  spec('numerator',[135,136,141,142,150],i=>{
    const [original,unit,whole,wrong,formula,hint,names]=({
      135:['(3x+2)/x − (x+1)/x','x','3x + 2 − x − 1','3x + 2 − x + 1',x=>[x,2*x+1,2*x+3],'把第二个分子作为一组分配负号，得到 (2x + 1)/x。','整体变号、只改首项'],
      136:['1/x + 1/(x+1)','x(x+1)','(x + 1) + x','1 + 1',x=>[x*(x+1),2*x+1,2],'第一项扩乘 x+1，第二项扩乘 x。2x+1 和两个分母因式都没有公因式。','分别扩分、只换分母'],
      141:['(4x−1)/x − (2x−3)/x','x','4x − 1 − 2x + 3','4x − 1 − 2x − 3',x=>[x,2*x+2,2*x-4],'括号前的减号也改变 −3 的符号。','减去整组、漏改常数'],
      142:['1 + (x−2)/(x+2)','x + 2','(x + 2) + (x − 2)','1 + (x − 2)',x=>[x+2,2*x,x-1],'1 改写成 (x+2)/(x+2)，分子合为 2x。','先通分、直接相加'],
      150:['(x+1) − 3/(x+2)','x + 2','(x + 1)(x + 2) − 3','x(x + 2) + 1 − 3',x=>[x+2,(x+1)*(x+2)-3,x*(x+2)-2],'整式 x+1 的每一项都要乘 x+2。','整式同乘、漏乘常数']
    })[i],a=L(names),excluded=i===136?[-1,0]:i>=142?[-2]:[0];
    return ['拖动 x 代值，在图上点分子切换变形。空心点表示原式不允许的值。一个取值吻合不能证明恒等。',[R('x',-3,5,2),C('分子处理',a,1)],(x,k)=>{
      const [den,u,v]=formula(x),y=k?v:u;
      return [field()+T(180,23,original,341,deep,16)+tap(1,1-k,box(8,33,222,66)+fraction(119,65,k?wrong:whole,unit,194,k?rose:pine))+
        box(239,33,113,66)+T(296,55,'原 '+frac(u,den),106)+T(296,82,'试 '+frac(y,den),106,!den||y!==u?rose:pine)+numberLine(0,x,-3,5,119,excluded)+tabs(1,k,a),
        'x = '+x+'。'+(!den?'原分母为 0，不能代入。':'原值 '+frac(u,den)+'，试算 '+frac(y,den)+'。'+(y!==u?'已找到反例。':k?'仅此处巧合。':'本次代入一致。'))+
          hint+'保留 '+unit+' ≠ 0。'];
      }];
  });
  spec('factors',[139,148,155,157],i=>{
    const [original,up,down,msg]=({
      139:['(x²−4)/(x−2) × 1/(x+2)',['A','B'],['A','B'],'先作平方差分解，分子是 AB。'],
      148:['(x²−4)/(x−2)',['A','B'],['A'],'把平方差分解成两个因式后，只能约 A。'],
      155:['(x−2)³ / [(x−2)²(x+2)]',['A','A','A'],['A','A','B'],'约去一对后仍有 A 这个共同因式。'],
      157:['(x−2)/(x+2) × (x+2)/(x−2)',['A','B'],['B','A'],'每个被约去的因式都来自两个乘积中相同的部分。']
    })[i],pairs=up.filter((s,j)=>down.filter(v=>v===s).length>=up.slice(0,j+1).filter(v=>v===s).length),
    gone=(a,j,k)=>a.slice(0,j+1).filter(v=>v===a[j]).length<=pairs.slice(0,k).filter(v=>v===a[j]).length,
    left=(a,k)=>a.filter((s,j)=>!gone(a,j,k)).join('·')||'1';
    return ['令 A = x−2，B = x+2。点击色块逐对约分，拖 x 检验原式条件。原分母排除的位置不随约分消失。',
      [R('已约对数',0,pairs.length,0,'对'),R('x',-3,4,1)],(n,x)=>{
        const excluded=down.includes('B')?[-2,2]:[2],bad=excluded.includes(x),product=a=>a.reduce((v,t)=>v*(t==='A'?x-2:x+2),1);
        const u=left(up,n),w=left(down,n);
        return [field(ivory)+T(179,24,original,342,deep,16)+tap(0,(n+1)%(pairs.length+1),box(7,34,202,82)+[up,down].map((a,v)=>a.map((s,j)=>{
          const y=55+41*v,x=105+58*(j-(a.length-1)/2),goneHere=gone(a,j,n);
          return tag(x,y,s,47,s==='A'?mint:sky)+(goneHere?l(x-19,y+12,x+19,y-12,rose,3):'');
        }).join('')).join('')+l(20,75,198,75,steel,2))+arrow(212,76,241,76,steel)+fraction(295,75,u,w,98)+
          T(86,142,'已约 '+n+' / '+pairs.length,133)+rail(0,n,0,pairs.length,142,168,156)+numberLine(1,x,-3,4,170,excluded),
          'x = '+x+'，A = '+(x-2)+'，B = '+(x+2)+'。'+(bad?'原式无定义，约简不能补回这个点。':'原值 '+frac(product(up),product(down))+'。')+
          msg+(n===pairs.length?'已无公因式。':'还可约去 '+pairs[n]+'。')+'始终排除 '+excluded.join('、')+'。'];
      }];
  });



  spec('reciprocal',[140,152,162],i=>{
    const chain=i===162,a=chain?['从左往右','先算括号']:['原除式','乘倒数'],z=i===140?'原除式为零时不能除。':i===152?'三个条件都要在原式中核对。':'分组变化会改变真正的除数。';
    return ['令 A = 2/(x−2)，B = (x−3)/(x+1)。拖 x，点条件框核对不能取的值。'+z,
      [R('x',-3,5,1),C('写法',a)],(x,k)=>{
        const ok=x!==2&&x!==3&&x!==-1,n=(chain&&!k?4:2)*(x+1),den=(x-2)*(x-3)*(chain&&k?2:1);
        return [field()+tap(1,1-k,tag(180,21,chain?k?'A ÷ (B × 2)':'A ÷ B × 2':k?'A × (x+1)/(x−3)':'A ÷ B',310,ivory))+
          ['A 分母','B 分母','B 分子'].map((s,j)=>tap(0,[2,-1,3][j],at(62+118*j,0,box(-52,41,104,53,[2,-1,3][j]===x?blush:paper)+T(0,61,s,98)+T(0,85,['x−2 = '+(x-2),'x+1 = '+(x+1),'x−3 = '+(x-3)][j],99)))).join('')+
          numberLine(0,x,-3,5,118,[-1,2,3])+tabs(1,k,a),
          'x = '+x+'，'+(ok?'原分母都不为 0 且 B ≠ 0。结果 '+frac(n,den)+'。':x===3?'除式为 0，不能取倒数。':'原分母有 0，原式无定义。')+
          (chain?k?'把 B × 2 整体取倒数，得到 A × (1/B) × 1/2。':'按左结合，只把 B 取倒数，再乘 2。':'即使 x+1 在倒数中到了分子，仍需排除 −1。')];
      }];
  });
  spec('inequality',[137,138,149],i=>{
    const cases=i===137?['两步都变向','两步都漏改']:['逐项同乘','漏乘常数'];
    return ['点运算方式，拖动数轴代入检验。横线表示该步的解集，空心点不包含，实心单点表示唯一解。',
      [R('检验 x',-5,6,0),C('操作',cases,1)],(x,k)=>{
        const expr=i===137?['(−2x)/(−2) ＞ 1','−2x '+(k?'＞':'＜')+' −2','x ＞ 1']:
          i===138?['x/2 + 1 ＞ 2','x + '+(k?'1':'2')+' ＞ 4','x ＞ '+(k?'3':'2')]:
          ['4/(x+1) + 1 = 3','4 + '+(k?'1':'(x+1)')+' = 3(x+1)',k?'x = 2/3':'x = 1'];
        const pos=t=>152+(t+5)*16,limit=j=>i===137?1:i===138?j&&k?3:2:j&&k?2/3:1;
        const ok=j=>i===149?x===limit(j):j===1&&i===137&&k?x<1:x>limit(j);
        return [field()+expr.map((s,j)=>at(0,22+35*j,T(72,4,s,141)+l(152,0,328,0,steel,1.4)+
          (i===149?d(pos(limit(j)),0,5,j&&k?rose:pine)+d(pos(-1),0,4,paper,rose,1.5):
            arrow(pos(limit(j)),0,j===1&&i===137&&k?152:328,0,j&&k?rose:pine,3)+d(pos(limit(j)),0,5,paper,ink,1.6))+
          tick(345,0,ok(j),ok(j)?pine:rose))).join('')+drag(0,l(pos(x),9,pos(x),111,ochre,2.6),16)+numberLine(0,x,-5,6,122,i===149?[-1]:[],152,176)+tabs(1,k,cases),
          'x = '+x+'，三步判定依次为'+[0,1,2].map(j=>ok(j)?'满足':x===-1&&i===149?'排除':'不满足').join('、')+'。'+
           (i===137?'乘 −2 与除以 −2 都要反向。'+(k?'两次漏改恰使末行碰巧正确，中间行错误。':'三行解集相同。'):
            i===138?'同乘正数 2，常数 1 要变为 2。正确解是 x ＞ 2。':'原式排除 −1。等式两边同乘 x+1，整式 1 也要变为 x+1。'+(k?'漏乘后变为 2/3，代回原式不相等。':'代入 x = 1 验证相等。'))];
      }];
  });
  spec('radical',[159],()=>{
    const a=['上下同乘','仅乘分母'];
    return ['切换同乘范围，拖动正整数 A。小正方形的边长是 √A，面积 A 表示根式相乘后的值。',
      [R('A',1,9,3),R('分母系数',1,4,2),C('范围',a)],(n,k,h)=>{
        const side=33*Math.sqrt(n);
        return [field(ivory)+tap(2,1-h,b(26,134-side,side,side,sea,1,lake,2)+T(26+side/2,140-side/2,n,side-2)+T(73,155,'边长 √'+n,119))+
          fraction(236,46,'1',k+'√'+n,179)+arrow(236,74,236,98,teal)+fraction(236,122,h?'1':'√'+n,k*n,179,h?rose:pine)+
          rail(0,n,1,9,182,22,132)+rail(1,k,1,4,182,203,122),
          '原值约 '+f(1/(k*Math.sqrt(n)),4)+'，变形后约 '+f((h?1:Math.sqrt(n))/(k*n),4)+'。'+
            (h?n===1?'A = 1 时乘数恰为 1，不能据此推广。':'只扩大分母，分式值改变。':'分子、分母同乘非零的 √'+n+'，分母为 '+k+' × '+n+' = '+k*n+'。')];
      }];
  });



  const axes=(lines,id)=>{
    const base=at(87,83,b(-75,-75,150,150,paper,9)+grid(-72,-72,144,144,8,8)+l(-72,0,72,0,steel,1.2)+l(0,-72,0,72,steel,1.2)+
      '<defs><clipPath id="r885-plot-'+id+'">'+b(-72,-72,144,144,paper,0)+'</clipPath></defs><g clip-path="url(#r885-plot-'+id+')">'+lines.map(([m,q,c],j)=>
        l(-72,-18*(-4*m+q),72,-18*(4*m+q),c,j===0?4:2.5,j===1?'6 4':'')).join('')+'</g>');
    return base+T(170,86,'x',13)+T(88,16,'y',13);
  };
  const cursor=(index,x,ys)=>drag(index,at(87+x*18,83,l(0,-70,0,70,ochre,2)+ys.map((y,j)=>Math.abs(y)>4?'':d(0,-18*y,6-j, j?gold:mint,ink,1.5)).join('')+b(-12,-70,24,140,'transparent')),18);
  spec('replace',[144,145,163,164],i=>{
    const [a,first,names,hint]=({
      144:[2,'y = x','正确展开、漏乘常数','2 要分配给括号中的 x 和常数。'],
      145:[1,'y − x = ','先孤立 y、先孤立 x','y 的系数为 1，移项后可直接代入。'],
      163:[-2,'y = x','带括号、漏括号','系数 −2 作用于整个 y，同时改变常数项。'],
      164:[1,'x − y = ','先孤立 y、先孤立 x','从 −y 得 y 时，等式两边都要变号。']
    })[i],alone=a===1,m=L(names);
    return ['实线是第一式，虚线是第二式。每格 1。拖动 x 检验两式，改变第一式的常数，点右上卡片切换变形。',
      [R('试代 x',-3,3,1),R('常数 c',-2,2,1),C('变形',m)],(x,c,k)=>{
        const y=x+c,rhs=a===-2?-2:2,q=(rhs-a*c)/(a+1),eq=first+(alone?i===145?c:-c:signed(c)),
          next=alone&&k?'x = y'+signed(-c):'y = x'+signed(c),target='x '+(a<0?'− 2':a===2?'+ 2':'+ ')+'y = '+rhs,
          trial=alone&&k?'(y'+signed(-c)+') + y = 2':k?'('+ (1+a)+')x'+signed(c)+' = '+rhs:'x '+(a<0?'− 2':a===2?'+ 2':'+ ')+'(x'+signed(c)+') = '+rhs;
        return [field()+axes([[1,c,pine],[-1/a,rhs/a,rose]],i)+cursor(0,x,[y,(rhs-x)/a])+
          tap(2,1-k,box(183,7,171,148)+T(269,30,eq,160,pine)+T(269,55,target,160,rose)+tag(269,82,next,154,sky)+
            T(269,117,trial,162,!alone&&k?rose:deep)+T(269,143,'试 ('+x+', '+y+')',152))+
          rail(0,x,-3,3,180,30,116)+rail(1,c,-2,2,180,206,121),
          '代入第二式，左边 '+(x+a*y)+'，右边 '+rhs+'。'+(x===q?'两式都成立。':'该点还不满足第二式。')+
          (k&&!alone?'漏乘会把应有的常数 '+(a*c)+' 写成 '+c+'。':'')+hint+'公共解 ('+frac(rhs-a*c,1+a)+', '+frac(rhs+c,1+a)+')。'];
      }];
  });
  spec('elimination',[146,151,153,154,156],i=>{
    const parallel=i===154,sub=i===156,swap=i===153;
    return ['绿色实线为 A，红色虚线为 B。每格 1。拖动参数观察交点或重合。点右侧步骤，对照能否还原原方程。',
      [R(parallel?'偏移 d':swap?'倍数 k':'常数 a',-2,2,1),C('步骤',parallel?['原方程','消去两项']:swap?['原方程','替换 B','反向恢复']:['原方程','消去 y','回代'])],(n,k)=>{
        const a=swap||parallel?1:n,eqA=sub?'y = '+a+' − x':'x + y = '+a;
        const A=[-1,a,pine],B=parallel?[-1,a+n/2,rose]:[1,1,rose],u=(a-1)/2,v=(a+1)/2;
        let eqB=parallel?'2x + 2y = '+(2+n):'−x + y = 1',info='',extra='',mark='';
        if(parallel){
          info='0 = '+n;mark=n?'平行 · 无解':'重合 · 无穷多解';
          extra=n?'B − 2A 消去两个未知数，0 不等于 '+n+'，原方程组无解。':'B − 2A 给出恒等式。仍要保留 A，所有满足 x+y=1 的点都是解。';
        }else{
          const scale=swap?n:-1,coeff=scale+1,dx=scale-1,constant=1+scale*a;
          if(k===1){
            if(!coeff)B.splice(0,3,0,null,rose);
            else B.splice(0,3,-dx/coeff,constant/coeff,rose);
          }
          info=k===2?'y = '+frac(a+1,2):swap?dx+'x'+signed(coeff)+'y = '+constant:sub?'−x + ('+a+' − x) = 1':'−2x = '+(1-a);
          mark='('+frac(a-1,2)+', '+frac(a+1,2)+')';
          extra=swap?'保留 A，以 B + ('+n+')A 替换 B，再减去同样的倍数即可恢复。只有 k = −1 能消去 y。':
            i===151?'两式的 y 系数相同，相减消去 y，解出 x，再回到 A 求 y。':
            sub?'A 已把 y 孤立，直接把整个表达式代入 B。':'两式中 y 系数相同，可直接相减，省去系数对齐。';
        }
        const vertical=B[1]===null;
        return [field()+axes(vertical?[A]:[A,B],i)+(vertical?l(87+18*u,11,87+18*u,155,rose,2.5,'6 4'):'')+
          (parallel?'':d(87+18*u,83-18*v,6,gold,ink,1.5))+
          tap(1,(k+1)%(parallel?2:3),box(185,7,168,144)+T(269,29,eqA,157,pine)+T(269,56,eqB,157,rose)+
            tag(269,84,k?info:'A、B 联立',153,k?gold:sky)+T(269,119,mark,156)+T(269,142,parallel?'B − 2A':swap?'B + kA':sub?'整体代入':'B − A',148,steel))+
          rail(0,n,-2,2,179,30,119)+cycle(1,k,269,179,parallel?['原方程','消去两项']:swap?['原方程','替换 B','反向恢复']:['原方程','消去 y','回代'],156),
          '查读第 '+(k+1)+' 步。'+extra+' '+mark+'。'];
      }];
  });
  spec('parameter',[160],()=>{
    return ['直线 y = ax + b 已知经过两个点。拖动两点的纵坐标，点开参数计算，读图核验。',
      [R('x 为 −1 时的 y',-3,3,0),R('x 为 1 时的 y',-3,3,2),C('推导',['联立','定参数'])],(n,k,h)=>{
        const m=(k-n)/2,b=(n+k)/2;
        return [field()+axes([[m,b,pine]],160)+[n,k].map((v,j)=>knob(j,69+36*j,83-18*v,-18,true)).join('')+
          tap(2,1-h,box(185,8,167,148)+T(269,31,'−a + b = '+n)+T(269,61,'a + b = '+k)+tag(269,96,h?'a = '+frac(k-n,2):'相减消去 b',142,mint)+tag(269,129,h?'b = '+frac(k+n,2):'相加消去 a',142,sky))+
          rail(0,n,-3,3,180,29,123)+rail(1,k,-3,3,180,211,122),
          '两点 (−1, '+n+')、(1, '+k+')。'+(h?'a = '+m+'，b = '+b+'。代回可得 '+(-m+b)+' 和 '+(m+b)+'，两条都成立。':'先把两组数分别代入同一方程，再相加或相减。')];
      }];
  });
  spec('reverse',[143,165],i=>{
    const a=i===165?['消 z','求 y','核对 x','回代 z']:['末式','回代 y','回代 x'];
    return ['点步骤查看回代结果，拖动常数重算。每列都要保留一条可以恢复未知数的旧关系。',[R('常数 c',1,6,4),C('顺序',a)],(n,k)=>{
      const three=i===165,eq=three?['z = x + y','z + x = '+(n+2),'z − y = 2']:['x = 6 − y','y = z + 1','z = '+n];
      const values=three?[2,n-2,n]:[5-n,n+1,n],order=three?[0,1,3]:[2,1,0];
      const reason=three?['两式分别化为 2x+y = '+(n+2)+'、x = 2。','由 x = 2 得 y = '+(n-2)+'。','代回核对 2x+y = '+(n+2)+'。','再从首式求 z = '+n+'。'][k]:['末式直接给出 z。','代入中间一式，先得 y。','最后用 x = 6 − y。'][k];
      return [field()+r(3,j=>at(0,30+47*j,tap(1,order[j],tag(89,0,eq[j],155,j===k?gold:paper))+arrow(173,0,227,0,k>=order[j]?pine:steel)+
        tap(1,order[j],tag(288,0,'xyz'[j]+' = '+(k>=order[j]?values[j]:'？'),111,k>=order[j]?mint:ivory))))+tabs(1,k,a),
        reason+(k===a.length-1?'代回三式验证 ('+values.join(', ')+')。':'继续沿保留的关系回代。')];
      }];
  });
  spec('sign',[158,161],i=>{
    const fractionBase=i===158,a=['负号在内','负号在外'];
    return ['点每个因子切换负号作用范围，拖动指数比较奇偶。'+(fractionBase?'本例只取正整数指数。':'先算乘方，再乘 2，最后加 1。'),
      [R('指数',1,5,2),C('负号',a)],(n,k)=>{
        const value=k?-(2**n):(-2)**n,den=fractionBase?3**n:1,base=fractionBase?'2/3':'2';
        return [field(ivory)+T(179,30,(k?'−('+base+')':'(−'+base+')')+'¹²³⁴⁵'[n-1]+(fractionBase?'':' × 2 + 1'),310,deep,22)+
          tap(1,1-k,r(n,j=>tag(180+(j-(n-1)/2)*61,77,(k?'':'−')+base,57,k?sky:blush))+
          (k?T(165-n*30,84,'−',19,rose,20):''))+
          tag(180,128,'乘方与符号得 '+frac(value,den),259,mint)+rail(0,n,1,5,180,24,119)+cycle(1,k,261,180,a,160),
          (k?'外部负号只取一次。':'共 '+n+' 个负因子。')+'结果 '+(fractionBase?frac(value,den):value*2+1)+'。'+(n%2?'奇数次两种写法同值。':'偶数次两种写法异号。')];
      }];
  });
  spec('priority',[147,166],i=>{
    const m=i===147?['先合计','后项除']:['先括号','去掉括号'];
    return ['拖动数据，点运算块更换括号范围，比较两棵运算树。',[R('a',2,12,6),R('b',1,5,3),C('分组',m)],(n,k,h)=>{
      const q=i===147,g=q?2:3,z=q?2:4,result=h?n*g+k*z:(n+k)*z;

      const value=q?frac(h?n*2+k:n+k,2):frac(result,g);
      const formula=q?h?n+' + '+k+' ÷ 2':'('+n+' + '+k+') ÷ 2':h?n+' + '+k+' × 4 ÷ 3':'('+n+' + '+k+') × 4 ÷ 3';
      const right=h?frac(k*z,q?4:g):n+k;
      return [field()+T(180,25,formula,325,deep,18)+tap(2,1-h,l(91,70,176,120,teal,3)+l(270,70,184,120,teal,3)+
          tag(90,64,h?String(n):'先加得 '+(n+k),146,mint)+tag(270,64,h?'后项 '+right:q?'再除以 2':'再乘 4/3',144,sky)+tag(180,124,'结果 '+value,141,gold))+
        rail(0,n,2,12,180,24,117)+rail(1,k,1,5,180,201,128),
        formula+' = '+value+'。'+(q?'求两数平均值应把和整体除以 2。':'乘除按原先次序处理，括号决定加法是否优先。')];
      }];
  });


  // Lesson-specific excerpts follow the existing R867/R870 course records.
  const facts={
    17:["义和团运动","反帝斗争","认识局限",["抵抗侵略","展现抗争"],["盲目排外","认识局限"],"同一运动","评价要同时看到两面"],
    18:["墨西哥两项改革","土地改革","石油国有化",["向农民分配土地","查当地分地名册"],["1938年国有化","国家加强控制"],"资源关系调整","一项实施档案不能证明另一项的落实"],
    19:["研读与组织","研究团体","早期组织",["读书讨论","传播学说"],["组织关系","政治行动"],"1920年上海","研读不能单独证明建党"],
    20:["唐初两阶段","唐朝建立","贞观时期",["李渊建唐","定都长安"],["太宗重用贤才","经济恢复"],"唐朝前期","建国和治世有别"],
    21:["广州起义","行动结果","社会反响",["1911年4月","起义未成"],["革命者事迹传播","激励后来者"],"黄花岗","起义成败和社会影响分列"],
    22:["联系实际的两项选择","新中国初期","改革开放初期",["优先发展重工业","回应工业薄弱"],["推行家庭联产承包","调动农民积极性"],"回应现实问题","2021年决议是后来总结"],
    23:["国家的成立","国内变化","国际交往",["开国大典","民族独立"],["建交文书","逐国交往"],"同一历史时期","建交日期逐个查证"],
    24:["虎门禁烟和战争","中国禁烟","英国开战",["销毁鸦片","反抗侵略"],["借禁烟为口实","1840年开战"],"时间相近","需区分借口与扩大市场的目的"],
    25:["形式与实质","政治性质","统一范围",["政策取向","所代表利益"],["东北易帜","形式上统一"],"南京国民政府","土地关系要用地方执行材料"],
    26:["巴黎和会和条约体系","巴黎和会","凡尔赛体系",["各方商议","安排战后秩序"],["对德和约等","多份和约共同构成"],"一战后安排","《凡尔赛条约》主要处理对德问题，会议、条约和整个体系有别"],
    27:["政协职能","1949年","1954年后",["代行人大职权","参与建国准备"],["结束代行","继续政治协商"],"政协职能","连续性与变化分开"],
    28:["西北治理","平定叛乱","设置伊犁将军",["平定叛乱","恢复秩序"],["设置职官","军政管理"],"西北边疆","恢复秩序与长期治理各有任务"],
    29:["中央和西藏","册封","驻藏大臣",["册封达赖班禅","确认地位"],["1727年设官","代表中央驻地"],"治理措施","区分名号和派驻"],
    30:["西域交往与管理","张骞出使","西域都护",["出使西域","加强交往"],["设置职官","管理西域"],"汉与西域的联系","直接管理还需行政证据"],
    31:["戊戌政变","制度措施","思想传播",["新政中断","大多废除"],["变法主张","继续产生影响"],"政变后的变化","制度和思想不能混为一谈"],
    32:["狂人日记","文学形式","思想内容",["白话小说","文学革新"],["礼教束缚","思想批判"],"同一作品","分开分析写法与批判对象"],
    33:["秦亡前后","倒秦阶段","楚汉之争",["反抗秦朝","秦朝灭亡"],["争夺统治权","刘邦建立西汉"],"项羽与刘邦","共同出现的人物不能替代目标"],
    34:["交涉记录","日本提出","袁政府接受",["扩大权益","提出要求"],["1915年接受","大部分要求"],"二十一条","提出和接受范围有别"],
    35:["中共二大","当时任务","最高纲领",["反帝反封建","民族独立"],["长远目标","实现共产主义"],"纲领层次","当时任务和长远目标分开"],
    36:["维和与护航","联合国维和","海上护航",["工程医疗等","参与维和"],["2008年起赴相关海域","保护航行安全"],"国际合作","按具体任务核对"],
    37:["两种合作经历","亚太经合组织","上海合作组织",["1991年加入","区域经济合作"],["2001年参与创建","多领域合作"],"区域合作","参与方式与成立时间各异"],
    38:["早期邦联与联邦制","早期邦联","1787年宪法",["中央权力有限","协调贸易困难"],["加强联邦权力","各州保留一定自治"],"地方权力存在","需比较联邦和州的权力配置"],
    39:["拿破仑战争的影响","制度传播","战争负担",["一些法律传播","影响当地制度"],["占领与掠夺","引发反抗"],"战争影响各地","各地区的具体影响需各自查证"],
    40:["争霸和兼并","春秋","战国",["召集会盟","争夺主导权"],["兼并战争","土地人口争夺"],"诸侯竞争","还要核对会盟与兼并"],
    41:["扩张要求与借口","英国","法国",["亚罗号事件","发动战争"],["马神甫事件","参战"],"扩大权益","直接借口不同"],
    42:["农村根据地与政府","条件","政权建设",["根据地发展","形成基础"],["瑞金会议","成立临时政府"],"1931年冬","根据地与政府机构分开"],
    43:["淞沪会战","局部结果","全局影响",["上海周边抵抗","11月失陷"],["抵抗约三个月","破灭速胜企图"],"1937年","城市得失与战略影响分开"],
    44:["意大利与日本比较","意大利","日本",["1922年向罗马进军","法西斯党夺权"],["1936年广田组阁","军部控制加强"],"法西斯掌权","组织核心和掌权途径有差异"],
    45:["中法战争","镇南关战事","中法议约",["击退法军","局部胜利"],["清政府议和","议约让步"],"发生在1885年","战场结果不同于议约后果"],
    46:["过渡时期","工业化","三大改造",["发展工业","生产力量"],["所有制改造","生产关系"],"总路线","任务类别不同"],
    47:["阿尔及利亚独立",["1954年","1962年","1962年"],["斗争开始","协议","正式独立"],["反对法国殖民统治","埃维昂协议","正式独立需要独立记录"]],
    48:["两次失陷之间",["1204年","1261年","1453年"],["十字军攻占","收复","奥斯曼攻占"],["君士坦丁堡失陷","都城被重新收复","拜占庭帝国灭亡"]],
    49:["合作进程",["1936年12月","七七事变后","1937年9月"],["西安事变","红军改编","公布宣言"],["和平解决","八路军","正式合作"]],
    50:["重庆与战后政局",["1945年","1946年1月","1946年6月"],["重庆谈判","政协会议","全面内战"],["双十协定","和平建国议题","局势变化"]],
    51:["宪法日与宣誓制度",["2014年","2016年","2018年"],["纪念日","宣誓","誓词"],["设国家宪法日","实行宣誓制度","修订誓词"]],
    52:["战略进攻",["1947年","1947年夏","此后"],["重点进攻受挫","挺进大别山","三大战役"],["防御阶段","战略进攻序幕","后续战役"]],
    53:["长征前后的危机",["转移前","1934年10月","转移途中"],["第五次失利","战略转移","湘江损失"],["第五次反围剿失利","被迫转移","加深危机"]],
    54:["正面战场",["1938年春","随后","其后"],["台儿庄","武汉会战","相持阶段"],["正面战场胜利","继续抵抗","逐渐转入相持"]],
    55:["抗美援朝",["1950年6月","1950年10月","1953年7月"],["朝鲜战争","志愿军赴朝","停战协定"],["战争爆发","赴朝作战","签订协定"]],
    56:["1939年欧洲战事",["此前","1939年9月1日","1939年9月3日"],["亚洲抗战","德国侵波","英法宣战"],["亚洲已有反侵略斗争","德国突袭波兰","二战全面爆发"]],
    57:["光荣革命与王位更替",["1688年","1689年","1689年"],["政局变化","共同受位","权利法案"],["威廉登陆与詹姆士二世出逃","威廉和玛丽接受王位","议会通过法案"]],
    58:["埃塞俄比亚抵抗",["1935年","1936年","此后"],["意军侵略","首都陷落","继续抵抗"],["侵略战争发动","亚的斯亚贝巴被占领","人民抵抗仍在持续"]],
    59:["加入世界贸易组织",["谈判期间","2001年11月","2001年12月11日"],["谈判","批准","正式加入"],["开展谈判","部长级会议批准","成为正式成员"]],
    60:["从法令到退出战争",["十月革命后","革命后","1918年"],["和平法令","土地法令","和约"],["提出结束战争","废除地主土地所有制","苏俄签约退出一战"]],
    61:["农业合作化的推进",["初期","发展","至1956年"],["农业互助组","初级社","高级社"],["劳力互助","初级农业合作","合作化基本完成"]],
    62:["起义与临时政府",["1911年10月10日","1912年1月1日","1912年2月12日"],["武昌起义","临时政府","清帝退位"],["各地响应","南京成立","清帝退位"]],
    63:["奖项的设立与首次颁发",["遗嘱","1901年","1969年"],["设奖安排","首次颁发","经济学奖"],["原列五类奖项","首届颁奖","经济学奖首次颁发"]],
    64:["联合国正式成立",["二战后期","1945年6月","1945年10月24日"],["筹划","宪章签署","生效"],["规划国际组织","旧金山签署","宪章生效与组织成立"]],
    65:["世界贸易组织",["1994年","1995年","2001年"],["签署协定","正式运行","中国加入"],["马拉喀什协定","组织开始运行","落实承诺需分行业核查"]],
    66:["南京与建国",["1949年4月","1949年4月23日","1949年10月1日"],["渡江战役","南京解放","新中国成立"],["战役发动","城市解放","国家成立"]],
    67:["帝制与护国",["1915年底","随后","1916年3月"],["接受帝位","护国运动","取消帝制"],["袁世凯","蔡锷等反对","共和斗争"]],
    83:["亲历与回忆","当时日记","当天所记","后来回忆","回想细节","事件全貌"],
    84:["炎黄传说","传说材料","共同记忆","工具遗存","生产活动","确切发明人"],
    85:["洋务运动","建军档案","建设近代海军","战役记录","舰队覆没","自强已实现"],
    86:["澳门","居住材料","葡人居留","管辖材料","明朝管辖","管辖权转移"],
    87:["礼器与秩序","器物清单","礼器组合","礼制记述","等级要求","实际主人姓名"],
    88:["商代劳动者","作坊记录","从事手工业","人身记录","受何人支配","仅凭工种断身份"],
    89:["国防建设","裁减公告","裁减员额","科技档案","科技进步","成效只看人数"],
    90:["大众教育","学校登记","学校增加","学籍材料","实际就学","人人都能上学"],
    91:["童工","家庭账本","家庭生计","工时登记","实际工时","儿童负担很轻"],
    92:["老子","思想","治理",["顺应自然","无为而治"]],
    93:["思想控制","针对作者","针对书籍",["制造文字狱","查禁销毁"]],
    94:["古文运动","反对","提倡",["片面追求辞藻","思想内容充实"]],
    95:["梦溪笔谈","记录他人","自己设想",["毕昇活字法","十二气历"]],
    96:["列强争夺","势力范围","门户开放",["划分势力范围","贸易机会均等"]],
    97:["拉美独立","政治变化","经济延续",["殖民统治结束","大地产结构"]],
    98:["孔子私学","招收学生","教学引导",["有教无类","因材施教"]],
    99:["清末新政","政府目标","北洋集团",["挽救统治","借练兵培植势力"]],
    100:["玛雅文明","政治组织","文字功能",["城市国家","表意与记音"]],
    101:["战后与独立","国际变化","各地进程",["殖民体系瓦解","独立时间各异"]],
    102:["宋辽",["议和前","议和后"],["政局","军事"],[["两国并立","进抵澶州"],["仍然并立","辽军撤回"]]],
    103:["佛教与道教",["佛教","道教"],["源起","时间"],[["古代印度","两汉之际传入"],["中国","东汉兴起"]]],
    104:["历史任务",["外来侵略","封建压迫"],["危害","追求"],[["主权受损","民族独立"],["人民受压迫","人民解放"]]],
    105:["词和曲",["宋词","元曲"],["形式","代表"],[["有词牌","李清照"],["含杂剧","关汉卿"]]],
    106:["早期文字",["埃及","两河流域"],["文字","线索"],[["象形文字","图像符号"],["楔形文字","泥板压痕"]]],
    107:["和议与援朝",["隆庆年间","万历年间"],["相关方","行动"],[["俺答汗","议和互市"],["朝鲜","出兵援朝"]]],
    108:["石窟",["云冈","龙门"],["今地","北魏都城"],[["山西大同","平城"],["河南洛阳","洛阳"]]],
    109:["太平天国方案",["天朝田亩制度","资政新篇"],["主张","实施"],[["土地平均分配","受环境限制"],["发展工商业","受环境限制"]]],
    110:["王室与商人",["商人","王室"],["动机","条件"],[["获取香料","航海技术"],["扩大势力","资金投入"]]],
    111:["早期殖民",["葡萄牙","西班牙"],["选看地区","当地方式"],[["非洲亚洲沿海","商站和要塞"],["美洲","掠夺金银"]]],
    112:["应对工业化",["思想家","工人"],["方式","关注"],[["提出方案","理想社会"],["罢工","工资与工时"]]],
    113:["战争与和平",["故事","创作"],["时间","性质"],[["拿破仑战争","艺术加工"],["19世纪后半期","文学创作"]]],
    114:["一战的范围",["作战","后勤"],["线索","说明"],[["欧洲外战事","战场扩展"],["殖民地动员","多地卷入"]]],
    115:["传说与继承",["禅让传说","世袭"],["原则","依据"],[["推举","贤能"],["宗族继承","血缘"]]],
    116:["天山南北",["北路","南路"],["先后","事件"],[["较先","准噶尔部"],["较后","大小和卓"]]],
    117:["纺织工人",["里昂","西里西亚"],["地区","行业"],[["法国","纺织"],["德意志","纺织"]]],
    118:["世贸组织",["谈判","争端解决"],["关注","所据"],[["约定规则","成员协商"],["举措是否相符","现有约定"]]],
    173:["借过与道歉",["想过去","碰掉物品"],["表达","行动"],[["请借过","等空当"],["对不起","帮忙捡起"]]],
    174:["一次学习记录","已完成题","已会的内容","错题记录","要练的地方","什么都学不会"],
    175:["语言与民族","家庭访谈","家里常用语","课堂观察","都说普通话","仅据语言定民族"],
    176:["城市职能",["北京","南京"],["范围","职能"],[["全国","首都"],["江苏省","省会"]]],
    177:["校史证据","校史记录","年份和事件","校训","共同追求","从校训定年"],
    178:["上学路",["走路","坐小汽车"],["场景","要求"],[["有人行道","走人行道"],["车内","系好安全带"]]],
    179:["不同民族的乐器",["马头琴","冬不拉"],["相关民族","共同点"],[["蒙古族","中华文化"],["哈萨克族","中华文化"]]],
    180:["圆明园","园林旧图","昔日布局","文献记载","遭受劫掠焚烧","仅凭遗址定年月"],
    181:["消费者选择","了解情况","自己决定",["询问规格价格","选择买或不买"]],
    182:["行为性质","校园记录","多次旷课","预防法条","不良行为","已构成犯罪"],
    183:["作品署名","作者","排版者",["选择署名方式","排版不等于创作"]],
    184:["义务教育","入学条件","费用",["免试入学","免学费杂费"]],
    185:["根本制度和根本法","制度","法律",["社会主义制度","宪法"]],
    186:["成绩与名次",["本人家长","他人"],["事项","权限"],[["自己的成绩","方便了解"],["全班成绩","不得公开"]]],
    187:["规范行为",["法律","道德"],["线索","作用"],[["国家制定认可","强制力保障"],["社会评价","内心认同"]]],
    188:["民事能力","享有权利","独立实施",["民事权利能力","民事行为能力"]],
    189:["十二岁学生",["示例范围内","超出范围"],["条件","处理"],[["纯获利益","可以独立"],["超过相适应范围","依法由代理人参与"]]],
    190:["信息与隐私",["个人信息","隐私"],["关注","例子"],[["识别个人","可识别照片"],["私人生活","私密空间"]]],
    191:["名誉与荣誉","名誉","荣誉",["社会评价","依法获得的荣誉"]],
    192:["联合国机构","大会","安理会",["全体会员国组成","和平安全首责"]],
    193:["受教育","权利","义务",["保障学习机会","依法完成学业"]],
    194:["选举方式",["县乡两级","省级"],["投票者","方式"],[["选民","直接选举"],["下一级人大","间接选举"]]],
    195:["国家立法",["全国人大","全国人大常委会"],["制定","出处线索"],[["基本法律","查全国人大记录"],["其他法律","查常委会记录"]]],
    196:["行政救济",["行政复议","行政诉讼"],["办理者","性质"],[["有权复议机关","行政复议"],["人民法院","司法审理"]]],
    197:["生态环境","获取信息","参与监督",["查公开监测结果","举报涉嫌污染"]],
    198:["全面依法治国","根本保证","人民立场",["坚持党的领导","依法保障权益"]],
    199:["文化保护",["中轴线","春节"],["线索","延续"],[["建筑道路","保护空间联系"],["传统活动","代代参与"]]],
    200:["三千孤儿入内蒙","接收档案","内蒙古接收","照护记录","牧民共同照顾","每个孩子的经历"],
    201:["共同富裕","家庭调查","物质生活","文化记录","精神生活","人人收入一样"],
    202:["升学调查",["课程材料","实践材料"],["查什么","核什么"],[["课程内容","兴趣相合"],["实践机会","发展目标"]]],
    203:["初心使命","中国人民","中华民族",["谋幸福","谋复兴"]],
    204:["中华文明","统一性","和平性",["多元一体","友好交往"]],
    205:["世贸组织","成员之间","日常买卖",["多边贸易规则问题","一般买卖纠纷"]],
    206:["岗位价值","服务记录","帮助解决问题","岗位说明","实际要求","仅凭制服评高低"],
    75:["元代中书省","腹里地区","许多其他地区",["直接管理","中书省"],["行省处理地方政务","区域行政"],"全国行政","中央和地方不可混为同一层级"]
  };


  // Historical change is discrete. Movement controls the reading order only.
  const tokens={
    17:'众回问榜',18:'农文工官',19:'书友众文',20:'官殿人农',21:'日址榜众',22:'工器农众',23:'官国文地',24:'令众船榜',25:'册众图国',26:'众文证册',27:'众官文回',28:'山图官令',29:'令证人官',30:'路友官图',31:'令缺书众',32:'书写文回',33:'众址人官',34:'文册令证',35:'文国书星',36:'器众船地',37:'日贸官众',38:'官商册居',39:'书文财众',40:'众官图人',41:'船榜人榜',42:'山居官众',43:'居日时众',44:'众令官文',45:'山址文证',46:'工机农贸',
    47:'众证国',48:'官殿址',49:'址众榜',50:'文众图',51:'日人文',52:'图山榜',53:'图路水',54:'址居众',55:'地众文',56:'众图榜',57:'船人文',58:'图址众',59:'众令商',60:'文农证',61:'友农众',62:'址官令',63:'写徽财',64:'众文证',65:'文地商',66:'船址国',67:'令众缺',
    68:'令址文',69:'册官证',70:'工财',71:'文人',72:'书写',73:'官人令',74:'国官居',75:'官文令图',76:'官山船',77:'官财人',78:'国图证',79:'殿众财',80:'令官人',81:'官图居',82:'殿众文',
    83:'册文',84:'回陶',85:'船榜',86:'居官',87:'陶册',88:'工人',89:'文机',90:'校学',91:'财时',92:'山官',93:'写书',94:'写册',95:'册日',96:'图商',97:'国农',98:'校学',99:'令众',100:'居文',101:'地日',
    102:'殿址殿路',103:'地日山日',104:'图国人众',105:'写书剧人',106:'画文写陶',107:'人商船令',108:'山殿山官',109:'农缺工缺',110:'贸船官财',111:'船贸图财',112:'书灯众时',113:'时人写书',114:'图地箱众',115:'众人居友',116:'山图山址',117:'图工址工',118:'文众庭册',
    173:'回人缺友',174:'表写',175:'居校',176:'图国图官',177:'日册',178:'路人车友',179:'人众友众',180:'画书',181:'商财',182:'日书',183:'写屏',184:'校财',185:'国册',186:'学证众缺',187:'文庭众心',188:'人书',189:'花人商友',190:'画问居心',191:'回徽',192:'地众',193:'校学',194:'人票官票',195:'书文册文',196:'官证庭文',197:'水回',198:'官众',199:'殿图花友',200:'文居',201:'财书',202:'书心工灯',203:'众国',204:'地友',205:'地商',206:'友文'
  };
  const paperStack=(x,y,id,j,k,active)=>at(x,y,
    at(0,0,b(-39,-34,76,69,sand,4),1,-6)+b(-39,-35,78,68,active?gold:paper,4,active?ochre:steel)+
    icon(tokens[id][2*j+k],0,-3,.78)+r(4,v=>l(-29+16*v,26,-19+16*v,26,soil,1.6)));
  const twoSides=(i,form)=>{
    const [name,x,y,z,w,common,limit]=facts[i],a=[x,y],v=[z,w],m=['逐组对照','只取共同点'];
    return [name+'。点两组画面选证据，再在行动与结果之间切换。拖动分界比较两组材料，检查概括遗漏了什么。',
      [C('组别',['左组','右组']),C('栏目',['行动','结果']),C('概括',m),R('对照线',0,100,50,'%')],(n,k,h,s)=>{
        const mark=32+2.96*s;
        const item=j=>{
          const x=j?275:85,selected=n===j,xx=v[j][k];
          const scene=form==='lives'?av(-31,68,j,0,.71,selected)+icon(tokens[i][2*j+k],22,65,.82):
            form==='records'?paperStack(0,66,i,j,k,selected):
            form==='places'?icon(tokens[i][2*j+k],0,56,.77)+p('M-55 82Q-8 73 57 89','none',teal,3)+d(j?41:-44,j?86:80,6,rose):
            form==='cycle'?d(0,62,30,j?sky:mint,steel)+icon(tokens[i][2*j+k],0,62,.82):'';
          return tap(0,j,at(x,0,tag(0,18,a[j],147,selected?gold:paper)+scene+
            tag(0,120,h?'待补差异':xx,156,h?paper:selected?mint:ivory)));
        };
        const board=form==='places'?nature():field(form==='records'?ivory:foam);
        return [board+item(0)+item(1)+tap(1,1-k,arrow(153,73,207,73,k?rose:teal)+tag(180,48,k?'结果':'行动',58))+
          drag(3,l(mark,74,mark,105,rose,3),2.96)+rail(3,s,0,100,149,32,296)+tap(2,1-h,tag(180,181,h?common:m[h],247,h?gold:paper)),
          (h?'只保留“'+common+'”会遗漏差异。':a[n]+'，'+v[n][0]+' → '+v[n][1]+'。')+
          '对照线指向'+a[s<50?0:1]+'一侧，'+(k?'结果':'行动')+'栏为“'+v[s<50?0:1][k]+'”。'+limit+'。'];
      }];
  };
  spec('lives',[17,19,21,22,32,35,39,43],i=>twoSides(i,'lives'));
  spec('records',[23,25,31,34,37,41,44,45],i=>twoSides(i,'records'));
  spec('places',[20,24,28,29,30,33,36,40,42],i=>twoSides(i,'places'));
  spec('scope',[26],()=>{
    const m=L('巴黎和会、对德和约、凡尔赛体系');
    return ['拖动范围框，把一份和约与多份和约形成的体系分开。点右栏核对会议与文书。',[R('范围',1,2,1,'级'),C('查阅',m)],(n,k)=>{
      return [field(ivory)+tap(1,0,box(10,8,337,42,k?paper:gold)+icon('众',55,30,.51)+T(194,34,'1919 年巴黎和会 · 商议战后安排',257))+
        arrow(179,51,179,73)+r(3,j=>tap(1,j?2:1,icon(j?'册':'文',64+115*j,101,.69)+T(64+115*j,142,['对德和约','其他和约','其他和约'][j],100)))+
        drag(0,b(10,71,106+230*(n-1),85,'none',9,teal,3)+d(116+230*(n-1),115,11,gold,deep),230)+tabs(1,k,m),
        '选中'+m[k]+'。'+['会议讨论战后安排。','《凡尔赛条约》主要处理对德问题。','涉及多份和约形成的秩序。'][k]+(n===1?'框内只有一份和约。':'大框表示多份和约。数量为示意。')];
    }];
  });
  spec('cycle',[38],i=>twoSides(i,'cycle'));
  spec('power',[18,27,46,75],i=>{
    const [title,x,y,z,w,common,rule]=facts[i],a=[x,y],m=[z,w],a0=L('左组、右组'),a1=L('行动、结果');
    return [title+'。点图上下切换主体与记录，拖动查读顺序，观察同一主题的两条材料为何需要分别解释。',
      [C('组别',a0),C('栏目',a1),R('查看层次',1,3,2,'层')],(n,k,h)=>{
        return [field()+tag(180,20,common,209)+r(2,j=>tap(0,j,at(89+181*j,0,l(91-181*j,34,0,53,steel,2)+tag(0,59,a[j],155,j===n?gold:paper)+
          (h>1?icon(tokens[i][2*j+k],0,97,.65):icon('问',0,97,.61))+
          tag(0,137,h>1?m[j][k]:'待查',158,h===3&&j===n?mint:paper))))+rail(2,h,1,3,180,27,108)+tabs(1,k,a1,180,163,188),
          '查'+a[n]+'的'+a1[k]+'。'+[ '先分清两条材料的对象。',m[n][k]+'。',m[n].join(' → ')+'。对照'+a[1-n]+'，'+m[1-n].join(' → ')+'。'][h-1]+rule+'。'];
      }];
  });



  const eventSteps=(i,form)=>{
    const [name,dates,events,records]=facts[i],fields=L('日期、事件');
    const tips={
      47:'协议与独立虽同年，须分别查证。',48:'1261 年曾收复都城，1453 年才是拜占庭帝国灭亡。',49:'西安事变和平解决与正式合作形成要分别标注。',50:'读协定、会议和形势，注意后续变化。',51:'12 月 4 日是每年纪念的月日。宣誓实行与誓词修订分别记年。',52:'挺进大别山标志战略进攻的展开，后续战役另记。',53:'转移前的失利和途中困难要分开。',54:'局部战役胜负与整体阶段的改变不是同一问题。',55:'辨认战争爆发、参战和签署协定所涉及的主体。',56:'欧洲战事展开前亚洲已有反侵略斗争。',57:'同一年可有受位与议会立法两件事。',58:'首都陷落后抵抗并未停止。',59:'加入获批与正式成为成员不是同一天。',60:'前两项是不同领域的法令，退出战争另有和约。',61:'图中只示发展顺序。1956 年指农业合作化基本完成。',62:'各地响应与新政权的成立、清朝结束分列。',63:'纪念性经济学奖设立于 1968 年，1969 年才首次颁发。',64:'宪章签署和生效要分开，生效标志组织正式成立。',65:'签署协定、开始运行和成员加入分属不同事件。',66:'南京解放与国家成立相隔数月。',67:'取消帝制不表示政局从此稳定。'
    };
    return [name+'。拖动调阅进度，点图查看各件记录，再试着遮住日期或事件字段。各格只表示记录顺序，间距不表示年数。',
      [R('调阅到第',1,3,2,'份'),C('查读记录',events,1),C('核对字段',fields),C('记录',['全页','遮住该栏'])],(n,k,h,g)=>{
        const active=k<n;
        const geometry=form==='journey'?nature():field(form==='records'?ivory:foam);
        const paths=form==='journey'?[[59,81],[180,61],[297,85]]:form==='treaty'?[[59,67],[180,83],[297,67]]:[[59,76],[180,76],[297,76]];
        const show=(j,label,v)=>j>=n?'未调阅':j===k&&h===v&&g?'待核':label;
        return [geometry+trail(paths,(n-1)*50,form==='journey'?rose:pine,3)+paths.map(([x,y],j)=>{
          const on=k===j,open=j<n;
          const source=form==='journey'?d(0,0,26,open?mint:paper,teal,1.6):form==='records'?b(-38,-32,76,64,paper,5,soil):p('M-31 -30H13L30 -14V31H-31Z',paper,steel,1.6);
          return tap(1,j,at(x,y,source+icon(open?tokens[i][j]:'问',0,0,.66))+
            tag(x,19,show(j,dates[j],0),111,on&&h===0?gold:paper)+tag(x,127,show(j,events[j],1),106,on&&h===1?gold:paper));
        }).join('')+rail(0,n,1,3,156,58,240)+tap(3,1-g,tag(180,184,active?(g?'点此恢复材料':records[k]):'继续向右调阅',276,active?mint:ivory)),
        '已调阅 '+n+' 份。'+(active?g?'缺少'+fields[h]+'，单凭另一栏不可确认配对。':dates[k]+' · '+events[k]+'。'+records[k]+'。':'所选记录在当前范围之外。')+tips[i]];
      }];
  };
  spec('eventTravel',[47,48,52,53,54,56,58,62,66],i=>eventSteps(i,'journey'));
  spec('eventLaw',[49,50,55,57,59,60,64,65],i=>eventSteps(i,'treaty'));
  spec('eventRecord',[51,61,63,67],i=>eventSteps(i,'records'));
  spec('govern',[68,69,73,74,76,77,78,79,80,81,82],i=>{
    const [name,source,fields,action,why,limit]=split(({
      68:'汉代监察|朝廷|刺史、地方官|代表朝廷巡视监察、处理地方政务|查巡察记录、查行政文书|监察地方不等于直接接管日常行政',
      69:'民族区域自治|国家统一领导|制度规定、自治地方|查宪法等文件、查具体建制文书|基本制度、实际实施|民族自治地方依法设置自治机关、行使自治权',
      73:'北宋中央控制|中央|军事、行政|削弱武将独立权力、重用文臣治理地方|军权调度、地方行政控制|两方面的联系及其协调问题需分别查证',
      74:'秦代地方治理|中央|人事、政令|任免主要地方官、统一政令传达|查任免、查执行|郡县长官由中央任免，不能仅凭称谓判断制度',
      76:'元代边疆机构|元朝中央|宣政院等、澎湖巡检司|西藏地方事务、澎湖和琉球|查管理机构、查管辖区域|注意元代材料中琉球指今台湾',
      77:'唐后期部分藩镇|地方节度使|兵财、任用|掌握军队与财赋、自行安排继任|调动资源受限、朝廷任免受限|这些是部分藩镇的情形，不能推广到所有地区',
      78:'唐与不同地区|唐朝中央|西域、东北地区|设安西和北庭都护府、册封大祚荣|职官管理、渤海郡王|设官与册封不能作为相同的治理形式',
      79:'商王与方国|部分臣服方国|财物、人力|向商王纳贡等、随商王出征|调动物力、调集人力|不是所有方国都同样服从',
      80:'地方任职来源|查继任规则|委任、世袭|由上级委派、依据宗族关系|看任命文书、查承袭记录|任职与继任两栏共同核实，不能凭地名推断',
      81:'元代行政|中书省|腹里、许多其他地区|中书省直接管辖、设置行省|中央直辖、地方行政|同一国家可以并存不同管理层次',
      82:'西周分封|周王与诸侯|授予、义务|授予地域人口、朝觐进贡等|诸侯当地统治、维系王室联系|王室力量减弱后，一些诸侯的地方自主性扩大'
    })[i]),a=L(fields),q=L(action),z=L(why);
    return [name+'。示意图按职责分支。点分支选择材料，再拖动进度追踪至相应记录，核对名称与职责能否连起来。',
      [C('材料',a),R('查读进度',0,100,70,'%'),C('连线',['原位置','互换记录'])],(n,k,h)=>{
        const j=h?1-n:n,target=225+86*j,points=[[63,67],[145,67],[225+n*86,67],[target,125]],[x,y]=sample(points,k);
        return [field()+tap(2,1-h,tag(180,18,source,239))+icon(tokens[i][0],63,67,.94)+
          r(2,v=>tap(0,v,at(225+v*86,0,d(0,67,26,n===v?gold:paper)+icon(tokens[i][1+v],0,67,.63)+T(0,41,a[v],83))))+
          trail([[93,67],[145,67],[199+n*86,67]],Math.min(100,k*1.5),pine,3)+arrow(225+n*86,95,target,133,h?rose:pine,2)+d(target,138,7,h?blush:mint,steel)+drag(1,d(x,y,8,gold,deep,2)+d(x,y,17,'transparent'),2.46)+
          T(100,113,k<33?'查主体':q[n],179)+T(99,143,k<66?'核对职责':z[j],174,h?rose:pine)+rail(1,k,0,100,180,26,145)+cycle(2,h,270,180,['原位置','互换记录'],151),
          '查读 '+k+'%。'+source+' → '+a[n]+' → '+q[n]+'。'+(k<66?'继续查证后续记录。':h?'“'+z[j]+'”错接，应对照“'+z[n]+'”。':z[n]+'。')+limit+'。'];
      }];
  });
  spec('criterion',[70,71,72],i=>{
    const [name,options,clue,scope,tips]=split(({
      70:'汉武帝的财政措施|盐铁、铸币|控制生产经营、收归主要铸币权|加强财政调度、统一币制|制度可能同时影响地方资源，不能把盐铁和铸币写成同一项措施',
      71:'选官依据|家世、分科考试|查家族背景、查考试表现|出身条件、考试途径|科举增加相对制度化途径，实际资格和机会还需分时代核实',
      72:'明代科举限制|内容范围、写作格式|规定经典与解释、八股文结构|影响研习范围、影响表达方式|既要看到考试标准相对统一，也要考察限制造成的影响'
    })[i]),a=L(options),z=L(clue),w=L(scope);
    return [name+'。拖动读页标记，在同一材料中切换观察侧面。点图比较另一项，判断现有证据能说明什么。',
      [C('选择',a),R('翻查层次',1,3,2,'层')],(n,k)=>{
        const layers=[a,z,w];
        return [field(ivory)+r(2,j=>tap(0,j,at(90+j*179,0,box(-81,9,162,131,j===n?mint:paper)+icon(tokens[i][j],0,52,1.08)+
          T(0,102,a[j],131)+T(0,129,k===1?'待查':layers[k-1][j],148))))+rail(1,k,1,3,175,31,137)+cycle(0,n,264,175,a,163),
          '选中'+a[n]+'，'+['先核对材料主题。',z[n]+'。',z[n]+'，'+w[n]+'。'][k-1]+tips+'。'];
      }];
  });



  const archive=(i,style)=>{
    const [caption,left,u,right,v,limit]=facts[i],a=[left,right],z=[u,v],g=L('并列、仅左页、仅右页');
    return [caption+'。点展品选择问题，拖动两页之间的标记取证。模拟缺页后，查读缺失的证据能否由另一页代替。',
      [C('问题',z),R('位置',0,100,28,'%'),C('可用页',g)],(n,k,h)=>{
        const focus=k<50?0:1,missing=h===2-focus,x=18+k*3.24;
        const evidence=j=>{
          const cx=92+j*176,hit=h!==2-j;
          const site=style==='gallery'?icon(tokens[i][j],0,66,1.11)+b(-48,93,96,6,soil,2):
            style==='letter'?at(-24,62,scroll(),.74,-4)+icon(tokens[i][j],25,65,.75,7):
            av(-20,72,j,0,.7,j===n)+icon(tokens[i][j],29,73,.64);
          return tap(0,j,at(cx,0,box(-82,7,164,117,n===j?mint:paper)+T(0,28,a[j],147)+
            (hit?site:missingTag())+T(0,117,hit?z[j]:'缺页',153,hit?deep:rose)));
        };
        const missingTag=()=>b(-46,47,92,42,blush,5)+l(-33,68,33,68,rose,4);
        return [field(ivory)+evidence(0)+evidence(1)+drag(1,b(x-10,33,20,69,'#2d86a323',3,lake),3.24)+rail(1,k,0,100,146,18,324)+tabs(2,h,g,182),
          '要查“'+z[n]+'”。'+(missing?a[focus]+'缺失。':a[focus]+'可支持“'+z[focus]+'”。')+
          (missing||focus!==n?'还需核对'+a[n]+'。':'材料已对上。')+'仅凭这组材料，不宜推出“'+limit+'”。'];
      }];
  };
  spec('sources',[83,85,89,91,177,182,200],i=>archive(i,'letter'));
  spec('objects',[84,86,87,180],i=>archive(i,'gallery'));
  spec('witness',[88,90,175,201,206],i=>archive(i,'speakers'));

  const partition=(i,scene)=>{
    const [caption,a,b0,z]=facts[i],names=[a,b0],m=L('第一份、第二份'),labels=['单独看','展开说明'];
    return [caption+'。点画面中的两处对象，切换记录查读。展开说明后，找出两组容易混淆的证据。',
      [C('侧面',names),C('对照资料',m,1),C('层次',labels)],(n,k,h)=>{
        const actor=j=>scene==='dialog'?av(-28,5,j,0,.86,j===k)+icon(tokens[i][j],21,4,.8):
          scene==='manuscript'?at(-15,1,book(j?teal:plum),.96,j?9:-9)+icon(tokens[i][j],19,5,.71):
          scene==='meeting'?icon('官',-21,-6,.8)+icon(tokens[i][j],21,8,.84):icon(tokens[i][j],0,0,1.11);
        return [(scene==='dialog'?nature():field(scene==='manuscript'?ivory:sky))+
          r(2,j=>tap(0,j,at(92+176*j,0,tag(0,21,names[j],149,n===j?gold:paper)+
            (scene==='dialog'?'':box(-65,40,130,70,j===n?mint:paper))+at(0,78,actor(j)))))+
          arrow(92+176*n,109,92+176*k,131,n===k?pine:rose)+
          r(2,j=>tap(1,j,tag(92+176*j,145,h?z[j]:m[j],160,j===k?gold:paper)))+
          cycle(2,h,180,181,labels,206),
          names[n]+' 对照 '+m[k]+'。'+(h?'该份记录写的是“'+z[k]+'”，对应'+names[k]+'。'+(n===k?'与当前选择一致。':'两条线索交叉，请重新核对。'):'先观察图示对象，再查资料。')];
      }];
  };
  spec('manuscript',[92,93,94,95,100,183],i=>partition(i,'manuscript'));
  spec('meeting',[96,97,99,101,185,192,198,203,205],i=>partition(i,'meeting'));
  spec('speakers',[98,181,184,188,191,193,197,204],i=>partition(i,'dialog'));

  const linkStudy=(i,style)=>{
    const [caption,a,m,fields]=facts[i],choices=L('同一行、同一列');
    const hint={
      102:'议和后并立格局延续，军事形势发生变化。',103:'传入时间与本土兴起时间分开。',104:'两个追求相互联系，分别回应不同问题。',107:'分别查议和、互市与出兵援朝的主体。',109:'主张不等于实际推行情况。',110:'动机说明为何行动，条件说明何以可能。',111:'葡萄牙在巴西也经营种植园，不能把一种做法推及全部地区。',112:'思想主张和实际工人抗争分开。',113:'历史背景不能代替作品写作年代。',114:'动员范围可大于直接战场。',115:'注意禅让属于传说材料。',116:'两地比较的相对时间与地理方位分开记录。',117:'共同产业不能代替两地不同的社会背景。',118:'制定约定与核对是否遵守现有约定有别。',
      176:'国家层面和一个省的范围不同。',187:'同一件事可以同时有两方面要求。',189:'仅讨论教材所给的条件，其他情况不从本例推出。',194:'选民投票和下一级人大选举是两种方式。',195:'全国人大闭会期间，对基本法律作部分补充和修改另有条件，须查完整教材说明。',196:'有些情形依法应先申请复议，不能据图判断具体个案。',199:'保护空间格局与保持代际参与所需的证据不同。',202:'两类教育同等重要，还要查后续发展路径。'
    }[i];
    return [caption+'。选择主题和栏目，点图切换参照。红线标出对比方向。画面用于建立联系，位置与距离不反映真实地图。',
      [C('主题',a),C('栏目',m),C('比较',choices,1)],(n,k,h)=>{
        const indices=[[n,k],[h?1-n:n,h?k:1-k]];
        const route=style==='connection',vote=style==='offices';
        const art=(j,v)=>{
          const [row,col]=indices[j],key=tokens[i][2*row+col];
          return tap(2,1-h,at(89+181*j,0,tag(0,18,a[row],155,j?mint:gold)+
            (route?r(4,m=>tree(-44+31*m,92-13*sin(40*m),.53))+icon(key,0,64,.84):
             vote?av(-34,74,j,0,.76,true)+icon(key,23,67,.79)+b(-55,92,114,6,soil):
             paperStack(0,68,i,row,col,j===0))+
            T(0,123,m[col],149)+tag(0,145,fields[row][col],160,j?paper:ivory)));
        };
        return [(route?nature():field(vote?sky:foam))+art(0)+art(1)+arrow(140,77,213,77,rose,3)+
          (h?l(145,85,209,85,rose,1,'3 3'):'')+tabs(0,n,a,182,4,221)+cycle(1,k,290,182,m,121),
          choices[h]+'。'+indices.map(([j,v])=>a[j]+' · '+m[v]+'为“'+fields[j][v]+'”').join('，')+'。'+hint];
      }];
  };
  spec('connection',[102,103,107,110,111,114,116,117,176,199],i=>linkStudy(i,'connection'));
  spec('offices',[104,112,115,118,187,189,194,195,196],i=>linkStudy(i,'offices'));
  spec('papers',[109,113,202],i=>linkStudy(i,'documents'));



  const silentInstrument=(which,x,y,scale)=>at(x,y,which?
    oval(0,19,18,29,sand,soil,2)+l(0,-5,0,-49,soil,7)+r(8,j=>l(-4,-42+5*j,4,-42+5*j,ink,1))+
      d(0,15,5,soil)+l(-9,33,9,33,deep,2)+p('M-3 34L-2 -48M3 34L2 -48','none',ivory):
    p('M-15 -6H15L21 30H-21Z',sand,soil,2)+l(0,-5,0,-40,soil,7)+p('M0 -39L-6 -51L-14 -43L-8 -42L-8 -35H0Z',soil)+
      l(-11,21,11,21,deep,2)+p('M-3 27V-38M3 27V-38','none',ivory)+l(28,31,36,-29,soil,2),scale,which?18:-7);
  const sourceIllustration=(i,n)=>{
    if(i===179)return silentInstrument(n,0,0,.92);
    if(i===105)return n?at(0,0,stage(),1.25):at(0,0,b(-38,-39,76,79,sand,3,soil)+r(5,j=>l(-27,-26+13*j,[17,29,5,22,14][j],-26+13*j,soil,4)));
    if(i===108)return p('M-66 36L-46 -23L-21 -37L30 -35L63 32Z',n?steel:sand,soil)+r(3,j=>at(-26+26*j,18,b(-10,-27,20,27,soil,6)+d(0,-19,4,sand)+oval(0,-8,6,8,sand),j===1?1.41:1));
    return n?b(-50,-33,100,66,sand,9,soil)+r(13,j=>at(-36+18*(j%5),-20+20*Math.floor(j/5),p('M-5 -4H5L0 5Z',soil),1,j*90)):
      b(-51,-33,102,66,ivory,2,soil)+p('M-37 13Q-25 0 -26 -10Q-19 -20 -12 -11L-5 -6L-20 -5Q-16 11 -29 16Z',teal,deep)+d(18,-10,9,gold,soil)+r(3,j=>l(6,7+j*5,32,7+j*5,steel,2));
  };
  spec('artifact',[105,106,108,179],i=>{
    const [title,a,z,fields]=facts[i],m=L('同一行、同一列');
    const notes=({105:'长短线只表示形式线索，舞台表示杂剧。元曲还包括散曲。',106:'图形只表示材料特点，不是可释读的原文。',108:'造像为示意，地点应依据位置材料，不能只按外形推断。',179:'乐器示意不发声。两种乐器都体现中华文化的丰富性。'})[i];
    return [title+'。点左右图选择材料，拖动倍率尺查看不同细节，再按指定方向对照。'+notes,
      [C('对象',a),C('栏目',z),C('比较',m,1),R('局部放大',1,3,1,'倍')],(n,k,h,s)=>{
        return [field(ivory)+r(2,j=>tap(0,j,at(91+178*j,0,tag(0,19,a[j],143,n===j?gold:paper)+
          lens('object-'+i+'-'+j,0,87,48,at(0,0,sourceIllustration(i,j),n===j?s:1),paper)+
          T(0,158,fields[j][k],164,n===j?pine:deep))))+
          rail(3,s,1,3,182,27,128)+cycle(2,h,269,182,m,143),
          a[n]+' · '+z[k]+'，'+fields[n][k]+'。'+m[h]+'还可看到'+(h?a[1-n]+'的'+z[k]+'为'+fields[1-n][k]:a[n]+'的'+z[1-k]+'为'+fields[n][1-k])+'。放大 '+s+' 倍。'+notes];
      }];
  });
  spec('walk',[173,178],i=>{
    const a=i===173?['借过','碰掉物品']:['步行','乘车'],z=i===173?['先开口','再行动']:['找位置','看要求'];
    return ['点画面选择上学路上的情形，拖动圆点回放两个时刻。按老师提供的情境讨论。',[C('情境',a),R('回放',0,100,25,'%')],(n,k)=>{
      const u=k/100,late=k>=50;
      const bag=()=>at(167,135-u*43,book(plum),.56,48-48*u);
      const hall=b(9,77,342,73,sky)+b(9,134,342,16,steel)+r(6,j=>b(18+56*j,52,43,21,paper))+
        av(226+(!n?u*50:0),105,0,0,1)+av(n?107+45*u:69+104*Math.max(0,u-.5),98+14*n*(1-u),1,0,1,true)+(n?bag():'')+
        cloud(102,37,138,n?'对不起':'请借过');
      const road=p('M0 113H360V153H0Z',steel)+l(7,135,352,135,paper,3,'19 13')+b(0,83,360,29,sand,2)+av(56+239*u,82,1,0,.78);
      const seatMap=b(41,24,280,116,sky,14,steel,3)+b(124,42,112,92,lake,8)+av(180,98,1,0,1.28)+l(130,44,130+96*u,44+82*u,deep,9)+l(130,44,130+96*u,44+82*u,steel,4);
      const rule=i===173?n?late?'帮着捡起物品':'先说对不起':late?'让出空当再走':'先说请借过':n?late?'按规定系好安全带':'坐在车内':late?'走人行道':'找到人行道';
      return [nature()+tap(0,1-n,i===173?hall:n?seatMap:road)+tag(182,148,rule,196)+rail(1,k,0,100,179),
        a[n]+'，'+z[+late]+'。'+rule+'。'+(i===173?'说的话还得和实际行动配合。':'不同出行方式有各自的要求。')];
      }];
  });
  spec('report',[174,186],i=>{
    const q=i===174?['本次会做','再练一练']:['本人和家长','其他人'];
    return ['用六道虚构练习的结果演示。图中没有任何真实成绩或个人信息。点题格调整本次记录，再切换观察条件。',
      [R('会做',0,6,4,'题'),C(i===174?'查看':'视角',q)],(n,k)=>{
        const hidden=i===186&&k;
        return [field()+windowBox(12,8,336,137,hidden?'校内记录 · 不公开':'个人练习 · 示例',r(6,j=>tap(0,n===j+1?j:j+1,
          at(33+54*j,0,b(-23,34,46,67,hidden?sky:j<n?mint:blush,6)+T(0,58,'题 '+(j+1),42)+
            (hidden?b(-13,70,26,17,steel,3):tick(0,80,j<n,j<n?pine:rose)))))+
          T(168,129,hidden?'只供本人和家长了解':i===174&&k?'待练 '+(6-n)+' 题':'本次会做 '+n+' 题',273))+
          rail(0,n,0,6,178,25,121)+cycle(1,k,264,178,q,158),
          hidden?'其他人视角不显示个人记录。模拟输入只用于修改虚构示例。':'本次会做 '+n+' 题，还有 '+(6-n)+' 题可核对。'+
          (i===174?'这次记录只能说明本次表现，不能给自己贴标签。':'了解本人的成绩与把全班成绩公开是两种权限。')];
      }];
  });
  spec('overlap',[190],()=>{
    const a=['不能识别','能识别'],m=['一般内容','私密内容'];
    return ['只用抽象标签，不输入真实资料。分别点圆圈切换识别性与私密性，想一想两种保护范围为什么可能重叠。',[C('个人识别',a,1),C('内容性质',m,1)],(n,k)=>{
      const x=n?k?180:98:k?262:24,y=n||k?86:149;
      return [field(ivory)+tap(0,1-n,d(132,84,69,'#399f9f6e',pine,n?3:1.2)+T(99,68,'可识别',81))+
        tap(1,1-k,d(228,84,69,'#d897c77a',plum,k?3:1.2)+T(261,68,'私密',74))+
        d(x,y,11,gold,deep,2)+cycle(0,n,91,181,a,148)+cycle(1,k,268,181,m,148),
        a[n]+'，'+m[k]+'。'+(n?k?'可以同时涉及个人信息和隐私。':'能识别个人的信息不一定属于隐私。':k?'尊重私密空间还涉及私人生活安宁。':'本图没有标出这两种特征。')+'这只是课内概念比较。'];
      }];
  });


  const lessons=[
    [1,"it.share-a-learning-resource-with-access-and-purpose","分享学习资源时说明用途并检查伙伴能否打开","自己的设备看得见文件，不保证另一人的账号可打开。分享要兼顾使用范围、必要的权限，以及伙伴应查看哪一部分。","义务教育信息科技教学指南（国家平台） · 三年级全一册 · 在线学习与生活（资料 3 年级） 教学指南印刷第 89 页（平台阅读第 90 页） "],
    [2,"it.distinguish-product-feedback-from-teamwork-feedback","按作品效果和合作过程分别收集评价","作品投票可以描述读者偏好，不能直接说明是谁完成了查找、编辑或复核。评价合作时要对照分工和实际交付，评价作品时要看读者能否理解和使用具体内容。","义务教育信息科技教学指南（国家平台） · 三年级全一册 · 在线学习与生活（资料 3 年级） 教学指南印刷第105页（平台原图第106页）"],
    [3,"it.evaluate-a-study-method-with-a-transfer-check","用独立完成学习任务的结果检验数字学习方法","先写清要学会做什么，再选相近难度、没有练过的任务观察成效。观看次数、在线时长可以描述使用过程，单凭这些记录推不出掌握程度。","义务教育信息科技教学指南（国家平台） · 七年级全一册 · 互联网应用与创新（资料 7 年级） 教学指南印刷第 110 页（阅读器第 111 页） "],
    [4,"it.select-an-online-collection-by-format-and-use-rights","按素材形式和使用说明选择线上资源平台","知道作品缺什么，再选能提供该类资源、来源明确的平台。资料可听、可看，与能够下载、剪辑或公开展示是不同的使用条件。","义务教育信息科技教学指南（国家平台） · 三年级全一册 · 在线学习与生活（资料 3 年级） 教学指南印刷第 47 页（平台阅读第 48 页） "],
    [5,"it.assemble-a-traceable-evidence-set-for-a-group-inquiry","把小组探究资料加工成可回查的证据集","一组原照片、观察表和文字资料可以共同回答一个问题。给摘录保留来源和适用条件，把原件与自己的判断分开，伙伴就能回去检查某句话的依据。","人教／鄂教版小学科学 · 五年级上册（资料 5 年级） 印刷第102页（国家平台第107图）"],
    [6,"it.recognize-maintenance-control-in-an-online-service","从维护情境解释自主可控技术的作用","关键技术、维护工具和必要权限掌握在负责服务的一方手里，发生变化时才更有条件检查和修复。能自行维护仍须测试更新、按规则使用。","义务教育信息科技教学指南（国家平台） · 三年级全一册 · 在线学习与生活（资料 3 年级） 教学指南印刷第 120 页（平台阅读第 121 页） "],
    [7,"it.check-local-maintenance-and-recovery-options","用维护与恢复能力判断系统是否可控","自主可控体现在关键设置和运行状态可以掌握，出现问题时有人员能诊断、修正和恢复。仅凭产地、标志或是否联网，都得不出这种能力已具备的结论。","义务教育信息科技教学指南（国家平台） · 六年级全一册 · 过程与控制（资料 6 年级） 教学指南印刷第 128 页（平台阅读第 129 页） "],
    [8,"it.explain-how-an-original-method-supports-long-term-development","用可检验的新方法说明原始创新的长期价值","重大问题常需要长期研究。分清谁提出了什么新方法、它解决了哪个旧办法处理不好的问题、哪些验证支持继续使用。一次演示、品牌归属或传播次数都不能单独证明原创贡献或长期效果。","义务教育信息科技教学指南（国家平台） · 八年级全一册 · 物联网实践与探索（资料 8 年级） 印刷第148页，查阅自主研发技术，分析北斗授时如何解决系统时钟依赖问题，并联系后续应用"],
    [9,"it.trace-the-handoff-from-research-to-service-trial","对照研究、试制和现场试用的交接证据","研究人员可说明方法在哪些条件下有效，开发方要把方法接到真实流程，使用方要核对现场结果并报告失败。角色可以重叠，每一步需要的证据各有用途。","义务教育信息科技教学指南（国家平台） · 人工智能与智慧社会（人工智能专册）（资料 9 年级） 教学指南印刷第 122 页（阅读器第 123 页）"],
    [10,"it.distinguish-automating-a-task-from-replacing-a-role","从工作环节判断自动化改变了哪些职责","一个岗位含多种任务。工具完成其中一项，只能说明这一步可以改变；交付责任、与人协商、异常处置及新增的核验工作也要查看。","义务教育信息科技教学指南（国家平台） · 人工智能与智慧社会（人工智能专册）（资料 9 年级） 教学指南印刷第 131 页（阅读器第 132 页）"],
    [11,"it.assess-maintenance-dependencies-and-permission-to-replace-a-module","根据接口资料和许可评估模块能否持续维护","一次接通能说明当时的连接结果。要继续使用数据和替代组件，还要查接口约定、说明的可获得性和迁移许可。","义务教育信息科技教学指南（国家平台） · 八年级全一册 · 物联网实践与探索（资料 8 年级） 教学指南印刷第 148 页（阅读器第 149 页） "],
    [12,"it.publish-page-with-portable-assets","发布网页时核对正文、图像资源与访问权限","页面正文可引用单独保存的图片、声音等资源。只有资源位置和阅读权限对目标读者有效，发布后的页面才能正确呈现。","义务教育信息科技教学指南（国家平台） · 七年级全一册 · 互联网应用与创新（资料 7 年级） 教学指南印刷第101页（平台原图第102页）"],
    [13,"it.check-qr-readability-and-destination","分别检查二维码能否读取、所指内容是否可信","有些二维码把恢复数据所需的额外信息一起编码，小块破损后仍有可能还原。还原出的地址可能指向任何人设置的页面。访问前要用发布单位提供的地址或入口核对去向。","义务教育信息科技教学指南（国家平台） · 四年级全一册 · 数据与编码（资料 4 年级） 教学指南印刷第 38 页（平台阅读第 39 页） "],
    [14,"it.test-data-portability-before-retiring-a-tool","检查资料能否自主导出并在替代工具中复原","使用工具要看关键资料能否按约定被保管者取回、迁移与核验。保留可识别的格式和字段说明，维护方变动时才有条件继续管理数据。","义务教育信息科技教学指南（国家平台） · 四年级全一册 · 数据与编码（资料 4 年级） 教学指南印刷第 79 页（平台阅读第 80 页）"],
    [15,"it.revise-a-digital-artifact-against-audience-tests","用使用者的反馈检验并修订数字作品","保存先前的作品和别人实际使用时的反馈，改动与困难直接相关的环节。让同伴再次尝试原任务，并检查原本可用的内容。","人教／鄂教版小学科学 · 五年级上册（资料 5 年级） 印刷第103页（国家平台第108图）"],
    [16,"it.evaluate-an-ai-development-claim-with-testable-assumptions","用已能验证的功能和待检验条件评价智能技术的发展设想","一次演示只说明它在演示条件下做了什么。若要用于更广情境，就要说明新条件、可比较的结果和出错后的处置，才能判断一种发展方向是否可行。","义务教育信息科技教学指南（国家平台） · 人工智能与智慧社会（人工智能专册）（资料 9 年级） 教学指南印刷第 13 页（阅读器第 14 页）"],
    [17,"history.boxer-movement-social-context-and-limits","在历史语境中辨认义和团的反帝行动和局限","十九世纪末侵略加剧，义和团运动在一些地区兴起，具有反帝性质，也出现盲目排外等局限。理解口号、地方行动和清政府态度，需定位特定阶段并查具体材料。","统编版 · 八年级上册（资料适用 8 年级） 印刷第 39 页 "],
    [18,"history.cardenas-agrarian-reform-and-oil-nationalization","把卡德纳斯的土地改革与石油国有化分背景、措施和影响比较","20世纪30年代墨西哥卡德纳斯政府推动土地改革，将土地分配给农民团体等。1938年石油产业征收改变外国石油公司控制的格局。这些措施分别涉及土地不平等和经济主权。","统编版（2018年审定） · 九年级下册（资料适用 9 年级） 印刷第 55 页 "],
    [19,"history.china-modern-ledger-study-group","将学说研究团体与早期组织分列","教材把学说研究会的成立与上海共产党早期组织的建立分别叙述。","统编版 · 八年级上册（资料适用 8 年级） 教材第 71 页（PDF 文件第 76 页）"],
    [20,"history.early-tang-founding-and-zhenguan","区分唐朝建立与贞观政策的历史阶段","618年李渊建立唐朝。唐太宗李世民在贞观年间重视纳谏、选用人才、改善部分行政与法律制度，并推动生产恢复。讨论贞观之治要用制度和社会变化共同说明。","统编版 · 七年级下册（资料适用 7 年级） 印刷第 9 页 "],
    [21,"history.early-uprisings-and-huanghuagang-memory","按时空辨认武昌起义前的革命实践与社会反响","中国同盟会成立前后，各地革命者开展多次反清活动。萍浏醴起义、安庆和绍兴起义以及1911年广州黄花岗起义等发生在不同地方。个别起义失利仍可能引起后续关注，需从当时的材料核查影响。","统编版 · 八年级上册（资料适用 8 年级） 印刷第 138 页 "],
    [22,"history.evaluate-century-historical-lessons-across-periods","用不同时期的具体选择说明历史经验","2021年通过的第三个历史决议回顾党百年奋斗的重大成就和历史经验。讨论一条经验，可以对照两个时期面临的问题、采取的举措和可核实的结果，指出两者共有的做法，并保留时代差别。","统编版 · 八年级下册（资料适用 8 年级） 印刷第 131 页 "],
    [23,"history.founding-significance-sovereignty-and-world-context","用国内外证据分层解释新中国成立的历史意义","中华人民共和国的成立开启中国现代史的新阶段，实现民族独立和人民解放。新政权建立、国家自主开展外交以及后来各地制度的实际变化，可用于研究其不同方面的影响。国际报道和外交文件可为研究这一事件的世界意义提供证据。","统编版 · 八年级下册（资料适用 8 年级） 印刷第 6 页 "],
    [24,"history.lin-zexu-and-humen-public-ban","定位林则徐禁烟和虎门销烟的历史作用","清政府派林则徐到广东查禁鸦片。1839年，林则徐主持虎门销烟。此事反映中国反对鸦片走私的努力。英国后来发动战争，要结合英国的贸易目的、势力扩张和当时交涉理解。","统编版 · 八年级上册（资料适用 8 年级） 印刷第 6 页 "],
    [25,"history.nanjing-government-constituency-and-territorial-claim","区分南京国民政府的政治性质与形式上的统一","1927年南京国民政府的建立与国民党内反动集团背叛国民革命相联系。1928年底东北易帜反映的是名义上的政治归属。判断一个政权的政治性质，要看它维护哪些群体的利益以及采取了什么政策。","统编版 · 八年级上册（资料适用 8 年级） 印刷第 82 页 "],
    [26,"history.paris-peace-conference-and-versailles-system-scope","区分巴黎和会、对德和约与凡尔赛体系的范围","1919年巴黎和会讨论战后安排。《凡尔赛条约》主要处理对德问题，另有与其他战败国签订的和约，共同塑造战后欧洲等地的秩序。和会、单个条约与整个体系的范围各不相同。","统编版（2018年审定） · 九年级下册（资料适用 9 年级） 印刷第 46 页 "],
    [27,"history.political-consultation-and-npc-institutional-distinction","用1954年前后文件比较人民政协职能的连续与变化","1949年人民政协第一届全体会议代行全国人大职权。1954年全国人大召开后，人民政协不再代行这一职权，继续在政治协商等方面发挥作用。中国共产党领导的多党合作和政治协商制度是我国的一项基本政治制度。","统编版 · 八年级下册（资料适用 8 年级） 印刷第 24 页 "],
    [28,"history.qing-northwest-governance-and-yili","用不同地区与机构解释清朝巩固西北边疆","清朝先后应对准噶尔部势力活动和天山南部的大、小和卓叛乱，随后设置伊犁将军，统辖新疆地区相关军政事务。解释过程需要分清天山南北的地理、历史阶段和后续行政措施。","统编版 · 七年级下册（资料适用 7 年级） 印刷第 106 页 "],
    [29,"history.r844.007","清朝册封与设置驻藏大臣","清朝中央政府先后册封达赖和班禅。1727年，清朝开始设置驻藏大臣，代表中央政府在西藏地方履行职责。册封和派驻官员体现了不同的治理措施。","本组为原创练习，未使用教材题号。 课标印刷第14页"],
    [30,"history.r846.003","西域都护的设置","公元前60年，西汉设置西域都护，管理西域事务，标志着西域正式归属中央政权。张骞出使西域加强了双方联系，设置专门职务则体现了中央的直接管理。","本组为原创练习，未使用教材题号。 课标印刷第13页"],
    [31,"history.r846.015","戊戌政变与维新措施的命运","1898年，光绪帝颁布变法诏令。慈禧太后等发动政变，光绪帝遭到囚禁，谭嗣同等六人遇害。新政措施大多被废除，维新思想却继续产生影响。","本组为原创练习，未使用教材题号。 课标印刷第19页"],
    [32,"history.r846.016","鲁迅与《狂人日记》","1918年，鲁迅在《新青年》发表白话小说《狂人日记》。作品借狂人的眼光揭露封建礼教对人的束缚，把文学形式的革新与思想批判结合起来。","本组为原创练习，未使用教材题号。 课标印刷第19页"],
    [33,"history.r847.017","秦亡后的楚汉之争","秦朝灭亡以后，项羽和刘邦为争夺统治权展开战争。刘邦重视用人和争取民心，最终获胜，于公元前202年建立西汉。倒秦与争夺天下是前后不同的阶段。","本组为原创练习，未使用教材题号。 课标印刷第13页"],
    [34,"history.r847.050","日本提出“二十一条”与袁世凯政府交涉","第一次世界大战期间，日本乘欧洲列强忙于战争，向袁世凯政府提出“二十一条”，企图扩大在华权益。1915年袁世凯政府接受了其中大部分要求。","本组为原创练习，未使用教材题号。 课标印刷第19页"],
    [35,"history.r847.052","中共二大与民主革命纲领","1922年，中共二大在上海召开，明确提出反帝反封建的民主革命纲领。争取民族独立、建立真正的民主共和国是当时的革命任务，实现共产主义是党的最高纲领。","本组为原创练习，未使用教材题号。 课标印刷第20页"],
    [36,"history.r847.077","中国参加联合国维和与海上护航","中国派出人员参加联合国维和行动，承担工程、医疗等任务。2008年起，中国海军赴亚丁湾、索马里海域执行护航任务，保护船舶航行安全。不同合作行动有各自的任务安排。","本组为原创练习，未使用教材题号。 课标印刷第24页"],
    [37,"history.r847.078","亚太经合组织与上海合作组织","1991年中国加入亚太经合组织，参与区域经济合作。2001年，中国等六国在上海宣布成立上海合作组织，推动成员国在安全、经济等领域合作。加入现有机构和参与创建新机构是两种不同经历。","本组为原创练习，未使用教材题号。 课标印刷第24页"],
    [38,"history.r847.105","美国从邦联走向联邦","独立战争后，美国早期邦联的中央权力有限，征税和协调各州贸易面临困难。1787年宪法确立联邦制，加强联邦政府的权力，同时让各州保留一定自治权。","本组为原创练习，未使用教材题号。 课标印刷第32页"],
    [39,"history.r847.107","拿破仑对外战争的双重影响","拿破仑战争把法国革命后的一些法律制度传播到其他地区，也给被占领地区带来掠夺和战争负担，引发反抗。1812年远征俄国受挫，1815年滑铁卢战败，拿破仑统治结束。","本组为原创练习，未使用教材题号。 课标印刷第32页"],
    [40,"history.r848.007","从春秋争霸到战国兼并","春秋时期，强国常以召集诸侯会盟来确立霸主地位。战国时期，列国争夺土地和人口，兼并战争加剧。公元前260年秦军在长平重创赵军，削弱了秦统一道路上的劲敌。","本组为原创练习，未使用教材题号。 课标印刷第12页"],
    [41,"history.r848.027","第二次鸦片战争的扩张要求与出兵借口","鸦片战争后，西方列强试图通过修约扩大在华特权，遭清政府拒绝。1856年，英国借“亚罗号事件”发动第二次鸦片战争。法国借“马神甫事件”参战。两国借用的事件不同，扩大权益的企图相近。","本组为原创练习，未使用教材题号。 课标印刷第19页"],
    [42,"history.r848.034","瑞金与中华苏维埃共和国临时中央政府","1931年冬，中华苏维埃第一次全国代表大会在江西瑞金召开，宣布成立中华苏维埃共和国临时中央政府。农村革命根据地的发展，为中国共产党开展政权建设提供了条件。","本组为原创练习，未使用教材题号。 课标印刷第20页"],
    [43,"history.r848.035","淞沪会战与日军速胜企图的破灭","1937年淞沪会战中，中国守军在上海及周边地区持续抵抗约三个月。11月上海失陷，但日军未能按预想迅速迫使中国屈服。会战体现了中国军民坚持抵抗的决心。","本组为原创练习，未使用教材题号。 课标印刷第20页"],
    [44,"history.r848.066","意大利与日本法西斯势力掌权的不同途径","1922年，墨索里尼领导的意大利法西斯党借向罗马进军夺取政权。日本法西斯势力则以军部为核心，1936年受军部控制的广田弘毅上台组阁，日本建立法西斯专政。","本组为原创练习，未使用教材题号。 课标印刷第36页"],
    [45,"history.sino-french-war-local-results-and-diplomacy","区分中法战争的地区战况与最后议约","中法战争中，中国在东南沿海和中越边境面临法国侵略。冯子材等在镇南关取得胜利，台湾军民也抵抗法军侵扰。清政府后来同法国签订条约。地方作战结果、双方谈判和最后条款不能混成同一判断。","统编版 · 八年级上册（资料适用 8 年级） 印刷第 138 页 "],
    [46,"history.transition-period-industrialization-and-transformation","用过渡时期总路线区分工业化与生产关系改造","20世纪50年代初国民经济恢复。中共提出过渡时期总路线，逐步实现国家的社会主义工业化，并逐步改造农业、手工业和资本主义工商业。“一化”涉及生产能力与工业体系，“三改”涉及经济组织和所有制。","统编版 · 八年级下册（资料适用 8 年级） 印刷第 18 页 "],
    [47,"history.algerian-independence-and-decolonization-paths","用阿尔及利亚与其他非洲案例认识去殖民化路径差异","阿尔及利亚争取摆脱法国殖民统治，经过长期斗争和谈判，于1962年独立。去殖民化可经过不同途径，宣告独立和建国后处理经济社会问题应分别考查。","统编版（2018年审定） · 九年级下册（资料适用 9 年级） 印刷第 88 页 "],
    [48,"history.byzantium-crises-1204-and-1453-timeline","用1204年和1453年材料区分拜占庭不同时期的危机","1204年十字军占领君士坦丁堡，拜占庭统治随后在部分地区延续，1261年收复都城。1453年奥斯曼军队攻占君士坦丁堡，拜占庭帝国灭亡。比较时需注明占领者、时段和是否恢复。","统编版 · 九年级上册（资料适用 9 年级） 印刷第 48 页 "],
    [49,"history.china-modern-ledger-peace","把西安事变和平解决与合作正式形成分开","书页由当时的抗日呼声讲到西安事变和平解决所带来的时局转变。","统编版 · 八年级上册（资料适用 8 年级） 教材第 100 页（PDF 文件第 105 页）"],
    [50,"history.china-modern-ledger-two-years","用年表分清重庆谈判和政治协商会议","第七单元将谈判、政治协商会议及全面内战爆发分别列入时间轴。","统编版 · 八年级上册（资料适用 8 年级） 教材第 118 页（PDF 文件第 123 页）"],
    [51,"history.constitutional-events-calendar","分别标注国家宪法日、宣誓实施与誓词修订","本页把每年的纪念日与不同年份的制度变化并列。国家宪法日的月日、开始实行宣誓的年份和修订誓词的年份需要分栏。","统编版 · 八年级下册（资料适用 8 年级） 印刷第 113 页 "],
    [52,"history.dabie-mountains-and-strategic-offensive","用1947年史事辨认人民解放军转入战略进攻","1947年夏，刘伯承、邓小平率部进入大别山地区，人民解放军战略进攻由此展开。其他战场也相继转入进攻。一次行动的阶段意义，应结合后续多地变化考察。","统编版 · 八年级上册（资料适用 8 年级） 印刷第 140 页 "],
    [53,"history.fifth-encirclement-and-long-march-beginning","从根据地危机解释中央红军开始战略转移","中央红军此前多次抵抗国民党军进攻。第五次反“围剿”失利后，中央红军于1934年10月从中央革命根据地出发进行战略转移，长征开始。湘江战事等过程反映转移初期面对的困难。","统编版 · 八年级上册（资料适用 8 年级） 印刷第 89 页 "],
    [54,"history.frontal-resistance-and-war-phases","给正面战场的主要会战和抗战阶段定位","1937年平型关战斗沉重打击日军，1938年台儿庄战役取得重要胜利。武汉、广州失守后，抗战进入战略相持阶段。后来还有长沙会战等抵抗。用各时段材料可分别说明军民抵抗、局部结果和整体战局。","统编版 · 八年级上册（资料适用 8 年级） 印刷第 140 页 "],
    [55,"history.korean-war-entry-and-armistice-timeline","用时间轴辨认抗美援朝的背景、出兵与停战","1950年6月朝鲜战争爆发。美国进行武装干涉，战火扩大并威胁中国边境。中国人民志愿军于1950年10月入朝参战。1953年7月，《关于朝鲜军事停战的协定》签署。从战争发展到停战，应按事件参与方和产生的文书分别定位。","统编版 · 八年级下册（资料适用 8 年级） 印刷第 12 页 "],
    [56,"history.r844.019","德国突袭波兰与第二次世界大战全面爆发","1939年9月1日德国突袭波兰，9月3日英国、法国对德国宣战，第二次世界大战全面爆发。在此之前，中国等国已在亚洲抗击法西斯侵略。","本组为原创练习，未使用教材题号。 课标印刷第36页"],
    [57,"history.r845.020","英国光荣革命与王位更替","1688年，威廉应邀率军在英国登陆，詹姆士二世出逃。这场政变史称光荣革命。1689年，威廉和玛丽共同接受王位。同年，英国议会通过《权利法案》，限制王权，巩固议会地位。","本组为原创练习，未使用教材题号。 课标印刷第32页"],
    [58,"history.r845.022","意大利侵略埃塞俄比亚","1935年，意大利法西斯政权发动侵略埃塞俄比亚的战争，次年占领其首都亚的斯亚贝巴。埃塞俄比亚人民继续抵抗。这场侵略是二战全面爆发前法西斯扩张的重要事例。","本组为原创练习，未使用教材题号。 课标印刷第36页"],
    [59,"history.r847.079","中国加入世界贸易组织","经过长期谈判，2001年11月世界贸易组织部长级会议批准中国加入。12月11日，中国正式成为成员。加入世界贸易组织标志中国对外开放进入新阶段。","本组为原创练习，未使用教材题号。 课标印刷第24页"],
    [60,"history.r847.117","十月革命后的和平法令与土地法令","十月革命后，苏维埃政权通过和平法令和土地法令，提出结束战争、废除地主土地所有制等主张。1918年，苏俄签订《布列斯特和约》，退出第一次世界大战。","本组为原创练习，未使用教材题号。 课标印刷第36页"],
    [61,"history.r848.040","从互助组到农业生产合作社","农业合作化采取自愿互利、典型示范和逐步推广的办法，经历农业互助组、初级农业生产合作社和高级农业生产合作社三个阶段。1956年，农业合作化基本完成。","本组为原创练习，未使用教材题号。 课标印刷第24页"],
    [62,"history.revolution-timeline-1911","按时序分辨武昌起义与民国建立","1911年10月10日武昌起义爆发，随后多地响应。1912年1月1日中华民国临时政府在南京成立，2月12日清帝退位。这些日期分别对应起义、新政权建立和清朝统治结束。","统编版 · 八年级上册（资料适用 8 年级） 印刷第 55 页 "],
    [63,"history.separate-prize-fund-creation-first-award-and-later-prize-categories","在科学文化年表分清奖项设立、首届颁发与后来增设","第21页人物扫描叙述设立基金的遗嘱、诺贝尔奖1901年首次颁发及1968年增设经济学奖。","统编历史（五四学制·2019年审定教材） · 世界历史第二册（资料适用 8–9 年级） 印刷第21页（国家平台第26图）"],
    [64,"history.un-date","把联合国筹建和正式成立分阶段记年","从筹建国际组织到宪章生效，中间有多个时间节点。时间线应为每个节点注明事件名称。","统编历史（五四学制·2019年审定教材） · 世界历史第二册（资料适用 8–9 年级） 印刷第 92 页 "],
    [65,"history.wto-1995-and-multilateral-trade-rules","用马拉喀什协定定位世贸组织的建立与主要任务","建立世界贸易组织的马拉喀什协定于1994年签署、1995年生效。世贸组织涉及多边贸易规则、谈判、政策审议和成员间的贸易争端处理。它和联合国负责和平安全的机关不同。","统编版（2018年审定） · 九年级下册（资料适用 9 年级） 印刷第 94 页 "],
    [66,"history.yangtze-crossing-and-nanking-transition","把渡江战役、南京解放与新中国成立分别定位","1949年4月人民解放军渡江并解放南京，国民党在大陆的统治宣告结束，国民党余部后来退往台湾。此后还发生更多地区的解放与全国性建国准备。中华人民共和国成立的时间为1949年10月1日。","统编版 · 八年级上册（资料适用 8 年级） 印刷第 140 页 "],
    [67,"history.yuan-monarchy-and-national-protection","用帝制复辟与护国运动辨认共和制度受到的挑战","袁世凯掌权后废弃原有约法安排，并于1915年宣布推行帝制。革命人士及其他反对者展开抵制。蔡锷、唐继尧、李烈钧等在云南发动护国战争，随后多地响应。1916年袁世凯被迫取消帝制。取消帝制后，政局仍存在分裂和对抗。","统编版 · 八年级上册（资料适用 8 年级） 印刷第 59 页 "],
    [68,"history.distinguish-inspection-records-from-local-direct-administration-in-han-sources","用刺史材料区分巡察记录和地方直接施政","第68页相关史事介绍十三州部和刺史代表朝廷巡视、监察的职责，正文并列其他中央管理地方的措施。","统编版 · 七年级上册（资料适用 7 年级） 学生用书印刷第68页（国家平台第73图）"],
    [69,"history.ethnic-regional-autonomy-in-early-constitutional-system","从宪法和自治条例辨认民族区域自治制度的基本含义","《共同纲领》规定在少数民族聚居的地方实行民族区域自治，1954年宪法确立有关制度。民族自治地方在国家统一领导下依法设置自治机关、行使自治权。可结合宪法与后来地方建制文书理解制度规定和实施。","统编版 · 八年级下册（资料适用 8 年级） 印刷第 24 页 "],
    [70,"history.han-salt-iron-and-coinage","区分盐铁管理和铸币管理的财政作用","汉武帝时期，国家加强对盐铁生产经营的控制，并收归主要铸币权、推广五铢钱。这些措施有助于统一币制和加强财政调度，也改变了部分地方及经营者原先的资源安排。","统编版 · 七年级上册（资料适用 7 年级） 印刷第 69 页 "],
    [71,"history.keju-selection-mechanism","比较考试选官与凭家世选官","隋以分科考试选拔官员，隋炀帝时设置进士科。科举为选官增加了相对制度化的考试途径，唐代继续发展。具体报名范围和录取机会因时期与资格而异。","统编版 · 七年级下册（资料适用 7 年级） 印刷第 6 页 "],
    [72,"history.ming-eight-legged-exams-and-incentives","比较科举取士和明代八股文的限制","明朝科举在取士中继续发挥作用，并用规定的经典范围、解释和文章格式考查应试者。八股文的结构受到严格限制。这些规定有助于统一评分范围，也使许多考生将学习集中在规定内容与写作方式。","统编版 · 七年级下册（资料适用 7 年级） 印刷第 88 页 "],
    [73,"history.northern-song-restrain-commanders","用军权和行政权解释北宋加强中央控制","北宋吸取五代政权频繁更替的经验，采用削弱武将独立权力、文臣担任地方要职等措施，强化中央对地方行政和财政的控制。制度可能减少割据风险，也可能造成机构分权中的协调问题。","统编版 · 七年级下册（资料适用 7 年级） 印刷第 45 页 "],
    [74,"history.qin-unification-administration","用行政管理解释郡县制和统一","秦统一后推广郡县管理，地方主要官吏由中央任免，便于中央政令传到地方。","统编版 · 七年级上册（资料适用 7 年级） 印刷第 54 页 "],
    [75,"history.r844.004","元朝的中书省与行省制","元朝在中央设中书省，掌管全国行政事务，并直接管辖腹里地区。在其他许多地区设行中书省，简称行省，负责地方行政。行省制影响了后世的省级区划。","本组为原创练习，未使用教材题号。 课标印刷第13页"],
    [76,"history.r844.005","元朝的宣政院与澎湖巡检司","元朝通过宣政院等机构管理西藏地方事务，并在澎湖设置巡检司，管辖澎湖和琉球（今台湾）。比较机构时，要把名称、管辖区域和职责一一对应。","本组为原创练习，未使用教材题号。 课标印刷第13页"],
    [77,"history.r846.007","唐后期藩镇割据","安史之乱后，一些节度使掌握地方军队、财赋和官员任用等权力，有的甚至自行安排继任人。朝廷难以有效调动这些藩镇的人力和财力，中央对地方的控制减弱。","本组为原创练习，未使用教材题号。 课标印刷第13页"],
    [78,"history.r847.028","唐朝在西域设都护府与册封渤海郡王","唐朝在西域先后设置安西都护府、北庭都护府，管理有关地区。东北地区，唐玄宗册封大祚荣为渤海郡王。这些事例体现了不同地区的治理与交往方式。","本组为原创练习，未使用教材题号。 课标印刷第13页"],
    [79,"history.r848.005","商王与周边方国的关系","商朝周边分布着许多地方政治力量，史书称为方国。一些方国经征战臣服于商王，要进贡、纳税或随商王出征。商王由此调动都城以外的人力和物力。","本组为原创练习，未使用教材题号。 课标印刷第12页"],
    [80,"history.separate-a-hereditary-fief-from-an-appointed-office","根据任职来源和继任办法区分两类地方管理","辨明任命者和继任规则比只看地方称谓更能区分制度。可把委派到任、直接管理和非世袭放在同一段材料里核对。","统编版 · 七年级上册（资料适用 7 年级） 2022年版课标修订本印刷第28页（电子图第33页）"],
    [81,"history.yuan-provinces-central-local-structure","用元代行省和中书省解释中央与地方的治理","元朝设中书省处理中央行政并直接管理部分地区，在多数区域设行中书省，承担区域行政事务。了解行省制度需要结合分布和行政职责，分析怎样在较大范围内组织治理。","统编版 · 七年级下册（资料适用 7 年级） 印刷第 62 页 "],
    [82,"history.zhou-enfeoffment-obligations","用权利和义务解释西周分封","西周把一定地域和人口等授给受封者。诸侯在当地有统治权，也有朝觐、进贡和参与王室军事行动等义务。分封有助于扩大统治范围。随着王室力量减弱，一些诸侯掌握的资源成为地方自主扩大的条件。","统编版 · 七年级上册（资料适用 7 年级） 印刷第 25 页 "],
    [83,"history.primary-source-distance","区分亲历材料与后人记述","辨清叙述者的位置、目的和记录时间。回忆可提供细节，也可能受后来经历影响，需与同时期记录对照。","统编版 · 七年级下册（资料适用 7 年级） 印刷第 121 页（国家平台第 126 图）"],
    [84,"history.r846.001","炎黄传说和古人的共同记忆","黄帝、炎帝的传说讲述了部落交往、发明创造等故事，寄托了后人对先民的共同记忆。考古能帮助了解当时有哪些生产活动，确认具体发明人还要有能指向个人的证据。","本组为原创练习，未使用教材题号。 课标印刷第12页"],
    [85,"history.r846.014","北洋舰队与洋务运动的局限","洋务派建设近代海军，北洋舰队是其中一支重要力量。甲午中日战争中，北洋舰队在威海卫战役中全军覆没，表明引进装备和兴办军工仍未实现洋务派自强的目标。","本组为原创练习，未使用教材题号。 课标印刷第19页"],
    [86,"history.r847.014","明代海上贸易与葡萄牙人居留澳门","明代对民间海外贸易的限制随时期而变。16世纪中期，葡萄牙人取得在澳门的居住权，明朝政府仍对澳门行使管辖权。商人居留、贸易和地方管辖需要分别考察。","本组为原创练习，未使用教材题号。 课标印刷第14页"],
    [87,"history.r847.023","商周青铜礼器与等级秩序","商周青铜器有祭祀、宴飨等多种用途。西周礼制对不同身份者使用礼器的种类、组合和数量有相应要求，成为表现身份等级的方式。","本组为原创练习，未使用教材题号。 课标印刷第12页"],
    [88,"history.r847.039","商代奴隶与劳动者的身份","商代奴隶受到人身支配，有些人在贵族家中或生产场所被迫劳动。只知道一个人从事耕种或手工业，无法确定他的身份，还需查明人身自由状况。","本组为原创练习，未使用教材题号。 课标印刷第12页"],
    [89,"history.r847.076","改革开放后的国防建设转变","1985年，中国宣布裁减军队员额100万。在和平时期，军队通过精简整编、重视人才培养和科技进步等途径，推动国防和军队现代化。","本组为原创练习，未使用教材题号。 课标印刷第24页"],
    [90,"history.r847.111","工业化与大众教育的扩展","工业生产和社会管理需要更多掌握读写、计算等技能的人。19世纪以来，欧美多国扩大公共教育，逐步推行义务教育。学校增加与不同家庭的儿童都能实际就学之间仍有距离。","本组为原创练习，未使用教材题号。 课标印刷第33页"],
    [91,"history.r848.057","英国工业革命中的童工处境","工业革命时期，一些工厂主为降低用工成本而雇用儿童。工厂和煤矿的童工往往劳动强度大、工时长。考察工业化对儿童的影响，要兼顾家庭生计和儿童实际承担的劳动。","本组为原创练习，未使用教材题号。 课标印刷第32页"],
    [92,"history.r845.001","老子的顺应自然与无为而治","春秋后期的老子是道家学派的创始人。他主张顺应自然，认为事物的对立双方在一定条件下可以相互转化。在治理上，他提倡无为而治，反对过度干预。","本组为原创练习，未使用教材题号。 课标印刷第12页"],
    [93,"history.r847.020","清代文字狱与书籍禁毁","清朝统治者从文字中挑剔所谓违碍之处、追究作者等人的责任，制造文字狱，还通过查禁和销毁某些书籍加强思想控制。这些做法压抑了言论和学术活动。","本组为原创练习，未使用教材题号。 课标印刷第14页"],
    [94,"history.r847.029","韩愈、柳宗元与古文运动","唐代韩愈、柳宗元倡导学习先秦两汉散文，强调文章要有充实的思想内容，反对片面追求对偶和辞藻的风气。后人把这一文学革新称为古文运动。","本组为原创练习，未使用教材题号。 课标印刷第13页"],
    [95,"history.r847.038","沈括与《梦溪笔谈》","北宋沈括把自然观察、技术见闻和自己的思考写入《梦溪笔谈》，其中记载了毕昇的活字印刷法。他还提出按节气安排月份的十二气历设想。","本组为原创练习，未使用教材题号。 课标印刷第13页"],
    [96,"history.r847.046","列强划分势力范围和美国的门户开放政策","甲午战后，列强强租海港、划分势力范围，争夺在华权益。美国提出“门户开放”，谋求在各国势力范围内享有均等的贸易机会。租借地、势力范围和正式割让的领土各有不同含义。","本组为原创练习，未使用教材题号。 课标印刷第19页"],
    [97,"history.r847.109","拉丁美洲独立后的发展难题","许多拉美国家独立后，殖民统治结束，但大地产等社会经济结构仍然延续。有些国家依赖少数初级产品出口，受到国际市场波动和外国经济势力影响。","本组为原创练习，未使用教材题号。 课标印刷第33页"],
    [98,"history.r848.008","孔子兴办私学与因材施教","孔子兴办私学，主张有教无类，招收不同出身的学生，促进教育向民间发展。教学中，他会根据学生的性格和理解程度给予不同引导，这体现了因材施教。","本组为原创练习，未使用教材题号。 课标印刷第12页"],
    [99,"history.r848.030","清末新政与北洋军阀集团的形成","《辛丑条约》签订后，清政府为挽救统治推行新政，调整官制、军事、商业和教育。袁世凯借编练北洋常备军培植私人势力，逐渐形成以他为首的北洋军阀集团。","本组为原创练习，未使用教材题号。 课标印刷第19页"],
    [100,"history.r848.052","玛雅人的城市国家与文字","玛雅人主要生活在今墨西哥南部和中美洲部分地区，在尤卡坦半岛南部等地陆续建立城市国家。玛雅文字中的符号既能表示意义，也能记录语音。","本组为原创练习，未使用教材题号。 课标印刷第29页"],
    [101,"history.r848.068","反法西斯战争胜利与世界殖民体系的瓦解","第二次世界大战的胜利打败了企图称霸世界的法西斯势力，促进了世界殖民体系的瓦解。战后亚非人民继续争取民族独立，殖民统治在不同地区的结束时间各不相同。","本组为原创练习，未使用教材题号。 课标印刷第37页"],
    [102,"history.r844.003","澶渊之盟与宋辽关系","辽军进抵澶州附近，宋真宗到前线督战。北宋与辽议和，辽军撤回，宋每年给辽岁币。此后双方维持较长时期的和平，边境贸易得以发展，两个政权继续并立。","本组为原创练习，未使用教材题号。 课标印刷第13页"],
    [103,"history.r845.005","佛教传入与道教兴起","佛教起源于古代印度，两汉之际传入中国内地，经过翻译和传播逐渐产生影响。道教在东汉时期兴起于中国，吸收了道家思想和民间信仰等内容。","本组为原创练习，未使用教材题号。 课标印刷第13页"],
    [104,"history.r845.017","近代中国争取民族独立与人民解放","列强侵略损害中国主权，封建专制统治和剥削又压迫人民。反对外来侵略、争取民族独立，与反对封建压迫、争取人民解放，成为近代中国相互联系的历史任务。","本组为原创练习，未使用教材题号。 课标印刷第21页"],
    [105,"history.r846.009","宋词与元曲的不同形式","词讲究词牌规定的句式和声律，长短句错落有致。宋代词人有苏轼、李清照、辛弃疾等。元曲包括散曲和杂剧，关汉卿的《窦娥冤》是元杂剧的代表。","本组为原创练习，未使用教材题号。 课标印刷第14页"],
    [106,"history.r846.025","古埃及象形文字与两河流域楔形文字","古埃及人使用象形文字，古代两河流域的苏美尔人创造了楔形文字。在湿泥板上用笔压出的楔形笔画，留下了交易、赋税和文学等多种记录。","本组为原创练习，未使用教材题号。 课标印刷第29页"],
    [107,"history.r847.013","隆庆和议与明朝援朝抗倭","隆庆年间，明朝与蒙古俺答汗达成和议，恢复边境互市。万历年间，日本侵略朝鲜，明朝出兵援朝。前者重在议和通商，后者涉及跨国军事援助。","本组为原创练习，未使用教材题号。 课标印刷第14页"],
    [108,"history.r847.016","云冈石窟和龙门石窟","云冈石窟在今山西大同，龙门石窟在今河南洛阳。北魏先后以平城、洛阳为都，两地的造像把佛教艺术同当地雕刻、服饰等传统结合起来。","本组为原创练习，未使用教材题号。 课标印刷第13页"],
    [109,"history.r847.044","太平天国的土地方案和近代改革主张","《天朝田亩制度》设想按人口平均分配土地，反映农民获得土地的愿望。洪仁玕提出的《资政新篇》主张发展工商业和交通等。战争环境等条件限制了两种方案的实施。","本组为原创练习，未使用教材题号。 课标印刷第19页"],
    [110,"history.r847.100","欧洲远洋航行的动机和条件","西欧商人希望直接获得亚洲香料等商品，王室希望扩大财富和势力。造船、航海技术进步以及葡萄牙、西班牙王室提供资金等条件，使远洋探路成为可能。","本组为原创练习，未使用教材题号。 课标印刷第32页"],
    [111,"history.r847.101","葡萄牙和西班牙的早期殖民方式","葡萄牙在非洲和亚洲沿海建立商站、要塞以控制航线，也在巴西经营种植园。西班牙在美洲征服大片地区，掠夺金银，强迫当地居民劳动。不同地区的殖民方式有差异。","本组为原创练习，未使用教材题号。 课标印刷第32页"],
    [112,"history.r847.108","空想社会主义与早期工人抗争","工业化带来的贫富差距引起社会关注。圣西门、傅立叶、欧文等人批判资本主义社会的弊端，提出理想社会方案。工人也通过罢工等行动，争取提高工资、缩短工时。","本组为原创练习，未使用教材题号。 课标印刷第32页"],
    [113,"history.r847.114","托尔斯泰的《战争与和平》","俄国作家列夫·托尔斯泰在19世纪后半期创作《战争与和平》，通过人物和家庭的命运描绘拿破仑战争时代的俄国社会。小说的故事年代早于创作年代，人物情节经过艺术加工。","本组为原创练习，未使用教材题号。 课标印刷第33页"],
    [114,"history.r847.116","第一次世界大战怎样超出欧洲","第一次世界大战的主要战场在欧洲，但战事还波及亚洲、非洲和海洋。殖民地被卷入兵员和物资动员，许多地区的人远赴其他战场作战或从事后勤劳动。","本组为原创练习，未使用教材题号。 课标印刷第36页"],
    [115,"history.r848.003","从禅让传说到王位世袭","古代传说中的禅让重在推举贤能者继任。相传禹死后，儿子启继承王位。王位在同一宗族内按血缘关系传承，体现了世袭制，后人常以“家天下”概括这一变化。","本组为原创练习，未使用教材题号。 课标印刷第12页"],
    [116,"history.r848.021","清朝平定大、小和卓叛乱","乾隆时期，天山以南的回部上层贵族大、小和卓发动叛乱。清军平定叛乱，巩固天山南路。此前清廷在天山北路平定准噶尔部，两地的事件共同影响清朝对新疆的治理。","本组为原创练习，未使用教材题号。 课标印刷第14页"],
    [117,"history.r848.058","里昂和西里西亚纺织工人的起义","19世纪三四十年代，法国里昂和德意志西里西亚的纺织工人先后举行武装起义。工人的反抗从零散捣毁机器发展到大规模有组织的斗争，工人阶级作为独立政治力量登上历史舞台。","本组为原创练习，未使用教材题号。 课标印刷第32页"],
    [118,"history.r848.070","世界贸易组织的谈判与争端解决职能","世界贸易组织推动成员通过谈判制定多边贸易规则，并为成员解决贸易争端提供机制。谈判主要讨论怎样约定规则，争端解决则要判断具体措施是否符合已有约定。","本组为原创练习，未使用教材题号。 课标印刷第37页"],
    [119,"geography.asia-hemisphere-or-subregion","区分亚洲的半球位置和内部分区","半球位置要以全球分界线为参照。东亚、南亚等是亚洲内部区域名称，不能把东亚理解为亚洲在东半球的全部部分。","配套中图版（主编：高振奋）地理图册（平台教材） · 七年级下册（资料适用 7 年级） 印刷第 6 页（国家平台第 10 图，本册原图）"],
    [120,"geography.australia-coast-interior-water-and-city-pattern","用沿海与内陆对照解释澳大利亚城市分布","澳大利亚位于南半球，周边有印度洋与太平洋海域。多个主要城市位于沿海，内陆不少地区干旱或半干旱。判断沿海聚居需合用雨量与水源、交通港口、历史和就业材料。","人教版（2022年课标修订） · 七年级下册（资料适用 7 年级） 印刷第 84 页 "],
    [121,"geography.brazil-amazon-basin-and-coastal-urban-population","用流域与沿海城市图解释巴西的区域差异","巴西位于南美洲东部，东临大西洋。亚马孙河及大面积热带雨林分布在巴西北部等地区。许多大城市集中在东部沿海一带，首都巴西利亚位于内陆。聚居差异可联系地形、历史、交通和经济活动解释。","人教版（2022年课标修订） · 七年级下册（资料适用 7 年级） 印刷第 102 页 "],
    [122,"geography.check-a-country-group-distribution-summary-against-named-map-exceptions","用原页所列例外检验国家组分布概括","第118页用大洲与半球概括教材所列发达与发展中国家的空间分布，并指澳大利亚和新西兰为所示北半球趋势的南侧例子。","湘教版（2022年课标修订） · 七年级上册（资料适用 7 年级） 印刷第 118 页（国家平台第 126 图）"],
    [123,"geography.explain-variable-landscape-evidence-within-one-temperate-continental-climate-zone","在同一气候大类中按降水梯度读取多种景观","第109页把温带大陆性气候内随降水由多到少的森林、草原、荒漠等景观相联，并在另段提到高纬附近的针叶林。","鲁教版（五四学制·2022年课标修订） · 七年级上册（资料适用 7 年级） 印刷第38页（国家平台第43图）"],
    [124,"geography.gded7-upper-marine","按利用对象区分海洋资源和空间","海上牧场和人工海岛等图例展示了不同的海洋利用方式。","粤教粤人版（2022年课标修订） · 七年级上册（资料适用 7 年级） 印刷第 71 页（PDF 文件第 78 页）"],
    [125,"geography.gded8-upper-crops","比较秦岭淮河南北常见作物组合","南北两组作物照片与当地热量、水分和耕地类型相互对应。","粤教粤人版（2022年课标修订） · 八年级上册（资料适用 8 年级） 印刷第 94 页（PDF 文件第 99 页）"],
    [126,"geography.gded8-upper-dujiangyan","分读都江堰的历史价值和当代功能","都江堰案例兼有古代水利工程的历史说明和今天的使用记录。","粤教粤人版（2022年课标修订） · 八年级上册（资料适用 8 年级） 印刷第 121 页（PDF 文件第 126 页）"],
    [127,"geography.gded8-upper-ores","按主要用途辨认能源矿产与金属矿产","矿产资源分类图将能源矿产与金属矿产等分别列举。","粤教粤人版（2022年课标修订） · 八年级上册（资料适用 8 年级） 印刷第 78 页（PDF 文件第 83 页）"],
    [128,"geography.helan-two-sides","按同一方位对读贺兰山两侧的多种分区","贺兰山东西两侧可分别比较夏季风影响、干湿程度和农业类型。对表时要保证每列始终指向同一侧。","粤教粤人版（2022年课标修订） · 八年级下册（资料适用 8 年级） 印刷第 4 页 "],
    [129,"geography.keep-a-river-quality-result-tied-to-the-reported-reach-and-indicator","将河流水质结果对应到报告中的河段和指标","第10页分别写南京入江支流水质达标、黄河兰州段干支流断面优良率，并配两幅地点照片。两则个案的指标表述不同。","中图版（王民主编，2022年课标修订） · 七年级下册（资料适用 7 年级） 印刷第10页（国家平台第14图）"],
    [130,"geography.locate-a-candidate-by-reading-heat-and-wetness-layers-before-the-climate-map","用温度带与干湿两个图层缩小气候判断范围","先用河流、城市或经纬网在两幅图上找到同一位置，各按本图图例读温度带与干湿类别，再用气候类型图核结论。两幅图的颜色只按各自图例解释。","人教版（2022年课标修订） · 八年级上册（资料适用 8 年级） 印刷第 37 页（国家平台第 42 图）"],
    [131,"geography.regional-comparison","把四川和北京的地域文化放到相同栏目中比较","比较不同地区的文化特点，需要先确定同一项目，再选择各地对应的实例，避免拿饮食同建筑比较。","中图版（王民主编，2022年课标修订） · 七年级下册（资料适用 7 年级） 印刷第 78 页 "],
    [132,"geography.shougang-reuse","从首钢园前后用途识别工业空间更新","把同一厂址的旧生产活动与改造后场馆用途对应起来，可以识别保留建筑下的功能变化。","粤教粤人版（2022年课标修订） · 八年级下册（资料适用 8 年级） 印刷第 36 页 "],
    [133,"geography.southern-terrain-span","按东西方位归纳南方地区的不同地形","南方地区东部有长江中下游平原和东南丘陵，西部有云贵高原和四川盆地，地形类型多样。","粤教粤人版（2022年课标修订） · 八年级下册（资料适用 8 年级） 印刷第 13 页 "],
    [134,"geography.xiang8-upper-paddy-dryland","读耕地分布图识别水田与旱地","耕地和林地分布图分别显示两类耕地和林地的主要范围。","湘教版（2022年课标修订） · 八年级上册（资料适用 8 年级） 印刷第 75 页（PDF 文件第 83 页）"],
    [135,"math.add-and-subtract-same-denominator-rational-expressions-with-grouping","保留同一分母，对整组分子做加减并检查符号","同分母分式的加减只对分子运算，分母不变。若第二个分子有若干项，把它看成被减的一个整体，再分配负号。最终仍保留原分母的取值限制。","人教版（2022课标） · 八年级上册（资料 8 年级） 印刷第 152 页 "],
    [136,"math.add-and-subtract-unlike-rational-expressions-by-common-denominator","在共同分母下完整加减来自各式的分子，再检查约分","两个分式若分母不同，先改写到同一公分母。每一项的分子需乘各自缺少的因式。完成加减后要检查公因子和所有原分母条件。","人教版（2022课标） · 八年级上册（资料 8 年级） 印刷第 153 页 "],
    [137,"math.audit-two-sign-reversals-in-an-inequality-argument","识别两次漏改不等号却恰好得到正确结论的推理","不等式的每一步都应与上一步有相同解集。去掉负分母和把负系数化成 1 时各要反向一次。若两次都漏掉，最终方向可能碰巧一致，但中途的式子已经排除了原来的解。","北京版（平台教材） · 七年级下册（资料 7 年级） 印刷第 114 页 "],
    [138,"math.bnu-eight-lower-denominator","解含分母的不等式时逐项同乘","不等式两边同乘正公倍数能去掉分母，常数项也必须乘相同的数。","北师大版（2022课标） · 八年级下册（资料 8 年级） 印刷第 64 页 "],
    [139,"math.bnu-eight-lower-product","因式分解后约简分式乘积","乘积中的分子分母若含多项式，可先化成因式乘积再作约分。面积和一边已知时可通过除法求另一边。","北师大版（2022课标） · 八年级下册（资料 8 年级） 印刷第 134 页 "],
    [140,"math.bnu-eight-lower-reciprocate","分式相除时保留除式非零的要求","将分式除法转为乘法，需要把除式的分子分母交换位置。原分母都要非零，原除式也不能为零。","北师大版（2022课标） · 八年级下册（资料 8 年级） 印刷第 133 页 "],
    [141,"math.bnu-eight-lower-same-den","同分母相减时把整个分子括起来","同分母分式相减时分母不变。第二个分子含有多项时，应先把整个分子括起，去括号时各项都要变号。","北师大版（2022课标） · 八年级下册（资料 8 年级） 印刷第 135 页 "],
    [142,"math.bnu-eight-lower-simplify","先化简再代入数值求和","分式与整式相加减时，把整式写成同分母的式子。先合并同类项再代值通常可以减少计算。","北师大版（2022课标） · 八年级下册（资料 8 年级） 印刷第 140 页 "],
    [143,"math.bnu-eight-upper-backsolve","按消元的相反顺序逐个回代","整理成只含一个未知量的等式后，沿消元过程逆向回代，才能得到完整解。","北师大版（2022课标） · 八年级上册（资料 8 年级） 印刷第 136 页 "],
    [144,"math.bnu-eight-upper-brackets","将带常数的整体代入另一式","用一个式子替换未知量时，原来的系数要乘整个式子，分配律中不能漏掉常数项。","北师大版（2022课标） · 八年级上册（资料 8 年级） 印刷第 116 页 "],
    [145,"math.bnu-eight-upper-isolate","从系数为一的项开始代入","先把一个未知量写成另一个未知量的式子，就能把两个未知量减少为一个。","北师大版（2022课标） · 八年级上册（资料 8 年级） 印刷第 115 页 "],
    [146,"math.bnu-eight-upper-method","根据系数特征选择省步解法","选择代入或加减时，应先观察有无已孤立的未知量或能直接相消的项。","北师大版（2022课标） · 八年级上册（资料 8 年级） 印刷第 119 页 "],
    [147,"math.bnu-seven-upper-estimate","对含除法的式子先算括号","同一组数字用括号分组后可以表示不同的实际问题，平均量要把合计值放在除号前面。","北师大版（2022课标） · 七年级上册（资料 7 年级） 印刷第 68 页 "],
    [148,"math.cancel-shared-factors-after-factoring-numerator-and-denominator","先把分子分母写成乘积，再约去共同的非零因子","约分作用在两个乘积的共同因子上。一个加法项单独出现在分子某一处时不能直接消掉。需要时应先分解整式，再约去公因式，并保留原分母的非零条件。","人教版（2022课标） · 八年级上册（资料 8 年级） 印刷第 142 页 "],
    [149,"math.clear-rational-equation-denominators-with-a-nonzero-common-multiple","把方程两边的每一项都乘非零公分母并保留原式限制","在原方程允许取值内，所选公分母非零。方程两边同乘它能消去各分母。若原先有整式项，相当于分母是 1，该项也必须乘公分母。","人教版（2022课标） · 八年级上册（资料 8 年级） 印刷第 165 页 "],
    [150,"math.combine-whole-polynomial-with-rational-term-using-denominator-one","把整式项写成指定分母的等值分式再进行加减","如 P−A/B，可在 B≠0 时改写为 (PB−A)/B。这里 P 可能本身是多项式，也要把它作为一个完整因式相乘。","人教版（2022课标） · 八年级上册（资料 8 年级） 印刷第 153 页 "],
    [151,"math.describe-an-elimination-algorithm-with-a-stop-test","从消元步骤中辨认可以重复执行的规则","把消元过程写成可重复的步骤，要指出先消哪个未知数、如何对齐系数、何时回代，以及怎样核对原来的方程。","人教版（2022课标） · 七年级下册（资料 7 年级） 印刷第 113 页（国家平台第 120 图）"],
    [152,"math.divide-rational-expressions-by-reciprocal-and-test-the-divisor-numerator","将两个分式相除改写为乘倒数并追踪除式不能为零","以 A/B 除以 C/D，需要 B≠0、D≠0 且 C≠0，才可改为 (A/B)×(D/C)。原除式为零时不存在可乘的倒数。","人教版（2022课标） · 八年级上册（资料 8 年级） 印刷第 148 页 "],
    [153,"math.equivalent-system-replace-one-row-and-recover","用可逆的等式替换保持方程组的解集","一条方程乘非零数不会改变该方程的解。用某条方程加上另一条的倍数来替换它时，需要保留作为加数依据的那条方程，才能用反向减法恢复原先的系统。","人教版（2022课标） · 七年级下册（资料 7 年级） 印刷第 96 页 "],
    [154,"math.interpret-elimination-identity-versus-contradiction","解释两个未知量被同时消去后的恒等式或矛盾","若等价消元后得到 0＝非零常数，原方程组无解。若得到 0＝0 并保留一条含两个一次未知量的方程，在实数范围有该方程的全部解。","人教版（2022课标） · 七年级下册（资料 7 年级） 印刷第 96 页 "],
    [155,"math.judge-a-rational-expression-reduced-by-checking-whole-common-factors","通过分解和检查因式的重数判断分式是否最简","最简分式的分子与分母没有还能约去的公因式。化简后应重新检查上下整式的因式，特别是同一因式出现多次时。分子和分母碰巧含相同字母不自动说明有公共因式。","人教版（2022课标） · 八年级上册（资料 8 年级） 印刷第 142 页 "],
    [156,"math.linear-system-method-choice-by-available-structure","根据式子的现有结构选择省步骤的消元方法","若某式已写成一个未知量等于另一量的表达式，通常直接代入。两式中同一未知量的带号系数相同或相反时，通常直接相减或相加。两种方法都可得同一公共解。","人教版（2022课标） · 七年级下册（资料 7 年级） 印刷第 98 页 "],
    [157,"math.multiply-rational-expressions-by-factoring-before-cross-cancellation","用分子乘分子、分母乘分母的法则并在乘积中约分","分式相乘把两个分子相乘、两个分母相乘。求最简结构时可将整式分解后先消去上下因式，但原分母在运算前都必须有意义。","人教版（2022课标） · 八年级上册（资料 8 年级） 印刷第 146 页 "],
    [158,"math.raise-rational-expressions-to-an-integer-power-with-domain","按指数对整个分子和分母乘方，区分负号位置","对正整数 n，(A/B)ⁿ＝Aⁿ/Bⁿ，需要 B≠0。若指数为零或负整数，则底数本身还必须非零。负号在括号内会参与乘方，括号外则留在结果之外。","人教版（2022课标） · 八年级上册（资料 8 年级） 印刷第 149 页 "],
    [159,"math.rationalize-a-single-radical-denominator-by-an-equal-nonzero-factor","给分子分母同乘合适的非零根式，使单项根式分母成为有理量","当 A＞0 时，N/√A 可把上下同乘 √A，得到 N√A/A。若分母还有系数，它也需要保留下来。需要时再约分，含变量时保留原先的取值条件。","人教版（2022课标） · 八年级下册（资料 8 年级） 印刷第 10 页 "],
    [160,"math.recover-two-coefficients-from-specified-solution-pairs","把两组已知解代回同一个方程来确定参数","两组解要满足同一个方程，因此每代入一组数，就得到一条关于同一组参数的约束。只要两条约束能独立确定参数，就能联立求解。把结果代回两组原始数据，检查是否都成立。","北师大版（2022课标） · 八年级上册（资料 8 年级） 印刷第 141 页（国家平台第 150 图）"],
    [161,"math.signed-mixed-orders-powers-and-left-association","对包含乘方和负号的混合算式辨认完整运算顺序","有括号时先算里面。没有更内层括号时先做乘方，再做乘除，然后做加减。同级连续运算按从左到右，除非已经用合法的运算律改写。没有括号的−a²是先求a²再取负。","人教版（2022课标） · 七年级上册（资料 7 年级） 印刷第 53 页 "],
    [162,"math.simplify-multiply-divide-rational-expression-chains-by-original-order","按括号和从左到右的顺序改写分式乘除混合式","同一层出现乘除时按从左到右运算，括号中的运算优先。改写成连乘时，只将实际作为除数的整体取倒数。每个除数必须有定义且非零。","人教版（2022课标） · 八年级上册（资料 8 年级） 印刷第 149 页 "],
    [163,"math.substitute-entire-expression-into-other-equation","把完整表达式带括号代入另一条方程","若第一式变为 y＝E，则把另一式中的每个 y 换成整体 (E)。代回产生 E 的第一式通常只得到恒等式，不能使用它消去共同未知量。","人教版（2022课标） · 七年级下册（资料 7 年级） 印刷第 92 页 "],
    [164,"math.substitution-isolate-variable-with-unit-coefficient","为代入消元选出便于孤立的未知量并正确变形","代入前可先把一条方程改写成 x＝某式或 y＝某式。系数为 1 或 −1 的未知项通常易于孤立，等式两侧仍需进行同样变换。","人教版（2022课标） · 七年级下册（资料 7 年级） 印刷第 92 页 "],
    [165,"math.three-variable-substitution-express-and-reconstruct-triple","把已孤立的第三变量代入其余两式并回求完整三元解","拓展内容。若一条方程已给 z＝E(x，y)，把其余两式中的 z 都替换为 E，得到一个二元方程组。求得 x、y 后从 z＝E 回算 z 并核对三条等式。","人教版（2022课标） · 七年级下册（资料 7 年级） 印刷第 108 页 "],
    [166,"math.use-parentheses-and-operations-order-in-mixed-rational-expressions","先化简括号中的和差，再做乘除与最后加减","含四则运算时按括号、乘方、乘除、加减的顺序处理。长分数线会把整个分子、分母各自分组，不能把它跨过加减号分配到不对应的项上。","人教版（2022课标） · 八年级上册（资料 8 年级） 印刷第 154 页 "],
    [167,"biology.north-r358-edge-and-inside","在上皮细胞图中用边界定位内部结构","本页安排辨认口腔上皮细胞的形态和内部结构。“在图框内”范围较大。判断结构在不在某个细胞内，要看那个细胞的边界。","北师大版（2022课标） · 七年级上册（资料 7 年级） 印刷第34页（同版PDF文件第39页）"],
    [168,"biology.north-r358-two-pipelines","在输导结构对照表中核对所在部位和运输物","教材并列导管和筛管的图示，说明二者的运输任务。导管位于木质部，主要运送水和无机盐。筛管位于韧皮部，运输有机物。","北师大版（2022课标） · 七年级上册（资料 7 年级） 印刷第99页（同版PDF文件第104页）"],
    [169,"biology.pep7u-cattail-toughness","由组织的特点解释植物材料的韧性","练习用香蒲茎叶的韧性追问植物组织的作用。","人教版（2022课标） · 七年级上册（资料 7 年级） 印刷第45页（同版PDF文件第54页）"],
    [170,"biology.north-r358-stem-views","对照茎的两种视图辨认点状和线状记录","百合花茎图把横向和纵向的结构图并列。管状结构从端面看可呈小圆点或圆环，从侧面看可呈长条。","北师大版（2022课标） · 七年级上册（资料 7 年级） 印刷第98页（同版PDF文件第103页）"],
    [171,"biology.underground-stem-origin","分开植物贮藏有机物和制造有机物的部位","练习说明土豆属于地下茎，并追问叶片受损的影响。","冀少版（2022年课标修订） · 七年级上册（资料 7 年级） 印刷第39页（国家平台第48图）"],
    [172,"biology.vascular-xylem-phloem","比较导管和筛管运输任务","木质部中的导管主要输送水和无机盐。韧皮部中的筛管主要输送来自光合作用等过程的有机物。","人教版（2022课标） · 七年级下册（资料 7 年级） 印刷第 23 页 "],
    [173,"civics.r845.045","借过和道歉用哪句话","想从别人身边过去，先说“请借过”，等对方让出空当再走。不小心碰掉了别人的东西，要说“对不起”，还要帮着捡起来。","本组为原创练习，未使用教材题号。 课标印刷第44页"],
    [174,"civics.r848.002","一张成绩单能告诉我什么","一次练习能告诉自己哪些题已经会做，哪些地方还要再练。有一项没做好，不能说自己什么都学不会。","本组为原创练习，未使用教材题号。 课标印刷第18页"],
    [175,"civics.r845.026","说不同的语言也能是一家人","中华民族是一个大家庭。大家在家常说的话可能不同，来自不同民族的伙伴也可能都说普通话。光听一个人说哪种话，不能断定他是哪个民族的。","本组为原创练习，未使用教材题号。 课标印刷第16页"],
    [176,"civics.r845.027","首都和省会分别指什么","我国的首都是北京。省会是一个省的省人民政府所在地，例如江苏省的省会是南京。一个城市可以是本省的省会，全国的首都则是北京。","本组为原创练习，未使用教材题号。 课标印刷第10页"],
    [177,"civics.r847.007","校史怎样帮助我们认识集体","校史记录学校一路走来的变化。把年份、事件和资料出处对应起来，能了解师生怎样共同建设校园。校训表达共同追求，不能单凭一句校训判断某件事发生在哪年。","本组为原创练习，未使用教材题号。 课标印刷第23页"],
    [178,"civics.r847.008","步行和乘车各要遵守什么交通规则","步行时有了人行道就应在人行道上走。乘坐小汽车时要按规定使用安全带。记录上学路上的安全做法，先说清是步行还是乘车，再看相应的规则。","本组为原创练习，未使用教材题号。 课标印刷第25页"],
    [179,"civics.r845.007","各民族共同丰富中华音乐文化","马头琴是蒙古族的代表性乐器，冬不拉是哈萨克族的传统乐器。不同民族的音乐各有特色，都是中华文化的一部分。","本组为原创练习，未使用教材题号。 课标印刷第25页"],
    [180,"civics.r847.016","圆明园遗址能告诉我们什么","圆明园是我国古代园林艺术的代表之一，1860年遭英法联军劫掠和焚烧。遗址、旧图和文献能帮助我们认识昔日的园林与遭受的破坏，理解保护文化遗产的意义。","本组为原创练习，未使用教材题号。 课标印刷第30页"],
    [181,"civics.r845.011","消费者的知情权与自主选择权","消费者可以了解商品和服务的真实情况，也有权自主选择商品、服务及经营者，决定是否购买。问清规格、价格是了解情况，比较以后自己决定买不买是行使选择权。","本组为原创练习，未使用教材题号。 课标印刷第30页"],
    [182,"civics.r845.012","不良行为与犯罪的区别","预防未成年人犯罪法把未成年人多次旷课、逃学和沉迷网络等列为不良行为。这些行为妨碍健康成长，应当及时纠正。认定犯罪还要有刑法依据，不能把两者混为一谈。","本组为原创练习，未使用教材题号。 课标印刷第30页"],
    [183,"civics.r845.043","尊重作者的署名权","作者有权表明自己的作者身份，在作品上署名。获准使用别人的原创作品时，要尊重作者选择的署名方式。排版、打印和转发作品都不会让人自动成为作品的作者。","本组为原创练习，未使用教材题号。 课标印刷第33页"],
    [184,"civics.r846.012","九年义务教育有哪些保障","我国实行九年义务教育，实施义务教育不收学费、杂费。适龄儿童、少年免试入学。免试说的是入学条件，免收学费、杂费说的是费用。","本组为原创练习，未使用教材题号。 课标印刷第30页"],
    [185,"civics.r846.013","根本制度和根本法分别是什么","社会主义制度是我国的根本制度。宪法是国家的根本法，规定国家的根本制度和根本任务。一个问题问制度是什么，另一个问题问哪部法律作了根本规定。","本组为原创练习，未使用教材题号。 课标印刷第29页"],
    [186,"civics.r848.026","学校可以公开学生的成绩吗","学校应当方便学生本人和家长了解自己的考试成绩和名次，但不得把学生的成绩、名次等学业信息公开。能查到自己的情况，与看到全班每个人的情况是两种不同的权限。","本组为原创练习，未使用教材题号。 课标印刷第30页"],
    [187,"civics.r848.029","法律和道德怎样共同约束行为","道德通过内心认同、社会评价等影响选择，法律由国家制定或认可，靠国家强制力保证实施。同一件事可能既有道德要求，也有明确的法律规定。","本组为原创练习，未使用教材题号。 课标印刷第29页"],
    [188,"civics.r846.016","民事权利能力和民事行为能力","自然人从出生到死亡具有民事权利能力，可以享有民事权利、承担民事义务。能否独立实施某项民事法律行为，还要看民事行为能力。未满八周岁的儿童由法定代理人代理实施民事法律行为。","本组为原创练习，未使用教材题号。 课标印刷第37页"],
    [189,"civics.r846.017","限制民事行为能力人能独立做什么","具备相应辨认能力的十二岁学生，可以独立实施纯获利益或与年龄、智力相适应的民事法律行为。超出这一范围，应由法定代理人代理，或经其同意、追认。","本组为原创练习，未使用教材题号。 课标印刷第37页"],
    [190,"civics.r846.019","个人信息和隐私有什么联系","能单独或结合其他信息识别特定自然人的信息属于个人信息。隐私还涉及私人生活安宁和不愿为人知晓的私密空间、活动、信息。两者有交集，保护隐私也包括尊重私人空间。","本组为原创练习，未使用教材题号。 课标印刷第37页"],
    [191,"civics.r848.035","名誉权与荣誉权保护什么","名誉是对一个人的品德、声望、才能、信用等的社会评价。荣誉权保护依法获得的荣誉及相关记录。捏造谣言贬低他人和非法剥夺荣誉称号，侵害的权益有所不同。","本组为原创练习，未使用教材题号。 课标印刷第37页"],
    [192,"civics.r845.015","联合国大会和安全理事会","联合国大会由全体会员国组成，是各国讨论国际问题的重要场所。联合国安全理事会对维护国际和平与安全负有首要责任。辨认机构要看组成和职责，同一议题可以由不同机构讨论。","本组为原创练习，未使用教材题号。 课标印刷第37页"],
    [193,"civics.r845.048","受教育既是权利也是义务","我国宪法规定，公民有受教育的权利和义务。在义务教育阶段，适龄儿童、少年应当依法接受并完成义务教育。他人也应尊重和保障他们的学习机会。","本组为原创练习，未使用教材题号。 课标印刷第46页"],
    [194,"civics.r846.021","人大代表的直接选举和间接选举","县、乡两级人大代表由选民直接选举。设区的市、省等层级的人大代表由下一级人民代表大会选举。判断选举方式，关键要看谁来投票选出这一级的代表。","本组为原创练习，未使用教材题号。 课标印刷第36页"],
    [195,"civics.r846.022","全国人大和全国人大常委会怎样分工立法","全国人大和全国人大常委会行使国家立法权。全国人大制定和修改刑事、民事、国家机构等方面的基本法律。全国人大常委会制定和修改其他法律，在全国人大闭会期间还可对基本法律作部分补充和修改，但不能同其基本原则相抵触。","本组为原创练习，未使用教材题号。 课标印刷第36页"],
    [196,"civics.r848.041","行政复议与行政诉讼找谁","认为行政机关的行政行为侵犯自己的合法权益，可以按法律规定寻求救济。行政复议由有权的行政复议机关办理，行政诉讼由人民法院审理。有些情形依法应先申请复议。","本组为原创练习，未使用教材题号。 课标印刷第13页"],
    [197,"civics.r848.043","环境信息公开和公众监督","生态环境法典保障公民依法获取生态环境信息、参与和监督生态环境保护的权利。查看公开的监测结果可以了解环境状况，对涉嫌污染的行为向有关部门举报是参与监督。","本组为原创练习，未使用教材题号。 课标印刷第37页"],
    [198,"civics.r844.005","全面依法治国的领导和人民立场","坚持党的领导是全面依法治国的根本保证。坚持以人民为中心，要求法治建设回应人民的需要、依法保障人民权益。党的领导和国家机关依法履行各自职责相统一。","本组为原创练习，未使用教材题号。 课标印刷第35页"],
    [199,"civics.r845.019","古都格局和传统年俗怎样保存","北京中轴线的建筑、道路和空间格局体现了中国古代城市规划的智慧。春节的传统庆祝活动通过人们年年参与、代代传习延续。保护前者要关注遗存之间的联系，保护后者要让技艺和习俗继续有人传习。","本组为原创练习，未使用教材题号。 课标印刷第8页"],
    [200,"civics.r845.051","“三千孤儿入内蒙”中的民族团结","20世纪60年代初，内蒙古接收了来自上海等地的大批孤儿。保育人员和许多牧民家庭共同照料孩子，帮助他们健康成长。“三千孤儿入内蒙”的故事体现了各民族守望相助的深厚情谊。","本组为原创练习，未使用教材题号。 课标印刷第64页"],
    [201,"civics.r846.024","共同富裕看哪些方面","共同富裕面向全体人民，既包括物质生活的改善，也包括精神生活的丰富。人们可以通过不同的劳动和创造改善生活，推进共同富裕不要求每个人在同一时间取得完全相同的收入。","本组为原创练习，未使用教材题号。 课标印刷第41页"],
    [202,"civics.r846.025","职业教育与普通教育怎样选择","职业教育与普通教育具有同等重要地位。职业教育重视职业道德、专业知识和技术技能的培养。规划升学路径时，可以核对课程内容、实践机会和后续学习途径，看哪条路径适合自己的兴趣和发展目标。","本组为原创练习，未使用教材题号。 课标印刷第41页"],
    [203,"civics.r847.028","中国共产党人的初心和使命","为中国人民谋幸福、为中华民族谋复兴，是中国共产党人的初心和使命。理解这两个方面，可以联系人民生活的改善和国家、民族发展的长远目标。","本组为原创练习，未使用教材题号。 课标印刷第11页"],
    [204,"civics.r847.029","中华文明的统一性与和平性","中华文明具有突出的连续性、创新性、统一性、包容性、和平性。统一性体现中华民族多元一体、共同归属的向心力。和平性体现以和为贵、友好交往以及追求和平发展的价值取向。","本组为原创练习，未使用教材题号。 课标印刷第38页"],
    [205,"civics.r848.050","世界贸易组织解决哪些问题","世界贸易组织简称WTO，处理成员之间的多边贸易规则事务，为贸易谈判提供场所，并设有贸易争端解决机制。日常买卖纠纷与成员间围绕国际贸易规则的争端，处理途径不同。","本组为原创练习，未使用教材题号。 课标印刷第37页"],
    [206,"civics.r848.051","劳动创造价值与职业偏见","职业分工不同，劳动价值体现在满足社会需要、创造产品或提供服务等方面。选择职业既要了解自身条件，也要了解岗位实际要求。只按名气、制服或办公地点给职业分高低，容易忽视劳动者的贡献。","本组为原创练习，未使用教材题号。 课标印刷第41页"]
  ];
  for(const [index,id,title,note,cite] of lessons){
    const [key,init]=selectors[index], [prompt,controls,scene]=init(index);
    lab(id,title,'rm-885-'+key+'-'+id,'示意探究。'+prompt,controls,'核对依据',(values,show)=>{
      const [art,caption,proof='']=scene(...values.map(v=>f(v,7)));
      return [art,caption,proof+note+' ｜ '+cite];
    });
  }
  return labs;
})();
