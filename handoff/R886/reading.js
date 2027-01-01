// Listen, move, read and check. Activities retain the original course ids.
// The first line of the caption is passed to the device's local English voice.
const {labs:reading886Labs,art:readingArt886} = (() => {
  const {labs,lab,range:R,choose:C,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,paper,
    tree,person,rect:b,dot:d,line:l,path:p,txt:t,place:at,repeat:r,tap,grip}=projectLabKit('english880 reading886');
  const add=(id,title,task,controls,view,check='核对英文线索')=>{
    if(labs[id])throw Error('Duplicate model for '+id);
    lab(id,title,'reading-886-'+id.slice(8),task,controls,check,(v,show)=>{
      const [art,voice,hint,proof]=view(...v,show);
      return [art,voice+'\n'+hint,proof];
    });
    if(labs[id])englishPlayback880(labs[id],controls[0]);
  };
  const txt=(x,y,s,w,c=ink,size=15)=>t(x,y,s,c,Math.min(size,w/Array.from(String(s)).reduce((a,j)=>a+(/[\u4e00-\u9fff]/.test(j)?1.03:.64),0)));
  const caption=art=>'<g data-caption="">'+art+'</g>';
  const titleBar=s=>b(0,0,360,30,ink,0)+caption(txt(180,20,s,332,paper,15));
  const tab=(x,y,w,name,on=false,size=14)=>b(x-w/2,y-15,w,30,on?gold:paper,8,on?ochre:'#a8c6c4')+txt(x,y+5,name,w-7,ink,size);
  const split=raw=>raw.split('|').map(e=>e.split('='));
  const pale='#f8f2e6',rust='#b65938',peach='#ffd8bc',red='#e35244',green='#79bb65',grass='#98cba0',aqua='#87cddf',night='#294761',purple='#76569b',sand='#edb783',mist='#cadddf',pink='#f5a8aa',moss='#457e5c';
  const shape=(s,c=paper,edge=ink,w=1.65)=>p(s,c,edge,w);
  const draw=(s,c=ink,w=2)=>p(s,'none',c,w);
  const box=(x,y,w,h,c=paper,round=3,stroke=ink)=>b(x,y,w,h,c,round,stroke,1.7);
  const round=(x,y,radius,c=paper)=>d(x,y,radius,c,ink,1.7);
  const pill=(s,c=jade,fg=paper)=>box(-22,-13,44,26,c,6,c)+txt(0,4,s,40,fg,14);
  const note=(s,c=paper)=>box(-20,-18,40,36,c)+b(-19,-17,38,8,teal,1)+txt(0,8,s,35,ink,14);
  const face=(mood=0,c=gold)=>round(0,0,19,c)+d(-7,-3,1.9,ink)+d(7,-3,1.9,ink)+draw(mood>0?'M-8 5Q0 14 8 5':mood<0?'M-8 9Q0 0 8 9':'M-6 6Q0 9 6 6')+(mood===-2?draw('M-11 -10L-4 -7M11 -10L4 -7'):mood===-3?draw('M-11 -7L-4 -10M11 -7L4 -10'):'');
  const cloud=(x,y,s=1)=>at(x,y,d(-9,0,6,paper)+d(-1,-5,9,paper)+d(8,-1,7,paper)+b(-10,-3,19,9,paper,2),s);
  const moon=d(28,-21,9,pale)+d(32,-24,8,night)+r(7,j=>d(-40+j*11,-26+j*5%13,1,paper));
  const field=b(-51,-37,102,74,sky,7)+d(29,-21,10,gold)+cloud(-24,-20,.75)+p('M-51 8Q-27-11 4 5Q28-5 51 3V32Q51 37 46 37H-46Q-51 37-51 32Z',grass);
  const floor=(c,base=sand)=>b(-51,-37,102,74,c,7)+b(-51,12,102,25,base,5);
  const sea=b(-51,7,102,30,aqua,5)+r(10,j=>l(-46+j*19%84,13+j*7%20,-38+j*19%84,13+j*7%20,paper,1.5));
  const hills=p('M-51 7L-24-24 -6-4 9-30 39 3 51-6V10H-51Z',moss)+p('M-34-13L-24-24-15-14-24-16ZM-2-14L9-30 22-16 9-20Z',paper);
  const wood=tree(-32,20,.98)+tree(34,16,1.2);
  const rain=r(19,j=>l(-45+j*21%93,-28+j*11%42,-48+j*21%93,-21+j*11%42,blue,1.8));
  const snow=r(32,j=>d(-46+j*21%93,-32+j*11%49,1.9,paper));
  const shelf=box(-43,-27,86,44,sand,2)+r(2,k=>b(-41,-25+k*21,82,18,rust,0)+r(12,j=>b(-40+j*6.6,-24+k*21+j*3%5,5.8,17-j*3%5,[aqua,gold,pink,mint,teal][(j+k*2)%5],1)));
  const room=windowed=>floor('#f6e7cf')+(windowed?box(-42,-30,31,29,aqua,1)+l(-26,-29,-26,-3,paper)+l(-41,-15,-12,-15,paper):'');
  const stage=floor(night,sand)+p('M-50-31Q-50-36-43-36H-25Q-25-5-38-2L-32 16H-50ZM50-31Q50-36 43-36H25Q25-5 38-2L32 16H50Z',red)+p('M-10-36L-29 24Q0 30 29 24L10-36Z','#ffedbe67');
  const back={
    day:field,park:field+wood,lake:field+hills+sea,beach:field+sea+b(-51,19,102,18,'#f0d7a6',6),
    sea:field+sea,road:field+b(-51,8,102,29,'#7a989e',5)+l(-44,28,45,28,paper,2,'11 7'),
    forest:field+tree(4,11,1)+wood,room:room(true),desk:room(false)+b(-51,5,102,32,sand,6),
    books:room(false)+shelf,dusk:floor(night,'#597881')+moon,stage,sky:floor(sky,aqua)+cloud(-27,-21)+cloud(27,3),
    night:b(-51,-37,102,74,night,7)+moon,light:b(-51,-37,102,74,pale,7),cool:b(-51,-37,102,74,'#dff1ed',7),
    snow:floor('#9abbcc','#f5fcff')+hills+snow,rain:floor('#b3cbd2','#9baeb2')+rain+cloud(19,-22),
    winter:floor('#a2c1d3',paper)+tree(-34,13,1.1)+snow,marsh:field+sea+tree(-34,15,.9)
  };
  // Each storyboard below names its own setting and props. Short layouts
  // share a local coordinate system, so a sketch can be enlarged independently.
  const door=(s='',open=false)=>box(-15,-21,30,42,open?night:rust,1)+(open?shape('M-15-21L-4-15V17L-15 21Z',sand):d(9,2,2,gold))+(s?box(-10,-16,20,15,pale,1)+txt(0,-4,s,18):'');
  const house=(roof=rust,open=false)=>box(-20,-8,40,27,pale,1)+shape('M-25-8L0-22 25-8Z',roof)+at(0,8,door('',open),.51)+r(2,j=>box(-17+26*j,-2,8,10,sky,1));
  const civic=(sign='',open=false)=>box(-21,-11,42,31,sand,1)+at(0,9,door('',open),.52)+r(4,i=>box([-20,-12,8,16][i],-9,4,29,paper,1))+shape('M-24-10L0-22 24-10Z',pale)+box(-24,18,48,4,pale,0)+(sign?pill(sign):'');
  const shop=(open=true)=>box(-20,-13,40,33,pale,1)+(open?box(-16,-4,17,18,aqua,1)+at(11,8,door('',true),.54):r(6,j=>l(-18,-3+j*4,18,-3+j*4,muted,3)))+r(6,i=>box(-24+i*8,-17,8,13,i%2?paper:red,3));
  const wheel=(x,y,size=5)=>d(x,y,size,ink)+d(x,y,size*.47,paper);
  const vehicle=(bodyColor=gold,name='',coach=true)=>{
    const glass=coach?box(-24,-15,48,26,bodyColor,5)+r(4,j=>b(j*11-21,-12,9,11,night,2)+l(j*11-20,-9,j*11-18,-11,paper,1)):
      shape('M-24 9V-3L-17-6-10-15H9L18-5 24-3V9Z',bodyColor)+p('M-13-6L-8-12H-1V-6ZM2-6V-12H8L14-6Z',night);
    return glass+b(-22,5,44,4,pale,1)+wheel(-14,11,6)+wheel(14,11,6)+(name?at(0,3,pill(name),.49):'');
  };
  const train=s=>shape('M-25-14H6Q20-13 25 10H-25Z',paper)+shape('M-22-10H5Q13-10 17-3H-22Z',blue)+l(-23,6,21,6,teal,3)+wheel(-16,11)+wheel(12,11)+l(-26,17,26,17,ink,2)+at(-7,2,pill(s,orange),.49);
  const bike=(flat=false)=>round(-15,7,10,'none')+(flat?shape('M5 10Q7-5 17-3Q27-1 25 16H6Z','none'):round(15,7,10,'none'))+
    draw('M-15 7L-9-6 9-6-1 7H-15M-1 7L-11-12M15 7L7-15H12',rust,3)+l(-16,-13,-8,-13,ink,3)+d(-1,7,3,ink);
  const boat=(c=blue)=>shape('M-23 5H23L13 17H-12Z',c)+l(-2,6,-2,-21,ink,2)+shape('M1-20V2H20Z',paper)+shape('M-5-12V2H-17Z',gold);
  const plane=shape('M-23-11L-14-3H-5L-12-20H-3L9-3H18Q33 2 18 5H8L-5 20H-13L-6 5H-18Z',paper)+l(10,0,16,0,blue,3);
  const shoot=shape('M1-22Q15-12 10 11H-9Q-13-12 1-22Z',paper)+shape('M-10-1L-17 12-10 9M10-1L17 12 10 9M-5 12L0 22 5 12Z',red)+round(0,-5,5,blue);
  const muted='#79989a',bark='#8b573a';
  const prop={
    door:door(),noRoom:door('?'),room4:door('4'),open:door('',true),home:house(),inside:house(teal,true),town:house(blue)+at(-20,10,house(),.76),
    school:house(red)+l(0,-22,0,-29)+p('M0-29H15L12-24H0Z',red)+round(0,-8,5,paper)+draw('M0-11V-8L3-7',ink,1.2),
    museum:civic(),hall:civic('',true),store:shop(),shut:shop(false),barn:house(red)+draw('M-6-1L6 18M6-1L-6 18',pale,2),
    bus:vehicle(),van:vehicle(teal,'',false),car:vehicle(red,'',false),train:train(''),railA:train('A'),railB:train('B'),bike:bike(),flat:bike(true),boat:boat(),sail:boat(orange),plane,rocket:shoot,
    windCart:box(-22,8,44,5,teal,2)+wheel(-13,16,5)+wheel(13,16,5)+l(-5,-22,-5,8)+shape('M-2-21V5H18Z',gold),
    tent:shape('M-23 17L-8-17H6L23 17Z',gold)+shape('M-23 17L-8-17 6 17Z',orange)+shape('M-16 17L-8-2-2 17Z',night),
    wall:box(-24,-11,48,30,sand,0)+r(4,j=>l(-24,-5+6*j,24,-5+6*j,rust,1)+r(4,k=>l(-21+k*13+j%2*6,-10+j*6,-21+k*13+j%2*6,-5+j*6,rust,1))),
    tower:r(3,i=>box(-13,-20+i*14,26,14,sand,0)+r(2,k=>box(-9+12*k,-17+14*i,6,8,night,1)))+shape('M-18-21L0-27 18-21Z',rust),
    bridge:draw('M-26 15Q0-35 26 15',bark,6)+l(-27,-9,27,-9,bark,4)+r(6,j=>l(j*10-25,-9,j*10-25,-17,bark))+l(-26,-17,26,-17,bark),
    stairs:r(4,j=>box(-23+j*12,8-j*8,12,j*8+10,sand,1)),
    castle:box(-20,-10,40,28,sand,1)+r(3,j=>box(-22+j*17,-18,11,12,sand,1))+shape('M-6 18V10Q0 0 6 10V18Z',bark),
    gate:box(-23,-16,46,6,rust,1)+r(2,j=>box(-19+32*j,-11,6,30,red,1))+l(-25,-20,25,-20,ink,5),
    desk:box(-22,-7,44,7,sand,1)+r(2,j=>box(-19+j*33,0,5,20,bark,1)),
    chair:box(-17,-19,33,16,sand,2)+box(-17,0,34,6,sand,2)+r(2,j=>l(-14+j*28,-6,-14+j*28,19,bark,4)),
    bed:box(-24,-5,48,17,teal,4)+box(-21,-11,14,12,paper)+box(-4,-8,28,18,aqua)+r(2,j=>l(-22+j*44,j?-6:-19,-22+j*44,17,bark,4)),
    sofa:box(-21,-14,42,30,teal,8)+box(-17,-2,34,14,mint,4)+r(2,j=>box(-25+j*41,-5,9,20,teal)),
    deskLamp:draw('M-13 16H13M0 16V-10',ink,4)+shape('M-17 3L-10-17H10L17 3Z',gold),
    mirror:box(-3,11,6,11,ochre)+round(0,-4,16,aqua)+draw('M-9-5L-3-11M-6-1L3-10',paper,2),
    sign:l(0,-14,0,21,bark,4)+shape('M-21-16H9L20-5 9 5H-21Z',gold)+draw('M-9-5H9L5-9M9-5L5-1'),
    fork:draw('M0 24L0 3-18-20M0 3L18-20',sand,9),fast:draw('M-23-7H5M-12 2H20M-23 11H3',blue,3),
    speed:draw('M-13-14L0 0-13 14M1-14L14 0 1 14',jade,4),
    left:draw('M20 0H-20L-10-9M-20 0L-10 9',jade,4),right:draw('M-20 0H20L10-9M20 0L10 9',jade,4),
    up:draw('M0 20V-20L-9-10M0-20L9-10',jade,4),plus:draw('M-11 0H11M0-11V11',jade,5),
    minus:l(-11,0,11,0,coral,5),cross:draw('M-13-13L13 13M-13 13L13-13',coral,5),
    ok:draw('M-17 0L-5 12 17-14',jade,6),question:round(0,0,18,paper)+t(0,8,'?',ink,24),
    no:round(0,0,22,'none')+d(0,0,21,'none',red,4)+l(-15,-15,15,15,red,4),
    loop:draw('M14-9A17 17 0 1 0 16 7M14-9L3-10M14-9L14-20',jade,4),
    star:shape('M0-22L6-7H22L9 4 14 20 0 10-14 20-9 4-22-7H-6Z',gold),
    heart:shape('M0-10C-14-31-33-7 0 19C33-7 14-31 0-10Z',red)
  };
  const kid=(shirt=teal,action='',hair=ink)=>{
    const run=action==='run',hand=action==='wave';
    return draw(run?'M0 2L10 7 15 18M0 2L-8 12-17 8':'M-5 5L-6 19M5 5L6 19',ink,5)+
      draw(hand?'M-7-4L-16-12-17-21M7-5L15 3':run?'M-5-3L-13-5-18 1M7-4L14 0 18-7':'M-5-3L-14 4M6-3L13 4',peach,5)+
      box(-9,-9,18,17,shirt,5)+d(0,-16,11,peach,ink,1.5)+p('M-11-15Q-14-28 0-28Q12-28 11-16L4-20-2-19-5-22Z',hair)+
      d(-4,-15,1,ink)+d(4,-15,1,ink)+draw('M-3-12Q0-9 3-12',ink,1);
  };
  const group=(n,shirt=teal)=>r(n,j=>at((j-(n-1)/2)*Math.min(31,89/n),j%2?4:0,kid([shirt,orange,blue,purple,red][j%5]),Math.min(.89,3/n)));
  const hat=c=>shape('M-17 5Q-16-18 0-16Q17-16 16 5Z',c)+box(-20,3,43,8,c,3)+l(-5,-11,-6,2,paper,2);
  const top=(color=green,sign='')=>shape('M-10-18L-20-12-24 7-15 9-13-2-14 19H14L13-2 15 9 24 7 20-12 10-18 6-19Q0-10-6-19Z',color)+
    (sign?t(0,8,sign,paper,14):draw('M0-14V18M-11 10H-5M5 10H11',ink,1.6));
  const speech=(s,c=paper)=>shape('M-23-13H23V11H-4L-14 19-12 11H-23Z',c)+txt(0,4,s,39,ink,14);
  const stamp=(s,c=jade)=>round(0,0,18,c)+txt(0,5,s,31,paper,14);
  const bell=shape('M-18 12Q-12 7-12-4Q-12-16 0-16Q12-16 12-4Q12 7 18 12Z',gold)+round(0,15,4,gold)+round(0,-17,3,gold);
  const medal=(f=gold)=>shape('M-18-19H-7L0-7 7-19H18L4 3H-4Z',blue)+round(0,8,13,f)+at(0,8,prop.star,.39);
  const movement=draw('M-16-18L-21-13M16-18L21-13M-19-6L-25-4M19-6L25-4',rust,2.5);
  const palm=shape('M-9 19L-19-1Q-23-9-16-6L-10-1V-15Q-8-22-5-15V-5-19Q-2-25 1-19V-5-19Q5-23 7-17V-3-12Q11-18 13-11L15 4 8 19Z',peach);
  const ball=round(0,0,16,paper)+shape('M0-7L7-2 5 6H-5L-7-2Z',ink)+draw('M0-7V-16M7-2L15-6M5 6L10 12M-5 6L-10 12M-7-2L-15-6',ink,2);
  const jump=at(0,-4,kid(red,'run'),.9,-20)+l(-19,21,19,21,moss,2);
  const body=shape('M-17-12L-9-20 0-11 9-20 17-12 14 19H-14Z',pale)+box(-14,-6,28,25,paper,4)+round(0,-9,10,peach);
  Object.assign(prop,{
    child:kid(),boy:kid(orange),girl:kid(red,'',bark),run:kid(blue,'run'),wave:kid(red,'wave'),jump,
    curly:kid(gold)+r(6,j=>d(-10+j*4,-23-j%2*3,4,ink)),thin:person(0,21,teal,1),
    teacher:kid(purple,'wave'),elder:kid(blue,'','#89969b'),family:group(3),friends:group(2),class:group(5),crowd:group(4),
    baby:body,happy:face(1),proud:face(1)+at(16,16,prop.star,.52),nervous:face(-3)+d(16,-15,4,aqua),angry:face(-2,orange),
    sad:face(-1),sorry:face(-1,peach)+d(-9,3,3,blue),calm:face(0,mint),tired:face(-1,pale)+draw('M-10-3H-5M5-3H10',ink,3),
    shout:face(-3)+d(0,7,6,ink)+movement,sleep:face(0,pale)+draw('M-10-3H-5M5-3H10',ink,3)+t(19,-13,'z',blue,14),
    clap:at(3,0,palm,.87,20)+at(-6,0,palm,.86,-12)+movement,palm,talk:speech('…'),ask:speech('?'),speak:speech('!'),
    cap:hat(blue),hats:at(-12,-6,hat(blue),.7)+at(11,7,hat(purple),.7),scarf:box(-15,-11,30,12,red,5)+at(6,8,box(-5,-12,10,28,red,2),1,-17),
    coat:top(),dark:top('#426886'),shirt:top(blue),small:top(blue,'S'),medium:top(blue,'M'),redM:top(red,'M'),
    shorts:shape('M-16-12H16L21 13H4L0 4-4 13H-21Z',blue)+l(-16,-7,16,-7,paper),
    belt:box(-23,-5,46,10,bark,2)+box(-7,-7,14,14,gold,1),
    glove:shape('M-11 17L-20-2Q-20-12-10-5V-13Q-6-26 9-18Q17-15 14 3L9 17Z',red)+box(-11,13,21,8,pink),
    medal:medal(),silver:medal('#c2d8dd'),bell,ball,
    tennis:draw('M-15 19L-5 6',ink,5)+round(4,-6,13,mint)+r(3,i=>l(-5,-10+i*5,13,-10+i*5,teal,1)+l(i*5,-15,i*5,3,teal,1))+round(13,15,5,gold),
    pool:round(-6,0,8,peach)+draw('M-3 9L8-10 20-4',rust,5)+draw('M-22 8Q-17 13-11 8T0 8T11 8T22 8M-22 16Q-17 21-11 16T0 16T11 16T22 16',blue,3),
    chess:shape('M-15 18L-12 11Q-2-5-5-9H5Q2-5 12 11L15 18Z',paper)+round(0,-11,9,paper)+l(-10,10,10,10),
    relay:at(0,0,box(-4,-20,8,40,orange),1,30)+movement,
    umbrella:shape('M-24-2Q-19-20 0-20Q19-20 24-2Z',red)+draw('M0-21V12Q-1 24-8 16',ink,3),
    kite:shape('M-17-6L0-23 17-6 0 13Z',red)+draw('M0-22V13Q-2 20 11 21M-15-6H15',paper,1.5)+draw('M0 13Q-2 20 11 21',ink,1.5),
    lantern:round(0,-16,5,'none')+box(-16,-13,32,27,red,10)+l(0,-12,0,12,gold,3)+l(-5,14,5,14,ink,3)+l(0,16,0,22,orange,4),
    shine:r(8,i=>at(0,0,l(0,-16,0,-22,gold,4),1,45*i)),sun:round(0,0,12,gold)+r(8,i=>at(0,0,l(0,-16,0,-21,gold,3),1,45*i)),
    flag:l(-18,-21,-18,19,ink,3)+shape('M-17-19Q-6-22 2-17T20-16V3Q10 7 1 2T-17 0Z',red),
    balloons:r(3,j=>l(-13+j*13,-6,j,22)+round(-13+j*13,-6-j%2*8,10,[aqua,red,gold][j])),
    drum:box(-19,-9,38,25,red)+draw('M-17-5L-9 12 0-5 9 12 17-5',gold,2.5)+draw('M-15-20L9-9M15-20L-9-9',bark,3),
    flute:at(0,0,box(-25,-4,50,8,sand)+r(5,i=>d(-10+i*5,0,1.5,ink)),1,-34)
  });
  const pen=(c=gold)=>at(0,0,box(-4,-18,8,30,c,1)+shape('M-4 12H4L0 21Z',sand)+l(-3,-13,3,-13,ink,2),1,35);
  const bag=(c=orange)=>box(-8,-22,16,9,'none')+box(-16,-16,32,35,c,8)+box(-12,3,24,12,pale,3)+l(-7,7,7,7);
  const envelope=(c=pale)=>box(-22,-14,44,28,c)+draw('M-21-12L0 4 21-12M-20 12L-6 0M20 12L6 0');
  const sheet=(c=paper,n=4)=>box(-16,-20,32,40,c,2)+r(n,i=>l(-10,-12+i*7,i===n-1?5:10,-12+i*7,teal,2));
  const screen=(inside='',c=sky)=>box(-23,-19,46,32,c,4)+l(0,13,0,19,ink,5)+l(-10,20,10,20,ink,3)+at(0,-3,inside,.67);
  const clock=(h,m=0)=>{
    const hand=(n,a,w,c)=>at(0,0,l(0,0,0,-n,c,w),1,a);
    return round(0,0,21)+r(12,j=>at(0,0,l(0,-17,0,-19,ink,1.3),1,30*j))+hand(11,h*30+m/2,3,ink)+hand(15,m*6,2,coral)+d(0,0,2,ink);
  };
  const book=(c=paper)=>shape('M-23-15Q-12-19 0-13Q13-19 23-15V16Q12 12 0 18Q-12 12-23 16Z',c)+l(0,-13,0,16)+r(3,i=>l(-18,-9+i*7,-6,-7+i*7,teal,2)+l(18,-9+i*7,6,-7+i*7,teal,2));
  const casebox=box(-21,-14,42,31,sand,1)+box(-5,-14,10,15,pale,0,'none')+l(-20,-6,20,-6);
  const landscape=box(-23,-17,46,34,paper,1)+d(8,-6,5,gold)+p('M-20 12L-7-10 5 5 13-2 20 12Z',teal);
  const jar=(col=paper)=>box(-12,-14,24,33,col,3)+box(-14,-19,28,6,teal,2)+box(-10,-4,20,11,paper,1);
  const watch=box(-6,-22,12,44,sand)+at(0,0,clock(9,30),.68);
  const littleMap=shape('M-23-13L-7-19 9-13 23-19V13L9 19-7 13-23 19Z',pale)+draw('M-7-17V13M9-12V18',sand)+draw('M-17 10L-3-4 6 4 15-7',jade,2.6)+d(15,-7,3,red);
  const key=round(-11,-10,9,gold)+round(-12,-11,3,pale)+draw('M-5-4L16 17M14 15L19 10M7 8L12 3',ochre,5);
  Object.assign(prop,{
    pen:pen(blue),pencil:pen(),paper:sheet(paper,0),note:sheet(),bag:bag(),redBag:bag(red),blueBag:bag(blue),
    ruler:at(0,0,box(-23,-6,46,12,gold,1)+r(11,j=>l(-20+j*4,-6,-20+j*4,j%2?-2:1,ink,1.4)),1,-36),
    rubber:at(0,0,box(-19,-9,38,18,pink)+box(-19,-9,23,18,pale),1,-32),
    write:sheet()+at(11,1,pen(),.85),book:book(),pages:at(-4,-2,sheet(sky),.88,-10)+at(4,4,sheet(),.92,6),
    dictionary:box(-17,-20,34,40,blue)+l(-11,-19,-11,19,pale)+t(4,4,'A-Z',paper,12),
    art:landscape+at(13,0,pen(),.85),photo:landscape,album:at(-3,-5,landscape,.86,-8)+at(4,5,landscape,.86,6),
    map:littleMap,letter:envelope(),mail:screen(envelope()),video:screen(shape('M-9-14L13 0-9 14Z',paper),blue),
    screen:screen(),laptop:screen(book()),code:screen(txt(0,4,'&lt;/&gt;',65,paper,14),night),
    camera:box(-23,-12,46,30,night,6)+box(-11,-17,22,6,pale)+round(0,3,12,sky)+d(0,3,8,blue)+d(-3,1,3,paper)+d(16,-5,3,red),
    film:box(-24,-17,48,34,ink)+box(-17,-10,34,20,sky)+r(7,i=>b(i*6-20,-15,4,3,paper,0)+b(i*6-20,12,4,3,paper,0))+shape('M-4-7L9 0-4 7Z',teal),
    phone:box(-12,-21,24,42,night,5)+b(-10,-16,20,28,sky,1)+d(0,16,2,paper),
    message:at(-6,0,box(-12,-21,24,42,blue,4),.94)+at(7,2,speech('…'),.75),
    mic:box(-9,-20,18,26,night,8)+draw('M-15-5Q-15 12 0 12T15-5M0 12V20M-9 20H9',ink,3)+r(3,i=>l(-5,i*5-14,5,i*5-14,paper,1)),
    radio:box(-21,-12,42,29,teal,6)+round(-8,3,10,night)+l(-15,-12,11,-23)+l(6,-6,16,-6,gold,3)+round(10,6,4,gold),
    sound:draw('M-13-9Q-4 0-13 9M-4-15Q12 0-4 15M6-20Q30 0 6 20',jade,3),
    clock:clock(9),watch,suit:top(paper)+at(0,0,stamp('+',blue),.56),
    key,box:casebox,stamp:box(-17,-20,34,40,pink,0)+box(-13,-16,26,32,pale,0)+t(0,5,'¥1',coral,15),
    money:round(0,0,19,gold)+d(0,0,15,'none',ochre,1.5)+t(0,6,'$',ochre,19),
    globe:round(0,0,19,aqua)+shape('M-18-4L-7-15-2-14-7-6-5 2-12 6-13 13-18 5ZM2-3L14-9 18 2 7 15 1 8Z',green,'none'),
    tool:draw('M-15 16L9-8',ink,8)+draw('M6-18L2-7 10-1 20-7',teal,6)+d(-14,15,2,mint),
    wheel:round(0,0,18,'none')+r(6,j=>at(0,0,l(0,0,0,18,ink,2.6),1,j*60))+d(0,0,4,orange),
    idea:round(0,-6,14,gold)+draw('M-8 7H8M-6 12H6M-4 17H4',ink,3)+draw('M-6-8L0 1 6-8',ochre),
    pattern:r(3,j=>round(-16+j*16,-9,6,j%2?gold:teal)+round(-16+j*16,9,6,j%2?gold:teal)),
    glass:round(-5,-5,14,'#ffffff44')+l(5,5,19,19,ink,6)+l(-14,-7,-8,-13,paper,3),
    printer:box(-17,-21,34,20,paper)+box(-23,-9,46,20,teal)+at(0,13,sheet(),.58),
    science:shape('M-6-18H6V-5L20 15Q21 20 15 20H-15Q-21 20-20 15L-6-5Z',paper)+p('M-8 0H8L18 17H-18Z',aqua)+l(-8,-18,8,-18,ink,3)+d(3,9,3,paper),
    flagPin:shape('M0 21Q-26-11-8-18Q5-26 14-13Q19-4 0 21Z',red)+round(0,-6,6,paper),
    roll:box(-19,-14,38,28,pale)+r(2,j=>box(-22+j*38,-18,6,36,sand))+draw('M-9 2Q-3-7 4 1T11-2',blue)
  });
  const apple=(c=red)=>draw('M0-9Q0-18 11-18',moss,4)+shape('M0-10C-20-21-23 19-5 18Q0 16 5 18C23 19 20-21 0-10Z',c);
  const flower=(c=pink)=>r(6,j=>at(0,0,d(0,-10,8,c,rust,1),1,60*j))+round(0,0,6,gold);
  const leaf=shape('M-16 12Q-21-16 16-16Q18 15-16 12Z',green)+draw('M-19 18L9-8',moss);
  const shootPlant=(age=1)=>shape('M-18 7H18L14 24H-14Z',pale)+draw('M0 6V'+(age===1?0:-14),moss,3)+at(7,age>1?-8:0,leaf,.42)+at(-7,age>1?-8:0,leaf,.42,-98)+(age===3?at(0,-19,flower(gold),.58):'');
  const bean=shape('M-13-2Q-12-12-2-8Q1-3 9-7Q16-5 11 4Q-7 13-13-2Z',bark);
  const sprout=n=>shape('M-16-8H16L13 22H-13Z','#ffffff8c')+at(0,5,bean,.8)+(n?draw('M-6 6Q2 11-4 17',ochre,2):'')+(n>1?l(0,2,0,-13,moss,3)+at(7,-15,leaf,.46)+at(-7,-15,leaf,.46,-95):'');
  const animal=(color,kind)=>{
    const ears=kind==='bear'?round(-12,-13,7,color)+round(12,-13,7,color):kind==='dog'?round(-15,-3,9,bark)+round(15,-3,9,bark):kind==='rabbit'?box(-12,-25,8,23,color,4)+box(4,-25,8,23,color,4):shape('M-14-1L-17-20-4-11H4L17-20 14-1Z',color);
    return ears+round(0,1,16,color)+d(-6,-1,2,ink)+d(6,-1,2,ink)+d(0,7,6,pale)+p('M-4 4H4L0 8Z',ink)+(kind==='cat'?draw('M-9 5L-22 2M-9 8L-21 10M9 5L22 2M9 8L21 10',ink,1.2):'');
  };
  const bird=(swan=false,c=paper)=>shape('M-22-2Q2 1 8-6L14-2Q17 16 0 16Q-13 16-22-2Z',c)+(swan?draw('M9-1Q1-7 9-17',c,7):'')+round(10,swan?-16:-5,8,c)+d(12,swan?-18:-7,1.5,ink)+p('M16 '+(swan?'-18l8 3-8 2':'-7l8 3-8 2')+'Z',orange)+draw('M-12 4Q-5 12 3 6',ochre);
  const bowl=(c=paper)=>shape('M-22-2H22Q19 17 0 17Q-19 17-22-2Z',c)+l(-8,17,8,17,blue,3);
  const meal=(item)=>item+bowl(paper);
  const mug=(c=pale)=>round(16,0,8,c)+box(-16,-12,31,28,c,5)+l(-13,-8,12,-8,ochre,4);
  const water=shape('M0-21Q24 9 8 16Q0 20-8 16Q-24 9 0-21Z',aqua)+draw('M-8 0Q-10 6-4 9',paper,2);
  Object.assign(prop,{
    plant:shootPlant(1),tallPlant:shootPlant(2),bloom:shootPlant(3),seed:sprout(0),root:sprout(1),sprout:sprout(2),leaf,flower:flower(),bean,
    tree:tree(0,23,1.13),log:box(-21,-11,41,22,sand)+round(13,0,11,sand)+d(13,0,6,'none',ochre,2),
    grass:r(7,j=>l(j*6-18,16,j*6-22,j%2?-16:-7,green,4)),
    grassland:b(-23,-16,46,32,green,2)+r(4,i=>l(-21,-11+i*8,21,-11+i*8,pale)),
    rose:l(0,1,0,20,moss,4)+at(0,-9,flower(red),.76)+at(7,12,leaf,.48),
    bird:bird(false,blue),duck:bird(false,gold),swan:bird(true),hen:bird()+d(9,-14,4,red),
    owl:round(0,1,18,bark)+round(-7,-3,8,pale)+round(7,-3,8,pale)+d(-6,-3,3,ink)+d(6,-3,3,ink)+p('M-4 4H4L0 10Z',gold),
    fox:animal(orange,'fox'),cat:animal(sand,'cat'),dog:animal(pale,'dog'),bear:animal(bark,'bear'),rabbit:animal(paper,'rabbit'),redRabbit:animal(red,'rabbit'),
    cow:animal(bark,'bear')+box(-12,4,24,12,peach,5)+d(-4,10,1.6,ink)+d(4,10,1.6,ink),
    mouse:animal('#adb9c3','bear')+d(0,8,4,pink)+draw('M-6 7L-22 4M6 7L22 4',ink,1),
    fish:shape('M-13 0L-23-12V12L-13 0Q1-20 22 0Q1 20-13 0Z',aqua)+d(12,-2,2,ink),
    bread:shape('M-16 16V0Q-27-7-17-14Q0-24 17-14Q27-7 16 0V16Z',sand)+box(-12,-10,24,23,pale,5,'none'),
    bowl:bowl(aqua),rice:meal(d(0,-6,11,paper)+d(-10,-5,8,paper)+d(10,-5,8,paper)),
    soup:meal(b(-21,-8,42,9,orange,5)+r(3,i=>draw('M'+(i*11-12)+'-10q-4-5 0-9',rust,2))),
    noodles:meal(r(4,j=>draw('M'+(-14+j*6)+'-2q-3-13 2-13',gold,4))+l(-10,-11,20,-19,bark,3)),
    tea:mug(mint),cup:mug(),jar:jar(red),milk:jar(),juice:box(-11,-11,22,31,gold,3)+draw('M0 3L3-15 14-20',coral,3),
    spoon:at(0,0,l(0,-9,0,19,blue,5)+round(0,-11,9,sky),1,27),
    cake:box(-21,-6,42,22,pink)+l(-18,4,18,4,paper,5)+r(3,i=>l(-11+11*i,-7,-11+11*i,-16,blue,3)+d(-11+11*i,-19,3,gold)),
    sweet:shape('M-22-11L0-1 22-11V11L0 1-22 11Z',red)+round(0,0,11,pink),
    riceCake:r(3,j=>box(j*13-19,-8+j%2*5,12,15,paper,5)),
    pea:round(0,0,12,green),pear:shape('M-5-12Q0-19 5-12C5-4 17-3 15 9Q13 21 0 18Q-13 21-15 9C-17-3-5-4-5-12Z',gold)+l(0,-14,4,-20,moss,3),
    apple:apple(),leafy:round(0,0,17,green)+at(-6,5,leaf,.9,-55)+at(6,6,leaf,.9),
    carrot:at(0,0,shape('M-10-10H10L0 21Z',orange)+draw('M0-11L-5-19M0-11L5-19',moss,5),1,36),
    onion:round(0,2,16,pink)+l(0,-12,0,-21,moss,4)+draw('M0-14Q-12 6 0 18Q12 6 0-14',rust,1.6),
    cucumber:at(0,0,box(-6,-23,13,46,green,6),1,39),egg:shape('M0-19C15-19 24 19 0 19C-24 19-15-19 0-19Z',pale),
    salad:meal(at(-10,-7,leaf,.75,-30)+at(3,-7,apple(),.54)+at(13,-6,leaf,.59)),
    water,soap:r(4,j=>round(-12+j*9,-7+j%2*13,7,aqua)),
    ice:box(-17,-13,32,28,sky)+draw('M-11-2L-5-8M-8 6L3-5',paper,2),
    basket:shape('M-23-3H23L15 17H-15Z',sand)+draw('M-14-3Q0-32 14-3',bark,3)+r(4,i=>l(-12+i*8,0,-12+i*8,14,ochre,1)),
    cloud:cloud(0,0,1.5),wind:draw('M-21 2H13Q25-4 15-11M-19 10H6Q16 13 10 18M-22-8H-6Q1-15-6-17',blue,3),
    road:b(-22,-16,44,32,'#7e989e',2)+l(-20,0,20,0,paper,3,'9 6'),
    mountain:at(0,0,hills,.5),red:round(0,0,17,red),blue:round(0,0,17,blue),brown:round(0,0,17,bark),white:round(0,0,17,paper)
  });
  const rates=(lo,hi)=>r(2,j=>{
    const n=j?hi:lo,h=n*1.25,color=j?coral:blue,x=j?12:-12;
    return b(x-6,-17,12,39,paper,5)+b(x-6,22-h,12,h,color,5)+t(x,17-h,n+'°',color,12);
  });
  const growth=(fruit,s)=>prop.tree+r(5,i=>at([-10,9,0,5,-6][i],[-5,-4,-13,-18,-16][i],fruit,s));
  Object.assign(prop,{
    blossoms:growth(flower(),.22),tiny:growth(apple(green),.15),ripe:growth(apple(),.26),vanish:at(0,0,prop.cross,.6),
    low12:rates(12,20),low11:rates(11,19),low15:rates(15,22),line:draw('M-19 12L-4-3 7 7 18-16',teal,4),
    cameraBall:prop.photo+at(0,0,ball,.54),boss:kid(blue)+at(7,4,prop.star,.4),faceCap:kid()+at(0,-24,prop.cap,.61),
    wetBoat:prop.boat+at(14,-7,water,.55),lamp:prop.deskLamp,arrow:prop.right,people:prop.friends
  });
  const times=(n,item)=>r(n,j=>{
    const cols=n<=3?n:Math.ceil(n/2),i=Math.floor(j/cols),width=i?n-cols:cols,s=Math.min(.75,1.92/cols,n<=3?1:.66);
    return at((j%cols-(width-1)*.5)*78/cols,n<=3?0:-16+i*31,item,s);
  });
  const sprite=key=>{
    if(key.startsWith('@'))return note(key.slice(1).replaceAll('_',' '));
    if(key.startsWith('#'))return clock(...key.slice(1).split('.').map(Number));
    if(key.includes('*')){const [name,n]=key.split('*');return times(+n,sprite(name));}
    if(!(key in prop))throw Error('Missing illustration '+key);
    return prop[key];
  };
  // Layout: setting:prop,x,y,scale,angle+anotherProp. Coordinates are
  // optional; a pair or trio without coordinates shares the frame equally.
  const sketch=raw=>{
    const [context,objects='']=raw.includes(':')?raw.split(':'):['light',raw];
    if(!(context in back))throw Error('Missing setting '+context);
    if(!objects)return back[context];
    const items=objects.split('+');
    return back[context]+items.map((tok,j)=>{
      const [key,x,y,s,angle]=tok.split(','),big=key.includes('*')||['class','family','friends','crowd','land','woods','team','town'].includes(key);
      const scale=s!=null?+s:items.length===1?(big?1:1.13):items.length===2?(big?.5:.85):.61;
      return at(x!=null?+x:(j-(items.length-1)*.5)*94/items.length,y!=null?+y:4,sprite(key),scale,+(angle||0));
    }).join('');
  };
  const frames=raw=>raw.split(' ').map(sketch);
  const frame=(x,y,pic,selected,scale=1)=>at(x,y,b(-54,-38,108,80,'#284c5224',10)+
    b(-54,-40,108,80,selected?gold:paper,10,selected?ochre:mist,1.5)+pic,scale);
  const orders=['ABC','ACB','BAC','BCA','CAB','CBA'];
  const deck=n=>[...orders[n]].map(c=>c.charCodeAt(0)-65);
  const reorder=(a,k)=>a.slice(0,k)+a[k+1]+a[k]+a.slice(k+2);
  const threeSlots=(selected,y=143)=>l(62,y,298,y,mist,4)+l(62,y,62+selected*118,y,jade,4)+
    r(3,j=>tap(0,j+1,d(62+j*118,y,6,j<=selected?jade:paper,teal)+d(62+j*118,y,14,'transparent')))+grip(62+118*selected,y,0,118);
  const event=(id,title,headline,raw,reason,pics,seed)=>{
    const story=split(raw),permutation=deck(seed);
    const labels=story.map(([label])=>label),phrases=story.map(([,phrase])=>phrase);
    const controls=[R('朗读第几格',1,3,1),C('画格排列',orders),C('对照',['我的时间线','查原始记录'])];
    add(id,title,'读题头，点图或拖黄点听每格英文。用交换键把画面放回对应线索，记不清时查原始记录。',controls,
      (slot,choice,log,show)=>{
        const focus=slot-1,reading=log?permutation:deck(choice).map(i=>permutation[i]);
        const scenes=frames(pics),key=orders[choice];
        let img=titleBar(headline);
        if(log){
          img+=r(3,j=>{
            const h=reading[j],y=52+j*42;
            return tap(0,j+1,b(7,y-19,346,38,j===focus?'#ffedbf':paper,6)+frame(34,y,scenes[h],false,.44)+
              txt(102,y+4,labels[h],86,jade,13)+caption(txt(245,y+4,phrases[h],199,ink,14)));
          })+tap(2,0,tab(180,178,186,'返回我的时间线',true));
        }else{
          img+=r(3,j=>{
            const h=reading[j],x=62+j*118,ok=h===j;
            return tap(0,j+1,txt(x,47,labels[j],108,jade,14)+frame(x,92,scenes[h],focus===j,.96)+
              d(x-40,65,10,show?ok?jade:coral:ink)+t(x-40,69,show?(ok?'✓':'×'):key[j],paper,12));
          })+threeSlots(focus,144)+r(2,j=>tap(1,orders.indexOf(reorder(key,j)),tab(94+j*172,180,163,j?'⇄ 交换第二、三格':'⇄ 交换第一、二格')));
        }
        const h=reading[focus],mismatch=reading.findIndex((v,k)=>v!==k);
        const hint=log?'资料卡按乱序列出。对照左侧线索与右侧原句，再回到时间线。':
          '第 '+slot+' 格，待核对的线索是 '+labels[focus]+'。这句话与线索相符吗？';
        const proof=log?'当前记录为 '+labels[h]+' · '+phrases[h]:mismatch<0?'三格线索都能对应。':
          '先核对第 '+(mismatch+1)+' 格。'+labels[mismatch]+' 对应 '+phrases[mismatch]+'，它在画格 '+orders[0][permutation.indexOf(mismatch)]+'。';
        return [img,phrases[h],hint,proof+' '+reason];
      },'核对时间线');
  };
  event('english.travel-journal-event-order-and-personal-response',"用英语旅行日志连贯记录事件顺序和一次感受","A trip to the lake","7 am=We took a bus.|9 am=We reached the lake.|noon=I felt happy there.","前两句交代行动，最后一句补自己的感受。","road:bus lake:friends lake:happy",2);
  event('english.she54-six-lower-distinct-life-headings',"把英文传记中的段意与时间线分别整理","A writer’s life","1990=She learnt to read.|2002=She wrote a story.|2020=She opened a library.","成长、创作、公共服务三个段意沿时间线分开。","room:child+book desk:write books:girl+key",5);
  event('english.compare-the-same-technology-task-across-two-dates',"按日期和任务比较英语科技变化说明","How we sent our news","1980=We posted a letter.|2005=We sent an email.|2021=We shared a video.","年份和每次传递消息使用的方式成对移动。","desk:letter cool:mail room:video",4);
  event('english.starting-line-g2l-use-two-clock-times-to-order-the-story-pictures',"用两张时刻卡检查故事画格的先后","What did the two clocks show?","7:10=The bell rang.|7:15=The door opened.|7:20=Class began.","比较两张时刻卡，再把开始上课放在最后。","bell+#7.10 open+#7.15 teacher+#7.20",3);
  event('english.yilin-nine-upper-distinct-time-clause-revision',"在英语故事自评中按事件先后修订时间从句","I left after I packed but before it rained.","packed=I filled my bag.|left=I went out.|rained=The rain started.","after 的事件更早，before 的事件更晚。","room:bag room:open+boy rain:cloud",2);
  event('english.kepu8-lower-identify-sequence-as-learning-tool',"根据英语学习目标选择按事件先后整理经历的工具","A time line for our school trip","Mon=We planned.|Tue=We visited a farm.|Wed=We wrote about it.","时间轴能还原经历，分类图适合按类别整理。","desk:map+pen day:barn+hen desk:write",5);
  event('english.beijing-three-upper-read-a-returning-colour-line-in-a-rainbow-poem',"认出英语彩虹小诗里再次出现的颜色顺序","Colour pattern • red, gold, blue, repeat","red=A red kite.|gold=A gold sun.|blue=A blue boat.","第二次也是红、金、蓝，按重复单元核对。","sky:kite sky:sun sea:boat",4);
  event('english.pep-three-upper-growth',"沿英文章节的花和果实辨认同一棵树的阶段","One apple tree across three chapters","Ch. 2=Pink flowers open.|Ch. 4=Tiny apples form.|Ch. 6=The apples ripen.","注意是同一棵树。花后结果，果实逐渐成熟。","day:blossoms day:tiny day:ripe",3);
  event('english.sequence-a-morning-before-school',"按英文时间提示排出上学前的活动","Before school","6:40=I got up.|7:05=I had breakfast.|7:25=I left for school.","读小时和分钟，再把起床、早饭、出门串起来。","room:bed+child desk:bread+milk day:bag+school",2);
  event('english.pep-four-lower-original-night-before',"区分昨晚的行动和今早的结果","A wet coat","last night=I washed my coat.|overnight=I hung it up.|this morning=It was dry.","昨夜是动作，今早是看到的结果。","dusk:coat+soap dusk:coat,0,4,1.04+water,17,25,.34 room:coat+sun",5);
  event('english.follow-object-state-in-a-story',"按故事先后更新物品状态","A sheet of paper","first=A flat sheet.|then=A paper boat.|finally=A wet boat.","持续追踪同一张纸，最后的状态不能提前。","desk:paper desk:boat sea:wetBoat",4);
  event('english.jieli5a-festival-turn-a-date-food-and-activity-map-into-a-clear-introduction',"按日期、食物、活动三枝组织节日介绍","A family festival","May 1=We met at dawn.|at noon=We ate rice cakes.|after lunch=We flew kites.","复述时分别保留日期、节日食品与活动。","day:family desk:riceCake sky:kite*2",3);
  event('english.jieli5a-fruit-rebuild-a-story-sequence-from-changed-choices',"按画格的替换动作重建事件顺序","The red scarf replaced the blue hat.","first=A blue hat.|next=A red scarf.|last=A green coat.","replaced 后面是被替换的物品。","desk:cap desk:scarf desk:coat",2);
  event('english.jieli5a-rev2-keep-the-party-date-apart-from-actions-at-each-reported-moment',"用日期和现场时间标记区分聚会记录中的不同片刻","Party photos","May 3, 4 pm=We made a sign.|May 4, 2 pm=Guests arrived.|May 4, 3 pm=We cut the cake.","先比较日期，再在同一天比较时间。","desk:sign+pencil day:friends+home desk:cake",5);
  event('english.jieli5a-time-locate-a-clock-record-at-the-right-point-in-a-day-sequence',"在一日活动顺序里定位指定动作及钟点","One busy day","8 am=I drew a map.|2 pm=I visited the park.|7 pm=I shared my pictures.","上午和下午的钟点不能只按数字排。","desk:map+pencil park:child room:album+friends",4);
  event('english.jieli5b-holiday-update-a-character-inventory-after-each-explicit-gift',"按故事顺序逐次更新人物剩余数量","Five friends. Two left, then one more.","five=Everyone was there.|three=Two went home.|two=One more left.","每次从上一步人数中扣去离开的人。","day:class day:family day:friends",3);
  event('english.jieli5b-plans-distinguish-the-destination-and-the-sequenced-actions-after-arrival',"从计划的目的地及 Then 找出到达后的行动顺序","Our plans for York","first=Arrive in York.|then=Visit the museum.|after that=Have tea.","then 接在到达之后。去博物馆是第一项当地活动。","road:bus+@York day:museum desk:tea",2);
  event('english.jieli5b-review-label-before-a-meal-as-a-relative-time-in-a-diary',"用 before 为完成的日常行动定相对先后","I ate before I washed up and went out.","first=I had my meal.|next=I did the dishes.|last=I left the house.","I ate before I washed up. 先吃饭，再洗碗。","desk:rice desk:bowl+soap day:home+boy",5);
  event('english.jieli5b-review-order-the-route-story-by-information-gaps-and-solutions',"按先发现信息空缺、再请求、再解决重排事件卡","How did we find the room?","problem=No room number.|request=Which room is it?|reply=It’s Room 4.","先发现缺少房号，才有请求和答复。","room:noRoom room:ask room:room4",4);
  event('english.jieli5b-story-reconstruct-two-yesterday-time-slots-with-the-right-activities',"按昨天上午和下午对准故事中的活动与地点","Yesterday in town","9 am=Books at the library.|noon=Lunch at the café.|3 pm=Games in the park.","上午去图书馆，下午去公园，地点随行动移动。","books:book desk:salad park:friends+ball",3);
  event('english.jieli5b-weekend-order-a-diary-by-day-and-part-of-day-before-adding-a-summary',"先按日期和时段排好日记，再写概要句","Weekend diary","Sat am=We packed.|Sat pm=We camped.|Sun am=We went home.","先按星期，再按同一天的时段。周末出去露营是概要。","room:bag dusk:tent day:home",2);
  event('english.pep-five-upper-original-feelings-order',"用 first 和 then 还原两次感受的先后","On the stage","at first=I felt nervous.|then=My friend waved.|at last=I felt calm.","第一次和最后一次感受不同，保留转折处的动作。","stage:nervous stage:wave stage:calm",5);
  event('english.pep5b11-story-p55',"用动作先后解释照片里的意外结果","Why is the ball in the photo?","first=Mai held a camera.|next=Ben threw the ball.|just then=Mai took a photo.","照片记录的是球被抛出之后的瞬间。","day:girl+camera day:run,-15,6,1+ball,20,-10,.75 desk:cameraBall",4);
  event('english.turn-dated-plant-notes-into-an-ordered-english-explanation',"按观察顺序用英语说明植物怎样生长","A bean in a clear cup","day 1=A dry bean.|day 4=A root appeared.|day 8=Two leaves opened.","日期是在这次课堂观察中记录的，不能推成固定天数。","cool:seed cool:root cool:sprout",3);
  event('english.yilin-5l-late-show',"比较路上的耽搁与到场时的放映状态","A film started at 6 pm.","5:40=Our bus was late.|6:00=The film began.|6:10=We arrived.","抵达时已开映十分钟，不能把到场时间当成开始时间。","road:bus+#5.40 stage:film room:friends+#6.10",2);
  event('english.yilin-5l-repeat-cast',"数清重复出场时各角色的顺序","Who came back?","first=The fox arrived.|then=The owl called.|again=The fox returned.","狐狸两次出场，按事件计三次，按角色计两个。","forest:fox dusk:owl+sound forest:fox+loop",5);
  event('english.beijing-six-lower-read-after-that-as-a-link-to-the-previous-event',"根据英语叙事中的 After that 找紧接在前的一件事","I ran. I stopped. After that, I waved.","first=I ran.|next=I stopped.|after that=I waved.","After that 紧接着的是停下之后的挥手。","day:run day:child day:wave",4);
  event('english.fltrp-wusi-six-upper-distinct-routine-order',"按英文日程短文中的时间顺序选择日常动作","After school","3:30 pm=Read in class.|4:00 pm=Leave school.|4:30 pm=Walk the dog.","对准给定时刻，再读对应动作。","room:book road:school+boy park:child+dog",3);
  event('english.jieli6b-trip-p57',"按先后词重建海滨旅行顺序","At the seaside","first=We saw the sea.|then=We built a castle.|finally=We packed up.","用 then 连接中间环节，用 finally 收尾。","sea:friends beach:castle beach:bag",2);
  event('english.move-school-sequence',"用 before 和 after 还原搬家与入学顺序","I moved after May, before school started.","May=I visited a new town.|June=We moved there.|Sept=I started school.","搬家发生在五月之后、开学之前。","day:town road:van+box day:school",5);
  event('english.sequence-plant-growth-on-an-english-timeline',"沿英文时间轴复原植物生长过程","A sunflower in my diary","week 1=A shoot appeared.|week 3=The stem grew taller.|week 10=A flower opened.","依照这份观察日记，先看芽，再看茎与花。","day:plant day:tallPlant day:bloom",4);
  event('english.she54-six-upper-distinct-recipe-card-fields',"从英语做菜故事中提取食材并排出步骤先后","Fruit salad","first=Wash the fruit.|then=Mix in yoghurt.|finally=Serve the salad.","食材是 fruit 和 yoghurt，动作是 wash、mix、serve。","cool:apple+water desk:apple+cup desk:salad",3);
  event('english.space-biography-timeline-person-and-contribution',"从航天英文时间线分清人物、任务和实际完成的事","A fictional flight plan and report","May 2=Lin planned a walk.|May 3=Jo checked the suit.|May 4=Lin stayed inside.","原计划不能写成已经完成的舱外活动。","night:map+@Lin night:suit+@Jo night:child+@Lin",2);
  event('english.winter-trip-yesterday',"区分寒假旅行和昨天做的事","It is now March 10.","winter break=We went to Harbin.|yesterday=We sorted photos.|today=We made an album.","旅行是寒假经历，昨天才开始整理照片。","snow:town desk:photo*3 desk:album",5);
  event('english.yilin-6u-artist-years',"让人物小传的年份与成果逐一对应","A school athlete","2019=Kai joined the team.|2021=Kai won a medal.|2022=Kai became captain.","年份修饰各自的成果，不把获奖和任队长写在同一年。","day:family day:medal day:boss",4);
  event('english.event-retell-distinguish-after-from-because',"复述难忘经历时区分发生先后与有依据的原因","Late because of the rain","8:00=It began to rain.|8:05=Rain slowed our bus.|8:30=We arrived late.","第二条明确写出雨使车变慢。仅凭先后关系无法证明原因。","rain:cloud rain:bus road:friends+#8.30",3);
  event('english.fltrp-wusi-seven-upper-distinct-history-cause',"在英文历史短句里辨认事件起始、发展和影响","The village bridge","began=Work started.|grew=More paths opened.|result=Trade increased.","把开端、发展、影响写在三个位置。","sea:tool+bridge day:fork day:store+money",2);
  event('english.fltrp-wusi-seven-upper-distinct-mistaken-identity',"按英文趣事的时间线安排误会发生和解开的环节","I thought the coat was a bear.","first=I saw a dark shape.|then=I shouted “Bear!”|later=It was a coat.","“熊”是当时的误判，看清后的结论是外套。","dusk:dark dusk:shout+ask room:coat",5);
  event('english.introduce-a-traveller-from-sourced-actions-and-dates',"按日期和来源给旅行者写简短人物介绍","Sources about a traveller","2001 diary=Li began the trip.|2002 letter=Li reached the lake.|2004 book=Li described the trip.","每项经历同时保留日期与来源，出版时间不用作出发时间。","desk:bag+note lake:letter desk:book",4);
  event('english.pep-seven-lower-distinct-ordered-events',"用英语周末访谈文字稿还原意外事件的先后","What happened last weekend?","Sat morning=I borrowed a bike.|Sat noon=The tyre went flat.|Sun morning=I returned the bike.","轮胎漏气在借车和还车之间。","road:bike road:flat road:bike+left",3);
  event('english.pep-seven-upper-distinct-morning-order',"从英语作息问答中还原上学前后的行动次序","When do you practise?","before school=I read aloud.|at school=I ask a question.|after school=I write a note.","before 和 after 都以学校活动为参照。","room:book+sound room:child+ask desk:write",2);
  event('english.pep-seven-upper-distinct-overnight',"沿跨日英语时间线追踪夜班安排","A night shift","Mon 22:00=Start work.|Tue 01:00=Take a break.|Tue 06:00=Finish work.","跨午夜后进入星期二，整班从开始到结束共八小时。","dusk:desk+#10 dusk:tea+#1 day:home+#6",5);
  event('english.she54-seven-lower-distinct-assistance-order',"将英文叙事里的帮助动作和后续结果排入时间轴","Help on a rainy day","trouble=Sam had no coat.|help=I lent Sam a coat.|result=Sam stayed dry.","分清帮助的动作和动作带来的结果。","rain:child rain:coat+right+child rain:coat+happy",4);
  event('english.she54-seven-lower-distinct-monthly-reading-log',"按故事月份整理英文章节阅读记录","Chapters in a winter story","Nov=The birds arrived.|Dec=The lake froze.|Jan=The birds left.","故事跨年。一月在这里排在十二月之后。","lake:bird*2 snow:ice sky:bird+right",3);
  event('english.she54-seven-lower-distinct-voice-change',"按英文故事的先后动作说明主人公怎样建立信心","How did Bo gain confidence?","first=Bo tried one line.|then=Bo spoke to a friend.|finally=Bo addressed a class.","一次试一句、向同伴说、再向全班说，难度逐步上升。","stage:mic room:friends+talk room:mic+class",2);
  event('english.she54-seven-upper-distinct-diary-feeling-order',"按事件先后配对英文日记中的感受和反思","A race diary","before=I was worried.|during=I enjoyed the run.|after=I learnt to be patient.","赛后反思和当时感受分开。","day:nervous day:run+happy room:calm+clock",5);
  event('english.she54-seven-upper-distinct-first-try-pictures',"按英文连环图还原第一次尝试的动作次序","My first attempt at a kite","1=I held the string.|2=I began to run.|3=The kite rose.","手里的线、起跑、升起是首轮尝试的三个画格。","day:palm+kite day:run sky:kite,0,-4,1.15",4);
  event('english.she54-seven-upper-distinct-screen-return',"在英文影评中区分首次上映、再次上映与故事来源","Review of an imaginary film","1980=The story appeared.|1995=The film opened.|2022=It returned to cinemas.","第一项是故事来源，后两项才是首映和重映。","desk:book stage:film stage:film+loop",3);
  event('english.yilin-seven-lower-distinct-cycling-order',"用英语骑行叙述中的时间词还原事件次序","Cycling around town","at first=We rode slowly.|halfway=We stopped for water.|at last=We got to the park.","halfway 标示路程中段。","road:bike cool:water park:bike",2);
  event('english.yilin-seven-lower-distinct-story-adverbs',"用英文故事词表辨认情节的先后和决定","A choice at the fork","first=Jo lost the map.|next=Jo saw two paths.|decision=Jo chose the left one.","chose 是做出决定的标志。","day:map+ask day:fork day:fork+left",5);
  event('english.yilin-seven-upper-distinct-festival-structure',"用英语节日短文按节前、当天与节后组织材料","A festival weekend","before=We made lanterns.|on the day=We lit them.|after=We packed them away.","制作、点亮和收起分别属于节前、当天与节后。","desk:lantern+pencil dusk:shine,0,2,1.32+lantern,0,2,.95 desk:box+lantern",4);
  event('english.correct-a-milestone-claim-by-rematching-its-year-and-action',"用英语篇章证据修正年份和里程碑行动的错配","A club newsletter","2008=Our club opened.|2011=We held a fair.|2020=We moved online.","先核对俱乐部成立、办集市和迁至线上分别是哪一年，再修正配对。","room:open day:store+friends cool:screen+friends",3);
  event('english.fltrp-eight-lower-distinct-growth-reread',"从英语重读日记的时间线识别后来改变的看法","Reading again","first read=I disliked the ending.|a year later=I read it again.|now=I find it hopeful.","再次阅读改变了看法，第一次的评价不能代替现在。","books:book+sad books:book+loop books:book+happy",2);
  event('english.fltrp-eight-lower-distinct-helper-return',"根据英语助人故事中的时间线认出重逢的人物","The man in the blue cap","May=A man helped Kim.|June=Kim saw his blue cap.|July=They met again.","his 和 again 把后两次记录与第一次帮助联在一起。","day:faceCap+girl day:cap day:girl+faceCap",5);
  event('english.kepu8-lower-menu-versus-bill',"用就餐时间线分清 menu 和 bill","At a restaurant","before eating=We read the menu.|during lunch=We ate noodles.|after eating=We paid the bill.","menu 用来点菜，bill 是餐后结账的账单。","desk:@Menu desk:noodles desk:@Bill+money",4);
  event('english.kepu8-lower-remember-task-or-memory',"从时间线分清 remember 后的回忆与待办","Remember to send a card.","last week=I bought a card.|now=I remember buying it.|tomorrow=I must send it.","remember doing 回忆做过的事，remember to do 提醒待办。","desk:money+letter room:child+letter desk:letter+right",3);
  event('english.kepu8-lower-weather-high-and-low',"按日期配对英文气象简报中的最高与最低温","A three-day forecast • low to high","May 2=12°C to 20°C|May 3=11°C to 19°C|May 4=15°C to 22°C","一张卡上的高低温属于同一天，不能跨天拼接。","cool:low12 cool:low11 cool:low15",2);
  event('english.ljpep-eight-upper-distinct-expedition-milestone',"用英语登山纪事校正年份与科考任务的错配","Field notes of a mountain team","2012=We mapped the trail.|2015=We measured snow.|2018=We counted plants.","按记录分别核对制图、测雪和植物调查的年份。","lake:map snow:ruler day:plant*3",5);
  event('english.ljpep-eight-upper-distinct-feeling-shift',"从英语同伴冲突中的先后事件辨认不同情绪","Two friends argued.","argument=I felt angry.|apology=I felt sorry.|reunion=I felt relieved.","冲突、道歉、重聚对应三种不同感受。","room:angry room:sorry room:calm",4);
  event('english.read-an-exaggerated-duration-without-replacing-the-narrators-date',"给时间线保留实际时长与叙述者的夸张感受","It felt like a year!","3:00=I began to wait.|3:05=It felt endless.|3:10=The bus came.","实际等候十分钟。a year 用来夸张感受。","road:child+#3 road:tired+#3.05 road:bus+#3.10",3);
  event('english.separate-invention-and-discovery-in-an-english-timeline',"在英语科技时间线上区分发明、发现及后续应用","Our science club","discovered=We noticed a pattern.|invented=We built a new tool.|applied=We used it at school.","发现已有规律、发明工具、把工具用于实际是不同环节。","desk:pattern desk:tool room:school+tool",2);
  event('english.sh8-appendix-bce-timeline-keep-approximate-year',"按公元前年表排序并保留约年","A fictional ancient town","c. 500 BC=A wall was built.|400 BC=A gate was added.|c. 250 BC=A tower was raised.","公元前较大的年份较早，c. 代表大约。","day:wall day:gate day:tower",5);
  event('english.sh8-learn-by-doing-read-a-language-history-timeline-without-giving-a-gradual-change-one-date',"按英语史年表区分单年事件和逐步发生的语言变化","Notes from an imaginary town","1710=The school opened.|1720s=New words spread.|1750=The dictionary came out.","1720s 表示十年范围，语言变化用了一个阶段。","day:school room:talk*3 books:dictionary",4);
  event('english.sh8-space-keep-launch-orbit-landing-and-later-activity-separate-in-an-english-project-poster',"给英语任务海报分别标记出发、到达和之后开展的活动","Field trip poster","8 am=Leave school.|9 am=Reach the farm.|10 am=Draw a map.","leave 表示出发，reach 表示抵达，活动在抵达后展开。","road:school+bus day:barn desk:map+pencil",3);
  event('english.she-eight-lower-distinct-flight-milestones',"区分英文航空简史中的构想、制成与投入服务","Story of a small plane","2004=The idea took shape.|2009=The team built one.|2012=Flights began.","有了构想、制成样机与投入服务是不同节点。","desk:idea desk:tool+plane sky:plane",2);
  event('english.she54-eight-upper-distinct-family-timeline',"依据英文科幻对话核对同名人物的亲属关系与时间顺序","Two people called Jan","2040=Jan I left Earth.|2065=Her son was born.|2090=Her grandson Jan flew.","同名不表示同一人，第三项是第一位 Jan 的孙子。","night:rocket+globe room:baby night:child+rocket",5);
  event('english.she54-eight-upper-distinct-story-clock',"在英文故事时间线中区分一天内的动作与随后几天的变化","The lost puppy","Fri morning=I found a puppy.|Fri afternoon=I put up a sign.|days later=Its owner came.","前两件事同日发生，days later 把时间推到几天后。","day:dog day:sign+dog day:boy+dog",4);
  event('english.yilin-eight-lower-practice-rail-innovation',"核对英文高铁年表中的线路、时间和技术特点","A fictional railway exhibit","2005=Line A opened.|2015=Line B ran faster.|2020=Line B went driverless.","技术变化发生在 B 线，不能移给更早开通的 A 线。","day:railA day:speed+railB day:railB+screen",3);
  event('english.yilin-eight-upper-distinct-animal-timeline',"按英文成长记录的月龄排列动物行为出现的先后","Our kitten’s diary","1 month=It walked to me.|2 months=It chased a ball.|3 months=It climbed a chair.","这是同一只小猫的观察记录，年龄不是所有小猫的统一时间表。","room:cat+child room:cat+ball room:chair,0,10,1+cat,1,-8,.55",2);
  event('english.community-change-weigh-parallel-causes-with-timeline',"读英语社区变化报道，用时间线核验可能的原因","A change on our street","2018=Trees were planted.|2020=More birds appeared.|2022=A shop opened.","鸟先增多，后来开的店无法解释更早的变化。树木只是可能原因。","day:tree*2 park:bird*3 park:store",5);
  event('english.explain-a-book-production-change-from-an-english-timeline',"用英文书籍时间线说明制作与阅读方式的变化","A book in three editions","first=Copied by hand.|later=Printed on paper.|now=Read on a screen.","前两项说明制作方式，最后一项说明阅读方式。","desk:write desk:printer desk:laptop",4);
  event('english.fltrp-nine-upper-distinct-time-boundaries',"按英语时间连接词判断动作持续、重合或立即开始","I read while Jo drew. Then we left.","9:00=I started reading.|9:05=Jo drew as I read.|9:30=We both left.","while 表示中间有重叠，第二件事开始时第一件仍在继续。","room:book room:book+art road:friends",3);
  event('english.fltrp-wusi-nine-distinct-missing-day',"按英文旅行日志还原缺写一天的经历","No diary entry on Tuesday","Monday=We arrived.|Tuesday=No record.|Wednesday=We visited a farm.","保留记录空白，不能把星期三的活动推到星期二。","road:bus light:paper+ask day:barn",2);
  event('english.fltrp-wusi-nine-distinct-move-sequence',"读英文搬家回忆时按地点校正先后关系","Three homes","as a child=I lived in Xi’an.|at sixteen=I moved to Wuhan.|now=I live in Beijing.","时间词和居住地一起读，现住地不能提前。","day:home+@Xi’an day:home+@Wuhan day:home+@Beijing",5);
  event('english.fltrp-wusi-nine-distinct-timeline-event',"给英文发明时间线分列尝试、限制和实际进展","Our wind cart","attempt=We tested a sail.|limit=It would not turn.|progress=We added steering.","最后一步改进了转向。材料未说明已经解决所有问题。","day:wind+windCart day:loop+cross day:windCart+wheel",4);
  event('english.lujiao-pep-wusi-nine-whole-distinct-age',"核对英文遗物标签中的年代范围和物件名称","Old objects • sample labels","200–250=a bowl|400–450=a lamp|700–750=a mirror","按互不重叠的年代区间排序，区间不能缩成一个年份。","desk:bowl desk:lamp desk:mirror",3);
  event('english.shanghai-wusi-nine-upper-distinct-dates',"在英文建筑年表中区分动工、竣工与重新开放","Our town hall","1910=Work began.|1913=The hall was finished.|1998=It reopened.","重新开放的年份晚于建成。","day:tool+stairs day:museum day:hall",2);
  event('english.shanghai-wusi-nine-upper-distinct-memories',"用英文时间短语把回忆中的三个阶段衔接起来","Three stages of a memory","long ago=I watched Dad cook.|later=I helped him.|these days=I cook for him.","三种时间短语串起旁观、协助和亲手做。","room:boy+elder+soup room:friends+rice room:child+soup+elder",5);
  event('english.shanghai-wusi-nine-upper-distinct-milestones',"按英文传记中的年龄和年份还原人生节点","Born in 2000 • on each birthday","age 6=2006, first lesson.|age 12=2012, first show.|age 20=2020, first tour.","以生日当天为准，出生年份加年龄即可核对。","room:book stage:mic road:van+map",4);
  event('english.time-clause-mark-start-limit-or-recurring-trigger',"辨认英语时间从句的起点、界限和触发","I waited until the bell rang.","from 8=I waited.|at 9=The bell rang.|right away=I went inside.","from 标起点，until 标界限，铃响触发进入。","day:child+#8 room:bell+#9 room:open+child",3);
  event('english.yilin-nine-upper-distinct-correct-sequence-claim',"按英文故事的真实发生顺序修正判断句","I left after I had found my keys.","first=I searched my bag.|then=I found the keys.|finally=I left.","句子先说离开，实际先找到钥匙。","room:bag+ask room:key day:open+boy",2);
  event('english.yilin-nine-upper-distinct-timeline-date-resolution',"保留英语生平表中年份和年代的精度差别","Family biography","1968=She was born.|1980s=She studied art.|1992=She held a show.","1980s 指 1980 至 1989 年之间，保留年代精度。","room:baby desk:art stage:photo*3",5);
  const swatch=(c)=>b(-23,-14,46,30,c)+l(-19,-10,19,-10,paper);
  Object.assign(prop,{
    nose:draw('M0-18Q0-8-10 1T4 9M-4 17H9',bark,4)+d(11,6,2,bark),
    dive:draw('M-20-21L-9-13 3-14 22-1',ink,4)+round(8,-13,5,peach)+draw('M-22 9Q-17 14-11 9T0 9T11 9T22 9M-22 17Q-17 22-11 17T0 17T11 17T22 17',blue,3),
    doll:kid(purple)+at(8,-25,flower(pink),.32),oar:at(0,0,l(-22,0,20,0,bark,4)+box(-22,-6,17,12,sand,5),1,-34),
    off:round(0,0,16,paper)+draw('M6-8A10 10 0 1 1-6-8M0-13V-4',red,4),
    cut:shape('M-19-17H18V15L11 7 4 15-3 7-10 15-19 7Z',red),
    grey:swatch('#a5b1b6')+b(-23,-2,46,16,'#cbd2da'),fold:shape('M-21 16L14-18V16Z',pink)+shape('M-21 16L-6-17 1 4Z',red),
    time30:round(0,0,20,paper)+p('M0 0V-19A19 19 0 0 1 0 19Z',teal),
    time20:round(0,0,20,paper)+p('M0 0V-19A19 19 0 0 1 16.45 9.5Z',teal),
    trophy:medal()+at(0,7,stamp('1'),.6),wrap:shape('M-21-14H22L11-5 21 14H-19L-11 4Z',pink),
    hole:shape('M-23 2Q0-15 23 2Q0 19-23 2Z',bark),nest:bowl(sand)+r(3,j=>at(-10+j*10,-4,prop.egg,.36)),
    tremble:palm+movement,blueDoor:box(-15,-21,30,42,blue)+d(9,0,2,gold),tomb:shape('M-24 14Q0-16 24 14Z',moss)+box(-5,-15,10,21,sand,1),
    ring:round(-7,0,12,'none')+round(8,0,12,'none'),cloth:swatch(pink)+draw('M-13-11V13M-9-11V13M10-11V13',red)
  });
  const pair=(id,title,left,right,raw,reason,pics,source,pattern)=>{
    const names=[left,right],order=pattern.split('').map(Number),tokens=raw.split('|'),word=j=>tokens[order[j]];
    const cards='ABCD',side=j=>order[j]<2?0:1;
    const controls=[R('听读 · 0 为整段',0,4,0),...order.map((_,j)=>C('词卡 '+cards[j],['左栏','右栏'],j%2))];
    add(id,title,'先听或读整段。拖黄点逐张看图听词，点对面箭头把该卡移到合适的一栏。回到 0 可重读整段。',controls,
      (focus,a,c,e,f,show)=>{
        const bins=[a,c,e,f],scenes=frames(pics),bad=bins.findIndex((v,j)=>v!==side(j));
        let out=r(2,k=>b(4+197*k,3,155,194,k?'#dcecf3':'#d8eee6',9)+
          tap(0,0,b(4+k*197,3,155,31,k?blue:jade,8)+txt(81.5+197*k,23,names[k],144,paper,14)));
        out+=l(180,18,180,178,mist,4)+r(4,j=>{
          const v=bins[j],x=7+197*v,y=58+j*40,enabled=focus===j+1,found=side(j)===v;
          const moveX=v?81:279;
          return tap(j+1,1-v,b(moveX-73,y-17,146,34,'#ffffff82',7)+
            at(moveX,y,v?prop.left:prop.right,.56)+d(moveX+40,y,10,paper)+t(moveX+40,y+4,cards[j],ink,12))+
            tap(0,j+1,b(x,y-18,149,36,enabled?'#ffecb6':paper,7,show?(found?jade:coral):enabled?ochre:mist,show?2:1)+
              at(x+23,y,scenes[order[j]],.424)+caption(txt(x+96,y+5,word(j),99,ink,14)))+
            tap(0,j+1,d(180,y,10,show?(found?jade:coral):ink)+t(180,y+4,show?(found?'✓':'×'):cards[j],paper,12));
        });
        out+=grip(180,18+focus*40,0,40,true);
        const k=focus-1;
        const hint=focus?'词卡 '+cards[k]+' 现在放在 '+names[bins[k]]+'。点同一行的箭头可换栏。':'上方是两栏的名称。点任一词卡，听它的英文。';
        const conclusion=bad<0?'四张词卡与两栏的含义都相符。':'查词卡 '+cards[bad]+'，'+word(bad)+' 对应 '+names[side(bad)]+'。';
        return [out,focus?word(k):source,hint,conclusion+' '+reason];
      },'核对我的分栏');
  };
  pair('english.pep-three-lower-distinct-tools-senses',"分清英语学习用品清单和感官动作清单","Pencil case","Sense actions","ruler|pen|smell|touch","文具可以收进笔袋，smell 与 touch 在这里表示用鼻子和手做的动作。","desk:ruler desk:pen flower+nose palm+leaf","Put the ruler and pen in my pencil case. I smell a flower and touch its petals.","3201");
  pair('english.mark-which-satellite-uses-are-explicitly-mentioned-before-giving-new-examples',"在英文用途清单中区分文中提及与另找例子","In the note","New examples","wash cups|water flowers|wash bikes|make tea","The note says “We use water to wash cups and water flowers.” 另举的用途要单独标记。","cup+soap day:flower+water bike+soap desk:tea","The note says “We use water to wash cups and water flowers.”","3012");
  pair('english.fltrp-wusi-six-lower-distinct-sports-sort',"在英语复习分类表里区分球类和水上项目","Ball games","In the water","tennis|football|diving|swimming","先读项目名称。两项需要球，两项都在水里进行。","park:tennis day:ball sea:dive sea:pool","We play tennis and football with a ball. We dive and swim in the water.","2310");
  pair('english.group-animals-by-a-stated-feature-word',"按英文材料明说的特征给动物分组","Has wings","Has fur","duck|swan|cat|dog","The duck and swan have wings. The cat and dog have fur. 只按这段材料明说的特征。","sea:duck lake:swan room:cat park:dog","The duck and swan have wings. The cat and dog have fur.","2103");
  pair('english.pep-three-lower-distinct-food-topic',"从英文餐桌词卡辨认食物主题和用餐物品","Food","Tableware","bread|soup|bowl|spoon","bowl 和 spoon 是盛取食物的物品。","bread soup bowl spoon","We have bread and soup. Please bring me a bowl and a spoon.","2310");
  pair('english.pep-three-lower-distinct-plate-groups',"用英文类别词给餐盘里分开的食物作介绍","Fruit","Vegetables","apple|pear|carrot|cabbage","把餐盘分区，再用 These are … 介绍每一栏。","apple pear carrot leafy","I have an apple and a pear. I have a carrot and a cabbage, too.","0321");
  pair('english.pep-three-lower-distinct-sorting-project',"用英文分类标签把回收的学习用品和玩具分开","School things","Toys","pencil|eraser|doll|toy car","按回收箱上的用途标签归还物品。","pencil rubber doll car","Put the pencil and eraser in the school box. The toy car and doll go together.","3012");
  pair('english.pep-three-upper-conditions',"从花园图中分出植物名称与生长条件","Plants","Need to grow","grass|rose|light|water","给花园里的植物贴名签，再把生长所需的条件单列。","day:grass park:rose sky:sun water","Grass and roses are plants. They need water and light.","2103");
  pair('english.pep-three-upper-flipbook',"从英语翻页书介绍区分选色清单和具体页的内容","Colour choices","On page 2","red|blue|a boat|two fish","Choose red or blue. Page 2 shows a boat and two fish.","red blue sea:boat sea:fish*2","Choose red or blue. Page 2 shows a boat and two fish.","2013");
  pair('english.beijing-four-upper-tick-only-named-festival-items',"按英语节日短文分栏勾选有依据的购物项","Buy","Already have","lanterns|sweets|fruit|flowers","We have fruit and flowers. Let’s buy some lanterns and sweets.","lantern*2 sweet*2 apple+pear flower*2","We have fruit and flowers. Let’s buy some lanterns and sweets.","3012");
  pair('english.jieli4-food-audit-a-party-shopping-list-against-needed-and-ready-items',"按活动需要和已有物品复核生日购物清单","Still needed","Ready","balloons|cake|cups|hats","Cups and hats are ready. We still need a cake and balloons.","balloons cake cup*2 hats","Cups and hats are ready. We still need a cake and balloons.","2103");
  pair('english.pep4-vegetable-log-group-by-one-stated-shape-feature',"按印刷歌谣的形状线索分栏记蔬菜","Round","Long","pea|onion|carrot|cucumber","The onion and pea look round. The carrot and cucumber look long. 按此处描述的外形整理。","pea onion carrot cucumber","The onion and pea look round. The carrot and cucumber look long.","2103");
  pair('english.sort-picnic-items-by-menu-heading',"根据英文餐单把食物与饮品分栏","To eat","To drink","salad|rice|juice|tea","菜单中的 tea 表示茶饮。","salad rice juice tea","I’d like rice and salad to eat. There is juice and tea to drink.","3201");
  pair('english.update-a-search-list-after-each-find',"从英文寻物对话更新还缺什么","Found","Still missing","key|cap|watch|glove","Here are my cap and key. Where are my watch and glove?","key cap watch glove","Here are my cap and key. Where are my watch and glove?","0321");
  pair('english.beijing-five-lower-separate-plant-stage-and-need-in-a-chart',"读英语生长图时把已经出现的变化和需要的条件分栏","I can see","It needs","two leaves|a root|light|water","I can see two leaves and a root. The plant needs light and water.","sprout root sky:sun water","I can see two leaves and a root. The plant needs light and water.","3012");
  pair('english.jieli5a-rev-compare-a-characters-prediction-with-the-end-of-a-story',"分别记录角色预测和后来见到的结局","Predicted","Really saw","a fox|rain|a cat|sunshine","I expected rain and a fox. I saw a cat in the sunshine.","forest:fox rain: room:cat day:sun","I expected rain and a fox. I saw a cat in the sunshine.","0321");
  pair('english.jieli5a-rev2-separate-observed-party-actions-from-a-narrators-reaction',"把现场实际动作和叙述者的感受分栏","Actions","Feelings","clapped|waved|excited|proud","I waved and clapped. I felt proud and excited.","clap wave happy+shine proud","I waved and clapped. I felt proud and excited.","1302");
  pair('english.jieli5b-plans-separate-a-group-activity-from-the-items-packed-for-it',"为集体计划分开写活动和随带物件","We will …","Bring …","draw|walk|paper|pencils","We will walk and draw. Bring paper and pencils. 一边是行动，一边是物件。","art day:child desk:paper pencil*2","We will walk and draw. Bring paper and pencils.","2310");
  pair('english.pep-five-upper-original-habit-vs-today',"分开记录日常习惯和今天的行动","Usually","Today","walk|cook|take a bus|eat out","I usually walk and cook. Today I’ll take a bus and eat out.","day:child room:rice road:bus store+salad","I usually walk and cook. Today I’ll take a bus and eat out.","0321");
  pair('english.pep-five-upper-original-lesson-then-club',"区分同一天的课内科目和课后活动","In class","After school","science|art|chess|football","Art and science today. Football and chess after school.","science art chess day:ball","Art and science today. Football and chess after school.","1302");
  pair('english.tell-a-friends-looks-from-interests',"把好友的外貌和爱好分栏记录","Looks","Hobbies","curly hair|tall|rowing|reading","先看外貌能直接看见什么，再问朋友喜欢的活动。","curly child+up sea:boat+oar books:book","My tall friend has curly hair. He enjoys rowing and reading.","2103");
  pair('english.fltrp-wusi-six-lower-distinct-athlete-profile',"把英文运动员介绍中的个人兴趣与比赛成绩分栏","Likes","Results","swimming|chess|first place|a silver medal","She likes chess and swimming. She took first place in May and won silver in June.","sea:pool chess trophy silver","She likes chess and swimming. She took first place in May and won silver in June.","2103");
  pair('english.fltrp-wusi-six-upper-distinct-ideal-school',"读英文理想校园介绍时把课程与上课安排分开","Courses","When","art|coding|after lunch|on Friday","Art after lunch. Coding on Friday. 课程和上课时间分栏后再还原。","art code rice+right @Fri","Art after lunch. Coding on Friday.","2310");
  pair('english.green-energy-outline-file-support-under-use-or-saving',"把英语资料卡分别编入能源用途和节约办法","Energy use","Saving energy","heat water|power lights|switch off|use daylight","区分用能的用途和减少用能的办法。","water+lamp dusk:lamp off room:sun","We use energy to heat water and power lights. Switch off the lights and use daylight to save energy.","3201");
  pair('english.jieli6a-convert-short-replies-into-a-room-inventory',"把英语房间问答合并成有数量也有缺项的清单","In the room","Not there","two chairs|one desk|lamp|bed","There are two chairs and a desk. There is no lamp or bed.","room:chair*2 room:desk lamp bed","There are two chairs and a desk. There is no lamp or bed.","0321");
  pair('english.jieli6a-separate-speakers-sports-from-sports-meet-guesses',"核对英语运动会记录时只勾选已经出现的项目","Reported","Not reported","high jump|relay|swimming|tennis","The report covers only the relay and the high jump. 没被报道不表示没有举行。","day:jump relay sea:pool tennis","The report covers only the relay and the high jump.","1302");
  pair('english.pep-six-upper-original-record-not-goal',"在生活记录表中分清目标与已经做到的事","Goals","Done","read ten|run a mile|read four|ran 500 m","I want to read ten books and run a mile. I read four and ran 500 m.","book+@10 run+@1_mi book*4 run+@500m","I want to read ten books and run a mile. I read four and ran 500 m.","2310");
  pair('english.pep-six-upper-original-sense-chart',"给活动记录中的所见和所闻分栏","I saw","I heard","red flags|white boats|drums|cheers","I saw white boats and red flags. I heard drums and cheers.","day:flag*2 sea:boat*2 drum*2 happy+sound","I saw white boats and red flags. I heard drums and cheers.","3201");
  pair('english.fltrp-seven-upper-distinct-duty-cost',"从英语节日值守故事中分别记录个人付出与他人受益","Gave up","Others gained","a day off|family time|hot meals|a warm room","I gave up my day off and family time. Guests got hot meals and a warm room.","day:sun room:family desk:soup*2 room:sun","I gave up my day off and family time. Guests got hot meals and a warm room.","3201");
  pair('english.pep-seven-upper-distinct-interview-notes',"把科目采访中的最喜欢与也喜欢分栏记录","Favourite","Also like","Mia: art|Kai: IT|Mia: PE|Kai: art","Mia likes art best and PE too. Kai likes IT best and also likes art.","art+@Mia code+@Kai ball+@Mia art+@Kai","Mia likes art best and PE too. Kai likes IT best and also likes art.","3201");
  pair('english.pep-seven-upper-distinct-routine-slots',"把英语作息中的时点和时长分列","At what time?","For how long?","7:15 am|noon|half an hour|20 minutes","可用 at 连接时点，for 连接持续多久。","#7.15 day:#12 time30 time20","We met at seven fifteen and talked for half an hour. We met again at noon for twenty minutes.","1302");
  pair('english.pep-seven-upper-distinct-scene-count',"按农场小记把动物数量和颜色分开记录","How many?","What colour?","two cows|five hens|brown|white","Two brown cows and five white hens. 分类后再把颜色和对象配回去。","day:cow*2 day:hen*5 brown white","Two brown cows and five white hens.","3012");
  pair('english.she54-seven-upper-distinct-animation-medium',"把动画里的传统艺术手法配回对应的画面元素","Paper cutting","Ink wash","cut edges|folded paper|soft shades|watery hills","Cut edges on folded paper. Watery hills in soft shades. 看画面线索判断画法。","cut fold grey lake:","Cut edges on folded paper. Watery hills in soft shades.","3201");
  pair('english.yilin-seven-upper-distinct-class-card-traits',"在英语班级介绍卡中区分性格与长相栏目","Character","Looks","friendly|patient|thin|short hair","一个人是否耐心，需要相处才能了解。外貌可以直接观察。","wave calm+clock thin child","She is friendly and patient. She is thin and has short hair.","1302");
  pair('english.yilin-seven-upper-distinct-shopping-sequence',"按英语购物清单说明区分先核对已有物品与再列需要","In the fridge","To buy","milk|eggs|jam|bread","Check first. We have eggs and milk. Buy bread and jam.","milk egg*3 jar bread","Check first. We have eggs and milk. Buy bread and jam.","2013");
  pair('english.fltrp-eight-lower-distinct-achievements-spirit',"给英文人物导图分列研究成果和探索精神","Findings","Research spirit","a new star|a pattern|curiosity|persistence","They found a star and a pattern. Their work showed curiosity and persistence.","night:star pattern glass+ask loop+run","They found a star and a pattern. Their work showed curiosity and persistence.","3201");
  pair('english.fltrp-eight-lower-distinct-animal-poster',"按英语动物公益海报区分活动目标和参与动作","Goals","Join in by …","clean ponds|safe nests|picking litter|making signs","We want clean ponds and safe nests. Join in by picking litter and making signs.","lake: nest wrap+basket sign+pencil","We want clean ponds and safe nests. Join in by picking litter and making signs.","0321");
  pair('english.fltrp-eight-upper-distinct-display-sections',"按英语发明展板栏目分开材料和运作方式","Made of","How it works","wood|cloth|catches wind|turns a wheel","Wood and cloth form the model. It catches wind and turns a wheel.","log cloth wind+windCart wheel+loop","Wood and cloth form the model. It catches wind and turns a wheel.","2103");
  pair('english.fltrp-eight-upper-distinct-poster-effects',"为英文灾害主题海报选择影响栏和恢复栏的内容","Effects","Recovery","roads closed|shops shut|roads repaired|shops reopened","按变化方向分开记录受影响的情况和后来恢复的情况。","road:no shut road:tool store","The roads were closed and the shops shut. Later, the roads were repaired and the shops reopened.","3201");
  pair('english.kepu8-lower-assign-poster-text-to-caption-or-request',"为英语灾害海报区分图片说明和行动倡议","Photo caption","Call to act","fallen tree|flooded road|join the team|lend a hand","图注说画面里有什么，倡议邀请人参加行动。","day:tree,0,12,1,85 rain:road+water day:family palm","The photo shows a fallen tree and a flooded road. Join the team and lend a hand!","3012");
  pair('english.ljpep-eight-upper-distinct-body-mood',"将英语笑声阅读的身体动作和心情描述分别归类","Body","Mood","shaking|smiling|happy|relaxed","My hands were shaking. I was smiling and felt happy and relaxed.","tremble happy happy+heart calm","My hands were shaking. I was smiling and felt happy and relaxed.","3201");
  pair('english.ljpep-eight-upper-distinct-discomfort-log',"给英语自述分栏记录不适表现和当事人提到的原因","How I felt","My own guess","tired|sleepy|a late night|a long trip","I felt tired and sleepy. Maybe it was the long trip and a late night. 把猜测与感受分开。","tired sleep dusk:#11 road:bus+clock","I felt tired and sleepy. Maybe it was the long trip and a late night.","0321");
  pair('english.sh8-body-keep-a-ballet-lecture-example-distinct-from-a-listeners-expectation',"分开记录英语舞蹈讲稿已举的动作例和听前预想","In the talk","My predictions","turn|step back|jump|wave","I expected a jump and a wave. The speaker said, “Turn and step back.”","loop child+left jump wave","I expected a jump and a wave. The speaker said, “Turn and step back.”","3201");
  pair('english.she-eight-lower-distinct-clothing-record',"比较英语古代服饰资料时把出土地与穿着方式分别归档","Found at","Worn …","a tomb|a village|over a coat|at the waist","One belt was found in a tomb, another in a village. Both were worn at the waist over a coat.","day:tomb day:town coat+belt belt","One belt was found in a tomb, another in a village. Both were worn at the waist over a coat.","1302");
  pair('english.she-eight-lower-distinct-culture-note',"把英语文化资料里的饮食材料和舞蹈场合分栏记录","In the dish","When to dance","beans|rice|at weddings|at festivals","Rice and beans go in the dish. We dance at weddings and festivals.","bean*3 rice ring dusk:lantern","Rice and beans go in the dish. We dance at weddings and festivals.","3012");
  pair('english.fltrp-nine-upper-distinct-extract-role',"把英语作品节选中描绘景物与赞美青年的句子分栏","Landscape","Young people","quiet lake|bright hills|brave hearts|young dreamers","The lake is quiet. The hills are bright. Young dreamers have brave hearts.","lake: day:mountain heart*2 child+idea","The lake is quiet. The hills are bright. Young dreamers have brave hearts.","2103");
  pair('english.fltrp-wusi-nine-distinct-volunteer-break',"从英文志愿项目网页区分服务任务和闲暇选项","Volunteer work","Free time","sort books|guide guests|play tennis|watch films","Sort books and guide guests on duty. Play tennis or watch films after work.","books:book*2 room:wave+friends park:tennis stage:film","Sort books and guide guests on duty. Play tennis or watch films after work.","3201");
  pair('english.lujiao-pep-wusi-nine-whole-distinct-notes',"把英文国情介绍按地理与传统习俗分类做笔记","Geography","Customs","wide plains|high peaks|greet elders|share tea","地理栏写地表特征，习俗栏记录人们怎么做。","day:grassland snow:mountain day:elder+wave desk:tea*2","Beyond the wide plains are high peaks. We greet our elders and share tea.","2103");
  pair('english.sflep-nine-lower-separate-reading-a-script-from-watching-a-play',"从英语戏剧问答分开记录读过剧本和看过演出的经历","Have read","Have seen live","Blue Door|Small Town|Ice Road|Two Hats","I read Blue Door and Small Town. I saw Ice Road and Two Hats on stage.","blueDoor town winter:road hats","I read Blue Door and Small Town. I saw Ice Road and Two Hats on stage.","1302");
  pair('english.sflep-nine-lower-sort-actions-and-observed-changes-in-a-dialogue',"按 What did you do 和 What did you see 分开记录英语口述中的动作与所见变化","I did","I saw","dug holes|planted trees|new shoots|green leaves","I dug holes and planted trees. Later, I saw new shoots and green leaves.","park:hole*2 park:tree*2 day:plant*2 leaf*2","I dug holes and planted trees. Later, I saw new shoots and green leaves.","3012");
  pair('english.sh9-food-use-a-preference-expression-without-turning-it-into-a-final-menu-decision',"表达英文菜单偏好并区分个人意见与小组决定","My choice","Group decision","soup|tea|rice|juice","I wanted soup and tea. We agreed on rice and juice.","soup tea rice juice","I wanted soup and tea. We agreed on rice and juice.","2013");
  pair('english.she54-nine-lower-event-feeling',"在英语交流记录中把引起压力的事情和感受分栏","Triggers","Feelings","an exam|a new class|worried|nervous","I felt worried about an exam and nervous in a new class.","desk:paper+pencil room:class sad nervous","I felt worried about an exam and nervous in a new class.","3012");
  pair('english.yilin-nine-upper-distinct-film-notes-lesson',"把英文电影笔记中的故事事件和个人启发分栏","On screen","My takeaway","a lost map|a rescue|stay calm|ask for help","A map was lost. A rescue followed. I learnt to stay calm and ask for help.","map+ask palm+child calm ask+friends","A map was lost. A rescue followed. I learnt to stay calm and ask for help.","2310");
  pair('english.yilin-nine-upper-distinct-profile-matrix',"按英语职业表格的行列分开品质和工作任务","Qualities","Tasks","patient|careful|answer calls|check forms","What kind of person? 和 What do they do? 各查一栏。","calm+clock note+glass phone note+ok","Our guide is patient and careful. She answers calls and checks forms.","3201");
  const fifths=item=>r(5,j=>at(j*18-36,2,item,.37))+box(-45,-12,18,28,'none',4,coral);
  const modern=box(-19,-20,38,40,aqua,1)+r(5,j=>l(-16+j*8,-19,-16+j*8,19,blue,2))+r(4,j=>l(-18,-16+j*10,18,-16+j*10,blue,1));
  const skate=shape('M-18-15H-3L2-2 19 1V10H-18Z',teal)+draw('M-13 11V17M10 11V17M-21 17H15L21 12',ink,3);
  const rangeBar=(portion)=>r(5,j=>box(-44+j*18,-14,17,28,j<portion?green:mist,1,paper));
  Object.assign(prop,{
    panda:animal(paper,'bear')+d(-6,0,5,ink)+d(6,0,5,ink)+d(-6,-1,1.8,paper)+d(6,-1,1.8,paper),
    skate,berries:r(6,i=>round(-11+i%3*11,-7+Math.floor(i/3)*13,6,purple)),
    land:rangeBar(1)+at(-36,0,prop.tree,.43),woods:fifths(prop.tree),team:fifths(prop.child),
    volcano:shape('M-24 16L-6-15H6L24 16Z',moss)+p('M-12-4L-6-15H6L12-4 5-8 0-4-5-9Z',paper),
    goal:box(-22,-15,44,31,paper,1)+r(6,i=>l(-18+i*7,-15,-18+i*7,15,mist))+r(4,i=>l(-21,i*7-10,21,i*7-10,mist)),
    stems:r(3,j=>box(j*14-19,-17+j%2*6,11,36,green)+round(j*14-13.5,-17+j%2*6,6,green)+d(j*14-13.5,-17+j%2*6,3,moss)),
    seal:box(-16,-19,32,38,paper,2,red)+draw('M0-14V13M-9-5V12H10V-5',red,3),
    colour:at(-4,-4,sheet(aqua,0),.9,-12)+at(2,3,sheet(pink,0),.9,6),
    fade:r(3,i=>d(-16+i*16,0,7,[gold,'#fee4a0','#fff6dd'][i])),
    moon:d(0,0,19,mist)+d(-8,-7,6,'#a6b6ba')+d(5,10,4,'#a6b6ba'),
    smoke:box(-16,0,23,20,rust,1)+box(-13,-14,10,26,rust,1)+r(4,j=>d(-8+j*6,-17+j%2*5,6,muted)),
    bin:shape('M-17-11H17L14 19H-14Z',teal)+box(-21,-17,42,6,mint)+r(3,j=>l(-8+j*8,-6,-8+j*8,12,jade,2)),
    route:draw('M-21 13Q0-37 21 8',aqua,3)+at(15,-1,shoot,.44,125)+d(-21,13,4,gold),
    modern,window:box(-11,-22,22,44,aqua,1)+l(0,-22,0,22)+l(-11,-5,11,-5),
    steel:box(-14,-19,28,38,'#b2c1c7',1)+draw('M-10-10L-4-16M-9-2L0-11',paper,2),
    vet:kid(paper)+at(0,1,prop.plus,.42),dunes:p('M-51 0Q-30-24 14-6L51 3V30H-51Z',sand),
    crossedPear:prop.pear+prop.cross
  });
  back.desert=field+at(0,4,prop.dunes);
  const lines=(x,y,s,w,c,size=14)=>{
    if(s.length<=19)return txt(x,y+5,s,w,c,size);
    const slots=s.split(' '),midpoint=s.length/2;
    let cut=1,best=Infinity;
    for(let j=1;j<slots.length;j++){
      const score=Math.abs(slots.slice(0,j).join(' ').length-midpoint);
      if(score<best){best=score;cut=j;}
    }
    return txt(x,y-4,slots.slice(0,cut).join(' '),w,c,size)+txt(x,y+14,slots.slice(cut).join(' '),w,c,size);
  };
  // Switch between a full sentence and the exact expression supporting it.
  const reader=(id,title,headline,raw,pics,keys,seed)=>{
    const entries=split(raw),labels=entries.map(v=>v[0]),sentences=entries.map(v=>v[1]);
    const clues=keys.split('|'),plan=deck(seed);
    if(clues.length!==3||clues.some((k,j)=>!sentences[j].includes(k)))throw Error(id+' missing phrase');
    const controls=[R('浏览第几句',1,3,1),C('记录目标',labels),C('听读范围',['整句','关键搭配'])];
    add(id,title,'点下方目标，拖黄点找能支持它的一句。点大图摘出原文短语，再点可切回整句。',controls,
      (n,goal,zoom,show)=>{
        const pos=n-1,k=plan[pos],fit=k===goal,src=sentences[k],key=clues[k],scenes=frames(pics);
        const art=titleBar(headline)+tap(2,1-zoom,frame(79,77,scenes[k],true,1.1)+
          b(8,121,142,34,zoom?'#fceabe':paper,7,jade)+caption(txt(79,142,zoom?key:'＋ 摘出关键搭配',136,jade,14)))+
          l(170,52,170,136,mist,4)+r(3,j=>{
            const y=52+42*j,h=plan[j],here=j===pos,color=show?(h===goal?mint:here?'#fee0ca':paper):here?'#ffedba':paper;
            const words=zoom&&here?clues[h]:sentences[h];
            return tap(0,j+1,b(188,y-19,168,38,color,6,here?ochre:mist,1.2)+caption(lines(272,y,words,159,here?ink:blue,13.5))+d(170,y,10,here?ink:teal)+t(170,y+4,j+1,paper,12));
          })+grip(170,52+42*pos,0,42,true)+
          tap(1,(goal+1)%3,tab(180,179,335,'查找 · '+labels[goal]+'   ›',true,15));
        const hint=(zoom?'原句是 '+src+' ':'')+'记录目标为“'+labels[goal]+'”。注意这句话说的是谁或什么。';
        const result=(fit?'所选句子提供了相应依据。':'第 '+n+' 句说的是“'+labels[k]+'”。')+'“'+labels[goal]+'”可查第 '+(plan.indexOf(goal)+1)+' 句中的 '+clues[goal]+'。';
        return [art,zoom?key:src,hint,result+' '+sentences[goal]];
      },'核对摘录');
  };
  reader('english.beijing-five-lower-limit-one-of-them-to-the-named-pair',"读英语购物清单时找出 one of them 限制的哪两样","We need a pen and ONE of them.","限定范围=Blue bag or red bag.|另需物品=Also buy a pen.|一共买几件=Take two items home.","blueBag+redBag desk:pen desk:blueBag+pen","Blue bag or red bag|a pen|two items",5);
  reader('english.fltrp-seven-upper-distinct-tea-pair',"用英语饮茶对照表核对同行者和地点是否串行","Tea breaks","Mia 的同行人和地点=Mia and Jo at the park.|Leo 的同行人和地点=Leo and Nan at home.|共同饮品=Everyone has green tea.","park:friends room:friends desk:tea","Mia and Jo|Leo and Nan|green tea",2);
  reader('english.beijing-three-lower-join-weather-and-clothing-by-place',"按英文城市卡把天气和实际穿着配回同一个人","Postcards from two cities","Anna 的天气和衣着=Anna wears a coat in snowy Oslo.|Ben 的天气和衣着=Ben wears shorts in sunny Perth.|两人都带了什么=They both carry a map.","snow:coat day:shorts desk:map","coat in snowy Oslo|shorts in sunny Perth|both carry a map",3);
  reader('english.bj-three-lower-check-the-family-and-variety-boxes-separately',"分开核对英文用餐计划中的食物种数和家人喜好","Our meal plan","菜单种数=Rice, soup and noodles.|我喜欢的菜=I like the soup best.|家人偏好=Dad prefers noodles.","desk:rice+soup+noodles desk:soup+heart desk:elder+noodles","Rice, soup and noodles|soup best|prefers noodles",5);
  reader('english.pep-three-lower-distinct-names',"按英文人物卡上的完整姓名辨认同名同伴","Two Kims in my class","画画的同学=Kim Li draws animals.|踢球的同学=Kim Wu plays football.|姓氏相同的人=Kim Li sits with Ann Li.","desk:art+cat day:ball+boy room:friends","Kim Li|Kim Wu|Kim Li sits with Ann Li",2);
  reader('english.read-meal-balance-from-an-english-card',"从英语餐卡找出指定的饮食类别与缺项","My school lunch","主食=I have rice.|蔬菜=There are carrots too.|缺项=No fruit today.","desk:rice desk:carrot*2 desk:apple,0,0,1+no,0,0,1.12","have rice|carrots|No fruit",4);
  reader('english.beijing-four-upper-book-kind-versus-subject',"区别英语读书交流中的书类和书的内容","At the book club","图书类别=It’s a travel diary.|内容=Two friends cross a desert.|读者感受=I love the last page.","desk:map+book desert:friends books:heart","travel diary|cross a desert|love the last page",2);
  reader('english.jieli4-reference-read-unit-headings-and-the-star-note-before-filing-new-words',"结合单元题头和星号注记给词卡登记","Our word cards","单元标题=Unit 4 • Wild animals.|带注记的词=Panda* is on page 6.|星号的意思=Starred words are for listening.","forest:fox+bear books:panda+@6 sound+star","Wild animals|Panda*|for listening",2);
  reader('english.jieli4-review2-preserve-two-reported-activities-under-the-correct-name',"把同一位答话人的两项课后活动放回姓名所在行","After class","Lily 的两项安排=Lily swims and reads.|Ken 的两项安排=Ken runs and paints.|共同活动=Both play chess at lunch.","sea:pool+book day:run+art room:chess+rice","swims and reads|runs and paints|Both play chess",3);
  reader('english.match-each-short-location-answer-to-its-room',"把英语找物简答配回所问的房间","Where are the toys?","厨房=Any in the kitchen? No.|卧室=In bed? Yes, a doll.|客厅=Two toy cars by the sofa.","room:bowl+cross room:bed+doll room:car*2+sofa","kitchen? No|Yes, a doll|Two toy cars",4);
  reader('english.pep-four-upper-original-helper-poster',"在校园服务海报上分栏介绍岗位与现场行动","Library volunteers","岗位=Join us as a book guide.|服务现场=Meet by the front desk.|具体任务=Show readers the shelves.","books:wave books:desk books:friends+right","a book guide|front desk|the shelves",2);
  reader('english.pep-four-upper-original-same-season',"分开记录两人喜欢同一季节的不同理由","We both love winter","共同选择=We both choose winter.|Leo 的理由=Leo can skate then.|Mei 的理由=Mei loves the snow.","winter:friends snow:skate winter:girl","both choose winter|can skate|loves the snow",3);
  reader('english.record-the-usual-way-to-school',"把日常上学方式记入英文调查表","How do you get to school?","Fay 通常的方式=Fay usually walks.|Sam 通常的方式=Sam takes the bus most days.|今天的特例=Today both came by car.","road:girl road:bus road:car","usually walks|most days|Today both",5);
  reader('english.shopping-find-size-colour-stock',"用英语商品标签同时核对尺码、颜色和是否有货","Do you have a blue M?","小号的情况=Blue S is in stock.|目标尺码和颜色=Blue M is sold out.|同码不同色=Red M is available.","small+ok medium+cross redM+ok","Blue S|Blue M is sold out|Red M is available",2);
  reader('english.beijing-five-lower-give-a-deed-and-its-benefit-in-a-hero-profile',"给英语人物卡区分所获荣誉、做过的事和帮助了谁","Our neighbourhood hero","荣誉=She won a service award.|事迹=She recorded stories.|帮助对象=Young readers needed them.","stage:medal room:mic+book books:child+book","service award|recorded stories|Young readers",5);
  reader('english.beijing-five-lower-sort-foldout-notes-by-the-question-on-each-panel',"按英语主题折页各栏要回答的问题放置说明卡","Open day leaflet","What?=Build a paper bridge.|When?=Join us after lunch.|Where?=Meet in the hall.","desk:paper+bridge desk:rice+right day:hall","paper bridge|after lunch|in the hall",3);
  reader('english.beijing-five-upper-keep-the-capital-and-the-featured-city-apart',"从英文国家报告分开填写首都和重点介绍的另一座城市","An Australian visit","首都=Canberra is the capital.|此行重点城市=We spent a week in Sydney.|重点城市的活动=We sailed in the harbour there.","day:museum+star day:town+@7_days sea:sail","Canberra|Sydney|sailed",4);
  reader('english.beijing-five-upper-match-a-winter-sport-to-its-news-detail',"按英语体育报道把学校课程、家庭活动和比赛成绩归给相应项目","A week of sport","校内课程=We learnt tennis in PE.|家中活动=I played chess with Mum.|比赛成绩=I came second in the relay.","day:tennis room:chess+elder day:relay+silver","tennis in PE|chess with Mum|second in the relay",5);
  reader('english.beijing-five-upper-pick-a-volunteer-role-from-a-notice',"用英文招募海报中的岗位说明核对服务对象与任务","Be a reading buddy","招募岗位=We need reading buddies.|服务对象=First graders need our help.|任务=Read one story to a child.","books:friends room:class+@1 books:book+child","reading buddies|First graders|Read one story",2);
  reader('english.jieli5b-review-cite-which-character-actually-reported-the-bag-contents',"把物品清单与实际看见它的人对应","Who found it?","钥匙的目击人=Noa saw the keys by the gate.|笔的目击人=Sam spotted the pen in class.|无人确认的物品=No one has seen the watch.","day:gate+key*2 room:desk+pen watch+ask","Noa|Sam|No one",5);
  reader('english.beijing-six-upper-check-an-art-caption-against-its-medium',"按英文生肖展板的画作、邮票和剪纸核对图注","Year of the Rabbit display","画作=A rabbit painted in ink.|邮票=Postage paid, one yuan.|剪纸=A red rabbit cut from paper.","desk:rabbit+pen desk:stamp desk:redRabbit+cut","painted in ink|one yuan|cut from paper",2);
  reader('english.beijing-six-upper-match-how-and-when-in-a-trip-interview',"从英语暑假采访中分别摘出交通方式和起止日期","Summer interview","出发日=We left on July 4.|返程日=We got home on July 8.|交通方式=We took the train both ways.","day:@Jul_4+right day:@Jul_8+home road:train","left on July 4|home on July 8|train both ways",3);
  reader('english.city-travel-log',"把旅行活动填到对应城市一栏","Two cities","杭州=In Hangzhou we visited West Lake.|北京=We climbed a hill in Beijing.|两地都有的活动=We cycled in both cities.","lake: day:mountain+child park:bike*2","West Lake|a hill|both cities",4);
  reader('english.fj6b-home-p68',"从农场介绍分栏记录人和工作","On the farm","Rita 的工作=Rita picks apples.|Jim 的工作=Jim feeds the hens.|共同工作=They both water the beans.","day:ripe+basket day:hen+rice day:water+sprout","picks apples|feeds the hens|water the beans",2);
  reader('english.fj6b-tell-p31',"把身体感受和节日计划配回原问题","Two questions at the festival","How do you feel?=A little tired.|What will you do?=I’ll watch a parade.|Who is with you?=My cousin Pat.","day:tired day:flag+crowd day:friends","little tired|watch a parade|cousin Pat",3);
  reader('english.fltrp-wusi-six-lower-distinct-wildlife-file',"在英文动物资料卡中区分生境、食物与外形","Profile of a brown bear","栖息地=This bear lives in a forest.|食物=It eats berries and fish.|外形=It has thick brown fur.","forest:bear forest:berries+fish day:bear","in a forest|berries and fish|thick brown fur",5);
  reader('english.jieli6a-sort-an-english-animal-profile-into-home-habit-and-food',"读英语动物介绍时为住所、习性与食物分别填栏","An owl in our story","住所=It lives in an old tree.|习性=It hunts at night.|食物=It eats small mice.","forest:tree+owl dusk:owl park:mouse*2","old tree|at night|small mice",2);
  reader('english.landscape-english-clues-country-and-feature',"用英文地名卡核对国家和地貌特征","Word map • Fuji","所在国家=The mountain is in Japan.|地貌类型=It is a volcano.|专名=The label reads Mount Fuji.","day:mountain+@Japan day:volcano day:flagPin+mountain","Japan|a volcano|Mount Fuji",3);
  reader('english.message-return-call',"分别记录电话留言和本人回电","Two calls","代转的信息=Leo says the bus is late.|回电人=I’m Leo. I’m calling back.|更新后的情况=It has arrived now.","road:bus+clock room:phone+boy road:bus+ok","bus is late|calling back|arrived now",4);
  reader('english.read-an-english-sports-faq-and-find-a-play-condition',"从英文运动常见问题中找到器材、场地和规则","Class game FAQ","器材=Bring a soft ball.|场地=Play in the school yard.|规则=Pass before you move.","day:ball day:school+run day:child+ball+boy","soft ball|school yard|Pass before",3);
  reader('english.she54-six-upper-distinct-school-detail-grid',"把英文校园生活帖中的细节填进科目、时间与学习方式栏","A post about school","学科=My favourite is science.|时间=Our class starts at nine.|学习方式=We test ideas in pairs.","room:science room:#9 room:friends+science","science|at nine|in pairs",4);
  reader('english.country-profile-separate-place-visitor-and-official-field',"为英语国家概况分开核对首都、区域、语言与个人资料","About my home","首都与所在地区=Paris is in northern France.|语言=We speak French here.|个人信息=I’m Zoé and I live in Lyon.","day:town+up room:talk+@FR day:girl+@Lyon","northern France|French|live in Lyon",5);
  reader('english.fltrp-seven-lower-distinct-fact-sheet-source',"给英文美食资料卡的历史栏挑选相关材料","A local dish","历史=My grandparents made it in 1960.|材料=We use rice and beans.|味道=It tastes sweet.","room:elder*2+@1960 desk:rice+bean desk:sweet","in 1960|rice and beans|sweet",4);
  reader('english.fltrp-wusi-seven-lower-distinct-blog-answers',"把英语活动博客里的读者问题和作者意见逐项配对","Ask the blogger","难度=Too hard? I think it’s easy.|费用=Worth $5? Yes, for me.|是否推荐=Go again? I’d love to.","calm+ok money+ok loop+heart","it’s easy|Yes, for me|I’d love to",3);
  reader('english.fltrp-wusi-seven-lower-distinct-boarding-scale',"在英文寄宿经历里对齐路程、旅行时长和居住安排","My host family","路程=It’s 12 km from school.|通勤时长=My trip takes 40 minutes.|住宿安排=I share a room with Jo.","road:school+@12_km road:bus+@40_min room:friends+bed","12 km|40 minutes|share a room",4);
  reader('english.fltrp-wusi-seven-lower-distinct-leaflet-facts',"核对英文自然资料卡里的百分比各以什么为整体","What does 20% mean?","调查区域面积=Forests cover 20% of the land.|抽样树木=20% of our trees are oaks.|调查人员=20% of our team are students.","day:land day:woods day:team","of the land|of our trees|of our team",5);
  reader('english.keep-book-title-author-character-and-reader-view-distinct',"在英语读书卡里区分书名、作者、角色和读者解释","Reading journal","书名和作者=My Sky by Lea Wu.|故事角色=The pilot is a girl called Joy.|个人解读=To me the sky means freedom.","desk:book+pen sky:plane+girl sky:bird","My Sky by Lea Wu|called Joy|means freedom",2);
  reader('english.pep-seven-upper-distinct-class-or-name',"读英文师生登记表时区分班级、教师和姓名字段","Registration sheet","班级=Year 5, Class 2.|任课教师=Our teacher is Ms Ray.|登记学生=I’m Noor Lin.","room:school+@5.2 room:teacher room:child","Year 5, Class 2|Ms Ray|Noor Lin",3);
  reader('english.she54-seven-lower-distinct-speech-solution',"将英文演讲中的沟通障碍、应对办法和结果分栏","My first speech","障碍=I couldn’t find the right word.|应对=I drew a quick picture.|结果=The class understood me.","stage:ask desk:art room:class+ok","couldn’t find|quick picture|understood me",2);
  reader('english.shopping-list-update-keep-confirmed-items-and-changes',"把原购物清单、增删修改和实际购得的物品分开记录","The shopping list changed","最初计划=I listed apples and pears.|增删修改=I crossed out pears and added milk.|实际购买=I only got the apples.","desk:apple+pear desk:crossedPear+milk desk:apple*2","apples and pears|added milk|only got the apples",4);
  reader('english.yilin-seven-upper-distinct-science-habit',"分开记录英语兴趣文章中的动机、日常做法和理想","Why I paint","起因=Grandma’s pictures inspired me.|平日做法=I sketch every morning.|理想=I hope to illustrate books.","room:elder+photo day:art desk:book+art","pictures inspired me|sketch every morning|illustrate books",3);
  reader('english.yilin-seven-upper-distinct-team-profile',"在英文队员介绍中区分球员特点、职位和名字","Meet our new player","名字=Call me Alex Park.|位置=I play in goal.|特点=I move quickly.","day:boy day:goal+ball day:run+fast","Alex Park|in goal|move quickly",5);
  reader('english.fltrp-eight-lower-distinct-helping-roles',"用英语故事两栏表跟踪同一人从受助到助人的变化","Lee and the bike club","Lee 受到帮助=Sam taught Lee to ride.|Lee 帮助别人=Lee taught a younger child.|共同经历=All three joined a ride.","road:boy+bike+child road:child+bike+baby road:bike*3","Sam taught Lee|Lee taught|All three",4);
  reader('english.fltrp-eight-upper-distinct-cause-grid',"按英语故事事件表逐项配对刺激与即时反应","What made Jo react?","突然的声音=A bang made Jo jump.|朋友的出现=Jo waved on seeing Lin.|下雨=Jo opened an umbrella at the first drop.","room:sound+jump day:wave+girl rain:umbrella","bang made Jo jump|waved|first drop",5);
  reader('english.fltrp-eight-upper-distinct-lane-plan',"把英语巷道故事的解决办法和长远影响分栏","A narrow lane","问题=People got lost in the lane.|解决办法=Neighbours put up signs.|长远影响=Years later, more visitors came.","road:fork+ask road:sign*2 road:class","got lost|put up signs|more visitors",3);
  reader('english.fltrp-eight-upper-distinct-open-plan',"从英语发明流程图辨认公开设计和交付成品的差别","Our school invention","试验=We tested the model.|公开设计=We shared the plans online.|实物交付=We sent ten kits to schools.","desk:tool+wheel room:screen+note day:box+school","tested the model|plans online|ten kits",4);
  reader('english.good-read-distinguish-the-writer-of-a-book-from-a-reading-log-contributor',"核对阅读日志里的读者姓名、原书作者和小组编号","Our reading log","读者=I’m Mia, the reader.|原作者=The book is by Nora Fox.|小组=I am in Group 6.","books:girl+book desk:write room:family+@6","Mia|Nora Fox|Group 6",3);
  reader('english.kepu8-lower-distinguish-a-writer-from-a-cultural-work',"区分英文文学介绍中的作家作品与代表城市","Meet a writer","作家=Our guest is Li Mei.|作品=She wrote River Steps.|代表城市=She often writes about Nanjing.","stage:girl+mic desk:book+stairs day:town+pen","Li Mei|River Steps|Nanjing",5);
  reader('english.kepu8-lower-match-author-and-genre',"按作品体裁整理英语作家交流记录","Three texts by a class writer","诗歌=Blue is a short poem.|戏剧=Two Dogs is a play.|小说=North is her first novel.","desk:note+blue stage:dog*2 desk:book+up","short poem|a play|first novel",2);
  reader('english.kepu8-lower-sort-notice-event-reason-and-response',"把英文车站通知整理成事件原因与回应三栏","Rail update","事件=The 9 am train is delayed.|原因=Snow has blocked the track.|回应=We have arranged a bus.","road:train+#9 snow:train road:bus","train is delayed|blocked the track|arranged a bus",3);
  reader('english.pep-eight-upper-distinct-bamboo-guide-map',"把英文竹林导览中的植物特征、用途和文化意义分开","Bamboo walk","植物特征=These stems have hollow centres.|用途=We make baskets from them.|文化含义=Here bamboo stands for strength.","forest:stems desk:basket forest:stems+up","hollow centres|make baskets|strength",2);
  reader('english.pep8-communicate-check-three-fields-before-updating-a-contact-chart',"按沟通对象核对渠道、频率和话题再更新英语表","Keeping in touch","和祖父母=I phone Gran about school weekly.|和同学=I text Lin about sport daily.|最近的变化=Now I also email Gran photos.","room:phone+elder day:message+ball desk:mail+photo","phone Gran|text Lin|email Gran photos",3);
  reader('english.read-a-chinese-script-exhibit-separate-sign-style-and-attribution',"从英文汉字展签区分字形、书体与作者归属","A character on display","字形说明=The shape looks like a hill.|书体=This is seal script.|作者归属=The writer is unknown.","day:mountain desk:seal desk:pen+ask","like a hill|seal script|unknown",4);
  reader('english.sflep-eight-upper-resolve-conflicting-notes-before-writing-a-profile',"写英文人物卡前核对来源并把缺少根据的说法留在卡片外","A profile in progress","有记录的事实=The school list names her captain.|本人的观点=She says she loves running.|暂缺证据=Someone thinks she won a medal.","room:note+boss day:heart+run stage:medal+ask","list names her captain|loves running|Someone thinks",5);
  reader('english.sh8-appendix-identify-project-name-language-and-work-title-in-one-index-list',"从英语索引区分项目名称、作品标题和语言","In the project index","项目名称=Project: Our Town.|作品题名=Story: Open Gates.|使用的语言=Written in English.","day:town desk:book+gate desk:note+@EN","Our Town|Open Gates|English",2);
  reader('english.sh8-comics-classify-an-update-to-material-lighting-or-story',"读英文更新说明时，分别记录新增材料、灯光效果和故事情节","Update notes","新增材料=We added sheets of coloured paper.|灯光效果=The light now fades slowly.|情节变化=The twins return home at last.","desk:colour stage:fade day:friends+home","coloured paper|fades slowly|return home",4);
  reader('english.sh8-comics-distinguish-a-stories-source-from-the-media-used-to-tell-it',"把故事出处、动画制作手法和配乐来源分别读英文资料","Behind the short film","故事出处=Based on a family tale.|制作方式=Shot one frame at a time.|配乐出处=The score is by a local student.","room:family+book desk:camera+film room:child+drum","family tale|one frame at a time|a local student",5);
  reader('english.sh8-help-sort-the-recipients-need-the-helper-action-and-a-reported-feeling',"给英语志愿活动导图分栏记录受助需要、帮助动作和感受","Volunteer map","需要=Visitors needed directions.|帮助=I showed them the way.|感受=I felt useful.","road:map+ask road:child+sign room:proud","needed directions|showed them the way|felt useful",2);
  reader('english.sh8-imagine-keep-an-author-profile-work-title-and-style-evidence-in-their-own-columns',"用英语作家对照表分开作者、作品题名和写作特点","Writer profile","作者=Our writer is Ada Wu.|作品名=Her book is called Light Rain.|风格=She uses short, lively sentences.","desk:girl+pen rain:book desk:write","Ada Wu|Light Rain|short, lively",3);
  reader('english.sh8-imagine-separate-an-open-question-a-reason-to-ask-and-a-way-to-check-it',"把科幻探究的未知问题、提问缘由和检查方法分栏","A question in a space story","未知问题=Is anyone on the moon base?|提问缘由=We heard a voice on the radio.|检查方法=We can ask for a reply.","night:moon+ask night:radio+sound night:talk+ask","moon base|on the radio|ask for a reply",4);
  reader('english.sh8-learn-by-doing-connect-a-named-school-activity-to-its-practised-language-skill',"把英语周活动、实际练到的语言能力和受访者感受分栏","English week","参加项目=I interviewed a classmate.|练到的能力=I practised asking questions.|感受=I felt more confident.","room:friends+mic room:ask+talk room:proud","interviewed|asking questions|more confident",5);
  reader('english.sh8-space-distinguish-the-first-supply-arrival-from-the-first-crew-arrival-in-a-station-history',"读空间站发展史时分别记录货运抵达和首次载人到访","A fictional space station","首批货运=Supplies reached it in April.|首次载人到访=The first crew arrived in May.|后续补给=More cargo came in June.","night:box+@Apr night:friends+@May night:box*2+@Jun","in April|first crew|in June",2);
  reader('english.sh8-space-keep-a-mission-purpose-separate-from-a-crew-role-and-routine',"把英语航天构思图的任务目的、人员和日常行动分栏","Design a space mission","任务目的=Study clouds from above.|人员=Two astronauts will go.|日常任务=They will take pictures daily.","sky:cloud+glass night:suit*2 night:camera+clock","clouds from above|Two astronauts|take pictures daily",3);
  reader('english.she-eight-lower-distinct-exchange-example',"给英语经济短文中的交换行为和成本承担匹配实例","A book swap","交换双方=Jo and Lee traded books.|谁出运费=Jo paid for delivery.|谁承担包装成本=Lee bought the boxes.","room:friends+book*2 road:van+money desk:box*2+money","traded books|Jo paid|Lee bought",2);
  reader('english.yilin-eight-lower-practice-notice-roles',"读英语活动海报时区分组织者、主持人和受邀者","An evening of talks","组织者=Organised by the Art Club.|主持人=Hosted on stage by Sara.|受邀者=All parents are welcome.","room:art+friends stage:girl+mic room:elder*2","Art Club|Sara|All parents",3);
  reader('english.yilin-eight-lower-practice-source-type',"给英语环境表中的污染类型配上来源线索","Our street survey","噪声来源=Loud engines kept us awake.|空气污染来源=Smoke rose from chimneys.|水污染来源=Waste flowed into a stream.","dusk:car+sound day:smoke sea:wrap","Loud engines|chimneys|a stream",4);
  reader('english.bnu-nine-upper-weigh-time-away-and-what-was-missed',"按停用前、停用中与恢复后三栏转述英语媒介体验","My week offline","停用前=I checked messages every hour.|停用中=Without my phone, I read more.|恢复后=Now I only check after school.","room:message+clock books:book*2 room:school+phone","every hour|read more|only check after school",5);
  reader('english.classify-pollution-by-a-source-and-pathway-in-english',"按来源和传播路径为英语污染记录归类","Following a wrapper","来源=A wrapper fell from a bin.|传播路径=The wind carried it downhill.|到达地点=It landed in a pond.","day:bin+wrap day:wind+wrap marsh:wrap","fell from a bin|carried it downhill|in a pond",2);
  reader('english.classify-project-poster-items-by-main-mission-rather-than-a-shared-word',"用英文任务说明给航天海报分栏并说明归类","A space poster","背景资料=Introduce the mission first.|图示要求=Draw the flight path.|说明材料=Explain what the crew learnt.","desk:note+rocket night:route night:friends+talk","mission first|flight path|crew learnt",3);
  reader('english.fltrp-nine-upper-distinct-eco-days',"读英语主题日海报时分清保护对象和共同主张","Wetland day","保护对象=Our marsh needs protection.|共同主张=Keep our wetlands clean.|具体活动=Join a walk on Sunday.","marsh:duck marsh:ok day:child+@Sun","marsh|wetlands clean|walk on Sunday",4);
  reader('english.fltrp-wusi-nine-distinct-travel-sources',"按英文目的地笔记区分气候、住处、交通和语言信息","Notes for travellers","气候=Summers are warm and dry.|住处和交通=Stay at a hotel near the train.|语言=People here speak Italian.","desert:sun day:town+train room:talk+@IT","warm and dry|hotel near the train|Italian",3);
  reader('english.lujiao-pep-wusi-nine-whole-distinct-comments',"把英文乐评中的乐器与演奏者感受配回曲目","Two student reviews","第一首的乐器与感受=On Dawn I felt calm playing flute.|第二首的乐器与感受=On Noon the drums made me smile.|共同评价=Both pieces were fun to play.","room:flute+calm room:drum+happy stage:friends+heart","calm playing flute|drums made me smile|fun to play",5);
  reader('english.lujiao-pep-wusi-nine-whole-distinct-device-chart',"按英文访谈把发明者、年代与影响分别归栏","An invention interview","发明者=My aunt May designed the tool.|年代=It was in the 1990s.|影响=It saved our team time.","desk:girl+tool desk:@1990s room:clock+ok","aunt May|1990s|saved our team time",2);
  reader('english.lujiao-pep-wusi-nine-whole-distinct-heritage',"按英文景点资料把建造目的和建筑特点分别归栏","A tower by the river","建造目的=Built to watch the river.|构造=It has three square floors.|材料=The walls are brick.","sea:tower day:tower day:wall","watch the river|three square floors|brick",3);
  reader('english.lujiao-pep-wusi-nine-whole-distinct-sports-history',"为英文赛事史时间表匹配年份和里程碑","Our school games","首届=Our first games were in 2001.|新增项目=We added the relay in 2007.|首次合办=We partnered with Hill School in 2012.","day:medal+@2001 day:relay+@2007 day:school*2+@2012","first games|added the relay|partnered",2);
  reader('english.lujiao-pep-wusi-nine-whole-distinct-travel-plan',"根据英文旅行计划核对时间、交通与行李","Packing for a day out","出发时间=Meet at eight on Saturday.|交通=We’ll take the coach.|行李=Pack a hat and a notebook.","day:#8+@Sat road:bus desk:cap+note","eight on Saturday|coach|hat and a notebook",3);
  reader('english.pep-nine-upper-distinct-musician-contribution',"给英文音乐家档案区分经历、代表作与贡献","A student musician","经历=At ten she joined the band.|代表作=Her best-known work is Wind Hill.|贡献=She started a free music club.","stage:child+drum day:mountain+wind room:friends+flute","joined the band|Wind Hill|free music club",4);
  reader('english.sh9-love-connect-two-gifts-to-their-intended-uses-and-spot-the-reveals-mismatch',"把两件礼物配回原定用途并解释新信息造成的错配","Gifts on the wrong desks","原定用途=A pen for Sam, a ball for Kim.|新消息=Sam and Kim swapped seats.|实际结果=Kim got the pen by mistake.","desk:pen+ball room:chair+loop+chair room:pen+@Kim","Sam, a ball for Kim|swapped seats|by mistake",2);
  reader('english.shanghai-wusi-nine-upper-distinct-features',"按英文建筑资料卡把风格、特征和材料分别归入介绍","A station building","风格=A modern design.|特征=Tall, narrow windows.|材料=Steel and glass.","day:modern day:window*2 desk:steel+window","modern design|narrow windows|Steel and glass",3);
  reader('english.yilin-nine-upper-distinct-clue-poster',"用英语海报的线索辨认人物并保留猜测空间","Guess our visitor","确定线索=Our guest works with animals.|有根据的推测=She may be a vet.|仍缺信息=Her name will be revealed later.","room:girl+dog room:vet+ask desk:note+ask","works with animals|may be a vet|revealed later",3);
  const coin=round(0,0,13,gold)+d(0,0,8,'none',ochre,1.6);
  const island=round(0,0,8,sand)+d(1,-1,5,green);
  const pig=animal(pink,'bear')+box(-9,1,18,12,pink,5)+d(-3,6,1.8,ink)+d(3,6,1.8,ink);
  const ticket=s=>box(-23,-14,46,28,peach)+l(10,-13,10,13,ochre,1.5,'3 2')+txt(-6,5,s,28,ink,14);
  Object.assign(prop,{
    pig,wheat:draw('M-15 19L16-17',ochre,3)+r(4,i=>at(i*6-8,8-i*6,leaf,.26,-80)+at(i*6-4,11-i*6,leaf,.26,0)),
    go:box(-21,-20,42,40,sand)+r(5,i=>l(-17+i*8.5,-17,-17+i*8.5,17,bark,1)+l(-17,-17+i*8.5,17,-17+i*8.5,bark,1))+d(-8.5,0,4.5,ink)+d(0,0,4.5,paper)+d(0,-8.5,4.5,ink),
    move:kid(paper,'wave')+draw('M-22-11Q-30 2-20 10M19 9Q30-6 19-14',teal,2),
    robe:top(red)+at(0,3,prop.star,.4)+l(-14,15,14,15,gold,3),
    pie:round(0,0,20,sand)+r(4,i=>l(-14+i*9,-13,-14+i*9,13,pale,3)+l(-13,i*9-14,13,i*9-14,pale,3)),
    christmas:prop.tree+at(0,-19,prop.star,.4)+r(4,i=>d(i*5-7,-8+i%2*7,2.5,red)),
    cola:jar(bark),residence:house(blue),coin,ticket:ticket('1'),
    identity:box(-23,-15,46,30,paper)+at(-10,2,prop.boy,.48)+r(3,i=>l(1,i*6-6,16,i*6-6,blue,2)),
    ocean:round(0,0,21,aqua)+r(3,j=>draw('M-13 '+(j*8-8)+'q5 4 9 0t9 0t8 0',paper,2)),
    cookie:round(0,0,18,sand)+r(7,i=>d(i*9%22-10,i*5%25-10,2.7,bark)),
    wrapped:box(-19,-10,38,30,red)+l(-18,0,18,0,gold,5)+l(0,-10,0,19,gold,5)+draw('M0-10Q-26-25-7-21L0-10Q24-27 5-20Z',rust,3),
    depth:draw('M0-19V19L-7 12M0 19L7 12',ink,3)+l(-15,-19,15,-19),
    island,stone:shape('M-20 12L-14-10 4-16 17-4 22 13Z','#8098a3'),
    brush:at(0,0,l(0,-23,0,3,bark,5)+shape('M-4 3H4Q10 14 0 21Q-9 14-4 3Z',night),1,34),
    ink:jar(night)+b(-9,-3,18,10,night,0),tomato:round(0,1,15,red)+at(0,-12,leaf,.41),
    english:note('ABC')
  });
  const match=(id,title,headline,raw,reason,pics,seed,voice)=>{
    const pairs=split(raw),plan=deck(seed),letters='ABC',colors=[jade,blue,coral];
    const controls=[R('听第几幅图',1,3,1),...letters.split('').map((_,j)=>R('图 '+(j+1)+' 接到',1,3,j+1,'号位'))];
    add(id,title,'点图后选下方词条连线，或拖动带图号的线尾。A、B、C 是 1、2、3 号位，每个词条只配一图。',controls,
      (n,a,c,e,show)=>{
        const current=n-1,answers=[a-1,c-1,e-1],images=frames(pics),cx=j=>62+j*118;
        const wrong=answers.findIndex((v,j)=>plan[v]!==j);
        let art=titleBar(headline);
        for(let j=0;j<3;j++){
          const x=cx(j),dest=cx(answers[j])+32*(j-1),correct=plan[answers[j]]===j;
          const color=show?(correct?jade:coral):colors[j];
          art+=tap(0,j+1,frame(x,59,images[j],current===j,.67)+
            d(x-42,47,10,colors[j])+t(x-42,51,j+1,paper,12)+txt(x,101,pairs[j][0],108,ink,14))+
            draw('M'+x+' 106C'+x+' 126 '+dest+' 115 '+dest+' 141',color,current===j?4:2.5);
        }
        art+=r(3,j=>{
          const x=cx(j),hot=answers[current]===j;
          return tap(current+1,j+1,b(x-55,157,110,40,hot?'#fff2d2':paper,6,hot?ochre:mist)+
            t(x,170,letters[j],jade,12)+caption(txt(x,188,pairs[plan[j]][1],104,ink,14)));
        });
        art+=r(3,j=>{
          const x=cx(answers[j])+32*(j-1),ok=plan[answers[j]]===j;
          return '<g data-control="'+(j+1)+'" data-unit="118">'+d(x,140,13,colors[j],current===j?gold:paper,2.5)+
            t(x,145,show?(ok?'✓':'×'):j+1,paper,14)+b(x-16,124,32,32,'transparent')+'</g>';
        });
        const [subject]=pairs[current],selected=plan[answers[current]],candidate=pairs[selected][1];
        const text=voice?voice.split('|')[selected]:candidate;
        const feedback=wrong<0?'三条线都连接正确。':'先看图 '+(wrong+1)+'，'+pairs[wrong][0]+' 对应 '+letters[plan.indexOf(wrong)]+' · '+pairs[wrong][1]+'。';
        return [art,subject+'. Does this match? '+text,'试配图 '+n+' 与 '+letters[answers[current]]+'。当前听到的是试配的词条，核对后再确认。',feedback+' '+reason];
      },'核对三条连线');
  };
  match('english.label-celestial-objects-by-english-name-and-class',"在英语天体标签中区分名称和类别","Our solar system","Sun=star|Earth=planet|Moon=natural satellite","专名确定是哪一个，类别说明它属于哪一类。","night:sun night:globe night:moon",4);
  match('english.farm-match-source-and-product',"用英语农场标签把动物或作物与它提供的产物对应","Products on our farm","cow=milk|hen=eggs|wheat=flour","先看提供者，再读产物。面粉由小麦磨成。","day:cow day:hen day:wheat",3);
  match('english.beijing-three-upper-match-animal-counts-after-a-change-of-order',"按动物名核对次序不同的英语报数和记号","I saw 3 hens, 1 cow and 2 pigs.","pigs=●●|hens=●●●|cow=●","先找名词，再数对应的记号，不能照着报数次序抄。","day:pig*2 day:hen*3 day:cow",4,"two|three|one");
  match('english.bj-three-lower-label-two-branches-of-a-word-web',"从同一个英语中心词分别联想到颜色词和同类词","A word web for apple","colour=red|another fruit=pear|category=fruit","red 描述外观。pear 和 apple 是同类词。","apple+red pear apple+pear",4);
  match('english.match-a-cultural-activity-to-its-stated-clue',"从英语介绍卡辨认围棋、太极和京剧等活动","At the culture fair","Go=black stones|tai chi=slow movements|Peking opera=opera costume","围棋用棋子，太极活动展示动作，京剧展品有戏服。","desk:go park:move stage:robe",4);
  match('english.pep-three-lower-distinct-sandwich-list',"从英文三明治项目清单提取原料件数并归类","2 slices, 3 tomatoes and 1 egg","bread=two slices|vegetable filling=three tomatoes|other filling=one egg","slices 数面包片，另外两项按原料件数记。","desk:bread*2 desk:tomato*3 desk:egg",4);
  match('english.beijing-four-lower-file-english-safety-signs-under-the-right-place',"按地点给英语安全海报挑选对应标志","Read the signs","library=Keep quiet|glass door=Push here|park lawn=Keep off grass","看地点再读祈使句。草地上的标志限定草坪。","books:talk,0,0,.7+no,0,0,1.1 room:open+palm park:grass,0,0,.7+no,0,0,1.1",3);
  match('english.beijing-four-upper-match-each-order-to-a-menu-column',"按英文菜单的栏目分开记主食、汤和甜点","Menu headings","main dish=rice bowl|soup=tomato soup|dessert=apple pie","先读栏目，再把菜名放回相应位置。","desk:rice desk:tomato+soup desk:apple+pie",3);
  match('english.pep-four-lower-original-next-on-schedule',"从时间表找出紧接着的一项活动","Art → Lunch → PE → Maths","after art=lunch|after lunch=PE|after PE=maths","三条都只沿时间表走一格。","art+right+rice rice+right+ball ball+right+@2×2",3);
  match('english.jieli5b-combined-christmas-coke-and-dinner-in-an-invitation',"用 Christmas 标节日，dinner 标晚餐，Coke 标菜单饮料","Our holiday menu","festival=Christmas|evening meal=dinner|drink=Coke","dinner 表示正餐，这份菜单里是晚餐。","winter:christmas dusk:rice desk:cola",3);
  match('english.jieli5b-combined-vegetable-and-a-bottle-of-on-a-shopping-list',"把 vegetable 食物类型和 a bottle of 容器计量分栏","Food labels","food group=vegetable|container=a bottle of|an example=carrot","a bottle of 计量容器，还需要说明装的是什么。","leafy+carrot milk carrot",4);
  match('english.jieli5b-direct-city-place-and-gym-on-a-visit-form',"用 city、place、gym 给活动表填写城市、访问处和体育馆","Our visit","city=Shanghai|place to visit=museum|sports hall=gym","city 给城市名称，gym 指运动场所。","day:town day:museum room:ball",3);
  match('english.read-paired-full-and-short-forms-in-everyday-materials',"在英语课表和日常物品清单中对应简称与全称","Timetable and school bag","PE=physical education|IT=information tech.|ID card=identity card","IT 中的 tech. 是 technology 的缩写。","day:run desk:screen desk:identity",4,"physical education|information technology|identity card");
  match('english.compare-ways-to-pay-in-two-english-accounts',"按英文明细分辨交换、现金和电子支付","At the market","exchange=a book for a pen|cash=three coins|mobile payment=phone app","物物交换不涉及本例里的钱币或手机支付。","desk:book+pen desk:coin*3 desk:phone+money",3);
  match('english.distinguish-global-ocean-from-named-regions-in-english',"区分相连的全球海洋与地图上命名的海域和洲","One connected ocean","all salt waters here=global ocean|named ocean=Pacific|continent=Asia","太平洋是全球海洋的一部分，亚洲是洲。","ocean sea:boat day:mountain",4);
  match('english.fltrp-seven-lower-distinct-appendix-navigation',"根据英文附录分栏判断应查语音、用法还是词表","Where should I look?","word stress=sound guide|a verb pattern=usage notes|new words=word list","重音看语音，搭配看用法，单词查词表。","sound+book pen+note dictionary",3);
  match('english.fltrp-seven-upper-distinct-material-shift',"读英语节目文字稿区分材料、食品和手工作品","Our school show","material=coloured paper|food=rice cakes|craft=paper lantern","纸是材料，纸灯笼是作品。","desk:colour desk:riceCake dusk:lantern",4);
  match('english.pep-seven-upper-distinct-party-items',"用英语生日物品词区分礼物、食物与装饰","A birthday party","gift=a wrapped doll|food=birthday cake|decoration=balloons","按本场聚会的用途理解物品名。","room:wrapped+doll desk:cake room:balloons",3);
  match('english.read-a-meal-plan-by-matching-each-item-to-its-menu-role',"用英文餐盘卡区分菜名、餐次和饮品栏","I had noodles and milk for breakfast.","dish=noodles|meal=breakfast|drink=milk","for breakfast 表示这是哪一餐。","desk:noodles day:rice desk:milk",4);
  match('english.she54-seven-lower-distinct-service-nouns',"按英文服务场景分清人员、车辆和地点名词","Around town","person=driver|vehicle=bus|place=station","谁在工作、开什么车、在哪里各问一栏。","road:child+wheel road:bus day:hall",3);
  match('english.yilin-seven-upper-distinct-food-category',"按英语食品分类表区分饮料、点心和主食举例","Sort the menu","drink=apple juice|snack=a cookie|staple=rice","按这份菜单的供应方式归类。","desk:apple+juice desk:cookie desk:rice",4);
  match('english.fltrp-wusi-eight-upper-distinct-verb-noun-sport',"在英文活动词卡中区分运动动作、零食和感受","On a school trip","action=run|snack=biscuit|feeling=tired","run 在这里是动作，tired 表示感受。","day:run desk:cookie day:tired",4);
  match('english.fltrp-nine-upper-distinct-wish-container',"从英语储蓄故事把目标标签与对应钱罐配起来","Trip $10, books $5, gifts $3","a train ticket=$10 jar|a new story=$5 jar|a present=$3 jar","先把购买对象配回旅行、读书、送礼三个目标。","train+ticket book wrapped",4);
  match('english.lujiao-pep-wusi-nine-whole-distinct-referent',"将英语地理与文化称谓配回文中的实际对象","A river festival","waterway=River Lin|celebration=Lantern Day|performers=Hill Team","专名 River Lin 指河流，Hill Team 指参与表演的团队。","sea: dusk:lantern stage:family",3);
  match('english.sflep-nine-upper-record-large-sounding-numbers-under-the-right-measurement',"听英文海洋介绍时按量级和单位分栏记下大数","Map • 2 million km², 4,000 m, 8 islands","area=2 million km²|depth=4 thousand m|island count=eight","示例地图把面积写成百万平方千米，深度用米，岛屿数不带长度单位。","ocean+grassland sea:depth sea:island*8",3,"two million square kilometres|four thousand metres|eight");
  match('english.sh9-index-classify-festival-organization-work-and-period-before-citing',"按专名所指对象记录节日、机构、著作和历史时期","Index • Spring Fair, City Library, Old Maps","event=Spring Fair|institution=City Library|book title=Old Maps","这里的 Old Maps 是书名。需要年代时还要另查历史时期。","day:store books: desk:book+map",3);
  match('english.shanghai-wusi-nine-upper-distinct-word-groups',"按英文建筑词汇图辨别动作、风格和材料","Architecture word bank","action=build|style=modern|material=stone","build 说做什么，modern 描述风格，stone 说明用料。","day:tool+stairs day:modern day:stone",4);
  match('english.waste-reduction-report-distinguish-prevention-reuse-and-recycling',"读英语废弃物记录，分清源头减量、再使用和回收处理","Shopping bags","reduce=take fewer|reuse=use again|recycle=make new pulp","先少用，再重复使用，制成纸浆属于回收处理。","bag+minus bag+loop bag+right+paper",4);
  match('english.yilin-nine-upper-distinct-writing-tool-agent',"用英语区分文房用具、耗材与书写表面","At a writing desk","tool=brush|used up=ink|surface=paper","毛笔用于书写，墨在使用中消耗，纸是这里的书写表面。","desk:brush desk:ink desk:paper",4);
  // The little comparison charts have common scales within a record.
  // Figures in a scene identify objects. Only bars and count grids encode amounts.
  const dimension=(a,z,y)=>l(a,y,z,y,coral,2.5)+l(a,y-4,a,y+4,coral,2)+l(z,y-4,z,y+4,coral,2);
  const profile=(first,last,lake=false)=>{
    const waterline=15;
    const top=-23,base=24;
    return p('M-44 24L-12-23 22 '+waterline+'H44V24Z',moss)+p('M-23-7L-12-23 0-6-11-10Z',paper)+
      (lake?b(-45,24,90,4,aqua,1)+b(10,15,31,5,aqua,2)+l(-45,24,45,24,blue,1.7):
        b(-45,waterline,90,24-waterline,aqua,0)+l(-45,waterline,45,waterline,blue,1.7,'4 3'))+
      [top,waterline,base].map(y=>l(-15,y,30,y,ink,1.5,'3 2')).join('')+
      at(34,0,dimension(first,last,0),1,90);
  };
  const costs=(v,max,col,tag)=>box(-30,9,60,12,paper)+b(-29,10,58*v/max,10,col,2)+at(0,-8,ticket(tag),.93);
  const rope=(letter,n)=>l(-36,7,39,7,mist,3)+r(6,j=>l(-36+j*15,2,-36+j*15,12,ink,1.6))+
    l(-36,-3,-36+15*n,-3,jade,6)+d(-36,-3,4,orange)+d(-36+n*15,-3,4,orange)+t(0,-12,letter,ink,15);
  const grid=(n,first,last,columns,size,col=jade,empty=mist)=>r(n,j=>{
    const h=columns*size,rows=Math.ceil(n/columns),x=-h/2+(j%columns)*size,y=-rows*size/2+Math.floor(j/columns)*size;
    return b(x+1,y+1,size-2,size-2,j>=first&&j<last?col:empty,1);
  });
  const bridgeSpan=at(0,4,prop.bridge,1.27);
  const dial=(n,c=teal)=>round(0,0,22)+p('M0 0V-19A19 19 0 '+(n>30?1:0)+' 1 '+(19*Math.sin(n*Math.PI/30))+' '+(-19*Math.cos(n*Math.PI/30))+'Z',c);
  const lineTime=(a,t1,t2)=>l(-38,-3,38,-3,mist,4)+r(5,j=>l(j*19-38,-8,j*19-38,3,ink,1.5))+
    l(-38+t1*19,-3,-38+t2*19,-3,a,5)+d(-38+t1*19,-3,4,orange)+d(-38+t2*19,-3,4,orange);
  const banknote=box(-31,-15,62,30,mint,2)+round(0,0,12,grass)+t(0,4,'20',ink,12);
  const shoes=shape('M-18-11H-6L0-1 18 5 21 13H-18Z',blue)+l(-16,10,18,10,paper,3)+draw('M-7-3L-3-6M-3 1L2-3',paper,1.7);
  const bat=shape('M0 12Q-9-2-21 6L-19-15Q-11-2-4-4L-3-11 0-7 3-11 4-4Q13-2 19-15L21 6Q8-2 0 12Z',purple,paper,1.6);
  const deer=animal(sand,'bear')+draw('M-8-12L-16-24M8-12L16-24M-14-20L-20-22M14-20L20-22',bark,3);
  Object.assign(prop,{
    height:prop.child+at(22,0,dimension(-27,19,0),1,90),
    scale:box(-23,-17,46,35,mist,7)+round(0,-4,11,paper)+l(0,-4,6,-9,coral),
    lakeHeight:profile(15,24,true),peakHeight:profile(-23,15,true),altitude:profile(-23,24,true),
    above:profile(-23,15),below:profile(15,24),total:profile(-23,24),
    greenBox:box(-21,-14,42,31,green,1)+l(-20,-6,20,-6),fresh:round(0,0,18,green),
    opened:box(-15,-4,30,22,green,1)+shape('M-15-4L-23-14H-8L0-4 8-14H23L15-4Z',green),
    digits:r(3,j=>box(-31+j*22,-13,18,26,paper)+t(-22+j*22,5,'604'[j],blue,14)),
    offer8:costs(8,14,teal,'$8'),offer12:costs(12,14,ochre,'$12'),offer14:costs(14,14,jade,'$14'),
    ask9:costs(9,9,teal,'£9'),ask6:costs(6,9,ochre,'£6'),ask7:costs(7,9,jade,'£7'),
    sixty:grid(60,0,60,10,8),half:dial(30),five:dial(5,orange),ten:grid(10,0,10,5,14),seven:grid(10,0,7,5,14),three:grid(10,7,10,5,14,orange),
    shoes,orange:round(0,0,16,orange)+at(0,-16,leaf,.34),
    length:bridgeSpan+dimension(-34,34,24),towerHeight:prop.tower+at(24,0,dimension(-27,22,0),1,90),
    width:at(0,0,prop.road,1.1,90)+dimension(-17,17,0),
    banknote,ropeA:rope('A',2),ropeB:rope('B',5),ropeC:rope('C',4),
    seaSeal:round(0,0,17,'#91adbc')+d(-6,-2,2,ink)+d(6,-2,2,ink)+d(0,7,7,pale)+d(0,5,3,ink)+draw('M-5 6L-21 4M5 6L21 4M-5 8L-19 10M5 8L19 10',ink,1.4),
    third:grid(30,2,3,6,10,orange),thirty:grid(30,0,30,6,10),ahead:grid(30,0,2,6,10),
    bat,deer,fan:shape('M0 18L-22-10Q0-26 22-10Z',pink)+draw('M-11-12L0 18 11-12M0 18V-16',rust,1.5),
    mass:box(-24,-17,48,14,blue)+box(-24,3,36,14,teal)+t(-14,-6,'A',paper,11)+t(-14,14,'B',paper,11),
    cost:box(-24,-17,38.4,14,blue)+box(-24,3,48,14,teal)+t(-14,-6,'A',paper,11)+t(-14,14,'B',paper,11),
    gap:b(-24,-8,48,16,mist,1)+b(14.4,-8,9.6,16,orange,1),
    teaHot:prop.tea+draw('M-7-13Q-11-17-7-22M6-13Q1-17 6-22',coral),
    earlier:grid(31,0,24,8,11),extra:grid(31,24,31,8,11,orange),later:grid(31,0,31,8,11),
    allRoads:grid(12,0,12,4,16),local:grid(12,0,4,4,16,orange),elsewhere:grid(12,4,12,4,16),
    about:at(0,0,deer,.8)+t(-31,5,'≈',ink,18),deerBand:lineTime(teal,1,3)+t(-19,-11,'70',ink,12)+t(19,-11,'90',ink,12),
    now20:grid(5,0,2,5,15),save30:grid(5,2,5,5,15,orange),ray:lineTime(gold,0,4)+t(-38,-12,'A',paper,13)+t(38,-12,'B',paper,13),
    destination:lineTime(gold,0,4)+d(38,-3,8,orange)+t(38,-14,'B',paper,13),
    fourYears:r(4,j=>at(j*22-33,0,prop.clock,.47)),
    rate:at(0,-9,prop.money,.72)+at(-15,14,prop.left,.57)+at(15,14,prop.right,.57)
  });
  const unit=(id,title,headline,raw,reason,pics,reading,focusStart)=>{
    const table=split(raw),labels=table.map(a=>a[0]),parts=reading.split('|');
    const controls=[R('读图',1,3,1),C('核对项目',labels,focusStart),C('听读',['选中一句','整段报道'])];
    add(id,title,'选一个要核对的项目。拖黄点读图，听英文判断哪幅图能作答。点题头可切换单句与整段。图中物件和距离为示意。',controls,
      (slot,goal,all,show)=>{
        const j=slot-1,ok=j===goal,panels=frames(pics);
        const out=tap(2,1-all,titleBar(headline))+r(3,k=>{
          const x=62+k*118,active=k===j,correct=show&&k===goal;
          return tap(0,1+k,frame(x,73,panels[k],active,.96)+
            b(x-54,116,108,24,correct?jade:show&&active?coral:active?ink:paper,6)+
            caption(txt(x,133,table[k][1],103,correct||active?paper:ink,14)));
        })+threeSlots(j,155)+tap(1,(goal+1)%3,b(80,172,200,26,'#fff0c8',8,ochre)+
          txt(180,190,'查 '+labels[goal]+'  ›',185,ink,15)+txt(40,190,all?'整段':'单句',64,jade,13)+txt(320,190,'图 '+slot,60,jade,13));
        const hint='图 '+slot+' 给出 '+table[j][1]+'。要查“'+labels[goal]+'”，该读哪个对象或单位？';
        const proof=(ok?'这项对应图 '+slot+'。':'当前图说明“'+labels[j]+'”。应看图 '+(goal+1)+'。')+
          ' '+parts[goal]+' '+reason;
        return [out,all?parts.join(' '):parts[j],hint,proof];
      },'核对对象与单位');
  };
  unit('english.pep-eight-lower-distinct-geographic-units',"核查英文地理竞答中的数量、单位和参照面","A peak 2 km above a lake at 500 m","lake level=500 m|above the lake=2 km|above sea level=2,500 m","湖面海拔 500 米。山顶高出湖面 2 千米，两段先统一单位再相加。","lakeHeight peakHeight altitude","The lake is five hundred metres above sea level.|The peak is two kilometres above the lake.|The peak is two thousand five hundred metres above sea level.",2);
  unit('english.height-weight-labels',"给英文身高体重表匹配单位","At the school check-up","height=142 cm|weight=35 kg|age=11 years","厘米记身高，千克记体重，years 记年龄。","height scale cake","The child is one hundred and forty-two centimetres tall.|The child weighs thirty-five kilograms.|The child is eleven years old.",1);
  unit('english.jieli4-review2-match-each-game-question-to-the-kind-of-answer-it-needs',"看游戏问句决定先查价格、地点还是物主","A lost red bag","How much?=$8|Where?=by the door|Whose?=Ella’s","How much 问价，Whose 问归属。","redBag+money room:door+redBag girl+redBag","It costs eight dollars.|It is by the door.|It’s Ella’s.",2);
  unit('english.age-question-versus-count-question',"在年龄和物品数量之间选对英语问法","Ben has three pens. He is eight.","How old?=eight|How many pens?=three|Who?=Ben","How old 问年龄，How many 后保留可数对象。","boy+cake desk:pen*3 room:boy","Ben is eight years old.|He has three pens.|His name is Ben.",1);
  unit('english.beijing-three-upper-keep-the-age-of-one-duck-apart-from-the-flock-count',"在英语农场卡上分清天数和只数","Six ducks. This duck is three days old.","How old?=three days old|How many?=six|What birds?=ducks","days old 说明这只鸭子出生了几天，six ducks 才是鸭群的数量。","day:duck+@3_days day:duck*6 lake:duck","This duck is three days old.|There are six ducks.|They are ducks.",2);
  unit('english.pep-three-lower-distinct-digit-count',"分清英文生活故事中号码的位数和人数变化","Room 604 • two came, one left","room number=604|digits=three|change in group=one more","房间号码有三位。两人来一人走，人数净增一。","room:@604 digits friends+minus+child","The room number is six oh four.|It has three digits.|Two came and one left, so there is one more person.",1);
  unit('english.pep-three-lower-distinct-market-offer',"读英文议价对话时识别最后接受的合购价格","$8 each. Two for $12? $14. Deal!","one item=$8|buyer suggests=$12|final for both=$14","Deal 紧跟 14，两件的成交价是 14 美元。","offer8 offer12 offer14","Eight dollars each.|Two for twelve dollars?|Fourteen for both. Deal!",2);
  unit('english.pep-three-lower-distinct-survey',"在英文小调查里按问题记录同伴的姓名与年龄","I’m Tim. I’m ten. This is Class 4.","Your name?=Tim|How old?=ten|Which class?=Class 4","ten 是年龄，4 是班号。","room:boy cake+@10 school+@4","I’m Tim.|I’m ten.|This is Class Four.",1);
  unit('english.pep-three-upper-birthday-details',"分清英语生日请柬里的年龄和聚会时间","I turn nine! Join me at 3 on May 2.","age=nine|date=May 2|time=3 o’clock","turn nine 表示满九岁。on 接日期，at 接时刻。","cake+@9 @May_2 #3","I turn nine.|Join me on May second.|The party starts at three o’clock.",2);
  unit('english.pep-three-upper-question-type',"在英语做客连环图里分清颜色、数量和行动题","Our guests open two green boxes.","What colour?=green|How many?=two|What do they do?=open boxes","动作要读动词 open，不能只看名词和数字。","fresh greenBox*2 opened","They are green.|There are two boxes.|The guests open the boxes.",1);
  unit('english.beijing-four-lower-keep-jump-count-apart-from-the-event-length',"从英语跳绳赛况中区分用时和完成次数","60 jumps in 30 seconds","time=30 seconds|jumps=60|per second=2 jumps","in 说明这 60 次跳跃花了多少时间。","half sixty jump*2","It took thirty seconds.|There were sixty jumps.|That’s two jumps per second on average.",2);
  unit('english.beijing-five-lower-match-shoe-size-price-and-buying-reason',"听读英语买鞋对话时分栏记录尺码、价钱和购买理由","Soft shoes • size 35 • $25","size=35|price=$25|why buy?=soft","soft 回答购买理由。没有货币符号的 35 在 size 后。","shoes+@35 shoes+money shoes+heart","The size is thirty-five.|The shoes cost twenty-five dollars.|I like the shoes because they are soft.",1);
  unit('english.beijing-five-upper-count-bags-separately-from-kinds',"区分英文社区记录里学到的分类数和收集的袋数","We sorted 6 bags. I learnt about 4 types.","bags collected=six|categories=four|action=sorted","six bags 是全组的收集数量，four types 是我学到的分类数。","bag*6 box*4 bag+right+box","We collected six bags.|I learnt about four types.|We sorted the bags.",2);
  unit('english.jieli5b-direct-any-in-an-open-stock-question',"用 any 查是否有任意一些物品，保留问句的不定数量","Have we got any oranges?","要问有无物品=any oranges|指定两个=two oranges|想问具体数目=How many?","any 在这里没有给出确数，回答 Yes, we have. 即可回应有无。","orange+ask orange*2 orange+@123?","Have we got any oranges?|Have we got two oranges?|How many oranges have we got?",1);
  unit('english.jieli6a-calculate-lateness-from-a-timetable-and-an-arrival',"用英语到校记录区分出发时间与迟到时长","Left at 7:30. Due at 8. In at 8:05.","departure=7:30|arrival=8:05|late by=5 minutes","迟到时长从规定到校时间算起。","room:#7.30 day:#8.05 five","I left at seven thirty.|I arrived at eight oh five.|I was five minutes late.",2);
  unit('english.money-choose-save-spend-cost-pay-roles',"按付款、价格、花费和留存用英语选词","I had $10 and paid $7 for a pen.","The pen cost …=$7|I started with …=$10|I saved the …=$3 left","paid 的主语是人，cost 的主语是物。十元减七元还剩三元。","seven ten three","The pen cost seven dollars.|I started with ten dollars.|I saved the three dollars left.",1);
  unit('english.pep-six-upper-original-length-height',"区分地标资料里的长和高","A tower on a bridge","bridge length=610 m long|tower height=42 m high|road width=9 m wide","long 沿桥面，high 竖直，wide 横向。","sea:length day:towerHeight cool:width","The bridge is six hundred and ten metres long.|The tower is forty-two metres high.|The road is nine metres wide.",2);
  unit('english.read-currency-labels-with-unit-and-country',"在英语货币图签中区分国家、单位和票面数字","Banknote • 20 Canadian dollars","country=Canada|currency=CAD|number=20","加拿大元的标记是 CAD。20 是面额数值。","@Canada+map @CAD banknote","The country is Canada.|The currency code is C A D.|The number on the banknote is twenty.",1);
  unit('english.read-the-label-before-a-food-display-number',"按英文展签判断食品旁数字的含义","Bread • 250 g • $4 • best before 7 May","price=$4|net weight=250 g|date=7 May","g 表示克，日期与重量分开。","bread+money bread+scale bread+@7_May","The bread costs four dollars.|It weighs two hundred and fifty grams.|It’s best before the seventh of May.",2);
  unit('english.separate-destination-transport-duration-and-activity-in-an-english-holiday-plan',"在英语假期计划中区分目的地、出行方式、日期、停留时长和活动","Train to York, May 3 • hike for 2 days","destination=York|by train on …=May 3|hiking for …=two days","to 后接目的地，for 后的数词给出持续时间。","town,-18,4,.74+@York train+@May_3 day:child+@2_days","We are going to York.|We’ll take the train on May third.|We’ll hike for two days.",1);
  unit('english.she54-six-upper-distinct-diet-survey-response',"分清英语饮食问卷中种类数、饮用量和进餐频率","Three kinds of tea • two cups each morning","kinds=three|cups per day=two|frequency=every morning","此处 three kinds of tea 是三种茶，cups 对应每天的杯数。","jar*3 tea*2 day:tea","We have three kinds of tea.|I drink two cups a day.|I drink tea every morning.",2);
  unit('english.fltrp-seven-lower-reading-data-comparisons',"在同一组长度记录中切换两者比较和组内排名","Ropes • A 2 m, B 5 m, C 4 m","longer than A only=C|the longest=B|the shortest=A","只比 A 长的是 C。B 比另外两根都长，用最高级。","ropeC ropeB ropeA","C is longer than A, but shorter than B.|B is the longest.|A is the shortest.",1);
  unit('english.fltrp-seven-upper-distinct-animal-quiz',"用英文动物问句区分数量、名称和比较特征","Two seals. Pip is heavier than Ted.","How many?=two|Who is heavier?=Pip|What animals?=seals","heavier than 的左侧是更重的那只。","sea:seaSeal*2 sea:seaSeal+@Pip sea:seaSeal","There are two.|Pip is heavier than Ted.|They’re seals.",2);
  unit('english.pep-seven-upper-distinct-count-place',"用英语数词区分参赛总人数和名次","I came third among thirty runners.","place=third|runners=thirty|ahead of me=two","third 表示第三名，前面有两个人。","third thirty ahead","I came third.|There were thirty runners.|Two were ahead of me.",1);
  unit('english.sflep-seven-upper-apply-quantity-limits-to-interview-bingo',"听英语采访回答时核对宾果格里的数量界限","Bingo • more than two, fewer than four","too few=two|fits both=three|too many=four","more than 和 fewer than 都排除端点。","coin*2 coin*3 coin*4","Two is too few.|Three is more than two and fewer than four.|Four is too many.",2);
  unit('english.where-is-where-are-check-object-number-and-position',"按物品数量提出位置问句并核对所指","A key on a desk, two pens in a bag","Where is it?=on a desk|Where are they?=in a bag|What is missing?=no information","it 指一把钥匙，they 指两支笔。没有说什么丢了。","desk:desk,0,14,1+key,0,-9,.73 desk:pen*2+bag paper+ask","The key is on a desk.|The two pens are in a bag.|We don’t know what is missing.",1);
  unit('english.yilin-seven-lower-distinct-animal-fact',"核对英文动物趣闻中的对象与数量限定","Most owls, but only two bats, flew.","owls that flew=most|bats that flew=two|total bats=unknown","only two 修饰飞起来的蝙蝠，总数没有给出。","dusk:owl+up dusk:bat*2 dusk:bat+ask","Most owls flew.|Only two bats flew.|The total number of bats is unknown.",2);
  unit('english.yilin-seven-lower-distinct-landmark-facts',"读英语景点卡时区分数字所表示的年代、距离和数量","Fort • built 1820 • 3 km away • 4 gates","year=1820|distance=3 km|number of gates=four","建造年份、距离、门数各有自己的参照对象。","day:castle+@1820 road:castle+@3_km day:gate*4","The fort was built in eighteen twenty.|It’s three kilometres away.|The fort has four gates.",1);
  unit('english.yilin-seven-upper-distinct-currency-sign',"根据英语价签的货币标记核对礼品报价","Gift shop • pen £4, cup $4, fan ¥4","pounds=pen|dollars=cup|yuan=fan","这家示例商店把 ¥ 标为人民币。三个 4 不能当成同一种货币。","pen+@£4 cup+@$4 fan+@¥4","The pen costs four pounds.|The cup costs four dollars.|The fan costs four yuan.",2);
  unit('english.fltrp-eight-lower-distinct-animal-scope',"读英语动物保护提示时保留统计对象和年份","In 2022 we counted 32 nests on West Hill.","when=2022|what=32 nests|where=West Hill","数的是鸟巢，不能直接改成鸟的数量。","park:@2022 tree+nest+@32 park:mountain","We counted in twenty twenty-two.|We counted thirty-two nests.|It was on West Hill.",1);
  unit('english.fltrp-eight-upper-distinct-revision-data',"用英文发明改进记录核对不同版本的重量和费用","A: 4 kg, $20. B: 3 kg, $25.","lighter=B|cheaper=A|extra cost of B=$5","新版轻一千克，价格增加五美元。","mass cost gap","B is one kilogram lighter than A.|A costs less than B.|B costs five dollars more than A.",2);
  unit('english.fltrp-eight-upper-distinct-time-price',"辨认英语出行抱怨中夸张的时长与价格表达","A 20-min ride felt endless. Cost a fortune!","actual time=20 minutes|time felt=endless|exact fare=not given","a fortune 强调费用高，没有给出票价。","time20 road:tired+loop money+ask","The ride took twenty minutes.|It felt endless.|It cost a fortune, but the exact fare isn’t given.",1);
  unit('english.fltrp-wusi-eight-upper-distinct-review-product',"区分英语商品评价中的便利性、价格与使用效果","Easy to pack. Only $9. Keeps tea hot.","convenience=easy to pack|price=$9|performance=keeps tea hot","Keeps tea hot 才是在说保温效果。","bag+jar jar+money teaHot","It’s easy to pack.|It costs only nine dollars.|It keeps tea hot.",2);
  unit('english.keep-times-and-outcomes-in-the-correct-branch-of-a-digital-experience-map',"把时间、费用或结果放回对应的数字经历","Bike: 20 min for $2. Food: 3 boxes.","bike time=20 minutes|bike cost=$2|food delivery=3 boxes","分钟和费用都属于共享单车这次经历，三盒是另一件事的送餐结果。","road:bike+time20 bike+money room:box*3","I rode a shared bike for twenty minutes.|The ride cost two dollars.|The food delivery came in three boxes.",1);
  unit('english.kepu8-money-read-shared-dollar-sign-with-explicit-currency-unit',"同一钱币符号出现时，用英文币种标记核对金额能否直接相加","US$3 + US$4 • CA$5","same unit total=US$7|separate amount=CA$5|one total needs=exchange rate","同币种可以先加，美元和加元相加还需要换算。","@US$3+plus+@US$4 @CA$5 rate","Three plus four makes seven US dollars.|The five Canadian dollars are separate.|We need an exchange rate to combine them.",2);
  unit('english.ljpep-eight-upper-distinct-measurement-label',"读英语自然地理表时核对数值、单位和测量方向","Profile • top +800 m, floor −40 m","above sea level=800 m|below sea level=40 m|vertical range=840 m","正负号对应海平面的两侧，落差为 800 加 40 米。","above below total","The top is eight hundred metres above sea level.|The floor is forty metres below sea level.|The vertical range is eight hundred and forty metres.",1);
  unit('english.ljpep-eight-upper-distinct-size-growth',"在英语区域导图中区分当前面积与一段时期的面积变化","A park grew by 7 km² to 31 km².","before=24 km²|growth=7 km²|now=31 km²","by 接增量，to 接增加后的面积。","earlier extra later","At first it covered twenty-four square kilometres.|It grew by seven square kilometres.|Now it covers thirty-one square kilometres.",2);
  unit('english.pep-eight-lower-distinct-volunteer-duration',"在英文志愿访谈表中区分组织名称、起始时间和服务时长","At Green Club since 2021, 3 h a week","group=Green Club|start=2021|weekly service=3 hours","since 标出起点，每周三小时表示投入时长。","park:friends+leaf day:@2021 room:clock+@3_h","I volunteer with Green Club.|I started in twenty twenty-one.|I work three hours a week.",1);
  unit('english.read-an-english-year-and-keep-it-distinct-from-a-count',"读英语年份并区分时间与数量","In 2018 we planted 218 trees.","year=twenty eighteen|trees=218|action=planted","年份可按两组读，218 是树的棵数。","day:@2018 day:tree+@218 day:plant","We planted them in twenty eighteen.|We planted two hundred and eighteen trees.|We planted the trees.",2);
  unit('english.sflep-eight-upper-capture-news-numbers-with-their-units',"听英语新闻时把数字连同单位和约数标记记入对应栏目","About 80 families walked 5 km in 2 hours.","who=about 80 families|distance=5 km|time=2 hours","保留 about。这是家庭数的约数。","day:family+@≈80 road:child+@5_km clock+@2_h","About eighty families joined us.|They walked five kilometres.|It took two hours.",1);
  unit('english.she-eight-lower-distinct-report-scale',"读英语灾情报道时把地区总数和具体地点的结果分开","Of 12 roads closed, 4 were in Elm Town.","all closed roads=12|in Elm Town=4|elsewhere=8","of 表示包含关系，小镇四条已经算在十二条内。","allRoads local elsewhere","Twelve roads were closed.|Four of them were in Elm Town.|The other eight were elsewhere.",2);
  unit('english.yilin-eight-lower-practice-charity-data',"在英文机构简介里分清成立年份和志愿者人数","Set up in 1998, now with 200 volunteers","founded=1998|volunteers=200|present marker=now","set up 对应成立年份，now 限定当前人数。","day:hall+@1998 day:friends+@200 room:clock","We started in nineteen ninety-eight.|We have two hundred volunteers.|That is how many we have now.",1);
  unit('english.yilin-eight-upper-distinct-protection-status',"在英文动物资料卡里区分野外状态、历史记录和数量","Story: last seen wild in 1980. Six in care.","last wild record=1980|in care=six|wild count now=unknown","没有近期野外数据，不能把照护中的六只当作野外数量。","forest:@1980 cool:deer*6 forest:deer+ask","The last wild sighting was in nineteen eighty.|Six are in care now.|The current wild count is unknown.",2);
  unit('english.fltrp-nine-upper-distinct-fact-duration',"从英语榜样人物卡分清职业年限、年龄和累计服务量","Guide aged 52 • 18 years • 300 visits","age=52|career=18 years|total visits=300","年龄、从业年数和累计次数量纲不同。","teacher+cake teacher+@18_yr flag+@300","The guide is fifty-two years old.|She has worked for eighteen years.|She has led three hundred visits in all.",1);
  unit('english.fltrp-nine-upper-distinct-species-count',"核对英文野生动物数量资料中的年份、近似值和区间","2020: about 60. 2024: 70–90 deer.","2020=about 60|2024=70 to 90|exact 2024 count=not stated","区间保留上下限，不能用中点替换调查结果。","day:about deerBand forest:deer+ask","In twenty twenty, about sixty deer were counted.|In twenty twenty-four, the count was between seventy and ninety.|The exact count is not stated.",2);
  unit('english.fltrp-wusi-nine-distinct-free-performance',"读英文旅游短文时分别核对演出的地点、费用和预约要求","Show at Park Hall • $6 • book ahead","venue=Park Hall|admission=$6|reservation=required","book ahead 是提前预约的要求。","park:hall stage:ticket+money note+ok","The show is at Park Hall.|Admission is six dollars.|You must book ahead.",1);
  unit('english.lujiao-pep-wusi-nine-whole-distinct-bargain',"在英文商店对话中区分报价、还价和成交价格","It’s £9. Would you take £6? £7? OK!","asking price=£9|first counteroffer=£6|sale price=£7","最后一次被接受的金额才是成交价。","ask9 ask6 ask7","It’s nine pounds.|Would you take six pounds?|Seven pounds? OK!",2);
  unit('english.lujiao-pep-wusi-nine-whole-distinct-bells',"在英文乐器说明中区分尺寸、发声与历史意义","40 cm flute • high sound • first local find","size=40 cm|pitch=high|historical value=first local find","厘米描述尺寸，high 在 sound 前说明音高。","desk:flute+ruler flute+up desk:flute+medal","The flute is forty centimetres long.|It makes a high sound.|It was the first local find of its kind.",1);
  unit('english.lujiao-pep-wusi-nine-whole-distinct-bridge',"区分英文跨海桥介绍中的建造数据与交通效益","A 9 km sea bridge cut travel from 50 to 20 min.","length=9 km|time now=20 min|time saved=30 min","from 和 to 给出通车前后的用时，相减得到节省的时间。","sea:length now20 save30","The bridge is nine kilometres long.|The trip now takes twenty minutes.|The bridge saves thirty minutes.",2);
  unit('english.read-light-years-as-distance-and-keep-each-distance-anchored',"用英语读光年时分清距离、耗时和起止点","Light from star A reaches B in four years.","from A to B=4 light-years|travel time=4 years|destination=B","光年是距离单位，四年是这束光在真空中传播所用的时间。","night:ray fourYears night:destination","From star A to B is a distance of four light-years.|Light takes four years to get there.|Its destination is B.",1);
  unit('english.sh9-food-classify-a-restaurant-review-note-as-food-service-cost-or-rating',"按英文点评表给食物、服务、价格和星级证据归栏","Fresh soup • slow service • $8 • 3 stars","food=fresh|service=slow|bill and rating=$8 / 3 stars","fresh 评价汤，slow 评价服务。星级是综合评价。","desk:soup+leaf room:teacher+clock star*3","The soup was fresh.|Service was slow.|The bill was eight dollars. I gave three stars.",2);
  return {labs,art:{prop,back,sketch,frames,frame,txt,caption,titleBar,tab,lines,shape,draw,box,round,pill,note,face,cloud,person,kid,group,clock,book,tree,dimension,grid,dial}};
})();
