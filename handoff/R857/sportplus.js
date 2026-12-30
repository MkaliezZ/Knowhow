// Read-only sports diagrams for inspecting the supplied classroom records.
const sportPlusLabs = (() => {
  const {labs,lab,range:R,choose:C,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,ivory,paper,
    rect:b,dot:d,line:l,path:p,txt:t,place:at,repeat:r,pill,tap,drag,grip,chip,card}=projectLabKit('sportplus-lab');
  const add=(id,key,title,question,controls,view,check='展开观察依据')=>{
    if(labs[id])throw Error('Duplicate sports diagram '+id);
    lab(id,title,'sp-'+key,question,controls,check,(values,show)=>view(...values,show));
  };
  const fmt=(n,k=2)=>+n.toFixed(k),sign=n=>n>0?'+'+n:String(n);
  const band=(s,c=ink)=>pill(180,178,338,s,c);
  const label=(x,y,s,c=ink,size=14)=>t(x,y,s,c,Math.min(size,Math.max(10,186/(String(s).length||1))));
  const note=(x,y,s,c=ink)=>t(x,y,s,c,13);
  const panel=(x,y,w,h,c=paper)=>b(x,y,w,h,c,10,'#c8dfda',1);
  const tabs=(i,v,arr,y=177,span=336,x=180)=>arr.map((s,k)=>tap(i,k,chip(x+span*((k+.5)/arr.length-.5),y,span/arr.length-6,s,k===v))).join('');
  const rail=(i,v,lo,hi,y=172,left=50,w=260)=>{
    const unit=w/(hi-lo),u=left+(v-lo)*unit;
    return l(left,y,left+w,y,'#c2d9d4',5)+l(left,y,u,y,teal,5)+t(left-24,y+5,lo)+t(left+w+24,y+5,hi)+grip(u,y,i,unit);
  };
  const meter=(x,y,w,value,total,c=teal,h=16)=>b(x,y,w,h,'#e5efec',4)+b(x,y,Math.max(0,Math.min(1,value/total))*w,h,c,4);
  const labels=(a,x=267,y=44)=>a.map((s,i)=>label(x,y+i*39,s,i===a.length-1?jade:ink,15)).join('');
  const tag=(x,y,s,col=jade,w=100)=>pill(x,y,w,s,col);
  const rows=(names,k,i=0)=>tabs(i,k,names,175);
  const pairs=(n,fn)=>r(n,j=>at(180+((j+.5)/n-.5)*344,0,fn(j)));
  const wire=(pts,c=ink,w=2,dash='')=>'<polyline points="'+pts.join(' ')+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-dasharray="'+dash+'" stroke-linejoin="round" stroke-linecap="round"/>';
  const arrow=(from,to,c=jade,dash='')=>wire([from,to],c,2.7,dash)+at(...to,p('M0 0L-10-5V5Z',c),1,Math.atan2(to[1]-from[1],to[0]-from[0])*180/Math.PI);
  const info=(title,s)=>t(180,28,title,ink,17)+t(180,139,s,jade,14);
  const warm='#f5d5a4',grass='#93cfac',pool='#9ed5e8',night='#133e50';
  const field=(sport='grass')=>{
    const net=['tennis','table','volley','badminton'].includes(sport),basket=sport==='basket',rink=sport==='ice';
    const c={basket:warm,ice:'#bcdfe9',table:'#76b8bd',volley:'#f5b284',tennis:'#83bfbe',badminton:'#7cbda9'}[sport]||grass;
    return b(6,6,348,148,c,10)+r(9,j=>b(12+37*j,8,18,144,'#ffffff13',3))+b(21,17,318,126,'none',rink?37:0,paper,2.1)+
      l(180,17,180,143,paper,2)+(net?(sport==='volley'?l(120,17,120,143,paper,1.7)+l(240,17,240,143,paper,1.7):
      l(21,80,339,80,paper,1.6)+(sport==='table'?'':b(81,31,198,98,'none',0,paper,1.7)))+
      b(177,9,6,142,ink,2)+r(18,i=>l(178,13+i*7.6,182,13+i*7.6,paper,1.2)):
      d(180,80,26,'none',paper,2)+r(2,i=>at(i?339:21,80,
        b(0,-34,53,68,'none',0,paper,1.8)+(basket?d(53,0,17,'none',paper,1.7)+l(8,-11,8,11,ink,2.2)+d(14,0,5,'none',coral,2):b(-9,-16,9,32,'#ffffffaa',1,paper,1.5)),1,180*i)));
  };
  const player=(x,y,name,c=blue)=>d(x,y+3,15,'#14334338')+d(x,y,15,c,paper,2)+t(x,y+5,name,paper,14);
  const ball=(x,y,radius=8,c=gold)=>at(x,y,d(0,2,8,'#15333e28')+d(0,0,8,c,ink,1.4)+
    p('M-5 -6Q1 -2 -5 6M5 -6Q-1 -2 5 6','none',ochre,.95)+d(-2,-4,2,'#ffffffa0'),radius/8);
  const target=(x,y,c=jade)=>d(x,y,17,'#ffffff75',c,2)+d(x,y,10,'none',c,1.6)+d(x,y,4,c);
  const pin=(i,x,y,w,vertical=false)=>drag(i,d(x,y,20,'none',ochre,1.7)+d(x,y,22,'transparent'),w,vertical);
  const focus=(x,y,s,i=1)=>player(x,y,s,jade)+pin(i,x,y,5,true);
  const cone=(x,y)=>at(x,y,p('M-8 9L-3-10H3L8 9Z',orange,coral)+l(-4,0,4,0,paper,3)+l(-10,10,10,10,ink,2));
  const stages=(id,key,title,task,names,draw,explain,why,start=0)=>add(id,key,title,task,[C('记录',names,start)],(k,show)=>[
    draw(k,show)+rows(names,k),explain[k],typeof why==='function'?why(k):why]);
  const yDrag=(id,key,title,task,model,why,y=0)=>add(id,key,title,task+' 上下拖动绿圈，或用下方滑条。',[R('纵向位置',-4,4,y,'格')],(n,show)=>{
    const [art,note,x]=model(80+n*11,n,show);
    return [art+pin(0,x,80+n*11,11,true)+band(note),note+'。',typeof why==='function'?why(n):why];
  });
  const tip=(id,key,title,task,choices,content,why)=>stages(id,key,title,task,choices,i=>{
    const a=content[i];return panel(14,12,332,133)+t(180,43,a[0],ink,18)+tag(180,81,a[1],blue,272)+t(180,130,a[2],jade,14);
  },content.map(a=>a[0]+' · '+a[1]+'。'),why);
  const timeline=(id,key,title,task,items,draw,why,start=1)=>add(id,key,title,task+' 拖动记录点逐段查看。',[R('记录位置',1,items.length,start)],(v,show)=>[
    draw(v-1,show)+rail(0,v,1,items.length),items[v-1]+'。',typeof why==='function'?why(v-1):why]);

  // Overhead plans. Coordinates refer to the graphic, not regulation sizes.
  yDrag('pe.adapt-a-team-sport-plan-to-observed-spacing','shared-point','两条路线都挤向同一处吗？','靶圈是指定接应区，蓝队有两人。转到较窄的边角后再检查分工。',
    (y,n)=>[field()+target(260,80)+arrow([90,47],[251,75],blue)+arrow([91,115],[245,y],jade)+player(90,47,'甲')+player(91,115,'乙')+player(260,y,'乙',jade),Math.abs(n)<3?'两条路线集中，分工未分开':'终点已错开，仍要看沿途与时机',260],
    '两人同时进入同一位置会拥挤。用接应点、路线和到达时刻一起复盘，目标区变窄时不能照搬旧站位。');
  yDrag('pe.football-level-3-technique','pass-window','两名防守者之间还有传球线吗？','蓝色持球，红色标记防守范围。只检查直线通道是否与红圈相交。', (y,n)=>{
    const a=[61,80],z=[289,y],blocks=[[163,59],[209,105]];
    const hit=blocks.some(([x,h])=>Math.abs((y-80)*(x-61)-228*(h-80))/Math.hypot(228,y-80)<=17);
    return [field()+arrow(a,z,hit?coral:jade,'6 4')+blocks.map(([x,h])=>d(x,h,17,'#de6f5277',coral,1.3)+player(x,h,'防',coral)).join('')+
      player(...a,'传')+ball(84,80)+player(...z,'接',jade),hit?'路线穿过防守圈':'图上线段与两处防守圈分开',289];
  },'接应人要能被看见且有传球通道。原方向受阻时，复盘其他角度与补位，单个位置不能保证成功。',-4);
  stages('pe.basketball-level-3-technique','bounce','胸前直线与地面空档','切换球路和传后移动。前两张是侧视原理图，最后一张为俯视图。',['直线','反弹','传后'],
    k=>k===2?field('basket')+arrow([89,96],[212,42],blue)+arrow([89,96],[276,96],jade,'6 5')+player(89,96,'传')+player(212,42,'接',jade)+target(276,96):
      b(12,9,336,135,sky,9)+b(12,128,336,16,warm,3)+l(20,128,340,128,ink)+
      b(159,33,42,48,'#d67b62',5)+t(180,62,'挡',paper)+wire(k?[[41,56],[166,120],[320,56]]:[[41,56],[320,56]],k?jade:coral,3,'6 4')+
      ball(41,56)+ball(320,56)+ball(k?166:143,k?120:56,8),
    ['胸口高度的路线被挡。','图中低处有空档，球路经过一个反弹点。','实线是传球，虚线是传后的移动。'],'在给定空档且不出界的条件下，反弹路线可以绕开高处遮挡。传后向空位移动还可给持球同伴另一个选项。');
  yDrag('pe.basketball-level-4-technique','fast-break','快攻画面中有几条接应线？','蓝色队员聚在中线附近，红色遮挡了正面通道。移动一名接应者，比较横向分布。',(y,n)=>[
    field('basket')+arrow([66,80],[279,y],jade,'7 4')+player(66,80,'持')+player(138,80,'队')+player(202,80,'防',coral)+player(279,y,'接',jade),
    n===0?'接应者同线，正面受阻':'出现侧向接应点，再核对沿途空档',279],
    '防守改变时应连同队友空位分析。把原本同线的队员分开可增加接应方向，不能仅凭持球人加速判定战术效果。');
  yDrag('pe.ice-hockey-level-4-choose-a-soft-puck-pass-and-a-shared-receiving-space','land-hockey','信号与接应区是否同时可见？','陆地模拟场以深色块标示前一组遮挡的位置。移动接应者，检查图中连线。',(y,n)=>{
    const hit=Math.abs((y-80)*(172-57)/(303-57))<=19;
    return [field('ice')+b(172,61,38,38,coral,5)+wire([[57,80],[303,y]],hit?coral:jade,3,'6 4')+player(57,80,'传')+player(303,y,'接',jade)+d(83,80,6,ink),
      Math.abs((y-80)*(172-57)/(303-57))<=19?'前一组在通道内':'侧边露出一条视线',303];
  },'只有接应者和信号都能看清，才可把路线列为候选。比较两次成功率要保持区域、尝试次数和信号条件可比。');
  add('pe.ultimate-level-4-select-an-unoccupied-receiving-window','disc','同时进入，还是先后到达？','飞盘模拟中甲和乙都去同一标记。改动乙的时刻或终点，复核时空是否重合。',[R('乙到达拍',1,5,3),C('落点',['同一标记','分成两区'])],(v,k)=>[
    field()+arrow([64,43],[276,75],blue)+arrow([64,119],[276,k?123:85],jade)+target(289,80)+
    (k?target(289,123):'')+player(64,43,'甲')+player(64,119,'乙',jade)+tag(167,35,'甲 · 第 3 拍',blue)+tag(167,125,'乙 · 第 '+v+' 拍',jade)+rail(0,v,1,5),
    !k&&v===3?'两人同时进入同一标记。':'到达时间或区域已经错开。','要同时记录路线与进入、离开的时刻。换区或错开时间可减少集中，还要核对其他组的路线和轮换次序。']);
  yDrag('pe.volleyball-level-4-adapt-reception-to-cover-a-shared-gap','serve-depth','站位前移以后，哪里出现空档？','上方深色区域表示后区，下方为近网区。调整绿色接应者，观察短球和长球的纵向距离。',(y,n)=>{
    const a=Math.abs(y-36)/11,z=Math.abs(124-y)/11;
    return [b(12,8,336,145,'#f3bb88',8)+b(25,14,310,53,'#d88965',3)+b(25,14,310,126,'none',0,paper,2)+l(25,103,335,103,paper,2)+l(19,143,341,143,ink,5)+
      target(76,36)+target(76,124)+player(180,y,'接',jade)+l(202,y,283,y,blue,2,'4 4')+note(300,39,'长球')+note(300,126,'短球'),
      '距长球纵向 '+a+' 格　距短球 '+z+' 格',180];
  },'前移缩短与短球的纵向距离，却增加后区距离。还要按落区统计两人之间的责任分工，不能从短球一项判断整体改善。');
  timeline('pe.volleyball-level-3-build-a-three-contact-rally-from-role-handoffs','three-touch','第一球偏后，下一次接应在哪里？','排球半场俯视图。追踪第一球落向、二传移动和前区准备。',['第一触球偏后','二传向后区移动，前区留出路线','前区伙伴成为下一接应点'],
    i=>field('volley')+player(210,106,'一')+player(i?302:240,52,'二',jade)+player(222,29,'前',blue)+
      wire(i<2?[[210,106],[309,82]]:[[210,106],[309,82],[222,29]],ink,2.4,'4 5')+
      (i===1?arrow([240,52],[282,52],jade):'')+ball(i===2?230:309,i===2?49:82),
    '首球偏后会改变可用的二传位置。逐次记录第一落区、第二触球是否组织起来以及第三触球去向，才知道中断发生在哪里。');
  stages('pe.table-tennis-level-3-technique','return-type','先看回球目的，再看动作名称','简化乒乓球台上，蓝线是来球，绿线是回球。比较指定区域、左右落点与首板配合。',['快球','两侧','反手集中'],
    i=>field('table')+target(292,54)+arrow([290,115],[75,i===1?40:111],blue)+arrow([75,i===1?40:111],[274,56],jade)+
      (i>0?target(75,111,blue):'')+(i===1?target(75,40,blue):'')+ball(75,i===1?40:111),
    ['来球快，目标是稳定回到指定区。','两侧都有落点，能比较两侧衔接。','落点集中在题设反手区。'],'快球情境中的推挡重在控制。若落点总在一侧，不能仅凭展示名称认定同时观察到左推右攻。');
  stages('pe.table-tennis-level-2-practice','table-direction','直线回球能说明两侧移动吗？','切换方向信号。箭头指球的来向，圆点标出相应的移动位置。',['左侧','右侧','双落点'],
    i=>field('table')+r(2,j=>j===i||i===2?arrow([281,82],[84,j?116:44],blue)+target(84,j?116:44)+player(40,j?116:44,'位',jade):''),
    ['只看到一侧来球。','只看到另一侧来球。','两侧都有信号与对应位置。'],'记录方向信号、移动到位和回球落点三项。只有直线回球的旧记录不能替代两种落点下的移动表现。');
  timeline('pe.table-tennis-level-2-technique','service-first','哪一板才叫接发球？','球台左侧为接发方。分别定位发球、接发球和下一板。只标两端，不展示完整弹跳。',['右侧发出第一板','左侧回应来球，是接发球','右侧再回球，不再是接发球'],
    i=>field('table')+player(41,43,'接')+player(316,112,'发',jade)+arrow(...(i===1?[[69,43],[281,110]]:[[288,110],[75,43]]),i===1?jade:blue)+ball(180,76),
    '接发球指接球方对发球的第一次回击。观察时把球的落向、接球者的位置变化和回球顺序分开记。');
  timeline('pe.table-tennis-level-4-technique','doubles','双打里谁接下一板？','追踪一方同伴交替回击的顺序。圆环标出当前击球角色，虚线标示让出的通道。',['甲回击','对方回球，甲离开接应位','乙接下一板'],
    i=>field('table')+player(i?45:92,i?119:74,'甲')+player(i===2?90:43,i===2?72:42,'乙',jade)+player(299,99,'对',coral)+
      (i?arrow([90,81],[58,107],ink,'4 4'):'')+d(...[[92,74],[299,99],[90,72]][i],20,'none',ochre,2.5)+ball(...[[116,79],[273,91],[116,73]][i]),
    '双打要同时核对击球次序和同伴退出的位置。低短球还须结合方向、位置与旋转信息，不能凭结果倒推唯一技术。');
  yDrag('pe.tennis-level-2-match-a-racket-hit-to-a-marked-target','tennis','球落在哪里，搭档能继续吗？','浅色框是双方约定的接续区。调整模拟落点，比较边线与接续区。',(y,n)=>[
    field('tennis')+b(225,55,94,50,'#fffceeb0',5,jade,2)+arrow([52,110],[276,y],blue,'5 3')+player(52,110,'发')+player(276,y,'球',jade),
    Math.abs(n)<=2?'落点在约定接续区':'落点靠近边缘，偏离接续区',276],
    '初学展示看能否把球送到搭档可继续的位置，以及双方准备位置。不能只看速度或落在界内。',-3);
  stages('pe.badminton-level-2-match-ready-position-to-the-shuttle-path','shuttle-zone','近网落点和准备位置相距多远？','观察羽毛球场地俯视图，比较同一落点下的位置关系。边区画面单列。',['原位置','靠近网前','相邻区域'],
    v=>field('badminton')+target(148,v===2?18:65)+player(v?107:38,104,'位')+
      (v===2?b(16,9,328,28,'#cb6e5b80',4):arrow([v?118:52,91],[132,71],ink,'4 3')),
    ['落点在网前，原位置靠后。','位置与网前落点更接近。','落点接近两组之间的边区。'],'根据落向观察准备位置与可用空间。边区的接续要先确认两组的活动范围，不能把所有落点当成同样的空间条件。');
  stages('pe.match-hand-or-foot-action-to-a-moving-object','coordination','看见落点以后，谁和谁在配合？','连线标出视觉目标与动作部位。最后一张比较踏步、松手两个时间点。',['眼手','眼脚','时序'],
    k=>k===2?l(54,53,307,53,teal,4)+l(54,106,307,106,teal,4)+target(126,53)+target(242,106)+note(126,25,'踏步')+note(241,140,'松手'):
      at(105,103,p('M-7 -35L-10 3L-29 32M-10 3L29 32M-7-27L30 -16L64 -21','none',blue,10)+d(-5,-51,13,warm,ink,2))+
      arrow([115,50],[251,k?131:79],blue,'5 4')+ball(265,k?131:79,12)+l(k?134:169,k?135:82,251,k?131:79,ochre,3),
    ['视线与手的接球位置配合。','视线与脚的触球位置配合。','虽然看准目标，踏步和松手时刻仍可能错开。'],'对准目标和及时衔接属于不同观察项。要解释踏步与松手的错位，应把两个事件放到同一时间线上。');

  // Each replay uses the rule printed in its own school record.
  const blackout=(x,y,w,h,show=true)=>b(x,y,w,h,night,6)+r(5,i=>l(x+8+i*w/6,y+7,x+15+i*w/6,y+h-7,'#427080',2))+(show?t(x+w/2,y+h/2+5,'缺帧',paper):'');
  const bound=(id,key,title,sport,task,opts,draw,why)=>add(id,key,title,task+' 左右拖动首次接触点，横坐标以本场原边线为零。',[R('首次接触点',-4,4,0,'格'),C('记录',opts)],(n,k)=>{
    const [edge,cover,extra,reason]=draw(k,n),x=273+n*13;
    return [field(sport)+b(273+edge*13,16,66-edge*13,128,'#20344986',2)+l(273+edge*13,16,273+edge*13,144,paper,4)+
      extra+wire([[69,105],[x,68]],blue,2.2,'5 4')+(cover?tap(1,0,blackout(205,37,132,66)):ball(x,68,10)+pin(0,x,68,13))+
      band(cover?'点击缺帧框切回完整记录':n===edge?'首次接触在本场边线上':n<edge?'首次接触在本场线内':'首次接触在本场线外'),
      reason,why];
  });
  bound('pe.volleyball-level-2-track-rally-starts-and-landings','volley-line','排球弹到界外，先看哪一次？','volley','本课首次落点压线算界内。空心圆是后一次落点。',['完整','画面受扰'],k=>[0,k,d(326,124,10,'none',paper,2),k?'多个球进入画面，第一落点无法确认。':'先看实心点，后一次弹出不改变首次落点。'],'本班规定首次落点触线属界内。画面受扰时保留待核，不能依据后一次落点猜判。');
  bound('pe.badminton-level-2-use-one-visible-boundary-to-score-a-rally','shuttle-line','球托和球毛落在边线两侧','badminton','本课按球托首次接触点，白色扇形为球毛。',['原线','新线内移'],(k,n)=>[k?-2:0,0,at(273+n*13,68,p('M0 0L13-25L27-11Z',paper,ink)),k?'边线向内移两格，按恢复后的用线记录。':'球托位置与球毛朝向可能不同。'],'要先确定所用边线。球托首次触线按本课规则有效，球毛朝向不决定落点。');
  bound('pe.tennis-level-2-describe-the-first-bounce-and-the-used-line','second-bounce','网球第二跳能改变第一跳吗？','tennis','课堂第一次压线算界内。空心点表示第二次弹地。',['旧场','窄场'],k=>[k?-2:0,0,d(326,113,9,'none',paper,2),k?'同一首次落点在窄场要重新比对用线。':'第二次弹地与第一次分开记。'],'落点、适用边线和允许弹地次数是不同栏目。第一跳压线的记录不因第二跳出界而改变。');
  add('pe.table-tennis-level-2-officiating','table-first','回球落台，还是先触地？','课堂规定越网后必须先落在对方台面。侧视图中台面到横坐标 270 结束。',[R('落点列',0,6,5)],v=>{
    const x=191+v*23,y=x<270?82:132;
    return [b(32,90,238,9,teal,2)+l(49,100,49,139,ink,5)+l(258,100,258,139,ink,5)+l(151,44,151,90,ink,4)+l(12,140,348,140,ink,2)+
      p('M39 80Q155 -50 '+x+' '+y,'none',blue,2)+ball(x,y)+pin(0,x,y,23)+band(x<270?'第一次落在对方台面':'第一次落在地面'),
      x<270?'本次符合所给落台要求。':'本次未满足所给落台要求。','判回球依据本场第一次落点。记录观赛次数则按场次，不按同场短视频的片段数。'];
  });
  stages('pe.table-tennis-level-3-officiating','net-serve','擦网之后还缺哪项证据？','本班规定发球擦网且落点合规时重发。回看片段，保留看不见的部分。',['只见擦网','落点合规','落点不符'],
    v=>field('table')+wire([[57,123],[180,75],[v===2?347:273,45]],ink,2.5,'5 4')+ball(180,75)+
      (v?target(v===2?339:273,45):blackout(208,15,134,91)),
    ['擦网可见，落点待核。','擦网、落点两项都有证据。','落点未满足条件。'],'只有两项同时具备才能按此款重发。落点不清时补查同一回合，不能仅凭擦网判定。');
  add('pe.tennis-level-4-audit-a-service-let-and-the-remaining-attempt','let','发球擦网，重发的是第几发？','限定题中常规规则，擦网后落进正确发球区。查看是否为发球阶段，以及上一发记录。',[C('所处阶段',['发球','相持','缺开头']),C('上一发',['第一发失误','尚未发球'])],(k,j)=>[
    field('tennis')+b(183,33,94,45,'#fff6b199',1)+wire([[43,122],[180,76],[244,55]],blue,3,'6 4')+ball(180,76)+target(244,55)+
    (k===2?blackout(20,19,110,113):tag(82,43,k?'相持':j?'第一发':'第二发',ink,92))+rows(['发球','相持','缺开头'],k),
    k===2?'须补查回合开头。':k?'相持中的擦网不能套用发球重发条款。':'本次应重发第'+(j?'一':'二')+'发。','常规规则下重发本次发球，之前第一发失误的记录保留。缺少发球画面时，先核回合阶段。']);
  add('pe.badminton-level-3-select-the-service-court-from-the-serving-score','odd-even','记分牌的左边就是发球方吗？','甲在左，乙在右。选择发球方，按该方自己的比分找发球区。亮点标发球者，左右按其面向球网的方向。',[C('发球方',['甲','乙']),R('甲分',0,12,6),R('乙分',0,12,5)],(k,a,z)=>{
    const n=k?z:a,y=(k?! (n%2):n%2)?47:113;
    return [field('badminton')+tag(180,26,'甲 '+a+'　∶　'+z+' 乙',ink,131)+
      b(k?200:84,y-26,72,52,'#fff3b5ba',5)+arrow([k?235:123,y],[k?122:235,160-y],ink,'5 4')+
      player(k?235:123,y,'甲乙'[k],jade)+rows(['甲发','乙发'],k),
      '发球方得 '+n+' 分，应在其'+(n%2?'左':'右')+'区。','单打按发球方当前比分，偶数在右，奇数在左。即使记分牌顺序不换，换发后也要改查另一方。'];
  });
  stages('pe.badminton-level-4-audit-doubles-service-order-with-a-score-sheet','doubles-serve','同一位发球者，站区怎么换？','本方上一拍由甲发球并得分。球网在右。本例从本方 6 分开始。',['上一发','本方得分','记录缺失'],
    i=>field('badminton')+(i===2?blackout(23,19,140,117):player(112,i?46:111,'甲',jade)+player(105,i?111:46,'乙')+
      ball(139,i?46:111)+tag(261,81,'本方 '+(6+i)+' 分',ink,108)),
    ['甲在右区发球，乙在左。','上一拍本方发球并得分，甲移到左区。','只见击球，上一回合身份待查。'],'发球方赢得该回合时，原发球者换到另一发球区继续发球。只看到一次挥拍不能重建次序。');
  stages('pe.badminton-level-4-adapt-doubles-coverage-to-front-and-back','side-cover','前后队形切换时哪边空着？','左半场为本方，淡色块表示题设责任区。比较从前后分布到并列覆盖的过程。',['前后','换位中','并列'],
    i=>field('badminton')+b(26,22,148,52,'#b2dfdbaa',4)+b(26,86,148,52,i===1?'#ef8050aa':'#ddefb3aa',4)+
      player([55,82,94][i],[80,41,42][i],'甲')+player([139,141,94][i],[80,61,116][i],'乙',jade)+ball(291,45),
    ['一人靠前，一人靠后。','两人短暂集中在上侧。','两人分别覆盖左右区域。'],'本方回球较高、对方准备后区进攻时，观察并列防守和分区交接。复盘漏区应回到口令和换位的时点。');
  add('pe.ultimate-level-4-separate-a-turnover-from-a-catch-in-the-goal-area','disc-score','飞盘进了得分区就得分吗？','按题设简化规则，浅黄色部分为得分区。拖动接应位置，再改变控盘记录。',[R('首次位置',1,6,6),C('控盘记录',['接稳','碰后落地','未拍到'],1)],(n,k)=>{
    const x=95+n*35;
    return [field()+b(248,19,89,122,'#f7df8c',1)+l(248,17,248,143,paper,3)+
      arrow([39,81],[x-24,81],blue,'6 4')+player(x,81,'接',jade)+pin(0,x,81,35)+
      (k===2?blackout(86,17,243,34):b(x-12,k?125:51,24,7,ink,4))+band(k===2?'缺少接盘证据':k?'盘落地 · 控盘转换':x>248?'得分区内接稳 · 得分':'场内接稳 · 继续'),
      k===2?'最终站位不能代替首次接盘画面。':'先核对是否接稳，再看位置。','本题得分既要在得分区内，也要完成接盘。只碰到盘随后落地，不能按得分登记。'];
  });
  add('pe.darts-level-4-apply-a-marked-soft-target-scoring-rule','target','软靶上的 7 为什么能记 14？','课堂纸面靶只画一个数字区的普通格和双倍格。点击内、外圈标记，改变该区面值。',[R('面值',1,10,7),C('标记格',['普通','双倍'],1)],(n,k)=>[
    d(94,80,71,ink)+d(94,80,60,orange)+d(94,80,42,mint)+d(94,80,25,ivory)+t(94,87,n,ink,23)+
      tap(1,1,d(94,28,14,k?gold:paper,ink,1)+note(94,32,'×2'))+tap(1,0,d(94,113,14,k?paper:gold,ink,1)+note(94,117,'×1'))+
      labels(['面值 '+n,'倍数 '+(k+1),'记 '+n*(1+k)+' 分'])+rail(0,n,1,10),
    '当前按本班靶区表记分。','普通格按面值，双倍格乘 2。若另一靶没有倍数区，不宜直接按原始总分比较。']);
  add('pe.read-qualification-and-repechage-results-in-a-class-sprint','rounds','资格赛第四还有机会吗？','按本班规则，资格赛前三直接晋级，其余选手中复活赛第一也晋级。拖动两轮名次。',[R('资格赛名次',1,6,4),R('复活赛名次',1,3,2)],(a,z)=>[
    t(57,48,'资格赛')+r(6,i=>tap(0,i+1,d(117+i*40,42,16,i+1===a?gold:i<3?mint:sky,ink)+t(117+i*40,47,i+1)))+
    t(57,107,'复活赛')+(a<=3?t(220,107,'已晋级，不重复报名',jade):r(3,i=>tap(1,i+1,d(117+i*40,101,16,i+1===z?gold:i?sky:mint,ink)+t(117+i*40,106,i+1))))+
    t(180,143,a<=3?'直接晋级':z===1?'复活赛晋级':'未进入晋级名次',jade)+rail(0,a,1,6),
    '黄色是此选手的名次，绿色底表示晋级名次。','先看第一轮，再看未晋级者的复活赛。示例中的小路直接晋级，小森复活赛晋级，小荷未晋级。']);
  const ruler=(a,z,origin=0)=>{
    const x=n=>40+25*n;
    return b(17,21,326,110,warm,9)+b(21,21,19,110,paper,1)+l(x(origin),14,x(origin),139,ink,3)+
      r(12,i=>l(x(i),116,x(i),i%2?125:131,ink,1.2)+(i%2?'':note(x(i),147,i)))+
      d(x(a),53,11,blue)+d(x(z),94,11,coral)+l(x(origin),75,x(Math.min(a,z)),75,jade,3);
  };
  add('pe.long-jump-level-3-officiating','nearest','两处印迹，到底取哪一处？','黑线是统一零点，蓝色为脚印，红色为另一处指定印迹。拖动红印，以格为单位。',[R('红印位置',3,11,6)],v=>[
    ruler(8,v)+pin(0,40+25*v,94,25)+band('离起点较近的印迹距零点 '+Math.min(v,8)+' 格'),
    '蓝印在 8 格，红印在 '+v+' 格。','按题中规定取距起跳线最近的指定印迹。距离测得再远，起跳是否有效也要单独核实。']);
  add('pe.long-jump-level-4-officiating','zero-shift','同一处落地痕，尺换了起点','落地印迹固定。左右移动黑色量尺零点，比较读数。两次比赛必须按同一量法复核。',[R('零点偏移',0,3,1,'格')],v=>[
    ruler(10,9,v)+pin(0,40+25*v,75,25)+band('当前读数 '+(9-v)+' 格　统一起点 9 格'),
    '零点向右移了 '+v+' 格，读数相应减小。','先核有效起跳，再把两组读数都换回规定起点。不能用缺少起跳证据的远落点排出正式名次。']);
  add('pe.long-jump-level-2-officiating','takeoff','落得很远，能代替起跳证据吗？','示意图浅绿块是起跳区，拖动起跳标记。落点固定在右侧。',[R('起跳列',1,6,5),C('镜头',['完整','缺起跳'])],(v,k)=>[
    b(12,43,336,83,warm,6)+b(64,43,73,83,mint,1,jade,2)+target(304,87)+
    (k?blackout(20,34,176,99):player(24+22*v,85,'起',blue)+pin(0,24+22*v,85,22))+rows(['完整','缺起跳'],k,1),
    k?'只能记录落地，起跳位置未知。':v>=2&&v<=5?'起跳位置在区内。':'起跳位置在区外。','本班要求从规定区内起跳。区外起跳即使落地远也不能按有效成绩登记。']);
  const timing=(id,key,title,task,names,why)=>add(id,key,title,task+' 上行为参照时刻，拖动下方事件标记。',[R(names[1]+'相对时刻',-3,3,1,'格')],v=>[
    r(2,i=>t(54,51+i*58,names[i])+l(111,46+i*58,330,46+i*58,blue,2)+r(7,j=>l(114+j*35,40+i*58,114+j*35,52+i*58,ink,1.3)))+
    l(219,14,219,135,jade,2,'5 4')+d(219,46,9,jade)+grip(219+35*v,104,0,35)+
    band(names[1]+(v===0?'与参照同格':v<0?'早 '+(-v)+' 格':'晚 '+v+' 格')),names[0]+'时刻固定。',why(v)]);
  timing('pe.roller-skating-level-2-officiating','start-signal','轮滑起动发生在信号前吗？','本次班规要求信号后起动。只比较时点，先后名次不参与判定。',['发令','起动'],v=>v<0?'起动早于信号，按课堂约定记提前起动。后来被追上不改变这条事实。':v===0?'同一时间格分不出先后，需要更细的记录。':'按当前时间记录，起动晚于信号。');
  timing('pe.basketball-level-4-officiating','whistle','停表哨与出手哪一个先？','本班明确停表哨之后的投篮不计。进筐本身不能替代出手时点。',['停表哨','出手'],v=>v>0?'出手在哨后，按班规不计分。':v===0?'同一格无法确定先后，需要复核。':'出手在哨前，不能依据这条哨后规则排除，还须核对其他条件。');
  timing('pe.medicine-ball-level-2-officiating','throw-valid','落点达标，口令也对吗？','假设落点在指定区域，检查出手与允许信号的先后。',['允许信号','出手'],v=>v>0?'出手在信号后，本图的两项要求均满足。':v===0?'难以分清先后，保留待核。':'没有等到信号，不能只看落点计普通成功。');
  timing('pe.chinese-wrestling-level-2-officiating','pause-call','暂停信号前后要分开吗？','查看一段摔跤课堂记录。把看到的片段和已知暂停信号对齐。',['暂停','片段'],v=>v>0?'这个片段在暂停之后。核查恢复信号前，不把它直接当成有效比赛。':'先核对起止信号。只见后半段时，缺失部分应由其他记录补足。');
  timing('pe.rope-skipping-level-3-officiating','rope-window','开始时刻不同，计数能直接比吗？','两份跳绳记录终点相同，移动第二份计数的起点。',['首跳','计数起点'],v=>v?'两个时间窗不同。先统一起止，还要统一按过绳还是完整周期计。':'起点已对齐，仍需保证两份记录都能看见有效周期。');
  timing('pe.speed-skating-level-4-officiating','split-clock','计时长度相同就表示同一段吗？','两张滑冰分时表总读数相同。将第二张表的起点移到第一张表的参照时刻。',['共同起点','乙起点'],v=>v?'起点不同，即使读数相同也未必是同一段。':'时点已对齐，再看是否在同一位置、同一赛段起计。');

  // Two cameras, one incident. The uncovered facts are cumulative. The last
  // switch allows comparing the partial and the corroborated record.
  const video=(id,key,title,mode,items,proof)=>{
    const sketch=(s,v)=>{
      const track=()=>b(10,9,340,103,'#c88060',8)+r(4,i=>l(21,19+i*27,339,19+i*27,paper,1.7))+l(283,17,283,102,paper,3);
      const gates=()=>panel(9,8,342,106,sky)+wire([[19,78],[84,37],[179,88],[276,32],[334,69]],blue,3,'6 4')+r(3,i=>cone(85+95*i,i===1?81:30));
      const poolView=()=>panel(9,8,342,106,pool)+r(3,i=>r(34,j=>b(12+10*j,25+i*35,9,5,j%3?paper:coral,2)))+l(306,17,306,105,ink,5);
      const strip=()=>panel(10,10,340,100,sky)+r(5,i=>b(25+64*i,21,54,78,paper,3)+r(2,j=>r(4,n=>b(29+12*n,25+j*63,7,5,ink,1))));
      const props={
        'pitch':()=>at(0,0,field()+arrow([110,42],[283,106],blue)+player(111,42,'甲')+ball(281,109)+player(314,64,'乙',jade),.78),
        'basket':()=>at(42,0,field('basket')+player(106,115,'传')+player(244,56,'接')+ball(277,41)+arrow([128,108],[222,63],blue),.74),
        'start':()=>track()+player(58,34,'甲')+player(151,63,'乙',jade)+player(293,89,'丙',blue),
        'ski':()=>gates(),
        'map':()=>gates()+target(317,70),
        'ice':()=>panel(12,12,336,102,pool)+b(67,31,232,65,'none',32,paper,5)+b(91,12,70,102,'#fff3b680',3)+player(142,31,'甲')+player(175,31,'乙',jade),
        'lane':()=>poolView()+player(206,44,'甲')+player(288,79,'乙',jade),
        'mat':()=>panel(13,10,334,101,warm)+d(172,59,44,sky,coral,3)+player(135,55,'甲')+player(174,73,'乙',jade)+l(202,16,202,104,coral,2),
        'bar':()=>panel(10,8,340,105,sky)+l(75,104,75,27,ink,5)+l(281,104,281,27,ink,5)+l(75,31,281,31,teal,6)+b(34,94,292,15,warm,3),
        'dragon':()=>panel(12,8,336,107,ivory)+r(12,j=>d(34+j*26,61+Math.sin(j*.7)*29,j?13:18,j%2?orange:gold,coral,2))+d(29,55,4,ink),
        'marks':()=>panel(10,8,340,105,warm)+b(64,17,224,83,'none',2,paper,3)+d(234,58,12,blue)+b(281,59,44,12,teal,6),
        'clip':()=>strip()+r(5,i=>d(51+64*i,62,11,i===2?ochre:blue)),
        'throw':()=>panel(12,9,336,102,grass)+l(72,17,72,104,paper,3)+target(278,60)+wire([[45,76],[278,60]],ink,2,'6 4')+ball(278,60),
        'disc':()=>panel(10,8,340,104,grass)+b(252,12,80,95,warm,2)+l(253,12,253,106,paper,3)+b(239,52,32,9,ink,6),
        'seat':()=>panel(10,8,340,104,grass)+r(9,i=>b(27+35*i,22,27,22,blue,4))+l(14,51,346,51,paper,3)+player(115,83,'甲')+ball(142,84),
      };
      return props[s]();
    };
    add(id,key,title,'示例复核板。点选可用记录，比较单一片段与两份资料。遮罩表示这份记录没有覆盖的信息。',[C('材料',['只看甲','只看乙','合并核对'])],v=>{
      const a=items[0],z=items[1],mask=items[2]||2;
      return [sketch(mode,v)+(v===2?'':blackout((v?3-mask:mask)*68+13,14,128,92,false))+
        (v===2?note(180,140,a[0]+' ＋ '+z[0],jade):t(180,140,(v?z:a)[0],ink,15))+rows(['资料甲','资料乙','合并'],v),
        v===2?a[1]+'。'+z[1]+'。':(v?z:a)[1]+'。',proof];
    });
  };
  video('pe.football-level-3-officiating','line-judge','出界与最后触球，谁能确认？','pitch',[['计分台','记录球离开边线区域，没看清最后触球者'],['边裁视角','同一时点可另查最后触球']], '先把离开区域和最后触球分成两项。计分员不能补猜队别，应交由边裁和主裁核实。');
  video('pe.basketball-level-3-officiating','signal','篮下哨响就能改比分吗？','basket',[['入筐画面','入筐后有哨声，手势未拍到'],['裁判记录','对应判罚与计分手势由当值裁判确认']], '入筐、哨声与裁判信号分别记。计分岗按核实后的判罚登记，不能从声音猜加分或取消。');
  video('pe.observe-a-competition-using-one-rule-and-a-complete-event','lead-up','得分前的空位怎样出现？','pitch',[['进球片段','只看见回合末尾的球'],['前段全景','同一回合前段记录了宽向接应和传球'],1], '拼回同一回合的起止，才能分析接应、传球和机会之间的关系。另场规则不能直接移用。');
  video('pe.football-level-4-officiating','football-restart','最后触球与完整出界','pitch',[['边线记录','边裁看见球最后碰甲队后完整出界'],['主裁位置','主裁的视角被挡，需接收边裁信息']], '题设规定由另一方恢复。两项事实经裁判核实后对应乙方，由主裁按班规组织恢复。');
  video('pe.football-level-4-technique','cover','盯住持球人后，身后谁照看？','pitch',[['近景','第一名防守者随持球人移动'],['全景','其后方出现未覆盖的接应位置']], '分析谁靠近、谁覆盖空位。球还未稳定时也要核对控制空间和同伴接应，不能只看射门方向。');
  video('pe.ball-level-4-training-log','loss','小场减少失球，能推广到大场吗？','pitch',[['小场片段','接应者分散后，拥挤失球减少'],['大场片段','两次记录的场地和接应距离改变']], '先固定区域、人数和失球口径，再比较接应点是否分开。大场要另记条件和后续结果。');
  video('pe.tennis-level-4-test-a-change-of-pace-against-actual-rally-evidence','tennis-tempo','只看一次得分能解释变速效果吗？','clip',[['成功剪辑','一个短球回合改变节奏后得分'],['连续回合','完整序列还包括相同情境下的失分']], '按深短落点、是否到位和结果分栏，统计同条件下的全部回合，避免只收录成功片段。');
  video('pe.ultimate-level-4-resolve-a-disputed-call-with-the-shared-spirit-rules','disc-dispute','边线意见不同时怎样核证？','disc',[['甲方机位','甲方认为在界内，只有本方画面'],['乙方记录','乙方看法不同，尚无共同确认']], '按课堂流程分别说出看到的位置和适用规则。单方画面不能写成双方已同意，争议由课堂流程处理。');
  video('pe.judge-when-video-supports-an-officiating-decision','review','两个片段真是同一次事件吗？','clip',[['侧面片段','标线被挡，能见落地'],['补入画面','另一段标线可见但时间不对应']], '不同事件的两段录像不能拼成同一触球。核对时间、机位和复核权限，决定权按公示规则执行。');
  video('pe.track-level-3-safe-teamwork','return-path','终点之外还有哪条路线？','start',[['起跑区','下一组已进入起点位置'],['返回路线','前组返回线与下一轮方向交叉']], '同一时刻核对两条路线及场区状态，交教师调整。投掷记录与丈量许可是不同岗位的事实。');
  video('pe.roller-skating-level-3-officiating','start-post','终点记录能证明起点站位吗？','start',[['终点记录','计时员只有到达次序与时间'],['起点记录','另一岗位看到提前占入邻位'],1], '把起点事实交裁判核对，终点只记计时。末段三秒不能证明整个轮次没有争议。');
  video('pe.roller-skating-level-4-officiating','skate-contact','计时和弯道接触如何合并？','ice',[['计时点','终点岗位记录完成时刻'],['弯道机位','弯道岗位看到接触及前后位置']], '对齐轮次、赛道与分时，再分析接触先后和位置变化。不能从终点时间推断责任。');
  video('pe.speed-skating-level-3-officiating','zone-handoff','交接出现了，标区看清了吗？','ice',[['计时机位','交接可见，标区边界不清'],['标区机位','可按同一时刻比对交接位置与区线'],1], '课堂规则要求区内交接。计时员记录已见事实，由对应岗位补核界线，不能凭时长判断。');
  video('pe.alpine-ski-level-3-officiating','third-gate','第三个标志没有入镜','ski',[['前段','按序看见第一、第二标志'],['后段','须向覆盖第三标志的观察岗补查'],3], '前两个已确认，不等于全部通过。看不见第三个也不代表漏过，应在同轮补证。');
  video('pe.alpine-ski-level-4-officiating','gate-audit','有完整用时，门标还要核吗？','ski',[['门标岗','第三门存疑，待同场复核'],['终点岗','完成时间已记录'],3], '时间和门序是两个条件。依据本次适用规程与第三门记录核查，不能用终点成绩替代通过证据。');
  video('pe.breaststroke-level-3-officiating','lane-post','两条泳道由哪个岗位核对？','lane',[['计时记录','计时岗记录开始和结束'],['泳道记录','泳道岗检查是否在规定泳道完成']], '把同一人的时刻和泳道观察合并。计时岗位不代替泳道裁判补写越线情况。');
  video('pe.breaststroke-level-4-officiating','touch-post','只看到一只手触壁','lane',[['计时画面','只拍到一只手，另一侧被挡'],['触壁岗位','需核查同一时点的双手接触'],3], '本次公布的标准是双手同时触壁。未见另一只手应列为待核，不能直接判它没有触壁。');
  video('pe.chinese-wrestling-level-3-officiating','mat-side','侧面机位能补充什么？','mat',[['主裁方向','关键瞬间被遮挡'],['边线方向','可以描述脚和标线的相对位置']], '边线岗位要交代时点、脚的位置与机位，交给主裁核查。不要从看不到的角度推断经过。');
  video('pe.chinese-wrestling-level-4-officiating','resolve','两个“决赛”是同一场吗？','mat',[['录像甲','只记录前段，后半段抓握不清'],['录像乙','标题相同，标线和口令却有差异']], '先核赛事、时间和规则版本。不能把另一场的后段补到当前记录，争议交主裁按流程复核。');
  video('pe.low-horizontal-bar-level-3-officiating','bar-view','片段中间的支撑有证据吗？','bar',[['起始','能看到进入过程'],['末段','下一项已出现，中间连接没有画面']], '卡片要求先完成规定位置。即使看见前后两项，也不能替缺失的中段确认，保留待核。');
  video('pe.low-horizontal-bar-level-4-officiating','bar-judge','低杠评分按哪张表？','bar',[['课堂表','只按本次公布的动作规格计分'],['比赛讲解','正式赛另有难度条款，镜头遮住转换']], '按课堂公开标准统一口径，不能移用另一赛事加分项。讲解转述不能替代缺失画面。');
  video('pe.floor-acrobatics-level-4-officiating','cut','第三和第四个动作间发生了什么？','clip',[['前段','原片记录到第三项'],['后段','第四项已开始，两段之间中断']], '分项出现并不能证明连接连续。记录中断位置，补同一轮片段，再核对停顿与结束稳定性。');
  video('pe.changquan-level-2-officiating','fist-line','手型与脚下标线能共用一栏吗？','marks',[['手型画面','手型符合公布要求'],['脚下画面','落脚在标线外'],3], '两栏要分开。手型符合仍要如实记落脚位置。若镜头只有上身，脚下栏待核。');
  video('pe.changquan-level-3-officiating','exit-rule','步型合格可以代表离场合规吗？','marks',[['展示中','步型符合本场要求'],['离场时','退场位置超出指定边界'],3], '将完成质量、服装入场条件、退场要求分开核对。步型合格不抵消退场记录。');
  video('pe.dragon-dance-level-3-officiating','dragon-exit','龙头入镜能确认整个圆形吗？','dragon',[['近景','仅见龙头和相邻两节'],['退场画面','队伍进入规则标明的等待区'],3], '动作效果、龙体整体造型与场区程序分栏。局部镜头不足以确认全队形，退场另按规程记录。');
  video('pe.medicine-ball-level-4-officiating','throw-zone','落点和离位先后有矛盾吗？','throw',[['落区岗','记录落点位于目标区内'],['投线岗','记录选手提前离开规定位置'],1], '这两项可以同时发生。核对同一轮的许可、投线、离位时序和落点，再按公开条款处理。');
  video('pe.choose-spectator-behavior-for-the-event-and-venue','stands','现场观看与暂停直播有什么不同？','seat',[['播放界面','回放支持暂停和讨论'],['现场观众席','现场比赛仍在进行，场区与观众区分开']], '现场按当场要求在观众区观看和加油，不能把播放器的暂停功能当成进入场区要求暂停的权限。');
  video('pe.lion-dance-level-3-align-the-observer-with-separate-performance-evidence','lion-sync','造型到了，转接慢一拍算在哪一栏？','dragon',[['局部','狮头造型已对齐'],['两人全景','搭档转接比约定时点晚一拍']], '造型、节奏和搭档配合分别登记。两人对合作意见不同时，回到能看见两个角色的同一片段。');
  video('pe.lion-dance-level-4-test-a-formation-transition-with-visible-roles','lion-route','结束造型很快，退出路线呢？','marks',[['中心线','两组错时经过中心，成形更快'],['出口','第二组退出时挡住另一个岗位'],3], '同时记录中间交汇、最终成形和退出路径。仅凭更快完成不能确认新路线全面改善。');
  video('pe.rhythm-aerobics-level-4-practice','formation','配合按拍，换位也一样顺畅吗？','marks',[['节拍栏','后段仍能跟上拍点'],['换位栏','三名成员换位吃力，接近窄场边界']], '按拍与换位是不同证据。记录舞台宽度、队形和具体时段，在同条件下比较。');
  video('pe.breaststroke-level-3-practice','swim-aids','同样的距离，可以直接比较吗？','lane',[['记录甲','完成规定距离，使用辅助物甲'],['记录乙','距离相同，辅助物改为乙']], '支撑和辅助条件不同，按条件分别保存位移事实与配合展示。不能单凭距离推断技术进步。');
  video('pe.long-jump-level-4-practice','jump-context','发力相近为什么有效成绩不同？','marks',[['局部','短片段中的发力表现接近'],['全过程','助跑条件、落地控制和有效性记录不同']], '比赛输出还包含前后阶段和判定条件。保留同条件完整回合，不把成绩差单独归因于发力。');
  video('pe.track-level-4-training-log','gear-change','器材更换与成绩变化同时发生','clip',[['原计划','两轮使用同样的器材和起止规则'],['实际记录','后一次临时改用另一件器材']], '先按实际器材分组复核。片段中的动作与成绩变化不能直接当作同一条件下的因果证据。');
  video('pe.alpine-ski-level-4-practice','turn-setup','比较回转之前，先查门距','ski',[['原路线','记录原门距和坡面'],['后路线','转向次数相同，门距和坡面改变']], '按相同场地设置分组，再核经过次序、偏离与连贯性。单看完成时间不能说明协调改善。');
  video('pe.track-level-4-safe-teamwork','different-lanes','临时换道的成绩怎样归档？','start',[['前一轮','使用公布的原赛道'],['后一轮','场地变化后改用另一条赛道']], '保存场地变更与公告时间。是否同组排名要按当次规则与条件核实，不能忽略赛道差异。');
  video('pe.gym-level-4-safe-teamwork','programme','名单齐全是否等于许可齐全？','clip',[['原编排','每名成员都有同一展示任务'],['确认清单','一位成员对应条目尚未获确认']], '成员、动作、角色与已确认范围逐项对照。名单不能替代教师确认记录。');
  video('pe.dragon-dance-level-3-practice','dragon-space','转向更快，路线也更宽了吗？','dragon',[['原场记录','原路线的转向时点已标出'],['第二轮','加宽路线后另记转向用时']], '先统一路线宽度和信号，再比较响应与队形。窄场资料不能照用加宽场地的转向安排。');

  // Visual timing strips only. A dot marks one recorded event, never audio.
  const dots=(y,count,v,c=teal)=>r(count,i=>d(102+i*32,y,10,v.includes(i+1)?c:paper,ink,1));
  const sync=(id,key,title,task,a,z,start,why,ref=4)=>add(id,key,title,task+' 移动金色时间点，与上行对齐。',[R(z+'拍点',1,8,start,'拍')],v=>[
    r(8,i=>t(102+i*32,28,i+1,ink,14))+b(87+(ref-1)*32,36,30,99,mint,7)+t(47,64,a)+t(47,118,z)+
    dots(59,8,[ref],jade)+dots(113,8,[v],ochre)+grip(102+(v-1)*32,113,0,32)+
    band(v===ref?'两项都在第 '+v+' 拍':z+(v<ref?'早':'晚')+Math.abs(v-ref)+' 拍'),
    a+'第 '+ref+' 拍，'+z+'第 '+v+' 拍。',why]);
  sync('pe.respect-space-and-respond-to-a-shared-beat','group-stop','大家在同一拍停住了吗？','每个人有自己的小垫。全组约定第 4 拍停。','全组','小青',5,'同一拍点有助于同步。换成展开手臂的镜像展示，还要另外观察每个人所占空间。');
  sync('pe.rhythm-aerobics-level-2-practice','arm-leg','同拍下的步法与手臂','约定换步和手臂动作同时出现。','换步','手臂',3,'两项同拍是配合证据之一。连续段落的流畅程度和队形是否重叠还要分别观察。');
  sync('pe.rhythm-aerobics-level-2-officiating','overtime','结束后多出一次动作','本次正式展示在第 7 拍共同结束。下一拍仍有动作应单独留下记录。','全组停','两人停',8,'按共同起始拍核对可见的结束时刻。不能把其他场次的彩排片段当成正式录像。',7);
  sync('pe.changquan-level-2-practice','slow-step','慢动作能代替稳定性记录吗？','观察缓慢换步的约定停点，另把是否晃动记在控制栏。','换步','停稳',6,'到达拍点与站位稳定是两项要求。时间图只能说明时点，不能证明身体没有晃动。');
  sync('pe.rope-skipping-level-2-practice','rope-beat','起跳与摇绳的记录对上了吗？','本例按录像里的两个标记对照，未规定真实动作的技术时序。','起跳标','绳路标',5,'同一段中先对齐起止，再观察各周期两项的相对时点。有效次数和轮换情况独立记录。');
  sync('pe.lion-dance-level-2-match-head-and-tail-to-a-shared-cue','lion-command','狮头和狮尾看到同一信号了吗？','约定在第 4 拍共同响应转向信号。','狮头','狮尾',6,'记录两人看到的方向标志和共同起止。若后方标志不可见，只看到一人的响应不足以判断全组。');
  sync('pe.lion-dance-level-2-separate-visible-steps-from-a-costume-impression','lion-stop','两人的停止点能一起核对吗？','模拟两人都入镜的记录，比较共同停止时刻。','狮头','狮尾',3,'服装外观和共同停点是不同信息。还要看实际结束位置，若只见狮头便要保留狮尾记录待核。');
  sync('pe.check-coordination-at-the-transition-between-movements','arm-lag','从哪一个连接开始失步？','示例里手臂和脚步都能单独完成，合在一起后手臂晚两拍。','脚开始','手开始',6,'定位两项的起始差，不能直接说手臂动作不会做。复查要用相同的连续组合。');
  sync('pe.rhythm-aerobics-level-3-practice','outer-step','外圈回位比内圈晚多久？','直行段一致，换向段分开跟踪内外圈。这一段内圈回位记录在第 6 拍。','内圈','外圈',7,'把失步定位在换向衔接处，并记人数与路线变化。不能从三段直行合拍推出转向也合拍。',6);
  sync('pe.changquan-level-3-practice','fist-beat','落脚到位等于手脚同时到位吗？','位置卡显示落脚符合要求，再对照两项完成时刻。','脚到位','手完成',6,'位置和同步分开登记。若场地缩小，保留原路线与新路线差异，不能只按动作幅度比较。');
  sync('pe.lion-dance-level-3-keep-paired-turns-on-the-same-phrase','turn-together','第四拍转向，两人的证据怎样看？','课堂展示记录约定第 4 拍转向。比较两位同伴的转向时刻。','狮头','狮尾',5,'转向的拍点、转后方向和搭档间距都要记录。分析落后原因时只改准备拍或路线中的一项。');
  sync('pe.rhythm-aerobics-level-4-officiating','record-lag','录制延迟会改变同步判断吗？','固定画面里的动作时点，移动记录中的参照点。纸面示例不播放声音。','动作','参照点',3,'对照同一时刻校准记录后，再谈动作是否同步。换位可见并不代表镜头遮住的几拍也已完成。');
  const blocks=(id,key,title,total,start,why)=>add(id,key,title,'每排小点代表一个八拍，绿色是有记录的段落。拖动已记录的段数，分别算出已写和缺少的拍数。',[R('已记录段数',1,total,start)],n=>{
    const h=total<=8?27:15;
    return [r(total,i=>at(32+i%2*164,21+(i>>1)*h,note(7,4,i+1)+r(8,j=>d(30+j*15,0,5.4,i<n?jade:paper,i<n?jade:'#8caaa7'))))+
      t(180,149,'已写 '+n*8+' 拍　缺 '+(total-n)*8+' 拍',ink,15)+rail(0,n,1,total),
      total+' 个八拍共 '+total*8+' 拍。'+why[0],why[1]];
  });
  blocks('pe.rhythm-aerobics-level-2-technique','four-eights','四段一共有几拍？',4,3,['分别核对步法和上肢开始的拍点。','4×8＝32 拍。脚步已跟拍而手臂总晚两拍时，要在换步处比对两行记录。']);
  blocks('pe.rhythm-aerobics-level-3-technique','eight-eights','只写七个八拍够不够？',8,7,['每段第一个点对应起拍。','7×8＝56，离完整的 64 拍还差 8 拍。换位结束和下一段上肢起拍要分别标出。']);
  blocks('pe.rhythm-aerobics-level-4-technique','sixteen-eights','已核八段，离完整成套还差多少？',16,8,['灰色空点只表示未登记。','8 段共 64 拍。16 段应有 128 拍。段数之外还要分别核对动作种类、队形与衔接。']);
  add('pe.rope-skipping-level-3-technique','pass-count','一次起跳中能记两次过绳吗？','每条拱线只代表一个起跳周期。小竖线标出周期中的过绳事件。',[R('起跳周期',1,4,2),C('每周期',['一次过绳','两次过绳'],1)],(n,k)=>[
    r(n,i=>at(25+i*79,105,p('M0 0Q34-130 68 0','none',jade,3)+r(k+1,j=>l(34+(j-k*.5)*20,-39,34+(j-k*.5)*20,6,ochre,4))))+
      t(180,139,'起跳 '+n+' 次　过绳 '+n*(k+1)+' 次',ink,16)+rail(0,n,1,4),
    '每个拱形对应一次起跳。','双摇对应一次起跳内两次过绳。多人项目还需核对各自角色与换位时点。']);
  stages('pe.rope-skipping-level-2-technique','rope-roles','绳区里有几种角色？','每个圆点标一种分工。按同一时刻观察谁在摇绳、谁参与跳绳。',['单人','两人','多人'],
    v=>panel(13,10,334,140,sky)+p('M52 98Q177 -43 308 98','none',ochre,4)+(v===0?tag(180,100,'同一人摇与跳',ink,145):v===1?
      player(72,98,'摇')+player(223,94,'跳',jade):player(51,98,'摇')+player(308,98,'摇')+player(148,96,'跳',jade)+player(210,96,'跳',jade)),
    ['同一人承担两项。','两人之间有角色分工。','多人共享节奏，位置与衔接都要记录。'],'同样人数也能有不同角色。把参与者、绳路和起止信号一起核对。');
  add('pe.gym-level-2-training-log','minutes','三条时长记录里有几条达到半小时？','只核对既有的三次记录。中间一次原为 28 分钟，拖动它与题设 30 分钟门槛对比。',[R('第二次时长',25,35,28,'分钟')],v=>{
    const a=[31,v,33];
    return [r(3,i=>note(48,39+39*i,'第 '+(i+1)+' 次')+meter(92,24+39*i,210,a[i],35,a[i]>=30?jade:ochre)+t(326,39+39*i,a[i]))+
      l(272,11,272,139,ink,2,'4 4')+rail(0,v,25,35),'满足表中门槛的记录有 '+a.filter(n=>n>=30).length+' 次。','按每一次原始时长核对，不能用平均数代替。一次演出即使切成三个片段，仍只登记一次。'];
  });
  add('pe.relate-running-speed-to-both-step-frequency-and-step-length','footprints','每秒四步，一定比三步远吗？','两张脚印卡都记录 1 秒。甲每步半米，乙每步一米。拖动乙的步数。',[R('乙步数',1,5,3,'步')],v=>[
    r(2,j=>t(40,47+61*j,j?'乙':'甲')+l(67,42+61*j,317,42+61*j,ink,1.5)+r(j?v:4,i=>at(67+(j?50:25)*(i+1),42+61*j+(i%2?7:-7),b(-9,-5,18,10,j?teal:blue,5)+d(6,0,3,ivory))))+
    t(180,143,'同一秒　甲 2 米　乙 '+v+' 米',jade,16)+rail(0,v,1,5),
    '甲 4×0.5＝2 米，乙 '+v+'×1＝'+v+' 米。','同一时间内的前进距离同时取决于步数和每步前进距离。要把两项相乘。']);
  add('pe.sprint-level-3-technique','stride','同样十秒，步频和步幅谁变化了？','两张记录都在 10 秒内走了 20 步。甲平均一步 0.8 m，调整乙的平均步幅。',[R('乙步幅',.5,1.5,1,'m',.1)],v=>[
    r(2,j=>t(38,46+54*j,j?'乙':'甲')+r(20,i=>d(63+i*(j?v:.8)*8.8,41+54*j,3.7,j?jade:blue))+t(326,46+54*j,j?fmt(20*v):16))+
      note(180,138,'距离单位 m · 两人均为每秒 2 步')+rail(0,v,.5,1.5),'乙前进 '+fmt(20*v)+' m。','步频相同，距离差由这组记录的步幅差解释。分析各段速度还要让计时位置、距离一致。']);
  add('pe.describe-changes-in-path-tempo-and-force','path-vs-time','同样四个点，能走出不同路线吗？','切换路径和拍点间隔。路径图和下方拍点条分别记录空间与时间。',[C('路线',['直线','弯线']),C('拍点',['每拍一步','隔拍一步'])],(k,v)=>[
    panel(10,8,340,108,mint)+p(k?'M42 91Q180 -35 318 91':'M42 91H318','none',jade,3)+
      r(4,i=>{const q=i/3;return d(42+276*q,k?91-252*q*(1-q):91,10,gold,ink,1)})+dots(137,8,v?[1,3,5,7]:[1,2,3,4])+rows(['直线','弯线'],k),
    (k?'弯线':'直线')+'，相邻脚印间隔 '+(v+1)+' 拍。','只改曲直，改变的是路径。只改拍点间隔，改变的是节奏。快慢不表示力量大小。']);
  add('pe.translate-a-nature-observation-into-a-safe-movement','rain-path','把雨滴的快慢画在弯路上','假想一条弯曲小路。拖动拍点的间隔，路的形状保持不变。',[R('间隔',1,3,2,'拍')],n=>[
    panel(10,9,340,140,sky)+p('M24 94C117 40 200 155 332 88','none',jade,9)+
    r(4,i=>at(47+28*n*i,30,p('M0-13Q-15 7 0 10Q15 7 0-13Z',blue)))+rail(0,n,1,3),
    '雨滴之间相隔 '+n+' 拍，图里的小路始终是弯线。','间隔越小，雨滴出现越快。改变快慢不需要把弯路改成直线。']);
  add('pe.choose-an-expressive-movement-without-ranking-body-shapes','mirror','镜像线条怎样表现风吹树枝？','拖动偏转量，观察两条线是否仍相对中轴成镜像。这里比较线条和构图。',[R('枝条偏移',-4,4,2,'格'),C('关系',['镜像','同方向'])],(n,k)=>[
    panel(10,8,340,141,mint)+l(180,15,180,141,ink,1.4,'5 5')+r(2,i=>{
      const x=i?260:100,s=i&&!k?-1:1,y=x+10*s*n;
      return wire([[x,134],[x,92],[y,43]],jade,5)+l(y,43,y-25,23,teal,5)+l(y,43,y+20,25,teal,5)+d(y,43,9,gold,ink,1);
    })+pin(0,100+10*n,43,10)+rows(['镜像','同方向'],k,1),
    n===0?'两边都没有偏转。':k?'两侧向同一方向偏转。':'两侧与中轴等距，方向相反。','动作美可以从意图、线条和同步看出，不能用身材或难度替代构图证据。']);
  const dragon=(n,v,k)=>{
    const pos=i=>{
      const a=2*Math.PI*i/n;
      if(k===2)return [180+Math.cos(a)*(15+74*i/n),80+Math.sin(a)*(8+53*i/n)];
      if(k===1)return [180+110*Math.cos(a),80+50*Math.sin(a)];
      return [180+78*Math.sin(a)+(v?126*(i/n-.5):0),80+53*Math.sin(a*2)];
    };
    return panel(10,8,340,144,'#dfefe7')+wire(Array.from({length:n+1},(_,i)=>pos(i)),jade,2,'5 3')+
      r(8,j=>d(...pos((v===2?0:Math.round(v*n)+n-j*2)%n),8,j?j%2?orange:gold:ink,coral,1));
  };
  add('pe.dragon-dance-level-2-technique','dragon-eight','八字中心会不会前移？','淡色虚线是轨迹，黑点是龙头位置。对照原地八字和行进八字。',[C('路线',['原地','前进'])],k=>[
    dragon(80,k?.15:0,0)+rows(['原地八字','行进八字'],k),k?'中心在前移。':'两环围绕同一位置。','路线图能区分原地与行进，握法、步法和队员之间是否同向仍需其他画面。']);
  add('pe.dragon-dance-level-2-practice','dragon-circle','圆场里哪些点能看出队员间隔？','拖动时间观察同一条圆场路线。画面是平面示意，点间隔只代表相对位置。',[R('记录帧',0,10,4)],n=>[
    dragon(80,n/10,1)+rail(0,n,0,10),'关注队员间距和前后连续性。','位置图可显示圆场路线与间隔，不能直接说明躯干是否稳定，还要看相同阶段的姿态和控制记录。']);
  add('pe.dragon-dance-level-4-technique','spiral','造型定格和螺旋行进怎么区分？','点开一帧和累计路线。位置图只表示移动变化，不说明起源地。',[C('图层',['定格','累计螺旋'])],v=>[
    (v?dragon(80,.92,2):panel(10,8,340,143,mint)+r(7,j=>d(67+j*38,80+29*Math.cos(j),15,j?orange:ink)))+rows(['定格','累计螺旋'],v),
    v?'连续轨迹可见半径逐渐变化。':'只知道某时刻各节的位置。','造型要看同一时刻的龙头、龙身和龙尾。行进方式要补连续路线，地方文化解释还须有出处。']);
  video('pe.sport-sword-routine-level-2-document-the-visible-start-and-finish','sword-start','后半段能说明是否按口令开始吗？','clip',[['片尾','最后站位可见，开始未拍到'],['来源卡','只有活动名，缺少日期和起止资料']], '核实同场、日期和来源，再找覆盖开始信号的画面。不能凭结束动作补写开始。');
  video('pe.changquan-level-4-officiating','fist-proof','两份落脚记录不一致','marks',[['记录甲','记为在线上'],['记录乙','记为偏离线，另有片尾遮挡']], '对同一时点和同一条标线复查，依据事先公布的栏目记分。总分不能替代缺失的结尾。');
  video('pe.gym-level-4-training-log','known-source','完整回放与三秒剪辑怎么选？','clip',[['有出处','回放与赛事规则能相互对照'],['无出处','三秒剪辑缺少比赛与时间信息']], '介绍项目应先用可核实的规则与回放，区分竞赛展示与获准的课堂内容。');
  video('pe.dragon-dance-level-3-technique','dragon-link','龙头已经转向，后两节呢？','dragon',[['龙头','转向时点清楚'],['后两节','两节走向不同，在同一处脱节']], '核对邻位、换把和前后各节的先后时刻。不能只看龙头就断言全队形成连续曲线。');
  video('pe.dragon-dance-level-4-practice','dragon-load','两件道具重量不同，能比衔接吗？','dragon',[['组甲','记录原道具和转接拍点'],['组乙','道具重量不同，另加进场方向']], '按同道具、同节奏和同路线比较，交叉点与转接时差分别记录。');
  video('pe.alpine-ski-level-4-technique','visibility','路线图清楚，录像里的标志呢？','ski',[['练习区','规定标志可以辨认'],['教学区','有一个关键标志被遮住']], '两份资料的区域和可见条件不同。不能按旧路线推定新区域已核准或已完成。');
  video('pe.speed-skating-level-4-technique','corner-drift','从起步到第一个弯道','ice',[['起步直段','位置变化稳定'],['第一次入弯','画面显示偏离指定线']], '定位在直段转入弯段的连接。团队展示还要逐帧观察弯段间隔。');
  video('pe.sprint-level-4-practice','sprint-whole','十米证据能覆盖全程吗？','start',[['前十米','只记录同样起跑的首段'],['后段','缺少全程分段与接力交接区事实']], '保持速度要看同一任务的全程分段。团队接力另查交接条件，不能仅加个人分段成绩。');
  video('pe.changquan-level-3-technique','paired-form','动作卡多了一位搭档','clip',[['单人卡','只标一人的起点和停点'],['双人卡','需对齐两位同伴的口令和已确认范围']], '双人展示需核实双方共同信号和许可。临时换人时不能沿用未确认的末段。');
  video('pe.low-horizontal-bar-level-3-technique','bar-marker','两份单杠展示的共同片段','bar',[['片段甲','开始记录为支撑，结束卡为甲'],['片段乙','开始同为支撑，结束卡为乙']], '两份记录共同的是起始支撑，分歧在后续结束方式。不同下法不能互相替作完成证据。');
  video('pe.low-horizontal-bar-level-4-technique','bar-link','怎样核对中间和结束是否连续？','bar',[['中间栏','写有支撑状态与方向'],['结束栏','只列完成结果，缺转换画面']], '要核对支撑和方向变化的连续证据。新组合和不同成员的许可条件分别登记。');
  video('pe.low-horizontal-bar-level-2-practice','bar-order','单项稳定与离场信号分开记','bar',[['展示中','能见上肢和躯干的共同稳定'],['结束时','上一位尚未离开，未见开始信号']], '身体控制是动作证据，离开区域与教师信号属于轮换条件，两者不能互相代替。');
  video('pe.floor-acrobatics-level-2-practice','mat-move','垫上转向与下一轮换位','mat',[['组合片段','转向后是否稳住可见'],['场区记录','前一位仍在原垫位']], '垫位和方向固定后再比较转向控制。是否已腾空场区须另按轮换记录核对。');
  video('pe.changquan-level-2-technique','boxing-card','手型和脚下落点各看什么？','marks',[['手型栏','描述手的外形，未列脚步'],['步型栏','记录落脚、方向和位置']], '核手型要看手的形状。加入转向后要留新旧方向和起止信息，不能只改名称。');
  video('pe.basketball-level-3-practice','dribble-sign','三人都控住球，回防也及时吗？','basket',[['个人记录','换手后可继续控球'],['全队记录','末段回防常晚于对方推进']], '控球延续与三人回防是两个观察目标。分别跟踪换手后的控球结果与团队转换时点。');
  video('pe.breaststroke-level-2-practice','float-notes','水中展示的三个观察栏','lane',[['早段','分别标注浮体与位移'],['后段','记录恢复姿态，泳道条件另列']], '核对身体位置和平衡变化，用同一区域和辅助条件。不能用时长代替恢复姿态。');
  video('pe.distinguish-martial-arts-etiquette-from-unapproved-contact','watch-zone','观看区和展示区的界线','seat',[['区域图','观众站位在规定线外'],['展示记录','教师示范有明确起止信号']], '课堂观察与展示是两种角色。候场不等于得到示范或接触任务许可。');
  video('pe.gym-level-2-safe-teamwork','mat-clear','上一组离开了吗？','mat',[['器械栏','垫面接缝尚未确认'],['场区栏','前一组仍在垫区']], '器械核查、场区清空和教师口令分别记录。轮次名单不能代替确认。');

  const mapBase=()=>b(8,7,344,148,'#d9ebce',10)+r(6,i=>l(43+i*52,9,43+i*52,152,'#b6d5ba',1))+
    r(4,i=>l(11,27+i*36,349,27+i*36,'#b6d5ba',1));
  const tree=(x,y)=>at(x,y,b(-2,0,4,14,ochre,1)+d(0,-8,12,jade)+d(-5,-13,8,teal));
  const flag=(x,y,s)=>l(x,y-17,x,y+15,ink,2)+b(x,y-17,26,22,paper,1,coral,1)+t(x+13,y-1,s,coral,13);
  const grid=(v,k=0)=>{
    const cells=[1,2,5,8,9],sel=cells[v];
    return r(9,i=>{
      const x=77+63*(i%3),y=32+47*Math.floor(i/3),n=i+1;
      return b(x-27,y-21,54,42,(k===n?'#eead93':sel===n?gold:cells.includes(n)?mint:paper),6,ink,1)+t(x,y+5,n);
    })+labels(['路线卡','1 → 2 → 5','8 → 9'],283);
  };
  const trail=[[45,113],[117,55],[200,100],[273,44],[319,87]];
  const trackArt=(k,short=false)=>mapBase()+wire(short?[trail[0],trail[4]]:trail,blue,3,'6 3')+r(3,i=>flag(...trail[i+1],i+1))+
    player(...trail[0],'起')+target(...trail[4])+ball(...trail[k],10);
  timeline('pe.select-a-locomotor-action-for-a-route','walk-turn','路线分成哪两段？','看老师的路线卡，圆点、方框和圆圈代表三个位置。',['从圆点开始','第一段沿直线到拐角方框','第二段转向圆圈，目标位置改变'],
    i=>mapBase()+wire([[53,112],[240,112],[240,40]],blue,4,'6 4')+d(53,112,15,mint,ink)+b(223,95,34,34,warm,3,ink)+target(240,40)+
      player(...[[53,112],[240,112],[240,40]][i],'位'),
    '两段都改变了位置，方式和方向可以不同。路线图只表示任务顺序，拐角是否已经空出要另查。');
  add('pe.sequence-safe-movements-in-a-team-obstacle-game','relay-sign','两面标志换位以后','原卡按 1、2 顺序登记，点选调换后的场地。拖动记录点追踪经过顺序。',[R('记录位置',1,4,2),C('场地',['原图','调换'])],(n,k)=>{
    const a=[trail[0],trail[1],trail[3],trail[4]];
    return [mapBase()+wire(a,ink,3,'5 4')+r(2,i=>flag(...a[i+1],k?2-i:i+1))+ball(...a[n-1],9)+rail(0,n,1,4),
      k?'原路径依次遇到 2、1，已与原卡不同。':'原路径依次遇到 1、2。','场地图和路线卡要使用同一版本。核对起止信号、经过顺序及交接位置后再登记。'];
  });
  stages('pe.orienteering-level-2-technique','bench','两棵树旁，哪处有长椅？','简图图例中绿色为树，棕色长条为长椅，斜纹表示关闭。点开图层核对。',['地物','检查点','关闭信息'],
    i=>mapBase()+tree(104,58)+tree(270,61)+b(218,67,39,9,ochre,2)+l(225,76,225,84,ink,3)+l(252,76,252,84,ink,3)+
      player(52,116,'起')+(i?target(235,99):'')+(i===2?b(137,84,46,58,'#e9987090',4)+r(5,j=>l(138,92+j*10,182,82+j*10,coral,2)):''),
    ['有两处相似树形。','只有右侧的树与椅子同时对应。','图上另有后续关闭信息。'],'先核图例，再用成对地物定位。原图不能推翻最新开放信息，换线需以教师确认的版本为准。');
  stages('pe.orienteering-level-3-technique','fork','路程和转折次数怎样分开比较？','两条图线只表示岔路和参照点，不按长度比例绘制。切换模拟记录。',['240 m','280 m','合看'],
    k=>mapBase()+tree(255,57)+tree(320,61)+(k!==1?wire([[42,107],[107,42],[194,122],[284,84]],blue,3):'')+
      (k?wire([[42,107],[284,84]],jade,3):'')+target(284,84)+flag(107,42,'叉')+player(42,107,'起'),
    ['短路线在示意段有两处转折。','长路线在示意段没有转折。','两条路线经过的地标和转折不同。'],'进点前先认可靠的岔路参照。比较要同时记录距离、转折、停读和错点，较短不必然用时更少。');
  timeline('pe.orienteering-level-3-practice','nine-grid','更快却走错一格','按 1、2、5、8、9 观察路线卡。红格是另一组的错点。',['起点第 1 格','到第 2 格','应为 5，另一组记成了 6','核对第 8 格','两组都到终点，但中段不同'],
    i=>grid(i,i>=2?6:0),'终点相同，不能说明全程都正确。先核每个必到格，再按课堂规定比较用时。');
  stages('pe.orienteering-level-3-officiating','map-version','两张九宫格地图版本一致吗？','档案要求经过第 5 格。切换原版和缺标的地图，查看终点画面能否补足信息。',['原版','缺标','仅终点'],
    v=>grid(4)+(v===1?b(114,57,52,43,paper,5):v===2?blackout(29,9,138,139,false)+blackout(170,10,60,90,false):''),
    ['路线卡与地图都有第 5 格。','该地图第 5 格未标记。','只看见最后到达。'],'先核地图版本与必到点。缺标记录不能直接按另一版路线判漏点，终点画面也不能证明路线更合理。');
  add('pe.orienteering-level-2-officiating','checkpoints','用时相同，完成记录也相同吗？','两人都记为 35 秒。甲按序到达三点，修改乙的打卡记录。',[C('乙漏点',['无','第 1 点','第 2 点','第 3 点'],2)],k=>[
    mapBase()+wire(trail.filter((a,i)=>!k||i!==k),blue,3)+r(3,i=>flag(...trail[i+1],i+1)+
      (i+1===k?d(...trail[i+1],22,'none',coral,3):''))+player(...trail[0],'起')+target(...trail[4])+rows(['全到','缺 1','缺 2','缺 3'],k),
    k?'乙的必到点未齐。':'两人都满足本例的到点要求。','先按班规核对必到点，只有符合完成条件的记录才进入本组用时比较。']);
  stages('pe.use-terrain-and-conservation-limits-to-review-an-outdoor-route','protected','最短线是否经过封闭区域？','纸面地图上斜纹为封闭护坡，绿色折线为已批准步道。比较两条虚拟路径。',['近路','步道','叠加'],
    i=>mapBase()+b(126,48,104,90,'#f9cb9c',6)+r(8,j=>l(132+j*11,127,146+j*11,56,coral,2))+
      (i!==1?wire([[44,96],[318,96]],coral,4,'6 4'):'')+(i?wire([[44,96],[83,30],[264,30],[318,96]],jade,4):'')+
      player(44,96,'起')+target(318,96),
    ['短线穿过封闭护坡。','折线留在此图批准的步道范围。','距离优势不能改变开放条件。'],'核对路线许可优先于距离。现场关闭通知与旧图不符时，保留变更记录并交教师确认。');
  timeline('pe.orienteering-level-4-technique','fix-position','哪一段需要重新核对位置？','纸面定向记录从清楚的地物走向相似岔路。',['起点附近有明确标记','直段与记录一致','多个相似岔路，定位信息不足','目标附近的树与旧图不符'],
    i=>mapBase()+wire([[40,115],[137,115],[216,71],[310,71]],ink,3)+wire([[216,71],[276,32]],ink,3)+wire([[216,71],[276,120]],ink,3)+
      tree(291,38)+tree(295,132)+flag(50,83,'A')+ball(...[[40,115],[137,115],[216,71],[310,71]][i],11),
    '区分清楚直段和岔路的读图需求。地物不符时把位置标为待核，不能自行穿越未开放区域。');
  stages('pe.snorkelling-level-4-use-a-boundary-map-to-review-a-surface-route','buoys','浮标看不见，原图还能照用吗？','课堂纸面模拟。红块标关闭区，黄色圆点表示记录里可见的浮标。',['原线','绕开关闭区','浮标缺失'],
    k=>panel(10,8,340,143,pool)+b(127,56,108,80,'#e9a995',5)+t(181,107,'关闭区',ink)+
      wire(k?[[319,79],[267,33],[91,33],[36,79]]:[[319,79],[36,79]],k?jade:coral,3,'6 4')+
      player(319,79,'起')+player(36,79,'返',jade)+d(267,33,11,gold,ink,1)+(k===2?d(91,33,11,'none',ink,2):d(91,33,11,gold,ink,1)),
    ['直线穿过关闭区。','图示经过两枚已标出的浮标。','第二枚浮标在当前记录里不可见。'],'更新图要同时保留范围、可见参照和集合点。已失去参照的旧图须重新核定，不能沿用其结论。');
  timeline('pe.orienteering-level-4-practice','map-stops','整场时间里有多少读图停点？','沿同一张模拟地图查看相邻记录，注意跑动、读图与打卡是三种信息。',['起点时刻','第一岔口停读','按序打卡','第二岔口读图','到达并核对全部卡点'],
    i=>trackArt(i),'同路线减少一次停读要连同错点、用时和感受记录。若路线封闭后重排，另立版本，不能合并原成绩。');
  const slalom=(spread,skip,v=1,straight=false)=>{
    const pts=[[29,84],...Array.from({length:4},(_,i)=>[180+(i-1.5)*spread,straight||skip===i?84:i%2?120:42]),[331,84]];
    return panel(10,8,340,143,sky)+wire(pts,blue,3,'5 4')+r(4,i=>cone(pts[i+1][0],84))+
      ball(...pts[v],10)+(skip>=0?d(pts[skip+1][0],84,20,'none',coral,2):'');
  };
  add('pe.roller-skating-level-3-practice','marker-spacing','碰标少了，标距有没有改变？','横向拖动最右标志，查看两轮模拟标距。原轮相邻标志间隔 50 图格。',[R('标距',40,80,70,'图格',5)],n=>[
    slalom(n,-1)+pin(0,180+1.5*n,84,1.5)+band(n===50?'与原轮同标距':'与原轮相差 '+sign(n-50)+' 图格'),
    '新一轮标距为 '+n+' 图格。','标距改变可能影响绕标难度。按同标距、同起止与相同有效条件核对碰标和连贯性。']);
  add('pe.roller-skating-level-2-practice','slalom-control','用时相同，哪次碰到标志？','点选一条模拟记录，红圈标出接触标志的位置，时长都记 12 秒。',[C('档案',['无碰标','第二标','第四标'])],v=>[
    slalom(73,[-1,1,3][v],v?2*v:5)+rows(['无碰标','第二标','第四标'],v),
    v?'用时不变，但记录出现碰标。':'本次轨迹经过全部标志，未标出碰标。','观察稳定控制要同时记标距、碰标、越线及停止情况，秒数不能替代动作质量。']);
  stages('pe.separate-controlled-direction-change-from-straight-running','agility','直线加速与绕标有什么区别？','蓝线是轨迹。切换直行、完整绕标和漏掉末标的记录。',['直线','绕标','末标遗漏'],
    v=>slalom(69,v===2?3:-1,5,v===0),
    ['直线没有多次变向。','需要连续改变方向。','最后一次变向未完成。'],'多次变向还要核对控制与标志次序。时间短但漏标，不代表完整任务完成得更好。');
  timeline('pe.roller-skating-level-3-technique','skate-order','稳定段和经过标志的先后','用光点定位同一份课堂图。图线只表示路径，支撑信息来自观察卡。',['起点卡片标为稳定段','记录一处支撑改变','记录绕过下一标志','新增标志所在段','末段支撑再次变化','完成顺序复核'],
    i=>slalom(65,-1,i),'把稳定滑行、交叉变化和绕标位置分开写。增加标志后，原来的标距、路线和通过次序都要重新核对。');
  stages('pe.roller-skating-level-4-technique','skate-route','同样叫滑行，观察对象相同吗？','分别对照直段、反复换向和新增标志档案。',['直段','换向','新增标志'],
    i=>slalom(i===2?52:71,i===2?2:-1,3,i===0),
    ['直段记录支撑保持。','反复改变方向，另记路线控制。','新增处须查课堂许可。'],'单脚支撑时段与变向穿标是不同观察项。原组合许可不覆盖未经核定的新设置。');
  const oval=(i,show=true)=>{
    const positions=[[89,32],[184,32],[284,37],[319,80],[278,130],[184,130],[84,130],[40,82]];
    return panel(7,8,346,145,pool)+b(41,31,278,100,'none',50,paper,4)+
      b(73,54,215,54,'none',27,paper,2)+r(8,j=>d(...positions[j],4,j<=i?blue:paper))+
      (show&&i===3?arrow([303,80],[339,80],coral):'')+ball(...positions[i],8);
  };
  timeline('pe.speed-skating-level-3-technique','ice-straight','是哪一段离开了指定线？','对照冰场示意，红箭头标记偏离记录。',['直道开始','直段保持位置','进入弯段','偏离发生在弯段','后一个直段开始'],
    i=>oval(i),'直段正常不能替代弯段控制证据。增加接力后，还应核对队友位置、交接区和时点。');
  timeline('pe.speed-skating-level-2-practice','ice-stop','从 A 到 B 以后还有一项记录','纸面轨迹显示位置，停稳与否由终点记录卡说明。',['从 A 点开始','直段方向保持','抵达标记 B','到达后进入指定区','终点记录为受控停止'],
    i=>oval(i,false)+t(88,68,'A')+t(265,69,'B')+(i>=3?b(223,111,97,35,'none',5,jade,3):''),
    '到达和在指定范围内停稳是两条观察记录。还要另列等待区版本与轮换条件。');
  stages('pe.alpine-ski-level-2-officiating','turn-before','是在蓝色标志之前转向吗？','按本次课堂记录，蓝线为转向参照。切换路线和镜头。',['提前','经过后','切走'],
    k=>panel(11,9,338,140,sky)+l(186,17,186,142,blue,4)+wire([[34,111],[k?207:104,111],[310,35]],jade,4)+
      (k===2?blackout(182,18,158,119):''),
    ['路径在蓝线前已转向。','记录先过线再转向。','后半段没有证据。'],'按公布的标志次序记录。画面切走，只能描述已见路段，不能补写完整赛果。');
  stages('pe.alpine-ski-level-2-practice','stop-area','停止区变小，记录能合在一起吗？','同一停点，切换展示区大小。观察位置条件如何影响判读。',['原区','缩小后'],
    v=>panel(12,10,336,139,sky)+wire([[33,43],[149,114],[283,67]],blue,3)+b(239,30,v?35:85,97,'#b7e7d6aa',3,jade,2)+ball(283,67),
    ['原图停点在范围内。','点没动，停止区缩小后位置在外。'],'确认平衡和停止控制还要查动作记录。改变目标区域会改变任务条件，须分组比较。');
  video('pe.alpine-ski-level-3-technique','snow-surface','同样的终点，地面条件换了吗？','ski',[['原任务','平地直段记录较稳定'],['新任务','坡面和指定停止区均有变化']], '区分前行、转向和停止，按各自场区规定核对。转向后进区困难不能用前段直行表现代替。');
  video('pe.alpine-ski-level-3-practice','snow-gap','坡度相同，门距也相同吗？','ski',[['第一轮','已登记坡面与间隔'],['第二轮','坡面相同，标志间隔不同']], '按同样门距和转向要求复核。规则中的停止信号另行记录。');

  // Playing-area diagrams follow the stated task rules. Markers are schematic.
  add('pe.football-level-2-officiating','whole-ball','足球整颗过线了吗？','白线为边界，竖虚线标外缘。左右拖球，查看最靠场内的一点。每格 4 个图上单位。',[R('球心相对外缘',-8,8,3,'格')],n=>{
    const x=214+4*n;
    return [b(12,8,336,144,grass,8)+b(214,8,134,144,'#bcd9d8',4)+b(201,8,13,144,paper,0)+l(214,9,214,151,ink,1.5,'4 4')+
      t(68,34,'场内')+t(298,34,'场外')+d(x,82,20,paper,ink,1.5)+p('M'+x+' 73l9 7 -3 10 -12 0 -3 -10Z',ink)+
      d(x-20,82,4,coral)+pin(0,x,82,4)+band(n>5?'球整体已越过外缘':n===5?'球仍与边线接触':'球尚未整体出界'),
      '红点标示靠场内一侧的球缘。球半径为 5 格。','本场规定球整体越线才出界。球心超过外缘 5 格时仍相切，必须大于 5 格。'];
  });
  add('pe.tennis-level-3-distinguish-a-service-box-from-a-rally-target','serve-diagonal','网球第一落点在斜对角区吗？','发球者在左方，面对球网站在自己的右半区。拖动右方首次弹地点，切换发球和相持。',[R('纵向位置',-3,3,2),C('阶段',['发球','相持'])],(n,k)=>{
    const y=80+14*n;
    return [field('tennis')+b(183,32,95,47,k?'none':'#fff1aaae',1)+player(40,108,'发',blue)+arrow([60,109],[218,y],ink,'6 4')+ball(237,y,10)+pin(0,237,y,14,true)+rows(['发球','相持'],k,1),
      k?'相持球不按斜对角发球格判断。':n<0?'落在斜对角发球格。':n===0?'首次弹地点在中央发球线上。':'同侧直线落点未进入斜对角格。',
      '先确认回合阶段。发球核对斜对角发球区，压该区边线算入区。相持中的同一位置要按该回合适用的场地线判断。'];
  });
  stages('pe.tennis-level-3-change-rally-direction-with-time-to-recover','return-time','直线或斜线，下一拍来得及吗？','左侧为回球者。对照两条球路线及击球后停在边区的画面。',['直线','斜线','下次来球'],
    i=>field('tennis')+player(44,119,'回')+arrow(i===2?[300,41]:[61,118],i===2?[54,41]:[300,i?42:118],blue,'6 4')+
      (i===2?target(53,40):ball(300,i?42:118)),
    ['本次落向同侧。','本次换到对角。','下一球到另一侧，回位记录仍在原边缘。'],'比较同样来球和起始位置下的落点、回位时间与后续接球率。单次落点不能证明某条路线始终更好。');
  stages('pe.badminton-level-3-alternate-depth-with-recovery-to-a-base','deep-short','网前到后场的空档','对手位于网前。切换后场落区与后续回位情况。',['近网','后场','未回位'],
    i=>field('badminton')+player(206,56,'对',coral)+player(54,110,'回')+target(i?305:215,110)+arrow([77,110],[i?284:195,110],blue)+
      (i===2?target(115,43,ochre)+arrow([276,81],[132,47],coral,'5 5'):''),
    ['近网目标与对手位置较近。','后场空档更明显。','下一来球已到前区，回球者仍留在后面。'],'题设稳定且对手靠前时，后场是可以分析的落区。再记录回位时刻，区分落区问题与回位延迟。');
  add('pe.volleyball-level-3-maintain-a-rotation-and-a-service-record','rotate','赢下这一球，就一定轮转吗？','本方赢下本回合。选择原来的发球权，比较前后两个时点。本图球网在上。',[C('原发球方',['本方','对方']),C('时点',['此前','此后'],1)],(k,v)=>{
    const rotate=k&&v,points=[[83,42],[180,42],[277,42],[277,120],[180,120],[83,120]];
    return [b(13,8,334,141,warm,7)+l(29,17,331,17,ink,4)+l(29,78,331,78,paper,2)+r(6,i=>player(...points[(i+Number(rotate))%6],i+1,i===2?jade:blue))+
      (rotate?arrow([301,49],[301,112],jade):'')+tag(180,79,v?'此后':'此前',ink,70)+rows(['原本方发球','原对方发球'],k),
      rotate?'本方从接发变为发球，按班规轮转。':v?'本方保有发球权，站位表不动。':'先核对旧站位与发球权。','本例先看发球权是否从对方转入。仅本方发球并再得分不触发轮转。标号表示队员，非场上位置编号。'];
  });
  add('pe.volleyball-level-4-audit-a-block-and-three-team-hits','block-count','拦网触球算第几击？','根据题中正式室内排球规则。切换网口记录，拖动后续击球数。这里只核击球计数。',[C('网口',['合法拦网','普通击球','未拍到']),R('后续击球',1,3,3)],(k,n)=>[
    field('volley')+r(n,i=>player(...[[108,45],[50,94],[124,123]][i],i+1,blue))+
      (k===2?blackout(148,22,105,103):ball(169,76,11)+tag(260,79,k?'计入 1 次':'拦网不计',ink,106))+rail(1,n,1,3),
    k===2?'首触性质未知，不能直接判四击。':'队内计数 '+k+'＋'+n+'＝'+(k+n)+'。','合法拦网接触不占队内三次击球。普通击球须计入，关键画面缺失则补查网口证据。']);
  add('pe.table-tennis-level-4-officiating','same-side','双打里同一方连续两板是谁打的？','示例规定同方队员交替回击。切换甲方第二次出手的队员，再拖动时间找到本方两次击球。',[C('甲方第二板',['同一人','换搭档']),R('回合触球序号',1,4,3)],(k,n)=>{
    const pos=[[50,40],[298,110],k?[52,116]:[50,40],[306,44]];
    return [field('table')+player(50,40,'甲')+player(52,116,'乙',jade)+player(298,110,'丙',coral)+player(306,44,'丁',coral)+
      d(...pos[n-1],21,'none',ochre,3)+wire(pos.slice(0,n),ink,1.7,'5 3')+rail(1,n,1,4),
      '当前依次为 '+['甲','丙',k?'乙':'甲','丁'].slice(0,n).join('、')+'。',n<3?'还没看到本方第二次触球。':k?'甲和乙先后完成本方两次触球，符合该项次序要求。':'中间虽有对方击球，但本方连续两次都是甲，不符合本课的交替要求。'];
  });
  timeline('pe.football-level-2-technique','soccer-sequence','地滚球从接到传','球门方向有标志阻挡，右上方有接应者。按回合记录辨认每段的目标。',['地滚球向蓝方来到','第一触球后球留在附近','折线移动中仍控有球','球转到已有接应的伙伴附近'],
    i=>field()+player(i<2?99:174,97,'甲')+player(289,39,'乙',jade)+cone(248,104)+
      wire([[33,99],[107,115],[183,83],[278,59]].slice(0,i+1),ink,2,'6 4')+ball(...[[33,99],[107,115],[183,83],[278,59]][i]),
    '先接控，再观察运球后能否继续传给伙伴。进球路线受阻时，应比较可见的接应方向。');
  timeline('pe.basketball-level-2-technique','team-pass','篮球在自己附近，还是交给同伴？','画面记录直行受阻和侧向接应。只按球与队员的位置关系辨认目的。',['球在甲的控制范围','沿原方向移动，前方受阻','球离开甲，转向侧翼','乙接到球'],
    i=>field('basket')+player(95,88,'甲')+player(260,41,'乙',jade)+cone(201,91)+
      (i>1?arrow([120,80],[230,43],jade):'')+ball(...[[73,63],[131,91],[179,63],[246,59]][i]),
    '让同伴接到球是传球目标。控球时随人移动和离手后转给同伴是两段不同的记录。');
  stages('pe.match-throw-catch-and-dribble-to-ball-control','ball-state','这次是接球、传球还是运球？','蓝色是被观察的同学，箭头画出球的相对方向。',['球来','球去','随人走'],
    k=>field()+player(82,78,'我')+player(275,78,'伴',jade)+(k===0?arrow([254,78],[103,78],jade):k===1?arrow([103,78],[254,78],blue):
      wire([[99,57],[116,109],[134,55],[165,109],[182,54]],ink,3))+ball([115,230,182][k],k===2?54:78),
    ['来球在我方停住，是接球。','球送向伙伴，是传球。','球随人移动，示意运球。'],'先选定观察对象。相同路线对送出球和收到球的人，表示的动作不同。');
  yDrag('pe.volleyball-level-2-read-a-pass-and-control-the-first-contact','first-touch','第一触球为伙伴留下接续位置了吗？','青色方框为约定接应区。光圈标第一触球后的去向。',(y,n)=>[
    field('volley')+b(241,53,84,55,mint,2,jade,2)+player(206,114,'一')+arrow([222,107],[269,y],blue,'4 4')+player(290,y,'球',jade),
    Math.abs(n)<=2?'落向约定接应区':'落向在接应区外',290],
    '第一触球的目标是让同伴有可继续处理的空间。落在两人之间时还应记录谁负责第一触球和谁准备接应。',3);
  stages('pe.football-level-2-practice','signal-direction','哪一次依据右侧信号调整了路线？','橙色代表方向信号。蓝色为原路线，绿色为信号后的变化。',['无信号','右标记','左标记'],
    v=>field()+wire([[180,126],[180,81]],blue,3)+arrow([180,81],[180+(v===1?98:v===2?-98:0),31],jade)+ball(180,81)+
      (v?cone(v===1?297:63,37):''),
    ['原记录只有固定方向。','出现右标记，轨迹转向右侧。','出现左标记，轨迹转向左侧。'],'处理视觉信号是新增要求。熟悉方向和双向变化应分别保留是否漏标、越线和失控的证据。');
  stages('pe.basketball-level-2-practice','turn-dribble','折返信号、换手和控球分别看','中线为折返参照，点开每段球路。两张换手图以同一参照展示。',['到线','折返','换手'],
    i=>field('basket')+wire([[46,106],[180,106],...(i?[[180,58],[73,58]]:[])],blue,3,'5 4')+
      player(i?78:180,i?58:105,'位')+ball(...[[153,105],[103,54],[53,54]][i]),
    ['到达标线，先核指令。','折返后球仍在图中右侧。','球的位置从一侧换到另一侧。'],'方向变化、球在身体哪一侧和是否持续控球要分开观察。侧向失球多时应保持相同方向和标距再比较。');
  stages('pe.table-tennis-level-3-practice','table-corner','从单打的到位变成双打交接','查看两个台角和双人都来到同一角的情境。',['右上角','右下角','两人同区'],
    v=>field('table')+target(302,v?111:41)+player(262,v?111:42,'甲')+arrow([52,81],[280,v?111:42],blue,'5 5')+
      (v===2?player(231,116,'乙',jade):''),
    ['移动目标在上方角区。','移动目标换到另一角。','两位伙伴都集中在一个角区。'],'单打比较左右到位和有效回球。双打要另查击球次序、交接时点和让出的接球空间。');
  stages('pe.football-level-3-practice','football-control','路线完成与持续控球分开看','切换一次折线记录，比较标志通过与球的位置。',['直段','折线','球离开'],
    v=>slalom(60,-1,4,v===0)+(v===2?arrow([270,120],[323,55],coral)+ball(323,55,9):''),
    ['直段未呈现连续变向。','动作路线包括左右变向。','标志通过后球偏离原控制线。'],'比较相同标距下的变向与失控次数。后段接应减少还需另查同伴位置和持续参与情况。');
  add('pe.sprint-level-2-technique','sprint-stages','起跑、加速、途中和到线','拖动时间点。示意圆点是等时间间隔下的位置，记录中的前段间距逐渐变大。',[R('记录帧',1,9,3)],n=>{
    const xs=[32,44,67,100,141,184,227,270,313];
    return [panel(10,9,340,139,'#d98e68')+r(4,i=>l(20,21+39*i,340,21+39*i,paper,1.6))+l(313,18,313,140,paper,4)+
      r(9,i=>d(xs[i],80,4,ink))+player(xs[n-1],80,'位')+t(178,48,['起点',n<=4?'前段加速':n<9?'途中':'到线'][n===1?0:1],ink)+rail(0,n,1,9),
      n===1?'标记的是起点。':n<=4?'相邻点间隔逐渐增大。':n===9?'已经到达终点参照线。':'这几段等时间内的位移接近。',
      '按信号离开后，连续几步越来越快属于加速阶段。换信号不等于路线改变，记录中要注明信号类型。'];
  });
  const jumping=i=>panel(10,9,340,142,sky)+b(19,122,320,19,warm,2)+b(120,115,36,26,mint,3,jade)+
    p('M31 105H132Q213 -28 304 105','none',blue,2.5)+r(4,j=>d(...[[60,105],[132,105],[216,39],[304,105]][j],i===j?11:5,i===j?gold:ink,ink,1.1));
  timeline('pe.long-jump-level-2-technique','jump-four','起跳与落地之间是什么？','标记只标所处阶段，不表示真实重心高度。',['前一段为助跑','到达起跳位置','空中阶段是腾空','最后为落地'],
    i=>jumping(i),'四个阶段依次为助跑、起跳、腾空、落地。任务加了助跑与起跳区后，必须额外核对起跳位置。');
  add('pe.long-jump-level-3-technique','last-mark','同样步数，起跳点会相同吗？','两组最后几步的标记数相同。左右拖动乙最后一枚脚印，观察它是否进入绿区。',[R('乙步距',4,12,7,'格')],n=>{
    const x=38+n*21;
    return [panel(10,8,340,144,warm)+b(212,18,50,120,mint,0,jade,2)+r(2,j=>r(8,i=>b(31+i*3*(j?n:10),40+58*j+i%2*8,13,7,j?blue:jade,3)))+
      pin(0,x,105,21)+band(x<212?'乙落在区前':x>262?'乙越过绿区':'乙的最后标记在区内'),
      '脚印数量相同，最后的位置仍可能有差异。','核对最后几步间隔、起始标记和起跳区。助跑距离改变后，需要在新条件下重新验证。'];
  });
  add('pe.chinese-wrestling-level-4-technique','projection','静置模型的投影落在支撑面内吗？','移动黄色重心标记，只观察竖直投影。模型是静置示意，不用于推断真实对抗动作。',[R('水平偏移',-5,5,4,'格')],n=>{
    const x=180+n*24;
    return [panel(10,8,340,144,sky)+b(108,123,144,17,jade,3)+wire([[108,122],[x,49],[252,122]],blue,2.5)+
      l(x,49,x,132,ink,2,'5 3')+d(x,132,6,orange)+ball(x,49,10)+pin(0,x,49,24)+band(Math.abs(n)<3?'投影在支撑范围内':Math.abs(n)===3?'投影在边缘':'投影在支撑范围外'),
      '绿色为支撑范围，橙点是竖直投影。','在静置简化模型的其他条件相同时，投影在支撑范围内者更具有保持稳定的条件。边界位置须单列。'];
  });
  add('pe.darts-level-4-compare-consistency-from-valid-soft-target-placements','grouping','最高分与稳定性是同一件事吗？','靶图只是记录面板，不代表真实操作。切换两组三次有效落点，另核对取消轮次。',[C('记录',['甲组','乙组']),C('取消记录',['剔除','单列旁注'])],(v,k)=>{
    const pts=v?[[112,78],[56,93],[162,46]]:[[131,62],[141,78],[123,86]];
    return [r(5,i=>d(112,80,69-13*i,[sky,blue,paper,orange,gold][i],ink,1))+pts.map(([x,y])=>d(x,y,6,jade,paper,1.7)).join('')+
      labels([v?'落点分散':'落点集中','有效 3 次',k?'另取消 1 次':'不含取消轮'],270)+rows(['甲组','乙组'],v),
      '三次有效落点'+(v?'中有一个靠近中心，其余相距较远。':'集中在相邻区域。'),'比较稳定性要看分布。取消的记录不进入实际有效试次的分母，不能算一次未命中。'];
  });
  add('pe.choose-a-target-hit-count-or-distance-for-a-throwing-record','five-attempts','五次中的命中怎样变化？','两组位置与目标相同。拖动第二次命中数，看记录能支持什么。',[R('第二次命中',0,5,3,'次')],v=>[
    r(2,i=>t(48,51+i*56,i?'第二次':'第一次')+r(5,j=>d(106+j*40,46+i*56,14,j<(i?v:2)?teal:paper,ink,1.3))+t(312,51+56*i,(i?v:2)*20+'%'))+
      rail(0,v,0,5),'命中从 2/5 变为 '+v+'/5。','相同条件下可描述命中率变化 '+sign(20*v-40)+' 个百分点。没有丈量距离，无法据此比较远近。']);
  video('pe.table-tennis-level-4-practice','rally-pairs','单打相持和双打交接','clip',[['单打记录','连续回击稳定'],['双打记录','同伴交接处多次漏球']], '比较相持应按同样来球条件记录连续有效回合。双打另按站位、次序和交接时刻核查。');
  video('pe.football-level-4-practice','possession','控球增加等于机会增加吗？','pitch',[['控球统计','调整后本方控球仍增加'],['射门记录','可用机会依然较少']], '按相同时段分别核对控球延续和进入射门机会的次数。控球时间不能替代机会记录。');
  video('pe.basketball-level-4-practice','basket-size','三对三的结论能照搬吗？','basket',[['三人场','站位记录比较稳定'],['五人场','防守保护位置常空出']], '按场地与人数分别记录转换时点。若判断个人快速发力，还需同动作同条件下的独立数据。');
  video('pe.sprint-level-4-technique','ten-metres','首段改善为何不能代表全程？','start',[['前十米','出发后用时缩短'],['终点','最后名次没有变化']], '补查中段、末段和相同赛道条件。名次还受他人表现影响，不能直接代表个人总用时。');
  video('pe.ice-hockey-level-4-audit-a-stopped-play-before-a-restart','ice-time','冰球越线与暂停，哪个在先？','ice',[['场区镜头','记录器材越过标线'],['手势镜头','看见停止信号，但两份时钟未对齐']], '先按共同参照校时。无法确认先后就分开记事实，重新开始与场区处理按当场指令。');
  video('pe.breaststroke-level-3-technique','stroke-phase','只拍到腿，能看出完整配合吗？','lane',[['可见段','只见腿部动作与前移'],['缺失段','手臂、呼吸及其连接没有资料']], '一段推进不能确认完整配合。核对要覆盖同一周期各项时序，不能对看不到的动作评分。');
  video('pe.winter-water-level-3-training-log','rink-evidence','从直道能评价弯道吗？','ice',[['直道机位','画面中只有直道'],['弯道条目','缺少同一选手进入弯段的画面']], '补齐同场弯段时点和位置证据。室内替代活动与实际场区练习也要分开归档。');
  video('pe.breaststroke-level-4-technique','rhythm-swim','能前移等于全程衔接顺畅吗？','lane',[['位移栏','同一画面显示组合后前移'],['后段栏','记录后段呼吸衔接不连续']], '分别记录位移、动作衔接和中断时刻。团队各人距离不同，不能将总成绩直接归到同一人。');
  video('pe.roller-skating-level-2-technique','stop-lane','滑行与停稳看不同时间点','ice',[['移动中','轨迹有直段和弯段'],['结束点','终点标线前停稳情况另记']], '滑停指末段受控停止。增加标志或共用停止区时，应先核对当前场地安排。');
  video('pe.low-horizontal-bar-level-2-officiating','bar-start','信号以前进入，后面顺利能抵消吗？','bar',[['信号记录','本次在允许信号前进入'],['展示画面','后续片段顺利，双手一直未拍到']], '按已公布的进入信号独立登记。握法缺少画面则待核，不用其他阶段的表现补猜。');
  video('pe.low-horizontal-bar-level-2-technique','support','支撑是准备、动作还是结束？','bar',[['图卡中段','标明双臂支住的状态'],['末段','只列获准的结束方式']], '中段标注对应支撑。准备、支撑与结束三个栏目分别核对，变更不得当成原任务已经确认。');
  video('pe.floor-acrobatics-level-3-officiating','pause','数量已齐，停顿写在哪一栏？','clip',[['动作计数','各规定动作均出现'],['衔接处','两个动作之间有较长停顿']], '停顿应记在连贯性栏目。按动作序号及对应画面注明位置，不改写已呈现的单项数量。');
  video('pe.medicine-ball-level-3-technique','object-sequence','连贯性从哪段记录看？','throw',[['准备记录','站位准备完成'],['连接记录','手臂动作与躯干变化的时点脱节']], '对照相邻阶段而非只看落点。坐姿、站姿的支撑条件不同，应分别选用相应的记录表。');
  video('pe.track-level-3-training-log','finish-proof','“直到终点”需要多长的证据？','start',[['途中片段','途中保持节奏'],['结束片段','要补同一轮直到过线的证据']], '对全程下结论应覆盖到线过程。场地更换而缩短的活动只报实际时间。');
  video('pe.verify-a-learned-motion-transfers-to-a-new-cue','transfer','熟悉地点之外的证据','pitch',[['原站点','在熟悉位置能完成接球'],['新路线','来球和规则未变，新位置仍接住']], '新情境的完成可支持一定迁移。若要判断能否保持，还需延迟后用相同规则再核实。');

  // These numerical records are illustrative inputs, not targets for a pupil.
  const race=(a,z,unit='秒',max=Math.max(a,z))=>r(2,i=>t(34,44+57*i,i?'乙':'甲')+meter(62,30+57*i,208,i?z:a,max,i?jade:blue,19)+t(311,45+57*i,(i?z:a)+unit,ink,13));
  add('pe.compare-speed-only-over-the-same-course','twenty','同样二十米，谁用时更短？','小薇用 6 秒，小路用 5 秒。拖动小路的读数比较，条形越短用时越少。',[R('小路用时',4,8,5,'秒')],v=>[
    race(6,v,'秒',8)+note(180,143,'甲 · 小薇　乙 · 小路')+rail(0,v,4,8),
    v===6?'两人用时相同。':(v<6?'小路':'小薇')+'用时更短。','比较同一段的用时，要保证起终点相同。树边与操场线若距离未知，不能直接据用时判断谁更快。']);
  add('pe.isolate-course-segments-in-speed-checks','segment-speed','第二段用时变长，是速度慢了吗？','示例中两段分别用时 4 秒和 5 秒。甲段 20 米，拖动乙段的距离，比较每秒平均位移。',[R('乙段路程',10,35,25,'米',5)],v=>[
    race(5,v/5,' m/s',7)+note(180,140,'甲 20 m ÷ 4 s　乙 '+v+' m ÷ 5 s')+rail(0,v,10,35),
    '甲段平均速度 5 m/s，乙段 '+v/5+' m/s。','较长路段可能花更多时间。分段记录相同参照点的距离和用时，再算各段平均速度。']);
  add('pe.test-acceleration-and-speed-on-separate-segments','reaction-delay','从发令还是从移动开始计？','教学示例固定前十米移动时间 2.5 秒。改变信号到动作开始的间隔，观察计时范围。',[R('间隔',0,.6,.3,'秒',.1)],v=>[
    race(fmt(2.5+v),2.5,'秒',3.1)+note(180,143,'甲从信号计 · 乙从开始移动计')+rail(0,v,0,.6),
    '两份计时相差 '+v+' 秒。','按信号计包含反应间隔。专门分析开始移动后的加速表现，要统一从动作起点计并核对短段位置。']);
  timing('pe.sprint-level-3-officiating','time-source','两块秒表从什么时候起计？','甲表按发令，乙表按运动员开始移动。把两张起点记录放在同一时间格。',['发令','开始移动'],v=>v?'起表时刻不一致，不能直接比读数或取平均。':'起点已对齐，再核对终点判定和记录精度。');
  timing('pe.assess-new-olympic-timing-with-an-equal-event-reference','same-event','过线计时器的末位越多越好吗？','将两个工具对齐到同一事件。每格只代表一段时间，不表示真实计时精度。',['旧表触发','新表触发'],v=>v?'触发事件没有对齐。应先统一同一道线、相同时点，再对照误触发或漏触发。':'即使时点一致，仍要看漏记率和与原始记录的偏差，不能用显示位数代替准确性。');
  timing('pe.sprint-level-2-officiating','early-start','先过起点，还是先发令？','课堂短跑规定发令后起动。对齐起点片段，终点名次另记。',['发令','过起点'],v=>v<0?'提前过线，应按本次规则处理，不直接登记为正常有效成绩。':v>0?'没有显示提前过线，仍需按完整赛程核对。':'同一格无法分辨先后，补查原始记录。');
  timing('pe.dragon-dance-level-2-officiating','festival-clock','舞龙计时漏了开头吗？','记录中有提前移动的片段。先校对规定信号与秒表起点，展示有效性另行核查。',['指定信号','秒表起点'],v=>v?'计时起点不符合共同标准，不能直接与其他组排名。':'计时基准已对齐，但提前移动仍需按当次规则另行复核。');
  timing('pe.compare-reactions-with-the-same-cue-timing','response','提前猜到颜色能算反应快吗？','对照随机颜色牌出现和方向响应的先后，另查方向是否正确。',['亮牌','响应'],v=>v<=0?'不能用早于提示或无法分清先后的记录证明反应更快。':'先确认提示随机且响应正确，再按相同口径比较间隔。');
  sync('pe.dragon-boat-level-2-check-left-right-synchrony-in-a-dry-land-trial','paddle','右排提前了几个拍点？','陆地模拟的两排使用共同时间线。以左排标记为参照。','左排','右排',3,'在同一时刻核对左右排动作。比较新提示前后还需保持人数、角色和节奏一致。');
  sync('pe.speed-skating-level-3-practice','skate-sync','手脚配合能靠总用时说明吗？','从同一段冰上示范中抽取脚部和手部动作标记。用图示拍点比较两次记录。','脚部','手部',5,'手脚相对时序比总用时更直接。接力区变化后，不能只用第二轮更快证明动作更协调。');
  add('pe.compare-two-play-designs-by-common-counting-rules','round-share','多做一轮的 10 分能直接比吗？','虚拟游戏中甲四轮得 8 分，乙五轮得 10 分。拖动乙的轮数，保持两组总分不变。',[R('乙轮次',2,6,5,'轮')],n=>[
    race(2,fmt(10/n),'分/轮',5)+note(180,143,'甲 8÷4　乙 10÷'+n)+rail(0,n,2,6),
    '乙每轮平均约 '+fmt(10/n)+' 分。','先统一规则、轮数和器材。每轮均分能说明现有记录的差异，不能抵消轻球与标距一起变化造成的影响。']);
  add('pe.sprint-level-2-practice','sprint-length','二十米与三十米放在哪一栏？','路线图以每格 5 m 计。改变乙的终点，观察距离标签。',[R('乙距离',15,35,30,'米',5)],v=>[
    r(2,j=>t(32,45+61*j,j?'乙':'甲')+r((j?v:20)/5,i=>b(54+i*35,28+61*j,33,24,j?teal:blue,2))+l(54+(j?v:20)*7,20+61*j,54+(j?v:20)*7,59+61*j,ink,3))+
    note(180,144,'甲 20 m　乙 '+v+' m')+rail(0,v,15,35),
    v===20?'同距离，可继续核对起止信号。':'两种距离要分别登记。','观察快速起动和连续移动，可以记录同一信号、同一路段的时长。不同终点的原始时间不能直接比较。']);
  add('pe.separate-cue-recognition-error-and-movement-timing','speed-accuracy','启动变快，正确率如何？','两组各 10 次。甲启动平均 0.5 秒，乙 0.4 秒。改变乙的方向错误数。',[R('乙错误',0,8,4,'次')],v=>[
    race(90,100-v*10,'%',100)+note(180,141,'正确率 · 甲错 1 次　乙错 '+v+' 次')+rail(0,v,0,8),
    '乙平均启动用时较短，方向正确率为 '+(100-v*10)+'%。','启动时延与方向正确率应并列。随机提示与固定提示不同，前后比较要统一提示方式。']);
  add('pe.validate-sport-video-or-sensor-data-with-a-ground-reference','calibrate','地面标记不动，视频起点怎么变了？','两机拍到同一块标记。左右移动乙机画面的校正量，让标线重新对齐。',[R('乙偏移量',-5,5,3,'格')],v=>[
    r(2,j=>panel(21,14+j*62,318,52,j?sky:mint)+t(47,46+j*62,j?'乙':'甲')+
      l(180+j*19*v,18+j*62,180+j*19*v,62+j*62,ink,4)+cone(180+j*19*v,39+j*62))+
      t(180,149,v?'两条起点还差 '+Math.abs(v)+' 格':'两机起点对齐',jade)+rail(0,v,-5,5),
    '同一实物在图中的横向位置未必一致。','先核机位、比例和参照标记。模拟设备的结论还需要在相同实地任务中重新核对。']);
  const validTrials=(id,key,title,prompt,unit,n,init,why)=>add(id,key,title,prompt+' 示例共 '+n+' '+unit+'，拖动需单列的数量。',[R('单列数量',0,n,init,unit)],v=>[
    r(n,i=>{const w=288/n,x=36+(i+.5)*w;return b(x-w*.42,36,w*.84,54,i<n-v?jade:ivory,5,i<n-v?jade:ochre)+
      t(x,68,i+1,i<n-v?paper:ochre)})+t(180,127,'计入 '+(n-v)+'　单列 '+v,ink,18)+rail(0,v,0,n),
    '绿色是计入本栏的记录。浅色是单列项。',why(v)]);
  validTrials('pe.count-valid-repetitions-in-local-muscle-endurance','return-valid','没有回到起始标记的次数怎么算？','本次课堂标准是返回标记才有效。','次',10,3,v=>'10−'+v+'＝'+(10-v)+' 次符合。不同难度另分组，即使有效次数相同也不能直接等同。');
  validTrials('pe.rope-skipping-level-2-officiating','rope-count','停止时尚未过绳算一次吗？','课堂规定完整过绳且落稳才计入。把未完成的末次单列。','次',7,1,v=>'满足两项共同条件的有 '+(7-v)+' 次。停止时尚未完整通过，不计入已完成次数。');
  validTrials('pe.identify-muscle-endurance-from-repeated-controlled-work','sustain','后几次动作未达到标准','分开记录持续重复的总次数和符合质量要求的次数。','次',8,2,v=>'同样任务下有效次数为 '+(8-v)+'。连续次数增加时还要核对后段动作是否符合共同要求。');
  validTrials('pe.medicine-ball-level-4-practice','repeat-quality','最远的一次能代表持续表现吗？','按同一种许可器材统计多次投抛。单列未达到本轮质量标准的记录。','次',6,2,v=>'符合标准的有 '+(6-v)+' 次。评价重复时的保持情况要看多次有效记录，不能只取最大远度。');
  validTrials('pe.rope-skipping-level-4-officiating','four-tricks','四个动作中一段存疑','同一时间窗内逐段登记。单列需动作裁判复核的记录。','段',4,1,v=>'当前 '+(4-v)+' 段已确认，'+v+' 段待核。计时岗位没有看到争议不等于确认有效，应合并当值动作记录。');
  validTrials('pe.climbing-level-4-compare-valid-route-evidence-before-summarizing-progress','cancelled','维护取消也放进分母吗？','平面记录模型假设已进行的任务都完成，另有部分因维护取消。','轮',2,1,v=>v===2?'没有有效轮次，不能计算完成比例。':'按已进行的 '+(2-v)+' 轮计算，完成率 100%。取消单列，换成较易路线后也要另组比较。');
  validTrials('pe.ball-level-3-training-log','source-count','八份观赛记录里有几份可核？','把缺日期、来源或实际观察的条目先单列。','条',8,6,v=>'本例目前有 '+(8-v)+' 条可核对，其余待补。球类练习还要按本学段实际所学项目筛选。');
  add('pe.ball-level-2-training-log','practice-hours','三次实际练习，多少次达到半小时？','题设三份记录为 30、32、19 分钟。改变第三份时长，与题中门槛比较。',[R('第三次',15,35,19,'分钟')],v=>[
    r(3,i=>t(36,38+i*39,i+1)+meter(65,23+i*39,225,[30,32,v][i],35,[30,32,v][i]>=30?jade:ochre)+t(319,38+i*39,[30,32,v][i]))+
    l(65+225*30/35,12,65+225*30/35,137,ink,2,'5 4')+rail(0,v,15,35),
    '达到题设时长的共有 '+(2+Number(v>=30))+' 次。','练习按实际时长，观看按不同场次。重复打开同一场的短片不能累计为八场。']);
  add('pe.emerging-level-3-training-log','wait-time','手表 40 分钟，日记为什么更长？','把等待段和实际活动段用两种颜色记录。拖动等待时长，活动段始终为 40 分钟。',[R('等候',0,20,15,'分钟')],v=>[
    b(30,52,5*v,42,orange,2)+b(30+5*v,52,200,42,jade,2)+t(130+v*5,79,'活动 40 分钟',paper)+
      t(180,126,'日记总时长 '+(40+v)+' 分钟')+rail(0,v,0,20),
    '橙色段为出发前等候 '+v+' 分钟。','核对时间边界。日记中包含等候时要单列，实际活动仍为 40 分钟。']);
  add('pe.use-a-workflow-and-motion-check-to-improve-equipment-turnover','wait-log','器材交接的哪一环等得最久？','两份模拟流程按接收、转送、归位分段。切换方案，再调整转送等待时长。',[R('转送等待',1,8,5,'分钟'),C('比较',['原记录','加快转送'])],(n,k)=>{
    const a=[2,k?Math.max(1,n-2):n,3];
    return [r(3,i=>t(52,40+i*39,['接收','转送','归位'][i])+meter(86,24+i*39,198,a[i],8,i===1?ochre:teal)+t(317,40+i*39,a[i]))+
      rail(0,n,1,8),'等待合计 '+a.reduce((u,z)=>u+z)+' 分钟，放错 '+(k?3:1)+' 件。','分环节记录等待时间，再比较放错件数。总时间缩短的同时若错误增多，不能只报提速。'];
  });
  stages('pe.classify-sports-events-by-who-competes-for-the-result','score-owner','六个人在场，就一定是团体赛吗？','场上人数不变，切换成绩登记栏。颜色表示成绩归属。',['个人记分','两队记分','不知规则'],
    k=>r(6,j=>at(42+55*j,69,player(0,0,j+1,k===1&&j>=3?jade:blue)+l(0,18,0,39,ink,2)+
      (k===0?note(0,63,'个人'):'')))+(k===1?tag(98,125,'甲队',blue,138)+tag(263,125,'乙队',jade,138):k===2?tag(180,125,'归属待核',ochre,190):''),
    ['各自有成绩栏。','以两队共同得分登记。','只有在场人数。'],'区分个人和团体要看成绩记给谁，不能只按出场人数判断。');
  stages('pe.dragon-boat-level-2-separate-drum-steering-and-paddler-roles','dragon-boat','陆地模拟里谁负责节奏？','点亮不同角色。角色图仅表示分工，沿同一条线比较共同节奏和前进方向。',['鼓手','舵手','桨手'],
    k=>panel(10,9,340,141,sky)+b(40,40,263,80,warm,36,ochre,2)+player(275,80,'鼓',k===0?jade:blue)+
      player(69,80,'舵',k===1?jade:blue)+r(6,i=>player(116+54*(i%3),60+39*Math.floor(i/3),'桨',k===2?jade:blue))+arrow([301,80],[336,80]),
    ['鼓手传递共同节奏。','舵手承担方向信息。','桨手按共同信号参与。'],'鼓点解决何时同步，方向由另一岗位负责。若出现新的路线信息，要让各岗位都收到变化信号。');

  const figure=(x,y,arm,head=0,legs=1,col=blue)=>at(x,y,
    d(0,0,3,jade)+wire([[-15*legs,0],[-6,-18],[0,-37],[8,-20],[16*legs,0]],ink,8)+
    b(-12,-77,24,44,col,9)+d(0,-90,14,warm,ink,1.5)+d(5,-90+head*5,2.1,ink)+
    r(2,j=>at(j?8:-8,-68,l(0,0,0,41,col,8)+d(0,42,5,warm,ink,1),1,j?-arm:arm))+
    l(-21*legs,0,-11*legs,0,jade,5)+l(11*legs,0,21*legs,0,jade,5));
  add('pe.hold-and-change-shapes-in-place','stand','手臂变了，脚印移动了吗？','橙色圆点是原来的脚印。拖动把手改变画中人的手臂方向，看看脚印。',[R('示意图',0,4,1)],n=>[
    panel(13,7,334,142,sky)+r(2,j=>d(164+32*j,136,10,gold,ochre))+figure(180,136,15+n*38)+rail(0,n,0,4),
    '脚下两点的位置没变，上肢姿态变了。','这属于原地改变姿态。看移动要比较位置，看伸展要比较身体各部分，不能把两项混在一起。']);
  stages('pe.observe-a-jogging-posture-before-giving-one-piece-of-feedback','focus-view','反馈说看到的那一处','点选观察部位，黄色框标出画面里可以描述的位置。',['手臂','头部','视线'],
    k=>panel(12,8,336,144,sky)+figure(106,137,45,k===2?1:0)+
      (k===0?b(45,59,122,53,'none',6,ochre,3):b(80,23,52,48,'none',7,ochre,3))+
      (k===2?arrow([136,58],[196,115],ochre,'5 4'):'')+tag(264,63,['手臂位置','头部朝向','视线变化'][k],jade,110),
    ['这张图只能看到手臂在画面中的位置。','头部方向与手臂位置分别看。','箭头表示记录中一次低头看脚。'],'按老师指定的项目说出可见事实和出现时点。要说明反复出现，还需多帧记录。');
  add('pe.recognize-controlled-range-for-flexibility','span','线条之间的角度说明什么？','两张示意图的脚下位置相同。拖动记录帧，比较图中手臂的位置变化。角度不作为练习目标。',[R('帧',1,4,2)],n=>[
    panel(12,10,336,139,mint)+figure(97,136,24)+figure(261,136,24+n*21)+arrow([151,82],[198,82])+rail(0,n,1,4),
    '右图与左图的手臂姿态不同。','示意图比较同部位可控活动范围，与单次用力、重复次数不同。没有记录控制条件时不能只按幅度评定。']);
  stages('pe.select-a-flexibility-check-for-the-target-area','site','测了一个部位，能代替另一个吗？','点选身体标记。只看图中观察区域，比较不同资料覆盖的部位。',['肩部','躯干','两项合看'],
    i=>panel(12,7,336,142,sky)+figure(100,138,94)+(i!==1?d(109,71,15,'none',ochre,3):'')+(i?b(82,81,37,30,'none',3,jade,3):'')+
      tag(263,75,['手臂变化','躯干变化','两处都记'][i],ink,117),
    ['肩部观察记录应指向该部位。','躯干变化需要分开登记。','两个部位同时改变时，要同时标出。'],'坐位体前屈的成绩不能代替肩部记录。只凭手臂位置更高不能排除躯干改变的影响。');
  add('pe.separate-static-and-dynamic-balance','still','原地稳定还是移动稳定？','用图中的参照线比较站点。拖动时间，再切换是否移动。',[R('观察帧',1,5,3),C('状态',['原地','沿线移动'],1)],(n,k)=>[
    panel(10,9,340,140,mint)+l(37,135,320,135,ink,3)+r(5,i=>d(56+i*61,135,6,gold,ink))+figure(56+(k?n-1:0)*61,135,31)+rail(0,n,1,5),
    k?'图中位置随时间改变。':'脚下参照点不变。','维持原地姿势看静态平衡，沿路线移动时保持稳定看动态平衡。到终点后的静止又是单独一段。']);
  add('pe.separate-balance-loss-from-a-changed-support','extra-step','转身时多出一步，记在哪里？','选择路径宽度。橙点是转身阶段的一次额外落脚，前段蓝点都在线内。',[R('路径半宽',1,4,2,'格')],n=>[
    panel(12,8,336,141,sky)+b(24,77-n*14,312,28*n,mint,2,jade,2)+r(5,i=>d(52+i*44,i%2?71:83,7,blue))+
      d(288,117,9,orange,ink)+rail(0,n,1,4),n<3?'额外一步位于原路线外。':'加宽后，同一步在路线内。','问题定位在转身停稳段。加宽路径可以改变判读结果，不能据此认定原窄路线能力已有改善。']);
  stages('pe.adapt-balance-criteria-to-changing-support-and-task','stable-conditions','保持、转弯与地面条件','查看各阶段留下的标记。末段的两个记录所用地面不同。',['原地','原弯段','更换地面'],
    i=>panel(10,8,340,140,i===2?mint:sky)+(i?wire([[42,122],[179,122],[297,32]],blue,27)+
      wire([[42,122],[179,122],[297,32]],paper,2,'4 4')+d(230,i===2?82:118,9,orange,ink):target(150,78)),
    ['原地保持完成。','转弯处出现偏离。','地面变化后偏离减少。'],'把站稳和转弯控制分开。地面条件改变后，应先在相同条件下复核，不能把减少完全归到个人表现。');
  stages('pe.floor-acrobatics-level-2-technique','orientation','移动方向和最后朝向是同一项吗？','箭头只示方向，不演示翻滚动作。点开教师展示卡中的三种方向记录。',['向前','向后','原处'],
    i=>mapBase()+target(180,80)+(i===2?d(180,80,28,'none',ink,3):arrow([180,80],[i?48:311,80],blue))+
      tag(180,26,['向前','向后','位置不变'][i],ink,98),
    ['沿参照前方移动。','沿参照后方移动。','在原处保持造型。'],'先看移动方向，再核对结束时面向哪个标志。原地支撑不属于向前或向后移动。');
  add('pe.breaststroke-level-2-technique','lane-motion','浮在原处和沿泳道前移','只比较位置标记。拖动记录时间，切换两份已拍摄的教学资料。',[R('记录位置',0,5,3),C('资料',['位置保持','前移'],1)],(n,k)=>[
    panel(10,9,340,138,pool)+r(2,j=>r(30,i=>b(15+i*11,31+j*88,10,7,i%3?paper:coral,2)))+
      l(53,26,53,135,ink,1.4,'5 4')+player(53+k*n*50,80,'位')+rail(0,n,0,5),
    k?'相对起始标记前移 '+n+' 格。':'仍在起点标记旁。','原处浮体与沿泳道位移是两个观察项，图上的位置变化也不能单独说明腿部配合。']);
  add('pe.track-real-practice-and-personal-improvement','date-ledger','实际发生在哪几天？','把三张真实记录放到日期线上。第三条可以移到已有的日期，比较条数和不同日期数。',[R('第三条在第几天',1,7,5)],n=>{
    const a=[1,3,n];
    return [r(7,i=>b(18+i*47,18,42,113,sky,3)+t(39+i*47,42,i+1)+r(a.filter(x=>x===i+1).length,j=>d(39+i*47,69+j*35,11,j?ochre:jade)))+rail(0,n,1,7),
      '3 条记录，共有 '+new Set(a).size+' 个不同日期。','只记录真实发生的日期。比较同一口令和场地下的变化时，也可把两拍停稳与一拍停稳分次列出。'];
  });
  stages('pe.build-and-review-a-fitness-plan-from-repeatable-evidence','goal-review','计划能用记录来核对吗？','逐步打开同一张虚拟项目单。把模糊愿望、可核对栏目和实际变更记录区分开。',['原记录','补充字段','有变更'],
    i=>r(3,j=>panel(22,11+46*j,316,40,j<=i?mint:paper)+t(180,37+46*j,j<=i?['目标 · 保留同项目的前后记录','对照 · 同任务、同口径、同起止','变更 · 场地关闭，原项未执行'][j]:'待补',ink,14)),
    ['目标只有概述。','已有可比较的条件。','发生变化的日期要另记。'],'按题设补测评项目、可核对指标和复核时间。场地变更要留下原因，不能把计划直接填成完成结果。');
  add('pe.review-a-three-week-fitness-plan-against-dated-activity-records','plan-vs-log','三周计划不等于三周实录','绿色代表已经核对的日期，蓝框仅代表有计划。拖动已核对的天数，查看哪些属于待补记录。',[R('实际有记录',0,21,6,'天')],n=>[
    r(21,i=>b(28+i%7*44,16+Math.floor(i/7)*42,38,35,i<n?mint:paper,5,i<n?jade:blue,1)+t(47+i%7*44,39+Math.floor(i/7)*42,i+1))+
      rail(0,n,0,21),'有记录 '+n+' 天，另有 '+(21-n)+' 天没有核实。','未来计划可以预先填写。实际执行与调整按日补入，缺记录不能等同于已完成或没有活动。']);
  add('pe.prepare-and-check-a-private-growth-log','missing-values','记录为空，能直接填零吗？','在示例月表中切换一条记录的状态。只展示虚拟汇总，不收集个人资料。',[C('中间月份',['无记录','确认零次','确认三次'])],v=>[
    pairs(3,i=>panel(-50,15,100,121,i===1?ivory:paper)+t(0,49,'甲乙丙'[i]+'月')+t(0,98,i===1?['—','0 次','3 次'][v]:i?'4 次':'2 次',jade,20))+
      rows(['缺记录','零次','三次'],v),v?'已知合计 '+(v===1?6:9)+' 次。':'只能说两个月有记录，三个月合计未知。','缺测与零值要分开。分享反思时只导出拟公开的匿名栏目，隐藏列也不应随表带出。']);
  add('pe.climbing-level-4-read-a-ground-map-for-allowed-support-and-a-recheck','stability-mark','两份支撑点记录条件相同吗？','地面纸卡只有绿色是许可标记。把圆环移到不同标记上，核对目标范围。',[R('所用标记',1,5,3)],v=>[
    panel(11,9,338,136,sky)+r(5,i=>d(60+i*60,76,16,i===2?gold:jade,ink,1.3))+pin(0,60+(v-1)*60,76,60)+
      band(v===3?'金色提示点不在许可清单':'选中绿色许可点'),
    '当前标记为 '+v+' 号。','只按已认可的同色标记比较。检查改动一个标记的效果时还要保持其他条件一致并重复观察。']);
  add('pe.medicine-ball-level-2-practice','throw-mark','标记远近和更换器材','图中只标目标区和观察角度。改变姿势类别或落点，查看两次记录的归组条件。',[C('档案',['坐姿','站姿']),R('落点列',1,5,2)],(k,n)=>[
    panel(12,9,336,138,sky)+target(252,74)+tag(76,74,k?'站姿':'坐姿',blue,87)+ball(156+32*(n-1),74)+pin(1,156+32*(n-1),74,32)+band('本图落点距目标中心 '+Math.abs(4-n)+' 列'),
    '按姿势和教师规定的目标区分栏。','可记录视觉信号、命中和控制情况。两种姿势的支撑条件不同，不能混作同一组判断。']);
  video('pe.long-jump-level-2-practice','landing-control','谁的落地控制更稳定？','marks',[['起跳栏','记录起跳方向与方式'],['落地栏','对照落点、越区及能否停稳']], '同一跳法、起点和方向下核查落地控制。不同跳法须分栏，不用远近替代控制。');
  video('pe.long-jump-level-3-practice','jump-origin','起跳点改变，远度比较还公平吗？','marks',[['第一轮','基准起跳位置已标出'],['第二轮','起跳点已更换，落地记录不同']], '先统一量线与起点，再看发力、腾空和落地观察。远度只是一个指标。');
  video('pe.medicine-ball-level-3-practice','implement','同一指标要用同一种器材吗？','throw',[['第一张卡','标明许可器材和姿势'],['第二张卡','器材和姿势同时更换']], '两项条件同时改变，无法只将远度差归于协调。按同姿势和同器材分组。');
  video('pe.floor-acrobatics-level-3-technique','join-pose','结束位置能接上下一张卡吗？','clip',[['前卡末帧','标明结束姿势与朝向'],['后卡首帧','要求的起始方向与前卡不一致']], '将相邻两帧的支撑、朝向、位置对齐。不能从动作名称判断一定可直接衔接。');
  video('pe.floor-acrobatics-level-3-practice','control-range','伸展更多，结束也更稳吗？','mat',[['伸展栏','记录中幅度比原来增加'],['结束栏','末段多迈一步']], '幅度和结束控制须分开说明。变更垫位方向后，要另核路线与边界。');
  video('pe.gym-level-3-training-log','recorded-beats','三段录像都能看清节拍吗？','clip',[['资料甲','同一轮的清晰拍点可用于比较'],['资料乙','另外两段的节拍不清']], '仅评价有共同拍点的片段。垫位调整导致时长缩短，应记录实做时间与变更原因。');
  video('pe.rope-skipping-level-3-practice','slower','合拍次数增加能说明进步吗？','clip',[['版本甲','按原速播放'],['版本乙','速度降低，合拍次数增加']], '两份记录有速度差异。按同样时长、拍点速度和动作要求复核，另列姿态控制。');
  video('pe.long-jump-level-4-technique','board-valid','平均远度变大，无效次数也变多','marks',[['原记录','较短助跑，观察落地稳定'],['新记录','延长后均值增加，但无效起跳增多']], '分别列出有效率、同口径远度与落地控制。只取有效成绩均值会遗漏失败记录。');
  video('pe.medicine-ball-level-4-technique','release-link','差异出现在出手之前吗？','throw',[['观察甲','支撑与身体变化时点连续'],['观察乙','较早出现失稳，器材质量也变更']], '应把支撑、身体和出手时点列在同一记录中。核验连接差异时保持器材一致。');
  video('pe.floor-acrobatics-level-4-technique','pose-permit','两个片段都有，能直接连起来吗？','mat',[['状态卡','两项的支撑和起止方向不同'],['成员卡','许可范围仅覆盖低难度地面内容']], '先核成员许可和相邻状态，不直接拼接高难片段。可核的学习目标是结构、方向、配合和完整性。');
  video('pe.rope-skipping-level-4-technique','rope-path','一人脚步和多人绳路','clip',[['个人记录','标脚步与单次切换时刻'],['小组记录','标不同位置的绳路和共同拍点']], '多人组合需要同时标人、位置和变化拍点。单人的起跳条目不能代替全队绳路。');
  video('pe.compare-change-of-direction-with-a-route-requirement','agility-line','两次越线能只登记用时吗？','map',[['甲','时间短，但两处越线'],['乙','各标志均到达，未见越线']], '把路线准确、稳定控制、速度分开登记。预知路线和随机信号也应分别记录。');
  video('pe.test-reactive-agility-with-matched-route-alternatives','fewer-turns','路线少了两次转向','map',[['旧路线','按每处灯光信号记录方向'],['新路线','总用时较短，转向处少了两处']], '先统一转向数量与提示方式，再核方向选择、过点控制和时长。');
  video('pe.low-horizontal-bar-level-3-practice','bar-help','保持更久，辅助是否一致？','bar',[['原展示','记录支撑持续时间和辅助条件'],['新展示','时间增加，辅助程度同时提高']], '较长的时间来自不同条件，不能据此断定个人能力增强。动作记录与阻挡离场需分栏。');
  video('pe.low-horizontal-bar-level-4-practice','bar-height','组合更顺，杠高也变了','bar',[['第一组','原高度和辅助条件'],['第二组','器械变低，帮助增多，连接更顺']], '应注明新条件下的连贯性表现，不能据此证明同条件个人进步。');
  video('pe.breaststroke-level-4-practice','lane-length','同样持续时间，触壁次数相同吗？','lane',[['泳道卡','两轮泳道长度不同，触壁数不同'],['后段卡','速度尚快，动作配合常中断']], '按相同泳道条件复核持续表现。把速度和配合中断列为不同观察项。');
  video('pe.dragon-dance-level-4-officiating','dragon-time','两台摄像机的画面怎样对时？','dragon',[['机位甲','在原速画面看到龙头到位'],['机位乙','画面变速，看到另一节进入']], '找到同一信号或事件，换算到共同时间后再判先后。计时名次与造型成绩分别公布。');
  video('pe.traditional-level-3-training-log','dragon-tail','前排镜头可以评价队尾吗？','dragon',[['前排','能看见龙头与部分转向'],['队尾','该镜头未覆盖末节']], '同一场简评只写可见段落。参与记录也要分项目，长拳两次、舞龙一次不能记成长拳三次。');

  return labs;
})();
