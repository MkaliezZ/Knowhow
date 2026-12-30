// Every registration is keyed by the original mathematics task. The movable
// diagrams explore the quantities, never alter answers or a student's record.
const numbersLabs = (() => {
  const {labs,lab,range:R,choose:C,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,ivory,paper,
    rect:b,dot:d,line:l,path:p,txt:t,place:at,repeat:r,pill,tap,drag,grip,chip}=projectLabKit('numbers-lab');
  const add=(id,title,question,controls,view,check='展开原题验算')=>{
    if(labs[id])throw Error('Duplicate model for '+id);
    lab(id,title,'num-'+id.slice(5),question,controls,check,(values,show)=>view(...values,show));
  };
  const fmt=(n,k=2)=>+n.toFixed(k),sign=n=>n>0?'+'+n:String(n);
  const band=(s,c=ink)=>pill(180,178,338,s,c);
  const label=(x,y,s,c=ink,size=14)=>t(x,y,s,c,Math.min(size,Math.max(10,186/(String(s).length||1))));
  const note=(x,y,s,c=ink)=>t(x,y,s,c,13);
  const panel=(x,y,w,h,c=paper)=>b(x,y,w,h,c,10,'#c8dfda',1);
  const tabs=(i,v,arr,y=177,span=336,x=180)=>arr.map((s,k)=>tap(i,k,chip(x+span*((k+.5)/arr.length-.5),y,span/arr.length-6,s,k===v))).join('');
  const rail=(i,v,lo,hi,y=172,left=50,w=260)=>{
    if(hi-lo===1&&w===260){left=106;w=148;}
    const unit=w/(hi-lo),u=left+(v-lo)*unit;
    return l(left,y,left+w,y,'#c2d9d4',5)+l(left,y,u,y,teal,5)+txt(left-24,y+5,lo,47,ink,14)+txt(left+w+24,y+5,hi,47,ink,14)+grip(u,y,i,unit);
  };
  const meter=(x,y,w,value,total,c=teal,h=16)=>b(x,y,w,h,'#e5efec',4)+b(x,y,Math.max(0,Math.min(1,value/total))*w,h,c,4);
  const tag=(x,y,s,col=jade,w=100)=>pill(x,y,w,s,col);
  const rows=(names,k,i=0)=>tabs(i,k,names,175);
  const pairs=(n,fn)=>r(n,j=>at(180+((j+.5)/n-.5)*344,0,fn(j)));
  const wire=(pts,c=ink,w=2,dash='')=>'<polyline points="'+pts.join(' ')+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-dasharray="'+dash+'" stroke-linejoin="round" stroke-linecap="round"/>';
  const arrow=(from,to,c=jade,dash='')=>wire([from,to],c,2.7,dash)+at(...to,p('M0 0L-10-5V5Z',c),1,Math.atan2(to[1]-from[1],to[0]-from[0])*180/Math.PI);
  const info=(title,s)=>t(180,28,title,ink,17)+t(180,139,s,jade,14);
  const warm='#f5d5a4',grass='#93cfac',pool='#9ed5e8',night='#133e50';

  const rel=(a,q)=>Math.abs(a-q)<1e-8?'＝':a<q?'＜':'＞';
  const names=['个','十','百','千','万','十万','百万','千万','亿','十亿','百亿','千亿'];
  const place=n=>names[n]+'位',dig=(a,j)=>Math.floor(a/10**j)%10;
  const txt=(x,y,s,w,c=ink,size=15)=>t(x,y,s,c,Math.min(size,w/Array.from(String(s)).reduce((a,j)=>a+(/[\u4e00-\u9fff]/.test(j)?1.02:.66),0)));
  const pair=(x,y,s,c=jade)=>tag(x,y,s,c,146);
  const grid=(x,y,h,cols,rows,fn)=>r(cols*rows,j=>fn(x+j%cols*h,y+Math.floor(j/cols)*h,j));
  const bead=(x,y,w,c=gold)=>d(x,y+1.3,w,'#26495726')+d(x,y,w,c,ink,1)+d(x-.34*w,y-.38*w,w*.23,'#fff9');
  const frame=(x,y,w,h,col=paper)=>panel(x,y,w,h,col)+l(x+10,y+3,x+w-10,y+3,'#ffffff8a',2);
  const steps=(id,title,prompt,items,draw,start=0)=>add(id,title,prompt,[C('查看',items,start)],(v,show)=>{
    const [art,summary,proof]=draw(v,show);return [art+rows(items,v),summary,proof];
  });
  const travel=(id,title,question,label,min,max,start,fn,unit='',step=1)=>add(id,title,question,[R(label,min,max,start,unit,step)],(v,show)=>{
    const [art,summary,proof]=fn(v,show);return [art+rail(0,v,min,max),summary,proof];
  });

  const point=(i,x,y,unit,c=gold)=>drag(i,bead(x,y,8,c)+d(x,y,20,'transparent'),unit);
  const rule=(x,op,y)=>op==='≥'?x>=y-1e-8:op==='≤'?x<=y+1e-8:op==='＞'?x>y+1e-8:op==='＜'?x<y-1e-8:Math.abs(x-y)<1e-8;
  const varTerm=(a,x='x')=>!a?'':a===1?x:a===-1?'−'+x:(a<0?'−':'')+Math.abs(a)+x;
  const signed=(n,isFirst=false)=>n?(n>0?(isFirst?'':'＋'):'−')+Math.abs(n):'';
  const polynomial=(a,q,c)=>varTerm(a,'x²')+(q>0&&a?'＋':'')+varTerm(q)+signed(c,!a&&!q)||'0';
  const equation=(id,title,task,states,why)=>travel(id,title,task+' 拖动步骤逐行核对。','步骤',1,states.length,1,v=>{
    const [expr,act,remark]=states[v-1];
    return [frame(8,9,344,138)+tag(180,33,act,ink,265)+b(21,59,318,51,sky,6)+
      txt(180,91,expr,302,ink,18)+txt(180,135,remark,316,jade,14),expr+'。'+remark+'。',why];
  });
  // Bounds are supplied by the task. A null limit is an unbounded ray.
  const intervalArt=(lo,hi,step,v,lower,upper,lc,hc,integer,text)=>{
    const X=q=>38+284*(q-lo)/(hi-lo),a=lower===null?22:X(lower),z=upper===null?338:X(upper),c=jade;
    const within=q=>(lower===null||rule(q,lc?'≥':'＞',lower))&&(upper===null||rule(q,hc?'≤':'＜',upper));
    const tip=(u,left)=>at(u,84,p('M0 0L-9-6V6Z',c),1,left?180:0);
    const bound=(q,closed,left)=>q===null?tip(left?a:z,left):d(X(q),84,7,closed?c:paper,c,2.4)+txt(X(q),119,q,52,ink,14);
    const ticks=Math.floor((hi-lo)/step+.01);
    return frame(8,9,344,138)+txt(180,34,text,300,ink,16)+l(20,84,340,84,'#b6cece',2)+
      (ticks<35?r(ticks+1,i=>l(X(lo+i*step),78,X(lo+i*step),90,'#8db8b6',1.2)):'')+
      (integer?r(hi-lo+1,i=>within(lo+i)?d(X(lo+i),84,4.5,c):''):l(a,84,z,84,c,5))+
      bound(lower,lc,true)+bound(upper,hc,false)+
      (lower===null&&upper===null?note(180,120,'所有实数'):upper!==null&&lower!==null&&Math.abs(X(upper)-X(lower))<42?'':note(180,140,integer?'绿点表示整数解':'空心不取 · 实心可取'))+
      l(X(v),65,X(v),72,ochre,1.7)+point(0,X(v),56,284/(hi-lo),within(v)?gold:warm);
  };
  const interval=(id,task,symbol,lo,hi,start,step,a,z,closed,why,test=null,integer=false)=>{
    const lc=closed[0]==='[',hc=closed[1]===']';
    travel(id,'数轴上哪些点满足条件？',task+' 拖动黄点，查看边界能不能取。',symbol,lo,hi,start,v=>{
      const ok=(a===null||rule(v,lc?'≥':'＞',a))&&(z===null||rule(v,hc?'≤':'＜',z));
      const details=test?test(v):symbol+'＝'+v;
      return [intervalArt(lo,hi,step,v,a,z,lc,hc,integer,details),symbol+'＝'+v+' '+(ok?'在允许范围内。':'不在允许范围内。')+details+'。',why];
    },'',step);
  };
  interval('math.linear-inequality-sign','−2x＞8。看看 x 变大时，左边怎样变化。','x',-8,0,-4,.5,null,-4,'()','同除以负数 −2，方向反转，得到 x＜−4。−4 代入时仅相等。',v=>'−2x ＝ '+(-2*v)+'　'+rel(-2*v,8)+' 8');
  interval('math.inequality-integer-endpoint','n 是整数，且 n＞4。找到最左边的绿色整数点。','n',1,9,4,1,4,null,'()','4 不符合严格大于，最小的整数是 5。',null,true);
  interval('math.translate-inequality-verbal-ceilings-floors-and-strictly','行李质量至多 15 千克。图中质量按非负数表示。','m',0,20,15,.5,0,15,'[]','至多允许刚好 15 千克。上限写成 m≤15，在这个情境里 m 也不能为负。',v=>'行李 '+v+' 千克');
  interval('math.test-inequality-solution-and-distinguish-from-whole-set','把候选值 3 代入 3x＋1＞10。','x',0,6,3,.5,3,null,'()','3×3＋1＝10，达到了边界却没有超过。解集为 x＞3。',v=>'3x＋1 ＝ '+(3*v+1)+'　'+rel(3*v+1,10)+' 10');
  interval('math.inequality-halfline-number-line-open-or-closed-endpoint','x＞−2。观察 −2 和右侧各点的取舍。','x',-6,2,-2,.5,-2,null,'()','严格大于用空心点，较大的数在右边，所以从 −2 向右延伸。');
  interval('math.solve-linear-inequality-with-variables-on-both-sides','比较 5x＋1 与 2x＋10，要求左边不大于右边。','x',0,6,3,.5,null,3,'(]','移项得到 3x≤9，除以正数 3 后得到 x≤3。',v=>'左 '+(5*v+1)+' '+rel(5*v+1,2*v+10)+' 右 '+(2*v+10));
  interval('math.clear-constant-denominators-in-inequality-with-positive-lcm','(x−1)/2≤3 的两边同时乘 2。','x',3,11,7,.5,null,7,'(]','乘正数 2，方向不变，得到 x−1≤6，继续得 x≤7。',v=>'x−1 ＝ '+(v-1)+'　'+rel(v-1,6)+' 6');
  interval('math.inequality-constant-true-false-after-variables-cancel','3x＋5＜3x＋8。切换正、负或零试一试。','x',-6,6,0,.5,null,null,'()','同时减去 3x 后只剩 5＜8，恒成立。每个实数都是解。',v=>'左 '+(3*v+5)+' ＜ 右 '+(3*v+8));
  interval('math.two-sided-inequality-match-bounds-and-endpoint-inclusion','气温高于 4 ℃，且最多 12 ℃。哪一端可以取？','t',0,16,4,.5,4,12,'(]','“高于”不含 4，“最多”包括 12，合在一起是 4＜t≤12。',v=>'气温 '+v+' ℃');
  interval('math.intersect-linear-inequality-rays-including-empty-and-singleton','同时检查 x＞−4 和 x≥2，再看公共部分。','x',-6,6,2,.5,2,null,'[)','x≥2 的每一个数都大于 −4，所以公共解为 x≥2。',v=>'x＞−4 '+(v>-4?'成立':'不成立')+'　x≥2 '+(v>=2?'成立':'不成立'));
  interval('math.solve-each-linear-inequality-then-check-common-boundaries','2x−1＞3 与 x＋2≤7 要同时成立。','x',0,7,2,.5,2,5,'(]','分别得到 x＞2 与 x≤5。公共部分是 2＜x≤5。',v=>'2x−1＝'+(2*v-1)+'　x＋2＝'+(v+2));
  interval('math.model-simultaneous-capacity-and-budget-with-intersection','按每件 8 元订货，最多花 80 元且至少订 6 件。','n',0,14,6,1,6,10,'[]','n≥6 且 8n≤80，得到 6、7、8、9、10 五种整数选择。',v=>v+' 件共 '+8*v+' 元',true);
  interval('math.shrink-a-secret-integer-range-after-each-comparison','候选整数在 −8 至 8，猜 0 得到“猜小了”。','候选',-8,8,0,1,0,8,'(]','原范围内大于 0 的整数为 1 到 8，还剩八个。',null,true);
  interval('math.determine-the-strict-speed-needed-to-finish-first','甲剩 90 米，速度每秒 6 米。乙要比甲先到。图中以剩余用时非负为前提。','乙用时',0,20,15,1,0,15,'[)','甲还需 90÷6＝15 秒。乙必须少于 15 秒，刚好 15 秒只能同时到。',v=>'乙 '+v+' 秒　甲 15 秒');
  interval('math.upper-bound-speed-sign','用 v 表示每小时行驶的千米数，题中要求不超过 40。','v',0,60,40,2,0,40,'[]','速度为非负量，题中的上限关系为 v≤40。',v=>v+' 千米/时');
  interval('math.bnu-eight-lower-limit','校内跑步日志写着“每秒不超过 4 米”。图中只读条件。','v',0,6,4,.2,0,4,'[]','用 v 表示非负速度，“不超过”包含端点，写作 v≤4。',v=>v+' 米/秒');
  interval('math.bnu-eight-lower-symbol','观察日志写着至少发现 12 只。图中只标整数。','n',7,17,12,1,12,null,'[)','“至少”既可以等于 12，也可以大于 12，写成 n≥12。',v=>'观察数量 '+v+' 只',true);
  interval('math.bnu-eight-lower-quotient','对 −5x＜20，看看边界两侧分别给出什么关系。','x',-8,0,-4,.5,-4,null,'()','同除以 −5，要反向，得到 x＞−4。',v=>'−5x ＝ '+(-5*v)+'　'+rel(-5*v,20)+' 20');
  interval('math.bnu-eight-lower-endpoints','−2 处空心点只向右延伸，对应哪个条件？','x',-5,5,-2,.5,-2,null,'()','不取 −2，取右侧所有实数，所以是 x＞−2。');
  interval('math.bnu-eight-lower-labels','模型允许的总高度不超过 2.8 米。拖动厘米数换算。','厘米',0,320,280,10,0,280,'[]','1 米等于 100 厘米，2.8 米就是 280 厘米，“不超过”保留等号。',v=>v+' 厘米 ＝ '+fmt(v/100)+' 米');
  interval('math.bnu-eight-lower-discount','进价 120 元，每件收益至少 24 元。按题设只计进价与售价。','售价',120,160,144,1,144,null,'[)','售价减去 120 至少为 24，故售价不低于 144 元。',v=>'收益 '+(v-120)+' 元');
  interval('math.bnu-eight-lower-overlap','同时满足 x＞−3 和 x≤2 的整数，用绿色标出。','x',-6,5,-3,1,-3,2,'(]','可取 −2、−1、0、1、2，共 5 个整数。',null,true);
  interval('math.bnu-eight-lower-thickness','纸条原长 12 毫米，每接一段长 2 毫米。要求严格在 20 到 30 毫米之间。','段数',0,12,5,1,4,9,'()','20＜12＋2n＜30，得 4＜n＜9。整数 n 最小为 5。',v=>'总长 '+(12+2*v)+' 毫米',true);
  interval('math.bnu-eight-lower-cargo','20 箱书总质量至少 120 千克，至多 160 千克，每箱质量相同。','每箱',4,10,8,.2,6,8,'[]','120≤20x≤160，得到 6≤x≤8，每箱最多 8 千克。',v=>'总质量 '+fmt(20*v)+' 千克');
  interval('math.bnu-eight-lower-bounds','合并 2x＋1≥−3 和 x＋4＜9。数一数几个端点是实心。','x',-5,8,-2,.5,-2,5,'[)','解集为 −2≤x＜5。左端取，右端不取，只有一个实心端点。',v=>'2x＋1＝'+(2*v+1)+'　x＋4＝'+(v+4));
  const budget=(id,task,noun,base,unit,target,mode,start,why,amount='元')=>{
    const threshold=(target-base)/unit,upper=Math.ceil(threshold)+3,lower=Math.max(0,Math.floor(threshold)-4);
    travel(id,'整份限制怎样影响边界？',task+' 拖动整数数量，竖线表示题中的界值。',noun,lower,upper,start,v=>{
      const value=base+unit*v,scale=285/(base+unit*upper),x=34+target*scale;
      return [frame(9,9,342,138)+txt(180,39,base+' ＋ '+unit+' × '+v+' ＝ '+value,313,ink,18)+b(34,62,base*scale,30,sky,3)+
        r(upper,i=>b(34+base*scale+i*unit*scale,62,Math.max(.6,unit*scale-1),30,i<v?teal:'#e6efea',1))+
        l(x,51,x,110,coral,2.3)+txt(180,132,'界值 '+target+' '+amount,310,coral,15),
        '当前总量 '+value+amount+'，'+(rule(value,mode,target)?'符合':'不符合')+'“'+mode+target+amount+'”。',why];
    });
  };
  budget('math.model-linear-threshold-with-fixed-part-and-unit-change','固定收费 20 元，每人另收 9 元，合计不超过 80 元。','人数',20,9,80,'≤',6,'20＋9n≤80。6 人收 74 元，7 人收 83 元，最多 6 人。');
  budget('math.bnu-seven-upper-checkroot','每组 6 人，另外留 2 名记录员，共有 38 人。','组数',2,6,38,'＝',5,'6n＋2＝38，先去掉记录员，36 人分成 6 组。','人');
  budget('math.plan-additional-plantings-against-a-net-absorption-target','模型原有 33 千克净吸收量。每增加一株，模型本月增加 4 千克，目标 50 千克。','增加株数',33,4,50,'≥',4,'33＋4n≥50，4 株只到 49，5 株到 53，至少增加 5 株。','千克');
  budget('math.bnu-eight-upper-print','制版费 35 元，随后每份 3 元，预算为 150 元。','印刷份数',35,3,150,'≤',38,'35＋3n≤150。印 38 份需 149 元，39 份需 152 元，最多 38 份。');
  budget('math.bnu-eight-lower-budget','班费 400 元，先付运费 18 元，再用余款买每本 15 元的书。','本数',18,15,400,'≤',25,'18＋15n≤400。买 25 本需 393 元，26 本需 408 元，最多 25 本。');
  const changeOrder=(id,title,task,origin,target,factors,why)=>travel(id,title,task+' 数轴上的两个点使用同一刻度。','步骤',1,factors.length,1,v=>{
    const [factor,shift,act]=factors[v-1],a=origin*factor+shift,q=target*factor+shift;
    const low=Math.min(origin,target,a,q)-2,high=Math.max(origin,target,a,q)+2,X=u=>34+292*(u-low)/(high-low);
    return [frame(9,9,342,138)+tag(180,32,act,ink,200)+l(24,95,336,95,ink,2)+l(X(0),86,X(0),105,ink,1.3)+
      d(X(a),95,7,blue)+d(X(q),95,7,jade)+note(X(a),76,a,blue)+note(X(q),123,q,jade),
      '原来 '+origin+rel(origin,target)+target+'，现在 '+a+rel(a,q)+q+'。',why];
  });
  changeOrder('math.inequality-add-or-scale-by-positive-preserve-order','同时减去八，先后会变吗？','取 a＝2、b＝6 作例子，观察平移前后。',2,6,[[1,0,'原来 a＜b'],[1,-8,'两边同时减 8']],'两数同向移动相同距离，差不变，所以 a−8＜b−8。');
  changeOrder('math.bnu-eight-lower-rules','从 −2＜5 同时减去 7','拖动一步，让两个点都向左平移七个单位。',-2,5,[[1,0,'−2 ＜ 5'],[1,-7,'两边同时减 7']],'右端 5−7＝−2，左端 −2−7＝−9，得到 −9＜−2。');
  changeOrder('math.bnu-eight-lower-ordered','两个数都加十二，差是多少？','用 m＝10、n＝1 表示一组相差 9 的数。',10,1,[[1,0,'原来 m−n＝9'],[1,12,'两边同时加 12']],'(m＋12)−(n＋12)＝m−n＝9。');
  changeOrder('math.bnu-eight-lower-changes','乘负数，方向为什么反过来？','取满足 x＜−2 的一个值 x＝−4，观察两次变换。',-4,-2,[[1,0,'原来 −4＜−2'],[-1,0,'先取两数的相反数'],[-3,0,'再同时乘 3']],'取相反数后顺序反转，乘正数 3 保持顺序，因此 −3x＞6。');
  equation('math.equivalent-system-replace-one-row-and-recover','消元得到 2x＝10 后保留哪条？','原方程组为 x＋y＝8，x−y＝2。',[
    ['(x＋y)＋(x−y)＝8＋2','两式相加','得到 2x＝10'],['2x＝10，x＋y＝8','只替换第二式','保留第一式对 y 的限制'],['2x−(x＋y)＝10−8','两式相减还原','恢复 x−y＝2']],'解 x＝5，y＝3。若只留下 2x＝10，y 将失去约束，不能还原。');
  equation('math.interpret-elimination-identity-versus-contradiction','为什么消元后会得到矛盾？','比较 x＋2y＝8 和 2x＋4y＝20。',[
    ['2x＋4y＝16','把第一式两边乘 2','与第二式左边相同'],['(2x＋4y)−(2x＋4y)＝20−16','第二式减去第一式的两倍','左边始终为 0'],['0＝4　矛盾','检查结果','没有数对能同时满足']],'同一表达式不可能同时等于 16 和 20，原方程组无解。');
  equation('math.audit-two-sign-reversals-in-an-inequality-argument','两次反向为什么都不能漏？','从 (−2x＋6)÷(−2)＞0 开始，逐次查看不等号。',[
    ['−2x＋6＜0','两边同乘 −2','第一次反向'],['−2x＜−6','两边同时减 6','方向保持不变'],['x＞3','两边同除以 −2','第二次反向']],'小川两次都漏掉反向，最后结果碰巧正确，推理过程仍需改正。');
  equation('math.bnu-eight-lower-denominator','去分母时常数项也要乘吗？','先看 x÷3＋2＜x÷4＋5 的每一项。',[
    ['12×(x/3＋2)＜12×(x/4＋5)','两边同乘 12','乘正数不反向'],['4x＋24＜3x＋60','分别展开','左端常数 2×12＝24'],['x＜36','两边同减 3x 与 24','保留严格小于']],'常数 2 也在被乘的整个左边内，不能只乘带分母的项。');
  const classify=(id,exprs,notes,why)=>steps(id,'先看符号，再看未知数的次数','切换原题的式子，查看是否只含一个未知数且最高次数为 1。',exprs.map((_,i)=>'式 '+(i+1)),v=>[
    frame(9,9,342,138)+txt(180,59,exprs[v],298,ink,24)+arrow([180,69],[180,91])+txt(180,127,notes[v],309,jade,16),exprs[v]+'，'+notes[v]+'。',why]);
  classify('math.one-variable-linear-inequality-identify-after-simplification',['x＋y≥3','4x＋1≤9','x²−4＞0'],['有两个未知数','一个未知数，最高次数为 1','最高次数为 2'],'4x＋1≤9 是一元一次不等式，整理得 x≤2。');
  classify('math.bnu-eight-lower-type',['x²＞4','3x−2≤1','x＋y＜8','2x＋5＝0'],['含二次项','一元一次不等式','含两个未知数','是等式'],'3x−2≤1 只有一个未知数，最高次数为 1，且用不等号连接。');

  const bar=(y,name,a,q,max,unit='',color=jade)=>txt(45,y+5,name,65,ink,13)+b(80,y-12,186,24,'#e8f0f1',4)+
    b(80,y-12,186*a/max,24,color,4)+(q?b(80+186*a/max,y-12,186*q/max,24,gold,3):'')+
    txt(309,y+5,fmt(a+q,4)+unit,69,ink,14);
  const twoRows=(id,title,task,unitName,lo,hi,start,mx,func,why,inc=1)=>travel(id,title,task+' 两行长度采用相同刻度。',unitName,lo,hi,start,v=>{
    const [expr,A,B,reply]=func(v);
    return [frame(9,8,342,139)+txt(180,36,expr,312,ink,16)+bar(71,A[0],A[1],A[2],mx,A[3])+bar(116,B[0],B[1],B[2],mx,B[3],blue),reply,why];
  },'',inc);
  twoRows('math.compare-two-affine-plans-over-usage-ranges','两种计费什么时候相等？','甲先付 18 元，每次 2 元。乙先付 9 元，每次 5 元。黄色表示按次收取的部分。','次数',0,10,3,59,v=>[
    '甲 18＋2n　乙 9＋5n',['甲',18,2*v,'元'],['乙',9,5*v,'元'],'甲 '+(18+2*v)+' 元，乙 '+(9+5*v)+' 元。'+(v>3?'甲严格更便宜。':v===3?'两者相同。':'乙更便宜。')],
    '18＋2n＜9＋5n，化简为 n＞3。次数为整数时，从 4 次开始。');
  travel('math.solve-tiered-inequality-within-each-rule-range','第二档的不等式解能直接用吗？','头 3 小时按每小时 4 元。超过 3 小时的部分按每小时 2 元。拖时间比较两个条件。','小时',0,5,2,v=>[
    frame(9,9,342,138)+tag(180,30,v<=3?'第一档':'第二档',ink,103)+note(74,77,'第二档要求')+note(74,125,'由费用推出')+
    r(2,j=>l(140,69+j*50,321,69+j*50,'#b4cbd1',2))+
    arrow([248,69],[325,69])+d(248,69,6,paper,jade,2)+note(243,53,3)+arrow([212,119],[135,119],blue)+d(212,119,6,blue)+note(212,140,2)+
    l(140+36*v,56,140+36*v,129,ochre,2),
    v+' 小时按实际档位需 '+fmt(v<=3?v*4:12+2*(v-3))+' 元。'+(v<=3?'尚未进入第二档。':'第二档已经超过 10 元。'),
    '第二档的式子 12＋2(x−3)≤10 给出 x≤2，但第二档要求 x＞3，两个条件没有交集。'],'',.5);
  travel('math.find-the-forward-count-needed-for-a-random-walk-with-unequal-step-lengths','四次前进，两次后退，终点在哪里？','按一条可能顺序回放。每次前进一格或后退两格，次序不影响最后的和。','次数',0,6,3,v=>{
    const seq=[0,1,2,0,1,2,0],X=i=>46+i*44,Y=n=>102-32*n;
    return [frame(9,8,342,139)+r(3,i=>l(42,Y(i),322,Y(i),'#d5e3e4',2)+note(24,Y(i)+5,i))+
      (v?wire(seq.slice(0,v+1).map((n,i)=>[X(i),Y(n)]),jade,3):'')+
      r(7,j=>note(X(j),131,'第'+j+'次')+(j<=v?bead(X(j),Y(seq[j]),j===v?8:5,j===v?gold:grass):'')),
      '第 '+v+' 次后位置为 '+seq[v]+'。','4×1＋2×(−2)＝0，抵消后回到出发处。'];
  });
  travel('math.maximize-higher-priced-prizes-under-a-budget','总件数不变，换一件多付多少？','40 件奖品中，每件徽章 3 元，每本笔记本 8 元。图中黄色为笔记本。','笔记本',0,40,1,v=>[
    frame(9,8,342,140)+grid(35,16,21,10,4,(x,y,i)=>b(x,y,18,18,i<v?gold:teal,3))+
      note(289,47,'徽章 '+(40-v))+note(289,83,'本子 '+v)+txt(180,130,'3×'+(40-v)+' ＋ 8×'+v+' ＝ '+(120+5*v),312,ink,16),
    '总费用 '+(120+5*v)+' 元，比全部选徽章多 '+5*v+' 元。','换一件时一本笔记本增加 8 元，撤去一件徽章减少 3 元，净增 5 元。']);
  travel('math.find-minimum-green-area-with-changing-denominator','百分之三十五以哪个面积为基准？','旧面积 80 平方千米，新增 20 平方千米。每小格一平方千米，绿色表示绿地，橙框是新增部分。','绿地面积',0,100,35,v=>[
    frame(10,8,340,139)+grid(25,16,12.8,10,10,(x,y,i)=>b(x,y,11,11,i<v?jade:sky,2))+
      b(23,117,130,27,'none',3,ochre,1.6)+note(248,42,'总面积 100')+t(248,83,v+'%',jade,24)+note(248,122,'目标至少 35%'),
    '按扩大后的 100 平方千米为基准，绿地率是 '+v+'%。','(80＋20)×35%＝35 平方千米。绿地率按整个新区计算。']);
  travel('math.distinguish-journey-bounds-from-attainable-times','范围内的每个时长都有路线吗？','三条路线分别长 60、75、90 千米，平均速度都为每小时 30 千米。拖动候选时间。','用时',2,3,2.2,v=>{
    const x=45+(v-2)*270,m=fmt(v*30,4),exists=[60,75,90].includes(m);
    return [frame(8,8,344,140)+l(45,85,315,85,teal,3)+r(3,i=>d(45+135*i,85,8,blue)+note(45+135*i,121,60+i*15+' 千米'))+
      point(0,x,57,270)+l(x,67,x,78,ochre,2)+note(180,30,'候选里程 '+m+' 千米'),
      v+' 小时对应 '+m+' 千米，清单中'+(exists?'有':'没有')+'这条路线。','上下界只限制范围。实际时长是 2、2.5、3 小时。2.2 小时对应 66 千米，不在清单内。'];
  },'小时',.1);
  travel('math.interpret-cleared-rational-equation-as-identity-or-contradiction-on-domain','分子分母相同，哪一点仍要排除？','拖动 x，比较 (x−2)/(x−2) 中分子和分母的值。空心圆处原式无定义。','x',-1,5,2,v=>[
    frame(9,8,342,139)+t(100,45,v-2,ink,18)+l(61,57,139,57,ink,2)+t(100,81,v-2,v===2?coral:ink,18)+
    tag(234,58,v===2?'分母为零':'商为 1',v===2?coral:jade,119)+l(30,118,330,118,teal,5)+
    d(180,118,7,paper,jade,2)+note(180,142,2)+point(0,180+50*(v-2),97,50),
    v===2?'x＝2 时分母为 0，不能相除。':'分子与分母同为 '+(v-2)+'，商为 1。','先排除 x＝2。其余实数代入时分子分母相同且非零，解集为 x≠2。'],'',.5);
  travel('math.bnu-eight-upper-refine','九拆成两个正整数，有几种有序解？','移动 x，y 随之变成 9−x。黄色标记当前一组，绿色底框表示 x＜y。','x',1,8,4,v=>[
    frame(8,9,344,138)+r(8,i=>tap(0,i+1,b(18+i*41,26,37,97,i<4?mint:sky,6,i+1===v?ochre:paper,i+1===v?3:1)+
      t(36+41*i,57,i+1,ink,17)+note(36+41*i,79,i<4?'＜':'＞')+t(36+41*i,105,8-i,blue,17)))+note(180,142,'上行为 x，下行为 y'),
    '当前 (x, y)＝('+v+', '+(9-v)+')，'+(v<=4?'满足':'不满足')+' x＜y。','x＜9−x 给出 2x＜9。正整数 x 可取 1、2、3、4，共四组有序解。']);
  steps('math.bnu-eight-lower-membership','把四张数字卡代入 x＋3＞7','选择一张卡，看它加上 3 后与 7 的关系。',['2','4','5','7'],k=>{
    const a=[2,4,5,7],n=a[k];
    return [pairs(4,i=>tap(0,i,b(-35,15,70,121,i===k?ivory:paper,6,i===k?ochre:teal,1.6)+t(0,48,a[i],ink,24)+note(0,77,'＋3')+
      t(0,111,a[i]+3,a[i]>4?jade:blue,21))),n+'＋3＝'+(n+3)+'，'+(n+3)+rel(n+3,7)+'7。','需要 x＞4，所以 5 和 7 两张卡满足。4 只能使两边相等。'];
  });
  travel('math.bnu-eight-lower-weaker','两个右向区间从哪里开始重合？','上行是 x＞6，下行是 x＞m，最下方显示交集。拖动 m 找出交集保持原样的最大值。','m',0,10,6,v=>[
    frame(8,8,344,139)+[6,v,Math.max(6,v)].map((n,j)=>note(49,42+j*41,['x＞6','x＞m','交集'][j])+arrow([95+19*n,36+41*j],[326,36+41*j],j===2?blue:jade)+
    d(95+19*n,36+41*j,6,paper,ink,2)+note(77+19*n,41+41*j,n)).join(''),
    '实际交集是 x＞'+Math.max(6,v)+'。'+(v<=6?'与 x＞6 相同。':'交集比要求小。'),'只有 m≤6 时，两个下界中较大的仍是 6。因此最大 m 为 6。'],'',.5);
  travel('math.bnu-eight-lower-recover','改变 a，开端点怎样移动？','比较 2x＜a 和 x＜7 的端点。上、下两条线上的空心点重合时横坐标相同。','a',6,20,12,v=>[
    frame(8,9,344,138)+[v/2,7].map((n,i)=>arrow([52+24*n,61+56*i],[30,61+56*i],i?blue:jade)+d(52+24*n,61+56*i,7,paper,ink,1.8)+
      txt(180,39+56*i,(i?'目标':'当前')+'　x＜'+n,285,ink,16)).join(''),
    '2x＜'+v+' 等价于 x＜'+v/2+'。'+(v===14?'两个端点相同。':''),'两边同除以 2，解集 x＜a/2。要 a/2＝7，故 a＝14。']);
  const ptLabel=(P,name,dx=0,dy=-9)=>d(...P,3.6,ink)+note(P[0]+dx,P[1]+dy,name);
  const segment=(A,B,c=jade,w=2.5)=>l(...A,...B,c,w);
  const lerp=(a,b,k)=>[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k];
  const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
  steps('math.prove-a-strict-opposite-angle-comparison-with-a-reflected-angle-and-an-exterior-angle','翻折后，哪一个角成为外角？','沿 AE 翻折，C 落在 AB 内的 D。依次高亮图中相等的角和外角对应的三角形。',['折叠','看外角','比较'],k=>{
    const A=[97,22],B=[323,126],C=[29,126],a=dist(A,C),q=dist(A,B),D=lerp(A,B,a/q),E=lerp(C,B,a/(a+q));
    return [frame(8,8,344,139)+p('M'+(k===0?[A,C,E]:[D,B,E]).join('L')+'Z',k===0?sky:mint)+wire([A,B,C,A])+segment(A,E,blue)+segment(D,E,blue)+
      (k===0?wire([C,D],ochre,1.8,'4 4'):wire([A,D,E],coral,3.6))+(k===2?wire([D,B,E],jade,3.6):'')+
      ptLabel(A,'A',-14,3)+ptLabel(C,'C',-10,1)+ptLabel(B,'B',13,1)+ptLabel(D,'D',6,-10)+ptLabel(E,'E',0,17)+
      txt(254,34,['∠ACE＝∠ADE','∠ADE 是外角','∠ADE＞∠DBE'][k],165,ink,14),
      ['折叠保持角的大小，∠ACE＝∠ADE。','A、D、B 共线，∠ADE 是 △BDE 在 D 处的外角。','∠ADE＝∠DBE＋∠BED，所以严格大于 ∠DBE。'][k],
      'E 在 BC 内，D 在 AB 内，故 ∠ACE＝∠ACB，∠DBE＝∠ABC。由折叠和外角关系得 ∠ACB＞∠ABC。'];
  });
  travel('math.add-triangle-inequalities-and-cancel-a-shared-segment-to-compare-two-detours','两次三角形不等式怎样接起来？','沿 PD 拖动 M。蓝色和橙色各标一条折线，比较它们与各自的直线段。','PM 占 PD',20,80,50,v=>{
    const P=[83,25],R=[24,125],Q=[224,125],D=[142,125],M=lerp(P,D,v/100);
    return [frame(9,9,342,138)+wire([P,R,D],blue,3)+segment(P,D,ink,1.7)+segment(M,Q,ink,1.7)+wire([M,D,Q],coral,3)+
      ptLabel(P,'P',10,2)+ptLabel(M,'M',-13,2)+ptLabel(R,'R',0,16)+ptLabel(Q,'Q',0,16)+ptLabel(D,'D',0,16)+
      txt(269,40,'PR＋RD＞PD',139,blue,14)+txt(269,80,'MD＋DQ＞MQ',135,coral,14)+
      drag(0,d(...M,8,'none',ochre,2)+d(...M,18,'transparent'),1,true),
      'M 位于 PD 内部。△PRD 给出 PR＋RD＞PD，△MDQ 给出 MD＋DQ＞MQ。','两式相加，把 RD＋DQ 写成 RQ、PD 写成 PM＋MD。消去两边的 MD，得到 PR＋RQ＞PM＋MQ。'];
  },'%',5);
  travel('math.assign-annular-bands-from-radial-inequalities-with-boundary-rules','恰好在圆周上，属于哪一区？','拖动点到圆心的距离。按 A 为 d＜4，B 为 4≤d＜7，C 为 d≥7 分类。','距离 d',0,10,7,v=>{
    const group=v<4?'A':v<7?'B':'C';
    return [frame(9,8,342,139,ivory)+d(99,77,61,sky,blue,1.4)+d(99,77,61*4/7,mint,jade,1.4)+d(99,77,3,ink)+
      l(99,77,99+61*v/7,77,ink,2)+point(0,99+61*v/7,77,61/7)+tag(265,47,'区域 '+group,ink,119)+note(265,89,'半径 4 和 7')+note(265,120,'d＝'+v),
      '当前 d＝'+v+'，属于 '+group+' 区。','内边界 d＝4 归 B，外边界 d＝7 归 C。'];
  },'',.5);
  add('math.restrict-line-circle-intersections-to-the-domain-of-a-segment-or-ray','直线相交，截出的线段也相交吗？','横线与圆周在 −4 和 4 相交。拖动绿色闭线段两个端点，检查哪些交点保留下来。',[R('左端',-6,0,-1),R('右端',1,6,2)],(a,q)=>{
    const X=u=>180+23*u,n=+(a<=-4)+ +(q>=4);
    return [d(180,99,92,sky,blue,2)+l(20,99,340,99,ink,1.5,'4 4')+l(X(a),99,X(q),99,jade,6)+
      [-4,4].map(v=>d(X(v),99,5,coral)+note(X(v),78,v,coral)).join('')+point(0,X(a),99,23)+point(1,X(q),99,23)+
      tag(180,38,'交点 '+n+' 个',ink,121)+txt(180,159,'闭线段 ['+a+', '+q+']',205,ink,15),
      '闭线段内有 '+n+' 个圆周交点。','原来的 [−1, 2] 不包含 −4 和 4，所以交点数是 0。整条直线的两个交点不能直接算入线段。'];
  });
  travel('math.model-clearance-with-a-circle-radius-and-a-perpendicular-distance','轮心到直边的距离等于间隙吗？','轮半径 12 厘米。拖动右侧直边，沿垂线观察轮廓之间的距离。','中心距',12,24,16,v=>{
    const x=93+5*v;
    return [frame(8,8,344,139)+d(93,77,60,sky,blue,2)+d(93,77,4,ink)+l(93,77,x,77,ink,2)+l(x,24,x,134,ink,3)+l(153,77,x,77,coral,4)+
      point(0,x,44,5)+note(123,62,'12')+tag(279,68,'间隙 '+(v-12),jade,105)+note(279,105,'单位为厘米'),
      '中心距 '+v+' 厘米减去半径，轮廓间隙为 '+(v-12)+' 厘米。','轮心到直边的垂线经过最近的圆周点。所以最短间隙是 16−12＝4 厘米。'];
  },'厘米');
  travel('math.report-certified-decimal-precision-from-an-interval-for-pi','整个区间都舍入成同一个数吗？','横轴放大到千分位附近，拖动的是满足 3.141＜u＜3.143 的示例值。红线是舍入到 3.15 的分界。','示例 u',3.1411,3.1429,3.142,v=>[
    frame(9,8,342,139)+t(180,40,'3.141 ＜ '+v+' ＜ 3.143',ink,17)+l(37,85,322,85,ink,2)+l(94,85,208,85,jade,5)+
      r(2,i=>d(94+114*i,85,6,paper,jade,2))+l(322,66,322,104,coral,2)+r(3,i=>note(94+114*i,127,fmt(3.141+i*.002,3)))+
      point(0,37+(v-3.14)*57000,85,57000),
    v+' 保留两位小数得到 3.14。','已知的整个区间都在 [3.135, 3.145) 内，所以 π 四舍五入保留两位小数必为 3.14。'],'',.0001);
  travel('math.compare-reusable-packaging-by-material-per-completed-use-and-a-break-even-count','九十克材料怎样分摊到每次？','总投入 90 克，不计维护。拖动使用次数，改变等分条数。','使用次数',1,10,6,v=>[
    frame(9,8,342,139)+r(v,i=>b(28+i*304/v,35,304/v-2,50,i%2?teal:blue,3)+note(28+(i+.5)*304/v,65,i+1,paper))+
      t(180,123,'90 ÷ '+v+(90%v?' ≈ ':' ＝ ')+fmt(90/v),ink,18),
    '每次分摊'+(90%v?'约':'')+fmt(90/v)+' 克。','90÷6＝15，每次分摊 15 克材料。']);
  travel('math.test-sss-triangle-similarity-by-one-scale-on-all-three-legal-sides','三条边能同时使用一个倍数吗？','左图边长为 4、5、6，右图同步缩放。拖动倍数，对照题中的 6、7.5、9。','放大倍数',1,2,1.5,v=>{
    const tri=(x,k)=>at(x,112,wire([[-30,0],[30,0],[-7.5,-Math.sqrt(40**2-22.5**2)],[-30,0]],blue,2),k);
    return [frame(9,9,342,138)+tri(82,1)+tri(255,v)+note(82,136,'4、5、6')+txt(255,136,[4,5,6].map(a=>fmt(v*a)).join('、'),142,jade,14)+
      txt(180,32,'对应边之比 '+v,240,ink,16),
      '右图三边为 '+[4,5,6].map(a=>fmt(v*a)).join('、')+'。','两组边都满足三角形不等式，6÷4＝7.5÷5＝9÷6＝1.5。三边成比例，所以两三角形相似。'];
  },'',.1);
  // Consistent coordinate window. Axis labels run outside the plot, so a
  // cursor on a zero, maximum or minimum does not cover the readout.
  const plane=(xmin,xmax,ymin,ymax)=>{
    const w=178,h=98,x0=49,y0=24,u=w/(xmax-xmin),v=h/(ymax-ymin);
    const X=x=>x0+(x-xmin)*u,Y=y=>y0+(ymax-y)*v,P=(x,y)=>[X(x),Y(y)];
    const H=(y,c=ink,dash='')=>l(X(xmin),Y(y),X(xmax),Y(y),c,1.5,dash),V=(x,c=ink,dash='')=>l(X(x),Y(ymin),X(x),Y(ymax),c,1.5,dash);
    const background=frame(7,8,346,140)+r(5,i=>l(x0+i*w/4,y0,x0+i*w/4,y0+h,'#cddfe1',1)+l(x0,y0+i*h/4,x0+w,y0+i*h/4,'#cddfe1',1))+
      (ymin<=0&&ymax>=0?H(0):'')+(xmin<=0&&xmax>=0?V(0):'')+txt(26,29,fmt(ymax,3),38,ink,12)+txt(26,126,fmt(ymin,3),38,ink,12)+
      txt(x0,141,xmin,62,ink,12)+txt(x0+w,141,xmax,62,ink,12);
    const through=(pts,c=jade,sw=2.7,dash='')=>wire(pts.map(([x,y])=>P(x,y)),c,sw,dash);
    const curve=(f,c=jade,start=xmin,end=xmax,n=60)=>through(Array.from({length:n+1},(_,i)=>{
      const x=start+(end-start)*i/n;return [x,f(x)];
    }),c);
    const guide=(x,y,index=0)=>l(X(x),Y(y),X(x),Y(ymin),ochre,1.5,'4 4')+
      l(X(xmin),Y(y),X(x),Y(y),ochre,1.5,'4 4')+point(index,X(x),Y(y),u);
    const spot=(x,y,c=blue,size=4)=>d(X(x),Y(y),size,c,paper,1.3);
    return {background,X,Y,P,u,v,H,V,through,curve,guide,spot};
  };
  const dashboard=(head,a,b1,c='')=>[head,a,b1,c].map((s,j)=>txt(291,32+31*j,s,112,j===0?ink:j===1?blue:jade,14)).join('');
  const series=(id,title,task,equationFn,f,lo,hi,start,step,input,output,why,points=[],integer=false,more=null)=>{
    const samples=Array.from({length:Math.floor((hi-lo)/step+.001)+1},(_,i)=>fmt(lo+step*i,5)),a=samples.map(f),ymin=Math.min(...a,0),ymax=Math.max(...a,0);
    const G=plane(lo,hi,ymin,ymax===ymin?ymax+1:ymax);
    if(points.some(([x,y])=>Math.abs(f(x)-y)>1e-6))throw Error('table and expression disagree '+id);
    travel(id,title,task+' 拖动图上的点读取对应值。',input||'x',lo,hi,start,x=>{
      const y=fmt(f(x),4);
      return [G.background+(integer?samples.map(v=>G.spot(v,f(v),jade,4.4)).join(''):G.curve(f))+
        points.map(([v,z])=>tap(0,v,G.spot(v,z,blue,5.5))).join('')+G.guide(x,y)+
        dashboard(equationFn,(input||'x')+' '+x,(output||'y')+' '+y,more?more(x,y):''),
        (input||'x')+'为 '+x+' 时，'+(output||'y')+'为 '+y+'。'+(more?more(x,y)+'。':''),why];
    },'',step);
  };
  series('math.bnu-eight-lower-positive','直线与横轴相交在哪里？','当 y＝3x−12 取零时，读出它的横坐标。','y＝3x−12',x=>3*x-12,0,7,3,.5,'x','y','横轴上 y＝0，因此 3x＝12，x＝4。交点是 (4, 0)。',[],false,(x,y)=>y===0?'在横轴上':y>0?'横轴上方':'横轴下方');
  series('math.test-constant-change-across-unequal-table-intervals','三次水量记录能连成直线吗？','蓝点表示 0、2、5 分钟时的 4、8、14 升。直线是待核对的匀速模型。','V＝4＋2t',t=>4+2*t,0,5,2,.5,'分钟','升','前段增加 4÷2＝2 升/分，后段增加 6÷3＝2 升/分。三点与同一模型相容，只有三点还不能证明其间始终匀速。',[[0,4],[2,8],[5,14]]);
  series('math.calculate-both-axis-intercepts-of-an-affine-graph','把两个截距分别读出来','沿 y＝−2x＋6 找 x＝0 和 y＝0 的两个点。','y＝−2x＋6',x=>6-2*x,-1,5,0,.5,'x','y','当 x＝0 时 y＝6，当 y＝0 时 x＝3。两个交点分别为 (0, 6) 与 (3, 0)。',[[0,6],[3,0]],false,(x,y)=>x===0?'纵轴交点':y===0?'横轴交点':'两轴之外');
  series('math.draw-an-affine-line-using-two-separated-allowed-points','两点能不能定位同一条直线？','代入 y＝0.5x＋1。点蓝色候选点，比较它们的横纵坐标。','0.5x＋1',x=>.5*x+1,-2,8,0,1,'x','y','(0, 1) 和 (6, 4) 都满足关系，且横坐标不同，可确定直线。(0, 4) 与 (1, 0) 不满足。',[[0,1],[6,4]]);
  series('math.determine-affine-line-quadrants-using-signs-and-axis-crossings','直线从哪些象限经过？','从左往右移动 y＝2x＋4 上的点。注意坐标轴上的点不属于任何象限。','2x＋4',x=>2*x+4,-5,4,-3,.5,'x','y','x＜−2 在第三象限，−2＜x＜0 在第二象限，x＞0 在第一象限。不经过第四象限。',[[-2,0],[0,4]],false,
    (x,y)=>!x||!y?'在坐标轴上':x>0?'第一象限':y>0?'第二象限':'第三象限');
  series('math.normalize-two-affine-models-to-the-same-input-and-output-units','把分钟输入换成秒，斜率怎么变？','原式是 y＝30＋6t，t 用分钟。图中改用秒 s 为横坐标。','30＋0.1s',s=>30+.1*s,0,180,60,10,'秒','米','一分钟等于六十秒，t＝s/60。所以 y＝30＋0.1s。初始量仍是 30 米。',[],false,s=>fmt(s/60,2)+(s%3===0?' 分钟':' 分钟约值'));
  series('math.translate-a-proportional-rule-on-a-shifted-input','谁和 y 成正比？','y 与 x−4 成正比，比例系数为 3。比较 x＝0 和 x＝4。','3(x−4)',x=>3*(x-4),0,8,4,.5,'x','y','应当写 y＝3(x−4)＝3x−12。x＝4 时 y＝0，直线不经过原点。',[[4,0]],false,x=>'x−4＝'+(x-4));
  series('math.recover-an-affine-expression-from-one-coefficient-and-a-point','已知一点和斜率，截距是多少？','待核对直线斜率为 −4，且过点 (3, 2)。从该点向左拖到纵轴。','−4x＋14',x=>14-4*x,0,5,3,.5,'x','y','2＝−4×3＋b，所以 b＝14，y＝−4x＋14。',[[3,2]]);
  series('math.recover-an-affine-expression-from-two-axis-intercepts','用横截距与纵截距还原直线','蓝点分别是 (6, 0) 和 (0, 3)。观察从左到右每前进两个单位如何下降。','−0.5x＋3',x=>3-.5*x,-2,8,2,1,'x','y','斜率为 (0−3)÷(6−0)＝−0.5，纵截距为 3，得到 y＝−0.5x＋3。',[[6,0],[0,3]]);
  series('math.recover-each-stage-of-a-piecewise-affine-graph','折线的后一段有多陡？','依次连接 (0, 4)、(2, 10)、(6, 14)。分别读取每段中横坐标增加 1 时纵坐标的变化量。','两段直线',x=>x<=2?4+3*x:8+x,0,6,4,.5,'x','y','后一段纵向增加 4，横向也增加 4，故斜率为 1。不能用整段的平均变化替代。',[[0,4],[2,10],[6,14]],false,x=>x===2?'斜率改变处':x<2?'前段斜率 3':'后段斜率 1');
  series('math.distinguish-marginal-tier-pricing-from-all-unit-discounts','超出三米才按新单价','头三米每米 8 元，超过的部分每米 5 元。蓝点是分段处。','分段总价',x=>Math.min(3,x)*8+Math.max(0,x-3)*5,0,9,4,.5,'米','元','x＞3 时，前三米共 24 元，超过 x−3 米，故总价为 24＋5(x−3) 元。',[[3,24]],false,x=>'超出 '+Math.max(0,x-3)+' 米');
  series('math.optimize-an-affine-objective-on-the-integer-feasible-range','整数范围里，最低点在哪里？','可用件数是从 3 到 8 的整数，只显示实际可取的点。','C＝90−4x',x=>90-4*x,3,8,6,1,'件数','费用','每增加一件，费用下降 4。最大允许件数 8 对应最低费用 58。',[],true);
  series('math.account-for-a-collection-baseline-when-extrapolating-a-flow','十分钟的新增量能换成每小时多少？','容器起初 20 毫升，第 10 分钟 65 毫升。按均匀流量向后估计，蓝点为实测。','20＋4.5t',t=>20+4.5*t,0,60,10,5,'分钟','总毫升','新增速率 (65−20)÷10＝4.5 毫升/分。每小时新增 270 毫升，估计总量 290 毫升。',[[0,20],[10,65]],false,t=>'新增 '+4.5*t);
  series('math.derive-unit-sales-from-a-price-reduction-before-computing-sales-revenue','降一元，销量增加几个？','标价限定在 30 到 36 元之间，按整元调整。36 元时可售 50 个，每降 1 元多售 3 个。','50＋3(36−x)',x=>50+3*(36-x),30,36,32,1,'单价','销量','从 36 降到 32 元，下降 4 元，预计多售 12 个，共 62 个。模型仅用于题设区间。',[],true,x=>'降价 '+(36-x)+' 元');
  series('math.test-constant-change-over-unequal-height-intervals-before-linear-interpolation','每升高一百米，读数改变多少？','模拟记录是海拔 500 米时 20℃，800 米时 18.2℃。只在这段内按均匀变化估算。','线性内插',x=>20-.006*(x-500),500,800,600,50,'海拔米','温度℃','总降温 1.8℃，对应三个 100 米。平均每升高 100 米降低 0.6℃。',[[500,20],[800,18.2]],false,(x,y)=>'降低 '+fmt(20-y)+'℃');
  series('math.bnu-eight-upper-rail','列车走过的路程和位置相同吗？','计时开始已在起点以东 60 千米，以每小时 180 千米继续向东。','60＋180t',t=>60+180*t,0,2,.5,.1,'小时','距起点','半小时新行驶 90 千米，加上原来的 60 千米，共距起点 150 千米。',[],false,t=>'新行 '+fmt(t*180)+' 千米');
  series('math.bnu-eight-upper-formula','还没有印徽章时的费用是多少？','工坊固定收取材料费 12 元，每印一枚加 3 元。图中只取整数枚。','y＝12＋3x',x=>12+3*x,0,10,2,1,'枚数','总价元','总价 y＝12＋3x，常数项是 12。零枚对应模型的固定费。',[],true,x=>'变动费 '+3*x);
  series('math.bnu-eight-upper-incline','负比例系数下，y 每次减少多少？','直线 y＝kx 经过 (3, −12)。依次点到 x＝1 和 x＝2，比较读数。','y＝−4x',x=>-4*x,-1,4,1,.5,'x','y','k＝−12÷3＝−4。x 从 1 到 2 时 y 从 −4 降到 −8，减少 4。',[[1,-4],[2,-8],[3,-12]]);
  series('math.bnu-eight-upper-intercept','在横轴上，纵坐标取什么值？','把 y＝6−2x 上的点移到横轴。','6−2x',x=>6-2*x,-1,5,2,.5,'x','y','令 y＝0，6−2x＝0，解得 x＝3。',[ [3,0] ]);
  series('math.bnu-eight-upper-rate','从速度图读每秒的增量','第 2 秒速度 5 米/秒，第 6 秒为 13 米/秒。只读这一段匀变模型。','2t＋1',x=>2*x+1,2,6,4,.5,'时间秒','米/秒','速度增加 8 米/秒，用了 4 秒。每过 1 秒，速度增加 2 米/秒。',[[2,5],[6,13]],false,(x,y)=>'增加 '+(y-5));
  series('math.bnu-eight-upper-reservoir','水库模型中的“每日净少”','起初 560 万立方米，以后每日净少 20 万立方米。纵轴单位为万立方米。','560−20t',x=>560-20*x,0,28,8,1,'日数','余量','第八天净减少 20×8＝160 万立方米，还剩 400 万立方米。模型不能延伸到负存量。',[],true,x=>'减少 '+20*x);
  series('math.bnu-eight-upper-seed','第 3 天到第 8 天相隔几天？','两次记录分别为 11 厘米与 21 厘米。按这段一次函数读出中间的高度。','2t＋5',x=>2*x+5,3,8,5,1,'第几天','厘米','两次相隔 8−3＝5 天，增长 21−11＝10 厘米。每天增长 2 厘米。',[[3,11],[8,21]],false,x=>'已过 '+(x-3)+' 天');
  series('math.bnu-eight-upper-mileage','读图的起点是不是车站？','用 s＝50t＋18 表示汽车离车站的距离。拖动到计时开始。','50t＋18',x=>50*x+18,0,4,1,.25,'小时','千米','t＝0 时 s＝18，开始计时时汽车已经离站 18 千米。',[[0,18]]);
  series('math.bnu-eight-upper-warm','把温差分到每一分钟','两次记录是第 2 分钟 26℃、第 7 分钟 41℃。图中按直线变化。','3t＋20',x=>3*x+20,2,7,4,.5,'分钟','温度℃','温差 15℃，时间相差 5 分钟，因此平均每分钟升高 3℃。',[[2,26],[7,41]],false,(x,y)=>'升高 '+fmt(y-26)+'℃');
  series('math.bnu-eight-upper-represent','输入 4 时表格里填什么？','沿直线 y＝3x−2 找输入和输出。','3x−2',x=>3*x-2,-2,6,4,1,'输入 x','输出 y','x＝4 时，y＝3×4−2＝10。',[],false,x=>'3x＝'+3*x);
  series('math.bnu-eight-upper-restore','表格每列跳两格，单位变化是多少？','记录 (0,3)、(2,9)、(4,15)。拖到相邻的两个整数横坐标。','3x＋3',x=>3*x+3,0,4,1,1,'x','y','相邻列 x 增加 2，y 增加 6。因此每增加 1，y 增加 3。',[[0,3],[2,9],[4,15]]);
  series('math.bnu-eight-upper-thermometer','温标每十度对应多长？','0℃ 对应 2 厘米，50℃ 对应 12 厘米。在同段刻度内均匀变化。','2＋0.2t',x=>2+.2*x,0,50,10,10,'温度℃','厘米','50℃ 对应的长度变化为 12−2＝10 厘米，所以每 10℃ 增长 2 厘米。',[[0,2],[50,12]],false,x=>'新增 '+fmt(x*.2)+' 厘米');
  const reservoir=(id,title,task,initial,rate,hi,start,xUnit,yUnit,why,discrete=false)=>travel(id,title,task+' 拖动横向刻度，同时比较初始量和新增量。',xUnit,0,hi,start,x=>{
    const total=fmt(initial+rate*x,4),max=initial+rate*hi,h=n=>100*n/max;
    return [frame(8,8,344,139)+b(46,128-h(initial),91,h(initial),pool,0)+b(46,128-h(total),91,h(total-initial),teal,0)+
      wire([[44,20],[44,130],[139,130],[139,20]],ink,2.6)+r(11,i=>l(44,128-i*10,i%5?51:59,128-i*10,ink,1))+
      txt(240,40,'原有 '+initial+' '+yUnit,178,blue,15)+txt(240,79,'新增 '+fmt(total-initial)+' '+yUnit,176,jade,15)+
      txt(240,120,'总计 '+total+' '+yUnit,177,ink,18),
      '按模型，'+initial+'＋'+rate+'×'+x+'＝'+total+' '+yUnit+'。',why];
  },'',discrete?1:hi>=50?5:1);
  reservoir('math.convert-the-origin-of-input-in-an-affine-model','改变计时起点，初始水量会变吗？','水缸模型 V＝12＋2x。拖动新零点对应的原分钟数。',12,2,10,3,'原分钟','升','原第 3 分钟有 18 升。以这里为 t＝0，新的模型是 V＝18＋2t，速率不变。');
  reservoir('math.bnu-eight-upper-growth','空杯从零开始计量','每分钟接到 6 毫升，沿时间轴看 8 分钟时的累计量。',0,6,10,8,'分钟','毫升','初始量为零，6×8＝48 毫升。');
  reservoir('math.bnu-eight-upper-tap','一整天能收集多少漏出的水？','图中容器只表示累计漏水量，每小时增加 0.4 升。',0,.4,24,24,'小时','升','一整天是 24 小时。0.4×24＝9.6 升。');
  reservoir('math.bnu-eight-upper-initial','量筒不是空的，先读初始值','量筒起初有 18 毫升，随后每分钟增加 3 毫升。',18,3,10,5,'分钟','毫升','5 分钟新增 15 毫升，加上原有 18 毫升，共 33 毫升。');
  reservoir('math.bnu-eight-upper-clock','漏刻每十分钟的刻度','只观察水位新增高度。10 分钟上升 4 毫米，按题意保持匀速。',0,.4,60,30,'分钟','毫米','每分钟上升 4÷10＝0.4 毫米，1 小时有 60 分钟，共上升 24 毫米。');
  reservoir('math.bnu-eight-upper-displacement','石子数量和液面读数','初始读数 50 毫升，每颗相同石子使读数增加 4 毫升。图中新增部分是读数差，并未加水。',50,4,10,5,'石子颗数','毫升','5 颗使读数增加 20 毫升，最终读数 70 毫升。',true);
  const linePair=(id,title,task,exprs,fs,lo,hi,start,why,reply)=>travel(id,title,task+' 拖动公共横坐标，橙色虚线对齐同一个 x。','x',lo,hi,start,x=>{
    const ys=fs.flatMap(f=>[f(lo),f(hi)]),G=plane(lo,hi,Math.min(...ys,0),Math.max(...ys,0)),a=fs[0](x),q=fs[1](x);
    return [G.background+G.curve(fs[0],blue)+G.curve(fs[1],jade)+G.V(x,ochre,'4 4')+
      G.spot(x,q,jade,7)+G.guide(x,a)+dashboard(exprs[0],'甲 y＝'+a,exprs[1],'乙 y＝'+q),reply(x,a,q),why];
  });
  linePair('math.compare-affine-line-steepness-by-the-absolute-value-of-k','单位横移，哪条线变化幅度更大？','甲 y＝−4x＋2，乙 y＝2x＋2。两条线用同一坐标系。',['甲 −4x＋2','乙 2x＋2'],[x=>2-4*x,x=>2+2*x],-3,3,1,
    '每向右 1 单位，甲的 y 减少 4，乙的 y 增加 2。4＞2，所以甲的变化幅度更大。',(x,a,q)=>'x＝'+x+' 时，甲 '+a+'，乙 '+q+'。');
  linePair('math.classify-parallel-or-coincident-equation-graphs-by-coefficients','平行线能给出公共解吗？','两条直线都随 x 每增加 1 而上升 3。观察同一横坐标上的差。',['甲 3x＋2','乙 3x−5'],[x=>3*x+2,x=>3*x-5],-3,3,0,
    '两条线斜率相同，纵截距不同，始终没有交点，方程组无解。',(x,a,q)=>'x＝'+x+' 时，两线的纵坐标之差为 '+a+'−('+q+')＝7。');
  linePair('math.compare-negative-proportional-lines-on-opposite-sides-of-the-origin','原点两侧，哪一条线更高？','甲的比例系数为 −3，乙为 −1。观察横坐标变号后的上下关系。',['甲 −3x','乙 −x'],[x=>-3*x,x=>-x],-4,4,2,
    'x＝2 时，−6＜−2，所以乙更高。x＜0 时，甲的纵坐标更大。',(x,a,q)=>'x＝'+x+' 时，'+(a===q?'两线相交。':a>q?'甲在上方。':'乙在上方。'));
  linePair('math.bnu-eight-upper-chase','追赶时两条路程线何时相交？','开始追赶时，小华领先 24 米。甲为小华，每秒 4 米，乙为小林，每秒 6 米。横轴 x 为秒。',['甲 24＋4x','乙 6x'],[x=>24+4*x,x=>6*x],0,18,8,
    '同一时刻两人位置相同，24＋4x＝6x。解得 x＝12 秒，此时两人都在 72 米处。',(x,a,q)=>x+' 秒时，'+(a===q?'两人位置重合。':a>q?'小华领先 '+(a-q)+' 米。':'小林已经超过 '+(q-a)+' 米。'));
  const varyLine=(id,title,task,name,min,max,start,fn,why,step=1)=>{
    const ends=Array.from({length:Math.floor((max-min)/step+.01)+1},(_,j)=>fn(fmt(min+j*step,4))).flatMap(([a,c])=>[c-3*a,c+3*a]);
    const G=plane(-3,3,Math.min(-1,...ends),Math.max(1,...ends));
    travel(id,title,task+' 拖动参数，横纵轴的显示范围保持不变。',name,min,max,start,v=>{
      const [a,c,remark]=fn(v),picture=G.curve(x=>a*x+c)+G.spot(0,c,blue,5)+G.spot(1,a+c,jade,5);
      return [G.background+picture+dashboard('y＝'+polynomial(0,a,c),'斜率 '+a,'截距 '+c,a===0?'水平线':a>0?'向右上升':'向右下降'),remark+'。',why];
    },'',step);
  };
  varyLine('math.infer-affine-parameter-signs-from-two-observations-with-zero','下降的直线在哪里穿过纵轴？','取纵截距 b＝2 的示例，改变斜率，检查两条特征。','斜率 k',-3,3,-2,k=>[k,2,'直线'+(k<0?'向右下降':k>0?'向右上升':'水平')+'，纵轴交点在原点上方'],'从左向右下降意味着 k＜0，纵轴交点在原点上方意味着 b＞0。');
  varyLine('math.translate-an-affine-line-vertically-by-changing-its-constant','竖直平移会改变斜率吗？','从 y＝−3x 出发，试着下移 4 个单位。','下移',0,6,4,v=>[-3,-v,'每个点的纵坐标减少 '+v+'，斜率仍是 −3'],'向下平移 4 个单位后，y＝−3x−4。');
  varyLine('math.convert-increase-and-intercept-requirements-to-parameter-constraints','m 变化到哪里，直线开始递增？','图中 y＝(m−5)x＋1，纵轴上的一点始终不动。','参数 m',2,8,5,v=>[v-5,1,'m−5＝'+(v-5)+(v===5?'，此时函数为常数':v<5?'，函数递减':'，函数递增')],'递增要求 m−5＞0，所以 m＞5。这里 m 可为实数，滑块只取若干示例。',.25);
  varyLine('math.bnu-eight-upper-shift','下移七个单位，纵截距是多少？','比较 y＝4x 的纵轴交点在平移前后的位置。','下移',0,9,7,v=>[4,-v,'x＝0 时，y＝'+(-v)],'原直线通过原点，下移 7 个单位后 y＝4x−7，纵轴交点是 (0, −7)。');
  varyLine('math.bnu-eight-upper-param','正整数中，第一个能让函数递增的 m','观察 y＝(m−3)x＋1 的倾斜方向。','正整数 m',1,6,3,v=>[v-3,1,'斜率 m−3＝'+(v-3)+'，'+(v>3?'满足递增条件':'还不满足递增条件')],'m−3＞0，即 m＞3。最小正整数为 4。');
  steps('math.identify-an-affine-function-after-simplification','一次、常数还是二次？','在相同的坐标窗口中切换三个表达式。',['5−2x','5＋0x','5＋x²'],v=>{
    const G=plane(-3,3,-2,15),fs=[x=>5-2*x,x=>5,x=>5+x*x];
    return [G.background+G.curve(fs[v])+dashboard(['5−2x','5＋0x','5＋x²'][v],'x＝1 时','y＝'+fs[v](1),['一次函数','常数函数','二次函数'][v]),
      ['斜率为 −2，非零。','x 的系数为 0，输出恒为 5。','x 的最高次数是 2。'][v],'只有 y＝5−2x 形如 y＝kx＋b 且 k≠0，在全体实数上给出一次函数。'];
  });
  travel('math.derive-constant-increment-by-differencing-affine-values','无论从哪儿出发，向右三格会怎样？','在 y＝4x＋11 上同时标出 x 和 x＋3。黄色折线显示水平与垂直变化。','起始 x',-4,4,0,v=>{
    const G=plane(-4,7,-5,39),y=4*v+11;
    return [G.background+G.curve(x=>4*x+11)+G.through([[v,y],[v+3,y],[v+3,y+12]],ochre,2,'4 3')+G.spot(v+3,y+12)+G.guide(v,y)+
      dashboard('4x＋11','起点 '+y,'终点 '+(y+12),'差 12'),
      '输入从 '+v+' 增到 '+(v+3)+'，输出从 '+y+' 增到 '+(y+12)+'。','4(x＋3)＋11−(4x＋11)＝12。初始输入和常数项均被抵消。'];
  });
  steps('math.vary-one-affine-parameter-at-a-time-with-a-graph-tool','只研究 b，哪些系数应保持不变？','比较三组图。每一组都在同一坐标窗口叠画三条直线。',['只换 b','只换 k','两者都换'],v=>{
    const G=plane(-2,2,-9,10),group=[[[2,-2],[2,0],[2,2]],[[2,1],[3,1],[4,1]],[[1,-2],[2,0],[3,2]]][v];
    return [G.background+group.map(([k,a],i)=>G.curve(x=>k*x+a,[blue,jade,coral][i])+txt(291,48+33*i,'y＝'+polynomial(0,k,a),108,[blue,jade,coral][i],14)).join(''),
      ['三条直线都取 k＝2，纵截距分别是 −2、0、2。','三条线的纵截距相同，斜率不同。','斜率和纵截距同时改变。'][v],
      '研究 b 的影响，选 y＝2x−2、y＝2x、y＝2x＋2。三条线斜率相同，纵轴交点不同。'];
  });
  travel('math.infer-separate-inflow-and-outflow-rates-from-net-graph-slopes','进水不变，出水怎样影响净增量？','每分钟进水 5 升。调节出水量，观察什么时候每分钟仍净增 2 升。','出水量',0,5,2,v=>[
    frame(9,9,342,138)+bar(36,'进水',5,0,5,'升')+bar(77,'出水',v,0,5,'升',blue)+bar(118,'净增',5-v,0,5,'升',ochre),
    '每分钟净增 '+(5-v)+' 升，进水量＝净增量＋出水量。','每分钟出水 5−2＝3 升。进水条件不变才能相减。'],'升/分');
  travel('math.model-a-nested-stack-by-its-first-height-and-overlap','套入第二只盒子，增加的是整个盒高吗？','一只盒子高 9 厘米，两只套好共 12 厘米。假定每增加一只时露出的高度相同。','盒数',1,6,2,v=>[
    frame(8,8,344,139)+r(v,i=>at(105,126-i*14,p('M-43-42L-33 0H33L43-42Z',i===v-1?sky:mint,blue,1.6)+l(-45,-42,45,-42,ink,2)))+
    r(2,i=>note(254,58+i*43,i?'总高 '+(9+3*(v-1))+' 厘米':'新增 '+(v-1)+' 个间隔')),
    '按模型，总高为 9＋3×'+(v-1)+'＝'+(9+3*(v-1))+' 厘米。','每多一只增加 12−9＝3 厘米。第三只套好后总高 15 厘米。']);
  travel('math.bnu-eight-upper-spring','弹簧总长和伸长量怎样区分？','图中每格为 1 厘米，原长 8 厘米。拖动末端看总长与新增长度。','总长',8,14,11.5,v=>{
    const x=34+v*20;
    return [frame(8,8,344,140)+l(34,24,34,121,ink,4)+l(194,22,194,114,blue,1.7,'5 4')+
      wire([[34,67],...Array.from({length:24},(_,i)=>[34+(v*20)*(i+1)/25,i%2?85:48]),[x,67]],teal,2.5)+point(0,x,67,20)+
      r(15,i=>l(34+20*i,108,34+20*i,116,ink,1.2))+l(194,111,x,111,ochre,3)+note(113,135,'原长 8 厘米')+note(267,135,'伸长 '+(v-8)),
      '伸长量为 '+v+'−8＝'+(v-8)+' 厘米。','总长 11.5 厘米减原长 8 厘米，伸长 3.5 厘米。只比较长度，不推断受力大小。'];
  },'厘米',.5);
  add('math.bnu-eight-upper-justify','只给一个点，直线就确定了吗？','所有候选直线都过 (0,1)。拖动斜率，再加上第二个点 (2,3)。',[R('斜率',-2,3,2,'',.5),C('已知点',['一个','两个'])],(k,s)=>{
    const G=plane(-2,2,-6,8);
    return [G.background+G.curve(x=>k*x+1)+G.spot(0,1,blue,6)+(s?G.spot(2,3,coral,6):'')+
      dashboard('斜率 '+k,'(0,1)',s?'(2,3)':'另一个点未知',s?(k===1?'两点都在':'只过第一点'):'可转动')+rail(0,k,-2,3),
      'x＝2 时，当前直线给出 y＝'+(2*k+1)+'。'+(s?'第二点需要 y＝3。':'只给出一个点，斜率并不唯一。'),
      '同一条直线由两个不同的点确定。两个已知点给出斜率 (3−1)÷(2−0)＝1。'];
  });
  travel('math.transform-a-linear-graph-by-substituting-the-coordinate-half-turn-rule','绕原点半转，斜率会反号吗？','蓝线 y＝2x＋3 上的点与绿线上对应点关于原点对称。拖动蓝点。','原横坐标',-3,3,1,x=>{
    const G=plane(-3,3,-9,9),y=2*x+3;
    return [G.background+G.curve(x=>2*x+3,blue)+G.curve(x=>2*x-3)+G.through([[x,y],[-x,-y]],ochre,1.7,'4 3')+G.spot(-x,-y,jade,6)+point(0,...G.P(x,y),G.u)+
      dashboard('原图与像点','('+x+', '+y+')','('+(-x)+', '+(-y)+')','斜率均为 2'),
      '两个点的横坐标与纵坐标分别互为相反数。像点满足 y＝2x−3。','把 (−x,−y) 代进原式，得 −y＝−2x＋3，整理为 y＝2x−3。'];
  },'',.5);
  const matrix=(corners,tiles,cols)=>frame(9,9,342,138)+r(2,i=>note(144+126*i,32,corners[2+i])+note(46,69+50*i,corners[i]))+
    r(4,i=>at(144+126*(i%2),64+Math.floor(i/2)*50,b(-57,-20,114,39,cols[i]?mint:sky,6)+txt(0,5,tiles[i],106,ink,15)));
  travel('math.eliminate-fixed-totals-in-a-two-by-two-transport-cost-model','东站六箱，由谁送到？','甲仓有 9 箱、乙仓有 7 箱。东站要 6 箱，西站要 10 箱。拖动甲仓送东站的箱数。','甲到东',0,6,2,v=>[
    matrix(['甲 9','乙 7','东站 6','西站 10'],[v,9-v,6-v,1+v],[1,0,0,1]),
    '乙送东站 '+(6-v)+' 箱。两列分别合计 6 和 10，行合计始终为 9 和 7。','东站共需 6 箱，甲送 x 箱，乙就送 6−x 箱。其余分别去西站。']);
  travel('math.model-capacity-and-cost-when-one-item-type-replaces-another','换一台分拣器，产能增加多少？','八台设备中 A 型每小时 40 件，B 型每小时 25 件。拖动 A 型台数。','A 型',0,8,3,v=>[
    frame(8,8,344,139)+r(8,i=>b(22+40*i,99-(i<v?68:42.5),36,i<v?68:42.5,i<v?blue:jade,4)+t(40+40*i,89,i<v?'A':'B',paper,14))+
      txt(180,130,'40 × '+v+' ＋ 25 × '+(8-v)+' ＝ '+(200+v*15),318,ink,16),
    '有 '+(8-v)+' 台 B 型，每小时合计 '+(200+v*15)+' 件。','P＝40x＋25(8−x)＝200＋15x。每把一台 B 换成 A，产能增加 15 件/小时。']);
  travel('math.keep-only-intersections-that-change-the-cheapest-of-three-cost-plans','两个方案交会就一定最省吗？','A＝x＋20，B＝2x＋10，C＝24。每次都比较三个方案。','次数',0,15,10,v=>{
    const costs=[v+20,2*v+10,24],min=Math.min(...costs),best=costs.flatMap((n,i)=>n===min?['ABC'[i]]:[]);
    return [frame(8,8,344,139)+r(3,i=>bar(35+43*i,'ABC'[i],costs[i],0,40,'元',costs[i]===min?jade:blue)),
      '当前最低费用 '+min+' 元，对应 '+best.join('、')+'。','x＝10 时，A 与 B 都是 30 元，C 是 24 元。交点只能说明前两个方案相等。'];
  });
  travel('math.compute-the-net-cost-of-a-balanced-swap-in-a-two-by-two-shipping-plan','四条线路同时调整，运费怎样变？','按题中每吨费用，A 到 C 与 B 到 D 各增加相同吨数，另两条各减少相同吨数。仅看调整带来的差额。','模拟调整',0,3,1,v=>[
    matrix(['A','B','送到 C','送到 D'],[4*v,-7*v,-3*v,4*v].map(x=>sign(x)+' 元'),[1,0,0,1]),
    '增加的费用共 '+8*v+' 元，减少的费用共 '+10*v+' 元，合计变动 '+(-2*v)+' 元。','按题中可行的一吨调整，4＋4−7−3＝−2，运费降低 2 元。其他调整量只作单价差演算。'],'吨');
  travel('math.bnu-eight-upper-peak','一百度电，峰谷各占多少？','峰段每度 0.8 元，谷段每度 0.4 元。拖动峰段数量，谷段随之改变。','峰段',0,100,30,v=>[
    frame(9,8,342,139)+b(26,32,308,32,sky,5)+b(26,32,3.08*v,32,gold,5)+note(91,93,'峰段 '+v+' 度')+
      note(269,93,'谷段 '+(100-v)+' 度')+txt(180,128,fmt(.8*v)+' ＋ '+fmt(.4*(100-v))+' ＝ '+fmt(40+.4*v)+' 元',311,ink,16),
    '合计费用 '+fmt(40+.4*v)+' 元。','峰段 30 度需 24 元，谷段 70 度需 28 元，合计 52 元。'],'度',5);
  const polynomialCard=(id,title,problem,labels,expressions,functions,why)=>steps(id,title,problem,labels,v=>{
    const G=plane(-2,2,-11,11);
    return [G.background+G.curve(functions[v])+dashboard(expressions[v],'x＝0 时','y＝'+functions[v](0),labels[v]),
      expressions[v]+'，'+labels[v]+'。',why];
  });
  polynomialCard('math.recognize-a-quadratic-function-after-simplifying-the-output-rule','平方项整理后还在吗？','比较 2x²−7、2x−7 和 x²−x²＋5x 三张规则卡。',['保留二次','一次','抵消后一次'],['2x²−7','2x−7','x²−x²＋5x'],[x=>2*x*x-7,x=>2*x-7,x=>5*x],
    '2x²−7 的二次项系数是 2。第三张卡中的 x² 和 −x² 抵消，化简成 5x。');
  series('math.distinguish-a-height-versus-time-graph-from-a-spatial-parabolic-path','顶点的两个坐标分别读什么？','用一条同顶点的示例抛物线读图。原图只给顶点 (2,5)，其余位置不代表原始测量值。','示例图',x=>5-(x-2)**2,0,4,2,.25,'时间秒','高度米','顶点的横坐标是时刻 2 秒，纵坐标是最高高度 5 米。未给水平距离。',[[2,5]]);
  travel('math.find-the-peak-of-a-discrete-route-load-by-balancing-the-two-stop-counts','哪一站开出时车上箱数最多？','八站按顺序排列，每对前后站送一箱。拖动车站位置，绿色表示已上车且尚未送到的配对。','离站站号',1,7,3,v=>{
    const cells=v*(8-v);
    return [frame(8,8,344,139)+grid(28,15,15.6,8,8,(x,y,i)=>{
      const start=Math.floor(i/8)+1,end=i%8+1;
      return b(x,y,13,13,start>=end?'#eff4f2':start<=v&&end>v?jade:sky,2);
    })+txt(243,46,'出发站 '+v+' 个',166,blue,15)+txt(243,84,'到达站 '+(8-v)+' 个',166,ink,15)+t(243,122,cells+' 箱',jade,18),
      '第 '+v+' 站开出时载量为 '+v+'×'+(8-v)+'＝'+cells+' 箱。','载量 n(8−n)＝16−(n−4)²，第 4 站开出时达到 16 箱。横向为到达站，纵向为出发站。'];
  });
  add('math.stop-a-quadratic-distance-model-when-the-moving-object-comes-to-rest','到达顶点后，累计路程还能减少吗？','纸面小车在前四秒满足 s＝16−(t−4)²，此后静止。切换虚线，对比误把公式外推的结果。',[R('时间',0,8,6,'秒',.5),C('参考线',['只看模型','显示误延长'])],(x,k)=>{
    const G=plane(0,8,0,16),s=v=>16-(v-4)**2,y=s(Math.min(x,4));
    return [G.background+G.curve(s,blue,0,4)+G.through([[4,16],[8,16]])+
      (k?G.through(Array.from({length:29},(_,i)=>[4+i/7,s(4+i/7)]),coral,2,'4 3'):'')+
      G.guide(x,y)+dashboard('累计路程',x+' 秒',y+' 米',x<4?'行进中':'已经静止')+rail(0,x,0,8),
      '第 '+x+' 秒末，累计路程 '+y+' 米。'+(k&&x>4?'虚线错误外推为 '+s(x)+' 米。':''),
      't＝4 时累计 16 米。此后静止，到第 6 秒末仍为 16 米。累计路程不能因为公式超出适用区间而倒减。'];
  });
  const revenue=(id,title,task,start,hi,unit,quantity,expression,why,profit=true)=>{
    const g=x=>unit(x)*quantity(x),values=Array.from({length:hi+1},(_,j)=>g(j)),G=plane(0,hi,0,Math.max(...values));
    travel(id,title,task+' 拖动整数试算。图中只显示示例区间内的整次数量。',profit?'价格变动':'增加架数',0,hi,start,v=>{
      const sum=g(v);
      return [G.background+values.map((a,i)=>tap(0,i,G.spot(i,a,jade,4))).join('')+G.guide(v,sum)+
        dashboard(profit?'单位与销量':'架数与容量',(profit?'单件赚 ':'展架 ')+unit(v),(profit?'件数 ':'每架 ')+quantity(v),'总计 '+sum),
        expression+'。当前 '+unit(v)+'×'+quantity(v)+'＝'+sum+(profit?' 元。':' 件。'),why];
    });
  };
  revenue('math.compare-optimal-integer-price-changes-under-different-upward-and-downward-demand-rates','降价时要用哪一条销量规则？','原价 30 元，进价 18 元，每降一元多售五件。',2,12,v=>12-v,v=>48+5*v,'利润＝(12−d)(48＋5d)','单件利润 30−d−18。降价后件数取 48＋5d，涨价时每元少售两件的规则只适用于涨价。');
  revenue('math.price-cut-product','销量增加，利润一定增加吗？','单件原赚 8 元，日销 30 件。降 x 元后每天多卖 2x 件。',1,8,v=>8-v,v=>30+2*v,'日利润＝(8−x)(30＋2x)','先从单件利润中扣掉降价额，再乘变化后的销量。两项都随 x 改变。');
  revenue('math.build-a-profit-parabola-from-unit-margin-and-linear-demand','单价扣掉成本后再乘件数','模拟单价 20＋x 元，单位成本 12 元，件数 60−3x。',4,20,v=>8+v,v=>60-3*v,'利润＝(8＋x)(60−3x)','单位收益为 20＋x−12＝8＋x，只有收入扣去成本后才是本题的利润。');
  revenue('math.model-total-output-using-two-changing-linear-factors-and-a-feasible-count','展架增加后，每架能摆多少件？','原有 20 架，每架 16 件。每增加一架，所有展架的容量都减少一件。',2,15,v=>20+v,v=>16-v,'总件数＝(20＋x)(16−x)','架数增加 x 的同时，每架减少 x 件。不能将新增展架仍按 16 件满载来算。',false);
  const kinetic=(id,start,task,why)=>add(id,'速度翻倍，平方项怎样变？',task+' 总彩色面积表示相对动能。改动质量的按钮只作反例对照。',[R('速度倍数',1,4,start),C('质量',['保持原质量','变为两倍'])],(v,k)=>{
    const n=v*v*(1+k);
    return [frame(8,9,344,138)+r(k+1,j=>grid(19+110*j,30,25,v,v,(x,y)=>b(x,y,23,23,j?blue:teal,3)))+
      txt(285,47,'质量 ×'+(k+1),102,ink,15)+txt(285,83,'速度 ×'+v,102,ink,15)+txt(285,117,'动能 ×'+n,102,jade,16)+rail(0,v,1,4),
      'E＝mv²/2。动能比为 '+(k+1)+'×'+v+'²＝'+n+'。',why];
  });
  kinetic('math.state-the-fixed-quantity-before-applying-a-speed-squared-model',3,'只按纸面模型比较。速度变成原来的三倍，看看质量变化是否影响结果。','质量相同才能抵消系数 m/2。速度变为三倍，动能变为原来 9 倍。');
  kinetic('math.compare-energy-change-at-fixed-mass',2,'同一辆玩具车从每秒 1 米变为每秒 2 米，选保持原质量。','同车质量不变，速度比 2∶1，动能为原来 2²＝4 倍。');
  add('math.sh54-9a-variable-degree','固定高，圆柱体积与半径有什么关系？','切换固定高度，再改变底面半径。右边的 V/π 显示便于比较的系数，透视图只示意形状。',[R('半径',1,5,3),C('高',['2','4'])],(v,k)=>{
    const w=v*15,z=2*(k+1),h=z*15,ellipse=(y,c)=>'<ellipse cx="100" cy="'+y+'" rx="'+w+'" ry="'+w*.28+'" fill="'+c+'" stroke="'+ink+'" stroke-width="1.5"/>';
    return [frame(8,9,344,138)+ellipse(112,mint)+b(100-w,112-h,w*2,h,pool,0)+r(2,i=>l(100-w+i*2*w,112,100-w+i*2*w,112-h,ink,1.6))+
      ellipse(112-h,mint)+l(100,112-h,100+w,112-h,coral,2.5)+txt(263,48,'V＝πr²h',137,ink,17)+
      txt(263,85,'h＝'+z+'　r＝'+v,138,blue,14)+txt(263,123,'V/π＝'+v*v*z,138,jade,17)+rail(0,v,1,5),
      '当前体积为 '+v*v*z+'π。固定 h＝'+z+'，系数 πh 不为零。','h 固定为正数，V 是关于 r 的二次函数，在圆柱模型中取 r＞0。'];
  });
  const corners=(id,w,h,mode,task,why)=>travel(id,mode==='cut'?'四个角剪掉了多大面积？':mode==='band'?'边带面积和内部面积相差多少？':'内圈的长宽各少多少？',task+' 拖动宽度 x 查看剩余尺寸。','宽度 x',.5,h/2-.5,1.5,x=>{
    const scale=Math.min(177/w,110/h),W=w*scale,H=h*scale,X=111-W/2,Y=77-H/2,L=x*scale;
    const middle=fmt((w-2*x)*(h-2*x)),sum=mode==='cut'?w*h-4*x*x:mode==='band'?w*h-middle:middle;
    const area=mode==='cut'?r(4,i=>b(X+i%2*(W-L),Y+Math.floor(i/2)*(H-L),L,L,warm,0,ochre,1.2)):
      b(X+L,Y+L,W-2*L,H-2*L,mode==='band'?paper:mint,0,jade,1.3);
    return [frame(8,8,344,139)+b(X,Y,W,H,mode==='cut'?mint:mode==='band'?mint:warm,0,ink,1.3)+area+
      drag(0,d(X+L,Y+L,7,gold,ink,1.4)+d(X+L,Y+L,18,'transparent'),scale)+
      dashboard('绿色面积',w+' × '+h,'x＝'+x,'S＝'+sum),
      (mode==='cut'?'被剪去四块，总面积 '+4*x*x:'内部长宽为 '+(w-2*x)+' 和 '+(h-2*x))+'，绿色区域面积为 '+sum+'。',why];
  },'',.5);
  corners('math.cutout-square-count',20,12,'cut','长 20 厘米、宽 12 厘米，四角各裁一个边长 x 厘米的小正方形，0＜x＜6。','木板面积 240 平方厘米，四角共 4x²，剩余 240−4x² 平方厘米。');
  corners('math.derive-a-quadratic-model-for-a-uniform-width-border',12,9,'inset','12 米×9 米的矩形四周向内留宽 x 米，目标是中间 60 平方米。','中心长宽各减 2x，故 (12−2x)(9−2x)＝60 且 0＜x＜4.5。合乎范围的解为 (21−√249)/4，约 1.305 米。滑块以半米为步长比较两侧宽度。');
  corners('math.quadratic-uniform-strip',10,6,'band','长 10、宽 6 的矩形内部铺宽 x 的边带，0＜x＜3。','总面积减中间面积，边带面积为 60−(10−2x)(6−2x)＝32x−4x²。');
  corners('math.cutout-domain',10,10,'cut','边长 10 的正方形纸，四角各剪去边长 x 的小正方形，0＜x＜5。','原面积 100，纸张余下的面积为 100−4x²。');
  const surround=(id,wall,total,task,why)=>travel(id,wall?'墙面不占围栏，哪条边要算两次？':'周长固定，长宽如何彼此牵制？',task+' 拖动边长 x。','x',1,(total/2)-1,4,v=>{
    const q=wall?total-2*v:total/2-v,u=180/(wall?total-2:total/2-1),unit=Math.min(u,109/(total/2-1)),W=unit*q,H=unit*v,X=111-W/2,Y=78-H/2;
    return [frame(9,9,342,138)+b(X,Y,W,H,mint,0,jade,2.6)+(wall?l(15,Y,211,Y,ink,6):'')+
      dashboard(wall?'黑色为墙':'四边围合','x＝'+v,'另一边 '+q,'面积 '+q*v),
      '两条相邻边各为 '+v+' 米和 '+q+' 米，面积 '+q*v+' 平方米。',why];
  },'米');
  surround('math.model-three-sided-enclosures-with-a-wall-and-check-both-layouts',true,24,'24 米围栏与墙围成矩形，x 表示垂直于墙的边。','垂墙边有两条，平行于墙且用围栏的边为 24−2x 米，0＜x＜12。');
  surround('math.full-perimeter-area',false,16,'16 米围栏用来围四边，其中一边长 x 米。','两邻边长之和为 8 米，另一边 8−x，面积 S＝x(8−x)，0＜x＜8。');
  surround('math.express-a-linked-quantity-under-a-fixed-total',false,30,'30 米围绳围住长方形四条边，一边长 x 米。','周长一半为 15 米，另边为 15−x，故 y＝x(15−x)，0＜x＜15。');
  travel('math.model-distance-before-a-stop-from-linearly-decreasing-speed','速度均匀下降，平均值在什么位置？','纸面模型 v＝6−2t，取开始后到停车前或刚停止时的正时间。橙线为同段平均速度。','时刻',.5,3,2,x=>{
    const G=plane(0,3,0,6),y=6-2*x;
    return [G.background+p('M'+[G.P(0,0),G.P(0,6),G.P(x,y),G.P(x,0)].join('L')+'Z','#379d9240')+
      G.curve(t=>6-2*t)+G.through([[0,6-x],[x,6-x]],ochre,2.5,'5 3')+G.guide(x,y)+dashboard('米/秒','初速 6','末速 '+y,'平均 '+(6-x)),
      '从 0 到 '+x+' 秒的平均速度为 '+(6-x)+' 米/秒。','速度随时间均匀变化且方向不变，平均速度等于 (6＋6−2t)÷2＝6−t，适用 0＜t≤3。'];
  },'秒',.5);
  const extendSquare=(id,a,task,why,delta)=>travel(id,'正方形变大，多出的面积有哪些？',task+' 拖动增量。中间蓝色是原来的正方形。','增加',0,6,2,v=>{
    const u=10,X=31,Y=18,w=a*u,h=v*u;
    return [frame(9,8,342,139)+b(X,Y,w,w,sky,0,blue,1.5)+b(X+w,Y,h,w,mint,0,jade,1)+
      b(X,Y+w,w,h,mint,0,jade,1)+b(X+w,Y+w,h,h,warm,0,ochre,1)+point(0,X+w+h,Y+w+h,u)+
      dashboard('边长 '+(a+v),'原面积 '+a*a,'新增 '+(2*a*v+v*v),'总面积 '+(a+v)**2),
      (delta?'新增':'总')+'面积为 '+((a+v)**2-(delta?a*a:0))+' 平方厘米。',why];
  },'厘米');
  extendSquare('math.translate-two-co-varying-lengths-into-a-quadratic-area-rule',6,'原边长 6 厘米，每条边增加 x 厘米。','总面积为 (6＋x)²＝36＋12x＋x²。不能漏掉两条长方形 12x。',false);
  extendSquare('math.distinguish-change-of-area-from-new-total-area',5,'原边长 5 厘米，比较变大前后面积之差。','增加面积为 (5＋x)²−25＝10x＋x²。两条长方形和一个小正方形共同构成新增区域。',true);
  series('math.test-a-quadratic-model-of-stopping-distance-against-simulated-observations','已知一个非零点，怎样读出 k？','纸面小车模型 d＝kv²。给定 v＝2，d＝3，蓝点是这条记录。','d＝0.75v²',x=>.75*x*x,0,4,2,.5,'v','d','把 (2, 3) 代入，3＝4k，因此 k＝3/4＝0.75。',[[2,3]],false,x=>x===0?'零点无法求 k':'d/v²＝0.75');
  travel('math.scale-parallelogram-area-with-fixed-aspect','底和高同时变化，面积怎样变？','高与底始终是 2∶5。虚线标高，拖动底边长度。','底边',5,20,10,v=>{
    const h=fmt(v*.4),X=23,Y=119;
    return [frame(8,8,344,139)+p('M'+X+' '+Y+'h'+v*8+'l24 -'+8*h+'h-'+v*8+'Z',mint,jade,2)+
      l(X+24,Y-h*8,X+24,Y,ink,1.7,'4 4')+point(0,X+v*8,Y,8)+dashboard('高∶底＝2∶5','底 '+v,'高 '+h,'面积 '+fmt(h*v)),
      '底为 '+v+' 厘米，高为 '+h+' 厘米，面积 '+fmt(h*v)+' 平方厘米。','底为 10 时高为 10×2/5＝4，面积为 10×4＝40 平方厘米。'];
  },'厘米');
  travel('math.maximize-rectangle-on-triangle-base','截线与底边平行，矩形宽是多少？','三角形底 8、高 6。示意图取对称三角形，沿高度移动与底边平行的截线。','距底',.5,5.5,3,v=>{
    const w=8*(6-v)/6,x=109-9*w,y=131-v*18;
    return [frame(9,8,342,139)+wire([[37,131],[109,23],[181,131],[37,131]],blue,2)+b(x,y,18*w,18*v,mint,0,jade,2)+
      l(109,23,109,131,ink,1.3,'4 3')+drag(0,bead(109,y,7)+d(109,y,20,'transparent'),-18,true)+
      dashboard('截线长度','底 8　高 6','宽 '+fmt(w,3),'面积 '+fmt(w*v,3)),
      '截线宽约 '+fmt(w,3)+'，矩形面积约 '+fmt(w*v,3)+'。','上方小三角形与原三角形相似，宽为 8×(6−3)÷6＝4，矩形面积 4×3＝12。'];
  },'',.5);
  series('math.launch-height-terms','纵截距和二次项各表示什么？','排球高度 h＝−5t²＋8t＋2。只截取最初 1.8 秒的模型片段。','高度 h',x=>-5*x*x+8*x+2,0,1.8,0,.1,'秒','米','二次项是 −5t²，符号也要保留。t＝0 时 h＝2 米，表示击球瞬间的高度。',[[0,2]],false,x=>'二次项 '+fmt(-5*x*x));
  series('math.verify-a-quadratic-distance-rule-with-a-later-row','用第四条记录复核候选式','在 0 至 4 秒内检验 s＝2t²＋t。蓝点为第四行实测 (3,21)。','2t²＋t',x=>2*x*x+x,0,4,3,.25,'秒','米','当 t＝3 时，2×3²＋3＝21，和第四行吻合。一条吻合记录不能证明所有时刻都准确。',[[3,21]]);
  // Split at the singularity. A curve is clipped at the frame edge on
  // either side of zero, never joined across its missing input.
  const inverse=(id,k,title,task,lo,hi,start,step,why,more=null,compareK=null)=>{
    const both=lo<0&&hi>0,limit=Math.max(Math.abs(k),Math.abs(compareK||0)),G=plane(lo,hi,both?-limit:k>0?0:-limit,both?limit:k>0?limit:0);
    const draw=(c,color)=>{
      const f=x=>c/x,cut=Math.abs(c/limit);
      return (lo<0?G.curve(f,color,lo,Math.min(-cut,hi)):'' )+(hi>0?G.curve(f,color,Math.max(lo,cut),hi):'');
    };
    travel(id,title,task+' 移动横坐标，图窗只显示曲线的一部分。', 'x',lo,hi,start,x=>{
      const y=x?k/x:null,inside=y!==null&&Math.abs(y)<=limit+.00001,m=more&&x?more(x,y):null;
      return [G.background+draw(k,jade)+(compareK?draw(compareK,blue):'')+
        (inside?G.guide(x,y):G.V(x,ochre,'3 3'))+
        (compareK&&x&&Math.abs(compareK/x)<=limit?G.spot(x,compareK/x,blue,5):'')+
        dashboard('y＝'+k+'/x','x＝'+x,x?'y '+(fmt(y,3)===y?'＝':'≈')+fmt(y,3):'无定义',compareK&&x?'蓝线 '+fmt(compareK/x,3):x?'xy＝'+k:'分母为零'),
        x?'当前 y'+(fmt(y,3)===y?'＝':'≈')+fmt(y,3)+'。'+(m||'')+(inside?'':'当前点超出图窗。'):'x＝0 不能作分母，图像不会穿过纵轴。',why];
    },'',step);
  };
  inverse('math.plot-positive-reciprocal-by-tabulation',18,'描点时先检查哪一个乘积？','给定 y＝18/x，x＞0。试取 2、3、6。',1,9,2,1,
    '三个有效点是 (2,9)、(3,6)、(6,3)，都满足 xy＝18。x＝0 不符合题设。');
  inverse('math.recover-a-signed-reciprocal-coefficient-from-one-valid-point',-12,'由曲线上一个点找到比例系数','检查 (−3,4) 是否落在 y＝−12/x 的图上。',-7,7,-3,.5,
    'k＝(−3)×4＝−12，所以 y＝−12/x。左半支在第二象限，右半支在第四象限。');
  inverse('math.connect-the-sign-of-a-reciprocal-constant-to-its-occupied-quadrants',-7,'完整图像落在哪两个象限？','固定 xy＝−7，让横坐标从负数变为正数。',-7,7,-2,.5,
    '两坐标异号，x＜0 时 y＞0，x＞0 时 y＜0，分别在第二与第四象限。',x=>x<0?'当前点在第二象限。':'当前点在第四象限。');
  inverse('math.complete-a-reciprocal-graph-using-origin-symmetry-instead-of-axis-reflection',15,'关于原点对称的点还在曲线上吗？','以 (3,5) 为起点，找到相反横坐标。',-6,6,3,.5,
    '两坐标都变号，像点为 (−3,−5)，乘积仍是 15。',(x,y)=>'原点对称点是 ('+(-x)+', '+fmt(-y,3)+')。');
  inverse('math.state-and-justify-reciprocal-monotonicity-on-one-branch-at-a-time',12,'在负半支上向右，y 怎样变化？','重点对比 x＝−6 与 x＝−3，观察坐标的先后。',-8,8,-6,.5,
    'y 从 −2 变到 −4，因此减小。分支上的单调性不能直接跨过 x＝0 使用。');
  inverse('math.order-two-reciprocal-rules-at-a-shared-nonzero-input',12,'相同横坐标上，哪条曲线更高？','绿色为 12/x，蓝色为 6/x。先令 x＝2。',-6,6,2,.5,
    'x＝2 时，12÷2＝6，6÷2＝3，绿色点更高。换到负半支，上下关系改变。',(x,y)=>'绿色点比蓝色点'+(x>0?'高':'低')+'约 '+fmt(Math.abs(y/2),3)+'。',6);
  inverse('math.solve-a-reciprocal-output-threshold-separately-on-each-input-side',6,'在正半支上检查 6/x≥2','题设只看正半支。滑块从 0.5 开始，左端不代表定义域端点。',.5,7,3,.5,
    '题设 x＞0，乘 x 不变号，得到 6≥2x，所以 0＜x≤3。',(x,y)=>y>=2?'当前符合 y≥2。':'当前低于阈值 2。');
  inverse('math.pep9b-old-recover',-24,'从第三个横坐标换到负六','已知曲线过 (3,−8)。先确认 k，然后读取 x＝−6 时的值。',-8,8,3,1,
    '比例系数为 3×(−8)＝−24。横坐标为 −6 时，y＝−24÷(−6)＝4。');
  inverse('math.pep9b-old-branch',8,'三次读数合计减少多少？','依次读取 x＝1、2、4。比较首尾两点的纵坐标。',1,6,1,1,
    '纵坐标依次为 8、4、2。从第一点到第三点一共减少 8−2＝6。',(x,y)=>'与第一个点相比，纵坐标减少约 '+fmt(8-y,3)+'。');
  inverse('math.pep9b-old-no-common',7,'两个不同的乘积能对应同一个点吗？','同一坐标系中绿色曲线为 xy＝7，蓝色曲线为 xy＝11。',-6,6,2,.5,
    '若两条曲线有公共点，该点的乘积必须同时等于 7 和 11，矛盾。所以没有交点。',null,11);
  inverse('math.apply-a-fixed-product-model-to-physical-bounds-on-both-quantities',24,'高度有限制，底面积如何取值？','底面积 y 与高度 x 满足 xy＝24。高度只允许从 2 到 6。',2,6,4,.5,
    '正半支随 x 增大而减小。x＝2 时 y＝12，x＝6 时 y＝4，底面积在 4 到 12 之间且含端点。');
  inverse('math.reciprocal-halving',24,'相同的横坐标增量，下降量也相同吗？','依次试 x＝2、4、6，观察 y＝24/x。',2,6,2,.5,
    '输出分别是 12、6、4。第一次减少 6，第二次只减少 2。');
  const inverseLine=(id,k,start,task,why)=>{
    const m=Math.sqrt(k/2),G=plane(-5,5,-10,10),cut=k/10;
    travel(id,'一条直线和两条曲线分支',task+' 蓝线是 y＝2x，绿线是 y＝'+k+'/x。拖到相同横坐标逐一核对。','x',-5,5,start,x=>{
      const ok=x&&2*x*x===k;
      return [G.background+G.curve(u=>2*u,blue)+G.curve(u=>k/u,jade,-5,-cut)+G.curve(u=>k/u,jade,cut,5)+
        (Math.abs(x)>=cut?G.spot(x,k/x,jade,7):'')+G.guide(x,2*x)+dashboard('x＝'+x,'直线 '+2*x,x?'曲线 '+fmt(k/x,3):'曲线无定义',ok?'相交':''),
        '在 x＝'+x+' 处，'+(ok?'纵坐标同为 '+2*x+'。':!x?'反比例函数没有定义。':'两个纵坐标不相等。')+(x&&Math.abs(x)<cut?'部分曲线位于图窗以外。':''),why+' 两个点为 ('+m+','+2*m+')、('+(-m)+','+(-2*m)+')。'];
    },'',.5);
  };
  inverseLine('math.determine-when-a-proportional-line-meets-a-reciprocal-curve',8,2,'寻找 y＝2x 和 y＝8/x 的所有交点。','先取 x≠0。2x²＝8，故 x＝±2。');
  inverseLine('math.find-a-direct-line-and-reciprocal-intersection-with-domain-checks',18,3,'先列出相同输入下的等式。','由 x≠0 且 2x＝18/x 得 2x²＝18，故 x＝±3。');
  const fixedProduct=(id,title,task,n,lo,hi,step,start,xunit,yunit,why)=>{
    const G=plane(lo,hi,0,n/lo);
    travel(id,title,task+' 拖动点比较两量，乘积保持不变。',xunit,lo,hi,start,x=>{
      const y=n/x,exact=Math.abs(fmt(y,3)-y)<1e-8;
      return [G.background+G.curve(v=>n/v)+G.guide(x,y)+dashboard('乘积 '+n,xunit+' '+x,yunit+(exact?' ':' ≈')+fmt(y,3),'先除后比较'),
        xunit+'为 '+x+' 时，'+yunit+(exact?'为 ':'约为 ')+fmt(y,3)+'。',why];
    },'',step);
  };
  fixedProduct('math.inverse-proportion-invariant-product','路程固定，速度和用时的倍数相同吗？','取原速为 1 倍，原时间为 1 份。',1,1,4,.5,3,'速度倍数','时间份数','路程不变，速度和用时的倍数相乘为 1。速度是原来 3 倍，用时变为原来的三分之一。');
  fixedProduct('math.solve-a-fixed-lever-balance-model-with-force-and-arm-limits','力臂加长，所需动力怎样变？','纸面杠杆的负载为 90 牛，力臂为 0.4 米。图中只比较平衡时的数值。',36,.2,2,.1,.8,'力臂米','动力牛','负载侧的力与力臂乘积是 36 牛·米。Fx＝36，故 F＝36/x，x＞0。');
  fixedProduct('math.model-simulated-electric-power-as-inversely-proportional-to-resistance-at-fixed-voltage','电压为 6 时，功率随电阻怎样变？','模拟数据满足 P＝U²/R、R＞0。只比较公式给出的输出。',36,1,12,.5,6,'电阻 Ω','功率 W','固定 U＝6 V，P＝6²/R＝36/R。电压改变时不能沿用原来的系数。');
  fixedProduct('math.check-the-force-displacement-scope-of-an-inverse-work-model','总功固定为七十二焦耳','题中恒力方向与位移相同，位移取正数。',72,1,12,.5,6,'位移米','力 N','W＝Fx，给定 W＝72 J，F＝72/x。位移翻倍，力减半。');
  fixedProduct('math.derive-an-average-speed-interval-from-a-fixed-distance-and-arrival-window','固定车程，速度范围如何反过来读？','纸面车程长 120 千米，用时限定在 2 至 3 小时。',120,2,3,.1,2.5,'时间 h','速度 km/h','v＝120/t，端点分别得到 60 与 40 千米/时，范围为 40≤v≤60。');
  fixedProduct('math.compare-the-time-saved-by-equal-speed-increments-over-a-fixed-distance','两种平均速度相差多少时间？','全程固定为 240 千米，对照每小时 80 千米和每小时 120 千米。',240,60,140,10,80,'速度 km/h','用时 h','原用时 240÷80＝3 小时，新用时 240÷120＝2 小时，少 1 小时。');
  fixedProduct('math.reciprocal-ammeter','电流在 0.5 到 1 之间，电阻取多大？','纸面关系式 I＝6/R，电阻取正数。滑到两个端点核实。',6,3,16,.5,6,'电阻 Ω','电流 A','I＝1 时 R＝6，I＝0.5 时 R＝12。电阻越大电流越小，电阻范围为 6≤R≤12。');
  steps('math.recognize-the-unshifted-reciprocal-function-and-its-nonzero-constant','反比例式的乘积检验','按同一组非零输入 1、2、3，比较三个规则的 xy。样本可用于排除，再检查表达式。',['−4/x','4/(x＋1)','4x'],v=>{
    const f=[x=>-4/x,x=>4/(x+1),x=>4*x][v];
    return [pairs(3,i=>frame(-51,10,102,134,v?sky:mint)+note(0,42,'x＝'+(i+1))+note(0,83,'y≈'+fmt(f(i+1),2))+
      note(0,124,'xy≈'+fmt((i+1)*f(i+1),2))),
      ['对每个非零 x，xy 恒等于 −4。','乘积随 x 改变，且 x＝−1 处无定义。','乘积为 4x²，不能保持不变。'][v],
      '−4x⁻¹＝−4/x，系数非零、输入不为零，符合反比例函数的形式。'];
  });
  steps('math.normalize-contact-area-units-before-inverse-pressure-calculations','平方厘米换算为什么要除以一万？','用边长 1 米的正方形表示 1 平方米。每个小格边长 10 厘米。',['边长','面积','受力面'],v=>[
    frame(9,9,342,138)+grid(24,18,12,10,10,(x,y,i)=>b(x,y,11,11,v===2&&i<20&&i%10<2?orange:mint,1))+
    txt(249,49,['100 cm＝1 m','1 m²','400 cm²'][v],175,ink,18)+txt(249,104,['每边十格','10000 cm²','0.04 m²'][v],176,jade,17),
    ['每格边长 10 厘米。','每格面积 100 平方厘米，整图共一百格。','四个格子表示题中的受力面。'][v],
    '400÷10000＝0.04 平方米。在 p＝F/S 中，固定 F 且以牛顿计量时，S 用平方米，压强单位为帕。']);
  const productsTable=(id,title,task,records,why)=>steps(id,title,task,['第一条','第二条','第三条'],v=>{
    const values=records.map(([x,y])=>x*y),hi=Math.max(...values);
    return [frame(8,8,344,139)+records.map(([x,y],i)=>txt(79,37+44*i,x+' × '+y,124,ink,14)+meter(147,24+44*i,134,values[i],hi,v===i?jade:sky)+
      note(313,38+44*i,values[i])).join(''),records[v].join(' × ')+' ＝ '+values[v]+'。',why];
  });
  productsTable('math.fit-an-inverse-model-by-averaging-measured-products-and-checking-residuals','观测值的乘积完全一样吗？','横条表示对应的两个观测值相乘，点选一行复核。',[[2,10],[4,5.25],[5,3.8]],'三个乘积为 20、21、19，在 20 附近但不完全相同。不能说三组值严格满足同一个反比例关系。');
  productsTable('math.identify-a-reciprocal-plot-from-three-paired-measurements-and-units','表中哪一个量保持不变？','每条记录给出体积（升）与压强（千帕），检查 pV。',[[2,90],[3,60],[6,30]],'三组数的乘积都是 180，因此按表中单位 k＝180 千帕·升。');
  travel('math.infer-fluid-density-from-an-idealized-floats-submerged-depth','同一个浮体在两种液体中浸入多深？','理想纸面模型。甲的液体密度记为 1 份，乙为相应倍数。标尺表示相对浸入深度。','乙密度倍数',1,2,1.5,v=>[
    pairs(2,i=>{const height=i?40/v:40;return frame(-80,9,160,137)+b(-73,77,146,48,pool,3)+
      b(-32,77+height-72,64,72,warm,2,ink,1.6)+b(-32,77,64,height,'#79bee2a6',1)+l(-73,77,73,77,blue,2)+
      l(44,77,44,77+height,ink,2)+note(0,141,i?'乙液体':'甲液体');}),
    '乙中的浸入深度约为甲的 '+fmt(1/v,3)+' 倍。','同一物体自由漂浮时，排开液体的质量保持不变。浸入段截面积固定，密度越大，排开体积越小，浸入越浅。'],'',.1);
  travel('math.derive-diagonal-pixel-density-using-a-fixed-resolution-and-a-length-unit','像素总数和对角线像素数一样吗？','给定横向 800、纵向 600 的等距像素模型。拖动对角线英寸数，保持分辨率不变。','对角线英寸',5,20,10,v=>[
    frame(9,9,342,138)+b(30,22,128,96,sky,1,ink,1.7)+l(30,118,158,22,coral,2.6)+note(94,137,800)+note(18,72,'600')+
    txt(253,48,'对角线 1000',156,ink,16)+txt(253,91,'每英寸约 '+fmt(1000/v,2),154,jade,14)+note(253,120,'等效像素'),
    '按该模型，对角线为 1000 个等效像素。当前密度约 '+fmt(1000/v,2)+' 像素/英寸。','由勾股定理，√(800²＋600²)＝1000。密度再除以对角线的英寸数，不能把厘米数直接代入。'],'英寸');
  travel('math.test-diagonal-reflection-axes-of-a-reciprocal-graph-by-substitution','关于 y＝x 对称，两个坐标怎样换？','坐标网格横纵方向单位长度相同。拖动 xy＝12 上的点，观察镜像。','x',2,6,2,v=>{
    const a=12/v,P=(x,y)=>[27+x*17,135-y*17];
    return [frame(9,9,342,138)+r(8,i=>segment(P(0,i),P(7,i),'#d4e8e6',1)+segment(P(i,0),P(i,7),'#d4e8e6',1))+
      segment(P(0,0),P(7,7),blue,2)+wire(Array.from({length:61},(_,j)=>P(2+j/15,12/(2+j/15))),jade,2.6)+
      wire([P(v,a),P(a,v)],coral,1.7,'4 4')+d(...P(a,v),7,blue)+point(0,...P(v,a),17)+
      txt(241,43,'原像 ('+v+', '+fmt(a,3)+')',172,ink,15)+txt(241,86,'像点 ('+fmt(a,3)+', '+v+')',172,blue,15)+note(241,127,'乘积为 12'),
      '镜像点是 ('+fmt(a,3)+', '+v+')，横纵坐标交换，乘积不变。','(2,6) 关于 y＝x 对称后为 (6,2)，仍满足 xy＝12。'];
  },'',.5);
  travel('math.compose-two-reciprocal-functions-and-retain-the-excluded-zero','两次取倒数，能补上原点吗？','先 z＝6/x，再 y＝12/z。空心点对应第一步不能使用的输入。','x',-4,4,0,v=>{
    const G=plane(-4,4,-8,8);
    return [G.background+G.curve(x=>2*x)+d(...G.P(0,0),6,paper,coral,2)+(v?G.guide(v,2*v):'')+
      dashboard('x＝'+v,v?'z≈'+fmt(6/v,3):'z 无定义',v?'y＝'+2*v:'y 无定义','排除原点'),
      v?'两次代入得到 y＝'+(2*v)+'。':'第一步 x＝0 无法求 z，后一步也无从代入。','对 x≠0，z＝6/x 不为 0，所以 y＝12/(6/x)＝2x。化简后仍须排除 x＝0。'];
  },'',.5);
  travel('math.bound-a-reciprocal-coefficient-by-a-point-in-a-given-quadrant','第二象限的点给 k 加了什么限制？','保持 x＝−2。拖动 y，要求 0＜y＜3，观察乘以负数后的区间。','纵坐标',0,3,1.5,v=>{
    const k=-2*v;
    return [frame(9,9,342,138)+note(42,53,'y')+note(42,119,'k')+
      r(2,j=>l(87,47+j*66,312,47+j*66,j?blue:jade,3)+r(2,i=>d(87+225*i,47+j*66,6,paper,ink,2)+note(87+225*i,32+j*66,j?i?0:-6:i?3:0)))+
      point(0,87+75*v,47,75)+d(312-75*v,113,8,blue), 'k＝−2×'+v+'＝'+k+'。'+(v&&v<3?'在允许范围内。':'题设不含端点。'),
      '由 0＜y＜3，同乘 −2 后不等号反向，得到 −6＜k＜0。比例系数为负，与第二、四象限相符。'];
  },'',.25);
  travel('math.pep9b-old-remaining','已经装订的册数先扣掉','900 册中，已按每天 120 册做了 3 天。拖动计划用天数，核对余下的日均量。','余下天数',3,9,6,v=>[
    frame(9,9,342,138)+bar(41,'总计',360,540,900,'册')+r(v,i=>b(29+i*302/v,72,302/v-2,26,gold,4))+
      txt(180,128,'余下 540 ÷ '+v+' ≈ '+fmt(540/v,2),316,ink,16),
    '若用 '+v+' 天，平均每天约需 '+fmt(540/v,2)+' 册。','先扣掉 120×3＝360 册，还剩 540 册。最多用 6 天，日均至少 540÷6＝90 册。'],'天');
  travel('math.reserve-stop-time-under-a-speed-cap','一小时里能给停站留下多久？','按题设模拟固定路程 48 千米，行驶均速不超过每小时 60 千米。拖动整数均速，绿色为行驶时间。','均速',40,60,55,v=>{
    const n=2880/v;
    return [frame(9,9,342,138)+bar(52,'行驶',n,0,72,'分')+bar(101,'时限',60,0,72,'分',blue)+l(235,26,235,122,coral,1.8),
      '行驶约需 '+fmt(n,2)+' 分钟，'+(n>60?'即使不停站也超过总时限。':'最多能停约 '+fmt(60-n,2)+' 分钟。'),
      '取题设允许的最大行驶均速 60 千米/时，最短行驶时间为 48÷60 小时，即 48 分钟。最多能停 12 分钟。'];
  },'千米/时');
  travel('math.reading-replan','只把没读完的页数平均分','原计划每天 15 页读 12 天，已经读了 60 页。拖动正整数天数，检查每一天能否分到相同整数页。','余下天数',1,12,6,v=>[
    frame(9,9,342,138)+bar(36,'全书',60,120,180,'页')+r(v,i=>b(31+i*298/v,72,298/v-2,26,gold,4))+
      txt(180,132,'120 ÷ '+v+(120%v?' ≈ ':' ＝ ')+fmt(120/v),316,ink,16),
    '每天平均 '+fmt(120/v)+' 页。'+(120%v?'每一天若要求整页，不能严格等分。':'正好能按整页等分。'),'书共 180 页，剩 120 页，所以 y＝120/x。x 是正整数，要求整页等分时还要使 120 能被 x 整除。'],'天');
  const lookup=(id,title,problem,input,output,data,summary,why)=>{
    const xs=data.map(e=>e[0]),ys=data.map(e=>e[1]),padX=(Math.max(...xs)-Math.min(...xs))*.12||1,padY=(Math.max(...ys)-Math.min(...ys))*.18||1;
    const G=plane(fmt(Math.min(...xs)-padX),fmt(Math.max(...xs)+padX),fmt(Math.min(...ys)-padY),fmt(Math.max(...ys)+padY));
    steps(id,title,problem+' 点图中记录或对应的输入。',xs.map(String),k=>{
      const [x,y]=data[k];
      return [G.background+G.V(x,ochre,'4 4')+G.H(y,ochre,'4 4')+
        data.map(([m,n],i)=>tap(0,i,G.spot(m,n,i===k?coral:jade,i===k?7:5)+d(...G.P(m,n),12,'transparent'))).join('')+
        dashboard('横轴 '+input,'输入 '+x,'纵轴 '+output,'输出 '+y),
        '记录 ('+x+', '+y+')。'+summary(k,x,y),why];
    });
  };
  lookup('math.label-function-axes-and-scales','时间和注水量，谁放在横轴？','图中用三条示例记录说明坐标的含义。','时间 t','体积 V',[[0,0],[1,2],[2,4]],
    (k,x,y)=>'经过 '+x+' 分钟，注水量为 '+y+' 升。','以时间为输入，横轴标 t（分），纵轴标 V（升）。示例中的具体速率只用来演示坐标位置。');
  add('math.read-threshold-crossings-and-total-time-above-level','警戒线上那两个时刻要算进去吗？','示意曲线只保留 3 时和 7 时的两个交点。切换“严格高于”和“达到或高于”。',[R('时刻',2,8,3,'时',.5),C('条件',['严格高于','达到或高于'])],(v,k)=>{
    const G=plane(2,8,-5,5),f=t=>4-(t-5)**2;
    return [G.background+G.H(0,coral)+G.curve(f,blue)+G.curve(f,jade,3,7)+[3,7].map(t=>d(...G.P(t,0),6,k?jade:paper,jade,2)).join('')+
      G.guide(v,f(v))+dashboard('与警戒线比',v+' 时',f(v)>0?'高于':f(v)<0?'低于':'刚好达到',k?'3≤t≤7':'3＜t＜7')+rail(0,v,2,8),
      v+' 时'+((k?f(v)>=0:f(v)>0)?'符合':'不符合')+'当前条件。纵轴是相对高度示意。','严格高于只取 3＜t＜7，达到或高于还包含 3 时和 7 时。两种计时跨度均为 4 小时。'];
  });
  travel('math.read-elapsed-time-and-stops-from-a-time-axis','跨过整点，不能直接减分钟数','拖动时间标记，从 9 时 48 分经过 10 时到 10 时 09 分。','经过',0,21,12,v=>{
    const m=48+v,time=m<60?'9 时 '+m+' 分':'10 时 '+String(m-60).padStart(2,'0')+' 分';
    return [frame(8,8,344,139)+tag(180,34,time,ink,150)+r(21,i=>b(33+14*i,76,12,23,i<v?i<12?teal:orange:sky,2))+
      l(201,63,201,111,ink,1.5)+note(201,130,'10 时整')+point(0,33+14*v,65,14),
      '已经走过 '+Math.min(v,12)+'＋'+Math.max(0,v-12)+'＝'+v+' 分钟。','先到整点用 12 分钟，再走 9 分钟，一共 21 分钟。'];
  },'分钟');
  travel('math.distinguish-cumulative-distance-from-distance-to-start','离起点多远和一共走了多远','先走出 300 米，再沿原路返回。拖动返回的距离。','返回',0,300,120,v=>[
    frame(9,9,342,138)+arrow([35,47],[325,47],jade)+(v?arrow([325,81],[325-v*290/300,81],coral):'')+
    note(48,124,'起点')+note(299,124,'300 米处')+note(180,32,'去程')+point(0,325-v*290/300,81,-290/300),
    '现距起点 '+(300-v)+' 米，累计走过 '+(300+v)+' 米。','离起点的距离为 300−120＝180 米。累计路程为 420 米。'],'米',10);
  series('math.construct-a-story-consistent-with-a-staged-function-graph','水平的一段表示继续远离吗？','离起点的距离先增至 40 米、水平一段、再回到零。横轴时段长度为示例，不代表题中实际用时。','分段示意',x=>x<=2?20*x:x<=3?40:40-20*(x-3),0,5,2.5,.5,'时刻示意','距离米','与图相容的过程是沿直线匀速离开、停留、再匀速返回。纵轴为离起点的距离，不能当成累计路程。',[[2,40],[3,40]],false,x=>x<2?'远离起点':x<=3?'距离不变':'回到起点方向');
  lookup('math.calibrate-nonuniform-water-height-marks-against-time','查漏壶刻度需要哪一对记录？','只看给出的四次校准，不作匀速假设。','分钟','厘米',[[0,15],[2,12],[4,8],[6,3]],
    (k,x,y)=>y+' 厘米对应 '+x+' 分钟。','校准表中水面高 8 厘米对应第 4 分钟。相等的计时间隔，水位下降量未必相等。');
  const meet=(id,task,dist,left,right,hi,why)=>travel(id,'两个位置读数什么时候重合？',task+' 同一横轴对应同一时刻，蓝线从左端出发。','经过',0,hi,1,v=>{
    const G=plane(0,hi,0,dist),a=fmt(v*left),q=fmt(dist-right*v);
    return [G.background+G.curve(x=>left*x,blue)+G.curve(x=>dist-right*x)+G.spot(v,q,jade,7)+G.guide(v,a)+
      dashboard(v+' 小时','甲 '+a+' km','乙 '+q+' km',a===q?'相遇':'相距 '+fmt(Math.abs(q-a))),
      '两人的位置读数相差 '+fmt(Math.abs(q-a))+' 千米。',why];
  },'小时',.25);
  meet('math.bnu-eight-upper-meet','两地相距 60 千米，甲乙同时出发相向骑行，每小时分别行 12 和 18 千米。',60,12,18,3,'12t＝60−18t，所以 t＝2。两小时后都在离甲起点 24 千米的位置。');
  meet('math.bnu-eight-lower-travel','同一直路上两人到起点的距离分别是 4t 与 30−6t 千米。',30,4,6,5,'令 4t＝30−6t，得 t＝3。此时两人距起点都是 12 千米。');
  steps('math.bnu-eight-upper-approach','交点中的 2 和 36 各指什么？','图中两条线只用来示意交点 (2,36)，两人的其他位置没有给定。',['读时间','读位置'],v=>{
    const G=plane(0,4,0,72);
    return [G.background+G.through([[0,12],[4,60]],blue)+G.through([[0,60],[4,12]],jade)+
      (v?G.H(36,ochre,'4 4'):G.V(2,ochre,'4 4'))+G.spot(2,36,coral,6)+dashboard('交点','(2,36)',v?'纵坐标':'横坐标',v?'36 千米':'2 小时'),
      v?'纵轴是距车站的距离。':'横轴是出发后经过的时间。','相遇时刻读交点横坐标，出发 2 小时后相遇。距车站 36 千米是相遇位置。'];
  });
  reservoir('math.bnu-eight-upper-refill','快速增加的水量是读数还是差？','开始 12 升，结束 47 升。拖动补入的升数，题中没有同时用水。',12,1,35,35,'补入升数','升','没有同时用水，补水量就是末量减初量，47−12＝35 升。');
  travel('math.bnu-seven-upper-columns','边长多一格，面积多几格？','从 n×n 的正方形变成 (n＋1)×(n＋1)，看最后一排和最后一列。','原 n',1,6,4,n=>{
    const step=108/(n+1);
    return [frame(9,8,342,140)+grid(23,24,step,n+1,n+1,(x,y,i)=>b(x,y,step-2,step-2,i%(n+1)===n||i>=n*(n+1)?gold:teal,2))+
      txt(242,44,n+'² ＝ '+n*n,171,ink,18)+txt(242,82,(n+1)+'² ＝ '+(n+1)**2,171,blue,18)+txt(242,123,'新增 '+(2*n+1)+' 格',172,ochre,16),
      '末行末列重合处只计一次，一共多 '+(2*n+1)+' 格。','从 4 到 5，平方数增加 5²−4²＝25−16＝9。'];
  });
  reservoir('math.choose-a-constant-within-a-function-scenario','哪些数会变，哪个量一直不变？','用每分钟注入 2 升的空池示例。原题只说明速率固定，2 是演示数值。',0,2,8,3,'经过分钟','升','这一轮固定的是每分钟进水量，时间和累计量都可以变化。');
  travel('math.identify-function-input-output-direction','用哪一个量查水箱记录？','题目只给变量 t 和 V，不给具体水量。拖动记录时刻，查看应该查询哪一栏。','时间 t',1,6,4,v=>[
    frame(8,8,344,140)+r(6,i=>tap(0,i+1,b(20+54*i,27,49,79,i+1===v?gold:sky,5)+note(44+54*i,52,i+1+' 分')+note(44+54*i,86,'V'+(i+1))))+
    note(180,132,'上行时间 · 下行对应的水量记录'),'用 t＝'+v+' 分钟作输入，查对应的水量 V。','问题指定第 4 分钟，因此输入为 t＝4。实际剩余量需要设备读数或函数规则。']);
  travel('math.translate-a-calculation-process-into-a-function','先减四再乘三，括号放在哪里？','沿箭头追踪这一次输入，核对两步运算先后。','输入 x',0,10,6,v=>[
    frame(8,8,344,140)+pairs(3,i=>t(0,41,['输入','减 4','乘 3'][i],ink,15)+tag(0,83,[v,v-4,3*(v-4)][i],i===2?jade:blue,70))+
    arrow([102,83],[137,83])+arrow([217,83],[252,83])+note(180,132,'y＝3(x−4)'),
    '先得到 '+(v-4)+'，再乘 3 得 '+(3*v-12)+'。','必须先把 x−4 作为一个整体，所以显示规则是 y＝3(x−4)。']);
  travel('math.intersect-algebraic-and-contextual-function-inputs','人数可以是零或小数吗？','18 升材料平均分给至多六人。拖动整数人数，观察每人分得多少。','人数',1,6,4,v=>[
    frame(9,9,342,138)+r(v,i=>b(28+304*i/v,32,304/v-2,54,i%2?sky:mint,4)+txt(28+304*(i+.5)/v,65,fmt(18/v),304/v-8,ink,16))+
    t(180,125,'18 ÷ '+v+' ＝ '+fmt(18/v),ink,17),'每人 '+fmt(18/v)+' 升。','正整数人数才有意义，至多六人，故 n 可取 1、2、3、4、5、6。']);
  travel('math.distinguish-counting-inputs-from-continuous-inputs','把空盒也算进输入范围','文具盒最多装 12 支笔，每个槽位放一整支。拖到 0 看空盒。','支数',0,12,6,v=>[
    frame(14,15,332,116,mint)+r(12,i=>at(42+i*25,68,b(-7,-34,14,71,paper,7,jade,1)+(i<v?b(-5,-31,10,53,blue,1)+p('M-5 22H5L0 33Z',ochre):'')))+
    note(180,148,'已装 '+v+' 支，剩余 '+(12-v)+' 个空位'),'横坐标取整数 '+v+'。','0 到 12 都可取，包括空盒与装满两种情况，共有 13 个输入。']);
  series('math.evaluate-a-function-value-with-input-and-units','校正规则能接收负输入吗？','题中规定 −2≤x≤2。检查 x＝−1.5 时的输出。','3−2x',x=>3-2*x,-2,2,-1.5,.25,'输入','输出','−1.5 在给定范围内，代入得 3−2×(−1.5)＝3＋3＝6。');
  series('math.find-all-admissible-inputs-for-a-target-output','卡费已经包含了几次入场？','卡费 168 元，含 6 次，超出后每次加 12 元。选择整数次数，目标总价 216 元。','模拟费用',x=>168+12*Math.max(0,x-6),0,14,8,1,'入场次','费用元','216−168＝48 元，超出 48÷12＝4 次，实际入场 6＋4＝10 次。',[],true,x=>'超出 '+Math.max(0,x-6)+' 次');
  series('math.test-graph-membership-by-domain-and-substitution','横坐标合法后还要查什么？','点 (−2,5) 的纵坐标是否等于规则 y＝1−2x 算出的值？','1−2x',x=>1-2*x,-4,4,-2,.5,'x','y','−2 可以代入，1−2×(−2)＝5，恰与所给纵坐标相同。因此点在图上。',[[-2,5]]);
  series('math.plot-discrete-function-values-without-joining-points','四个输入能连成一整条线吗？','模型只允许 0、1、2、3 个整盒。每盒有三件零件。','y＝3n',n=>3*n,0,3,2,1,'盒数','件数','只画 (0,0)、(1,3)、(2,6)、(3,9) 四个点，不能添加非整盒输入。',[],true);
  travel('math.connect-graph-points-only-with-supported-continuity','禁用的输入，在图上怎样留下空位？','其余 0≤x≤4 都可用，规则 y＝2x。把 x 拖到题中禁用的 2。','x',0,4,2,v=>{
    const G=plane(0,4,0,8);
    return [G.background+G.curve(x=>2*x)+d(...G.P(2,4),7,paper,coral,2.3)+(v===2?'':G.guide(v,2*v))+
      dashboard('2x','x＝'+v,v===2?'禁用':'y＝'+2*v,v===2?'不输出':'可用'),
      v===2?'代数式能算出 4，但输入 2 已禁用。':'当前输出为 '+2*v+'。','图像在 (2,4) 画空心点，表示这个坐标不属于模型。两端点仍然可用。'];
  },'',.25);
  steps('math.choose-and-combine-function-representations-for-a-task','原始读数和变化顺序，怎样一起保留？','以两组模拟的整点温度记录为例，在表格和同轴折线之间切换。',['数据表','同轴比较'],v=>{
    const G=plane(1,3,15,25),obs=[[17,20,21],[17,17,22]];
    return [v?G.background+obs.map((a,i)=>G.through(a.map((n,j)=>[j+1,n]),i?jade:blue)).join('')+dashboard('示例 ℃','蓝 · 甲地','绿 · 乙地','相同时间轴'):
      frame(9,9,342,138)+r(3,j=>note(120+90*j,38,'时刻 '+(j+1)))+r(2,i=>note(50,78+i*40,i?'乙地':'甲地')+r(3,j=>note(120+90*j,78+i*40,obs[i][j]+'℃'))),
      v?'相同横轴能看出示例中甲地先升温。':'表格逐项保留了时刻和温度。','原表用于精确查数，统一坐标和量程的折线用于比较变化。两者按同一时刻一一对应。'];
  });
  steps('math.check-consistency-among-graph-table-and-formula','哪一列的输出对不上规则？','题设 y＝5−x。逐列对照原表与计算值。',['x＝0','x＝2','x＝4'],v=>{
    const vals=[5,2,1];
    return [pairs(3,i=>tap(0,i,frame(-52,10,104,132,v===i?ivory:paper)+t(0,40,'x＝'+2*i,ink,16)+note(0,79,'原表 '+vals[i],blue)+note(0,117,'算得 '+(5-2*i),jade))),
      '代入 x＝'+2*v+' 得 '+(5-2*v)+'，原表记 '+vals[v]+'。','中间一列 x＝2 应有 y＝5−2＝3，原表写成 2，需要改正。'];
  });
  steps('math.interpret-a-function-model-as-an-approximation-with-scope','平均曲线下降能说明每个人吗？','两组虚构记录仅作反例。两天记录的平均值相同，两名同学的变化方向却可以不同。',['两人都降','一升一降'],v=>{
    const G=plane(1,3,30,100),rows=v?[[70,80],[90,40]]:[[70,50],[90,70]];
    return [G.background+rows.map(([a,q],i)=>G.through([[1,a],[3,q]],i?blue:jade,2,'4 4')).join('')+
      G.through([[1,80],[3,60]],coral,3.5)+dashboard('回忆率 %','红 · 平均','第 1 天 80','第 3 天 60'),
      v?'甲从 70 升到 80，乙从 90 降到 40，平均仍下降。':'两人都下降，平均从 80 降到 60。','原题只能直接说明班级平均值在这段下降，不能断定每个人都下降或推断下降原因。'];
  });
  travel('math.distinguish-a-function-from-a-written-formula-in-history','只有表格也能形成函数吗？','六条编号代表示例中的六个水位。图中连线只表示对应关系，不添加未给的水位。','水位编号',1,6,3,v=>[
    frame(8,8,344,139)+r(6,j=>tap(0,j+1,at(45+j*54,0,d(0,33,18,j+1===v?gold:sky)+t(0,38,j+1,ink,15)+arrow([0,56],[0,93],j+1===v?ochre:jade)+note(0,121,'时刻'+(6-j))))),
    '这个示意表中，水位 '+v+' 只对应时刻 '+(7-v)+'。','题中的六个指定水位各有唯一时刻，已在这六个输入上规定函数。无需额外推断其他水位。']);
  const pairedOutput=(id,title,task,ins,outs,why)=>steps(id,title,task,['第一条','第二条','合看'],v=>{
    const unique=[...new Set(ins)],outset=[...new Set(outs)],Y=(a,n)=>a.length===1?80:49+63*a.indexOf(n);
    return [frame(9,9,342,138)+unique.map(x=>tag(72,Y(unique,x),x,blue,99)).join('')+outset.map(x=>tag(285,Y(outset,x),x,jade,99)).join('')+
      r(2,j=>j===v||v===2?arrow([126,Y(unique,ins[j])],[228,Y(outset,outs[j])],j?ochre:jade):''),
      v===2?'这里有 '+unique.length+' 种输入和 '+outset.length+' 种输出。':'所选记录为 '+ins[v]+' 对应 '+outs[v]+'。',why];
  });
  pairedOutput('math.choose-a-single-valued-pitch-encoding-for-overlapping-voices','一个输入能同时给两个单值输出吗？','只核对题中的数字。两条记录来自同一时刻。',['同一时刻','同一时刻'],[3,6],'若要求输出是一个数，同一时刻却对应 3 和 6 两个数，不能按现有规则构成单值函数。');
  pairedOutput('math.bnu-eight-upper-wheel','两个不同时间能给同一种高度吗？','摩天轮在第 2 和第 6 分钟都为 15 米。',['2 分钟','6 分钟'],['15 米','15 米'],'两个不同输入可以有相同输出。这两条记录只出现一种高度值 15 米。');
  pairedOutput('math.test-a-curve-by-a-vertical-slice','横坐标相同的两个点说明什么？','依次显示 A(2,1)、B(2,5) 所表示的对应。',['x＝2','x＝2'],['y＝1','y＝5'],'同一输入 2 对应 1 和 5 两个不同值，所以整条曲线不能作为以 x 为输入的单值函数图像。');
  steps('math.separate-a-rule-from-the-recorded-input-output-pairs-in-its-history','表、图和计算规则各能回答什么？','这里用一组示意水位说明三种表示。公式是例子，不能只由有限个点推出唯一规则。',['逐时记录','图像','明确公式'],k=>{
    const G=plane(0,3,0,6);
    return [k===0?pairs(4,i=>frame(-40,10,80,129,sky)+note(0,47,'t＝'+i)+note(0,102,'h＝'+2*i)):
      G.background+G.curve(x=>2*x)+r(4,i=>G.spot(i,2*i))+dashboard('示意水位',k===2?'h＝2t':'连线看趋势',k===2?'t＝1.5':'四个点',k===2?'h＝3':''),
      ['表格保留已有四个时刻的记录。','连线能帮助看变化，不能替代明确的计算约定。','给定公式和范围后，能直接代入范围内的时刻。'][k],
      '第三张卡首次明确提出可代入的解析式。查表与读图也能表达对应关系。'];
  });
  travel('math.bnu-eight-upper-layers','第三层有几个，前三层又有几个？','每增加一层，该层的球数和层号相等。点击或拖动观察累计数量。','层数',1,5,3,v=>[
    frame(9,9,342,138)+r(v,i=>r(i+1,j=>tap(0,i+1,bead(99+(j-i*.5)*24,28+i*24,10,i===v-1?gold:grass))))+
      txt(248,49,'本层 '+v+' 个',149,ink,16)+txt(248,96,'共 '+v*(v+1)/2+' 个',149,jade,18),
    '从第一层到第 '+v+' 层共有 '+v*(v+1)/2+' 个球。','第三层放 3 个，前三层共有 1＋2＋3＝6 个。']);
  travel('math.bnu-eight-upper-inputs','从零时开始记录，一天有几条？','每格一个整点。拖动到当天最后一个整点，记得算进起始的零时。','记录到',0,23,12,v=>[
    frame(9,8,342,139)+grid(20,20,40,8,3,(x,y,i)=>tap(0,i,b(x,y,35,31,i===v?gold:i<v?mint:sky,5)+note(x+17,y+21,i))),
    '0 时到 '+v+' 时含两端，共有 '+(v+1)+' 个不同输入。','23−0＋1＝24。次日 0 时不属于当天的整点输入。'],'时');
  lookup('math.bnu-eight-upper-points','横坐标 −2 对应表中哪个值？','三个输入分别对应一条记录。','x','y',[[-2,7],[0,3],[2,-1]],(k,x,y)=>'横坐标 '+x+' 对应纵坐标 '+y+'。','输入 −2 与 7 在同一条记录里，对应点是 (−2,7)。');
  series('math.bnu-eight-upper-infer','从输出反查正比例函数的输入','已知 x＝−7 时 y＝21。拖到 y＝−21 查输入。','y＝−3x',x=>-3*x,-8,8,-7,1,'x','y','k＝21÷(−7)＝−3。−3x＝−21 时 x＝7。',[[-7,21],[7,-21]]);
  travel('math.compress-a-discrete-fare-table-by-equal-runs','把连续同价的站数合并成一栏','每个小格对应一个站数。移动所乘站数，读取相同票价覆盖的连续范围。','站数',1,8,4,v=>{
    const fee=[2,2,3,3,3,4,4,4],group=i=>fee[i]-2;
    return [frame(9,9,342,137)+r(8,i=>tap(0,i+1,b(21+i*40,24,37,62,[sky,mint,warm][group(i)],4,i+1===v?ink:paper,2)+
      note(39+i*40,46,i+1+'站')+note(39+i*40,74,fee[i]+'元')))+tag(180,120,['1 至 2 站','3 至 5 站','6 至 8 站'][group(v-1)],ink,145),
      '乘坐 '+v+' 站对应 '+fee[v-1]+' 元。','1 至 2 站 2 元、3 至 5 站 3 元、6 至 8 站 4 元。票价发生两次变化，最少三栏。'];
  });
  const shiftQuad=(id,title,task,f,lo,hi,lowY,highY,start,changes,why)=>{
    const G=plane(lo,hi,lowY,highY);
    travel(id,title,task+' 灰线表示原图，绿线表示移后的图。','上移',0,6,start,v=>[
      G.background+G.curve(f,'#a2b6bb')+G.curve(x=>f(x)+v)+dashboard('上移 '+v,'原值＋'+v,changes(v),'横坐标不变'),
      '每一个输入对应的函数值增加 '+v+'。'+changes(v)+'。',why]);
  };
  shiftQuad('math.translate-a-parabola-vertically-by-adding-to-its-output','向上移动时，二次项变了吗？','原函数 y＝−2x²。移动到上方五个单位。',x=>-2*x*x,-2,2,-8,6,5,v=>'y＝−2x²'+signed(v),'上移 5 得 y＝−2x²＋5，开口向下，顶点为 (0,5)。');
  shiftQuad('math.quadratic-boundary-floor','让整个区间都不低于四','比较 0≤x≤3 上 y＝(x−2)²＋1 的最低点。',x=>(x-2)**2+1,0,3,0,11,3,v=>'最小值 '+(1+v),'顶点 x＝2 在指定区间内，最小值是 1。至少上移 4−1＝3。');
  series('math.compare-parabolic-values-by-distance-from-the-symmetry-axis','离对称轴等远，输出相同吗？','对照 x＝1 和 x＝3 的两条记录。','(x−2)²＋1',x=>(x-2)**2+1,0,4,1,.5,'x','y','1 和 3 到对称轴 x＝2 的距离都是 1。函数值均为 1²＋1＝2。',[[1,2],[3,2]],false,x=>'距轴 '+Math.abs(x-2));
  lookup('math.recover-a-quadratic-rule-from-three-distinct-inputs','二次式的常数项在哪里？','f(x)＝ax²＋bx＋c，选择使其余项都为零的输入。','x','f(x)',[[0,2],[1,6],[-1,4]],(k,x,y)=>x===0?'平方项与一次项都消失，只剩 c。':'代入还会包含 a 与 b。','f(0)＝c＝2。另两条给出 a＋b＝4、a−b＝2，所以 a＝3，b＝1。');
  travel('math.sh54-9a-square-ratio','经过固定点，a 该取多少？','固定蓝点 (−2,12)。调节 y＝ax² 的系数，核对曲线能否经过这个点。','系数 a',1,5,2,v=>{
    const G=plane(-2,2,0,20);
    return [G.background+G.curve(x=>v*x*x)+G.spot(-2,12,blue,6)+G.spot(-2,4*v,coral,4)+dashboard('y＝'+varTerm(v,'x²'),'x＝−2','算得 '+4*v,'目标 12'),
      '代入 −2，输出是 4a＝'+(4*v)+'。','12＝a×(−2)²＝4a，所以 a＝3。'];
  });
  travel('math.transfer-parabola-table-columns','右移之后，表中哪些量不变？','原图 y＝2x²。三条记录的输出保持 8、0、2 不变，拖动右移距离。','右移',0,5,3,v=>[
    pairs(3,i=>frame(-52,10,104,132,sky)+note(0,39,'原 x＝'+[-2,0,1][i])+note(0,80,'新 x＝'+([-2,0,1][i]+v),blue)+tag(0,116,'y＝'+[8,0,2][i],jade,83)),
    '新的输入行是 '+[-2,0,1].map(x=>x+v).join('、')+'。','每个横坐标加 3，依次得到 1、3、4。对应的纵坐标不变，新图像为 y＝2(x−3)²。']);
  travel('math.bracket-decimal-grid','哪两个相邻十分位数夹着正根？','比较相邻十分位数的平方和 6 的大小。','左端',2,2.8,2.4,x=>{
    const v=fmt(x+.1),a=fmt(x*x),q=fmt(v*v);
    return [frame(9,9,342,138)+bar(44,x+'²',a,0,9)+bar(100,v+'²',q,0,9)+l(204,16,204,121,coral,2)+note(180,137,'红线表示 6'),
      a+' '+rel(a,6)+' 6，'+q+' '+rel(q,6)+' 6。','2.4²＝5.76，2.5²＝6.25。正数的平方随正数增大，所以 2.4＜√6＜2.5。'];
  },'',.1);
  series('math.end-a-depletion-model-at-the-physical-boundary','料箱用完后还能接着画吗？','开始有 36 千克，每分钟出料 4 千克，只画到料箱用空为止。','36−4t',x=>36-4*x,0,9,5,.5,'分钟','余量 kg','36−4t＝0 时 t＝9。模型适用 0≤t≤9，不能外推为负余量。');
  travel('math.apply-a-segment-rule-at-a-function-breakpoint','每满一小时，计费何时跳变？','前两小时共 8 元，超过两小时后每满一小时另收 3 元。图示从半小时开始。','停车时长',.5,5.5,4,v=>{
    const G=plane(0,6,0,20),n=Math.max(0,Math.floor(v-2)),charge=8+3*n;
    return [G.background+r(4,i=>{const lo=i?i+2:.5,q=8+3*i;return G.through([[lo,q],[i+3,q]])+G.spot(lo,q,jade,5)+d(...G.P(i+3,q),5,paper,jade,1.6);})+
      G.guide(v,charge)+dashboard('费用阶梯',v+' 小时','加收 '+n+' 次',charge+' 元'),
      '超过两小时后又满 '+n+' 个整小时，收费 '+charge+' 元。','4 小时恰好超出 2 个整小时，8＋2×3＝14 元。'];
  },'小时',.25);
  travel('math.compare-piecewise-affine-plans-on-a-common-partition','两个方案换公式的时点不同','A 在 5 次处换公式，B 在 8 次处换公式。拖动次数，检查每段分别应看哪两个规则。','次数',0,12,6,v=>[
    frame(9,9,342,138)+r(2,i=>note(34,45+53*i,i?'B':'A')+b(59,24+53*i,22*(i?8:5),32,sky,3)+b(59+22*(i?8:5),24+53*i,22*(i?4:7),32,mint,3))+
    l(169,19,169,117,ink,1.6,'3 4')+l(235,19,235,117,ink,1.6,'3 4')+note(169,137,5)+note(235,137,8)+point(0,59+22*v,67,22),
    '当前 '+v+' 次，'+([5,8].includes(v)?'恰在分界点，应核对等号归属。':v<5?'两者都在首段。':v<8?'A 已换式，B 还在首段。':'两者都已换式。'),
    '把两个边界 5 和 8 一并保留，再逐段比较。题目未给具体公式，不能提前断言哪个方案更便宜。']);
  // Linear-combination strip. Keep every coefficient (including zero)
  // in its own column, so the row operation is visible on the constant too.
  const combine=(a,b,m=1,n=1)=>a.map((value,j)=>value*m+n*b[j]);
  const canonical=(numbers,symbols=['x','y','z'])=>{
    const lhs=numbers.slice(0,-1).reduce((s,a,j)=>s+(s&&a>0?'＋':'')+varTerm(a,symbols[j]),'')||'0';
    return lhs+'＝'+numbers[numbers.length-1];
  };
  const tableEq=(rows,terms,focus=2)=>frame(8,8,344,140)+
    rows.map((a,j)=>at(24,32+45*j,txt(27,6,['甲式','乙式','合并'][j],49,j===focus?jade:ink,14)+
      a.map((v,i)=>{
        const width=251/a.length,x=64+(i+.5)*width,last=i===a.length-1;
        return b(x-width/2+2,-18,width-5,36,j===focus?(!v&&!last?gold:mint):last?ivory:sky,5)+
          txt(x,5,last?'＝ '+v:v===0?'0'+terms[i]:varTerm(v,terms[i]),width-9,ink,15);
      }).join(''))).join('');
  const eliminate=(id,task,a,b,m,n,why,terms=['x','y','z'])=>{
    const out=combine(a,b,m,n),amount=(v,side)=>v===1?side:v===-1?'负'+side:v+'倍'+side;
    const op=amount(m,'甲')+(n>0?' 加 ':' 减 ')+amount(Math.abs(n),'乙');
    steps(id,'让一列的系数抵消',task+' 式甲 '+canonical(a,terms)+'，式乙 '+canonical(b,terms)+'。',['原式','调整倍数','合并'],v=>{
      const rows=v?[a.map(x=>x*m),b.map(x=>x*Math.abs(n))]:[a,b];
      if(v===2)rows.push(out);
      return [tableEq(rows,terms)+(!v?note(180,130,'同类项上下对齐'):v===1?txt(180,131,'下一步　'+op,284,ink,15):''),
        v===0?'每列依次对应同一类项，最后一列为等号右边。':v===1?'将两式调整倍数，等号两边同步处理。'+op+'。':'合并得 '+canonical(out,terms)+'。黄色的 0 表示本次抵消的项。',why];
    });
  };
  eliminate('math.system-elimination','把两式相加，看看 y 的系数发生什么变化。',[1,1,13],[1,-1,5],1,1,'得到 2x＝18，所以 x＝9。代回第一式可得 y＝4。');
  eliminate('math.system-shared-unit-rates-from-two-batches','甲、乙两种沙每袋质量为 x、y 千克。两次称量分别用了 2 袋甲 1 袋乙、1 袋甲 3 袋乙。',[2,1,16],[1,3,23],3,-1,'由 2x＋y＝16、x＋3y＝23 得 5x＝25，x＝5 千克，y＝6 千克。');
  eliminate('math.two-linear-measurements-with-fixed-baseline-and-unit-step','x 表示空盒质量，y 表示每个零件质量。4 个零件和 2 个零件都用同一盒。',[1,4,29],[1,2,17],1,-1,'两次相减，盒子抵消，2y＝12。每个零件重 6 克，盒子重 5 克。');
  eliminate('math.underdetermined-system-enumerate-bounded-integer-solutions','按“第二式减第一式”排列上、下两行。',[1,2,3,14],[1,1,1,7],1,-1,'x 抵消，得到 y＋2z＝7。保留 x＋y＋z＝7 及三个数均为正整数的要求。');
  eliminate('math.recover-tiered-unit-prices-from-two-bills-above-one-cutoff','令 x 为前 10 立方米单价，y 为超出部分单价。上行为 15 立方米，下行为 12 立方米。',[10,5,35],[10,2,26],1,-1,'超出的 3 立方米多付 9 元，y＝3。代回得 10x＝20，所以两档单价依次是 2 和 3 元/立方米。');
  eliminate('math.infer-common-session-duration-by-comparing-rows-with-one-unchanged-group-count','每种活动的单次时长两天相同，x 记书法每次用时，y 记绘本每次用时。',[4,3,17],[3,3,15],1,-1,'绘本次数相同，差值对应一次书法。书法每次用 2 格，绘本每次用 3 格。');
  eliminate('math.choose-addition-or-subtraction-from-signed-coefficients','两式的 y 项系数已经互为相反数。',[4,3,23],[2,-3,7],1,1,'6x＝30，得到 x＝5。回代两式均给出 y＝1。');
  eliminate('math.scale-whole-equations-to-eliminate-a-variable','观察第一式乘几后，能与第二式相加消去 y。',[2,3,11],[3,-6,6],2,1,'3×2＝6，和 −6 相加为 0，所以第一式两边都乘 2。相加得到 7x＝28。');
  eliminate('math.trace-elimination-in-two-rows-of-counting-rods','上行减下行后，哪一种未知量保留？',[3,1,19],[1,1,9],1,-1,'两行各有 1 个乙，抵消后得到 2甲＝10。只剩甲，甲＝5。',['甲','乙']);
  eliminate('math.bnu-eight-upper-opposite','先看 y 系数，再决定两式相加还是相减。',[2,3,19],[4,-3,5],1,1,'合并得到 6x＝24，所以 x＝4。代回第一式，y＝11/3。');
  eliminate('math.bnu-eight-upper-reduce','用第一条记录的三倍减去含 3z 的一行。',[1,1,1,12],[2,1,3,28],3,-1,'3×12−28＝8。原来 3z 与 3z 抵消后得到 x＋2y＝8，因此 a＝8。');
  eliminate('math.bnu-eight-upper-choose','直接相加，看看同一列的正负号。',[1,-1,4],[1,1,18],1,1,'直接相加消去 y，2x＝22，得到 x＝11，回代得 y＝7。');
  steps('math.three-variable-add-subtract-eliminate-same-variable-twice','共用第一式，同时消去两个 z','上方轮换第二、第三式，下方固定为 x＋y＋z＝9。最末行显示上式减下式。',['第二减第一','第三减第一'],v=>{
    const a=v?[1,3,1,15]:[2,1,1,14],b=[1,1,1,9],c=combine(a,b,1,-1);
    return [tableEq([a,b,c],['x','y','z']),v?'第三式减第一式，得到 2y＝6。':'第二式减第一式，得到 x＝5。','两次都可消去 z，得 x＝5、y＝3。代回保留的第一式得到 z＝1。'];
  });
  const stripEq=(id,values,why)=>add(id,'每个系数表示几个单位？',values[0]+' 点选不同种类，核对它对总量的贡献。',[C('类型',values[1])],v=>{
    const labels=values[1],counts=values[2],formula=values[3],n=counts.length,step=n===2?55:39;
    return [frame(9,8,342,139)+counts.map((q,j)=>tap(0,j,at(0,27+j*step,b(20,-13,319,32,j===v?ivory:paper,5,j===v?ochre:teal,1)+
      txt(66,8,labels[j],80,ink,13)+r(q,i=>b(114+i*32,-9,28,24,[blue,jade,ochre][j],4)+t(128+i*32,8,['x','y','z'][j],paper,14))))).join('')+
      txt(180,137,formula,300,ink,15)+rows(labels,v),
      labels[v]+' 对应 '+counts[v]+' 个 '+['x','y','z'][v]+'，写成 '+varTerm(counts[v],['x','y','z'][v])+'。',why];
  });
  stripEq('math.linear-system-model-define-and-reuse-two-variables',['蓝胶带每卷 x 元，绿胶带每卷 y 元，合计 34 元。',['蓝胶带','绿胶带'],[2,4],'2x＋4y＝34'],'两卷蓝胶带共 2x 元，四卷绿胶带共 4y 元，因此 2x＋4y＝34。');
  stripEq('math.inverse-system-design-scenario-with-plausible-units',['每个甲和乙的质量分别为 x 和 y 克。',['甲材料','乙材料'],[2,3],'2x＋3y＝18（克）'],'2 和 3 表示个数，每个的质量以克为单位。2 个甲与 3 个乙总质量为 18 克。');
  stripEq('math.three-variable-system-build-three-comparable-constraints',['甲、乙、丙每件分别重 x、y、z 克，这次共重 55 克。',['甲','乙','丙'],[2,1,3],'2x＋y＋3z＝55'],'丙有三件，乙只有一件。总质量为 2x＋y＋3z 克。');
  stripEq('math.bnu-eight-upper-harvest',['每束产量分别为 x、y、z，总共取了 3 束、1 束、4 束。',['甲','乙','丙'],[3,1,4],'总产量 3x＋y＋4z'],'z 是每束丙的产量。共 4 束丙，所以 z 的系数为 4。');
  const systemCard=(id,exprs,notes,why)=>steps(id,'整理后，两个未知数都保留了吗？','点选原题中的等式，检查未知数个数与最高次数。',exprs.map((_,j)=>'式 '+(j+1)),j=>[
    frame(9,9,342,138)+txt(180,50,exprs[j],310,ink,21)+arrow([180,65],[180,88])+txt(180,124,notes[j],310,jade,15),notes[j]+'。',why]);
  systemCard('math.two-variable-linear-equation-simplify-count-and-degree',['4x−y＝9','xy＝9','2x＋3x＝9'],['两个不同未知数，次数都是一','xy 的次数为二','合并后只含 x 一个未知数'],'4x−y＝9 整理后有两个一次未知量。次数要看每个项中所有字母的指数和。');
  systemCard('math.bnu-eight-upper-identify',['xy＝6','x²＋y＝6','x＋2y＝6','x＋y＝y'],['乘积 xy 是二次项','x 的平方是二次项','两个未知数、最高次数一','两边消去 y，只剩 x＝0'],'x＋2y＝6 符合二元一次方程。出现两个字母不代表化简后一定保留两个未知数。');
  const substitute=(id,title,task,expr,combined,reduced,why)=>equation(id,title,task,[
    [expr,'看已知关系','用同一个量替换对应的字母'],[combined,'代入或移项','留意括号与符号'],[reduced,'合并同类项','回到原式复核']],why);
  substitute('math.substitution-isolate-variable-with-unit-coefficient','让 y 单独留在左边','4x＋y＝11。先找系数为 1 的未知数。','4x＋y＝11','4x＋y−4x＝11−4x','y＝11−4x','两边同减 4x，可直接把 11−4x 作为另一个方程中 y 的替代式。');
  substitute('math.substitute-entire-expression-into-other-equation','代入 4y 时，括号能不能漏？','已有 y＝2x−3，代入 x＋4y＝16。','y＝2x−3','x＋4(2x−3)＝16','9x−12＝16','4 乘整个 2x−3，得到 8x−12。代入后只有一个未知数。');
  substitute('math.linear-system-method-choice-by-available-structure','已给出 x 的表达式，先代哪一项？','把 x＝12−2y 代入 3x＋y＝16。','x＝12−2y','3(12−2y)＋y＝16','36−5y＝16','3 要乘整个括号。解得 y＝4，再代回 x＝4。');
  substitute('math.three-variable-substitution-express-and-reconstruct-triple','把含两个字母的式子代入 z','原式 x＋2z＝10。','z＝8−x−y','x＋2(8−x−y)＝10','x＋2y＝6','展开得 16−x−2y＝10，整理得到 x＋2y＝6。');
  substitute('math.bnu-eight-upper-isolate','从 x＋3y＝14 表出 x','保持右边是关于 y 的式子。','x＋3y＝14','x＋3y−3y＝14−3y','x＝14−3y','把 x 换成 14−3y 后，回到原式会得到 14＝14。');
  substitute('math.bnu-eight-upper-brackets','括号外的三倍影响常数吗？','已知 x＝y＋4，代入 3x−y＝22。','x＝y＋4','3(y＋4)−y＝22','2y＋12＝22','展开后的常数来自 3×4，等于 12。');
  substitute('math.bnu-eight-upper-method','第一式已经给出 y，怎样消去它？','将 y＝3x＋1 代入 4x＋2y＝22。','y＝3x＋1','4x＋2(3x＋1)＝22','10x＋2＝22','得到 x＝2，代入原式得 y＝7。验证 4×2＋2×7＝22。');
  equation('math.describe-an-elimination-algorithm-with-a-stop-test','求出 x 以后，怎样找回 y？','题目问的是回代步骤。这里用 x＋y＝8、2x−y＝4 作为演示例子。',[
    ['3x＝12，x＝4','先消去 y','这一步只给出 x'],['4＋y＝8','把 x 代回第一式','解得 y＝4'],['2×4−4＝4','再检查另一式','两式同时成立']],'把已经求得的 x 代回一条能确定 y 的原方程，再用完整数对检查两条方程。');
  equation('math.bnu-eight-upper-backsolve','从最后一个未知数开始回代','给出 z＝4、y＋2z＝15、x＋y＋z＝20。',[
    ['z＝4','已有定值','先代入只含 y、z 的方程'],['y＋2×4＝15','解出第二个量','y＝7'],['x＋7＋4＝20','代回三元式','x＝9']],'依次得到 z＝4、y＝7、x＝9。9＋7＋4＝20。');
  equation('math.recover-two-coefficients-from-specified-solution-pairs','两组点怎样变成关于参数的方程？','已知 (1,4)、(3,8) 都在 y＝ax＋b 上。',[
    ['4＝a＋b','第一组输入和输出','x＝1，y＝4'],['8＝3a＋b','第二组输入和输出','x＝3，y＝8'],['8−4＝2a','相减消去 b','a＝2，回代 b＝2']],'联立 a＋b＝4、3a＋b＝8。代回验证 y＝2x＋2 通过给出的两个点。');
  travel('math.bnu-eight-upper-rods','全行乘四，右端也跟着变吗？','原行 2x＋3y＋z＝15。拖动同乘的正整数，比较上下两行。','倍数',1,6,4,v=>[
    tableEq([[2,3,1,15],[2*v,3*v,v,15*v]],['x','y','z'],1)+note(180,131,'同一行所有数都乘 '+v),
    '变为 '+canonical([2*v,3*v,v,15*v])+'。','整行乘 4 后，得到 8x＋12y＋4z＝60。']);
  add('math.bnu-eight-upper-align','六和九的最小共同倍数','分别放大两行 y 的系数，观察第一次能在同一刻度重合的位置。',[R('第一式倍数',1,6,2),R('第二式倍数',1,4,2)],(a,q)=>[
    frame(9,9,342,138)+bar(45,'6y',6*a,0,36,'y')+bar(95,'9y',9*q,0,36,'y',blue)+
      r(7,i=>l(80+i*31,32,80+i*31,57,paper,1))+r(5,i=>l(80+i*46.5,82,80+i*46.5,107,paper,1))+note(180,134,'相同块表示一组原系数')+rail(0,a,1,6),
      '两行系数分别为 '+6*a+' 和 '+9*q+'，'+(6*a===9*q?'可以相减消去 y。':'还不相等。'),'6×3＝9×2＝18，18 是最小正公倍数。']);
  steps('math.design-second-measurement-with-different-component-proportions','第二次称量只增加哪一种？','第一次称一大块和一小块。更改第二次的组合，比较多出的部分。',['两大一小','一大两小','两大两小'],v=>{
    const a=v===1?1:2,q=v===0?1:2;
    return [frame(9,9,342,138)+r(2,i=>note(57,47+i*65,i?'第二次':'第一次')+r(i?a:1,j=>b(110+52*j,22+i*65,43,39,blue,4))+
      r(i?q:1,j=>d(248+42*j,41+i*65,13,gold,ink,1.4))),
      '比第一次多了 '+(a-1)+' 个大块和 '+(q-1)+' 个小块。','第二次称一大块和两小块。两次总质量相减，大块与共同的小块都抵消，正好剩一个小块。'];
  });
  const testPair=(id,task,options,proof,start=0)=>steps(id,'同一个数对，两行都要成立',task,options.map(([x,y])=>'('+x+','+y+')'),v=>{
    const [x,y]=options[v],a=x+y,q=2*x-y;
    return [frame(9,9,342,138)+txt(180,42,x+'＋'+y+'＝'+a,306,ink,19)+txt(180,87,'2×'+x+'−'+y+'＝'+q,306,blue,19)+
      note(180,131,'第一式 '+a+rel(a,8)+'8　第二式 '+q+rel(q,4)+'4'),
      '代入 x＝'+x+'、y＝'+y+'，满足 '+(Number(a===8)+Number(q===4))+' 条方程。',proof];
  },start);
  testPair('math.system-common-solution-verify-every-row','依次代入 x＋y＝8 和 2x−y＝4。',[[3,5],[5,3],[4,4]],'只有 (4,4) 可使 4＋4＝8 与 2×4−4＝4 同时成立。');
  testPair('math.bnu-eight-upper-common','将 (3,5) 与公共解在两式 x＋y＝8 和 2x−y＝4 中的表现比较。',[[3,5],[4,4]],'(3,5) 只满足第一式，因为 2×3−5＝1，不等于 4。');
  series('math.single-two-variable-equation-free-choice-and-partner','给 x 一个值，另一个量该是多少？','把 3x＋2y＝14 变成 y＝(14−3x)/2。拖动 x，检查横纵坐标是否符合原式。','(14−3x)/2',x=>(14-3*x)/2,0,6,2,.5,'x','y','x＝2 时，6＋2y＝14，2y＝8，所以 y＝4。',[[2,4]],false,x=>'3x＝'+3*x);
  const splitCount=(id,title,query,n,a,q,c1,c2,start,total,why)=>travel(id,title,query+' 每一格表示一件，绿色与蓝色分别表示两类。',c1,0,n,start,v=>{
    const price=a*v+q*(n-v),cols=Math.min(10,n),rows=Math.ceil(n/cols),w=Math.min(30,283/cols);
    return [frame(9,9,342,138)+r(n,i=>b(180+w*(i%cols-cols/2)+1,20+Math.floor(i/cols)*31,w-3,27,i<v?jade:blue,4)+
      t(180+w*(i%cols+.5-cols/2),38+Math.floor(i/cols)*31,i<v?a:q,paper,13))+
      txt(180,101,c1+' '+v+'　'+c2+' '+(n-v),311,ink,14)+txt(180,132,a+'×'+v+' ＋ '+q+'×'+(n-v)+' ＝ '+price,315,ink,17),
      '总数为 '+n+'，加权合计 '+price+'。'+(total?'与目标 '+total+' 相差 '+Math.abs(total-price)+'。':''),why];
  });
  splitCount('math.derive-system-from-count-total-and-weighted-total','十二张卡怎样组成三十九分？','普通卡每张 2 分，特制卡每张 5 分。',12,2,5,'普通卡','特制卡',6,39,'若两类张数为 x、y，则 x＋y＝12、2x＋5y＝39，得到普通卡 7 张、特制卡 5 张。');
  splitCount('math.bnu-eight-upper-postage','同样十张邮票，面值如何变？','8 角邮票有 6 张，其余是 12 角邮票。',10,8,12,'8 角票','12 角票',6,0,'8×6＋12×4＝96，共 96 角。');
  splitCount('math.bnu-eight-upper-legs','全算兔时，多算了几只足？','鸡兔共 20 只，足共 52 只。先把鸡的只数调为 0，再逐一换回。',20,2,4,'鸡','兔',0,52,'全算兔共 80 只足，比实际多 28 只。每换回一只鸡少 2 只足，所以有 14 只鸡、6 只兔。');
  travel('math.system-ratio-between-parts-versus-fraction-of-total','甲是乙的三分之二，谁分三份？','每格表示相同的人数。拖动每份人数，保持甲有两份、乙有三份。','每份人数',1,12,4,v=>[
    frame(9,9,342,138)+r(2,i=>note(57,48+i*55,i?'乙 y':'甲 x')+r(i+2,j=>b(100+75*j,24+55*i,70,35,i?blue:jade,4)+
      t(135+75*j,47+i*55,v,paper,16)))+note(180,139,'甲 '+2*v+' 人　乙 '+3*v+' 人'),
    '甲、乙人数之比是 '+2*v+'∶'+3*v+'，始终为 2∶3。','甲组 x 是乙组 y 的三分之二，所以 x＝2y/3，等价于 3x＝2y。']);
  const transfer=(id,amount,unit,who,why)=>travel(id,'一边减少，另一边怎样变？','用初始 '+3*amount+' 与 '+amount+unit+' 的示例说明 x、y 的变化。'+who+'转移 '+amount+unit+' 后相等。','已转移',0,amount,0,v=>[
    frame(8,9,344,139)+bar(46,'甲 x',3*amount-v,0,3*amount,unit)+bar(96,'乙 y',amount,v,3*amount,unit,blue)+
    txt(180,137,'x−'+v+'　'+rel(3*amount-v,amount+v)+'　y＋'+v,308,ink,16),
    '此时甲有 '+(3*amount-v)+unit+'，乙有 '+(amount+v)+unit+'，差为 '+(2*amount-2*v)+unit+'。',why],unit);
  transfer('math.system-internal-transfer-preserve-total-and-update-parts',4,'件','甲箱给乙箱','甲箱减少 4 件，乙箱增加 4 件，等式为 x−4＝y＋4。总量没有变化。');
  transfer('math.bnu-eight-upper-exchange',8,'元','甲给乙','甲少 8 元、乙多 8 元，原来的差要减少 16 元。相等时可知原来甲比乙多 16 元。');
  add('math.rate-pair-from-opposite-and-same-direction-laps','反向首次相遇，两人合走几圈？','轨道长 300 米，30 秒首次相遇。选一组满足条件的速度，拖动时间。',[R('时间',0,30,15,'秒'),R('甲速度 x',1,9,6,'米/秒')],(v,x)=>{
    const y=10-x,a=2*Math.PI*x*v/300,z=-2*Math.PI*y*v/300,P=u=>[93+59*Math.sin(u),77-59*Math.cos(u)];
    return [frame(8,9,344,139)+d(93,77,59,'none',sky,12)+[a,z].map((u,j)=>wire(Array.from({length:52},(_,i)=>P(u*i/51)),j?jade:blue,6)+
      d(...P(u),j?5:8,j?jade:blue,paper,1)).join('')+txt(250,41,'甲 '+x*v+' 米',169,blue,15)+txt(250,81,'乙 '+y*v+' 米',169,jade,15)+
      txt(250,123,'合计 '+10*v+' 米',175,ink,15)+rail(0,v,0,30),
      '示例中 x＝'+x+'，y＝'+y+'。两人合走 '+10*v+' 米。','反向首次相遇时合计一圈，30x＋30y＝300，即 x＋y＝10。不能只由这条记录确定个人速度。'];
  });
  const integerUse=(id,task,data,why)=>steps(id,'算式成立，还要检查计数单位',task,['计算结果','核对邻数'],v=>[
    pairs(data.length,i=>{
      const [label,n]=data[i];
      return frame(-78,10,156,132)+note(0,36,label)+txt(0,82,v?Math.floor(n)+'　'+Math.ceil(n):n,138,ink,22)+
        note(0,123,v?'邻近整数':'含有半个单位');
    }),v?'改取相邻整数会改变数值，必须回到原模型重新核验。':'当前代数结果含小数，无法直接作为完整个数。',why]);
  integerUse('math.system-check-model-solution-against-original-constraints','一组方程的解为 7.5 与 3.5，题设只允许整箱。',[['甲类箱数',7.5],['乙类箱数',3.5]],'原组若只有这一个公共解，则没有符合不可拆箱要求的整数解。不能把两类箱数擅自取整。');
  integerUse('math.equation-solution-feasibility-units-and-discrete-count','方程给出 7.5，变量表示完整志愿者人数。',[['志愿者人数',7.5]],'7.5 人不合题意。7 人或 8 人也未必满足原条件，应核查数据与模型。');
  travel('math.solve-two-resource-output-rates-from-machine-hours-in-separate-runs','方程的系数为什么是台时？','甲有两台，乙有三台，题中各工作 4 小时。横向每格一小时，纵向每行一台。','小时数',1,6,4,v=>[
    frame(8,9,344,139)+grid(26,20,23,v,5,(x,y,i)=>b(x,y,20,20,i<2*v?blue:jade,3))+
      txt(250,44,'甲 '+(2*v)+' 台时',159,blue,15)+txt(250,82,'乙 '+(3*v)+' 台时',159,jade,15)+txt(250,123,(2*v)+'x＋'+(3*v)+'y',169,ink,16),
    '按 '+v+' 小时，两个系数为 '+2*v+' 和 '+3*v+'。'+(v===4?'题中的总量是 68 件。':'时间改变后总量也需另算。'),'甲 2×4＝8 台时，乙 3×4＝12 台时。总量关系为 8x＋12y＝68。']);
  add('math.model-equal-width-interior-paths-in-a-rectangular-grid-by-two-directions','三列草坪之间有几条通道？','原题有三列两行，外缘没有通道。拖动单块横长与通道宽度，用示例量核对式子。',[R('横长 x',3,7,5,'米'),R('通道 d',1,3,2,'米')],(x,w)=>{
    const u=10,total=3*x+2*w,left=180-total*u/2;
    return [frame(8,9,344,138)+b(left,19,total*u,2*32+w*u,warm,2)+r(6,i=>b(left+i%3*(x+w)*u,19+Math.floor(i/3)*(32+w*u),x*u,32,teal,3)+
      t(left+i%3*(x+w)*u+x*u/2,40+Math.floor(i/3)*(32+w*u),'x',paper,14))+note(180,135,'横向 3x＋2d ＝ '+total+' 米')+rail(0,x,3,7),
      '横向有 3 块草坪和 2 条通道，长度为 '+total+' 米。','每一列之间一条通道，三列只有两个间隔。外缘无通道，横向总长为 3x＋2d。'];
  });
  travel('math.equalize-two-position-usage-by-swapping-roles','同一枚筹码先后经历两种扣分','甲位每轮扣 3 分共四轮，再到乙位每轮扣 1 分共六轮。','已过轮次',0,10,4,v=>{
    const a=Math.min(v,4),q=v-a;
    return [frame(9,9,342,138)+r(10,i=>b(25+i*31,27,28,55,i<v?i<4?blue:jade:sky,4)+note(39+i*31,60,i<4?'−3':'−1',i<v?paper:ink))+
      txt(180,121,'累计扣分 '+3*a+'＋'+q+' ＝ '+(3*a+q),310,ink,16),'已在甲位 '+a+' 轮、乙位 '+q+' 轮，累计扣 '+(3*a+q)+' 分。','4×3＋6×1＝18，共扣 18 分。'];
  });
  travel('math.account-for-each-new-chain-in-a-stick-figure-system','两排图形为什么要分别补一根？','十个图形分为两排，每排至少一个，同排相邻图形只共一边。改变正六边形个数。','六边形',1,9,4,v=>{
    const x=10-v,size=16;
    return [frame(9,9,342,138)+r(x,j=>b(35+j*27,25,27,27,mint,0,jade,1.7))+
      r(v,j=>wire(Array.from({length:7},(_,i)=>[49+j*size*Math.sqrt(3)+size*Math.sin(i*Math.PI/3),86-size*Math.cos(i*Math.PI/3)]),blue,1.7))+
      txt(180,134,'(3×'+x+'＋1) ＋ (5×'+v+'＋1) ＝ '+(32+2*v),314,ink,16),
      '正方形 '+x+' 个，六边形 '+v+' 个，用棒 '+(32+2*v)+' 根。','两排分别需要 3x＋1 与 5y＋1。由 x＋y＝10、3x＋5y＋2＝40 得 y＝4。'];
  });
  steps('math.read-pair-solutions-of-a-two-variable-equation-as-points-on-a-line','交换坐标，点还在直线上吗？','直线表示 2x＋y＝8。对照两个点，检查先代入哪个坐标。',['(3,2)','(2,3)'],v=>{
    const G=plane(0,4,0,8),x=v?2:3,y=5-x;
    return [G.background+G.curve(t=>8-2*t)+G.V(x,ochre,'4 3')+G.spot(x,y,coral,6)+dashboard('2x＋y＝8','x＝'+x,'y＝'+y,'左边 '+(2*x+y)),
      '将所选点代入，2×'+x+'＋'+y+'＝'+(2*x+y)+'。','(3,2) 使左边为 8，位于直线上。(2,3) 使左边为 7，不在直线上。'];
  });
  travel('math.infer-a-fixed-planting-area-from-increments-in-yield-and-harvest','从总增产反推田地面积','示例中总增产量 T＝24 吨。改变每公顷增加的产量 d，图中同色小格合为一公顷的增产量。','每公顷增产',1,6,4,v=>[
    frame(8,8,344,139)+grid(31,24,24,12,2,(x,y,i)=>b(x,y,22,22,Math.floor(i/v)%2?jade:blue,3))+
    t(180,116,'24 ÷ '+v+' ＝ '+fmt(24/v)+' 公顷',ink,17),
    '示例面积为 '+fmt(24/v)+' 公顷。','同一块地的面积不变，总增量 T＝Ad。因 d＞0，所以 A＝T/d。']);
  add('math.bnu-eight-upper-countheads','两足和四足怎样合起来？','拖动鸡、兔的只数，每列小点表示相应动物的足数。',[R('鸡 x',0,8,4),R('兔 y',0,8,3)],(x,y)=>[
    frame(8,8,344,139)+r(2,i=>note(50,40+i*54,i?'兔':'鸡')+r(i?y:x,j=>r(i?4:2,z=>d(99+30*j,29+i*36+12*z,4.5,i?jade:blue))))+
      txt(180,134,'2×'+x+'＋4×'+y+'＝'+(2*x+4*y),315,ink,16)+rail(0,x,0,8),
    '鸡有 '+2*x+' 只足，兔有 '+4*y+' 只足，合计 '+(2*x+4*y)+' 只。','每只鸡两足、每只兔四足。把同类的足数先合起来，得到 2x＋4y。']);
  twoRows('math.bnu-eight-upper-change','七十六件作品怎样分给两学期？','两学期总数固定，拖动第一学期件数，寻找相差 12 件的一对。','第一学期',20,38,30,56,v=>[
    '第二学期比第一学期多 '+(76-2*v)+' 件',['第一',v,0,'件'],['第二',76-v,0,'件'],'第二学期有 '+(76-v)+' 件，差值为 '+(76-2*v)+' 件。'],
    '第二学期件数为 (76＋12)÷2＝44。第一学期为 32，核对 44−32＝12。');
  travel('math.bnu-eight-upper-rates','百分率怎样还原到人数？','全班 40 人，每个圆点一人。拖动达标人数，找百分率 85%。','达标人数',0,40,34,v=>[
    frame(8,8,344,139)+grid(29,39,23,10,4,(x,y,j)=>d(x,y,9,j<v?teal:sky))+txt(290,80,fmt(v*2.5)+'%',93,ink,18),
    '达标 '+v+' 人，占全班 '+fmt(v*2.5)+'%。','40×85%＝34，达标 34 人。']);
  series('math.bnu-eight-upper-roads','速度按小时，时间按分钟怎么办？','模型取每小时 60 千米，横轴单位为分钟。','60t/60',x=>x,0,60,45,5,'分钟','千米','45 分钟＝45÷60＝0.75 小时，行驶 60×0.75＝45 千米。',[],false,x=>'约 '+fmt(x/60,3)+' 小时');
  travel('math.bnu-eight-upper-portions','三人合领一份，需要多少份？','每格三枚小点代表一组。拖动份数，看看恰好和 27 人对应的位置。','份数',1,10,8,v=>[
    frame(8,8,344,139)+r(v,i=>b(20+32*i,20,29,83,mint,4)+r(3,j=>d(35+32*i,35+26*j,9,jade)))+
    t(180,131,'3 × '+v+' ＝ '+3*v+' 人',ink,16),'当前覆盖 '+3*v+' 人，与 27 人相差 '+Math.abs(3*v-27)+' 人。','27÷3＝9，共领 9 份材料。']);
  series('math.bnu-eight-upper-density','密度已知，质量随体积怎样变化？','固定材料密度为 3 克/立方厘米。','m＝3V',x=>3*x,0,18,14,1,'体积 cm³','质量 g','14 立方厘米含 14 个单位体积，质量 3×14＝42 克。');
  const intercept=(id,task,formula,fs,domain,start,why,dash=false)=>{
    const [lo,hi,step=1]=domain,ys=fs.flatMap(f=>[f(lo),f(hi)]),G=plane(lo,hi,Math.min(0,...ys),Math.max(0,...ys));
    travel(id,'两条线在哪里取到相同的值？',task+' 沿横轴移动，比较同一位置的两次读数。','x',lo,hi,start,x=>{
      const a=fmt(fs[0](x),4),q=fmt(fs[1](x),4);
      return [G.background+G.curve(fs[0],blue)+G.through([[lo,fs[1](lo)],[hi,fs[1](hi)]],jade,2.6,dash?'5 3':'')+
        G.spot(x,q,jade,7)+G.guide(x,a)+dashboard(formula[0],'读数 '+a,formula[1],'读数 '+q),
        'x＝'+x+'，两个读数分别为 '+a+'、'+q+'。'+(a===q?'两线在这里相交。':''),why];
    },'',step);
  };
  intercept('math.bnu-eight-upper-intersection','图中两条直线是 y＝2x＋1 与 y＝10−x。',['2x＋1','10−x'],[x=>2*x+1,x=>10-x],[0,6,.5],2,'令 2x＋1＝10−x，得 3x＝9。交点 (3,7) 的横坐标是 3。');
  intercept('math.interpret-a-two-equation-system-as-the-intersection-of-graphs','原图实线从 (0,0) 到 (8,8)，虚线从 (0,8) 到 (8,0)。',['实线 y＝x','虚线 8−x'],[x=>x,x=>8-x],[0,8,.5],4,'两条图线同在 x＝4 时给出 4。方程组的解需要同时给出 x＝4、y＝4。',true);
  intercept('math.bnu-eight-upper-break','每件收入 8 元，成本每件 5 元另加固定 30 元。横轴是整数件数，连线只辅助读交点。',['收入 8x','成本 5x＋30'],[x=>8*x,x=>5*x+30],[0,15],8,'8x＝5x＋30 得 x＝10。卖 10 件收入和成本都是 80 元。');
  travel('math.bnu-eight-upper-baggage','相同计费规则下，固定部分怎样消去？','两件行李都已超出免费额度，质量相差 6 千克。拖动每千克单价，把费用差调成 48 元。','单价',1,12,7,v=>[
    frame(9,8,342,139)+r(6,i=>b(27+51*i,23,47,56,mint,5,jade,1)+t(50+51*i,56,v+' 元',ink,14))+
    txt(180,122,'6 千克 × '+v+' 元/千克 ＝ '+6*v+' 元',308,ink,16),
    '当前费用差为 '+6*v+' 元。','两件都已超额，在相同单价下，费用差等于质量差乘单价。48÷6＝8 元/千克。']);
  steps('math.bnu-eight-upper-readable','交点向左两格、向上三格','在同一坐标网格里分两步定位，每格一单位。',['找横坐标','再找纵坐标'],v=>{
    const X=x=>120+16*x,Y=y=>90-y*16;
    return [frame(8,8,344,139)+r(7,i=>l(X(-4),Y(i-2),X(4),Y(i-2),sky,1.2))+r(9,i=>l(X(i-4),Y(-2),X(i-4),Y(4),sky,1.2))+
      l(X(-4),Y(0),X(4),Y(0),ink,2)+l(X(0),Y(-2),X(0),Y(4),ink,2)+arrow([X(0),Y(0)],[X(-2),Y(0)],blue)+
      (v?arrow([X(-2),Y(0)],[X(-2),Y(3)],jade):'')+bead(X(-2),Y(v?3:0),6)+txt(267,74,v?'(−2, 3)':'x＝−2',130,ink,18),
      v?'交点比横轴高三格，纵坐标为 3。':'交点在纵轴左边两格，横坐标为 −2。','一个交点同时确定两个坐标，解为 x＝−2、y＝3。'];
  });
  travel('math.bnu-eight-upper-output','合作开始后，甲还在工作吗？','甲先单独做 2 天，再与乙合作 4 天。图上每格一天，只统计甲每天 15 件的产量。','合作天数',0,4,4,v=>[
    frame(9,9,342,138)+r(2+v,i=>b(27+51*i,25,47,43,i<2?sky:mint,4)+t(50+51*i,51,15,ink,15))+
      txt(180,96,'单独 2 天　合作 '+v+' 天',310,ink,15)+note(180,128,'甲共完成 '+15*(2+v)+' 件'),
    '甲工作天数是 2＋'+v+'＝'+(2+v)+'，甲的产量 '+(2+v)*15+' 件。','2 天和后续 4 天都有甲参加，15×6＝90 件，不计入乙的产量。']);
  travel('math.bnu-eight-lower-flags','“超过八十”能取八十吗？','每天比原计划多做 3 面彩旗。拖动原计划的整数件数，核对四天总和。','原计划',14,23,17,v=>[
    frame(9,8,342,139)+r(4,i=>b(24+80*i,22,75,53,mint,4,jade,1)+t(61+80*i,54,v+'＋3',ink,16))+
    txt(180,120,'4 × '+(v+3)+' ＝ '+4*(v+3)+' '+rel(4*(v+3),80)+' 80',315,ink,18),
    '四天能做 '+(4*(v+3))+' 面，'+(4*(v+3)>80?'超过':'没有超过')+' 80 面。','4(x＋3)＞80，解得 x＞17。原计划每天至少 18 面。']);
  travel('math.solve-two-elevation-readings-with-different-instrument-heights-on-one-datum','仰角算出的高差等于目标高程吗？','近站眼点高程 2 米，仰角正切固定为 3/4。拖动水平距离，看高差和目标顶高程。','水平距 x',4,16,8,x=>{
    const h=.75*x,u=8,X=36+u*x,Y=127-u*(2+h);
    return [frame(8,8,344,139)+l(22,127,203,127,ink,2)+l(36,127,36,111,blue,4)+wire([[36,111],[X,111],[X,Y],[36,111]],jade,2.5)+
      l(X,111,X,127,blue,2,'4 3')+point(0,X,111,u)+dashboard('高程 / 米','眼点 2','高差 '+h,'顶高 '+(2+h)),
      '正切给出高差与水平距离之比，当前高差 '+h+' 米。','H＝2＋(3/4)x。不同站的高差要分别加回眼点高程，才能对应同一目标顶。'];
  },'米');
  travel('math.recover-a-missing-coefficient-from-the-intersection-of-two-lines','哪条直线能经过公共点 (2,5)？','蓝线 y＝2x＋1 固定，调节绿线 y＝kx−3 的斜率。','k',1,6,3,k=>{
    const G=plane(0,3,-4,15);
    return [G.background+G.curve(x=>2*x+1,blue)+G.curve(x=>k*x-3)+G.spot(2,5,blue,7)+G.spot(2,2*k-3,jade,5)+
      dashboard('x＝2','蓝线 y＝5','绿线 y＝'+(2*k-3),k===4?'同一个点':'纵坐标不同'),
      '当 k＝'+k+' 时，绿线在 x＝2 处的纵坐标为 '+(2*k-3)+'。','5＝2k−3，所以 k＝4。代回两线的 y 都是 5。'];
  });
  series('math.bnu-eight-upper-solutions','横坐标已知，纵坐标怎样求？','把 3x＋y＝8 整理成 y＝8−3x，再找 x＝−2。','8−3x',x=>8-3*x,-4,4,-2,1,'x','y','3×(−2)＝−6，−6＋y＝8，得到 y＝14。',[[-2,14]]);
  varyLine('math.bnu-eight-upper-fitted','用公共点求纵截距 b','直线 y＝3x＋b 经过 (2,9)。比较代入点的纵坐标与目标 9。','纵截距 b',-2,6,2,v=>[3,v,'x＝2 时，y＝6＋('+v+')＝'+(6+v)],'9＝3×2＋b，得到 b＝3。');
  travel('math.bnu-eight-lower-ordering','交点不在整数处，怎样精确读取？','甲收费 20＋2x，乙收费 5x。滑块每增加 1，横坐标增加 1/3。','三分之一的个数',0,30,19,n=>{
    const G=plane(0,10,0,50),u=n/3;
    return [G.background+G.curve(x=>20+2*x,blue)+G.curve(x=>5*x)+G.spot(u,5*u,jade,7)+G.spot(u,20+2*u,blue,5)+
      dashboard('x＝'+(n%3?n+'/3':u),'甲 '+(60+2*n)+'/3','乙 '+5*n+'/3',n===20?'费用相等':'比较分子'),
      '按共同分母 3，两个分子为 '+(60+2*n)+' 和 '+5*n+'。','20＋2x＝5x，所以 3x＝20，x＝20/3。图形只能提供近似位置，分数来自方程。'];
  });
  steps('math.recover-a-positive-measure-from-a-square-law','平方相同就都能作为边长吗？','正方形面积 225 平方厘米。切换两个代数根，看边长条件。',['正根','负根'],v=>[
    frame(8,8,344,139)+(v?wire([[30,30],[130,130]],coral,3)+wire([[130,30],[30,130]],coral,3):b(30,30,100,100,mint,0,jade,2)+t(80,85,225,ink,17))+
    txt(239,49,v?'(−15)²＝225':'15²＝225',165,ink,17)+note(239,100,v?'不能作为边长':'满足边长为正'),
    v?'−15 是方程的根，长度条件排除它。':'15 平方得到 225，且 15 大于 0。','s²＝225 有两个根 ±15。正方形边长取正，所以 s＝15 厘米。']);
  travel('math.check-intersections-and-width-constraints-in-path-grids','三条通道相交，哪里被多算了？','地面长 20 米、宽 12 米，一横两纵均贯穿。橙色表示相交处，两条纵道分开。','道宽 x',1,9,2,x=>{
    const w=x*9,u=(180-2*w)/3;
    return [frame(8,8,344,139)+b(19,24,180,108,mint,0,ink,1.3)+b(19,78-w/2,180,w,sky,0)+
      r(2,i=>b(19+u+(u+w)*i,24,w,108,blue,0)+b(19+u+(u+w)*i,78-w/2,w,w,gold,0))+
      dashboard('平方米','合计 '+44*x,'扣除 '+2*x*x,'实际 '+(44*x-2*x*x)),
      '三个长方形先相加得 '+44*x+' 平方米，两个重叠处合计 '+2*x*x+' 平方米。','总面积 20x＋2×12x−2x²＝44x−2x²。两条纵道分开要求 2x＜20，另有 x＞0。'];
  },'米');
  steps('math.check-all-quadratic-candidate-roots-against-the-original-model-conditions','模型根还要经过哪一道检查？','允许输入从 0 到 5，两个代数根为 4 和 7。',['根 4','根 7'],v=>{
    const x=v?7:4;return [frame(9,9,342,138)+l(40,85,320,85,ink,1.4)+l(40,85,215,85,jade,6)+
      r(9,j=>d(40+j*35,85,4,j<=5?jade:paper,ink,1)+note(40+j*35,117,j))+arrow([40+35*x,38],[40+35*x,75],ochre),
      '输入 '+x+(x<=5?' 在允许范围内。':' 超出上限 5。'),'先列候选根，再与 [0,5] 取交集，只保留 4。'];
  });
  steps('math.choose-higher-volume-from-equal-profit-roots','都能达到利润目标，怎样按清库存选？','同一批库存，切换两种已经达到日利润目标的试算。',['降 1 元','降 3 元'],v=>[
    frame(9,9,342,138)+bar(42,'降 1 元',40,0,60,'件',v?sky:blue)+bar(94,'降 3 元',60,0,60,'件',v?jade:sky)+
      note(180,136,'已选日销量 '+(v?60:40)+' 件'),
    v?'每日预计卖 60 件，日销量多 20 件。':'每日预计卖 40 件。','两方案都满足日利润目标。若只要求尽快售完，在题设销量下选降 3 元。']);
  // The original numerator and denominator are evaluated separately. No
  // cancellation or cross product can validate a zero in an original divisor.
  const divisor=(a,q)=>q?divisor(q,a%q):Math.abs(a);
  const fractionText=(a,q)=>{
    if(!q)return '无定义';
    const g=divisor(a,q),u=(q<0?-1:1)*a/g,v=Math.abs(q/g);
    return u+(v===1?'':'/'+v);
  };
  const stack=(x,y,num,den,col=ink,w=101)=>txt(x,y-9,num,w,col,16)+l(x-w/2,y,x+w/2,y,col,1.5)+txt(x,y+23,den,w,col,16);
  const probe=(id,title,task,numerator,denominator,calc,lo,hi,start,why,compare=null)=>travel(id,title,task+' 拖动 x，逐项代入原式。','x',lo,hi,start,x=>{
    const [u,v]=calc(x),q=fractionText(u,v),s=compare?compare(x):null;
    const verdict=compare?(v?(Math.abs(u/v-s)<1e-8?'两边相等':'两边不等'):'原分母为零'):v?u?'已约成最简值':'分子为零':'原分母为零';
    return [frame(9,9,342,138)+note(69,34,'原式')+note(183,34,'x＝'+x)+note(291,34,'值')+
      stack(69,79,numerator,denominator,ink,95)+arrow([124,79],[139,79],blue)+stack(183,79,u,v,v?blue:ochre,67)+
      arrow([225,79],[241,79])+txt(292,85,q,85,v?jade:ochre,17)+txt(180,135,compare?'另一边 '+s+'　'+verdict:verdict,314,jade,14),
      'x＝'+x+' 时，原分母为 '+v+'，分式'+(v?'为 '+q:'无定义')+'。'+(compare?'另一边为 '+s+'。':'')+verdict+'。',why];
  });
  probe('math.fraction-equation-extraneous','去分母之前，哪一个数已经被排除？','将 (x−2)/(x−2) 与 x−1 比较。','x−2','x−2',x=>[x-2,x-2],-1,5,2,'代入 x＝2，左边是 0/0，没有意义。候选值必须舍去。',x=>x-1);
  probe('math.separate-equation-solutions-from-feasible-answers','挖掉一个点后还有交点吗？','原式 (x−2)/(x−2)＝x−1。检查候选点及两侧的数。','x−2','x−2',x=>[x-2,x-2],-3,7,1,'原式要求 x≠2，此时左边恒为 1。1＝x−1 只会得到被排除的 2，所以没有解。',x=>x-1);
  travel('math.bnu-eight-lower-reject','去分母后的相等能推出原式成立吗？','等式两边同分母。拖动 x 检查两边的分子何时相同、对应分母能否使用。','x',0,7,2,x=>[
    frame(9,9,342,138)+note(180,32,'(x＋1)/(x−3) ＝ 4/(x−3)')+stack(90,79,x+1,x-3)+stack(270,79,4,x-3)+
      txt(180,86,x===3?'？':rel((x+1)/(x-3),4/(x-3)),52,x===3?ochre:ink,19)+note(180,136,x===3?'分子相等，但两个分母都是零':'左式 '+fractionText(x+1,x-3)+'　右式 '+fractionText(4,x-3)),
    x===3?'此时不能比较，两个分式都无定义。':'两边的分子不等，分母同为 '+(x-3)+' 且非零，所以两边不等。','若 x≠3，则需 x＋1＝4。这与 x≠3 矛盾，原方程无解。']);
  probe('math.rational-expression-domain','哪一个输入会让分母消失？','试探 1/(x−5) 的分母。','1','x−5',x=>[1,x-5],0,10,4,'当且仅当 x＝5 时 x−5＝0，所以应排除 5。');
  probe('math.determine-rational-expression-zero-by-numerator-and-domain','分式等于零，还是分式无定义？','对照 x＝−2 与 4。','x−4','x＋2',x=>[x-4,x+2],-4,7,-2,'要使分式为 0，分子必须为 0 且分母不能为 0。取 x＝4，分母为 6，符合。');
  probe('math.evaluate-rational-expression-with-signed-exact-substitution','平方后再与负数相加','在 (x²＋x)/(x−1) 中试一试 x＝−2。','x²＋x','x−1',x=>[x*x+x,x-1],-5,4,-1,'当 x＝−2，分子是 4−2＝2，分母是 −3，所以原式是 −2/3。');
  probe('math.track-signs-when-aligning-opposite-factors-in-rational-expressions','相反因式的比会随 x 变化吗？','比较 4−x 与 x−4 的符号。','4−x','x−4',x=>[4-x,x-4],-3,8,3,'4−x＝−(x−4)，所以 x≠4 时商恒为 −1。');
  probe('math.simplify-rational-expression-before-substituting-to-avoid-redundant-calculation','九十九的平方一定要直接算吗？','先拆解 x²−1，再把 x 移到 99。','x²−1','x−1',x=>[x*x-1,x-1],95,103,97,'x²−1＝(x＋1)(x−1)，原式在 x≠1 时等于 x＋1。代入 99，得 100。',x=>x+1);
  probe('math.preserve-a-fraction-domain-when-introducing-a-variable-factor','同乘 x−4 会损失哪个取值？','把 2/3 扩分，比较新分式与原来常数。','2(x−4)','3(x−4)',x=>[2*(x-4),3*(x-4)],-2,8,3,'原来的 2/3 是常数，x＝4 时却会让新式的分母变成零，不能用新式代替。');
  probe('math.bnu-eight-lower-zero-test','同时查看分子与分母','调节 x，让 (x−5)/(x＋2) 的值为 0。','x−5','x＋2',x=>[x-5,x+2],-4,8,3,'x＝5 时分子为 0，分母为 7。x＝−2 时分母为 0，不能使用。');
  probe('math.cancelled-hole-check','约分能填补空缺吗？','比较原分式与 x＋3，检查 x＝3 附近。','x²−9','x−3',x=>[x*x-9,x-3],-4,7,2,'分子为 (x＋3)(x−3)。约去 x−3 的前提是 x≠3。x＋3 在 3 处为 6，但原式仍无定义。',x=>x+3);
  probe('math.recover-expansion-and-lost-input','扩分会增加哪个限制？','对 1/(x＋2) 的分子分母同时乘 x−1，比较 x＝−2 与 1。','x−1','(x＋2)(x−1)',x=>[x-1,(x+2)*(x-1)],-5,5,0,'新分母是 (x＋2)(x−1)，−2 在原来就须排除，新增限制为 x≠1。');
  const switchTerm=(id,title,task,terms,why)=>steps(id,title,task,terms.map((_,i)=>'式 '+(i+1)),i=>{
    const [a,q,eq,signal,what]=terms[i];
    return [frame(9,9,342,138)+b(24,20,143,115,sky,6)+stack(95,74,a,q)+txt(209,80,eq,72,ink,16)+tag(294,75,signal,jade,94)+note(259,120,'看分母与关系符号'),
      what,why];
  });
  switchTerm('math.classify-rational-equations-by-an-unknown-in-an-original-denominator','式子里有分母，就一定是分式方程吗？','按原式核对分母和等号。',[
    ['x＋1',2,'＝ 5','整式方程','分母只是常数，左边是整式。'],[2,'x＋1','＝ 5','分式方程','分母含 x，且有等号。另需 x≠−1。'],[2,'x＋1','','只有分式','分母含 x，但没有等式。']],'2/(x＋1)＝5 是求 x 的分式方程。');
  switchTerm('math.recognize-rational-expression-by-variable-in-polynomial-denominator','两个整式作商，字母在哪一层？','依次看分子和分母。',[
    ['x＋4','3x−2','','分式','分母 3x−2 含 x。'],['2x−5',4,'','整式','除以 4 等于乘以常数 1/4。'],[7,11,'','常数','11 中没有字母。']],'只有 (x＋4)/(3x−2) 的分母含有字母，且分子、分母都是整式。');
  switchTerm('math.bnu-eight-lower-symbol-ratio','看原式，谁的分母含 t？','将整式 t²−1 也写成分母为 1 的形式对照。',[
    ['t＋2',5,'','整式','分母是常数 5。'],[4,'t−2','','分式','分母是含字母的整式 t−2。'],['7t',8,'','整式','分子含字母，分母没有。'],['t²−1',1,'','整式','原式没有含字母的分母。']],'4/(t−2) 是分式，其中 t≠2。');
  switchTerm('math.bnu-eight-lower-fraction-review','能约去的是因子还是加法项？','a≠0。观察整个分子能否写成 a 乘某个整式。',[
    ['a＋1','a','','不可约','1 没有因子 a，不能单独划去加号前的 a。'],['a＋3','2a','','不可约','a＋3 不是 a 与一个整式的乘积。'],['a(a＋1)','3a','','可约 a','分子分母同时除以非零因式 a，得到 (a＋1)/3。'],['a−2','a','','不可约','−2 这项没有因子 a。']],'只有 a(a＋1)/(3a) 有公因式 a。');

  const equalRate=(id,title,question,varName,lhs,rhs,lo,hi,step,start,getA,getB,unit,why)=>{
    const max=Math.max(getA(lo),getB(lo)),val=x=>(fmt(x,3)===x?'':'约')+fmt(x,3);
    travel(id,title,question+' 调节'+varName+'，观察两条长度何时一致。',varName,lo,hi,start,x=>{
      const a=getA(x),q=getB(x);
      return [frame(9,9,342,138)+txt(180,34,lhs+'　'+rel(a,q)+'　'+rhs,313,ink,17)+bar(69,'左边',a,0,max,unit)+bar(115,'右边',q,0,max,unit,blue),
        '左边'+val(a)+unit+'，右边'+val(q)+unit+'。'+(Math.abs(a-q)<1e-8?'两边匹配。':'两边仍相差'+val(Math.abs(a-q))+unit+'。')+'条末读数最多保留四位小数。',why];
    },'',step);
  };
  equalRate('math.model-a-delayed-departure-with-distance-over-speed-and-time-offset','先出发的半小时补到哪一边？','两人各走 24 公里。乙速度为甲的 1.5 倍，晚出发半小时，两人同时到达。','甲速 v','24/v','0.5＋24/(1.5v)',4,24,1,12,x=>24/x,x=>.5+16/x,'小时','甲用时比乙多半小时，故 24/v＝0.5＋24/(1.5v)，解得 v＝16 公里/时。');
  equalRate('math.recover-baseline-speed-from-equal-duration-with-distance-and-rate-changes','路更长、速度更快，时间能相同吗？','旧方案行驶 60 公里，新方案行驶 84 公里，速度增加 12 公里/时。','原速 x','60/x','84/(x＋12)',12,60,2,24,x=>60/x,x=>84/(x+12),'小时','60(x＋12)＝84x，解得 x＝30，两个分母都非零，两次各用 2 小时。');
  equalRate('math.bnu-eight-lower-train','两段一百二十千米，差一小时','慢车速度 x，快车速度 2x。把快车少用的 1 小时补到右边。','慢车速度','120/x','1＋120/(2x)',20,100,5,40,x=>120/x,x=>1+60/x,'小时','120/x−120/(2x)＝1，解得正速度 x＝60。慢车 2 小时，快车 1 小时。');
  equalRate('math.bnu-eight-lower-work','做的张数不同，如何比较天数？','甲做 60 张，乙做 80 张。乙每天多做 4 张。','甲每天张数','60/x','80/(x＋4)',5,20,1,8,x=>60/x,x=>80/(x+4),'天','60(x＋4)＝80x，得到 x＝12。甲、乙分别每天做 12、16 张，同为 5 天。');
  equalRate('math.equal-batch-different-prices','价格变了，两班买的支数相同吗？','费用分别为 48 元与 60 元，第二班每支多花 1 元。先按商比较，再核对整支数。','便宜笔单价','48/x','60/(x＋1)',1,9,1,3,x=>48/x,x=>60/(x+1),'支','48/x＝60/(x＋1)，x＞0。解得 x＝4，两班各买了 12 支。');
  travel('math.model-unknown-individual-completion-time-from-shared-work-rates','三天工作占几份？','用一整条表示一项工作，按天均分。假设进度均匀，拖动独自完工的天数。','总天数 x',3,14,6,v=>[
    frame(9,9,342,138)+txt(180,36,'每天 1/'+v+'　已做 3 天',311)+r(v,i=>b(30+i*300/v,55,300/v-2,46,i<3?jade:'#d2e8ec',4))+
    note(180,132,'3 × 1/'+v+' ＝ '+fractionText(3,v)),'已完成整项工作的 '+fractionText(3,v)+'。','每天完成 1/x，做 3 天完成 3/x。图中 x 至少为 3，避免把超过总量的工作重复计算。']);
  twoRows('math.model-price-and-purchase-quantity-with-budget-and-nonzero-unit-price','八折等于件数也打八折吗？','预算 72 元，忽略整件限制。比较原价与八折后的购买数量，读数最多保留四位小数。','原单价',3,12,6,30,x=>[
    '原价 '+x+' 元　折后 '+fmt(.8*x)+' 元',['原件数',72/x,0,'件'],['新件数',90/x,0,'件'],'新数量是 72/(0.8x)＝90/x，是旧数量的 1.25 倍。'],'花费＝单价×数量。按新价能买 72/(0.8x) 件，x＞0。');
  travel('math.infer-two-filling-rates-from-equal-volume-stages-and-a-cross-section-ratio','出口面积与流量只差哪一项？','两个圆形出口内径之比为 1∶2。保持小管平均线速度为 1 份，改变大管的平均线速度。','大管速度倍数',.25,2,1,v=>[
    frame(9,9,342,138)+d(47,76,22,sky,blue,3)+d(130,76,44,mint,jade,3)+note(47,81,'1')+note(130,81,'4')+note(94,140,'圆内数字为面积份数')+
    txt(263,35,'流量比 4 × '+v,151)+meter(196,57,135,1,8,blue)+meter(196,85,135,4*v,8)+txt(263,127,4*v+' 倍',140,jade,18),
    '面积比为 4，当前大管体积流量是小管的 '+4*v+' 倍。','体积流量等于截面积乘截面平均法向速度。只有两个出口的平均线速度相等，才能由满管和内径比得出四倍。'],'',.25);
  fixedProduct('math.bnu-eight-lower-shopping-budget','三十六元能买几支笔？','把单价从 6 元移到 4 元。曲线上非整数的商只表示预算与单价之比。',36,2,9,1,6,'单价元','笔支数','36÷6＝6，36÷4＝9，两次都正好花完，后一次多买 3 支。');
  fixedProduct('math.bnu-eight-lower-growth','每天快四分之一，工期能减四分之一吗？','以原来每天完成量为一份，工作合计 20 份。试把每天效率调到 1.25 份。',20,1,2,.05,1,'每日份数','工期天','每日完成 1＋25%＝1.25 份，20÷1.25＝16 天。');
  fixedProduct('math.bnu-eight-lower-trip','行驶固定距离需要多少小时？','列车匀速行驶 150 千米。改变每小时行驶的千米数。',150,30,150,10,60,'时速','小时','时间等于路程除以速度，150/v 小时，速度 v＞0。');
  fixedProduct('math.bnu-eight-lower-pipeline','工期缩短后每天多修多少米？','步道长 960 米，原计划 12 天，实际 10 天。比较两次读数。',960,6,16,1,12,'工期天','日均米','实际日均 960÷10＝96 米，原定日均 960÷12＝80 米，相差 16 米。');
  travel('math.bnu-eight-lower-unit-cost','整箱质量还是净茶叶质量？','整箱 12 千克，茶叶进价 360 元。把包装质量调到题中的 2 千克，再观察分母。','包装千克',0,6,1,v=>[
    frame(9,9,342,138)+bar(42,'整箱',12-v,v,12,'千克')+note(180,81,'茶叶 '+(12-v)+' 千克　包装 '+v+' 千克')+txt(180,125,'360 ÷ '+(12-v)+' ＝ '+fractionText(360,12-v)+' 元/千克',315,ink,17),
    '净茶叶重 '+(12-v)+' 千克。黄色标出包装所占的部分。','茶叶净重 12−2＝10 千克，所以进价为 360÷10＝36 元/千克。']);
  twoRows('math.bnu-eight-lower-trend','分母从二增至八，商减少多少？','以原来的 24/2 为参照，改变另一行的分母，条末读数最多保留四位小数。','分母',2,8,3,12,x=>[
    '24/2 − 24/'+x+' ＝ '+fractionText(12*x-24,x),['原值',12,0,''],['现值',24/x,0,''],'分母为 '+x+'，现值是 '+fractionText(24,x)+'。'],'24/2＝12，24/8＝3，减少 12−3＝9。');
  twoRows('math.compare-rational-expressions-by-sign-of-a-common-denominator','正分母相同，看哪一层？','在两个分式中同时改变正数 x。条末读数最多保留四位小数。','x',1,10,3,3,x=>[
    '3/x − 2/x ＝ '+fractionText(1,x),['2/x',2/x,0,''],['3/x',3/x,0,''],'差为正，下面的分式总比上面的大。'],'3/x−2/x＝1/x。x＞0 时差大于 0，所以 3/x 较大。');
  twoRows('math.prove-signed-bounds-for-a-number-plus-its-reciprocal','正数与倒数之和怎样接近二？','把正整数 x 调到 3。黄色部分是倒数。条末读数最多保留四位小数。','x',1,7,2,8,x=>[
    'x＋1/x−2 ＝ '+fractionText((x-1)**2,x),['和',x,1/x,''],['参照',2,0,''],'和为 '+fractionText(x*x+1,x)+'，与 2 的差可写作 (x−1)²/x。'],'x＞0 时差不小于 0，只有 1 处相等。3＋1/3＝10/3，比 2 大 4/3。');

  const scaleFraction=(id,title,task,u,v,sym,f,why)=>travel(id,title,task+' 拖动非零倍数，比较分子分母的同步变化。','倍数',1,8,2,x=>[
    frame(9,9,342,138)+stack(69,78,u,varTerm(v,sym))+stack(292,78,u*x,varTerm(v*x,sym),jade)+
    r(2,j=>arrow([135,58+j*40],[225,58+j*40],j?jade:blue)+txt(180,51+j*40,'× '+x,66,ink,14))+
    note(180,135,'目标分母 '+varTerm(v*f,sym)+'　当前分母 '+varTerm(v*x,sym)),
    '当前分子为 '+(u*x)+'，分母为 '+varTerm(v*x,sym)+'。分子分母的公共倍数可约去。',why]);
  scaleFraction('math.preserve-rational-expression-value-by-common-nonzero-scaling','七要和谁一起扩大？','已知 x≠0，分母目标为 3x。',7,1,'x',3,'把 7 与 x 同乘 3，得到 21/(3x)。只改分母会改变分式的值。');
  scaleFraction('math.bnu-eight-lower-scale','分母变成七倍，分子如何配合？','已知 a≠0，目标分母为 7a。',3,1,'a',7,'3/a＝21/(7a)，新分子是 21。');
  scaleFraction('math.bnu-eight-lower-common-den','从三份到十二份，需要乘几？','a≠0，将分母 3a 扩为 12a。',5,3,'a',4,'12a÷(3a)＝4，分子也乘 4 得 20。');
  const simplify=(id,title,task,rows,why,change=false)=>steps(id,title,task+' 选择不同阶段，比较相邻两式。',['原式','改写','整理'],v=>{
    const [u,q,act]=rows[v],lhs=rows[Math.max(0,v-1)],op=v===2&&change?'→':'＝';
    return [frame(9,9,342,138)+txt(180,33,act,323,ink,15)+stack(88,83,lhs[0],lhs[1],ink,137)+
      txt(180,89,op,32,jade,19)+stack(271,83,u,q,jade,137)+note(180,137,v?'两端沿用原式限制':'先检查原式允许的取值'),
      act+'。当前分子为 '+u+'，分母为 '+q+'。',why];
  });
  simplify('math.cancel-shared-factors-after-factoring-numerator-and-denominator','共同因子有几个？','xy≠0。',[
    ['12x²y','18xy²','先看系数和字母的次数'],['6xy·2x','6xy·3y','找出整体公因式 6xy'],['2x','3y','同除以非零的 6xy']],'最简结果是 2x/(3y)。须保留原式的 x≠0 与 y≠0。');
  simplify('math.judge-a-rational-expression-reduced-by-checking-whole-common-factors','同除以二就到最简了吗？','y≠0，把 8x 和 12y 每次同除以 2。',[
    ['8x','12y','系数 8 与 12 都是偶数'],['4x','6y','还有公因子 2'],['2x','3y','系数的最大公因数是 1']],'4x/(6y) 还不是最简分式，继续约分可得 2x/(3y)。');
  simplify('math.add-and-subtract-same-denominator-rational-expressions-with-grouping','同分母相加，哪一层保持原样？','d≠0，计算 (2x＋3)/d＋(x−4)/d。',[
    ['(2x＋3)＋(x−4)','d','保留 d，加两个完整分子'],['2x＋x＋3−4','d','把同类项放在一起'],['3x−1','d','分别合并同类项']],'两分式已经同分母，合并得到 (3x−1)/d。');
  simplify('math.add-and-subtract-unlike-rational-expressions-by-common-denominator','交叉补因子，谁该乘 y？','x、y 均非零，通分相加 2/x＋3/y。',[
    ['2·y＋3·x','x·y','第一项同乘 y，第二项同乘 x'],['2y＋3x','xy','使用相同分母 xy'],['3x＋2y','xy','调整相加顺序，不改变值']],'2/x＝2y/(xy)，3/y＝3x/(xy)，相加得 (2y＋3x)/(xy)。');
  simplify('math.combine-whole-polynomial-with-rational-term-using-denominator-one','整式三如何加入同分母的队伍？','x≠0，在 3＋2/x 中先单看 3，再加入第二项。',[
    [3,1,'先观察整式 3'],['3x','x','把 3/1 的两层同乘 x'],['3x＋2','x','给分子加 2，得到整个和']],'3＝3x/x，与 2/x 相加得 (3x＋2)/x。',true);
  simplify('math.multiply-rational-expressions-by-factoring-before-cross-cancellation','分式相乘，约掉哪几个因子？','x、y 均非零，将 (4x/3y)×(9y/8) 写在同一分数线上。',[
    ['4x·9y','3y·8','分子乘分子、分母乘分母'],['36xy','24y','分别整理系数与字母'],['3x',2,'同除以 12y']],'原式为 36xy/(24y)＝3x/2，沿用题中非零限制。');
  simplify('math.divide-rational-expressions-by-reciprocal-and-test-the-divisor-numerator','除式翻转后，哪个量到了上层？','y、z 均非零，将 (x/y)÷(3/z) 写成乘法。',[
    ['x÷3','y÷z','分子与分母分别相除'],['x·z','y·3','同乘 3z，等价于乘倒数 z/3'],['xz','3y','乘积整理成单个分式']],'3/z 非零，故 (x/y)÷(3/z)＝(x/y)×(z/3)＝xz/(3y)。');
  simplify('math.simplify-multiply-divide-rational-expression-chains-by-original-order','两个连续除号应当怎样处理？','A、B、C 均非零，把 A÷B÷C 按从左到右的顺序改写。',[
    ['A÷B','C','先处理 A÷B，再除以 C'],['A','B·C','第一层除以 B，再同乘 B 消去内层分母'],['A·(1/B)·(1/C)',1,'除以 B、C 等于依次乘它们的倒数']],'(A÷B)÷C＝A×(1/B)×(1/C)。不能把 B÷C 私自加括号。');
  simplify('math.use-parentheses-and-operations-order-in-mixed-rational-expressions','括号内部先合成几份？','x≠0，展开 (1/x＋2/x)×x。',[
    ['(1＋2)·x','x','括号内同分母的两项相加'],['3x','x','先完成 1＋2'],[3,1,'同除以 x']],'(3/x)×x＝3。原式仍要求 x 非零。');
  simplify('math.rationalize-a-single-radical-denominator-by-an-equal-nonzero-factor','怎样让根号从分母离开？','对 5/√3 上下同乘同一个非零数。',[
    [5,'√3','寻找与 √3 相乘能得有理数的因子'],['5·√3','√3·√3','上下同乘 √3'],['5√3',3,'分母上的 √3 平方等于 3']],'5/√3＝5√3/3，值未变。');
  simplify('math.bnu-eight-lower-reciprocate','倒数如何消去两个相同的分母？','x≠0，整理 (6/x)÷(3/x)。',[
    ['6÷3','x÷x','两层分别求商'],['6·x','x·3','也可乘倒数 x/3'],[2,1,'同除以非零的 3x']],'3/x 在 x≠0 时也不为零，除法合法。商是 2。');
  simplify('math.bnu-eight-lower-product','平方差中哪一对因子能够抵消？','a≠±2，把 [(a²−4)/(a＋2)]×[5/(a−2)] 的两层分别相乘。',[
    ['(a²−4)·5','(a＋2)(a−2)','检查两个分母都非零'],['(a＋2)(a−2)·5','(a＋2)(a−2)','把平方差拆成两个因式'],[5,1,'同除以 (a＋2)(a−2)']],'约分后得到 5，a＝2 和 a＝−2 始终不允许。');
  simplify('math.bnu-eight-lower-same-den','减号后面的常数应是什么符号？','x≠0，从 (9x＋4)/x 中减去 (2x＋4)/x。',[
    ['9x＋4−(2x＋4)','x','减去第二个完整分子'],['9x＋4−2x−4','x','括号内的两项都要变号'],[7,1,'先得到 7x，再同除以 x']],'常数 4 与 −4 相消，结果为 7。');
  simplify('math.bnu-eight-lower-simplify','先让平方差分解，再代入九十九','x−(x²−1)/(x＋1)，x≠−1。先把整式项通分。',[
    ['x(x＋1)−(x²−1)','x＋1','相减时给第二个分子加括号'],['(x＋1)(x−(x−1))','x＋1','提取共同因式 x＋1'],[1,1,'约分后为 x−(x−1)']],'在 x＝99 处原式有意义，值为 99−98＝1。');
  equation('math.clear-rational-equation-denominators-with-a-nonzero-common-multiple','清除两个分母时需要先排除谁？','2/x＝3/(x＋1)。',[
    ['x≠0，x≠−1','两个原分母都要非零','最简公分母为 x(x＋1)'],['2(x＋1)＝3x','等式两边都乘 x(x＋1)','左边消掉 x，右边消掉 x＋1'],['x＝2','回代原式','两边都是 1，原式有意义']],'去分母得 2(x＋1)＝3x，不得漏乘与原分母不同的因式。');
  const lcd=(id,title,task,sets,why)=>steps(id,title,task+' 逐行看哪个因子的次数更大。',['第一项','第二项','公分母'],v=>{
    const [x,y,z]=sets[v];
    return [frame(9,9,342,138)+txt(180,35,z,295,ink,19)+
      r(2,i=>note(65,75+i*43,(i?y:x)[0])+r(3,k=>b(125+70*k,56+i*43,65,27,k<(i?y:x)[1]?(i?blue:jade):sky,4))),
      '选中的两类因子分别出现 '+x[1]+' 与 '+y[1]+' 次。每格表示一次。',why];
  });
  lcd('math.build-a-minimal-common-polynomial-denominator-with-factor-multiplicity','括号里的因式要留几份？','比较 x(x−1) 与 (x−1)²。',[
    [['x',1],['x−1',1],'x(x−1)'],[['x',0],['x−1',2],'(x−1)²'],[['x',1],['x−1',2],'x(x−1)²']],'x 的最高次数为 1，x−1 的最高次数为 2，得到 x(x−1)²。原分母要求 x≠0 且 x≠1。');
  lcd('math.bnu-eight-lower-least-den','两个数系数怎样取公倍数？','6＝2×3，9＝3²。条块只比较字母部分。',[
    [['x',2],['y',1],'6x²y'],[['x',1],['y',3],'9xy³'],[['x',2],['y',3],'18x²y³']],'6 和 9 的最小公倍数为 2×3²＝18。正整数数系数取 18，字母部分为 x²y³。');
  travel('math.bnu-eight-lower-segments','两段骑行的时间怎样拼接？','先按时速 12 千米行 3 千米，再按时速 18 千米行 6 千米。拖动时钟查看累计路程。','分钟',0,35,15,v=>{
    const u=Math.min(v,15),w=v-u;
    return [frame(9,9,342,138)+bar(39,'分钟',u,w,35,'分')+bar(82,'路程',u/5,.3*w,9,'千米')+note(180,129,'第一段 '+u+' 分钟　第二段 '+w+' 分钟'),
      '绿色为第一段，黄色为第二段。累计骑行 '+fmt(u/5+.3*w)+' 千米。','3/12＋6/18＝1/4＋1/3＝7/12 小时，一共 35 分钟。'];
  });
  travel('math.bnu-eight-lower-machine','倒数机的两个分支怎样合并？','输入设为 6。先看它的倒数，再把这个倒数的 5 倍加回来。','输入',1,12,6,v=>[
    frame(9,9,342,138)+tag(61,80,'输入 '+v,ink,80)+arrow([102,75],[135,45])+arrow([102,85],[135,115])+
    tag(180,44,'1/'+v,blue,77)+tag(180,117,'5/'+v,jade,77)+arrow([219,44],[259,72])+arrow([219,117],[259,89])+
    tag(303,80,fractionText(6,v),ink,78)+note(300,41,'求和'),
    '输出为 1/'+v+'＋5/'+v+'＝'+fractionText(6,v)+'。','输入 6 时，1/6＋5/6＝1。']);
  travel('math.rectangle-width-variable-denominator','面积固定，怎样把长方形拉宽？','面积 12 平方米，长 a＞0。移动金点改变长，观察宽和方格总面积。','长 a',2,8,4,x=>{
    const w=x*18,h=216/x;
    return [frame(9,9,342,138)+b(33,79-h/2,w,h,mint,1,jade,2)+r(x-1,i=>l(33+18*(i+1),79-h/2,33+18*(i+1),79+h/2,teal,1))+
      r(Math.ceil(12/x)-1,j=>l(33,79-h/2+18*(j+1),33+w,79-h/2+18*(j+1),teal,1))+
      point(0,33+w,79,18)+dashboard('12 平方米','长 '+x+' 米','宽 '+fractionText(12,x)+' 米','宽＝12/a'),
      '宽 '+fractionText(12,x)+' 米，长和宽的乘积保持 12。每个完整小格表示 1 平方米。','长方形面积等于长乘宽，因此宽为 12/a 米，a 必须为正。'];
  });
  add('math.distinguish-area-ratio-from-share','部分和谁相比？','拖动分界点改变 x，再调 y。第一块绿色面积为 3x，第二块蓝色面积为 y。',[R('x',1,6,2),R('y',1,8,4)],(x,y)=>{
    const w=12*3*x,total=3*x+y;
    return [frame(9,9,342,138)+txt(180,31,'第一块 '+3*x+'　第二块 '+y+'　整体 '+total,314)+b(24,48,w,45,jade,3)+
      b(24+w,48,12*y,45,blue,3)+point(0,24+w,70,36)+note(180,131,'块间比 '+3*x+'∶'+y+'　第一块占比 '+fractionText(3*x,total))+rail(1,y,1,8),
      '第一块与第二块比，分母是 '+y+'。第一块与全图比，分母是 '+total+'。下方轨道调节 y。','整体面积为 3x＋y。第一部分占整幅的 3x/(3x＋y)。'];
  });
  travel('math.square-fraction-for-area-scale','两个方向各缩放一次','虚线框为原矩形，长、宽都乘 2/x。拖动 x 看面积的变化。','正数 x',1,6,2,x=>[
    frame(9,9,342,138)+b(20,137-120/x,186/x,120/x,mint,0,jade,2)+wire([[20,137],[20,77],[113,77],[113,137],[20,137]],blue,2,'5 3')+
      dashboard('长与宽各乘',fractionText(2,x),'面积倍数',fractionText(4,x*x)),
    '面积倍数是两个方向的倍数相乘，得到 '+fractionText(4,x*x)+'。','新面积与原面积之比是 (2/x)²＝4/x²，x＞0。']);

  // Numeric axes use one scale for all points, including negative inputs.
  // The high marker shows an input, and lower overlays show its image(s).
  const axis=(lo,hi,inc)=>{
    const u=266/(hi-lo),X=x=>47+(x-lo)*u,n=Math.round((hi-lo)/inc);
    const annotated=[lo,hi,...(lo<0&&hi>0&&Math.min(X(0)-47,313-X(0))>37?[0]:[])];
    const art=frame(9,8,342,139)+arrow([24,86],[335,86],ink)+r(n+1,i=>l(X(lo+i*inc),81,X(lo+i*inc),92,'#597a81',1.4))+
      annotated.map(v=>txt(X(v),111,v,60,ink,13)).join('');
    const spot=(x,c=blue)=>d(X(x),86,5,c,paper,1);
    const section=(x,y,col=teal,level=70)=>l(X(x),level,X(y),level,col,4)+l(X(x),level,X(x),81,col,1.5)+l(X(y),level,X(y),81,col,1.5);
    const move=(x,unit=u)=>l(X(x),56,X(x),82,ochre,1.3,'3 2')+point(0,X(x),52,unit);
    return {u,X,art,spot,move,section};
  };
  const cursor=(id,title,task,lo,hi,start,step,base,fn,why,control='位置',signs=false,tick=step)=>{
    const A=axis(lo,hi,tick);
    travel(id,title,task+' 拖动黄点，绿色线段从参照点量起。',control,lo,hi,start,v=>{
      const [top,bottom,msg]=fn(v,fmt(Math.abs(v-base),5)),k=signs?sign(v):v;
      return [A.art+A.section(v,base)+A.spot(base)+A.spot(v,jade)+A.move(v)+txt(180,32,top,314,ink,16)+txt(180,137,bottom,314,jade,14),
        control+' '+k+'。'+msg,why];
    },'',step);
  };
  const mirror=(id,title,task,mx,step,start,why)=>travel(id,title,task+' 黄点和蓝点以零为中心对称。','黄点',-mx,mx,start,v=>{
    const A=axis(-mx,mx,step),a=Math.abs(v);
    return [A.art+A.section(0,v)+A.section(0,-v,blue)+A.spot(-v)+A.move(v)+txt(180,32,'黄点 '+v+'　蓝点 '+(-v),311,ink,16)+note(180,137,'到 0 都是 '+a+'　两数之和 0'),
      v?'交换两点的位置，绝对值仍都为 '+a+'。':'两个点在原点重合，0 的相反数还是 0。',why];
  },'',step);
  cursor('math.sh54-6a-absolute-preimages','到原点的距离何时为零？','把点移到原点附近观察。',-5,5,-1,.5,0,(v,n)=>['|'+v+'|＝'+n,v?'两点没有重合':'与原点重合','距原点 '+n+' 个单位。'],'绝对值表示到原点的距离，只有 0 到原点的距离为 0。因此只有一个。');
  mirror('math.sh54-6a-opposite-span','谁的相反数是负十二？','让蓝点停在 −12，读取黄点的位置。',14,1,9,'与 −12 对应的点在零的右侧，表示 12。');
  cursor('math.number-line-orientation-origin-unit-scale','格数和标数一样吗？','向右为正，相邻格刻度差为 2。从零向左移两格。',-8,8,2,2,0,(v,n)=>['每格 2　当前位置 '+v,(v<0?'向左':'向右')+n/2+' 格','有向格数乘 2 得 '+v+'。'],'向左两格，记作 −2×2＝−4。');
  mirror('math.opposite-number-symmetry-and-nested-sign','小数也能照镜子吗？','观察 −2.5 的另一侧。',4,.5,-2.5,'距离相同而方向相反，−2.5 的相反数是 2.5。');
  const distanceRace=(id,title,question,a,q,unit,why)=>steps(id,title,question+' 点选其中一方，读出到零的距离。',['看前者','看后者','两者比较'],v=>{
    const A=axis(Math.min(a,q)-1,Math.max(a,q)+1,1);
    return [A.art+(v===1?'':A.section(a,0,jade,58)+A.spot(a,jade))+(v===0?'':A.section(q,0,blue,71)+A.spot(q))+
      txt(180,33,'前者 '+a+unit+'　后者 '+q+unit,312,ink,16)+note(180,137,['|'+a+'|＝'+Math.abs(a),'|'+q+'|＝'+Math.abs(q),'|'+a+'| '+rel(Math.abs(a),Math.abs(q))+' |'+q+'|'][v]),
      '两点之间的距离是 '+Math.abs(a-q)+unit+'。这与各自到零的距离含义不同。',why];
  });
  distanceRace('math.absolute-value-distance-origin-and-two-possible-points','较小的数也会离零更远吗？','A 在 −6 处，B 在 4 处。',-6,4,'','|−6|＝6，|4|＝4。虽然 −6 比 4 小，但 A 到原点更远。');
  distanceRace('math.compare-frost-readings-by-distance-from-zero','零下八度与零上三度，谁离零更远？','清晨 −8 ℃，中午 3 ℃。',-8,3,' ℃','清晨距零 8 ℃，中午距零 3 ℃，所以清晨的温度离 0 ℃ 更远。');
  travel('math.real-line-each-coordinate-has-unique-point','同一个位置能贴两张标签吗？','把黄点移到 √49 处。蓝点表示整数 7。','黄点',0,10,5,v=>{
    const A=axis(0,10,1);return [A.art+A.spot(7)+A.section(7,v)+A.move(v)+txt(180,32,v+'²＝'+v*v+'　'+rel(v*v,49)+' 49',305,ink,16)+note(180,138,v===7?'两种标法重合':'与蓝点相距 '+Math.abs(v-7)),
      v===7?'7 的平方等于 49，7 非负。':'沿数轴寻找平方等于 49 的非负数。','√49 表示 49 的算术平方根，等于 7。两者只用一个点。'];
  });
  travel('math.construct-sqrt-two-with-area-and-compass','四块相同的小三角形拼成多大面积？','每个小三角形面积为 0.5。沿正方形中心把四块依次铺上，最后从面积反求边长。','块数',1,4,2,v=>{
    const pts=[[54,22],[162,22],[162,130],[54,130],[54,22]];
    return [frame(9,9,342,138)+r(4,i=>p('M108 76L'+pts[i]+'L'+pts[i+1]+'Z',i<v?[teal,blue,gold,grass][i]:sky,paper,2))+
      wire(pts,ink)+txt(259,39,v+' 块',144)+txt(259,78,'面积 '+v*.5,145,blue)+txt(259,117,v===4?'边长 √2':'还差 '+(4-v)+' 块',144,jade),
      '已铺面积 '+v+'×0.5＝'+v/2+'。','四个三角形面积总和是 2。正方形边长为非负数，故为 √2。'];
  });
  const axisDistance=(id,title,task,fixed,lo,hi,start,why,unit='',step=1)=>cursor(id,title,task,lo,hi,start,step,fixed,(x,a)=>[
    '参照 '+fixed+'　动点 '+x,'距离 |'+x+'−('+fixed+')| ＝ '+a+unit,'有向差是 '+sign(fmt(x-fixed))+'，距离取绝对值，为 '+a+unit+'。'],why);
  axisDistance('math.compute-the-distance-between-two-rational-coordinates-as-an-absolute-difference','原点两侧的两个位置相距多远？','A 固定在 −7，拖动 B 到 4。',-7,-9,7,1,'两点相距 |4−(−7)|＝11 个单位。');
  axisDistance('math.compute-height-gap-when-one-level-is-below-the-datum','海拔怎样跨过零？','把海拔展成水平刻度，向右代表升高。乙地 −35 米，调到甲地 120 米。',-35,-50,150,50,'高差是 120−(−35)＝155 米。',' 米',5);
  axisDistance('math.bnu-seven-upper-separation','两个负数之间的距离怎样读？','第一站固定 −13，另一站实际在 −4。',-13,-16,4,-7,'|−4−(−13)|＝9，两站相距 9 个单位。');
  axisDistance('math.locate-the-corner-of-a-shifted-absolute-distance-graph','动点越过四时，哪一项变号？','固定点为 4。把动点位置 x 调到它的两侧。',4,-5,10,2,'P 到固定点的距离为 |x−4|。x＜4 时等于 4−x，x≥4 时等于 x−4。');
  cursor('math.classify-nonpositive-and-nonnegative-numbers-including-zero','不是正数，还剩哪些位置？','试一试负数、零和正数。',-5,5,0,1,0,(v,n)=>['x＝'+v+'　'+(v>0?'正数':v?'负数':'零'),v<=0?'满足“不是正数”':'不满足题设',v?'与零的距离为 '+n+'。':'0 既非正数也非负数。'],'“不是正数”只能断定 x≤0，包含负数与零。');
  const groupDots=(id,title,task,lo,hi,inc,entries,names,details,why)=>steps(id,title,task+' 选择数签，黄点是当前所选位置。',names,i=>{
    const A=axis(lo,hi,inc),q=entries[i],x=A.X(q),c=details(q,i);
    return [A.art+entries.map(x=>A.spot(x)).join('')+l(x,54,x,78,ochre,2)+bead(x,53,8)+
      txt(180,32,names[i]+'　'+c[0],311,ink,16)+txt(180,137,c[1],310,jade,14),c[2]||c[1]+'。',why];
  });
  const signWords=n=>n>0?'正数':n===0?'零':'负数';
  const least=(id,task,lo,hi,vals,step,mode,why)=>groupDots(id,'谁在数轴上更靠'+(mode?'右':'左')+'？',task,lo,hi,step,vals,vals.map(String),n=>[
    '距离零 '+Math.abs(n),'左边有 '+vals.filter(v=>v<n).length+' 个　右边有 '+vals.filter(v=>v>n).length+' 个',
    '都是负数时，越靠近零，数值越大。'],why);
  least('math.order-negative-decimals-by-aligning-place-values','比较四个负小数。右侧相邻的点很近，选择数签看两边各有几个。',-4,-3,[-3.08,-3.8,-3.18,-3.09],.1,false,'−3.8 在最左侧，写成 −3.80 也不改变位置。它的绝对值最大，数值最小。');
  least('math.bnu-seven-upper-compare','比较三个负小数。',-1.75,0,[-.8,-1.5,-.25],.25,true,'−0.25 在三个数的最右侧，是其中最大的。');
  groupDots('math.bnu-seven-upper-boundaryzero','零算不算非正数？','比较 −3、0、1.2、−1/2。',-4,2,.5,[-3,0,1.2,-.5],['−3','0','1.2','−1/2'],n=>[signWords(n),n<=0?'小于或等于 0':'大于 0'],'−3、0、−1/2 都是非正数，共 3 个。');
  groupDots('math.pep6a-zero-role','正数和负数的分界点在哪里？','依次选 −2、0、3、−5。',-6,4,1,[-2,0,3,-5],['−2','0','3','−5'],n=>[signWords(n),n?'在零的'+(n>0?'右':'左')+'侧':'位于原点'],'0 既不是正数，也不是负数。');
  groupDots('math.bnu-seven-upper-classes','整数应当停在整格上吗？','每格一个单位，观察分数写法能否表示整数。',-9,4,1,[-8,0,2.3,3],['−8','0','2.3','9/3'],n=>['值 '+n,Number.isInteger(n)?'落在整数刻度上':'位于两个整数刻度之间'],'−8、0、9/3＝3 都是整数，一共有 3 个。');
  groupDots('math.bnu-seven-upper-rings','同时满足负数和整数的条件','看清零点和整数刻度。',-4,4,1,[-2,-.8,0,3],['−2','−0.8','0','3'],n=>[signWords(n)+'　'+(Number.isInteger(n)?'整数':'非整数'),n<0&&Number.isInteger(n)?'两个条件同时成立':'至少有一项不符合'],'只有 −2 既是负数又是整数，共 1 个。');
  groupDots('math.sh54-6a-distinct-reciprocals','负二点五的倒数与相反数相同吗？','选数与 −2.5 相乘，检查乘积。',-3,3,.5,[-2.5,2.5,-.4,.4],['−2.5','2.5','−0.4','0.4'],n=>['乘积 '+fmt(-2.5*n),n===-.4?'相乘得 1':'相乘不能得到 1'],'−2.5＝−5/2，倒数是 −2/5＝−0.4。');
  groupDots('math.fraction-decimal-single-tick','两种写法能否落在同一个刻度？','以 0.25 为一格，寻找 −0.75 已经占据的位置。',-1,1,.25,[.75,-.75,-.25],['3/4','−3/4','−1/4'],n=>['小数 '+n,(n<0?'左':'右')+'侧第 '+4*Math.abs(n)+' 格'],'−3/4＝−0.75，两张数签都应贴在原点左边第三格。');
  steps('math.compare-a-signed-number-with-a-positive-multiple-on-either-side-of-one','乘二后会移到左边还是右边？','黄点为原数，蓝点为两倍。',['−7','0','7'],i=>{
    const v=(i-1)*7,A=axis(-15,15,1);
    return [A.art+A.section(v,2*v)+A.spot(v,jade)+A.spot(2*v)+bead(A.X(v),56,8)+txt(180,32,'2 × ('+v+') ＝ '+2*v,302,ink,17)+note(180,137,2*v+' '+rel(2*v,v)+' '+v),
      v?'两倍处更靠'+(v>0?'右':'左')+'，数值更'+(v>0?'大':'小')+'。':'两个点重合，值不变。','−7 乘 2 得 −14，比原数小。'];
  });
  travel('math.mark-a-wheel-revolution-as-pi-on-a-number-line','滚一周后，接触点停在哪里？','直径为 1 的圆从原点向右无滑动滚动。拖动圈数，追踪圆周上金色的标记。','圈数',0,1,.5,v=>{
    const theta=2*Math.PI*v,x=39+30*theta,X=x-30*Math.sin(theta),Y=84+30*Math.cos(theta);
    return [frame(9,9,342,138)+arrow([22,114],[333,114],ink)+r(5,i=>l(39+i*60,109,39+i*60,119,ink,1.5)+note(39+i*60,136,i))+
      l(39,114,x,114,jade,4)+d(x,84,30,sky,blue,2)+d(x,84,3,ink)+l(x,84,X,Y,ink,2)+bead(X,Y,6)+
      txt(180,30,'已滚动 '+v+' 圈　前进约 '+fmt(Math.PI*v,3),311,ink,15),
      '绿色线段表示圆心沿水平方向前进的距离。标记只有在整圈时重新接触数轴。','圆周长等于 π×1。一整圈时前进 π，所以原接触点落在 3 与 4 之间。'];
  },'',.05);
  mirror('math.bnu-seven-upper-opposite','相反的等量变化在哪里？','把黄点调到 −4.5 ℃，读取蓝点。',6,.5,-3,'−4.5 的相反数是 ＋4.5，表示升高 4.5 ℃。');
  cursor('math.bnu-seven-upper-ticks','十二个小格怎样分摊六个单位？','0 到 6 等分为十二格。从左端移动一格。',0,6,3,.5,0,v=>['走过 '+2*v+' 格　标数 '+v,'6 ÷ 12 ＝ 0.5','每增加两格，标数增加 1。'],'总长度除以格数得到每格 0.5 个单位。');
  interval('math.bnu-seven-upper-sequence','在 −4＜x≤2 的范围内数整数点。','x',-5,3,1,1,-4,2,'(]','−4 不取，2 可取。依次有 −3、−2、−1、0、1、2，共 6 个。',null,true);
  travel('math.bnu-seven-upper-die','相对面的数字怎样配对？','展开盒子的四个相邻面，绿色和蓝色分别为顶面和底面。把顶面调到 −9。','顶面',-10,10,-5,v=>[
    frame(9,9,342,138)+r(4,i=>b(30+48*i,54,46,46,i===0?jade:i===2?blue:sky,3)+t(53+48*i,83,i===0?v:i===2?-v:'·',paper,17))+
    txt(285,47,'顶 '+v,94,jade)+txt(285,83,'底 '+(-v),94,blue)+txt(285,118,'相加为 0',105,ink,14),
    '两面数字绝对值相等，和为 0。','−9 的相反数是 9，因此底面为 9。']);
  travel('math.plus-minus-offset-around-base','负的 a 放在加号或减号后','在 −2 的两边观察两个结果。改变 a，始终令 a＜0。','a',-8,-1,-3,v=>{
    const A=axis(-10,6,1);return [A.art+A.section(-2+v,-2)+A.section(-2,-2-v,blue)+A.spot(-2,ink)+A.spot(-2+v,jade)+A.spot(-2-v)+
      txt(180,33,'−2＋a＝'+(-2+v)+'　−2−a＝'+(-2-v),312,ink,16)+note(180,137,'关于 −2 对称　间隔 '+(-2*v)),
      '加上 a 向左，减去 a 向右。','a＜0，所以 −2＋a＜−2＜−2−a。'];
  });
  travel('math.model-a-signed-gap-with-two-changing-positions','两点之间的有向差何时为零？','甲位置 30＋2t，乙位置 5t，单位为米。比较甲减乙，正方向向右。','时间 t',0,16,6,v=>{
    const a=30+2*v,q=5*v,A=axis(0,80,5);
    return [A.art+A.section(q,a)+A.spot(a,jade)+A.spot(q)+txt(180,33,'甲 '+a+' 米　乙 '+q+' 米',305,ink,16)+note(180,137,'甲减乙 '+sign(a-q)+' 米'),
      '甲位置减乙位置为 '+sign(a-q)+' 米。'+(a===q?'两点重合。':a>q?'甲在前。':'乙在前。'),'30＋2t−5t＝30−3t。位置差带符号，距离才取绝对值。'];
  });
  travel('math.bnu-eight-upper-axis','负根号三十七在哪两个刻度间？','用黄点表示 −√37，改变整数 n，在负半轴检查 −n 与 −(n＋1)。','整数 n',3,8,5,v=>{
    const A=axis(-9,-3,1),value=-Math.sqrt(37);
    return [A.art+A.section(-v-1,-v)+bead(A.X(value),86,6)+txt(180,32,v+'²＝'+v*v+'　37　'+(v+1)+'²＝'+(v+1)**2,311,ink,15)+
      note(180,137,'区间 '+(-v-1)+' 至 '+(-v)+'　'+(v===6?'包含黄点':'未包含黄点')),
      '−√37 约为 −6.083。取负后，原来较大的正数变到较左侧。','36＜37＜49，因此 6＜√37＜7，−7＜−√37＜−6。'];
  });
  travel('math.disprove-a-least-positive-real-with-a-smaller-positive-witness','能找到最小的正实数吗？','对任意候选正数 a，把从零到 a 的线段平分，看蓝点。','候选 a',1,10,6,v=>{
    const A=axis(0,10,1);
    return [A.art+A.section(0,v/2,blue)+A.section(v/2,v,jade)+A.spot(v/2)+A.move(v)+txt(180,31,'0 ＜ '+v/2+' ＜ '+v,311,ink,16)+note(180,137,'蓝点 a/2　黄点 a'),
      '将 '+v+' 减半，仍然得到比它小的正数。','对任何 a＞0，总有 0＜a/2＜a，所以没有最小正实数。'];
  });

  const coordDistance=(id,task,vertical,constant,anchor,lo,hi,start,label,why)=>{
    const G=vertical?plane(-6,2,lo,hi):plane(lo,hi,-1,5);
    travel(id,vertical?'同一条竖线上，哪一项作差？':'沿水平方向量长度',task,vertical?'纵坐标':'横坐标',lo,hi,start,v=>{
      const P=k=>vertical?[constant,k]:[k,constant],U=P(anchor),V=P(v),n=Math.abs(v-anchor);
      return [G.background+G.through([U,V],jade,4)+G.spot(...U)+
        (vertical?bead(...G.P(...V),7):point(0,...G.P(...V),G.u))+
        dashboard(label,'('+U+')','('+V+')','长度 '+n),
        (vertical?'横':'纵')+'坐标同为 '+constant+'。另一坐标之差为 '+sign(v-anchor)+'，距离为 '+n+'。',why];
    });
  };
  coordDistance('math.point-distance-to-axis-by-perpendicular-projection','沿 y＝3 的水平线移动点 P。蓝点是它在 y 轴上的垂足，调到 P(−4,3)。',false,3,0,-6,5,-2,'到 y 轴','到 y 轴的距离是横坐标的绝对值，|−4|＝4。');
  coordDistance('math.axis-parallel-segment-length-coordinate-difference','固定 A(−4,2)，把 B 移到 (3,2)。',false,2,-4,-6,6,1,'水平线段','纵坐标相等，AB＝|3−(−4)|＝7。');
  coordDistance('math.bnu-eight-upper-octagon','八边形的一条边位于 x＝−3，端点之一是 (−3,−2)。将另一端的纵坐标调到 5。',true,-3,-2,-3,6,3,'竖直线段','两端点横坐标相同，边长为 |5−(−2)|＝7。');
  travel('math.coordinate-triangle-axis-base-perpendicular-height','底边不变，面积如何随高度改变？','坐标平面上 A(−1,0)，B(5,0)。让 C 沿 x＝2 移到 (2,4)。','高',1,5,3,v=>{
    const G=plane(-2,6,-1,5),A=G.P(-1,0),B=G.P(5,0),C=G.P(2,v);
    return [G.background+p('M'+A+'L'+B+'L'+C+'Z','#85c5ac88',jade,2)+G.through([[2,0],[2,v]],blue,2,'4 4')+
      G.spot(-1,0)+G.spot(5,0)+bead(...C,6)+dashboard('底长 6','C (2,'+v+')','高 '+v,'面积 '+3*v),
      '绿色三角形的面积为 6×'+v+'÷2＝'+3*v+' 平方单位。','高为 4，底边长 5−(−1)＝6，面积是 6×4÷2＝12。'];
  });
  travel('math.bnu-eight-upper-construct','斜边绕原点转到数轴上','直角边长为 4 和 1。把金点沿圆弧转到正半轴，看看它离原点多远。','转动进度',0,100,0,v=>{
    const x=35,y=122,h=37,n=h*Math.sqrt(17),a=Math.atan2(1,4)*(1-v/100),X=x+n*Math.cos(a),Y=y-n*Math.sin(a);
    return [frame(9,9,342,138)+arrow([21,y],[230,y],ink)+r(6,i=>note(x+i*h,141,i))+
      wire([[x,y],[x+4*h,y],[x+4*h,y-h],[x,y]],blue,2.4)+wire([[x+4*h-7,y],[x+4*h-7,y-7],[x+4*h,y-7]],ink,1.3)+
      p('M'+(x+4*h)+' '+(y-h)+'A'+n+' '+n+' 0 0 1 '+(x+n)+' '+y,'none',ochre,2)+l(x,y,X,Y,jade,3)+bead(X,Y,6)+
      txt(121,41,'两直角边 4 与 1',196)+dashboard('斜边长度','√(4²＋1²)','√17',v===100?'P 到正轴':'绕原点转动'),
      '转动时斜边长度不变。'+(v===100?'点 P 的横坐标为 √17。':'拖到 100%，让斜边与正半轴重合。'),'由勾股定理，OP²＝1²＋4²＝17。P 在正半轴，坐标为 √17，其平方为 17。'];
  },'% ',5);
  travel('math.draw-reciprocal-graphs-with-an-absolute-value-in-the-denominator','绝对值让左右两支怎样对称？','拖动横坐标，对照蓝点的相反横坐标。观察 −3 和 3 时的读数。','x',-6,6,-3,v=>{
    const G=plane(-6,6,0,6),f=x=>6/Math.abs(x);
    return [G.background+G.curve(f,jade,-6,-1)+G.curve(f,blue,1,6)+(v?G.spot(-v,f(v))+G.guide(v,f(v)):G.V(0,ochre,'4 4'))+
      dashboard('y＝6/|x|','x＝'+v,'|x|＝'+Math.abs(v),v?'y＝'+fractionText(6,Math.abs(v)):'无定义'),
      v?'横坐标 '+v+' 与 '+(-v)+' 的绝对值相等，纵坐标都是 '+fractionText(6,Math.abs(v))+'。':'x＝0 无定义。图窗没有显示 0＜|x|＜1 时纵坐标超过 6 的部分。','|−3|＝|3|＝3，所以两点的纵坐标依次是 2、2。'];
  });
  const travelLog=(id,title,task,positions,unit,why,words='移动')=>{
    const lo=Math.min(0,...positions),hi=Math.max(0,...positions),pad=Math.max(1,Math.round((hi-lo)*.1)),k=hi-lo>60?10:hi-lo>25?5:1;
    const a=Math.floor((lo-pad)/k)*k,q=Math.ceil((hi+pad)/k)*k;
    travel(id,title,task+' 按顺序拖动进度，观察每一步的方向。','已完成步数',0,positions.length-1,1,v=>{
      const A=axis(a,q,k),current=positions[v],change=fmt(current-positions[0]);
      let way=0;
      const trails=r(v,i=>{
        const u=positions[i],z=positions[i+1],y=74-i*13;
        way+=Math.abs(u-z);
        return l(A.X(u),y,A.X(u),82,blue,1.2,'2 2')+l(A.X(z),y,A.X(z),82,blue,1.2,'2 2')+
          arrow([A.X(u),y],[A.X(z),y],z<u?blue:jade);
      });
      return [A.art+trails+A.spot(positions[0])+bead(A.X(current),86,6)+txt(180,32,'起点 '+positions[0]+unit+'　当前 '+current+unit,311,ink,15)+
        txt(180,137,'净变化 '+sign(change)+unit+'　累计'+words+' '+fmt(way)+unit,311,jade,14),
        v?'第 '+v+' 步变化 '+sign(fmt(current-positions[v-1]))+unit+'。当前值与起点相距 '+Math.abs(change)+unit+'。':'回到初始记录，尚未发生变化。',why];
    });
  };
  travelLog('math.bnu-seven-upper-match','先扣分再加分，哪一段抵消了？','从零开始，先扣 17 分，再加 9 分。',[0,-17,-8],' 分','两次变化相加，−17＋9＝−8，合计减少 8 分。','变动量');
  travelLog('math.bnu-seven-upper-walk','先向右九格，再向左四格','从 −6 出发，每格代表 1。',[-6,3,-1],'','−6＋9−4＝−1。相对起点前进 5 格，终点为 −1。');
  travelLog('math.absolute-legs-versus-endpoint','折返的四米要从哪一项中扣除？','从 0 米出发，先走 ＋7 米，再走 −4 米。',[0,7,3],' 米','路程是 7＋4＝11 米。终点距出发点 |7−4|＝3 米。');
  travelLog('math.use-a-shared-zero-to-distinguish-signed-endpoint-change-from-the-total-distance-of-a-route','只看首尾，温度变化了多少？','按同一零点记录 −3 ℃、1 ℃、−1 ℃。',[-3,1,-1],' ℃','首末差为 −1−(−3)＝＋2 ℃。4＋2＝6 ℃ 是各段变化幅度之和。','变动量');
  travelLog('math.signed-route-missing-leg','向东记正，向西走几米？','从 ＋3 米直接走到 −2 米，中途没有折返。',[3,-2],' 米','终点减起点为 −2−3＝−5 米。向西走 5 米，路程也是 5 米。');
  travelLog('math.signed-addition-net','相反的得失怎样合并？','以得到为正，失去为负，先记 −14，再记 ＋9。',[0,-14,-5],'','先把 9 对正负抵消，留下 5 份负量，合计 −5。','变动量');
  travelLog('math.restore-a-signed-sum-from-a-compact-expression','减九怎样改写成加法？','从零出发，回放 −7＋4−9。',[0,-7,-3,-12],'','−7＋4−9＝(−7)＋4＋(−9)，第三个加数是 −9。','变动量');
  travelLog('math.bnu-seven-upper-reorder','两个减法能写成哪三个加数？','从零出发依次加 31、减 16、减 8。',[0,31,15,7],'','31−16−8＝31＋(−16)＋(−8)，最末的加数是 −8。','变动量');
  travelLog('math.bnu-seven-upper-product','三次扣分合计多少？','从 0 开始，每次扣 6 分。',[0,-6,-12,-18],' 分','三次合计 (−6)×3＝−18 分。','变动量');
  travelLog('math.bnu-seven-upper-rate','用纸量与用纸量变化，有什么不同？','上月用了 90 包，本月比上月改变 −12 包。',[90,78],' 包','本月用量是 90＋(−12)＝78 包。−12 表示变化。','变动量');
  travelLog('math.goal-difference-sign','净胜球怎样计算？','先记进球 5 个，再扣失球 8 个。',[0,5,-3],' 球','净胜球为 5−8＝−3，表示失球比进球多 3 个。','变动量');
  travelLog('math.bnu-seven-upper-inventory','从实际数量反推目标','实有 47 本，比目标多 5 本。沿数轴向左找目标。',[47,42],' 本','已知实际量＝目标量＋5，目标量＝47−5＝42 本。','变动量');

  const signedAxis=(id,title,task,hi,inc,n,unit,pos,neg,why,start=0)=>cursor(id,title,task,-hi,hi,start,inc,0,(v,a)=>[
    (v? (v>0?pos:neg)+' '+a+unit:'基准点 0')+'　记 '+sign(v)+unit,
    '左侧 '+neg+'　右侧 '+pos,'这里以'+pos+'为正。'+(v===n?'此读数对应题目中的方向和数量。':'比较方向和离零的距离。')],why,'记录',true);
  signedAxis('math.set-positive-travel-direction','向南记正，向北怎么记？','沿直线向北走 3 千米。',5,1,-3,' 千米','向南','向北','向北与正方向相反，记录 −3 千米。');
  signedAxis('math.signed-position-from-origin','校门西侧的位置如何表示？','校门为零，向东为正。把书店移到校门以西 400 米。',600,50,-400,' 米','向东','向西','书店与校门相距 400 米，处于负方向，记作 −400 米。');
  signedAxis('math.pep6a-sign-income','支出怎样记入班费账本？','班费收入记正，买材料花去 18 元。',20,2,-18,' 元','收入','支出','花去 18 元使余额减少，所以记录 −18 元。');
  signedAxis('math.bnu-seven-upper-sign','比标准轻的包裹落在哪边？','超出标准记正，包裹比标准轻 45 克。',60,5,-45,' 克','偏重','偏轻','实际质量减去标准质量为 −45 克。');
  signedAxis('math.bnu-seven-upper-records','粮簿怎样记录缺粮？','余粮记正，试表示缺粮七斗。',10,1,-7,' 斗','有余','不足','缺粮七斗表示比基准少七斗，记作 −7 斗。');
  signedAxis('math.infer-the-positive-direction-from-a-signed-example','从岗亭往北的符号怎样推断？','日志将向南 3 千米记作 −3 千米。试把位置调到岗亭以北 5 千米。',7,1,5,' 千米','向北','向南','向南为负，向北为正，向北 5 千米记作 ＋5 千米。',-3);
  signedAxis('math.signed-cash-flow-vs-balance','存入和支付的符号各是什么？','存入为正，支付书费 26 元。',30,2,-26,' 元','存入','支付','支付让余额减少，变动栏填 −26 元。');
  const heightMeter=(id,title,task,lo,hi,ref,start,special,unit,why,water=false)=>travel(id,title,task+' 拖下方金点，观察左侧刻度与右侧差值。','读数',lo,hi,start,v=>{
    const Y=n=>132-(n-lo)*107/(hi-lo),c=v<0?blue:coral;
    return [frame(9,9,342,138)+(water?b(25,Y(0),143,132-Y(0),sky,0)+l(25,Y(0),168,Y(0),blue,2):b(67,20,20,117,sky,10,ink,1.3)+b(72,Y(v),10,137-Y(v),c,4)+d(77,132,9,c,ink,1))+
      r(hi-lo+1,i=>l(91,Y(lo+i),i+lo===0?132:105,Y(lo+i),i+lo===0?ink:'#8eafb0',i+lo===0?2:1))+
      [lo,0,hi].map(n=>txt(147,Y(n)+5,n,38,ink,13)).join('')+
      l(31,Y(ref),90,Y(ref),jade,2,'3 2')+bead(53,Y(v),6,gold)+
      tag(259,34,'读数 '+sign(v)+unit,ink,138)+txt(259,81,'参照 '+sign(ref)+unit,151,blue)+txt(259,121,'相差 '+Math.abs(v-ref)+unit,152,jade),
      (v===special?'到达题中读数。':'')+'相对参照有向变化 '+sign(v-ref)+unit+'。绿色虚线是参照刻度。',why];
  });
  heightMeter('math.keep-the-reference-when-reading-signed-measures','比零低四度怎样填？','相邻小格为 1 ℃，由 0 ℃ 往下数 4 格。',-8,8,0,0,-4,' ℃','温度比零低 4 ℃，记录 −4 ℃。');
  heightMeter('math.negative-quantity-baseline-and-sign-convention','海面下十二米的位置怎样记录？','海平面为零，高于海面记正。向下找 12 米。',-15,6,0,-5,-12,' 米','在海平面以下记负数，海面以下 12 米记作 −12 米。',true);
  heightMeter('math.pep6b-freezing-reference','向下五格是多少摄氏度？','0 ℃ 下方第五格，每格 1 ℃。',-10,5,0,-2,-5,' ℃','从零开始向下，每小格减 1，所以读数为 −5 ℃。');
  heightMeter('math.pep6b-negative-compare','两地都在零下，谁更冷？','甲地 −7 ℃ 是参照。把乙地调至 −12 ℃。',-15,5,-7,-5,-12,' ℃','乙地温度更低。两地相差 −7−(−12)＝5 ℃，乙地比甲地低 5 ℃。');
  heightMeter('math.pep6b-cold-range','跨过零点的温差是多少？','白天气温为 8 ℃，把夜间读数调到 −9 ℃。',-11,11,8,3,-9,' ℃','两者相差 8−(−9)＝17 ℃。');
  heightMeter('math.distinguish-a-signed-level-from-a-change-in-level','水面低于水尺零刻度怎样读？','水尺刻度上方记正，低于零刻度 6 厘米。',-10,10,0,-3,-6,' 厘米','读数为 −6 厘米。水尺零刻度只是约定基准。');
  heightMeter('math.bnu-seven-upper-levels','湖底的读数要从哪里量起？','湖面记零，桥面在湖面以上 6 米。沿水下刻度找到湖面以下 13 米的湖底。',-15,9,6,0,-13,' 米','湖底相对湖面记 −13 米。相对桥面则低了 6−(−13)＝19 米。',true);
  heightMeter('math.temperature-sign-and-change','天气表里的零下六度','沿温度计刻度从零向下移动六格。',-9,7,0,-3,-6,' ℃','低于 0 ℃ 记负数，因此气温栏应填 −6 ℃。');
  series('math.convert-celsius-and-fahrenheit-with-a-scale-and-offset-and-compare-temperature-changes','两种温标怎样共用同一条直线？','横轴表示华氏温度。把点移到 68 ℉，观察对应的摄氏温度。','5(F−32)/9',x=>(x-32)*5/9,32,104,50,9,'℉','℃','(68−32)×5/9＝20，68 ℉ 对应 20 ℃。',[[32,0],[68,20]]);
  travel('math.signed-tolerance-around-target-and-accepted-range','实际长度与目标长度差多少？','以 25 厘米为基准，实际 24.6 厘米。下图仅展示 24 到 26 厘米之间的刻度。','实际厘米',24,26,25,v=>{
    const A=axis(24,26,.1),z=fmt(v-25);
    return [A.art+A.section(v,25)+A.spot(25)+A.move(v)+note(180,111,'25')+txt(180,31,'偏差 '+sign(z)+' 厘米',310,ink,16)+note(180,137,'目标 25　实测 '+v),
      '偏差是实际值减去目标值，'+v+'−25＝'+sign(z)+' 厘米。','24.6−25＝−0.4 厘米，所以比目标短 0.4 厘米。'];
  },'',.1);
  steps('math.distinguish-a-zero-level-reading-from-zero-change-over-an-interval','两个零分别指位置还是变化？','对比海拔记录和月初月末的体重变化记录，图里的两条等长条不表示具体体重。',['海拔 0 米','变化 0 千克'],v=>[
    frame(9,9,342,138)+(v?note(62,47,'月初')+note(62,92,'月末')+b(100,30,190,25,jade)+b(100,75,190,25,blue)+note(180,134,'末值 − 初值 ＝ 0'):
    b(30,75,300,35,sky,2)+p('M59 75L90 52L127 42L175 75Z',grass)+l(30,75,330,75,blue,2)+bead(175,75,7)+note(265,56,'海拔基准面')+note(180,134,'测量点正好落在基准面上')),
    v?'月初与月末的体重相同，只说明两个记录的差为零。':'海拔 0 米有明确的位置含义。','海拔为零表示与基准面同高。变化为零表示末值与初值相同。']);
  steps('math.signed-win-loss-check','同一场比赛，两人的得分怎样配对？','无平局，胜记 ＋1，负记 −1。点选某一局，对照甲乙的结果。',['第一局','第二局','第三局'],v=>{
    const q=[1,-1,1];return [frame(9,9,342,138)+note(46,53,'甲')+note(46,98,'乙')+
      r(3,i=>r(2,j=>b(76+85*i,28+j*45,77,37,i===v?(j?blue:jade):sky,5)+t(114+85*i,53+45*j,sign(q[i]*(j?-1:1)),i===v?paper:ink,16)))+
      note(180,136,'第 '+(v+1)+' 局　两人之和 0'),
      '该局甲记 '+sign(q[v])+'，乙记 '+sign(-q[v])+'。','每局一胜一负，乙的三局记录依次为 −1、＋1、−1。'];
  });
  travel('math.decode-colour-and-place-in-signed-counting-rods','两根横筹和五根竖筹怎样读？','全为黑筹，表示负数。左边每根横筹表示十，右边每根竖筹表示一。将竖筹调到 5 根。','竖筹',0,9,3,v=>[
    frame(9,9,342,138)+note(85,33,'十位')+note(239,33,'个位')+r(2,i=>b(45,58+20*i,80,7,'#18262c'))+
    r(v,i=>b(165+i*17,50,7,46,'#18262c'))+note(180,131,'−(2×10＋'+v+') ＝ '+(-20-v)),
    '黑筹表示的数为 '+(-20-v)+'。','先按位值得到 25，再根据全黑添负号，得到 −25。']);
  groupDots('math.bnu-six-lower-domain-expand','计算结果会落到零的左边吗？','切换算式，比较结果与零。',-7,9,1,[7,0,-5,7],['9−2','7−7','3−8','6＋1'],n=>['得 '+n,signWords(n)],'3−8＝−5，这个结果用负数表示。9−2 与 6＋1 都是 7，两点重合。');
  twoRows('math.bnu-eight-upper-balance','收入增长更慢，新结余如何变？','原收入 800 元、支出 500 元。收入增加 10%，试把支出增长率调到 20%。黄色表示增加的部分。','支出增长率 %',0,30,10,900,x=>[
    '结余 '+(880-500-5*x)+' 元',['收入',800,80,'元'],['支出',500,5*x,'元'],'按当前变化，收入 880 元，支出 '+(500+5*x)+' 元。'],'800×1.1−500×1.2＝880−600＝280 元。',5);

  travel('math.share-cake-whole-and-person-count','一个蛋糕怎样分给五个人？','圆盘均分成五个相等扇形。调节取出的份数，观察一份与整盘的关系。','取出份数',1,5,2,v=>{
    const P=i=>[115+56*Math.sin(2*Math.PI*i/5),78-56*Math.cos(2*Math.PI*i/5)];
    return [frame(9,9,342,138)+r(5,i=>p('M115 78L'+P(i)+'A56 56 0 0 1 '+P(i+1)+'Z',i<v?gold:sky,paper,2))+
      dashboard('均分 5 份','取 '+v+' 份','占整体',fractionText(v,5)),
      '金色表示已取出的部分，它占整体的 '+fractionText(v,5)+'。','1÷5＝1/5，每人得到 1/5 个蛋糕。'];
  });
  steps('math.brackets-negative-factor','负四分别乘到了哪一项？','展开 −4(2x−3y＋1)，每次追踪一条乘法路径。',['第一项','第二项','常数项'],v=>{
    const src=['2x','−3y','＋1'],out=['−8x','＋12y','−4'];
    return [frame(9,9,342,138)+tag(180,29,'× (−4)',ink,105)+r(3,i=>{
      const x=74+106*i;return arrow([180,42],[x,69],i===v?blue:'#b0cbcc')+tag(x,83,src[i],i===v?jade:ink,87)+txt(x,130,out[i],92,i===v?blue:ink,17);
    }),'−4 × ('+src[v]+') ＝ '+out[v]+'。'+(v===1?'两个负因数相乘得正数。':''),'三项都要乘到。展开得到 −8x＋12y−4。'];
  });
  const undoNegative=(id,title,task,base,loss,unit,why)=>{
    const lo=base-2,hi=base+loss+2;
    travel(id,title,task+' 增大被减去的负数的绝对值，观察结果向哪边走。','减去负数的绝对值',0,loss,Math.floor(loss/2),v=>{
      const A=axis(lo,hi,1),z=base+v;
      return [A.art+(v?arrow([A.X(base),66],[A.X(z),66]):'')+A.spot(base)+A.spot(z,jade)+
        txt(180,32,base+'−('+(v?-v:0)+') ＝ '+base+'＋'+v,303,ink,17)+txt(180,137,'当前结果 '+z+unit,313,jade,15),
        '从 '+base+unit+' 向右走 '+v+' 个单位，得到 '+z+unit+'。',why];
    });
  };
  undoNegative('math.signed-subtraction-add-opposite-of-subtrahend','减去负八相当于加几？','把 −3−(−8) 改写为加法。',-3,8,'','减去一个数等于加上它的相反数，所以 −3−(−8)＝−3＋8＝5。');
  undoNegative('math.bnu-seven-upper-inverse','负十八向右二十五格','计算 −18−(−25)，看何时跨过零。',-18,25,'','−18−(−25)＝−18＋25＝7。');
  undoNegative('math.bnu-seven-upper-cards','月卡要求减去一个负数','星卡加，月卡减。从 0 开始，月卡上的数是 −6。',0,6,' 分','抽到月卡 −6，分数为 0−(−6)＝6。');
  undoNegative('math.remove-erroneous-signed-entry','怎样撤掉多算的一笔扣分？','当前合计 −2 分，多记了一笔 −5 分。',-2,5,' 分','删去这笔得 −2−(−5)＝3 分。');
  const factorLine=(id,title,task,a,lo,hi,start,why,more=null)=>{
    const G=plane(lo,hi,Math.min(0,a*lo,a*hi),Math.max(0,a*lo,a*hi));
    travel(id,title,task+' 横轴表示第二个因数，纵轴表示乘积。','第二因数',lo,hi,start,x=>[
      G.background+G.curve(v=>a*v)+G.guide(x,a*x)+dashboard('第一因数 '+a,'第二因数 '+x,'乘积 '+(a*x),more?more(x):signWords(a*x)),
      a+'×('+x+')＝'+a*x+'。第二因数每增加 1，乘积改变 '+sign(a)+'。',why]);
  };
  factorLine('math.signed-product-magnitude-and-negative-factor-parity','负三的倍数怎样越过零？','将第二因数移到 −4。',-3,-6,6,2,'两个负数相乘为正，(−3)×(−4)＝12。');
  factorLine('math.signed-quotient-inverse-and-zero-divisor-limit','用乘法反查两个负数的商','把除数 −6 当作第一因数，找出让乘积为 −42 的另一个因数。',-6,-2,9,3,'−6×7＝−42，所以 (−42)÷(−6)＝7。',x=>'距目标 '+Math.abs(42-6*x));
  factorLine('math.derive-the-negative-product-sign-by-distributing-over-a-zero-sum','第二项怎样抵消负十二？','(−4)×3＝−12，把另一个因数调到 −3，观察两项之和。',-4,-5,4,-1,'分配律给出 (−4)×3＋(−4)×(−3)＝(−4)×0＝0。所以第二项为 ＋12。',x=>'和 '+(-12-4*x));
  factorLine('math.extend-a-product-table-past-zero-by-fixed-differences','从二到负一，每退一步乘积增加几？','依次把第二因数从 2 调到 1、0、−1。',-4,-1,2,2,'对应乘积为 −8、−4、0、4。第二因数每减少 1，乘积增加 4。',x=>'从 2 退 '+(2-x)+' 步');
  factorLine('math.bnu-seven-upper-divide','乘积五十六对应哪个因数？','第一个因数是 −8，拖动找到乘积 56。',-8,-9,3,-4,'(−8)×(−7)＝56，所以另一个因数是 −7。',x=>'距目标 '+Math.abs(-8*x-56));
  series('math.evaluate-algebraic-expression-with-signed-input','同一负数放到平方项和一次项','在 x²＋3x 中把 x 移到 −2，观察两个部分的符号。','x²＋3x',x=>x*x+3*x,-5,2,0,.5,'x','值','(−2)²＋3×(−2)＝4−6＝−2。',[],false,x=>'两项 '+x*x+' 和 '+3*x);
  steps('math.positional-numerals-base-and-place-value','五进位怎样满五换一？','看右边个位上的计数珠，增加到五颗后，试把它们换成左边一颗。',['四颗','凑满五','换一颗'],v=>[
    frame(9,9,342,138)+note(104,35,'五位')+note(246,35,'个位')+l(180,21,180,111,'#abcac7')+
      (v===2?bead(104,73,14,gold):r(4+v,i=>bead(198+24*i,73,10,grass)))+note(180,132,['4 个一','5 个一，准备进位','1 个五与 0 个一'][v]),
    ['个位还能容纳一个计数单位才满五。','五个一要换成高一位的一个单位。','换珠后数量不变，写作五进制的 10。'][v],'五进制每满五进一，右起第二位的一个单位表示 5 个个位单位。']);
  const regroup=(id,title,task,tags,states,why)=>steps(id,title,task+' 选择不同的组合，看每一项带着自己的正负号移动。',tags,v=>{
    const [items,cut,word]=states[v],left=fmt(items.slice(0,cut).reduce((a,q)=>a+q,0)),right=fmt(items.slice(cut).reduce((a,q)=>a+q,0)),n=items.length,w=310/n;
    return [frame(9,9,342,138)+r(n,i=>b(25+i*w,24,w-6,34,i<cut?jade:blue,5)+t(22+(i+.5)*w,46,sign(items[i]),paper,15))+
      arrow([25+w*cut/2,61],[105,89])+arrow([25+w*(n+cut)/2,61],[255,89],blue)+
      txt(180,109,'('+left+') ＋ ('+right+') ＝ '+fmt(left+right),313,ink,16)+txt(180,136,word,303,jade,13),
      '绿色部分合为 '+left+'，蓝色部分合为 '+right+'。总和 '+fmt(left+right)+'。',why];
  });
  regroup('math.keep-the-sign-when-exchanging-rational-addends','交换加数时谁要带着负号？','对照 (−8)＋13 与交换后的式子。',['原来','交换'],[[[-8,13],1,'负八在前'],[[13,-8],1,'负八在后']],'交换位置后为 13＋(−8)，总和保持 5。');
  regroup('math.pair-complementary-rational-addends-before-summing','谁和负三点四能够抵消？','计算 −3.4＋8.7＋3.4。',['顺次合并','配相反数'],[[[-3.4,8.7,3.4],2,'先合前两数'],[[-3.4,3.4,8.7],2,'绿色部分恰好是零']],'−3.4＋3.4＝0，剩下 8.7。');
  regroup('math.bnu-seven-upper-groups','怎样把四个数凑成两组整十？','计算 −36＋17＋26＋13。',['原有顺序','凑成整十'],[[[-36,17,26,13],2,'原来的前后两对'],[[-36,26,17,13],2,'−10 和 30 都是整十数']],'(−36＋26)＋(17＋13)＝−10＋30＝20。');
  regroup('math.bnu-seven-upper-ledger','先合并正项能得到什么？','把 8.7−3.4＋1.3−5.6 看成四个加数的和。',['原有顺序','同号合并'],[[[8.7,-3.4,1.3,-5.6],2,'按前后两对合并'],[[8.7,1.3,-3.4,-5.6],2,'正项之和为 10，负项之和为 −9']],'8.7＋1.3＝10，−3.4−5.6＝−9，合计为 1。');
  travel('math.identify-the-exception-in-rational-arithmetic-closure','同一个 b 变为零，哪一格不能算？','取 a＝3 作示例。拖动 b，看四种运算中哪一种必须限制 b 的取值。','b',-5,5,1,v=>[
    frame(9,9,342,138)+r(4,i=>{const x=98+i%2*164,y=48+Math.floor(i/2)*62;return b(x-75,y-24,150,51,i===3&&!v?warm:sky,7)+
      txt(x,y+5,['a＋b','a−b','a×b','a÷b'][i]+'　'+[3+v,3-v,3*v,fractionText(3,v)][i],139,ink,15)}),
    v?'b 不为零，四个式子在这个输入下都有意义。':'零不能作除数。a÷b 在 b＝0 时无意义。','无论 a 为何有理数，加、减、乘都允许 b＝0，除法要求 b≠0。']);
  add('math.bnu-seven-upper-tiles','怎样从三片正片里拿走两片负片？','每对零片含一正一负，总和为零。补入零片后，尝试取走两片负片。',[R('补入对数',0,5,1),C('操作',['保留原状','尝试取走'])],(v,j)=>{
    const taken=j&&v>=2?2:0,remaining=v-taken;
    return [frame(9,9,342,138)+r(3+v,i=>d(40+i*38,38,14,jade)+t(40+i*38,43,'＋',paper,16))+
      r(v,i=>d(154+i*38,78,14,i<remaining?blue:paper,blue,1.5)+t(154+i*38,83,i<remaining?'−':'',paper,16))+
      tabs(1,j,['保留原状','尝试取走'],119)+rail(0,v,0,5),
      '正片 '+(3+v)+'，负片 '+remaining+'，合计 '+(3+taken)+'。'+(j&&!taken?'负片不足两片，本次未取走。':taken?'已经取走两片负片。':'补入同数正负片，和没有改变。'),
      '每对只提供一片负片，最少补入 2 对。取走两片负片后剩 5 片正片，3−(−2)＝5。'];
  });
  travel('math.bnu-seven-upper-parity','连续乘入三个负因数，符号翻转几次？','按 (−2)×(−3)×(−5)×4 的顺序逐步加入因数。','已用因数',1,4,2,v=>{
    const a=[-2,-3,-5,4],q=a.slice(0,v).reduce((x,y)=>x*y,1),n=Math.min(v,3);
    return [frame(9,9,342,138)+r(4,i=>b(25+i*79,24,70,37,i<v?(a[i]<0?blue:jade):sky,5)+t(60+i*79,49,sign(a[i]),i<v?paper:ink,16))+
      txt(180,95,'负因数 '+n+' 个　'+(n%2?'奇数':'偶数'),290,ink,16)+note(180,131,'当前乘积 '+q),
      '乘积绝对值为 '+Math.abs(q)+'，符号为'+(q>0?'正':'负')+'。','负因数有 3 个，积为负数，绝对值是 2×3×5×4＝120，结果为 −120。'];
  });
  steps('math.bnu-seven-upper-split','把二十四分成六份和八份','每一行的整条都是 24。比较 24×1/6 与 24×3/8，再做减法。',['分六份','分八份','相减'],v=>[
    frame(9,9,342,138)+r(2,i=>note(48,45+46*i,i?'3/8':'1/6')+r(24,k=>b(83+10.5*k,27+46*i,9,26,(v===2||v===i)&&k<(i?9:4)?(i?blue:jade):sky,2))+
      r(i?7:5,k=>l(82+252*(k+1)/(i?8:6),22+46*i,82+252*(k+1)/(i?8:6),58+46*i,ink,1.3)))+
      note(180,131,['24 ÷ 6 ＝ 4','24 ÷ 8 × 3 ＝ 9','4 − 9 ＝ −5'][v]),
    ['每份 4 个小格，先取一份。','每份 3 个小格，取三份是 9 格。','从第一行的 4 减去第二行的 9。'][v],'分配律给出 24×(1/6−3/8)＝24×1/6−24×3/8＝4−9＝−5。']);
  equation('math.bnu-seven-upper-reciprocal','负二分之一翻转后是多少？','将 −3÷(−1/2) 改写成乘法。',[
    ['(−1/2)×(−2)＝1','先找除数的倒数','互为倒数的两个数乘积为 1'],['−3×(−2)＝6','把除法改成乘倒数','第二个因数是 −2']],'−1/2 的倒数是 −2，不能漏掉负号。');
  travel('math.bnu-seven-upper-calculator','漏掉负号让结果偏大多少？','比较 12×(−0.5) 与 12×0.5。调节第一个因数，看两个点之间的距离。','第一因数',0,16,12,x=>{
    const A=axis(-8,8,1);
    return [A.art+A.section(-x/2,x/2)+A.spot(-x/2,jade)+A.spot(x/2)+txt(180,32,'正确 '+(-x/2)+'　漏号 '+x/2,311,ink,16)+note(180,137,'漏号结果 − 正确结果 ＝ '+x),
      '两个结果都离 0 有 '+x/2+' 个单位。','正确值是 −6，漏负号为 6，后者比前者大 6−(−6)＝12。'];
  });
  equation('math.bnu-seven-upper-estimate','先求差，再均分，最后加七','按运算顺序拆开 (18−30)÷3＋7。',[
    ['18−30＝−12','先算括号','差是负数'],['−12÷3＝−4','第二步均分','负数与正数相除仍为负'],['−4＋7＝3','最后算加法','异号相加，绝对值相减']],'运算顺序是括号内的减法、除法、加法。结果为 3。');

  const powerView=(id,title,task,base,initial,why)=>travel(id,title,task+' 改变指数，把底数按次数相乘。','指数',1,5,initial,v=>[
    frame(9,9,342,138)+txt(180,37,'底数 '+base+'　指数 '+v,313,ink,16)+
      r(v,i=>{ const x=180+62*(i-(v-1)/2);return (i?note(x-31,79,'×'):'')+b(x-21,56,42,36,base<0?blue:jade,5)+t(x,80,base,paper,16);})+
      txt(180,129,'乘积 '+base**v,310,jade,17),
    '共有 '+v+' 个相同因数。'+(base<0?'负因数个数是'+(v%2?'奇':'偶')+'数，乘积为'+(v%2?'负数。':'正数。'):'所有因数都大于零。'),why]);
  powerView('math.positive-integer-power-repeated-factor-vs-count','五的三次方要写几个五？','把指数调到 3，检查乘法展开。',5,2,'5³＝5×5×5＝125。指数说明有三个因数 5，乘号只有两个。');
  powerView('math.exponent-base-parentheses','负三的平方为什么是正数？','把指数调到 2，观察带负号的底数。',-3,1,'(−3)²＝(−3)×(−3)＝9。');
  equation('math.signed-mixed-orders-powers-and-left-association','除法前面的平方应先算吗？','计算 12÷(−2)²−1。',[
    ['(−2)²＝(−2)×(−2)＝4','先算幂','平方的底数是 −2'],['12÷4＝3','再算除法','不要先算 12÷(−2)'],['3−1＝2','最后做减法','按顺序得到最终值']],'第一步算 (−2)²＝4，整个式子的值为 2。');
  add('math.translate-polynomial-into-a-cell-formula','公式中的平方作用于哪个单元格？','A2 放 x，B2 放 y。选公式，再改变 A2 的数值。示例中固定 B2＝3。',[C('公式',['平方 x','平方 2x','错用 A2']),R('A2',-3,5,2)],(v,x)=>{
    const formulas=['=2*A2^2+3*B2','=(2*A2)^2+3*B2','=2*A2^2+3*A2'],n=[2*x*x+9,4*x*x+9,2*x*x+3*x][v];
    return [frame(9,8,342,139)+r(3,i=>b(23+106*i,17,100,20,i===2?jade:blue,4)+t(73+106*i,32,['A2','B2','C2'][i],paper,13)+
      txt(73+106*i,58,[x,3,n][i],95,ink,16))+txt(180,89,formulas[v],305,jade,17)+tabs(0,v,['平方 x','平方 2x','错用 A2'],121)+rail(1,x,-3,5),
      '当前公式得 '+n+'，目标式 2x²＋3y 得 '+(2*x*x+9)+'。'+['平方仅作用于 A2。','括号让系数 2 也参与平方。','最后一项没有引用 B2。'][v],
      '应写 =2*A2^2+3*B2。即使两式在某一次输入下相等，也要比较它们所用的运算和单元格。'];
  });
  steps('math.predict-sign-after-removing-a-factor-or-inserting-zero','去掉一个负因数，符号如何变化？','五个非零因数中恰有三个负数。每张牌只表示符号。',['原来五个','去掉一个负数'],v=>[
    frame(9,9,342,138)+r(5,i=>b(30+i*61,26,55,51,v&&i===2?sky:i<3?blue:jade,7)+t(57+i*61,59,i===2&&v?'':i<3?'−':'＋',paper,22))+
    note(180,113,'负因数 '+(3-v)+' 个　正因数 2 个')+note(180,137,v?'偶数个负因数':'奇数个负因数'),
    v?'去掉一个负因数，剩下的两个负号相消，乘积为正。':'三个负因数与两个正因数相乘，积为负。','所有因数均非零，去掉一个负因数后有两个负因数，乘积为正数。']);
  travel('math.bnu-seven-upper-brackets','括号决定负号参不参与平方','让正数 a 取 4，比较 (−a)² 与 −a²。两点分别表示两式的值。','a',1,5,3,v=>{
    const A=axis(-25,25,5),z=v*v;
    return [A.art+A.section(-z,z)+A.spot(z,jade)+A.spot(-z)+txt(180,33,'(−'+v+')²＝'+z+'　−'+v+'²＝'+(-z),318,ink,17)+note(180,136,'相差 '+z*2),
      '带括号时，负号一起平方。没有括号时，先平方再取相反数。','(−4)²＝16，−4²＝−16，二者相差 16−(−16)＝32。'];
  });
  travel('math.bnu-seven-upper-powersign','同一负底数，奇次与偶次有何不同？','把底数调到 −3，对照立方、平方的符号，再相加。','底数',-5,-1,-2,x=>[
    frame(9,9,342,138)+pairs(2,i=>tag(0,37,'('+x+')'+(i?'²':'³'),i?jade:blue,125)+txt(0,84,i?x*x:x**3,141,ink,21))+
    txt(180,131,'两项相加 '+(x**3+x*x),315,jade,16),
    '立方是负数，平方是正数，合计 '+(x**3+x*x)+'。','(−3)³＋(−3)²＝−27＋9＝−18。']);
  series('math.bnu-seven-upper-priority','先平方，再乘三，加二','让 x＝−4，逐项查看 2＋3x²。','2＋3x²',x=>2+3*x*x,-5,5,-2,1,'x','结果','先算 (−4)²＝16，再算 3×16＝48，最后 2＋48＝50。',[],false,x=>'平方 '+x*x+'　乘三 '+3*x*x);
  simplify('math.raise-rational-expressions-to-an-integer-power-with-domain','一个分式平方，哪几层都要平方？','已知 y≠0，求 (−2x/y)²。',[
    ['(−2x)²','y²','分子、分母分别平方'],['(−2)²·x²','y²','负号包含在底数内'],['4x²','y²','负二的平方是四']],'(−2x/y)²＝4x²/y²。y≠0 保证分式有意义。');
  add('math.distinguish-a-square-of-a-sum-from-an-added-square','“和的平方”该怎样画出来？','正方形每条边由 a 的一半与 b 两段拼成。拖动两段长度，比较整个正方形的边长和面积。',[R('a',2,8,4,'',2),R('b',1,4,2)],(a,v)=>{
    const x=a/2,h=14*x,q=14*v,s=h+q,y=77-s/2;
    return [frame(9,9,342,138)+b(48,y,h,h,jade,1)+b(48+h,y,q,h,grass,1)+b(48,y+h,h,q,grass,1)+b(48+h,y+h,q,q,blue,1)+
      point(0,48+h,y,7)+dashboard('a/2＋b',x+'＋'+v,'边长 '+(x+v),'面积 '+(x+v)**2)+rail(1,v,1,4),
      '深绿块的面积为 '+x*x+'，两块浅绿各为 '+x*v+'，蓝块为 '+v*v+'。下方轨道改变 b。','先把 a 的一半与 b 相加，再对整个和求平方，得 (a/2＋b)²。'];
  });
  travel('math.track-area-after-successive-paper-halvings','每次都把所有小张再对半','一平方米纸连续等分，横竖方向交替。把裁切次数调到 3。','裁切次数',0,5,2,v=>{
    const col=2**Math.ceil(v/2),row=2**Math.floor(v/2),w=115/col,h=115/row;
    return [frame(9,9,342,138)+r(col*row,i=>b(54+i%col*w,20+Math.floor(i/col)*h,w-1,h-1,i?sky:jade,1))+
      dashboard('共 '+2**v+' 张','每张面积',fractionText(1,2**v),'平方米'),
      '绿色长方形所占面积为原纸的 '+fractionText(1,2**v)+'。','每次单张面积变为上次的一半，三次后是 (1/2)³＝1/8 平方米。'];
  });
  const paperLayers=(id,task,thickness,why)=>travel(id,'对折一次，层数增加还是翻倍？',task+' 示意图只比较层数。','总对折次数',0,5,2,v=>{
    const n=2**v;
    return [frame(9,9,342,138)+r(n,i=>b(42,128-i*3.2,154,2.65,i%2?blue:jade,1))+
      dashboard('共折 '+v+' 次','共 '+n+' 层',thickness?'厚度毫米':'再折一次',thickness?fmt(n*.1):n*2+' 层'),
      '当前层数为 2 的 '+v+' 次方，即 '+n+'。'+(thickness?'每层按 0.1 毫米计算。':'下次层数再加倍。'),why];
  });
  paperLayers('math.bnu-seven-upper-powers','先折成双层，再对折三次。拖动总折数，记得把第一次算进去。',false,'一共对折 4 次，层数为 2⁴＝16。');
  paperLayers('math.bundle-baseline-in-fold-model','50 张总厚 5 毫米。取一张理想对折三次，假设层与层之间没有空隙。',true,'单张厚度为 5÷50＝0.1 毫米。三次对折成为 8 层，厚度 0.8 毫米。');
  travel('math.bnu-seven-upper-half','每次只保留剩余的一半','初始纸带长 64 厘米。绿色为保留段，黄色为本次取走的部分。','取半次数',0,6,1,v=>{
    const n=64/2**v;
    return [frame(9,9,342,138)+bar(42,'原长',64,0,64,'厘米')+bar(86,'上一步',n,v?n:0,64,'厘米')+note(180,132,'剩余 '+n+' 厘米'),
      v?'上一步有 '+2*n+' 厘米，本次留下 '+n+' 厘米。':'纸带完整保留。','64×(1/2)³＝8 厘米。'];
  });
  travel('math.successive-percent-growth-powers','连续两次放大，增加的宽度相同吗？','原始宽度 200 毫米，每次变为前一次的 110%。保持示意图高度不变，仅比较宽度。','调整次数',0,3,1,v=>{
    const n=fmt(200*1.1**v,3),u=fmt(n/1.1,3);
    return [frame(9,9,342,138)+b(37,26,n,63,sky,4,blue,1.5)+(v?b(37+u,26,n-u,63,gold,4):'')+
      txt(136,63,n+' 毫米',180,ink,17)+note(180,131,'200 × 1.1 的 '+v+' 次方'),
      v?'本次增加 '+fmt(n-u,3)+' 毫米，黄色标出新增宽度。':'原宽度为 200 毫米。','两次后为 200×1.1²＝242 毫米。第一次增加 20 毫米，第二次增加 22 毫米。'];
  });
  twoRows('math.compare-an-octave-as-a-frequency-ratio','频率扩大一倍后是多少？','只比较频率数值。基准为 320 Hz，提高一个八度时取两倍。','频率倍数',1,3,1,960,n=>[
    '320 × '+n+' ＝ '+320*n,['基准',320,0,' Hz'],['变化后',n*320,0,' Hz'],'变化后为 '+320*n+' Hz。'],'一个八度的频率比为 2∶1，因此 320×2＝640 Hz。',.5);
  twoRows('math.test-closure-of-stacked-pure-fifths-against-octaves','相同频率比连续作用两次','以原频率为一份，每步将数值乘 3/2。','步数',0,3,1,3.375,v=>[
    '倍数 '+fractionText(3**v,2**v),['原来',1,0,'份'],['变化后',1.5**v,0,'份'],'连续 '+v+' 步，倍率相乘得 '+fractionText(3**v,2**v)+'。'],'两次相同倍率连乘，(3/2)²＝9/4。');
  travel('math.construct-a-common-multiplicative-step-for-equal-temperament','十二个相同步长怎样相乘？','邻项比为 r，十二步后频率恰为原来的两倍。拖动步数，检查要累乘几个 r。','步数',0,12,6,v=>[
    frame(9,9,342,138)+r(12,i=>b(26+i*26,26,23,34,i<v?jade:sky,4)+t(37+i*26,48,'r',i<v?paper:ink,14))+
      txt(180,95,'当前倍率 '+(v?'r 的 '+v+' 次方':'1'),303,ink,17)+note(180,135,'按末值反推约为 '+fmt(2**(v/12),4)+' 倍'),
      '累计倍率是相邻倍率的连乘，已有 '+v+' 个相同因子。','连续十二步总倍率为 2，故正数 r 满足 r¹²＝2。']);

  return labs;
})();
