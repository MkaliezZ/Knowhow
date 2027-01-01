// Companion models for information technology, median and English sequences. Diagrams use local,
// hypothetical observations. Earlier exercises are independent of these controls.
const reasoning880Labs=(()=>{
  const {labs,lab,choose:C,range:R,rect:b,dot:d,line:l,txt:t,path:p,place:at,repeat:r,tap,grip,drag,chip,person,tree,ink,jade,teal,mint,blue,sky,gold,ochre,orange,coral,paper,ivory}=projectLabKit('observation-880');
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
  const toggle=(i,n,labels,y=176,base=0)=>r(labels.length,j=>{
    const w=344/labels.length;return tap(i,j+base,chip(8+w*(j+.5),y,w-6,labels[j],n===j));
  });
  const add=(id,title,prompt,controls,draw)=>lab(id,title,'evidence-880-'+id,prompt,controls,'解释观察结果',draw);
  const paperCard=(x,y,w,h,fill=paper,stroke='none')=>b(x,y,w,h,fill,7,stroke,1.4);
  const thin=(x,y,str,c=ink,s=13)=>t(x,y,str,c,s);
  const pathline=(points,c=jade,w=2.7)=>points.slice(1).map(([x,y],i)=>l(...points[i],x,y,c,w)).join('');
  const indexRow=(list,curr,y=128)=>r(list.length,j=>{
    const size=316/list.length,x=22+(j+.5)*size;
    return tag(x,y,size-6,list[j],curr===j?gold:paper,ink);
  });
  const badge=(x,y,txt,c=jade,fg=paper)=>d(x,y,15,c)+thin(x,y+5,txt,fg,15);
  const book=(x,y,c)=>at(x,y,b(-22,-15,44,30,c,4)+b(-18,-10,40,19,mist,2)+l(-15,13,-15,-13,blue,2));
  const plant=(x,y,wet)=>at(x,y,p('M-18 -2L-14 19H14L18 -2Z',ochre)+b(-21,-6,42,8,orange,2)+
    l(0,-5,0,-31,jade,3)+p('M0 -15Q-18 -12 -19 -31Q-3 -31 0 -15M0 -23Q18 -19 20 -38Q3 -37 0 -23',olive)+
    (wet?d(8,-8,3,water)+d(-12,-11,3,water)+d(-7,-18,2,blue):''));

  add('english.family-before-after-routine-sequence','先读整句，再排时间','点 before 或 after，看看句中先提到的活动一定先做吗？沿时间线移动黄点，核对家里的约定。',
    [C('连接词',['before','after']),R('时间线',1,2,1)],([k,i])=>{
      const first=k?'read':'play';
      const now=i===1?first:first==='read'?'play':'read';
      const scene=field()+tag(180,25,318,'I play '+(k?'after':'before')+' I read.',ocean)+
        r(2,j=>{
          const x=93+174*j,read=j!==k;
          return tap(1,j+1,paperCard(x-72,49,144,93,i===j+1?ivory:paper,i===j+1?ochre:shadow)+
            (read?book(x-4,93,blue)+book(x+3,86,teal):d(x,88,23,orange,ink)+p('M'+(x-21)+' 80q17 3 21 30M'+x+' 66q-2 26 21 30','none',paper,2.8))+
            thin(x,130,(j?'Then ':'First ')+(read?'read':'play'),ink,15));
        })+track(1,i,1,2,93,267);
      return [scene,'第 '+i+' 步是 '+now+'。句子先出现 play，实际先做的是 '+first+'。',
        'play before I read 表示先玩后读。play after I read 表示先读后玩。找出连接词两侧的动作，再定时间顺序。'];
    });
  add('english.give-landmark-route-in-order','经过路标后在哪里转弯','从家向右走。换一个路标，拖动行程，比较 turn left at the bank 和 turn left at the park 的终点。',
    [C('转弯处',['bank','park']),R('走过的街区',0,4,2)],([k,n])=>{
      const x=k?293:166,dist=2+k;
      const here=n<=dist?[39+(x-39)*n/dist,132]:[x,132-72*(n-dist)/(4-dist)];
      const fig=field('#eef4df')+l(28,132,332,132,paper,26)+r(2,j=>{
        const xx=166+127*j;
        return tap(0,j,l(xx,132,xx,43,paper,26)+tag(xx,22,99,j?'Museum':'Library',k===j?jade:blue)+
          (j?tree(xx-38,96,.91):b(xx-73,73,55,30,paper,2)+p('M91 74L120 55L150 74Z',blue))+
          thin(xx-42,115,j?'Park':'Bank',ink,13));
      })+tag(47,77,63,'Home',ocean)+l(39,132,here[0],132,teal,4)+l(here[0],132,...here,teal,4)+
        arrow(x+14,118,x+14,86,clay,2)+d(...here,9,gold,ink,2)+track(1,n,0,4,39,305);
      return [fig,'Go straight. Turn left at the '+(k?'park':'bank')+'. '+(n===4?'You are at the '+(k?'museum.':'library.'):n===dist?'现在应向左转。':'黄点标出行进位置。'),
        '转弯前身体朝图的右边，所以左转后沿图向上。先找转弯的路标，再查沿这条路能到哪里。'];
    });
  add('english.plant-care-read-and-do-sequence','照着植物卡做两步','两盆纸上植物在窗边。点选第二个动作，拖动回放。句中的 them 指谁？',
    [C('第二句',['Water them.','Draw them.']),R('读到第几句',1,2,1)],([k,n])=>{
      const fig=field()+b(9,10,342,135,'#d8eaf0',8)+l(131,10,131,142,paper,7)+b(10,129,340,16,'#e9cca1')+
        plant(61,108,!k&&n===2)+plant(164,108,!k&&n===2)+
        (n===2?k?paperCard(204,63,52,56)+at(217,98,plant(0,0,false),.38)+at(242,98,plant(0,0,false),.38):
        r(2,j=>r(3,i=>d(57+103*j+7*i,32+9*i,3,blue))):'')+
        tap(1,1,tag(120,23,202,'First, look at the plants.',n===1?jade:ocean))+
        tap(1,2,tag(265,46,165,k?'Then, draw them.':'Then, water them.',n===2?jade:ocean))+
        track(1,n,1,2,70,290);
      return [fig,n===1?'First, look at the plants.':k?'Then, draw them.':'Then, water them.',
        'first 指向第一步，then 接着说下一步。them 在两种卡片里都指前一句的 the plants。'];
    });
  add('math.median-ordered','移动一个数，中间的数会跟着走吗','黄框跟踪可变的数。切换奇偶项数，让原位置连到排好序的位置，看中位数取自哪里。',
    [R('黄框内的数',0,20,9),C('总项数',['五项','六项'])],([v,k])=>{
      const list=[7,2,11,18,v,...(k?[4]:[])],count=list.length;
      const sorted=list.map((a,j)=>({a,j})).sort((a,b)=>a.a-b.a||a.j-b.j);
      const pos=i=>180+(i-(count-1)/2)*53;
      const middle=sorted.slice(2,3+k).map(e=>e.a),answer=middle.reduce((m,n)=>m+n)/(k+1);
      const fig=field()+r(count,i=>l(pos(sorted[i].j),48,pos(i),104,sorted[i].j===4?ochre:shadow,sorted[i].j===4?3:1.5))+
        r(count,i=>tag(pos(i),31,44,list[i],i===4?gold:paper,ink)+tag(pos(i),113,44,sorted[i].a,i>=2&&i<=2+k?jade:paper,i>=2&&i<=2+k?paper:ink)+
        (sorted[i].j===4?b(pos(i)-23,98,46,30,'none',7,ochre,2):''))+
        t(180,151,(k?'('+middle.join(' + ')+') ÷ 2 = ':'中位数 = ')+answer,ink,16)+track(0,v,0,20,34,326,180);
      return [fig,'从小到大排列为 '+sorted.map(e=>e.a).join('、')+'。中位数是 '+answer+'。',
        k?'六项取排好序的第 3 和第 4 个数的平均数。结果不一定是原来某一项。':'五项取排序后第 3 个数。即使一个极端值继续变大，中间那一项也可能保持原值。'];
    });
  add('it.count-code-capacity-with-a-fixed-symbol-set','给十二个班分配标记','每格可以重复使用同一组符号，左端也能填 0。换符号数和格数，查看前十二个可分配标记。',
    [R('每格可选符号数',2,10,3),R('标记位数',1,4,2)],([n,k])=>{
      const count=n**k;
      const fig=field()+r(12,i=>{
        const x=53+i%4*85,y=34+43*Math.floor(i/4),ok=i<count;
        return tag(x,y,76,ok?i.toString(n).padStart(k,'0'):'空缺',ok?i%2?jade:blue:clay);
      })+track(0,n,2,10,36,326,172);
      return [fig,Array(k).fill(n).join(' × ')+' = '+count+' 个。'+(count>=12?'够用，给十二个班分完还剩 '+(count-12)+' 个。':'还差 '+(12-count)+' 个。'),
        '每多一格，原有的每一种标记都能接上这组符号中的任意一个。若有禁用编号，需另扣除。'];
    });
  add('it.encode-and-reconstruct-an-image-with-a-shared-scan-order','同一串格子，为什么拼成不同图案','点左图翻转一个像素，换左右两端读图的顺序。核对右侧图案有没有复原。',
    [R('翻转第几格',0,9,0),C('读出',['逐行','逐列']),C('还原',['逐行','逐列'])],([n,a,c])=>{
      const cells=[1,1,1,1,0,0,0,1,0].map((v,i)=>i+1===n?1-v:v);
      const pos=(i,k)=>k?(i%3)*3+Math.floor(i/3):i;
      const code=cells.map((_,i)=>cells[pos(i,a)]),out=cells.map((_,i)=>code[pos(i,c)]),diff=out.filter((v,i)=>v!==cells[i]).length;
      const fig=field()+r(2,k=>r(9,i=>{
        const x=22+201*k+38*(i%3),y=19+38*Math.floor(i/3),on=(k?out:cells)[i];
        const shape=b(x,y,36,36,on?ocean:paper,5,k&&out[i]!==cells[i]?orange:!k&&n===i+1?gold:shadow,2)+t(x+18,y+23,pos(i,k?c:a)+1,on?paper:ink,13);
        return k?shape:tap(0,n===i+1?0:i+1,shape);
      }))+arrow(148,76,210,76,jade,3)+tag(180,170,224,code.join('  '));
      return [fig,'格内数字表示顺序。深色为 1，白色为 0。接收图与原图相差 '+diff+' 格。',
        a===c?'按相同顺序放回原位置，就能还原。':'逐行先向右，逐列先向下。即使某张对称图恰好相同，也要约定顺序。'];
    });
  add('it.infer-a-period-from-a-time-ordered-log','提示灯的下一分钟','拖动时刻，点灯组观察每轮相同位置。先猜下一个颜色，再点开遮挡。',
    [R('已经过的分钟',3,11,6),C('周期',['蓝白白','蓝蓝白金']),C('下一格',['先猜','揭开'])],([n,k,h])=>{
      const cycle=k?[blue,blue,paper,gold]:[blue,paper,paper],len=cycle.length;
      const fig=field()+r(12,i=>{
        const x=44+54*(i%6),y=40+68*Math.floor(i/6),show=i<n||i===n&&h;
        return tap(2,1,b(x-21,y-25,42,56,i===n?gold:i<n?mint:shadow,6)+
          d(x,y-5,14,show?cycle[i%len]:snow,ink)+(!show?thin(x,y,'?'):'')+thin(x,y+25,i+1)+
          (i%len===n%len?l(x-15,y+33,x+15,y+33,clay,3):''));
      })+track(0,n,3,11);
      return [fig,'每 '+len+' 分钟一轮。第 '+(n+1)+' 分钟在这一轮排第 '+(1+n%len)+'。'+(h?'应是'+(cycle[n%len]===blue?'蓝灯':cycle[n%len]===gold?'金灯':'白灯')+'。':''),
        '只对照间隔相同的时段。本例已经给定重复规则，标线处都处在一轮中的相同位置。'];
    });
  add('it.count-work-as-collection-grows','十个数一定要做十次加法吗','把第一张数卡直接放进记录格，向右拖动计数。换一组规模，查看完成合计需要几次加法。',
    [R('从 1 累加到',2,12,10),R('已做加法',0,11,4)],([n,h])=>{
      const j=Math.min(h,n-1),sum=(j+2)*(j+1)/2;
      const fig=field()+r(n,i=>tag(41+i%6*55,32+42*Math.floor(i/6),45,i+1,i===0?blue:i<=j?jade:paper,i<=j?paper:ink))+
        tag(98,123,155,'记录 '+sum,ocean)+tag(263,123,151,'加法 '+j+' 次',jade)+track(1,h,0,11);
      return [fig,'已读 '+(j+1)+' 张，记录是 '+sum+'。'+(j+1===n?'已结束。':'还差 '+(n-j-1)+' 次加法。'),
        '第一张只赋初值。此后每多一张，增加一次加法。按这个办法，处理 '+n+' 张需要 '+(n-1)+' 次加法。'];
    });

  const halve=(n,t)=>{
    let lo=1,hi=n;const seq=[];
    while(lo<=hi){
      const mid=Math.floor((lo+hi)/2);seq.push([lo,hi,mid]);
      if(mid===t)break;
      if(mid<t)lo=mid+1;else hi=mid-1;
    }
    return seq;
  };
  add('it.benchmark-two-search-methods-fairly','两种查法谁先翻到目标','同一本按序编号的十二页小册子，一种从头翻，一种先翻中间。点页码更换要找的一页。',
    [R('目标页',1,12,9),C('标记',['翻过的页','翻查次序'])],([v,k])=>{
      const seq=[Array.from({length:v},(_,i)=>i+1),halve(12,v).map(q=>q[2])];
      const fig=field()+r(2,j=>{
        const y=12+j*73;
        return t(24,y+16,(j?'每次取中间偏左':'从第一页顺次找')+'　'+seq[j].length+' 次',ink,14,'start')+
          r(12,i=>{
            const rank=seq[j].indexOf(i+1),x=17+27.5*i,fg=rank===-1||i+1===v?ink:paper;
            return tap(0,i+1,b(x,y+25,24,35,i+1===v?gold:rank<0?paper:j?blue:jade,4)+
              thin(x+12,y+47,k?(rank===-1?'·':rank+1):i+1,fg,12));
          });
      })+track(0,v,1,12,29,331);
      return [fig,'同找第 '+v+' 页，按翻开一页算一次。顺次 '+v+' 次，取中 '+seq[1].length+' 次。',
        '取中的方法依赖有序编号。换成第一页试试，单个例子不能说明在所有位置都更快。'];
    });
  add('it.identify-signal-in-rule-action-out','纸面小车的转弯决定','点路牌换方向，再分步播放。记录小车看到了什么、怎样判断和最后做了什么。',
    [C('看到的路标',['左转','右转']),R('运行步骤',1,3,2)],([k,n])=>{
      const s=k?1:-1;
      const fig=field()+b(16,24,328,43,shadow)+b(159,24,42,112,shadow)+
        l(35,46,325,46,paper,2,'9 8')+l(180,65,180,131,paper,2,'9 8')+
        tap(0,1-k,b(59,78,56,57,blue,8)+arrow(87-16*s,105,87+16*s,105,paper,4))+
        (n===2?arrow(180,46,180+s*49,46,clay,4):'')+
        at(n===3?180+s*100:180,n===3?46:107,b(-13,-22,26,44,jade,5)+b(-10,-14,20,12,sky,2)+d(-7,-18,3,gold)+d(7,-18,3,gold),1,n===3?s*90:0)+
        (n===2?tag(271,110,112,k?'判断向右':'判断向左',ocean):'')+toggle(1,n-1,['输入','判断','输出'],176,1);
      return [fig,['','输入是路牌给出的方向。','按规则判断向'+(k?'右':'左')+'。','小车已经向'+(k?'右':'左')+'转。'][n],
        '输入来自外部，判断按给定规则加工输入，输出是传给执行部分的动作指令。'];
    });
  add('it.separate-two-state-signal-from-measured-value','台灯开关与旋钮','点按开关，再拖动旋钮角度。熄灯时，角度记录还在吗？',
    [C('开关',['关','开']),R('旋钮角度',0,180,105,'°')],([k,n])=>{
      const angle=(n-90)*Math.PI/180;
      const fig=field()+d(98,93,65,shadow)+d(98,93,57,paper)+
        r(13,i=>at(98,93,l(0,-51,0,-43,ink,2),1,-90+i*15))+
        l(98,93,98+40*Math.sin(angle),93-40*Math.cos(angle),ochre,4)+d(98,93,6,ink)+t(98,124,n+'°',ink,17)+
        tap(0,1-k,b(215,116,100,39,k?jade:blue,20)+d(k?292:238,136,15,paper))+
        (k?d(266,61,34+n/18,ivory,gold,2):'')+d(266,61,29,k?gold:shadow,ink)+b(251,84,30,12,ink,3)+track(1,n,0,180);
      return [fig,'开关量为 '+k+'，角度为 '+n+'°。'+(k?'灯亮着。':'断开时仍可调旋钮。'),
        '开关只有两种状态，旋钮可在区间内连续转动。这里按整度显示，是对角度的离散记录。'];
    });
  add('it.turn-measurement-into-switch-by-threshold','光照刚好等于 40 时灯亮吗','拖动阈值附近的光照读数，换成包含等号的规则，比较临界位置的灯。',
    [R('光照读数',34,46,40),C('亮灯条件',['低于 40','不超过 40'])],([n,k])=>{
      const test=i=>k?i<=40:i<40;
      const fig=field()+b(20,21,160,54,mint)+b(180,21,160,54,ivory)+
        r(13,j=>{
          const x=30+j*25,q=34+j;
          return tap(0,q,d(x,47,10,test(q)?gold:shadow,ink)+thin(x,94,q,ink,11));
        })+l(180,14,180,80,clay,1.5,'4 5')+p('M'+(30+25*(n-34))+' 102l-7 10h14Z',ink)+
        tag(180,135,217,'读数 '+n+'　'+(test(n)?'灯亮':'灯灭'),test(n)?jade:blue)+track(0,n,34,46,30,330);
      return [fig,'黄色为亮，灰色为灭。39、40、41 依次为 '+[39,40,41].map(v=>test(v)?'亮':'灭').join('、')+'。',
        '规则差别只出现在等于阈值的位置。检查边界时把它和相邻两项一起试。'];
    });
  add('it.combine-switch-conditions-and-or-not','怎样接通展示牌的两个条件','点按 A、B 切换状态，再选择逻辑。右边的灯亮起时，追踪哪些输入变成了 1。',
    [C('A',['A 关','A 开']),C('B',['B 关','B 开']),C('组合',['与','或','非 A'])],([a,c,k])=>{
      const on=[a&&c,a||c,1-a][k],color=n=>n?jade:'#a6b9b9';
      const fig=field()+r(2,i=>{
        const v=i?c:a,y=44+64*i,off=k===2&&i===1;
        return tap(i,1-v,l(80,y,155,y,off?shadow:color(v),4,off?'4 6':'')+
          b(18,y-20,79,40,off?shadow:color(v),9)+t(57,y+5,(i?'B':'A')+' = '+v,ink,14));
      })+paperCard(140,23,74,105,paper,teal)+t(177,81,['与','或','非'][k],ink,20)+l(215,76,282,76,color(on),5)+
        d(302,76,30,on?gold:shadow,ink,2)+thin(302,82,on,ink,18)+toggle(2,k,['与','或','非 A']);
      return [fig,'A 为 '+a+'，B 为 '+c+'。当前输出为 '+on+'，灯'+(on?'亮':'灭')+'。',
        ['两个输入都为 1 时才亮。','至少一个为 1 就亮，两个都是 1 也亮。','非 A 只反转 A，虚线表示 B 不参与。'][k]];
    });
  add('it.test-controller-with-recorded-input-sequence','排风器第一次在哪一帧偏离','输入按固定次序回放。预期规则是达到 28 ℃ 启动，观察实际输出，标出第一次不同。',
    [R('回放到第几帧',1,6,4),C('模拟器',['达到 28','超过 28','延后一帧'])],([n,k])=>{
      const x=[27,28,29,28,26,30],expect=x.map(t=>t>=28);
      const actual=x.map((t,i)=>k===2?i>0&&expect[i-1]:k===1?t>28:t>=28);
      const fail=actual.findIndex((v,i)=>i<n&&v!==expect[i]);
      const fig=field()+r(3,j=>thin(35,42+41*j,['温度','预期','实际'][j]))+
        r(6,i=>{
          const a=86+i*46;
          return tap(0,i+1,paperCard(a-20,14,41,132,i<n?paper:shadow,i===fail?clay:'none')+
            thin(a,42,i<n?x[i]:'·')+(i<n?r(2,j=>d(a,78+j*41,13,(j?actual:expect)[i]?gold:snow,ink,1)):''));
        })+track(0,n,1,6,86,316);
      return [fig,(fail<0?'到当前帧都符合。':'第 '+(fail+1)+' 帧首次不同。')+'黄色表示启动，白色表示停止。',
        '先单独计算预期，再沿同一输入次序核对实际数据。相等判断错误和延迟都可能在第 2 帧出错，继续看后面。'];
    });
  add('it.protocol-encode-order-reassemble','三张消息卡怎样拼回来','三张纸卡按不同次序到达。展开号码，试试看按到达次序排和按编号排有什么区别。',
    [R('收到的张数',1,3,3),C('到达顺序',['三一二','二三一']),C('读取',['按到达','按编号'])],([n,k,order])=>{
      const parts=['窗边','有棵','小树'],idx=(k?[1,2,0]:[2,0,1]).slice(0,n),dest=i=>order?idx[i]:i;
      const text=[0,1,2].map(j=>parts[idx.find((_,i)=>dest(i)===j)]||'□□').join('');
      const fig=field()+r(n,i=>l(70+i*110,52,70+110*dest(i),105,idx[i]===0?ochre:teal,3))+
        r(3,i=>tag(70+110*i,36,92,i<n?(idx[i]+1)+' '+parts[idx[i]]:'未到',i<n?blue:shadow,i<n?paper:ink)+
          tag(70+110*i,120,92,text.slice(2*i,2*i+2),ocean))+track(0,n,1,3,70,290);
      return [fig,'下排按所选规则显示“'+text+'”。'+(n<3?'还有 '+(3-n)+' 张没收到。':'三张已到齐。'),
        '约定符号与文字的对应后再分段。编号用来区分位置，收到后先核对是否完整，再按顺序拼接和显示。'];
    });
  add('it.encode-color-pixels-with-a-palette','小图标要用多少位','改变格图的列数，再增加色表长度。点一格看统一位长下的写法。只计算颜色数据。',
    [R('列数',2,8,5),C('可选色数',['2 色','4 色','8 色']),R('选取位置',1,8,2)],([n,k,q])=>{
      const palette=[paper,jade,blue,gold,orange,purple,clay,water],pos=Math.min(q,n),m=2**(k+1);
      const col=(i,j)=>(i+j*3)%m;
      const fig=field()+r(2,j=>r(n,i=>{
        const x=180+(i-n/2)*38,shade=col(i,j);
        return tap(2,i+1,b(x,18+j*40,36,36,palette[shade],4,i===pos-1?ink:shadow,i===pos-1?2:1)+
          thin(x+18,41+j*40,shade.toString(2).padStart(k+1,'0'),[0,3,7].includes(shade)?ink:paper,12));
      }))+r(m,j=>d(180+30*(j-(m-1)/2),118,10,palette[j],ink))+tag(180,161,252,(2*n)+' 格 × '+(k+1)+' 位 = '+2*n*(k+1)+' 位');
      return [fig,'第 '+pos+' 列上下两格分别为 '+[0,1].map(j=>col(pos-1,j).toString(2).padStart(k+1,'0')).join('、')+'。每格用 '+(k+1)+' 位。'+(pos<q?'位置已按最右一列显示。':''),
        '同一格数换色表，改变的是每格位数。实际文件还可能含宽高、色表等信息，本例按未压缩的定长色码计算。'];
    });
  const stock=[['A','东',5],['B','西',8],['C','东',12],['D','西',3],['E','东',7]];
  add('it.filter-records-by-field-conditions','表里少掉的记录去哪了','改变库房和最低数量。淡灰行被筛掉，点行使最低数量恰好等于这条记录。',
    [R('最低数量',3,12,7),C('库房',['东','西','全部'])],([v,k])=>{
      const selected=[];
      const fig=field()+r(5,i=>{
        const [key,site,num]=stock[i],ok=num>=v&&(k===2||site===['东','西'][k]),y=20+30*i;
        if(ok)selected.push(key);
        return tap(0,num,b(16,y-13,328,27,ok?mint:paper,4)+thin(43,y+5,key)+thin(101,y+5,site+'库')+
          b(136,y-6,10*num,12,ok?jade:shadow,2)+thin(277,y+5,num)+thin(317,y+5,ok?'留':'隐',ok?jade:clay));
      })+l(136+v*10,6,136+v*10,155,ochre,2,'3 3')+track(0,v,3,12);
      return [fig,'同时符合两个条件的记录有 '+selected.length+' 条。'+(selected.length?selected.join('、'):'本次为空。'),
        '筛选保留完整行，原始记录还在。等于最低数量的行也符合数量条件，仍要看地点。'];
    });

  add('it.sort-whole-records-and-average-a-range','表格重排后仍是同一组数吗','按气温重排记录，点日期切换它是否参加平均。比较顺序和计算范围各自带来的影响。',
    [C('行顺序',['按日期','按气温']),C('不计入',['都计入','周一','周二','周三'])],([k,q])=>{
      const rows=[['周一',22],['周二',18],['周三',20]].map(([name,v],i)=>({name,v,i}));
      if(k)rows.sort((a,b)=>a.v-b.v);
      const part=rows.filter(a=>a.i+1!==q),sum=part.reduce((s,a)=>s+a.v,0);
      const fig=field()+rows.map(({i,name,v},j)=>{
        const y=32+j*42,ok=i+1!==q;
        return tap(1,ok?i+1:0,b(18,y-18,324,35,ok?paper:shadow,5)+thin(52,y+4,name)+
          b(91,y-6,7*v,12,[blue,jade,purple][i],3)+thin(268,y+5,v+'℃')+thin(316,y+5,ok?'取':'略'));
      }).join('')+tag(180,167,272,'平均 '+sum+' ÷ '+part.length+' = '+(sum/part.length)+' ℃');
      return [fig,'参加平均的日期是 '+part.map(a=>a.name).join('、')+'，平均为 '+sum/part.length+' ℃。',
        '整行一起移动，日期与气温仍一一对应。重排本身不改变均值。计算前先确定哪些天属于问题的范围。'];
    });
  add('it.compare-multiple-scores-on-radar-axes','在同一根轴上比较','两款书包都用 1 至 5 分，分越高越合适。点三个轴端换用途，再改变甲的收纳分。',
    [C('看哪一轴',['轻便','牢固','收纳']),R('甲的收纳分',1,5,3)],([k,n])=>{
      const val=[[5,3,n],[3,4,4]];
      const point=(i,v)=>[171+v*13*Math.sin(circle*i/3),94-v*13*Math.cos(circle*i/3)];
      const ring=(a,c,fill='none',width=1)=>p('M'+a.map((v,i)=>point(i,v).join(' ')).join('L')+'Z',fill,c,width);
      const fig=field()+r(5,j=>ring([j+1,j+1,j+1],shadow))+
        r(3,i=>l(171,94,...point(i,5),i===k?ochre:shadow,i===k?3:1))+
        ring(val[0],jade,'#006e6120',2)+ring(val[1],purple,'#70477d20',2)+
        r(3,i=>tap(0,i,tag(...[[171,15],[262,142],[80,142]][i],76,['轻便','牢固','收纳'][i],i===k?gold:paper,ink)))+
        tag(55,55,67,'甲 '+val[0][k],jade)+tag(289,55,67,'乙 '+val[1][k],purple)+track(1,n,1,5);
      return [fig,'同一轴上，甲 '+val[0][k]+' 分，乙 '+val[1][k]+' 分。'+(val[0][k]===val[1][k]?'这一项相同。':(val[0][k]>val[1][k]?'甲':'乙')+'得分更高。'),
        '先明确使用需求，沿同一轴、同一量表读取。轮廓面积不能直接代替各项要求。'];
    });
  add('it.read-trend-on-a-time-axis','看一周的起点和终点就够吗','点一天再拖动读数。高亮当天和前一天间的线段，对照一周的首末差。',
    [R('查看第几天',2,7,4),R('第 4 天读数',4,14,6)],([n,v])=>{
      const a=[5,7,9,v,10,12,13],pt=i=>[32+49*i,135-7*a[i]],s=a[n-1]-a[n-2];
      const fig=field()+r(4,i=>l(25,135-i*35,339,135-i*35,shadow,1))+
        pathline(a.map((_,i)=>pt(i)),blue)+l(...pt(n-2),...pt(n-1),ochre,4)+
        r(7,i=>{
          const [x,y]=pt(i);
          return tap(0,Math.max(i+1,2),d(x,y,6,i===n-1?gold:paper,ink)+thin(x,y-11,a[i])+thin(x,150,'第'+(i+1)+'天',ink,11));
        })+track(1,v,4,14);
      return [fig,'第 '+(n-1)+' 至 '+n+' 天'+(s<0?'回落 '+(-s):s?'增加 '+s:'不变')+'。第 1 天到第 7 天净增 8。',
        '横轴每格都是一天。整体上升和某一段回落可以同时成立，描述趋势时要说明起止时刻。'];
    });
  add('it.choose-a-part-to-whole-display','份额相同，人数也相同吗','每人只选一项。拖动阅读人数，余下的画画。切换班级总人数，比较圆心角和人数。',
    [R('阅读人数',0,20,10),C('班级总人数',['20 人','40 人'])],([n,k])=>{
      const total=20+20*k,f=n/total,rad=f*circle;
      const pie=f===1?d(103,84,65,jade):!f?'':p('M103 84V19A65 65 0 '+(f>.5?1:0)+' 1 '+(103+65*Math.sin(rad))+' '+(84-65*Math.cos(rad))+'Z',jade);
      const fig=field()+d(103,84,65,sky,ink)+pie+
        l(103,84,103+65*Math.sin(rad),84-65*Math.cos(rad),ink,2)+
        tag(259,46,143,'阅读 '+n+' 人',jade)+tag(259,83,143,'画画 '+(total-n)+' 人',sky,ink)+
        t(259,129,fmt(100*f)+'% · '+fmt(360*f)+'°',ink,17)+track(0,n,0,20);
      return [fig,'阅读占 '+n+' ÷ '+total+' = '+fmt(100*f)+'%。另一个扇形占 '+fmt(100-100*f)+'%。',
        '把 20 人中的 5 人和 40 人中的 10 人对照，两次都是四分之一。若允许一人选多项，先确定分母能否按人数统计。'];
    });
  add('it.narrow-an-ordered-search-after-each-comparison','中间一项能排除哪边','点选目标卡号，向后回放。再把最小值移到最右侧，观察沿用同一判断会怎样。',
    [R('目标编号',1,11,2),R('运行到第几轮',1,4,2),C('摆放',['有序','首尾对调'])],([v,n,k])=>{
      const a=[1,2,3,4,5,6,7,8,9,10,11];if(k)[a[0],a[10]]=[11,1];
      let lo=0,hi=10,mid=5,found=false,steps=0,old;
      while(lo<=hi&&steps<n&&!found){
        old=[lo,hi];mid=Math.floor((lo+hi)/2);steps++;
        if(a[mid]===v)found=true;else if(a[mid]<v)lo=mid+1;else hi=mid-1;
      }
      const lost=a.indexOf(v)<lo||a.indexOf(v)>hi;
      const fig=field()+tag(180,23,195,'目标 '+v+'　·　第 '+steps+' 轮',ocean)+
        r(11,i=>tap(0,a[i],b(16+30*i,61,27,41,i===mid?gold:i<old[0]||i>old[1]?shadow:paper,5,i===a.indexOf(v)?clay:'none',2)+
          thin(29+30*i,86,a[i])+(i>=lo&&i<=hi&&!found?b(16+30*i,113,27,10,jade,2):'')))+
        thin(180,145,found?'已找到':lost?'目标已被误排除':'绿条是留下的区间',lost?clay:ink)+track(1,n,1,4,43,317);
      return [fig,'比较第 '+(mid+1)+' 张的 '+a[mid]+' 与 '+v+'。'+(found?'找到目标。':lost?'目标落在保留范围外。':'剩余 '+(hi-lo+1)+' 项。'),
        k?'首尾对调后顺序已破坏，试找 1 或 11。偶尔查到不代表仍能可靠排除半边。':'左侧都比中间小，右侧都比中间大。目标不等于中间项时才排除一侧。'];
    });
  const row=(a,y,c,ruler=false)=>r(a.length,i=>{
    const w=320/a.length,x=20+w*(i+.5),fill=c(i);
    return (ruler?thin(x,y-23,i+1,blue,12):'')+tag(x,y,w-7,a[i],fill,[jade,blue,clay,purple,ocean].includes(fill)?paper:ink);
  });
  add('it.place-the-smallest-remaining-item-in-selection-sort','最小的数什么时候移到区首','拖动扫描，金色标出暂时最小项，绿色是已固定的部分。观察最后一次比较和实际交换之间的差别。',
    [R('已排好的个数',0,3,1),R('本轮推进',0,6,3)],([q,n])=>{
      const a=[8,2,7,5,1,4];
      const swap=(i,j)=>{[a[i],a[j]]=[a[j],a[i]]};
      for(let i=0;i<q;i++)swap(i,a.indexOf(Math.min(...a.slice(i))));
      const scan=Math.min(5,q+n),small=a.indexOf(Math.min(...a.slice(q,scan+1))),placed=n>5-q;
      const above=row(a,50,i=>i<q?jade:i===small?gold:i<=scan?sky:paper,true);
      if(placed)swap(q,small);
      const fig=field()+above+arrow(20+320*(small+.5)/6,68,20+320*(q+.5)/6,99,placed?jade:ochre,2)+
        row(a,119,i=>i<q+Number(placed)?jade:paper)+track(1,n,0,6);
      return [fig,'上排只扫描。下排已固定 '+(q+Number(placed))+' 项。'+(placed?'本轮交换完成。':'本轮还没交换。'),
        '每轮从未排部分寻找最小项。等全部候选比较完，再把它移到未排区的首位。'];
    });

  add('it.trace-a-neighbor-swap-pass-in-bubble-sort','一轮冒泡后哪些位置确定了','回放交换前和交换后两行。注意下一步用的是哪一行。',
    [R('第几次相邻比较',1,5,2),C('原序列',['交错','逆序'])],([n,k])=>{
      const a=k?[6,5,4,3,2,1]:[5,2,4,1,6,3];
      const step=i=>{if(a[i]>a[i+1])[a[i],a[i+1]]=[a[i+1],a[i]]};
      for(let i=0;i<n-1;i++)step(i);
      const swap=a[n-1]>a[n],focus=i=>[n-1,n].includes(i)?gold:paper;
      const before=row(a,48,focus,true);step(n-1);
      const x=i=>20+(i+.5)*320/6;
      const fig=field()+before+r(2,i=>arrow(x(n-1+i),67,x(n-1+(swap?1-i:i)),105,i?blue:jade,2))+
        row(a,125,i=>n===5&&i===5?jade:focus(i))+track(0,n,1,5);
      return [fig,(swap?'左大右小，交换。':'这一对保持原位。')+'下排为 '+a.join('、')+'。',
        '每次把较大项带到右边。第一轮结束，最大项已经到最右边，其余位置还要继续比较。'];
    });
  add('it.reassemble-ordered-ranges-after-bucket-sorting','落在哪一桶，桶里怎么排','拖动黄色数卡穿过 9 与 10、19 与 20 的边界。再点按阶段对照桶内的顺序。',
    [R('黄色数卡',0,29,10),C('阶段',['入桶','桶内排序','拼接'])],([v,k])=>{
      const list=[27,8,19,v,1,21,13].map((value,i)=>({value,i}));
      const sets=[0,1,2].map(j=>list.filter(x=>Math.floor(x.value/10)===j));
      if(k)sets.forEach(g=>g.sort((a,b)=>a.value-b.value));
      const fig=field()+r(3,j=>{
        const x=10+j*115;
        return paperCard(x,10,108,96,paper)+thin(x+54,31,(10*j)+' 至 '+(10*j+9),ink,14)+
          sets[j].map(({value,i},u)=>b(x+24,39+u*21,60,19,i===3?gold:sky,4)+thin(x+54,53+u*21,value)).join('');
      })+(k===2?row(sets.flat().map(a=>a.value),132,i=>sets.flat()[i].i===3?gold:paper):
        thin(180,136,k?'每桶内部都有序':'桶内保留到达次序'))+track(0,v,0,29);
      return [fig,v+' 进入第 '+(1+Math.floor(v/10))+' 桶。'+(k===2?'拼成 '+sets.flat().map(a=>a.value).join('、')+'。':'看每桶中的前后顺序。'),
        '范围互不重叠，先归桶，再把各桶内部排好，最后按范围由小到大连接。'];
    });
  add('it.advance-a-two-term-recurrence-without-losing-the-old-pair','旧值要保留到哪一步','只用两个格子保存相邻项。先算出下一项，再看第一个格子过早改写会发生什么。',
    [R('第几轮更新',1,7,3),C('更新方式',['同时替换','先覆盖第一格'])],([n,k])=>{
      let a=1,c=2;for(let i=1;i<n;i++)[a,c]=[c,k?2*c:a+c];
      const next=k?2*c:a+c;
      const fig=field()+tag(84,27,119,'旧甲 '+a,blue)+tag(276,27,119,'旧乙 '+c,jade)+
        arrow(264,44,97,111,jade)+arrow(k?276:84,44,253,111,k?clay:blue)+
        tag(262,81,122,(k?c:a)+' + '+c,k?clay:ocean)+tag(84,130,119,'新甲 '+c,jade)+
        tag(276,130,119,'新乙 '+next,k?clay:ocean)+track(0,n,1,7);
      return [fig,'从 1 和 2 开始。第 '+n+' 轮后保留 '+c+' 和 '+next+'。'+(k?'本轮两次用了旧乙。':'本轮先读了两项旧值。'),
        '新甲要取旧乙，新乙要取旧甲与旧乙之和。先算和或临时保存旧甲，可以避免读到被覆盖后的值。'];
    });
  add('it.test-a-one-stroke-route-by-connectedness-and-odd-ends','每座桥都能恰好走一遍吗','点图中央改变连桥，再选起点。先从各点的桥数判断能不能一笔走完，再沿路线回放。交叉处不换桥。',
    [C('桥网',['环线','加一条','加两条','分成两段']),C('起点',['甲','乙','丙','丁']),R('回放步数',0,6,3)],([k,start,n])=>{
      const pts=[[70,31],[290,31],[290,122],[70,122]],names='甲乙丙丁';
      const edges=k===3?[[0,1],[2,3]]:[[0,1],[1,2],[2,3],[3,0],...[[0,2],[1,3]].slice(0,k)];
      const degree=pts.map((_,j)=>edges.filter(e=>e.includes(j)).length);
      function walk(site,used){
        if(used.length===edges.length)return used;
        for(let i=0;i<edges.length;i++){
          if(!edges[i].includes(site)||used.includes(i))continue;
          const result=walk(edges[i].find(v=>v!==site),[...used,i]);
          if(result)return result;
        }
      }
      const tour=walk(start,[]),path=[start];
      for(const i of tour||[])path.push(edges[i].find(v=>v!==path.at(-1)));
      const shown=Math.min(n,path.length-1);
      const fig=field()+edges.map(([a,c],i)=>l(...pts[a],...pts[c],tour?.slice(0,n).includes(i)?jade:shadow,6)).join('')+
        tap(0,(k+1)%4,d(180,76,20,paper,blue)+thin(180,81,'换桥',blue))+
        r(4,j=>tap(1,j,tag(...pts[j],72,names[j]+' · '+degree[j],degree[j]%2?clay:blue)))+
        d(pts[path[shown]][0]+(path[shown]===0||path[shown]===3?-46:46),pts[path[shown]][1],8,gold,ink)+track(2,n,0,6);
      return [fig,'红色表示奇数座桥。'+(tour?'从'+names[start]+'出发，已走 '+shown+' 座。'+path.slice(0,shown+1).map(i=>names[i]).join(' → '):'不能从'+names[start]+'一笔走遍。'),
        k===3?'两段桥互不连通。':k===2?'有四个奇点，不能一笔走完。':k===1?'有两个奇点，必须在它们之间走，起点可选甲或丙。':'各点都是偶数，能从任选一点出发回到原处。'];
    });
  add('it.extend-a-shortest-route-through-reachable-predecessors','最后一段短，整条路就快吗','两条路都通往终点。点上、下分支换参照，再拖动到甲、乙的累计用时，比较总用时。',
    [R('到甲用时',1,9,7),R('到乙用时',1,9,2),C('比较',['只看末段','看全程'])],([a,c,k])=>{
      const total=[a+1,c+4],values=k?total:[1,4],min=Math.min(...values);
      const fig=field()+r(2,i=>{
        const y=37+i*95,m=values[i]===min?jade:shadow;
        return tap(2,1-k,arrow(42,84,163,y,m,4)+arrow(197,y,318,84,m,4)+badge(180,y,i?'乙':'甲',blue)+
          tag(82,y,64,(i?c:a)+' 分',paper,ink)+tag(278,y,64,(i?4:1)+' 分',paper,ink));
      })+badge(31,84,'起',ocean)+badge(329,84,'终',ocean)+toggle(2,k,['只看末段','看全程']);
      return [fig,'全程经甲 '+total[0]+' 分钟，经乙 '+total[1]+' 分钟。'+(total[0]===total[1]?'两条路一样快。':'经'+(total[0]<total[1]?'甲':'乙')+'更快。'),
        '绿色是按当前比较方式选出的路线。到每个前一站的最短时间加上最后一段，取两者中较小的值。'];
    });
  add('it.compute-grid-updates-from-one-saved-generation','新亮起的格子能立刻影响邻居吗','一排七格，下一轮恰有一个相邻亮格才亮，边界外始终灭。比较统一更新与从左向右边算边改。',
    [R('起初亮起的位置',1,7,3),R('已经算到第几格',1,7,5),C('读取',['只读旧行','边读边改'])],([v,n,k])=>{
      const old=Array.from({length:7},(_,i)=>Number(i===v-1)),a=old.slice(),counts=[];
      for(let i=0;i<n;i++){const data=k?a:old;counts.push((data[i-1]||0)+(data[i+1]||0));a[i]=Number(counts.at(-1)===1)}
      const fig=field()+r(7,i=>{
        const x=33+i*49;
        return tap(0,i+1,b(x-20,15,40,121,i===n-1?mint:paper,6)+d(x,38,14,old[i]?gold:shadow,ink)+
          thin(x,80,counts[i]??'·')+(i<n?d(x,111,14,a[i]?gold:shadow,ink):thin(x,115,'?')));
      })+track(1,n,1,7,33,327);
      return [fig,'上排旧值。中间显示读到的亮邻居数。下排已算出 '+a.slice(0,n).join('、')+'。',
        k?'先改左边，新的结果会传入右边的计算。试着回到只读旧行，比较最后两格。':'七个位置都从同一行取数，整行算好后才替换。'];
    });
  add('it.map-a-measured-range-to-output-levels','补光档位有没有接反','拖动输入，查看它落在表的哪一行。对照灯条检查越暗是否补光越多。',
    [R('环境读数',0,100,49),C('控制表',['正常','首尾反接'])],([n,k])=>{
      const j=n<50?0:n<80?1:2,out=k?j:2-j;
      const fig=field()+r(3,i=>{
        const y=30+i*46,m=k?i:2-i;
        return tap(0,[49,50,80][i],paperCard(12,y-18,195,38,i===j?mint:paper)+
          thin(66,y+5,['低于 50','50 至 79','80 及以上'][i])+thin(162,y+5,m+' 档'));
      })+paperCard(230,11,110,135,ocean)+r(2,i=>b(245,25+39*i,80,31,i<out?gold:blue,5))+
        thin(285,132,'输入 '+n,paper,15)+track(0,n,0,100);
      return [fig,'当前输出 '+out+' 档。按题意应为 '+(2-j)+' 档。'+(out===2-j?'本次匹配。':'方向不符。'),
        '这里传感器只报整数。测试 49、50、79、80，既能看边界，也能看两端是否反接。'];
    });
  add('it.count-an-arrival-on-a-state-change','连续三次读到有人，来了几次','感应台起初空着。点时间格回放，留意读数从 0 变为 1 的瞬间。',
    [R('回放到第几次',1,9,7),C('记录',['停留后离开','中间再离开'])],([n,k])=>{
      const a=[0,1,1,k?0:1,1,0,1,1,0],arrived=i=>a[i]&&!a[i-1];
      const points=[[21,111]];
      for(let i=0;i<n;i++)points.push([26+35*i,points.at(-1)[1]],[26+35*i,111-70*a[i]],[56+35*i,111-70*a[i]]);
      const fig=field()+l(23,41,337,41,shadow,1)+l(23,111,337,111,shadow,1)+pathline(points,jade,3)+
        r(9,i=>tap(0,i+1,thin(41+35*i,138,i<n?a[i]:'·')+(i<n&&arrived(i)?d(26+35*i,41,7,gold,ink):'')))+
        track(0,n,1,9,41,321);
      return [fig,'共 '+a.slice(0,n).filter(Boolean).length+' 次读到 1，记录到 '+a.slice(0,n).filter((_,i)=>arrived(i)).length+' 次到达。',
        '金点只标从无到有的变化。连续的 1 可能来自一次停留。采样本身不能判断具体有多少个人。'];
    });

  add('it.apply-a-transition-rule-to-the-current-state','同样一次触碰，下一页一样吗','设置展牌的初始页面，逐次触碰。再放进一次只经过、未触碰的记录。',
    [C('初始页',['简介','详情']),R('事件次数',0,5,2),C('第 2 次事件',['触碰','经过'])],([a,n,k])=>{
      const seq=[a];
      for(let j=1;j<=n;j++)seq.push(j===2&&k?seq.at(-1):1-seq.at(-1));
      const current=seq.at(-1);
      const fig=field()+tap(1,Math.min(5,n+1),paperCard(74,9,212,87,ocean)+
        t(180,34,current?'详情':'简介',paper,17)+
        (current?r(4,i=>l(101,48+10*i,i===3?192:250,48+10*i,mint,4)):d(180,64,20,gold)))+
        r(6,i=>tag(36+58*i,125,53,i>n?'·':seq[i]?'详情':'简介',i>n?shadow:i===n?gold:paper,ink))+
        track(1,n,0,5,36,326);
      return [fig,'从左往右第一格是初始页。第 '+n+' 次事件后显示'+(current?'详情':'简介')+'。',
        '触碰会切换，经过保持原状态。决定下一页时既要看原来的页面，也要看本次发生了什么。'];
    });
  add('it.prioritize-a-stop-condition-in-a-simulation','请求和停止同时出现怎么办','纸上模型规定超过 8 格就暂停并取消原请求。回放读数恢复和重新选择两种情况。',
    [R('模型读数',6,10,9),R('回放步骤',1,3,1),C('原请求',['没有','已选择'],1)],([v,n,k])=>{
      const blocked=v>8,reading=n===1?v:7,run=n===3||(!blocked&&k);
      const fig=field()+paperCard(30,12,93,128,ocean)+r(3,j=>b(38,19+j*39,77,34,j===2&&run?teal:shadow,2))+
        b(50,run?23:100,54,28,run?jade:ochre,3)+thin(77,run?42:119,run?'到达':'待命',paper)+
        r(10,i=>tap(0,Math.max(6,i+1),b(154+18*i,28,15,37,i<reading?i<8?blue:clay:shadow,3)))+
        thin(239,90,'读数 '+reading+'　上限 8')+tag(239,121,171,n===1&&blocked?'停止优先':run?'有请求':'等待新请求',run?jade:clay)+
        toggle(1,n-1,['初次','读数恢复','重新选择'],176,1);
      return [fig,n===1&&blocked?'超过模型上限，停止优先。':run?'请求有效，完成模拟移动。':'没有有效请求，保持原位。',
        '这份纸上规则在超限时还会取消原请求，所以读数恢复与收到新请求是两件事。这里只解释课堂状态表。'];
    });
  add('it.adjust-a-model-parameter-using-labeled-training-errors','把分界线移到哪里错得少','格数达到分界线判为大。拖动黄线，对照样例的真实标签。定好分界线后再打开留出组。',
    [R('分界值',2,9,6),C('样例',['训练组','留出组'])],([v,k])=>{
      const set=k?[[2,0],[4,1],[6,0],[8,1]]:[[1,0],[2,0],[3,0],[4,0],[5,1],[6,1],[7,0],[8,1],[9,1]];
      let misses=0;
      const fig=field()+b(17,24,34*(v-1),95,sky,3)+b(17+34*(v-1),24,34*(10-v),95,mint,3)+
        set.map(([num,big])=>{
          const x=34+34*(num-1),miss=Number(num>=v)!==big;
          if(miss)misses++;
          return d(x,71,15,big?jade:blue,miss?clay:paper,miss?4:1)+thin(x,76,big?'大':'小',paper)+thin(x,105,num);
        }).join('')+l(17+34*(v-1),15,17+34*(v-1),128,ochre,3)+
        thin(180,148,'左边判小，右边判大')+track(0,v,2,9,51,289);
      return [fig,'圆内是真实标签，红圈是错分。'+(k?'留出组':'训练组')+'错分 '+misses+' / '+set.length+'。',
        '调分界线用训练组。看过留出结果又据此改线后，这批留出数据也参与了选择，需要新记录来独立检验。'];
    });
  add('it.predict-a-next-token-from-context-specific-counts','换掉前一个字再统计','点选前文，逐条读记录。看看当前文相同的记录增加时，后一个字的比例如何变化。',
    [C('前文',['松','海']),R('读到第几条',2,10,7)],([k,n])=>{
      const list=['松林','海浪','松果','海鸥','松林','松林','海浪','海鸥','海浪','松果'];
      const choices=k?'浪鸥':'林果',head=k?'海':'松';
      const nums=[...choices].map(u=>list.slice(0,n).filter(t=>t===head+u).length),sum=nums[0]+nums[1];
      const fig=field()+r(10,i=>tap(0,Number(list[i][0]==='海'),tag(44+i%5*68,28+36*Math.floor(i/5),57,i<n?list[i]:'…',
        i<n&&list[i][0]===head?jade:paper,i<n&&list[i][0]===head?paper:ink)))+
        r(2,i=>thin(30,104+i*34,choices[i])+b(52,91+i*34,207,16,shadow,3)+b(52,91+i*34,207*nums[i]/sum,16,i?teal:blue,3)+
        thin(304,104+i*34,nums[i]+' / '+sum))+track(1,n,2,10);
      return [fig,'前文为“'+head+'”的记录有 '+sum+' 条，其中接“'+choices[0]+'”占 '+fmt(nums[0]/sum*100)+'%。',
        '统计时分母只取相同前文的记录。这里的字是演示用词元，小样本的下一个字不一定取次数最多的候选。'];
    });

  add('it.combine-context-using-position-specific-attention-weights','同一段前文，不同位置怎样分配注意力','点上方词卡切换所看的位置。调第三张卡的值，对照连线粗细和各自贡献。',
    [C('读取位置',['位置四','位置五']),R('第三张卡的值',0,9,6)],([k,v])=>{
      const weights=k?[15,65,20]:[70,20,10],values=[2,4,v],parts=values.map((a,i)=>a*weights[i]/100);
      const value=fmt(parts.reduce((u,a)=>u+a),2);
      const fig=field()+r(3,i=>{
        const x=61+119*i;
        return l(x,55,180,129,[jade,blue,purple][i],1+weights[i]/9)+
          tap(0,1-k,tag(x,23,102,['松','林','间'][i]+'　值 '+values[i],[jade,blue,purple][i]))+
          tag(x,62,64,weights[i]+'%',paper,ink);
      })+tag(180,133,154,(k?'位置五':'位置四')+'　'+value,ocean)+track(1,v,0,9);
      return [fig,'按各自权重得到 '+parts.map(a=>fmt(a,2)).join(' + ')+' = '+value+'。',
        '这是给定注意力权重后的单个数值分量示例。位置不同要重新读取权重，权重最大的一项未必贡献最大。'];
    });
  add('it.isolate-decoding-temperature-from-training-data-and-prompt','同一组候选，调温后怎样抽取','固定三张词卡的原始分数。拖动温度，再移动抽签点，观察同一个点落在哪一段。',
    [R('温度',0.5,2,1,'',0.1),R('抽签点',1,99,76)],([v,n])=>{
      const raw=[2,1,0].map(a=>Math.exp(a/v)),sum=raw.reduce((a,b)=>a+b);
      const prob=raw.map(a=>a/sum),words=['海','山','林'],color=[jade,blue,purple];
      let j=0,x=20;
      const bar=prob.map((a,i)=>{
        const w=320*a,z=b(x,94,w,26,color[i],0);x+=w;
        if(20+3.2*n>=x)j=i+1;
        return z;
      }).join('');
      const fig=field()+r(3,i=>tag(62+118*i,30,101,words[i]+'　'+fmt(100*prob[i])+'%',color[i]))+bar+
        arrow(20+3.2*n,58,20+3.2*n,90,ochre,3)+track(1,n,1,99,23.2,336.8,148)+thin(180,187,'当前抽到「'+words[j]+'」');
      return [fig,'原始分数始终是 2、1、0。温度 '+fmt(v)+'，抽签点 '+n+'%，对应“'+words[j]+'”。',
        '分数先除以温度再取指数并归一化。较高温度通常让本例的概率更接近。多次独立抽样才能比较多样性，事实仍需另查。'];
    });
  add('it.trace-a-sliding-filter-to-extract-local-image-features','移动同一个小窗口找边缘','从左到右扫描一行像素。观察相邻值的顺序，再切换权重看响应如何改变。',
    [R('窗口左端',1,7,3),C('两个权重',['−1，1','1，2']),C('像素行',['亮暗变化','全部相同'])],([v,k,q])=>{
      const a=q?Array(8).fill(1):[1,0,0,1,1,0,1,1],w=k?[1,2]:[-1,1],out=a.slice(0,7).map((u,i)=>u*w[0]+a[i+1]*w[1]);
      const fig=field()+r(8,i=>b(24+39*i,17,37,36,a[i]?paper:ocean,2,shadow)+thin(42+39*i,41,a[i],a[i]?ink:paper))+
        b(21+39*(v-1),13,82,44,'none',5,ochre,3)+r(2,j=>thin(42+39*(v-1+j),77,w[j],clay))+
        r(7,i=>tap(0,i+1,tag(63+39*i,116,34,out[i],i===v-1?gold:paper,ink)))+track(0,v,1,7,63,297,171);
      return [fig,a[v-1]+' × ('+w[0]+') + '+a[v]+' × '+w[1]+' = '+out[v-1]+'。每步右移一格。',
        k?'第二组权重把亮度加权相加，均匀的亮区也能有较大响应。':'相邻作差在相同值处为零，正负反映从暗到亮或从亮到暗。'];
    });
  add('it.compare-feature-vectors-under-one-similarity-measure','哪一个点离查询更近','甲、乙用相同特征表示。移动黄色查询点，再把乙改为另一套轴，检查距离还能不能比。',
    [R('横坐标',0,6,3),R('纵坐标',0,6,3),C('乙的坐标',['同一特征','另一套轴'])],([x,y,k])=>{
      const xy=(a,c)=>[36+23*a,158-23*c],q=xy(x,y);
      const distances=[Math.hypot(x-1,y-5),Math.hypot(x-5,y-1)];
      const fig=field()+r(7,i=>l(...xy(i,0),...xy(i,6),shadow,1)+l(...xy(0,i),...xy(6,i),shadow,1)+
        thin(22,162-23*i,i,ink,11))+r(2,i=>{
          const pt=xy(i?5:1,i?1:5),col=i?purple:blue;
          return (i&&k?'':l(...q,...pt,col,2)+badge(...pt,i?'乙':'甲',col))+
            tag(267,46+53*i,138,(i?'乙　':'甲　')+(i&&k?'不可比':fmt(distances[i],2)),col);
        })+d(...q,7,gold,ink,2)+track(0,x,0,6,36,174,180);
      return [fig,'查询点为 ('+x+', '+y+')。'+(k?'乙使用另一种表示，暂不比较。':distances[0]===distances[1]?'到两点等距。':'按直线距离，'+(distances[0]<distances[1]?'甲':'乙')+'较近。'),
        '横纵坐标须各自表示相同特征，尺度和距离规则也要统一。接近只表示在这个表示方法下相似。'];
    });
  add('it.propagate-features-through-a-small-network','改变一根连线，哪些输出会变','点选上、下分支，拖动输入或上路权重。本图不加偏置，节点原样传出加权结果。',
    [R('输入值',1,6,2),R('上路权重',1,5,3),C('追踪',['上路','下路'])],([n,w,k])=>{
      const h=2*n;
      const fig=field()+l(45,78,161,78,jade,4)+thin(99,62,'×2')+
        r(2,i=>{
          const y=32+i*96,col=i===k?jade:blue;
          return tap(2,i,l(161,78,303,y,col,i===k?5:2)+
            tag(238,i?111:47,46,'×'+(i?4:w),paper,ink)+badge(304,y,h*(i?4:w),col));
        })+badge(45,78,n,blue)+badge(161,78,h,jade)+thin(45,117,'输入')+thin(161,117,'中间值')+track(1,w,1,5);
      return [fig,'中间值 '+h+'，'+(k?'下路':'上路')+'得到 '+h+' × '+(k?4:w)+' = '+h*(k?4:w)+'。',
        '改变公共输入会同时影响两个分支。只改上路权重，另一条分支仍使用原来的中间值和权重。'];
    });
  add('it.build-labeled-class-references-and-check-ambiguous-assignments','分类参照和待测纸片','每类用两张纸片的平均长度作参照。移动待测纸片，再切换乙类的已知记录，看什么时候无法唯一归类。',
    [R('待测长度',1,12,6),C('乙的样例',['8 和 10','6 和 8'])],([n,k])=>{
      const a=[3,k?7:9],dist=a.map(x=>Math.abs(x-n)),x=v=>21+26*v;
      const fig=field()+r(2,i=>{
        const y=28+52*i,col=i?purple:blue;
        return l(x(a[i]-1),y,x(a[i]+1),y,col,4)+r(2,j=>d(x(a[i]-1+j*2),y,6,col))+
          d(x(a[i]),y,10,paper,col,3)+thin(x(a[i])+(i?-83:84),y+5,(i?'乙':'甲')+'均值 '+a[i],col)+
          l(x(a[i]),y+11,x(a[i]),131,col,1,'3 3');
      })+l(x(n),12,x(n),124,ochre,2)+r(12,i=>thin(x(i+1),147,i+1,ink,12))+track(0,n,1,12,x(1),x(12));
      return [fig,'距离甲 '+dist[0]+'，距离乙 '+dist[1]+'。'+(dist[0]===dist[1]?'两者相同，不能唯一决定。':'按最近参照分到'+(dist[0]<dist[1]?'甲':'乙')+'类。'),
        '只用本类已标注样例计算均值。待测纸片不能先加入任一类的已知记录。'];
    });
  add('it.validate-a-linear-regression-on-new-numeric-records','在直线上读预测，在点上读实测','选一次留出的行程，改变实测分钟数。读竖线的长度，判断预测偏高还是偏低。',
    [R('路程（百米）',1,8,4),R('实际分钟数',4,20,14)],([n,a])=>{
      const x=v=>35+36*v,y=v=>142-6*v,pred=2*n+3,delta=a-pred;
      const fig=field()+b(x(2),12,x(6)-x(2),130,mint,2)+r(5,i=>l(35,y(5*i),335,y(5*i),shadow,1)+thin(17,y(5*i)+4,5*i))+
        l(x(0),y(3),x(8),y(19),blue,3)+l(x(n),y(pred),x(n),y(a),clay,4)+
        d(x(n),y(pred),7,blue)+d(x(n),y(a),5,gold,ink)+r(9,i=>thin(x(i),158,i))+track(0,n,1,8,x(1),x(8),180);
      return [fig,'按 y = 2x + 3 预测 '+pred+' 分，实际 '+a+' 分，绝对误差 '+Math.abs(delta)+' 分。'+(delta===0?'相同。':delta>0?'预测偏低。':'预测偏高。'),
        '浅绿为拟合时用到的路程范围。'+(n<2||n>6?'这次超出原范围，直线延伸的结果需要额外验证。':'要用多条未参与拟合的记录评估误差。')];
    });

  add('it.replay-top-disc-moves-and-check-the-next-destination','纸面移盘记录能否执行','逐步核对纸上记录。先看每根柱最上面的盘，再点换第二步，定位第一次不合规则的移动。',
    [R('审到第几步',0,3,2),C('第二步',['甲到丙','甲到乙','乙到甲'])],([n,k])=>{
      const rods=[[3,1],[2],[]],plan=[[1,2],[[0,2],[0,1],[1,0]][k],[0,1]];
      let fault='',done=0;
      for(const [s,f] of plan.slice(0,n)){
        const top=rods[s].at(-1),target=rods[f].at(-1);
        if(!top||top>target){fault=!top?'起点已空':'大盘不能放在小盘上';break}
        rods[f].push(rods[s].pop());done++;
      }
      const fig=field()+r(3,i=>{
        const x=64+i*116;
        return l(x,50,x,122,ochre,5)+l(x-50,123,x+50,123,ink,4)+thin(x,146,'甲乙丙'[i])+
          rods[i].map((num,j)=>b(x-15*num,102-22*j,30*num,19,[gold,jade,blue][num-1],5)).join('');
      })+tag(180,24,261,fault||(!n?'起始记录':'该步可以执行'),fault?clay:jade)+track(0,n,0,3);
      return [fig,'记录 '+plan.map(([a,b])=>'甲乙丙'[a]+'→'+'甲乙丙'[b]).join('、')+'。已执行 '+done+' 步。',
        fault?'第 '+(done+1)+' 步不合法，保留出错前的状态。':'每次只看源柱顶盘和目标柱顶盘。目标柱为空时可以放入。'];
    });
  add('it.retain-the-largest-value-seen-in-a-single-pass','最大值记录何时需要改写','点数卡回放检查过程。换起点，观察最大数相同的时候，最早位置是哪里。',
    [R('已看到第几张',3,8,6),R('第一张参与比较',1,3,1)],([n,start])=>{
      const a=[4,9,2,5,7,9,3,10];let max=-1,loc=0;
      const fig=field()+r(a.length,i=>{
        const inside=i>=start-1&&i<n,change=inside&&a[i]>max;
        if(change){max=a[i];loc=i+1}
        const x=33+42*i;
        return tap(0,Math.max(3,i+1),tag(x,32,36,a[i],inside?change?gold:paper:shadow,ink)+
          (inside?l(x,50,x,104-4*max,change?jade:shadow,2)+badge(x,111-4*max,max,change?jade:blue):''));
      })+tag(180,137,233,'最大值 '+max+'　首次在第 '+loc+' 张')+track(0,n,3,8,117,327);
      return [fig,'只看第 '+start+' 至 '+n+' 张。黄色表示本次刷新了记录，下方圆点显示每步的最大值。',
        '使用严格大于作为改写条件，遇到并列时保留首次出现的位置。'];
    });
  add('it.enumerate-count-pairs-under-a-fixed-total','六辆车一共装了几个轮子','总车辆固定。每次把一辆两轮车换成一辆四轮车，直到轮子总数满足要求。',
    [R('四轮车数量',0,6,2),R('要求的轮数',12,24,18)],([n,v])=>{
      const total=12+2*n,solution=(v-12)/2;
      const fig=field()+r(6,i=>{
        const x=31+60*(i%3),y=32+61*Math.floor(i/3),big=i<n;
        return tap(0,i<n?i:i+1,at(x,y,b(-16,-15,32,30,big?blue:teal,6)+
          (big?r(4,h=>b(h%2?14:-21,h<2?-14:5,7,10,ink,2)):b(-4,-22,8,13,ink,2)+b(-4,10,8,13,ink,2))));
      })+tag(268,42,140,'实际 '+total+' 个',total===v?jade:blue)+tag(268,91,140,'目标 '+v+' 个',ocean)+
        thin(180,141,'两轮 '+(6-n)+' 辆　四轮 '+n+' 辆',ink,14)+track(0,n,0,6);
      return [fig,(6-n)+' × 2 + '+n+' × 4 = '+total+'。'+(total===v?'两项要求都满足。':'还需核对轮数。'),
        Number.isInteger(solution)?'从四轮车 0 辆到 6 辆共七种情况。四轮车有 '+solution+' 辆时满足轮数。':'每替换一次轮数增加 2。七种情况全是偶数，这个目标没有解。'];
    });
  add('it.count-dense-connection-weights-by-adjacent-layer-shapes','逐层数连接和偏置','点任一层改变节点数。相邻两层全部相连，黄色小点表示另计的偏置。比较权重和总参数数。',
    [R('输入节点',1,5,3),R('中间节点',1,5,2),R('输出节点',1,5,4),C('偏置',['不计','另计'])],([a,c,e,q])=>{
      const nums=[a,c,e],site=(i,j)=>[46+134*i,80+(j-(nums[i]-1)/2)*30];
      const count=a*c+c*e,bias=q*(c+e);
      const fig=field()+r(2,i=>r(nums[i],j=>r(nums[i+1],h=>l(...site(i,j),...site(i+1,h),i?blue:jade,1.3))))+
        r(3,i=>r(nums[i],j=>{
          const [x,y]=site(i,j);
          return tap(i,nums[i]%5+1,d(x,y,11,i?i===1?jade:blue:paper,ink)+(i&&q?d(x+13,y-9,5,gold,ink):''));
        }))+r(3,i=>thin(46+134*i,173,['输入','中间','输出'][i]+' '+nums[i]))+
        thin(111,151,a*c+' 条',jade)+thin(248,151,c*e+' 条',blue);
      return [fig,'权重 '+a+' × '+c+' + '+c+' × '+e+' = '+count+' 个。另计偏置 '+bias+' 个，合计 '+(count+bias)+' 个。',
        '每一条线对应一个独立权重。本例另计偏置时只给中间层和输出层的每个节点各加一个。'];
    });

  return labs;
})();
