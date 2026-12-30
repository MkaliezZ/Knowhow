const natureCards=(()=>{
  const {labs,lab,choose,range,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,ivory,paper,
    rect,dot,line,path,txt,place,repeat,pill,tap,drag,grip,chip,tree,person,outside,card}=projectLabKit('studio-lab');
  const bank={},night='#183849',lime='#88c477',bark='#906040',rose='#e3887d',gray='#9ebeba';
  const crosswalk={
    '二歧检索表':'分类检索表','保护色与背景':'保护色与环境背景','动物的运动结构':'动物的运动结构',
    '化石与演化证据':'化石与演化证据','开花、传粉与结果':'开花、传粉与结果',
    '染色体与遗传信息':'染色体与遗传信息','骨、关节与运动':'骨、关节与运动',
    '遗传、变异与环境':'遗传性状与相对性状','自然选择':'自然选择'
  };
  for(const [key,from] of Object.entries(crosswalk)){
    const model=lifeCards['生物/'+from];
    if(!model)throw Error(from);
    bank['科学/'+key]=model;
  }
  const arrow=(x,y,u,v,c=ink)=>line(x,y,u,v,c,2)+place(u,v,path('M0 0L-8-4V4Z',c),1,Math.atan2(v-y,u-x)*180/Math.PI);
  const note=(text)=>rect(6,164,348,30,night,9)+txt(180,184,text,paper,14);
  const ellipse=(x,y,a,b,c,s='none',w=1)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="'+c+'" stroke="'+s+'" stroke-width="'+w+'"/>';
  function add(key,names,title,prompt,controls,check,draw){
    lab(key,title,key,prompt,controls,check,draw);
    for(const entry of names.split('|')){
      const k=entry.includes('/')?entry:'生物/'+entry;
      if(bank[k])throw Error('Duplicate nature scene '+k);
      bank[k]=labs[key];
    }
  }
  add('leaf-observe','科学/叶片、叶脉与叶柄|科学/科学学习的目标与自我检查|形态比较的对应部位|学习目标与表现证据|生物图像的设色与图例',
    '给叶片的局部拍特写','点图找叶尖、叶缘和叶柄。换一张叶片，对照同一位置，先说形状再看名称。',
    [choose('叶片',['甲','乙','丙']),choose('部位',['叶尖','叶缘','叶脉','叶柄'],1),choose('名称',['显示','遮住'])],'核对哪两项特征能分开叶片',([i,k,h])=>{
      let edges='';
      for(const side of [1,-1]){
        for(let j=0;j<=36;j++){
          const z=side===1?j/36:1-j/36,f=Math.sin(z*Math.PI),a=(i===1?Math.sqrt(f):f**.78)*49;
          edges+=(!edges?'M':'L')+(100+side*(a+(i!==0&&j%2?4:0)))+' '+(14+z*113);
        }
      }
      const tip=['尖','圆','尖'][i],edge=i?'有小齿':'平滑',names=['叶尖','叶缘','叶脉','叶柄'];
      const sites=[[100,21],[149,71],[91,89],[100,142]];
      let art=card(6,6,192,150)+line(100,124,100,149,jade,6)+path(edges+'Z',lime,jade,1.8)+line(100,23,100,130,jade,2)+
        repeat(5,j=>path('M'+(75-j*2)+' '+(46+j*12)+'L100 '+(62+j*12)+'L'+(125+j*2)+' '+(46+j*12),'none',jade,1.6))+
        sites.map(([x,y],j)=>tap(1,j,dot(x,y,12,j===k?gold:paper,ink,1.4)+txt(x,y+5,j+1))).join('')+
        card(206,6,147,150)+txt(280,31,h?'观察 '+(k+1):names[k],ink,16)+
        [path(i===1?'M248 110Q280-1 312 110Z':'M245 110L280 43L315 110Z',lime,jade,2),
          path(i?'M237 48L292 48L286 61L302 63L294 75L311 79L296 90L318 97L308 110H237Z':'M237 48Q292 50 314 110H237Z',lime,jade,2),
          rect(236,46,88,66,lime)+path('M278 46V112M239 57L278 86L321 56M239 79L278 108L321 78','none',jade,4),
          path('M234 47Q280 116 326 47Z',lime,jade)+line(280,81,280,115,jade,8)][k]+
        txt(280,137,[tip,edge,'分出小支','连接茎和叶片'][k],ink,13);
      return [art+note('叶片 '+['甲','乙','丙'][i]+'　观察点 '+(k+1)),'第 '+(k+1)+' 处'+(h?'请先说部位名称。':'是'+names[k]+'。')+'换标本时，保持观察点不变。',
        '甲与丙的叶尖都较尖，比较叶缘能分开。乙和丙的叶缘都有小齿，再看叶尖。这里仅辨认三张样图，不能只凭两条特征给真实植物定种。'];
    });
  add('slide-focus','显微图的比例尺|显微视野中的计数|显微镜下的倒像|显微镜的镜头与调焦',
    '移动玻片，追踪带星的细胞','从低倍找到星标，拖黄色手柄把它移到中央。换高倍，观察细胞数和比例尺长度，再微调清晰度。',
    [range('玻片左右',-5,5,0,'格'),range('玻片上下',-4,4,0,'格'),choose('物镜',['10×','20×','40×']),range('细调',0,6,3,'档')],'核对视野内的细胞数',([a,b,k,f])=>{
      const m=[1,2,4][k],x=94+9*a,y=78+9*b,r=Math.abs(3+k-f),zoom=m*10;
      let cells='',n=0;
      for(let j=-6;j<=6;j++)for(let i=-7;i<=7;i++){
        const dx=(-18*i-9*a)*m,dy=(-18*j-9*b)*m,target=i===1&&j===-1;
        if(dx*dx+dy*dy<=68**2)n++;
        if(Math.abs(dx)>68+m*10||Math.abs(dy)>68+m*10)continue;
        cells+=place(dx,dy,rect(-9,-9,18,18,target?gold:(i+j)%2?'#b4dacb':'#c9e6c0',4,jade,1)+
          ellipse(-1,1,4,3,teal)+dot(0,0,1,ink)+(target?txt(0,3,'★',ink,9):''),m);
      }
      const inside=Math.hypot(18+9*a,18-9*b)*m<=68;
      return [card(6,6,173,151)+txt(92,27,'玻片 · 目镜 10×',ink,13)+rect(22,36,139,87,sky,4,blue,1)+
        line(94,37,94,122,blue,1,'3 4')+line(23,78,159,78,blue,1,'3 4')+dot(x+18,y-18,8,gold)+txt(x+18,y-14,'★',ink,12)+
        grip(x,136,0,9)+grip(157,y,1,9,true)+rect(187,6,167,151,night,12)+
        '<svg x="187" y="6" width="167" height="147" overflow="hidden">'+place(84,72,'<g style="filter:blur('+(r*1.7)+'px)">'+cells+'</g>'+
        '<path d="M-85-72H85V75H-85Z M-68 0a68 68 0 1 0 136 0a68 68 0 1 0-136 0" fill="'+night+'" fill-rule="evenodd"/>'+
        dot(0,0,68,'none',mint,2)+line(-5,0,5,0,coral)+line(0,-5,0,5,coral)+
        rect(-35,33,70,30,night,5)+line(-5*m,41,5*m,41,paper,3)+txt(0,56,'10 μm',paper,12))+'</svg>'+
        note('总放大 '+zoom*10+'×　'+(inside?'星标在视野内':'星标已离开视野')+'　'+(r?'需要调焦':'清晰')),
        '玻片向右移，像向左移。示意视野直径约 '+(136/m)+' μm，比例尺标的实际长度固定。',
        '按细胞中心是否落在圆内计数，连同标尺遮住的区域，当前有 '+n+' 个。比较两个物镜时先让星标留在中央。调焦档位为模拟值。'];
    });
  const shoot=(x,y,height,lean=0,color=jade)=>{
    const stem=path('M0 0Q0 '+(-height*.6)+' '+lean+' '+(-height),'none',color,3);
    const leaves=repeat(3,j=>place(lean*(1-j*.29)**2,-height*(1-j*.29),
      path('M0 0Q-24 3-25-14Q-6-15 0 0Q14-22 26-10Q20 3 0 0Z',j===1?color:lime)+
      path('M-20-10L0 0L18-9','none',ink,1),.68+j*.13));
    return place(x,y,stem+leaves);
  };
  const pot=(x,y)=>place(x,y,path('M-30 0H30L21 23H-21Z','#b65c3c')+rect(-32,-3,64,7,'#ed9260',2));
  add('paired-plants','公平比较|光照强度与光照时长|可检验的生物学问题|问题、假设与预测|预测与观察结果|植物形态的测量指标|植物的伸长量与速率|观察事实与成因解释|科学/技术效益与证据范围',
    '多照两小时，幼苗长得更高吗？','先预测。让两盆的起点和测量时间一致，只改光照时长。翻到末日看高度，再对照净增长。',
    [choose('乙盆光照',['6 小时','8 小时'],1),choose('乙盆明暗',['相同','更亮']),choose('起点',['同高','乙高 2 cm']),range('观察日',0,6,4,'天')],'检查哪些证据支持预测',([d,b,t,time])=>{
      const gains=[time,[0,.6,1.3,2.2,3.6,4.9,6.6][time]*d+time*(1-d)+b*time*.25],conf=b||t;
      const h=gains.map((n,i)=>+(n+4+i*t*2).toFixed(2));
      let art='';
      for(const j of [0,1]){
        const x=90+180*j,y=114;
        art+=card(x-83,5,166,151)+rect(x-75,11,150,108,b&&j?'#ffe1a9':ivory,6)+
          dot(x+53,28,b&&j?14:10,gold)+repeat(5,i=>line(x-56,y-i*15,x-48,y-i*15,ink,1)+txt(x-59,y-i*15+4,i*3,ink,11,'end'))+
          pot(x,y)+shoot(x,y,h[j]*5)+dot(x,y-h[j]*5,3,coral)+line(x-48,y-h[j]*5,x,y-h[j]*5,coral,1.5,'2 3')+
          txt(x+4,29,(j?'乙  ':'甲  ')+(j&&d?8:6)+' h',ink,13)+txt(x,151,h[j]+' cm',jade,13);
      }
      const diff=+(gains[1]-gains[0]).toFixed(2);
      return [art+note('第 '+time+' 天　净长差（乙 − 甲） '+diff+' cm'),
        '甲长了 '+gains[0]+' cm，乙长了 '+ +gains[1].toFixed(2)+' cm。按红点读主茎高度，示例数据仅描述这两盆。',
        !d?'两盆每天受光时间相同，不能用来比较光照时长。':conf?'除时长外还改变了'+[b?'光照强度':'',t?'初始高度':''].filter(Boolean).join('和')+'。先让它们一致。':!time?'只有起点，还缺后续读数。':'两盆的受光时长不同。第 '+time+' 天，乙净增长'+(diff===0?'与甲相同':diff>0?'比甲大':'比甲小')+'。想推广结论，还要看多盆重复观察的结果。'];
    });
  add('shoot-light','幼苗的向光性|植物的分生组织|科学/植物的定向生长',
    '给幼苗换一扇窗','点左右窗，拖动时间线看幼苗弯向哪里。暂停后找出差异伸长的部位。',
    [choose('光从哪里来',['左侧','上方','右侧']),range('观察时刻',0,4,3,'段'),choose('标记',['生长区','茎基部'])],'看看哪侧伸长较多',([k,t,z])=>{
      const bend=(k-1)*t*12,h=42+13*t;
      return [rect(6,5,348,151,night,8)+tap(0,0,rect(17,25,24,79,k===0?gold:gray))+
        tap(0,1,rect(132,9,96,13,k===1?gold:gray))+tap(0,2,rect(319,25,24,79,k===2?gold:gray))+
        path(['M41 25L241 115L41 104Z','M132 22L228 22L280 130H80Z','M319 25L119 115L319 104Z'][k],'#ffe8aa42')+
        pot(180,128)+shoot(180,128,h,bend)+repeat(5,i=>line(168+bend*(i/5)**2,128-h*i/5,192+bend*(i/5)**2,128-h*i/5,paper,1.3))+
        dot(z?180:180+bend*.73,z?119:128-h*.83,18,'none',gold,2.5)+note(k===1?'上方来光　两侧大致同步':'单侧来光　'+(t?'新长的茎逐渐偏向光源':'起点仍直立')),
        '切换窗口从同一起点重新比较。黄色圆圈标出'+(z?'较成熟的基部':'近顶端的生长区')+'。',
        '茎尖附近有分生组织，伸长主要发生在近顶端的幼嫩部分。单侧光下，背光侧通常伸长较多，幼茎弯向光源。'];
    });
  add('strawberry','有性与无性生殖|生长、发育与繁殖|科学/有性与无性生殖',
    '草莓旁的小苗从哪里来？','点左边的匍匐茎或右边的花，沿时间线找新个体的起点。试试把只长新叶的情况放进来。',
    [choose('追踪',['匍匐茎','种子','新叶']),range('进度',0,3,2,'段')],'核对繁殖证据',([k,t])=>{
      const flower=(x,y)=>place(x,y,repeat(5,i=>place(0,0,ellipse(0,-9,7,9,paper,rose),1,72*i))+dot(0,0,6,gold));
      const fruit=place(275,55,path('M-18-9Q0-19 18-9Q15 9 0 21Q-16 10-18-9Z',coral)+repeat(3,i=>dot(i*9-9,-2,1.5,gold)+dot(i*5-5,6,1.3,gold))+
        path('M-16-15L-5-11L0-21L5-11L16-15L0-5Z',jade));
      const msg=[['母株','茎沿地面伸出','茎节处长根、长叶','幼株可独立生活'],['母株开花','传粉受精','形成果实和种子','种子萌发成苗'],['母株','新叶出现','叶片张开','母株增大']][k][t];
      let art=outside()+rect(0,119,360,46,bark,0)+shoot(173,119,69)+
        tap(0,0,chip(70,23,93,'匍匐茎',k===0))+tap(0,1,chip(285,23,92,'种子',k===1));
      if(!k&&t)art+=path('M173 113Q122 70 71 118','none',jade,3)+(t>=2?shoot(71,119,t===2?22:55)+path('M71 119L60 141M71 119L80 153M71 119V146','none',ivory,2):'');
      if(k===1)art+=path('M174 99Q226 31 266 54','none',jade,3)+(t>=2?fruit:flower(275,55))+
        (t===1?repeat(4,i=>dot(240+i*6,53-i%2*6,3,ochre)):'')+(t===3?arrow(296,67,311,101)+shoot(277,119,19)+ellipse(277,121,7,3,gold):'');
      if(k===2&&t)art+=dot(211,71,24,'none',gold,3)+place(187,92,path('M0 0Q5-43 38-39Q39-6 0 0Z',jade),t*.32);
      return [art+note(msg),'第 '+(t+1)+' 帧，'+msg+'。'+(t===3?'现在判断新苗来自哪一部分。':'继续向右看下一帧。'),
        ['匍匐茎的茎节长出幼株，来自母株营养器官，没有两性生殖细胞结合。','图中种子的胚来自受精卵，属于有性生殖。种子萌发是后续发育。','同一株草莓增加叶片，尚没有第二个个体，不能仅凭变大判断发生繁殖。'][k]];
    });
  const animal=(x,y,k)=>{
    let body=dot(0,0,9,ivory,ochre,1.5)+dot(-2,-2,3,gold);
    if(k===1)body=repeat(5,j=>dot(17-9*j,4*Math.sin(j*1.4),7,j===4?jade:lime,jade)+line(17-9*j,8,16-9*j,11,ink))+dot(-19,-5,2,paper);
    if(k===2)body=ellipse(0,0,13,22,'#efd09a',bark,1.6)+repeat(4,j=>path('M-11 '+(-8+j*6)+'Q0 '+(-3+j*6)+' 11 '+(-10+j*6),'none',bark,1));
    if(k===3)body=path('M0-4C-39-48-31 10-16 3C-32 23-6 26 0 5C6 26 32 23 16 3C31 10 39-48 0-4Z',orange,ink,1.5)+
      dot(-14,-6,5,gold)+dot(14,-6,5,gold)+ellipse(0,1,3,15,ink)+path('M-6-19L0-8L6-19','none',ink,1);
    if(k===4||k===5)body=place(0,0,ellipse(1,0,20,6,teal)+dot(-14,-3,7,lime,jade)+dot(-16,-4,2,ink)+path('M-14-3L-22-15M-3 2L-10 11M13-3L4-14L-4 10M8-1L23 9','none',jade,2)+(k===5?path('M-6-7L27-1L-5 2Z',mint,ink):''),k===4?.62:1);
    return place(x,y,body);
  };
  add('insect-calendar','个体发育与变态|发育顺序与阶段历时|家蚕、茧与蚕丝|动物繁殖的阶段证据|科学/个体发育与变态',
    '沿日历看昆虫的变化','拖动日标，观察每段持续多久。换一种昆虫，再找蛹期。这里用虚构观察日记表示先后和时长。',
    [choose('观察对象',['蝴蝶','蝗虫','家蚕']),range('从记录开始',0,40,25,'天'),choose('茧的视图',['外观','剖面'])],'读懂分段边界',([k,t,open])=>{
      const cuts=k===1?[0,8,32,41]:[0,5,24,34,41],stages=k===1?[0,4,5]:[0,1,2,3],i=cuts.findLastIndex(n=>n<=t),s=stages[i];
      const names=['卵','幼虫','蛹','成虫','若虫','成虫'],silk=k===2&&s===2;
      const picture=(x,y,n)=>k===2&&n===3?animal(x,y,n).replaceAll(orange,'#f1e7d8'):animal(x,y,n);
      return [card(6,5,348,152)+stages.map((a,j)=>{
        const x=180+(j-(stages.length-1)/2)*81;
        return tap(1,cuts[j],rect(x-38,12,76,83,j===i?ivory:sky,8,j===i?ochre:sky,1.5)+
          (a===2&&k===2?ellipse(x,46,24,30,'#ffedc0',ochre,1.4)+(!open?repeat(6,z=>line(x-18,34+z*5,x+17,31+z*5,ochre,1)):picture(x,46,a)):picture(x,46,a))+txt(x,87,names[a]));
      }).join('')+repeat(stages.length,j=>rect(26+cuts[j]*7.5,110,(cuts[j+1]-cuts[j])*7.5,11,j===i?orange:teal,1,ivory))+
        cuts.slice(0,-1).map(c=>txt(26+c*7.5,148,c+'日',ink,12)).join('')+grip(26+t*7.5,116,1,7.5)+
        note(silk?(open?'外层为茧　内部是蛹':'茧由蚕丝构成　试试剖面'):'当前观察到'+names[s]+'　已过 '+(t-cuts[i])+' 天'),
        names[s]+'从第 '+cuts[i]+' 天记起。'+(i===stages.length-1?'记录结束时仍是成虫，无法得到完整成虫期。':'到第 '+cuts[i+1]+' 天转入下一阶段，历时 '+(cuts[i+1]-cuts[i])+' 天。'),
        ['蝴蝶有蛹期，幼虫和成虫形态差别明显。','蝗虫从若虫发育到成虫，不经过蛹期。','蚕在幼虫末期吐丝结茧，之后在茧内化蛹。茧和蛹是两个不同的对象。'][k]];
    });
  add('tissue-view','叶肉组织的排列|模式图与观察图像|观察、命名与解释的先后|生物模型的功能对应|科学/生命活动的证据',
    '从切面找叶片的四层结构','点左图，比较观察示意与理想化模型。换到带叶脉的切面，看看局部能代表多大范围。',
    [choose('区域',['上表皮','栅栏组织','海绵组织','下表皮'],2),choose('左图',['观察示意','模式图']),choose('位置',['叶脉间','靠近叶脉'])],'辨别图像能直接说明什么',([k,m,v])=>{
      const names=['上表皮','栅栏组织','海绵组织','下表皮'],levels=[22,50,101,138];
      const section=(x,y,scale,ideal,offset=0)=>{
        const cell=(a,b,w,h,c,seed,green)=>rect(a,b,w,h,c,green?6:4,jade,1)+(green?repeat(3,i=>dot(a+4+(seed+i*9)%(w-6),b+4+(seed*3+i*7)%(h-6),1.7,jade)):'');
        const rows=repeat(4,i=>tap(0,i,repeat(i===2?12:8,j=>{
          const dev=ideal?0:Math.sin(j*12.1+i*5+offset)*2;
          if(i===2)return cell(5+(j%6)*26+(j>5?8:0),79+22*~~(j/6)+dev,18+dev,16,mint,j,true);
          return cell(j*20+3,i===0?13:i===1?33:129,20,i===1?39+dev:17,i===1?lime:ivory,j,i===1);
        })));
        return place(x,y,rows+(v?ellipse(104,91,27,35,ivory,bark,1.5)+repeat(6,j=>dot(94+j%3*10,82+~~(j/3)*17,5,j<3?sky:rose,ink,1)):'')+
          rect(1,[11,31,75,127][k],165,[21,44,51,21][k],'none',4,coral,2.6),scale);
      };
      return [card(5,4,175,152)+section(11,3,.98,m)+card(187,4,167,152)+
        txt(270,27,names[k],ink,16)+place(270,75,repeat(3,i=>rect(-53+i*36,k===1?-29:-17,k===2?23:34,k===1?58:33,[ivory,lime,mint,ivory][k],7,jade,1.5)+
        (k===1||k===2?repeat(3,j=>dot(-47+36*i+4*j,-10+j*8,3,jade)):'')))+
        txt(270,134,['外层紧密','较长而密','间隙较多','另一侧外层'][k],jade,14)+note((m?'规则化模型':'模拟视野')+'　'+(v?'包含叶脉':'避开叶脉')+'　红框第 '+(k+1)+' 层'),
        '此图模拟一类常见双子叶植物叶片，显示的是位置与排列。'+(v?'中央束状结构也进入了切面。':'点选另一排细胞比较间距。'),
        '细胞的位置、形状和间隙可以对照。要证明气体交换或光合作用的强弱，还需要对应的测量数据。两幅图都经过简化，颜色没有按实物还原。'];
    });
  add('habitat-sample','种群数量与密度|分布范围、密度与种群趋势|生境利用的证据|野外观察的时空定位|动物行为的观察记录|科学/抽样范围与代表性|科学/观察对行为的影响',
    '水边看到的鸟能代表整个公园吗？','点一个地块抽样。把样区移向林地，再翻开全图，比较按样区估计的数量与全园同一时刻的记录。',
    [range('地块号',1,6,2,'号'),choose('范围',['一块','整列','全园']),choose('时段',['上午','下午']),choose('底图',['抽样','揭开全图'])],'核对估计偏差',([a,b,t,h])=>{
      const nums=t?[4,2,2,3,4,5]:[7,2,0,6,3,2],selected=j=>b===2||b===1&&j%3===(a-1)%3||j===a-1;
      let n=0,count=0;
      const art=repeat(6,j=>{
        const x=7+(j%3)*115,y=6+Math.floor(j/3)*76,sel=selected(j);
        if(sel){count+=nums[j];n++}
        return tap(0,j+1,rect(x,y,111,72,[sky,'#dbedb4',mint][j%3],6,sel?coral:paper,sel?3:1)+
          (j%3===2?tree(x+94,y+68,.8):j%3===0?repeat(3,i=>path('M'+(x+18+i*22)+' '+(y+61)+'q6 5 12 0','none',teal,2)):'')+
          txt(x+12,y+17,j+1,ink,12)+(!sel&&!h?txt(x+55,y+45,'？',teal,22):repeat(nums[j],i=>place(x+23+i%4*20,y+24+Math.floor(i/4)*24,path('M-7-4Q-2-7 0 0Q2-7 7-4','none',ink,2.5)))));
      });
      const estimate=count/n*6,total=nums.reduce((a,b)=>a+b);
      return [art+note('样区 '+n+' 公顷　记录 '+count+' 只　估计全园 '+estimate+' 只'),
        '每块面积 1 公顷。样区密度为 '+ +(count/n).toFixed(2)+' 只/公顷。'+(h?'同一时刻全园共 '+total+' 只。':'点「揭开全图」核对。'),
        '估值'+(estimate===total?'与全园总数一致':(estimate>total?'偏高 ':'偏低 ')+Math.abs(estimate-total)+' 只')+'。水边、草地和林地的分布有差别。比较两个时段时，某地块数量变化也可能来自迁移。'];
    });
  add('origin-record','生命起源的假说与证据|生物学史料与实物证据|生物资料的出处与复核|全称判断与反例',
    '一条线索能把时间推到多早？','打开地层档案。把样品和记录对齐，再选择它支持的说法。这里用虚构岛屿和相对年代练习证据判断。',
    [choose('样本',['岩石印痕','疑似痕迹','旧笔记']),choose('复核',['记录齐全','地点缺失','有相反记录']),choose('判断',['当时有生命','最早的起源','以后都一样'])],'检查证据是否够用',([k,t,a])=>{
      const y=[36,85,135][k],ok=k===0&&t===0&&a===0;
      const fossil=n=>repeat(5,i=>ellipse(0,-11+i*5,11-Math.abs(i-2)*2,4,n?ivory:'#dbb575',bark,1))+line(0,-12,0,14,bark,1);
      return [card(7,5,161,152)+repeat(3,i=>tap(0,i,rect(14,12+i*47,146,45,['#f3d798','#cda078','#a6816d'][i],5,k===i?ink:paper,2)+
        txt(37,39+47*i,['新','中','老'][i])+place(96,35+47*i,[fossil(0),path('M-16-9L-3 0L16-8L6 9L-10 12','none',bark,3),txt(0,5,'？',ivory,18)][i])))+
        arrow(161,y,182,y)+card(185,5,168,152)+txt(269,31,['化石 · 已复核','形状相似','笔记 · 无标本'][k])+
        place(269,74,[fossil(1),path('M-16-9L-3 0L16-8L6 9L-10 12','none',bark,3),rect(-17,-19,36,40,ivory,2,bark)+repeat(4,i=>line(-11,-13+i*8,11,-13+i*8,bark,1))][k],1.5)+
        txt(269,137,['位置可查','无法定位','记录冲突'][t],t?coral:jade)+note(ok?'支持这一地层有过生命':'需要限定结论或增加证据'),
        ['上层发现原位保存的化石。','中层纹路成因未定。','老层只有一则文字记载。'][k]+['档案能对应到这一层。','档案缺少出土地。','另一则记录指向不同地层。'][t],
        '已确认的原位化石可以说明相应时期存在生命。最早发现的证据也不能单独还原生命如何起源，更不能据此断定后来的生命都一样。'];
    });
  add('nerve-arc','反射与神经调节|神经系统的信息传递|先天反射与学习|科学/反射与神经调节',
    '追一条膝跳反射的信号','点图中编号，沿信号方向读出每一站。暂停其中一段，再看后面的肌肉能否接到这次信号。',
    [range('信号走到',1,5,3,'站'),choose('通路',['完整','传入暂停','传出暂停']),choose('对照',['反射','主动伸腿'])],'检查动作与通路',([t,b,k])=>{
      const sites=[[116,66],[187,31],[262,78],[194,131],[96,105]],names=['感受器','传入神经','脊髓中枢','传出神经','效应器'];
      const last=k?Math.max(3,t):t,end=b===1&&!k?2:b===2?4:5,at=Math.min(last,end),blocked=at<last;
      const label=k&&at===3?'下行指令':names[at-1],fire=at===5;
      let art=card(7,5,346,151)+path('M38 35L83 88L58 138','none','#deb580',22)+
        path('M38 35L83 88L58 138','none','#f6dfbf',16)+
        (fire?path('M80 90L127 135','none',mint,19)+path('M80 90L127 135','none',jade,3):'')+
        path('M53 31Q103 46 93 89Q67 88 53 31Z',rose,coral,1.5)+
        path('M275 25Q321 44 297 80Q325 133 258 138Q278 110 251 94Q229 70 266 55Z',mint,jade,2);
      if(k)art+=arrow(288,28,269,59,blue)+txt(311,23,'脑',blue,13);
      for(let j=0;j<4;j++){
        const [x,y]=sites[j],[u,v]=sites[j+1],color=b&&end===j+1&&!(k&&b===1)?coral:j<at-1&&(!k||j>=2)?jade:gray;
        art+=line(x,y,u,v,color,3)+arrow(x+(u-x)*.4,y+(v-y)*.4,x+(u-x)*.6,y+(v-y)*.6,color);
        if(color===coral)art+=dot((x+u)/2,(y+v)/2,11,coral)+txt((x+u)/2,(y+v)/2+5,'×',paper,17);
      }
      art+=sites.map(([x,y],j)=>tap(0,j+1,dot(x,y,14,j===at-1?gold:paper,ink,1.5)+txt(x,y+5,j+1))).join('');
      return [art+note((k?'主动伸腿':'膝跳反射')+'　'+label+(blocked?' · 通路暂停':'')),
        k?'主动运动指令来自大脑，图中从第 3 站起比较共同的传出部分。':'示意感受器、传入神经、中枢、传出神经与效应器的关系。'+(fire?'肌肉收到信号，收缩带动小腿运动。':'继续沿箭头读图。'),
        blocked?'被暂停的这段不能传递信号。这里只描述图中这一条路径。':k?'主动动作与反射可能出现相似外观，启动信号的来源不同。':'膝跳反射的基本中枢位于脊髓，感觉信息也可上传至脑。图中省略了其他神经通路。'];
    });
  add('year-rings','树干的年轮|气候趋势与生态响应|科学/季节与物候',
    '年轮更宽的那年，花开得也早吗？','拖动年份，比较一棵树的年轮、花期和春季温度。选最近三年或六年，看看是否总是如此。',
    [range('第几年',1,6,4,'年'),choose('年份范围',['六年','近三年']),choose('曲线',['始花日序','春季均温'])],'检验“每年都如此”',([n,k,h])=>{
      const starts=k?3:0,idx=Math.max(n-1,starts),r=[8,18,31,37,53,64],bloom=[94,91,83,85,78,80],temp=[11,12,14,13,16,15],x=i=>206+(i-starts)*25*(k?2:1),y=i=>h?109-(temp[i]-10)*10:53+(bloom[i]-76)*3;
      const a=card(6,6,158,150)+repeat(6,j=>tap(0,6-j,dot(84,81,r[5-j],idx===5-j?gold:j%2?'#e6bf93':'#f8e3b7',bark,1.3)))+
        line(84,81,84+r[idx],81,ink,1.5)+dot(84,81,2,bark)+card(172,6,181,150)+txt(262,29,h?'均温 / ℃':'当年日序')+
        repeat(6-starts,j=>{
          const i=j+starts;
          return (j?line(x(i-1),y(i-1),x(i),y(i),teal,2):'')+tap(0,i+1,dot(x(i),y(i),idx===i?8:5,idx===i?gold:jade,ink,1)+txt(x(i),145,i+1,ink,13));
        });
      return [a+note('第 '+(idx+1)+' 年　花开在第 '+bloom[idx]+' 天　春季 '+temp[idx]+' ℃'),
        '按同一比例绘制，所选年轮宽 '+(r[idx]-(r[idx-1]||0))+' 个图示单位。'+(idx>n-1?'已定位到最近三年中的第一年。':'点环或折线上的点对照。'),
        '第 4 年比第 3 年开花晚，年轮较窄。第 6 年开花也比第 5 年晚。只有一棵树六年的示例数据，不能把年轮宽度或花期完全归因于气温。'];
    });
  add('cohort','人群比例与合并统计|健康调查的适用人群|健康资料中的区间与单位|卫生宣传与效果证据|科学/健康状况的连续观察|科学/健康风险与个体判断',
    '两个班合起来，比例是多少？','班级记录的是完成活动日志的人数。改变乙班人数，观察合并比例。再对照同一批同学前后的变化。',
    [range('乙班人数',10,50,40,'人',10),choose('观察时段',['活动前','活动后']),choose('调查范围',['甲班','乙班','两个班'],2)],'检查分母与调查范围',([n,k,a])=>{
      const x=k?14:12,y=n*(k?4:2)/10,count=[x,y,x+y][a],total=[20,n,n+20][a];
      return [card(6,6,348,151)+[20,n].map((v,i)=>{
        const left=i?197:28,num=i?y:x;
        return tap(2,i,rect(left-11,15,156,132,a===2||i===a?sky:ivory,7)+txt(left+66,37,(i?'乙':'甲')+'班　'+num+' / '+v)+
          repeat(v,j=>dot(left+7+13*(j%10),56+13*Math.floor(j/10),5,j<num?jade:paper,jade,1))+txt(left+66,139,Math.round(num/v*100)+'%',jade));
      }).join('')+note('完成 '+count+' 人　调查 '+total+' 人　占 '+ +(100*count/total).toFixed(1)+'%'),
        '同一份模拟名册，实心点表示该时段已交日志。改变乙班人数会更换整份示例。',
        '应先分别合计人数和总人数。班级人数相等时两班比例的平均值才总与合并值一致。前后变化不能单独证明活动有效，也不能据此判断某个人的健康。'];
    });
  add('desk-position','科学/位置与路线',
    '从杯子看，小车在哪边？','点杯子或书，换个地方开始看。再把小车挪到最右边。所有人面朝桌子。',
    [choose('从哪里看',['杯子','书']),choose('小车放在',['最左边','中间','最右边'],1)],'读出一句完整的位置说明',([k,i])=>{
      const x=50+i*128,c=i===0?178:50,b=i===2?178:306,ref=k?b:c,side=x>ref?'右':'左',name=k?'书':'杯子';
      return [card(6,5,348,151)+rect(9,103,342,14,'#d3ac84',4)+rect(ref-37,14,74,87,ivory,7,ochre,1.8)+
        tap(0,0,place(c,100,path('M12-36C42-42 41-8 12-12','none',blue,6)+rect(-20,-44,37,44,sky,7,blue,2)+ellipse(-1,-42,18,6,paper,blue,2)+txt(0,-60,'杯子')))+
        tap(0,1,place(b,100,rect(-30,-38,60,37,orange,4)+rect(-26,-33,56,28,ivory,4)+line(-19,-24,21,-24,ochre,2)+line(-19,-15,18,-15,ochre,2)+txt(0,-60,'书')))+
        place(x,100,path('M-38-7V-23L-20-25L-10-42H11L25-25L37-21V-7Z',jade)+rect(-9,-39,20,14,sky,3)+dot(-21,-7,9,ink)+dot(21,-7,9,ink)+txt(0,-60,'小车'))+
        arrow(ref,137,x,137,coral)+dot(ref,137,5,jade)+note('从'+name+'开始，向'+side+'找到小车'),
        '沿着下面的箭头，从'+name+'看向小车。小车在'+name+'的'+side+'边。',
        '换一个起点，再说一遍。'+(i===1?'小车在杯子的右边，也在书的左边。':'小车到了最'+side+'边，从杯子和书看，它都在'+side+'边。')];
    });
  return bank;
})();
