// Offline chemistry studio. All quantities belong to the local diagram. The
// three initial record fields are the source ID, title and concept note.
// No live sensors, circuits or lab equipment are required.
const chemistry863Labs=(()=>{
  const {labs,lab,range:R,choose:C,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,ivory,paper,
    rect,dot,line,path,txt,place,repeat,pill,tap,drag,grip,chip,tree,person,label}=projectLabKit('chem-863');
  const ocean='#135775',sea='#7ec7dd',wash='#e6f6f9',forest='#186353',leaf='#79bd89',lime='#d7e8a3',clay='#ba663e',earth='#834227',
    plum='#665688',rose='#a73553',peach='#ffe2cc',night='#123448',sand='#f6d896',fog='#cee1e3',slate='#527281',snow='#f5f9f8';
  const PI=Math.PI,sin=a=>Math.sin(a*PI/180),cos=a=>Math.cos(a*PI/180),fmt=(v,d=2)=>+v.toFixed(d);
  const oval=(x,y,a,b,c,s='none',w=1)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="'+c+'" stroke="'+s+'" stroke-width="'+w+'"/>';
  const fade=(opacity,a)=>'<g opacity="'+opacity+'">'+a+'</g>';
  const words=(x,y,t,w=320,c=ink,size=15)=>txt(x,y,t,c,Math.min(size,w/String(t).length));
  const tag=(x,y,t,w=98,bg=paper,c=ink)=>rect(x-w/2,y-14,w,28,bg,8)+words(x,y+5,t,w-9,c);
  const arrow=(x,y,u,v,c=ocean,w=2)=>line(x,y,u,v,c,w)+place(u,v,path('M1 0L-9 -5V5Z',c),1,Math.atan2(v-y,u-x)*180/PI);
  const track=(i,n,max,x=29,y=178,w=302)=>line(x,y,x+w,y,fog,6)+line(x,y,x+w*n/max,y,ocean,6)+grip(x+w*n/max,y,i,w/max);
  const split=(a,b)=>rect(0,0,360,200,fog,0)+rect(5,5,172,190,snow,11)+rect(183,5,172,190,snow,11)+tag(91,24,a,160,wash,ocean)+tag(269,24,b,160,mint,forest);
  const board=(c=snow)=>rect(0,0,360,200,c,0);
  const head=(t,c=snow)=>board(c)+tag(180,20,t,302,ocean,paper);
  const choose=(labels,k,i,y=178)=>repeat(labels.length,j=>{const w=343/labels.length;return tap(i,j,tag(8.5+(j+.5)*w,y,labels[j],w-6,k===j?ocean:paper,k===j?paper:ink))});
  const pin=(x,y,c=rose)=>dot(x,y,9,paper)+dot(x,y,6,c);
  const panel=(x,y,w,h,c=paper)=>rect(x+1,y+2,w,h,fog,7)+rect(x,y,w,h,c,7,'#b7d4d8',1);
  const frame=(x,y,w,h,dx,dy,c='#b8d8dd')=>repeat(dx+1,i=>line(x+i*w/dx,y,x+i*w/dx,y+h,c,1))+repeat(dy+1,i=>line(x,y+i*h/dy,x+w,y+i*h/dy,c,1));
  const sun=(x,y,s=1)=>place(x,y,dot(0,0,14,gold,orange,1)+repeat(12,i=>place(0,0,line(0,-19,0,-24,ochre,2),1,i*30)),s);
  const cloud=(x,y,s=1,c=paper)=>place(x,y,dot(-19,0,12,c)+dot(1,-8,17,c)+dot(23,0,12,c)+rect(-20,0,43,12,c),s);
  const house=(x,y,s=1,c=clay)=>place(x,y,rect(-13,-17,26,18,ivory,1,slate,1)+path('M-17 -17L0 -31L17 -17Z',c)+rect(-5,-11,9,12,ocean,1),s);
  const peak=(x,y,s=1,c=slate)=>place(x,y,path('M-55 0L-7 -58L4 -68L54 0Z',c)+path('M-20 -42L4 -68L24 -41L10 -49L5 -42L-7 -50Z',snow),s);
  const register=(table,models)=>{
    for(const [slug,title,note,kind,...args] of table){
      const id='chemistry.'+slug, [prompt,controls,draw,check='核对化学依据']=models[kind](...args);
      if(labs[id])throw Error('Duplicate chemistry activity '+slug);
      lab(id,title,'chem-863-'+kind+'-'+slug,'互动模型。'+prompt,controls,check,(state,show)=>{
        const [art,readout,explain='']=draw(state,show);
        return [art,readout,explain+note];
      });
    }
  };

  const G=10,abs=Math.abs,round=(x,d=3)=>Number(x.toFixed(d)),clamp=(x,min,max)=>Math.max(min,Math.min(x,max));
  const sum=a=>a.reduce((s,v)=>s+v,0),ids=n=>Array.from({length:n},(_,i)=>i),rad=a=>a*PI/180;
  const green='#137856',violet='#4f4b9c',lilac='#e7e5fd',scarlet='#bf3d34',navy='#112f47',ice='#e9f7fb';
  const vector=(x,y,a,b,c=rose,w=3)=>Math.hypot(a,b)<.001?dot(x,y,w,c):arrow(x,y,x+a,y+b,c,w);
  const arrows=(x,y,u,v,c=ocean)=>arrow(x,y,u,v,c)+arrow(u,v,x,y,c);
  const deck=(y=140,x=17,w=326)=>line(x,y,x+w,y,slate,3)+repeat(Math.floor(w/14),i=>line(x+9+i*14,y+1,x+3+i*14,y+6,slate,1));
  const bar=(x,y,w,a,b,c=teal,d=gold,h=18)=>rect(x,y,w,h,d,4)+rect(x,y,w*a/b,h,c,4);
  const cup=(x,y,w,h,f=sea)=>line(x-w/2,y-98,x-w/2,y,slate,2)+line(x+w/2,y-98,x+w/2,y,slate,2)+line(x-w/2,y,x+w/2,y,slate,2)+rect(x-w/2+2,y-h,w-4,h-2,f,2);
  const grains=(x,y,n,c=clay)=>repeat(n,j=>rect(x+(j%7)*10-35,y-8-8*Math.floor(j/7),7,7,c,1));

  // Recompute the material ledger after every change. Distinguish totals,
  // per-unit flux and retained components, including a zero left over.
  const pair=(name,a,b,u,op='sum',p='甲',q='乙',k=0)=>['按'+name+'读两份记录。拖动条带的读数，切换统计边界或比较对象。均为纸面练习数据。',[R(p,0,a*2,a,u),R(q,0,b*2,b,u),C('突出显示',[p,q],k)],([m,n,t])=>{
    const z=[m,n],s=m+n,d=(m-n)*(t?-1:1),M=Math.max(1,m,n);
    return [head(name+' · '+u)+repeat(2,i=>words(54,71+i*60,[p,q][i],82)+bar(101,55+i*60,183,z[i],M,i===t?teal:slate,fog)+words(314,71+i*60,z[i],54))+track(t,z[t],2*(t?b:a)),
      '选中'+[p,q][t]+' '+z[t]+' '+u+'。'+(op==='net'?'按'+p+'减'+q+'，净变化 '+(m-n)+' '+u+'。':op==='sum'?'合计 '+s+' '+u+'。'+(s?'所选部分占 '+round(z[t]*100/s,2)+'%。':'总数为零，比例无定义。'):'选中项与另一项相差 '+abs(d)+' '+u+'。'+(d>0?'所选较高。':d<0?'所选较低。':'两项相等。'))];
  }];
  const unit=(name,x,a,u,y,b,v,o,unit,k=0,scale=1,step=1)=>['换算'+name+'。移动两项数值，切换显示原始量与结果。先认清单位，图中条长仅表示各自的量程。',[R(x,step,a*2,a,u,step),R(y,1,b*2,b,v),C('标注',['原量','计算值'],k)],([m,n,h])=>{
    const z=round(m*(o==='/'?1/n:n)*scale,4),f=m+' '+u+(o==='/'?' ÷ ':' × ')+n+' '+v;
    return [head(name)+(h?tag(180,97,z+' '+unit,270,mint):tag(180,97,f,307,wash))+bar(28,53,304,m,2*a,teal,fog)+bar(28,125,304,n,2*b,orange,fog)+track(0,m-step,2*a-step),
      f+(scale!==1?'，单位换算系数 '+scale:'')+'，结果约 '+z+' '+unit+'。'];
  }];
  const shareBar=(name,whole,part,u,sub,base='总量')=>['重新分配'+name+'的份额。总量和比例可独立改变，蓝绿色表示'+sub+'。',[R(base,1,whole*2,whole,u),R(sub+'占比',0,100,part,'%',Number.isInteger(part)?1:.01)],([n,f])=>[
    head(name+' · '+base+' '+n+u)+repeat(100,j=>{const x=39+28.5*(j%10),y=46+11*Math.floor(j/10);return rect(x,y,25,8,fog,2)+rect(x,y,25*clamp(f-j,0,1),8,teal,1)})+track(1,f,100),
    sub+'为 '+round(n*f/100,4)+' '+u+'，其余 '+round(n*(100-f)/100,4)+' '+u+'，占 '+round(100-f)+'%。']];
  const splitFlow=(name,t,s,u,p,q)=>['追踪'+name+'。此处限定两条去向，拖动分流量，再尝试补记其他损失，核对是否守恒。',[R(p,0,t,s,u),R('附加损失',0,10,0,u)],([a,d])=>{
    const n=t-a-d;
    return [head(name+' · 输入 '+t+u)+tag(58,102,t+u,93,mint)+repeat(2,i=>vector(106,102,73,i?35:-35,i?teal:blue,1+10*(i?Math.max(0,n):a)/t)+tag(260,102+(i?35:-35),[p,q][i]+' '+[a,n][i],141,i?mint:wash))+track(0,a,t),
      '扣除损失 '+d+u+'，'+(n>=0?q+' '+n+u+'。两路合计 '+(a+n)+u+'。':'已多记 '+(-n)+u+'，不能出现负流量。')];
  }];
  const recover=(name,t,a,b,solid=0)=>['把'+name+'的干物总量、目标成分和夹带量分栏。两项百分数必须使用各自分母。',[R('所得目标成分',0,t,a,'g'),R('夹带量',0,15,b,'g'),C('分母',['原料基准','所得混合物'],1)],([x,y,k])=>{
    const g=x+y,m=Math.max(t,g);
    return [head(name+' · g')+bar(28,54,304,t,m,slate,fog,23)+bar(28,98,304,g,m,orange,fog,23)+rect(28,98,304*x/m,23,teal,3)+words(180,148,k?'目标 '+x+' / 混合物 '+g:'原料基准 '+t)+track(0,x,t),
      (solid?'固体收得比例 '+round(100*g/t,2):'目标回收率 '+round(100*x/t,2))+'%。'+(g?'所得纯度 '+round(100*x/g,2)+'%。':'没有所得物，纯度未定义。')+(solid&&g>t?'若无额外来源，须复核超量记录。':'')];
  }];
  const marked=(f,d)=>['查看凹液面最低点对应的刻线。拖动改变液面高度，再调整相邻大刻度间的等分数。',[R('读数',10,20,f,'mL'),C('等分数',['5 格','10 格'],d)],([n,k])=>{
    const y=153-(n-10)*10,m=k?10:5;
    return [head('10 至 20 mL · '+m+' 格')+path('M110 40V159H202V40','none',slate,3)+path('M112 '+(y-7)+'Q156 '+(y+7)+' 200 '+(y-7)+'V157H112Z',sea)+repeat(m+1,i=>line(202,153-i*100/m,218,153-i*100/m,ink,2)+words(245,157-i*100/m,i===0||i===m?10+i*10/m:'',36))+line(62,y,202,y,rose,2,'5 4')+pin(156,y)+track(0,n-10,10),
      '分度值 '+10/m+' mL。液面最低处在 '+n+' mL'+(!k&&n%2?' 附近，需在两刻线间估读。':' 刻线。')];
  }];
  const conversions=(u,v,r,t,k,step=1)=>['用单位尺对齐同一个量的不同写法。移动数值或逆向查看换算。',[R('原量',0,t*2,t,u,step),C('读法',['正向','逆向'],k)],([a,j])=>[
    head('1 '+u+' = '+r+' '+v)+tag(88,97,a+' '+u,154,wash)+tag(272,97,round(a*r,5)+' '+v,154,mint)+vector(j?197:163,97,j?-34:34,0)+bar(28,139,304,a,t*2,teal,fog)+track(0,a,t*2),
    j?round(a*r,5)+' ÷ '+r+' = '+a+' '+u:a+' × '+r+' = '+round(a*r,5)+' '+v]];
  register([
    ["select-a-liquid-volume-measurement-by-meniscus-range-and-resolution","按液面、量程和分度读取液体体积","常见透明水溶液在量筒中形成凹液面，读数时把量筒放稳，视线与凹液面最低处平齐。比较量具要同时考虑量程和最小分度。某量具能装下液体，并不说明它能分辨所需的微小变化。",'marked',14,1],
    ["hujiao-nine-upper-folio-200","按量筒图的最小分度读数","附录图示把液体量取与其他任务分别展示。",'marked',16,0],
    ["compare-length-scales-after-converting-micrometers-and-nanometers","把微米与纳米统一单位后再比较长度","纳米栏目通过头发直径与纳米单位对照建立尺度感，没有让学生只凭不带单位的数字判断大小。比较两种薄膜的阻隔性能，要先排除厚度、面积和测试条件不同造成的影响。",'conversions','μm','nm',1000,.045,0,.001],
    ["beijing-nine-upper-demand-units","按统一单位核读设备资料中的流量","材料给出的体积单位可能为升或毫升。读设备资料表时，还要确认时间单位是否一致。体积流量必须同时比较体积和时间单位。判断材料差异时还要核对进入的气体组成和样品质量。",'conversions','L/min','mL/min',1000,.75,0,.05],
    ["beijing9-lower-benefit","按同一回收量比较资源节约数据","废弃物回收效益表给出减排和节约资源等不同指标。",'conversions','kg','t',.001,500,1,10],
    ["beijing9-lower-same-name","对照物性表分辨同名栏目中的单位","章后练习把不同物质的状态、温度与酸碱性横向比较。",'pair','同种盐的物性',801,1413,'℃','delta','熔点','沸点',1],
    ["hujiao-nine-upper-folio-66","在区域用水表中分别汇总水量","水资源利用材料引导比较生活和生产用水。",'pair','同地用水',32,18,'万m³','sum','农业','工业'],
    ["explain-carbon-neutrality-with-a-bounded-balance-of-emissions-and-removals","用同口径排放和移除辨别低碳、净零与统计边界","讨论碳中和，首先明确包括的活动、时期及核算单位，再比较温室气体排放和经核实的移除。总排放减少是低碳行动的一个结果，净零要求所定义的净额达到零。同一移除量不能在同一核算中重复认领。",'pair','年度净排放',9,6,'t CO₂e','net','排放','移除'],
    ["close-an-atmospheric-carbon-ledger-at-a-declared-boundary","只计穿过大气边界的碳流并统一质量口径","循环图的箭头表示碳从一个库到另一个库。净变化只合计穿过指定边界的流量，同一时间段的数据先统一为同一质量口径。",'pair','跨越大气边界',18,12,'吨碳','net','流入','移出'],
    ["hujiao-nine-upper-folio-156","从碳循环箭头核对净交换量","自然界碳循环图说明不同环境之间双向交换。",'pair','海洋碳交换',9,12,'吨碳','net','吸收','释放',1],
    ["hujiao-nine-upper-folio-155","分开登记二氧化碳的产生与消耗","碳循环表将有关过程分为产生途径和消耗途径。",'pair','大气 CO₂',23,15,'份','net','产生','消耗'],
    ["beijing-nine-upper-bj-cement","分清原料转化排放和能源相关排放","水泥生产排放可来自原料中的碳酸盐发生化学变化，也可来自生产用能。统计时要分别标明来源。",'pair','生产排放源',6,3,'吨','sum','原料','能源'],
    ["hujiao-nine-upper-folio-43","追踪氧气进出大气的方向","氧气循环图并列呼吸作用和光合作用。",'pair','大气氧气收支',90,85,'份','net','放出','消耗'],
    ["trace-carbon-and-oxygen-through-photosynthesis-respiration-and-combustion","沿光合作用、呼吸和燃烧追踪碳与氧在不同形态间转移","绿色植物光合作用可将二氧化碳中的碳用于形成有机物，并释放氧气。呼吸利用有机物并可释放二氧化碳，常见完全燃烧也把含碳物中的部分或全部碳转为二氧化碳。看循环图要追踪具体物流，净变化来自各方向通量的差。",'pair','大气碳收支',7,10,'份','net','呼吸燃烧','光合吸收',1],
    ["distinguish-total-plastic-discard-from-unaccounted-subset-after-collection","把废弃总量和已收集量放回同一张材料台账","回收段把塑料使用、进入废物以及回收利用区分为不同环节，讨论减少废弃与回收的不同作用。",'splitFlow','废弃塑料',18,12,'kg','已收集','未收集'],
    ["read-a-material-life-cycle-diagram-with-recovered-stream-and-final-residue-separately","沿产品循环图分别记再用材料和最终处置量","循环流程图说明资源、产品和废弃物之间有回流路径，但箭头本身不提供回流比例。有记录才能把已收集、已回到生产的合格材料、未回流的材料分别标记。",'splitFlow','材料返回量',50,35,'kg','回收再用','最终处置'],
    ["hujiao-nine-upper-folio-51","依据分流记录追踪氧气总量","工业分离资料提示比较不同气流的组成。",'splitFlow','氧气去向',20,13,'份','甲路','乙路'],
    ["compare-source-prevention-and-end-treatment-with-a-chemical-material-balance","用物料衡算比较污染源头减量和末端治理","绿色化学关注设计阶段减少危险物质的使用和产生。末端治理也可降低排放，但过程可能形成新的固体或废水。按相同有效产品量记原料、产品和多类废物流，才能比较源头与排放的数据。",'splitFlow','每批副产物',24,20,'份','末端捕集','剩余排放'],
    ["hujiao-nine-upper-folio-192","统一废金属调查中的统计单位","实践活动引导对生活中的金属废弃物做调查。",'pair','件数比较',30,20,'件','sum','铝罐','铁盒'],
    ["beijing-nine-upper-bj-evidence","分开记录温度变化与热量流向的推断","反应记录中的温度读数属于事实，对体系吸热还是放热的判断则要结合对照和环境条件。",'pair','温度读数',21,26,'℃','delta','初温','末温',1],
    ["beijing9-lower-alloy-point","按熔点数据辨别合金的性质变化","金属和合金的熔点表可与合金组成说明对读。",'pair','熔点示例',660,580,'℃','delta','纯金属','合金'],
    ["compare-mineral-resource-options-with-stock-flow-and-recovery-records","用储量、年产量和实际回收量分别解释金属资源保护","储量按指定日期和口径记录存量，产量按期间记录实际开采。回收到且达到使用规格的金属才可作为可用原料。为材料选择用途时，要分别核对数量和性能证据。",'pair','年内流量',65,12,'吨','sum','开采','再生'],
    ["distinguish-returning-streams-from-external-inputs-at-a-process-boundary","在流程图上分清返回物流和厂外新投入","第26页第8题流程图从不同箭头表示厂外进料和装置内相互送回的物流。题组只判断虚构流程的箭头和边界，不给工艺参数。",'pair','入口物料',54,19,'份','sum','新投入','循环返回'],
    ["iodine-basis-interval","按“以碘计”换算一包食盐中的元素质量范围","示例标签把含量写成每千克食盐含多少毫克碘。折算另一份量时，质量区间的两个端点都随食盐质量变化，计量对象仍是碘元素。",'unit','食盐碘含量端点','食盐',500,'g','以碘计',18,'mg/kg','*','mg',1,.001],
    ["convert-mineral-label-figures-between-compound-and-element","按瓶装体积和标签计量对象核算指定元素质量","本页新增矿泉水与元素来源的判断，并有根据成分计算元素质量的任务。用标签时要分清标示的是元素还是整个化合物。",'unit','整瓶镁含量','体积',250,'mL','镁含量',16,'mg/L','*','mg',0,.001],
    ["hujiao-nine-upper-folio-77","用单位时间处理量检查效率结论","效率调查表将问题假设与测量证据对应。",'unit','平均处理速率','总量',240,'mL','时间',4,'min','/','mL/min'],
    ["hujiao-nine-upper-folio-117","区分等量放热比较与总量比较","资料讨论不同情况下的放热量与反应表现。",'unit','单位质量放热','热量',500,'kJ','质量',10,'g','/','kJ/g'],
    ["beijing-nine-upper-bj-footprint","根据食物质量折算同口径的碳足迹","按每千克食物给出的碳足迹估算一份食物的排放，要将食用质量换成千克，并看清表格包括了哪些环节。",'unit','食物碳足迹','食物',250,'g','排放系数',4,'kg CO₂e/kg','*','kg CO₂e',0,.001],
    ["beijing-nine-upper-bj-travel","用相同出行任务比较低碳方案","出行方案要先说明人数和距离，再比较完成同一任务时的总排放，不能用整车排放直接代替人均排放。",'unit','平均分摊','全车排放',12,'kg','乘员',40,'人','/','kg/人'],
    ["hujiao-nine-upper-folio-159","比较相同出行任务的排放估算","低碳生活建议需要结合行动量和排放记录。",'unit','出行总排放','每人次',2,'kg/人次','人次',12,'人次','*','kg'],
    ["derive-a-total-water-comparison-from-per-person-values-and-population","补齐人口后再从人均水量判断总量","第83页图4-2画出各地区人均水资源量，图注还区分有数据的地区与资料暂缺的地区。",'unit','地区水量','人口',5,'千人','人均量',30,'m³/人','*','万m³',1,.1],
    ["normalize-dissolved-gas-volume-to-one-water-volume-under-matching-reporting-conditions","按一致条件把气体体积换成每单位水体积的溶解读数","气体溶解度的纸面记录要注明温度、气体压强和饱和状态。溶解气体体积用统一的计量条件表达，再除以水的体积，避免把水量或气体记法的不同误判为溶解度变化。",'unit','同温同压记录','溶解气体体积',90,'mL','水体积',60,'mL','/','mL/mL'],
    ["check-the-denominators-of-ocean-surface-coverage-and-earth-water-storage","分别核对海洋覆盖率和海水储量份额的分母","海洋面积占比以地球表面积为整体。水储量图中的海水、陆地咸水和淡水占比以地球总水储量为整体。分母和单位决定能否求差或合并。",'shareBar','水储量构成',100,96.53,'份','海水','总储量'],
    ["beijing9-lower-ocean-area","区分海洋面积占比与海水组成","概览数据用地球表面积说明海洋规模，须保留统计基准。",'shareBar','地表面积构成',100,71,'份','海洋','地表面积'],
    ["hujiao-nine-upper-folio-136","用份额和总量审视家庭能源变迁","调查任务比较家庭燃料结构随时间的变化。",'shareBar','家庭能源',80,25,'单位','某类能源'],
    ["energy-capacity-vs-output","区分能源装机比重与实际发电量占比","本页用装机比重介绍非化石能源的发展。装机说明设备的额定功率规模，比较一段时间的发电量还要查实际运行数据。",'shareBar','装机结构',100,40,'MW','某类电源','装机总量'],
    ["beijing-nine-upper-bj-clean","区分场馆使用的电和电能来源","场馆使用相同的电器，供电来源可能不同，需根据同一时期各类电源的供电量判断构成。",'shareBar','场馆月用电',90,60,'万度','风光合计'],
    ["beijing9-lower-label-unit","根据标签单位区分质量与体积口径","生活标签上的百分数有不同定义，须辨认所用的量。",'shareBar','按体积计',200,35,'mL','成分','总体积'],
    ["hujiao-nine-upper-folio-148","依据气体组成图比较二氧化碳含量","练习用不同气体的体积组成信息解释含量差异。",'shareBar','气体组成',100,4,'L','CO₂','气体总体积'],
    ["hujiao-nine-upper-folio-180","核对合金成分中的含量下限","不锈钢资料以铬含量说明成分范围。",'shareBar','合金质量',200,65,'g','铜'],
    ["compare-mineral-content-records-with-unit-and-denominator-aligned","把含量比例和主要成分式分开读","页首比较地壳中几类金属元素的质量分数，随后把常见矿物和其主要成分式并列展示。",'shareBar','样品的组成',120,80,'g','主成分'],
    ["evaluate-metal-recovery-with-stream-purity-yield-and-contamination","由物质流向、纯度和回收率评价校园回收方案","分类回收要同时关注进来的目标材料有多少、最终收回多少、回收物流中混入多少。纯度是回收流中目标材料的份额，回收率是原有目标材料有多少被回收。投放分类和后续去向还应与当地可执行的流程核对。",'recover','目标金属',40,30,5],
    ["distinguish-a-solid-recovery-ratio-from-the-purity-of-the-recovered-solid","分开核算固相回收比例和所得固体纯度","续表询问固体回收的产率和所得物质是否纯净，并进一步说明还可能有可溶组分。",'recover','固体回收',50,24,6,1],
    ["beijing9-lower-purity","核对粗盐记录中的杂质和产品纯度","粗盐资料区分难溶杂质与其他易溶成分，不能凭澄清判断纯度。",'recover','所得盐样',20,15,2],
    ["trace-salt-and-insoluble-matter-through-dissolving-filtering-and-recovery","沿粗盐初步提纯记录追踪盐、难溶物与损失","粗盐中难溶杂质的去除可分成盐进入水相、难溶颗粒被截留和从滤液回收盐的阶段。记录每阶段物料，就能判断残渣、母液、产品和损失。过滤没有专门去除各种已溶杂质。",'recover','盐与夹带物',18,13,1],
    ["use-a-consistent-dry-mass-basis-before-comparing-two-salt-recovery-yields","先统一干物质称量口径再比较表观产率","按给定约定计算固体产率时，出料质量须按同一干物质口径比较。带入额外水的称量会抬高表观数值，称量相符也不能单独证明成分纯度。",'recover','干物与夹带水',20,12,2],
    ["audit-a-sodium-chloride-solution-preparation-by-weighing-transfer-and-label-records","核查氯化钠溶液配制时的称量、转移和配制误差","配制指定质量分数的氯化钠水溶液，记录目标总质量、氯化钠和水各自的量，以及实际转移有无损失。盐少转移或额外加水会使比例下降。溶解完全后移走一份均匀溶液，一般不改变剩余部分的比例。",'recover','转入的溶质',10,9,0]
  ],{marked,conversions,pair,splitFlow,unit,shareBar,recover});
  // Independent documentary channels. A statement is retrievable only when
  // its own source is open. The third row asks for a feature in neither file.
  const archive=(name,sa,a,sb,b,other,start=0)=>['重建'+name+'档案。点击左右来源开关，观察下方三条记录能否追溯。再逐条切换查询，找出即使资料齐全也无法核对的内容。',[C(sa,['收起','查阅'],start===1?0:1),C(sb,['收起','查阅'],start===1?1:0),C('查证',[a,b,other],start)],([i,j,k])=>{
    const open=[i,j,0],titles=[sa,sb],facts=[a,b,other];
    return [head(name+' · 来源 '+(i+j)+' / 2')+repeat(2,n=>tap(n,1-open[n],tag(95+170*n,58,titles[n]+(open[n]?' ✓':' ＋'),155,open[n]?mint:fog)))+repeat(3,n=>{
      const x=62+n*118;
      return line(n===1?265:95,73,x,126,n===2?fog:open[n]?teal:fog,n===k?4:2,n===2?'4 4':'')+
        tap(2,n,tag(x,138,facts[n],113,n===k?ocean:paper,n===k?paper:ink)+words(x,177,open[n]?'已关联':'待查',100,open[n]?forest:slate));
    }),'“'+facts[k]+'”'+(k===2?'超出这两份资料范围，应另查依据。':open[k]?'可追溯到'+titles[k]+'。':'尚无出处，请展开'+titles[k]+'。')+'当前可核对 '+(i+j)+' 项。'];
  }];
  const folder=(name,labels,vals,p=0)=>['翻阅'+name+'登记表。按编号查看标签或摘录，核对同一行的对应关系。切换为缺号副本，辨别哪些联系还能查证。',[C('查找',labels,p),C('显示',['完整行号','丢失行号'])],([i,k])=>[
    head(name+' · 索引')+repeat(labels.length,n=>{
      const y=67+48*n;
      return tap(0,n,tag(87,y,labels[n],145,n===i?ocean:paper,n===i?paper:ink))+(k?words(180,y+5,'?',22):vector(161,y,38,0,n===i?teal:fog))+
        tag(272,y,k?vals[(n+1)%vals.length]:vals[n],140,!k&&i===n?mint:wash);
    }),(k?'摘录已打乱，不能凭位置恢复对应。':'第 '+(i+1)+' 条，'+labels[i]+' 对应 '+vals[i]+'。')+'可追溯 '+(k?0:labels.length)+' 行。']];
  const branches=(name,labels,items,p=0)=>['整理'+name+'的概念图。点击材料挂到对应分支。各项可独立改动，核对前先检查自己的依据。',items.map(([x],j)=>C(x,['待分',...labels],0)),v=>{
    const done=v.filter(Boolean).length,ok=v.filter((r,j)=>r===items[j][1]).length;
    return [head(name+' · '+done+' / '+v.length)+repeat(labels.length,i=>tag((i+.5)*360/labels.length,61,labels[i],325/labels.length,mint))+repeat(v.length,i=>{
      const x=60+i*120,r=v[i];
      return (r?line((r-.5)*360/labels.length,76,x,122,[blue,teal,orange][r-1],3):'')+tap(i,(r+1)%(labels.length+1),tag(x,136,items[i][0],112,sky)+words(x,174,r?labels[r-1]:'未挂接',108));
    }),'可验证的配对 '+ok+' 项。'+(done<items.length?'还差 '+(items.length-done)+' 项。':ok===done?'全部符合当前标准。':'复查'+items.filter((r,i)=>v[i]!==r[1]).map(r=>r[0]).join('、')+'。')];
  }];
  register([
    ["separate-measurement-records-from-evidence-based-chemical-inferences","分开写实验观察、推断和判定条件","化学实验原始记录要描述时间、颜色、温度或测量值等可观察量。由这些量推测物质与过程时，要写推断根据和适用条件，也可用空白样、已知的样品或独立测试排除其他解释。",'archive','温度记录','原始表','升温 4 ℃','成分报告','含某种盐','盐的来源'],
    ["compare-space-material-and-energy-designs-with-mission-specific-measurements","用任务约束检验航天新材料和新型能源的选型依据","航天材料和电源选择要满足同一任务的质量、工作环境、时间和可靠性约束。实验室性能、在轨验证和长期使用分别提供不同证据。空间电池阵的质量、光照输出与展开等问题要按相同应用条件核对。",'archive','电池样件','交接单','送交试验','试验单','样件表现','全系列寿命',1],
    ["distinguish-performance-and-material-label-in-bridge","用桥梁照片和材料记录分别回答造型与选材问题","单元导入用大桥图引出金属材料。外形可由图片辨认，解释结构件为什么选某种材料，还须核对材料类别、承载要求和耐久性记录。",'archive','桥梁图册','远景照片','红色拱形','材料表','构件成分','承载极限'],
    ["beijing9-lower-steel-frame","从场馆图追问金属构件的选材依据","章首的体育场照片引出金属材料的用途、性质与回收。",'archive','场馆资料','照片','屋顶外形','工程档案','主梁材质','寿命上限'],
    ["match-each-question-in-a-chemical-summary-to-the-record-that-can-answer-it","为整理报告的每个问题配对对应类型的证据","先辨认报告到底问的是身份、时点，还是幅度；一条证据可支持其中一项，其余问题各自核查。",'archive','色带记录','序列图','首次可见帧','鉴别报告','物质身份','全部成因'],
    ["separate-a-metal-products-appearance-from-the-property-used-in-one-part","区分制品看起来怎样和特定部件利用了什么性质","开篇图把不同形状的金属制品并列，讨论物性如何分别对应到不同制品、用途与具体部件。",'archive','展架夹子','外观图','壳体有光泽','部件卡','内片可夹纸','疲劳极限'],
    ["distinguish-a-surface-rust-clue-from-a-final-corrosion-conclusion","把表面斑迹的初看线索与复核结论区分开","本节开头以生活中的锈蚀现象提出需要分析的问题，着眼于已有表面记录而非具体实作。",'archive','斑迹核对','初看照片','褐色斑迹','复核报告','检出氧化物','反应历时'],
    ["separate-a-fast-surface-change-from-longer-term-material-case-data","区分初期表面变化与较久后记录的表现","习题用不同环境和表面状态的比较说明材料长期表现不能只靠单一活动性指标判断。",'archive','表面变化','早期记录','出现薄膜','一年后检查','内部评级','十年后状况',1],
    ["read-an-artifact-as-evidence-of-material-transformation","用器物和工艺资料分别说明材料与加工变化","陶器、青铜器等实物保存了用材线索。判断加工中有无生成新物质，还需前后材料的证据。",'archive','陶罐档案','展品图','罐口形状','工艺记录','加工方式','收藏价格'],
    ["distinguish-apparatus-cleanliness-from-substance-purity","用玻璃表面水膜判断清洁记录的限度","玻璃器皿的清洁可由水膜是否连续作初步判断。这项检查不能证明器皿中以后盛放的样品纯净。",'archive','玻璃表面','水膜照片','水膜连续','污物检测','特定残留量','所有杂质为零'],
    ["distinguish-an-apparatus-diagram-from-test-result-evidence","从装置示意图中区分设计信息与实测结果","本页并列仪器图、装置图和讨论。图形能呈现器材和连接关系，样品身份与检测结果要另查实测记录。",'archive','装置资料','设计图','部件连接','运行记录','实际读数','所有工况表现'],
    ["separate-an-energy-use-record-from-a-resource-formation-claim","用古代用气图说明利用历史并限定可推结论","历史用气图与现代资源介绍并列。古代利用场景支持当时已有某种用途，不能说明资源的形成时间和储量。旧图可说明曾有某种用法。评价家庭燃料变化需要将费用或排放换算到相同的有效供热量。",'archive','古代用气','用气插图','图示用途','年代题注','所属时期','全国总用量',1],
    ["research-object-vs-result","区分研究材料、鉴定所得与后续成果","药物研究史料中，植物材料、从中鉴定出的化合物和后续研究成果属于不同层次。记录一个数量时要写清它统计的对象。",'archive','植物研究','样品登记','研究对象','鉴定表','425 种化合物','全部应用价值',1],
    ["separate-object-date-and-metal-identification","分开核对古代器物的年代和金属成分","本页并列古代青铜器和铁制品。年代说明某时已有相关制品，材料名称和检测资料才适合回答器物由什么构成。",'archive','古代铜器','制作年代','所属时期','成分报告','含铜锡','制造成本',1],
    ["beijing-nine-upper-history-evidence","分开标注古籍线索和现代研究证据","科学史中的早期文献可以提供研究线索，现代调查和分析则给出新的证据。写资料卡时保留各自的年代和作用。",'archive','研究史','古籍条文','早期线索','现代研究','复核结果','其他用途'],
    ["beijing-nine-upper-bj-chapter","从科技应用资料中分离事实与解释","读化学与航天科技的关系图时，应用事例可以说明研究目的，单凭成就照片还不能断定具体物质如何变化。",'archive','航天展板','项目清单','项目名称','材料说明','选材理由','全部飞行数据'],
    ["beijing9-lower-oxide-note","报告中把表面现象与解释分栏","金属表面变化记录要求把看到的特征和推测的成分区分开。",'archive','铜片记录','观察图','表面颜色','成分报告','表层成分','变化耗时'],
    ["beijing9-lower-history","古代金属资料里的实物和文献证据","古代技术资料包含文献插图，可按载体类型整理历史证据。",'archive','金属工艺','古籍插图','图示工艺','出土实物','器物外形','全年产量'],
    ["beijing9-lower-indigo","从扎染图和标签分别提取信息","扎染作品照片与溶液标签可回答不同类型的问题。",'archive','扎染图册','作品照片','蓝白纹样','染料标签','成分名','生产地点'],
    ["beijing9-lower-indicator-history","从指示剂发现史辨认观察与推广","花瓣变色的故事和指示剂资料呈现由个例到类别的过程。",'archive','花瓣线索','观察记录','颜色有差异','对照表','色变范围','通用识别结论'],
    ["beijing9-lower-qualitative","区分定性描述和定量记录","比较图把性质差异与测得数值列为两类证据。",'archive','样品描述','外观栏','浅蓝透明','读数栏','体积 12 mL','溶质名称',1],
    ["beijing9-lower-record-history","把制盐历史中的记述与推算分开","制盐史料用时代和生产方式描述技术演变。",'archive','制盐史','早期记载','自然结晶','后期记载','盐田改进','当年产量'],
    ["hujiao-nine-upper-folio-6","辨别实物与年代说明的依据","古代器物图和说明文字记录早期材料的使用。第6页展示彩陶和青铜器等实物图片。观察可记录外形，材料名称可以引用图注，具体成分比例仍需检测资料。",'archive','陶器资料','照片','器物轮廓','断代记录','制作年代','材料纯度'],
    ["hujiao-nine-upper-folio-34","让地方化学生产调查可追溯","本地生产调查要求记录所见所闻和资料来源。",'archive','生产调查','访谈摘录','受访者陈述','访谈索引','时间与来源','全行业结论',1],
    ["hujiao-nine-upper-folio-112","保留反应叙述里的限定词","反应实例引导辨认物质变化所需的条件。",'archive','反应条件','产物记录','生成了乙','条件栏','适用条件','无条件必然变化',1],
    ["hujiao-nine-upper-folio-114","区分火炬图片的直接证据和成分推断","火炬图与观察资料联系反应现象和解释。",'archive','火炬展板','实拍图','火炬造型','材料卡','外壳材质','燃料用量'],
    ["hujiao-nine-upper-folio-165","识别植物气泡记录的证据边界","章末图示给出植物在光照下出现气泡的现象。",'archive','植物记录','照片','出现气泡','鉴别档案','气体成分','全年释放量'],
    ["hujiao-nine-upper-folio-177","区分古籍记述与现代成分判定","古代著作中的金属变化记录联系现代理解。",'archive','金属史料','古籍记载','当时描述','现代成分表','材料成分','古人已知分子式'],
    ["hujiao-nine-upper-folio-135","核实探究表里的证据缺项","续表和问题讨论要求检查现象能否支持结论。",'archive','探究档案','研究计划','待验假设','观察记录','可见现象','普遍规律',1],
    ["hujiao-nine-upper-folio-24","将铜绿观察变成可查证的问题","铜绿的性质和变化构成观察提问的对象。",'archive','铜绿观察','样品照片','斑迹形状','成分报告','检出物质','每年变化速率'],
    ["compare-photovoltaic-installations-by-matched-output-period-and-area","按同一时段和面积比较光伏发电记录","照片能提示装置布置。发电量依赖面积、光照、设备和时段等条件。要比较每平方米的发电量，分子和分母应来自对应设备与同一时段。",'archive','光伏场地','照片','阵列布局','月度电表','当月发电量','全年发电量',1],
    ["beijing-nine-upper-bj-policy","区分低碳设施建设与实际减排记录","建筑和交通设施可以提供低碳选择，但评估成效要看实际使用和能源替代量，不能把设施数量当作减排量。",'archive','校园光伏','安装表','安装面积','电表记录','学期发电量','实际净减排',1],
    ["pair-a-water-conservation-message-with-a-record-that-could-check-it","把节水提示与能核实效果的纸面记录对应","第90页课后题请读国家节水标志，解释它留下的提示。选练用标志类提示区分行动目标和已取得的证据。",'archive','节水调查','海报合影','宣传活动','同期水表','用量变化','全部归因宣传'],
    ["beijing-nine-upper-bj-trade","区分经济成本与环境影响的评价指标","一项技术在费用、资源消耗和污染物排放几方面可能表现不同，要把各项证据分别列出。",'archive','物料采购','报价单','采购价格','环境评估','环境指标','全部后续成本'],
    ["hujiao-nine-upper-folio-23","对照资源用途与环境代价","化石资源的多种用途带来利用方式的权衡。",'archive','石油利用','生产记录','原料用途','排放清单','环境排放','储量年限'],
    ["field-runoff-indicators","区分水体污染的输入线索和水质变化","教材说明氮、磷可随水进入附近水体，并讨论溶解氧变化。分析资料要把进入水体的物质与水质指标分开记录。",'archive','水体变化','排放记录','输入来源','水样监测','浓度变化','唯一原因',1],
    ["beijing9-lower-process-eval","区分水质治理方案和实际成效","工程案例用流程图连接问题、目标与效果评价。",'archive','水质治理','项目计划','拟用措施','同点监测','实际变化','长年效果',1],
    ["hujiao-nine-upper-folio-193","为再生金属写可核查的去向说明","再生金属用途表和宣传任务要求区分回收与利用。",'archive','金属去向','回收单','收集到货','生产记录','实际投入','必定全部再用',1],
    ["separate-component-material-flow-from-operating-energy-supply-in-a-resource-map","用资源流程图分开核查材料去向和运行能源来源","原页整理图分别列材料和能源两类去向，并把自然资源、利用和环境连接起来。选练用校园设备的虚构台账核查构件用料与运行电力的来源。",'archive','照明设备','部件单','再生铝支架','运行表','设备用电','供电来源'],
    ["match-one-acid-and-many-uses","从用途表区分一种物质有多种用途和一种产品含多种物质","用途表按酸的种类列出使用场合，配图则从日用品寻找其中的酸。按物质查用途和按产品查成分，查阅方向不同。",'archive','应用图表','用途表','有多种用途','产品成分表','含多种成分','市场销量'],
    ["beijing9-lower-seabed","按位置和组成整理海底矿产资料","海洋矿产资料包括油气、砂矿和多金属结核等不同对象。",'archive','海底结核','位置图','海底区位','组成表','含锰和铁','可采储量',1],
    ["beijing9-lower-industry","从章首工业场景提出可核实的化学问题","石化工厂的章首照片引出酸碱的性质、应用和环境议题。",'archive','排水报告','酸碱度栏','pH 数值','排水量栏','排放体积','所有污染种类'],
    ["beijing-nine-upper-bj-emissions","区分酸雨来源与温室效应增强的证据","不同排放物影响环境的途径不同。讨论酸雨和温室效应增强时要分别寻找相关证据。",'archive','环境议题','酸雨相关','硫氮氧化物','温室气体清单','二氧化碳量','某次降雨成因'],
    ["hujiao-nine-upper-folio-141","把二氧化碳的性质和环境议题分开","章首页归纳二氧化碳性质、用途和环境影响。",'archive','CO₂ 资料','样品记录','物态与颜色','大气监测','浓度趋势','唯一气候成因'],
    ["beijing-nine-upper-bj-radiation","由地表辐射资料辨别温室效应","二氧化碳等温室气体能吸收地表发出的部分红外辐射。说明这一过程要看辐射的来源与去向。",'archive','温室效应','地表辐射图','发出长波','大气辐射图','吸收再辐射','当地降水量',1],
    ["choose-an-observation-that-could-separate-two-explanations-of-the-same-event","先写两种解释各自会出现什么，再选能区分它们的现成记录","给相同现象的两种解释分别写出预测，再从现成数据选择两种解释会作出不同预测的记录。",'archive','浅色边线','末帧','结束时有边','首帧','起初有无边','形成机理',1],
    ["read-the-different-claims-of-reuse-and-recycled-content-marks","同一件物品上分别读出重复使用与再生材料的不同信息","原页用一张图例表并排注明可重复使用、可回收等不同标志，并配有调查栏目。",'folder','循环标签',['圈 A','圈 B','两圈同在'],['可重复展出','含再生材料','两项并存'],1],
    ["classify-separate-product-parts-by-their-own-material-records","按各部件的组成记录分别分类而不从一个部件推及整件","节后习题把同一生活场景中不同部件及合金、无机非金属、合成高分子等类别并排，请学生核对配对。",'folder','展品分件',['窗口','拉手','外壳'],['无机非金属','合金','信息缺失'],2],
    ["beijing9-lower-resin-mark","读懂塑料标识与垃圾分类标识","塑料制品分类表和分类桶照片使用了不同标志。",'folder','塑料标识',['PET','分类标识','使用说明'],['瓶身材质','投放类别','适用条件']],
    ["distinguish-a-reagent-label-from-an-observed-appearance","用标签编号保持药品与记录行一一对应","药品取用图旁的记录需要保留试样身份。外观相近时，原有标签和连续编号比颜色猜测可靠。",'folder','白色粉末索引',['样品 A1','样品 A2','样品 B1'],['档案 03','档案 07','档案 02'],1],
    ["protect-sample-identity-with-labelled-aliquots-and-clean-tools","用样品标识、分样和空白防止实验交叉污染","可比较的化学记录需要知道每份试样来自哪里，并防止器具带入其他物质。分开的洁净器具与样品标识可降低串样风险。保留原样并记录处理步骤，能使异常结果可以复核。",'folder','分样标识',['甲 1','甲 2','乙 1'],['来源甲','来源甲','来源乙'],2],
    ["hujiao-nine-upper-folio-71","识别观察表的空栏与明确否定","性质记录表把实验现象与结论分开填写。",'folder','表格符号',['留空','未见','有记录'],['未填写','明确否定','依原文读数']],
    ["hujiao-nine-upper-folio-70","把氧气资料表的样品和现象对应起来","基础实验的记录表把观察对象和现象逐栏对应。",'folder','气体记录',['甲样','乙样','丙样'],['无色','也为无色','无记录'],1],
    ["hujiao-nine-upper-folio-160","按样品号追溯生成物资料","基础实验表把二氧化碳的名称与反应记录对应。",'folder','气体索引',['甲 · 氮气','乙 · 氧气','丙 · 二氧化碳'],['N₂','O₂','CO₂'],2],
    ["hujiao-nine-upper-folio-190","将金属观察数据关联到原样品","多列表格按样品分别记录外观和其他性质。",'folder','金属观察',['甲 · 铜','乙 · 铝','丙 · 金'],['紫红色','银白色','黄色']],
    ["hujiao-nine-upper-folio-151","区分气体图中的位置标注和判断结论","装置图旁的问题要求分清图上位置和证据含义。",'folder','气瓶定位',['A','B','C'],['瓶口','瓶底','瓶壁']],
    ["beijing9-lower-record-grid","按两个对象追溯金属比较记录","金属与不同溶液的现象表中，每格记录都对应行列两项条件。",'folder','反应索引',['甲行乙列','甲行丙列','乙行甲列'],['甲与乙液','甲与丙液','乙与甲液']],
    ["beijing9-lower-element-list","辨认海水含量排序的统计对象","海水元素丰度资料与主要离子清单统计对象不同。",'folder','海水元素质量序',['第 1 位','第 2 位','第 3 位'],['氧 O','氢 H','氯 Cl'],2],
    ["nutrient-role-scope","把养分的主要作用与唯一原因分开","课文借叶、果、茎梳理氮磷钾作用的侧重。图中植株差异可提示研究方向，一张照片无法排除其他生长条件的影响。",'folder','植物营养概括',['氮','磷','钾'],['枝叶生长','根系发育','茎秆健壮'],2],
    ["trace-digestion-products-and-oxidation-as-different-fates-of-food-nutrients","沿消化和缓慢氧化追踪营养物质的变化","食物中的糖类、蛋白质、油脂等有不同组成。消化可将一部分较大的分子变成更易吸收的组分，例如淀粉经一系列变化可生成葡萄糖。可利用的组分后来可参与细胞反应，生理条件下的氧化可提供生命活动所需能量。",'folder','营养物质转化',['淀粉分解','营养物进入血液','体内缓慢氧化'],['消化','吸收','释放能量']],
    ["hujiao-nine-upper-folio-120","阅读消防器材说明的适用范围","多种消防器材图配有不同类别和适用说明。",'folder','器材说明索引',['适用范围','警示','标识码'],['用途边界','重要限制','型号信息']],
    ["interpret-essential-elements-and-trace-elements-by-function-form-and-amount","从元素形态、含量和作用理解人体的常量与微量元素","人体中的元素常以化合物或离子形式存在。常量和微量按相对于人体总体的含量等口径区分，这不表示微量元素不重要。是否适量、以什么形式摄入、由什么途径暴露都需要相应证据，不能凭一个元素名作营养结论。",'folder','元素资料',['碘 · 含量类别','钙 · 含量类别','人体作用'],['微量元素','常量元素','另查功能资料']],
    ["beijing-nine-upper-bj-use","按性质解释二氧化碳的不同用途","同一种物质有多种用途，用于冷藏时关注吸热，用作饮料中的气体时则要留意其在水中的溶解表现。",'folder','二氧化碳卡',['固态升华','光合作用','碳酸饮料'],['吸收热量','提供碳源','气体溶解']],
    ["hujiao-nine-upper-folio-147","依据植物需要解释二氧化碳用途","二氧化碳用途资料联系农业中的物质需求。",'folder','光合作用图',['二氧化碳','光','氧气'],['原料','能量来源','产物']],
    ["match-air-components-to-evidence-of-inertness-oxygen-support-and-industrial-use","用具体性质解释空气中的氮气和稀有气体为何有不同用途","空气中氮气占比大，常温下在许多应用条件中反应性较低，可用作保护环境。氩等稀有气体在适用条件下化学反应性低，有些气体在特定放电装置中可发光。用途还需考虑纯度、使用条件和实际安全要求。",'folder','空气组分',['氮气','氧气','氖气'],['包装保护气','供呼吸','放电发光']],
    ["hujiao-nine-upper-folio-47","从供氧用途区分氧气与燃料","氧气的用途展示供给呼吸等多种不同作用。",'folder','氧气的作用',['宇航供氧','助燃','燃料'],['呼吸需要','支持燃烧','可燃物'],0],
    ["separate-composition-structure-and-change-questions","把化学研究问题分成组成、结构、性质和变化","本页概括化学研究的对象。先识别问题问的是含有什么、怎样排列、表现如何还是变成什么。金刚石和石墨均由碳元素组成。碳原子排列方式不同，可以解释二者在硬度等性质上的差异。",'branches','研究角度',['组成','结构','性质'],[['有哪些元素',1],['粒子排布',2],['能否导电',3]]],
    ["distinguish-a-physical-property-measurement-from-a-chemical-property-test","从测量是否涉及生成新物质区分物理性质和化学性质","物理性质可在无需把样品变成新物质时观察或测量，例如密度和熔点。化学性质描述物质发生化学变化的可能性，例如能否与某物质反应。记录的是一次变化还是受指定条件约束的性质，要看表述的内容。",'branches','性质证据',['物理性质','化学性质'],[['密度',1],['反应能力',2],['沸点',1]]],
    ["hujiao-nine-upper-folio-19","识别需要化学变化才能表现的性质","化肥性质引出物质性质与变化的联系。",'branches','物质性质',['物理性质','化学性质'],[['颜色',1],['易分解',2],['溶解性',1]]],
    ["hujiao-nine-upper-folio-175","分清金属外观记录和化学变化资料","金属性质的对比包含外观与反应现象两类证据。",'branches','镁带档案',['外观','化学变化'],[['银白色',1],['光泽',1],['生成氧化物',2]]],
    ["route-a-metal-material-claim-to-the-right-section-of-a-concept-map","把材料、化学变化和资源问题归入概念图不同分支","单元精要回放将材料类别、物理或化学性质，以及资源消耗和保护并列在概念图中。",'branches','复习图',['材料','化学变化','资源'],[['合金类别',1],['产物',2],['回收去向',3]]],
    ["beijing-nine-upper-bj-map","将反应的物质证据与能量证据分支归纳","制作化学变化概念图时，物质身份、质量关系和能量变化是三类不同的问题，各有对应证据。",'branches','变化证据',['物质','能量'],[['原子数不变',1],['释放热量',2],['生成新物质',1]]],
    ["separate-metal-property-evidence-in-a-comparable-test-matrix","给金属样品配对物理和化学性质的独立检验","选定待比较的两种金属后，可把样品、指标、条件、直接读数和推断分别写入记录。导电或硬度对照侧重物理性质，反应前后的物质变化对应化学性质。单一测试无法代表全部性质。",'branches','金属性质',['物理性质','化学性质'],[['导电能力',1],['延展性',1],['生成新物质',2]]],
    ["beijing9-lower-metal-record","区分金属样品的观察值与归纳结论","性质观察表分列多种金属，既能寻找共同点，也能保留差别。",'branches','观察与概括',['单个样片','一类材料'],[['铜片紫红',1],['本片有光泽',1],['金属多导电',2]]],
    ["hujiao-nine-upper-folio-31","分栏整理铜的两类性质","节末问题要求整理铜的物理性质和化学性质。",'branches','铜的性质',['物理性质','化学性质'],[['能传热',1],['能拉丝',1],['可氧化',2]]],
    ["acid-base-review-map","沿复习图从粒子组成追到性质和应用","单元回顾图把物质类别、微观粒子、性质和应用分层。读某一列时要保持研究对象一致，不能把性质当成组成成分。",'branches','碱溶液概念图',['组成','性质','应用'],[['含氢氧根',1],['呈碱性',2],['中和酸',3]]],
    ["beijing9-lower-salt-summary","按资源、组成和变化整理海盐概念图","章末盘点把海洋资源利用与常见盐的性质分类相连。",'branches','海盐概念图',['物质类别','微粒','物态变化'],[['盐类',1],['氯离子',2],['蒸发',3]]],
    ["hujiao-nine-upper-folio-14","将物质问题按研究角度归类","节首从多种生活现象提出对物质的不同研究问题。第14页提出物质的组成、结构、性质与用途之间的联系。配套题把组成记录与用途判断分别列出。",'branches','材料问题',['物理性质','化学性质','组成'],[['熔点',1],['能否锈蚀',2],['元素种类',3]]],
    ["hujiao-nine-upper-folio-35","从空气和水的用途辨别自然资源","章首页从生产生活引出空气与水的资源价值。",'branches','资源来源',['自然资源','加工产品'],[['空气',1],['河水',1],['玻璃',2]]],
    ["separate-a-marine-resource-category-from-where-its-evidence-was-recorded","按对象类型分资源，再按区位查证","项目导入把海洋资源按实际对象分为不同类别，安排调查记录对开发与利用逐项定位。",'branches','海洋资源',['物质资源','能量资源'],[['海盐',1],['潮汐能',2],['波浪能',2]]],
    ["beijing9-lower-catalog","按成分核查航天材料分类卡","练习将航天材料、材料分类和元素组成放在不同问题中。",'branches','航天材料',['金属材料','无机非金属'],[['石英玻璃',2],['铝合金',1],['陶瓷片',2]]],
    ["separate-nutrient-category-and-energy","用两种标准整理营养物质类别和供能作用","复习材料同时涉及营养物质分类和供能。判断物质是否属于有机物，与判断它是否属于常见供能营养物质，要分别使用相应标准。",'branches','营养物质',['主要供能类','非主要供能类'],[['糖类和油脂',1],['蛋白质',1],['维生素',2]]],
    ["beijing-nine-upper-sign-purpose","从标识的说明文字辨认信息类别","标志卡可以表达禁止、提醒或位置等不同含义。先读图例说明，再按表达目的归类。",'branches','标识类别',['禁止','位置','数量'],[['禁止烟火',1],['三号柜',2],['每箱十件',3]]],
    ["hujiao-nine-upper-folio-1","识别能用成分证据回答的问题","章首的生活实例引出物质研究的对象。",'branches','研究问题',['组成','结构','变化'],[['成分含量',1],['原子排列',2],['新产物',3]]],
    ["hujiao-nine-upper-folio-152","把气体研究报告按问题分栏","一般思路材料将气体研究分解成几个独立问题。",'branches','气体报告',['物性','组成','用途'],[['密度',1],['元素种类',2],['保护气',3]]],
    ["beijing-nine-upper-evidence-direction","对照史料判断水在推理中的角色","一段史料从水的分解产物分析组成，另一段从生成水的物质追溯组成。两种方向要在材料卡上写清楚。",'branches','研究水的组成',['分解线索','合成线索'],[['水为起始物',1],['水为产物',2],['由水得气体',1]]],
    ["distinguish-fractionation-from-chemical-conversion-in-resource-flows","沿石油利用图分清分离组分和转化制品","石油利用图既列出各类馏分，又介绍下游制品。根据组分是否原来就有来区分分离与化学转化。",'branches','石油利用',['分离','转化'],[['分馏',1],['裂化',2],['得到新物质',2]]],
    ["hujiao-nine-upper-folio-78","由氮气的性质连接适合的用途","章末归纳要求用性质解释物质用途。",'branches','包装依据',['氮气','氧气'],[['通常较稳定',1],['支持燃烧',2],['供呼吸',2]]],
    ["beijing9-lower-streams","区分废金属和电子废弃物的去向","回收图说明普通废金属和含多种材料的电子产品有不同去向。",'branches','回收台账',['废设备','单一金属物件'],[['旧电脑',1],['铜条',2],['报废手机',1]]],
    ["beijing9-lower-sort-symbol","从分类与回收图辨认资源去向","归纳图和垃圾标志练习把分类行为与资源循环联系起来。",'branches','利用去向',['直接再用','材料再生'],[['旧书转送',1],['废纸再造',2],['旧盒转用',1]]],
    ["hujiao-nine-upper-folio-167","区分新采矿物和再生金属","金属资源章首页同时关注矿物利用和金属保护。",'branches','金属来源',['新开采','再生材料'],[['废铝重制',2],['矿石开采',1],['旧钢回炉',2]]],
    ["hujiao-nine-upper-folio-188","将可回收金属与可直接复用物品分开","练习联系日常废弃物的分类和再利用建议。",'branches','铝材去向',['直接再用','金属回收'],[['铝梯转送',1],['铝罐回收',2],['铝框转用',1]]],
    ["hujiao-nine-upper-folio-194","用资源去向整理金属利用链条","归纳页把金属获得、防护和节约资源联系起来。",'branches','金属生命周期',['使用维护','再生加工','开采'],[['维护涂层',1],['旧钢再炼',2],['取得矿石',3]]],
    ["place-waste-reduction-actions-at-their-material-cycle-stage","按资源、产品与废弃物的流向归类减废措施","可把资源、产品和废弃物画为三个节点。节约原料作用于生产投入，维修延缓产品成为废弃物，回收加工把符合条件的废物返回生产环节。",'branches','循环箱',['延长使用','材料回收'],[['修复',1],['再次周转',1],['废塑料再生',2]]],
    ["distinguish-waste-prevention-direct-reuse-and-material-recovery","沿校园物品的去向区分源头减废、直接再用和材料回收","源头减废改变废物的产生量，直接再用保留物件的使用价值。材料回收则把材料带入供后续加工的原料流。学校称重统计通常只记录处理的某一环，确认下一站需要交接记录。",'branches','校园减废',['源头减量','再用','材料回收'],[['减少一次品',1],['书架转送',2],['废架回收',3]]]
  ],{archive,folder,branches});
  // Read observations on the same time axis. Links between discrete
  // observations do not supply extra measurements.
  const clockRow=(name,t,step,thing,start,mode=0)=>['将时间游标移到各张照片。已知'+thing+'出现后持续可见，寻找最后未见与首次可见，再遮住时间标签。',[R('照片序号',1,5,start+1,''),R('首次可见帧',2,5,start+1,''),C('时标',['登记','遮挡'],mode)],([j,f,h])=>{
    const time=i=>t+i*step,X=i=>40+70*i;
    return [head(name+' · '+(j>=f?'已见':'未见'))+line(40,132,320,132,fog,5)+line(X(f-2),132,X(f-1),132,rose,5)+repeat(5,i=>tap(0,i+1,place(X(i),104,cup(0,0,47,35,sky).replaceAll('-98','-48')+(i+1>=f?repeat(3,k=>thing==='晶体'?rect(k*9-13,-10,7,7,teal,1):dot(k*12-12,-13-6*(k%2),4,paper,blue,1)):'')+pin(0,28,j===i+1?rose:slate)+words(0,49,h?'#'+(i+1):time(i),59))))+track(0,j-1,4),
      '第 '+(f-1)+' 帧未见，第 '+f+' 帧首次可见。'+(h?'可以确定先后，不能确定时长。':'出现时刻大于 '+time(f-2)+'，不晚于 '+time(f-1)+'。')];
  }];
  const series=(name,v,u,a=0,k=1)=>['逐点检查'+name+'的变化。选择比较起点与区间终点，注意保持坐标单位一致。示意折线只连接原始记录。',[R('终点序号',2,v.length,k+1,''),C('起点',['相邻前点','第一点'],a)],([n,s])=>{
    const b=n-1,f=s?0:b-1,hi=Math.max(...v),lo=Math.min(...v),X=i=>42+i*276/(v.length-1),Y=i=>135-74*(v[i]-lo)/(hi-lo);
    return [head(name+' · '+u+(s?' · 首点起':' · 相邻'))+frame(42,61,276,74,v.length-1,3)+repeat(v.length,i=>(i?line(X(i-1),Y(i-1),X(i),Y(i),i>f&&i<=b?rose:teal,3):'')+pin(X(i),Y(i),i===b?rose:blue)+words(X(i),Y(i)-13,v[i],62)+words(X(i),157,'#'+(i+1),62))+track(0,n-2,v.length-2),
      '第 '+(f+1)+' 至 '+n+' 点，'+v[f]+' → '+v[b]+'，净变化 '+round(v[b]-v[f])+' '+u+'。'];
  }];
  const traces=(name,amp,lag,q,u='份',cap=8)=>['两条线采用同一时间轴，表示累计量的简化示例。移动观测时刻，改变甲达到终值的时间。两组均以同一终值比较。',[R('时刻',0,10,q,'min'),R('甲的完成时刻',2,10,lag,'min'),C('查看',['累计量','全段平均'])],([t,d,k])=>{
    const x=n=>38+28*n,y=n=>147-89*n/amp,read=(n,h)=>amp*Math.min(1,n/h);
    return [head(name+' · '+(k?'平均量 / min':'累计量 '+u))+frame(38,58,280,89,10,4)+repeat(2,i=>{
      const h=i?cap:d,c=i?orange:blue;
      return path('M38 147L'+x(h)+' 58H318','none',c,4)+pin(x(t),y(read(t,h)),c);
    })+line(x(t),47,x(t),152,slate,2,'4 4')+track(0,t,10,38,178,280),
      '蓝甲 '+round(k?amp/d:read(t,d),2)+'，橙乙 '+round(k?amp/cap:read(t,cap),2)+(k?u+'/min（各自完成时）':u+'（第 '+t+' 分钟）')+'。'+(d===cap?'两线重合。':(d<cap?'甲':'乙')+'提前 '+abs(d-cap)+' 分钟完成。')];
  }];
  const mean=(name,vals,r,q)=>['复查'+name+'样表。保留原始值，另列复核值；只有证据支持时才更改统计口径。',[R('复核值',0,100,r,'格'),C('复核状态',['待核','有订正依据','有排除依据'],q)],([x,k])=>{
    const v=[...vals],last=v[v.length-1];if(k===1)v[v.length-1]=x;else if(k===2)v.pop();
    return [head(name+' · 原始读数')+repeat(vals.length,j=>tag((j+.5)*360/vals.length,67,vals[j],69,j===vals.length-1?peach:sky))+words(180,105,'末项复核 '+x+' 格 · '+['保留原值','另记修订','排除末项'][k])+tag(180,140,'平均 '+round(sum(v)/v.length)+' 格',266,mint)+track(0,x,100),
      '原末项 '+last+' 格，纳入 '+v.length+' 项，合计 '+sum(v)+' 格。'+(k?'报告保留原值、处理理由和复算结果。':'不得仅因意外而删改。')];
  }];
  const gate=(name,a,b,c,d,u,step=1)=>['根据'+name+'的上下界筛选。拖动刻尺，切换端点约定，观察恰好落在边界时的结论。',[R('读数',a,b,d,u,step),C('端点规则',['两端包含','不含端点'])],([m,k])=>{
    const [l,h]=c,x=i=>29+302*(i-a)/(b-a),ok=k?m>l&&m<h:m>=l&&m<=h;
    return [head(name+' · '+(k?'开区间':'闭区间'))+line(29,91,331,91,fog,6)+line(x(l),91,x(h),91,teal,6)+repeat(2,i=>dot(x(c[i]),91,7,k?paper:teal,teal,2)+words(x(c[i]),124,c[i],58))+pin(x(m),91)+words(clamp(x(m),55,305),67,m+u,95)+track(0,m-a,b-a),
      m+u+(ok?' 在当前范围内。':' 在当前范围外。')+'距离下端 '+round(abs(m-l))+'，距离上端 '+round(abs(m-h))+'。'];
  }];
  const gasMass=(name,a,b,d=1)=>['核对'+name+'的同温同压记录。改变各自体积，分别读取质量和每升质量。密度数值为虚拟示例。',[R('甲体积',1,9,d,'L'),R('乙体积',1,9,d,'L'),C('柱高',['总质量','每升质量'])],([m,n,k])=>{
    const v=k?[a,b]:[m*a,n*b];
    return [head(name+' · '+(k?'g/L':'g'))+repeat(2,i=>bar(42,53+57*i,202,v[i],Math.max(...v),i?teal:orange,fog,24)+words(286,72+57*i,label(i)+' '+round(v[i]),77))+track(0,m-1,8),
      '甲乙密度差 '+round(abs(a-b))+' g/L，质量差 '+round(abs(m*a-n*b))+' g。'+(m===n?'体积相等，可直接比质量。':'体积不同，先换算到每升。')];
  }];
  const gasVol=()=>['核对同温同压下的纸面气相体积。除氧气外的气体若有损失，不能把全部减少量都算作氧气。',[R('初始体积',80,200,100,'mL'),R('剩余占比',60,100,79,'%'),C('条件',['仅氧气移出','另有损失','温压不同'])],([t,r,k])=>[
    head('气相体积 · mL')+repeat(2,i=>bar(25,54+i*59,208,i?r:100,100,i?teal:blue,peach,27)+words(286,73+i*59,i?round(t*r/100):t,85))+track(1,r-60,40),
    '体积减少 '+round(t*(100-r)/100)+' mL。'+(k?'缺少归因条件，不能直接换算氧气占比。':'按模型折合氧气占 '+(100-r)+'%。')]];
  const region=(name,low,high,temp,error,unit,desc)=>['在'+name+'的双界线间移动测量值，再加入记录误差。横条表示所有可能读数。'+desc,[R('中心读数',low-10,high+10,temp,unit),R('误差半宽',0,8,error,unit)],([n,r])=>{
    const X=v=>31+(v-low+18)*298/(high-low+36),state=x=>x<low?0:x===low?1:x<high?2:x===high?3:4,txt=['低于下界','恰好下界','两界之间','恰好上界','高于上界'];
    return [head(name+' · '+unit)+rect(X(low),49,X(high)-X(low),99,mint,0)+repeat(2,i=>line(X(i?high:low),52,X(i?high:low),140,teal,3)+words(X(i?high:low),70,i?high:low,63))+line(X(n-r),106,X(n+r),106,rose,10)+pin(X(n),106)+track(0,n-low+10,high-low+20),
      (n-r)+' 到 '+(n+r)+unit+'，'+(state(n-r)===state(n+r)?txt[state(n)]+'。':'越过或触及界线，不能锁定单一区段。')];
  }];
  const table=(name,rows,cols,values,q,r,legend)=>['在'+name+'里交叉读数。依次锁定一行或一列，改变另一项，核对表注。'+legend,[C('行',rows,q),C('列',cols,r)],([a,b])=>[
    head(name)+repeat(cols.length,j=>tap(1,j,tag(165+117*j,61,cols[j],108,j===b?ocean:wash,j===b?paper:ink)))+repeat(rows.length,i=>tap(0,i,tag(56,108+47*i,rows[i],93,i===a?ocean:wash,i===a?paper:ink))+
      repeat(2,j=>tap(i===a?1:0,i===a?j:i,tag(165+117*j,108+47*i,values[i][j],107,i===a&&j===b?mint:i===a||j===b?peach:paper)))),
    rows[a]+' × '+cols[b]+' 为“'+values[a][b]+'”。同一行另一格“'+values[a][1-b]+'”，同一列另一格“'+values[1-a][b]+'”。']];
  register([
    ["bracket-the-onset-of-a-visible-change-from-timestamped-observations","用最后未见与首次看见的时间限定现象开始的区间","只有几个时点的照片时，把记录中首次看见与最后一次明确未见的时间分别标出。",'clockRow','气泡记录 · 秒',8,4,'气泡',2],
    ["beijing-nine-upper-timeline-caption","给连续变化的画面补上时间信息","连续图片描述变化过程，时间与状态都要对应到同一帧画面。孤立的一帧不能代表全部过程。",'clockRow','照片时序 · 秒',0,3,'气泡',1,1],
    ["beijing9-lower-crystal-time","按观察时刻限定晶体出现时间","晶体生长资料提示按一次次观察记录解释变化。",'clockRow','晶体日记 · 星期',1,2,'晶体',1],
    ["read-a-first-visible-crystal-as-a-bound-rather-than-an-exact-start-time","用离散观察夹定首次可见结晶的时间范围","活动页插图用不同时点的晶体照片记录变化，本组以虚构纸面记录练习估计首见时段。",'clockRow','结晶记录 · 时',8,2,'晶体',2],
    ["trace-a-reported-correction-back-to-the-labelled-source-row-and-recompute-the-summary","保留修订痕迹并从原始记录复算报告","核对原表的样品号、单位和时点；改正汇总表时记下原抄值、修订值和出处，再复核使用它的统计。",'mean','原稿与汇总',[19,21,20,81],18,1],
    ["keep-an-unexpected-observation-visible-while-a-data-exclusion-is-reviewed","保留不合预期的观察并用复核记录决定是否计入统计","保留异常原值，区分有证据的记录错误与尚待复核的差异。需要排除时，在修改记录说明依据和影响。",'mean','偏离预期的数',[7,8,7,13],13,0],
    ["graph-gas-onset","在分段图中区分气体未增加和过程未发生","习题的气体体积曲线有起始水平段、上升段和末端平台。水平段只能直接说明记录量未增加，其他物质是否变化要另查。",'series','累计体积',[0,0,0,5,9],'mL'],
    ["beijing-nine-upper-bj-pressure","把压强曲线变化和吸收原因分开表述","读气体压强随时间的变化图，要先对齐比较时段。只有知道哪些条件相同，才适合解释压强改变的原因。",'series','容器压强',[108,93,87,86],'kPa'],
    ["hujiao-nine-upper-folio-2","给运动现象补上先后次序","红豆在液体中的位置改变构成连续的观察对象。",'series','红豆离底高度',[7,0,0,4,8],'cm',0,3],
    ["hujiao-nine-upper-folio-15","按阶段整理蜡烛观察表","蜡烛观察表区分变化前后及过程中的不同现象。",'series','蜡烛长度',[14,10,6],'cm',1,2],
    ["compare-local-ph-changes-using-the-graph-horizontal-span","用横向跨度核对 pH 曲线的局部变化","复习第5题图把多个有标记的 pH 读数画在同一横轴，图上各段 pH 变化的陡缓不同。",'series','等横距酸碱记录',[8.6,8.2,7.9,7.1],'pH 单位',0,3],
    ["compare-catalysed-and-uncatalysed-rate-with-matched-endpoints","用速率曲线和对照辨认催化剂在反应中的作用","催化剂能改变化学反应速率，在反应前后自身质量和化学性质不变。教材中的分解反应可通过产物量随时间曲线理解速率变化。比较前需固定反应物初始量、温度和测量方式。",'traces','产气量对照',24,4,4,'mL'],
    ["distinguish-material-efficiency-from-reaction-speed","把催化研究中的反应速度与原料利用率分开","绿色化学和催化研究的资料关注多种改进目标。单位时间产量与同量原料得到的目标产物量需要不同记录。",'traces','等投入产量',30,9,5,'g',5],
    ["distinguish-a-faster-dissolving-process-from-a-larger-equilibrium-solubility","用达到平衡前后的记录区分溶解速率和溶解度","溶解速率描述物质进入溶液有多快；溶解度描述指定条件下的平衡容量。常见情况下搅拌或减小固体颗粒可加快过程，在同温、同溶剂和相同样品条件下，不能据此推出平衡容量变大。",'traces','溶解进度',20,5,3,'g'],
    ["beijing9-lower-paired-axis","对齐双曲线的横坐标再取读数","温度和酸碱度曲线各自有纵轴，共同横坐标可联系两个读数。",'aligned'],
    ["separate-the-equation-total-relationship-from-time-based-comparisons","补上时间记录再比较同一方程式对应的反应快慢","本页“练习与应用”区分方程式可表达的物质、条件、质量比，与需要额外记录的反应快慢。",'traces','相同产物',12,3,2,'g',6],
    ["hujiao-nine-upper-folio-57","核对反应快慢资料的可比条件","节末活动讨论怎样比较影响反应快慢的因素。",'pair','同终点耗时',40,65,'秒','delta','甲','乙'],
    ["hujiao-nine-upper-folio-65","从等量水样记录比较硬度线索","外观相近的水样可有不同的硬度表现。",'pair','同口径总硬度',120,85,'格','delta','甲','乙'],
    ["distinguish-water-hardness-from-clarity-and-test-a-treatment-against-the-right-indicator","从给定检测区分水的硬度与浑浊并检验处理效果","常见水硬度主要与水中溶解的钙、镁离子有关，清澈的水也可能较硬。去除悬浮物的过程与改变这些离子浓度的处理需要分别检测。并非所有硬度都能用同一日常处理方式去除。",'pair','同体积钙镁总量',16,7,'示意份','delta','清样 A','清样 B'],
    ["distinguish-density-and-solubility-columns-on-a-gas-data-sheet","分栏核对气体的密度和溶解情况","气体的密度和在水中的溶解情况是两项性质。读资料时要逐项查看条件，不能由其中一项推出另一项。",'gasMass','每升质量',1.2,1.5],
    ["hujiao-nine-upper-folio-143","同条件比较二氧化碳与空气密度","二氧化碳性质资料对照空气密度和水中溶解表现。",'gasMass','等体积气样',3,2,3],
    ["hujiao-nine-upper-folio-153","从溶解性和密度读取气体差别","气体性质的对比要求辨明密度与溶解性的区别。",'gasMass','密度与轻重',1.5,1.1,2],
    ["beijing-nine-upper-bj-criteria","把密度与溶解性分作两类判断依据","气体与空气相比的密度、气体在水中的溶解性属于不同性质，读图表时不能从一项自动推出另一项。",'gasMass','气体物性',1.3,1.7,4],
    ["infer-oxygen-share-from-selective-gas-removal-and-check-systematic-bias","用选择性去除后的气体体积变化估计空气的氧气比例","去除原气体中的指定成分且产物不再进入气相时，前后在相同温度和压力下的气体体积差可估算该成分原所占体积。漏气、尚未冷却、去除不完全或有其他气体产生都可能改变这个估计。",'gasVol'],
    ["compare-annual-material-output-with-a-matched-production-basis","按相同年度和产出质量比较天然材料与合成材料的供应","对齐年度和质量单位后才能比较产量。等质量的不同材料仍需要额外的性能和用途资料，才能判断能否在指定场景互换。",'unit','单位产量所需土地','原料',30,'吨','每公顷产量',15,'0.1吨/公顷','/','公顷',0,10],
    ["hujiao-nine-upper-folio-9","读粮食产量图检验单因解释","化学与农业资料借粮食总产量图讨论社会发展。",'unit','产量柱图','柱高',4,'格','每格',5,'万吨/格','*','万吨'],
    ["estimate-a-fossil-reserve-duration-only-under-a-fixed-annual-flow","用储量和年产量估算静态年限并标明假设","储量除以同口径年产量，单位约为年。静态年限需要固定统计时点、可计储量与假定年产量，在储量或年产量变化后需重算。",'unit','固定年产的静态年限','储量',2079,'亿吨','年产量',413,'千万吨/年','/','年',0,10],
    ["beijing-nine-upper-bj-charts","拆开温室效应贡献率和大气体积分数","温室效应贡献率和气体体积分数是两个不同指标。转述历史表格还要写出数据年份以及统计范围。",'shareBar','温室效应贡献',100,60,'份','某气体','总贡献'],
    ["read-nitrogen-phosphorus-and-potassium-as-nutrients-not-complete-fertilizer-mass","按氮磷钾来源与含量核对肥料标签和用途","常见化肥可按主要供给氮、磷、钾等元素分类，有些同时供给多种养分。标签上的百分数需看标示口径，有时给元素的等效氧化物表示。用途取决于缺少哪种养分、给定边界与管理条件。",'shareBar','肥料含氮',10,12,'kg','实际氮','整袋质量'],
    ["infer-a-pure-substances-stable-phase-from-tabulated-transition-temperatures","用熔点、沸点和给定温度判断稳定物态","物性表的温度值附带压强条件。在题目约定的稳定状态模型内，温度低于熔点时按固态判断，介于熔点和沸点之间时按液态判断，高于沸点时按气态判断。温度恰好等于相变温度时，不能只凭温度排除两相共存。本活动只读表，不安排实际加热或降温。",'region','水 · 101 kPa',0,100,20,0,'℃','下界为熔点，上界为沸点。'],
    ["compare-a-temperature-interval-with-a-tabulated-melting-point","用温度记录的范围判断能否越过物性表的熔点","从同压的物性表取出熔点，再比较读数范围的两个端点，说明记录能否判断温度一直在阈值一侧。",'region','物性表 · 虚拟',30,80,30,1,'℃','下界为熔点，上界为沸点。'],
    ["hujiao-nine-upper-folio-41","在低温刻度定位液氮沸点","液氮资料用沸点说明低温性质和相关用途。第41页把液氮的低沸点与降温用途联系起来，并举例说明稀有气体的性质和应用。",'region','氮 · 常压近似',-210,-196,-200,0,'℃','下界约为熔点，上界约为沸点。'],
    ["fertilizer-range-endpoints","在肥料质量分数区间内核对上下限","习题用质量分数区间给出样品要求。审核纸面数据时应先认准质量分数所指成分，再逐项检查两个边界。",'gate','组分核对',90,100,[94.3,99],94.3,'%',.1],
    ["beijing-nine-upper-indicator-scope","分别核读上限和区间两种表格要求","一张教学用模拟表可以同时给出最大值和允许区间。每一项都要按自己的规则核对。",'gate','乙项（甲固定为 8）',0,10,[3,6],6,'格'],
    ["read-a-solute-solvent-result-matrix-with-one-identity-held-fixed","固定一种物质读溶质与溶剂的交叉结果表","每条溶解性记录同时关联一种溶质和一种溶剂。横向或纵向比较前，要说明哪一个对象保持相同。若两种溶剂对不同溶质各有不同表现，不能把某一条结果概括成对所有物质都更好。本活动只解读已有结果，不要求选择、取用或配制任何材料。",'table','教材溶解性',['碘','高锰酸钾'],['水','汽油'],[['几乎不溶','可溶'],['可溶','几乎不溶']],0,1,'仅核对已有记录。'],
    ["read-cross-matched-solute-and-solvent-comparisons-from-a-two-by-two-record","用成对记录分别判断溶质和溶剂对溶解的影响","比较溶剂时固定溶质，比较溶质时固定溶剂；若两项都变，记录差异无法单独归到其中一项。",'table','同温记录',['甲','丙'],['水','液体乙'],[['未见剩余','见固体'],['见固体','未登记']],0,0,'空项不可推断。'],
    ["use-a-solubility-table-to-find-a-discriminating-precipitate-in-a-reaction-record","用室温溶解性表筛选能区分候选离子的证据","查阅溶解性表时由可组合的阴阳离子定位对应盐。比较两个待判候选时，可选择使它们出现不同预测的资料。若同样产生相似沉淀，需要用另一个特征或对照继续区分。",'table','假想离子表',['X⁺','Y⁺'],['A⁻','B⁻'],[['难溶','易溶'],['易溶','易溶']],0,0,'示例增加 Y⁺ 参照行。'],
    ["read-the-special-dash-in-a-solubility-table-within-its-stated-conditions","按表注区分溶解性记号与组合状态","附录Ⅰ表以阳离子和阴离子交叉排列，题注分别解释溶、微、难、挥及横杠记号，并在题名限定室温。",'table','题内表',['P','Q'],['X','Y'],[['—','难'],['微','溶']],0,0,'— 指未形成或遇水分解，难指难溶。'],
    ["beijing-nine-upper-solubility-legend","按行列及图例区分难溶和没有列出数据","读20摄氏度时的溶解性表，先找行列交点，再查图例。表中的短横线并不表示难溶。",'table','模拟简表',['M','N'],['A','B'],[['溶','微'],['不','—']],1,0,'不指难溶，— 表示无数据或不适用。'],
    ["beijing9-lower-solubility-key","按行列和图例复核溶解性记号","附录二注明二十摄氏度的条件，行列交点需与表下注释同读。",'table','20 ℃ 常见盐',['Na⁺','Ag⁺'],['Cl⁻','NO₃⁻'],[['溶','溶'],['难溶','溶']],0,0,'以常见物质溶解性为例。'],
    ["different-sensor-axes","核对横轴再关联两张中和曲线","习题中一幅图以时间为横轴，另一幅以加入液体的体积为横轴。要核对同一时刻的两类读数，需要时间与体积的对应记录。",'archive','横坐标核对','记录甲','10 秒','记录乙','10 毫升','两点时间相同'],
    ["compare-energy-and-emission-bars-by-their-own-axes","分别读取能量图与排放图的纵轴和单位","练习把两幅柱形图并列。柱高对应各自的单位和刻度，不同量之间不能直接比较柱子的绘制高度。",'archive','同高双柱','能量图','纵轴千焦','排放图','纵轴克','数值必定相等'],
    ["beijing-nine-upper-approximate-volume","区分近似体积和有精度依据的读数","读到“约10毫升”，不能把它当成精确到百分之一毫升的测量值。保留近似词能避免夸大记录精度。",'archive','约 10 毫升','文字原稿','近似值','刻度说明','读数精度','无误差真值'],
    ["separate-a-visual-concentration-clue-from-a-reported-mass-fraction","区分颜色线索和质量分数证据","章节开头区分有色液体的颜色直觉与用单位溶液定量表示浓稀，本题只使用抽象展板。",'archive','颜色与浓度','不同光照照片','画面深浅','质量记录','溶质比例','仅按照片定量'],
    ["hujiao-nine-upper-folio-25","将铜绿变化的证据填入对应栏目","探究表将观察内容与分析结论分别列出。",'archive','铜绿记录','表面图','出现绿色斑','成分表','产物种类','全部转化'],
    ["classify-a-metal-product-from-composition-and-a-separate-property-card","用碳含量栏目判样品组，再单独核对性能","页末以静态组分范围和硬脆、硬韧等特性区分铁基合金类别；题中以虚构标签和数据识读这些列，不采用工业参数。",'archive','低碳组样品','碳含量栏','分入低 C','力学报告','韧性评级','所有样品相同'],
    ["compare-freshwater-availability-and-use-with-a-shared-place-and-time-window","按地点、年份和可用口径比较淡水资源与用水量","水资源统计先说明区域、时间和可用口径。许多淡水并不在特定地点或时段可直接使用。对照供给、用量、损失与水质时，要保证分母一致，也要考虑补给和需求的时段。",'archive','水资源账','冬季积雪图','季节储水','夏季供水表','当月供水量','全年供水充足'],
    ["identify-fossil-fuel-origin-and-renewability-with-the-replenishment-timescale","用形成和补给时标判断煤、石油、天然气的资源属性","煤、石油、天然气主要由古代生物来源的有机物经历漫长地质过程形成。人类利用周期里补给过慢，通常归为不可再生资源。由原料加工得到的燃料要沿来源追溯，使用是否更清洁需另看实际排放及边界。",'archive','天然气资源','勘探图','新发现储层','开采报告','当年采出量','年内自然补齐'],
    ["beijing-nine-upper-bj-fossil","由形成时间辨别化石能源的可再生性","判断一种资源能否持续补充，要把它在自然界形成的时间尺度与人类消耗它的速度相比较。",'branches','资源补给',['地质长时段','人类利用尺度'],[['煤层形成',1],['年开采量',2],['年度用量',2]]],
    ["distinguish-carbon-dioxide-identification-from-water-response-and-dilution","用对照分开二氧化碳检测和溶液性质变化的证据","部分二氧化碳进入水后可使溶液呈酸性，酸碱指示的变化量依条件而异。石灰水出现浑浊可作为课堂上检验二氧化碳的典型证据，前提是规定条件和对照可靠。变化量本身还受溶液背景和稀释等因素影响。",'archive','显色现象','观察表','指示剂变色','独立气体鉴别','气体身份','唯一变化原因'],
    ["cabbage-colour-claim","分开记录指示剂颜色和酸碱性判断","先记录颜色，再与同批指示剂的参照色比较。一个颜色若对应多个酸碱度，就不能据此确定唯一的pH值。",'archive','紫甘蓝汁','观察图','液色变红','颜色参照','酸碱性线索','溶质身份'],
    ["hujiao-nine-upper-folio-145","区分汽水现象和气体鉴定","含气饮料的探究记录将现象与性质联系起来。",'archive','汽水图片','影像','出现气泡','检验报告','气体身份','溶解总量'],
    ["lime-poem-evidence","区分《石灰吟》中的物质线索与诗人寄意","课后材料借诗句讨论石灰。文学描写可引出物质及其变化的问题，化学身份要由组成资料核对，诗人的寄意要结合文本理解。",'archive','石灰题材','文本分析','诗人寄意','组成资料','主要成分','古代样品纯度'],
    ["explain-a-common-acid-reacting-with-a-metal-oxide-from-product-evidence","从已有产物记录判断酸与某些金属氧化物的反应","某些金属氧化物与适用的酸反应可生成相应的盐和水。氧化层消失可能涉及化学反应，而金属单质是否同时反应要另看材料、酸条件与产物。只看表面变清不能确定所有变化。",'archive','氧化铜资料','原料记录','参加物身份','产物记录','铜盐和水','反应速率'],
    ["beijing9-lower-physical-index","从碱的物性表选择恰当栏目","资料把碱的颜色、状态与溶解情况分作不同项目。",'folder','物性卡',['白色','固体','未填写'],['颜色栏','物态栏','不能补溶解性']],
    ["beijing9-lower-role","由金属制品反推关键物理性质","练习里的金属制品图要求把具体用途和物性相联系。",'folder','加工性质',['拉细丝','压薄片','传热'],['延性','展性','导热性']],
    ["hujiao-nine-upper-folio-174","按导电性和延展性筛选金属用途","常见金属物理性质与加工用途共同出现。",'folder','金属用途',['导线传电','拉成细丝','散热片传热'],['导电性','延性','导热性'],1],
    ["index-reaction-terms","从双语反应词条区分置换与中和的查阅位置","索引末页列出置换反应与中和反应的英文名称和首见位置。核对词义还要回到相应正文查看反应物与生成物类别。置换反应有单质与化合物反应生成另一单质和另一化合物。酸与碱生成盐和水属于中和反应。",'folder','反应术语',['neutralization','displacement','combination'],['中和','置换','化合']],
    ["select-a-material-theoretical-or-symbolic-model-for-a-chemistry-question","按问题选择实物模型、理论模型或符号模型","实物模型便于查看位置和连接，理论模型提出可与证据对照的结构解释，符号模型可紧凑记录种类和数量。使用任何一种表示都要先明确它保留的特征。",'folder','模型索引',['球棍','结构假说','化学式'],['空间示意','理论模型','符号组成'],2]
  ],{aligned:()=>['同一份纸面记录每分钟一个数据点。拖动时间游标，同时读出温度与 pH。模拟其中一张图错开一分钟，再核对配对是否有效。',[R('时间',0,4,2,'min'),C('下图取点',['同一时刻','晚一分钟'])],([t,k])=>{
      const T=[21,24,26,25,24,23],P=[4,5,7,8,9,9],X=j=>75+j*50;
      return [head('共用时间轴 · 分钟')+repeat(2,i=>{
        const v=i?P:T,y=j=>76+i*65-(v[j]-(i?4:21))*6,j=t+k*i;
        return words(33,68+65*i,i?'pH':'℃',43)+frame(75,46+65*i,250,30,5,2)+repeat(5,n=>line(X(n),y(n),X(n+1),y(n+1),i?teal:rose,3))+line(X(j),39+65*i,X(j),81+65*i,slate,2)+pin(X(j),y(j));
      })+repeat(6,j=>words(X(j),158,j,33))+track(0,t,4,75,180,200),
        '第 '+t+' 分钟温度 '+T[t]+' ℃，第 '+(t+k)+' 分钟 pH '+P[t+k]+'。'+(k?'横坐标错开，不可作为同一时刻记录。':'横坐标一致，可以配对。')];
    }],archive,folder,branches,clockRow,mean,series,traces,pair,gasMass,gasVol,unit,shareBar,region,gate,table});
  // Atom counters are inventories, not structural formulas, geometries or
  // pictures of separate molecules for ionic compounds.
  const formula=(name,rows,k=0,m=1)=>['点击'+name+'资料牌，再改变化学式单元数。球按元素归类，仅示意单个式子的计数，不能读作真实空间结构。',[C('式子',rows.map(r=>r[0]),k),R('单元数',1,6,m,'份')],([i,n])=>{
    const [s,a]=rows[i],items=Object.entries(a),palette={O:rose,N:blue,H:slate,C:ink,Cl:forest,Na:plum,Ca:ochre,Fe:clay};
    return [head(s+' × '+n)+repeat(items.length,j=>{
      const [el,count]=items[j],y=59+j*(94/Math.max(1,items.length-1));
      return tag(41,y,el,55,palette[el]||ocean,paper)+repeat(count,r=>dot(88+13*r,y,5.5,palette[el]||ocean))+words(314,y+5,count*n,55);
    })+track(1,n-1,5),
      n+' 份共计 '+items.map(([e,b])=>e+' '+b*n).join('、')+'。所列 '+items.length+' 种元素，共 '+(sum(Object.values(a))*n)+' 个原子。'];
  }];
  const limeSet=[['石灰石主成分 CaCO₃',{Ca:1,C:1,O:3}],['生石灰 CaO',{Ca:1,O:1}],['熟石灰 Ca(OH)₂',{Ca:1,O:2,H:2}]],
    soda=[['苏打 Na₂CO₃',{Na:2,C:1,O:3}],['小苏打 NaHCO₃',{Na:1,H:1,C:1,O:3}]],
    oxide=[['CO',{C:1,O:1}],['CO₂',{C:1,O:2}]];
  const oxCount=(p,k=0)=>['固定可用氧原子总数，再切换两种碳氧化物模型。若有余数，图中另作标记。碳原子供应充足。',[R('氧原子',2,16,p,'个'),C('分子',['CO','CO₂'],k)],([n,i])=>{
    const m=Math.floor(n/(i+1)),r=n-m*(i+1);
    return [head('氧 '+n+' · 碳 '+m+' · 余氧 '+r)+repeat(m,j=>place(48+66*(j%5),58+30*Math.floor(j/5),dot(0,0,10,ink)+dot(15,0,8,rose)+(i?dot(-15,0,8,rose):'')))+track(0,n-2,14),
      '可组成 '+m+' 个 '+(i?'CO₂':'CO')+' 分子。以相同氧原子数比较，两种模型相差 '+(n-Math.floor(n/2))+' 个完整分子。'];
  }];
  const dissolved=(start)=>['图中以蓝点代表水背景，灰红组合代表溶解的 CO₂，绿框表示有 H₂CO₃ 形成的记录。调整示意数量，粒子数不代表实际平衡比例。',[R('含碳粒子数',2,12,9,'个'),C('阶段',['仅示意溶解','少量反应'],start)],([n,k])=>[
    head('水中含碳粒子 · 计数模型')+rect(26,48,308,109,sky,9)+repeat(50,j=>dot(40+(j*29)%280,59+(j*31)%83,2,blue))+
      repeat(n,j=>place(65+76*(j%4),68+35*Math.floor(j/4),j===0&&k?tag(0,0,'H₂CO₃',68,mint):dot(0,0,11,slate)+dot(14,0,8,rose)+dot(-14,0,8,rose)))+track(0,n-2,10),
    'CO₂ '+(n-k)+' 个，H₂CO₃ '+k+' 个，含碳总数 '+n+'。'+(k?'出现新物质有化学变化。':'只记录溶入不能证明有新物质。')]];
  const carbon=(q)=>['切换碳原子连接模型。拖动层间位移，观察片层和三维网络在相同示意力下的区别。仅为连接与滑移示意，忽略真实键角。',[C('示意',['石墨层状','金刚石网状'],q),R('推动档',0,6,3,'档'),C('显示',['连线','仅原子'])],([i,n,k])=>{
    const P=(a,b)=>[46+42*b+(i?14*(a%2):n*3*(3-a)),63+26*a+7*(b%2)];
    return [head(i?'三维网络投影':'片层相对滑移')+repeat(4,a=>repeat(6,b=>{
      const [x,y]=P(a,b);return (!k&&b<5?line(x,y,...P(a,b+1),teal,3):'')+(!k&&i&&a<3?line(x,y,...P(a+1,b),blue,3):'')+dot(x,y,8,ink)+dot(x-2,y-3,2,slate);
    }))+vector(39,42,n*18,0)+track(1,n,6),
      '两图各含 24 个碳原子标记。'+(i?'网络联结，示意层间滑移为 0。':'层与层可相对滑动，本图相邻层错开 '+3*n+' 格。')];
  }];
  const shell=()=>['切换轮廓，拖动旋转角，比较碳网格的边界。只展示几何拓扑，不据此计数真实碳原子或化学键。',[C('形状',['笼','管','片']),R('绕中心转角',-25,25,0,'°')],([k,a])=>[
    head(['闭合外壳','中空管壁','平面片层'][k])+place(180,102,k===0?dot(0,0,56,wash,teal,3)+repeat(3,j=>oval(0,0,14+15*j,55,'none',teal,2)+oval(0,0,55,12+15*j,'none',blue,1)):k===1?
      rect(-76,-36,152,72,wash,0,blue,2)+repeat(6,i=>oval(-76+30*i,0,11,36,i===5?mint:'none',teal,2))+repeat(4,i=>line(-76,14*i-21,74,14*i-21,blue,1)):frame(-74,-32,148,64,8,4,teal),1,a)+track(1,a+25,50),
    '旋转 '+a+'° 后，'+['仍无开口。','仍能找到两个端口。','仍有暴露的片层边缘。'][k]]];
  const filter=(name,names,one,x,two,y,q=1)=>['点击条件卡片，保留满足所有已选条件的候选。灰色条表示被排除，先比较单条资料再求交集。',[C(one,['暂不采用','纳入'],q===2?0:1),C(two,['暂不采用','纳入'],q===0?0:1)],([i,j])=>{
    const good=names.map((_,k)=>(!i||x.includes(k))&&(!j||y.includes(k)));
    return [head(name+' · 余 '+good.filter(Boolean).length+' 项')+repeat(2,k=>tap(k,1-(k?j:i),tag(95+170*k,59,[one,two][k],159,(k?j:i)?mint:fog)))+repeat(names.length,k=>{
      const z=360*(k+.5)/names.length;
      return (i&&x.includes(k)?line(95,74,z,133,blue,2):'')+(j&&y.includes(k)?line(265,74,z,133,orange,2):'')+tag(z,146,names[k],328/names.length,good[k]?ocean:fog,good[k]?paper:ink);
    }),'仍可能的候选为 '+(names.filter((v,k)=>good[k]).join('、')||'无，需核查条件')+'。'+(good.filter(Boolean).length===1?'仅在本表候选内可区分。':'不能唯一确定。')];
  }];
  const exception=(name,claim,yes,no,q=0)=>['检验“'+claim+'”。按顺序加入样本记录，观察全称判断是否仍然成立。切换限定语，比较证据范围。',[C('档案',['仅甲','甲和乙','仅乙'],q),C('断言',['全部如此','有的如此'])],([i,k])=>{
    const t=i===1?2:1,one=i!==2,two=i!==0;
    return [head(name+' · '+(k?'有的':'全部'))+repeat(2,j=>tap(0,j?(two?0:1):(one?2:1),tag(180,66+53*j,[yes,no][j],270,(j?two:one)?j?peach:mint:fog)))+words(180,173,t+' 项记录 · 反例 '+Number(two)),
      (k?(one?'甲作为存在实例，当前支持。':'未提供相符实例。'):(two?'发现一个反例，应缩小断言范围。':'目前样例相符，但不能证明全部。'))];
  }];
  const network=(name,labels,edges,q)=>['每个箭头表示前者排在后者之前。逐步展开证据，点选要核对的一对对象。只有能沿同向箭头到达，才可推得先后。',[R('可用关系',1,edges.length,edges.length,'条'),C('核对对象',labels.map((v,i)=>v+' 与 '+labels[(i+1)%labels.length]),q)],([n,k])=>{
    const pairs=edges.slice(0,n),pos=labels.length===3?[[76,128],[180,55],[284,128]]:[[64,61],[270,61],[270,134],[64,134]],reach=(a,b)=>pairs.some(([i,j])=>a===i&&(b===j||reach(j,b))),j=(k+1)%labels.length;
    return [head(name+' · '+n+' 条')+pairs.map(([i,j])=>{
      const [x,y]=pos[i],[a,b]=pos[j],d=Math.hypot(x-a,y-b),u=(a-x)/d,v=(b-y)/d;
      return arrow(x+u*35,y+v*35,a-u*35,b-v*35,teal,3);
    }).join('')+repeat(labels.length,i=>tap(1,i,tag(...pos[i],labels[i],61,i===k||i===j?mint:paper)))+track(0,n-1,edges.length-1),
      labels[k]+' 与 '+labels[j]+'，'+(reach(k,j)?'前者在先。':reach(j,k)?'后者在先。':'目前两者之间顺序待定。')];
  }];
  const hydrogen=(rows,q)=>['查看活动性顺序表的截段。滑动选中单项，再切换是否显示氢参照。标号表示位置，不是定量活泼程度。',[R('表内位置',1,rows.length,q,''),C('计数',['全部位置','只数金属'])],([n,k])=>{
    const t=rows[n-1],h=rows.indexOf('H');
    return [head('顺序 · 由强到弱')+vector(33,64,293,0,teal)+repeat(rows.length,i=>tap(0,i+1,tag((i+.5)*360/rows.length,105,rows[i],310/rows.length,n-1===i?ocean:rows[i]==='H'?peach:wash,n-1===i?paper:ink)))+words(180,147,(k?'金属':'位置')+' '+(rows.length-(k&&h!==-1?1:0)))+track(0,n-1,rows.length-1),
      '第 '+n+' 项 '+t+(t==='H'?' 是非金属参照。':h<0?'。':n-1<h?' 排在氢之前。':' 排在氢之后。')];
  }];
  register([
    ["beijing9-lower-oxide-elements","用元素清单读铁锈资料中的物质名称","铁锈变化的解释涉及铁的氧化物与含铁化合物。",'formula','铁的化合物',[['Fe₂O₃',{Fe:2,O:3}],['FeCl₃',{Fe:1,Cl:3}]]],
    ["separate-carbon-dioxide-and-carbon-monoxide-by-composition-provenance-and-relevant-sensors","按化学式、形成条件与检验范围分辨两种碳的氧化物","CO 与 CO₂ 都含碳、氧，原子计数和性质不同。含碳燃料燃烧不充分时可能出现无色无味且有毒的一氧化碳。二氧化碳有与水或石灰水作用等不同性质。观察气体外观或测一种气体不能替代对另一种的检验。",'formula','碳的氧化物',oxide],
    ["hujiao-nine-upper-folio-116","区分一氧化碳与二氧化碳符号","两种碳氧化物的名称和符号说明组成差异。",'formula','碳氧符号',oxide,1],
    ["lime-names","用主要成分区分石灰石、生石灰与熟石灰","石灰石、生石灰和熟石灰名称相近，主要成分依次是碳酸钙、氧化钙和氢氧化钙。分类时先核对化学式再判断物质类别。",'formula','石灰类',limeSet],
    ["beijing9-lower-alias","校对熟石灰与石灰石的名称卡","俗称连线题提示外形相近的名称可能对应不同物质。",'formula','名称与组成',limeSet,2],
    ["hujiao-nine-upper-folio-146","比较石灰石成分和生石灰的元素清单","石灰石与生石灰等材料说明常见名称背后的组成。",'formula','石灰石与生石灰',limeSet,1,2],
    ["soda-formula-difference","配对苏打与小苏打的俗名、化学式和用途","常见盐续表中，碳酸钠与碳酸氢钠名称相似。逐项核对氢元素和钠原子个数，可以把两种盐的记录分开。",'formula','苏打',soda,1],
    ["beijing9-lower-baking","区分碳酸钠与碳酸氢钠的组成","资料介绍名称相近的两种钠盐，读式时应留意氢与钠的计数。",'formula','钠盐组成',soda,0,2],
    ["ethanol-formula-hydrogen","按结构简式核对乙醇中全部氢原子","乙醇写作C₂H₅OH时，氢在式中两个位置出现。计数时要将H₅与末尾没有下标的H合并。",'formula','乙醇',[['C₂H₅OH',{C:2,H:6,O:1}],['C₂H₆O',{C:2,H:6,O:1}]]],
    ["beijing9-lower-citrate","读柠檬酸分子式中的下标","饮料资料列出柠檬酸的化学式，支持原子数分析。",'formula','柠檬酸',[['C₆H₈O₇',{C:6,H:8,O:7}],['水 H₂O',{H:2,O:1}]]],
    ["hujiao-nine-upper-folio-106","从色素分子式核对多组模型球数","蓝莓色素的化学式练习涉及多种原子的数量。",'formula','部分原子摘录',[['仅计 C₁₅',{C:15}],['仅计 C₁₅H₁₁',{C:15,H:11}]],1,4],
    ["nitrogen-label-ammonium","区分含氮成分和含铵根的成分","常用肥料表把多种物质列入氮肥，表后另说明铵根离子。化学式中有氮元素不等于物质含有铵根。",'formula','含氮成分',[['尿素 CO(NH₂)₂',{C:1,O:1,N:2,H:4}],['氯化铵 NH₄Cl',{N:1,H:4,Cl:1}]]],
    ["beijing-nine-upper-bj-oxides","按分子中氧原子数区分两种碳氧化物","一氧化碳和二氧化碳都只含碳、氧两种元素，但单个分子的组成不同，不能因颜色相似就把它们当作同一种气体。",'oxCount',6,0],
    ["beijing-nine-upper-bj-dissolve","区分二氧化碳溶解和碳酸的形成","二氧化碳进入水中时，既可以有二氧化碳分子分散其中，也有部分分子参与反应形成碳酸，两种描述可以同时成立。",'dissolved',0],
    ["hujiao-nine-upper-folio-144","区分二氧化碳溶解与形成碳酸","本页以变色资料联系溶解过程与新物质形成。",'dissolved',1],
    ["connect-carbon-allotrope-structure-to-property-evidence-and-intended-use","用结构和性能证据解释不同碳单质的用途","金刚石和石墨都由碳元素组成，碳原子的连接和排列有差异，因此硬度、导电性等可不同。使用材料要检查真实样品及目标条件，不能由元素名称推出所有性质。",'carbon',1],
    ["hujiao-nine-upper-folio-21","将石墨和金刚石的用途对应到性质","两种碳单质的应用图联系结构与使用要求。",'carbon',0],
    ["hujiao-nine-upper-folio-22","区分碳元素相同与结构相同","金刚石研究资料引出同种元素构成的不同单质。",'carbon',1],
    ["distinguish-a-carbon-cage-tube-and-sheet-from-explained-model-views","从结构图的开口与连通辨认碳笼、碳管和碳片","有相同元素标签的结构可连接成不同形状。笼是闭合外壳，教材示意的管在端向可见管口，单层片则在面内延伸。比较图示要交代观看方向。",'shell'],
    ["narrow-a-stated-substance-candidate-set-with-discriminating-physical-properties","在给定候选范围内用物性差异缩小判断","两种物质可能有相同的颜色和通常物态，这些共性不能单独区分它们。在题给候选及相同条件内，若某条性质记录只与一个候选相符，可以在这个范围内缩小判断。不能把有限候选表的结论推广到所有未知物质或混合物。",'filter','两种金属',['铁','铝'],'银白色',[0,1],'铁磁性',[0],0],
    ["avoid-reversing-a-many-to-one-chemistry-map-from-a-shared-product","在物质关系图中识别同一产物对应的多条来路","单元整理图把多类反应物沿不同箭头连到可部分相同的产物，体现箭头方向与类别。",'filter','共同产物 P',['甲与乙','丙与丁'],'产物为 P',[0,1],'原料有丙',[1],0],
    ["salt-property-nondiagnostic","用共同溶解性检查一个鉴别判断","习题提出纯碱中可能混有食盐。两种盐都能溶于水，所以样品完全溶解不能单独证明没有食盐。",'filter','足量水中',['纯碱','食盐'],'都可溶',[0,1],'含碳元素',[0],0],
    ["beijing-nine-upper-shared-evidence","用共同预测和独有预测筛选候选物","候选成分可能单独存在，也可能共同存在。一条阳性证据有时只能排除其中一种情况。",'filter','成分检索',['仅甲','仅乙','两者都有'],'含碳元素',[0,2],'确认含乙',[1,2],0],
    ["hujiao-nine-upper-folio-161","区分性质观察与气体比较的结论","二氧化碳性质表和讨论比较不同气体的表现。",'filter','气体外观',['氧气','二氧化碳'],'通常无色',[0,1],'分子含碳',[1],0],
    ["find-the-intersection-of-two-qualitative-colour-records","取两张颜色对照卡的交集并保留未分开的候选","复习第3题表同时保留多种参照的显色结果，同一列颜色可由不同参照给出，颜色需要逐项对照。",'filter','两张色卡',['甲','乙','丙'],'U 见蓝色',[0,1],'V 见黄色',[1,2]],
    ["flower-color-candidates","从花汁对照表找出同色样品的判断边界","表中食盐水和蒸馏水对应相同的花汁颜色，另外两种碱性样品也有共同颜色。反查未知样品时要保留同色的所有候选。",'filter','同色花汁',['食盐水','蒸馏水'],'均显黄色',[0,1],'含氯化钠',[0],0],
    ["beijing9-lower-indicator-scope","用图例约束天然色素的判断范围","多种植物色素与变色照片提示不同指示材料要分别查图例。",'filter','两种模拟色素',['样品 A','样品 B','样品 C'],'图例甲 · 红',[0,2],'图例乙 · 红',[0,1],2],
    ["acid-class-vs-solution-lookup","把溶液酸碱性和溶质类别分作两个问题","单元导读把溶液酸碱性、常见酸碱及盐分别列出。判断溶液呈碱性与确认溶质属于碱，所需证据不同。",'filter','水溶液分类',['小苏打','氢氧化钠','食盐'],'属于盐',[0,2],'水溶液呈碱性',[0,1]],
    ["classify-common-acids-and-bases-by-aqueous-ion-evidence-and-formula-context","用水溶液中的特征离子辨认常见酸与碱","在课内常见强酸与碱的水溶液模型中，酸的特征与氢离子有关，碱的特征与氢氧根离子有关。写有 H 的物质可能是水或其他类型，呈碱性的溶液也可能由某些盐配成。应该区分溶质所属类别和它的水溶液性质。",'filter','简化离子清单',['盐酸','氯化钠溶液','稀硫酸'],'列有 H⁺',[0,2],'列有 Cl⁻',[0,1]],
    ["acid-ion-overlap","用两份离子清单找出酸的共性与差异","按初中简化模型，盐酸和稀硫酸都含有氢离子。比较阴离子可找出两份清单的差别，不能只按共同离子确定具体是哪种酸。",'filter','离子共性',['H⁺','Cl⁻','SO₄²⁻'],'盐酸列出',[0,1],'稀硫酸列出',[0,2]],
    ["compare-two-common-alkalis-by-distinguishing-solubility-from-characteristic-reactions","从溶解情况和反应记录区分氢氧化钠与氢氧化钙","氢氧化钠易溶于水，氢氧化钙在水中的溶解度较小。二者形成的水溶液都可表现碱性，已溶量与是否表现碱性是不同问题。选择材料须同时看组成、所需性能和化学品安全条件。",'filter','同温碱样',['氢氧化钠','氢氧化钙'],'清液呈碱性',[0,1],'仅微溶',[1],0],
    ["beijing9-lower-alternative","为气体变化保留替代解释","方法栏讨论如何在不明显的变化中寻找新物质证据。",'filter','气相减少',['溶入液体','生成新物质','两者并存'],'气相减少',[0,1,2],'确认有新产物',[1,2],0],
    ["repair-an-all-metals-claim-with-one-documented-counterexample","用一个有依据的反例把“所有金属性质都相同”改准确","小节习题要求用实例改正若干把所有金属看作色泽、导电性或其他物性均相同的说法。",'exception','金属外观','所有金属银白色','甲 · 银白铝','乙 · 紫红铜'],
    ["beijing9-lower-exception","用导电塑料修正绝对判断","导电塑料的资料提供反例，可检查对常见塑料的概括。",'exception','塑料导电记录','塑料都不导电','甲 · 绝缘塑料','乙 · 导电塑料',1],
    ["hujiao-nine-upper-folio-13","用透明材料检验唯一性说法","节末练习从生活实例检验材料性质的概括。",'exception','透明材料','透明材料都是玻璃','甲 · 透明玻璃','乙 · 透明塑料'],
    ["beijing9-lower-colour-salt","从不同晶体图修正盐的外观印象","多种盐的图片展示色泽差异，可用名称和组成核对分类。",'exception','盐晶体颜色','盐都是白色','甲 · 白色食盐','乙 · 蓝色胆矾',1],
    ["hujiao-nine-upper-folio-182","检验关于钢材性能的绝对说法","材料应用和练习提醒注意金属材料之间的差别。",'exception','钢材硬度示例','钢材硬度都为 6 格','甲 · 6 格','乙 · 9 格'],
    ["beijing9-lower-generalize","把酸的个别性质和共同性质分开","两种酸的资料用于讨论如何从代表物归纳类别性质。",'exception','酸样颜色示例','酸溶液都与甲同色','甲 · 无色','乙 · 有色酸样（假设）'],
    ["acid-generalization-check","区分由同类物质提出的猜想和已支持的共性","本页方法栏从个别物质的已知性质出发提出同类猜想，再查其他成员的独立证据。结论范围要与验证过的对象对应。",'exception','共性检验示例','所有样品具有性质 P','甲 · 具有 P','乙 · 假设不具 P'],
    ["beijing9-lower-class-logic","在类别研究图里定位预测与证实","方法图从类别认识走向性质预测，提示预测仍需证据。",'archive','酸类推测','类比材料','已有同类资料','目标样品报告','该样性质','所有成员都相同'],
    ["infer-a-partial-metal-activity-order-from-displacement-of-metal-ions","用金属和盐溶液的置换证据建立相对活动性顺序","在适用的水溶液体系中，一种金属单质可把较不活泼金属从相应盐溶液中置换出来。看到固体沉积后还需核对其身份。把各成对结果连成顺序，再检查有没有资料空缺或互相矛盾。",'network','置换证据',['甲','乙','丙'],[[0,1],[1,2]],2],
    ["infer-incomplete-metal-order","把金属比较资料能确定的次序与待定次序分开","活动性比较练习常把几条信息写在一起。如果只知道两种金属都排在第三种之前，它们彼此的次序仍有两种可能。",'network','相对次序',['甲','乙','丙'],[[0,1],[0,2]],1],
    ["beijing9-lower-partial-order","用有限记录区分可排与待定的次序","综合题包含多种金属的记录，比较时应辨认已知和未知关系。",'network','已知在丙前',['甲','乙','丙'],[[0,2],[1,2]],0],
    ["test-a-complete-metal-order-against-each-independent-record","逐条用已归纳的纸面约束校验材料排序","习题从多条不同比较结果归纳材料的相对顺序，本组直接使用抽象的已归纳关系。",'network','排列约束',['W','X','Y','Z'],[[1,2],[2,3],[0,1]],3],
    ["use-hydrogen-as-order-marker","在活动性顺序中分清参照位置与金属种类","金属活动性顺序表把氢放在括号中作为比较位置。按这个位置给金属分组时，不应把氢计入金属种数。",'hydrogen',['Fe','Sn','Pb','H','Cu','Hg'],4],
    ["beijing9-lower-series","把活动性顺序中的氢当作参照","顺序表包含非金属参照项，位置先后与物质分类要分开读。",'hydrogen',['Zn','Fe','H','Cu','Ag'],3],
    ["hujiao-nine-upper-folio-183","从活动性顺序读出相对关系","节末问题把物质转化与金属活动性联系起来。",'hydrogen',['锌','铁','铜'],2],
    ["order-metals-relative-to-hydrogen-using-comparable-acid-evidence","按可比的稀酸反应记录判断金属相对氢的位置","在常见初中比较中，处在氢之前的适用金属与指定稀非氧化性酸反应可产生氢气。金属表面、酸条件和测量范围会影响现象。只观察某两种都产生气体，并不能直接排出两种的相对顺序。",'archive','活动性记录','同条件记录','样品有反应','产物鉴别','确认为氢气','所有反应快慢'],
    ["separate-metal-activity-predictions-from-recorded-verification","把金属活动性预测与验证记录分栏","第14页的方法导引把已有信息、对物质性质的预测、实验设计和验证分开。题组使用假想的课堂记录，检验预测和所得观察能否分别回查。",'archive','活动性预测','顺序表','预测能置换','观察档案','实际析出','任何条件都反应'],
    ["hujiao-nine-upper-folio-176","为金属活动性比较保留条件","多种金属的表现对照说明需要相同的比较口径。",'archive','限定性记录','条件栏','仅所列条件','观察栏','未见变化','绝不反应',1]
  ],{formula,oxCount,dissolved,carbon,shell,filter,exception,network,hydrogen,archive});
  // Safety records use only desk-based review. Each set separates the
  // student role from authorized professional action.
  const duty=(name,where,sign,response)=>['将'+name+'的纸面资料组成报告。在图上开启场所、观察和职责三栏，核实资料缺口。遇险听从现场疏散指令，勿自行处置。',[C('场所',['未记','已记'],1),C('已见信息',['未记','已记'],1),C('学生职责',['待确认','已确认'])],v=>[
    head(name+' · 报告 '+sum(v)+' / 3')+repeat(3,j=>{
      const y=64+j*48,x=51+26*j;
      return (j?line(x-26,y-35,x,y-12,teal,3):'')+tap(j,1-v[j],dot(x,y,14,v[j]?forest:slate)+words(x,y+5,v[j]?'✓':j+1,25,paper)+tag(215,y,[where,sign,response][j],193,v[j]?mint:fog));
    }),'已核对 '+sum(v)+' 项。'+(sum(v)===3?'信息齐全。':'待补 '+['场所','事实','本人职责'].filter((_,i)=>!v[i]).join('、')+'。')+'本场景提示为'+response+'。']];
  const apparatus=(name,parts,j)=>['逐幅核对'+name+'的引线。切换图号，相同字母可能落到不同部位。再选功能，按图中轮廓确认对象。',[C('图号',['图一','图二']),C('标号',['A','B','C'],j),C('图例',['名称','功能'])],([a,b,c])=>{
    const tools=[
      ['支架立柱','固定和支持',58,74],['支架底座','保持稳定',50,141],['试管','容器',119,104],['量筒','读体积',176,85],
      ['天平','称量质量',282,124],['试管架','支撑试管',124,131],['玻璃棒','引流',212,83],['夹持件','固定试管',92,69]
    ],i=parts[(a+b)%3],[t,f,x,y]=tools[i];
    return [head(name+' · 图'+(a?'二':'一'))+rect(27,135,69,14,slate,3)+rect(54,51,8,86,slate,2)+line(60,69,126,69,clay,6)+
      path('M108 52V111Q119 133 130 111V52',sky,ocean,2)+rect(99,125,46,10,clay,3)+line(104,91,104,127,clay,4)+line(132,91,132,127,clay,4)+line(102,92,135,92,clay,3)+
      rect(163,55,25,83,sky,1,ocean,2)+repeat(8,k=>line(175,64+9*k,188,64+9*k,ocean,1))+rect(154,138,43,8,slate,2)+line(211,49,216,136,sea,6)+
      rect(237,115,99,30,fog,4,slate,1)+rect(248,121,76,17,ink,2)+rect(250,103,72,10,slate,3)+pin(x,y)+line(x,y,278,59,rose,2)+tag(280,59,'ABC'[b],49,rose,paper)+tag(181,177,c?f:t,221,mint),
      '图'+(a?'二':'一')+' 的 '+'ABC'[b]+' 指向'+t+'，用于'+f+'。'];
  }];
  const required=(name,titles,v)=>['模拟核查'+name+'的必要条件。点击每格切换已满足、缺失和未记录。只根据同一行判断，不做实际试验。',titles.map((s,i)=>C(s,['缺失','具备','未记录'],v[i])),s=>{
    const m=s.filter(x=>x===1).length,t=s.includes(0)?'缺条件':s.includes(2)?'证据不足':'条件齐备';
    return [head(name)+repeat(s.length,j=>{
      const x=360*(j+.5)/s.length;
      return line(x,102,180,155,s[j]===1?teal:fog,4)+tap(j,(s[j]+1)%3,tag(x,64,titles[j],320/s.length)+tag(x,100,['缺失','具备','未知'][s[j]],320/s.length,[peach,mint,fog][s[j]]));
    })+tag(180,162,t,158,ocean,paper),'已确认 '+m+' / '+s.length+' 项。'+(s.includes(0)?'必要条件缺失。':s.includes(2)?'未记录不等于不存在。':'所有列出的必要条件均已满足，进一步结论取决于模型。')];
  }];
  const compareProof=(name,varied,base,contrast,confound,u,x,y,z)=>['比较'+name+'中的纸面记录。甲固定，切换乙和丙，再勾验是否控制了'+confound+'。数值为对照示例。',[C('与甲配对',['乙','丙']),C('条件记录',['展示','遮挡'])],([k,l])=>[
    head(name+' · '+u)+repeat(3,j=>{
      const y0=63+48*j;
      return tag(61,y0,label(j)+' '+(j?contrast:base),105,j===0||j===k+1?mint:paper)+tag(184,y0,l?'未知':j===2?'另一个条件':'条件相同',126,l?fog:j===2?peach:mint)+tag(304,y0,[x,y,z][j],76,wash);
    }),'比较 '+varied+'，两项相差 '+round(abs(x-(k?z:y)))+u+'。'+(l?'缺少'+confound+'记录。':k?confound+'也改变，不能单独归因。':'已知其他条件一致，支持本组对比。')]];
  const energyRoute=(name,nodes,q)=>['沿'+name+'的图示追踪能量。点击正在核对的箭头，以 100 份输入比较主输出和其他去向。分配比例均为假设。',[C('环节',nodes.slice(1).map((_,i)=>nodes[i]+' → '+nodes[i+1]),q),R('本段主输出',0,100,76,'%')],([j,r])=>{
    const d=280/(nodes.length-1);
    return [head(name)+repeat(nodes.length,i=>(i?tap(0,i-1,vector(40+d*(i-1)+32,75,d-64,0,j===i-1?rose:slate,3)):'')+tag(40+d*i,75,nodes[i],77,i===j||i===j+1?mint:paper))+bar(30,116,300,r,100,teal,orange,22)+track(1,r,100),
      nodes[j]+' → '+nodes[j+1]+'。主输出 '+r+' 份，其他去向 '+(100-r)+' 份，总计仍为 100 份。'];
  }];
  const clouding=(q)=>['依次查看吸湿记录与表面液相记录。改变吸水质量，判断仅有质量变化时能否确认潮解。',[R('吸水质量',0,6,2,'g'),C('表面记录',['未查','未见液相','确认自身溶液'],q)],([n,k])=>[
    head('原固体 20 g · 现 '+(20+n)+' g')+cup(180,148,164,k===2&&n?8+n*6:2,sea)+grains(180,145,28,sand)+repeat(n,j=>dot(120+24*j,72+9*(j%2),6,blue))+track(0,n,6),
    '吸水 '+n+' g，'+(n?k===2?'出现自身溶液，支持潮解。':'缺少自身溶解成液相的证据。':k===2?'两份记录冲突，请复核。':'未记录吸水。')]];
  const moisture=(d)=>['对比'+d+'的两个表面，切换覆盖层连续性和成分，观察通道是否连通。',[C('覆盖层',['连续','局部破损']),C('资料',['未知成分','致密氧化铝'],1)],([g,s])=>[
    head('表面剖面 · 仅示意')+rect(24,97,312,55,slate,4)+rect(24,73,g?128:312,23,s?mint:fog,3)+(g?rect(209,73,127,23,s?mint:fog,3):'')+
    repeat(5,i=>vector(60+60*i,46,0,i===2&&g?57:23))+words(180,139,'铝基体',110,paper),
    '示意的五条路径中 '+g+' 条直达基体。'+(s?'致密连续的氧化铝层有保护作用。':'仅看覆盖不能确定成分。')]];
  register([
    ["read-chemical-hazard-labels-and-recognize-when-a-school-operation-must-stop","按危险标志和操作条件识别何时应停止化学实验","实验安全先查样品标识、风险和适用操作条件。缺失标签、玻璃器件损坏、装置异常或洒出样品时，先停止对应操作并按课堂要求告知教师。标签只能约束已确认身份的样品，不能由外观猜测危险性。",'duty','无标识液体','实验台','标签脱落','不接触并报告'],
    ["hujiao-nine-upper-folio-26","从场所和标识判断何时应先求助","实验室介绍强调遵守规则与辨认器材。",'duty','不明容器','实验室','瓶身无标签','保持距离并报告'],
    ["hujiao-nine-upper-folio-115","读场所警示并选择安全回应","本页危险情境材料强调识别潜在风险和遵守警示。",'duty','场所警示','校外参观','禁止入内标识','止步听从引导'],
    ["hujiao-nine-upper-folio-118","识别专业处置与学生应对边界","插图用消防人员的行动说明专业救援情境。",'duty','专业处置','消防资料','专业人员操作','不模仿并远离'],
    ["hujiao-nine-upper-folio-119","在疏散情境中识别优先事项","火险应对图文强调保持镇定与有序避险。",'duty','疏散情境','校园','收到疏散指令','按指引及时撤离'],
    ["hujiao-nine-upper-folio-121","审核安全判断中绝对化的说法","节末练习审视日常安全认识能否成立。",'duty','记录范围','指定场所','仅有单一场景','不推广到其他环境'],
    ["hujiao-nine-upper-folio-199","辨别教材图示和实际操作许可","附录用多幅插图归纳实验室中的不同任务。",'duty','图示边界','课后阅读','教材示意图','只看资料不仿做'],
    ["hujiao-nine-upper-folio-201","将实验室规则落实到每个人的职责","附录的实验规则兼顾秩序和减少环境污染。",'duty','公共器材','实验室','仪器已破损','停用并告知教师'],
    ["hujiao-nine-upper-folio-202","从安全要求识别不当感官判断","附录列明接触药品和处置废物时应遵守的要求。",'duty','未知液体','样品区','说明缺失','不闻不尝并报告'],
    ["match-instrument-parts-to-their-functions-in-an-appendix","把附表中的支撑、引流与量取任务分开","常用仪器续表列出铁架台、漏斗和玻璃棒等。按用途栏区分支撑、引流和直接量取体积等任务。",'apparatus','支持与量取',[0,6,3],0],
    ["beijing-nine-upper-vessel-role","按图例区分容器名称与实际用途","教材的仪器图附有名称和作用说明。整理图片时，器材类别和这一次承担的任务要分别核对。第14页列出试管、烧杯和集气瓶等容器。练习要求区分容器名称、实际用途与测量记录所需的精度。",'apparatus','部件用途',[2,0,5],0],
    ["beijing-nine-upper-inventory-tags","复核仪器清单中的名称和类别","按用途整理清单，先检查每件物品的原标签，再比较总数。两件物品错放可能使各类数量看起来仍然正确。第22页要求核对试剂标签和量取操作。配套题分别检查样品身份与量筒读数是否可追溯。",'apparatus','仪器类别',[3,7,4],1],
    ["beijing-nine-upper-diagram-labels","从装置示意图中辨认标号的指向","读多幅示意图时，要在各自的图例内核对编号。同一个字母可能在两张图上指向不同对象。第62页要求按图号选择发生和收集装置。配套题给出独立图例，依据气体性质和取样记录判断装置用途。",'apparatus','同号异图',[2,0,1],0],
    ["hujiao-nine-upper-folio-56","读图核对器材标签的指向","图示练习中多件仪器的名称须与图中位置对应。第56页要求辨认发生装置并分析氧气样品不纯的原因。器材位置能帮助确定样品来源，纯度要看收集时段和检测资料。",'apparatus','底座引线',[0,1,7],1],
    ["hujiao-nine-upper-folio-154","用字母和引线核对玻璃仪器图","练习中的多幅图以字母和器材名称标出局部。第154页要求根据候选气体选择区分依据。字母标记必须与本图图例、取样记录以及对应的现象一起读。",'apparatus','图号与字母',[2,3,6],0],
    ["hujiao-nine-upper-folio-197","从常用仪器图识别称量任务","附录仪器图并列托盘天平和多种玻璃容器。",'apparatus','质量与体积',[3,4,2],1],
    ["hujiao-nine-upper-folio-198","根据器材图注区分单件与组合","附录图片标出试管、试管架和其他器材名称。第198页并列展示试管和试管架等器材。试管架可标示位置，判断样品与对照的现象还要使用各支试管的记录。",'apparatus','试管与支架',[2,5,0],1],
    ["combustion-evidence","区分燃烧条件与灭火措施","常见燃烧要有可燃物、与氧化剂接触，并达到着火所需的温度。使必要条件缺失可抑制燃烧。",'required','燃烧条件',['可燃物','氧气条件','温度条件'],[1,0,1]],
    ["infer-a-burning-condition-from-paired-classroom-records-and-confound-checks","从燃烧对照记录判断哪一个必要条件受到检验","讨论常见燃烧的条件时，可用已经提供的课堂演示或仿真数据检验可燃物、氧气、温度等条件。只有控制住未考察的因素，相反现象才支持对该条件的判断。每组测试的结论要说明比较的是哪一项。",'required','对照记录',['同种可燃物','同一气氛','温度达要求'],[1,1,0]],
    ["distinguish-a-necessary-condition-from-a-sufficient-set","区分某一条件必需与只有它就足够","条件关系图把多项要求放在一起。某条件缺少时现象不出现，并不说明只满足这一项就一定出现。",'required','同时具备',['甲','乙','丙'],[1,0,0]],
    ["beijing-nine-upper-necessary-set","区分必要条件与单项充分条件","分析燃烧条件表时，若结论要求多个条件同时满足，单独看其中一项会遗漏反例。",'required','双条件',['甲','乙'],[1,0]],
    ["beijing-nine-upper-factor-grid","检查多个条件是否来自同一组记录","因素分析表中，相同的一列代表同一项因素。要检验若干条件同时成立，需逐行检查。",'required','同一记录',['条件 A','条件 B'],[1,1]],
    ["distinguish-missing-condition-records-from-known-absence","在必要条件图中区分未记录和已确认缺失","条件关系图中的多个分支可能同时指向一个结果。判断某一条件的作用时，应限制结论的适用情境。",'required','未记项',['条件一','条件二','条件三'],[1,1,2]],
    ["choose-a-collection-method-by-gas-solubility-water-reactivity-and-relative-density","按气体在水中的行为与相对密度选择收集原理","收集气体可以利用排水或排空气。前者适用于不易溶于水且不与水反应的气体。排空气时根据气体与空气的密度比较来选择容器朝向和气流路径，还要关注气体混合及目标纯度。这里只比较给定的课堂装置示意和观测记录。",'required','排水原理适用性',['难溶于水','不与水反应'],[1,1]],
    ["check-a-chemical-experiment-with-a-blank-and-a-known-reference","用空白样和已知对照核对定性化学检测","空白样尽量保留操作和介质，只缺目标物。已知阳性样含有目标物，用来确认当前条件能读出信号。未知样的结果只有在主要对照正常时才容易解释；干扰也可能要求调整检测方法。",'compareProof','显色对照','样品作用','空白','样品','背景','色阶',0,6,4],
    ["distinguish-an-experimental-result-from-a-claim-outside-the-tested-range","用重复和条件范围限制化学探究结论","受控实验可说明在指定条件、材料、仪器精度和重复范围内得到什么结果。测得趋势不能没有证据就外推到所有条件，偶然异常也不能直接删除。优先复查原始记录，再用相同与新条件的对照检验。",'compareProof','变化快慢','温度','20 ℃','30 ℃','样品量','秒',30,22,18],
    ["keep-viewing-colour-changes-separate-from-sample-changes-in-image-records","用同一观察条件区分画面颜色变化和样品颜色变化","比较照片时核对照明或拍摄设置。可比较的颜色记录属于观察证据，物质身份仍另有检验依据。",'compareProof','照片判断','观测时刻','前照','后照','光源','蓝度格',2,2,8],
    ["hujiao-nine-upper-folio-4","对照不同位置的显色记录","微观运动的探究并排记录不同样品的颜色表现。",'compareProof','位置显色','位置','左','右','初色','色阶',1,5,8],
    ["beijing9-lower-tea","比较茶汤色泽与浓度所需的条件","章首页展示不同茶汤，色泽只能提供浓度线索。",'compareProof','同种茶汤','含量','较低','较高','光程','色阶',3,6,4],
    ["separate-oxygen-supporting-oxidation-from-being-a-fuel","用物质的角色判断氧气助燃与燃料燃烧","在常见燃烧体系中，可燃物与氧气反应。氧气支持燃烧且会被消耗。判断某一成分的角色，要改变相应条件或核查反应物，不能仅根据出现了火焰就把所有参与物列成燃料。",'compareProof','氧气角色','氧含量','常规','较高','燃料量','现象格',4,6,9],
    ["verify-collected-oxygen-by-a-reference-observation-and-a-sampling-control","用参考样和取样位置核对氧气检验记录","常见课堂检验可将富含氧气的样本与普通空气作对照，由带火星木条的表现获取助燃性的证据。检验样本的性质与在指定位置查看气体是否已到达，回答的问题不同。用已有的教师演示结果或仿真学习时，也要记录取样位置与对照。",'compareProof','参考与未知样','样品身份','参比','待测','记录位置','响应格',1,1,0],
    ["compare-carbon-dioxide-generation-evidence-by-source-gas-identity-and-conversion-boundary","用反应物来源、气体鉴别和系统边界评价二氧化碳制取记录","教材说明适宜的碳酸盐与酸作用可形成二氧化碳。选择课堂制气方案要分别看反应物来源、产气速率是否便于观察、气体是否经验证及边界内是否有逸散。学习时可根据现成实验数据和示意图进行判断。",'compareProof','气体检验','样本','空白','待测','背景','浑浊格',0,5,2],
    ["hujiao-nine-upper-folio-53","由特征记录判断气体证据是否充分","气体性质资料涉及观察现象与辨别气体的区别。",'archive','氧气鉴别','照片','有气泡','参比资料','特征响应','仅凭气泡定性'],
    ["check-carbon-dioxide-collection-and-property-records-with-position-and-comparison-controls","用分点取样和独立性质对照核验二氧化碳实验记录","制取气体的记录可由收集位置、气体鉴别与性质对照组成。对二氧化碳，观测到火焰在富二氧化碳环境中熄灭可说明给定样品和条件下不支持该燃烧。气体身份仍以相应独立资料核对。",'archive','气体线索','已有现象','不支持燃烧','独立对照','特征响应','仅凭熄灭定性'],
    ["distinguish-oxidation-evidence-from-intensity-and-identify-one-product-check","从氧化产物和反应条件分辨氧化现象","氧气能与一些物质反应。反应现象受气体组成、材料状态等条件影响。火焰、光亮或温升可描述过程，生成物判定依赖其成分、性质或相应检测结果。缓慢氧化也可能不显现火焰。",'archive','氧化资料','观察档案','发光强弱','鉴别记录','产物类别','发光决定产物'],
    ["hujiao-nine-upper-folio-46","比较明显发光和缓慢氧化","氧化作用的实例说明能量变化未必伴随明显发光。",'branches','氧化现象',['缓慢氧化','明显燃烧'],[['铁锈蚀',1],['呼吸作用',1],['火焰明亮',2]]],
    ["trace-methane-and-hydrogen-emissions-from-use-back-to-production-data","区分甲烷、氢气的使用产物与上游环境影响","天然气主要成分常用甲烷代表，甲烷完全燃烧生成水和二氧化碳。氢气本身不含碳，理想式中与氧形成水。评价替代方案需另查生产、用能、运输及使用等环节与服务量，不能只凭燃料分子是否含碳作出全链结论。",'branches','理想使用阶段',['甲烷完全燃烧','氢气燃烧','另查资料'],[['碳进入 CO₂',1],['产物仅水',2],['上游排放',3]]],
    ["use-public-safety-evidence-and-respect-the-scope-of-food-and-medicine-labels","用标签与来源核对食品和药品资料的适用范围","食品和药品的公开资料可提供成分、贮存条件、使用注意事项等不同信息。评价主张先确认来源、产品身份和适用条件，再查是否有相应的检测或权威资料。课堂任务可练习读标签和判断证据边界。",'archive','检测范围','样本记录','特定批次','检测报告','本次未检出','任何条件都没有'],
    ["trace-energy-conversion-and-material-flows-in-cells-without-confusing-fuel-and-storage","沿输入与输出分辨电池、燃料电池和光伏的能量链","电池放电可借化学变化向外提供电能。燃料电池工作时依赖外部持续供给相应反应物，光伏器件则把光能直接转为电能。比较电源方案还应看真实供电条件、材料和环境边界。",'folder','电源输入',['燃料电池','干电池','光伏电池'],['持续供反应物','内部储能','光照']],
    ["beijing-nine-upper-bj-station","从发电图中分清能量与物质的流向","发电示意图中，水循环的路径与能量传递的路径并不相同，读图需要先看箭头的含义。",'energyRoute','发电过程',['化学能','内能','机械能','电能'],2],
    ["battery-output-vs-device","区分化学电池和所带电器的能量转换","教材以干电池等为例介绍化学能转为电能。说明手电筒的能量变化时，要分开电池向外供电与灯泡发光两个环节。",'energyRoute','电池与灯',['化学能','电能','光能'],0],
    ["separate-moisture-uptake-and-deliquescence","按表面状态区分吸收水分和已经潮解的证据","潮解指物质吸收空气中的水分后，表面逐渐溶解形成溶液。只见质量增加，与观察到表面形成溶液，能说明的情况不同。",'clouding',2],
    ["beijing9-lower-word-bound","辨别吸收水分与潮解的描述边界","潮解概念在吸收水分的基础上增加了形成溶液这一条件。",'clouding',0],
    ["hujiao-nine-upper-folio-186","比较保护膜的连续性和成分","铝表面保护层与铁锈的结构特征可作比较。",'moisture','铝样'],
    ["cancel-a-transient-species-when-reading-a-net-reaction","从分步变化图中识别先出现又消失的中间物质","本页并列分步变化和总体表示。某物质若在前一步产生、后一步被等量消耗，就不列入净产物。",'folder','阶段档案',['初始','过渡','结束'],['只有甲','出现乙','乙消失得到丙'],1]
  ],{duty,apparatus,required,compareProof,archive,branches,folder,energyRoute,clouding,moisture});
  register([
    ["bracket-a-dissolving-threshold-with-tabulated-solubility-values","用相邻表列数据限制盐样完全溶解所需温度","指定水的质量后，可确定某温度能够溶解的上限。已知溶解度连续增加且两个相邻列值分居所需上限两侧时，首次满足条件的温度就在对应区间内。表中仍无该阈值的精确温度。",'bracket'],
    ["recompute-a-volume-difference-only-after-checking-both-reading-offsets","用两次体积读数的基准核对净变化量","把偏高记为正、偏低记为负，分别求校正值。相同加性偏差可在作差时抵消，偏差不同需分别校正。",'offset'],
    ["beijing-nine-upper-sensor-table","核对数字记录的时间点和图表选区","传感器读数要连同时间与单位保存。图表若漏掉原始记录的一行，变化趋势就可能走样。",'points'],
    ["evaluate-an-oxygen-supply-model-by-output-rate-duration-and-a-demand-window","用速率、持续时间和需求对照评价供氧模型","供氧模型的任务要先写清单位时间需求、使用时长及需稳定供给的时间窗口。短时产气多并不说明长时符合要求。比较方案时用安全的模拟或已给数据，分别检查速率、总量、波动和观测限制。",'supply'],
    ["compare-crystal-loss-from-equal-solution-masses-after-rebasing-each-water-mass","等质量饱和液先各算水质量，再比较图上的析晶量","曲线拓展题要求比较等质量高温饱和液降至较低温后的析出量。仅用虚构曲线坐标与范围计算。",'twoSalt'],
    ["judge-what-a-food-standard-covers-before-using-a-test-result","依据食品类别和检测项目判断标准的适用范围","评价某份样品的一项指标，要核对适用的食品类别、指标名称和计量单位。得到该项目的结果后，报告中还需保留样品批次和项目范围。",'scope'],
    ["use-an-air-quality-index-band-and-separate-the-leading-pollutant","用AQI分级表区分等级和首要污染物","同一类别覆盖一个指数范围；接近的两个读数可能跨过分界。不同日期指数相同，日报里的首要污染物仍可能不同。",'aqi'],
    ["reconcile-regional-water-reallocation-without-counting-the-same-volume-twice","统一区域边界后读调配前后水量账本","第84页以调水的图文资料说明水在地区和时间上分布不均，调配改变受水区的供水保障。",'regions'],
    ["close-both-outlet-ledgers-without-equating-water-recovery-and-salt-recovery","用两条出口数据分别核对液体收集量和固相量","课页把制盐与淡化并列为相关利用方向，图中保留液支与固相的不同信息。",'outputs'],
    ["reconcile-a-separation-flow-with-the-material-identities-in-the-output-list","用输出组分表核对一张分流图是否自洽","习题用滤液、滤渣、固体与蒸发支路等标签追踪物质图，并让学生用性质差异解释结果。本组使用静态符号数据。",'close'],
    ["apply-the-rain-sample-threshold-only-to-records-of-rain","按样品类别使用酸雨阈值","本页的环境说明用低于 pH 5.6 判断酸雨。相邻图同时给出其他种类物质的 pH，使对象范围可核查。",'rain'],
    ["distinguish-adsorption-from-removing-an-entire-solution","用表面积和颜色记录说明吸附的作用范围","活性炭材料具有丰富孔隙。吸附使部分物质聚集在表面，颜色减浅不表明全部杂质都被除去。",'adsorb'],
    ["read-heat-flow-direction-by-fixing-system-and-surroundings","说明热量转移时先标清体系与环境","放热和吸热要从指定对象判断。同一份能量由体系传给环境，体系放热，环境吸热。",'heat'],
    ["conductivity-evidence-scope","从导电对照判断溶液中能否有移动电荷","同样条件下比较不同液体的导电表现，可以讨论可移动带电粒子的存在。仅据灯亮还不能确定某一种离子的身份。",'conduct'],
    ["beijing-nine-upper-ion-pair","检查电子转移图中的得失总数","电子转移图中的箭头代表电子去向。只在图中两个粒子间转移时，一方失去的数量应等于另一方得到的数量。",'electrons'],
    ["beijing-nine-upper-bj-oxidation","用化合价变化标注碳元素的转化","氧在常见碳氧化物中显负二价，化合物中各元素正负化合价的代数和为零，可用于比较碳的化合价。",'valence']
  ],{
    bracket:()=>['每 100 g 水计。仅知教材第 45 页两点，假设其间溶解度连续递增。调节需求量，不在两点间强行线性估算。',[R('需溶质量',36,38,37,'g',.1)],([m])=>{
      const y=x=>146-(x-36)*48;
      return [head('氯化钠 · 每百克水')+frame(60,50,240,96,4,4)+line(55,y(m),305,y(m),rose,3)+pin(60,y(36.6),blue)+pin(300,y(37.3),teal)+words(104,96,'40 ℃ · 36.6',122)+words(248,62,'60 ℃ · 37.3',125)+track(0,m-36,2),
        '需 '+m+' g。'+(m<=36.6?'40 ℃ 已满足。':m>37.3?'60 ℃ 仍不足。':m===37.3?'首次满足的温度为 60 ℃。':'首次满足在 40 ℃ 与 60 ℃ 之间，不含端点。')];
    }],
    offset:()=>['纸面显示为 14.0、20.0 mL。分别扣除两次偏高量，先配成相同偏差，再比较不同偏差。',[R('甲偏高',0,2,.5,'mL',.1),R('乙偏高',0,2,.5,'mL',.1)],([a,b])=>[
      head('读数校核 · mL')+repeat(2,i=>bar(29,55+i*56,240,(i?20-b:14-a),20,teal,fog)+words(311,71+i*56,(i?20-b:14-a).toFixed(1),60))+track(1,b,2),
      '净增加 '+(6+a-b).toFixed(1)+' mL。'+(a===b?'相同偏差作差后抵消。':'两次偏差不同，不能直接抵消。')]],
    points:()=>['设起点为零，首尾均存。改变采样周期和间隔个数，数清时间戳，再切换选区。',[R('周期',1,5,2,'s'),R('间隔数',1,10,5,'次'),C('范围',['全图','去首点'])],([a,b,k])=>[
      head('记录终点 '+a*b+' s')+line(30,98,330,98,slate,3)+repeat(b+1,i=>pin(30+300*i/b,98,i>=k?teal:fog)+words(30+300*i/b,130,a*i,25))+track(1,b-1,9),
      '全表 '+(b+1)+' 点。当前选 '+(b+1-k)+' 条，从 '+a*k+' s 起。']],
    supply:()=>['纸面需求按分钟核对，假定无缓存。甲前五分钟均匀输出后停止，乙全程均匀输出。观察总量与逐分钟达标有何差别。',[C('方案',['甲','乙']),R('最低需求',1,20,9,'mL/min')],([k,n])=>{
      const v=ids(10).map(i=>k?10:i<5?16:0);
      return [head('10 分钟供给 · 每格 1 分钟')+repeat(10,i=>rect(33+30*i,151-v[i]*5,23,v[i]*5,v[i]>=n?teal:orange,3))+line(29,151-n*5,331,151-n*5,rose,3)+track(1,n-1,19),
        '总输出 '+sum(v)+' mL，达标 '+v.filter(z=>z>=n).length+' 分钟。缺量合计 '+sum(v.map(z=>Math.max(0,n-z)))+' mL。'];
    }],
    twoSalt:()=>['原饱和液等质量。A 溶解度由 20 降至 10，B 由 50 降至 25，均按每 100 g 水计。水不减少，假设充分析晶。',[R('每份总质量',60,200,120,'g'),C('图示',['原含水量','析晶量'],1)],([n,k])=>{
      const w=[n/1.2,n/1.5],g=[w[0]*.1,w[1]*.25];
      return [head('两份饱和液 · '+(k?'析晶量':'水量'))+repeat(2,i=>bar(35,56+i*56,200,(k?g:w)[i],k?40:200,i?blue:teal,fog)+words(285,72+i*56,'AB'[i]+' '+round((k?g:w)[i],2)+' g',87))+track(0,n-60,140),
        '水量各 '+w.map(x=>round(x,2)).join('、')+' g。析晶量各 '+g.map(x=>round(x,2)).join('、')+' g。'];
    }],
    scope:()=>['虚构规则只适用于果泥中的 P，每百克最多 8 mg。切换样品和项目，检查读数能否纳入。',[C('对象',['果泥 P','果泥 Q','其他食品 P']),R('每百克读数',0,15,8,'mg')],([k,n])=>[
      head(['果泥 P','果泥 Q','其他食品 P'][k])+bar(30,82,300,n,15,k?slate:teal,fog,30)+line(190,58,190,134,rose,3)+words(190,153,'上限 8',99)+track(1,n,15),
      n+' mg/100 g，'+(k?'对象或指标不符，不能套用。':n<=8?'符合该条规则。':'超出 '+(n-8)+' mg/100 g。')]],
    aqi:()=>['仅查本题表的 1 至 100 段，50 和 51 分属相邻等级。不同日报中，指数相同不代表首要污染物相同。',[R('模拟 AQI',1,100,50,''),C('日报',['甲','乙'])],([a,b])=>[
      head('模拟日报'+label(b))+rect(30,71,150,39,leaf,2)+rect(180,71,150,39,gold,2)+pin(30+3*a,70)+words(105,139,'1 — 50 优',125)+words(255,139,'51 — 100 良',129)+track(0,a-1,99),
      'AQI '+a+'，'+(a<=50?'优，本例不列首要污染物。':'良。示例另列'+(b?'细颗粒物':'臭氧')+'。')]],
    regions:()=>['甲、乙原有 60、25 份水，只有内部转移。切换区域边界，核对同一箭头在不同账本的符号。',[R('甲转给乙',0,60,10,'份'),C('范围',['甲区','乙区','两区'])],([n,k])=>[
      head('同月调配 · '+['甲区','乙区','两区'][k])+repeat(2,i=>cup(84+192*i,149,93,3+(i?25+n:60-n),i===k||k===2?teal:sky)+words(84+192*i,55,label(i)+' '+(i?25+n:60-n)))+vector(138,99,78,0,rose,2+n/12)+track(0,n,60),
      '本边界期末 '+[60-n,25+n,85][k]+' 份，净变化 '+[-n,n,0][k]+' 份。']],
    outputs:()=>['水的原量是 70 份，A 是 20 份。分别核对两支路的回收比例，避免共用错误分母。',[R('收集水',0,70,42,'份'),R('收集 A',0,20,12,'份')],([x,y])=>[
      head('回收比例')+repeat(2,i=>bar(28,57+i*57,201,i?y:x,i?20:70,i?orange:teal,fog)+words(288,73+i*57,i?y+' / 20':x+' / 70',95))+track(0,x,70),
      '水 '+round(x*100/70,2)+'%，A '+5*y+'%，两者'+(x*20===y*70?'相等。':'不同。')]],
    close:()=>['原有 P 12 份、Q 8 份。第一支已列 P 9、Q 3，调第二支，核对每个组分与总数。',[R('第二支 P',0,10,3,'份'),R('第二支 Q',0,10,5,'份')],([x,y])=>[
      head('输出与原始账')+repeat(2,i=>bar(32,58+i*55,200,i?y+3:x+9,20,i?orange:teal,fog)+line(i?112:152,47+i*55,i?112:152,89+i*55,rose,2)+words(285,75+i*55,i?'Q '+(y+3):'P '+(x+9)))+track(0,x,10),
      '输出减原量，P '+(x-3)+'、Q '+(y-5)+'，总差 '+(x+y-8)+'。'+(x===3&&y===5?'逐项闭合。':'至少一项不符。')]],
    rain:()=>['虚构记录采用 pH 小于 5.6 的降雨阈值。切换样品类型，检查界限是否适用。',[C('类型',['雨水','果汁']),R('pH',4,7,5.6,'',.1)],([j,v])=>[
      head(j?'果汁记录':'雨水记录')+rect(30,72,160,22,peach,1)+rect(190,72,140,22,mint,1)+pin(30+100*(v-4),82)+words(190,129,'5.6',75)+track(1,v-4,3),
      'pH '+v.toFixed(1)+'。'+(j?'并非雨水，阈值不适用。':v<5.6?'低于阈值。':'未低于阈值。')]],
    adsorb:()=>['模拟有色粒子附着于可用孔隙表面。每处只容纳一个粒子，吸附不表示所有杂质消失。',[R('可用表面位置',1,20,9,'个'),R('有色粒子数',1,20,14,'个')],([n,m])=>[
      head('吸附前后 · 容量示意')+rect(28,52,138,102,slate,8)+rect(194,52,138,102,wash,8)+repeat(n,i=>dot(45+25*(i%5),70+22*Math.floor(i/5),8,i<m?gold:night))+repeat(Math.max(0,m-n),i=>dot(209+25*(i%5),70+22*Math.floor(i/5),6,orange))+track(0,n-1,19),
      '已附着 '+Math.min(n,m)+' 个，液相剩余 '+Math.max(0,m-n)+' 个。']],
    heat:()=>['忽略其他交换。追踪体系和周围水之间传递的热量，箭头终点是吸热方。',[C('方向',['向周围水','向反应体系']),R('传递量',1,100,30,'J')],([k,n])=>[
      head('体系边界 · 热量')+tag(73,99,'体系',116,k?peach:sky)+tag(287,99,'周围水',116,k?sky:peach)+vector(k?220:140,99,k?-80:80,0,rose,n/10+1)+track(1,n-1,99),
      '体系吸热记正，为 '+(k?n:-n)+' J，周围水为 '+(k?-n:n)+' J。两者合计为 0。']],
    conduct:()=>['同一纸面电场方向下，切换中性粒子与正负离子，观察定向移动。模型忽略溶剂及热运动。',[C('粒子',['分子','离子'],1),R('示意时刻',0,6,3,'格')],([k,n])=>[
      head('外电场示意 →')+rect(26,48,308,108,wash,8)+repeat(10,i=>{
        const x=80+49*(i%5)+k*n*(i<5?6:-6),y=i<5?76:128;
        return dot(x,y,14,k?i<5?rose:blue:slate)+words(x,y+5,k?i<5?'+':'−':'0',19,paper);
      })+track(1,n,6),'每类定向位移 '+k*n+' 格。'+(k?'正负离子反向运动，可传导电流。':'中性粒子未提供移动电荷。')]],
    electrons:()=>['纸面转移模型只有甲、乙两方。分别调节失、得记录，检验电子守恒。',[R('甲失去',1,6,1,'个'),R('乙得到',1,6,2,'个')],([m,n])=>[
      head('电子收支')+repeat(2,i=>repeat(i?n:m,j=>dot(48+50*(j%2)+205*i,61+38*Math.floor(j/2),11,i?teal:blue)))+vector(123,100,105,0)+track(1,n-1,5),
      '得减失 '+(n-m)+' 个电子，'+(m===n?'收支一致。':'复核两端标记数。')]],
    valence:()=>['中性分子里元素化合价代数和为零。选择氧原子数，每个氧记 −2，调节碳的化合价。',[C('式子',['CO','CO₂'],1),R('碳化合价',0,6,2,'')],([k,n])=>[
      head(k?'CO₂':'CO')+tag(105,96,'碳 +'+n,136,mint)+tag(255,96,'氧合计 −'+2*(k+1),136,peach)+track(1,n,6),
      '代数和 '+(n-2*k-2)+'，'+(n===2*(k+1)?'中性条件成立。':'需重新核对。')]]
  });
  return labs;
})();
