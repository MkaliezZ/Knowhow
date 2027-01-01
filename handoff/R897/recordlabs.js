// The drawings have their own numbers. Interactions cannot edit a scored pair.
const recordLabs897=(()=>{
  const {labs,lab,choose:C,range:R,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,ivory,paper,
    rect:b,dot:d,path:p,line:l,txt:t,place:at,repeat:r,tap,drag,grip,chip,pill,tree}=projectLabKit('record897');
  const light='#f1f8f7',steel='#a3bec3',rust='#884a32',plum='#6d548b',lemon='#ffe9ae',mist='#dbe6ed';
  const stage=()=>b(3,3,354,194,light,13,steel);
  const fmt=n=>Number(n.toFixed(2));
  const mark=(x,y,w,name,k)=>b(x-w/2,y-13,w,26,k?jade:paper,8,k?jade:steel)+t(x,y+4,name,k?paper:ink,13);
  const rail=(i,value,min,max,x=37,y=174,w=168)=>{
    const u=w/(max-min),px=x+(value-min)*u;
    return l(x,y,x+w,y,steel,5)+l(x,y,px,y,jade,5)+grip(px,y,i,u);
  };
  const metric=(x,y,txt,col=jade)=>t(x,y,txt,col,15);
  const register=(i,name,question,controls,draw)=>{
    lab(recoveredKey897(i),name,'record897-'+i,question,controls,'看对照',draw);
  };
  const strip=(i,k,names,y=174,w=310)=>r(names.length,j=>tap(i,j,mark(180-w/2+w*(j+.5)/names.length,y,w/names.length-8,names[j],j===k)));
  const pct=n=>fmt(n*100)+'%';
  const arrow=(x,y,X,Y,col=jade,w=2)=>l(x,y,X,Y,col,w)+at(X,Y,p('M1 0L-8 -4L-8 4Z',col),1,Math.atan2(Y-y,X-x)*180/Math.PI);
  const leaf=(x,y,size,angle=0,color=teal)=>at(x,y,p('M0 0Q-19 -12 0 -32Q19 -12 0 0Z',color,jade)+l(0,-3,0,-24,mint,1),size,angle);
  register(13,'给三株植物分组','点选一株，把取景框从茎移到叶。和它相同的植物还是刚才那一株吗？',
    [C('看',['茎的质地','叶片大小']),C('样本',['甲株','乙株','丙株'])],([k,i])=>{
      const same=j=>k?(i===1)===(j===1):(i===2)===(j===2);
      const art=stage()+r(3,j=>{
        const x=70+110*j,wood=j!==2,size=j===1?.53:1;
        return tap(1,j,b(x-49,15,98,135,same(j)?mint:paper,10,i===j?ochre:steel,i===j?3:1)+
          b(x-34,105,68,7,'#caa984',3)+l(x,104,x,55,wood?rust:teal,wood?9:5)+
          (wood?r(4,z=>l(x-2,77+6*z,x+1,73+6*z,ivory,1)):'')+
          leaf(x,60,size,0)+leaf(x-2,68,size,-55)+leaf(x+2,68,size,55)+
          (k?b(x-39,20,78,54,'none',8,orange,2):b(x-13,75,26,31,'none',6,orange,2))+
          t(x,138,'甲乙丙'[j]+' · '+(k?(j===1?'小叶':'大叶'):(wood?'木质':'草质')),ink,13));
      })+strip(0,k,['比较茎','比较叶']);
      return [art,'选中'+'甲乙丙'[i]+'，按'+(k?'叶片大小':'茎的质地')+'同组的有'+[0,1,2].filter(same).map(j=>'甲乙丙'[j]).join('、')+'。','蓝绿色底为同一组。图中只比较给出的形态，实际用途还得查明树种与当地的使用记录。'];
    });
  const rain=(x,y,count)=>r(count,z=>at(x+z*13,y+(z%2)*9,p('M0 0Q-8 9 0 11Q8 9 0 0Z',blue)));
  register(17,'两条坡面的雨','甲盘每轮洒四杯。调整乙盘水量并盖上落叶，哪次对比可以单独考察覆盖？',
    [R('乙盘水量',2,6,4,'杯'),C('乙盘',['裸土','覆盖落叶'],1)],([n,k])=>{
      const art=stage()+r(2,j=>{
        const v=j?n:4,cover=j&&k,silt=v*(cover?1:3);
        return at(16+172*j,12,t(74,16,(j?'乙':'甲')+' · '+v+' 杯',ink,14)+rain(30,25,v)+
          p('M4 59L93 86V110H4Z','#c49967',rust)+
          (cover?r(6,z=>leaf(10+14*z,59+4*z,.5,65,ochre)):'')+
          arrow(24,54,113,80,blue,2)+b(101,90,50,27,sky,3,steel)+b(102,116-silt,48,silt,rust,1)+
          t(75,136,'流失泥土 '+silt+' 格',ink,13));
      })+rail(0,n,2,6)+tap(1,1-k,mark(286,174,102,k?'揭开落叶':'铺上落叶',k));
      return [art,'乙盘 '+n+' 杯，'+(k?'铺有落叶':'仍是裸土')+'。'+(n!==4?'水量不同，先调成一样。':k?'只改变了覆盖。':'两盘条件相同。'),'同坡度、同土质、同洒水时间。每杯水对应的泥土格数是假设值，用于比较实验条件。'];
    });
  register(19,'杯和棉线怎样传递振动','在同一个模型上换一根松线，再从功能切到材料，找出每段路径的依据。',
    [C('连接',['拉直','松弛']),C('看点',['传递','材料'])],([slack,k])=>{
      const art=stage()+r(2,j=>at(j?276:84,80,
        p('M-32 -37L28 -25V25L-32 37Z',j?ivory:mint,ink,2)+l(-32,-37,-32,37,j?orange:jade,5)+d(28,0,5,ink),1,180*j))+
        tap(0,1-slack,p(slack?'M112 80Q180 170 248 80':'M112 80H248','none',k?ochre:ink,4)+
          d(180,slack?125:80,8,gold,ochre))+
        r(2,j=>r(j&&slack?1:3,z=>at(j?319+9*z:41-9*z,80,p('M0 -20Q-10 0 0 20','none',j&&slack?steel:teal,3),1,180*j)))+
        (k?t(85,30,'塑料杯')+t(180,58,'棉线',ochre)+t(275,30,'塑料杯'):
          t(83,30,'甲杯底')+arrow(128,48,slack?171:231,48,slack?steel:jade,3)+t(277,30,'乙杯底'))+
        strip(1,k,['追踪振动','查看材料']);
      return [art,(slack?'棉线松弛。':'棉线拉直。')+(k?'两端是加工成形的杯子。':slack?'传到另一端的振动较弱。':'甲杯底的振动可沿棉线传到乙杯底。'),'点击线中央切换松紧。图示比较线的传递作用，实际听见的声音还可能通过空气传播。'];
    });
  register(20,'两路分水','调节分到左侧的份数，逐步放行十份来水。核对两个出口的总数。',
    [R('向左分配',0,10,4,'份'),R('已放行',0,10,7,'份')],([n,v])=>{
      const a=Math.round(n*v/10),c=v-a;
      const art=stage()+p('M152 14H208V60L288 105H236L180 81L124 105H72L152 60Z',sky,blue,2)+
        r(10-v,j=>d(160+10*(j%5),25+13*Math.floor(j/5),4,blue))+
        p('M'+(202-4.4*n)+' 50L205 90H155Z',gold,ochre,2)+
        arrow(146,68,93,94,n?blue:steel,3)+arrow(214,68,267,94,n===10?steel:blue,3)+
        r(2,j=>at(j?216:22,111,b(0,0,122,24,paper,6,steel)+r(10,z=>d(12+11*z,12,4,z<(j?c:a)?blue:mist))+
          t(61,40,(j?'右路 ':'左路 ')+(j?c:a)+' 份')))+
        t(67,35,'计划 '+n,ink,14)+t(293,35,'计划 '+(10-n),ink,14)+rail(0,n,0,10,29,174,124)+rail(1,v,0,10,206,174,124);
      return [art,'计划左分 '+n+' 份。已放行 '+v+' 份，左 '+a+'，右 '+c+'。','这里把来水分成十份，左路累计份数按比例取最近的整数，右路接收其余份数。模型只示意分流，实际流量还受水位等条件影响。'];
    });
  register(26,'把直尺的两端都读出来','拖两枚黄色手柄，让纸条移到断尺上。右端刻度改变时，长度一定改变吗？',
    [R('左端读数',1,5,2,'cm'),R('右端读数',6,12,9,'cm')],([a,z])=>{
      const x=24+a*26,y=24+z*26;
      const art=stage()+b(38,90,310,65,lemon,4,ochre)+p('M37 91L46 100L36 119L43 139L36 154H28V91Z',light)+
        r(23,j=>l(50+13*j,91,50+13*j,j%2?102:115,ink,1.5)+(j%2?'':t(50+13*j,134,1+j/2)))+
        t(69,148,'cm',ochre,12)+b(x,63,y-x,22,teal,2,jade,2)+t((x+y)/2,51,(z-a)+' cm',jade,16)+
        r(2,j=>l(j?y:x,48,j?y:x,115,coral,2,'3 3')+grip(j?y:x,29,j,26))+
        t(180,182,z+' − '+a+' = '+(z-a),ink,16);
      return [art,'从 '+a+' cm 到 '+z+' cm，长度 '+(z-a)+' cm。','读数表示位置，长度是两个读数的差。试着把两端都向右移一格，检查长度。'];
    });
  const sun=(x,y)=>at(x,y,r(10,j=>at(0,0,l(0,-16,0,-22,ochre,2),1,j*36))+d(0,0,12,gold,ochre));
  const bird=(x,y,angle=0)=>at(x,y,d(0,0,7,teal,ink)+d(-7,-6,5,blue)+p('M-11 -6L-17 -3L-10 -3Z',orange)+
    p('M-2 0Q2 -18 17 -14L9 -3L17 4Z',jade)+d(-8,-7,1,paper),1,angle);
  register(27,'沿活动记录找线索','逐时查看气温和动物位置，切换到有云的一天。只凭一条记录能判断原因吗？',
    [R('时刻',8,18,14,'时',2),C('记录',['晴天','多云'])],([hour,k])=>{
      const j=(hour-8)/2,temp=[[22,27,32,34,31,26],[21,23,24,26,25,22]][k][j],pos=[[0,1,1,1,1,2],[0,1,2,1,0,2]][k][j];
      const art=stage()+b(14,14,332,124,sky,10)+b(14,107,332,31,'#b5d8ba',6)+b(239,106,107,32,blue,6)+
        tree(153,113,1.7)+tree(197,113,1.9)+sun(54+50*j,60-4*Math.min(j,5-j))+
        tap(1,1-k,k?d(54+50*j,57,18,steel)+b(21+50*j,56,64,17,steel,9):d(54+50*j,60-4*Math.min(j,5-j),23,'transparent'))+
        d([61,174,280][pos],102,16,ivory,ochre,2)+bird([61,174,280][pos],102)+
        r(3,m=>t([61,174,282][m],132,['草地','树荫','水边'][m],m===2?paper:ink,13))+
        rail(0,hour,8,18)+tap(1,1-k,mark(282,174,110,temp+' ℃',k));
      return [art,(k?'多云':'晴天')+' '+hour+' 时，'+temp+' ℃，小鸟在'+['草地','树荫','水边'][pos]+'。','这是六个时间点的模拟观察。位置会随时刻变化，食物等因素也会影响活动，不能只看一次记录就确定原因。'];
    });
  register(28,'两块浅滩的取食记录','把两处记录的观察时间调成一样，再对比每十分钟观察到的取食次数。',
    [R('乙观察时长',10,30,20,'分钟',10),C('比较',['累计次数','每十分钟'])],([mins,k])=>{
      const count=mins/10*3;
      const art=stage()+r(2,j=>{
        const m=j?mins:10,n=j?count:4,u=k?n*10/m:n;
        return at(24,24+j*67,b(0,0,312,58,sky,9)+bird(24,27)+
          t(73,22,(j?'乙':'甲')+' · '+m+' 分',ink,13)+t(73,44,u+' 次',jade,14)+
          r(u,z=>at(119+20*z,28,p('M-8 0Q-2 -10 6 0Q-2 10 -8 0Z',teal)+p('M4 0L9 -6V6Z',blue)+d(-4,-1,1,paper)))+
          (j?tap(0,m%30+10,b(1,1,102,56,'none',8,ochre,2)):''));
      })+strip(1,k,['看累计','每十分钟']);
      return [art,'乙处计时 '+mins+' 分钟。'+(k?'每十分钟甲 4 次，乙 3 次。':'累计甲 4 次，乙 '+count+' 次。'),'图中一条鱼表示一次取食。这里只比较记录频率，实际还要核对观察范围、鸟的数量和食物条件。'];
    });
  register(29,'追踪有标记的水鸟','从秋季移到冬季，点选一只水鸟，看它的位置是否发生了变化。',
    [R('追踪月份',9,12,11,'月'),C('个体',['甲鸟','乙鸟','丙鸟'])],([m,k])=>{
      const y=[41+32*(m-9),44+3*(m-9),41+25*Math.max(0,m-10)][k];
      const art=stage()+b(17,16,326,129,'#dce7c9',12)+b(17,16,326,43,sky,12)+b(17,108,326,37,'#99d3de',11)+
        t(59,41,'北湖',blue)+t(59,132,'南湖',blue)+
        r(3,j=>{
          const x=131+j*84,z=[41+32*(m-9),44+3*(m-9),41+25*Math.max(0,m-10)][j];
          return tap(1,j,l(x,41,x,z,blue,2,'4 4')+(k===j?r(m-9,z=>d(x,[41+32*z,44+3*z,41+25*Math.max(0,z-1)][j],4,blue))+d(x,z,22,'none',ochre,2):'')+d(x,z,18,k===j?lemon:paper,k===j?ochre:steel,2)+bird(x,z)+t(x+27,z+5,'甲乙丙'[j]));
        })+rail(0,m,9,12)+metric(283,179,m+' 月');
      return [art,m+' 月，'+'甲乙丙'[k]+'在'+(y<60?'北湖。':y>=108?'南湖。':'两湖之间。'),'模拟跟踪中，有的个体向南移动，有的仍留在北湖。到达的月份也可能不同。'];
    });
  register(37,'用光往返的时间推算距离','移动反射面，沿光路回放一次往返。只用单程时间时，读数又是什么？',
    [R('反射面',3,12,9,'米'),R('回放',0,100,65,'%',5)],([m,n])=>{
      const x=56+21*m,g=n/50,pos=56+(g>1?2-g:g)*21*m;
      const art=stage()+b(14,65,42,62,ink,6)+d(39,80,6,gold)+d(39,112,6,teal)+b(x,52,11,85,steel,4,blue,2)+
        r(5,j=>l(x+12,61+j*15,x+20,54+j*15,blue,1))+
        arrow(56,80,x-1,80,coral,2)+arrow(x-1,112,56,112,jade,2)+d(pos,g<=1?80:112,7,gold,ochre,2)+
        l(56,32,x,32,steel,2)+grip(x,32,0,21)+
        rail(1,n,0,100)+metric(286,179,fmt(2*m*n/30)+' ns');
      return [art,'距离 '+m+' m，回放 '+n+'%。单程约 '+fmt(m/.3)+' ns，往返约 '+fmt(2*m/.3)+' ns。','取光速约 0.3 米每纳秒。测量往返时间后，乘光速再除以二。上下两条线错开绘制，忽略设备延迟。'];
    });
  register(43,'流出量和含泥量','拖动两只收集杯的水面。即使甲杯的水更深，它带走的泥土也更多吗？',
    [R('甲水量',1,8,6,'格'),R('乙水量',1,8,4,'格'),C('每格含泥',['相同','乙为甲两倍'],1)],([a,z,k])=>{
      const art=stage()+r(2,j=>{
        const m=j?z:a,x=47+j*166,top=137-m*13;
        return p('M'+x+' 31v106h92V31','none',ink,3)+b(x+2,top,88,m*13-1,'#dcecf0',1)+
          r(m,i=>r(1+j*k,h=>d(x+36+20*h,129-13*i,4,rust)))+
          r(8,i=>l(x,124-i*13,x+11,124-i*13,ink,1))+
          grip(x+91,top,j,-13,true)+t(x+45,21,(j?'乙 ':'甲 ')+m+' 格');
      })+strip(2,k,['每格一样多','乙每格加倍']);
      return [art,'甲 '+a+' 格有 '+a+' 份泥，乙 '+z+' 格有 '+z*(1+k)+' 份，'+(k?'乙每格含泥加倍。':'两杯每格含泥相同。'),'每个棕点代表相同质量的泥。带走的泥土总量取决于流出水量和单位水量中的含泥量，水的深浅或颜色都不足以单独判断。'];
    });
  register(46,'测力计先看空载','先把砝码取下，看空载时指针停在哪里。调零后再挂回去，比较两次读数。',
    [R('拉力',0,3,1.4,'N',.2),C('零点',['偏高 0.4 N','校准']),C('挂钩',['空载','挂上'],1)],([n,k,h])=>{
      const offset=k?0:.4,actual=h?n:0,v=fmt(actual+offset),y=43+v*27;
      const art=stage()+b(45,16,121,157,paper,12,steel)+b(56,23,46,143,mint,8)+
        p('M79 23'+r(10,j=>'L'+(j%2?67:91)+' '+(23+(j+1)*(y-23)/11))+'L79 '+y,'none',jade,2)+
        r(19,j=>l(106,43+j*5.4,j%5?115:124,43+j*5.4,ink,1)+(j%5?'':t(139,47+j*5.4,j/5,ink,12)))+
        t(138,31,'N',ink,13)+arrow(69,y,105,y,coral,3)+
        tap(1,1-k,mark(260,35,132,k?'已调零':'调零',k))+
        tap(2,1-h,p('M239 63V76Q239 93 254 81','none',ink,3)+(h?b(212,86,68,35,blue,5)+t(246,108,n+' N',paper):d(246,91,14,'none',steel)))+
        rail(0,n,0,3,194,156,132)+t(260,186,'设定 '+n+' N');
      return [art,'设定 '+n+' N，'+(h?'挂上':'空载')+'读数为 '+v+' N。零点偏高 '+offset+' N。','每小格 0.2 N。这里只模拟固定零点偏差。空载调零后，示数才与沿轴线施加的拉力一致。'];
    });
  register(49,'等时位置记录','拖动时间轴回放小车。切换两种记录，比一比相邻两点之间的路程。',
    [R('回放',0,4,3,'秒',.1),C('记录',['等间距','间距递增'],1)],([v,k])=>{
      const pos=t=>36+28*(k?t*(t+1)/2:2*t),x=pos(v);
      const art=stage()+r(11,j=>l(36+28*j,89,36+28*j,97,steel))+l(19,88,337,88)+
        r(5,j=>d(pos(j),108,5,j<=v?jade:steel)+t(pos(j),135,j+' s',ink,12))+
        r(4,j=>arrow(pos(j)+5,108,pos(j+1)-6,108,j+1<=v?jade:steel,2))+
        at(x,65,b(-22,-6,44,21,teal,5)+b(-13,-21,24,16,blue,4)+r(2,j=>d(j?12:-12,16,7,ink)+d(j?12:-12,16,3,paper)))+
        rail(0,v,0,4)+tap(1,1-k,mark(282,174,112,k?'间距递增':'等间距',k));
      return [art,'第 '+v+' s，已走 '+fmt((x-36)/28)+' 格。每秒依次走 '+(k?'1、2、3、4':'2、2、2、2')+' 格。','同向直线运动，记录间隔相同。用匀速或匀加速运动补出中间位置。仅从这些点不能单独求出某一个力。'];
    });
  register(53,'沿水槽查漏点','水分三段流向接水盒。移动观察位置，再封好接缝，看看少了的水去了哪里。',
    [R('进水量',6,12,10,'格'),C('观察处',['入口','接缝','出口'],1),C('状态',['原样','封好'])],([n,i,k])=>{
      const loss=k?0:2,reach=n-loss;
      const art=stage()+p('M26 36L148 66M160 69L300 104','none',ink,6)+
        arrow(26,25,146,54,blue,n*.55)+arrow(160,57,301,92,blue,reach*.55)+
        (k?l(143,65,166,70,jade,8):rain(149,92,2))+
        r(2,j=>at(j?254:92,119,b(0,0,95,26,paper,5,steel)+r(j?reach:loss,z=>d(9+7*z,13,3,blue))))+
        arrow([49,154,302][i]-23,[35,64,97][i]-24,[49,154,302][i]-9,[35,64,97][i]-10,ochre,3)+r(3,j=>tap(1,j,d([49,154,302][j],[35,64,97][j],24,i===j?'none':'transparent',i===j?ochre:'none',3)+
          d([49,154,302][j],[35,64,97][j],23,'transparent')))+
        t(259,32,['入口 '+n,'漏出 '+loss,'收到 '+reach][i]+' 格',ink,15)+rail(0,n,6,12)+tap(2,1-k,mark(285,174,110,k?'还原接缝':'封好接缝',k));
      return [art,['入口','接缝','出口'][i]+'处观察，进水 '+n+'，漏出 '+loss+'，收到 '+reach+' 格。','模型只设一个漏点，漏出的水也单独收集。进水相同、接缝状态不同时，可以比较修改前后的漏水量。'];
    });
  register(54,'两条纵轴各读什么','沿月份移动读数线。点选折线或柱子，再沿虚线找到要读的那条纵轴。',
    [R('月份',1,12,7,'月'),C('读数',['气温','降水'])],([m,k])=>{
      const temps=[4,7,10,14,18,22,26,25,21,16,10,5],mm=[15,20,35,50,65,100,90,70,55,40,30,20],x=j=>59+22*j,
        a=j=>132-3.5*temps[j],z=j=>132-.875*mm[j],y=(k?z:a)(m-1),col=k?blue:coral;
      const art=stage()+t(68,21,'℃',coral,13)+t(290,21,'mm',blue,13)+
        r(4,j=>l(46,132-j*35,313,132-j*35,steel,1)+t(27,136-j*35,j*10,coral,12)+t(332,136-j*35,j*40,blue,12))+
        r(12,j=>tap(0,j+1,b(x(j)-7,z(j),14,132-z(j),j===m-1&&k?blue:'#a7cbe1',2)+t(x(j),148,j+1,ink,12)))+
        r(11,j=>l(x(j),a(j),x(j+1),a(j+1),coral,2))+r(12,j=>tap(0,j+1,d(x(j),a(j),3,coral)))+
        l(x(m-1),y,k?313:46,y,col,2,'4 4')+d(x(m-1),y,6,gold,col,2)+
        rail(0,m,1,12,35,174,181)+tap(1,1-k,mark(286,174,107,k?mm[m-1]+' mm':temps[m-1]+' ℃',k));
      return [art,m+' 月，'+(k?'雨量柱按右轴读 '+mm[m-1]+' mm。':'温度点按左轴读 '+temps[m-1]+' ℃。'),'示例气候图中，两条纵轴的单位不同。将温度点换成雨量柱时，读数线也换到另一侧。'];
    });
  register(55,'三类生物都恢复了吗','回放湖区记录，点选不同类群，分别比较恢复后的数量与原来的数量。',
    [R('记录',0,4,3,'期'),C('看',['水草','小鱼','水鸟'],2)],([j,k])=>{
      const series=[[40,12,23,31,39],[25,6,12,18,24],[10,1,1,2,2]],time=['干扰前','受扰时','一年后','两年后','三年后'][j];
      const art=stage()+r(3,i=>{
        const x=68+i*111,a=series[i],v=a[j];
        return tap(1,i,b(x-47,14,94,133,k===i?ivory:paper,11,k===i?ochre:steel,2)+
          t(x,34,['水草','小鱼','水鸟'][i],ink,14)+b(x-24,45,48,66,mist,2)+
          b(x-24,111-66*v/a[0],48,66*v/a[0],[jade,blue,plum][i],2)+l(x-31,45,x+31,45,ochre,2,'4 3')+
          (k===i?arrow(x+42,111-66*v/a[0],x+25,111-66*v/a[0],ochre,3):'')+t(x,135,v+' / '+a[0],ink,14));
      })+rail(0,j,0,4)+metric(288,179,time);
      return [art,time+'，' +['水草','小鱼','水鸟'][k]+'为原来的 '+pct(series[k][j]/series[k][0])+'。','三条虚线各表示本类干扰前的数量。按同季节、同范围、同方法记录。即使一类接近原数量，其他类群也可能仍较少。'];
    });
  return labs;
})();
