// Task-specific paper models. No reagent handling or laboratory procedures.
const chemPlusLabs = (() => {
  const {labs,lab,range:R,choose:C,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,ivory,paper,
    rect:b,dot:d,line:l,path:p,txt:t,place:at,repeat:r,pill,tap,drag,grip,chip,card}=projectLabKit('chemplus-lab');
  const add=(id,key,title,question,controls,view,check='展开依据与核验')=>{
    if(labs[id])throw Error('Duplicate chemical model '+id);
    lab(id,title,'cp-'+key,question,controls,check,(values,show)=>view(...values,show));
  };
  const fmt=(n,k=2)=>+n.toFixed(k),sign=n=>n>0?'+'+n:String(n);
  const gcd=(a,z)=>z?gcd(z,a%z):a;
  const ratio=(a,z)=>a/gcd(a,z)+'∶'+z/gcd(a,z);
  const sub=n=>n===1?'':String(n).replace(/\d/g,x=>'₀₁₂₃₄₅₆₇₈₉'[+x]);
  const band=(s,c=ink)=>pill(180,178,338,s,c);
  const label=(x,y,s,c=ink,size=14)=>t(x,y,s,c,Math.min(size,Math.max(10,186/(String(s).length||1))));
  const note=(x,y,s,c=ink)=>t(x,y,s,c,13);
  const panel=(x,y,w,h,c=paper)=>b(x,y,w,h,c,10,'#c8dfda',1);
  const tabs=(i,v,arr,y=177,span=336,x=180)=>arr.map((s,k)=>tap(i,k,chip(x+span*((k+.5)/arr.length-.5),y,span/arr.length-6,s,k===v))).join('');
  const rail=(i,v,lo,hi,y=172,left=50,w=260)=>{
    const unit=w/(hi-lo),u=left+(v-lo)*unit;
    return l(left,y,left+w,y,'#c2d9d4',5)+l(left,y,u,y,teal,5)+t(left-24,y+5,lo)+t(left+w+24,y+5,hi)+grip(u,y,i,unit);
  };
  const meter=(x,y,w,value,total,c=teal,h=16)=>b(x,y,w,h,'#e5efec',4)+b(x,y,Math.max(0,Math.min(1,value/total))*w,h,c,4);
  const labels=(a,x=267,y=44)=>a.map((s,i)=>label(x,y+i*39,s,i===a.length-1?jade:ink,15)).join('');
  const colors={H:'#f8fcff',O:'#ef8469',C:'#345065',N:'#8aacfa',Na:'#70cabb',Cl:'#bade74',Fe:'#edb16b',Al:'#a3b6c7',Mg:'#78c9ec',Ca:'#bea6ee',X:'#71bdb8',Y:'#ffc957',P:'#efb769',Q:'#a7d8ed',R:'#c4b3df',A:'#4ac2af',B:'#efbb68',S:'#f2d557',K:'#b59fdf'};
  const orb=(x,y,s,w=12,fill=colors[s]||mint,name=s)=>{
    const col=fill===ink||fill===colors.C||fill===blue||fill===jade?paper:ink;
    return d(x,y,w,fill,ink,1)+d(x-w*.3,y-w*.44,w*.35,'#ffffff55')+
      (name?t(x,y+Math.min(4.3,w*.32),name,col,Math.min(13,w*(name.length>1?.92:1.13))):'');
  };
  const arrow=(x,y,w,c=jade)=>l(x,y,x+w-5,y,c,2.4)+at(x+w,y,p('M0 0L-9-5V5Z',c));
  const tag=(x,y,s,col=jade,w=100)=>pill(x,y,w,s,col);
  const rows=(names,k,i=0)=>tabs(i,k,names,175);
  const pairs=(n,fn)=>r(n,j=>at(180+((j+.5)/n-.5)*344,0,fn(j)));

  // The rings encode populations, not paths. A changed nuclear charge is a
  // different element, while gain/loss of electrons preserves the nucleus.
  const atom=(cx,cy,Z,N,e,scale=1,focus=-1)=>{
    const shells=[Math.min(e,2),Math.max(0,Math.min(8,e-2)),Math.max(0,e-10)];
    return at(cx,cy,d(0,0,23,ink)+t(0,N==null?5:-2,'+'+Z,paper,14)+(N==null?'':t(0,12,N+'n',gold,12))+
      shells.map((m,j)=>{
        if(!m)return '';
        const w=35+j*18;
        return d(0,0,w,'none',focus===j?ochre:'#6ca7aa',focus===j?2.6:1.3)+
          r(m,k=>{const a=(k/m+j*.035)*Math.PI*2;return d(w*Math.cos(a),w*Math.sin(a),6.4,focus===j?gold:teal,ink,1)+
            l(w*Math.cos(a)-2.5,w*Math.sin(a),w*Math.cos(a)+2.5,w*Math.sin(a),paper,1.5)});
      }).join(''),scale);
  };
  const shell=e=>[Math.min(e,2),Math.min(8,e-2),e-10].filter(x=>x>0).join('、');
  const zNames=['','氢','氦','锂','铍','硼','碳','氮','氧','氟','氖','钠','镁','铝','硅','磷','硫','氯','氩'];
  const shellView=(z,e,j=-1,n=null)=>atom(91,80,z,n,e,.94,j)+panel(179,13,170,135)+labels(['核电荷 +'+z,'分层 '+shell(e),'净电荷 '+sign(z-e)],264,43);
  add('chemistry.use-shell-diagrams-to-predict-which-electrons-change-when-an-ion-forms','shell-ion','原子核不动，外层怎样变？','点选钠或镁。拖动移出的电子数，观察最外层何时消失。圆环只标分层。',[C('原子',['钠','镁']),R('移出电子',0,2,0)],(k,n)=>{
    const z=11+k;
    return [shellView(z,z-n)+rail(1,n,0,2),'核内始终有 '+z+' 个质子。还剩 '+(z-n)+' 个电子。','失去电子使净电荷增加。'+zNames[z]+'原子失去 '+(z-10)+' 个电子后排布为 2、8，净电荷数为 '+sign(z-10)+'。'];
  });
  add('chemistry.hujiao-nine-upper-folio-91','shell-delta','沿着电子层核对差量','点选转移前后，比较钠、氯对应的两份记录。',[C('元素',['钠','氯'],1),C('阶段',['原子','离子'])],(k,v)=>{
    const z=k?17:11,e=z+(k?1:-1)*v;
    return [shellView(z,e,2)+rows(['转移前','转移后'],v,1),'各层相加得 '+e+' 个电子。核电荷未变。',k?'最外层从 7 到 8，得到 1 个电子。总数从 17 到 18。':'2＋8＋1＝11，最外层失去 1 个电子，还剩 10 个。'];
  });
  add('chemistry.read-electron-shell-populations-without-counting-the-nucleus','shell-read','核内正号要不要加入电子计数？','点选核、最外层和全体电子，核对每次统计的对象。',[C('图卡',['氧','镁']),C('观察',['原子核','最外层','核外合计'],1)],(k,v)=>{
    const z=k?12:8;
    return [atom(89,79,z,null,z,.93,v===1?k+1:-1)+labels(['核电荷 +'+z,'电子层 '+shell(z),['质子 '+z,'外层 '+(k?2:6),'电子 '+z][v]])+rows(['原子核','最外层','全部电子'],v,1),
      '中心正号说明核电荷，圆环上的小点才是电子。','最外层有 '+(k?2:6)+' 个电子。全部核外电子数为 '+shell(z).replaceAll('、','＋')+'＝'+z+'，不再加核内标数。'];
  });
  add('chemistry.hujiao-nine-upper-folio-87','neutral','补齐缺失的电子','选核电荷，在模型中拖动电子数，找到电中性的位置。',[C('核电荷',['+12','+9'],1),R('电子数',8,12,8)],(k,e)=>{
    const z=k?9:12;
    return [shellView(z,e)+rail(1,e,8,12),'电子数与质子数相差 '+Math.abs(z-e)+'。'+(e<z?'还需补入电子。':e>z?'多画了电子。':'电荷相抵。'),'图中正电荷数为 '+z+'，电子各带一个单位负电荷。中性时要画 '+z+' 个电子。'];
  });
  add('chemistry.read-ion-count-and-per-ion-charge-separately','ionic-tag','放大离子符号的两个数字','调整离子个数，核对右上角是否也跟着改变。正负号按一个元电荷为单位。',[C('离子',['Na⁺','Ca²⁺']),R('粒子数',1,6,3)],(k,n)=>{
    const s=k?'Ca²⁺':'Na⁺';
    return [t(180,45,(n===1?'':n)+s,ink,32)+pairs(n,()=>orb(0,91,k?'Ca':'Na',22,k?colors.Ca:colors.Na,s))+
      t(180,139,n+' × (+'+(k+1)+') ＝ +'+n*(1+k),jade,18)+rail(1,n,1,6),'左边计 '+n+' 个离子，右上角表示每个带 +'+(1+k)+' 单位电荷。','净电荷数是两者的乘积。粒子数变多，单个离子的符号不变。'];
  });
  add('chemistry.reconcile-total-charge-only-for-a-complete-particle-panel','frame-charge','框外电荷算进去了吗？','框线表示记录覆盖范围。改动负离子数，并比较整图与截取图。',[C('范围',['整图 A²⁺、B⁻','局部 Q⁺、R⁻']),R('框内负离子',1,5,4)],(k,n)=>{
    const m=2+k,z=m*(2-k)-n;
    return [panel(34,11,292,105)+r(m,j=>orb(83+62*j,39,'A',19,mint,k?'Q⁺':'A²⁺'))+r(n,j=>orb(65+j*56,89,'B',18,sky,k?'R⁻':'B⁻'))+
      (k?note(17,65,'…')+note(343,65,'…'):'')+t(180,140,(k?'局部':'全部')+'　+'+m*(2-k)+' − '+n+' ＝ '+sign(z),jade,16)+rail(1,n,1,5),'每个负离子只贡献 −1。'+(k?'截取图外未统计。':'本图列出全部粒子。'),k?'只能算框内净电荷，外部离子的种类与数量均未给出。':'整图可合并正负电荷。两个 A²⁺ 与四个 B⁻ 恰好抵消。'];
  });
  add('chemistry.compute-protons-neutrons-and-electrons-with-charge-consistent-particle-models','nucleon','核子合计 23，电子算在哪里？','固定 11 个质子、23 个核子。移走电子，观察哪些计数改变。',[R('移出电子',0,2,0)],n=>[
    atom(90,78,11,12,11-n,.93)+labels(['质子 11 · 中子 12','电子 '+(11-n),'核子 23'])+rail(0,n,0,2),
    '核子数不含核外电子。当前净电荷数 '+sign(n)+'。','中子数＝23−11＝12。移去电子只改变本例的电荷与电子数。']);
  add('chemistry.atomic-number-protons','same-proton','改动中子会换元素吗？','左侧固定碳原子。给右侧中性原子换一张核内记录，找同种元素。',[C('乙核',['6p 7n','7p 7n','6p 8n'],1)],v=>{
    const z=v===1?7:6,n=v===2?8:7;
    return [atom(94,70,6,6,6,.95)+atom(265,70,z,n,z,.95)+t(94,147,'甲 · 碳')+t(265,147,'乙 · '+zNames[z])+rows(['6p 7n','7p 7n','6p 8n'],v),
      'p 表示质子，n 表示中子。两核的质子数'+(z===6?'相等。':'不同。'),'质子数 6 确定碳元素。只改中子数仍是同种元素，质子数 7 对应氮。'];
  });
  const nuclearTiles=(x,y,a,n)=>r(a+n,j=>orb(x+25*(j%6),y+25*Math.floor(j/6),'',10,j<a?gold:sky,j<a?'+':'n'));
  add('chemistry.beijing-nine-upper-nuclear-count','nucleus','逐颗核对核内粒子','选择核内清单，拖把手分开质子和中子。金球是质子，蓝球是中子，图不示真实位置。',[C('核子数',['23','19']),R('质子数',8,12,11)],(k,z)=>{
    const a=k?19:23;
    return [nuclearTiles(34,40,z,a-z)+labels(['核内共 '+a,'质子 '+z,'中子 '+(a-z)])+rail(1,z,8,12),'核外电子不计入。','中子数＝核子总数−质子数＝'+a+'−'+z+'＝'+(a-z)+'。'];
  });
  add('chemistry.beijing-nine-upper-proton-identity','isotopes','一个家族，三种核子数','在同种元素内改动中子数，观察原子核。n 表示中子。',[C('家族',['氢','碳']),R('比最轻示例多',0,2,1,'个中子')],(k,v)=>{
    const z=k?6:1,n=v+(k?6:0);
    return [atom(91,81,z,n,z,1.12)+labels(['质子 '+z,'中子 '+n,'核子共 '+(z+n)])+rail(1,v,0,2),zNames[z]+'的质子数固定为 '+z+'。',k?'碳原子的核子数若为 13，必有 13−6＝7 个中子。':'氢原子的中子数可为 0、1、2，三张卡都只有 1 个质子。'];
  });
  add('chemistry.hujiao-nine-upper-folio-88','nucleus-pair','从两行核子中划掉相同部分','选择氧或碳。拖动乙的中子数，比较两行末尾多出的蓝球。',[C('比较对象',['氧','碳'],1),R('乙多出的中子',0,2,2)],(k,v)=>{
    const z=k?6:8;
    return [r(2,i=>note(24,51+i*62,i?'乙':'甲')+r(z*2+v*i,j=>d(49+j*15,46+i*62,6.5,j<z?gold:sky,j>=z*2?blue:ink,1))+t(325,51+i*62,z*2+v*i))+
      t(180,143,'质子均为 '+z+'　核子差 '+v,jade)+rail(1,v,0,2),'金色为质子，蓝色为中子。','乙核有 '+z+'＋'+(z+v)+'＝'+(2*z+v)+' 个核子。质子数相同，所以核子数差等于中子数差。'];
  });
  add('chemistry.hujiao-nine-upper-folio-90','charge-book','得电子时电荷向哪边移动？','换用镁或氯。拖动电子数，与原子核的正电荷逐一配对。',[C('质子数',['12','17']),R('电子数',10,18,10)],(k,e)=>{
    const z=k?17:12;
    return [r(2,i=>r(i?e:z,j=>orb(24+18*j,45+42*i,'',8,j>=Math.min(z,e)?gold:i?sky:mint,i?'−':'+')))+
      t(180,132,'+'+z+' − '+e+' ＝ '+sign(z-e),ink,18)+rail(1,e,10,18),'金色标出没有配对的电荷。',e<z?'少了 '+(z-e)+' 个负电荷，净电荷为正。':e>z?'多了 '+(e-z)+' 个负电荷，净电荷为负。':'正、负电荷数相等，合计为零。'];
  });
  add('chemistry.ion-charge-electrons','electron-sign','跟踪一枚电子的去向','观察转移方向，比较带电前后的粒子。圆环仅示分层。',[C('原子',['钠失去 1 个','氯得到 1 个']),C('记录',['之前','之后'])],(k,v)=>{
    const z=k?17:11,e=z+(k?1:-1)*v;
    return [atom(95,78,z,null,e,.96)+at(k?282:192,60,arrow(0,0,90),1,k?180:0)+orb(237,60,'',11,gold,'−')+
      label(250,107,'电荷数 '+sign(z-e),jade,17)+rows(['之前','之后'],v,1),'当前有 '+z+' 个质子与 '+e+' 个电子。箭头表示电子转移方向。',k?'得到 1 个电子，17−18＝−1，成为阴离子。':'失去 1 个电子，11−10＝+1，成为阳离子。'];
  });
  add('chemistry.hujiao-nine-upper-folio-93','element-groups','将三张原子卡按元素归组','改变丙的质子数，展开核验后看归组颜色。中子数写在 n 前。',[R('丙的质子数',6,8,6)],(z,show)=>{
    const group=[6,8,z];
    return [pairs(3,j=>panel(-51,14,102,118,show?[mint,ivory,sky][group[j]-6]:paper)+t(0,40,['甲','乙','丙'][j])+t(0,74,group[j]+'p',ink,22)+t(0,105,[6,8,7][j]+'n'))+rail(0,z,6,8),'p 表示质子数，n 表示中子数。','三卡质子数依次为 '+group.join('、')+'，去重后共 '+new Set(group).size+' 种元素。'];
  });
  add('chemistry.hujiao-nine-upper-folio-108','atom-map','元素与原子分在哪一层？','点选观察层。原子层看结构，元素层看同类原子的共同标准。',[C('层次',['原子结构','元素归类']),C('原子',['碳','氧'])],(k,v)=>{
    const z=v?8:6;
    return [atom(90,77,z,z,z,1.01)+(k?atom(265,77,z,z+1,z,1.01)+t(180,143,'相同质子数 '+z):labels(['核内 '+z+'p、'+z+'n','核外 '+z+'e','中性原子']))+rows(['原子结构','元素归类'],k),'正在查看'+zNames[z]+'的'+(k?'归类标准。':'内部结构。'),k?'两个原子的中子数不同，质子数相同，都属于'+zNames[z]+'元素。':'原子包括原子核与核外电子。核内质子数决定元素种类。'];
  });
  const table={H:['氢',1,1],He:['氦',2,4],C:['碳',6,12],N:['氮',7,14],O:['氧',8,16],Na:['钠',11,23],Mg:['镁',12,24.3],Al:['铝',13,27],Cl:['氯',17,35.5],Ca:['钙',20,40],Fe:['铁',26,56],Co:['钴',27,59],Cu:['铜',29,64],Zn:['锌',30,65],Pd:['钯',46,106.4],Ag:['银',47,108],Au:['金',79,197]};
  const tile=(s,k=-1)=>{
    const [name,z,m]=table[s];
    return panel(27,11,119,137,'#e2f4e9')+b(35,[17,48,108][k]||18,103,[23,50,32][k]||2,k<0?'none':gold,4)+
      t(51,36,z,ink,17)+t(86,69,s,ink,29)+t(86,96,name,jade,16)+t(86,132,'≈ '+m,ink,16);
  };
  add('chemistry.read-an-element-cell-and-track-atomic-number-across-a-period','magnesium','放大镁的周期表单元格','点选不同栏。比较原子序数与相对原子质量，哪一个给出质子数？',[C('放大',['序数','符号','相对质量'])],v=>[
    tile('Mg',v)+labels([['原子序数','元素符号','相对原子质量'][v],['12','Mg','约 24.3'][v],['核内 12 个质子','第二字母小写','比值可含小数'][v]])+rows(['序数','符号','相对质量'],v),
    '同一个元素，不同数据栏的含义不同。','原子序数等于质子数。相对原子质量是比值，不能当作核内粒子个数。']);
  add('chemistry.distinguish-relative-mass-column-from-periodic-table-order','cross-table','按符号连接两张表','选一张元素卡，切换要抄写的栏目。计算相对分子质量要用哪一栏？',[C('元素',['C','O']),C('索引',['原子序数','相对原子质量'])],(k,v)=>{
    const s=k?'O':'C',a=table[s];
    return [tile(s,v*2)+arrow(155,v?124:30,42)+labels([s+' · '+a[0],v?'相对质量':'原子序数',a[1+v]],272)+rows(['原子序数','相对质量'],v,1),
      '用 '+s+' 定位同一种元素，核查表头后再移录。','计算相对分子质量时，每个 '+s+' 在题设近似下计 '+a[2]+'，序数 '+a[1]+' 不能代入。'];
  });
  const index=(id,key,title,prompt,syms,start,what,why)=>{
    add(id,key,title,prompt,[R('查看第几行',1,syms.length,start)],n=>{
      const s=syms[n-1],[name,z,m]=table[s],h=130/syms.length;
      return [tile(s,what===0?0:what===1?1:2)+syms.map((a,i)=>tap(0,i+1,b(170,12+i*h,172,h-2,i+1===n?gold:paper,5)+
        t(198,16+(i+.5)*h,a)+t(248,16+(i+.5)*h,table[a][0])+t(304,16+(i+.5)*h,what===0?table[a][1]:table[a][2]))).join('')+rail(0,n,1,syms.length),
        '第 '+n+' 行为 '+s+' · '+name+'。简表末列是'+(what===0?'原子序数 '+z:'近似相对原子质量 '+m)+'。',why];
    });
  };
  index('chemistry.beijing-nine-upper-element-row','same-row','用一条高亮线防止串行','拖动读数线，核查铁和钴所在行的原子序数。',['C','O','Fe','Co'],3,0,'Fe 所在行的序数是 26，下一行的 27 属于 Co。碳 12、氧 16 是另一栏的近似相对原子质量。');
  index('chemistry.beijing9-lower-scrap','recover-names','资源清单中的贵金属','切换材料清单中的元素，留意第二个字母。',['Ag','Au','Pd'],1,1,'Ag 为银，Au 为金，Pd 为钯。双字母元素符号的第二个字母用小写。');
  index('chemistry.beijing9-lower-table','alphabet','用字母顺序找元素','从首字母向后查找，再比较第二个字母。表内末列是近似相对原子质量。',['C','Ca','Co','Cu','Fe'],2,2,'查铁先到 F 段。Ca 和 Cu 首字母相同，a 比 u 靠前。');
  index('chemistry.hujiao-nine-upper-folio-173','metal-match','在金属名牌中找到错配','对照铜和铁、铝、银、锌的符号。逐行查验“铁 Fe、铝 Al、银 Au、锌 Zn”。',['Cu','Fe','Al','Ag','Zn'],1,1,'铜 Cu，银 Ag，金 Au。待核四组中只有银 Au 不符。');
  index('chemistry.hujiao-nine-upper-folio-94','two-letters','元素符号是一个字母还是两个？','逐一翻看 H、He、C、Ca、Na，把第二字母小写的卡归在一起。',['H','He','C','Ca','Na'],2,1,'He、Ca、Na 都是双字母符号，共三种。镁也遵循这个规则，写作 Mg。');
  add('chemistry.beijing-nine-upper-grid-direction','cells','把两条读表方向分开','甲在第 2 行第 3 列。选择沿横行或纵列，找出与甲对齐的位置。示意格不按真实元素填充。',[C('方向',['同一行','同一列'])],v=>[
    r(3,j=>r(5,i=>{const n=j*5+i;return b(28+i*61,13+j*46,57,40,n===7?gold:(v?i===2:j===1)?mint:paper,7)+
      t(56+i*61,39+j*46,({7:'甲',12:'乙',8:'丙'})[n]||'·',ink,17)}))+rows(['同一行','同一列'],v),
    v?'乙在第 3 行第 3 列，与甲同列。':'丙在第 2 行第 4 列，与甲同行。','横行表示周期。同一纵列的甲和乙处在不同横行，不能说同周期。']);
  add('chemistry.compare-element-categories-across-periods-and-check-exceptions','period','第一周期会推翻概括吗？','把第一周期加入对照。只列各行首尾，绿色标金属，蓝色标稀有气体。',[C('范围',['第二、三周期','加上第一周期'])],k=>[
    ['氢 H','锂 Li','钠 Na'].map((s,i)=>!i&&!k?'':t(40,39+46*i,'周期 '+(i+1))+tag(126,34+i*46,s,i?jade:ochre,87)+arrow(182,34+i*46,40)+tag(287,34+i*46,['氦 He','氖 Ne','氩 Ar'][i],blue,95)).join('')+rows(['两行','三行'],k),
    k?'第一周期的首项氢是非金属。':'第二、第三周期开头为金属。','概括须注明范围。三行末项都是稀有气体，只有后两行都以金属开头。']);
  add('chemistry.use-chinese-element-name-radicals-as-limited-category-clues','radical','汉字偏旁能支持哪一层分类？','点选铝、氧、氦，比较名字的线索和元素表中的分类。',[C('元素',['铝','氧','氦'])],k=>[
    tile(['Al','O','He'][k],1)+labels([['金字旁','气字头','气字头'][k],['金属','非金属','非金属'][k],k===2?'稀有气体':'非稀有气体'])+rows(['铝','氧','氦'],k),
    '名字可提供初步线索，类别仍须核表。','氧和氦都有气字头，但只有氦是稀有气体。偏旁不足以确定细分类别。']);
  const symbols=(id,key,title,cards,why)=>add(id,key,title,'点选不同排版。每个大写字母另起一个元素符号，后接的小写字母与它同组。',
    [C('卡片',cards)],v=>{
      const tokens=cards[v].match(/[A-Z][a-z]?/g);
      return [t(180,35,cards[v],ink,25)+pairs(tokens.length,i=>at(0,0,panel(-57,51,114,62,i?sky:mint)+t(0,78,tokens[i],ink,20)+t(0,101,table[tokens[i]][0])))+
        t(180,141,'元素种类 '+new Set(tokens).size,jade,16)+rows(cards,v),'分界为 '+tokens.join(' | ')+'。',why];
    });
  symbols('chemistry.hujiao-nine-upper-folio-29','letter-case','把 Co 的 o 改成 O 会怎样？',['Co','CO','NaCl'],'Co 只表示钴这一种元素，CO 中有碳和氧两种。NaCl 同样可拆成两个符号。');
  symbols('chemistry.parse-element-symbols-at-capital-letters','symbol-split','把元素展牌切成独立符号',['NaCl','Co','CO'],'Na 与 Cl 都是双字母符号。把 Co 排成 CO 会把一个符号改成两个。');
  add('chemistry.hujiao-nine-upper-folio-89','ratio-scale','用同一把尺比较相对质量','改动参照倍数，比较标尺上的两段长度。每小格代表一个共同基准。',[C('比对',['23 与 1','48 与 16'])],k=>{
    const a=k?48:23,z=k?16:1;
    return [r(2,i=>t(47,51+60*i,i?z:a)+r(i?z:a,j=>b(78+5.4*j,32+60*i,4.5,28,i?teal:blue,1)))+t(180,145,a+' ÷ '+z+' ＝ '+a/z,jade,16)+rows(['23 与 1','48 与 16'],k),
      '两行使用同一个比较基准。','相对质量均无单位。共同基准在相除时约掉，本组较重者质量为较轻者的 '+a/z+' 倍。'];
  });
  add('chemistry.read-relative-atomic-mass-as-a-dimensionless-carbon-twelve-ratio','carbon-base','放大单位，比例会变吗？','取碳-12 原子质量的十二分之一作基准。把比较双方的数值同倍放大。',[C('换算',['原数值','同时乘 1000'])],v=>{
    const m=v?1000:1;
    return [r(12,i=>b(35+i*24,17,22,32,i?sky:gold,3))+t(180,72,'一格 · 基准数值 '+m)+r(24,i=>b(35+(i%12)*24,80+16*Math.floor(i/12),22,14,teal,2))+
      t(180,141,24*m+' ÷ '+m+' ＝ 24',jade,17)+rows(['换算前','换算后'],v),
      '上排十二格是碳-12 的相对标尺，下方共二十四小格，格数表示份数。','题给原子质量是基准的 24 倍。同时改用另一质量单位，商仍为 24。'];
  });
  add('chemistry.beijing-nine-upper-periodic-forecast','predict-test','给空位的预测配上后续证据','模拟同条件、同单位的密度资料。点选档案，比较预测值与后测值。示例数据为虚构。',[C('档案',['仅预测','后来测量','另一测量'])],k=>{
    const y=[0,5.1,8][k];
    return [t(66,48,'预测 5.0')+meter(119,32,213,5,8,blue)+t(66,99,k?'后测 '+y:'未测')+meter(119,83,213,y,8,teal)+
      t(180,140,k?'差值 '+fmt(y-5):'空位仍待验证',jade)+rows(['仅预测','后测甲','后测乙'],k),'同一性质需在可比条件下核对。',k?'差值为 '+fmt(y-5)+'。是否相符还需对照测量误差。':'根据相邻元素推想的性质是预测，不能当成测量结果。'];
  });
  add('chemistry.hujiao-nine-upper-folio-95','prediction-scope','一次符合能确认所有预测吗？','逐张翻开模拟证据，关注被核验的是哪一项。数值采用同一假设单位。',[C('证据',['空位预测','确认一项','另一项不符'])],v=>[
    pairs(2,j=>panel(-78,12,156,130)+t(0,42,j?'性质乙':'性质甲')+t(0,81,j?'预测 20':'预测 12',blue,18)+t(0,120,v>j?j?'实测 31':'实测 12':'未核实',j?ochre:jade,17))+
      rows(['仅预测','核甲','再核乙'],v),'已核验 '+v+' 项。','一种性质的测量与预测相近，支持这一项预测。其他性质仍需独立核验。']);
  function paths(id,key,n,title,why){
    add(id,key,title,'拖动异常记录数。图中只展示一束代表轨迹，比例由计数计算，未按真实空间尺度绘制。',[R('明显偏转',0,8,4)],v=>{
      const q=fmt(100*v/n,3);
      return [b(9,8,342,136,'#143845',10)+r(9,j=>d(170,22+j*13,4,'#54808b'))+
        r(7,j=>l(28,32+15*j,331,32+15*j,'#93d9ce',1.6))+
        (v?p('M28 77H140Q160 77 180 55L206 20','none',gold,3)+(v>1?p('M28 92H141Q175 92 142 110L91 133','none',gold,2):''):'')+
        tag(274,119,q+'%',jade,92)+rail(0,v,0,8),'记录 '+n+' 条，明显偏转 '+v+' 条，其余 '+(n-v)+' 条。','异常占比＝'+v+'÷'+n+'×100%＝'+q+'%。'+(v?why:'这批记录中未见异常，不能证明永远没有例外。')];
    });
  }
  paths('chemistry.beijing-nine-upper-scattering-evidence','scatter-fraction',2000,'极少数轨迹有多重要？','可信的大偏转与“不可能大偏转”相矛盾。允许偏转的模型还要继续检验。');
  paths('chemistry.hujiao-nine-upper-folio-92','scatter-rest',10000,'把直行记录从总数中扣除','即使只出现一条可靠的反常记录，也要重新审视“全部直行”的假设。');
  add('chemistry.compare-successive-atomic-models-by-which-observations-each-can-explain','atom-evidence','原子模型在哪项证据前需要修订？','切换模型，再切换证据。图中只对照能否解释原子具有内部结构，不表示历史图样。',[C('模型',['无内部结构','包含电子']),C('证据',['固定组成','发现电子'],1)],(k,v)=>{
    return [(k?atom(93,79,6,6,6,1.03):d(93,79,54,teal,ink,2)+d(80,62,19,'#ffffff40'))+labels([v?'电子证据':'组成证据',v&&!k?'无法解释':'可以相容',k?'有内部结构':'无内部结构'])+rows(['无内部结构','包含电子'],k),
      '两种模型可保留按原子种类说明组成的部分。','能从原子相关过程中发现电子，会挑战“原子内部没有任何结构”。新模型需要解释新证据，也要保留旧模型的有效部分。'];
  });
  add('chemistry.link-particle-theory-claims-to-their-historical-evidence','time-evidence','年代和解释力是两条线','从时间线切换到证据线。图示是简化的学说对照。',[C('依据',['提出时间','解释对象'])],v=>[
    arrow(40,74,277)+r(2,i=>d(91+178*i,74,8,i?ochre:jade)+t(91+178*i,45,[1803,1811][i],ink,22)+t(91+178*i,115,v?['原子','区分原子和分子'][i]:['较早','较晚'][i]))+
      t(180,143,v?'继续核对可解释的新证据':'相隔 8 年',jade)+rows(['提出时间','解释对象'],v),
    '仅凭年份能确定先后次序。','说明模型改进时，要给出能被新模型解释、旧模型难以说明的事实，并展示解释过程。']);

  // Counting arrays are inventories; connecting strokes are reserved for
  // molecular groupings, never used for an ionic formula unit.
  const tally=(entries,n=1,y=24,h=36)=>entries.map(([s,count],j)=>{
    const q=count*n,w=Math.min(18,201/q);
    return note(32,y+j*h+5,s)+r(q,k=>d(62+(k+.5)*w,y+j*h,Math.min(7,w*.39),colors[s]||mint,ink,.7))+
      t(307,y+j*h+5,count+'×'+n+'='+q,ink,13);
  }).join('');
  const molecule=(s,x=0,y=0,scale=1,angle=0,mono=false)=>{
    const atoms=s.split(''),bent=s==='HOH'||s==='OOO',gap=25;
    const pts=atoms.map((a,j)=>[(j-(atoms.length-1)*.5)*(bent?20:gap),bent?(j===1?-8:8):0]);
    return at(x,y,r(atoms.length-1,i=>l(...pts[i],...pts[i+1],ink,4))+
      atoms.map((a,i)=>orb(...pts[i],a,a==='H'?10:12,mono?(a==='O'?paper:ink):colors[a])).join(''),scale,angle);
  };
  const flock=(s,n,x=180,y=78,mono=false)=>{
    const cols=Math.min(n,n>4?Math.ceil(n/2):4),scale=Math.min(1.08,294/cols/(26*s.length)),two=n>cols;
    return r(n,i=>molecule(s,x+((i%cols)-(cols-1)/2)*324/cols,y+(two?(i<cols?-25:25):0),scale,0,mono));
  };
  function inventory(id,key,title,task,formula,entries,max,start,unit,calc){
    add(id,key,title,task+' 拖动份数。圆点按元素分行计数，不表示空间排列。',[R('计数份数',1,max,start,unit)],n=>{
      const sum=entries.reduce((v,a)=>v+a[1],0),h=99/entries.length;
      return [t(180,28,(n===1?'':n)+formula,ink,22)+tally(entries,n,53,h)+rail(0,n,1,max),
        entries.length+' 种元素，每份合计 '+sum+' 个原子。'+n+' 份合计 '+sum*n+' 个。',calc(n)];
    });
  }
  inventory('chemistry.beijing9-lower-coefficient','bicarbonate','NaHCO₃ 的系数乘到哪里？','分别跟踪氢、碳和氧的行数。','NaHCO₃',[['Na',1],['H',1],['C',1],['O',3]],5,2,'组',n=>'氧原子为 3×'+n+'＝'+3*n+' 个。氢和碳各有 '+n+' 个，个数比始终是 1∶1。');
  inventory('chemistry.beijing9-lower-iron-index','ferric-oxide','氧比铁多几个？','每个化学式单位中列出两种原子的数量。','Fe₂O₃',[['Fe',2],['O',3]],6,4,'组',n=>'铁 '+2*n+' 个、氧 '+3*n+' 个。每份氧比铁多一个，共多 '+n+' 个。');
  inventory('chemistry.hujiao-nine-upper-folio-139','organic-count','相同分子叠加后元素种数变吗？','比较种类数和总数。','C₂H₆O',[['C',2],['H',6],['O',1]],5,3,'个分子',n=>'碳、氢、氧始终是三种元素。全部原子共 ('+'2＋6＋1)×'+n+'＝'+9*n+' 个。');
  inventory('chemistry.beijing9-lower-indigo-formula','indigo','靛蓝中有几种元素？','盯住 N 一行，比较氮原子数与元素种数。','C₁₆H₁₀N₂O₂',[['C',16],['H',10],['N',2],['O',2]],4,3,'个分子',n=>'C、H、N、O 共四种元素。氮原子共有 2×'+n+'＝'+2*n+' 个。');
  inventory('chemistry.hujiao-nine-upper-folio-54','purple-count','按式量单位跟踪氧原子','只观察元素计数，不表示结构。','KMnO₄',[['K',1],['Mn',1],['O',4]],5,3,'组',n=>'氧的角标为 4，一个式量单位对应四个氧原子。'+n+' 组有 '+4*n+' 个氧原子。');
  inventory('chemistry.hujiao-nine-upper-folio-128','iron-black','铁与氧的总量和比值','比较一组、两组中的铁球和氧球。','Fe₃O₄',[['Fe',3],['O',4]],5,2,'组',n=>'铁、氧个数比为 '+3*n+'∶'+4*n+'，化简是 3∶4。合计 '+7*n+' 个原子。');
  add('chemistry.beijing-nine-upper-formula-model','oxygen-legend','从模型图例读回下标','碳黑、氧红、氢白。按题图逐类点亮计数，空白球形不代表缺失。',[C('聚焦',['C','H','O'],2)],v=>{
    const e=[['C',15,ink],['H',22,paper],['O',5,orange]];
    return [t(180,27,'C₁₅H₂₂O₅',ink,22)+e.map(([s,n,c],j)=>tap(0,j,b(13,38+38*j,334,34,v===j?mint:paper)+
      t(34,60+38*j,s)+r(n,i=>d(60+11*i,55+38*j,4.9,c,ink,.8))+t(317,60+38*j,n))).join('')+rows(['碳','氢','氧'],v),
      '选中 '+e[v][0]+'，对应下标 '+e[v][1]+'。','红球 5 个对应 O 的下标 5。按一球一原子，合计 15＋22＋5＝42 个球。'];
  });
  function clusters(id,key,title,prompt,cards,formulas,init,max,proof,mono=false){
    add(id,key,title,prompt,[R('图中组数',1,max,init),...(cards.length===1?[]:[C('组的类型',formulas)])],(n,v)=>{
      const i=cards.length===1?0:v,s=cards[i];
      return [t(180,28,(n===1?'':n)+formulas[i],ink,21)+flock(s,n,180,80,mono)+
        t(180,145,n+' 组 · 共 '+n*s.length+' 个原子',jade)+rail(0,n,1,max),
        '每组 '+s.length+' 个原子，图中涉及 '+new Set(s).size+' 种元素。',proof(n,i)];
    });
  }
  clusters('chemistry.beijing-nine-upper-bj-line','co2-line','三球怎样排成二氧化碳？','黑球 C、白球 O。拖动黑球总数，为每个黑球补齐两端。连线只示分组。',['OCO'],['CO₂'],4,7,n=>'碳原子在正中，两个氧原子在两端成直线。'+n+' 个黑球对应 '+2*n+' 个白球，共 '+3*n+' 个球。',true);
  clusters('chemistry.hujiao-nine-upper-folio-28','co2-groups','元素种类和小球总数','调整二氧化碳分子数，比较颜色种数与小球总数。黑球为碳，白球为氧。',['OCO'],['CO₂'],5,8,n=>'分子再多，元素仍为碳、氧两种。共 '+n+'×3＝'+3*n+' 个球。',true);
  clusters('chemistry.chemical-symbol-index','water-factor','两个 2 在数什么？','拖动系数，观察水分子内部的 H 下标是否变化。连线只示同一分子。',['HOH'],['H₂O'],2,6,n=>'前面的数表示分子个数，H 的下标表示每个分子含两个氢原子。合计 '+2*n+' 个氢原子。');
  clusters('chemistry.hujiao-nine-upper-folio-99','separate-atoms','相同数字能写在不同位置吗？','在独立氢原子、氢分子和氧分子之间切换。连线表示同一分子。',['H','HH','OO'],['H','H₂','O₂'],2,5,(n,i)=>!i?n+' 个独立氢原子，不能挪动数字把它们写成一个分子。':'每组是一个双原子分子。共 '+n+' 个分子、'+2*n+' 个原子。');
  clusters('chemistry.hujiao-nine-upper-folio-83','diatomic','把原子球两两圈成分子','选氧或氢，把一组相连的球看成一个分子。拖动组数，凑出 18 个氢原子。',['OO','HH'],['O₂','H₂'],6,9,n=>'共 '+2*n+' 个原子。每个分子内有两个原子，因此分子数＝'+2*n+'÷2＝'+n+'。');
  clusters('chemistry.beijing-nine-upper-ratio-law','same-elements','元素相同，分子也相同吗？','保持分子数不变，切换 CO 与 CO₂。只比较组成和计数。',['CO','OCO'],['CO','CO₂'],1,5,(n,k)=>'每个分子有 1 个碳原子和 '+(k+1)+' 个氧原子。相同分子数下 CO₂ 比 CO 多 '+n+' 个氧原子，两者是不同物质。');
  add('chemistry.beijing-nine-upper-molecular-scope','regroup','十二个氧原子重新分组','只比较两种分子的组成模型。切换分组方式，原子总数保持不变。',[C('组成',['O₂','O₃'])],k=>[
    flock(k?'OOO':'OO',k?4:6,180,73)+t(180,143,'12 ÷ '+(k+2)+' ＝ '+(k?4:6)+' 组',jade,16)+rows(['两两成组','三个一组'],k),
    '两图都只含氧元素。','十二个氧原子分成 6 个氧分子或 4 个臭氧分子，相差 2 组。分子构成不同，所以物质不同。']);
  add('chemistry.apply-elemental-substance-writing-conventions-to-mixed-cards','simple-substance','单质需要下标吗？','点选物质，看一个符号代表哪种构成方式。金属阵列只示局部。',[C('卡片',['氖','铁','氮气','氧气'])],v=>{
    const s=['Ne','Fe','N₂','O₂'][v];
    return [t(180,35,s,ink,27)+(v<2?r(v?16:5,i=>orb(v?89+(i%8)*26:53+i*63,v?73+26*Math.floor(i/8):83,v?'Fe':'Ne',13, v?colors.Fe:sky)):flock(v===2?'NN':'OO',4,180,83))+
      t(180,144,['单原子气体','金属原子排列','双原子分子','双原子分子'][v],jade)+rows(['氖','铁','氮气','氧气'],v),
      '这张物质标签写 '+s+'。','氖和铁分别用 Ne、Fe。氮气和氧气由双原子分子构成，应写 N₂ 和 O₂。氧元素符号 O 与氧气化学式须区分。'];
  });
  add('chemistry.test-whether-a-reduced-count-ratio-alone-identifies-a-particle','empirical','最简比能锁定粒子大小吗？','固定最简组成比，拖动整倍数。查找总计 6 个原子的候选粒子。',[C('最简比',['1∶1','2∶1']),R('整倍数',1,4,2)],(k,n)=>{
    const x=(k+1)*n;
    return [t(180,36,'X'+sub(x)+'Y'+sub(n),ink,26)+tally([['X',x],['Y',n]],1,69,33)+t(180,141,'共 '+(x+n)+' 个 · 最简比 '+(1+k)+'∶1',jade)+rail(1,n,1,4),
      '组成比给出相对个数，无法单独定出总数。','X∶Y＝1∶1 允许 XY 或 X₂Y₂ 等。若比为 2∶1 且总数为 6，则有两份最简组，得到 X₄Y₂。'];
  });
  add('chemistry.hujiao-nine-upper-folio-103','formula-limit','账面相抵能证明物质存在吗？','给自拟 XY 组成图各标 +2、−2。再切到固定碳氢个数比，拖动倍数。',[C('线索',['正负相抵','C∶H＝1∶2']),R('倍数',1,4,1)],(k,v)=>[
    t(180,34,k?'C'+sub(v)+'H'+sub(2*v):'X'+sub(v)+'Y'+sub(v),ink,24)+tally(k?[['C',1],['H',2]]:[['X',1],['Y',1]],v,68,34)+
    t(180,140,k?'比值始终为 1∶2':2*v+' − '+2*v+' ＝ 0',jade)+rail(1,v,1,4),
    k?'有多种原子总数满足给定比。':'这是形式检查，不含物质存在的证据。',k?'仅凭比值不能确定分子大小，还需要分子中原子总数等独立信息。':'化合价相抵是候选式需要满足的条件，不能据此确认物质实际存在。']);
  add('chemistry.beijing-nine-upper-bj-qualitative','ratio-vs-type','扩大图样，比例变了吗？','用 A 和 B 表示两类虚构分子。同步放大两行，区分种类与数量。',[R('整倍数',1,5,1)],n=>[
    r(n,i=>orb(49+i*55,43,'A',14))+r(2*n,i=>orb(49+i*29,95,'B',12))+t(180,141,n+'∶'+(2*n)+' ＝ 1∶2',jade,18)+rail(0,n,1,5),
    '名称与种类不变，图中共有 '+3*n+' 个分子。','A、B 指种类，个数和比例是定量信息。两个数量同时乘相同正数，比值不变。']);
  add('chemistry.check-fixed-composition-by-reducing-counts-from-differently-sized-particle-models','order-count','调换读表顺序，组成比会倒过来吗？','图中按 H、O 或 X、Y 顺序计数。抽象记录先报 Y＝12，再报 X＝8。',[C('记录',['甲图','乙图','倒序记录'])],v=>{
    const x=v===2?8:12,y=[6,8,12][v];
    return [r(x,i=>d(48+i*24,44,9,v===2?teal:paper,ink,1))+r(y,i=>b(40+i*24,78,17,17,v===2?gold:orange,2))+
      t(180,136,(v===2?'X∶Y':'H∶O')+' ＝ '+x+'∶'+y+' ＝ '+ratio(x,y),jade,16)+rows(['甲','乙','倒序记录'],v),
      '圆片数列在前，方片数列在后。',v===2?'按指定顺序是 8∶12＝2∶3，对应 P。':'水分子的氢氧个数比是 2∶1。只有甲图的总数符合，仍需分组信息确认全部为水分子。'];
  });
  add('chemistry.compare-carbonate-and-bicarbonate-atoms','salt-count','两张盐卡中什么改变了？','上方两式取同样多化学式单位。逐列读出钠、氢、碳、氧计数。',[R('单位数',1,5,3)],n=>[
    r(4,i=>t(138+i*58,30,['Na','H','C','O'][i]))+r(2,j=>t(62,69+j*43,j?'NaHCO₃':'Na₂CO₃')+r(4,i=>tag(138+i*58,64+j*43,
      n*[[2,0,1,3],[1,1,1,3]][j][i],i>1?jade:j?ochre:blue,48)))+rail(0,n,1,5),
    '绿色两列计数相同。','每份碳、氧分别为 1、3，均未改变。甲比乙每份多一个钠，合计多 '+n+' 个。']);
  add('chemistry.beijing-nine-upper-group-index','bracket','括号外的数字管到哪里？','点选一个完整原子团，再切换化学式。每张浅色卡圈住一整组。',[C('化学式',['Ca(OH)₂','Al₂(SO₄)₃']),C('展开',['整体','拆组'],1)],(k,v)=>{
    const n=k?3:2;
    return [t(180,30,k?'Al₂(SO₄)₃':'Ca(OH)₂',ink,22)+r(k+1,i=>orb(33+34*i,83,k?'Al':'Ca',15))+
      r(n,j=>at(k?120+j*84:140+j*106,81,panel(-39,-32,78,64,ivory)+(v?k?orb(0,0,'S',10)+r(4,i=>orb((i%2-.5)*43,(Math.floor(i/2)-.5)*29,'O',10)):orb(-15,0,'O')+orb(15,0,'H'):t(0,5,k?'SO₄':'OH',ink,18))))+
      t(180,142,'每组 '+(k?4:1)+' 个氧 × '+n+' 组',jade)+rows(['圈组','展开'],v,1),
      '括号右下方数字乘到括号内的每一种原子。',k?'硫酸根有 3 组，每组 4 个氧，合计 12 个氧。':'一个钙对应两个完整氢氧根，所以氧与氢各两个。'];
  });
  add('chemistry.beijing9-lower-bracket','hydroxide','三份碱里有多少个氢？','选钙或镁，观察每份中的两组 OH 是否都保留。这里只按组成计数。',[C('物质',['Ca(OH)₂','Mg(OH)₂']),R('份数',1,4,3)],(k,n)=>[
    pairs(n,()=>panel(-37,9,74,110)+orb(0,34,k?'Mg':'Ca',14)+r(2,i=>tag(0,68+i*32,'OH',jade,54)))+t(180,144,'O、H 各 '+(n*2)+' 个')+rail(1,n,1,4),
    '每个化学式单位都对应两个完整的氢氧根。','合计 2×'+n+'＝'+2*n+' 个氢，也有 '+2*n+' 个氧。']);
  add('chemistry.expand-a-parenthesized-formula-group-before-counting-element-mass','bracket-mass','先展开括号，后合并同类项','纸面约定 P、Q、R 的相对质量为 5、6、2。拖动括号外倍数，观察两处 Q 怎样相加。',[C('形式',['P(QR₂)ₙ','Q₂(PQ₃)ₙ']),R('括号外 n',1,4,3)],(k,n)=>{
    const a=k?n:1,h=k?2+3*n:n,m=k?0:2*n;
    return [t(180,26,(k?'Q₂(PQ₃)':'P(QR₂)')+sub(n),ink,20)+tally([['P',a],['Q',h],['R',m]],1,55,30)+rail(1,n,1,4),
      'P、Q、R 分别 '+a+'、'+h+'、'+m+' 个。','总相对质量＝5×'+a+'＋6×'+h+'＋2×'+m+'＝'+(5*a+6*h+2*m)+'。'+(k?'括号外原有的两个 Q 也要计入。':'每个括号组含一份 Q、两份 R。')];
  });

  const valenceBalance=(s,a,h)=>{
    const step=Math.min(16,222/Math.max(a,h));
    return t(180,28,s,ink,21)+r(2,j=>r(j?h:a,i=>orb(58+step*(i+.5),56+33*j,'',step*.44,j?sky:gold,j?'−':'+'))+
      t(309,61+33*j,j?'−'+h:'+'+a,j?blue:ochre,16))+t(180,136,'代数和 '+sign(a-h),a===h?jade:coral,18);
  };
  add('chemistry.write-a-neutral-formula-from-two-given-valences-in-the-simplest-integer-ratio','simplify','正负相抵后，还能约分吗？','X 取 +3 或 +2，Y 为 −2。滑动两种粒子的计数，先找相抵的组合，再找最简比。',[C('X 价',['+3','+2']),R('X 个数',1,4,2),R('Y 个数',1,6,2)],(k,x,y)=>{
    const a=3-k,s=a*x-2*y;
    return [valenceBalance('X'+sub(x)+'Y'+sub(y),a*x,2*y)+rail(2,y,1,6),'当前候选组成 X∶Y＝'+x+'∶'+y+'。'+(s?'还未相抵。':gcd(x,y)>1?'已相抵，还可约分。':'已是最简整数比。'),
      '相抵要求 '+a+'×X 数＝2×Y 数。最简比是 '+ratio(2,a)+'。'+(k?'X₂Y₂ 可约为 XY。':'X₂Y₃ 使正负各为 6。')];
  });
  add('chemistry.hujiao-nine-upper-folio-102','lcm','让铝和氧同时凑到公倍数','拖氧的个数，改变铝的个数。每颗小球代表一个单位化合价，找出第一组相等的长度。',[R('Al 个数',1,4,2),R('O 个数',1,6,2)],(x,y)=>[
    valenceBalance('Al'+sub(x)+'O'+sub(y),3*x,2*y)+rail(1,y,1,6),'正价总数 '+3*x+'，负价绝对值合计 '+2*y+'。','3 和 2 的最小公倍数是 6。铝取 6÷3＝2 个，氧取 6÷2＝3 个，最简式为 Al₂O₃。']);
  add('chemistry.beijing-nine-upper-bj-carbonvalence','carbon-valence','两张碳卡，为什么用同一个价？','点选 CO₂ 或 H₂CO₃。H 为 +1，O 为 −2。拖动碳的候选价，观察代数和。',[C('物质',['CO₂','H₂CO₃']),R('碳的候选正价',1,5,3)],(k,n)=>[
    valenceBalance(k?'H₂CO₃':'CO₂',n+2*k,4+2*k)+rail(1,n,1,5),'正价共 '+(n+2*k)+'，含氢贡献 '+2*k+'。',k?'2×(+1)＋C 价＋3×(−2)＝0，所以碳显 +4 价。多了氢，组成不同。':'碳要与 2×(−2) 相抵，故为 +4。化合价相同不能证明两种物质相同。']);
  add('chemistry.beijing-nine-upper-valence-check','check-substitution','把假设的正价代回去','按式中每一种元素的个数计算，氧取 −2。滑动候选值直到两排等长。',[C('候选式',['XO₂','Y₂O₃']),R('正价',1,5,4)],(k,n)=>[
    valenceBalance(k?'Y₂O₃':'XO₂',n*(k+1),4+2*k)+rail(1,n,1,5),(1+k)+'×(+'+n+')＋'+(k+2)+'×(−2)＝'+sign(n*(k+1)-4-2*k)+'。',k?'两个 Y 共同提供 +6，每个 Y 显 +3 价。':'一个 X 要与两个氧的 −4 相抵，故取 +4。']);
  add('chemistry.choose-a-valence-from-a-multiple-value-row-using-the-specific-compound','multiple-values','从旧卡移来同一个价，能用吗？','Y 的化合价都按 −2 算。先固定 X 的候选值，切换卡片，再找出各自相抵的值。',[C('组成',['XY','X₂Y₃','X₂Y']),R('X 正价',1,3,2)],(k,v)=>{
    const [x,y]=[[1,1],[2,3],[2,1]][k];
    return [valenceBalance('X'+sub(x)+'Y'+sub(y),x*v,2*y)+rail(1,v,1,3),'X 个数 '+x+'，需补足总正价 '+2*y+'。','应有 '+x+'×X 价＝'+2*y+'。所以本式 X 显 +'+(2*y/x)+' 价。必须按当前组成回算。'];
  });
  add('chemistry.hujiao-nine-upper-folio-101','unknown-sign','未知价的正负由哪端决定？','在水与二氧化碳之间切换。分别令 H 为 +1 或 O 为 −2，调节未知价的绝对值。',[C('未知项',['H₂O 中 O','CO₂ 中 C']),R('绝对值',1,5,2)],(k,n)=>[
    valenceBalance(k?'CO₂':'H₂O',k?n:2,k?4:n)+rail(1,n,1,5),'未知项试填 '+(k?'+':'−')+n+'。',k?'两个氧合计 −4，碳应为 +4。':'两个氢合计 +2，氧应为 −2，绝对值为 2。']);
  add('chemistry.carbohydrate-atom-ratio','sugar-ratios','为什么氢多，氧却更重？','只对比糖中 H、O 两列。给定 H 为 1、O 为 16，切换个数与质量两种统计尺度。',[C('糖',['葡萄糖','蔗糖']),C('尺度',['个数','相对质量'])],(k,v)=>{
    const n=k?11:6,a=n*2,z=n*(v?16:1);
    return [t(180,28,k?'C₁₂H₂₂O₁₁':'C₆H₁₂O₆',ink,21)+r(2,j=>t(40,62+j*38,j?'O':'H')+
      meter(64,46+j*38,210,j?z:a,Math.max(a,z),j?orange:blue)+t(308,62+j*38,j?z:a))+
      t(180,144,'H∶O ＝ '+ratio(a,z),jade,17)+rows(['个数','相对质量'],v,1),'上、下两条使用同一尺度。','氢氧个数比为 2∶1，质量比为 (2×1)∶(1×16)＝1∶8，碳不在比较范围内。'];
  });
  function massColumns(id,key,title,spec,why){
    const names=spec.map(a=>a[0]);
    add(id,key,title,'切换物质和统计尺度。H、C、O 的相对原子质量依次取 1、12、16。',[C('组成',names),C('读数',['原子个数','质量贡献'],1)],(k,v)=>{
      const [s,x,m,y]=spec[k],a=x*(v?m:1),z=y*(v?16:1);
      return [t(180,34,s,ink,24)+r(x,j=>orb(86+j*31,77,m===1?'H':'C'))+r(y,j=>orb(225+j*31,77,'O'))+
        b(29,105,302*a/(a+z),21,blue,1)+b(29+302*a/(a+z),105,302*z/(a+z),21,orange,1)+
        t(180,148,a+' ＋ '+z+' ＝ '+(a+z),jade,16)+rows(['按个数','按相对质量'],v,1),
        '左蓝为 '+(m===1?'H':'C')+'，右橙为 O，球只表示计数。',x+'×'+m+'＋'+y+'×16＝'+(x*m+y*16)+'。'+why];
    });
  }
  massColumns('chemistry.calculate-relative-formula-mass-by-counting-atoms-and-keeping-coefficients-out','molecular-mass','多一个氧，增重多少？',[['H₂O₂',2,1,2],['CO',1,12,1],['CO₂',1,12,2]],'每多一个氧，相对分子质量增加 16。');
  massColumns('chemistry.hujiao-nine-upper-folio-104','weighted-atoms','让每个原子按相对质量投票',[['H₂O',2,1,1],['CO₂',1,12,2]],'水中氢项为 2，二氧化碳中氧项为 32。');
  add('chemistry.compute-an-element-mass-fraction-from-formula-mass-and-check-label-denominators','denominator','含氧比例的分母是谁？','左侧蓝段标出纯成分，橙段标其中的指定元素。设其余成分不含该元素，调整纯成分占整个样品的比例。',[C('记录',['CO₂ 中的氧','纯成分中 E']),R('纯成分占比',10,100,100,'%',10)],(k,v)=>{
    const n=k?.2:32/44;
    return [meter(31,38,298,v,100,blue,23)+t(180,26,'纯成分 '+v+'%')+meter(31,99,298,v*n,100,orange,23)+
      t(180,89,(k?'E':'氧')+' 占整份约 '+fmt(v*n)+'%')+rail(1,v,10,100),
      '纯成分内部指定元素占 '+fmt(n*100)+'%。样品范围变大，分母也变。',k?'若纯成分占一半，指定元素占整袋 50%×20%＝10%。':'纯 CO₂ 中氧占 32÷44，约 73%。若只占商品一部分，还要乘它在整份中的比例。'];
  });
  add('chemistry.compare-carbon-cage-counts-with-equal-atom-inventories','cage-tally','笼数不同，球数能相同吗？','左栏每笼 60 个碳，右栏每笼 70 个碳。沿滑轨改变笼数，观察合计数。每个小笼图标代表一个分子。',[R('C₆₀ 笼数',1,7,3),R('C₇₀ 笼数',1,7,6)],(a,z)=>[
    r(2,j=>t(35,49+57*j,j?'C₇₀':'C₆₀')+r(j?z:a,i=>at(73+i*32,44+j*57,d(0,0,14,ink)+r(6,k=>d(9*Math.cos(k*Math.PI/3),9*Math.sin(k*Math.PI/3),2,sky)),1))+t(319,49+57*j,j?70*z:60*a))+
      t(180,143,'第一栏减第二栏 '+sign(60*a-70*z),jade)+rail(0,a,1,7),'两类分子都只含碳原子。','笼数乘以每笼原子数。7×60＝6×70＝420，原子总数相同不代表分子相同。']);
  add('chemistry.chem-quantity-unit-columns','quantity-type','数字后面能跟克吗？','切换数据栏，再拖动体积记录。方格按一格 1 cm³ 记账。',[C('表头',['相对质量','体积'],1),R('体积数值',5,30,25,'cm³',5)],(k,n)=>[
    (k?r(n,i=>b(73+(i%10)*22,20+24*Math.floor(i/10),20,22,sky,2,blue,1))+t(180,134,n+' cm³ ＝ '+n+' mL',jade,19)+rail(1,n,5,30):
      tile('O',2)+labels(['相对原子质量','约 16','没有质量单位'])+rows(['相对质量','体积'],k)),
    k?'体积记录要保留单位。':'相对原子质量是质量之比。',k?'1 cm³ 与 1 mL 等大，数值不变。':'相对原子质量约为 16，不能写成 16 克。']);

  const matter=(i,x,y)=>i===0?at(x,y,r(4,a=>molecule('HOH',(a%2-.5)*74,(Math.floor(a/2)-.5)*53,.97,10-a*9))):
    i===1?at(x,y,r(12,j=>orb((j%4-1.5)*31,((j>>2)-1)*31,'Fe',14))):
    i===2?at(x,y,r(12,j=>{const q=(j+(j>>2))%2;return orb((j%4-1.5)*33,((j>>2)-1)*33,q?'Na':'Cl',15,q?mint:sky,q?'Na⁺':'Cl⁻')})):
    at(x,y,r(4,j=>at((j%2-.5)*73,(Math.floor(j/2)-.5)*52,r(4,a=>at(0,0,l(0,0,23,0,ink,3)+orb(23,0,'C',7),1,a*90+20))+orb(0,0,'C',9))));
  add('chemistry.distinguish-constituent-particles-from-elements-in-material-diagrams','constituents','三种物质能共用“分子”吗？','切换物质，再切换要回答的问题。示意图只画局部，离子靠正负号区分。',[C('物质',['水','铁','氯化钠晶体']),C('问题',['组成元素','构成粒子'],1)],(v,k)=>[
    matter(v,93,77)+labels([['水','铁','氯化钠晶体'][v],k?'构成粒子':'组成元素',(k?['水分子','铁原子','钠离子、氯离子']:['氢、氧','铁','钠、氯'])[v]])+rows(['水','铁','氯化钠'],v),
    '构成物质的粒子有分子、原子和离子。','只有水在这三种材料中由分子直接构成。元素名称属于宏观组成栏。']);
  add('chemistry.hujiao-nine-upper-folio-82','diamond-ions','正负离子出现在哪张图？','查找正负号。金刚石只画碳原子局部连接，晶体在图外继续延伸。',[C('材料',['水','金刚石','氯化钠'],1)],v=>[
    matter([0,3,2][v],92,78)+labels([['水','金刚石','氯化钠'][v],['分子','原子','离子'][v],['水分子','碳原子','正负离子'][v]])+rows(['水','金刚石','氯化钠'],v),
    v===2?'两种离子交替排列。':'这张图未画离子。','三种物质中只有氯化钠晶体由离子构成，金刚石由碳原子构成。']);
  function levels(id,key,title,prompt,opts,show,explain){
    add(id,key,title,prompt,[C('观察层次',opts)],v=>[show(v)+rows(opts,v),explain[v],explain.join(' ')]);
  }
  levels('chemistry.hujiao-nine-upper-folio-81','macro','从物质名称到构成粒子','切换提纲层次，比较组成元素与构成粒子。',['组成','构成'],v=>v?
    matter(0,94,78)+labels(['微观','水分子','图中画了 4 个']):tag(69,80,'水',blue,74)+arrow(115,80,64)+tag(257,50,'氢元素')+tag(257,110,'氧元素'),
    ['宏观看，水由氢、氧元素组成。','微观看，水由水分子构成。']);
  levels('chemistry.organize-element-and-particle-relations-by-description-level','water-zoom','把一个水分子放大','从整份物质缩小到一个分子，查看问题所要求的对象。',['元素','一个分子'],v=>v?
    molecule('HOH',92,78,2.1)+labels(['氢原子 2','氧原子 1','合计 3 个']):matter(0,92,78)+labels(['水','氢元素','氧元素']),
    ['水中只有氢和氧两种元素。','一个水分子中有两个氢原子和一个氧原子。']);
  levels('chemistry.hujiao-nine-upper-folio-100','symbol-layers','一句 H₂O 能讲几层？','依次点开物质名、组成与一个分子的内部计数。',['物质','组成','计数'],v=>v===2?molecule('HOH',180,73,2.5):
    t(180,70,'H₂O',ink,35)+(v?tag(117,122,'氢元素')+tag(243,122,'氧元素',blue):t(180,120,'水',jade,21)),
    ['H₂O 在这里表示水这种物质。','宏观看水由氢、氧两种元素组成。','微观看一个水分子含 2 个氢原子和 1 个氧原子。']);
  add('chemistry.pair-four-kinds-of-formula-statements-with-their-level-and-count-type','four-corners','把式卡分成两层、两种问法','虚构分子只按题设清点。切换宏观与微观，再切换定性和定量。宏观定量只给组成原子个数比。',[C('式卡',['X₂Y','P₂Q₃']),C('层次',['宏观','微观']),C('关心',['种类','数量'])],(v,k,q)=>{
    const a=v?'P':'X',z=v?'Q':'Y',n=v?3:1,s=k?q?a+' 有 2 个，'+z+' 有 '+n+' 个':a+'、'+z+' 两类原子':q?'个数比 2∶'+n:a+'、'+z+' 两种元素';
    return [(k?tally([[a,2],[z,n]],1,39,42):t(180,69,v?'P₂Q₃':'X₂Y',ink,31))+t(180,133,s,jade,16)+rows(['宏观','微观'],k,1),
      (k?'一个分子':'物质组成')+' · '+(q?'定量':'定性')+'。','宏观定性说明由哪些元素组成。微观定量要明确一个分子里各类原子的个数。'];
  });
  add('chemistry.intersect-separate-molecular-clues-without-matching-only-the-first','filter','给分子式叠加两个筛选条件','先数元素种类，再叠加原子总数。浅绿色标出仍可能的候选。',[C('候选组',['总数目标 3','总数目标 4']),C('筛选',['只限两种元素','再限总数'])],(k,v)=>{
    const set=k?[['A₂B₂',2,4],['AB₃',2,4],['A₃',1,3],['ABC',3,3]]:[['X₃',1,3],['XY',2,2],['X₂Y',2,3],['XYZ',3,3]],ok=a=>a[1]===2&&(!v||a[2]===3+k);
    return [pairs(4,i=>panel(-40,15,80,108,ok(set[i])?mint:paper)+t(0,48,set[i][0],ink,18)+note(0,80,set[i][1]+' 种元素')+note(0,106,set[i][2]+' 个原子'))+
      t(180,146,'保留 '+set.filter(ok).length+' 项',jade)+rows(['只限种类','加上总数'],v,1),
      '字母种数与下标之和是两个不同条件。',k?'A₂B₂ 与 AB₃ 都符合两种元素、四个原子，仍不唯一。':'X₂Y 是唯一含两种元素、恰有三个原子的候选。'];
  });
  add('chemistry.read-how-model-particles-are-grouped-when-atom-inventories-match','linked','同样四个球，能组成几种物质？','每条连线圈定一个分子。比较重新分组和只交换图例颜色。',[C('图样',['两组 XY','XX 与 YY','交换配色'])],k=>{
    return [pairs(2,j=>at(0,74,l(-31,0,31,0,ink,5)+r(2,i=>orb(i*62-31,0,'XY'[k===1?j:i],26,colors['XY'[k===1?j:k===2?1-i:i]]))))+
      t(180,140,'共 4 个原子 · '+(k===1?2:1)+' 种分子',jade)+rows(['XY、XY','XX、YY','换颜色'],k),
      '按字母和连线辨认分子。',k===1?'XX 与 YY 是两种不同的单质分子，图中为混合物。':'两组均由一个 X 和一个 Y 连接，是同种化合物的分子。换色不改变组合。'];
  });
  add('chemistry.distinguish-two-molecular-kinds-in-a-model-with-the-same-two-elements','particle-profiles','两种元素能装成几种物质？','选择题设粒子组成，逐组核对身份。不同分组按题设代表不同物质。',[C('盒内记录',['XY 与 XY₂','八个 PQ','两类各四个'])],k=>{
    const a=k?r(8,i=>molecule(k===1?'PQ':i<4?'PPQ':'PQQ',51+86*(i%4),44+58*Math.floor(i/4),.92)):molecule('XY',65,75,1.2)+molecule('XYY',180,75,1.2)+molecule('XY',295,75,1.2);
    return [a+t(180,141,'两种元素 · '+(k===1?'一种物质':'两种物质'),jade)+rows(['混合盒','甲卡','乙卡'],k),'只看颜色种数，三图都是两种。','按分子类型判断。只有甲卡全是 PQ。混合盒、乙卡各有两类分子，属于混合物。'];
  });
  add('chemistry.sort-elemental-and-combined-particle-models-by-which-symbols-are-bonded','particle-link','同框和连接有什么不同？','每个字母是一种原子。连线表示同一粒子，点选三种组合。',[C('组合',['A—A','A—B','A 和 B'])],v=>[
    (v!==2?l(122,68,238,68,ink,7):'')+orb(122,68,'A',32)+orb(238,68,v?'B':'A',32)+t(180,136,['同种原子成组','不同原子成组','两类原子各自独立'][v],jade)+rows(['A—A','A—B','A 和 B'],v),
    '依据字母认元素，依据连线认分组。','只有 A—B 表示两种元素组成的同一化合物粒子。A—A 只含一种元素，A 与 B 同框未连接也不能当成 AB。']);
  add('chemistry.track-molecular-identity-through-phase-change-and-chemical-rearrangement','state-view','改变间距，水分子会变吗？','示意图保持 6 个相同分子。切换融化和液化，拖动示意进度。只表达位置变化。',[C('过程',['融化','液化']),R('示意进度',0,100,30,'%',5)],(k,n)=>{
    const f=n/100;
    return [panel(12,8,336,141,'#e5f4fc')+r(6,i=>{
      const a=(i%3)-1,j=(i>>1)%3,h=i>2?1:-1;
      const x=180+a*((k?121:88)*(1-f)+79*f)+h*f*9,y=83+h*((k?42:32)*(1-f)+24*f)+f*(j-1)*6;
      return molecule('HOH',x,y,.78,(i-2)*f*14);
    })+rail(1,n,0,100),'分子数 6，氢原子 12，氧原子 6。','物态变化只调整分子的相对位置和排列。密闭模型中分子数不变，分子本身也没有重新组合。'];
  });
  add('chemistry.track-unaffected-particle-cards-separately-from-changed-cards','label-ledger','两次清单里谁还在？','切换前后清单，再选择另一份档案。绿色标出前后计数相同的标签。',[C('档案',['档案一','档案二']),C('时点',['之前','之后'])],(k,v)=>{
    const cards=k?v?'AAABBD':'AAABBC':v?'AABBW':'AABBCD';
    return [r(cards.length,i=>orb(180+(i-(cards.length-1)*.5)*51,69,cards[i],21,'AB'.includes(cards[i])?mint:gold))+
      t(180,132,'A × '+(2+k)+'　B × 2　其他 × '+(cards.length-4-k),jade)+rows(['之前','之后'],v,1),
      '这里的标签表示整张粒子卡，不代表元素。','A 与 B 的计数都不变。'+(k?'D 是新增记录，不能把后栏全部记成新增。':'C、D 不再列出，W 新出现。')];
  });
  add('chemistry.beijing9-lower-ion-account','pair-off','一对一组成水，谁会剩下？','纸面计数中只展示 H⁺ 与 OH⁻，省略其他粒子。拖动配对数，每对记作一个水分子。',[R('配对数',0,5,2)],v=>[
    r(7,i=>i<v?molecule('HOH',35+i*48,71,.67):orb(35+i*48,41,'H',16,sky,'H⁺'))+
    r(5,i=>i<v?'':orb(35+i*48,99,'O',19,mint,'OH⁻'))+t(180,141,'水 '+v+'　H⁺ 余 '+(7-v)+'　OH⁻ 余 '+(5-v),jade)+rail(0,v,0,5),
    '每一步各取一枚 H⁺ 和 OH⁻。','7 个与 5 个最多配成 5 对，还剩 2 个 H⁺。配对关系为 H⁺＋OH⁻ → H₂O。']);
  add('chemistry.beijing9-lower-particle-key','shared-ions','找出两栏都出现的离子','切换酸与碱的简化记录。X⁻、Y⁻ 表示两种不同的一价阴离子，省略水。',[C('图组',['两种酸','两种碱']),C('图层',['全体','只看共有'])],(k,v)=>[
    pairs(2,j=>panel(-77,13,154,130)+t(0,37,j?'乙':'甲')+r(2,i=>orb(-34+i*68,67,'',19,mint,k?'OH⁻':'H⁺')+(v?'':orb(-34+i*68,114,'',18,sky,k?['Na⁺','K⁺'][j]:['X⁻','Y⁻'][j]))))+
      rows(['全体','只看共有'],v,1),'绿色离子在两张卡中都能找到。',k?'两张碱卡阳离子不同，都列有氢氧根离子 OH⁻。':'两种酸的水溶液都含 H⁺。图中的不同阴离子不影响这一点。']);
  add('chemistry.beijing9-lower-charge','carrier','谁能在模型中携带电荷？','点选盐水或糖水。拖动时间，观察简化电场中溶质粒子的定向迁移。省略水的微弱电离和无规则运动。',[C('样品',['盐水','糖水']),R('示意时刻',0,5,2)],(k,v)=>[
    panel(25,10,310,124,sky)+tag(28,73,'+',coral,32)+tag(332,73,'−',blue,32)+
    r(6,i=>orb(121+60*(i%3)+(k?0:(i<3?1:-1)*(v-2)*18),47+48*Math.floor(i/3),'',19,k?ivory:i<3?mint:paper,k?'糖':i<3?'Na⁺':'Cl⁻'))+
    rail(1,v,0,5),k?'糖分子整体不带电，图中没有定向迁移。':'Na⁺ 向负侧迁移，Cl⁻ 向正侧迁移。','可自由移动的离子能够传导电流。糖分子溶于水不形成类似的离子，因此两种水溶液表现不同。']);
  add('chemistry.hujiao-nine-upper-folio-86','palette','只换配色，会改变结论吗？','图例随配色一起切换。再更换原子排列，比较变化是否相同。',[C('配色',['蓝黄','黄蓝']),C('排列',['XYXY','XXYY'])],(k,v)=>[
    r(4,i=>orb(68+i*75,62,(v?'XXYY':'XYXY')[i],25,((v?'XXYY':'XYXY')[i]==='X')!==!!k?sky:gold))+
    orb(100,126,'X',16,k?gold:sky)+orb(260,126,'Y',16,k?sky:gold)+rows(['蓝黄','黄蓝'],k),
    '按图例还原，顺序为 '+(v?'XXYY':'XYXY')+'。','模型颜色是区分种类的编码。对齐图例之后再比较组成和排列，不能只凭色差断言记录矛盾。']);
  add('chemistry.beijing-nine-upper-atomic-image','scale','亮点看起来更大，实物就更大吗？','两张模拟图上的圆斑宽度分别是 40 和 60 个图上单位。切换乙的比例尺，横线均代表 1 个实际长度单位。',[C('乙图比例尺',['缺失','和甲相同','放大两倍'])],k=>[
    pairs(2,i=>panel(-77,10,154,140,'#193a4a')+d(0,56,i?30:20,'#8cdbcf')+d(-5,49,9,'#ffffff77')+
      (i&&!k?t(0,126,'标尺缺失',paper):l(i&&k===2?-40:-20,106,i&&k===2?40:20,106,gold,4)+t(0,133,'1 单位',paper)))+
      rows(['缺标尺','同倍率','双倍'],k),
    ['乙缺少比例尺，无法换算。','甲宽 1 单位，乙宽 1.5 单位。','甲宽 1 单位，乙宽 0.75 单位。'][k],'两幅图必须有可比的尺度与成像条件。模型配色只作区分，不能替代仪器标尺。']);
  add('chemistry.hujiao-nine-upper-folio-36','occupied','空瓶的空间谁占着？','刚性瓶内只有空气和水。沿瓶身上下拖动液面，容量固定为 600 mL。',[R('水体积',0,600,230,' mL',10)],v=>{
    const y=165-v*.22;
    return [b(42,33,99,132,sky,2,ink,2)+b(42,y,99,v*.22,teal,1)+
      r(7,i=>l(42,33+i*22,57,33+i*22,ink,1.4))+grip(141,y,0,-.22,true)+
      labels(['总量 600 mL','水 '+v+' mL','空气 '+(600-v)+' mL'],256,55),
      '瓶内空气与水所占体积合计 600 mL。','剩余空间＝600−'+v+'＝'+(600-v)+' mL。没有水时，瓶内仍有空气。'];
  });
  add('chemistry.use-equal-mass-volume-records-to-infer-relative-spacing-of-the-same-molecules','spacing','容积增加，间距一定增加吗？','用点数代表同种物质的质量，用小格面积类比体积。比较两组记录。',[C('对照',['等质量、体积变大','质量体积都翻倍'])],k=>[
    panel(29,39,87,93,sky)+panel(155,39,174,93,sky)+r(6,i=>d(44+i%3*28,63+42*Math.floor(i/3),6,blue))+
    r(k?12:6,i=>d(170+i%(k?6:3)*(k?28:66),63+42*Math.floor(i/(k?6:3)),6,blue))+
    t(73,27,k?'2 g · 1 L':'1 g')+t(241,27,k?'4 g · 2 L':'1 g')+rows(['等质量','同时翻倍'],k),
    k?'每升都是 2 g，单位体积粒子数相同。':'粒子总数不变，分布范围增大。示意图不按真实体积比。','同种物质要结合粒子数和总体积判断平均间距，不能只看装下了多大体积。']);
  const diffusion=(n,k,x,y,w,h,flow=0)=>{
    return panel(x,y,w,h,k?'#e8fbff':'#b8dde6')+r(30,i=>d(x+10+flow+((i*47)%31)/31*(w-22)*(.14+.86*n/5),y+9+((i*19)%31)/31*(h-18),3.8,k?'#83b8cd':'#34618c'));
  };
  add('chemistry.distinguish-visible-spread-and-quantitative-concentration-in-a-diffusion-image-series','lit-color','颜色变淡，能断言浓度减半吗？','拖动存档时间，切换照明。两排点数相同，右图亮度可调。只模拟范围变化。',[R('画面序号',0,5,2),C('右图照明',['相同','更亮'])],(n,k)=>[
    diffusion(n,0,10,27,164,101)+diffusion(n,k,186,27,164,101)+note(92,147,'参照')+note(268,147,k?'增亮':'相同亮度')+rail(0,n,0,5),
    '每幅图都画有 30 个点。','可以观察到分布范围扩大。亮度与浓度并非同一个量，未校准的图像不能给出浓度减半的结论。']);
  add('chemistry.use-paired-diffusion-observations-to-infer-motion-without-confounding-flow','diffusion-controls','扩散与整体流动怎样区分？','两幅模型初始点数相同，点云仅表示分布范围。固定观察时刻，改变右图有无整体流动。',[R('同一时刻',0,5,3),C('右图',['静置','有整体流动'])],(n,k)=>[
    diffusion(n*.68,0,12,17,154,107)+diffusion(n*.68,0,184,17,154,107,k*n*4)+
    (k?arrow(198,139,104):'')+note(86,142,'静置')+rail(0,n,0,5),
    '静置模型的有色粒子也逐渐分散。',k?'右侧还有整体位移，不能只用微粒自发运动解释差别。':'若比较温度效应，两组的初始量、容器、静置条件与记录时长都应对齐。']);
  add('chemistry.hujiao-nine-upper-folio-5','scent','闻到花香，能说明哪一步？','拖动观察窗口。点仅示可能的微粒分布，不能当成浓度实测值。',[R('窗口位置',0,5,3)],v=>[
    diffusion(5,1,15,16,330,112)+r(6,i=>d(48+13*Math.cos(i*Math.PI/3),71+13*Math.sin(i*Math.PI/3),10,'#ec998b'))+
    d(48,71,10,gold)+b(31+v*51,29,46,86,'none',6,ink,3)+grip(54+v*51,151,0,51)+note(180,190,'花香来源与观察窗口'),
    '闻到香味是感官记录，点云属于解释模型。','气味可随微粒运动和空气流动传播。一次闻到花香不能确定传播路径、速度或精确浓度。']);

  // Abstract transformations. Input records describe confirmed patterns;
  // moving the time cursor never implies an actual reaction is feasible.
  const equation=(left,right,x=0,y=73)=>{
    const side=(a,j)=>a.map((s,i)=>{
      const cx=92+176*j+(i+.5-a.length*.5)*145/a.length,w=134/a.length;
      return tag(cx,y,s,j?jade:blue,w)+(i?t(cx-72.5/a.length,y+5,'+',ink,11):'');
    }).join('');
    return at(x,0,side(left,0)+side(right,1)+arrow(165,y,30));
  };
  const reactionCases=(id,key,title,prompt,keys,items)=>{
    add(id,key,title,prompt,[C('记录',keys)],k=>{
      const [a,z,s,why]=items[k];
      return [t(180,31,'左 '+a.length+' 种　→　右 '+z.length+' 种',ink,17)+equation(a,z)+label(180,132,s,jade,16)+rows(keys,k),s+'。',why];
    });
  };
  reactionCases('chemistry.infer-the-reactant-or-product-pattern-needed-to-classify-combination-and-decomposition','kinds','几种物质合为一种？','每个字母代表一种不同的纯物质。换一张记录，只看箭头两端的物质种类。',['合成','拆开','两边各二'],[
    [['A','B'],['C'],'多种变一种','两种物质形成唯一产物，是化合反应。'],
    [['C'],['A','B'],'一种变多种','单一反应物形成两种产物，是分解反应。'],
    [['A','B'],['C','D'],'都不是一侧只有一种','现象猛烈程度不能将两种产物改为一种，这不符合化合反应的特征。']]);
  reactionCases('chemistry.classify-reaction-records-with-substance-count-and-role-by-step','successive','连在一起，还是拆成两步？','先看甲乙到丙、丙到丁戊。再与只知道两端数量的记录对照。',['第一步','第二步','未知类别'],[
    [['甲','乙'],['丙'],'第一步为化合','唯一生成物丙把两步连起来。'],
    [['丙'],['丁','戊'],'第二步为分解','此步只有丙一种反应物，得到两种物质。'],
    [['A','B'],['C','D'],'还缺类别与组成','两种变两种不足以判定置换。还要知道是否单质与化合物之间发生符合置换的变化。']]);
  add('chemistry.distinguish-oxidation-from-combination-by-independent-tests','oxygen-test','有氧气参加就一定化合吗？','虚构记录只给反应物是否有氧气和生成物种数。氧化按本题与氧气反应的口径判断。',[C('反应物',['A 和氧气','两者都非氧气']),C('生成物',['只有 C','C 和 D'],1)],(v,q)=>[
    equation(['A',v?'B':'O₂'],q?['C','D']:['C'])+t(180,29,'仅作类别对照')+t(180,134,(v?'无氧气参与':'有氧气参与')+' · '+(q?'非化合':'化合'),jade)+rows(['一种产物','两种产物'],q,1),
    '氧气是否参与和产物种类数是两个独立条件。','有氧气参加而生成两种物质，可以是氧化但不属于化合。无氧气参加而合成一种物质，则可反驳“化合反应都有氧气参与”。']);
  const kindList=(id,key,title,combinations,why)=>add(id,key,title,'逐行移动高亮框，清点符合这一类反应的记录。每个圆点代表一种物质。',[R('查看记录',1,3,1)],(v,show)=>{
    const hits=combinations.filter(([a,z])=>key==='decompose'?a===1&&z>1:a>1&&z===1);
    return [combinations.map(([a,z],i)=>tap(0,i+1,b(25,9+48*i,310,43,v===i+1?ivory:paper,6,v===i+1?ochre:sky,1.5)+
      t(49,36+48*i,'甲乙丙'[i])+r(a,j=>d(115+(j-(a-1)/2)*25,30+48*i,9,blue))+
      arrow(156,30+48*i,43)+r(z,j=>d(254+(j-(z-1)/2)*25,30+48*i,9,teal))+
      (show?t(309,35+48*i,hits.includes(combinations[i])?'✓':'·',jade):''))).join('')+rail(0,v,1,3),
      '所选记录从 '+combinations[v-1][0]+' 种变为 '+combinations[v-1][1]+' 种。',why+'共有 '+hits.length+' 条。'];
  });
  kindList('chemistry.hujiao-nine-upper-folio-49','combine','找出化合反应的行',[[2,1],[2,2],[2,1]],'甲、丙各自只有一种产物，且起始有两种物质。');
  kindList('chemistry.hujiao-nine-upper-folio-55','decompose','找出分解反应的行',[[1,3],[2,1],[1,2]],'甲、丙都以一种物质为起点，得到多种物质。');
  const exchange=(k,a='A',z='B',u='C')=>{
    const f=k/10,x=67+111*f,y=178-111*f;
    return panel(12,13,336,135)+orb(264,78,'',26,sky,u)+l(208,78,235,78,ink,4)+
      orb(x,78-37*Math.sin(Math.PI*f),'',24,mint,a)+orb(y,78+37*Math.sin(Math.PI*f),'',24,gold,z)+
      (k===0||k===10?t(180,136,(k?a+u+' 与 '+z:a+' 与 '+z+u),jade,16):note(180,136,'仅示归属改变'));
  };
  add('chemistry.classify-a-displacement-reaction-by-tracking-elemental-and-compound-roles','iron-copper','谁在变化后成为单质？','拖动账面时间线，看铁、铜和硫酸根的归属。示意只连出化学式中同组的部分，不表示反应机理。',[R('变化进度',0,10,0)],v=>[
    exchange(v,'Fe','Cu','SO₄')+rail(0,v,0,10),'Fe＋CuSO₄ → FeSO₄＋Cu。','单质铁进入化合物，铜从化合物变为单质。两个金属在变化前后的存在形式互换。']);
  add('chemistry.beijing9-lower-replace-pattern','exchange-class','把 A、B 和 C 看作三种元素','拖到两端，核对单质和化合物的归属。连线表示同组记账，中间画面不表示真实反应过程。',[R('记录位置',0,10,0)],v=>[
    exchange(v,'C','A','B')+rail(0,v,0,10),'C＋AB → CB＋A。','AB 由两种元素组成，属于化合物。C 与 AB 反应，A 以单质出现，形成另一种化合物 CB，符合置换模式。']);
  reactionCases('chemistry.classify-a-symbolic-reaction-by-the-particle-types-on-both-sides','exchange-pattern','哪张卡符合单质换位？','给每一端的式子分为单质与化合物。每个大写字母代表一种不同元素。',['甲','乙','丙','示例'],[
    [['D','E'],['DE'],'两种单质生成一种化合物','属于化合模式。'],
    [['FG'],['F','G'],'一个化合物拆成两种单质','属于分解模式。'],
    [['J','KL'],['JL','K'],'J 进入化合物，K 成为单质','单质与化合物生成新单质与新化合物，属于置换。'],
    [['A','BC'],['AC','B'],'A 与 B 的归属改变','A 进入 AC，B 成为单质。对应丙的模式。']]);
  reactionCases('chemistry.evaluate-a-reaction-type-claim-using-both-sides-rather-than-one-substance','exchange-exception','有单质出现就能归为置换吗？','切换两份完整记录，再遮住单质和化合物的身份。问号表示缺失的类别记录。',['甲','乙','残缺记录'],[
    [['A','B'],['AB'],'单质有参与，但不是置换','甲是化合模式，足以反驳有单质参加就一定是置换。'],
    [['C','DE'],['CE','D'],'单质与化合物的归属变换','两边均有单质与化合物，且 C 和 D 的角色互换。'],
    [['?','?'],['?','单质'],'生成物一栏不够','应补全反应物和其余生成物的类型与组成，不能凭一种产物判断。']]);
  add('chemistry.alkali-product-map','product-overlap','两份产物表的共同项','切换类别记录与实例名称，比较每一行哪类产物相同。',[C('视图',['类别','乙的实例'])],v=>[
    r(2,i=>t(36,51+i*61,i?'乙':'甲')+tag(116,46+i*61,i&&v?'硫酸钠':'盐',jade,110)+tag(254,46+i*61,i?v?'氢氧化铜':'新碱':'水',i?blue:ochre,113))+
      rows(['类别','乙的实例'],v),'两行各有两种产物。','盐是共有的产物类别。乙中的硫酸钠是盐，氢氧化铜属于碱，不能把乙中的碱当成水。']);
  add('chemistry.metathesis-product-evidence','overlap','归入两栏，反应数加倍吗？','用同一条已确认的反应记录核验产物。切换条件，观察记录号在几栏出现。',[C('产物记录',['仅水符合条件','气体和水','有沉淀'])],k=>[
    pairs(3,i=>panel(-52,12,104,130)+t(0,43,['水','气体','沉淀'][i])+
      ((k===1?i<2:i===(k?2:0))?tag(0,93,'记录 A',jade,78):t(0,92,'—')))+rows(['有水','气体和水','有沉淀'],k),
    'A 被归入 '+(k===1?2:1)+' 栏，独立记录仍为 1 条。','生成水也能满足这类反应的产物条件。多标签统计独立反应时要按记录号去重。']);
  add('chemistry.predict-whether-ion-exchange-in-water-has-a-precipitate-gas-or-water-evidence','product-check','区分预计现象和记录证据','选择模拟资料，比较空白与变化后记录。图形只标观察类别。',[C('档案',['难溶固体','气体已鉴别']),C('阶段',['空白','新记录'],1)],(k,v)=>[
    panel(29,23,127,111,sky)+(v?r(12,j=>d(43+((j*37)%101),k?40+(j*29)%85:119+(j%3)*4,k?5:4,k?paper:ochre,k?blue:ochre,1)):'')+
      labels([v?'新记录':'空白',!v?'未记录新增物':k?'新气体':'难溶固体',!v?'作对照':k?'确认 CO₂':'沉淀出现'])+rows(['空白','新记录'],v,1),
    '预测生成物与实际观察要分开记。',k?'与空白相比，新气体的身份得到鉴别，支持变化发生。只见气泡不能确定气体身份。':'在给定条件下，新组合为难溶固体，预期能观察到沉淀。']);
  add('chemistry.check-reaction-identities-as-well-as-atom-balance','evidence-balance','两端同样多，候选式就一定对吗？','档案确认产物是 AB。拖动右侧系数，并将假设产物换成记录中的粒子。连线只表示同组。',[C('产物记法',['A₂B₂','AB']),R('产物系数',1,3,1)],(k,n)=>{
    const q=n*(k?1:2);
    return [t(180,28,'A₂ ＋ B₂ → '+(n===1?'':n)+(k?'AB':'A₂B₂'),ink,21)+
      molecule('AA',68,61,.85)+molecule('BB',68,106,.85)+arrow(119,83,42)+r(n,i=>molecule(k?'AB':'AABB',254,83+32*(i-(n-1)/2),.91))+
      t(180,145,'左 A、B 各 2　右各 '+q,q===2?jade:coral)+rail(1,n,1,3),
      (q===2?'两种原子都守恒。':'计数尚不相等。')+(k?'产物符合档案。':'产物与档案冲突。'),
      '先按事实写 AB，再配成 A₂＋B₂ → 2AB。一个 A₂B₂ 的原子数虽然相同，却不是档案所给的粒子。'];
  });
  add('chemistry.beijing-nine-upper-bj-symbols','coefficient-words','只列名称会漏掉什么？','抽象档案中两种分子都由两个同类原子组成。改动右侧 B₂ 的组数，切换文字和带系数的式子。',[R('B₂ 组数',1,5,3),C('记录',['只列名称','同时列系数'])],(n,k)=>[
    t(180,30,k?'2A₂ ＋ '+(n===1?'':n)+'B₂':'甲分子和乙分子',ink,20)+r(2,i=>molecule('AA',114+i*116,68,.96))+r(n,i=>molecule('BB',180+(i-(n-1)/2)*64,110,.96))+
      t(180,145,'B 原子 '+n*2+' 个　B₂ 分子 '+n+' 个',jade)+rail(0,n,1,5),
    '分子数比为 2∶'+n+'。只列名称看不出这个比例。','先按连线认分子，再计分子数。六个同类原子两两成组，只有三个分子。']);
  add('chemistry.convert-balanced-equation-particle-ratios-into-mass-ratios-before-scaling','ratio-convert','从分子个数比换算成质量比','题设理论式 2H₂＋O₂ → 2H₂O。只看等式左端。切换计数和相对质量，示意图不涉及操作条件。',[C('比较量',['分子个数','相对质量']),R('比例组数',1,3,1)],(k,n)=>{
    const a=k?4*n:2*n,z=k?32*n:n;
    return [r(2*n,i=>molecule('HH',180+(i-(2*n-1)/2)*49,29,.87))+r(n,i=>molecule('OO',180+(i-(n-1)/2)*80,69,.93))+
      b(23,101,314*a/(a+z),17,blue,2)+b(23+314*a/(a+z),101,314*z/(a+z),17,orange,2)+
      t(180,144,'H₂∶O₂ ＝ '+a+'∶'+z+' ＝ '+ratio(a,z),jade,16)+rows(['分子个数','相对质量'],k),
      '蓝色代表 H₂，橙色代表 O₂。','系数给出 2∶1，相对分子质量分别为 2 和 32，参与质量之比是 (2×2)∶(1×32)＝1∶8。只计实际参与的部分。'];
  });
  add('chemistry.separate-equation-condition-annotations-from-reactant-and-product-fields','above-arrow','箭头上的标注属于哪一栏？','对照两张虚构反应卡。点选式子上方标注、左端和右端，分别摘录。',[C('卡片',['注明条件','条件缺失']),C('摘录',['左端','箭头上','右端'],1)],(k,v)=>[
    equation(['A','B'],['C'])+tap(1,1,chip(180,31,143,k?'没有记录':'条件甲',v===1))+tap(1,0,b(11,50,149,48,'none',8,v===0?ochre:'transparent',3)+b(11,50,149,48,'transparent'))+
      tap(1,2,b(199,50,149,48,'transparent',8,v===2?ochre:'transparent',3))+t(180,135,['反应物 A 与 B',k?'条件未知':'条件甲','生成物 C'][v],jade)+rows(['左端','上方','右端'],v,1),
    '两张卡的反应物、生成物记录一致。','箭头上的条件不列入反应物。没有记录只说明该卡未载明，不能说没有条件要求。']);
  add('chemistry.find-the-first-disagreement-among-reaction-representations-and-records','audit','错误从哪一级开始？','原始记录确认 A 与 B 生成 12 g C。逐层翻开两份抄录，找最早的错位。',[C('档案',['物质抄错','已知量错栏']),R('看到第几层',1,3,2)],(k,v)=>{
    const a=['原始记录　A 与 B 生成 12 g C','符号摘要　A ＋ B → '+(k?'C':'D'),'数量摘录　'+(k?'A':'D')+' 栏写入 12 g'];
    return [r(3,i=>tag(180,29+i*47,i<v?a[i]:'尚未展开',i>=v?blue:i===(k?2:1)?ochre:jade,305))+rail(1,v,1,3),'按原始记录、物质身份、数量归属依次核查。',k?'式子无误。12 g 是生成物 C 的量，不能抄到 A 栏。应先改代入位置再重算。':'第二层的 D 已与 C 不符，之后依 D 做的计算也要重新检查。'];
  });
  add('chemistry.hujiao-nine-upper-folio-111','two-columns','把资料分到条件和数量两栏','逐条选择资料，观察信息应进入哪一栏。数字仅为虚拟记录。',[C('资料',['环境描述','参与量','生成量'])],k=>[
    pairs(2,i=>panel(-78,12,156,131,i===Number(k>0)?mint:paper)+t(0,45,i?'质量记录':'条件记录')+
      (i===Number(k>0)?t(0,95,['环境甲','参与 8 g','生成 12 g'][k],jade,17):t(0,95,'—')))+rows(['环境描述','参与量','生成量'],k),
    '本条可列入'+(k?'数量栏。':'条件栏。'),'参与质量与生成质量可用来讨论质量关系。环境描述应独立保留在条件栏。']);
  add('chemistry.hujiao-nine-upper-folio-138','law-outline','从定量规律到方程式计算','沿提纲逐步展开。抽象模型中甲和乙恰好全部变为丙。',[R('提纲层次',1,3,1)],v=>[
    tag(180,30,'质量规律 · 质量守恒',jade,246)+(v>1?tag(180,79,'完整体系 · 甲＋乙＝丙',blue,246):'')+
      (v>2?tag(180,127,'代入质量 · 4 g＋6 g＝10 g',ochre,246):'')+rail(0,v,1,3),
    '层次 '+v+'，'+['先明确规律。','再列出参与量。','最后计算实际质量。'][v-1],'定量规律涵盖完整体系质量守恒。方程式计算还要把已知量与实际参与的物质对齐。']);

  const ledger=(items,base,shift=0)=>{
    const h=131/items.length;
    return items.map(([name,v,c],i)=>{
      const y=10+i*h;
      return note(50,y+h*.58,name)+meter(97,y+h*.2,188,v,base,c||[blue,teal,ochre,coral][i],Math.min(22,h*.6))+t(318,y+h*.58,fmt(v,shift||2),ink,14);
    }).join('');
  };
  const graph=(items,show,min,max)=>{
    const x=i=>48+i*260/(items.length-1),y=v=>131-96*(v-min)/(max-min);
    return l(33,134,329,134,ink,1.3)+l(33,20,33,134,ink,1.3)+
      items.map((v,i)=>tap(0,i+1,(i?l(x(i-1),y(items[i-1]),x(i),y(v),v===items[i-1]?jade:blue,3):'')+
        d(x(i),y(v),i+1===show?8:5,i+1===show?gold:paper,ink,1.5)+t(x(i),y(v)-14,v,ink,14)+d(x(i),y(v),16,'transparent'))).join('');
  };
  function curves(id,key,title,entries,explain){
    const names=entries.map(a=>a.join('、'));
    add(id,key,title,'每点代表一次称量，单位 g。拖到相邻读数，比对差值。横向间距只表示记录次序。',[R('第几次',1,entries[0].length,2),C('读数序列',names)],(v,k)=>{
      const a=entries[k],x=a[v-1],diff=a[0]-x;
      return [graph(a,v,Math.min(...a),Math.max(...a))+rail(0,v,1,a.length),'已比起点减少 '+diff+' g。'+(v===1?'这是首项。':x===a[v-2]?'与上次相同。':'比上次减少 '+(a[v-2]-x)+' g。'),explain+'首末相差 '+(a[0]-a.at(-1))+' g。'];
    });
  }
  curves('chemistry.hujiao-nine-upper-folio-140','plateau','从什么时候开始不再下降？',[[45,42,39,39],[68,64,61,61]],'补出中途示例点用于比较。若只有气体离开，总减少量等于离开气体的质量。');
  curves('chemistry.match-an-open-system-mass-graph-to-an-exit-interval','segments','稳定段和下降段分别在哪？',[[90,88,88],[66,61,61]],'第一段下降，第二段的两次读数相同。稳定只表示读数未再变化。');
  add('chemistry.hujiao-nine-upper-folio-72','gas-record','读数递增，增量也在增加吗？','同一侧三次记录依次为 3、9、15 mL。拖动高亮点逐段比较。',[R('序号',1,3,2)],v=>[
    graph([3,9,15],v,0,16)+rail(0,v,1,3),'当前为 '+[3,9,15][v-1]+' mL。'+(v>1?'比前一次多 6 mL。':'首项没有前项。'),
    '两段增量分别是 9−3＝6、15−9＝6，单位均为 mL。只有记录时间间隔相等时才能据此比较两段平均速率。']);
  const tubes=(a,z,m=42)=>r(2,j=>{
    const x=40+j*96,y=j?z:a,h=y/m*99;
    return panel(x,23,62,105)+b(x+4,124-h,54,h,j?orange:teal,3)+r(11,i=>l(x,124-i*9.8,x+(i%5?8:15),124-i*9.8,ink,1))+
      t(x+31,147,(j?'O₂ ':'H₂ ')+fmt(y),ink,14);
  });
  add('chemistry.hujiao-nine-upper-folio-59','volume-share','同温同压，怎样分配三个等份？','按已鉴别的两种气体总体积换算。每次拖动增加或减少三格，每格可记作 1 mL。',[R('合计格数',3,60,54,'格',3)],n=>[
    tubes(2*n/3,n/3)+labels(['合计 '+n+' 格','氢气 '+n*2/3+' 格','氧气 '+n/3+' 格'],281)+rail(0,n,3,60),
    '已知同温同压下氢气和氧气的体积比是 2∶1。','总体积除以 3 是氧气份额。氢气对应两份。体积比不表示两种气体质量的比值。']);
  add('chemistry.hujiao-nine-upper-folio-73','volume-gap','两栏相差的那一份在哪里？','记录中两种气体体积按 2∶1。拖动体积差，观察总量与每侧体积。单位为格。',[R('体积差',1,20,7,'格')],n=>[
    tubes(n*2,n,40)+l(33,124-99*n/40,203,124-99*n/40,ink,1.4,'4 3')+labels(['差值 '+n,'小份 '+n,'合计 '+n*3],279)+rail(0,n,1,20),
    '虚线表示较小的一份的上界。','大份减小份等于一份。较大体积为 '+2*n+' 格，两者合计为 '+3*n+' 格。']);
  add('chemistry.hujiao-nine-upper-folio-80','relative-error','按预计量计算偏差','同温同压，选择氢气记录，再拖动氧气实测值。虚线标示按 2∶1 换算的预计高度。',[C('氢气体积',['28 mL','40 mL'],1),R('氧气实测',10,24,18,' mL')],(k,n)=>{
    const h=k?40:28,m=h/2;
    return [tubes(h,n)+l(129,124-99*m/42,209,124-99*m/42,ink,2,'5 3')+labels(['单位 mL','预计 '+m,'实测 '+n],278)+rail(1,n,10,24),
      '氧气实测与预计相比，'+(n<m?'少 '+(m-n)+' mL。':n>m?'多 '+(n-m)+' mL。':'两者相同。'),'相对偏差＝(实测−预计)÷预计×100%＝'+sign(fmt((n-m)*100/m))+'%。负数表示偏低。'];
  });
  add('chemistry.evaluate-water-composition-by-pairing-decomposition-and-formation-evidence','two-gases','记录补到哪一步才能认定气体身份？','切换证据层级。图中仅表示教学档案的观察和鉴别信息。',[C('记录',['液滴','气体未鉴别','气体已鉴别'])],v=>[
    tag(56,77,v?'水':'外壁',blue,74)+arrow(106,77,62)+(v?r(2,i=>tag(258,47+i*60,v===2?['氢气','氧气'][i]:'气体 '+(i+1),v===2?jade:ochre,118)):
    d(248,75,26,sky,blue,2)+note(248,80,'液滴'))+rows(['液滴','未鉴别','已鉴别'],v),
    ['只记录液滴，身份和来源未知。','有两种记录，身份未确认。','水的分解产物身份已经核实。'][v],
    '组成推断要有明确起始物和经鉴别的产物。另一份形成记录也应确认输入是氢气和氧气且产物是水。']);
  add('chemistry.water-history-evidence','water-source','把分解和合成记录反向对照','切换两份历史记录，核对两端物质身份是否都已鉴别。图中每条线只表示组成关系。',[C('记录',['分解','合成']),C('气体身份',['未知','已鉴别'],1)],(k,v)=>{
    const gas=v?['氢气','氧气']:['气体甲','气体乙'];
    return [equation(k?gas:['水'],k?['水']:gas)+t(180,135,v?'两端身份明确':'气体身份待核',jade)+rows(['水的分解','水的形成'],k),
      v?'两份记录可从相反方向核对氢、氧两种元素。':'只知道两种气体，不知道分别是什么。',
      '分解档案由水追到氢气和氧气。形成档案由氢气和氧气追到唯一产物水。身份清楚且没有其他元素来源时，两份证据相互支持。'];
  });
  const boundary=(initial,into,out,inside=false)=>{
    const m=initial+into-out;
    return b(inside?15:89,15,inside?330:182,126,'#e1f3ee',11,jade,2)+
      t(180,45,'初始 '+initial+' g')+t(180,87,m+' g',ink,26)+t(180,118,'容器内',jade)+
      arrow(29,79,78,blue)+t(56,60,'进入 '+into,blue,13)+arrow(249,79,78,ochre)+t(304,60,'离开 '+out,ochre,13);
  };
  add('chemistry.conservation-open-system','system','跑出容器，还是跑出账本？','拖动逸出气体质量。绿色边界可改为连逸出气体一起统计，初始容器和样品 50 g。',[R('离开容器',0,10,3,' g'),C('称量范围',['仅容器与剩余物','加上逸出气体'])],(n,k)=>[
    boundary(50,0,n,k)+rail(0,n,0,10),'绿色边界内合计 '+(50-(k?0:n))+' g。','只称容器和剩余物时读数会减少。逸出气体也纳入同一完整体系后，'+(50-n)+'＋'+n+'＝50 g。']);
  add('chemistry.hujiao-nine-upper-folio-124','net-flow','进入和离开能互相抵消吗？','体系初始计入 80 g。拖动离开量，另调进入量，观察边界内最终读数。',[R('进入',0,8,5,' g'),R('离开',0,8,2,' g')],(a,z)=>[
    boundary(80,a,z)+rail(1,z,0,8),'净变化 '+sign(a-z)+' g。','末态＝初态＋进入−离开＝80＋'+a+'−'+z+'＝'+(80+a-z)+' g。']);
  add('chemistry.distinguish-mass-conservation-hypothesis-from-a-single-trial','prediction','把质量守恒写成可检查的读数','完整封闭模型起始总质量 55 g。调节末读数，比较与预测的差。此处先按给定整数记录核对。',[R('末读数',50,60,56,' g')],n=>[
    ledger([['起点',55],['预测',55],['末读数',n,n===55?jade:coral]],60)+rail(0,n,50,60),
    '记录与预测差 '+sign(n-55)+' g。',n===55?'本次读数支持预测。一次相符不能单独证明该规律在所有情形都成立。':'应核查边界、仪器和读数精度，不能直接把差值解释成质量产生或消失。']);
  add('chemistry.hujiao-nine-upper-folio-122','closed-total','总量固定，各栏怎么变？','初始三栏合计 55 g。甲减少 6 g，改变乙的增加量，让丙补足差额。',[R('乙增加',0,6,4,' g')],n=>[
    ledger([['甲减少',6],['乙增加',n],['丙增加',6-n]],6)+rail(0,n,0,6),'甲变化 −6 g，乙与丙合计增加 6 g。','丙增加 6−'+n+'＝'+(6-n)+' g。封闭体系的末态总量仍为 55 g。']);
  add('chemistry.hujiao-nine-upper-folio-123','tare','容器质量还是仪器偏差？','切换称样和标准物复核。改变每次都相同的示值偏差，观察三次重复能否排除误差。',[C('记录',['容器加样品','标准物']),R('固定偏差',-2,3,0,' g')],(k,v)=>{
    const n=k?100:152;
    return [pairs(3,i=>panel(-51,15,102,111)+t(0,42,'第 '+(i+1)+' 次')+tag(0,81,(n+v)+' g',ink,87))+rail(1,v,-2,3),
      k?'标准物为 100 g，三次示值相同。':'容器实际质量 100 g。读数含固定偏差。',
      k?'重复一致并不保证准确。本例固定偏差为 '+sign(v)+' g。':'先校正示值，再扣除容器。'+(n+v)+'−('+v+')−100＝52 g。'];
  });
  add('chemistry.test-mass-conservation-with-a-closed-boundary-and-the-balance-resolution','weigh-range','称量前后是否包含同一套物体？','初始整套封闭装置 150.0 g，其中容器 100 g，样品 50 g。选择末态称量范围和外壁附着量。分度 0.1 g。',[C('末态范围',['整套','只计样品']),R('外壁附着',0,1,.3,' g',.1)],(k,n)=>{
    const end=fmt(k?50:150+n,1);
    return [ledger([['起点整套',150],['末态读数',end],['原容器',100]],152)+rail(1,n,0,1),'读数差 '+sign(fmt(end-150,1))+' g。只计样品时外壁也不计入。','比较守恒要固定边界。外来水滴额外进入称量范围，须单独核对。小差值还要结合分度和不确定度判断。'];
  });
  add('chemistry.beijing-nine-upper-bj-rust','iron-gain','铁牌增重来自哪里？','假设没有脱落，只有外部物质转入。拖动增加量，核对 50.0 g 与末读数的差。',[R('外部转入',0,5,2.3,' g',.1)],v=>[
    boundary(50,v,0)+rail(0,v,0,5),'末读数 '+(50+v).toFixed(1)+' g，净增 '+v.toFixed(1)+' g。','增加部分来自原先未计入的外部物质。以 52.3 g 为例，增量为 52.3−50.0＝2.3 g。']);
  add('chemistry.hujiao-nine-upper-folio-185','iron-transfer','铁件变重，周围部分怎么变？','密闭模型中铁件 45 g，其他部分 15 g。只有其他部分向铁件转移质量。',[R('转移量',0,10,4,' g')],n=>[
    ledger([['铁件',45+n],['其他部分',15-n],['合计',60]],60)+rail(0,n,0,10),
    '铁件增重 '+n+' g，其他部分等量减少。','全体系仍为 60 g。铁件增重不能直接理解为整个系统增重。']);
  add('chemistry.beijing-nine-upper-oxide-mass','metal-oxygen','将氧化物拆成金属与氧两份','题设金属全部形成仅由该金属和氧组成的固体。切换记录，在总量条上划分氧的质量。',[C('档案',['单份 20 g','两份 54 g']),R('氧的质量',2,18,6,' g')],(k,v)=>{
    const m=k?54:20,x=(m-v)*304/m;
    return [b(28,49,x,46,blue,3)+b(28+x,49,304-x,46,orange,3)+grip(28+x,72,1,-304/m)+
      t(180,29,'固体总质量 '+m+' g')+t(180,128,'金属 '+(m-v)+' g　氧 '+v+' g')+rows(['1 份','2 份'],k),
      '每份原金属质量 '+fmt((m-v)/(k+1))+' g。',k?'两份总量先减去结合氧，再按等质量分成两份。若结合氧 14 g，则每份金属 20 g。':'原金属 14 g 若形成 20 g 氧化物，结合氧的质量为 20−14＝6 g。'];
  });
  add('chemistry.hujiao-nine-upper-folio-170','iron-split','追查账本外的铁','滑动副产物中的铁量，跟踪 100 吨铁的去向。另可查看全部回收的记录。',[C('状态',['全部进入产品','三栏追踪'],1),R('副产物含铁',0,9,6,' 吨')],(k,v)=>[
    ledger(k?[['输入',100],['成品',91],['副产物',v],['去向待查',9-v]]:[['输入',45],['成品',45]],k?100:45)+
      (k?rail(1,v,0,9):rows(['全部回收','三栏追踪'],k)),
    '所有数字均为铁元素质量，单位吨。',k?'待查铁量＝100−91−'+v+'＝'+(9-v)+' 吨。未登记不代表消失。':'若输入的铁 45 吨全部进入产品，则产品中的铁也是 45 吨。']);
  add('chemistry.trace-iron-from-ore-to-metal-and-account-for-non-iron-mass','ore-limit','矿石到金属，连续扣掉哪两层？','只核对质量账本。氧化铁占原料的一部分，其中铁占 70%，其他成分不含铁。',[R('矿石总量',40,160,80,' kg',10),R('氧化铁占比',10,100,50,'%',10)],(v,h)=>{
    const m=v*h/100;
    return [ledger([['矿石 kg',v],['氧化铁',m],['含铁上限',m*.7]],160)+rail(1,h,10,100),
      '理论铁量 '+fmt(m*.7)+' kg，不等于所得块体的全部质量。','上限＝矿石质量×氧化铁比例×70%。核对产量时也要取实际含铁量。如块体 60 kg 但含铁 48 kg，就用 48 与理论 56 kg 比较。'];
  });
  add('chemistry.beijing-nine-upper-bj-system','actual','投入的都参加反应了吗？','给定甲原有 18 g，拖动剩余量。可叠加乙减少 6 g 的记录，假设没有其他交换，只有丙增加。',[R('甲剩余',0,18,5,' g'),C('账目',['只看甲','乙也减少 6 g'])],(n,k)=>[
    ledger([['甲起始',18],['甲剩余',n],['甲参与',18-n],...(k?[['丙增加',24-n]]:[])],24)+rail(0,n,0,18),
    '甲参与质量＝18−'+n+'＝'+(18-n)+' g。',k?'封闭账本中丙增加量等于两项减少量之和，即 '+(24-n)+' g。':'起始质量减剩余质量才是实际参加的质量。']);
  add('chemistry.hujiao-nine-upper-folio-125','remainder','由产物倒推，还是由余量正推？','在唯一产物记录中切换两组已知条件。按克计，只追踪参与的部分。',[C('已知',['产物总量与甲消耗','投入量与甲剩余']),R('甲消耗或剩余',0,18,15,' g')],(k,v)=>[
    ledger(k?[['甲消耗',18-v],['乙消耗',12],['产物',30-v]]:[['产物',38],['甲消耗',v],['乙消耗',38-v]],38)+rail(1,v,0,18),
    k?'投入甲 18 g、乙 12 g，甲剩余 '+v+' g，乙用尽。':'甲耗 '+v+' g，乙用尽，总产物 38 g。',
    k?'产物合计＝(18−'+v+')＋12＝'+(30-v)+' g。':'乙耗量＝38−'+v+'＝'+(38-v)+' g。']);
  add('chemistry.recover-a-participating-mass-from-a-complete-reaction-ledger','two-products','两个产物都记入了吗？','完整档案只有 A、B 参与，C、D 生成。拖动生成的 D，比较所需的 B 与投入的 B。单位 g。',[C('档案',['A 耗 9，C 得 12','A 耗 12，C 得 18'],1),R('D 生成量',0,10,6,' g')],(k,v)=>{
    const a=k?12:9,c=k?18:12,z=c+v-a;
    return [ledger([['C 与 D',c+v],['A 消耗',a],['B 消耗',z],...(k?[['B 剩余',20-z]]:[])],30)+rail(1,v,0,10),
      '合计生成 '+(c+v)+' g。'+(k?'B 最初投入 20 g。':'B 足量。'),'B 实际参与量＝'+c+'＋'+v+'−'+a+'＝'+z+' g。不能把未参加的 B 算进产物。'];
  });

  // Set membership gives necessary conditions only. A missing input, or
  // several possible contributors, is kept distinct from a proven source.
  function sources(id,key,title,prompt,options,records){
    add(id,key,title,prompt,[C('输入清单',options)],k=>{
      const [names,elems,need,tip]=records[k],all=new Set(elems.flat()),missing=need.filter(a=>!all.has(a));
      const tokens=(set,x,y,target=false)=>set.map((s,i)=>orb(x+(i-(set.length-1)/2)*34,y,s,15,target&&!all.has(s)?'#ffb499':colors[s])).join('');
      return [panel(11,8,151,142)+panel(202,8,146,142,ivory)+arrow(168,80,26)+
        names.map((s,i)=>t(86,28+68*i,s,ink,13)+tokens(elems[i],86,50+68*i)).join('')+
        t(275,42,'目标元素清单')+tokens(need,275,78,true)+t(275,126,missing.length?'缺 '+missing.join('、'):'种类齐全',missing.length?coral:jade)+rows(options,k),
        '按种类查来源，图中不按原子个数配平。'+(missing.length?'尚缺 '+missing.join('、')+'。':'清单可提供这些元素。'),tip];
    });
  }
  sources('chemistry.beijing-nine-upper-bj-elements','missing-carbon','缺碳的模型能生成 CO₂ 吗？','封闭模型的目标物为 CO₂。给模型补一条含碳记录，观察结论的边界。',['只有氢、氧','补入碳'],[
    [['原料一','原料二'],[['H'],['O']],['C','O'],'封闭体系中找不到碳来源，不能生成含碳产物。'],
    [['原料一','原料二'],[['H','C'],['O']],['C','O'],'碳和氧都出现只是必要条件，不能据此确认生成了 CO₂。']]);
  sources('chemistry.beijing9-lower-atom-source','carbon-input','碳酸钠中的碳从哪里来？','目标为 Na₂CO₃。分别查看缺项清单和两个含碳来源的抽象清单。',['原表','双来源'],[
    [['NaCl','H₂O'],[['Na','Cl'],['H','O']],['Na','C','O'],'原料只含 Na、Cl、H、O，没有 C。'],
    [['甲','乙'],[['Na','C'],['C','O']],['Na','C','O'],'两个来源都列出碳，需要额外追踪证据才能区分贡献。']]);
  sources('chemistry.hujiao-nine-upper-folio-10','starch','沿着碳元素找淀粉原料','只核对组成元素。比较仅列水和同时列空气中二氧化碳的记录。',['只有水','水与 CO₂'],[
    [['水'],[['H','O']],['C','H','O'],'水不含碳，无法单独提供淀粉中的全部元素。'],
    [['水','空气中的 CO₂'],[['H','O'],['C','O']],['C','H','O'],'图中只有二氧化碳标出碳元素。光合作用简图中，二氧化碳指向植物的箭头表示空气中的碳进入植物。']]);
  sources('chemistry.hujiao-nine-upper-folio-149','carbon-file','新增的 CO₂ 与输入档案一致吗？','核对封闭体系档案，检查是否漏记含碳来源。第二张为补登后的假设记录。',['未列碳','补登含碳项'],[
    [['原表甲','原表乙'],[['O'],['H','O']],['C','O'],'若输入已列全，生成 CO₂ 与元素守恒冲突。应复核成分表、边界与产物鉴别。'],
    [['原表甲','补登乙'],[['O'],['C','H','O']],['C','O'],'补登后碳有可能来自乙，但仍需证据确认产物身份。']]);
  sources('chemistry.hujiao-nine-upper-folio-30','missing-element','把缺项从碳换成硫','换一组目标成分，找出与原料元素守恒相冲突的记录。',['目标含碳','目标含硫'],[
    [['甲','乙'],[['H'],['O']],['C','O'],'只有氢和氧时，不可能在封闭体系中新生成含碳物质。'],
    [['甲','乙'],[['C'],['O']],['S','O'],'硫没有来源。需先核查是否漏记原料、混入其他物质或误认产物。']]);
  const reverse=(id,key,title,choices,items)=>add(id,key,title,'输入只含待判样品甲和已知输入乙。从产物中挑出要追溯的元素，再检查乙能否提供这种元素。',[C('产物记录',choices)],k=>{
    const [target,other,elem,tip]=items[k];
    return [tag(78,48,'样品甲 ？',blue,121)+tag(78,116,other,other.includes('不含')?jade:ochre,121)+
      arrow(146,82,48)+panel(201,17,148,131)+t(275,46,target)+orb(275,88,elem,20)+note(275,135,'追踪 '+elem)+rows(choices,k),
      '目标元素为 '+elem+'，已知输入'+other+'。',tip];
  });
  reverse('chemistry.beijing-nine-upper-source-exclusion','external-oxygen','产物中的氧一定来自样品吗？',['查碳','查氧'],[
    ['CO₂','乙为纯氧','C','纯氧不能提供碳。在输入已列全时，样品甲必含碳。'],
    ['CO₂ 和水','乙为纯氧','O','纯氧本身可以提供氧，不能据此判断样品甲是否含氧。']]);
  reverse('chemistry.hujiao-nine-upper-folio-127','products-union','合并两份产物清单，反查必含元素',['查 CO₂','查水','合查氧'],[
    ['CO₂','乙为纯氧','C','二氧化碳需要碳，纯氧不含碳，甲必含碳。'],
    ['水','乙为纯氧','H','水需要氢，纯氧不含氢，甲必含氢。合并两份记录可确认甲含碳和氢。'],
    ['CO₂ 和水','乙为纯氧','O','纯氧可能贡献氧。仅凭这两种产物，不能确定甲必含氧。']]);
  reverse('chemistry.hujiao-nine-upper-folio-45','oxygen-only','换一张产物单，结论怎么变？',['生成 CO₂','生成水'],[
    ['CO₂','乙为纯氧','C','乙不含碳。只有甲和纯氧参与时，甲必含碳。'],
    ['水','乙为纯氧','O','水中的氧可由乙提供，无法推出甲含氧。若反查氢，则甲必须含氢。']]);
  reverse('chemistry.trace-an-element-to-only-possible-input-by-checking-other-sources','trace-m','乙有没有 M，会改变推论吗？',['乙不含 M','乙含 M'],[
    ['含 M 的产物','乙不含 M','M','其他输入都已排除，M 只能来自甲。'],
    ['含 M 的产物','乙含 M','M','乙也可能提供 M，现有记录不能确定甲有无 M。']]);
  add('chemistry.read-an-abstract-oxygen-bookkeeping-diagram-without-predicting-a-method','follow-oxygen','把氧的归属单独标出来','点选变化前后。只按题目追踪指定标签，圆框代表同组，不说明真实空间结构。',[C('追踪对象',['A 失氧','R 得氧']),C('记录',['前','后'])],(k,v)=>{
    const owner=k?v:1-v;
    return [panel(20,22,158,108,owner?mint:paper)+panel(191,22,148,108)+orb(63,78,k?'R':'A',20)+
      r(k?1:2,j=>orb(owner?126:266,k?78:54+j*47,'O',17))+
      t(180,151,owner?'氧与目标标签同组':'氧在另一栏',jade)+rows(['之前','之后'],v,1),
      k?'追踪一个 R 与一个 O。':'追踪原先与 A 同组的两个 O。',k?'图示 R 从单独列出变为与氧同组，支持 R 得氧。':'A 从与两个 O 同组变为单独列出，所以 A 失去两个氧。只判断画出的归属变化。'];
  });
  add('chemistry.trace-oxygen-transfer-between-labeled-particle-models','oxygen-shift','六个氧原子重新归到哪一栏？','拖动甲保留的氧原子数。甲最初有 6 个，乙最初没有，全部去向均已列出。',[R('留在甲的氧',0,6,2)],n=>[
    pairs(2,i=>panel(-76,18,152,123,i?ivory:mint)+t(0,43,(i?'乙得到 ':'甲留下 ')+(i?6-n:n))+
      r(i?6-n:n,j=>orb((j%3-1)*39,75+37*Math.floor(j/3),'O',15)))+rail(0,n,0,6),
    '两栏仍合计 6 个氧原子。','乙得到 6−'+n+'＝'+(6-n)+' 个氧原子。'+(n===6?'此时没有氧转移。':'甲失氧，乙得氧。')]);
  function matrices(id,key,title,prompt,names,cols,cells,why){
    add(id,key,title,prompt,[C('查看列',cols)],v=>{
      const h=119/names.length,w=217/cols.length,sum=cells.filter(row=>row.includes(cols[v])).length;
      return [cols.map((s,i)=>tap(0,i,b(119+w*i,6,w-4,145,v===i?ivory:paper,6,v===i?ochre:sky,1)+
        t(117+w*(i+.5),26,s,ink,14)+r(names.length,j=>d(117+w*(i+.5),32+(j+.5)*h,8,cells[j].includes(s)?jade:'#dde8e6')))).join('')+
        names.map((s,j)=>note(63,37+(j+.5)*h,s)).join('')+
        band(cols[v]+' 在 '+sum+' 项中出现'),
        '深色点表示该行列有此元素。'+(sum===names.length?'这一列为各行共有。':'这一列未覆盖所有行。'),why];
    });
  }
  matrices('chemistry.identify-common-elements-across-a-set-of-formulas','common','哪一列每一行都出现？','点选元素列，检查三张式卡是否全含该元素。',['H₂O','MgO','CO₂'],['H','Mg','C','O'],[['H','O'],['Mg','O'],['C','O']],'只有氧覆盖三行。反驳“都含某元素”只要找到一行缺项，比如 NaCl 不含 Ca。');
  matrices('chemistry.hujiao-nine-upper-folio-169','ore-map','从矿物主要成分筛出含铁条目','点选金属元素列，筛选三条矿区记录。再对照 FeS₂ 的金属元素。',['甲 Fe₂O₃','乙 Cu₂O','丙 Fe₃O₄'],['Fe','Cu','O'],[['Fe','O'],['Cu','O'],['Fe','O']],'Fe 表示铁。甲与丙的主要成分含铁，共两条。FeS₂ 的金属元素也是铁。');
  matrices('chemistry.protein-element-qualifiers','protein','有些样品含硫，等于全都含硫吗？','查找两份示例中共有的列，再点选 S。结论只限给出的两张卡片。',['样品甲','样品乙'],['C','H','O','N','S'],[['C','H','O','N'],['C','H','O','N','S']],'C、H、O、N 为这两张卡的共有元素。S 只出现在乙，不能推广到全部蛋白质。');
  matrices('chemistry.read-a-minerals-element-label-without-equating-mineral-and-pure-metal','ore-form','矿物标牌里的金属是单质吗？','点选主要成分的元素列，找出金属与氧同时出现的行。',['Fe₂O₃','Fe₃O₄','Al₂O₃'],['Fe','Al','O'],[['Fe','O'],['Fe','O'],['Al','O']],'前两种化合物含铁，第三种含铝。成分式说明金属以化合物组成元素的形式存在。');
  matrices('chemistry.beijing9-lower-film','coating','氧化层多出了哪种元素？','比较 Al 与 Al₂O₃，再查 CuO 和 Co。点选每一列区分大小写。',['Al','Al₂O₃','CuO','Co'],['Al','O','Cu','Co'],[['Al'],['Al','O'],['Cu','O'],['Co']],'Al₂O₃ 比铝单质多了氧元素。CuO 含铜和氧，Co 是钴的元素符号。');
  matrices('chemistry.beijing9-lower-output','product-lines','沿产品线追踪铁和氧','点选两路产品中出现的元素，检查能否把整个铁红的质量都当成铁。',['铜 Cu','铁红 Fe₂O₃'],['Cu','Fe','O'],[['Cu'],['Fe','O']],'铁红同时含铁、氧，产品总质量还包含氧的质量。');
  matrices('chemistry.beijing9-lower-fertilizer','nutrient-label','按品牌数还是元素数计？','选取 N、P、K 栏，核对两种只含氮的标签和一份氮钾标签。',['氮钾标签','甲牌氮','乙牌氮'],['N','P','K'],[['N','K'],['N'],['N']],'N 和 K 是两种主要营养元素。甲、乙两牌都只列 N，合并去重仍只有一种。');
  matrices('chemistry.separate-plant-nutrients-from-count-of-compounds','npk','按氮、磷、钾的种类查标签','按行审核。每一行只数列出的主要营养元素，不按提供这些元素的成分数分类。',['甲','乙','丙'],['N','P','K'],[['N','P'],['K'],['N']],'甲含氮和磷两种主要养分。乙、丙分别只有一种。两种含氮物质若都只提供氮，也只算一种。');

  add('chemistry.combine-unequal-rock-sample-masses-using-the-element-amounts','weighted','两块岩样的含氧率能直接平均吗？','甲为 100 g，含氧 40%。乙含氧 50%，拖动乙的总质量，对照简单平均值 45%。',[R('乙总质量',100,500,300,' g',50)],x=>{
    const y=40+x/2;
    return [ledger([['甲含氧',40],['乙含氧',x/2],['合计氧',y]],300)+rail(0,x,100,500),
      '合并后含氧 '+y+' g，总质量 '+(100+x)+' g。','先合并质量，再相除，得 '+fmt(y*100/(100+x))+'%。质量相同时才能直接平均两个百分数。缺少总质量便无法确定权重。'];
  });
  add('chemistry.hujiao-nine-upper-folio-107','equal-iron','用含铁量对齐两份不同样品','甲固定为 100 g、含铁 20%。乙的含铁率为 25%，拖动乙样品质量使两条含铁量等长。',[R('乙总质量',20,120,60,' g',5)],n=>[
    ledger([['甲铁量 g',20],['乙铁量 g',n/4]],30)+rail(0,n,20,120),
    '乙铁量减甲铁量为 '+sign(n/4-20)+' g。','甲中铁为 20 g。乙每克有 0.25 g 铁，故相同铁量需要 20÷0.25＝80 g 乙。']);
  add('chemistry.compare-equal-sample-masses-by-the-composition-mass-ratio','split-parts','同质量的两盒，X 各占几份？','每条代表一盒。深色是 X，浅色是 Y。两盒等质量，点选两份记录。',[C('记录',['每盒 20 g','每盒 30 g'])],v=>{
    const m=v?30:20,q=v?3:5;
    return [r(2,j=>{const z=j?5:q;return t(33,50+57*j,j?'乙':'甲')+r(z,i=>b(60+i*220/z,25+57*j,220/z-3,39,i<=j?jade:sky,3))+t(319,50+57*j,m*(1+j)/z+' g')})+
      note(180,144,'甲 1∶'+(q-1)+'　乙 2∶3')+rows(['20 g','30 g'],v),
      '每盒的总份数是 X 与 Y 两项之和。','甲中 X 为 '+m+'÷'+q+'＝'+m/q+' g，乙中 X 为 '+m+'×2÷5＝'+m*2/5+' g。'];
  });
  add('chemistry.compare-ore-percent-and-element-limit','ore-ceiling','矿石含铁率能超过纯成分吗？','其他成分均不含铁。改变目标矿物比例，比较整份矿石和矿物自身的含铁率。',[C('纯成分含铁率',['65%','70%']),R('矿物占比',0,100,80,'%',5)],(k,n)=>{
    const v=k?70:65;
    return [ledger([['矿物 %',v],['整样 %',v*n/100],...(k?[['报告 %',74,coral]]:[])],100)+rail(1,n,0,100),
      '整样含铁率为 '+v+'% × '+n+'% ＝ '+fmt(v*n/100)+'%。',k?'70% 是上限。报告 74% 与模型条件冲突，需要回查成分或测量记录。':'只要有不含铁杂质，整样比例就小于纯矿物的 65%。'];
  });
  add('chemistry.beijing9-lower-carrier','inside-iron','铁元素不能多于含铁成分','切换两份矿石记录。第一份按含铁率计算，第二份拖动填报值，观察与含铁成分质量的关系。',[C('档案',['80 g 样品','百克报告'],1),R('填报铁量',50,90,80,' g')],(k,v)=>[
    ledger(k?[['样品',100],['含铁成分',70],['填报铁量',v,v>70?coral:jade]]:[['样品',80],['铁元素',48]],100)+
    (k?rail(1,v,50,90):rows(['80 g 样品','百克报告'],k)),
    k?(v>70?'铁量超过含铁成分的质量。':'未超过成分总量，仍须核实具体含铁率。'):'样品含铁率 60%。',
    k?'若只有 70 g 含铁成分，铁本身质量不可能有 80 g。':'80×60%＝48 g。']);
  add('chemistry.body-element-chart','body-chart','百分图中的氧表示什么？','依次选中图里的氧、碳、氢三项，累计质量百分数。图中只表示题设元素组成。',[R('累计前几项',1,3,1)],n=>{
    const v=[61,23,10,6],sum=v.slice(0,n).reduce((a,z)=>a+z);
    return [r(4,i=>b(20+3.2*v.slice(0,i).reduce((a,z)=>a+z,0),34,v[i]*3.2,36,i<n?[blue,teal,ochre][i]:sky,1))+
      note(180,95,'氧 61%　碳 23%　氢 10%　其他 6%')+t(180,134,'已选 '+sum+'%',jade,18)+rail(0,n,1,3),
      '深色段的总占比为 '+sum+'%。','氧表示氧元素的质量占比，不能解读成氧气的质量占比。前三项合计约 94%。'];
  });
  add('chemistry.rebase-element-mass-fraction-after-accounting-for-water','water-deduct','扣掉水，分子和分母都要改','题设水中氧占 8/9。切换两份样本，拖动扣除的水量。仅作纸面组成核算。',[C('记录',['90 g 样本','60 g 样本']),R('扣除比例',0,100,100,'%',25)],(k,v)=>{
    const n=k?60:90,m=(k?36:54)*v/100,x=(k?38:57)-m*8/9;
    return [ledger([['余样',n-m],['余氧',x],...(k?[['碳',9],['氮',5]]:[])],n)+rail(1,v,0,100),
      '扣除水 '+m+' g 和其中的氧 '+fmt(m*8/9)+' g。剩余部分氧占 '+fmt(x/(n-m)*100)+'%。',
      k?'全部扣水后，余氧 38−32＝6 g，碳 9 g，氮 5 g。三者中碳占比最高。':'全部扣水后余样 36 g，余氧 57−48＝9 g，所以占 25%。'];
  });
  add('chemistry.check-a-reaction-output-upper-bound-against-both-input-ledgers','limiting-stock','两路库存谁先达到上限？','纸面模型中 A 与 B 同时参与，产物只有 C。调整 B 的库存，比较每路单独能支持的产量，单位 g。',[C('A、B、C 质量比',['3∶2∶5','2∶4∶6']),R('B 库存',2,20,8,' g')],(k,v)=>{
    const a=30,z=v*(k?1.5:2.5);
    return [ledger([['A 支持',a],['B 支持',z],['实际上限',Math.min(a,z)]],50)+rail(1,v,2,20),
      'A 有 '+(k?10:18)+' g，B 有 '+v+' g。'+(a===z?'两路恰好配套。':a<z?'受 A 限制。':'受 B 限制。'),
      '两路必须同时满足，取两值中较小者。'+(k?'目标 24 g C 要用 8 g A、16 g B。':'若 B 只有 8 g，最多得到 8×5÷2＝20 g C。')];
  });
  add('chemistry.check-whether-reacted-mass-ledger-rows-share-one-equation-scale','factor-check','各栏真是按同一倍数扩大吗？','基准质量为 A 4、B 6、C 10。分别将记录除以对应基准值，看三条长度能否对齐。',[C('记录',['6、9、15','8、10、18','12、16、30'])],k=>{
    const a=[[6,9,15],[8,10,18],[12,16,30]][k],m=[4,6,10];
    return [ledger(a.map((v,i)=>['ABC'[i]+' ÷ '+m[i],v/m[i]]),3)+rows(['甲','乙','丙'],k),
      '条形长度是对应基准的倍数。',[ '三栏都是 1.5 倍，符合 4∶6∶10。','8＋10＝18 虽然总量对上了，各栏倍数并不相等。','A 与 C 都是 3 倍，B 应为 18 g，需核查记录中的 16 g。'][k]];
  });
  add('chemistry.hujiao-nine-upper-folio-166','limestone','把两批矿石中的目标成分相加','纸面记录以吨计。选单批或两批，再修改末批的目标成分占比。',[C('档案',['单批 40 吨','两批各 20 吨']),R('末批占比',60,100,90,'%',5)],(k,v)=>{
    const n=(k?20:40)*v/100;
    return [ledger(k?[['首批成分',16],['末批成分',n],['成分合计',16+n]]:[['总量',40],['目标成分',n],['其他',40-n]],40)+rail(1,v,60,100),
      '目标成分是碳酸钙。'+(k?'首批含量 80%。':'单批总量为 40 吨。'),k?'合计＝20×80%＋20×'+v+'%＝'+(16+n)+' 吨。':'40×'+v+'%＝'+n+' 吨。'];
  });
  add('chemistry.hujiao-nine-upper-folio-172','iron-pair','不同含铁率的两份矿样','按给出的样品总量和含铁率分别核算，再合并铁量。单位 g。',[C('档案',['200 g 单份','100 g 与 80 g'],1),R('末份含铁率',25,90,75,'%',5)],(k,v)=>{
    const z=(k?80:200)*v/100;
    return [ledger(k?[['甲铁量',60],['乙铁量',z],['铁合计',60+z]]:[['整样',200],['铁量',z]],200)+rail(1,v,25,90),
      k?'甲的含铁率固定为 60%。':'只看单份样本。',k?'总铁量＝100×60%＋80×'+v+'%＝'+(60+z)+' g。':'200×'+v+'%＝'+z+' g。'];
  });
  add('chemistry.beijing9-lower-trace','magnesium-sources','沿两条线索合并镁元素','在两份虚拟来源记录中按 Mg 对齐。只改变矿物记录里的镁质量，按克计。',[R('矿物中镁',2,16,8,' g')],v=>[
    ledger([['海水 Mg',12],['矿物 Mg',v],['合计 Mg',12+v]],28)+rail(0,v,2,16),
    '两处都记录了镁元素。','合计镁质量＝12＋'+v+'＝'+(12+v)+' g。共同元素并不意味着两种来源的化合物相同。']);

  return labs;
})();
