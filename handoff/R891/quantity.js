// The controls change a worked example. No scores or saved responses are read.
const quantity891Labs=(()=>{
  const {labs,lab,range:R,choose:C,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,ivory,paper,
    rect:b,dot:d,line:l,path:p,txt:t,place:at,repeat:r,tap,drag,grip,person}=projectLabKit('quantity891');
  const tasks=[
    ["math.bnu-five-upper-digit-filter","文件夹编号怎样筛出 5 的倍数"],
    ["math.mystery-number-cross-clues","从两个候选数中筛出唯一谜底"],
    ["math.prove-the-digit-sum-test-by-removing-place-value-groups","从数位值中提出共同因数 3"],
    ["math.bnu-five-upper-common-compare","两张因数卡上最大的同号是哪一个"],
    ["math.pep1a-tell-ten","问合起来，还是问相差"],
    ["math.pep1b-order","船先离开，又返回"],
    ["math.separate-cash-outflow-from-net-balance-in-a-signed-ledger","报告支出要把收入也加进来吗？"],
    ["math.pep1a-swap-large","两组小球交换位置"],
    ["math.pulse-window-before-recovery","两段时长不同，怎样比较次数？"],
    ["math.bnu-eight-upper-false-converse","先查除以 3，再查除以 6"],
    ["math.bnu-eight-upper-text-history","年表需要哪类证据"],
    ["math.balance-team-counts-before-comparing-a-tug-game","红队少一人时，蓝队怎样变？"],
    ["math.compare-two-remainders-from-the-same-start-by-checking-the-size-of-each-removal","两盒各有九片，用得多还是剩得多？"],
    ["math.pep1a-chain-reverse","同样多的笔进来又出去"],
    ["math.pep1b-compare-gap","小叶比小亮少多少枚贝壳？"],
    ["math.reconstruct-queue-size-by-including-the-reporter-once","前后的人都数过了，还缺谁？"],
    ["math.sh54-2a-combine-vehicles-then-subtract-category","两车按车次分，再按身份分"],
    ["math.sh54-2a-complete-a-comparison-diagram","十七棵应该标在哪一段？"],
    ["math.sh54-2a-reuse-a-reference-not-an-intermediate","求鸭的只数，哪条信息可以移开？"],
    ["math.sh54-2a-reverse-more-and-less","树上比草地多，反过来怎样说？"],
    ["math.sh54-2a-unmatched-segment","长线段多出的部分表示多少？"],
    ["math.bnu-three-upper-growth-gap","身高从年初到年底增加多少？"],
    ["math.pep4b-commute","两组书的顺序能交换吗？"],
    ["math.unmarked-single-factor","单独的三十六相当于几份？"],
    ["math.division-scale-both-integers-invariant","能不能只去掉一个零"],
    ["math.pep3b-feedback-step","两次错在同一步吗？"],
    ["math.sh54-5a-decimal-quotient-point","整数和十分之一分别平均分"],
    ["math.nutrient-equal-base","标签要先核对比较单位"],
    ["math.pep4b-compare-dec","三条路线的距离差"],
    ["math.pep4b-units","三张标签怎样配"],
    ["math.pep6a-joint-trip","两车满载各运一次"],
    ["math.split-an-unshared-and-a-shared-work-phase-before-dividing-by-combined-rates","乙刚加入时，已经做了多少？"],
    ["math.bnu-seven-upper-teamwork","两人一小时能整理多少卡片？"],
    ["math.degree-borrow-across-empty-minutes","四十度怎样借到角秒？"],
    ["math.carry-minutes-after-recovering-an-acute-angle","精确到角分，怎样处理连续进位？"],
    ["math.combine-field-production-by-multiplying-each-area-by-its-own-yield-rate","一公顷一格，哪几格乘 a"],
    ["math.bnu-three-lower-alpha-break","首字母相同，比较第二位"],
    ["math.ratio-three-group-share","十个人按人数分五十份"],
    ["math.revise-a-mathematical-model-after-its-assumptions-fail","八元一本，十本的账单为何是 86？"],
    ["math.complete-a-number-grid-that-increases-by-one-in-two-directions","这张表向下也只加一"],
    ["math.pep1b-swap-cards","调换数字的位置"],
    ["math.mental-round-ten-compensate-add-subtract","多减了一本，怎样还原？"],
    ["math.sh54-2a-reverse-two-digit-cards","调换数字的位置"],
    ["math.sh54-2b-move-one-place-value-counter","移动一颗，读数怎样变？"],
    ["math.sh54-2b-remove-one-place-value-counter","移动一颗，读数怎样变？"],
    ["math.compare-additive-counting-marks-with-decimal-place-value","加法记数和位置记数有什么差别？"],
    ["math.jj4a-tens-division","同时缩小，盒数会变吗？"],
    ["math.bnu-seven-upper-calendar","从十六日走到左上角"],
    ["math.calendar-nine-cell-sum-center-and-edge-conditions","月历对角两格的和"],
    ["math.bnu-two-lower-cell-logic","小船在哪一扇柜门后"],
    ["math.bnu-two-lower-eliminate-pair","每个活动只能分给一人"],
    ["math.bnu-two-upper-split-guess","一问能不能分成两边各四个"],
    ["math.explain-all-three-checks-for-a-completed-four-by-four-grid","只查行列会漏掉什么"],
    ["math.locate-the-only-cell-available-for-a-particular-digit","一行里的 1 有两个候选格"],
    ["math.sh54-2b-use-each-number-card-once","算到 24，还要查用了哪些卡"],
    ["math.use-row-column-and-box-to-find-a-cells-only-digit","逐个试填，哪条规则会冲突"],
    ["math.identify-exclusive-partners-from-complementary-attendance-records","每次恰有一人出席"],
    ["math.bnu-eight-upper-crossed-labels","“混合”的标签确定贴错了"],
    ["math.signed-win-loss-check","同一场比赛，两人的得分怎样配对？"],
    ["math.common-water-mix-compare","把两个比的后项都调成九十"],
    ["math.unit-rate-pair-mismatch","找出同速行驶表中写反的两格"],
    ["math.compare-mixture-by-sugar-water-ratio","比值的分母是水还是总量"],
    ["math.apply-a-given-tax-rate-to-the-specified-assessment-base","免计部分要不要乘百分之四？"],
    ["math.percent-successive-changes-update-base","两次各剔除百分之十，剩多少？"],
    ["math.bnu-seven-upper-f-age-cut","六十岁及以上包含哪两段？"],
    ["math.bnu-eight-lower-tourist","十一人团票，免一人再打折"],
    ["math.quotient-extra-zero","同时缩小，盒数会变吗？"],
    ["math.bnu-five-upper-factor-window","连续筛两次，哪张号码牌留下"],
    ["math.update-a-truck-load-by-separating-unloaded-and-loaded-box-counts","卸五箱再装八箱，离站时有多少？"],
    ["math.compare-a-connecting-route-with-a-direct-route-between-the-same-places","两段飞机航程比直达多多少？"],
    ["math.fraction-time-common-window","两船都按十分钟折算"],
    ["math.rate-inverted-units","时间与路程的比，单位怎样读？"],
    ["math.qualify-a-quantity-gap-by-using-the-same-reference","只多一点和多很多"],
    ["math.check-the-reasonableness-of-a-large-integer-difference-with-nearby-landmarks","用整百数检查减法"],
    ["math.compare-rounding-a-total-with-adding-rounded-parts","合计后再取近似，次序能换吗"],
    ["math.round-a-decimal-cost-after-aggregation-when-the-charge-rule-counts-the-basket-as-one","整单舍入和逐项舍入相差多少"],
    ["math.explain-and-check-a-math-result","从总价中去掉一本来验算"],
    ["math.preserve-the-total-when-reversing-an-operation-without-recomputing","从和里取走哪一块"],
    ["math.switch-the-given-and-unknown-count-in-a-part-whole-story","改变问题后，哪些数要给出来"],
    ["math.sh54-1b-clock-hand-length","钟面上的短针和长针"],
    ["math.fixed-break-schedule-repair","哪段空闲够连续读三十分钟？"],
    ["math.test-itinerary-deadline-and-spending-per-person","时间与费用都不能超上限"],
  ];
  const plum='#665693',rose='#f9dace',fog='#edf6f6',slate='#4b637a',muted='#bfd4d8';
  const width=s=>[...String(s)].reduce((w,c)=>w+(c.charCodeAt(0)>255?1:.62),0);
  const T=(x,y,s,w=326,c=ink,size=14)=>t(x,y,String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;'),c,Math.min(size,w/Math.max(1,width(s))));
  const tag=(x,y,s,w=112,color=paper,fg=ink,size=14)=>b(x-w/2,y-14,w,28,color,7)+T(x,y+5,s,w-9,fg,size);
  const frame=(c=fog)=>b(0,0,360,200,c,0);
  const rail=(i,v,lo,hi,y=175,x=23,w=314)=>{
    const u=w/(hi-lo),end=x+u*(v-lo);
    return l(x,y,x+w,y,muted,5)+l(x,y,end,y,jade,5)+grip(end,y,i,u);
  };
  const tabs=(i,current,labels,y=176,x=10,w=340)=>labels.map((a,k)=>tap(i,k,tag(x+(k+.5)*w/labels.length,y,a,w/labels.length-5,current===k?gold:paper))).join('');
  const clean=x=>Number(x.toFixed(6)),fmt=x=>String(clean(x)).replace('-','−');
  const sign=x=>x<0?fmt(x):'＋'+fmt(x);
  const good=q=>q?mint:rose;
  const gcd=(a,c)=>c?gcd(c,a%c):a;
  const axis=(x,y,w,h)=>l(x,y,x+w,y,slate,1.4)+l(x,y-h,x,y,slate,1.4);
  const add=(i,prompt,params,render,title=tasks[i][1])=>{
    const id=tasks[i][0];
    if(labs[id])throw Error('duplicate '+id);
    lab(id,title,'quantity891-'+id.slice(5),prompt,params,'核对推理',values=>render(...values));
  };


  const list=(xs,f)=>xs.map(f).join(''),times=(n,f)=>Array.from({length:n},(_,i)=>f(i));
  const navy='#1a3d52',sea='#7db8c7',sand='#f7d8a0',grass='#9fcca0',lilac='#dedff7',rust='#aa3b24',ocean='#d7edf5';
  const dot=(x,y,c=blue,q=8)=>d(x,y+1.5,q,'#12304748')+d(x,y,q,c,paper,1)+d(x-.26*q,y-.27*q,.27*q,'#ffffff77');
  const arrow=(x,y,u,v,c=jade,w=3)=>l(x,y,u,v,c,w)+at(u,v,p('M0 0L-8 -4L-8 4Z',c),1,Math.atan2(v-y,u-x)*180/Math.PI);
  const pad=(x,y,w,label,text,c=navy)=>b(x,y,w,56,paper,9)+T(x+w/2,y+19,label,w-8,slate,13)+T(x+w/2,y+44,text,w-8,c,18);
  const box=(x,y,q,c=gold)=>b(x,y,q,q,c,2,ochre)+b(x+q*.37,y,q*.26,q*.52,ivory,0);
  const strip=(x,y,w,h,c=teal)=>b(x,y,w,h,c,Math.min(w/2,h/2,4));
  const bracket=(x,u,y,c=slate)=>l(x,y,u,y,c,1.5)+l(x,y-5,x,y+5,c)+l(u,y-5,u,y+5,c);
  const fraction=(n,v)=>v===0?'无定义':n%v===0?String(n/v):(n/gcd(n,v))+'/'+(v/gcd(n,v));
  const pairs=['甲和乙','甲和丙','乙和丙'],who='甲乙丙丁',pair=k=>[[0,1],[0,2],[1,2]][k];
  const boat=(x,y,c)=>at(x,y,p('M-13 -2H13L8 5H-7Z',c)+l(-2,-3,-2,-14,navy,1.6)+p('M0 -14L9 -5H0Z',paper,c));
  const pin=(x,y,s,c=navy)=>d(x,y,13,c,paper,1.6)+T(x,y+5,s,23,paper,13);
  const tick=(x,y,c=jade)=>p('M'+x+' '+y+'l4 4 9 -10','none',c,3);
  const cross=(x,y,c=rust)=>l(x-5,y-5,x+5,y+5,c,2.5)+l(x+5,y-5,x-5,y+5,c,2.5);
  const keys=(xs,c=navy)=>list(xs,(a,j)=>tag(64+116*j,137,a,110,c,paper));
  const readMoney=n=>(n/100).toFixed(2);
  const hm=m=>Math.floor(m/60)+':'+String(m%60).padStart(2,'0');

  // 整除。把筛选中的漏选、多选、重复与反例画在原始集合里。
  add(0,'选一个要找的倍数，再试不同筛选办法。看看哪几个文件夹能推翻这条规则。',[C('寻找',['5 的倍数','2 的倍数']),C('筛选',['末位 0 或 5','首位是 5','含数字 5','末位偶数'],1)],(k,n)=>{
    const m=k?2:5,wrong=[],miss=[],kept=[];
    const chart=list([50,51,52,55,60,65,75,82,105],(v,i)=>{
      const yes=[v%5===0,String(v)[0]==='5',String(v).includes('5'),v%2===0][n],ok=v%m===0;
      (yes?(ok?kept:wrong):ok?miss:[]).push(v);
      return at(10+i%3*115,6+40*Math.floor(i/3),b(0,0,42,13,slate)+b(0,6,105,31,yes?(ok?mint:rose):ok?gold:paper,6)+T(42,28,v,67,ink,17)+(yes?(ok?tick(75,22):cross(81,22)):ok?d(80,22,5,ochre):''));
    });
    return [frame()+chart+keys(['选对 '+kept.length,'漏 '+miss.length,'多 '+wrong.length])+tabs(0,k,['找 5 的倍数','找 2 的倍数']),
      '寻找 '+m+' 的倍数。'+['末位是 0 或 5','第一位是 5','数里有 5','末位是偶数'][n]+'，漏选 '+(miss.join('、')||'无')+'，多选 '+(wrong.join('、')||'无')+'。',
      '每个整十都能被 '+m+' 整除，所以只需检查个位。符合的编号是 '+[...kept,...miss].sort((a,b)=>a-b).join('、')+'。'];
  },'文件夹编号筛选器');
  add(1,'先找出既是指定数的因数又是 6 的倍数的号码。追加一条线索，能否确定唯一号码？',[C('找谁的因数',['18','24','36']),R('号码小于',5,38,20)],(k,n)=>{
    const m=[18,24,36][k],a=times(m,i=>i+1).filter(v=>m%v===0),picks=a.filter(v=>v%6===0),end=picks.filter(v=>v<n);
    return [frame()+list(a,(v,j)=>at(41+70*(j%5),27+43*Math.floor(j/5),tag(0,0,v,57,v%6===0?v<n?gold:lilac:paper)+(v%6===0&&v>=n?l(-18,8,18,-8,coral):'')))+
      tag(180,128,'小于 '+n+' · '+(end.join('、')||'无'),295,navy,paper)+rail(1,n,5,38),
      m+' 的因数里有 '+picks.join('、')+' 是 6 的倍数。加上“小于 '+n+'”后剩 '+end.length+' 个。',
      end.length===1?'同时满足三条条件的只有 '+end[0]+'。':end.length?'线索不够。把上限调到第二个候选数试试。':'限制太严，连最小的候选数也被排除了。'];
  },'数谜只剩一个答案吗');
  add(2,'调整百位或十位，再交换两位数字。原数与数字和互相差几个 3？',[R('百位卡',1,9,4),R('十位卡',1,9,6),C('顺序',['原排列','交换百和十'])],(a,h,k)=>{
    const v=k?[h,a,2]:[a,h,2],n=100*v[0]+10*v[1]+2,s=a+h+2;
    return [frame()+list(v,(z,j)=>at(8+116*j,7,b(0,0,111,107,paper,7)+T(55,20,'百十个'[j]+'位')+r(z,i=>dot(16+10*i,36,j===0?blue:j===1?teal:orange,4.8))+T(55,67,z*(10**(2-j))+' − '+z,100)+T(55,93,'＝ 3 × '+z*[33,3,0][j],102,jade,16)))+
      tag(180,137,n+' − '+s+' ＝ 3 × '+((n-s)/3),280,navy,paper,16)+tabs(2,k,['原排列','交换百和十']),
      '原数 '+n+'，各位和 '+s+'。除以 3 都余 '+s%3+'。',
      '百位差 99 × '+v[0]+'，十位差 9 × '+v[1]+'，个位差零。差总是 3 的倍数，交换数字后，数字和不变，整除性也不变。'];
  });
  add(3,'在两排数表中追踪相同的数。由因数表换成倍数表，应该从哪一头找？',[C('数表',['正因数','正倍数']),R('第一张表',8,20,16, '',4)],(k,n)=>{
    const m=24,g=gcd(n,m),h=n*m/g,xs=[n,m].map(z=>k?times(Math.max(6,h/z),i=>z*(i+1)):times(z,i=>i+1).filter(v=>z%v===0));
    const both=xs[0].filter(v=>xs[1].includes(v)),res=k?h:g;
    return [frame()+list(xs,(v,i)=>at(9,10+59*i,T(12,28,i?m:n,26,ink,16)+list(v,(a,j)=>tag(31+(j+.5)*306/v.length,23,a,306/v.length-3,a===res?gold:both.includes(a)?mint:paper))))+
      tag(180,137,(k?'最小公倍数':'最大公因数')+' · '+res,245,navy,paper)+tabs(0,k,['因数表','倍数表']),
      '两张'+(k?'倍数表已列出部分':'因数表')+'共有 '+both.join('、')+'。取'+(k?'最小':'最大')+'的 '+res+'。',
      k?res+'÷'+n+'＝'+res/n+'，'+res+'÷24＝'+res/24+'。更早的正倍数还未同时出现。':n+'÷'+res+'＝'+n/res+'，24÷'+res+'＝'+24/res+'。再大的数不能同时整除它们。'];
  },'两张数表里的共同号码');

  add(4,'花坛有红花和黄花。移动红花数量，再变一变问题，用图把故事说完整。',[R('红花',1,6,6,'朵'),C('问什么',['合起来','相差几朵'])],(n,k)=>{
    const flower=(x,y,c,yes)=>at(x,y,l(0,0,0,17,jade)+p('M0 13Q-12 13 -10 6Q-3 6 0 13',grass)+r(6,i=>d(8*Math.cos(i*Math.PI/3),8*Math.sin(i*Math.PI/3),5,c))+d(0,0,5,ivory)+(yes?d(0,2,20,'none',ink,1.5):''));
    return [frame()+b(0,90,360,21,grass,0)+list([n,4],(z,j)=>r(z,i=>flower(47+52*i,29+j*49,j?gold:coral,!k||i>=Math.min(n,4))))+
      tag(180,134,k?'相差 '+Math.abs(n-4)+' 朵':'一共 '+(n+4)+' 朵',205,navy,paper)+rail(0,n,1,6),
      '红花 '+n+' 朵，黄花 4 朵。'+(k?'两种花相差几朵？':'一共有几朵花？'),
      k?'上下配对后数没配上的。'+Math.max(4,n)+' − '+Math.min(4,n)+' ＝ '+Math.abs(4-n)+'（朵）。':'圈住两种花，'+n+' ＋ 4 ＝ '+(n+4)+'（朵）。'];
  });
  add(5,'30 条船中有 8 条划走了。选几条回来，沿时间往前或往后看。',[R('回来的船',1,8,5,'条'),C('时刻',['起初','划走','回来'],2)],(n,k)=>{
    const a=k?22:30,z=k===2?n:0;
    return [frame(ocean)+r(30,i=>{const x=28+i%10*34,y=27+31*Math.floor(i/10);return i<a+z?boat(x,y,i>=a?jade:blue):p('M'+(x-9)+' '+y+'h18','none',sea,2)})+
      tag(180,130,'岸边 '+(a+z)+' 条',186,navy,paper)+tabs(1,k,['起初','划走','回来']),
      '先划走 8 条，计划回来 '+n+' 条。'+['起初有 30 条。','划走后有 30 − 8 ＝ 22 条。','回来后有 22 ＋ '+n+' ＝ '+(22+n)+' 条。'][k],
      '先减去划走的，再加上回来的。30 − 8 ＋ '+n+' ＝ '+(22+n)+'（条）。'+(n===8?'划走的都回来了。':'还有 '+(8-n)+' 条没回来。')];
  });
  add(6,'账目用正数记收入、负数记支出。拖动第二笔支出，分别算支出总额和净额。',[R('第二笔支出',5,85,25,'元',5),C('统计范围',['只看支出','只看收入','净额'],2)],(n,k)=>{
    const xs=[80,-12,-n,6],v=[12+n,86,74-n][k];
    return [frame()+l(112,9,112,145,slate,1.5)+list(xs,(a,i)=>at(112,23+i*34,strip(Math.min(0,a),-10,Math.abs(a),k===2||k===+(a>0)?20:5,k===2||k===+(a>0)?a>0?teal:coral:muted)+T(a<0?31:-31,5,sign(a),54)))+
      pad(215,44,136,['支出合计','收入合计','本期净额'][k],v+' 元')+rail(0,n,5,85),
      '收入 86 元，支出 '+(12+n)+' 元。'+['支出是 12＋'+n+'。','收入是 80＋6。','净额为 '+fmt(v)+' 元。'][k],
      '支出的金额按正值相加。净额是 86 − '+(12+n)+' ＝ '+fmt(74-n)+'（元）。'+(74<n?'负数说明支出大于收入。':'')];
  });
  add(7,'拖动两组球的颗数。把较大的一组先放进十格框，还缺几颗就能凑十？',[R('蓝球',2,5,3,'颗'),R('黄球',8,9,9,'颗'),C('先放',['蓝球','黄球'])],(n,m,k)=>{
    const a=k?m:n,h=k?n:m;
    return [frame()+b(10,10,217,95,paper,6,slate,1.6)+r(10,i=>dot(32+43*(i%5),35+44*Math.floor(i/5),(i<a)===!!k?gold:blue,i<a?15:12))+
      r(n+m-10,i=>dot(257+(i%2)*39,35+44*Math.floor(i/2),k?blue:gold,15))+
      tag(180,134,a+' ＋ '+(10-a)+' ＋ '+(n+m-10)+' ＝ '+(n+m),250,navy,paper,17)+tabs(2,k,['先放蓝球','先放黄球']),
      '先放 '+a+' 颗，还差 '+(10-a)+' 颗满十。另一组 '+h+' 颗分出 '+(10-a)+' 颗，还剩 '+(n+m-10)+' 颗。',
      a+' ＋ '+h+' ＝ 10 ＋ '+(n+m-10)+' ＝ '+(n+m)+'。先放较大的一组，凑十只要补一两颗。'];
  },'换一组先凑十');
  add(8,'这是练习用的两次计数记录。调整结束时 15 秒的次数，再把两次的时间窗口统一到一分钟。',[R('后 15 秒',12,30,24,'次'),C('比较单位',['原始次数','换成每分钟'])],(n,k)=>{
    const gap=n*4-72;
    return [frame()+list([36,n],(a,i)=>at(9,9+i*68,T(79,16,i?'后 · 每段 15 秒':'前 · 每段 30 秒',151)+T(251,16,a*(k?(i?4:2):1)+(k?' 次/分':' 次'),135,blue,16)+
      r(i?4:2,j=>b(6+j*(i?82:164),25,(i?82:164)-3,29,paper,4)+(j&&!k?'':strip(6+j*(i?82:164),25,a*2.6,29,i?teal:blue)))))+
      tabs(1,k,['原始次数','换成每分钟']),
      '前 30 秒 36 次，后 15 秒 '+n+' 次。'+(k?'换算后比起点'+(gap?(gap>0?'多 ':'少 ')+Math.abs(gap)+' 次/分。':'没有变化。'):'时长不同，不能直接比次数。'),
      '先算 36 × 2 ＝ 72，再算 '+n+' × 4 ＝ '+(4*n)+'。相对起点变化是 '+sign(gap)+' 次/分。计算只比较记录。'];
  });
  add(9,'把点阵按 3 和 6 分组。改变整数，再切换推断方向，什么时候出现反例？',[R('整数',1,24,9),C('推断',['3 的倍数 ⇒ 6 的倍数','6 的倍数 ⇒ 3 的倍数'])],(n,k)=>{
    const a=k?6:3,h=k?3:6,fail=n%a===0&&n%h!==0;
    return [frame()+list([a,h],(m,j)=>at(8,8+72*j,T(40,19,(j?'结论':'前提')+' ÷'+m,84)+r(24,i=>dot(16+13*i+3*Math.floor(i/m),39,i>=n?muted:i<n-n%m?j?blue:teal:orange,5.5))+
      T(236,19,'商 '+Math.floor(n/m)+' · 余 '+n%m,135)+r(Math.floor(n/m),i=>bracket(10+i*(13*m+3),8+(i+1)*(13*m+3),54))))+rail(0,n,1,24),
      n+' 除以 '+a+' 余 '+n%a+'，除以 '+h+' 余 '+n%h+'。'+(fail?'前提成立、结论不成立，是反例。':n%a?'前提不成立，不能用来反驳。':'这个数符合推断。'),
      '6 的倍数一定是 3 的倍数，因为 6＝2×3。反过来，9 是 3 的倍数，却不是 6 的倍数。只要找到一个反例就能否定全称命题。'];
  },'整除推断和它的逆命题');
  add(10,'把证据放进年表或几何推理。转动射线，能从角度的变化推出译本时间吗？',[C('任务',['梳理传播顺序','解释两角互补']),R('左侧角',25,155,55,'°',5),C('加入的依据',['译本的时间','平角的大小'])],(k,n,j)=>{
    const q=Math.PI*n/180,ok=k===j;
    return [frame()+tag(87,25,'成书',123,sky)+tag(268,25,j?'缺译本时间':'译本问世',139,j?rose:mint)+(j?l(151,25,194,25,slate,2,'4 4'):arrow(151,25,194,25))+
      b(k?7:6,k?48:5,347,k?99:39,'none',7,ok?jade:coral,2)+
      l(74,137,286,137,navy,3)+l(180,137,180-74*Math.cos(q),137-74*Math.sin(q),j?blue:slate,4)+
      T(51,97,n+'°',61)+T(308,97,(180-n)+'°',70)+d(180,137,5,gold,navy)+rail(1,n,25,155),
      ['研究传播顺序','解释两角互补'][k]+'，加入'+['译本的时间','平角的大小'][j]+'。两角为 '+n+'° 和 '+(180-n)+'°，'+(ok?'证据相符。':'证据与问题无关。'),
      '研究翻译传播要核对成书与译本的时间记录。几何图里，平角被分成相邻两角，和为 180°，所以互补。译本年代不参与这一步证明。'];
  },'年表与证明需要不同证据');


  // 和差与逆推。量随对象走，差与顺序分开表示。
  add(11,'起初红队 4 人，蓝队 2 人。把红队的人移到蓝队，两队各有几人？',[R('转队人数',0,3,1,'人'),C('队形',['两列排队','逐个配对'])],(n,k)=>{
    const x=4-n,y=2+n,h=Math.min(x,y);
    return [frame()+b(5,6,350,140,mint,9)+list([x,y],(v,j)=>at(13,8+69*j,
      tag(35,35,(j?'蓝 ':'红 ')+v,65)+r(v,i=>at(92+i*52+(k?0:(5-v)*21),50,person(0,0,j?blue:coral,.94)+(k&&i>=h?d(0,-18,23,'none',rust,2):'')))))+
      (k?r(h,i=>l(105+i*52,61,105+i*52,82,teal,3,'4 3')):'')+rail(0,n,0,3),
      '转了 '+n+' 人，红队 '+x+' 人，蓝队 '+y+' 人。'+(k?'配出 '+h+' 对。':'合起来仍有 6 人。'),
      x===y?'两队都站了 3 人。转走 1 人，红队少 1 人，蓝队多 1 人。':'相差 '+Math.abs(x-y)+' 人。只转 1 人就能把起初的差 2 消掉。'];
  },'换一队站，差几人');
  add(12,'两盒各有 9 片。从右往左取，点格子改变取走的数量，再点边界可以放回去，比较剩下的数量。',[R('甲取走',0,9,4,'片'),R('乙取走',0,9,2,'片')],(a,h)=>{
    const diff=h-a;
    return [frame()+list([a,h],(v,j)=>at(6,8+j*72,T(24,21,who[j]+'盒',48)+T(236,21,'取 '+v+' · 余 '+(9-v),134)+
      r(9,i=>tap(j,v===9-i?0:9-i,b(6+37*i,31,34,31,i<9-v?j?blue:teal:paper,6)+(i<9-v?d(23+37*i,46,6,paper):cross(23+37*i,46))))))+
      tag(180,173,diff?'剩下的相差 '+Math.abs(diff)+' 片':'剩下一样多',235,navy,paper),
      '甲用 '+a+' 片，还剩 '+(9-a)+' 片。乙用 '+h+' 片，还剩 '+(9-h)+' 片。',
      '起点一样多。'+(diff?(diff>0?'甲':'乙')+'少用 '+Math.abs(diff)+' 片，就多剩 '+Math.abs(diff)+' 片。':'用得一样多，剩下的也一样多。')];
  },'两盒纸片还剩多少');
  add(13,'桌上有 4 支笔，放入一些再取出。两次变化怎样才能互相抵消？',[R('放入',1,5,3,'支'),R('取出',1,5,3,'支')],(a,h)=>{
    const n=4+a-h;
    return [frame()+r(4+a,i=>at(32+36*i,12+(i>=n?25:0),
      b(-7,0,14,48,i>=n?muted:i<4?teal:blue,3)+p('M-7 48L0 61L7 48Z',sand)+p('M-3 56L0 61L3 56Z',navy)+(i>=n?cross(0,20):'')))+
      keys(['原来 4','放入 '+a,'取出 '+h])+rail(1,h,1,5),
      '4 ＋ '+a+' − '+h+' ＝ '+n+'（支）。'+(a===h?'又回到了 4 支。':'数量变了。'),
      '比较新放和取出的支数。'+(a===h?'加减同一个数，结果与起点相同。':(a>h?'多了 ':'少了 ')+Math.abs(a-h)+' 支。')];
  });
  add(14,'拖动小亮的贝壳数，再调换提问顺序。把两人的贝壳逐列配对，找出多出的一组。',[R('小亮',24,36,32,'枚'),C('先说谁',['小叶','小亮'])],(n,k)=>{
    const h=n-24;
    return [frame()+r(2,j=>{const a=j^k,v=a?n:24;return at(7,4+75*j,tag(42,35,(a?'小亮 ':'小叶 ')+v,83)+r(v,i=>at(98+i%12*21,12+22*Math.floor(i/12),
      p('M-3 7Q-16 -7 -1 -9Q15 -8 3 7Z',i>=24?gold:a?sky:rose,slate)+l(0,6,-2,-6,slate,1))))})+
      tabs(1,k,['从小叶说起','从小亮说起']),
      (k?'小亮比小叶':'小叶比小亮')+(h?(k?'多 ':'少 ')+h+' 枚。':'不多也不少。'),
      '先把 24 枚一一配齐，'+n+' − 24 ＝ '+h+'。换个方向说，差还是 '+h+' 枚。'];
  },'换个方向说贝壳的差');
  add(15,'队伍中间站着小冬。点小冬把他算进去或暂时漏掉，观察总人数。',[R('小冬前面',1,5,4,'人'),R('小冬后面',1,5,3,'人'),C('计数',['只看前后','加上小冬'])],(a,h,k)=>{
    const x=180+14*(a-h);
    return [frame()+arrow(101,22,23,22,slate)+T(147,27,'队首方向',80)+
      r(a+h+1,i=>at(x+28*(i-a),96,i===a?tap(2,1-k,d(0,-17,k?20:17,k?gold:paper,teal)+person(0,0,k?orange:muted,.73)):person(0,0,i<a?teal:blue,.72)))+
      tag(x,122,'小冬',59,k?gold:paper)+tabs(2,k,['只看前后','加上小冬']),
      '前面 '+a+' 人，后面 '+h+' 人。'+(k?'数上小冬':'先不算小冬')+'，共数了 '+(a+h+k)+' 人。',
      '前后两组都没有小冬，自己另算一次。'+a+' ＋ 1 ＋ '+h+' ＝ '+(a+1+h)+'（人）。'];
  });
  add(16,'两车乘客只有学生和教师。切换分组办法，再移动学生总数线，找出教师有几人。',[R('两车共有学生',40,75,60,'人'),C('分法',['按车次','按身份'],1)],(n,k)=>{
    const y=k?n:36,z=75-y;
    return [frame()+list([36,39],(v,j)=>at(8+j*174,8,b(0,0,165,53,j?blue:teal,11)+r(4,i=>b(9+i*38,5,32,20,sky,4))+T(82,45,'第'+(j+1)+'车 · '+v+' 人',143,paper)+d(30,54,8,navy)+d(129,54,8,navy)))+
      strip(15,99,330,26,k?orange:blue)+strip(15,99,y*4.4,26,teal)+
      (k?grip(15+4.4*y,112,0,4.4):'')+T(180,150,(k?'学生 ':'首车 ')+y+' · '+(k?'教师 ':'次车 ')+z,310)+tabs(1,k,['按车次','按身份']),
      '现在按'+(k?'身份':'车次')+'分。36 ＋ 39 ＝ 75（人），两车有 '+n+' 名学生。',
      '总人数没有变。先合计两车，再扣掉学生。75 − '+n+' ＝ '+(75-n)+'（名教师）。'];
  });
  add(17,'柳树 28 棵，松树比柳树多。先调整条件，再拖动松树线段的端点，让两段的差符合条件。',[R('应多',8,20,17,'棵'),R('画出松树',28,50,39,'棵')],(a,n)=>{
    const x=55+5.6*28,y=55+5.6*n;
    return [frame()+T(26,41,'松树')+T(26,98,'柳树')+strip(55,25,n*5.6,23,blue)+strip(55,83,28*5.6,23,teal)+
      l(x,17,x,119,slate,1.5,'4 5')+bracket(x,x+a*5.6,121,rust)+grip(y,36,1,5.6)+
      T(126,99,'28 棵',99,paper)+T(126,41,n+' 棵',99,paper)+tag(180,143,'目标多 '+a+' 棵',131,good(n===28+a))+
      rail(0,a,8,20),'条件要求多 '+a+' 棵，图上多 '+(n-28)+' 棵。'+(n===28+a?'正好。':n>28+a?'线太长了。':'还要加长。'),
      '左端对齐，松树线段等于柳树线段加多出的部分。28 ＋ '+a+' ＝ '+(28+a)+'（棵）。'];
  },'把两条线画到合适的长度');
  add(18,'鸡和鸭都比鹅多。调整鸭比鹅多的只数，再选择问题，看看应该保留哪条线。',[R('鸭比鹅多',3,15,12,'只'),C('要算的是',['鸡','鸭'],1)],(a,k)=>{
    const v=k?a:8;
    return [frame()+r(3,i=>at(4,i*48+6,T(23,24,'鹅鸡鸭'[i])+strip(44,6,175,25,i&&i!==k+1?muted:teal)+
      (i?strip(219,6,7*(i===1?8:a),i===k+1?25:7,i===k+1?gold:muted):'')+T(125,24,'25 只',78,navy)))+
      l(223,8,223,144,slate,2,'2 3')+tabs(1,k,['问鸡的只数','问鸭的只数']),
      '鸡比鹅多 8 只，鸭比鹅多 '+a+' 只。现在问'+(k?'鸭':'鸡')+'，用 25 ＋ '+v+'。',
      '两句话都把鹅作为起点。'+(k?'鸭':'鸡')+'有 '+(25+v)+' 只，不需要再加上另一条线多出的部分。'];
  },'谁和谁比');
  add(19,'树上原有 38 只鸟，草地上有 24 只。一些飞下来以后，换个顺序说清两地相差几只。',[R('飞到草地',0,10,2,'只'),C('从哪里说起',['树上','草地'])],(n,k)=>{
    const a=38-n,h=24+n,u=(k?-1:1)*(a-h);
    return [frame(sky)+b(0,84,360,69,grass,3)+list([a,h],(v,j)=>at(3,5+j*73,tag(41,31,(j?'草地 ':'树上 ')+v,78,j===k?gold:paper)+(j===k?arrow(42,31+(k?-18:18),42,31+(k?-49:49),navy):'')+
      r(v,i=>at(87+(i%19)*14,17+Math.floor(i/19)*24,p('M-6 -4Q-1 -3 0 2Q3 -3 6 -4','none',i<Math.min(a,h)?navy:rust,2)))))+
      tabs(1,k,['树上比草地','草地比树上']),
      '飞下来 '+n+' 只，'+(k?'草地比树上':'树上比草地')+(u?(u>0?'多 ':'少 ')+Math.abs(u)+' 只。':'不多也不少。'),
      '树上剩 '+a+' 只，草地有 '+h+' 只。用大数减小数，换个方向说仍相差 '+Math.abs(u)+' 只。'];
  },'树上和草地的鸟');
  add(20,'两条线从同一个位置开始。拖动短线的端点，再把对应部分叠到一起。',[R('短线表示',20,48,35,'张'),C('查看',['看两条','相同部分','多出部分'])],(n,k)=>{
    const x=20+6.6*n;
    return [frame()+T(90,26,'长线 · 48 张')+strip(20,37,316.8,20,muted)+strip(20,37,6.6*n,20,k===2?muted:blue)+
      strip(x,37,(48-n)*6.6,20,k===2?orange:k===0?blue:muted)+strip(20,94,n*6.6,20,k===2?muted:teal)+
      l(x,33,x,119,navy,1.5,'4 3')+grip(x,104,0,6.6)+bracket(k===1?20:x,k===1?x:336.8,73)+
      T(180,144,'短线 '+n+' 张 · 相差 '+(48-n)+' 张')+tabs(1,k,['两条线','相同部分','多出部分']),
      '长线 48 张，短线 '+n+' 张。'+['先对齐左端。','两条线都有 '+n+' 张。','多出的部分是 '+(48-n)+' 张。'][k],
      '去掉同样长的部分，长线右端剩下的长度就是差。48 − '+n+' ＝ '+(48-n)+'（张）。'];
  });
  add(21,'两次身高从同一个地面量起。调整年底读数，拖动年初标记，哪一段才是长高的量？',[R('年初',120,132,128,'厘米'),R('年底',132,150,137,'厘米')],(a,h)=>{
    const y=z=>169-z;
    return [frame()+l(15,169,345,169,navy,3)+r(16,i=>l(21,169-i*10,i%5?29:42,169-i*10,slate,1.4))+
      list([a,h],(v,j)=>at(85+j*79,169,person(0,0,j?teal:blue,v/41.7)+l(-33,-v,41,-v,navy,1.8)+grip(38,-v,j,-1,true)))+
      bracket(215,236,y(h),jade)+l(226,y(h),226,y(a),orange,5)+l(215,y(a),236,y(a),jade)+pad(242,71,110,'长高',(h-a)+' 厘米')+
      T(124,190,'年初 '+a+' · 年底 '+h),
      '年初 '+a+' 厘米，年底 '+h+' 厘米，长高 '+(h-a)+' 厘米。',
      '全年长高的量用两次读数相减。'+h+' − '+a+' ＝ '+(h-a)+'（厘米）。年底读数包含原来的身高。'];
  });
  add(22,'第一组有 47 册书，第二组可以调整。把两组放进同一书架，交换顺序看看右端会不会变。',[R('第二组',26,50,38,'册'),C('装入顺序',['原顺序','交换加数'])],(n,k)=>{
    const a=k?n:47,z=n+47;
    return [frame()+r(z,i=>b(16+i*3.36,30+i%4*4+((i<a)===!!k?9:0),2.9,56-i%4*4-((i<a)===!!k?9:0),(i<a)===!!k?jade:blue,1))+
      b(12,86,336,8,sand,1)+bracket(16,16+z*3.36,109)+tag(180,134,a+' ＋ '+(z-a)+' ＝ '+z+' 册',246,navy,paper)+tabs(1,k,['蓝书在前','绿书在前']),
      '按当前次序，'+a+' ＋ '+(z-a)+' ＝ '+z+'（册）。',
      '反过来算，'+(z-a)+' ＋ '+a+' ＝ '+z+'。两组图书都没有增减，交换位置后总数相同。'];
  },'书架上的加法验算');
  add(23,'一格表示一整份。调到 99 份，再放进一份。为什么单独的一个数也能并进乘法？',[R('已经有',89,99,99,'份'),R('每份',20,40,36,'个'),C('单独的一份',['暂放旁边','放进方阵'])],(n,v,k)=>{
    const a=n+k;
    return [frame()+r(100,i=>b(9+i%10*18,7+18*Math.floor(i/10),16,i<a?16:7,i<n?teal:i<a?gold:paper,3))+
      (k?'':box(210,13,35))+tag(293,30,'每格 '+v,92)+r(v,i=>d(207+i%20*7,62+10*Math.floor(i/20),2.8,blue))+
      pad(201,85,150,'合在阵中',v+' × '+a)+tap(2,1-k,tag(275,169,k?'退回一份':'添入一份',133,gold)),
      '每格 '+v+' 个。阵中 '+a+' 份，已经有 '+(a*v)+' 个，旁边还有 '+(1-k)+' 份。',
      v+' × '+n+' ＋ '+v+' ＝ '+v+' ×（'+n+' ＋ 1）＝ '+(v*(n+1))+'。单独的 '+v+' 就是 '+v+' × 1。'];
  },'最后一份怎样合并');


  // 把商写成可以对照的长度、面积或份数；统一量纲后再比较。
  add(24,'从 240 ÷ 30 出发。左右分别除以 10，把改变后的商和原商画在同一把尺上。',[C('被除数',['保留 240','改成 24'],1),C('除数',['保留 30','改成 3'],1)],(i,j)=>{
    const a=i?24:240,z=j?3:30,q=a/z;
    return [frame()+list([8,q],(v,k)=>at(10,6+68*k,T(86,18,k?a+' ÷ '+z+' ＝ '+v:'240 ÷ 30 ＝ 8',170)+
      strip(6,29,320,21,paper)+strip(6,29,v*4,21,k?blue:teal)+r(9,x=>l(6+40*x,29,6+40*x,54,slate,1))))+
      tabs(1,j,['除数 30','除数 3']),
      '现在是 '+a+' ÷ '+z+' ＝ '+q+'。'+(i===j?'与原商相同。':'比原商'+(i?'小。':'大。')),
      '每条白带表示 80。只把被除数缩小到十分之一，商也缩小到十分之一。只缩小除数，商扩大为原来的 10 倍。两者同时除以 10 才能抵消。'];
  });
  add(25,'口算个位乘积和进位。重看两张草稿，哪一步两次都漏掉了？',[R('个位数字',4,9,8),C('作答',['初算','再算','订正'],1)],(n,k)=>{
    const a=3*n,h=Math.floor(a/10),u=a%10,v=k?u:(u+1)%10;
    return [frame()+tag(82,25,'1'+n+' × 3',133,navy,paper,18)+r(3,j=>r(n,i=>dot(20+i*15,65+j*27,j*n+i<h*10?teal:gold,7)))+
      r(h,i=>b(164+i*26,32,19,86,k===2?teal:muted,3)+r(9,j=>l(165+i*26,40+j*8.6,183+i*26,40+j*8.6,paper,1)))+
      pad(224,16,125,'写出的积',10*(k===2?3+h:3)+v)+T(285,99,k===2?'进 '+h+' 个十':'漏进 '+h+' 个十',125,k===2?jade:rust)+
      r(v,i=>dot(235+i*12,126,k?blue:coral,5))+tabs(1,k,['初算','再算','订正']),
      '个位 '+n+' × 3 ＝ '+a+'，要写 '+u+'，进 '+h+'。'+['草稿中个位和十位都有误。','个位已对，十位还漏进位。','进位加到十位后，积是 '+(30+a)+'。'][k],
      '十位要算 1 × 3 ＋ '+h+' ＝ '+(3+h)+'。两次草稿都漏了 '+h+' 个十，下一道先在十位标上进位再算。'];
  });
  add(26,'把 36 个一和一些十分之一平均分给 4 人。移动分配步骤，看看小数点右边写哪一位。',[C('另有',['4 个 0.1','8 个 0.1'],1),C('进度',['只分整数','分完余下的'],1)],(k,n)=>{
    const z=k+1;
    return [frame()+r(4,i=>at(8+87*i,7,b(0,0,82,132,paper,8)+r(9,j=>b(12+j%3*21,10+Math.floor(j/3)*21,17,17,teal,3))+
      r(z,j=>r(10,q=>b(20+j*25,76+2*q,16,q===0&&n?2.8:1.7,q===0?(n?orange:muted):ivory,0,ochre,.25)))+T(41,121,n?'9.'+z:'9',71)))+
      tabs(1,n,['分整数','分零头']),
      '36.'+(4*z)+' ÷ 4。每人有 9 个一，'+(n?'还有 '+z+' 个十分之一。':'还没分 0.'+4*z+'。'),
      '0.'+4*z+' 是 '+4*z+' 个十分之一。每人再分到 '+z+' 个十分之一，商是 9.'+z+'。'];
  },'十分之一放在哪一列');
  add(27,'标签甲、乙都是每 100 克的数据，丙写的是每包。改变每包质量，先把糖的质量换到相同基准再看。',[C('标签',pairs,1),R('丙每包',50,200,125,'克',25),C('显示',['包装原值','每 100 克'],1)],(k,n,z)=>{
    const ids=pair(k),gs=[100,100,n],vs=[3.8,4,5],a=ids.map(i=>z?vs[i]*100/gs[i]:vs[i]),same=z||k===0||n===100;
    return [frame()+list(ids,(i,j)=>at(11+174*j,7,b(0,0,164,140,paper,6)+b(8,5,148,24,gs[i]===100||z?mint:sand,5)+
      T(82,22,who[i]+' · 每 '+(z?100:gs[i])+' 克',135)+strip(18,43,10.5*vs[i],14,muted)+strip(18,73,a[j]*10.5,18,j?blue:teal)+T(82,119,'糖 '+fmt(a[j])+' 克',144)))+
      rail(1,n,50,200),
      '丙一包 '+n+' 克含糖 5 克。'+(z?'统一每 100 克，':'读包装，')+ids.map((i,j)=>who[i]+' '+fmt(a[j])+' 克').join('、')+'。',
      (same?(a[0]===a[1]?'含量相同。':who[ids[+(a[1]>a[0])]]+'的数值较高。'):'两条记录基准不同，不能直接比较。')+'丙每 100 克为 5 ÷ '+n+' × 100 克。灰条表示包装原值。'];
  });
  add(28,'三条路线只选两条。改变乙路线的长度，再找出两条终点之间的距离差。',[C('比较',pairs),R('乙路线',3500,6000,5020,'米',10)],(k,n)=>{
    n/=10;
    const vs=[375,n,480],a=pair(k),xs=a.map(i=>vs[i]).sort((x,y)=>x-y);
    return [frame()+list(vs,(z,i)=>at(6,12+41*i,T(18,21,who[i])+l(37,16,37+.39*z,16,a.includes(i)?i===1?blue:teal:muted,10)+
      dot(37+.39*z,16,a.includes(i)?gold:muted)+T(308,22,(z/100).toFixed(2),65)))+
      bracket(43+.39*xs[0],43+.39*xs[1],142)+tabs(0,k,pairs),
      '单位是千米。乙长 '+(n/100).toFixed(2)+'，'+pairs[k]+'相差 '+((xs[1]-xs[0])/100).toFixed(2)+'。',
      '只把两条选中路线的长度对齐小数点。'+(xs[1]/100).toFixed(2)+' − '+(xs[0]/100).toFixed(2)+' ＝ '+((xs[1]-xs[0])/100).toFixed(2)+'（千米）。'];
  });
  add(29,'三张数签 1.72、12.5、5 分给身高、米袋和彩笔。成人身高在 1 至 2 米，米袋按 5 千克包装。',[C('身高数签',['1.72','12.5','5'],1),C('其余两张',['从小到大','从大到小'])],(i,k)=>{
    const x=[1.72,12.5,5],v=x[i],a=x.filter(z=>z!==v).sort((x,y)=>k?y-x:x-y);
    return [frame()+r(3,j=>b(6+117*j,7,111,143,paper,7))+
      person(69,104,teal,Math.min(v,2.5)*.68)+l(25,104,25,47,slate)+l(20,47,31,47,slate)+T(60,23,v>2?'高出尺顶':'2 米尺',99)+
      b(138,100-4.9*a[0],78,4.9*a[0],sand,9,ochre)+r(5,j=>b(265+11*j,45+j%2*9,8,54,j%2?coral:blue))+
      strip(253,19,6*a[1],8,orange)+
      list([v+' 米',a[0]+' 千克',a[1]+' 元'],(s,j)=>tag(61+j*117,126,s,99))+
      tabs(1,k,['米袋用较小的','米袋用较大的']),
      '成人身高 '+v+' 米，米袋 '+a[0]+' 千克，彩笔 '+a[1]+' 元。'+(v<2&&a[0]===5?'两条条件都满足。':'至少有一张标签放错。'),
      '身高先换成厘米检验。1.72 米就是 172 厘米。5 千克是给定的米袋质量，因此彩笔的价格是 12.5 元。'];
  },'给实物换上合适的标签');

  const cargo=(x,y,n,c)=>at(x,y,b(0,0,99,44,slate,5)+b(97,16,25,28,c,6)+b(102,19,14,9,sky,2)+r(2,i=>d(17+86*i,46,9,navy)+d(17+86*i,46,4,paper))+
    r(n,i=>box(5+i%6*15,27-15*Math.floor(i/6),13,i<12?sand:gold)));
  add(30,'货物共 12 份，甲车一趟运 2 份，乙车一趟运 1 份。调整趟数，看看能否全部运完。',[R('每车趟数',1,4,2,'趟'),C('派车',['甲车','乙车','两车'],2)],(n,k)=>{
    const a=k===1?0:n*2,h=k===0?0:n;
    return [frame()+cargo(29,11,a,blue)+cargo(203,11,h,teal)+r(12,i=>b(13+i*28,87,24,30,i<a?blue:i<a+h?teal:paper,4))+
      T(180,142,'已运 '+(a+h)+' 份 · 余 '+(12-a-h)+' 份')+rail(0,n,1,4),
      ['甲车','乙车','两车各'][k]+'运 '+n+' 趟，合计完成总量的 '+fraction(a+h,12)+'。',
      '图内车厢累计显示各车已运份数。两车各运一趟，合运 2/12 ＋ 1/12 ＝ 1/4。全部运完要各运 4 趟。'];
  },'两车合运几趟');
  add(31,'甲单独要 6 小时，乙单独要 4 小时。改变乙加入的时刻，检查一同工作了多久。',[R('甲先做',0,5,1,'小时'),R('观测时刻',0,6,2,'小时')],(n,v)=>{
    const jointly=(12-2*n)/5,done=n+jointly,start=Math.min(v,n),joint=Math.min(Math.max(0,v-n),jointly),x=2*(start+joint),y=3*joint;
    return [frame()+T(116,22,'每小时 · 甲 2 格，乙 3 格',217)+r(12,i=>b(12+i*28,42,27,33,paper,2))+
      strip(12,42,28*x,33,teal)+strip(12+x*28,42,28*y,33,blue)+r(13,i=>l(12+i*28,42,12+i*28,75,paper,1.4))+
      strip(21,99,318,15,paper)+strip(21,99,53*n,15,teal)+strip(21+53*n,99,53*jointly,15,blue)+l(21+v*53,90,21+v*53,122,navy,3)+
      T(180,144,'先做 '+n+' 小时 · 合作 '+fmt(jointly)+' 小时')+rail(1,v,0,6),
      '到第 '+v+' 小时，按 12 格计，甲做 '+fmt(x)+' 格，乙做 '+fmt(y)+' 格，余 '+fmt(12-x-y)+' 格。',
      '乙加入前甲已完成 '+2*n+' 格，合起来每小时 5 格。还需 '+(12-2*n)+' ÷ 5 ＝ '+fmt(jointly)+' 小时，总共 '+fmt(done)+' 小时。'];
  });
  add(32,'总量为 120 份，甲乙单做的时间可以调。比较两人一小时的完成量，再把不同颜色拼到同一条上。',[R('甲单做',2,6,4,'小时'),R('乙单做',3,6,6,'小时')],(a,h)=>{
    const x=120/a,y=120/h;
    return [frame()+list([a,h],(v,j)=>at(18,11+j*50,r(v,i=>strip(324/v*i,0,324/v-2,28,i?paper:j?teal:blue))+T(162/v,19,120/v+' 份',315/v,paper)))+
      strip(18,113,324,28,paper)+strip(18,113,2.7*x,28,blue)+strip(18+x*2.7,113,2.7*y,28,teal)+rail(0,a,2,6),
      '甲一小时 '+x+' 份，乙一小时 '+y+' 份，两人一小时 '+(x+y)+' 份。',
      '120 ÷（120 ÷ '+a+' ＋ 120 ÷ '+h+'）＝ '+fraction(120,x+y)+'（小时）。单做的时间不能直接相加。'];
  });
  const dms=(a,h,v)=>a+'° '+h+'′ '+fmt(v)+'″';
  const angleRows=(vs,units)=>list(vs,(z,i)=>at(8+i*116,9,b(0,0,111,111,paper,9)+T(55,20,['度','角分','角秒'][i])+
    r(60,j=>b(11+j%10*9,28+Math.floor(j/10)*8,7,j<z?6:2,j<z?[blue,teal,orange][i]:fog,1))+T(55,100,fmt(z)+units[i],100,ink,17)));
  add(33,'从 40°0′0″ 减去一个角。逐步借位，看分和秒怎样补足。',[R('减数的角秒',1,59,25,'″'),C('阶段',['原角','借 1 度','再借 1 分','相减'],2)],(v,k)=>{
    const answer=[27,45,60-v],state=[[40,0,0],[39,60,0],[39,59,60],answer][k];
    return [frame()+angleRows(state,'°′″')+T(112,144,'要减 '+dms(12,14,v),193)+strip(224,132,118,12,paper)+strip(224,132,v*2,12,orange)+tabs(1,k,['原角','借 1 度','再借 1 分','相减']),
      '当前'+(k===3?'的差':'写法')+'是 '+dms(...state)+'，减数为 '+dms(12,14,v)+'。',
      '40° ＝ 39°60′ ＝ 39°59′60″，再分位减去 '+dms(12,14,v)+'。差为 '+dms(...answer)+'，加回去正好得 40°。'];
  },'整度怎样连续借位');
  add(34,'计算器给出一个锐角的度分秒值。移动角秒跨过 30″，观察角分凑满 60′ 时怎样写。',[R('角秒整数部分',0,59,36,'″'),R('角分',56,59,59,'′'),C('处理',['原读数','取整分','进位'],1)],(v,h,k)=>{
    const s=v+.18,y=h+Number(s>=30),a=[[29,h,s],[29,y,0],[29+Math.floor(y/60),y%60,0]][k];
    return [frame()+angleRows(a,'°′″')+strip(28,135,s*5,9,s<30?teal:orange)+l(178,129,178,149,navy,2)+rail(0,v,0,59),
      '原读数 '+dms(29,h,s)+'，'+['观察秒数','取到整分','整理进位'][k]+'，为 '+dms(...a)+'。',
      (s<30?'不到 30″，角分不增加。':'达到 30″，角分加 1。')+(y===60?'60′ 换成 1°。':'未满 60′。')+'最终为 '+dms(29+Math.floor(y/60),y%60,0)+'。'];
  },'从角秒舍入到整分');
  add(35,'10 公顷共用一条田界。拖动分界把面积重新分配，调整每块田的单产，查看合计。',[R('甲田',1,9,4,'公顷'),R('甲单产',3,8,4,'吨/公顷'),R('乙单产',3,8,6,'吨/公顷')],(n,a,h)=>{
    const v=n*a+(10-n)*h;
    return [frame()+r(10,i=>at(13+i*33.5,10,b(0,0,32,93,i<n?grass:sand,2)+r(i<n?a:h,j=>p('M10 '+(87-j*11)+'l6 -4 6 4','none',i<n?jade:ochre,3))))+
      l(12+n*33.5,9,12+n*33.5,108,navy,3)+grip(12+n*33.5,61,0,33.5)+keys(['甲 '+n*a+' 吨','乙 '+(10-n)*h+' 吨','总 '+v+' 吨'])+rail(0,n,1,9),
      n+' × '+a+' ＋ '+(10-n)+' × '+h+' ＝ '+v+'（吨）。',
      '每列一公顷，每个标记是一吨。甲乙面积和为 10 公顷，平均单产要用 '+v+' ÷ 10 ＝ '+v/10+'（吨/公顷）。'];
  },'共用田界的两块地');


  add(36,'选两个拼音串，移动观察窗，找到决定先后顺序的第一处不同。',[C('字串组',['bao 与 bei','ba 与 bo','bian 与 biao'],2),R('观察第几位',1,4,2,'位')],(k,n)=>{
    const s=[['bao','bei'],['ba','bo'],['bian','biao']][k],j=[2,2,4][k],pos=a=>a?.charCodeAt(0)-96||0;
    return [frame()+list(s,(v,i)=>at(17,6+i*53,r(v.length,z=>tap(1,z+1,tag(23+53*z,22,v[z],47,z===n-1?gold:paper,ink,18)))+
      strip(222,17,4*pos(v[n-1]),12,i?teal:blue)))+
      T(180,139,n> s[0].length?'已经到末尾':n<j?'前 '+n+' 位一样':n===j?'第 '+j+' 位不同':'前面已分出先后')+rail(1,n,1,4),
      '观察 '+s.join(' 和 ')+' 的第 '+n+' 位。'+(s[0][n-1]?'按字母表排第 '+pos(s[0][n-1])+' 和第 '+pos(s[1][n-1])+'。':'两个串都已结束。'),
      '从左向右，第一处不同在第 '+j+' 位，'+s[0][j-1]+' 在 '+s[1][j-1]+' 之前，所以 '+s[0]+' 排在前面。'];
  },'第几位决定字母顺序');
  add(37,'甲乙丙各有 2、3、5 人。移动两组之间的分配线，比较 50 份物品能否按人数分匀。',[R('甲组',6,14,8,'份'),R('乙组',12,18,17,'份')],(a,h)=>{
    const nums=[a,h,50-a-h],ok=a===10&&h===15;
    return [frame()+list(nums,(n,j)=>at(9,6+51*j,T(34,18,who[j]+'组 '+n+' 份',66)+r([2,3,5][j],i=>dot(12+12*i,33,blue,5))+
      strip(84,8,n*7,25,[blue,teal,plum][j])+l(84+[10,15,25][j]*7,1,84+[10,15,25][j]*7,42,navy,2)))+rail(0,a,6,14),
      '各组分到 '+nums.join('、')+' 份，平均每人是 '+nums.map((v,j)=>fraction(v,[2,3,5][j])).join('、')+' 份。',
      '竖线是每人 5 份时的目标。'+(ok?'三组都达到目标。':'应把甲调到 10，乙调到 15，丙剩下 25。')+'数量比要与人数比 2∶3∶5 相同。'];
  },'按人数分配');
  add(38,'两笔课堂记录为 10 本 86 元、6 本 54 元。每本 8 元，试一试整单加收还是逐本加收。',[R('每次加收',0,8,6,'元'),C('收取方式',['每单一次','每本一次'])],(n,k)=>{
    const diffs=[10,6].map(v=>v*8+n*(k?v:1)-v*8-6);
    return [frame()+list([10,6],(v,j)=>at(9,6+j*78,T(54,18,v+' 本 · '+(v*8+6)+' 元')+
      r(v,i=>b(6+i*14,29,13,27,blue,2)+l(9+i*14,31,9+i*14,54,paper,1))+
      strip(6+v*14,29,n*1.75*(k?v:1),27,orange)+l(6+(v*8+6)*1.75,23,6+(v*8+6)*1.75,64,navy,3)+
      T(250,18,'预测 '+(8*v+6+diffs[j])+' 元')))+rail(0,n,0,8),
      (k?'每本':'整单')+'加 '+n+' 元，两次预测减记录分别为 '+diffs.map(fmt).join('、')+' 元。',
      '两笔账单都比书款多 6 元。固定按单加 6 元，两条线才都对齐。现有记录与这个模型一致，费用名称还要查账单。'];
  },'两笔账单检验一次假设');
  add(39,'这张格表向右和向下都加 1。点击一格，再换一种走法，核对经过几步。',[R('向右',0,3,1,'格'),R('向下',0,3,2,'格'),C('出发方向',['先向右','先向下'])],(x,y,k)=>{
    const on=(i,j)=>k?(i===0&&j<=y||j===y&&i<=x):(j===0&&i<=x||i===x&&j<=y);
    return [frame()+r(16,z=>{const i=z%4,j=Math.floor(z/4);return tap(i===x?1:0,i===x?j:i,tag(31+52*i,20+36*j,6+i+j,48,i===x&&j===y?gold:on(i,j)?mint:paper)+(on(i,j)?b(8+52*i,6+36*j,46,28,'none',6,i===x&&j===y?ochre:teal,2):''))})+
      pad(218,32,134,'走了 '+(x+y)+' 步',6+x+y)+arrow(238,118,k?238:283,k?147:118)+tabs(2,k,['先向右','先向下']),
      '先'+(k?'下 '+y+' 格再右 '+x:'右 '+x+' 格再下 '+y)+' 格，终点是 '+(6+x+y)+'。',
      '每走一步加 1。点格子可先换到该列，再点同列的格子选定行。回放时两种次序都走 '+(x+y)+' 步。'];
  },'两条路线到同一格');
  const numeral=(z,x,y,c,unit)=>at(x,y,tag(0,0,z,70,c,paper,19)+r(z,i=>unit?
    at(-52+i*13,30,b(0,0,10,56,c,1)+r(9,j=>l(0,5.6*(j+1),10,5.6*(j+1),paper,.75))):b(-40+i%5*17,30+Math.floor(i/5)*17,14,14,c,3)));
  add(40,'十位卡是 3。试试把另一张换到十位，放 0 时还能得到两位数吗？',[R('另一张卡',0,9,8),C('排列',['原数','交换位置'])],(n,k)=>{
    const a=k?n:3,h=k?3:n;
    return [frame()+l(180,5,180,144,muted)+T(92,19,'十位')+T(264,19,'个位')+
      numeral(a,92,47,k?teal:blue,true)+numeral(h,264,47,k?blue:teal,false)+arrow(138,44,218,44)+tabs(1,k,['原数','交换位置']),
      '十位是 '+a+'，个位是 '+h+'。对应 '+(10*a+h)+'。'+(a?'能组成两位数。':'只有个位有值。'),
      '十位上的 1 表示十，个位上的 1 表示一。'+(a?10*a+' ＋ '+h+' ＝ '+(10*a+h)+'。':'0 放在最前面不产生一个十，不能把 3 写成两位数。')];
  },'把零换到十位');
  add(41,'用 10 代替接近它的数口算。切换加减法，观察最后小箭头朝哪里。',[C('运算',['减去','加上']),R('实际变化',7,13,9,'本')],(k,n)=>{
    const m=k?1:-1,z=46+10*m,u=46+n*m,x=v=>180+10*(v-46);
    return [frame()+r(31,i=>l(30+i*10,87,30+i*10,i%5?96:104,slate,1))+
      arrow(180,76,x(z),76,blue,4)+(z===u?'':arrow(x(z),53,x(u),53,orange,3))+dot(x(u),87,gold)+
      T(180,127,'原有 46 本')+tag(180,23,'先到 '+z+' · 实际 '+u,230,navy,paper)+rail(1,n,7,13),
      '46 '+(k?'＋':'−')+' '+n+'，先算到 '+z+'，再'+(z===u?'不用调整。':(z<u?'加 ':'减 ')+Math.abs(z-u)+'。'),
      '实际要'+(k?'加':'减')+' '+n+' 本。先照 10 本算，算多了要去掉，算少了要补回。最后应有 '+u+' 本。'];
  },'先用 10 算，再校正');
  add(42,'把两张数字卡组成两个两位数。改变卡片上的数字，观察相差的十和需要补回的个。',[R('第一张',1,9,3),R('第二张',1,9,5)],(a,h)=>{
    const x=a*10+h,y=h*10+a,z=Math.abs(a-h);
    return [frame()+list([x,y],(n,i)=>at(9,9+i*52,tag(26,24,n,49)+strip(59,10,Math.floor(n/10)*28,26,teal)+strip(59+Math.floor(n/10)*28,10,n%10*2.8,26,gold)))+
      tag(180,135,'相差 '+z+' 个十减 '+z+' 个一',260,navy,paper)+rail(1,h,1,9),
      '组成 '+x+' 和 '+y+'，相差 '+Math.abs(x-y)+'。',
      '十位多 '+z+'，个位反而少 '+z+'。差为 '+(10*z)+' − '+z+' ＝ '+(9*z)+'。'];
  },'数字交换后的差');
  const rods=(vs,from,to,removed=1)=>list(vs,(z,i)=>at(63+i*116,7,l(0,26,0,142,slate,4)+tag(0,12,'百十个'[i]+' · '+z,87,i===from?rose:i===to?mint:paper)+
    r(z,j=>b(-28,127-j*13,56,12,i===to&&j===z-1?gold:[blue,teal,plum][i],6,paper))+
    (i===from?r(removed,j=>b(-26,127-(z+j)*13,52,12,'none',5,coral,2)):'')));
  const readDigits=xs=>100*xs[0]+10*xs[1]+xs[2];
  add(43,'从 351 的一个数位移出一颗，放入另一个数位。两边的读数都要改。',[C('从哪移出',['百位','十位','个位']),C('向哪移',['向右一栏','向左一栏'])],(k,j)=>{
    const a=[3,5,1],h=(k+(j?2:1))%3;
    a[k]--;a[h]++;
    return [frame()+rods(a,k,h)+tabs(0,k,['从百位移','从十位移','从个位移']),
      '按循环的三栏，'+['百','十','个'][k]+'位移出一颗，'+['百','十','个'][h]+'位放入一颗。现在是 '+readDigits(a)+'。',
      '351 − '+10**(2-k)+' ＋ '+10**(2-h)+' ＝ '+readDigits(a)+'。珠子的总颗数不变，表示的数改变了。'];
  },'移动一颗，要改两栏');
  add(44,'原数是 750。选择一栏，试拿走一颗或两颗。空栏能直接拿走吗？',[C('哪一栏',['百位','十位','个位'],1),R('想取走',1,2,1,'颗')],(k,v)=>{
    const a=[7,5,0],n=a[k]?v:0;a[k]-=n;
    return [frame()+rods(a,k,-1,n)+tabs(0,k,['拿百位','拿十位','拿个位']),
      '试着从'+'百十个'[k]+'位拿走 '+v+' 颗。'+(n?'读数变成 '+readDigits(a)+'。':'这一栏没有珠，读数未变。'),
      n?'每颗表示 '+10**(2-k)+'。数减少 '+(750-readDigits(a))+'，再加回去就还原。':'个位是空的，不能把取走个位的珠子画成减少一个十。'];
  },'不同数位拿走一颗珠');
  add(45,'上排用三角代表十、竖线代表一。下排用数字卡 2、1、1。左右移动特殊符号，对比两排的变化。',[C('放到',['左边','中间','右边']),C('对照',['看固定值','看数位'])],(k,h)=>{
    const x=k===0?211:k===1?121:112;
    return [frame()+r(3,i=>at(62+118*i,2,b(-52,5,104,60,h?paper:mint,6)+(h?'':b(-52,5,104,60,'none',6,teal,2))+(i===k?p('M0 11L-16 36H16Z',sand,ochre,2):l(0,16,0,36,blue,4))+T(0,57,i===k?10:1)+
      b(-52,72,104,72,h?mint:paper,6)+(h?b(-52,72,104,72,'none',6,teal,2):'')+tag(0,91,i===k?2:1,57,i===k?gold:paper)+T(0,130,(i===k?2:1)*10**(2-i))))+
      tabs(0,k,['左边','中间','右边']),
      '当前观察'+(h?'数位记数':'固定值记数')+'。三角在'+['左边','中间','右边'][k]+'，上排 12，下排 '+x+'。',
      '上排始终是 10、1、1 相加。下排的 2 放在'+['百','十','个'][k]+'位，表示 '+2*10**(2-k)+'。两种规则不同。'];
  },'移动符号和移动数位');
  add(46,'每盒装 60 支笔。换成十支一捆，改变盒数并核对两道除法。',[R('盒数',1,8,6,'盒'),C('计数单位',['一支','一捆'])],(n,k)=>{
    const a=k?6:60;
    return [frame()+r(n,i=>at(10+i%4*86,4+Math.floor(i/4)*63,b(0,0,81,58,paper,6,slate)+r(6,j=>at(5+j*12,6,k?strip(0,0,9,45,teal):r(10,h=>b(0,h*4.6,9,3.4,blue,1))))))+
      T(180,146,(n*a)+' ÷ '+a+' ＝ '+n)+rail(0,n,1,8),
      '按'+(k?'捆':'支')+'计数，总共 '+(a*n)+'，每盒 '+a+'，共 '+n+' 盒。',
      '同时把总数和每盒数量都改成按十计，'+(n*60)+' ÷ 60 ＝ '+(n*6)+' ÷ 6 ＝ '+n+'。'];
  },'整十除法换成几捆');

  // 周一到周日的七列月历。先检验日期是否在本月，再检验是否同周邻接。
  const month=(center,lead,select,i,valid=()=>true)=>{
    const loc=z=>[27+51*((lead+z-1)%7),35+22*Math.floor((z-1+lead)/7)];
    return list([...'一二三四五六日'],(v,j)=>T(27+j*51,16,v,35,slate,13))+
      r(30,j=>{const z=j+1,[x,y]=loc(z);return tap(i,z,b(x-22,y-10,44,20,z===center?gold:select(z)?mint:valid(z)?paper:rose,4)+(z===center?b(x-21,y-10,42,20,'none',4,ochre,2):select(z)?b(x-20,y-9,40,18,'none',4,teal,1.5):'')+T(x,y+5,z,39,ink,13))});
  };
  add(47,'本月 30 天，1 日是周一。点击日期为中心，找两个对称的格子。两格的和能否用中心日期表示？',[R('中心日',1,30,16,'日'),C('方向',['横向','竖向','左上右下','右上左下'],2)],(n,k)=>{
    const z=[1,7,8,6][k],ok=n>z&&n+z<=30&&(k===1||(n-1)%7>0&&(n-1)%7<6);
    return [frame()+month(n,0,v=>ok&&Math.abs(v-n)===z,0)+tabs(1,k,['左右','上下','左上右下','右上左下']),
      n+' 日沿'+['横向','竖向','左上右下','右上左下'][k]+'找。'+(ok?(n-z)+' ＋ '+(n+z)+' ＝ '+(2*n)+'。':'两侧在本月不能配对。'),
      ok?'相对中心日期，一边减少 '+z+'，另一边增加 '+z+'，相加时正好抵消。':'先检查日期是否超出 1 至 30 日。横向和斜向还需保证中心不贴左右边。'];
  },'月历里的一对对称日期');
  add(48,'1 日是周一的 30 天月历。选中心日，向上下扩展再横移，判断月历里是否真有完整九格。',[R('中心日',1,30,16,'日'),C('扩展',['中心','上下移动','再横移'])],(n,k)=>{
    const v=times(30,i=>i+1).filter(a=>Math.abs(Math.floor((n-1)/7)-Math.floor((a-1)/7))<=(k>0?1:0)&&Math.abs((n-1)%7-(a-1)%7)<=(k>1?1:0));
    return [frame()+month(n,0,a=>v.includes(a),0)+tabs(1,k,['中心','上下移动','再横移']),
      '中心 '+n+' 日，当前选中 '+v.length+' 格。'+(v.length===9?'九格之和 '+n*9+'。':k===2?'边界缺格。':'再扩展试试。'),
      '中心要避开第一列和最后一列，且中心减 8、加 8 都要在本月。'+(v.length===9?'四对对称数各是中心的两倍，再加中心，合计 9 × '+n+' ＝ '+n*9+'。':'必须完整九格才可以直接套用九倍关系。')];
  },'九宫格的和与边界');


  // 条件推理。逐格试放、保留候选、撤去条件。
  const flag=(k,v,s,x,y,w=112)=>tap(k,1-v,tag(x,y,s,w,v?gold:paper));
  add(49,'每次只增加或拿掉一条线索。点亮线索，就遮住不符合的柜门。还剩几扇？',[C('限制行',['不限','上排'],1),C('限制列',['不限','右边'])],(a,h)=>{
    const ids=[1,2,3,4].filter(i=>(!a||i<=2)&&(!h||i%2===0));
    return [frame()+r(4,j=>at(22+j%2*76,12+86*Math.floor(j/2),b(0,0,72,81,ids.includes(j+1)?sand:muted,3,ochre)+T(34,29,j+1+' 号')+
      d(62,43,4,paper,slate)+(ids.includes(j+1)?ids.length===1?boat(34,62,blue):T(35,65,'？'):cross(34,59))))+
      flag(0,a,'在上排',257,45,150)+flag(1,h,'在右边',257,90,150)+pad(189,124,153,'候选柜门',ids.join('、')),
      '生效线索 '+(a+h)+' 条，可能是 '+ids.join('、')+' 号。',
      '按行排除下排 3、4 号，按列排除左侧 1、3 号。两条都用时，只有 2 号柜门符合。'];
  });
  add(50,'三个人各参加一种不同活动，小文画画。试分配小丁的活动，再检查小丁不跳舞这条线索。',[C('小丁选',['舞蹈','绘画','合唱']),C('小丁不跳舞',['暂不使用','加入条件'],1)],(k,u)=>{
    const jobs=['舞蹈','绘画','合唱'],ok=k!==1&&!(k===0&&u);
    const slots=[k===0?2:0,1,k];
    return [frame()+list(jobs,(v,j)=>tap(0,j,tag(118+j*91,22,v,84,k===j?gold:paper)))+
      list(['乐乐','小文','小丁'],(v,i)=>at(0,52+i*40,T(38,5,v)+r(3,j=>tap(0,j,b(78+91*j,-16,80,34,j===slots[i]&&(i||ok)?!i||ok||i===1?mint:rose:paper,4)+
        (j===slots[i]&&(i||ok)?i===2&&!ok?cross(118+91*j,0):tick(111+91*j,0):i===2&&j===0&&u||j===1&&i!==1?cross(118+91*j,0):'')))))+
      flag(1,u,u?'已知小丁不跳舞':'加入小丁不跳舞',180,175,202),
      '小丁试选'+jobs[k]+'，'+(u?'检查全部条件。':'暂不看第二条。')+(ok?'乐乐可选'+jobs[slots[0]]+'。':'有冲突。'),
      '小文已选绘画。'+(u?'小丁不能跳舞，所以小丁合唱，乐乐跳舞。':'剩下两项还可以交换，不能直接确定。')];
  });
  add(51,'在 1 至 8 里想一个数，拖动分隔线试问“比几大”。听到回答后还剩几个可能？',[R('比几大',1,8,4),C('回答',['是','否'])],(n,k)=>{
    const h=k?n:8-n;
    return [frame()+r(8,i=>tap(0,i+1,tag(40+i*40,39,i+1,36,(i<n)===!!k?gold:paper)))+
      grip(20+40*n,85,0,40)+l(20+40*n,12,20+40*n,67,navy,2)+
      strip(20,109,40*n,k?16:6,k?teal:muted)+strip(20+40*n,109,40*(8-n),k?6:16,k?muted:teal)+T(180,147,'不大于 '+n+' 个 · 大于 '+(8-n)+' 个')+
      tabs(1,k,['回答是','回答否']),
      '比 '+n+' 大吗？回答“'+(k?'否':'是')+'”，'+(h?'还剩 '+h+' 个候选。':'与原范围冲突。'),
      '不论怎么回答，最多留下 '+Math.max(n,8-n)+' 个。问“比 4 大吗”，两边都是 4 个，最多留下的数最少。'];
  },'第一问怎样均分号码');
  const tile=(g,paint,action)=>r(16,i=>{
    const x=i%4,y=Math.floor(i/4),color=paint(x,y,i);
    const f=b(7+x*44,8+y*44,42,42,color||paper,4)+(color&&color!==paper?b(9+x*44,10+y*44,38,38,'none',4,color===gold?ochre:color===rose?coral:jade,1.8)+(color===rose?cross(41+x*44,16+y*44):color===gold?d(41+x*44,16+y*44,4,ochre):''):'')+T(28+x*44,35+y*44,g[i]||'·',34,ink,19);
    return action?action(i,f):f;
  })+l(94,7,94,183,navy,3)+l(7,95,183,95,navy,3);
  const fixed=[1,2,3,4,3,4,1,2,2,3,4,1,4,1,2,3];
  const block=i=>Math.floor(i/8)*2+Math.floor(i%4/2),line=i=>Math.floor(i/4);
  add(52,'1 到 4 每行、每列、每个小宫都要各出现一次。移动检查框，试试调换中间两行。',[C('查哪组',['行','列','小宫'],2),R('第几组',1,4,1),C('排列',['原图','中间两行互换'])],(k,n,j)=>{
    const group=[line,i=>i%4,block][k],vs=j?fixed:times(16,i=>(i%4+line(i))%4+1),a=vs.filter((_,i)=>group(i)===n-1),ok=new Set(a).size===4;
    return [frame()+tile(vs,(x,y,i)=>group(i)===n-1?good(ok):paper,(i,s)=>tap(1,group(i)+1,s))+
      pad(194,17,157,'第 '+n+' '+['行','列','宫'][k],a.join(' '),ok?jade:rust)+flag(2,j,j?'恢复原来两行':'互换中间两行',273,103,155)+tag(273,155,ok?'这组通过':'这组有重复',145,good(ok)),
      (j?'互换后':'原图')+'第 '+n+' '+['行','列','宫'][k]+'为 '+a.join('、')+'，'+(ok?'没有重复。':'有重复。'),
      j?'重新检查四行、四列和四宫，每组都正好出现 1、2、3、4。':'原图每行每列都合格，但 2×2 的小宫有重复。例如左上小宫有两个 2。'];
  },'数独的三种检查');
  add(53,'第一行空着两格，分别试放 1 或 3。哪个位置已经被同列或同宫的线索排除了？',[C('要放',['1','3']),C('第一行空格',['左格','右格'],1)],(k,n)=>{
    const digit=1+k*2,cell=n*2,grid=[0,2,0,4,3,0,1,0,0,0,0,0,0,0,0,0],ok=k===n;grid[cell]=digit;
    return [frame()+tile(grid,(x,y,i)=>i===cell?good(ok):grid[i]===digit?gold:x===cell||block(i)===n?sky:paper,(i,s)=>i===0||i===2?tap(1,i/2,s):s)+
      pad(194,18,157,'试填 '+digit,ok?'位置可行':'出现重复',ok?jade:rust)+tabs(0,k,['放 1','放 3'],105,190,165)+tabs(1,n,['左格','右格'],150,190,165),
      '第一行'+(n?'右':'左')+'空格试放 '+digit+'。'+(ok?'没有冲突。':'第二行的 '+digit+' 已占了这列和这一宫。'),
      '同一行的 1 必须放在左格，3 必须放在右格。即使另外几行还空着，这两个数字的位置也已经确定。'];
  },'同一个数能放哪一格');
  add(54,'给 2、3、4、5 四张卡各用一次。选择算式，再点原牌查这张卡被用了几次。',[C('算式',['(5＋3)×3','4×5＋4','(5＋4＋3)×2']),R('查看的卡片',2,5,3)],(k,n)=>{
    const uses=[[5,3,3],[4,5,4],[5,4,3,2]][k],ns=times(4,i=>uses.filter(v=>v===2+i).length);
    return [frame()+list(ns,(v,j)=>tap(1,2+j,at(15+j*85,7,b(0,0,73,86,2+j===n?gold:paper,9,slate)+T(36,28,2+j,50,ink,21)+T(36,56,v+' 次',60)+
      r(v,i=>dot(24+i*22,73,v===1?teal:coral,7))+(v?'':cross(36,73)))))+
      tag(180,125,['(5＋3) × 3','4 × 5 ＋ 4','(5＋4＋3) × 2'][k]+' ＝ 24',284,navy,paper,16)+rail(1,n,2,5),
      '结果是 24。卡片 '+n+' 用了 '+ns[n-2]+' 次。'+(k===2?'四张都正好用一次。':'有漏用，也有重复。'),
      '四张原牌的使用次数依次是 '+ns.join('、')+'。中间数可以继续用，原牌用过就要划去。'];
  });
  add(55,'左上角可以填什么？逐个尝试 1 至 4，切换线索范围，找出哪些数字被排除。',[R('左上试填',1,4,3),C('展开线索',['同行','加同列','加小宫'],2)],(n,k)=>{
    const grid=[n,0,0,1,0,k===2?3:0,0,0,0,0,0,0,k?2:0,0,0,0],hit=n<=k+1;
    return [frame()+tile(grid,(x,y,i)=>!i?good(!hit):grid[i]===n?gold:!y||k&&!x||k===2&&block(i)===0?ocean:paper)+
      pad(192,20,161,'还可试',times(3-k,i=>k+2+i).join('、'))+r(4,i=>tap(0,i+1,tag(216+i%2*84,109+44*line(2*i),i+1,61,i===n-1?gold:i<=k?rose:paper)+(i===n-1?dot(198+i%2*84,109+44*line(2*i),orange,5):''))),
      '左上试填 '+n+'，已用 '+(k+1)+' 组限制。'+(hit?['同行','同列','同宫'][n-1]+'重复。':'已知线索没有排除它。'),
      '同行已有 1，同列已有 2，同宫还有 3。三组都检查后，只有 4 能放在左上角。'];
  },'一格能放几个数');
  add(56,'每组两人，每次正好一人出席。选小禾的伙伴，再逐列展开出席表。1 表示出席，0 表示缺席。',[C('伙伴',['小石','小满','小雨']),R('查看前几次',1,4,3,'次')],(k,n)=>{
    const a=[1,0,1,1],v=[[0,1,0,0],[0,1,0,1],[0,0,1,0]][k],h=times(n,i=>a[i]+v[i]),hit=h.findIndex(q=>q!==1),names=['小石','小满','小雨'];
    return [frame()+list([a,v,h],(xs,i)=>at(3,8+i*46,T(36,25,['小禾',names[k],'列和'][i])+r(4,j=>tap(1,j+1,tag(109+65*j,20,j<n?xs[j]:'？',58,j>=n?muted:i===2?good(xs[j]===1):xs[j]?ocean:paper)+(j<n&&xs[j]&&i!==2?dot(91+65*j,19,blue,5):'')))))+rail(1,n,1,4),
      '小禾与'+names[k]+'在前 '+n+' 次的出席人数是 '+h.join('、')+'。'+(hit<0?'暂时符合。':'第 '+(hit+1)+' 次不合。'),
      '每列相加必须是 1。看完四次才知，小满最后一次与小禾同时出席，小雨第二次与小禾都没到。三名候选中小石符合。'];
  });
  add(57,'三个标签全贴错。有一盒全红、一盒全蓝、一盒混合。先从标着混合的盒子抽一张，再推另外两盒。',[C('抽到',['红纸','蓝纸']),C('推理进度',['看抽样','定单色','定另外两盒'],1)],(k,n)=>{
    const names=['全红','全蓝','混合'],a=k?[2,0,1]:[1,2,0];
    return [frame()+list(a,(v,i)=>at(10+i*116,6,tag(53,17,'签 · '+names[i],105,rose)+l(25,18,97,18,rust,2)+b(0,64,105,71,sand,7,ochre)+
      (n===2||n&&i===2?r(6,j=>b(8+j%3*31,70+26*Math.floor(j/3),25,22,(v===2?j%2:v)?blue:coral,2)):
        T(53,108,'？',80,ink,24))+(i===2?b(38,37,k?30:24,k?19:22,k?blue:coral,2):'')))+
      tabs(1,n,['看抽样','定单色','定另外两盒']),
      '混合签盒抽出'+(k?'蓝':'红')+'纸。'+['只打开一条线索。','确定这盒是'+names[k]+'。','三盒依次是'+a.map(v=>names[v]).join('、')+'。'][n],
      '混合签一定贴错，所以它实际是'+names[k]+'。标着'+names[1-k]+'的盒子也贴错，又不能再装'+names[k]+'，只能装混合纸。剩下一盒就是'+names[1-k]+'。'];
  });
  add(58,'五局三胜，甲乙一胜一负记作 ＋1 和 −1。移动比赛进度，改变第二局胜方，已经分出胜负了吗？',[R('记录到',1,5,3,'局'),C('第二局获胜',['乙队','甲队'])],(n,k)=>{
    const wins=[0,0],games=[0,1-k,0,1,0].slice(0,n),shown=[];
    for(const w of games){if(wins.includes(3))break;wins[w]++;shown.push(w)}
    return [frame()+r(2,i=>at(4,7+i*48,T(25,25,who[i]+'队')+r(5,j=>tap(0,j+1,tag(86+59*j,20,j>=shown.length?'·':shown[j]===i?'＋1':'−1',52,j>=shown.length?paper:shown[j]===i?mint:rose)+(shown[j]===i?l(68+59*j,31,104+59*j,31,teal,3):'')))))+
      tag(180,131,'甲 '+wins[0]+' ∶ '+wins[1]+' 乙',193,navy,paper)+rail(0,n,1,5),
      '记录请求到第 '+n+' 局。第二局设为'+who[1-k]+'胜，实际已赛 '+shown.length+' 局，甲乙胜局数 '+wins.join('∶')+'。',
      '每局两队得分相加为 0。'+(wins.includes(3)?who[wins.indexOf(3)]+'先到三胜，后续各局留空。':'还未结束，还需至少 '+(3-Math.max(...wins))+' 局才能决出胜方。')];
  },'第三胜之后还填吗');


  // 比例、百分数与估量。统一单位，保留原量和分母。
  const cup=(x,y,s,w,u=.89)=>at(x,y,p('M-36 -112V0H36V-112','none',navy,3)+
    b(-34,-u*w,68,u*w,ocean,0)+b(-34,-u*(s+w),68,u*s,gold,0)+r(6,j=>l(-35,-j*20,-26,-j*20,slate,1.5)));
  add(59,'甲有 6 克糖和 30 克水，乙的水是 45 克。改变乙的糖量，把两杯的水都换算到 90 克。',[R('乙的糖',6,12,9,'克'),C('放大',['原记录','只放大甲','两杯都放大'],2)],(n,k)=>{
    const a=k?3:1,h=k===2?2:1;
    return [frame()+cup(66,120,6*a,30*a)+cup(191,120,n*h,45*h)+
      T(66,146,6*a+' ∶ '+30*a,106)+T(191,146,n*h+' ∶ '+45*h,106)+
      tag(292,44,'黄 · 糖',108,gold)+tag(292,83,'蓝 · 水',108,ocean)+rail(0,n,6,12),
      '糖和水按质量比，甲 '+6*a+'∶'+30*a+'，乙 '+n*h+'∶'+45*h+'。甲乘 '+a+'，乙乘 '+h+'。',
      '水都换到 90 克，甲糖 18 克，乙糖 '+n*2+' 克。'+(n===9?'这个配比相同。':(n>9?'乙':'甲')+'的糖与水之比更大。')];
  },'把水量调到一样多');
  add(60,'原表把后两列的里程写反了。恢复正确位置，沿着同一条直线检查路程和时间。',[R('设定速度',30,50,40,'千米/时',5),C('记录',['原表','交换后两格'])],(n,k)=>{
    const vs=[n,k?2*n:3*n,k?3*n:2*n];
    return [frame()+axis(24,125,204,114)+l(24,125,219,125-n*2.1,slate,1.5,'5 4')+
      list(vs,(v,j)=>tap(1,1-k,dot(89+65*j,125-v*.7,v===(j+1)*n?teal:coral)+T(89+j*65,145,j+1+' 时',58)+
        tag(290,31+j*43,fraction(v,j+1)+' 千米/时',121,good(v===(j+1)*n))))+
      rail(0,n,30,50),
      '每小时 '+n+' 千米，图上 1、2、3 小时的路程分别为 '+vs.join('、')+' 千米。'+(k?'各列配对正确。':'后两列错位。'),
      '虚线从原点出发。每列用里程除以对应的小时数，得 '+vs.map((v,j)=>fraction(v,j+1)).join('、')+'。同速时三个商必须相同。'];
  });
  add(61,'甲每份有糖 2 克、水 10 克，乙有糖 12 克、水 30 克。把甲的份数调大，混合比会靠近哪杯？',[R('甲有',1,6,1,'份'),C('比较的比',['糖与水','糖与总量'])],(n,k)=>{
    const s=2*n+12,w=10*n+30,v=w+k*s,a=2/(10+2*k),z=12/(30+12*k),q=s/v,pos=x=>30+720*x;
    return [frame()+cup(54,114,2*n,10*n,.88)+cup(160,114,12,30,.88)+arrow(207,68,245,68)+cup(303,114,s,w,.88)+
      tag(54,19,'甲 × '+n,91)+tag(160,19,'乙',76)+
      l(pos(a),140,pos(z),140,slate,3)+pin(pos(a),140,'甲',teal)+pin(pos(z),140,'乙',blue)+dot(pos(q),140,gold,7)+rail(0,n,1,6),
      '黄色是糖，混合后糖 '+s+' 克、水 '+w+' 克。糖与'+(k?'总量':'水')+'之比是 '+s+'∶'+v+'，比值 '+fraction(s,v)+'。',
      '先分别合并糖和水。按所选分母比较，'+(Math.abs(q-a-(z-q))<1e-8?'到两端一样远。':'更接近'+(q-a<z-q?'甲':'乙')+'，因为这杯提供的'+(k?'总质量':'水量')+'更多。')];
  },'混合比更靠近谁');
  add(62,'课堂设定总额 800 元，超出免计部分的金额按 4% 计算。移动免计线，查看基数和结果。',[R('免计部分',0,800,300,'元',50),C('步骤',['总额','扣免计','乘 4%'],1)],(n,k)=>{
    const v=800-n,x=20+n*.4;
    return [frame()+strip(20,22,320,46,blue)+strip(20,22,n*.4,46,k?muted:ocean)+grip(x,44,0,.4)+
      r(17,i=>l(20+i*20,70,20+i*20,78,slate,1))+(k===2?strip(x,22,v*.016,46,gold):'')+
      pad(13,92,158,'免计',n+' 元')+pad(187,92,158,['总额','基数','应计'][k],[800,v,v*.04][k]+' 元')+tabs(1,k,['总额','扣免计','乘 4%']),
      '这是题设的计算练习。总额 800 元，免计 '+n+' 元，'+['先看整条。','剩余基数 '+v+' 元。','计算所得 '+v*.04+' 元。'][k],
      '基数 800 − '+n+' ＝ '+v+'（元），再乘 4% 得 '+v*.04+' 元。约定免计的部分不参加乘法。'];
  },'百分数乘哪一段');
  add(63,'100 件中初检剔除 10%。复检按当前剩余件数的百分比剔除。改变复检比例，再点回初检。',[R('复检剔除',10,50,10,'%',10),C('轮次',['开始','初检','复检'],1)],(n,k)=>{
    const v=[100,90,90-9*n/10][k];
    return [frame()+r(100,i=>b(9+i%10*14,6+Math.floor(i/10)*14,12,i<v?(k===1&&i>=90-9*n/10?8:12):5,i<v?k===1&&i>=90-9*n/10?sea:teal:k===2&&i<90?gold:rose,2))+
      pad(165,10,182,'当前剩余',v+' 件')+pad(165,80,182,'本轮基数',k===2?'90 件':'100 件')+
      tabs(1,k,['开始','初检','复检']),
      '初检 10%，复检 '+n+'%。'+['开始有 100 件。','初检后剩 90 件。','复检剔除 '+9*n/10+' 件，还剩 '+v+' 件。'][k],
      '复检按 90 件算。90 × '+n+'% ＝ '+9*n/10+'（件），两轮后剩 '+(90-9*n/10)+' 件。粉色是初检剔除，浅蓝预示复检将剔除的部分，复检后变黄。'];
  },'第二次的百分数以谁为准');
  add(64,'村里有 500 人，65 岁及以上 80 人。改变 60 至 64 岁人数，再调整年龄下限，观察比例。',[R('60 至 64 岁',20,60,35,'人',5),C('年龄下限',['60 岁','65 岁'])],(n,k)=>{
    const v=k?80:80+n;
    return [frame()+r(100,i=>person(18+i%20*17,27+Math.floor(i/20)*22,i<16?blue:i<16+n/5?k?muted:teal:'#dce3e3',i<16+n/5?(i<16||!k ? .48 : .32):.22))+
      T(178,141,'每个图形代表 5 人 · 选中 '+v+' 人')+tabs(1,k,['60 岁及以上','65 岁及以上']),
      '60 至 64 岁 '+n+' 人，65 岁及以上 80 人。按 '+(k?65:60)+' 岁起算，合计 '+v+' 人，占 '+v/5+'%。',
      '分母始终为 500。下限是 60 岁要算进刚满 60 岁的人，所以把两组相加，下限是 65 岁只用后一组。'];
  },'从哪个年龄开始算');
  add(65,'票面每人 80 元。甲方案免一人，其余八折。乙方案每人 60 元。换个人数，比较团体总价。',[R('人数',5,20,11,'人'),C('甲方案',['原票价','免一人','其余八折'])],(n,k)=>{
    const m=k?n-1:n,v=k===2?64:80,x=m*v,y=n*60;
    return [frame()+r(n,i=>at(15+i%10*34,8+Math.floor(i/10)*37,b(0,0,27,32,paper,4)+strip(1,31-(i<m?v*.37:0),25,i<m?v*.37:0,i<m?gold:muted)+T(14,22,i<m?v:'免',25)))+
      list([x,y],(v,i)=>at(8,92+i*33,strip(0,0,v*.134,22,i?teal:blue)+T(279,17,(i?'乙 ':'甲 ')+v+' 元',112)))+tabs(1,k,['原票价','免一人','其余八折']),
      n+' 人，甲当前 '+m+' × '+v+' ＝ '+x+' 元，乙 '+y+' 元。',
      '甲算完免一人和八折后是 '+(n-1)*64+' 元。乙是 '+y+' 元。'+((n-1)*64===y?'两方案同价。':((n-1)*64<y?'甲':'乙')+'更少。')];
  },'团体票的两种方案');
  add(66,'360 件，每箱 60 件。试给商的末尾添零，用乘法检查结果能否还原原数。',[R('试商',3,9,6),C('写法',['原样','添一个零'],1)],(n,k)=>{
    const a=n*(k?10:1);
    return [frame()+r(a,i=>b(10+i%15*22.8,8+Math.floor(i/15)*16,20,13,i<6?teal:orange,3))+
      pad(10,80,164,'箱数',a+' 箱')+pad(184,80,166,'乘回',a*60+' 件',a===6?jade:rust)+rail(0,n,3,9),
      '每个小格一箱。试填 '+a+' 箱，乘回得 '+a+' × 60 ＝ '+a*60+'（件）。',
      '360 ÷ 60 ＝ 36 ÷ 6 ＝ 6。除数和被除数同时缩小十倍，商保持不变。'+(a===6?'验算正好。':'乘回的积不等于 360。')];
  },'商末添零，乘回来试试');
  add(67,'先筛出 8 的倍数，再要求能整除目标数。移动目标数，看最终留下的号码。',[R('目标数',16,48,24,'',8),C('筛选',['全部号码','8 的倍数','再查因数'])],(n,k)=>{
    const a=[];
    return [frame()+r(24,i=>{const v=i+1,ok=k===0||v%8===0&&(k===1||n%v===0);if(ok)a.push(v);return tag(28+i%8*43,20+37*Math.floor(i/8),v,40,ok?k===2?gold:mint:paper,ok?ink:slate)+(ok?l(14+i%8*43,31+37*Math.floor(i/8),42+i%8*43,31+37*Math.floor(i/8),jade,2.6):'')})+
      r(n/8,i=>b(23+i*52,125,49,18,jade,3)+r(7,j=>l(29+j*6.1+i*52,125,29+j*6.1+i*52,143,paper,1)))+tabs(1,k,['全部号码','8 的倍数','再查因数']),
      '目标数 '+n+'，绿条每段 8 个单位。'+(k?'当前剩 '+a.join('、')+'。':'共 24 张号码牌。'),
      '8、16、24 是范围内 8 的正倍数。第二次只保留能整除 '+n+' 的数，即 '+[8,16,24].filter(v=>n%v===0).join('、')+'。'];
  });

  add(68,'货车到站有 13 箱。调整卸下和新装的件数，比较净变化与搬运总量。',[R('卸下',1,8,5,'箱'),R('新装',1,8,8,'箱'),C('进度',['到站','卸货后','再装后'],1)],(a,h,k)=>{
    const x=k?a:0,y=k===2?h:0,n=13-x+y;
    return [frame()+b(9,106,282,12,slate,3)+b(292,57,50,61,teal,8)+b(305,64,30,23,ocean,4)+
      r(3,i=>d([48,242,316][i],120,16,navy)+d([48,242,316][i],120,7,muted))+
      r(k===2?0:h,i=>b(182+12*i,145,10,9,grass,1))+r(n,i=>box(10+i%10*28,79-Math.floor(i/10)*28,26,i<13-x?sand:grass))+
      tag(80,23,'车上 '+n+' 箱',129,navy,paper)+tag(277,23,'已搬 '+(x+y)+' 箱',137,navy,paper)+tabs(2,k,['到站','卸货后','再装后']),
      '绿色表示新装货物。计划卸 '+a+' 箱、装 '+h+' 箱。当前 '+n+' 箱，净变 '+sign(y-x)+'，搬运 '+(y+x)+' 箱。',
      '卸下和装上都要搬，合计 '+(a+h)+' 箱。离站只看 13 − '+a+' ＋ '+h+' ＝ '+(13-a+h)+' 箱，净变 '+sign(h-a)+' 箱。'];
  },'搬运总量与车上的余量');
  add(69,'甲到乙 620 千米，乙到丙可以调。拖动中转航程，比较与直飞 810 千米的差。',[R('乙到丙',200,400,280,'千米',10),C('线路',['直飞','经乙','比差'])],(n,k)=>{
    const v=620+n,u=(620**2+810**2-n*n)/1620,z=Math.sqrt(620**2-u**2),x=57+u*.304,y=145-z*.304;
    return [frame(ocean)+p('M0 10L95 37L140 130L107 159L0 150Z',grass)+p('M119 0L155 64L234 97L323 177L360 85V0Z',grass)+
      l(57,145,57+810*.304,145,k===1?slate:blue,k===1?1:4,'5 4')+l(57,145,x,y,k?jade:slate,k?4:1.5)+l(x,y,57+810*.304,145,k?jade:slate,k?4:1.5)+
      pin(57,145,'甲')+pin(x,y,'乙',jade)+pin(57+810*.304,145,'丙')+tag(80,24,'直飞 810',121)+tag(273,24,'经乙 '+v,135,k===2?gold:paper)+
      rail(0,n,200,400),
      '示意航程，乙到丙 '+n+' 千米。'+['直飞 810 千米。','经乙共 '+v+' 千米。','经乙比直飞多 '+(v-810)+' 千米。'][k],
      '两条路线起点、终点相同。中转的两段要相加，620 ＋ '+n+' − 810 ＝ '+(v-810)+'（千米）。'];
  },'两段航程与直达');
  add(70,'甲船 20 分钟走 4 千米，乙船 30 分钟的里程可以改。两船都按各自平均速度走同样久。',[R('乙 30 分钟',3,9,5,'千米'),R('共同用时',10,60,10,'分钟',10)],(n,v)=>{
    const a=v/5,h=v*n/30;
    return [frame(ocean)+list([a,h],(z,i)=>at(7,22+i*69,
      T(111,0,(i?'乙 30 分钟 '+n:'甲 20 分钟 4')+' 千米',193)+
      r(v/10,j=>strip(5+j*z*17/(v/10),25,z*17/(v/10)-1,10,i?teal:blue))+boat(9+z*17,22,i?teal:blue)))+
      rail(1,v,10,60),
      '按 '+v+' 分钟折算，甲 '+a+' 千米，乙 '+fraction(n*v,30)+' 千米。'+(h===a?'一样远。':(a>h?'甲':'乙')+'更远。'),
      '每 10 分钟甲走 4 ÷ 2 ＝ 2 千米，乙走 '+fraction(n,3)+' 千米。再乘 6，平均速度为每小时 12 和 '+n*2+' 千米。'];
  },'航速先放在同一时长里比');
  add(71,'三小时一共走了一段路程。切换单位，分别看一小时对应多少千米和一千米对应多少时间。',[R('路程',6,18,12,'千米',3),C('要求',['时间÷路程','路程÷时间'],1)],(v,k)=>{
    const len=324/v;
    return [frame()+r(3,i=>tag(72+108*i,24,'1 小时',104,i===0?gold:paper))+
      r(v,i=>b(18+len*i,62,len-2,26,i<(k?v/3:1)?teal:muted,2))+bracket(18,18+(k?108:len),101)+
      T(180,138,k?'每小时 '+v/3+' 千米':'每千米 '+fraction(3,v)+' 小时')+rail(0,v,6,18),
      '3 小时走 '+v+' 千米。'+(k?v+' ÷ 3 ＝ '+v/3+'（千米/时）。':'3 ÷ '+v+' ＝ '+fraction(3,v)+'（小时/千米）。'),
      '下排每小格表示 1 千米。求速度，把路程按小时分。求每千米用时，把时间按千米数分。两者的单位顺序相反。'];
  },'一小时和一千米分别对应什么');


  add(72,'蓝盒 20 颗，红盒只多一点，黄盒多得多。改变参照盒，再比较两条相差线。',[R('蓝盒',18,21,20,'颗'),C('比较对象',['红盒','黄盒'])],(n,k)=>{
    const v=k?81:22;
    return [frame()+list([n,22,81],(z,i)=>at(9,7+i*42,T(31,18,['蓝','红','黄'][i]+' '+z,55)+
      r(z,j=>d(70+(j%27)*9.5,5+Math.floor(j/27)*10,4,i&&i!==k+1?muted:[blue,coral,orange][i]))))+
      list([22-n,81-n],(v,i)=>strip(83,132+i*9,v*4,i===k?7:3,i===k?teal:muted))+rail(0,n,18,21),
      '蓝盒 '+n+' 颗，'+(k?'黄':'红')+'盒 '+v+' 颗，多 '+(v-n)+' 颗。',
      '两盒都和蓝盒比。一个只多 '+(22-n)+' 颗，另一个多 '+(81-n)+' 颗。这里只比较这两个明显不同的差。'];
  },'多一点还是多很多');
  const round=(n,u)=>Math.floor((n+u/2)/u)*u;
  add(73,'拖动减数，比较用整百数算出的估值和精确差。估算能查出哪种错误？',[R('减数',1800,2200,1960,'',10),C('抄下的差',['正确位数','误少写一位'])],(n,k)=>{
    const h=round(n,100),z=3872-n,a=3900-h,m=k?Math.floor(z/10):z;
    return [frame()+list([a,m],(v,j)=>at(14,10+j*64,T(91,18,j?'抄下的差 '+m:'估计差 '+a,162)+strip(0,29,330,20,paper)+strip(0,29,v*.15,20,j?blue:teal)))+
      T(180,145,'原式 3872 − '+n+' · 估算 3900 − '+h)+rail(0,n,1800,2200),
      '用整百数估得 '+a+'，抄下 '+m+'。'+(k?'差了一个数量级。':'数量级吻合。'),
      '准确的差是 '+z+'，与估值相差 '+Math.abs(a-z)+'。估算能发现明显的位数错误，接近估值还需要验算。'];
  });
  add(74,'把两组人次四舍五入到万位。拖动第二组人数，观察在哪些区间两条路径结果不同。',[R('乙组',12000,18000,14300,'人次',100),C('次序',['先合再舍','先舍再合'])],(n,k)=>{
    const v=14200+n,a=round(v,1e4),h=round(n,1e4),u=k?1e4+h:a;
    return [frame()+list([[14200,n],[1e4,h]],([x,y],i)=>at(13,6+i*50,T(76,15,i?'两项各取近似':'两项精确值')+
      strip(0,23,x*.009,19,blue)+strip(x*.009,23,y*.009,19,teal)+l(225,21,225,44,navy,2)))+
      r(u/1e4,i=>b(14+i*90,116,87,28,gold,3)+T(57+i*90,136,'1 万'))+rail(0,n,12000,18000),
      '甲 14200 人次，乙 '+n+' 人次。'+(k?'分开取整到万位再合计':'合计后取整到万位')+'，得 '+u/1e4+' 万人次。',
      '总量 '+v+' 人次约 '+a/1e4+' 万人次。分开取整是 1 万 ＋ '+h/1e4+' 万，'+(a===1e4+h?'这次结果相同。':'结果不同。')+'竖线标出 25000 人次。'];
  });
  add(75,'每件价格是 0.33□ 元，方框表示千分位。切换结算规则，比较最终相差几分。',[R('单价的千分位',1,9,6),R('件数',2,6,3,'件'),C('结算',['整单舍入','逐项舍入'])],(n,v,k)=>{
    n+=330;
    const a=round(n*v,10)/10,h=round(n,10)*v/10,parts=(n%10)*v;
    return [frame()+r(v,i=>at(7+i*57,7,b(0,0,54,51,paper,4)+T(27,19,(k?readMoney(h/v):(n/1000).toFixed(3)),50)+
      strip(3,29,(k?round(n%10,10):n%10)*4.8,12,orange)))+
      r(parts,i=>b(9+i%30*11+Math.floor((i%30)/10)*5,69+Math.floor(i/30)*12,9,10,i%10<5?teal:blue,1))+
      tag(180,128,readMoney(k?h:a)+' 元 · 相差 '+Math.abs(h-a)+' 分',240,navy,paper)+tabs(2,k,['整单舍入','逐项舍入']),
      '单价 '+(n/1000).toFixed(3)+' 元，'+v+' 件。'+(k?'每件先取到分为 '+readMoney(h/v)+' 元。':'合计精确值 '+(n*v/1000).toFixed(3)+' 元。'),
      '小格是各件不足一分的原始尾数，每十格一分。整单合计取到分是 '+readMoney(a)+' 元，逐件取到分再合计是 '+readMoney(h)+' 元。按题目约定选择。'];
  });
  add(76,'第一本 146 元，第二本可以调价。把收据上的总价减去其中一本，检查是否剩下另一本。',[R('第二本',120,190,173,'元'),C('拿走',['第一本','第二本']),C('收据总价',['合计正确','多记 10 元'])],(n,k,u)=>{
    const z=146+n+10*u,h=k?n:146,v=z-h,w=k?146:n;
    return [frame()+list([146,n],(a,i)=>tap(1,i,at(13+i*168,6,b(0,0,158,58,i===k?muted:i?mint:sky,6)+b(8,0,7,58,i?jade:blue,1)+T(87,35,a+' 元')+(i===k?l(18,55,147,4,rust):''))))+
      strip(14,82,z*.94,21,muted)+strip(14,82,v*.94,21,u?orange:teal)+l(14+w*.94,73,14+w*.94,110,navy,3)+
      tag(180,132,z+' − '+h+' ＝ '+v,244,good(v===w))+rail(0,n,120,190),
      '收据写 '+z+' 元，去掉 '+h+' 元，还剩 '+v+' 元，另一本 '+w+' 元。',
      v===w?'从和里减去一项，正好得到另一项，合计正确。':'剩余的金额比另一本的价钱多 10 元。把两本都用原价重算，合计应是 '+(146+n)+' 元。'];
  },'查收据里的加法');
  add(77,'已知第一项为 375。改变第二项，从和里取走一项，试把两种减法都写出来。',[R('第二项',225,320,268),C('取出',['第一项','第二项','全部'])],(n,k)=>{
    const s=375+n,v=[375,n,s][k];
    return [frame()+bracket(17,17+s*.47,22)+list([375,n],(v,i)=>tap(1,i,at(17+i*375*.47,k===i||k===2?93:44,
      b(0,0,v*.47,41,i?teal:blue,5)+T(v*.235,26,v,90,paper,16))))+
      l(17,87,17+s*.47,87,slate,1.5,'4 4')+tabs(1,k,['取第一项','取第二项','全取走']),
      '375 ＋ '+n+' ＝ '+s+'，取走 '+v+' 后剩 '+(s-v)+'。',
      '由和写出两道逆运算，'+s+' − 375 ＝ '+n+'，'+s+' − '+n+' ＝ 375。'+(k===2?'把两项都取走只会得到 0。':'每次只去掉一项。')];
  });
  add(78,'总共售出 280 张票。移动上午、下午的分界，轮流遮住一个数据，用另外两个求它。',[R('上午',80,200,128,'张'),C('设问',['求全天','求下午','求上午'],1)],(n,k)=>{
    const vs=[280,280-n,n],ex=[n+' ＋ '+(280-n),'280 − '+n,'280 − '+(280-n)][k];
    return [frame()+tap(1,0,tag(180,25,k?'全天 280 张':'全天 ？',315,k?paper:gold)+(k?'':b(23,11,314,28,'none',5,ochre,2)))+
      list([n,280-n],(v,j)=>tap(1,2-j,at(23+j*n*1.12,56,
        b(0,0,v*1.12,49,k===2-j?gold:j?mint:ocean,5)+(k===2-j?b(0,0,v*1.12,49,'none',5,ochre,2):'')+T(v*.56,30,(j?'下午 ':'上午 ')+(k===2-j?'？':v),v*1.12-7))))+
      grip(23+n*1.12,115,0,1.12)+T(180,145,ex)+tabs(1,k,['求全天','求下午','求上午']),
      ['求全天','求下午','求上午'][k]+'，根据另两项可列 '+ex+'。',
      '上午与下午合起来是全天。'+ex+' ＝ '+vs[k]+'（张）。换一个未知量，三者的关系不变。'];
  });

  const hand=(q,z)=>[104+z*Math.sin(q*Math.PI/30),100-z*Math.cos(q*Math.PI/30)];
  add(79,'拖动时刻，观察短针在两个数字之间怎样移动。点短针、长针或一起看。',[R('从 12 点起',0,715,140,'分钟',5),C('指针',['看短针','看长针','一起看'],2)],(n,k)=>{
    const h=Math.floor(n/60)||12,v=n%60;
    return [frame()+d(104,100,94,paper,navy,4)+r(60,i=>l(...hand(i,85),...hand(i,i%5?81:77),slate,i%5?1:2.5))+
      r(12,i=>T(hand(i*5,65)[0],hand(i*5,65)[1]+5,i||12,29,ink,14))+
      tap(1,k===0?2:0,arrow(104,100,...hand(n/12,43),k===1?muted:blue,k===1?2:7))+
      tap(1,k===1?2:1,arrow(104,100,...hand(v,54),k===0?muted:jade,k===0?1.5:4))+d(104,100,6,gold,navy)+
      pad(206,22,145,'时刻',h+':'+String(v).padStart(2,'0'))+tag(277,106,['蓝色短针','绿色长针','两针同看'][k],134,navy,paper)+rail(0,n,0,715,159,223,108),
      (v?'短针已过 '+h:'短针正指 '+h)+'，长针指 '+(v/5||12)+'。'+['短针表示小时。','长针表示分钟。','合起来是 '+h+' 时 '+v+' 分。'][k],
      '长针走一圈，短针只走一个大格。'+(v?'过了 '+v+' 分，短针走完这一个大格的一部分。':'长针指 12，此时是整点。')];
  });
  add(80,'绿色是空闲，灰色是固定安排。任务不能拆开，拖动任务时长，再试两个开始时间。',[R('需要连续',10,50,30,'分钟',5),C('开始',['14:10 开始','15:00 开始'])],(n,k)=>{
    const a=k?35:20,s=k?900:850,x=k?195:35;
    return [frame()+strip(35,53,320,27,muted)+strip(35,53,64,27,teal)+strip(195,53,112,27,teal)+
      list([35,99,195,307],(x,i)=>T(x,39,['14:10','14:30','15:00','15:35'][i],62))+
      strip(x,89,n*3.2,23,n<=a?blue:orange)+l(x+a*3.2,49,x+a*3.2,124,navy,2,'4 4')+
      T(180,144,'结束 '+hm(s+n)+' · '+(n>a?'还差 '+(n-a):'余下 '+(a-n))+' 分钟')+
      tabs(1,k,['14:10 开始','15:00 开始']),
      hm(s)+' 开始，连续空闲 '+a+' 分钟。需要 '+n+' 分钟，'+(n<=a?'放得下。':'会撞上固定安排。'),
      '任务必须在 '+hm(s+a)+' 前或正好这时结束。预计到 '+hm(s+n)+'，不能把零散的空闲时间直接合并。'];
  });
  add(81,'15:00 开始返程安排，车程 45 分钟。四人分摊 80 元，个人另付一笔费用。能按时且不超预算吗？',[R('等车',0,25,15,'分钟',5),R('个人另付',50,70,60,'元')],(n,v)=>{
    const end=945+n,cost=v+20;
    return [frame()+list([[end-900,60,'16:00 前或整点',hm(end)],[cost,80,'每人 80 元内',cost+' 元']],([q,m,s,z],i)=>at(9,7+i*73,
      T(82,17,s,160)+tag(265,12,z,127,good(q<=m))+
      strip(12,36,318,23,paper)+strip(12,36,264*q/m,23,q<=m?teal:coral)+l(276,29,276,66,navy,3)))+rail(0,n,0,25),
      '等 '+n+' 分，'+hm(end)+' 到。每人付 '+v+' ＋ 80 ÷ 4 ＝ '+cost+' 元。'+(end<=960&&cost<=80?'两个条件均合格。':'需要调整。'),
      '15:00 加 45 分钟车程，最多还能等 15 分钟。每人分摊 20 元，所以个人另付最多 60 元。两条限制都要满足。'];
  });

  return labs;
})();
