// The controls change a worked example. No scores or saved responses are read.
const math890Labs=(()=>{
  const {labs,lab,range:R,choose:C,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,ivory,paper,
    rect:b,dot:d,line:l,path:p,txt:t,place:at,repeat:r,tap,drag,grip,person}=projectLabKit('math890');
  const tasks=[
    ["math.bnu-seven-upper-grid","九个数字分成三行，每行和相同"],
    ["math.equation-meaning-and-verification-by-substitution","拆开式子查条件"],
    ["math.linear-equation-one-variable-first-degree-after-simplify","拆开式子查条件"],
    ["math.align-four-tail-digits-in-a-complementary-product","203×297，末段为什么要写四位？"],
    ["math.bnu-seven-upper-border","五行五列扩成六行六列"],
    ["math.apply-product-formulas-for-near-round-number-arithmetic","99² 接近一万，正确的补偿项是什么？"],
    ["math.bnu-eight-lower-diff","哪个乘积能还原 25x²−49？"],
    ["math.bnu-eight-lower-middle","16a²−kab＋9b² 中的 k"],
    ["math.bnu-eight-upper-conjugate","(√17＋3)(√17−3) 还有根号项吗？"],
    ["math.difference-square-match-signs","怎样从 9x²−16 找回两底数？"],
    ["math.factor-a-difference-of-squares-with-two-bracketed-bases","平方差中的两个括号怎样合并？"],
    ["math.factor-perfect-square-trinomial-by-checking-signed-middle-term","怎样核对 4x²−20x＋25？"],
    ["math.insert-parentheses-with-signed-groups-before-using-product-formula","负号后添括号，哪几项要变号？"],
    ["math.preserve-the-double-cross-term-in-squares-of-radical-binomial-sums","(√3＋√5)² 的根号会全消去吗？"],
    ["math.quadratic-binomial-square-cross","(x＋4)² 中为什么有两个 4x？"],
    ["math.square-difference-factorization","x²−49 分解后一次项去了哪里？"],
    ["math.uncover-the-two-cross-products-in-a-binomial-square","(x＋7)² 中一次项系数是多少？"],
    ["math.read-signed-quadratic-coefficients-including-zero-terms","缺少一次项，b 写成什么？"],
    ["math.audit-simplest-quadratic-radical-form-with-both-radicand-checks","最简根式要检查哪些条件"],
    ["math.bnu-eight-upper-count","四个数中哪些可以写成分数"],
    ["math.distribute-a-radical-monomial-across-a-sum-or-difference","把根式乘进括号的两项"],
    ["math.evaluate-mixed-radical-expressions-in-order-with-exact-intermediates","除号先管到哪里"],
    ["math.multiply-explicit-coefficients-and-radicands-in-monomial-root-products","符号、系数和根式分开相乘"],
    ["math.bnu-eight-lower-least-den","两个数系数怎样取公倍数？"],
    ["math.build-a-minimal-common-polynomial-denominator-with-factor-multiplicity","括号里的因式要留几份？"],
    ["math.fit-an-inverse-model-by-averaging-measured-products-and-checking-residuals","观测值的乘积完全一样吗？"],
    ["math.identify-a-reciprocal-plot-from-three-paired-measurements-and-units","表中哪一个量保持不变？"],
    ["math.normalize-contact-area-units-before-inverse-pressure-calculations","平方厘米换算为什么要除以一万？"],
    ["math.recognize-the-unshifted-reciprocal-function-and-its-nonzero-constant","反比例式的乘积检验"],
    ["math.sh54-2b-divide-before-adding-or-subtracting","先框出优先运算"],
    ["math.pep3a-regroup","改变分组，乘除结果也会变"],
    ["math.mixed-operations-priority-and-parentheses","括号让哪一段先算"],
    ["math.pep4b-flow","除号两边都需要先算"],
    ["math.separate-independent-brackets-from-shared-operands","两处小括号分别算什么"],
    ["math.use-every-number-once-without-brackets","达到 24 还要核对四个原数"],
    ["math.parentheses-fraction-sign","扣三份再补一份，实际扣几份"],
    ["math.bnu-seven-upper-game","算两组卡片，再求乘积"],
    ["math.bnu-eight-lower-common","把系数和字母次数分别配对"],
    ["math.bnu-eight-lower-complete","提完 x 后再找一层平方差"],
    ["math.bnu-eight-lower-factor-form","分解因式要让最后一步是乘法"],
    ["math.factor-common-term","提出 3x 后，怎样乘回去"],
    ["math.predict-sign-after-removing-a-factor-or-inserting-zero","去掉一个负因数，符号如何变化？"],
    ["math.expand-linear-by-quadratic-by-distributing-two-term-rows","逐项配对，检查 2 的一行"],
    ["math.find-one-product-coefficient-by-matching-degree-pairs","寻找产生 x² 的两种配对"],
    ["math.treat-the-same-letter-as-the-same-current-number-and-test-a-value-in-every-occurrence","同一个 a 要代入几处"],
    ["math.compare-cuboid-surface-material-by-the-two-scale-factors-of-each-face","大纸盒的面积倍率"],
    ["math.irrational-number-membership","能不能写成两个整数的比"],
    ["math.bnu-eight-upper-recount","先化简，再数无理数"],
    ["math.express-binary-storage-conversions-as-powers-of-two","沿两级换算表走到字节"],
    ["math.multiply-monomials-by-coefficients-and-matching-variable-bases","按系数、a、b 对齐单项式"],
    ["math.power-of-product-apply-exponent-to-each-factor","负系数与每个因式都要平方"],
    ["math.locate-concentric-boundaries-that-divide-a-disk-into-equal-areas","半径不同的三圈如何等面积"],
    ["math.nested-arithmetic-square-root","题目要求开几次平方根"],
    ["math.linear-combination-target-without-solving-all-variables","按列加两个等式"],
    ["math.bnu-seven-upper-degree","多项式次数要在合并前还是合并后看"],
    ["math.bnu-seven-upper-terms","系数相同与字母次数相同"],
    ["math.combine-like-terms-same-variables-and-exponents","把字母按 x、y、z 对齐"],
    ["math.enclose-signed-tail-for-subtraction","把三项收进带减号的括号"],
    ["math.merge-shopping-lists-before-pricing","把两张购物单按商品合并"],
    ["math.monomial-read-coefficient-and-total-degree","负号属于系数，次数看哪里"],
    ["math.polynomial-membership-variable-in-denominator-or-power","分母里是数字还是字母"],
    ["math.reconstruct-a-missing-cross-product-in-a-grid","从乘法表补上漏掉的格子"],
    ["math.stock-change-by-package-size","用整箱记录练习册的进出"],
    ["math.subtract-polynomials-change-all-subtrahend-signs","括号前的减号要传到几项"],
    ["math.bnu-eight-lower-clear","清除分母时哪个整数容易漏乘"],
    ["math.distribute-a-signed-monomial-across-all-terms","负的单项式要乘遍三个项"],
    ["math.divide-each-polynomial-term-by-the-same-nonzero-monomial","分子三项都除以 4x"],
    ["math.divide-monomials-by-coefficient-and-variable-factors","系数做除法，指数怎样相减"],
    ["math.expand-linear-by-linear-polynomial-with-all-four-pairs","把二次项、交叉项和常数分别读出来"],
    ["math.group-terms-to-create-repeatable-polynomial-factors","分组后两行还剩同样的因式吗"],
    ["math.predict-product-degree-and-leading-coefficient-before-expanding","最高次只能来自哪一对"],
    ["math.recognize-factorization-as-an-equivalent-product-of-polynomials","最后一步是乘，还是加"],
    ["math.solve-quadrilateral-angles-from-a-shared-variable-and-check-convexity","将四个内角合成一周再分份"],
    ["math.three-variable-add-subtract-eliminate-same-variable-twice","共用第一式，同时消去两个 z"],
    ["math.choose-higher-volume-from-equal-profit-roots","都能达到利润目标，怎样按清库存选？"],
    ["math.bnu-seven-upper-split","把二十四分成六份和八份"],
    ["math.brackets-negative-factor","负四分别乘到了哪一项？"],
    ["math.pep6b-power-table","两次电量费用记录的比值相同吗？"],
    ["math.bnu-seven-upper-swap","调换数字的位置"],
    ["math.compare-two-digit-reversals-by-the-sign-of-a-difference","调换数字的位置"],
    ["math.recover-swapped-digits-from-a-difference","调换数字的位置"],
    ["math.scientific-count-unit-rebase","米换纳米，两个指数怎么合"],
    ["math.pep3b-choose-division","拆成两个能被六整除的数"],
    ["math.associate-and-reorder-with-one-operation","哪两个加数恰好凑满一百"],
    ["math.subtract-fraction-bracket","一米绳分成十二格"],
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
    lab(id,title,'math890-'+id.slice(5),prompt,params,'核对推理',values=>render(...values));
  };

  const term=(n,u='x',plus=false)=>n===0?'0':(n<0?'−':plus?'＋':'')+(Math.abs(n)===1&&u?'':Math.abs(n))+u;
  const inkSign=n=>n<0?coral:teal,number=k=>String(k).padStart(2,'0');
  const tick=(x,y,value,unit=4,color=teal)=>b(x,y,Math.abs(value)*unit,3,color,1);
  const equal=(a,c,y=73)=>{
    const delta=c-a,angle=Math.max(-9,Math.min(9,2*delta)),h=110*Math.sin(angle*Math.PI/180);
    return p('M180 '+y+'l-22 44h44Z',muted,slate)+at(180,y,l(-116,0,116,0,slate,5)+d(0,0,6,gold),1,angle)+
      [a,c].map((v,j)=>tag(70+j*220,y-21+(j?h:-h),fmt(v),112,v===Math.max(a,c)?mint:paper,ink,18)).join('')+
      tag(180,y+36,delta===0?'＝':delta<0?'＞':'＜',59,ivory,ink,20);
  };
  add(0,'交换左上角与另一行的一个数，再调节每行的目标和。能让三行同时达标吗？',[C('换位',['原排列','交换 8 和 3','交换 8 和 2']),R('目标和',10,20,14)],(k,n)=>{
    const a=[8,1,6,3,5,7,4,9,2],i=[0,3,8][k];[a[0],a[i]]=[a[i],a[0]];
    const sums=[0,1,2].map(i=>a.slice(i*3,3*i+3).reduce((v,w)=>v+w));
    return [frame()+a.map((v,j)=>tap(0,j===3?1:j===8?2:0,tag(36+47*(j%3),31+Math.floor(j/3)*43,v,39,k&&(j===0||i===j)?gold:paper))).join('')+
      sums.map((q,h)=>b(171,21+43*h,q*7,19,q===n?teal:muted,3)+T(331,36+43*h,q,32)).join('')+
      l(171+7*n,10,171+7*n,136,ochre,2,'5 3')+T(180,153,'目标和 '+n+' × 3 ＝ '+n*3+'　总和 45',314)+rail(1,n,10,20),
      '三行合计分别为 '+sums.join('、')+'，目标 '+n+'。'+(sums.every(v=>v===n)?'三行都满足。':n===15?'总量吻合，但行和还不全相等。':'三行目标和之和与 45 不符。'),
      '1 到 9 的和是 45。若每行相同，每行须为 15。仅知道总和，无法保证任意排列都合格。'];
  });
  add(1,'拖动 x，再改右边的数，看看哪一次代入能使天平平衡。',[R('代入 x',0,6,2),R('等号右边',7,27,17,'',5)],(x,m)=>{
    const a=5*x+2;
    return [frame()+tag(70,20,'5 × '+x+' ＋ 2',119)+tag(290,20,'目标值',114)+equal(a,m,84)+T(180,151,'x ＝ '+x+'　左边减右边  '+fmt(a-m))+rail(0,x,0,6),
      '5x＋2＝'+m+'。代入 '+x+(a===m?' 后左右相等，是方程的解。':' 后左右不相等，还要'+(a>m?'减小':'增大')+' x。'),
      '等号两边要同时取值相同。先减去 2，再除以 5，得到 x＝'+(m-2)/5+'。天平仅表示大小关系。'];
  },'代入哪个数，两边才相等？');
  add(2,'给等号右边添上同类项。移到左边一起整理，看看剩下哪些字母和次数。',[C('左边',['7x−5','x²＋7x−5','7x＋y−5','x²−5']),C('右边',['2','x²＋2','y＋2','7x＋2'])],(a,c)=>{
    const u=[[0,7,0],[1,7,0],[0,7,1],[1,0,0]][a],v=[[0,0,0],[1,0,0],[0,0,1],[0,7,0]][c],w=u.map((x,j)=>x-v[j]),ok=!w[0]&&!!w[1]!==!!w[2];
    return [frame()+['x²','x','y'].map((s,j)=>at(22+j*109,0,T(49,23,s+' 的系数',94)+tag(49,50,u[j]+' − '+v[j],95,ivory)+
       l(49,65,49,82,slate,2)+tag(49,97,fmt(w[j]),93,w[j]?mint:paper)+r(Math.abs(w[j]),i=>b(9+i*12,116,10,9,inkSign(w[j]),2)))).join('')+
       T(180,147,(w[0]?'有二次项':'无二次项')+' · '+(+!!(w[0]||w[1]) + +!!w[2])+' 个未知数')+tabs(1,c,['2','x²＋2','y＋2','7x＋2']),
      [term(w[0],'x²'),term(w[1]),term(w[2],'y')].filter(x=>x!=='0').join(' ＋ ').replaceAll(' ＋ −',' − ').replace(/^$/,'0')+'＝7。'+(ok?'属于':'不属于')+'一元一次方程。',
      '两边相同的项可以抵消。化简后只剩一种未知数，且最高次数恰为 1，才符合条件。'];
  },'合并之后，还是一元一次方程吗？');
  add(3,'让末两位互补。移动分界线，看看末段有几位时各个数位才能对齐。',[R('共同前段',1,5,2),R('第一个末段',1,50,3),R('末段宽度',2,5,3,'位')],(a,n,w)=>{
    const left=a*(a+1),tail=n*(100-n),f=a*100+n,g=a*100+100-n,guess=left*10**w+tail,q=f*g;
    const line=(num,y)=>String(num).padStart(7,' ').split('').map((c,i)=>tag(43+i*46,y,c,42,i<7-w?sky:ivory,ink,17)+tick(25+i*46,y+11,+c,4,i<7-w?blue:ochre)).join('');
    return [frame()+T(180,25,f+' × '+g+'　末段 '+number(n)+' × '+number(100-n)+'＝'+tail)+line(guess,58)+line(q,100)+l(341-w*46,36,341-w*46,121,ochre,2)+
      T(180,145,'上排按 '+w+' 位相加　下排实际积')+rail(2,w,2,5),
      '末段乘积 '+tail+'，前段 '+a+' × '+(a+1)+'＝'+left+'。'+(q===guess?'数位对齐，尾积写成 '+String(tail).padStart(4,'0')+'。':'两排差 '+Math.abs(q-guess)+'。'),
      '两个末段和为 100。展开后前段系数乘 100²，须从万位起写，后面留足四位。'];
  });
  add(4,'给方阵加一列和一行，再检查角点数了几次。拖动原方阵边长试试。',[R('原边长',2,9,5,'点'),C('补法',['只加列','漏掉角点','补齐','角点算两次'],1)],(n,k)=>{
    const h=136/(n+1),v=n+(k?n:0)+Math.max(0,k-1);
    return [frame()+r((n+1)**2,i=>{const x=i%(n+1),y=Math.floor(i/(n+1)),corner=x===n&&y===n,seen=y<n||(corner?k>=2:k>0);
      return tap(1,corner?k===2?3:2:y===n?1:0,d(16+h*(x+.5),9+h*(y+.5),h*.32,!seen?paper:corner?gold:x===n?blue:y===n?teal:muted,corner&&k===3?coral:slate,corner&&k===3?3:.5))})+
      tag(251,29,n+'² ＋ '+v+' ＝ '+(n*n+v),175,ivory)+tag(251,73,'目标 '+(n+1)+'² ＝ '+(n+1)**2,175,sky)+tag(251,117,k===3?'多算右下角':k===2?'正好补齐':'仍差 '+(2*n+1-v)+' 点',174,good(k===2))+rail(0,n,2,9),
      '当前新增 '+v+' 点。原阵 '+n*n+' 点，新阵 '+(n+1)**2+' 点。核对新增 '+(2*n+1)+' 点。','新列和新行各比旧边长多 1 点。同一角点两边共用，增量是 2 × '+n+' ＋ 1。'];
  },'方阵扩大一圈，角点怎么数？');
  // The cells group signed products by source, not by magnitude.
  for(const [i,A,B,D,a0,j0,h0,focus] of [
    [5,'100','','',1,1,1,'离整百的差'],[6,'5x','','x',7,1,0,'常数大小'],[7,'4a','b','ab',3,1,1,'b 项系数大小'],
    [8,'√17','','√17',3,1,0,'整数部分大小'],[9,'3x','','x',4,1,0,'常数大小'],[11,'2x','','x',5,1,1,'常数大小'],
    [13,'√3','√5','√15',1,0,0,'√5 的系数大小'],[14,'x','','x',4,0,0,'常数大小'],[15,'x','','x',7,1,0,'常数大小'],[16,'x','','x',7,0,0,'常数大小']
  ]){
    const [q,q2]={'100':[100,'10000'],'5x':[5,'25x²'],'4a':[4,'16a²'],'√17':[1,'17'],'3x':[3,'9x²'],'2x':[2,'4x²'],'√3':[1,'3'],x:[1,'x²']}[A];
    const s=['＋','−'];
    add(i,'逐格点取乘积，看每个因数从哪一行、哪一列来。换掉一个括号里的符号，再比较交叉项。',
      [R(focus,1,B==='√5'?3:9,a0),C('上边符号',s,j0),C('左边符号',s,h0),C('点取乘积',['左上','右上','左下','右下'],1)],(m,j,h,k)=>{
      const n=j?-m:m,w=h?-m:m,diag=term(w*n*(B==='√5'?5:1),B==='b'?'b²':'',true),z=(w+n)*q,
        xs=[A,term(n,B,true)],ys=[A,term(w,B,true)],cells=[q2,term(n*q,D,true),term(w*q,D,true),diag];
      const head='('+xs.join('')+')('+ys.join('')+')',cross=z?term(z,D,true):'0';
      const grid=frame()+tap(1,1-j,tag(224,21,xs[1],84,gold))+tap(2,1-h,tag(46,110,ys[1],80,gold))+
        tag(134,21,A,85)+tag(46,61,A,80)+cells.map((v,x)=>{
         const y=60+50*Math.floor(x/2),c=134+90*(x%2),edge=x===k;
         return tap(3,x,b(c-42,y-21,84,42,x===1||x===2?mint:sky,6,edge?ochre:paper,edge?3:1)+T(c,y+5,v,78));
        }).join('')+
        T(312,45,'交叉项',75)+T(312,70,'相加',69)+tag(312,100,cross,81,z?ivory:mint)+
        T(180,149,ys[k>>1]+' × ('+xs[k%2]+') ＝ '+cells[k],330)+rail(0,m,1,B==='√5'?3:9);
      const sum=i===5?String((100+n)*(100+w)):i===8?17+w*n+(z?cross:''):i===13?3+5*w*n+(z?cross:''):q2+(z?cross:'')+diag;
      return [grid,head+' ＝ '+sum+'。选中第 '+(1+(k>>1))+' 行第 '+(1+k%2)+' 列，得 '+cells[k]+'。交叉项分别为 '+cells[1]+'、'+cells[2]+'。',
        j===h?'两个括号相同，交叉项同号，合成 '+cross+'。平方项和这两项都要算。':'两个括号中第二项互为相反数。交叉项和为 0，余下 '+q2+diag+'。'];
    });
  }
  add(10,'拖动两个整式的常数，观察和与差。两式常数相同会怎样？',[R('A 的常数',1,8,5),R('B 的常数',1,8,2),C('操作',['作差','求和','两式相乘'])],(a,n,k)=>{
    const v=a-n,h=a+n;
    return [frame()+tag(90,22,'A ＝ x＋'+a,149,sky)+tag(270,22,'B ＝ x＋'+n,149,ivory)+
      [v,h].map((q,j)=>tap(2,j,tag(49,66+46*j,j?'A＋B':'A−B',78,k===j?gold:paper)+
        tag(145,66+46*j,j?'x ＋ x':'x − x',96)+r(a,i=>b(204+i*8,51+46*j,7,11,blue,1))+r(n,i=>b(204+i*8,65+46*j,7,11,j?teal:coral,1))+
        tag(313,66+46*j,j?'2x＋'+q:fmt(q),82,mint))).join('')+
      T(180,146,k===2?'A²−B² ＝ '+(v?term(2*v)+sign(v*h):'0'):k?'同向合并两行':'第二行整体取相反数')+rail(1,n,1,8),
      ['作差得 '+fmt(v),'求和得 2x＋'+h,'两式相乘'][k]+'。A²−B²＝(A＋B)(A−B)＝(2x＋'+h+') × ('+fmt(v)+')。',
      '把每个括号看成一个整体。作差时两个 x 抵消。若常数相同，乘积也为零。'];
  });
  add(12,'保留第一项 a。分别点按外面的符号和括号内两项的符号，试着还原 a−b＋c。',
    [C('括号外',['加','减'],1),C('括号内第一项',['b','−b']),C('括号内第二项',['＋c','−c'])],(a,v,h)=>{
      const x=a===v?1:-1,y=a===h?1:-1,ok=x<0&&y>0;
      return [frame()+T(32,35,'a',28,ink,19)+tap(0,1-a,tag(82,30,a?'−':'＋',49,gold,ink,19))+
        b(119,6,218,49,sky,12)+[v,h].map((m,j)=>tap(j+1,1-m,tag(175+j*104,30,term(m?-1:1,j?'c':'b',true),86))).join('')+
        [x,y].map((n,j)=>l(82,45,175+j*104,91,a?coral:teal,2,'5 4')+tag(175+104*j,110,term(n,j?'c':'b',true),96,good(j?n>0:n<0))).join('')+
        T(64,115,'展开后',99)+T(180,146,'要还原  a − b ＋ c')+tabs(0,a,['括号前是加号','括号前是减号']),
        'a'+term(x,'b',true)+term(y,'c',true)+'，'+(ok?'与原式相同。':'再检查 '+(x>0?'b':'c')+' 的符号。'),
        '括号外是减号时，里面每一项都要先取相反数。可写作 a−(b−c)，也可以写成 a＋(−b＋c)。'];
  });
  add(17,'把右边的项移到左边，改变一次项系数。哪种情况下方程的次数也变了？',
    [C('左边二次项',['−5x²','5x²']),R('左边一次项系数',-4,4,0),C('等号右边',['0','2x','5x²'])],(u,v,k)=>{
      const a=u?5:-5,values=[a-(k===2?5:0),v-(k===1?2:0),7];
      return [frame()+T(180,25,term(a,'x²')+(v?term(v,'x',true):'')+'＋7 ＝ '+['0','2x','5x²'][k])+
        values.map((n,j)=>at(62+118*j,0,tag(0,56,term(n,['x²','x',''][j]),99,n?sky:ivory)+
          l(-44,92,44,92,slate,1.3)+b(Math.min(0,4*n),81,Math.abs(4*n),20,inkSign(n),2)+tag(0,126,'abc'[j]+' ＝ '+fmt(n),101,good(n!==0)))).join('')+rail(1,v,-4,4),
        '整理后各项系数是 '+values.map(fmt).join('、')+'。'+(values[0]?'二次项保留。':'最高次已变。'),
        '先整理为右边是 0 的形式。一次项抵消时 b＝0，二次项系数也消失时就不能按一元二次方程处理。'];
  },'方程缺项，系数填多少？');
  const rootParts=n=>{
    let a=Math.floor(Math.sqrt(n));while(n%(a*a))a--;
    return [a,n/(a*a)];
  };
  const frac=(a,m)=>m===1?fmt(a):fmt(a)+'/'+m;
  const simplify=(n,top=1,bot=1)=>{
    const [a,x]=rootParts(n),g=gcd(a*Math.abs(top),bot),z=a*top/g,m=bot/g;
    return term(z,x===1?'':'√'+x)+(m===1?'':'/'+m);
  };
  add(18,'改变分子或分母，把根号里的数改写成整数与完全平方因子的积。看看有几步可以省去。',
    [R('分子',1,36,28),C('分母',['1','2','3','5'])],(n,k)=>{
      const m=[1,2,3,5][k],g=gcd(n,m),a=n/g,h=m/g,[side,rest]=rootParts(a*h),sub=Math.min(11,87/side);
      return [frame()+tag(84,25,'√('+frac(n,m)+')',145,sky)+tag(260,25,'√'+(a*h)+' ÷ '+h,168,ivory)+
        r(side**2,i=>b(36+i%side*sub,52+Math.floor(i/side)*sub,sub-1,sub-1,teal,1))+
        T(84,146,side+' × '+side+' 方阵',142)+tag(251,76,side+'² × '+rest+' ＝ '+(a*h),168)+tag(251,122,simplify(a*h,1,h),168,mint,ink,19)+rail(0,n,1,36),
        '分数约成 '+frac(a,h)+'。'+(h>1?'根号内仍有分母。':a===1?'可以直接开方。':side===1?'已是最简二次根式。':'能提出平方因子 '+side**2+'。'),
        '先约分，再用 √(a/b)＝√(ab)/b（b＞0），提取最大平方因子，约去公因数。'];
  },'从根号里提出最大的平方因子');
  const classify=(i,title,sets)=>{
    const labels=sets.map(x=>x[0]);
    add(i,'先选一批数，再点数字卡逐个判定。拖动计数标记，核对哪些数能写成两个整数的比。',
     [C('题组',labels),R('预测个数',0,4,2,'个'),C('核对',['第一个','第二个','第三个','第四个'])],(k,n,j)=>{
      const [,items,answers]=sets[k],total=answers.filter(Boolean).length,yes=!!answers[j];
      return [frame()+items.map((x,h)=>tap(2,h,tag(46+h*89,25,x,82,h===j?gold:paper)+r(k+1,z=>d(18+h*89+7*z,37,2.3,plum)))).join('')+
        l(46+j*89,41,180,66,teal,2)+tag(180,80,xText(items[j],answers[j]),286,yes?mint:rose)+
        r(4,a=>tap(1,a+1,b(36+a*73,110,68,20,a<n?blue:muted,4)))+T(180,152,'预测有 '+n+' 个'+title)+rail(1,n,0,4),
        '预测 '+n+' 个。'+items[j]+(yes?' 可以写成整数比。':' 是无理数。')+'再核对另外三张卡。',
        (n===(title==='有理数'?total:4-total)?'数量正确。':'再数一次。')+'有理数有 '+items.filter((x,h)=>answers[h]).join('、')+'。无理数有 '+items.filter((x,h)=>!answers[h]).join('、')+'。'];
     });
    function xText(x,q){return q?x+' ＝ '+q:x+' 不能写成整数比'}
  };
  classify(19,'有理数',[['甲',['−√9','√7','π','0.02'],['−3/1','','','1/50']],['乙',['√25','√3','0','−1.6'],['5/1','','0/1','−8/5']]]);
  add(20,'更换括号中的根式。点选覆盖范围，看分配律是否已照顾到每一项。',[R('第一项根号内',2,6,3),R('第二项根号内',2,8,5),C('分配到',['第一项','两项'])],(a,n,k)=>{
    const u=Math.sqrt(a),v=Math.sqrt(n),w=46*u,z=46*v,h=45;
    return [frame()+T(180,20,'√3 × (√'+a+' ＋ √'+n+')')+T(31,83,'√3',48)+
      [a,n].map((q,j)=>at(57+j*w,0,tap(2,j,b(0,56,j?z:w,h,j&&!k?paper:j?sky:mint,1,slate)+T((j?z:w)/2,47,'√'+q)+
        T((j?z:w)/2,85,j&&!k?'？':simplify(3*q),(j?z:w)-4,ink,16)))).join('')+
      l(57,112,57+w+k*z,112,ochre,5)+T(180,144,k?simplify(a*3)+' ＋ '+simplify(n*3):'第二项还没乘')+tabs(2,k,['只乘第一项','两项都乘']),
      '两个积应为 '+simplify(3*a)+'、'+simplify(3*n)+'。'+(!k?'仍缺右边。':'两部分完整。'),
      '先把 √3 分别乘进两项。'+(rootParts(3*a)[1]===rootParts(3*n)[1]?'化简后可以合并为 '+simplify(rootParts(3*a)[1],rootParts(3*a)[0]+rootParts(3*n)[0])+'。':'化简后根号内不同，不能直接合并。')];
  });
  add(21,'改变第一项的被除数，再试着把后面的加法圈进除数。沿图从下往上核对运算顺序。',
    [R('第一个根号内',2,36,18,'',2),C('括号',['不添','括住后两项'])],(a,k)=>{
      const v=Math.sqrt(a)/(Math.sqrt(2)+(k?Math.sqrt(8):0))+(k?0:Math.sqrt(8)),mid=k?224:129;
      return [frame()+r(3,j=>l(62+118*j,117,j===(k?0:2)?180:mid,j===(k?0:2)?25:75,muted,3))+
        l(mid,75,180,25,blue,2)+tag(180,25,k?'再相除':'再相加',139,gold)+tag(mid,75,k?'√2 ＋ √8':'√'+a+' ÷ √2',131,mint)+
        [a,2,8].map((n,j)=>tag(62+118*j,130,'√'+n,106)).join('')+rail(0,a,2,36),
        '结果为 '+(k?simplify(a/2,1,3):simplify(a/2)+' ＋ 2√2')+'，约为 '+v.toFixed(3)+'。',
        '原式先算除法，√8 单独化简。添加括号后，整个 3√2 都成了除数，算的是另一个式子。'];
  });
  add(22,'点按两个带号系数，再调节第二个根式。沿两条路径分别乘，最后合并。',
    [C('左系数',['2','−2']),C('右系数',['4','−4'],1),R('右侧根号内',2,12,6)],(a,h,n)=>{
      const x=a?-2:2,y=h?-4:4,q=x*y,[u,w]=rootParts(n*3);
      return [frame()+l(87,75,180,123,slate)+l(273,75,180,123,slate)+tap(0,1-a,tag(51,23,fmt(x),68,gold))+
        tap(1,1-h,tag(132,23,fmt(y),68,gold))+tag(271,23,'√3 × √'+n,153,sky)+
        tag(90,72,'系数 '+fmt(q),140,q<0?rose:mint)+tag(271,72,'√'+3*n+' ＝ '+simplify(n*3),160)+tag(180,129,simplify(n*3,q),170,mint,ink,18)+rail(2,n,2,12),
        '根号内相乘得到 '+3*n+'。可提出 '+u+'，所得系数 '+fmt(q*u)+'。','符号由外面的两个系数决定。根式化简后，根号内还剩 '+w+'。'+(w===1?'√1 可省略。':'')];
  });
  const power=(x,n)=>n?x+['','','²','³','⁴','⁵','⁶','⁷','⁸','⁹','¹⁰'][n]:'';
  const mono=([c,a,n],x='x',y='y')=>term(c,power(x,a)+power(y,n));
  for(const [i,left,right,a,n,common] of [[23,[6,2,1],[9,1,3],'x','y',true],[24,[1,1,1],[1,0,2],'x','(x−1)',true],[37,[12,3,1],[18,2,2],'a','b',false]]){
    const g=gcd(left[0],right[0]),best=[common?left[0]*right[0]/g:g,...[1,2].map(h=>(common?Math.max:Math.min)(left[h],right[h]))],name=common?'公分母':'公因式';
    add(i,'逐列点选候选式的系数和因式份数，再检查两行。哪一列差一份？',
      [C('候选系数',i===24?['1','2']:['3','6','9','12','18','36'],i===24?0:1),R(a+' 的次数',0,4,left[1]),R(n+' 的次数',0,4,right[2])],(k,x,y)=>{
        const trial=[(i===24?[1,2]:[3,6,9,12,18,36])[k],x,y],ok=[left,right].map(row=>row.map((v,j)=>{const [big,small]=common?[trial[j],v]:[v,trial[j]];return j?big>=small:big%small===0}));
        const valid=ok.flat().every(Boolean),tight=best.every((v,j)=>v===trial[j]);
        return [frame()+['系数',a,n].map((u,j)=>T(149+j*81,20,u,77)).join('')+
          [left,right,trial].map((row,h)=>at(0,43+h*41,T(56,5,mono(row,a,n),99,h===2?plum:ink)+row.map((v,j)=>{
            const pass=h===2?ok.every(x=>x[j]):ok[h][j];
            return tap(j,j?(trial[j]+1)%5:(k+1)%(i===24?2:6),tag(149+j*81,0,v,73,good(pass))+r(j?v:Math.min(v,4),z=>b(121+j*81+z*15,10,11,3,teal,1)));
          }).join(''))).join('')+T(180,174,valid?tight?'条件都满足':'可用，但还能调整':'核对浅红色格子'),
          '尝试 '+mono(trial,a,n)+'。'+(valid?'符合'+name+'条件。':'有因式多取或少取，或系数不符合整除关系。'),
          (common?'系数取最小公倍数，各因式取最高次数。':'系数取最大公因数，各因式取最低次数。')+'得到 '+mono(best,a,n)+'。'+(common?'原分母均不能为零。':'')];
      });
  }
  for(const i of [25,26,28]){
    const f=i===28,measured=i===25,xx=f?[1,2,3]:measured?[2,4,5]:[2,3,6],xmax=Math.max(...xx);
    add(i,f?'移动采样点，试着让三处的乘积相同。再换函数，检查负号。':'点选记录，移动乘积基准线。核对每个点与曲线的偏差是否为零。',
      [C('选一条记录',['第一条','第二条','第三条']),f?C('函数',['−4/x','4/(x＋1)','4x']):measured?R('乘积基准',17,23,20):R('乘积基准',120,240,160,'',10)],(j,k)=>{
        const vals=f?xx.map(x=>[-4/x,4/(x+1),4*x][k]):measured?[10,5.25,3.8]:[90,60,30],products=xx.map((x,h)=>x*vals[h]),z=f?products[0]:k;
        const X=x=>17+146*x/(xmax+.3),Y=y=>(f?110:141)-y*(f?6:measured?10:1.05),xs=f?.95:1.78;
        const trace=r(50,v=>{const x=xs+(xmax-xs)*v/50,t=x+(xmax-xs)/50;return l(X(x),Y(z/x),X(t),Y(z/t),ochre,2)});
        return [frame()+axis(17,Y(0),152,Y(0)-9)+trace+xx.map((x,h)=>tap(0,h,l(X(x),Y(z/x),X(x),Y(vals[h]),coral,3)+d(X(x),Y(vals[h]),h===j?7:5,h===j?gold:teal,slate,1)+
           tag(265,28+h*48,x+' × '+fmt(vals[h])+(f&&x===3&&k===0?' ≈ ':' ＝ ')+fmt(products[h]),173,h===j?gold:good(Math.abs(products[h]-z)<1e-6)))).join('')+
          (f?tabs(1,k,['−4/x','4/(x＋1)','4x']):T(90,155,'曲线 xy ＝ '+z,157)+rail(1,k,measured?17:120,measured?23:240,178)),
          '第 '+(j+1)+' 条乘积为 '+fmt(products[j])+'，与 '+fmt(z)+' 相差 '+fmt(Math.abs(z-products[j]))+'。',
          measured?'三条记录的乘积平均为 20。偏差最大是 1，近似模型还需说明测量条件。':f?'反比例函数要求所有允许的 x 都能让 xy 为同一个非零常数。图中曲线用第一条乘积作基准。只有 −4/x 满足。':'横坐标为时间（小时），纵坐标为速度（千米/时）。三条记录对应的路程均为 180 千米。'];
      },i===26?'路程固定，速度和时间怎么变？':undefined);
  }
  add(27,'调节方形受力面的边长，保持压力不变。观察同样的力分到多大面积，是否高于 5000 帕。',[R('边长',10,100,20,'厘米',10),R('压力',100,500,300,'牛',100)],(n,m)=>{
    const area=n*n/10000,q=m/area,x=n*1.3;
    return [frame()+b(16,12,130,130,paper,0,slate)+b(16,142-x,x,x,mint,0,teal)+r(11,h=>l(16+h*13,12,16+h*13,142,slate,.6)+l(16,12+h*13,146,12+h*13,slate,.6))+
      r(m/100,h=>d(16+x*(h+1)/(m/100+1),142-x*.5,2.5,ochre))+tag(251,30,fmt(area)+' m²',172,sky)+tag(251,77,fmt(q)+' Pa',172,good(q<=5000))+
      tag(251,123,q<=5000?'未超限':'超过 5000 Pa',171,ivory)+rail(0,n,10,100),
      n*n+' cm² ＝ '+area+' m²。'+m+' 牛 ÷ '+area+' 平方米 '+(Number.isInteger(q)?'＝':'≈')+fmt(q)+' 帕。',
      '每格是 10 cm × 10 cm，两条边都要换算。压强 p＝F/S，压力不变时，受力面积扩大一倍，压强减半。'];
  });
  const calc=(a,b,o)=>o==='×'?a*b:o==='÷'?a/b:o==='＋'?a+b:a-b;
  const exact=(a,c)=>a%c?frac(a/gcd(a,c),c/gcd(a,c)):String(a/c);
  for(const [i,a,x,o,h,c,v,why] of [
    [29,18,24,'＋','÷',6,1,'没有括号时先除后加。'],[30,36,6,'÷','×',2,0,'乘除同级，在没有括号时从左往右。'],[31,18,6,'＋','×',4,1,'乘法的优先级高于加法。']
  ]){
    add(i,'点第一组或第二组加上括号。改变开头的数，比较原式和新算式的两步计算。',[R('第一个数',6,48,a,'',6),C('括号位置',['不加','前两个数','后两个数'])],(m,pair)=>{
      const k=pair?pair-1:v,one=calc(m,x,o),two=calc(x,c,h),y=calc(one,c,h),z=calc(m,two,o);
      const textOut=k?(o==='÷'?exact(m,two):fmt(z)):h==='÷'?exact(one,c):fmt(y);
      return [frame()+[m,o,x,h,c].map((s,j)=>tap(1,j<2?1:j>2?2:0,tag(44+j*68,26,s,58,j>=2*k&&j<=2*k+2?gold:paper)+(j===0?tick(19,37,m,1):''))).join('')+
        l(44+136*k,44,316-136*(1-k),44,ochre,2)+r(2,j=>l(j===k?112+k*136:j?316:44,j===k?44:42,180,120,muted,2))+
        tag(112+136*k,78,fmt(k?two:one),115,ivory)+tag(180,131,(k?m+o+two:one+h+c)+' ＝ '+textOut,220,mint)+tabs(1,pair,['原式','先算左侧','先算右侧']),
        (pair===1?'('+m+o+x+')'+h+c:pair===2?m+o+'('+x+h+c+')':m+o+x+h+c)+' ＝ '+textOut+'。'+(v===k?'顺序符合原式。':'改变了原来的顺序。'),
        why+'括号内的计算先做。图上金色框表示先算的一组。'];
    });
  }
  for(const [i,a,n,c,h] of [[32,86,34,26,20],[33,42,18,15,9],[36,5,3,4,2]]){
    const mult=i===36;
    add(i,'两条支路最后相接。点左、右两组分别加上括号，保留原先的计算顺序。再变动一张数卡。',
      [R('第一个数',a-1,a+2,a),C('左边括号',['左边无','左边有'],1),C('右边括号',['右边无','右边有'],1)],(m,lft,rgt)=>{
        const x=m+n,y=c-h,j=lft?x:n,k=rgt?y:c,op=mult?'×':'÷',base=(lft?0:m)-(rgt?0:h),value=mult?String(base+j*k):exact(base*k+j,k),eq=(lft?'('+m+'＋'+n+')':m+'＋'+n)+op+(rgt?'('+c+'−'+h+')':c+'−'+h);
        const answer=mult?x*y:exact(x,y);
        return [frame()+[lft,rgt].map((take,j)=>tap(1+j,1-take,tag(90+j*180,24,j?c+' − '+h:m+' ＋ '+n,146,take?gold:paper)+
          l(90+j*180,42,90+j*180,71,muted)+tag(90+j*180,77,take?j?y:x:'未圈起',103,take?mint:rose)+
          l(90+j*180,92,180,116,take?teal:muted,2,take?'':'6 4'))).join('')+
          tag(180,119,'目标　'+x+' '+op+' '+y+' ＝ '+answer,252)+T(180,153,'当前　'+eq+' ＝ '+value)+rail(0,m,a-1,a+2),
          '当前得 '+value+'，算式'+(lft&&rgt?'保留两条分支。':'没有先完成两边的加减。')+(mult?(m===5?'2、3、4、5 各用一次。':'首张卡已换掉，原卡片组合不成立。'):''),
          '让两组加减先各自算完，再把结果相'+(mult?'乘。':'除。')+'去掉括号会改变优先顺序。'];
      });
  }
  add(34,'点选四张数字卡下面的每一个位置，试着组成 24。先算结果，再检查每张卡用过几次。',Array.from({length:4},(_,i)=>C('第'+(i+1)+'格',['2','3','4','6'],[3,1,2,0][i])).concat(C('末项',['加','减'])),(...vs)=>{
    const neg=vs.pop(),a=vs.map(n=>[2,3,4,6][n]),counts=rCounts(vs),ok=counts.every(x=>x===1),v=a[0]*a[1]+a[2]+(neg?-1:1)*a[3];
    return [frame()+a.map((q,j)=>at(51+j*85,0,tag(0,21,'卡 '+[2,3,4,6][j],72,good(counts[j]===1))+r(counts[j],k=>d(-22+15*k,48,5,counts[j]>1?coral:teal))+
      tap(j,(vs[j]+1)%4,tag(0,82,q,52,gold,ink,20))+(j<3?T(42,87,['×','＋',neg?'−':'＋'][j],22):''))).join('')+
      tag(180,128,'结果 '+v+'　用卡'+(ok?'正确':'有重复'),270,good(ok&&v===24))+tabs(4,neg,['末项相加','末项相减']),
      '各卡用量依次是 '+counts.join('、')+' 次。'+(v===24&&ok?'同时满足两个条件。':'还需调整。'),
      '6×3＋4＋2＝24。6×4＋2−2 也得 24，但重复使用了 2 且漏掉 3。'];
  });
  function rCounts(v){return [0,1,2,3].map(q=>v.filter(n=>n===q).length)}
  add(35,'从五份中先减去若干份，再加回一份。切换括号里的符号，看看哪种写法与原过程相同。',[R('先扣去',1,4,3,'份'),C('括号内',['加一','减一'])],(n,k)=>{
    const remain=6-n,trial=5-(n+(k?-1:1));
    return [frame()+[remain,trial].map((v,j)=>T(72,45+j*66,j?'5−('+n+(k?'−':'＋')+'1)':'5−'+n+'＋1',130)+r(5,h=>b(145+h*40,20+j*66,35,43,h<v?teal:paper,3,h===v-1?ochre:muted,2))).join('')+
      tag(180,148,'上排剩 '+remain+' 份，下排剩 '+trial+' 份',270,good(k))+rail(0,n,1,4,178),
      '原来还剩 '+remain+'/5。'+(k?'两排一样。':'两排差两份。'),'减去一个差，相当于把括号内减掉的部分补回来，所以括号内用减号。'];
  });
  add(38,'从三次式提取公因式，给平方差配两个一次因式。换数再乘回去，检查有没有多出一次项。',[R('平方根大小',1,6,2),C('分解',['只提 x','同号','异号'],1),R('试算 x',-4,6,3)],(a,k,x)=>{
    const u=x**3-a*a*x,v=k===1?x*(x-a)**2:u;
    return [frame()+tag(180,22,'x³ − '+term(a*a),214,ivory)+r(a,i=>d(18+i%3*14,17+12*Math.floor(i/3),4,blue))+l(180,38,180,55,slate)+tag(180,68,'x (x² − '+a*a+')',200,sky)+
      (k?r(2,j=>l(180,82,121+118*j,105,slate)+tap(1,j?2:1,tag(121+j*118,114,'x'+sign(j&&k===2?a:-a),102,good(k===2))))+T(36,119,'x ×',44):T(180,114,'括号里还可再拆'))+
      T(180,152,'x＝'+fmt(x)+'　原式 '+fmt(u)+'　试算 '+fmt(v))+rail(2,x,-4,6),
      'x＝'+fmt(x)+'，原式值 '+fmt(u)+'。'+(k===2?'两因式相乘得原来的平方差。':!k?'仍可继续分解。':'同号时括号乘积里多出 '+term(-2*a)+'，常数也变号。'),
      '在整数系数范围，完整分解是 x(x−'+a+')(x＋'+a+')。一次代入相同还不足以证明恒等。'];
  });
  add(39,'点选要放在同一括号内的 x 项份数，再切换加减号。核对式子的值和最后一次运算。',[R('提取份数',1,5,4,'份'),C('内侧符号',['加','减']),R('代入 x',1,6,2)],(n,k,x)=>{
    const left=5-n,v=x*(x+(k?-n:n))+left*x;
    return [frame()+b(12,12,94,94,sky,3,teal)+T(59,62,'x²',82,ink,19)+
      r(5,j=>tap(0,j+1,at(116+j*45+(j>=n?13:0),12,b(0,0,37,94,j>=n?paper:k?rose:mint,3,slate)+T(18,51,j<n&&k?'−x':'x',33))))+
      l(13,114,109+45*n,114,ochre,3)+tick(13,120,x,36,blue)+T(180,146,'x(x'+sign(k?-n:n)+')'+(left?'＋'+term(left):''))+rail(0,n,1,5),
      '代入 '+x+'，原式值 '+x*(x+5)+'，当前值 '+v+'。'+(left?'最后还要相加。':'末步已是相乘。'),
      '把 x²＋5x 化成 x(x＋5)，展开后各项系数都相同。完全分解与单纯把某两项提取出来有区别。'];
  });
  add(40,'给提出的 3x 选择两个乘数，逐个乘回去，与目标两项对齐。',[R('x 的系数',1,5,2),R('常数',1,5,2)],(a,n)=>{
    return [frame()+tag(51,29,'3x',85,gold)+[a,n].map((v,j)=>at(163+j*126,0,tag(0,29,j?v:term(v),115,sky)+l(0,44,0,87,slate,2)+
      tag(0,96,term(3*v,j?'x':'x²'),111,good(v===2+j))+T(0,139,j?'目标 9x':'目标 6x²',106))).join('')+T(51,100,'乘回',79)+rail(1,n,1,5),
      '3x('+term(a)+'＋'+n+') ＝ '+term(3*a,'x²')+'＋'+term(3*n)+'。'+(a===2&&n===3?'两项吻合。':'继续和目标对照。'),
      '6x² 与 9x 分别除以 3x 得到括号内的 2x 和 3。用分配律乘回核对。'];
  });
  add(41,'点选因数，给它改符号、移除或换成零。把负号两两配对，判断乘积的符号。',
    [R('负因数个数',0,5,3,'个'),C('选中位置',['一','二','三','四','五']),C('处理',['保留','移除','反号','换成零'])],(n,j,k)=>{
      const a=Array.from({length:5},(_,h)=>(h<n?-1:1)*(h+1));if(k===1)a[j]=null;if(k===2)a[j]*=-1;if(k===3)a[j]=0;
      const v=a.reduce((x,m)=>x*(m??1),1),neg=a.filter(q=>q<0).length;
      return [frame()+a.map((q,h)=>tap(1,h,tag(44+h*68,36,q===null?'空':fmt(q),61,h===j?gold:paper))).join('')+
        r(neg,h=>d(40+h*35,86,11,h===neg-1&&neg%2?coral:teal))+r(Math.floor(neg/2),h=>l(27+h*70,106,88+h*70,106,teal,3))+
        tag(274,89,'积 '+fmt(v),128,sky)+T(180,140,'现有负因数 '+neg+' 个')+rail(0,n,0,5),
        '选第 '+(j+1)+' 个，积为 '+fmt(v)+'。'+(!v?'有因数为零，乘积为零。':neg%2?'负因数有单个剩下，积为负。':'负因数全可配成对，积为正。'),
        '先检查零。乘积非零时，增删一个负因数改变奇偶性，符号也会改变。'];
  });
  const polyText=(a,y='x')=>a.map((v,h)=>v?term(v,power(y,a.length-h-1),true):'').join('').replace(/^＋/,'')||'0';
  for(const [i,a,c,degree] of [[42,[1,2],[1,-1,3],1],[43,[2,3],[1,-1,4],2],[61,[2,3],[1,4],1],[68,[1,3],[1,-5],1],[70,[-2,5],[3,1,-1],3]]){
    const n=c.length,sw=253/n,labels=['常数','一次','二次','三次'].slice(0,n+1);
    add(i,'点乘积表中的格子，找到所有相同次数的项。改变左下角的数字，核对哪些系数跟着变了。',
      [R('第一个括号的常数',-6,6,a[1]),C('追踪次数',labels,degree),C('记录',['全部','漏掉左下格'])],(m,which,omit)=>{
        const sums=Array(n+1).fill(0),full=[...sums],hits=[];
        const board=[a[0],m].map((v,j)=>tag(48,65+42*j,term(v,j?'':'x'),82,j?gold:sky)+c.map((q,k)=>{
          const index=j+k,g=n-index,dropped=omit&&j===1&&k===0,num=v*q;
          full[index]+=num;if(!dropped)sums[index]+=num;
          if(g===which&&!dropped)hits.push(num);
          return tap(1,g,tag(98+sw*(k+.5),65+42*j,dropped?'漏':term(num,power('x',g)),sw-5,dropped?rose:g===which?mint:paper));
        }).join('')).join('');
        return [frame()+T(48,28,'相乘',73)+c.map((v,j)=>tag(98+sw*(j+.5),23,term(v,power('x',n-1-j)),sw-5,ivory)).join('')+board+
          T(180,146,labels[which]+'系数　'+(hits.length?hits.map(fmt).join(' 与 '):'空')+'　合计 '+fmt(sums[n-which]))+rail(0,m,-6,6),
          labels[which]+'系数为 '+fmt(sums[n-which])+'。记录值 '+polyText(sums)+'。'+(omit?'少记一个乘积 '+term(m*c[0],power('x',n-1))+'。':'完整。'),
          '('+polyText([a[0],m])+')('+polyText(c)+')＝'+polyText(full)+'。每格的次数取行与列的次数之和，沿斜线合并同类项。'];
      });
  }
  add(44,'把同一个 a 代入标价和数量记录。调节两处数值，检查两处取值是否一致。',[R('给定 a',1,9,7),R('第一处',1,9,7),R('第二处',1,9,3)],(n,a,c)=>{
    const m=a*c,ok=a===n&&c===n;
    return [frame()+T(180,22,'每件 a 元，买 a 件　指定 a ＝ '+n)+tag(70,54,a+' 元',107,good(a===n))+tag(290,54,c+' 件',109,good(c===n))+
      r(c,j=>at(180+(j-c/2)*36,79,b(0,0,32,43,ivory,5,slate)+b(0,0,32,10,teal,3)+T(16,32,a,27)))+
      T(180,146,'记录 '+m+' 元　要求 '+n*n+' 元')+rail(2,c,1,9),
      '现为 '+a+' 元、'+c+' 件。'+(ok?'两处一致。':'还有 '+(+(a!==n)+ +(c!==n))+' 处与给定值不符。'),
      '在同一条件下，同一个字母要取相同的数。即使两个数的乘积恰好相同，也要逐个核对。'];
  },'两处 a 都按给定的数代入了吗？');
  add(45,'调整纸盒的三个方向，点选需要裁纸的面。比较同一对面所需纸片的面积倍率。',[R('长度倍数',1,4,2),R('宽度倍数',1,4,3),R('高度倍数',1,4,1),C('观察面',['长宽','长高','宽高'])],(a,n,h,k)=>{
    const factors=[[a,n],[a,h],[n,h]],[m,j]=factors[k];
    return [frame()+factors.map(([u,v],q)=>tap(3,q,at(11+116*q,0,tag(53,22,['长宽','长高','宽高'][q],103,k===q?gold:paper)+
      r(u*v,i=>b(53-u*12.5+i%u*25,137-Math.ceil((i+1)/u)*24,24,23,q===k?teal:muted,2))+T(53,154,u+' × '+v+' ＝ '+u*v,100)))).join('')+
      tabs(3,k,['长宽面','长高面','宽高面']),
      '三个方向分别放大 '+[a,n,h].join('、')+' 倍。所选面的面积是原来的 '+m*j+' 倍，两张相同面合在一起，倍率仍是 '+m*j+'。',
      '每格代表对应的一张原面。三组面的面积倍率可能不同，求整个纸盒用料还需知道每组原面积。'];
  });
  classify(46,'有理数',[['甲',['0.125','3/7','√2','0'],['1/8','3/7','','0/1']],['乙',['−1','√5','π','1.25'],['−1/1','','','5/4']]]);
  classify(47,'无理数',[['原数',['−√36','√11','0','−π'],['−6/1','','0/1','']],['相反数',['√36','−√11','0','π'],['6/1','','0/1','']]]);
  add(48,'从 MiB 往下走，点每一级检查乘数。把文件大小增加一倍，再看换算指数是否也要变。',[R('文件大小',1,8,1,' MiB'),C('换到',['MiB','KiB','B'],1)],(n,k)=>{
    return [frame()+['MiB','KiB','B'].map((u,j)=>tap(1,j,at(0,30+49*j,tag(45,0,u,78,k===j?gold:paper)+
      r(2,h=>b(91+h*42,-10,39,20,j>h?teal:muted,3))+tag(264,0,n*1024**j+' '+u,161,k===j?mint:paper)))).join('')+
      T(180,154,n+' × 2 的 '+k*10+' 次方 · 每格乘 1024')+rail(0,n,1,8,179),
      '1 MiB＝1024 KiB，1 KiB＝1024 B。当前数值 '+n*1024**k+'。','每级乘 2¹⁰，两级乘 2²⁰。文件大小乘几，换算结果也乘几，单位间的倍率不变。'];
  });
  for(const [i,first,last,names] of [[49,[-3,2,1],[4,1,3],['a','b']],[50,[-3,1,2],[-3,1,2],['x','y']],[67,[-18,5,2],[6,2,1],['x','y']]]){
    const ratio=i===67,square=i===50;
    add(i,'改变字母次数，切换正负号。把每一列沿竖向合并，看看系数列用的运算与指数列有什么不同。',
      [R(names[0]+' 的起始指数',ratio?2:1,5,first[1]),R(names[1]+' 的起始指数',1,4,first[2]),C('首项符号',['负','正'])],(x,y,k)=>{
        const a=[(k?-1:1)*first[0],x,y],c=square?a:last,q=a.map((v,j)=>j?(ratio?v-c[j]:v+c[j]):ratio?v/c[j]:v*c[j]);
        return [frame()+['系数',...names.map(u=>u+' 指数')].map((u,j)=>T(153+j*81,22,u,76)).join('')+
          [a,c,q].map((z,h)=>at(0,47+h*43,tag(56,0,mono(z,...names),102,h===2?mint:paper)+
            z.map((v,j)=>tag(153+j*81,0,(h===1?(j?ratio?'−':'＋':ratio?'÷':'×')+' ':'')+fmt(v),75,h===0?ivory:h===1?sky:mint)+tick(119+j*81,11,v,j?6:3,inkSign(v))).join(''))).join('')+rail(0,x,ratio?2:1,5),
          mono(a,...names)+(ratio?' ÷ ':' × ')+'('+mono(c,...names)+') ＝ '+mono(q,...names)+'。',
          ratio?'系数相除，同底数幂的指数相减。除式中的 x、y 均非零，指数变成 0 时对应因子为 1。':square?'负系数也要平方。两个相同的单项式相乘，每个指数都加上自身。':'把相同字母上下对齐，指数相加。系数则直接相乘。'];
      });
  }
  add(51,'把半径为 12 的圆分成三个区域。调节两条分界圆包围的累计面积，比较每一环。',[R('内圈累计面积',12,72,48,'π',12),R('中圈累计面积',84,132,108,'π',12),C('边界',['按面积调节','半径三等分'])],(m,n,k)=>{
    const [a,c]=k?[16,64]:[m,n],areas=[a,c-a,144-c],ok=areas.every(x=>x===48);
    return [frame()+[144,c,a].map((s,j)=>d(87,82,6*Math.sqrt(s),[gold,teal,sky][j],slate)).join('')+
      areas.map((v,j)=>tag(257,29+j*44,['内圆','中环','外环'][j]+'　'+v+'π',169,good(v===48))).join('')+
      tabs(2,k,['按面积调节','半径等分']),
      '两处分界半径约为 '+Math.sqrt(a).toFixed(2)+' 和 '+Math.sqrt(c).toFixed(2)+'。'+(ok?'三区面积相同。':'三处还不相等。'),
      '按累计面积 48π、96π、144π 开平方，分界半径应是 √48 和 √96。半径等分时，三处的面积比为 1∶3∶5。'];
  });
  add(52,'点两个根号，看看每走一步边长和面积怎样换位。再改变起始平方数。',[C('起点',['16','81','256','625'],1),C('进度',['原数','开一次','再开一次'])],(j,k)=>{
    const u=j+2,q=[u**4,u*u,u];
    return [frame()+q.map((v,h)=>tap(1,h,at(62+118*h,0,b(-55,10,110,164,'#ffffff44',9)+tag(0,26,h===0?'开始':'√'+q[h-1],99,h===k?gold:paper)+
      (h<=k?b(-Math.sqrt(v)*2,143-Math.sqrt(v)*4,Math.sqrt(v)*4,Math.sqrt(v)*4,h===k?teal:muted,0):'')+T(0,163,h<=k?v:'？',81)))).join('')+
      T(180,190,'面积 '+q[k]+'　边长 '+simplify(q[k])),
      '当前经过 '+k+' 次运算，得到 '+q[k]+'。','每次取非负的算术平方根。第二次要从第一次的结果出发，不能重复对原数开方。'];
  });
  add(53,'保持 3x＋y＝19、x＋2y＝13 成立。给两式各选一个倍数，看看能直接算出哪个式子的值。',[R('第一式倍数',-3,3,1),R('第二式倍数',-3,3,1)],(a,n)=>{
    const u=[3*a,a,19*a],v=[n,2*n,13*n],w=u.map((x,j)=>x+v[j]);
    return [frame()+['x 系数','y 系数','右侧'].map((s,j)=>T(107+j*98,21,s,96)).join('')+
      [u,v,w].map((row,h)=>at(0,46+h*43,T(30,4,h===2?'和':'×'+fmt(h?n:a),53)+row.map((q,j)=>tag(107+j*98,0,fmt(q),93,h===2?mint:h?sky:ivory)+tick(67+j*98,10,q,j===2?.79:6,inkSign(q))).join(''))).join('')+
      rail(1,n,-3,3),
      '相加后 '+(term(w[0])+(w[1]?term(w[1],'y',true):''))+' ＝ '+fmt(w[2])+'。','等式两边都要乘同一倍数，再分别相加。两倍数都是 1 时，可以直接得到 4x＋3y＝32。'];
  });
  add(54,'调节第二个三次项的系数，再试着消去二次项。沿着次数从高到低找第一个非零系数。',[R('第二个三次项系数',-6,3,-3),R('二次项系数',-5,5,5)],(m,n)=>{
    const a=[3+m,n,0,1],degree=3-a.findIndex(x=>x!==0);
    return [frame()+T(180,24,'3x³'+(m?term(m,'x³',true):'')+(n?term(n,'x²',true):'')+'＋1')+
      a.map((q,j)=>at(54+84*j,0,tag(0,53,['x³','x²','x','常数'][j],78,degree===3-j?gold:paper)+l(-36,93,36,93,muted,1)+
        b(Math.min(0,4*q),83,4*Math.abs(q),18,inkSign(q),1)+T(0,130,fmt(q),75))).join('')+rail(0,m,-6,3),
      '合并为 '+polyText(a)+'，次数为 '+degree+'。','合并时系数相反的同类项抵消。若只剩非零常数，次数为 0。'];
  });
  for(const i of [55,56]){
    const two=i===55,letters=two?['a','b']:['x','y','z'],group=two?[[5,2,1],[7,1,1],[3,1,2],[-4,1,0]]:[[5,2,1,0],[-4,2,0,1],[5,1,2,0]];
    const format=([q,...v])=>term(q,v.map((j,h)=>power(letters[h],j)).join(''));
    const labels=group.map((a,h)=>h===2?(two?'3b²a':'5y²x'):format(a));
    add(i,'点选候选项，再改动第一个字母的次数。按字母对齐，检查能否与目标项合并。',
      [C('原候选项',labels),R('调整后 '+letters[0]+' 的次数',0,3,2),C('排序',['打乱前两列','按字母对齐'],1)],(k,m,h)=>{
        const src=group[k],a=[-4,1,2,...(two?[]:[0])],c=[src[0],m,...src.slice(2)],ok=c.slice(1).every((q,j)=>q===a[j+1]);
        return [frame()+T(180,23,labels[k]+'　调整后为 '+format(c))+
          [a,c].map((row,v)=>at(0,55+49*v,tag(60,0,format(row),107)+letters.map((s,j)=>{
            const r0=v&&!h&&j<2?1-j:j,exp=row[r0+1];
            return tap(2,1-h,tag(157+j*80,0,power(letters[r0],exp)||letters[r0]+'⁰',75,good(exp===a[r0+1]))+r(exp,z=>d(144+j*80+8*z,11,2,plum))+tick(126+j*80,15,1+r0,16,h?teal:ochre));
          }).join(''))).join('')+T(180,146,ok?'可合并为 '+format([-4+c[0],...a.slice(1)]):'有字母的次数不同')+rail(1,m,0,3),
          labels[k]+' 调为 '+format(c)+'。'+(h?'按字母顺序比较。':'先看乱序记录。')+(ok?'每个字母的次数都相同。':'系数和书写顺序都不能决定两项能否合并。'),
          '没有写出的字母按次数 0 比较。合并时只加系数，字母部分不变。'];
      });
  }
  add(57,'把 14−8＋3−2 后三项收进一个带减号的括号。分别点两个符号，展开检查。',
    [C('3 前符号',['加三','减三']),C('2 前符号',['加二','减二'],1),R('被减数',10,20,14)],(a,n,m)=>{
      const u=a?-3:3,v=n?-2:2;
      return [frame()+T(180,20,'目标 '+m+' − 8 ＋ 3 − 2')+T(51,64,m+' − (',84)+T(325,64,')',31)+
        [8,u,v].map((q,j)=>{const x=119+76*j;
          return tap(j?j-1:0,j===2?1-n:1-a,tag(x,59,j?sign(q):q,70,j?gold:paper)+l(x,74,x,104,slate)+tag(x,118,sign(-q),68,good(q===[8,-3,2][j])));
        }).join('')+T(47,122,'展开')+rail(2,m,10,20),
        '算得 '+(m-8-u-v)+'，目标 '+(m-7)+'。'+(a&&!n?'各项一致。':'再检查红色项。'),'应减去 (8−3＋2)。去掉减号后的括号时，三个符号都要改变。'];
  });
  add(58,'修改第二张购物单。点选笔的记录，看看收银记录有没有漏记。',[R('乙买本子',0,8,5,'本'),R('乙买笔',0,6,1,'支'),C('合单',['都记','少记乙的笔'],1)],(n,m,k)=>{
    const y=k?2:2+m;
    return [frame()+['甲','乙','合计'].map((s,h)=>at(0,30+48*h,T(35,5,s,50)+
       r([3,n,n+3][h],j=>b(68+14*j,-13,12,23,blue,2)+l(71+j*14,-12,71+j*14,9,paper,.8))+
       r([2,m,y][h],j=>tap(2,1-k,b(236+13*j,-13,7,27,gold,2,ochre,1))))).join('')+
       T(180,156,'本子每本 x 元　笔每支 y 元')+tabs(2,k,['全部合计','漏记乙的笔'],181),
       '合单金额 '+term(n+3)+'＋'+term(y,'y')+'。'+(k&&m?'少计 '+m+' 支笔。':'数量吻合。'),
       '同一种商品的单价相同，份数相加。两张单应付 '+term(n+3)+'＋'+term(2+m,'y')+'。'];
  });
  add(59,'拖动两个字母的指数，改写系数的符号。对比珠子总数和系数。',[R('x 的次数',0,5,2),R('y 的次数',0,5,1),C('系数',['−7','7'])],(x,y,k)=>{
    const q=k?7:-7,s=mono([q,x,y]);
    return [frame()+tag(180,24,'单项式 '+s,212,ivory,ink,18)+tag(52,82,fmt(q),81,k?mint:rose)+
      [x,y].map((v,j)=>T(120,66+j*43,j?'y':'x')+r(5,h=>tap(j,h+1,d(159+h*42,61+j*43,14,h<v?j?teal:blue:paper)))).join('')+
      T(180,144,'系数 '+fmt(q)+'　次数 '+x+' ＋ '+y+' ＝ '+(x+y))+rail(0,x,0,5),
      s+' 的次数为 '+(x+y)+'。','每颗实心珠代表一个字母因子。非零常数的次数是 0。负号属于系数。'];
  });
  add(60,'选择分母，再移动 x。观察哪一个代入值会让分母为 0。对照字母在分子和分母的情况。',[C('式子',['3/x＋2','1/(x＋2)','x/3＋2']),R('代入 x',-5,5,1)],(k,n)=>{
    const top=[3,1,n][k],bottom=[n,n+2,3][k],plus=k!==1;
    return [frame()+T(91,41,fmt(top),103,ink,19)+l(43,54,139,54,slate,2)+tag(91,79,fmt(bottom),98,good(bottom))+
      T(182,61,plus?'＋2':'',51)+tag(278,54,bottom?fmt(top/bottom+(plus?2:0)):'无意义',134,good(bottom))+
      r(11,j=>tap(1,j-5,d(23+j*31.4,124,n===j-5?11:7,k<2&&j===5-2*k?coral:n===j-5?gold:teal)))+
      T(180,150,'x＝'+fmt(n)+(k<2?'　排除 '+(k?'−2':'0'):'　分母恒为 3'))+rail(1,n,-5,5),
      'x＝'+fmt(n)+'，分母为 '+fmt(bottom)+'。'+(k<2?'分母含有字母，代入前要先查分母。':'除以常数 3 等于乘 1/3，所得为整式。'),
      '是否是整式要看原来的结构。即使某一次代入有值，也不能消去原式对分母的限制。'];
  });
  add(62,'改变发走与收到的整箱数，点时间轴看三个时刻。每箱本数相同，怎样用 x 记录？',
    [R('发走',0,9,5,'箱'),R('收到',0,9,8,'箱'),C('盘点',['早晨','发货后','收货后'],2)],(a,n,k)=>{
      const v=[9,9-a,9-a+n][k];
      return [frame()+r(18,h=>at(15+h%9*37,14+Math.floor(h/9)*47,b(0,0,33,39,h<v?h>=9-a&&k===2?gold:sky:paper,3,slate,.9)+(h<v?T(16,26,'x',30):'')))+
        T(180,135,v+' 箱　共 '+term(v)+' 本')+tabs(2,k,['早晨','发货后','收货后']),
        '盘点得到 '+v+' 箱。收发完成后为 (9−'+a+'＋'+n+')x ＝ '+term(9-a+n)+'。','x 表示每箱本数。整箱进出只改变系数。图中黄色是新收到的整箱。'];
  });
  add(63,'点选减号要乘到的项。换掉括号中的常数，再和原式代入同一个 x 比较。',[C('分配',['只乘 x','两项都乘']),R('括号内常数',-6,6,-5),R('代入 x',1,5,2)],(k,n,x)=>{
    const q=k?-n:n;
    return [frame()+T(180,25,'3x ＋ 2 − (x'+sign(n)+')')+tag(53,75,'−1',79,gold)+[0,1].map(j=>
       tap(0,j,l(94,74,174+j*116,74,k||!j?teal:muted,3)+tag(182+j*116,74,j?fmt(q):'−x',96,j&&!k?rose:mint))).join('')+
      tag(180,128,'当前 2x'+sign(2+q),200,sky)+r(x,j=>d(13+j*13,128,5,teal))+rail(1,n,-6,6),
      '代入 '+x+'，原式值 '+(2*x+2-n)+'，当前值 '+(2*x+2+q)+'。','括号前的减号表示把里面每一项乘 −1。常数为 0 时，漏掉一步也可能碰巧得到相同值。'];
  });
  add(64,'把每项乘以 x−1。点中间的整数，切换是否漏乘。拖动 x，观察哪一步需要额外条件。',
    [C('整数项',['漏乘','同乘']),R('代入 x',-2,6,3)],(k,x)=>{
      const value=4+2*(k?x-1:1);
      return [frame()+r(3,j=>at(66+j*114,0,tag(0,24,['4/(x−1)','2','6/(x−1)'][j],108)+
          tap(0,1-k,tag(0,70,j===1&&!k?'未乘':'× (x−1)',104,j===1&&!k?rose:sky))+
          tag(0,111,j===1?k?'2(x−1)':'2':j?'6':'4',101,ivory)))+
        T(180,149,x===1?'原分母为 0，排除该值':'变形后左侧 '+value+'　右侧 6')+rail(1,x,-2,6),
        'x＝'+fmt(x)+'。4/(x−1)＋2＝6/(x−1)。'+(!k?'整数项漏乘，变形不等价。':x===1?'不可代入。':value===6?'代入成立。':'两边不相等。'),
        '先限定 x≠1，得到 4＋2(x−1)＝6，解得 x＝2。漏乘会把等式改成对所有数都成立的 4＋2＝6。'];
    });
  for(const i of [65,66,76]){
    const div=i===66,mixed=i===76,initial=div?4:mixed?4:2;
    add(i,div?'把三项都除以同一个单项式。改变除式的系数，再逐列乘回去。':'点取分配线，把外面的负因数依次乘进去。改变负因数，比较每一项的符号。',
      [R('系数大小',1,6,initial),R('完成项数',1,3,2)],(n,m)=>{
        const input=div?['12x³','−8x²','4x']:mixed?['2x','−3y','1']:['3x²','−x','5'];
        const out=div?[12,-8,4].map((v,h)=>(v<0?'−':'')+exact(Math.abs(v),n)+power('x',2-h)):
          mixed?[term(-2*n),term(3*n,'y'),fmt(-n)]:[term(-3*n,'x³'),term(n,'x²'),term(-5*n)];
        const sign0=div?'÷ ('+term(n)+')':'× ('+term(-n,mixed?'':'x')+')';
        return [frame()+tag(180,21,sign0,150,gold)+r(n,j=>d(15+14*j,23,5,blue))+input.map((v,j)=>tap(1,j+1,l(180,36,62+j*118,58,j<m?teal:muted,2)+
          tag(62+j*118,73,v,108)+tag(62+j*118,125,j<m?out[j]:'？',106,j<m?mint:ivory))).join('')+rail(1,m,1,3),
          '完成 '+m+' 项，第 '+m+' 项是 '+input[m-1]+' '+sign0+' ＝ '+out[m-1]+'。',
          '三项依次为 '+out.join('、')+'。'+(div?'除式中的 x 不能为 0。系数相除，指数相减。':'外面的负号要带进全部三项。')];
      });
  }
  add(69,'把四项排成两行。改动常数项，看看从两行提取后留下的括号是否完全相同。',
    [R('右下角常数',0,12,5),C('分组',['按行','按列'])],(n,k)=>{
    const entries=['xy','2x','3y',n];
    return [frame()+entries.map((v,j)=>tap(1,1-k,tag(60+106*(j%2),45+58*Math.floor(j/2),v,100,(k?j%2:j>1)?ivory:sky))).join('')+
      tag(287,45,k?'y(x＋3)':'x(y＋2)',126,sky)+tag(287,103,k?'2(x＋'+exact(n,2)+')':'3(y＋'+exact(n,3)+')',126,ivory)+
      T(180,147,n===6?'同一括号，可以合并':'使两边的括号完全相同')+rail(0,n,0,12),
      (k?'按列':'按行')+'，右下角 '+n+'。两组'+(n===6?'有相同因式。':'提取后括号不同。'),
      '常数等于 2 × 3 时，两种分法都得到 (x＋3)(y＋2)。'];
  });
  add(71,'把部分 x 项留在乘积外，再将它们一起提入括号。给两种写法代入相同的值。',
    [R('总份数',2,6,4),C('保留在外',['不留','留一项','多加一项'],1),R('代入 x',0,5,2)],(n,k,x)=>{
      const v=n-(k===1?1:0),q=x*x+n*x,h=x*(x+v)+(k?x:0);
      return [frame()+tag(180,22,'目标 x²＋'+term(n),213)+b(22,46,71,65,sky,3)+r(x,j=>b(24+14*j,101,10,6,blue))+T(57,84,'x²',64)+
        r(v,j=>b(98+26*j,46,24,65,mint,2)+T(110+26*j,84,'x'))+
        (k?tag(306,78,'＋x',71,k===2?rose:gold):'')+T(180,143,'x(x＋'+v+')'+(k?'＋x':'')+'　代入后为 '+h+'，目标 '+q)+rail(0,n,2,6),
        'x＝'+x+'，应有 '+n+' 份，目标 '+q+'。'+(k===2?'额外增加了一个 x 项。':k?'展开后相等，最后一步仍是加法。':'展开后相等，最后一步是乘法。'),'只试 x＝0 时，多加一个 x 也不会改变数值。还要展开检查各项，确认整个式子已经写成乘积。'];
    });
  add(72,'把四个角移到同一顶点。变动第一份的数量，检查四个角拼成一周后能否作为凸四边形的内角。',[R('第一角份数',1,12,2),C('选取',['第一角','第二角','第三角','第四角'])],(m,k)=>{
    const counts=[m,3,4,3],total=10+m,portion=360/total,xy=a=>[87+67*Math.sin(a*Math.PI/180),81-67*Math.cos(a*Math.PI/180)];
    let atAngle=0;
    const sectors=counts.map((n,h)=>{
      const a=atAngle;atAngle+=n*portion;
      return tap(1,h,p('M87 81L'+xy(a)+'A67 67 0 '+(n*portion>180?1:0)+' 1 '+xy(atAngle)+'Z',h===k?gold:[sky,mint,rose,muted][h],slate,1)+
        r(n,j=>l(87,81,...xy(a+j*portion),slate,.65))+tag(252,21+38*h,n+' 份　约 '+(portion*n).toFixed(1)+'°',185,h===k?gold:paper));
    }).join('');
    return [frame()+sectors+rail(0,m,1,12),'一份为 360° ÷ '+total+'。第 '+(k+1)+' 角约 '+(counts[k]*portion).toFixed(2)+'°。'+(m>=10?'有角不小于 180°。':'每角都小于 180°。'),
      '凸四边形的内角和等于 360°，每个内角还要小于平角。图中扇形只表示角的大小。'];
  },'四个内角都能用吗？');
  add(73,'给两行都减去第一式的若干倍。点倍数，检查两行的 z 项能否同时消去。',
    [R('第二行减几倍',0,2,1),R('第三行减几倍',0,2,0)],(a,c)=>{
    const first=[1,1,1,9],rows=[first,[2,1,1,14],[1,3,1,15]],coef=[1,a,c];
    return [frame()+['x','y','z','右边'].map((s,h)=>T(106+67*h,19,s,60)).join('')+
      rows.map((arr,h)=>at(0,42+h*43,T(37,4,h?(h===1?'乙':'丙')+'−'+coef[h]+'甲':'甲',70)+
        arr.map((n,j)=>{const q=h?n-first[j]*coef[h]:n;return tap(h===2?1:0,(coef[h]+1)%3,tag(106+j*67,0,fmt(q),62,j===2&&h?good(!q):paper))}).join(''))).join('')+
      T(180,152,'乙为 2x＋y＋z＝14　丙为 x＋3y＋z＝15')+rail(1,c,0,2,179),
      '乙减 '+a+' 倍甲，丙减 '+c+' 倍甲。'+(a===1&&c===1?'两行消去 z，得到 x＝5、2y＝6。':'仍有 z 项，观察浅红色格。'),
      '把 x＋y＋z＝9 分别从另两式中减去，得 x＝5，y＝3。代回第一式求出 z＝1。'];
  });
  add(74,'每件原来赚 7 元，原日销量 30 件。每降 1 元多卖 10 件，改变降价和利润要求，再比较能卖出几件。',[R('降价',0,6,1,'元'),R('最低日利润',180,250,240,'元',10)],(n,k)=>{
    const data=Array.from({length:7},(_,i)=>(7-i)*(30+10*i)),ok=data.flatMap((v,h)=>v>=k?[h]:[]),win=ok.at(-1),u=30+10*n;
    return [frame()+data.map((v,h)=>tap(0,h,b(14+h*48,117-v*.36,40,v*.36,h===n?gold:v>=k?teal:muted,3)+T(34+h*48,108,v,38,h===n||v<k?ink:paper)+T(34+h*48,137,h+' 元',43))).join('')+
      drag(1,l(10,117-k*.36,348,117-k*.36,coral,4,'6 3'),-.36,true)+T(180,157,'卖 '+u+' 件 × '+(7-n)+' 元 ＝ '+data[n]+' 元')+rail(0,n,0,6,180),
      '降价 '+n+' 元后利润 '+data[n]+' 元。满足最低利润的整元降价有 '+ok.join('、')+' 元。'+(n===win?'当前销量最大。':'再看哪一档销量最大。'),
      '达标后再比较销量。当前应降 '+win+' 元，能卖出 '+(30+win*10)+' 件。最低 240 元时，降 1 元和 3 元利润相同。'];
  });
  add(75,'把同一条长度分成六份和八份。两行各取几份？比较先除再乘与先相减再乘的结果。',
    [R('六等份取',1,6,1),R('八等份取',1,8,3),R('总长',24,72,24,'',24)],(a,n,x)=>{
      const u=x*a/6,v=x*n/8;
      return [frame()+[6,8].map((h,j)=>at(13,32+j*70,T(164,-10,(j?n:a)+'/'+h+' × '+x+' ＝ '+(j?v:u))+
        r(h,q=>tap(j,q+1,b(q*334/h,0,334/h-2,30,q<(j?n:a)?j?teal:blue:paper,3))))).join('')+
        T(180,153,'第二行减第一行　'+v+' − '+u+' ＝ '+fmt(v-u))+rail(2,x,24,72,178),
        x+' × ('+n+'/8 − '+a+'/6) ＝ '+fmt(v-u)+'。','分配到每个分数后，先用总数除以分母，再乘分子。两行共用同一总长。'];
  });
  add(77,'调节相同的固定费用，再改每度定价。沿两条柱子观察账单和平均每度费用。',
    [R('固定收费',0,20,0,'元',2),R('每度定价',.4,.8,.5,'元',.1)],(m,n)=>{
      return [frame()+[40,80].map((x,j)=>at(0,45+67*j,T(41,-14,x+' 度',74)+b(82,-30,m*3,24,gold,3)+b(82+m*3,-30,x*n*3,24,teal,3)+
        T(182,16,fmt(x*n+m)+' ÷ '+x+' ＝ '+fmt(n+m/x)+' 元/度',310))).join('')+
        T(180,151,'黄色为固定收费，绿色为用电费用')+rail(0,m,0,20),
        '每度定价 '+fmt(n)+' 元。'+(m?'两次的平均每度费用相差 '+fmt(m/80)+' 元。':'总费用与用电量的比值相同。'),
        '按本题规则，总费用为固定收费加上按用量计的费用。固定收费为零时，总费用与用电量成正比例。'];
  });
  for(const [i,first,low] of [[78,6,2],[79,8,5],[80,7,3]]){
    const scale=i===78?100:10;
    add(i,'动首尾两张数卡，点箭头交换数位。调到指定差值后，检查还有几组数字可用。',
      [R('首位',1,9,first),R('末位',1,9,low),C('箭头',['原顺序','已对调']),R('目标相差份数',0,8,first-low)],(a,n,k,g)=>{
        const u=a*scale+(scale===100?40:0)+n,v=n*scale+(scale===100?40:0)+a;
        const row=q=>String(q).split('').map((x,j,arr)=>tag(180+91*(j-(arr.length-1)/2),0,x,84,arr.length===3&&j===1?paper:+x===a?sky:gold,ink,19)+tick(147+91*(j-(arr.length-1)/2),11,+x,7,plum)).join('');
        return [frame()+at(0,24,row(u))+r(g,h=>d(13,16+h*14,4,teal))+tap(2,1-k,r(2,j=>{const x=(j-.5)*(scale===100?182:91);return l(180+x,41,180+(k?-x:x),89,j?blue:ochre,3)+d(180+(k?-x:x),86,4,j?blue:ochre)}))+
           at(0,107,row(k?v:u))+T(180,149,'原数减对调数　'+u+' − '+v+' ＝ '+fmt(u-v))+rail(1,n,1,9),
           (k?'已对调。':'尚未对调。')+'目标差 '+g*(scale-1)+'，实际差 '+fmt(u-v)+'。'+(a-n===g?'符合目标。':'调节首尾数字。'),
           '差等于首尾数字之差乘 '+(scale-1)+'。'+(scale===100?'中间的 4 不变。':'')+'限定首末两位非零，达到这个目标的有 '+(9-g)+' 组。'];
      },['百位与个位互换，十位还影响差吗？','十位和个位互换，谁更大？','用差值反推两张数字卡'][i-78]);
  }
  add(81,'把米换成纳米，移动十进位标记。先调整系数，再核对数量级。',[R('系数的十分位计数',10,99,42),R('米的指数',-7,-1,-2),C('单位',['米','纳米'])],(a,e,k)=>{
    const power0=e+9*k;
    return [frame()+tag(180,26,fmt(a/10)+' × 10 的 '+e+' 次方 米',278,sky)+tick(54,43,a,2.5,blue)+
     r(16,j=>tap(1,Math.max(-7,Math.min(-1,j-7-9*k)),b(12+j*21,60,18,31,j===power0+7?gold:j>=e+7&&j<=e+16?mint:paper,2)+T(21+j*21,111,fmt(j-7),20)))+
     T(180,145,(k?'纳米':'米')+'的指数 '+power0+'　系数 '+fmt(a/10))+tabs(2,k,['以米为单位','以纳米为单位']),
     '当前数值 '+(a/10*10**power0).toFixed(Math.max(0,1-power0))+' '+(k?'nm':'m')+'。','1 m＝10⁹ nm。换成纳米时数值乘 10⁹，指数加 9，原系数已经在 1 到 10 之间（不含 10）。'];
  });
  add(82,'把 96 个点切成两段，分别装入六个一组的盒子。怎样切才不会留下散点？',[R('左边点数',0,96,91),C('每盒容量',['6','8'])],(x,k)=>{
    const m=k?8:6,rows=[x,96-x],ok=x%m===0;
    return [frame()+rows.map((q,j)=>at(10,13+j*73,T(54,15,q+' ÷ '+m,101)+T(54,43,Math.floor(q/m)+' 余 '+q%m,104)+
       r(96,h=>d(115+(h%24)*9+Math.floor(h%24/m)*3,7+13*Math.floor(h/24),3.6,h>=q?paper:h>=q-q%m?coral:teal)))).join('')+rail(0,x,0,96),
       ok?'两边都整除，商相加得 '+96/m+'。':'两边余数合在一起恰好还能装满一盒。',
       '要分开口算，可以先找 '+m+' 的倍数，例如 72 和 24。拆开的两段合计仍是 96。'];
  });
  add(83,'点要留到最后的数。切换到连乘，观察先凑整会不会改变最后的结果。',[C('运算',['连加','连乘']),C('先选',['前两张','首尾','后两张']),R('中间卡',1,90,73)],(k,j,n)=>{
    const a=k?[25,n,3]:[27,n,18],idx=[[0,1,2],[0,2,1],[1,2,0]][j],op=k?'×':'＋',q=idx.map(i=>a[i]),t=calc(q[0],q[1],op);
    return [frame()+a.map((v,h)=>tap(1,2-h,tag(65+115*h,29,v,105,idx[2]===h?paper:gold)+tick(21+115*h,11,v,1,k?teal:blue))).join('')+
      idx.map((h,i)=>l(65+115*h,45,i===2?277:110,84,muted,3)).join('')+
      tag(110,93,q[0]+op+q[1]+' ＝ '+t,187,mint)+tag(277,93,q[2],115,ivory)+
      T(180,144,t+op+q[2]+' ＝ '+calc(t,q[2],op))+rail(2,n,1,90),
      '先算得 '+t+'，'+(t%100?'还没凑成整百。':'凑成了整百。'),
      '只在同一种运算里交换、结合。加法试 27＋73，乘法试 25×4。点一张卡让它留到最后。'];
  });
  add(84,'把一米绳分成十二格，先剪去一段，再剪去第二段。点选减去两段的和或差，比较余量。',[R('第一段',3,7,4,'格'),R('第二段',1,3,3,'格'),C('括号内',['两段相加','两段相减'])],(a,n,k)=>{
    const left=12-a-n,trial=12-a+(k?n:-n);
    return [frame()+[left,trial].map((q,j)=>at(12,32+j*75,T(168,-9,j?'所列算式 12−('+a+(k?'−':'＋')+n+') ＝ '+q:'实际还剩 '+q+' 格')+
       r(12,h=>b(28*h,0,26,29,h<q?teal:!j&&h<12-a?gold:rose,3)))).join('')+tabs(2,k,['减去和','减去差']),
       '实际剩 '+exact(left,12)+' 米，算式结果 '+exact(trial,12)+' 米。'+(k?'两者不同。':'两者一致。'),
       '连续减去两段，等于一次减去它们的和。若减去差，第二段反被加回去了。'];
  });
  return labs;
})();
