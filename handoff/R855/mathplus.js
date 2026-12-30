// These manipulatives have their own numbers and never read a marked response.
// Parts are counted as integers. Only the display helper reduces a ratio.
const mathPlusLabs=(()=>{
  const {labs,lab,range:R,choose:C,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,ivory,paper,
    rect,dot,line,path,txt,place,repeat,pill,tap,grip,chip,person,card}=projectLabKit('math-plus');
  function task(key,title,model,question,controls,check,draw){
    const id='math.'+key;
    if(labs[id])throw Error('Duplicate workshop '+id);
    lab(id,title,model,question,controls,check,(values,shown)=>{
      const [art,info,why]=draw(values,shown);
      return [rect(0,0,360,200,'#f2f8f7',0)+art,info,why];
    });
  }
  const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
  const F=(n,d)=>n+'/'+d;
  function frac(n,d){
    const f=gcd(n,d);
    return d===f?String(n/d):F(n/f,d/f);
  }
  function mixed(n,d){
    const m=Math.floor(n/d);
    return m&&n%d?m+' 又 '+frac(n%d,d):frac(n,d);
  }
  const cmp=(n,m)=>n===m?'＝':n<m?'＜':'＞';
  const short=n=>Number(n.toFixed(4));
  const times=(k,fn)=>Array.from({length:k},(_,i)=>fn(i));
  const dark='#154c60',slate='#526c79',aqua='#297f97',lime='#96c966',sand='#f4dcaa',grape='#7757a0';
  const cnum=n=>'零一二三四五六七八九十'[n]||'十'+'一二三四五六七八九'[n-11];
  const word=(n,d)=>cnum(d)+'分之'+cnum(n);
  const ratio=(x,y,n,d,c=ink,w=34)=>txt(x,y-6,n,c,17)+line(x-w/2,y,x+w/2,y,c,2)+txt(x,y+19,d,c,17);
  const tag=(x,y,t,c=ink)=>txt(x,y,t,c,14);
  const centre=(t,y=179,c=dark)=>txt(180,y,t,c,16);
  const note=(x,y,t)=>txt(x,y,t,slate,13);
  const via=(x,y,u,v,c=teal,w=2)=>line(x,y,u,v,c,w)+place(u,v,path('M2 0L-9 -5L-9 5Z',c),1,Math.atan2(v-y,u-x)*180/Math.PI);
  const track=(x,y,w,i,value,min,max)=>line(x,y,x+w,y,'#bfd5d3',6)+line(x,y,x+w*(value-min)/(max-min),y,jade,6)+grip(x+w*(value-min)/(max-min),y,i,w/(max-min));
  const rail=(i,v,lo,hi,y=173)=>track(30,y,300,i,v,lo,hi);
  const mark=(x,y,w,c)=>line(x,y,x+w,y,c,2)+line(x,y-4,x,y+4,c)+line(x+w,y-4,x+w,y+4,c);
  // A strip may be partitioned into units, colored intervals, or groups.
  const cells=(x,y,w,h,d,paint,action=null)=>repeat(d,i=>{
    const a=x+w*i/d,b=x+w*(i+1)/d;
    const g=rect(a,y,b-a,h,paint(i),0,'#477776',Math.min(.9,w/d/7));
    return action?action(i,g):g;
  });
  const bar=(x,y,w,h,d,n,c=teal,rest=paper,action)=>cells(x,y,w,h,d,i=>i<n?c:rest,action);
  const pick=(i,max=Infinity)=>(k,g)=>k<max?tap(i,k+1,g):g;
  const segment=(x,y,w,d,n,c=jade)=>bar(x,y,w,25,d,n,c);
  const ruler=(x,y,w,n,interval=1)=>line(x,y,x+w,y,ink)+repeat(n+1,i=>line(x+i*w/n,y-4,x+i*w/n,y+(i%interval===0?10:4),ink,i%interval===0?2:1));
  const table=(x,y,widths,rows,selected=-1,h=32)=>repeat(rows.length,r=>{
    let x0=x;
    return repeat(widths.length,c=>{
      const w=widths[c],a=x0;x0+=w;
      return rect(a,y+h*r,w,h,!r?dark:r===selected?mint:paper,2,'#c5dcd8')+txt(a+w/2,y+h*r+h/2+5,rows[r][c],!r?paper:ink,14);
    });
  });
  const matrix=(x,y,cols,rows,s,paint,select)=>repeat(cols*rows,i=>{
    const col=i%cols,row=Math.floor(i/cols);
    const shape=rect(x+s*col,y+s*row,s,s,paint(i,col,row),1,'#477776',.8);
    return select?select(i,shape):shape;
  });
  const marble=(x,y,r,c)=>dot(x,y,r,c,ink,1)+dot(x-r*.33,y-r*.35,r*.27,'#ffffffaa');
  const pile=(x,y,count,across,s,color)=>repeat(count,i=>marble(x+s*(i%across),y+s*Math.floor(i/across),s*.38,color(i)));
  const graph=(y,t,v,max,c)=>txt(83,y+16,t,ink,14,'end')+rect(96,y,193,22,'#dceae9',4)+rect(96,y,193*v/max,22,c,4)+txt(299,y+16,short(v),ink,14,'start');
  const row=(y,t,n,d,c,show,f=F(n,d))=>txt(19,y+18,t,ink,14,'start')+bar(83,y,195,26,d,n,c)+txt(318,y+18,show?f:'？',ink,15);
  const glass=(x,y,w,h,d,n,c)=>rect(x,y,w,h,paper,5)+rect(x,y+h-h*n/d,w,h*n/d,c,3)+
    path('M'+x+' '+y+'v'+h+'h'+w+'v-'+h,'none',ink,2)+repeat(d-1,i=>line(x,y+(i+1)*h/d,x+9,y+(i+1)*h/d,ink,1.3));
  const ticks=(x,y,w,d,h=30)=>repeat(d+1,i=>line(x+i*w/d,y,x+i*w/d,y+h,ink,1.4));
  const point=(x,y,r,t,c)=>dot(x,y,r,c,ink,1)+txt(x,y+5,t,paper,14);

  // What counts as one whole?
  task('fraction-numerator-counting-unit','给彩带装上份数计数器','count-units','点一格取到那里，或拖动金色把手。再把每格换成不同大小的一份。',[C('每格',['1/6','1/8','1/10'],1),R('取几格',1,6,4)],'数单位分数',([k,n],show)=>{
    const d=6+2*k;
    return [centre('每格 '+F(1,d),29)+bar(28,50,304,42,d,n,teal,paper,pick(1,6))+repeat(n,i=>txt(28+(i+.5)*304/d,76,i+1,paper,15))+
      mark(28,105,n*304/d,ochre)+centre(show?n+' 个 '+F(1,d)+' 合成 '+F(n,d):'分子在数什么？',136)+rail(1,n,1,6),
      '每份是整条的 '+F(1,d)+'，取了 '+n+' 份。','分母 '+d+' 记录一整条有多少份，分子 '+n+' 数出了取的份数。'];
  });
  task('reconstruct-a-fraction-from-a-gap-between-its-terms','分数线上下隔几格','numerator-gap','已知一个数和两数的差，拖动差值，看哪一头要增加。',[C('已知条件',['分子是 5','分母是 9']),R('分母比分子多',1,6,3)],'代回条件',([top,gap],show)=>{
    const d=top?9:5+gap,n=d-gap;
    return [tag(69,30,'分子')+bar(25,43,220,29,11,n,jade)+tag(69,100,'分母')+bar(25,111,220,29,11,d,blue)+
      mark(25+20*n,85,gap*20,ochre)+txt(25+20*n+gap*10,81,'多 '+gap,ochre,12)+ratio(301,91,top&&!show?'？':n,!top&&!show?'？':d)+rail(1,gap,1,6),
      (top?'分母是 9':'分子是 5')+'，相差 '+gap+'。',d+' − '+n+' ＝ '+gap+'，所求分数是 '+F(n,d)+'。分母较大，已知它时用减法求分子。'];
  });
  task('fraction-boundary-one','拼满第一张算不算','cross-a-whole','把等大的小片从左边开始装。试着让第一张刚好填满。',[C('每张',['5 片','6 片','7 片']),R('已有小片',1,10,5)],'查第一张的边界',([k,n],show)=>{
    const d=5+k;
    return [repeat(2,i=>card(17+167*i,14,157,106)+txt(95+167*i,39,'第 '+(i+1)+' 张')+bar(27+167*i,53,137,49,d,Math.max(0,n-i*d),i?gold:teal))+
      centre(show?F(n,d)+' '+cmp(n,d)+' 1':'每张需要 '+d+' 片',146)+rail(1,n,1,10),'已有 '+n+' 个 '+F(1,d)+'。',n<d?'还缺 '+(d-n)+' 片才够一张。':n===d?'刚好一整张，分子等于分母时也是假分数。':'一张已满，另外还有 '+(n-d)+' 片。'];
  });
  task('subdivide-for-sharing','原来三小段，怎样再平分','refine-share','纸带长 3/4 米。把每个四分之一米再均分，追踪每位同学各拿了哪些小段。',[R('人数',2,5,2,'人'),C('看谁的',['第一人','最后一人'])],'拼起一人的份',([n,end],show)=>{
    const index=end?n-1:0;
    return [centre('整把尺长 1 米',24)+bar(28,38,304,30,4,3,sky)+
      cells(28,84,304,31,4*n,i=>i>=3*n?paper:i%n===index?gold:teal)+ticks(28,84,304,4,31)+
      segment(28,127,304,4*n,3,orange)+rail(0,n,2,5),
      n+' 人均分，金色是第 '+(index+1)+' 人拿到的小段。'+(show?'每段 '+F(1,4*n)+' 米。':''),'每人从原来三段中各取一小段，合起来是 '+F(3,4*n)+' 米，乘 '+n+' 就回到 3/4 米。'];
  });
  task('check-two-equal-paper-parts-by-folding-or-rearranging','让两片纸叠在一起','match-halves','点选剪开的位置，再把右边那片翻到左边，看两边能不能完全叠齐。',[C('剪开位置',['靠左','正中','靠右'],0),C('看纸片',['摊开','叠起来'])],'核对两片',([k,fold],show)=>{
    const left=2+k,right=6-left;
    return [fold?rect(58,40,61*left,96,teal,0,ink)+rect(58,40,61*right,96,'#ffcc6099',0,ochre,2)+ticks(58,40,61*Math.max(left,right),Math.max(left,right),96)+
      (show?line(58+Math.min(left,right)*61,29,58+Math.min(left,right)*61,148,coral,3,'5 4'):''):
      cells(39,42,282,96,6,i=>i<left?teal:gold)+line(39+47*left,28,39+47*left,150,ink,3,'5 4')+
      repeat(3,i=>tap(0,i,dot(39+47*(2+i),28,9,i===k?orange:paper,ink))),
      '左片占 '+left+' 格，右片占 '+right+' 格。'+(fold?'两片的左边已对齐。':'虚线是剪开的位置。'),left===right?'两片都占三格，完全一样大，每片都是一半。':'多出来的格子没有同伴。剪成了两片，大小还不一样。'];
  });
  task('fraction-same-label-different-whole','两盒各取一半','different-wholes','金色是各盒取出的一半。拖动乙盒的容量，把两盒取出的数量放在一起看。',[R('乙盒总数',4,16,12,'粒',2),C('摆法',['各放盒里','取出排齐'])],'比较实际粒数',([b,only],show)=>{
    const a=[10,b];
    return [repeat(2,i=>card(14,12+70*i,332,61)+tag(44,47+70*i,i?'乙盒':'甲盒')+pile(94,only?42+70*i:30+70*i,only?a[i]/2:a[i],a[i]/2,25,k=>k<a[i]/2?gold:teal)+
      txt(312,47+70*i,show?a[i]/2+' 粒':'一半'))+rail(0,b,4,16),
      '甲有 10 粒，乙有 '+b+' 粒。'+(only?'已经取出。':'各涂亮一半。'),'取出的粒数为 5 '+cmp(10,b)+' '+b/2+'。同样取一半，实际粒数由原来一盒有多少决定。'];
  });

  task('fraction-unit','分成几块与平均分','equal-areas','先把长方形平均分，再移一条分割线。看第一块还能不能代表原来的单位分数。',[R('分块数',2,6,4),C('第一条线',['原位','左移','右移'])],'核实等分',([d,k],show)=>{
    const w=300/d,x=w+(k===1?-.3:k?.3:0)*w;
    return [centre('共 '+d+' 块',26)+rect(30,45,300,61,paper,0,ink)+rect(30,45,x,61,gold,0,ink)+
      repeat(d-2,i=>line(30+w*(i+2),45,30+w*(i+2),106,ink))+line(30+x,35,30+x,113,coral,3)+
      (show?bar(30,120,300,22,d,1,teal):mark(30,130,w,teal))+rail(0,d,2,6),
      '按 '+d+' 块分，第一块'+['和原来一样宽。','变窄。','变宽。'][k],k?'金色块和等分时的一块不一样大，不能只按块数写成 '+F(1,d)+'。':'每块等宽又等高，每一块都是整张的 '+F(1,d)+'。'];
  });
  task('occupied-tray-fraction','装了几枚，能装几枚','occupied-slots','印章盒里有 4 枚红章。改变蓝章数，再点选要圈住的整体。',[R('蓝章',2,8,5,'枚'),C('比较对象',['全部印章','全部位置'])],'圈出分母',([n,holes],show)=>{
    const d=holes?12:n+4;
    return [repeat(12,i=>{
      const x=30+i%6*40,y=46+Math.floor(i/6)*42;
      return rect(x-18,y-18,36,36,i<d?mint:paper,6,i<d?jade:'#c0d4d2',2)+(i<n+4?marble(x,y,13,i<4?orange:blue):txt(x,y+5,'空',slate,13));
    })+ratio(299,69,4,show?d:'？')+centre(holes?'空位也计入':'只数实物',136)+rail(0,n,2,8),
      '蓝章 '+n+' 枚，空位 '+(8-n)+' 个。绿色边框表示'+(holes?'所有位置。':'所有印章。'),'红章占'+(holes?'全部位置':'全部印章')+'的 '+F(4,d)+'。分子相同，分母由所问的整体确定。'];
  });
  task('pep3a-compare-count','球筐的两栏记录','audit-count','全筐 20 个球，平均分成 5 组。改变红球组数，再试填右边记录，检查两栏。',[R('红球组数',1,5,2),R('填入红球数',0,20,9,'个')],'查记录',([g,n],show)=>{
    const a=repeat(5,i=>tap(0,i+1,rect(19+i*65,17,60,59,i<g?sand:sky,8)+pile(37+i*65,34,4,2,24,()=>i<g?orange:blue)));
    return [a+table(25,86,[100,102,108],[['红球占比','填入','核对'],[F(g,5),n+' 个',show?4*g+' 个':'？']],1,28)+rail(1,n,0,20),
      '红球占 '+F(g,5)+'，记录为 '+n+' 个。',(4*g===n?'两栏相符。':'请修正个数。')+'每组 20 ÷ 5 ＝ 4 个，'+g+' 组共 '+4*g+' 个。'];
  });
  task('pep3a-fraction-name','听读顺序和书写位置','read-fraction','一块纸分成六等份。改动取出的份数，再选择先读分数线上还是线下。',[R('取几份',1,5,2),C('从哪里读',['分数线上','分数线下'])],'听读顺序核对',([n,bottom],show)=>{
    return [bar(29,35,181,56,6,n,teal,paper,pick(0,5))+ratio(286,62,n,6)+dot(315,bottom?75:51,6,orange)+
      centre(bottom?word(n,6):word(6,n),129)+rail(0,n,1,5),'你先读了'+(bottom?'分母。':'分子。')+'取 '+n+' 份。',(bottom?'顺序正确。':'先读线下的六。')+'应读“'+word(n,6)+'”，分子 '+n+' 在上面。'];
  });
  task('pep3a-fraction-team','一本一本分，还是先分组','group-then-take','四组平分一摞本子。点选前几组，把这几组和余下的重新合起来。',[R('本子总数',20,80,36,'本',4),R('取前几组',1,4,3)],'核对分与合',([n,k],show)=>{
    const unit=n/4;
    return [repeat(4,i=>tap(1,i+1,repeat(unit,j=>rect(23+i*81,110-j*4,68,4,i<k?teal:sky,1,ink,.6))+txt(57+i*81,136,show?unit+' 本':'一组')))+
      mark(23,19,81*k-13,ochre)+rail(0,n,20,80),n+' 本，四组平分，先取 '+k+' 组。','每组 '+unit+' 本，取走 '+k*unit+' 本，余下 '+(4-k)*unit+' 本，合起来仍是 '+n+' 本。'];
  });
  task('pep3a-panel-grid','散在两处的作品栏','scattered-cells','报纸有 24 个等大格。改变右下角文章占用的格数，再将两处作品栏集中看看。',[R('第二处作品',1,8,4,'格'),C('排版',['分散','集中'])],'按格数汇总',([n,together],show)=>{
    return [matrix(25,19,6,4,31,i=>(together?i<n+5:i<5||i>=24-n)?teal:paper)+ratio(277,72,show?5+n:'？',24)+tag(277,124,'作品栏')+rail(0,n,1,8),
      '一处 5 格，另一处 '+n+' 格，'+(together?'排在一起。':'分居两角。'),'作品栏占 '+F(5+n,24)+'。只是调整位置时，两处合计的面积不变。'];
  });
  task('preserve-a-fraction-when-moving-coloured-parts','换位置和换颜色','swap-vs-paint','花边上有四块红片。点选一块再操作，看看红片数有没有改变。',[R('选第几块',1,8,6),C('动作',['和首块交换','翻成另一色'])],'重新数红片',([j,k],show)=>{
    const first=[1,0,1,1,0,0,1,0],a=first.slice();
    if(k)a[j-1]=1-a[j-1];else [a[0],a[j-1]]=[a[j-1],a[0]];
    const n=a.reduce((p,v)=>p+v,0);
    return [repeat(2,r=>cells(22,32+68*r,260,34,8,i=>(r?a:first)[i]?orange:paper,pick(0))+tag(319,54+68*r,!r?'4/8':show?F(n,8):'？'))+
      rect(22+(j-1)*32.5,26,32.5,114,'none',3,ink,2)+rail(0,j,1,8),
      '第 '+j+' 块，'+(k?'翻色。':'与第一块换位。'),(k?'翻色后重新数有 '+n+' 块红色。':'换位前后红片仍有四块。')+'占整条的 '+F(n,8)+'。'];
  });
  task('reconcile-equal-parts-with-a-change-in-grouping-of-one-whole','把一份放大看','refined-unit','先取两格，逐步细分同一根纸带。虚线框一直圈着原来的一格。',[C('原来分成',['4 格','5 格']),R('每格再分',1,5,3,'份')],'对比新旧单位',([k,n],show)=>{
    const d=4+k;
    return [bar(25,18,310,36,d,2,blue)+bar(25,77,310,36,d*n,2*n,teal)+
      rect(25,12,310/d,106,'none',2,ochre,2)+rect(25,77,310/d/n,36,gold,0,ochre)+
      centre(show?F(2,d)+' ＝ '+F(2*n,d*n):'金色是一小格',143)+rail(1,n,1,5),
      '原来每格 '+F(1,d)+'，现在每格分成 '+n+' 份。','新单位是 '+F(1,d*n)+'，每份是原来的 '+F(1,n)+'。原来的两格改数为 '+2*n+' 小格。'];
  });
  task('choose-a-fractional-unit-from-the-rate-between-measures','一大单位里装几份','units-as-fractions','在同一位置放进若干小单位，切换长度、质量和钱数。放大尺显示前十个小单位。',[R('小单位个数',1,10,7),C('单位',['分米 → 米','厘米 → 米','克 → 千克','角 → 元'])],'按进率写分数',([n,k],show)=>{
    const d=[10,100,1000,10][k],u=['分米','厘米','克','角'][k],v=['米','米','千克','元'][k];
    return [centre('1 '+v+' 含 '+d+' '+u,26)+rect(21,42,318,16,paper)+rect(21,42,318*n/d,16,jade,0)+
      bar(21,81,210,29,10,n,teal,paper,pick(0))+note(126,136,'前 10 '+u)+ratio(275,102,n,show?d:'？')+txt(323,107,v)+rail(0,n,1,10),
      '正在把 '+n+' '+u+' 换为 '+v+'。',n+' '+u+' ＝ '+F(n,d)+' '+v+'。分母看进率，不能一律用 10。'];
  });
  task('coin-batch-mass','十枚代币的零点几克','tenths-regroup','每枚有 2 整克，另有几份十分之一克。拖动改变小数部分，观察怎样合成整克。',[R('每枚另有',1,9,4,'个十分之一克'),C('看哪一组',['按枚分行','按整克分列'])],'核对十枚',([n,k],show)=>{
    return [matrix(20,14,10,10,14,(i,x,y)=>x<n?(k?x:y)%2?teal:gold:paper)+
      tag(249,37,'每枚 2.'+n+' 克')+tag(249,72,'另有 '+10*n+' 小格')+tag(249,104,'十格合 1 克')+tag(249,136,show?'总重 '+(20+n)+' 克':'合计多少克？')+rail(0,n,1,9,177),
      '十枚，每枚 2.'+n+' 克，颜色按'+(k?'整克。':'代币。'),'十枚共有 20 整克和 '+n*10+' 个十分之一克，即 20 ＋ '+n+' ＝ '+(20+n)+' 克。'];
  });
  task('find-several-equal-groups-from-a-total-and-a-fraction','给旗队分方阵','flags-fraction','每竖列是一份，六列共组成一个方阵。调节总数或取走的列数。',[R('全队旗数',12,30,18,'面',6),R('取出列数',1,6,4)],'先除再乘',([n,k],show)=>{
    return [repeat(6,i=>tap(1,i+1,repeat(n/6,j=>place(31+i*54,14+j*23,line(0,0,0,19,ink)+path('M0 0H25L17 7L25 13H0Z',i<k?orange:'#accdd8')))))+
      centre(show?n+' ÷ 6 × '+k+' ＝ '+n*k/6:'取全队的 '+F(k,6),142)+rail(0,n,12,30),n+' 面平均排六列，取 '+k+' 列。','每列 '+n/6+' 面，取 '+k+' 列就是 '+n*k/6+' 面。'];
  });
  task('name-a-fraction-of-a-collection-by-counting-equal-groups','杯数能代表棋子数吗','equal-groups','四杯共有 16 枚棋子。试着把第一杯中的两枚移到最后一杯，再看前几杯。',[R('取前几杯',1,3,2),C('分装',['每杯一样多','移动两枚'])],'查两种份额',([k,move],show)=>{
    const amounts=move?[2,4,4,6]:[4,4,4,4],n=k*4-2*move;
    return [repeat(4,i=>pick(0,3)(i,glass(27+i*81,26,61,80,1,i<k?1:0,i<k?mint:paper)+repeat(amounts[i],j=>marble(46+i*81+22*(j%2),91-23*Math.floor(j/2),9,i<k?orange:blue))))+
      centre(show?F(k,4)+' '+cmp(4*k,n)+' '+F(n,16):'取前 '+k+' 杯',139)+rail(0,k,1,3),
      '四杯依次装 '+amounts.join('、')+' 枚。取 '+k+' 杯。','杯数占 '+F(k,4)+'，棋子占 '+F(n,16)+'。'+(move?'各杯数量不等，不能直接用杯数表示。':'每杯一样多，两者相等。')];
  });
  task('pep4a-scale-talk','给一亿份装一把放大尺','tiny-scale','把 1 米平均分成一亿份。每次放大 100 倍，只看上一步最左边的百分之一。',[R('放大次数',0,4,2,'次')],'读最小一格',([n],show)=>{
    const q=100**(4-n);
    return [centre('这一屏含 '+q+' 份',28)+(n<4?matrix(20,45,10,10,11,i=>i===0?gold:mint):rect(20,45,110,110,gold,4,ink))+via(145,95,188,95)+
      txt(264,66,n<4?'金色占本屏':'已到一小份')+txt(264,101,n<4?'1/100':'整屏观察',jade,17)+txt(264,135,show?'1/'+100**n+' 米':'等于多少米？')+rail(0,n,0,4,178),
      '放大 '+n+' 次，本屏表示原来的 '+frac(1,100**n)+'。','这一屏长 '+frac(1,100**n)+' 米，含 '+q+' 份。'+(n<4?'再放大后只保留其中 '+q/100+' 份。':'一份长 1/100000000 米。')];
  });

  task('reverse-a-unit-fraction-to-state-a-whole-number-multiple','一小组复制几次','copies-from-share','金色一组占全部的几分之一。改变组数和每组的棋子，比较倍数。',[R('相同组数',2,7,5),R('每组',2,4,3,'枚')],'把分数反过来说',([d,n],show)=>[
    repeat(d,i=>rect(19+i*46,9,42,106,i?mint:sand)+pile(40+i*46,26,n,1,24,()=>i?teal:orange))+
    centre(show?n*d+' ÷ '+n+' ＝ '+d:'金色占 '+F(1,d),143)+rail(0,d,2,7),
    '共 '+n*d+' 枚，每组 '+n+' 枚。','金色组占 '+F(1,d)+'。全部可分成这样的 '+d+' 组，全部是金色的 '+d+' 倍。']);
  task('select-a-full-time-cycle-for-a-fractional-duration','时间的分母在哪里','calendar-unit','点选开放时间的末格。切换周历、年历，检查小格代表的是天还是月。',[R('开放格数',1,7,4),C('完整周期',['一周','一年'])],'核对时间单位',([n,k],show)=>{
    const d=k?12:7,u=k?'月':'天';
    return [repeat(d,i=>{const x=25+(i%6)*52,y=15+54*Math.floor(i/6);return (i<7?tap:(_,__,shape)=>shape)(0,i+1,rect(x,y,48,48,i<n?teal:paper,6,ink)+txt(x+24,y+29,k?i+1+'月':'一二三四五六日'[i],i<n?paper:ink))})+
      centre(show?F(n,d):'共 '+d+' '+u,144)+rail(0,n,1,7),
      '按'+u+'数，共开放 '+n+' 格。','完整周期共有 '+d+' 格，开放占 '+F(n,d)+'。按月数统计没有把每个月当成同样多天。'];
  });
  task('translate-spoken-fraction-into-unit-and-count','按口令放数字','write-what-you-read','拖动更换口令，再给两个数字选择书写位置。',[R('分之前的数',7,12,9),C('第一个数放在',['上方','下方'])],'读回去核对',([d,below],show)=>[
    card(15,13,179,119)+txt(104,47,'口令')+txt(104,86,word(4,d),jade,19)+via(204,72,235,72)+ratio(286,72,below?4:d,below?d:4)+
    (show?note(285,132,below?'位置正确':'上下放反'):'')+rail(0,d,7,12),
    word(4,d)+'，先听到的数放在'+(below?'下方。':'上方。'),'“分之”前的 '+d+' 指平均分成的份数，放在下面。正确记录是 '+F(4,d)+'。']);
  task('update-both-counts-of-a-fraction-after-adding-an-item','往盒里添珠子','change-set','原有 3 颗蓝珠、5 颗白珠。试着添加不同颜色，追踪蓝珠和总数。',[R('添加',1,4,2,'颗'),C('新增颜色',['蓝珠','白珠'])],'更新两处计数',([n,k],show)=>{
    const b=k?3:3+n;
    return [rect(19,30,195,48,mint)+rect(214,30,123,48,sand)+pile(34,54,8,8,23,i=>i<3?blue:paper)+pile(232,54,n,4,26,()=>k?paper:blue)+
      txt(111,105,'原有 3/8')+txt(270,105,'新增 '+n+' 颗')+centre(show?'现在蓝珠占 '+F(b,8+n):'哪些数要改？',139)+rail(0,n,1,4),
      '新添 '+n+' 颗'+(k?'白':'蓝')+'珠。','总数变成 '+(8+n)+'，蓝珠有 '+b+' 颗，占 '+F(b,8+n)+'。'];
  });
  task('bnu-five-lower-nested-cut','双向涂色的交集','overpaint','给整张纸左侧几列涂黄，再在上面几行加点。只数同时有颜色和点的格子。',[R('涂色列数',1,4,3),R('加点行数',1,3,2)],'检查重叠部分',([n,m],show)=>[
    matrix(22,18,5,4,33,(i,x,y)=>x<n?show&&y<m?orange:gold:paper)+repeat(m*5,i=>dot(38.5+33*(i%5),34.5+33*Math.floor(i/5),5,blue))+
    tag(271,42,'左 '+F(n,5))+tag(271,77,'上 '+F(m,4))+ratio(271,119,show?n*m:'？',20)+rail(0,n,1,4,178),
    '涂 '+n+' 列，加点 '+m+' 行。','两种标记重合 '+n+' × '+m+' ＝ '+n*m+' 格，合计占 '+frac(n*m,20)+'。']);
  task('choose-reference-denominator','同两排花盆，谁作标准','reference-set','变换所问的顺序，看下方哪排被框作比较标准。',[R('月季',3,10,6,'盆'),C('问题',['月季是薄荷的几分之几','薄荷是月季的几分之几'])],'查比较标准',([n,k],show)=>{
    const a=k?8:n,b=k?n:8;
    return [repeat(2,i=>tag(40,45+i*54,i?'薄荷':'月季')+rect(68,20+i*54,266,42,i!==k?sand:paper)+pile(85,41+i*54,i?8:n,10,26,()=>i?jade:orange))+
      centre(show?a+' ÷ '+b+' ＝ '+frac(a,b):'金色框里是标准量',143)+rail(0,n,3,10),'月季 '+n+' 盆，薄荷 8 盆。以'+(k?'月季':'薄荷')+'为标准。','用所比数量 '+a+' 除以标准量 '+b+'，得到 '+frac(a,b)+'。比较结果也可能大于 1。'];
  });
  task('compare-reduced-models','把小格并回大格','merge-groups','甲布每三格合一组，乙布每两格合一组。两块布一样大，试找出染色面积相同的状态。',[R('乙布染几组',1,4,2),C('刻度',['原来的小格','按组合并'])],'比较合并后的份数',([n,k],show)=>[
    row(24,'甲布',k?3:9,k?4:12,jade,true)+row(78,'乙布',k?n:2*n,k?4:8,blue,true)+
    centre(show?'3/4 '+cmp(3,n)+' '+F(n,4):'同一把尺 · 每组占 1/4',140)+rail(0,n,1,4),
    '乙布染 '+n+' 组，按'+(k?'大组':'小格')+'记录。','甲染 3 组，乙染 '+n+' 组。两个分数约成相同分母后比较分子。']);
  task('compare-survey-sizes','票数领先还是占比领先','vote-count-share','甲班 20 人，固定有 10 票。改变乙班票数，再把两班都拉伸成一样长。',[R('乙班获得',8,20,13,'票'),C('比较尺度',['每票等宽','全班等宽'])],'核对得票比例',([n,k],show)=>[
    repeat(2,i=>txt(34,43+i*53,i?'乙':'甲')+bar(61,23+i*53,k||i?269:269/2,31,i?40:20,i?n:10,i?blue:teal))+
    centre(show?'10/20 '+cmp(20,n)+' '+F(n,40):'甲 20 人 · 乙 40 人',143)+rail(0,n,8,20),
    '乙班 40 人中有 '+n+' 票，当前'+(k?'按全班占比。':'按票数。'),'甲占 1/2，乙占 '+frac(n,40)+'。乙班要有 20 票才能达到甲班的比例。']);
  task('fraction-after-whole-units','量尺放不下的那一截','fractional-ruler','桌边放下两整把尺，还余一段。拖动桌边，把最后一把尺分成小格。',[R('余下小格',1,5,4),C('尺面',['整尺','每尺六格'])],'换成小格数',([n,k],show)=>[
    rect(24,16,(12+n)*17,44,'#ebc287',5,ochre)+grip(24+(12+n)*17,38,0,17)+
    repeat(3,i=>bar(24+i*102,76,102,36,k?6:1,k?(i<2?6:n):i<2?1:0,i<2?teal:gold))+
    centre(show?(12+n)+' 个 1/6 尺':'桌边超过两把尺',142)+rail(0,n,1,5),
    '两整尺另有 '+n+' 个六分之一尺，尺面标出'+(k?'小格。':'整尺。'),'每把尺有六小格，一共 '+(12+n)+' 小格，桌边长 '+mixed(12+n,6)+' 尺。这里以一把尺为单位。']);
  task('fraction-cuttable-collection','能不能只取整张纸','halves-allowed','三张等大的纸合成一个整体，想取其中的几份。试试允许剪半与只能整张取的区别。',[R('取六分之几',1,6,4),C('取法',['整张','可剪半'])],'检查能否恰好取出',([n,half],show)=>[
    repeat(3,i=>bar(24+i*106,25,96,76,2,Math.max(0,n-2*i),gold)+
      (!half?rect(24+i*106,25,96,76,'none',1,ink,3):line(72+i*106,23,72+i*106,104,ink,3,'5 4')))+
    centre(show?mixed(n,2)+' 张':'目标占 '+F(n,6),137)+rail(0,n,1,6),
    '想取 '+F(n,6)+'，'+(half?'允许剪半。':'只取整张。'),'每格是半张。'+(n%2?(half?'取 '+n+' 个半张，恰好达到目标。':'所需半张数为奇数，不能全取整张。'):'凑成 '+n/2+' 整张就够了。')]);
  task('fraction-number-line-distance','沿数轴走单位分数','numberline-step','0 到 1 的距离固定。改步长，再拖动金色点，试着走过 1。',[C('步长',['1/4','1/5','1/6']),R('步数',0,8,5,'步')],'核对落点',([k,n],show)=>{
    const d=4+k,x=28+152*n/d;
    return [centre('每步 '+F(1,d),28)+ruler(28,97,304,2*d,d)+repeat(3,i=>txt(28+152*i,130,i))+
      line(28,90,x,90,teal,4)+grip(x,90,1,152/d)+txt(Math.min(319,x),63,show?F(n,d):'？')+rail(1,n,0,8),
      n+' 步，每步 '+F(1,d)+'。','到达 '+F(n,d)+'，也就是 '+mixed(n,d)+'。'+(n>=d?'跨过或到达整单位，继续按同样步长走。':'还差 '+(d-n)+' 步到 1。')];
  });
  task('fraction-shown-equal-whole','掀开挡板还原彩绳','hidden-whole','两根绳各露出 3 厘米，甲露出全长的四分之一。改变乙绳露出份额，再掀开挡板。',[R('乙绳分母',2,7,5),C('观察',['遮住','掀开'])],'还原两条绳',([n,lift],show)=>[
    repeat(2,i=>bar(32,26+i*61,(i?n:4)*41,30,i?n:4,1,gold,i?sky:mint))+
    (!lift&&!show?rect(73,15,256,116,dark)+txt(200,56,'甲露出 1/4',paper)+txt(200,105,'乙露出 '+F(1,n),paper):'')+
    centre(show?'12 厘米 '+cmp(4,n)+' '+3*n+' 厘米':'左端一格同样长',149)+rail(0,n,2,7,178),
    '乙绳露出 '+F(1,n)+'，'+(lift?'查看全长。':'挡住其余部分。'),'每份都是 3 厘米，乙全长 3 × '+n+' ＝ '+3*n+' 厘米。相同长度所占份额越小，原绳越长。']);

  task('fraction-to-decimal-divide-and-powers-of-ten','在百分格上定位小数','decimal-hundred','改变分母，看一种分数单位占几个百分格。遇到不能铺满整格的情况，注意近似号。',[C('分母',['4','5','8','20']),R('分子',1,4,3)],'对照小数',([i,n],show)=>{
    const d=[4,5,8,20][i],p=n*100/d,full=Math.floor(p),part=p-full;
    return [matrix(14,12,10,10,14,j=>j<full?teal:paper)+(part?rect(14+14*(full%10),12+14*Math.floor(full/10),7,14,gold,0,ink):'')+
      ratio(209,62,n,d)+txt(250,66,part?'≈':'＝')+ratio(293,62,show?Math.round(p):'？',100)+tag(251,121,show?'准确值 '+n/d:'按行涂格')+rail(1,n,1,4,178),
      F(n,d)+' 对应 '+p+' 个百分格。',part?'还有半个百分格。准确值 '+n/d+'，保留两位小数约为 '+(Math.round(p)/100).toFixed(2)+'。':'正好涂 '+p+' 格，所以 '+F(n,d)+' ＝ '+F(p,100)+' ＝ '+n/d+'。'];
  });
  task('integer-quotient-as-a-fraction-share','每桶给同一人一杯','share-volume','每桶都装 1 升。每人从每桶取同样多，金色代表其中一人的份。',[R('桶数',1,5,3),R('平分人数',2,6,4)],'合并一人的量',([n,d],show)=>[
    repeat(n,i=>cells(22+i*65,21,54,91,d,j=>j?sky:gold)+txt(49+i*65,131,'1 升'))+
    centre(show?'每人 '+F(n,d)+' 升':'横放的桶 · 等分取水',153)+rail(0,n,1,5,180),
    n+' 升均分给 '+d+' 人。','每桶取 '+F(1,d)+' 升，共 '+F(n,d)+' 升。每人占所有水的 '+F(1,d)+'。']);
  task('mixed-fraction-quotient','把小片装成整盒','mixed-remainder','每盒 5 片。点格子放进小片，分清整盒数与散片数。',[R('小片',1,15,12,'片')],'商和余数',([n],show)=>{
    const m=Math.floor(n/5),left=n%5;
    return [repeat(3,i=>card(13+i*114,16,106,85)+bar(18+i*114,35,96,46,5,Math.max(0,n-i*5),i<m?jade:gold,paper,(k,s)=>tap(0,i*5+k+1,s)))+
      centre(show?F(n,5)+' ＝ '+mixed(n,5):'每盒五片',135)+rail(0,n,1,15),
      '投入 '+n+' 片，每片是 1/5 盒。',n+' ÷ 5 得 '+m+'，余 '+left+'。'+(left?'散片仍按五分之一盒计。':'正好装整盒，无需写分数部分。')];
  });
  task('daily-reading-share-of-book','翻页书与阅读进度','read-pages','一本书有 96 页，每天连续读同样多且不重读。改天数和每日页数。',[R('阅读天数',1,6,3,'天'),C('每天',['8 页','12 页','16 页'])],'读每天和累计',([days,i],show)=>{
    const p=8+i*4;
    return [matrix(20,21,12,8,15,j=>j>=p*days?paper:Math.floor(j/p)%2?gold:teal)+tag(271,39,'一格一页')+
      tag(271,82,'每天 '+frac(p,96))+tag(271,126,show?'累计 '+frac(days*p,96):'累计多少？')+rail(0,days,1,6),
      '每天 '+p+' 页，连续 '+days+' 天。','累计 '+p*days+' 页，占 '+frac(p*days,96)+'。每天份额的分母都以 96 页为准。'];
  });
  task('intermediate-benchmark','交换两次取法','swap-factors','同一张卡纸，先取三分之二，再取刚选中那部分的一半。交换次序，逐步揭开两条路径。',[C('对比到',['第一次','第二次']),R('起始卡片',12,36,24,'张',6)],'比较两条路径',([step,n],show)=>{
    const a=step?n/3:n*2/3,b=step?n/3:n/2;
    return [row(25,'先 2/3',a,n,teal,true,a+' 张')+row(79,'先 1/2',b,n,blue,true,b+' 张')+
      centre(show?a+' '+cmp(a,b)+' '+b:step?'再取另一个分率':'两次都以原数为起点',144)+rail(1,n,12,36),
      '原有 '+n+' 张，显示第 '+(step+1)+' 步。',step?'两条路径最终都是原数的三分之一。第二步的整体是各自第一次选出的部分。':'第一步分别取 '+a+' 张和 '+b+' 张，中间量不同。'];
  });
  task('per-person-water-availability-normalize-place-time','两地用水统一到每人每天','per-day','甲地每天有 480 升，供 12 人。乙地共记录两天。改变人数或统计表的时间单位。',[R('乙地人数',10,30,20,'人',2),C('乙地记录',['两天 1600 升','每天 800 升'])],'对齐人和天',([n,k],show)=>{
    const b=800/n;
    return [table(15,17,[54,84,70,122],[['地区','水量/升','人数','升/人/天'],['甲·1日',480,12,40],[k?'乙·1日':'乙·2日',k?800:1600,n,show?frac(800,n):'？']],2)+
      centre(show?'甲 '+cmp(40*n,800)+' 乙':'统一换成一天再分',143)+rail(0,n,10,30),
      '乙地 '+n+' 人，水量按'+(k?'每天。':'两天合计。'),'乙地每天 800 升，每人每天 '+frac(800,n)+' 升。甲地每人每天 40 升，'+(b===40?'恰好相同。':b>40?'乙地较多。':'甲地较多。')];
  });
  task('second-cut-inside-strip','把分割线补到整张纸','complete-grid','只把左边第一条再等分，先猜一小格占整张纸的多少，再延长横线。',[R('竖条数',2,6,4),C('横线',['只画在第一条','延长到纸边'])],'数等大的小格',([d,all],show)=>[
    bar(30,20,212,117,d,1,mint)+rect(30,20,212/d,117/4,gold,0,ink)+repeat(3,i=>line(30,20+117/4*(i+1),30+(all||show?212:212/d),20+117/4*(i+1),ink,1.2))+
    ratio(298,77,1,show?d*4:'？')+rail(0,d,2,6),'分 '+d+' 条，每条可分 4 格。'+(all?'已补齐横线。':'右边暂不分格。'),'整张共有 '+d+' × 4 ＝ '+d*4+' 个等大的格子，金色占 '+F(1,4*d)+'。']);
  task('weighted-proportions-pool-parts-and-denominators','两个比例怎样合并','weighted-groups','甲组每四人中一人骑车，乙组每四人中三人骑车。改变乙组规模。',[R('乙组人数',4,24,16,'人',4),C('看法',['分组','合并'])],'检查直接平均',([n,k],show)=>{
    const count=2+3*n/4,total=8+n;
    return [(k?pile(29,24,total,8,32,i=>i<count?teal:paper):pile(29,24,8,4,28,i=>i<2?teal:paper)+pile(29,85,n,8,26,i=>i<3*n/4?teal:paper))+
      tag(306,40,k?'合在一起':'甲 25%')+tag(306,80,k?total+' 人':'乙 75%')+tag(306,128,show?frac(count,total):'合计？')+rail(0,n,4,24,177),
      '甲 8 人，乙 '+n+' 人。绿色为骑车者，按'+(k?'整体':'两组')+'显示。','共 '+count+' 人骑车，占 '+F(count,total)+'，'+(n===8?'两组一样大，恰好是 50%。':'两组人数不同，结果不等于两组比例的平均值 50%。')];
  });

  // The same unit must be used before comparing or combining the counts.
  task('fraction-common-denominator','找一把共同的尺','common-scale','两条带分别涂 1/3 和 1/4。切换下面的等分尺，看两处终点是否都落在刻度上。',[C('等分尺',['6 格','8 格','12 格','24 格']),C('合并方式',['相加','相减'])],'对齐两处刻度',([i,k],show)=>{
    const d=[6,8,12,24][i],ok=d%12===0;
    return [repeat(2,j=>bar(30,18+62*j,300,27,j+3,1,j?blue:jade)+ruler(30,48+62*j,300,d)+line(30+300/(j+3),15+62*j,30+300/(j+3),58+62*j,orange,3))+
      centre(show&&ok?F(d/3,d)+(k?' − ':' ＋ ')+F(d/4,d)+' ＝ '+F(k?1:7,12):'能数成整数个小格吗？',166),
      d+' 等分，准备'+(k?'相减。':'相加。'),ok?'两个涂色区都能用 '+F(1,d)+' 来数。分母相同后只需加减份数。':'还有终点落在两刻度间。公分母必须是 3 和 4 的公倍数。'];
  });
  task('join-different-unit-fractions-across-a-common-whole-fraction-wall','补齐一行分数砖','wall-fit','各行都表示同样长的一条。下面已放一块 1/3 砖，接着拖入若干块 1/6 砖。',[R('六分之一砖',1,6,3,'块')],'查空隙与超出',([n],show)=>[
    bar(26,15,222,25,3,3,mint)+bar(26,48,222,25,6,6,sky)+bar(26,90,74,31,1,1,jade)+bar(100,90,37*n,31,n,n,gold)+
    line(248,10,248,130,coral,2,'5 3')+tag(299,44,'一整条')+centre(show?F(2+n,6)+' '+cmp(n,4)+' 1':'看右边界',146)+rail(0,n,1,6),
    '已接 '+n+' 块小砖和一块大砖。','大砖抵两块小砖。'+(n===4?'共六块，恰好铺满。':n<4?'还差 '+(4-n)+' 块小砖。':'超出 '+(n-4)+' 块小砖。')]);
  task('complete-a-whole-with-a-missing-same-denominator-addend','补数的滑动拼块','missing-addend','一整条分成 9 份。左边已用 4 份，拖动橙色拼块，从右端填补缺口。',[R('补入份数',1,8,3)],'检查能否凑成一',([n],show)=>[
    bar(36,28,288,30,9,4,teal)+bar(36,74,288,30,9,0)+rect(324-32*n,74,n*32,30,gold,0)+ticks(36,74,288,9)+
    line(164,21,164,111,coral,3,'4 4')+grip(324-32*n,89,0,-32)+centre(show?'4/9 ＋ '+F(n,9)+' ＝ '+F(4+n,9):'让两条色块首尾对齐',143)+rail(0,n,1,8),
    '补入 '+F(n,9)+'。',n===5?'4 份和 5 份组成完整 9 份。':n<5?'还空 '+(5-n)+' 份。':'两块重叠 '+(n-5)+' 份，和超过了 1。']);
  task('pep6a-paper-repeat','做花要备几张纸','supply-roundup','每朵用五分之一张纸。先算用掉多少，再看至少要备几张整纸。',[R('花朵数',1,15,8,'朵')],'区分耗用与备料',([n],show)=>[
    repeat(3,i=>bar(17+i*112,35,102,67,5,Math.max(0,n-i*5),mint))+
    repeat(n,i=>place(27.2+Math.floor(i/5)*112+(i%5)*20.4,68,repeat(5,j=>place(0,0,dot(0,-5,4,orange),1,72*j))+dot(0,0,3,gold)))+
    centre(show?'用 '+mixed(n,5)+' 张 · 备 '+Math.ceil(n/5)+' 张':'一朵占一格',139)+rail(0,n,1,15),
    n+' 朵，每朵用 1/5 张。','实际耗用 '+F(n,5)+' 张。'+(n%5?'不足一张的部分还得从另一张纸上取。':'没有多余的纸。')]);
  task('emptied-cup-top-ups','补满多次，盒里有几盒','refill-ledger','每次从满盒取走相同份数后立即补满。拖动次数，把所有补入量另记一行。',[R('补满次数',1,4,2),C('每次取走',['1/4','2/4','3/4'])],'核对两本账',([t,k],show)=>{
    const n=t*(k+1);
    return [repeat(t,i=>bar(27+i*79,24,70,39,4,k+1,gold,teal))+tag(60,108,'共补入')+bar(107,90,216,31,12,n,gold)+ticks(107,90,216,3,31)+
      centre(show?'最后还是一满盒':'金色代表新补入',147)+rail(0,t,1,4),t+' 次，每次补 '+F(k+1,4)+' 盒。','累计补了 '+mixed(n,4)+' 盒，各次补满后盒中都只有一整盒。'];
  });
  task('fraction-compare-shared-denominator-numerators','同一把尺比份数','same-denominator','两条纸同样长，同分成 9 份。点各自终点，再比较长出的那段。',[R('上条',1,9,4),R('下条',1,9,7)],'比较终点',([a,b],show)=>[
    bar(36,25,288,34,9,a,teal,paper,pick(0))+bar(36,91,288,34,9,b,blue,paper,pick(1))+
    mark(36+32*Math.min(a,b),75,32*Math.abs(a-b),orange)+centre(show?F(a,9)+' '+cmp(a,b)+' '+F(b,9):'每格都是 1/9'),
    '上面 '+a+' 份，下面 '+b+' 份。','一样大的份，相差 '+Math.abs(a-b)+' 份，所以 '+F(a,9)+' '+cmp(a,b)+' '+F(b,9)+'。']);
  task('fraction-of-whole-complement-to-one','整根绳怎样写成分数','whole-minus-parts','整条绳分成若干段。移动剪刀，看看剩下几段，原来的一整根要怎样记录。',[C('分段',['6 段','8 段','10 段']),R('用掉段数',0,6,4)],'从整体减去',([k,n],show)=>{
    const d=6+2*k,x=30+300*n/d;
    return [centre('原有 '+F(d,d),26)+bar(30,67,300,29,d,n,gold,teal)+grip(x,81,1,300/d)+centre(show?F(d,d)+' − '+F(n,d)+' ＝ '+F(d-n,d):'用去金色，留下绿色',134)+rail(1,n,0,6),
      '用去 '+n+' 段，整条有 '+d+' 段。','整个 1 等于 '+F(d,d)+'。剩下 '+(d-n)+' 段，占 '+F(d-n,d)+'。'];
  });
  task('fraction-same-denominator-add-subtract-units','两条胶带盖住几格','overlap-or-total','甲从左贴 3 格，乙从右贴几格。比较胶带总用量和纸上真正被盖住的格数。',[R('乙贴几格',1,8,6),C('核对',['材料用量','覆盖区域'])],'分清重合',([n,k],show)=>{
    const v=k?Math.min(8,3+n):3+n;
    return [bar(36,16,288,27,8,3,teal)+cells(36,52,288,27,8,i=>i>=8-n?gold:paper)+
      cells(36,88,288,27,8,i=>i<3&&i>=8-n?grape:i<3?teal:i>=8-n?gold:paper)+
      centre(show?F(v,8):k?'紫色只算一次':'紫色有两层',142)+rail(0,n,1,8),
      '乙用 '+n+' 格，比较'+(k?'覆盖面积。':'材料用量。'),'用掉 '+(3+n)+' 格胶带，重叠 '+Math.max(0,n-5)+' 格，实际覆盖 '+Math.min(8,3+n)+' 格。'];
  });
  task('compare-the-share-of-a-fixed-selection-in-different-collections','圈住的橘子一样多','fixed-numerator-set','两盘各圈 3 个。改变每盘的总数，看看可以排成几行这样的三只一组。',[R('甲盘组数',2,5,3),R('乙盘组数',2,5,4)],'用单位分数比较',([a,b],show)=>[
    repeat(2,i=>card(24+165*i,8,147,147)+pile(70+165*i,30,3*(i?b:a),3,26,j=>j<3?orange:gold)+rect(54+165*i,14,84,31,'none',9,jade,2.5))+
    centre(show?F(1,a)+' '+cmp(b,a)+' '+F(1,b):'每个圈都是一行',185),
    '甲盘 '+3*a+' 个，乙盘 '+3*b+' 个。','圈出的 3 个各占甲盘的 '+F(1,a)+'、乙盘的 '+F(1,b)+'。总数越多，同样三个所占的份额越小。']);

  task('bnu-five-lower-rain-change','一天的雨量记录','rainfall-change','雨量计清晨已有 1/4 厘米。每格 1/12 厘米，拖动时间看三次新增量，不倒空也没有损耗。',[R('观测到第几次',1,3,2),C('第二次新增',['1/6 厘米','1/3 厘米'])],'分清读数和增量',([t,k],show)=>{
    const inc=[0,3,5+2*k,6+2*k];
    return [repeat(4,i=>glass(22+i*82,15,66,104,12,i<=t?3+inc[i]:0,sky)+(i<=t?line(22+i*82,93,88+i*82,93,blue,2):'')+tag(55+i*82,140,i===0?'清晨':i<=t?F(inc[i]+3,12):'待测'))+rail(0,t,1,3),
      '第 '+t+' 次读数 '+F(3+inc[t],12)+' 厘米，第二次按新增 '+F(k+1,6)+' 厘米计算。','新增量是末读数减清晨读数，共 '+frac(inc[t],12)+' 厘米。蓝线以下是昨天留下的水。'];
  });
  task('bnu-five-lower-split-free','把活动课排成一条线','time-budget','一节课 48 分钟。开场占 1/4，再安排若干个 4 分钟的练习，剩余时间交流。',[R('练习轮数',1,9,5),C('刻度',['按十二等份','按分钟'])],'查剩余时间',([n,k],show)=>{
    return [centre('开场 → 练习 → 交流',30)+cells(30,50,300,53,12,i=>i<3?gold:i<n+3?teal:paper)+ruler(30,106,300,k?48:12,k?12:3)+
      repeat(5,i=>note(30+i*75,135,k?i*12:F(i*3,12)))+rail(0,n,1,9),
      '练习 '+n+' 轮，按'+(k?'分钟。':'份数。'),'扣掉前两段，余下 '+frac(9-n,12)+' 节，共 '+(9-n)*4+' 分钟。三段首尾相接，没有重复计时。'];
  });
  task('compare-equal-numerator-fractions-by-the-size-of-one-share','同样取三份','same-numerator','两张同样长的纸条，甲固定分六份。改变乙的分母，比较各拿三份后的长度。',[R('乙的分母',3,10,7)],'先比一小份',([d],show)=>[
    repeat(2,i=>bar(30,19+i*65,300,31,i?d:6,3,i?teal:blue)+mark(30,60+i*65,300/(i?d:6),ochre))+
    (show?centre('3/6 '+cmp(d,6)+' '+F(3,d),145):'')+rail(0,d,3,10,177),
    '甲取 3/6，乙取 '+F(3,d)+'。','每条都取 3 份，分母越大，每份越短。3/6 '+cmp(d,6)+' '+F(3,d)+'。']);
  task('compare-two-common-grids','两把公分母尺','multiple-denominators','比较 1/2 与 2/3。将每小份再细分同样的次数，看比较结果会不会变。',[R('每份再分',1,5,2)],'对照两排',([n],show)=>[
    repeat(2,i=>row(12+35*i,i?'2/3':'1/2',3+i,6,i?blue:teal,true))+repeat(2,i=>row(85+35*i,'细分',(3+i)*n,6*n,i?blue:teal,show))+
    rail(0,n,1,5,178),'新公分母是 '+6*n+'。','从 3/6 ＜ 4/6 到 '+F(n*3,n*6)+' ＜ '+F(n*4,n*6)+'，格数各乘 '+n+'，原来的大小关系不变。']);
  task('explain-correction-evidence','改错后换一题试试','repair-addition','先查直接加分母的做法，再切换新题。把两段首尾相接，与候选答案对照。',[C('题目',['1/2 ＋ 1/3','1/2 ＋ 1/4']),C('试算',['分母直接相加','先统一份数'])],'检查哪里变了',([k,ok],show)=>{
    const d=k+3,den=ok?d*2:2+d,n=ok?d+2:2;
    return [centre('拼接实际长度',27)+cells(30,39,300,30,d*2,i=>i<d?teal:i<d+2?gold:paper)+bar(30,91,300,30,den,n,blue)+line(30+300*(d+2)/(2*d),32,30+300*(d+2)/(2*d),136,coral,2,'5 4')+centre('试算 '+F(n,den)+(show?(ok?' · 对齐':' · 不齐'):''),169),
      '1/2 ＋ '+F(1,d)+'，试算 '+F(n,den)+'。','半条有 '+d+' 格，另一段有 2 格，总长 '+F(d+2,d*2)+'。直接相加分母会改变每一份的大小。'];
  });
  task('fraction-between-close-values','在相邻两点间找数','between-fractions','放大 2/5 到 3/5 这段。拖动分割数，选最左或最右内点，两个端点不算。',[R('这一格再分',2,6,3),C('选内点',['最左','最右'])],'换回原单位',([d,k],show)=>{
    const m=k?d-1:1;
    return [bar(28,17,304,18,5,2,mint)+rect(149.6,17,60.8,18,gold,0)+line(149.6,35,36,75,teal)+line(210.4,35,324,75,teal)+
      ruler(36,82,288,d)+repeat(d-1,i=>(i===0||i===d-2?tap:(_,__,shape)=>shape)(1,i?1:0,dot(36+288*(i+1)/d,82,7,i+1===m?orange:paper,ink)))+tag(36,116,'2/5')+tag(324,116,'3/5')+centre(show?F(2*d+m,5*d):'内点共 '+(d-1)+' 个',136)+rail(0,d,2,6),
      '把 1/5 分 '+d+' 份，选'+(k?'最右':'最左')+'内点。',F(2*d,5*d)+' ＜ '+F(2*d+m,5*d)+' ＜ '+F(3*d,5*d)+'。再细分还可以找到更多。'];
  });
  task('fraction-compare-using-a-benchmark','先和半条比','fraction-benchmarks','调节两数的分子，移动参照线。只有分居两侧或有数正好在线上时，才用参照线直接判断。',[R('八分之几',1,9,5),R('六分之几',1,7,2),C('参照',['1/2','1'])],'检查参照够不够',([a,b,k],show)=>{
    const x=k?262:154,enough=(a-(k+1)*4)*(b-(k+1)*3)<=0;
    return [repeat(2,i=>bar(46,39+66*i,i?252:243,30,i?7:9,i?b:a,i?blue:teal))+
      line(x,27,x,145,coral,3)+tag(x,20,k?'1':'1/2')+centre(show?(enough?'可以直接判断':'还要继续比较'):'两端在参照线哪一边？'),
      F(a,8)+' 与 '+F(b,6)+' 比，参照为 '+(k?'1。':'1/2。'),(enough?'用参照线可判断。':'两数在同一侧。通分后是 '+F(a*3,24)+' 和 '+F(b*4,24)+'。')+F(a,8)+' '+cmp(a*3,b*4)+' '+F(b,6)+'。'];
  });
  task('fraction-plan-excess','进度条可以越过终点','more-than-plan','上午完成计划的 3/5。拖动下午的新增量，比较“下午新增”和“截至下午”。',[R('下午新增几个 1/5',1,5,3),C('记录',['分段','累计'])],'找出超额',([n,k],show)=>[
    centre(k?'截至下午':'上午与下午',24)+cells(30,50,300,47,8,i=>i>=3+n?paper:i<3&&!k?gold:teal)+line(217.5,35,217.5,113,coral,3)+
    centre(show?'总进度 '+F(n+3,5)+' · 超出 '+frac(Math.max(0,n-2),5):'红线是计划的全部',134)+rail(0,n,1,5),
    k?'截至下午完成 '+F(3+n,5)+'。':'上午 3/5，下午新增 '+F(n,5)+'。','累计量已含上午的部分。'+(n>2?'比计划多 '+F(n-2,5)+'。':n===2?'正好达到计划。':'尚差 1/5。')]);
  task('fraction-subtraction-blanks','移走问号再验算','reverse-subtraction','绿色代表差，金色代表减数。切换被挡住的栏目，试着用另外两项还原。',[R('减数占几格',1,6,4),C('盖住',['被减数','减数','差'])],'填回空格',([n,k],show)=>{
    const values=[n+3,n,3].map((v,i)=>i===k&&!show?'？':F(v,6));
    return [table(22,12,[108,104,104],[['被减数','减数','差'],values],1)+
      cells(36,94,288,33,9,i=>i<n?gold:i<n+3?teal:paper)+mark(36,137,192,ink)+note(132,154,'一个整体')+rail(0,n,1,6,181),
      '被减数 − 减数 ＝ 差，盖住'+['被减数。','减数。','差。'][k],F(n+3,6)+' − '+F(n,6)+' ＝ 3/6。减数与差相加可以还原被减数。'];
  });
  task('fraction-table-residual-column','两栏中各有一个整体','separate-columns','人员和展板都分成十份。拖动改变甲组人员的份额，再看哪些余项会变。',[R('甲组人员占几份',1,7,3),C('选中一栏',['人数','展板'])],'按列补余项',([n,k],show)=>{
    const rem=k?4:7-n;
    return [table(15,9,[86,122,122],[['小组','人数','展板'],['甲',F(n,10),'2/10'],['乙','3/10','4/10'],['其他',show?F(7-n,10):'？',show?'4/10':'？']],3,31)+
      rect(101+122*k,9,122,124,'none',4,orange,3)+rail(0,n,1,7),
      '甲组人员占 '+F(n,10)+'，当前核对'+(k?'展板。':'人数。'),'其他组所占'+(k?'展板':'人数')+'是 '+F(rem,10)+'。展板一栏始终从全部展板中扣除两组展板。'];
  });
  task('halving-sum-complement','每次剪掉余下一半','geometric-halves','拖动分割次数，看剪下面积的总和离一整张还有多远。金色保留到最后。',[R('剪几次',1,6,3)],'用最后一片验算',([n],show)=>{
    const d=2**n;
    return [repeat(n,i=>rect(20+320*(1-1/2**i),34,320/2**(i+1),64,i%2?blue:teal,0,paper))+
      rect(340-320/d,34,320/d,64,gold,0,ink)+centre(show?'剪下 '+F(d-1,d)+' · 余 '+F(1,d):'最后两片一样大吗？',134)+rail(0,n,1,6),
      '已经剪了 '+n+' 次。','最后一片与留下的都是 '+F(1,d)+'，剪下的合计 1 − '+F(1,d)+' ＝ '+F(d-1,d)+'。'];
  });
  task('mixed-operations-one-benchmark','三张卡正好拼满','three-cards','固定第一张 1/2，选第二张和第三张，看看最后一张能不能换。',[C('第二张',['1/4','1/3']),C('第三张',['1/6','1/4','1/3'])],'检查最后一张',([k,j],show)=>{
    const b=3+k,c=2+j,total=6+b+c;
    return [repeat(3,i=>tap(1,i,chip(75+i*105,36,94,frac(i+2,12),i===j)))+
      cells(30,84,294,40,14,i=>i<6?teal:i<6+b?blue:i<total?gold:paper)+line(282,63,282,144,coral,3)+centre(show?frac(total,12)+' '+cmp(total,12)+' 1':'红线是 1'),
      '1/2、'+frac(b,12)+'、'+frac(c,12)+'。','前两张之后还缺 '+frac(6-b,12)+'。'+(total===12?'正合适。':total<12?'目前还短。':'现在超出了。')];
  });
  task('recover-fraction-operator','朝哪边走到目标','operator-direction','从 2/3 出发，移动 1/4。先选目标，再试加减号。',[C('目标',['5/12','11/12']),C('运算',['加','减'])],'核对终点',([k,sub],show)=>{
    const target=5+6*k,end=sub?5:11;
    return [ruler(24,105,312,12,3)+dot(24+26*target,105,9,gold,ink)+tag(24+26*target,140,F(target,12))+
      tag(232,42,'起点 2/3')+via(232,72,24+26*end,72,blue,4)+line(24+26*end,72,24+26*end,102,blue,2,'4 4')+
      centre(show?'2/3 '+(sub?'−':'＋')+' 1/4 ＝ '+F(end,12):'金点是目标'),
      '目标 '+F(target,12)+'，试着'+(sub?'向左。':'向右。'),(end===target?'命中。':'方向反了。')+'起点是 8/12，移动量为 3/12。'];
  });
  task('regroup-fraction-addends','把能凑一的两项排在一起','regroup-sum','第一块是 3/8，第二块是 1/4，第三块是 5/8。点选先合并的两块。',[C('先加',['第一和第二','第一和第三','第二和第三'])],'看哪两块凑整',([k],show)=>{
    const order=[[0,1,2],[0,2,1],[1,2,0]][k],parts=order.map(i=>[3,2,5][i]),sum=parts[0]+parts[1];
    return [repeat(3,i=>tap(0,i,chip(63+117*i,30,104,['① ＋ ②','① ＋ ③','② ＋ ③'][i],i===k)))+
      cells(25,74,310,42,10,i=>[teal,gold,blue][order[i<parts[0]?0:i<sum?1:2]])+line(273,55,273,125,coral,3)+mark(25,133,sum*31,ink)+centre(show?'先得到 '+frac(sum,8):'括号的右端对上红线吗？'),
      '先算 '+frac(parts[0],8)+' 和 '+frac(parts[1],8)+'。','前两块共 '+frac(sum,8)+'，'+(sum===8?'正好凑成 1。':'试把青色与蓝色相邻。')+'三块合起来总是 5/4。'];
  });

  task('remaining-after-categories','书架的空白份额','missing-category','每格放一类书，合计 15 格。调整故事和科技类占用量，留下的全部放诗集。',[R('故事书',3,8,6,'格'),R('科技书',2,7,5,'格')],'核算三类',([a,b],show)=>[
    repeat(15,i=>rect(24+i*21,38+i%3*6,19,69-i%3*6,i<a?teal:i<a+b?gold:paper,2,ink)+line(27+i*21,89,39+i*21,89,ink))+
    line(17,110,344,110,ochre,5)+centre(show?'诗集占 '+frac(15-a-b,15):'绿是故事，黄是科技',140)+rail(0,a,3,8),
    '已放 '+a+' 格和 '+b+' 格。','合计占 '+F(a+b,15)+'，诗集占 '+F(15-a-b,15)+'。三类互不重叠，合起来正好一整架。']);
  task('rounded-fraction-order-tie','量尺的精度遮住了什么','rounding-lens','比较 2/7 米与 0.29 米。改变记录精度，再放大标记所在的局部。',[C('保留位数',['一位','两位','三位'],1),C('量尺',['0 到 1','0.28 到 0.30'])],'比较原值',([p,z],show)=>{
    const x=v=>30+300*(v-(z?.28:0))/(z?.02:1),a=(2/7).toFixed(p+1),b=(.29).toFixed(p+1);
    return [ruler(30,90,300,10)+line(x(2/7),50,x(2/7),88,jade,3)+line(x(.29),91,x(.29),131,blue,3)+
      txt(x(2/7),39,'2/7',jade)+txt(x(.29),150,'0.29',blue)+tag(30,116,z?'0.28':'0')+tag(330,116,z?'0.30':'1')+centre(show?'200/700 ＜ 203/700':'记录 '+a+' '+cmp(+a,+b)+' '+b,186),
      '保留 '+(p+1)+' 位为 '+a+' 和 '+b+'。'+(z?'查看局部。':'查看整米。'),'精确比较时，2/7 ＝ 200/700，0.29 ＝ 203/700，前者较短。相同的近似值不能保证原数相等。'];
  });
  task('subtract-from-combined-shares','合并林地再比较','combine-areas','每格等大，绿为乔木，蓝为灌木，黄为草地。先圈一类，再圈全部林地。',[R('灌木格数',1,5,3),C('比较',['乔木与草地','林地与草地'])],'比较相差几格',([n,k],show)=>{
    const v=k?4+n:4;
    return [matrix(21,14,4,4,33,i=>i<4?teal:i<4+n?blue:i<10+n?gold:paper)+
      bar(179,40,156,28,9,v,teal)+bar(179,95,156,28,9,6,gold)+note(257,28,k?'全部林地':'乔木')+note(257,140,show?'相差 '+frac(Math.abs(v-6),16):'草地')+rail(0,n,1,5),
      '比较 '+v+' 格与草地 6 格。',F(v,16)+' '+cmp(v,6)+' 6/16。'+(k?'合并林地后包括灌木。':'只算乔木时不能计入灌木。')];
  });
  task('track-each-ingredient-through-refilling-and-pouring-a-uniform-mixture','果汁和水分开记账','juice-mixture','先从一满杯纯果汁倒出几份，用水补满，搅匀后再倒出一半。色块只表示各成分的量。',[R('第一次倒出几个 1/6',1,5,2),C('步骤',['补水后','倒出半杯后'])],'查杯中与倒出量',([n,half],show)=>{
    const juice=(6-n)*(half?1:2),water=n*(half?1:2);
    return [repeat(2,i=>{
      const j=i?12-juice:juice,w=i?2*n-water:water;
      return repeat(12,k=>rect(55+165*i,113-k*9,84,9,k<j?gold:k<j+w?sky:paper,0,ink,.5))+tag(97+165*i,143,i?'累计倒出':'杯内');
    })+rail(0,n,1,5,179),'先倒出 '+F(n,6)+'，现在'+(half?'已倒出混合液一半。':'刚补满。'),'杯内有果汁 '+frac(juice,12)+' 杯、水 '+frac(water,12)+' 杯。累计倒出果汁 '+frac(12-juice,12)+' 杯。'];
  });

  // Multiplicative comparisons keep the unit attached to every quantity.
  task('bnu-five-lower-short-product','在乘之前约分','cancel-before','每件用 3/8 米绳，成批备料。选一个数同时除件数和分母，看看能否整除。',[R('件数',8,24,16,'件',4),C('同除',['2','4','8'])],'检查公因数',([n,k],show)=>{
    const d=2**(k+1);
    return [bar(28,24,304,30,n,n,teal)+repeat(Math.floor(n/d),i=>mark(28+i*d*304/n,65,d*304/n,ink))+
      centre(n+' × 3/8',104)+centre(show?(n%d?'还有余数':n/d+' × '+F(3,8/d)):'将件数和 8 同除以 '+d,141)+rail(0,n,8,24),
      n+' 件，按 '+d+' 件分组。',n%d?'件数除不尽，换一个公因数再约。':'分母变成 '+8/d+'，总量仍为 '+frac(n*3,8)+' 米。'];
  });
  task('pep6a-operation-map','把问号放进三栏','unknown-role','整批货物取五分之二。切换未知量，再试选乘法或除法。',[R('整批',20,60,35,'件',5),C('遮住',['部分','整体','分率']),C('试算',['乘法','除法'])],'按关系检验',([n,k,div],show)=>{
    const a=n*2/5,terms=[n,'2/5',a],formula=[n+' × 2/5',a+' ÷ 2/5',a+' ÷ '+n][k];
    return [table(15,12,[110,110,110],[['整体','分率','部分'],terms.map((v,i)=>!show&&i===[2,0,1][k]?'？':v)],1)+
      bar(25,88,310,23,5,2,teal)+centre(show?formula:'整体 × 分率 ＝ 部分',142)+rail(0,n,20,60),
      '隐藏第 '+[3,1,2][k]+' 栏，试用'+(div?'除法。':'乘法。'),(Boolean(k)===Boolean(div)?'方法正确。':'换一种算法。')+formula+' ＝ '+terms[[2,0,1][k]]+'。'];
  });
  task('reset-the-whole-after-removing-the-first-fraction-of-a-collection','第二次按谁的一半取','remaining-basis','一盒棋子先拿走 1/3，第二次拿一半。切换“一半”所指的整体。',[R('棋子总数',12,36,18,'枚',6),C('一半指',['原盒','余下'])],'比较第二次数量',([n,k],show)=>{
    const v=k?n/3:n/2;
    return [cells(25,30,310,42,n,i=>i<n/3?gold:i<n/3+v?blue:paper)+
      mark(k?25+310/3:25,90,k?620/3:310,ochre)+centre(show?'第二次拿走 '+v+' 枚':'金色为首次，蓝色为第二次',131)+rail(0,n,12,36),
      '先取 '+n/3+' 枚，再按'+(k?'余下':'原来')+'的一半算。','第二次的整体是 '+(k?2*n/3:n)+' 枚，取其中一半得 '+v+' 枚。'];
  });
  task('trace-a-half-of-the-remainder-back-to-the-starting-strip','折半后回到原长','successive-halves','每一步都留下当时纸带的一半。逐行对齐起点，比较每一条与最初的长度。',[R('折半次数',1,4,2)],'回看每一步',([n],show)=>[
    repeat(n+1,i=>rect(28,10+i*29,244/(2**i),19,i===n?gold:teal,3)+txt(313,25+i*29,show?frac(1,2**i):'第 '+i+' 步',ink,13))+rail(0,n,1,4,180),
    '已经折半 '+n+' 次。','每条是上一条的一半。最后剩原长的 '+F(1,2**n)+'，本次取的“一半”以第 '+(n-1)+' 步为准。']);
  task('bnu-five-lower-inverse-number','锁住乘积表中的一','constant-product','沿表格换行。改变第二个数的分子，让每行两个数之积都等于一。',[R('当前行',1,3,2),R('填写分子',3,7,4)],'代入表格',([r,n],show)=>{
    const d=r+3;
    return [table(16,9,[105,105,118],[['前项','后项','乘积'],...times(3,i=>[F(i+2,i+4),F(i===r-1?n:i+4,i+2),i===r-1?(show?frac(n,d):'？'):1])],r,33)+
      rail(1,n,3,7), '第 '+r+' 行，后项 '+F(n,r+1)+'。','分子和分母交叉消去同一因数，乘积是 '+frac(n,d)+'。'+(n===d?'本行正确。':'要让后项的分子等于 '+d+'。')];
  });
  task('bnu-five-lower-multiply-cancel','像素框里的交叉约分','cross-cancel','图宽分六列，高分八行。改变标记宽高，比较像素总数和化简后的面积分率。',[R('宽度',1,6,4,'列'),R('高度',1,8,3,'行')],'交叉消去因数',([w,h],show)=>{
    const a=gcd(w,8),b=gcd(h,6);
    return [matrix(25,8,6,8,18,(i,x,y)=>x<w&&y<h?teal:paper)+tag(239,35,F(w,6)+' × '+F(h,8))+
      tag(239,78,show?F(w/a,6/b)+' × '+F(h/b,8/a):'找交叉公因数')+
      tag(239,121,show?'最简 '+frac(w*h,48):'共 48 格')+rail(0,w,1,6,179),
      '标记宽 '+w+' 列，高 '+h+' 行。','交叉先约掉 '+a+' 和 '+b+'，最后化简为 '+frac(w*h,48)+'。按格数核对是 '+F(w*h,48)+'。'];
  });
  task('bnu-five-lower-portion-table','两个月的基准量','monthly-base','甲月有 36 篇稿件。改变乙月总稿件数，切换月份，查看科技稿所占份额与篇数。',[R('乙月篇数',30,60,45,'篇',5),C('所查月份',['甲月','乙月'])],'查本月稿件',([n,k],show)=>{
    const v=k?n*2/5:18;
    return [table(14,13,[72,77,85,98],[['月份','总数','分率','科技稿'],['甲',36,'1/2',show?18:'？'],['乙',n,'2/5',show?2*n/5:'？']],k+1,32)+
      bar(30,121,300*(k?n:36)/60,24,k?5:2,k?2:1,teal)+rail(0,n,30,60,177),
      '已选'+(k?'乙月':'甲月')+'，乙月共 '+n+' 篇。','同一行内计算，'+(k?n+' × 2/5':'36 × 1/2')+' ＝ '+v+' 篇。另一个月的分率不能直接移来用。'];
  });

  task('bnu-five-lower-quotient-shift','换一把分数长的尺','divisor-vs-unit','有 6 米彩带，改变每段的长度。刻度在上方标米数，在下方标分段。',[C('每段',['1/2 米','3/4 米','1 米','3/2 米','2 米'])],'比较段数与 6',([k],show)=>{
    const d=[2,3,4,6,8][k],n=24/d;
    return [centre('总长 6 米',29)+bar(24,51,312,26,6,6,mint)+
      cells(24,91,312,35,n,i=>i%2?gold:teal)+repeat(n,i=>txt(24+312*(i+.5)/n,114,i+1,ink,13))+
      centre(show?'6 ÷ '+frac(d,4)+' ＝ '+n:'每段 '+frac(d,4)+' 米',167),
      '把 6 米按 '+frac(d,4)+' 米分段。','段长 '+cmp(d,4)+' 1 米，段数 '+n+' '+cmp(n,6)+' 6。每段越短，分出的段数越多。'];
  });
  task('bnu-five-lower-scale-one','模型塔缩放','scale-height','原塔高 20 厘米。拖动金色把手改变缩放倍数，观察新塔的高度和虚线的关系。',[R('乘数的分子',1,8,4)],'用一作分界',([n],show)=>{
    const tower=(x,h,c)=>rect(x,148-h,54,h,c,1,ink)+repeat(h/16,i=>rect(x+11,135-i*16,32,8,ivory,2));
    return [tower(55,80,blue)+tower(217,n*16,teal)+line(30,68,326,68,coral,2,'6 4')+grip(292,148-n*16,0,-16,true)+
      txt(111,34,'20 × '+F(n,5))+centre(show?'新高 '+4*n+' 厘米':'原高用虚线标出'),
      '按原高的 '+F(n,5)+' 缩放。','乘数 '+cmp(n,5)+' 1，所以新高度 '+n*4+' '+cmp(n,5)+' 20。'];
  });
  task('bnu-five-lower-whole-route','从里程牌补出全程','distance-from-part','沿跑道走了全程的 3/7，移动里程牌上的已走米数。把这三格分开，再接出剩余部分。',[R('已走',60,180,120,'米',15),C('看长度',['已知段','整条跑道'])],'算全程再验算',([n,all],show)=>{
    const v=n/3;
    return [mark(26,42,132,ochre)+tag(92,27,n+' 米')+bar(26,61,44*(all||show?7:3),40,all||show?7:3,3,teal,sky)+
      (show?repeat(7,i=>txt(48+44*i,86,v,ink,14)):'')+centre(all||show?'七个一样长的区间':'三个区间已知',135)+rail(0,n,60,180),
      '已走 '+n+' 米，'+(all?'看全程。':'只看走过的部分。'),'每格 '+v+' 米，全程 '+7*v+' 米。'+7*v+' × 3/7 ＝ '+n+' 米。'];
  });
  task('different-cuts-same-share','每张都切还是先分整张','two-sharing-methods','三人平分同样大的饼。金黄色代表同一个人分到的量，比较两种切法。',[R('饼数',4,8,5,'张'),C('分法',['每张都切','先分整张'])],'拼合一人的份',([n,k],show)=>{
    const whole=Math.floor(n/3),spare=n%3;
    return [repeat(n,i=>{
      const x=32+i%4*84,y=17+Math.floor(i/4)*49;
      return k&&i<3*whole?rect(x,y,51,39,i<whole?gold:mint,2,ink):bar(x,y,51,39,3,1,gold,mint);
    })+centre(show?mixed(n,3)+' 张':'一人得到黄色部分',135)+rail(0,n,4,8),
      n+' 张，'+(k?'先分整张。':'每人从每张取 1/3。'),'每人分到 '+whole+' 整张，余下 '+spare+' 张平分。总共 '+mixed(n,3)+' 张，与逐张分一样多。'];
  });
  task('equal-share-two-units','每段几米与占几分之几','measure-or-share','同一卷布平均分成五段，分别用“米”和“整卷”作单位。',[R('总长度',2,12,8,'米'),C('所问',['多长','占比'])],'看单位',([n,k],show)=>[
    mark(30,37,25*n,ink)+txt(30+12.5*n,25,n+' 米')+bar(30,54,25*n,38,5,1,gold,mint)+ruler(30,102,300,12)+
    centre(show?(k?'占 1/5':'长 '+frac(n,5)+' 米'):k?'以整卷为 1':'以一米为 1',142)+rail(0,n,2,12),
    '五等分 '+n+' 米，求'+(k?'每段所占份额。':'每段长度。'),'每段长 '+frac(n,5)+' 米，占全卷的 1/5。改变总长，五等分的份额仍相同。']);
  task('strip-rebuild-units','从露出的三份接出纸带','paper-extension','露出的三份共 9 厘米。改变总份数，揭开遮挡板，比较全长和藏住的部分。',[R('整条份数',4,9,7),C('遮挡板',['盖上','移开'])],'量出隐藏段',([n,k],show)=>[
    bar(24,56,n*34,40,n,3,teal,gold)+mark(24,41,102,ink)+tag(75,28,'9 厘米')+
    (show||k?mark(126,110,(n-3)*34,ochre):rect(126,45,211,64,dark,5))+centre(show?'藏住 '+3*(n-3)+' 厘米':'露出全长的 '+F(3,n),139)+rail(0,n,4,9),
    '整条 '+n+' 份，'+(k?'已经移开挡板。':'只有前三份可见。'),'一份长 9 ÷ 3 ＝ 3 厘米，藏住 '+(n-3)+' 份，共 '+3*(n-3)+' 厘米。全长 '+3*n+' 厘米。']);
  task('bnu-six-upper-rhythm-block','同一拍的两种分组','beat-length','每小格表示 1/8 拍。调节长短两种时值，按同一个起点比长度。',[R('长音格数',3,8,6),C('短音时值',['1/8 拍','1/4 拍'])],'检查能分几组',([n,k],show)=>{
    const d=k+1;
    return [centre('一拍分为八格',25)+bar(28,44,304,32,8,n,teal)+cells(28,94,304,30,8,i=>Math.floor(i/d)%2?sand:gold)+ticks(28,94,304,8/d)+
      line(28+n*38,38,28+n*38,128,coral,3)+centre(show?'相当于 '+frac(n,d)+' 个短音':'下行每组是一个短音',148)+rail(0,n,3,8,179),
      '长音 '+F(n,8)+' 拍，短音 '+frac(d,8)+' 拍。','单位同为八分之一拍，格数相除 '+n+' ÷ '+d+' ＝ '+frac(n,d)+'。'+(n%d?'末组只有半个短音那么长。':'正好对齐。')];
  });
  task('check-that-a-fraction-of-an-indivisible-count-yields-a-feasible-whole-number','整件零件能不能恰好取','integer-choice','零件不可拆，计划取总数的 3/5。改变库存数量，移动边界，检验有没有切到零件中间。',[R('库存数量',5,15,11,'件')],'核查能否取整',([n],show)=>{
    const x=25+n*20*.6;
    return [repeat(n,i=>rect(25+i*20,49,20,54,i<Math.floor(.6*n)?mint:paper,3,ink)+dot(35+i*20,76,5,slate))+
      line(x,33,x,117,coral,3)+centre(show?'应取 '+frac(n*3,5)+' 件':'红线在两件之间吗？',142)+rail(0,n,5,15),
      n+' 件的 3/5。',n%5?'结果为 '+frac(n*3,5)+' 件。整件不能分割，取整会改变所占分率。':'边界恰好落在缝上，可取 '+n*3/5+' 件。'];
  });
  task('compare-outputs-after-the-same-sequence-of-fraction-multiplications-and-divisions','追踪连乘除的总倍率','composed-ratio','两条计算路线分别从 6、12 出发，同步通过三道关。改变最后一道，观察能否回到原数。',[R('经过关数',0,3,2),C('最后一步',['× 1/3','× 1/2'])],'核查两行倍率',([n,k],show)=>{
    const steps=[1,2,3,k?1.5:1];
    return [table(15,15,[65,78,92,93],[['起点','÷ 1/2','÷ 2/3',k?'× 1/2':'× 1/3'],...([6,12].map(v=>steps.map((x,i)=>i<=n?v*x:'…')))],-1,35)+
      centre(show?'总倍率 '+steps[n]:'从左到右推进',143)+rail(0,n,0,3),
      '完成 '+n+' 关，末关设为乘 '+(k?'1/2。':'1/3。'),'此时各为起点的 '+steps[n]+' 倍。下行仍是上行的两倍。'+(n===3&&!k?'三个倍率相乘正好为一。':'改变相同倍率会保留原来的倍数关系。')];
  });
  task('divide-fractions-by-expressing-both-in-the-same-fractional-unit','把两条带换成相同小格','ratio-of-counts','上条按四分之一米计，下条长 1/6 米。切换到同样大小的格子，再比格数。',[R('上条几个 1/4',1,4,3),C('格子',['各用原单位','都用 1/12 米'])],'用相同单位相除',([n,k],show)=>[
    bar(28,28,300,36,k?12:4,k?n*3:n,teal)+bar(28,86,300,36,k?12:6,k?2:1,gold)+
    centre(show?n*3+' ÷ 2 ＝ '+frac(n*3,2):'上下每格一样长吗？',144)+rail(0,n,1,4,179),
    '上条 '+F(n,4)+' 米，下条 1/6 米。'+(k?'每格 1/12 米。':'格长不同。'),'用十二分之一米计，上条有 '+n*3+' 格，下条有 2 格，长度比值为 '+frac(n*3,2)+'。']);
  task('find-the-first-bounce-below-a-threshold-with-a-fixed-retained-fraction','第一次低于红线','bounce-threshold','玩具球从 16 分米高处放开，每次弹起高度是上次的一半。改变红线，注意刚好达到与低于的区别。',[R('红线高度',1,12,4,'分米'),R('查看到第几次',1,5,4)],'找第一次低于',([h,n],show)=>{
    const first=times(6,i=>i).find(i=>16/2**i<h);
    return [line(18,149,339,149,ink)+repeat(n+1,i=>{
      const x=41+i*52,y=149-8*16/2**i;
      return line(x,149,x,y,teal,2,'3 4')+dot(x,y,6,i===first&&show?orange:blue)+txt(x,165,i,ink,12);
    })+line(18,149-h*8,339,149-h*8,coral,2)+track(45,184,270,0,h,1,12),
    '红线 '+h+' 分米，第 '+n+' 次高 '+16/2**n+' 分米。',n<first?'目前还没有低于红线，继续往后看。':'第 '+first+' 次首次低于，前一次高 '+16/2**(first-1)+' 分米。等于红线仍不算低于。'];
  });
  task('fraction-division-inverse-multiplication-operator','把商乘回去','inverse-operation','把 3/5 除以一个非零分数。试着改写成乘法，再将结果乘回原除数。',[C('除数',['2/3','4/5','3/2']),C('改写',['乘原数','乘倒数'])],'乘回复核',([i,k],show)=>{
    const a=[2,4,3][i],b=[3,5,2][i],u=k?b:a,v=k?a:b;
    const p=3*u,q=5*v;
    return [centre('3/5 ÷ '+F(a,b),25)+repeat(3,j=>card(16+114*j,51,99,71)+tag(65+114*j,77,['原量','× '+F(u,v),'× '+F(a,b)][j])+tag(65+114*j,106,['3/5',frac(p,q),show?frac(p*a,q*b):'？'][j]))+centre(show?(k?'回到原量':'没有回到原量'):'末格应该等于多少？',168),
      '试乘 '+F(u,v)+'，再乘 '+F(a,b)+'。','乘回后得到 '+frac(p*a,q*b)+'。'+(k?'除数与倒数相乘为 1。':'应保留 3/5，只将除数换成倒数。')];
  });

  task('fraction-division-units','长条里装几个小段','fit-groups','一米纸带分成十二格，现有 2/3 米。拖动改变每小段的长度，看末段是否完整。',[R('每段几格',1,6,3)],'量出最后一段',([n],show)=>[
    bar(24,26,312,37,12,8,teal)+cells(24,85,312,37,12,i=>i>=8?paper:Math.floor(i/n)%2?gold:sky)+
    repeat(Math.floor(8/n),i=>mark(24+i*26*n,131,26*n,ink))+rail(0,n,1,6),
    '现有 8 格，每段 '+n+' 格，即 '+F(n,12)+' 米。','有 '+Math.floor(8/n)+' 段完整长度，余 '+8%n+' 格。长度比值为 '+mixed(8,n)+'，一共只能剪出 '+Math.floor(8/n)+' 段完整的小段。']);
  task('fraction-known-part-recover-referent-whole','从装出的米找回整袋','recover-total','一袋米倒出 12 千克。切换它所对应的分率，看看原来整袋质量怎样变。',[C('已倒出的份额',['2/5','3/5','4/5']),C('显示',['已倒出','复原整袋'])],'按分率还原',([k,all],show)=>{
    const n=k+2,v=12/n;
    return [repeat(show||all?5:n,i=>rect(23+i*64,122-14*v,56,v*14,i<n?gold:mint,8,ink)+txt(51+i*64,114,show?v:'？'))+
      mark(23,27,n*64-8,ochre)+txt(19+n*32,19,'12 千克')+centre(show?'原来 '+v*5+' 千克':'高表示每份质量'),
      '已倒出 '+F(n,5)+'，显示'+(all?'整袋。':'倒出的部分。'),'12 千克对应 '+n+' 份，整袋有 5 份，12 ÷ '+F(n,5)+' ＝ '+v*5+' 千克。'];
  });
  task('fraction-operation-estimate-by-size','在半倍与一倍之间','bound-product','从 12 出发，乘数以六分之一为单位变化。把积与原数的一半和全部作比较。',[R('乘数的分子',1,9,4)],'用两个界限估计',([n],show)=>{
    const s=n<3?'不到一半':n===3?'正好一半':n<6?'半倍与一倍之间':n===6?'恰好一倍':'超过一倍';
    return [centre('12 × '+F(n,6),28)+bar(27,65,306,35,9,n,teal)+line(129,53,129,113,orange,3)+line(231,53,231,113,orange,3)+
      tag(129,133,'6')+tag(231,133,'12')+(show?txt(27+n*34,52,n*2,jade):'')+rail(0,n,1,9),
      '乘数是 '+F(n,6)+'。','乘数 '+cmp(n,3)+' 1/2 且 '+cmp(n,6)+' 1。积为 '+n*2+'，'+s+'。'];
  });
  task('fractional-product-between','两个端点都要过关','open-product-range','用 3/4 乘一个分数，让积严格落在 1/4 和 1/2 之间。端点空心表示不含端点。',[R('乘数的分子',1,10,4)],'逐端检查',([n],show)=>{
    const x=24+n*26;
    return [centre('3/4 × '+F(n,12),24)+ruler(24,97,312,12,4)+line(128,97,232,97,teal,7)+repeat(2,i=>dot(128+i*104,97,7,paper,ink)+tag(128+i*104,131,i?'1/2':'1/4'))+
      via(x,55,x,86,orange,3)+rail(0,n,1,10),
      '当前乘数为 '+F(n,12)+'。','积是 '+F(n,16)+'。'+(n>4&&n<8?'严格在 4/16 与 8/16 之间。':n===4||n===8?'恰好等于一个端点，不能选。':n<4?'还没达到下限。':'超过上限。')];
  });
  task('multiply-fraction-of','在已选部分继续分','nested-parts','一张纸先取左侧 2/3，再取其中的几分之几。把第一步选中的部分单独放大，看两个整体有何不同。',[R('第二次取几个 1/4',1,4,3),C('参照',['整张','第一次选出的部分'])],'还原成整张的份额',([n,k],show)=>[
    matrix(k?95:53,10,k?8:12,4,21,(i,x,y)=>x>=8?paper:y<n?gold:teal)+
    mark(k?95:53,109,168,ochre)+centre(show?(k?F(n,4):frac(2*n,12)):k?'只看第一次选区':'包括右边未选区',142)+rail(0,n,1,4),
    '第二次取 '+F(n,4)+'，参照'+(k?'第一次选区。':'整张纸。'),'金色占已选部分的 '+F(n,4)+'，占整张的 2/3 × '+F(n,4)+' ＝ '+frac(2*n,12)+'。']);
  task('pep6a-after-saving','节约的是哪一段','saved-or-left','原用水量被分成六份。拖动改变原量，再看减少量与现在用量相加能否还原。',[R('原用水量',30,90,60,'升',6),C('减少',['1/6','1/3','1/2'])],'两种算法核对',([n,k],show)=>{
    const v=n*(k+1)/6;
    return [centre('原来 '+n+' 升',27)+bar(27,49,306,43,6,5-k,teal,gold)+tag(92,116,'绿色是现在')+tag(262,116,'金色是节约')+
      (show?tag(180,143,n+' − '+v+' ＝ '+(n-v)):'')+rail(0,n,30,90),
      '从 '+n+' 升中减少 '+frac(k+1,6)+'。','现在还用 '+frac(5-k,6)+'，即 '+(n-v)+' 升。加回节约的 '+v+' 升就是原量。'];
  });
  task('pep6a-cut-ribbon','剪成几段还是每段几米','division-units','一卷 3 米长的绸带。上面指定段数，下面指定每段的长度，尝试让两排剪口对齐。',[R('上排平分段数',2,6,3),C('下排每段',['1/2 米','3/4 米','1 米','3/2 米'])],'核对商的单位',([n,k],show)=>{
    const d=[6,4,3,2][k];
    return [centre('同样长的 3 米',27)+cells(24,44,312,34,n,i=>i%2?mint:teal)+cells(24,91,312,34,d,i=>i%2?sand:gold)+
      note(180,145,show?'上排求长度 · 下排求段数':n+' 段与每段 '+frac(3,d)+' 米')+rail(0,n,2,6),
      '上排 '+n+' 段，下排每段 '+frac(3,d)+' 米。','上排每段长 '+frac(3,n)+' 米，下排可剪 '+d+' 段。'+(n===d?'剪口重合。':'段数不同，剪口不能全部重合。')];
  });
  task('pep6a-integer-bridge','整数除数也有倒数','whole-divisor','把 2/3 张纸平均分给几人。切换分格方式，和乘这个整数的倒数对比。',[R('人数',2,6,4,'人'),C('显示',['只画原来的三份','再均分给每人'])],'写成乘法',([n,k],show)=>[
    repeat(k||show?n:1,i=>bar(33,18+106*i/n,294,106/(k||show?n:1),3,2,(k||show)&&!i?gold:teal))+
    centre(show?'2/3 × '+F(1,n)+' ＝ '+frac(2,3*n):n+' ＝ '+F(n,1),149)+rail(0,n,2,6,180),
    '把 2/3 平分给 '+n+' 人。'+(k?'按行分。':'先看原量。'),n+' ＝ '+F(n,1)+'。除以 '+n+' 相当于取 '+F(1,n)+'，即乘 '+F(1,n)+'。每人得到 '+frac(2,3*n)+' 张。']);
  task('pep6a-join-fractions','先算面积或先算份额','associate-factors','一片地先取 3/5，再取其中 2/3。拖动总面积，在同一块地上对照两种算法。',[R('总面积',30,150,90,'平方米',15),C('路线',['逐步算面积','先合并份额'])],'核对两条路径',([n,k],show)=>[
    matrix(22,20,5,3,34,(i,x,y)=>x>=3?paper:y<2?teal:gold)+tag(275,43,k?'3/5 × 2/3':n+' × 3/5')+
    tag(275,80,k?'得 2/5':'得 '+3*n/5+' 平方米')+tag(275,118,show?2*n/5+' 平方米':k?'再乘 '+n:'再取 2/3')+rail(0,n,30,150),
    '总面积 '+n+' 平方米，先算'+(k?'两步份额。':'第一次选中的面积。'),'绿色占 6/15，即 2/5。两种算法的结果都是 '+n*2/5+' 平方米。']);
  task('pep6a-land-factor','一块地的几分之几','land-fraction','四个等大的田区，金色为已选。点一列取到那里，拖动改变每个区的面积。',[R('每区',2,6,3,'公顷'),R('选几区',1,4,2)],'合成所选面积',([n,k],show)=>[
    matrix(34,10,4,n,23,(i,x)=>x<k?gold:mint,(i,g)=>tap(1,i%4+1,g))+tag(242,40,'每格 1 公顷')+tag(242,79,'整片 '+n*4+' 公顷')+tag(242,118,show?'选 '+n*k+' 公顷':'取 '+F(k,4))+
    rail(0,n,2,6),'每区 '+n+' 公顷，选了 '+k+' 区。',4*n+' × '+F(k,4)+' ＝ '+n*k+' 公顷。分母把全地均分为四区，分子表示所选区数。']);
  task('pep6a-larger-reference','多出来的部分接在哪里','increase-base','第一轮分成四份，第二轮比第一轮多若干个四分之一。拖动第一轮总次数。',[R('第一轮',40,88,60,'次',4),R('增加几个 1/4',1,3,1)],'把原量也算进去',([n,k],show)=>[
    bar(30,21,172,32,4,4,teal)+cells(30,80,(4+k)*43,34,4+k,i=>i<4?teal:gold)+line(202,13,202,124,ink,2,'5 4')+
    centre(show?'增加 '+n*k/4+' 次 · 共 '+n*(4+k)/4+' 次':'绿色为第一轮，金色为新增',142)+rail(0,n,40,88),
    '第一轮 '+n+' 次，第二轮增加 '+F(k,4)+'。','增加 '+n*k/4+' 次，第二轮是第一轮的 '+F(4+k,4)+'，共 '+n*(4+k)/4+' 次。']);
  task('reciprocal-order-pivot','倒数落在一的哪侧','reciprocal-line','拖动滑块改变蓝点对应的分子，数轴同时标出原数及倒数。让两点在 1 处重合。',[R('原数的分子',1,8,3)],'核对位置',([n],show)=>{
    const x=27+76*n/4,u=27+76*4/n;
    return [ruler(27,92,304,16,4)+repeat(5,i=>txt(27+76*i,118,i,ink,12))+line(103,32,103,139,coral,2,'4 4')+
      dot(x,87,6,blue)+line(x,47,x,81,blue)+tag(x,39,F(n,4),blue)+dot(u,97,6,jade)+line(u,103,u,125,jade)+tag(u,143,show?F(4,n):'？',jade)+rail(0,n,1,8),
      '蓝点为 '+F(n,4)+'，绿点为倒数。',F(n,4)+' '+cmp(n,4)+' 1，倒数 '+F(4,n)+' '+cmp(4,n)+' 1。两者乘积始终为 1。'];
  });
  task('reciprocal-product-one-and-zero-exception','谁能让积成为一','reciprocal-test','选择第一个数，再点选搭档。用是否达到完整一条验证，不要只看交换外形。',[C('原数',['0','2/3','3'],1),C('搭档',['1/3','2/3','3/2'])],'验证乘积',([i,j],show)=>{
    const a=[0,2,9][i],b=[2,4,9][j],p=a*b;
    return [centre(frac(a,3)+' × '+frac(b,6),29)+rect(26,57,306,31,paper)+rect(26,57,p*3.4,31,p===18?teal:gold)+
      repeat(6,k=>line(26+61.2*k,49,26+61.2*k,96,k===1?coral:ink,k===1?3:1)+txt(26+61.2*k,110,k,ink,12))+
      repeat(3,k=>tap(1,k,chip(65+115*k,144,92,['1/3','2/3','3/2'][k],j===k)))+tag(180,186,show?'乘积 '+frac(p,18):'红线是 1'),
      '试算 '+frac(a,3)+' × '+frac(b,6)+'。',a===0?'0 乘任何数都是 0，所以 0 没有倒数。':'积为 '+frac(p,18)+'，'+(p===18?'这两个数互为倒数。':'未得到 1，请换一个数。')];
  });
  task('remaining-capacity-parts','书箱空着的位置','unfilled-capacity','箱内每格能放同样多的书。已装两格共若干本，改变全箱格数，查还能装多少本。',[R('已装本数',6,16,10,'本',2),R('总格数',3,6,5)],'核对空余量',([n,d],show)=>[
    repeat(d,i=>rect(20+i*53,13,49,108,i<2?sky:paper,4,ink)+repeat(n/2,j=>rect(24+i*53,105-11*j,41,9,i<2?blue:show?gold:paper,2,i<2?blue:'#bdd7d5')))+
    centre(show?'还可装 '+(d-2)*n/2+' 本':'已装 '+F(2,d),143)+rail(0,n,6,16),
    '已装 '+n+' 本，共有 '+d+' 格。','每格 '+n/2+' 本，空着 '+(d-2)+' 格，共还能装 '+n*(d-2)/2+' 本。全箱容量是 '+n*d/2+' 本。']);
  task('repeat-fraction-shading-as-product','把几张纸上的涂色拼起来','repeated-share','每张纸都分六格，取同样多。调整纸张数，观察下排的涂色能铺满几张。',[R('纸张数',2,4,3,'张'),R('每张涂色',1,5,3,'格')],'按一张为单位',([n,k],show)=>[
    repeat(n,i=>bar(20+i*81,19,77,42,6,k,teal))+repeat(n,i=>bar(20+i*81,81,77,34,6,Math.max(0,n*k-i*6),gold))+
    centre(show?n+' × '+F(k,6)+' ＝ '+mixed(n*k,6):'每六格是一张',143)+rail(0,n,2,4),
    n+' 张，每张涂 '+k+' 格。','共有 '+n*k+' 格，以一张的 6 格为单位，合计 '+mixed(n*k,6)+' 张。']);

  task('reduce-fractions','找出能整组并格的数','reduce-fraction','有 24 格。改变涂色格数，再选每组几格。检查涂色终点是否落在组与组的交界上。',[R('涂色格数',4,22,16),C('每组格数',['2','3','4','6','8'],2)],'约分后还能约吗',([n,k],show)=>{
    const q=[2,3,4,6,8][k],ok=n%q===0,g=gcd(n,24);
    return [bar(24,33,312,38,24,n,teal)+ticks(24,23,312,24/q,60)+line(24+13*n,17,24+13*n,92,orange,3)+
      centre(show?(ok?F(n,24)+' ＝ '+F(n/q,24/q):'橙线切开了一个组'):'每组 '+q+' 格',126)+rail(0,n,4,22),
      F(n,24)+'，每 '+q+' 格合并。',ok?(q===g?'分子、分母已经互质。':'还可以继续约分。')+'最简分数是 '+frac(n,24)+'。':'涂色格数不能被 '+q+' 整除，应选分子和分母的公因数。'];
  });
  task('equivalent-fraction-audit','同加和同乘有何不同','add-vs-scale','从 3/5 出发，同时改动分子与分母，把结果放在等长纸带上看。',[R('改动的数',1,5,2),C('做法',['同时加','同时乘'])],'比较分数值',([n,k],show)=>{
    const a=k?3*n:3+n,b=k?5*n:5+n;
    return [row(21,'原来',3,5,teal,true)+row(76,'现在',a,b,blue,true)+line(200,13,200,118,orange,3,'4 4')+
      centre(show?F(a,b)+' '+cmp(a*5,b*3)+' 3/5':'橙线对齐原终点',141)+rail(0,n,1,5),
      '分子分母都'+(k?'乘 ':'加 ')+n+'。',k?'两个数同乘正数，涂色区域的大小不变。':'同加 '+n+' 得 '+F(a,b)+'。空白格仍有两格，但每格变小，所以涂色占比增大。'];
  });
  task('grouped-colour-fraction','按同样高的纸叠计数','stacks-reduce','红卡 6 张，蓝卡 12 张。改变各色每叠张数，看看能否直接按叠数求红卡占比。',[C('红卡每叠',['2 张','3 张','6 张']),C('蓝卡每叠',['2 张','3 张','6 张'],1)],'按张数复核',([a,b],show)=>{
    const x=[2,3,6][a],y=[2,3,6][b],m=6/x,n=12/y;
    return [repeat(m+n,i=>repeat(i<m?x:y,j=>rect(21+i*36,105-j*14,32,13,i<m?orange:blue,2,ink)))+
      tag(180,143,'红 '+m+' 叠 · 蓝 '+n+' 叠')+centre(show?F(m,m+n)+' '+cmp(m*3,m+n)+' 6/18':'一叠代表几张？'),
      '红叠各 '+x+' 张，蓝叠各 '+y+' 张。',x===y?'每一叠有同样多张，按叠数算也得到 1/3。':'每叠代表的张数不同。按实际张数是 6/18，即 1/3。'];
  });
  task('scale-missing-term','让两条色带恰好对齐','equivalent-top','原色带占 2/5。改变下方分母，再拖动下方分子，让两条色带恰好同长。',[C('新分母',['10','15','20']),R('新分子',1,10,5)],'检验同时扩大',([k,n],show)=>{
    const d=10+k*5;
    return [bar(27,17,306,37,5,2,teal)+bar(27,77,306,36,d,n,blue,paper,pick(1,10))+line(149.4,11,149.4,126,orange,2,'5 4')+centre(show?F(n,d)+' '+cmp(n,d*2/5)+' 2/5':'每个旧格分成 '+d/5+' 份',143)+rail(1,n,1,10),
      '尝试 '+F(n,d)+'。','分母乘 '+d/5+'，分子也要乘 '+d/5+'。'+(n===d*2/5?'两端已对齐。':'还差 '+Math.abs(n-d*2/5)+' 格，要向'+(n<d*2/5?'右。':'左。'))];
  });

  // Rows run from the front to the back. Right views therefore place the
  // front at the left. Geometry is derived from occupied cells, not pictures.
  const poly=(points,c,s=ink,w=1.3)=>path('M'+points.map(p=>p.join(' ')).join('L')+'Z',c,s,w);
  const topMask=(rows,level=1)=>rows.slice().reverse().map(r=>r.map(n=>+(n>=level)));
  const front=rows=>rows[0].map((_,i)=>Math.max(...rows.map(r=>r[i])));
  const side=rows=>rows.map(r=>Math.max(...r));
  const total=rows=>rows.flat().reduce((a,b)=>a+b,0);
  const occupied=rows=>rows.flat().filter(n=>n>0).length;
  function solid(x,y,w,d,h,colors){
    const p=[x,y-h],q=[x+w,y-h],r=[x+w+d,y-h-d*.66],s=[x+d,y-h-d*.66];
    return poly([q,r,[r[0],r[1]+h],[x+w,y]],colors[1])+poly([p,q,r,s],colors[2])+rect(x,y-h,w,h,colors[0],0,ink,1.15);
  }
  const cubes=['#52b5a8','#207b76','#b7edd3'],focusCube=['#ffc55c','#c7803c','#ffe6a5'];
  function stack(rows,accent=()=>false){
    const w=rows[0].length,d=rows.length,h=Math.max(...rows.flat());
    const s=Math.min(39,155/(w+.54*d),118/(h*.83+d*.36)),u=s*.54,v=s*.83,left=99-(s*w+u*d)/2;
    let a=card(8,8,181,176)+txt(98,174,'正面朝下方',slate,13);
    for(let j=d-1;j>=0;j--)for(let i=0;i<w;i++){
      const x=left+i*s+u*j,y=145-j*u*.66;
      a+=poly([[x,y],[x+s,y],[x+s+u,y-u*.66],[x+u,y-u*.66]],'#e1efed','#afc5c3');
      a+=repeat(rows[j][i],k=>solid(x,y-k*v,s,u,v,accent(i,j,k)?focusCube:cubes));
    }
    return a;
  }
  function face(rows,dir,caption='',level=1,counts=false){
    const vector=dir===0?front(rows):side(rows);
    const grid=dir===2?topMask(rows,level):times(Math.max(...vector),k=>vector.map(h=>+(h>=Math.max(...vector)-k)));
    const m=grid.length,n=grid[0].length,s=Math.min(40,121/n,96/m),x=274-s*n/2,y=99-s*m/2;
    return card(197,8,154,176)+tag(274,34,caption||['正面','右面','上面'][dir])+
      repeat(m,r=>repeat(n,c=>rect(x+c*s,y+r*s,s,s,grid[r][c]?sky:'#f5f8f6',1,grid[r][c]?blue:'#c3d4d5',1.4)+
        (counts&&dir===2?txt(x+c*s+s/2,y+r*s+s/2+5,rows[m-1-r][c]||'·',ink,15):'')))+
      note(274,172,dir===0?'左 → 右':dir===1?'前 → 后':'下排靠前');
  }
  const anglePick=(i=0)=>C('正对观察',['正面','右面','上面'],i);
  task('project-a-cube-and-a-long-rectangular-block-with-correct-width','长条上加一块','unit-block-outline','横放的底座宽 3 格、深 1 格、高 1 格。移一移顶上的小正方体，再对照各方向的格数。',[C('顶块',['靠左','居中','靠右']),anglePick()],'核对投影尺寸',([i,k],show)=>{
    const rows=[[1,1,1]];rows[0][i]++;
    return [card(8,8,181,176)+solid(22,140,120,24,39,cubes)+solid(22+40*i,101,40,24,39,focusCube)+tag(97,170,'长方体底座')+face(rows,k),
      '顶块在第 '+(i+1)+' 列，观察'+['正面','右面','上面'][k]+'。',k===2?'从上面看到横向三格，顶块覆盖原来的位置。':k===1?'右面宽 1 格、高 2 格。沿长边看，左右的位置重合。':'正面从左到右高 '+rows[0].join('、')+' 格，底座内部没有拼缝。'];
  });
  task('recognize-object-view-front-top-side','后排的方块藏哪儿了','stack-shadow','两块方块前后摆放。改变后排所在列，再换个方向检查能看到几个格子。',[C('后方位置',['正后方','偏右一格']),anglePick()],'查重影',([offset,k],show)=>{
    const r=[[1,0],[1-offset,offset]];
    return [stack(r,(x,y)=>y===1)+face(r,k),['前后对齐。','后排偏右。'][offset]+'从'+['正面','右面','上面'][k]+'看。',!offset&&!k?'同一条视线上两块重叠，正面图只有一格。':'两个方块投在不同位置，图上能分出两格。'];
  });
  task('bnu-four-lower-column-cross','核对两张图的最高层','maximum-height','改变后排高塔。右面的草图标了一个最高层数，检查它是否与正面相符。',[R('后塔高度',1,4,3),R('右面草图最高层',1,4,2)],'核实共同高度',([h,n],show)=>{
    const r=[[1,2],[h,1]],m=Math.max(h,2);
    return [stack(r,(x,y)=>!x&&y)+face(r,show?1:0,show?'实测右面':'先看正面'),
      '后塔 '+h+' 层，草图声称最高 '+n+' 层。','实际最高 '+m+' 层。'+(m===n?'通过高度检查，还要核对前后各排的层数。':'换到右面不能改变模型的最大高度。')];
  });
  task('infer-view-ambiguity-request-second-view','俯视图相同的双塔','top-hides-height','两堆方块都占地。保持占地格不动，调节右堆高度，再换到能看出差异的一面。',[R('右堆层数',1,4,3),C('观察',['上面','正面'])],'找出俯视图没给的信息',([h,frontView],show)=>{
    const r=[[2,h]];
    return [stack(r,x=>x===1)+face(r,frontView?0:2,'',1,show),'右堆 '+h+' 层，看'+(frontView?'正面。':'上面。'),'俯视始终只有两格。正面图给出两堆分别高 2 和 '+h+' 层，合计 '+(h+2)+' 块。'];
  });
  task('bnu-four-lower-footprint-top','变高还是新占一格','top-footprint','前排有三堆，后排中间也有一堆。尝试把新方块放到不同位置，观察底层占地变化。',[C('新增位置',['暂不加','加在中堆','放到后右空格']),R('前左堆高',1,3,2)],'检查占地',([i,h],show)=>{
    const r=[[h,1+(i===1),1],[0,1,+(i===2)]];
    return [stack(r,(x,y,z)=>i===1?x===1&&!y&&z:i===2&&x===2&&y)+face(r,2,'俯视占格',1,show),
      '前左高 '+h+'，共有 '+total(r)+' 块。','俯视占 '+occupied(r)+' 格。'+(i===2?'新块落在空地，增加了一格。':'在原堆上加高不增加占地。')];
  });
  task('bnu-four-lower-hidden-depth','一格的背后能排多深','front-depth','从正面只能看出一格。向正后方逐块加深，再换一个方向观察。',[R('后面增加',0,3,1,'块'),anglePick()],'核对深度',([n,k],show)=>{
    const r=times(n+1,()=>[1]);
    return [stack(r,(x,y)=>y>0)+face(r,k),n+' 块在首块之后，看'+['正面','右面','上面'][k]+'。','总共 '+(n+1)+' 块。正面始终只有一格，右面和上面才显示前后 '+(n+1)+' 格。'];
  });
  task('bnu-four-lower-layered-rebuild','从总数还原第二层','upper-layer-count','底层满铺四格，最多搭两层。根据总数调整试放的第二层块数，再检查。',[R('指定总数',4,8,7,'块'),R('试放上层',0,4,2,'块')],'按层相加',([n,k],show)=>{
    const r=[[1+(k>0),1+(k>1)],[1+(k>2),1+(k>3)]];
    return [stack(r,(x,y,z)=>z>0)+face(r,2,'只看第二层',2),'目标 '+n+' 块，第二层试放 '+k+' 块。','目标需要上层 '+(n-4)+' 块。现在实际 '+total(r)+' 块，'+(total(r)===n?'数量吻合。':total(r)>n?'需拿走一些。':'还要添块。')];
  });
  task('bnu-four-upper-binary-view','读出每一层的密码','encode-layer','选一层，按图中从上到下、每行从左到右的顺序读格子。蓝格记 1，空格记 0。',[C('切片',['第一层','第二层','第三层']),R('后排中堆',1,3,2)],'核对六位记录',([i,h],show)=>{
    const r=[[1,2,1],[0,h,3]],code=topMask(r,i+1).map(v=>v.join(''));
    return [stack(r,(x,y,z)=>z===i)+face(r,2,show?code.join('  '):'第 '+(i+1)+' 层',i+1),'后排中间 '+h+' 层，切到第 '+(i+1)+' 层。','先读后排 '+code[0]+'，再读前排 '+code[1]+'。合并记作 '+code.join('')+'，开头的 0 要保留。'];
  });
  task('bnu-four-upper-layer-plan','这一层下面有支撑吗','layer-support','两层图纸对准同一列。上层一块向右移动，试着让所有上层积木下方都有积木。',[C('底层空位',['第 2 列','第 3 列','没有空位']),R('上层移动块所在列',2,4,2)],'逐列核查',([i,k],show)=>{
    const bottom=[1,+(i!==0),+(i!==1),1],top=[1,+(k===2),+(k===3),+(k===4)],bad=!bottom[k-1];
    return [repeat(2,r=>repeat(4,c=>rect(73+54*c,17+r*55,54,55,[top,bottom][r][c]?(!r&&bad&&c===k-1&&show?orange:r?teal:gold):paper,0,ink)))+
      tag(39,48,'上层')+tag(39,104,'底层')+txt(320,48,top.join(''),ink,12)+txt(320,104,bottom.join(''),ink,12)+rail(1,k,2,4),
      '图纸共 '+total([bottom,top])+' 块，移动块在第 '+k+' 列。',bad?'第 '+k+' 列上层有块、下层为空，不能按竖直无悬空的要求搭出。':'每个上层方块都对应一个底层方块，可以照图搭。'];
  });
  task('compare-aligned-front-and-side-heights-in-a-single-row-block-layout','沿着一排看到多高','end-view','三堆沿左右方向排在一起。改变中间高度，再由一端观察，找出决定轮廓的那一层。',[R('中间堆',1,4,2),C('观察',['正面','右端'])],'核对最高堆',([n,k],show)=>{
    const r=[[2,n,3]],m=Math.max(n,3);
    return [stack(r,(x,y,z)=>show&&z===m-1)+face(r,k),r[0].join('、')+' 层，观察'+(k?'右端。':'正面。'),'从一端看，三堆在同一列里，最高到 '+m+' 层。中间堆只有超过原来最高的 3 层才会抬高轮廓。'];
  });
  task('hidden-extra-cube','加一块，能让两面都不变吗','add-hidden','前面一堆高 2，正后方一堆高 3。试放一块，分别对照正面与俯视图。',[C('加一块',['还没加','前堆顶','后堆顶','右边空地']),C('对照',['正面','上面'])],'双重核对',([i,k],show)=>{
    const ref=[[2,0],[3,0]],r=[[2+(i===1),+(i===3)],[3+(i===2),0]];
    return [stack(r,(x,y,z)=>z>=ref[y][x])+face(r,k?2:0),['保持原状','加在前堆','加在后堆','加在右边'][i]+'，检查'+(k?'上面。':'正面。'),!i?'先记住正面最高三层，俯视前后两格。':i===1?'前堆补到三层，最高层数与占地都不变。':i===2?'后堆升为四层，正面轮廓改变。':'新占了右侧位置，正面和俯视都变化。'];
  });
  task('reconstruct-a-cube-layout-by-cross-checking-three-views','同一组轮廓能有几种摆法','three-view-ambiguity','后左高 2，前右高 1，后右为空。调节前左，目标正面从左到右为 2、1，右面从前到后为 2、2。',[R('前左堆',1,3,1),anglePick()],'核对三个方向',([n,k],show)=>{
    const r=[[n,1],[2,0]];
    return [stack(r,(x,y)=>!x&&!y)+face(r,k,'',1,show),'前左高 '+n+'，看'+['正面','右面','上面'][k]+'。','正面 '+front(r).join('、')+'，右面 '+side(r).join('、')+'。'+(n===2?'两个方向都满足。':n===1?'正面虽对，右面前排还差一层。':'正面左列和右面前排都太高。')];
  });
  task('single-view-ambiguity','把顶块移到另一边','same-top-different-front','两块并排落地，第三块放在左边或右边。比较同一面在两种摆法下的形状。',[C('顶块位置',['左堆','右堆']),C('正对观察',['顶面','正面'])],'比较另一种摆法',([i,k],show)=>{
    const r=[[2-i,1+i]];
    return [stack(r,(x,y,z)=>z>0)+face(r,k?0:2),i?'顶块在右，'+(k?'看正面。':'看顶面。'):'顶块在左，'+(k?'看正面。':'看顶面。'),'当前正面从左到右为 '+r[0].join('、')+' 层。交换顶块后两列互换，俯视仍并排占两格。'];
  });
  task('top-view-spare-block','分出没有落地的块','above-base','六块相同积木在方格底板上搭出不同形状。换摆法，分开看落地和叠起的部分。',[C('摆法',['两堆','三堆','四堆','五堆']),C('突出显示',['落地的','叠起的'])],'按占地反推',([k,upper],show)=>{
    const r=[[[3,3]],[[1,3,2]],[[2,1],[2,1]],[[1,2,1],[1,1,0]]][k],n=occupied(r);
    return [stack(r,(x,y,z)=>upper?z>0:z===0)+face(r,2,'俯视占地',1,show),'占地 '+n+' 格，金色代表'+(upper?'叠起的块。':'落地的块。'),'叠在其他块上的有 6 − '+n+' ＝ '+(6-n)+' 块。每个占地格只对应一个落地块。'];
  });
  task('cube-stack-check-allowed-heights-from-multiple-views','两面约束一座塔','two-profile-constraints','前后各搭一堆。试着同时满足正面高 3 层、右面从前到后高 2 层与 3 层。',[R('前排',1,4,2),R('后排',1,4,1),anglePick()],'找出冲突',([a,b,k],show)=>{
    const r=[[a],[b]],m=Math.max(a,b);
    return [stack(r,(x,y)=>!y)+face(r,k),'前 '+a+'、后 '+b+'，看'+['正面','右面','上面'][k]+'。',m!==3?'正面高度是 '+m+'，需要让其中至少一堆达到 3 且都不超过 3。':a!==2||b!==3?'正面合格，右面依然是 '+a+'、'+b+'，核对前后次序。':'三项都满足，正面由后排高塔决定。'];
  });
  task('find-a-minimum-and-test-hidden-depth-from-one-cube-silhouette','最少要搭几块','minimum-block-count','正面轮廓是左高 2、右高 1。试着沿前后方向加一排，找出块数的最小值。',[C('后排摆放',['不加','左一块','两边各一块','右叠两块']),anglePick()],'对照正面目标',([i,k],show)=>{
    const r=[[2,1],[[0,0],[1,0],[1,1],[0,2]][i]];
    return [stack(r,(x,y)=>y===1)+face(r,k),'共 '+total(r)+' 块，从'+['正面','右面','上面'][k]+'看。',(front(r)[1]===1?'正面吻合。':'右侧超过目标。')+'三个正面方格各需要至少一块，单排 2＋1 就能搭出，最少三块。'];
  });
  task('pep5a-view-footprint','从层高表点数方块','height-table','俯视图写出每堆层数。选一格改层高，比较逐格求和与逐层数块。',[C('选格',['前左','前右','后左','后右']),R('层数',0,4,2)],'逐层对账',([i,h],show)=>{
    const r=[[1,2],[3,1]];r[Math.floor(i/2)][i%2]=h;
    return [stack(r,(x,y)=>x+2*y===i)+face(r,2,'每堆层数',1,true),
      '第 '+(i+1)+' 格改为 '+h+' 层，俯视占 '+occupied(r)+' 格。','按堆求和为 '+r.flat().join('＋')+' ＝ '+total(r)+'。逐层数为 '+times(Math.max(...r.flat()),j=>total(topMask(r,j+1))).join('＋')+'，总数相同。'];
  });

  // A colored object has a stable identity even when the viewer changes sides.
  const station=(x,y,a=0)=>place(x,y,dot(0,0,11,paper,ink)+dot(0,0,5,blue)+path('M-6 -13L0 -22L6 -13Z',orange),1,a);
  const icons=[
    (x,y)=>dot(x,y,12,coral,paper,2),
    (x,y)=>place(x,y,path('M0 -14L13 11H-13Z',jade,paper,2)),
    (x,y)=>rect(x-10,y-10,20,20,gold,2,ink),
    (x,y)=>place(x,y,path('M0 -16L5 -5L16 -4L8 4L10 15L0 9L-10 15L-8 4L-16 -4L-5 -5Z',gold,ink,1.2))
  ];
  const names=['红圆','绿三角','黄方块','星星'];
  const photo=(title,art)=>card(188,10,162,178)+tag(269,36,title)+art;
  const ellipse=(x,y,a,b,fill,c=ink)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="'+fill+'" stroke="'+c+'" stroke-width="1.4"/>';
  task('bnu-two-lower-view-label','从盒面的图案找位置','box-symbols','盒子位置固定。转到正面、右面或上面，检查镜头正对的图案。',[anglePick(),C('图案安排',['原样','上面与右面对换'])],'对照观察位置',([k,swap],show)=>{
    const f=[0,swap?3:1,swap?1:3];
    return [solid(29,151,94,43,83,cubes)+icons[f[0]](76,109)+icons[f[1]](145,99)+icons[f[2]](98,54)+
      photo('镜头里',rect(222,59,94,94,sky,2,ink)+icons[f[k]](269,106)+note(269,176,show?names[f[k]]:'正对哪面？')),
      '镜头在'+['正前方','正右方','正上方'][k]+'，'+(swap?'两面已对换。':'图案原样。'),'正对'+['前面','右面','上面'][k]+'能看到'+names[f[k]]+'，斜看盒子才可能同时见到几面。'];
  });
  task('bnu-six-upper-shadow-solids','相同圆底，不同轮廓','cone-cylinder','圆柱和圆锥的底面半径相等且竖直放置。改变两者的共同高度，再比较正投影外轮廓。',[R('共同高度',2,5,4,'格'),C('看外轮廓',['正上方','正前方'])],'核对轮廓',([h,sideView],show)=>{
    const y=126-17*h;
    return [repeat(2,i=>{
      const x=49+79*i;
      return ellipse(x,126,31,12,mint)+(i?path('M'+(x-31)+' 126L'+x+' '+y+'L'+(x+31)+' 126Q'+x+' 150 '+(x-31)+' 126Z',gold,ink):
        path('M'+(x-31)+' '+y+'v'+h*17+'q31 24 62 0v-'+h*17+'Z',teal,ink)+ellipse(x,y,31,12,mint));
    })+card(177,9,175,140)+tag(264,33,sideView?'正视':'俯视')+
      repeat(2,i=>sideView?i?poly([[278,133],[340,133],[309,133-h*17]],gold):rect(191,133-h*17,62,h*17,mint,0,ink):dot(222+i*84,90,31,i?gold:mint,ink))+rail(0,h,2,5,179),
      '高度 '+h+' 格，'+(sideView?'从前面看。':'从上面看。'),sideView?'圆柱投影为长方形，圆锥投影为三角形。':'两者从上方看都是等大的圆。只比较外轮廓，顶点不另画。'];
  });
  task('bnu-two-lower-hidden-side','判断盒背有没有画','box-hidden-face','两只盒子正面都画了红圆。切换盒子，再绕到背面，看看先前能知道什么。',[C('盒子',['甲盒','乙盒']),C('镜头',['正对前面','正对背面'])],'查信息够不够',([k,back],show)=>{
    return [rect(43,65,96,68,sky,4,ink)+line(46,133,136,133,coral,4)+station(91,back?31:165,back?180:0)+
      photo('正对观察',rect(219,56,100,96,mint,5,ink)+(!back?icons[0](269,104):k?icons[3](269,104):'')+note(269,174,back?'背面':'前面')),
      (k?'乙盒':'甲盒')+'，从'+(back?'背后':'前面')+'观察。',back?(k?'背面有星星。':'背面没有图案。')+'两只盒子正面一样，背面不同。':'两只盒子的红圆相同。正面照片无法告诉你背面是否有图。'];
  });
  task('bnu-three-upper-camera-order','沿参观路线拍照','room-itinerary','橙点沿走廊移动，镜头始终对准所在站的展品。改变方向，比较相册里的先后顺序。',[R('第几站',1,4,2),C('路线',['从左门进','从右门进'])],'按行走顺序回放',([n,rev],show)=>{
    const pos=i=>rev?3-i:i;
    return [line(51,90,309,90,slate,5)+repeat(4,i=>tap(0,i+1,rect(22+86*pos(i),13,58,49,ivory,5,ink)+icons[pos(i)](51+86*pos(i),38)))+
      station(51+86*pos(n-1),90)+repeat(4,i=>rect(24+i*86,121,54,54,paper,6,ink)+(show||i<n?icons[pos(i)](51+i*86,148):txt(51+i*86,153,'？'))),
      (rev?'右门':'左门')+'进入，第 '+n+' 站拍到'+names[pos(n-1)]+'。','完整顺序为'+times(4,i=>names[pos(i)]).join('、')+'。返程时按相反顺序遇到这些展品。'];
  });
  function carView(view,x=269,y=104){
    if(view===1)return place(x,y,path('M-58 20V-6L-33 -11L-14 -35H17L42 -10L58 -6V20Z',teal,ink,2)+
      path('M-26 -11L-11 -29H15L31 -11Z',sky,ink)+dot(-32,20,12,ink)+dot(32,20,12,ink)+dot(50,1,5,gold));
    return place(x,y,path('M-51 24V-6L-41 -34H41L51 -6V24Z',teal,ink,2)+
      rect(-34,-30,68,23,sky,6,ink)+repeat(2,i=>rect(-45+72*i,20,18,13,ink,4)+(view?rect(-42+i*68,1,16,14,orange,2,ink):dot(-34+i*68,8,8,gold,ink)))+rect(-16,8,32,10,paper,1,ink));
  }
  const carTop=(x,y)=>place(x,y,rect(-31,-17,62,34,teal,7,ink)+rect(-12,-16,29,32,sky)+repeat(2,i=>dot(24,-9+i*18,5,gold,ink)+rect(-30,-13+i*18,7,8,orange,1,ink)));
  task('bnu-three-upper-car-view','灯形告诉你车头在哪边','car-view','俯视图中，车头朝右且灯是圆的。移动镜头，找出正对两盏方灯的位置。',[C('拍摄点',['右边','下方','左边'])],'比对车灯',([k],show)=>[
    carTop(91,97)+station([158,91,24][k],[97,154,97][k],[270,0,90][k])+photo('镜头取景',carView(k)+tag(269,164,show?['车头','侧面','车尾'][k]:'哪一面？')),
    '镜头移到图的'+['右侧','下方','左侧'][k]+'。',['两盏圆灯在车头，镜头位于车前。','只看到侧面轮子和车窗，不能当作正面。','尾部方灯朝向镜头，车头在另一边。'][k]]);
  const still=(order,y=99)=>repeat(order.length,i=>icons[order[i]](269+(i-(order.length-1)/2)*48,y));
  task('bnu-three-upper-corner-photo','从照片倒推镜头朝向','camera-heading','俯视图上北下南，黄盒在西、圆盘在东。换到桌子另一侧，检查照片里谁在右。',[C('镜头位置',['桌子南侧','桌子北侧']),C('物件摆法',['原样','东西互换'])],'判断东西与左右',([north,swap],show)=>{
    const a=swap?[0,2]:[2,0],p=north?a.slice().reverse():a;
    return [rect(22,69,142,62,sand)+tag(25,30,'北')+icons[a[0]](64,100)+icons[a[1]](122,100)+station(93,north?37:163,north?180:0)+
      photo('照片',still(p)+note(269,155,show?'右是'+(north?'西':'东'):'看右侧')),
      '镜头朝'+(north?'南':'北')+'，右边是'+names[p[1]]+'。','朝'+(north?'南时右手指西':'北时右手指东')+'，和实物的东西位置一起核对，才能还原拍摄处。'];
  });
  task('bnu-three-upper-desk-block','让后排的杯子露出来','overlap-view','俯视图中，方盒比杯子高。将杯子向右移，换到桌子右面，比较两件物品的轮廓。',[R('杯子右移',0,3,0,'格'),C('方向',['正前看','右边看'])],'检查遮挡',([n,k],show)=>{
    const cup=(x,y)=>rect(x-11,y-32,22,32,gold,3,ink)+ellipse(x,y-32,11,4,ivory);
    return [rect(18,15,139,121,mint)+rect(54,76,42,42,blue)+dot(75+21*n,43,11,gold,ink)+station(k?178:76,k?76:151,k?270:0)+
      card(198,13,151,129)+cup(k?308:250+21*n,122)+rect(k?216:229,46,42,76,blue,2,ink)+rail(0,n,0,3,180),
      '杯子右移 '+n+' 格，'+(k?'从右边看。':'从正前看。'),k?'从右侧看，前后位置分开，能看见杯子。':n===0?'正面轮廓完全重合，较高的方盒遮住小杯。':n===1?'杯子的一部分仍被盒子遮挡。':'两件物品的正面轮廓已分开。'];
  });
  task('bnu-three-upper-height-order','把相机从平视升到俯视','box-elevation','镜头在同一侧绕盒子中心升高。拖动到最高处，观察盒盖和正面各自露出的高度。',[R('俯角',0,90,30,'°',15)],'对照两个极端',([a],show)=>{
    const t=a*Math.PI/180,c=Math.cos(t),s=Math.sin(t),h=74*c,d=74*s,y=79-(h+d)/2;
    return [rect(51,77,59,59,mint,0,ink)+line(80,106,80-67*c,106-67*s,ink,2,'3 4')+dot(80-67*c,106-67*s,9,orange,ink)+
      rect(193,y,118,d,gold,0,ink)+rect(193,y+d,118,h,teal,0,ink)+note(250,147,'金色盒盖 · 绿色正面')+rail(0,a,0,90,179),
      '镜头俯角 '+a+'°。',a===90?'正上方只看见盒盖。':a===0?'正前平视时只见正面。':'斜向下看，两面都有投影。越接近正上方，盒盖看上去越宽。'];
  });
  task('bnu-three-upper-opposite-seats','隔桌相对的左右手','opposite-hands','两人坐在桌子两边，面对对方。把棋盒放在对方一只手边，观察它在自己哪边。',[C('对方哪边',['对方左手','对方右手']),C('视角',['从我这边看','从对方看'])],'核对左右手',([right,other],show)=>{
    const onLeft=Boolean(right)!==Boolean(other);
    return [rect(28,62,131,73,sand)+station(94,33,180)+station(94,164)+icons[2](right?51:135,85)+
      photo(other?'对方视角':'我的视角',icons[2](onLeft?226:312,99)+line(269,60,269,135,ink,1,'5 4')+tag(227,160,'左')+tag(312,160,'右')),
      '棋盒在对方'+(right?'右':'左')+'手旁，现从'+(other?'对方':'我')+'这边看。','在当前视角它在'+(onLeft?'左':'右')+'边。面对面时，对方的左手对应我的右边。'];
  });
  task('bnu-three-upper-window-frame','从窗口看两盏灯','window-rays','这是俯视图。拖动眼睛，沿两侧窗框画出视野边界。只看两盏灯的中心点。',[R('眼睛横向位置',-4,4,0,'格'),C('窗口',['较窄','较宽'])],'逐一点亮可见灯',([n,k],show)=>{
    const x=180+20*n,r=k?47:26,lo=360-2*r-x,hi=360+2*r-x;
    const visible=[124,232].map(p=>lo<p&&p<hi);
    return [poly([[x,154],[lo,30],[hi,30]],'#ffe9b1',ochre)+rect(4,91,176-r,2,ink)+rect(180+r,91,176-r,2,ink)+
      repeat(2,i=>dot([124,232][i],30,11,show&&!visible[i]?slate:gold,ink)+txt([124,232][i],16,i?'乙':'甲',ink,12))+
      line(100,154,260,154,blue,1)+grip(x,154,0,20)+note(180,190,'金色三角区是视野'),
      '眼睛在 '+n+' 格，使用'+(k?'宽窗。':'窄窗。'),'甲灯'+(visible[0]?'可见':'被挡')+'，乙灯'+(visible[1]?'可见':'被挡')+'。眼睛向右，远处可见范围反而向左移动。'];
  });
  task('match-opposite-observer-views-by-reversing-left-and-right','同一横排，从对面看','reverse-row','三件物品在同一条横排上，换到对面看。换动一件物品后，哪件仍在中间？',[C('观察点',['面前','正对面']),C('排列',['最初','交换左边两件'])],'检查逆序',([back,swap],show)=>{
    const order=swap?[2,0,1]:[0,2,1],p=back?order.slice().reverse():order;
    return [rect(12,67,164,61,sand)+repeat(3,i=>icons[order[i]](44+50*i,98))+station(94,back?33:161,back?180:0)+photo('横排照片',still(p)+note(269,151,show?'中间是'+names[p[1]]:'观察中间')),
      '从'+(back?'正对面':'面前')+'看，中间为'+names[p[1]]+'。','从左到右为'+p.map(i=>names[i]).join('、')+'。换到正对面，两端互换，中间位置保留。'];
  });
  task('mug-handle-faces-observer','杯把去了哪里','cup-handle','俯视图里杯把固定朝南。让镜头绕着不透明的杯子转动，保持水平观察。',[C('拍摄点',['南','东','北','西'])],'查看遮挡次序',([i],show)=>{
    const handle=path('M302 76C350 58 350 130 302 114','none',ochre,9);
    const art=rect(228,57,82,95,sand,5,ink)+(i===0?rect(264,72,10,56,ochre):i===3?handle:i===1?'<g transform="translate(538 0) scale(-1 1)">'+handle+'</g>':'');
    return [tag(24,27,'北')+dot(91,92,30,ivory,ink)+rect(86,120,10,23,ochre)+station([91,154,91,27][i],[171,92,28,92][i],[0,270,180,90][i])+photo('平视',art),
      '镜头在杯子的'+['南','东','北','西'][i]+'侧。',['杯把在前，挡住杯身的一小部分。','镜头朝西，南在左手边。','杯把在杯身后，被不透明的杯身挡住。','镜头朝东，南在右手边。'][i]];
  });

  task('passing-object-photo-order','路旁相机的三张照片','passing-car','车沿直路行驶。拖动到三个位置，比较驶近、经过、驶离时主要能看到的部位。照片示意主要特征。',[R('行驶阶段',1,3,1),C('行驶方向',['向右','向左'])],'按时间核对',([n,left],show)=>{
    const p=left?4-n:n;
    const image=carView(n-1);
    return [rect(5,40,176,62,slate,0)+line(9,71,177,71,paper,2,'6 5')+
      place(40+53*(p-1),70,carTop(0,0),.84,left?180:0)+station(93,128)+via(left?161:25,21,left?25:161,21)+
      card(188,10,162,140)+(left&&n===2?'<g transform="translate(538 0) scale(-1 1)">'+image+'</g>':image)+rail(0,n,1,3,178),
      '向'+(left?'左':'右')+'行驶，处于第 '+n+' 段。',['驶近时主要看见车头的圆灯。','正好经过时能看见车的侧面。','驶离时主要看见车尾的方灯。'][n-1]+'行驶方向改变后，经过相机的时间顺序仍相同。'];
  });
  task('bnu-four-upper-camera-path','树和门牌的相对移动','tree-parallax','点选连续的拍摄位置。镜头始终朝向门牌。树在门牌和镜头中间，比较树干左右位置的变化。',[R('沿路位置',-3,3,-2,'格'),C('行走方向',['向右','向左'])],'核对经过顺序',([n,k],show)=>{
    const x=90+20*n,door=90;
    return [rect(63,12,54,18,blue)+line(x,148,door,21,ink,2,'5 4')+dot(90,84.5,10,jade,ink)+line(21,148,159,148,slate,5)+
      repeat(7,i=>tap(0,i-3,dot(30+20*i,148,8,i-3===n?gold:paper,ink)))+via(k?144:39,178,k?39:144,178)+
      photo('镜头示意',rect(252,79,34,28,blue)+rect(251-17*n,60,36,79,ochre)+dot(269-17*n,68,28,teal)),
      '位置 '+n+' 格，沿路向'+(k?'左。':'右。'),'此处树干在门牌'+(n===0?'正前方。':n<0?'右侧。':'左侧。')+'按当前方向，先在'+(k?'左':'右')+'，经过正中，随后到'+(k?'右。':'左。')];
  });
  task('bnu-four-upper-overlap-view','从侧面连一条视线','wall-sight','观察点和路牌中心等距分居一面薄墙的两侧。调整眼睛高度与墙顶，视线刚好碰到墙顶时按受阻处理。',[R('眼睛高度',1,6,2,'格'),R('薄墙高度',1,6,5,'格')],'检查交点',([eye,wall],show)=>{
    const a=146-eye*19,b=146-wall*19,c=146-4*19,m=(a+c)/2,ok=m<b;
    return [repeat(7,i=>line(23,146-19*i,337,146-19*i,'#cedfdd',1))+line(34,a,180,m,blue,2)+line(180,m,326,c,ok?blue:coral,2,ok?'':'6 5')+
      line(326,146,326,c,ink,4)+rect(304,c-16,44,32,gold,4,ink)+dot(326,c,4,ink)+line(180,b,180,146,ochre,8)+
      dot(180,m,6,show?ok?jade:coral:paper,ink)+grip(34,a,0,-19,true)+tag(180,179,show?(ok?'视线通过':'被墙挡住'):'金色把手表示眼睛'),
      '眼高 '+eye+' 格，墙高 '+wall+' 格。','视线到达墙时离地 '+(eye+4)/2+' 格，'+(ok?'高于墙顶，可以看见。':'未高过墙顶，无法直视路牌中心。')];
  });
  task('bnu-four-upper-photo-order','反推遮住入口的拍摄点','arch-position','展馆入口正南有一块等高的窄立牌。四个位置都朝入口，找出立牌挡住入口中心的拍摄点。',[C('拍摄位置',['西南','正南','东南','入口与立牌间'])],'检查前后关系',([i],show)=>{
    const x=[34,93,152,93][i],y=i===3?52:161;
    return [rect(54,13,78,18,blue)+line(93,22,x,y,ink,2,'4 4')+rect(76,82,34,12,ochre)+
      repeat(4,j=>tap(0,j,dot([34,93,152,93][j],j===3?52:161,9,i===j?gold:paper,ink)))+tag(24,24,'北')+
      photo('入口方位示意',rect(215,66,108,74,sky)+rect(254,94,30,46,blue)+(i===3?'':rect(247+45*(1-i),81,44,67,ochre,2,ink))),
      '选中第 '+(i+1)+' 个拍摄点。',i===1?'正南侧的镜头、立牌、入口在同一直线上，立牌在两者之间，能挡住入口中心。':i===3?'虽然在同一直线上，立牌已经位于镜头背后。':'观察点偏离正南，入口中心与立牌错开。'];
  });

  return labs;
})();
