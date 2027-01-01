// Companion models for science and school projects. Diagrams use local,
// hypothetical observations. Earlier exercises are independent of these controls.
const evidence879Labs=(()=>{
  const {labs,lab,choose:C,range:R,rect:b,dot:d,line:l,txt:t,path:p,place:at,repeat:r,tap,grip,drag,chip,person,tree,ink,jade,teal,mint,blue,sky,gold,ochre,orange,coral,paper,ivory}=projectLabKit('observation-879');
  const ocean='#193f56',olive='#678c41',clay='#b15235',water='#69bbd2',snow='#f1f6f7',forest='#126a5a',purple='#70477d',shadow='#c9dddc',mist='#f6f5ec';
  const fmt=(n,k=1)=>Number(n.toFixed(k)),circle=Math.PI*2;
  const field=(c=snow)=>b(0,0,360,200,c,0);
  const oval=(x,y,u,v,c,s='none',w=1)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+u+'" ry="'+v+'" fill="'+c+'" stroke="'+s+'" stroke-width="'+w+'"/>';
  const tag=(x,y,w,str,c=jade,fg=paper)=>b(x-w/2,y-13,w,26,c,7)+t(x,y+5,str,fg,14);
  const track=(i,v,lo,hi,L=26,U=334,y=178)=>{
    const size=(U-L)/(hi-lo),x=L+(v-lo)*size;
    return l(L,y,U,y,'#bacfd0',6)+l(L,y,x,y,teal,6)+grip(x,y,i,size);
  };
  const arrow=(x,y,u,v,c=blue,w=2)=>l(x,y,u,v,c,w)+at(u,v,p('M2 0L-8 -5V5Z',c),1,Math.atan2(v-y,u-x)*360/circle);
  const toggle=(i,n,labels,y=176)=>r(labels.length,j=>{
    const w=344/labels.length;return tap(i,j,chip(8+w*(j+.5),y,w-6,labels[j],n===j));
  });
  const add=(id,title,prompt,controls,draw)=>lab(id,title,'evidence-879-'+id,prompt,controls,'解释观察结果',draw);

  const bird=(x,y,s=1)=>at(x,y,oval(0,0,21,14,'#fab64b')+d(12,-13,12,gold)+p('M23 -16L32 -11L23 -8Z',clay)+d(15,-17,2,ink)+
    p('M-16 -5Q-6 -11 7 1Q-6 13 -16 -5',orange)+r(2,i=>l(-6+i*13,11,-6+i*13,21,ochre,3)),s);
  const kid=(x,y,s=1)=>at(x,y,r(4,i=>l(i*11-16,5,i*11-19,28,ink,3))+oval(0,2,25,15,paper,ink,1.5)+
    p('M11 0L18 -22L30 -22L26 5Z',paper,ink)+oval(26,-22,13,9,ivory,ink)+d(31,-24,2,ink)+l(20,-25,13,-33,clay,4),s);
  const egg=(x,y,s=1)=>at(x,y,p('M0 -24C18 -23 26 20 0 21C-26 20 -18 -23 0 -24Z',ivory,ochre,1.5)+oval(-7,-7,4,8,paper),s);
  add('science.compare-eggs-birth-first-nurture','出生档案里的第一帧','先遮住第一张，只看照料幼体的画面。再打开第一张，哪份记录能判断出生方式？',
    [C('档案',['小鸡','小羊']),C('第一帧',['遮住','打开']),R('回看帧号',1,3,3)],([k,on,n])=>{
      const caption=k?['产下羊羔','羊羔站起','母羊照料']:['产下鸡蛋','破壳而出','母鸡照料'];
      const fig=field()+r(3,i=>{
        const x=61+i*119;
        return tap(2,i+1,b(x-55,9,110,137,paper,10,n===i+1?jade:shadow,n===i+1?3:1)+
          b(x-49,15,98,95,sky,9)+b(x-49,92,98,18,mint)+
          (i===0&&!on?b(x-49,15,98,95,ocean,9)+t(x,76,'？',gold,36):
          k?(i===2?kid(x-15,54,.78):'')+kid(x+(i===2?17:0),i?84:76,i===2?.55:.82):
            i===0?egg(x,73):i===1?bird(x,70,.8)+p('M'+(x-18)+' 79l12 6l8 -9l14 6q-15 37 -34 -3Z',ivory,ochre):bird(x-17,65,1)+bird(x+23,91,.52))+
          t(x,133,i===0&&!on?'未见记录':caption[i],ink,14));
      })+track(2,n,1,3,61,299);
      return [fig,'第 '+n+' 帧 · '+(!on&&n===1?'这一帧未公开。':caption[n-1]+'。')+(on?(k?'记录直接产下幼体。':'记录先产下卵。'):'照料发生在后面，先找最早的记录。'),
        '小鸡从卵中出来，小羊由母体直接产下。是否照料幼体不能作为区分卵生、胎生的标准。即使第一帧缺失，破壳记录也能支持卵生。'];
    });
  const parts=['卵壳','卵白','卵黄','胚盘'];
  add('science.oviparous-viviparous-and-egg-structure','鸡蛋剖面里的四个区域','拖动剖面边缘，打开观察窗。点右边的区域名，沿标记找到它在图上的位置。',
    [R('打开剖面',0,100,70,'%'),C('观察区域',parts,3)],([n,i])=>{
      const x=21+n*1.86;
      const [u,v]=[[41,70],[69,116],[122,99],[122,62]][i],seen=x>=u;
      const fig=field(mist)+oval(114,91,94,64,'#bd824e',ochre,2)+oval(114,91,87,57,paper)+
        d(122,97,35,gold,orange,2)+oval(122,62,9,4,paper,clay,1.5)+
        (n===100?'':b(x,10,211-x,155,mist,0))+
        (seen?d(u,v,10,'none',purple,3)+l(u+9,v,222,32+39*i,purple,1.6):'')+
        l(x,18,x,158,jade,2)+track(0,n,0,100,21,207)+
        r(4,j=>tap(1,j,chip(285,32+j*39,105,parts[j],i===j)));
      return [fig,seen?'标记指向'+parts[i]+'。'+['它在最外层。','它围在卵黄外面。','这一部分占据较大的圆形区域。','注意卵黄表面的小白点。'][i]:'继续向右打开观察窗，寻找'+parts[i]+'。',
        ['壳能保护内部结构。','卵白提供水和部分营养，还能起缓冲作用。','卵黄贮存着营养物质。','受精卵的胚盘可发育成胚胎。'][i]+'简化剖面没有按真实大小绘制。'];
    });
  const termNames='春分 清明 谷雨 立夏 小满 芒种 夏至 小暑 大暑 立秋 处暑 白露 秋分 寒露 霜降 立冬 小雪 大雪 冬至 小寒 大寒 立春 雨水 惊蛰'.split(' ');
  const rad=n=>n*Math.PI/180;
  function noon(lat,lambda){
    const declination=Math.asin(Math.sin(rad(23.44))*Math.sin(rad(lambda)));
    const elevation=Math.PI/2-Math.abs(rad(lat)-declination);
    return {alt:fmt(elevation*180/Math.PI),shadow:1/Math.tan(elevation),
      length:fmt(24*Math.acos(-Math.tan(rad(lat))*Math.tan(declination))/Math.PI)};
  }
  const sun=(x,y,s=1)=>at(x,y,r(8,i=>at(0,0,l(0,-14,0,-18,orange,2),1,i*45))+d(0,0,10,gold,ochre,1),s);
  add('science.solar-noon-season-same-rod','同一根杆的三次正午','沿日历拖动，比较北纬 40° 地区同一根竖杆在不同节气的正午影长。把参考线停在夏至或冬至。',
    [R('从春分经过的节气数',0,23,6),C('参照日',['夏至','冬至','春分'],1),R('竖杆高度',40,100,80,' cm',5)],([k,ref,height])=>{
      const j=[6,18,0][ref],q=noon(40,15*k),a=noon(40,15*j),H=height*.76;
      const end=73+H*q.shadow,dx=41*Math.cos(rad(q.alt)),dy=41*Math.sin(rad(q.alt));
      const fig=field(sky)+b(0,138,360,62,mint,0)+t(18,149,"南",ink,12)+
        tag(250,22,177,termNames[k]+'　'+q.alt+'°',blue)+l(12,137,340,137,ink)+l(73,137,73,137-H,clay,5)+
        l(73-dx,137-H-dy,end,137,ochre,1.5)+sun(73-dx,137-H-dy,.77)+
        l(73,137,end,137,ocean,6)+d(end,137,4,ocean)+l(73,151,73+H*a.shadow,151,purple,4,'4 4')+
        t(295,81,'北纬 40°',blue)+t(294,103,'杆高 '+height+' cm',ink,13)+track(0,k,0,23);
      return [fig,termNames[k]+'的正午影长约 '+fmt(q.shadow*height)+' cm，紫线所示'+termNames[j]+'约 '+fmt(a.shadow*height)+' cm。',
        '同地、同杆、同为当地正午，太阳高度越大影子越短。这里用地轴倾角约 23.44° 的模型，按节气位置取样，没有模拟同一天早晚的变化。'];
    });

  function toothed(x,y,N,rotation,c,step=1.65){
    const radius=N*step,delta=circle/N;
    // Radius is proportional to the number of teeth. Every tooth has
    // the same circular pitch on the two pitch circles.
    const outline=Array.from({length:N},(_,i)=>[
      [-.50,-1.9],[-.29,-1.9],[-.19,1.9],[.19,1.9],[.29,-1.9]
    ].map(([u,h],j)=>{
      const a=(i+u)*delta;
      return (i===0&&!j?'M':'L')+fmt((radius+h*step)*Math.cos(a),3)+' '+fmt((radius+h*step)*Math.sin(a),3);
    }).join('')).join('')+'Z';
    return at(x,y,p(outline,c,ink,.85)+d(0,0,radius-4.4*step,ivory)+
      r(4,j=>at(0,0,l(0,0,radius-3*step,0,c,4),1,90*j))+
      d(0,0,6,paper,ink)+d(radius-6*step,0,3.7,gold,ink),1,rotation);
  }
  add('science.gear-mesh-direction-sequence','再加一个中间轮会怎样','拨动主动轮的转角，再点上方的橙色按钮改变中间轮数量。数清一共发生了几次外啮合。',
    [R('主动轮转角',0,360,45,'°',5),C('中间轮',['不装','装一个','装两个'],1),C('主动轮方向',['顺时针','逆时针'])],([a,n,j])=>{
      const count=2+n,step=1.64,N=22,base=180-N*step*(count-1),dir=j?-1:1,final=dir*(count%2?1:-1);
      const fig=field()+tag(80,20,134,'输入 '+a+'°',blue)+tag(280,20,136,'外啮合 '+(n+1)+' 次',jade)+
        r(count,i=>{
          const x=base+2*step*N*i,sign=i%2?-dir:dir;
          return toothed(x,85,N,sign*a+(i%2?180/N:0),i===0?blue:i===count-1?jade:orange,step)+
            t(x,145,sign>0?'顺时针':'逆时针',i===0?blue:ink,13);
        })+tap(1,(n+1)%3,tag(180,20,48,n+' ↻',ochre))+track(0,a,0,360);
      return [fig,'相邻外齿轮的转向相反。输出轮现在是'+(final>0?'顺时针':'逆时针')+'方向，和输入轮'+(final===dir?'相同。':'相反。'),
        '每增加一次外啮合，转向就反转一次。这里所有齿轮同样大，黄色标记用来追踪轮子转过的位置。'];
    });
  add('science.gear-drive-speed-count-mesh','把经过接触点的齿数对齐','拨动蓝轮，观察金色标记。保持输入圈数不变，换小轮的齿数。链传动与直接外啮合的输出方向相同吗？',
    [R('主动轮转角',0,720,360,'°',15),C('小轮齿数',['12 齿','18 齿','24 齿']),C('传动方式',['链条','外啮合'])],([a,j,mesh])=>{
      const N=36,M=[12,18,24][j],step=1.46,R=N*step,h=M*step,x=101,y=92,u=mesh?x+R+h:259;
      const angle=a*N/M,theta=Math.acos((R-h)/(u-x)),cs=Math.cos(theta),sn=Math.sin(theta);
      const chain=mesh?'':r(2,i=>{
        const k=i?1:-1;
        const from=x+cs*R,fy=y+sn*R*k,to=u+cs*h,ty=y+sn*h*k;
        const pitch=circle*step,phase=((i?-1:1)*a*N/360%1+1)%1,len=Math.hypot(to-from,ty-fy);
        return l(from,fy,to,ty,ocean,4)+r(Math.ceil(len/pitch),j=>{
          const q=(phase+j)*pitch/len;
          return q>=1?'':d(from+(to-from)*q,fy+(ty-fy)*q,1.8,gold);
        });
      })+p('M'+(x+R*cs)+' '+(y-R*sn)+'A'+R+' '+R+' 0 1 0 '+(x+R*cs)+' '+(y+R*sn),'none',ocean,4)+
        p('M'+(u+h*cs)+' '+(y-h*sn)+'A'+h+' '+h+' 0 0 1 '+(u+h*cs)+' '+(y+h*sn),'none',ocean,4);
      return [field()+tag(93,19,138,'36 齿 · '+fmt(a/360,2)+' 圈',blue)+
        tap(1,(j+1)%3,tag(266,19,149,M+' 齿 · '+fmt(angle/360,2)+' 圈'))+
        toothed(x,y,N,a,blue,step)+toothed(u,y,M,mesh?180/M-angle:angle,jade,step)+chain+
        (mesh?t(287,97,'转向相反',clay):t(185,99,'同向',ink,13))+track(0,a,0,720),
        '不打滑时，主动轮经过 '+fmt(a/360*N,2)+' 个齿距，小轮转角 '+fmt(angle,1)+'°，约 '+fmt(angle/360,2)+' 圈。',
        '同一时段，经过的齿距数相同。用主动轮圈数乘 36，再除以小轮齿数。外啮合时两轮反向，图示不交叉的链条带动两轮同向。'];
    });
  add('science.solar-terms-and-seasonal-cycle','从公转位置读一年里的昼长','点轨道上的节气位置，观察北半球和南半球的白昼。把纬度调到赤道，看看年内差距。',
    [R('从春分经过的节气数',0,23,6),R('距赤道的纬度',0,60,40,'°')],([k,lat])=>{
      const a=k*15;
      const year=at(89,88,d(0,0,69,paper,shadow,2)+sun(0,0,1.3)+r(24,i=>tap(0,i,at(0,0,
        d(63,0,11,'transparent')+d(63,0,i===k?9:i%6===0?5:2.7,i===k?blue:i%6===0?clay:jade)+
        (i===k?at(63,0,l(-5,10,5,-10,ink,2.4),1,i*15):''),1,-i*15))));
      const hours=[noon(lat,a).length,noon(-lat,a).length];
      return [field()+year+tag(253,23,157,termNames[k]+' · '+a+'°',blue)+r(2,i=>{
        const y=67+i*58;
        return t(257,y-9,(i?'南':'北')+'纬 '+lat+'° · '+hours[i]+' 时',ink,14)+b(181,y,151,20,ocean)+
          b(181,y,151*hours[i]/24,20,gold);
      })+track(0,k,0,23),
        '黄色为白昼。北侧约 '+hours[0]+' 小时，南侧约 '+hours[1]+' 小时，差约 '+fmt(Math.abs(hours[0]-hours[1]))+' 小时。',
        '二十四节气以太阳黄经每隔 15° 划分。图以公转位置为索引，忽略大气折射与太阳视直径。南北半球的昼长变化相反，节气不能直接代替当地农时记录。'];
    });

  add('science.compare-invention-inspiration-with-test','弯钩的灵感和拉开记录','把两个截面靠近，观察小钩能不能挂住线圈。再查在同样条件下的三次课堂记录。',
    [R('靠近程度',0,100,70,'%'),C('端部',['弯钩','直杆']),C('记录',['看结构','打开记录'])],([a,k,show])=>{
      const y=60+a*.35,ok=!k&&a>=65;
      return [field()+tag(91,21,157,'果实表面 · 原型',olive)+at(91,91,
        r(14,i=>at(0,0,p('M0 -24V-48Q0 -57 7 -50','none',forest,3),1,i*360/14))+d(0,0,34,'#93b95a')+
        r(12,i=>d(-20+(i*23)%37,-19+(i*19)%41,3.7,olive)))+
        tag(263,21,155,show?'同样宽度和压力':'织带 · 设计',blue)+
        (show?r(3,i=>{
          const val=(k?[1,2,1]:[7,8,6])[i],y=59+i*35;
          return t(207,y+5,'第'+(i+1)+'次',ink,13)+b(237,y-10,val*9,20,k?clay:teal,4)+t(329,y+5,val+' N',ink,13);
        }):b(183,y-22,157,9,blue)+b(183,136,157,9,clay)+r(4,i=>at(204+38*i,0,
          p('M-13 136Q-13 93 0 93T13 136','none',clay,4)+p('M0 '+(y-15)+'v26'+(k?'':'q0 16 11 7q6 -7 0 -11'),'none',blue,4))))+
        track(0,a,0,100),
        show?'示例中，'+(k?'直杆三次为 1、2、1 N。':'弯钩三次为 7、8、6 N。'):(ok?'小钩伸入线圈，可能钩挂。':'观察端部和线圈是否能相扣。'),
        '自然结构可启发设计。要判断扣合效果，需控制宽度、接触压力等，比较多次测得的拉开力。图示结构不能推出拉力数值。'];
    });
  const stock=(labelA,labelB,a,bv,cap,selected)=>r(2,j=>{
    const x=20,y=37+j*65,q=j?bv:a,col=j?olive:blue;
    return t(x,y,j?labelB:labelA,ink,14,'start')+
      t(333,y,(j?bv:a)+' 人',ink,14,'end')+b(20,y+11,310,23,shadow)+b(20,y+11,310*q/cap,23,col)+
      (selected?l(20+310*Math.min(a,bv)/cap,y+6,20+310*Math.min(a,bv)/cap,y+40,clay,3):'');
  });
  add('science.local-population-capacity-by-limiting-resource','岛上两种资源能支持多少人','拖动用水指标。水和粮食都要满足，每年可用水 9 万立方米。改变粮食供应，比较人数上限。',
    [R('人均年用水',20,60,30,' m³'),R('粮食可供人数',1000,4500,2500,' 人',100)],([q,k])=>{
      const n=Math.floor(90000/q);
      return [field()+stock('可用水量','粮食供应',n,k,4500,true)+track(0,q,20,60),
        '水最多够 '+n+' 人，粮食够 '+k+' 人，两项同时满足的上限为 '+Math.min(n,k)+' 人。',
        '人数按整人向下取整。两项资源须同时满足，所以取较小值。此处假设没有外部补给，水量已扣除生态保留量，只计算这两个条件。'];
    });
  add('science.r853.009','新增的水让哪一项变得紧张','保留左端原有的三十份水，逐步添加蓝条。看看哪一刻继续加水也不能再增加可供人数。',
    [R('新增水可供人数',0,40,25,' 人'),R('食物可供人数',20,65,40,' 人')],([a,y])=>{
      const available=Math.min(a+30,y),added=available-Math.min(30,y);
      return [field()+stock('原有水与新增水','食物',a+30,y,70,true)+l(153,49,153,69,paper,3)+track(0,a,0,40),
        '现在最多供 '+available+' 人，比原来多 '+added+' 人。'+(y===a+30?'两项恰好用足。':y<a+30?'食物成为限制条件。':'受水量限制。'),
        '可供人数从较短的条上读。水量增加到超过食物所能支持的人数后，再增加水也不会增加此模型中的人数上限。'];
    });
  add('science.junior-exposure-measure','走廊记录缺了哪一段','把观察区间拖到课间所在的位置。每一小格代表一分钟，叠加同地点的读数后再看两次记录是否可比。',
    [R('起始分钟',0,8,4),R('观察时长',2,8,4,' 分钟'),C('证据',['只有时间','叠加读数'])],([start,dt,k])=>{
      const db=[54,52,51,55,70,72,71,74,68,66,58,55,57,56,53,51];
      const fig=field()+tag(97,21,164,'走廊 · 模拟记录',blue)+t(268,25,start+' 至 '+(start+dt)+' 分',ink)+
        b(19+start*20,39,dt*20,107,ivory,4,ochre,1.5)+r(db.length,i=>{
          const active=i>=start&&i<start+dt,h=k?(db[i]-45)*3:15;
          return b(22+i*20,134-h,14,h,active?blue:shadow,3)+t(29+i*20,151,i+1,ink,10);
        })+track(0,start,0,8,19,179)+t(276,183,k?'纵轴从 45 dB 起':'读数未显示',ink,12);
      const row=db.slice(start,start+dt);
      return [fig,k?'选中 '+dt+' 分钟，示例读数范围 '+Math.min(...row)+' 至 '+Math.max(...row)+' dB。':'只知道在场 '+dt+' 分钟。',
        '记录应把地点、声音读数和在场时段对应起来。比较改善前后还要核对测点、时段和其他条件。这里显示极值，不计算噪声剂量或安全阈值。'];
    });
  add('science.r853.008','用两块面积读分时累计量','拖动两段的分界线。横向表示经过时间，纵向表示每小时内保持不变的示例读数。',
    [R('第一段时长',1,3,1,' 小时'),R('总时长',3,5,3,' 小时'),R('前段读数',1,10,8),R('后段读数',1,10,4)],([a,n,q,h])=>{
      const x=44+55*a,w=55*(n-a);
      const fig=field()+r(11,j=>l(44,140-10*j,319,140-10*j,shadow,1)+
        (j%2===0?t(25,144-10*j,j,ink,11):''))+
        b(44,140-10*q,x-44,10*q,blue,0)+(w?b(x,140-10*h,w,10*h,teal,0):'')+
        r(6,j=>t(44+55*j,157,j,ink,11))+tag(92,19,138,a+' × '+q+' = '+a*q,blue)+
        tag(260,19,144,(n-a)+' × '+h+' = '+(n-a)*h,jade)+track(0,a,1,3,99,209)+t(299,184,'小时',ink,13);
      return [fig,'模拟累计量为 '+a*q+' + '+(n-a)*h+' = '+(a*q+(n-a)*h)+' 读数单位·小时。',
        '分段读数与各段持续时间分别相乘再求和。读数本身相加会丢失持续时间。本例使用可按时间累积的线性量。'];
    });

  // Classroom records only. No real names, doses or personal information.
  add('science.hygiene-classroom-paper-scenario','午餐前还少哪一步','指针经过共用区、洗手处和用餐处。调换两站的位置，再看用餐前最后经过哪里。',
    [R('路线进度',0,100,65,'%'),C('安排',['先归还棋子','先到洗手处','跳过洗手处'])],([n,k])=>{
      const order=[[0,1,2],[1,0,2],[0,3,2]][k],names=['归还棋子','洗净双手','准备午餐','经过空位'];
      const panel=(type,x)=>at(x,72,b(-51,-62,102,109,paper,9)+
        (type===0?r(4,i=>r(4,j=>b(-32+i*16,-48+j*16,16,16,(i+j)%2?shadow:ivory,0)))+
          r(3,i=>d(i*16-24,i*16-40,6,i===1?ocean:clay)):type===1?
          p('M-24 -44H4Q14 -44 14 -33V-27','none',blue,9)+l(-31,-50,-31,-36,ink,6)+
          r(3,i=>d(14,-18+10*i,3,water))+p('M-30 4H30Q20 23 0 23T-30 4',sky,blue):
          type===2?oval(0,-24,31,12,paper,blue)+p('M-31 -23Q0 30 31 -23Z',blue)+
          l(-21,-41,19,-13,ochre,3):l(-23,-11,23,-11,shadow,3,'2 5'))+t(0,38,names[type],ink,14));
      return [field()+r(3,i=>panel(order[i],62+118*i))+l(62,140,298,140,shadow,6)+
        person(62+n*2.36,150,jade,.46)+track(0,n,0,100,62,298,179),
        '路线中，午餐前一站是“'+names[order[1]]+'”。'+(n===100?'已到用餐处。':'小人还在路上。'),
        k===0?'这一路线把洗手安排在归还共用棋子之后、用餐之前。':'再次接触共用物品或漏过洗手处，都要重新核对餐前洗手的安排。'];
    });
  add('science.junior-transmission-prevention-match','校园防护记录的三个观察位置','点选示意图中的记录位置，再切换学校提示。判断这条措施主要作用在哪里。',
    [C('观察位置',['源头附近','共享空间','易感者']),C('学校提示',['咳嗽礼仪','开窗通风','流感疫苗'])],([k,q])=>{
      const fig=field(sky)+b(16,17,328,123,paper,10)+b(149,24,62,63,sky,2,blue,3)+
        (q===1?p('M149 24L130 35V99L149 87Z',mint,blue,2)+r(3,i=>arrow(212,42+14*i,124,42+14*i,teal)):
          l(179,24,179,87,blue)+l(149,54,211,54,blue))+
        person(65,114,clay,1.7)+person(295,114,blue,1.7)+
        (q===0?b(76,57,16,18,ivory,2,ochre)+l(63,86,82,69,clay,7):q===2?
          p('M307 69L323 74Q324 94 307 100Q290 94 291 74Z',jade)+p('M300 82L306 88L316 78','none',paper,3):'')+
        r(3,i=>tap(0,i,b(24+i*110,20,92,104,'transparent',9,k===i?ochre:'none',3)))+
        toggle(0,k,['源头附近','共享空间','易感者'],169);
      return [fig,'你选了'+['源头附近','共享空间','易感者'][k]+'。'+(k===q?'和提示的主要作用位置相符。':'再看提示本身。'),
        ['咳嗽礼仪有助于减少呼吸道分泌物散播。','通风针对共享空间的空气。','流感疫苗帮助接种者建立针对流感的免疫保护。'][q]+'本图只作分类，不表示实际防护效果大小。'];
    });
  const bottle=(x,y,c,word)=>at(x,y,b(-14,-53,28,11,ocean)+b(-22,-43,44,61,c,10)+
    b(-19,-23,38,27,paper,4)+t(0,-5,word,ink,12));
  add('science.household-hazards-identify-prevent-and-report','从柜门标签找错放的瓶子','只看颜色可以判断内容吗？翻开标签，切换柜子和包装方式，找出记录中仍不能辨认的物品。',
    [C('标签',['只看颜色','查看文字']),C('收纳',['与饮品混放','分柜存放']),C('容器',['原包装','无标签的瓶子'])],([see,separate,blank])=>{
      const fig=field(mist)+r(2,i=>b(10+i*175,10,165,129,paper,9,ochre,2)+
        tag(92+i*175,30,138,i?'清洁用品区':'饮品区',i?blue:olive))+
        bottle(56,111,water,see?'水':'？')+
        bottle(separate?268:130,111,water,see&&!blank?'清洁剂':'？')+toggle(0,see,['只看颜色','查看文字']);
      return [fig,!see?'两瓶外观接近，还不能据此辨别。':blank?'另一瓶无标签，无法凭摆放位置确定内容。':separate?'包装文字清楚，饮品和清洁用品已分柜。':'饮品旁边出现了清洁用品。',
        '保留原包装和标签，把家用清洁用品与食品饮料分开，交给成人妥善收纳。遇到不明物品不试闻、不尝试。'];
    });
  add('science.junior-safe-emergency-hand-off','从岸边地标拼出求助信息','只看纸上模拟图。依次点选地标、相对位置和所见情况，检查信息能否帮助专业人员辨认地点。',
    [C('大地点',['只说河边','说出公园名']),C('具体位置',['未说明','东侧红桥旁']),C('发生什么',['未说明','报告有人落水'])],([a,j,k])=>{
      const fig=field(mint)+p('M-5 63Q104 15 172 73T370 91V146Q270 179 172 127T-5 118Z',water)+
        r(6,i=>tree(22+60*i,33+15*(i%2),.62))+
        b(240,48,31,121,clay,4)+r(10,i=>l(241,55+i*12,270,55+i*12,ivory,2))+
        tap(0,1,chip(107,36,130,'青禾公园',!!a))+tap(1,1,chip(287,44,108,'东侧红桥',!!j))+
        tap(2,1,d(216,108,15,k?gold:paper,coral,3)+t(216,114,'!',ink,16))+
        tag(132,177,228,'已交代 '+(a+j+k)+' / 3 项',ocean)+t(306,183,'虚构地图',ink,12);
      return [fig,(a?'青禾公园':'河边')+(j?'东侧红桥旁':'，位置待补')+'，'+(k?'有人落水。':'情况待补。'),
        '真实紧急情况应立即求助，不等填完表格。留在安全处，呼喊成人并向当地紧急救援服务报告位置和所见情况，听从指引。未受救援训练不要下水。'];
    });
  add('science.junior-medicine-label-check','把商品名和有效成分对齐','两盒都是虚构标签。用横向对读尺核查同一栏，看看仅凭商品名能知道什么。',
    [R('对读栏',1,3,1),C('乙盒记录',['成分相同','成分不同','成分栏缺失'])],([n,j])=>{
      const fig=field()+r(2,i=>b(18+171*i,11,153,140,paper,10)+tag(94+171*i,32,126,i?'乙盒 · 样图':'甲盒 · 样图',i?blue:jade)+
        r(3,k=>tap(0,k+1,t(94+171*i,71+k*33,[i?'品名乙':'品名甲','成分 '+(i?['甲','乙','待核'][j]:'甲'),'虚构记录'][k],ink,15))))+
        b(26,50+(n-1)*33,307,28,'none',4,orange,2.8)+track(0,n,1,3);
      return [fig,['商品名不同。看看第二栏。',['两盒标示相同的有效成分。','有效成分文字不同。','乙盒缺少可核对的成分记录。'][j],'这些是模拟标签，不是用药建议。'][n-1],
        '名称不同也可能有重复成分，成分不同也不能据此判断可以合用。实际问题请让监护人带完整说明书向医生或药师核实。'];
    });

  const leaf=(x,y,s,a,c)=>at(x,y,p('M0 0Q-33 -18 0 -53Q33 -18 0 0Z',c,forest,1.4)+l(0,-46,0,0,paper,1.5),s,a);
  add('science.junior-bud-to-shoot','打开叶芽，沿颜色追到新梢','拖动连续观察的进度。点幼叶和芽轴，观察哪一处逐渐展开，哪一段变长。',
    [R('示意进度',0,100,38,'%'),C('追踪部位',['幼叶','芽轴'])],([n,k])=>{
      const f=n/100,H=32+67*f;
      const draw=(x,size,h,v)=>at(x,147,
        tap(1,1,l(0,0,0,-h,k?clay:forest,9)+l(0,0,0,-h,k?orange:olive,4))+
        tap(1,0,r(4,j=>leaf(0,-h*(.2+.21*j),(.45+.32*v)*(1.24-j*.13),
          (j%2?1:-1)*(18+51*v),k?'#c8dda4':jade)))+
        d(0,-h,6,olive)+l(-28,0,28,0,ochre,4),size);
      return [field(mist)+tag(82,21,118,'起点 · 叶芽',forest)+draw(82,1.25,41,0)+arrow(142,96,192,96,clay)+
        draw(263,1,H,f)+t(263,20,k?'芽轴 → 茎':'幼叶 → 叶',ink)+track(0,n,0,100),
        k?'橙色轴段从芽内向上延长。':'深绿色幼叶从靠近芽轴到逐渐向外展开。',
        '叶芽中的幼叶发育成叶，芽轴伸长形成茎。位置与颜色帮助追踪同一结构，进度没有对应实际天数。'];
    });
  add('science.r853.007','跟住同一对叶之间的一段茎','对齐两个时点的标记。移动下方的节和上方的节，比较整株移动与节间伸长。',
    [R('下节位置',1,6,3,' mm'),R('两节间距',2,9,6,' mm')],([base,h])=>{
      const y=n=>153-n*8;
      const fig=field()+r(2,i=>{
        const x=95+i*169,u=i?base:3,len=i?h:4;
        return t(x,19,i?'后一次':'原来',ink)+l(x,153,x,28,jade,5)+
          r(16,k=>l(x-49,y(k),x-43+(k%5?0:6),y(k),blue,1.5)+
            (k%5?'':t(x-65,y(k)+4,k,blue,11)))+
          r(2,k=>leaf(x,y(u+len*k),.64,k?71:-71,olive)+d(x,y(u+len*k),5,clay))+
          l(x+52,y(u),x+52,y(u+len),clay,2)+
          r(2,k=>l(x+45,y(u+len*k),x+59,y(u+len*k),clay,2))+
          t(x+31,y(u+len/2)+5,len,clay,14);
      })+track(1,h,2,9);
      return [fig,'原来 4 mm，现在 '+h+' mm，记录差值为 '+(h-4)+' mm。',
        h<4?'读数比原来小。先核对标记是否对应、刻度是否一致，再说明原因。':'比较两次间距。两个位置一起平移不改变间距，上端读数本身不能代表节间伸长量。'];
    });
  const bead=(x,y,type)=>d(x,y,12,type?clay:blue,paper,2)+t(x,y+5,type?'B':'A',paper,13);
  add('science.rebuild-particle-groups-with-conserved-atoms','追踪同一组原子怎样换伙伴','蓝色代表 A，红色代表 B。拖动分组进度，再把第二个 B₂ 放进来。多出的原子去了哪里？',
    [R('分组进度',0,100,50,'%'),C('输入记录',['1 个 B₂','2 个 B₂'])],([n,k])=>{
      const f=n/100;
      const fig=field()+tag(78,20,124,'2 个 AB',blue)+tag(262,20,151,(k+1)+' 个 B₂',clay)+
        r(2,i=>{
          const y=65+63*i;
          return l(52,y,86,y,ocean,3)+(n===100?l(86,y,118,y,ocean,3):'')+
            bead(52,y,1)+bead(86,y,0)+bead(226+(118-226)*f,79+35*i+(y-79-35*i)*f,1);
        })+(n===0?l(226,91,226,102,clay):'')+(k?l(297,91,297,102,clay)+bead(297,79,1)+bead(297,114,1):'')+track(0,n,0,100);
      return [fig,'始终有 2 个 A 原子、'+(4+k*2)+' 个 B 原子。'+(n===100?'形成 2 个 AB₂，余下 '+k+' 个 B₂。':'继续追踪原来的两个 B 原子。'),
        '两组 AB 共需要再分到两个 B 原子才能各成 AB₂。原子种类和总数守恒。中间画面只为清点和配对，不表示反应的真实轨迹。'];
    });

  add('science.instrument-showcase-and-evaluation','展演换场留出了几分钟','先看两场的时间条。把后场往后挪，给上一组收整和下一组就位留出时间，再加上同伴反馈。',
    [R('乙组开始',4,12,7,' 分'),R('换场需要',1,5,3,' 分'),C('同伴记录',['只看原表','换场多用一分钟'])],([start,dt,extra])=>{
      const end=5+dt+extra,lag=start-end;
      return [field()+r(16,i=>l(47+i*19,21,47+i*19,129,shadow,1)+
        (i%2?'':t(47+i*19,146,i,ink,11)))+
        ['甲组','换场','乙组'].map((k,i)=>t(24,47+i*35,k,ink,13)+
          b(47+[0,5,start][i]*19,28+i*35,[5,dt+extra,3][i]*19,25,[blue,orange,jade][i])).join('')+
        l(47+end*19,54,47+end*19,133,clay,2,'4 4')+track(0,start,4,12,123,275)+t(47,182,'分钟',ink),
        '甲组第 5 分钟结束。换场至第 '+end+' 分钟。'+(lag<0?'乙组原定时间早了 '+(-lag)+' 分钟。':'乙组开始前还余 '+lag+' 分钟。'),
        '先有可核对的排练记录，再考虑延后下一组或调整换场分工。此图只编排时间，不播放作品。'];
    });
  add('science.rocks-observe-grain-texture','同一块深色岩石，换倍率看','移过观察窗，比较视野中能辨认的颗粒和条带。把倍率复原后再比较另一块。',
    [R('观察窗位置',0,100,45,'%'),C('岩石切面',['甲','乙']),C('视野',['原视野','局部放大'],1)],([a,k,z])=>{
      const x0=a/100;
      const view=()=>{
        const h=k?7:15;
        let fig=b(0,19,157,125,'#48626a',6);
        for(let i=0;i<300;i++){
          const x=151*((i*.754877666+Math.sin(i*47)*.04+1)%1),y=117*((i*.569840296+Math.cos(i*13)*.04+1)%1);
          const s=(.15+(i%5)*.027)*h;
          if(x<s+2||y<s+2||x>150-s||y>116-s)continue;
          fig+=at(3+x,23+y,p('M-4 -2L-1 -4L4 -1L3 3L-3 4Z',['#2f4544','#849495','#aca99f','#3b5351'][i%4]),s/4,i%10*17);
        }
        return fig;
      };
      // Render one specimen, then clip a magnified copy of the same
      // original coordinates in a second viewport.
      const width=z?61:157,height=125*width/157,left=(157-width)*x0;
      const rock=view()+(k?r(3,i=>l(4,52+i*31,153,27+i*31,'#c0b59e',3)):'');
      const crop='<svg style="width:157px;height:125px" x="191" y="19" width="157" height="125" viewBox="'+left+' '+(19+(125-height)/2)+' '+width+' '+height+'" overflow="hidden">'+rock+'</svg>';
      const fig=field()+at(12,0,rock)+crop+b(12+left,19+(125-height)/2,width,height,'none',1,gold,2)+track(0,a,0,100);
      return [fig,z?'局部约放大 2.6 倍。'+(k?'可追踪斜向条带，颗粒较细。':'颗粒较粗，未见同样的条带。'):'并列原视野，先观察颜色和纹理。放大后可平移观察窗。',
        '两块的底色相近，需要对齐倍率再比较粒径和层状特征。这里是合成示意，不能据此确定实际岩石名称。'];
    });
  add('science.food-nutrient-indicator-test-evidence','把原色、处理后与参照放在一起','并排查看老师提供的记录。对齐参照列，再判断只写“颜色深”会遗漏哪些证据。',
    [C('样品',['原色很深','记录有差别']),C('参照',['未附','已知与空白']),C('原色',['遮住','打开'])],([k,on,base])=>{
      const shades=['#f0ce83','#515997','#443f57'];
      return [field()+r(4,i=>{
        const x=47+i*89,show=i<2?on:i===2?base:true;
        return b(x-40,20,80,122,paper,8)+d(x,70,28,show?shades[[1,0,k?0:2,k?1:2][i]]:shadow,ocean,1)+
          (show?'':t(x,77,'?',blue,23))+t(x,125,['已知记录','空白','原色','处理后'][i],ink,13);
      })+toggle(1,on,['不看参照','找回参照']),
        on&&base?(k?'处理后和已知记录更接近，和原色、空白有差异。':'原色与处理后的深色接近，不能只看深浅。'):'先找齐对照与样品原色，再判断变化。',
        '色块只代表已有课堂记录。要比较同一条件下未知样品、未处理的自身原色、空白与已知记录，还要考虑颜色干扰。'];
    });

  const tracer=(cx,cy,rx,ry,u)=>[cx-rx*Math.cos(circle*u),cy-ry*Math.sin(circle*u)];
  const waterbox=(x,y,w,h,filled)=>b(x,y,w,h,filled?sky:water,5,ocean,2);
  add('science.water-convection-current','对换上下两层，看示踪点是否越界','拖动回放，对照两杯水的初始上下位置。用虚线作中界，找出原来在下层的点。',
    [R('示意进度',0,100,62,'%'),C('上层',['较暖','较凉'],1),C('追踪',['下层点','上下两点'])],([a,k,both])=>{
      const y=92,dy=k?39*Math.cos(Math.PI*a/100):39-a*.035;
      const fig=field()+waterbox(46,14,166,149,true)+
        r(10,i=>{
          const f=(i+.5)/10;
          return r(2,j=>{
            const h=(k?52*Math.cos(a/100*Math.PI):52)*(j?1:-1);
            return d(60+i*15,y+(.2+f*.7)*h,6,(k===j)?orange:blue);
          });
        })+l(51,y,207,y,ink,1.6,'4 4')+
        d(98+18*Math.sin(Math.PI*a/100),y+dy,9,gold,ink,2)+
        (both?d(159-18*Math.sin(Math.PI*a/100),y-dy,9,paper,ink,2):'')+
        tag(284,38,108,'初始位置',ocean)+b(239,57,90,40,k?blue:clay)+b(239,97,90,40,k?clay:blue)+
        t(284,82,k?'凉':'暖',paper)+t(284,121,k?'暖':'凉',paper)+track(0,a,0,100);
      return [fig,'黄色点来自下层，目前'+(Math.abs(dy)<.01?'正到达中界。':dy<0?'已进入上层。':'仍在下层。'),
        '在常见室温附近，较暖的水密度较小。暖水在下时更易出现上下换位，暖水在上时分层较稳定。图示用代表点说明趋势，不描述整杯完全互换。'];
    });
  add('science.r853.005','同一个示踪点只会上升吗','拖动时间，让黄点沿闭合箭头运动。再打开五帧前的标记，对照高度变化。',
    [R('回放帧',5,45,22),C('参照点',['只看现在','五帧前'],1)],([n,on])=>{
      const pos=k=>tracer(152,88,104,57,k/40);
      const [x,y]=pos(n),[u,v]=pos(n-5),[nx,ny]=pos(n+.5),direction=Math.cos(circle*n/40);
      return [field()+waterbox(16,11,270,152,true)+oval(152,88,104,57,'none',blue,2)+
        r(4,i=>arrow(...pos(10*i-1),...pos(10*i+1),blue))+
        (on?d(u,v,8,paper,ink,1.5)+l(x,y,u,v,ink,1,'4 3'):'')+
        d(x,y,9,gold,ink)+arrow(x,y,x+3*(nx-x),y+3*(ny-y),clay)+
        t(319,56,'黄点',ink)+t(319,93,Math.abs(direction)<.001?'水平':direction>0?'向上':'向下',clay)+
        b(25,153,57,7,orange)+track(0,n,5,45),
        '读第 '+n+' 帧。'+(!on?'可打开五帧前的位置。':'相对五帧前，黄点'+(v>y?'位置较高。':'位置较低。')),
        '左侧向上，右侧向下。黄点瞬时运动方向与两帧之间的净高度差回答不同问题。轨迹是简化的环流示例。'];
    });
  add('science.mars-environment-and-settlement-plan','火星着陆器能只靠同一把伞吗','先把两个环境的数值放到同一量表，再改变伞的面积，看同速条件下的阻力指标。',
    [R('相对伞面积',1,8,3,' 倍'),C('参照环境',['地球','稀薄大气示意'],1),C('方案',['降落伞','另列减速需求'])],([a,k,extra])=>{
      const ratio=k ? .02 : 1,force=ratio*a,radius=21+6*a;
      const fig=field(k?'#f8e5d2':sky)+p('M0 135L50 116L98 144L175 130L219 143L307 120L360 136V165H0Z',k?'#cb7956':olive)+
        at(100,60,p('M-'+radius+' 0Q0 -81 '+radius+' 0Z',ivory,clay,2)+
        r(3,i=>l((i-1)*radius,0,0,46,ink,1.4))+b(-18,43,36,19,blue)+l(-8,61,-15,70,ink)+l(8,61,15,70,ink))+
        tag(259,31,159,'相对密度 '+ratio,blue)+t(257,66,'阻力指标 '+fmt(force,2),ink)+
        b(186,83,145,16,paper)+b(186,83,145*force/8,16,teal)+
        (extra?tag(260,127,159,'另评估减速方案',ocean):'')+track(0,a,1,8);
      return [fig,'假定速度与阻力系数相同，阻力指标为 '+ratio+' × '+a+' = '+fmt(force,2)+'。',
        '火星大气比地球稀薄。图中 0.02 是课堂假设，用来理解密度与面积的作用。真实着陆还要评估速度、重力、地形及其他减速方式，不能据此判断能否安全着陆。'];
    });

  add('pe.pause-name-a-feeling-and-reset-a-team-task','最后一球由谁接','黄点表示实际接球的人。给小组一次暂停，先听双方的想法，再看新约定是否真的执行。',
    [R('回放轮数',1,6,3),C('约定',['沿用原安排','暂停后约定轮换']),C('第二轮以后',['按原安排','落实新约定'])],([n,j,k])=>{
      const alt=j&&k,owner=i=>alt?i%2:0;
      const fig=field()+b(14,10,332,138,paper,9)+r(2,i=>person(42,66+i*59,i?blue:jade)+
        t(74,51+i*58,i?'乙':'甲',ink))+r(6,i=>tap(0,i+1,b(92+i*42,19,35,113,i<n?mint:snow,7)+
          (i<n?d(109+i*42,45+owner(i)*58,10,gold,ochre,1.6):'')+t(109+i*42,145,i+1,ink,11)))+track(0,n,1,6,109,319);
      const second=alt?Math.floor(n/2):0;
      return [fig,'前 '+n+' 轮，甲接了 '+(n-second)+' 次，乙接了 '+second+' 次。',
        !j?'先暂停，听双方说出具体感受，一起商量下一轮怎么分工。':!k?'已有轮换约定，记录中却仍是同一个人接球。下一轮按约定试一试。':'核对两人是否都得到机会，再让两人说说调整后的感受。'];
    });
  add('practice.primary-values','讲解牌管的是哪一段','拖动小组经过三个展区。查看每处的活动与提示牌，再决定用什么声音。',
    [R('走到第几站',1,3,2),C('交流方式',['正常讨论','轻声交流'])],([v,j])=>{
      const names=['讨论区','讲解中','体验区'];
      return [field()+r(3,i=>tap(0,i+1,b(12+i*115,10,106,130,i===v-1?ivory:paper,9,i===v-1?ochre:shadow,2)+
        t(65+i*115,34,names[i],ink)+b(39+i*115,48,52,38,sky,5)+
        (i===1?person(66+i*115,88,blue,.95):d(65+i*115,67,12,i?orange:olive))+
        t(65+i*115,118,i===1?'请轻声交流':'共同探讨',i===1?clay:jade,13)))+
        person(29+(v-1)*115,96,jade,.68)+r(j?1:3,i=>l(42+i*5+115*(v-1),68-i*3,42+i*5+115*(v-1),78+i*3,orange,2))+
        track(0,v,1,3,65,295),
        names[v-1]+'，'+(v===2?(j?'小组降低了音量。':'留意讲解牌。'):'这里可以一起讨论。'),
        '描述当时所在的区域和实际做法。在讲解时轻声交流，能让其他人听清讲解，别把局部要求扩大到全部活动。'];
    });
  add('practice.primary-responsibility','下一组收到几支彩笔','点彩笔让它和前面的几支一起归位，交接之前再数一数。试着只交盒子，不说明缺少哪一支。',
    [R('已归位',0,6,4,' 支'),C('交接记录',['未写','按颜色登记'])],([n,k])=>{
      const colors=[clay,orange,'#dcaa25',jade,blue,purple],names=['红','橙','黄','绿','蓝','紫'];
      return [field()+b(13,14,333,80,ivory,11,ochre)+r(6,i=>{
        const x=i*53+46;
        return tap(0,i+1,b(x-15,21,30,65,paper,7)+at(x,i<n?25:101,b(-7,0,14,46,colors[i],4)+b(-8,0,16,12,ocean,3))+
          (k?t(x,84,names[i],ink,11):''));
      })+track(0,n,0,6),
        '盒内 '+n+' 支。'+(k?(n===6?'颜色齐全。':'待归位的有'+names.slice(n).join('、')+'。'):'还没有交接记录。'),
        '按约定归位、清点，再和下一组核实收到的情况。只有递交动作不能证明用品已齐。'];
    });
  add('practice.primary-creation','陌生人能不能找对盒子','三只外形相同的盒子，目标是找到尺子。先设计标签，再选择一只打开核对。',
    [C('标签',['无标签','相同图标','按物品分开']),C('查看',['先不打开','左盒','中盒','右盒']),C('内容顺序',['原摆放','交换两侧'])],
    ([n,j,k])=>{
      const names=k?['胶带','铅笔','尺子']:['尺子','铅笔','胶带'],i=names.indexOf('尺子');
      const fig=field(mist)+r(3,h=>{
        const x=65+115*h,q=j===h+1;
        return tap(1,h+1,b(x-48,77,96,67,teal,10)+b(x-51,q?18:63,102,20,blue,6)+
          (q?t(x,61,names[h],ink):'')+(n?tag(x,110,76,n===1?'物品':names[h],paper,ink):''));
      })+toggle(1,j,['合上','左','中','右']);
      return [fig,j?'你打开的是'+names[j-1]+'盒。'+(j===i+1?'本次找到了。':'本次没有找到。'):'判断不打开时，标签能不能帮助找到尺子。',
        '目标可以写成“第一次就能拿对尺子”。交换摆放次序，让同伴多试几次，记录第一次拿对的次数，排除记住位置或偶然猜中的影响。'];
    });
  add('practice.junior-responsibility','图书角服务解决了谁的困难','查看一周里同样的十次寻书记录。调整书架指引和服务班次，再核对来求助的人能否自行找到书。',
    [R('有分区提示的书架',0,5,2,' 架'),R('协助班次',0,5,2,' 次')],([s,h])=>{
      const read=j=>s>j%5,help=j=>j<2*h;
      let own=0,assisted=0;
      const fig=field()+r(10,j=>{
        const x=38+j%5*70,y=38+Math.floor(j/5)*65;
        if(read(j))own++;else if(help(j))assisted++;
        return tap(0,j%5+1,b(x-29,y-26,58,55,paper,6)+r(3,i=>b(x-17+i*12,y-17,9,18,read(j)?jade:shadow,2))+
          t(x,y+19,read(j)?'自取':help(j)?'协助':'未找到',read(j)?jade:help(j)?blue:clay,12));
      })+track(0,s,0,5);
      return [fig,'十次记录中，自行找到 '+own+' 次，协助找到 '+assisted+' 次，没找到 '+(10-own-assisted)+' 次。',
        '这里假设每架各查两次，协助覆盖前几次记录。比较相同任务中自行找到的次数，比只记录值班次数更能检验指引有没有用。'];
    });

  add('practice.junior-inquiry','窗口进来的人数能表示拥挤吗','看同一时长内先后进入和离开的人。再把两段记录对齐，比较同一时刻还有多少人在场。',
    [R('第几分钟',1,6,3),C('记录',['只看进入','加上离开'])],([n,k])=>{
      const count=[2*n,Math.min(n,2)],fig=field()+r(2,i=>{
        const y=13+i*75;
        return b(12,y,336,67,paper,8)+tag(60,y+33,76,i?'午间':'课间',i?jade:blue)+
          r(k?count[i]:n*2,j=>person(113+j*16,y+42,i?jade:blue,.58))+t(224,y+60,k?'在场 '+count[i]+' 人':'累计进入 '+n*2+' 人',ink,12);
      })+track(0,n,1,6);
      return [fig,'从空场开始。两段记录都累计进入 '+n*2+' 人。'+(k?'第 '+n+' 分钟末分别在场 '+count[0]+' 人、'+count[1]+' 人。':'离开人数未知。'),
        '在同一场地和一致的时间窗内，按相同方式记录在场人数。这里用模拟记录演示进入总数相同、留在现场的人数仍可能不同。'];
    });
  add('practice.inquiry-question','桌面上的纸屑能回答什么问题','圈定这次观察的两张桌子。改变统计范围，看看哪些问题能用这一张记录回答。',
    [R('观察到第几列',1,6,5),C('问题',['此刻哪桌多','一周每天都多','谁留下的'])],([n,j])=>{
      const totals=[0,0];
      const fig=field()+r(2,k=>{
        const y=10+75*k;
        return t(26,y+36,k?'乙':'甲',ink)+b(50,y,288,67,'#eedfc4',7)+r(6,i=>{
          const num=[[2,0,1,2,1,3],[1,2,1,0,2,1]][k][i],x=50+48*i;
          if(i<n)totals[k]+=num;
          return b(x,y,48,67,i<n?'transparent':'#8f9ea9',2,paper)+
            (i<n?r(num,m=>at(x+13+10*m,y+18+m*14,b(-7,-5,14,10,paper,2,ochre),1,m*25+12)):'');
        });
      })+track(0,n,1,6,98,338);
      return [fig,'已圈定的区域内，甲 '+totals[0]+' 片，乙 '+totals[1]+' 片。',
        j===0?(n<6?'只能回答所选区域内的情况，先补全两桌。':'现在可以比较这一次两张桌面的数量。'):j===1?'一次记录不能代表一周，需要同一时间点的多日记录。':'数量记录没有说明是谁留下的。'];
    });
  add('practice.inquiry-improvement','让每份问卷使用相同的时间范围','同一位同学的纸上记录中，深色标出有活动的日期。把“最近”改成明确的天数，再比较两个人怎样计数。',
    [R('甲回看天数',1,14,7),R('乙回看天数',1,14,14),C('问卷',['最近','过去七天'])],([a,bv,same])=>{
      const days=[1,0,1,0,0,1,0,1,1,1,0,1,0,0];
      const span=[same?7:a,same?7:bv],count=span.map(n=>days.slice(0,n).reduce((u,v)=>u+v,0));
      const fig=field()+r(2,j=>{
        const y=24+72*j;
        return l(16,y+42,16+23*(j?bv:a)-3,y+42,ochre,3)+t(17,y,(j?'乙':'甲')+'理解的时间范围为 '+span[j]+' 天',ink,14,'start')+
          r(14,i=>b(16+i*23,y+9,20,29,i<span[j]?days[i]?jade:mint:shadow,4)+
            t(26+i*23,y+29,i+1,i<span[j]&&days[i]?paper:ink,11));
      })+toggle(2,same,['最近','过去七天']);
      return [fig,'按同一份记录，甲数到 '+count[0]+' 天，乙数到 '+count[1]+' 天。深绿为计入的活动日，棕线是两人原先理解的范围。',
        '先约定“过去七天中有几天”，比“最近是否经常”更容易按同一规则填答。两种统计结果偶然相同也要检查时间范围。'];
    });
  add('practice.service-feedback','把指示放到做决定的地方','沿走廊从左往右走，点选墙面或路口来贴指示。看六名模拟访客中，谁能第一次找到借阅处。',
    [R('直道上的张数',0,5,5),C('路口指示',['没有','只有箭头','箭头加名称'])],([n,k])=>{
      const found=[2,4,6][k];
      const fig=field(mist)+b(9,80,339,40,paper,5)+b(213,13,40,100,paper,3)+
        tag(233,21,104,'借阅处')+t(314,65,'阅览室',ink)+
        r(5,i=>tap(0,i+1,b(14+37*i,42,32,27,i<n?blue:shadow,4)+t(30+37*i,61,i<n?'→':'+',i<n?paper:ink,18)))+
        l(27,102,229,102,blue,3)+arrow(229,102,229,44,jade,4)+arrow(229,102,333,102,clay,3)+
        tap(1,(k+1)%3,tag(235,136,108,['路口空白','↑','借阅处 ↑'][k],k?ocean:ochre))+
        r(6,i=>person(25+i*27,185,i<found?jade:clay,.77))+t(278,176,'找到 '+found+' / 6',ink,15);
      return [fig,'共贴 '+(n+Number(k>0))+' 张。示例试走中有 '+found+' 人直接到达，'+(6-found)+' 人走错。绿色表示首次找到。',
        '本例的分歧在路口。在直道重复贴箭头没有改善这次试走。换一批不熟悉路线的使用者，保持起点和任务一致，再记录首次到达人数。'];
    });
  add('practice.design-make','先试装一格的翻盖','三格收纳盒的盖板要留出两侧空隙。拖动盖板宽度，点按试装，判断能否按同一尺寸做完三格。',
    [R('盖板宽度',92,102,99,' 毫米'),C('试装',['对齐','第一格','三格'])],([w,k])=>{
      const clearance=(100-w)/2,good=clearance>=1&&clearance<=2;
      const fig=field()+t(180,21,'每格内宽 100 毫米，单侧留 1 至 2 毫米',ink,14)+
        r(3,i=>{
          const cx=70+i*110,apply=k===2||k===1&&i===0;
          return tap(1,i===0?1:2,b(cx-55,71,110,71,ocean,4)+b(cx-50,75,100,63,mint,1)+
            b(cx-w/2,apply&&w<=100?77:33,w,apply&&w<=100?59:33,apply?(good?jade:clay):blue,2)+
            t(cx,apply&&w<=100?112:55,apply?(good?'合适':w>100?'装不下':w>98?'过紧':'过松'):w+' mm',paper,14));
        })+track(0,w,92,102,30,330,173);
      return [fig,w>100?'盖板比内宽大 '+(w-100)+' 毫米，无法装入。':'居中后每侧净空 '+clearance+' 毫米。'+(good?'达到这份图纸要求。':'未达到这份图纸要求。'),
        '先调整一格，检查开合和尺寸后再复制。图中只核对横向尺寸，实物还要复查铰接和转动。'];
    });
  add('practice.design-review','改一张容易看错的指路牌','先看两条试用记录，再在原图上改版。点一扇门替试用者走一次，核对去向和标注。',
    [C('改版',['原稿','放大箭头','分写两个去向']),C('试走',['左门','右门'])],([v,j])=>{
      const sign=v===2?'← 入口　　还书 →':'→';
      const fig=field()+b(39,9,282,56,ocean,7)+t(180,v===1?49:43,sign,paper,[21,42,18][v])+
        r(2,i=>{
          const x=65+i*230;
          return tap(1,i,b(x-44,75,88,100,i===j?gold:shadow,4)+b(x-38,80,76,93,i===j?paper:mist,3)+
            d(x+26,133,4,ink)+t(x,111,j===i?i?'还书':'入口':'开门',ink)+
            (j===i?person(x,168,i?jade:clay,1.04):''));
        })+t(180,107,'任务',ink,14)+t(180,134,'送还图书',blue,15)+arrow(180,155,j?237:123,155,j?jade:clay,3);
      return [fig,'原稿试走时两人都以为箭头表示入口。你选了'+(j?'右门，到了还书处。':'左门，到了入口。'),
        v===2?'改稿把去向和箭头一一配对。再请新同伴分别找入口和还书处，比较走错次数。':'即使碰巧到达，箭头仍没说清指向哪项服务。记录误解的原因，再决定怎样改图。'];
    });
  add('practice.career-context','借还台的一本书与两条记录','有两册书同名。点击书脊看模拟馆藏号，核对借还记录，再选择应该更新哪一行。',
    [C('归还的书',['第一册','第二册','第三册']),C('准备更新',['还未选','A14','A41','B02'])],([j,k])=>{
      const names=['观云','观云','林间'],no=['A14','A41','B02'];
      const fig=field(mist)+b(12,143,129,12,ochre,2)+r(3,i=>{
        const x=35+40*i,h=j===i?18:38;
        return tap(0,i,b(x-17,h,34,104,[blue,jade,purple][i],4)+
          t(x,h+22,names[i][0],paper)+t(x,h+42,names[i][1],paper)+b(x-15,h+70,30,25,paper,3)+t(x,h+87,i===j?no[i]:'?',ink,12));
      })+r(3,i=>{
        const y=30+i*47;
        return tap(1,i+1,b(151,y-20,198,40,k===i+1?gold:paper,6)+t(192,y+5,no[i],ink,16)+t(250,y+5,names[i],ink)+
          t(316,y+5,k===i+1?'已选中':'借出',ink,12));
      })+tag(179,176,276,'书上标识　'+no[j]+'　《'+names[j]+'》',ocean);
      return [fig,k?j===k-1?'馆藏号对应，可以模拟登记归还。':'暂停更新。所选记录和实物的馆藏号不一致。':'请在借出记录中选出相应的一册。',
        '同名图书也要按册登记。模拟岗位需要核对标识、登记归还并指明放回位置。只使用虚构编号，不需要真实读者资料。'];
    });

  return labs;
})();


// A card-level investigation uses grams. The related exercise works in mL.
// An internal transfer is accounted for once regardless of the selected view.
const boundary879=(()=>{
  const {labs,lab,range:R,choose:C,ink,jade,teal,mint,blue,sky,ochre,gold,ivory,paper,
    rect:b,dot:d,line:l,path:p,txt:t,repeat:r,tap,grip}=projectLabKit('matter-graphic');
  const title='给气体转移划边界';
  const draw=([n,k])=>{
    const x=34+n*292/12,selected=k?200:120-n;
    const art=b(0,0,360,200,'#eff4f3',6)+
      tap(1,1,b(8,8,344,130,'transparent',12,k?jade:'#b4cbce',k?3:1))+
      r(2,j=>{
        const a=18+201*j,c=j?blue:jade;
        return tap(1,j,b(a,17,123,112,paper,7,!k&&!j?jade:sky,!k&&!j?3:1)+
          b(a+6,23,111,25,j?sky:mint,5)+t(a+62,41,j?'接收侧':'转出侧',ink,14)+
          r(12,i=>d(a+18+17*(i%6),63+16*Math.floor(i/6),5.8,i<(j?n:12-n)?c:paper,c,1.2))+
          t(a+62,113,(j?80+n:120-n)+' g',c,21));
      })+
      tap(1,1-k,l(152,76,201,76,ochre,3)+p('M211 76L197 69V83Z',ochre)+
        t(180,54,'CO₂',ink,18)+t(180,101,n+' g',ochre,15))+
      t(180,155,(k?'合计':'仅左侧')+'　'+selected+' g',ink,16)+
      l(34,179,326,179,'#bed4d2',6)+l(34,179,x,179,teal,6)+grip(x,179,0,292/12);
    return [art,'转移 '+n+' g 后，左侧 '+(120-n)+' g，右侧 '+(80+n)+' g。绿色边框内共 '+selected+' g。',
      '实心点每个代表 1 g 可转移的气体。两侧起初另有 108 g 和 80 g 不移动。只看左侧，气体移出就会减重。若无外界交换，两侧合计始终为 200 g。质量记录本身不能确认气体的身份。'];
  };
  lab(title,title,'boundary-879','拖动黄色把手转移气体。点左窗只统计左侧，点右窗合计两侧。为什么一个读数改变，一个保持不变？',
    [R('转移的 CO₂',0,12,7,'g'),C('统计边界',['左侧','两侧'],1)],'核对两边的质量',draw);
  function create(){
    const el=(tag,style='',text='')=>{const e=document.createElement(tag);e.className=style;e.textContent=text;return e};
    const box=el('section','lab-widget matter-scene'),head=el('div','matter-heading'),out=el('output');
    const reset=el('button','matter-reset','重置');
    reset.type='button';reset.onclick=()=>{const next=create();box.replaceWith(next);next.querySelector('button').focus({preventScroll:true})};
    head.append(el('h3','',title),reset);box.setAttribute('aria-label',title);out.setAttribute('aria-live','polite');
    box.append(head,out);labs[title].run(box,out);return box;
  }
  return {create,draw};
})();
