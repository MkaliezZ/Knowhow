// A local studio for performance, art and design. Time is sampled at
// user-selected instants. A learner can always pause on the same evidence.
const studioCards=(()=>{
  const {labs,lab,choose,range,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,ivory,paper,
    rect,dot,line,path,txt,place,repeat,pill,tap,drag,grip,chip,tree,person,outside,card}=projectLabKit('studio-lab');
  const bank={},light='#d4e7e2',red='#b84436',night='#152f47',gray='#9ebfbd',violet='#7755a5';
  const arrow=(x,y,u,v,c=ink)=>line(x,y,u,v,c,2)+place(u,v,path('M0 0L-7-4V4Z',c),1,Math.atan2(v-y,u-x)*180/Math.PI);
  const note=(text)=>rect(5,165,350,31,ink,9)+txt(180,186,text,paper,14);
  const seq=(n,k,x,y,w,field)=>repeat(n,j=>tap(field,j,dot(x+j*w,y,11,j===k?gold:paper,j===k?ochre:gray)+txt(x+j*w,y+4,j+1,ink,12)));
  const field=()=>rect(6,7,348,151,'#328270',14)+repeat(7,i=>rect(12+49*i,11,26,143,'#3d8977',0))+
    rect(17,17,326,131,'none',3,paper,1.5)+dot(180,82,33,'none',paper)+line(180,17,180,148,paper,1.3)+dot(180,82,2,paper);
  function add(key,names,heading,prompt,controls,check,draw){
    lab(key,heading,key,prompt,controls,check,draw);
    for(const k of names.split('|')){
      if(bank[k])throw Error('Duplicate studio card '+k);
      bank[k]=labs[key];
    }
  }
  add('pass-lanes','体育与健康/团队协作与空间|体育与健康/运动情境中的风险识别','移动接应点，让两条路线错开',
    '拖动黄色队员，观察传球线和红色活动区的关系。只挪开接球人，路线就一定畅通吗？',
    [range('接应位置',0,10,5,'格'),range('对方位置',0,10,4,'格'),range('活动半径',10,34,21,'格')],'检查整条路线',([a,b,r])=>{
      const y=32+a*10,h=32+b*10,dx=258,dy=y-82;
      const t=(132*dx+(h-82)*dy)/(dx*dx+dy*dy),px=47+t*dx,py=82+t*dy;
      const gap=Math.hypot(px-179,py-h),overlap=gap<=r;
      const art=field()+dot(179,h,r,'#f2977777',ivory,1.8)+line(47,82,305,y,overlap?gold:paper,3,'6 4')+
        line(179,h,px,py,ivory,2)+dot(px,py,4,gold)+dot(47,82,12,blue,paper,2)+txt(47,87,'甲',paper,13)+
        drag(0,dot(305,y,14,gold,ink,2)+txt(305,y+5,'乙'),10,true)+
        drag(1,dot(179,h,13,red,paper,2)+txt(179,h+5,'丙',paper),10,true)+
        note('最短距离 '+gap.toFixed(1)+' 格　'+(overlap?'路线触及活动区':'路线未触及活动区'));
      return [art,'半径 '+r+' 格。'+(overlap?'传球线与丙的活动区相交或相切。':'图中留有空隙。')+'拖动乙或丙，观察最短距离。',
        '比较丙到整条线段的最短距离与半径，等于半径时也会接触。模型只有静态位置，实际还要观察人员移动和周边空间。'];
    });
  add('line-call','体育与健康/竞赛规则与判定','回放落点，检查碰线怎样判',
    '拖动球印横穿白线。先说你看到什么，再根据本轮约定作出判断。两种规则都只用于这个模拟游戏。',
    [range('球心离线外沿',-35,35,6,'格'),range('球印半径',5,16,10,'格'),choose('约定',['碰线有效','整个球印须在内'])],'用同一落点复核',([a,r,k])=>{
      const x=202+2*a,R=2*r,touch=a-r<=0&&a+r>=-6,whole=a+r< -6;
      const ok=k?whole:a-r<=0;
      const art=rect(6,6,348,151,'#327966',14)+rect(202,6,152,151,'#577e98',10)+rect(190,6,12,151,paper,0)+
        txt(64,34,'场内',ivory)+txt(310,34,'场外',ivory)+line(26,96,332,96,sky,1,'5 4')+
        repeat(15,i=>line(132+10*i,139,132+10*i,146,ivory,1))+
        drag(0,dot(x,96,R,'#ffd16ccb',ink,2)+dot(x,96,3,ink),2)+
        note((touch?'球印接触白线':whole?'球印全在场内':'球印在场外')+'　当前规则 · '+(ok?'有效':'无效'));
      return [art,'以白线外沿为 0，向外为正。白线宽 6 格。球印的左右端分别在 '+(a-r)+'、'+(a+r)+' 格。',
        '球印是否碰线属于观察结果，有效与否还要看约定。切换规则时球印保持不动，可以单独比较规则的作用。'];
    });
  // The ball follows a symmetric path in an ideal vertical plane. Coordinates
  // use metres and seconds with g = 10 m/s² and equal launch/landing heights.
  add('ball-frame','体育与健康/运动轨迹与位置|体育与健康/运动技能的分段观察|艺术/逐帧运动|科学/运动轨迹与路程',
    '把一次抛球拆成等时画面','拖动时间，沿轨迹找最高点。把相邻帧间隔调大，观察哪些位置更容易漏掉。',
    [range('回放进度',0,20,8,'格'),choose('每隔',['1 格','2 格','4 格','5 格'],2),range('水平速度',1,5,4,'米/秒')],'比较水平和竖直运动',([n,i,v])=>{
      const jump=[1,2,4,5][i],x=j=>32+v*j*2.9,y=j=>142-1.22*j*(20-j),time=n/10;
      const art=rect(7,7,346,151,sky,14)+dot(328,32,13,gold)+rect(7,142,346,17,'#93c687',8)+
        line(32,20,x(10),20,teal,1,'4 4')+line(x(10),20,x(10),142,teal,1,'4 4')+
        repeat(21,j=>j%jump?'':tap(0,j,dot(x(j),y(j),6,paper,blue,1.4)))+
        drag(0,dot(x(n),y(n),10,orange,ink,1.5)+path('M'+(x(n)-8)+' '+y(n)+'q8 -6 16 0','none',ivory,1.5),2.9*v)+
        note(time.toFixed(1)+' 秒　水平 '+(time*v).toFixed(1)+' 米　升高 '+(5*time*(2-time)).toFixed(2)+' 米');
      return [art,'白点表示入选的画面，橙球是当前回放位置。每格 0.1 秒，水平方向和高度的图示比例不同。',
        '忽略空气阻力，竖直初速度 10 米/秒，重力加速度取 10 米/秒²。球在 1 秒时到达最高点。等时取帧时水平间距相同，最高点附近竖直间距较小。'+(10%jump?'这一组刚好跳过最高点。':'这一组保留了最高点。')];
    });
  add('race','体育与健康/运动表现的比较|体育与健康/运动负荷与反馈|体育与健康/生活方式与健康信息|体育与健康/体育活动与社会|科学/单位时间的量与次数',
    '总次数多，平均节奏就快吗？','两组同学参加校园跳绳活动。改变记录时长和总次数，切换比较的指标。',
    [range('乙组记录',15,60,45,'秒',5),range('乙组总数',10,100,72,'次',2),choose('对照',['总次数','每分钟折算'])],'判断能说明的范围',([time,count,k])=>{
      const p=60*count/time,vals=k?[108,p]:[54,count],m=Math.max(1,...vals);
      const art=card(7,8,346,149)+repeat(2,i=>{
        const y=55+i*69;
        return person(44,y+10,i?blue:jade,1.06)+path('M29 '+(y-8)+'q15-70 30 0','none',ochre,2)+
          txt(79,y-21,i?'乙　'+time+' 秒记录 '+count+' 次':'甲　30 秒记录 54 次',ink,14,'start')+
          rect(79,y-10,195,20,sky,5)+rect(79,y-10,195*vals[i]/m,20,i?blue:jade,5)+
          txt(338,y+6,Math.round(10*vals[i])/10,ink,15,'end');
      })+note((k?'折算次数 / 分钟':'记录总次数')+'　'+(vals[0]===vals[1]?'一样多':vals[0]>vals[1]?'甲较多':'乙较多'));
      return [art,'乙组每分钟折算约 '+p.toFixed(1)+' 次。换算只描述这段记录的平均节奏。',
        '把总次数除以记录秒数再乘 60。活动参与人数、动作质量和个人感受需要另行记录，单次节奏不能独立说明健康水平。'];
    });
  add('formation','体育与健康/动作的节奏与衔接|艺术/舞蹈中的时间与空间|艺术/合作演唱与演奏|艺术/节奏与节拍',
    '把四拍排成两条声部线','点节拍格移动播放头，修改第二组进入的时间。观察两组在哪些拍点同时开始动作。',
    [range('当前拍',1,8,3,'拍'),range('乙晚进入',0,4,2,'拍'),choose('节奏型',['每拍','隔一拍','两短一停'],1)],'对照共同拍点和不同节奏',([beat,delay,k])=>{
      const hit=(i,j)=>j>=0&&(i===0?j%2===0:k===0||k===1&&j%2===0||k===2&&j%3!==2);
      let art=rect(6,6,348,151,night,13)+rect(64+(beat-1)*35,15,30,133,'#38748a',9)+
        repeat(8,j=>tap(0,j+1,rect(64+35*j,15,30,132,'transparent')+txt(79+35*j,34,j+1,j%4===0?gold:paper)));
      for(let i=0;i<2;i++)art+=txt(33,69+56*i,i?'乙':'甲',paper)+
        repeat(8,j=>tap(0,j+1,dot(79+35*j,65+56*i,hit(i,j-i*delay)?12:4,hit(i,j-i*delay)?i?gold:mint:'#92aab5')));
      const who=['甲','乙'].filter((_,i)=>hit(i,beat-1-i*delay));
      return [art+note('第 '+beat+' 拍　'+(who.length?who.join('、')+' 开始动作':'没有新动作')),
        '每四拍一组，大圆点表示动作开始，小圆点表示没有新动作。乙从第 '+(delay+1)+' 拍进入。',
        '拍点是共同的时间参照，各组可以在不同拍点进入或停顿。八拍内有 '+Array.from({length:8},(_,j)=>hit(0,j)&&hit(1,j-delay)).filter(Boolean).length+' 个同时开始的拍点。'];
    });
  add('chroma','艺术/色彩关系与表达|艺术/视觉元素与表达意图|艺术/作品评述的依据',
    '给同一幅剪影换配色','点色环选主色。改变两色的夹角，再调山体的明暗。先指出变化的部分，再说感受。',
    [range('主色角',0,330,210,'°',30),range('两色间隔',0,180,150,'°',30),range('近山明度',15,75,28,'%',5)],'给评述找到画面依据',([h,d,v])=>{
      const c=(h,l,s=68)=>'hsl('+h+' '+s+'% '+l+'%)',other=(h+d)%360;
      const ring=(a,r,f)=>place(82,82,place(0,-57,dot(0,0,r,f,paper,1.3)),1,a);
      const art=rect(6,6,152,151,night,16)+repeat(12,i=>tap(0,i*30,ring(i*30,12,c(i*30,57))))+
        [h,other].map(a=>place(82,82,line(0,0,0,-42,ivory,2)+dot(0,-57,6,night,ivory,2),1,a)).join('')+
        dot(82,82,22,ivory)+txt(82,87,d+'°')+
        rect(164,6,190,151,c(h,88),13)+dot(294,50,24,c(other,60,87))+
        path('M164 81L213 34L249 87L274 63L318 89L354 61V144H164Z',c(h,58,39))+
        path('M164 109Q242 54 354 132V145Q354 157 342 157H176Q164 157 164 145Z',c(h,v,58))+
        path('M246 92Q253 103 222 110Q173 127 277 157H302Q200 127 232 115Q260 103 246 92Z',c(other,78,48))+
        note('主色 '+h+'°　点缀色 '+other+'°　'+(d===0?'同色相':d<=60?'相邻区域':d===180?'色环相对':'色相有间隔'));
      return [art,'山体和天空保持主色相，太阳与河流跟随点缀色。近山明度 '+v+'%。',
        '试着只改明度，再只改色相间隔。可以说“近山比远山更暗，所以轮廓更突出”，也可以有不同感受，但要指到具体位置。这里采用屏幕 HSL 色环。'];
    });
  add('director','艺术/戏剧情境与行动|艺术/镜头与叙事|艺术/视觉层次与阅读顺序',
    '让观众先看到谁？','两人都想拿到最后一张车票。拖动取景框，改变景别和聚光位置，比较画面里保留了哪些线索。',
    [range('镜头中心',60,300,180,'格',5),choose('景别',['全景','中景','近景'],1),choose('亮部',['甲','车票','乙'],1)],'读出镜头外的信息',([x,k,f])=>{
      const half=[174,108,56][k],cx=Math.min(354-half,Math.max(6+half,x)),l=cx-half,r=cx+half;
      const positions=[90,180,270],seen=['甲','车票','乙'].filter((_,i)=>positions[i]>=l&&positions[i]<=r);
      const shade='#0b1d35d9',art=rect(6,7,348,149,night,15)+repeat(8,i=>rect(i*43+14,16,33,104,'#22485d',4))+
        rect(7,119,346,37,'#926643',5)+place(positions[f],0,path('M-6 7L-58 136Q0 152 58 136L6 7Z','#ffeabc66'))+
        person(90,134,teal,2.2)+person(270,134,orange,2.2)+txt(90,36,'甲',paper)+txt(270,36,'乙',paper)+
        line(105,83,144,96,ivory,6)+line(255,83,216,96,ivory,6)+
        rect(152,78,56,33,gold,4,ochre)+txt(180,100,'车票')+
        rect(6,6,l-6,151,shade)+rect(r,6,354-r,151,shade)+rect(l,9,r-l,145,'none',9,ivory,2)+
        drag(0,rect(l,6,r-l,151,'transparent')+dot(cx,147,9,gold,ink),1)+note('取景中心内含　'+(seen.join(' · ')||'空景'));
      return [art,'按中心点计，画框内可见 '+seen.length+' 个主要线索。聚光对准'+['甲','车票','乙'][f]+'。',
        '全景更容易交代双方位置。近景可以突出道具或一个角色的动作，却可能遮去另一人的反应。试着排出两个连续镜头，让观众自己推断冲突。'];
    });
  add('paper','艺术/材料与造型|艺术/空间与形体表现|艺术/用形与功能检验设计|劳动/从图样到成品|科学/设计图与部件关系|科学/设计目标与限制条件|科学/设计改进的验证|科学/材料与连接',
    '剪掉四角，折出纸盒','同一张卡纸，拖动切角尺寸。比较底面积和盒深，再把物件放进去核对用途。',
    [range('正方形切角',1,5,2,'厘米'),range('卡纸长度',16,24,20,'厘米'),choose('物件',['8 × 5 × 2','10 × 4 × 3','6 × 3 × 4'])],'逐项核对能否放入',([a,w,k])=>{
      const x=w-2*a,y=12-2*a,[u,v,h]=[[8,5,2],[10,4,3],[6,3,4]][k],fits=x>=u&&y>=v&&a>=h;
      const scale=7,cut=a*scale,L=x*scale,W=y*scale;
      const pattern=rect(0,0,w*scale,84,ivory,1,ochre)+rect(cut,cut,L,W,mint,0,jade,1.6)+
        repeat(4,i=>rect(i%2?(w-a)*scale:0,i>1?84-cut:0,cut,cut,'#e99278',0,coral))+grip(cut,cut,0,scale);
      const box=path('M0 0h'+L+'l'+(.5*W)+' '+(-.5*W)+'h-'+L+'Z',mint,jade)+
        path('M0 0v'+cut+'h'+L+'v-'+cut+'Z','#daa25c',ochre)+
        path('M'+L+' 0l'+(.5*W)+' '+(-.5*W)+'v'+cut+'l-'+(.5*W)+' '+(.5*W)+'Z','#b87b46',ochre)+
        line(0,0,0,cut,ink,1.5)+txt(L/2,cut+16,x+' × '+y+' × '+a,ink,13);
      return [card(7,7,174,150)+txt(94,31,w+' × 12 厘米')+place(94-w*scale/2,50,pattern)+
        card(187,7,166,150)+txt(270,31,'折叠后')+place(201,86,box,.88)+
        note('容积 '+(x*y*a)+' 立方厘米　'+(fits?'按图摆放能装入':'按图摆放不合适')),
        '按长、宽、高原方向摆放，忽略折边厚度和连接余量。底面积 '+x*y+' 平方厘米，盒高 '+a+' 厘米。',
        (fits?'三个尺寸都不小于物件的对应尺寸。':'还需检查'+[x<u?'长度':'',y<v?'宽度':'',a<h?'高度':''].filter(Boolean).join('、')+'。')+'容积大也可能形状不合适，改变切角还会同时改变底面积和盒高。'];
    });
  add('waveform','艺术/音色与发声材料|艺术/听辨中的对照|艺术/旋律与主题再现',
    '一条轮廓怎样听出变化？','观察四个孤立音的相对高低。改变第二组的整体高度、局部走向和波形，再比较两组。',
    [range('第二组整体升高',0,3,1,'格'),choose('第三个音',['原样','改变']),choose('波形',['平滑','棱角'])],'分开描述高低和波形',([n,k,b])=>{
      const linePlot=(x,points,color)=>place(x,25,repeat(7,j=>line(0,10*j,141,10*j,gray,1))+
        points.map((p,i)=>(i?line(-27+39*i,60-10*points[i-1],12+39*i,60-10*p,color,2):'')+dot(12+39*i,60-10*p,5,color)).join(''));
      const waveform=(x,i)=>place(x,128,repeat(116,j=>{
        const y=u=>17*(i?2/Math.PI*Math.asin(Math.sin(u*.16)):Math.sin(u*.16));
        return line(j,y(j),j+1,y(j+1),i?ochre:blue,2);
      }));
      return [card(7,5,167,151)+card(186,5,167,151)+linePlot(20,[0,3,2,1],blue)+linePlot(199,[n,3+n,n+(k?0:2),n+1],jade)+
        waveform(33,0)+waveform(212,b)+note(k?'局部走向变化':n?'整体移高，走向保留':'两条高低轮廓一致'),
        '上图比较高低方向，下图单独比较相同周期的两种波形。格数只表示相对位置，本图没有音频。',
        '若每个点同幅度移动，音之间的相对高低不变。改变第三个点会改变局部走向。波形差异能提供音色线索，单凭这幅图无法确定发声材料。'];
    });
  add('heritage','艺术/艺术作品的文化语境|信息科技/网络资料的使用与署名',
    '把展签和创作说明放回作品旁','点击来源卡，比较原物纹样、记录和再设计。把材料名称盖住，还能从画面确定哪些信息？',
    [choose('证据',['原物简图','展签','设计稿']),choose('资料',['公开','遮住来源']),range('重复单元',2,6,4,'个')],'为说明加上出处',([i,mask,n])=>{
      const paint=(x,y,j)=>place(x,y,repeat(n,k=>place((k+.5)*300/n,0,
        path('M0-21L21 0L0 21L-21 0Z',j?blue:ochre,ivory,2)+dot(0,0,7,j?gold:mint),.95)),1);
      return [rect(7,7,346,150,i===2?sky:ivory,14)+txt(180,32,['馆藏简图','附带的说明','书签草稿'][i],ink,16)+
        rect(26,47,308,57,i===2?night:coral,7)+paint(30,76,i===2)+txt(180,134,mask?'来源已遮住':['布样局部 · 课堂虚构资料','校展记录 · 布面刺绣','参考校展布样 · 学生甲改绘'][i],ink,14)+
        note('重复 '+n+' 组　'+(i===2?'纸上再设计':'观察连续纹样')),
        '图案重复次数可以从图中数出。'+(mask?'作者、媒介和来历还缺文字资料。':'当前资料是虚构的教学样例。'),
        '评述时将自己看到的形式和展签记载分开。改绘应注明参考来源与改变的部分，使用真实材料还需核实许可。'];
    });
  add('sort-shelf','劳动/物品管理与整理|信息科技/分类与聚类|科学/不重不漏的计数',
    '给工具架换一条整理规则','先选整理规则，再点一件物品。切换分组前先判断哪些会换到另一格。',
    [choose('依据',['用途','颜色','取用频率']),range('查看物品',1,6,2,'号')],'复查有没有重放和漏放',([k,v])=>{
      const items=['铅笔','直尺','彩笔','卷尺','水笔','三角板'],labels=[['书写','测量'],['蓝色','橙色'],['每天','每周']][k];
      const flags=[0,0,1,0,1,1],often=[0,0,1,1,0,1],g=i=>[i%2,flags[i],often[i]][k];
      const draw=(n,i)=>{
        const x=43+56*n,y=64+76*g(i),s=flags[i]?orange:blue;
        return tap(1,i+1,place(x,y,rect(-25,-38,50,69,i===v-1?ivory:paper,7,i===v-1?ochre:light)+
          (i%2?rect(-18,-17,36,13,s,2)+repeat(7,j=>line(-15+j*5,-17,-15+j*5,-13,paper,1)):
          place(-2,-10,rect(-4,-18,9,29,s,2)+path('M-4 10L1 18L5 10Z',ochre),1,42))+
          txt(0,10,items[i],ink,13)+txt(0,26,i+1,blue,12)));
      };
      const art=repeat(2,n=>rect(7,19+76*n,346,74,n?sky:mint,8)+txt(329,62+76*n,labels[n],ink,14)+
        items.map((_,i)=>i).filter(i=>g(i)===n).map((i,j)=>draw(j,i)).join(''));
      return [art+txt(180,14,'分类箱 · 每件只能进入一个格子',ink,12)+txt(180,190,'已选 '+items[v-1]+' → '+labels[g(v-1)],jade),
        items[v-1]+'在这组记录里属于'+labels[g(v-1)]+'。两组共 '+items.length+' 件。',
        '同一条分类规则要能用于每一件物品。改变依据就可能改变分组，物品总数应当保持不变。分类只说明当前所用的特征。'];
    });
  add('work-stages','劳动/餐食准备与统筹|科学/流程瓶颈|信息科技/任务分解与执行顺序|科学/任务与工具的选择',
    '两项准备工作什么时候可以并行？','整理餐桌和准备餐具，完成后才能一起摆放。改变人员和工具分配，检查哪里让后续工作等待。',
    [range('整理餐桌',2,12,8,'分'),range('准备餐具',2,12,6,'分'),choose('资源',['一人完成','两人各做一项','两人共用工具'],1)],'找出影响结束时间的步骤',([a,b,k])=>{
      const start=k===1?0:a,end=Math.max(a,start+b),rows=[[0,a],[start,b],[end,3]];
      const art=card(6,6,348,151)+repeat(6,i=>txt(91+i*45,27,i*5,blue,12)+line(91+i*45,33,91+i*45,147,gray,1,'3 4'))+
        rows.map(([x,n],j)=>txt(47,62+j*36,['整理桌子','准备餐具','一起摆放'][j],ink,13)+
          rect(91+x*9,43+j*36,n*9,26,[jade,blue,ochre][j],5)+txt(91+(x+n/2)*9,62+j*36,n,paper)).join('')+
        note('合计用时 '+(end+3)+' 分钟　串行需要 '+(a+b+3)+' 分钟');
      return [art,'假设最后摆放固定用 3 分钟。'+(k===2?'共用同一件工具时，两项准备工作要错开。':k?'两项准备可同时开始。':'同一人依次做两项准备。'),
        k===1?'两项都完成后才能摆放，较长的准备步骤决定等待时间。只缩短较短的一项不会提前结束。':'按照当前限制要依次完成。若想提前结束，先确认人员、工具和前置步骤是否允许同时进行。'];
    });
  add('device-label','劳动/家用物品的使用边界|信息科技/技术维护与责任|科学/部件配合与运动空间',
    '零件装得下，就一定能使用吗？','给模拟收纳机选盒子。调整盒宽和轨道，再看说明卡对使用范围的限制。本模型没有真实设备操作步骤。',
    [range('盒宽',4,10,7,'格'),range('轨道净宽',5,12,9,'格'),choose('说明卡',['日常收纳','仅供展示','暂停使用']),range('向右偏移',-2,2,0,'格')],'一起核对尺寸和状态',([w,d,c,offset])=>{
      const l=96-7*d,x=96+offset*14,a=(d-w)/2+offset,b=d-w-a,ok=Math.min(a,b)>=1;
      return [card(7,7,176,150)+rect(l-6,22,6,120,blue)+rect(192-l,22,6,120,blue)+
        rect(x-7*w,57,14*w,69,ok?mint:'#fa9670',8,ink,2)+txt(x,96,w+' 格')+
        grip(x,60,3,14)+arrow(l,37,192-l,37)+txt(96,28,d+' 格',blue)+
        card(191,7,162,150)+txt(272,35,'示例牌 · 07',ink)+pill(272,70,126,['日常收纳','仅供展示','暂停使用'][c],c?coral:jade)+
        txt(272,110,'两侧各留 1 格',ink,14)+txt(272,137,'只允许收纳盒',ink,13)+
        note('总余量 '+(d-w)+' 格　'+(ok&&!c?'符合图中要求':'还不符合')),
      '左侧余量 '+a+' 格，右侧余量 '+b+' 格。负值表示超出轨道。',
      c?'状态卡限制了使用范围，即使尺寸合适也应遵守标识。':'按这份虚构说明，盒子居中时，净宽至少比盒宽大 2 格。偏向一侧会减少这一侧的余量。不同物品要分别核对说明。'];
    });
  add('timeline-record','劳动/持续照料与观察|科学/连续观察的记录|科学/零记录与缺测|科学/观察记录与资料来源|生物/零值、缺测与失访|生物/平均值与波动|生物/曲线的读数与变化速率|信息科技/图表的读法与适用范围|信息科技/从记录到预测',
    '露台花园的记录为什么断了一天？','拖动第 4 天的数据点，再切到未观察。比较没有看到和没有记录怎样改变均值。',
    [range('第 4 天访花次数',0,9,0,'次'),choose('第 4 天',['完成观察','未观察'],1),range('第 7 天',0,9,6,'次')],'检查统计所用天数',([a,k,b])=>{
      const points=[4,3,5,k?null:a,3,6,b],valid=points.filter(Number.isFinite),sum=valid.reduce((p,q)=>p+q),avg=sum/valid.length,y=n=>136-12*n;
      return [card(7,6,346,152)+repeat(4,i=>line(39,y(3*i),332,y(3*i),sky,1)+txt(24,y(3*i)+4,i*3,blue,12))+
        points.map((p,i)=>{
          const x=49+46*i,prev=points[i-1];
          return txt(x,151,i+1,ink,12)+(p===null?tap(1,0,pill(x,90,45,'缺测',ochre)):
            (Number.isFinite(prev)?line(x-46,y(prev),x,y(p),jade,2):'')+
            (i===3||i===6?grip(x,y(p),i===3?0:2,-12,true):dot(x,y(p),5,jade)));
        }).join('')+line(39,y(avg),331,y(avg),coral,1.5,'4 4')+note('记录 '+valid.length+' 天　每天平均 '+avg.toFixed(2)+' 次'),
        '每天在相同时间段观察。横轴为日期，纵轴为访花次数，共记到 '+sum+' 次。'+(k?'第 4 天没有参与计算。':'第 4 天计入了分母。'),
        '观察后确认 0 次可以记零，未观察应保留缺口。补上一个 0 不会增加合计，却会改变平均值。少量记录也不能确定下一天的次数。'];
    });
  add('robot-steps','信息科技/分支与循环|信息科技/逻辑条件与优先次序|信息科技/关系与规则推理|科学/流程箭头与分支',
    '让小车在岔路上执行规则','调整循环轮数，再换路口条件。观察遇到标记时转向和前进的先后顺序。',
    [range('执行轮数',0,8,5,'轮'),choose('条件',['遇黄格向下','遇蓝格向下','遇任一色向下']),choose('顺序',['先判断','先前进'])],'逐步核对最后一次动作',([n,k,b])=>{
      let x=0,y=0,route='',turns=0;
      const marks=[[2,0,0],[4,0,1],[3,1,1],[4,2,0],[5,1,0],[5,3,1]];
      const match=(x,y)=>marks.some(([i,j,c])=>i===x&&j===y&&(k===2||c===k));
      for(let i=0;i<n;i++){
        const ox=x,oy=y;
        if(b)x++;
        if(match(x,y)){turns++;y++}else if(!b)x++;
        const sx=37+35*ox,sy=25+31*oy;
        if(x>ox)route+=arrow(sx,sy,sx+35,sy,jade);
        if(y>oy)route+=arrow(37+35*x,sy,37+35*x,sy+31,jade);
      }
      const art=repeat(45,j=>{
        const x=j%9,y=Math.floor(j/9),hit=marks.find(([a,b])=>x===a&&y===b);
        return rect(21+x*35,10+31*y,33,28,hit?hit[2]?'#80b7ea':gold:paper,5);
      })+route+rect(23+35*x,15+31*y,28,20,ink,6)+dot(31+35*x,25+31*y,3,paper)+dot(43+35*x,25+31*y,3,paper)+
        note('向右 '+x+' 格　向下 '+y+' 格　条件成立 '+turns+' 次');
      return [art,(b?'每轮先右移一格，到达标记才再向下移一格。':'每轮先检查当前格，命中向下移一格，否则向右移一格。')+'从左上角开始。',
        '改变判断发生的时机，同样的循环次数可以走出不同的路线。把轮数减一，比较最后一轮检查的是哪一格。'];
    });
  add('station','信息科技/物联网读数|信息科技/反馈控制|信息科技/控制系统的输入与输出|信息科技/物联信息的采集与传递|科学/反馈控制',
    '让遮阳帘根据读数自动开合','假设传感器每分钟读一次光照。调节外部亮度和启动线，比较收到新读数前后的动作。',
    [range('室外亮度',10,100,75,'格',5),range('启动线',20,90,60,'格',5),choose('连接',['正常','读数停在 40']),range('运行时间',0,5,2,'分')],'检查动作带来的下一次输入',([sun,t,k,n])=>{
      const values=[sun];let closed=false,last=null;
      for(let i=0;i<n;i++){
        last=k?40:values[i];
        if(last>t)closed=true;else if(last<t-20)closed=false;
        values.push(closed?Math.round(sun*.5):sun);
      }
      const art=rect(6,6,162,151,sky,13)+dot(58,48,10+sun/7,gold)+tree(117,136,1.5)+
        repeat(closed?10:2,i=>rect(8,9+i*10,158,9,blue,3))+rect(20,118,129,30,ink)+txt(85,138,closed?'遮阳帘已落下':'遮阳帘已升起',paper)+
        card(176,6,177,151)+repeat(6,i=>txt(199+i*27,149,i,ink,12))+
        values.map((v,i)=>rect(190+i*27,130-v,18,v,i===n?jade:teal,3)).join('')+
        line(185,130-t,344,130-t,red,2,'4 4')+line(185,150-t,344,150-t,blue,2,'4 4')+note('当前室内 '+values[n]+' 格　上次收到 '+(last??'未采样'));
      return [art,'高于 '+t+' 格落下，低于 '+(t-20)+' 格升起，中间保持。图中是室内实际亮度，遮挡后亮度约为原来的一半。',
        k?'接收端保持旧值，不能据此推断当前亮度。比较图中的实测值和上次收到的数值。':'执行动作会改变下一轮输入。阈值和遮挡幅度搭配不合适时，可能反复升降。'];
    });
  add('network-packets','信息科技/分包与转发|信息科技/网络与路线选择|信息科技/线上服务与信息流转',
    '把三张图片分块送到终点','从左侧送出 01、02、03 三块。拖动时间，让中间一块走另一条路。先看送达次序，再尝试复原。',
    [range('时刻',0,12,5,'格'),range('下路耗时',1,10,6,'格'),choose('02 走',['上路','下路','未送达'],1),choose('排放方式',['按收到顺序','按编号'])],'检查缺块与乱序',([t,d,k,m])=>{
      const times=[3,k===2?Infinity:k===1?1+d:4,5],delivered=[0,1,2].filter(i=>times[i]<=t);
      if(!m)delivered.sort((a,b)=>times[a]-times[b]);
      let art=rect(7,7,346,151,night,13)+path('M35 62L145 27L270 62L145 100Z','none',sky,3)+
        txt(70,26,'耗时 3',paper,12)+txt(72,105,'耗时 '+d,paper,12)+dot(35,62,19,teal)+txt(35,67,'发',paper)+
        dot(270,62,19,teal)+txt(270,67,'收',paper);
      for(let i=0;i<3;i++){
        if(t<i||times[i]<=t)continue;
        const q=(t-i)/(times[i]-i);
        if(i===1&&k===2){art+=txt(180,78,'02 缺失',gold);continue}
        art+=place(35+235*q,62+(k&&i===1?38:-35)*(1-Math.abs(2*q-1)),rect(-14,-10,28,21,gold,6)+txt(0,5,'0'+(i+1)));
      }
      art+=repeat(3,j=>{
        const i=m?(delivered.includes(j)?j:-1):delivered[j]??-1;
        return rect(91+62*j,119,54,28,i<0?gray:[blue,jade,ochre][i],5)+txt(118+62*j,139,i<0?'…':'0'+(i+1),paper);
      });
      return [art+note('已收到 '+delivered.length+' / 3　'+(delivered.length<3?'尚不完整':delivered.every((v,i)=>v===i)?'顺序正确':'顺序不同')),
        '第 0、1、2 格依次发出。上路耗时 3 格，下路耗时 '+d+' 格，若同刻到达，示意图按编号排列。',
        '编号可以恢复次序，不能填补缺失的内容。把 02 的路线换成未送达，观察切换排列方式后的空格。'];
    });
  add('code-size','信息科技/符号编码|信息科技/编码与容量|信息科技/信息表达与媒体|信息科技/数据与字段',
    '给像素分配编码空间','点击位数，再改变图像每边的像素数。比较同一图案的颜色层次和纯像素数据量。',
    [range('每个像素',1,4,2,'位'),range('每边像素',4,16,8,'个',2),choose('色板',['蓝绿','暖色'])],'核对能表示多少种颜色',([b,n,k])=>{
      const size=144/n,total=n*n*b,colors=2**b;
      const tint=i=>'hsl('+(k?12+i*34/(colors-1):217-i*69/(colors-1))+' 58% '+(25+57*i/(colors-1))+'%)';
      const art=rect(6,6,155,156,paper,10)+repeat(n*n,j=>{
        const x=j%n,y=Math.floor(j/n),p=(x+y)/(2*n-2),level=Math.round(p*(colors-1));
        return rect(12+x*size,12+y*size,size-.5,size-.5,tint(level),0);
      })+card(168,6,185,154)+txt(260,32,'可用颜色 '+colors+' 种')+repeat(colors,i=>rect(179+i*160/colors,46,160/colors,27,tint(i),0))+
        repeat(4,j=>tap(0,j+1,chip(197+j*42,104,36,j+1,b===j+1)))+txt(260,144,n+' × '+n+' × '+b+' 位')+
        note(total+' 位　整字节存储最少 '+Math.ceil(total/8)+' 字节');
      return [art,'每个像素有 '+b+' 位，每位有两种取值，共可表示 '+colors+' 个编号。相同编号在不同色板里可以对应不同颜色。',
        '像素数乘每个像素的位数得到纯像素数据的位数。按 8 位一字节整体紧密打包，末尾不足一字节按一字节算。忽略色板、文件头和压缩。'];
    });
  add('perceptron','信息科技/神经网络的层与特征|信息科技/智能系统的任务与方法|信息科技/模型的检验|信息科技/比较算法与验证结果',
    '一个判断器怎样组合两条线索？','用圆度和深色块占比给图形贴上目标标签。调节权重，看看样本改变后判断能否保持。',
    [range('圆度分',0,4,3),range('深色分',0,4,2),range('圆度权重',0,3,2),range('判断门槛',2,12,7)],'解释输出与真实标签',([a,b,w,h])=>{
      const sum=a*w+b,hit=sum>=h;
      const art=card(6,6,348,150)+rect(19,42,59,59,'#a9cecc',a*7.3,ink)+rect(27,50,43,43,ink,a*5.3)+
        rect(27,50,43,43*(1-b/4),'#a9cecc',a*4)+txt(49,129,'示意图',blue,13)+
        line(123,47,217,81,jade,1+w)+line(123,119,217,81,blue,2)+
        dot(115,46,19,jade)+txt(115,51,a,paper,16)+dot(115,119,19,blue)+txt(115,124,b,paper,16)+
        txt(162,44,'×'+w,jade)+txt(164,130,'×1',blue)+dot(220,81,25,ink)+txt(220,87,sum,paper,17)+
        arrow(248,81,270,81)+rect(274,60,70,42,hit?jade:ochre,10)+txt(309,86,hit?'目标':'其他',paper)+
        note(a+' × '+w+' ＋ '+b+' ＝ '+sum+'　'+(hit?'达到':'未达到')+'门槛 '+h);
      return [art,'分数由输入指定，图形只示意两条线索。加权和达到门槛就输出“目标”。',
        '模型给出的标签由权重和门槛决定。要检验准确性，需另拿已知类别、且没有参与调参的样本核对。一个判断器只是网络中一个计算单元的简化示意。'];
    });
  add('access','信息科技/账号、身份与权限|信息科技/数字交流与协作|信息科技/文件与备份',
    '小组改稿以后，哪一份还在？','画报有原稿和修改稿。切换协作成员、编辑权限和备份方式，比较误删以后能找回什么。',
    [choose('当前成员',['主编','组员','访客']),choose('组员权限',['阅读','编辑'],1),choose('留存',['仅当前稿','另存原稿','保留两稿'],1),choose('阶段',['发起修改','原位置误删'])],'检查身份和副本',([who,role,k,d])=>{
      const canEdit=who===0||who===1&&role===1,rev=canEdit?2:1,archive=k===2?rev:k;
      const page=(x,v,name)=>place(x,75,rect(-46,-53,92,108,paper,10,v?jade:gray,1.5)+
        (v?rect(-32,-39,64,29,v===2?mint:sky)+dot(-12,-24,9,v===2?ochre:blue)+
          repeat(3,i=>line(-32,2+i*10,28-i*7,2+i*10,gray,3))+txt(0,42,'第 '+v+' 稿',ink,13):txt(0,5,'空',gray,17))+
          txt(0,75,name));
      return [rect(6,6,348,151,sky,14)+person(50,101,[jade,blue,ochre][who],1.65)+txt(50,139,['主编','组员','访客'][who])+
        arrow(80,76,101,76)+page(158,d?0:rev,'原位置')+page(286,archive,'独立备份')+note(canEdit?'允许修改　已写入第二稿':'仅可阅读　原稿未变'),
        '本例主编可以编辑，访客只读。'+(d?'原位置的文件已删除。':'修改发生在原位置。')+'独立备份与原位置分开保存。',
        d&&!archive?'没有保留独立副本，本模型中无法恢复。':archive<rev?'仍缺最新版本。备份创建的时间决定可恢复的内容。':'核对身份能判断是否可以修改，核对备份内容能判断可以恢复到哪一稿。'];
    });
  add('web-path','信息科技/域名与网络资源|信息科技/网页结构与资源路径|信息科技/设备、应用与输入方式',
    '页面打开了，插图为什么没出现？','用虚构的班刊目录测试插图路径。点文件夹切换网页位置，再选择页面里的图片地址。',
    [choose('页面位置',['首页','专栏']),choose('引用',['图册/花','上级/图册/花','站点根/图册/花']),choose('资源',['存在','已移走'])],'沿目录查找目标',([folder,k,gone])=>{
      const ok=!gone&&(k===2||folder===k);
      const art=card(6,7,192,149)+line(24,36,24,120,gray,2)+
        repeat(3,i=>line(24,53+34*i,47,53+34*i,gray,2))+
        txt(22,28,'class.example',blue,14,'start')+tap(0,0,chip(106,53,128,'首页',!folder))+
        tap(0,1,chip(106,87,128,'专栏 / 页面',folder))+chip(106,121,128,gone?'图册 / 空':'图册 / 花',ok)+
        card(205,7,148,149)+rect(217,19,124,22,sky,5)+txt(279,35,folder?'专栏':'首页')+
        (ok?line(279,83,279,129,jade,6)+repeat(6,i=>place(279,82,dot(0,-21,14,orange),1,60*i))+dot(279,82,14,gold):
          rect(225,55,108,74,light,5)+txt(279,96,'图片缺失',coral))+
        note(ok?'引用和文件位置吻合':gone?'引用的文件已不在原处':'起点不同，指向另一位置');
      return [art,'“图册/花”从当前页面所在文件夹出发。“上级”先回到父目录。“站点根”始终从最上层出发。本例站点根的上一级不可用。',
        '网页和图片是两个资源。目录移动会影响相对引用。页面能显示文字，还需单独检查图片引用的起点与文件是否存在。'];
    });
  add('token-window','信息科技/词元与上下文|信息科技/策略与反馈奖励',
    '短窗口会忘掉哪条规则？','机器人读到一段约定后再选门。移动读取位置，改变它一次能保留的词块数，比较选择和反馈。',
    [range('读到第几块',1,8,8,'块'),range('保留',2,8,4,'块'),choose('选择',['蓝门','黄门'])],'还能看见最初的条件吗？',([n,w,c])=>{
      const words=['约定','蓝门','得分','黄门','不得分','现在','选一扇','门'],start=Math.max(0,n-w);
      const art=rect(6,6,348,149,night,12)+words.map((s,i)=>{
        const x=51+85*(i%4),y=i<4?36:79;
        return tap(0,i+1,rect(x-38,y-17,76,34,i>=n?'#284763':i<start?'#577281':ivory,7)+txt(x,y+5,i<n?s:'…',i>=start&&i<n?ink:paper));
      }).join('')+tap(2,0,chip(115,126,105,'选蓝门',!c))+tap(2,1,chip(246,126,105,'选黄门',c))+
        note(n<8?'尚未读完':c?'本轮反馈　0 分':'本轮反馈　1 分');
      return [art,'浅色块是当前保留的上下文。'+(start<=1&&n>=3?'能直接读到蓝门得分。':'当前窗口没有完整保留“蓝门得分”。'),
        '图中分块是教学约定，真实模型的词元不一定等于一个词。扩大窗口可能保留更多提示。一次得分只评价本轮选择，还不能证明学会了规则。'];
    });
  return bank;
})();
