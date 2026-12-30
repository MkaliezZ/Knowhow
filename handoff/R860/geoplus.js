// Geography studio. All diagrams are local teaching sketches, never boundary
// maps. The first three fields in each activity come from geography.json.
// Map symbols and numbers in simulated cases have no meaning outside the case.
const geoPlusLabs=(()=>{
  const {labs,lab,range:R,choose:C,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,ivory,paper,
    rect,dot,line,path,txt,place,repeat,pill,tap,drag,grip,chip,tree,person,label}=projectLabKit('geo-plus');
  const ocean='#135775',sea='#7ec7dd',wash='#e6f6f9',forest='#186353',leaf='#79bd89',lime='#d7e8a3',clay='#ba663e',earth='#834227',
    plum='#665688',rose='#a73553',peach='#ffe2cc',night='#123448',sand='#f6d896',fog='#cee1e3',slate='#527281',snow='#f5f9f8';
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
      const id='geography.'+slug, [prompt,controls,draw,check='核对判读依据']=models[kind](...args);
      if(labs[id])throw Error('Duplicate geography activity '+slug);
      lab(id,title,'geo-study-'+kind+'-'+slug,'教学示意。'+prompt,controls,check,(state,show)=>{
        const [art,readout,explain='']=draw(state,show);
        return [art,readout,explain+note];
      });
    }
  };
  const lat=a=>Math.abs(a)+'°'+(a===0?'':a>0?'N':'S'),lon=a=>Math.abs(a)+'°'+(!a||Math.abs(a)===180?'':a>0?'E':'W');
  const hemisphere=a=>a===-20||a===160?'东西半球分界':a>-20&&a<160?'东半球':'西半球';
  const grid=(u=0,v=0)=>board(wash)+frame(27,16,306,140,12,6)+line(27,86+v,333,86+v,forest,2)+line(180+u,16,180+u,156,ocean,2);
  const cardinals=['北','东','南','西'],sheet=['上','右','下','左'],compass=(x,y,i,s=1)=>place(x,y,
    dot(0,0,21,paper,ocean,1)+path('M0 -19L-8 7L0 2L8 7Z',rose)+path('M0 18L-7 7L0 2L7 7Z',slate),s,i*90);
  const globe=(x,y,r)=>dot(x,y,r,wash,ocean,2)+repeat(3,i=>oval(x,y,r*(.23+i*.27),r,'none',sea,1.1))+
    repeat(5,i=>{const h=(i-2)*.33,d=r*Math.sqrt(1-h*h);return line(x-d,y+r*h,x+d,y+r*h,i===2?forest:sea,i===2?2:1)});
  register([
    ["latitude-longitude-labels","用经纬度辨认位置和半球","纬度表示偏离赤道向北或向南的角度，经度表示偏离选定零经线向东或向西的角度。",'plot',0],
    ["match-a-coordinate-pair-across-tables-that-order-the-axes-differently","把经纬字段配齐，同一点在不同图框中的画面位置可以不同","本页从经纬线交织定位地点，再说明不同制图方法会改变网的形状。",'plot',1],
    ["pep-seven-upper-grid-columns","把线的方向与度数的变化方向分开","表1.4比较线的形状和方向，表1.5比较度数的范围与分布规律。两表不能逐栏照搬。",'plot',2],
    ["pair-event-coordinates-before-comparing-proximity-on-a-regional-plate-map","先对照经纬度完整坐标，再做区域地震点叠图","实践页要求用给定地震目录的经纬度标注点位，再与板块边界图对照。",'plot',3],
    ["globe-reference-circles-and-hemisphere-boundaries","用自制地球仪区分经纬基准与半球分界","可用球上相交的大圆表示赤道和经线。赤道把地球分为南北半球。地理教学中常用西经20度与东经160度组成的经线圈划分东西半球。本初子午线是经度起算线。制作模型时，纬线保持平行、经线两端汇向两极。",'globe',0],
    ["distinguish-the-interior-axis-from-surface-curves-sharing-the-same-poles","用地心与曲线所在位置区分地轴和经线","本页说明地球仪、地轴和两极，随后引入位于球面上的纬线圈。",'globe',1],
    ["check-that-meridians-share-the-poles-while-longitude-is-measured-from-a-chosen-reference","给经线示意图核对共同两极与零经度参照","经度段列定义、起始线和等长经线的共同特征。",'globe',2],
    ["gded7-upper-axis","从端点和位置区分地轴与经线","地球仪示意把穿过球体的轴与球面线条分开。",'globe',3],
    ["compare-latitude-circle-lengths-by-distance-from-equator-not-by-hemisphere-letter","用离赤道的角距离比较纬线圈，不用南北后缀判断长短","本页说明纬度南北分开标注、纬线向两极缩短及高、中、低纬范围。",'latitude'],
    ["use-globe-to-check-projection-distortion-before-comparing-mapped-areas","用球面展开模型判断平面地图比较面积的条件","将完整球面摊成平面需要切开或拉伸。不同地图可能侧重保留面积或局部形状等性质。比较真实面积时，先查地图表达的性质或同单位的面积记录。",'stretch'],
    ["recognize-a-duplicate-endpoint-in-a-wrapped-longitude-record","在闭合经度带上分辨0°、180°和重复记录","纸圈模型提示经度的两个180°标端在闭合球面模型中合并。",'seam'],
    ["count-feasible-coordinate-matches-only-after-checking-which-direction-labels-were-lost","检查经纬后缀缺失时还有几处可能位置","原页用漏记经纬后缀的例子说明定位条件不能省略，并要求判断相对方向。",'missing',0],
    ["gded7-upper-grid","为经纬网定位补全方向标记","教材借相互交织的经线和纬线说明如何定位。",'missing',1],
    ["anchor-a-world-outline-sketch-to-graticule-and-neighbor-relations","用经纬锚点和邻接关系核对海陆略图","本页先勾关键经纬线再勾陆块、添洲洋标签，要求保留相对方位和面积的大致关系。",'sketch'],
    ["map-orientation-arrow","用指向标解读旋转后的地图","地图有指向标时，要按标示来判断北方；再以此判断其他方向。纸面移动不会改变地点的相对方向。",'orient',0],
    ["community-map-layout","在社区手绘图上用指向标和图例定位照片","手绘社区图可以把照片与地图上的地点联系起来。版面发生旋转时，要重新依据指向标判断方向。",'orient',1],
    ["gded7-upper-rotate","随指向标转动判别图上方位","地图方向的说明把通常画法和有指向标的地图区分开来。",'orient',2],
    ["gded7-upper-ladle","对齐观星方位再比较北斗斗柄","北斗七星案例把勺状星群和不同时节的斗柄方向联系起来。",'orient',3],
    ["annual-temperature-map-orientation","转正横排气温图并按图例比较温度带","横排地图先看方位，再核对图名中的统计时段和图例的单位。年平均气温的等级不能直接代表某天的最高气温，色带也不提供每个地点的精确读数。",'orient',4],
    ["xiang8-upper-span-in-degrees","从我国四至经纬度分别求东西与南北跨度","页图给我国四至的经纬度近似值，并用实景照片说明不同方向的位置。",'span',0],
    ["gded8-upper-extent","用经纬线分别估读疆域的南北和东西跨度","疆域图给出我国四至及所临海洋，可以分方向比较跨度。",'span',1],
    ["xiang8-upper-east-west-and-north-south","把同一时刻的景象差异与经纬跨度相联系","教材并列两组奥运场景，一组比较东西两地天色，另一组比较南北两地冬季景观。",'span',2]
  ],{
    plot:q=>{
      const [a,b]=[[24,118],[35,80],[30,45],[-4,128]][q];
      return [['沿蓝色零经线和绿色赤道读数。拖动点位，观察它所在的半球。','换图框和字段顺序，看哪些数值保持不变。','先只移动经度，沿着同一条纬线走。再只移动纬度。','紫点是固定目录位置，红点是待核对位置。只有坐标相同才能叠合。'][q],
        [R('经度 · 东为正',-180,180,b,'°'),R('纬度 · 北为正',-80,80,q===3?4:a,'°'),...(q===1?[C('图框',['纬度在前','经度在前'])]:[])],
        ([n,k,m])=>{
          const p=(n,m)=>m?44+(n+180)*.7:27+(n+180)*.85,x=p(n,m),y=86-k*.78;
          return [board(wash)+frame(p(-180,m),16,m?252:306,140,12,6)+line(p(-180,m),86,p(180,m),86,forest,2)+line(p(0,m),16,p(0,m),156,ocean,2)+
            line(x,16,x,156,rose,1.4,'4 3')+line(p(-180,m),y,p(180,m),y,rose,1.4,'4 3')+
            (q===3?dot(p(b),86-a*.78,11,plum):'')+drag(0,dot(x,y,10,rose,paper,2),m?.7:.85)+
            tag(180,178,(m?[lon(n),lat(k)]:[lat(k),lon(n)]).join('  ·  '),261,ocean,paper),
            lat(k)+'、'+lon(n)+'。'+(q===3?k===a&&n===b?'两点重合。':'两点未重合。':q===2?'相对起点，经度变化 '+(n-b)+'°，纬度变化 '+(k-a)+'°。':(k===0?'赤道':k>0?'北半球':'南半球')+'，'+hemisphere(n)+'。'),
            '图是等间距网格，不能拿网格面积直接比较实地面积。'];
        }];
    },
    globe:q=>{
      const names=['地轴','经线','赤道','零经线','半球分界'],facts=['穿过球心，延长线在球体外。','球面上连接两极的半圆。','距两极相等，纬度从这里起算。','经度从这条经线起算。','西经 20° 与东经 160° 组成一个大圆。'];
      return ['比较模型正面和极点上方的视图。上方视图中，地轴投影是球心，经线投影是半径。',[C('标记',names,[2,0,3,1][q]),R('转动模型',-60,60,25,'°',5)],([n,k])=>{
        const angle=k+[0,50,0,0,-20][n],x=92,r=65,cy=103;
        const arc=a=>'<path d="M92 38A'+Math.max(.01,Math.abs(65*sin(a)))+' 65 0 0 '+(sin(a)>0?1:0)+' 92 168" fill="none" stroke="'+rose+'" stroke-width="4"'+(cos(a)<0?' stroke-dasharray="4 3"':'')+'/>';
        return [split('正面 · 球面','北极上方')+globe(x,cy,r)+dot(269,cy,r,wash,ocean,2)+repeat(12,i=>place(269,cy,line(0,0,0,65,sea,1),1,k+i*30))+
          (n===0?line(x,37,x,176,rose,3)+dot(269,cy,6,rose):n===2?line(27,cy,157,cy,rose,4)+dot(269,cy,r,'none',rose,4):
           arc(angle)+(n===4?arc(angle+180):'')+place(269,cy,line(0,n===4?-65:0,0,65,rose,4),1,-angle))+
          dot(x,cy,4,ink)+dot(269,cy,3,ink)+tag(179,183,names[n],129),names[n]+'。'+facts[n]+'方位角调整 '+k+'°。','正面红色虚线表示背面。'];
      }];
    },
    latitude:()=>['固定甲点，再把乙移到赤道另一侧。比较纬线圈半径与赤道半径的比。',[R('甲纬度',-90,90,25,'°'),R('乙纬度',-90,90,-55,'°')],([n,k])=>[
      split(lat(n),lat(k))+[n,k].map((a,i)=>{const x=91+178*i,y=109-64*sin(a),d=64*cos(a);return globe(x,109,64)+line(x-d,y,x+d,y,rose,4)+words(x,187,fmt(cos(a)*100,1)+'%',140,rose)}).join(''),
      '球面模型下，甲为赤道周长的 '+fmt(cos(n)*100,1)+'%，乙为 '+fmt(cos(k)*100,1)+'%。'+(Math.abs(n)===Math.abs(k)?'两圈等长。':Math.abs(n)<Math.abs(k)?'甲更长。':'乙更长。')]],
    stretch:()=>['把球表相等经差的条带摊到等间距经纬网，观察高纬带水平方向需要拉伸多少。',[R('纬度',0,80,60,'°',5),C('处理',['保留原宽','拉到等宽'])],([n,k])=>[
      split('球面条带宽度','尝试展开')+repeat(2,j=>repeat(7,i=>{const w=19*(j&&k?1:cos(n));return rect(91+178*j+21*(i-3)-w/2,56,w,95,i%2?teal:blue,2)}))+track(0,n,80),
      '纬度 '+n+'°。'+(k?'等宽展示的水平放大倍数约 '+fmt(1/cos(n))+'。':'保留各自宽度，缝隙随纬度增大而增大。'),'这里仅模拟等经纬间距投影的东西向比例，不能据此推断所有投影。']],
    seam:()=>['从北极上方看同一纬度的闭合圆。给两条记录调经度，找出重合位置。',[R('甲',-180,180,180,'°',10),R('乙',-180,180,-180,'°',10)],([n,k])=>{
      const d=Math.min(Math.abs(n-k),360-Math.abs(n-k));
      return [board()+dot(101,100,74,wash,ocean,2)+repeat(36,i=>place(101,100,line(0,67,0,74,slate,1),1,i*10))+
        [n,k].map((v,i)=>place(101,100,line(0,0,0,74,i?rose:blue,2)+dot(0,74,i?5:9,i?rose:blue),1,-v)).join('')+tag(264,60,'甲 '+Math.abs(n)+'°'+(n===0?'':n>0?'E':'W'),141,sky)+tag(264,102,'乙 '+Math.abs(k)+'°'+(k===0?'':k>0?'E':'W'),141,peach)+tag(264,150,(d?2:1)+' 个位置',141,mint),
        '按较短方向相距 '+d+'°。'+(d?'两个记录对应两个点。':'两个记录对应同一点。')];
    }],
    missing:q=>['移除坐标后缀，逐一恢复方向。赤道和零经线各只有一处对应值。',[C('已保留',['都缺','北纬','东经','两项齐全'],q?1:0),C('位置',['普通坐标','赤道上','零经线上','两者交点'])],([n,k])=>{
      const a=k%2?0:q?20:32,b=k>1?0:q?30:81,A=a&&!(n&1)?[a,-a]:[a],B=b&&!(n&2)?[b,-b]:[b];
      return [grid()+A.map(v=>B.map(u=>pin(180+.85*u,86-v*.78)).join('')).join('')+tag(180,178,'可能位置 · '+A.length*B.length+' 处',258,mint),
        '纬度 '+a+'°'+(a&&(n&1)?'N':'')+'，经度 '+b+'°'+(b&&(n&2)?'E':'')+'。'+A.length+' 种纬度 × '+B.length+' 种经度。'];
    }],
    sketch:()=>['修改不规则陆块草图。甲要跨过赤道，乙要在甲的东侧。上北下南。',[R('甲向北平移',-38,38,30,'格'),C('乙的位置',['西侧','东侧'])],([n,k])=>[
      grid()+place(180,86-n,path('M-39 -12L-8 -24L36 -22L25 9L-5 24L-29 13Z',lime,forest,2)+words(0,5,'甲',40))+
      place(k?288:72,79,path('M-19 -22L27 -16L34 0L-12 32L-32 5Z',sand,ochre,2)+words(0,6,'乙',40))+line(27,86,333,86,rose,1.6,'5 3')+track(0,n+38,76),
      '赤道'+(Math.abs(n)<24?'穿过甲':Math.abs(n)===24?'仅接触甲的边缘':'未穿过甲')+'，乙在甲的'+(k?'东侧。':'西侧。')]],
    orient:q=>{
      const icons=[0,1,0,2,3][q],things=['目标点','照片位置','斗柄','低温带'],name=things[icons],isStar=q===3;
      return ['旋转整幅图时指向标一起转。再单独移动'+name+'，观察两个方向的差别。',[C('北向纸面',sheet,1),C(name+'相对中心',cardinals,q===4?0:2)],([n,k])=>{
        const dir=(n+k)%4;
        return [board(isStar?night:wash)+place(99,98,rect(-78,-78,156,156,isStar?'#1c4561':paper,11)+
          (q===4?repeat(4,i=>place(0,0,rect(-69,-67+33*i,138,32,[sea,mint,sand,peach][i],2),1,k*90)):isStar?'':
            frame(-70,-70,140,140,4,4)+path('M-67 -21Q-19 -46 7 -5T68 34','none',sea,9)+house(-38,42,.75))+
          place(0,0,isStar?path('M-18 32L11 28L17 5L-8 9L-18 32M-8 9L-11 -10L0 -32L-4 -57','none',paper,1.4)+[[-18,32],[11,28],[17,5],[-8,9],[-11,-10],[0,-32],[-4,-57]].map(([x,y])=>dot(x,y,4,gold)).join(''):
           arrow(0,0,0,-44,ocean,2)+pin(0,-52),1,k*90),1,n*90)+compass(261,54,n,1.38)+tag(263,111,'北向'+sheet[n],138)+tag(263,152,name+'在'+sheet[dir],153,peach),
          '图上北箭头朝'+sheet[n]+'，'+name+'朝纸面'+sheet[dir]+'。'+(isStar?'从北顺时针 '+k*90+'°。':'相对中心位于'+cardinals[k]+'侧。'),
          n?'整图逆时针转 '+n*90+'° 可复原上北下南。':'已对齐上北下南。'];
      }];
    },
    span:q=>['选定一组同侧端点，改变其中一点。仅比较经纬跨度，角度不直接表示地面距离。',[C('方向',['东西','南北'],q===1?1:0),R('向内平移',0,40,0,'°')],([n,k])=>{
      const a=n?4:73,b=(n?53:135)-k,f=n?lat:lon;
      return [board(wash)+frame(27,16,306,140,12,6)+line(49,133,n?49:49+4*(b-a),n?133-(b-a)*2.1:133,rose,3)+pin(49,133)+pin(n?49:49+4*(b-a),n?133-(b-a)*2.1:133)+
        tag(254,40,f(a)+' → '+f(b),171)+tag(254,78,'跨度 '+(b-a)+'°',151,peach)+track(1,k,40),
        '同侧度数相减，'+b+'° − '+a+'° = '+(b-a)+'°。'+(q===2?n?'纬度差影响冬季受热。':'同一时刻东侧地点的地方时读数更靠后，太阳正午更早到来。':'起始值采用教材端点近似数。')];
    }]
  });
  const ruler=(x,y,n,w,unit)=>repeat(n,i=>rect(x+i*w,y,w,9,i%2?paper:ocean,0,ocean,1))+words(x,y+26,0,24)+words(x+n*w,y+26,n+unit,52);
  const town=(scale=1)=>rect(0,0,360,156,mint,0)+repeat(9,i=>repeat(4,j=>{
    const x=180+(i-4)*37*scale,y=77+(j-1.5)*32*scale;
    return x>9&&x<350&&y>9&&y<144?rect(x-14*scale,y-11*scale,28*scale,22*scale,i===4&&j===1?gold:paper,3):'';
  }))+line(12,77,348,77,slate,4)+line(161.5+(1-scale)*18.5,12,161.5+(1-scale)*18.5,144,slate,4);
  const edges=['方向','图例','比例尺'];
  register([
    ["earth-size-model-ratios-and-measurement-evidence","用大小数据和观测证据认识地球","地球接近球体，地表的所有点到地心的距离略有差异。赤道周长约为四万千米，可以用模型的周长把地球大小转成可感知的距离。观测同一艘船改变与岸距离时，船体和桅杆露出的次序可用来讨论地表曲率，比较时要记录视点高度。",'scale',0],
    ["convert-a-numeric-map-scale-to-ground-distance-with-the-same-units","先对齐单位再把数字比例尺换成实地直线距离","本页定义比例尺并列出数字式、文字式和线段式。",'scale',1],
    ["convert-both-map-dimensions-before-estimating-campus-green-area","在校园平面图上把图上长宽换成实地绿地面积","先分别求出实地长度和宽度，再求面积。线性缩放倍数作用在长、宽两个方向。教材的空表要由实际校园资料填写。",'plan',0],
    ["choose-the-most-detailed-scale-that-fits-two-paper-dimensions","把两条实地边同时换算到纸面，再选放得下的最大比例尺","活动要求按有限图幅选比例尺，并辨认点、线、面的不同地图表示。",'plan',1],
    ["choose-map-layer-scale-for-task","按任务选择地图的比例尺与图层","比较地图时，应同时检查覆盖范围、比例尺和要素类别。选择跨城路线需要广域道路网络，定位校园某扇门需能显示校内步道和出入口的大比例尺地图。电子图层的更新日期和开放状态会影响判断。",'zoom',0],
    ["gded7-upper-zoom","判断电子地图缩放时改变了什么","北斗案例联系电子地图的缩放与定位功能。",'zoom',1],
    ["distinguish-straight-map-distance-and-a-canal-route","按地图比例尺区分直线距离与河道里程","图8.10使用分段图示比例尺和河湖符号，图8.11是京杭运河杭州段实景。",'channel'],
    ["pep-seven-upper-map-tools","把方向图例比例尺分别用到合适的问题","图2.1和图2.2旁列出地图的三种语言。用地图介绍一处景物时，先辨符号，再确定方位与距离。",'tools',0],
    ["match-a-map-reading-question-to-the-right-map-element","按出行问题选择图例、方向标或比例尺","图例解释颜色和线型，指向标帮助确定方位，比例尺用于换算距离。先认清要找的路线，再沿正确的线量取长度。",'tools',1],
    ["relative-elevation-from-common-sea-level-datum","用统一基准比较海拔与相对高度","海拔从共同的平均海面基准起算，相对高度表达两处地点的垂直差。用相同基准的海拔值相减可以得到相对高度。设计步行线路时，全程爬升还取决于中途起伏。",'above',400,120],
    ["gded7-upper-height","分清高度起算点再求两地落差","海拔与相对高度图把两地高度放在同一海平面上比较。",'above',860,230],
    ["xiang8-upper-summit-and-relative-height","区别珠峰海拔与相对起伏","活动中的高峰照片和高度数字可用来辨别以海平面为基准的海拔。",'above',8848.86,5200],
    ["gded8-upper-summit","区分山峰的海拔与攀登起点的相对高度","珠峰高程测量材料记录的是山峰相对于海拔基准的高度。",'above',3200,1800],
    ["contour-closed-loop-summit-depression-datum","用闭合等高线标高区分山顶与洼地","闭合等高线圈出同海拔点。多圈闭合线向中心的标高递增提示地形向内抬升，递减提示地形向内降低。只见一圈无数字时，需要补看周围标高、测点或图例。",'closed'],
    ["read-a-contour-bend-as-a-valley-or-a-ridge-from-the-labels","结合等高线凸向与标高区分山谷和山脊","先比较标高找出高处，再读等高线弯向哪一侧。山谷处等高线向较高处凸出，山脊处向较低处凸出。只看弯曲开口的朝向容易把两者混淆。",'bend',0],
    ["gded7-upper-bend","顺等高线凸出的方向辨认山谷与山脊","五种山体部位的示意图突出等高线弯曲的方向。",'bend',1],
    ["bound-unmarked-elevations-between-adjacent-contour-lines","用相邻等高线给未标高点确定海拔范围","等高线将同一海拔的点连在一起。沿连续升高的坡面，从较低等高线到相邻较高等高线之间的点，其高度落在两者之间。给定两条线并不能确定中间每一点的精确高程。",'contour',0],
    ["construct-a-contour-by-matching-elevations-and-keeping-the-interval","用实测高程绘制指定数值的等高线","等高距决定相邻两条线的高差。高程点是观测依据，未实测到指定海拔的位置可在明确的坡面条件下估算。",'contour',1],
    ["infer-missing-contour-levels-from-an-equal-vertical-interval","按固定竖直等高距补等高线并说明水平间距变化","水平切面图把等间隔的竖直标高对应到平面等高线。",'contour',2],
    ["gded7-upper-slice","按海拔顺序检查等高线模型","模型活动用不同高度的轮廓分层展示地形。",'contour',3],
    ["ocean-floor-profile-shelf-slope-basin","在海底剖面上辨认大陆架、大陆坡和洋盆","海底存在由浅到深的不同地形。从典型大陆边缘向外，常先经过较浅而缓的大陆架，再沿较陡的大陆坡走向深海。洋盆中还有海沟、洋中脊等地形。判读时需核对图的方向和坐标单位。",'shelf',0],
    ["distinguish-isobath-depth-from-seafloor-steepness","分开读等深线的水深和海底坡度","一条等深线连接相同水深的位置。坡度还取决于同样深度差所对应的水平距离，单看水深不能判断陡缓。",'shelf',1],
    ["landform-form-relative-relief-elevation-evidence","用海拔与起伏共同辨认陆地地形","地形辨认需要兼顾整体海拔、地面起伏和周围高低。高原常表现为较高而相对平缓的广阔地面，盆地常呈四周较高、中部较低，山地与丘陵可借相对高差和坡度进一步区分。",'form',0],
    ["xiang8-upper-rolling-hills","由起伏与相对高度辨认丘陵景观","页中连绵起伏的绿色丘陵景观可与山地和平原的地形特征对读。",'form',1],
    ["gded8-upper-relief","用海拔和地面起伏共同判断地形","地形分布图标注主要山脉与周围的地形区。",'form',2],
    ["landscape-relief-context","把景观照片与地形范围和起伏配对","高原和平原都可能有平坦地面，需要比较海拔。判断盆地要看周围是否较高，区分丘陵与山地还要观察起伏大小和坡度。",'form',3],
    ["xiang8-upper-plateau-contrast","比较四大高原景观的地表特征","四幅景观分别展示雪山远景、开阔草地、密集沟壑和起伏地面等特征。",'plateau'],
    ["xiang8-upper-mountain-trend","根据山脉两端的大致方位概括走向","中国主要山脉图配合不同走向的分组说明，要求把山脉看作延伸的线。",'strike',0],
    ["mountain-knot-pattern","依据多条山脉的延伸方向辨认山结","思与学讨论帕米尔高原为何被称作山结，并提示比较海拔和面积。",'strike',1]
  ],{
    scale:q=>['拖动量尺，改变图上厘米数。对照不同'+(q?'比例尺分母，先转成实地厘米。':'模型的赤道周长，近似取真实周长 40 000 千米。'),
      [R('图上',1,65,24,'个 0.1 cm'),C(q?'分母':'模型周长',q?['75 000','25 000','150 000']:['40 cm','20 cm','80 cm'])],([n,k])=>{
        const den=q?[75000,25000,150000][k]:4e9/[40,20,80][k],real=n/10*den/(q?100:100000);
        return [head('1 ∶ '+den)+rect(23,61,312,53,sand,4)+repeat(71,i=>line(29+i*4.3,61,29+i*4.3,i%10?74:83,ink,1)+(i%10?'':words(29+i*4.3,104,i/10,28)))+
          line(29,129,29+n*4.3,129,rose,4)+grip(29+n*4.3,129,0,.43)+tag(180,174,n/10+' cm → '+fmt(real)+(q?' m':' km'),270),
          '图上 '+n/10+' 厘米 × '+den+' = '+fmt(real)+(q?' 米。':' 千米。'),'先得到实地厘米数，再换算目标单位。'];
      }],
    plan:q=>[q?'固定方向，图纸可用宽 18 cm、高 14 cm。改变分母，看看最详细的可行方案。':'拖动图上长宽，比较长度和面积随比例尺的不同变化。',
      q?[C('比例尺',['1∶100','1∶125','1∶150','1∶200']),C('地块',['24×18 m','18×18 m'])]:[R('图长',1,7,3,'cm'),R('图宽',1,5,2,'cm'),C('实地每厘米',['5 m','10 m'])],
      ([n,k,h])=>{
        const d=q?[100,125,150,200][n]/100:h?10:5,a=q?(k?18:24)/d:n,b=q?18/d:k,c=q?6:21,ok=a<=18&&b<=14;
        return [head(q?'可用纸幅与地块':'格网 · 1 cm × 1 cm')+frame(21,49,q?108:147,q?84:105,q?18:7,q?14:5)+
          fade(.75,rect(21,49,a*c,b*c,ok?teal:orange,0))+(q?rect(21,49,108,84,'none',0,ink,2):'')+
          tag(258,67,fmt(a)+' × '+fmt(b)+' cm',161)+tag(258,111,q?ok?'可容纳':'超出纸幅':a*b*d*d+' m²',155,ok?mint:peach)+
          tag(180,178,'图上 1 cm 代表 '+d+' m',255),
          q?'所需纸宽 '+fmt(a)+' cm，高 '+fmt(b)+' cm。'+(ok?'长宽均未越界。':'超出'+[a>18?'宽':'',b>14?'高':''].join('')+'度限制。'):
          '实地 '+a*d+' m × '+b*d+' m = '+a*b*d*d+' m²。','长度换算一次，面积需沿两个方向分别换算。'];
      }],
    zoom:q=>['屏幕物理宽度固定。缩放后切换图层，比较覆盖范围和能否定位饮水点。',[C('放大',['1 倍','2 倍','4 倍'],q?1:0),C('图层',['道路','校园服务'])],([n,k])=>{
      const s=2**n;
      return [town(s)+(k&&s>=2?pin(180,77-16*s)+tag(275,36,'饮水点',94):'')+ruler(30,153,2,40,' cm')+tag(240,177,'1∶'+(8000/s),145,mint),
        '示例视窗宽 9 cm，对应 '+720/s+' m。'+(k?s>=2?'此层级显示饮水点。':'本例服务点在更大比例尺显示。':'当前只有道路底图。'),'数字地图缩放后须再查比例尺与图层。示意刻度相对视窗，不可用实物尺量屏幕。'];
    }],
    channel:()=>['固定两个港口，调整河道弯曲度。三角折线仅作河道估长的简化模型。',[R('偏移',0,4,3,'格'),C('每格代表',['2 km','5 km'])],([n,k])=>{
      const u=k?5:2,s=4*Math.hypot(4,n)*u;
      return [board(wash)+frame(36,7,288,144,16,8)+repeat(4,i=>line(36+72*i,79+[0,-1,0,1][i]*n*18,108+72*i,79+[-1,0,1,0][i]*n*18,blue,6))+
        line(36,79,324,79,rose,2,'6 4')+pin(36,79)+pin(324,79)+track(0,n,4),
        '直线 '+16*u+' km，沿河约 '+fmt(s)+' km，多 '+fmt(s-16*u)+' km。','直线只连两端。折线估长时分段量取再按同一比例尺相加。'];
    }],
    tools:q=>['地图上三种读图工具各回答一个问题。点选工具，再检查它能否支持当前判断。',[C('要查',['方位','符号含义','直线距离'],1),C('调用',edges)],([n,k],show)=>[
      board(mint)+line(28,96,309,96,rose,4)+line(100,24,227,140,ink,5)+repeat(10,i=>line(92+i*14,31+i*12.8,107+i*14,18+i*12.8,ink,2))+
      (q?pin(100,96):place(225,96,path('M0 -15L4 -6L15 -5L8 3L10 14L0 9L-10 14L-8 3L-15 -5L-4 -6Z',gold,ink,1)))+
      [compass(59,46,1),tag(251,32,q?'枕木线 · 铁路':'星形 · 景点',171),rect(165,15,175,50,paper,6)+ruler(191,24,4,29,' km')][k]+
      (show?tag(180,140,k===n?'证据相符':'再选工具',173,k===n?mint:peach):'')+choose(edges,k,1),
      '当前要查'+['方位','符号含义','直线距离'][n]+'。'+edges[k]+'可以核对'+['方位','符号含义','直线距离'][k]+'。','当前问题应先查'+edges[n]+'。']],
    above:(summit,start)=>['固定峰顶，切换平均海面和起登点。调整起登点，看哪一种高度保持不变。',[R('起登点',0,Math.floor((summit-1)/10)*10,start,'m',10),C('基准',['海平面','起登点'],1)],([n,k])=>{
      const y=163-n/summit*119;
      return [board(sky)+path('M0 163L70 104L110 118L180 44L298 163Z',slate)+path('M139 88L180 44L214 88L182 74L172 82Z',paper)+rect(0,163,360,37,sea,0)+
        line(180,44,326,44,ink,1,'3 3')+line(180+118*n/summit*-1+118,y,326,y,earth,2,'4 3')+
        pin(298-118*n/summit,y)+arrow(326,k?y:163,326,44,rose,3)+tag(180,21,summit+' m',186)+tag(92,180,'海平面 0 m',162),
        '峰顶海拔 '+summit+' m。以'+(k?'海拔 '+n+' m 为起点，需上升 '+fmt(summit-n):'海平面为基准，高 '+summit)+' m。','相对高度表示垂直高差，与沿途里程不同。'];
    }],
    closed:()=>['保持等高线形状不变，只改标高。点选圈层，按从外到内的顺序读数。',[C('数值方向',['向内增大','向内减小']),C('圈层',['外圈','中圈','内圈'],1)],([n,k])=>{
      const a=[100,200,300];if(n)a.reverse();
      return [board(ivory)+repeat(3,i=>tap(1,i,oval(106,96,96-28*i,79-24*i,[lime,sand,'#dba785'][a[i]/100-1],i===k?rose:ochre,i===k?4:1.4)))+
        repeat(3,i=>tap(1,i,tag(280,39+i*55,['外','中','内'][i]+' · '+a[i]+' m',129,i===k?peach:paper))),
        '选中 '+a[k]+' m。向内'+(n?'降低，示意洼地。':'升高，示意山丘。'),'最内圈数值并非中心点的精确海拔。'];
    }],
    bend:q=>['保持线形，调换高侧。再把弯曲处翻转，对照凸向和标高。上北下南。',[C('地势较高侧',['北','南'],q?0:1),C('线向哪里凸',['北','南'])],([n,k])=>{
      const valley=n===k;
      return [board(ivory)+repeat(3,i=>{const y=61+i*45,h=100*(n?i+1:3-i);return path('M20 '+y+'H99L166 '+(y+(k?34:-34))+'L233 '+y+'H270','none',ochre,2.5)+tag(314,y,h+' m',83)})+
        arrow(166,109,166,k?159:59,rose,3)+compass(48,27,0,.86),
        '线向'+(k?'南':'北')+'凸，指向较'+(valley?'高处，表现山谷。':'低处，表现山脊。'),'先找到标高增大的方向，再检查等高线在转弯处指向哪侧。'];
    }],
    contour:q=>{
      const lo=[200,40,200,100][q],d=[50,10,100,50][q];
      return ['按固定等高距切开山坡。移动观察点，比较沿程距离与垂直高度。',[R('观察位置',0,8,[1,2,6,6][q],'格'),C('水平间距',['均匀','先疏后密'])],([n,k])=>{
        const pos=i=>25+(k?112*i-11*i*i:68*i),x=(pos(Math.floor(n/2))+pos(Math.ceil(n/2)))/2;
        const lower=lo+d*Math.floor(n/2),y=155-n*15;
        return [board(sky)+repeat(4,i=>path('M'+pos(i)+' '+(155-30*i)+'L'+pos(i+1)+' '+(125-30*i)+'V162H'+pos(i)+'Z',i%2?leaf:mint))+
          repeat(5,i=>line(15,155-i*30,326,155-i*30,slate,1,'4 4')+dot(pos(i),155-i*30,4,ink))+
          line(x,23,x,161,rose,2)+pin(x,y)+tag(180,20,'等高距 '+d+' m · 起点 '+lo+' m',262)+
          repeat(5,i=>words(pos(i),183,lo+i*d,39,ink,13)),
          n%2?'观察点在 '+lower+' m 与 '+(lower+d)+' m 之间，未落在等高线上。':'观察点在 '+lower+' m 截线上，跨过 '+n/2+' 个等高距。',
          '相邻截线高差都为 '+d+' m。'+(k?'坡越陡，水平间距越小。':'均匀坡面的水平间距相等。')];
      }];
    },
    shelf:q=>['把剖面上的测点移向外海。比较相同水深增量在海底各段所需的水平距离。',[R('离岸',0,30,q?10:5,'格'),C('剖面',['外缘较陡','外缘较缓'])],([n,k])=>{
      const end=k?20:15,x=22+n*10,h=n<=10?n*20:n<=end?200+3800*(n-10)/(end-10):4000+10*(n-end),y=38+h*.028;
      return [board(sky)+rect(0,38,360,126,sea,0)+path('M0 12L22 38L122 43.6L'+(22+end*10)+' 150L322 '+(150+(30-end)*.28)+'H360V164H0Z',sand)+
        line(x,38,x,y,rose,3)+pin(x,y)+tag(181,19,'水深 '+h+' m',180)+track(0,n,30,22,179,300),
        '距岸 '+n+' 格，此处水深 '+h+' m，'+(n===0?'位于岸线。':n===10||n===end?'位于坡折处。':n<10?'浅缓大陆架。':n<end?'水深快速增加的大陆坡。':'深而较平的洋盆。'),'水深从海面向下量取，坡度还要比较水平间隔。'];
    }],
    form:q=>['分别调节海拔和内部起伏，观察仅凭一张局部照片容易混淆的地形。',[C('主体海拔',['低','较高'],q===1?0:1),C('内部起伏',['小','浑圆起伏','陡峻'],q===1?1:0)],([n,k])=>{
      const y=n?91:143,h=[3,22,49][k];
      return [board(sky)+sun(53,44)+cloud(265,42)+path('M0 164L46 '+y+repeat(5,i=>'q26 '+(-2*h)+' 52 0')+'L350 164V180H0Z',n?sand:leaf)+line(0,180,360,180,blue,3)+
        line(45,y,318,y,slate,1,'4 2')+tag(177,179,n?'主体海拔较高':'主体海拔较低',166),
        '主体'+(n?'较高':'较低')+'，'+['内部较平坦。','顶部呈连续浑圆起伏。','相对起伏较大。'][k],
        k?'再看山顶形状、坡度与相对高度。':n?'边缘较陡并有较高的平坦面，符合高原示意。':'低而平坦符合平原示意。'];
    }],
    plateau:()=>{
      const names=['青藏高原','内蒙古高原','黄土高原','云贵高原'],notes=['高海拔与雪峰','开阔草原','沟壑切割','崎岖与石灰岩地貌'];
      return ['切换典型景观，缩小视野后观察局部画面能否代表整个地区。',[C('地区',names,2),C('取景',['全景','局部'])],([n,k])=>[
        head(names[n],sky)+rect(0,119,360,46,[fog,leaf,sand,lime][n],0)+[
          repeat(4,i=>peak(52+i*83,128,i%2?.82:1.24)),repeat(8,i=>tree(16+47*i,142,.3)),
          repeat(5,i=>place(30+68*i,117,path('M-32 -34H-8L3 35L16 -24H33V48H-32Z',clay))),
          repeat(6,i=>place(28+59*i,138,path('M-31 0Q0 -155 31 0Z',i%2?forest:teal),i%2?.77:1.05))
        ][n]+(k?rect(0,39,141,126,night,0)+rect(219,39,141,126,night,0):'')+tag(180,181,notes[n],220),
        names[n]+'的部分景观表现为'+notes[n]+'。'+(k?'局部取景隐藏了周边地形。':'可看周围地势。')]];
    },
    strike:q=>['以北箭头为准，转动山脉两端。'+(q?'再改变其他山脉的汇合方式。':'将端点顺序反过来，再说一次走向。'),
      [C('走向',['南北','东北—西南','东西','西北—东南'],1),C(q?'其他山脉':'读图',q?['集中交会','相互平行']:['正向','反向'])],([n,k])=>[
        board(mint)+frame(16,12,328,176,8,4)+compass(42,39,0)+place(180,100,repeat(q?3:1,i=>place(q&&k?35*(i-1):0,0,
          line(0,q&&k?-42:-76,0,q&&k?42:76,sand,14)+line(0,q&&k?-42:-76,0,q&&k?42:76,ochre,3),1,q&&!k?i*60:0))+
          (q?'':arrow(0,k?-80:80,0,k?80:-80,rose,3)),1,n*45),
        '主走向为'+['南北','东北—西南','东西','西北—东南'][n]+'向。'+(q?k?'同向延伸。':'多条山脉交会。':'走向没有唯一的起点。')]]
  });
  // Section ridges use relative relief only. Named regions are arranged in
  // reading order, not plotted as survey elevations or administrative shapes.
  const heights=[0,13,26,43,60,77,96],ramp=['#badee7','#93cc95','#d6df9b','#f6da95','#dea971','#c58b65','#9b6955'];
  const section=(axis,segments,focus=0)=>{
    const samples=segments.split(' '),labels=samples.map(s=>s.slice(1)),h=samples.map(s=>+s[0]),len=h.length,w=322/len;
    return ['沿'+axis[0]+'—'+axis[1]+'读图线逐段定位，交换左右端点再读一次。色带与剖面对应，仅示意起伏。',[C('定位',labels,focus),C('左端',[axis[0],axis[1]])],([n,k])=>{
      const ix=j=>k?len-j-1:j,x=j=>19+j*w,y=j=>145-heights[h[ix(j)]];
      return [board(wash)+repeat(len,j=>{
        const i=ix(j),a=x(j),b=y(j),l=j?(b+y(j-1))/2:b,r=j+1<len?(b+y(j+1))/2:b;
        return tap(0,i,rect(a,12,w,20,ramp[h[i]],0)+path('M'+a+' '+l+'L'+(a+w*.28)+' '+b+'L'+(a+w*.72)+' '+b+'L'+(a+w)+' '+r+'V150H'+a+'Z',ramp[h[i]],paper,.8)+
          (i===n?line(a+w/2,18,a+w/2,b,rose,2,'4 3')+pin(a+w/2,b):'')+
          words(a+w/2,171,labels[i],w-3,i===n?rose:ink));
      })+words(28,193,axis[k],45)+words(332,193,axis[1-k],45)+arrow(61,187,299,187,slate),
      '从'+axis[k]+'向'+axis[1-k]+'第 '+(ix(n)+1)+' 段为'+labels[n]+'。'+(ix(n)?'较前段'+(h[n]===h[ix(ix(n)-1)]?'相近。':h[n]>h[ix(ix(n)-1)]?'高。':'低。'):'这里是起点。'),
      axis[0]+'到'+axis[1]+'依次为'+labels.join('、')+'。'];
    }];
  };
  const stairs='6第一级 4第二级 1第三级',xinjiang='6阿尔泰山 2准噶尔盆地 5天山 2塔里木盆地 6昆仑山';
  const rivers=[
    ['长江','源区','宜昌','湖口','东海'],['黄河','源区','河口镇','桃花峪','渤海'],['澜沧江','源区','云南','湄公河','南海']
  ];
  const sectionQuiz=(axis,heights)=>{
    const names=heights.map((_,i)=>label(i)+'点');
    return ['先读两端方向。移动到测点，按标高找最高点与最低点。示例数值单位为米。',[C('测点',names),C('左端方向',[...axis])],([n,k])=>{
      const max=Math.max(...heights),v=i=>k?2-i:i,y=i=>148-98*heights[v(i)]/max;
      return [board(sky)+frame(16,15,328,135,4,5)+path('M16 150L60 '+y(0)+'L180 '+y(1)+'L300 '+y(2)+'L344 150Z',leaf)+
        repeat(3,j=>tap(0,v(j),pin(60+j*120,y(j),v(j)===n?rose:ocean)+tag(60+j*120,y(j)-24,heights[v(j)]+' m',109)+words(60+j*120,173,names[v(j)],87)))+
        words(24,190,axis[k],41)+words(336,190,axis[1-k],41)+arrow(55,184,305,184),
        names[n]+'海拔 '+heights[n]+' m，'+(heights[n]===max?'最高。':heights[n]===Math.min(...heights)?'最低。':'介于两者之间。'),
        '从'+axis[k]+'到'+axis[1-k]+'的读数为 '+[0,1,2].map(j=>heights[v(j)]).join('、')+' m。'];
    }];
  };
  register([
    ["china-three-elevation-steps-profile-and-river-direction","用东西向地形剖面解释中国的地势阶梯","我国地势总体西高东低，呈现三级阶梯特征。西部有高原山地，中部有高原和盆地，东部有较多低山丘陵和平原。地势总体特征可帮助解释许多河流向东流和地势过渡处较大的落差，具体线路要追踪河谷。",'section','西东','6高原面 4较低平台 1东部低地'],
    ["xiang8-upper-west-east-elevation","对照分层设色图与剖面归纳三级阶梯","全国地势示意图与下方剖面从两个角度呈现地表高度由西向东的变化。",'section','西东',stairs,1],
    ["gded8-upper-steps","沿纬线剖面辨认三级阶梯的高低关系","地势剖面用东西方向上连续的地面高度表现阶梯变化。",'section','西东','6第一阶梯 3第二阶梯 1第三阶梯'],
    ["gded8-upper-model","核对阶梯模型的方向与相对高度","地势模型活动要求把平面图上的阶梯范围转成立体高低关系。",'section','西东','6高层 4中层 1低层',1],
    ["distinguish-northern-yellow-land-label-from-landform-process","从图文证据区分同称黄土地的高原与平原","黄土高原与华北平原都常被称为黄土地，但地形与形成线索不同。本页说明前者有深厚黄土覆盖，后者与河流携带泥沙在下游堆积有关。共同称呼不能替代具体的地形和物质来源证据，本页也没有给出黄土覆盖层的完整形成史。",'section','西东','4黄土高原 5太行山 1华北平原'],
    ["read-mountain-and-basin-sequences-from-a-northwest-relief-map","沿读图线辨认西北地形中的山地和盆地","图9.1为西北地区地形图，图例给出海拔色阶，地名显示西部高山与盆地相间。题内截线与高程档位为模拟资料。",'section','北南','5山地 2盆地 6山地南缘',1],
    ["read-sichuan-basin-rim-inner-hills-and-discontinuous-plains","从分层设色图判断四川盆地的边缘、内部丘陵和分散平原","图8-2-3与正文分别呈现四川盆地周缘的山地高原、盆地内低山丘陵和位置分散的平原。",'section','西东','6西缘山地 1成都平原 2丘陵 5东缘山地',2],
    ["north-south-india-relief","沿南北方向排列印度的山地平原与高原","材料结合恒河平原照片介绍印度北部、中部和南部的地形。",'section','北南','6北部高山 1河流平原 3德干高原',1],
    ["range-side-lookup","以山脉为界核对两侧的地形区","把山脉图和地形区图对照，先看目标山脉的走向，再分出东西或南北两侧。不能把途中先经过的地形区总写在左栏。",'section','东西','1东北平原 5大兴安岭 4内蒙古高原',1],
    ["loess-map-valley-road","在黄土高原地形图上分辨河谷低地与沿岸高地","图7.18同时表示黄河、支流与两侧分层设色。",'section','甲乙','5沿岸高地 2河谷低地 5对岸高地',1],
    ["southern-east-west-relief","沿南方地形图比较东西两段的地势","南方地区地形图标明云贵高原、东南丘陵和沿江平原。",'section','西东','5云贵高原 2丘陵 1长江中下游平原'],
    ["sichuan-profile","沿北纬三十度剖面读四川东西地势变化","沿纬线绘制的剖面图展现一条线上的地势变化。结合两地海拔与衣着线索，可提出气温差异的问题。",'section','西东','6川西高原 5山地 2四川盆地',2],
    ["northern-relief-farming","用东西位置说明北方平原和高原分布","北方地区既有辽阔的东北平原、华北平原，也有黄土高原。描述农业条件要说明具体地形区。",'section','西东','4西部高原 5山地 1东部平原'],
    ["xinjiang-relief-bands","借天山作参照整理新疆山地盆地次序","天山位于新疆中部，其北面是准噶尔盆地，南面是塔里木盆地，可用山地来辨认两盆地。",'section','北南',xinjiang,2],
    ["northeast-framing-ranges","在东北地形图上按方位描述平原和外围山地","以东北平原为参照，分别读出西、北、东侧山地，结合穿过平原的河流说明地形与水系的位置关系。",'section','西东','5大兴安岭 1东北平原 4长白山地',1],
    ["australian-relief-zones","对照大分水岭和中部平原排列澳大利亚三大地形区","材料沿西向东介绍低矮高原、平原与山地。",'section','西东','3西部高原 1中部平原 5东部山地',1],
    ["shaanxi-profile-belts","按南北顺序定位陕西三大地形区","由陕北向陕南依次经过黄土高原、关中盆地和秦巴山区。结合秦岭位置，可以进一步说明省内南北的气候差异。",'section','北南','4黄土高原 1关中盆地 5秦巴山区',1],
    ["beijing-relief","由山地和平原说明北京的自然地理位置","描述北京的地形格局时，可分别指出山地和平原所在方位，再把北京放进华北平原的范围内理解。",'section','西东','5西部山地 3山前过渡 1东部平原'],
    ["transect-read-west-east","沿指定纬线依次读取地形剖面的高低变化","北美洲地形图配有沿纬线绘制的地形剖面。",'sectionQuiz','西东',[2000,200,800]],
    ["meridian-transect-direction","沿经线剖面按南北方向读地势","沿东经80°附近的剖面贯穿不同纬度。先按端点确定读图方向，再观察海拔变化。版面把剖面竖排时，不能把纸面上方直接当成海拔高处。",'sectionQuiz','北南',[450,2400,660]],
    ["anchor-two-northeast-relief-profiles-to-map-transects","把东北的两条地形剖面放回各自的剖面线","图6-8画出45°N横穿和125°E纵穿的剖面线；图6-7、图6-9分别呈现沿两线的高低变化，刻度和转向各自标注。",'transect'],
    ["global-major-terrain-belts-and-ocean-ridge-positions","在世界地形图上定位主要山地、高原和平原","较大的地形单元可沿大洲边缘、内部高地或海盆识别。安第斯山脉沿南美洲西侧延伸，青藏高原位于亚洲中部偏南，大西洋中脊在大西洋深海区延展。分层设色主要表达高程范围，判断地形还要结合起伏和剖面。",'relief',0],
    ["separate-limestone-and-red-sandstone-landscapes","用岩性和形态区分喀斯特地貌与丹霞地貌","图8.2和紧邻说明对照可溶性岩层的石林、溶洞与红色碎屑岩发育的崖壁。",'relief',1],
    ["island-photos-key","用地点与地貌描述配对台湾岛的自然景观","本页用日月潭、阿里山、太鲁阁大峡谷和野柳地质公园的照片介绍宝岛景观。",'relief',2],
    ["sanjiangyuan-headwater-identification-and-downstream-links","沿图识别三江源与长江、黄河、澜沧江的下游联系","三江源位于青藏高原，包含长江、黄河、澜沧江的源区。源区的冰川、湿地、草甸和降水都可影响径流形成。长江、黄河分别通向不同的流域下游，澜沧江流出我国后称湄公河；影响大小还要结合季节、支流和人类用水。",'course',0],
    ["xiang8-upper-yellow-reach-dividers","按分界地点辨读黄河上中下游","黄河流域图标出沿途主要地名，活动要求辨读干流经过的区域。",'course',1],
    ["gded8-upper-yangtze","沿长江干流辨认源头和入海口","长江流域图标出青藏高原河源和东部沿海出口。",'course',2],
    ["distinguish-headstream-field-judgments-from-later-source-designation","按考察年代和所用依据辨析黄河正源的认定","图10.17与活动列出约古宗列曲、卡日曲等源流。材料记载1952年、1978年考察判断有别，1985年黄河水利委员会依据历史传统、综合多方意见确认正源。",'origin'],
    ["terrain-river-gradient","用地势判断河段通常流向","在普通自然河道中，水总体从高处流向低处。地图上可以用高程、等高线和河道连接关系推断流向。",'drop',250,150,50],
    ["river-profile-drop","从河流纵剖面比较河段落差与单位长度落差","沿长江纵剖面读出河段两端高程，两者相减得到落差。若河段长短不同，还要把落差换算到相同长度再比较陡缓。",'drop',960,280,80],
    ["gded8-upper-hydropower","联系阶梯交界的落差与水能条件","地势图和水电站分布图可以叠读河流经过的阶梯交界。",'drop',1450,850,100],
    ["verify-a-river-direction-with-continuity-and-elevation-in-a-regional-map","用连续河道和地势证据判断区域河流流向","京津冀区位地形图10.8的读图活动要求辨识河流及流向，图10.9呈现白洋淀。",'drop',400,30,90],
    ["xiang8-upper-relief-river-directions","根据地势图辨认大河的总体流向","活动图以分层设色底图叠加山脉和河流，展示地势变化与水系的空间联系。",'drop',2200,200,400],
    ["outflow-terminal-water","沿河流最终去向辨认内流河和外流河","顺着水流方向追到最后，判断河水是否通过河道进入海洋。河流经过湖泊或越过行政界线都不足以单独确定类别。",'outlet',0],
    ["gded8-upper-basin","按最终排水去向判别内外流河","水系及流域示意强调干支流和湖泊之间的水流联系。",'outlet',1],
    ["river-outlet-legend","沿河道追到终点再按图例归类","按河水最终去向分类。注入海洋的河流可按所入大洋分组，终止于内陆湖或在内陆消失的河流属于内流河。中途流向不能代替终点。",'outlet',2],
    ["asia-highlands-river-flow-outflow-and-inland-basins","用地势与出口解释亚洲河流流向","亚洲许多高山高原位于大洲中部及相邻地区。一些大河由较高地区流向不同方向的海域，也有河流终止于内陆湖泊或干旱区。应追踪连续河道、高程和最终出口。",'outlet',3],
    ["river-basin-divide","用排水去向界定流域而非行政边界","流域是向同一水系汇流的地区。山脊等较高边界常将流向两侧的水分开。",'catchment',0],
    ["gded8-upper-yellow","对照黄河流域图区分流域与干流所经地","黄河流域图同时表示干流、支流和流域内的地理事物。",'catchment',1],
    ["xiang8-upper-yangtze-reach-functions","从长江流域图辨别支流汇入口和干流河段","页面联系长江不同河段的特征，配有长江部分流域的地形与水系图。",'catchment',2],
    ["xiang8-upper-parallel-valleys","从分水山岭看三江并流","三江并流位置图和地形图都展示了河谷与山岭的空间关系。",'catchment',3],
    ["delta-landscape","从地形水系和气候辨认珠江三角洲的自然条件","珠江三角洲地区河道交织，地形和气候条件共同影响生产生活。概括自然条件要把河网和城市等信息分开。",'catchment',4],
    ["flow-constriction-sediment-model-controls-and-limits","用对照模型探究束水攻沙及其适用条件","在简化模型里，可以给相近坡度、底砂与进水条件的水槽设置不同断面宽度，观察流速和泥沙变化。相同流量下若有效过水截面减小，平均流速通常增大。实地还需考虑水位、坡降、泥沙以及岸坡安全。",'channelArea'],
    ["gully-sediment","依据沟道剖面和泥沙记录解释淤地现象","沟道内部分泥沙沉积下来，地面会逐渐抬高。对照剖面图和泥沙收支，可说明拦沙与淤地之间的联系。",'sediment',0],
    ["xiang8-upper-raised-bed","借黄河横剖面分辨河床和堤外地面","黄河下游示意图以横剖面展示河床、两堤和附近地面的高差。",'sediment',1],
    ["loess-plateau-uniform-deposit-and-wind-evidence","区分黄土堆积环境与黄土高原沟壑的形成","黄土高原广泛分布厚层黄土。风能搬运和堆积细颗粒，长期作用形成许多黄土沉积。降水径流在黄土地面形成冲刷，能够发育沟谷。堆积来源、后期侵蚀所用证据不同，均需结合观察范围。",'sediment',2],
    ["yellow-river-sediment-source-transfer-and-lower-course","沿黄河追踪泥沙来源、输送和下游淤积","黄河中游流经黄土高原等区域，一些坡面受冲刷形成泥沙，泥沙可随支流和干流进入下游。当河段搬运能力减弱等条件出现时会沉积。坡面保土、河道堤防与水沙调节对应不同环节。",'erosion',0],
    ["loess-slope-gully-restoration-by-runoff-evidence","用坡面到沟口的泥沙证据比较黄土高原治理","在黄土高原，植被恢复、坡耕地整治与沟道治理可影响不同环节。坡面措施主要影响地表径流和入沟来沙，沟道措施常改变汇流、拦沙和下游条件。监测可结合相似降雨下的地面覆盖、来沙及土地利用。",'erosion',1],
    ["cover-erosion-comparison","用相同坡度和降雨比较植被覆盖与流失量","图7.29对比不同覆盖条件下的坡面和流出物。",'erosion',2],
    ["slope-and-gully-measures","按治理位置分辨坡面措施与沟道措施","治理示意图从坡面林草、梯田画到沟谷拦沙。",'erosion',3],
    ["erosion-causes","将黄土高原水土流失因素分成自然和人为两类","土质、坡度、降水和植被状况会影响水土流失。分析人类活动的影响时，要交代它改变了什么条件。",'erosion',4],
    ["xiang8-upper-river-treatment-chain","按河段追踪水土流失与治理的因果链","黄河纵剖面、水文站数据及活动框图要求串联不同河段的问题。",'erosion',5]
  ],{
    section,sectionQuiz,
    transect:()=>['在示意格网上交替选择 45°N 与 125°E 两条读图线。剖面为教学自拟，相交点高度一致。',[C('读图线',['45°N','125°E']),R('取样点',0,4,2,'号')],([n,k])=>{
      const u=[4,2,1,1,3],v=[3,2,1,2,2],h=n?v:u;
      return [split('上北下南',n?'北到南':'西到东')+repeat(5,i=>repeat(5,j=>rect(19+i*29,45+j*29,28,28,ramp[j===2?u[i]:i===2?v[j]:1+(i+j)%4],1)))+
        (n?arrow(91,46,91,181):arrow(20,118,159,118))+pin(n?91:33+29*k,n?59+29*k:118)+
        repeat(5,i=>tap(1,i,rect(197+i*30,165-25*h[i],26,25*h[i],ramp[h[i]],1)+words(210+30*i,182,i,26)+(k===i?pin(210+30*i,165-25*h[i]):''))),
        '第 '+k+' 号在'+(n?'南北向':'东西向')+'剖面上，示例高程等级 '+h[k]+'。'+(k===2?'这是两条线的共同样点。':'结论只针对这条线。')];
    }],
    relief:q=>{
      const rows=[
        [['安第斯山脉','南美洲西缘','绵延山脉',0],['青藏高原','亚洲中部偏南','高原面',1],['大西洋中脊','大西洋海底','海底隆起',2]],
        [['喀斯特示例','可溶性岩石','溶蚀峰林',3],['丹霞示例','红色碎屑岩','陡崖显著',4]],
        [['日月潭','山间湖泊','开阔湖面',5],['太鲁阁','河流下切','深切峡谷',6],['野柳','海岸地貌','奇特岩石',7],['阿里山','山地景观','群山与云海',0]]
      ][q];
      return ['切换地点，收起或展开补充信息。比较轮廓相近的景观还要查哪项证据。',[C('示例',rows.map(r=>r[0])),C('证据',['外形','背景'])],([n,k])=>{
        const [name,note,detail,j]=rows[n];
        return [head(name,sky)+rect(0,136,360,64,[2,5,7].includes(j)?sea:leaf,0)+[
          repeat(4,i=>peak(59+80*i,142,i%2?1.48:1.07))+cloud(105,110,1.6),
          path('M0 152L69 65H280L353 152Z',sand)+peak(120,74,.5),
          rect(0,45,360,105,sea,0)+path('M0 147L89 137L156 68L180 87L197 65L289 134L360 147Z',slate),
          repeat(5,i=>place(42+68*i,151,path('M-36 0Q-6 -180 12 -94T36 0Z',teal))),
          repeat(3,i=>rect(38+110*i,59+15*i,79,97-15*i,clay,8)+line(39+110*i,100,115+110*i,100,sand,5)),
          peak(43,137,1.32)+peak(303,137,1.38)+peak(243,137,.82)+line(77,150,261,150,paper,2),
          path('M0 55H94L171 148H198L255 72H360V160H0Z',slate)+line(172,148,198,148,sea,5),
          repeat(4,i=>place(58+82*i,140,path('M-27 8L-7 -57H11L22 8Z',sand)+oval(0,-52,30,21,clay)))
        ][j]+tag(180,177,k?note:detail,239),name+' · '+(k?note:detail)+'。','示意图只提取典型特征，真实判读还需核对地点和原始图注。'];
      }];
    },
    course:q=>{
      const list=q?[rivers[q===1?1:0]]:rivers;
      return ['沿示意干流逐站追踪。点站名逆向复核，站距和曲线不表示实际河长或走向。',[C(q?'追踪方向':'河流',q?['顺流','逆流']:list.map(r=>r[0])),R('站次',1,4,q===1?2:1,'站')],([n,k])=>{
        const r=list[q?0:n],back=q&&n,j=back?4-k:k-1,Y=[68,97,70,101];
        return [head(r[0]+' · '+(back?'逆流':'顺流'),mint)+rect(312,38,48,115,sea,3)+
          repeat(3,i=>line(45+90*i,Y[i],135+90*i,Y[i+1],blue,7)+arrow(55+90*i,Y[i],119+90*i,Y[i+1],paper,1))+
          repeat(4,i=>tap(1,back?4-i:i+1,pin(45+i*90,Y[i],i===j?rose:ocean)+tag(45+i*90,Y[i]+27,r[i+1],85,i===j?peach:paper)))+track(1,k-1,3),
          '当前'+r[j+1]+'。'+(k<4?'下一站'+r[j+(back?0:2)]+'。':'已到本次追踪终点。'),
          (back?'逆流读站名，白箭头始终指向下游。':'')+(['长江','黄河'].includes(r[0])?'两处分界点将干流分成上、中、下游。':'离开我国后的河名发生变化。')];
      }];
    },
    origin:()=>['在同一水系草图上切换认定年份，问清资料出处后再标河源。图中不示实际支流方向。',[C('时间',['1978 年','1985 年']),C('图层',['实际河道','加入认定'])],([n,k])=>[
      head('两支源流 · '+[1978,1985][n]+' 年',mint)+repeat(2,i=>line(86,69+i*70,202,104,blue,6)+tag(85,69+70*i,['卡日曲','约古宗列曲'][i],127,k&&i===n?peach:paper))+
      arrow(202,104,322,104,blue,6)+tag(227,179,k?['考察判断','综合确认'][n]:'仅看水系',197),
      k?[1978,1985][n]+' 年记录标出'+['卡日曲','约古宗列曲'][n]+'。':'两条支流汇入同一河道。','名称认定更替不能直接说明河道发生迁移。']],
    drop:(a,b,d)=>['调节河段长度和乙点水面海拔。按水面落差判断通常流向，再算每千米平均落差。',[R('乙点海拔',0,a+100,b,'m',10),R('河长',10,500,d,'km',10)],([n,k])=>{
      const x=80+k*.46,y=t=>149-t*92/(a+100),diff=a-n;
      return [head(a===400?'甲西北 · 乙东南':'甲乙河段纵剖面',sky)+path('M31 '+y(a)+'L'+x+' '+y(n)+'V162H31Z',sand)+
        line(31,y(a),x,y(n),blue,6)+(diff?arrow(diff>0?31:x,diff>0?y(a):y(n),diff>0?x:31,diff>0?y(n):y(a),ocean,2):'')+
        pin(31,y(a))+pin(x,y(n))+words(31,y(a)-12,'甲',34)+words(x,y(n)-12,'乙',34)+tag(180,180,k+' km',136),
        '甲 '+a+' m、乙 '+n+' m。'+(diff?'通常从'+(diff>0?'甲到乙':'乙到甲')+'，落差 '+Math.abs(diff)+' m，每千米平均 '+fmt(Math.abs(diff)/k)+' m。':'两点等高，不能仅据此判流向。'),
        '水面落差取高处减低处。水能还受实际流量等条件影响。'];
    }],
    outlet:q=>['先追到湖泊，再检查湖水是否有下泄水道通向海洋。切换终点图层后重新分类。',[C('湖泊',['无出口','有出口'],q%2),C('外部海域',['太平洋','印度洋','北冰洋'],q===2?2:0)],([n,k])=>{
      const dest=['太平洋','印度洋','北冰洋'][k];
      return [board(mint)+peak(45,119,.95)+path('M271 0Q231 63 264 95T257 200H360V0Z',sea)+
        path('M49 77Q54 122 106 106T167 99','none',blue,7)+oval(170,100,34,24,blue)+
        (n?arrow(202,100,273,100,blue,6):peak(227,121,.45))+tag(169,61,'湖泊',78)+tag(302,148,dest,102)+choose(['封闭','通海'],n,0),
        n?'水经湖泊流入'+dest+'，属外流河。':'河水止于封闭湖泊，属内流河。','图中是虚拟水系，不能凭第一处汇入的水体定类。'];
    }],
    catchment:q=>{
      const divide=q===0||q===3;
      return ['沿蓝色河道追踪。切换观察点，再叠加'+(divide?'分水岭':'汇流或分汊方向')+'。图中不画行政边界。',[C('追踪',divide?['西支','中支','东支']:['干流','侧支']),C('叠加',['水系','判读线'])],([n,k])=>{
        const fork=q===4;
        return [board(mint)+(divide?
          repeat(3,i=>tap(0,i,path('M'+(60+120*i)+' 24q-40 45 0 77t0 74','none',n===i?ocean:sea,n===i?8:5)+pin(60+i*120,24,i===n?rose:paper)+arrow(62+i*120,166,60+i*120,181,ocean,2)))+
          repeat(2,i=>repeat(5,j=>peak(120+120*i,50+j*33,.51,ochre))+(k?line(120+i*120,10,120+i*120,189,rose,2,'5 4'):''))
          :rect(304,0,56,200,sea,1)+path('M30 70Q113 110 184 95T313 123','none',blue,9)+
            path(fork?'M184 95Q235 80 315 31':'M82 172Q162 159 184 95','none',n?rose:blue,6)+pin(184,95)+
            (k?arrow(82,88,134,94,paper)+arrow(249,94,293,114,paper)+
              (fork?arrow(221,81,266,59,rose):arrow(127,155,162,130,rose)):'')+tag(134,44,fork?'分汊处':'汇合处',111)),
          divide?['西','中','东'][n]+'侧河道向南，山脊使相邻水系分隔。':fork?n?'侧支由干流分出后入海。':'河道向海一侧分汊。':n?'支流汇入干流，同属该流域。':'沿主河道可经过汇入口。','认清流向后再分辨支流和分汊。'];
      }];
    },
    channelArea:()=>['简化为矩形过水断面，流量固定为每秒 60 立方米。调整宽度和水深看平均流速。',[R('河宽',2,12,6,'m'),R('水深',1,4,2,'m')],([n,k])=>[
      head('过水横断面 · Q = 60 m³/s',sky)+rect(0,50,360,108,sand,0)+rect(180-n*12,46,n*24,106,sky,0)+rect(180-n*12,152-24*k,n*24,24*k,sea,0)+
      tag(180,178,n*k+' m² · '+fmt(60/(n*k))+' m/s',251),
      '截面积 '+n*k+' m²，平均流速为 60 ÷ '+n*k+' ≈ '+fmt(60/(n*k))+' m/s。','此处只比较流量与断面的关系，实际冲淤还受泥沙和河床条件影响。']],
    sediment:q=>['以同一基准叠加沉积前后的地面。'+(q===2?'厚度与后来沟谷侵蚀分开观察。':'看新表面是否已高出两侧地面。'),[R('增加厚度',0,6,q===1?5:2,'格'),C('剖面',['原状','沉积后'],1)],([n,k])=>{
      const h=n*k;
      return [head(q===2?'原地表与覆盖层':'河床与堤外地面',sky)+path('M0 110H60L83 51H95V146H265V51H277L300 110H360V159H0Z',slate)+
        repeat(h,i=>rect(95,134-i*12,170,12,i%2?clay:sand,0))+(q===2?'':rect(95,127-h*12,170,19,sea,0))+
        line(10,110,350,110,rose,2,'5 4')+track(0,n,6),
        '当前堆积 '+h+' 格，新表面'+(h===3?'与外侧齐平。':(h>3?'高出':'低于')+'外侧 '+Math.abs(h-3)+' 格。'),
        q===2?'覆盖层叠置和沟谷切割是不同阶段的证据。':'比较的是河床与堤外地面，不能只看水位。'];
    }],
    erosion:q=>['在'+['支流至下游','坡面与沟口','对照坡地','植被与拦沙','自然与人为因素','中游坡地'][q]+'模型中，保持坡度一致，逐一改变降雨、植被和拦截。数值为演示单位。',[C('雨量',['小雨','大雨'],q===4?1:0),C('坡面',['裸露','有植被'],q%2),C('沟口',['无拦截','拦一半'],q===3?1:0)],([n,k,h])=>{
      const loss=(n+1)*(k?2:6),out=h?loss/2:loss;
      return [board(sky)+cloud(79,32)+repeat(5+n*6,i=>line(38+8*i,48,34+8*i,61,blue,1.6))+
        path('M0 67H45L210 145H360V200H0Z',sand)+line(43,66,210,145,k?forest:clay,6)+
        (k?repeat(5,i=>tree(63+i*31,76+i*14.4,.6)):'')+rect(205,122,155,24,sea,1)+
        repeat(loss,i=>dot(62+i*10,68+i*4.7,3,earth))+(h?rect(246,102,9,43,slate,2):'')+
        repeat(out,i=>dot(266+14*(i%6),128+10*Math.floor(i/6),3,earth))+
        tag(256,40,'坡面流失 '+loss,167)+tag(261,174,'向下游 '+out,160),
        '坡面流失 '+loss+'，沟口拦下 '+(loss-out)+'，输出 '+out+'。','此处预设植被使流失降至三分之一，用于区分源头保土与下游拦截，无法据此预测实地流失量。'];
    }]
  });
  // Relationship diagrams retain labelled directions and links. They show
  // no political boundaries, distance or scale.
  const hue={陆:lime,水:sea,山:sand,城:peach,地:mint,站:sky,路:fog,点:ivory};
  const route=(list,labels,mode='线路')=>{
    const names=list.split(' '),info=labels.split(' '),len=names.length;
    const tagName=i=>names[i].slice(1),tone=i=>hue[names[i][0]],w=330/len;
    return ['按'+mode+'追踪各节点，切换注记看另一层信息。连线只表示题设次序或联系。',[C('节点',names.map((s,i)=>tagName(i))),C('显示',['地点或环节','对照注记']),C('读法',['顺读','从终点回查'])],([n,k,h])=>{
      const xp=j=>15+w*(j+.5),yp=j=>j%2?121:61,idx=j=>h?len-1-j:j;
      return [head(mode+' · '+(h?'反向检查':'依次定位'))+
        repeat(len-1,j=>arrow(xp(j),yp(j),xp(j+1)-10,yp(j+1)+(j%2?9:-9),slate,3))+
        repeat(len,j=>{
          const i=idx(j),x=xp(j),y=yp(j);
          return tap(0,i,rect(x-w*.46,y-20,w*.92,40,tone(i),8,i===n?rose:ocean,i===n?3:1)+words(x,y+5,k?info[i]:tagName(i),w*.88)+
            dot(x,j%2?y-27:y+27,4,i===n?rose:slate));
        })+tag(180,178,tagName(n)+' · '+info[n],312),
        tagName(n)+'对应'+info[n]+'。'+(idx(n)<len-1?'下一项是'+tagName(idx(idx(n)+1))+'。':'已到读图终点。'),
        '按原顺序为'+names.map((s,i)=>tagName(i)).join(' → ')+'。'];
    }];
  };
  const coast=(center,spots,start=0)=>{
    const all=spots.split(' ').map(s=>[s[0],s[1],s.slice(2)]),x=[180,297,180,63],y=[31,99,167,99];
    return ['以'+center+'为参照。旋转示意图，再按北箭头确定相邻地物的方向。方框只代表相对方位。',[C('对象',all.map(a=>a[2]),start),C('北箭头',['向上','向右','向下','向左'])],([n,k])=>{
      const dir=i=>(cardinals.indexOf(all[i][0])+k)%4;
      return [board(wash)+compass(34,35,k)+repeat(all.length,i=>{const d=dir(i);return line(180,99,x[d],y[d],i===n?rose:slate,i===n?3:1)})+
        tag(180,99,center,110,night,paper)+repeat(all.length,i=>{
          const d=dir(i),a=x[d],b=y[d];
          return tap(0,i,rect(a-54,b-19,108,38,hue[all[i][1]],9,i===n?rose:teal,i===n?3:1)+words(a,b+5,all[i][2],101));
        }),
        all[n][2]+'在纸面'+sheet[dir(n)]+'方，位于'+center+'的'+all[n][0]+'侧。','纸面方向随图旋转，地物相对方位保持不变。'];
    }];
  };
  register([
    ["asia-extent-latitude-and-sides-of-continent","用纬度范围和邻接海域描述亚洲位置","亚洲大部分位于北半球和东半球，岛屿延伸到赤道以南。北部到达高纬，东临太平洋，南临印度洋，北临北冰洋。识别热量带时应逐段对照回归线和极圈。",'coast','亚洲','北水北冰洋 东水太平洋 南水印度洋',1],
    ["asia-location-two-references","分别用经纬网和邻近海洋描述亚洲位置","经纬度位置用经纬线及跨越范围表示，海陆位置要指出大陆上的方位和邻接海洋。两种证据回答不同的问题。",'coast','亚洲','东水太平洋 南水印度洋 北水北冰洋 西陆欧洲',2],
    ["india-coast-orientation","按海湾与海域的位置区分印度半岛两岸","图8.25在印度半岛两侧标出阿拉伯海和孟加拉湾。",'coast','印度半岛','西水阿拉伯海 东水孟加拉湾 南水印度洋'],
    ["island-strait","在海陆位置图中辨认台湾岛与邻近海域","读岛屿位置图时，可从周围海域及隔海相望的陆地入手。描述相对位置要明确以哪一处为参照。",'coast','台湾岛','西水台湾海峡 东水太平洋 北水东海 南水南海'],
    ["strait-neighbours","沿台湾岛海岸辨认邻海与隔海相望的陆地","以台湾岛为参照，读图时区分东侧太平洋与西侧台湾海峡，再沿海峡寻找对岸的福建省。",'route','陆福建沿海 水台湾海峡 陆台湾岛 水太平洋','西侧 海陆间 岛屿 东侧','西向东'],
    ["xiang8-upper-coastal-seas","沿中国大陆海岸由北向南识别邻海","沿海示意图标明渤海、黄海、东海和南海，正文还介绍岛屿和南海诸岛。",'route','水渤海 水黄海 水东海 水南海','辽东湾外 朝鲜半岛西 台湾岛北 广东以南','我国邻海 · 由北向南'],
    ["gded8-upper-asia","以大陆和大洋为参照说出中国海陆位置","世界位置图分别提供半球、纬度和海陆位置的参照。",'route','陆亚欧大陆 陆中国 水太平洋','大陆主体 大陆东部 大洋西岸方向','海陆位置 · 由西向东'],
    ["russia-europe-asia-spatial-span-and-settlement-skew","用欧洲与亚洲两部分说明俄罗斯空间差异","俄罗斯国土横跨欧洲和亚洲，莫斯科在欧洲部分。亚洲部分幅员较大，较多居民和重要城市集中在西部等地区。读比例图时要分清所用分母是面积、人口或其他指标。",'route','城莫斯科 山乌拉尔山 陆西伯利亚','欧洲部分 分界之一 亚洲部分','俄罗斯 · 由西向东'],
    ["location-and-character","分别回答一个地方在哪里和那里怎么样","描述区域时，位置说明它与周围地区的关系，特征说明本地自然和人文地理状况。",'coast','示例村庄','北山山脊 西水支流 东城集镇 南地农田'],
    ["paired-place-name","用地名中的方向字查找方位参照","有些省名成对出现，方向字要结合具体参照理解。先查地名由来，再到图上核对，不能把所有方向字都当成相对全国中心。",'coast','洞庭湖','北陆湖北 南陆湖南'],
    ["hong-kong-macao-estuary-landforms-and-urban-land-use","用河口海陆图比较香港和澳门的用地条件","香港位于珠江口东侧一带，由岛屿和大陆相连的部分地区组成，地形多丘陵山地；澳门位于珠江口西侧一带，有澳门半岛、氹仔、路环等空间。两地均应结合实际平地、水岸、交通和生态约束理解城市用地。",'coast','珠江口','西城澳门 东城香港 南水南海'],
    ["malacca-strait-network-link-and-route-tradeoffs","在航线图上解释马六甲海峡的连通作用","马六甲海峡位于马来半岛和苏门答腊岛之间，是连接印度洋方向航路与南海及西太平洋方向的重要通道之一。比较航线时可用时间、航程和船舶通行条件，识别替代航线是否同样适用。",'waterway',0],
    ["pep-seven-upper-canal-roles","分清运河分隔的陆地和沟通的水域","图3.6和图3.7分别给出亚非交界与美洲中部的运河。沿水道看两端，跨水道看两岸。",'waterway',1],
    ["asia-boundary-features","用相邻大洲核对亚洲分界地物","先确定亚洲与哪个大洲相邻，再选对应的界线。亚欧分界包含山脉、河流等多段地物，亚洲与北美洲之间可找白令海峡。",'waterway',2],
    ["map-strait-through-passage-and-bay-indentation","沿海岸线区分海峡通道与海湾凹入","先描出两侧海岸，再沿水路核查两端各通向何处。海峡强调相邻水域间的狭窄通道，海湾强调海水伸入陆地，湾口本身也可以很窄。",'shore',0],
    ["compare-marginal-sea-and-open-ocean-with-land-influence","用位置与陆地影响区分边缘海和开阔大洋","海与洋相通。许多边缘海位于大洋边缘，与大陆、半岛或岛链相邻。河流、季节和交换条件能使其水温盐度出现地方差异，单次读数不能给海域定类。",'shore',1],
    ["distinguish-a-continent-group-from-its-mainland-and-nearby-islands","用大陆和附近岛屿的证据判断大洲分组","本页区分大陆、岛屿、大洲，并用分布图概括各洲。",'shore',2],
    ["peninsula-versus-island-group","用陆地连接情况区分中南半岛与马来群岛","图8.16展示东南亚大陆相连部分与众多岛屿。",'shore',3],
    ["xiang8-upper-shared-land-or-sea","按陆地接壤和隔海相望区分邻国关系","课文区分与我国陆地相邻和隔海相望的国家，要求借地图辨认。",'shore',4],
    ["arctic-antarctic-land-ocean-and-ice-map-comparison","用极区图辨别北冰洋与南极大陆的海陆格局","北极地区中心为北冰洋，海洋大部分被周围大陆围绕，并有格陵兰等陆地冰覆盖区。南极地区中心是南极大陆，被海洋围绕，陆地冰覆盖面积很大，周边也有季节性海冰。读极地地图要对照图例和月份。",'polar'],
    ["gded8-upper-zhoushan","用海湾和纬度定位舟山渔场","案例用纬度与杭州湾的相对位置标示舟山渔场。",'fishery'],
    ["usa-territory-mainland-alaska-hawaii-map-comparison","从一张多图幅地图辨认美国本土、阿拉斯加与夏威夷","美国的相连本土位于北美洲，西临太平洋，东临大西洋。阿拉斯加位于北美洲西北部，夏威夷位于太平洋中。地图常用分幅显示这些空间上不相连的部分，需分别读取方向与比例。",'inset'],
    ["read-equator-crossing-separately-from-a-landmass-majority-hemisphere","把赤道穿过与大洲主要所在半球分开判读","本页要求分别读出大洲主要位于哪个半球，以及哪些大洲被赤道穿过。",'area','赤道北','赤道南',75,0],
    ["global-land-water-area-from-equal-area-samples","用等面积图或等面积抽样判断世界海陆比例","只有图面面积与实际面积保持同一比例时，才可直接比较海陆面积。普通经纬网的格子随纬度改变实际面积。可用等面积地图、同面积格网或覆盖全球的随机等概率取点估计海陆比例。",'area','海洋','陆地',71,1],
    ["pep-seven-upper-hemi-water","判断陆地最集中的半球是否仍以海洋为主","图示把海洋占比很高的水半球与陆地最集中的陆半球并列。名称强调集中程度，不直接给出多数。",'area','陆地','海洋',48,2],
    ["axis-core-and-extension","用图例与方位区分北京中轴线和北向延长线","读北京中轴线示意图，要先找古城中轴线的南北端点，再依图例判断其他建筑位于原线还是延长线上。",'route','城永定门 城故宫 城钟鼓楼 点北向延长','古段南端 中部建筑 古段北段 另行标注','古城中轴线 · 由南向北'],
    ["west-asia-oil-field-port-and-shipping-gateway","追踪西亚石油从产地到港口与消费区","西亚多处主要油气产地和外运港口位于波斯湾及其周边。有些货物由管线到港，再经海峡或其他通道进入外洋。读图时应区分储量、当年产量、港口吞吐和最终消费。",'route','地油田 路输油管 城沿海码头 水远洋航线','原油来源 陆地集输 装船外运 海上运输','西亚石油外运'],
    ["russia-resource-railways-and-distance-cost","沿俄罗斯铁路和资源图追踪货物流向","俄罗斯部分矿产和能源产地离主要消费地较远。铁路等交通网络把产地、工业城市和出海口联系起来。分析线路要把货运量、换装、地形、冬季条件与国土跨度联系起来。",'route','山内陆矿区 路铁路节点 城工业城市','资源地 运输网络 消费地','矿石货流示意'],
    ["port-hinterland-transfer","沿运输线路辨认港口的陆海衔接作用","海港连接陆地交通和海运航线。沿货物移动方向把起点、换装地点和终点连起来，可说明港口怎样服务内陆地区。",'route','城工厂 路铁路 城甲港 水乙港','内陆起点 陆运 换装 海运终点','陆海联运'],
    ["economic-stages","沿生活用品的来源区分农业工业和交通运输环节","从日常衣食住行追溯产品，先找原料来自哪里，再找加工环节和运输路线。一件商品往往牵涉多个经济部门。",'route','地植棉 地纺织 路外运 城商店','农业 工业 运输 商业','棉布流通'],
    ["rail-sights-itinerary","依据青藏铁路沿线示意图区分景点顺序和停车信息","图10.6并列铁路、湖泊和沿途景点，人物提出不同旅行愿望。",'route','站起点 水湖泊旁 山山口旁 站终点','已知车站 景观一 景观二 已知车站','沿线景物示意'],
    ["rail-corridor","按城市先后读懂高速铁路的联系","从铁路图上追踪城市之间的联系，既要看线路方向与经过的站点，还要查相应车次的停靠安排。",'route','城甲 城乙 城丙 城丁','北端 第二站 第三站 南端','高铁 · 由北向南'],
    ["air-network","利用航线和班次资料判断航空联系","航线图显示机场间的连接。判断某次出行是否可行，还要结合班次时间及转乘要求。",'route','城甲机场 城乙机场 城丙机场','起飞 中转 到达','航班联系 · 需另查班次'],
    ["cargo-network","从港口和机场的服务对象区分水运与航空","海港连接海上航线和陆地运输，机场承担航空运输。整理交通记录时应分别标明设施和运输方式。",'route','水海轮 地港口 路货车','水运 换装 公路运输','货物接驳'],
    ["interior-gateway","在陆路交通图上辨认新疆的对外联系","远离海洋与拥有陆上交通联系可以同时成立，读新疆区位应沿线路追踪口岸和境外连接地。",'route','城内陆城市 路陆路口岸 城邻国城市','货源 通关 对外联系','新疆口岸联系示意'],
    ["bay-area-cooperation","从地区分工和运输网络理解区域协作","珠江三角洲地区的城市可在研发、制造和运输等方面形成分工。识别协作需要说明各环节如何相互衔接。",'route','城甲城 城乙城 城丙城','设计 制造 港口外运','产业分工'],
    ["delta-tech-supply","追踪长三角研发服务沿交通网的联系","长三角的研发和市场优势可通过合作项目联系其他地区，交通图和业务记录能提供不同证据。",'route','城研发中心 路信息传送 地沿江工厂','软件设计 技术服务 生产应用','长三角企业协作示意'],
    ["gded7-upper-rail","借中欧班列线路解释区域联系","线路示意图把中欧班列经过的地区和经济联系放在一起。",'route','陆中国 路中欧班列 陆德国','亚洲 跨洲铁路 欧洲','陆路贸易联系'],
    ["gded8-upper-route","按途经顺序制作省级行政区地图名片","主题活动要求把历史路线与今天的行政区名称及简称对应。",'route','陆江西 陆福建 陆广东','赣 闽 粤','沿途简称'],
    ["adjacency-chain","沿省区连续路线检查是否跨过中间省区","按线路经过的顺序列出省区，每次跨越省界就更新所在省区。经过中间省区不代表起点和终点直接相邻。",'route','陆新疆 陆甘肃 陆陕西','跨界前 已跨一次 已跨两次','省级区域连续路线'],
    ["address-level","按地址中的行政区名称辨认省县乡不同层级","介绍家乡时，一条地址中可能出现省级、县级和乡级等多层地名。先读全称，再按所指区域范围由大到小整理。",'route','地海南省 地定安县 地某镇','省级 县级 乡级','所属层级 · 由大到小'],
    ["province-county-town","沿放大图追踪省县乡三级隶属关系","逐幅放大时要追踪被选中的区域。镇属于乡级，县属于县级，省属于省级，名称不能按图面大小排序。",'route','地山东省 地夏津县 地新盛店镇','省级 县级 乡级','三级定位 · 由大到小'],
    ["gded8-upper-tiers","按行政层级剔除重复统计的下级区域","行政区划介绍省级、县级和乡级等不同层次的管理范围。",'route','地湖南省 地长沙市 地长沙县','省级 地级 县级','统计层级 · 大到小'],
    ["china-provincial-units-abbreviations-and-administrative-seats","在政区图上对应省级行政区、简称和行政中心","我国有23个省、5个自治区、4个直辖市、2个特别行政区。认图时可先查省级边界和简称，再查行政中心的位置和名称。一个省级行政区可能有传统双简称，如四川的川与蜀、云南的云与滇，同一行政中心的名称也不等同于省名。可用政区图逐个核对下列「名称／简称／行政中心」索引。北京／京／北京、天津／津／天津、河北／冀／石家庄、山西／晋／太原、内蒙古／内蒙古／呼和浩特、辽宁／辽／沈阳、吉林／吉／长春、黑龙江／黑／哈尔滨、上海／沪／上海、江苏／苏／南京、浙江／浙／杭州、安徽／皖／合肥、福建／闽／福州、江西／赣／南昌、山东／鲁／济南、河南／豫／郑州、湖北／鄂／武汉、湖南／湘／长沙、广东／粤／广州、广西／桂／南宁、海南／琼／海口、重庆／渝／重庆、四川／川或蜀／成都、贵州／贵或黔／贵阳、云南／云或滇／昆明、西藏／藏／拉萨、陕西／陕或秦／西安、甘肃／甘或陇／兰州、青海／青／西宁、宁夏／宁／银川、新疆／新／乌鲁木齐、香港／港／香港、澳门／澳／澳门、台湾／台／台北。",'province',0],
    ["xiang8-upper-province-record-columns","从省级政区表核对名称简称和行政中心","对照表左右各含名称、简称、行政中心三列，同一条记录要沿对应行读取。",'province',1],
    ["gded8-upper-abbrev","把简称和行政中心放回正确的省级行","省级行政区表中全称、简称和行政中心有各自的列。",'province',2],
    ["province-category-audit","按同一层级汇总省级行政区类别并查漏","读全国政区图时，要同时核对类别和层级。省、自治区、直辖市与特别行政区同属省级，不能另把省内城市作为同级单位加入。",'inventory',0],
    ["xiang8-upper-provincial-categories","按同级行政区类别核算省级行政区总数","正文列出我国省级行政区的类型和数量，阅读栏举例说明简称的不同来历。",'inventory',1],
    ["delta-integration","从行政范围和跨界联系读长三角一体化","长江三角洲区域一体化的空间范围要按图例确定，进一步理解一体化还需观察区域之间的具体往来。",'inventory',2],
    ["bay-membership","核对粤港澳大湾区的成员范围与统计口径","大湾区包括香港、澳门和广东九市，整理区域资料时要核对城市名录，避免把广东全省重复计入。",'inventory',3],
    ["economic-belt-membership","按范围图识别长江经济带的省级成员","长江经济带范围图以省级行政区域为基本单元。判断是否位于经济带内，要按图例核对范围，还要区分干流沿线和经济带成员。",'inventory',4]
  ],{
    route,coast,
    waterway:q=>{
      const lanes=[
        ['马六甲海峡','马来半岛','苏门答腊岛','印度洋方向','南海方向'],
        ['巴拿马运河','北美洲','南美洲','太平洋','大西洋'],
        ['白令海峡','亚洲','北美洲','太平洋','北冰洋'],
        ['苏伊士运河','非洲','亚洲','地中海','红海']
      ],pool=q===1?[1,3]:q===0?[0,3]:[2,0];
      return ['沿水道读两端海域，横跨水道读两岸陆地。此为连通关系图，不表示方位。',[C('通道',pool.map(i=>lanes[i][0])),C('读图线',['沿水道','跨两岸'])],([n,k])=>{
        const [name,a,b,c,d]=lanes[pool[n]];
        return [board(sea)+path('M0 42Q177 22 140 99T0 157ZM360 42Q185 22 220 99T360 157Z',lime,forest,1.5)+
          (k?arrow(109,102,249,102,rose,3):arrow(180,43,180,159,ocean,4))+
          tag(78,78,a,144)+tag(282,78,b,144)+tag(180,22,c,144)+tag(180,178,d,144),
          name+'。'+(k?'两侧为'+a+'与'+b+'。':'两端联系'+c+'与'+d+'。'),'先分清观察方向。'];
      }];
    },
    shore:q=>{
      const labels=['海峡','海湾','边缘海','大陆与岛','半岛与群岛','陆地接壤'],ix=[0,2,3,4,5][q],opts=[ix,[1,0,4,3,3][q]];
      const notes=['两端开口的狭窄水道','海水向陆地内部伸入','陆缘与外侧岛链之间','岛屿被海水环绕','半岛一端连着大陆','陆地连续且有共同界线'];
      return ['切换海岸形态，沿标记检查水域是否相通、陆地是否相连。均为虚构草图。',[C('岸型',opts.map(i=>labels[i])),C('标记',['岸线','连通证据'])],([n,k])=>{
        const i=opts[n],pen=i===4;
        return [board(sea)+path(i<=1?'M0 0H135Q188 96 116 200H0Z':'M0 0H111L142 45L103 89L137 147L99 200H0Z',lime,forest,1.5)+
          [path('M360 0H232Q166 99 241 200H360Z',leaf),path('M50 0H328V57L202 37L119 48Z M80 190L117 136L264 165H360V200H80Z',lime),
          repeat(5,j=>oval(243+14*sin(j*45),24+j*35,12,13,lime)),
          oval(232,105,39,52,lime,forest,2),path('M89 34Q174 21 221 80T129 75Z',lime)+repeat(5,j=>oval(178+34*j,142+16*cos(47*j),14,11,lime)),
          path('M111 0H360V200H99L137 147L103 89L142 45Z',sand)+path('M111 0L142 45L103 89L137 147L99 200','none',rose,3)][i]+
          (k?[arrow(178,31,171,159),arrow(309,106,163,108),arrow(244,106,161,99),arrow(139,99,187,99),arrow(61,51,194,69),arrow(75,74,121,74)][i]:'')+
          tag(180,179,k?notes[i]:labels[i],275),labels[i]+'。'+(k?notes[i]+'。':'先辨认绿色陆地和蓝色水域。')];
      }];
    },
    polar:()=>['把视线移到两极附近。切换中心和外围，对照海陆排列，海冰不等于陆地。',[C('中心',['北极','南极']),C('关注',['中心','外围'])],([n,k])=>[
      board()+dot(110,100,88,n?sea:lime,ocean,2)+path('M52 78L93 45L135 39L177 91L142 148L69 153L44 107Z',n?lime:sea)+
      dot(110,100,k?75:31,'none',rose,3)+pin(110,100)+tag(273,68,n?'南极附近':'北极附近',150)+tag(273,122,k===n?'海洋为主':'陆地为主',150,mint),
      (n?'南极大陆':'北冰洋')+'居中，'+(k?'外围':'中心')+(k===n?'主要为海洋。':'主要为陆地。')]],
    fishery:()=>['以杭州湾为参照，按北纬约 30° 和湾东两个条件筛选候选点。坐标只示意。',[C('方位',['湾西','湾东']),R('北纬',28,32,31,'°')],([n,k])=>[
      board(sea)+path('M0 0H165L146 60L54 98L135 108L167 200H0Z',lime)+frame(37,26,292,148,4,4)+
      repeat(5,i=>words(19,31+37*i,32-i+'°',36,night,12))+tag(101,80,'杭州湾',88)+line(37,100,329,100,paper,2,'4 4')+
      pin(n?250:43,100-(k-30)*37)+compass(321,36,0),
      '点在杭州湾以'+(n?'东':'西')+'约 '+k+'°N，'+(n&&k===30?'符合示例两项条件。':'仍需核对参照条件。')]],
    inset:()=>['换选主图与插图，独立调节小窗倍率。这里画图框和区位标记，不绘疆界。',[C('位置',['相连本土','阿拉斯加','夏威夷']),C('插图倍率',['原大小','较大'])],([n,k])=>[
      board(wash)+panel(17,14,326,89)+tag(180,42,'美国相连本土',183,n===0?peach:mint)+words(180,84,'太平洋 ← 西　东 → 大西洋',304)+
      repeat(2,i=>tap(0,i+1,panel(17+i*169,110,157,77,n===i+1?peach:paper)+dot(45+i*169,145,k?17:9,i?teal:blue)+words(115+i*168,151,i?'夏威夷':'阿拉斯加',91))),
      ['相连本土位于北美洲。','阿拉斯加在北美洲西北部。','夏威夷在太平洋中。'][n]+(k?'只放大了插图标记。':'两幅小窗独立。'),'不能按插图在纸面的位置推算相互距离。']],
    area:(a,b,start,q)=>['一百格都代表相同面积。拖动'+a+'所占份数，比较分界与多数。',[R(a,0,100,start,'份'),C('标记',['分量','过半线'])],([n,k])=>[
      board()+repeat(100,i=>rect(17+(i%10)*15,6+Math.floor(i/10)*15,14,14,i<n?q===1?blue:leaf:q===1?leaf:blue,1))+
      (k?line(13,80.5,169,80.5,rose,3):'')+tag(261,49,a+' '+n+'%',163,q===1?sky:mint)+tag(261,93,b+' '+(100-n)+'%',163,q===1?mint:sky)+words(261,140,'相差 '+Math.abs(100-2*n)+' 份',167)+track(0,n,100),
      n===50?'两者各半。':(n>50?a:b)+'占多数。'+(q===0?(n&&n<100?'两半球都有分布。':'只在一个半球。'):'差值为 '+Math.abs(100-2*n)+' 个百分点。')]],
    province:q=>{
      const pairs=[['广西壮族自治区','桂','南宁'],['湖南省','湘','长沙'],['广东省','粤','广州']];
      return ['切换地图注记字段，试着把错误拼接的行政中心移回所属行。',[C('地区',pairs.map(r=>r[0]),q),C('配对',['原表','中心错移一行']),C('注记',['简称','行政中心'])],([n,k,h])=>[
        head(h?'双圈点 · 行政中心':'区域注记 · 简称')+repeat(3,i=>tap(0,i,rect(12,45+50*i,336,44,i===n?mint:paper,8)+words(107,73+50*i,pairs[i][0],174)+
          (h?dot(212,67+50*i,8,paper,rose,2)+dot(212,67+50*i,4,rose):'')+words(274,73+50*i,h?pairs[(i+k)%3][2]:pairs[i][1],110))),
        pairs[n][0]+'显示'+(h?pairs[(n+k)%3][2]:pairs[n][1])+'。'+(k?'行政中心列有错行。':'各字段同一行。'),'正确记录为'+pairs[n].join('、')+'。']];
    },
    inventory:q=>{
      const rows=[['省','自治区','直辖市','特别行政区'],['省','自治区','直辖市','特别行政区'],['上海','江苏','浙江','安徽'],['广东九市','香港','澳门'],['上游','中游','下游']][q];
      const count=[[23,5,4,2],[23,5,4,2],[1,1,1,1],[9,1,1],[4,3,4]][q],notes=['','', '按省级地区汇总。','九市与两个特别行政区分别计。','分组示意为川渝云贵、鄂湘赣、沪苏浙皖。'];
      return ['按资料分组逐行核对。移除一个类别，再比较总数。'+notes[q],[C('检查行',rows),C('范围',['全计','漏掉此行'],q===0?1:0)],([n,k])=>{
        const sum=count.reduce((a,b)=>a+b)-k*count[n];
        return [head('当前合计 · '+sum)+repeat(rows.length,i=>tap(0,i,rect(10,44+38*i,340,34,i===n?mint:paper,5)+words(67,66+38*i,rows[i],110)+
          repeat(count[i],j=>dot(132+8*j,61+38*i,3.4,k&&i===n?fog:teal))+words(330,67+38*i,k&&i===n?0:count[i],32))),
          (k?'漏计':'已计入')+rows[n]+' '+count[n]+' 项，当前总计 '+sum+' 项。',notes[q]];
      }];
    }
  });
  const mark=(code,x,y,s=1)=>place(x,y,({
    O:dot(0,0,11,paper,ink,2)+dot(0,0,6,'none',ink,2),o:dot(0,0,6,ink),c:dot(0,0,9,ivory,ink,2),
    s:rect(-11,-11,22,22,forest,1),t:path('M-12 9L0 -12L12 9Z',blue),
    p:oval(0,0,21,11,sea,blue),e:rect(-22,-10,44,20,mint,3,teal),
    r:line(-22,0,22,0,ink,4),d:line(-22,0,22,0,ink,3,'6 4'),
    b:line(-22,0,22,0,blue,4),w:line(-22,0,22,0,blue,3,'6 4'),a:line(-22,0,22,0,rose,2,'11 4 2 4'),
    f:line(-22,0,22,0,ink,3)+repeat(6,i=>line(-20+8*i,-6,-20+8*i,6,ink,2)),
    B:dot(0,0,9,slate),R:dot(0,0,9,rose),G:dot(0,0,9,forest),
    l:line(0,15,0,-10,ochre,2)+repeat(3,i=>repeat(2,j=>place(0,8-i*8,oval(0,-7,3,7,gold,ochre),1,j?44:-44))),
    h:dot(-10,-6,7,'none',ochre,3)+dot(10,-6,7,'none',ochre,3)+oval(0,2,10,14,ivory,earth)+dot(-4,0,2,ink)+dot(4,0,2,ink),
    u:repeat(3,i=>rect(-10+7*i,-14,6,28,teal,1,forest))+line(-10,0,11,0,paper,1),
    y:repeat(3,i=>path('M-15 '+(-12+i*5)+'Q0 '+(5+i*5)+' 15 '+(-11+i*5),'none',gold,4))
  })[code],s);
  const legend=(series,note)=>{
    const rows=series.split(' '),names=rows.map(r=>r.slice(1)),p=names.length;
    return ['点地图方格，再在右栏选一个图例比对。核对形状、颜色和线型。'+note,[C('图块',['甲','乙','丙']),C('图例',names)],([n,k],show)=>{
      const match=(n+1)%p===k;
      return [board(wash)+frame(16,16,152,168,3,3)+repeat(3,i=>{
        const x=[60,118,65][i],y=39+56*i;
        return tap(0,i,rect(x-33,y-22,66,45,i===n?peach:paper,8,i===n?rose:fog,1.6)+mark(rows[(i+1)%p][0],x,y)+words(i===1?64:122,y+5,label(i),31));
      })+repeat(p,i=>tap(1,i,rect(183,14+56*i,164,49,i===k?(show?match?mint:peach:sand):paper,7)+mark(rows[i][0],215,39+56*i,.8)+words(289,44+56*i,names[i],108))),
      '图块'+label(n)+'，当前选择'+names[k]+'。',label(n)+'应读作'+names[(n+1)%p]+'，'+(match?'配对相符。':'请再对照图例。')];
    }];
  };
  const grade=(unit,limits,start,step,shape='面')=>{
    const [a,b]=limits,top=b*2;
    const gradeOf=v=>v<a?0:v<b?1:2,range=i=>['不足 '+a,a+' 至不足 '+b,b+' 及以上'][i];
    return ['用本图规则分成三档。移动甲值或乙值，核对同档是否说明实际值相同。单位为'+unit+'。',[R('甲值',0,top,start,unit,step),R('乙值',0,top,a,unit,step)],([n,k])=>{
      const g=gradeOf(n),h=gradeOf(k);
      return [split('甲 · '+n,'乙 · '+k)+[g,h].map((j,i)=>{
        const x=91+178*i,c=[mint,teal,ocean][j];
        return (shape==='点'?dot(x,89,14+13*j,c,ink,1.5):place(x,91,path('M-56 -21L-12 -34L57 -29L63 16L-21 35L-60 9Z',c,ink)))+
          words(x,146,range(j),159,ocean);
      }).join('')+track(0,n,top),
      '甲'+range(g)+'，乙'+range(h)+'，单位为'+unit+'。'+(g===h?'同档。':'不同档。'),'同档仅说明落在同一区间，不能据此判断两者相等。'];
    }];
  };
  const mapLayers=[
    ['政区','省界和中心','省级范围'],['地形','山地与平原','海拔与起伏'],['农业','耕作和牧业','生产活动'],['城市交通','铁路和车站','线路位置'],
    ['干旱影响','干旱影响区','影响范围'],['滑坡泥石流','山地灾害点','灾害分布'],['气温','七月均温','℃'],['降水','年降水量','毫米'],
    ['县域位置','县在省中的位置','大致方位'],['全区位置','研究区方位','区域定位'],['走廊规划','线路设想','规划方向'],['产业','工业城市','工业区位']
  ];
  const layers=(pool,start=0)=>{
    const names=pool.map(i=>mapLayers[i][0]);
    return ['选择一张主题图，再叠加第二层。教学格网使用相同定位框，颜色按各自图例解释。',[C('底图',names,start),C('叠加',['无',...names])],([n,k])=>{
      const a=pool[n],b=pool[k-1],paint=i=>[
        path('M128 13L95 54L152 91L114 153','none',ink,2)+mark('O',59,61),
        peak(68,98,1.05)+peak(142,126,1.2)+peak(201,76,.72),
        mark('h',68,86,1.6)+mark('l',171,65,1.36)+mark('l',144,125),
        path('M33 110L94 73L174 98L242 37','none',night,4)+mark('t',94,73)+mark('t',174,98),
        fade(.8,oval(167,84,65,41,orange))+mark('R',125,73),
        [[70,78],[148,106],[190,73],[205,60],[45,139]].map(([x,y])=>mark('R',x,y,.75)).join(''),
        fade(.76,repeat(4,i=>rect(28,17+32*i,205,32,[sea,lime,gold,orange][i],1))),
        repeat(3,i=>place(35,38+i*38,path('M0 13Q103 -24 198 0','none',blue,3))),
        rect(141,47,46,53,sand,1,rose,2)+pin(165,72),
        rect(155,25,74,52,sand,1,rose,2)+pin(189,49),
        line(40,94,239,47,rose,4,'7 5'),
        mark('o',112,59)+mark('o',96,91)+mark('o',192,65)
      ][i];
      return [board(wash)+rect(15,10,235,146,mint,4)+frame(15,10,235,146,6,4)+paint(a)+(k?fade(.8,paint(b)):'')+
        compass(305,43,0)+tag(304,94,names[n],100)+(k?tag(304,131,names[k-1],100,peach):'')+choose(names,n,0),
        mapLayers[a][1]+'反映'+mapLayers[a][2]+'。'+(k?'对照'+mapLayers[b][1]+'，读'+mapLayers[b][2]+'。':'只显示一个图层。'),'先看图题与范围，再读图例。空间重合还不能证明因果关系。'];
    }];
  };
  register([
    ["separate-monitoring-status-from-a-measured-environmental-value","按监测图例区分停产、未超标和超标","同一张图可能同时编码运行状态和监测结果。题目问的是有监测结果的在产点位时，不能把停产点当成读数未超标。",'legend','G未超标 B停产 R超标','灰色专门表示运行状态。'],
    ["match-product-symbols-to-the-area-that-was-actually-mapped","核对台湾岛农矿产品图的图例和标记范围","图8.46用不同符号表示主要农矿产品，并配有逐项图例，图旁文字另述西部平原的作物。",'legend','u甘蔗 y香蕉 o矿点','图标只表示主要分布。'],
    ["map-key-two-sheets","用常用地图图例核对政区图与地形图的不同符号","读卷末地图时，先在图例里查点、线、面各表示什么。政区界线与海拔色带含义不同，同一种颜色也不能跨图直接套用。",'legend','O省级行政中心 o一般城市 a省界','不要套用地形图色带。'],
    ["legend-symbol-matching","按图例区分河流符号和交通线符号","附录将常年河、时令河、铁路和公路等符号放在同一表里。",'legend','b常年河 w时令河 f铁路','特别留意蓝色虚实变化。'],
    ["farming-pattern","用农业图例比较两地主要农业活动","农业分布图上的符号代表不同农业活动。认清图例，再用区域内出现的主要符号概括分布。",'legend','l种植业 h畜牧业','本图只给主要活动。'],
    ["beijing-zones","用规划图例辨认北京不同功能区及其空间关系","阅读城市空间规划图时，需要把图例中的功能说明同区域位置相对应。规划年限能帮助区分规划意图和现状。",'legend','e生态涵养区 O副中心','点位与范围分开读。'],
    ["atlas-legend","用本册图例区分点状线状和面状要素","地图图例说明符号含义。读居民点、道路和湖泊时，还要区分代表地点的记号与表示范围的色块。",'legend','o居民点 r道路 p湖泊','点、线、面各有含义。'],
    ["atlas-legend-readback","查常用图例时同时核对形状、线型和注记","图例说明地图符号的含义。相似的点状、线状图例要比较细部，同一对象在不同地图上的符号应以当图说明为准。",'legend','O行政中心 c一般城市 o居民点','注意圆心和内圈。'],
    ["gded8-upper-legend","按图例选择表示地点与线路的符号","常用地图图例附录把不同地理要素和相应符号逐项并列。",'legend','b河流 r公路 t车站','线条颜色按本图为准。'],
    ["gded7-upper-legend","对照图例与注记找出车站","图例一栏说明地图中符号、线条和文字能表达不同信息。",'legend','t车站 s公园 r公路','查找标记与注记的对应。'],
    ["beijing-plan-legend","用图例区分北京现有设施与规划设想","一张图同时表达现状和设想时，要用能区分两者的符号并注明年份。设想不能当作已建成的设施。",'legend','r现有道路 d设想道路','设想线不表示道路已建成。'],
    ["label-a-water-transfer-line-with-its-map-status-and-edition-date","按调水图线式区分已建线路与规划线路","第8页图G以不同箭线分别表示已建成和规划中的调水线路。正文给出历史节点，题目把判断限定在该页的记载或虚构地图。",'legend','b已建调水线 w规划调水线','这里只比较线路状态。'],
    ["rail-plan-stage","区分高速铁路规划线路和已开通线路","规划图说明线路布局设想，列车时刻表和开通公告记录具体服务。说明交通变化时应保留年份，不能把规划图上的线全部计作已开通里程。",'legend','r已通车 d规划铁路','规划线路另查开通资料。'],
    ["xiang8-upper-map-border-symbols","分辨中国政区图中的国界与省级界线","全国政区图通过图例和不同线型表示多级界线，图上还标注主要城市。",'legend','r国界 a省界 O省级行政中心','本图只用符号样块。'],
    ["point-line-key","分清行政中心点符号和省界线符号","点符号标出行政中心所在位置，线符号表示区域分界。判断前要先查这幅图的图例。",'legend','O省级行政中心 a省界 c城市','双圈标位置，点划线标范围。'],
    ["shade-hypsometric-bands-by-legend-instead-of-assigning-one-height-to-a-color","按图例给海拔分级设色","分层设色图用一个颜色表示一个高度范围，色带还需要与这张图的图例一起解释。",'grade','米',[600,800],620,20],
    ["gded7-upper-colors","按海拔区间核对地形图的设色","课文以地形示意图和分层设色图表现高低差别。",'grade','米',[200,500],450,10],
    ["income-shading-bounds","按人均指标分级设色图限定国家间比较","图7.19用分级图例显示亚洲各国同年人均国内生产总值。",'grade','元/人',[5000,10000],7500,100],
    ["industry-scale","依照工业图的等级图例读取数值区间","地图用等级符号表达工业规模时，符号只能确定所处档次。比较工业中心还需认准指标和单位。",'grade','亿元',[50,100],80,1,'点'],
    ["xiang8-upper-settlement-density-legend","依人口密度分级图例判别区域疏密","人口分布图把每平方千米的人口划为若干等级，用不同颜色展示区域差异。",'grade','人/km²',[10,501],500,1],
    ["water-per-person-legend","按年份和图例比较地区人均水资源量","先看图名中的年份和“人均”，再从图例读取等级。人均量由总量除以人口得到，只知道等级，不能直接判断两地总量大小。",'grade','m³/人',[500,1000],400,10],
    ["gded7-upper-layers","围绕不同出行需求选择地图类型","地图应用活动要求根据生活任务选择合适的地图。",'layers',[0,1,3]],
    ["gded8-upper-hazards","按图名和图例分开读取两类灾害分布","气象与地质灾害分布图并列展示了不同的空间格局。",'layers',[4,5,1]],
    ["regional-planning-purpose","根据研究目的选择自然区划或农业区划","不同区划服务不同问题，综合自然区划侧重自然环境差异，农业区划还关注农业生产的分布和条件。",'layers',[1,2,0]],
    ["climate-key-period","将气温和降水读数还原到对应时段","图名标出统计时段，图例给出指标和单位。七月平均气温用摄氏度表示，年降水量用毫米表示。",'layers',[6,7]],
    ["sequence-national-inset-boundary-and-terrain-by-location-question","按定位问题依次读全国插图、范围图和地形图","本页阅读示范依次查图6-4、图6-3和图6-8，并用图6-5、图6-6对照绝对位置和相对位置。",'layers',[9,0,1]],
    ["terrain-overlap","对读地形图与滑坡泥石流分布图","灾害分布图的色块表示一定范围。把分布范围同地形图对照，可发现与地势起伏之间的空间联系。",'layers',[5,1,7]],
    ["county-inset","把泰宁县在福建省的位置同县域地形图配合使用","区域位置小图适合说明县域在省内的位置，县域详图则可查看山地、河流及景点的分布。",'layers',[8,1]],
    ["qinghai-tibet-rail-route","从铁路线路图和沿途条件辨认高原交通难题","读青藏铁路示意图，先核对西宁和拉萨两个端点，再结合高寒、冻土及生态环境资料说明沿线建设条件。",'layers',[3,1,6]],
    ["distinguish-map-line-symbol-stroke-from-real-road-width","区分线状地图符号的笔画和道路实宽","地图上某条线可以只表示一条路的位置和类别。若道路以中心线符号表示，线的笔画可能为了清晰而加粗；只有明确标出的边界间距或宽度数据才支持路宽判断。",'weight'],
    ["compare-two-year-urban-class-maps-with-common-thresholds","对齐1985年和2020年城市分布图的分级再比较","图8.20为2020年城市分布，上一页图8.19提供1985年地图，两图以人口区间给城市分级。",'cities',0],
    ["compare-settlement-symbol-classes-on-matched-chengdu-chongqing-maps","按匹配图例比较成渝两期城镇增点与等级跃迁","图8-2-15用两期城镇分布图和统一的城镇人口符号范围对照成渝城市群。",'cities',1],
    ["population-dots","按人口点图的图例估读人口分布","人口点图上，一个点代表一定数量的人。比较点的疏密要选择相同面积，并注意区分人口点与城市符号。",'densityDots'],
    ["separate-province-share-shading-from-threshold-city-points","同时读工业增加值的省域设色和城市门槛点","省域底色表示省级工业增加值占全国的比重，城市点按一个绝对额门槛标注。两种符号的指标和空间范围不同，资料暂缺的地区另看图注。",'dots',0],
    ["pep-seven-upper-index-key","区分发展指数的色阶与无资料地区","图6.1以颜色分组表达特定年份的人类发展指数，并单列无资料地区。读图时不能将缺测当成零值。",'dots',1],
    ["gded7-upper-shade","依据图例限定发展水平分布图的结论","分布图用不同标记呈现主要发达国家和地区。",'dots',2],
    ["gded8-upper-protection","用图斑资料说明耕地保护对象","永久基本农田资料举出生产基地和高标准农田等例子。",'overlap',0],
    ["compare-matched-satellite-image-footprints-before-judging-local-change","用同一河段的两期影像判读可见变化","比较同一地点前后变化，必须先对准位置和范围。影像显示的地物外观可以核查，水质浓度或变化原因需要另找相应的观测。",'overlap',1],
    ["plate-boundaries-earthquake-volcano-patterns-evidence","叠读板块边界与地震火山分布","多处世界火山和地震集中在板块交界附近，板块相互运动使部分边界出现地震、火山活动。不同边界的具体表现有差异，板块内部也可出现地震或火山。判断分布规律时，先把地图的定位范围和统计时段对齐。",'overlap',2],
    ["gded7-upper-belts","叠读板块边界与地震分布带","教材说明板块交界地带与地壳活动密集区的联系。",'overlap',3],
    ["shared-border-segment","用共同边界判断省区邻接","在同一级政区图中，沿两区共有的一段省界判断邻接。国界、省界和图框要分别查图例。",'overlap',4],
    ["boundary-and-transition","区分明确的行政界线与自然过渡带","行政界线有明确范围，许多自然现象却逐渐过渡。图上画成线，并不意味着线两侧的景观会突然改变。",'overlap',5],
    ["compare-ground-level-and-overhead-views-for-what-they-reveal-about-a-courtyard","用近景和俯瞰各自能看见的部分核对院落空间","图4-15、4-16给同类型地坑院的近景与俯瞰，一个视角侧重局部面和通道，另一个侧重院落平面轮廓与位置关系。",'yard'],
    ["pep-seven-upper-drift-time","按距今年代排列大陆分离的示意图","演化图给出距今两亿年、六千五百万年与现在的大陆位置。距今年数越大，代表的时刻越早。",'drift',0],
    ["pep-seven-upper-rock-and-fossil","交叉核对地层延伸与化石分布","图3.24与图3.25从地层和古生物两方面提供线索。比较大陆拼合方案时，两类证据都要能解释。",'drift',1],
    ["pep-seven-upper-sea-trend","用海域宽度变化检验板块运动假设","图3.29在一幅图上标示红海与地中海，旁注区分已有的宽度观测和很久以后的推测。",'drift',2],
    ["infer-approaching-or-separating-plate-motion-from-arrows-on-both-sides","从边界两侧箭头的相对关系判断板块靠近或分离","六大板块图标边界和运动方向，辅以板块间张裂或碰撞的概念解释。",'motion',0],
    ["gded7-upper-arrows","沿板块边界比较两侧运动箭头","板块示意图用相邻区域的运动方向引出地壳活动。",'motion',1],
    ["plate-boundary-evidence","依据交界线两侧的标注辨认板块","板块名称标在区域内部，界线标出两个板块的接触位置。判断交界要分别读线两侧的名称。",'motion',2],
    ["gded7-upper-fossil","用海生动物化石推断古地理环境","喜马拉雅山脉的鱼龙化石引出海陆变化问题。",'fossil',0],
    ["pep-seven-upper-coastal-change","分辨旧陆地遗迹与人工造地的证据","图3.19展示海底古森林和古河道，图3.20给出荷兰围海造陆资料。两组证据的变化方向不同。",'fossil',1]
  ],{
    legend,grade,layers,
    weight:()=>['把中心线符号画粗，再展开实测路幅。改变符号笔画，检查哪一项会改变。',[R('笔画',1,8,4,'px'),C('图层',['符号','测量值'])],([n,k])=>[
      split('图例笔画','实地断面')+line(28,105,153,105,ink,n)+repeat(7,i=>line(34+i*19,94,34+i*19,116,ink,2))+
      (k?rect(198,68,142,73,slate,2)+line(198,104,340,104,paper,2,'6 4')+tag(268,152,'宽 8 m',110):tag(267,107,'未提供',125))+track(0,n-1,7),
      '笔画 '+n+' px。'+(k?'实测道路宽 8 m。':'未给道路边界或实测宽度。')]],
    cities:q=>['两图城市位置相同。改变后期统计口径或城市记录，再检查符号大小和新增点。虚构示例不代表实际年份统计。',[C('后期图',['同级别','升一级','新增一处'],q?2:1),C('分级',['相同','后期改分档'])],([n,k])=>[
      split(q?'前期示意':'1985 · 模拟',q?'后期示意':'2020 · 模拟')+repeat(2,i=>place(91+178*i,107,
        frame(-72,-56,144,110,4,3)+dot(-14,5,12+(i&&n===1?8:0),teal,ocean,1)+dot(38,-30,7,clay)+(i&&n===2?dot(-48,-29,7,clay):'')+
        words(0,72,i&&k?'口径乙':'口径甲',143))),
      ['两期符号相同。','后期原位置的圆变大。','后期多一个点。'][n]+(k?'分档已变，先恢复同一标准。':'分级可比。'),'新增点、大圆替代小圆与实际人口变化量须分别核对。']],
    densityDots:()=>['点数与每点代表人数是两个变量。切换两种图例，调整同格点数。',[R('点数',0,20,6,'点'),C('一个点',['5000 人','1 万人'])],([n,k])=>[
      board(mint)+frame(19,18,202,130,2,2)+repeat(n,i=>dot(39+i%5*39,34+31*Math.floor(i/5),6,ocean))+
      tag(288,50,'1 点',109)+tag(288,96,k?'1 万人':'5000 人',111)+track(0,n,20),
      '估算 '+n+' × '+(k?10000:5000)+' = '+(k?10000:5000)*n+' 人。','点图可估总量，点的位置未必是单个居民的精确住址。']],
    dots:q=>['分层读取底色和点状标记。分别移除两种信息，找出哪项结论失去证据。',[C('底色',['有分级','未提供']),C('点层',['展示','隐藏'])],([n,k])=>[
      split('示例甲','示例乙')+repeat(2,i=>place(91+178*i,103,rect(-69,-52,138,101,i&&n?paper:i?forest:mint,8,slate,1)+
        (k?'':repeat(i+1,j=>dot(-29+j*47,9-22*j,9,gold,ink,1.5)))+
        words(0,73,i&&n?'无底色资料':i?'深色档':'浅色档',154))),
      ['底色读区域增加值档，点读达到门槛的城市。','底色表示指数等级，点仅供定位。','点状标记仅表示所选对象。'][q]+(n?'乙缺少底色资料。':'两侧有底色。')+(k?'点层已隐藏。':'点层可见。'),
      '无资料不等于统计值为零，未标出也不等于不存在。']],
    overlap:q=>{
      const title=['保护区与耕地','同段河岸 · 两期模拟','震中与板块边界','震中与板块边界','相邻区域的共同边','明确界线与自然过渡'][q],quake=q===2||q===3;
      return ['拖动叠加层，让两个十字锚点重合，再比较原范围和新范围。',[R('横向偏移',-3,3,q%2?2:-2,'格'),C('叠加层',['显示','隐藏'])],([n,k])=>{
        const dx=n*16,cross=(x,y,c)=>line(x-7,y,x+7,y,c,2)+line(x,y-7,x,y+7,c,2);
        const ridge='M133 40L178 62L157 95L207 118L177 152',water='M117 46Q203 60 167 98T187 146';
        const upper=quake?[[140,45],[172,68],[161,89],[175,106],[197,119],[183,143],[95,84]].map(([x,y])=>dot(x,y,4,rose)).join(''):[
          rect(147,67,89,61,'none',2,rose,3),path('M117 46Q203 60 185 98T187 146','none',ocean,3),'','',
          rect(181,62,83,72,'none',0,rose,3),repeat(9,i=>fade(.1+.09*i,rect(115+14*i,55,14,85,forest,0)))][q];
        const lower=quake?path(ridge,'none',ochre,3):[rect(96,57,83,62,sand,2),path(water,'none',sea,15),'','',rect(98,62,83,72,sand,0),line(180,53,180,143,rose,3)][q];
        return [head(title)+frame(20,39,320,115,20,5)+lower+cross(87,137,ocean)+(k?'':place(dx,0,upper+cross(87,137,rose)))+track(0,n+3,6),
          k?'仅保留下层。':n?'十字偏移 '+Math.abs(n)+' 格，暂不可比较。':['红框范围与耕地局部相交。','同段河岸中部线形有变化。','部分点沿边界聚集，也有远离的点。','震中有一部分靠近边界。','两区域共用一段边。','行政线明确，色带逐渐变化。'][q],
          '十字对齐后仍需核实图层范围和时间。'];
      }];
    },
    yard:()=>['从上方看院落平面，从正面看入口与外墙。调整院门宽度，对照两种视角。',[R('门宽',1,4,2,'格'),C('视角',['俯瞰','正面'])],([n,k])=>[
      board(sky)+(k?rect(0,117,360,35,leaf,1)+rect(45,51,270,86,ivory,0)+path('M26 51L78 17H282L334 51Z',clay)+rect(180-20*n,72,n*40,65,earth,1):
        rect(45,13,270,126,ivory,1,slate,4)+rect(180-n*20,129,n*40,21,sky,0)+rect(88,30,140,54,clay,1)+tree(273,99))+
      line(180-n*20,142,180+n*20,142,rose,3)+track(0,n-1,3),
      '同一院门宽 '+n+' 格。'+(k?'正面能看门洞和屋檐。':'俯瞰可见院内平面与入口。')]],
    drift:q=>['切换相对时代，核对海域宽度。地层带和同类化石来自假想样例，不表示真实大陆轮廓。',[C('阶段',q===0?['距今2亿年','距今6500万年','今天']:['早期','中期','后期'],q===1?0:1),C('线索',['地层','同类化石','宽度'])],([n,k])=>{
      const w=n*42;
      return [board(sea)+repeat(2,i=>place(180+(i?1:-1)*(w/2+55),96,
        rect(-55,-69,110,136,lime,0)+
        (k===0?repeat(3,j=>rect(-55,-32+j*28,110,15,[sand,clay,slate][j],0)):k===1?repeat(3,j=>dot(-30+j*29,12+(-1)**j*20,9,earth)+dot(-30+j*29,12+(-1)**j*20,5,sand)):'')))+
        (k===2?line(180-w/2,96,180+w/2,96,rose,4):'')+tag(180,181,k===2?'间隙 '+n*2+' 格':['同层岩带','同类化石'][k],179),
        '两块之间相距 '+n*2+' 示意格。'+['对照多层相接处。','两侧有同类化石。','同一对标记测量间距。'][k],
        '图中距离仅为演示。先后变化还需可靠年代和独立证据。'];
    }],
    motion:q=>['控制界线两侧箭头，比较相对运动。箭头长度表示同一时段的位移格数。',[C('左侧',['向右','向左']),C('右侧',['向左','向右'],q===1?1:0),R('右侧速度',1,3,2,'格')],([a,b,r])=>{
      const l=a?-2:2,t=b?r:-r,d=t-l;
      return [head('板块相对运动 · 俯视')+rect(13,41,167,111,sand,0)+rect(180,41,167,111,mint,0)+line(180,41,180,152,rose,3)+
        arrow(95,111,95+21*l,111,earth,4)+arrow(260,111,260+21*t,111,forest,4)+
        tag(95,66,q===2?'亚欧板块':'甲',144)+tag(260,66,q===2?'印度洋板块':'乙',144)+track(2,r-1,2),
        '两侧标记间距'+(!d?'保持不变。':(d>0?'增加 ':'缩短 ')+Math.abs(d)+' 格。'),
        '这里只看垂直界线方向的相对位移，箭头是试验条件，并非实测速度。'];
    }],
    fossil:q=>['切换岩层的早期与晚期位置。观察证据相对海平面的变化，另查沉积物与工程记录。',[C('证据',q?['古森林','人工填土']:['海生化石','古森林']),C('时段',['早期','晚期'],1)],([n,k])=>{
      const i=n+q,y=(i===1?k:1-k)?139:72;
      return [board(sky)+rect(0,94,360,106,sea,0)+path('M0 175L62 '+y+'H289L360 188V200H0Z',sand)+
        (i===1?repeat(5,j=>tree(85+49*j,y,k?.54:1)):i===0?repeat(4,j=>oval(109+46*j,y+7,12,6,clay)):k?rect(66,72,223,69,slate,0)+house(147,71):'')+
        line(0,94,360,94,blue,2,'6 3')+tag(180,177,['原生海生化石层','原地森林记录','工程填筑记录'][i],210),
        '标记地表在海面'+(y<94?'以上。':'以下。')+['核对原生层位。','核实树木是否原地生长。','再查工程档案。'][i],'仅凭相对位置变化，不能区分地壳和海面各自的变化量。'];
    }]
  });
  const sum=a=>a.reduce((u,v)=>u+v,0),indices=n=>Array.from({length:n},(_,i)=>i);
  const climate=[
    ['温带季风示例',[-8,-5,2,10,17,22,24,23,17,10,2,-5],[4,7,15,24,38,80,130,90,41,25,16,8]],
    ['沿海温和示例',[3,5,8,12,16,20,23,22,19,13,8,4],[51,48,55,49,52,54,51,43,50,55,45,47]],
    ['夏干型',[9,11,13,16,21,25,29,28,24,19,14,10],[110,96,75,45,23,8,3,4,13,55,84,115]],
    ['雨林型',[26,26,27,27,27,27,26,27,27,27,26,26],[198,182,207,193,177,199,185,176,186,205,224,210]],
    ['热带季风示例',[22,24,26,29,31,30,28,28,27,25,24,22],[5,8,13,24,69,172,230,210,189,83,25,8]],
    ['内陆示例',[-12,-8,2,9,16,20,22,20,14,6,-4,-10],[17,15,20,24,48,120,180,150,46,21,18,9]],
    ['均分雨量',[-8,-5,2,10,17,22,24,23,17,10,2,-5],Array(12).fill(50)],
    ['集中雨量',[-8,-5,2,10,17,22,24,23,17,10,2,-5],[5,7,10,15,25,90,162,131,89,40,18,8]]
  ];
  const climateGoals={
    peak:'对齐两条读数，分辨最高温与最多雨的月份。',sum:'拖到年末，逐月累计降水。',range:'找月平均气温极值，比较年较差。',season:'沿最热月向下对到降水柱，比较冷暖和干湿的季节。',
    duration:'把达到 80 mm 的月份作为本次比较口径，分辨峰值和持续月数。',missing:'只提供温度曲线，试着判断能记录哪些数据。',
    summer:'拖到八月，对照六月至八月累计值。',shift:'切换两个雨季开始时间不同的模拟年份，核对连续降水。',cold:'对比最冷月和降水分配。'
  };
  const climateChart=(goal,a,b,initial=6)=>{
    const pair=[a,b],missing=goal==='missing';
    return ['两组教学模拟站。'+climateGoals[goal],[C('样例',pair.map(i=>climate[i][0])),R('月份',1,12,initial,'月')],([k,m])=>{
      const [name,t,p]=climate[pair[k]],x=i=>37+26*i,H=i=>137-p[i]*.43,T=i=>114-2*t[i];
      const hi=Math.max(...t),lo=Math.min(...t),rain=Math.max(...p),wet=p.filter(v=>v>=80).length,s=goal==='summer'?6:1;
      const story={
        peak:'最热月 '+(1+t.indexOf(hi))+' 月，降水峰值 '+rain+' mm。',
        sum:'截至本月 '+sum(p.slice(0,m))+' mm，全年 '+sum(p)+' mm。',
        range:'最热月 '+hi+'℃，最冷月 '+lo+'℃，年较差 '+(hi-lo)+'℃。',
        season:'最热月降水 '+p[t.indexOf(hi)]+' mm，最冷月降水 '+p[t.indexOf(lo)]+' mm。',
        duration:'峰值 '+rain+' mm，达到示例阈值的有 '+wet+' 个月。',
        missing:'本月气温 '+t[m-1]+'℃，降水资料缺失。',
        summer:m<6?'六月起统计。':'六月至 '+Math.min(m,8)+' 月共 '+sum(p.slice(5,Math.min(m,8)))+' mm。',
        shift:'按 80 mm 样例阈值，首次达到在 '+(p.findIndex(v=>v>=80)+1)+' 月。',
        cold:'最冷月 '+lo+'℃，最湿月降水 '+rain+' mm。'
      }[goal];
      return [board()+tag(91,18,t[m-1]+' ℃',155,peach,rose)+tag(269,18,missing?'雨量缺失':p[m-1]+' mm',155,sky,ocean)+
        rect(x(m-1)-12,35,24,104,sand,2)+line(21,137,338,137,ink,1)+line(21,114,338,114,slate,1,'4 4')+
        words(11,118,0,20,rose,12)+words(349,141,0,20,ocean,12)+
        (missing?'':repeat(12,i=>rect(x(i)-8,H(i),16,p[i]*.43,(i<m&&i>=s-1&&(goal!=='summer'||i<8))?blue:sea,1)))+
        repeat(11,i=>line(x(i),T(i),x(i+1),T(i+1),rose,2.3))+
        repeat(12,i=>tap(1,i+1,dot(x(i),T(i),i===m-1?5:3,rose,paper,1)+words(x(i),153,i+1,21,ink,12)+rect(x(i)-11,35,22,120,'transparent',0)))+
        track(1,m-1,11,37,179,286),
        m+' 月红线 '+t[m-1]+'℃。'+(missing?'没有降水柱不代表无雨。':'蓝柱 '+p[m-1]+' mm。')+story,'本图使用虚构月值比较读法，不能替代真实测站记录。'];
    }];
  };
  const therm=(lo,hi,period)=>{
    const lim=period==='当日'||period==='预报'?['最低','最高']:['最冷月','最热月'];
    return ['调整'+period+'的两个温度读数，沿共用温标观察差值如何跨过零点。',[R(lim[0],-25,hi-1,lo,'℃'),R(lim[1],hi,40,hi,'℃')],([n,k])=>{
      const x=t=>29+4.6*(t+25);
      return [head(period+' · 温差')+line(29,102,328,102,slate,2)+repeat(14,i=>line(29+i*23,95,29+i*23,110,ink,1)+
        (i%2===1?words(29+i*23,129,i*5-25,38,ink,12):''))+line(x(0),47,x(0),151,forest,1,'4 4')+
        line(x(n),102,x(k),102,orange,6)+drag(0,pin(x(n),102,blue),4.6)+drag(1,pin(x(k),102),4.6)+
        tag(84,61,n+' ℃',131,sky)+tag(277,61,k+' ℃',131,peach)+tag(180,177,'相差 '+(k-n)+' ℃',204),
        period+'温差 '+k+' − ('+n+') = '+(k-n)+' ℃。','较差只比较同一口径下的最高与最低值。'];
    }];
  };
  const tempPairs=(names,times,a,b)=>{
    const fields=names.split(' '),dates=times.split(' ');
    return ['同一组记录可按时段横向比较地点，也可在同一地点比较两个时段。切换高亮方向。',[C('比较方向',['同一时段','同一地点']),C('行或列',['第一','第二'])],([n,k])=>{
      const d=[a,b],r=n?d[k]:[a[k],b[k]],labels=n?dates:fields;
      return [board()+repeat(2,i=>tag(167+i*123,31,dates[i],115,n===0&&k===i?sand:wash)+tag(57,87+59*i,fields[i],100,n&&k===i?sand:wash)+
        repeat(2,j=>{const v=d[i][j],hit=(n?i:j)===k;return tap(1,n?i:j,rect(111+j*123,62+i*59,112,49,v>=0?peach:sky,6,hit?rose:fog,hit?3:1)+words(167+j*123,92+i*59,v+'℃',104))}))+
        tag(181,184,'相差 '+Math.abs(r[1]-r[0])+' ℃',224),
        (n?fields[k]:dates[k])+'，'+labels[0]+' '+r[0]+'℃，'+labels[1]+' '+r[1]+'℃。相差 '+Math.abs(r[1]-r[0])+'℃。',
        '以表中示例为准。两个时点不能直接代替全年平均。'];
    }];
  };
  register([
    ["climate-graph-months","把气候图的温度曲线与降水柱分开读取","常见气候图同时表现月均温与月降水量，可分别用曲线和柱子表示。读图时核对各自纵轴和对应月份。",'climateChart','peak',0,2,7],
    ["precipitation-total-seasonal-concentration-and-missing-months","从月降水量推断年累计与雨季集中程度","同一站点各月降水量相加可得年降水量。将雨季几个月的总量除以全年总量可比较雨季集中程度。缺测代表没有可用值，应补查资料再算年度指标。",'climateChart','sum',6,7,9],
    ["climate-pattern-matched-latitude-coastal-interior","用多站气候资料比较海陆位置的影响","世界气候受纬度、海陆位置和地形共同影响。海洋比陆地升温、降温慢，沿海站点常受海洋调节，气温年较差较小。比较海陆位置时可以选取纬度与海拔相近的站点，并留意盛行风、洋流等条件。",'climateChart','range',1,5,1],
    ["climate-type-rainfall-and-temperature-regimes","用冷暖和干湿的季节组合辨认气候类型","气候类型可用常年气温水平、年内温度变化、年降水量和雨季时段共同辨认。终年高温多雨是典型热带雨林气候的特征之一，夏季相对干燥而冬季降水更集中是典型地中海气候的特征之一。过渡带和局部海拔会产生变异。",'climateChart','season',3,4],
    ["find-same-month-overlap-between-the-warm-season-and-rainfall-on-an-east-coast-climate-chart","用气温曲线和降水柱对应同月说明雨热同期","第105页以武汉和杰克逊维尔的气候图为例，正文列大陆东岸地区夏季高温与多雨同段出现。",'climateChart','season',0,2,7],
    ["compare-seasonal-rainfall-timing-at-similar-latitudes-before-labelling-a-mediterranean-climate","用干湿高低与冷暖是否同季解释地中海气候","第106页用分布图与正文介绍地中海气候常见于相应纬度大陆西岸，典型为夏季炎热干燥、冬季温和多雨。",'climateChart','season',2,0,1],
    ["rainy-day-versus-climate","区分热带雨林区的一日天气与多年气候图","图8.21展示新加坡多年平均气温与降水，图8.22描绘典型一日天气。",'climateChart','cold',3,5,1],
    ["xiang8-upper-rainfall-distribution-months","比较月降水柱图的峰值与集中度","活动并列几个地点的逐月降水柱图，并在下方提供气候类型分布图。",'climateChart','peak',5,0,8],
    ["read-visible-temperature-curves-before-missing-rainfall-data","分开读得到的气温线与看不到的降水数据","图6-19至图6-21标有气温和降水两轴。该平台原图显示三条月气温曲线；这份图像看不到逐月降水柱，应另找清楚的降水记录。",'climateChart','missing',5,1,1],
    ["separate-the-rainfall-peak-from-the-length-of-the-rainy-season-in-two-climate-diagrams","把雨季峰值和湿润时段长短分别比较","第104页要求对照巴马科与孟买的逐月降水图。本组用原图找对照时所需的峰值和连续雨月，再用虚构表对照。",'climateChart','duration',4,5,7],
    ["northern-mean-and-season","分清北方年降水范围与降水集中季节","文字同时概括北方大部分地区的年降水量和主要雨季。",'climateChart','duration',7,6,6],
    ["gded8-upper-rainbars","以逐月柱高比较降水集中的季节","年降水分布图旁的月降水资料可用于判断雨季长短。",'climateChart','summer',0,5,7],
    ["gded7-upper-rome","把温度与降水按同一季节配对","课文对比热带雨林气候与罗马的地中海气候。",'climateChart','season',2,4,8],
    ["separate-lowest-month-temperature-and-rainfall-spread-when-comparing-temperate-climate-diagrams","按最冷月与降水分布各读一个字段","第108页把沈阳与伦敦的气候图并列，正文说明后者冬季温和、降水较均匀。字段可依同一图例各自查值。",'climateChart','cold',0,1,1],
    ["gded8-upper-climate","将气候区地图和代表性景观对应","气候类型图配有不同区域景观，需要把图例和位置配对。",'climateChart','season',4,3,2],
    ["temperature-variation-daily-annual-ranges","计算同一地点的气温日较差与年较差","气温日较差通常用一天最高气温减最低气温，气温年较差通常用一年最热月的月均温减最冷月的月均温。比较站点时需统一记录时段和数据口径，避免用异常单日替代月平均。",'therm',-3,16,'当日'],
    ["gded7-upper-dailytemp","读日气温曲线的峰谷差","本页由天气播报转入一日气温随时刻变化的曲线。",'therm',-3,7,'当日'],
    ["gded7-upper-forecast","把天气预报中的要素分栏记录","教材列出天气预报的气温、风和降水等项目。",'therm',16,25,'预报'],
    ["xiang8-upper-annual-range-between-cities","用月均温比较纬度相近城市的气温年较差","页下表把齐齐哈尔和巴黎的纬度、海拔及一月和七月均温放在一起比较。",'therm',-12,22,'全年'],
    ["compare-near-latitude-city-pairs-by-the-contribution-of-winter-and-summer-temperatures","用相近纬度的配对各自查冬夏在温差中的作用","同对先定比较方向，分别算夏季差和冬季差。较暖的夏季和较冷的冬季都可能拉大年较差。若只看某个月或把不同纬度的两组交叉配对，就会丢失比较的原条件。",'tempPairs','甲城 乙城','一月 七月',[-8,24],[3,23]],
    ["china-winter-summer-temperature-and-altitude-zones","对比中国冬夏气温图中的南北差异与高地例外","我国冬季南北气温差别通常较显著，夏季除青藏高原等高地外，多地普遍较暖。纬度与冬季季风影响地区差异，高海拔会降低部分地区气温。比较图件要统一同一季节和统计口径。",'tempPairs','北方站 南方站','一月 七月',[-12,23],[10,27]],
    ["gded8-upper-winter","对比冬夏气温图判断南北温差","一月与七月平均气温图反映不同季节的南北温差。",'tempPairs','南站 北站','一月 七月',[12,26],[-18,22]],
    ["pep-seven-upper-month-pair","对齐月份与地点核对海陆温差反转","图4.14与图4.15分别给出1月和7月平均气温。对比同纬度海陆两点时，不能把两个月份串起来读。",'tempPairs','陆地 海洋','一月 七月',[-8,25],[4,21]],
    ["pep-seven-upper-heat-response","用同等受热记录比较水和沙的温升","图4.16用水和沙的温度记录模拟海洋与陆地受热的差异。读一组已给数据，先分别求各自的温升。",'tempPairs','沙样 水样','受热前 受热后',[20,32],[20,24]],
    ["sichuan-climate","对读四川一月和七月平均气温图","比较川西高原山地与四川盆地，需在两个月的气温图上找到相同地点，并依各图的温度图例读数。",'tempPairs','甲地 乙地','一月 七月',[-4,19],[6,26]],
    ["xiang8-upper-january-isotherm","借一月等温线辨认冬季气温差异","一月平均气温分布图把不同温度区间分色，并绘出穿过我国中东部的零度等温线。",'tempPairs','甲站 乙站','一月 七月',[-6,24],[4,25]],
    ["regional-evidence-northeast-climate-keys","对齐东北地区两月气温图再另查年降水量","图6-12、图6-13和图6-14依次展示东北地区1月平均气温、7月平均气温和年降水量。三图各有图例，读同一地点时要保持位置不变。",'tempPairs','东北甲 东北乙','一月 七月',[-14,21],[-7,24]],
    ["mountain-temperature","叠读台湾岛地形与年平均气温分布","岛上气温会随地形和纬度等条件而变化。为考察海拔影响，宜选纬度相近、海拔不同的地点对比。",'tempPairs','山地 平原','年均 夏季',[12,16],[22,27]],
    ["tropical-altitude-temperature","在纬度相近条件下用海拔解释温差","在相近时空条件下，海拔较高处通常温度较低。低纬地区的高山仍可能比附近低地凉得多。",'lapse',0,800,20],
    ["world-temperature-field-latitude-and-mountain-exception","读世界气温分布图并解释高山例外","在统一月份和统计口径下，世界气温大体从低纬向高纬降低。标高、海陆位置、洋流等因素可改变局地格局。识别高山造成的低温，需要在纬度相近的站点或等温线形状中核验海拔。",'lapse',0,3500,26],
    ["tibetan-plateau-altitude-climate-pastoral-use","用高原海拔和气候解释青藏地区的草场利用","青藏高原地势高，许多地方日照充足、太阳辐射较强，同时平均气温偏低。当地不少高寒草地适合牦牛、藏羊等放牧。草场可用时间取决于降雪、返青、坡向和水源，安排利用应保留草地恢复时间。",'lapse',0,4500,23],
    ["pep-seven-upper-altitude-estimate","用两地相对高度估算山地气温差","图4.26提示地形会影响气候。按题中给出的平均递减关系估算温差，不能把山顶海拔直接当作上升高度。",'lapse',400,1400,24],
    ["gded7-upper-mountain","用相对高度估算山上气温","案例说明海拔升高时气温一般下降的估算方法。",'lapse',200,700,25],
    ["separate-latitude-and-height-in-temperature-records","辨别气温对比中改变的是纬度还是海拔","向北和登高都可能伴随降温。比较北半球不同纬度的地点时，应尽量匹配海拔等条件。比较山脚和山顶时，先确认纬度相近。只凭两地气温不同，很难判断是哪一个因素起作用。",'lapse',300,1500,16],
    ["find-a-daily-temperature-mean-from-the-full-listed-set-of-observation-times","用四个规定时点的记录求同一日气温均值","图5-8记录某天四个时点的气温，正文把四个记录的平均值用于这一天的日平均气温。",'samples',0],
    ["gded7-upper-rain","按水层深度累计月降水量","本页解释降水量的单位并给出月内累计的方法。",'samples',1],
    ["read-precipitation-as-accumulated-water-depth-for-a-stated-time-period","把降水量读作给定时段累积的水层深度","第91页把降水量定义为一段时间内降水积聚的水层深度，单位毫米，并区分一次降雨记录和世界年降水量图。",'gauge',0],
    ["rain-gauge-observation-same-interval-and-site","设计可复核的校园降水观测","降水量表示一定时段积到水平面上的水深。测雨量需要能接收降水的合适点位和同一读数时间，读完记录并按仪器要求复位。遮挡、溅水、倾斜和忘记读数都可能造成偏差。",'gauge',1],
    ["gded7-upper-blooms","用连续物候日期比较季节进程","物候材料以自然现象的变化介绍竺可桢的观察工作。",'calendar',0],
    ["xiang8-upper-flowering-map","从油菜花期图比较纬度和地势带来的影响","花期图和问题对照青海门源、拉萨以及东部几处地点，要求解释开花早晚。",'calendar',1],
    ["snow-span-not-depth","区分雪期长度和最大积雪厚度","活动图同时标注初雪、终雪日期与最大积雪厚度。",'calendar',2],
    ["india-monsoon-onset-water-timing-and-crop-choice","用印度季风雨时序解释农业安排","印度多数地区的夏季降水受西南季风影响。季风到达和撤退日期在各地不同，同一地区的年际变化也会影响播种。判断农业条件要结合适播期、连续降水、土壤和排灌能力。",'calendar',3],
    ["pep-seven-upper-isotherm-step","结合等温距和实际距离解释等温线疏密","图4.12将等温线的数值和疏密并排说明。比较变化快慢时，先核对线间的温度差和地面距离。",'gradient'],
    ["xiang8-upper-classify-rainfall-variation","分清降水空间差异、季节分配与年际变化","归纳图把降水分布分成空间与时间两支，时间分布又区分季节和年际变化。",'dimensions'],
    ["northeast-temperature-rain-map","从东北三省叠加图分读年均温与年降水","图7.11用线和底色分别表示年平均气温和年降水量。",'climateLayers',0],
    ["compare-temperature-lines-and-rainfall-colors-on-the-same-island-map","在一张地图分别读等温线和降水色阶","图8.40把年平均气温与年降水量放在同一地图，并用不同的图例和单位标记。",'climateLayers',1],
    ["beijing-season-legend","对齐冬夏气温图的色阶和月份","不同月份的气温图可能使用不同分级。比较同一位置时，先查各自图例，再用温度范围判断高低。",'climateLayers',2],
    ["gded8-upper-zones","把一月等温线与温度带图分开使用","冬夏气温读图和温度带分布图采用不同的热量指标。",'climateLayers',3],
    ["qinling-huaihe-multiple-indicators-and-transition","用秦岭—淮河对读多种南北差异","秦岭—淮河是我国南方和北方的重要地理界线。在许多教材图上，它与一月零摄氏度等温线、约八百毫米年降水量线大致接近。不同指标的线会随资料年份、地形和尺度变化，附近一些地方呈现两侧特征的过渡。",'belt',0],
    ["treat-the-january-zero-isotherm-as-an-approximate-transition-between-two-monsoon-climates","在季风共同背景下读一月零度线附近的过渡","第107页称亚欧大陆东部两类季风气候大致以1月平均气温0℃等温线为界，给出温带季风夏暖热多雨、冬寒冷干燥。",'belt',1],
    ["rainfall-line-selection","按图例对照两条等降水量线","400毫米和800毫米等年降水量线表示不同的水分条件。读图时先分辨数值，再观察各线与区域边界的相对位置。",'belt',2],
    ["xiang8-upper-rainfall-distance","从等降水量线归纳沿海到内陆的降水变化","年降水量图显示东南沿海和西北内陆的色阶差异，页下附干旱地区景观。",'route','水东南沿海 地过渡甲 地过渡乙 陆西北内陆','1600毫米 800毫米 400毫米 200毫米','年降水量 · 由东南到西北'],
    ["gded7-upper-gradient","从等温线图识别气温纬度变化","课文概括世界气温大致从赤道向两极递减的特点。",'route','点赤道附近 点中纬低地 点较高纬低地','26℃ 16℃ 5℃','年均温 · 由低纬到高纬'],
    ["northwest-aridity-transect-and-vegetation-sequence","沿西北地区东西剖面对读水分和植被","西北地区远离海洋，季风水汽进入部分内陆的机会较少，山地也会改变水汽路径。可在选定的东西样带观察草原、荒漠草原到荒漠的总体变化。迎风山坡、河谷和灌溉绿洲可能比同经度的邻近低地湿润。",'route','地草原 地荒漠草原 地荒漠','较湿 过渡 较干','西北地区水分 · 由东到西'],
    ["northwest-local-green","区分西北植被大势和局地绿洲","西北地区由东向西大致出现草原、荒漠草原和荒漠的变化，有稳定水源的地方仍可出现绿洲。",'route','地东段 地中段 地西段','草原 荒漠草原 荒漠','西北主要植被 · 由东到西'],
    ["park-habitats","比较海南和东北两处国家公园的保护对象","国家公园所处地区不同，代表性景观和保护对象也有差异，比较时应把公园名称、位置和生境配对。",'route','地海南中部 地东北山地','热带雨林 虎豹栖息地','两个国家公园 · 南北对照'],
    ["distinguish-yearly-precipitation-from-existing-ice-cover-in-polar-records","把极地的年降水量和原有冰雪覆盖分别记录","第111页用年降水量和冰封状况描述极地，并用气温、降水和风速等各自的指标比较南北两极。",'polarRecord',0],
    ["complete-a-polar-comparison-table-with-matched-spatial-categories","按极地对照表分开填写纬度范围、海陆格局和气候","第113页表11.1用纬度和范围、海陆分布、气候、代表性动物四种项目组织两极的对比。",'polarRecord',1],
    ["gded7-upper-beltsmap","沿纬线查找气候类型的变化","世界气候类型图显示气候分布与纬度带的联系。",'latitudeStrip',0],
    ["follow-a-chosen-latitude-line-before-listing-the-climate-map-colours-it-crosses","沿指定纬线读世界气候分布图所经类型","图5-62汇总全球类型，课后任务分别要求查指定城市类别、沿指定纬线查类型，及比较北美东西。",'latitudeStrip',1],
    ["compare-equatorial-and-neighbouring-tropical-climate-belts-on-two-legend-matched-distribution-maps","对照两张图读雨林与草原的纬度相邻关系","图5-35和5-36分别显示热带雨林、热带草原分布。正文写雨林主要靠近赤道、草原常见于雨林的南北两侧。",'latitudeStrip',2],
    ["climate-extent-not-variety","把气候类型的种数与各类型覆盖范围分开概括","活动要求借北美洲气候图辨认类型、分布范围并归纳特征。",'latitudeStrip',3]
  ],{
    climateChart,tempPairs,therm,route,
    lapse:(base,top,start)=>['保持其他条件相近，用每上升 100 m 约降 0.6℃ 粗估温度。实际记录会有偏差。',[R('上站海拔',base,5000,top,'m',100),R('下站温度',-10,35,start,'℃')],([n,k])=>{
      const t=fmt(k-(n-base)*.006,1),y=153-(n-base)*.021,x=78+(153-y)*1.48;
      return [board(sky)+sun(44,39)+cloud(304,47)+path('M0 159H69L256 29L356 153V200H0Z',slate)+path('M212 61L256 29L285 65L250 52L245 60Z',paper)+
        pin(78,153,forest)+pin(x,y)+tag(76,101,k+' ℃',105)+tag(284,117,t+' ℃',120,mint)+
        tag(182,180,'垂直高差 '+(n-base)+' m',228),
        '下站 '+base+' m。向上 '+(n-base)+' m，估计降温 '+fmt(k-t,1)+'℃，上站约 '+t+'℃。','取两站海拔差，不直接拿山顶海拔计算降温。']}],
    samples:q=>{
      const a=q?[12,7,21]:[8,6,18,12],names=q?['雨日甲','雨日乙','雨日丙']:['02时','08时','14时','20时'];
      return ['选一个时点做复测修正。观察原始记录变化后'+(q?'月累计雨量':'四次气温的均值')+'如何改变。',[C('记录',names),R('修正量',-5,5,0,q?'mm':'℃')],([n,k])=>{
        const b=a.map((v,j)=>v+(n===j?k:0)),w=330/b.length;
        return [head(q?'本月只有三个雨日':'等间隔四次观测')+repeat(b.length,i=>{const x=15+w*(i+.5),h=3.3*b[i];return tap(0,i,rect(x-23,130-h,46,h,n===i?teal:sea,2)+words(x,124-h,b[i],57)+words(x,148,names[i],70))})+track(1,k+5,10),
          b.join(' + ')+' = '+sum(b)+(q?' mm，作为本月累计。':'，再除以 4 得 '+sum(b)/4+'℃。')];
      }];
    },
    gauge:q=>['比较开阔地的标准记录和屋檐附近可能有偏差的读数。偏差为演示条件。',[R('开阔地',0,40,12,'mm'),C('对照点',['同样开阔','受遮挡','屋檐汇水'],q?2:0)],([n,k])=>{
      const b=[n,n*.5,n*1.5][k];
      return [split('同一时段','对照点')+repeat(2,i=>{const x=91+i*178,h=1.3*(i?b:n);return rect(x-28,61,56,80,wash,1,ocean,2)+rect(x-26,139-h,52,h,sea,1)+repeat(6,j=>line(x-27,128-13*j,x-18,128-13*j,slate,1))+
        words(x+55,117,(i?b:n)+' mm',54,ink,13)+(i&&k?line(x-35,40,x+24,54,clay,4):'')})+track(0,n,40),
        '同一时段读数相差 '+Math.abs(n-b)+' mm。'+(k?'位置不同，不能当平均降水量使用。':'两点观测条件一致。'),'降水量用指定时段内累积的水层深度表示。'];
    }],
    calendar:q=>{
      const names=['初花日 · 3月','最盛花月','初雪至终雪','雨季起止'],months=q===0?31:12;
      return ['把两个日期放在同一日历上比较。'+(q===2?'按跨年计算，另查雪深。':q===3?'连续雨量和播期需另查。':'观察先后差距。'),
        [R(['去年','南站','初雪','到来'][q],1,months,[21,3,10,6][q],q?'月':'日'),R(['今年','北站','终雪','撤退'][q],1,months,[15,5,4,9][q],q?'月':'日')],([n,k])=>{
          const x=i=>30+300*(i-1)/(months-1),wrap=k<n&&q>=2;
          return [head(names[q])+repeat(months,i=>line(x(i+1),82,x(i+1),120,fog,1.5))+line(30,102,330,102,slate,2)+
            (wrap?line(x(n),102,330,102,teal,6)+line(30,102,x(k),102,teal,6):line(x(n),102,x(k),102,teal,6))+
            drag(0,pin(x(n),83,plum),300/(months-1))+drag(1,pin(x(k),121,rose),300/(months-1))+
            words(x(n),63,n+(q?'月':'日'),56)+words(x(k),151,k+(q?'月':'日'),56)+tag(180,179,wrap?'跨年观察':'同一时间轴',175),
            '后一个标记'+(q<2?(k<n?'提前 ':'推后 ')+Math.abs(k-n)+(q?' 个月。':' 天。'):'距起点约 '+(k-n+(wrap?12:0))+' 个月。'),'这里只比较日期或月份间隔，不能据此确定当时的强度。'];
        }];
    },
    gradient:()=>['两段都从 10℃ 到 20℃，控制距离与温差，观察每千米变化。',[R('甲长',20,120,40,'km',5),R('乙长',20,120,100,'km',5)],([n,k])=>[
      head('同温差 · 等温距 2℃')+[n,k].map((d,i)=>place(0,75+66*i,words(34,4,label(i),36)+repeat(6,j=>line(68+j*d*.43,-21,68+j*d*.43,21,[blue,teal,leaf,gold,orange,rose][j],3)+(j&&j<5?'':words(68+j*d*.43,39,10+2*j,26,ink,12))))).join(''),
      '甲 '+fmt(10/n,3)+' ℃/km，乙 '+fmt(10/k,3)+' ℃/km。'+(n===k?'相同。':(n<k?'甲':'乙')+'温度变化更快。')]],
    dimensions:()=>['基准是甲站 2020 年 1 月。每次只改变一个维度，确定比较的性质。',[C('地点',['甲','乙']),C('年份',['2020','2021']),C('月份',['1月','6月'])],([n,k,h])=>{
      const ids=[n,k,h],labels=['空间差异','年际变化','季节差异'],r=31+27*n+6*k+62*h;
      return [split('基准','对照')+repeat(2,i=>tag(91+178*i,62,(n&&i?'乙':'甲')+'站 '+(2020+i*k)+' 年 '+(i&&h?6:1)+' 月',163)+
        rect(69+178*i,160-(i?r:31)*.62,44,(i?r:31)*.62,blue,1)+words(91+178*i,181,(i?r:31)+' mm',120)),
        '改变 '+sum(ids)+' 个维度，'+(sum(ids)===1?'可比较'+labels[ids.indexOf(1)]+'。':sum(ids)?'无法分离各维度作用。':'仍是同一条记录。')];
    }],
    climateLayers:q=>['在同一位置切换温度线和降水底色。每次只读一种单位和统计时段。',[C('温度',['一月','七月','全年'],[2,1,0,0][q]),C('要素',['等温线','年降水','合看'])],([m,k])=>{
      const values=[[-6,-4,0],[18,20,22],[2,4,6]][m];
      return [head(['一月','七月','年平均'][m]+'温度 · 年降水量')+(k?repeat(3,i=>rect(29+i*101,51,101,90,[mint,sea,'#53abc0'][i],0)+words(80+i*101,166,[400,600,800][i]+' mm',88)):frame(29,51,303,90,3,3))+
        (k===1?'':repeat(3,i=>line(29,62+i*32,328,62+i*32,rose,2)+tag(84,62+i*32,values[i]+' ℃',84)))+pin(180,94),
        '中心点'+(k!==1?'温度 '+values[1]+'℃。':'')+(k?'年雨量 600 mm。':''),'月份不同不可沿用上一幅图的颜色解释。'];
    }],
    belt:q=>['三条线只在部分地方靠近。点按图层添加参照线，检查是否处处重合。',[C('参照',['秦岭—淮河','一月 0℃','年雨量 800 mm'],q),C('图层',['单层','对照'])],([n,k])=>{
      const names=['秦岭—淮河','一月 0℃','年雨量 800 mm'];
      return [board(mint)+words(180,30,'北',140)+repeat(3,i=>k||n===i?path(['M17 90L105 74L170 98L340 103','M17 60Q139 105 189 98T340 75','M17 120Q108 81 186 98T340 117'][i],'none',[earth,rose,blue][i],n===i?5:2):'')+
        words(180,143,'南',140)+choose(names,n,0),
        '加粗线为'+names[n]+'。'+(k?'三线局部接近，东西两端可见偏移。':'其余线暂时隐藏。'),'图中曲线为关系示意，具体走向要查真实地图。'];
    }],
    polarRecord:q=>['在两极资料中按列筛选。极地海冰或冰盖面积与年降水量分栏。',[C('比较',['中心海陆','地表覆盖','降水量'],q?0:1),C('极区',['北极','南极'],1)],([n,k])=>[
      split('北极附近','南极附近')+repeat(2,i=>{const x=91+178*i;return dot(x,101,56,i?sea:lime,slate,1)+dot(x,101,39,n===1?paper:i?lime:sea)+
        (n===2?cloud(x,96,.8):'')+tag(x,175,[i?'大陆':'海洋',i?'大陆冰盖':'海冰','另查毫米数'][n],152,i===k?sand:paper)}),
      (k?'南极':'北极')+'中心'+[k?'是大陆。':'是海洋。',k?'有大陆冰盖。':'有海冰。','的年雨雪量需另查观测值。'][n]]],
    latitudeStrip:q=>['同一经纬网下，用东西向样带穿过气候色块。仅示范读法，色块不是实际分布图。',[C('样带',['赤道','北回归线','赤道以南'],[0,1,0,2][q]),R('由西向东',0,9,2,'格')],([n,k])=>{
      const a=['0001110022','2233444455','1100112200'],c=[forest,leaf,sand,orange,lime,sea],names=['雨林','草原','沙漠','季风','其他甲','其他乙'];
      return [board()+repeat(3,i=>repeat(10,j=>rect(20+32*j,16+[1,0,2][i]*39,31,38,c[+a[i][j]],1)))+
        arrow(16,35+[1,0,2][n]*39,343,35+[1,0,2][n]*39,night,2)+pin(36+k*32,35+[1,0,2][n]*39)+
        words(180,155,'当前图例 · '+names[+a[n][k]],253)+track(1,k,9,36,179,288),
        '本行共有 '+new Set(a[n]).size+' 类，全图 6 类。当前类别在本行占 '+[...a[n]].filter(v=>v===a[n][k]).length+' 格。','按图例去重得到种类数，覆盖量还涉及色块面积。'];
    }]
  });
  const rain=(x,y,n=4,s=1)=>place(x,y,cloud(0,0,.93)+repeat(n,i=>line(-19+i*37/Math.max(n-1,1),14,-23+i*37/Math.max(n-1,1),29,blue,2)),s);
  const windNames=['北','东北','东','东南','南','西南','西','西北'];
  const wind=q=>['转动来流箭头，判断气流经过的下垫面。再改变海岸位置，检查来向与去向。',[C('风从哪里来',windNames,[3,3,6,3,7,3,5][q]),C('海洋一侧',['东','西'])],([n,k])=>{
    const a=n*45,x=sin(a),y=-cos(a),marine=Math.abs(x)<.1?null:k?x<0:x>0;
    return [board(mint)+rect(k?0:180,0,180,200,sea,0)+
      (k?tree(286,146,1.3):tree(71,146,1.3))+tag(k?64:298,165,'海洋',94)+compass(36,36,0)+dot(180,100,77,'none',paper,2)+
      repeat(8,i=>tap(0,i,dot(180+77*sin(i*45),100-77*cos(i*45),9,n===i?rose:paper)))+
      arrow(180+75*x,100+75*y,180-72*x,100-72*y,night,4)+pin(180+75*x,100+75*y)+
      (marine?cloud(k?90:276,72,.86):'')+tag(290,24,windNames[n]+'风',120),
      windNames[n]+'风吹向'+windNames[(n+4)%8]+'，'+(marine===null?'大致沿海岸。':marine?'从海上进入陆地，可带来水汽。':'从陆地吹向海洋。'),
      '风名按来向。带来水汽和一定发生降水是不同判断。'];
  }];
  const mountainRain=q=>['看湿空气从哪一侧先爬升。切换来向与水汽条件，比较上升坡、下降坡。',[C('来流',['西来','东来'],q%2),C('条件',['湿润','缺少水汽'])],([n,k])=>[
    board(sky)+path('M0 149H51L180 51L309 149H360V200H0Z',leaf)+rect(0,162,360,38,sand,1)+
    arrow(n?337:23,120,182,29,ocean,4)+arrow(182,29,n?32:328,120,clay,3)+
    (k?sun(n?260:100,41,.8):rain(n?252:108,39,7,1.2))+tag(84,179,n?'西坡 · 背风':'西坡 · 迎风',150)+tag(276,179,n?'东坡 · 迎风':'东坡 · 背风',150),
    (n?'东坡':'西坡')+'迎风，气流被迫抬升。'+(k?'缺水汽时降水仍可能很少。':'水汽充足时，上升冷却有利于成云降水。'),
    '迎风坡随来流方向改变。不能只按固定的东西方位判断。']];
  const weatherStamp=q=>{
    const status=['雨','晴','多云'],rows=[['东站','周三上午',0,16,19],['东站','周三下午',1,19,25],['西站','周三上午',2,18,22]];
    return ['对照东站周三上午的降雨预报。点选记录，在预报与实况之间切换。模拟记录不用作出行依据。',[C('记录',rows.map(r=>r[0]+r[1]),q%3),C('资料',['预报','实况'],q%2)],([n,k])=>{
      const [s,time,j,a,b]=rows[n],ix=k?j:n===1?2:0;
      return [head(s+' · '+time+' · '+(k?'实况':'预报'),sky)+[rain(85,85,6,1.5),sun(85,87,1.75),cloud(85,82,1.6)][ix]+
        tag(246,72,status[ix],168)+tag(246,116,a+' 至 '+b+' ℃',168)+choose(rows.map(r=>r[0]+r[1]),n,0),
        s+time+'，'+(k?'实况':'预计')+status[ix]+'，气温 '+a+' 至 '+b+'℃。',k&&n===0?'地点时段相同，可以核查预报。':'要用东站同一时段的实况核验。'];
    }];
  };
  const imageCase=q=>['选择观测时次，叠加解释或预报。底图是模拟图像，只能直接读可见现象。',[C('时次',['08 时','14 时']),C('图层',['观测','叠加假设'])],([n,k])=>{
    const x=80+n*84;
    return [board(sea)+path('M0 0H71L148 58L103 133L191 200H0Z',lime)+frame(19,16,322,137,7,4)+
      (q===2?fade(.8,oval(x,77,75,36,sand))+house(68,139):cloud(x,77,1.86))+
      (n?line(80,77,x,77,ocean,3):'')+(k?line(x,77,x+109,48,rose,3,'6 5')+dot(x+109,48,9,'none',rose,3):'')+pin(x,77)+
      tag(180,179,k?'虚线 · 可能移动方向':'圆点 · 观测位置',243),
      (n?'14 时':'08 时')+'记录到'+(q===2?'沙尘色带。':'云区。')+(k?'虚线表示假设，尚未核实。':'现有记录只到标记时刻。'),
      q===2?'沙尘性质和地面能见度要结合现场记录。':'云区存在不能直接证明地面一定下雨。'];
  }];
  const waterLedger=(key,a,b,u,step=1)=>{
    const [plus,minus,target]=key.split(' '),top=Math.ceil(Math.max(a,b)*1.5/step)*step;
    return ['统一时段、范围和单位。调整两项水量，观察收支差额和方向。未列出的变化量暂按零计。',
      [R(plus,0,Math.ceil(top),a,u,step),R(minus,0,Math.ceil(top),b,u,step)],([n,k])=>{
        const d=fmt(n-k),w=223/Math.ceil(top);
        return [head(target+' · '+u)+repeat(2,i=>{const v=i?k:n;return tag(62,65+i*50,i?minus:plus,117)+rect(129,50+i*50,223,30,fog,3)+rect(129,50+i*50,v*w,30,i?orange:teal,3)+
          line(129+v*w,45+i*50,129+v*w,86+i*50,ink,1.4)})+
          tag(180,171,n+' − '+k+' = '+d,275,d<0?peach:mint),
          plus+' '+n+u+'，'+minus+' '+k+u+'，差额 '+d+u+'。',
          d<0?'后一项超过前一项 '+(-d)+u+'，还要检查库存、外部来源或计划是否可行。':'按所列项做差为 '+d+u+'。'];
      }];
  };
  const meter=(start,u,threshold=0)=>['保持水表连续计数，无更换与回零。拖动本期累计读数，辨认本期使用量。',[R('期初',start-10,start+10,start,u),R('期末',start,start+30,start+8,u)],([n,k])=>{
    const d=k-n;
    return [split('期初','期末')+[n,k].map((v,i)=>place(91+i*178,90,rect(-69,-30,138,60,night,6)+repeat(4,j=>rect(-60+31*j,-21,28,42,slate,2)+words(-46+j*31,7,String(v).padStart(4,'0')[j],23,paper,21)))).join('')+
      tag(180,143,d<0?'读数需复核':d+' '+u,187,d<0?peach:mint)+track(1,k-start,30),
      d<0?'期末小于期初，需核实抄表记录。':'本期 '+k+' − '+n+' = '+d+' '+u+'。'+(threshold?'超出首档 '+Math.max(0,d-threshold)+' '+u+'。':''),
      threshold?'首档用量为 '+threshold+' '+u+'，超出部分单独计算。':'累计读数的增量才是所选时段的用量。'];
  }];
  register([
    ["monsoon-seasonal-rain","用夏季风和水汽解释降水季节性","从海洋吹向陆地的气流可带入水汽。我国东部季风区许多地方的降水在暖季较集中。",'wind',0],
    ["xiang8-upper-seasonal-wind-origin","从风向箭头追溯冬夏季风的来源","季风示意图用不同箭头表现冬季和夏季的来流方向以及海陆位置。",'wind',1],
    ["pep-seven-upper-wind-source","按来向辨读风名并推断移动方向","本页列出不同风向，风名取空气吹来的方向。把气流画成箭头时，要分清起点和去向。",'wind',2],
    ["gded8-upper-monsoon","根据夏季风箭头判别水汽来向","冬夏季风示意图分别标出了不同风向和气流来源。",'wind',3],
    ["gded8-upper-maritime","联系海陆位置说明水汽来源与对外联系","探究活动从海洋水汽和交通联系分析海陆兼备的条件。",'wind',5],
    ["asia-rainfall-ocean-distance-and-relief-transect","用降水剖面解释亚洲的沿海与内陆差异","亚洲东部和南部一些地区在受海洋季风影响时多雨。向干燥内陆，海洋水汽常较难到达。山地迎风侧可能有更多降水，背风侧则可相对干燥。解释某条剖面的雨量前要读当地的风向和地形。",'mountainRain',0],
    ["assign-wet-and-dry-sides-of-a-mountain-from-the-incoming-moist-flow","沿来流箭头定位迎风坡再解释山脉两侧的干湿差别","图5-23至5-25以安第斯山脉南段为例，地形图画出来自太平洋的水汽被山脉阻挡，西侧、东侧照片给出相应景观。",'mountainRain',2],
    ["gded7-upper-sides","利用来流方向判断山地迎风坡","气候影响因素部分说明高山对气流的阻挡作用。",'mountainRain',3],
    ["classify-rainfall-by-the-lifting-cause-in-a-weather-schematic","用湿润空气抬升的原因区分三类降水","第90页按空气抬升的原因分对流雨、地形雨、锋面雨，地形雨图特写湿润空气沿迎风山坡抬升。",'lifting'],
    ["weather-forecast-window-symbols-and-wind-direction","读天气预报的时段、符号与风向","同一城市一天可有多种天气，预报的符号通常对应特定区域与时段。北风表示空气从北向南吹。安排活动时可以并看风力、降水时段及更新信息，并为天气变化留出调整时间。",'weatherStamp',0],
    ["attach-a-city-weather-announcement-to-its-map-label-date-and-temperature-range","用地图标注把城市、同日天气与气温范围播报完整","图5-5标世界主要城市同日预报，用城市定位、天气符号与气温范围安排模拟播报。",'weatherStamp',2],
    ["pep-seven-upper-forecast-check","给天气预报选取匹配的实况记录","图4.6后安排连续记录实况并对照预报。核实时应匹配预报所指的地点、时段和要素。",'weatherStamp',1],
    ["gded7-upper-weather","在描述中找出天气的短期特征","天气及预报部分从短时间内冷暖阴晴的变化说明天气。",'weatherStamp',3],
    ["separate-visible-satellite-cloud-facts-from-forecast-conclusions","先按卫星云图图例看云，再区分观测与天气预报","图5-2用绿色指陆地、蓝色指海洋、白色指云区，白色越明显通常代表图示云层越厚。正文将云图定位为预报参考资料。",'imageCase',0],
    ["convert-a-cloud-photo-into-a-time-marked-weather-hypothesis-that-can-be-checked-later","从某时云形写可核查的天气假设","第114页把几类不同形态的云与可能的天气关联，并让学生收集本地图片再作有待验证的推测。",'imageCase',1],
    ["xiang8-upper-storm-evidence","把天气现象和遥感证据配对","沙尘暴照片和台风卫星影像分别展示了两类天气现象。",'imageCase',2],
    ["forecast-tracks","读台风位置图时分清观测时间和预报时间","天气图中的不同位置可能表示已经记录的地点，也可能表示预计位置。判断前要核对图例与时间标签。",'imageCase',3],
    ["relate-a-clothing-feature-to-a-weather-record-without-treating-one-cause-as-universal","用天气和衣物特征解释一种生活适应，再给结论限定范围","本页用藏袍衣料、款式与高原温差的关系说明生活和环境之间的联系。",'clothes'],
    ["china-precipitation-southeast-northwest-and-wetness","用水汽路线解释中国年降水的东南至西北差异","我国年降水量大体从东南沿海向西北内陆减少。海洋水汽输送、地形和季风影响雨量差异。判断地面干湿还要对照蒸发等消耗，年雨量接近的两个地区仍可有不同水分状况。",'vapour',0],
    ["brazil-land-cover-change-and-downwind-moisture","用前后图像和风向检验巴西雨林变化的区域影响","森林通过土壤蒸发和植物蒸腾把部分水送回大气。流动空气可把水汽带到其他地区。研究亚马孙森林变化的影响，需检查同一季节的土地利用、风向、水汽和降水，评估其他气候变化。",'vapour',1],
    ["keep-mountain-vegetation-belt-evidence-tied-to-its-slope-and-altitudes","按坡向和高程读取植被带示意图的适用范围","检查图名限定的山地和坡面，再由所在海拔读带位。要判断另一坡哪里开始变化，需另查其海拔与植被资料，不能把图中一列界线直接套过去。",'vegetation'],
    ["arid-region-local-water","解释干旱区域为什么仍可见河岸林木","西北地区章首并列干旱环境概述和额济纳胡杨林景观。",'oasis',0],
    ["tarim-mountain-water-oases-and-downstream-balance","沿塔里木流域追踪山地补水与下游用水","塔里木盆地周围山地的降水、冰雪融水等参与河流补给。多处绿洲沿山前流水和地下水条件较好的地区分布，塔里木河属于内陆河。上中游用水、来水变化与沿途损耗都可能影响下游河段和河岸植被。",'oasis',1],
    ["distinguish-foothill-and-river-irrigation-with-upstream-water-records","按图注给两类灌溉区选取对应的补给记录","图9.9的图注分别说明山麓绿洲用河水、地下水，以及宁夏和河套平原引黄河水。题内供水变化由模拟记录给出。",'oasis',2],
    ["tianshan-water-source","从冰雪融水和河流去向解释新疆山麓水源","新疆部分高山有冰雪分布，山地降水和融水可补给河流。读图要沿河流查明水从哪里来、流向哪里。",'oasis',3],
    ["karez-subterranean-route","从坎儿井剖面辨认水流在地上与地下的变化","坎儿井把山前地下水引向绿洲，暗渠减少水面暴露，出地面后可经明渠流向农田。",'qanat'],
    ["trace-rain-recharge-and-freshwater-lens-layers","从下渗和水的密度读懂岛屿淡水区","图3.27用降雨、渗透箭头和咸淡分区示意人工岛的淡水补给。题组用纸面示意比较方向、密度和补给变化。",'lens'],
    ["read-perennial-and-intermittent-water-symbols-without-inferring-todays-flow","用图例区分常年和时令水体","时令河湖和常年河湖用不同符号表示。图例告诉我们制图时采用的分类，不能单凭它确定一次考察当天的水况。",'legend','b常年河 w时令河 p湖泊','时令河可能季节性断流。'],
    ["distinguish-water-transfer-route-status-from-delivered-volume","从调水路线图分清规划线路、输水方向与实际到水量","图上的线路能说明标出的路线和方向。把调水计入某期供水量，要另查该期的运行记录，区分方案、设计能力、源头放水和受水口实测。",'legend','b已建线路 w规划方案','图中线路状态不能表示供水量。'],
    ["separate-transfer-water-intake-from-distribution-in-a-basin-map","沿调水工程的两个图例分辨流域取水与城镇配水","图8-3-1以不同线型标示引汉济渭的调水工程和输配水工程，正文给出起止流域。",'route','水供水流域 路输水干线 路配水支线 城受水城镇','取水 输水 分配 到达','流域调配顺序'],
    ["mississippi-upstream-land-use-and-downstream-water-evidence","沿密西西比河检验农业用地的下游影响","密西西比河流域水经干流汇入墨西哥湾。部分流域的人类活动会让营养物质随水进入河道，影响下游或河口水质。对读上下游地理位置、降雨、浓度和流量，可判断影响如何产生并传播。",'route','地农地 水支流 水干流 水海湾','源区样点 汇入前 汇入后 受纳水域','水质追踪 · 上游向下游'],
    ["cultivation-pressure-feedback","串联草地利用增加、退化与粮食压力","材料讨论扩大耕地和增加放牧与草地退化、水土流失的联系。",'route','地草地 地开垦 地退化 地产量压力','原始覆盖 植被减少 流失风险 粮食压力','过度开垦的可能影响'],
    ["secondary-event","依时间和因果线索整理次生灾害记录","自然事件可能连续发生。依据记录中的发生先后和因果描述，可以整理一次事件如何引发后续影响。",'route','点地震 山滑坡 水河道受堵','诱发因素 直接过程 后续影响','事件因果示意'],
    ["shared-river-coordination","从跨境河流的上下游联系理解水量协商","图9.7列出多个国家共用河流水源的事例。",'waterLedger','上游来水 上游消耗 下游可得',70,15,'单位'],
    ["river-water-limit","按可用水量核查流域各项用水计划","黄河流域的用水安排要考虑有限的水资源。先扣除应保留的水量，再合计各项计划，核查是否超过可分配额度。",'waterLedger','可统筹量 生态留水 其他可用',90,26,'亿m³'],
    ["sponge-city","从积蓄与利用两项读懂城市雨水记录","海绵城市中的绿地等空间可以接纳雨水。计算一段时间后的存水量，需同时考虑流入、利用与其他流出。",'waterLedger','雨水积蓄 已利用 剩余蓄量',65,40,'m³'],
    ["gded8-upper-lake","根据进出水量理解洞庭湖的调蓄作用","洞庭湖生态探究说明湖泊既能暂时蓄水，也提供生境。",'waterLedger','进湖 出湖 蓄量变化',8,5,'千万m³'],
    ["read-a-wetness-map-with-precipitation-and-evaporation-from-the-same-period","用同一时段降水和蒸发核查干湿图上的例外","同地同期间的降水与蒸发才可成对比较。降水较少的地点如果蒸发也较少，仍可能比降水更大的地点湿润。样区的干湿类别还应回查地图分区与观察资料。",'waterLedger','降水 蒸发参照 干湿比较',650,430,'mm',10],
    ["xiang8-upper-humid-arid-balance","比较降水与蒸发来理解干湿分区","干湿地区图与表格并列，展示湿润、半湿润、半干旱和干旱等分区。",'waterLedger','年降水 蒸发需求 水分差额',700,850,'mm',10],
    ["gded8-upper-moisture","比较降水与蒸发判断干湿差别","干湿分区既考察降水带来的水量，也考虑蒸发的影响。",'waterLedger','年降水 年蒸发 降水盈余',850,610,'mm',10],
    ["renewable-stock-vs-flow","根据补给速度判断资源利用是否可持续","可再生资源在一定条件下可以补给。长期消耗超过补给仍会减少可用存量。",'waterLedger','年补给 年抽取 存量变化',60,80,'万m³'],
    ["west-asia-water-balance-agriculture-and-urban-supply","用收支资料比较西亚供水与土地利用","西亚不少地区降水较少、蒸发较强，农业和城市可通过河水、地下水、节水及部分沿海地区的海水淡化获得水源。评价供水要按地区和时段检查补给与用量，同时考虑成本、输送距离和环境后果。",'waterLedger','本地供水 城乡需水 年供需差',45,67,'万m³'],
    ["beijing-water-balance-row","逐年核算北京用水量与本地水资源量之差","表7.2按年份并列水资源总量与用水总量，活动要求讨论缓解办法。",'waterLedger','本地总量 年用水 同年水量差',35.5,39.3,'亿m³',.1],
    ["reclaimed-water","从再生水的用途核算替代的自来水量","再生水按相应用途供给绿化等用户，核算节水效果要看实际替代了多少原用水。",'waterLedger','绿化需水 再生水 自来水需求',90,30,'吨'],
    ["spring-water-deficit","用供水和需水的时间差解释华北春旱","华北降水多集中在夏季，春季回暖快、蒸发强，越冬作物恢复生长时需水增加，易出现春旱。",'waterLedger','春季供水 春季需水 春季供需',34,58,'单位'],
    ["xiang8-upper-transfer-need","从供需差额判断调水方向","引江济汉等事例说明流域间水量调配与地区缺水的联系。",'waterLedger','可供水量 需要水量 供需缺口核对',65,80,'万m³'],
    ["xiang8-upper-scarcity-solutions","把缺水原因逐项对应到改善措施","华北缺水原因图和家庭节水任务要求从问题出发提出对策。",'waterLedger','管网投入 漏损 送达水量',100,22,'吨'],
    ["gded8-upper-clean","区分供水不足与水质变差造成的可用量减少","水资源保护材料指出有水的地区也可能出现用水困难。",'waterLedger','总水量 暂不可用 合格水',100,18,'桶'],
    ["gded8-upper-household","从家庭水表记录计算周用水量","家庭用水调查需要明确起止读数、统计时间和计量单位。",'meter',312,'m³'],
    ["meter-difference","以相邻水表读数计算家庭分期用水量","水表记录的是累计量。比较家庭用水时，应取各期末读数与期初读数之差并注意时长。",'meter',126,'m³'],
    ["xiang8-upper-water-tariff","联系阶梯水价理解节约用水","两地居民用水价格表将各档水量区间与对应价格并列。",'meter',50,'吨',10],
    ["xiang8-upper-spatial-seasonal-water","区别跨流域调水和水库调节的作用","南水北调与水库建设材料分别涉及地区差异和水量的时间变化。",'supply',0],
    ["gded8-upper-diversion","按供水方向区分调水和本地蓄水","南水北调线路图用水源地和受水地说明跨流域配置。",'supply',1],
    ["china-lakes-storage-connectivity-and-seasonal-area","用同季节湖泊面积和进出水资料分析调蓄","湖泊面积受入湖水量、出湖条件、湖盆形状及人类用水等共同影响。通江湖泊可同干流发生水量交换，内陆湖与海洋的连接条件不同。比较湖泊变化时需核对季节、水位和统计边界。",'lake',0],
    ["southern-china-rainfall-runoff-and-flood-safe-land-use","用高差和水网解释南方低地排涝与坡地利用","南方不少地区在湿季降雨集中。低地排水受河湖水位和排水设施影响，坡地的降水也可能较快汇集到下游。说明用地条件宜把坡地、河网和田块放在同一流动路径中考虑。",'lake',1],
    ["explain-plateau-marsh-water-storage-from-inflow-evaporation-and-infiltration","从汇水、蒸发与下渗解释三江源谷盆沼泽","“思与学”写到冰川融水等形成的溪流与地下水汇向低处。宽谷盆地易汇水，气温低、蒸发弱，冻土还会阻隔水的下渗。",'lake',2],
    ["river-flow-product","用过水面积和平均流速计算流量","在简化模型里，过水面积乘平均流速得到每秒通过断面的水体体积。流量相同时，面积越小，平均流速越大。",'flow'],
    ["xiang8-upper-runoff-calendar","用流量曲线比较汛期的长短和峰值","页面绘出多个水文站的月流量曲线，下方另有运河线路图。",'seasonal'],
    ["test-whether-lower-irrigation-per-hectare-reduces-total-groundwater-withdrawal","将每公顷灌溉取水与种植面积相乘，核查总取水是否减少","单位面积少用水并不自动确定总取水方向。若每公顷取水量乘种植面积后的总量仍增加，需要另查水源与补给资料，才能评价地下水可持续性。",'irrigate',0],
    ["loess-water","按相同面积核对节水农业的实际用水量","黄土高原部分地方较为干旱。分析节水灌溉时，既要比较每亩用水，也要看灌溉总面积是否变化。",'irrigate',1],
    ["irrigation-efficiency-range-and-equal-effective-water","按灌溉效率区间和相同有效水量比较用水","教材表7.1给出漫灌30%—40%、喷灌70%—80%、滴灌80%—90%的效率区间，不能把区间端点说成每次操作的固定值。课堂明确规定效率等于有效供水量除以取水量后，同取水量可比较有效供水；同有效需水量则用有效需水量除以效率反算取水。模型结果不等于真实区域总耗水或实测节水量。",'efficiency']
  ],{
    wind,mountainRain,weatherStamp,imageCase,legend,route,waterLedger,meter,
    lifting:()=>['比较三种抬升条件。湿度不足时检查是否仍能直接说有降水。',[C('抬升原因',['地形阻挡','地面受热','冷暖相遇']),C('水汽',['足够','不足'])],([n,k])=>[
      board(sky)+rect(0,150,360,50,leaf,0)+[peak(207,152,1.28)+arrow(40,129,164,42),
        sun(72,43)+repeat(3,i=>arrow(112+i*63,141,112+i*63,68,rose,3)),
        path('M360 150H88Q233 131 360 58Z',sea)+arrow(60,139,276,70,rose,3)][n]+
      (k?'':rain(185,32,6,1.09))+choose(['地形','对流','锋面'],n,0),
      '空气受'+['山地阻挡','地表加热','冷暖气流相遇'][n]+'影响抬升。'+(k?'水汽偏少。':'抬升冷却有利于凝结。')]],
    clothes:()=>['调整清晨和午后气温，比较一天中温差与可调节衣层。衣着选择还有个体差异。',[R('清晨',0,18,6,'℃'),R('午后',18,35,24,'℃')],([n,k])=>[
      split('清晨','午后')+[n,k].map((v,i)=>place(91+178*i,122,person(0,20,teal,1.7)+
        (v<14?path('M-21 14L-16 -28H16L21 14Z',plum):'')+rect(38,-v*2,8,v*2,rose)+words(0,52,v+'℃',141))).join(''),
      '早晚示例中清晨和午后相差 '+(k-n)+'℃。外层可按需要增减。']],
    vapour:q=>['从水汽源沿风向追踪，调节沿途降水比例。在固定来量下比较到达远端的剩余水汽。',[R('沿途降下',0,75,25,'%',5),C('起始水汽',['100 份','60 份'])],([n,k])=>{
      const v=k?60:100,levels=indices(3).map(i=>v*(1-n/100)**i);
      return [board(sky)+rect(0,129,360,29,lime,0)+(q?repeat(5,i=>tree(14+17*i,151,.82)):rect(0,129,97,29,sea,0))+
        repeat(3,i=>place(62+118*i,74,cloud(0,0,.4+levels[i]/100)+words(0,-39,fmt(levels[i])+' 份',111)+
          (i<2?arrow(33,-8,77,-8,slate):'')+words(0,44,[q?'林区':'海侧','途中','远端'][i],105)))+track(0,n,75),
        '模拟起点 '+v+' 份，经两段到达远端约 '+fmt(levels[2])+' 份。','仅示意水汽输送和沿途损失，实际还需考虑新的水汽补充、风向和地形。'];
    }],
    vegetation:()=>['原图只有南坡数据，分界按下限含、上限不含处理。调海拔后换坡向。',[C('坡向',['南坡','北坡']),R('海拔',1300,2250,1950,'m',50)],([n,k])=>[
      board(sky)+path('M9 148L180 30L351 148Z',slate)+path('M9 148L95 89H180V148Z',leaf)+path('M95 89L180 30V89Z',forest)+
      pin(180+(n?1:-1)*(2300-k)*.171,148-(k-1300)*.118)+tag(69,28,'南坡',84)+tag(291,28,'北坡',84)+track(1,k-1300,950),
      k+' m，'+(n?'北坡没有对应资料。':k>=1800?'在南坡针叶林带。':'在南坡阔叶林带。')]],
    oasis:q=>['选择水源，沿输水路径找到林地或农田。再移到远离水道的对照点，区分局地补水与区域降水。',[C('水源',['山地来水','引河灌溉'],q===2?1:0),C('样点',['近水道','远离水道'])],([n,k])=>[
      board(sand)+(n?path('M40 0Q89 83 52 200','none',blue,17):peak(65,98,1.18))+
      path('M66 72Q128 29 172 95T333 118','none',ocean,6)+oval(209,111,54,27,lime)+repeat(5,i=>tree(173+19*i,115+6*(i%2),.72))+
      pin(k?279:224,k?46:115)+tag(182,174,n?'引水渠与平原灌区':'山麓河流与绿洲',241),
      (n?'河流引水':'山地补水')+'可沿蓝线到达植被区。'+(k?'对照点远离水道。':'样点接近局地水源。'),'还需核对实际流量、地下水和季节。']],
    qanat:()=>['沿剖面从高处向低处移动，区分地下暗渠、竖井和地表明渠。',[R('位置',0,10,4,'格'),C('突出',['水道','竖井'])],([n,k])=>[
      board(sky)+path('M0 29L211 117L360 138V157H0Z',sand)+
      repeat(4,i=>line(36+i*48,44+19.7*i,36+i*48,92+6.8*i,k?rose:earth,5))+
      line(23,90,337,135,blue,k?3:6)+pin(23+n*31.4,90+n*4.5)+track(0,n,10),
      '第 '+n+' 格，'+(n<6?'上覆土层，水在地下流。':'进入近地表明渠。')+'竖井与输水路径不同。']],
    lens:()=>['调整雨水补给示意，观察岛下淡水区与咸水的相对位置。透镜厚度不按真实比例。',[R('补给',1,5,3,'档'),C('过程',['降雨','下渗'])],([n,k])=>[
      board(sky)+rect(0,91,360,67,blue,1)+path('M33 120Q170 7 327 120Z',sand)+oval(180,91,76+n*11,n*9,wash,ocean,2)+
      rain(182,26,n+1)+(k?repeat(3,i=>arrow(135+45*i,60,135+45*i,91,blue,2)):'')+track(0,n-1,4),
      '浅色淡水区在较咸的地下水上方。'+(k?'雨水沿箭头下渗。':'先有降雨补给。')]],
    supply:q=>['甲地雨季有余量，乙地全年偏紧。把同一笔可用水分配给跨区输水或本地旱季。忽略损耗。',[C('调节',['蓄丰补枯','跨区调水'],q),R('调节量',0,30,15,'份')],([n,k])=>[
      split('甲地 · 雨季余量','接收对象')+rect(52,64,78,81,wash,2,ocean,2)+rect(53,145-2.6*(30-k),76,2.6*(30-k),blue,1)+
      arrow(141,103,215,103,forest,3)+tag(268,68,n?'乙地':'甲地旱季',127)+tag(268,115,k+' 份',115,sky)+track(1,k,30),
      '甲地剩余 '+(30-k)+' 份。'+(n?'改变供水的地区分布。':'改变供水的季节分布。')]],
    lake:q=>['调整进水和排水条件。只比较同一宽谷的储量变化，初始存水 40 份，暂不计其他收支。',[R('流入',0,30,16,'份'),R('流出',0,30,9,'份'),C('对照',q===1?['外河常水位','外河顶托']:q===2?['正常排泄','排泄不畅']:['本期','同期较湿'])],([n,k,h])=>{
      const a=q===0?n+h*6:n,b=q?h?k/2:k:k,v=40+a-b;
      return [board(mint)+oval(178,99,61+v,23+v*.55,sea,ocean,2)+arrow(30,38,100,82,blue,3)+arrow(255,118,328,158,blue,3)+
        tag(180,99,'存量 '+v,118)+tag(64,20,'进 '+a,105)+tag(290,178,'出 '+b,101),
        '40 + '+a+' − '+b+' = '+v+' 份。'+(q?'本例将不畅时的排水量减半。':'较湿对照期另加 6 份来水。'),'椭圆仅示水面变化趋势，不能将面积差直接当作水量差。']}],
    flow:()=>['在河流断面上改变过水面积，再改变平均流速，计算每秒通过的体积。',[R('过水面积',20,200,120,'m²',10),R('平均流速',1,5,3,'m/s')],([n,k])=>[
      head('过水横断面 · 速度示意')+rect(13,54,334,100,sand,0)+rect(180-n*.7,54,n*1.4,87,sea,1)+
      repeat(k,i=>dot(180-(k-1)*n*.11+i*n*.22,98,7,blue)+dot(180-(k-1)*n*.11+i*n*.22,98,3,paper))+tag(180,178,n*k+' m³/s',205),
      '流量 = '+n+' m² × '+k+' m/s = '+n*k+' m³/s。']],
    seasonal:()=>['调整本次比较所用的高流量阈值。区分最大流量月份和超过阈值的月份数。',[R('阈值',20,150,90,'m³/s',5),C('年份',['甲年','乙年'])],([n,k])=>{
      const a=k?[27,36,47,60,72,91,188,145,75,67,45,36]:[20,31,39,47,60,117,167,142,101,74,35,25];
      return [board()+repeat(12,i=>rect(19+i*27,145-a[i]*.61,22,a[i]*.61,a[i]>n?blue:sea,2)+words(30+i*27,161,i+1,20,ink,12))+
        line(13,145-n*.61,346,145-n*.61,rose,2,'4 4')+tag(180,20,'峰值 '+Math.max(...a)+' m³/s',213)+track(0,n-20,130,29,183),
        '峰值在 '+(1+a.indexOf(Math.max(...a)))+' 月，高于阈值的月份有 '+a.filter(v=>v>n).length+' 个。','课堂阈值仅供本图比较。'];
    }],
    irrigate:q=>{
      const base=q?10:100,rate=q?30:1000,u=q?'吨':'m³',a=q?'亩':'公顷';
      return ['调节耕作面积和单位面积用水量，以矩形面积比较总用水。',[R('改后面积',base/2,2*base,q?10:150,a,q?1:5),R('单位用水',rate*.5,rate,q?24:800,u+'/'+a,q?1:10)],([n,k])=>[
        split('改前','改后')+repeat(2,i=>rect(22+i*178,153-100*(i?k:rate)/rate,70*(i?n:base)/base,100*(i?k:rate)/rate,i?teal:sea,1)+
          words(91+i*178,180,(i?n*k:base*rate)+' '+u,154)),n+' × '+k+' = '+n*k+' '+u+'，较原来'+(n*k===base*rate?'相同。':n*k>base*rate?'增多。':'减少。'),
        '对照总量差为 '+Math.abs(base*rate-n*k)+' '+u+'。']];
    },
    efficiency:()=>['固定有效用水量 72 份，在课本给出的效率区间中取样，再反推取水量。',[C('方式',['漫灌','喷灌','滴灌']),R('从下限上调',0,10,5,'百分点')],([n,k])=>{
      const r=[30,70,80][n]+k,v=7200/r;
      return [head('有效水量 ÷ 效率')+repeat(3,i=>tag(50,61+i*39,['漫灌','喷灌','滴灌'][i],83)+line(99+2.6*[30,70,80][i],61+i*39,99+2.6*[40,80,90][i],61+i*39,slate,7))+
        pin(99+2.6*r,61+n*39)+track(1,k,10),
        '当前效率 '+r+'%，取水约 '+fmt(v)+' 份，未有效利用部分约 '+fmt(v-72)+' 份。','区间端点可相接。比较总取水要保持有效需求相同。'];
    }]
  });
  const arithmetic=(what,whole,den,num,unit,scale=1)=>{
    const [labelA,labelB]=what.split(' '),stepA=whole>=1000?10:1,stepB=den>=1000?10:1;
    return ['固定同期同范围，改变总量或分母。深色柱对应总量，浅色分段条对应分母。两条分别用自己的刻度。',[R(labelA,stepA,2*whole,whole,'',stepA),R(labelB,stepB,2*den,den,'',stepB)],([a,b])=>{
      const v=fmt(a*scale/b,3),base=fmt(whole*scale/den,3);
      return [head(num+' · '+unit)+repeat(2,i=>{
        const x=i?b:a,r=i?den:whole,y=63+i*51;
        return tag(74,y,(i?labelB:labelA)+' '+x,143)+rect(150,y-13,201,26,fog,2)+rect(150,y-13,100*x/r,26,i?teal:ocean,2)+
          repeat(9,j=>line(170+20*j,y-13,170+20*j,y+13,paper,1))+line(250,y-17,250,y+17,rose,2);
      })+tag(180,169,'初始 '+base+' → 现在 '+v,311,base===v?sky:mint),
        a+(scale!==1?' × '+scale:'')+' ÷ '+b+' ≈ '+v+' '+unit+'。'+(base===v?'与初始相同。':base<v?'超过初始值。':'低于初始值。'),
        '红线标初始位置。'+(scale!==1?'先用 '+scale+' 换算单位。':'')+'总量和分母一起变化时需要重新计算。'];
    }];
  };
  const shares=(category,whole,pct,amount,unit='单位')=>{
    const step=amount>=1000?10:1;
    return ['把整圈设为'+whole+'。分别移动占比与总量，观察'+category+'的量和角度。示范数据只用于换算。',[R('所占比重',0,100,pct,'%',Number.isInteger(pct)?1:.5),R('整体总量',step,amount*2,amount,unit,step)],([n,k])=>{
      const a=3.6*n,val=fmt(n*k/100,3);
      return [board()+dot(88,90,72,fog)+(n===100?dot(88,90,72,teal):n?path('M88 90V18A72 72 0 '+(n>50?1:0)+' 1 '+(88+72*sin(a))+' '+(90-72*cos(a))+'Z',teal):'')+
        dot(88,90,42,paper)+words(88,96,n+'%',77,ink,19)+tag(258,36,whole,185,sky)+tag(258,88,category,185,mint)+
        words(258,134,val+' '+unit,179,ocean,17)+track(0,n,100,34,182,292),
        whole+' '+k+unit+' 中，'+category+'占 '+n+'%，得 '+val+unit+'，其余 '+fmt(k-val,3)+unit+'。','比例相同时，实际量仍随分母改变。'];
    }];
  };
  const percentChange=(what,a,b)=>['同一口径的'+what+'用百分比表示。拖动两期读数，再对比占比差和相对增幅。',[R('前期',1,100,a,'%',.1),R('后期',0,100,b,'%',.1)],([n,k])=>[
    head(what)+[n,k].map((v,i)=>tag(52,73+54*i,v+'%',93)+rect(105,58+54*i,240,30,fog,4)+rect(105,58+54*i,2.4*v,30,i?teal:ocean,4)).join('')+
    tag(180,177,'占比变化 '+fmt(k-n)+' 个百分点',310,peach),
    '占比相差 '+fmt(Math.abs(k-n))+' 个百分点，以前期比重为基准的相对变化率约 '+fmt((k-n)*100/n)+'%。','计量百分点时直接相减，计算相对变化率还须除以前期数。']];
  const breakdown=(a,b,u,v,what)=>['同一整体中各类别互不重叠。拖动两部分的所占比重，检查合计和剩余。',[R(a,0,100,u,'%'),R(b,0,100,v,'%')],([n,k])=>{
    const over=n+k>100;
    return [head(what+' · 100%')+rect(24,65,312,43,fog,3)+rect(24,65,3.12*n,43,ocean,3)+
      rect(24+3.12*n,65,3.12*Math.min(k,100-n),43,teal,3)+(over?line(336,51,336,120,rose,5):'')+
      tag(89,138,a+' '+n+'%',160,sky)+tag(271,138,b+' '+k+'%',160,mint)+tag(180,178,over?'超出整体 '+(n+k-100)+' 个百分点':'剩余 '+(100-n-k)+'%',267,over?peach:paper),
      '两类合计 '+(n+k)+'%。'+(over?'这一组合无法同时成立。':'其他类别合计 '+(100-n-k)+'%。'),'合并类的总占比不能直接推出各自所占份额。'];
  }];
  const delta=(metric,a,b,unit,step=1)=>{
    const max=Math.max(a,b)*2;
    return ['沿共同刻度比较'+metric+'。分别调整基准值和对照值，判断变化方向。',[R('基准',0,max,a,unit,step),R('对照',0,max,b,unit,step)],([n,k])=>[
      head(metric)+[n,k].map((v,i)=>rect(26,52+i*52,302,18,fog,3)+rect(26,52+i*52,302*v/max,18,i?teal:blue,3)+
        words(180,90+i*52,(i?'对照 ':'基准 ')+v+' '+unit,279)).join('')+
      tag(180,177,'相差 '+fmt(Math.abs(k-n),3)+' '+unit,277,peach),
      '对照值较基准'+(n===k?'相同。':(k>n?'高 ':'低 ')+fmt(Math.abs(k-n),3)+unit+'。'),'相减时先确认年份、范围和单位可比。']];
  };
  const density=(a,b,mult=1,small=false)=>{
    const area=small?10000:1;
    return ['调节常住人口和用地。网格内的人口点只显示总量，面积框等比缩放。',[R('人口',a/4,a*2,a,mult===1?'人':'万人',a/20),R('面积',b/4,b*2,b,small?'万km²':'km²',b/20)],([n,k])=>{
      const d=fmt(n*mult/(k*area),2),w=Math.sqrt(k/b)*95;
      return [board()+rect(96-w/2,92-w/2,w,w,mint,3,forest)+
        repeat(Math.round(20*n/a),j=>dot(96-w*.4+(j*7%8)*w*.115,92-w*.38+Math.floor(j/8)*w*.19,2.6,forest))+
        tag(262,50,Math.round(20*n/a)+' 点',144)+words(262,95,d,171,ocean,21)+words(262,123,'人 / km²',144)+track(1,k-b/4,b*1.75),
        '每点 '+fmt(a*mult/20)+' 人。'+fmt(n*mult)+' 人 ÷ '+fmt(k*area)+' km² ≈ '+d+' 人/km²。','比较人口疏密要同时核查实际人数和面积。'];
    }];
  };
  const dual=(what,labels,u,v,units)=>{
    const [a,b]=labels.split(' '),[x,y]=units.split(' ');
    return ['切换左、右轴的读数，再调整第二种指标。两轴量纲不同，线柱相交不表示数值相等。',[C('读取',[a,b]),R(b,0,2*v,v,y,v/10)],([n,k])=>[
      head(what)+line(35,55,35,152,blue,2)+line(325,55,325,152,rose,2)+line(35,152,325,152,ink,2)+
      repeat(3,i=>rect(64+96*i,152-[36,48,67][i],45,[36,48,67][i],n?sea:blue,3))+
      path('M86 71L182 '+(152-48*k/v)+'L278 92','none',rose,n?4:2)+dot(182,152-48*k/v,5,rose)+
      tag(89,179,u+' '+x,161,n?paper:sky)+tag(271,179,k+' '+y,164,n?peach:paper),
      '中间时点，'+(n?'红线对应右轴的'+b+' '+k+y:'蓝柱对应左轴的'+a+' '+u+x)+'。','先读图例与相应纵轴，比较趋势之前还要确认横轴时间相同。']];
  };
  register([
    ["population-density-denominator","用面积校正人口数比较人口密度","人口密度是总人口除以面积。不同面积的区域可以用相同面积单位后再比较。",'density',6000,50],
    ["city-population-scale","对齐人口与面积的单位估算城市人口密度","用全市人口和全市面积估算平均人口密度，要核对统计年份、空间范围及数字单位。",'density',2200,1.6,10000,true],
    ["hong-kong-density","从人口规模和土地面积理解香港的人口密度","判断人口密度需同时关注同一范围内的人口和陆地面积。楼宇密集的景观可作观察线索，具体数值依赖统计。",'density',24,12,10000],
    ["xiang8-upper-density-unit-cancellation","用万人和万平方千米估算区域人口密度","活动把东部沿海和西部内陆地区的面积、人口与密度三项并排，要求计算比较。",'density',960,12,10000,true],
    ["gded8-upper-density","用单位面积人数解释人口疏密图","中国人口分布图用密度表现人口在空间上的不均衡。",'density',24,1200,10000],
    ["china-water-resources-total-seasonal-and-per-person-balance","用区域和季节两种尺度判断中国水资源供需","我国水资源空间分布不均，总体南方较多、北方较少，年内许多流域夏秋来水较多。可供水量还受到水质、水利工程、环境用水和实际取用限制。比较地区可同时观察总量、人均量和季节供需。",'arithmetic','水量亿m³ 人口万人',24,600,'人均水量','m³/人',10000],
    ["compare-grain-output-and-population-shares-to-infer-relative-per-capita-production","用粮食产量与人口占比解释人均粮食产量","地区产量占全国的比例除以地区人口占全国的比例，得到两个人均产量之比。人均产量反映生产条件，要估计实际外销量还需消费、库存和调运资料。",'arithmetic','粮食份额% 人口份额%',18,6,'人均相对全国','倍'],
    ["region-share-density","比较区域人口占比与面积占比","人口占比以总人口为分母，面积占比以总面积为分母。同一范围同一时期，前者除以后者可比较区域与总体的人口密度。",'arithmetic','人口份额% 面积份额%',30,20,'密度相对全国','倍'],
    ["compare-total-land-and-per-resident-cropland-with-the-right-indicator","分别比较国土总面积和人均耕地面积","第14页表D并列陆地面积、人均草地、人均耕地、人均森林。图E单列陆地面积，图F单列人均耕地面积，两项使用不同单位。",'arithmetic','耕地万亩 人口万人',60,40,'人均耕地','亩/人'],
    ["xiang8-upper-land-per-capita","比较国土面积排名和人均土地面积","多国陆地面积和人口资料用于解释总量与人均量差别。",'arithmetic','土地公顷 人口',100,200,'人均土地','公顷/人'],
    ["gded8-upper-percapita","比较耕地总量与人均耕地的相对大小","保护耕地的讨论同时考虑总量、人均量和后备资源。",'arithmetic','耕地亩 人口',3600,1200,'人均耕地','亩/人'],
    ["compare-population-growth-bars-with-unequal-year-spans-using-a-shared-time-base","比较人口柱差时把不同的经历年数换成同一时间口径","图4-1横轴标出的年份间距并不全相同，阅读增长快慢需要对照实际年份而非图面柱距；纵轴人口单位为亿人。",'arithmetic','人口增量万 年数',80,10,'年均增加','万人/年'],
    ["country-ratio-base","用指定国家为基准换算人均指标的相对值","表7.2提示把海地的人均国内生产总值作为一进行比较。",'arithmetic','乙国值 甲国基准',50,10,'人均值之比','倍'],
    ["grain-total-per-capita","把粮食总产量换成同期人均产量比较","读粮食产量曲线和人均标注时，注意吨、千克和人口数量级。总产量增加不一定意味着人均产量按相同比例增加。",'arithmetic','粮食万吨 人口万人',24,60,'人均产量','kg/人',1000],
    ["match-population-pressure-claims-to-different-resource-and-service-indicators","分别用资源和公共服务指标检验人口变化带来的压力","第67页漫画呈现饮水、耕地和环境等不同压力，正文还谈就业、教育及老龄化。相同人口变化不能替代各类影响指标。",'arithmetic','饮水吨 人口',70,350,'人均可供水','kg/人',1000],
    ["separate-a-rail-lines-design-speed-from-a-whole-trip-average","用线路长度和实际耗时区分高铁设计时速与行程平均速度","第38页图B给出铁路网主干线，阅读框说部分高速铁路有给定的设计时速。该页未给某趟车的实际行程耗时。",'arithmetic','路程千米 时长小时',600,3,'行程平均速度','km/h'],
    ["read-a-freshwater-slice-with-its-own-whole-before-converting","读淡水分图时先认清分母再换算全球占比","第5页图A用全球水量图中的淡水小扇区接出淡水构成图。前一图用全球水量作整体，后一图以淡水为整体。",'shares','冰川','全部淡水',60,150],
    ["keep-container-volume-and-total-goods-trade-denominators-distinct-in-a-transport-case","用分母理解运河案例中的货运占比","第127页续写运河运输占全球全部货物贸易量的比例，并配世界主要航线及港口图。课堂迁移比较不同分母的纸面资料。",'shares','运河货运','全球货物贸易量',12,500,'万吨'],
    ["population-increment-denominator","区分大洲人口占比与同期新增人口占比","亚洲人口材料既给出某年的总人口，也比较一段时期内的新增人口。",'shares','某洲新增人口','同期全球新增人口',50,80,'万人'],
    ["ageing-share-not-count","用年龄构成图分辨老年人口比例和人数","图8.7按年份展示日本各年龄组的人口比重。",'shares','老年人口','同地总人口',30,500,'万人'],
    ["outsourcing-income-shares","区分服务外包收入来源占比与订单数量占比","图8.36按来源地显示印度服务外包收入的构成。",'shares','来自甲地的收入','服务外包总收入',60,120,'万元'],
    ["energy-statistic-bases","区分储量、产量与出口量各自的世界占比","图8.42分别比较俄罗斯能源储量、产量和出口量的世界份额。",'shares','该国出口量','全球天然气出口量',20,360,'亿m³'],
    ["export-share-dependence","辨认出口收入结构变化能说明的依赖程度","图8.43按年份列出石油、天然气出口收入在总出口收入中的比重。",'shares','能源出口收入','出口总收入',70,400,'亿元'],
    ["import-export-partner-axis","分清进口来源、出口去向和商品种类的统计图","图9.47等资料分别说明澳大利亚商品结构与贸易对象。",'shares','出口到甲地','全部出口金额',30,200,'万元'],
    ["carbon-chart-sample-boundary","读森林碳储量饼图时限定统计对象为所列遗产地","跨学科学习要求按热量带整理世界遗产地的森林碳储量资料。",'shares','热带林储碳','所列遗产地储碳',60,850],
    ["urban-share-denominator","从城镇人口数量和比重还原城乡人口关系","城镇人口图中的人数与占比要配合同期总人口来读。人数相同时，不同的总人口也会使城镇人口比重不同。",'shares','城镇人口','地区总人口',60,500,'万人'],
    ["industry-world-share","区分工业增加值全球占比上升和本国产值增加","读各国工业增加值占比图时，分子是本国该项数值，分母是同年全球合计。仅凭占比变化，不能直接算出本国增加值变化了多少。",'shares','甲国工业增加值','全球工业增加值',15,80,'万亿元'],
    ["grain-share-and-per-head","把粮食总产量占比和人均产量分开读","扇形图中的粮食份额以全国总产量作整体，人均粮食产量用本地人口作分母。两项指标不能直接比较大小。",'shares','东北粮食产量','全国粮食总产量',25,1000,'万吨'],
    ["basin-urban-shares","用城镇人口占比对照长江不同河段的发展","城镇人口占比反映当地人口构成，比较长江上中下游时应统一年份，并区分比例与人口规模。",'shares','城镇常住人口','区域常住人口',50,800,'万人'],
    ["xiang8-upper-population-line-and-city-share","辨别人口分界线两侧占比与城乡构成","黑河至腾冲一线的阅读材料讨论空间分布，页下另以扇形图比较不同年份的城乡人口。",'shares','界线东南侧人口','全国人口',93.5,100,'份'],
    ["xiang8-upper-energy-mix","分清能源消费结构中的比重和总量","能源消费构成图以不同分项展示我国能源利用的结构特点。",'shares','煤炭消费','能源消费总量',50,200],
    ["gded8-upper-share","由土地构成图还原某类用地面积","土地利用统计把多种用地面积换算成占总面积的比例。",'shares','林地面积','县域总面积',40,900,'km²'],
    ["gded8-upper-fresh","按不同分母读地球水体构成图","水体构成图从全部水量和淡水量两个范围表示不同份额。",'shares','淡水湖泊','全球淡水总量',2,500],
    ["gded8-upper-mix","读能源消费构成时兼顾份额与总量","能源消费结构图按年份表示不同能源所占的份额。",'shares','煤炭消费量','能源消费量',60,500],
    ["gded7-upper-shares","由海陆所占比例还原陆地面积","海陆分布部分列出全球陆地面积与海洋面积。",'shares','海洋面积','全球表面积',71,100,'份'],
    ["service-share","读北京产业构成表时区别占比变化和总量变化","产业构成表给出各产业占比。比较两个年份的同一列可算出相差的百分点，若要判断产值仍需总量资料。",'percentChange','第三产业占比',77.6,83.8],
    ["urban-rural-change","辨读城镇化率与建成区面积的变化","城镇化率描述城镇人口在总人口中的比例，建成区面积描述土地范围。两者体现城镇化的不同侧面。",'percentChange','城镇人口比重',28,58],
    ["shanghai-shares","比较上海产业构成图中各类比重的变化","两期产业构成图需先对应产业类别和年份。占比升降反映结构变化，具体产值还要结合总量。",'percentChange','第二产业占比',57.3,25.7],
    ["export-sector-share","根据货物出口构成图还原各类出口额","读出口构成图时，先核对整圆代表的年份和出口总额。图中各类若互不重复，可以相加并用剩余比例核对未标类别。",'breakdown','货物甲','货物乙',45,35,'货物出口总额'],
    ["xiang8-upper-terrain-share-total","用地形构成图求合并类别所占份额","活动用扇形图和表格呈现地形类型构成，并引出山区生产利用的思考。",'breakdown','山地','丘陵',34,16,'区域总面积'],
    ["asia-relief-group-shares","辨认地形占比图中合并统计的类别","环形图每个扇区表示图例标明的一组地形。若山地和高原合列，只能读出两者的合计占比，拆分时还需要其中一类的单独数据。",'breakdown','山地与高原','平原与丘陵',75,25,'地形构成'],
    ["asia-group-share","由合并占比判断能否比较单项地形","合并统计给出一组地形的总占比。可以比较组与组的合计，无法从合计唯一确定组内各项。",'arithmetic','山地高原km² 平原丘陵km²',75,25,'合并组面积之比','倍'],
    ["world-rainfall-field-equator-interior-and-rain-shadow","从全球雨量图识别湿地带、干地带和地形例外","世界不少赤道附近地区降水较多，部分回归线附近陆地和内陆地区较少。海陆位置、气流和山地改变局部雨量。读图时应先核对年雨量的单位与色阶，再寻找海岸到内陆和山地两侧的差别。",'delta','年降水量',200,2000,'mm',50],
    ["regional-gap-comparison","用两地同口径指标检验区域差距是否缩小","页面从区位、自然条件和经济基础认识区域发展差异，介绍区域协调发展。",'delta','人均年收入',4,3,'万元',.1],
    ["gded8-upper-increase","区分人口总数上升与新增人数减少","历年人口资料既可读各时点人数，也可比较相邻时期的增量。",'delta','常住人口',68,72,'万人'],
    ["gded7-upper-growth","从出生率与死亡率求自然增长率","人口变化部分给出了出生率和死亡率之间的数量关系。",'delta','死亡率与出生率',8,13,'‰'],
    ["gded8-upper-annual","用同年资料对照水量和降水量的变化","多年水资源总量和平均降水资料按年份并列。",'dual','年度水量与降水','水量 降水',12,600,'亿m³ mm'],
    ["read-population-and-cropland-per-person-on-their-own-dual-axis-scales","按两条纵轴分别读人口与人均耕地的变化","第19页复习题把人口数与人均耕地面积放在同一历史图上，各自用不同纵轴单位和标注线。二者比较须按各自的轴。",'dual','人口与人均耕地','人口 人均耕地',300,1.5,'万人 亩/人'],
    ["population-dual-axis","分轴读取人口总数与人口增长速度","一幅图可以同时表示人口规模和增长速度。先看两侧纵轴的单位，增长速度下降时，若增长仍为正，总数仍会增加。",'dual','人口与增长率','总人口 增长率',84,2,'万人 %'],
    ["population-change-births-deaths-and-net-migration","用出生、死亡和迁移解释人口数变化","出生人数减死亡人数表示自然增加量，迁入人数减迁出人数表示迁移净量。两量按同一地区和时段合并，可以说明忽略其他口径变化时总人口为何增减。比较地区增长快慢还应看基数。",'population'],
    ["xiang8-upper-age-group-overlap","识别老年人口占比中的年龄范围重叠","材料并列同一时期60岁及以上、65岁及以上两种口径，并提出社区调查任务。",'age',0],
    ["gded7-upper-ages","核对老年人口占比的年龄起点","英国案例介绍人口老龄化及相应的社会服务需求。",'age',1],
    ["xiang8-upper-provincial-bar-threshold","在省级行政区人口柱状图中按阈值计数","分省人口柱状图用万人作单位，活动要求分别统计达到不同人口规模的省级行政区。",'threshold',0],
    ["gded8-upper-floor","把耕地保护下限和实际面积区分开","耕地红线材料将最低保有要求与粮食生产联系起来。",'threshold',1],
    ["survey-boundary","为公共场所分布调查划定统一范围","公共设施的分布调查要明确起点、范围和记录对象。同一张图中的实查点与范围外资料须分开统计。",'threshold',2],
    ["recover-total-energy-from-constant-price-gdp-intensity","用可比价产出和能耗强度判断总能耗","单位产出的能耗与同一口径的总产出相乘得到总能耗。跨年比较须统一价格口径；强度下降时，若产出增长较快，总量仍可能增加。",'product',0],
    ["compare-resource-use-per-person-before-inferring-national-total-use","先核人均与年份，再判断资源消耗总量","第97页图10.8分项比较2020年美国与世界人均石油、天然气、用电和用水量。",'product',1],
    ["read-steel-input-shares-with-year-specific-denominators","用分年原料口径解释钢铁原料份额变化","图3.19并列三年炼钢原料构成，并另列钢产量。“为什么说废钢铁不‘废’”说明再利用的用途。题组区分构成分母、产品产量和原料绝对用量。",'product',2],
    ["gded8-upper-sown","分别记录实际耕地与全年播种面积","粮食作物播种面积曲线的统计对象是各季播种面积。",'product',3],
    ["xiang8-upper-preserve-market","从保鲜时间理解农产品销售半径","农业科技材料介绍生产条件变化及储存保鲜对市场的影响。",'product',4],
    ["xiang8-upper-grain-bases","从余粮调出理解商品粮基地","粮食供给材料和商品粮基地活动引导区分生产与对外供应。",'delta','收粮与留用',90,60,'万吨'],
    ["read-stacked-fisheries-bars-with-common-time-averages","用堆叠柱读取捕捞、养殖和年均总量","图3.22以堆叠柱比较不同时段的海洋捕捞和海水养殖年均产量。题组读柱的分段高度和时间口径；模拟数字另给。",'stack'],
    ["river-city-corridor","辨认长江沿线城市群和连接通道","城市群表示城市集聚的范围，发展通道反映区域联系，读图时不能把二者都当行政边界。",'legend','e城市群范围 r运输通道 c城市','面积表示范围，线表示联系。'],
    ["railway-terrain","根据地形和沿线聚落比较铁路选线条件","山区铁路常受地势起伏制约。分析沿线建设条件时，可将路线图、地形和聚落图共同对读。",'layers',[3,1,0]],
    ["population-explanation","对照地形交通资料检验人口分布的解释","人口分布可能同时受地形、交通和经济活动影响。提出一种解释后，可选择与这一因素相应的地图来检验。",'layers',[1,3,11]],
    ["locate-a-city-heat-island-peak-along-a-matched-time-urban-temperature-transect","用城市剖面地温曲线比较中心与郊区","图5-27把城区、郊区和地面气温变化曲线放在同一剖面，帮助读局地相对温差，不据一张图确认整年城市差异。",'tempPairs','市中心 郊区','午间 夜间',[29,23],[27,19]],
    ["taiwan-relief-rainfall-and-western-settlement-pattern","用台湾岛东西地形剖面解释生产和聚居差异","台湾岛中部偏东山地较多，西部有较多平原，东部也有局部较低谷地。地形和季节性气流影响降水、土壤与水文。许多城市和生产活动集中在西部较低地区，仍应核对交通、产业与用地史。",'section','西东','1西部平原 6中部山地 2东部低地'],
    ["river-city-country-table","沿中南半岛河道把城市与所在国配成一行","活动要求列出城市、邻近的大河和所在国家。",'route','城河内 城曼谷','越南·红河 泰国·昭披耶河','中南半岛两城资料'],
    ["population-distribution-density-pattern-and-exceptions","用人口密度地图解释人口分布的区域差异","世界人口在湿润、地势较平且交通便利的不少地区较集中，干旱、严寒或高海拔环境的许多区域相对稀疏。产业发展、交通联系和历史聚居会造成例外。应结合观察尺度及同口径的人口密度图核对解释。",'settlement',0],
    ["settlement-urban-rural-land-use-multiple-indicators","用土地利用和服务范围辨认城镇与乡村","城镇常见较紧凑的建成区和面向较多人群的公共服务集聚，乡村常见较低密度的住地与农业土地相间。城郊可以同时出现多种景观。判断某处聚落时应比对土地利用图、现场调查和设施服务范围。",'settlement',1],
    ["measure-village-spacing-in-matched-northeast-terrain-windows","在等面积图框中比较平原和山地村落疏密","本页正文比较松嫩平原、辽河平原等区域较密集的乡村与山地丘陵较分散的乡村，并列出地形和气候背景。",'settlement',2],
    ["pep-seven-upper-rural-signs","合看生产活动和建筑分布辨认聚落","本页将常见生产方式与房屋密度、商业服务设施并列比较。识别景观应把多项线索放在一起。",'settlement',3],
    ["gded7-upper-settle","从建筑排列读出聚落形态","聚落分布示意展示团块状和沿线延伸等形态。",'settlement',4],
    ["oasis-town-overlap","把新疆绿洲与城镇分布图放在一起读","盆地边缘的绿洲水源相对较好，城镇常集中于这些地带，可叠图辨认聚集与例外。",'settlement',5],
    ["gded7-upper-delta","借平原与河网资料解释人口集聚","孟加拉国活动对照南亚人口密度图和当地水文环境。",'settlement',6],
    ["asia-population-and-economy-at-two-scales","用人口和经济地图描述亚洲内部差异","亚洲部分河谷、平原和沿海地区人口集聚，干旱、高寒等环境中的不少区域人口较疏。亚洲不同经济体在人均产出、产业和对外联系上有差异。描述时要注明空间尺度和年份，并保留地区内部的例外。",'settlement',7]
  ],{
    arithmetic,shares,percentChange,breakdown,density,delta,dual,legend,layers,tempPairs,section,route,
    population:()=>['把人口自然变化与净迁移两笔账分开。暂不考虑区划、统计范围等变化。',[R('出生',0,1500,800,'人',50),R('死亡',0,1500,600,'人',50),R('净迁入',-1200,1200,-300,'人',50)],([n,k,h])=>{
      const v=n-k;
      return [head('左减右增 · 人口收支')+line(180,42,180,152,slate,2)+[v,h,v+h].map((r,i)=>rect(180+Math.min(r,0)*.055,46+36*i,Math.abs(r)*.055,28,r<0?orange:teal,2)+
        words(180,66+36*i,['自然','迁移','合计'][i]+' '+r,141)).join('')+track(2,h+1200,2400),
        '自然变化 '+v+' 人，加净迁入 '+h+' 人，人口净变化 '+(v+h)+' 人。','负的净迁入表示迁出超过迁入。'];
    }],
    age:q=>['用不重叠的年龄段统计，再把纳入起点从 60 岁改到 65 岁。',[C('统计起点',['60 岁','65 岁'],q),R('观察年龄',58,72,65,'岁')],([n,k])=>[
      head('60 岁及以上共 260 人')+rect(25,65,84,59,n?fog:sand,3)+rect(109,65,226,59,teal,3)+
      words(68,89,'60～64',80)+words(68,114,'70 人',78)+words(219,89,'65 岁及以上',187)+words(218,114,'190 人',130)+
      words(180,150,'本次计入 '+(n?190:260)+' 人',210)+track(1,k-58,14),
      k+' 岁'+(k>=60+5*n?'达到':'未达到')+'当前统计起点。','65 岁及以上组已包含在 60 岁及以上组内，不能重复相加。']],
    threshold:q=>{
      const u=['万人','公顷','分钟'][q],points=[[3250,5000,6300],[480,600,730],[18,23,26]][q],limit=[5000,600,20][q];
      return ['移动阈值，比较含边界和不含边界的筛选结果。图中数值为示例。',[R('阈值',0,limit*1.5,limit,u,[250,10,1][q]),C('规则',q===2?['不超过','少于']:['不少于','多于'])],([n,k])=>{
        const cmp=v=>q===2?k?v<n:v<=n:k?v>n:v>=n,y=t=>147-106*t/(limit*1.5);
        return [head('参考线 · '+n+u)+points.map((v,i)=>rect(51+103*i,y(v),52,147-y(v),cmp(v)?teal:fog,2)+words(77+i*103,163,v,95)).join('')+
          line(24,y(n),336,y(n),rose,2,'5 4')+track(0,n,limit*1.5,29,182),
          (k?'严格比较。':'包含边界。')+'有 '+points.filter(cmp).length+' 项满足条件。'+(points.includes(n)?'恰好等于阈值者'+(k?'不计入。':'计入。'):'没有恰好等于阈值的记录。')];
      }];
    },
    product:q=>{
      const [a,b,x,y,u]=[
        ['产出万元','单位能耗',120,8,'单位'],['人口万人','人均消耗',80,5,'万单位'],['原料总量','废钢份额%',150,40,'吨'],['实地亩数','满种季数',40,2,'亩'],['日行千米','保鲜天数',280,2,'千米']
      ][q];
      return ['用矩形宽、高分别表示两项因素。固定一个因素，再比较乘积。'+(q===4?'忽略装卸与停留时间。':''),
        [R(a,1,x*2,x),R(b,1,q===3?3:y*2,y)],([n,k])=>{
          const v=fmt(n*k/(q===2?100:1));
          return [head(a+' × '+b)+frame(26,42,228,112,10,5)+rect(26,154-k*112/(q===3?3:y*2),n*114/x,k*112/(q===3?3:y*2),teal,0)+
            tag(303,92,v,96)+tag(180,178,v+' '+u,177),n+' × '+k+(q===2?'%':'')+' = '+v+' '+u+'。','只有一项变化时才能直接据它判断总量的方向。'];
        }];
    },
    stack:()=>['调节捕捞和养殖的年均量。把柱顶刻度减去下段高度，核对上段。',[R('捕捞',0,60,25,'万吨'),R('养殖',0,60,45,'万吨')],([n,k])=>[
      head('海水产品年均产量')+rect(68,173-n,84,n,ocean,1)+rect(68,173-n-k,84,k,teal,1)+
      line(45,173-n-k,181,173-n-k,rose,2)+line(45,173-n,181,173-n,slate,1)+
      tag(252,69,'总量 '+(n+k),160)+tag(252,111,'养殖 '+k,160,mint)+tag(252,152,'捕捞 '+n,160,sky),
      '上段为 '+(n+k)+' − '+n+' = '+k+' 万吨。上段的顶端表示总量。']],
    settlement:q=>{
      const names=['低地与山地','城镇与乡村','等面积比较','住房与农田','河流沿岸','盆地与绿洲','平原与河网','两个样区'];
      const focus=q===5?'绿洲':q===4?'河岸':'甲区';
      return ['观察'+names[q]+'的虚构样区。两侧等面积，每点代表一个居民点。切换图层后核对自然和人文线索。',[R(focus+'点数',1,12,q===3?3:9,'处'),C('底图',['显示','隐藏'])],([n,k])=>{
        const river=q===4||q===6,urban=q===1||q===3;
        return [split(focus,'对照区')+repeat(2,i=>place(91+178*i,99,rect(-73,-55,146,110,k?paper:q===5?sand:mint,4)+
          (k?'':q===5?(i?'':oval(-24,2,42,47,leaf)):river?line(-72,41,71,-39,sea,8):urban?i?frame(-71,-51,142,102,5,4,forest):line(-71,0,71,0,slate,5):i?peak(9,27,1):'')+
          repeat(i?4:n,j=>{
            const a=q===5&&!i?-50+17*(j%4):river?-62+j*11:-54+35*(j%4),b=river?20-6*j:-35+34*Math.floor(j/4);
            return urban?house(a,b+8,.65):dot(a,b,5,rose,paper,1);
          })))+track(0,n-1,11),
          '同面积下，'+focus+' '+n+' 处，对照区 4 处。'+(k?'缺少环境图层，不能定位对应关系。':'可沿底图核对分布位置。'),'居民点数不能直接当作人口数。'];
      }];
    }
  });
  const skyboard=()=>board(night)+repeat(44,i=>dot(8+i*61%345,7+i*i*37%183,.5+i%3*.36,i%2?paper:sea));
  const orb=(x,y,r,c)=>dot(x,y,r,c,paper,.8)+fade(.17,oval(x-r*.32,y-r*.26,r*.56,r*.57,paper));
  const blueOrb=(x,y,s=1)=>place(x,y,orb(0,0,40,blue)+path('M-34 -17L-17 -32L12 -24L0 -6L-25 -8L-16 5L-26 11Z M0 15L20 -4L35 3L21 29L2 33Z',leaf),s);
  const bodies=['水星','金星','地球','火星','木星','土星','天王星','海王星'];
  const planetOrder=q=>['从太阳向外逐个选中行星。只改变图示间距，检验相邻关系是否随之改变。实际大小和间隔均未按比例。',[C('行星',bodies,q===1?1:2),C('图示',['等距排开','压缩外侧'])],([n,k])=>{
    const x=i=>k?53+42*i-1.4*(i-3)**2:49+39*i;
    return [skyboard()+sun(14,96,.85)+repeat(8,i=>tap(0,i,place(x(i),96,
      (n===i?dot(0,0,18,'none',gold,2):'')+
      (i===2?blueOrb(0,0,.25):orb(0,0,[6,9,10,7,14,11,9,8][i],[slate,sand,sea,clay,orange,sand,sea,blue][i]))+
      (i===5?oval(0,0,17,4,'none',paper,1):'')+words(0,i%2?42:-30,bodies[i],49,paper,13))))+
      tag(180,23,'由近到远 · 第 '+(n+1)+' 颗',203)+tag(180,173,bodies[n],188,peach),
      bodies[n]+'排行第 '+(n+1)+'，'+(n?'内邻'+bodies[n-1]+'。':'最靠近太阳。')+(n<7?'外邻'+bodies[n+1]+'。':'本图无更外侧行星。')];
  }];
  const rotation=q=>['从北极上方看，阳光来自右侧。拖动小时，跟踪赤道标记由白昼进入黑夜。忽略折射，按春分日近似。',[R('经过',0,24,[2,0,5,19][q],'小时'),C('第二标记',['不显示','东侧 30°'],q===3?1:0)],([n,k])=>{
    const a=n*15,phase=t=>Math.abs(cos(t))<.0001?sin(t)>0?'日落附近':'日出附近':cos(t)>0?'白昼':'黑夜';
    return [skyboard()+dot(112,84,69,'#263f58',sea,1.4)+path('M112 15A69 69 0 0 1 112 153Z',sea)+
      repeat(24,i=>place(112,84,line(63,0,68,0,paper,1),1,-i*15))+
      line(112,15,112,153,paper,1,'3 4')+pin(112+68*cos(a),84-68*sin(a))+
      (k?pin(112+68*cos(a+30),84-68*sin(a+30),forest):'')+
      repeat(3,i=>arrow(292,48+i*26,197,48+i*26,gold,2))+sun(322,73,1.05)+tag(264,138,'转过 '+a+'°',154)+track(0,n,24),
      '红点从正午开始，'+n+' 小时后在'+phase(a)+'。'+(k?'东侧绿点在'+phase(a+30)+'。':'')+'平均每小时 15°。','日照分界线理想化为直线。'];
  }];
  const arc=(x,y,r,start,end,c,w=5)=>{
    if(start===end)return '';
    if(end-start>=360)return dot(x,y,r,'none',c,w);
    return path('M'+(x+r*cos(start))+' '+(y+r*sin(start))+'A'+r+' '+r+' 0 '+(end-start>180?1:0)+' 1 '+(x+r*cos(end))+' '+(y+r*sin(end)),'none',c,w);
  };
  const clocktime=t=>String(((t%24)+24)%24).padStart(2,'0')+':00';
  const annular=q=>['每格代表一小时。先定起点，再按时长着色。'+(q?'观察时段不能代替完整昼长。':'一圈代表 24 小时。'),[R('起点',0,23,q?18:5,'时'),R(q?'观察时长':'昼长',0,24,q?12:16,'小时')],([n,k])=>[
    skyboard()+dot(99,98,71,'none',slate,16)+arc(99,98,71,15*n-90,15*(n+k)-90,gold,16)+repeat(24,i=>place(99,98,line(64,0,78,0,night,1),1,15*i))+
    words(99,105,k+' h',100,paper,21)+tag(267,58,clocktime(n)+' 起',155)+tag(267,101,(n+k>=24?'次日 ':'')+clocktime(n+k)+' 止',156)+
    tag(267,147,k+' / 24',135,mint),k+' 小时占整圈约 '+fmt(k/24*100,1)+'%。'+(q?k===24?'覆盖整天，仍须确认全程未落。':'不足全天。':'夜长 '+(24-k)+' 小时。')]];
  const localTime=q=>['甲乙在相近赤道纬度，位于东经。只比较地方太阳时，每相差 1° 约相差 4 分钟。',[R('甲东经',75,135,q?100:105,'°'),R('乙东经',75,135,115,'°')],([n,k])=>{
    const delta=(k-n)*4;
    return [head('地方太阳时 · 东侧偏早见日出')+frame(30,45,300,105,12,3)+[n,k].map((v,i)=>line(30+5*(v-75),45,30+5*(v-75),150,i?forest:rose,2)+
      pin(30+5*(v-75),68+52*i,i?forest:rose)).join('')+tag(180,179,'时差 '+Math.abs(delta)+' min',247),
      '甲红乙绿。'+(delta?(delta>0?'乙':'甲')+'在东侧，地方太阳时快约 '+Math.abs(delta)+' 分钟。':'两点经度相同。'),'按教材简化，其他条件对齐再比较地方正午或日出。'];
  }];
  const mission=q=>{
    const groups=[
      [['近地实验','空间站',0],['探月任务','月球',1],['探火任务','火星',2]],
      [['月面取样','采样点',1],['离开月球','返回途中',3],['送回地球','返回地球',4]],
      [['绕','环月飞行',1],['落','着陆月面',1],['回','返回地球',4]],
      [['进入太空','航天飞行',0],['着陆月球','月面活动',1]],
      [['环绕','火星轨道',2],['着陆','火星表面',2],['巡视','表面移动',2]]
    ],rows=groups[q];
    return ['选择目标或阶段，再给探测器定位。图中距离、球体与设备大小均不按比例。',[C('记录',rows.map(r=>r[0])),C('观察',['设备位置','路径线索'])],([n,k])=>{
      const [name,where,i]=rows[n],orbit=i===0||q===0||n===0&&(q===2||q===4),x=i===0||i===4?84:i===3?180:272,
        u=q===4&&n===2?x+28:x,v=orbit?33:i===3?73:i===4?53:q===4&&n===2?67:59;
      return [skyboard()+blueOrb(84,104,1.27)+orb(272,105,45,i===2?clay:slate)+
        (k?orbit?oval(x,105,66,72,'none',gold,2):i===3||i===4?arrow(236,66,99,53,gold,2):arrow(x,19,u,v,gold,2):'')+
        place(u,v,rect(-12,-7,24,14,ivory,2)+rect(-28,-5,13,10,teal,1)+rect(15,-5,13,10,teal,1))+
        tag(179,180,where,233),name+' · '+where+'。'+(k?'金色线表示相关轨道或位移。':'白色方块代表飞行器。'),'区分飞行目标、到达位置与实际完成的动作。'];
    }];
  };
  register([
    ["earth-solar-system-maps-and-scale-labels","读图说明地球在太阳系中的位置","地球绕太阳公转，按与太阳的平均距离排序是第三颗行星。太阳系属于银河系。天体图常需要压缩轨道距离或放大天体图标，读图时可以先确认中心天体、轨道的由内向外顺序和比例标记。大气与稳定的地表液态水等条件支持人类在地球上生活。地球迄今是人类唯一的家园。",'planetOrder',0],
    ["gded7-upper-order","把地球放回行星轨道序列","课文按离太阳平均距离先后排列八颗行星。",'planetOrder',1],
    ["gded7-upper-planets","按展示目标检查太阳系模型","主题活动要求制作太阳系模型并演示太空探索。",'planetOrder',2],
    ["separate-orbital-order-from-drawn-spacing","读行星示意图时分清轨道顺序和实际间距","先读图注，再沿标出的次序定位地球。只要顺序正确，把行星画得更大或把空隙画得更宽，都不改变谁在内侧。比较平均轨道距离时，应查同一单位下的日距数据。",'planetOrder',3],
    ["space-mission-observation-target-and-evidence","用观测对象比较探月、探火与空间站任务","绕月观测可为月面地形测绘提供资料，火星巡视能在选定着陆区开展地表观测，空间站在近地轨道上可支持长期实验。用公开任务记录说明我国航天成就时，可以根据任务的实际观测对象、数据和时段判断它解决了什么问题。",'mission',0],
    ["change-five-moon-sample-location-and-evidence","用嫦娥五号的采样记录说明探月成果","嫦娥五号在2020年完成中国首次月球样品采集返回。科学家可以在地面测定送回样品的组成和年龄。样品主要代表采集地点及其地质来历，讨论月球其他区域时应合用其他地点的样品和遥感资料。",'mission',1],
    ["gded7-upper-moon","按目标区分探月的绕、落与回","嫦娥工程简介把探月目标分为环绕、着陆和返回。",'mission',2],
    ["gded7-upper-events","从人物年表辨认入太空和登月","人类航天历程按人物和日期区分进入太空与登陆月球。",'mission',3],
    ["mars-orbit-landing-rover","从探测器位置辨别环绕、着陆和巡视","看探测器在火星上空、降落地点还是地表移动路径上。环绕器在轨运行，着陆平台降到地面，火星车驶离平台后可开展巡视。",'mission',4],
    ["gded7-upper-daily","由自转一周估算转过的角度","本页介绍地球自转的方向和大致周期。",'rotation',0],
    ["gded7-upper-shadow","从受光半球辨认白昼与黑夜","地球不透明的特点和光照图解释昼半球与夜半球。",'rotation',1],
    ["gded7-upper-marker","跟踪同一地点在光照模型中的变化","模拟活动让代表地点的标记随地球仪转动。",'rotation',2],
    ["east-west-sunrise","区分同一时刻的天色和统一钟表时间","在同一时刻，东西相距较远的地点受太阳照射的情况可能不同。统一使用的钟表时间不能代替当地天色。",'rotation',3],
    ["earth-rotation-longitude-local-solar-noon","用自转方向和经度解释地方太阳时先后","地球自西向东转动，面向太阳的地点随自转改变。在同一相邻经度范围，偏东地点通常先经过太阳正午。日常钟表采用规定的时区时间，比较地方太阳时先后还应查看经度，全球比较须说明日期和比较窗口。用日常昼夜周期估计，地球自转一周约为一天。",'localTime',0],
    ["gded7-upper-east","由自转方向推断两地地方时先后","课文从自西向东自转说明同纬度不同经度的日出差异。",'localTime',1],
    ["distinguish-a-low-midnight-sun-record-from-proof-of-24-hour-visibility","读极昼照片时先核观察时间窗，再判断能支持的昼长结论","极昼照片图注记录日期窗口与多个太阳高度，要求区分局部序列和极昼特征。",'annular',1],
    ["solstice-daylight-arc","由昼弧比例比较二至日昼长","同一纬线上，处于光照中的部分所占比例越大，当地白昼越长。比较二至日要固定地点和半球。",'annular',0],
    ["solar-term-sequence-solar-year-and-clock-date","用太阳周年位置理解二十四节气的顺序","二十四节气源于对太阳周年运动和季节变化的长期观察。按现代定气方法，相邻节气的太阳黄经相差十五度。节气日期可在公历相近时段有所移动。春分、夏至、秋分、冬至也可结合我国多数地点的昼长季节变化核对。",'terms',0],
    ["gded8-upper-calendar","将节气和本地农事记录对齐","节气与农事活动图文并列不同地区在时令中的生产活动。",'terms',1],
    ["read-an-axial-tilt-angle-by-distinguishing-plane-from-normal","给地轴倾角标出相对于轨道平面还是其垂线","教材说明地轴与公转轨道平面的夹角约66.5°，并用模式图表示轨道位置变化。",'axis',0],
    ["gded7-upper-tilt","检查公转示意图中地轴的指向","模拟公转活动比较地轴倾斜与直立时的受光范围。",'axis',1],
    ["gded7-upper-zones","依据回归线和极圈辨认五带","五带图用回归线和极圈表示不同热量带的界线。",'zones',0],
    ["china-hemisphere-zone","分开表述中国的半球与热量带位置","赤道划分南北半球，回归线与极圈用于划分五带。同在北半球的地点可以处于不同热量带。",'zones',1],
    ["read-ground-angle-on-the-local-tangent-before-explaining-a-latitude-pattern","把近乎平行的光线与各处当地地面方向比较","图5-19和5-20分别画太阳光照到平面和球面的情形，令学生按当地地平面的夹角判断单位面积获得的光热。",'rays'],
    ["trace-visible-light-in-a-planet-picture","用可见光的来源解释行星为什么明亮","太阳能发出可见光，地球和土星能反射太阳光。描述照片时要区分“看上去亮”和“自己发光”。判断亮点的身份，还需要光的来源或绕行关系。",'reflect'],
    ["separate-eclipse-observation-from-earth-shape-inference","区分月食时看到的影子和对地球形状的推测","月食时地球的影子落在月面上。观察到影子边缘呈圆弧，与推测地球近似球形是两个步骤。一次圆形投影也可能由正对光源的圆片产生，可以改变模型方向再对比。",'eclipse'],
    ["compare-sunrise-bearing-records-with-a-fixed-site-and-an-explicit-bearing-convention","给全年日出方位表保留同一站点、同一天例和正东基准","摄影例用同地逐月记录展示日出方位的年度变化。",'sunrise'],
    ["gded7-upper-overlap","在同一时钟上找营业时段交集","金融市场案例把不同时区的开市时刻列在统一时间轴上。",'overlapHours'],
    ["gded7-upper-flight","跨时区核对班机的实际飞行时间","国际航班活动要求分清起降地当地时间和夏令时。",'zoneClock'],
    ["keep-a-local-clock-wrap-and-a-date-line-crossing-separate-in-a-calendar-record","把钟面跨午夜与跨国际日界线的日期变化分开核对","本页图与文字解释日界线大致位置与双向跨越时的日期处理。",'dateline'],
    ["register-two-night-sky-observations-against-a-fixed-horizon","把两次星空记录对准同一地平线和方位标记","观察者朝向、镜头转动和取景范围都会改变画面中的星位。用同一观测点和地面标志对准记录，再比较同一星体的位置，才能描述它在所观察天空中的视运动。",'nightStar'],
    ["keep-object-and-system-levels-distinct-in-an-astronomy-membership-diagram","按层级证据区分单个天体、天体系统和多个星系","本页用层级示意呈现地月系、太阳系、银河系和可观测宇宙。",'systems',0],
    ["gded7-upper-system","将单个天体与天体系统分组","本页从宇宙中的不同天体谈到地球周围的环境。",'systems',1],
    ["distinguish-analogy-voyage-and-orbital-observation-in-earth-shape-history","从类比、环球航行和卫星观测辨认认识地球形状的依据","日月外形可以启发猜想。航海路线的连续记录和归航地点是地面尺度的实证线索；多个角度的在轨影像使人能从太空观察地球整体。追溯每种认识时须交代材料来自哪里以及它具体记录了什么。",'evidence',0],
    ["compare-earth-shape-witnesses-by-viewpoint-coverage-and-measurable-detail","用多视角影像和精细数据分开判断整体形状与小差异","本页并置历史天地模型和空间照片，帮助判断推测与直接观测作用。",'evidence',1],
    ["identify-a-photo-viewpoint-before-extrapolating-from-the-visible-part-of-earth","借拍摄位置理解地球照片所能显示的范围","第二章章首用从月球拍摄的地球图片引入认识地球的问题。照片体现外部视角和可见部分，没有同时显示整个表面。",'evidence',2],
    ["gded7-upper-analogy","识别浑天说所用的生活类比","张衡的记述把天地关系比作蛋壳与蛋黄。",'evidence',3],
    ["gded7-upper-laps","把赤道周长换算成跑道圈数","思考题用学校跑道一圈的长度帮助理解地球大小。",'laps'],
    ["gded7-upper-milestones","将中国航天事件与成就类别配对","本页把东方红一号和神舟五号的时间与成就分开标注。",'missionTime',0],
    ["space-station-event-cards","按年月核对空间站建设事件","先核对年份，再按月份排序。核心舱和两个实验舱是不同部件，货运飞船与空间站对接也不同于实验舱发射。",'missionTime',1],
    ["tell-a-started-program-entry-from-a-completed-result-in-a-dated-space-archive","用有日期的档案区别太空项目进入实施与整体建成","本页列我国空间站和探火项目的几种成就记录，可区分项目启动、人员进入和整体完成。",'missionTime',2],
    ["gded7-upper-debris","从空间碎片资料读出环境责任","太空垃圾材料提出废弃物对在轨航天活动的影响。",'debris'],
    ["gded7-upper-voyager","区分星际探测器所带信息与观测结果","旅行者一号的材料介绍了探测器携带的地球信息。",'transmit']
  ],{
    planetOrder,rotation,localTime,annular,mission,
    terms:q=>['以春分为起点，按相同太阳黄经间隔找节气。'+(q?'切换两地示例，核对同一节气的生长进程。':'注意角度相等不保证间隔天数完全一致。'),
      [R('跨过刻度',0,23,6,'格'),C(q?'示例农田':'显示',q?['甲地','乙地']:['单点','到对侧'])],([n,k])=>{
        const names='春分 清明 谷雨 立夏 小满 芒种 夏至 小暑 大暑 立秋 处暑 白露 秋分 寒露 霜降 立冬 小雪 大雪 冬至 小寒 大寒 立春 雨水 惊蛰'.split(' ');
        return [skyboard()+dot(92,85,64,'none',sea,2)+repeat(24,i=>tap(0,i,place(92,85,dot(63,0,i%6?4:7,i===n?orange:i%6?paper:gold),1,-15*i)))+
          sun(92,85,1.04)+pin(92+63*cos(15*n),85-63*sin(15*n))+
          (!q&&k?pin(92-63*cos(15*n),85+63*sin(15*n),forest):'')+
          tag(260,50,names[n],147)+tag(260,97,15*n+'°',147)+
          (q?repeat(4,i=>tree(221+27*i,150,.25+Math.max(0,sin(15*n-30*k))*.72)):k?tag(260,140,'对侧 '+names[(n+12)%24],148,mint):'')+track(0,n,23),
          '从春分跨过 '+n+' 格，黄经约 '+n*15+'°，对应'+names[n]+'。'+(q?'切换田块可看同一时点的示意生长差异。':'相邻间隔 15°。'),
          q?'株高只是示意，不是当地成熟日期。':'周年黄经 360° 等分 24 份。'];
      }],
    axis:q=>['沿轨道截面比较两个公转位置，调整地轴偏离轨道面垂线的角度。两个位置共用同一指向。',[C('位置',['左侧','右侧'],q),R('偏离垂线',0,45,23.5,'°',.5)],([n,k])=>[
      skyboard()+sun(180,90,1.23)+line(15,90,345,90,sea,1.5,'5 4')+
      repeat(2,i=>fade(i===n?1:.45,place(73+214*i,90,blueOrb(0,0,1.03)+line(0,-72,0,72,paper,1,'3 4')+
        place(0,0,line(0,-65,0,65,gold,3)+dot(0,-64,5,rose),1,k))))+track(1,k,45),
      '地轴与垂线夹角 '+k+'°，与轨道面夹角 '+(90-k)+'°。高亮'+(n?'右侧。':'左侧。'),'红点表示北端。两位置间地轴方向近似保持平行。']],
    zones:q=>['沿一条经线移动观察点，比较赤道、回归线和极圈的位置。取常用近似值。',[R('纬度',-90,90,q?32:15,'°',.5),C('图层',['热量带','南北半球'])],([n,k])=>{
      const a=Math.abs(n),z=a===23.5?'回归线':a===66.5?'极圈':a<23.5?'热带':(n>0?'北':'南')+(a>66.5?'寒带':'温带');
      return [board()+globe(98,86,68)+[0,23.5,-23.5,66.5,-66.5].map(v=>line(98-68*cos(v),86-68*sin(v),98+68*cos(v),86-68*sin(v),v?ochre:forest,1.7)).join('')+
        pin(98,86-68*sin(n))+tag(265,58,lat(n),141)+tag(265,107,k?n>0?'北半球':n<0?'南半球':'赤道':z,144,mint)+track(0,n+90,180),
        lat(n)+'，'+z+'。'+(n>0?'北半球。':n<0?'南半球。':'南北半球分界。')];
    }],
    rays:()=>['在球面上改变纬度，平行光线保持水平。观察直射赤道时正午光线与当地地面的夹角。',[R('纬度',0,80,45,'°'),C('参照',['地面切线','地面法线'])],([n,k])=>{
      const x=91+68*cos(n),y=95-68*sin(n);
      return [skyboard()+blueOrb(91,95,1.7)+arrow(332,y,x,y,gold,3)+arrow(332,95,159,95,gold,2)+
        place(x,y,k?line(0,0,24,0,paper,2):line(0,-32,0,32,paper,2),1,-n)+pin(x,y)+tag(261,137,(k?n:90-n)+'°',109)+track(0,n,80),
        '纬度 '+n+'°，光线与'+(k?'当地法线成 '+n:'当地水平面成 '+(90-n))+'°。','球面处处的水平面不平行。'];
    }],
    reflect:()=>['沿光路找到光源和接收者。先让光照到行星，再显示反射光。',[C('光路',['入射','再反射']),C('目标',['有环行星','岩质行星'])],([n,k])=>[
      skyboard()+sun(58,47,1.6)+orb(266,72,37,k?clay:sand)+(k?'':oval(266,72,67,12,'none',gold,4))+blueOrb(94,151,.82)+
      arrow(101,51,228,69,gold,3)+(n?arrow(234,87,131,139,paper,3):'')+tag(249,175,n?'可见反射光':'阳光照向行星',187),
      '太阳 → '+(k?'岩质行星':'有环行星')+(n?' → 地球上的观察者。':'。还未画出返回观察者的光线。')]],
    eclipse:()=>['移动地影边缘，观察月面上的圆弧。切换旁注，区分直接所见和形状推断。',[R('遮入',0,100,40,'%'),C('旁注',['观察','解释'])],([n,k])=>{
      const d=124-1.24*n,h=Math.sqrt(Math.max(0,62*62-d*d/4));
      return [skyboard()+dot(94,87,62,ivory)+
        (n===100?dot(94,87,62,clay):n?path('M'+(94-d/2)+' '+(87-h)+'A62 62 0 0 1 '+(94-d/2)+' '+(87+h)+'A62 62 0 0 1 '+(94-d/2)+' '+(87-h)+'Z',clay):'')+
        tag(256,81,k?'地球近似球形？':!n?'未遮挡':n===100?'全遮挡':'影缘呈圆弧',183)+track(0,n,100),
        '遮入尺度 '+n+'%，'+(k?'地球近似球体是解释。':'记录月面上能看到的明暗边缘。'),'图为两等圆相交的简化几何，遮入比例不代表面积占比或真实地影大小。'];
    }],
    sunrise:()=>['正东为 0°，偏北为正。以同一站点的示例角度调整观测方位和月份。',[C('记录',['春月','夏月','秋月','冬月']),R('指向',-40,40,0,'°')],([n,k])=>{
      const a=[0,22,0,-22][n];
      return [board()+compass(40,36,0)+line(66,87,326,87,slate,2,'5 4')+words(328,77,'东',35)+
        sun(65+187*cos(a),87-187*sin(a),.72)+arrow(66,87,66+108*cos(k),87-108*sin(k),rose,3)+
        tag(83,139,'偏差 '+Math.abs(k-a)+'°',145)+track(1,k+40,80),
        '记录为 '+a+'°，指针偏差 '+Math.abs(k-a)+'°。','要保持同一站点、同一参照方位。'];
    }],
    overlapHours:()=>['在同一标准时间轴上错开两处营业时段，找出都开门的部分。',[R('甲结束',9,20,15,'时'),R('乙开始',6,18,13,'时')],([n,k])=>{
      const d=Math.max(0,Math.min(19,n)-Math.max(8,k)),x=t=>29+(t-6)*21;
      return [head('甲 8 时开 · 乙 19 时关')+repeat(15,i=>line(x(i+6),50,x(i+6),150,fog,1)+words(x(i+6),170,6+i,21,ink,11))+
        rect(x(8),59,21*(n-8),31,blue,2)+rect(x(k),108,21*(19-k),31,teal,2)+fade(.65,rect(x(Math.max(8,k)),52,d*21,95,gold,1)),
        d?'共同营业时长 '+d+' 小时。':'没有正时长的共同营业时段。','取较晚开门到较早关门之间的交集。'];
    }],
    zoneClock:()=>['先把出发时间换到目的地钟表，再与到达时刻比较。以同一绝对时刻为准。',[R('出发地钟点',0,23,14,'时'),R('出发地快',-10,12,6,'小时')],([n,k])=>[
      split('出发地','目的地')+[n,n-k].map((t,i)=>place(91+178*i,96,dot(0,0,47,paper,slate,2)+repeat(12,j=>place(0,0,line(0,-41,0,-46,slate,2),1,j*30))+
        arrow(0,0,29*sin(t*30),-29*cos(t*30),rose,3)+words(0,77,(t<0?'前日 ':t>=24?'次日 ':'')+clocktime(t),146))).join(''),
      '出发地 '+clocktime(n)+' 同时，目的地 '+(n-k<0?'前日 ':n-k>=24?'次日 ':'')+clocktime(n-k)+'。']],
    dateline:()=>['比较弯折日界线与 180° 经线。另行记录钟面是否跨过午夜。虚构局部图中向右为东。',[R('向东移动',0,6,3,'格'),C('钟面',['未过午夜','跨过午夜'])],([n,k])=>[
      board(wash)+frame(33,16,294,134,6,3)+line(180,15,180,150,slate,2,'5 4')+path('M180 15V53H249V113H180V150','none',rose,3)+
      arrow(33,81,34+49*n,81,ocean,2)+pin(33+n*49,81)+tag(95,33,'180°',108)+words(293,47,'日界线',98,rose,13)+track(0,n,6),
      (n>=5?'跨过弯折日界线。':'未跨日界线。')+(k?'钟面也经过午夜。':'钟面未过午夜。'),'向东跨日界线减一日，向前经过当地午夜加一日。']],
    nightStar:()=>['同一地点面向北方，对齐塔尖与地平线，再比较两个时刻的亮星位置。',[C('记录',['20 时','22 时']),R('取景偏移',-2,2,0,'格')],([n,k])=>[
      skyboard()+line(0,138,360,138,paper,1,'5 4')+place(0,k*10,line(0,138,360,138,sea,3)+path('M105 138L128 64L151 138Z',slate)+dot(226,n?39:86,7,gold))+
      tag(69,30,n?'22 时':'20 时',112)+track(1,k+2,4),
      k?'取景基准发生偏移，先调回零格。':'同一地平线下，亮星在塔尖右侧'+(n?'较高处。':'较低处。')]],
    systems:q=>['按层级展开对象。点选圈层后显示该层包含的对象，大小和距离未按比例。',[C('层级',['月球','地月系','太阳系','银河系'],q?0:2),C('视图',['总览','突出选层'])],([n,k])=>{
      const names=['月球','地月系','太阳系','银河系'];
      return [skyboard()+[3,2,1,0].map(i=>tap(0,i,dot(107,100,[17,38,64,89][i],i===n?teal:night,i===n?gold:k?slate:sea,2))).join('')+
        orb(107,100,13,slate)+blueOrb(83,96,.23)+sun(157,100,.43)+tag(272,68,names[n],141)+tag(272,121,n?'天体系统':'单个天体',145,peach),
        names[n]+'，'+['单个卫星。','地球与月球组成的系统。','包含太阳及围绕其运行的天体。','包括太阳系等众多恒星系统。'][n]];
    }],
    evidence:q=>['切换证据类型，对照整体轮廓、局部和生活类比的适用范围。',[C('材料',['整体影像','局部地表','蛋壳类比','环行记录'],[3,0,1,2][q]),C('视角',['甲','乙'])],([n,k])=>[
      skyboard()+[place(102,100,blueOrb(0,0,1.65),1,k?120:0),path(k?'M0 129Q100 101 204 116V200H0Z':'M0 130Q98 80 187 130V200H0Z',leaf),oval(102,100,k?66:55,k?54:71,ivory)+dot(102,100,31,gold),blueOrb(102,100,1.22)+oval(102,100,80,k?43:22,'none',paper,3)][n]+
      tag(268,99,['整体轮廓','视野有限','类比模型','连续航迹'][n],147),
      '视角'+label(k)+'，'+['直接检查整体轮廓。','局部无法完整确定形状。','仅用熟悉物体解释想法。','航迹绕行提供另一种证据。'][n],'多视角轮廓可支持近似形状，精细差异需测量。']],
    laps:()=>['把赤道周长近似取 4 万千米。切换跑道和缩尺模型，先核对分母单位。',[R('长度',1,8,4,'档'),C('分母',['跑道 · 百米','模型 · 米'])],([n,k])=>[
      board(mint)+oval(180,85,142,61,clay)+oval(180,85,120,41,mint)+tag(180,85,n*(k?1:100)+' m',169)+track(0,n-1,7),
      k?'模型每米代表 '+fmt(40000/n)+' km。':'约合 '+fmt(40000000/(n*100))+' 圈。','1 km 等于 1000 m。']],
    missionTime:q=>{
      const entries=[
        [['东方红一号',1970,'人造卫星'],['神舟五号',2003,'载人飞行']],
        [['天和核心舱',0,'2021年4月'],['问天实验舱',15,'2022年7月'],['梦天实验舱',18,'2022年10月']],
        [['项目实施',0,'项目启动'],['进驻',1,'人员进入'],['建成',2,'整体完成']]
      ][q],x=i=>53+254*(entries[i][1]-entries[0][1])/(entries.at(-1)[1]-entries[0][1]);
      return ['按记录选两个时点，区分活动名称和发生日期。'+(q===2?'此处阶段序号不表示历时。':'横向距离表示间隔。'),[C('甲',entries.map(a=>a[0])),C('乙',entries.map(a=>a[0]),1)],([n,k])=>[
        board()+line(53,101,307,101,slate,4)+line(x(n),101,x(k),101,teal,7)+repeat(entries.length,i=>tap(1,i,dot(x(i),101,8,n===i?rose:blue)))+
        [n,k].map((j,i)=>tag(180,32+i*137,entries[j][0]+' · '+(q===0?entries[j][1]+'年 · ':'')+entries[j][2],291)).join(''),
        q===2?entries[n][0]+'和'+entries[k][0]+'对应'+(n===k?'相同':'不同')+'阶段。':'两条记录相隔 '+Math.abs(entries[n][1]-entries[k][1])+(q?' 个月。':' 年。')]];
    },
    debris:()=>['控制轨道上的失效物件数量，比较保留废弃部件和减少新增废弃物的情形。图不计算碰撞概率。',[R('原有碎片',0,14,6,'件'),C('新增',['保留 3 件','减少新增'])],([n,k])=>[
      skyboard()+blueOrb(180,85,1.18)+oval(180,85,133,61,'none',sea,1.5)+repeat(n+(k?0:3),i=>rect(175+133*cos(i*137),80+61*sin(i*137),9,9,i>=n?gold:paper,2))+track(0,n,14),
      '原有 '+n+' 件，现有 '+(n+(k?0:3))+' 件。减少新增没有消除已有碎片。']],
    transmit:()=>['按箭头确定资料的来源。区分从地球带去的信息和沿途传感器测到的信息。',[C('信息',['地球资料','观测记录']),C('说明',['来源','能说明什么'])],([n,k])=>[
      skyboard()+blueOrb(53,78,.97)+rect(163,56,40,42,gold,2)+oval(183,78,39,10,'none',paper,3)+orb(306,79,28,slate)+
      (n?arrow(273,78,225,78,sea,3):arrow(101,78,140,78,sea,3))+tag(180,153,k?n?'说明沿途环境':'介绍地球信息':n?'来自沿途观测':'来自地球资料',247),
      n?'传感器获取沿途观测。':'携带的资料介绍地球。']]
  });
  const network=(nodes,what,labels,a=0)=>{
    const names=nodes.split(' '),notes=labels.split(' '),show=what.split(' ');
    return ['切换'+show.join('与')+'的流向。标记环节只读对应的记录，隐藏连接时区分同地与联系。',[C('追踪',show),C('环节',names,a),C('连接',['显示','隐藏'])],([n,k,h])=>{
      const x=i=>57+i*123,y=i=>i===1?72:126,from=n?2:0,to=n?0:2;
      return [head(show[n]+'示意')+(h?'':repeat(2,i=>{
        const j=n?2-i:i,t=n?j-1:j+1;
        return arrow(x(j)+(n?-20:20),y(j),x(t)+(n?27:-27),y(t),n?clay:ocean,4);
      }))+repeat(3,i=>tap(1,i,tag(x(i),y(i),names[i],108,i===k?peach:mint)+words(x(i),y(i)+(i===1?34:-23),notes[i],107,ink,13)))+
        tag(180,176,h?'仅保留节点':names[from]+' → '+names[1]+' → '+names[to],318),
        names[k]+' · '+notes[k]+'。'+(h?'没有流向记录。':show[n]+'从'+names[from]+'传到'+names[to]+'。'),
        '双向关系在本图分别示例，实际往来规模和频次要另查。'];
    }];
  };
  const commuter=(main,extra,what)=>['调节主行程和接驳用时，观察门到门总时间。所有示例都用同一时区，单位为分钟。',[R('主行程',10,100,main,'分钟',5),R('接驳换乘',0,70,extra,'分钟',5)],([n,k])=>[
    head(what)+rect(19,71,n*1.88,39,ocean,3)+rect(19+1.88*n,71,k*1.88,39,teal,3)+
    tag(82,137,'主程 '+n,137,sky)+tag(260,137,'接驳 '+k,137,mint)+tag(180,178,'全程 '+(n+k)+' 分钟',198),
    n+' + '+k+' = '+(n+k)+' 分钟。','单看车内时间会漏掉接驳与换乘。']];
  const crossRoute=q=>{
    const fixed=q===1||q===3;
    return ['分别追踪两条线，按图例区分换乘站与仅在图面相交的点。圆环代表可通行节点。',[C('线路',['蓝线','红线','叠加'],2),C('交会处',fixed?['甲','乙']:['无换乘标记','共站'],q===2?1:0)],([n,k])=>{
      const names=q===2?['东城','北城','南城','西城','湖城']:['甲端','乙端','丙端','丁端','中心'];
      return [head('连接示意 · 非实地走向')+(n===1?'':line(80,113,281,113,blue,6))+
        (n===0?'':fixed?path('M94 67L165 145H217L266 68','none',rose,5):line(180,61,180,154,rose,5))+
        (fixed?mark('O',237,113)+tag(140,87,'甲',48)+tag(238,87,'乙',48)+(k?pin(237,113):pin(136,113)):k?mark('O',180,113):'')+
        tag(43,113,names[0],73)+tag(317,113,names[1],73)+(fixed?'':tag(180,56,names[2],90)+tag(180,166,names[3],90))+
        (q===2&&k?tag(248,80,'湖城',87):''),
        (n===2?'两线同时显示。':'单独看'+(n?'红线。':'蓝线。'))+(fixed?(k?'乙有换乘标记。':'甲仅几何相交。'):k?'中心有共站标记。':'中心未标明可换乘。'),'按同名站和换乘标记核对，不从简单相交推断服务。'];
    }];
  };
  const port=q=>['示例船舶要求水深至少 8 m。调低水位或改变风浪条件，检查两条教学筛选要求。实际通航必须依专业资料。',[R('水深',4,14,q===1?7:11,'m'),C(q===2?'水流':'风浪',q===2?['较缓','湍急']:['较小','较大'])],([n,k])=>[
    board(sky)+rect(0,81,360,95,sea,0)+path('M63 52H203L178 93H87Z',night)+rect(91,30,56,22,ivory,1)+
    rect(0,81+n*5,360,157-81-n*5,sand,0)+repeat(4,i=>place(212+i*34,81,path('M0 0Q8 '+(k?-34:-8)+' 16 0T32 0','none',ocean,2)))+
    line(131,81,131,121,rose,2,'4 3')+tag(278,35,'水深 '+n+' m',128)+track(0,n-4,10),
    '对照示例水深线，'+(n>=8?'水深达到要求。':'水深不足。')+(k?'另一条件不佳。':'另一条件符合本例约定。'),'仅演示如何合查水深和环境条件，不用于判断真实通航。']];
  const access=q=>{
    const table=[
      ['客运','铁路','公路',4,7,300,170],['同批散货','铁路','海运',4,12,80,30],['同批矿石','公路','水运',3,8,90,45],['同批散货','公路','水运',2,6,150,40]
    ][q];
    const [title,a,b,t,v,p,m]=table;
    return ['同一起终点与任务，比较两份模拟报价。调整时限和接驳成本，先排除超时方案再比价。',[R('时限',1,15,9,'小时'),R(b+'接驳',0,180,20,'元',10)],([n,k])=>{
      const ok=v<=n,desc=n<t?'两者均超时。':!ok?'只有'+a+'在时限内。':p===m+k?'费用相同。':(p<m+k?a:b)+'费用较低。';
      return [head(title+' · 时限 '+n+' 小时')+[t,v].map((d,i)=>tag(50,68+i*55,i?b:a,81)+rect(103,54+i*55,10*d,28,d<=n?teal:orange,3)+
        tag(298,68+i*55,(i?m+k:p)+' 元',104)).join('')+line(103+n*10,45,103+n*10,147,rose,2)+track(0,n-1,14),
        a+' '+t+' 小时，'+b+' '+v+' 小时。'+desc,'报价与所需时间是不同指标。'];
    }];
  };
  const hub=q=>{
    const cases=[
      ['笨重产品','靠近干线','临近仓储','长途运量'],['日本临海工厂','临港装卸','进口原料','转运规模'],['软件服务','人才培训','通信接入','远程项目'],['传统工业','大宗运输','能源供应','湖运货物'],
      ['自动化研发','科研机构','技术人才','合作研发'],['可可加工','可可产地','出口港口','原料外运'],['东北工业','能源基地','金属原料','生产记录'],['临港钢铁','铁矿产地','进口码头','原料运输'],
      ['工业园','临海位置','港口服务','换装量'],['铁路方案','地形较缓','沿线聚落','实际需求'],['珠三角企业','邻近港口','海外航线','出口记录'],['西部工厂','临近矿山','通向港口','矿石外运']
    ][q],[title,a,b,c]=cases;
    return ['对照两处候选地，检查'+a+'和'+b+'分别由哪些条件支持。模拟线路长度不代表实际距离。',[C('候选',['甲地','乙地']),C('资料',[a,b,c])],([n,k])=>{
      const good=n===k;
      return [head(title+' · 选址示意')+line(64,77,296,77,slate,4)+line(64,77,64,127,slate,4)+line(296,77,296,127,slate,4)+
        (k===2?'':arrow(k?296:64,77,n?296:64,123,rose,3))+
        [a,b].map((s,i)=>tap(0,i,tag(i?296:64,56,s,124,k===i?sand:paper)+tag(i?296:64,139,label(i)+'地',112,i===n?ocean:paper,i===n?paper:ink))).join('')+
        tag(180,178,k===2?'另查记录 · '+c:good?'同侧条件较近':'须跨区联系',251),
        label(n)+'地，'+[a,b,c][k]+'。'+(k===2?'选址草图没有实际记录。':good?'位置接近。':'需核实跨区可达性。'),
        '近邻关系只说明接触条件。便利程度须补服务能力、费用和需求资料。'];
    }];
  };
  const tRoute=route;
  register([
    ["industrial-location-multiple-factors","用多项信息比较工业选址","不同产业看重的选址条件不同。可以结合原料、市场、运输和其他需求，比较地点的利弊。",'hub',0],
    ["japan-pacific-industrial-coast-import-export-links","用港口和产业资料说明日本临海工业布局","日本若干工业区集中于太平洋沿岸和濑户内海沿岸。对需要大量进口原料和海运输出的产业，港口降低了转运距离，城市、劳动力和企业配套也能影响布局。可结合跨国经营资料说明部分企业怎样在不同市场附近布局生产。",'hub',1],
    ["india-service-industry-locations-skills-and-connectivity","用培训与通信网络分析印度服务业区位","印度一些城市的通信条件、专业人才和服务机构支持软件与信息服务业发展。企业可通过网络向国外客户提供服务，交付受人才、连接质量和组织方式制约。分析布局可区分资源条件与实际经营证据。",'hub',2],
    ["usa-industrial-regions-freight-and-innovation-networks","比较美国工业区的运输与技术网络","美国东北部与五大湖周边一些传统制造业曾依托水陆运输、原料、市场和既有产业。另一些地区的信息技术和研发活动与高校、人才和创新协作相关。要以具体企业、时代及产业环节区分布局条件。",'hub',3],
    ["china-high-tech-industry-research-data-and-location","从科研、人才和产业环节解释中国高技术产业分布","高技术产业常与科研、技能人才、设备和信息连接相关。创新、生产和应用可以分布在不同地点。评价技术带来的变化可查新设施实际使用、产品性能、生产效率或可服务范围。",'hub',4],
    ["ghana-location-export-options","结合加纳区位和贸易资料判断发展方向","活动要求对读加纳位置和进出口构成，结合资源条件讨论产业发展。",'hub',5],
    ["old-industry-location-shift","从工业基础和后续制约解释东北工业基地的变化","分析东北老工业基地要分期看材料。当地矿产可解释早期布局，后期是否仍有优势还需了解资源、设备与市场的变化。",'hub',6],
    ["xiang8-upper-steel-siting","比较近矿型与临港型钢铁基地","鞍山和上海宝山的两张位置图用于比较钢铁工业区位优势。",'hub',7],
    ["coastal-factory","对读沿海工业园位置图和港口资料","沿海工业布局可联系原料运输和港口条件分析。位置相邻是线索，真实的货流还需运输资料证明。",'hub',8],
    ["weigh-terrain-cost-against-settlements-and-resources-in-a-rail-route-comparison","用地形、聚落与资源图解释铁路线为何绕过较平坦的候选走廊","平坦地形通常有利于施工，但气候和冻土、沿线聚落与资源联系也会影响线路选择。应比较同一范围的地图或资料，并说明哪些仅是待核的影响因素。",'hub',9],
    ["xiang8-upper-delta-industry","用区位与协作解释珠江三角洲工业发展","珠江三角洲材料从劳动力、地理位置和外部联系说明工业基础。",'hub',10],
    ["mine-port-delivery-cost","依据矿区到港口和市场的衔接比较运输条件","澳大利亚矿业材料结合铁矿石装船和出口市场说明运输便利。",'hub',11],
    ["western-europe-freight-grid-and-regional-specialization","用欧洲西部的货运网络解释区域产业协作","欧洲西部一些地区通过铁路、河运、公路和海港把制造地、仓储与消费地连接起来。零部件生产和最终装配可能分布在不同地区。合作程度可结合货物来源和目的地、换装条件及交付频率判断。",'network','甲厂 边境节点 乙厂','零件流向 订单反馈','供货 跨境运输 使用'],
    ["china-industry-clusters-and-linked-production-sites","用分工和实际货流识别中国工业集聚","工业集聚可发生在交通、劳动力、消费市场和配套服务较集中的地方。产业链的原料、零件、组装与销售也可分布在不同地区。对同一产品应沿实际货物流向说明各个地点承担的环节。",'network','供应商 园区仓库 装配厂','实际供货 需求回传','原件 中转 加工'],
    ["international-cooperation-transport-roles-and-reliable-routes","用运输链解释国际合作如何支持生产与消费","一件商品可由不同国家提供原料、零件、制造和销售。国际交通把这些环节连在一起。通用的装运规格、货物检验和口岸信息协作有助于换装、交付并降低中断风险，可据实际货流和时效核验效果。",'route','陆甲国 陆乙国 陆丙国','原料 加工 销售','商品跨境分工'],
    ["metal-symbols","分类读金属矿产符号并对照工业布局","一张图中常有多种金属矿产。先按矿种分组，再与工业分布图对照，能提出关于原料联系的问题。",'legend','s铁矿 o铜矿 r运输线','按图例确定矿点，再对照工业位置。'],
    ["river-industry","联系沿江城市和港口理解工业带的分布","沿江工业带的分布可以用工业城市与港口位置说明。检验交通联系时，还要寻找产业间货物流动的证据。",'corridor',0],
    ["hsinchu-cluster","从新竹园区的院校和企业识别产业协作","科学园区能把人才培养、研究成果和产品开发联系起来，判断协作要看各方具体分工。",'network','高校 园区 企业','人才输送 技术需求','培养 合作 实践'],
    ["xiang8-upper-industry-time-map","按时期比较工业中心的分布变化","工业分布的历史介绍将过去沿海基础与后来内地发展联系起来。",'centers',0],
    ["gded8-upper-chain","按原料生产、加工和运输整理产业联系","单元首页将农业生产、工业制造和交通运输放在一起。",'route','地麦田 城面粉厂 城面包店','种植 加工 销售','从麦田到餐桌'],
    ["china-regional-coordination-shared-infrastructure-and-costs","用两地供需和共享基础设施解释区域协作","地区之间可因资源、需求和产业不同，通过交通或供水工程等形成联系。分析协作要追踪交换方向、效率、稳定性及两地承担的建设或环境成本。比较方案可列出可替代安排和分时段运行条件。",'network','甲地 冷库 乙地','果品供给 市场订单','种植 储藏 加工销售'],
    ["china-market-connections-export-and-import-fairs","用产销线路与进博会记录理解市场双向联系","国内地区可通过港口、铁路等联系海外供给地和市场。以中国国际进口博览会为例，境外产品、技术和服务可以通过展会与采购方接洽。展示、意向、签约和实际交付属于不同阶段，说明联系时宜使用相应数据。",'network','海外厂 海港 国内厂','设备进口 订单外发','生产 运输 采购'],
    ["distinguish-data-flow-from-electricity-in-regional-computing","分清“东数西算”的数据流向与用电地点","对部分任务，东部产生的数据可传至西部储存和计算。西部一些地区具有电力生产优势；异地计算改变了这部分用电发生的地点。仅有流向图不能证明全部计算或用电转移。",'network','东部 网络 西部机房','数据传入 结果回送','需求 地区连接 处理耗电'],
    ["read-successive-resource-specializations-without-inventing-a-continuous-output-series","用巴西农矿产品时间轴辨认主导活动的先后","第101页图10.12按世纪列出巴西早期不同农矿产品的生产活动，包括木材、采矿和咖啡。",'route','地木材 山采矿 地咖啡','较早 中间 较晚','巴西生产活动 · 摘取三例'],
    ["harbour-functions","从港澳城市景观追问港口和服务活动","港口货运、商业服务和旅游接待的证据各不相同。判断一座城市的经济特点，需要结合活动记录。",'route','站到港船 地香港港区 站离港船','卸货 转运 装货','港口转运记录'],
    ["island-economy","分别追踪生产资料来源和制成品销售方向","阅读区域经济图表时，要先确定商品种类和流动方向，再区分原料供应、本地加工、产品销往外地等环节。",'route','地外地零件 城本地工厂 城销售地','采购 装配 供应','采购和销售'],
    ["daqing-new-business","从大庆产业资料区分原有基础和多元发展","大庆早期发展与石油资源密切相关。判断后来产业是否更加多样，要核对新增行业与各行业在经济中的实际分量。",'route','地发现油田 城形成工业 城新材料企业','早期基础 生产发展 多元化线索','大庆产业记录'],
    ["grain-transfer-reversal","按调出地和调入地比较粮食运输方向的变化","南粮北调与北粮南运描述的是区域间粮食流向。阅读不同时期的材料时，要分别标明起点、终点和时间。",'network','北方产区 运输通道 南方市场','北粮南运 订单回传','调出 运输 调入'],
    ["automotive-parts-network","从汽车零部件产地追踪长江流域分工","一辆车所需的零部件可来自多个省市。读产地表时要分清零部件生产、整车装配与最终销售等环节。",'inputs',0],
    ["front-shop-back-factory","从订单与产品流向读懂前店后厂及其变化","早期香港与珠江三角洲的合作可按订单和产品流向理解。分析后来合作方式的变化，还需观察研发、服务等新增联系。",'network','香港 商贸联络 珠三角企业','下达订单 制成品回运','接洽 联络 加工'],
    ["gded8-upper-signal","识别传统产业信息化中的数据传输环节","山西煤炭产业案例展示通信技术在工业信息传递中的应用。",'network','生产厂 网络 远端屏幕','上传统计 查询请求','采集 传输 展示'],
    ["gded8-upper-factory","沿原料到成品的变化辨认工业部门","工业示意图展示原料采掘和多种加工制造部门。",'route','地棉花 城棉纱 城棉布','种植 纺纱 织造','原料与纺织加工'],
    ["gded7-upper-chain","沿产品分工图追踪生产环节","全球化材料用产品示例表示不同地区承担的环节。",'route','城甲地 城乙地 城丙地','设计 加工 销售','背包生产分工'],
    ["coastal-use-depth-distance-and-shelter","结合水深与风浪比较港湾的利用条件","距岸相近的海湾可能具有不同水深、风浪和通航条件。比较港湾的运输利用机会，可对照进港航道、避风条件和陆路连接。保护地、水质和主要活动的类型也影响选址。",'port',0],
    ["port-site","从港口位置图追问洋山港区的选址条件","研究港口选址，可从海岸位置和水域条件入手，再看港区与陆地交通的衔接，分别核对不同方面的证据。",'port',1],
    ["gded8-upper-shipping","依据地势与水流说明长江下游通航条件","长江下游的介绍把江面宽度、地势和运输功能联系起来。",'port',2],
    ["sum-only-opened-rail-segments-by-service-and-cutoff","按车型和通车年份累计已开通铁路里程","先选普速或高速图线，再筛选截止时已通的对应路段。相邻路段各计一次；求一段期间内的新增量时要与期初已经开通的里程分开。",'railYears'],
    ["group-oil-sources-by-shared-transport-routes","用进口构成和共用通道区分来源与路线","图3.20是我国2020年主要石油进口来源构成，活动要求结合世界地图辨认运输方式与经过海域。练习使用自编通道和占比核查共用路线。",'inputs',1],
    ["separate-port-throughput-from-rank-in-the-same-year","对读港口吞吐量与同年世界位次","图3.25将上海港、鹿特丹港年吞吐量折线与所示年份的世界位次并列。题组按同年度分别读取实物量和相对排序。",'rank',0],
    ["date-rail-connections-before-claiming-urban-rural-flow-change","用线路与城乡流量记录检验铁路开通前后的联系","正文列城市分布的主要交通干线。阅读栏给出哈大高铁2012年开通及东北高铁里程截至2022年底的统计，并讨论城乡联系。",'railCard',0],
    ["read-northeast-rail-junctions-and-seaport-functions-from-distinct-evidence","分别用铁路连线和城市材料判断枢纽与港口","图6-28将铁路与城市同图展示；下方正文举哈尔滨为交通枢纽、大连为沿海港口城市。",'railCard',1],
    ["rail-transfer-topology","按轨道交通图辨认换乘与线路交叉","图7.47用不同线路和站点符号展示北京轨道交通网络。",'crossRoute',0],
    ["bj-commute-chain","按接驳顺序还原北京轨道通勤行程","交通网络能否支持一段行程，既要核对线路是否相通，也要核对换乘站和两端接驳。",'crossRoute',1],
    ["xiang8-upper-rail-junction","沿铁路干线辨认交会枢纽","城际铁路和高铁图文旁安排了查询干线交会城市的活动。",'crossRoute',2],
    ["gded8-upper-rail","从铁路线交会与换乘信息判断枢纽","主要铁路线图用干线和交会城市展示铁路网络。",'crossRoute',3],
    ["cargo-photo-and-rank","区分港口照片与全国贸易统计能够说明的内容","图11.3展示待运货物，正文还从全国角度介绍贸易发展。",'railCard',2],
    ["river-corridor","用沿江和沿海两个方向解释交通格局","在长江干流与东部沿海示意图上，可把沿江与沿海两条联系方向分别描出，再寻找它们衔接的地区。",'corridor',1],
    ["delta-route-assets","从临江临海与港口分布归纳长三角区位","沿江可联系内陆，沿海可衔接海运，读长江三角洲港口与工业分布时要分别说清两个方向。",'corridor',2],
    ["xiang8-upper-ship-access","用干支流与港口联系解释长江航运价值","三峡枢纽图文后续介绍干支流和长江航运联系。",'corridor',3],
    ["gded8-upper-canal","从运河跨接的水系说明南北运输联系","京杭运河线路串联多个天然水系与沿岸城镇。",'corridor',4],
    ["xiang8-upper-transport-network","用铁路网图分辨线路疏密与运量","全国主要铁路分布图用于观察各地线路的走向和疏密。",'length',0],
    ["pipeline-density-throughput","分清运输网络的线条密度和实际输送量","俄罗斯管道图显示不同地区管线分布疏密和通往的地区。",'length',1],
    ["gded8-upper-jingzhang","把铁路建成年份和旅行用时分开比较","京张铁路的两条年代记录反映交通建设的发展。",'railCard',3],
    ["china-transport-network-passenger-freight-cost-and-connection","用运输网络图比较中国客运与大宗货运路线","中国铁路、公路、水运和航空覆盖区域不同，线路和枢纽可共同连接城乡与沿海内陆。选择路线应考虑货物性质、运量、期限、费用与换装条件。地图上的直线距离无法表达所有实际通行条件。",'access',3],
    ["compare-rail-and-sea-freight-with-matched-cargo-and-two-clearly-stated-metrics","在同一运输任务下比较铁路与海运的时长和费用","图6-14展示中欧班列线路示意，比较题要求思考铁路和海运的差别。课堂题用虚构的同起讫点货运表比较不同指标。",'access',1],
    ["xiang8-upper-road-water-choice","按货量和时限比较公路与水运","高速公路分布和水路运输介绍展示不同运输方式的特点。",'access',2],
    ["china-high-speed-rail-door-to-door-accessibility","用门到门时间检验高铁对出行的影响","高铁能缩短许多城市间的列车运行时间。实际出行还受站点位置、班次、价格和接驳影响。可将运行时间与门到门时间分别统计，避免把列车最快速度当作居民全程出行变化。",'commuter',60,40,'列车和接驳'],
    ["gded8-upper-hub","从都市圈交通图判断线路能否衔接","武汉都市圈案例以多种运输方式展示区域联系。",'commuter',35,20,'地铁与换乘'],
    ["compare-cross-city-commutes-using-access-and-egress-time","比较跨城通勤时把接驳时段加进全程","第44页京津通勤个案说明工作地、居住地与铁路车程变化。纸面题另给两端接驳时长，区分列车运行段和门到门行程。",'commuter',30,50,'家到单位通勤'],
    ["resident-services","从公共服务可达性评价城镇化质量","城镇建成范围扩大时，学校、公交等服务未必同步改善，可以从新老居民的实际生活出发评价变化。",'commuter',25,15,'居住地到学校'],
    ["yangtze-delta-commuting-and-urban-growth-by-network","用长三角通勤和用地变化解释城市群发展","长三角一些城市借助城际铁路、公路和公共服务衔接加强往来。城际干线与站点接驳共同改变通勤，部分城郊用地可能随人口和交通变化。推测城乡发展需结合两期资料、土地约束和多种可能。",'commuter',40,25,'跨城就医与接驳'],
    ["hong-kong-macao-greater-bay-cross-border-complementarity","用服务流和交通记录解释港澳与内地的协作","香港具有金融、贸易和专业服务等功能，澳门具有旅游休闲和历史文化等特点。珠三角内地城市拥有不同产业、消费和服务条件。大桥、口岸和铁路提供联通，具体合作要看货流、客流和实际项目。",'corridor',5],
    ["separate-navigation-position-fixes-from-aggregated-traffic-map-estimates","从多车位置和时间记录估计路况，并区分停车样本","定位得到连续的位置和时间。路况服务按路线、方向和时段汇总移动信息，再估计车流速度。单辆停车或上一小时的记录可能不反映当前路段。",'traffic',0],
    ["congestion-survey-design","按道路、时段和交通方式设计拥堵调查","观察交通状况时，先划定路段和时段，再分别记录车辆、行人等对象。访问感受与现场计数应分栏整理。",'traffic',1],
    ["port-modal-links","按运输方式整理阿拉山口的口岸货运记录","口岸有多种运输通道，比较货流要区分方式并对齐时间、方向与计量单位。",'traffic',2],
    ["classify-highway-corridors-by-capital-radial-and-cross-country-legend","按布局图图例分清首都放射线和纵横干线","规划图把首都放射线、南北纵向线和东西横向线分别设色。某段弯曲方向不决定整条线路的规划类别，规划线也不等同于当日的通车记录。",'radiate'],
    ["travel-time","根据两份时刻记录判断出行时间的变化","高速铁路可以改变城市间的出行时间。比较行程便利程度时，应说明比较的是车上用时还是全程用时。",'journey'],
    ["xiang8-upper-spiral-route","用展线长度解释山区道路为何绕行","雅西高速示意以山地路线与螺旋隧道展示道路克服高差的方式。",'gradeRoad'],
    ["gded8-upper-port","用起讫点区分内河航运和沿海运输","主要港口图及港区景观展示江河运输与海运的衔接。",'corridor',6],
    ["check-which-innovation-corridor-nodes-are-served-by-each-line","按图例逐线核对科创走廊经过的城市节点","第121页G60科创走廊探究配图10.18与正文，说明高速公路和高铁等线索串联多个市区。",'corridor',7],
    ["trace-a-resource-transfer-by-arrow-and-verify-supply-symbol","用箭头与电站图例分别判读资源调配","图10.4分别标示西电东送线路、大型水电站和大型火电站。",'supplyPath',0],
    ["hydropower-to-east","辨认西电东送示意图上的能源和受端","水电站把水能转成电能，读输电图要认清电站符号与箭头，区分输入地区和电力来源。",'supplyPath',1],
    ["xiang8-upper-gas-allocation","从西气东输读资源供需的地区联系","西气东输案例展示了能源供应地区和需求地区之间的远距离联系。",'supplyPath',2],
    ["hong-kong-victoria-harbour-port-city-connection","用维多利亚港两岸的图和记录认识香港港城景观","维多利亚港位于香港岛与九龙半岛之间。港湾支撑过不同类型的航运、码头和岸线开发。两岸的渡运、公共空间及城市景观也会随交通和用地改变，判断已有功能须结合港口与地方历史记录。",'corridor',8],
    ["regional-support","用生活供给和交通材料归纳地区互相支持的方式","区域合作有多种形式。供水记录可以说明生活联系，交通资料则能反映人员出行和物资流动的条件。",'corridor',9],
    ["pep-seven-upper-water-market","根据河网和通行条件解释水上集市","图5.16展示亚洲东南部部分地区用船赶集的情形。要把河道是否通达与实际交易活动分开读。",'corridor',10],
    ["per-capita-rank-reading","区分国家的人均指标数值和世界排名","欧洲西部材料同时展示国家人均国内生产总值和世界排名。",'rank',1],
    ["investment-flow-map","区别对外投资流向图与国内工业区分布图","图8.14展示日本投资去向和金额，随后活动转向工业区分布。",'route','陆投资来源 路资金流 陆接受地','金额起点 百万美元 投资目的地','对外投资方向'],
    ["xiang8-upper-mineral-map-pair","并读能源矿产图与金属矿产图","两幅全国矿产分布图分开标注能源类和金属类矿产位置。",'inputs',2],
    ["bound-per-capita-land-comparisons-to-the-countries-actually-shown","按样本范围解释人均土地面积排名","图3.1只选世界面积前六的国家，年份为2020年。柱形为人均土地面积，虚线为世界人均水平，两者都不能给出所有国家的完整名次。",'rank',2]
  ],{
    centers:q=>['对齐两期的海岸和格网，比较内陆新增的工业节点。',[C('年期',['前期','后期']),C('符号',['全图','仅新增'])],([n,k])=>[board(mint)+rect(289,0,71,200,sea,0)+frame(20,16,260,130,6,3)+(k?'':repeat(5,j=>pin(255-20*(j%2),30+29*j)))+(n?repeat(3,j=>pin(64+53*j,75+41*(j%2),forest)):'')+tag(180,176,k?'新增标记':'东侧临海',213),n?'后期多出三个内陆点。':'前期示例的节点多在东侧。']],
    route:tRoute,legend,network,commuter,port,hub,crossRoute,access,
    corridor:q=>{
      const cases=[
        ['沿江城市','工业点','主要港口','城市与港口有部分邻近'],['沿江干流','东西向','沿海线','河口附近组成 T 形'],['长三角','江运','海运','内河与海运在河口衔接'],['长江航运','干流','支流','支流将通达范围伸向两侧'],
        ['运河','天然水系','南北运河','运河可连通不同水系'],['珠江口','两岸节点','桥梁联系','桥梁增加两岸联系通道'],['出海路线','内河段','沿海段','全程在河上与进入海域是不同路线'],
        ['科创走廊','公路','高铁','本图公路通过乙，高铁通过丁'],['维多利亚港','九龙半岛','香港岛','图示两岸位置，客流另查'],['区域支持','交通线','供水线','管线支持生活供给，公路线说明交通'],['河网市场','水路','陆路','示意河道串联集市与村落']
      ][q],[name,a,b,comment]=cases;
      return ['分别打开和叠加两种信息。沿线找衔接点。教学关系图只表明联系，未按真实地形制图。',[C('图层',[a,b,'叠加']),C('突出',['节点','线路'])],([n,k])=>{
        const port=q<3||q===6,coast=q===8;
        const routes=q===7?['M33 104L179 57L319 104','M33 104L179 147L319 104']:
          q===4?['M33 63H327M33 138H327','M176 42V154']:
          q===3?['M21 119Q112 63 319 112','M112 46L141 94M210 145L232 96']:
          q===5?['M43 90V73L73 59M315 90V70L277 56','M43 90Q181 131 315 90']:
          coast?['M47 79L151 65L289 78','M80 119L221 129L297 107']:
          q===9||q===10?['M31 93L111 80L194 118L306 87','M31 93V49H306V87']:['M32 97H250','M250 43V153'];
        const points=q===7?[[33,104],[179,57],[319,104],[179,147]]:q===4?[[176,63],[176,138]]:q===3?[[141,94],[232,96]]:q===5?[[43,90],[315,90]]:
          coast?[[151,65],[221,129]]:q===0?[[65,97],[157,97],[250,97]]:port?[[70,97],[250,97],[250,147]]:[[31,93],[194,118],[306,87]];
        return [head(name,coast||q===5?sea:mint)+(port?rect(238,37,122,122,sea,1):'')+
          routes.map((r,i)=>n===2||i===n?path(r,'none',i?clay:blue,k?6:3):'').join('')+
          points.map(([x,y],i)=>k?dot(x,y,4,ink):dot(x,y,13,paper,ocean,1.5)+words(x,y+5,label(i),23)).join('')+choose([a,b,'叠加'],n,0),
          (n===2?comment:'正在查看'+[a,b][n])+'，'+(k?'加粗连线。':'显示参照点。'),comment+'。'];
      }];
    },
    railYears:()=>['只统计题设两段普速铁路。点选路段登记，核对重复计入问题。',[C('连云港到西安',['计入','移除']),C('西安到兰州',['计入','移除'])],([n,k])=>[
      head('1953 年末 · 已通两段')+line(41,102,192,102,n?fog:blue,5)+line(192,102,311,102,k?fog:teal,5)+
      [41,192,311].map((x,i)=>pin(x,102)+words(x,136,['连云港','西安','兰州'][i],75)).join('')+tag(112,66,'1083 km',139)+tag(255,66,'676 km',111)+
      tag(180,178,(1083*(1-n)+676*(1-k))+' km',232),
      '已选 '+(2-n-k)+' 段，合计 '+(1083*(1-n)+676*(1-k))+' km。','统计的范围仅为这两段。']],
    railCard:q=>{
      const pair=[
        [['2012 年','哈大高铁开通','单条线路事件'],['2022 年末','东北高铁里程','区域累计']],
        [['哈尔滨','多条路线交会','交通枢纽'],['大连','沿海码头','港口城市']],
        [['港区照片','可见集装箱','局部景象'],['年度报表','进出口合计','统计量']],
        [['1909 年','京张铁路建成','历史节点'],['2019 年','京张高铁开通','相隔 110 年']]
      ][q];
      return ['切换记录和统计层级，分别检查图中事件、实际范围和能推出的结论。',[C('档案',pair.map(r=>r[0])),C('显示',['记录','解释'])],([n,k])=>[
        split(pair[0][0],pair[1][0])+repeat(2,i=>place(91+178*i,91,fade(n===i?1:.45,(q===2?i===0:q===1&&i===1)?
          rect(-68,13,136,22,sea,2)+repeat(4,j=>rect(-56+28*j,-6,26,20,j%2?orange:slate,2)):
          q===2?repeat(5,j=>rect(-57+24*j,26-10*j,17,14+10*j,teal,1)):
          line(-54,30,56,-25,blue,4)+line(-60,-24,56,29,clay,4)+mark('O',0,0)))+tag(91+178*i,153,pair[i][k+1],151,n===i?peach:paper)),
        pair[n].join(' · ')+'。'+(k?'已对照含义。':'保留原记录。')]];
    },
    length:q=>['两个方框面积、图尺相同。调整线段条数，再单独调整每条线路的实际通过量。',[R('甲区线路',1,8,5,'条'),R('甲每条通过量',1,10,3,'份')],([n,k])=>[
      split('甲 · '+n+' 条','乙 · 4 条')+repeat(2,i=>place(91+178*i,104,rect(-69,-51,138,100,mint,2)+repeat(i?4:n,j=>line(-57,-44+j*12,57,-44+j*12,q?teal:ocean,3))+
        words(0,73,'通过量 '+(i?20:n*k),145))),
      '各线等长，甲通过量 '+n*k+'，乙为 20 份。'+(n>4?'甲线网更密。':n===4?'两地同密度。':'乙线网更密。'),'密度图没有提供各线通过量，需另查运营数据。']],
    rank:q=>['切换两份统计，再比较同榜名次和原始值。仅港口例的名次为题给值，其余均为演示。',[C('记录',q===0?['2010','2020']:['甲地','乙地']),C('要素',['名次','数值'])],([n,k])=>{
      const ranks=[[3,10],[8,10],[6,3]][q],vals=[[48,63],[85,61],[17,45]][q];
      return [head(k?'模拟值 · 同一单位':'名次 · 越靠前数字越小')+repeat(2,i=>tag(57,74+60*i,q?label(i):[2010,2020][i],79,i===n?peach:paper)+
        (k?rect(108,64+60*i,2.3*vals[i],22,teal,3):repeat(10,j=>dot(115+j*24,76+60*i,8,j+1===ranks[i]?rose:fog))))+
        tag(180,177,k?'数值 '+vals[n]:'第 '+ranks[n]+' 名',232),
        k?'模拟值为 '+vals[n]+'。':'名次第 '+ranks[n]+'，仅针对本榜。','名次变化同时取决于其他对象的值。'];
    }],
    inputs:q=>{
      const d=[['湖北车灯','江苏座套','装配地'],['来源甲','来源乙','消费地'],['铁矿','煤矿','工厂']][q];
      return ['切换两处来源，再改变线路是否经过同一中转点。观察来源地和共同通道的区别。',[C('查看',[d[0],d[1],'两地']),C('路线',['共用节点','分开运输'])],([n,k])=>[
        head(d[2]+' · 供应示意')+repeat(2,i=>tag(70,73+68*i,d[i],128)+((n===2||n===i)?path('M135 '+(73+68*i)+'L204 '+(k?73+68*i:104)+'L269 105','none',i?teal:blue,3):''))+
        (k?pin(204,73)+pin(204,141):pin(204,104))+tag(303,105,d[2],104),['只看'+d[0],'只看'+d[1],'有两处来源'][n]+'，'+(k?'两条线分别转运。':'经过同一中转点。')]];
    },
    traffic:q=>{
      const name=['导航抽样','街道通过量','口岸货运'][q],unit=['km/h','辆','吨'][q];
      return ['比较两条记录之前对齐统计口径。切换时段和样本范围，观察可比性。',[C('时段',['同一时段','不同时段']),C('取样',q===0?['行驶车辆','混入停车']:q===1?['同类车辆','混入行人']:['同方向','混入进境量'])],([n,k])=>[
        split('甲 · 基准',n?'乙 · 另一期':'乙 · 同期')+repeat(2,i=>place(91+178*i,101,line(-68,0,68,0,slate,31)+line(-68,0,68,0,paper,1,'5 4')+
          repeat(3,j=>rect(-59+44*j,-11,27,16,k&&i&&j===2?rose:gold,4))+words(0,63,(i?35+9*n+3*k:40)+unit,135))),
        (n?'时间不同。':'时间可比。')+(k?'样本类型或方向不一致。':'口径一致。'),'模拟数值不代替交通实测。']];
    },
    radiate:()=>['在简化布局图上选一条干线。隐藏首端后比较局部走向与完整起讫点。',[C('线路',['首都放射线','东西干线','南北干线']),C('范围',['全线','局部'])],([n,k])=>[
      head('路线形态 · 简化')+pin(153,85)+tag(145,54,'首都',88)+
      path([k?'M215 125H313':'M153 85L215 125H313',k?'M215 125H313':'M42 125H313',k?'M215 98V156':'M215 48V156'][n],'none',blue,5),
      (k?'只有局部，起点信息可能丢失。':'能核对起讫走向。')+['放射线示例','横向示例','纵向示例'][n]+'。']],
    journey:()=>['在同一天的时钟上分别移动两趟车的到达时刻。甲 8 时出发，乙 9 时出发。',[R('甲行程',1,8,6,'个半小时'),R('乙行程',1,8,3,'个半小时')],([n,k])=>[
      head('8 时至 13 时')+repeat(11,i=>line(30+i*30,55,30+i*30,150,fog,2)+(i%2?'':words(30+i*30,173,(8+i/2)+'时',47)))+
      rect(30,64,n*30,23,blue,2)+rect(90,114,k*30,23,teal,2),
      '甲 '+n*30+' 分，乙 '+k*30+' 分，行程相差 '+Math.abs(n-k)*30+' 分。']],
    gradeRoad:()=>['固定高差，展开坡路的水平投影。这里只按高差除以水平距离比较平均坡度。',[R('水平距离',200,1200,500,'m',50),R('高差',10,100,70,'m',10)],([n,k])=>[
      board(sky)+path('M28 144H'+(28+n*.25)+'V'+(144-k)+'Z',sand)+line(28,144,28+n*.25,144-k,slate,5)+
      tag(90,31,'坡度 '+fmt(k/n*100)+'%',154)+track(0,n-200,1000),
      '水平投影 '+n+' m，平均坡度 '+fmt(k/n*100)+'%。图中垂直方向放大。']],
    supplyPath:q=>{
      const labels=[['水电站','火电站'],['西部水电','西部火电'],['西部气田','补充气源']][q];
      return ['选供给节点，追踪箭头。图例分开标出来源和调运对象。',[C('起点',labels),C('图层',['只看符号','流向'])],([n,k])=>[
        head('西侧供给 · 东侧使用')+repeat(2,i=>tag(72,72+62*i,labels[i],117)+mark(i?'t':'c',151,72+62*i))+
        (k?arrow(172,72+62*n,251,104,blue,4):'')+house(302,119,1.6)+tag(182,177,q===2?'输送天然气':'输送电能',221),
        labels[n]+'为来源。'+(k?'箭头指向东部用地。':'只读到符号位置。')]];
    }
  });
  const patch=(type,x,y,s=1)=>place(x,y,rect(-23,-19,46,38,[lime,leaf,sand,sea,mint,fog,'#e4d3bd',sky][type],2)+[
    repeat(3,i=>mark('l',i*13-13,0,.52)),tree(-9,14,.67)+tree(6,9,.57),peak(0,14,.4),line(-17,3,17,3,paper,2)+line(-8,-5,9,-5,paper,2),
    house(0,13,.8),rect(-12,-8,24,21,slate,1)+rect(-11,-15,6,15,earth,1),dot(0,0,4,ochre),repeat(4,i=>line(-21,13-i*8,22,13-i*8,teal,2))
  ][type],s);
  const landTypes=['耕地','林地','山地','水面','居民地','厂地','裸地','湿地'];
  const landChange=(a,b,pattern,what,start=0)=>{
    const labels=[landTypes[a],landTypes[b]];
    return ['切换'+what+'的示意年期。逐格对齐同范围，对比两种地类的数量与位置。数值只作分类练习。',[C('时段',['前期','后期'],start),C('关注',labels)],([n,k])=>{
      const cells=pattern.split('/')[n].split('').map(Number),tot=cells.filter(v=>v===k).length;
      return [head(what)+repeat(cells.length,j=>{const x=34+j%7*49,y=60+Math.floor(j/7)*39,t=cells[j];
        return tap(1,t,patch(t?b:a,x,y,.98)+(k===t?rect(x-23,y-18,46,36,'none',3,rose,2):''))})+
        tag(180,181,labels[k]+' · '+tot+' / '+cells.length+' 格',258),
        (n?'后期':'前期')+labels[k]+'占 '+tot+' 格，为该样区的 '+fmt(tot/cells.length*100,1)+'%。','位置和面积变化要分别记录。相同面积可以有不同的连片程度。'];
    }];
  };
  const selection=(title,factors,points,hint)=>{
    const names=factors.split(' '),rows=points.split(' '),pick=['甲','乙','丙'];
    return ['在三个示例地点间对照'+title+'。叠加条件后找出同时满足的候选。'+hint,[C('图层',[...names,'同时满足'],0),C('选点',pick)],([n,k])=>{
      const valid=i=>n===2?rows[i]==='11':rows[i][n]==='1';
      return [head(title)+repeat(3,i=>tap(1,i,place(63+117*i,99,
        rect(-53,-52,106,105,valid(i)?mint:paper,8,i===k?rose:fog,i===k?2.3:1)+words(0,-30,pick[i],54)+
        repeat(2,j=>fade(n===j||n===2?1:.3,dot(-40,0+j*32,5,rows[i][j]==='1'?forest:clay)+words(7,5+j*32,names[j],78,ink,13))))))+
        tag(180,178,'筛出 '+pick.filter((_,i)=>valid(i)).join('、')+(pick.some((_,i)=>valid(i))?'':'零处'),196),
        pick[k]+'地，'+names.map((s,i)=>s+(rows[k][i]==='1'?'符合':'欠缺')).join('，')+'。','图中绿点为符合，棕点为欠缺。两项都满足仍不能排除其他限制。'];
    }];
  };
  const pasture=q=>['比较维持牧群所需饲草和本季可用量。改变草量或头数，查看缺口。每头需求为课堂假设。',[R('供草量',0,120,q===0?84:40,'份',4),R('牧群',0,30,q===1?24:14,'头')],([n,k])=>[
    head(['草地供给与乳业','干旱年份草量','天然草地放牧'][q],sky)+rect(0,84,360,72,leaf,0)+
    repeat(n/4,i=>place(15+i*11,148,path('M-4 -14L0 0L4 -17','none',forest,2)))+
    repeat(k,i=>place(17+i%15*23,74+38*Math.floor(i/15),dot(-5,0,7,paper,slate)+dot(2,-1,8,paper,slate)+dot(8,0,4,night)+line(-4,5,-4,13,ink,2)+line(3,5,3,13,ink,2)))+track(0,n,120),
    k+' 头共需 '+k*4+' 份，'+(n>=4*k?'余 '+(n-4*k):'缺 '+(4*k-n))+' 份。','示例假定每头每季 4 份，实际还要看草场恢复、降雨、储备及市场。']];
  const farmSeason=q=>{
    const rows=[
      ['剪羊毛','小麦收割',4,11,2,2],['春小麦','冬小麦',3,10,5,9],['第一季','第二季',3,8,5,4],
      ['作物需水','主要雨期',4,7,3,3],['牧场使用','冬季驻地',5,11,6,5],['保护时段','拟捕捞',5,7,4,2]
    ][q],[a,b,start,end,l,r]=rows;
    return ['按月份对齐'+a+'和'+b+'，拖动起始月份。每列一月，跨年月份接回左端。仅为示例。',[R(a,1,12,start,'月'),R(b,1,12,end,'月')],([n,k])=>{
      const inside=(m,v,d)=>(m+12-v)%12<d;
      const shared=indices(12).map(j=>j+1).filter(m=>inside(m,n,l)&&inside(m,k,r));
      return [head('同一周年 · 重叠标红点')+repeat(12,j=>place(23+28.5*j,65,words(0,-8,j+1,24)+
        rect(-13,0,26,27,inside(j+1,n,l)?teal:fog,2)+rect(-13,39,26,27,inside(j+1,k,r)?clay:fog,2)+
        (shared.includes(j+1)?dot(0,33,4,rose):'')))+tag(90,166,a,157,mint)+tag(270,166,b,157,peach),
        shared.length?'重叠 '+shared.length+' 个月，即 '+shared.join('、')+' 月。':'两个时段没有重叠。','位置相同只说明月份重合，投入、天气和管理另查。'];
    }];
  };
  const fieldSlope=q=>{
    const names=['坡地与水田','连续收割','茶园坡面','平地与山坡','连片耕作','坡面梯田','香港沿海可用地'];
    return ['拖动地形坡差和平台数量，看'+names[q]+'的地块连续性。图中不涉及实际工程参数。',[R('高差',0,6,q===1?1:4,'格'),R('分段',1,7,q===5?6:3,'段')],([n,k])=>{
      const w=300/k;
      return [head(names[q],sky)+line(30,149,330,149-16*n,slate,2,'3 3')+
        repeat(k,i=>{const y=149-(i+.5)/k*n*16;return rect(30+w*i,y,w,157-y,sand,0)+line(30+w*i,y,30+w*(i+1)-2,y,q===5?blue:forest,4)+
          (q===2?tree(30+w*(i+.5),y,.42):q===6?house(30+w*(i+.5),y,.6):mark('l',30+w*(i+.5),y-9,.6))})+
        track(0,n,6),'高差 '+n+' 格，分为 '+k+' 段，单段投影宽约 '+fmt(30/k)+' 格。','同样范围内分段越多，单段越短。平坦连片有助于连续作业，地形条件不能替代土地用途许可。'];
    }];
  };
  const cropLand=q=>{
    const rows=[['稻田','鱼塘','渠道'],['耕地','林地','建设地'],['水稻田','果园示例','养殖塘'],['牧业','林业','种植业'],['灌渠','种植垛','水道']];
    const icons=[[0,3,7],[0,1,4],[0,1,3],[1,1,0],[3,0,3]][q],names=rows[q];
    return ['查看土地与水面相间的格网。先选择符号，再展开生产记录核实实际用途。',[C('图例',names),C('材料',['景观','生产记录'])],([n,k])=>[
      head('土地利用记录 · 样区')+repeat(15,i=>{const j=i%3,x=63+i%5*58,y=57+Math.floor(i/5)*38;
        return tap(0,j,fade(j===n?1:.48,q===3&&j===0?rect(x-22,y-17,44,34,lime,2)+mark('h',x,y,.85):patch(icons[j],x,y,.96)))})+
      tag(180,178,k?names[n]+' · 5 个示例格':'查看高亮格的地表',236),
      (k?'记录为'+names[n]+'。':'颜色和形状只能提供识别线索。')+'对照同一地块的生产记录。']];
  };
  const regional=(placeName,zones,fields,one,two)=>{
    const side=zones.split(' '),titles=fields.split(' '),values=[one.split(' '),two.split(' ')];
    return ['切换'+placeName+'的对照栏。保持地点不变，按相同字段比较两侧的主要特征。',[C('对照栏',titles),C('强调',side)],([n,k])=>[
      split(side[0],side[1])+repeat(2,i=>place(91+178*i,89,
        repeat(titles.length,j=>tap(0,j,tag(0,-28+j*36,values[i][j],158,j===n?i===k?sand:mint:paper)))))+
      tag(180,174,titles[n]+' · '+values[k][n],270),
      side[k]+'的'+titles[n]+'为'+values[k][n]+'，对照为'+values[1-k][n]+'。','概括区域总体特征，不排除局部例外。']];
  };
  register([
    ["southeast-asia-river-delta-rice-and-settlement","用河流三角洲说明东南亚稻作与聚居","中南半岛一些河流下游有冲积平原和三角洲。低平地形、温暖条件与灌溉水源有利于水稻种植，也可能面临洪涝、咸潮和排水困难。应把水位、盐度及道路变化同实际种植图对读。",'deltaFan'],
    ["western-europe-pasture-and-dairy-freshness-network","用气候、牧草和市场说明欧洲西部乳业分布","欧洲西部一些地区受海洋影响，气温较温和且多月有降水，有利于草场利用。乳品生产还依赖加工设施、冷链和消费市场。比较地区时可用草地、气候、奶牛场与加工运输资料交叉检验。",'pasture',0],
    ["australia-grazing-water-and-load-regional-fit","用水和草地条件评估澳大利亚牧业分区","澳大利亚气候和水源的地区差别影响草场可用时段。同面积草地的载畜能力不一定相同，取决于饲草生长、取水、干旱恢复与管理。评价牧业需平衡短期产出和长期草场状况。",'pasture',1],
    ["xiang8-upper-pastoral-farm","依据饲草来源辨认牧区畜牧业","牧区图文与农耕区畜牧业介绍对照了我国养畜条件的差别。",'pasture',2],
    ["china-farming-distribution-crop-season-and-local-conditions","按水热与耕地条件解读中国农业分布","我国不少平原和盆地是重要耕作区。东部南北农业的水热、作物和生长期常不同，西部不少地区种植依赖适合的水源，草原地区较多牧业。比较生产条件应核对季节、用水、地形和实际种植记录。",'selection','干旱区耕地','热量合适 可灌溉','10 11 01','其他条件相近。'],
    ["china-agricultural-technology-yield-water-input-and-adoption","用对照数据评估农业技术提高产出的条件","科技可改变作物产量、耗水、人工和收获质量。比较同一种技术要区分试验点和推广区域，统一指标口径，并核对天气、品种和地块管理。产量提高仍需结合耗水、成本、适应地区和可持续性。",'arithmetic','总产量kg 种植面积亩',2400,8,'对照单产','kg/亩'],
    ["northern-china-dryland-season-and-irrigation-balance","比较北方旱作农区的生长期与灌溉需求","我国北方许多地区以旱地和旱作农业为主。东北部分农区暖季可种玉米、大豆和水稻，华北部分地区适宜冬小麦、夏玉米接续。旱地也可能用灌溉，判断灌水需求需对齐降水与作物需水季节。",'farmSeason',3],
    ["northeast-china-mountain-river-plain-and-farming-layout","用山脉、河流和平原图解释东北农业分布","大兴安岭、小兴安岭和长白山等山地分布在东北平原周围。松嫩平原、三江平原和辽河平原是东北主要平原区域。农田分布还受水、土壤、地势和湿地保护等条件限制，不同区域的粮食作物与经营特点可有差异。",'selection','东北平原作业','田块连片 允许耕作','01 10 11','把保护边界也列为条件。'],
    ["southern-china-water-heat-rice-and-topographic-farming","用水热和微地形解释南方水田与丘陵农业","我国南方许多地区温暖湿润，河湖多，低平水网区常见水田。丘陵、山地及局部干旱时段会改变种植与灌排条件。理解稻作或丘陵经济作物应结合坡度、水源、土壤和种植记录。",'fieldSlope',0],
    ["yangtze-delta-waterscape-farming-and-land-use","用河网、地面和用地图认识长江三角洲生产条件","长江三角洲位于长江下游入海一带，低平地面和河网有利于部分地区稻作、淡水渔业与水运，也需要管理洪涝。区域一体化采用更广的协作范围。读三角洲案例可分别核对自然地貌、农业和城市交通图层。",'cropLand',0],
    ["northwest-oasis-pastoral-water-and-land-use","比较西北绿洲种植与草原放牧的用水条件","西北地区有灌溉种植、草原畜牧等生产形式。河流、地下水和灌排条件影响绿洲农业可用水，草场生产还受降水、牧草恢复和饮水点影响。排水不畅的灌区可能有土壤盐分积累风险，季节性缺草也会限制放牧强度。",'waterLedger','绿洲可供水 现状灌溉 扩种余量',80,65,'万m³'],
    ["tibetan-river-valley-farming-and-local-climate","用河谷小气候和灌溉解释青藏高原的种植布局","雅鲁藏布江、湟水等部分河谷地段较周围高地低，适当的温度、水源和平地条件为种植提供机会。青稞、小麦等作物的实际生长仍受播期、低温、霜冻及灌溉影响。局地相对温暖可与区域总体高寒同时存在。",'selection','高原河谷耕作','低缓阶地 水源可达','11 10 01','热量和无霜期另查。'],
    ["link-local-product-quality-to-origin-and-craft","用产地与工艺资料解释地理标志产品的地域特色","课本以五常大米、库尔勒香梨为例。地理标志产品的品质特性依赖产地环境，并可受特定生产加工工艺影响。判断认证状态还须查证；用地名、销量高、外地仿制都不能单独证明。",'originTrace',0],
    ["separate-greenhouse-conditions-from-regional-climate","分清设施调控的小环境与区域气候","温室的监测和调控作用于保护设施内；外部自然条件仍随地区和季节而异。将同时段室内外记录配对，可以分开描述室内改变与区域背景。",'greenhouse'],
    ["match-the-overlapping-rain-and-heat-months-to-a-crop-window","按逐月水热条件核对作物所需的连续月份","把两组记录按月份对齐，逐月查看温度和降雨是否同时达到条件，再检查符合要求的月份能否连成所需的连续时段。年量或一场大雨不能替代这次检查。",'cropCalendar'],
    ["separate-farm-scale-labor-efficiency-and-output-per-hectare","从农场专门化材料分开比较劳动效率与单位面积产出","第94页思与学栏说明专门化大农场的规模与机械化优势，并区分劳动和物力投入。",'labor'],
    ["sort-corn-belt-evidence-by-growing-conditions-machinery-and-market","把玉米带材料分别配到生长、机械化和市场","第95页的活动将玉米带的形成条件分成适合生长、机械化程度高和市场广阔三个分支。",'selection','玉米带的市场','饲料需求 加工订单','01 11 10','地势归入生产条件。'],
    ["limit-crop-expansion-claims-to-mapped-cultivation-areas-and-dates","用标明年份的巴西大豆分布资料判断产区扩展","第103页图10.16给出2020年巴西大豆主产区，活动文字另说明较早时期种植集中在南部。",'landChange',1,0,'000000000000000111110/000100001101001111111','种植范围变化模拟'],
    ["rubber-product-chain","从热带作物到加工品梳理原料联系","图8.20以橡胶树等为例说明热带作物的产品和用途。",'route','地橡胶树 地天然橡胶 城轮胎','作物 原料 加工品','热带经济作物示例'],
    ["crop-zone-evidence-pair","对读地形图与雨量图筛选适宜稻作的地区","活动要求结合图8.33和地形、降水资料解释水稻主产区。",'selection','水稻地块','平坦 湿季供水','10 01 11','同温同季比较。'],
    ["olive-seasonal-fit","对照油橄榄习性与地中海夏季水热条件","活动结合罗马气候资料讨论油橄榄喜光、喜温和耐旱等特点。",'climateChart','season',2,0,7],
    ["mixed-farm-calendar-complement","用农忙月份比较绵羊与小麦经营能否错峰","图9.43列出两类农事的时间，要求分析混合经营如何协调。",'farmSeason',0],
    ["crop-use-columns","按利用部位和产品区分北方旱作作物","本页用谷子、甜菜、大豆的图文介绍农产品用途。",'route','地甜菜 地肉质根 城食糖','旱作作物 利用部位 加工产品','从田间到糖厂'],
    ["mechanized-farm-scale","从连片平原和收获场景解释机械作业条件","图7.14展示成片耕地上的机械收获，正文还谈到地形和水热。",'fieldSlope',1],
    ["plain-conditions","把平原地形与水热资料合起来评价种植条件","长江中下游平原发展种植业具有多方面自然条件。评价时可把平坦土地、水源和气候放在一起分析。",'selection','农田候选','近水 地面平坦','11 01 10','定位时要叠读地形和水系。'],
    ["island-agriculture-climate","从台湾岛的地形气候条件解释农业物产","分析物产分布要结合地形、热量和水分条件。生产某种作物还与市场、土地利用等因素有关。",'selection','台湾岛作物','热量充足 水分充足','01 10 11','例中作物喜温暖湿润。'],
    ["xinjiang-cotton-origin","在新疆棉花产区图上核对种植区和出口去向","阅读新疆棉花资料，应分别定位棉田所在区域、原料加工地点和产品销售方向。产品出口地不能代替棉花种植地。",'selection','盆地棉田','山麓水源 引水渠','10 11 01','销售流向需另图。'],
    ["orchard-day-night","从昼夜温差和灌溉条件解释新疆林果生产","分析新疆绿洲果园，要把日照、昼夜温差等有利条件与灌溉水源限制同时列出。",'therm',17,32,'当日'],
    ["pep-seven-upper-food-origin","区分作物原产地与今天的采购地","表1要求填写常见食料作物的名称和原产地。超市标签上写的本批货物产地与作物起源要分栏核对。",'originTrace',1],
    ["xiang8-upper-paddy-dryland","读耕地分布图识别水田与旱地","耕地和林地分布图分别显示两类耕地和林地的主要范围。",'regional','典型耕地','北方旱作区 南方湿润平原','耕地 作物','旱地 小麦','水田 水稻'],
    ["xiang8-upper-agricultural-settings","用地形条件解释山坡茶园的分布","安吉茶园等景观展示不同农业生产活动与地形的关系。",'fieldSlope',2],
    ["xiang8-upper-wheat-calendar","根据播收季节辨认冬小麦和春小麦","页面用播种和收获月份解释小麦类型，并配有粮食作物分布图。",'farmSeason',1],
    ["gded8-upper-harvest","用热量持续时间解释作物熟制","作物熟制问题要求把一年能收获的次数与热量条件联系起来。",'farmSeason',2],
    ["gded8-upper-yield","按单位面积比较稻谷产量","杂交水稻介绍分别列出推广范围和每亩产量。",'arithmetic','总产量kg 稻田亩数',12000,20,'稻谷单产','kg/亩'],
    ["gded8-upper-branches","根据生产对象区分农林牧渔","农业部门示意将种植业、林业、畜牧业和渔业并列。",'cropLand',3],
    ["gded8-upper-market","区分农业布局中的市场与自然条件","农产品主产区探究同时考虑自然条件和社会经济条件。",'selection','近郊蔬菜销售','市场需求 道路可达','10 01 11','热量保持相同。'],
    ["sub-saharan-africa-rainfall-zones-and-seasonal-land-use","用降水带与资源季节性解释非洲区域土地利用","撒哈拉以南非洲涵盖雨林、草原和干旱过渡带等差异显著的地区。萨赫勒部分牧民会随可用牧草和水源季节性移动。分析时需注明材料覆盖的地点和季节，并考虑道路和用地关系。",'route','地近赤道 地过渡地带 地较北部','全年较湿 干湿季明显 雨量较少','非洲样带 · 向北'],
    ["china-mountain-plain-basin-and-local-land-suitability","用地形图解释中国平原、盆地与山地的用地差异","地形的高度、起伏和地表连续性影响施工、机械耕作和交通。平原便于形成连片用地，盆地内部也可以有广阔低地，山地含多种坡度与小范围谷地。评价利用机会还要核对水土条件、生态保护和灾害风险。",'fieldSlope',3],
    ["china-land-resource-types-and-spatial-constraints","用土地利用图比较中国耕地、林地与草地分布","我国部分平原和盆地耕地集中，东北、西南等地区可见较多林地，北部和西部有广阔草地。土地利用受水热、地形和保护要求影响。比较时要区分某类土地的总量、质量及实际可利用范围。",'selection','平原耕地条件','地块连片 排灌可用','11 10 01','区分土地使用和耕作条件。'],
    ["trace-water-and-grazing-links-in-plateau-photovoltaic-pasture","从用水、地表湿度和牧草维护解释“光伏羊”","图10.13与“思与学”用青海省共和县塔拉滩案例解释光伏板改变局地风速、光照和蒸发，清洗板面的水湿润地表，羊采食牧草可承担部分除草工作。",'route','点板下地表 地牧草 地羊群','清洗水湿润 生长 采食除草','光伏羊案例的一条路径'],
    ["explain-raised-field-and-water-channel-functions-in-lowlands","分清低地垛田的种植地面与水道作用","在教材所述低洼湿润地区，垛田景观把相对高的种植地面与水道组合起来。水道为排水、泄洪提供通道，堆起的地面用于种植；两种作用互相配合，不能把水道理解成纯粹装饰，也不能由一张景观图保证任何洪水下都不受影响。",'cropLand',4],
    ["farm-land","按生产活动辨认土地利用类型","农业活动与土地条件相互联系。读景观材料时可从作物种植、放牧和林木生长等线索辨别土地用途。",'cropLand',1],
    ["hk-harbour-hills","从丘陵与海港看香港建设用地分布","香港丘陵起伏，平地有限，沿岸部分地带集中了港口和建成区，可结合地形图与海湾照片说明。",'fieldSlope',6],
    ["xiang8-upper-land-cover-use","从地面景观看土地利用方式","耕地、森林、草地和城市影像引出土地利用类型及人均差异。",'cropLand',2],
    ["xiang8-upper-cropland-boundary","结合平原地形和用途边界理解耕地保护","华北平原照片和用地控制线说明呈现耕作条件及土地保护要求。",'fieldSlope',4],
    ["gded8-upper-terraces","沿山坡观察哈尼梯田的分层特点","哈尼梯田文化景观展示山地起伏与田块层层展开的关系。",'fieldSlope',5],
    ["china-four-regions-boundary-evidence-and-scale","按主导条件判断我国四大地理区域","我国常划分北方地区、南方地区、西北地区和青藏地区。秦岭—淮河及其延伸一带是南北过渡的重要参照，西北许多地区水分条件较少，青藏地区突出高地环境。地理分区用于说明主导差异，同一行政区内部可以跨过自然过渡地带。",'region',0],
    ["regional-scale-hierarchy","区分大区域、地形区与地势阶梯的范围","同一地点可以同时属于大地理区域、具体地形区和某级地势阶梯，判断时要先认清问题要求的类别。",'region',1],
    ["region-key-location","按图例和方位核对四大地理区域","先认清四大区域的名称，再按方位和界线描述相对位置。省名和地形区名不一定是四大区域名称。",'region',2],
    ["locate-a-candidate-by-reading-heat-and-wetness-layers-before-the-climate-map","用温度带与干湿两个图层缩小气候判断范围","先用河流、城市或经纬网在两幅图上找到同一位置，各按本图图例读温度带与干湿类别，再用气候类型图核结论。两幅图的颜色只按各自图例解释。",'regional','模拟气候','甲地 乙地','温度带 干湿区','同属暖温带 湿润','同属暖温带 半干旱'],
    ["qinling-table-by-row","对照秦岭淮河附近热量、水分和耕地类型","南北比较表把气温、降水和耕地并列。应分别核对月份、年值和类型，理解表格反映的是大致区域差异。",'regional','两侧差异','秦淮以北 秦淮以南','一月气温 年降水 常见耕地','多低于0℃ 多低于800毫米 旱地','多高于0℃ 多高于800毫米 水田'],
    ["southern-terrain-span","按东西方位归纳南方地区的不同地形","南方地区东部有长江中下游平原和东南丘陵，西部有云贵高原和四川盆地，地形类型多样。",'regional','南方地形','西部示例 东部示例','地形甲 地形乙','云贵高原 四川盆地','长江中下游平原 东南丘陵'],
    ["gded8-upper-crops","比较秦岭淮河南北常见作物组合","南北两组作物照片与当地热量、水分和耕地类型相互对应。",'regional','常见粮食作物','北方旱作区 南方水田区','常见作物 耕地类型','小麦与玉米 旱地','水稻 水田'],
    ["helan-two-sides","按同一方位对读贺兰山两侧的多种分区","贺兰山东西两侧可分别比较夏季风影响、干湿程度和农业类型。对表时要保证每列始终指向同一侧。",'regional','贺兰山两侧','西侧示例 东侧示例','夏季风 干湿条件','影响较弱 较干旱','受影响 半干旱'],
    ["map-layer-border-check","对读季风分区图与省级行政区划图","判断一段山脉是否兼作两种界线，应在两幅图上找到相同地物，逐段比较界线与山脉的相对位置。",'boundary',0],
    ["read-a-water-band-fill-and-a-shortage-overlay-as-separate-map-fields","把径流带底色和重点缺水区叠纹分别读出","第6页图C用底色区分径流带、用斜线表示重点缺水区。一些斜线跨越多个底色，两个符号表达不同信息。",'boundary',1],
    ["distinguish-sanjiangyuan-regional-outline-from-three-park-units","阅读两种界线区分三江源地区与国家公园三个园区","图10.18用不同图例分别标出三江源地区范围线和国家公园园区范围线，图内标有长江源、黄河源、澜沧江源三个园区。",'boundary',2],
    ["tell-planning-axes-from-functional-zones-and-administrative-lines","把功能区、发展轴与行政线分别标在规划图上","京津冀协同发展规划示意图10.11分别标示功能区、网络发展轴和城市等级。",'legend','e生态功能区 r发展轴 d市界','本次比较点、线、面的不同含义。'],
    ["order-sanjiang-plain-land-use-stages-and-test-restoration-evidence","给三江平原湿地和耕地变化分期，再核实恢复证据","图8-1-9至11和活动材料分别呈现早期湿地、耕地开垦和随后退耕还湿。",'wetland'],
    ["brazil-rainforest-farming-frontier-and-conservation-layout","用道路、用地与保护区图比较巴西的土地利用方案","评估巴西热带雨林地区的生产活动，可用多年土地覆盖、道路和保护范围对照农业扩展与森林破碎。比较方案时可关注已有耕地的利用效率、河岸植被和相邻生境连通，并记录社区需求。",'landChange',1,0,'000000000001000000000/001100000110000011000','沿路林地和耕地'],
    ["china-restoration-monitoring-land-use-and-water-quality","用前后与对照资料判断生态修复确有改善","我国部分地区通过河岸植被恢复、控制污染和修复受损用地改善环境。评价成效可用范围相同的改前改后资料，并对照同研究区未实施处或同期上游。指标应反映问题本身，如水质、裸地或栖息地连通。",'landChange',6,1,'000000000010000011000/001110001111100111110','裸岸与植被样区',1],
    ["cotai-land-change","对照澳门岸线与陆地面积变化","比较不同时期的澳门地图时，要对齐比例尺和方位，再识别氹仔与路环之间新增的陆地。",'landChange',3,4,'110001111000111100011/110001111111111100011','两岸连片模拟'],
    ["xiang8-upper-polder-wetland","从圩田景观看围湖利用的得失","梁子湖湿地圩田影像为讨论土地利用与生态保护提供材料。",'landChange',3,0,'000000010000010000000/111000011100011111000','浅湖围垦模拟'],
    ["trace-settlement-expansion-by-comparing-the-built-edge-and-land-use-in-successive-maps","对照同一聚落的不同时期地图核对建成区和用地变化","图4-10用几幅连续示意图表现乡村到城镇和城市，原题要求分别观察规模、建筑与周围格局。可按固定河道参照比较。",'landChange',0,4,'000000000110000000000/000110000111100011100','聚落扩展',1],
    ["china-marine-resources-spatial-overlap-and-conservation","用海图比较我国近海资源的利用和保护","我国近海具有生物、矿产能源、航运及海岸空间等多种利用条件。不同用途可在相邻海域出现，可能涉及通行、栖息地、岸线或水质。管理方案需读海域用途、生态敏感范围和活动季节。",'habitat',0],
    ["read-ecological-route-mitigation-and-check-movement-evidence","对照工程避让记录与动物通行资料","本页活动以西气东输工程为案例，要求分析保护野生动植物的措施。练习仅使用虚构的线路示意和通行统计。",'habitat',1],
    ["xiang8-upper-lake-birds","用河湖环境资料解释候鸟栖息条件","页面设有河流对照表，湖泊阅读材料配有水鸟和湿地照片。",'habitat',2],
    ["gded8-upper-coast","将上游活动与滨海湿地放在同一水系里","陆海统筹材料把流域治理和滨海湿地保护联系起来。",'route','水河流上游 水河口湿地 地滨海栖息地','来水来沙 蓄水缓冲 候鸟停歇','陆海水系联系'],
    ["gded7-upper-coast","给近海环境问题匹配监测指标","材料列举过度捕捞与污水排放带来的海洋环境问题。",'biodiversity',0],
    ["xiang8-upper-ocean-ranch","对照海洋牧场的生产和生态记录","海洋牧场阅读材料介绍利用海洋环境发展渔业的方式。",'biodiversity',1],
    ["gded8-upper-rest","以时间和范围解读伏季休渔资料","休渔制度材料说明资源利用中要考虑鱼类的恢复。",'farmSeason',5],
    ["connect-settlement-mobility-and-site-evidence-to-different-local-livelihoods","用活动时段和位置证据区分不同聚落的用途","第71页列固定、季节性和水上聚落，分别提到农林、牧业和渔业。案例的形态必须与实际生活条件共同核对。",'farmSeason',4],
    ["australia-coast-interior-water-and-city-pattern","用沿海与内陆对照解释澳大利亚城市分布","澳大利亚位于南半球，周边有印度洋与太平洋海域。多个主要城市位于沿海，内陆不少地区干旱或半干旱。判断沿海聚居需合用雨量与水源、交通港口、历史和就业材料。",'regional','澳大利亚','东南沿海 内陆示例','半球 城市疏密','南半球 较集中','南半球 较稀疏'],
    ["brazil-amazon-basin-and-coastal-urban-population","用流域与沿海城市图解释巴西的区域差异","巴西位于南美洲东部，东临大西洋。亚马孙河及大面积热带雨林分布在巴西北部等地区。许多大城市集中在东部沿海一带，首都巴西利亚位于内陆。聚居差异可联系地形、历史、交通和经济活动解释。",'regional','巴西','东南沿海 北部内陆','位置 城市分布','大西洋沿岸 较集中','亚马孙流域 多处较疏'],
    ["china-population-density-east-west-and-local-hubs","用人口密度图梳理中国的人口地区差异","我国人口东部较密、西部较疏，许多东部平原、沿海都市和交通走廊人口集中。黑河—腾冲线常用作全国格局的参照。线两侧仍有稀疏或密集的局部地区，应看实际人口密度和同年面积口径。",'populationMap',0],
    ["gded8-upper-line","分开看人口分界线两侧的面积和人口份额","黑河到腾冲一线两侧的比较表分别列有面积和人口比重。",'populationMap',1],
    ["taiwan-density-classes","用密度分级说明台湾岛人口分布特点","读台湾岛人口分布图时，先看人口密度的单位和颜色等级，再比较东西部。密度值不能直接替代一个地区的人口总数。",'populationMap',2],
    ["gded8-upper-coexist","从分布图同时辨认交错居住和局部集中","民族分布图既显示多地共同分布，也显示一些相对集中的地区。",'populationMap',3],
    ["gded7-upper-scope","限定人口分布示意图能说明的范围","本页的人口分布示意与特征表使用不同的资料形式。",'populationMap',4],
    ["verify-a-northwest-landscape-photo-with-independent-map-layers","用地形和降水图复核西北景观照片的候选地点","图9.4并列三幅西北景观照片。活动要求结合第78页图9.1地形和第79页图9.3降水，推测大致地点并陈述理由。",'selection','西北照片候选','降水偏少 地貌相符','10 11 01','景观相似不能独自定位。'],
    ["explain-variable-landscape-evidence-within-one-temperate-continental-climate-zone","在同一气候大类中按降水梯度读取多种景观","第109页把温带大陆性气候内随降水由多到少的森林、草原、荒漠等景观相联，并在另段提到高纬附近的针叶林。",'regional','同一气候大类','较干地点 较湿地点','降水相对量 景观实例','偏少 草原','偏多 针叶林'],
    ["gded8-upper-belt","用区域范围和长期指标说明防护林成效","三北防护林资料交代了工程范围与多年植被覆盖变化。",'route','地西北 地华北 地东北','西侧 中部 东侧','三北防护林范围 · 西向东'],
    ["gded7-upper-leaves","结合气候资料解释雨林植物的叶尖","校园美化主题用热带雨林的板根和滴水叶尖说明植物特征。",'leafTip'],
    ["gded8-upper-depot","区分立体利用中的占地和楼面面积","公交场站立体改造案例展示同一地块承担多层用途的方式。",'floors'],
    ["hometown-green-road-watershed-plan-and-public-feedback","用家乡道路变迁比较两套绿色出行与排水方案","家乡生产生活变化可由不同时期的道路、居民点、店铺和出行路线还原。道路改善既影响上学与购物，也可能改变硬化地面和排水。可比较共享步行空间、保留透水带等方案，在公平、建管成本和暴雨积水等指标上复查实际效果。",'selection','乡道改善','出行缩时 积水减少','10 01 11','比较相同降雨条件。'],
    ["shougang-reuse","从首钢园前后用途识别工业空间更新","把同一厂址的旧生产活动与改造后场馆用途对应起来，可以识别保留建筑下的功能变化。",'regional','厂房更新','更新前 更新后','建筑外观 用途示例','厂房 保留生产','保留厂房 文化活动']
  ],{
    arithmetic,shares,waterLedger,route,therm,legend,climateChart,landChange,selection,pasture,farmSeason,fieldSlope,cropLand,regional,
    deltaFan:()=>['把单一河口改为多条分汊，再叠加低地与农业信息，观察临水位置。',[R('分支',1,5,3,'条'),C('底图',['地形','农业'])],([n,k])=>[
      board(sea)+path('M0 0H128L326 86L140 156H0Z',lime)+peak(35,67,.63)+line(5,81,115,81,blue,8)+
      (k?repeat(3,i=>patch(0,165+i*42,72+i*12,.83)):'')+repeat(n,i=>line(115,81,303-45*Math.abs(i-(n-1)/2),85+26*(i-(n-1)/2),blue,4))+
      track(0,n-1,4),'河口分支 '+n+' 条。'+(k?'稻田与水网有空间联系。':'示意低地伸向海湾。'),'仍要核实地面高度和泥沙堆积，不能仅凭分支数判定成因。']],
    originTrace:q=>['按资料用途检查来源链。遮住一类标签后看哪项判断缺证据。',[C('证据',q?['作物原产地','本批产地','销售地']:['产区','当地条件','加工工艺']),C('状态',['保留','缺失'])],([n,k])=>{
      const rows=q?['作物传播史','批次记录','采购票据']:['产地档案','水土记录','加工记录'];
      return [head(q?'玉米 · 来源档案':'大米 · 地域关联')+repeat(3,i=>tap(0,i,patch([1,0,5][i],60+i*120,77,1.5)+tag(60+i*120,132,k&&n===i?'缺失':rows[i],109,n===i?peach:paper)))+
        tag(180,177,k?'对应证据不完整':'三项记录齐全',237),rows[n]+(k?'缺失，其他栏目不能替代。':'可查，可核对具体记录。')];
    }],
    greenhouse:()=>['固定室外气温，对照保温或遮阳设施的室内读数。差值为假设，不预测产量。',[R('室外',-5,39,8,'℃'),C('设施',['保温','遮阳'])],([n,k])=>[
      board(sky)+sun(67,45)+rect(0,134,360,29,leaf,0)+path('M134 141V108Q215 -33 313 108V141Z',k?mint:wash,slate,2)+
      repeat(5,i=>mark('l',159+32*i,129,.74))+tag(64,96,n+' ℃',98)+tag(221,93,(n+(k?-4:8))+' ℃',116)+track(0,n+5,44),
      '仅调整设施内气温 '+(k?'−4':'＋8')+'℃。室外气温仍为 '+n+'℃。']],
    cropCalendar:()=>['同时设置月均温和月降水门槛，比较满足条件的总月数与最长连续月数。',[R('至少',15,26,20,'℃'),R('不少于',50,110,80,'mm',5)],([n,k])=>{
      let best=0,run=0;
      const out=[[17,90],[21,85],[25,60],[24,100]].map(([t,p],i)=>{
        const ok=t>=n&&p>=k;run=ok?run+1:0;best=Math.max(best,run);
        return tag(46+89*i,31,(5+i)+' 月',81,ok?mint:paper)+tag(46+89*i,78,t+'℃',81,t>=n?mint:peach)+tag(46+89*i,121,p+' mm',81,p>=k?mint:peach);
      });
      return [board()+out.join('')+tag(180,169,'最长连续 '+best+' 个月',244),'绿色表示满足阈值。两项都满足的最长连续时段为 '+best+' 个月。'];
    }],
    labor:()=>['同一农场生产 6000 千克。分别改变劳动投入和耕作面积，比较两种效率。',[R('劳动时间',10,120,60,'小时',5),R('耕作面积',5,30,15,'亩')],([n,k])=>[
      split('单位劳动产出','单位面积产出')+person(91,132,teal,1.8)+patch(0,269,95,2)+tag(91,164,fmt(6000/n)+' kg/h',147)+tag(269,164,fmt(6000/k)+' kg/亩',151),
      '每小时 '+fmt(6000/n)+' kg，每亩 '+fmt(6000/k)+' kg，两者使用不同分母。']],
    region:q=>{
      const rows=[['北方','旱地较多','东部秦淮线以北'],['南方','水田较多','东部秦淮线以南'],['西北','干旱特征','内陆'],['青藏','高寒特征','第一阶梯为主']];
      return ['四大区域按方位示意，不画行政边界。切换区域与分层依据，核验是否混用了自然区域和地势阶梯。',[C('区域',rows.map(a=>a[0]),[3,3,1][q]),C('证据',['环境','位置'])],([n,k])=>[
        head('四大地理区域 · 概念位置')+[[262,74],[262,151],[96,74],[96,151]].map(([x,y],i)=>tap(0,i,rect(x-79,y-32,158,65,i===n?sand:mint,8)+
          words(x,y-7,rows[i][0],134)+words(x,y+18,rows[i][k+1],150))).join(''),
        rows[n][0]+'地区 · '+rows[n][k+1]+'。']];
    },
    boundary:q=>['单独显示两层，再叠加。范围为虚构教学图斑，不能据此界定真实边界。',[C('图层',['基础范围','另一区划','叠加']),R('观察点',1,9,5,'号')],([n,k])=>{
      const x=k*30+30;
      return [head(['山脉和分区对照','径流底色与缺水斜纹','源区与三处园区'][q])+
        (n===1?'':q===0?repeat(5,i=>peak(179,71+20*i,.43)):q===1?repeat(3,i=>rect(26+i*103,60,103,75,[sand,lime,mint][i],0)):oval(180,94,152,53,mint,forest,2))+
        (n===0?'':q===0?line(180,47,180,150,rose,3,'6 4')+path('M180 48L180 112L246 143','none',blue,2):q===1?repeat(9,i=>line(95+17*i,130,135+17*i,62,rose,2)):repeat(3,i=>oval(87+i*95,94,33,28,'none',blue,3)))+
        pin(x,94)+track(1,k-1,8),'观察点 '+k+'，'+(n===2?['蓝线与虚线局部相合。','斜纹可跨越不同底色。','园区边界与整个源区边界不同。'][q]:'只显示一类范围。')];
    }],
    wetland:()=>['按年期切换相同面积样方，区分开垦、退耕和恢复监测。格数不代表实际统计。',[C('阶段',['早期','开垦后','退耕后']),C('记录',['用地','生境复查'])],([n,k])=>{
      const cnt=[0,10,5][n];
      return [head(k?'复查浅水与生境线索':'数据层 · 耕地与湿地')+repeat(14,i=>patch(i<cnt?0:7,32+i%7*49,73+Math.floor(i/7)*48))+
        tag(180,173,'湿地记录 '+(14-cnt)+' 格',204),k?'地类恢复还需复测水文和生物。':'耕地 '+cnt+' 格，湿地 '+(14-cnt)+' 格。'];
    }],
    habitat:q=>['比较两个方案，核对设施线是否穿过目标样区。叠加实地记录，区分位置关系和实际使用。',[C('方案',['穿越','绕开']),C('资料',['范围图','补观察'])],([n,k])=>{
      const r=[['航道','养殖水域','航行记录'],['通道','活动区','通行记录'],['湖滨游线','鸟类觅食区','摄食记录']][q];
      return [head(r[0]+'与'+r[1],q===1?mint:sea)+oval(181,102,79,44,lime,forest,2)+path(n?'M41 98L87 47H277L316 99':'M41 99H316','none',rose,4)+
        (k?repeat(3,j=>pin(132+47*j,117,forest)):'')+tag(180,177,k?r[2]:'只看范围',167),
        (n?'线路避开了标注区域。':'线路与标注区域相交。')+(k?'绿色点表示观测位置。':'实际影响需补证。')];
    }],
    biodiversity:q=>['统计两次同面积、同方法调查，比较个体数与种类数。各色代表一种。',[R('种类',1,5,q?4:3,'种'),R('个体',5,20,15,'个')],([n,k])=>[
      head('监测样方 · 示意',wash)+repeat(k,i=>place(39+i%5*70,56+Math.floor(i/5)*29,oval(0,0,14,8,[blue,teal,clay,plum,rose][i%n])+path('M-9 0L-23 -7V7Z',slate)+dot(7,-2,2,paper)))+
      track(0,n-1,4),'共 '+k+' 个，涉及 '+n+' 种。数量较多并不必然表示种类更多。']],
    populationMap:q=>{
      const name=['东南与西北','分界两侧','台湾岛东西侧','局部集中与分散','总体人口样区'][q];
      return ['核对等面积样格中的分布。每点只代表一个统计单位，样区为示意，不能据此判断个人。',[C('图示',['点位','相对疏密']),R('次要区样点',1,8,3,'个')],([n,k])=>{
        const high=q===2||q===3;
        return [head(name)+repeat(2,i=>place(91+178*i,94,rect(-74,-49,148,98,i!==+high&&n?teal:mint,3)+
          (n?'':repeat(i!==+high?12:k,j=>dot(-50+33*(j%4),-27+27*Math.floor(j/4),6,ocean)))+
          words(0,65,(q<2?['西北','东南']:q===2?['西部','东部']:['甲','乙'])[i]+' · '+(i!==+high?12:k),147)))+
          track(1,k-1,7,30,182),'同面积示例中两侧分别有 '+(high?12:k)+' 与 '+(high?k:12)+' 个统计单位。'];
      }];
    },
    leafTip:()=>['比较相同倾角的叶片轮廓，沿导水线找雨滴汇集位置。模型不估算真实排水速度。',[R('尖端伸出',0,50,30,'格'),C('观察',['叶形','导水示意'])],([n,k])=>[
      board(wash)+path('M48 28Q199 -3 225 102L'+(226+n)+' '+(107+n*.65)+'Q201 106 151 129Q65 134 48 28Z',leaf,forest,2)+
      line(49,29,226+n,107+n*.65,forest,2)+(k?arrow(139,76,225+n,107+n*.65,blue,3)+dot(225+n,118+n*.65,5,blue):'')+track(0,n,50),
      k?'雨水可沿倾斜叶面向叶尖汇集。':'叶尖伸出 '+n+' 示意格。']],
    floors:()=>['保持每层面积一致。改变层数，再调整建筑基底，比较占地和楼面面积。',[R('楼层',1,6,3,'层'),R('单层',500,3000,2000,'m²',100)],([n,k])=>[
      board(sky)+rect(0,158,360,42,leaf,0)+repeat(n,i=>rect(27,136-i*23,k*.054,22,i%2?teal:ocean,1))+tag(271,80,n*k+' m²',156)+tag(180,178,'占地 '+k+' m²',213),
      n+' 层共 '+n*k+' m²，基底占地 '+k+' m²。']]
  });
  const epoch=(topic,labels,unit,a,b)=>{
    const names=labels.split(' ');
    return ['对齐'+topic+'的两个地点和两个时点。切换口径后按相同范围重读。数值均为教学示例。',
      [C('指标',names),C('时点',['前期','后期']),C('聚焦',['甲地','乙地'])],([n,k,h])=>{
        const d=[a,b][n],max=Math.max(...d),val=i=>d[2*k+i],u=unit.split(' ')[n];
        return [head(topic+' · '+names[n],wash)+repeat(2,i=>{const y=140-val(i)*95/max;
          return tap(2,i,rect(48+i*171,y,90,140-y,i===h?teal:sea,3)+tag(93+i*171,159,label(i)+'地 '+val(i)+u,153,i===h?sand:paper));
        })+words(180,192,k?'后期模拟':'前期模拟',210),
        label(h)+'地'+(k?'后期':'前期')+names[n]+' '+val(h)+u+'，前后差 '+fmt(d[h+2]-d[h])+' '+u+'。',
        '只在相同指标、口径和单位下比较。其他列的变化不能从本栏直接推出。'];
      }];
  };
  const trend=q=>{
    const rain=q===1,data=rain?[60,75,68,61,110,63,70,65,62,69]:[1,2,5,3,4,7,6,8,5,9];
    return ['十期简化记录。调整选取窗口，再单独改变一个异常点，看短期和长期结论的区别。气温指数为相同基准下的模拟值。',
      [R('观察期数',2,10,q===2?7:3,'期'),R('第九期',0,rain?120:12,data[8],rain?'份':'格')],([n,k])=>{
        const d=data.slice();d[8]=k;
        const y=i=>147-d[i]*(rain?.84:8.5),x=i=>40+31*i,selected=d.slice(10-n);
        return [head(rain?'雨量记录 · 相对单位':'气温指数 · 同一基准')+rect(x(10-n)-10,39,31*n-8,116,mint,3)+
          repeat(9,j=>line(x(j),y(j),x(j+1),y(j+1),blue,2.5))+repeat(10,j=>dot(x(j),y(j),5,j===8?rose:ocean,paper,1)+words(x(j),170,j+1,23,ink,12))+
          words(180,193,'所选均值 '+fmt(sum(selected)/n)+' · 全部 '+fmt(sum(d)/10),318),
          '近 '+n+' 期均值 '+fmt(sum(selected)/n)+'，全部时段均值 '+fmt(sum(d)/10)+'。','同一地点的短窗口不一定能代表长期状况。讨论全球气候还需多区域和更长记录。'];
      }];
  };
  const carbon=q=>['读取连续年份的排放记录。将当期人为移除量和总排放比较，再区别净零与样本内的排放高点。',[R('年份序号',1,6,q?6:2,'年'),R('移除',0,95,50,'份',5)],([n,k])=>{
    const a=[70,90,85,70,60,50],v=a[n-1];
    return [head('模拟排放 · 横线为所选移除量')+repeat(6,i=>tap(0,i+1,rect(34+i*51,150-1.1*a[i],32,1.1*a[i],i+1===n?orange:slate,3)+
      words(50+i*51,170,i+1,34)))+line(21,150-1.1*k,336,150-1.1*k,forest,3)+words(180,192,'净排放 '+(v-k)+' 份',239),
      '当期排放 '+v+'，移除 '+k+'。'+(v===k?'本期恰好净零。':v>k?'仍有净排放。':'模拟期移除较多。'),'第 2 期是样本内最高点。是否长期达峰还要观察后续排放。'];
  }];
  const rainImpact=q=>['调整连续三个月降水相对常年同期的差异。再叠加观察记录，区分异常与实际影响。',[R('同期百分比',20,180,q?160:45,'%',5),C('记录',['仅雨量','有减产记录'])],([n,k])=>[
    head('相对于常年同期 · 三个月')+repeat(3,i=>rect(41+110*i,153-.59*n,44,.59*n,n>=100?teal:clay,2)+words(63+110*i,171,(i+5)+'月',71))+
    line(19,94,335,94,rose,2,'4 2')+words(180,193,k?'有同期作物减产记录':'未见同期损害资料',250),
    '降水'+(n===100?'与常年相同。':n<100?'少于常年。':'多于常年。')+(k?'有作物损害记录。':'未提供实际受损记录。'),'还须核查同期水分过程和损害之间的联系。']];
  const pointField=(title,q)=>['比较两个等面积样区。改变矿点数，再检查每点产量，避免把位置图直接当统计图。',[R('北区矿点',1,12,9,'处'),C('产量',['未提供','附年表'],q)],([n,k])=>[
    head(title)+repeat(2,i=>place(0,66+i*57,tag(50,0,i?'南区':'北区',79)+
      repeat(i?2:n,j=>dot(105+19*j,0,6,slate))))+tag(180,174,k?'每点 · 北区 1 份 南区 6 份':'无产量资料',308),
    '北区 '+n+' 处，南区 2 处。'+(k?'模拟年产量北 '+n+' 份，南 12 份。':'矿点只表示位置。'),'产量与矿点数不一定同向变化。']];
  const sampling=(topic,a,b)=>['按'+topic+'比较两个分区。切换取样方案，检查是否在两类环境都留下记录。',[C('样本',['只在甲区','两区均取','只在乙区']),R('每区样点',1,5,3,'点')],([n,k])=>[
    split('甲 · '+a,'乙 · '+b)+repeat(2,i=>place(91+178*i,106,frame(-66,-48,132,96,4,3)+
      repeat(6,j=>topic==='森林储碳'?tree(-50+50*(j%3),-9+46*Math.floor(j/3),i?.45:1):house(-46+44*(j%3),-8+48*Math.floor(j/3),i?.56:.86))+
      (n===1||n===i*2?repeat(k,j=>pin(-47+23*j,8+27*(j%2))):'')))+track(1,k-1,4),
    '记录 '+(n===1?2*k:k)+' 个点，'+(n===1?'覆盖两类样区。':'仍漏掉另一类样区。'),'覆盖类型后还需按实际面积或人群结构检验样本代表性。']];
  register([
    ["gded7-upper-home","从日地距离和大气解释地球环境","课文联系地球位置和自身条件说明生命家园的特点。",'world'],
    ["natural-hazards-exposure","分开灾害强度与人群暴露","自然过程的强度会影响损失。建筑与人口在不在受影响区域、预警和准备条件如何，也会改变后果。",'flood'],
    ["japan-island-arc-land-use-and-hazard-overlap","对读日本岛弧、山地和聚落分布","日本为西北太平洋的列岛国家，多山，许多平原和城市分布在沿海或较宽的低地。列岛附近有活动的板块边界，地震和火山较多。比较聚居风险须叠读自然危险、地势、人口和建筑。",'islands',0],
    ["australia-island-biodiversity-and-biosecurity-evidence","用隔离、栖息条件和引入记录解释澳大利亚生物特色","海洋隔离使澳大利亚不少生物谱系长期在相对独立的区域演变。栖息环境也影响特有动物今日的分布。分析外来物种影响应对照引入时间、扩散地图及本地生物变化，避免把所有变化都归给一种原因。",'islands',1],
    ["russia-high-latitude-ground-and-seasonal-access","用冻融和季节资料解释俄罗斯北部生产条件","俄罗斯北部一些地区有冻土，地表层可随季节冻融。道路和建筑条件受冻土变化、排水与工程做法影响。分析通行宜读当地地况、开放时段与承载信息，区分河流封冻和陆地冻土。",'core',0],
    ["choose-ice-thickness-maps-or-layered-records-for-different-polar-questions","按极地问题选冰层测厚资料或分层历史记录","第114页图11.5分别用冰层厚度的反射测量和冰芯记录解释两类极地科考问题。",'core',1],
    ["yangtze-river-navigation-reaches-and-floodplain-tradeoffs","分河段说明长江的航运和洪水风险","长江由西向东入海。上游有较多落差大的山谷河段，中下游部分地区地势较缓、港口较多。航运便利取决于可通航水深、设施和上下游接续。洪水风险还受来水、湖泊、平原暴露与调蓄条件影响。",'regional','长江示例','上游峡谷 中游平原','地形 航运核对 洪水核对','起伏大 水深与坡降 上游来水','地势较缓 港口与航道 平原暴露'],
    ["china-hazard-warning-route-and-school-safe-response","用官方预警和路线图选择校园演练中的安全行动","暴雨和地质灾害预警的适用区域及时段可能不同。学校演练可比对官方预警、现场信息与指定避险路线，明确哪些地段应绕开。遇到洪涝时应遵从教师和应急人员安排，避免擅自涉水。",'drill'],
    ["weather-hazard-anomaly","以常年同期降水和影响记录辨别旱涝灾害线索","降水持续偏少和短时间强降水会产生不同影响。比较时把降水量与当地常年同期水平对齐，再查对生产生活的实际影响。",'rainImpact',0],
    ["hazard-criteria","结合自然现象和受损记录辨认自然灾害","判断一段材料是否描述自然灾害，需要同时留意异常自然现象及其对人们生活或生产造成的损害。",'rainImpact',1],
    ["slope-events","根据物质和运动方式辨认滑坡与泥石流","山区地质灾害的文字记录中，坡体整体下滑与含大量泥沙石块的水流是两种不同的现象。",'slopeFailure'],
    ["xiang8-upper-cold-wave-map","配对寒潮路径箭头和发生频次分区","寒潮相关地图分别用箭头和分区表现来路与平均发生次数。",'coldMap'],
    ["seasonal-shadow-and-daylight-comparable-observation","用正午影区和昼长安排不同时段的校园活动","同一地点、相同高度的竖杆，太阳位置越高，影子通常越短。可选当地太阳正午记录季节性影长，另以日出日落时刻计算昼长。观测时需统一地点、杆高和时间口径。",'shade'],
    ["gded8-upper-plum","从江南诗句识别梅雨线索及其限度","梅雨介绍结合江南古镇和诗中黄梅时节的降水景象。",'rainSequence'],
    ["compare-mapped-solar-resource-rank-with-an-independent-output-record","把陕西太阳能资源图的等级与实际发电量分别核对","图8-3-13给出太阳能资源丰富程度等级，与煤田、石油和天然气符号并列。",'epoch','光伏','资源示意级 发电量','级 万度',[5,4,5,4],[30,40,50,42]],
    ["renewable-site-constraints","用自然条件解释清洁能源基地的选址","读能源基地分布图时，先辨认风电、光伏或水电的符号，再检查相应的风能、太阳辐射或河流条件。发电地点和用电地点也可能不同。",'selection','风电初筛','场地开阔 风力条件','10 11 01','接入电网和环境影响另查。'],
    ["resource-origin","从天然来源和再生时间判断资源类别","自然界中能为人类所用的物质和能量具有资源价值。不同资源的自然补充速度有差别。",'route','水河流 地水能 城电力','自然来源 可再生能量 转换产物','自然能量到电网'],
    ["rainfall-station-peak","区分火烧寮测站丰雨年和多年降水水平","台湾岛东北部迎风山坡有利于降水，判断当地丰雨程度时还应区分单年观测与多年平均。",'trend',1],
    ["junior-climate-trend-baseline-and-spatial-coverage","用同一基准和长期数据读懂气候变化","气候变化要在可比范围和多年资料上判断。IPCC 第六次评估综合报告估计，2011 至 2020 年全球地表平均温度比 1850 至 1900 年约高 1.09 摄氏度。这个数是全球两个时段的平均温差。单站天气和各地变化的幅度还需分别查看。",'trend',0],
    ["gded7-upper-warming","用长期记录讨论全球气候变化","材料讨论全球气候变化及其对沿海环境的影响。",'trend',2],
    ["junior-carbon-peak-balance-and-adaptation","用简单碳账理解碳达峰、净零和气候适应","碳达峰关注二氧化碳排放达到高点后进入下降的过程。净零二氧化碳关注一定时间和范围内人为排放与人为移除的平衡。减排针对温室气体的来源，适应降低热浪、强降雨等影响。同一行动可能同时作用于两方面，可以用证据分开评价。",'carbon',0],
    ["peak-versus-neutral","把碳达峰和碳中和目标分开标上时间轴","碳达峰关注排放总量达到峰值后下降，碳中和关注排放与吸收的平衡，目标年份和实际进展要分别记录。",'carbon',1],
    ["gded8-upper-carbon","沿海洋碳循环箭头区分吸收与净变化","海洋碳汇示意图用箭头说明不同方向的碳交换。",'oceanFlux'],
    ["rainforest-carbon-plot-sampling-and-area-weighting","用样地与森林类型估计区域储碳","从少量地面样地估计区域碳库时，可以按林龄、干扰和其他可辨认的植被类型分组。先用一致方法估计每类单位面积的碳，再乘该类面积并求和。样地能否代表该类区域和分类图的准确性会影响结果。",'sampling','森林储碳','成熟林','恢复林'],
    ["gded7-upper-sample","按调查对象选择能回答问题的样本","社会调查部分强调先确定调查目的和实施方案。",'sampling','社区出行','老街区','新街区'],
    ["polar-research-observation-design-and-environmental-footprint","设计可比较的极地观测与环境保护方案","极地能够提供长期冰雪、海洋和气候等资料。多站合作可扩大时空覆盖，但须统一测量对象、时间和单位。研究计划还要核对当地保护规则，限定踏查范围并安排废弃物管理。",'polarMatch'],
    ["keep-a-river-quality-result-tied-to-the-reported-reach-and-indicator","将河流水质结果对应到报告中的河段和指标","第10页分别写南京入江支流水质达标、黄河兰州段干支流断面优良率，并配两幅地点照片。两则个案的指标表述不同。",'regional','水质记录','南京示例 兰州示例','监测范围 指标','入江支流 达标情况','黄河干支流 断面优良率'],
    ["aggregate-hydrologic-region-volumes-before-plotting-north-and-south","用一级水资源区总量表汇总南北水量","第11页复习题给出2022年十个一级水资源区总量表，分为北方六区和南方四区，要求画出南北水量差异。",'riverGroups'],
    ["gded8-upper-dujiangyan","分读都江堰的历史价值和当代功能","都江堰案例兼有古代水利工程的历史说明和今天的使用记录。",'regional','都江堰','历史价值 当代功能','资料 指标','古代记录 历史影响','近年记录 灌溉服务'],
    ["china-mineral-reserves-production-and-transport-chain","用矿产图和生产表区分储量、产量与消费地点","矿产分布与地质条件相关。晋、陕、蒙、新是我国重要的煤炭资源分布地区，冀、辽等地有重要铁矿区。各类矿产在不同地区有各自的富集条件。储量是按规定口径估算的可利用存量，产量是一定时期实际采出量。工厂可从外地或国外取得原料，矿产、交通和用地影响开发与利用。",'epoch','矿区比较','储量 年产量','万吨 万吨',[200,125,180,105],[10,20,12,18]],
    ["read-gas-reserves-and-annual-output-as-separate-regional-indicators","分清探明储量与年产量，比较盆地资源资料","第74页分别提到四川盆地天然气的探明储量与产量，图8-2-10只注明资源位置及工业城市。",'epoch','盆地气源','探明储量 年产量','亿m³ 亿m³',[120,85,130,90],[6,9,7,10]],
    ["energy-mineral-map","从能源矿产图归纳集中分布的范围","读矿产分布图时先认图例，再看同类符号密集的地方，描述时注意符号只代表图中登记的矿区。",'pointField','煤矿示意图',0],
    ["gded8-upper-coal","分别查煤炭的资源分布和产量资料","煤炭分布图与文字资料从不同方面介绍煤炭资源。",'pointField','分布和产量',1],
    ["environmental-letter-evidence","为环境倡议信选择有范围的证据与可共同完成的行动","写给不同地区同学的环保倡议要说明问题、已有应对和成效。用地方例子时，保留调查范围并提出双方可共同完成的事。",'epoch','治理对照','沿岸垃圾量 清理人次','kg 人次',[65,45,47,39],[20,12,24,13]],
    ["xiang8-upper-natural-endowments","分清自然资源与加工产品","第三章开篇联系森林、草原、矿产和水能，引出合理利用问题。",'route','地森林 地木材 城纸张','自然资源 取材 加工品','用纸来源'],
    ["xiang8-upper-oil-end-uses","从日用品反查石油的原料用途","矿产资源开篇以石油的多种用途及其环境影响引出问题。",'route','地石油 城塑料原料 城塑料制品','矿产 转化 利用','石油作为工业原料'],
    ["xiang8-upper-salt-weather","比较海盐生产的天气条件","海盐活动把盐场位置和自然蒸发联系起来，要求讨论季节差异。",'salt'],
    ["gded8-upper-forests","用连片图斑判断森林资源集中区","森林资源分布图显示林区的区域差异和集中范围。",'forestPatches'],
    ["gded8-upper-ores","按主要用途辨认能源矿产与金属矿产","矿产资源分类图将能源矿产与金属矿产等分别列举。",'regional','矿产','煤炭 铁矿石','分类 用途示例','能源矿产 燃料','金属矿产 炼铁'],
    ["gded8-upper-shelf","联系近海浅水区光照理解渔业资源","大陆架水域的光照和水体条件与近海渔业分布有关。",'oceanLight'],
    ["gded8-upper-food","从水产品供给理解蓝色粮仓的含义","海洋牧场主题从海洋食物来源引入多元食物供给问题。",'route','水近海 地鱼贝 城食品','水域 采收 水产食品','海洋食物供给'],
    ["gded7-upper-marine","按利用对象区分海洋资源和空间","海上牧场和人工海岛等图例展示了不同的海洋利用方式。",'regional','海洋利用','鱼贝养殖 通航运输','利用对象 资源类型','鱼贝 生物资源','航道 空间资源'],
    ["distinguish-cumulative-restoration-work-from-net-change-in-degraded-area","区分累计治理面积与退化土地的净变化","第17页并列全国一定期间累计完成防沙治沙任务的面积与荒漠化程度改善的叙述。毛乌素案例和照片说明另一个具体空间尺度。",'repair'],
    ["report-industrial-treatment-capacity-separately-from-actual-emission-load","分开报工业处理能力和实际污染排放量","第27页的治理段并列工业废物处理能力增强和重点行业实际排放量下降；图片图注另报一地某年空气质量优良天数比例。",'epoch','工业环境','处理能力 实际排放','吨/日 吨/日',[88,65,90,83],[12,8,15,5]],
    ["industrial-waste","根据污染物的去向识别工业环境问题","工业排放可影响水体、空气或土地。记录环境问题时要指出所见的排放物和受影响的环境。",'route','城厂区 点排放口 水受纳河道','污染源 排水路径 水环境','工业废水调查'],
    ["restored-mine","将矿区生态修复与材料循环利用分开评价","减少矿产耗用和恢复矿区环境都重要。评价前者可看再生材料使用量，后者可看复绿面积。",'delta','裸地与已恢复面积',60,24,'公顷'],
    ["china-census-population-structure-and-resident-mobility","从普查表分辨常住地、户籍地和年龄结构","普查包含不同口径的人口指标。常住地信息反映实际居住者，户籍地采用登记口径，两者可能不一致。年龄结构与总人口变化是不同指标。读变化时应核对普查时点、调查范围和分母，再分析入学、照护等需求。",'epoch','人口口径','常住人口 户籍人口','人 人',[500,720,530,760],[480,820,490,830]],
    ["gded8-upper-census","确定人口普查数据的时点和统计范围","人口普查资料将人口总数与统计时点及覆盖范围配在一起。",'epoch','普查时点','常住总数 城镇居住','人 人',[680,735,690,750],[320,390,355,407]],
    ["read-income-group-average-growth-against-a-world-chart-reference-line","按图例读各收入组均值与世界平均线之间的关系","印刷第64页图4-2在同一百分比轴上给出不同收入组的自然增长率及世界平均参照，并列实际某地的单年出生死亡例题。",'worldMean'],
    ["recompute-urban-share-at-a-fixed-boundary-before-claiming-migration","固定城区统计边界后再解读城镇占比变动","图8-2-17和18对照重庆两期行政区划，图8-2-19分别记录城镇人口量和所占比重。",'zonesCount'],
    ["read-a-years-growth-rate-as-change-over-a-base-not-as-a-ranking-of-economic-levels","给增长率保留基期并分清它与经济总量大小","第120页阅读与表格并列不同年份的GDP总量引述和各国GDP年增长率，表头用百分数标增长率。",'baseYear'],
    ["within-and-between-regions","将地区之间的差异和地区内国家差异分开","活动提出从不同地区和不同国家两方面认识北美洲发展差异。",'epoch','同一区域两国','人均值 样本人数','元 人',[3450,4570,3790,4710],[90,110,100,120]],
    ["gded7-upper-indices","用多项可比指标描述国家发展差异","课文从经济、教育等多个方面介绍国家发展水平。",'epoch','同年两国','人均产出 人均用电','元 度',[6400,7200,6700,7600],[780,850,810,845]],
    ["read-marine-litter-count-mass-and-plastic-share-on-matching-scales","按口径分别读海洋垃圾件数、质量和塑料占比","第33页图G分列不同海洋位置的单位面积垃圾数量与质量，图H另列同三类位置的塑料份额。三项不能交叉排序。",'debrisCount'],
    ["pie-chart-geographic-bases","对读三幅资源份额图时逐图确认世界总量","图9.5分别呈现西亚石油储量、产量和出口量的世界比重。",'denominator',0],
    ["asia-share-denominators","核对亚洲面积占比与人口占比的分母","亚洲陆地面积占比以世界陆地面积为整体，亚洲人口占比以同年世界人口为整体。可比较两个比重，不能把不同指标的百分数相加成一个整体。",'denominator',1],
    ["ethnic-count-share","区分民族个数和各民族人口所占比例","民族分类数与人口比例回答不同的问题。按民族数计数时每个类别计一次，算人口比重时分母要用相应范围的总人数。",'denominator',2]
  ],{
    epoch,carbon,pointField,sampling,trend,rainImpact,selection,regional,route,delta,
    world:()=>['比较到恒星的距离和大气资料是否齐备。这里只显示相对受光，不据此判定宜居。',[C('距离',['较近','参照','较远'],1),C('资料',['仅大小','另有大气记录'])],([n,k])=>[
      skyboard()+sun(58,89,1.7)+blueOrb(153+79*n,89,.73)+(k?dot(153+79*n,89,37,'none',sea,5):'')+
      repeat(3,j=>arrow(100,70+j*18,122+n*79,70+j*18,gold,3-n*.7))+tag(180,168,k?'有大气观测':'未提供大气资料',269),
      '同一恒星下距离越远，单位面积接收的辐射越弱。'+(k?'还应查温度、气压和水的证据。':'大小相似不足以确定环境相似。')]],
    flood:()=>['模拟同一处洪水覆盖区。分别改变水深与区内居民点数，区分自然强度与暴露。',[R('水深',1,5,2,'格'),R('区内居民点',0,9,3,'个')],([n,k])=>[
      board(mint)+rect(0,157-n*24,360,n*24,sea,0)+repeat(k,i=>house(27+38*i,146,.95))+tag(180,20,'淹水带 · '+k+' 个点',244)+track(1,k,9),
      '水深 '+n+' 格，暴露居民点 '+k+' 个。水深与暴露数可以分别变化。','实际损失还需要建筑条件、人口分布与灾情记录。']],
    islands:q=>['在简化岛屿图上叠加环境和活动证据。示意块用于解释隔离和沿海位置，不是地形实测图。',[C('范围',q?['彼此隔离','示例引入联系']:['沿海低地','内陆山地']),C('记录',q?['栖息地点','引入路径']:['地形','聚落'])],([n,k])=>[
      board(sea)+(q?oval(82,92,65,51,lime)+oval(266,99,65,60,leaf)+
        (k&&n?arrow(127,85,224,97,rose,4):!k?repeat(5,j=>pin(48+15*j,79+j%2*20,forest)):''):
        repeat(4,j=>place(64+j*74,132-j*26,oval(0,0,37,29,lime)+peak(0,9,.51)+(k?house(-21,12,.48):'')+pin(n?0:24,n?-10:13))))+
      tag(180,179,q?n?'模拟跨海联系':'自然隔离示意':n?'山地位置':'沿海低地',247),
      q?(k?'传播要看引入时间与扩散路径。':'栖息地与隔离是不同证据。')+(n?'标记跨海联系。':'海洋相隔。'):(n?'山地起伏较大。':'部分平地在海边。')+(k?'可对照居民点。':'尚未显示聚落。')]],
    core:q=>['观察模拟'+(q?'冰层厚度和内部纹层。':'冻土剖面的季节变化。')+'切换样点，比较表层和深部。',[C('样点',['甲','乙']),C('资料',q?['总厚度','内部层序']:['冬季','夏季'])],([n,k])=>{
      const h=q?70+n*28:k?64-n*13:97;
      return [head(q?'冰层剖面':'夏融深度和深层冻结')+rect(44,47,205,105,sand,0)+rect(44,152-h,205,h,sea,1)+
        (q&&k?repeat(6,j=>line(44,151-h+j*h/6,249,151-h+j*h/6,paper,2)):'')+line(270,152-h,270,152,rose,3)+
        words(312,123,h+' 格',76)+tag(180,178,q?'示意厚度':'蓝色为冻结层',227),
        label(n)+'点，蓝色层厚 '+h+' 个示意格。'+(q?k?'层序可辅助研究过去环境。':'不同点位可比厚度。':k?'表层融化，深部仍冻结。':'冬季冻结范围扩大。')];
    }],
    drill:()=>['只读校园演练示意。对照校方通告与现场积水图层，识别需要报告的路段。',[C('通知',['原路线','校方调整后']),C('现场',['通报前','下穿处积水'])],([n,k])=>[
      board(mint)+line(36,111,319,111,slate,5)+(k?oval(170,111,58,25,sea,blue,2):'')+
      path(n?'M36 111V52H319V111':'M36 111H319','none',n?forest:rose,3)+pin(36,111)+pin(319,111)+tag(180,167,k?'现场有积水报告':'尚无现场更新',257),
      (n?'已标校方调整路线。':'当前为原路线。')+(k?'下穿处已有积水报告。':'缺少最新实况。'),'这里只识别资料冲突，不判断真实现场安全。']],
    slopeFailure:()=>['分别观察坡上成块岩土与沟内含水碎屑。拖动示意时刻，比较形态和路径。',[C('材料',['整体岩土','水与碎屑']),R('阶段',0,6,2,'格')],([n,k])=>[
      board(sky)+path('M0 42L52 54L270 148H360V162H0Z',sand)+
      place(51+31*k,43+13.3*k,n?path('M-26 1L-4 -9L41 17L30 22Z',slate)+repeat(8,j=>dot(-20+8*j,-4+3*j,3,earth)):rect(-28,-10,56,21,clay,3),1,n?0:23)+
      tag(255,35,n?'沟中混合流':'整体下移',154)+track(1,k,6),'第 '+k+' 阶段。'+(n?'水和碎屑混合移动。':'岩土保持成块，沿坡下移。')]],
    coldMap:()=>['选一个格网，分别读冷空气路径和统计频次。移动箭头不改变历史频次。',[C('资料',['路径','频次','叠加']),R('样点',0,3,1,'格')],([n,k])=>[
      head('寒潮影响 · 模拟图')+repeat(4,i=>rect(26+i*77,55,75,88,n?[blue,teal,sea,mint][i]:fog,1)+
        (n?tag(63+i*77,118,(5-i)+' 次',66):''))+(n===1?'':arrow(42,63,314,88,rose,4))+pin(63+k*77,92)+track(1,k,3),
      n?'该格示例年均 '+(5-k)+' 次。':'箭头只表示移动方向，不能给出频次。']],
    shade:()=>['观察同一天的日照时间和院落投影。切换影区图层，检验仅靠昼长能否确定午间阴影位置。',[C('资料',['日出日落','院落影区']),R('太阳高度角',30,80,60,'°')],([n,k])=>{
      const len=50/Math.tan(k*PI/180);
      return [head('相同杆高 · 投影示意',sky)+(n?rect(0,138,360,21,lime,0)+line(219,88,219,138,ink,5)+line(219,138,219-len,138,slate,8)+
        line(219-len,138,219,88,ochre,2)+sun(310,65):tag(180,96,'06 时至 18 时 · 12 小时',289))+track(1,k-30,50),
        n?'同一杆高下，太阳越高，正午投影越短。':'只读到昼长。太阳高度假设 '+k+'°，缺影区图。'];
    }],
    rainSequence:()=>['构造连续阴雨的短期示意，和完整测站记录对照。文字景象没有给出毫米数。',[R('连续阴雨',1,7,4,'天'),C('证据',['文字描述','模拟实测'])],([n,k])=>[
      board(sky)+repeat(7,i=>place(29+50*i,81,i<n?rain(0,0,3,.63):cloud(0,0,.45,slate)))+
      (k?repeat(7,i=>words(30+50*i,139,i<n?3+2*i+' mm':'未测',46,ink,12)):'')+tag(180,28,'连续 '+n+' 天',198)+track(0,n-1,6),
      k?'示例实测可读雨量，但仅限这些天。':'文字可提示阴雨，不能确定雨量和全年气候。']],
    oceanFlux:()=>['固定统计窗口，分别改变大气进入海洋和海洋返回大气的碳量。',[R('吸收',0,80,52,'份'),R('释放',0,80,37,'份')],([n,k])=>[
      board(sky)+rect(0,98,360,102,sea,0)+cloud(180,51)+arrow(82,41,82,159,forest,1+n/10)+arrow(278,159,278,41,rose,1+k/10)+
      tag(181,97,'净吸收 '+(n-k),147)+tag(180,172,'海洋',122),
      n+' − '+k+' = '+(n-k)+' 份。'+(n===k?'净交换为零。':n>k?'海洋净吸收。':'海洋净释放。')]],
    polarMatch:()=>['对照两站资料。改变乙站时间与计量方式，看温度值能否直接比较。',[C('乙站',['同一时刻','晚一个月']),C('单位',['摄氏度','开尔文'])],([n,k])=>[
      split('甲站','乙站')+repeat(2,i=>peak(91+i*178,124,1.02)+tag(91+i*178,153,i&&k?'269.15 K':i?'−4 ℃':'−6 ℃',147)+words(91+i*178,57,i&&n?'二月':'一月',131)),
      (n?'观测期不同。':'观测时间一致。')+(k?'先把 269.15 K 换成 −4℃。':'单位一致。')]],
    riverGroups:()=>['十个模拟水资源区分别列值。切换组别，检验漏记某一区的影响。单位相同，数据非教材原表。',[C('组别',['北方六区','南方四区']),C('核算',['全计','漏末区'])],([n,k])=>{
      const row=n?[21,32,24,31]:[11,9,16,18,8,12],tot=sum(row)-k*row.at(-1);
      return [head('同年度 · 示意水量')+row.map((v,j)=>rect(29+j*51,144-v*3,36,v*3,k&&j===row.length-1?fog:teal,3)+words(47+j*51,163,v,44)).join('')+
        words(180,192,'累计 '+tot+' 份',238),'纳入 '+(row.length-k)+' 区，共 '+tot+' 份。','只汇总同年同单位的一级区总量。'];
    }],
    salt:()=>['同温条件下分别调整风速和降水，区分蒸发带走水分和降水补水。只示趋势。',[C('风',['较弱','较强']),C('雨水',['少','多'])],([n,k])=>[
      board(sky)+(k?rain(270,53,6):sun(266,55))+rect(15,111,330,58,sand,4)+rect(30,112,300,43,sea,1)+
      repeat(n?7:3,j=>arrow(39+j*28,124,49+j*28,71,blue,2))+tag(180,178,k?'降水补充较多':'降水补充少',260),
      (n?'空气流通有利于蒸发。':'空气流动较弱。')+(k?'降水补入水分。':'补入水分少。')]],
    forestPatches:()=>['保持森林格数相同，改变相邻程度。比较总面积与集中程度。',[C('位置',['连片','分散']),R('森林格数',2,10,8,'格')],([n,k])=>[
      head('深绿 · 森林样格')+repeat(40,i=>rect(35+29*(i%10),42+28*Math.floor(i/10),27,26,
        indices(k).map(j=>n?Math.floor(j/5)*20+2*(j%5):2+j%5+10*Math.floor(j/5)).includes(i)?forest:lime,1))+track(1,k-2,8),
      '森林占 '+k+'/40 格。'+(n?'样格相隔。':'边缘相接。')]],
    oceanLight:()=>['调节水深和透光条件，比较表层与深处能接收到的光。亮度仅示趋势。',[R('观察深度',1,9,4,'格'),C('水体',['较清','较浑'])],([n,k])=>[
      board(sky)+sun(87,26,.78)+rect(0,50,360,109,ocean,0)+repeat(10,j=>fade(Math.exp(-j*(k?.45:.15)),rect(0,50+j*10,360,11,sea,0)))+
      pin(87,50+10*n)+tag(249,20,'深度 '+n+' 格',172)+track(0,n-1,8),
      (k?'浑浊条件下光衰减较快。':'清澈水体较透光。')+'同一水体越浅越容易获得光照。']],
    repair:()=>['同一范围初始退化面积 100 公顷。分别调整治理成功与新增退化面积，观察净变化。',[R('恢复',0,80,34,'公顷'),R('新增退化',0,80,21,'公顷')],([n,k])=>[
      head('退化土地 · 同范围')+rect(19,61,163,30,slate,2)+rect(19,109,(100-n)*1.63,30,slate,2)+rect(19+(100-n)*1.63,109,k*1.63,30,orange,2)+
      tag(180,176,'期末 '+(100-n+k)+' 公顷',234),'期末 100 − '+n+' + '+k+' = '+(100-n+k)+' 公顷。治理项目累计面积与净减少量含义不同。']],
    worldMean:()=>['比较收入组均值与同年世界平均线。拖动参照值，只比较群体统计。',[R('世界平均',0,2,1,'%',.1),C('群体',['甲','乙','丙'])],([n,k])=>{
      const data=[.5,1.3,1.8];
      return [head('模拟平均自然增长率')+data.map((v,i)=>rect(51+i*102,145-49*v,55,49*v,i===k?teal:sea,1)+words(78+i*102,163,v+'%',74)).join('')+
        line(18,145-49*n,342,145-49*n,rose,2)+track(0,n,2,29,182),
        label(k)+'组与平均线相差 '+fmt(data[k]-n)+' 个百分点。组均值不能代替每个成员的具体数。'];
    }],
    zonesCount:()=>['保持居民位置不变，调整城区统计边界。每个点代表同样多的人。再对照固定边界。',[R('城区宽度',2,8,4,'列'),C('核算',['移动范围','固定四列'])],([n,k])=>[
      head('统计面积变化')+rect(30,48,n*36,103,mint,1)+repeat(24,j=>dot(48+36*(j%8),65+33*Math.floor(j/8),7,(j%8)<(k?4:n)?forest:slate))+
      (k?rect(30,48,144,103,'none',0,rose,2):'')+track(0,n-2,6),
      '按'+(k?'固定':'当前')+'边界计入 '+(k?12:n*3)+' 点，占 '+(k?50:n*12.5)+'%。人口实际位置未变。']],
    baseYear:()=>['改变基期总量，观察相同增长率下增长额能否相同。金额以同一价格口径计。',[R('基期',50,200,100,'亿元'),R('增长率',-10,20,6,'%')],([n,k])=>[
      split('上期','本期')+repeat(2,i=>{const v=n*(1+i*k/100);return rect(61+i*178,152-v*.43,60,v*.43,i?teal:blue,2)+words(91+i*178,177,fmt(v)+' 亿元',152)}),
      '增长额 '+fmt(n*k/100)+' 亿元，增长率 '+k+'%。']],
    debrisCount:()=>['比较相同面积的海洋垃圾样方。调节件数与单件质量，再单列塑料件数。样例中每两件有一件塑料。',[R('总件数',2,20,12,'件',2),R('每件质量',1,20,5,'g')],([n,k])=>[
      head('1 km² 样区',wash)+repeat(n,j=>rect(37+j%10*29,64+46*Math.floor(j/10),8+k*.7,8+k*.7,j%2?slate:teal,3))+
      tag(180,171,'共 '+n*k+' g · 塑料 '+n/2+' 件',291),'每平方千米 '+n+' 件，共 '+n*k+' g，塑料件数占 50%。']],
    denominator:q=>{
      const [names,totals,parts]=[
        [['储量','产量','出口量'],[1000,200,80],[400,40,12]],
        [['土地面积','人口'],[100,100],[30,59]],
        [['民族类别','人口'],[56,1000],[1,120]]
      ][q];
      return ['选择一个统计口径，再切换原始量和百分比。用于分母比较的数值为举例。',[C('口径',names),C('单位',['示意份','百分比'])],([n,k])=>{
        const a=totals[n],v=parts[n],p=fmt(100*v/a);
        return [head(names[n]+' · 分母核对')+rect(30,68,300,42,fog,2)+rect(30,68,300*v/a,42,teal,1)+
          tag(180,139,k?p+'%':v+' / '+a,185)+words(180,181,names[n]+'合计为整体',274),
          names[n]+'按这一列的总量 '+a+' 计，所选部分为 '+v+'，占 '+p+'%。'+(k?'显示比例。':'显示总量。'),'各列分母不同，不将比重相加。'];
      }];
    }
  });
  const roof=q=>['调整相同跨度的屋面高度。'+['检查材料能否从当地获得。','看水滴沿屋面走向。','看雨水怎样汇入天井。','比较屋面倾斜与积雪位置。'][q],[R('屋面高差',0,6,q===3?5:3,'格'),C('图层',q===0?['茅草','木料']:q===3?['轮廓','积雪示意']:['轮廓','水路'])],([n,k])=>{
    const e=95,h=n*12,inside=q===2,top=e-h;
    return [board(sky)+rect(0,149,360,13,leaf,0)+repeat(2,i=>place(180,0,'<g transform="scale('+(i?1:-1)+' 1)">'+
      rect(inside?25:0,e,inside?101:126,54,ivory,0)+rect(63,111,27,38,earth,1)+
      path(inside?'M25 95L142 '+top+'V95Z':'M0 '+top+'L142 95H0Z',q===0&&k?'#cf9566':sand)+
      line(inside?25:0,inside?95:top,142,inside?top:95,q===0?k?earth:ochre:clay,6)+
      (k&&q===3?line(0,top-6,142,88,paper,8):k&&q>0&&n?arrow(inside?138:14,(inside?top:top+.1*h)-10,inside?27:137,82,ocean,3):'')+'</g>'))+
      (inside?rect(155,144,50,10,sea,0):'')+track(0,n,6),
      '屋面高差 '+n+' 格。'+(q===0?(k?'木料':'茅草')+'的来源须查当地资源和使用记录。':!n?'暂时水平，没有沿斜面的高差。':q===3?(k?'越陡越有利于雪滑落，实际仍受摩擦等影响。':'观察屋面陡缓。'):k?inside?'两侧向内，雨水先汇到天井。':'水沿两侧向外排。':'先找高处与檐口。'),
      '截面仅示相对高度，不表示工程尺寸。'];
  }];
  const stilts=q=>['抬高主体，观察底部空间。比较'+(q?'风雪与架空层':'水面与地板')+'的位置，模型不评估真实建筑安全。',[R('抬高',0,5,3,'格'),R(q?'积雪':'水深',0,4,2,'格')],([n,k])=>{
    const y=151-12*n;
    return [board(sky)+rect(0,152-12*k,360,12*k+10,q?paper:sea,0)+repeat(4,j=>line(99+j*54,151,99+j*54,y,clay,6))+
      (q?oval(180,y-26,123,32,slate)+oval(180,y-32,65,12,wash):rect(93,y-52,174,52,ivory,0)+path('M75 '+(y-52)+'L180 '+(y-83)+'L285 '+(y-52)+'Z',clay)+
        repeat(3,j=>rect(111+j*52,y-38,30,22,ocean,2)))+
      line(83,y,273,y,ink,6)+(q&&n>k?arrow(31,152-(k+n)*6,319,152-(k+n)*6,forest,3):'')+track(0,n,5),
      '地板相对'+(q?'积雪':'水面')+(n>k?'高 '+(n-k)+' 格。':n===k?'齐平。':'低 '+(k-n)+' 格。')+(q&&n>k?'可见底部通风空间。':''),
      '还要核对地点、材料和实际用途。'];
  }];
  const siteMap=q=>{
    const cases=[
      ['江南水乡','河埠','沿街商铺','小桥','临水装卸','开门营业','过河交通'],
      ['港口旧城','旧码头','街巷入口','沿岸广场','港区连接','内街联系','贸易活动待查'],
      ['地名核对','老桥','东岸村','渡口','桥址锚点','异名待查','核对地方志'],
      ['家乡走访','旧码头','居民区','老路口','河岸地势','居住体验','道路变化'],
      ['古城选址','城址甲','城址乙','古渡口','沿河平地','河道远近','交通联系'],
      ['建筑清单','桥边宅','临街屋','旧河埠','住居','商铺','装卸'],
      ['研学记录','起点','坡脚','高处','80 m','110 m','290 m'],
      ['游记复核','出发村','过河点','终点镇','步行','乘渡船','转入集市']
    ],[title,...data]=cases[q];
    return ['在虚构地方案例中点选编号，对照记录。切换水系年代，判断'+title+'的空间线索是否仍可使用。',[C('编号',data.slice(0,3)),C('底图',['记录当时','后来河道'])],([n,k])=>{
      const points=[[98,107],[249,65],[196,112]],y=k?34:0;
      return [board(mint)+frame(19,15,322,137,8,4)+
        place(0,y,path('M-4 114Q77 72 150 121T367 68','none',sea,17))+
        line(18,61,325,61,slate,5)+line(197,60,197,145,slate,5)+
        (q===6?peak(292,116,1.28):'')+
        points.map(([x,v],i)=>tap(0,i,house(x,v,.97)+dot(x+20,v-25,12,n===i?rose:ocean)+words(x+20,v-20,i+1,19,paper))).join('')+
        tag(180,178,(n+1)+' · '+data[n]+' · '+data[n+3],321),
        data[n]+'的记录为'+data[n+3]+'。'+(k?'河道变动，不能用后期位置代替原址。':'图、表与记录时期一致。'),'地点编号、时间和来源需要一并保留。'];
    }];
  };
  const recordSource=(title,rows)=>{
    const r=rows.map(s=>s.split(' '));
    return ['为'+title+'选两项不同资料，核对各自支持的结论。保留记录类型，检查解释是否越过证据范围。',[C('甲记录',r.map(a=>a[0])),C('乙记录',r.map(a=>a[0]),1)],([n,k])=>[
      split(r[n][0],r[k][0])+[n,k].map((v,i)=>{
        const x=91+i*178,j=+r[v][3];
        return tap(i,(v+1)%r.length,patch(j,x,80,1.8)+words(x,139,r[v][1],154,ink)+tag(x,171,r[v][2],159,i?mint:sky));
      }).join(''),
      n===k?'两列重复，不能当作两项独立证据。':r[n][0]+'用于核对'+r[n][2]+'，'+r[k][0]+'用于核对'+r[k][2]+'。',
      '图标是教材线索的概念索引，不代替真实照片或历史文献。']];
  };
  const distribution=q=>['两个虚构样区各调查十人。调整少数记录的数量，观察只标主要类别的地图遗漏了什么。',[R('乙类记录',0,4,3,'人'),C('视图',['主要类别','保留各条记录'])],([n,k])=>{
    const multi=q===0;
    return [split('样区一','样区二')+repeat(2,i=>place(91+i*178,93,rect(-72,-47,144,94,mint,6)+
      (k?repeat(10,j=>place(-55+27*(j%5),j<5?-18:19,
        dot(0,0,10,multi||j>=(i?2:n)?teal:plum)+(multi&&j<(i?2:n)?dot(6,5,6,plum):''))):words(0,6,'甲类较多',126,forest,18))))+track(0,n,4),
      k?'样区一有 '+n+' 人'+(multi?'同时报告两项。':'记录为乙类。'):'只显示甲类较多，无法据此判断每个人。'+(n?'乙类 '+n+' 条信息未显示。':''),
      multi?'允许多选时，按项目相加可能超过人数。':'分布图不能给个人贴标签。'];
  }];
  const survey=q=>{
    const rows=[
      ['学校气温',['树荫','操场','廊下'],['23℃','30℃','26℃'],'同时段'],
      ['灾害记录',['河滩','上游坡地','城郊'],['积水','滑坡','大风'],'年份'],
      ['社区分类',['居民点甲','居民点乙','居民点丙'],['知道流程','了解图例','自报会分'],'实际行为']
    ][q],[name,places,values,criterion]=rows;
    return ['模拟调查。按点查看记录，再补一列'+criterion+'资料，判断能否据此比较。',[C('位置',places),C('资料',['仅原记录','补充记录'])],([n,k])=>{
      const layer=[['14 时','14 时','14 时'],['2018','2021','2023'],['待观察','有当次记录','无分类记录']][q];
      return [head(name)+repeat(3,i=>tap(0,i,place(61+i*119,98,rect(-52,-54,104,109,i===n?mint:paper,8)+words(0,-28,places[i],101)+
        words(0,4,values[i],98,ocean)+words(0,37,k?layer[i]:'未填',99,clay))))+tag(180,178,criterion+' · '+(k?'已补':'待查'),249),
        places[n]+'为'+values[n]+'，'+criterion+(k?'为'+layer[n]+'。':'尚未记录。'),'认知、观察和推断分别登记。'];
    }];
  };
  register([
    ["cultural-distribution-language-map-and-overlap","用非互斥资料理解语言与文化的地域多样性","语言、信仰和生活方式有各自的空间分布，又会随人口交流发生变化。专题地图有时只标地区的主要语言或主要活动。读图时要保留图例、资料时间、调查对象及居民可报告多个选项的条件。",'distribution',0],
    ["pep-seven-upper-shared-space","分清群体分布与对个人的判断","本页谈到人口迁移使居住分布更加复杂，并强调平等。读群体分布图时不能把区域特点套在每个人身上。",'distribution',1],
    ["xiang8-upper-regional-pattern-and-exchange","把民族分布表与文化交流实例对应起来","活动先从地图提取民族主要分布省区，随后以交流交融说明多样文化之间的联系。",'distribution',2],
    ["japan-cultural-landscape-local-adaptation-and-exchange","用日本文化景观区分地方适应与文化交流线索","观察日本传统与现代文化时，可以把景观使用、自然环境及不同时期的交流分开核对。古代东亚人员和技艺交流以及近现代国际交往留下不同证据。同一外观可能有多种来源，应查建造年代、使用方式和传播资料。",'recordSource','屋顶外观与技艺',['建筑图录 屋面相似 外形 4','当地气候 降雨时段 排水需求 3','往来档案 营造记录 技艺联系 5']],
    ["asia-regional-housing-environment-and-cultural-choices","比较亚洲民居怎样适应当地环境","亚洲自然与人文环境多样。湿热低地一些民居将地板抬高，可能与洪水、通风等条件有关。干旱区或寒冷地区的住房也会受建材、生产方式和传统影响。解释特定建筑需结合地点、用途和居民经验。",'stilts',0],
    ["jiangnan-canals-settlement-pattern-and-heritage-use","用河流、街巷和历史用途解释江南水乡景观","长江三角洲部分水乡的街巷与居民点沿河发展，河埠、桥梁可联系居住、交易与出行。已有河道也可能用于排水、旅游或生活服务。分析景观应核对地方营造环境、实际历史功能和当前使用。",'siteMap',0],
    ["macao-historic-street-port-functions-and-cultural-landscape","用澳门旧城图解释港口交流形成的文化景观","澳门历史城区包含不同时期的街巷、广场、建筑和宗教文化地点，反映一处海港城市的交流历史。解释其文化景观时，可对照旧岸线、交通节点、建筑实际用途和不同时段管理资料。",'siteMap',1],
    ["taiwan-fujian-settlement-culture-and-migration-evidence","用地方文化和迁移记录认识台湾与祖国大陆的联系","台湾地方文化包含多种历史来源，其中一些建筑样式、信俗与地方记载反映同福建等祖国大陆地区的历史联系。研学可结合具体聚落、年代、迁移和日常生活记录，说明不同传统如何在当地延续或变化。",'recordSource','沿海聚落交流',['建筑外形 庙宇相似 形制 4','迁移材料 来源与年代 人员往来 3','地方记录 营建沿革 在地变化 0']],
    ["local-place-name-history-layers-and-assigned-confidence","用地图与地方记录核验家乡地名的由来和变化","地名可以反映地形、水系、交通及当地历史。研究某名称何时出现或为何改变，应查不同时期地图和地方志，记下来源。来自访谈的解释可与独立记录互证，同时区分同地改名和不同地点同名。",'siteMap',2],
    ["distinguish-salt-production-history-from-salt-heritage-display","分开读自贡的盐业生产记录与井盐文化遗产档案","第70页自贡井盐专栏说明产业阶段变化，图8-2-1为井盐遗址，图8-2-2为盐业历史博物馆。",'recordSource','自贡盐业',['盐井遗址 旧井位置 生产遗迹 5','博物馆照片 展馆外观 展示场所 4','生产年表 各期产量 产业变化 6']],
    ["pin-a-cultural-history-description-to-its-formation-period-and-current-map-scope","把文化传统的形成时间、源地与文中分布描述分栏","第76页为几项传统分别叙述形成的时代与地区，再写教材归纳的当代分布。这些信息的时间尺度不同。",'recordSource','传统分布',['形成年代 早期文献 形成时间 4','源地资料 发源地点 来源地区 0','当代分布 现状调查 主要分布地 1']],
    ["structure-a-heritage-inventory-card-with-category-date-and-site-evidence","把列入日期、遗产类别和地点事实分别写入展签","第79页说明名录建立过程，给截至2023年9月分类数据及颐和园例文，范例区分位置、历史、价值与列入日期。",'recordSource','颐和园展签',['重建档案 营造年代 建筑历史 4','名录资料 登记日期 列入时间 1','地点记录 地图坐标 空间位置 3']],
    ["grass-hut-feature-climate","从取材与屋顶形状解释传统民居对环境的适应","图9.24和气候资料引导分析热带草原茅草屋的结构和材料。",'roof',0],
    ["brazil-cultural-evidence","由不同来源的文化材料理解巴西文化交融","材料从人口迁移和不同地区文化交往说明巴西文化的形成。",'recordSource','文化交融',['迁移背景 出发与到达 人口往来 3','文化来源 各地传统 来源线索 4','本地实践 多种要素合用 交融实例 0']],
    ["polar-station-design-links","把极地科考站的外形和架空结构分别对应到环境因素","泰山站案例分别说明碟形、底部架空和风雪条件的联系。",'stilts',1],
    ["shared-language-scene","用具体场景说明多种文字和共同交流工具的作用","车站、学校等场所的标识和个人交流材料能回答不同问题。解释交流便利时，说清谁向谁传递了什么信息。",'signage',0],
    ["beijing-evidence","区分北京的气候资料和历史文化景观","北京的气候特点可由月平均气温和降水量读出，古都文化则可通过建筑遗存和地方生活资料认识。",'recordSource','北京景观',['气候图 夏季雨热 月度气候 3','故宫记录 建筑年代 古都历史 4','居民访谈 生活记忆 地方体验 0']],
    ["regional-comparison","把四川和北京的地域文化放到相同栏目中比较","比较不同地区的文化特点，需要先确定同一项目，再选择各地对应的实例，避免拿饮食同建筑比较。",'regional','地域文化','北京 四川','戏曲 菜肴','京剧 北京烤鸭','川剧 麻婆豆腐'],
    ["loess-culture","从自然条件理解黄土高原传统民居","地域文化往往与当地自然条件相联系。了解传统民居时，可以从外形、材料和所处地形追问形成原因。",'cave'],
    ["cross-strait-flows","用往来记录说明海峡两岸的经济社会联系","从地理位置可以知道两地相距较近。理解两岸经济社会联系，还要观察人员往来、物资流动和交流事例。",'recordSource','两岸联系',['位置图 海峡两岸 区位关系 3','校际记录 联合活动 学校交流 4','货物清单 收发记录 经贸往来 5']],
    ["regional-script","让地域情景剧的场景和台词有地理依据","创作地域情景剧，要先查场景所在区域，再将当地自然环境、生活安排与人物活动联系起来，并交代资料来源。",'recordSource','绿洲故事',['环境 盆地边缘 地形条件 2','水源 山麓河流 灌溉来源 3','生活 田间分水 农事活动 0']],
    ["pep-seven-upper-recipe-evidence","用地方菜的材料辨认引入与本地变化","任务三要讲述作物传播故事，任务四将食料与地方烹饪方式放到一张展示卡里。两件事要分别标明证据。",'route','地外地作物 地本地食材 城地方菜','引入 取材 本地改编','地方菜的形成线索'],
    ["xiang8-upper-festival-event-cards","核对节庆活动与地方文化图注","图文资料以泼水节、那达慕大会为例，还展示龙舟竞赛和地方演出。",'recordSource','节庆档案',['泼水节 泼水祝福 节庆活动 3','那达慕大会 赛马等 传统活动 1','龙舟竞赛 水面竞渡 参与方式 7']],
    ["gded8-upper-epic","用史诗流传资料说明文化联系","史诗材料介绍了不同民族共同创作与传承文化的现象。",'recordSource','史诗传承',['创作材料 多群体参与 共同创作 4','采录档案 时间与地点 流传线索 0','传习记录 传授与学习 文化延续 1']],
    ["gded8-upper-courtyard","沿天井与屋面判断徽州民居的排水路径","徽州民居图展示向内倾斜的屋面、天井和排水沟。",'roof',2],
    ["gded8-upper-caves","按时间含义和位置整理莫高窟资料","莫高窟材料分别给出所在地点、开凿历史和列入名录时间。",'recordSource','莫高窟',['地形图 敦煌崖壁 地形关系 2','开凿资料 洞窟营建 历史沿革 6','遗产名录 1987年 列入日期 4']],
    ["gded7-upper-roofs","从民居屋顶解释气候适应","不同气候区民居照片突出散热、排水和保温等需求。",'roof',1],
    ["gded7-upper-gables","从合掌屋屋面坡度理解雪地民居","日本合掌村案例展示屋顶形状和当地环境的联系。",'roof',3],
    ["gded7-upper-pingyao","给平遥古城保护成效选择证据","平遥材料讨论古城风貌保护和现代生活的协调。",'facade'],
    ["gded7-upper-custom","用地方活动记录说明非物质文化传承","火把节案例把节日习俗与当地生活和传承联系起来。",'recordSource','习俗延续',['节庆照片 现场场景 活动内容 4','传习过程 老少共同参与 学习方式 1','历年记录 多期活动 持续性 0']],
    ["check-a-country-group-distribution-summary-against-named-map-exceptions","用原页所列例外检验国家组分布概括","第118页用大洲与半球概括教材所列发达与发展中国家的空间分布，并指澳大利亚和新西兰为所示北半球趋势的南侧例子。",'regional','所在半球','北半球示例 南半球示例','例一 例二','德国 日本','澳大利亚 新西兰'],
    ["asia-hemisphere-or-subregion","区分亚洲的半球位置和内部分区","半球位置要以全球分界线为参照。东亚、南亚等是亚洲内部区域名称，不能把东亚理解为亚洲在东半球的全部部分。",'regional','亚洲位置','半球位置 内部分区','依据 示例','半球分界 多在北半球','地理分区 东亚与南亚'],
    ["southeast-asia-tourism-season-access-and-local-benefits","比较东南亚旅游路线的季节与到达条件","东南亚不同地区拥有海岛、热带景观、城市和文化遗产等旅游资源。计划路线时应查地点与地区气候，分清特定月份的降水、交通换乘、开放范围和居民可获得的收益。",'tour',0],
    ["classify-sichuan-tourism-evidence-by-natural-cultural-or-combined","按自然、文化或兼有两类证据给四川盆地旅游点归档","第73页特色旅游活动给出自然风光、文化遗产和民俗材料，图8-2-9展示多种资源。",'tour',1],
    ["ice-sport-and-access","从冰雪条件和参与机会解释运动普及","页面列出冰雪旅游项目，并讨论东北地区的冰雪运动基础。",'tour',2],
    ["tourism-resources","结合景观位置和开放条件整理旅游资源","制订地方旅游考察计划，需要分清可观赏的景观、到达各点的路线以及接待和开放条件。",'tour',3],
    ["heritage-tourism","从古城保护和游客服务两方面读旅游开发","考察泰宁旅游业时，可以把老街建筑和文化活动列入旅游吸引物，再单独记录服务设施和管理变化。",'tour',4],
    ["green-development","把旅游开发方案与生态结果放在一起评价","评价旅游规划时，既要看对当地生活和经济的影响，也要核对水体、植被等生态环境的变化。",'epoch','旅游方案','经营收入 裸露地表','万元 公顷',[23,45,31,57],[4,5,3,8]],
    ["village-jobs","用经营与就业记录说明村庄旅游带来的变化","地方旅游发展可以增加经营收入并提供工作岗位。要分别核实这两方面，应把收入统计与就业记录分开。",'epoch','村庄旅游','营业收入 当地岗位','万元 个',[21,38,30,42],[18,21,23,19]],
    ["libo-karst-options","兼顾喀斯特景观利用和水土保持","荔波依托森林、峰林和地方文化发展特色产业。评价方案要同时看当地收入机会和植被、水土保护。",'selection','喀斯特景观利用','社区受益 水土保持','10 01 11','不能只看游客数量。'],
    ["ice-tourism-resources","区分冰雪旅游的自然条件和当地文化特色","比较查干湖冬捕、哈尔滨冰雕和山地滑雪，可以分列自然条件、当地技艺及活动方式，理解冰雪资源怎样产生不同用途。",'tour',5],
    ["village-development-options","用乡村资源和居民需求论证发展建议","乡村发展方案可以依托当地生态、文化与产业基础。论证时还要考虑居民意见、保护要求及实际承载条件。",'tour',6],
    ["china-standard-map-island-insets-and-cartographic-checks","用标准地图复核大陆和海岛的版图表示","完整呈现中国版图时，应以自然资源主管部门发布的标准地图为依据。南海诸岛是中国领土的组成部分，钓鱼岛及其附属岛屿是中国固有领土。附图用于表达纸面空间放不下或过小的远处区域，其位置与图面框的位置应分别理解。",'mapAudit',0],
    ["choose-map-evidence-by-date-media-and-actual-update-status","比较纸图、电子图与旧地图时核对制图时间和更新范围","本页介绍从古代地图材料到电子地图的变化，指出更新与表达方式的不同。",'mapAudit',1],
    ["xiang8-upper-compare-shapes-with-clues","结合轮廓和位置核验省级行政区","活动安排沿海岸查找政区、联想典型轮廓和拼图辨认，鼓励结合多种特征记忆。",'puzzle'],
    ["daqing-resource-city-industry-transition-evidence","用油田、城市用地和就业资料认识大庆的发展","大庆的城市建设与油田开发联系密切。资源型城市可以形成开采、运输、加工和生产服务等活动。分析发展变化，可比较不同时期的用地、工种、产出和基础设施，再核对产业多样化与环境修复。",'epoch','油田和就业','油田用地 产业就业','公顷 人',[30,50,39,70],[65,70,79,71]],
    ["beijing-capital-functions-and-spatial-evidence","用设施分布与实际活动区分北京的首都职能","北京是我国首都，承担全国政治中心、文化中心、国际交往中心和科技创新中心等职能。可以用机构、活动、服务对象和往来联系验证职能。同一地区可同时具有多种职能。",'cityUse',0],
    ["local-place-name-environment-walk-and-resident-perspectives","用家乡走访比较不同居民对同一地点的理解","调查家乡地名和空间故事时，可选河边、集市、旧路口等有代表性的地点，用底图记录地势、建筑和用途，并采访有不同居住经历的人。不同体验可以并存。比较意见应同时保留证据、经历和取样范围。",'siteMap',3],
    ["verify-a-regional-service-match-by-place-and-service-instead-of-card-name","查对服务地点和项目后判断跨城卡是否通用","第122页城乡融合段落和生活材料给出通勤、旅游、就医、借书等具体服务示例。",'serviceCard'],
    ["functions-of-city-districts","对照照片与活动资料识别不同城市功能区","页面并列北京商务中心区和其他现代城市景观。",'cityUse',1],
    ["functional-zones-purpose","从承载条件和主要任务区分主体功能区","开发方式要与资源环境承载力和区域主要功能相适应。农产品主产区和重要生态功能区都需要限制高强度开发。",'selection','主产区项目','保护耕地 承载允许','10 11 01','先核主导任务。'],
    ["capital-siting","从古城址分布寻找古都选址条件","把北京历代城址叠在山前平原与河流图上，能考察地势、水源与交通的共同作用。",'siteMap',4],
    ["capital-zones","用功能区图辨认北京不同片区的主导任务","规划图上的功能分区说明主导任务，判断同一区域内仍有哪些活动，要另看设施与使用记录。",'cityUse',2],
    ["gded7-upper-services","从城市图找出服务设施和道路联系","城市图让学生辨认道路、商业街、学校与医院。",'signage',1],
    ["assign-distinct-rainforest-service-indicators-to-water-soil-and-resources","给雨林的涵养水源、保土和供给作用分别找指标","第104页图10.17分别列亚马孙雨林的涵养水源、保护土壤、生境和资源供给等效益。",'recordSource','雨林功能',['河流水量 丰枯变化 涵养水源 3','坡面观测 泥沙流失 土壤保护 6','采收记录 林产品 资源供给 1']],
    ["classify-an-international-organization-by-geographic-scope-and-membership-basis-separately","给国际组织的活动范围和组成方式分别建栏","第124页先以全球性、区域性写组织范围，又以政府间与非政府写成立和参与方式。两组描述不在同一维度。",'organisation',0],
    ["gded7-upper-south","按合作方的发展类别理解南南合作","中非合作案例在注释中解释南南合作的含义。",'organisation',1],
    ["report-parts","把地方调查报告分成证据与结论两部分","地方灾害调查报告可以用地图标注地点，用资料表说明事件和时间，最后单列有资料支持的结论。",'survey',1],
    ["pep-seven-upper-place-question","把生活疑问改成能比较地点的地理问题","开头的问题既问现象出现在哪里，也追问不同地方为什么会有差别。提问时先定对象和范围。",'survey',0],
    ["gded7-upper-study","把研学目标落实为路线观察任务","井冈山研学案例提出沿途观察和理解地方特点的任务。",'siteMap',6],
    ["gded7-upper-bins","区分垃圾分类的认知和实际行为","社区垃圾分类问卷把认知和行为分成不同问题。",'survey',2],
    ["gded7-upper-report","把古镇河流图和建筑表配合使用","周庄案例要求整理河流分布示意图和建筑特点记录表。",'siteMap',5],
    ["gded7-upper-notes","从游记提取可回查的地理观察","徐霞客游记材料涉及山川、交通和沿途人文现象。",'siteMap',7]
  ],{
    epoch,selection,regional,route,recordSource,distribution,roof,stilts,siteMap,survey,
    signage:q=>{
      const names=q?['学校','医院','商店']:['出站口','问询处','乘车点'];
      const icon=(j)=>q?[path('M0 -11L-20 -15V11L0 15L20 11V-15Z',paper,ocean,2)+line(0,-11,0,15,ocean,2),line(-15,0,15,0,rose,8)+line(0,-15,0,15,rose,8),house(0,13,.95)][j]:
        [arrow(-18,0,18,0,forest,5),words(0,6,'?',40,ocean,24),mark('t',0,0,1.5)][j];
      return ['选择目的地。尝试只显示图形，再加文字图例，看位置与含义怎样核对。',[C('目标',names),C('图层',['符号','加注记'])],([n,k])=>[
        head(q?'城市服务设施':'车站指引')+line(49,117,298,117,slate,8)+repeat(3,i=>tap(0,i,place(64+i*116,80,rect(-35,-29,70,57,n===i?sand:mint,5)+icon(i)+
          line(0,28,0,37,slate,3)+words(0,78,k?names[i]:label(i),99)))),
        '当前查找'+names[n]+'。'+(k?'结合图形与注记定位。':'只靠符号还要确认图例。')]];
    },
    cave:()=>['用透视开关比较窑洞入口和依崖洞室。地貌与材料只是环境线索，图中不显示施工数据。',[C('观察',['外观','剖面']),C('参照',['河谷','高地'])],([n,k])=>[
      board(sky)+path('M0 35L194 47L216 145L360 158V200H0Z',sand)+
      (n?path('M67 139V111Q67 85 103 85H201L215 139Z',earth):path('M173 142V113Q187 83 203 113L209 142Z',earth))+
      (k?arrow(55,81,55,40,rose,2):arrow(259,126,260,165,rose,2)+rect(224,165,136,20,sea,0))+
      tag(256,24,k?'高地表面':'河谷一侧',158),
      (n?'洞室深入崖体。':'入口位于崖壁。')+(k?'可比较上方地形。':'可比较临谷位置。')]],
    facade:()=>['对照同一街段前后立面。调整后期拍摄位置，错位时先对齐同一栋建筑再比较。',[R('后期取景',-2,2,1,'格'),C('改动',['保留门面','改变门面'])],([n,k])=>[
      board(wash)+repeat(2,i=>place(0,45+73*i,tag(42,0,i?'后期':'前期',78)+repeat(4,j=>place(128+52*j+i*12*n,18,
        house(0,0,1.4,j===2&&k&&i?forest:clay)+(j===2&&k&&i?rect(-16,-17,32,16,blue,1):'')))))+
      line(232,10,232,147,rose,1,'4 3')+track(0,n+2,4),'后期取景'+(n?'尚未对齐。':k?'已对齐，第三处门面改变。':'已对齐，可见门面相符。')+(k?'模拟改动已开启。':'模拟保留。')]],
    tour:q=>{
      const sets=[
        [['海滨','海岛风光','定期客船',3],['古街','历史建筑','远离干线',4]],
        [['山地','自然风光','地貌记录',2],['古迹','文化遗产','历史档案',4],['名山古寺','自然与文化','两类并存',1]],
        [['积雪期','自然条件','积雪时长',2],['冰场','参与条件','开放记录',3]],
        [['丹霞山地','地形景观','观景点',2],['服务中心','接待设施','开放时间',4]],
        [['老街建筑','文化吸引物','保护情况',4],['游客服务','配套设施','接待能力',5]],
        [['查干湖','结冰湖面','冬捕技艺',3],['哈尔滨','冬季低温','冰雕艺术',4],['山地雪场','坡度积雪','滑雪活动',2]],
        [['甲村','茶园景观','采茶体验',0],['乙村','传统建筑','村落导览',4]]
      ][q];
      return ['在两栏资料上切换地点，再改变核验重点。根据记录区分自然基础、文化活动与现实条件。',[C('对象',sets.map(r=>r[0])),C('查看',['基础资料','补充资料'])],([n,k])=>{
        const row=sets[n];
        return [head(row[0]+' · 观察清单')+patch(row[3],77,97,2.8)+tag(246,70,row[1],179,k?paper:mint)+tag(246,123,row[2],179,k?mint:paper)+
          choose(sets.map(r=>r[0]),n,0),'选中'+row[0]+'的'+(k?'补充资料':'基础资料')+'，记录为'+row[k+1]+'。','实际开发还需核对开放条件、社区意见和生态影响。'];
      }];
    },
    mapAudit:q=>['只检查资料框，不使用手绘轮廓代替正式地图。'+(q?'核实本月新建连廊是否可能已收录。':'比较主图、附图和完整来源。'),
      [C(q?'版本':'底图',q?['上月修订纸图','三年前扫描','本月修订']:['标准地图','未注明出处图']),C(q?'修订范围':'版式',q?['涉及样区','其他区域']:['保留附图','截去附图'])],([n,k])=>{
        const ok=q?n===2&&!k:n===0&&!k;
        return [head('出版与范围信息')+rect(31,48,298,103,paper,2,ocean,2)+
          (q?frame(48,64,260,70,6,3)+rect(k?222:48,64,85,70,mint,2)+pin(84,91):
          tag(125,99,n?'来源待查':'标准地图',134)+(k?'':rect(219,91,96,47,mint,1,forest,2)+words(267,120,'附图',87)))+
          tag(180,176,ok?'具备后续核对条件':'关键信息尚待核实',263,ok?mint:peach),
          (q?['上月修订','三年前扫描','本月修订'][n]+(k?'，未更新样区。':'，范围涉及样区。'):(n?'来源未注明。':'标准图。')+(k?'附图已截去。':'保留附图。')),
          ok?'仍应对照发布的原件逐一确认。':'不能把当前版本当作完整核验依据。'];
      }],
    puzzle:()=>['核对虚构拼块。保持轮廓不变，移动到沿海或内陆位置，再与文字提示匹配。无真实行政边界。',[C('位置',['西部','东部']),C('资料',['内陆','临海'])],([n,k])=>[
      head('东侧海域 · 草图',mint)+rect(292,37,68,119,sea,1)+
      repeat(2,i=>place(49+158*i,58,path('M0 8L33 17L52 0L85 5V58L51 82L8 71Z',n===i?sand:paper,slate,2)))+
      tag(180,178,k?'题注 · 临海':'题注 · 内陆',249),
      '黄色样块'+(n?'位于东侧海边。':'在西侧内陆。')+(n===k?'与题注吻合。':'与题注不符。')]],
    cityUse:q=>{
      const rows=[
        [['中央机构','全国性政务','政治中心'],['研究机构','技术研发','科技创新'],['文化场馆','公共展览','文化服务']],
        [['办公楼','公司办公','商务活动'],['社区住宅','居民生活','居住功能'],['商业街','零售服务','商业活动']],
        [['图书馆','借阅活动','文化服务'],['物流园','仓储配送','货物流转'],['居民区','日常生活','居住功能']]
      ][q];
      return ['点选片区，查看设施。再调出活动记录，核实能够支持的职能判断。',[C('设施',rows.map(r=>r[0])),C('资料',['设施图','活动记录'])],([n,k])=>[
        head('功能区样图 · 位置为虚构')+repeat(3,i=>tap(0,i,rect(13+i*115,46,104,100,i===n?sand:mint,6)+patch([4,5,4][i],65+i*115,85,1.4)+
          words(65+i*115,131,rows[i][k],99)))+tag(180,176,k?rows[n][2]:'还要核实实际活动',257),
        rows[n][0]+'，'+(k?'有'+rows[n][1]+'记录，支持'+rows[n][2]+'。':'设施外观还不足以确定主导任务。')]];
    },
    serviceCard:()=>['交叉查找城市和服务项目。空白仅表示缺少确认材料。',[C('城市',['甲','乙']),C('项目',['公交','图书'])],([n,k])=>[
      head('模拟共享卡 · 授权清单')+repeat(2,i=>words(153+i*124,64,['公交','图书'][i],99)+words(55,105+i*53,label(i)+'市',94)+
        repeat(2,j=>tap(1,j,tag(153+j*124,100+i*53,i&&j?'待查':'已确认',109,n===i&&k===j?sand:paper)))),
      label(n)+'市的'+['公交','图书'][k]+(n&&k?'尚无确认资料。':'已确认在本例中可用。')]],
    organisation:q=>{
      const fields=q?[['发展中国家','发达国家'],['发展中国家','发达国家']]:[['全球性','区域性'],['政府间','非政府']];
      return ['按两个独立字段建立四格表，切换记录所在的格子。'+(q?'按案例中的发展类别判断，不看地理南北。':'覆盖范围不决定成员类型。'),
        [C(q?'甲方':'范围',fields[0]),C(q?'乙方':'组成',fields[1])],([n,k])=>[
          head(q?'合作双方类别':'组织分类')+repeat(2,i=>words(156+i*121,62,fields[0][i],107)+words(52,102+i*54,fields[1][i],101)+
            repeat(2,j=>tap(0,j,rect(103+j*121,78+i*54,107,41,k===i&&j===n?mint:paper,4)+(k===i&&j===n?pin(156+j*121,98+i*54):'')))),
          fields[0][n]+' × '+fields[1][k]+'。'+(q?n||k?'不满足双方均为发展中国家的条件。':'属于南南合作示例。':'两项属性可以同时登记。')]];
    }
  });
  return labs;
})();
