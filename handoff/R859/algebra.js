// Every registration is keyed by the original mathematics task. The movable
// diagrams explore the quantities, never alter answers or a student's record.
const algebraLabs = (() => {
  const {labs,lab,range:R,choose:C,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,ivory,paper,
    rect:b,dot:d,line:l,path:p,txt:t,place:at,repeat:r,pill,tap,drag,grip,chip}=projectLabKit('algebra-lab');
  const add=(id,title,question,controls,view,check='展开原题验算')=>{
    if(labs[id])throw Error('Duplicate model for '+id);
    lab(id,title,'alg-'+id.slice(5),question,controls,check,(values,show)=>view(...values,show));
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
    return l(left,y,left+w,y,'#c2d9d4',5)+l(left,y,u,y,teal,5)+t(left-24,y+5,lo)+t(left+w+24,y+5,hi)+grip(u,y,i,unit);
  };
  const meter=(x,y,w,value,total,c=teal,h=16)=>b(x,y,w,h,'#e5efec',4)+b(x,y,Math.max(0,Math.min(1,value/total))*w,h,c,4);
  const tag=(x,y,s,col=jade,w=100)=>pill(x,y,w,s,col);
  const rows=(names,k,i=0)=>tabs(i,k,names,175);
  const pairs=(n,fn)=>r(n,j=>at(180+((j+.5)/n-.5)*344,0,fn(j)));
  const wire=(pts,c=ink,w=2,dash='')=>'<polyline points="'+pts.join(' ')+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-dasharray="'+dash+'" stroke-linejoin="round" stroke-linecap="round"/>';
  const arrow=(from,to,c=jade,dash='')=>wire([from,to],c,2.7,dash)+at(...to,p('M0 0L-10-5V5Z',c),1,Math.atan2(to[1]-from[1],to[0]-from[0])*180/Math.PI);
  const info=(title,s)=>t(180,28,title,ink,17)+t(180,139,s,jade,14);
  const warm='#f5d5a4',grass='#93cfac',pool='#9ed5e8',night='#133e50';

  const symbols='零一二三四五六七八九';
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
  // Chinese large numerals use groups of four. Skip empty groups, keeping
  // one spoken zero only between two separated non-zero positions.
  const readNumber=n=>{
    if(n===0)return '零';
    let s='',zero=false;
    for(let j=String(n).length-1;j>=0;j--){
      const a=dig(n,j),local=j%4;
      if(a){
        if(zero&&s)s+='零';
        s+=(a===1&&local===1&&(!s||s.endsWith('零'))?'':symbols[a])+['','十','百','千'][local];
        zero=false;
      }else zero=true;
      if(!local&&j&&Math.floor(n/10**j)%10000){s+=j===8?'亿':'万';zero=false;}
    }
    return s;
  };
  const digitRack=(n,slot,count=String(n).length,index=0,showDots=true)=>{
    const w=Math.min(85,328/count),cols=String(n).padStart(count,'0');
    return r(count,i=>{
      const x=180+(i-(count-1)/2)*w,j=count-i-1,active=j===slot,c=active?ochre:j<4?jade:j<8?blue:ink;
      const wrap=art=>index===null?art:tap(index,j+1,art);
      return wrap(b(x-w/2+2,10,w-4,showDots?111:101,active?ivory:paper,7,c,active?2:1)+
        txt(x,32,names[j],w-6,c,14)+t(x,showDots?66:69,cols[i],c,24)+
        (showDots?grid(x-10,81,10,3,3,(u,v,k)=>d(u,v,3.8,k<+cols[i]?c:'#deebea')):note(x,96,['个','万','亿'][Math.floor(j/4)]+'级')));
    });
  };
  const places=(id,n,slot,task,why,count=String(n).length)=>{
    const short=count<=5;
    add(id,short?'点数位，看看这一位的值':'四位一级，读出大数',task+' 点数位栏，或拖动下方选择器。',[R('从右数第',1,count,slot,'位')],k=>{
      const j=k-1,a=dig(n,j),m=10**j,show=short;
      return [digitRack(n,j,count,0,show)+(short?t(180,144,place(j)+'上的 '+a+' 表示 '+(a*m),ink,16):
        txt(180,139,readNumber(n),319,jade,17))+rail(0,k,1,count),
        '从右第 '+k+' 位是'+place(j)+'。'+(a?'这里的 '+a+' 表示 '+(a*m)+'。':'这里没有这个单位，用 0 占位。'),
        why+' '+n+' 读作“'+readNumber(n)+'”。'];
    });
  };
  places('math.pep1a-zero-place',10,2,'10 左边的 1 为什么表示一捆？','十位上的一个点代表十个一。');
  places('math.place-value',406,3,'406 中间的 0 留出了哪一位？','4 个百和 6 个一合起来是 406。');
  places('math.internal-zero-preserve-place-in-integer',407,2,'四个百和七个一，十位该放几个点？','十位没有点，不能跳过这一位写成 47。');
  places('math.pep2b-pack-count',236,3,'两片百板、三根十条和六个单块各在哪一栏？','200＋30＋6＝236。');
  places('math.pep2b-digit-five',572,3,'572 中的 5 表示几个一？','百位上的 5 代表 5 个百，也就是 500。');
  places('math.pep2b-middle-zeros',3006,4,'参观人数 3006 人，广播时中间要读几个零？','广播时读作“三千零六人”，中间两个零只读一次。');
  places('math.pep2b-dot-table',3062,2,'数一数，从千位到个位的四栏分别有几个点？','四栏依次是 3、0、6、2，百位用 0 占位。');
  places('math.pep2b-round-sum',3205,2,'班牌上的 3000、200 和 5 合起来怎么写？','3205 的十位没有点，写 0。');
  places('math.pep2b-place-order',10000,5,'千位左边紧挨着哪一档？','个位右起第一档，万位是第五档。');
  places('math.pep2b-digit-limit',1000,4,'最小的四位数，千位能为 0 吗？','千位至少是 1，其他各位都取 0，得到 1000。');
  places('math.bnu-two-lower-block-exchange',1324,3,'已有一个千块、两根十条和四个单块，要补几片百板？','1324－1000－20－4＝300，要补三片百板。');
  places('math.sh54-2b-rebuild-four-digits-from-values',5728,3,'5728 里的 7 占的是哪一个数位？','7 在百位，代表 700。');
  places('math.large-integers-four-digit-groups',72000608,5,'从右每四位为一级，找出 72000608 的万级。','万级是 7200，个级是 0608。');
  places('math.distinguish-place-value-radix-from-four-place-group-size',10001,5,'比较个位和万位上相同的 1。','一个万是一个一的 10000 倍，移动四位放大了四次十倍。');
  places('math.decide-which-zero-blocks-are-spoken-in-a-large-integer',30050000,5,'三千零五万的万级四位该怎么排？','万级写 3005，个级写四个零。');
  places('math.compare-identical-leading-digits-in-different-number-groups',520000,5,'52 的右边添上四个零，新数该怎么读？','个级是四个零，所以读作五十二万。');
  places('math.regroup-international-thousands-into-wan-and-yi-without-changing-digits',1204500,5,'票据上写 1,204,500。改按中文数级，在哪一位前分组？','从右四位一组，分成 120 和 4500。');
  places('math.identify-place-by-counting-from-units',10000,4,'从个位往左，第几栏才到万位？','个、十、百、千、万。万位在从右数第五栏。');
  places('math.pep4a-silent-tail',40080000,6,'40080000 中有几个零要读出声？','万级中间两个零只读一个，末尾个级的零不读。');
  places('math.pep4a-dictated',120030,2,'十二万零三十的个级要补哪些零？','万级写 12，个级四位写 0030。');
  places('math.pep4a-digit-weight',424070,6,'424070 最左边的 4 表示多少个一？','4 个十万合起来是 400000。');
  places('math.pep4a-billion-read',500000012,9,'5 和 12 中间空着一个万级，怎么读？','中间空的数位连在一起读一个零。');
  places('math.pep4a-highest',100000000,9,'九位数最左一位的数位名称是什么？','个级和万级各有四位，再向左一位是亿位。');
  places('math.pep4a-expand',60040003,8,'六个千万、四个万、三个一各落在哪一栏？','60000000＋40000＋3＝60040003。');
  places('math.pep4a-grade-chart',10000,5,'个位开始往左每一档的单位怎样变？','相邻单位每向左一位放大十倍。第五位是万位。');
  places('math.pep4a-constrained',10008,5,'个位是 8，其他各位尽量小，怎样写成五位数？','首位不能是零，中间三位全为零，得到 10008。');
  places('math.jj4a-bn-level-column',300030,6,'十万位和十位各三颗珠，哪些档是空的？','300000＋30＝300030。');
  places('math.jj4a-bn-zero-bridge',7200068,5,'7200068 中间的零在哪些数级？','万级写 720，个级写 0068。');
  places('math.jj4a-bn-placeholders',3050090,2,'三百零五万零九十的个级怎样补足四位？','万级 305，个级 0090。');
  places('math.jj4a-bn-big-level',7284050163,10,'从右四位一组，7284050163 的最高位是哪一位？','亿级为 72，最高位为十亿位。');
  places('math.jj4a-bn-repeat-digit',503506020,9,'两个 5 的位置隔了几档？比较它们表示的数。','左边 5 表示五亿，右边 5 表示五十万，相差三个数位，前者是后者的 1000 倍。');
  places('math.jj4a-bn-empty-level',6200000350,9,'六十二亿零三百五十的三个数级怎样写？','从左分组为 62、0000、0350。');
  places('math.repeated-digit-contribution-sum',305030,6,'在 305030 里依次点两个 3，把它们的值合起来。','一个 3 表示 300000，一个 3 表示 30，合起来是 300030。');
  // Zero beads away from the beam do not count. The lower part of each
  // rod has four beads; the single upper bead is worth five.
  const abacus=(id,n,k,task,why)=>{
    const N=String(n).length;
    add(id,'拨一档，靠梁的珠子才计数',task,[C('上珠',['离梁','靠梁'],+(dig(n,k)>=5)),R('靠梁下珠',0,4,dig(n,k)%5,'颗')],(top,lo)=>{
      const v=lo+top*5,val=n+(v-dig(n,k))*10**k;
      return [b(25,10,310,136,'#b78351',9,ink,2)+b(34,18,292,120,ivory,4)+r(N,j=>{
        const x=180+((N-1)/2-j)*Math.min(72,262/N),a=j===k?v:dig(n,j),upper=a>=5,left=a%5;
        const one=(y,hot)=>b(x-13,y-5,26,10,hot?gold:warm,5,ochre,1)+l(x-7,y-2,x+7,y-2,ivory,1);
        const upp=one(upper?49:28,upper);
        return (j===k?b(x-21,18,42,120,mint,2):'')+l(x,19,x,136,ink,3)+(j===k?tap(0,1-top,upp):upp)+
          r(4,i=>{const bead=one(i<left?71+11*i:130-11*(3-i),i<left);return j===k?tap(1,i<left?i:i+1,bead):bead;})+
          b(x-22,55,44,10,ink,1)+t(x,170,names[j],ink,14)+t(x,190,a,j===k?ochre:jade,18);
      })+l(33,60,326,60,ink,5),
      place(k)+'有 '+top+' 颗上珠、'+lo+' 颗下珠靠梁，这一档记 '+v+'，全盘是 '+val+'。',why+' 同一档上珠一颗记 5，下珠一颗记 1。'];
    });
  };
  abacus('math.abacus-beads-active-rod-value',5,0,'点上珠让它靠梁或离梁，也可以拨下珠。先看只有一颗上珠靠梁的情形。','只有个位一颗上珠靠梁，表示 5。');
  abacus('math.pep2b-four-beads',2101,2,'点绿色百位档的珠子。还原只用四颗下珠，千位两颗、百位和个位各一颗。','两千、一百、零十、一个一，合成 2101。');
  abacus('math.jj4a-bn-counting-tools',407,0,'百位是 4，十位空着，个位用一颗上珠和两颗下珠。拨一拨个位。','百位 4、十位 0、个位 7，合起来是 407。');
  const base=(id,digits,start,task,why)=>travel(id,'同一串数字，换了进率值会变吗？',task+' 拖动进率，比较每位的权值。','每满几个进一',Math.max(2,1+Math.max(...digits)),10,start,k=>{
    const parts=Array.from(digits,(a,i)=>+a*k**(digits.length-1-i)),value=parts.reduce((a,b)=>a+b,0);
    return [pairs(digits.length,i=>frame(-51,10,102,132,i%2?mint:sky)+t(0,43,digits[i],ink,24)+note(0,74,'每个值 '+k**(digits.length-1-i))+
      tag(0,112,parts[i],ink,81)),digits+' 在 '+k+' 进位制下表示 '+parts.join('＋')+'＝'+value+'（十进制）。',why];
  });
  base('math.two-symbol-carry-groups','10',2,'二进制从右数第二格，每一组有几只？','二进制的 10 是 1 组 2 只与 0 个散只，合计 2 只。');
  base('math.interpret-the-same-digit-string-in-two-positional-bases','101',2,'比较二进制与十进制两张 101 号卡。','二进制 101 表示 1×4＋0×2＋1×1＝5。');
  base('math.convert-an-octal-string-by-positional-expansion','32',8,'在八进制里，左边的 3 表示多少？','八进制 32 表示 3×8＋2＝26。');
  base('math.document-and-cross-check-a-base-conversion','11',2,'核对报告里“11 等于十进制的 3”缺少的进制说明。','进率加 1 要等于 3，进率是 2。十进制 3 可反向拆成一组二和一个一。');
  travel('math.normalize-a-place-value-record-with-successive-equal-rate-exchanges','四进位的两次交换','把 8 个一和 2 个四逐级换组。拖动步骤，观察总量有无变化。','步骤',0,2,0,v=>{
    const q=[[0,2,8],[0,4,0],[1,0,0]][v];
    return [pairs(3,i=>frame(-52,9,104,136,i+v===2?ivory:paper)+t(0,34,['十六','四','一'][i],ink,15)+
      grid(-21,60,14,4,2,(x,y,j)=>bead(x,y,6,j<q[i]?gold:sky))+tag(0,116,q[i]+' 个',jade,77)),
      ['原有 8 个一和 2 个四，尚未整理。','8 个一换成 2 个四，现在有 4 个四。','4 个四换成 1 个十六，标准四进制写作 100。'][v],
      '按十进制核查，8＋2×4＝4×4＝16。进位改变记录方式，总量不变。'];
  });

  // Units are stored as integers, including tenths. A negative transfer is
  // the ten lent to the previous place; the trace also handles chains of 0s.
  const columns=(id,values,op,focus,question,why,dec=0)=>{
    const [a,q]=values,total=op==='×'?a*q:op==='−'?a-q:values.reduce((u,v)=>u+v,0);
    const count=String(Math.max(a,total)).length,scale=10**dec,answer=total/scale;
    const input=values.map(v=>v/scale).join(op),trace=[];
    let prev=0;
    for(let j=0;j<count;j++){
      const u=dig(a,j),v=dig(q,j),terms=values.map(n=>dig(n,j));
      const raw=(op==='×'?u*q:op==='−'?u-v:terms.reduce((m,n)=>m+n,0))+prev;
      const carry=Math.floor(raw/10),out=raw-carry*10;
      const expr=(op==='×'?u+'×'+q:op==='−'?String(u+(raw<0?10:0))+'−'+v:terms.join('＋'))+
        (prev<0?'−1':prev?'＋'+prev:'')+'＝'+(raw<0?10+raw:raw);
      if(out!==dig(total,j))throw Error(id+' place '+j);
      trace.push({expr,prev,carry,out});prev=carry;
    }
    const col=j=>j<dec?'十分位':place(j-dec);
    add(id,input+' 的数位变化',question+' 点一列或拖动步骤，沿竖式从右向左查。',[R('核对到第',1,count,focus,'列')],k=>{
      const j=k-1,w=Math.min(52,236/count),left=180-count*w/2+12,X=i=>left+(count-i-.5)*w;
      const {expr,prev,carry,out}=trace[j];
      const lines=values.length,base=lines===3?28:42,dy=lines===3?27:36;
      const art=frame(11,6,338,142)+r(count,i=>{
        const x=X(i),active=i===j;
        let tiles=b(x-w/2+2,11,w-4,104,active?ivory:i<j?mint:paper,5,active?ochre:'#c9ded9',active?2:1);
        for(let m=0;m<lines;m++){
          const y=base+dy*m,n=values[m],present=i<String(n).length;
          if(present)tiles+=t(x,y+2,dig(n,i),active?ochre:ink,20);
          if(i===dec&&i)tiles+=d(x+w/2,y,2.4,ink);
        }
        if(i<k){
          tiles+=t(x,107,i===0||i<String(total).length?dig(total,i):'0',jade,20);
          if(i===dec&&i)tiles+=d(x+w/2,105,2.4,jade);
        }
        return tap(0,i+1,tiles);
      })+t(left-18,base+dy*(lines-1),op,ink,20)+l(left-29,88,left+w*count,88,ink,1.7)+
       txt(180,138,col(j)+'　'+expr,314,blue,16);
      return [art+rail(0,k,1,count),col(j)+'写 '+out+'。'+(prev<0?'已给右边退去一个单位。':prev?'先接上右边进来的 '+prev+'。':'')+
        (carry<0?'这一列还要向左退一当十。':carry?'向左一位进 '+carry+'。':k===count?'各列核对完毕。':'本列不用再向左进退。'),
        why+' '+input+'＝'+answer+'。'];
    });
  };
  columns('math.pep1b-carry-mark',[48,25],'＋',1,'个位相加满十时，13 应该分开写在哪里？','8＋5＝13，个位写 3，十位接收 1。');
  columns('math.pep1b-borrowed-ten',[53,8],'−',1,'53 的个位不够减，十位给出一捆后还剩几捆？','个位用 13 减 8，原来的 5 个十少 1 个，剩 4 个十。');
  columns('math.pep1b-fix-borrow',[40,26],'−',2,'40−26 的个位是 4，为什么十位不能写 2？','十位借给个位一个十，4−2 还要减 1，十位写 1。');
  columns('math.integer-carry-borrow',[243,126],'−',1,'书签发出 126 张时，个位的 3 要怎样变？','先退一个十，个位有 13 个一，再减 6。');
  columns('math.column-addition-carry-cascades',[196,27],'＋',2,'十位要把哪三个数加在一起？','个位进来的 1 也要加到十位，9＋2＋1＝12。');
  columns('math.bnu-two-lower-carry-column',[87,264],'＋',1,'展览两类照片合计多少张？','个位和十位连续进位。合计 351 张。');
  columns('math.bnu-two-lower-regroup-zero',[402,75],'−',1,'402 张记录卡中拿出 75 张。十位是 0，退位要经过哪里？','一个百换十个十，先给个位一个十，余下九个十再减七个十。');
  columns('math.sh54-2a-subtract-tens-after-exchange',[64,28],'−',2,'个位算完 14−8，十位还要扣掉什么？','十位先给出一个十，余下 5 个十，再减 2 个十。');
  columns('math.sh54-2b-carry-through-four-nines',[9999,1],'＋',1,'四个 9 同时跨过计数单位的边界，会多出哪一位？','四次连续满十，最后进到万位。');
  columns('math.one-decimal-add-subtract-regroup-tenths',[28,17],'＋',1,'让两个小数点对齐，先算十分位。','15 个十分之一换成 1 个一和 5 个十分之一。',1);
  columns('math.carry-through-an-interior-zero-when-multiplying-by-one-digit',[208,3],'×',2,'十位是 0，积的十位也应该写 0 吗？','0×3 之后还须加上个位进来的 2。');
  columns('math.pep3a-carry-tens',[17,2],'×',1,'个位 7×2 所得 14 里有几个十？','14 中有 1 个十，个位写 4，向十位进 1。');
  columns('math.bnu-three-lower-ones-carry',[18,3],'×',1,'三架书各贴十八枚标签。先算个位，要进几？','8×3＝24，包含 2 个十。');
  columns('math.sh54-3a-carry-through-two-columns',[38,6],'×',2,'个位写 8 进 4，十位接着怎么算？','十位算 3×6＋4＝22，满十再进到百位。');
  columns('math.sh54-3a-trace-a-missing-or-repeated-carry',[24,5],'×',2,'有人把积写成 100。核对十位少加了什么。','个位进 2 后，十位是 2×5＋2＝12。');
  columns('math.seat-count-fixed-or-temporary',[70000,30000],'＋',5,'体育场的固定座和临时座合计多少？','7 个万和 3 个万合成 10 个万，也就是 1 个十万。');
  columns('math.pep3a-product-map',[120,3],'×',1,'档案柜每格收 120 份，三格共收多少份？','先确认个位的 0，再核对十位 2 和百位 1 各乘 3。');
  columns('math.sh54-3a-carry-hundreds-into-thousands',[324,4],'×',3,'百位上的 3 乘 4 是 12 个百，怎样写？','12 个百是 1 个千和 2 个百。');
  columns('math.internal-zero-receives-carry',[206,4],'×',2,'206 乘 4，积的十位为什么不为零？','6×4 得 24，2 个十要加进十位。');
  columns('math.choose-a-written-or-mental-strategy-by-visible-number-structure',[47,20],'＋',2,'47 加上两个整十，哪一位没有变化？','只增加两个十，个位仍为 7。');
  columns('math.pep1b-units',[58,3],'−',1,'58 张纸拿走 3 张，动到十位了吗？','个位 8 减 3 足够，不需要拆十。');
  columns('math.pep1b-borrow-mental',[42,7],'−',1,'把 42 拆成 30 和 12，先从 12 拿走 7。','12−7＝5，留下的 30 和 5 合起来是 35。');
  columns('math.pep1b-align-digit',[42,5],'＋',1,'把 5 对齐到 42 的哪个数字下？','5 个一和 2 个一在同一栏。');
  columns('math.addition-regroup-ten',[48,17],'＋',1,'把 48 根小棒和 17 根合起来，散棒能再扎几捆？','8＋7＝15，十根新扎一捆，另外留下五根。');
  columns('math.subtraction-borrow-across-empty-tens',[402,7],'−',2,'402 的十位原是 0，借给个位一个十后还剩几个十？','把一个百换十个十，给个位一个，留下九个十。');
  columns('math.place-value-alignment-in-integer-columns',[304,28],'＋',1,'28 的 8 应和 304 的哪一个数字对齐？','8 和 4 都在个位。');
  columns('math.locate-the-first-inconsistent-step-in-a-three-column-calculation',[268,357],'＋',2,'十位只写了 6＋5 的个位数，第一处漏记在哪里？','个位 8＋7 进来的 1 被漏掉，十位要算 6＋5＋1。');
  columns('math.sh54-2a-subtract-ones-or-tens',[58,3],'−',2,'比较 58 和拿走 3 后的结果，哪个数字变了？','十位仍为 5，只有个位由 8 变成 5。');
  columns('math.sh54-2a-subtract-parts-and-recombine',[76,34],'−',2,'个位算完 6−4，十位的 7 和 3 表示什么？','7 个十减去 3 个十得到 4 个十。');
  columns('math.cross-one-hundred-by-counting-tens',[70,50],'＋',2,'7＋5 的结果 12 在竖式里是几个什么单位？','12 个十要换成 1 个百和 2 个十。');
  columns('math.count-trailing-zeros-in-an-integer-product-by-testing-the-nonzero-parts',[240,7],'×',2,'七箱配件每箱 240 个，先数一数共有几个十。','24 个十乘 7 得 168 个十，共 1680 个。');
  columns('math.bnu-three-lower-zeros-place',[102,4],'×',2,'连续四场活动每场 102 人次。结果的十位为什么是 0？','个位没有向十位进位，十位也是零。');
  columns('math.bnu-three-lower-zero-tail',[140,3],'×',2,'每遍有 140 拍，三遍共有多少拍？这里只统计数量。','14 个十乘 3 得 42 个十。');
  columns('math.bnu-three-upper-add-three-carry',[129,257,318],'＋',1,'三栏藏书合计时，个位要向十位进几？','9＋7＋8＝24，个位写 4，向十位进 2。');
  columns('math.sh54-3a-multiply-a-count-of-hundreds',[300,5],'×',3,'每箱 300 张卡，5 箱合计有几个百？','3 个百乘 5 得 15 个百。');
  columns('math.pep4a-split-oral',[17,4],'×',1,'每盒 17 颗球，4 盒共有多少颗？','四个十和二十八个一，合成 68。');
  const carryPairs=(id,task,list,why)=>add(id,'把个位凑成一整捆',task,[C('算式',list.map(([m,n])=>m+'＋'+n))],k=>{
    const [a,q]=list[k],m=a%10,n=q%10,v=m+n;
    return [frame(10,9,340,137)+t(180,38,m+' ＋ '+n+' ＝ '+v,ink,20)+
       grid(45,68,30,10,2,(x,y,i)=>i<v?bead(x,y,10,i<m?gold:grass):d(x,y,8,'#e5eeea'))+
       (v>=10?b(26,50,308,36,'none',6,ochre,2):'')+note(180,133,v>=10?'第一排满十，向十位进 1':'第一排不满十')+
       tabs(0,k,list.map(([m,n])=>m+'＋'+n)),'个位的 '+m+' 和 '+n+' 合起来有 '+v+' 个一。'+(v>=10?'满十进一。':'不用进位。'),why];
  });
  carryPairs('math.pep1b-group-method','点四张加法卡，只看个位能不能凑满十。',[[32,15],[41,26],[27,36],[23,14]],'27＋36 的个位相加为 13。其余三式个位相加都是 7。');
  carryPairs('math.pep1b-sort-method','26＋7 的个位满十。点四张算式卡，寻找同组的式子。',[[32,5],[34,8],[50,2],[21,7]],'34＋8 的个位 4＋8＝12，也需要向十位进 1。');
  travel('math.lattice-digit-carry','铺地锦的一格怎样放两位数？','拖动第二个乘数。观察左上角与右下角记录的数位。','第二个乘数',1,9,8,k=>{
    const n=7*k;
    return [b(31,17,118,118,sky,5,blue,2)+p('M31 17H149L31 135Z',ivory)+l(31,135,149,17,blue,2)+
      t(65,64,dig(n,1),ochre,28)+t(115,116,n%10,jade,28)+t(251,49,'7 × '+k+' ＝ '+n,ink,18)+
      note(251,83,'左上 · 十位')+note(251,116,'右下 · 个位'),
      n+' 拆成 '+dig(n,1)+' 个十和 '+n%10+' 个一。','7×8＝56，左上写 5，右下写 6。'];
  });
  add('math.calculator-swap-columns','交换同一列，和会变吗？','点 2413 和 5268 的同一数位，交换两个数字，再切换原记录查和。',[R('从右第',1,4,3,'位'),C('排列',['已经交换','原数'])],(v,k)=>{
    const a=2413,q=5268,w=v-1,move=k?0:(dig(q,w)-dig(a,w))*10**w,n=a+move,m=q-move;
    return [frame(9,9,342,138)+r(4,j=>tap(0,j+1,at(239-j*49,0,b(-21,14,42,123,j===w?ivory:sky,6)+t(0,40,dig(n,j),ink,20)+
      t(0,83,dig(m,j),ink,20)+t(0,129,dig(n+m,j),jade,20)+(j===w?note(0,61,'↕',ochre):''))))+t(56,84,'＋',ink,20)+l(47,95,286,95,ink,2)+
      rail(0,v,1,4),n+'＋'+m+'＝'+(n+m)+'。'+place(w)+(k?'保留原数字。':'的两个数字交换了位置。'),
      '百位互换变成 2213＋5468。每一列的和与进位保持不变，所以总和都是 7681。'];
  });
  const rod=(x,y)=>at(x,y,r(10,i=>b(-11+i*2.3,-28,2.1,56,i%2?'#a96729':'#e3a950',1))+b(-13,-7,26,14,teal,3,ink,1)+t(0,4,'10',paper,11));
  const stick=(x,y)=>b(x-2.5,y-14,5,28,gold,2,ochre,.7);
  const bundles=(tens,units)=>frame(9,10,217,134)+frame(232,10,118,134,ivory)+
    grid(36,47,40,5,2,(x,y,i)=>i<tens?at(x,y,rod(0,0),.75):d(x,y,2,'#cbe4d5'))+
    grid(254,45,18,5,2,(x,y,i)=>i<units?stick(x,y):d(x,y,2,warm))+
    note(117,133,tens+' 捆')+note(290,133,units+' 根散棒');
  const unitPacks=(id,tens,units,task,why)=>travel(id,'一捆十根，另有几根？',task+' 拖动散棒的根数。','散棒',0,9,units,n=>[
    bundles(tens,n),tens+' 个十和 '+n+' 个一，合起来是 '+(tens*10+n)+'。',why]);
  unitPacks('math.tens-bundle-cross-boundary-count',1,6,'桌上有一捆小棒，旁边另有六根。','10＋6＝16，一共 16 根。');
  unitPacks('math.pep1a-ten-map',1,4,'记录一捆小棒和四根散棒。','一捆是十根，加上四根就是 14 根。');
  unitPacks('math.pep1b-place-swap',4,6,'四捆小棒和六根散棒，分开记在哪两位？','4 写在十位，6 写在个位，得到 46。');
  unitPacks('math.pep1b-zero-place',8,0,'八捆小棒，旁边没有散棒。个位该写什么？','8 个十、0 个一，写作 80，个位的零不能漏。');
  unitPacks('math.sh54-1b-expanded-tens-ones',4,9,'49 可以拆成哪一个整十数加一个一位数？','49＝40＋9，整捆和散棒分开数。');
  travel('math.separate-tens-and-ones-to-explain-adding-or-subtracting-a-whole-ten','拿走整捆，散笔变了吗？','每捆十支笔，原有五捆和七支。用小棒表示笔，拖动拿走的捆数。','拿走',0,5,2,n=>[
    bundles(5-n,7),'还剩 '+(5-n)+' 捆和 7 支散笔，共 '+(57-10*n)+' 支。','拿走两捆就是拿走 20 支。57−20＝37。'],'捆');
  travel('math.pep1b-hundred','添到十捆就是一百','已有七捆，每捆十根。拖一拖还可以添几捆。','再添',0,3,1,n=>[
    bundles(7+n,0),'已有 '+(70+10*n)+' 根，离 100 根还差 '+(3-n)+' 捆。','10−7＝3，再添三捆正好是十个十。'],'捆');
  const tenbox=(a,n,h=10)=>frame(10,9,340,138)+r(10,i=>{
    const x=45+30*i;
    return b(x-13,42,26,48,ivory,5,ochre,.8)+(i<a+n?bead(x,66,10,i<a?grass:gold):'');
  })+t(180,124,a+' ＋ '+n+' ＝ '+(a+n),ink,18);
  const makeTen=(id,n,start,task,why)=>travel(id,'还差几个才满十？',task+' 绿珠是原有的，黄珠是新添的。','再放',0,10-n,start,v=>[
    tenbox(n,v),'盒子还有 '+(10-n-v)+' 个空位。',why]);
  makeTen('math.pep1a-ten-part',6,2,'小东放六颗，试着正好把盒子填满。','10−6＝4，需要再放四颗。');
  makeTen('math.pep1a-ten-inverse',7,3,'从 7＋3＝10 出发，把三颗黄珠留下，还能看到几颗绿珠？','从 10 中拿去 7 颗绿珠，留下的就是 3 颗黄珠。');
  makeTen('math.pep1a-next-ten',9,0,'已经放好九颗棋子，还能放下几颗？','9＋1＝10，刚好满盒。');
  steps('math.pep1a-ten-bundle','装成一包，笔会变少吗？','用小棒代表十支笔，切换装包前后。',['装包前','装包后'],k=>[
    bundles(k?1:0,k?0:10),k?'装成一整包，仍是十支。':'散放的十支笔，五支一行。','把 10 个一看成 1 个十，数量没有改变。']);
  steps('math.pep1b-roll-hundred','九捆九根，再添一根','一捆有十根，按顺序点看添一根和扎一捆。',['原有','添一根','扎成捆'],k=>[
    bundles(k===2?10:9,[9,10,0][k]),['九捆九根是 99。','散棒满了十根。','现在一共有十捆。'][k],'九捆加上新的一捆是十捆，就是 100 根。']);
  steps('math.pep1b-regroup','十四颗散纽扣能新装几袋？','每袋装十颗，原有三整袋。选择装袋前后的记录。',['装袋前','装袋后'],k=>[
    frame(9,9,342,138)+r(k?4:3,i=>at(43+i*45,67,b(-18,-22,36,48,sky,11,blue,1.4)+l(-12,-24,12,-24,blue,4)+t(0,6,'10',ink,16)))+
    grid(213,41,24,5,3,(x,y,j)=>j<(k?4:14)?bead(x,y,9,gold):'')+note(180,133,k?'四整袋和四颗散纽扣':'三整袋和十四颗散纽扣'),
    '总数都是 44 颗。'+(k?'现在有四个整袋。':'散纽扣中还有十颗可以装一袋。'),'14＝10＋4。新装一袋，加原来的三袋，共四袋。']);
  const split13=(id,take,tensFirst,task,why)=>travel(id,'十三颗棋子，从哪边拿？',task+' 拖动拿走的总数，虚圈表示拿走的位置。','拿走',0,take,Math.min(take,3),v=>{
    const left=tensFirst?v:Math.max(0,v-3),right=tensFirst?0:Math.min(v,3);
    return [frame(10,10,214,134,mint)+frame(232,10,118,134,ivory)+
      grid(43,45,37,5,2,(x,y,j)=>j<10-left?bead(x,y,13,grass):d(x,y,13,'none',jade,1.4))+
      r(3,i=>i<3-right?bead(259+i*32,66,12):d(259+i*32,66,12,'none',ochre,1.4))+
      note(117,128,'十颗里拿走 '+left)+' '+note(291,128,'另拿 '+right),
      '已拿走 '+v+' 颗，剩 '+(13-v)+' 颗。还要拿 '+(take-v)+' 颗。',why];
  },'颗');
  split13('math.mental-subtract-bridge-through-ten',5,false,'13−5，先把外面三颗拿完，看还需从十颗里拿走多少。','先拿走 3 颗剩 10，再拿 2 颗，得到 8。');
  split13('math.subtract-from-a-bundle-of-ten-before-recombining-the-extra-ones',7,true,'13−7，先从左边十颗里拿七颗，右边三颗不动。','10−7＝3，剩下的 3 颗和外面 3 颗合起来有 6 颗。');
  split13('math.pep1b-break-ten',6,false,'一袋十颗，袋外三颗。要拿六颗，先从袋外拿。','袋外只有 3 颗，再拿 6−3＝3 颗才能拿够。');
  steps('math.pep1a-swap-large','两组小球交换位置','黄色三颗，绿色九颗。点一下交换两组的位置。',['先放三颗','先放九颗'],k=>[
    frame(9,10,342,136)+r(12,i=>bead(37+26*i,58,11,(k?i>=9:i<3)?gold:grass))+t(180,118,k?'9 ＋ 3 ＝ 12':'3 ＋ 9 ＝ 12',ink,20),
    k?'把 9 写在前面，3 写在后面。':'原来先数 3，再数 9。','交换两个加数的位置，数量不变，3＋9＝9＋3。']);
  travel('math.pep1b-cross-ten','从三十六添到四十','三整捆和六根散棒。拖动新增根数，看看散棒何时能扎成一捆。','新增',0,4,2,v=>[
    bundles(3,6+v),'现在有 '+(36+v)+' 根，距 40 根还差 '+(4-v)+' 根。','个位的 6 要添 4 才满十，36＋4＝40。']);
  travel('math.pep1b-related-fact','借助 13−6 计算 43−6','每添一整捆，观察被减数和结果各增加多少。','另添',0,3,3,v=>[
    bundles(v,7),13+v*10+'−6＝'+(7+v*10)+'。图中是减完后的数量。','43 可以看作 30＋13。13−6＝7，所以 43−6＝30＋7＝37。'],'捆');
  travel('math.keep-one-bundle-while-changing-loose-blocks','十块一条，再添几块？','原来有十块一整条，旁边有四块。拖动新放的散块数。','新放',0,6,3,v=>[
    frame(9,10,342,136)+grid(40,36,31,10,2,(x,y,i)=>b(x-14,y-14,29,29,i<10?jade:i<14?blue:i<14+v?gold:sky,3))+
    t(180,124,'10 ＋ 4 ＋ '+v+' ＝ '+(14+v),ink,17),'一整条外面另有 '+(4+v)+' 块。','10＋4＋3＝17，共 17 块。']);
  travel('math.list-all-place-value-displays-for-a-fixed-handful-of-counters','两个圆片可以摆出几个数？','两颗圆片都要用完。把一颗从个位移到十位，看看增加了多少。','十位放',0,2,1,v=>[
    pairs(2,j=>frame(-76,10,152,132,j?sky:mint)+t(0,37,j?'个位':'十位',ink,16)+
    r(j?2-v:v,i=>bead(-20+40*i,76,16,j?gold:grass))+note(0,126,j?(2-v)+' 个一':v+' 个十')),
    '十位 '+v+' 颗，个位 '+(2-v)+' 颗，表示 '+(9*v+2)+'。','十位可以放 0、1、2 颗，依次表示 2、11、20。'],'颗');
  const hundreds=(id,n,title,task,why)=>travel(id,title,task,'涂色',0,100,n,v=>[
    frame(12,7,143,140)+grid(23,17,13.3,10,10,(x,y,i)=>b(x,y,11,11,i<v?(i<Math.floor(v/10)*10?jade:orange):'#e4eeeb',2))+
    t(249,51,Math.floor(v/10)+' 个十',jade,18)+t(249,86,v%10+' 个一',coral,18)+t(249,125,'共 '+v+' 格',ink,19),
    '涂满 '+Math.floor(v/10)+' 行，又涂 '+v%10+' 格。',why],'格');
  hundreds('math.sh54-1b-hundred-grid-count',35,'涂满的行表示几个十？','百格图每行十格。拖动格数，观察整行与散格怎样变化。','三行是三十格，再加五格共 35 格。');
  const track=(id,title,task,origin,stepNum,count,focus,proof,unit='',shorten=1,suffix='')=>travel(id,title,task+' 起点是第 0 步。','走到第',0,count,focus,v=>{
    const q=fmt(origin+stepNum*v,6),delta=280/count,x=40+delta*v;
    return [frame(9,10,342,135)+l(40,85,320,85,ink,2)+l(40,85,x,85,jade,5)+
      r(count+1,i=>tap(0,i,d(40+i*delta,85,Math.max(11,Math.min(18,delta*.45)),'transparent')+d(40+i*delta,85,i===v?7:4,i===v?gold:mint,ink,1.3)+
      ((count<7||i%2===0||i===count)?txt(40+delta*i,118,fmt((origin+i*stepNum)/shorten),Math.min(57,delta*(count<7?1:1.85)),ink,13):'')))+
      tag(180,34,'第 '+v+' 步　'+fmt(q/shorten)+suffix+unit,ink,217)+arrow([x,54],[x,72]),
      '现在是 '+q+unit+'。每走一步增加 '+stepNum+unit+'。',proof];
  },'步');
  track('math.pep1b-skip-five','五个五个往后数','从 40 起，拖到 55 再多走一步。',40,5,6,3,'55 再加 5 就是 60。');
  track('math.pep1b-near-ten','三十和四十之间','数线上每格是一。先找到 36，再到 40。',30,1,10,6,'36 离 30 有 6 格，离 40 还有 40−36＝4 格。');
  track('math.pep1b-neighbours','排队号码前一个是谁？','点 70 左边相邻的小圆点。',67,1,6,3,'号码逐个增加，70 的前一个号码是 69。','号');
  track('math.sh54-1b-bounding-tens','六十四夹在哪两个整十数之间？','起点和终点都是整十数，点一点 64 两边的数。',60,1,10,4,'64 比 60 多 4，比 70 少 6。');
  track('math.integer-scale-ten-to-next-unit','十张百卡合一组','每张卡代表 100 个，拖到第十张卡。',0,100,10,9,'10 个百换成 1 个千，共 1000 个。','个');
  track('math.pep2b-bridge-ten','跨过整千，十位怎样变？','从 2980 出发，每次加 10。',2980,10,4,1,'2990 加 10，十位与百位连续进位，得到 3000。');
  track('math.pep2b-counter-pattern','第三次加完，计数器显示什么？','起始显示 2980，拖动加十的次数。',2980,10,5,3,'经过 2990、3000、3010，第三次是 3010。');
  track('math.bnu-two-lower-tab-count','给照片接着编号','从第 299 号往后再编两个号码。',299,1,4,2,'299 后面是 300、301，第二个新号码是 301。','号');
  track('math.sh54-2b-bracket-by-neighboring-tens','找出落在 430 与 440 之间的数','尝试把题中的 437 放在数线上，比较它和两个端点。',430,1,10,7,'430＜437＜440。其余选项 429、403 比 430 小，441 比 440 大。');
  track('math.count-ten-millions-into-hundred-million','一千万一千万地数','图中每格表示一千万。横轴以千万为单位，从零数到一亿。',0,10000000,10,8,'一亿是十个一千万，要走 10 步。','',10000000,'千万');
  track('math.pep4a-ten-wan','十个一万合成多少万？','横轴单位为万。每次增加 1 万。',0,10000,10,10,'十个一万是 10 万，也就是 100000。','',10000,'万');
  track('math.pep4a-big-units','十个亿怎样记？','横轴以亿为单位，每一步是一个亿。',0,100000000,10,10,'十个一亿是十亿，即 1000000000。','',100000000,'亿');
  track('math.jj4a-bn-ten-trade','从六亿走到七亿','横轴以千万为单位，每步加一千万。',600000000,10000000,10,5,'七亿与六亿相差一亿，分成 10 个一千万。','',10000000,'千万');
  track('math.ten-thousand-whole-laps','环线里程和圈数怎样对应？','模型车每圈行驶 40000 米，看走几圈正好达到 120000 米。',0,40000,5,3,'120000÷40000＝3，正好三整圈。','米');
  travel('math.sh54-1b-quantity-representations','盘里的桃和数线怎样对应？','每盘十个，已有两盘。拖动散桃个数，比较数位与数线。','散桃',0,9,7,v=>[
    frame(9,8,342,138)+r(2,i=>b(28+93*i,21,88,39,mint,10,jade,1)+grid(40+93*i,33,15,5,2,(x,y)=>bead(x,y,6,gold)))+
    grid(230,33,19,5,2,(x,y,i)=>i<v?bead(x,y,6,orange):'')+l(34,96,324,96,ink,2)+
    r(11,i=>d(34+29*i,96,i===v?8:3,i===v?gold:jade,ink,1.2)+note(34+29*i,126,20+i)),
    '两盘加 '+v+' 个，数线上落在 '+(20+v)+'。','2 个十加 7 个一合成 27，数线上从 20 向右走 7 格。']);
  steps('math.mental-round-ten-compensate-add-subtract','多减了一本，怎样还原？','看图书角借书记录。先假设借出十本，再改成九本。',['原有','先减十','补回一'],k=>[
    frame(10,10,340,135)+r(46,j=>b(34+12.7*(j%23),33+37*Math.floor(j/23),10,27,j<36?jade:j<([46,36,37][k])?gold:sky,2))+
      t(180,126,['46 本','46 − 10 ＝ 36','36 ＋ 1 ＝ 37'][k],ink,17),
    ['原来有 46 本书。','按 10 本减，多减了 1 本。','补回 1 本，正好只减掉 9 本。'][k],'46−9＝46−10＋1＝37。']);
  travel('math.reverse-two-place-value-copy-errors-in-an-addition-total','十位抄错，和相差多少？','原来十位写 3，其他数位都保持不动。拖动抄写后的十位数字。','抄成',0,9,8,v=>[
    frame(9,9,342,137)+r(2,i=>note(53,48+i*52,i?'抄写':'原数')+r(i?v:3,j=>at(92+28*j,43+i*52,rod(0,0),.65)))+
      note(180,137,'每捆代表一个十'),v===3?'两次数字相同。':'抄写后的和比原来'+(v>3?'多':'少')+Math.abs(v-3)*10+'。','十位的 3 抄成 8，多了 5 个十，所以和大了 50。']);
  travel('math.pep2b-group-stars','每片点阵有几排？','每排 100 个点，每片 10 排。图中一条细线代表一整排，拖动片数。','片数',1,5,4,v=>[
    frame(9,8,342,138)+r(v,j=>at(180+59*(j-(v-1)/2),60,b(-25,-42,50,84,sky,4,blue,1)+r(10,i=>l(-18,-35+i*7.6,18,-35+i*7.6,jade,3))))+
    t(180,133,'100 × 10 × '+v+' ＝ '+1000*v,ink,17),'一片 1000 个点，'+v+' 片有 '+1000*v+' 个点。','4 片是 40 排，共 4000 个点。']);
  travel('math.bnu-two-upper-nine-near','每排最后一格空出来','纯计数图，每排十格，最后一格休止。拖动排数，数出空格。','排数',1,5,4,v=>[
    frame(9,9,342,138)+grid(46,22,29.5,10,v,(x,y,i)=>b(x,y-(i/10|0)*8,24,16,i%10===9?ivory:jade,3,i%10===9?ochre:jade,1))+
    note(180,139,'空格表示休止'),v+' 排共有 '+10*v+' 格，实际记 '+9*v+' 次，少 '+v+' 次。','每排休止一次，四排一共少 4 次。']);
  travel('math.sh54-2b-regroup-hundreds-as-tens','260 里一共有几个十？','图中一枚圆片代表一个十，每十枚排成一行。拖动十的个数。','十的个数',1,30,26,v=>[
    frame(9,9,342,137)+grid(42,29,30,10,3,(x,y,j)=>j<v?bead(x,y,10,j<20?grass:gold):d(x,y,8,sky))+
      t(180,132,v+' 个十 ＝ '+v*10,ink,17),'十位上的数字是 '+v%10+'，整个数里有 '+v+' 个十。','260＝200＋60，20 个十加 6 个十，共 26 个十。']);
  const diskMove=(id,n,slot,to,task,why)=>steps(id,'移动一颗，读数怎样变？',task,['原来','移动后'],v=>{
    const delta=(to===null?0:10**to)-10**slot,m=n+delta*v;
    return [digitRack(m,slot,3,null,true)+t(180,146,m,ink,19),
      v?'读数由 '+n+' 变为 '+m+'，减少了 '+(-delta)+'。':'原来是 '+n+'，先找出'+place(slot)+'。',why];
  });
  diskMove('math.sh54-2b-remove-one-place-value-counter',750,1,null,'从 750 的十位拿走一颗珠，看看哪一栏变化。','十位一颗是 10，750−10＝740。');
  diskMove('math.sh54-2b-move-one-place-value-counter',351,2,1,'把 351 百位的一颗移到十位。圆片总数不变，读数呢？','拿走一个百，再添一个十，351−100＋10＝261。');

  const rel=(a,q)=>a===q?'＝':a<q?'＜':'＞';
  const orderedCards=(id,cards,task,criterion,why)=>add(id,'把卡片放到数线上',task,[C('卡片',cards.map(String))],k=>{
    const v=cards[k],x=n=>42+n*(276/Math.max(...cards)),[lo,hi]=criterion;
    return [frame(9,8,342,139)+l(42,87,318,87,ink,2)+
      r(Math.max(...cards)+1,i=>d(x(i),87,4,i>lo&&i<hi?gold:paper,ink,1.2)+note(x(i),122,i))+
      r(cards.length,i=>tap(0,i,chip(x(cards[i]),38,42,cards[i],i===k)))+arrow([x(v),56],[x(v),78])+rows(cards.map(String),k),
      v+' '+rel(v,lo)+' '+lo+(hi===Infinity?'。':'，'+v+' '+rel(v,hi)+' '+hi+'。'),why];
  });
  orderedCards('math.integer-between-two-known-bounds',[2,4,8],'点一张卡，看看它是不是在 3 和 7 之间。',[3,7],'2 在 3 的左边，8 在 7 的右边，只有 4 大于 3 且小于 7。');
  orderedCards('math.pep1a-bounded-card',[0,1,2,3],'比 2 大的数在 2 的哪一边？',[2,Infinity],'3 在 2 的右边。2 本身不比 2 大。');
  const compare=(id,n,m,task,why)=>{
    const len=String(n).length,rank=Array.from(String(n)).findIndex((a,i)=>a!==String(m)[i]);
    add(id,'从高位查到第一处不同',task+' 从左到右点数字栏，对比上下两行。',[R('从左第',1,len,1,'列')],v=>{
      const index=v-1,a=dig(n,len-v),q=dig(m,len-v),done=index>=rank,w=Math.min(82,290/len);
      return [frame(9,8,342,139)+r(len,i=>tap(0,i+1,at(180+(i-(len-1)/2)*w,0,
        b(-w/2+2,15,w-4,90,i===index?ivory:i<v?mint:sky,5,i===rank&&done?ochre:paper,2)+
        t(0,40,String(n)[i],ink,20)+t(0,91,String(m)[i],ink,20)+(i<v?t(0,66,rel(+String(n)[i],+String(m)[i]),jade,14):''))))+
        txt(180,134,done?n+' '+rel(n,m)+' '+m:'高位相同，继续向右',310,ink,16)+rail(0,v,1,len),
        '当前是'+place(len-v)+'，'+a+' '+rel(a,q)+' '+q+'。'+(done?'第一处不同在'+place(len-rank-1)+'。':'已查各位都相同。'),why];
    });
  };
  compare('math.sh54-1b-compare-digit-order',38,42,'为什么 38 的个位更大，却排在 42 前面？','十位上 3 小于 4，所以 38＜42，不需要再比个位。');
  compare('math.compare-multidigit-leading',405,389,'405 的十位是零，能先比十位吗？','两数都有三位，百位 4 大于 3，405 更大。');
  compare('math.jj4a-bn-growth-check',3089500,3090200,'两次人口记录先在哪一位分出大小？','百万位和十万位相同，万位上 8 小于 9，所以 3089500＜3090200。');
  const arrange=(id,digits,maximize,task,why)=>{
    const cards=digits.split('').map(Number);
    const permutations=(a,prefix='')=>a.length?[...new Set(a)].flatMap(v=>permutations(a.filter((q,i)=>i!==a.indexOf(v)),prefix+v)):[prefix];
    const valid=permutations(cards).filter(s=>s[0]!=='0').map(Number).sort((a,b)=>a-b);
    add(id,'用完数字卡，比较不同排列',task+' 图中按从小到大列出所有首位非零的不同结果。拖动选择排列。',[R('第',1,valid.length,Math.ceil(valid.length/2),'种')],v=>{
      const n=valid[v-1],digits=String(n),gap=286/valid.length;
      return [pairs(cards.length,i=>b(-28,13,56,60,i===0?ivory:sky,8,ink,1.2)+t(0,53,digits[i],ink,26))+
        r(valid.length,i=>b(37+gap*i,86,gap*.85,18,i===v-1?ochre:teal,2))+note(180,134,'共 '+valid.length+' 种 · 第 '+v+' 种')+rail(0,v,1,valid.length),
        '从小到大第 '+v+' 种是 '+n+'。'+(v===1?'这是最小值。':v===valid.length?'这是最大值。':''),
        why+' '+(maximize?'最大':'最小')+'的数是 '+(maximize?valid.at(-1):valid[0])+'。'];
    });
  };
  arrange('math.arrange-given-digits-to-make-the-largest-or-smallest-legal-whole-number','4038',true,'4、0、3、8 各用一次，能摆出的最大四位数是多少？','最高位先选 8，再从大到小放 4、3、0。');
  arrange('math.zero-card-smallest-leading','00257',false,'用 0、0、2、5、7 摆出尽量小的五位数。','首位先选最小非零数字 2，余下各位从小到大排。');
  const ranked=(id,task,labels,vals,unit,why)=>add(id,'排一排，找出最高和最低',task,[C('选择',labels)],k=>{
    const max=Math.max(...vals),sorted=vals.slice().sort((a,b)=>a-b);
    return [pairs(vals.length,i=>{
      const h=87*vals[i]/max;
      return tap(0,i,b(-34,110-h,68,h,i===k?jade:sky,5,teal,1.2)+note(0,103-h,vals[i])+note(0,135,labels[i]));
    })+rows(labels,k),labels[k]+'的数是 '+vals[k]+unit+'，从小到大排第 '+(sorted.indexOf(vals[k])+1)+'。',why];
  });
  ranked('math.bnu-two-lower-height-order','四座山的模型中哪座标出的海拔最高？柱高从零开始。',['甲山','乙山','丙山','丁山'],[975,1328,1382,1298],'米','先看位数再从高位逐位比较。1382 米最高，十位上 8 大于 1328 的 2。');
  ranked('math.jj4a-bn-sort-register','点三座书库的藏书量。甲乙丙按从小到大是什么顺序？',['甲库','乙库','丙库'],[405090,99500,405009],'册','乙最少，丙和甲只在较低位分出高下，99500＜405009＜405090。');
  const boxes=(id,pattern,index,task,start,calc,target,why)=>travel(id,pattern,task+' 拖动方框内的数字，比较左边结果和右边界值。','框内数字',0,9,start,v=>{
    const [expr,val]=calc(v),limits=[...Array.from({length:10},(_,i)=>calc(i)[1]),target],lo=Math.min(...limits),hi=Math.max(...limits),x=q=>42+276*(q-lo)/(hi-lo);
    return [frame(9,8,342,139)+txt(180,42,expr+' ＝ '+val,312,ink,20)+l(42,92,318,92,ink,2)+r(10,i=>tap(0,i,d(x(calc(i)[1]),92,11,'transparent')+d(x(calc(i)[1]),92,i===v?8:4,i===v?gold:sky,ink,1.3)))+
      l(x(target),69,x(target),112,coral,2.5)+note(x(target),133,target,coral),val+' '+rel(val,target)+' '+target+'。'+(index?'方框的位置是'+index+'。':''),why];
  });
  boxes('math.pep2b-comparison-box','34□2 ＜ 3432','十位','哪几个数字能让左边严格小于右边？',3,v=>['3402＋'+10*v,3402+10*v],3432,'前两位相同，个位也一样。十位可以是 0、1、2，填 3 只能相等。');
  boxes('math.pep1b-missing-digit','5□ − 23 ＝ 34','个位','固定被减数的十位，寻找差为 34 的情形。',5,v=>[(50+v)+'−23',27+v],34,'用 34＋23＝57 逆推，方框里填 7。');
  boxes('math.product-digit-boundary','4□ × 22 的位数分界','个位','三位数必须小于 1000，比较 45 和 46 的积。',5,v=>[(40+v)+'×22',(40+v)*22],1000,'45×22＝990，46×22＝1012。保持三位数的最大个位是 5。');
  const reverse=(id,n,task,why)=>steps(id,'调换数字的位置',task,['原数','首尾交换'],v=>{
    const a=String(n),m=+Array.from(a).reverse().join(''),changed=String(v?m:n);
    return [pairs(a.length,i=>b(-42,13,84,79,i===1&&a.length===3?paper:i===(v?a.length-1:0)?ivory:mint,8,ink,1.2)+
      t(0,39,place(a.length-1-i),ink,13)+t(0,76,changed[i],jade,25))+txt(180,132,changed+' ＝ '+Array.from(changed,(d,i)=>+d*10**(a.length-1-i)).join(' ＋ '),310,ink,16),
      '当前是 '+changed+'。两次排列相差 '+Math.abs(n-m)+'。',why];
  });
  reverse('math.pep1b-swap-cards',38,'把 3 和 8 各用一次。交换十位和个位，会读出几个数？','十位只能选 3 或 8，分别得到 38、83，共两个不同的数。');
  reverse('math.sh54-2a-reverse-two-digit-cards',35,'3 和 5 排出的两个数，把较大的减去较小的。','53−35＝18。');
  reverse('math.recover-swapped-digits-from-a-difference',73,'交换 73 的十位与个位，比较两个数的大小。','73−37＝9×(7−3)＝36。');
  reverse('math.compare-two-digit-reversals-by-the-sign-of-a-difference',85,'把 85 的十位和个位交换，原数减新数是正还是负？','85−58＝9×(8−5)＝27，差为正，原数更大。');
  reverse('math.bnu-seven-upper-swap',642,'交换 642 的首尾数字，观察十位是否改变。','642−246＝99×(6−2)＝396，十位相消。');
  travel('math.three-digit-weighted-sum-bound','整百数除以各位数字之和','从 600 开始改变百位数字，比较每次的商。','百位',1,9,6,v=>[
    digitRack(100*v,2,3,null,true)+t(180,145,100*v+' ÷ ('+v+'＋0＋0) ＝ 100',ink,16),
    '数字和是 '+v+'，原数是它的 100 倍。','600÷(6＋0＋0)＝100。同理，非零整百的三位数都满足这个关系。']);
  steps('math.large-target-equal-distance','离十万同样远的两个数','比较三组记录。左右两条线用同一长度表示相同的差。',['第一组','第二组','第三组'],v=>{
    const a=v===1?1000:100,q=v===2?1000:100;
    return [frame(10,9,340,137)+tag(180,32,'100000',ink,126)+l(180,50,180,128,ink,2)+
      b(180-.14*a,76,.14*a,21,blue,3)+b(180,76,.14*q,21,jade,3)+note(88,66,100000-a)+note(272,66,100000+q)+
      note(88,127,'少 '+a,blue)+note(272,127,'多 '+q,jade),
      a===q?'两数都离 100000 相差 100。':'两边的差不同。'+(a<q?'左边':'右边')+'更近。','99900 和 100100 与十万的差都是 100。若另有限定至少十万，只有后者满足。'];
  });
  steps('math.compare-additive-counting-marks-with-decimal-place-value','加法记数和位置记数有什么差别？','按规则甲，三角记十，竖线记一。移动三角记号。',['左边','中间','右边'],v=>[
    pairs(3,i=>b(-42,14,84,95,v===i?ivory:sky,8)+t(0,57,v===i?'△':'｜',v===i?ochre:blue,30)+note(0,91,v===i?10:1))+
    t(180,138,[0,1,2].map(i=>i===v?10:1).join(' ＋ ')+' ＝ 12',ink,16),
    '三张卡片的值相加都是 12。','｜△｜和△｜｜都表示 12。按这种规则，符号自身的值不随位置改变。']);
  const decimalShift=(id,num,places,task,why)=>travel(id,'改变计数单位，看数值怎样变',task+' 拖动向左移动的位数，绿色数字保持先后次序。','左移',0,places,1,v=>{
    const n=fmt(num*10**v,5),display=n.toFixed(Math.max(0,(String(num).split('.')[1]||'').length-v));
    const parts=display.split('.'),whole=parts[0],dec=parts[1]||'',digittext=whole+dec,w=39,start=180-w*(digittext.length-1)/2;
    return [frame(9,8,342,140)+r(digittext.length,i=>b(start+i*w-17,27,34,57,mint,5)+t(start+i*w,65,digittext[i],jade,22))+
      (dec?d(start+(whole.length-.5)*w,74,3.2,coral):'')+txt(180,126,num+' × '+10**v+' ＝ '+n,316,ink,17),
      '每位的计数单位变为原来的 '+10**v+' 倍，数值是 '+n+'。',why];
  },'位');
  decimalShift('math.scale-decimal-by-ten-using-place-value-units',.306,3,'把 0.306 中每一位的计数单位都放大十倍。','0.306×10＝3.06，原来十分位的 3 来到个位。');
  decimalShift('math.ten-thousand-description',1.6,4,'1.6 万张换成张，一万是十的四次方。','1.6×10000＝16000，统计卡记录的是 16000 张。');
  track('math.bnu-two-upper-equal-hops','每次向右跳四格','每个大刻度相差四格。青蛙从零出发，点到第五步。',0,4,6,5,'4×5＝20，落在 20 处。');
  track('math.bnu-two-upper-two-five','跳到第十格要几次？','从零出发，每次跳两格。点到数字 10。',0,2,6,5,'10÷2＝5，青蛙一共跳 5 次。');
  track('math.pep4b-sequence','下一项也多 0.15 吗？','拖动记录，1.13 是起点，后面每一步增加同样的数。',1.13,.15,4,3,'1.58＋0.15＝1.73，第一项是起点，走四步到第五项。');

  // In each division frame the amount still to share, the share and
  // the leftover are expressed in the same unit. No intermediate rounding.
  const divide=(id,n,q,task,why,start=1)=>{
    const vals=[],digits=Array.from(String(n),Number);
    let rem=0;
    digits.forEach((digit,i)=>{
      const pool=10*rem+digit,share=Math.floor(pool/q),slot=digits.length-1-i;
      if(share||vals.length||!slot)vals.push({slot,pool,share,rem:pool%q,used:q*share});
      rem=pool%q;
    });
    if(Number(vals.map(u=>u.share).join(''))!==Math.floor(n/q))throw Error(id);
    const size=vals.length;
    const art=k=>{
      const {slot,pool,share,rem,used}=vals[k-1],unit=['一','十','百','千'][slot];
      return [frame(9,9,342,139)+r(size,i=>tap(0,i+1,b(42+i*47,23,43,43,i===k-1?ivory:mint,6,i===k-1?ochre:teal,1)+
        t(63+i*47,52,i<k?vals[i].share:'?',ink,19)))+
        note(52+size*47/2-10,90,'商的'+place(slot))+txt(264,37,'分 '+pool+' 个'+unit,149,blue,15)+
        txt(264,70,share+' × '+q+' ＝ '+used,154,ink,16)+txt(264,102,'余 '+rem+' 个'+unit,152,coral,15)+
        txt(180,135,'本栏　'+pool+' ＝ '+used+' ＋ '+rem,315,ink,16),
        '商的'+place(slot)+'写 '+share+'。'+(slot?'接下来把 '+rem+' 个'+unit+' 和右边一位合起来，得到 '+vals[k].pool+' 个'+names[slot-1].replace('个','一')+'。':'余数是 '+rem+'。'),
        why+' 反查，'+Math.floor(n/q)+'×'+q+'＋'+remFinal+'＝'+n+'。'];
    };
    const remFinal=n%q;
    travel(id,n+' ÷ '+q+'，这一栏分的是什么？',task+' 拖动步骤，逐位查看分到的数与余数。','步骤',1,size,start,art);
  };
  divide('math.exchange-a-remainder-in-a-higher-place-for-ten-times-as-many-next-place-units',78,3,'先把 7 个十平均分成三份，剩下的一个十怎么办？','余下一个十和原来的 8 个一合成 18 个一，再平均分。');
  divide('math.pep3b-tens-divide',84,4,'把 84 棵树苗分四组，先分每十棵一捆的整捆，再分散苗。','每组得两整捆和一棵散苗，共 21 棵。');
  divide('math.sh54-3a-divide-a-count-of-tens',240,6,'给六个班平分 240 支笔，先分 24 个十。','每班分到 4 个十，个位没有散笔要写 0，即 40 支。');
  divide('math.division-left-tens-ones',74,3,'74 根小棒分给三人。每人先拿两整捆，下一步有多少散棒？','剩下一捆和 4 根，共 14 根散棒。每人再分 4 根，还剩 2 根。');
  divide('math.long-division-placeholder-zero-quotient',306,3,'十位没有十可以分。商的十位还要占这一栏吗？','三个百平均分，每份一个百，十位写零，个位分得两个一。',2);
  divide('math.pep3b-division-audit',375,5,'375 枚邮票每五张一页，第一位商从哪里开始写？','3 小于 5，先看 37 个十，商从十位开始，是两位数。');
  divide('math.pep3b-middle-place',624,3,'624 枚书签分三类，十位不够分怎么办？','2 个十还不够平均分一个十，十位写 0，接下去分 24 个一。',2);
  divide('math.pep3b-operation-direction',846,2,'846 的首位能平均分给两份吗？','8 个百足够分给两份，所以从百位开始。');
  divide('math.bnu-three-lower-quotient-start',480,6,'480 张照片每六张一页，4 个百不够分，先看哪两位？','先把前两位看作 48 个十来分，商是 80。');
  divide('math.jj4a-first-tens',672,21,'先看 67 个十，每份能得到几个十？','21×3＝63，21×4＝84 已超过 67。所以商的十位写 3。');
  const estimateQuotient=(id,n,q,guess,task,why,unit='')=>{
    const exact=Math.floor(n/q),max=exact+2;
    travel(id,'把试商乘回去，能分完吗？',task+' 拖动试商，把乘回的数量与总数比较。','试商',1,max,guess,v=>{
      const rest=n-v*q,x=34+290*n/(q*max),w=290/max;
      return [frame(8,9,344,138)+txt(180,35,q+' × '+v+' ＝ '+v*q,310,ink,19)+r(max,i=>b(34+i*w,57,w-2,38,i<v?i<exact?jade:orange:sky,5)+
        (i<v?txt(33+(i+.5)*w,82,q,w-4,paper,14):''))+l(x,49,x,108,ink,2.5)+note(x,131,'总数 '+n),
        rest<0?'乘回超过总数 '+(-rest)+unit+'，试商偏大。':'还剩 '+rest+unit+'。'+(rest>=q?'还够再分一组。':'不足再分一组。'),why];
    });
  };
  estimateQuotient('math.pep2b-trial-product',38,6,5,'想一想，6 乘几最接近 38 又不超过 38？','6×6＝36，6×7＝42 已经超出。商 6 余 2。');
  estimateQuotient('math.pep2b-division-line',38,5,7,'38 个松果分给五只松鼠。每一条表示五只松鼠各分一次。','每只 7 个，共分出 5×7＝35 个。竖式中的 35 指已经分出的总数。','个');
  estimateQuotient('math.integer-division-trial-quotient-bounds',249,42,6,'每个模型 42 元，共有 249 元。先把试商设为 6。','买 6 个需 252 元，超过 249 元。改成 5，花 210 元，还剩 39 元。','元');
  estimateQuotient('math.jj4a-round-up',171,19,8,'把 19 看成 20 先试商 8。用原来的 19 乘回后还剩多少？','19×8＝152，171−152＝19，正好还够一份。正确商为 9。');
  const boundary=(id,n,q,task,why,lo,hi,start,scale=1,offset=0)=>travel(id,'商的位数从哪里改变？',task+' 拖动数值，观察它是否跨过竖线。',scale===1?'被除数':'百位数字',lo,hi,start,v=>{
    const a=v*scale+offset,y=Math.floor(a/q),m=q*n,left=lo*scale+offset,right=hi*scale+offset,X=i=>47+266*(i-left)/(right-left);
    return [frame(9,9,342,138)+txt(180,38,a+' ÷ '+q+' ＝ '+y+(a%q?' 余 '+a%q:''),312,ink,18)+
      l(47,91,313,91,ink,2)+l(X(m),54,X(m),111,coral,2)+note(X(m),134,m,coral)+d(X(a),91,10,gold,ink,1.5)+arrow([X(a),57],[X(a),74],blue),
      '当前整数商是 '+y+'，有 '+String(y).length+' 位。分界数是 '+n+'×'+q+'＝'+m+'。',why];
  });
  boundary('math.quotient-digit-switch',100,5,'三位数除以 5，观察商从 99 到 100 的分界。','5×100＝500，499÷5 商 99 余 4，最小的被除数是 500。',494,506,499);
  boundary('math.jj4a-digits-by-bound',10,47,'三位数除以 47，商至少是 10 才有两位。','47×10＝470。469 还不够，最小的被除数是 470。',465,475,470);
  boundary('math.jj4a-leading-digit',10,43,'只改变 □35 的百位，观察商的位数。','43×10＝430。335 不足，435 刚超过，方框最小填 4。',1,9,4,100,35);
  const divScale=(id,task,why)=>steps(id,'同时缩小，盒数会变吗？',task,['按一个计','按十个计'],v=>[
    frame(9,8,342,139)+r(6,i=>at(49+52*i,61,b(-23,-27,46,54,v?mint:sky,5,ink,1)+t(0,5,v?'6':'60',ink,18)))+
    t(180,125,v?'36 ÷ 6 ＝ 6':'360 ÷ 60 ＝ 6',ink,18),
    v?'每盒 6 个十，共有 36 个十。':'每盒 60 个，共有 360 个。',why]);
  divScale('math.jj4a-tens-division','360 张卡片每盒 60 张。把十张看作一份。','36 个十按每盒 6 个十分，正好装 6 盒。');
  divScale('math.quotient-extra-zero','把 360÷60 用分盒图表示。小安算完 36÷6 又补零，检查盒数。','被除数和除数同时除以 10，商不变，不需要补零。');
  const products=(id,n,q,task,why,start=1)=>{
    const len=String(q).length,parts=Array.from({length:len},(_,j)=>dig(q,j)*10**j);
    travel(id,n+' × '+q+' 的分拆图',task+' 逐栏查看部分积。每一行都保留对应的计数单位。','部分积',1,len,start,v=>{
      const cells=parts.map(x=>n*x);
      return [frame(9,9,342,138)+parts.map((x,i)=>tap(0,i+1,at(180,30+i*(80/(len-1)),b(-145,-15,290,30,v===i+1?ivory:sky,6,v===i+1?ochre:blue,1)+
        txt(-97,6,place(i),74,ink,14)+txt(28,6,n+' × '+x+' ＝ '+cells[i],179,ink,15)))).join('')+
        txt(180,143,cells.join('＋')+'＝'+n*q,322,jade,16),
        q+' 的'+place(v-1)+'数字是 '+dig(q,v-1)+'，它表示 '+parts[v-1]+'。相应部分积为 '+cells[v-1]+'。',why];
    });
  };
  products('math.partial-products-two-digit-place-value',3,42,'3×42 可以拆成哪两个部分积？','42 拆为 40 和 2，分别得到 120 和 6，合起来 126。');
  products('math.pep3a-split-mouth',3,23,'口算 23×3，已有 20×3＝60，还要加多少？','个位的 3 也要乘 3，60＋9＝69。');
  products('math.sh54-3a-sum-three-partial-products',3,213,'用 213 的百、十、个位分别乘 3。','200×3＝600，10×3＝30，3×3＝9，共 639。');
  products('math.pep4a-tens-row',32,24,'24 的 2 乘 32，为什么这一行不能只记 64？','十位 2 表示 20，32×20＝640。',2);
  products('math.pep4a-partial-check',23,32,'23×2 得 46，第二个部分积对应哪个乘数？','第二行算 23×30＝690，合计 736。');
  products('math.bnu-four-upper-pixel-place',206,17,'像素画每排 206 格，共 17 排。颜色代码的长度不参与计数。','206×7＝1442，206×10＝2060，合计 3502 个像素。');
  const powerScale=(id,n,q,max,task,why)=>travel(id,'计数单位换了，积怎样变？',task+' 拖到不同数位，观察每组数量。','右边添零',0,max,1,v=>{
    const m=10**v,c=n*q;
    return [frame(10,9,340,138)+txt(180,42,n+' × '+q*m+' ＝ '+c*m,315,ink,20)+r(3,i=>b(32+103*i,62,90,57,i===v?ivory:sky,7,i===v?ochre:blue,1)+
      t(77+103*i,96,i===v?c+' 个'+['一','十','百'][i]:place(i),ink,15)),c+' 个'+['一','十','百'][v]+'合起来是 '+c*m+'。',why];
  },'个');
  powerScale('math.multiplying-tens-bundles-interpret-shift',16,3,2,'16×3 得 48，改成 16×30 后这个 48 表示什么？','30 是 3 个十，16 乘 3 个十得到 48 个十，即 480。');
  powerScale('math.sh54-3a-hold-one-factor-and-scale-the-other',6,8,2,'从 6×8 出发，依次核对 6×80 和 6×800。','48 个十是 480，48 个百是 4800。');
  powerScale('math.pep4a-scale-product',12,8,2,'12 不变，把 8 改成 80。','第二个乘数变为十倍，12×80＝960。');
  travel('math.pep3a-estimate-check','每包差一颗，总共差多少？','六包糖各有 39 颗。拖动每包数量，虚位表示离 40 还差的数量。','每包',36,40,39,v=>[
    frame(10,9,340,138)+r(6,i=>at(47+53*i,56,b(-23,-34,46,68,ivory,5,ochre,1)+grid(-16,-26,8,5,8,(x,y,k)=>d(x,y,3,k<v?teal:warm))))+
    t(180,131,'6 × '+v+' ＝ '+(6*v),ink,19),'如果每包 40 颗就是 240 颗，当前少 '+6*(40-v)+' 颗。','6×39＝240−6＝234，比 240 略少。'],'颗');
  const commonTens=(id,a,c,task,why,square=false)=>travel(id,'拆成整百和末两位',task+' 上排由十位得到，下排由两个个位得到。',square?'相同十位':'左数个位',1,9,square?a:c,v=>{
    const base=square?v:a,s=square?5:v,A=10*base+s,B=10*base+10-s,m=base*(base+1),n=s*(10-s),pad=String(n).padStart(2,'0');
    return [frame(9,9,342,138)+txt(128,45,base+' × '+(base+1)+' ＝ '+m,202,ink,18)+txt(128,93,s+' × '+(10-s)+' ＝ '+n,202,ink,18)+
      b(238,21,84,38,sky,6)+b(238,69,84,38,ivory,6)+t(280,46,m+' 个百',blue,14)+t(280,94,'末位 '+pad,ochre,14)+t(180,135,A+' × '+B+' ＝ '+A*B,ink,18),
      '十位都是 '+base+'，两个个位合起来是 10。'+m+' 个百加 '+n+' 就是 '+A*B+'。',why];
  });
  commonTens('math.square-two-digit-numbers-ending-in-five',3,5,'保持两个数的个位都是 5，对比 25×25 和 35×35。','3×4＝12，末两位为 5×5＝25，35×35＝1225。',true);
  commonTens('math.multiply-common-tens-and-complementary-units',6,4,'保持两个十位都是 6，两个个位之和为 10。','6×7＝42，4×6＝24，所以 64×66＝4224。两个个位数字的积不足两位时前面补 0。');
  steps('math.pep3b-feedback-step','两次错在同一步吗？','下面用 18×3 示范“漏接个位进来的十”。比较两次过程与更正步骤。',['初算','再算','更正'],k=>[
    frame(9,9,342,138)+t(180,44,'8 × 3 ＝ 24',ink,18)+tag(180,79,k===2?'把 2 个十接过来':'遗漏了 2 个十',k===2?jade:coral,198)+
      t(180,130,k===2?'十位　1 × 3 ＋ 2 ＝ 5':'误算　1 × 3 ＝ 3',ink,16),
    k===2?'更正时十位补上进来的 2。':'这次个位乘积正确，但十位漏了进位。','两次练习共有的难点是把个位进来的十计入下一位，不需要把已算对的个位乘积作为主要错因。']);
  steps('math.sh54-3a-place-one-digit-under-ones','长方阵旋转后，数量变了吗？','每一点是一格。把 3×21 的点阵转过来再数。',['三行','二十一行'],k=>[
    frame(9,9,342,138)+grid(k?68:39,k?17:48,k?6:13, k?3:21,k?21:3,(x,y)=>d(x,y,k?2.5:5,jade))+
      t(k?230:180,k?84:128,k?'21 × 3 ＝ 63':'3 × 21 ＝ 63',ink,17),
    k?'二十一行，每行三点。':'三行，每行二十一点。','行数和每行点数交换，点的总数仍为 63。两幅图显示比例不同。']);
  travel('math.text-row-empty-slots','最后一行的空格也算字吗？','每行 20 格，共 12 行。拖动最后一行的空格数。','空格',0,19,7,v=>[
    frame(9,9,342,138)+grid(25,17,10,20,12,(x,y,i)=>b(x,y,8,8,i<240-v?jade:ivory,1,i<240-v?teal:ochre,.5))+
      txt(283,53,'240−'+v,97,ink,16)+t(283,94,(240-v)+' 字',jade,17),
    '可用 240 格，实际写了 '+(240-v)+' 个字。','12×20−7＝233，共 233 字。']);
  travel('math.predict-product-change-with-one-factor-fixed','35 能拆成几个 7？','已知 126×7＝882。移动滑块，把一组组 882 合起来。','组数',1,6,5,v=>[
    frame(9,9,342,138)+r(v,i=>b(30+50*i,35,46,54,sky,6,blue,1)+note(53+i*50,67,'882'))+
    t(180,125,'126 × '+7*v+' ＝ '+882*v,ink,18),'一共有 '+v+' 组 126×7。','35＝7×5，因此 126×35＝882×5＝4410。']);
  travel('math.pep4a-inverse-scale','单价相同，总价和本数怎样一起变？','第一次买三本练习册，拖动第二次的总价倍数。','总价倍数',1,5,4,v=>[
    frame(9,9,342,138)+r(2,i=>note(56,51+58*i,i?'第二次':'第一次')+r(i?3*v:3,j=>b(98+j*16,28+58*i,13,31,j%3?sky:mint,2,jade,1)+l(101+j*16,35+58*i,107+j*16,35+58*i,jade,1))),
    '第二次总价是第一次的 '+v+' 倍，买 '+3*v+' 本。','同一单价下，总价为四倍，本数也是四倍，3×4＝12。']);
  steps('math.bnu-four-lower-restore-dot','先化整，再把单位换回去','每米 1.5 元，买 2.4 米。比较整数乘积与实际总价。',['放大两个数','还原总价'],v=>[
    frame(9,9,342,138)+t(180,40,v?'2.4 × 1.5 ＝ 3.6':'24 × 15 ＝ 360',ink,19)+
      pair(93,84,v?'长度 ÷ 10':'长度 × 10',blue)+pair(267,84,v?'单价 ÷ 10':'单价 × 10',jade)+
      note(180,132,v?'积除以 100':'积扩大到 100 倍'),v?'每个乘数都除以 10，积除以 100。':'两个乘数各扩大到十倍，积扩大到一百倍。','360÷100＝3.6，共需 3.6 元。']);
  add('math.doubled-both-factors','行数和每行数量都翻倍','改变座位表的两个条件，比较座位总数和原来的 15 个。',[C('每排',['5 个','10 个'],1),C('排数',['3 排','6 排'],1)],(a,q)=>[
    frame(10,9,340,137)+grid(32,30,19,(a+1)*5,(q+1)*3,(x,y)=>b(x,y,15,13,teal,4,ink,1)+l(x+3,y+2,x+12,y+2,mint,2))+
    t(281,57,(a+1)*5+' × '+(q+1)*3,ink,17)+t(281,101,15*(a+1)*(q+1)+' 个',jade,18)+rows(['每排 5 个','每排 10 个'],a),
    '座位数是原来的 '+(a+1)*(q+1)+' 倍。','每排和排数都变成原来的两倍，总数是 2×2＝4 倍，即 60 个。']);
  steps('math.opposite-factor-shifts','一个扩大十倍，另一个缩小到十分之一','切换表示方法，检查两个乘数的变化是否抵消。',['原算式','同时改变'],v=>[
    frame(9,9,342,138)+pair(93,40,v?'24':'2.4',blue)+pair(267,40,v?'0.15':'1.5',jade)+
      arrow([92,62],[153,98],blue)+arrow([268,62],[207,98],jade)+tag(180,119,'积 3.6',ink,107),
    v?'2.4×10＝24，1.5÷10＝0.15。':'两个乘数是 2.4 和 1.5。','24×0.15＝(2.4×10)×(1.5÷10)＝3.6。']);
  travel('math.additive-growth-constant-increment','每串珠子的颗数相同吗？','从三串十八颗切换到四串二十四颗，核对每串颗数。','串数',2,5,3,k=>[
    frame(9,9,342,138)+r(k,i=>l(32,26+i*25,199,26+i*25,ink,2)+r(6,j=>bead(49+j*26,26+i*25,9,i%2?grass:gold)))+
    t(271,83,6*k+'÷'+k+'＝6',ink,17),'有 '+k+' 串，共 '+6*k+' 颗。','18÷3＝6，24÷4＝6，两条记录都表明每串 6 颗。']);
  travel('math.bnu-two-upper-four-dots','织带每行四个红点','逐行展开织带，看看点数怎样随行数增加。','行数',1,6,6,v=>[
    frame(9,9,342,138)+b(35,14,103,126,warm,4)+grid(55,26,20,4,v,(x,y)=>d(x,y,7,coral))+
      txt(242,73,v+' × 4 ＝ '+4*v,160,ink,20)+note(242,110,'每行增加四个点'),
    '有 '+v+' 行，一共 '+v*4+' 个红点。','4×6＝24，共 24 个红点。']);
  // Equal-arm balance. The tilt encodes ordering, not a measured angle.
  const scale=(left,right,captionLeft,captionRight)=>{
    const diff=left-right,angle=-Math.sign(diff)*8;
    return frame(9,8,342,139)+p('M153 125L180 42L207 125Z',teal,ink,1)+b(137,123,86,10,ink,4)+
      at(180,42,l(-106,0,106,0,ink,6)+d(0,0,8,gold,ink,2)+r(2,i=>at(i?106:-106,0,
        wire([[-52,53],[0,0],[52,53]],blue,2)+b(-52,53,104,8,ink,4)+
        b(-44,19,88,32,i?sky:ivory,7,i?blue:ochre,1.3)+txt(0,41,i?captionRight:captionLeft,80,ink,15)+
        txt(0,81,i?right:left,91,ink,16),1,-angle)),1,angle)+
      tag(180,20,diff===0?'平衡':diff>0?'左边较重':'右边较重',diff?blue:jade,106);
  };
  const equalPan=(id,thing,extra,total,task,why,step=1)=>{
    const mass=total-extra;
    add(id,'同时拿掉相同的质量',task+' 拖动拿走的克数，再试一次只动左盘。倾斜仅表示轻重关系。',[R('左盘拿走',0,extra,0,'克',step),C('右盘',['同时拿走','保持不动'])],(v,k)=>{
      const a=total-v,q=total-(k?0:v),expr=thing+(extra-v?'＋'+(extra-v):'');
      return [scale(a,q,expr,q+' 克')+rail(0,v,0,extra),
        '左边 '+expr+'，右边 '+q+' 克。'+(a===q?'仍然平衡。':'两边操作不同，左盘轻了 '+v+' 克。'),why+' '+mass+'＋'+extra+'＝'+total+'（克）。'];
    });
  };
  equalPan('math.bnu-four-lower-balance-equal','石子',8,28,'左盘是 x 克石子和 8 克砝码，右盘 28 克。','原图列式 x＋8＝28，两边减 8，石子重 20 克。');
  equalPan('math.bnu-four-lower-both-sides','盒',14,36,'左盘是 x 克盒子和 14 克砝码，右盘 36 克。','x＋14＝36，两边同时减 14，盒子重 22 克。');
  equalPan('math.equal-operation-on-both-sides-one-step','物品',2,9,'物品与 2 克砝码一起，正好与 9 克平衡。','两边同减 2，得到 x＝7。');
  equalPan('math.bnu-five-upper-pans-strip','梨',30,186,'一只梨和 30 克砝码合计 186 克。','两边同时去掉 30 克，186−30＝156，梨重 156 克。',5);
  equalPan('math.bnu-seven-upper-balance','盒',20,65,'天平左盘一盒加 20 克，右盘 65 克。','等式两边同减 20，盒子的质量为 65−20＝45 克。',2);
  travel('math.preserve-balance-by-equal-additions','保持天平平衡，右边要加多少？','原来两盘等重，图中仅比较新增的质量。左盘新增 20 克，拖动右盘的新增克数。','右盘新增',0,40,10,v=>[
    scale(20,v,'＋20 克','＋'+v+' 克'),'右盘新增 '+v+' 克，'+(v===20?'两边仍相等。':'两边现在相差 '+Math.abs(v-20)+' 克。'),'等臂天平原来平衡，左盘加 20 克，右盘也要加 20 克。'],'克',5);
  travel('math.bnu-seven-upper-divideboth','四枚相同砝码怎样分担总质量？','拖动每枚砝码的质量，直到四枚合计 180 克。','每枚',30,55,40,v=>[
    frame(8,8,344,139)+r(4,j=>at(61+79*j,52,b(-12,-21,24,12,ink,4)+b(-29,-12,58,39,blue,7,ink,1)+t(0,14,v+' 克',paper,15)))+
      meter(45,100,270,4*v,220)+l(45+270*180/220,91,45+270*180/220,124,coral,2)+note(180,139,'竖线表示 180 克'),
    v+'×4＝'+v*4+' 克。'+(4*v===180?'总质量符合题设。':'合计与题设相差 '+Math.abs(v*4-180)+' 克。'),'4x＝180，每枚重 180÷4＝45 克。'],'克');
  add('math.solve-balance-arm-with-fixed-span','三枚对一枚，挂在哪里才平衡？','理想轻杆示意，每小格 1 厘米。拖动右侧挂点，再切换固定两端间距模式。两侧用相同砝码。',[R('右侧距离',1,15,8,'厘米'),C('左侧条件',['固定 4 厘米','两端相距 16 厘米'])],(v,k)=>{
    const left=k?16-v:4,w=13,x=54+left*w,end=x+v*w;
    return [frame(9,8,342,140)+r(2,i=>tag(i?267:93,29,i?'右　1 × '+v:'左　3 × '+left,i?blue:jade,138))+
      p('M'+(x-15)+' 122L'+x+' 64L'+(x+15)+' 122Z',warm,ink,1)+l(54,64,end,64,ink,4)+
      r(left+v+1,j=>l(54+w*j,58,54+w*j,69,paper,1.2))+d(x,64,7,gold,ink,2)+l(54,64,54,117,ink,2)+
      r(3,j=>b(43,77+14*j,22,12,jade,3))+l(end,64,end,90,ink,2)+b(end-11,87,22,13,blue,3)+grip(k?x:end,64,0,k?-w:w)+
      note(180,140,'左侧 '+left+' 厘米　右侧 '+v+' 厘米')+rail(0,v,1,15),
      '两侧的个数乘距离分别为 '+3*left+' 和 '+v+'，'+(3*left===v?'满足平衡条件。':3*left>v?'左侧较大。':'右侧较大。'),
      '按题中左侧 4 厘米，3×4＝1×12，右侧距离为 12 厘米。两端固定相距 16 厘米时，支点距左端 4 厘米。'];
  });
  steps('math.pep6b-substitute-blocks','三角形能换成几个方框？','一个三角形和一个方框合计 35，三角形等于四个方框。',['原图','等量替换','平均分'],v=>[
    frame(9,9,342,138)+(v===0?p('M68 72L96 23L124 72Z',gold,ochre,2)+t(147,65,'＋',ink,18)+b(176,34,39,39,mint,3,jade,2):
      r(5,j=>b(27+45*j,37,39,39,mint,3,jade,2)+(v===2?t(47+45*j,63,7,ink,19):'')))+t(293,62,'＝ 35',ink,19)+
      note(180,124,['一个三角和一个方框','换成五个相同方框','每个方框都表示 7'][v]),
    ['用方框作为统一单位。','把三角形换成四个方框，加上原有的一个。','35 平分为五份，每份是 7。'][v],'4x＋x＝35，5x＝35，x＝7。']);
  const barRow=(y,title,left,right,max)=>{
    const u=208/max;
    return txt(47,y+7,title,67,ink,14)+b(86,y-12,208,26,'#e7efef',4)+b(86,y-12,left*u,26,teal,4)+
      (right?b(86+left*u,y-12,right*u,26,gold,3):'')+txt(320,y+7,fmt(left+right,4),43,ink,14);
  };
  // The two bars use the same fixed origin and scale across every value
  // of the slider. Quantities in the two rows are entered separately.
  const compareCost=(id,title,task,label,lo,hi,start,unit,fn,why,inc=1)=>{
    const vals=Array.from({length:Math.floor((hi-lo)/inc)+1},(_,j)=>fn(fmt(lo+inc*j,5)));
    const max=Math.max(...vals.flatMap(a=>[a[1]+a[2],a[4]+a[5]]));
    travel(id,title,task+' 两条长度按同一尺度比较。',label,lo,hi,start,v=>{
      const [left,m,n,right,a,q,formula]=fn(v),A=fmt(m+n),B=fmt(a+q),delta=fmt(A-B);
      return [frame(9,9,342,138)+txt(180,34,formula,320,ink,16)+barRow(67,left,m,n,max)+barRow(114,right,a,q,max),
        label+'为 '+v+unit+' 时，'+left+'为 '+A+'，'+right+'为 '+B+'。'+(delta?'相差 '+Math.abs(delta)+'。':'两者相等。'),why];
    },unit,inc);
  };
  compareCost('math.bnu-four-lower-equation-badge','购物小票还差几元？','笔 6 元，本子 x 元，合计 14 元。黄段表示笔的价格。','本价',1,14,6,'元',
    v=>['两件',v,6,'小票',14,0,'6 ＋ '+v+' 与 14 比较'],'6＋x＝14，两边同减 6，本子 8 元。');
  compareCost('math.equation-word-model-choose-unknown-and-translate-equality','乙班多出的十本在哪里？','甲班 x 本，乙班 x＋10 本，黄段是多出的十本。','甲班',18,36,25,'本',
    v=>['合计',2*v,10,'题设',68,0,v+' ＋ ('+v+' ＋ 10)'],'x＋(x＋10)＝68，解得甲 29 本、乙 39 本。29＋39＝68。');
  compareCost('math.linear-price-plan-break-even-at-equal-total','买几盒时两种方案恰好同价？','甲固定费 12 元加每盒 3 元，乙每盒 5 元。黄段表示固定费。','盒数',0,12,4,'盒',
    v=>['甲',v*3,12,'乙',5*v,0,'甲 12＋3x　乙 5x'],'12＋3x＝5x。相同盒数下，乙每盒多付 2 元，买 6 盒时两边都是 30 元。');
  compareCost('math.recover-a-common-threshold-from-opposite-offsets-and-a-ratio','实际配货与原计划相差多少？','原计划每天 x 箱，甲日多 20 箱，乙日少 10 箱。把甲日与两份乙日作比较。','计划',20,60,35,'箱',
    v=>['甲日',v,20,'乙日两倍',v-10,v-10,'甲 '+(v+20)+' 箱　乙 '+(v-10)+' 箱'],'x＋20＝2(x−10)。原计划 40 箱，甲日 60 箱，乙日 30 箱。');
  compareCost('math.bnu-seven-upper-root','把候选值代回 3x＋2＝14','先试 x＝5，再改变代入值。黄段是常数 2。','x',0,8,5,'',
    v=>['左边',3*v,2,'右边',14,0,'3 × '+v+' ＋ 2 与 14 比较'],'x＝5 时左边为 17，比右边多 3。x＝4 时两边都是 14。');
  compareCost('math.bnu-seven-upper-length','每周增长多少，几周达到目标？','纸链原有 42 厘米，每周增加 6 厘米。黄段是累计增长量。','周数',0,12,5,'周',
    v=>['纸链',42,6*v,'目标',90,0,'42 ＋ 6 × '+v+' ＝ '+(42+6*v)],'42＋6x＝90。相差 48 厘米，需要 8 周。');
  compareCost('math.bnu-seven-upper-twoextras','两次都结余，商品价格一样吗？','按两种收费方案，分别从实收总额中扣除结余，再比较所得商品价。','人数',2,9,4,'人',
    v=>['交 9 元',9*v-13,0,'交 7 元',7*v-3,0,'9 × '+v+' − 13　与　7 × '+v+' − 3'],'9x−13＝7x−3。每人多交 2 元，结余多 10 元，因此有 5 人，商品价格 32 元。');
  compareCost('math.future-age-multiple-equation','几年后姐姐年龄是妹妹的两倍？','今年姐姐 18 岁、妹妹 6 岁。下面一行的两段各是一份妹妹未来的年龄。','经过',0,12,4,'年',
    v=>['姐姐',18,v,'妹妹两倍',6+v,6+v,'姐姐 '+(18+v)+' 岁　妹妹 '+(6+v)+' 岁'],'18＋x＝2(6＋x)。6 年后姐姐 24 岁、妹妹 12 岁。两个人都要加上经过的年数。');
  compareCost('math.uneven-removals-remainder-multiple','取出量差三本，剩下的是两倍','甲原有 36 本，乙原有 21 本。甲取走 x 本，乙取走 x−3 本。第二行用两段表示乙剩余量的两倍。','甲取出',3,24,9,'本',
    v=>['甲剩余',36-v,0,'乙的两倍',24-v,24-v,'乙取走 '+(v-3)+' 本，剩 '+(24-v)+' 本'],'36−x＝2×[21−(x−3)]。甲取 12 本，乙取 9 本，分别剩下 24 本、12 本。');
  travel('math.solve-for-base-year-in-multiple-year-total','把三年的图书合成七份','第一年 x 本，第二年 2x 本，第三年 4x 本。每块表示同样的一份。','第一年',50,100,70,v=>[
    frame(9,9,342,138)+r(7,i=>b(21+46*i,23,42,46,i===0?blue:i<=2?jade:ochre,4)+t(42+46*i,52,v,paper,15))+
      note(42,94,'一年')+note(111,94,'二年')+note(248,94,'三年')+txt(180,129,v+' ＋ '+2*v+' ＋ '+4*v+' ＝ '+7*v,316,ink,17),
    '三年共 '+7*v+' 本，与 560 本'+(v===80?'相等。':'相差 '+Math.abs(560-7*v)+' 本。'),'x＋2x＋4x＝560，共有 7 份，第一年 80 本。'],'本',5);
  travel('math.solve-total-use-across-two-periods','两段月均值怎样合成全年用电？','上半年每月按平均用电 x 度表示。下半年每月比这个平均值少 20 度。拖动 x。','月平均',20,120,80,v=>[
    frame(9,9,342,138)+r(12,i=>{const h=(i<6?v:v-20)*.64;return b(25+i*26,102-h,21,h,i<6?blue:teal,3);})+
      l(24,102,333,102,ink,1)+note(99,129,'6 × '+v)+note(255,129,'6 × '+(v-20)),
    '上半年合计 '+6*v+' 度，下半年合计 '+6*(v-20)+' 度。全年 '+(12*v-120)+' 度。','两个半年各有 6 个月，全年用电用 6x＋6(x−20)＝12x−120 表示。各月柱高按半年平均量示意。'],'度',5);
  travel('math.bnu-seven-upper-surplus','还少四元，画册总价怎样写？','每人出 6 元，合购画册还差 4 元。绿色小格每格 6 元，末尾黄色小格 4 元。','人数',1,9,4,v=>[
    frame(9,9,342,138)+r(v,i=>b(23+33*i,37,31,44,jade,5)+t(38+33*i,64,6,paper,15))+
      b(23+33*v,37,20,44,gold,4)+t(33+33*v,64,4,ink,15)+t(180,121,'6 × '+v+' ＋ 4 ＝ '+(6*v+4),ink,18),
    '实收 '+6*v+' 元，再添 4 元才够，总价为 '+(6*v+4)+' 元。','少收的 4 元要加在实收总额上，画册价格为 6x＋4 元。'],'人');
  travel('math.bnu-seven-upper-tickets','二十八张票如何分成两类？','每格一张票。深色是全价票，浅色是半价票，拖动数量分界。','全价票',0,28,9,v=>[
    frame(9,9,342,138)+grid(22,25,23,14,2,(x,y,i)=>b(x,y,19,20,i<v?blue:mint,3,teal,1))+
      pair(92,109,'全价 '+v+' 张',blue)+pair(267,109,'半价 '+(28-v)+' 张',jade),
    '总票数不变，半价票为 28−'+v+'＝'+(28-v)+' 张。','用 28−x 表示半价票张数。x＝9 时，28−9＝19。'],'张');
  travel('math.bnu-seven-upper-averagebase','面积确定，梯形两底之和固定吗？','有一块面积 84 平方米、高 7 米的梯形花坛。拖动上底，观察保持面积时下底的变化。','上底',4,11,8,v=>{
    const m=24-v;
    return [frame(9,8,342,139)+p('M'+(180-v*6)+' 40H'+(180+v*6)+'L'+(180+m*6)+' 124H'+(180-m*6)+'Z',mint,jade,2)+
      l(180,40,180,124,ink,1.8,'4 4')+wire([[180,114],[190,114],[190,124]],ink,1.5)+note(180,31,v+' 米')+note(180,141,m+' 米')+note(204,87,'7 米'),
      '两底合计 '+v+'＋'+m+'＝24 米，面积保持 84 平方米。','梯形面积＝两底之和×高÷2。因此两底之和 84×2÷7＝24 米，不能单凭这一条件确定单独的一条底。'];
  },'米');
  travel('math.bnu-seven-upper-folded','绳子对折前后，比较基准在哪？','木板画成中间一条。拖动整根绳长，观察全长多 6 米时，对折后是否正好短 2 米。','全长',12,22,18,v=>{
    const board=v-6;
    return [frame(8,9,344,138)+barRow(35,'整绳',v,0,22)+barRow(78,'木板',board,0,22)+barRow(121,'半绳',v/2,0,22),
      '全长比板长 6 米，半长比板短 '+fmt(board-v/2)+' 米。全长和半长差 '+v/2+' 米。','以木板为基准，两段相差 6＋2＝8 米。这个差恰好等于半根绳，所以全长 16 米，木板长 10 米。'];
  },'米',2);
  steps('math.bnu-seven-upper-grid','九个数字分成三行，每行和相同','看一种符合条件的排法。逐行核对数字，再用总和说明为什么每行一定是 15。',['第一行','第二行','第三行'],v=>{
    const values=[8,1,6,3,5,7,4,9,2],a=values.slice(v*3,v*3+3);
    return [frame(9,8,342,139)+grid(31,16,42,3,3,(x,y,i)=>b(x,y,39,39,Math.floor(i/3)===v?gold:sky,5)+t(x+19,y+25,values[i],ink,17))+
      txt(253,57,a.join('＋')+'＝15',164,ink,17)+note(253,98,'全部相加为 45'),
      '这行是 '+a.join('＋')+'＝15。','1 至 9 各用一次，总和 45 不变。三行的和相同，所以每行都是 45÷3＝15。'];
  });
  const classifyEquation=(id,exprs,facts,labels,task,why)=>steps(id,'拆开式子查条件',task,['第一式','第二式','第三式'],v=>[
    frame(9,9,342,137)+txt(180,50,exprs[v],307,ink,24)+pairs(2,i=>tag(0,100,labels[i]+' · '+facts[v][i],facts[v][i]==='有'||facts[v][i]==='1'?jade:blue,156)),
    exprs[v]+'，'+labels[0]+'为“'+facts[v][0]+'”，'+labels[1]+'为“'+facts[v][1]+'”。',why]);
  classifyEquation('math.equation-meaning-and-verification-by-substitution',['5x＋2＝17','5x＋2','5＋2＝7'],[['有','有'],['有','无'],['无','有']],['未知数 x','等号'],'换一张式子卡，查找未知数和等号。','只有第一式是含有未知数 x 的等式。第二式没有等号，第三式没有未知数。');
  classifyEquation('math.linear-equation-one-variable-first-degree-after-simplify',['7x−5＝2','x²＝4','x＋y＝6'],[['1','1'],['1','2'],['2','1']],['未知数个数','最高次数'],'x 与 y 都作未知数。比较未知数个数和最高次数。','7x−5＝2 只含一个未知数且最高次数是 1。其余两式分别是二次、二元。');
  travel('math.estimate-linear-equation-solution-by-trial-values','从两次试算缩小解的范围','x 从 2 到 3，每次增加三分之一。拖动试点，找出 3x＋1 和 8 的大小关系。','走过的三分之一',0,3,0,v=>{
    const y=7+v;
    return [frame(9,8,342,139)+l(53,116,309,116,ink,2)+r(4,j=>d(54+84*j,116,4,ink)+note(54+84*j,139,['2','7/3','8/3','3'][j]))+
      l(54,91,306,28,blue,3)+l(34,70,325,70,coral,1.5,'5 4')+note(21,75,8,coral)+d(54+84*v,91-21*v,9,gold,ink,1.5)+note(101,34,'3x＋1'),
      'x＝'+(['2','7/3','8/3','3'][v])+' 时，3x＋1＝'+y+'，'+y+rel(y,8)+'8。','2 对应 7，3 对应 10。因为 3x＋1 随 x 增大而增大，解在 2 与 3 之间，恰为 7/3。'];
  });
  const transformEq=(id,title,task,states,why)=>travel(id,title,task+' 拖动步骤，核对等式每一边发生的变化。','步骤',1,states.length,1,v=>{
    const [left,right,act,remark]=states[v-1];
    return [frame(8,9,344,138)+tag(180,33,act,ink,249)+b(21,59,141,51,sky,6)+b(198,59,141,51,mint,6)+
      txt(91,91,left,132,blue,18)+t(180,91,'＝',ink,21)+txt(268,91,right,132,jade,18)+txt(180,134,remark,316,ink,14),
      left+' ＝ '+right+'。'+remark+'。',why];
  });
  transformEq('math.move-unknown-terms-both-sides-and-inspect-cancellation','把未知数集中到一边','从 5x−4＝2x＋8 出发，检查每一步是否仍然相等。',[
    ['5x−4','2x＋8','原方程','两边都含 x'],['3x−4','8','两边同时减去 2x','左边 5x−2x 得到 3x'],['3x','12','两边同时加 4','抵消左边的 −4'],['x','4','两边同时除以 3','除数 3 不等于零']],'代回去，5×4−4＝16，2×4＋8＝16。');
  transformEq('math.clear-constant-denominators-multiply-every-equation-term','去分母时，常数也要乘吗？','观察分母是 4 和 2 的两个项及单独出现的 3。',[
    ['x/4＋3','5/2','原方程','最小公倍数是 4'],['x＋12','10','两边每一项乘 4','常数 3 变为 12'],['x','−2','两边同时减 12','原式左右均为 2.5']],'4×(x/4＋3)＝4×(5/2)，得到 x＋12＝10。');
  transformEq('math.system-common-total-equate-overlapping-groups','两包各去掉同样的一项','核对第一包 x、4、9 与第二包 2x、4、2 的总量。',[
    ['x＋4＋9','2x＋4＋2','两包总量相同','两边都有 4'],['x＋9','2x＋2','两边同时去掉 4','只去掉共同的一项'],['9','x＋2','两边同时减 x','右边还剩一个 x'],['7','x','两边再减 2','得到 x＝7']],'去掉共同的 4 后为 x＋9＝2x＋2。代入 7，原来两包总量均为 20。');
  transformEq('math.bnu-seven-upper-transpose','“移到右边”对应哪个操作？','看清 −9 怎样从左边消失。',[
    ['5x−9','16','原式','左边有 −9'],['5x−9＋9','16＋9','两边同时加 9','−9 与 9 抵消'],['5x','25','分别合并','右侧增加 9'],['x','5','两边同时除以 5','代回原式检验']],'5x＝16＋9 是由两边同时加 9 得到。代入 5 后，25−9＝16。');
  transformEq('math.bnu-seven-upper-collect','含 x 项合并后的系数是多少？','观察右边的 4x 如何抵消。',[
    ['7x＋3','4x＋21','原式','比较两个含 x 项'],['7x−4x＋3','21','两边同时减 4x','同类项的系数相减'],['3x＋3','21','合并同类项','系数 7−4＝3'],['3x','18','两边同时减 3','x＝6']],'系数为 3。检验 x＝6，左右均为 45。');
  transformEq('math.bnu-seven-upper-clear','每一项都乘三','观察含分母的一项和常数 5 怎样一起变。',[
    ['x/3＋5','11','原式','左边两项都要乘 3'],['x＋15','33','两边同乘 3','常数 5 变为 15'],['x','18','两边同时减去 15','得到 x 的值']],'常数 5 也要乘 3，变为 15。18÷3＋5＝11。');
  transformEq('math.bnu-seven-upper-numerator','分子中的括号为何保留？','观察分母 2 对整个分子 x＋5 的影响。',[
    ['(x＋5)/2','7','原式','分子整体被 2 除'],['x＋5','14','两边同乘 2','右边的 7 也要乘 2'],['x','9','两边同时减去 5','回看原式']],'右边变成 14。把 9 代入原式，(9＋5)÷2＝7。');
  transformEq('math.normalize-decimal-denominators-locally','改变一个商，还是改变整个等式？','先把被除数和除数同时扩大，再看整个方程去分母。',[
    ['(x＋0.3)/0.5＋2','8','原式','只看左边的商'],['(10x＋3)/5＋2','8','被除数和除数同乘 10','商不变，外面的 2 和 8 不变'],
    ['10x＋3＋10','40','整个方程两边同乘 5','这时才把每一项都乘 5'],['10x','27','两边同时减去 13','x＝2.7']],'只化整除数时得到 (10x＋3)÷5＋2＝8，不能同时把外面的 2 和 8 扩大。');
  add('math.multiplication-by-zero-erases-equation','乘零以后，哪些 x 也能满足等式？','先代入 x＝1，再切换两边同乘零的式子。',[R('x',0,8,1),C('等式',['原方程','两边同乘零'])],(v,k)=>{
    const a=k?0:v+3,q=k?0:8;
    return [frame(9,9,342,138)+txt(180,39,k?'0×(x＋3)＝0×8':'x＋3＝8',315,ink,19)+
      barRow(73,'左边',a,0,11)+barRow(116,'右边',q,0,11)+rail(0,v,0,8),
      'x＝'+v+' 时，左边 '+a+rel(a,q)+' 右边 '+q+'。','x＝1 不满足原式，但满足 0＝0。两边同乘零会失去对 x 的限制，不能再除以零恢复。'];
  });
  travel('math.undo-equal-scaling','同乘零，还相等吗？','把 8＋4＝12 两边同时乘同一个数，观察取 0 的情形。','乘数',0,3,1,v=>[
    frame(9,9,342,138)+barRow(46,'左边',8*v,4*v,36)+barRow(93,'右边',12*v,0,36)+note(180,134,'(8＋4) × '+v+' ＝ 12 × '+v),
    '两边都得到 '+12*v+'，仍然相等。'+(v===0?'此时不能再除以乘数。':'可以再同除以这个非零数。'),'同乘 0 后仍有 0＝0。零不能作除数，不能用除以 0 还原。']);
  // Axis mapping uses the same ordinate for f(x) and the selected value.
  // A root is checked by substitution, independently of the drawn curve.
  const graph=(id,title,task,formula,f,lo,hi,start,increment,roots,why)=>{
    const X=x=>29+207*(x-lo)/(hi-lo),points=Array.from({length:121},(_,i)=>lo+(hi-lo)*i/120);
    const min=Math.min(-.5,...points.map(f)),max=Math.max(.5,...points.map(f)),Y=y=>127-98*(y-min)/(max-min);
    if(roots.some(x=>Math.abs(f(x))>1e-7||x<lo||x>hi))throw Error(id+' wrong root');
    add(id,title,task+' 拖动曲线上的点，观察纵坐标何时为零。',[R('x',lo,hi,start,'',increment)],(v,show)=>{
      const y=fmt(f(v),5),x=X(v),m=Y(y);
      return [frame(8,9,344,138)+l(22,Y(0),243,Y(0),ink,1.6)+l(X(0),20,X(0),136,ink,1.6)+
        r(Math.floor(hi-lo)+1,i=>l(X(lo+i),Y(0)-3,X(lo+i),Y(0)+3,ink,1.1))+
        wire(points.map(u=>[X(u),Y(f(u))]),jade,2.6)+l(x,Y(0),x,m,ochre,1.8,'4 3')+
        (show?roots.map(a=>d(X(a),Y(0),8,'none',coral,2)).join(''):'')+
        txt(294,41,formula,95,ink,14)+txt(294,79,'x＝'+v,96,blue,15)+txt(294,117,'y＝'+y,96,coral,15)+
        drag(0,bead(x,m,8,gold)+d(x,m,19,'transparent'),207/(hi-lo))+rail(0,v,lo,hi),
        'x＝'+v+' 时，y＝'+y+'。'+(y===0?'点在横轴上。':y>0?'点在横轴上方。':'点在横轴下方。'),why];
    });
  };
  graph('math.solve-a-linear-equation-by-reading-the-affine-zero','直线与横轴相交处读哪个数？','把 y＝4x−6 的值与零比较。','4x−6',x=>4*x-6,0,3,1,.1,[1.5],'交点的纵坐标为 0，横坐标 x＝1.5 就是解。4×1.5−6＝0。');
  graph('math.solve-a-shifted-square-equation-by-taking-both-real-square-roots','一个平方等于十六，有几种可能？','图像画的是 y＝(x−3)²−16。比较对称轴两侧。','(x−3)²−16',x=>(x-3)**2-16,-3,9,3,.5,[-1,7],'x−3 可能等于 4，也可能等于 −4。两解是 7 和 −1，代回去都得到 16。若平方等于负数，实数范围没有解。');
  graph('math.preserve-zero-factor-roots-when-a-variable-expression-is-cancelled','若先除以 x，会漏掉哪个交点？','画出 y＝4x²−6x。取 x＝0 时也要单独核对。','4x²−6x',x=>4*x*x-6*x,-1,2.5,1.5,.1,[0,1.5],'4x²−6x＝x(4x−6)。x＝0 或 x＝1.5 都是根，直接除以 x 会漏掉 0。');
  graph('math.distinguish-coincident-solutions-after-common-factor-extraction','两条求解路径能给出同一个根吗？','把 2x(x−3)＝6(x−3) 两边相减，得 y＝2(x−3)²。','2(x−3)²',x=>2*(x-3)**2,0,6,2,.25,[3],'两个因式都在 x＝3 时为零。曲线只在这一点接触横轴，只有一个不同的实数解。');
  graph('math.quadratic-zero-product','两个因式，哪一个等于零？','图像表示 y＝(x−6)(x＋2)。对照两个因式检查零点。','(x−6)(x＋2)',x=>(x-6)*(x+2),-4,8,1,.5,[-2,6],'x＝6 使第一因式为 0，x＝−2 使第二因式为 0。两者都是方程的根。');
  graph('math.test-candidate-quadratic-roots-and-use-a-known-root-as-a-constraint','代入 2、−4、4，哪一个能使左边为零？','图像表示 y＝x²−2x−8。用三个候选值检查横轴交点。','x²−2x−8',x=>x*x-2*x-8,-4,6,2,1,[-2,4],'三个候选值中，只有 4 使 16−8−8＝0。曲线还在 x＝−2 处过横轴，但它不在给出的三个候选值内。');
  graph('math.choose-a-quadratic-solution-method-from-the-equations-structure','平方直接开方，要保留几个符号？','观察 y＝(4x−1)²−9 的曲线。','(4x−1)²−9',x=>(4*x-1)**2-9,-1,1.5,0,.25,[-.5,1],'4x−1＝3 或 4x−1＝−3，得到 x＝1 或 x＝−0.5。');
  add('math.equation-degree-cancellation','矩形拆成正方形和一条长方形','黄色条宽为 3。拖动 x，比较拼成的面积和题中的 28。再看等式两边同时加平方项会怎样。',[R('边长 x',1,8,4),C('形式',['分块','移项','同加平方'])],(x,k)=>{
    const unit=12,X=25+unit*x,h=unit*x;
    return [frame(9,9,342,138)+b(25,130-h,h,h,mint,1,jade,1.4)+b(X,130-h,36,h,warm,1,ochre,1.4)+note(25+h/2,122-h,'x')+
      note(X+18,122-h,3)+txt(254,47,['x²＋3x＝28','x²＋3x−28＝0','2x²＋3x＝28＋x²'][k],173,ink,16)+
      txt(254,87,'面积 '+x*(x+3),157,blue,16)+note(254,126,'目标 28')+rail(0,x,1,8),
      'x＝'+x+' 时，x²＋3x＝'+x*(x+3)+'。'+(k===2?'两边新增的 x² 可以相消。':''),
      'x(x＋3) 展开为 x²＋3x，移项得 x²＋3x−28＝0。合并同类项后仍是二次方程。x＝4 时面积为 28。'];
  });
  add('math.supply-missing-corner-in-geometric-completion','把 8x 分成两条，角上还缺多少？','拖动 x 查看不同大小的正方形。点击右下角的方块，补上缺角。',[R('边长 x',2,8,6),C('拼图',['留出缺角','补齐'])],(x,k)=>{
    const h=x*11,w=44,X=20+h,Y=14+h;
    return [frame(9,8,342,140)+b(20,14,h,h,sky,1,blue,1.5)+b(X,14,w,h,mint,1,jade,1.5)+b(20,Y,h,w,mint,1,jade,1.5)+
      txt(20+h/2,19+h/2,'x²',h-4,ink,15)+txt(X+22,19+h/2,'4x',32,ink,14)+txt(20+h/2,Y+27,'4x',h-4,ink,14)+
      tap(1,1-k,b(X,Y,w,w,k?gold:ivory,1,ochre,1.8)+t(X+22,Y+28,k?'16':'?',ink,18))+
      txt(249,49,'x² ＋ 8x',163,ink,18)+txt(249,89,k?'＋ 4 × 4':'缺角边长 4',173,ochre,16)+
      txt(249,128,'面积 '+(x*x+8*x+16*k),160,jade,17)+rail(0,x,2,8),
      '两条长方形的宽都为 4。'+(k?'补齐后面积为 '+(x+4)**2+'。':'还缺一个边长为 4 的小正方形。'),
      '8x 平分成两条 4x，缺角面积为 4×4＝16。所以 x²＋8x＋16＝(x＋4)²。'];
  });
  transformEq('math.distinguish-rational-and-real-quadratic-factorizations','允许实数时，2 是哪个数的平方？','把平方差公式中的第二项还原为平方。这里比较恒等式两边。',[
    ['x²−2','x²−(√2)²','把 2 写成平方','√2 是实数'],['x²−2','(x−√2)(x＋√2)','平方差公式','两个一次因式的常数项互为相反数'],
    ['(x−√2)(x＋√2)','x²−2','展开核验','中间的一次项互相抵消']],'在实数范围，x²−2＝(x−√2)(x＋√2)。');
  const discriminant=(id,a,h,c,title,task,why,min,max)=>travel(id,title,task+' 拖动常数项 c。图中竖线标出判别式等于零时的 c。','常数 c',min,max,c,v=>{
    const delta=h*h-4*a*v,X=m=>37+286*(m-min)/(max-min),crit=h*h/(4*a);
    return [frame(9,9,342,138)+txt(180,35,'a＝'+a+'　b＝'+h+'　c＝'+v,314,ink,16)+
      txt(180,66,'Δ ＝ ('+h+')² − 4 × '+a+' × ('+v+') ＝ '+delta,315,blue,15)+
      l(37,104,323,104,teal,3)+l(X(crit),85,X(crit),122,coral,2.2)+d(X(v),104,9,gold,ink,1.5)+note(180,139,'临界值 c＝'+crit),
      'a 不等于零，Δ＝'+delta+'，'+(delta>0?'有两个不同实根。':delta===0?'有两个相等实根。':'没有实根。'),why];
  });
  discriminant('math.quadratic-discriminant-count',1,1,4,'不解方程，能看出有几个实根吗？','原方程 x²＋x＋4＝0。比较判别式与零。','c＝4 时，Δ＝1−16＝−15，小于零，所以没有实根。',-2,6);
  discriminant('math.evaluate-both-quadratic-formula-branches-with-signed-coefficients',2,-1,-3,'求根公式里，分母与判别式各是多少？','在 2x²−x−3＝0 中，固定系数 a 和 b，公式分母始终为 2a。','原题 c＝−3，公式分母 2a＝4。Δ＝1＋24＝25。两根为 (1±5)/4，即 1.5 和 −1。',-6,3);
  discriminant('math.combine-the-quadratic-condition-with-the-discriminant-when-a-parameter-varies',1,4,4,'什么时候两个实根相等？','核对 x²＋4x＋c＝0 中的参数 c。','a＝1 恒不为零。两个实根相等时 Δ＝16−4c＝0，所以 c＝4。若二次项系数也含参数，要另查它是否为零。',-4,16);
  steps('math.recognize-a-quadratic-equation-after-collecting-terms','整理后还剩一个未知数的平方吗？','点开原题的三个式子，先看未知数个数，再看整理后的最高次数。',['含 x、y','平方相消','保留平方'],k=>{
    const a=['x²＋y＝7','x²＋2＝x²＋3x','4x²−3x＝7'][k],q=['x²＋y−7＝0','2−3x＝0','4x²−3x−7＝0'][k];
    return [frame(9,9,342,138)+txt(180,42,a,310,ink,18)+arrow([180,54],[180,78])+txt(180,108,q,317,jade,19)+
      note(180,134,['有两个未知数','二次项已抵消','二次项系数为 4'][k]),
      ['x 和 y 都是未知数，不是一元方程。','移项后只余一次项和常数项。','整理后只含 x，最高次数是 2。'][k],
      '4x²−3x＝7 整理得 4x²−3x−7＝0，符合一元二次方程的定义。'];
  });
  steps('math.read-signed-quadratic-coefficients-including-zero-terms','缺少一次项，b 写成什么？','把 −5x²＋7＝0 补成完整三项，逐项读取带符号的系数。',['二次项','一次项','常数项'],k=>[
    pairs(3,j=>frame(-51,11,102,132,j===k?ivory:paper)+t(0,52,['−5x²','＋0x','＋7'][j],ink,19)+
      arrow([0,65],[0,85])+tag(0,113,['a＝−5','b＝0','c＝7'][j],k===j?ochre:blue,83)),
    ['负号是系数的一部分。','虽然没写一次项，但系数是 0。','移到同一边后读常数项。'][k],'写成 −5x²＋0x＋7＝0，所以 a＝−5，b＝0，c＝7。']);
  transformEq('math.complete-a-monic-quadratic-square-using-the-signed-half-coefficient','配方时要添多少？','观察 x²−10x＝6 左边的一次项。',[
    ['x²−10x','6','原式','一次项系数的一半是 −5'],['x²−10x＋25','31','两边同时加 25','(−5)²＝25'],['(x−5)²','31','整理为完全平方','展开验证中间一项']],'(x−5)²＝x²−10x＋25。两边都要加 25，不能只改左边。');
  transformEq('math.normalize-the-leading-coefficient-before-completing-a-square','二次项系数为 2，怎样配方？','同除以 2 后，再看一次项系数。',[
    ['2x²＋8x','10','原方程','先把二次项系数化成 1'],['x²＋4x','5','两边同除以 2','一次项系数变成 4'],['x²＋4x＋4','9','两边同时加 4','4 的一半再平方得到 4'],['(x＋2)²','9','整理为完全平方','两边相等关系保持不变']],'配方得到 (x＋2)²＝9，故 x＝1 或 x＝−5。');
  transformEq('math.derive-the-quadratic-formula-from-an-integer-scaled-square','从一般式看判别式怎样出现','已知 a≠0。移去常数项，再核对两边配方过程。',[
    ['ax²＋bx','−c','把常数项移到右边','前提是 a 不为零'],['4a²x²＋4abx','−4ac','两边同乘 4a','首项是 (2ax)²'],
    ['4a²x²＋4abx＋b²','b²−4ac','两边同时加 b²','中间一项为 2×2ax×b'],['(2ax＋b)²','b²−4ac','整理成完全平方','右边就是判别式']],'乘 4a 后还需要两边同时加 b²，才能把左边写成 (2ax＋b)²。');
  const rootsVieta=(id,x1,x2,task,why)=>add(id,'拖动两个根，观察一次项和常数项',task+' 图上系数已经化为首项为 1 的形式。',[R('第一个根',-6,6,x1),R('第二个根',-6,6,x2)],(u,v)=>{
    const h=-u-v,c=u*v,expr='x²'+(h?(h>0?'＋':'−')+(Math.abs(h)===1?'':Math.abs(h))+'x':'')+(c?(c>0?'＋':'−')+Math.abs(c):'')+'＝0',X=a=>180+22*a;
    return [frame(9,9,342,138)+txt(180,32,expr,310,ink,17)+l(48,86,312,86,ink,2)+r(13,i=>l(48+i*22,81,48+i*22,91,ink,1.2))+
      l(X(u),61,X(u),86,blue,2)+l(X(v),86,X(v),114,teal,2)+grip(X(u),61,0,22)+grip(X(v),114,1,22)+
      pair(93,174,'和 '+(u+v),blue)+pair(267,174,'积 '+c,jade),
      '两根为 '+u+' 和 '+v+'，一次项系数是两根之和的相反数 '+h+'，常数项为 '+c+'。',why];
  });
  transformEq('math.compute-root-sum-and-product-from-normalized-quadratic-coefficients','不用解出两个根，怎样读出和与积？','按一般式找 a、b、c，再把首项系数化成 1。',[
    ['3x²−6x−12','0','原式','a＝3，b＝−6，c＝−12'],['x²−2x−4','0','两边同除以 3','一次项系数 −2，常数项 −4'],
    ['(x−x₁)(x−x₂)','0','写成两个一次因式','和等于 2，积等于 −4']],'由根与系数的关系，x₁＋x₂＝−b/a＝2，x₁x₂＝c/a＝−4。');
  rootsVieta('math.build-a-quadratic-equation-from-given-roots-with-an-optional-scale',2,-3,'让两个根分别是 2 与 −3，观察方程的系数。','两根之和是 −1，乘积 −6。首项系数为 1 时，方程为 x²＋x−6＝0。');
  rootsVieta('math.use-root-sum-and-product-to-infer-signs-or-symmetric-values',-2,-3,'尝试保持两根之积为正、和为负，看两根各是什么符号。','两个实根的积为正说明同号且都不为零。和为负，所以两根都为负。');
  rootsVieta('math.recover-the-linear-coefficient-from-one-root-and-the-product',3,-4,'保持第一根是 3，改变第二根，观察何时常数项等于 −12。','3 与另一根的乘积是 −12，所以另一根为 −4，方程是 x²＋x−12＝0。');
  const fence=(id,wall,task,why)=>travel(id,wall?'一边靠墙，哪三条边用网？':'周长固定，面积怎样变化？',task+' 拖动边长 x，图形按相同比例绘制。','边长 x',1,wall?9:12,wall?4:5,v=>{
    const q=wall?20-2*v:13-v,scale=wall?10:9,x=118-q*scale/2,y=80-v*scale/2,w=q*scale,h=v*scale;
    return [frame(9,9,342,138)+b(x,y,w,h,mint,0,jade,3)+
      (wall?l(20,y,216,y,ink,8)+r(10,i=>l(25+20*i,y-3,31+20*i,y+3,paper,1)):'')+
      txt(279,42,'另一边 '+q+' 米',118,ink,14)+txt(279,81,v+' × '+q+' ＝ '+v*q,114,jade,15)+note(279,119,'目标 '+(wall?48:40)),
      '两边长 '+v+' 米和 '+q+' 米，面积为 '+v*q+' 平方米。'+(wall?'最上边黑线是墙，不用网。':'四条边的和是 26 米。'),why];
  },'米');
  fence('math.recover-rectangle-dimensions-from-fixed-perimeter-and-area',false,'矩形周长 26 米，面积 40 平方米。','两邻边之和是 13 米。x(13−x)＝40，解得 x＝5 或 8，两种情况只是邻边互换。');
  fence('math.wall-fence-equation',true,'20 米围网只围三边，x 是垂直于墙的边。','平行于墙的网长 20−2x。x(20−2x)＝48，0＜x＜10。x＝4 或 6 都可行。');
  travel('math.test-the-rounding-of-an-irrational-quadratic-root-against-the-original-equation','把近似根代回去，差值有多大？','用整数百分位计算平方。拖动 x 的百分位，核对 1.41 与 1.42。','x',1.4,1.43,1.41,v=>{
    const raw=Math.round(v*100)**2,delta=20000-raw,x=n=>37+286*(n-19600)/(20449-19600);
    return [frame(9,9,342,138)+t(180,42,v+'² ＝ '+(raw/10000).toFixed(4),ink,19)+l(37,87,323,87,jade,2)+l(x(20000),65,x(20000),109,ink,2)+
      d(x(raw),87,9,gold,ink,2)+note(180,134,'黑线表示目标 2'),
      '平方比 2 '+(delta>0?'小':'大')+(Math.abs(delta)/10000).toFixed(4)+'。','1.41²＝1.9881，2−1.9881＝0.0119。保留两位小数的正根是近似值。'];
  },'',.01);
  return labs;
})();
