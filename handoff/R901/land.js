// Terrain and water. All positions, time steps, indices and budgets in these
// classroom models are illustrative. Maps do not show administrative boundaries.
const land901Labs=(()=>{
  const {lab,labs,range:R,choose:C,rect:b,dot:d,line:l,path:p,txt:t,repeat:rep,place:at,
    tap,grip,chip,drag,tree,ink,jade,teal,mint,blue,sky,gold,ochre,coral,ivory,paper}=projectLabKit('land901');
  const {min,max,sin,cos,PI,hypot,round,floor}=Math,tau=2*PI;
  const sand='#e8bd82',silt='#9c542f',mist='#eef7f4',sea='#459fb0',grass='#bdd88e';
  const f=x=>Number(x.toFixed(2)),pt=xy=>xy.map(f).join(' ');
  const poly=(a,col,w=1.6)=>p('M'+a.map(pt).join('L'),'none',col,w);
  const fill=(a,col,line='none',w=1.2)=>p('M'+a.map(pt).join('L')+'Z',col,line,w);
  const dots=(n,fn)=>Array.from({length:n+1},(_,i)=>fn(i/n));
  const skybox=(col=sky)=>b(0,0,360,200,col,0);
  const flag=(x,y,label,w=78,c=ink,bg=paper)=>b(x-w/2,y-12,w,24,bg,6)+t(x,y+5,label,c,13);
  const cloud=(x,y,k=1,c=paper)=>at(x,y,d(-14,0,10,c)+d(0,-6,15,c)+d(16,0,9,c)+b(-17,-2,35,12,c,4),k);
  const pointer=(x,y,u,v,color=blue,width=2.4)=>l(x,y,u,v,color,width)+at(u,v,p('M1 0L-9 -5L-7 0L-9 5Z',color),1,Math.atan2(v-y,u-x)*180/PI);
  const rail=(index,value,lo,hi,name,unit='',w=186)=>b(0,155,360,45,ink,0)+
    t(11,181,name,paper,13,'start')+l(84,177,84+w,177,'#6e9895',4)+l(84,177,84+w*(value-lo)/(hi-lo),177,mint,5)+
    grip(84+w*(value-lo)/(hi-lo),177,index,w/(hi-lo))+t(348,181,value+unit,paper,14,'end');
  const cursor=(a,u)=>{
    const step=min(a.length-2,floor(u*(a.length-1))),k=u*(a.length-1)-step;
    return a[step].map((v,i)=>v+(a[step+1][i]-v)*k);
  };
  const readout=(x,y,c=gold)=>d(x,y,10,paper,ink,1.2)+d(x,y,5.5,c,ink,1.2);
  const topics={
    0:["geography.gded8-upper-basin","按最终排水去向判别内外流河",[{"name":"湖泊","labels":["无出口","有出口"],"start":1},{"name":"外部海域","labels":["太平洋","印度洋","北冰洋"],"start":0}]],
    1:["geography.asia-highlands-river-flow-outflow-and-inland-basins","用地势与出口解释亚洲河流流向",[{"name":"湖泊","labels":["无出口","有出口"],"start":1},{"name":"外部海域","labels":["太平洋","印度洋","北冰洋"],"start":0}]],
    2:["geography.yellow-river-sediment-source-transfer-and-lower-course","沿黄河追踪泥沙来源、输送和下游淤积",[{"name":"降雨","labels":["小雨","大雨"],"start":0},{"name":"坡面","labels":["裸露","植被"],"start":0},{"name":"沟口","labels":["无拦截","拦一半"],"start":0}]],
    3:["geography.xiang8-upper-river-treatment-chain","按河段追踪水土流失与治理的因果链",[{"name":"降雨","labels":["小雨","大雨"],"start":1},{"name":"坡面","labels":["裸露","植被"],"start":0},{"name":"沟口","labels":["无拦截","拦一半"],"start":0}]],
    6:["geography.xiang8-upper-parallel-valleys","从分水山岭看三江并流",[{"name":"追踪","labels":["西支","中支","东支"],"start":0},{"name":"叠加","labels":["水系","判读线"],"start":0}]],
    7:["geography.xiang8-upper-lake-birds","用河湖环境资料解释候鸟栖息条件",[{"name":"线路位置","min":0,"max":100,"start":46,"unit":"%","step":1},{"name":"资料","labels":["范围图","补观察"],"start":0}]],
    9:["geography.xiang8-upper-cropland-boundary","结合平原地形和用途边界理解耕地保护",[{"name":"高差","min":0,"max":6,"start":4,"unit":"格","step":1},{"name":"分段","min":1,"max":7,"start":3,"unit":"段","step":1}]],
    11:["geography.southern-china-water-heat-rice-and-topographic-farming","用水热和微地形解释南方水田与丘陵农业",[{"name":"高差","min":0,"max":6,"start":4,"unit":"格","step":1},{"name":"分段","min":1,"max":7,"start":3,"unit":"段","step":1}]],
    12:["geography.southern-china-rainfall-runoff-and-flood-safe-land-use","用高差和水网解释南方低地排涝与坡地利用",[{"name":"流入","min":0,"max":30,"start":16,"unit":"份","step":1},{"name":"排出能力","min":0,"max":30,"start":9,"unit":"份","step":1},{"name":"对照","labels":["常水位","外河顶托"],"start":0}]],
    15:["geography.river-basin-divide","用排水去向界定流域而非行政边界",[{"name":"追踪","labels":["西支","中支","东支"],"start":0},{"name":"叠加","labels":["水系","判读线"],"start":0}]],
    16:["geography.plate-boundary-evidence","依据交界线两侧的标注辨认板块",[{"name":"左侧","labels":["向右","向左"],"start":0},{"name":"右侧","labels":["向左","向右"],"start":0},{"name":"右侧速度","min":1,"max":3,"start":2,"unit":"格","step":1}]],
    18:["geography.loess-slope-gully-restoration-by-runoff-evidence","用坡面到沟口的泥沙证据比较黄土高原治理",[{"name":"降雨","labels":["小雨","大雨"],"start":1},{"name":"坡面","labels":["裸露","植被"],"start":0},{"name":"沟口","labels":["无拦截","拦一半"],"start":0}]],
    19:["geography.gded8-upper-shipping","依据地势与水流说明长江下游通航条件",[{"name":"水深","min":4,"max":14,"start":11,"unit":"m","step":1},{"name":"水流","labels":["较缓","湍急"],"start":0}]],
    23:["geography.explain-plateau-marsh-water-storage-from-inflow-evaporation-and-infiltration","从汇水、蒸发与下渗解释三江源谷盆沼泽",[{"name":"流入","min":0,"max":30,"start":16,"unit":"份","step":1},{"name":"排出能力","min":0,"max":30,"start":9,"unit":"份","step":1},{"name":"对照","labels":["正常排泄","排水不畅"],"start":0}]],
    28:["geography.china-mountain-plain-basin-and-local-land-suitability","用地形图解释中国平原、盆地与山地的用地差异",[{"name":"高差","min":0,"max":6,"start":4,"unit":"格","step":1},{"name":"分段","min":1,"max":7,"start":3,"unit":"段","step":1}]],
    29:["geography.china-marine-resources-spatial-overlap-and-conservation","用海图比较我国近海资源的利用和保护",[{"name":"线路位置","min":0,"max":100,"start":46,"unit":"%","step":1},{"name":"资料","labels":["范围图","补观察"],"start":0}]],
    31:["geography.separate-visible-satellite-cloud-facts-from-forecast-conclusions","先按卫星云图图例看云，再区分观测与天气预报",[{"name":"前一时次占图宽","min":0,"max":100,"start":46,"unit":"%","step":1},{"name":"图层","labels":["仅记录","叠加假设"],"start":0}]],
    32:["geography.separate-orbital-order-from-drawn-spacing","读行星示意图时分清轨道顺序和实际间距",[{"name":"行星","labels":["水星","金星","地球","火星","木星","土星","天王星","海王星"],"start":2},{"name":"图示","labels":["等距排开","压缩外侧"],"start":0}]],
    38:["geography.infer-approaching-or-separating-plate-motion-from-arrows-on-both-sides","从边界两侧箭头的相对关系判断板块靠近或分离",[{"name":"左侧","labels":["向右","向左"],"start":0},{"name":"右侧","labels":["向左","向右"],"start":0},{"name":"右侧速度","min":1,"max":3,"start":2,"unit":"格","step":1}]],
    39:["geography.identify-a-photo-viewpoint-before-extrapolating-from-the-visible-part-of-earth","借拍摄位置理解地球照片所能显示的范围",[{"name":"材料","labels":["远眺","近看","类比","环行"],"start":0},{"name":"观察角","min":-90,"max":90,"start":0,"unit":"°","step":5}]],
    42:["geography.gded7-upper-planets","按展示目标检查太阳系模型",[{"name":"行星","labels":["水星","金星","地球","火星","木星","土星","天王星","海王星"],"start":2},{"name":"图示","labels":["等距排开","压缩外侧"],"start":0}]],
    43:["geography.gded7-upper-beltsmap","沿纬线查找气候类型的变化",[{"name":"样带","labels":["赤道","北回归线","赤道以南"],"start":0},{"name":"由西向东","min":0,"max":9,"start":2,"unit":"格","step":1}]],
    44:["geography.erosion-causes","将黄土高原水土流失因素分成自然和人为两类",[{"name":"降雨","labels":["小雨","大雨"],"start":0},{"name":"坡面","labels":["裸露","植被"],"start":0},{"name":"沟口","labels":["无拦截","拦一半"],"start":0}]],
    45:["geography.earth-solar-system-maps-and-scale-labels","读图说明地球在太阳系中的位置",[{"name":"行星","labels":["水星","金星","地球","火星","木星","土星","天王星","海王星"],"start":2},{"name":"图示","labels":["等距排开","压缩外侧"],"start":0}]],
    46:["geography.convert-a-cloud-photo-into-a-time-marked-weather-hypothesis-that-can-be-checked-later","从某时云形写可核查的天气假设",[{"name":"前一时次占图宽","min":0,"max":100,"start":46,"unit":"%","step":1},{"name":"图层","labels":["仅记录","叠加假设"],"start":0}]],
    47:["geography.complete-a-polar-comparison-table-with-matched-spatial-categories","按极地对照表分开填写纬度范围、海陆格局和气候",[{"name":"资料","labels":["海陆","冰层","降水"],"start":0},{"name":"极区","labels":["北极","南极"],"start":0}]],
    48:["geography.compare-equatorial-and-neighbouring-tropical-climate-belts-on-two-legend-matched-distribution-maps","对照两张图读雨林与草原的纬度相邻关系",[{"name":"样带","labels":["赤道","北回归线","赤道以南"],"start":0},{"name":"由西向东","min":0,"max":9,"start":2,"unit":"格","step":1}]],
    49:["geography.compare-earth-shape-witnesses-by-viewpoint-coverage-and-measurable-detail","用多视角影像和精细数据分开判断整体形状与小差异",[{"name":"材料","labels":["远眺","近看","类比","环行"],"start":0},{"name":"观察角","min":-90,"max":90,"start":0,"unit":"°","step":5}]],
    50:["geography.coastal-use-depth-distance-and-shelter","结合水深与风浪比较港湾的利用条件",[{"name":"水深","min":4,"max":14,"start":11,"unit":"m","step":1},{"name":"风浪","labels":["较小","较大"],"start":0}]],
    51:["geography.assign-wet-and-dry-sides-of-a-mountain-from-the-incoming-moist-flow","沿来流箭头定位迎风坡再解释山脉两侧的干湿差别",[{"name":"来向","labels":["西来","东来"],"start":0},{"name":"水汽","labels":["充足","很少"],"start":0},{"name":"从西到东的位置","min":0,"max":100,"start":28,"unit":"%","step":1}]],
    52:["geography.asia-rainfall-ocean-distance-and-relief-transect","用降水剖面解释亚洲的沿海与内陆差异",[{"name":"来向","labels":["西来","东来"],"start":0},{"name":"水汽","labels":["充足","很少"],"start":0},{"name":"从西到东的位置","min":0,"max":100,"start":28,"unit":"%","step":1}]],
    54:["geography.arctic-antarctic-land-ocean-and-ice-map-comparison","用极区图辨别北冰洋与南极大陆的海陆格局",[{"name":"资料","labels":["海陆","冰层","降水"],"start":0},{"name":"极区","labels":["北极","南极"],"start":0}]]
  };
  const lesson=(i,instruction,extra,draw)=>{
    const [id,title,previous]=topics[i];
    lab(id,title,'land901-'+id,instruction+' 图中位置与数字为教学示意。',[...previous,...extra],'核对依据',values=>draw(values,i));
  };

  for(const i of [0,1])lesson(i,i?'从高地沿地势向低处追踪。点湖面切换出口，再切换海洋名称，看水能否从内陆抵达海岸。':
    '横拖水滴，从河源经过湖泊。点湖面关闭出口，再查整条河的最终去向。',
    [R('沿河进度',0,100,i?40:76,'%',1),C('观察',['地形','纵剖面'],i)],
    ([open,ocean,step,profile])=>{
      const name=['太平洋','印度洋','北冰洋'][ocean];
      const route=[[23,42],[58,51],[85,73],[116,68],[138,82],[170,93],[204,90],[228,107],[266,103],[295,114],[324,115]];
      const elev=[93,83,63,56,46,40,40,29,17,7,0];
      const pts=profile?elev.map((h,j)=>[23+30*j,133-h]):route,stop=open?100:min(step,60);
      const pos=cursor(pts,stop/100);
      let terrain=profile?fill([...pts,[351,133],[351,155],[0,155],[0,40]],sand,ochre):
        p('M0 0H360V155H0Z','#e4ecb5')+p('M0 0H121Q98 24 147 48T127 130L91 155H0Z','#bfce8d')+
        rep(5,j=>p('M'+(42+j*12)+' 0q-15 27 5 48t9 54l-19 52','none','#829a55',1))+
        rep(3,j=>at(12+36*j,40+j*14,p('M-18 0L0 -30L25 0Z','#907f61')+p('M-7 -18L0 -30L10 -18L1 -21Z',paper),.86));
      terrain+=profile?b(323,133,37,22,sea,0):p('M316 0Q281 38 309 76Q325 116 286 155H360V0Z',sea);
      const [x,y]=pts[5],[u,v]=pts[6];
      const lake=profile?b(x-5,y-3,u-x+10,11,sea,3):p('M145 84Q148 65 177 72T212 97Q183 119 145 103Z',sea);
      const gate=profile?b(u-1,v-20,10,23,ochre,2):at(u+7,v,b(-4,-20,8,40,ochre,2),1,20);
      const art=skybox()+terrain+poly(pts.slice(0,7),blue,5)+poly(pts.slice(6),open?blue:'#abb595',open?5:1.2)+
        tap(0,1-open,lake+(open?'':gate)+flag(x+7,profile?57:48,open?'出口开':'出口关',73,open?jade:coral)+
          b(x-25,41,64,67,'transparent'))+flag(301,22,name,85,blue)+
        drag(2,readout(...pos)+d(...pos,16,'transparent'),3)+
        flag(85,138,open?'通海 · 外流河':'入湖止 · 内流河',134,ink)+rail(2,step,0,100,'沿河进度','%');
      const note=!open&&step>=60?'已到封闭湖泊，水滴在这里停止。':open&&step===100?'已流到海洋。':'水滴在河湖路径上。';
      return [art,note+(open?'沿水道可达'+name+'，属外流河。':'没有通往海洋的水道，属内流河。'),
        i?'亚洲中部地势较高，多条河流向周边海洋分流。图中切换的是不同水系的假设出口，没有画出实际河道。':
          '分类要沿水系追到最终去向。经过湖泊的河流也可能通海，不能只看中途是否有湖。'];
    });

  for(const i of [6,15])lesson(i,i===6?'点三条河中的一条，叠加山脊线。横拖雨点越过分水岭，观察它流进了哪条河。':
    '把雨点移到两条山脊的不同侧，点河道查看它汇集的范围。用虚线比较流域边界与行政线。',
    [R('落雨位置',0,100,i===15?73:22,'格'),R('汇流进度',0,100,65,'%')],
    ([selected,layer,place,step])=>{
      const ridges=[118,229],rainX=15+3.30*place,drain=rainX<118?0:rainX<229?1:2;
      const centre=(j,y)=>[62,174,283][j]+10*sin((y+22*j)/25);
      const end=centre(drain,87);
      const flow=dots(32,t=>t<.42?[rainX+(end-rainX)*t/.42,48+39*t/.42]:
        [centre(drain,87+59*(t-.42)/.58),87+59*(t-.42)/.58]);
      const terms=['西支','中支','东支'];
      const floor=rep(3,j=>b([0,118,229][j],0,[118,111,131][j],155,j===selected?'#c8e2a5':'#dcebd0',0));
      const relief=rep(2,j=>at(ridges[j],0,rep(4,k=>p('M'+(-27+6*k)+' 0q9 35 -3 70t3 86h'+(54-12*k)+'q9 -35 -3 -86t3 -70Z',
        ['#dac892','#d5b679','#b69464','#a48259'][k]))+(layer?l(0,3,0,149,ink,2.5,'6 5'):'')));
      const water=rep(3,j=>{
        const points=dots(24,u=>[centre(j,u*155),u*155]);
        return tap(0,j,poly(points,blue,j===selected?7:4)+poly(points,'transparent',23)+
          pointer(centre(j,105),105,centre(j,128),128,blue,3)+flag([60,175,286][j],16,terms[j],56,ink,j===selected?gold:paper));
      });
      const art=skybox()+floor+relief+water+(i===15?l(1,104,359,72,coral,2,'6 5')+flag(303,140,'行政线',70,coral):'')+
        poly(flow,teal,2.2)+drag(2,cloud(rainX,42,.5)+d(rainX,42,17,'transparent'),3.30)+
        drag(3,readout(...cursor(flow,step/100)),1.86)+rail(3,step,0,100,'汇流进度','%');
      return [art,'追踪'+terms[selected]+'。第 '+place+' 格的降雨将汇入'+terms[drain]+(selected===drain?'，属于当前流域。':'，在当前流域以外。')+
        (layer?'黑虚线表示山脊。':'绿色标出所选河流的集水范围。'),
        i===6?'山岭使相邻河谷分隔，三条河在图示区段由北向南大致并行。判断是否汇流还要继续追踪。':
          '同一流域的地表径流汇向共同出口。山脊常是分水岭，行政边界可以穿过河道。'];
    });

  const riverside=[[34,56],[81,63],[119,87],[151,111],[177,123],[212,122],[251,130],[285,135],[332,136]];
  const sandPrompts={
    2:'从黄土坡追踪到黄河下游。拖动时间标记，再降低搬运能力，观察哪些沙粒会留在河床。',
    3:'保持降雨不变。先点坡面，再点沟口，比较源头减沙与中途拦沙各改变了哪个数字。',
    18:'给相同坡面同样多的雨。用坡面和沟口两处读数比较两种治理措施，检查下游收到的泥沙。',
    44:'先只改雨量，再只改植被。把自然条件的变化和人为干预的结果分别记下来。'
  };
  for(const i of [2,3,18,44])lesson(i,sandPrompts[i],
    [R('输送进度',0,100,({2:98,3:44,18:86,44:24})[i],'%',1),R('下游可运走',0,16,i===2?4:16,'份')],
    ([rain,green,barrier,step,limit])=>{
      const lost=(rain?16:8)/(green?2:1),caught=barrier?lost/2:0,passing=lost-caught,deposit=max(0,passing-limit);
      const hill=fill([[0,43],[54,53],[110,72],[136,86],[180,118],[270,123],[360,128],[360,156],[0,156]],'#dcad78')+
        rep(6,j=>l(0,65+j*15,130-j*7,101+j*11,'#c38654',1.3))+
        poly(riverside,sea,12)+poly(riverside,'#9ad4d2',5);
      const drops=rep(rain?19:8,j=>l(11+(j*41)%95,32+(j*7)%19,7+(j*41)%95,41+(j*7)%19,blue,1.4));
      const gates=[tap(0,1-rain,drops+cloud(45,23,.92)+flag(97,19,rain?'大雨':'小雨',49,blue)),
        tap(1,1-green,(green?rep(4,j=>tree(28+23*j,62+6*j,.67)):'')+
          flag(59,107,green?'坡面有草木':'裸露坡面',87,ink,green?mint:ivory)),
        tap(2,1-barrier,(barrier?p('M175 130L180 102L187 102L193 130Z',ochre,ink):'')+
          flag(168,67,barrier?'拦一半':'无拦截',73,ink,barrier?gold:paper)+l(175,81,182,100,ink,1.3))].join('');
      const stones=rep(lost,j=>{
        const stopAt=j<caught?.5:j<caught+deposit?.84:1;
        const q=min(stopAt,step/100),[x,y]=cursor(riverside,q);
        const held=q===stopAt;
        const index=held?(j<caught?j:j<caught+deposit?j-caught:j-caught-deposit):j;
        return d(x+(index%4-1.5)*6,y-6*floor(index/4),2.9,held&&stopAt<1?silt:gold,ink,.7);
      });
      const metrics=b(222,5,131,105,paper,10)+rep(4,j=>{
        const info=[['进入沟道',lost],['沟口截留',caught],['下游收到',passing],['预计淤积',deposit]][j];
        return t(232,24+25*j,info[0],ink,13,'start')+t(338,24+25*j,info[1],j===3?coral:jade,14,'end');
      });
      const change=i===18?
        b(6,119,134,32,paper,5)+t(26,132,'裸坡',ink,11)+t(26,146,'当前',ink,11)+
          b(46,124,(rain?16:8)*5,7,sand,2)+b(46,138,passing*5,7,jade,2):
        i===3?flag(75,137,'沿河向下游 →',126,blue):
        i===44?flag(81,137,rain?'大雨 · 自然因素':'小雨 · 自然因素',139,blue):
        flag(70,137,'河床留沙 '+deposit,115,coral);
      const art=skybox()+hill+gates+metrics+change+drag(3,stones,2.9)+rail(3,step,0,100,'输送进度','%');
      const why={2:'中游坡面侵蚀可为下游提供泥沙。到达量超过这一段的搬运能力，才在这里形成净淤积。',3:'坡面覆盖先减少进入沟道的泥沙，沟口再拦住一部分。两项措施作用的位置不同。',18:'对比两种做法时保持雨量和坡面等条件一致。看沟口前后的差，可以区分少流失与多截留。',44:'降雨属于自然条件。保留植被或增设拦截措施会改变泥沙通量，不能把作用全部归在降雨上。'}[i];
      return [art,'每点代表一份。按全程计算，入沟 '+lost+' − 沟口截留 '+caught+' = 下游收到 '+passing+' 份，其中 '+deposit+' 份留在下游。',why+' 图中只演示相对关系，不能代替水文实测。'];
    });

  for(const i of [12,23])lesson(i,i===12?'调大入流量。点水面切换外河条件，再横拖排出读数，比较洼地积水。':
    '把峡谷来水调到和排出能力相同。再减少蒸发或下渗，看谷底水量如何变化。',
    [R('蒸发',0,5,i===23?3:0,'份'),R('下渗',0,5,i===23?2:0,'份')],
    ([incoming,capacity,blocked,evap,seep])=>{
      const out=blocked?capacity/2:capacity,end=40+incoming-out-evap-seep;
      // The cross-section has width 119 + 1.8 d at depth d above its floor.
      // Invert 119 d + 0.9 d² so a unit of water always occupies the same area.
      const depth=q=>2*182*q/(119+Math.sqrt(119**2+3.6*182*q));
      const z=depth(end),level=133-z,west=90-z,east=209+.8*z,ref=133-depth(40);
      const channel=blocked?73:118;
      const shore=fill([[0,43],[90,133],[209,133],[274,51],[295,85],[360,68],[360,158],[0,158]],'#ba8e5e');
      const water=fill([[west,level],[east,level],[209,133],[90,133]],sea,blue);
      const landscape=i===23?p('M0 93L65 23L111 74L182 39L254 84L312 35L360 77V145H0Z','#9cb9ba')+
        p('M48 42L65 23L85 45L64 37Z',paper)+p('M287 55L312 35L334 54L318 49Z',paper):'';
      const stage=skybox()+landscape+d(166,45,11,'#ffce70')+shore+poly([[0,43],[90,133],[209,133],[274,51]],jade,4)+
        b(295,channel,65,156-channel,sea,1)+tap(2,1-blocked,(end?water:'')+flag(148,115,'存 '+end+' 份',92)+b(96,72,110,59,'transparent'))+
        l(37,ref,253,ref,paper,1.7,'4 4')+l(255,ref,279,ref,ink,1.4,'4 4')+
        (incoming?pointer(9,51,73,81,blue,1+incoming/6):'')+(out?pointer(232,120,320,120,blue,1+out/6):'')+
        (evap?pointer(139,level,132,49,coral,1+evap):'')+(seep?pointer(190,124,190,151,blue,1+seep):'')+
        drag(0,flag(53,20,'流入 '+incoming,86,blue),3)+drag(1,flag(304,20,'排出 '+out,90,blue),3)+
        flag(177,20,blocked?(i===12?'外河顶托':'排水不畅'):'正常排出',89,blocked?coral:jade)+
        b(0,156,360,44,ink,0)+t(70,183,'蒸发 '+evap,paper)+t(174,183,'下渗 '+seep,paper)+t(281,183,'变化 '+(end>40?'+':'')+f(end-40),gold);
      return [stage,'起始水量 40 份。40 + '+incoming+' − '+out+' − '+evap+' − '+seep+' = '+end+' 份。虚线是起始水位。'+(blocked?'受阻时示例排出能力减半。':''),
        i===12?'低地来水大于各项排出时会积水。考虑坡地产流、低地汇水以及外河条件，不能只比较地势。':'谷盆易汇集周边来水，蒸发和下渗也会带走水分。积水持续时间还要看长期收支，不能只凭一次观测判断湿地演变。'];
    });

  const slopes={9:'在平原或坡地上划出保留区。移动分界后，对比可连用的地块与地表高差。',
    11:'给坡面分段，再隐藏供水记录。哪项条件能从坡形判断，哪项还需要另查？',
    28:'比较单向坡和盆地。调节高差与分段，观察坡向、汇水低点和整块地的宽度。'};
  for(const i of [9,11,28])lesson(i,slopes[i],[C('地形',['单向坡','盆地'],i===28?1:0),
    i===9?R('保留地宽',0,10,5,'格'):C('供水',['待核实','有记录'],1)],
    ([height,n,basin,extra])=>{
      const col=30/n,dx=300/n,y=x=>124-height*12*(basin?Math.abs(2*x-1):1-x);
      const profile=dots(30,u=>[22+300*u,y(u)]);
      const platform=rep(n,j=>{
        const x=22+dx*j,z=y((j+.5)/n),right=x+dx,wet=i!==9&&extra===1;
        return fill([[x,z],[right,z],[right+14,z-14],[x+14,z-14]],wet?'#8accba':grass,jade)+
          fill([[x,z],[right,z],[right,148],[x,148]],j%2?'#d5a365':sand,'#c89054')+
          l(x,z,right,z,jade,2.5)+rep(3,k=>at(x+dx*(k+.5)/3+5,z-6,p('M0 0L-4 -7M0 0V-9M0 0L5 -7','none',jade,1.7)));
      });
      const reserve=i===9?b(22,36,extra*10,112,'#aa583c44',0)+l(22+extra*10,35,22+extra*10,149,coral,2)+grip(22+extra*10,105,3,10):'';
      const text=i===9?'范围外 '+(30-extra)+' 格':extra?'供水有记录':'供水待核实';
      const art=skybox()+platform+poly(profile,ochre,2)+reserve+
        tap(2,1-basin,flag(57,18,basin?'盆地':'单向坡',86,jade))+
        flag(169,18,'段宽 '+f(col)+' 格',113)+flag(291,18,text,111,i===9?coral:blue)+
        grip(328,124-height*12,0,-12,true)+rail(1,n,1,7,'地块分段',' 段');
      return [art,'总投影宽 30 格，分 '+n+' 段，每段约 '+f(col)+' 格。'+(height===0?'当前地面平坦。':basin?'两侧高，中间低。':'左高右低。')+
        (i===9?'橙线左侧保留 '+extra+' 格。':'供水信息与高差分开记录。'),
        i===9?'平坦连片有利于机械连续作业。橙线只是示意，判断地块能否变更用途须对照实际保护范围，不能只看坡度。':
          i===11?'同样温暖湿润，低平、能灌能排的连片地更有利于水田耕作。丘陵种茶还要核对土壤、坡度和种植记录。没有供水记录不等于缺水。':
          '棕线为原地形剖面。盆地和坡地的地势走向不同，低处易汇水，但不等于一定适合某种作物。'];
    });

  for(const i of [16,38])lesson(i,i===16?'点两侧箭头改变板块运动方向，再拖动时间。先确定边界两边的标记，再看相互距离。':
    '让两侧标记向同一方向移动。只改一侧的速度，能否把相互远离变成靠近？',
    [R('经过时间',0,4,2,'步'),C('参考系',['固定参照','跟随左侧'],i===38?1:0)],
    ([left,right,speed,time,relative])=>{
      const v=left?-2:2,w=right?speed:-speed,base=relative?v:0,change=(w-v)*time;
      const x=102+4*(v-base)*time,u=258+4*(w-base)*time;
      const direction=w>v?'远离':w<v?'靠近':'间距不变';
      const border=dots(24,t=>[180+5*sin(t*21),t*155]);
      const slabs=fill([[0,0],...border,[0,155]],'#f4d9b1')+fill([[360,0],...border,[360,155]],'#b1ded4')+
        poly(border,ink,2.1);
      const one=(a,z,k,c,label,vel,opt)=>tap(k,1-opt,l(a,69,z,69,c,1.5,'3 2')+d(a,69,8,'none',c)+
        d(z,69,7,c,paper,1.5)+pointer(a,37,a+18*vel,37,c,3)+flag(a,16,label,109,c)+b(a-52,25,104,25,'transparent'));
      const guide=i===16?flag(80,112,'亚欧板块',99,ochre)+flag(280,112,'印度洋板块',112,jade):
        rep(9,j=>l(22+j*39,107,22+j*39,116,ink,1.4));
      const art=skybox()+slabs+guide+one(102,x,0,ochre,'甲 '+(left?'←':'→')+' 2',v,left)+one(258,u,1,jade,'乙 '+(right?'→':'←')+' '+speed,w,right)+
        l(x,92,u,92,ink)+l(x,85,x,98,ink)+l(u,85,u,98,ink)+flag(180,93,(39+change)+' 格',72)+
        flag(82,139,'相对趋势 · '+direction,148)+tap(4,1-relative,flag(277,139,relative?'跟随甲':'固定参照',132,blue))+
        rail(3,time,0,4,'经过时间',' 步');
      return [art,'箭头显示相对固定参照的速度。'+time+' 步后，间距从 39 格变为 '+(39+change)+' 格。'+
        (relative?'跟随甲观察，甲保持原位。':'虚圈标出初始位置。'),
        i===16?'先读界线两侧的名称，这里为亚欧板块和印度洋板块的交界。箭头仅供试验，不能据此推断地震时间。':
          '乙的速度减甲的速度为 '+(w-v)+' 格/步。相对速度为负时靠近，为正时远离。这里只比较垂直于边界的运动分量。'];
    });

  for(const i of [7,29])lesson(i,i===7?'上下移动巡游路线。点选湿地里的观察范围，比较繁殖期和迁徙期的记录。':
    '把航线移近或移离保护水域。先看范围，再看不同季节的记录，区分路线重叠与实际影响。',
    [R('范围半径',18,48,i===7?33:29,'格',1),C('时期',i===7?['繁殖期','迁徙期']:['春季','秋季'],i===29?1:0)],
    ([route,info,r,season])=>{
      const cy=season?99:74,x=165,y=27+1.12*route;
      const distance=Math.abs(y-cy),overlap=distance<=r;
      const half=overlap?Math.sqrt(max(0,r*r-distance*distance)):0;
      const species=i===7?['巢位','停歇点']:['产卵场','索饵场'];
      const coast=p('M0 0H63Q101 17 67 42L92 59Q104 86 61 99T87 155H0Z',grass,jade)+
        p('M360 0H293L317 38Q264 45 288 67T306 98Q258 117 280 155H360Z',sand,ochre);
      const water=rep(5,j=>p('M83 '+(28+j*28)+'q40 -9 83 0t110 0','none','#77afbd',1.5));
      const places=rep(5,k=>{
        const a=k*2.4,px=x+.62*r*cos(a),py=cy+.68*r*sin(a);
        return at(px,py,i===7?p('M-6 0Q-2 -6 0 1Q2 -6 6 0','none',ink,1.9):p('M-5 -4L-1 0Q5 -4 8 0Q5 4 -1 1L-5 4Z',ink));
      });
      const mark=tap(1,1-info,d(x,cy,r,'#fce5a1cc',ochre,2)+(info?places:'')+
        flag(265,17,info?species[season]:'补观察',93,ochre));
      const track=drag(0,l(63,y,303,y,blue,2.6,'6 4')+(overlap?l(x-half,y,x+half,y,coral,4):'')+
        at(238,y,fill([[-17,-6],[17,-6],[10,4],[-8,4]],paper,ink)+b(-9,-14,16,8,blue,1))+
        l(70,y,312,y,'transparent',19),1.12,true);
      const shore=i===7?rep(8,k=>tree(14+(k%3)*20,90+floor(k/3)*28,.53)):
        b(7,76,18,67,ochre,1)+rep(3,k=>b(20,84+k*22,42,8,paper,1,ochre));
      const art=skybox('#b8e0e8')+water+coast+shore+mark+track+grip(317,y,0,1.12,true)+
        flag(66,17,overlap?'触及范围':'没有相交',98,overlap?coral:jade)+rail(2,r,18,48,'范围半径',' 格');
      return [art,'航线到中心相距 '+f(distance)+' 格。'+(overlap?'范围内线段约 '+f(2*half)+' 格。':'路线在圆形范围外。')+
        (info?'图中小图标标记'+species[season]+'。':'点圆形范围可看本期的示例记录。'),
        (i===7?'水位、食物与人为扰动都可能影响鸟类栖息。':'不同时间的资源利用和保护范围会有变化。')+'只有空间重叠信息，还不能断定实际影响的大小。'];
    });

  for(const i of [19,50])lesson(i,i===19?'拖动船只通过河道。比较最浅处与当前水深，再改变水流，检查题中两条约定。':
    '横拖船只经过港湾，在图中点浪花切换条件。检查深度与风浪两个因素。',
    [R('航程',0,100,58,'%',1),R('局部浅滩',0,3,i===19?2:0,'格',1)],
    ([depth,bad,progress,bank])=>{
      const trough=u=>max(0,1-Math.abs(u-.62)*4);
      const atDepth=u=>depth-bank*trough(u);
      const y=52,x=32+progress*2.95,local=atDepth(progress/100);
      const bottom=dots(50,q=>[32+295*q,y+6*atDepth(q)]);
      const waves=dots(90,q=>[360*q,y+(bad?4:1)*sin(q*16*PI)]);
      const hazard=i===19?'水流':'风浪',text=bad?(i===19?'湍急':'较大'):(i===19?'较缓':'较小');
      const hull=at(x,y,p('M-25 -8H25L15 8H-13Z',paper,ink,2)+b(-13,-18,20,10,blue,1)+l(0,-18,0,-27,ink));
      const edge=i===50?rectPier():p('M0 38L18 23L42 73H0Z',grass)+p('M318 69L347 28L360 36V78Z',grass);
      function rectPier(){return b(302,38,58,7,ochre,1)+rep(4,j=>b(312+j*14,45,3,22,ochre))}
      const art=skybox()+fill([...waves,[360,155],[0,155]],'#97cfdc')+
        fill([[0,52],...bottom,[360,52],[360,155],[0,155]],sand,ochre,2)+
        l(23,y+48,338,y+48,coral,1.5,'6 4')+
        edge+tap(1,1-bad,poly(waves,blue,2.1)+poly(waves,'transparent',16)+flag(277,17,hazard+text,110,blue))+
        l(x,y,x,y+6*local,jade,3)+d(x,y+6*local,4,gold,ink)+drag(2,hull,2.95)+flag(87,17,'水深 '+f(local)+' 格',135,jade)+
        flag(245,140,'最浅 '+(depth-bank)+' 格',114,depth-bank<8?coral:jade)+rail(2,progress,0,100,'沿途位置','%');
      return [art,'给定例子中，深度门槛为 8 m，每格 1 m。全程最浅 '+(depth-bank)+' m。'+
        (depth-bank>=8?'深度符合。':'有浅段不符合。')+hazard+text+'，'+(bad?'另一条件不满足。':'另一条件符合。'),
        (i===19?'地势平缓是区域背景，还要比较具体河段的水深与水流。':'评价港湾时，水深和遮蔽条件需要分别记录。')+'这里仅练习筛选资料，不能用于实际通航判断。'];
    });

  for(const i of [31,46])lesson(i,i===31?'拉动分界线比较两时次的云区。再叠加地面记录，检验有云处是否一定有降雨。':
    '先用两张云图提出假设，再打开第三次观测查证。红点是同一座观察站。',
    [R('站点位置',10,90,i===31?55:72,'格'),C('核对',['只看云图','加地面记录','第三次观测'],i===46?2:0)],
    ([split,idea,station,compare])=>{
      const x=26+split*3.08,s=26+station*3.08;
      const deck=(start,end,time,idx)=>{
        const cx=111+idx*52,cy=[85,83,65][idx];
        const count=28;
        const pixels=rep(count,k=>{
          const left=max(start,26+k*11),right=min(end,37+k*11);
          if(right<=left)return '';
          return rep(10,j=>{
            const xx=31.5+k*11,y=37+j*11;
            const a=hypot((xx-cx)/78,(y-cy)/36),q=hypot((xx-cx+43)/48,(y-cy-20)/29);
            const inside=min(a,q)<1;
            return b(left,32+j*11,right-left,11,inside?(min(a,q)<.58?paper:'#cbe3eb'):
              ((xx+sin(y/13)*21<96||xx+sin(y/19)*16>265)?'#95b980':'#408da7'),0);
          });
        });
        return pixels+(end-start>63?flag((start+end)/2,16,time,58,blue):'');
      };
      const later=compare===2;
      const top=deck(26,x,'08 时',0)+deck(x,334,later?'12 时':'10 时',later?2:1);
      const dashed=idea?l(160,94,269,94,coral,2,'4 4')+pointer(256,94,271,94,coral,2):'';
      const col=31.5+11*floor((s-26)/11);
      const inCloud=(z,y)=>min(hypot((col-z)/78,(92-y)/36),hypot((col-z+43)/48,(72-y)/29))<1;
      const wet=compare===1&&station>=35&&station<=53;
      const present=compare===1?flag(244,135,wet?'10 时有雨':'10 时无雨',123,wet?blue:ink):'';
      const art=skybox(mist)+top+dashed+present+l(x,31,x,143,ink,2)+grip(x,53,0,3.08)+
        drag(2,readout(s,92,coral),3.08)+rail(0,split,0,100,'前图占比','%');
      return [art,'浅色和白色表示云区。站点第 '+station+' 格，08 时'+(inCloud(111,85)?'有云':'无云')+'，'+
        (later?'12 时'+(inCloud(215,65)?'有云':'无云'):'10 时'+(inCloud(163,83)?'有云':'无云'))+
        '。'+(compare===1?'10 时地面记录为'+(wet?'有雨。':'无雨。'):'未叠加地面记录。')+(idea?'橙色虚线只是假设的东移路径。':'未叠加假设。'),
        i===31?'两幅图分别表示各时次观测，拖动分界不会改变时间。云图不能单独说明地面降雨，需另核对同地点同时间的记录。':
          '先提出向东平移的假设。12 时的云区又向北偏，不能把前两次的位置差直接当成后一次观测。'];
    });

  for(const i of [51,52])lesson(i,i===51?'点山坡改变来向，横拖气团观察它在山前与山后怎样升降。再改变山脊高度，核对迎风坡的成云位置。':
    '以风来的一侧为海岸。改变水汽和山高，沿剖面追踪气团，考察沿海与山后内陆的差异。',
    [R('山脊高度',4,12,10,'格'),C('剖面',['地形','降水条件'],i===52?1:0)],
    ([fromEast,dry,position,height,layer])=>{
      const shape=q=>max(0,1-Math.abs(2*q-1));
      const base=136,peak=height*8,world=q=>[22+316*q,base-peak*shape(q)];
      const elev=height*shape(position/100),west=position<50,up=fromEast?!west:west;
      const text=position===50?'到达山脊':up?'沿迎风坡上升':'沿背风坡下降';
      const incoming=fromEast?'东':'西',threshold=dry?14:5;
      const q=position/100,[px,py]=world(q);
      const fog=elev>=threshold&&(up||position===50);
      const hill=fill([[0,155],[0,136],...dots(40,world),[360,136],[360,155]],'#b7d792')+
        fill([[22,136],[180,base-peak],[338,136],[338,155],[22,155]],'#ccb182')+
        poly(dots(40,world),jade,3);
      const climate=rep(20,j=>{
        const q=(j+.5)/20,[x,y]=world(q),rising=fromEast?q>.5:q<.5;
        const cond=max(0,height*shape(q)-threshold);
        if(layer)return b(x-5,143-7*cond*(rising?1:.09),10,max(1,7*cond*(rising?1:.09)),rising?blue:ochre,2);
        return rising&&cond?rep(3,k=>l(x-5+k*5,y-12,x-7+k*5,y-5,blue,1.5)):tree(x,y,cond ? .37 : .28);
      });
      const route=poly(dots(36,u=>{const [x,y]=world(u);return [x,y-17]}),blue,1.8);
      const winds=rep(2,j=>{
        let [x1,y1]=world(.08+j/2),[x2,y2]=world(.32+j/2);
        return tap(0,j,(fromEast?pointer(x2,y2-17,x1,y1-17):pointer(x1,y1-17,x2,y2-17))+
          flag(70+j*220,18,(j?'东':'西')+'坡 · '+(fromEast===j?'迎风':'背风'),106,j===fromEast?blue:ink)+
          b(30+j*154,39,138,111,'transparent'));
      });
      const shore=i===52?b(fromEast?334:0,133,26,22,blue,0)+t(fromEast?347:13,149,'海',paper,12):'';
      const art=skybox()+hill+climate+shore+route+winds+
        drag(2,cloud(px,py-18,.72,fog?'#feffff':'#c3d2d5')+d(px,py-18,6,gold,ink),3.16)+
        rail(2,position,0,100,'西 → 东',' 格');
      return [art,incoming+'坡迎风。气团'+text+'，高出山脚约 '+f(elev)+' 格。'+
        (dry?'水汽很少，本例未达到成云条件。':height<threshold?'山高不足以达到示例成云高度。':'迎风坡第 5 高度格起具备示例成云条件。')+
        (layer?'竖条只表示相对条件。':''),
        i===51?'空气沿迎风坡抬升时通常冷却，水汽充足时容易成云。越过山脊后气流下沉，通常转暖。':
          '示例把来流一侧视作沿海。水汽来源、迎风坡抬升和山地阻挡共同影响降水，不能只按离海距离判定。'];
    });

  // Perspective projection for a sphere of unit radius. A surface point can be
  // seen precisely when the segment to the camera does not re-enter the sphere.
  const toRad=v=>v*PI/180;
  for(const i of [39,49])lesson(i,i===39?
    '横拖球面改变相机方位。给标记换经纬位置，再切换远眺和近看，找出刚好看不到标记的角度。':
    '在不同方向观察球形模型。用旁边的俯视剖面检查视线，思考单张照片能否测出细小的形状差异。',
    [R('标记经度',-180,180,i===49?110:40,'°',5),R('标记纬度',-80,80,20,'°',5),R('距离档位',1,9,i===49?1:4,'档')],
    ([material,az,lon,lat,h])=>{
      // Negative angles are west/south. The globe radius is ten units.
      const D=1+h*[1,.1,.4,.5][material],lim=1/D,scale=Math.sqrt(D*D-1);
      function project(a,z){
        const theta=toRad(a-az),phi=toRad(z),v=cos(phi)*cos(theta),s=63*scale/(D-v);
        return [98+s*cos(phi)*sin(theta),78-s*sin(phi),v>=lim-1e-10];
      }
      function visibleCurve(fn){
        let pen='';
        for(let k=0;k<=90;k++){
          const [x,y,ok]=fn(k/90);
          if(ok)pen+=(pen&&pen.at(-1)!==' '?'L':'M')+pt([x,y]);
          else if(pen)pen+=' ';
        }
        return pen.trim()?p(pen.trim(),'none','#a2d9cc',1.1):'';
      }
      const grid=rep(18,j=>visibleCurve(q=>project(j*20-180,q*180-90)))+
        rep(9,j=>visibleCurve(q=>project(az-90+q*180,j*20-80)));
      const [x,y,seen]=project(lon,lat);
      const E=[265,77],observer=toRad(az),ray=(angle,r)=>[E[0]+r*sin(angle),E[1]-r*cos(angle)];
      const alpha=Math.acos(lim),size=39/D,eye=ray(observer,39);
      const region=dots(48,k=>ray(observer+(2*k-1)*alpha,size));
      const cross=wireEye();
      function wireEye(){
        return d(...E,size,sky,blue)+fill([E,...region],mint,jade)+poly([region[0],eye,region.at(-1)],ochre)+
          d(...eye,4.6,gold,ink)+d(...E,2,blue)+poly(region,jade,2.8);
      }
      const ratio=f(50*(1-lim)),names=['远眺','近看','类比','环行'];
      const art=skybox()+drag(1,d(98,78,64,'#1e6c83',ink,1.5)+grid+(seen?readout(x,y):'')+d(98,78,66,'transparent'),.9)+
        b(181,7,171,141,paper,10)+cross+flag(265,20,'可见约 '+ratio+'%',134,blue)+
        flag(265,133,seen?'标记可见':'标记在视界外',125,seen?jade:coral)+rail(1,az,-90,90,'观察角','°');
      const note=['视线与球面相切处是可见边界。','相机靠近能看清局部，但同时看到的球面范围更小。',
        '用球代替真实地球，能说明可见范围，不能据此认为地球是完美的球。','沿同一纬圈不断变换观察位置，可以拼接不同方向的记录。'][material];
      return [art,names[material]+'。球半径取 10 格，相机离球面 '+f((D-1)*10)+' 格。视野足够宽时，可见球面约占 '+ratio+'%。'+
        (seen?'标记位于可见区域。':'球面挡住了到标记的视线。'),note+(i===49?'判断细微扁率还需要精细测量。':'右图为通过球心和相机的截面。')];
    });

  const bodies=['水星','金星','地球','火星','木星','土星','天王星','海王星'];
  for(const i of [32,42,45])lesson(i,i===32?'点行星看它在轨道序列中的位置。切换示意间距，比较相邻行星和图上距离。':
    i===42?'先核对行星顺序，再拉动视角改变轨道投影。判断这张示意图能否用来测真实距离。':
    '从太阳向外找第三条轨道。点中地球，核对它相邻的两颗行星。图不按真实大小、周期或距离绘制。',
    [R('视角倾斜',0,65,i===45?0:i===42?55:25,'°',5),R('转动图面',0,360,i===42?115:i===45?310:25,'°',5)],
    ([selected,compact,tilt,turn])=>{
      const radius=j=>compact?14+53*Math.sqrt((j+1)/8):13+6.75*(j+1);
      const atOrbit=(r,a)=>[83+r*cos(a),78+r*sin(a)*cos(toRad(tilt))];
      const point=(j)=>atOrbit(radius(j),toRad(turn+[12,173,72,233,127,286,31,212][j]));
      const rings=rep(8,j=>poly(dots(48,u=>atOrbit(radius(j),tau*u)),selected===j?gold:'#567b95',j===selected?2.2:1));
      const planets=rep(8,j=>{
        const pos=point(j);
        return tap(0,j,d(...pos,j===selected?5.6:3.6,['#bfc9ca','#ecc283','#6bcbf8','#f8846a','#e3b185','#f9dda6','#99e0d8','#aebeff'][j],
          j===selected?paper:ink,1)+d(...pos,8,'transparent'));
      });
      const buttons=rep(8,j=>{
        const x=207+93*(j%2),y=24+35*floor(j/2);
        return tap(0,j,chip(x,y,83,(j+1)+' '+bodies[j],j===selected));
      });
      const guide=i===32?l(83,78,83+radius(selected),78,paper,1.5,'3 2'):
        i===45?d(...point(2),10,'none',gold,1.5):'';
      const art=skybox('#102f46')+rings+guide+d(83,78,10,gold,ivory,1.8)+planets+buttons+
        drag(3,d(83,78,12,'transparent'),.4)+rail(2,tilt,0,65,'倾斜','°');
      return [art,bodies[selected]+'按轨道从内向外排行第 '+(selected+1)+'。'+(selected?'内邻'+bodies[selected-1]+'。':'没有更靠内的行星。')+
        (selected<7?'外邻'+bodies[selected+1]+'。':'没有更靠外的八大行星成员。'),
        ['图面旋转、改变倾角或压缩外侧间距都不改变顺序。','示意图能比较相邻关系，不能量实际距离，也不显示同一时刻的真实位置。','地球位于金星与火星的轨道之间，按离太阳由近及远排行第三。'][[32,42,45].indexOf(i)]];
    });

  const zones=['热带雨林','热带草原','热带沙漠','热带季风','高原山地','无资料'],short=['雨林','草原','沙漠','季风','高山','空白'],colors=['#347c5b','#add577','#dfb478','#bf8581','#97866f','#87c5e4'];
  const belts=[[5,0,0,0,1,1,0,0,4,5],[5,2,1,1,2,2,2,3,1,5],[5,1,1,1,0,0,3,1,4,5]];
  for(const i of [43,48])lesson(i,i===43?'点一行切换样带，沿同一行向东移动，找出相邻色块改变的位置。示范图只演示读法。':
    '固定同一列，再改变纬度。比较雨林和草原标记相接的位置。色块只用于练习读图，未表示真实面积。',
    [C('对照',['东西相邻','南北相邻'],i===43?0:1),C('标注',['气候类型','突出雨林和草原'])],
    ([band,index,vertical,emphasis])=>{
      const order=[1,0,2],r=order.indexOf(band),chosen=belts[band][index],names=['赤道','北回归线','赤道以南'];
      const grid=rep(3,y=>tap(0,order[y],b(2,10+32*y,356,30,y===r?gold:mist,4)+t(37,30+32*y,names[order[y]],ink,12)+
        rep(10,x=>{
          const key=belts[order[y]][x];
          return tap(y===r?1:0,y===r?x:order[y],b(76+x*28,12+y*32,26,26,emphasis&&key>1?'#c2d1d4':colors[key],3)+
            (key<2?(key?l(83+x*28,25+y*32,94+x*28,25+y*32,jade,2):d(89+x*28,25+y*32,4,paper)):''));})));
      const guide=vertical?b(74+28*index,9,30,96,'none',4,ink,2):b(74,10+32*r,282,30,'none',4,ink,2);
      const token=b(76+28*index,12+32*r,26,26,'none',4,ivory,3)+d(89+28*index,25+32*r,4,coral,paper);
      const legend=rep(6,j=>b(6+59*j,120,12,12,colors[j],2)+t(38+59*j,132,short[j],ink,12));
      const pattern=order.map(y=>belts[y][index]);
      const compare=(vertical?order.map(y=>belts[y][index]):belts[band]).map(j=>zones[j]);
      return [skybox(mist)+grid+guide+token+legend+rail(1,index,0,9,'西 → 东'),
        names[band]+'第 '+(index+1)+' 列为'+zones[chosen]+'。'+(vertical?'从北到南':'从西到东')+'的气候类型'+(compare.some(v=>v!=='无资料')?'有'+Array.from(new Set(compare.filter(v=>v!=='无资料'))).join('、'):'待核实')+'。'+
          (i===48?(pattern.join(',')==='1,0,1'?'这一列雨林两侧均为草原。':'这一列未显示雨林两侧均为草原。'):'空白格不计入。'),
        i===43?'沿纬线固定一行，由西向东读。相同颜色再次出现只算一种。纬度相同，气候也可能不同。图例中高山指高原山地气候。':
          '保留雨林和草原两色，沿同一列核对。热带雨林常见于赤道附近，热带草原常在雨林南北两侧。示例图只演示读法。'];
    });

  const polarPrompts=['点选南极或北极。先看海陆，再叠加冰层，区分冰下的陆地和海水。','移动剖线横穿极点，比较两极中心下方的介质，再切换冰层与降水图层。'];
  for(const i of [47,54])lesson(i,polarPrompts[Number(i===54)],[R('穿越极点',0,100,i===47?50:77,'%',1),C('方向',['原位','旋转地图'],i===54?1:0)],
    ([layer,south,step,rotate])=>{
      const x=87,y=77,r=63,q=(step-50)/50,a=rotate ? .82 : 0;
      const mark=[x+q*r*cos(a),y+q*r*sin(a)];
      const radius=angle=>.64+.08*sin(5*angle)+.07*cos(3*angle);
      const land=Boolean(south)===(Math.abs(q)<=radius(q<0?a+PI:a));
      const ice=Math.abs(q)<(south ? .57 : .48),rho=south ? .57 : .48;
      const color=land?ochre:blue,name=south?'南极':'北极';
      const coast=dots(120,v=>{const k=tau*v,z=radius(k)*r;return [x+z*cos(k),y+z*sin(k)]});
      const chart=tap(1,1-south,d(x,y,r,south?sea:sand,ink)+fill(coast,south?sand:sea,ink)+
        rep(3,k=>d(x,y,(k+1)*19,'none','#d6e2e2',1))+rep(4,j=>l(x-r*cos(j*PI/4),y-r*sin(j*PI/4),x+r*cos(j*PI/4),y+r*sin(j*PI/4),'#c0d8dd',1))+
        (layer===1?d(x,y,r*rho,'#fbfffdde',blue):layer===2?rep(6,j=>d(59+11*j,52+j%2*7,2.4,paper,blue)):'')+
        l(x-r*cos(a),y-r*sin(a),x+r*cos(a),y+r*sin(a),ink)+d(x,y,3,ink));
      const section=b(177,9,172,136,paper,11)+flag(263,25,name+'中心 · '+(south?'陆地':'海洋'),139)+
        rep(40,j=>{
          const z=(j+.5)/20-1,k=Boolean(south)===(Math.abs(z)<=radius(z<0?a+PI:a));
          return b(187+j*3.8,k?67:79,3.85,k?39:27,k?sand:sea,0)+(layer===1&&Math.abs(z)<rho?b(187+j*3.8,k?57:69,3.85,10,sky,0):'');
        })+l(187+1.52*step,51,187+1.52*step,111,coral,2.5)+t(263,131,(land?'陆地':'海洋')+(layer===1&&ice?' · 有冰':''),color);
      return [skybox(mist)+chart+section+drag(2,readout(...mark),1.26*cos(a))+rail(2,step,0,100,'剖线位置'),
        name+'附近。当前点为'+(land?'陆地':'海洋')+'。'+(layer===1?(ice?'冰层覆盖该点。':'冰层没有覆盖该点。'):layer===2?'降水图层只标出记录点，未给降水量。':'左图看平面，右图看剖面。'),
        i===47?'中央是海洋还是陆地，应填海陆分布栏。降水属于气候资料，比较两区时要使用相同范围、时段和统计方法。':
          '北极中心为北冰洋，南极中心为南极大陆。白色冰层下面可能是水，也可能是陆地，读实际图时还要核对月份和图例。'];
    });
  return labs;
})();
