// Corrected instruments and worked comparisons for lessons with existing questions.
const focus892Labs=(()=>{
  const {labs,lab,range:R,choose:C,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,ivory,paper,
    rect:b,dot:d,line:l,path:p,txt:t,place:at,repeat:r,pill,tap,drag,grip,chip,tree}=projectLabKit('focus892');
  const night='#123549',plum='#7c4484',fog='#eff7f7',cloud='#c6dedd',sand='#ffedc1';
  const board=()=>b(4,4,352,192,fog,12,cloud);
  const rail=(i,x,y,w,min,max,q)=>l(x,y,x+w,y,cloud,5)+l(x,y,x+w*(q-min)/(max-min),y,jade,5)+grip(x+w*(q-min)/(max-min),y,i,w/(max-min));
  const lensLessons=[
    ['microscope-field','field','改变倍率，追踪红框目标',0,'拖动下方滑柄，让红框靠近边缘，再点物镜提高倍率。红框中心还在视野内吗？'],
    ['compound-microscope-total-magnification','power','两种镜头如何共同放大',1,'把目镜从 10× 改成 5×。把物镜换成哪一档，视野直径可以恢复原值？'],
    ['increased-detail-scope','resolution','放大与看清是两件事',1,'固定好位置，点视野切换细节。再换镜头，区分改变显示和改变物体。'],
    ['north-r358-screen-versus-object','projection-size','屏幕上的大小与实际大小',0,'移动红框，再点物镜放大。比较方格在屏幕上的宽度和右侧标明的实际边长。'],
    ['pep7u-microscopy-era-detail','visible-detail','新增的细节来自哪里',2,'先隐藏内部细节，改变倍率后点视野恢复显示，比较同一对象的两种记录。'],
    ['north-r358-frame-limit','field-boundary','给计数加上取景范围',1,'左右移动红框，只数中心在圆内的格子。换一个倍率，记录计数的范围有何不同。']
  ];
  for(const [j,[id,key,title,start,question]] of lensLessons.entries()){
    lab('biology.'+id,title,'cellplus-'+key,question,
      [C('目镜示意',['5×','10×'],1),C('物镜示意',['5×','10×','20×'],start),R('目标横移',-5,5,2,'档'),C('细节',['基础轮廓','显示可辨细节'],1)],'核对视野与实物',([e,o,h,k])=>{
        const eye=e?10:5,obj=[5,10,20][o],total=eye*obj,z=total/50,unit=75*z/112,space=32*unit;
        const x0=95+h*.6*space,y0=85,inside=Math.abs(x0-95)<=75;
        let count=0,grid='';
        for(let i=-12;i<=12;i++)for(let y=-9;y<=9;y++){
          const dx=(i+h*.6)*space,dy=y*space,rho=Math.hypot(dx,dy);
          if(rho<=75)count++;
          if(rho>75+space*.72)continue;
          const nucleus=k&&total>=50?d(-5,3,4.8,plum):'';
          const detail=k&&total>=100?b(2,-9,9,12,'#91d4e0',4,teal,.7)+r(4,q=>d(-9+6*q,10,1.3,jade)):'';
          grid+=at(dx+95,y0+dy,b(-14,-14,28,28,j===3?sand:mint,4,teal,1)+nucleus+detail+
            (j===5?d(0,0,2/unit,blue):'')+(i===0&&y===0?b(-14,-14,28,28,'none',3,coral,2.7/unit):''),unit);
        }
        const size=224/z;
        const readout=j===3?'边长 28 μm':j===2?(k?'显示细节':'仅看轮廓'):j===1?eye+' × '+obj:
          j===4?(total>=100&&k?'分辨内部小点':'小点尚不可辨'):j===5?'样本局部':inside?'目标中心在内':'目标中心在外';
        const art=b(0,0,360,200,night,0)+grid+
          '<path fill-rule="evenodd" fill="'+night+'" d="M-250 -250H610V450H-250Z M20 85a75 75 0 1 0 150 0a75 75 0 1 0-150 0"/>'+
          d(95,85,76,'none',cloud,2)+tap(3,1-k,d(95,85,74,'transparent'))+
          tap(0,1-e,chip(218,25,69,'目 '+eye+'×',j===1))+
          tap(1,(o+1)%3,chip(303,25,84,'物 '+obj+'×',j===0||j===3))+
          t(264,67,total+' 倍',paper,22)+t(264,92,'直径 '+size+' μm',sky)+
          t(264,116,'圆内中心 '+count+' 个',paper)+pill(264,143,151,readout,k?mint:sand,ink)+
          rail(2,31,180,129,-5,5,h)+tap(3,1-k,chip(264,177,151,k?'隐藏细节':'显示可辨细节',j===2||j===4));
        return [art,'示意组织 · '+eye+' × '+obj+' ＝ '+total+' 倍。直径 '+size+' μm。中心在视野内 '+count+' 个，红框中心'+(inside?'在内':'已出界')+'。'+(k?'已按示意分辨率显示。':'只显示轮廓。'),
          '同一网格、同一视场条件下，倍率加倍，视野直径减半。每个方格的实际边长始终是 28 μm。图中分级显示细节，实际还受分辨率限制。圆内计数不能直接当作整个样本的数量。'];
      });
  }
  lab('math.optimize-a-three-sided-enclosure-with-an-additional-width-limit','沿墙围三边，哪种尺寸最合算？','geometry-enclosure',
    '围栏共 28 米。拖动围栏下边的圆点，或点左下角切换场地限制。开启限制后，还能围出原来的最大面积吗？',
    [R('离墙距离 x',1,13,7,' m'),C('场地',['不限宽','限定 x ≤ 6'])],'比较两种上限',([x,k],show)=>{
      const z=28-2*x,a=180-5*z,h=27+x*10,v=k?6:7,c=k&&x>6?coral:jade;
      const wire=(n,col,w,dash='')=>p('M'+(40+10*n)+' 27v'+10*n+'h'+(280-20*n)+'v-'+10*n,'none',col,w,dash);
      return [board()+b(20,13,320,14,ink,3)+r(14,i=>l(31+23*i,14,31+23*i,26,teal,1))+
        b(a,27,10*z,h-27,c===coral?'#ffd9cf':mint,0)+wire(x,c,4)+
        (k?l(22,87,338,87,ochre,2,'6 4'):'')+(show?wire(v,blue,2,'5 3'):'')+
        b(146,8,68,18,ink,3)+t(180,22,z+' m',paper,13)+b(9,57,38,24,ivory,6,cloud)+t(28,74,x+' m',ink,13)+grip(180,h,0,10,true)+
        tap(1,1-k,chip(78,178,127,k?'限定 6 m':'不限宽',k))+pill(248,178,179,'面积 '+x*z+' m²',c),
        (c===coral?'超出场地。':'尺寸可行。')+'两条侧边共占 '+2*x+' m，第三边 '+z+' m，面积 '+x*z+' m²。',
        '面积 x(28−2x)＝98−2(x−7)²。'+(k?'限定 x≤6 时，6 最靠近 7。':'x＝7 时最大。')+'蓝色虚线围出最大面积 '+v*(28-2*v)+' m²。'];
    });
  lab('math.use-the-difference-of-two-rectangle-areas-to-explain-the-midpoint-maximum','剪下多出的长条，能填满吗？','geometry-rope',
    '用一根绳子围成长方形。拖右边改变长边，展开核验，把伸出的蓝条转到上方，和虚线正方形比较。',
    [R('长边增加量',0,9,2),C('周长',['40 米','60 厘米'])],'移动蓝条',([v,k],show)=>{
      const n=k?15:10,u=122/n,z=v*u,unit=k?'厘米':'米';
      return [board()+b(52,27+z,122,122-z,mint,0)+
        (show?b(52,27,122-z,z,sky,0)+b(174-z,27,z,z,gold,0):b(174,27+z,z,122-z,sky,0))+
        p('M52 149V27H174V149Z','none',blue,2,'5 3')+
        b(52,27+z,122+z,122-z,'none',0,jade,2)+grip(174+z,88+z/2,0,u)+
        tap(1,1-k,chip(273,27,121,'周长 '+(4*n)+unit,k))+t(180,182,'长 '+(n+v)+'　宽 '+(n-v)+'　面积 '+(n*n-v*v),ink,16),
        '正方形边长 '+n+unit+'，面积比长方形多 '+v*v+' 平方'+unit+'。',
        '蓝条转移后，面积差为 '+n+'²−('+n+'＋'+v+')('+n+'−'+v+')＝'+v*v+' 平方'+unit+'。'+(v?'黄色缺口是边长为 '+v+unit+' 的正方形。':'两种围法重合。')];
    });
  lab('math.r885.040','里程仪与分时路程','m885-odometer',
    '点公路上的路段改变路程，拖下方滑柄换用时。虚线把相同路程按小时均分，蓝条表示平均每小时行驶的距离。',
    [R('出发读数',23,83,48,'千米',5),R('用时',1,4,3,'小时'),R('路程',1,4,3,'段')],'核对平均速度',([n,k,u])=>{
      const distance=24*u,width=80*u,hourly=distance/k;
      const dashboard=(x,j)=>at(x,12,b(0,0,129,42,night,6)+r(3,i=>b(9+38*i,5,35,32,'#355061',4)+
        t(26+38*i,28,String(n+distance*j).padStart(3,'0')[i],paper,20))+t(65,59,j?'到达':'出发',ink,13));
      const road=b(20,85,320,22,cloud,3)+r(4,i=>tap(2,i+1,b(20+80*i,85,78,22,i<u?ink:cloud,2)+
        l(24+80*i,96,92+80*i,96,paper,2,'8 5')+b(20+80*i,76,78,38,'transparent',0)));
      return [board()+dashboard(18,0)+dashboard(213,1)+p('M158 32h43l-8-6m8 6l-8 6','none',jade,2)+
        road+b(20,122,width,15,mint,2)+b(20,122,width/k,15,blue,2)+
        r(k+1,i=>l(20+i*width/k,110,20+i*width/k,143,ochre,1.6,'3 3'))+
        rail(1,33,170,147,1,4,k)+pill(272,170,138,k+' 小时 · '+distance+' km'),
        '从 '+n+' 到 '+(n+distance)+' 千米。'+u+' 段各 24 千米，用时 '+k+' 小时。',
        '路程 '+(n+distance)+' − '+n+' ＝ '+distance+' 千米。平均速度 '+distance+' ÷ '+k+' ＝ '+hourly+' 千米每时，各小时实际行驶距离可以不同。'];
    });
  lab('it.r861b.003','翻转阶梯拼长方形','studio884-6',
    '点阶梯复制一份并倒转，检查每行是否正好补齐。改变层数，核对原来的一份有多少格。',
    [R('阶梯层数',2,9,6),C('过程',['原图','复制后拼合'])],'验算每行',([n,k])=>{
      const u=Math.min(37,144/n),one=n*(n+1)/2;
      return [board()+tap(1,1-k,b(14,10,219,148,paper,8)+r(n,j=>t(38,14+(j+.5)*u+4,k?n+1:j+1,ink,12)+
        r(n+1,i=>b(55+i*u,14+j*u,u-2,u-2,i<=j?jade:k?orange:fog,2))))+
        tap(1,1-k,chip(287,42,106,k?'拆回原图':'倒转拼合',k))+
        t(287,84,k?'两份':'一份')+t(287,120,(k+1)*one+' 格',blue,22)+rail(0,40,178,280,2,9,n),
        n+' 行，'+(k?'拼合后每行 '+(n+1)+' 格':'每行从 1 格增加到 '+n+' 格')+'，共 '+one*(k+1)+' 格。',
        '两份拼成 '+n+' × '+(n+1)+' 的长方形。原来一份有 '+n+' × '+(n+1)+' ÷ 2 ＝ '+one+' 格。'];
    });
  const name='civics.';
  const daylight=(x,y)=>at(x,y,d(0,0,12,gold)+r(8,i=>at(0,0,l(0,16,0,20,ochre,2),1,i*45)));
  const record=(i,n,s)=>tap(0,i+1,chip(60+i*120,175,108,s,n===i+1));
  const mark=(s,k)=>tap(1,(k+1)%3,pill(267,114,150,s,[sky,sand,mint][k],ink));
  lab(name+'childhood-curiosity','窗边的水珠','focus892-window',
    '点三个时刻看同一块玻璃，再点右下角换纸条。找出从看见的变化出发、还想追问的一句话。',
    [R('观察点',1,3,1),C('纸条',['观察','猜想','追问'])],'检查纸条',([n,k])=>{
      const qty=[7,3,0][n-1],label=['清晨','上午','中午'];
      const pane=b(16,11,160,131,sky,5,blue,3)+daylight(39+n*33,65-n*10)+
        p('M17 113Q57 65 94 113T175 98V140H17Z',mint)+l(96,12,96,140,blue,5)+l(16,78,176,78,blue,5);
      return [board()+tap(0,n%3+1,pane+r(qty,i=>at([36,116,71,60,141,38,125][i],[92,103,57,118,57,48,37][i],
        p('M0 -10Q14 8 0 9Q-14 8 0 -10Z',teal,blue,1)+d(-2,3,2,paper))))+
        t(267,37,label[n-1]+' · 同一扇窗')+t(267,72,qty+' 滴',blue,23)+
        mark(['现在看到的','我想也许是','我还想知道'][k],k)+r(3,i=>record(i,n,label[i])),
        label[n-1]+'的图里有 '+qty+' 滴水珠。'+['我照着画面记下这个数。','我猜水珠被风吹走了。','为什么到中午看不见水珠了？'][k],
        ['这是眼前记录。要说水珠变少，还要和另一张图比较。','这是对原因的猜想。三张照片没有记录风，单凭它们还不能确定。','问题来自清晨和中午两张图的差别。水珠去了哪里，还要继续找证据。'][k]];
    });
  lab(name+'show-what-a-new-observation-changed-in-an-old-explanation','操场光斑换了位置吗','focus892-spot',
    '原来猜每天下午光斑都在同一个地方。叠放两天下午三点的记录，再点右下角选择要保留的说法。',
    [R('观察点',1,3,1),C('说法',['每天相同','两天不同','每天右移'])],'核对改了什么',([n,k])=>{
      const day=['第一天','第二天','两图叠放'],note=['每天位置相同','这两天不同','每天向右移动'][k];
      return [board()+tap(0,n%3+1,b(15,13,158,127,jade,5)+b(26,25,136,103,'none',0,paper,1.4)+
        l(94,26,94,127,paper,1.5)+d(94,76,23,'none',paper,1.5)+
        (n!==2?d(59,69,15,gold,ink):'')+(n!==1?d(133,85,15,ivory,ink):''))+
        t(267,35,'下午 3 点')+t(267,60,day[n-1],jade,16)+mark(note,k)+
        r(3,i=>record(i,n,day[i])),
        day[n-1]+'。'+(n===1?'光斑在中线左边。':n===2?'光斑在中线右边。':'两个位置分处中线两侧。')+'待核对的说法是“'+note+'”。',
        n<3?'这张图只表示一天的情况。点“两图叠放”再判断。':['两图中的位置不同，应修改“每天相同”。','用“这两天”替换“每天”，也把“相同”改成“不同”。','这次从左到右，下一天怎样还没有记录。'][k]];
    });
  lab(name+'treat-an-imagined-story-and-an-evidence-question-as-different-kinds-of-discussion','谁给窗户画上了彩斑','focus892-story',
    '先看故事里的小精灵，再打开两幅课堂记录。切换想问的事，看看哪些能由画面核对。',
    [R('图页',1,3,1),C('问题',['谁画的','有没有彩斑','每天如此吗'])],'找出故事和证据',([n,k])=>{
      const labels=['故事画','上午记录','下午记录'],q=['谁画了彩斑？','这页有彩斑吗？','每天都这样吗？'][k];
      const tiles=b(15,14,158,125,n===1?'#dbd8f6':sky,6,blue,2)+l(94,15,94,137,paper,5)+l(18,74,171,74,paper,5)+
        (n===1?p('M47 84L32 63L53 67L63 46L69 70L86 72L68 86L75 105L56 94L42 108Z',gold,ochre,2)+
          d(55,77,2.4,ink)+d(65,77,2.4,ink)+l(78,93,109,46,plum,4):'')+
        (n<3?r(4,i=>at(117+7*i,34+7*i,p('M-6 0L15 0L4 16L-17 16Z',[coral,gold,teal,blue][i]))):'');
      return [board()+tap(0,n%3+1,tiles)+t(268,42,labels[n-1],blue,17)+t(268,70,n===1?'想象画面':'课堂资料')+
        mark(q,k)+r(3,i=>record(i,n,labels[i])),labels[n-1]+' · '+q+(n===1?'这是一幅想象画。':n===2?'上午记录有彩斑。':'下午记录没画出彩斑。'),
        ['小精灵可以留在故事里。图画没有记录彩斑出现的原因。','指着具体画面就能核对。要谈教室里的现象，请用两幅课堂记录。','两张课堂记录只来自同一天，无法推出每天都一样。'][k]];
    });
  lab(name+'turn-a-big-curiosity-into-a-question-that-one-classroom-record-can-answer','把大问题缩到三张影子图','focus892-shadow',
    '拖动时间标记，逐张比较同一棵树的影长。点提问卡，看看三幅图能回答哪一个问题。',
    [R('观察点',1,3,1),C('提问',['影子为什么有趣','哪个时点最短','每天都一样吗'])],'对照三次记录',([n,k])=>{
      const lens=[78,26,56],q=n-1,where=[-1,-1,1][q],label=['早','中','晚'];
      const sunX=117+where*lens[q]*.96;
      return [board()+b(12,10,210,131,sky,8)+b(12,115,210,26,mint,5)+
        l(117,125,117-where*lens[q],125,ink,8)+l(sunX,23,117-where*lens[q],125,ochre,1.5,'4 3')+
        tap(0,n%3+1,daylight(sunX,24))+tree(117,125,1.29)+
        r(3,i=>tap(0,i+1,chip(286,34+40*i,114,label[i]+' · '+lens[i]+' 格',i===q)))+
        rail(0,38,172,118,1,3,n)+markAt(k),
        '第 '+n+' 张影长 '+lens[q]+' 格。'+['有趣指什么？','比较三次长度。','还有别的日期吗？'][k],
        ['“有趣”还没有指出要比较什么，可以改成“哪个时点最短”。','第二次记录是 26 格，在这三次中最短。','一天的图无法说明每天的影长变化。'][k]];
      function markAt(i){return tap(1,(i+1)%3,pill(265,172,154,['有趣在哪里','哪次最短','每天都一样吗'][i],[sand,mint,cloud][i],ink));}
    });
  return labs;
})();
