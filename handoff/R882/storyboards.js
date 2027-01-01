// English storyboards. Reuse the three teaching sentences and the evidence
// in R866, leaving the independent graded questions untouched.
const storyboard882Labs=(()=>{
  const {labs,lab,choose:C,range:R,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,ivory,paper,
    rect:b,dot:d,line:l,path:p,txt:t,place:at,repeat:r,tap,grip,tree,person,card}=projectLabKit('english880 storyboard882');
  const plum='#744a70',berry='#a63551',grass='#718f3f',water='#55aecc',ocean='#22556c',clay='#a34826',sand='#eac590',ice='#ecf4f6',chalk='#fcf8e8';
  const orders=[[0,1,2],[1,0,2],[1,2,0],[2,1,0],[2,0,1],[0,2,1]];
  const stroke=(a,c=ink,w=2)=>p(a,'none',c,w);
  const box=(x,y,w,h,c)=>b(x,y,w,h,c,3);
  const shape=(q,x=0,y=0,z=1,a=0)=>at(x,y,q,z,a);
  const globe=(x,y,size=1)=>at(x,y,d(0,0,22,water)+p('M-19 -10L-9 -19L4 -14L1 -6L-4 3L-15 0ZM0 3L8 -5L20 0L13 12L0 16Z',grass)+stroke('M-21 0H21M-3 -20Q10 0 -3 20M-3 -20Q-17 0 -3 20',paper,1.2),size);
  const cream=(s=ivory)=>b(0,0,100,87,s,5);
  const note=(x,y,v,c=ink,size=12)=>t(x,y,v,c,size);
  const moon=d(80,18,10,gold)+d(85,15,9,ocean)+r(5,i=>d(8+i*13,11+i%3*7,1.4,ivory));
  const sun=(x=79,y=18,a=1)=>at(x,y,r(8,i=>at(0,0,l(0,10,0,13,gold,2),1,i*45))+d(0,0,8,gold),a);
  const cloud=(x,y,c=paper)=>at(x,y,d(0,-3,8,c)+b(-15,-4,32,10,c,5));
  const hills=(cold=false)=>p('M0 58Q28 18 55 55Q70 30 100 49V87H0Z',cold?'#b1c8e8':'#aac97c');
  const ground=(c=grass)=>b(0,63,100,24,c,4);
  const lawn=(cold=false)=>cream(sky)+sun()+hills(cold)+ground(cold?paper:grass);
  const street=()=>cream(sky)+hills()+ground(ocean)+r(5,i=>l(3+i*20,77,11+i*20,77,paper,2));
  const page=(x,y,w,h,c=paper)=>b(x,y,w,h,c,4,ocean,1.5);
  const badge=(x,y,w,s,fill=paper,c=ink)=>box(x-w/2,y-10,w,20,fill)+note(x,y+4,s,c);
  const building=(x,y,c=clay,scale=1)=>at(x,y,b(-21,-32,42,32,ivory,1)+p('M-27 -32L0 -50L27 -32Z',c)+box(-5,-16,10,16,c)+r(2,i=>box(-17+i*26,-23,8,11,water)),scale);
  const books=(x,y,w=1)=>at(x,y,
    r(3,i=>b(-23+2*i,-8-11*i,44-i*3,10,[jade,orange,plum][i],2)+b(-18+2*i,-6-11*i,40-i*3,6,paper,1)),w);
  const lines=(x,y,n,w=33)=>r(n,i=>l(x,y+8*i,x+w-(i%3)*6,y+8*i,teal,2));
  const check=(x,y,z=1)=>at(x,y,d(0,0,11,jade)+stroke('M-6 0L-2 5L6 -5',paper,3),z);
  const heart=(x,y,c=berry,z=1)=>at(x,y,p('M0 12Q-23 -4 -11 -11Q-5 -14 0 -7Q13 -18 15 -6Q17 0 0 12',c),z);
  const head=(x,y,c=jade,z=1,mood=1)=>at(x,y,p('M-18 23Q-17 4 0 5T18 23Z',c)+d(0,-4,15,'#f3c399')+
    p('M-15 -3Q-20 -18 -6 -19T15 -7L-8 -12Z',ink)+d(-6,-4,1.4,ink)+d(6,-4,1.4,ink)+
    stroke('M-4 2Q0 '+(2+5*mood)+' 4 2',ink,1.4),z);
  const figure=(x,y,c=jade,z=1,walk=false)=>at(x,y,l(-4,-17,walk?-11:-5,0,ink,4)+l(4,-16,walk?12:5,0,ink,4)+
    l(-6,-25,-12,walk?-38:-15,c,4)+l(6,-25,14,-17,c,4)+box(-8,-29,16,17,c)+head(0,-35,c,.61),z);
  const dial=(h,m=0)=>cream()+d(50,43,32,paper,ocean,3)+r(12,i=>at(50,43,l(0,-27,0,-24,ink,2),1,30*i))+
    at(50,43,l(0,0,0,-18,ink,4),1,(h+m/60)*30)+at(50,43,l(0,0,0,-23,berry,2),1,m*6)+d(50,43,3,jade);
  const plan=(label='',hilite=3)=>cream(mint)+page(13,12,74,64)+box(13,12,74,16,teal)+r(7,i=>l(20+10*i,8,20+10*i,17,ocean,3))+
    (label?note(50,56,label,jade,16):r(14,i=>box(19+i%7*9,37+Math.floor(i/7)*17,7,10,i===hilite?berry:sky)));
  const screen=(art,c=ice)=>cream(c)+page(10,9,80,57)+box(11,11,78,8,teal)+box(43,66,14,6,ocean)+box(29,72,42,5,ocean)+art;
  const gate=(s='')=>lawn()+r(2,i=>box(10+70*i,24,10,53,sand))+box(6,15,88,14,clay)+(s?note(50,26,s,paper,11):'');
  const train=(num='',rail=false)=>street()+box(6,27,88,37,rail?teal:gold)+r(4,i=>box(12+20*i,32,15,14,sky))+
    r(2,i=>d(22+i*56,65,8,ink)+d(22+i*56,65,3,paper))+(rail?l(0,73,100,73,sky,2):note(50,60,num||'BUS',ink,11));
  const leaf=(x,y,c=grass,z=1,angle=0)=>at(x,y,
    p('M0 14Q-21 -3 0 -19Q19 -4 0 14',c)+l(0,18,0,-13,paper,1.2)+stroke('M-5 -6L0 0L6 -5',paper,1),z,angle);
  const bird=(x,y,c=ocean,z=1)=>at(x,y,p('M-17 -6Q5 8 8 -4Q12 9 -4 9Q-13 6 -17 -6Z',c)+d(7,-4,6,c)+d(8,-5,1.6,paper)+p('M12 -5L18 -2L12 -1Z',orange)+p('M2 4Q-10 5 -12 -12Q3 -8 2 4',teal),z);
  const lake=()=>cream(sky)+sun()+hills()+ground(water)+r(4,i=>l(8+i*22,70+i%2*8,19+i*22,70+i%2*8,paper,2));
  const ball=(x,y)=>d(x,y,12,ivory,ink,1)+p('M'+x+' '+(y-6)+'l6 5 -3 7h-6l-3 -7z',ink);
  const cycle=(x=50,y=55)=>at(x,y,d(-19,0,12,'none',ink,3)+d(19,0,12,'none',ink,3)+stroke('M-19 0L-7 -16H11L0 0H-19M0 0L-11 -24 M19 0L9 -26H18M-17 -24H-8',berry,3));
  const speech=(x,y,c=teal)=>at(x,y,b(-18,-10,36,20,c,6)+p('M-9 7V16L-1 7Z',c)+r(3,i=>d(-7+7*i,0,2,paper)));
  const walk=(c=teal)=>street()+figure(50,72,c,1.26,true);
  const mark=(x,y,z=1)=>at(x,y,p('M0 10Q-10 -2 -10 -7A10 10 0 1 1 10 -7Q10 -1 0 10Z',berry)+d(0,-7,4,paper),z);
  const sheet=(word='',symbol='')=>cream(sky)+page(17,7,66,73)+box(25,14,30,6,jade)+lines(26,29,word?2:4,46)+
    (word?note(50,61,word,blue,14):'')+symbol;
  const praise=()=>cream(mint)+head(50,43,teal,1.6)+heart(83,21);
  const paint=(final=true)=>cream(chalk)+page(16,10,69,61)+
    p('M21 64L43 28L56 49L62 40L80 64Z',final?grass:paper,jade,1.5)+d(68,24,6,final?gold:teal)+
    at(67,60,box(-3,-25,7,47,orange)+p('M-3 20L0 29L4 20Z',ink),1,44);
  const board=()=>cream(mint)+page(17,11,66,66)+r(36,i=>box(20+(i%6)*10,14+Math.floor(i/6)*10,10,10,(i+Math.floor(i/6))%2?ocean:ivory));
  const cup=()=>cream()+p('M34 15H66Q66 46 50 47Q34 45 34 15Z',gold,ochre,1.5)+
    stroke('M33 19H20Q20 43 39 39M67 19H80Q80 43 61 39',ochre,3)+l(50,48,50,61,ochre,5)+box(30,61,40,10,jade)+note(50,35,1,clay,17);
  const openBook=()=>cream(sky)+head(50,31,teal,1.25)+p('M50 50L12 43V72L50 79L88 72V43Z',jade)+l(50,50,50,79,paper);
  const tell=()=>cream(mint)+head(25,57,teal)+head(76,57,orange)+speech(44,18);
  const smiles=()=>cream(sky)+r(3,i=>head(19+i*31,46+(i%2)*14,[teal,plum,orange][i],.84));
  const envelopes=(open=false)=>cream(mint)+page(9,19,82,50,ivory)+stroke('M10 20L50 50L90 20M10 68L39 43M90 68L61 43',ochre)+
    (open?check(76,58):heart(50,47,berry,.75));
  const roadMap=()=>cream(mint)+stroke('M16 0L29 87M75 0L89 87M0 33L99 19M0 70L100 45',paper,7)+
    stroke('M25 74L21 32L78 22L86 58',teal,4)+mark(80,37);
  const lecture=()=>cream(ice)+head(50,32,plum,1.3)+box(22,53,56,27,teal)+l(66,57,69,38,ink,2)+d(67,38,4,ink)+speech(19,20,blue);
  const night=()=>cream(ocean)+moon+box(11,57,78,10,sand)+box(12,65,8,14,ochre)+box(81,65,8,14,ochre)+d(32,50,7,ivory)+box(40,44,44,14,teal);
  const five=(x=12,y=29,c=gold)=>r(5,i=>box(x+16*i,y,12,22,i%2?c:paper)+l(x+3+16*i,y+6,x+9+16*i,y+6,teal,1));
  const microphone=()=>cream(sky)+b(39,9,22,38,ocean,9)+stroke('M32 30V36A18 18 0 0 0 68 36V30M50 55V69M36 70H64',teal,4)+r(5,i=>l(43,16+5*i,57,16+5*i,paper,1.4));
  const notice=(sign='!')=>cream()+p('M50 10L88 75H12Z',gold,clay,2)+note(50,62,sign,clay,31);
  const stop=(label='')=>street()+l(65,22,65,72,ink,4)+badge(65,20,54,label||'BUS')+figure(36,69,blue);
  const stage=(n,k)=>{
    switch(n){
    case 0:return [plan(),openBook(),badgeTimer('10 min')][k];
    case 1:return lawn(true)+(k===0?figure(30,71,jade,1,true)+figure(58,71,orange,1,true):k===1?
      d(51,61,18,paper,blue)+d(51,34,12,paper,blue)+box(37,40,28,5,berry)+d(47,31,1.6,ink)+d(55,31,1.6,ink)+p('M51 34H63L51 37Z',orange):
      head(45,46,berry,1.4)+heart(76,48));
    case 2:return lawn()+box(25,31,34,43,clay)+p('M19 33L42 12L65 33Z',ocean)+box(36,50,11,24,sand)+
      [mark(68,51),figure(69,73,blue)+l(82,23,82,71,ink,2)+p('M82 23H95L82 35Z',berry),head(72,65,teal,.91)+heart(68,33)][k];
    case 3:return [cream(ocean)+globe(46,54,1.2)+at(63,18,box(-28,-5,56,10,blue)+box(-8,-8,16,16,paper),1,15)+l(63,26,44,39,gold,2,'2 3'),
      roadMap(),lawn()+r(4,i=>l(7+i*25,83,32+i*10,49,gold,4))+box(33,42,35,15,jade)+r(2,i=>d(38+i*24,60,8,ink))+mark(47,28)][k];
    case 4:return [cream(chalk)+d(46,46,32,paper,water,3)+d(36,47,15,berry)+d(60,54,12,orange)+leaf(40,26,grass,.5,52),dial(9),walk()][k];
    case 5:return [paint(),board()+d(45,39,5,orange)+d(25,29,5,jade),street()+figure(27,70,blue,1,true)+figure(67,72,jade,1,true)][k];
    case 6:return [paint(false),plan('Sun'),paint()+check(23,64)][k];
    case 7:return [walk(),train(),train('',true)][k];
    case 8:return [lawn()+building(50,47,clay,.78)+figure(28,81,teal,.85)+figure(69,81,teal,.85),
      gate()+figure(27,72,teal,.85)+figure(71,72,teal,.85)+l(17,38,23,73,clay,4)+l(83,38,77,73,clay,4),
      gate()+figure(57,62,teal,.68,true)+figure(23,79,teal,.92)][k];
    case 9:return lake()+(k===0?tree(19,63,.8)+tree(74,61,.55):k===1?sun(35,33)+r(3,i=>l(31-i*4,67+i*7,40+5*i,67+i*7,gold,2)):
      p('M5 58L39 16L55 35L68 23L96 58Z',grass));
    case 10:return [lawn()+ball(51,47),walk(orange)+l(69,32,69,70,berry,3),cup()][k];
    case 11:return [smiles()+note(54,24,'+',jade,24),cream(clay)+p('M15 0H85Q50 42 85 85H15Q50 42 15 0Z',gold)+head(50,46,plum),lecture()][k];
    case 12:return [cream()+head(50,30,jade)+badge(50,68,61,'Amy'),lawn()+building(50,70)+badge(50,16,60,"Xi’an"),board()+heart(45,46)][k];
    case 13:return [lawn()+tree(41,66,1.24)+d(28,38,5,berry)+d(53,30,5,orange),cream(sky)+sun(49,41,2.2),lawn()+figure(28,80,teal,.85)+stroke('M37 56Q66 57 62 27',ink,1.5)+p('M47 19L61 8L76 19L62 38Z',berry)][k];
    case 14:return [cream(berry)+r(2,i=>at(28+44*i,38,l(0,-38,0,23,gold,3)+b(-16,-20,32,40,clay,15,gold,2)+l(-11,19,11,19,gold,3))),
      cream(mint)+d(50,44,36,paper,teal,2)+r(3,i=>at(50,43,p('M-12 -7Q0 -26 12 -7Q0 1 -12 -7',ivory,ochre),1,120*i)),praise()][k];
    case 15:return gate()+(k?figure(34,74,jade)+box(57,62,21,10,ochre)+d(76,57,7,ochre)+l(60,70,60,77,ochre,3)+l(74,70,74,77,ochre,3)+(k===2?badge(52,29,52,'Jo?'):''):'');
    case 16:return [openBook(),night()+badge(42,34,60,'11 pm'),dial(9)+check(77,64)][k];
    case 17:return [lawn()+leaf(35,38,jade,1.4,-38)+leaf(60,46,grass,.82,32),lake(),cream(water)+cloud(28,38)+cloud(63,29)+cloud(56,63)][k];
    case 18:return lake()+(k?box(0,43,100,43,blue)+l(6,44,94,44,water,4)+l(30,44,30,81,paper,2)+l(24,81,36,81,paper,2)+badge(64,63,52,k===1?'deep':'80 m'):badge(49,34,66,'Lake A'));
    case 19:return board()+(k===0?d(50,42,19,gold)+r(4,i=>d(43+14*(i%2),36+13*Math.floor(i/2),2,ink)):
      k===1?r(3,i=>d(31+19*i,48,7,[teal,berry,gold][i],paper)):d(36,57,7,teal)+stroke('M36 56L60 31M48 31H60V43',berry,3));
    case 20:return [roadMap()+badge(54,65,43,'?'),street()+cycle(),street()+r(3,i=>at(18+32*i,55,cycle(0,0),.46))][k];
    case 21:return cream(k?sky:ocean)+l(36,64,72,64,jade,5)+l(54,61,54,33,teal,4)+p('M27 40L42 16H66L79 40Z',k?ocean:gold)+
      (k===0?d(54,44,8,gold):k===1?sun(15,16):badge(49,52,56,'Off'));
    case 22:return [lawn()+building(48,65)+figure(21,77,blue,.74,true),lawn()+p('M45 40Q53 61 17 86H75Q86 59 54 40Z',water),roadMap()+heart(45,41)][k];
    case 23:return cream(mint)+b(26,38,50,37,orange,18)+p('M24 42L25 13L41 24H59L76 12V42Z',orange)+
      r(2,i=>d(38+24*i,39,3,ink)+d(36+28*i,72,8,paper))+
      (k===1?badge(50,38,40,'Zzz',orange):k===2?heart(51,55):'');
    case 24:return [cream()+at(47,40,box(-2,-31,4,64,ochre)+box(-13,17,26,16,grass),1,29),
      cream(sky)+r(3,i=>d(32+17*i,46,22,paper,teal,2))+d(21,19,5,water),night()+badge(42,30,61,'Daily')][k];
    case 25:return [cream(ocean)+l(13,73,85,73,sand,6)+d(51,49,22,ochre)+r(2,i=>d(40+i*22,35,12,ivory)+d(40+i*22,35,6,ink))+p('M47 44H55L51 54Z',gold),
      lawn()+building(49,73,berry,1.16),cream()+b(30,32,45,29,teal,15)+d(61,31,8,teal)+d(66,44,2,ink)+stroke('M31 47Q10 43 12 61',teal,3)][k];
    case 26:return [microphone(),paint()+head(23,56,teal,.78),dial(5)+heart(68,66)][k];
    case 27:return [cream(mint)+r(6,i=>box(12+i%3*27,15+Math.floor(i/3)*31,21,21,i<3?blue:clay)),sheet('A B C',check(78,27)),praise()][k];
    case 28:return [sheet('Topic'),cream(mint)+r(2,i=>page(8+44*i,19,38,52)+lines(14+44*i,30,4,24)),sheet('A / B',check(82,35))][k];
    case 29:return [screen(badge(50,43,48,'A–Z')),screen(speech(35,39)+speech(67,49,plum)),screen(page(29,24,42,37,mint)+sun(50,41))][k];
    case 30:return [cream(mint)+books(50,63,1.3),cream()+d(50,43,26,gold,ochre,3)+note(50,50,'¥2',clay,20),plan('Fri')+check(79,61)][k];
    case 31:return [sheet('Sleep'),night()+badge(38,33,49,'Late'),dial(9)+stroke('M2 29L10 17M91 15L97 26',clay,3)][k];
    case 32:return lake()+(k!==2?bird(49,33,ocean,1.52):'')+(k!==1?fish(51,71):'');
    case 33:return [paint()+head(78,65,plum,.8),cream(mint)+page(26,9,48,69,ocean)+box(30,15,40,52,sky)+sun(52,37),screen(r(3,i=>page(13+25*i,27,23,30,ice)+bird(25+25*i,46-4*i,plum,.54)))][k];
    case 34:return [train('¥1'),roadMap()+badge(31,64,46,'2 km'),stop()][k];
    case 35:return [cream(ocean)+building(51,80)+cloud(31,17)+cloud(54,18)+r(7,i=>l(13+i*12,29,7+i*12,45,water,2)),lake()+box(3,50,94,9,ochre)+badge(50,40,58,'Closed'),figureBox()][k];
    case 36:return [plan('2200'),cream(sky)+cloud(73,60)+cloud(27,16)+box(18,33,64,22,gold)+note(50,48,'TAXI')+stroke('M9 24H29M70 24H90M18 24V36M82 24V36',ink),
      cream(sky)+cloud(28,58)+cloud(67,61)+building(51,55,jade,.84)+note(51,78,'School')][k];
    case 37:return [gate('Park'),lake()+tree(38,63,1.1),street()+cycle(45,51)][k];
    case 38:return [lawn()+leaf(43,42,clay,1.7,-31),cream()+r(4,i=>leaf(18+21*i,40,i%2?berry:orange,.76,(i-2)*19)),praise()+leaf(16,18,orange,.67)][k];
    case 39:return [lawn(true)+b(12,54,73,22,'#b2e4ee',11,water)+l(27,64,42,70,paper,3),
      paint(false)+b(25,59,52,9,water,4),lawn(true)+head(45,55,plum,1.1)+cloud(25,22)][k];
    case 40:return lawn()+(k===0?bird(37,36)+badge(70,56,26,'?'):r(2,i=>at(29+42*i,59,l(0,0,0,11,ochre,5)+box(-15,-31,30,32,sand)+p('M-19 -31L0 -47L19 -31Z',clay)+d(0,-18,8,ink)+(k===2?bird(2,-16,teal,.67):''))));
    case 41:return [lawn()+building(45,66)+badge(50,70,74,'History'),microphone(),tell()+badge(76,17,43,'1980')][k];
    case 42:return [plan(),dial(12,5)+badge(50,73,53,'Break'),openBook()+check(82,32)][k];
    case 43:return cream(sky)+ground(sand)+l(34,62,79,72,ocean,5)+l(34,62,34,21,clay,6)+sun(14,14,.8)+
      [d(76,72,9,'none',berry,2),l(34,81,81,81,ink,2)+r(6,i=>l(34+i*9,77,34+i*9,82,ink,1.3)),l(15,6,80,71,ochre,2,'4 3')][k];
    case 44:return lake()+[leaf(33,51)+badge(50,24,30,'?'),seed(38,63),seed(64,63)+stroke('M16 46H75L65 37M75 46L65 55',blue,2.5)][k];
    case 45:return [cream(sky)+r(3,i=>bird(19+32*i,22+13*i,i%2?blue:ink,.91)),penguin(),penguin()+bird(19,20,blue)][k];
    case 46:return [gate('Hotel')+figure(40,76,teal,.92,true),lawn()+r(3,i=>building(20+30*i,63+i%2*9,i%2?clay:jade,.71)),train('Back')][k];
    case 47:return [openBook()+badge(29,65,41,'A-Z'),cream(teal)+five(),plan('+1 day')+check(78,59)][k];
    case 48:return [night()+badge(36,32,40,'May'),street()+page(31,26,37,26)+lines(36,34,2,23),envelopes(true)][k];
    case 49:return [sheet('',check(66,59)),lecture()+badge(81,27,32,'×2'),microphone()+check(80,61)][k];
    case 50:return [plan('Sun')+heart(78,33),gate('West'),train('5')][k];
    case 51:return street()+[figure(24,69)+l(44,47,44,84,paper,5),
      box(41,10,23,51,ink)+r(3,i=>d(52,20+i*15,6,i===2?'#85e592':'#485967')),
      figure(50,73,orange)+stroke('M10 27L29 14M10 27L29 40M90 27L71 14M90 27L71 40',ocean)][k];
    case 52:return [cream(sky)+stroke('M20 62V31H66V43',ocean,9)+l(36,21,36,32,ocean,4)+l(25,21,47,21,ocean,5)+check(68,63),stage(21,2),cream(mint)+r(2,i=>page(8+i*44,17,38,54)+lines(14+i*44,26,3,24)+note(26+i*44,62,'¥',blue))][k];
    case 53:return [lawn()+building(46,61)+badge(54,74,53,'Farm'),train('6'),lawn()+tree(46,65,1.33)+r(3,i=>d(32+i*14,45-i%2*15,6,gold))][k];
    case 54:return [lake()+page(28,53,23,24),lake()+bird(45,54,ocean,1.5)+box(68,59,7,4,berry),walk()+page(57,50,18,18)][k];
    case 55:return [lake()+p('M15 55H76L63 65H28Z',clay)+p('M41 22V53H73Z',paper),sheet('p. 10'),tell()+heart(74,25)][k];
    case 56:return [plan('Lunch'),cupPic(),sheet('Mon',check(74,38))][k];
    case 57:return [envelopes(true),lecture(),smiles()+r(4,i=>box(8+i*23,12+7*(i%2),15,7,i%2?berry:teal))][k];
    case 58:return [gate()+figure(34,73)+figure(66,73,plum,.87),cream()+books(50,67,1.4),sheet('Miss Yu',check(80,65))][k];
    case 59:return [envelopes(),plan('3 May')+badge(50,75,80,'4 pm'),plan('1 May')+check(78,26)][k];
    case 60:return cream(sky)+p('M17 12H83V74H17Z',paper)+(k===0?stroke('M17 12L83 74',teal):bird(51,45,k===1?ice:berry,1.6));
    case 61:return [cup(),smiles()+badge(50,19,52,'×3'),badgeTimer('10 min')][k];
    case 62:return [screen(badge(50,40,60,'Ticket',gold)),gate('South'),lake()+figure(34,58,blue,.8,true)+tree(76,59,.7)][k];
    case 63:return [cream()+head(50,43,blue,1.4,-1),stage(5,2),gate()+mark(52,57)][k];
    case 64:return [lawn()+tree(36,64,1.1)+note(72,52,'+',jade,24),lawn()+l(26,67,51,70,ocean,8)+tree(29,67,1.23)+figure(49,68,teal,.68),lawn()+leaf(53,46,jade,.85)+l(53,60,53,69,clay,3)][k];
    case 65:return [train('¥2')+check(76,28),roadMap()+badge(41,46,54,'2 h'),sheet('A / B')+badge(52,34,48,'min',sky)][k];
    default:throw Error('Unknown storyboard '+n);
    }
  };
  const badgeTimer=label=>dial(12,10)+badge(50,67,64,label,mint);
  const fish=(x,y)=>at(x,y,b(-14,-7,28,14,gold,7)+p('M-11 0L-21 -8V8Z',orange)+d(8,-1,1.8,ink));
  const figureBox=()=>lawn()+figure(36,67,teal,1.2)+box(44,37,33,22,sand)+d(51,35,6,orange)+d(66,34,7,berry);
  const seed=(x,y)=>at(x,y,p('M-6 -7Q14 -5 2 3Q-6 6 -6 -7Z',ochre));
  const penguin=()=>lawn(true)+b(36,19,36,51,ink,18)+b(42,37,24,31,paper,12)+r(2,i=>d(47+14*i,31,2,paper)+l(44+17*i,71,50+17*i,71,orange,4))+p('M52 34H64L55 42Z',orange);
  const cupPic=()=>cream(mint)+p('M26 22H74L68 69H32Z',teal)+l(26,21,74,21,paper,5)+check(56,46);
  function story(index,id,title,roles,sentences,topic,why){
    const labels=roles.split('/'),lines=sentences.map(s=>s.replaceAll('~','')),words=sentences.map(s=>s.split('~')[1]);
    const offset=(index+topic.length)%6;
    const lookup=n=>orders[(n-1+offset)%6];
    const ordinal=seq=>(orders.findIndex(order=>order.join()===seq.join())+6-offset)%6+1;
    const controls=[R('读第几格',1,3,1),R('句序',1,6,ordinal(orders[index%5+1])),C('提示',['先试排','标出线索'])];
    const plan='按「'+labels.join(' → ')+'」排出 '+topic+'。点画格逐句听读，拖动下方句条或用箭头移位。';
    lab(id,title,'storyboard-882-'+id,plan,controls,'检查句子与提纲',([v,n,h],show)=>{
      const seq=lookup(n),selected=seq[v-1],count=seq.filter((q,i)=>q===i).length;
      const frames=r(3,i=>{
        const q=seq[i],x=64+116*i,active=i===v-1,c=show?q===i?jade:berry:active?blue:ocean;
        const label=h||show?labels[q]:'句子 '+(i+1);
        return tap(0,i+1,at(x,0,
          b(-55,7,110,141,active?gold:paper,8,c,active?2.5:1)+
          note(0,25,labels[i],ink,14)+at(-50,33,stage(index,q))+
          b(-47,123,94,21,c,6)+note(0,138,(show?(q===i?'✓ ':'× '):'')+label,paper,13)));
      });
      const svg=b(0,0,360,200,ice,9)+frames+l(64,175,296,175,'#b7cfd1',6)+l(64,175,64+(v-1)*116,175,teal,6)+
        r(3,i=>tap(0,i+1,d(64+i*116,175,8,paper,teal,2)))+grip(64+(v-1)*116,175,0,116);
      const tip=h?'线索 '+words[selected]+' · '+labels[selected]:'这格需要「'+labels[v-1]+'」。';
      return [svg,lines[selected]+'\n'+tip,'对齐 '+count+' / 3。'+why+' 可依次读 '+lines.join(' ')];
    });
    englishPlayback880(labs[id],controls[0]);
    const base=labs[id].run;
    labs[id].run=(root,result)=>{
      base(root,result);
      const box=root.querySelector('.storyboard882'),tools=box.querySelector('.project-tools');
      const [current,order]=tools.querySelectorAll('input');
      const frame=box.querySelector('.project-stage');
      const list=document.createElement('ol');
      list.className='story-sort';
      list.setAttribute('aria-label','英语句条，拖动或用上下移按钮调整');
      const set=(field,value)=>{
        field.value=String(value);
        field.dispatchEvent(new Event('input',{bubbles:true}));
      };
      const move=(from,to)=>{
        if(from===to||to<0||to>2)return;
        const items=lookup(+order.value).slice();
        items.splice(to,0,...items.splice(from,1));
        set(order,ordinal(items));set(current,to+1);
      };
      const rows=lines.map((line,q)=>{
        const row=document.createElement('li'),handle=document.createElement('span');
        handle.className='story-grab';handle.setAttribute('aria-hidden','true');
        handle.textContent='⠿';row.append(handle);
        const position=()=>lookup(+order.value).indexOf(q);
        function button(text,name,fn){
          const node=document.createElement('button');node.type='button';node.textContent=text;
          node.setAttribute('aria-label',name);node.onclick=fn;
          row.append(node);return node;
        }
        const select=button(line,'定位 '+line,()=>set(current,position()+1));
        select.lang='en';select.className='story-line';
        const shift=step=>{
          const to=position()+step;move(position(),to);
          queueMicrotask(()=>select.focus({preventScroll:true}));
        };
        const up=button('↑','上移 '+line,()=>shift(-1)),down=button('↓','下移 '+line,()=>shift(1));
        return {row,up,down,select,q};
      });
      const refresh=()=>{
        const seq=lookup(+order.value);
        const clue=tools.querySelectorAll('.project-choices button')[1].getAttribute('aria-pressed')==='true';
        seq.forEach((q,i)=>{
          const {row,up,down,select}=rows[q];
          if(list.children[i]!==row)list.insertBefore(row,list.children[i]||null);
          up.disabled=!i;down.disabled=i===2;
          select.setAttribute('aria-pressed',String(i===+current.value-1));
          row.classList.toggle('chosen',i===+current.value-1);
          if(!clue){select.textContent=lines[q];return;}
          const parts=sentences[q].split('~'),mark=document.createElement('mark');
          mark.textContent=parts[1];select.replaceChildren(parts[0],mark,parts[2]);
        });
      };
      tools.before(list);
      new MutationObserver(refresh).observe(frame,{childList:true});
      refresh();
      if(typeof Sortable!=='undefined')Sortable.create(list,{
        animation:matchMedia('(prefers-reduced-motion: reduce)').matches?0:140,
        handle:'.story-grab',onEnd:({oldIndex,newIndex})=>move(oldIndex,newIndex)
      });
    };
  }
  // Switch viewpoints without painting the book number twice in one slot.
  const shelf='civics.class-role-learning';
  const shelfTools=[R('整理进度',0,6,3,'本'),R('要找第',1,6,4,'号'),C('视角',['借书同学','整理同学'])];
  lab(shelf,'一架书的两份记录','duty-882-shelf','拖动归位进度。点书号选要找的书。切换借阅和整理两种视角，看服务效果与岗位练习。',
    shelfTools,'比较两份记录',([v,n,k])=>{
      const raw=[5,2,4,1,6,3],left=raw.filter(q=>q>v),tries=n<=v?1:left.indexOf(n)+1;
      const shelf=r(6,i=>{
        const x=50+52*i;
        const spine=(q,y,active)=>tap(1,q,
          b(x-15,y,30,39,[jade,blue,clay][Math.floor((q-1)/2)],3,active?gold:paper,active?4:1)+t(x,y+24,q,paper,17));
        const top=i<v?spine(i+1,36,k||i+1===n):tap(1,i+1,note(x,60,i+1,teal));
        return b(x-19,33,38,45,paper,3,'#aac5b5')+top+
          (i<left.length?spine(left[i],97,!k&&n>v&&i<tries):'');
      });
      const text=k?'已完成 '+v+' 次归位':'查找 '+n+' 号需查看 '+tries+' 本';
      return [b(0,0,360,200,ice,5)+tap(2,1-k,b(19,3,322,25,k?jade:ocean,6)+note(180,20,text,paper,14))+
        shelf+b(18,79,324,7,ochre,2)+b(18,140,324,7,ochre,2)+
        l(24,175,336,175,'#acc6c4',5)+l(24,175,24+52*v,175,teal,5)+grip(24+v*52,175,0,52),
        text+'。黄色边框标出这次观察的书。',
        k?'归位次数记录了自己识别编号、整理分类的练习，不能直接说明同学找书用了多久。':
          '已归位的书可以按号直接取，未归位的从下排左侧逐本查。服务效果可以用查找时翻看的本数衡量。'];
    });
  lab('it.r861b.026','两段折线每年增加多少人','time-882-growth',
    '拖动第二段年数，比较总量和年均增量。点图切换横轴，判断折线斜率还能不能直接比。',
    [R('后一段间隔',2,7,5,'年'),C('横轴',['按实际时间','三个时点等距'])],'换算到每年',([n,h])=>{
      const m=h?197:61+2*270/(n+2),scale=v=>141-v/16,
        points=[[61,200,0],[m,800,2],[331,1800,n+2]];
      const fig=b(0,0,360,200,ice,3)+r(4,i=>l(50,scale(i*600),344,scale(i*600),'#bed7ce',1.4)+note(24,scale(i*600)+4,i*600,ink,12))+
        tap(1,1-h,l(61,scale(200),m,scale(800),jade,3)+l(m,scale(800),331,scale(1800),blue,3)+
          points.map(([x,q,y])=>d(x,scale(q),5,orange)+note(x,scale(q)-12,q,ink,14)+note(x,156,'第'+y+'年')).join(''))+
        l(39,181,321,181,teal,5)+grip(39+(n-2)*56.4,181,0,56.4);
      return [fig,(h?'三次记录等距。':'横轴按实际年数。')+'先增加 600 人，再增加 1000 人。',
        '第一段平均每年增加 300 人，第二段平均每年增加约 '+Math.round(10000/n)/10+' 人。'+
        (h&&n!==2?'两段等宽但用时不同，不能用图上斜率直接判断。':'两段横轴时间比例一致，可以比较斜率。')];
    });
  story(0, "english.identify-a-paragraphs-purpose-when-all-paragraphs-share-one-topic", "给同一主题下的英文段落辨认定义、举例、解释和建议", "定义/举例/建议", ["A habit is ~a regular action~.", "~For example~, I read daily.", "~Try~ ten minutes a day."], "A reading habit", "定义说明含义，例子把含义具体化，最后提出行动。");
  story(1, "english.season-paragraph-summary-cover-major-details", "为关于季节生活的短段落选择能涵盖主要细节的概括", "概括/活动/感受", ["We ~enjoy winter outdoors~.", "We make ~snowmen~.", "I feel ~happy~ in the snow."], "Winter days", "能统领活动和心情的句子放在段首。");
  story(2, "english.lujiao-pep-wusi-nine-whole-distinct-garden-letter", "为英文游记中介绍历史和描述体验的段落选标题", "遗迹/历史/体验", ["We ~visited a tower~.", "It ~once guarded~ the town.", "I ~loved the view~."], "A tower visit", "背景功能说明历史，第一人称感受说明这次体验。");
  story(3, "english.beijing-six-upper-match-a-bds-example-with-its-paragraph", "按英文北斗介绍的段落中心归放应用实例", "系统/出行/田间", ["~BeiDou~ helps find positions.", "It helps ~drivers~ navigate.", "It guides ~farm machines~."], "BeiDou at work", "先说系统的定位用途，再按使用场景归放实例。");
  story(4, "english.yilin-seven-upper-distinct-routine-paragraph", "按英文生活方式短文的分段主题挑选相关例句", "饮食/睡眠/出行", ["I have ~fruit~ for lunch.", "I ~go to bed~ at nine.", "I ~walk to school~."], "My routine", "不要因为三个句子都出现 I 就把它们放进同一栏目。");
  story(5, "english.beijing-five-upper-follow-the-switch-in-a-hobby-profile", "用英语段落里换了的主语划分爱好介绍", "我/哥哥/两人", ["~I~ enjoy painting.", "~My brother~ plays chess.", "~We both~ like running."], "Our hobbies", "主语改变时检查爱好的主人是不是也变了。");
  story(6, "english.beijing-five-upper-give-a-show-and-tell-detail", "给英文才艺自述补上能展示爱好的细节", "才艺/练习/展示", ["I can ~draw~.", "I ~practise~ every Sunday.", "I ~show~ my work at school."], "Drawing", "先点明才艺，再写经常怎样练和实际怎样展示。");
  story(7, "english.describe-travel-legs-in-english-with-on-foot-by-and-take", "用英语记录分段出行的 on foot、by 和 take", "步行/乘车/换乘", ["~First~, we go on foot.", "~Then~ we travel by bus.", "~Finally~, we take a train."], "Our journey", "按先后记每一段，分清 on foot、by bus 和 take a train。");
  story(8, "english.jieli5a-weekend-identify-the-group-and-the-frequent-activity-from-a-story", "在双胞胎的故事型段落里追踪 they 指谁", "人物/共同行动/单人行动", ["~The twins~ came home.", "~They~ opened the gate.", "~One twin~ ran inside."], "The twins", "they 前面先交代双胞胎，之后主语缩小到一个人。");
  story(9, "english.pep-five-upper-original-park-view-evidence", "用列出的景观说明公园景色多样", "总说/水景/山景", ["The park has ~many views~.", "A ~lake~ shines in the sun.", "Green ~hills~ rise behind it."], "Park views", "总说应涵盖两种不同景物。it 回指湖泊。");
  story(10, "english.beijing-six-lower-pair-a-strength-with-an-example-from-the-same-branch", "用英语为擅长的领域补一个同类的具体活动", "擅长/例子/成果", ["I'm ~good at sport~.", "~For instance~, I run.", "I ~won~ a school race."], "My strength", "具体项目要属于所说领域，比赛结果再说明表现。");
  story(11, "english.fltrp-wusi-six-upper-distinct-examples", "用英文举例短语补充理想学校的具体活动", "概括/实例/理由", ["We need ~more clubs~.", "~For example~, a drama club.", "It would help us ~speak~."], "My ideal school", "举例词引出社团实例，末句再解释益处。");
  story(12, "english.fltrp-wusi-six-upper-distinct-letter-topics", "按英文自我介绍信的段落找到已经写出的信息", "姓名/家乡/兴趣", ["~My name is~ Amy.", "I'm ~from Xi'an~.", "I ~love chess~."], "About me", "依次对应谁、来自哪里和喜欢什么。");
  story(13, "english.jieli6b-wear-p17", "组织家乡季节小报告", "季节/天气/活动", ["It's ~spring~ in my town.", "The days are ~warm~.", "We ~fly kites~."], "My town in spring", "先点季节，描述天气后再写对应活动。");
  story(14, "english.she54-six-lower-distinct-post-plan", "用英语节日提纲检查帖子中的专名和经历", "专名/经历/感受", ["It was the ~Spring Festival~.", "I ~made dumplings~.", "I felt ~proud~."], "A festival post", "节日名称首字母大写，再看有没有个人经历。");
  story(15, "english.adapt-a-narrative-into-scenes-with-places-and-character-entrances", "把英文故事改成写清地点、角色和动作的分场提纲", "地点/人物/动作", ["~At the gate~", "~A boy and his dog~", "They ~waited~ for Jo."], "Scene one", "分场提纲分别回答在哪里、谁在场和做了什么。");
  story(16, "english.fltrp-seven-lower-distinct-balanced-paragraph", "把英文休闲短文写成活动、困扰和调整三部分", "活动/困难/调整", ["I enjoy ~reading~.", "I ~stay up too late~.", "Now I ~stop at nine~."], "Reading at night", "第三句的时间调整是为解决第二句的困难。");
  story(17, "english.fltrp-seven-lower-distinct-colour-place", "按英文写景段落的颜色词归类同色景物", "绿色/蓝色/白色", ["~Green~ leaves shine.", "The lake is ~blue~.", "~White~ clouds drift."], "Colours in the park", "按提纲的颜色归位，注意词语修饰的景物。");
  story(18, "english.fltrp-seven-lower-distinct-wonder-poster", "为英语自然奇观海报选能支撑特点的量化细节", "对象/特点/量化", ["Here is ~Lake A~.", "The lake is ~deep~.", "It is ~80 m deep~."], "A model poster", "八十米是本题虚拟景观数据，说明深度时要保留单位。");
  story(19, "english.fltrp-wusi-seven-upper-distinct-entertainment-example", "用英文娱乐项目的具体例子解释类别", "类别/例项/解释", ["We tried ~board games~.", "~Chess~ was one of them.", "We ~moved pieces~ on a board."], "Games", "先有上位类别，再选一个具体项目并交代玩法。");
  story(20, "english.sflep-seven-lower-join-the-topic-and-main-idea-in-a-letter-opening", "给写往未来的英文信拟出含话题和主张的段首句", "话题/主张/理由", ["Think about ~future travel~.", "Cities ~should add bike paths~.", "~They could save space~."], "A letter to the future", "把话题和观点放在前面，理由支持建议。");
  story(21, "english.she54-seven-upper-distinct-design-details", "为智能家居帖子补写说明受益方式的支撑句", "设备/动作/益处", ["I have a ~smart lamp~.", "It ~switches off~ at dawn.", "This ~saves power~."], "A smart home", "自动关闭是动作，节省用电才说明受益方式。");
  story(22, "english.yilin-seven-lower-distinct-hometown-frame", "按英文家乡范文的段落功能选择开头和收束", "引入/主体/收束", ["~Welcome~ to my town.", "A river ~runs through it~.", "~Come and visit~ one day."], "Home town", "引入确定地点，描述后用邀请来收尾。");
  story(23, "english.yilin-seven-lower-distinct-pet-portrait", "组织英文宠物画像中的外貌、习惯和主人感受", "外貌/习惯/感受", ["My cat has ~white feet~.", "She ~often naps~.", "I ~enjoy~ her company."], "My pet", "外形可以看见，习惯带频率，感受由主人表达。");
  story(24, "english.yilin-seven-upper-distinct-lifestyle-outline", "把英文生活说明中的列举和频率信息填回提纲", "项目/例子/频率", ["I do ~housework~.", "I ~wash the dishes~.", "I do it ~every night~."], "Home duties", "家务是总类，洗碗是实例，每晚补上频率。");
  story(25, "english.encyclopedia-question-groups", "按问题焦点整理百科全书阅读提纲", "是什么/在哪里/吃什么", ["An owl is ~a bird~.", "This one lives ~in a barn~.", "It eats ~mice~."], "Owl notes", "用三个问题分别定位类别、栖息地点和食物。");
  story(26, "english.fltrp-eight-lower-distinct-podcast-plan", "从英语成长播客提纲里区分人物介绍与结尾感言", "开场/介绍/感言", ["~Welcome to~ our podcast.", "~Our guest~ is a painter.", "I ~learnt to be patient~."], "Growing up", "嘉宾是谁应放在介绍部分，自己的收获留在结尾。");
  story(27, "english.fltrp-wusi-eight-upper-distinct-tip-and-use", "给英文学习技巧短文补上解释和鼓励性结尾", "技巧/解释/鼓励", ["~Group~ new words.", "This ~helps you recall~ them.", "~Give it a try~!"], "Word study", "先说做法，再解释为什么有用，最后鼓励读者尝试。");
  story(28, "english.kepu8-lower-map-numbered-advice-to-its-purpose", "按英文网络建议的分段标志定位所需信息", "第一步/下一步/末步", ["~First~, choose a topic.", "~Next~, find two sources.", "~Finally~, compare them."], "An online search", "first、next 和 finally 明确标出步骤。");
  story(29, "english.kepu8-lower-sort-online-notes-by-main-purpose", "按主要目的把英文网络活动笔记放回写作提纲", "查资料/交流/创作", ["I ~looked up~ a word.", "I ~chatted~ with a friend.", "I ~made~ a poster."], "Online activities", "按使用目的分类，根据主要动作区分查询、交流和创作。");
  story(30, "english.kepu8-money-choose-draft-detail-that-matches-a-saving-step", "为英语储蓄计划提纲补与分步要点相符的个人行动细节", "目标/每周行动/复查", ["I want ~a new book~.", "I ~save two yuan~ a week.", "I ~check my total~ on Friday."], "My saving plan", "目标写想得到什么，做法有金额和频率，再规定复查时间。");
  story(31, "english.plan-an-english-health-reflection-from-habit-records", "按记录组织英语生活习惯反思提纲", "记录/问题/办法", ["I ~logged~ my bedtime.", "I slept ~later than planned~.", "I'll ~set a reminder~."], "A habit review", "先看实际记录，再找计划差距，最后提出办法。");
  story(32, "english.sh8-comics-choose-an-animation-paragraph-heading-by-its-main-work", "略读英文章节时，用段落主体排除只符合一个例子的段名", "章节概括/例一/例二", ["Animals ~move in many ways~.", "Birds ~fly~.", "Fish ~swim~."], "Animal movement", "标题要覆盖飞和游两例，不能只用其中一个例子概括全章。");
  story(33, "english.sh8-comics-read-what-a-tool-helps-do-without-changing-who-does-it", "准确读出动画段落中工具帮助完成的事和实际做事的人", "操作者/工具/动作", ["~Jo~ drew the pictures.", "She used ~a tablet~.", "She ~joined the frames~."], "Making an animation", "工具帮助创作，动作的执行者仍然是 Jo。");
  story(34, "english.she-eight-lower-distinct-linking-role", "按英语观点段落中补充、对照与结果的关系补连接语", "补充/对照/结果", ["~Also~, buses are cheap.", "~But~ my stop is far away.", "~So~ I walk to the stop."], "Taking a bus", "连接词必须和补充、对照、结果的关系一一吻合。");
  story(35, "english.she-eight-lower-distinct-news-parts", "把英语新闻段落分成事件概况、造成的影响和后续帮助", "事件/影响/援助", ["A storm ~hit the town~.", "The bridge ~closed~.", "Volunteers ~brought food~."], "Town news", "按发生了什么、造成何种影响、谁提供了帮助分段。");
  story(36, "english.she54-eight-upper-distinct-future-chart", "从英语科幻段落提取旅行方式并按未来生活主题分类", "年代/交通/日常", ["It is ~the year 2200~.", "We travel by ~air taxi~.", "We ~study~ in a sky school."], "A future story", "提取交通方式时要保留虚构背景，学校属于日常生活。");
  story(37, "english.yilin-eight-lower-practice-city-link", "根据英语段落里的指示词补回城市介绍中的地点句", "地点/回指/活动", ["Here is ~Green Park~.", "~It~ is near a lake.", "We ~ride bikes~ there."], "Our city", "先给出地点名，后面的 it 和 there 才有明确对象。");
  story(38, "english.yilin-eight-upper-distinct-winter-essay", "给英文季节短文按景象、活动和感受分段", "景象/活动/心情", ["Leaves ~turn red~.", "We ~collect leaves~.", "I feel ~excited~."], "Autumn", "叶色描写景象，捡叶子是活动，excited 写感受。");
  story(39, "english.yl-eight-separate-a-season-view-from-a-season-activity", "给英文季节短文的景物、活动和感受分段", "景物/活动/感受", ["The pond is ~icy~.", "We ~draw~ it from the path.", "I feel ~peaceful~."], "A winter morning", "观察对象、人物动作和作者感受各占一段。");
  story(40, "english.fltrp-nine-upper-distinct-conservation-proof", "给英语动物保护写作提纲补足成效证据", "问题/行动/结果", ["Birds ~lacked shelter~.", "We ~put up nest boxes~.", "Two boxes ~were used~."], "A bird project", "采取行动与观察到实际使用分开，结果才能成为成效依据。");
  story(41, "english.fltrp-nine-upper-distinct-creative-method", "给英文历史传播短文补充与选定方法相符的例子", "主题/方法/实例", ["We share ~local history~.", "We use ~interviews~.", "I ~asked my aunt~ about 1980."], "History project", "选定访谈方式，举例也要有人与人之间的问答。");
  story(42, "english.fltrp-wusi-nine-distinct-opinion-signals", "按英语议论段落的作用选用排序和结果提示语", "先后/补充/后果", ["~First~, plan your time.", "~Also~, leave a short break.", "~As a result~, you may focus."], "Planning", "排序词组织理由，表示后果的短语引出可能结果。");
  story(43, "english.fltrp-wusi-nine-distinct-talk-prompts", "把英语自然现象演示提纲改成有次序的发言", "开始/观察/说明", ["~First~, look at the shadow.", "~Then~, note its length.", "~Finally~, explain the change."], "A shadow talk", "按发言顺序把观察对象、记录和解释区分开。");
  story(44, "english.popular-explanation-map-question-example-and-takeaway", "用结构提纲核对英语科普短文的问题、例子和结论", "问题/例子/结论", ["~How do~ seeds move?", "~Some~ float in water.", "Water ~can carry~ seeds."], "Seed travel", "例子只支持水可以传播某些种子，不能扩大成全部种子。");
  story(45, "english.shanghai-wusi-nine-upper-distinct-decision", "阅读英语科普段落时分开一般趋势与个体结论", "总体/个例/限定", ["~Many~ birds can fly.", "~Penguins~ cannot fly.", "~Not every~ bird flies."], "A general trend", "趋势、个体反例和限定后的概括要依次对齐。");
  story(46, "english.shanghai-wusi-nine-upper-distinct-outline", "把英文游记压缩成保留关键动作的提纲短语", "出发/参观/返程", ["~Left~ the hotel", "~Visited~ the old town", "~Returned~ by bus"], "Trip outline", "提纲保留三个关键动作，比完整抄录原段更便于回顾。");
  story(47, "english.she54-nine-lower-outline-evidence", "把英语建议提纲中的概括句与具体事例对应起来", "建议/做法/检查", ["~Review~ new words.", "~Make~ five word cards.", "~Test~ yourself tomorrow."], "A revision tip", "用卡片落实复习建议，再给出核查时间。");
  story(48, "english.yilin-nine-upper-distinct-essay-part-boundary", "按叙事任务划分英语散文的段落范围", "背景/事件/结尾", ["~One evening~ in May", "I ~found a note~.", "I ~returned it~ at last."], "A short story", "按设置场景、推进事件和收束故事三个任务划分。");
  story(49, "english.keep-parallel-actions-in-an-english-proposal", "用平行的英语动词结构写出可逐项执行的建议", "准备/练习/检验", ["~Choose~ one short text.", "~Read~ it aloud twice.", "~Check~ the recording."], "Reading tips", "三步都用动词原形开头，先选文章再练读，最后回听。");
  story(50, "english.sflep-seven-lower-separate-the-meeting-point-from-the-destination-in-an-invitation", "在英文邀约中写清集合点及从那里出发的交通建议", "邀请/集合/交通", ["~Join~ our walk on Sunday.", "~Meet~ at the west gate.", "~Take~ Bus 5 from there."], "Sunday walk", "there 回指刚约定的西门，集合以后才能从那里出发。");
  story(51, "english.explain-a-marked-crossing-from-signals-and-waiting-conditions", "把道路图中的信号、等待位置和行动顺序写成英语提示", "停车线/信号/行动", ["~Wait~ behind the line.", "~Watch~ for the green light.", "~Check~ both ways before crossing."], "At a crossing", "位置、信号和确认路况的顺序都要交代。");
  story(52, "english.make-an-english-resource-saving-plan-with-checkable-actions", "用英语写出按资源划分且能回查的节约计划", "节水/节电/复查", ["~Close~ the tap after use.", "~Turn off~ unused lights.", "~Compare~ both bills monthly."], "Save at school", "先分资源列行动，再约定检查对象和时间。");
  story(53, "english.place-profile-align-access-activity-and-audience", "为特定读者写清英文地点介绍中的可达方式和可做活动", "地点/到达/活动", ["~Visit~ Green Farm.", "~Take~ Bus 6 to the gate.", "~Try~ picking pears there."], "For new visitors", "给初访者写清目的地、可达方式和到达后能做的事。");
  story(54, "english.write-a-nature-protection-note-from-observed-evidence", "用现场记录和具体做法写自然保护说明", "观察/影响/行动", ["We ~found~ bags by the lake.", "Birds ~may~ swallow bits.", "~Take~ your litter home."], "Keep the lake clean", "先报记录，再说可能的影响，最后给出可执行的做法。");
  story(55, "english.book-report-separate-premise-evidence-and-reader-recommendation", "在英语读书报告中区分故事起点、阅读依据与推荐", "开篇/依据/推荐", ["The tale ~opens~ at sea.", "On ~page ten~ Pat helps Jo.", "I ~recommend~ it to friends."], "A tale at sea", "开篇说起点，页码给阅读依据，推荐语表达读者判断。");
  story(56, "english.environmental-poster-action-and-check", "为英语校园环保海报补齐行动条件和可复查的效果指标", "场合/行动/复查", ["~At lunch~ this week,", "~use~ a cup you can wash.", "~Count~ paper cups each day."], "Cut waste", "限定行动发生的时段，并记录可以比较的用量。");
  story(57, "english.fltrp-wusi-eight-upper-distinct-ceremony-letter", "按照交际功能安排英文典礼邮件的回应、主体与结尾", "回应/正文/结尾", ["~Thanks~ for inviting me.", "I can ~give a short talk~.", "~See you~ at the ceremony."], "Ceremony reply", "先回应邀请，再交代可承担的任务，最后结束邮件。");
  story(58, "english.sh8-help-match-a-volunteer-poster-invitation-to-its-goal-task-and-sign-up-instruction", "用英语志愿海报说清服务目标、具体任务和报名方式", "目标/任务/报名", ["~Help~ new pupils settle in.", "~Show~ them the library.", "~Sign up~ with Miss Yu."], "Welcome team", "目标交代为何服务，具体任务交代做什么，报名交代找谁。");
  story(59, "english.write-a-formal-invitation-with-event-and-response-details", "写齐英语正式邀请函的事项与回执信息", "事项/时地/回执", ["Please ~join~ our concert.", "~Hall A~, 3 May, 4 pm.", "Please ~reply~ by 1 May."], "Concert invitation", "回执期限应在活动之前，邀请还需写齐日期、地点和时间。");
  story(60, "english.yilin-eight-upper-distinct-how-to-email", "将英文制作说明改写成给朋友的有序邮件", "开头/制作/完成", ["~First~, fold the paper.", "~Then~ draw a bird.", "~Finally~, colour it in."], "A card for a friend", "先后连接词和制作动作应互相吻合。");
  story(61, "english.fltrp-wusi-nine-distinct-entry-order", "按成就、方法和建议组织英文参赛稿", "成果/方法/建议", ["We ~won~ the team cup.", "We ~trained~ in short rounds.", "~Try~ ten minutes a day."], "Our team story", "让参赛稿依次说明做到了什么、怎样练、读者可以怎样试。");
  story(62, "english.shanghai-wusi-nine-upper-distinct-brochure", "按游客需要为英文旅行折页安排行动信息", "出发前/到达/游览", ["~Book~ a ticket online.", "~Enter~ by the south gate.", "~Follow~ the river trail."], "River walk", "按游客实际操作的先后组织折页。");
  story(63, "english.yilin-nine-upper-distinct-support-before-solution", "在英语回信中先回应感受再提出可行帮助", "回应/帮助/约定", ["I'm ~sorry~ you feel lost.", "I can ~walk with you~.", "Let's ~meet~ at the gate."], "A kind reply", "先接住对方的感受，再提出可实行且有具体约定的帮助。");
  story(64, "english.fltrp-wusi-seven-lower-distinct-speech-plan", "从英语校园发言稿中提取主张、理由和收束句", "主张/理由/收束", ["We ~need~ more trees.", "They ~give~ us shade.", "~Let's~ plant one today."], "Speech for our school", "主张提出需求，树荫说明理由，最后号召行动。");
  story(65, "english.sh9-love-disagree-politely-with-a-gift-criterion-and-offer-a-different-reason", "先承认合理意见，再用英语礼貌提出另一条判断理由", "承认/转折/建议", ["You're ~right~ about the price.", "~But~ the ride is long.", "~Could~ we compare travel times?"], "A polite reply", "先具体承认对方的理由，再补充时间角度，最后礼貌提议。");
  return labs;
})();
