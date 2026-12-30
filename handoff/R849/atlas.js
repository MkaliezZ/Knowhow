// Geography investigations. The paired exercises keep their own state and data.
const atlasLabs = (() => {
  const {labs,lab,range,choose,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,ivory,paper,
    rect,dot,line,path,txt,place,repeat,pill,tap,drag,grip,chip,tree,outside,card}=projectLabKit();
  function atlas(index,...options) {
    const id='geography.r849.'+String(index).padStart(3,'0');
    lab(id,...options);
    const start=labs[id].run;
    labs[id].run=(root,result,key)=>{
      start(root,result,key);
      root.lastElementChild.classList.add('atlas-lab');
    };
  }
  const water='#4dabc8',deep='#206486',ice='#bfeafa',sand='#e6be7e';
  const cloud=(x,y,s=1)=>place(x,y,
    path('M-19 11C-36 11-33-10-19-8Q-10-27 6-13Q15-15 19-6C32-6 34 10 20 11Z','#eaf6ff',deep,1.2)+
    path('M-24 3Q-14 10 0 3T27 2Q29 12 15 11H-19Q-26 11-24 3','#bedef0'),s);
  const drop=(x,y,s=1)=>place(x,y,path('M0-9Q9 1 5 6Q0 11-5 6Q-9 1 0-9',water,deep)+dot(-2,2,1.7,paper),s);
  const drops=(x,y,h,n)=>'<g class="atlas-rain">'+repeat(n,i=>line(x+i*8,y,x+i*8-5,y+h,deep,1.8))+'</g>';
  const guide=(y=166)=>line(30,y,330,y,'#164f6b55',5);
  const slider=(i,n,step,y=166)=>guide(y)+line(30,y,30+n*step,y,jade,5)+grip(30+n*step,y,i,step);
  const wave=(x,y,n,color=paper)=>repeat(n,i=>path('M'+(x+i*24)+' '+y+'q6 -5 12 0t12 0','none',color,1.5));
  atlas(1,'把天空分成十份','cloud-cover','每格代表一成天空。拖动黄钮改变云量，再试试同样云量下换一份降水记录。',
    [range('云遮住的份数',0,10,4,'成'),choose('观测记录',['未下雨','有阵雨'])],'核对云量用语',([n,rain],show)=>{
      const word=n<3?'晴':n<6?'少云':n<9?'多云':'阴';
      let art=rect(0,0,360,200,'#a7d6ef',0)+repeat(10,i=>{
        const x=52+i%5*64,y=37+Math.floor(i/5)*59;
        return tap(0,i+1,rect(x-30,y-25,60,50,'#86c3e3',9,'#f6fbff',2)+
          (i<n?cloud(x,y-2,.85):'')+txt(x,y+19,i+1,ink,12));
      });
      art+=rect(0,129,360,71,'#edf8f6',0)+slider(0,n,30,172)+
        txt(19,149,'云量 '+n+'/10',ink,14,'start')+txt(338,149,rain?'另记阵雨':'未下雨',deep,14,'end');
      if(show)art+=pill(180,143,78,word);
      return [art,'天空共十格，'+n+' 格有云。另查降水记录。',n+' 成对应“'+word+'”。试试 2 和 3、5 和 6、8 和 9 成的分界。云量不能单独确定有没有降水。'];
    });
  atlas(2,'雨量计的两扇时间窗','rain-window','一场雨在前 12 小时内落完，后 12 小时无雨。累计量相同，改看全天，等级会变吗？',
    [range('累计雨量',30,69,44,'毫米'),choose('统计时段',['前12小时','全天24小时'])],'核对降水等级',([mm,day],show)=>{
      const level=day&&mm<50?'大雨':'暴雨',y=166-mm*1.8;
      const art=rect(0,0,360,200,sky,0)+card(15,10,125,178)+rect(38,y,58,166-y,water,1)+
        path('M38 30V166H96V30','none',ink,2)+repeat(8,i=>line(89,166-i*18,99,166-i*18,ink,1.5)+txt(115,170-i*18,i*10,ink,12))+
        grip(66,y,0,-1.8,true)+txt(78,26,'毫米')+cloud(195,39,.96)+drops(180,54,31,5)+dot(298,53,18,gold)+
        rect(152,93,98,30,mint,5)+rect(251,93,98,30,day?mint:paper,5)+txt(201,113,mm+' mm')+txt(300,113,'0 mm')+
        path('M154 129v7H'+(day?346:247)+'v-7','none',jade,2)+txt(199,154,'前12小时',ink,13)+txt(301,154,'后12小时',ink,13)+
        (show?pill(249,177,148,(day?24:12)+' 小时 · '+level):txt(247,182,'改变统计区间',deep));
      return [art,(day?24:12)+' 小时合计 '+mm+' 毫米。黄钮可上下拖动。',level+'。暴雨的起点在 12 小时是 30 毫米，在 24 小时是 50 毫米。尝试把雨量调到 49 和 50 毫米。'];
    });
  atlas(4,'同一场雪，两把尺','snow-water','只看刚落下的新雪，假设没有流失。保持水量不动，比较雪层压实前后。',
    [range('融水厚度',2,10,6,'毫米'),choose('同一批雪',['松散','较密','压实'])],'比较厚度',([mm,n])=>{
      const factor=[2,1,.5][n],depth=mm*factor,y=163-depth*6;
      const art=rect(0,0,360,200,'#b9dce9',0)+rect(0,163,360,37,'#78979c',0)+
        rect(23,y,137,163-y,paper,2)+repeat(24,i=>dot(28+(i*41)%122,y+((i*23)%91+4)/100*(163-y),1.5,sky))+
        line(164,43,164,163,ink,2)+repeat(5,i=>line(158,163-i*30,170,163-i*30,ink)+txt(183,167-i*30,i*5,ink,12))+
        rect(231,163-mm*12,77,mm*12,water,0)+path('M231 40V163H308V40','none',deep,2)+
        repeat(6,i=>line(300,163-i*24,315,163-i*24,deep)+txt(330,167-i*24,i*2,ink,12))+
        grip(266,163-mm*12,0,-12,true)+pill(94,22,133,'雪深 '+depth+' 厘米',deep)+pill(267,22,140,'融水 '+mm+' 毫米')+
        txt(100,187,'积雪尺 · 厘米',paper)+txt(269,187,'水量尺 · 毫米',paper);
      return [art,'左右尺的单位和比例不同。示例中，同体积雪的质量是水的 '+[5,10,20][n]+'%。',
        '按相同底面积比较，'+depth+' 厘米这样的雪融化成 '+mm+' 毫米水。疏密变化会改变雪深，不能固定按一个倍数换算。'];
    });
  atlas(5,'追踪一滴过冷雨','precipitation-phase','拖动时间轴，在接触树枝的前后各停一次。换成冰雹，哪个阶段已经是冰？',
    [range('降落进度',0,10,5,'格'),choose('降水',['过冷雨滴','冰雹'])],'检查物态',([n,hail],show)=>{
      const y=44+Math.min(8,n)*9.7;
      const iceBall=(x,y)=>dot(x,y,12,ice,deep,1.8)+dot(x-3,y-3,5,paper);
      const art=rect(0,0,360,200,sky,0)+cloud(168,21,1.1)+line(180,41,180,126,deep,1,'4 5')+
        path('M31 154Q90 138 188 132T329 125M110 137L78 105M247 129L270 84','none','#825336',11)+
        (!hail&&n>=8?path('M146 131Q161 123 182 125T215 127L211 139L196 139L186 150L180 140L148 142Z',ice,deep,1.5):
          hail?iceBall(180+(n>8?(n-8)*20:0),y-(n>8?15:0)):drop(180,y,1.6))+
        txt(65,37,'冷树枝',ochre)+line(61,46,87,106,ochre,1.5,'4 4')+slider(0,n,30,177)+
        (show?pill(282,42,126,hail?'空中已结冰':n<8?'仍是液态':'接触后结冰',deep):'');
      return [art,(n<8?'接触之前':n===8?'刚接触冷树枝':'接触以后')+'。观察树枝上有没有连续的冰层。',
        hail?'冰雹在到达树枝前已经是固态。':'冻雨中的过冷水滴碰到冷物体后冻结。温度低于零摄氏度的水滴仍可能保持液态。'];
    });
  atlas(7,'沿观测线找界标','dust-visibility','假定站点周围都是沙尘。拖动观测线，比较一千米界标刚好能看清和看不清时的记录。',
    [range('水平能见度',600,2600,1300,'米',100),choose('地面情况',['强风卷沙','弱风悬尘'])],'检查现象',([d,weak],show)=>{
      const x=30+d*.12,word=weak?'浮尘':d<1000?'沙尘暴':'扬沙';
      let art=rect(0,0,360,200,'#efddbb',0)+dot(293,45,25,'#fff2cb')+
        path('M0 112Q112 90 168 109T360 100V200H0Z',sand)+
        repeat(5,i=>{const a=90+60*i;return line(a,77,a,140,ink,3)+rect(a-20,72,40,24,paper,4)+txt(a,88,(i+1)*500,ink,12)})+
        rect(x,0,360-x,147,'#d7b17dee',0)+repeat(weak?24:85,i=>dot((i*67)%360,55+(i*53)%81,1.5,'#8d55255c'))+
        line(30,106,30,143,ink,4)+dot(30,100,8,jade)+line(30,100,x,100,jade,2,'4 3')+
        line(x,49,x,178,ochre,2)+grip(x,173,0,.12)+txt(14,32,'界标距离 · 米',ink,14,'start');
      if(show)art+=pill(271,27,100,word,ochre);
      return [art,'观测线长 '+d+' 米。'+(weak?'当地风弱，细尘悬浮。':'强风持续卷起地面沙尘。'),
        weak?'示例为浮尘。先看有没有明显起沙，再判断水平能见度。':word+'。强风明显起沙时，1000 米整仍在扬沙范围，低于 1000 米才进入沙尘暴或更强等级。'];
    });
  const bolt=(x,y,s=1)=>place(x,y,path('M-7-24L-17 4H-4L-10 25L16-7H5L15-24Z',gold,ochre,1.5),s);
  atlas(3,'回放一场短雨','shower-trace','逐格回放降水记录。保持雨量曲线不变，比较有没有同时记录到雷暴。',
    [range('回放位置',1,11,6,'格'),choose('同时观测',['未见雷暴','伴有雷暴'])],'给这场雨命名',([n,storm],show)=>{
      n--;
      const trace=[0,0,0,6,3,9,5,2,0,0,0],r=trace[n],x=30+n*30;
      const art=rect(0,0,360,200,r&&storm?'#a1bfd0':sky,0)+cloud(62,30,1.1)+(r?drops(45,45,24,5):'')+
        (storm&&r?bolt(105,46,.6):'')+txt(336,32,r?'正在降雨':n<3?'尚未开始':'雨已停',ink,15,'end')+
        txt(336,57,storm&&r?'有雷暴':'无雷暴',deep,14,'end')+rect(0,76,360,124,'#f7faf5',0)+
        repeat(11,i=>tap(0,i+1,rect(19+i*30,89,22,66,'#e0eeeb',4)+rect(19+i*30,155-trace[i]*7,22,trace[i]*7,n===i?orange:water,3)))+
        (show?pill(72,95,96,storm?'雷阵雨':'阵雨'):'')+grip(x,177,0,30);
      return [art,'每格时长相同，柱越高说明该段雨量越大。第 '+(n+1)+' 格'+(r?'有雨':'无雨')+'。',
        (storm?'阵雨时有雷暴，记为雷阵雨。':'雨来得急，雨势有变化，突然停止，可记阵雨。')+'图上没有给出累计毫米数和完整时段，不能据此报雨量等级。'];
    });
  atlas(6,'给朦胧远景补证据','haze-samples','两次观测里远处楼群都看不清。点选观测日，拖开下方颗粒观察窗，哪条证据能帮助判断？',
    [choose('观测日',['甲日','乙日']),range('颗粒观察窗',0,10,4,'格')],'结合资料辨认',([day,n],show)=>{
      const x=49+n*26,art=rect(0,0,360,200,sky,0)+repeat(7,i=>{
        const y=44+(37*i)%54;
        return rect(2+i*52,y,44,158-y,deep,1)+repeat(3,k=>rect(10+i*52+10*k,y+9,6,12,ivory,1));
      })+rect(0,0,360,200,'#edf1ebd9',0)+line(30,111,330,111,ink,1,'4 3')+
        place(x,111,dot(0,0,49,ink)+dot(0,0,45,'#e5f8f7')+repeat(11,i=>{
          const a=2.4*i,d=10*Math.sqrt(i),u=d*Math.cos(a),v=d*Math.sin(a);
          return day?place(u,v,path('M-5-3L3-6L7 4L-4 6Z','#8f7252'),.7,i*27):dot(u,v,5,water,deep)+dot(u-1,v-2,1.5,paper);
        }))+
        txt(14,29,day?'较干 · 悬浮细颗粒多':'很湿 · 近地水滴多',ink,14,'start')+
        (show?pill(299,24,79,day?'霾':'雾'):'')+slider(1,n,30,179);
      return [art,(day?'乙日细颗粒物多，湿度较低。':'甲日近地面小水滴多，湿度很高。')+'图中颗粒形态为放大示意。',
        (day?'甲、乙远景一样模糊，但乙日的观测更支持霾。':'近地悬浮水滴与高湿环境更支持雾。')+'实际判断还需排除降水、扬沙等影响。'];
    });
  function stalk(x,y,lean,plump) {
    return place(x,y,path('M0 0V-57M0-22Q-20-24-17-42Q-3-38 0-22M0-13Q18-17 17-35Q3-30 0-13','#9db245','#6e8533',2)+
      repeat(7,i=>place(i%2?4:-4,-43-4*i,path('M0 0Q-8-7 0-15Q8-5 0 0',plump?gold:'#c99548',ochre),plump?1:.75,i%2?38:-38)),1,lean);
  }
  atlas(8,'麦田灌浆期的三项观测','dry-wind','逐项改变预报，找出高温、干燥和风同时出现的组合。再去掉一个条件。',
    [choose('气温',['温和','偏高'],1),choose('空气',['湿润','干燥'],1),choose('风况',['微风','有一定风速'])],'判断风险',([hot,dry,wind],show)=>{
      const risk=hot&&dry&&wind;
      const art=outside()+dot(306,34,hot?26:16,hot?'#ffad37':'#ffdc8b')+cloud(80,36,dry?.62:1.2)+
        (wind?repeat(3,i=>path('M130 '+(24+i*14)+'h62q23-3 9-12','none',paper,4)):'')+
        path('M0 155Q120 138 360 155V200H0Z','#c59858')+repeat(8,i=>stalk(26+i*40,168+(i%2)*13,wind?16:1,!show||!risk))+
        repeat(dry?1:3,i=>drop(72+i*17,66,.8))+(show?pill(180,79,128,risk?'失水风险高':'条件未齐',risk?coral:jade):'');
      return [art,'灌浆期 · '+(hot?'偏热':'温和')+'、'+(dry?'干燥':'湿润')+'、'+(wind?'有一定风速':'微风')+'。麦穗为示意。',
        (risk?'三项条件一起出现，麦株可能失水过快，籽粒充实受影响。':'此组合未同时出现干热风的三项条件。')+'实际受害还要看持续时间、土壤水分等。'];
    });
  atlas(9,'清晨的两份田间记录','frost-evidence','在生长季的一次低温过后，分别查看叶面冰晶和植株受冻情况。',
    [choose('叶面记录',['无白霜','有白霜']),choose('复查记录',['未见受冻','已受冻'],1)],'判断有没有霜冻',([frost,damage],show)=>{
      const art=rect(0,0,360,200,'#23495e',0)+dot(302,33,18,ivory)+dot(293,27,15,'#23495e')+
        repeat(24,i=>dot(13+(i*127)%335,7+(i*41)%72,1.5,paper))+path('M0 168Q200 140 360 175V200H0Z','#967d60')+
        repeat(3,i=>place(70+i*103,179,line(0,-3,0,-73,'#86b878',6)+
          repeat(2,j=>place(0,-48-j*20,path('M0 0Q-4-34 47-34Q39 8 0 0Z',damage?'#b18c58':'#73bf82','#dbe9a1',1.5)+
            line(1,-1,38,-26,'#f3face',1.5)+(frost?repeat(10,k=>dot(11+3*k,-16-(k*7)%12,2,paper)):''),1,(j?199:0)+(damage?42:0)))))+
        (show?pill(89,27,145,damage?'确认受冻':'未见受冻',damage?coral:jade):'');
      return [art,(frost?'叶面见冰晶。':'未见叶面白霜。')+(damage?'复查确认低温冻伤。':'复查未见低温冻伤。'),
        (damage?'此次有霜冻。':'没有证据认定作物遭受了霜冻。')+'霜描述冰晶，霜冻描述作物受冻。空气干燥时，受冻的植株表面也可能没有白霜。'];
    });
  const fish=(x,y,s=1,color=gold)=>place(x,y,path('M-12 0L-23-9V9Z',color,ochre)+
    path('M-14 0Q0-15 18 0Q0 15-14 0Z',color,ochre)+dot(9,-1,1.6,ink),s);
  const bird=(x,y,s=1)=>place(x,y,path('M-8 0V-19M1 1V-21','none',ink,2)+
    path('M-22-28Q-15-9 6-17Q14-21 11-35Q11-42 18-44L12-47Q5-43 2-32Q-1-25-22-28Z',paper,deep)+
    dot(14,-43,6,paper,deep)+dot(15,-44,1.25,ink)+path('M19-44L35-41L19-40Z',ochre),s);
  const grass=(x,y,s=1)=>place(x,y,path('M-4 0Q-15-7-13-27L-2-7Q-8-32 4-40L4-10Q9-27 16-19L5 0Z','#84c451','#357949',1.4),s);
  const reef=(x,y,s=1)=>place(x,y,path('M0 0L-3-36M-2-27L-15-30L-18-43M-1-15L13-19L18-33M13-19L24-22M-2-34L3-46','none','#fb8365',6)+
    path('M-1-2L-4-35M0-15L14-19','none','#ffd09c',1.5),s);
  const shore=(y=87)=>rect(0,0,360,200,sky,0)+rect(0,y,360,200-y,water,0)+wave(0,y,15)+wave(17,y+10,13,'#c2f3fc');
  atlas(10,'追踪海岸储碳位置','blue-carbon','在红树林、盐沼与海草床之间切换。点图中的碳标记，找找地面以下还藏着什么。',
    [choose('生境',['红树林','滨海盐沼','海草床']),choose('观察层',['植物体','土壤和沉积物'])],'解释碳的位置',([hab,soil],show)=>{
      const art=shore(hab===2?43:98)+path('M0 111Q154 105 360 129V200H0Z','#9c7054')+
        path('M0 132Q132 114 360 153V200H0Z','#714f40')+
        repeat(6,i=>{
          const x=29+i*58,y=110+i*i*.65;
          return (hab===0?tree(x,y-13,1.15)+path('M'+x+' '+(y-18)+'l-20 27m20-27l18 29','none','#845235',4):grass(x,y,hab===2?1.25:1))+
            path('M'+x+' '+(y-4)+'l-6 29l13 14m-13-14l-8 17','none','#d7a576',2);
        })+repeat(2,j=>tap(1,j,repeat(j?7:4,i=>{
          const x=j?23+i*51:31+i*96,y=j?158+(i%2)*15:hab?93:72;
          return dot(x,y,11,j===soil?gold:paper,ink)+txt(x,y+4,'碳',ink,12);
        })))+(show?pill(132,24,222,soil?'土壤和沉积物也储碳':'植物生长时固定碳'):'');
      return [art,soil?'看根系周围和底泥中的有机碳。':'看红树林、盐沼植物或海草体内的碳。标记只表示位置。',
        '海岸植物能固定碳。长期积水的土壤或沉积物也能保存大量有机碳，只统计地上的枝叶会漏掉一部分。'];
    });
  atlas(11,'跟着潮水找食物','tidal-flat','上下拖动海面，看水边线扫过滩地。把观察点换到低处，同一潮位还能见到泥滩吗？',
    [range('潮位',0,10,4,'格'),choose('观察点',['高滩','低滩'])],'查看觅食者',([n,low],show)=>{
      const y=155-n*10,x=(y-45)*3,a=low?240:90,b=45+a/3,wet=y<b;
      const art=rect(0,0,360,200,sky,0)+dot(28,24,14,gold)+path('M0 45L360 165V200H0Z',sand)+
        repeat(15,i=>dot(11+i*23,53+(11+i*23)/3,2.8,ochre))+
        path('M'+x+' '+y+'H360V165Z','#47a7cbde')+line(x,y,360,y,deep)+
        line(a,b,a,21,ink,1.5,'4 4')+dot(a,b,6,gold,ink,2)+
        (show?(wet?fish(a+24,(y+b)/2,.79):bird(a+15,b+5,.82)):'')+
        pill(a,22,70,low?'低滩':'高滩',deep)+grip(332,y,0,-10,true)+
        txt(15,186,'小圆点代表滩地小动物',ink,13,'start');
      return [art,(low?'低滩':'高滩')+'观察点'+(wet?'没入水下。':y===b?'正好在水边。':'露出水面。'),
        wet?'潮水覆盖滩面，鱼可游入觅食。涨潮时水边线移向高处。':'泥滩露出或正到水边，便于一些水鸟寻找食物。继续抬高水位再看。'];
    });
  atlas(12,'比较礁前和礁后的波浪','reef-waves','让入射浪保持不变，比较完整礁体和受损礁体背后的浪。图中只表示变化趋势。',
    [range('外海浪幅',1,5,4,'格'),choose('礁体',['完整','受损'])],'核对浪的变化',([n,broken],show)=>{
      const waveLine=(x,v)=>'Q'+(x+10)+' '+(79-v)+' '+(x+22)+' 79T'+(x+44)+' 79';
      const h=n*7,art=shore(112)+path('M0 79'+repeat(4,i=>waveLine(i*44,h))+repeat(4,i=>waveLine(176+i*44,h*(broken?.83:.35)))+'V200H0Z',water,paper,2)+
        path('M0 183L103 168L150 134H210L223 165L280 135L360 46V200H0Z',sand)+
        repeat(4,i=>reef(143+i*20,141,broken?.36:.95))+tree(338,64,.83)+fish(65,141,.74)+
        txt(65,30,'外海')+txt(253,30,'近岸')+txt(174,182,'浅水礁体')+
        (show?pill(255,101,79,broken?'浪较大':'浪较小',deep):'');
      return [art,'外海在左，岸线在右。两侧浪幅仅用于定性比较。',broken?'礁体受损时，波浪能量消耗可能减少，岸线受冲击加大。':'波浪经过浅水礁区时会消耗一部分能量，传到岸边的浪可能变小。'];
    });
  atlas(13,'藻华出现后的水质调查','algal-evidence','海湾出现藻华。试着用两项检测记录判断风险，不要只看水色。',
    [choose('藻毒素',['未检出','检出']),choose('水中溶解氧',['充足','过低'])],'核查两条证据',([toxic,low],show)=>{
      const art=shore(61)+cloud(53,25,.75)+dot(273,27,17,gold)+repeat(48,i=>dot(i*43%360,60+i*37%27,5+i%7,'#568e49b3'))+
        repeat(low?4:22,i=>dot(10+i*37%339,105+(i*23)%86,3,'none','#bff9f4',1.5))+
        repeat(3,i=>fish(62+i*119,low?98:122+i%2*27,.9))+
        pill(91,177,157,toxic?'检出藻毒素':'未检出藻毒素',toxic?coral:jade)+pill(265,177,147,low?'溶解氧过低':'溶解氧充足',low?coral:jade)+
        (show?pill(178,29,125,toxic||low?'发现风险':'证据不足',toxic||low?ochre:jade):'');
      return [art,'藻类大量繁殖的颜色相似。水样中'+(toxic?'检出':'未检出')+'藻毒素，溶解氧'+(low?'过低。':'充足。'),
        toxic||low?(toxic?'毒素可能伤害其他生物。':'')+(low?'溶解氧太低会威胁鱼类生存。':''):'这两条结果没有显示毒素或缺氧危害，单凭藻华不能认定有害，也不能保证完全安全。'];
    });
  atlas(14,'跟踪南极海岸的三种冰','antarctic-ice','先让冰架前缘崩离，再让海水结冰。看哪一块冰来自陆地，哪一块直接形成于海面。',
    [range('崩离和漂移',0,10,4,'格'),choose('海面状态',['海水未冻','表层冻结'])],'标出冰的来历',([n,frozen],show)=>{
      const x=137+n*8;
      const art=shore(92)+path('M0 54Q40 60 59 101L133 200H0Z','#8d8881')+
        path('M0 25L45 48L68 73L137 75V117H74L49 91L0 72Z',ice,deep,1.5)+
        path('M0 25L45 48L68 73L137 75V85H67L40 59L0 38Z',paper)+
        place(x,75,path('M0 0L39 1L35 44L3 40Z',ice,deep,1.5)+path('M0 0L39 1V9H0Z',paper))+
        (frozen?repeat(4,i=>rect(268+i*23,87,20,10,paper,3,deep,1.2)):'')+
        txt(34,126,'陆地',paper)+txt(316,134,'海洋',paper)+
        (show?pill(99,39,69,'冰架',deep)+(n?pill(x+19,58,64,'冰山',deep):'')+(frozen?pill(311,58,68,'海冰',deep):''):'')+
        rect(0,149,360,51,'#fff9e8ce',0)+slider(0,n,30,174);
      return [art,n?'前缘已与陆冰分离并漂走。':'漂浮的冰仍与陆地冰体相连。',
        (n?'崩离的大冰块成为冰山，后方连着陆冰的漂浮部分仍是冰架。':'冰架漂浮在海上，仍与陆地上的冰体相连。')+(frozen?'右侧薄冰来自海水冻结，是海冰。':'海冰来自海水冻结。')];
    });
  atlas(15,'低于海平面的湖泊','lake-datum','这是一个假设的低地湖。拖动湖面，或单独改变湖底，看海拔和水深会怎样变。',
    [range('湖面海拔',-450,-300,-400,'米',10),range('湖底海拔',-750,-500,-650,'米',10)],'计算水深',([top,bottom],show)=>{
      const y=35-top*.19,b=35-bottom*.19;
      const art=rect(0,0,360,200,sky,0)+path('M0 8L47 42L100 '+b+'H278L336 34L360 15V200H0Z',sand)+
        path('M'+(47+53*(y-42)/(b-42))+' '+y+'L100 '+b+'H278L'+(336-58*(y-34)/(b-34))+' '+y+'Z',water,deep)+
        line(0,35,360,35,deep,2,'6 4')+txt(185,25,'平均海平面  0 米',deep)+
        line(202,y,202,b,ink)+line(195,y,209,y,ink)+line(195,b,209,b,ink)+
        txt(187,y-10,top+' 米')+txt(181,b+15,bottom+' 米')+
        grip(116,y,0,-.19,true)+grip(255,b,1,-.19,true)+(show?pill(295,62,115,'深 '+(top-bottom)+' 米',deep):'');
      return [art,'上方虚线是海拔零点。湖面 '+top+' 米，湖底 '+bottom+' 米。','水深 = 湖面海拔 − 湖底海拔 = '+top+' − ('+bottom+') = '+(top-bottom)+' 米。湖面海拔为负值，与水深的正负无关。'];
    });
  atlas(16,'从坡地追到大堡礁近海','sediment-light','比较同一场暴雨前后的河口。保留强降雨，把上游从裸地换成有植被的坡地。',
    [choose('坡地',['裸地','植被较好']),choose('天气',['少雨','暴雨'],1)],'查看水下光照',([green,storm],show)=>{
      const mud=storm?(green?1:2):0;
      const art=shore(101)+path('M0 48L156 108L205 200H0Z','#ad7350')+cloud(67,26,1.45)+(storm?drops(30,45,35,10):'')+
        (green?repeat(5,i=>tree(18+i*27,58+i*10,.55)):'')+
        path('M0 55Q61 95 159 109','none',mud===2?'#e8b484':water,storm?10:3)+
        path('M151 102Q293 90 332 133Q214 150 176 156Z',['#65bacc','#b9936677','#b3753cbb'][mud])+
        dot(306,25,17,gold)+repeat(3,i=>line(307+i*8,52,225+i*30,179-mud*30,'#fff19cc5',4,'7 4'))+
        grass(207,191,.91)+reef(258,191,.92)+grass(320,192,.68)+
        (show?pill(210,42,134,['水下较明亮','泥沙较少','透光性下降'][mud],deep):'');
      return [art,'棕色表示泥沙，黄色虚线表示透入水中的光。图示为定性比较。',
        mud===2?'暴雨冲刷裸地，泥沙经河流进入海中，水下光照可能减弱，海草和珊瑚会受影响。':'河口接收的泥沙较少。比较土地覆盖的作用时，需保持降雨条件相同。'];
    });
  atlas(17,'叠加冰川观景图层','glacier-route','三处观景点都能看到冰川。逐层打开步道与保护区，选一个可沿步道抵达且在限制区外的点。',
    [choose('观景点',['甲','乙','丙']),choose('图层',['只看地形','加步道','再加限制区'])],'检查选址',([site,layer],show)=>{
      const all=show||layer===2;
      const art=rect(0,0,360,200,'#c3dbc4',0)+
        repeat(5,i=>path('M-20 '+(30+i*14)+'Q52 '+(10+i*8)+' 87 63T200 136T370 95','none','#8eb091',1.4))+
        path('M-5 89L51 5L94 56L145 9L190 56L249 2L304 42L333 12L370 50V0H-5Z','#829998')+
        path('M65 0L93 47L151 3L137 32L191 76Q249 111 258 155L213 136Q146 98 120 59L88 76L0 21V0Z',ice,paper,3)+
        line(112,32,201,104,paper,2,'6 4')+txt(131,42,'冰川',deep)+
        (all?path('M207 0L174 41L231 80L300 98L357 44V0Z','#ec926772',coral,2)+txt(278,24,'限制区',coral):'')+
        (layer||show?path('M33 173L87 146L108 103L158 149L245 172L307 120L278 64','none',ochre,4):'')+
        repeat(3,i=>{const x=[108,278,317][i],y=[103,64,171][i];return tap(0,i,dot(x,y,18,site===i?gold:paper,ink,2)+txt(x,y+5,'甲乙丙'[i]))})+
        pill(41,175,68,'起点')+(show?pill(177,180,121,['符合条件','限制区内','无步道'][site],site?coral:jade):'');
      return [art,'假设的阿尔卑斯山区平面图，蓝白色是冰川，棕色是步道。当前选中'+'甲乙丙'[site]+'。',[
        '甲点与起点有步道相连，并且在限制区外。','乙点有步道，但在限制区内，不能只看可达性。','丙点在限制区外，图上没有到达这里的步道。'][site]+'示意图不用于实际出行。'];
    });
  atlas(18,'把井口与水头对齐','artesian-head','上下拖动虚线，改变承压水在井中能上升到的位置。刚到井口时，能不能自行流出？',
    [range('水头相对井口的高度',-5,5,2,'格')],'判断是否自流',([n],show)=>{
      const y=83-n*10;
      const art=rect(0,0,360,200,sky,0)+path('M0 15Q80 83 122 83H360V200H0Z',sand)+
        path('M0 27Q66 147 165 147H360V178H145Q68 178 0 58Z',water,deep,1.6)+
        path('M0 24Q66 144 165 144H360M0 61Q68 181 145 181H360','none','#905743',5)+
        rect(177,83,34,76,paper,0)+rect(180,Math.max(y,83),28,159-Math.max(y,83),water,0)+
        line(179,83,179,156,ink,3)+line(209,83,209,156,ink,3)+
        (n>0?path('M192 86Q198 '+(83-11*n)+' 232 82','none',water,6)+rect(218,81,68,5,water):'')+
        line(20,y,343,y,deep,2,'6 5')+grip(315,y,0,-10,true)+pill(249,58,62,'井口',deep)+txt(240,167,'承压含水层',ink)+
        txt(77,193,'隔水层',ochre)+(show?pill(147,21,134,n>0?'井口可自流':n===0?'刚好到井口':'未到井口',deep):'');
      return [art,'虚线为静止时的测压水位，井口定为零格。图中不计流动损失。',
        (n>0?'测压水位高于井口，打开后水可自行流出。':n===0?'水头刚到井口，还没有推动水流出井口的高度差。':'井中水会上升，但升不到井口。')+'承压水能否自流取决于水头，供水量也有限。'];
    });
  const ship=(x,y,s=1)=>place(x,y,path('M-33-10H34L25 2H-25Z',deep,ink,1.4)+
    rect(-23,-23,13,13,paper,1,deep)+rect(-20,-20,7,4,blue,1)+line(-17,-24,-17,-32,deep,3)+
    repeat(3,j=>rect(-7+11*j,-20,10,10,[orange,teal,gold][j],1,ink,.8)),s);
  function lock(t,lift,up){
    // One chamber stands for one stage. Reverse the journey for the seaway.
    const k=up?t:10-t,x=k<3?47+k*44:k<8?179:179+45*(k-7);
    const y=137-Math.max(0,Math.min(4,k-3))*18;
    const west=k>2,east=k<8;
    return rect(0,0,360,200,sky,0)+cloud(48,32,.8)+dot(316,29,17,gold)+
      rect(0,137,108,63,water,0)+rect(250,65,110,135,water,0)+
      rect(107,y,144,lift?22:200-y,water,0)+rect(100,179,160,21,'#72878c',0)+
      (lift?line(115,y+22,245,y+22,ink,5)+line(121,y+22,121,180,'#677382',6)+line(237,y+22,237,180,'#677382',6):'')+
      rect(98,west?56:142,13,west?135:47,'#7b8d95',2)+rect(247,east?56:70,13,east?135:117,'#7b8d95',2)+
      drag(0,ship(x,y),up?27:-27)+wave(2,148,4)+wave(266,76,4)+
      txt(48,188,'低水位',paper)+txt(311,188,'高水位',paper)+
      pill(179,21,136,lift?'承船厢升降':'闸室内变水位',deep);
  }
  atlas(19,'圣劳伦斯水路的船闸','seaway-lock','从内陆高水位一侧出发，拖动行程。观察开闸时，船的两侧水面是否一样高。',
    [range('驶向大西洋',0,10,4,'格')],'检查通行条件',([n])=>[
      lock(n,false,false),'航向由右向左。'+(n<3?'船驶入闸室。':n<=7?'船停在闸室内。':'船驶出闸室。'),
      '船通过闸门前，闸室与相邻航段的水位要基本相同。五大湖的货船可借助船闸，经圣劳伦斯水路通向大西洋。']);
  atlas(23,'三峡过坝剖面','dam-transit','把行程拖到中间，原位切换过坝方式。船底下面的水和承船结构有什么不同？',
    [range('上行行程',0,10,5,'格'),choose('过坝方式',['船闸','升船机'])],'查看升降原理',([n,lift])=>[
      lock(n,lift,true),'航向由左向右。'+(n<3?'进入设施。':n<=7?'在设施内升降。':'离开设施。')+'图中只画一级。',
      lift?'升船机托起装水的承船厢，船和水一起上升。能否使用取决于船舶规格等条件。':'船闸改变闸室水位，船随水面上升。三峡船闸有多级，依次完成水位转换。']);
  atlas(20,'穿越土耳其海峡','turkish-straits','沿示意航线从黑海向外海移动，找出夹在两条海峡之间的海域。',
    [range('航程',0,8,3,'格')],'辨认当前位置',([n],show)=>{
      const x=[314,293,267,227,184,137,96,67,38][n],y=[40,49,76,99,104,107,126,145,164][n];
      const name=n<2?'黑海':n===2?'博斯普鲁斯海峡':n<6?'马尔马拉海':n===6?'达达尼尔海峡':'爱琴海';
      const art=rect(0,0,360,200,'#e5d6a9',0)+path('M232 0H360V63L290 62L256 99L207 133H112L73 159L78 200H0V120L73 130L111 99L179 75L239 83L262 47Z',water)+
        path('M314 40L293 49L267 76L227 99L184 104L137 107L96 126L67 145L38 164','none',paper,2,'4 3')+
        txt(294,22,'黑海',ink)+txt(178,152,'马尔马拉海')+line(179,135,179,118,ink,1.3)+txt(37,189,'爱琴海')+
        txt(157,40,'博斯普鲁斯海峡',deep,13)+line(207,46,258,72,deep,1.5)+
        txt(57,76,'达达尼尔海峡',deep,13)+line(60,84,91,118,deep,1.5)+
        drag(0,ship(x,y,.72)+dot(x,y,5,gold,ink),-34)+(show?pill(241,178,166,name):'');
      return [art,'从右上黑海驶向左下爱琴海，白虚线为示意航线，不按比例。','当前位置是'+name+'。两道海峡之间是马尔马拉海，穿过达达尼尔海峡就进入属于地中海的爱琴海。'];
    });
  atlas(21,'让台风经过测站','cyclone-eye','拖动台风中心，从测站一侧移到另一侧。比较中心正过和外围掠过，风眼会到站几次？',
    [range('台风移动进度',0,12,4,'格'),choose('路径',['中心经过','外围掠过'])],'核对测站记录',([n,off],show)=>{
      const x=30+n*25,y=off?45:91,d=Math.hypot(180-x,91-y),zone=d<19?'眼内':d<=38?'眼壁':d<=79?'外围雨带':'远离中心';
      const art=rect(0,0,360,200,'#17465b',0)+path('M360 0H329L305 43L316 69L290 95L265 180L360 200Z','#73b594')+
        line(0,y,360,y,'#95d7e5',1.4,'6 5')+place(x,y,
          repeat(5,i=>place(0,0,path('M0-30Q56-39 83 14Q32-28 18 0Z','#ace5efbb'),1,i*72))+
          dot(0,0,38,'#ffbc63')+dot(0,0,31,'#fc8952')+dot(0,0,19,'#235779')+
          repeat(18,i=>dot(26*Math.sin(i*.349),26*Math.cos(i*.349),2,ivory)))+
        dot(180,91,6,ink,paper,2)+line(180,102,180,117,paper,1.5)+pill(180,131,76,'测站',ink)+
        rect(0,154,360,46,'#dff0f0',0)+slider(0,n,25,177)+
        (show?pill(68,25,105,zone,ink):'');
      return [art,'橙色环带表示眼壁，中心深色圆区为台风眼。测站位置保持不变。',
        '测站此刻位于'+zone+'。'+(off?'这条路径没有让测站进入风眼。':'中心正过可先后两次经过眼壁，中间的短暂平静并不意味着台风已经离开。')];
    });
  atlas(22,'黄河三角洲的两段岸线','delta-change','移动时间轴，比较 1976 年改变入海流路前后。虚线是改道时岸线，海浪仍会搬走泥沙。',
    [range('改道后相对时间',0,6,3,'格'),choose('入海流路',['刁口河','清水沟'],1)],'解释岸线变化',([n,changed])=>{
      const a=changed?190-n*7:190+n*9,b=changed?182+n*12:182-n*5;
      const coastline=(a,b)=>'M116 0Q'+(2*a-128)+' 53 140 102Q'+(2*b-128)+' 150 119 200';
      const art=rect(0,0,360,200,water,0)+path(coastline(a,b)+'H0V0Z',sand)+
        '<g stroke-dasharray="5 4">'+path(coastline(190,182),'none',ink,2)+'</g>'+
        path('M0 99L75 100L'+a+' 51','none',changed?'#ba8f50':deep,changed?3:10)+
        path('M75 100L'+b+' 151','none',changed?deep:'#ba8f50',changed?10:3)+
        txt(71,33,'刁口河')+txt(67,178,'清水沟')+wave(266,51,3)+wave(266,143,3)+
        txt(301,99,'海域',paper)+dot(changed?b:a,changed?151:51,7,gold,deep,2);
      return [art,(changed?'实际改道方向':'假设仍走旧流路')+'。图中只模拟泥沙收支趋势，不表示实际岸线距离。',
        changed?'清水沟获得较多泥沙，旧河口补给减少，在波浪和海流作用下部分岸段可能后退。':'对照假设中旧河口仍有泥沙补给。实际在 1976 年，黄河改走清水沟入海。'];
    });
  const antelope=(x,y,s=1)=>place(x,y,
    path('M-10-12L-14 0M-6-12L-5 0M7-12L4 0M9-12L13-1','none',ochre,2.5)+
    path('M-16-12Q-14-22 5-17L13-27L20-25L17-20L13-20L8-9H-11Z','#bc7940',ochre)+
    dot(15,-25,1,ink)+path('M14-27L11-39M16-27L14-39','none',ink,1.6)+
    path('M-10-11L6-11','none',ivory,3),s);
  atlas(24,'留出藏羚羊迁徙通道','migration-gap','把羊群向前移动，再换一种通道。哪一种需要等车辆停下才有空当？',
    [range('羊群前进',0,10,4,'格'),choose('过路方式',['桥下穿行','公路平交']),choose('车辆',['通行','暂停'])],'核验通道',([n,road,stop])=>{
      const wait=road&&!stop&&n>=4,pos=30+30*(wait?3:n);
      const roadArt=path('M153 0H210L234 151H127Z','#74878b')+line(181,0,181,144,paper,2,'9 7')+
        place(185,stop?11:72,rect(0,0,27,43,orange,5,ink)+rect(3,15,21,15,sky,2)+dot(6,38,3,gold)+dot(21,38,3,gold));
      const bridge=path('M0 72H360M140 72V145M225 72V145','none','#6f797b',12)+
        repeat(6,i=>place(i*73+(stop?0:n*5)-90,43,rect(0,0,70,21,paper,3,deep)+rect(3,5,64,8,deep,2)+line(0,17,70,17,orange,2)));
      const art=outside()+rect(0,127,360,73,'#c8c68b',0)+(road?roadArt:bridge)+
        drag(0,antelope(pos,142)+antelope(pos-18,127,.72),30)+slider(0,n,30,178)+
        (wait?pill(84,28,112,'羊群等待',ochre):'');
      return [art,wait?'公路上车辆还在通行，模型让羊群在路旁等待。':'羊群沿地面向右移动。比较车流与羊群是否共享同一平面。',
        road?'平交处要把通行时间错开，暂停车辆能留出迁徙空当。':'列车走桥上，羊群穿桥下，通道在空间上分开。桥下空间还需满足动物通过的条件。'];
    });
  atlas(25,'追踪一批含钾矿物','potash-chain','从盐湖追踪到农田。试着中断加工，看看哪一步起不能再沿原路线前进。',
    [range('运送进度',0,10,2,'格'),choose('车间状态',['加工','停工'])],'核对原料与产品',([n,stop],show)=>{
      const stage=stop?Math.min(n,5):n,ore=stage<5||stop,x=30+30*stage;
      const art=rect(0,0,360,200,sky,0)+path('M0 92L72 48L115 98L280 18L360 63V150H0Z','#a9c9b8')+
        rect(0,103,110,49,water,0)+wave(5,111,4)+ship(54,99,.79)+
        rect(126,92,105,60,'#a79f92',0)+rect(139,50,15,56,ochre,1)+
        path('M122 103L159 71V91L197 71V91L231 71V103Z',paper,ink)+repeat(3,i=>rect(140+i*27,109,17,20,deep,1))+
        rect(251,115,109,37,sand,0)+repeat(3,i=>grass(273+i*32,121,.87))+
        txt(51,34,'察尔汗盐湖')+txt(179,34,stop?'车间停工':'加工车间')+txt(300,34,'农田')+
        rect(0,150,360,50,ivory,0)+guide(174)+drag(0,place(x,174,ore?
          path('M-16 4L-7-14L2-8L8-15L17 6L0 16Z','#f1a589',ochre,2):
          rect(-15,-18,30,36,paper,6,jade,2)+txt(0,5,'钾',jade)),30)+
        (show?pill(252,65,112,ore?'光卤石':'氯化钾',deep):'');
      return [art,stop&&n>=5?'这批矿物停在加工车间。':'从盐湖矿区到加工车间，再到农业生产。',
        ore?'光卤石是含钾矿物。还需经过加工，才能按这条路线提供氯化钾等产品。':'加工得到的氯化钾等产品可用于农业。矿产地、生产车间与农田承担的作用不同。'];
    });
  atlas(26,'兰新高铁的省界记录','lanzhou-rail','点站名或拖动列车。从兰州出发，哪一站又回到了先前经过的省？示意图按行车顺序绘制。',
    [range('到达站序',1,7,2,'站')],'汇总经过的省区',([n],show)=>{
      const stations=['兰州','西宁','张掖','酒泉','哈密','吐鲁番','乌鲁木齐'],regions=['甘肃','青海','甘肃','甘肃','新疆','新疆','新疆'];
      const x=30+(n-1)*50;
      const art=rect(0,0,360,200,ivory,0)+repeat(7,i=>{
        const a=30+i*50,b=i%2?132:63;
        return tap(0,i+1,rect(a-25,7,50,145,[sand,sky,sand,sand,mint,mint,mint][i],0)+
          txt(a,b,stations[i],ink,13)+line(a,b+(i%2?-17:8),a,96,ink,1.5));
      })+txt(30,30,'甘肃',ochre)+txt(80,30,'青海',deep)+txt(155,30,'甘肃',ochre)+txt(279,30,'新疆',jade)+
        line(30,96,330,96,ink,4)+line(30,96,x,96,orange,5)+
        repeat(7,i=>tap(0,i+1,dot(30+i*50,96,6,i<n?gold:paper,ink,2)))+
        drag(0,place(x,97,path('M-23-24H7Q18-24 22-5H-23Z',paper,deep,1.5)+rect(-16,-20,28,8,deep,2)+line(-22,-8,20,-8,orange,2)),50)+
        (show?pill(180,176,275,regions.slice(0,n).filter((v,i)=>!i||regions[i-1]!==v).join(' → ')):txt(180,181,'当前站 · '+stations[n-1]+'（'+regions[n-1]+'）'));
      return [art,'当前站为'+stations[n-1]+'，属'+regions[n-1]+'。同一色块内相邻两站之间不跨省界。',
        '到这里的省区顺序为'+regions.slice(0,n).filter((v,i)=>!i||regions[i-1]!==v).join('、')+'。'+(n>=3?'列车离开青海后，经张掖再次进入甘肃。':'继续到张掖，再看一次省名。')];
    });
  return labs;
})();
