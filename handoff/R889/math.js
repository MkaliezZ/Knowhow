// The controls change a worked example. No scores or saved responses are read.
const math889Labs=(()=>{
  const {labs,lab,range:R,choose:C,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,ivory,paper,
    rect:b,dot:d,line:l,path:p,txt:t,place:at,repeat:r,tap,drag,grip,person}=projectLabKit('math889');
  const tasks=[
    ["math.account-for-transient-capacity-when-loading-and-unloading-order-varies","停站过程中，哪个时刻箱数最多？"],
    ["math.recognize-a-quadratic-equation-after-collecting-terms","整理后还剩一个未知数的平方吗？"],
    ["math.determine-missing-coefficient-or-constant-for-a-perfect-square","9z²＋mz＋25 的中间项有几个可能？"],
    ["math.order-factorization-by-common-factor-before-a-quadratic-pattern","3x³−27x 应先提哪一项？"],
    ["math.factor-nested-differences-of-squares-and-retain-stopping-domain","z⁴−81 可以连续用几次平方差？"],
    ["math.trace-a-function-defined-by-rational-and-irrational-inputs","有根号就输出零吗"],
    ["math.audit-factored-result-for-remaining-common-factors-and-equivalence","等价与分解完全有何区别"],
    ["math.factor-monic-quadratic-by-pairing-integer-sum-and-product","常数积是 10，为什么还要看和"],
    ["math.bnu-seven-upper-simplify","看见省略的系数 −1"],
    ["math.identify-constant-by-zeroing-all","让两个字母依次归零"],
    ["math.reverse-number-trick","从 21 倒着找回输入点数"],
    ["math.compute-measurement-ratios-or-products-in-scientific-notation","乘积前面的 18 还要改吗"],
    ["math.follow-signed-calculation-loop-until-strict-cutoff","等于 5 时能停止吗"],
    ["math.sh54-3a-retain-the-uncomputed-part","哪些符号要原样抄下"],
    ["math.calculator-clear-check-estimate-input","计算器上的 302 和 32"],
    ["math.keep-the-outer-operation-in-nested-brackets","先拿掉小括号，中括号还在"],
    ["math.replace-an-intermediate-result-with-its-producing-expression","从最后一步倒着还原乘积"],
    ["math.combine-a-sequence-of-calculations-by-replacing-intermediate-results","谁是从 96 中减去的数"],
    ["math.choose-a-product-pair-and-regroup-without-losing-a-factor","先找出乘起来等于一百的两个数"],
    ["math.one-variable-linear-inequality-identify-after-simplification","先看符号，再看未知数的次数"],
    ["math.bnu-eight-lower-type","先看符号，再看未知数的次数"],
    ["math.system-check-model-solution-against-original-constraints","算式成立，还要检查计数单位"],
    ["math.equation-solution-feasibility-units-and-discrete-count","算式成立，还要检查计数单位"],
    ["math.keep-the-sign-when-exchanging-rational-addends","交换加数时谁要带着负号？"],
    ["math.pair-complementary-rational-addends-before-summing","谁和负三点四能够抵消？"],
    ["math.bnu-seven-upper-groups","怎样把四个数凑成两组整十？"],
    ["math.bnu-seven-upper-ledger","先合并正项能得到什么？"],
    ["math.classify-rational-equations-by-an-unknown-in-an-original-denominator","式子里有分母，就一定是分式方程吗？"],
    ["math.recognize-rational-expression-by-variable-in-polynomial-denominator","两个整式作商，字母在哪一层？"],
    ["math.bnu-eight-lower-symbol-ratio","看原式，谁的分母含 t？"],
    ["math.bnu-eight-lower-fraction-review","能约去的是因子还是加法项？"],
    ["math.two-variable-linear-equation-simplify-count-and-degree","整理后，两个未知数都保留了吗？"],
    ["math.bnu-eight-upper-identify","整理后，两个未知数都保留了吗？"],
    ["math.system-common-solution-verify-every-row","同一个数对，两行都要成立"],
    ["math.bnu-eight-upper-common","同一个数对，两行都要成立"],
    ["math.bnu-four-lower-restore-dot","先化整，再把单位换回去"],
    ["math.opposite-factor-shifts","一个扩大十倍，另一个缩小到十分之一"],
    ["math.compare-two-item-shopping-bundles-under-an-exact-budget","先买胶棒，还能选哪件刚好花完？"],
    ["math.find-unordered-pairs-of-book-prices-that-match-an-exact-total","两本书合计 11 元"],
    ["math.compare-item-prices-across-shops-before-adding-when-split-purchases-are-allowed","练习本和笔要在同一家买才便宜吗？"],
    ["math.single-division-from-square-fact","八八六十四能写出几道不同的除法？"],
    ["math.recover-a-two-digit-dividend-after-its-digits-were-reversed","商为 3 的是原题吗？"],
    ["math.pep3a-factor-table","每箱从四十变为四百，六箱怎样变？"],
    ["math.decimal-label-zero","20.50 元的两个零，哪个可以去掉？"],
    ["math.mixed-length-rank-ties","三种跳远记录，实际有几种长度？"],
    ["math.pep3a-scale-label","电子秤上的 8 应抄到哪一栏？"],
    ["math.division-remainder-scaling-justify-back","37÷6 的余 1 对应原式多少？"],
    ["math.jj4a-check-remainder","写成 13 余 3，错在何处？"],
    ["math.bnu-three-lower-same-term","两边都有同样的盒子，还要称盒子吗？"],
    ["math.pep2b-subtraction-table","被减数一栏空了"],
    ["math.distinguish-a-missing-minuend-from-a-missing-subtrahend","方框在减号前，怎样还原？"],
    ["math.decimal-audit-missing","修复彩带记录中缺失的长度"],
    ["math.pep2b-day-part","七时是早上还是晚上？"],
    ["math.clock-convert-twelve-to-twentyfour-context","下午四时二十分怎样写？"],
    ["math.twin-clock-angle-type","九时与二十一时的夹角"],
    ["math.distinguish-a-fixed-day-of-month-from-a-fixed-number-of-days-between-events","每月一日与每三十天总是同一天吗？"],
    ["math.pep2b-duration-unit","五十米短跑约用十什么？"],
    ["math.pep2b-progress-check","补全小航的短跑记录"],
    ["math.rebuild-proportion-from-products","用两块面积相同的板检查比例"],
    ["math.decide-terminating-decimals-from-the-reduced-denominator","让分母 40 变成十的幂"],
    ["math.prime-sum-target","还差的数既要凑够 31，又要是质数"],
    ["math.rational-irrational-operation-invariance-and-counterexample","减去 4，矛盾落在哪里"],
    ["math.distinguish-a-recorded-pythagorean-example-from-a-general-proposition-and-proof","一组数据可以说明多少"],
    ["math.bnu-eight-upper-proof-review","把已知和目标调换"],
    ["math.round-decimal-quotient-for-purpose","均摊统计值和实际合计"],
    ["math.bnu-three-lower-alphabet-run","按首字的音序重排四本书"],
    ["math.optimize-a-digit-card-number-under-a-rounded-target","取到八万，怎样把原数尽量排大"],
    ["math.reverse-a-two-stage-machine-in-reverse-order","先撤销最后做的一步"],
    ["math.locate-zero-before-shortening-a-product-chain","含零的乘积遇到非零除数"],
    ["math.pep3b-choose-unit","学校操场占地 5400，配哪个单位？"],
    ["math.area-unit-scale-choose-square-measure","课桌桌面约 24 个什么单位？"],
    ["math.scale-cancels-in-area-share","整张图等比放大，绿地占比改变吗？"],
    ["math.separate-a-zero-category-from-an-unrecorded-day-before-counting-weather","空白日能记成没有下雪吗？"],
    ["math.compare-estimates-from-consistent-units-and-windows","0.08 与 80，两个用水量谁多？"],
    ["math.separate-a-fixed-reference-threshold-from-a-sample-quantile","同一达标问题，能各用各的中位数吗？"],
    ["math.test-if-two-separate-counts-determine-a-joint-category","大码蓝鞋要查哪张表？"],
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
    lab(id,title,'math889-'+id.slice(5),prompt,params,'核对推理',values=>render(...values));
  };

  add(0,'切换装卸顺序，点选到站、第一次操作后和离站，拖动车厢容量线。三次都装得下吗？',
    [C('操作',['先卸再装','先装再卸']),C('停站过程',['到站','中途','离站'],1),R('车厢容量',12,18,14,'箱')],(order,k,cap)=>{
      const counts=[12,order?17:8,13],max=Math.max(...counts),v=counts[k],a=order?['到站','装入 5 箱','卸下 4 箱']:['到站','卸下 4 箱','装入 5 箱'];
      const crate=(x,y,c)=>b(x,y,22,15,c,2,ink,.8)+l(x+4,y+2,x+18,y+13,ivory,1)+l(x+18,y+2,x+4,y+13,ivory,1);
      const truck=b(12,95,194,7,ink,2)+p('M161 95V52H189L207 76V95Z',teal,ink)+p('M169 57H186L199 75H169Z',sky)+
        [40,135,185].map(x=>d(x,104,10,ink)+d(x,104,4,paper)).join('')+
        r(18,n=>at(15+n%6*24,78-Math.floor(n/6)*18,n<v?crate(0,0,n>=cap?coral:n>=(k===2?8:12)?gold:blue):b(0,0,22,15,'none',2,n<cap?muted:'none')));
      return [frame()+tag(110,20,a[k]+' · '+v+' 箱',190,v>cap?rose:mint)+truck+
        tag(278,20,'容量 '+cap+' 箱',117,ivory)+axis(219,124,131,92)+
        counts.map((n,j)=>tap(1,j,b(227+j*42,124-n*5,31,n*5,n>cap?coral:j===k?teal:muted,3)+T(242+j*42,110,n,28,n>cap||j===k?paper:ink,15))).join('')+
        drag(2,l(214,124-cap*5,348,124-cap*5,'transparent',13)+l(214,124-cap*5,348,124-cap*5,ochre,2,'4 4'),-5,true)+T(180,145,'全程至少需要 '+max+' 箱空间',310,ink)+rail(2,cap,12,18,176),
        counts.join(' → ')+' 箱。'+(v>cap?'当前超出 '+(v-cap)+' 箱。':'当前装得下。')+(max>cap?'全程还差 '+(max-cap)+' 箱空间。':'全程都能容纳。'),
        '先卸再装最多 13 箱，先装再卸最多 17 箱。离站都剩 13 箱，挑车时还要看中途。'];
    },'停站装卸，车厢会在中途装满吗？');
  const terms=(v,names)=>v.map((x,j)=>x===0?'':(x<0?'−':'＋')+(Math.abs(x)===1&&names[j]?'':Math.abs(x))+names[j]).join('').replace(/^＋/,'')||'0';
  const scale=(y,k,name,val,lo,hi)=>{
    const u=220/(hi-lo),x=99+u*(val-lo),zero=99-lo*u;
    return tag(48,y,name+' 系数 '+fmt(val),82,paper)+l(99,y,319,y,muted,4)+l(zero,y,x,y,val<0?orange:teal,9)+
      r(hi-lo+1,j=>d(99+j*u,y,lo+j===0?4:2,ink))+grip(x,y,k,u);
  };
  for(const i of [1,19,20,31,32]){
    const both=i>=31,s=i===19?'≥':i===20?'≤':'＝';
    const a=i===1?1:i===20?2:0,x=i===1?-3:i===31?4:3,y=i===19?1:i===20||i===1?0:-1;
    const target=i===1?'一元二次方程':both?'二元一次方程':'一元一次不等式';
    add(i,'拖动右侧两项的系数。移到左边后，哪些项的系数变成了零？检验是否为'+target+'。',[R('右边 x² 系数',-2,2,a),R('右边 y 系数',-2,2,0)],(u,v)=>{
      const A=a-u,B=y-v,hit=i===1?A!==0&&!B:both?!A&&B!==0:!A&&!B;
      const left=terms([a,x,y],['x²','x','y']),right=terms([u,v,7],['x²','y','']);
      const detail=terms([A,x,B,-7],['x²','x','y',''])+s+'0';
      return [frame()+T(180,23,left+' '+s+' '+right,326,ink,17)+
        scale(56,0,'x²',u,-2,2)+scale(92,1,'y',v,-2,2)+tag(180,131,detail,292,good(hit),ink,17)+
        [A,x,B].map((m,j)=>at(63+j*116,174,b(-51,-16,102,31,m?sky:paper)+T(0,5,m?terms([m],[['x²','x','y'][j]]):'消去 '+['x²','x','y'][j],86,m?ink:slate))).join(''),
        '整理得 '+detail+'。含 '+(B?'x、y 两个未知数':'x 一个未知数')+'，最高次数为 '+(A?2:1)+'。',
        (hit?'符合':'不符合')+target+'的条件。移项后 x² 系数为 '+fmt(A)+'，y 系数为 '+fmt(B)+'。'];
    },'整理后能得到'+target+'吗？');
  }
  const array=(x,y,cols,rows,dx,dy,color)=>at(x,y,r(rows,j=>r(cols,k=>b(k*dx,j*dy,dx-1,dy-1,color,1))));
  for(const i of [2,7]){
    const square=i===2;
    add(i,square?'点符号改变两个因式，拖动系数 m。两块带符号的长方形合起来要填哪一项？':'分别拖动两个常数，把四块乘积的同类项合并。和与积要同时符合。',
      square?[C('第一项后',['加 5','减 5']),C('第二项后',['正五','负五']),R('待填系数 m',-30,30,0,'',5)]:[R('第一个常数',1,10,5),R('第二个常数',1,10,2)],(u,v,m)=>{
      const a=square?(u?-5:5):u,c=square?(v?-5:5):v,k=square?3:1,x=square?'z':'x';
      const W=55+Math.abs(a)*6,H=32+Math.abs(c)*4,s=k*(a+c),prod=a*c,ok=square?s===m&&prod===25:s===7&&prod===10;
      const body=tag(180,18,square?'9z²'+sign(m)+'z＋25':'x²＋7x＋10',218,good(ok))+
        at(25,39,b(0,0,87,58,sky)+b(89,0,W,58,good(a>0))+b(0,60,87,H,good(c>0))+b(89,60,W,H,ivory)+
        T(44,35,(square?'9':'')+x+'²',76)+T(89+W/2,35,sign(k*a)+x,W-6)+T(44,65+H/2,sign(k*c)+x,75)+T(89+W/2,65+H/2,sign(prod),W-5));
      const side=square?tap(0,1-u,tag(290,59,'3z'+sign(a),105,gold))+tap(1,1-v,tag(290,105,'3z'+sign(c),105,gold))+rail(2,m,-30,30,176):
        tag(288,57,'和 '+s,98,good(s===7))+tag(288,100,'积 '+prod,98,good(prod===10))+rail(0,u,1,10,177,22,136)+rail(1,v,1,10,177,202,136);
      return [frame()+body+side,'乘回得到 '+terms([k*k,s,prod],[x+'²',x,''])+'。格子记带符号的乘积，大小仅作示意。',
        (ok?'两项都吻合。':'再核对一次项和常数项。')+(square?'两个相同的因式相乘，m 可取 30 或 −30。':'常数 2 与 5 的和是 7，积是 10。')];
    });
  }
  add(4,'逐层拆开平方差，拖动试代值对照各层的乘积。只在整数系数范围内继续分解。',[R('分解层',0,2,1),R('代入 z',-4,4,2)],(k,z)=>{
    const factors=[['z⁴−81'],['z²−9','z²＋9'],['z−3','z＋3','z²＋9']][k],values=[[z**4-81],[z*z-9,z*z+9],[z-3,z+3,z*z+9]][k];
    return [frame()+tag(180,21,'z⁴−81 ＝ '+fmt(z**4-81),210)+
      factors.map((v,j)=>l(180,34,180+(j-(factors.length-1)/2)*110,69,slate,2)).join('')+
      factors.map((v,j)=>{const x=180+(j-(factors.length-1)/2)*110;
        return tap(0,k===2?0:k+1,tag(x,77,v,98,k<2&&j===0?gold:mint))+T(x,116,fmt(values[j]),97,blue,18)}).join('')+
      T(180,145,'乘积 '+fmt(values.reduce((a,c)=>a*c,1))+'　代入 z＝'+fmt(z))+
      rail(0,k,0,2,175,25,126)+rail(1,z,-4,4,175,202,132),
      ['先看成 (z²)²−9²。','黄色因式还能写成 z²−3²。','两个一次因式与 z²＋9 相乘。'][k],
      '两次使用平方差公式得到 (z−3)(z＋3)(z²＋9)。试代能发现错误，恒等关系由公式保证。'];
  });
  for(const i of [3,6]){
    const cubic=i===3,top=cubic?3:12,tail=cubic?-27:18;
    add(i,'拖动提取的整数系数，点选是否同时提 x。观察两项能否整除，再核对括号里还剩什么。',[R('提取系数',1,6,3),C('字母因子',['不提 x','同时提 x'],1)],(n,k)=>{
      const first=top/n,last=tail/n,exact=Number.isInteger(first)&&Number.isInteger(last);
      const out=n+(k?'x':''),rest=exact?terms([first,last],[cubic?(k?'x²':'x³'):(k?'x':'x²'),k?'':'x']):'不能同时整除两项的系数';
      const complete=k&&n===gcd(top,Math.abs(tail));
      return [frame()+T(180,24,cubic?'3x³−27x':'12x²＋18x',315,ink,19)+
        [top,tail].map((v,j)=>T(40,62+40*j,sign(v),58)+r(Math.abs(v),h=>b(76+h*9.6,46+40*j,8.6,23,Math.floor(h/n)%2?gold:teal,2))+
          r(Math.floor(Math.abs(v)/n),h=>l(76+(h+1)*9.6*n-1,44+40*j,76+(h+1)*9.6*n-1,73+40*j,ink,1))).join('')+
        tap(1,1-k,tag(180,136,exact?out+'('+rest+')':rest,299,good(exact)))+rail(0,n,1,6),
        '每 '+n+' 格一组。'+(exact?'提取 '+out+'，余下 '+rest+'。':'有一行未能整分。'),
        (complete?'已提取最大公因式。':exact?'还有公共因子。':'先试公因数。')+(cubic?'继续用平方差，得到 3x(x−3)(x＋3)。':'提取 6x 后剩下 2x＋3，乘回得到原式。')];
    });
  }
  add(5,'移动根号里的正整数，判断结果落在哪一类。再试着给同一个输入连接两个出口。',[R('被开方数',1,16,4),C('规则',['每类一个出口','给有理数加连线'])],(n,k)=>{
    const v=Math.sqrt(n),ok=Number.isInteger(v);
    const branch=(j,name,active)=>l(84,81,157,42+76*j,active?jade:muted,active?4:1)+l(211,42+76*j,293,42+76*j,active?jade:muted,active?4:1)+
      tag(166,42+76*j,name,104,active?mint:paper)+d(305,42+76*j,22,active?jade:paper)+T(305,48+76*j,1-j,40,active?paper:ink,19);
    return [frame()+branch(0,'有理数',ok)+branch(1,'无理数',!ok)+(k?l(210,49,288,105,coral,4,'5 4'):'')+
      tap(1,1-k,d(53,81,38,gold)+T(53,85,'√'+n,60,ink,20))+T(180,148,ok?'√'+n+' ＝ '+v:'√'+n+' ≈ '+v.toFixed(3))+rail(0,n,1,16),
      '当前输出为 '+(ok?k?'1 和 0':'1':'0')+'。'+(k?'规则对有理数给出两个输出，不能构成函数。':'每个输入恰有一个输出。'),
      '正整数的平方根是否有理，取决于它是否为完全平方数。试用 √4 检查两套规则。'];
  },'这张对应图能表示函数吗？');
  for(const i of [8,9]){
    const like=i===8;
    add(i,like?'拖动两组 x 的带号系数。每一对正负小块抵消后，哪些同类项还能合并？':'拖动 x 和 y 分别取零，观察哪一项的数值始终不变。',[R(like?'第一个系数':'x',-4,4,like?-1:1),R(like?'第二个系数':'y',-4,4,like?-4:1)],(x,y)=>{
      const values=like?[x,y,6]:[7*x*x,-5,3*y],labels=like?['x 项','x 项','y 项']:['7x²','−5','3y'];
      const result=like?terms([x+y,6],['x','y']):fmt(values.reduce((a,c)=>a+c));
      const tiles=(v,j)=>at(0,22+36*j,tag(41,0,labels[j],58,ivory)+l(168,-15,168,15,slate,2)+
        r(Math.abs(v),h=>{const u=like?13:5.8,q=like?0:Math.floor(h/18),col=like?h:h%18;return b(168+u*(v<0?-1-col:col),like?-10:-12+3.55*q,u*.92,like?20:3.1,v<0?orange:j===2?plum:teal,0)})+
        tag(316,0,sign(v),74,good(v>=0)));
      return [frame()+values.map(tiles).join('')+tag(180,133,like?terms([x,y,6],['x','x','y'])+' ＝ '+result:'7x²−5＋3y ＝ '+result,320)+rail(0,x,-4,4,175,24,130)+rail(1,y,-4,4,175,202,130),
        like?'x 项系数之和为 '+fmt(x+y)+'，6y 仍保留。':'x＝'+fmt(x)+'，y＝'+fmt(y)+'。'+(x||y?'含字母项还未同时归零。':'只剩常数 −5。'),
        like?'−x 的系数是 −1。合并同类项时，字母和指数保持不变。':'常数项是带符号的 −5。即使其他值碰巧抵消，令全部字母为零始终能留下常数。'];
    });
  }
  const chain=(nodes,ops,selected,control,ready=nodes.length)=>{
    const u=278/(nodes.length-1);
    return ops.map((op,j)=>at(41+j*u,72,l(25,0,u-25,0,slate,2)+p('M'+(u-36)+' -6l12 6-12 6',slate)+T(u/2,-21,op,u-28,ink,15))).join('')+
      nodes.map((v,j)=>tap(control,j,at(41+j*u,72,d(0,0,26,selected===j?gold:j<ready?mint:paper,slate)+T(0,6,j<ready?v:'？',43,ink,18)))).join('');
  };
  add(10,'猜一个起始数，乘 4 再减 3。切到倒推，把输出 21 沿原路送回去，再顺算复核。',[R('试填 a',1,10,4),C('方向',['顺算复核','倒推'],1),R('追踪位置',0,2,0)],(x,k,j)=>{
    const v=[x,4*x,4*x-3],nodes=k?[21,24,6]:v;
    return [frame()+tag(180,18,k?'从 21 倒推':'从 '+x+' 出发',199)+chain(nodes,k?['＋3','÷4']:['×4','−3'],j,2,j+1)+
      l(30,120,330,120,muted,3)+l(30,120,30+8*v[2],120,teal,8)+l(198,106,198,132,coral,3)+
      T(180,151,'试填 a＝'+x+'　输出 '+v[2]+'　目标 21',310)+rail(0,x,1,10),
      (k?'逆向':'正向')+'第 '+j+' 步得到 '+nodes[j]+'。试填的输出'+(x===6?'正好是 21。':(x>6?'多 ':'少 ')+Math.abs(v[2]-21)+'。'),
      '末步减 3，先加回 3 得 24，再除以 4 得 6。顺算 4×6−3＝21。'];
  });
  add(12,'每轮把上一轮的数乘 2 再加 3。拖动停止线，切换“大于”和“大于或等于”，观察是否还要再走一轮。',[R('起点',0,3,1),R('停止线',3,13,5),C('退出条件',['大于','大于或等于'])],(x,h,k)=>{
    const a=[x];do{a.push(2*a.at(-1)+3)}while(k?a.at(-1)<h:a.at(-1)<=h);
    const y=v=>145-119*v/Math.max(h+2,...a),bar=y(h);
    return [frame()+axis(24,145,310,124)+a.map((v,j)=>at(54+72*j,0,b(-19,y(v),38,145-y(v),j===a.length-1?teal:v===h?gold:sky,4)+T(0,y(v)-5,v,44))).join('')+
      l(24,bar,333,bar,coral,2,'6 4')+T(316,bar-6,'线 '+h,62,coral)+rail(0,x,0,3,175,24,119)+rail(1,h,3,13,175,192,136),
      a.join(' → ')+'。第 '+(a.length-1)+' 轮停止。'+(k?'等于界线也停止。':'恰好相等仍要继续。'),
      '先算再检查。最后一次计算为 '+a.at(-2)+'×2＋3＝'+a.at(-1)+'，满足 '+(k?'≥':'＞')+h+'。'];
  });
  const sup=n=>[...String(n)].map(c=>c==='-'?'⁻':'⁰¹²³⁴⁵⁶⁷⁸⁹'[+c]).join('');
  add(11,'两条边长分别为 6×10⁻⁴ m、3×10⁻² m。切换求面积或求比值，移动小数点并补偿指数。',[C('计算',['面积','长度比']),R('小数点左移',-1,2,0),R('指数补偿',-1,2,0)],(k,n,u)=>{
    const original=k?2:18,e=k?-2:-6,c=clean(original*10**-n),same=n===u,unit=k?'':' m²';
    const trace=''+c+'×10'+sup(e+u)+unit;
    return [frame()+tap(0,1-k,tag(180,21,k?'6÷3 ＝ 2　指数 −4−(−2)':'6×3 ＝ 18　指数 −4＋(−2)',314))+
      r(6,j=>at(37+j*38,67,b(-17,-20,34,40,j===2?mint:paper)+T(0,7,String(Math.round(c*100)).padStart(6,'0')[j],27,ink,20)))+
      d(37+3.5*38,80,4,coral)+tag(290,67,'×10'+sup(e+u),90,sky)+
      T(180,114,trace,310,ink,18)+tag(90,141,same?'数值相同':'数值变化',154,good(same))+
      tag(270,141,c>=1&&c<10?'系数已规范':'系数待调整',154,good(c>=1&&c<10))+rail(1,n,-1,2,175,20,132)+rail(2,u,-1,2,175,204,132),
      '原结果为 '+original+'×10'+sup(e)+unit+'。当前与原值之比为 10'+sup(u-n)+'。',
      '系数除以 10，指数要增加 1。'+(k?'长度比为 2×10⁻²，单位约去。':'面积为 1.8×10⁻⁵ m²。')];
  },'移动小数点，指数怎么补？');
  add(14,'检查要算的 246×32。点选输入改错，再移动估算标记，比较按下等号前后的判断。',[C('按键',['多输一个零','改正输入','少输一位']),R('估算',0,80000,8000,'',1000),C('屏幕',['未求值','按等号'])],(j,v,k)=>{
    const n=[302,32,3][j],z=246*n;
    return [frame()+b(11,10,203,136,ink,14)+b(23,19,179,41,mint,6)+T(113,46,k?z:'246 × '+n,163,ink,21)+
      ['302','32','3'].map((s,h)=>tap(0,h,tag(52+h*60,86,s,53,j===h?gold:paper))).join('')+
      tap(2,1-k,tag(113,122,k?'重看输入':'＝',174,teal,paper))+T(286,31,'目标',110)+T(286,56,'246 × 32',118,blue,18)+
      tag(286,85,'估 '+v,120)+T(286,120,k?'差 '+Math.abs(z-v):'等待核算',118)+
      (k?l(23+314*z/80000,148,23+314*z/80000,187,coral,3):'')+rail(1,v,0,80000),
      '当前输入 '+n+'。'+(j===1?'输入已一致。':'与 32 不符。')+(k?'屏幕显示 '+z+'。':'先估算结果的量级。'),
      '246 接近 250，250×32＝8000。正确结果 7872。发现数量级不合时，先核对输入。'];
  });
  for(const i of [13,15,16,17,18]){
    const row={
      13:['第一项',86,80,90,'保留减号','丢了减号','先算 7×8，原来的被减数和减号要一起写下来。'],
      15:['被除数',96,88,104,'保留中括号','提前做除法','先括号内，算完 7＋5 还有一层括号。'],
      16:['第一项',18,12,24,'还原加法','误作乘法','60 由 18＋42 得来，换回去后仍要减 9。'],
      17:['被减数',96,90,102,'乘积作减数','漏掉括号','要减去的是整个乘积，32−14 应作为一个因数。'],
      18:['中间因数',31,27,35,'先配成百','按书写顺序','三个数连乘，交换位置后可以把 25 和 4 先相乘。']
    }[i], [label,v,min,max,first,other,why]=row;
    add(i,'把算式拆成三层，点选任意一层。拖动'+label+'，再切换写法检查结果能否保持一致。',[R(label,min,max,v),C('写法',[first,other]),R('观察层',1,3,2)],(x,k,pos)=>{
      const [steps,z,test]=({
        13:[[x+'−7×8',x+(k?'＋':'−')+'56',String(x+(k?56:-56))],x-56,x+56],
        15:[[x+'÷[20−(7＋5)]',x+(k?'÷20−12':'÷[20−12]'),k?x+'÷20−12':x+'÷8'],x/8,x/20-12],
        16:[[(x+42)+'−9',x+(k?'×':'＋')+'42−9',x+(k?'×':'＋')+'7×6−9'],x+33,x*42-9],
        17:[[x+'−90',x+'−18×5',x+(k?'−32−14×5':'−(32−14)×5')],x-90,x-32-14*5],
        18:[['25×'+x+'×4',k?'(25×'+x+')×4':'(25×4)×'+x,k?25*x+'×4':'100×'+x],x*100,x*100]
      })[i];
      const val=k?test:z;
      return [frame()+l(34,29,34,113,teal,3)+steps.map((s,j)=>tap(2,j+1,at(34,29+42*j,d(0,0,14,j+1===pos?gold:mint,slate)+T(0,5,j+1,26)+tag(135,0,s,217,j+1===pos?gold:paper)))).join('')+
        T(312,23,'起式',59)+tag(311,49,fmt(z),73,mint)+T(312,91,'末式',59)+tag(311,115,fmt(val),73,good(val===z))+
        T(180,149,'第 '+pos+' 层　'+steps[pos-1],300)+rail(0,x,min,max),
        label+'为 '+x+'。'+(val===z?'起式和末式相等。':'改写后相差 '+fmt(Math.abs(val-z))+'。'),
        (i===16?'先把 '+(x+42)+' 换回 '+x+'＋42，再将 42 换回 7×6。':why)+'原式结果为 '+fmt(z)+'。'];
    },['保留还没算的部分','中括号何时才可以去掉','从最后一步还原乘积','谁是被减数','先找凑成一百的两个数'][[13,15,16,17,18].indexOf(i)]);
  }
  for(const i of [21,22]){
    const boxes=i===21;
    add(i,boxes?'甲乙共 11 箱，甲比乙多 4 箱。拖动甲的数量，观察总数与差。试切换计量单位。':'两组均分 15 个名额。试一试每组 7、7.5 或 8 人，再与均分 15 米长的绳子作对照。',
      [R(boxes?'甲数量':'每组',5,10,7.5,'',.5),C('计量',[boxes?'箱数':'人数',boxes?'吨数':'米数'])],(x,k)=>{
      const v=boxes?11-x:x,unit=k?(boxes?'吨':'米'):(boxes?'箱':'人'),hit=boxes?x-v===4:x+x===15,whole=k||Number.isInteger(x);
      return [frame()+tag(180,20,boxes?'甲＋乙＝11　甲−乙＝4':'2 × 每组数量 ＝ 15',300)+
        [x,v].map((s,j)=>at(0,60+j*42,T(22,4,'甲乙'[j],32)+
        r(10,h=>b(46+22*h,-14,20,28,paper,3)+b(46+22*h,-14,20*Math.max(0,Math.min(1,s-h)),28,Math.floor(s)===h&&s%1?gold:j?blue:teal,3))+
        T(311,6,s+unit,70))).join('')+tag(88,141,boxes?'差 '+fmt(x-v):'合计 '+fmt(2*x),143,good(hit))+tag(265,141,whole?'单位可用':'半个单位',143,good(whole))+rail(0,x,5,10),
        (hit?'等式成立。':'数量关系不成立。')+(whole?'符合计量要求。':unit+'要按整数计算。'),
        '代数结果'+(boxes?'为甲 7.5、乙 3.5。':'为每组 7.5。')+(k?'这种单位可以等分。':'取整后等式不再成立，情境中无解。')];
    },boxes?'甲乙两批能按整箱分吗？':'算出 7.5 后，还要检查什么？');
  }
  for(const i of [23,24,25,26]){
    const values=[[ -8,13 ],[-3.4,8.7,3.4],[-36,17,26,13],[8.7,-3.4,1.3,-5.6]][i-23];
    const orders=[[0,1,2,3],[0,2,1,3],[0,3,1,2]].slice(0,values.length-1);
    if(i===23)orders.push([1,0]);
    const labels=orders.map(o=>o.slice(0,values.length).map(j=>'甲乙丙丁'[j]).join(''));
    add(i,'点一张数字卡变换排列，拖动进度重走加法路径。看看哪一步能回到零或凑整。',[C('次序',labels),R('走到第',0,values.length,2,'步')],(k,n)=>{
      const seq=orders[k].slice(0,values.length).map(h=>values[h]),sums=[0];
      for(const v of seq)sums.push(clean(sums.at(-1)+v));
      const x=v=>180+v*([10,13,3.4,11][i-23]);
      return [frame()+seq.map((v,j)=>tap(0,(k+1)%labels.length,tag(180+(j-(seq.length-1)/2)*85,22,sign(v),77,j<n?v<0?rose:mint:paper))).join('')+
        l(12,137,349,137,slate)+l(180,43,180,144,slate,1,'4 3')+
        r(n,j=>at(0,53+j*21,l(x(sums[j]),0,x(sums[j+1]),0,seq[j]<0?coral:jade,4)+d(x(sums[j+1]),0,5,ink)+l(x(sums[j+1]),0,x(sums[j+1]),j===n-1?84-j*21:21,muted,1,'3 2')))+
        d(x(sums[n]),137,6,orange)+T(x(sums[n]),154,fmt(sums[n]),60)+rail(1,n,0,values.length,178),
        '从零出发，依次走到 '+sums.slice(0,n+1).map(fmt).join(' → ')+'。两张卡一组，先看相邻项。',
        '顺序变化后总和仍为 '+fmt(sums.at(-1))+'。'+['负号要跟着 8 一起移动。','−3.4 与 3.4 互相抵消。','−36 与 26 配成 −10，17 与 13 配成 30。','正项和 10，负项和 −9。'][i-23]];
    });
  }
  for(const i of [27,28,29,30]){
    const letter=['x','x','t','a'][i-27],eq=i===27,cancel=i===30;
    const options=cancel?['a＋1','a(a＋1)','2a']:['常数分母','字母分母','两处都含字母'];
    add(i,cancel?'点分子改写结构，拖动 a 检验“划去 a 后剩什么”。先检查分母能否为零。':'先看分数线下方有没有'+letter+'，再移动数值寻找禁止的取值。分母不含字母时，试着把它看成常系数。',
      [C('原式',options,1),R('试代 '+letter,-3,5,2)],(j,x)=>{
      const numerator=cancel?options[j]:j===1?'4':letter+'＋1',bottom=cancel?'a':j?letter+'−2':'3';
      const a=cancel?[x+1,x*(x+1),2*x][j]:j===1?4:x+1,c=cancel?x:j?x-2:3;
      const cls=cancel?(j?'能约因子 a':'加法项不能单独约'):((j?'分式':'整式')+(eq?'方程':''));
      const zero=cancel?0:2;
      return [frame()+tap(0,(j+1)%3,tag(76,35,numerator,117,cancel&&j?mint:paper))+l(18,58,134,58,ink,2)+
        tag(76,82,bottom,117,cancel||j?gold:paper)+(eq?T(165,64,'＝5',53):'')+
        tag(259,35,fmt(a),110)+l(207,58,311,58,ink,2)+tag(259,82,fmt(c),110,good(c!==0))+
        T(180,122,c===0?'分母为零，原式无意义':cls,315,ink,16)+
        r(9,h=>at(23+h*39.25,147,T(0,4,fmt(h-3),34,h-3===zero&&(j||cancel)?coral:ink)))+
        rail(1,x,-3,5)+(j||cancel?d(23+(zero+3)*39.25,175,8,'none',coral,2):''),
        '试代 '+letter+'＝'+fmt(x)+'。'+(c===0?'不能除以零。':fmt(a)+'÷('+fmt(c)+')'+(Number.isInteger(a/c)?'＝':'≈')+fmt(a/c)+(eq?(a===5*c?'，等式成立。':'，等式不成立。'):'。')),
        cls+'。'+(cancel?['分子整体没有公因式 a。','约分后是 a＋1，仍需 a≠0。','约分后是 2，仍需 a≠0。'][j]:j?'原分母要求 '+letter+'≠2。':'除以 3 等于乘以常数三分之一。')];
    },['有分母就是分式方程吗？','字母放在哪里才是分式？','让 t 进入分母','分子里能约去哪一个 a？'][i-27]);
  }
  for(const i of [33,34]){
    add(i,'点方格选一列，再点该列选高度。也可拖动下面的坐标滑块，分别检验两个等式。',[R('横坐标 x',0,8,i===33?3:4),R('纵坐标 y',0,8,i===33?5:3)],(x,y)=>{
      const a=x+y,c=2*x-y;
      return [frame()+at(24,164,r(9,h=>l(0,-18*h,144,-18*h,muted)+l(h*18,0,h*18,-144,muted))+
        l(0,-144,144,0,blue,3)+l(36,0,108,-144,jade,3)+d(x*18,-y*18,8,gold,ink,2)+
        r(9,h=>tap(0,h,T(h*18,19,h,17)))+r(9,h=>tap(1,h,T(-13,4-18*h,h,16)))+
        r(9,h=>tap(0,h,b(18*h-8,-152,16,161,'transparent',0)))+
        r(9,h=>tap(1,h,b(x*18-8,-h*18-8,16,16,'transparent',0))))+
        tag(266,25,'('+x+', '+y+')',128,gold)+T(266,60,'x＋y＝8',148,blue)+tag(266,81,x+'＋'+y+'＝'+a,144,good(a===8))+
        T(266,119,'2x−y＝4',148,jade)+tag(266,142,'2×'+x+'−'+y+'＝'+fmt(c),144,good(c===4))+
        T(266,181,a===8&&c===4?'两式都成立':'还需移动',144),
        '蓝线'+(a===8?'通过':'没有通过')+'所选点，绿线'+(c===4?'通过。':'没有通过。'),
        '两式相加得到 3x＝12。x＝4，y＝4，交点同时满足两个等式。'];
    },i===33?'一个数对能让两式同时成立吗？':'把数对移到两条直线的交点');
  }
  {
    const navy='#214660',wheat='#ffe5ae',lilac='#e7e0fa',grass='#9fcda5';
    const flip=(index,state,label,x=287,y=176,w=123)=>tap(index,1-state,tag(x,y,label,w,navy,paper));
    const marker=(x,y,q,c=jade)=>d(x,y,13,c)+T(x,y+5,q,22,paper);
    const coin=(x,y,c=gold)=>d(x,y,10,c,ochre,1)+d(x,y,7,'none',ivory,1)+T(x,y+4,'1',15,ink,12);
    const yearGrid=(x,y,n,w,fn)=>r(n,i=>at(x+i*w,y,fn(i)));
    const book=(x,y,c,label='',w=43,h=52)=>b(x+3,y+4,w,h,slate,4)+b(x+2,y+2,w,h,paper,4,muted)+b(x,y,w,h,c,4)+l(x+6,y+2,x+6,y+h-2,ivory,1)+T(x+w/2+3,y+h*.58,label,w-10,paper,14);
    const scaleTag=(x,y,val,u,w,c)=>tag(x,y,fmt(val)+u,w,c,ink,15);
    add(35,'把长度和单价分别改写成整数，拖动还原格数。两次放大合起来需要还原几位？',
      [C('材料',['包装绳','彩纸']),R('积向左移',0,4,1,'位'),C('查看',['整数化','回看原数'])],(s,k,z)=>{
        const a=s?.8:2.4,bv=s?3.25:1.5,m=s?2:1,n=10**m,prod=clean(a*bv),v=clean(prod*10*n),q=clean(v/10**k);
        const digits=String(v).padStart(5,'0'),x=231-33*k;
        return [frame()+scaleTag(68,21,a,' 米',110,mint)+scaleTag(288,21,bv,' 元/米',120,sky)+T(180,26,'×',80,ink,19)+
          r(2,i=>tag(68+220*i,58,z?(i?bv+' 元/米':a+' 米'):(i?'×'+n+' → '+clean(bv*n):'×10 → '+clean(a*10)),116,i?sky:mint))+
          tag(180,58,z?fmt(prod)+' 元':v+'',86,gold)+yearGrid(68,99,5,33,i=>b(0,-18,28,36,i<5-String(v).length?paper:navy,5)+T(14,6,digits[i],24,i<5-String(v).length?slate:paper,19))+
          drag(1,l(x,78,x,116,coral,2)+d(x,115,5,coral),-33)+tag(294,99,'得 '+fmt(q),102,good(k===m+1))+
          T(180,145,'整数积 '+v+' ÷ '+10**k+' ＝ '+fmt(q),310,ink,16)+rail(1,k,0,4,176,24,175)+flip(2,z,z?'看放大过程':'看原式'),
          '长度扩大 10 倍，单价扩大 '+n+' 倍，积扩大 '+10*n+' 倍。现在还原得 '+fmt(q)+'。',
          (k===m+1?'正好还原。':'应向左移 '+(m+1)+' 位。')+v+' ÷ '+10*n+' ＝ '+fmt(prod)+' 元。'+(s?'从 6 元中扣除，还剩 '+fmt(6-prod)+' 元。':'乘回扩大倍数可以核对整数积。')];
      },'两次放大，积怎样还原？');
    add(36,'拖动两个因数的位移，比较原积和新积。一次放大和一次缩小什么时候恰好抵消？',
      [R('第一个向右移',0,2,1,'位'),R('第二个向左移',0,2,1,'位'),C('算式',['2.4 × 1.5','0.6 × 0.8'])],(u,v,k)=>{
        const a=k?.6:2.4,c=k?.8:1.5,ratio=10**(u-v);
        const rows=r(2,i=>{
          const y=42+43*i,m=i?v:u;
          return tag(55,y,(i?'÷':'×')+10**m,90,i?sky:mint)+l(122,y,229,y,muted,4)+
            r(3,j=>tap(i,j,d(122+53.5*j,y,7,j===m?teal:paper,slate)))+grip(122+53.5*m,y,i,53.5)+tag(296,y,fmt(i?c/10**v:a*10**u),97,paper);
        });
        return [frame()+T(180,18,a+' × '+c+' ＝ '+fmt(a*c))+rows+l(30,132,330,132,muted,3)+
          r(5,j=>d(34+73*j,132,6,slate)+T(34+73*j,154,['0.01','0.1','1','10','100'][j]+' 倍',62,ink,12))+
          d(180+73*(u-v),132,10,u===v?jade:coral)+tag(180,180,'新积 '+fmt(a*c*ratio),208,good(u===v)),
          fmt(a*10**u)+' × '+fmt(c/10**v)+' ＝ '+fmt(a*c*ratio)+'。是原积的 '+fmt(ratio)+' 倍。',
          '先乘 '+10**u+'，再除以 '+10**v+'。'+(u===v?'两次移动位数相同，积不变。':'两次移动的位数差 '+Math.abs(u-v)+' 位，还要'+(u>v?'扩大到原来的 '+ratio+' 倍。':'缩小到原来的 1/'+10**(v-u)+'。'))];
      },'用两条位移尺检验积的变化');
    add(37,'先买一支 3 元胶棒。点另一件商品，再拖动钱包金额。要留下两元，还能买同一件吗？',
      [R('带了',7,13,9,'元'),C('再选一件',['卡册','笔袋','方尺']),C('至少留下',['0 元','2 元'])],(budget,k,z)=>{
        const need=z*2,pay=3+[7,6,4][k],rest=budget-pay;
        const tile=(j,art)=>tap(1,j,at(93+87*j,6,b(0,0,81,83,k===j?wheat:paper,9,k===j?ochre:muted,1.5)+art+T(40,73,['卡册 7元','笔袋 6元','方尺 4元'][j],76)));
        return [frame()+b(8,6,78,83,mint)+b(34,17,24,39,paper,5,teal)+b(33,12,26,12,jade)+b(34,31,24,15,teal)+T(47,79,'胶棒 3元',76)+
          tile(0,book(21,9,blue,'',37,41)+d(43,29,8,gold))+tile(1,b(10,15,61,34,orange,8)+l(13,26,67,26,ivory,2)+d(56,28,4,ink))+
          tile(2,p('M15 50V7L66 50ZM26 41H42L26 27Z',gold,ink)+r(6,i=>l(20+i*7,46,20+i*7,50,ink,1)))+
          yearGrid(29,112,13,25,i=>i<budget?coin(0,0,i<pay?gold:grass):d(0,0,9,'none',i<pay?coral:muted,i<pay?3:1))+
          T(180,148,'花 '+pay+' 元 · '+(rest<0?'还差 '+(-rest)+' 元':'余 '+rest+' 元'),300,ink,16)+rail(0,budget,7,13,177,22,181)+flip(2,z,z?'不用留钱':'至少留 2 元'),
          '3 ＋ '+(pay-3)+' ＝ '+pay+' 元。'+(rest>=need?'能买，余款也符合要求。':rest<0?'带的钱不够。':'付得起，但留不够两元。'),
          '要带够 '+(pay+need)+' 元。'+(need?'把要留的两元也算进去。':'再看余钱是不是零，才能判断是否恰好花完。')];
      },'带着钱包选文具');
    add(38,'拖动可花的钱。点前三本中的一本作为起点，算出第二本的目标价。第四本只用来配对。每条绿线是一对恰好够钱的书。',
      [R('能花',5,14,11,'元'),C('书架',['甲乙丙','甲乙丙丁']),C('先选',['甲','乙','丙'])],(cash,k,j)=>{
        const prices=k?[2,3,5,6]:[3,5,8],letter='甲乙丙丁',m=prices.length,pt=i=>49+i*(263/(m-1)),pairs=[];
        prices.forEach((a,u)=>prices.forEach((v,h)=>{if(h>u)pairs.push([u,h,a+v])}));
        const matches=pairs.filter(o=>o[2]===cash),target=cash-prices[j];
        return [frame()+pairs.map(([u,h,total])=>{
          const x=pt(u),y=pt(h),hit=total===cash;
          return p('M'+x+' 68Q'+((x+y)/2)+' '+(92+24*(h-u))+' '+y+' 68','none',hit?jade:muted,hit?5:1.5);
        }).join('')+
          prices.map((price,i)=>at(pt(i),9,(i<3?tap(2,i,book(-22,0,j===i?coral:blue,letter[i])):book(-22,0,plum,letter[i]))+tag(0,64,price+' 元',55,j===i?wheat:paper))).join('')+
          tag(180,139,'还需 '+target+' 元 · '+(matches.length?matches.map(([a,c])=>letter[a]+letter[c]).join('、'):'没有合适书对'),294,matches.length?mint:rose)+rail(0,cash,5,14,176,23,180)+flip(1,k,k?'换三本书':'换四本书'),
          '先选'+letter[j]+'，还需要 '+cash+' − '+prices[j]+' ＝ '+target+' 元。'+(prices.some((u,i)=>i!==j&&target===u)?'有另一本正合适。':'没有另一本正合适。'),
          '按书架顺序只把每本和后面的书配对。共 '+pairs.length+' 对，金额正好的有 '+matches.length+' 对。'];
      },'书架上有多少对正好够钱？');
    add(39,'点表中一个价格组合，横向选第二件的店，纵向选第一件的店。切换能否分店，找出合规最低价。',
      [R('组合编号',1,4,1),C('查看',['标总价','比较差额']),C('条件',['可分店','须同店']),C('清单',['本和笔','夹和尺'])],(idx,delta,z,s)=>{
        const left=s?[63,66]:[32,35],right=s?[18,12]:[28,24],j=Math.floor((idx-1)/2),k=(idx-1)%2,price=left[j]+right[k],legal=!z||j===k;
        const best=z?Math.min(...left.map((v,i)=>v+right[i])):Math.min(...left)+Math.min(...right);
        return [frame()+tag(65,21,s?'夹 ↓   尺 →':'本 ↓   笔 →',111,sky)+r(2,i=>tap(0,2*j+i+1,tag(179+i*113,21,'甲乙'[i]+' '+fmt(right[i]/10),105,k===i?wheat:paper)))+
          r(2,i=>tap(0,2*i+k+1,tag(65,65+i*42,(i+1)+' · '+'甲乙'[i]+' '+fmt(left[i]/10),105,j===i?wheat:paper))+
          r(2,a=>{const q=left[i]+right[a],ok=!z||i===a;
            return tap(0,2*i+a+1,tag(179+a*113,65+i*42,delta?(ok?'多 '+fmt((q-best)/10):'不合规'):fmt(q/10)+(ok?' 元':' ×'),105,i===j&&a===k?(ok?gold:rose):!ok?muted:q===best?mint:paper));}))+
          T(180,147,(legal?'本单 '+fmt(price/10)+' 元':'本单跨店')+' · 最低 '+fmt(best/10)+' 元',312)+rail(0,idx,1,4,176,23,161)+flip(2,z,z?'可分店':'须同店'),
          '第一件选'+'甲乙'[j]+'，第二件选'+'甲乙'[k]+'，共 '+fmt(price/10)+' 元。'+(delta?'格中显示比最低价多出的金额。':'格中显示标价合计。')+(legal?(price===best?'达到最低价。':'多花 '+fmt((price-best)/10)+' 元。'):'不满足同店条件。'),
          z?'只比左上和右下两笔整单。标 × 的跨店组合不参加比较。':'无额外费用或优惠，可分别选低价。最低为 '+fmt(Math.min(...left)/10)+' ＋ '+fmt(Math.min(...right)/10)+' 元。'];
      },'两家店的购物方格');

    add(40,'拖动点阵边长，点整行或整列分组。把两条除法对照，完全相同的只留一条。',
      [R('每行',2,9,8,'个'),R('每列',2,9,8,'个'),C('分组',['按行分','按列分'])],(m,n,z)=>{
        const product=m*n,group=z?n:m,count=z?m:n;
        return [frame()+at(16,16,r(n,i=>r(m,j=>d(7+j*15,7+i*15,5,(z?j:i)%2?blue:teal)))+
          r(count,i=>tap(2,1-z,b(z?i*15:0,z?0:i*15,z?14:m*15-1,z?n*15-1:14,'transparent',5,i===0?ochre:muted,i===0?2:1))))+
          tag(253,23,m+' × '+n+' ＝ '+product,177,wheat)+r(2,i=>tap(2,i,tag(253,60+i*35,product+' ÷ '+(i?n:m)+' ＝ '+(i?m:n),177,z===i?mint:paper)))+
          T(253,136,m===n?'重合 · 只算一道':'不同 · 算两道',176,ink,16)+rail(0,m,2,9,176,23,181)+flip(2,z,z?'改按行分':'改按列分'),
          '每组 '+group+' 个，共 '+count+' 组。'+(m===n?'换方向后每组个数不变。':'换方向后除数和商会交换。'),
          m===n?'两个乘数相等，重复写不能算成两道。':'从同一个积出发，分别除以 '+m+' 和 '+n+' 得到两道不同除法。'];
      },'点阵里的两道除法会重合吗？');
    add(41,'拖动误算的商，先用乘法找出看反的数，再点数字卡调换十位和个位。最后用正确的数重算。',
      [R('误算的商',2,9,3),C('数字位置',['看反时','换回原位'])],(k,z)=>{
        const v=k*9,q=Math.floor(v/10),u=v%10,n=u*10+q;
        const a=z?u:q,c=z?q:u;
        return [frame()+tag(180,20,'误算的商 '+k+' × 除数 9 ＝ '+v,295,paper)+
          r(2,i=>tap(1,1-z,at(97+i*166,48,T(0,12,i?'个位':'十位',67)+b(-33,22,66,56,z===i?sky:wheat,8)+T(0,63,i?c:a,54,ink,32))))+
          tap(1,1-z,p('M144 89Q180 58 215 89L207 78M215 89L202 88M216 107Q180 138 144 107L151 117M144 107L159 108','none',teal,3))+
          T(180,149,(z?'正确 ':'误算 ')+(z?n:v)+' ÷ 9 ＝ '+(z?n/9:k),310,ink,17)+rail(0,k,2,9,176,23,180)+flip(1,z,z?'看误算':'调换数字'),
          '误读成 '+v+'。现在把 '+a+' 放在十位，把 '+c+' 放在个位，是 '+(10*a+c)+'。',
          '原被除数为 '+u+' 个十和 '+q+' 个一，合起来是 '+n+'。除以 9 得 '+n/9+'。'];
      },'把看反的被除数换回来');
    add(42,'点选蓝色表头换列。拖动每箱个数，再选择要遮住的一行，用同一列另外两格还原它。',
      [R('乙每箱',20,80,70,'个',10),R('乙箱数',2,7,3,'箱'),C('选列',['甲','乙'],1),C('空格',['每箱个数','箱数','积'],2)],(a,n,k,z)=>{
        const first=k?a:30,second=k?n:4,total=first*second,vals=[first,second,total];
        const op=[total+' ÷ '+second,total+' ÷ '+first,first+' × '+second][z];
        return [frame()+r(2,i=>tap(2,i,tag(109+75*i,20,'甲乙'[i]+'列',66,i===k?blue:sky,i===k?paper:ink)))+
          r(3,i=>tap(3,i,tag(39,55+34*i,['每箱','箱数','总数'][i],59,i===z?gold:paper))+
          r(2,j=>tap(2,j,tag(109+j*75,55+34*i,i===z&&j===k?'□':[j?a:30,j?n:4,j?a*n:120][i],66,j===k?(i===z?wheat:mint):paper))))+
          T(285,25,'甲乙'[k]+'列图示',110)+r(second,i=>b(237+i%4*28,47+42*Math.floor(i/4),23,35,wheat,4,ochre)+T(249+i%4*28,69+42*Math.floor(i/4),first,21,ink,13))+
          T(285,149,op+' ＝ '+vals[z],141,jade)+rail(0,a,20,80,177,23,169)+flip(2,k,k?'看甲列':'看乙列'),
          '乙列每箱 '+a+' 个，装 '+n+' 箱。当前在'+'甲乙'[k]+'列找'+['每箱个数','箱数','总数'][z]+'。',op+' ＝ '+vals[z]+'。用同一列验算，'+first+' × '+second+' ＝ '+total+'。'];
      },'找回同一列里的空格');
    add(43,'拖动价签上的非零数，点一处零试着去掉。比一比元、角、分和原价，判断能否这样简写。',
      [R('非零小数位',1,9,5),C('价签',['整十元','六元']),C('尝试',['保留','删较前的零','删最后的零'])],(n,k,z)=>{
        const raw=k?'6.0'+n+'0':'20.'+n+'0',cut=z===1?raw.indexOf('0'):z===2?raw.length-1:-1;
        const price=cut<0?raw:raw.slice(0,cut)+raw.slice(cut+1),value=Math.round(100*Number(price)),old=Math.round(100*Number(raw)),ok=value===old;
        return [frame()+tag(180,22,'原价 '+raw+' 元',240,paper)+yearGrid(70,73,5,46,i=>{
          const art=b(-18,-24,36,46,i===cut?rose:raw[i]==='0'?gold:sky,6)+T(0,9,raw[i],32,ink,24)+(i===cut?l(-15,17,14,-20,coral,3):'');
          return raw[i]==='0'?tap(2,cut===i?0:i===raw.length-1?2:1,art):art;
        })+tag(78,128,price+' 元',135,good(ok),ink,16)+
          r(3,i=>tag(187+i*61,128,[Math.floor(value/100),Math.floor(value/10)%10,value%10][i]+'元角分'[i],56,paper))+
          rail(0,n,1,9,177,22,173)+tap(2,z?0:2,tag(280,176,z?'还原价签':'删末尾零',124,navy,paper)),
          '试写 '+price+' 元，等于 '+value+' 分。'+(ok?'价格相同。':'与原来的 '+old+' 分不同。'),
          !z?'黄色格都写着零，位置不同，试着分别点掉。':ok?'小数末尾的零去掉，元、角、分都没变。':k?'角位的零去掉，原来表示分的数字移到了角位。':'个位的零去掉，原来表示几十元的数字移到了个位。'];
      },'电子价签上的零能否删除？');
    add(44,'点成绩栏切换记录单位。拖动丙的落点，观察相同长度怎样并在一档，再从远到近读。',
      [R('丙的成绩',100,170,140,'厘米',5),C('成绩单',['三人','四人']),C('显示',['原记录','厘米','米'])],(c,k,z)=>{
        const scores=k?[160,155,c,105]:[140,140,c],ranks=[...new Set(scores)].sort((a,b)=>b-a);
        const x=n=>141+(n-100)*2.3;
        return [frame()+T(221,16,'落点尺 · 厘米',198)+r(4,j=>l(x(100+20*j),32,x(100+20*j),149,muted,1,'4 3')+T(x(100+20*j),31,100+j*20,37,slate,11))+
          scores.map((v,i)=>{
            const y=47+30*i,rank=ranks.indexOf(v)+1,sv=fmt(v/100)+'米',orig=k?[sv,'1米55厘米',v+'厘米','1米5厘米'][i]:['1米40厘米','140厘米',sv][i];
            return tap(2,(z+1)%3,tag(63,y,'甲乙丙丁'[i]+' '+[orig,v+'厘米',sv][z],119,paper))+
              l(141,y,x(v),y,teal,5)+(i===2?drag(0,d(x(v),y,11,gold,ink),2.3):d(x(v),y,5,jade))+marker(331,y,rank,[jade,blue,plum,ochre][rank-1]);
          }).join('')+rail(0,c,100,170,176,24,177)+tag(285,176,ranks.length+' 档',106,wheat),
          '丙为 '+c+' 厘米。各档从远到近是 '+ranks.join('、')+' 厘米。'+(ranks.length>1?'第二档是 '+ranks[1]+' 厘米。':'没有第二档。'),
          '1 米等于 100 厘米。先在同一把尺上找落点，重合的记同一个号。'+(scores.length-ranks.length?'这里有并列。':'当前没有并列。')];
      },'落点重合只算一档');
    add(45,'向秤上加减砝码，点秤面切换单位。指针方向不变时，读数和单位分别怎样变？',
      [R('称量',0,10000,8000,'克',20),C('秤面单位',['千克','克']),C('参照物',['1 千克','980 克'])],(v,z,k)=>{
        const ref=k?980:1000,a=v*.024-120,u=z?1:1000,name=z?'克':'千克',diff=v-ref;
        return [frame()+d(94,83,74,paper,slate,3)+r(11,i=>at(94,83,l(0,-63,0,-68,ink,2),1,i*24-120))+
          tap(1,1-z,d(94,83,55,sky)+at(94,83,p('M-4 4L0-60L4 4Z',coral)+d(0,0,7,navy),1,a)+tag(94,113,fmt(v/u)+' '+name,108,paper))+
          T(94,149,'0 至 '+10000/u+' '+name,134,ink,12)+b(201,34,57,97,paper)+b(275,34,57,97,paper)+
          r(2,i=>{const h=(i?ref:v)*.0096;return b(201+i*74,131-h,57,h,i?orange:teal,2)+T(229+i*74,149,i?'参照':'秤上',61);})+
          tag(266,20,'参照 '+ref+' 克',151,wheat)+rail(0,v,0,10000,176,22,179)+flip(1,z,z?'读千克':'读克'),
          fmt(v/1000)+' 千克 ＝ '+v+' 克。与 '+ref+' 克相比，'+(diff?'称量物'+(diff>0?'重':'轻')+Math.abs(diff)+'克。':'一样重。'),
          '每大格表示 '+(z?'1000 克':'1 千克')+'。将两份质量都化成克，再用较大的数减较小的数。'];
      },'同一架秤上的两种单位');
    add(46,'每袋装 6 捆，每捆 10 片。拖动总捆数，点右侧切换单位，看一捆余量怎样变为十片。也可改每袋装量。',
      [R('总共',30,48,37,'捆'),R('每袋',6,8,6,'捆'),C('显示',['捆','片'])],(n,m,z)=>{
        const q=Math.floor(n/m),rem=n%m,u=z?10:1,unit=z?'片':'捆';
        return [frame()+tag(180,21,n*u+' ÷ '+m*u+' ＝ '+q+' 余 '+rem*u,270,paper,ink,16)+
          r(8,i=>at(13+42*i,47,b(0,0,35,78,i<q?mint:i===q&&rem?wheat:paper,5,i<q?jade:muted)+
            r(m,j=>{const active=i*m+j<n,y=69-j*9;return b(4,y,27,6,active?(i<q?teal:orange):muted,2)+(z&&active?r(9,h=>l(6.7+h*2.7,y,6.7+h*2.7,y+6,paper,.7)):'')})))+
          T(180,147,'装满 '+q+' 袋 · 余 '+rem*u+' '+unit,310)+rail(0,n,30,48,176,22,175)+flip(2,z,z?'改看捆数':'拆成片数'),
          '每袋 '+m*u+' '+unit+'，总量 '+n*u+' '+unit+'，余 '+rem*u+' '+unit+'。',
          '商一直是 '+q+'。余量从捆改成片时也要乘 10，'+rem+' 捆为 '+rem*10+' 片。'];
      },'拆开最后几捆看余数');
    add(47,'表上每格表示一包。拖动领取的份数，核对“已领＋留下”能否还原起始数。注意未发完时还可继续分。',
      [R('已领份数',0,13,13,'份'),C('登记',['94 包，每份 7 包','56 包，每份 8 包']),C('余量写法',['直接抄包数','还原张数'])],(n,z,k)=>{
        const total=z?56:94,size=z?8:7,unit=z?100:10,max=Math.floor(total/size),left=total-n*size,logged=k?left*unit:left,sum=n*size*unit+logged;
        return [frame()+tag(180,21,'1 包 ＝ '+unit+' 张 · 登记 '+total+' 包',296,paper)+
          r(total,i=>b(15+(i%24)*13.8,46+Math.floor(i/24)*14,11,10,i<n*size?[teal,blue][Math.floor(i/size)%2]:gold,2))+
          T(180,119,left<0?'超过库存 '+(-left)+' 包':n+' × '+size*unit+' ＋ '+logged+' ＝ '+sum+' 张',327,ink,17)+
          tag(180,143,left<0?'最多分 '+max+' 份':'原有 '+total*unit+' 张 · '+(sum===total*unit?'吻合':'差 '+(total*unit-sum)+' 张'),272,good(left>=0&&sum===total*unit))+
          rail(0,n,0,13,176,23,179)+flip(2,k,k?'抄包数':'还原张数'),
          left<0?'试领 '+n+' 份，需要 '+(n*size-total)+' 包额外库存，无法照此发放。':'领走 '+n*size*unit+' 张，还剩 '+left+' 包。按选中写法记 '+logged+' 张。',
          left<0?'每份 '+size+' 包，先把份数减到 '+max+' 以内。':left+' 包是 '+left*unit+' 张。'+(left>=size?'还有完整份可分，余量还不是除法的最终余数。':n+' × '+size*unit+' ＋ '+left*unit+' ＝ '+total*unit+'。')];
      },'把库存表按原单位验回去');

    add(48,'把天平两边同样重的空盒拿走，再拖动豆子的质量。天平低的一边更重，差值会跟盒重走吗？',
      [R('左盘豆子',16,40,26,'克'),R('右盘豆子',16,40,22,'克'),R('每只盒重',5,30,15,'克'),C('比较',['带盒','去盒'])],(a,c,w,k)=>{
        const extra=k?0:w,diff=a-c,tilt=diff*.75;
        return [frame()+p('M147 145L180 57L213 145Z',navy)+b(130,140,100,9,teal)+l(70,58+tilt,290,58-tilt,ink,6)+d(180,58,8,gold,ink,2)+
          [a,c].map((n,i)=>at(70+220*i,58+(i?-tilt:tilt),
            tap(3,1-k,tag(0,-27,(k?'':w+'＋')+n+' 克',110,k?mint:wheat)+l(0,1,-41,68,slate,1.5)+l(0,1,41,68,slate,1.5)+b(-45,66,90,6,slate)+
            (k?'':b(-34,37,68,28,wheat,4,ochre))+r(n,h=>d(-27+6*(h%10),62-Math.floor(h/10)*6,2.8,jade))))).join('')+
          tag(180,114,diff?(diff>0?'左':'右')+'重 '+Math.abs(diff)+' 克':'平衡',103,paper)+rail(0,a,16,40,177,22,172)+flip(3,k,k?'放回空盒':'同时去盒'),
          '每只空盒 '+w+' 克，现左盘 '+(a+extra)+' 克，右盘 '+(c+extra)+' 克。'+(diff?'相差 '+Math.abs(diff)+' 克。':'一样重。'),
          '两边同时去掉 '+w+' 克，差值不变。直接比较豆子，'+Math.max(a,c)+' − '+Math.min(a,c)+' ＝ '+Math.abs(diff)+' 克。'];
      },'两只等重的盒子');
    const bar=(x,y,w,u,v,mode,show=true)=>{
      const mid=w*u/(u+v),val=(k,n)=>k===mode&&!show?'□':fmt(n);
      return b(x,y,w,29,mode===0?wheat:sky,6)+T(x+w/2,y+19,val(0,u+v),w-8)+b(x,y+34,mid-1,31,mode===1?wheat:mint,5)+
        b(x+mid+1,y+34,w-mid-1,31,rose,5)+T(x+mid/2,y+55,val(1,u),mid-6)+T(x+(w+mid)/2,y+55,fmt(v),w-mid-6);
    };
    add(49,'先读表头。点一个黄色空格或另一列表头切换所求，拖动差，看看拼合图和算式怎样联动。',
      [R('差',150,420,174),C('空在哪一栏',['被减数','减数']),C('减数',['286','327']),C('填表',['留空','填回'])],(v,k,j,z)=>{
        const u=j?327:286,sum=u+v,exp=k?sum+' − '+v+' ＝ '+u:u+' ＋ '+v+' ＝ '+sum;
        return [frame()+r(3,i=>{const x=66+114*i,el=tag(x,20,['被减数','减数','差'][i],107,i===k?gold:sky)+tag(x,54,i===k&&!z?'□':[sum,u,v][i],107,i===k?wheat:paper,ink,17);return i===k?tap(3,1-z,el):i===2?el:tap(1,i,el)})+
          bar(22,78,316,u,v,k,z)+rail(0,v,150,420,176,21,131)+tag(263,176,exp,179,mint),
          '表格中'+(k?'减数':'被减数')+'一栏待核对。'+exp+'。'+(z?'已经填回。':'黄色格暂留空。'),
          (k?'被减数减去差，就是减数。':'减数加上差，就是被减数。')+'代回去，'+sum+' − '+u+' ＝ '+v+'。'];
      },'用表头找回被盖住的数');
    add(50,'让同一个数换到方框左边或右边。拖动差，沿数轴从差出发，看看应该补的是起点还是退回的步长。',
      [R('差',40,120,86),C('已知数',['47','240']),C('方框',['被减数','减数'])],(v,j,k)=>{
        const c=j?240:47,valid=k?c>=v:true,u=k?c-v:c,total=k?c:c+v,end=Math.max(total,v),x=n=>24+300*n/end,x1=x(v),x2=x(total);
        return [frame()+tag(180,24,(k?c+' − □':'□ − '+c)+' ＝ '+v,240,wheat,ink,18)+
          l(24,94,330,94,slate,2)+l(x1,56,x1,107,blue,2,'4 3')+l(x2,56,x2,107,jade,2,'4 3')+
          l(x2,67,x1,67,valid?teal:coral,6)+(Math.abs(x2-x1)>13?at(x1,67,p('M0 0L12 7V-7Z',valid?teal:coral),1,valid?0:180):'')+
          drag(0,d(x1,94,10,blue,ink),300/end)+T(x1,122,v,44,blue)+T(x2,53,total,50,jade)+
          T(180,147,valid?'从 '+total+' 退 '+u+'，到 '+v:'差比被减数大 · 本题不取负数',316,valid?ink:coral,15)+rail(0,v,40,120,177,22,170)+flip(2,k,k?'改求被减数':'改求减数'),
          valid?'起点 '+total+'，退回 '+u+'，差 '+v+'。':'若只填非负数，'+c+' 减去一个数不能得到更大的 '+v+'。',
          !valid?'减小差或换一个较大的已知数。':k?'用起点减差求步长，'+c+' − '+v+' ＝ '+u+'。':'由差和步长还原起点，'+v+' ＋ '+c+' ＝ '+total+'。'];
      },'数轴上的起点和退回步长');
    add(51,'拖动剪切标记改变领走的长度，剩下的布先保持不变。轮流遮住原长或领用数，用另一种运算核对。',
      [R('领走',1,6,2.7,'米',.1),R('剩下',2,5,4.6,'米',.1),C('遮住',['原长','领用数']),C('核验',['盖住','揭开'])],(u,v,k,z)=>{
        const total=clean(u+v),x=34+26*u,y=x+26*v;
        return [frame()+d(30,74,25,plum)+d(30,74,12,ivory)+b(32,57,y-32,34,plum,1)+b(x,57,y-x,34,grass,1)+
          r(Math.floor(total)+1,i=>l(34+26*i,88,34+26*i,80,paper,1.6))+l(34,37,y,37,slate,1.5)+l(34,33,34,47,slate)+l(y,33,y,47,slate)+
          T((34+y)/2,27,(k||z?fmt(total):'□')+' 米',160,ink,16)+drag(0,l(x,42,x,102,gold,4)+at(x,41,p('M-9 0L0 9L9 0Z',gold)),26)+
          tag(84,125,'领走 '+(k&&!z?'□':fmt(u))+' 米',144,lilac)+tag(249,125,'剩下 '+fmt(v)+' 米',152,mint)+rail(0,u,1,6,176,22,179)+flip(3,z,z?'盖回去':'揭开核对'),
          (k?'原长 '+fmt(total)+' 米，求领走的部分。':'已领走 '+fmt(u)+' 米，求整条原长。')+'剩下 '+fmt(v)+' 米。'+(z?'已揭开。':''),
          (k?fmt(total)+' − '+fmt(v)+' ＝ '+fmt(u):fmt(u)+' ＋ '+fmt(v)+' ＝ '+fmt(total))+' 米。领走的与留下的合起来是整条。'];
      },'彩带领用单上的两种空格');
    const time=(h,m)=>String(h).padStart(2,'0')+':'+String(m).padStart(2,'0');
    const dial=(h,m,angle,index,lo,hi)=>{
      const hr=h%12*30+m/2,min=m*6,rad=a=>Math.PI*a/180,pt=(a,q)=>[q*Math.sin(rad(a)),-q*Math.cos(rad(a))];
      const delta=(min-hr+360)%360,dif=Math.min(delta,360-delta),arc='M0 0L'+pt(hr,34).join(' ')+'A34 34 0 0 '+(delta<=180?1:0)+' '+pt(min,34).join(' ')+'Z';
      return at(94,81,d(0,0,74,paper,ink,2)+r(60,i=>l(...pt(6*i,i%5?68:65),...pt(6*i,71),i%5?muted:ink,1.4))+
        r(12,i=>{const [x,y]=pt(i*30,53),text=T(x,y+5,i||12,27);return (i||12)>=lo&&(i||12)<=hi?tap(index,i||12,d(x,y,12,(i||12)===(h%12||12)?wheat:'transparent')+text):text})+
        (angle&&dif?p(arc,'#ffcf7590',ochre):'')+l(0,0,...pt(hr,37),jade,5)+l(0,0,...pt(min,43),coral,3)+d(0,0,5,ink));
    };
    add(52,'点钟面上的 6、7、8、9，切换早晚活动。分针回到 12 时，哪条记录符合小朋友的一天？',
      [R('钟面整时',6,9,7,'时'),C('活动',['早晨','晚上'])],(h,k)=>{
        const name=(k?['吃晚饭','整理书包','读故事','准备睡觉']:['晨练','起床','进校','上课'])[h-6],n=h+12*k;
        return [frame()+dial(h,0,0,0,6,9)+tap(1,1-k,b(186,12,164,113,k?navy:sky,9)+d(316,36,15,gold)+(k?d(322,31,13,navy):'')+
          b(196,86,144,29,grass)+b(207,58,42,37,ivory)+p('M200 59L228 34L256 59Z',coral)+b(222,74,13,21,ochre,2)+person(277,105,orange,1.2)+
          T(267,145,(k?'晚上':h>8?'上午':'早晨')+h+' 时 · '+name,172))+rail(0,h,6,9,177,23,174)+flip(1,k,k?'看早晨':'看晚上'),
          '记录为 '+time(n,0)+'。'+name+'是这份活动表里的'+(k?'晚间':'早间')+'安排。',
          '早间和晚间的 '+h+' 时相差 12 小时，钟面相同。记下早晚，就能区分 '+time(h,0)+' 和 '+time(h+12,0)+'。'];
      },'一天中出现两次的钟面');
    add(53,'拖动钟面时数和分钟，切换前半天、后半天与日期。先试 12 点，再看从当天零时经过多久。',
      [R('钟面时数',1,12,4,'时'),R('分钟',0,55,20,'分',5),C('半天',['前半天','后半天'],1),C('日期',['当天','次日'])],(h,m,k,z)=>{
        const hr=h%12+12*k,period=hr===0?(m?'凌晨':'午夜'):hr<6?'凌晨':hr<12?'上午':hr===12?'中午':hr<18?'下午':'晚上';
        return [frame()+dial(h,m,0,0,1,12)+tag(267,26,(z?'次日':'当天')+' · '+period,162,wheat)+T(267,67,time(hr,m),153,ink,27)+
          l(194,98,342,98,muted,6)+l(194,98,194+148*(hr+m/60)/24,98,teal,6)+r(3,i=>T(194+i*74,122,12*i+'时',36,slate,12))+
          tap(3,1-z,T(267,148,'经过 '+(hr+z*24)+' 时 '+m+' 分',166))+rail(0,h,1,12,176,23,174)+flip(2,k,k?'看前半天':'看后半天'),
          (z?'次日':'当天')+period+h+' 时 '+m+' 分，写成 '+time(hr,m)+'。从当天 0 时起过了 '+(hr+z*24)+' 时 '+m+' 分。',
          (h===12?'钟面 12 在前半天记 0 时，在后半天记 12 时。':k?'后半天将 '+h+' 加 12，分钟不变。':'前半天的小时数不加 12。')+'跨到次日还要把日期记清。'];
      },'在一天的时间线上换记法');
    add(54,'拖动小时和分钟，观察两针间较小的角。点右边的两种时刻，比较相隔十二小时的针位。',
      [R('钟面小时',1,12,9,'时'),R('分针',0,55,0,'分',5),C('时刻',['前半天','后半天'])],(h,m,k)=>{
        const hr=h%12*30+m/2,min=m*6,delta=Math.abs(min-hr),deg=Math.min(delta,360-delta),name=!deg?'重合':deg<90?'锐角':deg===90?'直角':deg<180?'钝角':'平角';
        return [frame()+dial(h,m,1,0,1,12)+r(2,i=>tap(2,i,tag(265,28+38*i,time(h%12+12*i,m),145,i===k?gold:paper,ink,18)))+
          tag(265,108,fmt(deg)+'° · '+name,150,mint,ink,18)+T(265,145,'相隔 12 小时',143)+rail(0,h,1,12,177,23,179)+flip(2,k,'换另一次'),
          time(h%12+12*k,m)+'，两针较小夹角 '+fmt(deg)+'°。再过 12 小时，两针回到同样的位置。',
          '从 12 顺时针看，时针转 '+fmt(hr)+'°，分针转 '+min+'°。'+(delta>180?'相差 '+fmt(delta)+'°，用 360° 减去它。':'两者相差 '+fmt(delta)+'°，不超过 180°。')];
      },'相隔十二小时的夹角');

    add(55,'在月历上比较两种安排。拖动间隔天数，点日期改变起点；格子从当月 1 日连续排，第一格不算已经过了一天。',
      [R('每隔',18,31,30,'天'),R('起始日',1,20,1,'日'),C('起始月',['1 月','平年 2 月','闰年 2 月','4 月'])],(span,start,k)=>{
        const month=[1,2,2,4][k],days=[31,28,29,30][k],date=n=>(n>days?month+1:month)+'月'+(n>days?n-days:n)+'日',a=days+start,c=start+span;
        return [frame()+tag(59,21,'起 '+date(start),106,sky)+tag(173,21,'按月 '+date(a),114,mint)+tag(292,21,'间隔 '+date(c),115,wheat)+
          r(52,i=>{const n=i+1,x=21+(i%13)*26,y=54+26*Math.floor(i/13),q=n===a&&n===c;
            const el=b(x-11,y-12,23,23,n===start?blue:q?plum:n===a?teal:n===c?gold:n<=days?paper:lilac,4,n>start&&n<c?ochre:muted,.8)+T(x,y+4,n<=days?n:n-days,22,n===start||n===a?paper:ink,12);
            return n<=20?tap(1,n,el):el;})+rail(0,span,18,31,176,23,180)+tag(281,176,a===c?'紫格 · 同日':'差 '+Math.abs(a-c)+' 天',120,good(a===c)),
          '当月 '+days+' 天。按月到 '+date(a)+'，过 '+span+' 天到 '+date(c)+'。'+(a===c?'本次重合。':'两次安排不同。'),
          '起始日记为经过 0 天。到下月同一日要过 '+days+' 天。'+(span===days?'同日是因为本月长度刚好相同。':'固定天数与这个月的长度不同。')];
      },'按月和按天安排，哪天碰头？');
    add(56,'点一个活动，先读图上的开始和结束记录。拖动记录数，再选单位，比较你填写的时长与实际经过时间。',
      [R('记录数',1,30,10),C('活动',['短跑','拍手','故事会']),C('填写单位',['秒','分','时'])],(n,j,k)=>{
        const actual=[10,2,1800][j],sec=n*[1,60,3600][k],unit='秒分时'[k],w=298/Math.max(actual,sec);
        const a=j===2?'14:00':'0 秒',c=j===2?'14:30':actual+' 秒';
        const pic=j===2?book(146,9,blue,'故事',62,34):j===0?person(175,45,teal,.9)+l(123,47,235,47,ochre,2):r(3,i=>at(131+i*48,27,p('M0 12L-10-6Q-10-11-5-9L0-2L2-14Q6-18 7-10L10-1L16-6Q22-7 17 4L10 13Z',wheat,ochre)));
        return [frame()+pic+tag(59,28,a,90,paper)+tag(301,28,c,91,paper)+
          r(2,i=>{const v=i?sec:actual;return T(180,72+i*51,(i?'填写 '+n+unit+' ＝ ':'实际时长 ')+v+' 秒',306)+b(31,78+i*51,298,13,muted)+
            b(31,78+i*51,v*w,13,i?(sec===actual?jade:orange):blue);})+rail(0,n,1,30,176,23,163)+tap(2,(k+1)%3,tag(275,176,'换单位 · '+unit,126,navy,paper)),
          ['50 米短跑','拍三下手','故事会'][j]+'的记录是 '+(j===2?'下午 2 时到 2 时 30 分':a+' 到 '+c)+'。填 '+n+unit+(actual===sec?'相符。':sec>actual?'太长。':'太短。'),
          j===2?'相差 30 分钟，即 1800 秒。海报写 30 分更方便读。':'短动作以秒计。这次用时 '+actual+' 秒，一分钟有 60 秒。'];
      },'按活动记录选择计时单位');
    add(57,'看一周的八次练习。点选一道题看竖式，拖动周五漏进位次数。找出出错的一步，再给下次定个可数的目标。',
      [R('周五漏进位',0,8,1,'次'),R('看第几道',1,8,1,'题'),C('记录',['周一','周五'],1),C('复算',['看记录','补上进位'])],(n,q,k,z)=>{
        const miss=q<=(k?n:3),a=27+q*10%60,bv=18,u=a+bv,record=u-(miss&&!z?10:0);
        return [frame()+r(2,i=>tap(2,i,tag(113,22+i*65,(i?'周五 ':'周一 ')+(i?n:3)+' 次',181,k===i?sky:paper))+
          r(8,j=>tap(1,j+1,at(21+j*26,52+i*65,b(-11,-13,22,26,j<(i?n:3)?rose:mint,5,j+1===q?ink:'none',1.7)+T(0,5,j<(i?n:3)?'漏':'✓',21,ink,13)))))+
          b(235,8,116,143,paper,7)+T(293,26,'第 '+q+' 题',92)+
          [a,bv,record].map((v,i)=>r(2,j=>T(290+34*j,[53,78,141][i],String(v)[j],30,i===2&&v!==u&&j===0?coral:ink,19))).join('')+
          T(256,78,'＋',20)+l(245,111,340,111,ink)+d(290,94,12,miss&&!z?rose:wheat)+T(290,99,miss&&!z?'?':'1',20,ink,13)+
          T(114,149,'周五'+(n===3?'次数相同':n<3?'少漏 '+(3-n)+' 次':'多漏 '+(n-3)+' 次'),206)+rail(0,n,0,8,177,23,164)+flip(3,z,z?'看原记录':'补上进位'),
          (k?'周五':'周一')+'第 '+q+' 题，'+a+' ＋ '+bv+'，'+(miss?(z?'已补进位，算得 ':'原来漏进位，写了 '):'记录正确，算得 ')+record+'。',
          '个位 7 ＋ 8 得 15，写 5，向十位进 1，结果是 '+u+'。下次仍做 8 题，逐题检查进位，再比较漏写次数。'];
      },'从练习记录定位漏掉的进位');
    add(64,'点情境切换问题。拖动总金额或果汁量，对比记录均值、全部装下和只算满瓶。最后用乘法检查。',
      [R('总额',850,862,854,'分'),R('果汁',4500,6000,5200,'毫升',25),C('要求',['均值到分','全部装下','只算满瓶'])],(n,u,k)=>{
        const avg=n/400,record=Math.round(n/4),full=Math.floor(u/750),all=Math.ceil(u/750),left=u%750,ct=k===1?all:full;
        const art=k===0?r(4,i=>at(50+i*86,84,person(0,0,i%2?blue:teal,1.05)+tag(0,21,fmt(record/100)+'元',79,wheat)))+
          T(180,143,'4 × '+fmt(record/100)+' ＝ '+fmt(record*4/100)+' 元',309,ink,16):
          r(8,i=>{const h=54*Math.min(1,Math.max(0,(u-i*750)/750));return at(29+i*43,51,b(-10,-7,20,12,sky,3,blue)+b(-16,2,32,62,paper,5,i<ct?jade:muted,2)+b(-12,60-h,24,h,i<ct?gold:rose,3))})+
          T(180,143,'整瓶 '+full+' · 余 '+left+' 毫升 · '+(k===1?'需 ':'计 ')+ct+' 瓶',330);
        return [frame()+tap(2,(k+1)%3,tag(123,20,k===0?fmt(n/100)+' 元 ÷ 4 ＝ '+fmt(avg)+' 元':fmt(u/1000)+' 升 ÷ 每瓶 0.75 升',225,sky,ink,15)+tag(295,20,k===0?'果汁 '+fmt(u/1000)+' L':'总额 '+fmt(n/100)+' 元',105,wheat,ink,12))+art+
          (k===0?rail(0,n,850,862,176,21,179):rail(1,u,4500,6000,176,21,179))+
          tap(2,(k+1)%3,tag(282,176,['均值到分','全部装下','只算满瓶'][k],128,navy,paper)),
          '总额 '+n+' 分，果汁 '+u+' 毫升。'+(k===0?'均值记 '+fmt(record/100)+' 元。':k===1?'装完需 '+ct+' 瓶。':'只能装满 '+ct+' 瓶。'),
          !k?'均摊按四舍五入记到分。四次记录合计与总额相差 '+Math.abs(record*4-n)+' 分。统计值不一定能当结算数。':
            full+' × 750 ＋ '+left+' ＝ '+u+' 毫升。'+(left?(k===1?'余量还需要一瓶。':'剩下的不够再装满一瓶。'):'刚好整除，两种规则相同。')];
      },'按用途决定小数商怎样取舍');
    add(65,'点书签选一本，再拖动它的插入位置。观察哪里还有倒序，第二套先比首字母，同为 S 时接着比下一个字母。',
      [R('插入顺位',1,4,1),C('选原书架第几本',['一','二','三','四']),C('换书架',['春风等','水滴等'])],(pos,j,k)=>{
        const names=k?['水滴','森林','小路','月光']:['春风','白云','山谷','月光'],letters=k?['SHUI','SEN','XIAO','YUE']:['C','B','S','Y'];
        const ids=[0,1,2,3];ids.splice(j,1);ids.splice(pos-1,0,j);
        const bad=ids.findIndex((id,i)=>i>0&&letters[ids[i-1]]>letters[id]),order=[0,1,2,3].sort((u,v)=>letters[u].localeCompare(letters[v]));
        return [frame()+yearGrid(49,21,4,87,i=>tap(1,i,tag(0,0,names[i],76,i===j?gold:paper)))+
          ids.map((id,i)=>at(49+87*i,49,(id===j?drag(0,book(-34,0,teal,names[id],66,63),87):tap(0,i+1,book(-34,0,blue,names[id],66,63)))+
            T(0,88,letters[id],72,ink,16)+(bad===i?marker(-43,26,'!',coral):''))).join('')+rail(0,pos,1,4,177,22,179)+flip(2,k,'换书架'),
          '原第 '+(j+1)+' 本《'+names[j]+'》插到第 '+pos+' 位，依次为 '+ids.map(i=>letters[i]).join('、')+'。'+(bad<0?'顺序正确。':'红色标记两边顺序颠倒了。'),
          (k?'SEN 的 E 在 SHUI 的 H 前面，S 组之后是 X。':'B 在 C 前面。')+'正确次序为 '+order.map(i=>names[i]).join('、')+'。'];
      },'把书签插回音序书架');
    const permute=digits=>digits.length?digits.flatMap(v=>permute(digits.filter(x=>x!==v)).map(s=>String(v)+s)):[''];
    const candidates=[[0,1,5,6,8],[1,3,6,7,9]].map(a=>permute(a).filter(s=>s[0]!=='0').map(Number).sort((a,c)=>a-c));
    add(66,'先排五位数，再按万位四舍五入筛选。拖动候选顺位，点“筛选”比较满足要求的两端，看看进位发生在哪里。',
      [R('候选位置',0,100,69,'%'),C('卡片组',['约 8 万','约 7 万']),C('范围',['所有排法','只看符合']),C('目标',['最大','最小'])],(v,k,z,m)=>{
        const all=candidates[k],target=8-k,ok=all.filter(n=>Math.round(n/10000)===target),items=z?ok:all,index=Math.round(v*(items.length-1)/100);
        const n=items[index],match=Math.round(n/10000)===target,optimal=m?ok[0]:ok.at(-1),u=String(n),name=m?'最小':'最大';
        return [frame()+T(180,22,'第 '+(index+1)+' / '+items.length+' 种 · 求'+name+' · 约 '+target+' 万',323)+
          drag(0,yearGrid(47,61,5,66,i=>b(-26,-23,52,46,i===1?gold:paper,7,slate)+T(0,9,u[i],47,ink,24)),2.6)+
          tag(181,108,'千位 '+u[1]+' → 约 '+Math.round(n/10000)+' 万',295,good(match))+
          T(180,145,'符合 '+ok.length+' 种 · '+(n===optimal?'达到目标':match?'仍可调整':'本次不符')+' · '+v+'%',320)+
          rail(0,v,0,100,176,22,178)+flip(2,z,z?'看全部':'筛选'),
          n+' 四舍五入到万位约 '+Math.round(n/10000)+' 万。'+(match?'在要求范围内。':'不在要求范围内。')+'目标是'+name+'。',
          '万位近似数为 '+target+' 万，原数在 '+(target*10000-5000)+' 到 '+(target*10000+4999)+' 之间。每卡用一次，'+name+'是 '+optimal+'。'];
      },'数字卡片的近似值筛选器');
    add(67,'拖动末端的结果，点一步一步退回。交换操作次序后，倒推时先撤销哪种运算？最后把原数送回正向算式。',
      [R('结果变化',-6,6,0,'组'),C('原步骤',['加 7 再乘 4','乘 6 再减 14']),C('查看',['原式','退一步','退两步','验算'],1)],(v,k,z)=>{
        const end=k?58+6*v:68+4*v,mid=k?end+14:end/4,x=k?mid/6:mid-7,back=z===1||z===2;
        const ops=k?['× 6','− 14','÷ 6','＋ 14']:['＋ 7','× 4','− 7','÷ 4'];
        return [frame()+T(180,25,['从结果倒推','先撤销最后一步','再撤销第一步','正向代回'][z],300,ink,16)+
          r(2,i=>at(112+i*136,78,T(0,-22,ops[i+(back?2:0)],70,i===2-z?coral:ink,16)+at(0,0,l(-30,0,30,0,jade,3)+p('M20-7L30 0L20 7Z',jade),1,back?180:0)))+
          [x,mid,end].map((a,i)=>tap(2,2-i,tag(44+136*i,78,i+z<2?'?':a,73,i===2-z?wheat:paper,ink,18))).join('')+
          T(180,130,[k?'□ × 6 − 14':'(□ ＋ 7) × 4',end+' '+ops[3]+' ＝ '+mid,mid+' '+ops[2]+' ＝ '+x,k?x+' × 6 − 14 ＝ '+end:'('+x+' ＋ 7) × 4 ＝ '+end][z],313,ink,16)+
          rail(0,v,-6,6,176,23,175)+tap(2,(z+1)%4,tag(286,176,z===3?'再倒推':'下一步',108,navy,paper)),
          '结果是 '+end+'。'+['按原步骤先找到最后的运算。','先用 '+ops[3]+'，得 '+mid+'。','再用 '+ops[2]+'，得 '+x+'。','把 '+x+' 代回，确实得到 '+end+'。'][z],
          '原顺序为 '+ops[0]+'、'+ops[1]+'，逆向依次 '+ops[3]+'、'+ops[2]+'。过程为 '+end+' → '+mid+' → '+x+'。'];
      },'倒着走两步，再正向检验');
    add(68,'拖动乘数，再切换末项是乘法还是除法。点过程节点观察每一步，先判断除数是否为零，再讨论结果。',
      [R('第二个因数',-3,3,0),C('最后一步',['÷ 11','÷ 0','× 0']),C('进度',['第一步','第二步','第三步'],2)],(n,k,z)=>{
        const val=v=>v<0?'('+fmt(v)+')':String(v),first=-37*n,second=first*(-9),op=['÷ 11','÷ 0','× 0'][k],value=k===1?'无意义':k===2||!n?'0':second%11===0?fmt(second/11):fmt(second)+'/11';
        const ops=['× '+val(n),'× (−9)',op],values=[fmt(first),fmt(second),value],inc=['(−37)',val(first),val(second)];
        return [frame()+tag(180,24,'(−37) × '+val(n)+' × (−9) '+op,324,k===1?rose:sky,ink,16)+
          r(3,i=>tap(2,i,at(64+i*115,82,b(-52,-29,104,67,i===z?wheat:paper,7,i===2&&k===1?coral:muted,2)+T(0,-8,ops[i],96)+T(0,22,i<=z?values[i]:'…',94,i===2&&k===1?coral:ink,17))))+
          T(180,147,inc[z]+' '+ops[z]+(z===2&&k===1?' 没有意义':' ＝ '+values[z]),329)+rail(0,n,-3,3,176,22,167)+tap(1,(k+1)%3,tag(279,176,'换最后一步',126,navy,paper)),
          '第 '+(z+1)+' 步，'+inc[z]+' '+ops[z]+'。'+(k===1?'全式含有零除数。':'全式结果为 '+value+'。'),
          k===1?'零作除数没有意义，即使被除数也是零也不例外。':k===2||!n?'零是乘数，所有除法均合法，结果为 0。':'这里没有零因数，最后的除数 11 也不为零。保留分数能避免近似误差。'];
      },'零在乘号后还是除号后？');
  }

  add(58,'拖动两块板的边长，试着让交叉乘积相等。点上方的比例式换一种排列。',[R('比例第二项',5,16,14),R('比例第三项',4,12,7),C('排列',['原位置','交换后两项'])],(v,h,k)=>{
    const a=6,c=k?12:h,z=k?h:12,L=a*z,B=v*c;
    const plate=(x,w,tall,col)=>at(x,0,b(0,128-tall*7,w*7,tall*7,col,1,ink)+
       r(w-1,n=>l(7+n*7,128-tall*7,7+n*7,128,paper,.8))+r(tall-1,n=>l(0,121-n*7,w*7,121-n*7,paper,.8))+
       T(w*3.5,146,w,48)+T(-12,130-tall*3.5,tall,24));
    return [frame()+tap(2,1-k,tag(180,19,a+' ∶ '+v+(L===B?' ＝ ':' ≠ ')+c+' ∶ '+z,260,good(L===B)))+
      plate(47,a,z,teal)+plate(203,v,c,gold)+T(139,91,L,64,ink,19)+
      T(334,91,B,43,ink,18)+rail(0,v,5,16,176,23,128)+rail(1,h,4,12,176,205,128),
      '外项积 '+a+'×'+z+'＝'+L+'，内项积 '+v+'×'+c+'＝'+B+'。',
      L===B?'内外项乘积相同，四个正数按当前次序组成比例。':'内外项乘积不同。把第二项调到 12、第三项调到 6，试试原位置。'];
  });
  add(59,'先把分数约到最简，再把分母逐层拆开。试把分子变成公因数的倍数，看多出来的质因数能否约掉。',[R('分子',1,12,7),C('分母',['40','42','48','50']),C('显示',['原分数','约到最简'],1)],(n,k,u)=>{
    const den=[40,42,48,50][k],g=gcd(n,den),D=den/g;
    const split=x=>{const out=[];for(let j=2;j<=x;j++)while(x%j===0){out.push(j);x/=j}return out};
    const list=split(u?D:den),primes=split(D),finite=primes.every(h=>h===2||h===5);
    const power=Math.max(...[2,5].map(h=>primes.filter(q=>q===h).length));
    return [frame()+T(180,23,'分母分解　'+(u?'最简':'原式'),330)+
      tap(2,1-u,tag(54,75,(u?n/g:n)+' / '+(u?D:den),90,sky))+
      list.map((h,j)=>at(127+(j%5)*49,57+Math.floor(j/5)*40,d(0,0,18,h===2||h===5?mint:rose,slate)+T(0,5,h,34))).join('')+
      tag(180,139,finite?'最简分母 × '+10**power/D+' ＝ '+10**power:'最简分母有其他质因数',283,good(finite))+rail(0,n,1,12),
      '约去公因数 '+g+'，最简分母为 '+D+'，'+(finite?'能化成有限小数。':'不能化成有限小数。'),
      '先约分，再看分母。最简分母只含 2 或 5 这两种质因数中的一种或两种时，才能补成 10 的幂。'];
  });
  add(60,'目标和是 31。拖动补数，看看点阵能否恰好排成不止一行一列的长方形。',[R('补入',1,20,12),C('已选',['7 和 11','5 和 11','7 和 13']),R('试排每行',2,5,3)],(n,k,w)=>{
    const [a,c]=[[7,11],[5,11],[7,13]][k],sum=a+c+n,divisors=Array.from({length:n},(_,j)=>j+1).filter(v=>n%v===0),prime=divisors.length===2;
    return [frame()+T(180,24,a+'＋'+c+'＋'+n+' ＝ '+sum,330,ink,19)+
      r(n,j=>d(33+j%w*25,41+Math.floor(j/w)*12,5,j<n-n%w?teal:orange))+
      tag(251,53,'差 '+fmt(31-sum),173,good(sum===31))+tag(251,91,prime?'是质数':'不是质数',173,good(prime))+
      T(251,123,'因数 '+divisors.join('、'),193)+rail(0,n,1,20,177,22,158)+rail(2,w,2,5,177,222,112),
      '一行 '+w+' 个，能排 '+Math.floor(n/w)+' 整行，剩 '+n%w+' 个。'+(prime&&sum===31?'两项都满足。':'同时核对和与质数条件。'),
      '差为 '+(31-a-c)+'。只有两个正因数的正整数才是质数。1 只有一个正因数。'];
  });
  add(61,'把一个实数与整数相加，反过来用差找回它。点选一个猜想，看看有没有矛盾。',[C('原数',['π','√2','√9']),R('加整数',-4,5,4),C('猜想',['和为有理数','和为无理数'])],(j,u,k)=>{
    const name=['π','√2','√9'][j],real=[Math.PI,Math.SQRT2,3][j],hit=k===(j===2?0:1);
    const x=115+23*real,end=x+23*u;
    return [frame()+tag(180,21,name+sign(u)+'＝q',186)+l(18,97,338,97,slate,2)+
      r(14,h=>T(23+h*23,114,fmt(h-4),23,slate,12))+
      p('M'+x+' 85 Q'+(x+end)/2+' 24 '+end+' 85','none',blue,3)+d(x,96,6,teal)+d(end,82,6,orange)+T(x,74,name,50)+
      T(end,57,'q',22,coral)+tap(2,1-k,tag(180,140,'q'+sign(-u)+'＝'+name+'　'+(hit?'一致':'矛盾'),254,good(hit)))+rail(1,u,-4,5),
      '若 q 为'+(k?'无理数':'有理数')+'，减去整数仍为同类。'+name+' 是'+(j===2?'有理数。':'无理数。'),
      '两个有理数相减仍是有理数。若无理数加整数能变成有理数，反向作差就会得到矛盾。数轴只标近似位置。'];
  },'给实数加一个整数，会换类别吗？');
  add(62,'拖动两条直角边，比较平方格数。读三种记录，判断哪些能说明一个例子，哪些给出了一般理由。',[R('横边',2,6,3),R('竖边',2,6,4),C('记录',['一组数据','一般关系','拼图推理'],2)],(a,c,k)=>{
    const u=130/(a+c),A=a*u,B=c*u,S=130;
    const block=(x,y,i)=>at(x,y,p('M0 0H'+A+'L0 '+B+'Z',[teal,orange,teal,orange][i],paper,1.5),1,90*i);
    return [frame()+at(16,14,b(0,0,S,S,ivory,0,ink)+block(0,0,0)+block(S,0,1)+block(S,S,2)+block(0,S,3)+
      T(65,67,'c²',31,ink,17))+tag(252,27,a+'²＋'+c+'²＝'+(a*a+c*c),168)+
      tap(2,(k+1)%3,tag(252,68,['本次测量','a²＋b²＝c²','大正方形减四块'][k],168,gold))+
      T(250,105,[a+'、'+c+'、√'+(a*a+c*c),'对任意直角三角形','(a＋b)² − 2ab'][k],182)+
      T(250,132,['一次验证','给出结论','＝ a²＋b²'][k],175)+
      rail(0,a,2,6,174,22,131)+rail(1,c,2,6,174,206,131),
      '四个全等直角三角形围成的正方形，边长等于斜边 c。图为课堂重绘。',
      ['一组数符合关系，只验证了一个例子。','写出一般关系，还需要解释依据。','中间四边等长，邻接锐角互余，内角是直角。面积同时为 c² 和 (a＋b)²−2ab，给出一般理由。'][k]];
  });
  add(63,'竖线截两条直线。拖动下方直线，比较右上方的同位角。再换一个已知条件，看看推理方向如何变化。',[R('下方同位角',60,120,90,'°',5),C('已知',['给出两角','给出平行'])],(n,k)=>{
    const a=75,rad=v=>(v-90)*Math.PI/180,equal=n===a;
    const pair=(v,y,col)=>at(130,y,
      l(-102,-102*Math.tan(rad(v)),102,102*Math.tan(rad(v)),col,3)+
      p('M0 0V-24A24 24 0 0 1 '+24*Math.cos(rad(v))+' '+24*Math.sin(rad(v))+'Z',gold,ochre)+d(0,0,3,ink)+T(43,-16,v+'°',49));
    return [frame()+l(130,4,130,165,slate,2)+pair(a,48,blue)+pair(n,114,jade)+
      tap(1,1-k,tag(289,42,k?'若平行':'若角相等',113,gold))+l(289,60,289,91,slate,2)+p('M284 85L289 94L294 85Z',slate)+
      tag(289,114,k?'同位角相等':'两线平行',114,good(equal))+rail(0,n,60,120,180),
      (k?'运用平行线的性质。':'运用平行线的判定。')+(equal?'这幅图符合前提。':'先调整至两角相等，满足前提。'),
      '同位角相等可判定两直线平行。若已知平行，则由性质推出同位角相等。不要把要证的结论当成已知条件。'];
  });
  for(const i of [69,70]){
    const desk=i===70,cols=desk?6:9,rows=desk?4:6,unit=desk?1:10;
    const labels=['厘米','分米','米'];
    add(i,desk?'给 6×4 的桌面铺格，试着把一格换成不同的正方形。把长宽换算成米，估计哪一种合理。':'操场模型的长和宽分别是 90 和 60。切换长度单位，比较面积写法，再点一行观察累计面积。',[C('边长单位',labels),R('铺到第',1,rows,rows,'行')],(k,n)=>{
      const u=labels[k],s=desk?25:18,meters=10**(k-2);
      return [frame()+b(16,18,s*cols+8,s*rows+8,desk?ochre:teal)+
        r(rows,h=>tap(1,h+1,r(cols,j=>b(20+j*s,22+h*s,s-1,s-1,h<n?j%2?mint:sky:paper,1))))+
        tag(278,32,unit*cols+' '+u,132)+T(271,67,'每格面积',136)+T(271,93,unit**2+' 平方'+u,140,ink,15)+
        T(271,123,'长 '+fmt(unit*cols*meters)+' 米',133,blue)+T(180,154,'已铺 '+unit**2*cols*n+' 平方'+u,314)+tabs(0,k,labels,180),
        '若用'+u+'量，实际长 '+fmt(cols*unit*meters)+' 米、宽 '+fmt(rows*unit*meters)+' 米。整块共有 '+rows*cols*unit**2+' 平方'+u+'。',
        desk?'选分米，长 60 厘米、宽 40 厘米，面积 24 平方分米，适合作为课桌的参照。':'选米，长 90 米、宽 60 米，面积是 5400 平方米。'];
    },desk?'一格多大才能铺满桌面？':'操场面积写成 5400，单位是什么？');
  }
  add(71,'每格在原图上占 1 平方厘米，代表实地 25 平方米。拖动绿地格数，再把整张图等比放大。',[R('绿地',0,80,12,'格'),R('图纸放大倍数',1,3,2)],(n,m)=>{
    const s=5.2*m;
    return [frame()+at(95-s*5,77-s*4,r(80,h=>tap(0,h+1,b(h%10*s,Math.floor(h/10)*s,s-.6,s-.6,h<n?jade:muted,1))))+
      T(268,26,'放大后的图纸',160)+tag(269,52,n*m*m+' / '+80*m*m+' cm²',154,sky)+T(268,89,'实地面积',148)+
      tag(269,115,n*25+' / 2000 m²',155,mint)+T(185,150,'绿地占 '+fmt(100*n/80)+'%',330,ink,16)+rail(0,n,0,80,177,24,168)+rail(1,m,1,3,177,238,95),
      '图纸边长变成 '+m+' 倍，图上两块面积都乘 '+m*m+'。实地面积不变。',
      '同一比例尺下可以直接比较图上面积。绿地占整个校园的 '+n+'/80，即 '+fmt(100*n/80)+'%。'];
  });
  add(72,'前四天已有记录。点第五天的空格试填，改变观察窗口，判断能不能确定雪天数。',[C('第五天',['漏记','晴','雪']),R('统计天数',3,5,5)],(k,n)=>{
    const a=['晴','晴','阴','雨',['？','晴','雪'][k]],snow=k===2&&n===5?1:0,unknown=n===5&&!k;
    const weather=(name,x)=>at(x,75,
      name==='晴'?d(0,0,13,gold)+r(8,j=>at(0,0,l(0,-19,0,-22,ochre,2),1,j*45)):
      name==='？'?T(0,9,'？',42,coral,27):
      name==='雪'?r(6,j=>at(0,0,l(0,0,0,-22,blue,2)+l(0,-13,-5,-17,blue,2)+l(0,-13,5,-17,blue,2),1,j*60)):
      d(-12,-4,9,slate)+d(0,-8,13,slate)+d(12,-2,8,slate)+b(-15,-4,33,10,slate)+(name==='雨'?r(3,j=>l(-9+j*9,11,-12+j*9,18,blue,2)):''));
    return [frame()+a.map((name,j)=>at(44+68*j,0,tap(j===4?0:1,j===4?(k+1)%3:Math.max(3,j+1),
      b(-30,12,60,113,j<n?j===4?ivory:paper:muted,7)+T(0,33,'第'+(j+1)+'天',54)+weather(name,0)+T(0,115,name,55)))).join('')+
      T(180,149,'已填 '+(n-Number(unknown))+' 天　已知雪天 '+snow+' 天')+rail(1,n,3,5),
      unknown?'雪天可能是 0 天或 1 天，最后一天还缺记录。':'这个窗口的雪天数为 '+snow+' 天。'+(n===5?'最后一天是试填。':''),
      '有观察记录而没有下雪才记零。空白不说明天气，补设的晴天或雪天也不等于真实记录。'];
  });
  add(73,'甲班一天用水 0.08 m³。调整另一份记录的升数、时段和对象，判断能否直接核对两份记录。',[R('记录乙',0,160,80,'L',5),C('时段',['当天','两天']),C('统计对象',['同一班','整个年级'])],(v,k,j)=>{
    const tank=(x,n,col,label)=>at(x,0,b(-44,15,88,105,paper,8,slate)+b(-42,118-n*.62,84,n*.62,col,2)+
      r(5,h=>l(-42,118-h*24.8,-32,118-h*24.8,ink))+T(0,140,label,137));
    return [frame()+tank(76,80,teal,'甲 0.08 m³')+tank(282,v,blue,'乙 '+v+' L')+
      tap(1,1-k,tag(180,39,k?'两天':'当天',95,good(!k)))+tap(2,1-j,tag(180,76,j?'年级':'班级',95,good(!j)))+
      l(30,68.4,132,68.4,ochre,1.5,'5 5')+l(229,68.4,328,68.4,ochre,1.5,'5 5')+rail(0,v,0,160),
      '0.08 m³＝80 L。'+(j||k?'乙的'+[k?'时段':'',j?'统计对象':''].filter(Boolean).join('和')+'不同。':v===80?'同一口径下数值相同。':'相差 '+Math.abs(v-80)+' L。'),
      '统一单位后也要看起止时间和统计对象。范围不同，不能用两个总数比较同一班当天的用水量。'];
  },'用水量记录能直接核对吗？');
  add(74,'两组成绩各有五个。拖动待查成绩，切换固定标准和各组中位数，看看结果如何变化。',[R('待查成绩',43,60,49,'分'),C('分组依据',['统一 50 分','各组中位数'],1)],(v,k)=>{
    const x=t=>54+(t-42)*15,rows=[[43,46,48,51,55],[45,50,54,57,60]],bar=rows.map(a=>k?a[2]:50);
    return [frame()+rows.map((scores,h)=>at(0,53+65*h,T(21,4,h?'乙':'甲',35)+l(46,0,333,0,muted,3)+
      b(x(bar[h]),-12,335-x(bar[h]),24,mint,0)+l(x(bar[h]),-15,x(bar[h]),21,jade,3)+
      scores.map(n=>d(x(n),0,6,blue)+T(x(n),-20,n,32,ink,12)).join('')+d(x(v),14,7,orange,ink))).join('')+
      T(180,153,'橙点 '+v+' 分　绿色区域含界线')+rail(0,v,43,60),
      bar.map((m,h)=>'甲乙'[h]+'组以 '+m+' 分为界，'+v+' 分'+(v>=m?'达到':'未达到')).join('。')+'。',
      '同一个达标问题要用同一界线。各组中位数反映组内位置，49 分在两组的相对位置不同。'];
  },'同一个成绩，为什么分到两边？');
  add(75,'八双鞋中大码四双、蓝色四双。移动大码蓝鞋的数量，保持两边合计不变，再打开交叉表。',[R('大码蓝鞋',0,4,3,'双'),C('记录方式',['只看合计','打开交叉表'])],(v,k)=>{
    const a=[v,4-v,4-v,v],shoe=(x,y,c)=>at(x,y,r(2,h=>at(0,h*7,p('M0 0Q0 -4 5 -3L9 -1H17Q21 0 20 4H0Z',c,slate,.8))));
    return [frame()+['蓝色','白色','合计'].map((s,j)=>T(112+95*j,24,s,74)).join('')+
      ['大码','小码','合计'].map((s,h)=>T(32,57+h*42,s,52)).join('')+
      a.map((n,h)=>at(69+h%2*95,35+Math.floor(h/2)*42,tap(1,1-k,b(0,0,90,38,h%2?ivory:sky)+
        (k?r(n,j=>shoe(6+j%2*27,8+Math.floor(j/2)*16,h%2?paper:blue))+T(73,24,n,26):T(45,26,'？',57))))).join('')+
      r(2,h=>T(302,57+h*42,4,60)+T(112+h*95,141,4,64))+T(302,141,8,51)+rail(0,v,0,4),
      k?'大码蓝鞋 '+v+' 双，小码蓝鞋 '+(4-v)+' 双。':'只看尺码与颜色两列合计，都无法确定交叉格里的数量。',
      '大码蓝鞋从 0 双到 4 双都能配成相同的行列合计。要知道确切数目，须查同时记录尺码和颜色的表。'];
  });
  return labs;
})();
