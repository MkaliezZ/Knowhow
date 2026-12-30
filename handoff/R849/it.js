// Pure traces let the learner rewind a run without changing its input.
const itLabs = (() => {
  const {labs,lab,range,choose,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,ivory,paper,
    rect,dot,line,path,txt,place,repeat,pill,tap,drag,grip,chip,card,label}=projectLabKit('it-lab');
  const run=(key,title,ask,controls,check,view)=>lab('it.'+key,title,'it-'+key.split('-').slice(0,4).join('-'),ask,controls,check,view);
  const sum=a=>a.reduce((a,b)=>a+b,0);
  const row=(a,y,color,select=-1)=>a.map((n,i)=>{
    const w=332/a.length,x=14+i*w;
    const fill=color(i);
    const art=rect(x+1,y-18,w-2,36,fill,5)+txt(x+w/2,y+5,n,[blue,jade,ink,coral].includes(fill)?paper:ink,14);
    return select>=0?tap(select,n,art):art;
  }).join('');
  const input=a=>[[6,3,5,1,4,2],[1,2,3,4,5,6],[6,5,4,3,2,1]][a].slice();
  const series=()=>choose('原始队列',['混排','升序','逆序']);
  const bars=(a,active,fixed,highlight=-1)=>a.map((n,i)=>{
    const color=i===highlight?gold:active.includes(i)?orange:fixed(i)?teal:blue;
    const x=23+i*54,h=n*14;
    return rect(x,141-h,44,h,color,4)+txt(x+22,134-h,n,ink,16)+txt(x+22,159,i+1,blue,12);
  }).join('');
  function lookup(a,t,binary){
    let lo=0,hi=a.length-1;const seq=[];
    while(lo<=hi){
      const m=binary?Math.floor((lo+hi)/2):lo;
      seq.push({lo,hi,m});
      if(a[m]===t)break;
      if(binary&&a[m]>t)hi=m-1;else lo=m+1;
    }
    return seq;
  }
  function search(key,title,compare) {
    run(key,title,compare?'点一张号码牌，把同一个目标交给两种方法。总是二分比较得少吗？':'点号码牌或拖动目标。先猜比较中间项后，哪一边可以排除？再把目标调成没有的号码。',
      [range('目标号码',1,20,16),range('观察到第',1,compare?9:4,1,'次')],compare?'核对总比较次数':'看看下一步',([t,k],show)=>{
        const a=[1,3,4,6,8,11,13,16,19],bin=lookup(a,t,true),seq=lookup(a,t,false);
        const track=(list,y,type)=>{
          const j=Math.min(k,list.length)-1,{lo,hi,m}=list[j],done=k>=list.length;
          const entry=done?(a[m]===t?'找到目标':'目标不存在'):(a[m]<t?'偏小':'偏大');
          return txt(16,y-29,type+' · 第 '+(j+1)+' 次',blue,14,'start')+txt(344,y-29,entry,ink,14,'end')+
            row(a,y,i=>i===m?(a[m]===t?jade:gold):i<lo||i>hi?sky:paper,0)+
            (show&&!done?line(14+37*list[j+1].lo+4,y+24,14+37*(list[j+1].hi+1)-4,y+24,jade,4):'');
        };
        const point=bin[Math.min(k,bin.length)-1].m,n=a[point],found=a.includes(t);
        let art=track(bin,53,'二分查找');
        if(compare)art+=track(seq,148,'顺序查找');
        else {
          art+=line(32,139,326,139,'#a9c7d4',3);
          bin.slice(0,k).forEach(({m},i)=>{art+=dot(45+90*i,139,22,a[m]===t?jade:blue)+txt(45+90*i,145,a[m],paper,16)});
          art+=txt(180,187,'比较轨迹 · 左右端下标取平均后向下取整',ink,13);
        }
        return [art,'目标 '+t+'，二分法本次检查 '+n+'。'+(k>=bin.length?'已结束。':'黄色是检查项，浅蓝项已排除。'),
          compare?'同一有序队列，'+(found?'查到 '+t:'确认没有 '+t)+'。二分 '+bin.length+' 次，顺序 '+seq.length+' 次。试试第一个号码，再试最后一个。':
          k>=bin.length?(found?'相等即停止，共比较 '+bin.length+' 次。':'最后一项也不匹配，剩余区间为空。'):
            (n<t?'中间项偏小，连同左边一起排除。':'中间项偏大，连同右边一起排除。')+'绿线是下一次的范围，试着找出它的中间项。'];
      });
  }
  search('narrow-an-ordered-search-after-each-comparison','号码架上的二分查找',false);
  search('benchmark-two-search-methods-fairly','在同一列号码上赛跑',true);
  for(const bubble of [false,true]){
    run(bubble?'trace-a-neighbor-swap-pass-in-bubble-sort':'place-the-smallest-remaining-item-in-selection-sort',
      bubble?'一轮冒泡把谁推到末尾？':'从待排区选出最小值',
      bubble?'每一步只检查一对相邻柱。移动进度，找出第一轮之后不会再动的柱子。':'想好这一轮谁会换到最前。逐次比较，观察最小值如何更新，再把进度推到本轮末尾。',
      [series(),range('已比较',0,15,2,'次')],'推演下一次比较',([n,k],show)=>{
        const a=input(n),states=[{a:a.slice(),p:0,q:1,best:0,r:0,swaps:0,action:'尚未比较'}];
        let swaps=0;
        for(let r=0;r<a.length-1;r++){
          let best=r;
          for(let j=0;j<a.length-1-r;j++){
            const p=bubble?j:best,q=bubble?j+1:r+j+1,last=j===a.length-2-r;
            let action=a[p]+' 与 '+a[q];
            if(a[p]>a[q]){
              if(bubble){[a[p],a[q]]=[a[q],a[p]];swaps++;action+=' 交换'}
              else {best=q;action+='，暂定 '+a[q]}
            }else action+=bubble?' 保持':'，保留 '+a[p];
            if(last&&!bubble&&best!==r){[a[r],a[best]]=[a[best],a[r]];swaps++;action+='，归位'}
            states.push({a:a.slice(),p,q,best:last?-1:best,r:r+(last?1:0),swaps,action});
          }
        }
        const now=states[k],next=states[k+1];
        const art=txt(18,26,'完成 '+now.r+' 轮',blue,14,'start')+txt(342,26,'交换 '+now.swaps+' 次',ink,14,'end')+
          bars(now.a,[],i=>!next||(bubble?i>=6-now.r:i<now.r),bubble?-1:now.best)+
          (show&&next?dot(45+54*next.p,155,11,'none',coral)+dot(45+54*next.q,155,11,'none',coral):'')+
          txt(180,187,now.action,ink,14);
        return [art,'绿柱已归位。'+(bubble?'每轮从左向右比较。':'黄色跟踪本轮暂定的最小项。')+'本演示始终做满 5 轮。',
          !next?'已排好。共 15 次比较、'+now.swaps+' 次交换。切换输入，比较次数和交换次数会怎样变？':
          '下次比较第 '+(next.p+1)+'、'+(next.q+1)+' 项。'+next.action+'。'+(next.r>now.r?'这一轮结束。':'继续向右检查。')];
      });
  }
  run('retain-the-largest-value-seen-in-a-single-pass','一次扫描，保留最大值','拖动检查位置，再换一组数。新来的数较小时，记录要不要改？',
    [series(),range('已读入',1,6,3,'项')],'检验下一项',([n,k],show)=>{
      const a=input(n),best=Math.max(...a.slice(0,k));
      const art=bars(a,[],i=>i<k,a.indexOf(best))+pill(181,25,148,'已知最大值  '+best)+
        txt(180,185,'绿色已检查 · 蓝色待检查',ink,14);
      return [art,'先用第一项初始化。读到第 '+k+' 项，当前最大值是 '+best+'。',
        k===6?'全部读完，只需比较 5 次。':a[k]+' '+(a[k]>best?'大于 '+best+'，替换记录。':'小于 '+best+'，沿用旧记录。')];
    });
  run('reassemble-ordered-ranges-after-bucket-sorting','三个桶，六张号码牌','改变红色号码牌，试试两个相邻桶的边界值。只分桶能保证全体升序吗？',
    [range('可变号码',0,29,10),choose('阶段',['分桶','桶内升序','拼接'])],'检查结果',([t,phase],show)=>{
      const a=[15,8,28,t,1,21],groups=[[],[],[]];
      a.forEach((v,i)=>groups[Math.floor(v/10)].push({v,i}));
      if(phase)groups.forEach(g=>g.sort((x,y)=>x.v-y.v));
      const ordered=groups.flat().map(v=>v.v),ok=ordered.every((v,i)=>!i||ordered[i-1]<=v);
      let art=row(a,24,i=>i===3?coral:paper);
      groups.forEach((g,i)=>{
        const x=15+i*114;
        art+=path('M'+x+' 65v53h100V65','none',blue,3)+txt(x+50,61,(i*10)+' ～ '+(i*10+9),blue,13);
        g.forEach(({i,v},j)=>{art+=dot(x+19+j*31,93,14,i===3?coral:jade)+txt(x+19+j*31,98,v,paper,14)});
      });
      art+=phase===2||show?row(ordered,165,i=>ok?jade:paper):txt(180,169,'依次倒出左、中、右三个桶',ink,14);
      return [art,'号码 '+t+' 进入第 '+(Math.floor(t/10)+1)+' 桶，边界左右不会重合。',
        ok?'拼接后，相邻号码从左到右都没有下降。':'直接倒出还有逆序对。先在每个桶里单独排序。'];
    });
  run('count-work-as-collection-grows','每个人都要和其他人握一次手','把人数加倍，看新增多少次握手。每根线表示一次，重复和自己握手都排除。',
    [range('人数',2,12,5,'人'),choose('统计规则',['队长逐一握手','每两人一次'])],'检验计数',([n,all],show)=>{
      const pts=Array.from({length:n},(_,i)=>[110+79*Math.sin(2*Math.PI*i/n),100-79*Math.cos(2*Math.PI*i/n)]);
      let art='',k=0;
      pts.forEach((a,i)=>{for(let j=i+1;j<n&&(all||!i);j++)art+=line(...a,...pts[j],i?teal:blue,1.5),k++});
      pts.forEach(([x,y],i)=>art+=dot(x,y,12,i?paper:gold,blue)+txt(x,y+4,i+1,ink,12));
      art+=card(213,43,132,114)+txt(279,70,'握手次数',blue)+txt(279,108,k,jade,30)+txt(279,139,all?n+' × '+(n-1)+' ÷ 2':n+' − 1',ink,14);
      return [art,'目前 '+n+' 人共握手 '+k+' 次。再加一个人，要补几条线？',
        all?'新人和原来的每一个人都握一次，新增 '+n+' 次。原有次数加起来是 '+(k+n)+' 次。':'新人只与队长握手，增加 1 次。总次数与人数始终相差 1。'];
    });
  run('advance-a-two-term-recurrence-without-losing-the-old-pair','把一对数向前推一步','下一项等于前两项的和。试着先覆盖左格，再求和，看看从哪里开始出错。',
    [range('第二项',1,5,2),range('推进',0,6,2,'轮'),choose('顺序',['先存和','先覆盖左格'])],'对照正确数列',([b,k,bad],show)=>{
      function trace(mode){
        const a=[1,b];for(let j=0;j<k+1;j++)a.push(a[j+1]+a[j+mode]);return a;
      }
      const a=trace(bad),ok=trace(0);
      let art=row(a.slice(0,k+2),38,i=>i>=k?(ok[i]===a[i]?blue:coral):paper)+
        pill(66,114,88,'左  '+a[k],blue)+pill(187,114,88,'右  '+a[k+1],blue)+
        txt(126,121,'+',ink,22)+txt(244,121,'=',ink,22)+pill(297,114,82,show?a[k+2]:'？',bad?coral:jade)+
        txt(180,173,bad?'先把右值抄到左格，再用两格计算':'先存下两格的和，再让右格移到左边',ink,14);
      return [art,'蓝色和红色是本轮的两格，红色表示结果已偏离正确数列。',bad?
        '旧左值 '+a[k]+' 被覆盖，得到 '+a[k+1]+' + '+a[k+1]+' = '+a[k+2]+'。正确数列是 '+ok.join('、')+'。':
        '下一轮保留 '+a[k+1]+' 和 '+a[k+2]+'。先把和存起来，两项的旧值就都用上了。'];
    });
  run('replay-top-disc-moves-and-check-the-next-destination','三根柱子传递圆盘','沿路线回放。选两根柱子，先判断能不能移动最上面的一片，再看试移结果。',
    [range('已执行',0,7,2,'步'),choose('从',['甲','乙','丙']),choose('到',['甲','乙','丙'],2)],'试移最上面一片',([k,a,b],show)=>{
      const log=[[0,2],[0,1],[2,1],[0,2],[1,0],[1,2],[0,2]],pegs=[[3,2,1],[],[]];
      for(const [from,to] of log.slice(0,k))pegs[to].push(pegs[from].pop());
      const x=pegs[a].at(-1),y=pegs[b].at(-1);
      const fail=a===b?'请选择两根不同的柱子。':!x?'出发柱为空，没有盘可移。':x>y?'盘 '+x+' 比盘 '+y+' 大，不能压在小盘上。':'';
      if(!fail&&show)pegs[b].push(pegs[a].pop());
      const art=rect(12,146,336,9,ink)+
        repeat(3,i=>{
          const cx=68+i*112;
          return rect(cx-5,48,10,99,'#9cb8cc')+txt(cx,183,label(i),ink,16)+
            pegs[i].map((v,j)=>rect(cx-14*v-9,118-29*j,28*v+18,27,[0,jade,blue,coral][v],8)+txt(cx,137-29*j,v,paper)).join('');
        })+txt(180,25,k===0?'初始局面':log.slice(0,k).map(([i,j])=>label(i)+label(j)).join(' · '),ink,13);
      return [art,'上方记录按出发柱和到达柱成对书写。本次尝试从'+label(a)+'到'+label(b)+'。',fail||'试移成功，移动了盘 '+x+'。试移只改变预览，不改变回放记录。'];
    });
  run('enumerate-count-pairs-under-a-fixed-total','有几辆自行车？','车棚里只有两轮车和三轮车。锁定总数，沿横轴把所有可能依次检查一遍。',
    [range('车的总数',3,9,6,'辆'),range('两轮车数',0,9,2,'辆'),range('轮子总数',6,27,15,'个')],'检查是否漏解',([n,k,w],show)=>{
      const solution=3*n-w,valid=solution>=0&&solution<=n;
      let art=txt(14,25,'两轮车',ink,13,'start')+txt(14,64,'三轮车',ink,13,'start')+txt(14,106,'轮子数',ink,13,'start');
      for(let j=0;j<=n;j++){
        const pw=280/(n+1),x=68+j*pw;
        art+=tap(1,j,rect(x,5,pw-2,117,j===k?gold:show&&solution===j?mint:paper)+[j,n-j,3*n-j].map((v,i)=>txt(x+pw/2-1,25+40*i,v,ink,14)).join(''));
      }
      art+=repeat(n,i=>place(30+i*36,162,path('M-10 0L0-16L10 0Z','none',ink,2)+dot(-10,0,6,paper,blue,3)+dot(10,0,6,paper,blue,3)+(k<=i?dot(0,7,6,paper,jade,3):'')))+
        txt(180,191,k>n?'超过车辆总数':k+' 辆两轮车，'+(n-k)+' 辆三轮车',ink,13);
      return [art,k>n?'两轮车不能超过 '+n+' 辆，试试表格里的值。':'两轮车每增加 1 辆，总轮数就减少 1。当前有 '+(3*n-k)+' 个轮子。',
        !valid?'没有符合条件的组合。可能的轮数从 '+(2*n)+' 到 '+(3*n)+'。':'从 0 辆到 '+n+' 辆共 '+(n+1)+' 种。唯一符合的是两轮车 '+solution+' 辆，三轮车 '+(n-solution)+' 辆。'];
    });
  run('extend-a-shortest-route-through-reachable-predecessors','最后一段最短就能先到吗？','拖动两段道路的耗时，预测经过哪一站更省时间。试试让两条路线正好一样快。',
    [range('到甲站',1,9,7,'分'),range('乙站到终点',1,9,5,'分'),choose('乙站方向',['可通行','首段封闭'])],'核对累计用时',([a,b,blocked],show)=>{
      const p=a+2,q=blocked?Infinity:3+b;
      const points=[[44,100],[180,36],[180,164],[316,100]];
      let art='';
      [[0,1,a],[1,3,2],[0,2,3],[2,3,b]].forEach(([i,j,n],k)=>{
        const [x,y]=points[i],[u,v]=points[j],best=show&&(k<2?p<=q:q<=p);
        art+=line(x,y,u,v,best?jade:'#a8bfcd',best?8:4,blocked&&k===2?'5 7':'')+pill((x+u)/2,(y+v)/2,45,blocked&&k===2?'封':n,blocked&&k===2?coral:blue);
      });
      points.forEach(([x,y],i)=>{art+=dot(x,y,24,paper,blue,2)+txt(x,y+5,['出发','甲','乙','终点'][i])});
      art+=txt(180,104,'单位 · 分钟',ink,13);
      return [art,'每条路线要把两段分别相加。封闭路段不能参与比较。','经甲 '+a+' + 2 = '+p+' 分钟。'+(blocked?'乙不可达，只能经甲。':'经乙 3 + '+b+' = '+q+' 分钟。'+(p===q?'两条路并列。':(p<q?'甲':'乙')+'更快。'))];
    });
  run('test-a-one-stroke-route-by-connectedness-and-odd-ends','一笔连完两座三角桥','改变两侧之间的桥。先数有几处连接奇数条边，再看两岸能否走通。每座桥只能经过一次。',
    [choose('跨河桥',['都拆除','只留上桥','上下两桥'],1),choose('左岸斜桥',['保留','拆除'])],'标记奇数端点',([n,remove],show)=>{
      const pts=[[40,100],[125,36],[125,164],[235,36],[235,164],[320,100]],edges=[[0,1],[1,2],[3,4],[4,5],[5,3]];
      if(!remove)edges.push([0,2]);if(n)edges.push([1,3]);if(n===2)edges.push([2,4]);
      const degree=pts.map(()=>0);
      let art=rect(157,0,46,200,'#badde8',0);
      edges.forEach(([a,b])=>{degree[a]++;degree[b]++;art+=line(...pts[a],...pts[b],blue,7)});
      pts.forEach(([x,y],i)=>{art+=dot(x,y,20,show&&degree[i]%2?gold:paper,blue,2)+txt(x,y+6,degree[i],ink,17)});
      const odd=degree.filter(d=>d%2).length;
      return [art,'每个圆里的数是从此处出发的桥数。现有 '+edges.length+' 座桥。','奇数端点有 '+odd+' 个。'+(!n?'两边不连通，无法一笔画完。':odd===2?'连通，可从一个黄色端点出发，另一个结束。':odd===0?'连通且全为偶数，可以回到起点。':'超过两个，一笔走不完。')];
    });

  // In these models the device rules are examples, not measured hardware specifications.
  const lamp=(x,y,state)=>place(x,y,
    (state?repeat(8,i=>place(0,0,line(0,-32,0,-42,ochre,3),1,45*i)):'')+
    dot(0,0,23,state?gold:paper,ink,2)+path('M-10 -3L-4 5L0 -2L5 5L10 -3','none',ink,2)+rect(-11,20,22,13,ink));
  const dial=(x,y,n,t)=>place(x,y,
    path('M-56 0A56 56 0 0 1 56 0','none','#aec6d3',12)+
    repeat(11,i=>place(0,0,line(0,-49,0,-62,i*10>=t?jade:blue,4),1,18*i-90))+
    place(0,0,line(0,0,0,-49,coral,4),1,1.8*n-90)+dot(0,0,7,ink)+txt(-55,21,0)+txt(52,21,100)+txt(0,29,n,ink,18));
  const dim=()=>range('亮度值',0,100,35);
  function signal(key,title,ask,kind) {
    const levels=kind===3;
    run(key,title,ask,[dim(),...(kind===1?[choose('观察',['原始读数','两态输出'])]:[range('分界',10,90,50)])],'核对传递信号',([x,s],show)=>{
      const t=kind===1?50:s,on=x<t,level=levels?(x<t?2:x<Math.min(100,t+10)?1:0):+on;
      let art=dial(82,109,x,t)+line(147,95,217,95,blue,3)+path('M210 88L220 95L210 102Z',blue)+
        pill(180,62,76,kind===1&&!s?'值 '+x:'档 '+level,blue)+txt(82,174,'亮度读数',ink)+txt(282,174,'补光灯',ink);
      art+=lamp(282,93,level>0);
      if(levels)art+=dot(282,30,7,level?gold:paper,blue)+dot(303,30,7,level===2?gold:paper,blue);
      if(show)art+=txt(180,191,'读数 '+x+(x<t?' 小于 ':x===t?' 等于 ':' 大于 ')+t,ink,13);
      return [art,(levels?'低于分界开两档，从分界起再增 10 以内开一档，其余关灯。':'亮度低于 '+t+' 时开灯；达到或超过就关灯。')+'现在为 '+level+' 档。',
        kind===1?'例如 20 和 35 都输出 1，仅凭输出无法倒推出唯一读数。':levels?'分界是 '+t+' 和 '+(t+10)+'。亮度升高时，补光档位不会增加。':
        '输入 '+x+'，判断“是否低于 '+t+'”为'+(on?'真':'假')+'，所以输出 '+level+'。调到恰好等于分界，看看条件是否成立。'];
    });
  }
  signal('identify-signal-in-rule-action-out','补光灯的输入与输出','改变左边的亮度读数，再修改中间的判断条件，找出能把灯从关变开的输入。',0);
  signal('separate-two-state-signal-from-measured-value','读数有多少，开关有几态？','切换中间显示的信号。让读数从 1 升到 49，比较原始值与输出各改变了多少。',1);
  signal('turn-measurement-into-switch-by-threshold','边界处的补光灯','固定读数，逐格调整分界，找出会开灯的最小分界。再把读数调到 100。',2);
  signal('map-a-measured-range-to-output-levels','分段调节补光强度','试着让上面两个指示点只亮一个。改变分界后，原来的读数还能开同一档吗？',3);
  run('combine-switch-conditions-and-or-not','搭一条逻辑电路','点左边开关，换中间逻辑门。两路输入不相同时，哪一种门能点亮灯？',
    [choose('输入 A',['0','1'],1),choose('输入 B',['0','1']),choose('运算',['与','或','非 A'])],'列出真值表',([a,b,gate],show)=>{
      const calc=(x,y)=>[x&&y,x||y,+!x][gate],v=calc(a,b);
      const art=repeat(2,i=>{
        const x=i?b:a,y=43+60*i,active=gate!==2||!i;
        return (active?line(75,y,141,y,x?jade:blue,4):'')+
          tap(i,1-x,pill(47,y,64,(i?'B':'A')+'  '+x,active&&x?jade:blue));
      })+rect(137,29,72,86,ink,11)+txt(173,80,['与','或','非'][gate],paper,20)+
        line(209,72,273,72,v?jade:blue,4)+lamp(299,72,v)+
        (show?repeat(4,i=>pill(48+88*i,162,81,Math.floor(i/2)+''+(i%2)+' → '+calc(Math.floor(i/2),i%2),a*2+b===i?jade:blue)):
          txt(180,164,gate===2?'非门只接 A':'输入 A、B → 输出 '+v,ink,15));
      return [art,'A = '+a+'，B = '+b+'，输出 '+v+'，灯'+(v?'亮':'灭')+'。',[
        '与门要求两路都为 1。绿色格对应当前输入。','或门只需有一路为 1。绿色格对应当前输入。','非门将 A 反转，B 改变不会影响输出。'
      ][gate]];
    });
  const timeline=(values,y,color,selected)=>values.map((v,i)=>{
    const x=63+33*i;
    return tap(selected,i+1,rect(x-15,y-16,30,32,color(i,v),5)+txt(x,y+5,v,ink,13));
  }).join('');
  run('count-an-arrival-on-a-state-change','传送带到底来了几件？','同一件货物可能连续挡住光束。点时间格逐帧回放，比较见到 1 就加一与只在 0 变 1 时加一。',
    [range('回放到',1,9,4,'帧'),choose('队列',['间隔较大','紧挨着','末尾才到'])],'标出抵达帧',([k,mode],show)=>{
      const a=['011100110','011111100','000001111'][mode].split('').map(Number),edges=a.map((v,i)=>+(v&&!a[i-1]));
      const naive=sum(a.slice(0,k)),actual=sum(edges.slice(0,k));
      const art=rect(18,50,324,26,ink)+repeat(10,i=>dot(36+i*32,63,8,sky))+
        repeat(9,i=>a[i]?rect(163+(i-k+1)*34,17,33,33,gold,2):'')+
        line(180,7,180,83,coral,2,'4 4')+txt(24,115,'信号',blue,13)+timeline(a,110,(i,v)=>i>=k?sky:v?gold:paper,0)+
        (show?txt(24,157,'抵达',blue,13)+timeline(edges,152,(i,v)=>i>=k?sky:v?mint:paper,0):
          txt(180,162,'光束被挡住时记录 1，否则记 0',ink,14));
      return [art,'第 '+k+' 帧，累计看见 '+naive+' 个 1。进入第一帧之前信号为 0。',
        '检测到 '+actual+' 次从 0 到 1 的变化。连续遮挡只记一次，仅看信号无法分辨紧挨着的两件货物。'];
    });
  run('test-controller-with-recorded-input-sequence','把同一条记录送回控制器','给定读数达到 5 就开灯的要求。改变程序规则，找出会把边界值判错的程序。',
    [range('重放到',1,9,4,'帧'),choose('程序条件',['大于 5','至少 5','小于 5'])],'圈出不一致的输出',([k,rule],show)=>{
      const a=[1,4,5,6,8,5,3,2,7],ideal=a.map(x=>+(x>=5)),out=a.map(x=>+[x>5,x>=5,x<5][rule]);
      const errors=a.map((n,i)=>i+1).filter(i=>i<=k&&ideal[i-1]!==out[i-1]);
      const art=[a,ideal,out].map((values,j)=>txt(25,39+j*54,['读数','期望','程序'][j],ink,13)+timeline(values,34+j*54,(i,v)=>i>=k?sky:j===2&&show&&ideal[i]!==v?'#ffb897':v&&j?mint:paper,0)).join('')+
        txt(180,187,'1 开灯，0 关灯 · 点任一格可跳转',blue,13);
      return [art,'本帧读数 '+a[k-1]+'，期望 '+ideal[k-1]+'，程序给出 '+out[k-1]+'。',errors.length?
        '第 '+errors.join('、')+' 帧不同。留意等于 5 时是否开灯。':k===9?'这一组记录全部通过。换用新样本还需要再验证。':'已重放部分一致，继续往后检查。'];
    });
  run('apply-a-transition-rule-to-the-current-state','闸机能通过吗？','同样是一次通行请求，闸机先前处于不同状态，结果一样吗？逐步回放两段事件。',
    [choose('初态',['锁定','开放']),choose('事件顺序',['先刷卡','先通行']),range('已执行',0,4,1,'步')],'推演下一个事件',([initial,mode,k],show)=>{
      const events=mode?[0,1,1,0]:[1,0,0,1];let current=initial,count=0;
      events.slice(0,k).forEach(v=>{if(!v&&current)count++;current=v});
      const art=repeat(4,i=>tap(2,i+1,pill(48+88*i,28,80,events[i]?'刷卡':'通行',i<k?jade:blue)))+
        line(72,66,72,162,ink,9)+line(285,66,285,162,ink,9)+
        line(72,115,current?146:282,current?65:115,current?jade:coral,10)+
        txt(180,153,current?'开放':'锁定',ink,16)+txt(180,188,'已通过 '+count+' 人',blue);
      return [art,'刷卡使闸机开放。开放时通行后重新锁定，锁定时请求通行无效。',
        k===4?'已回放完毕。换一个初态，比较同一事件序列的结果。':events[k]?'下一步刷卡，闸机将开放。':current?'当前开放，下一人可通过，随后锁定。':'当前锁定，下一个通行请求不会放行。'];
    });
  run('prioritize-a-stop-condition-in-a-simulation','给小车加上停止优先规则','让小车同时收到前进和停止信号。切换判断顺序，预测哪种程序仍然会动。',
    [choose('前进',['关','开'],1),choose('停止',['关','开'],1),choose('判断顺序',['先前进','先停止']),range('运行时长',0,6,3,'拍')],'检查停止约束',([go,stop,first,k],show)=>{
      const moving=!!go&&(!stop||!first),x=38+(moving?k:0)*46;
      const art=pill(90,26,137,'前进 '+go,go?jade:blue)+pill(270,26,137,'停止 '+stop,stop?coral:blue)+
        line(26,149,332,149,ink,4)+repeat(7,i=>txt(38+46*i,175,i,ink,13))+
        place(x,131,rect(-30,-28,60,29,blue,6)+rect(-18,-47,32,24,teal,6)+dot(-16,6,10,ink)+dot(16,6,10,ink)+dot(23,-17,4,gold))+
        (show&&moving&&stop?txt(180,68,'停止信号被忽略',coral):'');
      return [art,'前进时每拍走一格，当前到第 '+(moving?k:0)+' 格。',moving&&stop?'程序先执行了前进分支。将停止条件放在前面，再用相同信号验证。':
        go&&stop?'冲突时仍保持停止，满足停止优先。':'当前没有冲突，再把两个输入同时打开检查优先级。'];
    });

  run('encode-color-pixels-with-a-palette','同一幅图需要多少位？','改变画布边长，再调整调色板。观察像素点个数和每一点的编码长度分别由什么决定。',
    [range('画布边长',3,8,6,'格'),choose('调色板',['2 色','4 色','8 色'],1),range('查看格号',1,9,4)],'计算像素编码长度',([n,b,k],show)=>{
      const colors=[ink,gold,teal,coral,blue,paper,orange,mint],num=2**(b+1),w=160/n;
      const pixel=i=>Math.abs((i%n)+2*Math.floor(i/n)-3)%num;
      const art=repeat(n*n,i=>{const box=rect(16+i%n*w,20+Math.floor(i/n)*w,w-1,w-1,colors[pixel(i)],1,i===k-1?coral:paper,i===k-1?3:0);return i<9?tap(2,i+1,box):box})+
        repeat(num,i=>rect(195+39*(i%4),24+51*Math.floor(i/4),33,25,colors[i],3)+txt(211+39*(i%4),64+51*Math.floor(i/4),i.toString(2).padStart(b+1,'0'),ink,12))+
        txt(270,140,'第 '+k+' 格  '+pixel(k-1).toString(2).padStart(b+1,'0'),blue,15)+txt(270,171,show?n*n*(b+1)+' 位':n+' × '+n+' 个像素',ink,16);
      return [art,'逐行从左到右编号。可用 '+num+' 种颜色，每点固定用 '+(b+1)+' 位。只查看前九格。',
        n*n+' 个像素 × '+(b+1)+' 位 = '+n*n*(b+1)+' 位。这里仅计算像素编号，未计调色板和文件头。'];
    });
  run('count-code-capacity-with-a-fixed-symbol-set','给同批物品编号码','每一位都能重复选用符号，首位允许为 0。改变码长，找出刚好能容纳 18 件物品的最短编码。',
    [choose('符号表',['0、1','0、1、2']),range('码长',1,5,3,'位'),range('第几件',1,18,6,'件')],'核查够不够用',([b,k,m],show)=>{
      const base=b+2,total=base**k,s=(m-1).toString(base).padStart(k,'0');
      const art=repeat(k,i=>place(180+(i-(k-1)/2)*66,21,repeat(base,j=>rect(-24,j*34,48,30,m<=total&&+s[i]===j?gold:paper)+txt(0,j*34+20,j))))+
        txt(180,144,Array(k).fill(base).join(' × ')+(show?' = '+total:''),ink,15)+
        pill(180,173,214,m>total?'这一件没有空号':'第 '+m+' 件 · '+s,m>total?coral:jade);
      return [art,'每列代表一个位置。按从小到大的次序，从全 0 号码开始分配。',
        '容量 '+total+'，'+(total<18?'还差 '+(18-total)+' 个不同号码。':base**(k-1)>=18?'足够，试试少一位。':'足够，少一位就不够了。')];
    });
  const records=[['青松','甲',8],['木棉','乙',5],['银杏','甲',12],['白杨','乙',9],['红枫','甲',4]];
  const ledger=(items,active,match)=>txt(68,25,'树名',blue,13)+txt(174,25,'样区',blue,13)+txt(275,25,'新增叶片数',blue,13)+
    items.map(([tree,zone,v],i)=>rect(14,33+32*i,332,28,active(i)?mint:paper)+[tree,zone,v].map((x,j)=>txt(68+104*j,52+i*32,x,j===2&&match&&!match(i)?coral:ink,14)).join('')).join('');
  run('filter-records-by-field-conditions','从观察表筛出目标树','同时限定样区和新增叶片数。改动一个条件，看哪些行保留。被筛掉的记录还在吗？',
    [choose('样区',['不限','甲','乙'],1),range('至少新增',4,13,8,'片')],'复核筛选边界',([group,min],show)=>{
      const keep=([name,zone,v])=>(!group||zone===label(group-1))&&v>=min,kept=records.filter(keep);
      return [show?ledger(kept,()=>true):ledger(records,i=>keep(records[i])),'符合两个条件的有 '+kept.length+' 条，共 '+sum(kept.map(r=>r[2]))+' 片。',
        kept.length?'显示 '+kept.map(r=>r[0]).join('、')+'。重设条件可以重新看到全部五条原始记录。':'没有同时满足条件的记录。放宽样区或数量条件试试。'];
    });
  run('sort-whole-records-and-average-a-range','叶片数排序，树名要跟上','按新增叶片数从大到小排。尝试只移动数字，再核对前几行的平均数和记录归属。',
    [choose('操作',['保持原样','整行排序','只排数字'],1),range('取前几行',1,5,3,'行')],'核对原表',([mode,k],show)=>{
      const sorted=records.slice().sort((a,b)=>b[2]-a[2]);
      const items=mode===0?records:mode===1?sorted:records.map(([tree,zone],i)=>[tree,zone,sorted[i][2]]);
      const xs=items.slice(0,k).map(r=>r[2]);
      return [ledger(items,i=>i<k,show?i=>records.find(r=>r[0]===items[i][0])[2]===items[i][2]:null),'绿色行参与平均。('+xs.join(' + ')+') ÷ '+k+' ≈ '+(sum(xs)/k).toFixed(2)+'。',
        mode===2?'红色数字已经对错了树名。数值平均相同，归属却错了。':mode===1?'每项记录仍能在原表对应，平均范围是前 '+k+' 行。':'原表未排序，最前面的几行并非按叶片数选出的前几名。'];
    });
  run('compare-multiple-scores-on-radar-axes','同一把尺比较两队','拖动海报队的分数，看看图形向哪个方向伸长。切换比较轴，检查哪队在该项领先。',
    [range('海报队 · 协作',1,5,3,'分'),range('海报队 · 表达',1,5,5,'分'),choose('比较',['协作','表达','设计','整理'])],'在同一轴读数',([a,b,k],show)=>{
      const A=[a,b,3,4],B=[4,3,5,2],axes=['协作','表达','设计','整理'];
      const pts=(i,v)=>[116+[0,1,0,-1][i]*v*14,100+[-1,0,1,0][i]*v*14];
      const polygon=(values,fill,s,width)=>path('M'+values.map((v,i)=>pts(i,v).join(' ')).join('L')+'Z',fill,s,width);
      const art=repeat(5,j=>polygon(Array(4).fill(j+1),'none','#a9bbcc',1))+
        repeat(4,i=>line(116,100,...pts(i,5),i===k?ochre:'#9cbdc6',i===k?3:1)+tap(2,i,txt(...pts(i,6.05),axes[i],ink,13)))+
        polygon(A,'#0779682c',jade,3)+polygon(B,'#315f9325',blue,3)+
        pill(283,53,119,'海报队   '+A[k],jade)+pill(283,96,119,'摄影队   '+B[k],blue)+
        txt(283,143,axes[k]+' · 5 分制',ink,13);
      return [art,'中心是 0，每一圈增加 1 分。高亮轴为'+axes[k]+'。',A[k]===B[k]?'同轴端点重合，此项平分。':
        (A[k]>B[k]?'海报队':'摄影队')+'在该项领先 '+Math.abs(A[k]-B[k])+' 分。换轴比较时结论可能改变。'];
    });
  run('choose-a-part-to-whole-display','圆里面的借阅份额','固定科普书的借阅量，增加绘本。科普书数量没有变，所占角度会怎么变？',
    [range('科普书',1,15,8,'本'),range('绘本',1,15,5,'本'),range('故事书',0,15,3,'本')],'核对总数与圆心角',([a,b,c],show)=>{
      const ns=[a,b,c],total=sum(ns),colors=[blue,jade,coral];
      let art='',p=-Math.PI/2;
      const xy=v=>(100+Math.cos(v)*78)+' '+(100+Math.sin(v)*78);
      ns.forEach((n,i)=>{
        const q=p+2*Math.PI*n/total;
        if(n)art+=path('M100 100L'+xy(p)+'A78 78 0 '+(n*2>total?1:0)+' 1 '+xy(q)+'Z',colors[i],paper,2);
        art+=dot(204,53+i*47,7,colors[i])+txt(219,58+i*47,['科普','绘本','故事'][i]+'   '+(show?(360*n/total).toFixed(1)+'°':(100*n/total).toFixed(1)+'%'),ink,15,'start');p=q;
      });
      return [art,'共 '+total+' 本。每一份都用自己的本数除以相同的总数。','科普部分 = '+a+' ÷ '+total+' × 360° ≈ '+(360*a/total).toFixed(1)+'°。其余书越多，固定本数占比越小。'];
    });
  const plot=(a,highlight,unit,foot,dragAt=-1,handle=-1)=>{
    const px=i=>33+i*294/(a.length-1),py=n=>158-n*10;
    return repeat(4,i=>line(30,158-40*i,338,158-40*i,'#c6d7df',1)+txt(15,162-40*i,i*4,blue,12))+
      txt(20,21,unit,ink,13,'start')+
      a.map((n,i)=>(i?line(px(i-1),py(a[i-1]),px(i),py(n),i===highlight?coral:blue,i===highlight?5:3):'')+
        dot(px(i),py(n),5,jade)+txt(px(i),182,foot[i],ink,13)+(i===dragAt?grip(px(i),py(n),handle,-10,true):'')).join('');
  };
  run('read-trend-on-a-time-axis','周五之前发生了什么？','拖动周三的观测点。找一条周末比周初高、但中间有一天回落的曲线。',
    [range('周三',0,12,3,'人'),range('周五',0,12,9,'人')],'标出回落',([m,f],show)=>{
      const a=[4,7,m,8,f],fall=a.map((v,i)=>i).filter(i=>i&&a[i]<a[i-1]);
      return [plot(a,show?fall[0]:-1,'到馆人数',['周一','周二','周三','周四','周五'],2,0),'五天记录为 '+a.join('、')+' 人。',
        (f===4?'周五和周一相同':'周五比周一'+(f>4?'多 '+(f-4)+' 人':'少 '+(4-f)+' 人'))+'。'+(fall.length?'出现回落的日子是'+fall.map(i=>'周'+'一二三四五'[i]).join('、')+'，红线标出首次回落。':'各天均未回落。')];
    });
  run('infer-a-period-from-a-time-ordered-log','给灯带找节拍','把下面的记录平移若干格。寻找已有记录里全部重合位置都相同的最小正位移。',
    [choose('序列',['甲灯','乙灯','丙灯']),range('平移',1,5,2,'格')],'标记没有对齐的格子',([mode,k],show)=>{
      const pattern=['01','011','00101'][mode],s=pattern.repeat(6).slice(0,12);
      let bad=0,art=txt(18,29,'原记录',ink,13,'start')+txt(18,113,'右移 '+k+' 格',ink,13,'start');
      for(let i=0;i<12;i++){
        const x=23+i*28,lit=v=>v==='1'?gold:blue;
        art+=dot(x,60,11,lit(s[i]));
        if(i>=k){
          const same=s[i]===s[i-k];if(!same)bad++;
          if(show&&!same)art+=line(x,74,x,132,coral,2,'4 4');
          art+=dot(x,146,11,lit(s[i-k]));
        }
      }
      return [art+txt(180,187,'黄色亮 · 蓝色灭',ink,13),'可对照 '+(12-k)+' 格。忽略右移后没有重叠的部分。',
        bad?'有 '+bad+' 处不同。这个位移不能解释现有记录。':k===pattern.length?'这是现有记录匹配的最小正位移。可再用后续时刻的数据检验。':'全部对齐，但可能有更小的位移，再试试。'];
    });

  const grid=(x,y,w,n,m,paint)=>repeat(n*m,i=>rect(x+i%n*w,y+Math.floor(i/n)*w,w-2,w-2,paint(i),3));
  run('compute-grid-updates-from-one-saved-generation','一轮更新究竟用哪张图？','每个格子都抄左边邻格的旧颜色，首列固定空白。比较同步写入和从左到右边算边改。',
    [choose('更新',['保留旧图','直接覆盖']),range('已写入',0,16,6,'格'),choose('起始图',['斜线','十字'])],'计算下一张完整图',([bad,k,mode],show)=>{
      const src=(mode?'0100111101000100':'1000010000100001').split('').map(Number),a=src.slice();
      const expected=src.map((x,i)=>i%4?src[i-1]:0);
      for(let i=0;i<k;i++)a[i]=i%4?(bad?a:src)[i-1]:0;
      const art=grid(18,38,33,4,4,i=>src[i]?blue:paper)+grid(210,38,33,4,4,i=>show&&a[i]!==expected[i]?'#ffb794':a[i]?jade:paper)+
        txt(84,25,'保留的旧图',blue)+txt(276,25,'当前写入结果',jade)+txt(180,113,'→',ink,26)+
        (k<16?rect(209+k%4*33,37+Math.floor(k/4)*33,33,33,'none',3,coral,2):'')+
        txt(180,190,show?'橙色格与目标图不同':'红框内是下一个要写入的格',ink,13);
      return [art,'已经改写 '+k+' 格。每行从左边开始，首格写空白。','全部写完时，图案应整体右移一列，最右列移出。'+(bad?'覆盖后的左邻格无法提供旧颜色。':'独立旧图可让每一格都读到同一轮记录。')];
    });
  run('trace-a-sliding-filter-to-extract-local-image-features','把窗口滑过明暗交界','窗内白格为 0、深格为 1。同一窗口滑到不同位置，哪里算出的差异最大？',
    [range('左上角列号',1,4,2),range('左上角行号',1,4,2),choose('方向',['右列减左列','下行减上行'])],'计算四格的加权和',([x,y,vertical],show)=>{
      const pixels=['00011','00011','00111','01111','00111'].join('').split('').map(Number);
      const filter=vertical?[-1,-1,1,1]:[-1,1,-1,1],p=x-1+5*(y-1);
      const input=[p,p+1,p+5,p+6].map(i=>pixels[i]),products=input.map((n,i)=>n*filter[i]);
      const art=grid(13,22,31,5,5,i=>pixels[i]?blue:paper)+
        drag(0,rect(11+31*(x-1),20+31*(y-1),64,64,'#ffcf5333',5,coral,3),31)+
        txt(259,25,'窗口权重',ink)+repeat(4,i=>pill(221+76*(i%2),54+39*Math.floor(i/2),67,input[i]+'×'+(filter[i]>0?'1':'−1'),filter[i]>0?jade:blue))+
        txt(259,140,show?'响应 '+sum(products):'响应 ？',ink,20)+txt(259,170,'左右拖动红框',ink,13);
      return [art,'窗口内像素依次为 '+input.join('、')+'。权重保持不动。',
        products.map(n=>n<0?'('+n+')':n).join(' + ')+' = '+sum(products)+'。绝对值越大，这个方向上的局部差异越明显。'];
    });
  run('count-dense-connection-weights-by-adjacent-layer-shapes','把网络的连接一根根数清','增减隐藏节点，先预测新增一颗隐藏节点，会多出几根线。这里只数相邻层之间的连接权重。',
    [range('输入节点',1,5,3),range('隐藏节点',1,5,4),range('输出节点',1,4,2),choose('查看',['全部','前段','后段'])],'分段复核',([a,b,c,k],show)=>{
      const ns=[a,b,c],pos=(i,j)=>[40+i*140,99+(j-(ns[i]-1)/2)*32];
      let art='';
      for(let i=0;i<2;i++)for(let j=0;j<ns[i];j++)for(let q=0;q<ns[i+1];q++)art+=line(...pos(i,j),...pos(i+1,q),k&&k!==i+1?'#d8e2e7':i?jade:blue,1.8);
      ns.forEach((n,i)=>{art+=txt(40+i*140,18,['输入','隐藏','输出'][i],ink,13)+repeat(n,j=>dot(...pos(i,j),10,paper,i===2?jade:blue,3))});
      return [art+txt(180,193,show?a+' × '+b+' + '+b+' × '+c+' = '+(a*b+b*c):'不计偏置，也不跨层连接',ink,13),
        '前段 '+a*b+' 条，后段 '+b*c+' 条。','共 '+(a*b+b*c)+' 条。增加一个隐藏节点，前段加 '+a+' 条，后段加 '+c+' 条，共加 '+(a+c)+' 条。'];
    });
  run('propagate-features-through-a-small-network','沿着权重算到输出','每条线先乘权重，汇合处相加。隐藏层把负值改为 0。调节一条连线，观察输出何时不再改变。',
    [range('输入 A',0,6,3),range('输入 B',0,6,4),range('蓝线权重',-3,3,1)],'逐层展开',([a,b,w],show)=>{
      const u=Math.max(0,w*a-b),v=Math.max(0,a+b),out=2*u+v;
      const ps=[[37,51],[37,147],[184,51],[184,147],[318,99]];
      let art='';
      [[0,2,w],[0,3,1],[1,2,-1],[1,3,1],[2,4,2],[3,4,1]].forEach(([i,j,n],k)=>{
        const [x,y]=ps[i],[r,s]=ps[j];
        art+=line(x,y,r,s,k?teal:blue,k?2:5)+pill(x+(r-x)*.32,y+(s-y)*.32,32,n,k?jade:blue);
      });
      [a,b,u,v,show?out:'?'].forEach((n,i)=>{art+=dot(...ps[i],22,paper,blue,2)+txt(ps[i][0],ps[i][1]+5,n,ink,16)});
      return [art+txt(180,190,'输入 → 负值归零 → 加权求和',ink,13),'上方隐藏值 '+u+'，下方隐藏值 '+v+'。上方归零前为 '+(w*a-b)+'。',
        '上路 '+u+' × 2，下路 '+v+' × 1，最终输出 '+out+'。上路加权和小于或等于 0 时，再调低它也不会减少输出。'];
    });
  function features(key,title,train) {
    run(key,title,train?'用两组已标记点的平均坐标当参照。挪动未知点，让两类距离相同。':'点在同一坐标系内，横纵两轴单位相同。移动黄色点，比较它到两个参照的直线距离。',
      [range('横坐标',0,8,4),range('纵坐标',0,8,3),...(train?[range('甲组第二点纵坐标',1,7,6)]:[])],'比较距离的平方',([x,y,k],show)=>{
        const pos=(i,j)=>[26+20*i,178-20*j];
        const refs=train?[[2,(2+k)/2],[6,4]]:[[2,2],[6,6]];
        let art=repeat(9,i=>line(...pos(0,i),...pos(8,i),'#cfdee4',1)+line(...pos(i,0),...pos(i,8),'#cfdee4',1)+txt(26+i*20,193,i,ink,11)+txt(11,182-i*20,i,ink,11));
        if(train)[[2,2],[2,k],[6,3],[6,5]].forEach(([a,b],i)=>art+=dot(...pos(a,b),6,paper,i<2?blue:jade,2));
        const ds=refs.map(([a,b],i)=>{
          const color=i?jade:blue,d=(x-a)**2+(y-b)**2;
          art+=line(...pos(x,y),...pos(a,b),color,2,'4 4')+dot(...pos(a,b),9,color)+
            pill(277,43+81*i,130,label(i)+' ('+a+', '+b+')',color)+txt(277,77+81*i,show?'平方 '+d:'距离 '+Math.sqrt(d).toFixed(2),ink,14);
          return d;
        });
        art+=grip(...pos(x,y),0,20);
        return [art,'黄点 ('+x+', '+y+')，沿横向拖动或用滑块移动。圆点表示两组参照。','到甲、乙的距离平方依次为 '+ds.join(' 和 ')+'。'+(ds[0]===ds[1]?'完全相同，单靠距离无法二选一。':(ds[0]<ds[1]?'甲':'乙')+'更近。结论只在当前坐标和度量下成立。')];
      });
  }
  features('compare-feature-vectors-under-one-similarity-measure','哪一个参照更相似？',false);
  features('build-labeled-class-references-and-check-ambiguous-assignments','两组参照的分界线',true);
  run('validate-a-linear-regression-on-new-numeric-records','一条线能预测多准？','蓝色圆点是已有记录，黄色是预留记录。在查看黄色点之前拟一条线，再比较它在新记录上的误差。',
    [range('斜率',0,3,2),range('截距',0,4,1),choose('预留横坐标',['3','5','7'])],'查看预留数值',([a,b,k],show)=>{
      const x=[3,5,7][k],actual=[6,12,13][k],pred=a*x+b,pos=(i,j)=>[31+i*42,172-j*6];
      let art=repeat(6,i=>line(...pos(0,5*i),...pos(7,5*i),'#c2d6e0',1)+txt(15,176-i*30,5*i,ink,12))+
        repeat(8,i=>txt(31+i*42,190,i,ink,12))+line(...pos(0,b),...pos(7,7*a+b),jade,3)+
        [[1,3],[2,5],[4,9],[6,13]].map(p=>dot(...pos(...p),6,blue)).join('')+dot(...pos(x,pred),7,paper,jade,2);
      if(show)art+=line(...pos(x,pred),...pos(x,actual),coral,4)+dot(...pos(x,actual),6,gold,ochre,2);
      return [art,'模型 y = '+a+'x + '+b+'。给定 x = '+x+'，预测值为 '+pred+'。',
        '实际为 '+actual+'，绝对误差为 '+Math.abs(pred-actual)+'。'+(x>6?'输入已超过已有范围，更需谨慎验证。':'此点用于检查预测。若用它调整模型，应另留新记录验证。')];
    });
  run('adjust-a-model-parameter-using-labeled-training-errors','把分类边界挪到哪里？','右侧含边界预测为蓝类，左侧预测为橙类。拖动分界线，看看训练记录中的误分数。选好后再检验预留记录。',
    [range('分界',1,10,4)],'用预留记录检查',([k],show)=>{
      const pts=[[1,0],[2,0],[3,0],[4,0],[5,1],[6,0],[7,1],[8,1],[9,1]],test=[[5,0],[8,1]];
      const errs=a=>a.filter(([x,c])=>+(x>=k)!==c).length;
      const pos=x=>30*x+8;
      const dots=(a,y)=>a.map(([x,c])=>dot(pos(x),y,10,c?blue:orange)+(+ (x>=k)!==c?dot(pos(x),y,14,'none',ink,2):'')).join('');
      const art=rect(16,34,pos(k)-16,120,'#ffdfc7')+rect(pos(k),34,342-pos(k),120,sky)+
        line(pos(k),32,pos(k),155,ink,2)+repeat(10,i=>txt(pos(i+1),177,i+1,ink,13))+
        txt(20,21,'训练集 · 圈出误分',ink,13,'start')+dots(pts,65)+
        (show?dots(test,123):txt(180,128,'预留样本暂时隐藏',blue,14))+grip(pos(k),34,0,30);
      return [art,'分界为 '+k+'，上排训练样本中误分 '+errs(pts)+' 个。','下排 2 条预留记录中错 '+errs(test)+' 条。训练误分少，仍可能在新记录上出错。'];
    });

  const graph=(names,p,show)=>p.map((v,i)=>txt(58,43+i*58,names[i],ink,14)+
    rect(99,23+i*58,187,28,paper)+rect(99,23+i*58,187*v,28,[blue,jade,orange][i])+txt(322,43+i*58,show?(100*v).toFixed(1)+'%':'？',ink,14)).join('');
  run('predict-a-next-token-from-context-specific-counts','换一段前文再数一遍','接在“我去”之后的词，是否也常接在“周末我去”之后？切换前文，按匹配记录重新统计。',
    [choose('匹配前文',['我去','周末我去','放学我去']),range('新增“周末我去球场”',0,8,1,'条')],'计算条件比例',([k,n],show)=>{
      const a=[1,5,2+n],b=[8,1,2],vs=k===0?a.map((v,i)=>v+b[i]):k===1?a:b,total=sum(vs);
      const names=['图书馆','公园','球场'];
      const art=graph(names,vs.map(v=>v/total),show)+txt(180,191,'教学语料共 '+(sum(a)+sum(b))+' 条 · 匹配 '+total+' 条',ink,13);
      return [art,'匹配记录里，图书馆、公园、球场分别出现 '+vs.join('、')+' 次。',
        '每个次数都除以 '+total+'。最高的是'+names.filter((v,i)=>vs[i]===Math.max(...vs)).join('、')+'。这里只描述这批记录。'];
    });
  run('isolate-decoding-temperature-from-training-data-and-prompt','同样的候选，换个温度','三个候选分数固定为 2、1、0。调温度后用一组固定的抽样刻度比较输出分布。',
    [range('温度',0.2,2,1,'',0.1),range('抽样次数',10,100,50,'次',10)],'对照理论概率',([t,n],show)=>{
      const scores=[2,1,0].map(x=>Math.exp(x/t)),p=scores.map(x=>x/sum(scores)),counts=[0,0,0];
      for(let i=0;i<n;i++){
        const r=((i*37+19)%101+.5)/101;counts[r<p[0]?0:r<p[0]+p[1]?1:2]++;
      }
      const art=graph(['候选甲','候选乙','候选丙'],p,show)+txt(180,190,'固定抽样序列 · '+counts.join('、')+' 次',ink,13);
      return [art,'分数除以温度，取指数再归一化。条长表示理论概率，底部为固定序列的模拟计数。',
        '甲的概率约 '+(100*p[0]).toFixed(1)+'%。温度上升时概率趋于平缓，训练数据、输入和原始分数都没变。'];
    });
  run('combine-context-using-position-specific-attention-weights','把三个位置的线索混合','这是单维数值示例。给不同位置分配相对权重，观察合成值会靠近哪个位置的线索。',
    [range('位置一权重',0,5,2),range('位置二权重',0,5,3),range('位置三权重',0,5,1)],'计算加权结果',(ws,show)=>{
      const values=[2,8,5],total=sum(ws),out=sum(ws.map((w,i)=>values[i]*w));
      const art=repeat(3,i=>line(59+i*121,44,180,153,ws[i]?blue:'#cbdae1',1+ws[i]*2))+
        repeat(3,i=>pill(59+i*121,28,94,'值 '+values[i],blue)+pill(95+i*85,83,60,total?ws[i]+'/'+total:'—',total?jade:coral))+
        pill(180,156,140,!total?'缺少权重':show?(out/total).toFixed(2):'合成值 ？',ink);
      return [art,'相对权重之和为 '+total+'。'+(!total?'请至少把一个权重调到正数。':'连线越粗，权重越大。'),total?
        '加权和 '+out+' ÷ '+total+' ≈ '+(out/total).toFixed(2)+'。这是组合后的线索值，不能当作下一个词元的概率。':'权重全零，无法归一化。'];
    });

  return labs;
})();
