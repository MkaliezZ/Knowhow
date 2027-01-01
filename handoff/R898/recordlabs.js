// The drawings have their own numbers. Interactions cannot edit a scored pair.
const recordLabs898=(()=>{
  const {labs,lab,choose:C,range:R,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,ivory,paper,
    rect:b,dot:d,path:p,line:l,txt:t,place:at,repeat:r,tap,drag,grip,chip,pill,tree}=projectLabKit('record898');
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
    lab(recoveredKey898(i),name,'record898-'+i,question,controls,'看对照',draw);
    labs[recoveredKey898(i)].goal=question;
  };
  const strip=(i,k,names,y=174,w=310)=>r(names.length,j=>tap(i,j,mark(180-w/2+w*(j+.5)/names.length,y,w/names.length-8,names[j],j===k)));
  const pct=n=>fmt(n*100)+'%';
  const arrow=(x,y,X,Y,col=jade,w=2)=>l(x,y,X,Y,col,w)+at(X,Y,p('M1 0L-8 -4L-8 4Z',col),1,Math.atan2(Y-y,X-x)*180/Math.PI);
  const two=(i,k,names)=>tap(i,1-k,mark(281,174,117,names[k],1));
  const card=(x,y,w,h)=>b(x,y,w,h,paper,10,steel);
  const rad=a=>a*Math.PI/180;
  const places=['个','十','百','千','万','十万','百万','千万','亿'];
  const row=(n,y,s,highlight=-1)=>r(9,i=>{
    const x=323-i*36,char=String(n).at(-i-1);
    return b(x-16,y-18,32,36,i===highlight?gold:char?s:mist,5,steel)+t(x,y+6,char??'·',ink,18);
  });
  register(1,'数位表里找出亿位','点数位放一个 1。给另一个数位再放一个 1，看看中间留下几个零。',
    [R('从右数',1,9,9,'位'),R('另一位',1,8,5,'位')],([a,z])=>{
      const i=a-1,j=z-1,n=10**i+10**j;
      const art=stage()+row(n,72,mint,i)+r(9,k=>tap(0,k+1,
        b(307-36*k,20,32,73,'transparent')+t(323-36*k,41,places[k],ink,13)))+
        r(2,k=>arrow(323-36*(k?i:j),k?141:123,323-36*(k?i:j),96,k?ochre:blue,3))+
        rail(0,a,1,9,32,174,121)+rail(1,z,1,8,204,174,121);
      return [art,places[i]+'位是第 '+a+' 位。另一枚 1 放在'+places[j]+'位，得到 '+n+'。',i===j?'同一位上两个 1 合并为 2。':'两个 1 之间有 '+(Math.abs(i-j)-1)+' 个零。从个位起依次向左数，空位用 0 保留。'];
    });
  register(2,'用百万与万组成数','拖动两种计数单位的个数。再添一百万，数位表中哪里会发生进位？',
    [R('百万',1,19,13,'个'),R('万',0,9,6,'个')],([a,z])=>{
      const n=1000000*a+10000*z;
      const art=stage()+row(n,41,mint,6)+r(2,i=>at(23,86+39*i,t(22,9,i?'万':'百万')+
        r(i?z:a,k=>b(53+13*k,-6,10,19,i?blue:jade,3))))+
        rail(0,a,1,19,32,172,118)+rail(1,z,0,9,205,172,118);
      return [art,a+' 个百万与 '+z+' 个万合起来是 '+n+'。',Math.floor(a/10)+' 个千万，'+(a%10)+' 个百万。十个百万可以换一个千万，一个百万等于一百个万。'];
    });
  register(5,'找出决定大小的第一位','从最高位往右看。改变甲的数值，哪一格已经可以决定两个数的大小？',
    [R('甲增加',0,10,3),C('比较对象',['跨位数','同位数'])],([z,k])=>{
      const a=(k?305070:999995)+z,c=k?305076:1000000;
      const i=[8,7,6,5,4,3,2,1,0].find(j=>String(a).at(-j-1)!==String(c).at(-j-1))??-1;
      return [stage()+row(a,41,mint,i)+row(c,89,sky,i)+(i>=0?b(306-i*36,21,34,88,'none',6,ochre,2):'')+
        metric(180,142,a+' '+(a===c?'＝':a>c?'＞':'＜')+' '+c)+rail(0,z,0,10)+two(1,k,['跨位数','同位数']),
        '甲 '+a+'，乙 '+c+'。'+(i<0?'两数相等。':places[i]+'位首先不同。'),'没有数字的位置用点表示。先比较位数，位数相同时从最高位逐位比较。'];
    });
  register(8,'从分组图写乘法等式','拖动桌数，切换要找的量。每桌一样多时，用哪个算式核对总数？',
    [R('桌数',1,9,6,'桌'),C('每桌',['四人','七人'],1),C('求',['总数','组数'])],([n,k,q])=>{
      const m=k?7:4;
      const art=stage()+r(n,i=>at(44+i%5*68,42+66*Math.floor(i/5),
        tap(1,1-k,d(0,0,16,sky,blue)+r(m,j=>d(24*Math.sin(2*Math.PI*j/m),-24*Math.cos(2*Math.PI*j/m),5,jade)))))+
        (q?r(n,i=>b(13+68*(i%5),11+66*Math.floor(i/5),62,62,'none',12,ochre,2)):b(10,9,340,134,'none',10,steel,1))+rail(0,n,1,9)+two(2,q,[n+' × '+m,n*m+' ÷ '+m]);
      return [art,n+' 桌，每桌 '+m+' 人。'+(q?'桌数是 '+n*m+' ÷ '+m+'＝'+n+'。':'总人数是 '+n+' × '+m+'＝'+n*m+'。'),'点击一张桌子切换每桌人数。等式里每个因数都有具体含义。'];
    });
  register(10,'把整量按分数装袋','每四格代表 1 千克，每一格代表四分之一千克。每袋的量变大后，能装满几袋？',
    [R('总量',1,9,5,'kg'),R('每袋四分之几',1,4,3)],([n,v])=>{
      const full=Math.floor(4*n/v),rem=4*n%v;
      const art=stage()+r(4*n,i=>{
        const x=39+(i%12)*24+Math.floor((i%12)/4)*8,y=29+35*Math.floor(i/12);
        return b(x-10,y-11,20,26,i>=full*v?gold:Math.floor(i/v)%2?teal:blue,4)+
          (i%v===0&&i<full*v?l(x-11,y-14,x+10+(v-1)*24+(i%4+v>4?8:0),y-14,ink,2):'');
      })+metric(180,144,n+' ÷ ('+v+'/4)')+rail(0,n,1,9,32,174,120)+rail(1,v,1,4,206,174,120);
      return [art,n+' 千克，每袋 '+v+'/4 千克。装满 '+full+' 袋，余 '+rem+'/4 千克。','同色相邻小格按一袋分组，黄色为余量。先把总量换成 '+4*n+' 个四分之一，再按每袋的格数分。'];
    });
  const budget=(money,cost,subtotal)=>{
    const unit=302/Math.max(money,cost,1),x=29+unit*money;
    return stage()+b(29,46,unit*money,29,sky,5)+b(29,94,unit*subtotal,29,teal,4)+b(29+unit*subtotal,94,unit*(cost-subtotal),29,gold,4)+
      l(x,34,x,133,coral,2,'4 3')+t(180,31,'预算 '+money+' 元')+
      t(180,147,'合计 '+fmt(cost)+' 元',cost>money?coral:jade);
  };
  register(15,'估算时把两种价格算在一起','把两个标价向整元靠拢。同样带十五元，什么时候只靠估计还不能下结论？',
    [R('第一件',6,9,7.4,'元',.1),R('第二件',6,9,6.9,'元',.1)],([x,y])=>{
      const lo=Math.floor(x)+Math.floor(y),hi=Math.ceil(x)+Math.ceil(y),sum=fmt(x+y);
      return [budget(15,sum,x)+rail(0,x,6,9,32,174,120)+rail(1,y,6,9,206,174,120),
        x+'＋'+y+'＝'+sum+' 元，'+(sum<=15?'钱够。':'钱不够。'),
        '合计在 '+lo+' 到 '+hi+' 元之间。'+(lo>15?'往小了估也超出预算。':hi<=15?'往大了估也没有超过预算。':'这个范围跨过预算线，需要再算准确值。')];
    });
  register(16,'单价乘数量后还剩多少','总预算五十元。把相同价格的几张票合在一起，再加上交通费用，改变购票数量试一试。',
    [R('单价',3,9,8.6,'元',.2),R('数量',1,6,3,'张'),C('交通费',['十二元','二十二元'],1)],([u,n,k])=>{
      const a=fmt(u*n),cost=fmt(a+12+10*k),px=302/Math.max(50,cost);
      return [budget(50,cost,a)+r(n-1,j=>l(29+(j+1)*px*u,94,29+(j+1)*px*u,123,paper,2))+
        rail(0,u,3,9)+tap(2,1-k,mark(282,174,108,'车费 '+(12+10*k),k)),
        n+' 张票共 '+a+' 元，车费 '+(12+10*k)+' 元，'+(cost>50?'还差 ':'还剩 ')+fmt(Math.abs(50-cost))+' 元。',
        '绿色小段各是一张票，车费只加一次。把总支出和红色预算线放到同一刻度上比较。'];
    });
  register(19,'同样大小的圆片能铺满吗','点选方片或圆片。把它们一行行铺上去，看看在同样的行数和列数下会留下哪些空隙。',
    [R('铺到第几行',1,4,3,'行'),C('纸片',['方片','圆片'],1)],([n,k])=>{
      const art=stage()+b(83,17,192,128,lemon,0,ochre,2)+tap(1,1-k,r(n*6,j=>{
        const x=83+32*(j%6),y=17+32*Math.floor(j/6);
        return k?d(x+16,y+16,16,teal,paper):b(x,y,32,32,jade,0,paper);
      }))+rail(0,n,1,4)+two(1,k,['正方形','圆片']);
      return [art,'已摆 '+n+' 行，共 '+6*n+' 片。'+(k?'圆片之间留有空隙。':n===4?'方片无缝铺满。':'方片间没有缝，还剩 '+(4-n)+' 行。'),'边长和圆的直径相等。测量面积时，单位要一样大，并且要不重叠、无空隙地铺满。'];
    });
  register(20,'把矩形面积分成四块','拖动两个方向的边界，看长条与小方格的数目怎样进入乘积。',
    [R('右边添',1,5,3,'列'),R('下边添',1,4,2,'行'),C('标注',['面积','边长'])],([u,v,k])=>{
      const x=170-u*7,y=49-v*6,X=x+77,Y=y+77;
      const art=stage()+tap(2,1-k,b(x,y,77,77,sky,0,blue)+r(u,j=>b(X+j*14,y,14,77,mint,0,jade))+
        r(v,j=>b(x,Y+j*14,77,14,lemon,0,ochre))+r(u*v,j=>b(X+14*(j%u),Y+14*Math.floor(j/u),14,14,orange,0,paper))+
        (k?l(x,y-5,X+u*14,y-5,ink,1)+l(x-4,y,x-4,Y+v*14,ink,1)+t(x+38,y-11,'x')+t(X+u*7,y-11,u)+t(x-15,y+42,'x')+t(x-15,Y+v*7+5,v):
          t(x+38,y+44,'x²',blue,18)+b(X+u*7-10,y+31,20,18,ivory,4)+t(X+u*7,y+44,u+'x',jade,13)+b(x+28,Y+v*7-9,20,18,ivory,4)+t(x+38,Y+v*7+4,v+'x',ochre,13)))+
        rail(0,u,1,5,30,180,125)+rail(1,v,1,4,205,180,125);
      return [art,(k?'长与宽':'分块面积')+' · (x＋'+u+')(x＋'+v+')＝x²＋'+(u+v)+'x＋'+u*v+'。','图中 x 表示正数。右侧与下侧各有一排长条，橙色小格的总数是 '+u+' × '+v+'。'];
    });
  register(22,'让一叠卡片帮忙测厚度','把薄卡片叠放到尺边。用总厚度除以张数，怎样选合适的长度单位？',
    [R('张数',5,25,15,'张',5),C('每张厚',['0.2 毫米','0.4 毫米','0.6 毫米'],1)],([n,k])=>{
      const h=1.6*(k+1),mm=fmt(n*h/8);
      const art=stage()+b(44,14,63,142,lemon,4,ochre)+r(16,j=>l(107,145-8*j,j%5?95:83,145-8*j,ochre,1.4)+(j%5?'':t(64,149-j*8,j)))+
        tap(1,(k+1)%3,r(n,i=>b(115,145-(i+1)*h,145,h-.35,i%2?blue:teal,.25)))+
        l(81,145-n*h,279,145-n*h,coral,2,'3 3')+t(310,149-n*h,mm+' mm',rust)+rail(0,n,5,25,46,175,261);
      return [art,n+' 张共厚 '+mm+' 毫米，每张 '+fmt(h/8)+' 毫米。','点击卡片更换厚度。尺子每小格 1 毫米。单张不足一小格，平整叠放可让总厚度更容易读准。'];
    });
  register(23,'按图例重读两组条形图','切换斜线图例并拖动条高。同一条形改读成另一种花后，总数变了吗？',
    [R('第二组斜线条',2,12,10,'朵'),C('斜线代表',['红花','黄花'])],([n,k])=>{
      const art=stage()+r(4,i=>{const v=[8,6,n,5][i],x=51+51*i+(i>1?34:0),y=132-8*v;
        return tap(1,1-k,b(x,y,41,v*8,i%2?sky:mint,2,ink)+(i%2?'':r(v,j=>l(x+3,y+j*8+7,x+38,y+j*8+1,teal,1.8)))+
          t(x+20,y-6,v)+((k+i)%2?d(x+5,145,4,gold,ochre):b(x+1,141,8,8,coral,1))+t(x+27,149,['红花','黄花'][(k+i)%2],i%2?blue:jade));})+
        l(34,133,326,133,ink,2)+l(179,24,179,151,steel,1,'4 4')+rail(0,n,2,12)+two(1,k,['斜线＝红','斜线＝黄']);
      return [art,'第二组有红花 '+(k?5:n)+' 朵、黄花 '+(k?n:5)+' 朵，合计 '+(n+5)+' 朵。','左边是第一组，右边是第二组。图例决定类别，条形的高度决定数量。两类互换时，总数保持不变。'];
    });
  const dirs=['北','东北','东','东南','南','西南','西','西北'];
  const compass=(x,y,k,size=46)=>at(x,y,d(0,0,size,paper,steel,2)+r(8,j=>{
    const a=rad(j*45);
    return l(0,0,size*Math.sin(a),-size*Math.cos(a),steel,1)+t((size+17)*Math.sin(a),4-(size+13)*Math.cos(a),dirs[j],j===k?coral:jade,12);
  })+at(0,0,p('M0 -'+size+'L8 9L0 4L-8 9Z',orange),1,k*45)+d(0,0,4,ink));
  register(25,'倒走一遍折线路线','选一条路线并切换去程和回程。怎样把每段的方位和先后次序一起倒过来？',
    [C('沿途',['沿河路','桥边路']),C('行走',['去程','回程']),C('分段',['第一段','第二段'])],([k,q,u])=>{
      const a=k?[[124,132],[58,66],[167,66]]:[[35,126],[162,126],[162,28]],ds=k?[7,2]:[2,0];
      const seq=q?[ds[1]+4,ds[0]+4].map(j=>j%8):ds; if(q)a.reverse();
      const art=stage()+tap(0,1-k,card(16,13,171,137)+r(2,j=>arrow(...a[j],...a[j+1],j===u?jade:steel,j===u?5:3))+
        r(3,j=>d(...a[j],5,j===u?orange:blue,paper)))+tap(2,1-u,compass(270,81,seq[u]))+
        strip(1,q,['去程','原路返回']);
      return [art,(k?'桥边路':'沿河路')+' · '+(q?'返程':'去程')+'先向'+dirs[seq[0]]+'，再向'+dirs[seq[1]]+'。当前向'+dirs[seq[u]]+'。','点地图换路线，点方向盘换路段。原路返回先走刚才的最后一段，每一段的方向也相反。'];
    });
  register(26,'同一射线上定位两家店','拖动方向和距离。在同一方向上，两家店相距多少米？',
    [R('北偏东',10,80,40,'°',5),R('乙离起点',1,7,6,'格')],([a,n])=>{
      const x=56,y=141;
      const ray=at(x,y,l(0,0,0,-118,teal,2)+r(7,j=>l(-5,-16*(j+1),5,-16*(j+1),teal,1.4))+
        d(0,-16*3,8,orange,ink)+r(7,j=>tap(1,j+1,d(0,-16*(j+1),8,'transparent')))+d(0,-16*n,10,'none',blue,3),1,a);
      const art=stage()+arrow(x,y,x,13,ink)+arrow(x,y,185,y,ink)+t(x-19,25,'北')+t(201,y+5,'东')+
        p('M56 111A30 30 0 0 1 '+(56+30*Math.sin(rad(a)))+' '+(141-30*Math.cos(rad(a)))+'L56 141Z',lemon,ochre)+ray+
        card(221,22,119,119)+t(281,48,'北偏东 '+a+'°')+t(281,76,'甲 3 格',rust)+t(281,102,'乙 '+n+' 格',blue)+t(281,127,'每格 120 米')+
        rail(0,a,10,80,30,175,122)+rail(1,n,1,7,204,175,122);
      return [art,'甲、乙都在北偏东 '+a+'°，相距 '+Math.abs(n-3)*120+' 米。','左边调方向，右边调蓝圈的位置。甲距起点 360 米，乙距起点 '+n*120+' 米。只有方向和距离都相同，才能确定在同一地点。'];
    });
  register(27,'从十步的距离估路长','在刻度旁改变十步的距离，再拖动步数。步幅稳定时，路程怎样变化？',
    [R('十步',4,8,6,'米',.5),R('步数',10,60,35,'步',5)],([v,n])=>{
      const end=27+v*n*.64;
      const art=stage()+t(180,30,'十步走 '+v+' 米')+
        b(23,44,315,70,paper,6,steel)+r(n,j=>at(27+v*(j+.5)*.64,71+(j%2?9:-9),
          p('M-3 0Q-1 -3 4 0Q4 3 -3 1Z',j%2?teal:blue),.33+.04*v,90))+
        r(11,i=>l(27+i*30.72,104,27+i*30.72,121,ink,1)+(i%2?'':t(27+i*30.72,142,fmt(i*4.8),ink,12)))+
        l(27,99,end,99,ochre,3)+l(end,43,end,120,orange,2)+rail(0,v,4,8,34,175,120)+rail(1,n,10,60,204,175,120);
      return [art,'平均每步 '+fmt(v/10)+' 米，走 '+n+' 步约 '+fmt(v*n/10)+' 米。','下方刻度以米为单位。每个脚印表示一步，长线末端表示估算的路程。可以换一段路多走几次，比较步长。'];
    });
  const poly=(vs,c,s=ink,w=1.1)=>p('M'+vs.map(v=>v.join(' ')).join('L')+'Z',c,s,w);
  const block=(x,y,u=1,hi=false)=>at(x,y,
    poly([[0,0],[32,0],[32,32],[0,32]],hi?gold:mint)+poly([[0,0],[14,-10],[46,-10],[32,0]],hi?lemon:paper)+
    poly([[32,0],[46,-10],[46,22],[32,32]],hi?orange:teal),u);
  register(28,'同一俯视图藏了几层','给左右两格各放一列积木。试着做到积木总数不同，俯视图却相同。',
    [R('左列',1,4,2,'块'),R('右列',1,4,1,'块'),C('观察',['立体','正面'])],([a,n,k])=>{
      const art=stage()+tap(2,1-k,card(15,11,178,141)+r(2,i=>r(i?n:a,j=>k?
        b(72+i*30,112-30*j,30,30,j?gold:mint,0,ink):block(68+i*30,112-j*30,30/32,j>0))))+
        t(269,37,'从上面看')+r(2,i=>tap(i,(i?n:a)%4+1,b(222+i*47,56,47,47,mint,0,ink,2)))+
        t(269,136,'共 '+(a+n)+' 块')+rail(0,a,1,4,34,174,118)+rail(1,n,1,4,204,174,118);
      return [art,(k?'正面':'立体')+'图中左列 '+a+' 层，右列 '+n+' 层。俯视只看见 2 格。','点俯视图的一格可以添积木，点左图切换视角。没有每列高度时，不能只根据俯视图求出总数。'];
    });
  const disk=(x,y,w,h,c)=>p('M'+(x-w)+' '+y+'a'+w+' '+h+' 0 1 0 '+2*w+' 0a'+w+' '+h+' 0 1 0 -'+2*w+' 0Z',c,blue);
  register(29,'底面一样的纸筒能装多少','两只圆柱底面积都是 20 平方厘米。改变右边的高度，为什么只给底面积还不能求体积？',
    [R('右筒高',2,10,8,'cm'),C('显示',['整筒','按厘米分层'])],([n,k])=>{
      const art=stage()+r(2,j=>{
        const x=j?258:102,h=j?n:6;
        return tap(1,1-k,p('M'+(x-50)+' 132v-'+10*h+'h100v'+10*h+'a50 12 0 0 1 -100 0Z',sky,blue)+
          (k?r(h-1,i=>p('M'+(x-50)+' '+(122-10*i)+'a50 12 0 0 0 100 0','none',steel)):'')+
          disk(x,132-h*10,50,12,mint)+t(x,136-h*10,'20 cm²',ink,13)+l(x-58,132-h*10,x-58,132,ochre,2)+
          t(x-74,136-h*5,h,rust));
      })+rail(0,n,2,10)+two(1,k,['整筒','分层']);
      return [art,'右筒高 '+n+' cm，体积为 '+20*n+' cm³。'+(k?'共 '+n+' 层。':'左筒是 120 cm³。'),'上方椭圆表示圆形底面，旁边的数表示高，单位是厘米。每增加 1 厘米高，就多出 20 立方厘米。'];
    });
  register(30,'把小数平均分到每一袋','拖动小方块数量，改变小数点对应的单位。每袋一样多时，商里的零应该写在哪里？',
    [R('袋数',2,8,5,'袋'),R('每袋格数',1,6,4,'格'),C('每格',['0.1 千克','0.01 千克'],1)],([n,h,k])=>{
      const u=k?100:10,base=180-19*n;
      const art=stage()+r(n,j=>tap(2,1-k,b(base+38*j,17,33,103,paper,6,steel)+
        r(h,i=>b(base+4+38*j,102-14*i,25,12,k?blue:teal,2)+
          (k?l(base+12+38*j,105-14*i,base+21+38*j,111-14*i,paper,1.4):''))))+
        metric(180,144,(n*h/u)+' ÷ '+n+' ＝ '+(h/u))+
        rail(0,n,2,8,32,175,124)+rail(1,h,1,6,204,175,124);
      return [art,n*h/u+' 千克平均分给 '+n+' 袋，每袋 '+h/u+' 千克。','点击一袋切换计数单位。'+n*h+' 个'+(k?'百分之一':'十分之一')+'平均分成 '+n+' 份，每份有 '+h+' 个这样的单位。'];
    });
  register(34,'把零散拼板补成一个整体','每一小格占一块完整拼板的十二分之一。改变两块拼板的大小，剩下的部分占几分之几？',
    [R('青色占',1,6,5,'格'),R('蓝色占',1,5,3,'格'),C('拼法',['并拢','移开'])],([m,n,k])=>{
      const a=12-m-n;
      const art=stage()+tap(2,1-k,r(12,j=>{
        const group=j<m?0:j<m+n?1:2;
        return b(36+j%4*32,22+Math.floor(j/4)*29+k*group*14,31,28,[teal,blue,gold][group],3,paper);
      }))+r(3,i=>b(210,29+39*i,22,19,[teal,blue,gold][i],3)+t(276,45+39*i,[m,n,a][i]+' / 12'))+
        rail(0,m,1,6,36,175,115)+rail(1,n,1,5,208,175,115);
      return [art,'黄色还要 '+a+' 格，占 '+a+'/12。'+(k?'分开后每一块的格数不变。':'三块拼在一起正好是 1。'),'点击拼板看分块。先统一分母，再用 12/12 减去 '+m+'/12 和 '+n+'/12。'];
    });
  register(36,'离限重还有多少','移动物品质量和箱子质量。要求总质量不超过 4 千克时，恰好 4 千克算合格吗？',
    [R('物品质量',2,4,3.45,'kg',.05),R('箱子质量',.2,1,.55,'kg',.05)],([a,u])=>{
      const total=fmt(a+u),end=26+60*total;
      const art=stage()+b(26,68,300,37,mist,5)+b(26,68,60*a,37,teal,4)+b(26+60*a,68,60*u,37,total>4?coral:gold,3)+
        r(6,j=>l(26+60*j,108,26+60*j,116,ink)+t(26+60*j,136,j))+
        l(266,40,266,109,rust,2,'4 2')+t(266,30,'4 kg',rust)+arrow(end,46,end,66,blue)+
        rail(0,a,2,4,32,175,120)+rail(1,u,.2,1,202,175,120);
      return [art,'装箱后共 '+total+' 千克，'+(total>4?'超重 '+fmt(total-4)+' 千克。':total===4?'刚好达到上限，合格。':'还可增加 '+fmt(4-total)+' 千克。'),'先把质量换成同一单位。青色条是物品，第二段是箱子，整根条的末端可以与 4 对齐。'];
    });
  register(41,'筛选能准时到达的车票','拖动最晚到达时刻和甲车接驳费。先排除迟到的车，再比较总费用。',
    [R('最晚整点',13,17,15,'时'),R('甲接驳费',0,40,25,'元',5)],([h,n])=>{
      const rows=[[14,100+n],[15,118],[16,92]],ok=rows.filter(([v])=>v<=h),min=Math.min(...ok.map(row=>row[1]));
      const art=stage()+r(6,i=>t(75+37*i,29,12+i,ink,12))+l(75,36,260,36,ink)+
        r(3,i=>{
          const [v,w]=rows[i],y=58+35*i,X=75+(v-12)*37,col=v>h?steel:w===min?jade:blue;
          return t(36,y+5,'甲乙丙'[i])+tap(0,v,b(75,y-7,X-75,14,col,5)+d(X,y,8,col,paper,2)+t(303,y+5,w+' 元',v>h?coral:ink));
        })+l(75+(h-12)*37,34,75+(h-12)*37,146,orange,2,'4 3')+rail(0,h,13,17,31,175,123)+rail(1,n,0,40,201,175,123);
      return [art,'最晚 '+h+' 时到，甲共 '+(100+n)+' 元。'+(ok.length?'可选车中'+('甲乙丙'[rows.findIndex(a=>a[1]===min)])+'最省，共 '+min+' 元。':'三车都赶不上。'),'甲票价 100 元，另付接驳费。乙和丙的价格已含接驳费。点击车次把截止线移到它的到达时刻，恰好到点也可以。'];
    });
  register(45,'框选四天找日期规律','移动日历里的方框。哪两天的日期之和始终相等？',
    [R('左上所在列',1,6,3),R('左上所在行',1,3,2),C('连线',['两条对角线','上下两行'])],([u,v,k])=>{
      const a=(v-1)*7+u,x=43+27*(u-1),y=32+30*(v-1);
      const art=stage()+tap(2,1-k,r(28,j=>b(30+27*(j%7),18+30*Math.floor(j/7),26,29,[a,a+8,a+1,a+7].includes(j+1)?lemon:paper,3,steel))+
        b(x-13,y-14,53,59,'none',5,orange,2)+l(x,y,x+27,y+(k?0:30),teal,3)+l(x,y+30,x+27,y+(k?30:0),blue,3)+
        r(28,j=>{const u=43+27*(j%7),v=32+30*Math.floor(j/7);return d(u,v,10,ivory)+t(u,v+4,j+1,ink,12)}))+
        t(284,39,k?'两行之和':'对角之和')+t(284,77,a+'＋'+(a+(k?1:8)),jade,16)+t(284,110,(a+7)+'＋'+(a+(k?8:1)),blue,16)+
        rail(0,u,1,6,30,172,124)+rail(1,v,1,3,204,172,124);
      return [art,'左上角为 '+a+' 日。'+(k?'两行分别为 '+(2*a+1)+' 和 '+(2*a+15)+'。':'两条对角线之和均为 '+(2*a+8)+'。'),'点日历切换连线。这个月有 28 天，第一天在第一列。同一行向右加 1，同一列向下加 7，所以相邻两行相邻两列里，两个对角和都是左上数的两倍加 8。'];
    });
  register(50,'一条直线上的线段怎样数全','增加标记点，选择一个左端点。只向右连到其他点，能否数出所有线段而不重复？',
    [R('点数',3,8,6,'个'),C('左端点',['第一个','第二个','逐个汇总'],2)],([n,k])=>{
      const u=280/(n-1),x=j=>40+u*j;
      const art=stage()+l(19,124,341,124,ink)+r(n-1,i=>k!==2&&i!==k?'':r(n-1-i,j=>{
        const a=x(i),z=x(i+j+1);
        return p('M'+a+' 121Q'+(a+z)/2+' '+(121-.69*(z-a))+' '+z+' 121','none',[jade,blue,orange,plum][i%4],1.8);
      }))+r(n,j=>d(x(j),124,5,j===k&&k<2?orange:ink)+t(x(j),146,'ABCDEFGH'[j]))+
        rail(0,n,3,8)+tap(1,(k+1)%3,mark(281,174,117,['从 A 出发','从 B 出发','全部线段'][k],1));
      return [art,(k===2?'按左端点分组，'+Array.from({length:n-1},(_,j)=>n-j-1).join('＋')+'＝'+n*(n-1)/2:'以'+(k?' B ':' A ')+'为左端点能连 '+(n-k-1))+' 条。','弧线只标出端点配对。所数的线段都在水平线上，相同两点确定同一条线段。最后一个点右边没有点，无需再数。'];
    });
  const meter=(k,caption,art,n,total)=>stage()+tap(0,1-k,card(19,13,322,99)+art)+
    b(26,121,308,12,mist,5)+b(26,121,308*n/total,12,teal,5)+t(180,151,caption)+rail(1,n,1,total,41,176,278);
  const cab=(x,y,scale)=>at(x,y,b(-32,-28,44,26,teal,3)+p('M14 -20H28L36 -9V-2H14Z',gold,ink)+b(17,-17,8,8,sky,1)+d(-20,0,6,ink)+d(23,0,6,ink),scale);
  register(56,'给路线和跑道配长度单位','选公路或跑道，拖动走过的段数。路牌上的数应该用千米还是米？',
    [C('地点',['公路','跑道']),R('走过段数',1,8,5,'段')],([k,n])=>{
      const x=45+n*33;
      const art=meter(k,k?n*50+' 米':n*2+' 千米',k?
        p('M60 63a120 33 0 1 0 240 0a120 33 0 1 0 -240 0Z',orange)+p('M88 63a92 17 0 1 0 184 0a92 17 0 1 0 -184 0Z',mint)+
        r(8,j=>{const a=rad(j*45);const px=180+106*Math.sin(a),py=63-25*Math.cos(a);
          return d(px,py,j===n%8?7:3,j===n%8?blue:paper,ink,1);}):
        tree(55,56,.72)+tree(279,54,.9)+b(36,63,288,26,ink,6)+l(39,76,320,76,paper,1.7,'12 8')+cab(x,70,.72),n,8);
      return [art,(k?'每段 50 米':'每段 2 千米')+'，'+n+' 段共 '+(k?n*50+' 米':n*2+' 千米')+'。','点图切换场景。1 千米等于 1000 米。'+(k?'跑道一圈是 400 米，短于 1 千米。':'所走的路合 '+n*2000+' 米，写成整千米更方便。')];
    });
  register(57,'轻纸和货车的质量单位','切换秤上的物体。比较克、千克和吨，多少份这样的物体才有一千克或一吨？',
    [C('对象',['薄纸','满载货车']),R('份数',1,8,4,'份')],([k,n])=>{
      const art=meter(k,k?n*5+' 吨':n*5+' 克',r(n,i=>{
        const x=69+(i%4)*74,y=53+41*Math.floor(i/4);
        return k?cab(x,y,.81):at(x,y-14,b(-22,-15,44,30,ivory,2,steel)+r(3,j=>l(-14,j*6-7,10,j*6-7,blue,1)),.9,-9);
      }),n,8);
      return [art,(k?'一辆车 5 吨，'+n+' 辆共 '+n*5000+' 千克。':'一张纸 5 克，'+n+' 张共 '+n*5+' 克。'),'点击图案切换称量对象。'+(k?'1 吨等于 1000 千克，示意车一辆就超过 1 吨。':'1000 克合 1 千克，这样的纸 200 张重 1 千克。')];
    });
  register(59,'切去矩形缺口后剩余的面积','从长方形边缘切去一个小长方形。拖动切口的长和宽，怎样用两个面积算剩下的部分？',
    [R('切口宽',1,6,4,'cm'),R('切口深',1,4,2,'cm'),C('位置',['上边内侧','左上角'])],([u,v,k])=>{
      const x=k?70:70+Math.floor((10-u)/2)*22,y=15+22*v;
      const art=stage()+tap(2,1-k,b(70,15,220,132,mint,0,ink)+b(x,15,u*22,v*22,ivory,0)+
        r(9,j=>l(92+j*22,15,92+j*22,147,steel,1))+r(5,j=>l(70,37+j*22,290,37+j*22,steel,1))+
        b(x,15,22*u,22*v,'none',0,coral,2)+t(x+11*u,y-11*v+5,u*v,coral)+t(180,132,60-u*v,jade,16))+
        t(38,83,'6 cm')+t(236,114,'长 10 cm',ink,13)+rail(0,u,1,6,30,175,125)+rail(1,v,1,4,204,175,125);
      return [art,(k?'左上角':'上边内侧')+'切去 '+u*v+' cm²，剩 10 × 6 − '+u+' × '+v+' ＝ '+(60-u*v)+' cm²。','点击板面改变切口位置。长 10 厘米、宽 6 厘米的板子原有 60 个小方格，每小格 1 平方厘米。只要切去相同面积，余下面积就相等。'];
    });
  // Rotate each square around its shared edge in the local frame of its parent.
  const add=(a,b,u=1)=>a.map((x,i)=>x+b[i]*u);
  const dot3=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
  const faceNet=(angle,flip=false,overlap=false)=>{
    const a=rad(angle),C=Math.cos(a),S=Math.sin(a);
    const joint=(face,edge,sign)=>{
      const v=face[edge],turn=add(v.map(x=>x*C),face.N,-sign*S);
      return {...face,[edge]:turn,N:add(face.N.map(x=>x*C),v,sign*S),
        O:add(face.O,add(v,turn),sign*.5)};
    };
    const mid={O:[0,0,0],X:[1,0,0],Y:[0,1,0],N:[0,0,1]};
    const A=joint(mid,'X',-1),B=joint(mid,'X',1);
    const pieces=[A,mid,B,joint(B,'X',1),joint(overlap?A:mid,'Y',-1),overlap?joint(B,'Y',-1):joint(mid,'Y',1)];
    const yaw=(flip?Math.PI:0)+.73*S,pitch=.45*S*(flip?-1:1);
    const L=Math.cos(yaw),M=Math.sin(yaw),U=Math.sin(pitch),V=Math.cos(pitch);
    const axes=[[L,0,-M],[M*U,V,L*U],[M*V,-U,L*V]];
    const screen=v=>axes.map(b=>dot3(v,b));
    return pieces.map(({O,X,Y,N},i)=>{
      const pts=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,v])=>screen(add(add(O,X,u/2),Y,v/2)));
      return {i,pts,center:screen(O),normal:screen(N)[2],O,N};
    });
  };
  const opposite=[2,3,0,1,5,4];
  const netArt=(angle,flip,names,selected=-1,invalid=false,edges=false)=>{
    const faces=faceNet(angle,flip,invalid),points=faces.flatMap(f=>f.pts);
    const span=j=>[Math.min(...points.map(v=>v[j])),Math.max(...points.map(v=>v[j]))];
    const [x,X]=span(0),[y,Y]=span(1),scale=Math.min(196/(X-x),134/(Y-y));
    const map=([a,b])=>[120+(a-(x+X)/2)*scale,81+(b-(y+Y)/2)*scale];
    const symbols=[];
    return faces.sort((a,b)=>b.center[2]-a.center[2]).map(({i,pts,center,normal})=>{
      const [u,v]=map(center),corners=pts.map(map);
      const match=selected===i||opposite[selected]===i;
      const shade=invalid&&i>=4?(i===4?gold:orange):match?(selected===i?gold:mint):[sky,paper,sky,paper,ivory,ivory][i];
      let art=poly(corners,shade,ink,1.5);
      if(edges)art+=r(4,j=>l(...corners[j],...corners[(j+1)%4],[[1],[0,1,2,3],[1,3],[3],[2],[0]][i].includes(j)?jade:coral,2.8));
      if((normal>.26||angle<50&&Math.abs(normal)>.42)&&!symbols.some(([a,b])=>Math.abs(a-u)<20&&Math.abs(b-v)<22)){
        symbols.push([u,v]);art+=t(u,v+5,names[i],ink,15);
      }
      return art;
    }).reverse().join('');
  };
  const netKey=(a,b,c)=>card(235,17,110,127)+t(290,49,a,blue,15)+t(290,85,b,ink,17)+t(290,120,c,jade,14);
  const hinge=()=>R('折叠角度',0,90,45,'°',5);
  register(60,'沿五条折边收起纸盒','折起展开图再摊平。沿着边界走一圈，怎样从轮廓段数倒推出剪开的棱数？',
    [hinge(),C('显示',['剪切和折叠','只看纸面'])],([a,k])=>{
      const art=stage()+tap(1,1-k,netArt(a,0,'一二三四五六',-1,false,!k))+netKey(a+'°',k?'6 个面':'5 条折边',k?'每面 4 边':'轮廓 14 段')+
        rail(0,a,0,90)+two(1,k,['显示边线','纸面']);
      return [art,a+'° · '+(k?'6 × 4 ＝ 24 条面边。':'绿色为折边，橙色为剪开处。')+'共剪开 7 条棱。','6 个面共有 24 条面边，5 条折边各占两条。剩下 14 段轮廓，每两段合为原来的一条棱。拖到 90° 看它们怎样相合。'];
    });
  const faces=['木','林','风','雨','云','山'];
  register(61,'隔一格的面在哪里相遇','先选一个字，预测哪个面在它背后。把纸盒折到 90°，再翻到另一侧检查。',
    [hinge(),C('起点',faces,1),C('看法',['正看','翻转'])],([a,k,f])=>{
      const art=stage()+tap(2,1-f,netArt(a,f,faces,k))+netKey(a+'°',faces[k]+' ↔ '+faces[opposite[k]],f?'背面视角':'正面视角')+
        r(6,j=>tap(1,j,d(250+16*j,133,j===k?6:4,j===k?orange:steel)))+
        rail(0,a,0,90)+two(2,f,['正看','翻转']);
      return [art,a+'° · '+(f?'翻转后':'正看')+'，选了“'+faces[k]+'”，合拢时它和“'+faces[opposite[k]]+'”相对。','拖到 0° 看展开图。四个连排的面中，隔一个面的一对在折好后相对。另两格分别封住上下两个开口。点击纸盒翻面。'];
    });
  register(62,'转动方盒追踪前后左右','四个季节首尾相连。指定朝前的一面，再从盒子背后观察，顶面和底面会互换吗？',
    [R('折叠角度',0,90,90,'°',5),C('前面',['春','夏','秋','冬'],1),C('看法',['正面','背面'])],([a,k,f])=>{
      const names=Array.from('春夏秋冬');
      const seq=Array.from({length:4},(_,j)=>names[(k+j+3)%4]).concat(['日','月']);
      const art=stage()+tap(2,1-f,netArt(a,f,seq,1))+netKey(a+'°','前 '+seq[1],'后 '+seq[3])+
        r(4,j=>tap(1,j,b(249+j*22,130,j===k?18:12,6,j===k?jade:steel,2)))+rail(0,a,0,90)+two(2,f,['正面','背面']);
      return [art,a+'° · 从'+(f?'背后':'前面')+'看。合拢时，前面是'+seq[1]+'，后面是'+seq[3]+'。','点右侧短条换朝前的一面。围成一圈的四个面依次相邻，绕竖直轴转动不改变上下两面的位置。'];
    });
  register(63,'为什么有的六格图折不成盒子','分别尝试上下各一格和同侧两格。再看两行三列的矩形，哪个地方折不出盒角？',
    [hinge(),C('摆法',['上下各一','都在上边','两行三列'],1)],([a,k])=>{
      const mode=['上下各一','都在上边','两行三列'][k];
      const art=stage()+tap(1,(k+1)%3,(k<2?netArt(a,0,'甲乙丙丁日月',4,k===1):
        r(6,j=>b(40+j%3*52,29+52*Math.floor(j/3),52,52,paper,0,jade,2))+
        r(2,j=>d(92+j*52,81,17,lemon,orange,2)+l(75+j*52,81,109+j*52,81,orange)+l(92+j*52,64,92+j*52,98,orange)))+
        netKey(k===2?'共用一点':a+'°',['留两端','同一端','4 个直角'][k],['合成六面','两面冲突','无法收拢'][k]))+
        rail(0,a,0,90)+tap(1,(k+1)%3,mark(281,174,117,mode,1));
      return [art,mode+' · '+(k===2?'有四个面在一点相接，无法同时折起，保留平面图。':a+'°，'+(k?'合拢时日月两面重合，另一端没盖。':'合拢时日月各封一个开口。')),
        k===2?'正方体的每个顶点只连接三个面。橙圈里四个直角已占满一周，改变角度也折不出盒角。':'点图换摆法。把每条折线看作单独的转轴。重合时，两格占据同一位置，无法组成六个不同的面。'];
    });
  register(66,'两张地图一格多远','让甲乙两张图上的路线画得一样长。改动乙图的图例，比较两条实际路线。',
    [R('标线段数',1,8,4),R('乙图每格',30,150,60,'km',10)],([n,u])=>{
      const art=stage()+r(2,j=>{
        const km=j?u:90,y=43+67*j;
        return t(32,y+4,j?'乙':'甲')+r(n,i=>b(52+34*i,y-9,33,18,i%2?sky:mint,1,ink))+
          t(121,y+32,'每格 '+km+' km')+b(213,y+20,km*.83,8,j?blue:teal,4);
      })+rail(0,n,1,8,32,174,122)+rail(1,u,30,150,205,174,122);
      return [art,'都是 '+n+' 格。甲 '+n*90+' km，乙 '+n*u+' km，'+(u===90?'距离相同。':'相差 '+n*Math.abs(u-90)+' km。'),'短色条表示每格对应的实际距离。先看各图的图例，用段数乘每段实际距离，不能只比较图上长度。'];
    });
  register(69,'一条较大记录把平均数拉到哪里','保持其他天的用时不变。拖高最后一天的记录，再改变记录天数，平均线怎样移动？',
    [R('最后一天',10,50,40,'分钟'),R('天数',3,8,5,'天')],([v,n])=>{
      const mean=10+(v-10)/n,y=143-2.2*mean;
      const art=stage()+r(n,j=>{
        const h=(j===n-1?v:10)*2.2,x=41+j*33;
        return b(x-12,143-h,24,h,j===n-1?orange:teal,3)+(j===n-1?t(x,136-h,v):'');
      })+l(22,143,292,143,ink)+l(20,y,293,y,blue,1.8,'5 4')+r(n-1,j=>b(30+j*33,98,22,18,ivory,4)+t(41+j*33,112,10,ink,13))+t(317,y+4,fmt(mean),blue,12)+rail(0,v,10,50,32,175,123)+rail(1,n,3,8,205,175,123);
      return [art,n+' 天合计 '+(v+(n-1)*10)+' 分钟，平均每天'+(Number.isInteger(mean*100)?' ':'约 ')+fmt(mean)+' 分钟。','原来每天都用 10 分钟。最后一天多出的 '+(v-10)+' 分钟平均摊到 '+n+' 天。天数越多，同样的增加量对平均数的影响越小。'];
    });
  register(71,'以凉亭和池塘为起点看方向','点方位盘改变池塘的位置。把观察点换到池塘，凉亭在你的哪个方向？',
    [C('池塘方位',dirs,7),C('站在',['凉亭','池塘'])],([k,q])=>{
      const pos=j=>[95+52*Math.sin(rad(45*j)),80-52*Math.cos(rad(45*j))];
      const [x,y]=pos(k),way=(k+4*q)%8;
      const art=stage()+d(95,80,62,paper,steel)+r(8,j=>tap(0,j,d(...pos(j),12,j===k?blue:mist)))+
        d(95,80,9,orange)+p('M83 75L95 66L107 75Z',rust)+
        (q?arrow(x,y,95,80,jade,3):arrow(95,80,x,y,jade,3))+
        tap(1,1-q,compass(257,81,way))+strip(1,q,['从凉亭看','从池塘看']);
      return [art,'池塘在凉亭的'+dirs[k]+'方。从'+(q?'池塘看凉亭':'凉亭看池塘')+'，方向是'+dirs[way]+'。','图上方是北，左边是西。选左图的圆点移动池塘。两个地点互换观察位置时，箭头在同一条直线上反向。'];
    });
  register(78,'接绳时损失了多少长度','把两段绳子拉到一起，改变重合长度。接好的总长度比两段之和少多少？',
    [R('第二段',1,1.8,1.25,'m',.05),R('重合',.05,.4,.15,'m',.05)],([v,h])=>{
      const end=26+92*(1.5+v-h),joint=26+92*(1.5-h);
      const art=stage()+t(95,39,'1.5 m')+t(267,100,v+' m')+
        b(26,48,138,22,teal,9)+b(joint,64,v*92,22,blue,9)+b(joint,45,h*92,43,gold,3,ochre)+
        l(26,117,end,117,ink,2)+l(26,106,26,128,ink)+l(end,106,end,128,ink)+t((26+end)/2,142,fmt(1.5+v-h)+' m')+
        rail(0,v,1,1.8,33,175,120)+rail(1,h,.05,.4,203,175,120);
      return [art,'1.5 ＋ '+v+' − '+h+' ＝ '+fmt(1.5+v-h)+' 米。','黄色部分的长度是 '+fmt(100*h)+' 厘米。两个加数中各有一份重合部分，接好以后只能计算一次。'];
    });
  register(80,'找出小数乘法里反复丢掉的零','先估计几袋合起来有没有一千克，再试着移动小数点，检查答案的数量级。',
    [R('袋数',2,6,3,'袋'),C('每袋',['0.12 kg','0.24 kg','0.35 kg']),C('积里小数位数',['一位','两位','三位'])],([n,j,k])=>{
      const u=[12,24,35][j],a=u*n,v=a/10**(k+1),end=26+136*a/100;
      const art=stage()+r(n,i=>tap(1,(j+1)%3,b(26+i*1.36*u,50,1.36*u,30,i%2?mint:sky,1,ink)))+
        r(3,i=>l(26+136*i,34,26+136*i,93,ochre,1,'4 3')+t(26+136*i,107,i+' kg',ink,12))+
        t(180,28,'每袋 '+u/100+' kg')+arrow(end,39,end,48,blue)+t(180,139,'试填 '+v+' kg',k===1?jade:coral,17)+
        rail(0,n,2,6)+tap(2,(k+1)%3,mark(281,174,117,(k+1)+' 位小数',1)+r(k+1,i=>d(302+i*7,165,2,paper)));
      return [art,n+' 袋共重 '+a/100+' kg。试填 '+v+' kg，'+['放大了 10 倍。','数值正确。','缩小到正确值的十分之一。'][k],'点彩条更换每袋质量。用克复核，'+a*10+' 克除以 1000 才是用千克表示的数值。'];
    });
  register(81,'根据两次订正记录选择练习','两次都做十题。移动两类错误的复测次数，先练习哪一项更合适？',
    [R('复测单位错',0,5,3),R('复测列式错',0,5,1)],([u,v])=>{
      const art=stage()+r(2,j=>t(116+149*j,29,['单位换算','列等式'][j])+r(2,k=>{
        const h=k?(j?v:u):(j?4:3),y=56+40*k;
        return r(5,i=>d(76+149*j+20*i,y,8,i<h?(k?orange:blue):mist,steel));
      }))+t(31,60,'初次')+t(31,100,'复测')+t(180,135,'单位 '+u+' 次    列式 '+v+' 次')+
        rail(0,u,0,5,32,175,122)+rail(1,v,0,5,204,175,122);
      const delta=(a,b)=>a===b?'持平':(a>b?'少错':'多错')+Math.abs(a-b)+' 次';
      return [art,'单位换算'+delta(3,u)+'，列式'+delta(4,v)+'。','每次两类各五题，彩点表示错误。'+(u===v?u?'两类复测错得一样多，可各挑一题说清原因。':'复测全对，换个情境再试。':u>v?'先核对单位，再把厘米换成米。':'先找出相等的两个量，再写等式。')];
    });
  register(89,'按方向拆开长方体框架','改变框架的长、宽、高。沿同一方向的棱各有几条？',
    [R('长',5,12,9,'cm'),R('宽',3,8,6,'cm'),R('高',2,6,4,'cm')],([u,v,h])=>{
      const point=(i,j,k)=>[140+13*u*(i-.5)+8*v*(j-.5),79+15*h*(k-.5)-5*v*(j-.5)];
      const art=stage()+r(2,i=>r(2,j=>l(...point(0,i,j),...point(1,i,j),jade,4)+l(...point(i,0,j),...point(i,1,j),blue,4)+l(...point(i,j,0),...point(i,j,1),orange,4)))+
        r(8,j=>d(...point(j%2,(j>>1)%2,j>>2),4,ivory,ink))+
        r(3,j=>tap(j,[u,v,h][j]===[12,8,6][j]?[5,3,2][j]:[u,v,h][j]+1,mark(303,40+39*j,80,'长宽高'[j]+' '+[u,v,h][j],false)+l(273,50+39*j,332,50+39*j,[jade,blue,orange][j],3)))+
        rail(0,u,5,12,32,175,112)+rail(1,v,3,8,185,175,126);
      return [art,'长 '+u+'，宽 '+v+'，高 '+h+'。共需 4 × ('+u+'＋'+v+'＋'+h+') ＝ '+4*(u+v+h)+' 厘米。','点击右侧标记给对应方向增加 1 厘米。每种颜色代表一个方向，每改长 1 厘米，要一起改动四条棱。忽略接头损耗。'];
    });
  register(90,'逐层数实心正方体里的小方块','选择每条棱上的块数，拉开水平切片。一个表面看不到的部分也要计入总数吗？',
    [R('棱上块数',2,6,4),R('单独移出层数',0,6,2)],([n,k])=>{
      const m=Math.min(n,k),s=117/(n*42);
      const art=stage()+r(n,j=>{
        const layer=n-1-j,z=layer<m;
        const aboveBase=(z?m:n)-layer-1;
        return at((z?76:240)-n*s*23,128-aboveBase*32*s,slice(n,layer,m),s);
      })+t(78,149,'移出 '+m+' 层')+t(243,149,'留下 '+(n-m)+' 层')+
        rail(0,n,2,6,32,175,120)+rail(1,k,0,6,201,175,120);
      return [art,'每层 '+n*n+' 块。移出 '+m*n*n+' 块，留下 '+(n-m)*n*n+' 块，合计 '+n**3+' 块。','每层有 '+n+' 行，每行有 '+n+' 块。'+(k>n?'已移出全部切片。':'实心正方体的内部也排满了小方块。')];
    });
  function slice(n,j,m){
    return r(n,i=>r(n,k=>block(k*32+(n-i-1)*14,-32-(n-i-1)*10,1,j<m)));
  }
  register(94,'同分时怎样排出名次','甲队踢了五场，其中两胜。调整平局数和净胜球，看看排序时什么时候才需要第二条规则。',
    [R('甲平局',0,2,1,'场'),R('甲净胜球',-2,6,3,'球')],([n,v])=>{
      const score=6+n;
      const art=stage()+t(95,31,'五场赛果')+t(204,31,'积分')+t(301,31,'净胜球')+
        r(2,j=>{
          const y=66+51*j,diff=j?2:v,z=j?1:n;
          return t(29,y+5,j?'乙':'甲')+r(5,i=>b(43+i*22,y-12,19,24,i<2?mint:i<2+z?gold:mist,3)+t(52+i*22,y+5,i<2?'胜':i<2+z?'平':'负',ink,12))+
            b(159,y-8,(6+z)*9,16,score===7?steel:teal,3)+t(245,y+5,6+z)+
            l(292,y-13,292,y+12,ink,1)+l(292,y,292+7*diff,y,score===7?orange:steel,5)+t(302,y+27,diff);
        })+rail(0,n,0,2,31,175,123)+rail(1,v,-2,6,198,175,123);
      const lead=score===7?v-2:score-7;
      return [art,'甲 '+score+' 分，净胜球 '+v+'。乙 7 分，净胜球 2。'+(lead===0?'按这两条规则并列。':(lead>0?'甲':'乙')+'领先。'),'胜一场 3 分，平一场 1 分，负一场 0 分。'+(score===7?'积分相同，再比较净胜球。':'积分不同，净胜球不能改变当前排序。')];
    });
  const checkScale=(a,n,u,v)=>{
    const c=Math.max(a,n),L=140*a/c,M=140*n/c;
    return stage()+t(87,32,u)+t(271,32,v)+l(180,43,180,136,steel,1,'4 3')+
      b(19,61,140,29,paper,5,steel)+b(201,61,140,29,paper,5,steel)+
      b(19,61,L,29,teal,4)+b(201,61,M,29,blue,4)+
      t(87,119,a,ink,17)+t(271,119,n,ink,17)+
      t(180,118,a===n?'＝':a>n?'＞':'＜',a===n?jade:rust,20)+l(19+L,53,19+L,96,teal,2)+l(201+M,53,201+M,96,blue,2);
  };
  register(134,'把候选数带回等式','拖动 x 后，把左边完整算出来。什么情况下可以说这个数是方程的解？',
    [R('试代入',1,12,6),C('原式',['4x＋5＝33','3x＋8＝26'])],([x,k])=>{
      const [m,n,z]=k?[3,8,26]:[4,5,33],s=m*x+n;
      return [checkScale(s,z,m+' × '+x+' ＋ '+n,'右边')+rail(0,x,1,12)+two(1,k,['4x＋5＝33','3x＋8＝26']),
        '代入 '+x+' 后左边是 '+s+'，右边是 '+z+'，'+(s===z?'两边相等，检验成立。':'相差 '+Math.abs(s-z)+'，检验不成立。'),'每一组中两条色带用同一把尺。左边要先乘后加，右边保持原值。相等时，候选数就是方程的解。'];
    });
  register(161,'两条等半径圆弧何时相交','保持 OM＝ON，MN 长 6 厘米。拖动圆规半径，能找到两个不同的交点吗？',
    [R('半径',1,6,4,'cm',.5),C('观察',['作弧','全等三角形'])],([v,k])=>{
      const h=v*12,x=146,u=Math.sqrt(Math.max(0,h*h-36*36)),z=x+u;
      const art=stage()+tap(1,1-k,
        (v>=3&&k?poly([[26,82],[x,46],[z,82]],mint)+poly([[26,82],[x,118],[z,82]],sky):'')+
        r(2,j=>{
          const y=j?118:46,c=j?blue:jade;
          return l(26,82,226,j?142:22,ink,2)+p('M'+(x-h)+' '+y+'a'+h+' '+h+' 0 0 '+j+' '+2*h+' 0','none',c,2)+
            (v>=3&&k?l(x,y,z,82,c,2):'')+d(x,y,4,c)+t(x,y+(j?21:-12),j?'N':'M');
        })+t(18,74,'O')+d(26,82,4,ink)+l(x,46,x,118,ochre,1.6,'4 3')+
        (v>=3?l(26,82,234,82,orange,2)+d(x-u,82,4,rust)+d(z,82,5,orange,ink)+t(z+18,74,'P',ink,13):'')+
        card(242,21,101,113)+t(292,50,'MN＝6')+t(292,81,'r＝'+v)+t(292,114,(v>3?'两个':v===3?'一个':'没有')+'交点',jade))+
        rail(0,v,1,6)+two(1,k,['作弧','看全等']);
      return [art,'半径 '+v+' cm。'+(v<3?'两弧不相交。':v===3?'两弧在 MN 的中点相切。':'有两个交点，取右侧交点 P。')+(k?'检查三条对应边。':'先看弧的交点。'),
        v>3?'若半径大于 MN 的一半，两弧有两个交点。由 OM＝ON、MP＝NP 及公共边 OP，用边边边得全等，OP 平分这个角。':'两圆心相距 6 厘米。半径之和小于 6 时没有交点，等于 6 时仅有一个。把半径调到 3 厘米以上再观察。'];
    });
  register(204,'根据剩下的量还原起点','改动用去或添入的数量。拖动原有量，检查变化以后能否得到题目中的结果。',
    [R('原有量',4,16,11),R('改变量',1,3,2),C('情境',['剪去彩带','添入珠子'])],([x,n,k])=>{
      const a=k?x+n:x-n,w=k?14:9,unit=k?'枚':'米';
      return [checkScale(a,w,x+(k?' ＋ ':' − ')+n,'目标 '+w+unit)+
        rail(0,x,4,16,26,175,85)+rail(1,n,1,3,148,175,68)+tap(2,1-k,mark(289,175,94,k?'添入':'剪去',1)),
        'x'+(k?'＋':'－')+n+'＝'+w+'。试填 '+x+unit+'，实际为 '+a+unit+'，'+(a===w?'相符。':'不相符。'),
        k?'添入以后有 14 枚。要找原数，从 14 枚里减掉添入的 '+n+' 枚。':'剪去以后还剩 9 米。把剪掉的 '+n+' 米接回去，就能还原原长。'];
    });
  return labs;
})();
