// Geographic observations. Schematics are local teaching models. They do not
// depict administrative boundaries. Numerical examples are marked as such.
const atlas869Labs=(()=>{
  const {labs,lab,range:R,choose:C,ink,teal,mint,blue,sky,ochre,gold,orange,ivory,paper,
    rect,dot,line,path,txt,place,repeat,tap,grip,tree,person,label}=projectLabKit('atlas-869');
  const ocean='#41496a',sea='#87b8bf',wash='#e9ecf6',forest='#186753',leaf='#79bd89',lime='#d7e8a3',clay='#ba663e',earth='#80442a',
    plum='#665688',rose='#a73553',peach='#ffe2cc',night='#123448',sand='#fed68a',fog='#e2e2ee',slate='#527281',snow='#f8f7fb';
  const PI=Math.PI,sin=a=>Math.sin(a*PI/180),cos=a=>Math.cos(a*PI/180),fmt=(v,d=2)=>+v.toFixed(d);
  const oval=(x,y,a,b,c,s='none',w=1)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="'+c+'" stroke="'+s+'" stroke-width="'+w+'"/>';
  const fade=(opacity,a)=>'<g opacity="'+opacity+'">'+a+'</g>';
  const words=(x,y,t,w=320,c=ink,size=15)=>txt(x,y,t,c,Math.min(size,w/String(t).length));
  const tag=(x,y,t,w=98,bg=paper,c=ink)=>rect(x-w/2,y-14,w,28,bg,8)+words(x,y+5,t,w-9,c);
  const arrow=(x,y,u,v,c=ocean,w=2)=>line(x,y,u,v,c,w)+place(u,v,path('M1 0L-9 -5V5Z',c),1,Math.atan2(v-y,u-x)*180/PI);
  const track=(i,n,max,x=29,y=178,w=302)=>line(x,y,x+w,y,fog,6)+line(x,y,x+w*n/max,y,ocean,6)+grip(x+w*n/max,y,i,w/max);
  const split=(a,b)=>rect(0,0,360,200,fog,0)+rect(5,5,172,190,snow,11)+rect(183,5,172,190,snow,11)+tag(91,24,a,160,wash,ocean)+tag(269,24,b,160,mint,forest);
  const board=(c=snow)=>rect(0,0,360,200,c,0);
  const head=(t,c=snow)=>board(c)+tag(180,20,t,302,ocean,paper);
  const choose=(labels,k,i,y=178)=>repeat(labels.length,j=>{const w=343/labels.length;return tap(i,j,tag(8.5+(j+.5)*w,y,labels[j],w-6,k===j?ocean:paper,k===j?paper:ink))});
  const pin=(x,y,c=rose)=>dot(x,y,9,paper)+dot(x,y,6,c);
  const panel=(x,y,w,h,c=paper)=>rect(x+1,y+2,w,h,fog,7)+rect(x,y,w,h,c,7,'#b7d4d8',1);
  const frame=(x,y,w,h,dx,dy,c='#b8d8dd')=>repeat(dx+1,i=>line(x+i*w/dx,y,x+i*w/dx,y+h,c,1))+repeat(dy+1,i=>line(x,y+i*h/dy,x+w,y+i*h/dy,c,1));
  const sun=(x,y,s=1)=>place(x,y,dot(0,0,14,gold,orange,1)+repeat(12,i=>place(0,0,line(0,-19,0,-24,ochre,2),1,i*30)),s);
  const cloud=(x,y,s=1,c=paper)=>place(x,y,dot(-19,0,12,c)+dot(1,-8,17,c)+dot(23,0,12,c)+rect(-20,0,43,12,c),s);
  const house=(x,y,s=1,c=clay)=>place(x,y,rect(-13,-17,26,18,ivory,1,slate,1)+path('M-17 -17L0 -31L17 -17Z',c)+rect(-5,-11,9,12,ocean,1),s);
  const peak=(x,y,s=1,c=slate)=>place(x,y,path('M-55 0L-7 -58L4 -68L54 0Z',c)+path('M-20 -42L4 -68L24 -41L10 -49L5 -42L-7 -50Z',snow),s);
  const register=(table,models)=>{
    for(const [slug,title,note,kind,...args] of table){
      const id=slug, [prompt,controls,draw,check='对照知识要点']=models[kind](...args);
      if(labs[id])throw Error('Duplicate geography activity '+slug);
      lab(id,title,'atlas-869-'+kind+'-'+slug,'教学示意。'+prompt,controls,check,(state,show)=>{
        const [art,readout,explain='']=draw(state,show);
        return [art,readout,explain+note];
      });
    }
  };

  const abs=Math.abs,clamp=(x,min,max)=>Math.max(min,Math.min(x,max));
  const sum=a=>a.reduce((s,v)=>s+v,0),ids=n=>Array.from({length:n},(_,i)=>i),rad=a=>a*PI/180;
  const navy='#112f47',ice='#e9f7fb';
  const arrows=(x,y,u,v,c=ocean)=>arrow(x,y,u,v,c)+arrow(u,v,x,y,c);
  const bar=(x,y,w,a,b,c=teal,d=gold,h=18)=>rect(x,y,w,h,d,4)+rect(x,y,w*a/b,h,c,4);

  const water='#abdce5',deep='#1d6b86',grass='#dfebc7',rock='#967357',amber='#e9ad61';
  const north=(x=333,y=28)=>place(x,y,dot(0,0,19,paper)+path('M0 -17L-6 2L0 -2L6 2Z',rose)+words(0,14,'北',18,ink,11));
  const waves=(x,y,s=1)=>place(x,y,repeat(2,i=>path('M-15 '+(i*6)+'q5 6 10 0t10 0t10 0','none',deep,1.5)),s);
  const ship=(x,y,s=1)=>place(x,y,path('M-20 -6H22L14 4H-11Z',ocean)+rect(-8,-14,16,8,ivory,1)+rect(4,-23,3,9,clay,1)+waves(0,6,.87),s);
  const city=(x,y,s=1)=>place(x,y,repeat(3,i=>rect(i*13-20,-20-i*5,12,20+i*5,[blue,teal,rock][i],1)+repeat(2+i,j=>rect(i*13-17,-8-j*6,6,3,ivory,0))),s);
  const fields=(x,y,s=1)=>place(x,y,rect(-25,-15,50,30,lime,3,forest)+repeat(5,i=>line(i*10-23,12,i*10-17,-12,teal,3)),s);
  const ridge=(x,y,s=1)=>place(x,y,peak(-18,0,.52,rock)+peak(14,0,.72,slate)+peak(32,0,.34,teal),s);
  const chartTitle=(s)=>tag(180,20,s,295,navy,paper);
  const blockLabel=(i,n,k,x,y,s,w=80)=>tap(i,n,tag(x,y,s,w,k===n?navy:paper,k===n?paper:ink));

  const landmark=()=>['同在北京的地标用途与修建时期可以不同。先比较位置，再逐层补入年代与活动记录。地标图为示意，不按实测方向和距离排列。',[C('看向',['故宫','人民大会堂']),C('对照',['建筑图','核对时期','核对用途'])],([s,k])=>{
    const labels=['故宫','人民大会堂'],period=['明清宫城','现代建筑'],roles=['古都遗产','公共会议'];
    return [split(...labels)+repeat(2,i=>tap(0,i,
      (i?rect(198,92,143,47,ivory,2,earth,1)+repeat(8,j=>rect(206+j*17,96,9,42,sand,1,rock))+
        rect(193,77,153,16,clay,2)+rect(216,67,108,11,sand,2):
        repeat(3,j=>place(91,136-j*22,rect(-59+j*10,-22,118-j*20,24,clay,1)+path('M'+(-72+j*10)+' -17l'+(72-j*10)+' -20l'+(72-j*10)+' 20Z',gold,earth))))+
      rect(17+178*i,49,148,101,'none',4,s===i?deep:fog,2)+words(90+179*i,173,[labels,period,roles][k][i],149))),
      labels[s]+'。'+['图像显示建筑差异，仍需查名称和资料。','时期资料为'+period[s]+'。','用途记录指向'+roles[s]+'。'][k]];
  }];
  const forumEvidence=()=>['把组织文件与论坛议程放在两条轨道上。选择已取得的材料层次，沿议题走向看哪一步属于讨论、决议或实施。此为教学示例，不描述具体会议结果。',[C('核查',['组织职能','论坛议程']),R('资料层次',0,3,1,'层'),C('执行记录',['未获','已获'])],([s,t,h])=>{
    const v=s?['名称','会议议题','协调讨论','会议记录']:['名称','组织文件','职责范围','工作安排'];
    return [head(s?'论坛 · 国际经济议题':'组织 · 贸易相关事务')+repeat(4,i=>blockLabel(1,i,t,49+i*87,65,v[i],82)+
      (i?line(49+(i-1)*87,102,49+i*87,102,i<=t?deep:fog,4):'')+dot(49+i*87,102,8,i<=t?teal:paper,deep))+
      tag(180,136,h?'已另查执行记录':'执行情况待查',207,h?mint:ivory)+track(1,t,3,49,180,261),
      '只凭名称不能推出内容。已读到'+v[t]+'。'+(s?'二十国集团案例要看协调议程。':'世界贸易组织案例要看职能文本。')+(h?'实际执行按独立记录核实。':'尚未核实执行。')];
  }];
  const drillEvidence=()=>['比较两校防灾教育的示例参与比例。资料显示参与人数、手册份数或活动照片时，选择能计算参与率的记录。总人数按学校分别核对。',[C('资料',['现场照片','手册数量','到场登记'],2),R('乙校人数',4,12,8,'百人'),R('乙到场人数',1,8,4,'百人')],([k,total,n])=>{
    const a=[6,total],b=[3,n];
    return [split('甲校 · 600 人','乙校 · '+total*100+' 人')+repeat(2,i=>{
      const x=30+i*178;
      return repeat(12,j=>{const u=x+(j%4)*34,v=75+32*Math.floor(j/4);
        return rect(u-7,v-22,30,30,j<a[i]?mint:fog,3)+(j<b[i]?k===1?rect(u,v-13,14,16,sand,1,rock):person(u+7,v+4,k===2?j<a[i]?deep:rose:slate,.57):'');
      })+words(x+58,171,k===2?b[i]<=a[i]?fmt(100*b[i]/a[i],1)+'%':'人数冲突':k?'手册数':'现场记录',139);
    }),'乙校总人数 '+total*100+'，预置参与 '+n*100+' 人。'+(k===2?n>total?'到场超出总数，先复查。':'已用各校总人数作分母。':'仅凭'+(k?'手册数量':'现场照片')+'不能计算参与率。')];
  }];
  const roadPast=()=>['在同一片示例山地叠加古道和现代线路，切换三种历史材料，核对路线位置、行路感受与今天用途。古今线位未按真实地图绘制。',[R('沿程',0,8,4,'格'),C('图层',['古道','现代线路','叠加'],2),C('资料',['路线图','行路文字','通行记录'])],([t,k,h])=>{
    const p=(i,q)=>[27+38*i,q?119-5*i:93+30*sin(i*110)];
    return [board(grass)+repeat(4,i=>ridge(52+i*80,90+i%2*43,.94))+
      repeat(2,j=>j===k||k===2?repeat(8,i=>line(...p(i,j),...p(i+1,j),j?deep:earth,j?5:3,j?'':'5 4'))+pin(...p(t,j),j?teal:rose):'')+
      chartTitle(['图上位置','文字记述','实际通行'][h])+track(0,t,8),
      '查看'+['古道','现代线路','两期线路'][k]+'第 '+t+' 格。'+['示意图可以对读地形和路线。','文字可说明行路感受，不能精确测长。','现有交通用途要核对当期通行记录。'][h]];
  }];
  const sourcesWetland=()=>['高原上三个不同的河源区分别连到各自水系。移动水滴追踪一条路线，叠加生境调查点。河道只示意彼此独立的联系，不标边界、实际方向和距离。',[C('河源',['长江','黄河','澜沧江']),R('追踪',0,6,2,'格'),C('叠加',['水系','生境记录'])],([k,t,h])=>{
    const p=(i,j)=>[44+45*j,62+i*42+7*sin(60*j+i*90)];
    return [head('三江源 · 河源与生境',grass)+repeat(3,i=>ridge(33,70+42*i,.54)+
      repeat(6,j=>line(...p(i,j),...p(i,j+1),i===k&&j<t?deep:sea,5))+
      tap(0,i,dot(...p(i,0),9,i===k?clay:paper,rock))+
      (h?repeat(i+1,j=>tree(103+47*j,68+i*42,.54)):'')+
      words(327,68+42*i,['长江','黄河','澜沧江'][i],51))+
      pin(...p(k,t))+track(1,t,6,44,183,270),
      ['长江','黄河','澜沧江'][k]+'源区，沿程 '+t+' 格。'+(h?'树形为示例生境调查点，保护功能要查物种记录。':'上游来水向下游输送，不同河道不可并成同一条。')];
  }];
  const wetVillage=()=>['观察示例水乡俯视图。先追踪自然水岸，再叠加桥梁、民居和园林路径。拖动取景位置，判断同一画面中能否同时包含自然与人文要素。',[R('观察位置',0,6,3,'格'),C('显示',['岸线','营造','合看'],2)],([t,k])=>{
    const x=39+47*t;
    return [board(grass)+(k!==1?path('M0 19Q98 157 173 89Q269 27 360 130','none',water,45)+tree(92,72)+tree(273,152):'')+
      (k?repeat(3,i=>house(120+41*i,147,.83))+line(170,52,184,131,rock,10)+line(170,52,184,131,sand,6)+
        path('M107 36Q160 74 226 45','none',ivory,8):'')+
      rect(x-26,10,52,145,'none',3,rose,3)+track(0,t,6,39,181,282),
      '取景 '+t+' 格。'+(k===0?'记录水岸、植被等自然线索。':k===1?'桥、房屋、园路需要人工营造。':t===3?'桥跨过水面，同一景观里有两类要素。':'对照岸线和建筑位置，成因还要另查。')];
  }];
  const bayStats=()=>['示例两处湾区人口相同。改变乙区统计边界和人口资料年份，检查相同位置附近的面积、人口密度能否直接比较。点位和读数均为虚构。',[R('乙区范围半径',2,6,4,'格'),C('资料年份',['同年','异年']),C('查看',['定位','人口密度'],1)],([v,k,h])=>[
    split('甲 · 固定边界','乙 · 调整边界')+repeat(2,i=>{
      const x=91+178*i,r=i?v:4;
      return rect(x-78,46,156,104,water,4)+path('M'+(x-78)+' 46H'+(x+78)+'V99Q'+x+' 18 '+(x-78)+' 99Z',grass)+
        dot(x,97,8*r,'none',k&&i?rose:deep,2)+pin(x,97)+words(x,172,h?fmt(100/(PI*r*r))+' 万人/平方格':'半径 '+r+' 格',156);
    }), '示例人口均 100 万。乙半径 '+v+' 格，'+(h?'人口除以对应圆面积。':'图只显示空间关系。')+(k?'年份不同，先补同期记录。':'同年也要核对统计边界定义。')]];
  const tripTools=()=>['在同一示意路线中切换导游图、交通图和实时图。试着改站点和突发延误，核对该图是否提供决策所需的信息。',[C('来源',['导游图','交通图','实时图'],2),R('目的站',1,4,3,'站'),R('延误',0,10,5,'分')],([k,t,n])=>[
    head(['设施位置','线路与车站','当前运行'][k],grass)+house(55,93)+city(289,82)+
      (k?repeat(4,i=>line(38+68*i,115,106+68*i,115,deep,4)+tap(1,i+1,pin(106+68*i,115,i+1===t?rose:teal))):pin(38+t*68,115))+
      tag(176,151,k===2?'预计 '+(4*t+n)+' 分钟':'待查实时车况',179)+track(1,t-1,3,106,183,204),
      '第 '+t+' 站，模拟延误 '+n+' 分钟。'+['只有设施位置。','可查线路，还缺实时变化。','示例每站 4 分钟，连同延误共 '+(4*t+n)+' 分钟。'][k]]];

  const coastLine=q=>['顺着海岸从一端向另一端查相邻海域。点击海名或调节行程，查看陆侧代表省份。方位和省海对应作示意，不绘边界。',[C('行进方向',['向南','向北'],q),R('行程',0,3,q?1:0,'站'),C('标注',['仅海名','省海对应'],q)],([k,n,m])=>{
    const sea=['渤海','黄海','东海','南海'],pro=['河北、山东等','山东、江苏等','浙江、福建等','广东、海南等'],p=k?3-n:n,
      P=j=>[[179,28],[221,71],[208,114],[154,157]][j];
    return [board(water)+path('M0 0H157Q82 41 165 43L200 46L168 78Q218 109 132 127L68 147L24 200H0Z',grass,forest)+
      repeat(4,j=>{const [x,y]=P(j);return (j?line(...P(j-1),x,y,deep,2,'4 4'):'')+
        blockLabel(1,k?3-j:j,n,285,y,sea[j],66)+(m?tag(70,y,pro[j],130):'')})+ship(...P(p),.72)+north(337,24)+arrow(335,k?143:61,335,k?61:143,rose,2.6)+track(1,n,3,30,181,300),
      '向'+(k?'北':'南')+'行进，已到'+sea[p]+'。'+(m?pro[p]+'濒临该海域。':'切换标注查看陆侧。')+(n===3?'已到本图末站。':'接着为'+sea[p+(k?-1:1)]+'。')];
  }];
  const duKu=()=>['把地图与道路剖面对齐，拖动里程了解跨山过程。剖面只表示起伏，未按海拔和距离比例绘制。',[R('行程',0,10,4,'格'),C('出发地',['独山子','库车'])],([t,k])=>{
    const h=[118,103,74,92,53,70,99,78,107,120,132],p=k?10-t:t;
    return [board(grass)+rect(136,5,219,190,paper,8)+ridge(50,101,1.15)+ridge(73,141,.82)+
      path('M46 25L80 62L47 109L75 148L46 171','none',earth,3)+tag(60,23,'独山子',101)+tag(61,175,'库车',95)+north(110,63)+
      pin([46,59,70,77,63,50,54,65,75,60,46][p],32+13.5*p)+words(246,26,'北 ← 天山 → 南',199)+
      path('M148 145'+h.map((v,i)=>'L'+(148+19*i)+' '+v).join('')+'V145Z',mint,teal,2)+line(148+19*p,h[p],148+19*p,145,rose,2)+pin(148+19*p,h[p])+
      track(0,t,10,155,175,181),
      '从'+(k?'库车向北':'独山子向南')+'已走 '+t+' 格。'+(t===10?'抵达'+(k?'独山子':'库车')+'。':h[p]>h[p+(k?-1:1)]?'下段爬升。':'下段下坡。')+'翻山会多次上坡和下坡。'];
  }];
  const oceanSide=q=>['切换参照点，再判断中国相对它的方位。图是亚洲大陆至海洋的方向带，陆上接壤与隔海相望需用标准地图确认。',[C('参照',['亚洲内陆','中国东部','太平洋'],q),C('比较',['东西位置','接触方式'])],([n,k])=>{
    const X=[58,178,300];
    return [board(water)+path('M0 0H207L237 50L211 83L221 136L166 200H0Z',grass,forest,2)+ridge(62,87)+city(180,86)+
      (k?oval(313,71,10,20,leaf,forest):waves(295,73))+north()+
      repeat(3,i=>blockLabel(0,i,n,X[i],126,['亚洲内陆','中国东部','太平洋'][i],108))+
      (n!==1?arrow(X[n],93,X[1],93,rose,3):pin(178,93))+tag(180,175,k?'陆地相连与海洋相隔':'西 ← 亚洲东部 → 东',286),
      (k?['同处大陆还要核对有无共同陆界。','沿海可与别处隔海相望。','太平洋是海洋参照，海岸不等于陆界。']:['中国在亚洲东部。','向东可找到太平洋。','从太平洋看，中国位于其西岸。'])[n]];
  }];
  const oceansWrap=q=>['这是中低纬海陆相邻关系带。移动拼接缝，把世界图展开在不同位置。地名被分到两端后仍在同一地球上。带宽不代表实际面积。',[R('拼接位置',0,7,q,'格'),C('追踪',['太平洋','大西洋','洲界'],q===6?2:0)],([t,k])=>{
    const names=['亚洲','太平洋','太平洋','美洲','大西洋','大西洋','欧洲','亚洲'],wet=[1,2,4,5],on=i=>k===2?[6,7].includes(i):(k?[4,5]:[1,2]).includes(i),split=[2,5,7][k]===t;
    return [head(split?'同一对象出现在两端':'沿横向检查相邻位置')+repeat(8,j=>{
      const i=(t+j)%8,x=12+42*j;
      return tap(0,i,rect(x,42,41,91,wet.includes(i)?water:grass,1,on(i)?rose:paper,on(i)?2:1)+
        (wet.includes(i)?waves(x+20,60,.7):ridge(x+19,72,.32))+repeat(names[i].length,h=>words(x+20,89+h*18,names[i][h],30)));
    })+words(180,155,['亚洲 ⇄ 太平洋 ⇄ 美洲','美洲 ⇄ 大西洋 ⇄ 欧洲','欧洲 ⇄ 亚欧分界 ⇄ 亚洲'][k],306)+track(0,t,7),
      '从第 '+(t+1)+' 格展开。'+(split?'两端拼回去才能看全红框。':'关注图内红框。')+(k===2?'亚欧陆上分界可参考乌拉尔山等，不用濒临海洋代替。':'同一大洋即使画在两端也只算一次。')];
  }];
  const asianRegions=()=>['点击两个分区或切换参照与目标，读相对方向。以各区代表点示意，方位不代表实际边界接触关系。',[C('从这里看',['东亚','中亚','南亚'],1),C('看向',['东亚','中亚','南亚','北亚','西亚','东南亚'])],([a,b])=>{
    const N=['东亚','中亚','南亚','北亚','西亚','东南亚'],p=[[272,83],[159,83],[159,139],[159,28],[50,107],[272,139]],dir=(p[b][1]<p[a][1]?'北':p[b][1]>p[a][1]?'南':'')+(p[b][0]<p[a][0]?'西':p[b][0]>p[a][0]?'东':'');
    const d=Array.from(dir).reverse().join('');
    return [board(grass)+north()+repeat(6,i=>tap(1,i,tag(...p[i],N[i],90,i===a?sand:i===b?navy:paper,i===b&&i!==a?paper:ink)))+
      (a===b?'':arrow(p[a][0]+47*Math.sign(p[b][0]-p[a][0]),p[a][1]+15*Math.sign(p[b][1]-p[a][1]),p[b][0]-46*Math.sign(p[b][0]-p[a][0]),p[b][1]-17*Math.sign(p[b][1]-p[a][1]),rose,2))+
      words(180,186,N[a]+' → '+N[b]+' · '+(d||'同点'),310),
      a===b?'参照和目标均为'+N[a]+'。':'从'+N[a]+'的示意点看，'+N[b]+'的示意点偏'+d+'。图中上北下南。'];
  }];
  const americas=()=>['拖动观察窗从北往南移动，先只读相邻大洋，再展开南北位置。海洋同在两侧时，哪一条线索更能区分两洲？',[R('向南',0,6,1,'格'),C('显示',['只看大洋','加入南北'],1)],([t,k])=>{
    const y=30+t*23;
    return [board(water)+path('M93 12L250 20L199 76L180 87L176 95L221 90L250 110L181 183L166 114L152 90L128 68Z',grass,forest)+
      waves(55,44)+waves(298,139)+line(18,y,342,y,rose,2,'5 4')+tag(57,94,'太平洋',89)+tag(303,94,'大西洋',89)+
      (k?tag(179,49,'北美洲',83)+tag(207,120,'南美洲',78)+north():'')+pin(t<=2?121:t===3?174:154,y)+track(0,t,6,28,182,304),
      '第 '+(t+1)+' 条观察线。'+(k?t<3?'北部为北美洲。':t>3?'南部为南美洲。':'经过两洲衔接附近。':'西临太平洋、东临大西洋，两洲都符合。')];
  }];
  const sahara=()=>['移动非洲南北方向带上的定位线。假设所选经线穿过撒哈拉，沙漠南缘用示意线表示，不能把它当作固定纬线。',[R('纬度',-30,30,5,'°',5),C('判读',['南北半球','沙漠以南'])],([t,k])=>{
    const y=100-t*2.3;
    return [board(water)+rect(74,6,209,188,grass,9)+path('M74 7H283V55L212 70L147 57L74 61Z',sand)+line(48,100,295,100,k?slate:rose,k?1:3)+
      path('M74 61L147 57L212 70L283 55','none',k?rose:slate,k?3:1)+words(175,36,'撒哈拉',130)+words(320,106,'赤道',62)+
      pin(181,y)+line(80,y,278,y,deep,2,'4 4')+grip(43,y,0,-2.3,true)+tag(194,183,t===0?'0°':abs(t)+'°'+(t>0?'N':'S'),91),
      (t===0?'赤道上':(t>0?'北纬':'南纬')+abs(t)+'°')+'。'+(k?t<=15?'该示意点在沙漠南缘以南。':'点位在示意沙漠带内。':t===0?'位于两半球分界。':t>0?'在北半球。':'在南半球。')+'撒哈拉以南非洲也含有赤道以北的地区。'];
  }];
  const straitIsland=()=>['拖动西东位置线，从福建沿岸跨过海峡到台湾岛。切换到历史刻度，与分隔两岸的自然水域分开查证。地点请对照标准地图。',[R('西向东',0,12,5,'格'),C('叠加',['方向','历史联系'])],([t,k])=>{
    const x=30+25*t,name=t<3?'福建沿岸':t<7?'台湾海峡':t<10?'台湾岛':'太平洋';
    return [board(water)+path('M0 0H89L77 42L103 77L69 130L52 200H0Z',grass,forest)+oval(230,90,30,63,leaf,forest)+
      words(52,45,'福建',73)+words(145,61,'台湾海峡',94)+words(227,122,'台湾岛',79)+words(310,45,'太平洋',80)+line(30,89,330,89,deep,2,'5 4')+pin(x,89)+
      tag(180,151,k?'1662 年 · 郑成功收复台湾':'西 ← '+name+' → 东',278)+track(0,t,12),
      name+'。'+(k?'历史事件用年代与文献查证，不用图上间距估算时间。':'台湾岛西隔台湾海峡与福建相望，东临太平洋。')];
  }];
  register([
    ["geography.coast-sea-sequence","沿我国大陆海岸线按南北方向排列邻海","从北向南沿海岸读图，可依次找到渤海、黄海、东海和南海。若行进方向调转，经过的先后也要随之改变。",'coastLine',0],
    ["geography.sea-coast-labels","沿海岸追踪省区与海域的对应关系","先定位大陆海岸线，再看海侧的海域注记和陆侧的省区。同一省区可濒临多个海域。",'coastLine',1],
    ["geography.duku-altitude-route","沿独库公路还原跨越天山的南北行程","从独山子到库车，先按起点和终点判断总体方向，再结合沿途海拔起伏认识翻山路线。",'duKu','天山'],
    ["geography.china-position-and-coastal-neighbor-relations","用方向和相邻地带描述中国的地理位置","中国位于亚洲东部、太平洋西岸，疆域从较低纬延伸到较高纬。沿海南北有不同海域，边境有陆上邻国，另有隔海相望的国家。描述位置应分别说明纬度范围、海陆关系和地图所示接触方式。",'oceanSide',0],
    ["geography.xiang8-upper-continent-ocean-frame","以大洲和大洋为参照描述中国位置","世界位置图突出中国与亚洲大陆、太平洋的位置关系，并安排与多国对照的读图任务。",'oceanSide',2],
    ["geography.asia-land-ocean-sort","区分大洲陆上分界与濒临海洋","写海陆位置时要说明相邻大洋的方位。表示洲界的山脉或河流与说明临海方向的材料用途不同。",'oceansWrap',6],
    ["geography.continent-ocean-distribution-relative-positions","用相对位置辨认大洲和大洋","读世界地图先辨认方向和经线范围，可以用相邻大洲与海域做参照。太平洋介于亚洲、大洋洲和美洲之间，大西洋介于美洲与欧洲、非洲之间。同一海洋在某些世界地图的两侧可连成一体。人教版此处的世界图使用太平洋、大西洋、印度洋和北冰洋四大洋标注。",'oceansWrap',2],
    ["geography.asian-subregions-relative-direction","按相邻分区判读亚洲内部位置","图7.3给出亚洲六个分区，活动转向用图描述位置。",'asianRegions','亚洲'],
    ["geography.locate-the-americas-from-neighbouring-oceans","用南北位置和两侧大洋辨认南北美洲","在北方朝上的美洲区域图上，北美洲在北，南美洲在南。两洲西临太平洋，东临大西洋。只用东西两侧的大洋还不能分清这两个洲。",'americas','美洲'],
    ["geography.regional-name-and-equator","根据沙漠边缘与赤道辨别分区和半球","撒哈拉以南非洲位置图同时标出沙漠、赤道与区域范围。",'sahara','赤道'],
    ["geography.taiwan-strait-island-location-and-historical-map-evidence","用标准地图与时间线认识台湾的地理位置和历史联系","按我国义务教育地理课标，台湾自古以来是中国不可分割的领土。台湾岛位于祖国东南海域，西隔台湾海峡与福建相望，东临太平洋。学习可结合标准地图、郑成功收复台湾等历史记录与具体年代进行说明。",'straitIsland','海峡']
  ],{coastLine,duKu,oceanSide,oceansWrap,asianRegions,americas,sahara,straitIsland});

  const traceStream=q=>['拖动沿程位置，点击切换不同图层。横向以沿河顺序展开，河道形状、站距不按比例。'+(q===2?'遗址只按所在区域标出，并非干流站点。':''),[R('沿程',0,12,[5,2,8,11][q],'格'),C('叠加',q===0?['分界','河段']:q===2?['所在地区','遗址']:q===3?['地形','通道']:['沿程地区','地貌'],q===2?1:0)],([t,k])=>{
    const names=q===0?['源头','河口镇','桃花峪','渤海']:['青藏高原','四川盆地','中下游平原','东海'],
      roles=q===0?['上游源头','上中游界','中下游界','入海处']:q===2?['高原源头','三星堆','良渚所在区','河口外海']:q===3?['源头地区','上游地区','沿江联系','沿海联系']:['河源','盆地','平原','海洋'],
      sect=Math.min(2,Math.floor(t/4)),p=i=>[48+i*22,114+15*sin(60*i)-23*cos(i*15)],h=Math.round(t/4),s=q===0?
      (t===12?'黄河注入渤海。':t===4||t===8?roles[t/4]+'，'+names[t/4]+'是分界点。':['上游','中游','下游'][sect]+'段，下一站'+names[sect+1]+'。'):
      [['高原河源','四川盆地','中下游平原','海洋'][h],['源区','三星堆所在区','良渚所在区','东海'][h],['高原源区','沿江上游','江海联系的中下游','入海后沿海联系'][h]][q-1]+'附近。';
    return [board(grass)+path('M279 0Q333 95 282 200H360V0Z',water)+ridge(47,116,.75)+waves(328,80)+
      repeat(12,i=>line(...p(i),...p(i+1),i<t?deep:'#87bac2',7))+
      repeat(4,i=>blockLabel(0,i*4,t,48+88*i,27,k?roles[i]:names[i],85))+
      repeat(4,i=>line(48+88*i,44,...p(i*4),slate,1,'3 4'))+pin(...p(t))+
      (t<12?arrow(...p(t),...p(t+1),rose,2):ship(321,144,.65))+track(0,t,12,48,181,264),
      '沿程 '+t+' 格。'+s+(k?'当前显示'+roles[h]+'。':'就近标注为'+names[h]+'。')+(q===2?'沿江先后不表示遗址年代。':'方向以向下游为准。')];
  }];
  const supply=q=>['设一段时间内资源以“份”计。改变供应量、干线运力和沿线分配，核算终点可收到多少。本图只示意一条联系，不代表真实工程流量。',[R('可供应',1,10,8,'份'),R('干线运力',1,10,q===1?6:9,'份'),R('沿线最多接收',0,4,q===2?3:1,'份')],([a,b,c])=>{
    const flow=Math.min(a,b),take=Math.min(c,flow),end=flow-take,src=q?'西部气源':'东江水源',dest=q?'东部用户':'香港用水端';
    return [board(ice)+ridge(54,100,.85)+city(299,97,1.2)+
      line(54,106,303,106,slate,17)+line(54,106,184,106,water,1+flow*1.3)+line(184,106,303,106,water,1+end*1.3)+
      line(184,106,184,142,slate,10)+line(184,106,184,142,water,1+take*1.5)+
      repeat(3,i=>tag(62+118*i,25,[src,q?'输气管道':'输水工程',dest][i],110))+
      repeat(3,i=>tag(61+119*i,165,[a+' 份','沿线 '+take+' 份',end+' 份'][i],102,i===2?mint:paper))+arrow(120,79,236,79,deep,2.5),
      '源头可供 '+a+' 份，运力 '+b+' 份，发出 '+flow+' 份。沿线分走 '+take+' 份，终点收到 '+end+' 份。'+(c>flow?'沿线需求也未满足。':'经过某地和在当地使用应分别核对。')];
  }];
  const energyLand=()=>['西部气源、沿线和东部用气地只按先后表示。选择上中下三种示例走廊，叠加水源与植被保护图。穿入水源红框的走廊在本例中禁用。',[C('走廊',['北线','中线','南线'],1),C('核查',['地形','水源地','植被'],1),R('修复能力',0,4,2,'段')],([n,k,c])=>{
    const y=56+45*n,d=[4,2,3][n];
    return [board(grass)+ridge(257,54)+rect(119,81,99,39,water,8,k===1?rose:teal,k===1?3:1)+
      repeat(3,i=>repeat([4,2,3][i],j=>tree(128+29*j,65+i*45,.45)))+
      repeat(3,i=>tap(0,i,path('M35 97L107 '+(56+45*i)+'H241L326 97','none',n===i?n===1?rose:deep:slate,n===i?5:1)))+
      tag(80,20,'塔里木气源',127)+tag(280,20,'东部用气地',128)+pin(35,97)+pin(326,97)+
      (k===2?repeat(Math.min(c,d),i=>pin(128+i*29,y,forest)):k===1?tag(168,99,'水源地',78,ivory,rose):north(322,157))+
      words(175,184,'植被恢复 '+Math.min(c,d)+' / '+d+' 段',211),
      ['北','中','南'][n]+'线，修复能力 '+c+' 段。'+['还要核对地形与坡度。','水源位置不能只从高程推断。','查看可恢复的受扰段。'][k]+(n===1?'穿过禁用水源区，修复不能抵消这一约束。':c>=d?'按本例植被恢复能力足够。':'还有 '+(d-c)+' 段待恢复。')];
  }];
  const oilfield=()=>['长庆油田位于鄂尔多斯盆地一带。用抽象格网练习把生产点、盆地与油田范围分开。选择一列，逐点调出示例产量。',[R('调查列',1,7,4,'列'),C('资料',['盆地范围','生产记录'])],([t,k])=>{
    const a=[[],[2],[4,1],[3,4,2],[2,5],[1],[]][t-1];
    return [board(grass)+oval(180,92,134,65,sand,rock,2)+frame(19,20,322,140,7,4)+
      fade(.48,rect(19+46*(t-1),19,46,142,paper,1,deep,3))+repeat(5,i=>repeat([1,2,3,2,1][i],j=>dot(88+46*i,91+(j-[0,.5,1,.5,0][i])*36,6,clay)))+
      (k?repeat(a.length,i=>tag(42+46*(t-1),91+(i-(a.length-1)/2)*36,a[i],37)):tag(180,24,'盆地范围示意',173))+
      track(0,t-1,6,42,181,276),
      '第 '+t+' 列有 '+a.length+' 个生产点。'+(k?'示意产量合计 '+sum(a)+' 份，空白列只表示无标注点。':'仅凭盆地轮廓不能推出实际产量。')];
  }];
  const gateway=q=>['沿示意谷地逐段移动。对照北向箭头，把局部弯道与北京地区从西北到东南的地势变化分开。海拔为练习数据。',[R('沿谷',0,6,q?4:1,'站'),C('底图',['海拔','聚落与水系'],q)],([t,k])=>{
    const X=[34,76,102,82,148,215,303],Y=[30,52,95,126,112,126,146],h=[680,555,230,140,98,55,35],p=i=>[X[i],Y[i]];
    return [board(grass)+path('M0 0H263L172 50L141 39L110 88L42 129L49 200H0Z',sand)+ridge(45,87,.72)+ridge(143,43,.75)+
      repeat(6,i=>line(...p(i),...p(i+1),i<t?deep:sea,7))+
      repeat(7,i=>tap(0,i,dot(...p(i),6,slate)))+
      (k?city(256,116,1.32)+house(176,99)+oval(112,100,20,8,water,deep):tag(239,63,h[t]+' 米',107))+
      pin(...p(t))+(t<6?arrow(...p(t),...p(t+1),rose,2.4):'')+north()+track(0,t,6),
      '第 '+t+' 站，海拔 '+h[t]+' 米。'+(t<6?'下一段向'+['东南','东南','西南','东北','东南','东南'][t]+'，降低 '+(h[t]-h[t+1])+' 米。':'到达东南部低地。')+(k?'聚落与水系接近还要看坡度及风险。':'总体降低不代表每一段都朝东南。')];
  }];
  const plains=()=>['在北向朝上的示意图中选择两处平原，对比山地参照。区域位置压缩示意，图中空白不代表无地形。',[C('目标',['东北平原','华北平原']),C('参照',['山名','分层设色'])],([t,k])=>[
    board(grass)+oval(232,62,64,52,t?lime:water,deep,2)+oval(157,153,70,40,t?water:lime,deep,2)+ridge(145,63,.92)+ridge(315,111,.68)+ridge(154,117,.82)+ridge(56,167,.71)+
      (k?tag(263,172,'棕高绿低',120):tag(91,25,'大兴安岭',119)+tag(317,68,'长白山',74)+tag(92,104,'燕山',69)+tag(49,178,'太行山',83))+
      repeat(2,i=>blockLabel(0,i,t,i?157:235,i?153:55,i?'华北平原':'东北平原',100))+north(),
    (k?'蓝色标出目标低地。':'参照周围山地。')+(t?'华北平原在燕山以南、太行山以东。':'东北平原可借大兴安岭和长白山等定位。')]];
  register([
    ["geography.river-course-divisions","按水流方向用分界地点划分黄河河段","沿干流读图时，把源头、分界地点和入海处排成顺序。河段名称按水流先后确定，图上东西位置不能替代沿程顺序。",'traceStream',0],
    ["geography.plateau-river-headwaters","把高原河源与河流下游分开定位","青藏高原是多条大河的发源地。读图时要追踪河道走向，区别源头位于高原和整条河都流经高原。",'traceStream',1],
    ["geography.river-archaeology","沿干流方向排列三星堆与良渚所在区域","三星堆所在的四川盆地与良渚所在的长江三角洲同属长江流域文化考察范围，位置先后与年代先后不同。",'traceStream',2],
    ["geography.yangtze-location","依据长江的走向和入海位置理解区位联系","分析长江中下游平原的区位优势时，可沿江看上下游联系，也可由入海口追踪与沿海地区的联系。",'traceStream',3],
    ["geography.gded8-upper-supply","从东深供水示意图认出水源和受水地","东深供水工程示意以路线表示地区之间的淡水联系。",'supply',0],
    ["geography.energy-flow","把油气产地和跨区输送方向分别标出","资源产地和消费地可以相距较远。能源调配图需要交代供给地、运输线路与接收地。",'supply',1],
    ["geography.pipeline-links","沿输气管线追踪能源供应的地区联系","管道可持续输送天然气等物资。读管线示意图时，沿流向区分资源供应地、沿线地区和接收地。",'supply',2],
    ["geography.tarim-energy-corridor-and-land-constraints","用塔里木天然气案例分析气源、管道与用地约束","塔里木盆地是我国油气产区之一。西气东输工程把西部气源与远距离用气地点连接起来。分析工程空间联系可分气源、集输、干线和用气地，也需考虑水源地、土壤植被受扰与施工后恢复。",'energyLand','气源'],
    ["geography.xiang8-upper-oilfield-location","用盆地位置和生产资料认识油气田","长庆油田阅读材料联系鄂尔多斯盆地和油气生产基地。",'oilfield','盆地'],
    ["geography.slope-stream","循北京地形高低推断河水去向","北京西北较高，东南较低，可先沿谷地判读河流大致去向，再查局部弯道。",'gateway',0],
    ["geography.beijing-plain-mountain-gateway-and-water-conditions","用山地、平原和水系识别北京的自然地理格局","北京位于华北平原北部，西部和北部有山地，东南部较低平。地势、河流和水库等影响聚居、供水和防洪。判断某区的用地和风险，应查看局地坡度、水系和交通，并保留山区与平原内部差别。",'gateway',1],
    ["geography.north-relief-lowlands","根据地形分层和山名定位北方两大平原","北方地形图展示东北平原、华北平原和周围的山脉。",'plains','平原']
  ],{traceStream,supply,energyLand,oilfield,gateway,plains});

  // Interregional flows. Records and quantities below are illustrative.
  const relation=(theme,sites,work,q)=>['在'+theme+'示例中查看三个地点。移动进度，分别看发出记录、承接记录和实际使用。点名称核对各方的角色。',[C('核对方',sites,q),R('记录进度',0,4,q+2,'步'),C('接收确认',['未签收','已签收'],1)],([s,t,k])=>{
    const P=i=>[60+i*120,i===1?68:110],ready=t<2?t:k?t:1;
    return [head(theme)+repeat(2,j=>line(...P(j),...P(j+1),ready>=2*j+2?forest:slate,4,'6 4'))+
      repeat(3,i=>tap(0,i,dot(...P(i),24,s===i?sand:paper,slate,1)+city(P(i)[0],P(i)[1]+11,.69)+tag(P(i)[0],P(i)[1]+39,sites[i],113,s===i?navy:paper,s===i?paper:ink)))+
      repeat(2,j=>ready>j*2?pin(120+120*j,89,ready>=2*j+2?teal:clay):'')+track(1,t,4),
      sites[s]+'承担'+work[s]+'。进度 '+t+'，'+(t>1&&!k?'首段未签收，后续记录尚不能连成完整联系。':['先查参与方和条件。','有发出记录，待查接收。','核实前两方对接，继续查看后续。','已传给第三方，仍待使用记录。','两段均有记录，能追踪到具体应用。'][t])+(k?'首段允许确认。':'尚缺接收凭证。')];
  }];
  const movingGoods=(theme,sites,units,q)=>['把两地距离与实际联系分开。移动目的地，再改变本期发出量和已确认量。图中记录仅作练习，收到数量不能超过发出量。',[R('间隔',1,6,q+1,'格'),R('发出记录',0,8,5,units),R('接收记录',0,8,q+1,units)],([n,a,b])=>{
    const x=112+n*30;
    return [head(theme)+rect(0,113,360,42,q===5?water:grass,0)+frame(112,113,180,42,6,1)+(q===5?ship(53,102):fields(53,102))+city(x,102,1.05)+
      arrow(78,84,x-23,84,a?teal:slate,2)+repeat(a,i=>dot(81+i*(x-103)/7,104,4,i<b?teal:clay))+
      tag(54,54,sites[0],89)+tag(x,54,sites[1],82)+words(180,143,'发出 '+a+' · 收到 '+b,245)+track(0,n-1,5,142,177,150),
      '两地相隔 '+n+' 格，发出 '+a+units+'，接收 '+b+units+'。'+(b>a?'记录冲突，应先核对同批次和时期。':b?'这 '+b+units+' 可由两端互证。'+(b<a?'其余尚未确认。':'全部对应。'):a?'仅有发出记录，尚未确认抵达。':'仅知道位置与两地条件。')];
  }];
  const computeRoute=()=>['在东部需求与西部算力之间调度可远程处理的示例任务。改变需求、可用算力和已确认跨区量，不能用规划容量代替实际服务。',[R('需求',0,12,8,'项'),R('可用算力',0,12,5,'项'),R('跨区记录',0,12,3,'项')],([a,b,c])=>{
    const can=Math.min(a,b);
    return [head('西部算力 ← 东部需求')+repeat(2,i=>{const n=i?a:b,x=i?238:34;return panel(x,48,88,96)+repeat(12,j=>rect(x+9+18*(j%4),57+21*Math.floor(j/4),14,16,j<n?j<c?teal:gold:fog,2))+words(x+44,134,n+' 项',77)})+
      arrow(227,84,135,84,deep,3)+tag(180,110,c+' 项',92,c>can?peach:mint)+track(2,c,12),
      '需求 '+a+'，可用能力 '+b+'，理论上限 '+can+' 项。实录 '+c+' 项，'+(c>can?'超出上限，先核实时间和单位。':'尚有 '+(a-c)+' 项需求未在本记录中落实。')];
  }];
  const exchange=(theme,items,units,q,opposite=0)=>['分别观察'+theme+'的两种记录。拖动两个方向或类别的示例数值，点选核查项目。不同单位不能直接相加，流向要跟着记录读。',[C('核查',items,q),R(items[0],0,9,6,units[0]),R(items[1],0,9,q?3:1,units[1])],([k,a,b])=>[
    head(theme)+repeat(2,i=>{
      const n=i?b:a,rev=opposite&&i;
      return tap(0,i,tag(69,69+i*68,items[i],117,k===i?navy:paper,k===i?paper:ink)+
        repeat(9,j=>rect(141+j*22,51+i*68,19,22,j<n?i?ochre:teal:fog,3))+
        arrow(rev?336:143,86+i*68,rev?143:336,86+i*68,i?ochre:teal,1.8));
    })+words(180,186,a+units[0]+'  ·  '+b+units[1],299),
      items[k]+'为 '+[a,b][k]+units[k]+'，另有'+items[1-k]+' '+[b,a][k]+units[1-k]+'。'+(a&&b?'两类均有记录，应分开列出。':'不能从一类推算另一类。')]];
  const production=q=>['工厂每期生产同类产品，外销单独核对。横轴为四期，浅柱表示生产，深柱表示外销。选择发运节奏和时间窗口，比较开通、生产与实际外运。',[R('截至',1,4,q?4:3,'期'),C('外销节奏',['连续','偶发','仅有计划'],q),R('每次外销',1,5,3,'批')],([n,k,t])=>{
    const x=ids(4).map(i=>i<n&&(!k||k===1&&i===1)?t:0),a=[7,6,8,5];
    return [head(q?'线路开通后 · 按期读运单':'珠三角制造与外销 · 示例')+repeat(4,i=>tap(0,i+1,fade(i<n?1:.25,rect(50+72*i,141-12*a[i],41,12*a[i],water,3)+rect(50+72*i,141-12*x[i],41,12*x[i],deep,3))+words(70+72*i,159,'第 '+(i+1)+' 期',62)))+track(0,n-1,3,70,184,216),
      '截至第 '+n+' 期，生产 '+sum(a.slice(0,n))+' 批，外销共 '+sum(x)+' 批。'+['每期有运单。','只在第二期有运单。','每次拟发 '+t+' 批，但计划未作实际外销。'][k]+(k===1&&n===1?'首期没有发出。拟每次 '+t+' 批。':'')];
  }];
  const cluster=(theme,roles,q)=>['控制机构之间的距离与合作项目的进度。点击机构看承担的任务。图中只表示本次示例的三个参与点，空间集聚和实际成果分别判断。',[R('间距档位',1,5,q+1,'档'),R('进度',0,3,q+1,'级'),C('角色',roles,q)],([d,t,k])=>{
    const p=i=>[180+26*d*cos(i*120-90),103+11*d*sin(i*120-90)];
    return [head(theme)+oval(180,105,115,51,mint,teal)+repeat(3,i=>line(...p(i),...p((i+1)%3),t>i?forest:slate,t>i?3:1,'5 4'))+
      repeat(3,i=>tap(2,i,dot(...p(i),9,k===i?orange:paper,slate,2)))+
      tag(180,148,['机构入驻','联合研发','完成试制','应用记录'][t],123,ivory)+track(0,d-1,4),
      '间距 '+d+' 档，选中'+roles[k]+'。'+['入驻地点不能证实有合作。','合作协议和研发记录说明有投入。','试制结果可核对，实际使用还要再查。','三方从研发到应用均有相应记录。'][t]];
  }];
  const seaBatch=q=>['点击供货地，按批次把海产、加工和销售地点连起来。更换超市不会改变原料产地，装箱地也应单独核对。',[C('看标签',['沿海养殖','近海捕捞','海盐生产'],q),C('加工',['沿海工厂','内地工厂']),C('销售',['城东店','城西店'])],([a,b,c])=>{
    const p=[[210,47],[307,85],[182,138]][a],l=[b?87:151,97],s=[c?30:99,159];
    return [board(water)+path('M0 0H192L206 60L173 128L216 200H0Z',grass,forest)+
      rect(192,34,44,29,sky,4,teal,2)+ship(307,90)+fields(184,136,.71)+
      tag(245,19,'养殖',78)+tag(305,51,'捕捞',73)+tag(251,149,'海盐',75)+
      line(...p,...l,clay,3)+arrow(...l,...s,deep,2)+city(...l,.77)+house(...s,.8)+
      repeat(3,i=>tap(0,i,pin(...[[210,47],[307,85],[182,138]][i],a===i?rose:slate)))+
      tag(83,23,b?'内地工厂':'沿海工厂',127)+tag(84,183,c?'城西店':'城东店',140),
      ['对虾来自养殖区','海鱼来自捕捞区','海盐来自盐场，不能算海洋生物'][a]+'，经'+(b?'内地':'沿海')+'工厂到'+(c?'城西':'城东')+'店。销售地址只能定位最后一环。'];
  }];
  register([
    ["geography.audit-which-side-provides-each-input-in-an-interregional-partnership","为跨区域合作逐项标明供给方和承接方","闽宁镇拓展阅读把技术、转化、产品与市场等协作角色分别列出，配图10.7。",'relation','闽宁协作',['技术提供方','当地转化方','市场'],['支持技术','生产转化','产品销售'],0],
    ["geography.chengyu-town-rural-links","用成渝城乡景观与往来记录检验区域联系","城乡景观照片可以显示房屋和田地等地物，要说明中心城市带动周边，还需对读农产品销售、就业或服务往来的记录。",'movingGoods','成渝城乡农产品',['乡村','中心城市'],'批',3],
    ["geography.neighbor-contact-evidence","区分邻近位置与实际往来的证据","章首页提出周边地区的自然条件和对外联系等问题。",'movingGoods','相邻地区货流',['发货地','收货地'],'车',0],
    ["geography.pep-seven-upper-local-world","区分本地事实与跨地区联系的证据","家乡和祖国的介绍之后，教材把视线移向彼此联系的世界。结论涉及多少地方，材料也要覆盖相应范围。",'movingGoods','从本地追踪到外地',['家乡市场','外地客户'],'单',1],
    ["geography.regional-cooperation-proof","把区域差异和已经发生的合作分别举证","地区资源与产业条件各具特点，可能形成互补。要说明已经合作，还需要看真实的货流、服务或共同建设项目。",'movingGoods','资源互补与实际合作',['供给地区','承接地区'],'批',2],
    ["geography.computing-location-survey","按需求、条件和实际联系整理东数西算调查","分析算力设施的地区分工，可分别调查需求分布、能源条件及地区联系。报告应将规划目标与已发生的合作分开写。",'computeRoute','算力'],
    ["geography.cross-strait-economic-links-and-service-evidence","用跨海客货和产业项目资料分析两岸交流","海峡两岸的经济和社会联系可通过货运、客运、产业项目、文化活动等资料查证。港口到目的地的线路能说明空间连接，行业分工、交流频率和服务对象可说明这种联系的作用。比较时要注明数据时期和统计范围。",'exchange','两岸交通',['客运','货运'],['百人次','百吨'],0],
    ["geography.heritage-across-strait","辨别海峡两岸文化联系与经济往来的证据","把不同类别的交流材料分开整理，有助于从民俗、语言和历史记录理解海峡两岸的文化联系。",'exchange','两岸往来',['文化活动','商贸签约'],['场','项'],1],
    ["geography.delta-industry","从制造记录与外销记录读珠江三角洲的经济联系","区域经济资料中，工业产量反映生产，销往外地的数量反映市场联系。二者需要分别取证。",'production',0],
    ["geography.train-route-and-trade","区分班列线路开通与持续货物流动","章首配图展示中欧班列，并以此引入中国发展与世界联系。",'production',1],
    ["geography.energy-project-cooperation","从项目材料区分建设条件与国际合作环节","亚马尔半岛案例分别提出自然条件、合作伙伴与产品运输问题。",'relation','亚马尔项目',['建设现场','合作单位','外运港口'],['建设条件调查','建设任务','产品运输'],1],
    ["geography.gded7-upper-dialogue","在文明交流中辨认相互学习的证据","材料讨论不同国家地区的文化差异和文明交流。",'exchange','相互学习',['由甲到乙','由乙到甲'],['项','项'],1,1],
    ["geography.gded8-upper-exchange","把民族交往的判断落到具体活动上","共同生活的材料强调各族人民在长期交往中的相互贡献。",'exchange','长期交流与贡献',['传授技艺','回访交流'],['次','次'],0,1],
    ["geography.gded8-upper-cluster","用企业分工和联系解释科技园集聚","深圳案例显示高新技术企业在一定区域内集中布局。",'cluster','深圳科技园',['研究机构','零件企业','终端企业'],0],
    ["geography.gded8-upper-research","用研发记录识别高新技术产业特征","高新技术产业介绍关注研究投入、技术含量和产品创新。",'cluster','从研发到产品',['研发团队','试制车间','应用方'],1],
    ["geography.research-district","从科研资源到创新成果分层取证","科研机构集中说明北京具有创新资源，评价成果还需要考察项目产出及其应用情况。",'cluster','首都科研资源',['院校','研究所','企业'],2],
    ["geography.gded8-upper-labels","分清超市水产调查中的销售地和产地","水产品调查要求把商品名称和来源等信息整理成表。",'seaBatch',1],
    ["geography.gded8-upper-shrimp","从沿海水产案例辨认资源和产业环节","湛江对虾产业图文材料同时涉及海洋生物和产业活动。",'seaBatch',0],
    ["geography.xiang8-upper-fishing-map","查海产分布图与海洋产品来源","主要海产示意图旁介绍了多种海洋生物以及海盐生产。",'seaBatch',2],
    ["geography.gded8-upper-support","从粤黔协作案例核实参与地区和项目","广东与贵州的合作材料列出产业、就业及教育等不同项目。",'relation','粤黔协作',['项目单位','当地校企','学习就业者'],['项目支持','合作实施','参与反馈'],2],
    ["geography.hengqin-campus","辨认湾区院校共建和园区合作的实际成果","大学落地和合作区设立表明有交流平台，评价它们对研究或就业的影响还要找到具体活动记录。",'relation','湾区平台共建',['高校','园区','企业'],['研究工作','项目落地','成果应用'],1],
    ["geography.hk-macao-supply","区分内地对港澳的生活供给和双向商贸服务","内地向港澳提供多种生活物资，港澳也提供商贸服务，整理区域联系要同时记录对象和方向。",'exchange','内地与港澳双向联系',['物资供应','商贸服务'],['批','次'],0,1],
    ["geography.trade-service-evidence","分别为香港航运和贸易服务寻找记录","港口装卸体现货物运输，商贸展会体现供需交流，两者可以相互支持但统计内容不同。",'exchange','香港港口与贸易服务',['港口装卸','商贸展会'],['万吨','场'],1],
    ["geography.midstream-chain","把长江中游的衔接作用落到零部件流向","沿上游供应、中游加工和下游销售的环节追踪一件产品，可以说明中游怎样承接前后联系。",'relation','长江中游产业联系',['上游','中游','下游'],['零部件供应','承接加工','市场销售'],1],
    ["geography.nonneighbor-exchange","按相隔海陆与跨区往来提出不同的地理问题","章首讨论不与我国直接相邻的地区及其联系。",'movingGoods','跨海货物联系',['起运港','目的港'],'船',5],
    ["geography.place-research-component-and-assembly-roles-on-a-cooperation-map","在企业协作图给研发、零部件和组装配对地点","图10.10及正文以某企业为例，给北京总部研发、天津零部件研发生产、河北组装分别定位。",'relation','企业协作案例',['北京','天津','河北'],['总部研发','零部件研发生产','组装'],1]
  ],{relation,movingGoods,computeRoute,exchange,production,cluster,seaBatch});

  const expense=()=>['核算示例整车的四项开支，金额仅供读图。拖动采购批量后按辆或按批重新对齐。切换地点和类别汇总。',[R('批量',1,5,3,'辆'),C('视角',['地区','支出对象']),C('口径',['每辆','整批'])],([n,k,c])=>{
    const a=k?[2,9,6,3]:[2,9,9],v=k?['设计','零部件','生产','服务']:['甲地','乙地','丙地'],u=c?n:1;
    return [head((c?'整批':'每辆')+'开支 · '+20*u+' 份')+repeat(a.length,i=>words(62,59+i*30,v[i],89)+rect(112,43+i*30,20*a[i],19,[teal,blue,clay,plum][i],3)+words(316,59+i*30,a[i]*u,56))+track(0,n-1,4),
      n+' 辆。'+(k?'生产和服务都在丙地，归到活动时分开。':'丙地含生产和服务两项。')+'当前合计 '+20*u+' 份，整批为 '+20*n+' 份。'];
  }];
  const cropsMove=()=>['按时间观察食料作物传播的示例证据。点击节点查证，以第 1 至 5 期代替具体年份，不用于推断真实传入时间。',[R('截至',1,5,3,'期'),C('终点记录',['贸易单','种植记录']),C('路线',['海路','陆路'])],([t,k,l])=>{
    const nodes=['来源地','中转站','目的地'];
    return [head('第 '+t+' 期 · '+(l?'陆路':'海路')+' · '+(k?'种植':'交易'),l?grass:water)+
      (l?ridge(144,136):ship(159,125))+repeat(3,i=>{
        const x=60+i*120,y=i===1?60:100,active=t>=i*2+1;
        return (i?line(x-120,i===1?100:60,x,y,active?teal:slate,3,'5 3'):'')+pin(x,y,active?rose:slate)+blockLabel(0,2*i+1,t,x,y+33,nodes[i],98);
      })+track(0,t-1,4),
      '第 '+t+' 期，'+(l?'陆上':'海上')+'线路。查'+(k?'种植记录':'贸易单')+'。'+(t<3?'只有原产线索。':t<5?'可核中转，但尚无到达记录。':k?'有当地种植证据，仍不能断定首次传入年份。':'有贸易记录，不能直接说明当地适宜种植。')];
  }];
  const spread=(name,practice,q)=>['把文化来源线索和今天活动地的材料分开标注。在示例网络里扩大现场记录范围，再按标签查证。点位只代表档案中的地点，不表示真实分布边界。',[C('对象',practice,q),R('活动记录',1,4,2,'地'),C('查找',['当下活动','历史来源'])],([k,n,h])=>{
    const P=i=>[[175,80],[258,60],[309,125],[207,138]][(i+k)%4];
    return [head(name+' · '+practice[k],grass)+path('M91 34Q121 100 95 170L146 167Q131 93 152 34Z',water)+
      repeat(4,i=>line(61,95,...P(i),i<n?deep:fog,1.5,'3 4')+pin(...P(i),i<n&&!h?rose:slate))+house(50,95)+pin(66,95,h?rose:slate)+
      tag(58,129,'来源线索',103)+track(1,n-1,3),
      practice[k]+'，登记 '+n+' 处活动地。'+(h?'来源须核对有年代的文献，不能由今天的演出倒推。':'这些地点有本次记录，推广到其他地区需增加证据。')];
  }];
  const migration=()=>['把路线和人数分开读。两种路径均从关内出发，示意经山海关的陆路和海上路线。调整示例人数，看看路线数是否改变。',[R('陆路',0,10,6,'人'),R('水路',0,10,2,'人'),C('记录',['仅路线','人数'],1)],([a,b,k])=>[
    board(grass)+path('M0 133Q170 73 360 114V200H0Z',water)+
    path('M43 104L160 32L294 52','none',rock,k?2+a:3)+path('M43 104Q247 238 294 52','none',blue,k?2+b:3)+
    pin(43,104)+pin(294,52)+tag(158,24,'山海关',116)+tag(300,24,'东北',82)+tag(47,70,'关内',87)+ship(201,140,.75)+
    tag(171,74,k?'陆路 '+a+' 人':'陆路',112)+tag(150,178,k?'水路 '+b+' 人':'水路',120),
    k?'陆路 '+a+' 人，水路 '+b+' 人，示例互不重复，合计 '+(a+b)+' 人。':'仅有两条路线，人数未显示。路线多寡不能代替迁移规模。']];
  const processing=(title,items,roles,q)=>['拖动示例批次到不同节点，再逆向查来源。橙色为当前批次，前后两站可同时对比。图中的横向顺序表示流程。',[R('节点',1,4,q,'站'),C('方向',['沿加工过程','追溯来源'])],([t,k])=>{
    const i=t-1,next=i+(k?-1:1);
    return [head(title)+repeat(4,j=>{
      const x=49+87*j;
      return (j<3?arrow(x+(k?63:23),90,x+(k?23:63),90,deep,2):'')+
        tap(0,j+1,tag(x,50,items[j],84,i===j?sand:paper)+dot(x,90,22,i===j?orange:mint)+
          (j===3?house(x,102,.79):j?city(x,100,.6):fields(x,90,.64))+words(x,141,roles[j],77));
    })+track(0,t-1,3,49,178,261),
      items[i]+'对应'+roles[i]+'。'+(k?'追溯来源，':'沿加工过程，')+(next<0||next>3?'到达示例边界。':'下一站为'+items[next]+'。')];
  }];
  const riverPort=()=>['内河与海上航运按经过的水域区分。沿河道移动船只，改变装船点。示意港口衔接，未给出实际航道深度。',[R('已走',0,8,3,'格'),C('装船点',['内河上段','转运港'])],([t,k])=>{
    const u=k?4+t/2:t,p=v=>[32+36*v,90+21*sin(55*v)];
    return [board(grass)+rect(180,0,180,200,water,0)+repeat(4,i=>line(...p(i),...p(i+1),water,32))+city(179,62,1.2)+tag(52,25,'内河',78)+tag(177,23,'转运港',98)+tag(297,25,'海洋',79)+
      repeat(8,i=>line(...p(i),...p(i+1),i>=4*k&&i<u?deep:slate,2,'4 3'))+ship(...p(u))+waves(271,132)+track(0,t,8),
      '已走 '+t+' 格。'+(u<4?'船在内河。':u===4?'位于转运港。':'已进入海运段。')+(k?'本次只从转运港出发。':'内河段与海运段分别核算。')];
  }];
  const recycled=(title,res,q)=>['产品所用原料可来自两条渠道。调整第一种原料占比和总量，按同一单位分别核算。是示例成分模型，未表示资源真实产地。',[R(res[0]+'份额',0,10,q,'成'),R('总量',1,10,6,'份')],([t,n])=>[
    head(title)+repeat(2,i=>tag(87+i*185,60,res[i],145,i?sand:mint)+words(87+i*185,143,fmt(n*(i?10-t:t)/10)+' 份',126))+
      repeat(10,i=>rect(24+i*31,86,29,31,i<t?teal:amber,4))+track(0,t,10),
      '共 '+n+' 份，'+res[0]+'占 '+t*10+'%，'+res[1]+'占 '+(100-t*10)+'%。'+(q===0?'即使只用回收原料也能加工，工厂位置不证明有矿。':'原料构成不能确定具体生产地区。')]];
  const qualityArea=(title,sites,conditions,q)=>['叠加产地记录、自然条件与市场网点。点击产地或调整调查位置，分清环境适合、实际生产和市场有售。图中示例数据不代表真实范围。',[C('地点',sites,q),C('查看',['自然背景','生产单据','销售记录'])],([s,k])=>{
    const sales=[1,1,1],produce=[1,0,1],P=i=>[[55,96],[178,113],[298,81]][i];
    return [head(title,grass)+ridge(61,94)+city(182,101)+fields(287,91)+
      repeat(3,i=>blockLabel(0,i,s,60+i*120,134,sites[i],113)+pin(...P(i),i===s?rose:slate))+
      (k?repeat(3,i=>words(60+i*120,168,(k===1?produce:sales)[i]?'有记录':'未登记',95)):words(180,172,conditions[s],246)),
      sites[s]+'。'+[conditions[s]+'，适宜条件应再用生产资料查证。',produce[s]?'本例有产地记录，品质还需检测。':'本例未登记生产，不能凭有售判为产地。','有销售记录，仍要查原料和生产来源。'][k]];
  }];
  const flowSection=q=>['干支流交汇，上游与支流来水分别为 6 份和 4 份。在同一时段改动假想指标，假定充分混合且沿途无损失，读汇流前后的差异。示例不推断真实水质。',[R('干流浓度',0,10,q?2:7,'格'),R('支流浓度',0,10,q?9:2,'格'),C('断面',['干流上段','支流','汇合后'],q?1:2)],([a,b,k])=>{
    const out=.6*a+.4*b,p=[[71,113],[112,58],[274,113]];
    return [board(grass)+rect(330,0,30,200,water,0)+line(17,113,171,113,water,26)+line(98,44,171,113,water,19)+line(171,113,340,113,water,37)+
      repeat(3,i=>{const x=[a,b,out][i];return tap(2,i,fade(x/11,line(...[ [17,113],[98,44],[171,113] ][i],...[ [171,113],[171,113],[340,113] ][i],clay,[24,17,33][i]))+pin(...p[i],k===i?rose:blue))})+
      tag(49,77,'干流 6',85)+tag(115,23,'支流 4',98)+tag(277,70,'下游 10',114)+tag(175,170,'选中断面 '+fmt([a,b,out][k])+' 格',225),
      '当前'+['干流上段','支流','汇合后'][k]+'。下游浓度 = ('+a+' × 6 + '+b+' × 4) ÷ 10 = '+fmt(out)+' 格。'+(q?'比较干流和支流，不能把下游变化全归给一条支流。':'河流可将物质带入海洋，还要查近岸监测。')];
  }];
  const puzzle=q=>['左右边缘取抽象折线。拖动右块，沿上下方向对齐凹凸。打开岩层和化石线索，检查同一位置能否得到独立支持。图中未复刻真实海岸。',[R('水平间距',0,6,q+2,'格'),R('上下错位',-3,3,q-1,'格'),C('补查',['仅形状','岩层对应','化石不符'],q)],([x,y,k])=>{
    const edge='L114 33L146 56L109 89L149 117L123 142',d=15*x,h=8*y;
    return [board(water)+path('M9 33'+edge+'H9Z',grass,forest,2)+place(d,h,path('M251 33'+edge+'H251Z',sand,rock,2))+
      (k?line(32,89,109,89,rose,4)+line(109+d,89+h+(k===2?15:0),230+d,89+h+(k===2?15:0),rose,4)+dot(74,89,9,plum)+dot(179+d,89+h+(k===2?15:0),9,k===2?forest:plum):'')+
      grip(341,89+h,1,8,true)+track(0,x,6),
      '间距 '+x+' 格，错位 '+y+' 格。'+(x||y?'调整到边缘相接再核对。':'形状吻合，可以提出曾相连的假设。')+['还缺少独立证据。','红线是岩层对应的示意，可另查年代。','两种化石标记不同，这一项未能互证。'][k]];
  }];
  register([
    ["geography.track-which-production-and-service-costs-in-a-supplier-diagram-are-assigned-to-the-same-object","用图6-8的支出标签区分协作地点和活动类型","图6-8用一辆车展示设计、零部件、生产与服务等支出的多地分工。图中每项金额各带对象与单位。",'expense','费用'],
    ["geography.separate-cultural-origin-from-present-practice-on-a-place-evidence-map","把文化来源地和今日活动地画在地图上","第100页图10.11以巴西狂欢节、足球和桑巴舞为例，区分文化的来处与在巴西的具体表现。",'spread','巴西文化活动',['狂欢节','足球','桑巴舞'],1],
    ["geography.separate-cultural-practice-and-shared-distribution-evidence","按图注区分民俗内容与跨地流传范围","图8.27把粤剧、醒狮和早茶作为例子，分别说明表现特征与流传地区。",'spread','粤地民俗',['粤剧','醒狮','早茶'],0],
    ["geography.separate-historical-northeast-migration-routes-from-movement-totals","从迁居记载区分路线线索与迁居规模","本页介绍从清朝到民国期间，部分关内居民通过山海关或水路前往东北。图6-23为纪念主题的雕像。",'migration','迁居'],
    ["geography.xiang8-upper-linked-industries","沿粮食去向区分主要产业环节","第四章开篇以麦收景象配合农业、工业和运输业的发展概述。",'processing','小麦从田间到市场',['麦收','面粉','配送','商店'],['农业','工业','运输','零售'],1],
    ["geography.xiang8-upper-manufactured-products","追踪生活用品的工业加工环节","本页活动要求从衣食住行的例子说明工业提供的生活用品。",'processing','工业产品生产链',['原棉','织布','制衣','商店'],['种植','工业','工业','零售'],3],
    ["geography.xiang8-upper-river-sea-port","顺货物流向区分内河航运与海运","航运和港口图配有京杭运河运输图像，区分内河与海洋航运。",'riverPort','航线'],
    ["geography.gded8-upper-textile","从布料成分辨认服装原料来源","服装原料变化案例把天然纤维和工业生产的原料联系起来。",'recycled','服装成分',['棉纤维','涤纶'],6],
    ["geography.xiang8-upper-resource-chain","把衣食住行追溯到自然资源","探究活动把阳光、土地、石油和服装等图片并列供分类讨论。",'processing','服装和自然资源',['土地','棉花','布料','服装'],['自然资源','农产品','加工材料','工业品'],4],
    ["geography.minerals-in-life","从日常用品向前追溯矿产原料","产品中的金属往往来自矿产资源。由成品向前追踪，可区分矿产、加工材料和工业产品。",'processing','日用品的矿产来源',['铁矿','冶炼','制成品','商店'],['矿产','加工','工业','零售'],2],
    ["geography.xiang8-upper-secondary-metals","识别再生金属与当地矿藏的区别","永兴县银产业事例提出无本地银矿也能有相应产业的问题。",'recycled','金属加工来源',['矿产原料','再生原料'],0],
    ["geography.food-and-livestock-evidence","从餐桌上的乳制品追问畜牧业的地理条件","欧洲西部畜牧业部分由餐桌食物引出生产和自然环境问题。",'qualityArea','乳制品溯源',['牧场','城市','奶牛场'],['草场供给','需求集中','饲料保障'],0],
    ["geography.local-specialty","围绕特色产品追问产地和品质的联系","认识当地地理标志产品，要把产地范围、环境特点和具体品质放在一起考察。",'qualityArea','地方产品',['传统产区','销售地','对照产区'],['光照记录','交通条件','土壤记录'],2],
    ["geography.introduced-food-crop-route-and-adoption-evidence","用地图和带日期记录追踪食料作物传播","外来食料作物可随陆海交通传入一地。研究传播时可分别记录原产线索、航运或贸易走向、当地最早发现及其后种植与消费的证据。作物适应当地生长期与土壤条件，有助于解释它在不同地区被接纳的快慢。",'cropsMove','传播时间'],
    ["geography.match-crop-specimens-to-ne-production-not-photos-or-sales","用作物分布证据区分照片、市场销售和当地生产","活动配大豆、荔枝、玉米、甜菜四幅照片，要求结合分布图定位。页中正文指出三江平原是东北水稻核心产区，甜菜在黑龙江主要见于松嫩平原。",'qualityArea','作物生产与市场',['松嫩平原','市场','三江平原'],['低地条件','消费需求','土壤水热'],1],
    ["geography.xiang8-upper-coastal-pressure","沿入海河流追踪近岸环境问题","近海生态问题材料指出部分河口海区出现水质和生态变化。",'flowSection',0],
    ["geography.tributary-restoration","把长江干支流治理措施和监测断面对应","支流与干流水质相互联系，评价治理要在相关河段布置对照记录，并区分措施和成效。",'flowSection',1],
    ["geography.treat-an-outline-fit-as-a-reconstruction-hypothesis-with-testable-corroboration","把大陆边缘拼合当作有待附加证据核对的重建","用两个大陆边缘的模拟拼合，并给出不同时点的大陆分布模型。",'puzzle',0],
    ["geography.gded7-upper-drift","按大陆轮廓的吻合提出待检验假设","海陆变迁材料引导学生思考大陆位置是否曾经改变。",'puzzle',1],
    ["geography.pep-seven-upper-puzzle-coasts","把海岸轮廓吻合当作待检验的猜想","图3.21和图3.22把大西洋两岸的凹凸轮廓摆在一起。先说出能观察到的特征，再提出需要查证的解释。",'puzzle',2]
  ],{expense,spread,migration,processing,riverPort,recycled,qualityArea,cropsMove,flowSection,puzzle});

  // Two simultaneous series must be compared under the same definition.
  const compareIndex=(title,axes,q,notes)=>['查看'+title+'的两组示例，三项各用同一口径换算为 0 至 10 格。点击轴依次比较，拖动修订该指标。格长只表示数值大小，不作综合评分。',[C('同口径项目',axes,q),R('乙组所选读数',0,10,q+3,'格'),C('对照',['甲与乙','只看差值'])],([i,v,k])=>{
    const a=[3,7,5],b=[7,4,8];b[i]=v;
    return [head(title+' · '+(k?'乙减甲':'上甲 下乙'))+
      repeat(3,j=>{const y=61+j*38,d=b[j]-a[j];return blockLabel(0,j,i,69,y,axes[j],118)+
        (k?line(236,y-15,236,y+15,slate)+rect(236+Math.min(d,0)*9,y-7,abs(d)*9,14,d>0?teal:clay,2)+words(333,y+4,d,34):
        rect(142,y-13,18*a[j],11,blue,2)+rect(142,y+1,18*b[j],11,teal,2)+words(336,y+4,a[j]+'/'+b[j],38))})+track(1,v,10),
      axes[i]+'，'+(k?'乙减甲 '+(v-a[i])+' 格。':'甲为 '+a[i]+' 格，乙为 '+v+' 格。')+notes+'。'];
  }];
  const traffic=q=>['在同一观察时段，车道有固定的通行上限。调节到达车次和通行能力，逐步看排队积累。只计同一路口，假设开始没有排队。',[R('每段到达',1,8,q?5:7,'辆'),R('每段可通行',2,8,5,'辆'),R('经过',1,4,3,'段')],([a,b,n])=>{
    const wait=Math.max(0,a-b)*n;
    return [head(q?'交通调整前后 · 同路口':'路口模型 · 与全国存量分开',grass)+rect(0,67,360,65,slate,0)+line(0,99,360,99,paper,1,'6 5')+
      rect(266,43,9,112,ivory,1)+dot(271,51,10,wait?rose:forest)+
      repeat(wait,i=>rect(239-(i%12)*20,i<12?77:111,16,9,sand,2))+
      arrow(284,100,339,100,paper)+tag(150,150,'排队 '+wait+' 辆',186)+track(2,n-1,3,65,183,230),
      n+' 段到达 '+a*n+' 辆，最多可通过 '+b*n+' 辆，余 '+wait+' 辆。'+(q?'调整通行能力后仍需在同一时段复查。':'全国汽车保有量不能代替本处到达量。')];
  }];
  const station=(title,indicator,q,reminder)=>['在两个有编号的示例站点上比较'+indicator+'。更换复测站点或季节，检查两次记录是否可直接对照。单位为示例格，无实际地区统计含义。',[R('复测读数',0,10,q,'格'),C('复测地点',['原站','另一站']),C('复测时段',['次年同期','另一季节'])],([n,k,h])=>{
    const same=!k&&!h;
    return [head(title,grass)+path('M0 84Q92 24 140 85T360 76','none',water,26)+
      pin(94,55,deep)+pin(k?267:105,k?107:55,rose)+tag(95,94,'原站 · 6',99)+tag(266,65,(k?'异站 ':'同站 ')+n,105)+
      tag(180,143,(h?'不同季':'同季')+' · '+(same?'可对照':'待校对'),232,same?mint:peach)+track(0,n,10),
      indicator+'从 6 格复测到 '+n+' 格。'+(same?'同站同期，差值 '+(n-6)+' 格。':(k?'地点不同。':'')+(h?'季节不同。':'')+'先补同口径数据。')+reminder+'。'];
  }];
  const jobs=()=>['示例社区有 12 个有意愿的应聘者。调节公布的岗位和已确认入职人数，观察提供机会与实际受益的差距。',[R('公布岗位',0,12,8,'个'),R('入职记录',0,12,5,'人')],([a,b])=>[
    head('岗位与实际入职')+repeat(12,i=>{
      const x=43+i%6*55,y=85+Math.floor(i/6)*58;
      return rect(x-23,y-39,46,47,i<a?mint:fog,4)+person(x,y,i<b?i<a?blue:rose:slate,.72);
    })+tag(180,177,'岗位 '+a+' · 入职 '+b,245,b>a?peach:paper),
    '公布 '+a+' 个岗位，入职 '+b+' 人。'+(b>a?'超过公布数，须检查统计范围。':'有 '+(12-b)+' 人在本期无入职记录。')]];
  const restored=(title,second,unit,q)=>['沿同一片示例场地，比较绿化的面积与'+second+'。一格等于面积的 5%。两项分别改变，检查其中一项能否决定另一项。',[R('已绿化',0,20,q,'格'),R(second,0,10,4,unit),C('底图',['同期','原状'])],([n,t,k])=>{
    const v=k?3:n;
    return [head(title,'#f1e4cf')+repeat(20,i=>{
      const x=17+i%5*38,y=44+Math.floor(i/5)*29;
      return rect(x,y,36,27,i<v?grass:'#d3ae84',3)+(i<v?tree(x+17,y+25,.54):'');
    })+tag(275,58,second,135)+repeat(10,i=>rect(221+i%5*22,88+24*Math.floor(i/5),19,19,i<(k?2:t)?deep:paper,2))+
      words(277,151,(k?2:t)+unit,109)+tag(106,179,v*5+'% 绿地',173,mint),
      (k?'原状绿地为 15%，'+second+'为 2'+unit+'。':'绿地 '+(n*5)+'%，比原状变化 '+(n*5-15)+' 个百分点。'+second+'变化 '+(t-2)+unit+'。')+'绿地面积不能代替另一项的实测。'];
  }];
  const slopeRunoff=(name,cover,q)=>['示例坡面共 10 格。调节'+cover+'和同一场雨的强度。为比较方向，假定覆盖格的泥沙输出是裸地格的一半。只作机制演示，不给出真实侵蚀预测。',[R(cover,0,10,q,'格'),R('雨量档',1,5,3,'档'),C('比较',['治理后','原裸坡'])],([n,a,k])=>{
    const v=k?0:n,sed=a*(20-v);
    return [board(ice)+path('M0 49L280 151H360V200H0Z',sand)+repeat(10,i=>{const x=11+26*i,y=53+9.5*i;return i<v?tree(x,y,.7)+line(x-11,y-3,x+11,y+4,forest,5):''})+
      cloud(220,37,1.2,slate)+repeat(4*a,i=>line(143+i%10*16,55+22*Math.floor(i/10),136+i%10*16,66+22*Math.floor(i/10),blue,1.8))+
      rect(274,147,86,53,water,0)+rect(274,199-sed*.46,86,sed*.46,rock,0)+tag(115,168,'泥沙 '+sed+' 份',178),
      name+'。雨量 '+a+' 档，覆盖 '+v+' 格，示意输出 '+sed+' 份。'+(k?'裸坡作为基准。':'比同雨量裸坡少 '+a*n+' 份。')+'实地需同雨量、同坡度断面复核。'];
  }];
  const actionLog=(theme,task,measure,unit,q)=>['计划'+task+'，对照实施量与'+measure+'的示例记录。拖动时间，决定从哪期开始执行，再切换后续记录。措施数量和效果变化分别记。',[R('执行起点',1,4,q,'期'),C('复测',['下降','不变','上升']),C('资料',['行动记录','效果记录'],1)],([t,k,h])=>{
    const values=ids(5).map(i=>h?5+(k-1)*Math.max(0,i+1-t):i+1>=t?2:0);
    return [head(theme+' · '+(h?measure:'行动次数'))+frame(38,42,284,106,4,4)+line(38+71*(t-1),41,38+71*(t-1),150,clay,2,'4 4')+
      repeat(5,i=>(i?line(38+71*(i-1),145-values[i-1]*11,38+71*i,145-values[i]*11,deep,3):'')+pin(38+71*i,145-values[i]*11,teal))+
      track(0,t-1,3,38,178,213)+words(307,182,'第 '+t+' 期',81),
      '第 '+t+' 期起'+task+'。'+(h?measure+'从 5 到 '+values[4]+unit+'，变化 '+(values[4]-5)+unit+'。':'共 '+(6-t)*2+' 次行动记录，不能用次数代替效果。')+'还需排除其他影响。'];
  }];
  const efficiency=(name,a,b,unit,q)=>['示例甲组每 4 '+b+'的产出为 24 '+a+'。调节乙组总量和投入量，比较总量与每单位指标的判断是否一致。',[R('乙组'+a,12,60,q,'',2),R('乙组'+b,2,8,6,''),C('比较',['总量','单位量'],1)],([v,n,k])=>{
    const x=k?6:24,y=k?v/n:v,m=k?30:60;
    return [head(name+' · '+(k?unit:a))+repeat(2,i=>words(48,76+i*56,i?'乙':'甲',50)+rect(79,52+i*56,211*(i?y:x)/m,31,i?teal:blue,3)+words(319,76+i*56,fmt(i?y:x),62))+
      line(79,44,79,151,slate)+track(1,n-2,6),
      '乙为 '+v+' ÷ '+n+' = '+fmt(v/n)+' '+unit+'。按'+(k?'单位量':'总量')+'比较，乙'+(y===x?'等于':y>x?'高于':'低于')+'甲。'];
  }];
  const meadow=()=>['两个样区初始条件一致。分别调节示意雨量和放牧压力，再切换到对照区看同一时段。给定关系只演示控制变量，不能预测真实湿地生态。',[R('雨量档',1,5,3,'档'),R('放牧压力',0,5,2,'档'),C('对照区雨量',['同雨量','固定为一档'])],([r,p,h])=>{
    const rain=h?1:r;
    return [split('观察区','对照区')+repeat(2,i=>{
      const x=90+178*i,a=i?rain:r,b=i?4:p,cover=5+a-b;
      return rect(x-78,55,156,90,grass,3)+rect(x-78,145-8*a,156,8*a,water,3)+repeat(cover,j=>tree(x-64+14*j,91,.59))+words(x,172,'水位 '+a+' · 草 '+cover,152);
    }),'雨量 '+r+' 与 '+rain+' 档，放牧压力 '+p+' 与 4 档。'+(r!==rain?'同时改变雨量，不宜单独解释。':'在相同雨量下，示意覆盖相差 '+abs(p-4)+' 份。')];
  }];
  register([
    ["geography.align-economic-region-strengths-and-constraints-under-one-criterion","按同一指标比较经济区优势与约束","图10.5分述四大经济区域各自的发展条件，文字同时给出一些优势和约束。",'compareIndex','两地条件',['交通可达性','资源储量','用地约束'],0,'约束越大越要核对可用地'],
    ["geography.gded7-upper-debate","用发展与环境两类证据组织辩论","辩论活动要求围绕经济发展和环境保护选取论据。",'compareIndex','发展与环境',['产出','就业','排放'],2,'排放与产出分开论证'],
    ["geography.resources-and-development","用资源、产业与环境三类材料比较地区发展","分析区域经济，既要找自然资源与产业布局之间的联系，也应关注资源利用给环境带来的影响和后续变化。",'compareIndex','资源和产业',['可用资源','工业产值','环境成本'],1,'同一指标横向对照'],
    ["geography.car-stock-and-congestion","区分全国汽车保有量趋势与路口拥堵程度","柱状图中的全国汽车保有量按年份表示车辆存量，局部道路拥堵则要结合特定时段的流量、通行能力或等待时间判断。",'traffic',0],
    ["geography.compare-equal-coverage-monitoring-to-local-stories-in-ecological-cooperation","用同口径监测核对区域变化，把见闻留在当地","京津冀段落并列区域细颗粒物均值的年份比较、来源各异的生活见闻，以及图10.13、10.14实例。",'station','京津冀监测','颗粒物浓度',3,'地方见闻不能替代区域均值'],
    ["geography.employment-eligibility-vs-outcome","区别应对老龄化的就业安排和实际就业结果","教材以日本为例介绍为有意愿的老年人提供就业机会的措施。",'jobs','岗位'],
    ["geography.environment-evidence-class","把资源消耗污染排放与生态退化的证据分栏","生产生活可能同时带来多种环境问题。读图时要区分消耗了多少资源、排出了什么和环境本身发生什么变化。",'compareIndex','环境问题',['取水量','排放量','退化面积'],1,'消耗、排放和状态分列'],
    ["geography.gded8-upper-pollution","区分污染物排放和资源过度利用","环境问题材料列有水体污染、草原退化和水土流失等现象。",'compareIndex','利用与排放',['放牧强度','侵蚀量','污染物排放'],0,'过度利用还须查资源承载'],
    ["geography.fushun-mine-landscape","分清抚顺老矿区的生态恢复与工业遗产利用","矿区关闭、植被恢复和工业遗产利用反映不同阶段或用途。判断生态变化和旅游发展，需要分别查找相应证据。",'restored','抚顺矿区','遗产参访','百人次',9],
    ["geography.gded8-upper-habitat","为近岸环境改善匹配水质与生物证据","福建沿海案例分别描述近岸水质改善和珍稀生物保护。",'station','福建近岸','水质指标',4,'珍稀生物另查同口径调查'],
    ["geography.match-marine-use-records-to-a-specific-local-environment-indicator","把海洋利用记录与能核查的环境指标配对","海洋利用的图片和两幅环境图并列，要求结合利用方式描述资源价值与环境变化。",'station','海域环境','近岸浑浊度',8,'利用活动还要查同期作业记录'],
    ["geography.gded8-upper-mine","区分矿区植被恢复与矿物资源再利用","大冶铁矿案例展示了矿区土地和植被的变化。",'restored','大冶矿区','矿物再利用','吨',12],
    ["geography.xiang8-upper-mine-renewal","分别评价资源循环和矿区生态修复","再生资源产业链和绿色矿山活动引导比较两类资源保护实践。",'restored','矿区治理','再生资源量','吨',15],
    ["geography.gded8-upper-restoration","把环境治理投入和治理成效分开记录","环境治理案例用多地景观和资料说明生态保护带来的变化。",'actionLog','治理投入与成效','组织河道维护','漂浮物','件',2],
    ["geography.loess-treatment","区分黄土高原治理措施和治理成效","坡地治理可以记录修成的梯田和恢复的植被。要评价效果，还应比较治理前后的植被覆盖和泥沙流失情况。",'slopeRunoff','黄土高原','保土植被',6],
    ["geography.gded8-upper-rivercare","把河湖管理任务与成效记录一一对应","河湖长任务图分列水资源保护、岸线管理和水生态修复等工作。",'actionLog','河湖管护','组织岸线巡查','岸线垃圾','件',3],
    ["geography.river-protection-outcomes","用同河段的环境指标检验长江保护效果","评价流域保护应区分采取的措施与环境变化。核对河段、时段和指标是否一致，再看记录显示的变化有多大。",'station','长江监测','同断面浓度',4,'保护措施应另列'],
    ["geography.xiang8-upper-lake-restoration","按年份和效果指标整理湖区治理档案","洞庭湖治理措施时间表和家乡湖泊调查表相互衔接。",'actionLog','洞庭湖档案','组织湖岸清理','垃圾存量','袋',4],
    ["geography.local-environment-log","用日常记录检验个人环保行动的效果","图11.6以同学对话讨论参与环保的不同办法。",'actionLog','个人节水','记录节水行动','日用水量','桶',2],
    ["geography.regional-evidence-green-pledge","把环境倡议落实到可回查的班级记录","倡议书把节约资源、保护水资源、蓝天保卫战、保护生物与绿色消费分栏。给每条建议配上一种行动和可核实的记录。",'actionLog','班级倡议','启用纸张回收','每周新纸用量','包',3],
    ["geography.loess-orchard-benefits","分列果园的保土成效和生产收益","苹果园材料请读者从生态和农户收益两方面讨论。",'restored','果园地面','果品收入','百元',16],
    ["geography.modern-factory","用同一时段的作业量观察工业技术变化","自动化设备应用于生产和仓储等环节。比较作业效果时，可换算为单位时间内完成的工作量。",'efficiency','设备作业效率','件','小时','件每小时',30],
    ["geography.pep-seven-upper-rural-services","区分生产改进与生活服务改善的证据","图5.11显示乡村最新面貌，文字还谈到农业动力和基础设施。把直接改变生产和方便居民生活的事分类。",'exchange','乡村建设',['机械作业','便民服务'],['亩','次'],1],
    ["geography.regional-evidence-solar-functions","分开验证光伏发电与地表植被变化","图10.29展示塔拉滩光伏发电基地，材料还介绍了光伏治沙和板下牧羊。不同变化需要不同记录，不能只看发电规模。",'restored','塔拉滩图层','光伏发电','百千瓦时',10],
    ["geography.sanjiangyuan-wetland-pasture-conservation-and-monitoring","用水位和草地对照评价三江源保护措施","三江源部分湿地和草甸承担储水、支持栖息地等作用。保护措施可包括湿地修复、草地保护和按条件调节放牧。评价时可同步记录雨量、水位、植被和放牧强度，与可比区域及相近时段作对照。",'meadow','三江源'],
    ["geography.select-a-heritage-monitoring-indicator-that-matches-the-evidence-of-site-pressure","按案例压力选相应的观察指标并给比较口径","第80页将污染侵蚀、游客过多及遗迹原貌等放在多个讨论观点中，强调按具体情况判断；练习只做课堂纸面匹配。",'station','遗迹压力','游客人次指数',8,'原貌保护还应查同角度影像'],
    ["geography.sichuan-forest","把森林覆盖记录同流域生态作用联系起来","地处长江上游的四川有多种林地。观察森林恢复时，可将覆盖情况和相近降雨条件下的坡面记录一起看。",'slopeRunoff','四川上游林地','森林覆盖',8],
    ["geography.test-village-restoration-and-tourism-with-timed-records","用分期记录区分乡村生态修复和旅游业变化","图8.22旁的余村案例依次描述资源开采阶段、生态修复与旅游发展的转变。",'restored','乡村修复','游客接待','百人次',13],
    ["geography.traffic-advice-review","把交通调查发现转成具体建议和复查办法","缓解交通拥堵的建议应对应观察到的问题，说明由谁讨论处理、希望改善什么，以及事后怎样检查效果。",'traffic',1],
    ["geography.xiang8-upper-crop-output","从历年产量图辨别农业发展指标","稻谷、小麦等产量资料与观光农业图片说明农业发展的不同方面。",'efficiency','农业产量','吨','公顷','吨每公顷',40]
  ],{compareIndex,traffic,station,jobs,restored,actionLog,slopeRunoff,efficiency,exchange,meadow});

  const energyMix=(title,labels,q)=>['把两种生产记录统一换算为可比的示例产出单位。改变两类产出，再独立改变环境指标。观察产出增加时，占比是否也增加。',[R(labels[0],1,12,q,'份'),R(labels[1],0,12,5,'份'),R('植被覆盖',0,10,4,'成')],([a,b,c])=>[
    head(title,grass)+bar(28,53,304,b,a+b,deep,sand,27)+words(91,107,labels[1]+' '+b,151)+words(267,107,labels[0]+' '+a,156)+
      repeat(10,i=>rect(30+30*i,129,27,35,i<c?mint:ivory,2)+(i<c?tree(43+30*i,162,.71):''))+words(185,186,'植被覆盖 '+c*10+'%',220),
    '总计 '+(a+b)+' 份，'+labels[1]+'占 '+fmt(100*b/(a+b),1)+'%。覆盖 '+10*c+'%，产出结构不能代替环境监测。']];
  const market=()=>['设每人每期采购 2 件商品，资源总量暂时固定。改变人口及资源，比较需求总量和人均可用量。均为示例。',[R('人口',1,12,6,'人'),R('资源',6,36,24,'份')],([n,r])=>[
    head('同一地区 · 假定人均需求不变')+repeat(n,i=>person(42+i%6*54,82+Math.floor(i/6)*47,teal,.85))+
      tag(91,156,'需求 '+n*2+' 件',144)+tag(269,156,'人均 '+fmt(r/n)+' 份',163)+track(0,n-1,11,28,185,304),
    n+' 人合计需要 '+2*n+' 件。总资源 '+r+' 份，人均 '+fmt(r/n)+' 份。还需调查收入、需求差异和可持续利用量。']];
  const fishery=()=>['每个示意养殖单元每期出产 2 份。调整单元数、消费需求与环境容量。超过图中设定上限的格子标成橙色。未模拟实际水域。',[R('养殖单元',0,10,6,'格'),R('市场需求',0,20,13,'份'),R('环境上限',2,10,5,'格')],([n,d,m])=>[
    head('海水养殖 · 消费与容量',water)+repeat(10,i=>{
      const x=55+62*(i%5),y=64+51*Math.floor(i/5);
      return oval(x,y,26,19,i<n?i<m?mint:sand:sky,deep,1.5)+(i<n?oval(x,y,10,5,deep)+path('M'+(x+9)+' '+y+'l9 -6v12Z',deep):'');
    })+tag(180,165,'产 '+n*2+' 份 · 需 '+d+' 份',214)+
      line(28,192,332,192,deep,2)+line(28,192,28+m*30.4,192,forest,4),
    '在地供应减需求 '+(2*n-d)+' 份。养殖 '+n+' 格，容量 '+m+' 格，'+(n>m?'超过设定上限。':'未超上限。')+'调入调出和实际水质仍需另查。']];
  const cityWater=()=>['河边地块拥有港口便利，也可能进入高水位带。平移城市地块，选择不同水位，比较临河距离和被覆盖的面积。地形与水位是课堂模型。',[R('离河',0,6,1,'格'),R('水面扩展',0,6,3,'格')],([d,w])=>{
    const n=clamp(w-d,0,3);
    return [board(grass)+rect(0,0,53+30*w,200,water,0)+rect(0,0,53,200,deep,0)+waves(25,57)+ship(24,123,.8)+frame(53,43,270,90,9,3)+
      repeat(3,i=>repeat(3,j=>city(68+30*(d+i),69+30*j,.53)))+
      rect(53+d*30,43,90,90,'none',1,rose,3)+fade(.5,rect(53+d*30,43,30*n,90,sky,1))+
      arrow(51,26,53+30*d,26,clay,2)+tag(184,150,'进入水面 '+n*3+' / 9 格',222)+track(0,d,6,53,182,180),
      '地块离常态河边 '+d+' 格。水面扩展 '+w+' 格，覆盖 '+n*3+' 格。接近河运和临水限制要分别评价。'];
  }];
  const hubs=q=>['用抽象网络区分位置图与统计图。点选节点，拖动数值，改变其连线数量，检查图上连接数能否直接决定承载或产出。位置和数字均为示例。',[C('节点',['甲','乙','丙']),R(q?'地区产值':'任务容量',1,10,5,q?'亿元':'份'),R('直连',1,5,q?3:4,'条')],([k,v,n])=>{
    const p=i=>[103+68*cos(60*i),100+68*sin(60*i)];
    return [board(grass)+repeat(6,i=>line(...p(i),...p((i+1)%6),slate,1,'4 4'))+repeat(n,i=>line(...p(k),...p((k+i+1)%6),deep,3))+
      repeat(6,i=>i<3?tap(0,i,dot(...p(i),15,i===k?sand:paper,teal)+words(p(i)[0],p(i)[1]+5,label(i),26)):dot(...p(i),7,ink))+
      tag(276,31,q?'产值 · 亿元':'任务容量',135)+repeat(3,i=>rect(220+44*i,148-(i===k?v:4)*9,33,(i===k?v:4)*9,i===k?deep:teal,2)+words(236+44*i,172,label(i),34)),
      label(k)+'直连 '+n+' 条，另查统计为 '+v+(q?' 亿元。':' 份。')+'图上位置和连线不会自动给出这个数值。'];
  }];
  const serviceTech=()=>['在同一路线上比较旧方式与线上办理。把准备、排队、办理分别计时，试着改变技术节省的环节。图中时间只用于练习。',[R('线上准备',0,12,4,'分'),R('线上等待',0,15,3,'分'),C('核对',['准备','排队','办理'])],([a,b,k])=>{
    const v=[[3,12,5],[a,b,5]];
    return [head('同一服务 · 同一终点')+repeat(2,i=>{
      let x=78;
      return words(39,78+57*i,i?'线上':'原方式',60)+repeat(3,j=>{const w=v[i][j]*8;let art=fade(k===j?1:.46,rect(x,57+57*i,w,30,[clay,deep,forest][j],2));x+=w;return art});
    })+choose(['准备','排队','办理'],k,2),
      '选中环节从 '+v[0][k]+' 到 '+v[1][k]+' 分钟。原总时长 20 分钟，线上 '+sum(v[1])+' 分钟，'+(sum(v[1])===20?'两种方式用时相同。':(sum(v[1])>20?'多用':'节省')+abs(20-sum(v[1]))+' 分钟。')];
  }];
  register([
    ["geography.yulin-transition-evidence","分别核实榆林能源结构变化与环境改善","资源型城市发展多种能源和改善生态是相关的两个问题，前者要看实际供能结构，后者还要查环境监测与治理成效。",'energyMix','榆林能源与环境',['传统能源','新能源'],9],
    ["geography.population-market-pressure","分开论证人口带来的市场机会和资源压力","活动用商品需求和人均资源等材料讨论人口众多的影响。",'market','人口'],
    ["geography.read-aquaculture-choices-on-two-qualitative-axes","按养殖与消费两个方向比较海水养殖观点","第80至81页的课堂讨论以消费保障和环保优先两个方向归类观点，图3.28供比较。本题用原创观点卡练习。",'fishery','养殖'],
    ["geography.riverfront-tradeoffs","用不同证据比较沿河城市的便利与限制","活动要求讨论沿河分布对生产和生活的利弊。",'cityWater','河运'],
    ["geography.separate-mapped-hub-locations-from-unmapped-service-capacity","从枢纽图读取区位，用独立数据核对承载差异","图10.30标示八大算力枢纽位置，同页活动另从地形、气候和能源材料分析分布背景。",'hubs',0],
    ["geography.sichuan-development","从地区生产总值图和交通图提取不同信息","说明四川经济发展，可以从产出数值和交通网络两个角度取证。比较年份时须留意计量单位与横轴刻度。",'hubs',1],
    ["geography.xiang8-upper-resource-city","按资源利用变化解释玉门的城市变迁","玉门案例联系资源价值、石油产业和城市发展变化。",'energyMix','玉门的产业变迁',['石油产业','新能源'],11],
    ["geography.xiang8-upper-trace-service-changes","用同一生活需求追踪服务业的技术变化","探究任务从出行与购物转向更多服务场景，还建议向长辈了解生活用品的变化。",'serviceTech','办理']
  ],{energyMix,market,fishery,cityWater,hubs,serviceTech});

  // A timeline can show several events in a year. Scheduled events never
  // become confirmed events merely because the time slider moved past them.
  const serviceSeats=()=>['在 12 个等量示例服务名额中，分配照护和托育服务。再调节两类需求，核对各自实际覆盖的人数。两类名额在此题中不可相互顶替。',[R('照护名额',0,12,8,'人'),R('照护需求',1,12,6,'人'),R('托育需求',1,12,8,'人')],([a,b,c])=>[
    head('总计 12 个名额 · 分对象核算')+repeat(2,i=>{const n=i?12-a:a,d=i?c:b;
      return words(47,77+56*i,i?'托育':'照护',64)+repeat(12,j=>rect(84+j*22,52+i*56,19,34,j<n?j<d?mint:sky:j<d?peach:fog,3)+(j<d?person(94+j*22,83+i*56,j<n?teal:clay,.57):''));
    })+track(0,a,12,94,178,242),
    '照护 '+a+' 个名额，满足 '+Math.min(a,b)+'/'+b+' 人。托育 '+(12-a)+' 个名额，满足 '+Math.min(12-a,c)+'/'+c+' 人。橙色为本项目未覆盖。']];
  const chronology=(title,events,types,q)=>['用三期示例档案练习对齐事件和记录。横轴按期，圆点代表有记录，空圈代表计划或待核。拖动资料截止时间，切换当前要查的事件。这里模拟档案完整度，不改写事件史实。具体年份依教材图注。',[R('资料截至',1,3,2,'期'),C('追查',events,q),C('末项材料',['待核计划','正式记录'])],([t,n,k])=>{
    const x=83+t*76;
    return [head(title)+repeat(3,i=>{
      const y=57+42*i;
      return blockLabel(1,i,n,66,y,events[i],117)+line(139,y,329,y,slate,1,'4 4')+tap(0,i+1,dot(159+i*76,y,10,i===2&&!k?paper:i<t?teal:fog,i===n?rose:slate,2));
    })+line(x,41,x,162,clay,2)+track(0,t-1,2,159,184,152)+words(67,182,types[n],120),
      '第 '+t+' 期止。'+events[n]+'应查'+types[n]+'，'+(n>=t?'尚未到该期资料。':n===2&&!k?'只见计划，不能计为已完成。':'可纳入有记录的事件。')+'目前有据 '+(t===3&&!k?2:t)+' 项。末项为'+(k?'正式记录。':'待核计划。')];
  }];
  const civicMap=(name,sites,works,types,q)=>['点选场所，在位置图上增加相应活动的记录。仅有建筑轮廓时先保留判断。示例只表示功能联系，不代表城市实际道路。',[C('场所',sites,q),R('查到记录',0,3,q+1,'处'),C('图层',['地点','活动'],1)],([s,n,k])=>{
    const p=i=>[[59,85],[179,121],[303,82]][i];
    return [head(name,grass)+path('M0 129L110 72L187 140L330 59L360 74','none',paper,13)+
      repeat(3,i=>tap(0,i,city(...p(i),1)+pin(...p(i),s===i?rose:i<n?forest:slate)+
        tag(p(i)[0],p(i)[1]+24,k?i<n?works[i]:'未查到':sites[i],111,i===s?navy:paper,i===s?paper:ink)))+
      track(1,n,3),
      sites[s]+'，已有 '+n+' 处记录。'+(k?s<n?works[s]+'可说明'+types[s]+'。':'此处暂无活动记录。':'地图只表示地点。')];
  }];
  const axisCity=q=>['按北京中轴线的南北顺序，上北下南选择地标。叠加古今用途或拟建换乘点，核查示例缓冲带是否与换乘方案冲突。带宽和点位不代表法定保护范围。',[C('地标',['景山','天安门','正阳门','永定门'],q),C('图层',['原有格局','设施利用','换乘方案'],q?2:1),R('换乘点东移',1,8,4,'格')],([n,k,d])=>{
    const y=32+44*n,names=['景山','天安门','正阳门','永定门'];
    return [board(grass)+rect(108,0,120,200,sand,2)+line(168,5,168,196,earth,3)+
      repeat(4,i=>blockLabel(0,i,n,58,32+i*44,names[i],101)+line(111,32+i*44,168,32+i*44,slate,1,'4 3')+house(168,42+i*44,.74,i===n?rose:clay))+
      (k===2?line(168,y,168+19*d,y,slate,2)+pin(168+19*d,y,d<=3?rose:teal):tag(286,101,k?'查开放记录':'南北格局',128))+
      north(307,23)+words(281,181,'东移 '+d+' 格',127),
      '从北数第 '+(n+1)+' 处为'+names[n]+'，换乘点东移 '+d+' 格。'+(k===2?d<=3?'落在设定带内，需重查。':'在示意带外，仍须核对正式保护图。':k?'位置未变时用途也可能变化。':'现代公共设施要另查建成时间。')];
  }];
  const targets=(name,metric,q)=>['把示例基期作为 100。调节计划变化幅度与同口径实测，再撤下或补回实测记录。目标线不能代替实测值。',[R('拟降低',0,60,q,'%'),R('当期实测',20,120,80,'格'),C('资料',['只有目标','补入监测'],1)],([d,n,k])=>{
    const goal=100-d;
    return [head(name)+frame(41,40,282,113,4,4)+line(41,153-goal*.9,323,153-goal*.9,rose,3,'6 3')+
      rect(73,63,53,90,blue,2)+(k?rect(229,153-.9*n,53,.9*n,teal,2):'')+words(101,180,'基期 100',116)+words(253,180,k?'实测 '+n:'缺实测',106),
      metric+'示例，拟降 '+d+'%，目标不高于 '+goal+' 格。'+(k?'实测 '+n+'，'+(n<=goal?'达到本例目标。':'仍高出 '+(n-goal)+' 格。'):'没有实测记录，暂不能判断。')];
  }];
  const international=(name,subjects,q)=>['把同时参加和共同执行区分开。点选三个示例参与方，改变议题的联合执行记录。细虚线为到场，实线为有据的联合作业。',[C('主题',subjects,q),R('到场方',1,3,3,'方'),R('执行方',0,3,2,'方')],([s,t,n])=>{
    const p=i=>[[59,62],[302,62],[184,148]][i];
    return [head(name)+repeat(3,i=>line(...p(i),180,94,i<t?deep:fog,i<n?4:2,i<n?'':'5 4')+dot(...p(i),21,i<t?mint:fog,i<n?forest:slate,2)+words(p(i)[0],p(i)[1]+5,label(i),34))+
      tag(180,91,subjects[s],157,ivory)+track(2,n,3,38,183,284),
      subjects[s]+'。到场 '+t+' 方，登记执行 '+n+' 方。'+(n>t?'超出本次到场名单，核对身份与范围。':n>=2?'有多方执行记录，效果需另查。':'执行记录还不能证实多方联手。')];
  }];
  const hazard=(title,phenomenon,q)=>['把自然现象图层与受影响对象分开。移动示例影响带，切换损失记录或单张照片，检查有依据的范围。影响带内不代表一定发生损失，图不作实地风险判断。',[R('影响中心',0,8,q,'格'),C('证据',['仅现象','单点照片','受损登记'],2),R('覆盖半径',1,3,2,'格')],([x,k,w])=>{
    const P=i=>43+34*i,a=[1,4,7],hit=a.filter(j=>abs(j-x)<=w),damaged=hit.filter(j=>j!==4);
    return [head(title,grass)+rect(0,113,360,15,slate,1)+line(0,120,360,120,ivory,1,'6 4')+
      fade(.66,rect(Math.max(0,P(x)-34*w),42,Math.min(360,P(x)+34*w)-Math.max(0,P(x)-34*w),112,amber,5))+
      repeat(3,i=>house(P(a[i]),107,1.25)+pin(P(a[i]),107,k===2&&damaged.includes(a[i])?rose:slate)+words(P(a[i]),150,label(i),38))+
      (k===1?rect(P(4)-33,48,66,87,'none',4,navy,3):'')+track(0,x,8,43,178,272),
      phenomenon+'示意中心 '+x+'，半径 '+w+' 格，覆盖 '+hit.length+' 处。'+['现象范围不能代替损失资料。','照片只记录乙处一个时刻。','另有红点 '+damaged.length+' 处有受损登记，其余尚缺记录。'][k]];
  }];
  const historicalFlow=()=>['示例两地每期排放量不同。移动统计起点与终点，对照累计排放和当期损失。单位各自独立，两类量不能直接相减。',[R('开始',1,5,1,'期'),R('截止',1,5,4,'期'),C('指标',['排放','损失'])],([a,b,k])=>{
    const data=k?[[3,4,2,6,1],[8,4,7,4,3]]:[[8,7,6,3,1],[1,2,4,6,8]];
    return [head(k?'受损记录 · 单位乙':'排放记录 · 单位甲')+repeat(5,i=>fade(i+1>=a&&i+1<=b?1:.3,repeat(2,j=>rect(28+64*i+24*j,140-12*data[j][i],22,12*data[j][i],j?teal:blue,2)))+words(51+64*i,161,i+1,45))+
      words(180,186,'蓝甲地 · 绿乙地',201),
      '第 '+a+' 到 '+b+' 期。'+(a>b?'起点晚于终点，应修正。':(k?'损失':'排放')+'累计分别为 '+data.map(r=>sum(r.slice(a-1,b))).join('、')+'，末期分别为 '+data.map(r=>r[b-1]).join('、')+'。')];
  }];
  register([
    ["geography.ageing-policy-horizons","根据服务对象区分养老照护和育儿支持","讨论材料并列多种应对人口老龄化的措施。",'serviceSeats','养老'],
    ["geography.align-a-manufacturing-milestone-with-what-the-photo-documents","把长春汽车发展的年份、产物和照片各对到证据","第60页按时间区分工厂开建、国产卡车和轿车下线，图8-1-1展示下线场景，图8-1-2展示现代工厂。",'chronology','长春汽车档案',['工厂建设','卡车下线','轿车下线'],['开工资料','产品图注','生产记录'],0],
    ["geography.plan-period-evidence","按地点和时间整理工业建设与交通建设实例","图11.1按年份列出钢铁、汽车和跨江桥梁等建设成果。",'chronology','工业与交通建设',['钢铁扩建','汽车制造','跨江桥梁'],['施工资料','产品资料','通行记录'],2],
    ["geography.balanced-development-questions","把发展成就、尚存挑战与未来目标分栏","研究区域发展时，既要说明已有成就，也要标明仍然存在的困难。判断未来愿景能否实现，还要看实施和成效记录。",'targets','发展目标','资源单耗',25],
    ["geography.county-planning","从资源利用和环境两方面提出地方发展建议","规划绿色发展时，先看当地的资源条件，再明确希望改善什么，并选取可以连续观察的指标。",'targets','地方资源管理','用水强度',35],
    ["geography.bj-civic-collections","用文化设施的服务内容辨认首都功能","图书馆、博物馆和大学服务不同人群，把具体活动与场所对照可以识别文化功能。",'civicMap','文化服务',['图书馆','博物馆','高校'],['文献借阅','历史展览','课程教学'],['文献服务','文化传播','教育活动'],0],
    ["geography.capital-institutions","把北京的场馆院校与城市职能逐一对应","北京有文化场馆、高等院校和国际会议场所。根据具体活动和参与者，可以辨认它们所体现的城市职能。",'civicMap','城市职能',['文化场馆','高校','会议场所'],['主题展','授课','国际会议'],['文化服务','教育活动','国际交往'],1],
    ["geography.capital-role","用机构和场所的实际用途说明首都职能","城市职能可以从城市承担的活动理解。把北京的国家机关和全国性会议活动联系起来，可认识其政治中心职能。",'civicMap','首都职能',['国家机关','高校','博物馆'],['全国性会议','教学','特展'],['政治活动','教育','文化服务'],0],
    ["geography.capital-heritage-types","从北京地标分辨古都遗产与现代公共建筑","看北京的照片，可以结合名称、年代和用途区分古都遗存与现代建筑，不宜只根据地标是否著名作判断。",'landmark','北京'],
    ["geography.beijing-central-axis-and-city-change-evidence","沿北京中轴线比较传统都城格局与现代城市建设","北京中轴线沿历史城中心南北展开，连接具有不同历史功能的建筑和公共空间。它于2024年列入《世界遗产名录》。理解延续和城市变化可比较各期地图、建筑使用与交通调整，并核对遗产保护边界。",'axisCity',2],
    ["geography.classify-space-history-timeline-entries-by-what-each-document-records","给太空史年表分开天体照片、项目建置和人员记录","本页列不同时点的天文照片、建站和载人记录，以年代区分成果类型。",'chronology','航天资料年表',['天体图像','建站项目','人员到达'],['拍摄记录','项目公报','人员记录'],0],
    ["geography.gded7-upper-people","辨别载人航天材料中的人物与任务","本页下段转入载人航天精神，联系有人参与的空间活动。",'chronology','载人任务档案',['人员遴选','飞行任务','抵达空间站'],['名单','任务公报','到站记录'],1],
    ["geography.gded7-upper-talk","让航天主题演讲中的观点有事实依据","主题演讲任务要求了解中国航天故事并组织演讲内容。",'chronology','航天演讲取证',['团队分工','联合观测','后续任务'],['工作记录','成果资料','任务公报'],2],
    ["geography.gded7-upper-usage","把探测地点与太空应用分开说明","本页介绍嫦娥四号月背着陆和空间材料研究的成果。",'chronology','探测与应用',['探测器发射','月面着陆','材料研究'],['发射记录','地点公报','成果报告'],1],
    ["geography.climate-cooperation-caption","用事件资料说明国际气候合作并区分履行结果","页末以巴黎协定签署仪式介绍参与全球气候治理。",'targets','国际气候合作','排放目标',40],
    ["geography.gded7-upper-joint","为共同环境问题找出跨国协作证据","国际合作部分联系跨区域环境问题和国际组织。",'international','跨国环境行动',['流域治理','海域保护','空气监测'],0],
    ["geography.pep-seven-upper-world-agenda","为全球共同问题挑选多国合作的证据","章首页是联合国总部大厦，所列问题有发展差异、交通运输与国际合作。建筑照片能提出话题，具体合作还要看行动记录。",'international','多方发展协作',['交通协调','联合研究','共同建设'],2],
    ["geography.separate-a-cooperation-document-goal-from-the-dated-indicators-used-to-check-progress","从合作文本分出目标、基准和用于核对的进度资料","第122页以国际合作文件的目标与讨论示例为材料，既写相对基准的目标，也另外给带年份的进度相关指标。",'targets','目标与基准','同口径指标',30],
    ["geography.community-inquiry","把地方灾害资料与待核调查问题分别编目","调查地方自然灾害时，先对照事件档案和已有防治记录，再列出尚待补证的内容。",'hazard','家乡调查','地方自然现象',3],
    ["geography.ecology-disaster-questions","为防灾减灾和生态保护选择对应的调查证据","介绍家乡变化时，可以把应对自然灾害和保护生态环境分别列成问题。措施可能互相联系，评价成效仍需对应不同的记录。",'hazard','防灾与生态调查','暴雨范围',5],
    ["geography.conference-geography","由会议参与者与举办地判断国际交往","判断北京一项会展能否体现国际交往，要同时看活动地点、参加者来源和交流内容。",'international','北京会展',['学术交流','经济合作','文化交流'],1],
    ["geography.separate-an-economic-forums-coordination-purpose-from-an-organizations-listed-functions","用文字介绍区分组织职能、论坛用途与标志识别","第125页以世界贸易组织与二十国集团作例，给前者列职能，后者标为国际经济合作论坛；还请学生辨认不同标志与名称。",'forumEvidence','经济组织'],
    ["geography.disaster-caption","从灾后照片和图注提取时间地点及影响线索","灾后照片呈现特定地点和时刻的情景。图注有助于辨认事件，要说明影响范围还需要其他记录。",'hazard','照片与范围','影响带',4],
    ["geography.gded8-upper-damage","根据损失记录识别自然灾害材料","自然灾害的含义联系了异常自然现象和受影响的对象。",'hazard','自然现象与损失','异常天气',2],
    ["geography.xiang8-upper-hazard-damage","区分地震现象与灾情资料","汶川地震事例将发生时间、位置和受损情况分列呈现。",'hazard','地震与灾情','震感范围',6],
    ["geography.distinguish-a-historical-contribution-indicator-from-an-impact-indicator-in-a-comparative-source","把长期积累、当期影响和比较对象分栏","第121页讨论材料以历史累计、损失损害等不同维度引出地区差异。课堂题给虚构指标，比较不同统计项目的证据范围。",'historicalFlow','两期'],
    ["geography.distinguish-a-recorded-lunar-result-from-a-planned-goal-within-a-textbook-timeline","在同一探月图表中分开已有成果、计划阶段和材料出处","本页用进展图和板报任务并列不同阶段，要求根据材料写短文。",'chronology','探月记录',['探测器发射','无人着陆','后续阶段'],['任务档案','着陆图注','项目文件'],2]
  ],{serviceSeats,chronology,targets,civicMap,landmark,axisCity,international,hazard,forumEvidence,historicalFlow});

  const parkPlan=()=>['教材资料把首批 5 个已建实例、候选区和远期目标分开。叠加几处假想候选点，再移动资料时点，查看不同类型能否合并。点按类别可核对标记。',[C('核查',['已建','候选','目标']),R('假想候选点',1,6,3,'处'),C('资料阶段',['布局方案','目标年份'])],([k,n,t])=>[
    head(t?'2035 · 方案中的目标年份':'2022 年 11 月 · 布局方案',grass)+repeat(11,i=>{
      const x=47+i%6*53,y=72+Math.floor(i/6)*54;
      return i>=5+n?'':tap(0,i<5?0:1,dot(x,y,21,i<5?mint:paper,i<5?forest:ochre,2)+(i<5?tree(x,y+13,.63):words(x,y+5,'候',25)));
    })+choose(['已建 5 处','候选 '+n+' 处','体系目标'],k,0),
    (t?'目标年份需要新的公告。':'按教材所述资料时点。')+['本例已建实例为 5 个。','另标 '+n+' 个假想候选点，不能加到已建数。','目标不等于已实现，不能从候选数量推出。'][k]+'图中仅示意 '+(5+n)+' 个标记。']];
  const phases=()=>['在教材列出的三个阶段之间拖动，区分目标和实绩。再用同一指标的示例监测资料核对。格数仅用于比较，与实际政策数值无关。',[R('目标时点',1,3,2,'阶段'),C('记录',['仅目标','同年记录','异年记录']),R('监测值',0,10,6,'格')],([t,k,n])=>{
    const dates=['2027','2035','世纪中叶'],v=t*3;
    return [head('目标阶段 · '+dates[t-1]+' · 记录 '+n)+repeat(3,i=>{const x=63+117*i;
      return blockLabel(0,i+1,t,x,140,dates[i],106)+rect(x-22,114-8*(i+1)*3,22,24*(i+1),teal,2)+(k&&i===t-1?rect(x+3,114-8*n,22,8*n,k===1?blue:clay,2):'');
    })+track(0,t-1,2,63,178,234),
      dates[t-1]+'的练习目标为 '+v+' 格。预置记录 '+n+' 格，'+['暂未加入，缺实测。','同年实测与目标相差 '+(n-v)+' 格。','年份错位，不能据此判定当年是否达标。'][k]];
  }];
  const disruption=(name,q)=>['示例交通班次按原计划、取消和延误分列。改变总班数与受影响数，图中每格代表一班，每班只登记一次。自然事件范围须另查。',[R('计划班次',6,16,12,'班'),R('取消',0,6,q,'班'),R('延误',0,6,3,'班')],([a,b,c])=>[
    head(name+' · 班次登记')+repeat(16,i=>rect(19+i%8*41,50+44*Math.floor(i/8),34,39,i>=a?fog:i<b?peach:i<b+c?sand:mint,5)+
      words(36+i%8*41,75+44*Math.floor(i/8),i>=a?'—':i<b?'停':i<b+c?'延':'正',25))+
      tag(178,167,b+c>a?'冲突 · 超出计划':'正常 '+(a-b-c)+' 班',225),
    '计划 '+a+' 班，取消 '+b+' 班，延误 '+c+' 班。'+(b+c>a?'记录冲突，按班次号检查是否重复。':'受影响占 '+fmt((b+c)/a*100,1)+'%，不能直接换算受影响人数。')]];
  const dishes=q=>['理想圆形接收面比较。以左侧口径为 1，调节另一口径，接收几何面积随直径平方变化。再单独增减确认记录，检查面积能否直接证明观测成果。',[R('口径倍数',1,4,q,'倍'),R('已确认记录',0,8,3,'条')],([d,n])=>[
    split('参照设备','对照设备')+repeat(2,i=>{
      const x=91+178*i,r=i?14*d:14;
      return rect(x-5,113,10,41,slate,3)+dot(x,101,r,sky,deep,2)+repeat(4,j=>place(x,101,line(0,-r,0,r,sea),1,45*j))+pin(x,101,deep)+
        words(x,177,'面积 '+(i?d*d:1)+' 倍',130);
    })+repeat(n,i=>dot(29+16*i,65,5,clay)),
    '右侧口径为 '+d+' 倍，几何面积为 '+d*d+' 倍。另有 '+n+' 条确认记录。发现要核对观测对象、日期和确认结果。']];
  const ozone=q=>['比较两期同样大小的南极上空示意格网。紫色表示低于同一练习阈值。移动阈值或更换月份，观察可比条件。只演示读图，不展示真实观测。',[R('阈值',1,6,q,'级'),C('月份',['同月','异月']),C('证据',['影像','协议资料'],q===4?1:0)],([t,k,h])=>{
    const cells=i=>ids(49).map(j=>Math.hypot(j%7-3.3,Math.floor(j/7)-3)*1.2+(i?k?-.5:1:0)),count=i=>cells(i).filter(a=>a<t).length;
    return [split('前期 · '+count(0)+' 格','后期 · '+count(1)+' 格')+repeat(2,i=>repeat(49,j=>rect(33+i*178+j%7*17,45+Math.floor(j/7)*16,16,15,cells(i)[j]<t?plum:sky,2)))+
      words(180,182,h?'另核对受控物质履行记录':k?'月份不同':'月份与阈值一致',316),
      '低于 '+t+' 级，前后 '+count(0)+' 与 '+count(1)+' 格。'+(k?'月份不同，不能直接归因。':'同期可比较格数。')+(h?'协议列出管控目标，另查实际履行。':'影像只反映图中状态。')];
  }];
  const oilDiscovery=()=>['拖动剖面的勘探读数，选择档案阶段。下方油层表示原已存在的资源，切换证据会改变我们能确定的范围。模型仅解释发现和形成的时序。',[R('调查位置',1,9,6,'列'),C('档案',['尚无勘探','勘探记录','生产记录'],1),C('查看',['仅档案','对照原地层'])],([n,t,k])=>{
    const x=20+n*32,hit=n>=4&&n<=7;
    return [board(ice)+rect(0,54,360,146,sand,0)+path('M0 111Q151 47 360 108V200H0Z',rock)+
      (k?oval(196,121,65,25,navy):'')+line(x,42,x,141,rose,3)+(t?pin(x,121,hit?gold:paper):'')+city(66,54,.64)+tag(206,26,['无记录','勘探','生产'][t],94)+track(0,n-1,8,52,179,256),
      '第 '+n+' 列。'+(t?hit?t===1?'此处出现油层记录。':'另有该位置的生产记录。':'本列未显示油层。':'缺记录不证明没有资源。')+(k?'图中油层在发现前就存在。':'仅按目前档案判断。')];
  }];
  const sailing=q=>['按上北下南的练习图复原两段航线。第一段向东，第二段改方向。沿横纵航线每格都代表 1 厘米，屏幕纵轴已压缩，核对单位后才折算实际距离。图中不是古代实测航程。',[R('先向东',1,6,4,'格'),R('第二段',1,3,2,'格'),C('下一段',['向北','向南'],q),C('单位',['原单位未核','1厘米表示3千米'],1)],([a,b,k,h])=>{
    const x=42+a*40,y=99+(k?1:-1)*b*22;
    return [board(water)+frame(42,33,240,132,6,6)+arrow(42,99,x,99,navy,3)+arrow(x,99,x,y,clay,3)+
      pin(42,99)+pin(x,99)+ship(x,y,.73)+north()+words(183,188,h?'沿线 '+(a+b)*3+' 千米':'原单位待查',257),
      '东行 '+a+' 格，转向'+(k?'南':'北')+' '+b+' 格。'+(h?'沿线合计 '+(a+b)*3+' 千米。':'先查原单位，不能直接换算。')+'古港今名要另核。'];
  }];
  const draft=(name,choices,q)=>['图中三处现状相同，选择示例'+name+'的拟建位置。改变查到的验收进度，查看哪些能算已投入使用。实心方块为已核实，空框为未核实。',[C('选址',choices,q),R('查到验收记录',0,3,q,'处'),C('叠加',['现状','方案'],1)],([k,n,t])=>[
    head(name,grass)+path('M0 90Q140 39 360 127','none',water,23)+path('M0 132L108 90L238 83L360 158','none',ivory,12)+
    repeat(3,i=>{const x=60+i*120,y=i===1?69:112;return tap(0,i,(i<n?city(x,y):t?rect(x-18,y-24,36,24,'none',3,clay,2):'')+
      tag(x,y+24,choices[i],110,i===k?navy:paper,i===k?paper:ink))})+track(1,n,3,60,178,240),
    '已查 '+n+' 处。选中'+choices[k]+'，'+(k<n?'已有验收依据。':'暂缺验收。')+(t?'外框为拟建位置，尚未等同实绩。':'仅实心处核为已完成。')]];
  register([
    ["geography.distinguish-established-national-parks-from-candidates-and-planned-totals","按资料时点区分已建国家公园、候选区和规划目标","原页将2022年11月发布的布局方案、面向2035年的体系目标、首批五个已建实例，以及各区域候选区分开介绍。练习按教材材料时点回答。",'parkPlan','国家公园'],
    ["geography.distinguish-milestone-target-years-from-records-of-achieved-outcomes","在环境阶段图分清预期目标年份与实绩记录","图10.24按2027年、2035年和21世纪中叶列出美丽中国建设阶段性目标。",'phases','阶段'],
    ["geography.earthquake-education-evidence","按用途整理日本防灾教育的图文事例","活动以防灾手册、教育场所和学校演习等事例展示不同形式的教育。",'drillEvidence','参与率'],
    ["geography.eruption-transport-impacts","区分火山现象与报道中的交通影响","图8.4的说明文字记录火山喷发及后续航班和道路受影响情况。",'disruption','火山事件中的航班',3],
    ["geography.gded8-upper-impact","按受影响对象整理台风期间的交通记录","台风案例用交通班次变化说明自然灾害对社会活动的影响。",'disruption','台风时期的交通',5],
    ["geography.gded7-upper-telescopes","按证据区分望远镜口径与观测成果","本页对照不同望远镜并列举中国天眼的观测发现。",'dishes',2],
    ["geography.technology-use-evidence","用实际用途和工作记录说明重大科技设施的作用","介绍科技成果时，把设施名称、实际用途和可检验的贡献分别写清。照片能显示外观，工作记录更适合说明它完成过什么任务。",'dishes',4],
    ["geography.gded7-upper-treaty","从多边协议找出共同保护目标","案例学习用蒙特利尔议定书介绍全球环境协作。",'ozone',4],
    ["geography.pep-seven-upper-ozone-image","分开判断影像显示的变化与合作成效","图6.9用颜色显示不同时期南极上空臭氧浓度显著偏低的区域。读变化和解释原因需要不同材料。",'ozone',3],
    ["geography.gded7-upper-visits","用现场记录补充问卷意见","本页由问卷末项的社区建议转入野外考察方法。",'station','社区意见复核','排队人数',5,'问卷要和居民所指的地点时段对应'],
    ["geography.gded8-upper-daqing","依据油田发现史区分资源存在与认知变化","大庆油田案例说明新的勘探发现能够改变原有认识。",'oilDiscovery','资源'],
    ["geography.gded8-upper-heritage","区别地方文化价值与世界遗产登记","骑楼景观和世界文化遗产介绍需要区分景观描述与名录依据。",'civicMap','骑楼街区资料',['骑楼','展馆','名录办'],['连廊观察','地方档案','登记查询'],['可见形态','地方沿革','是否列名'],2],
    ["geography.gded8-upper-sail","区分古代航程单位与航行路线资料","南海航道更路经材料把航程记录与海上路线联系起来。",'sailing',0],
    ["geography.gded7-upper-voyage","用古航海图核对沿途地点","古代地图发展史材料展示了郑和航海图的局部。",'sailing',1],
    ["geography.gded8-upper-survey","按调查目的选择家乡工业资料","主题活动要求调查一类工业在家乡的分布和发展。",'compareIndex','家乡工业调查',['企业点数','工业产值','就业岗位'],0,'空间分布另看点位图'],
    ["geography.pengzhou-industrial-support","把彭州新产业的资源基础、人才条件和市场分栏","读彭州案例时，可以把原有工业基础、科研人才条件及周边产业需求分开解释，理解这些条件怎样共同影响产业发展。",'compareIndex','彭州产业条件',['工业资源','科研人员','市场需求'],2,'资源与人才分开登记'],
    ["geography.label-resource-use-arrows-and-separate-existing-uses-from-planned-uses","给资源联系图标清已有用途与设想用途","本页要求从海洋示例延伸到土地、森林等资源与生产建设的联系。",'draft','资源利用',['林地调查点','海岸观测站','土地监测点'],2],
    ["geography.northern-metropolis-plan","从北部都会区规划图辨认发展重点","北部都会区与深圳相邻，规划中的创新空间与已有设施应根据图例和时间分别标注。",'draft','北部都会区创新空间',['研发点','公共服务','创新园'],0],
    ["geography.separate-a-historical-geography-definition-from-mapped-environmental-observations","区分地理术语的历史出处和地表现象的实测证据","阅读材料比较早期文献中地理一词的用法和中文、西文的相关释义。",'chronology','地理文献与实测',['术语出处','地表现象','监测变化'],['文献年代','地形资料','连续读数'],1],
    ["geography.triangulate-ancient-shu-road-route-and-present-transport-function","把古蜀道位置、行路感受与现在用途用不同材料核对","第79页并列李白诗意、古道图像和古蜀道分布图，正文区分古道的遗产价值与现代通道。",'roadPast','古道'],
    ["geography.use-specific-culture-evidence-without-inferring-individual-ability-from-a-group-label","从展签或资料查人的文化贡献，避免把群体标签推到个人","本页文字明确承认不同人群都对文明和社会进步作出贡献。活动只读该论旨和证据层级，不用外观给个人分类。",'civicMap','文化贡献',['文献馆','展馆','档案馆'],['作品查证','实物展签','合作名单'],['作品出处','具体成果','实际参与者'],1],
    ["geography.xiang8-upper-reuse-plant","从厂房用途变化看工业空间更新","首钢搬迁后的设施利用问题引导观察旧工业用地的新功能。",'draft','旧厂房再利用',['车间展厅','场馆','公共绿地'],1]
  ],{parkPlan,phases,drillEvidence,disruption,dishes,ozone,station,oilDiscovery,civicMap,sailing,compareIndex,draft,chronology,roadPast});

  // Regional observation. Original symbols and section views distinguish a
  // mapped observation from an interpretation of its use or its extent.
  const locality=(name,examples,q)=>['在示例调查网格中移动取景框。标记代表有记录的样点，空格表示尚未采集。缩放取景范围，比较框内记录与整个区域。示例点数不能当作实际地理统计。',[R('取景中心',1,7,q,'列'),R('取景半宽',0,3,1,'列'),C('记号',examples)],([c,r,h])=>{
    const L=Math.max(1,c-r),R=Math.min(7,c+r),marks=[0,1,4,7,11,13,14,21,25,26,27,31,34],kind=i=>(i*3+Math.floor(i/4))%examples.length,
      inside=i=>i%7+1>=L&&i%7+1<=R,seen=marks.filter(inside),m=seen.filter(i=>kind(i)===h);
    return [board(grass)+path('M0 122Q114 108 173 0','none',water,25)+frame(12,12,217,145,7,5)+
      marks.map(i=>{const x=27.5+i%7*31,y=27+29*Math.floor(i/7);return fade(inside(i)?1:.38,dot(x,y,10,kind(i)===h?clay:teal,paper,2)+words(x,y+4,kind(i)+1,18,paper,12))}).join('')+
      rect(12+(L-1)*31,12,(R-L+1)*31,145,'none',1,navy,3)+
      repeat(examples.length,i=>blockLabel(2,i,h,294,32+41*i,(i+1)+' '+examples[i],117))+track(0,c-1,6,27.5,179,186)+words(293,177,m.length+' / '+seen.length+' 点',115),
      name+'。第 '+L+' 至 '+R+' 列，'+seen.length+' 个有记录的点中有 '+m.length+' 个标为'+examples[h]+'。空白处不能补成同类，样本不能直接代表总体。'];
  }];
  const spire=(x,y,k,s=.87)=>place(x,y,rect(-25,-31,50,31,ivory,1,earth,1)+
      (k===0?path('M-27 -31L-2 -49L28 -31Z',rock)+rect(7,-62,12,36,sand,1)+path('M5 -62L13 -86L21 -62Z',teal):
      k===1?path('M-25 -31A25 25 0 0 1 25 -31Z',teal)+rect(-31,-63,8,63,ivory,1,earth)+dot(-27,-63,6,teal):
      repeat(4,j=>path('M'+(-31+j*4)+' '+(-27-j*12)+'l'+(31-j*4)+' -12l'+(31-j*4)+' 12Z',earth)+rect(-11,-37-j*12,22,7,sand,1)))+
      path('M-5 0V-13Q0 -23 5 -13V0Z',earth),s);
  const facade=(title,ns,q)=>['切换三个简化建筑样本，分别检查屋顶轮廓和基座，尝试让左右两处对齐。图示用于练习比较，不代表某地所有建筑或居民。',[C('左样本',ns,q),C('右样本',ns,(q+1)%3),C('取景',['全貌','屋顶','基座'])],([a,b,h])=>[
    split(ns[a],ns[b])+repeat(2,i=>{const x=90+179*i;return spire(x,158,i?b:a,1.2)+
      (h?fade(.86,rect(x-80,h===1?126:40,160,h===1?43:80,snow,2))+rect(x-69,h===1?42:122,138,h===1?80:43,'none',3,deep,2):'')})+
      words(180,186,h===2?'对齐基座后仍要比较上部':a===b?'同一示例':'查看两边轮廓',278),
    title+'。'+ns[a]+'与'+ns[b]+'，'+(h===2?'基座接近不足以断言是同类。':a===b?'仍是同一样本。':'示意屋顶有不同轮廓。')+(h===1?'当前只看屋顶。':'建筑形态不能替代社会调查。')]];
  const roofRain=(title,q)=>['观察示意坡屋顶。调整坡度与雨量，追踪雨水落向。模型假定雨水全部沿两坡排出，无蒸发与渗漏。它只检验一种环境联系，不能单独解释地域文化。',[R('屋顶坡角',10,45,q,'°'),R('雨量档',0,5,3,'档'),C('侧重',['结构','排水'])],([a,r,k])=>{
    const h=66*Math.tan(rad(a)),y=117-h;
    return [board(ice)+rect(0,154,360,46,grass,0)+rect(122,114,116,44,ivory,2,rock,2)+rect(167,125,26,33,rock,2)+
      path('M114 117L180 '+y+'L246 117','none',clay,7)+repeat(2*r,i=>line(117+i*14,21,117+i*14,39,deep,2))+
      repeat(2,i=>{const x=i?258:102;
        return (k&&r?arrow(180,y-10,x,111,blue,3)+arrow(x,114,x,143,blue,3):'')+rect(x-23,143,46,21,ivory,1,teal)+rect(x-21,162-r*3.3,42,r*3.3,water,1);
      })+tag(55,35,k?'流向':a+'°',78)+track(0,a-10,35),
      title+'。坡角 '+a+'°，雨量 '+r+' 档。'+(k?'两侧各接收 '+r+' 示意份。':'屋脊比檐高约 '+fmt(h/66,2)+' 倍水平半跨。')+'实地还要核对材料、习俗和长期气候。'];
  }];
  const oldLane=(name,q)=>['俯视示例街区，尝试调整街道宽度和选址。传统院落以棕色表示，公共绿地以绿色表示。切换保护图，观察道路方案是否影响原有格局。',[R('道路半宽',1,5,q,'格'),R('道路南移',-3,3,0,'格'),C('对照',['原有','方案'],1)],([a,d,k])=>{
    const y=99+d*7,w=a*6,V=ids(12).map(i=>[17+i%6*55,i<6?42:122]),affected=V.filter(([x,b])=>b<y+w&&b+35>y-w);
    return [board(grass)+path('M169 0V200M0 99H360','none',paper,16)+
      V.map(([x,b],i)=>rect(x,b,46,35,[2,9].includes(i)?leaf:sand,2,rock)+([2,9].includes(i)?tree(x+25,b+30,.64):house(x+21,b+31,.78))).join('')+
      fade(k?.73:.16,rect(0,y-w,360,2*w,deep,1))+
      (k?affected.map(([x,b])=>rect(x,b,46,35,'none',2,rose,3)).join(''):'')+chartTitle(name)+track(1,d+3,6),
      (k?'方案':'原有格局')+'。拟建半宽 '+a+' 格，'+(d===0?'中线未动':(d>0?'向南':'向北')+abs(d)+' 格')+'。'+(k?'与 '+affected.length+' 个地块相交。':'查看原有巷道与树木。')+'应同时核对居民使用和沿街建筑。'];
  }];
  const siblings=()=>['选择纳入调查的家庭数，比较两代同辈人数。每个符号代表一名同辈，求平均数时分母取已查家庭数。课堂样本不代表全国。',[R('纳入家庭',1,5,3,'户'),C('记录',['上一代','下一代'])],([n,k])=>{
    const v=k?[2,1,2,3,1]:[4,3,5,2,1],total=sum(v.slice(0,n));
    return [head(k?'下一代同辈人数':'上一代同辈人数')+repeat(5,i=>tap(0,i+1,fade(i<n?1:.2,repeat(v[i],j=>person(48+66*i,131-j*17,j%2?clay:teal,.48))+words(48+66*i,152,v[i]+'人',56))))+track(0,n-1,4,48,180,264),
      (k?'下一代':'上一代')+'，前 '+n+' 户合计 '+total+' 人，平均 '+fmt(total/n)+' 人。扩大样本可能改变均值。'];
  }];
  const valleyView=(name,topic,q)=>['拖动观察线沿山谷横断面移动，查看当前点的自然要素，再切换人文记录。垂直方向有夸张，动物、人口、收入或具体地名均不能由剖面估算。',[R('横断面位置',0,10,q,'格'),C('图层',['地形与水系','房屋和道路','合看'],2)],([i,k])=>{
    const h=[42,53,72,106,123,150,141,121,95,63,53],x=30+30*i,a=i===5||i===6?'谷底水道':i===3||i===4||i===7?'谷坡缓地':'山坡',b=i===3||i===7?'聚落':i===4||i===8?'道路':'无人工符号';
    return [board(ice)+path('M0 52'+h.map((y,j)=>'L'+(30+j*30)+' '+y).join('')+'L360 56V200H0Z',k===1?fog:leaf,forest,2)+
      (k!==1?path('M158 130H226L210 141L180 150Z',water,deep,2)+repeat(3,j=>tree(41+j*32,47+j*19,.7)):'')+
      (k?house(120,107,.9)+house(240,120)+line(137,118,160,130,clay,6)+line(260,103,282,82,clay,6):'')+
      line(x,37,x,158,rose,2,'4 3')+pin(x,h[i])+chartTitle(name+' · '+(k===1?b:a))+track(0,i,10,30,180,300),
      i+' 格，'+(k===0?'自然要素为'+a:k===1?'人文层为'+b:a+'与'+b)+'。'+topic+'。'];
  }];
  const marsh=(name,q)=>['比较示例湿地中的开敞水面和挺水植物。移动水面高度，再调节植被线。蓝色为水面，绿色穗状图标为有植物的样格。左右滑动调查窗计算当前比例。',[R('水面高度',1,6,q,'档'),R('挺水植物水深上限',1,6,4,'档'),R('样窗左端',0,5,2,'列')],([h,b,t])=>{
    const grid=ids(60).map(i=>{const x=i%10,y=Math.floor(i/10),z=1+Math.floor(abs(x-4.3)*.8+abs(y-3)*.7);return {x,y,z,wet:z<=h,plant:z<=h&&h-z<b}}),
      selected=grid.filter(r=>r.x>=t&&r.x<t+5),a=selected.filter(r=>r.wet).length,p=selected.filter(r=>r.plant).length;
    return [board(grass)+grid.map(({x,y,wet,plant})=>{
      const u=18+32*x,v=15+23*y;
      return rect(u,v,31,22,wet?water:lime,1)+(plant?line(u+14,v+20,u+18,v+5,forest,2)+oval(u+17,v+6,3,5,teal):'');
    }).join('')+rect(17+32*t,14,161,139,'none',2,rose,3)+track(2,t,5,18,178,160)+words(267,183,'水 '+a+' · 植物 '+p,153),
      name+'，水面 '+h+' 档，植物限定水深小于 '+b+' 档。样窗 '+(t+1)+' 至 '+(t+5)+' 列中，有水 '+a+' 格，开阔水面 '+(a-p)+' 格。'];
  }];
  register([
    ["geography.bound-a-chapter-opening-settlement-photo-as-a-local-example","用照片地点和章首问题分清特定聚落与全球概括","章首介绍分布各地的居民及多样文化，题图只定位奥地利哈尔施塔特湖畔。不能以一张景观图概括世界聚落或居民。",'locality','湖畔聚落实例',['湖畔','谷地','平地'],2],
    ["geography.describe-visible-forms-of-religious-buildings-without-assigning-beliefs-to-a-place","从题注定位建筑，对照照片形态时限制总体推断","印刷第77页并列带地名的教堂、清真寺、佛塔照片，原书要求观察特征。建筑实例能显示文化景观，不能替代当地居民信仰资料。",'facade','建筑取景',['尖顶样本','穹顶样本','层檐样本'],0],
    ["geography.gded7-upper-variety","从不同国家的遗产照片提取文化差别","本页并列古城、岩画和宫殿园林等文化遗产实例。",'locality','遗产类型',['古城','岩画','园林'],4],
    ["geography.scene-to-local-custom","从生活照片提取地方特色并限定范围","页面用赛马、饮食和聚落照片呈现人文差异。",'locality','地方生活记录',['赛马','饮食','聚落'],6],
    ["geography.courtyard-customs","用建筑与习俗材料说明地方文化联系","比较海峡两岸民居和习俗，可以从有地名的实例指出共同特点，同时保留地区间的差别。",'roofRain','两地民居和气候背景',22],
    ["geography.gded8-upper-culture","把自然背景和地域文化证据相联系","单元开篇以文化景观引出地域差异和传承问题。",'roofRain','地方民居',25],
    ["geography.place-and-practice","把地方生活特点转成可查的环境问题","章首从自然环境差异引出各地的生产与生活。",'roofRain','生活与环境',39],
    ["geography.hutong-soundscape","给胡同生活记录配上有地点的文化说明","胡同的空间形态和街巷里的日常活动是不同观察对象，可以结合起来介绍地方文化。",'oldLane','胡同与院落',2],
    ["geography.gded7-upper-heritage","从街巷和建筑整体认识传统聚落","传统聚落保护部分说明建筑与空间布局保留的历史信息。",'oldLane','传统聚落空间',4],
    ["geography.gded8-upper-quarter","从街巷资料识别历史街区的保护对象","永庆坊案例把历史街巷保护与当代使用放在一起讨论。",'oldLane','历史街巷保护',3],
    ["geography.old-city-use-conservation","从街巷和古建筑的不同用途选择保护方式","北京古城保护活动把历史建筑和仍在使用的街巷放在一起讨论。",'oldLane','古城保护与通行',5],
    ["geography.annotate-a-future-landscape-drawing-with-observations-and-proposals","给未来城乡设计图分开标景观观察与新增方案","第89页主题活动要求收集城乡现状资料，分别画未来城市和乡村并写设计说明。",'draft','未来城乡',['公共绿地','服务点','交通点'],0],
    ["geography.village-plan","把村庄规划图上的安排变成实地调查问题","村庄规划图反映建设设想。将规划位置与实地观察、村民访谈相对照，可以分别记录已落实内容和待核项目。",'draft','村庄调查',['田边水渠','村口站点','集市'],2],
    ["geography.bound-a-chapter-opening-ceremony-photo-before-comparing-development-indicators","区分庆典题图的个案信息和多地区发展证据","第六章章首用北京冬季奥运会闭幕式照片引入世界发展差异。题注指明一处特定事件，跨地区问题还需要为可比资料设共同范围。",'locality','事件和地区',['庆典','赛事','场馆'],3],
    ["geography.regional-scales","把一处区域景观同更大范围的概括分开","认识中国的区域可以选取城市、省区和自然地理区域等不同范围。一处景观的特点需要标明空间范围。",'locality','位置与区域',['聚落','农田','山地'],4],
    ["geography.separate-an-immigrant-neighbourhood-example-from-national-population-data","区分移民街区的实例与全国人口统计","第91页正文用人口与移民资料介绍美国，并用图10.2的旧金山唐人街照片呈现一处街区实例。",'locality','街区观察',['住宅','商铺','街巷'],1],
    ["geography.xiang8-upper-sample-household-generations","给家庭代际人口调查限定推论范围","调查表分列各代同辈兄弟姐妹人数与同辈平均人数，并安排汇总比较。",'siblings','家庭'],
    ["geography.village-location","以永定河和周边山地描述水峪嘴村的位置","村庄位置介绍需要明确参照物。把河流、山地等自然地物同古道、老宅等人文景观分开，有助于描述村庄环境。",'valleyView','村落位置','河流与山地是定位参照，村名需查位置图',3],
    ["geography.separate-relief-and-waterway-observations-when-opening-a-physical-landscape-comparison","把地表起伏和水系特征分列为景观观察项目","第三章章首并列海洋、江河、群山、峡谷、平原、高原等不同景象，从可见地表差异引出成因问题。",'valleyView','地表剖面','仅看到谷地不能确定形成原因',5],
    ["geography.slope-evidence","分开记录山区图中的地形和人文要素","从山地示意图提取信息时，山坡、沟谷等属于自然要素，房屋、道路等则反映人类活动。",'valleyView','山区分层','山坡和房屋分别记录',7],
    ["geography.two-village-surveys","把乡村调查结果分别填入自然和社会经济记录表","整理村情资料，要区分气候、地形、河流等自然信息与人口、产业、收入等社会经济信息，并保留时间和统计口径。",'valleyView','村情调查','人口和收入还应另查统计',4],
    ["geography.home-landscape","将泰宁景观照片转成可核查的家乡介绍","认识一地可以从景观照片和位置图开始。介绍时说明资料来源，区分画面可见的事物和还需查询的地理信息。",'valleyView','家乡介绍','介绍泰宁时需用题注定位实际拍摄处',6],
    ["geography.southern-photo-scale","从南方峡谷景观辨明局部照片的适用范围","章首以江峡景观引出南方地区自然环境与人文差异。",'valleyView','峡谷取景','局部横断面不能代表整个南方',2],
    ["geography.xiang8-upper-natural-evidence","从山水景观提出可核查的自然地理问题","章首以河流与峰林同框的景观引出对地形、气候和河流的探究。",'valleyView','山水观察','提问河流季节变化还需水文资料',5],
    ["geography.natural-environment-fields","把自然环境照片中的现象与需要补查的区域资料分开","河湖交汇处的照片能呈现局部水面、岸线和地表景观。要说明一个区域的气候或地形分布，还需要更大范围或较长时段的材料。",'valleyView','河岸景观','岸线的季节变化需多期同地点核对',8],
    ["geography.gded8-upper-headwaters","以河源位置理解三江源的多重功能","三江源材料把高原河源与珍稀野生动植物分布联系起来。",'sourcesWetland','河源'],
    ["geography.lake-marsh-comparison","从水面与植被识别三江源不同湿地景观","图10.19列举湖泊和沼泽，说明它们都是重要湿地。",'marsh','湖泊与沼泽',6],
    ["geography.separate-northeast-wetland-scenes-from-regional-wetland-extent","用湿地照片说明景观，再用区域证据判断范围","图6-10和图6-11分别展示五大连池和盘锦红海滩；正文另说明三江平原、松嫩平原是淡水沼泽湿地集中分布区。",'marsh','局部与区域',3]
  ],{locality,facade,roofRain,oldLane,draft,siblings,valleyView,sourcesWetland,marsh});

  const islandTour=(title,q)=>['试排一日示例航班。调整每船座位、实际班次和岸上接待数，比较哪处约束限制当天登岛人数。图中的生态保留区不纳入游览。',[R('每船',2,10,6,'人'),R('当日班次',0,5,q,'班'),R('接待名额',0,40,20,'人')],([a,b,c])=>{
    const n=Math.min(a*b,c);
    return [head(title,water)+oval(278,103,78,61,grass,forest)+path('M0 40Q115 75 71 150L0 177Z',grass,forest)+city(29,116)+
      path('M254 54Q326 75 318 148Q346 124 346 88Q302 39 254 54Z',teal)+house(265,121,1.07)+
      line(75,106,211,106,deep,2,'6 5')+repeat(b,i=>ship(84+31*i,i%2?130:84,.68))+
      tag(147,54,a*b+' 船位',107)+tag(274,149,c+' 名额',104)+track(1,b,5),
      '船位 '+a+' × '+b+'，岸上名额 '+c+'。取较小值 '+n+' 人，'+(a*b===c?'两项刚好相等。':a*b<c?'较少的是船位。':'岸上接待受限。')+'还要核对生态保护条件。'];
  }];
  const marineUse=(name,q)=>['移动海域剖面上的调查点，切换设施和作业记录。浅水、深水和海底位置只作示意，不能据此确定工程安全或经济可行性。',[R('调查点',1,4,q,'处'),C('资料',['环境','设施','作业记录'],1)],([n,k])=>{
    const x=46+88*(n-1),site=['岸滩','近岸浅水','海上通道','海底'][n-1],info=['岸边步道','养殖网箱','船舶','平台'][n-1],use=['游憩活动','养殖产品','货运航次','海底矿产'][n-1];
    return [board(ice)+rect(0,76,360,124,water,0)+path('M0 45L45 53L79 86L163 94L211 142L360 151V200H0Z',sand,earth,2)+
      (k?line(11,47,60,63,slate,4)+rect(106,69,55,18,'none',3,deep,2)+ship(222,74,.86)+rect(285,55,50,10,slate,2)+line(310,65,310,149,slate,5):'')+
      tag(187,22,[site,info,use][k],211)+pin(x,[60,79,76,146][n-1])+track(0,n-1,3,46,180,264),
      site+'。'+[site+'只是地表位置。',info+'需结合具体用途核对。',use+'记录对应'+['空间利用','生物资源','运输空间','矿产资源'][n-1]+'。'][k]];
  }];
  const climatePair=(name,places,things,q)=>['对读两处示意景观。改变某地热量、降水条件，再选择查看哪类资料。图中刻度均为假想等级，不能当作真实气候记录。',[R('乙热量',1,8,q,'档'),R('乙降水',1,8,3,'档'),C('对照',['现场线索','气候记录'])],([t,r,k])=>{
    return [split(places[0],places[1])+repeat(2,i=>{
      const x=i?269:91,h=i?t:5,w=i?r:5;
      return sun(x-49,72,.48+h*.04)+cloud(x+28,74,.51+w*.055,slate)+repeat(w,j=>line(x+8+j*6,91,x+5+j*6,105,blue,1.5))+
        (k?repeat(2,j=>rect(x-53+j*60,161-6*(j?w:h),39,6*(j?w:h),j?blue:clay,2)+words(x-32+j*60,182,(j?'水 ':'热 ')+(j?w:h),50)):
          tag(x,143,things[i],136,grass));
    }),name+'。乙的热量 '+t+' 档、降水 '+r+' 档。'+(k?'与甲相比，热量相差 '+abs(t-5)+' 档，降水相差 '+abs(r-5)+' 档。':'地物记录不能反推出精确气温和降水。')];
  }];
  const polarPair=()=>['选择同一月份或相应季节比较两极。这里用极点附近的理想昼长示意冬夏，忽略大气折射。切换动物图注与太阳位置，检查照片能说明什么。',[C('北极日期',['六月至日','十二月至日']),C('南极对照',['同月','同季节']),C('资料',['光照','照片题注'])],([a,b,k])=>[
    split('北极附近','南极附近')+repeat(2,i=>{
      const x=91+178*i,day=i?(b?!a:a):!a;
      return rect(x-80,44,160,116,day?sky:night,4)+
        (day?sun(x,76,.91):repeat(16,h=>dot(x-72+9*h,61+26*sin(h*71),1.2,paper)))+
        path('M'+(x-80)+' 135l38 -12l38 8l40 -10l44 12v24h-160Z',paper)+
        (k&&i?oval(x,122,11,21,ink)+oval(x+2,128,8,13,ivory)+dot(x,103,9,ink)+path('M'+(x+6)+' 102l11 3l-11 3Z',gold):'')+words(x,181,k?i?'南极企鹅照片':'另一地需另查':day?'极昼':'极夜',148);
    }),(a?'北半球冬至前后。':'北半球夏至前后。')+(b?'相应季节，两地日期不同。':'同一日期，两极昼夜相反。')+(k?'一张南极照片只能直接说明该处。':'极点附近昼长与季节有关。')]];
  const loess=(name,q)=>['沿黄土沟谷移动观察点。先看裸地剖面，再叠加民居和历史活动。图形只用来区分天然坡面与人工开凿，不提供实际选址或施工判断。',[R('观察位置',0,8,q,'格'),C('图层',['地貌','建筑','地方记录'],1)],([t,k])=>{
    const h=[61,58,63,111,145,116,67,59,56],x=25+t*39,s=[1,2,6].includes(t);
    return [board(ice)+path('M0 57'+h.map((y,i)=>'L'+(25+i*39)+' '+y).join('')+'L360 53V200H0Z',sand,rock,2)+
      repeat(5,i=>line(9,78+16*i,103,83+16*i,amber,2))+
      (k?[1,2,6].map(j=>path('M'+(25+j*39-14)+' 126v-23a14 14 0 0 1 28 0v23Z',rock,earth,2)).join(''):'')+
      line(x,41,x,155,rose,2,'3 4')+pin(x,h[t])+chartTitle(name)+track(0,t,8,25,180,312),
      '第 '+t+' 格，'+(t===4?'谷底。':t===3||t===5?'沟坡。':'上部坡地。')+['先记地表起伏。',s?'有拱形民居，不能只用自然地貌解释。':'该点没有示例建筑。','居住时期与用途还要查文献或访谈。'][k]];
  }];
  const terrace=()=>['保持同一水平宽度，调坡面总高和台阶数。比较连续坡面与梯田剖面。每级田面在模型中设为水平，尺寸仅作几何练习。',[R('总高',2,10,6,'格'),R('级数',2,10,5,'级'),C('现状',['原坡','梯田'],1)],([a,n,k])=>{
    const w=288/n,h=a*10/n;
    return [board(ice)+sun(297,56,.88)+
      (k?repeat(n,i=>rect(37+i*w,145-h*(n-i),w+.3,h*(n-i),sand,0)+line(37+i*w,145-h*(n-i),37+(i+1)*w,145-h*(n-i),forest,5)+fields(37+w*(i+.5),139-h*(n-i),Math.min(.52,w/57))):
      path('M37 145V'+(145-a*10)+'L325 145Z',sand,rock,2))+
      line(37,145-a*10,325,145,rose,1.5,'4 4')+tag(136,20,'水平跨度 12 格',206)+track(1,n-2,8),
      '总高 '+a+' 格，分 '+n+' 级时每级示意宽 '+fmt(12/n)+' 格、高 '+fmt(a/n)+' 格。'+(k?'田面变平，总高差不变。':'虚线标示原有坡向。')];
  }];
  const paddy=q=>['示例圩区由 24 格组成。改变水面、耕地和聚落占地，叠加生产活动。模型不把全部水面都当鱼塘，也不把全部土地都当作水田。',[R('河湖列数',1,5,q,'列'),R('居民地',0,4,2,'格'),C('标注',['地表','生产'])],([a,b,k])=>{
    const wet=4*a,field=24-wet-b;
    return [board(grass)+repeat(24,i=>{
      const x=25+i%6*52,y=14+Math.floor(i/6)*36;let s=i%6<a?0:i%6===5&&Math.floor(i/6)<b?1:2;
      return rect(x,y,51,35,[water,sand,lime][s],3)+(s===0?k?i<6?ship(x+26,y+23,.52):'':waves(x+25,y+14,.65):s===1?house(x+24,y+31,.75):k?fields(x+25,y+17,.69):'');
    })+words(180,183,'水面 '+wet+' · 农地 '+field+' · 居民地 '+b,320),
      (k?'运输、渔业和耕作需要作业记录。':'先核实地表类型。')+'水面 '+wet+' 格，陆地 '+(24-wet)+' 格，其中农地 '+field+' 格。'];
  }];
  const zoning=(name,q)=>['在规划格网上选一个 2 × 2 地块。蓝色是水体或易积水地，棕色为已有建筑，绿色树木表示需保留地段。移动红框核查本例限制。图示不代表实际用地现状。',[R('横向位置',0,6,q,'列'),R('纵向位置',0,2,1,'行'),C('限制',['避开水体和建筑','同时保留绿地'],1)],([a,b,k])=>{
    const M=[0,2,0,1,1,0,0,3,1,2,0,3,0,0,2,0,0,0,0,0,0,0,2,0,3,0,0,1,0,3,0,1],
      v=[0,1,8,9].map(i=>M[b*8+a+i]),n=v.filter(x=>x&&(k||x!==3)).length;
    return [board(ivory)+repeat(32,i=>{
      const x=16+i%8*41,y=12+Math.floor(i/8)*37,z=M[i];
      return rect(x,y,39,35,[grass,sand,water,lime][z],2)+(z===1?house(x+19,y+29,.69):z===2?waves(x+19,y+13,.79):z===3?fade(k?1:.3,tree(x+20,y+32,.72)):'');
    })+rect(15+41*a,11+37*b,82,74,'none',2,n?rose:forest,4)+track(0,a,6,57,181,246),
      name+'。第 '+(a+1)+' 列、第 '+(b+1)+' 行起，冲突 '+n+' 格。'+(k?'已计入绿地保护。':'本层未核对绿地。')+(n?'移动红框试试。':'只表示通过已列条件，还要核实排水、通行和实际需要。')];
  }];
  register([
    ["geography.island-resources","根据海岛景观图和位置图提出利用问题","海岛照片能展示岸线和景物，位置图可以说明对外联系。评价旅游条件还需了解可达性和接待条件。",'islandTour','海岛可达性',2],
    ["geography.offshore-aquaculture","从海岛生活与海上设施辨认海域用途","海岛周边可出现运输、养殖等多种活动。判断一处海上设施的作用，应将位置与实际用途一起看。",'marineUse','海上设施',2],
    ["geography.separate-observed-coast-surface-clues-from-proposed-use-on-a-shore-card","在海岸考察卡中分开写地表线索和用途判断","第30页图A并列四种有图注的海岸景观，并要求根据景观特点讨论利用可能。照片提供类型线索，未给任何项目可行性评估。",'marineUse','海岸用途',1],
    ["geography.xiang8-upper-marine-groups","从海岸活动分辨海洋资源类型","海洋资源概述按海域空间、生物、矿产等类别介绍利用方向。",'marineUse','海洋资源',4],
    ["geography.seaside-tourism","比较滨海景观利用与海洋生态保护的要求","海边风光可以吸引游客，海岸也为生物提供栖息条件。对照旅游和保护资料，能看见海洋的不同价值。",'islandTour','滨海保护',4],
    ["geography.pep-seven-upper-heritage-pair","让保护措施对应到具体景观特征","西递的村落与水系、乔治城的历史街道及建筑各有特色。保护建议应当说清准备保留什么。",'oldLane','街道与村落保护',3],
    ["geography.high-cold-questions","从高原景观提出关于高寒影响的可检验问题","青藏地区章首照片和问题提示从高寒环境考察生产生活。",'climatePair','高寒环境',['低地','高原'],['低处田地','高山草地'],2],
    ["geography.xiang8-upper-grassland-distribution","把草地分布和水热条件对照起来","草地分布图配合土地质量说明，引导比较不同地区的生产条件。",'climatePair','草地水热',['草地甲','草地乙'],['连续草地','稀疏草地'],4],
    ["geography.xiang8-upper-habitat-climate-clues","用动物生境资料核对气候推断","气候比较活动配有象、骆驼及高原动物等照片，可结合分布地的气候特征判断。",'climatePair','动物生境',['分布点甲','分布点乙'],['象的记录','骆驼记录'],7],
    ["geography.compare-same-season-climate-landscape-photos-without-turning-them-into-temperature-readings","在同一季节的景观照片里找可见差异和待补量值","图5-6和图5-7并列北半球冬季椰树景观和冰雪景观，用两地同季照片引出气温差别。",'climatePair','同季节照片',['冬景甲','冬景乙'],['椰树','冰雪'],1],
    ["geography.landscape-regional-questions","把南北景观差异转为可以查图的问题","描述不同区域时可以先比较可见的地形与植被，再提出需要用气温、降水等资料核对的问题。",'climatePair','南北差异',['南方样点','北方样点'],['常绿林','落叶林'],3],
    ["geography.polar-image-question-scope","为极地章首照片与两极比较问题匹配不同证据","章首页以南极企鹅照片引出两极自然环境、考察和保护问题。",'polarPair','极地'],
    ["geography.turn-two-landscape-photos-into-a-comparison-with-a-clear-map-variable","从两张景观图提出可用地理资料比较的问题","本页由雾凇、蓝洞、极光和城市景观引出关于空间、季节和成因的问题。",'climatePair','两地季节观察',['景观甲','景观乙'],['雾凇','城市'],6],
    ["geography.heritage-or-landform","区分黄土高原文化遗存与自然地貌证据","本页用延安、黄帝陵和社稷坛材料说明黄土与历史文化的联系。",'loess','黄土与文化',4],
    ["geography.loess-cave-dwelling-terrain-material-and-culture-evidence","结合地形与生活史解释黄土高原窑洞景观","黄土高原部分地方在适宜地形和土质条件下形成窑洞等传统民居。形态还受建造材料、经济条件、生活习惯和选址经验影响。实地调查应注明地形、时期和用途，可用照片、剖面、地方记录或访谈互证。",'loess','窑洞景观',2],
    ["geography.xiang8-upper-mountain-culture-photos","区分山岳照片里的地貌证据与文化遗迹","组图展示山崖、峰顶以及山中的建筑，可按自然和人文线索整理。",'valleyView','山中建筑','地形资料和建筑沿革要分开查证',3],
    ["geography.pep-seven-upper-slope-use","从山地生产景观看出顺应地形的办法","元阳的梯田照片把山坡和层叠的田面放在同一个视野里，适合用剖面解释田地怎样适应坡地。",'terrace','梯田'],
    ["geography.southern-scenery-notes","将南方农业照片中的作物和地形逐一配对","观察花卉基地、竹林、垛田和茶园的照片，可先读地名与景观，再结合地形资料作比较。",'qualityArea','农业环境',['丘陵','花市','低地'],['茶园地势','消费地点','垛田水系'],0],
    ["geography.rice-and-fish","把鱼米之乡的两类物产分别对应到自然条件","长江中下游平原的水稻种植和淡水渔业可联系不同地表条件理解，水田和河湖所起的作用有所不同。",'paddy',3],
    ["geography.waterscape-or-built","区分长三角景观中的自然要素和人工营造","书页并列水乡古镇、苏州古典园林和杭州西湖，并介绍山水与人文。",'wetVillage','自然'],
    ["geography.sichuan-scenery","比较四川城乡聚落的外观与土地用途","观察四川城乡景观时，可以从建筑分布和周围用地入手，同时留意地形条件对聚落分布的影响。",'paddy',1],
    ["geography.new-territories-open-space","比较九龙住宅区与新界北部郊野的用地条件","住宅密集处和池塘绿地交错处的用地条件不同，讨论新增设施还要辨认保护区域和居民需求。",'zoning','住宅和郊野',4]
  ],{islandTour,marineUse,oldLane,climatePair,polarPair,loess,valleyView,terrace,qualityArea,paddy,wetVillage,zoning});

  const industrial=q=>['用练习图辨认工业城市和部门。切换城市与符号层，开关相邻城市的连线。每个图标只表示有此部门，不表示产量或矿产储量。',[C('城市',['甲城','乙城','丙城'],q),C('图例',['全部部门','钢铁','机械','纺织']),C('查看',['单城','对照邻城'],1)],([s,k,h])=>{
    const data=[[1,2],[2,3],[1,2,3]],names=['全部','钢铁','机械','纺织'],P=i=>[[69,70],[172,129],[290,66]][i],match=i=>data[i].filter(z=>!k||z===k);
    return [board(grass)+path('M-4 153Q67 83 156 167T345 38','none',water,30)+
      repeat(2,i=>line(...P(i),...P(i+1),slate,3,'5 3'))+
      repeat(3,i=>{const [x,y]=P(i);return tap(0,i,fade(h||i===s?1:.3,dot(x,y,31,paper,i===s?rose:slate,2)+
        match(i).map((z,j,l)=>{const a=x+18*(j-(l.length-1)/2);return z===1?rect(a-7,y-6,14,13,rock,1):z===2?dot(a,y,7,deep):path('M'+a+' '+(y-9)+'l8 16h-16Z',forest)}).join('')+words(x,y+49,label(i)+'城',96)))})+
      tag(177,20,'■ 钢铁　● 机械　▲ 纺织',246),
      names[k]+'。'+label(s)+'城本图匹配 '+match(s).length+' 种。'+(h?'三城共 '+sum(ids(3).map(i=>match(i).length))+' 个匹配标记。':'邻城淡出，按本城图例读。')];
  }];
  const symbolBand=(name,labels,q,context)=>['在模拟分布图上调整调查带宽度，分别统计圆点和方块。图例单位是地点，空白区只说明本图未标出。数值不代表真实数量。',[R('从左查到',1,8,q,'列'),C('筛选',['全部',...labels]),C('比较',['数量','占比'])],([n,k,h])=>{
    const pts=[[0,1,0],[1,2,1],[2,0,0],[2,2,0],[3,2,1],[4,1,1],[5,2,0],[5,0,1],[6,1,0],[6,2,0],[7,0,1]],inside=pts.filter(([x])=>x<n),count=i=>inside.filter(p=>!i||p[2]===i-1).length;
    return [board(ice)+frame(20,44,320,111,8,3)+fade(.55,rect(20,44,n*40,111,grass,0))+
      pts.map(([x,y,b])=>fade(x<n&&(!k||k===b+1)?1:.16,b?rect(33+x*40,55+37*y,15,15,earth,2):dot(40+x*40,62+37*y,8,deep))).join('')+
      repeat(2,i=>blockLabel(1,i+1,k,93+174*i,22,(i?'■ ':'● ')+labels[i],156))+line(20+n*40,43,20+n*40,156,rose,2)+
      track(0,n-1,7,60,180,280)+words(22,185,h?'占比':'点数',39),
      name+'，前 '+n+' 列，'+(k?labels[k-1]:'全部')+(h?'占 '+fmt(100*count(k)/inside.length,1)+'%':'共 '+count(k)+' 处')+'。'+context+'。'];
  }];
  const bins=()=>['社区沿街分为七个点。移动一组分类桶，调整可接受的步行距离，查看各类投放需求能否在相邻范围内得到满足。示意居民需求各点独立记录。',[R('放在',1,7,3,'号点'),R('步行上限',0,3,1,'段'),C('需要',['纸类回收','厨余投放'])],([n,a,k])=>{
    const need=k?[0,1,0,1,1,0,1]:[1,0,0,1,0,1,1],count=sum(need.map((v,i)=>abs(n-1-i)<=a?v:0));
    return [head(k?'厨余需求':'纸类回收',grass)+rect(0,98,360,32,slate,1)+
      line(36+48*Math.max(n-a-1,0),114,36+48*Math.min(n+a-1,6),114,water,9)+
      repeat(7,i=>tap(0,i+1,house(36+i*48,85,.94)+pin(36+i*48,91,need[i]?abs(i+1-n)<=a?teal:rose:slate)+words(36+i*48,150,i+1,32)))+
      rect(26+48*(n-1),101,20,25,k?forest:blue,3,paper)+track(0,n-1,6,36,179,288),
      (k?'厨余':'纸类')+'，放在 '+n+' 号点，步行 '+a+' 段内服务 '+count+' / 4 个需求点。红点尚未覆盖。'];
  }];
  const mixed=(title,q)=>['每组方格代表 12 份匿名示例记录。调节一组的构成，再切换“多数色”和“逐格”图。按单选分类练习读图，不用于推断个人身份或实际语言能力。',[R('第一组甲类',0,12,q,'份'),C('图层',['只看多数','显示构成'],1),C('范围',['第一组','三组合计'])],([n,h,k])=>{
    const counts=[n,4,8],total=k?n+12:n;
    return [head(title)+repeat(3,i=>{
      const x=21+111*i,m=counts[i];
      return fade(i&&!k?.45:1,repeat(12,j=>rect(x+25*(j%4),52+Math.floor(j/4)*26,22,23,h?j<m?deep:amber:m===6?slate:m>6?deep:amber,3))+
        words(x+49,149,h?m+' / 12':m===6?'相同':m>6?'甲居多':'乙居多',99));
    })+track(0,n,12),
      (h?'逐格可见内部组成。':'多数色会隐藏内部差异。')+(k?'合计 ':'第一组 ')+'甲类 '+total+' / '+(k?36:12)+'，占 '+fmt(100*total/(k?36:12),1)+'%。'];
  }];
  const countSurface=q=>['选择示意范围并移动标记。只按红线内中心点计数。比较面积、点数及单位面积密度是否给出相同排序。',[R('范围宽',1,8,q,'列'),R('本图点数',2,12,9,'个'),C('显示',['点数','密度'])],([w,n,k])=>{
    const hit=ids(n).filter(i=>i*5%8<w).length;
    return [board(grass)+frame(26,18,304,115,8,3)+fade(.45,rect(26,18,w*38,115,water,0))+rect(26,18,w*38,115,'none',0,rose,2)+
      repeat(n,i=>pin(45+(i*5%8)*38,37+(i%3)*38,i*5%8<w?teal:slate))+
      words(180,156,k?'密度 '+fmt(hit/(3*w))+' 点/格':hit+' 点 · 面积 '+3*w+' 格',287)+track(0,w-1,7,64,182,266),
      '本图 '+n+' 个点，红框内 '+hit+' 个，面积 '+3*w+' 格。'+(k?'密度 '+fmt(hit/(3*w))+' 点/格。':'面积与点数是两个量。')];
  }];
  const reserve=(name,features,q)=>['移动示例保护带，核对叠加的地形和功能，而非只看保护带颜色。各列面积相同。框内标记是景观位置，不代表物种数量。',[R('左界',0,5,q,'列'),C('叠加',['自然地物','保护功能'])],([a,k])=>{
    const v=ids(8).map(i=>i<4?0:1),n=v.slice(a,a+3).reduce((s,x)=>s+x,0);
    return [head(name,grass)+repeat(8,i=>{
      const x=26+i*44;
      return i<4?ridge(x,96,.49):tree(x,97,.94)+waves(x,110,.74);
    })+rect(5+a*44,44,130,91,'none',3,rose,3)+
      repeat(2,i=>tag(90+180*i,150,features[2*k+i],164))+track(0,a,5,71,181,220),
      '三列中 '+(3-n)+' 列对应'+features[k*2]+'，'+n+' 列对应'+features[2*k+1]+'。还需查功能记录与实际保护范围。'];
  }];
  const canal=()=>['把干渠、支渠通水与田块连起来。点击分渠开关，调节干渠可达长度，比较近水却不连通、远水但有支渠的田块。教学图未描摹工程范围。',[R('干渠通到',1,4,3,'站'),C('北支',['关闭','开放'],1),C('南支',['关闭','开放'])],([n,a,b])=>[
    board(grass)+rect(0,0,42,200,water,0)+line(23,95,328,95,slate,9)+line(23,95,94+(n-1)*75,95,deep,7)+
      repeat(4,i=>repeat(2,j=>{
        const x=94+75*i,y=j?139:49,on=i<n&&(j?b:a);
        return line(x,95,x,y,on?deep:slate,4)+tap(j+1,1-(j?b:a),rect(x-28,y-19,56,38,on?mint:ivory,4,on?teal:rock,2)+fields(x,y,.84)+(on?pin(x,y,blue):''));
      }))+
      tag(23,31,'河',32)+track(0,n-1,3,94,181,225),
    '干渠到第 '+n+' 站。北支覆盖 '+a*n+' 块，南支覆盖 '+b*n+' 块，共 '+(a+b)*n+' 块。按连通与通水判断。']];
  const regionTotals=()=>['用示例统计单位核对东北地区的研究范围。改变相邻地区的数值，比较前后两期是否都按同一范围统计。数字为虚构练习量。',[R('邻区',1,6,3,'份'),C('前期',['三省','三省和邻区']),C('后期',['三省','三省和邻区'],1)],([n,a,b])=>[
    split('前期 '+(12+n*a),'后期 '+(14+n*b))+repeat(2,i=>{const v=i?b:a,x=91+178*i;return repeat(4,j=>rect(x-58,53+31*j,18*[5,4,i?5:3,n][j],23,j===3?v?clay:fog:teal,3)+words(x-71,70+31*j,['黑','吉','辽','邻'][j],22))}),
    '邻区在两期均设 '+n+' 份。'+(a!==b?'两期范围不一致，先统一是否含邻区。':'范围相同，净增 2 份。')+'本图三省为黑龙江、吉林、辽宁。']];
  register([
    ["geography.compare-liaozhongnan-industry-symbol-mix-without-output-inference","用辽中南专题图比较工业部门组合","图6-44为辽中南工业基地专题图，标多种工业门类与矿产；正文列沈阳、鞍山、抚顺、辽阳、大连的代表性部门。",'industrial',0],
    ["geography.xiang8-upper-industry-legend","区分传统工业中心及其部门组合","主要工业中心分布图配合煤炭、钢铁和纺织等部门的区位说明。",'industrial',1],
    ["geography.gded8-upper-centres","由工业中心图辨认空间集中趋势","工业中心分布图在不同区域用符号标注主要工业城市。",'symbolBand','工业中心',['机械类','纺织类'],5,'按同一空间范围查集中程度'],
    ["geography.resource-city-symbol","按城市标记判断资源型城市分布并限定结论","煤炭资源枯竭型城市图中的点表示符合某项条件的城市。读到某地标记较多，应先说明城市数量，不能直接判断剩余储量或全部城市的情况。",'symbolBand','资源城市',['入选城市','其他城市'],6,'点数不能换算储量'],
    ["geography.gded8-upper-layout","分清海洋牧场的空间类别与数量","海洋牧场布局资料按不同海域分类并给出分布调查任务。",'symbolBand','海洋牧场',['浅海','深海'],8,'数量与海域面积分开统计'],
    ["geography.gded8-upper-offshore","对照近海油气与盐场的分布符号","近海资源图使用不同标记表示海上油气资源和沿岸盐场。",'symbolBand','近海资源',['油气点','盐场'],4,'先查图例再统计'],
    ["geography.marine-development","区分海洋生物资源和海底矿产的利用","海洋利用活动涉及多种资源。根据取得的对象，可以区分捕捞海产品和开发海底矿产等活动。",'symbolBand','海上利用',['捕捞点','矿产点'],5,'作业对象决定分类'],
    ["geography.gded8-upper-sites","从部分遗产分布图读取点位和范围","中国部分世界遗产分布图用不同位置的图标表现遗产地点。",'symbolBand','部分遗产图',['文化','自然'],7,'只限本图所列'],
    ["geography.map-listed-irrigation-heritage-sites-with-a-date-and-categorical-key","按同一版名录给灌溉遗产分类落图并解释空白区","遗产分布图描述某期入选项目。符号区分类型时应逐项与清单对照，未标点的地区只能说本图未收录项目；判断当地是否有古代灌溉设施还要查普查资料。",'symbolBand','灌溉遗产',['渠系','堰坝'],3,'对齐名录年份'],
    ["geography.oil-concentration-not-uniform","区分区域资源集聚与各国均匀分布","西亚石油资源材料指出主要分布在波斯湾及其沿岸。",'symbolBand','油气集聚',['产油点','转运点'],5,'区域集中不表示各地相同'],
    ["geography.bin-layout","把垃圾桶点位与分类投放需求对应起来","调查社区垃圾桶布局时，先标出现有点位和类别，再用居民活动范围、投放意见等资料检验布局。",'bins','社区'],
    ["geography.china-ethnic-distribution-mixed-areas-and-census-scale","用同口径普查图理解中国民族的交错分布","我国各民族人口在许多地区交错居住，一些地区存在相对聚居。专题图应注明年份、数据来源和空间单元。区域比例说明统计范围内的总体构成，同一地区可以有不同群体共同生活，也可有跨区域联系。",'mixed','普查范围',8],
    ["geography.gded7-upper-languages","避免把语言分布区误读为单语区","课文介绍多种语言的分布以及同一种语言在不同地区的使用。",'mixed','语言调查',7],
    ["geography.xiang8-upper-mixed-distribution-and-concentration","从民族分布图同时读出交错居住和局部聚居","本页介绍我国民族数量，并借全国分布图说明广泛交错与局部相对集中并存。",'mixed','区域构成',4],
    ["geography.capital-heritage-belts","区分北京文化带覆盖面积和资源点数","读文化带材料要分清面积比例和景点数量，比较资源疏密还要知道各带的面积。",'countSurface',4],
    ["geography.capital-park-ruins","把遗迹保护和公共绿地放进同一张图","遗址公园可以兼顾文化展示与休闲，规划时要标清保护边界、步道和居民出入口。",'zoning','遗址与绿地',2],
    ["geography.city-heritage","根据古迹和古树实例解释城市建设中的保护选择","城市更新要兼顾通行需求和历史文化遗存。比较原位置、设计变化及保护对象，可以说明一项调整的用意。",'zoning','古树与道路',0],
    ["geography.gded8-upper-parks","从高新区分布图区分园区数与企业数","高新区分布图的标记以园区为统计单位。",'symbolBand','工业园区',['园区','企业'],6,'园区内企业数不能按园区点数推出'],
    ["geography.read-protection-zones-by-mapped-position-and-ecological-function","用范围图和功能材料辨认生态保护区的不同作用","图10.28及同页读图提示要求辨认生态安全屏障位置，并对照北方防沙带与长江重点生态区的功能差异。",'reserve','生态屏障',['旱地','河源林地','防风固沙','水源涵养'],1],
    ["geography.sichuan-park","用保护范围图核对四川境内的山地环境","大熊猫国家公园的范围可以叠加到地形图上观察。保护地范围不直接等于某种动物的分布数量。",'reserve','山地与保护区',['山岭','河谷林地','山地生境','流域保育'],3],
    ["geography.verify-irrigation-coverage-with-a-service-area-not-just-river-proximity","用都江堰灌区范围判读覆盖，不拿距河远近替代","图8-2-6的图例分别给出都江堰灌区和灌区水利枢纽，图8-2-4至8同时呈现地形与农业景观。",'canal','支渠'],
    ["geography.keep-broad-and-narrow-northeast-boundaries-with-their-data","把广义、狭义东北的范围说明留在统计值旁","页首区分广义与狭义东北并写明本章范围。图6-3展示三省及邻近地区，图6-4显示其全国方位。",'regionTotals','范围'],
    ["geography.campus-mapping-drainage-and-access-layout","用校园图比较绿化位置的排水和通行","校园改造可以先测绘边界、出入口、人行路线、易积水位置和排水方向，再把观察依据放在同一比例尺地图上。比较候选地时可以列出需要保留的通行宽度、土壤和补水条件。",'zoning','校园排水',3]
  ],{industrial,symbolBand,bins,mixed,countSurface,zoning,reserve,canal,regionTotals});

  const cyclone=q=>['沿一次示例路径回放移动过程。暖色块是多年多发范围。切换另一场路径，观察移动记录与多年范围的关系。此图只用于读图。',[R('经过',0,8,3,'时段'),C('事件',['甲','乙'],q),C('多年分布',['隐藏','显示'],1)],([t,k,b])=>{
    const P=i=>[321-i*35,142-10*i+(k?-40:6)*sin(22.5*i)],inZone=i=>((P(i)[0]-174)/90)**2+((P(i)[1]-108)/46)**2<=1;
    return [board(water)+path('M0 0H207L219 50L138 89L150 112L71 160L33 200H0Z',grass,forest,1)+
      (b?fade(.72,oval(174,108,90,46,amber,clay)):'' )+
      repeat(t,i=>arrow(...P(i),...P(i+1),deep,2.7))+repeat(t+1,i=>dot(...P(i),3,deep))+pin(...P(t))+
      tag(147,20,b?'色块 · 多年多发区':'箭头 · 本次轨迹',233)+north()+track(0,t,8),
      '事件'+label(k)+'第 '+t+' 时段。'+(b?(inZone(t)?'此点在多发区内。':'此点在多发区外。')+'已记录 '+(t+1)+' 点，其中 '+ids(t+1).filter(inZone).length+' 点在区内。':'只看到本次行进方向。')+'一次轨迹不能圈定多年范围。'];
  }];
  const overlay=(title,names,q)=>['将两条示例分界放进同一方格底图。在节点间拖动，检查本段首尾是否都对齐。点选隐藏任一条线，核对各自表示的指标。',[R('区段',1,8,q,'段'),C('叠图',['两线',...names]),C('底图',['方格','地形'])],([t,k,b])=>{
    const a=[2,1,2,2,3,2,1,1,2],v=[2,1,2,3,4,2,2,1,2],Y=j=>46+j*24,X=i=>28+38*i,agree=i=>a[i]===v[i]&&a[i-1]===v[i-1];
    return [board(b?grass:ice)+(b?ridge(65,127,.83)+ridge(133,149,.81)+ridge(261,97,.8):frame(28,46,304,96,8,4))+
      fade(.32,rect(X(t-1),43,38,104,gold,0))+repeat(8,j=>(k!==2?line(X(j),Y(a[j]),X(j+1),Y(a[j+1]),deep,4):'')+
        (k!==1?line(X(j),Y(v[j]),X(j+1),Y(v[j+1]),rose,2.8,'5 4'):''))+
      tag(95,20,names[0],157,deep,paper)+tag(265,20,names[1],157,rose,paper)+track(0,t-1,7,47,179,266),
      title+'，'+(b?'地形':'方格')+'底图第 '+t+' 段。'+(k?'当前只看'+names[k-1]+'，叠合后才能核对。':(agree(t)?'整段重合。':'本段不完全重合。')+'8 段中只有 '+ids(8).filter(i=>agree(i+1)).length+' 段重合。')];
  }];
  const divide=(title,items,q)=>['一个练习区沿南北方向划分为六带。切换比较指标，改变分区阈值，按达到阈值的带数判断两种分区是否一致。数字与阈值都是假设值。',[C('指标',items,q),R('阈值',2,8,5,'格'),R('从北向南',1,6,3,'带')],([k,v,t])=>{
    const sets=[[8,7,6,4,3,2],[3,8,6,7,2,4]],a=sets[k],n=a.filter(z=>z>=v).length;
    return [board(ice)+repeat(6,i=>tap(2,i+1,rect(26,11+30*i,134,28,a[i]>=v?mint:sand,2)+words(92,31+i*30,'第 '+(i+1)+' 带 · '+a[i],116)+(i===t-1?pin(147,24+i*30):'')))+
      north(316,25)+tag(249,72,items[k],134)+tag(253,117,'达标 '+n+' / 6',141)+track(1,v-2,6,194,176,135),
      title+'。'+items[k]+'阈值 '+v+' 格，第 '+t+' 带为 '+a[t-1]+' 格。更换指标后'+((sets[1-k][t-1]>=v)===(a[t-1]>=v)?'此带归类不变。':'此带归类改变。')+'不能混用两种区界。'];
  }];
  const lakeEdge=()=>['把两期岸线叠加到同一网格，逐列比较。示例假设每格面积相等，旧图蓝色为水域，新图斜纹是围垦，不设定真实湖泊面积。',[R('围垦规模',0,4,2,'列'),C('时期',['旧图','新图','叠图'],2),C('水面',['同水位','新图水位下降'])],([t,k,h])=>{
    let old=0,now=0,fill=0;
    const art=repeat(60,j=>{
      const x=j%10,y=Math.floor(j/10),u=23+x*31,v=15+y*23,prior=((x-4.5)/5)**2+((y-2.5)/3.1)**2<=1,
        taken=prior&&x<t&&y>1,newWet=prior&&!taken&&(!h||y!==0&&y!==5);
      old+=+prior;now+=+newWet;fill+=+taken;
      return rect(u,v,30,22,(k?newWet:prior)?water:k&&taken?sand:grass,1,k===2&&prior?blue:paper,1)+
        (k&&taken?repeat(3,i=>line(u+3+i*8,v+19,u+10+i*8,v+3,rock,2)):'');
    });
    return [board(ice)+art+words(174,178,k===2?'原 '+old+' · 现 '+now+' · 圩垸 '+fill:(k?'新图 '+now:'旧图 '+old)+' 格',304),
      '围垦设 '+t+' 列。'+(k===2?'水面变化 '+(now-old)+' 格，其中转作圩垸 '+fill+' 格。':k?'当前新图。':'当前旧图。')+(h?'水位也有变化，要控制季节和水位。':'同水位下仍需另查淤积与工程证据。')];
  }];
  const mapInset=(name,places,q)=>['拖动左侧位置图中的红框，右侧按倍数放大所选区域。点选编号查看地名索引。图中仅示意图幅与定位关系，未绘制真实区域轮廓。',[R('中心列',2,6,q,'列'),C('比例',['两倍','三倍']),C('定位',places)],([t,k,n])=>{
    const x0=103+n*17,y0=90+n*13;
    const scale=k?3:2,X=93+(t-4)*19,inside2=abs((x0-X)*scale)<=61&&abs((y0-95)*scale)<=55;
    return [split('位置图','放大 '+scale+' 倍')+rect(15,45,151,106,grass,2)+frame(15,45,152,104,8,5)+
      rect(X-72/scale,95-49/scale,144/scale,98/scale,'none',1,rose,2)+
      repeat(3,i=>tap(2,i,dot(103+17*i,90+i*13,7,n===i?rose:deep)+words(103+17*i,94+i*13,i+1,12,paper,10)))+
      rect(195,45,147,106,water,2)+frame(195,45,146,106,4,3)+
      repeat(3,i=>{const dx=(103+17*i-X)*scale,dy=(90+13*i-95)*scale;
        return abs(dx)<=61&&abs(dy)<=55?tap(2,i,dot(268+dx,95+dy,11,i===n?rose:deep)+words(268+dx,100+dy,i+1,15,paper,13)):''})+
      track(0,t-2,4,55,174,76)+tag(268,173,(n+1)+' · '+places[n],155),
      name+'，第 '+t+' 列放大 '+scale+' 倍。'+places[n]+(inside2?'的编号在详图内。':'在当前详图外或紧贴边缘，先移动红框。')+'位置图用来找范围，细节还要查详图。'];
  }];
  const itinerary=(theme,stops,q)=>['在假想路网选择两个考察点的先后和路线，限制一段通行，再改变允许的沿线总长。边上数字为示例长度单位，标记只示意地点角色，不能用于实际出行。',[C('路线',['只去甲','只去乙','甲后乙','乙后甲'],q),C('通行',['全通','甲入口封闭','中间段封闭','乙出口封闭']),R('上限',6,18,12,'格')],([k,h,v])=>{
    const P=[[32,103],[179,51],[179,151],[326,103]],edges=[[0,1,4],[1,3,5],[0,2,3],[2,3,6],[1,2,3]],chosen=[[0,1],[2,3],[0,4,3],[2,4,1]][k],blocked=[-1,0,4,3][h],
      length=sum(chosen.map(i=>edges[i][2])),can=!chosen.includes(blocked);
    return [board(grass)+path('M17 157Q84 105 157 126T339 157','none',water,17)+
      edges.map(([a,b,m],i)=>{const [x,y]=P[a],[u,w]=P[b],off=i===blocked;
        return line(x,y,u,w,off?rose:chosen.includes(i)?deep:slate,chosen.includes(i)?5:2,off?'6 4':'')+tag((x+u)/2,(y+w)/2,off?'断':m,33,off?peach:paper);
      }).join('')+
      pin(...P[0])+pin(...P[3])+words(33,79,'起',34)+words(326,79,'终',34)+
      tag(179,22,'甲 · '+stops[0],165)+tag(179,152,'乙 · '+stops[1],162)+
      (k>1?arrow(209,k===2?61:131,209,k===2?131:61,earth,2):'')+track(2,v-6,12,33,185,294),
      theme+'，'+['甲','乙','甲→乙','乙→甲'][k]+'，'+chosen.map(i=>edges[i][2]).join(' + ')+' = '+length+' 格。上限 '+v+'，'+(!can?'有不可走路段。':length>v?'超出上限。':'本线路满足条件。')+'当前'+['全部可通行','入口到甲中断','甲乙间中断','乙至出口中断'][h]+'。'];
  }];
  const capacityTour=(title,sites,q)=>['示例游客团要沿线经过两处景点。调人数和各处接待上限，检查是否需要分组。若保护区关闭，则不能进入该点。与实际开放或运力无关。',[R('总人数',1,24,q,'人'),R('甲处上限',4,16,10,'人'),C('乙处状态',['开放8人','开放12人','保护关闭'])],([n,a,k])=>{
    const b=[8,12,0][k],m=Math.min(a,b);
    return [head(title,grass)+line(62,107,291,107,slate,5,'6 4')+
      repeat(2,i=>tag(90+180*i,60,sites[i],153)+dot(90+i*180,107,29,i&&k===2?peach:ivory,deep,2)+words(90+180*i,113,i?b:a,43))+
      repeat(n,i=>dot(23+i*13.6,149,5,i<m?teal:clay))+track(0,n-1,23),
      '甲 '+a+'，乙 '+b+'，一批至多 '+m+' 人。'+n+' 人'+(m?'若后续时段均可接待，至少分 '+Math.ceil(n/m)+' 批。':'不能进入乙处，应改用远观或其他资料。')];
  }];
  register([
    ["geography.hazard-arrow","区分气象灾害图中的移动路线和多发范围","灾害图可用箭头说明主要移动路径，用色块或斜线表示多发区。读图时应逐项查对图例。",'cyclone',0],
    ["geography.hazard-symbol-layers","在气象灾害图上区分移动路径与多发区域","同一幅图上，箭头可表示移动路径，色块可表示多发范围。读图先查各符号代表什么，再区分多年分布和一次具体事件。",'cyclone',1],
    ["geography.mountain-divide-overlays","叠图检验山脉是否兼作两种自然界线","正文列出青藏高原边缘的地势阶梯界线和农牧区分界。",'overlay','山地与生产',['地势阶梯','农牧界线'],2],
    ["geography.overlay-line-agreement","核查气候区界与大区分界是否全程重合","选择同一范围的图，沿界线逐段核对。局部接近不能推出全线一致，一个大区内也可能有多种气候类型。",'overlay','气候与区域',['气候区','大区界线'],5],
    ["geography.natural-map-order","按底图、自然要素和分界组织制图","先确定统一范围的底图，再标地形与河湖等要素，最后根据综合材料添加分界和说明。",'overlay','制图顺序',['山地脊线','综合分界'],7],
    ["geography.ningxia-region-plan","按研究目的说明宁夏南北分区的依据","划分一个地区时要说清目的与指标。利用地形、气候等资料分区后，可再核对各区生产生活特点与自然条件的联系。",'divide','南北分区',['地形高度','降水量'],0],
    ["geography.two-regional-criteria","对照干湿区与经济区的划分依据","一地可以同时归入自然区域和经济区域。不同图的分区界线不完全一致，可能是因为采用的划分指标不同。",'divide','两种区域',['湿润程度','经济指标'],1],
    ["geography.xiang8-upper-reclaimed-shore","对照不同时期的洞庭湖岸线与圩垸","洞庭湖两幅地图与围垦、淤积材料用于追查湖区环境问题。",'lakeEdge','岸线'],
    ["geography.inset-extent","区分全国位置小图与海域详图的用途","全国位置小图用于说明局部在全国的位置，详图可展示较小范围内的名称和相对位置。先确定要回答的问题再选图。",'mapInset','近海定位',['湾口','海岛','沿岸城市'],4],
    ["geography.pep-seven-upper-bay-globe","根据空间范围选择海陆分布资料","章首页深圳月亮湾的照片是一处海岸景观，章首问题还涉及全球海陆的分布范围。",'mapInset','海陆与地方',['海湾','近岸','半岛'],5],
    ["geography.west-asia-locator-inset","配合位置小图和地形详图定位西亚海岸","图9.1配有西亚位置小图与分层设色区域图。",'mapInset','西亚海岸',['山地','海湾','港口'],6],
    ["geography.match-an-intercity-metro-link-within-a-regional-boundary-map","把跨市线路局部图与三角洲范围图配读","图10.15给出沪苏地铁互通的局部线路材料，图10.16独立标出长江三角洲的位置和范围。",'mapInset','三角洲线路换乘',['甲站','换乘站','乙站'],3],
    ["geography.pep-seven-upper-inset-index","借局部放大图和序号查找密集地名","横向附图有世界主图、欧洲局部小图和编号地名表。读图时要把编号带回对应的地名表中核实。",'mapInset','编号查询',['城市甲','城市乙','城市丙'],5],
    ["geography.global-bays","从世界湾区图转到同口径发展指标","世界地图能比较湾区位置，比较人口、面积或经济规模还要查边界、年份及单位一致的指标表。",'bayStats','湾区'],
    ["geography.local-variation-in-north","判断北方地区的概括能否直接用于某地","章首同时提示北方冬夏特点和区域内部差异。",'climatePair','区域与地方',['区域代表点','本地记录'],['冬景','夏景'],6],
    ["geography.check-a-fictional-campus-route-against-required-stops-before-comparing-distance","先按必经点和可用路段筛路线，再比较纸面路程","本页用出入方向和参考兴趣设计路线，并要求交代所选路线的原因。",'itinerary','校园路线',['体育场','图书馆'],2],
    ["geography.gded7-upper-course","用定向越野的检查点估计总路程","定向越野活动需要看图确定位置并选择行进路线。",'itinerary','定向检查点',['一号点','二号点'],3],
    ["geography.village-field-route","按村庄调查目标安排能连续到达的考察点","设计乡村考察路线时，先查村庄位置、道路和河流，再按地理问题选择能观察到相应现象的点位并核实能否通行。",'itinerary','乡村踏查',['河岸','田地'],0],
    ["geography.gded8-upper-tour","在家乡旅游手绘图上补足路线信息","文化旅游地图活动要求把景点、地点关系和游览路线结合。",'itinerary','家乡手绘图',['老街','公园'],1],
    ["geography.macao-tourism-map","从澳门历史景点设计有条件的游览路线","大三巴牌坊与郑家大屋可作为澳门历史文化游的观察点，路线安排要兼顾位置和开放时段。",'itinerary','澳门文化专题',['历史建筑','传统民居'],3],
    ["geography.yanan-cultural-route","沿延安旧址的实际位置与史事组织研学路线","红色文化资源的地理位置和历史内容各有依据。规划研学时，应核对地点、相关史事、开放条件与行程。",'itinerary','延安研学',['旧址','纪念馆'],2],
    ["geography.gded7-upper-tools","围绕地点和路线选择地理工具","单元首页从地球仪与地图引出地理实践。",'tripTools','工具'],
    ["geography.pep-seven-upper-map-switch","从景区定位切换到实时路线选择","图2.18至图2.20把广场导游图、车站查询图和手机导航放在一起。想想找设施与查实时变化用图有什么不同。",'tripTools','实时'],
    ["geography.southeast-asia-heritage-map-sites-and-visitor-pressure","用实地图和保护范围设计东南亚遗产参访","东南亚世界遗产包含文化和自然等类型。可以把文化景观、自然环境、游客路线和保护区分层标记。核查正式遗产清单、环境记录和开放信息，才能判断哪些地点适合进入，哪些可通过远观或数字资料了解。",'capacityTour','遗产保护与参访',['展示区','生态区'],15],
    ["geography.western-europe-cross-border-tourism-access-and-capacity","用跨国交通、景观分布和承载力规划欧洲西部旅游","欧洲西部相邻国家较多，部分旅游城镇通过铁路、公路或水运相连。景点集中和交通便利有利于组合行程，老城、海岸和山区对访问人数与季节的承受条件可能不同。",'capacityTour','西欧跨区旅游',['老城','山区点'],20]
  ],{cyclone,overlay,divide,lakeEdge,mapInset,bayStats,climatePair,itinerary,tripTools,capacityTour});

  const termsMap=()=>['在英文图例中定位水资源、铁路、公路。调节服务人口，切换水量和里程图层。图中给出一个虚拟地区的三项数值。',[C('图例',['water resources','railway','highway']),R('人口',1,8,4,'万人'),R('可用水',2,16,12,'万吨')],([k,n,w])=>[
    head(['水资源','铁路','公路'][k],grass)+oval(78,88,52,13+2*w,k?sky:water,k?sea:deep,2)+
      line(123,82,300,50,k===1?navy:slate,k===1?5:2)+line(123,82,300,50,paper,2,'4 5')+
      path('M83 140L210 96L326 141','none',k===2?clay:paper,k===2?7:4)+city(211,105)+
      tag(180,152,[w+' 万吨','铁路 20 千米','公路 35 千米'][k],206)+track(1,n-1,7),
    '人口 '+n+' 万，可用水 '+w+' 万吨。'+(k?k===1?'铁路里程不能衡量人均水量。':'公路里程说明交通条件。':'人均水量 '+fmt(w/n)+' 吨，还要分季节核对供需。')]];
  const resources=(name,roles,q)=>['选取示例调查对象，改变可用量与当期使用量，区分未用部分和超出本期供给的差额。每个对象单独计份，不同资源的份数不相加。',[C('对象',roles,q),R('当期可用',1,10,7,'份'),R('当期需求',1,10,q+5,'份')],([k,a,b])=>[
    head(name+' · '+roles[k],grass)+repeat(10,i=>{
      const x=45+i%5*68,y=i<5?66:129;
      return rect(x-27,y-24,54,48,i<a?paper:fog,5,i<b?i<a?teal:clay:slate,i<b?3:1)+
        (i<a?[fields(x,y,.75),ridge(x,y+13,.46),sun(x,y,.72)][k]:words(x,y+5,i<b?'缺':'—',36));
    })+track(1,a-1,9),
    roles[k]+'，当期可用 '+a+' 份、需求 '+b+' 份。'+(a>=b?'本期余 '+(a-b)+' 份。':'本期还缺 '+(b-a)+' 份。')+'实际登记时应写清区域和计量单位。']];
  const imageRegister=(title,places,what,source,q)=>['把地点记录与活动图分别滑到待查编号，再叠合两组图注。图中图像均为索引符号，核实依据是记录编号，不是图标外观。名称是示例课堂目录。',[R('地点记录',1,places.length,q,'号'),R('影像记录',1,places.length,1,'号'),C('查证',['隐藏图注','完整索引'],1)],([a,b,k])=>{
    const n=places.length;
    return [head(title)+repeat(n,i=>{
      const x=30+(i+.5)*300/n;
      return tap(0,i+1,tag(x,59,places[i],290/n,a===i+1?navy:paper,a===i+1?paper:ink))+line(x,76,x,117,slate,1,'3 4')+
        tap(1,i+1,tag(x,133,k?what[i]:'影像 '+(i+1),290/n,b===i+1?deep:paper,b===i+1?paper:ink));
    })+line(30+(a-.5)*300/n,75,30+(b-.5)*300/n,117,a===b?forest:rose,3)+
      tag(180,173,k?source[b-1]:'请补图注',226),
      '地点 '+a+' 与影像 '+b+'。'+(k?a===b?'编号一致，'+places[a-1]+'记录'+what[b-1]+'。':'编号未对齐，不能把两份说明拼在一起。':'图注未展开，先核实活动名称。')];
  }];
  const farmZone=(title,places,crops,needs,q)=>['沿示例地形剖面切换三个观察点。对着作物和产地记录选择关注的条件，再点“补图注”查证。图示体现条件联系，不给出唯一适生地。',[C('产地',places,q),C('食材',crops,(q+1)%3),C('标注',['环境','补图注'])],([a,b,k])=>{
    const P=[[61,108],[186,58],[296,97]];
    return [board(ice)+path('M0 94L85 117L151 53L207 56L263 104L321 92L360 122V200H0Z',grass,forest)+
      oval(48,107,49,11,water)+repeat(3,i=>tree(158+i*20,59,.58))+sun(312,35,.74)+
      repeat(3,i=>tap(0,i,pin(...P[i],a===i?rose:slate)+tag(60+120*i,142,k?places[i]:needs[i],111,a===i?navy:paper,a===i?paper:ink)))+
      choose(crops,b,1,181),
      places[a]+' · '+needs[a]+'。选中'+crops[b]+'，'+(k?a===b?'与本例产地记录一致。':'本例该点记录的是'+crops[a]+'。':'补图注后按本例产地核对。')];
  }];
  const evidenceTools=q=>['用三种工具观察同一个学习问题。转动位置标记，在地形剖面或按月统计中改变读数位置。不同图的横轴含义不同。',[C('工具',['地球仪','地形剖面','月份柱图'],q),R('位置',1,12,5,'格')],([k,t])=>{
    const h=[2,3,5,8,6,3,2,1,3,5,4,3],a=(t-1)*30,x=31+(t-1)*27;
    return [head(['经度格 · 赤道上','沿程格 · 高度等级','月份 · 降水等级'][k])+
      (k?repeat(12,i=>tap(1,i+1,rect(20+i*27,151-h[i]*13,22,h[i]*13,i===t-1?clay:k===1?leaf:water,k===1?0:2)))+
        (k===1?repeat(11,i=>line(31+i*27,151-h[i]*13,58+i*27,151-h[i+1]*13,earth,2)):'')+tag(x>180?74:283,59,h[t-1]+' 级',92):
        dot(181,98,59,water,deep,2)+repeat(5,i=>oval(181,98,10+i*10,59,'none',deep,1))+line(122,98,240,98,deep,2)+
        fade(cos(a)<0?.42:1,pin(181+59*sin(a),98))+tag(294,66,cos(a)<0?'背面':'正面',83))+
      track(1,t-1,11,31,180,297),
      k?'第 '+t+(k===1?' 个地点高度':' 月降水')+'为 '+h[t-1]+' 级。数值均为示例。':'沿赤道从正面中央转过 '+a+'°。地球仪适合看相对位置。'];
  }];
  const buildings=()=>['沿示例院落的参观方向移动，再切换门楼、柱身等观察部位。图中纹样为原创记号，不能作为实际古镇装饰的证据。',[R('参观次序',1,3,1,'站'),C('观察部位',['屋檐','立柱','门窗'])],([n,k])=>[
    head('参观顺序 · '+['门楼','茶厅','正厅'][n-1],ivory)+repeat(3,i=>{
      const x=63+i*117,s=i===n-1;
      return tap(0,i+1,place(x,132,rect(-41,-61,82,60,sand,1)+path('M-51 -58Q-22 -71 0 -93Q23 -71 51 -58Z',s&&k===0?rose:rock)+
        repeat(2,j=>rect(-38+68*j,-60,9,60,s&&k===1?rose:earth,1))+
        rect(-21,-44,42,44,s&&k===2?rose:rock,1)+repeat(3,j=>line(-17,-38+j*10,17,-38+j*10,ivory,1))+
        repeat(i+1,j=>dot((j-i/2)*21,-68,4,gold)))+words(x,152,['门楼','茶厅','正厅'][i],84));
    })+track(0,n-1,2,63,180,234),
    '记录第 '+n+' 站的'+['屋檐','立柱','门窗'][k]+'。比较另一站时保留部位名称与站号。']];
  const farmMix=q=>['把一处练习区分配为耕地、林地、草地和水面，核对对应生产类型。假定四类土地互不重叠，每格代表同样面积。',[R('耕地',0,8,5,'格'),R('林地',0,8,q,'格'),R('草地',0,8,4,'格'),C('显示',['地类','生产'],q%2)],([a,b,c,k])=>{
    const v=[a,b,c,24-a-b-c],n=['耕地','林地','草地','水域'],u=['种植','林业','畜牧','渔业'];
    return [board(ice)+repeat(24,i=>{
      const x=9+i%6*38,y=19+Math.floor(i/6)*40,j=i<a?0:i<a+b?1:i<a+b+c?2:3;
      return rect(x,y,36,38,[sand,mint,lime,water][j],2)+[fields(x+18,y+19,.55),tree(x+18,y+32,.59),line(x+9,y+22,x+27,y+15,forest,3),waves(x+18,y+17,.8)][j];
    })+repeat(4,i=>tag(295,39+i*40,(k?u:n)[i]+' '+v[i],102)),
      (k?u:n).map((x,i)=>x+' '+v[i]+' 格').join('，')+'。'+(k?'四类生产在本例中都属于广义农业。':'实际生产还要查地块的真实用途。')];
  }];
  register([
    ["geography.bilingual-index","用地理词汇表核对资源名称和交通术语","查地理中英文对照表时，要对照完整词组及其类别。相近词组中表示具体事物的部分尤其重要。",'termsMap','图例'],
    ["geography.gded8-upper-needs","把生活需要和自然资源逐项对应","单元首页从良田等资源引出生产生活所需的自然条件。",'resources','资源和生活',['耕地','矿产','太阳能'],0],
    ["geography.gded8-upper-register","按类型和范围建立自然资源登记卡","资源登记活动把空间范围、类型和数量列为不同信息。",'resources','自然资源登记',['土地','矿产','太阳能'],1],
    ["geography.gded8-upper-resource","以自然来源和用途辨认资源","自然资源举例包括土地、矿产、风能等不同类型。",'resources','自然供给',['可耕地','矿产','太阳能'],2],
    ["geography.pep-seven-upper-maritime-use","从用途辨认海洋为生活提供的不同条件","表3.1后面的图片和称谓把视线从海上通道移向海盐、海洋资源与沿海生活。",'marineUse','海洋条件',3],
    ["geography.classify-the-setting-and-evidence-of-a-historical-hazard-storyboard-without-blending-scenes","按四个场景标签整理读图讨论的材料出处","第60页为课堂讨论与情景剧资料整理，图示和创作提示区分室内、室外、行驶中的汽车等不同环境。练习只做图示标签及出处索引。",'imageRegister','材料出处',['楼内','广场','车内','冰场'],['示意图','照片','画面','场景'],['楼内示意图','室外照片','行车资料','活动图像'],2],
    ["geography.food-habitat-pair","按食材生长环境配对南方产地","图8.9给出莲藕、椰子和竹笋的生长环境及三个候选产地。",'farmZone','南方食材',['湖塘浅滩','丘陵林地','热带海岸'],['莲藕','竹笋','椰子'],['浅水','湿润坡地','热带'],1],
    ["geography.gded7-upper-festivals","把节庆名称与举行地区配对","特色节庆图例并列多个国家和地区的习俗。",'imageRegister','节日与场记',['巴西','云南','内蒙古'],['狂欢节','泼水节','那达慕'],['记录甲','记录乙','记录丙'],1],
    ["geography.gded8-upper-local","把地方食物和节庆归入不同文化主题","地域文化材料并列举出地方饮食、歌节等不同实例。",'imageRegister','地方文化目录',['集市','歌场','街巷'],['地方小吃','歌节','民居'],['饮食','节庆','建筑'],2],
    ["geography.sichuan-culture","用饮食和地方生活记录说明地域文化","介绍四川地域文化时，可以选饮食、语言或生活风俗等实例，说明观察地点和所反映的文化特点。",'imageRegister','四川社区记录',['茶馆','餐馆','街巷'],['茶饮','餐食','话音'],['生活习惯','地方饮食','语言材料'],3],
    ["geography.gded7-upper-nature","从自然地理问题选择对应的资料","单元首页列出海陆地形与天气气候等问题。",'evidenceTools',2],
    ["geography.match-a-geography-tool-to-the-question","按观察任务选地球仪、地形模型或统计图","地球仪能展示地球表面的相对位置，地形模型能直观呈现局部起伏。比较各月数值时，应查带月份和刻度的统计图。",'evidenceTools',0],
    ["geography.gded7-upper-town","按建筑部位记录周庄古镇的装饰","案例按沈厅和张厅不同空间安排建筑观察。",'buildings','装饰'],
    ["geography.gded8-upper-fields","根据生产活动区分主要用地类型","土地利用分布图用不同图例标出耕地、林地和草地等。",'farmMix',4],
    ["geography.landscape-match","将草地和森林景观同当地农业联系起来","记录地区农业发展特点时，将主要地形、土地利用和相应产业分列，便于比较条件与用途。",'farmMix',3],
    ["geography.xiang8-upper-scope-farming","用农林牧渔实例说明农业的范围","农业类型示意和讨论任务要求解释农业与种植业的关系。",'farmMix',5]
  ],{termsMap,resources,marineUse,imageRegister,farmZone,evidenceTools,buildings,farmMix});

  const aliasKeys=q=>['点击简称或拖动已查张数，把每张示例卡还原到全称。比较出现次数和不重复的省级行政区数。图中不含真实车辆信息。',[R('查到',1,6,4,'张'),C('识别',q?['四川','云南','陕西']:['广东','湖南','云南']),C('显示',['简称','全称'],q)],([t,k,h])=>{
    const names=q?['四川','云南','陕西']:['广东','湖南','云南'],codes=q?['蜀','滇','陕','秦','云','川']:['湘','粤','云','湘','云','粤'],a=q?[0,1,2,2,1,0]:[1,0,2,1,2,0],n=a.slice(0,t).filter(x=>x===k).length;
    return [head(q?'同省可能有不同简称':'登记与观察地点分开')+repeat(6,i=>{
      const x=65+i%3*115,y=72+Math.floor(i/3)*55;
      return tap(1,a[i],fade(i<t?1:.3,rect(x-50,y-20,100,40,a[i]===k?deep:paper,5,slate)+words(x,y+5,h?names[a[i]]:codes[i],89,a[i]===k?paper:ink,17)));
    })+track(0,t-1,5),
      (h?'按全称合并。':'先核对简称。')+'前 '+t+' 张，'+names[k]+'对应 '+n+' 张，不重复的地区共 '+new Set(a.slice(0,t)).size+' 个。'+(q?'同省两个简称只计一个地区。':'登记线索不说明车辆现在的位置。')];
  }];
  const levelsMap=q=>['展开示例层级树，从上级到下级追踪。切换不同时代的资料时，不能把旧称当作今天的相邻层级。横向并列表示同级，不表示空间邻接。',[R('展开至',1,3,3,'层'),C('核查',['左支','右支']),C('材料',['现行实例','历史示意'],q)],([n,k,h])=>{
    const v=h?['郡','所辖县','甲县','乙县']:['海南省','三沙市','西沙区','南沙区'];
    return [board(ice)+tag(180,23,v[0],145,navy,paper)+fade(n>=2?1:.2,line(180,38,180,78,deep,3)+tag(180,77,h?'按县展开':v[1],129))+
      repeat(2,i=>fade(n===3?1:.25,line(180,93,92+176*i,131,deep,3)+blockLabel(1,i,k,92+i*176,136,v[i+2],135)))+
      track(0,n-1,2,90,178,180),
      (h?'历史示意中第二行提示展开，甲乙两县均属上方郡。':'现行示例，从省到市再到市辖区。')+'已展开 '+n+' 行，选中'+v[k+2]+'。'+(n<3?'待展开。':'两个分支同级。')];
  }];
  const sugar=()=>['用教学示例比较较耐凉和需热量较多的两类糖料作物。热量等级与水分均作抽象指标，未给出农艺阈值。平坦不能代替水热资料。',[R('热量等级',1,8,3,'级'),R('水分等级',1,8,5,'级'),C('剖面',['平地','坡地'])],([a,b,h])=>{
    const ok1=a>=2&&a<=5&&b>=3,ok2=a>=6&&b>=5;
    return [board(ice)+sun(54,44,.55+a/13)+cloud(286,35,1.12,slate)+repeat(b,i=>line(265+i*6,55,261+i*6,67,deep,1.7))+
      path('M0 '+(h?84:108)+'L360 '+(h?132:108)+'V200H0Z',grass,forest,2)+
      repeat(2,i=>tag(91+i*178,86,i?'甘蔗 · 偏暖':'甜菜 · 耐凉',142,(i?ok2:ok1)?mint:paper)+words(90+i*179,145,(i?ok2:ok1)?'满足示例条件':'有约束',136))+
      track(0,a-1,7),
      '热量 '+a+'、水分 '+b+' 级。'+(h?'坡地':'平地')+'条件下，'+(ok1?'甜菜':ok2?'甘蔗':'两者均不')+'满足示例水热要求。实际种植还需当地条件。'];
  }];
  const reliefIndex=q=>['沿三个典型地形剖面移动，切换区域名称和地形类别。高程只为突出相对形态，不代表实测数据。图中各地相互独立，不表示连续相邻。',[C('资料组',['我国地形','南美洲地形'],q),R('地点',1,3,2,'处'),C('提示',['类别','地名'])],([k,t,h])=>{
    const names=k?['亚马孙平原','巴西高原','安第斯山脉']:['东北平原','内蒙古高原','四川盆地'],types=['平原','高原',k?'山地':'盆地'],vals=[[3,3,4,3,3,2,3],[9,9,10,9,9,8,8],k?[6,11,4,10,8,12,3]:[9,5,3,3,3,5,10]];
    return [head(k?'南美洲地形索引':'我国地形索引')+repeat(3,i=>{
      const x=12+i*114;
      return tap(1,i+1,path('M'+x+' 134'+vals[i].map((v,j)=>'L'+(x+j*18)+' '+(134-7*v)).join('')+'V134Z',t===i+1?leaf:sand,rock,1.5)+words(x+54,155,h?names[i]:types[i],107));
    })+track(1,t-1,2,66,181,228),
      names[t-1]+'，'+types[t-1]+'。'+(h?'地名与大洲同时核对。':['海拔较低，起伏小。','海拔较高，内部较平缓。',k?'起伏大，山地明显。':'四周高，中间低。'][t-1])];
  }];
  const quakeIndex=()=>['把一份示例地震目录连到示意位置图。移动时间窗，再选择只显示某个震级。每个事件编号只算一次，同级的不同点不能合并。',[R('截至',1,5,4,'日'),C('筛选',['全部','4.5级','5.0级']),C('注记',['日期','编号'])],([n,k,h])=>{
    const v=[[1,1],[2,2],[2,1],[3,1],[5,2]],show=i=>v[i][0]<=n&&(!k||k===v[i][1]);
    return [board(water)+path('M0 0H148L105 93L206 201H0Z',grass,forest)+north()+repeat(5,i=>{
      const x=52+i*61,y=i%2?107:42;
      return fade(show(i)?1:.24,dot(x,y,v[i][1]*8+5,'none',clay,2)+pin(x,y)+tag(x,y+34,h?'E'+(i+1):v[i][0]+' 日',54));
    })+track(0,n-1,4),
    '至第 '+n+' 日，'+['全部','4.5级','5.0级'][k]+'共 '+ids(5).filter(show).length+' 条。'+(h?'按编号可区分同日事件。':'事件日期与照片发表日期分开登记。')];
  }];
  const weatherPanels=q=>['从同一观测表取连续四段记录，切换所读指标。每类使用单独刻度，降温、风雨与积水分开登记。图内练习不设灾害警戒标准。',[C('资料',['气温','降水','风速','积水'],q),R('时序',1,4,3,'段'),C('查看',['当前','与首段比较'])],([k,t,h])=>{
    const ns=['气温','降水','风速','积水'],units=['℃','mm','m/s','cm'],vals=[[18,14,7,6],[1,7,18,5],[2,5,13,10],[0,0,5,8]],v=vals[k];
    return [head(ns[k]+' · '+units[k])+frame(40,49,280,90,4,3)+repeat(4,i=>tap(1,i+1,rect(54+i*70,139-v[i]*4.5,42,4.5*v[i],i+1===t?clay:teal,1)+words(75+i*70,156,v[i],48)))+
      (h?line(36,139-4.5*v[0],320,139-4.5*v[0],rose,2,'3 4'):'')+track(1,t-1,3,75,180,210),
      '第 '+t+' 段'+ns[k]+'为 '+v[t-1]+units[k]+'。'+(h?'与首段差 '+(v[t-1]-v[0])+units[k]+'。':'先读横轴时段，再查单位。')+(k===3?'积水是地表状况。':'天气变化和地面后果要分开记录。')];
  }];
  const lengthsIndex=()=>['河长和流经地区放在同一行。拖动横轴刻度，检查条形的纸面长度是否会改变。实际示例数值保持不变。',[R('每格千米数',100,300,150,'千米',50),C('查找',['甲河','乙河','丙河']),C('旁注',['千米','流经国数'])],([a,k,h])=>{
    const km=[360,570,480],places=[3,2,4];
    return [head('一格 '+a+' 千米')+frame(77,41,210,111,6,3)+repeat(3,i=>tap(1,i,words(43,64+i*37,label(i)+'河',58)+rect(77,50+37*i,km[i]*35/a,20,i===k?clay:teal,2)+words(318,66+i*37,h?places[i]+' 国':km[i],65)))+
      track(0,a-100,200),
      label(k)+'河，'+(h?'流经 '+places[k]+' 国。':'长 '+km[k]+' 千米。')+'条长 '+fmt(km[k]/a)+' 格，每格 '+a+' 千米。'];
  }];
  const archaeology=()=>['在简化遗迹档案里移动巡展地点。查看原址与展出地是否同步变化。图示甲乙丙为抽象地区，不绘实际文物路线。',[C('档案',['秦代材料','唐代材料']),R('巡展地',1,3,2,'处'),C('图层',['展示','原址与展地'],1)],([k,t,h])=>{
    const P=i=>[[62,118],[181,74],[299,121]][i];
    return [head(k?'唐代材料 · 原址乙':'秦代材料 · 原址甲',grass)+repeat(3,i=>city(...P(i))+words(P(i)[0],P(i)[1]+26,'地区'+label(i),95))+
      (h?line(...P(k),...P(t-1),deep,3,'6 3')+pin(...P(k),teal):'')+pin(...P(t-1))+track(1,t-1,2,62,179,237),
      (k?'唐代':'秦代')+'材料目前在'+label(t-1)+'地展出。'+(h?'原址记录为'+label(k)+'地，按原档定位。':'巡展位置不能直接代替出土记录。')];
  }];
  const tradeView=q=>['同一批货物，从甲地或乙地看分别是发出和接收。交换观察方与时期，点击货物图例。条带仅表示方向，不表示金额。',[C('观察方',['甲','乙'],q),C('时期',['前期','后期']),C('追踪',['原料','成品'],q)],([s,t,k])=>{
    const goods=t?['布料','成衣']:['棉花','纱线'],out=s===k;
    return [head(['甲','乙'][s]+'地 · '+(t?'后期':'前期'),water)+oval(51,102,44,56,grass,forest)+oval(310,102,44,56,grass,forest)+
      repeat(2,i=>tap(0,i,tag(51+i*259,101,label(i)+'地',74,s===i?navy:paper,s===i?paper:ink)))+
      repeat(2,i=>tap(2,i,arrow(i?263:97,72+i*58,i?97:263,72+i*58,k===i?rose:slate,k===i?4:2)+tag(180,72+i*58,goods[i],92,k===i?sand:paper)))+
      words(180,183,out?'向外发出':'从外接收',205),
      (t?'后期':'前期')+'的'+goods[k]+'由'+label(k)+'到'+label(1-k)+'。对'+label(s)+'是'+(q?(out?'发出':'接收'):(out?'出口':'进口'))+'，再查金额需同币种的交易记录。'];
  }];
  const manufacturing=()=>['本例有 18 个集群，按主业只算一次。改变两类数量，计算剩余类别及其比例。每个点代表整个集群，不代表单个企业。',[R('装备类',0,9,6,'个'),R('信息类',0,9,5,'个'),C('显示',['数量','比例'])],([a,b,k])=>{
    const v=[a,b,18-a-b];
    return [head('合计 18 个 · 互不重复')+repeat(18,i=>dot(28+i%9*38,62+38*Math.floor(i/9),13,i<a?deep:i<a+b?teal:amber))+
      repeat(3,i=>tag(61+i*119,142,['装备','信息','其余'][i]+(k?fmt(v[i]/18*100,1)+'%':v[i]+' 个'),113))+track(0,a,9),
      '18 − '+a+' − '+b+' = '+v[2]+' 个。'+(k?'剩余占 '+fmt(v[2]/18*100,1)+'%。':'集群数量不能替代企业数或产量。')];
  }];
  register([
    ["geography.gded8-upper-plate","从车牌的首字识别省级登记线索","车牌示例显示省级行政区简称也用于日常地理编码。",'aliasKeys',0],
    ["geography.province-mnemonic-check","用政区全称表核对记忆口诀中的重复和遗漏","口诀方便记忆，但同一省级行政区有时有两个简称。核对时先还原全称，再按不重复的区域逐个打钩。",'aliasKeys',1],
    ["geography.gded8-upper-sansha","用隶属关系串起省、市和区的层级","三沙市案例把海南省、三沙市和所辖区放在同一空间层次图中。",'levelsMap',0],
    ["geography.xiang8-upper-then-and-now-administration","用时代和层级区分历史区划与现行区划","导入材料回顾郡县和行省的沿革，随后介绍我国现行行政区划的基本层级。",'levelsMap',1],
    ["geography.keep-crop-use-and-suitable-growing-areas-as-separate-columns","分列油料、糖料和水果的用途及种植地区","油菜、甘蔗和香蕉三张配图分别标注用途类别或果品类别，并列出种植地例子。",'imageRegister','经济作物',['油菜','甘蔗','香蕉'],['油料','糖料','水果'],['榨油','制糖','果品'],2],
    ["geography.xiang8-upper-sugar-source","用热量条件判断糖料作物选择","制糖厂案例和经济作物图要求比较糖料作物的适宜产地。",'sugar','糖料'],
    ["geography.keep-distinct-kinds-of-cultural-records-separate-when-reading-a-curated-inventory","把文化材料的载体与各自计数单位对应起来","第74页“地球之音”唱片将照片图表、各语种问候、音乐和自然音响分别介绍。这些分类数量的单位不同。",'exchange','文化材料统计',['影像','语种'],['张','种'],1],
    ["geography.landform-name-category","按地形区名称和地形特征整理我国主要地形区","地形图上既有具体地名，也有地形类别。先按平原、高原、盆地等归类，再用地形特征复核，避免只取地名中相同的方位字。",'reliefIndex',0],
    ["geography.pep-seven-upper-land-table","核对地形区名称、类别和所在大陆","表3.2按地形类型、名称与大致位置列出世界主要地形区。先检查所属类别，再沿地图查位置。",'reliefIndex',1],
    ["geography.record-earthquake-time-location-and-magnitude-as-separate-evidence-fields","分栏保留地震档案的时间、位置和震级","实践页先给有明确时间、海域和震级的案例，再引入地震点表。",'quakeIndex','目录'],
    ["geography.warning-matrix","用行列标题找出气象图表要表达的两类信息","同一张气象资料表可以按行排列现象，按列排列等级。读取交叉单元格要同时保留行标题和列标题。",'weatherPanels',1],
    ["geography.weather-evidence","按气温风雨和积水记录辨认灾害材料","寒潮、台风和洪涝的记录各有侧重。整理资料时应将天气变化与地面积水等后果分开。",'weatherPanels',3],
    ["geography.regional-opera-comparison","比较地方戏曲时区分流行地域与舞台表现","地方戏曲既有流行地域，也有唱腔、乐器等艺术特征。比较南北地区的剧种，需要给听到的线索配上准确的剧种和地域资料。",'imageRegister','地方戏曲档案',['演出地','流行区','舞台记录'],['巡演','分布','表现'],['剧场记录','地方资料','舞台观察'],1],
    ["geography.river-bar-and-label","把河长条形和流经国家栏对回同一行","条形长度对应河长，旁边的文字可能列出主要流经国家。先看单位和同一行的河名，再选择能回答问题的栏目。",'lengthsIndex','河长'],
    ["geography.shaanxi-relic-caption","为陕西历史遗迹配上可核实的朝代与地点","陕西有不同时期的遗址和文物。写说明时，要把遗迹所在地点、相关朝代与如今展示的地点分别核对。",'archaeology','原址'],
    ["geography.trade-table","在不同时期的进出口表中比较商品构成","对读进出口表时，要按时期对齐行、按贸易方向对齐列。商品名称的变化可以反映结构变化，金额仍要另查。",'tradeView',0],
    ["geography.two-way-trade","区分海峡两岸原料流向与产品销售流向","阅读两岸经贸表时先认清统计主体，再用箭头表示每类货物从哪里发出、到哪里接收。",'tradeView',1],
    ["geography.xiang8-upper-manufacturing-clusters","按产业领域统计先进制造业集群","国家先进制造业集群阅读材料分领域介绍了集群分布。",'manufacturing','集群'],
    ["geography.xiang8-upper-navigation-product","把高新技术产品与生活需求配对","北斗卫星导航等科技成果图片展示了高新技术产业的应用领域。",'relation','导航应用',['研制方','服务方','使用者'],['设备研制','定位服务','出行使用'],2]
  ],{aliasKeys,levelsMap,imageRegister,sugar,exchange,reliefIndex,quakeIndex,weatherPanels,lengthsIndex,archaeology,tradeView,manufacturing,relation});

  const botanyGuide=()=>['选择校园树木编号，记录观察到的外形与位置。图鉴给出的是一类树木的常见范围，只有加上对应现场测量才写这棵树的示例高度。',[C('株号',['甲','乙','丙']),R('现场高度',4,16,9,'米'),C('说明',['图鉴','实测'],1)],([k,h,t])=>{
    const hts=[6,8,7];hts[k]=t?h:8;
    return [board(ice)+rect(0,135,360,65,grass,0)+rect(0,148,360,9,ivory,0)+
      repeat(3,i=>{const x=66+i*109;return tap(0,i,tree(x,135,hts[i]*.15)+tag(x,29,label(i)+'株',74,i===k?navy:paper,i===k?paper:ink))})+
      line(21,135,21,135-h*6.3,clay,2)+repeat(h+1,i=>line(17,135-i*6.3,i%5?22:29,135-i*6.3,clay,1))+
      track(1,h-4,12,30,179,300),
      label(k)+'株在小路'+['左端','中段','右端'][k]+'。预置测量 '+h+' 米。'+(t?'导赏牌可注明这次的实测值。':'图鉴常见高度不能直接当作株高，树形只为示意。')];
  }];
  const harvestDate=()=>['在同一村落的三年示例资料中，时间统一为秋季调查第几日。改变第三年照片日期，再核对时间指的是首次晒秋还是普通拍照日。',[R('第三年日期',1,12,6,'日'),C('取景地',['同村','邻村']),C('日期含义',['首次晒秋','一般照片'])],([v,k,h])=>{
    const t=[8,5,v];
    return [head('晒秋记录 · '+(k?'第三年异地':'地点一致'))+frame(86,47,242,109,11,3)+repeat(3,i=>{
      const x=86+22*(t[i]-1),y=64+i*36;
      return words(43,y+6,'年 '+(i+1),59)+oval(x,y,16,11,h?sand:amber,earth,2)+repeat(5,j=>dot(x-9+5*j,y+3*sin(j*87),2,clay));
    })+track(0,v-1,11,86,181,242),
      '第 '+t.join('、')+' 日。'+(h?'一般照片只能证明当天有活动，无法推知开始日期。':k?'第三年来自另一村落，暂不直接比较。':'按同地首次记录，第三年比首年'+(v===8?'在同一日。':(v<8?'早':'晚')+abs(v-8)+' 天。'))];
  }];
  const irrigationLayers=()=>['选中示例古渠工程位置，再切换地形、干湿和水流终点三层。异地资料以虚线连接，核对同一地点后才能合并。图中地理名称仅代指示意区域。',[C('工程',['甲渠','乙渠','丙渠']),C('查图',['地势','干湿','流域']),R('资料位置',1,3,2,'点')],([n,k,t])=>{
    const v=[['高原','盆地','平原'],['半干旱','干旱','湿润'],['海洋','内陆湖','海洋']],x=62+118*n,u=62+118*(t-1);
    return [board(ice)+repeat(3,i=>{
      const X=62+118*i;
      return tap(0,i,rect(X-51,9,102,79,[lime,sand,grass][i],6)+
        (k===0?[ridge(X,68,.82),ridge(X-25,67,.43)+ridge(X+21,67,.43),fields(X,50,.99)][i]:k===1?repeat([2,1,5][i],j=>cloud(X-20+j*10,40+13*sin(j*40),.48,slate)):
          line(X-29,35,X+17,65,blue,3)+(i===1?oval(X+14,67,21,9,water):waves(X+12,70)))+
        tag(X,96,label(i)+'渠',83,i===n?navy:paper,i===n?paper:ink));
    })+line(x,112,u,140,n===t-1?teal:rose,2,n===t-1?'':'4 4')+tag(u,142,v[k][t-1],108)+track(2,t-1,2,62,180,236),
      label(n)+'渠，查'+label(t-1)+'的'+['地势','干湿程度','水流终点'][k]+'为'+v[k][t-1]+'。'+(n===t-1?'地点一致，可写入同一行。':'两处不同，先对准位置。')];
  }];
  const ancientChange=q=>['固定原城中心，比较新旧河道的东西方向。把新图翻成南在上，观察覆盖时是否误判。恢复相同方向，再判断相对位置。横轴单位为示例格，不能据此断言古城兴废原因。',[R('新河道东移',-3,4,q,'格'),C('显示',['旧图','新图','叠合'],2),C('新图朝向',['上北','上南'])],([t,k,h])=>{
    const x=151+25*t,u=h?360-x:x;
    return [board('#f4edda')+frame(30,22,300,130,12,5)+ridge(74,78,.77)+city(180,115)+
      (k!==1?line(151,20,151,152,deep,6,'5 6'):'')+(k?line(u,20,u,152,teal,5):'')+
      pin(180,114)+tag(58,140,['旧河道','新河道','两期'][k],94)+tag(292,32,h?'新图上南':'新图上北',112)+track(0,t+3,7,77,182,206),
      '预设相对原河道'+(t<0?'向西 '+abs(t):'向东 '+t)+' 格。'+(h?'新旧图上下相反，需旋转对齐。':k<2?'叠合两期后再比较。':'实线和虚线可对应，仍要查年代和环境记录。')];
  }];
  const settlementChange=()=>['同一站名保持不变。拖动分隔线对照前后两幅示意图，再叠加曾经的交通或用地档案。站名不能单独证明这里仍是村庄。',[R('新图覆盖',0,8,4,'列'),C('档案',['仅地名','土地调查','渡船日志'])],([t,k])=>[
    board(grass)+rect(0,56,360,17,water,0)+line(0,123,360,123,slate,8)+
      repeat(8,i=>{
        const x=i*42+34;
        return i<t?city(x,117,.96):fields(x,95,.71);
      })+line(13+t*42,23,13+t*42,151,rose,3)+tag(101,24,'渡口村站 · 同一地点',181)+
      tag(261,148,['仅地名','新旧用地记录','当年渡运记录'][k],164)+track(0,t,8,20,182,320),
      '新图显示 '+t+' 列。'+['保留旧名可提供线索，仍需查档。','同地旧图为农田，新图为楼房。','若日志有同地航次，才可说明当时有渡运。'][k]]];
  const trackedPlants=()=>['比较两处同一季节的样本。改变样本身份和环境档位，观察叶色变化。颜色只是示例记录，不能用来鉴定物种或单独确认因果。',[C('样本关系',['同批编号','异批同种','不同种']),R('乙处温度档',1,6,5,'档'),C('叶色',['一致','不同'],1)],([k,n,v])=>[
    split('甲地 · A01','乙地 · '+['A01','A02','B01'][k])+repeat(2,i=>{
      const x=91+178*i;
      return place(x,126,path('M0 0Q-56 -42 0 -80Q54 -42 0 0Z',i&&v?amber:leaf,forest,1.6)+line(0,10,0,-70,forest)+
        repeat(3,j=>line(0,-7-j*16,18,-20-j*16,forest,1)+line(0,-7-j*16,-18,-20-j*16,forest,1)))+
        words(x,164,'温度 '+(i?n:3)+' 档',149);
    })+words(180,186,['编号一致','不同编号','种类不同'][k],153),
    '甲温度 3 档，乙 '+n+' 档。叶色'+(v?'不同':'相同')+'。'+(k?'这不是同一批连续记录，不能解释为同批迁地表现。':'有同批标记，仍需控制水分等其他条件。')]];
  const waterfall=()=>['调节水流量和落差，比较理论水能。示意中每立方米水取 1000 千克，重力加速度取 10 米每二次方秒，忽略损耗。用低水期再检验一次。',[R('落差',1,12,8,'米'),R('常水流量',1,8,4,'立方米/秒'),C('时段',['常水期','流量减半'])],([h,n,k])=>{
    const Q=k?n/2:n,y=144-8*h;
    return [board(ice)+path('M0 '+y+'H176V144H360V200H0Z',rock,earth,2)+
      path('M0 '+(y-3)+'H176Q193 '+(y-4)+' 198 144H360','none',water,3+Q*2)+
      waves(263,143)+arrows(117,y,117,144,ivory)+tag(277,57,'落差 '+h+' 米',124)+tag(275,96,'理论 '+10*Q*h+' kW',140)+track(0,h-1,11),
      '本期每秒 '+Q+' 立方米，理论功率 '+10*Q*h+' 千瓦。相同落差下流量减半，功率也减半。图像无法给出全年水量。'];
  }];
  const livestock=()=>['两个模拟牧场分别采用放牧和舍饲。比较草料来源、投入量与同一时段的产奶量。调节其中一项，比较不同口径能否直接相减。',[C('调查栏',['饲养方式','草料来源','奶量记录']),R('乙牧场奶量',1,10,6,'吨'),R('乙牧场饲料',4,16,12,'吨')],([k,v,n])=>[
    split('甲牧场','乙牧场')+repeat(2,i=>{
      const x=92+i*178;
      return rect(x-77,80,154,59,grass,4)+(i?house(x,109,1.4):fields(x,103,1.3))+
        tag(x,60,[[ '放牧','舍饲'],['草场','购入饲料'],['产奶 5 吨','产奶 '+v+' 吨']][k][i],138)+
        words(x,156,'饲料 '+(i?n:10)+' 吨',138)+rect(x-58,167,(i?v:5)*11,12,deep,3);
    }),'示例乙牧场投入饲料 '+n+' 吨，产奶 '+v+' 吨。'+(k===2?'两地同期奶量相差 '+abs(v-5)+' 吨。':k?'草料来源是条件记录。':'饲养方式不等于饲料用量。')]];
  register([
    ["geography.gded7-upper-walk","按导赏目的组织植物名牌资料","植物导赏材料要求把名称、外形和相关资料组织成介绍词。",'botanyGuide','树牌'],
    ["geography.gded8-upper-autumn","给晒秋照片补齐时间和空间证据","呈坎村晒秋资料把活动照片同日期及具体地点联系起来。",'harvestDate','晒秋'],
    ["geography.irrigation-site-context","把灌溉遗产地点与地势干湿和流域资料对应起来","整理灌溉工程资料时，每行只写同一项工程。先确定地点，再分别读取地势阶梯、干湿地区和水系归属，最后联系工程功能。",'irrigationLayers','工程'],
    ["geography.keep-fruit-growing-suitability-separate-from-observed-orchard-distribution","把猕猴桃生长条件、野生资源记录与果园位置分列","第82页猕猴桃产业活动先写生长环境和秦巴山区野生资源，再说明种植园与产业分布。",'qualityArea','猕猴桃调查',['种植园','交易市场','资源样地'],['田间调查','供需记录','野生群落'],2],
    ["geography.loess-diet","从地方饮食追溯黄土高原的农作物","地域饮食与当地出产有关。由食物联系原料时，可从配料记录查起，再对照作物种植资料。",'processing','小米粥溯源',['谷子','小米','配料','粥品'],['种植','加工','制作','餐桌'],4],
    ["geography.loulan-site-evidence","把楼兰遗址的可见线索与环境变化解释分开","楼兰遗址位置图可以帮助定位，现场照片能表现遗存现状。解释古城环境变化还需比较不同时期的河道和聚落资料。",'ancientChange',3],
    ["geography.old-map-regional-names","用古地图的山川和地名寻找区域线索","读古代区域示意图，宜先找山川名称和彼此的位置，再参考当时的文字说明。古今同名区域未必有相同边界。",'ancientChange',-2],
    ["geography.pep-seven-upper-village-name","从旧地名追查聚落变化","公交站牌上保留着带“村”字的地名，本页还展示同一地点先后的景观。名称与现状需要分别核实。",'settlementChange','旧名'],
    ["geography.pep-seven-upper-observation-check","给观察到的地理现象设计核实办法","本页把观察、用图和联系实际列为学习方法。试把校园里看到的一个现象变成可再次核对的问题。",'station','校园复测','积水深度',2,'注意比较相似雨量'],
    ["geography.separate-a-climate-boundary-from-a-claim-that-a-plant-changed-its-species","把植物分布记录同物种改变的说法分开","地图能提出气候背景，植物记录回答对象是谁、在哪儿出现。不同地区分别出现相似植物，可以支持分布不同。要判断同一种植物迁地后是否改变了表现，应追踪同一批有身份记录的植株。",'trackedPlants','迁地'],
    ["geography.waterfall-inquiry","从瀑布景观看资源利用还缺哪些资料","水流和落差可以从照片观察。判断水能利用条件时，还需要各时段水量等信息。",'waterfall','水能'],
    ["geography.yangtze-resource-constraints","分栏记录长江上游资源优势和发展制约","资源种类和交通条件反映区域发展的不同方面，丰富的资源要发挥作用还需运输和技术支持。",'compareIndex','上游发展',['水能资源','开发能力','运输条件'],2,'资源丰度不单独决定产出'],
    ["geography.xiang8-upper-livestock-survey","设计比较不同畜牧业的调查表","活动要求对照畜产品、饲养方式和饲料来源概括地区差异。",'livestock','牧场'],
    ["geography.xiang8-upper-stamp-cultural-evidence","从纪念邮票图像和题注辨认文化主题","导入以民族团结纪念邮票为材料，要求观察服饰和活动图案并结合题注判断主题。",'imageRegister','纪念邮票',['画面甲','画面乙','整套'],['服饰','舞蹈','题注'],['图案','活动','共同主题'],2]
  ],{botanyGuide,harvestDate,irrigationLayers,qualityArea,processing,ancientChange,settlementChange,station,trackedPlants,waterfall,compareIndex,livestock,imageRegister});

  // Local timing relative to a solar term. These are independent illustrative
  // observations, not predictions of local sowing, ripening, or bloom.
  const blossom=q=>['以清明为第 0 日，在两处示例站同时取样。调节乙站始花日期，选择比较始花或盛花。为显示比较方法，设两站从始花到盛花都过 4 天，未模拟真实花期。',[R('相对清明',-8,12,q,'天'),R('乙站始花',-5,6,2,'日'),C('阶段',['两站始花','两站盛花','甲始花对乙盛花'])],([t,b,k])=>{
    const target=[-3+(k===1?4:0),b+(k?4:0)],X=v=>39+14*v+112;
    return [board(ice)+tag(175,20,'清明前后 · 同品种同一年',268,navy,paper)+
      repeat(2,i=>{
        const y=68+i*54,v=i?b:-3,state=t<v?0:t<v+4?1:2;
        return words(21,y+5,i?'乙':'甲',22)+line(X(-8),y,X(12),y,slate,2)+line(X(v),y,X(v+4),y,teal,7)+
          dot(X(target[i]),y,9,paper,clay,3)+place(332,y,line(0,16,0,-3,forest,2)+
          (state?repeat(state===2?7:3,j=>dot(8*cos(j*360/(state===2?7:3)),8*sin(j*360/(state===2?7:3)),6,gold,ochre,.6))+dot(0,0,5,clay):oval(0,-5,6,10,leaf)));
      })+line(X(0),40,X(0),150,slate,1.5,'5 4')+line(X(t),40,X(t),155,rose,2.5)+track(0,t+8,20,39,181,280),
      '清明相对日 '+t+'，乙始花 '+b+' 日。'+(k===2?'两站比较阶段不同，应先对齐。':'按'+(k?'盛花':'始花')+'记录，乙比甲'+(b===-3?'同期。':(b>-3?'晚':'早')+abs(b+3)+' 天。'))+'还需查当地温度等记录。'];
  }];
  const winterDiary=()=>['把冬至设为第 0 日。拖动观察日期，对照两地各自挂牌树当时保留的叶片和当日温度。均为假想观察值，不能由节气日期直接推出。',[R('相对冬至',-3,3,0,'天'),C('记录',['叶片','气温']),C('乙站日期',['同日','晚一天'])],([t,k,h])=>{
    const leaves=[8-Math.floor((t+3)/3),5-(t+3+h)>0?5-(t+3+h):0],temp=[13-t,4-t-h];
    return [split('甲站 · '+t+' 日','乙站 · '+(t+h)+' 日')+repeat(2,i=>{
      const x=90+178*i;
      return line(x,132,x,62,rock,5)+repeat(8,j=>{
        const a=j%2?1:-1,u=x+a*(37-j*1.3),v=107-8*Math.floor(j/2)*2;
        return line(x,v+18,u,v,earth,2)+(j<leaves[i]?oval(u,v,11,7,leaf):'');
      })+words(x,151,k?temp[i]+'℃':leaves[i]+' 片',112);
    })+track(0,t+3,6),
      '冬至相对日 '+t+'。'+(h?'日期相差一天，先对齐。':'两站同日。')+(k?'气温记录 '+temp.join(' 与 ')+'℃。':'示意叶片 '+leaves.join(' 与 ')+' 片。')+'节气位置和生活观察分别记录。'];
  }];
  const termCustom=()=>['选一处观察地点，再换到不同节气。把同一节气的两地材料叠放，或只保留同一地点的全年记录。以下活动均是示例地方记录。',[C('站点',['甲站','乙站']),R('时序',1,4,1,'季'),C('对照',['同节气','同站点'])],([s,n,k])=>{
    const terms=['立春','立夏','立秋','立冬'],act=[['迎春会','称量活动','晒果蔬','聚餐'],['踏青','尝时蔬','庆收','饮热汤']];
    return [board(ice)+repeat(4,i=>{
      const x=94+77*sin(i*90),y=93-62*cos(i*90);
      return tap(1,i+1,dot(x,y,14,i===n-1?amber:leaf,deep,1.6)+words(x,y+4,i+1,21));
    })+line(94,93,94+57*sin((n-1)*90),93-44*cos((n-1)*90),rose,3)+tag(94,93,terms[n-1],70)+
      repeat(k?4:2,i=>tag(265,34+41*i,k?terms[i]+' · '+act[s][i]:label(i)+' · '+act[i][n-1],167,(k?i===n-1:i===s)?mint:paper)),
      label(s)+'站，'+terms[n-1]+'的活动是'+act[s][n-1]+'。'+(k?'本列限于一处记录。':'同节气的两地活动可不同。')];
  }];
  const harvestTerm=q=>['移动相对节气的日期，拖动乙地本年农事时间。区分共同节气刻度与各地播种、收获记录。只作资料判读，不给出农事建议。',[R('观察日',-10,10,0,'日'),R('乙地记录',-8,8,q?4:-3,'日'),C('记录',q?['播种','收获']:['作物甲','作物乙'])],([t,b,k])=>{
    const x=v=>40+14*(v+10),a=k?3:-6,z=q?'芒种':'秋分';
    return [head(q?'地方记录 · 芒种':'中国农民丰收节 · 秋分')+repeat(2,i=>{
      const y=74+53*i,v=i?b:a;
      return words(19,y+5,label(i),23)+line(40,y,320,y,slate,2)+line(40,y,x(v),y,leaf,6)+pin(x(v),y,t>=v?teal:clay);
    })+line(x(0),43,x(0),154,slate,2,'4 4')+line(x(t),43,x(t),154,rose,2)+track(0,t+10,20,40,181,280),
      z+'相对日 '+t+'。'+(q?(k?'收获':'播种'):'作物'+label(k)+'收获')+'登记日为甲 '+a+'、乙 '+b+'，'+(t>=Math.max(a,b)?'两地均已到记录日。':t<Math.min(a,b)?'两地尚未到记录日。':'只有一处到了记录日。')+'两地相差 '+abs(a-b)+' 天。'];
  }];
  register([
    ["geography.gded8-upper-rape","用相同开花阶段比较各地物候","油菜花期材料提示要把气温条件与开花早晚对照。",'blossom',1],
    ["geography.solar-term-farm-almanac-local-phenology-evidence","用节气与当地物候设计农事观察","节气可以为比较季节和农事提供共同的时间标记。同一节气在不同地区，作物萌芽、播期和降水状态可能不同。比较材料须注明地点、年代、作物和观测方式，再用实测水热与农事资料解释差别。",'blossom',0],
    ["geography.gded8-upper-card","用冬至卡区分节气日期与生活观察","节气卡片任务要求用多种资料说明节气与生产生活的联系。",'winterDiary','冬至'],
    ["geography.gded8-upper-customs","把节气习俗与观察地点成对标注","节气习俗图文列出立春、惊蛰和冬至等多个实例。",'termCustom','习俗'],
    ["geography.gded8-upper-festival","用丰收节日期区分节日与各地实际收获期","中国农民丰收节选在秋分，材料展示多种作物的丰收景象。",'harvestTerm',0],
    ["geography.gded8-upper-proverb","按地点解释同一节气的农谚差异","芒种农谚举例说明不同地方的人们有各自的生产经验。",'harvestTerm',1]
  ],{blossom,winterDiary,termCustom,harvestTerm});

  return labs;
})();
