// Offline physics studio. All quantities belong to the local diagram. The
// three initial record fields are the source ID, title and concept note.
// No live sensors, circuits or lab equipment are required.
const physical862Labs=(()=>{
  const {labs,lab,range:R,choose:C,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,ivory,paper,
    rect,dot,line,path,txt,place,repeat,pill,tap,drag,grip,chip,tree,person,label}=projectLabKit('physical-862');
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
      const id='physics.'+slug, [prompt,controls,draw,check='核对物理依据']=models[kind](...args);
      if(labs[id])throw Error('Duplicate physics activity '+slug);
      lab(id,title,'physical-862-'+kind+'-'+slug,'互动模型。'+prompt,controls,check,(state,show)=>{
        const [art,readout,explain='']=draw(state,show);
        return [art,readout,explain+note];
      });
    }
  };

  const G=10,abs=Math.abs,round=(x,d=3)=>Number(x.toFixed(d)),clamp=(x,min,max)=>Math.max(min,Math.min(x,max));
  const sum=a=>a.reduce((s,v)=>s+v,0),ids=n=>Array.from({length:n},(_,i)=>i),rad=a=>a*PI/180;
  const green='#137856',violet='#4f4b9c',lilac='#e7e5fd',scarlet='#bf3d34',navy='#112f47',ice='#e9f7fb';
  const vector=(x,y,a,b,c=rose,w=3)=>Math.hypot(a,b)<.001?dot(x,y,w,c):arrow(x,y,x+a,y+b,c,w);
  const arrows=(x,y,u,v,c=ocean)=>arrow(x,y,u,v,c)+arrow(u,v,x,y,c);
  const deck=(y=140,x=17,w=326)=>line(x,y,x+w,y,slate,3)+repeat(Math.floor(w/14),i=>line(x+9+i*14,y+1,x+3+i*14,y+6,slate,1));
  const wheel=(x,y,r,theta=0)=>place(x,y,dot(0,0,r,ink)+dot(0,0,r*.69,snow)+
    repeat(5,j=>place(0,0,line(0,0,0,r*.63,slate,1.5),1,j*72))+dot(0,0,r*.24,ocean)+dot(0,-r*.75,r*.17,gold),1,theta);
  const car=(x,y,s=1,c=teal,a=0)=>place(x,y,path('M-32 -10V-24H23Q34 -24 34 -10Z',c,ink,1.2)+
    rect(-21,-36,35,14,c,5)+rect(-15,-33,22,8,ice,2)+rect(26,-21,5,5,gold,1)+wheel(-19,-8,8,a)+wheel(19,-8,8,a),s);
  const boat=(x,y,s=1,c=teal)=>place(x,y,path('M-40 -14H43L29 0H-26Z',c,ink,1.3)+rect(-15,-29,27,14,ivory,1,ink)+rect(-9,-25,15,6,blue,1),s);
  const train=(x,y,s=1,c=teal)=>place(x,y,rect(-45,-37,90,29,c,5,ink,1)+repeat(4,i=>rect(-38+i*20,-32,15,12,paper,2))+
    wheel(-27,-6,6)+wheel(27,-6,6),s);
  const stars=()=>board(navy)+repeat(47,j=>dot(10+j*47%342,8+j*j*41%142,.7+j%3*.3,paper));
  const clock=t=>String(Math.floor(t/60)%24).padStart(2,'0')+':'+String(t%60).padStart(2,'0');
  const ruler=(x,y,w,n,step=1,unit='',lo=0,major=1)=>line(x,y,x+w,y,slate,1.5)+repeat(n+1,i=>{
    const X=x+i*w/n,m=i%major===0;
    return line(X,y,X,y+(m?10:5),slate,1.3)+(m?words(X,y+24,round(lo+i*step)+unit,Math.min(44,w/n*major-1),slate,12):'');
  });
  const crate=(x,y,w=39,h=33)=>rect(x-w/2,y-h,w,h,sand,3,earth,1.5)+line(x-w/2+3,y-3,x+w/2-3,y-h+3,clay,2);
  const bar=(x,y,w,a,b,c=teal,d=gold,h=18)=>rect(x,y,w,h,d,4)+rect(x,y,w*a/b,h,c,4);
  const spring=(x,y,w,h=10)=>place(x,y,path('M0 0H'+w*.08+ids(18).map(i=>'L'+w*(.1+.8*i/17)+' '+(i%2?h:-h)).join('')+'L'+w*.92+' 0H'+w,'none',ocean,2.6));
  const wave=(x,y,w,a,n,shift=0,kind=0,c=teal)=>path(ids(201).map(i=>{
    const t=360*n*i/200+shift;
    return (i?'L':'M')+(x+w*i/200)+' '+(y-a*(kind===1?.72*sin(t)+.28*sin(3*t):kind===2?.7*sin(t)+.3*cos(2*t):sin(t)));
  }).join(''),'none',c,2.25);

  const proof=(message,control,unit,sets,start=1)=>['观察'+message+'的对照记录。两侧独立选组，核对哪些条件相同，再比较量值。所有数字均为本次模拟记录。',[C('左记录',sets.map((_,i)=>label(i))),C('右记录',sets.map((_,i)=>label(i)),start)],([a,b])=>{
    const m=Math.max(...sets.map(r=>r[2])),[k,u,v]=sets[a],[l,w,n]=sets[b],ok=k!==l&&u===w;
    return [split('记录 '+label(a),'记录 '+label(b))+repeat(2,i=>{
      const [t,s,x]=sets[i?b:a],X=i?269:91;
      return tag(X,60,t,152,ivory)+words(X,97,s,159,u===w?teal:rose)+bar(X-69,119,138,x,m,i?teal:blue,fog)+words(X,167,x+' '+unit,143);
    }),control+'；右侧比左侧'+(n>=v?'高 ':'低 ')+round(abs(n-v))+' '+unit+'。'+(ok?'已列控制条件一致，可比较。':k===l?'研究对象或处理未改变。':'另有条件改变，差异不能单独归因。')];
  }];
  const climb=q=>['同一提升高度 1 m。调整负载、输入距离与时间，检查比较'+(q===1?'省力':'快慢')+'时是否是同一任务。模型忽略损耗。',[R('乙负载',5,40,20,'N'),R('乙用时',2,12,q===2?4:8,'s'),R('乙输入距离',1,4,q===1?3:2,'m'),R('同时观察',0,12,4,'s')],([F,t,s,w])=>{
    const A=Math.min(1,w/6),B=Math.min(1,w/t);
    return [split('甲 · 20 N','乙 · '+F+' N')+repeat(2,i=>{
      const f=i?B:A,x=i?235:59;
      return line(x,50,x,141,slate,2,'4 3')+crate(x,147-68*f,38,30)+vector(x+40,145,0,-68*f)+tag(x+30,164,round(f)+' m',111);
    }),'甲输入 10 N、用 6 s，功率约 3.33 W。乙输入 '+round(F/s)+' N、用 '+t+' s，功率 '+round(F/t)+' W。'+(F===20?'完成相同提升任务。':'负载不同，不能直接把差异归给机械。')];
  }];
  const paperFall=q=>['切换记录或观察时刻，比较同高释放的纸伞。下落进度按所给用时匀速插值，不能据此推断瞬时速度。图中数据为模拟值。',[C('乙伞',['大圆伞','小圆伞','大方伞'],q%3),R('观察时刻',0,4,1.5,'s',.1),C('计量',['仅用时','加外观分'])],([k,t,h])=>{
    const b=[4,2,3][k];
    return [split('甲 · 小圆伞','乙 · '+['大圆伞','小圆伞','大方伞'][k])+repeat(2,i=>{
      const T=i?b:2,s=i&&k!==1?1:.68,y=63+67*Math.min(t/T,1),x=i?269:91;
      return place(x,y,(i&&k===2?rect(-41,-14,82,16,teal,2):path('M-42 0Q0 -42 42 0Z',i?teal:orange))+path('M-42 0 L0 21L42 0','none',slate,2)+dot(0,23,6,ink),s)+line(x-60,160,x+60,160,slate,1)+words(x,183,T+' s'+(h?' · 外观 '+(i?7:8)+' 分':''),156);
    }),'乙比甲多用 '+(b-2)+' s。'+['形状与质量相同，可比较面积。','相同纸伞作复测。','面积和形状都变了。'][k]+(h?'外观评分不能从秒表读出。':'')];
  }];
  const lightDesign=(q)=>['同一间小屋，甲为原窗，乙改装。调整乙的天气、记录时长和设计，再比较能耗。按模型规定的恒定功率估算。',[C('乙天气',['晴天','阴天'],q===1?1:0),R('乙时长',1,8,4,'h'),C('方案',['原窗',q?'采光改进':'遮阳改进'],1)],([k,t,z])=>{
    const p=q?[60,100][k]-20*z:[100,70][k]-25*z,m=4*(q?60:100);
    return [split('原窗 · 晴天 4 h','乙 · '+(k?'阴天':'晴天')+t+' h')+repeat(2,i=>{
      const x=i?269:91,v=i?p*t:m;
      return (i&&k?cloud(x,73,.9,sky):sun(x,68,.78))+house(x,127,1.16)+(i&&z?line(x-26,102,x+26,102,blue,5):'')+
        bar(x-68,141,136,v,800,teal,fog,10)+words(x,178,v+' Wh');
    }), (q?'照明':'风扇')+'用能相差 '+abs(m-p*t)+' Wh。'+(t!==4||k?'记录条件不同。':z?'同天气同时间，本例可检验改进效果。':'方案相同，可核对基线。')];
  }];
  const stock=q=>['调整两块模型中的'+(q?'阻力与移动距离':'接触面积与总压力')+'。保持无关条件相同再比较。',[R(q?'乙移动距离':'乙接触面积',1,8,4,q?'m':'m²'),R(q?'乙恒阻力':'乙压力',5,40,20,'N')],([a,F])=>[
    split('甲 · 20 N','乙 · '+F+' N')+repeat(2,i=>{
      const v=i?a:2,f=i?F:20,x=i?269:91;
      return deck(131,x-71,142)+(q?fade(.32,crate(x-57,131,26,23))+crate(x-57+14*v,131,26,23)+vector(x-57+14*v,88,-.85*f,0):
        crate(x,131,15*v,36)+vector(x,53,0,f))+words(x,165,q?v+' m':v+' m²');
    }),q?'克服阻力做功分别为 40 J 和 '+F*a+' J。'+(F===20?'阻力相同，可比较移动距离。':'阻力也变了。'):
      '压强分别为 10 Pa 和 '+round(F/a)+' Pa。'+(F===20?'压力相同，可以检验面积影响。':'压力也改变，需控制。')]];
  const contrast=(name,q)=>['比较'+name+'的光学测试记录。同一缩放比例，改变观察距离和仪器，读取最小可分辨的条纹间距。阈值为示例值。',[C('仪器',['原镜头','改进镜头'],q),R('距离',5,20,10,'m'),R('条纹间距',1,8,3,'mm')],([k,d,n])=>{
    const a=(k?2:4)*d/10;
    return [split('目标图样','仪器视野')+repeat(2,i=>{
      const x=i?269:91;
      return dot(x,114,72,navy)+(i&&n<a?rect(x-54,77,108,73,slate,2):repeat(7,j=>rect(x-42+(j-3)*(n-5)+j*14,82,7,64,j%2?paper:teal,1)));
    }),'最小可分辨间距 '+round(a)+' mm，当前 '+n+' mm，'+(a>n?'无法分清。':'可以分清。')+'评价改进需固定目标和距离。'];
  }];
  register([
    ["design-an-energy-saving-trial-against-an-equivalent-service-baseline","为节能方案设同服务基准、量化指标和复测","节能设计先写出要保持的任务标准，然后建立可测基线。比较改造前后时对齐时段、天气或使用量，记录总输入及任何新增装置耗能，多次验证结果并说明适用范围。",'lightDesign',0],
    ["suke9-lower-house","用同条件记录评价小屋采光设计","小屋设计与评价涉及朝向、窗的位置以及自然采光带来的节能效果。",'lightDesign',1],
    ["check-the-validity-of-a-friction-area-comparison","核对改变接触面积的实验是否还改变了压力","自我检测要求评价接触面积与滑动摩擦的实验。改变放置方式后应复核压力、接触材料和拉动状态是否仍可比。",'stock',0],
    ["suke9-upper-kinetic-control","从数据表选取能检验速度影响的两组","本页利用运动物体推动木块的距离间接比较动能大小。",'stock',1],
    ["define-an-observable-performance-test-for-a-heat-engine-model","把热机模型的设计目标改写成可观察指标","实践活动提出模型设计和评价问题。要展示内能转化为机械能，需要看到能量输入和机械运动的对应证据。",'climb',0],
    ["suke9-upper-machine-history","比较古今起重工具时统一任务","机械调查任务要求联系历史背景、结构及功能介绍不同的起重机械。",'climb',1],
    ["suke9-upper-model-evaluation","将起重模型的改进写成可检验的指标","交流评价部分要求从效果与使用方便程度等方面评价机械模型。",'climb',2],
    ["jiaoke8-upper-lab","由实验室的用途提出可测的问题","章首把测量和降落伞活动列为探究学习的内容。",'paperFall',0],
    ["jiaoke8-upper-parachute","把纸伞快慢的猜想写成对照问题","降落伞实践提出面积和材质等可能影响下落的因素。",'paperFall',1],
    ["jiaoke8-upper-trial","从纸伞记录表选出可比较的两次数据","数据表列出伞形、面积和时间等多项条件用于比较。",'paperFall',2],
    ["jiaoke8-upper-criteria","把纸伞计时与作品综合评价分开","本章总结把作品评价和测量知识分别梳理。",'paperFall',3],
    ["application-performance-claim","用可比较的结果说明物理技术解决了什么问题","交通和通信的例子把装置和实际需要联系起来。评价一项应用时，先说清任务，再比较与任务有关的结果。",'contrast','新旧仪器',1],
    ["telescope-evaluation-target","把看清远处细节的需要转成望远镜评价任务","望远镜项目要说明希望看清哪些远处细节。用同样的静止目标、观察距离和辨认标准，才能比较不同方案。",'contrast','望远镜',0],
    ["control-a-hand-crank-speed-and-lamp-comparison","保持发电教具和负载相同，比较转速与灯泡亮度","把同一盏小灯接到同一手摇发电教具上，使用两种较稳定的转速，观察各段亮度。同步换灯或换接法，会改变负载和观察量的关系。",'proof','转速与亮度','其他条件含同一教具和负载','亮度格',[['低速','同灯与电机',2],['高速','同灯与电机',6],['高速','换了灯',4]]],
    ["eight-upper-sound-pick-a-ruler-test-to-isolate-the-vibrating-length","从钢尺的成对记录中只改变伸出部分的长度","甲为 15÷0.25=60 次/s，乙为 20÷0.5=40 次/s。总次数更多的一段不一定振动更快。",'proof','钢尺振动','同材质、同初始振幅','Hz',[['伸出 8 cm','甲尺 · 1 mm',250],['伸出 12 cm','甲尺 · 1 mm',111],['伸出 16 cm','乙尺 · 2 mm',80]]],
    ["interpret-the-distance-at-which-a-model-sound-is-no-longer-detected","理解刚听不见位置的远近怎样支持纸面材料比较","自我检测第4题让不同包覆材料条件保持厚度一致，并记录在各条件下听不见同一小钟声的距离。题内数据为虚构表。",'proof','刚听不见的距离','同声源同环境，临界距离较短说明传播更受抑制','m',[['材料甲','4 mm 同音源',2],['材料乙','4 mm 同音源',4],['材料乙','8 mm 同音源',1]]],
    ["normalize-writing-material-mass-by-equal-information-capacity","按相同书写量比较记录材料的携带负担","从竹简等记录材料的例子出发，比较携带质量时应给不同材料分配相同文字量，再算各需多少件。",'proof','记录材料质量','比较同一篇文章的记录质量','g',[['纸质','同一篇',22],['竹片','同一篇',570],['竹片','一段话',80]]],
    ["telescope-retest-evidence","用试用前后的同条件记录说明望远镜改进效果","交流望远镜改进方案时，要把观察到的问题、改动的部分和复试结果放在一起。只改变一处，才便于解释效果来自哪里。",'proof','松手后的镜筒下滑','控制载荷和等待时间','mm',[['原装','1 kg · 10 s',12],['改进','1 kg · 10 s',1],['改进','1 kg · 1 s',0]]],
    ["suke9-upper-battery-evaluation","从电压报告挑选可重复比较的记录","电池主题的交流评价环节要求准确完整地报告设计和效果。",'proof','电池端电压','同一量程、负载状态和仪表','V',[['甲电池','开路 · 同表',1.5],['乙电池','开路 · 同表',1.45],['乙电池','带载 · 同表',1.23]]],
    ["suke8-lower-spoon","依相同时刻的温差比较导热表现","不同材质勺子的例子展示了热从一端传向另一端的差别。",'proof','勺柄传热','起温均 20℃，末温减去 20℃ 才是温升','℃',[['钢勺','同形 · 1 min',34],['瓷勺','同形 · 1 min',24],['瓷勺','同形 · 4 min',37]]],
    ["suke8-lower-insulate","按相同时间内的降温幅度比较保温盒","保温器具的实践任务要先明确希望保持的温度和时间。",'proof','保温表现','起温 70℃，相同时段末温越高，降幅越小','℃',[['甲盒','同量 · 1 h',58],['乙盒','同量 · 1 h',63],['乙盒','同量 · 2 h',55]]],
    ["suke8-lower-streamline","由对比记录判断外形对阻力的影响","交通工具外形练习要求结合运动条件讨论阻力。",'proof','车身阻力','迎风面积固定，先控制速度','N',[['方形','5 m/s',4],['流线型','5 m/s',2],['流线型','10 m/s',8]],2],
    ["jiaoke8-upper-discussion","用同伴意见改进生活中的观察报告","学习建议把反思交流和生活中的跨学科实践联系起来。",'proof','纸桥承重','比较出现指定形变前承受的载荷','g',[['折板','跨度 20 cm',220],['平板','跨度 20 cm',45],['平板','跨度 10 cm',140]]],
    ["jiaoke8-upper-exchange","从实验室合作案例判断如何处理分歧","实验室发展材料同时介绍仪器使用和同伴交流。",'proof','争议复测','同样材质的小球，核对表面不同时的滑移距离','cm',[['光面','同高释放',46],['粗面','同高释放',21],['粗面','加倍高度',43]]],
    ["jiaoke8-upper-iterate","用多次试验记录支持材料改进","灯丝材料的故事说明反复试验和改进的意义。",'proof','灯罩透光','在相同入射条件下测量罩后照度','lx',[['材料甲','同灯同厚',80],['材料乙','同灯同厚',150],['材料乙','更亮光源',210]]],
    ["jiaoke8-upper-inquiry","把猜想改写成可以记录的比较问题","学习建议要求重视观察并围绕问题寻找证据。",'proof','不同颜色纸面升温','相同材料、相同光照条件','℃ 温升',[['深色','5 分钟',7],['浅色','5 分钟',3],['浅色','10 分钟',6]]],
    ["lk54-9a-water-evidence","为河段污染线索匹配可比较的物理观测","排水口的位置提供来源线索。要比较水体的清澈程度，可以查相同观测条件下的透明度记录。水看起来清澈也不能据此断言所有指标都合格。",'proof','河段水样','同时间同条件下用同一仪器比较浊度，单凭位置不能判定来源','浊度格',[['上游','同日 · 上午',2],['下游','同日 · 上午',8],['下游','次日 · 雨后',12]]],
    ["observable-variable","把生活疑问改写成可以比较的问题","明确改变的条件和观察的结果。形容好坏的词若没有判断标准，就难以用记录回答。",'proof','小孔流出用时','同容器同起始水面，记录相同出水量','s',[['小孔','流出 50 mL',20],['较大孔','流出 50 mL',8],['较大孔','流出 20 mL',3]]]
  ],{proof,climb,paperFall,lightDesign,stock,contrast});
  const sampleTrials=(name,unit,X,Y,K)=>['按时间顺序检查'+name+'的十次模拟记录。改变记录次数和方案，用达到标准的频次比较稳定性。',[R('取前几次',1,10,5,'次'),C('方案',['原型','改进']),R('达标值',1,10,K,unit)],([n,k,z])=>{
    const s=(k?Y:X).slice(0,n),v=s.filter(v=>v>=z).length;
    return [head('至少 '+z+' '+unit+' 为达标')+frame(31,56,300,90,10,5)+repeat(n,i=>rect(35+i*30,146-9*s[i],22,9*s[i],s[i]>=z?teal:orange,2))+line(27,146-z*9,336,146-z*9,rose,2,'4 3')+track(0,n-1,9),
      n+' 次中 '+v+' 次达标，比例 '+round(v*100/n,1)+'%。样本有限，不能据单次结果判断长期表现。'];
  }];
  const compareRods=q=>['以同一厘米尺比较两根棒。切换原始摆放和端点对齐两种视图，再调整乙棒长度。',[C('摆放',['原位','对齐']),R('乙棒',2,7,6,'cm')],([k,w])=>{
    const a=k?0:1,b=k?0:3;
    return [board()+line(33+28*a,46,33+28*(a+6),46,teal,9)+
      (q&&!k?line(145,46,145,46+w*18,orange,9):line(33+28*b,111,33+28*(b+w),111,orange,9))+
      (k||!q?ruler(33,133,280,10,1):tag(260,126,'转至对齐测量',154))+track(1,w-2,5),
      '甲长 6 cm。'+(q&&!k?'先去掉方向的影响。':'乙从 '+b+' cm 到 '+(b+w)+' cm，长 '+w+' cm，差值 '+abs(w-6)+' cm。')];
  }];
  const transport=q=>['切换等间隔快照，记录'+(q===0?'机械臂末端':'传送带上的箱子')+'的位置。图中只给运动记录，不提供动力或效率数据。',[R('快照',0,6,4,'s'),C('运动',['运行','第 3 秒后停住'])],([t,k])=>{
    const n=k?Math.min(3,t):t,x=50+42*n;
    return [head('相对 A 点 · 每格 0.5 m')+deck(128,33,281)+
      (q===0?line(170,128,170,61,slate,9)+line(170,61,x,61,ocean,9)+line(x,61,x,95,slate,5)+pin(170,61):repeat(11,i=>wheel(48+25*i,123,9,n*47)))+
      crate(x,q===0?111:115)+ruler(50,134,252,6,.5)+track(0,t,6),
      '第 '+t+' s，箱心距离起点 '+round(n*.5)+' m。'+(t?'全段平均速度约 '+round(n*.5/t)+' m/s。':'先读初始位置。')];
  }];
  const bandwidth=q=>['滑动到不同时间的泡膜观察示意。可切换标记层，记录可见带数和位置。图中颜色只用于识别条纹。',[R('记录序号',1,5,q,'帧'),C('叠加',['原图','位置刻度'])],([n,k])=>{
    const count=3+n;
    return [board(navy)+dot(180,85,72,plum,sea,3)+repeat(count,i=>{const y=-58+116*i/(count-1),w=Math.sqrt(66**2-y*y);return path('M'+(180-w)+' '+(85+y)+'q'+w+' 20 '+w*2+' 0','none',[gold,sea,coral,leaf][i%4],7)})+
      oval(153,36,11,7,paper)+(k?frame(103,13,154,144,6,8,ice):'')+tag(46,79,count+' 条',73)+track(0,n-1,4),
      '第 '+n+' 帧可数 '+count+' 条示意带。'+(k?'用相同刻度比较条纹位置。':'这些是可直接记录的特征。')+'条纹的形成原因还需要解释。'];
  }];
  const matchLog=(name,d,u,start,end,real=0)=>['对照'+name+'的两次记录。拖动时刻，在直线估计和新增记录之间比较，分辨实测点与插值。',[R('经过',0,60,30,'min'),C('资料',['仅两端','增加中点记录'])],([t,k])=>{
    const I=start+(end-start)*t/60,M=(start+end)/2+real,n=k?I+real*(1-abs(t-30)/30):I;
    const X=v=>35+4.8*v,Y=v=>101-57*(v-(start+end)/2)/(abs(end-start)+abs(real)||1);
    return [head(name+' · '+u)+frame(35,44,288,104,6,4)+line(35,Y(start),323,Y(end),slate,2,'3 3')+
      (k?line(35,Y(start),179,Y(M),teal)+line(179,Y(M),323,Y(end),teal)+pin(179,Y(M),teal):'')+pin(35,Y(start))+pin(323,Y(end))+pin(X(t),Y(n),orange)+
      words(50,162,d,82)+words(307,162,'+60 分',89)+track(0,t,60,30,184,300),
      '第 '+t+' 分钟 '+round(n)+' '+u+'。'+(t===0||t===60||t===30&&k?'这是本图提供的记录点。':'图线插值，并非该时刻的直接测量。')+'中点线性估计为 '+round((start+end)/2)+' '+u+'。'];
  }];
  const projection=q=>['设竖直杆高 1 m，阳光平行。拖动太阳高度角，保持地面水平，比较影长与'+(q?'重复读数':'太阳位置')+'。',[R('高度角',20,80,45,'°'),R('复测偏差',-.1,.1,0,'m',.01)],([a,e])=>{
    const h=1/Math.tan(rad(a)),x=113+75*h;
    return [board(sky)+deck(146)+line(113,146,113,71,slate,6)+sun(113-36*cos(a),71-36*sin(a),.79)+line(113,71,x,146,ochre,2)+line(113,146,x,146,navy,7)+pin(x+75*e,146)+tag(258,37,'杆高 1 m',136)+track(0,a-20,60),
      '预测影长 '+round(h)+' m。复测标记 '+round(h+e)+' m，相差 '+round(abs(e))+' m。比较时要统一杆高和观测位置。'];
  }];
  const beads=q=>['从'+(q?'外观变化':'镜头记录')+'中提取可观察量。拖动时间，比较示意图中的影像大小、位置和过程，解释层另列。',[R('帧号',0,6,3,'帧'),C('显示',['只看观察','对照解释'])],([n,k])=>{
    const frost=q===2||q===3,icepop=q===1;
    return [board(sky)+(frost?path('M9 105L172 34L348 105V159H9Z',clay)+repeat(n*3,j=>place(48+j*37%234,96+j*11%52,repeat(3,i=>place(0,0,line(-9,0,9,0,paper,2),1,60*i)))):
      icepop?rect(170,101,20,55,sand,5)+rect(136,41,88,80,sea,12)+repeat(n*5,j=>fade(.75,cloud(112+j*37%146,51+j*11%72,.33))):
      q===4?oval(181,91,27+n*9,31+5*n,orange,earth,2)+line(181,122+5*n,189,161,ink,1.5):
      q===5?repeat(7,i=>rect(28+44*i,115-5*n,37,45+5*n,['#a183bf',blue,teal,leaf,gold,orange,rose][i],4)):
      line(95,34,95,143,slate,9)+line(265,34,265,143,slate,9)+repeat(n%3,i=>path('M95 72L137 88L185 59L215 90L265 72','none',i?sky:gold,6)))+
      tag(180,20,['亮线记录','白雾范围','瓦面覆盖','霜花记录','气球轮廓','可见色带'][q],162)+track(0,n,6),
      ['可见亮线 '+(n%3?1:0)+' 条。','白色区域以 '+n*5+' 个示意斑块标示。','覆盖区出现 '+n*3+' 个花状标记。','第 '+n+' 帧出现 '+n*3+' 个霜花标记。','气球轮廓宽 '+2*(27+n*9)+' 图格。','图示有 7 种标记色，带高 '+(45+5*n)+' 图格。'][q]+
      (k?['放电机理要另查证据。','雾滴可能来自周围水汽凝结。','水汽直接凝华属于解释。','若要确定前后温度还需独立记录。','内部气压变化需另行测量。','色带的形成原理不能从计数直接得出。'][q]:'只记录图面可见特征。')];
  }];
  register([
    ["compare-motor-model-performance-by-repeatable-motion","用多轮启动记录评价电动机模型的稳定性","跨学科实践要求评价简易模型能否持续转动。一次刚好起动与相同条件下多次稳定运行是不同证据。",'sampleTrials','相同供能下的启动','转',[9,8,0,7,0,0,9,8,8,0],[7,8,9,7,9,8,9,9,8,8],1],
    ["compare-apparent-length","用同一长度标准复核目测的长短关系","线段周围的图形会影响长短判断。把两端对准同一把尺子的刻线，比较两个读数之差，可以检验目测结果。",'compareRods',0],
    ["sk8u-ruler-contrast","用同一把尺复核横放与竖放的长度","本页回顾图用横竖摆放的两根棒，引出目测与实际测量的区别。",'compareRods',1],
    ["suke9-upper-machine-purpose","用动作与效果说明机械的作用","第十一章开篇把筷子和空间站机械臂并列，引出机械能帮人做什么的问题。",'transport',0],
    ["sk8u-machine-observation","从参观任务中选出可以记录的机械变化","实践题建议通过参观生产现场了解科技的影响，可以从机械部件的运动入手。",'transport',1],
    ["sk8u-colour-record","从泡膜色彩的观察中提出比较问题","大肥皂泡的照片记录了膜上的多种颜色，活动区分提出问题与给出原因。",'bandwidth',2],
    ["jiaoke8-upper-wonder","从现象中提炼需要解释的问题","本节用奇妙现象引导学生先观察再思考原因。",'bandwidth',4],
    ["label-a-between-hour-air-temperature-from-a-line-segment-as-an-estimate","从时点折线估读气温并标注未实测","表1.1-3列整点气温，题4要求把表画成图并从图估计13:30的值，实际表未含13:30行。",'matchLog','气温','13:00','℃',26,30,-1],
    ["sk8u-sky-question","把日月变化的描述改写为物理问题","引言从日月运行和风云变化说起，提示观察者从日常现象中提出问题。",'projection',0],
    ["repeat-check-claim","用独立复测检查从偶然发现得到的判断","探索从注意到一个现象开始。把第一次观察写清楚，再让别人按相同的条件检查，可以看出这个发现能否重现。",'projection',1],
    ["model-flash-limit","区分放电模型的可见现象与推论","模型能展示某些相似现象。比较真实雷电的尺度或能量还需要对应的测量资料。",'beads',0],
    ["observation-inference-pair","把直接看到的现象与对成因的猜想分开","冰棍周围的白气能被看见，白气由什么形成却要靠进一步的证据。记录观察时可以给猜想另留一栏。",'beads',1],
    ["separate-a-historical-frost-description-from-its-physical-explanation","把古文里记下的霜花与物理解释分开","自我检测第3题引用宋代屋瓦霜花的记载，并追问形成原因。只考查史料与物态解释的证据层次。",'beads',2],
    ["sk8u-frost-evidence","从霜雪谚语中分出观察和解释","练习让读者联系霜前和雪后的冷暖感受，讨论温度与物态变化。",'beads',3],
    ["jiaoke8-upper-balloon","从气球变化辨认观察量与解释","气球系列图片展示不同条件下的声音或外形变化。",'beads',4],
    ["turn-a-natural-phenomenon-caption-into-one-answerable-observation-question","把自然现象图注问成一个可核对的问题","图1把冰山、雾凇、彩虹等自然现象和各自的探究问题并列。",'beads',5],
    ["sk8u-hypothesis-talk","把探究交流中的猜想和观察证据分开","正文说明解释与交流的作用，杯子和回形针的例子让学生比较预测与实际记录。",'sampleTrials','预估容量 10 枚','枚',[8,10,9,7,9,10,8,9,9,9],[10,10,9,10,10,10,10,8,10,10],10],
    ["report-a-saving-estimate-separately-from-follow-up-measurement","在节能展示中分列预计值、实测值与差异说明","展示交流要求说明方案效果。估算值来自假设条件，实测值来自跟踪记录，两者应保留标签并比较差异。",'savingPlan'],
    ["jiaoke8-upper-motion","把运动现象和能量变化配成问题","章首页把认识运动、描述速度和能量变化联系起来。",'puck'],
    ["eight-upper-sound-check-source-and-listener-positions-in-an-acoustic-reflection-diagram","沿反射图辨认哪一个位置得到更强的声音","固定接收位置与输出，变更发声位置，才能把新增记录与原来的中心接收行对比。",'echoes'],
    ["sk8u-sunlight","从阳光下看到的景物提出光路问题","第二章以明媚阳光为主题，可从日常看到物体和影子的经验开始讨论。",'bench']
  ],{sampleTrials,compareRods,transport,bandwidth,matchLog,projection,beads,
    savingPlan:()=>['预测每天少用 100 W 设备 4 小时。修改记录时长，切换实施状态。',[R('记录用时',0,8,3,'h'),C('状态',['尚未实施','得到实测记录'])],([n,k])=>[
      head('预计节省 0.4 kWh')+bar(34,65,292,4,8,slate,fog)+bar(34,119,292,n,8,k?teal:orange,fog)+track(0,n,8),
      (k?'按实测时长估计':'按假定时长预估')+'可节电 '+round(n/10)+' kWh。'+(k?'仍可与电表记录交叉核验。':'尚无节电实绩。')]],
    puck:()=>['同一小车在水平面受恒定阻力，拖动初速度，观察动能与能克服阻力移动的距离。',[R('初速度',0,6,4,'m/s'),R('阻力',1,5,2,'N')],([v,F])=>[
      head('质量 1 kg · 直至停下')+deck()+fade(.35,car(41,140))+car(41+7.6*v*v/F,140)+vector(41,77,v*31,0)+track(0,v,6),
      '初动能 '+.5*v*v+' J，可克服 '+F+' N 阻力移动 '+round(.5*v*v/F)+' m。']],
    echoes:()=>['按纸面记录计数，每条线代表相同份额反射记录。选择测点，比较有限条路径的通过数。',[C('测点',['中心','边侧']),R('记录线数',2,8,5,'条')],([k,n])=>[
      board()+dot(137,84,72,ice,slate,3)+repeat(n,i=>line(137,84,137+72*cos(360*i/n),84+72*sin(360*i/n),i&&k?fog:teal,3))+pin(k?185:137,84)+tag(280,91,(k?1:n)+' 条',103)+track(1,n-2,6),
      '中心 '+n+' 条，右侧测点 1 条。该图支持比较反射记录，不代表实测分贝数。']],
    bench:()=>['切换阳光和反射路径，逐段追踪石凳表面到眼睛的光。',[C('照明',['阳光','遮住阳光']),C('观察路径',['通畅','遮挡'])],([a,b])=>[
      board(sky)+sun(56,44)+rect(133,112,91,48,slate,5)+oval(306,58,24,12,paper,ink)+dot(306,58,8,ink)+vector(77,56,a?36:94,a?20:54,ochre)+(a?line(116,43,116,91,ink,5):vector(178,110,b?63:109,b?-25:-45,blue))+(b?line(243,41,243,111,ink,5):'')+choose(['照亮','挡光'],a,0),
      '可贯通光路 '+(!a&&!b?1:0)+' 条。'+(a?'没有入射光。':b?'石凳被照亮，反射到眼睛的这条路被阻断。':'阳光经石凳反射进入眼睛。')]]
  });
  const safeguards=(q)=>['用绝缘边界图检查异常。拖动放大窗，观察外层与内层；本模型只读图，勿触碰有异常的设备。',[R('观察位置',0,8,q%2?2:5,'格'),C('外层',['完整示意','裂口示意'],q<2?1:0)],([n,k])=>{
    const x=44+n*34;
    return [head('外层绝缘 · 内层导体')+rect(27,81,306,57,ocean,18)+rect(27,104,306,13,orange,5)+
      (k?path('M189 78L205 95L196 97L212 108L222 97L217 89L230 78Z',snow,rose,2):'')+rect(x-16,64,32,87,'none',2,gold,4)+track(0,n,8),
      '第 '+n+' 格'+(k&&n===5?'发现 1 处外层缺口。':'没有标出缺口。')+(k?'整图有异常，应停止使用，远离并告知成年人。不能由裂口推断发生原因。':'示意图不足以判定实际设备安全。')];
  }];
  const materials=(q)=>['把制品换成不同材料，或者把同一材料做成不同形状。比较相同实体体积下的质量与用途。示例材料密度以 g/cm³ 计。',[C('形状',['杯','板','珠'],q===2?2:0),C('材料',['铝合金','玻璃','铜'],q===2?1:0),R('材料体积',5,40,10,'cm³')],([i,j,n])=>{
    const rho=[2.7,2.5,8.9][j],c=[slate,sea,clay][j];
    return [head(['杯','板','珠'][i]+' · '+['铝合金','玻璃','铜'][j])+place(103,103,[
      path('M-50 -47H-37L-30 28H30L37 -47H50L39 38H-39Z',c),rect(-57,-18,114,36,c,2),dot(0,0,40,c,ink,1)][i],.8+.011*n)+tag(255,72,'密度 '+rho,126)+tag(255,119,round(n*rho)+' g',132)+track(2,n-5,35),
      '材料体积 '+n+' cm³，质量约 '+round(n*rho)+' g。改变制品形状并不自动改变材料类别。'];
  }];
  const selection=(name,m,v,u,lim,base,direction=1,criterion='质量',unit='g')=>['为'+name+'筛选材料。拖动'+criterion+'上限和性能门槛，核对所有条件。表中记录均为纸面样例。',[R(criterion+'上限',0,base*2,base,unit),R(u+'门槛',0,20,lim,'格'),C('资料',['全部','仅'+criterion])],([L,d,k])=>{
    const good=m.map((w,i)=>w<=L&&(v[i]-d)*direction>=0);
    return [head(criterion+' ≤ '+L+' '+unit+' · '+u+(direction===1?' ≥ ':' ≤ ')+d)+repeat(3,i=>{
      const y=59+46*i;
      return words(38,y+4,label(i),25)+rect(65,y-11,121*m[i]/Math.max(...m),15,teal,2)+words(224,y+3,m[i]+' '+unit,64)+tag(303,y,k?'未知':v[i]+' 格',80,k?fog:good[i]?mint:peach);
    }),'有 '+m.filter(w=>w<=L).length+' 项'+criterion+'达标。'+(k?'没有性能记录，不能完成筛选。':good.some(Boolean)?'两项均达标的有 '+good.map((p,i)=>p?label(i):'').filter(Boolean).join('、')+'。':'当前没有同时达标的材料。')];
  }];
  const rebound=q=>['依次看'+(q?'坐垫受压':'书签弯曲')+'前、受力时、撤力后的形状。虚线为基准，比较不同样件的残余形变。',[C('状态',['原状','加载','卸载'],2),R('峰值形变',2,12,8,'mm'),C('样件',['可恢复','部分恢复'],q?0:1)],([t,n,i])=>{
    const d=t===0?0:t===1?n:n*.5*i;
    return [head('形变 '+d+' mm')+line(48,75,312,75,slate,2,'5 3')+path('M52 75Q180 '+(75+10*d)+' 308 75'+(q?'V148H52Z':''),q?sky:'none',teal,q?3:8)+
      (t===1?vector(180,44,0,21+d*5):'')+choose(['原状','加载','卸载'],t,0),
      '峰值记录 '+n+' mm。'+(t===2?'卸载后残余 '+d+' mm，恢复比例 '+(1-d/n)*100+'%。':'还需对照卸载后的读数。')];
  }];
  const cover=(q)=>['模拟同样厚度的材料受热。比较是否保持外形以及另一侧升温，这两种证据分别记录。',[R('经过',0,10,6,'min'),C('样品',['甲','乙','丙'],q)],([n,i])=>{
    const h=n*[3,.8,.6][i],d=i===2&&n>4?(n-4)*6:0;
    return [head('另一侧 '+round(20+h)+' ℃')+repeat(4,j=>vector(26,64+j*22,74,0,rose))+path('M125 48Q'+(125+2*d)+' 98 125 148H179Q'+(179+2*d)+' 98 179 48Z',sand,earth)+
      rect(246,56,38,93,ice,4,slate)+rect(249,146-2*h,32,2*h,orange,2)+track(0,n,10),
      '外形偏移 '+d+' 格，背面温升 '+round(h)+' ℃。没有变形不等于隔热表现较好。'];
  }];
  const clearPanel=q=>['比较光穿过同厚度样片后的照度与细节。元件只对符号图样作示意，透光与清晰度分开记录。',[C('样片',['透明','磨砂','遮光'],q),R('入射照度',0,200,120,'lx',10)],([k,n])=>[
    head('通过样片后的图样')+panel(47,49,270,96,navy)+fade(n/200*(k===1?.65:k===2?.05:.9),k===1?rect(93,64,174,66,ice,29):repeat(8,j=>rect(89+j*24,63,10,68,ice,2)))+track(1,n,200),
    '出射照度约 '+round(n*[.9,.65,.05][k])+' lx。'+(!n?'没有入射光。':k===1?'仍有光通过，但散射使细节难分。':k?'通过的光很少。':'可区分条纹。')]];
  const warmth=q=>['改变两份同种液态水的质量和温度，比较相对 0℃ 液态水的显热。水的比热容近似取 4200 J/(kg·℃)。',[R('乙质量',.1,.8,.5,'kg',.1),R('共同温度',10,40,20,'℃')],([m,t])=>[
    split('甲 · 0.1 kg','乙 · '+m+' kg')+repeat(2,i=>{const x=i?269:91,a=i?m:.1;return panel(x-55,48,110,95)+rect(x-52,141-110*a,104,110*a,sea,2)+words(x,165,round(a*4200*t)+' J',136)})+track(0,m-.1,.7,34,185,292),
    '以同一参考状态计，感热量之比为 1∶'+round(m/.1)+'。同温下不能直接断言总内能一样。']];
  register([
    ["recognize-insulation-damage-and-stop-use-before-testing-a-household-device","用绝缘边界识别家庭用电隐患并选择停止使用","正常使用依赖绝缘与完整外壳将人体和带电回路隔开。潮湿或破损可能破坏边界。发现异味、破损或触电征兆，应远离危险处、停止使用并请成人或专业人员处理，学习验证在低压仿真或合格教具中进行。",'safeguards',0],
    ["suke9-lower-warning","把用电异常的观察与成因推测分开","安全提示列出绝缘层破损等异常情况，要求重视观察依据。",'safeguards',1],
    ["suke9-lower-scope","从图注区分人身风险与设备风险","安全用电资料分别讨论对人的影响和对设备的影响。",'safeguards',2],
    ["suke9-lower-housing","根据剖面图区分导电材料和绝缘外壳","器具剖面图对金属部分和绝缘外壳作了不同标注。",'safeguards',3],
    ["sort-material-examples-by-composition-and-use","把制品用途和材料类别分开记录","开采、冶炼和加工的例子显示，原料、中间材料和制品可以不同。判断材料类别时先看制品由什么制成。",'materials',0],
    ["suke8-lower-object","分开记录制品和组成它的材料","章首由碗碟等物体引出物质及其不同属性。",'materials',2],
    ["choose-a-light-insulating-material-using-two-independent-tests","用同体积称量和同条件温升两项证据筛选隔热材料","同体积下较轻支持密度较小。判断隔热性能还要另做传热比较，例如用相同厚度的材料包相同容器，保持初温、环境和观察时间一致。选材时将两个结论分别与用途核对。",'selection','衬层',[6,10,12],[8,4,3],'温升',5,10,-1],
    ["choose-low-density-material-under-a-second-performance-limit","在满足性能要求的候选材料中选轻质方案","轻质材料阅读与调查表要求把性能和用途配对。比较等体积部件时，先剔除不符合用途的材料，再看密度。",'selection','隔热板',[18,22,12],[5,4,10],'温升',6,24,-1],
    ["suke8-lower-select","用多项要求筛选工程材料","新材料的使用实例说明不同部件有不同的性能要求。",'selection','外壳',[70,85,78],[5,10,9],'耐磨',8,80],
    ["match-material-performance-with-a-product-test","从制品用途反推需要检验的材料性质","自我检测把材料性能与产品用途相连。先描述实际需要，再选择能够检测这种性质的观察方法。",'rebound',0],
    ["suke8-lower-bike","按自行车部件的功能核对材料标签","共享单车练习将部件名称、所用材料和物理属性逐项配对。",'rebound',1],
    ["suke8-lower-thermal","区分耐高温与阻碍热量传递的要求","航天返回舱材料说明耐热和隔热性能需要分别考查。",'cover',0],
    ["suke8-lower-property","由使用目的反推所需物理属性","不同材料的应用图列出硬度、导电性等可比较的物理属性。",'clearPanel',1],
    ["separate-average-particle-motion-from-total-internal-energy","区分温度、样品多少和内能总量","温度会反映粒子热运动的平均程度，内能还取决于粒子总数及分子间相互作用。比较同成分、同物态、同温样品时通常量多者内能更多。物体整体平移的动能不直接算在内能里。",'warmth',0],
    ["suke8-lower-box","用温度和携带限制评价保温方案","设计评价部分要求同时考虑保温指标和运输方式。",'container'],
    ["bound-a-material-waste-claim-by-its-disposal-evidence","按使用次数与废弃去向核对材料减废结论","材料与环境的讨论涉及一次性用品和回收。把使用次数、废弃质量和实际回收记录分开，结论才有明确范围。",'waste'],
    ["restrict-a-material-property-claim-to-its-temperature-range","给材料电阻性质的结论保留温度条件","半导体和超导现象的资料说明材料在不同条件下的导电表现可能不同。某一温区内的记录不能直接外推到任意温度。",'superconductor'],
    ["compare-melting-point-claims-only-under-the-stated-composition-and-pressure","给熔点读数保留成分和压强条件","科学窗把外界压强和掺入物质列为影响熔点的条件，并比较纯物质与混合物的表述。",'melt'],
    ["specific-heat-row-by-state","按物态选择比热容数据并预测温升","表13.1-1分别列水和冰的比热容。",'thermalState'],
    ["choose-between-heat-explanations-from-a-specific-heat-remeasurement","用比热容复测检验摩擦温升的一种解释","科学世界以伦福德的比热容测量讨论对热本质的认识。",'friction'],
    ["distinguish-three-heat-transfer-mechanisms-by-the-presence-of-matter-and-bulk-motion","根据介质和整体运动区分传导、对流与辐射","传导可通过接触材料把内能逐段传递。流体整体流动可把内能从一处带往另一处，形成对流影响。热辐射可借电磁波跨过真空。真实装置中多种机制都可能存在，评价某一措施时要说明被抑制的路径。",'heatRoute']
  ],{safeguards,materials,selection,rebound,cover,clearPanel,warmth,
    container:()=>['运送总量上限 1500 g。比较空盒质量、内容物与额外衬层，检验是否超出。',[R('内容物',0,1500,1180,'g',10),R('衬层',0,200,0,'g',10)],([a,b])=>[
      head('空保温盒 320 g')+bar(28,71,304,a+320+b,2020,a+320+b>1500?rose:teal,fog,30)+line(28+304*1500/2020,56,28+304*1500/2020,118,navy,3)+words(180,140,'合计 '+(a+b+320)+' g')+track(0,a,1500),
      '还能装 '+(1180-b)+' g 内容物。当前'+(a+b<=1180?'符合要求。':'超出 '+(a+b-1180)+' g。')]],
    waste:()=>['每个包装重 5 g。模拟 60 次使用，以相同次数比较重复利用和实际回收。',[C('每个使用次数',['1 次','2 次','3 次','5 次']),R('回收比例',0,100,50,'% ',25)],([k,r])=>{
      const n=60/[1,2,3,5][k];
      return [head('包装 '+n+' 个')+repeat(n,i=>rect(34+i%15*20,50+Math.floor(i/15)*26,15,21,i<n*r/100?teal:fog,3))+track(1,r,100),
        '实际回收 '+n*r/100+' 个，共 '+n*r/20+' g。可回收标识不能代替去向记录。'];
    }],
    superconductor:()=>['一份特定材料的虚拟低温记录，零电阻条件以 90 K 为示例。移动温标，观察临界条件两侧的区别。',[R('温度',50,300,80,'K',5)],([v])=>[
      head(v<90?'示例零电阻区间':'示例非零电阻区间')+frame(30,47,300,103,10,4)+path('M30 150H78V115L330 65','none',teal,3)+pin(30+(v-50)*1.2,v<90?150:115-(v-90)*50/210)+track(0,v-50,250),
      v+' K。'+(v<90?'图示条件下电阻为零。':'电阻不为零。')+'限于该样品和给定条件。']],
    melt:()=>['两个虚拟样品卡。对照成分、外压与熔化记录，检查能否单独归因。',[C('成分',['纯冰','含杂质样品']),C('外压',['标准气压','其他气压'])],([a,b])=>[
      head('记录条件 · '+(b?'其他气压':'标准气压'))+repeat(a?11:10,i=>rect(75+i%5*43,52+32*Math.floor(i/5),32,25,i===10?orange:sea,3))+choose(['纯冰','含杂质样品'],a,0),
      '与标准气压下纯冰相比，共改变 '+(a+b)+' 项条件。'+(a||b?'须另查相同条件的熔化记录。':'熔点约为 0℃。')]],
    thermalState:()=>['质量 1 kg 的水或冰，不跨越相变点。温升相同，比较所需热量。冰比热容约 2100 J/(kg·℃)。',[R('温升',1,8,4,'℃'),C('初态',['冰 −10℃','水 20℃'])],([d,k])=>[
      head('末温 '+((k?20:-10)+d)+' ℃')+bar(35,80,290,d*(k+1),16,orange,fog,35)+track(0,d-1,7),
      '比热容约 '+(k?4200:2100)+' J/(kg·℃)，吸热 '+d*(k?4200:2100)+' J。']],
    friction:()=>['摩擦功全部转为 0.1 kg 样品内能的理想记录。调节能量与复测的比热容。',[R('摩擦功',0,500,200,'J',10),R('复测比热容',500,1500,1000,'J/(kg·℃)',50)],([W,c])=>[
      head('初始比热容 1000 J/(kg·℃)')+crate(68+.45*W,123)+deck(123)+vector(40,76,W*.4,0)+track(0,W,500),
      '本段按复测值计算，温升约 '+round(W*10/c)+' ℃。'+(W>0&&c>=1000?'比热容未减小也可以升温。':'同时核对做功量。')]],
    heatRoute:()=>['选择传热模型，观察能量传播时是否伴有介质整体流动。进程格不对应具体时间。',[C('通道',['金属棒','流体循环','辐射']),R('进程',0,8,3,'格')],([k,n])=>[
      head(['热传导','对流','热辐射'][k])+sun(48,97,.9)+(k===0?repeat(8,i=>rect(84+28*i,78,28,38,i<n?orange:slate,1)):k===1?
        repeat(12,i=>dot(194+110*cos(i*30+n*15),101+37*sin(i*30+n*15),7,i<6?orange:blue)):repeat(3,j=>wave(74,65+32*j,31*n,9,n/2,0,0,orange)))+track(1,n,8),
      '进程 '+n+'/8。'+['棒内温度改变，不要求整根棒迁移。','流体自身移位，携带能量。','电磁辐射也能穿过真空。'][k]]]
  });
  const thermoShift=q=>['刻度高度按相对位移示意。'+(q?'比较普通液柱与带保留结构的示意仪器。观察离开后能否保留峰值。':'两支温度计经历相同温差，比较每摄氏度位移。'),[R('升温',1,10,5,'℃'),C('阶段',['升温后','回到原温'],q)],([n,k])=>[
    split('甲 · 普通',q?'乙 · 保留峰值':'乙 · 细管')+repeat(2,i=>{
      const h=(k&&!(q&&i)?0:n)*(q||i===0?2:3),x=91+i*178;
      return rect(x-10,48,20,103,paper,8,slate)+dot(x,143,15,rose)+rect(x-4,125-2.4*h,8,17+2.4*h,rose,1)+repeat(7,j=>line(x+13,125-12*j,x+23,125-12*j,slate,1))+
        (q&&i?path('M-4 0L3 5L-4 10Z','none'): '')+words(x,181,h+' mm',123);
    }),q?'升温峰值液柱增量 '+2*n+' mm。'+(k?'保留结构暂留峰值，普通仪器已回落。':'回到原温后再看。'):'相同温升 '+n+' ℃，甲每度 2 mm、乙每度 3 mm，乙位移更敏感。']];
  const probe=q=>['模拟热图使用伪彩色，蓝区 25～27℃，橙区 32～34℃。切换探测方式，比较温度对应的传感器信号。',[R('测点',1,6,4,'号'),C('探测',['接收辐射','接触电阻'],q)],([n,k])=>{
    const t=[25,26,27,32,33,34][n-1];
    return [head((k?'电阻式':'辐射式')+'测温')+repeat(6,i=>tap(0,i+1,rect(27+51*i,97,51,52,i<3?blue:orange,2)+words(52+51*i,129,i+1,34,paper)))+
      (k?line(52+51*(n-1),55,52+51*(n-1),101,ink,4):vector(52+51*(n-1),92,0,-36))+track(0,n-1,5,52,178,255),
      '模型读数 '+t+' ℃。'+(k?'示例电阻 '+(100+t)+' Ω，电信号经标定换算温度。':'由热辐射换算，颜色表示数值范围。')];
  }];
  const gas=q=>['封闭空气近似理想气体，初态 0℃、101.3 kPa 时取密度 1.29 kg/m³。观察改变条件后的'+(q?'活塞移位':'密度变化')+'。',[R('温度',0,60,q?40:0,'℃'),R('压强',85,120,101.3,'kPa',.1)],([t,p])=>{
    const V=(t+273.15)/273.15*101.3/p,x=35+177*V;
    return [head('相对体积 '+round(V,3)) +rect(33,57,x-33,83,peach,4,slate)+repeat(40,i=>dot(42+(x-58)*(i%10)/9,68+20*Math.floor(i/10),3,clay))+
      line(212,49,212,151,blue,2,'3 3')+rect(x,54,13,88,slate,2)+line(x+7,99,330,99,ink,5)+track(0,t,60),
      '密度约 '+round(1.29/V)+' kg/m³，活塞相对初位的变化为原气柱长的 '+round((V-1)*100,1)+'%。只在等压时可直接比较升温与膨胀。'];
  }];
  const distanceUnits=(name,a0,b0,u,v,x,y)=>['统一单位比较'+name+'。切换显示单位后，实际长度之比保持不变。条长用对数刻度压缩。',[R('甲读数',a0/2,2*a0,a0,u,a0/10),R('乙读数',b0/2,2*b0,b0,v,b0/10),C('统一为',[u,v])],([m,n,k])=>{
    const a=m*x,b=n*y,D=k?y:x;
    return [head(name)+' '+repeat(2,i=>{const h=i?b:a;return rect(36,53+58*i,285*Math.log1p(h/Math.min(a,b))/Math.log1p(Math.max(a,b)/Math.min(a,b)),19,i?teal:orange,3)+words(180,96+58*i,label(i)+' '+round(h/D,8)+' '+(k?v:u))})+
      track(0,m-a0/2,a0*1.5),'甲 '+round(a/D,8)+' '+(k?v:u)+'，乙 '+round(b/D,8)+' '+(k?v:u)+'。长的是短的 '+round(Math.max(a,b)/Math.min(a,b),4)+' 倍。'];
  }];
  const hands=q=>['同一张 100 cm 桌面。调节两个人的'+(q?'掌宽':'一拃长度')+'，再改用统一标尺。最后一段不足一格也按实际长度计。',[R('甲单位',10,30,25,'cm'),R('乙单位',10,30,20,'cm'),C('标尺',['各自尺度','统一 10 cm'])],([a,b,k])=>[
    head('桌面真长 · 100 cm')+repeat(2,i=>{
      const n=k?10:i?b:a;return rect(28,55+i*58,304,23,sand,2)+repeat(1+Math.floor(100/n),j=>line(28+3.04*n*j,52+i*58,28+3.04*n*j,82+i*58,earth,2))+words(180,98+i*58,label(i)+' · '+round(100/n,2)+' 格');
    })+track(0,a-10,20),'单位长度为 '+(k?'同一 10 cm':a+'、'+b+' cm')+'。按各自单位换算，桌长都是 100 cm。']];
  const symbol=q=>['切换物理量，调节两项读数。检查量的符号与单位，比较同一商表示的物理意义。',[C('计算',['速度','电阻'],q),R('路程 / 电压',1,12,6,''),R('时间 / 电流',1,4,2,'')],([k,n,d])=>[
    head(k?'R = U / I':'v = s / t')+frame(31,44,298,103,12,4)+line(31,147,31+74.5*d,147-8*n,teal,3)+pin(31+74.5*d,147-8*n)+tag(191,156,round(n/d)+(k?' Ω':' m/s'))+track(1,n-1,11,30,185,300),
    (k?'电压 '+n+' V，电流 '+d+' A，R = ':'路程 '+n+' m，用时 '+d+' s，v = ')+round(n/d)+(k?' Ω。Ω 表示欧姆。':' m/s。m/s 是速度单位。')]];
  const scaleBridge=q=>['按比例变换长度。'+(q?'用核直径毫米数放大得到原子模型直径。':'把桥梁原长缩小到模型尺寸。'),[R('原长',1,q?5:120,q?1:80,q?'mm':'m'),R('倍率数值',q?1000:100,q?20000:500,q?10000:200,'',q?1000:10)],([L,k])=>[
    head(q?'放大 '+k+' 倍':'比例 1∶'+k)+(q?dot(180,98,23+45*L*k/1e5,ice,blue,2)+pin(180,98):line(38,101,321,101,slate,4)+repeat(5,i=>path('M'+(38+56*i)+' 101l28 -36l28 36','none',teal,3)))+track(1,k-(q?1000:100),q?19000:400),
    q?'模型直径 '+L*k+' mm = '+L*k/1000+' m。中心标记不按尺寸绘制。':'模型桥长 '+round(L*100/k)+' cm。图中仅表示结构。']];
  register([
    ["thermometer-response-scale","用相同温差引起的液柱位移比较温度计灵敏程度","比较两支液体温度计时要看同样温度变化引起的液柱长度变化。量程宽与每度的液柱变化大是两个不同指标。",'thermoShift',0],
    ["sk8u-instrument-choice","区分测温工具的用途与保留示数的设计","体温计图片和细管局部图提示可以从构造比较测温工具。",'thermoShift',1],
    ["sk8u-fridge-map","对照色标读冰箱外壳的温度分布","普通照片和红外照片展示同一冰箱外部不同位置的热学信息。",'probe',0],
    ["match-a-thermometer-card-to-its-temperature-sensitive-quantity","按温度敏感量给不同温度计分组","图1.1-12拓展阅读把红外、双金属片、电阻等温度计对应到热辐射、热膨胀或电阻等不同读数依据。",'probe',1],
    ["read-density-tables-with-the-given-temperature-and-pressure","核对密度表适用的温度和压强","常温常压的液体表与 0 ℃、标准大气压的气体表各有给定条件。同一种气体在不同温度或压强下可能有不同密度。对照读数前先查两端的状态和单位，再用可比的读数作判断。",'gas',0],
    ["use-a-noncombustion-model-to-test-how-gas-motion-drives-an-output","在无明火教具中检验气体膨胀如何带动机械输出","安全课堂模型可以用规定条件下的温水和可活动薄膜等呈现气体膨胀推动部件，通过标记位移或转动记录输出。一次膨胀用于观察一个过程，连续热机需要重复循环并有能量输入和放出。",'gas',1],
    ["compare-microscopic-and-astronomical-scales-after-unit-conversion","先统一量纲和单位，再比较微观物体与天体的尺度","比较大小须先问两数描述的是长度、时间还是别的物理量，再将长度写成同一单位。示意图可能分别放大天体直径和彼此间距，图上的长短要按相应说明解读。",'distanceUnits','微粒与孔径',80,.5,'nm','μm',1,1000],
    ["choose-a-length-unit-for-the-scale-and-convert-before-comparing","按空间尺度选长度单位并统一数值比较","本页介绍米是长度基本单位，列千米、厘米与毫米等换算，并用铁路距离引出空间尺度。",'distanceUnits','站距与纸宽',15,20,'km','mm',1000000,1],
    ["sk8u-desk-standard","为估测桌子的尺寸选择可复核的标准","比较课桌长宽高的活动引出测量时为什么需要共同的标准。",'hands',0],
    ["jiaoke8-upper-standard","从木工用尺说明统一长度标准的作用","木工尺故事引出按相同基准测量和交流的必要性。",'hands',1],
    ["use-table-headings-to-separate-a-physics-quantity-symbol-from-its-unit","分栏查找物理量符号、单位符号和换算关系","附录分列物理量的名称、符号以及单位的名称、符号，并给出长度、面积、体积、时间与速度的部分换算。对照同一行内各栏核验记录。",'symbol',0],
    ["sk8u-unit-columns","读附录时配对物理量名称与速度单位","附录将物理量、单位的名称和符号分栏，并在备注中列明换算关系。",'symbol',0],
    ["suke9-upper-symbol-index","区分物理量符号和单位符号","附录把常用物理量、物理量符号、单位及换算关系分栏排列。",'symbol',1],
    ["suke8-lower-model","按图示比例检查桥梁模型的长度","桥梁模型方案要求标注相应尺寸并列出可检验的评价指标。",'scaleBridge',0],
    ["suke8-lower-tinycore","把微观尺寸比换算成放大模型的尺寸","练习让学生按比例放大微粒结构并比较模型的大小。",'scaleBridge',1],
    ["read-a-concave-meniscus-at-eye-level-and-correctly-subtract-cylinder-positions","用平视的凹液面最低点读量筒并正确取体积差","装水的普通量筒要放在水平面。先看分度和单位，将视线与凹液面最低点平齐再读。若需要量一项新增体积，前后读数都采用同样方法，用后读数减前读数。",'meniscus'],
    ["sk8u-cooling-table","将冷却表中的时间和温度放到正确的轴上","温度和时间并列的表格与降温曲线展示表格向图像的转换。",'axis'],
    ["jiaoke8-upper-kit","为长度质量温度选择对应仪器","常见实验仪器图列举了天平、温度计等测量工具。",'eraser'],
    ["measure-coin-diameter-and-circumference-with-contact-or-rolling","用相切挡板和整周滚动分别测硬币的直径与周长","教材要求提出测硬币直径和周长的办法。夹在两块平行挡板之间的圆币，两相切面之间的垂直距离是直径。圆币无滑动地沿直线滚动整圈，可由滚动距离求周长。",'disc'],
    ["separate-instrument-resolution-and-repeat-variation-from-a-correctable-procedure-error","区分测量误差、读数波动和可纠正的操作错误","正确操作后，受分度和环境限制仍会有误差。重复测量可用均值减小不稳定的波动，不能靠平均抵消始终同向的零点偏移。曾用错单位、读错端点等是可纠正的错误，应先纠正并重测。",'worn'],
    ["align-the-spring-axis-with-the-force-being-measured","核对测力计轴线与被测拉力的方向","正确使用方法示意图显示，测力计可以倾斜使用，但应在测量方向调零，让弹簧轴线与拉力方向一致，并避免内部摩擦。",'parallel']
  ],{thermoShift,probe,gas,distanceUnits,hands,symbol,scaleBridge,
    meniscus:()=>['凹液面按最低点读数。上下移动视线，比较两次体积记录。',[R('视线上移',-3,3,1,'格'),R('加入',0,20,8,'mL')],([k,n])=>[
      board()+rect(74,25,97,146,paper,2,slate)+path('M76 '+(115-3*n)+'Q122 '+(135-3*n)+' 169 '+(115-3*n)+'V168H76Z',sea)+
        repeat(13,i=>line(170,155-i*10,183,155-i*10,ink,1))+line(121,125-3*n-10*k,288,125-3*n-10*k,rose,2,'5 4')+oval(291,125-3*n-10*k,20,10,paper,ink)+dot(291,125-3*n-10*k,7,ink)+tag(269,25,40+n+' mL')+track(0,k+3,6,28,184,304),
      '初始 40 mL，当前 '+(40+n)+' mL。视线'+(k===0?'与最低点等高。':k>0?'偏高 '+k+' 格。':'偏低 '+(-k)+' 格。')]],
    axis:()=>['横轴分钟，纵轴摄氏度。移动测点，尝试复原第 6 分钟 42℃ 的记录。',[R('时刻',0,10,4,'min'),R('温度',20,60,35,'℃')],([t,v])=>[
      board()+frame(53,22,270,120,10,8)+repeat(5,i=>words(28,146-30*i,20+10*i,38))+ruler(53,142,270,10,1)+pin(53+27*t,142-3*(v-20))+track(1,v-20,40,30,185,300),
      '当前点 ('+t+', '+v+')，与记录分别相差 '+abs(t-6)+' min 和 '+abs(v-42)+' ℃。']],
    eraser:()=>['切换橡皮样品和工具。不同工具分别记录长度、质量或温度。',[C('工具',['尺','天平','温度计']),C('样品',['小块','两块相同样品'])],([k,n])=>[
      head('同温、并排测量')+repeat(n+1,i=>rect(123+i*60,70,56,36,sand,4,earth))+
        (k===0?ruler(123,115,120,6):k===1?deck(110,88,180)+tag(180,137,(n+1)*12+' g'):tag(180,138,'22 ℃'))+choose(['尺','天平','温度计'],k,0),
      ['并排长度 '+(n+1)*3+' cm。','总质量 '+(n+1)*12+' g。','温度均为 22℃。'][k]]],
    disc:()=>['两挡板相切时读直径。切换整周滚动，检查周长与直径关系。',[R('直径',1,4,2,'cm',.1),R('滚过',0,1,.5,'圈',.05)],([d,n])=>[
      head('无滑动滚动 · 长度比例相同')+deck(137)+fade(.3,dot(61,137-9*d,9*d,sand))+wheel(61+18*d*n*PI,137-9*d,9*d,360*n)+repeat(2,i=>line(61+(i?1:-1)*9*d,57,61+(i?1:-1)*9*d,137,slate,2,'4 3'))+track(1,n,1),
      '挡板间距 '+d+' cm，滚动距离 '+round(n*PI*d)+' cm，整周 '+round(PI*d)+' cm。']],
    worn:()=>['尺的塑料边缘和零刻度之间存在距离。改变偏移和次数，看重复是否能消除共同偏差。',[R('边缘偏移',0,5,2,'mm'),R('记录次数',1,6,3,'次')],([d,n])=>[
      head('实长 40 mm')+rect(31,58,200,30,teal,3)+ruler(31+5*d,101,250,10,5)+repeat(n,i=>dot(57+42*i,149,6,rose))+track(0,d,5),
      '从塑料边开始，误读平均值 '+(40-d)+' mm，重复 '+n+' 次仍偏小 '+d+' mm。']],
    parallel:()=>['纸面模型的绳方向固定。调节测力计偏角，比较轴向投影与实际拉力，偏斜读数仅示意分量。',[R('偏角',-45,45,20,'°'),R('拉力',1,10,5,'N')],([a,F])=>[
      board()+line(44,138,308,36,slate,3)+place(92,117,rect(0,-11,118,22,ice,4,teal)+spring(10,0,90,5),1,-21+a)+vector(92,117,F*18*cos(21),-F*18*sin(21))+track(0,a+45,90),
      '沿轴投影约 '+round(F*cos(a))+' N，'+(a?'应对齐两方向。':'两方向对齐。')]]
  });
  const hearing=q=>['左右声道为独立的无声波形。调整相对强度，观察对称摆位时声像偏移趋势。强弱格为虚拟刻度。',[R('左侧',0,10,6,'格'),R('右侧',0,10,q?6:3,'格'),R('两侧距离',1,4,2,'m')],([a,b,d])=>{
    const x=a+b?180+96*(b-a)/(a+b):180;
    return [head('等距接收 · 简化方向线索')+repeat(2,i=>{const n=i?b:a,u=i?323:37;
      return rect(u-11,56,22,61,slate,3)+dot(u,88,8,sky)+wave(i?211:56,88,93,4*n/d,4,0,0,i?blue:teal)})+dot(180,88,19,sand)+line(52,143,308,143,slate,2)+(a+b?pin(x,143):'')+track(2,d-1,3),
      '左、右接收幅度示意值 '+round(a/d)+' 和 '+round(b/d)+'。'+(!a&&!b?'没有信号。':a===b?'方向示意在正中。':'偏向'+(a>b?'左侧。':'右侧。'))+'本图只作同条件比较。'];
  }];
  const lengthTone=q=>['无声基频模型。'+(q?'理想一端封闭管忽略端部修正，声速取 340 m/s。':'同材质同张力，两端固定的弦上波速取 100 m/s。')+'只改变有效长度。',[R('有效长度',10,50,25,'cm'),R('相位',0,360,90,'°',15)],([n,p])=>{
    const f=(q?8500:5000)/n;
    return [head('基频约 '+round(f,1)+' Hz')+line(33,102,33+5.7*n,102,fog,2)+
      (q?rect(32,67,5.7*n,70,sky,1)+line(32,66,32,139,slate,5):pin(33,102)+pin(33+5.7*n,102))+
      wave(33,102,5.7*n,30*sin(p),q?.25:.5)+ruler(33,137,285,10,5)+track(0,n-10,40,30,185,300),
      (q?'空气位移波长约为 4 倍管长。':'基频波长是 2 倍弦长。')+'长度 '+n+' cm，频率约 '+round(f,2)+' Hz。'];
  }];
  const contextSound=q=>['无声情境图。保持同一重复波形，改变接收任务与干扰强度，判断能否继续辨清目标信息。',[C('接收任务',['正在欣赏',q?'听写':'听讲'],q),R('传入强度',0,10,6,'格')],([k,n])=>[
    head('同一周期信号 · 4 次重复')+frame(29,48,302,90,8,2)+wave(29,93,302,4*n,4,0,0,blue)+(k?wave(29,93,302,19,6,0,1,orange):'')+track(1,n,10),
    '蓝色信号 '+n+' 格。'+(k?n>=5?'已达到本示例的干扰门槛，可能影响橙色目标语音。':'低于本示例的干扰门槛。':'当前把蓝色信号当作目标。')+'是否干扰还与任务有关。']];
  const soundMap=q=>['点按测点，读取相同时间窗内的虚拟声级，再切换色标。保持色标一致才能跨图比较。',[R('测点',1,6,q,'号'),C('色标',['甲图','乙图'])],([i,k])=>{
    const D=[48,53,64,58,68,62],A=k?55:50,c=v=>v<A?blue:v<A+10?teal:orange;
    return [head('蓝 < '+A+'，橙 ≥ '+(A+10)+' dB')+repeat(6,j=>{
      const x=28+104*(j%3),y=45+58*Math.floor(j/3);
      return tap(0,j+1,rect(x,y,94,48,c(D[j]),4,i===j+1?navy:fog,3)+words(x+46,y+30,j+1+' 号',78,paper));
    })+track(0,i-1,5),'第 '+i+' 点 '+D[i-1]+' dB，所示最高值为第 5 点 68 dB。色标变化不改变原始测量。'];
  }];
  const delay=q=>['选取同一传播距离。比较往返时长与信号频率，或同一事件的光声到达差。空气声速近似 340 m/s。',[R('单程',34,1700,q?1020:340,'m',34),C('记录',['声与回声','光与声'],q),R('声源频率',100,800,400,'Hz',50)],([s,k,f])=>{
    const t=s/340;
    return [head(k?'共同起点 · 同时发出':'静止反射面 · 原路返回')+line(41,62,316,62,slate,2)+line(41,114,316,114,slate,2)+
      repeat(2,i=>{const d=i?k?t:2*t:k?s/3e8:t;return pin(41+275*d/(2*t),62+i*52,i?rose:teal)+words(183,88+i*52,(i?k?'声音':'回声':k?'光':'到达反射面')+' '+round(d,8)+' s')})+track(0,s-34,1666),
      '声源 '+f+' Hz。'+(k?'同路光先到，时间差约 '+round(t-s/3e8,5)+' s。':'静止条件下回声频率仍为 '+f+' Hz；单程 '+round(t)+' s，往返 '+round(2*t)+' s。')];
  }];
  const sensorBand=q=>['在同一天区切换观测通道。选择数据点，读横轴、相对响应和接收方式。数据均为示意。',[C('通道',['可见光谱','红外探测','射电记录'],q),R('读点',1,6,3,'号')],([k,n])=>{
    const values=[[7,8,3,9,6,5],[6,5,4,5,6,8],[2,4,8,3,1,5]][k],units=['nm','μm','s'],x=i=>k===0?400+i*50:k===1?8+i:i;
    return [head(['可见光 · 波长','红外 · 波长','射电 · 经过时间'][k])+repeat(6,j=>tap(1,j+1,rect(30+52*j,139-values[j]*10,40,values[j]*10,j===n-1?orange:teal,3)+words(50+52*j,158,x(j),46)))+track(1,n-1,5),
      '横坐标 '+x(n-1)+' '+units[k]+'，相对响应 '+values[n-1]+' 格。'+['按波长记录强弱。','接收红外辐射。','这里观察射电信号随时间改变。'][k]];
  }];
  const repeater=q=>['在直线近似下比较直达与两段中继。拖动中继高度，逐段检查是否被'+(q?'月球':'山体')+'阻挡。不考虑绕射和实际距离比例。',[R('中继高度',0,100,50,'格'),C('路径',['直达','中继'],q)],([n,k])=>{
    const x=180,y=142-n,b=q?Math.hypot(127,0)*n/Math.hypot(n,127)<=44:n<=65;
    return [(q?stars():board(sky))+(q?dot(180,142,44,slate):path('M80 142L180 77L280 142Z',slate))+
      (k?line(53,142,x,y,b?rose:teal,3)+line(x,y,307,142,b?rose:teal,3):line(53,142,307,142,rose,2))+
      pin(53,142)+pin(307,142)+pin(x,y,orange)+tag(180,20,k&&!b?'两段均可见':'路径受阻',203)+track(0,n,100,31,186,298),
      '当前 '+(k?2:1)+' 段。'+(k&&!b?'中继两侧通视，可转发信号。':'直线路径接触或穿过遮挡物。')];
  }];
  register([
    ["eight-upper-sound-separate-source-amplitude-from-listener-distance","同时查声源振幅和接收距离，解释响度差异","固定接收距离和传播条件再比较，才能把接收端差异专门用于分析源振幅。",'hearing',0],
    ["compare-two-channel-records-before-inferring-a-perceived-sound-direction","核对双声道相同摆位下的左右强弱来读方向线索","图3.1-9与立体声阅读区两路记录、等距左右扬声器与主观声像，例示双路相同或偏向一侧的情况。",'hearing',1],
    ["jiaoke8-upper-pitch","用橡皮筋比较音调时控制其余条件","探究活动比较橡皮筋等发声体发出声音的高低。",'lengthTone',0],
    ["jiaoke8-upper-pipes","按空气柱长度预测排箫音调","材料把小乐器的发声原理与改变音调联系起来。",'lengthTone',1],
    ["eight-upper-sound-keep-waveform-regularity-apart-from-disturbance-in-an-environment","分别用波形和使用场景判断噪声的两种意思","A 有形状证据而没有实际干扰的记录；B 虽规则却有遮住指令的明确记录。",'contextSound',0],
    ["jiaoke8-upper-noise","从听者任务判断声音是否形成干扰","本节从乐音与噪声的波形和实际听觉情境展开。",'contextSound',1],
    ["sk8u-campus-noise-map","把校园声音记录标在同一张平面图上","实践题把时间、地点和强弱等级放到校园图中，并据此提出改进建议。",'soundMap',2],
    ["jiaoke8-upper-soundmap","区分声源定位资料和隔音效果资料","声学照相机和隔音小屋分别用于定位声源与比较隔音。",'soundMap',5],
    ["distinguish-echo-frequency-change-from-two-way-sound-travel-times","区分发出与回波频率的比较和同一路径双向计时","科学窗口首段展示移动物体反射带来的频率变化。图3.4-4则把顺、逆两个方向的传播时长作比较。只读已给标签。",'delay',0],
    ["compare-light-and-sound-transit-only-after-matching-emission-time-and-path","用同发出时刻与同路径解释光声到达先后","教材用闪电和雷声在远处同时同地发生、观察者先看见闪电作为比较依据。题内给定模拟信号，区分到达顺序与传播时间。",'delay',1],
    ["classify-electromagnetic-spectrum-uses-by-signal-band-and-material-response","按频段和物质响应区分常见电磁波的用途","红外、可见光和无线电波都是电磁波，真空传播速度一样，频率和波长不同。物质对不同频段的发射、吸收和通过能力也不同，设备需匹配其工作信号，例如红外探测与可见光成像。",'sensorBand',1],
    ["match-chinese-telescope-survey-records-to-optical-or-radio-signals","用实测信号说明我国光谱巡天和射电望远镜的不同贡献","郭守敬望远镜的光谱巡天记录天体的光谱，我国的“中国天眼”则接收来自天体的射电信号。介绍一项成就时，先说明仪器记录了什么，再说明这些记录支持研究什么。",'sensorBand',2],
    ["test-the-two-clear-paths-in-a-relay-model","在直线传播的模型中逐段检查中继路径","图中的中继帮助把一段有遮挡的路径改成多段各自可到达的路径。每个相邻站点仍需有能建立联系的通路。",'repeater',0],
    ["suke9-lower-moon","从月球背面示意图说明中继路径","月背通信图把地球、月球与中继星标在不同位置。",'repeater',1],
    ["eight-upper-sound-choose-a-model-by-matching-noise-reduction-and-space-requirements","让隔音测试表同时满足衰减和占用空间两条要求","乙满足旧要求，但厚度 5 mm 超过新上限。丙的分数 7、厚度 3 mm 同时达到新要求。",'selection','隔声板',[6,3,2],[8,7,4],'减弱',6,4,1,'厚度','mm'],
    ["suke9-lower-carrier","辨别广播传输频率和节目音调","无线广播框图沿话筒、发射、接收和放音展开。",'carrier'],
    ["distinguish-reduced-sound-transmission-from-reduced-reverberation","区分外侧传播减弱与内部反射减弱两种证据","图3.3-7对照偏反射的隔音材料和用多孔疏松结构消耗声能的吸音材料，例图分别取阻碍传播与减弱回声。",'insulation'],
    ["suke9-lower-air","区分声音和电磁波对介质的要求","玻璃罩中的手机案例要分清是否收到信号和外面能否听见声音。",'vacuum'],
    ["check-whether-a-fiber-bundle-preserves-the-order-of-image-points","以图像位置对应关系区别单纤维通光与成束转送图形","图4.4-13至4.4-16区分单根光纤光路和纤维束保留各光纤相对排列时传图。题目用虚构彩点图。",'fiber'],
    ["suke9-upper-numbered-display","从服务呼叫模型识别信号来源","跨学科实践用服务呼叫场景引出如何让电路显示不同来源。",'call'],
    ["suke9-lower-code","按短长信号的次序解读编码","码表中的点和划是不同记号，读码要保留次序和间隔。",'code']
  ],{hearing,lengthTone,contextSound,soundMap,delay,sensorBand,repeater,selection,
    carrier:()=>['无声示意。改变话音基频和广播载频，两排波形各使用独立的时间尺度。',[R('基频',100,500,220,'Hz',10),R('载频',500,1500,1000,'kHz',10)],([a,b])=>[
      head('上 10 ms · 下 5 μs')+wave(27,75,306,22,a/100)+wave(27,131,306,22,b/200,0,0,blue)+track(0,a-100,400),
      '话音基频 '+a+' Hz，载波 '+b*1000+' Hz。提高话音基频无需改变载频。']],
    insulation:()=>['读墙外接收与室内反射两份独立记录，分别调整透射与吸声效果。',[R('墙外示意值',0,10,3,'格'),R('室内回波',0,10,8,'格')],([a,b])=>[
      head('室内回波 · 墙外接收')+line(180,49,180,152,slate,8)+wave(27,103,142,4*b,4)+wave(191,103,142,4*a,4,0,0,blue)+track(0,a,10),
      '外侧 '+a+' 格，内侧 '+b+' 格。墙外更弱并不自动说明室内回声消失。']],
    vacuum:()=>['切换传播区域与波的种类，只检查跨越空隙所需条件。',[C('区域',['空气','真空'],1),C('波',['声波','电磁波'])],([k,w])=>[
      stars()+dot(45,91,34,blue)+dot(310,91,23,fog)+(k?'':repeat(20,i=>dot(92+9*i,67+23*(i%3),2,slate)))+wave(77,92,k&&!w?9:210,22,k&&!w?1:7,0,0,gold)+choose(['声波','电磁波'],w,1),
      '可贯通通道 '+(k&&!w?0:1)+' 条。'+(w?'电磁波可在真空传播。':'声波传播需要介质。')]],
    fiber:()=>['四条光纤均能传光。切换端点接法，逐点检查原位对应关系。',[C('出口',['顺序一致','首尾对调'],1),R('追踪',1,4,1,'号')],([k,n])=>{
      const colors=[rose,blue,green,ochre];return [head('四点图卡 · 对应路径')+repeat(4,i=>{const j=k&&(i===0||i===3)?3-i:i;
        return line(57,57+30*i,303,57+30*j,colors[i],i===n-1?5:1)+dot(57,57+30*i,9,colors[i])+dot(303,57+30*j,9,colors[i]);
      })+track(1,n-1,3),'原位对应 '+(k?2:4)+' / 4，第 '+n+' 路输出到 '+(k&&(n===1||n===4)?5-n:n)+' 号。全通不等于图形完整。'];
    }],
    call:()=>['切换请求来源与指示器布局，比较有请求和知道谁请求所需的信息量。',[C('来源',['甲','乙','丙']),C('指示',['共用灯','独立灯'])],([n,k])=>[
      head('单路请求 · 三个座位')+repeat(3,i=>tap(0,i,tag(71+109*i,142,label(i),81,i===n?gold:ice))+line(71+109*i,125,k?71+109*i:180,74,n===i?teal:fog,3))+
        repeat(k?3:1,i=>dot(k?71+109*i:180,63,17,!k||i===n?gold:slate,ink))+choose(['共用灯','独立灯'],k,1),
      '请求来自'+label(n)+'。仅凭灯态仍有 '+(k?1:3)+' 个可能来源。']],
    code:()=>['设短长表示甲、长短表示乙。改变两个无线电脉冲的顺序，再检查是否能由所给约定解读。',[C('第一段',['短','长'],1),C('第二段',['短','长'])],([a,b])=>[
      head('模拟接收 · 电磁波')+repeat(2,i=>rect(48+i*151,73,(1+(i?b:a))*56,55,i?teal:orange,3))+words(180,155,'短 1 格 · 长 2 格'),
      '总长 '+(a+b+2)+' 格。'+(a===b?'未给这个组合的含义。':a?'长短，表示乙。':'短长，表示甲。')+'电磁波可穿过真空。']]
  });
  const origin=q=>['沿发电设备回溯输入。调整十个单位电能的来源比例，观察交付量相同的记录是否足以说明可再生性。',[C('主来源',['煤','光伏','水能','风能'],q),R('主来源供电',0,10,8,'份'),C('其余来源',['煤','光伏'],q?0:1)],([k,n,j])=>{
    const r=(k?n:0)+(j?10-n:0);
    return [head(['煤 → 热机 → 发电机','太阳辐射 → 光伏板','降水汇流 → 水轮发电','风 → 叶轮 → 发电机'][k])+repeat(10,i=>{
      const y=90+45*Math.floor(i/5),x=44+67*(i%5);
      return rect(x-29,y-21,58,36,(i<n?k:j)?mint:peach,7)+words(x,y,['煤','光伏','水能','风能'][i<n?k:j],50);
    })+track(1,n,10),'总供电 10 份，可再生来源 '+r+' 份。'+['煤形成周期很长。','太阳辐射为光伏板直接输入。','海水蒸发所需能量主要来自太阳。','大气运动能带动叶轮。'][k]];
  }];
  const fairPrice=(name,unit,service,a,b,x,y)=>['对照'+name+'。调整乙的总量和服务量，观察换算到同一单位后比较结果怎样改变。',[R('乙总量',b/2,b*2,b,unit,b/10),R('乙服务量',y/2,y*2,y,service,y/10),C('口径',['总量','每'+service],1)],([m,n,k])=>{
    const A=k?a/x:a,B=k?m/n:m,H=Math.max(A,B);
    return [head('甲 '+x+' '+service+' · 乙 '+round(n)+' '+service)+repeat(2,i=>{
      const h=i?B:A;return rect(32,53+i*55,292*h/H,20,i?teal:orange,2)+words(180,96+i*55,label(i)+' '+round(h)+' '+unit+(k?'/'+service:''));
    })+track(1,n-y/2,y*1.5),
      '甲每'+service+' '+round(a/x)+' '+unit+'，乙每'+service+' '+round(m/n)+' '+unit+'。当前口径相差 '+round(abs(B-A))+' '+unit+(k?'/'+service:'')+'。'];
  }];
  const timeline=q=>['沿示意时间轴记录两项事件。切换证据层，分开注明原始记录、推测与独立核对。年份仅作相对顺序示例。',[R('间隔',1,10,3,'年'),C('资料',['仅先后','补充记录'])],([n,k])=>{
    const titles=q===1?['蒸汽机应用','电灯普及']:q===2?['日食记述','计算回溯']:['早期热机','后期热机'];
    return [head('相隔 '+n+' 年 · 示例时间轴')+line(42,101,319,101,slate,4)+pin(42,101)+pin(42+26*n,101,blue)+tag(76,64,titles[0],130)+tag(270,135,titles[1],146)+track(0,n-1,9),
      '乙比甲晚 '+n+' 年。'+(k?q===1?'应用时间仍不能说明全国普及程度。':q===2?'计算值可与原记述核对，仍需匹配地点与历法。':'同工况输入各 100 J，轴功 20 与 30 J 时，才可算出效率 20% 与 30%。':'年序本身只说明先后。')];
  }];
  const account=q=>['模型按每设备 20 W 计算。合并编号清单，查看关停重复登记的设备后真实用电量。',[C('清单乙',['B、C','C、D']),C('设备 B',['运行','停用']),R('时长',1,8,q?4:2,'h')],([k,b,t])=>{
    const n=3+k-b;
    return [head('甲 · A、B ｜ 乙 · '+(k?'C、D':'B、C'))+repeat(3+k,i=>{const x=57+i*82;return rect(x-31,56,62,68,ice,5,slate)+dot(x,81,12,b&&i===1?fog:gold)+words(x,116,'ABCD'[i])})+words(180,151,n+' 台运行')+track(2,t-1,7),
      '共 '+(3+k)+' 台不同设备。运行功率 '+20*n+' W，耗电 '+20*n*t+' Wh。'+(b?'停用的 B 不计工作能耗。':'')];
  }];
  const infrared=q=>['比较光谱红端外探头和遮挡对照。起温相同，示意按五分钟读数线性插值，观察有无可见光带和温升。',[R('经过',0,5,q?3:5,'min'),C('探头',['无遮挡','也遮挡'])],([t,k])=>[
    head('可见色带 · 红端外')+repeat(6,j=>rect(24+j*31,60,31,48,[violet,blue,teal,leaf,gold,rose][j],0))+repeat(2,j=>{
      const h=j||k?0:t*11;
      return rect(231+60*j,48,14,75,snow,6,ink)+dot(238+60*j,127,11,clay)+rect(235+60*j,119-h,6,h+10,clay,2)+words(238+60*j,158,j?'对照':'探头',50);
    })+track(0,t,5),
    '探头温升约 '+round(k?0:t*.6)+' ℃，对照 0 ℃。'+(k?'双方均遮挡。':'不见色带并不排除热辐射。')]];
  const unitsTotal=q=>['改变记录，先统一'+(q?'长度':'质量')+'单位，再核算合计。颜色按记录顺序区分各段。',[R('第一项',q?1:.1,q?4:1,q?2:.32,q?'m':'kg',q?1:.01),R('第二项',0,q?99:500,q?8:75,q?'cm':'g'),...(q?[]:[R('第三项',0,1000,400,'mg',10)])],([a,b,c=0])=>{
    const v=q?a*100:a*1000,d=c/1000,y=v+b+d;
    return [head('合计 '+round(y)+' '+(q?'cm':'g'))+bar(28,77,304,v,y,teal,sand,26)+rect(28+304*(v+b)/y,77,304*d/y,26,rose,1)+words(180,136,v+' + '+b+(q?'':' + '+d),275)+track(1,b,q?99:500),
      '统一后 '+round(y)+(q?' cm，即 '+round(y/100)+' m。':' g，即 '+round(y/1000,6)+' kg。')];
  }];
  register([
    ["classify-primary-energy-and-carriers-by-origin-and-replenishment","从来源与补给时间区分一次能源、载体和可再生性","一次能源直接来自自然界的资源或过程；电能和人为制得的氢通常承担输送、储存能量的作用。可再生性看资源在相关时尺度是否能补给，不取决于输送介质的名字。",'origin',0],
    ["suke9-lower-source","辨别多种发电方式的原始能源","练习追问电能的自然来源，需要沿能量转化方向反向查找。",'origin',1],
    ["suke9-lower-engines","分清能源更迭中的设备与能源","章首从动力机械的变化引出能源利用和社会发展之间的联系。",'origin',2],
    ["suke9-lower-resupply","用补给所需时间判断能源能否再生","分类段落把能源形成和补给的时间与人类利用的时间作比较。",'origin',0],
    ["suke9-lower-watercycle","沿水循环图寻找水能与太阳的联系","能源来源图把日照、水分蒸发、降水和河流的流动联系起来。",'origin',2],
    ["compare-emissions-after-normalizing-energy-service","用单位服务的排放量复核交通方案","本页讨论能源使用带来的环境影响。比较运输方案时应先统一运送人数、行程和统计阶段，再读排放记录。",'fairPrice','同程交通排放','kg','人',6,8,10,20],
    ["suke9-upper-fuel-comparison","比较汽车能源时先统一用量口径","本页从汽车采用不同能源的提问引出等质量条件下的放热差异。",'fairPrice','完全燃烧放热','MJ','kg',50,120,2,4],
    ["suke9-lower-criteria","把理想能源的要求拆成可比较的指标","关于理想能源的讨论涉及补给、成本以及应用过程的环境影响。",'fairPrice','供电成本','元','kWh',32,50,80,100],
    ["suke9-lower-debate","辨认发电方案辩论中证据的适用范围","课堂辩论需要区分支持某个指标的资料和对方案的综合判断。",'fairPrice','月均供电','MWh','月',30,300,1,12],
    ["separate-converter-history-from-efficiency-evidence","给热机发展史中的效率比较补齐计量依据","科技史材料展示不同时期动力设备的变化。要判断效率是否提高，需要比较同口径的有用功与输入能量。",'timeline',0],
    ["suke9-lower-age","把用能史上的事件和动力变化对应起来","早期用火、蒸汽动力和城市用电图展示了不同阶段的用能方式。",'timeline',1],
    ["sk8u-astronomy-dates","把史书天象记录与计算日期配对","断代研究小资料说明古代天象记录可与天文学推算结果互相参照。",'timeline',2],
    ["audit-a-room-inventory-for-duplicate-appliance-counts","合并房间清单时用设备编号排除重复计数","实践表把设备按房间和用途分类。合并清单前应核对设备编号，特别留意同一台移动设备是否被不同小组同时计入。",'account',0],
    ["suke9-upper-chapter-electricity","从生活中的用电提出电路问题","第十三章开篇联系生活中的多种用电器，提出连接方式的问题。",'account',1],
    ["distinguish-invisible-radiation-evidence-from-an-untested-dark-spot","用红端外的对照读数辨认不可见辐射的证据","原页说明可见光谱红端之外虽没有可见色带，温度计仍可出现温升，支持那里有不可见的红外辐射。所有读数均由题面另给，练习读取纸面记录。",'infrared',0],
    ["sk8u-infrared-trend","用温度曲线辨认红光外的热效应","红光外侧的温度记录随时间总体上升，需区分最高温度与升温较快的时段。",'infrared',1],
    ["normalize-mixed-mass-units-before-checking-an-estimate","先统一质量单位，再核对纸面估计值","本节以物质的多少引入质量，页末列出千克、吨、克和毫克等单位及其关系。",'unitsTotal',0],
    ["jiaoke8-upper-metre","把长度单位的进率用于实物估计","国际单位制的介绍明确了长度的基本单位及符号。",'unitsTotal',1],
    ["check-mass-volume-scatter-against-a-ratio-and-flag-one-inconsistent-row","用给定误差范围判断质量体积表中的不一致记录","第1题给出多组质量与体积记录，要求描点并判断总体关系。各行数据比值存在很小的量读差异。",'deviation'],
    ["compare-current-magnitude-ranges-after-aligning-unit-prefixes","统一安、毫安和微安后再比较电流区间","第55页电流单位栏给出毫安与微安的十进换算，表15.4-1用区间列出若干设备的常见电流。",'currentSpan'],
    ["compare-reported-rates-only-after-matching-the-counting-unit-and-time-unit","对照两份速率标签时统一每次所数的量与时间单位","拓展阅读后半将距离、转动次数和数据量作为不同计数量，并明确数据速率中的位每秒与字节每秒。只使用虚构静态数据卡。",'pace'],
    ["jiaoke8-upper-unit-table","在单位表中分清面积和体积的进率","附录分别列出长度、面积和体积等物理量的单位关系。",'solidCube'],
    ["suke9-lower-curve","用等长时段比较可再生能源发电增量","发电发展趋势图以年份为横坐标，可分段比较纵坐标的变化。",'change'],
    ["suke9-lower-interval","用热机效率区间判断能否直接排序","热机效率表给出的是一定范围，比较两类设备要留意区间是否交叠。",'rangeEff'],
    ["distinguish-the-purposes-of-neutral-earth-and-metering-in-home-circuit-schematics","读家庭电路示意图中的供电、保护和计量路径","家庭电路图中，相线和中性线通常形成用电供电回路。保护接地用于安全保护，正常工作不承担负载回流。电能表累计用电量，保护装置负责在异常情况下隔断相应回路。课堂只分析图或低压模型。",'meter'],
    ["suke9-upper-integrated-circuit","从元件集成解释电子设备的小型化","印刷电路和集成电路的介绍说明大量元件能集中在小面积上。",'chipArea'],
    ["suke9-upper-conductivity-materials","按导电能力区别半导体和绝缘体","材料阅读介绍半导体的导电性及超导状态出现的条件。",'conduct']
  ],{origin,fairPrice,timeline,account,infrared,unitsTotal,
    deviation:()=>['参考每立方厘米 2 g。改变实测偏差，比较允许范围的上下边界。',[R('样品体积',1,10,5,'cm³'),R('读数偏差',-1,1,.5,'g',.1)],([n,v])=>[
      head('参考质量 '+2*n+' g')+line(30,99,330,99,slate,3)+rect(105,85,150,28,mint,3)+pin(180+150*v,99)+repeat(3,i=>words(105+75*i,139,round(2*n+.5*i-.5),68))+track(1,v+1,2),
      '实测 '+round(2*n+v)+' g。'+(abs(v)<=.500001?'包含边界，符合要求。':'偏差超过 0.5 g，应复核。')]],
    currentSpan:()=>['甲在 0.20 至 0.24 A。移动乙的 30 mA 宽记录区间，核对是否有共同值。',[R('乙下限',140,260,180,'mA'),C('单位',['mA','μA'])],([n,k])=>{
      const u=Math.max(200,n),v=Math.min(240,n+30),s=k?1000:1;
      return [head('统一到 '+(k?'μA':'mA'))+rect(143,66,74,26,teal,3)+rect(32+1.85*(n-140),112,55.5,26,sand,3)+fade(.55,rect(32+1.85*(u-140),65,1.85*Math.max(0,v-u),74,rose,0))+track(0,n-140,120),
        '甲 '+200*s+'～'+240*s+'，乙 '+n*s+'～'+(n+30)*s+'。'+(u<=v?'交集 '+u*s+'～'+v*s+'。':'区间分离。')];
    }],
    pace:()=>['一条记录为每秒距离，另一条记录为每分钟距离。推移同一时间窗，比较两车路程。',[R('乙速度',120,360,180,'m/min',10),R('时长',0,60,30,'s')],([v,t])=>[
      head('甲 4 m/s · 乙 '+v+' m/min')+car(31+3.2*t,86,.8)+car(31+.8*t*v/60,147,.8,orange)+track(1,t,60),
      '乙约 '+round(v/60)+' m/s。同一时段甲走 '+4*t+' m，乙走 '+round(v*t/60)+' m。']],
    solidCube:()=>['立方体模型。质量 2 kg 固定，改变棱长，切换面积和体积，比较单位倍率。',[R('棱长',5,18,10,'cm'),C('维度',['面积','体积'],1)],([n,k])=>[
      head('1 m'+(k?'³ = 1000000 cm³':'² = 10000 cm²'))+place(113,149,(k?path('M0 -80L33 -106H113V-26L80 0Z',sea,blue):'')+rect(0,-80,80,80,ice,1,slate)+frame(0,-80,80,80,n,n),n/18)+track(0,n-5,13),
      k?'体积 '+round((n/100)**3,6)+' m³，密度约 '+round(2/(n/100)**3)+' kg/m³。':'一个面 '+n*n+' cm²，即 '+round(n*n/1e4,4)+' m²。']],
    change:()=>['两年均取全年累计。改变两年记录，区分末值、增量和相对增长率。',[R('上年',1,20,12,'亿度'),R('本年',1,20,17,'亿度')],([a,b])=>[
      head('全年风电量 · 亿千瓦时')+repeat(2,i=>rect(29,61+53*i,15*(i?b:a),22,i?teal:slate,2))+track(1,b-1,19),
      '增量 '+(b-a)+' 亿千瓦时，相对上年 '+round(100*(b-a)/a,1)+'%。']],
    rangeEff:()=>['甲的热机效率范围 30%～42%。平移乙的范围，检验上限较高是否足以判定任一台都更高。',[R('乙下限',20,50,35,'%'),R('乙跨度',1,12,10,'百分点')],([n,w])=>[
      head('甲跨度 12 个百分点')+frame(29,45,300,105,15,3)+rect(95,61,80,23,orange,1)+rect(29+(n-20)*20/3,110,w*20/3,23,teal,1)+track(0,n-20,30),
      '乙 '+n+'%～'+(n+w)+'%。'+(n>42?'乙下限高于甲上限。':n+w<30?'乙上限低于甲下限。':'区间有重合，不能一概排序。')]],
    meter:()=>['只读供电示意图。给定模拟总功率和保护阈值，核对电能累计和保护状态。',[R('记录功率',0,10,6,'格'),R('时段',1,8,3,'h')],([a,b])=>[
      head('每格代表 100 W · 保护阈值 8 格')+repeat(3,i=>tag(66+114*i,98,['供电','计量','保护'][i],96,i===2&&a>8?peach:ice))+
      vector(114,98,17,0)+vector(228,98,17,0)+track(0,a,10),
      a>8?'需求超过示意阈值，保护中断，未按持续工作计量。':'计量 '+round(a*b/10)+' kWh，保护未触发。']],
    chipArea:()=>['正方形芯片排布模型。调整单行单元数和边长，比较总数量与面密度，忽略布线占用。',[R('每行',2,14,8,'个'),R('边长',4,10,8,'mm')],([n,d])=>[
      board()+rect(109,22,142,142,navy,6)+repeat(n*n,j=>dot(117+126*(j%n)/(n-1),30+126*Math.floor(j/n)/(n-1),3,sea))+track(0,n-2,12,30,184,300),
      n*n+' 个单元，面积 '+d*d+' mm²，密度 '+round(n*n/(d*d))+' 个/mm²。']],
    conduct:()=>['同温、同尺寸、相同非零电压。切换导电水平不同的示例材料，比较电流。',[C('材料',['导体','半导体','绝缘体'],1),R('电压',1,3,2,'V')],([k,v])=>[
      head('示意电流 · 对数刻度')+frame(33,49,294,89,8,3)+pin(33+(7-3*k+Math.log10(v))*36,93)+choose(['导体','半导体','绝缘体'],k,0),
      '本例电流 '+round(v*[1e6,1e3,1][k])+' nA。半导体导电性能可介于两者之间，数值取决于条件。']]
  });
  const orbit=q=>['理想圆轨道俯视图。拖动轨道角，分别看地心引力、切线速度和地面视线。示意尺寸不按比例。',[R('转角',0,360,45,'°',15),C('模式',['运动方向','同步覆盖'],q),R('地面点夹角',0,180,90,'°',5)],([a,k,b])=>{
    const x=180+76*cos(a),y=91-76*sin(a),u=180+37*cos(a+b),v=91-37*sin(a+b),visible=76*cos(b)>37;
    return [stars()+dot(180,91,76,'none',slate,1)+dot(180,91,37,blue,sea,1)+pin(x,y,orange)+
      (k?line(x,y,u,v,visible?lime:rose,2,'4 2')+pin(u,v):vector(x,y,-31*cos(a),31*sin(a),orange)+vector(x,y,-36*sin(a),-36*cos(a),lime))+
      tag(54,61,k?'视线':'引力',81)+track(0,a,360,30,184,300),
      k?'地面与卫星同角速率，夹角保持 '+b+'°。该点'+(visible?'在示意可视区域内。':'处在地平线或以下，不能保证接收。'):
        '地面点标记预设为 '+b+'°，切换覆盖模式可见。转角 '+a+'°。橙色引力指向地心，绿色速度沿切线；速度方向不断变化。'];
  }];
  const skyImage=q=>['模拟固定视场中的星点。切换光学结构与观测场地，辨认色散和空气扰动带来的两种差异。',[C('结构',['单透镜','理想反射镜'],q),C('位置',['地面','空间']),R('帧号',1,9,3,'帧')],([k,h,n])=>{
    const j=h?0:9*sin(71*n);
    return [stars()+frame(88,22,184,128,6,4,slate)+repeat(3,i=>fade(.8,dot(180+j+(k?0:i-1)*12,86+j/2,10,k?paper:[rose,leaf,sea][i])))+track(2,n-1,8),
      '画面 '+n+'，大气示意偏移 '+round(j,1)+' 格。'+(k?'理想反射镜不靠折射会聚。':'本例保留色差。')+(h?'位于大气层外。':'地面空气造成抖动。')];
  }];
  const nightWatch=q=>['拖动候选观测开始时刻，核对连续暗夜与任务窗口。时间按同一参考起点累计，数据为模拟时段。',[R('开始',0,18,q?12:6,'h'),R('持续',1,6,5,'h'),R('暗夜可用',6,24,q?16:10,'h')],([t,n,w])=>{
    const overlap=Math.max(0,Math.min(t+n,w)-t);
    return [head('从入夜起累计 · 小时')+rect(24,58,312,37,sky,3)+rect(24,58,w*13,37,navy,3)+rect(24+13*t,99,n*13,24,orange,3)+ruler(24,129,312,8,3)+track(0,t,18),
      '第 '+t+' 到 '+(t+n)+' 小时，覆盖暗夜 '+overlap+' h。'+(overlap===n?'时段够长，还需核对天气等条件。':'不能覆盖完整窗口。')];
  }];
  const spaceZoom=q=>['在层次图中切换范围，点按目标确定它属于哪一层。图中大小和距离不按实际比例。',[C('层次',['地球','太阳系','银河系','可观测宇宙'],q),C('显示',['当前范围','包含关系'])],([i,z])=>{
    const names=['地球','太阳系','银河系','可观测宇宙'];
    return [stars()+repeat(4,j=>{const n=3-j;return tap(0,n,dot(100,85,78-19*j,n===i?ocean:'none',n===i?gold:z?sea:slate,1.5)+tag(264,27+n*37,names[n],139,i===n?gold:ice))})+
      choose(names,i,0),'当前为第 '+(i+1)+' 层，'+names[i]+'。'+(z?i===3?'图中其余三项都在此范围内。':'可在更大一级的'+names[i+1]+'中找到。':'由小到大逐层观察。')];
  }];
  const bodies=q=>['按轨道半径先后观察行星。位置角度仅为排版示意。切换目标后核对探测任务记录。',[C('标记',['地球','月球','火星'],q),R('行星序号',1,8,3,'号')],([k,n])=>{
    const names=['水星','金星','地球','火星','木星','土星','天王星','海王星'];
    return [stars()+sun(30,111,.62)+repeat(8,j=>dot(65+j*38,111,j===n-1?10:6,j===n-1?gold:j===2?blue:j===3?orange:sea))+
      dot(145,94,3,paper)+pin(k===2?179:k===1?145:141, k===1?94:111,rose)+tag(172,41,'第 '+n+' · '+names[n-1],166)+track(1,n-1,7,65,178,266),
      '第 '+n+' 颗行星是'+names[n-1]+'。'+['地球在金星与火星之间。','月球是地球的卫星，嫦娥一号探月。','天问一号探测火星。'][k]];
  }];
  const analog=q=>['切换微观与天体结构模型。计数与中心对象分开记录，模型中的点仅表示组成或位置。',[C('尺度',['原子结构','太阳系'],q),C('观察',['中心','外围'])],([k,b])=>[
    (k?stars():board())+(k?sun(180,86,1.15):dot(180,86,22,clay))+repeat(k?8:6,j=>{
      const x=180+121*cos(j*360/(k?8:6)),y=86+60*sin(j*360/(k?8:6));return dot(x,y,b?9:5,k?sea:blue);
    })+choose(['中心','外围'],b,1),
    '图中中心 1 处，外围 '+(k?8:6)+' 个标记。'+(k?b?'八颗行星。':'中心为太阳。':b?'六个电子位置符号，不代表真实轨道。':'中心为原子核。')+'结构类比不能推出相同运动规律。']];
  const telescope=q=>['叠加同一方向的两张记录。用平移和角度标记检查图幅是否已对齐。示例不代表真实天区。',[R('平移',-3,3,q,'格'),R('转角',-30,30,0,'°',10),C('图层',['叠加','只看观测'])],([n,a,k])=>{
    const points=[[0,0],[51,19],[75,0],[-61,-29],[-20,31],[22,-32]],draw=c=>points.map(([x,y])=>dot(x,y,5,c)).join('');
    return [stars()+frame(72,14,216,144,12,8,slate)+(k?'':place(180,86,draw(gold)))+place(180+n*18,86,draw(sea),1,a)+track(0,n+3,6),
      '观测图平移 '+n+' 格，转角 '+a+'°。'+(k?'没有叠加对照，不能判断两图偏移。':n||a?'先核准位置、朝向与比例。':'六个点与标准网格记录一致，还需后续跟踪。')];
  }];
  register([
    ["interpret-a-geostationary-satellite-coverage-footprint","分别解释同步转发装置的相对位置和覆盖范围","相对地面的位置近似固定可以帮助说明某接收装置的方向保持。具体地点是否可收到信号还要读图上的覆盖及遮挡条件。",'orbit',1],
    ["distinguish-orbit-and-no-attraction","从近地航天器的轨迹判断地球引力仍在作用","万有引力的介绍与空间站图放在一起。航天器沿弯曲轨道绕地球飞行，速度方向持续改变，地球对它的吸引仍在起作用。",'orbit',0],
    ["separate-lens-colour-fringing-and-atmospheric-blur-in-telescope-comparisons","比较望远镜材料时分别注明色差来源和大气干扰","第79页并列反射式望远镜改善色差的说明，以及哈勃空间望远镜避开大气干扰的案例。",'skyImage',0],
    ["compare-observation-site-records-by-air-disturbance-and-length-of-darkness","按空气扰动和连续黑夜分别比较观测场地","第80页南极巡天例说明大气透过、湍流与连续黑夜是不同场地条件；另一例讨论月面没有大气的不同观测背景。",'nightWatch',0],
    ["sk8u-telescope-comparison","为望远镜观察记录标明目标与时段","跨学科实践把远处目标的观察与不同时间的月球记录联系起来。",'nightWatch',1],
    ["cosmic-scale-order","按包含关系排列天文观测对象的层次","从地月系统到太阳系和银河系，图中的对象所代表的空间尺度不同。先弄清谁包含谁，再解释同样大小的插图代表什么。",'spaceZoom',1],
    ["suke8-lower-hierarchy","沿章节结构图区分包含和并列关系","内容梳理图把银河系和其他星系列为宇宙结构的不同分支。",'spaceZoom',2],
    ["suke8-lower-orbit","按距太阳远近辨认地球的邻居","太阳系概貌图和正文给出了八大行星由近到远的顺序。",'bodies',0],
    ["suke8-lower-probe","按天体和任务核对月球与火星探测记录","教材并列我国探月工程和火星探测工程的不同目标和年份。",'bodies',1],
    ["suke8-lower-analogy","说清太阳系和原子结构示意图的类比边界","练习要求比较太阳系模型与原子核式结构模型的共同点和不同点。",'analog',1],
    ["jiaoke8-upper-world","区分对物质组成和宇宙起源的研究","开篇用学生提问引出物质结构和宇宙等研究对象。",'analog',0],
    ["separate-a-predicted-position-from-a-telescope-observation","分清望远镜发现中的预测位置、实际观测及持续跟踪","望远镜能扩大可观察的范围。计算可以告诉人们往哪里寻找，目镜或探测器留下的记录提供观察证据。比较不同日期的记录，可判断一个光点相对背景星的位置是否发生变化。",'telescope',1],
    ["suke8-lower-starchart","用古代星图辨认恒星的相对位置","敦煌星图和银河系插图帮助区分天空中所见和天体系统。",'telescope',-2],
    ["keep-a-lunar-phase-record-separate-from-instrument-revealed-surface-detail","把月相时序与影像中可见的表面细节分别记载","第87页推荐用多时段资料描述月相，也讨论仪器能呈现裸眼难以分辨的月面细节。图3-53把不同天体图像分别列出。",'moon'],
    ["select-indirect-mass-evidence-for-objects-outside-a-balance-range","辨认无法直接称量时可用的间接证据","拓展阅读分别讨论极大和极小物体。整理测量对象、可观察量、换算关系以及待估质量之间的联系。",'weigh'],
    ["suke8-lower-axes","分开读取空间尺度轴与时间尺度轴","两幅尺度图用长度和时间刻画微观粒子到天体的不同记录。",'dimension'],
    ["suke8-lower-jumps","用每次前进距离估算天文行程次数","页内以神话人物的单次行程作为单位估算遥远的星际距离。",'jumps'],
    ["suke8-lower-evolution","把宇宙起源年代读成估计值","本页以约数描述宇宙年龄并介绍宇宙演化的理论图景。",'universe']
  ],{orbit,skyImage,nightWatch,spaceZoom,bodies,analog,telescope,
    moon:()=>['比较同一时刻的两张图。同步改变受照比例，再独立调节右图细节清晰度，避免将细节数当作月相。',[C('受光',['右半','全圆','左半']),R('乙清晰度',1,5,5,'格')],([k,n])=>[
      stars()+repeat(2,i=>{const x=i?264:96,c=i?n:1;return dot(x,85,63,ivory)+repeat(2*c,j=>dot(x+(j%2?1:-1)*(12+j*3),68+7*(j%6),5,fog))+
        (k===1?'':path('M'+x+' 22a63 63 0 0 '+(k===0?0:1)+' 0 126Z',night))+words(x,162,label(i)+' · '+(k===1?2*c:c)+' 处',136,paper);
      })+track(1,n-1,4,31,185,298),
      '受光形状相同。环状特征示意数相差 '+(k===1?2:1)*(n-1)+' 处，差别来自分辨细节。']],
    weigh:()=>['由近圆轨道半径 r 和周期 T 间接比较中心天体质量。忽略环绕体质量，M 与 r³/T² 成正比。',[R('半径比',1,4,2,'倍'),R('周期比',1,8,2,'倍')],([r,t])=>[
      stars()+dot(180,85,15*r,'none',sea,2)+sun(180,85,.5)+pin(180+15*r,85)+tag(71,27,r+' 倍半径',127)+track(1,t-1,7),
      '中心质量比 '+r+'³ / '+t+'² ≈ '+round(r**3/t**2)+'。这是由观测量和关系式推算。']],
    dimension:()=>['将示例数值投到独立的长度轴、时间轴上。每格十倍，零指数对应 1 m 或 1 s。',[R('长度指数',-12,10,-10,''),R('时间指数',-12,10,7,'')],([m,n])=>[
      head('长度与时间 · 分开记录')+repeat(2,i=>line(29,62+66*i,331,62+66*i,slate,3)+pin(29+302*((i?n:m)+12)/22,62+66*i)+words(180,92+66*i,'10^'+(i?n:m)+(i?' s':' m')))+track(1,n+12,22),
      '长度为 10^'+m+' m，周期为 10^'+n+' s，量纲不同，不能在同一米制尺度比较。']],
    jumps:()=>['按科幻情境将全程分成若干次等长移动，末段不足一次也需留一次机会。',[R('全程',100,4000,3000,'万 km',100),R('单次最大',1,40,5,'万 km')],([a,b])=>[
      head('全程 '+a+' 万 km')+frame(33,56,294,57,12,1)+bar(33,74,294,a%b,b,teal,fog)+words(180,145,'整段 '+Math.floor(a/b)+' 次 · 余 '+a%b+' 万 km')+track(1,b-1,39),
      '最少 '+Math.ceil(a/b)+' 次。彩色条表示最后不足一段的比例。']],
    universe:()=>['在示意轴上标出约 138 亿年。调整模型估计值和资料类型，区分可用于研究早期宇宙的观测。',[R('估计年龄',130,146,138,'亿年'),C('资料',['星系光谱','微波背景','本地天气'])],([n,k])=>[
      stars()+frame(30,52,300,65,10,2,slate)+pin(30+300*(n-130)/16,85,orange)+tag(180,25,'估计 '+n+' 亿年',155)+track(0,n-130,16),
      '与 138 亿年相差 '+abs(n-138)+' 亿年。'+['红移与距离的关系支持研究宇宙膨胀。','宇宙微波背景可检验早期热宇宙模型。','一地天气记录不能直接给出宇宙年龄。'][k]]]
  });
  register([
    ["compare-the-same-coloured-spinning-top-when-still-and-when-rotating","对照同一彩色陀螺静止与转动时的外观","图3用多色陀螺对照转动时看起来的颜色变化。题只读两幅观察材料。",'discMix'],
    ["suke8-lower-strip","从纸条偏转辨认两侧气流差异","纸条和气球的观察情境引出气流速度与压强的联系。",'strip'],
    ["compare-fission-and-fusion-as-nuclear-transformations-and-track-civil-power-output","区分裂变与聚变，并追踪民用核电的能量转化","裂变涉及重原子核分裂成较轻的核，聚变涉及较轻原子核结合。在典型商用核电中，裂变释放能量提供热源，蒸汽等驱动轮机和发电机。使用核能需对放射性、运行条件和产物管理负责。",'nuclear'],
    ["suke8-lower-evidence","区分粒子偏转记录与原子结构模型","科学史材料把观察到的粒子运动与后来提出的原子模型联结起来。",'scatter'],
    ["distinguish-which-colours-are-transmitted-by-a-filter-and-reflected-by-a-surface","按滤片透过与不透明物反射分别判读可见颜色","图4.5-5及正文并列彩色滤片透射和不透明物表面反射。题设用理想色卡区分到达屏或眼的光。",'filter'],
    ["suke8-lower-grain","从混合总体积的变化提出微粒间隙假说","本节通过物质混合后总体积的变化引入物质结构模型。",'mixV'],
    ["object-particle-scale","区分实物、材料和构成材料的粒子","物体是看得见或能接触的整体。说明它由什么材料制成和说明材料由哪些微观粒子构成，是两个层次的问题。",'zoom'],
    ["suke8-lower-cohesion","从分开物体所需的力推断分子间引力","本页用紧密接触的固体不易分开说明分子间存在引力。",'surface']
  ],{
    discMix:()=>['模拟陀螺上异色条带快速交替时的视觉平均，仅作外观比较。切换转速与分区数，不生成闪烁。',[C('状态',['静止','快速转动']),R('分区对数',2,10,4,'对')],([k,n])=>[
      split('分区参考',k?'时间平均示意':'当前位置')+repeat(2,i=>{
        const x=i?269:91;
        return (k&&i?dot(x,114,65,'#9a9a98'):repeat(2*n,j=>place(x,114,path('M0 0H65A65 65 0 0 1 '+65*cos(180/n)+' '+65*sin(180/n)+'Z',j%2?blue:gold),1,j*180/n)))+pin(x,114,ink);
      }),'实际色区 '+2*n+' 个。'+(k?'转动足够快时分区可能难以分辨。':'静止时边界清楚。')+'视觉平均不改变表面材料。']],
    strip:()=>['比较同一纸条在不同气流下的记录。红点标示自由端，箭头示意上侧气流。',[R('气流档位',0,5,3,'档'),C('显示',['观察','解释'])],([n,k])=>[
      head(k?'可能解释 · 受力改变':'直接观察 · 端点改变')+line(36,139,316,139,slate,2,'5 4')+path('M36 139Q192 139 316 '+(139-12*n),'none',teal,6)+pin(316,139-12*n)+vector(42,61,n*48,0,blue)+track(0,n,5),
      '自由端相对基线升高 '+12*n+' 图格。'+(k?'可进一步考察表面压力与气流变化；图中没有直接测压力。':'记录可见位置即可。')]],
    nuclear:()=>['核变化概念图，只比较主要核的相对大小和数目，不表示具体核素或完整反应。',[C('模型',['裂变','聚变']),C('阶段',['变化前','变化后'])],([k,j])=>{
      const two=k!==j;
      return [head('主要原子核数量 · '+(two?2:1))+repeat(two?2:1,i=>place(two?111+i*138:180,99,
        dot(0,0,52,lilac,plum)+repeat(12,n=>dot(32*cos(n*30),32*sin(n*30),10,n%2?orange:blue))+dot(0,0,19,teal),two?.69:1))+choose(['变化前','变化后'],j,1),
        (k?'2 个较轻的核合为较重的核。':'较重的核分成 2 个较轻的主要碎片。')+'常见民用核电站把裂变释放的能量转为内能、机械能和电能。'];
    }],
    scatter:()=>['对照一组虚拟偏转记录，区分探测器上的位置与为解释记录提出的原子模型。条数不代表实验比例。',[C('显示',['记录','叠加模型']),R('轨迹编号',1,8,6,'号')],([k,n])=>[
      board()+(k?dot(178,92,65,ice)+dot(178,92,10,orange):'')+repeat(8,i=>{
        const y=31+i*17;
        return path('M23 '+y+'H156L'+(i===4?'46 158':i===3?'316 24':'316 '+y),'none',n===i+1?rose:slate,n===i+1?3:1);
      })+track(1,n-1,7),
      '第 '+n+' 条轨迹'+(n===5?'出现大偏转。':n===4?'偏转。':'近似直行。')+(k?'中心集中的核是据现象提出的解释。':'只从轨迹可记录偏转现象。')]],
    filter:()=>['白光用红、绿、蓝三路表示。切换理想透光片和不透明物体，观察选出的光朝哪边传播。',[C('对象',['滤片','不透明物']),C('颜色',['红','绿','蓝'])],([k,n])=>[
      head('入射 3 路 · 选出 1 路')+repeat(3,i=>vector(28,66+34*i,126,0,[scarlet,teal,blue][i],4))+rect(163,48,20,106,[scarlet,teal,blue][n],4)+
        vector(k?163:183,66+34*n,k?-93:128,k?22:0,[scarlet,teal,blue][n],4)+rect(316,48,10,106,slate,2)+choose(['透过','反射'],k,0),
      '仅有 1 路'+['红','绿','蓝'][n]+'光被'+(k?'反射回入射侧。':'透过并到达白屏。')]],
    mixV:()=>['两份液体混合前共 80 mL。改变混合后的体积读数，比较是否等于原体积之和。',[R('混合后',70,90,77,'mL'),C('尺度',['液面','粒子类比'])],([n,k])=>[
      split('混合前 80 mL','混合后 '+n+' mL')+repeat(2,i=>{const x=i?269:91,h=i?n:80;
        return rect(x-49,158-h,98,h,sea,1)+(k?repeat(24,j=>dot(x-37+j%6*15,153-Math.floor(j/6)*(h-12)/3,j>=12?6:4,j>=12?paper:teal)): '')+line(x-62,78,x+62,78,rose,2,'3 3')})+track(0,n-70,20),
      '体积变化 '+(n-80)+' mL。'+(n<80?'可提出微粒间隔改变的假说。':'应按实际读数记录。')+(k?'粒子图是解释示意，不能当作直接观测。':'')]],
    zoom:()=>['同一根铜丝，切换观察尺度。微观示意只画规则排列的铜原子位置，不代表真实尺寸与表面照片。',[C('观察',['实物','材料截面','微粒位置']),R('观察格数',2,8,5,'格')],([k,n])=>[
      head(['铜丝','金属铜','原子位置示意'][k])+(k===0?line(40,98,317,98,clay,16):k===1?dot(180,100,54,clay,earth):repeat(n*n,i=>dot(133+94*(i%n)/(n-1),54+94*Math.floor(i/n)/(n-1),38/n,clay)))+track(1,n-2,6),
      '拟观察 '+n+' × '+n+' 格。'+(k===2?'显示 '+n*n+' 个原子位置。':'不能直接从宏观切面数出原子。')]],
    surface:()=>['读纸面试验的两种表面贴合状态。对照分开所需拉力，区分测量值和微观解释。',[C('表面',['紧密贴合','接触不充分']),R('拉力',0,10,3,'N')],([k,F])=>{
      const n=k?2:7,g=F>=n?16:0;
      return [head('分离阈值示例 '+n+' N')+repeat(2,i=>{const d=i?1:-1;return rect(180+d*(31+g)-30,67,60,68,ice,3,slate)+vector(180+d*(65+g),101,d*F*8,0)})+track(1,F,10),
        '当前 '+F+' N，样品'+(g?'已分离。':'仍贴合。')+'紧密贴合时需要拉力与微粒间存在引力相符。'];
    }]
  });
  return labs;
})();
