// These are original teaching diagrams, not facsimiles. All source records
// remain on the corresponding lesson. Nothing in this file reads a quiz key.
const historyPlusLabs=(()=>{
  const {labs,lab,range:R,choose:C,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,ivory,paper,
    rect,dot,line,path,txt,place,repeat,pill,tap,grip,chip,tree,person}=projectLabKit('history-plus');
  const parchment='#fff9ef',stone='#835631',sand='#ecd4ab',dune='#f6eacb',umber='#543b25',red='#af472c',green='#236155',patina='#588c7e',hair='#b7a888';
  function add(id,type,title,question,controls,check,view){
    const key='history.'+id;
    if(labs[key])throw Error('Duplicate history model '+id);
    lab(key,title,'hist-'+type+'-'+id,question,controls,check,view);
  }
  const times=(n,fn)=>Array.from({length:n},(_,i)=>fn(i));
  const arrow=(x,y,u,v,c=teal,w=2,d='')=>line(x,y,u,v,c,w,d)+place(u,v,path('M1 0L-10 -5L-10 5Z',c),1,Math.atan2(v-y,u-x)*180/Math.PI);
  const panel=(x,y,w,h,c=parchment)=>rect(x+1,y+2,w,h,'#d8c6ab',8)+rect(x,y,w,h,c,8,hair,.8);
  const note=(x,y,v,c=umber,size=13)=>txt(x,y,v,c,size);
  const words=(x,y,v,width,c=ink)=>txt(x,y,v,c,Math.min(15,width/v.length));
  const track=(i,v,n,x=30,w=300,y=174)=>line(x,y,x+w,y,hair,5)+line(x,y,x+v*w/(n-1),y,green,5)+grip(x+v*w/(n-1),y,i,w/(n-1));
  const banner=(t,y=181,c=umber)=>words(180,y,t,328,c);
  const stamp=(x,y,t,c=red)=>rect(x-16,y-16,32,32,'none',4,c,2)+rect(x-12,y-12,24,24,'none',2,c,1)+txt(x,y+6,t,c,18);
  const oval=(x,y,rx,ry,c,s=umber,w=1)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+c+'" stroke="'+s+'" stroke-width="'+w+'"/>';
  const sign=(x,y,w,s,c=parchment,fg=ink)=>rect(x-w/2,y-14,w,28,c,6,hair,.8)+words(x,y+5,s,w-9,fg);
  const scroll=(x,y,s=1)=>place(x,y,rect(-22,-22,44,44,ivory,0,stone)+repeat(2,i=>rect(-28,-26+i*46,56,6,stone,2))+
    repeat(4,i=>line(-14,-13+i*7,13-(i%2)*11,-13+i*7,hair,2))+rect(5,-2,11,15,red,1),s);
  const hall=(x,y,s=1)=>place(x,y,rect(-27,-6,54,26,sand,0)+repeat(5,i=>rect(-27+12*i,-8,6,30,red,1))+
    path('M-38 -8Q-24 -9 0 -27Q24 -9 38 -8L27 -3H-27Z',green,ink)+rect(-33,20,66,6,hair,1)+rect(-9,1,18,19,umber,1)+rect(-11,-13,22,7,gold,1),s);
  const factory=(x,y,s=1)=>place(x,y,rect(-28,-31,11,50,red,2,umber)+path('M-31 21V-5L-10 -18V-5L10 -18V-5L31 -18V21Z',sand,stone,1.6)+
    repeat(4,i=>rect(-24+13*i,1,9,10,green,1))+line(-33,22,33,22,umber,2),s);
  const crowd=(x,y,s=1)=>place(x,y,person(-18,21,blue,.83)+person(17,21,red,.83)+person(0,24,jade,1.1),s);
  const ship=(x,y,s=1)=>place(x,y,path('M-33 6Q-8 13 34 4L20 20H-19Z',stone,umber)+line(0,9,0,-30,umber)+
    path('M-3 -27L-26 3H-3ZM4 -21L26 2H4Z',parchment,stone,1)+path('M-36 24q6 -5 12 0t12 0t12 0t12 0t12 0t12 0','none',blue,2),s);
  const field=(x,y,s=1)=>place(x,y,path('M-32 16L-16 -17H17L32 16Z',mint,green,2)+repeat(5,i=>line(-12+6*i,-13,-24+i*12,12,patina,2)),s);
  const gate=(x,y,s=1)=>place(x,y,path('M-34 24L-27 -17H27L34 24H11V9Q0 -6 -11 9V24Z',hair,stone,1.5)+repeat(5,i=>rect(-27+12*i,-23,7,7,hair,0,stone)),s);
  const plaza=(x,y,s=1)=>place(x,y,rect(-28,-10,56,6,stone)+repeat(4,i=>rect(-21+i*13,-4,6,23,sand,1,stone))+rect(-29,17,58,7,hair)+path('M-34 -10L0 -26L34 -10Z',dune,stone,1.5),s);
  const bench={hall,scroll,field,factory,ship,crowd,gate,plaza};

  // Relational diagram with three actual institutional functions. Reroute a
  // document and inspect the mismatch, not just the name of an official.
  const offices=[
    ['yuan-provinces-central-local-structure','元代政务分流','中央行政|腹里事务|地方事务','中书省|行中书省','001','中书省处理中央行政，并兼管腹里。许多其他地区的行政由行中书省承担。'],
    ['distinguish-inspection-records-from-local-direct-administration-in-han-sources','汉代巡察与施政','巡察郡国|日常政务|上报巡察','郡国官员|刺史','101','刺史代表中央监督郡国并上报，巡察权没有替代地方官办理日常政务的职责。'],
    ['ming-imperial-and-regional-authority','明初三司分权','地方军务|地方民政|司法监察','布政使司|按察使司|都指挥使司','201','三司分掌地方职权。在中央，废丞相后六部直接对皇帝负责。'],
    ['northern-song-restrain-commanders','北宋的调兵和理政','日常理政|调兵决定|将领任用','中央|地方文臣','100','中央掌握军队调动与将领任用，文臣主持地方事务，减少地方军政合一的风险。'],
    ['qin-unification-administration','秦代郡县的任命链','任免地方长官|处理本县事务|下达中央政令','中央|县级官署','010','郡县主要官员的任免在中央，进入地方后承担具体行政。职位不因亲属关系自动传递。'],
    ['separate-a-hereditary-fief-from-an-appointed-office','地方职务怎样接续','承袭封地|受命治县|调任郡守','委任官员|世袭领主','100','追查权力从何而来，再查下一任怎样产生。郡县长官由中央任免。'],
    ['zhou-enfeoffment-obligations','西周封授与义务','分授封地|朝觐进贡|出兵支援王室','诸侯|周王','100','周王分授土地和人口等，诸侯管理封地，同时承担进贡和出兵等义务。'],
    ['r844.004','元朝直辖与分区','腹里管理|多数地区行政|统理全国行政','行省|中书省','101','中书省既是中央行政机关又直辖腹里。行省的地方行政职能影响后世省级区划。'],
    ['r844.005','元代机构与辖区','西藏地方事务|澎湖事务|琉球今台湾','宣政院|澎湖巡检司','011','元朝通过宣政院等管理西藏地方事务，澎湖巡检司管辖澎湖和琉球，即今台湾。'],
    ['r846.007','藩镇怎样扩大权力','自行留用财赋|中央调动受阻|自定继任者','藩镇自主增强|朝廷控制受限','010','安史之乱后一些藩镇兼有军队、财赋和人事权。要分辨地方掌握的权力及其对中央调动的影响。'],
    ['r846.010','明代皇帝的监察渠道','设锦衣卫|设东厂|厂卫侦察上达','明成祖|明太祖|皇帝','102','明太祖设锦衣卫，明成祖设东厂。厂卫让皇帝能够越过通常官署掌握信息。'],
    ['r847.028','唐朝的都护与册封','设北庭都护府|册封大祚荣|设安西都护府','东北地区|西域','101','西域的都护府与东北地区册封渤海郡王代表了两种不同的治理与交往方式。'],
    ['r848.005','商王和方国的往来','要求随征|纳贡|调动外地力量','商王|臣服方国','010','一些方国向商王进贡或随征，由此商王能调动都城之外的力量，方国与商王关系也会变化。'],
    ['ethnic-regional-autonomy-in-early-constitutional-system','区域自治材料归档','统一领导原则|本地事务细则|自治机关依据','宪法规定|当地自治条例','010','宪法确立制度与原则，自治条例反映依法管理地方事务的具体安排。两类材料要对读。'],
    ['han-salt-iron-and-coinage','汉代财政分账','盐铁经营|统一铸钱|管控盐铁收入','铸币管理|盐铁管理','101','盐铁管理涉及生产经营和收入，铸币管理涉及货币发行权。都与财政有关，作用途径不同。'],
    ['tang-three-offices','唐代诏令经过三省','审核诏令|起草诏令|组织执行','中书省|门下省|尚书省','102','中书省起草，门下省审核，尚书省组织执行。事项流转要按职掌排序。'],
    ['keju-selection-mechanism','科举与家世取士','分科试才|重门第|以成绩取士','科举取士|门第标准','010','分科考试扩展了选拔途径。实际报名资格仍受时代和身份等条件限制。'],
    ['ming-eight-legged-exams-and-incentives','明代科举的两层规则','限定文章结构|用考试选人|指定解经范围','选拔途径|考试内容与格式','101','科举回答怎样选人，八股格式和指定经典回答考什么、怎样作答。统一标准也限制了表达。'],
    ['separate-candidate-recommendation-review-and-appointment-in-han-selection','汉代察举流程','推举孝廉|正式授职|任前核查','考察|举荐|任用','120','举荐、进一步考察、正式任用是不同环节。地方举荐记录不能代替任官文书。'],
    ['song-exams-admissions','宋代殿试和录取规模','皇帝定名次|单次录取人数|一朝取士累数','取士程序|单次录取记录|跨年合计','012','殿试体现最终录取权。比较人数要统一单次或累计口径，还要分清计划名额与实际人数。'],
    ['r844.011','从考场到任所','报名赴考|榜上有名|赴任授职','参加考试|科举及第|任官记录','012','隋创科举，唐继续发展。能赴考、考中与正式任职需要分别找到相应凭据。'],
    ['r847.010','八股文的限制落在哪里','四书五经|规定章法|指定解释','命题范围|阐释依据|行文格式','021','八股取士对命题、解释和行文都有限制，便于按统一要求评阅，也会约束思路。'],
    ['r848.015','隋朝的选官权归属','设置进士科|改变重门第办法|组织分科选拔','隋文帝|隋炀帝|朝廷','102','隋文帝改变过分看重门第的做法，隋炀帝设进士科。朝廷组织考试，强化选官权。']
  ];
  for(const [id,title,events,dests,code,why] of offices){
    const jobs=events.split('|'),nodes=dests.split('|');
    add(id,'office',title,'点左侧一件事务，再将文书送到右侧对应归档处。换一件，比较职权或记录的区别。',
      [C('待查事项',jobs),C('归档位置',nodes)],'复核流向',([j,n],show)=>{
        const y=i=>35+59*i,z=i=>nodes.length===2?60+i*70:y(i),v=Number(code[j]),ok=n===v;
        let a=rect(0,0,360,200,dune,0)+line(183,14,183,184,hair,1,'4 5')+
          arrow(140,y(j),225,z(n),show&&!ok?red:green,3)+
          (show&&!ok?arrow(140,y(j),225,z(v),teal,3,'5 4'):'')+
          repeat(3,i=>tap(0,i,sign(74,y(i),132,jobs[i],j===i?gold:parchment)))+
          repeat(nodes.length,i=>tap(1,i,sign(289,z(i),126,nodes[i],n===i?green:parchment,n===i?paper:ink)))+
          scroll(181,(y(j)+z(n))/2,.55);
        a+=note(180,193,show?ok?'实线与职掌一致':'虚线指向对应记录':'实线表示你的归档选择');
        return [a,jobs[j]+'　→　'+nodes[n]+'。',(ok?'对应正确。':'应对应“'+nodes[v]+'”。')+why];
      });
  }

  // A route is a schematic of connections, not a territorial map. Each
  // segment has its own evidence and a separate investigative limit.
  const routes=[
    ['r847.015','循碑刻定位奴儿干都司','gate','明朝中央|黑龙江下游|奴儿干都司','设官文书|当地碑刻','文书确定明成祖时期的设置安排。|碑刻与交通位置可帮助核对当地活动。','实际治理还要查不同时期人员与往来记录。'],
    ['maritime-relay-evidence','一批丝绸换了几条船','ship','装货港|转运港|欧洲港口','甲船卸货|乙船接货','示例中甲船在中途卸货，航程止于转运港。|若乙船接收同批丝绸，货物能继续到欧洲。','两段用货物编号相接。货物到达不等于首船直达。'],
    ['read-reference-map-markers-as-economic-presence-before-proposing-a-traffic-link','产地旁边有市场','field','农业产区|集散地点|商业城市','发货|收货','出货账能确认产地确有货物外运。|城内收货记录须与前段的货目、批次对应。','分布图上的相邻点只提供调查线索，贸易需两端记录。'],
    ['separate-a-ming-qing-merchant-groups-place-of-origin-from-its-trade-network','徽商的两种地名','crowd','徽州|外出经营|扬州盐业','籍贯与乡里|经营地点','商人的籍贯说明乡里关系从哪里形成。|店铺、盐业经营记录可定位扬州业务。','跨地区经营把市场联系起来，商帮名称并不限定店址。'],
    ['silk-road-two-way','陆上丝路的双向流动','crowd','长安|河西与西域|中亚与西亚','向西的货物|向东的物种','丝绸、漆器等从中原经河西走廊向西流通。|葡萄、苜蓿等经西域向东传入。','同一网络传递多种事物，也通过商旅促进技术和文化交流。'],
    ['song-commerce-maritime','宋代港口怎样留下贸易记录','ship','海外商船|广州或泉州|市舶司','船货到港|管理征税','商船入港与货单反映贸易活动和品种。|港口设置的市舶司机构管理海外贸易并征收商税。','比较贸易活跃程度还要核对同一时期的船次、货物和税收。'],
    ['song-markets-and-paper-money','交子能在哪里使用','scroll','四川交易|交子流通|其他地区','使用纸币|跨区检验','北宋四川出现早期纸币交子，交易有了新工具。|要把结论推广到别处，须查当地支付记录。','交子的流通有范围，铜钱等货币也仍在使用。'],
    ['yuan-post-roads-and-travel-accounts','元代驿道与私人货运','crowd','交通干线|沿途驿站|行旅目的地','公务接待|商货去向','沿线驿站可为公务人员提供食宿、换马和传递公文等服务。|私人商人运货的实际去向要对读货单与行记。','驿站位置可以说明交通条件，不能代替某批商货的行程。'],
    ['r848.020','宋代海上交通的连接','ship','东亚港口|东南亚港口|南亚市场','船舶出港|远程转运','沿海港口、造船和航海技术为远航提供条件。|不同海域的港口相接，让更远市场发生联系。','西北陆路受战乱等因素影响，海路日趋活跃，仍须区分各时段。'],
    ['power-transfer-records','西电东送的两条记录','factory','三峡等电源|中通道|华中与华东','送电来源|受电地区','核对中通道的电源，三峡水电是重要来源。|追到受电端可见华中、华东等地的用电联系。','南通道另把西南等地的电力送往广东等地，需分通道核对。'],
    ['r847.084','从生产到需求看循环','factory','国内生产|流通网络|消费市场','生产到流通|需求与供给','生产要衔接物流、分销等国内流通环节。|扩大内需能带动商品流通并反馈给生产。','以国内大循环为主体，同时利用国内国际两个市场和两种资源。'],
    ['roman-mediterranean-network-and-east-asian-contacts','东方丝绸怎样抵达罗马','crowd','中国丝绸|中间商路|罗马市场','货物产地|市场到达','产地线索有助于辨认东方丝织品。|罗马的丝织品记录可以说明商品经长途商路到达。','大秦通常指罗马帝国。丝绸可能多次转卖，直接交易还需经手人记录。'],
    ['byzantine-capital-bosporus-and-exchange','拜占庭都城的港口与市场','ship','水陆通道|君士坦丁堡|城内市场','港口遗存|市场遗存','港口说明接纳船货、人员的条件。|交易痕迹可以补充城市内部商品交流。','确认帝国管辖范围要另查分期疆域图，不能用航路代替。'],
    ['depression-cross-border-transmission-and-unemployment','经济大危机如何向外传递','factory','美国市场|贸易与信贷|海外企业','需求与借款|生产与就业','进口需求缩减、海外借款变化都可能传递冲击。|订单与资金变化可能影响企业生产和用工。','检验实际影响要比较同一时间、口径下的就业、价格和贸易材料。'],
    ['ghana-mali-songhai-and-west-african-centers','西非古国的兴盛次序','crowd','古加纳|马里|桑海','前后兴盛|贸易联系','古加纳中心在今毛里塔尼亚南部、马里西部一带。马里随后兴盛。|桑海后来兴盛，跨撒哈拉贸易促进这一地区城市发展。','横向排列表示兴盛先后，不表示一支商队的路线或三国版图相同。'],
    ['separate-sea-route-connections-and-colonial-losses','跨洋联系与当地经历','ship','远洋船队|沿海港口|当地社会','航程|社会影响','航行和到达记录支持跨洋通道的建立。|当地人口、劳动与生活材料才能说明人群受到的具体影响。','航线延伸不能单独表明当地居民获益，殖民扩张带来的代价需单独调查。'],
    ['west-african-sahel-and-trans-saharan-gold-salt-trade','跨撒哈拉贸易中的中间地带','crowd','撒哈拉以北|萨赫勒|南部地区','穿越沙漠|连接市场','商队穿越沙漠，盐等商品进入长途交换。|萨赫勒地带的市场也联系南部地区，黄金等参与贸易。','产地、交换场所和政权控制范围是三个问题，各有相应材料。'],
    ['r845.025','工厂怎样接入全球市场','factory','原料供应|机器工厂|销售市场','原料运入|成品运出','远洋航路、轮船与铁路使原料能跨区运往工厂。|工业生产扩大也需要更广阔的销售市场。','航线开通和后来世界市场的发展跨越不同时期，需要连续材料。'],
    ['r847.093','海峡沿岸的欧亚节点','ship','黑海|博斯普鲁斯|地中海方向','黑海出口|通向南部','君士坦丁堡位于博斯普鲁斯海峡沿岸，处于黑海出入口。|向南还须经过其他水域才到地中海，这里标的是总方向。','这座城市兼有欧亚陆路交汇与海上通道的区位，便于商品和人员往来。'],
    ['r848.053','荷兰商船与殖民据点','ship','荷兰商船|远洋航线|马六甲等地','运输业务|据点控制','17世纪荷兰拥有庞大商船队，承运大量货物。|武力抢占马六甲等地属于殖民扩张，需要据点和军事记录。','海上运输与武力控制相互关联，商船出现本身不能证明殖民统治。'],
    ['jiangnan-regional-development','北人南迁与江南开发','crowd','北方迁出地|南迁人口|江南生产','人力与经验|在地合作','人口南迁带来劳动力与生产经验。|当地居民与迁入者一起利用水热条件、兴修水利。','农业发展受多种因素共同作用，单有迁徙记录还不足以说明收成。'],
    ['qing-torghut-return-migration-context','土尔扈特部回归与安置','crowd','伏尔加河下游|东归途中|新疆等地','出发与路线|到达与安置','1771年渥巴锡率领土尔扈特部从伏尔加河下游迁回祖国。|清政府在新疆等地予以安置，应核对安置文书与人口记录。','路线说明所经方向，抵达后的生活要靠当地资料继续考察。'],
    ['r847.037','东汉以来的人口内迁','crowd','北方诸地区|中原及周边|生产交往','陆续迁居|经验交流','匈奴、鲜卑、羯、氐、羌等族陆续迁入中原及周边地区。|迁居和杂居带来农耕、畜牧等生产经验的交流。','这些群体的活动分属不同时间与地区，不能画成一次统一出发的队伍。'],
    ['westward-gains-costs','美国向西扩张的两种经历','crowd','移民迁入|西部土地|原住民迁离','开垦与建镇|失地与迁离','移民向西建立农场、城镇，可用土地与城镇资料调查。|许多原住民失去家园并被迫迁离，需对照迁移记录与亲历材料。','地区总人口增加和原有居民迁离可能同时发生。要辨明是谁在迁移。'],
    ['early-islam-and-arabian-political-unification','迁往麦地那前后','crowd','伊斯兰教兴起|迁往麦地那|半岛基本统一','信众迁移|政治整合','7世纪穆罕默德创立伊斯兰教。622年他和早期信众迁往麦地那。|此后传播继续，阿拉伯半岛逐渐实现基本统一。','事件先后指向不同发展阶段，622年的迁移本身不能证明其时已实现统一。'],
    ['r848.061','称作地下铁道的援助网络','crowd','受奴役者|接应地点|下一接应点','寻求帮助|接应引路','美国内战前，受奴役者在废奴人士等帮助下逃离南方。|接应者把地点称作车站，把引路人称作乘务员。','这里的交通用语是援助网络的比喻，不能据名称推断铺设了地下铁轨。'],
    ['yuan-canal-and-sea-lines-separate-new-segments-from-the-network','把新河段接回旧运河','ship','既有运河|会通河等段|通惠河方向','接通水道|北方转运','元代开凿会通河等河段，接入原有运输网络。|通惠河等新河段也改善了北向漕运联系。','此图只示通道衔接，河段之间另有水路。某批粮食走运河还是海路要查转运凭据。'],
    ['r847.018','一条渠连接两个水系','field','湘江|灵渠|漓江','长江水系一端|珠江水系一端','秦朝在南方开凿灵渠，联系湘江水路。|接通漓江，沟通两大水系，便利向岭南运送人员与物资。','北方修筑长城主要服务边防。工程位置决定要核对的功能证据。'],
    ['eight-lower-separate-existing-and-planned-links-in-a-dated-rail-plan','一条铁路是否真的走通','ship','一岸铁路|铁路轮渡|对岸铁路','接驳车辆|另一岸运营','列车车辆可以通过铁路轮渡过水，需核对渡船是否当时已运营。|另一岸若仅有规划线，就不能将整条线记为已通。','逐段核对运营日期与规划图例，不能仅看纸面线条相接。'],
    ['russian-territorial-expansion-through-treaties','两条界河与条约索引','scroll','黑龙江一带|条约分区图|乌苏里江一带','黑龙江地区|乌苏里江地区','结合《瑷珲条约》等核对黑龙江一带的区域变化。|结合中俄《北京条约》等核查乌苏里江一带的区域变化。','第二次鸦片战争期间及以后沙俄侵占中国领土。图示只作条约索引，不绘制边界。'],
    ['r847.064','红旗渠的水到哪里去','field','引水端|红旗渠|林县农田','引水工程|灌溉结果','渠首和干渠的工程资料能证明引水条件。|水到哪些田块，需要沿渠道核实灌区、引水时间和实际用水。','从工程建成到实际受益还要查支渠和田间用水资料。'],
    ['r846.027','印加高地的田地与道路','field','山坡田地|山地道路|不同聚落','山坡耕作|山地联系','梯田把山坡分成可以耕作的台面。|道路把不同海拔的聚落联系起来，便利物资传递。','梯田与道路分别解决耕作和联系问题，实际货物流向要另查运输材料。']
  ];
  for(const [id,title,icon,stops,links,descriptions,limit] of routes){
    const names=stops.split('|'),legs=links.split('|'),explain=descriptions.split('|');
    add(id,'network',title,'点选一段关系，切换到两段合看。示意线表示联系，不按比例，也不表示政治边界。',
      [C('选段',legs),C('取证范围',['当前一段','两段合看'])],'核对整条联系',([k,both],show)=>{
        const a=rect(0,0,360,200,'#f6efdc',0)+repeat(8,i=>line(0,15+i*24,360,15+i*24,'#dcd3bc',.65))+
          repeat(2,i=>tap(0,i,line(70+i*117,77,163+i*117,77,'transparent',32)+line(70+i*117,77,163+i*117,77,k===i||both?green:hair,4,'6 4')+
            sign(120+120*i,28,116,legs[i],k===i?gold:parchment)))+
          repeat(3,i=>{const x=61+119*i;return dot(x,77,29,i===k||i===k+1||both?mint:parchment,hair)+bench[icon](x,77,.68)+sign(x,136,113,names[i])})+
          banner(show?'查证边界 · 见下方说明':both?'两段合读':'聚焦 · '+legs[k]);
        return [a,explain[k]+(both?' '+explain[1-k]:''),(both?'两段合看。':explain[1-k])+limit];
      });
  }

  // The paired objects are icons for types of evidence. The second may be a
  // proposed cross-check, so do not imply that it has been found at the site.
  const jar=(x,y,s=1)=>place(x,y,path('M-15 -28H15L11 -16Q37 -6 15 25H-15Q-37 -6 -11 -16Z','#df995c',umber,1.5)+
    oval(0,-28,15,3,stone,umber)+path('M-21 -3Q0 4 21 -3M-20 9Q0 14 20 9','none',red,3)+repeat(5,i=>dot(-16+i*8,4-Math.abs(2-i),2,umber)),s);
  const metal=(x,y,s=1)=>place(x,y,path('M-19 -15Q-35 -19 -29 -4Q-28 6 -14 6M19 -15Q35 -19 29 -4Q28 6 14 6','none',green,5)+
    path('M-23 -19H23Q20 11 10 12L17 24H-17L-10 12Q-20 11 -23 -19Z',patina,ink,2)+oval(0,-19,23,4,green,ink)+repeat(3,i=>dot(-11+i*11,-3,5,patina,dune,2)),s);
  const shard=(x,y,s=1)=>place(x,y,path('M-30 -13L5 -29L29 -22L20 16L-5 27L-25 20Z','#acac97',ink,1.4)+path('M-30 -13L5 -6L29 -22M5 -6L-5 27M5 -29L5 -6L20 16M-25 20L5 -6','none',umber,2),s);
  const pit=(x,y,s=1)=>place(x,y,rect(-30,-23,60,50,sand,4,stone)+rect(-22,-17,44,36,stone,3)+rect(-15,-10,30,22,umber,1)+repeat(3,i=>dot(-9+9*i,0,3,dune)),s);
  const grain=(x,y,s=1)=>place(x,y,repeat(3,j=>place((j-1)*18,0,line(0,25,0,-20,green,2)+repeat(4,i=>path('M0 '+(-9+i*8)+'q-9 -1 -8 -10q8 2 8 10q9 -1 8 -10q-8 2 -8 10',gold,stone)),1,12*(j-1))),s);
  const bead=(x,y,s=1)=>place(x,y,repeat(2,i=>place(i?12:-13,1,path('M-9 -18Q0 -30 9 -18L6 10L0 25L-7 9Z',ivory,stone,2)+dot(0,-13,3,stone),1,i?-20:14)),s);
  const tower=(x,y,s=1)=>place(x,y,path('M-34 20L-1 -26L34 20Z',sand,stone,1.5)+path('M-1 -26L34 20H13Z',stone)+repeat(4,i=>line(-8-5*i,-13+i*9,2+i*3,-13+i*9,hair,2)),s);
  const bells=(x,y,s=1)=>place(x,y,line(-31,-22,31,-22,stone,4)+repeat(3,i=>place(-21+21*i,-22,
    line(0,0,0,10,stone)+path('M-8 9H8L11 39Q0 32 -11 39Z',patina,ink,2)+repeat(6,j=>dot((j%2?4:-4),15+7*Math.floor(j/2),1.5,dune)),1.12-.16*i)),s);
  const coins=(x,y,s=1)=>place(x,y,repeat(3,i=>dot(-12+12*i,-8+8*i,18,'#c6a66c',stone,2)+dot(-12+12*i,-8+8*i,14,'none',stone)+rect(-17+12*i,-13+8*i,10,10,parchment,1,stone,2)),s);
  const shirt=(x,y,s=1)=>place(x,y,path('M-7 -28L-32 -15L-28 5L-18 0L-19 27H19L18 0L28 5L32 -15L7 -28L0 -19Z',ivory,stone,1.5)+path('M-7 -27L16 0H-17M7 -28L-17 0M-16 6H16','none',stone,1.7),s);
  const tablet=(x,y,s=1)=>place(x,y,path('M-18 -26L17 -24L23 -4L15 23L-9 27L-24 10Z',sand,stone,2)+repeat(3,i=>place(-11+i*10,0,path('M-3 -13L3 -8M2 -17L-2 -1M-2 3L1 13L4 4L-3 9','none',umber,1.5))),s);
  const map=(x,y,s=1)=>place(x,y,path('M-32 -16L-10 -24L10 -16L32 -24V16L10 24L-10 16L-32 24Z',dune,stone,1.5)+
    path('M-10 -24V16M10 -16V24','none',hair)+path('M-30 3Q-9 -19 2 -3T31 4','none',blue,3)+dot(-17,9,4,red)+dot(18,-9,4,red),s);
  const seal=(x,y,s=1)=>place(x,y,rect(-25,-4,50,24,patina,3,green,2)+path('M-12 -4Q-16 -29 0 -24Q16 -29 12 -4Z',patina,green,2)+dot(0,-15,5,dune,green)+rect(-25,15,50,6,red,1),s);
  const channels=(x,y,s=1)=>place(x,y,rect(-30,-27,60,54,dune,3,hair)+repeat(4,i=>rect(-26+(i%2)*33,-23+Math.floor(i/2)*28,19,16,sand,1,stone))+path('M-29 0H29M0 -25V24','none',blue,4),s);
  const clock=(x,y,s=1)=>place(x,y,dot(0,0,25,ivory,stone,2)+repeat(12,i=>place(0,0,line(0,19,0,22,stone),1,i*30))+path('M0 -17V0L13 6','none',green,3),s);
  const specimen={...bench,jar,metal,shard,pit,grain,bead,tower,bells,coins,shirt,tablet,map,seal,channels,clock};
  // Independently select an object and a claim. The complete judgement may
  // require combining records, or restricting the scope of a proposed claim.
  const archive=[
    ['artifact-shape-use-traces-and-alternative-functions','一件陶器用来做什么','jar 容器构造|pit 使用环境','辨认器形|判断用途','口沿、器腹和底部描述容器的构造。|灰烬、烧灼、食物残留若与灶址位置吻合，烹煮解释更有力。','出在储藏坑中则需考虑储存或后来弃置的可能。'],
    ['archaeology-exhibit-evidence-chain','给考古展品写一条展签','pit 出土记录|jar 陶器特征','交代出处|解释特征','地点和地层编号指向出土背景。|观察可见特征，再分别写明各特征能支持的解释。','把仍待核对的推测另列，不把推测写进出土记录。'],
    ['beijing-hominin-fire-evidence','周口店的工具和火迹','shard 石块打击痕|pit 炭屑与热痕','加工石器|使用火','石块的打击痕提示北京人加工过石器。|要把集中炭屑、受热石块与同层人类活动遗迹合看。','单块变色石头也可能出于自然受热，不能据此认定用火。'],
    ['bronze-inscription-cross-check','利簋与传世记载','metal 利簋铭文|scroll 传世文献','近事记录|后世传述','利簋铭文记载武王伐商，成器年代接近事件。|将流传的记载逐条核对，标出与铭文相合及相异之处。','两者相合部分互证，细节冲突要保留，不能直接删去。'],
    ['bronze-script-naming','青铜器上为什么有金文','metal 铭文载体|tablet 记事内容','文字得名|社会活动','古人称铜为金，青铜器上的铸刻文字因而叫金文。|释读具体铭文可见祭祀、赏赐或诉讼等记事。','有铭青铜器并非都记同类事件，需逐件核对原文。'],
    ['burial-differences-social-stratification','墓地里的差异可靠吗','pit 墓葬规模|bead 易损随葬品','地位差异|保存偏差','同一墓地、同期墓葬若长期呈现规模和随葬差异，可讨论分化。|木器、骨器腐朽会改变可见的数量和种类。','先校正保存差异，再考察是否存在稳定分组。'],
    ['changan-merchants-and-cross-regional-objects','长安的异域风物','jar 相似造型|map 产地资料','交流线索|实际来源','唐代长安的异域风格器物可以提示交流。|判断输入还是本地仿制，要对比材料、工艺和地点年代。','唐与新罗、日本、天竺和西亚的联系，不能替代单件器物的产地鉴别。'],
    ['connect-tomb-owner-names-and-historical-roles-to-different-records','在不同材料里找妇好','metal 墓中有铭器|tablet 记事卜辞','辨认墓主|祭祀活动','殷墟妇好墓中的有铭青铜器提供姓名线索。|检读能辨明人物且记有具体活动的卜辞，核查祭祀等活动。','要确认两种材料中的人具有可核对的同一身份。'],
    ['distinguish-a-modern-museum-display-from-the-artifacts-it-groups','展柜里的古城能否复原','jar 展厅并置|channels 遗迹平面','展览主题|排水布局','陈列位置反映展览组织方式，不能代替出土地点。|把同一时期的沟渠、房屋、道路叠到遗址平面上，追踪连接处。','跨时期遗迹在图上相交也可能从未接通。'],
    ['distinguish-a-pottery-findspot-from-a-place-of-production','甘谷鲵鱼纹陶瓶的来处','jar 甘谷发现|pit 窑址废品','留存地点|作坊归属','甘谷出土能确认这件陶瓶曾留存在当地。|将胎土、制作痕迹与窑址废品逐一比较，检验同一作坊的假说。','器物可通过交换流动，出土地和生产地要分开登记。'],
    ['distinguish-discovered-remains-from-a-proposed-archaeological-function','陶寺建筑朝向的解释','hall 建筑遗迹|clock 日出方位','原有结构|观象授时','遗迹保存了建筑朝向和特殊结构。|对照日出方位与结构的关系，可以提出观象授时的解释。','方位吻合仍需其他证据支持，不能将假说写成用途定论。'],
    ['distinguish-recovered-complete-ceramics-from-all-reported-shipwreck-finds','南海一号的两张清单','ship 已发现文物|jar 已出水完瓷','全部发现|其中一类','教材该处的18万余件指当时已发现的所有文物。|2000多件限定为其中已经出水的完整瓷器。','后者含在前者中，不能相加，也不能用差值求破损瓷器数。'],
    ['distinguish-yumen-pass-site-evidence-from-a-later-image-of-a-journey','玉门关与使团行程','gate 关址资料|scroll 使团记录','定位关口|逐站复原','遗址和地名说明可以定位汉代通往西域的重要关口。|在相应时期的地图上核对地名、日期，才能确认使团行经各站。','关口存在不等于每支使团都由此经过。'],
    ['early-chinese-script-system-vs-isolated-mark','甲骨成文与陶器刻符','tablet 成组卜辞|jar 单个刻符','组合规律|符号形态','同一个字在不同卜问中反复组合，显示商代已有成体系的文字。|孤立陶符可记录形态，要判断能否记录语言须寻找更多组合。','相似的外形无法代替反复出现的语言结构。'],
    ['early-state-converging-evidence','聚落怎样组织劳力','hall 大型工程|pit 墓葬与分区','组织能力|社会分工','大规模集中建设需要调动劳力。|聚落内功能分区和成组墓葬的等级差别，可以反映分工与权力。','先核对年代，跨时期材料不能直接拼成同一聚落的社会结构。'],
    ['erlitou-center-and-identification','二里头的中心聚落','hall 宫殿道路|channels 作坊分区','空间组织|生产分工','河南偃师二里头同期宫殿建筑和道路网显示空间组织。|分区手工业作坊显示生产活动已有分工。','这些是研究夏文化的线索，遗址名称和文献中的人名并非一一对应。'],
    ['han-paper-improvement-and-use','纸片早于蔡伦意味着什么','scroll 西汉纸片|tablet 纸简并用','出现下限|普及程度','西汉遗址纸片说明至迟西汉已有纸，早于东汉蔡伦的改进。|纸和简牍一度并用，各地使用纸的情况需要分别考察。','蔡伦推动的是技术改进与使用，早期纸片没有显示全国普及时间。'],
    ['mark-excavated-parts-and-inferred-parts-in-an-archaeological-reconstruction','拆开一幅器物复原图','shard 出土残片|jar 补全轮廓','实存部分|推定形态','实际出土部件可据编号、尺寸和接合处核对。|缺损部分可由接合角度或相似部件推测，需标出推测范围。','轮廓可推定时，缺失处的纹饰等细节仍可能未知。'],
    ['match-questions-about-an-artifact-to-context-material-or-decoration','器物年代表与工艺表','pit 共存材料|metal 加工痕迹','地点年代|制作技术','出土位置和可靠共存物为年代、地点判断提供依据。|成分及加工痕迹能回答材料和制作方式。','若关心纹样布局，还要转查器表图像。'],
    ['multiple-centers-culture-exchange','三处遗址与区域交流','map 各地遗址|bead 玉器与原料','区域发展|交流线索','良渚在长江下游，陶寺与石峁在黄河流域。各地都可见文明发展。|对照年代相近的建筑、玉器特征和原料来源，追查交流。','仅有异地同形不足以确认传播方向。'],
    ['neolithic-farming-evidence','用哪些遗存识别农业','grain 作物种子|pit 工具与窖穴','植物种类|加工储藏','鉴定作物种子可知聚落里出现了哪些作物。|加工工具和储藏设施可支持加工、存放等活动。','同一时期的多类证据相合，早期农业解释才更有力。'],
    ['past-remains-question-limit','人群亲缘和习俗相同吗','shard 人类化石|bead 工具与饰物','人群亲缘|文化联系','古人类化石可为研究人群亲缘提供线索。|工具、装饰品的用法和样式更适合讨论文化联系。','即便人群亲缘近也可能有不同习俗，语言问题还需语言证据。'],
    ['read-a-local-thickness-measurement-in-a-pottery-description','最薄处可以代表整器吗','jar 局部读数|scroll 多点测量表','局部厚度|整体分布','最薄处仅表示这一件器物上的某一测量位置。|沿器壁多点测量才能描述厚度变化，比较同类器物还要扩大样本。','最小值无法替代平均值，更不能直接推广到同类器物。'],
    ['read-an-official-seal-as-evidence-of-a-specific-title-grant','西晋授印与地方治理','seal 印文称号|scroll 办事文书','获授身份|管理范围','印文可以辨认西晋朝廷授给鲜卑首领的称号。|管理到哪些地方需要从具体地区的办事文书核实。','授印显示政权与各族首领的联系，不能单由称号画出边界。'],
    ['separate-an-imagined-papermaking-illustration-from-surviving-paper-evidence','给造纸图补上图注','scroll 想象图注|tablet 教材正文','图像来源|纸的作用','教材第85页图注已标明想象图，画面属于后来的设想。|正文讨论纸在书写和典籍流传中的作用。','纸的传播意义与画面是否真实还原每个细节需要分别论证。'],
    ['separate-terracotta-warrior-details-from-excavation-scale-evidence','秦俑的服饰与军阵','crowd 单俑装备|pit 俑坑位置表','造型细节|军阵构成','近看一件俑能辨认其服饰、姿态与表现的装备。|将各类俑的数量和位置还原到俑坑排列中，才可研究军阵构成。','不能把一件俑的装备当作所有士兵的配置。'],
    ['shandingdong-ornament-burial','山顶洞人的穿孔饰物','bead 钻孔兽牙|pit 埋葬位置','加工装饰|埋葬方式','观察兽牙孔口和磨制痕迹，可讨论加工技术与装饰用途。|墓葬和随葬材料的相对位置是研究埋葬方式的线索。','具体仪式和信念仍需其他材料，单件饰物不能直接证明。'],
    ['song-bell-record','卤簿钟的画面与流转','bells 钟身仪仗图|scroll 收藏记录','礼仪形象|流传经历','北宋卤簿钟因钟身仪仗图得名，图像呈现帝王出行礼仪。|核对器形特征以及每次收藏、迁移记录，才可衔接流传地点。','图中描绘的行进路线与钟本身的流转路线不可混用。'],
    ['use-multiple-mawangdui-find-types-without-treating-one-tomb-as-a-household-sample','素纱单衣与西汉衣着','shirt 单衣实物|map 各地出土表','丝织剪裁|社会差异','长沙马王堆汉墓的素纱单衣保存衣料和剪裁细节。|比较同时期不同地区和不同阶层的衣物遗存，才能研究衣着差异。','单件衣物可显示已达到的工艺水平，不能代表全民穿着。'],
    ['r847.002','曾侯乙编钟为什么成组','bells 成组编钟|pit 墓葬背景','铸造与音乐|贵族礼乐','大小、音高等与分组悬挂相配合，反映青铜铸造与音乐技术。|湖北随州曾侯乙墓的出土背景使整套编钟成为研究贵族礼乐的实物。','要确定某次演奏的曲目或场合还要查相应记载。'],
    ['r847.022','骨针与贝壳上的孔','bead 骨针针孔|bead 兽牙和贝壳','缝制衣物|制作饰品','山顶洞人磨制骨针并钻孔，具备缝制所需的工具条件。|穿孔的兽牙、贝壳显示制作装饰品的可能。','钻孔是共同技术，孔的位置和器形不同会指向不同用途。'],
    ['r848.001','郧县人与早期人类分布','shard 头骨化石|map 多地发现','当地活动|区域分布','湖北十堰郧阳发现的头骨化石提供长江流域早期人类活动的直接证据。|另标陕西蓝田、云南元谋等发现，呈现多个地区的活动线索。','多点分布本身不能确定迁徙先后或方向。'],
    ['r848.002','牛河梁的祭坛和积石冢','hall 祭坛与庙址|pit 积石冢','共同祭祀|社会差异','辽宁朝阳牛河梁红山文化的祭坛、女神庙等遗迹反映共同祭祀。|比较积石冢等墓葬，可讨论不同社会成员的地位。','比较须控制年代与保存差异，不能由祭祀建筑给个体排定等级。'],
    ['r848.006','三星堆的本地传统与联系','metal 青铜人头像|bead 礼器比较','古蜀特色|区域交流','青铜人头像等展示古蜀文明鲜明的本地特色。|当地玉礼器、青铜器与中原夏商时期器物的联系提示区域交流。','特色与交流可以同时存在，不能把相像理解为全部来自同一产地。'],
    ['china-modern-ledger-commemoration','黄花岗在哪里被纪念','map 墓址介绍|scroll 后人评价','纪念地点|后世影响','墓址资料可定位纪念地点。|后人评价反映后世如何理解与纪念这一历史事件。','后人评价的年代和事件发生的年代要分开记录。'],
    ['compare-ceramic-storage-and-habitation-evidence','有陶器就能判定久居吗','jar 储藏炊器|pit 房址灰坑','饮食活动|居住持续','陶器便于储藏和烹煮，可用于考察饮食活动。|房址使用、灰坑堆积和多次修补才有助于判断居住持续时间。','储藏方便不等于在同一地点长期定居。'],
    ['aegean-geography-and-polycentric-greek-poleis','希腊陶器跨海以后','jar 异地陶器|scroll 政治文书','海外贸易|政治管辖','异地发现希腊陶器可提示不同港口间有商品流通。|判定某城邦是否管辖异地，需要查政治组织、行政记录等。','雅典、斯巴达等各有政治组织，贸易联系不等于共同统治。'],
    ['ancient-indian-mathematical-and-literary-transmission','印度史诗的版本与史实','tablet 抄本译本|scroll 同期记录','文本传播|故事核实','梵语史诗的版本、抄本和译本年代可帮助追踪传播。|故事涉及的具体事件需与相关时期独立记录或遗物核对。','文字流传得早、流传得广都不能单独保证叙事属实。'],
    ['indus-cities-planning-and-archaeological-limits','摩亨佐·达罗的排水设施','channels 砖砌沟渠|tablet 当地文字','建设规划|具体官职','道路、房屋和相连的砖沟显示印度河流域古城有建设规划。|当地文字尚未得到公认的释读，现阶段不能据此辨认官职。','设施反映组织需求，不能替某个官职命名。'],
    ['pep9-early-civilization-compare-grave-groups-under-similar-recording-conditions','能否直接数随葬品','pit 同期墓群|bead 扰动记录','分化趋势|误差来源','同地区同时期的多座墓葬，若规模及随葬品差异明显，可讨论分化。|扰动和保存差异可能改变随葬品数量，先分组再比较。','样本太小或跨地区、跨时代，不能轻易概括整个人群。'],
    ['pep9-early-civilization-read-indus-site-legend-without-mixing-present-boundaries','叠放文化区和今日地名','map 古文化分布|map 现代政区图','古代分布|今天定位','古文化区说明特定时期的空间分布。|现代政区可辅助定位遗址现在位于何处。','现代边界不能作为古代文化区的界线。'],
    ['pyramids-royal-burials-and-labor-records','金字塔工程背后的人','tower 王室陵墓|scroll 配给资料','动员能力|劳动者生活','王室金字塔工程规模反映古埃及王权调集资源的能力。|工匠村落和配给记录有助于了解劳动者的生活条件。','单看建筑体量无法推出所有劳动者的身份和待遇。'],
    ['record-the-copying-chain-when-citing-an-ancient-inscription','抄本没抄下来的信息','scroll 后来抄本|tablet 原件影像','字形排列|破损刻痕','抄本显示抄录者所记的字形、次序和位置。|刻痕、材料与缺损需查原件或可靠原件影像。','抄录时期不能代替铭文原件的形成时间。'],
    ['separate-what-a-prehistoric-painting-shows-from-claims-about-its-makers','洞穴里为什么画动物','shard 岩壁画面|pit 空间与伴物','动物表现|绘画用途','野牛、马等形象显示绘画者观察与表现动物的能力。|比较壁画年代、洞内空间与伴出遗物，检验狩猎、仪式等解释。','画了动物无法确定这幅画用于哪一场活动。'],
    ['yamato-formation-and-early-east-asian-contact','日本列岛的印章与政治','seal 印章与器物|map 同期政区资料','早期联系|大和统治','中国古代文献与日本发现的有关印章、器物可互证早期联系。|约5世纪大和政权逐步扩大统治，范围变化需另查不同社群的政治关系。','交流物品到达的地点不一定成为同一政权管辖区。'],
    ['r847.089','营地里的人吃了什么','grain 植物残留|shard 骨痕与石器','采集食物|动物加工','辨别野生植物残留及其位置，有助于判断采集活动。|比较兽骨切痕与石器磨痕，可讨论加工动物的方式。','结合可靠人类活动层，排除自然堆积后再判断食物来源。'],
    ['separate-money-use-evidence-from-market-size-estimates','布币与刀币能告诉什么','metal 金属货币|scroll 交易资料','交换线索|市场规模','不同地区流通的布币、刀币留下商品交换的线索。|比较市场规模需核对交易记录、发现地点与发掘范围。','出土钱币数量多也可能源于发掘范围较大。'],
    ['distinguish-a-coin-name-from-its-first-issue-era','钱名里的开元','coins 开元通宝|clock 纪年记录','钱币名称|始铸时代','开元通宝的钱名有开创新纪元之意。|唐高祖武德年间开始铸造，早于唐玄宗开元年间。','断定某枚钱的年代还需版式与出土背景。'],
    ['read-a-song-shop-advertisement-as-a-pitch-rather-than-a-sales-ledger','白兔标记带来了多少买主','scroll 针铺广告|tablet 销售记录','招徕顾客|实际销路','宋代针铺用铺号和白兔图案便于识别，强调用料及批量优惠。|查实际成交数量、日期和买主才能验证广告带来的销路。','广告显示商家愿意提供的条件，不能把它当成成交账。'],
    ['song-peddler-picture-distinguish-portable-merchandise-and-fixed-shops','货郎的货架在移动吗','crowd 图中货郎|hall 临街店铺','沿街售卖|定点经营','《货郎图》中便于搬运的货架提示走街串巷卖货。|临街店铺在固定地点经营，顾客到店买货。','两种经营方式可以并存，单幅画不能提供各自份额。'],
    ['nine-upper-read-the-mali-gold-symbol-as-a-mapmakers-choice-not-a-quantity-table','地图上的国王和金块','map 国王形象|scroll 交易记录','财富形象|实际贸易量','欧洲地图用手持金块的曼萨·穆萨表现马里的财富。|马里控制部分产金区和重要商路，贸易量仍需查同期交易。','地图形象可研究制图者的认识，不是货物统计符号。'],
    ['cultivation-hunting-coexist','栽培以后还会狩猎吗','grain 栽培稻|bead 鱼骨兽骨','耕作加工|渔猎来源','栽培稻与加工工具提供种植和加工线索。|同期鱼骨、野生兽骨提示捕鱼和狩猎也可能继续。','核对共存关系后可考虑食物来源多样，不能将两类活动排成前后替代。'],
    ['social-records-steamer-model','黄鹄号与今天的模型','ship 复原模型|scroll 工场日记','船体构造|试制年代','复原模型用于展示轮船构造，黄鹄号是洋务运动时期机器造船的早期成果之一。|查工场日记等同期记录才有助于确定试制时间。','原物试制时间与模型制作年代要分开。']
  ];
  for(const [id,title,records,queries,observations,limit] of archive){
    const cards=records.split('|').map(s=>s.split(' ')),goals=queries.split('|'),points=observations.split('|');
    add(id,'archive',title,'先选要查的问题，再点选资料或并读两项。图标只示资料类型，待查线索不代表已出土。',
      [C('查什么',goals),C('取证',[...cards.map(c=>c[1]),'并读两项'])],'检验证据范围',([goal,k],show)=>{
        const ok=k===2||goal===k;
        const art=rect(0,0,360,200,'#f3e6cc',0)+rect(9,5,342,30,green)+txt(180,25,'查证目标 · '+goals[goal],ivory,15)+repeat(2,i=>{
          const x=93+174*i,on=i===k||k===2,col=show&&goal===i?green:on?stone:hair;
          return tap(1,i,rect(x-82,44,164,109,on?parchment:'#ebddc3',7,col,on||show&&goal===i?2:1)+
            line(x+18,107,x+36,126,col,9)+dot(x,86,34,on?ivory:dune,col,2)+specimen[cards[i][0]](x,86,on ? .84 : .65)+
            note(x,144,cards[i][1],on?ink:stone,15)+(show&&goal===i?stamp(x+57,66,'查',green):''));
        })+tap(1,2,sign(180,177,218,show?(ok?'已指向相关材料':'还需要另一项'):k===2?'并读中 · 检查各自范围':'点此并读两项',k===2?mint:ivory));
        return [art,k===2?points.join(' '):points[k],(ok?'重点核对':'当前材料不能单独解决这个问题，转查')+'「'+cards[goal][1]+'」。'+points[goal]+limit];
      });
  }

  // Moving parts and small quantitative counterexamples. Units are explicitly
  // synthetic. A question about historic measurements needs primary records.
  const waters=(x,y,w)=>place(x,y,rect(0,0,w,32,'#80bace',2)+repeat(3,i=>line(9+i*w*.3,9+6*i,24+i*w*.3,9+6*i,ivory,2)));
  const loss=(a,b)=>(a===b?'不变':a>b?'上升':'下降');
  const decimal=v=>Number(v.toFixed(2));
  const wheel=(cx,cy,r,angle,water=false)=>place(cx,cy,dot(0,0,r,'none',stone,6)+repeat(12,i=>place(0,0,
    line(0,0,r,0,stone,2)+(water?path('M'+(r-6)+' 2v-14h12V2Z',sand,stone):''),1,i*30))+dot(0,0,8,stone,umber)+dot(0,0,3,gold),1,angle);
  const benchTests=[
    ['distinguish-a-cylinder-seal-from-its-unrolled-impression','roller','让一枚滚印走过泥面','拖动金色把手，使滚印在泥面上向右滚动。图案为演示设计，一圈展开为八格。',
      [R('滚动',0,24,10,'格'),C('看哪里',['展开印迹','圆柱端面'])],'检查印章数',([n,k],show)=>{
        const x=36+12*n,r=48/Math.PI;
        const art=rect(0,0,360,200,dune,0)+rect(19,66,322,84,'#dcac7b',8,stone)+
          repeat(n,i=>{const u=42+i*12;return place(u,109,rect(-5,-32,10,62,i%8<4?'#d1a06b':'#f0be8b',2)+
            (i%8===0?path('M0 -23L5 -6L0 15L-5 -6Z',stone):i%2?line(0,-16,0,14,stone,2)+dot(0,-20,3,red):repeat(3,j=>dot(0,-16+14*j,4,'none',stone,2))))})+
          repeat(4,i=>line(36+96*i,63,36+96*i,151,umber,1,'3 3'))+
          rect(x-r,41,2*r,91,k?green:patina,1,green,1.5)+oval(x,132,r,5,patina,green,2)+
          repeat(5,i=>line(x-r+4,61+i*14,x+r-4,61+i*14,dune,2))+
          dot(x,41,r,k?gold:sand,green,2)+place(x,41,line(0,0,0,-14,red,3)+dot(0,0,3,green),1,45*n)+
          track(0,n,25,36,288,173)+note(x<166?246:103,29,k?'端面转动 '+decimal(n/8)+' 圈':'完整印纹 '+Math.floor(n/8)+' 组',umber,14);
        return [art,'滚过 '+n+' 格，展开 '+Math.floor(n/8)+' 组完整纹样，另有 '+n%8+' 格。'+(k?'端面红线每转回起点一次，就多印一组。':'深浅底色标出每圈的前后半段。'),
          '从头到尾都只有一枚滚印。古代两河流域的滚印可用于封缄、确认身份等。展板上的展开图也可能由现代复制品制成，须核对说明。'];
      }],
    ['read-tang-plough-and-waterwheel-images-by-their-different-farm-tasks','scoop','筒车怎样把水送到高处','选择农具，转动轮盘或改变犁入土的深度。蓝色是低处水流，金色筒为追踪标记。结构示意不标实际尺寸。',
      [C('观察',['筒车','曲辕犁']),R('演示进度',0,12,3,'格')],'辨别动力和用途',([plough,n],show)=>{
        const a=90+30*n,h=119+n*3,p=180-n*6;
        let art=rect(0,0,360,200,'#edf3e6',0)+path('M0 93Q66 39 137 91Q240 22 360 51V173H0Z','#c4dcc5');
        if(!plough){
          const x=94+57*Math.cos(a*Math.PI/180),y=91+57*Math.sin(a*Math.PI/180);
          art+=rect(183,73,177,103,sand)+waters(0,141,183)+waters(194,71,166)+repeat(4,i=>place(222+37*i,85,grain(0,0,.45)))+
            path('M100 44H171L206 66H360','none',stone,7)+path('M100 42H171L206 64H360','none',blue,3)+
            wheel(94,91,57,a,true)+dot(x,y,9,gold,stone,1.5)+dot(x,y,5,n<=6||n===12?blue:ivory)+
            arrow(23,163,73,163,ivory,3)+arrow(125,39,165,39,blue,2)+note(266,25,'高处水田',green,15)+note(266,136,n===6?'到达槽口':n>0&&n<6?'带水升高':n===0||n===12?'低处取水':'空筒返回',umber,15);
        }else{
          art+=rect(0,110,360,63,sand,1)+waters(0,86,360)+path('M0 104H360V173H0Z','#ba8f5d')+
            path('M'+p+' '+h+'Q'+(p+31)+' 72 '+(p+44)+' 52','none',stone,7)+
            path('M'+(p-86)+' 68Q'+(p-30)+' 20 '+(p+8)+' '+(h-14),'none',umber,8)+
            place(p,h,path('M-21 0L7 -19L18 -6Z',ink,umber,1.5))+line(p+12,h,p+92,h,ink,1,'4 4')+arrow(p+73,100,p+73,h,red)+
            note(80,25,'牵引方向',ink)+arrow(83,39,28,39,ink,2)+note(295,67,'调节耕深',green,14);
        }
        return [art+track(1,n,13,29,302,184),plough?'曲辕犁入土深浅随演示刻度变化。弯曲的辕有利于在水田作业、转向。':'金色筒从低处取水，随轮转动升高，再向槽中倾水。其他筒依次接替。',
          plough?'现在演示的是翻土。曲辕犁便于调节耕深和转向，筒车解决的是把低处的水送上来。':'水流推动轮子，筒随轮升高，水可沿高处槽道进入田地。这种动力与牵引犁翻土的作用不同。'];
      }],
    ['r848.011','axle','让两轮同时对上车辙','俯视教学模型，以格代替实际长度。调节轮距，再给前方道路换一组车辙。观察两轮中心线能否延续。',
      [R('轮距',2,6,4,'格'),C('前方辙距',['三格','四格','五格'],0)],'检查跨区通行',([n,k],show)=>{
        let art=rect(0,0,360,200,'#d3e4ce',0)+rect(63,0,234,200,sand,0)+line(65,96,295,96,stone,1,'6 4');
        for(const d of [-1,1]){
          const x=180+16*n*d,u=180+16*(3+k)*d;
          art+=line(u,5,u,93,stone,8)+line(180+64*d,100,180+64*d,192,stone,8)+line(x,7,x,192,x===u&&n===4?green:red,2,'4 4')+
            rect(x-7,112,14,50,umber,4)+line(x,117,x,157,hair,2);
        }
        art+=rect(169,103,22,65,stone)+line(180-16*n,137,180+16*n,137,umber,6)+rect(154,116,52,47,dune,5,stone,2)+
          arrow(180,82,180,22,green,4)+note(31,43,'前段')+note(31,63,(3+k)+'格')+note(31,132,'后段')+note(31,152,'4格')+
          grip(180+16*n,137,0,16)+note(328,94,'轮距')+note(328,115,n+'格');
        return [art,'轮距 '+n+' 格。'+(n===4?'对上后段。':'偏离后段。')+(n===k+3?'对上前段。':'偏离前段。'),
          (n===4&&k===1?'两段车辙与车轮均已对齐。':'一辆车要连续对上两段车辙，三处间距须一致。')+'秦统一车辆轮距和道路宽度，修筑以咸阳为中心的道路网，便利政令传递与物资调运。'];
      }],
    ['song-navigation-compass-observation','needle','阴云之下如何判方向','调整船头方向，切换天气。罗盘图简化为磁北朝上，忽略磁偏角，不模拟真实航线。',
      [R('船首角',0,315,90,'°',45),C('天气',['晴夜','阴云'])],'核对方向线索',([a,cloud],show)=>{
        const dirs=['北','东北','东','东南','南','西南','西','西北'];
        const art=rect(0,0,360,200,'#21485d',0)+repeat(16,i=>dot((29*i+47)%340,13+(43*i)%130,1.6,ivory))+
          (cloud?repeat(5,i=>oval(44+70*i,50+25*(i%2),70,58,'#78929b','none')):dot(287,37,11,ivory)+dot(282,34,10,'#21485d'))+
          dot(108,98,86,dune,stone,3)+dot(108,98,61,ivory,hair)+repeat(24,i=>place(108,98,line(0,-59,0,-53,hair,1),1,i*15))+
          repeat(4,i=>note(108+72*Math.sin(i*Math.PI/2),103-72*Math.cos(i*Math.PI/2),dirs[i*2]))+
          place(108,98,path('M0 -49Q29 -19 15 41H-15Q-29 -19 0 -49Z',sand,stone,2)+arrow(0,22,0,-39,stone,5),1,a)+
          dot(108,98,21,ivory,stone,2)+path('M108 79L101 98H115Z',red)+path('M108 117L101 98H115Z',green)+
          note(274,119,'船首 · '+dirs[a/45],ivory,15)+note(274,146,'红针 · 北',ivory,15);
        return [art,'船首朝'+dirs[a/45]+'，红色针端仍指北。'+(cloud?'云遮星辰，离岸后也难依靠岸标。':'晴夜还可用天象校验航向。'),
          '宋代海船已用指南针辨方向。磁针提供方位参照，不能直接报出船只的位置、离港距离或是否即将抵达。'];
      }],
    ['han-princely-domains-push-grace','fiefs','封地怎样随分封缩小','同一块示意封地分成十二格。试着改变每轮划出的格数与轮次，观察原王国辖地。格数不表示汉代实际分配办法。',
      [R('分封轮次',0,3,1,'轮'),C('每轮划出',['一格','两格','三格'],1)],'解释辖地变化',([n,k],show)=>{
        const left=12-n*(k+1),colors=[mint,sand,sky,'#facab1'];
        const art=rect(0,0,360,200,dune)+repeat(12,i=>{const g=i<left?0:Math.ceil((12-i)/(k+1)),x=16+55*(i%4),y=13+52*Math.floor(i/4);
          return rect(x,y,52,49,colors[g],5,g?stone:green)+note(x+26,y+29,g?'侯 '+g:'王',g?stone:green,16)})+
          hall(292,49,.95)+note(292,99,'王国留辖')+note(292,128,left+' 格',green,21)+track(0,n,4,35,290,180);
        return [art,'原王国剩 '+left+' 格，分给其他子弟 '+(12-left)+' 格。回到第零轮可看分封前的整体。',
          '汉武帝采纳主父偃建议，允许诸侯王分地给其他子弟。持续分封使王国辖地逐渐缩小，中央对地方的控制增强。模型只表现这一方向。'];
      }],
    ['yuan-post-relay','relay','急递铺怎样算送达时间','设一份公文经过三个路段，每段正常用两格时间，规定七格内送达。改变交接和路况。数字均为教学假设。',
      [R('交接共耗时',0,3,1,'格'),C('路况',['畅通','中段多耗两格'])],'核验时限',([delay,k],show)=>{
        const total=6+2*k+delay;
        const art=rect(0,0,360,200,dune)+repeat(3,i=>line(35+i*96,70,131+i*96,70,i===1&&k?red:green,4)+note(83+i*96,47,i===1&&k?'4格':'2格'))+
          repeat(4,i=>hall(35+i*96,70,.7)+note(35+i*96,112,['发出','交接','交接','接收'][i]))+
          repeat(11,i=>rect(17+i*30,133,27,21,i<total?(i<7?green:red):ivory,2))+
          line(225,128,225,162,red,2)+note(225,182,'规定时限',red,14);
        return [art,'行进 '+(6+2*k)+' 格，交接 '+delay+' 格，共 '+total+' 格。示意条中红色表示超过时限。',(total>7?'超过规定 '+(total-7)+' 格。':'符合示例时限。')+'元代急递铺实行铺兵分段接力。规定反映制度要求，实际送达仍应核对起止时间与交接记录。'];
      }],
    ['tang-rural-periodic-markets-and-transport-junctions','market','唐代草市怎样让买卖双方相遇','虚构一处渡口每隔三天开市。选择赶集日和集合地点，观察农户、商贩能否按约定见面。',
      [R('赶集日期',1,9,3,'日'),C('目的地',['渡口','另一处村口'])],'核对聚集条件',([d,k],show)=>{
        const market=d%3===1;
        const art=rect(0,0,360,200,'#d4e3cd',0)+path('M0 49Q120 37 164 66T360 54','none','#7db4c9',27)+
          hall(49,95,.7)+ship(213,66,.72)+line(79,101,260,101,stone,3,'5 3')+note(52,134,'村口')+note(274,134,'渡口')+
          person(k?77:234,111,jade,.92)+(market?person(264,111,red,.95)+person(289,112,blue,.9):'')+
          repeat(9,i=>tap(0,i+1,rect(14+i*37,151,34,34,d===i+1?gold:i%3===0?mint:ivory,4,i%3===0?green:hair,i%3===0?2:1)+note(31+i*37,173,i+1)))+
          banner('约定集日 · 一、四、七日到渡口',24,green);
        return [art,'第 '+d+' 日，'+(market?'渡口有商贩。':'渡口不是约定的集市日。')+'农户来到'+(k?'村口。':'渡口。'),
          (market&&!k?'本次时间和地点均吻合。':'时间、地点尚未同时吻合。')+'渡口、桥头方便人员集散，约定集日让分散居住的农户与商贩集中交易。'];
      }],

    ['record-parcel-bounds-and-reconcile-neighbour-references-in-a-cadastral-book','parcel','把两份田册对到一起','看旧册中柳田的四至。把待核地块移到合适位置，试试相邻地物不一样时怎么办。田名、地块为虚构示例。',
      [C('候选地块',['西侧','中间','东侧'],0),C('北邻',['水渠','竹林'])],'核对四至',([p,k],show)=>{
        const x=59+121*p;
        const art=rect(0,0,360,200,dune)+repeat(3,i=>{
          const cx=59+121*i;return tap(0,i,rect(cx-54,47,108,67,i===p?gold:mint,4,stone)+repeat(4,j=>line(cx-44,57+j*15,cx+44,57+j*15,green,1))+sign(cx,81,80,i===p?'柳田':['桑田','中地','荷田'][i]));
        })+(k?repeat(11,i=>tree(15+i*32,40,.67)):waters(0,5,360))+sign(180,21,74,k?'竹林':'水渠')+
          rect(7,121,346,19,hair)+note(180,136,'南路',ink)+banner('旧册 · 东荷田  南路  西桑田  北水渠',175);
        return [art,'目前柳田北邻'+(k?'竹林':'水渠')+'，南邻路，'+['东边是中地，西邻待查。','东邻荷田，西邻桑田。','西边是中地，东邻待查。'][p],(p===1&&!k?'四至相符，是同一地块的候选。':'至少一处边界尚未对应。')+'明清田册中的四至记地块的四面相邻处。还须比对村名、年代和地物变动。'];
      }],
    ['r848.022','tax','新增人口影响哪笔丁银','把旧有丁银总额设为十格，观察新增登记和田赋分摊变化。只演示政策方向，格数不作清代真实税率。',
      [C('政策',['康熙固定总额','雍正摊入田赋']),R('新增登记',0,5,2,'人')],'核对征收依据',([k,n],show)=>{
        const art=rect(0,0,360,200,dune)+repeat(10,i=>person(30+33*i,59,i<5?green:i-5<n?red:hair,.85))+
          note(178,80,'原有 5 人 · 新增 '+n+' 人 · 灰色为未用名额',ink,13)+
          repeat(10,i=>rect(17+33*i,107,28,42,k?mint:parchment,3,stone)+
            (k?field(31+i*33,136,.38):'')+dot(31+33*i,121,10,gold,stone)+rect(28+33*i,118,6,6,ivory,1,stone))+
          banner(k?'原丁银摊入田赋征收':'丁银总额固定为十格');
        return [art,'登记人数 '+(5+n)+' 人。'+(k?'以田赋为依托征收，不按新增人头另增丁银。':'新增登记不使丁银总额增加。'),
          '康熙年间固定丁银总额，雍正年间进一步摊入田赋。赋税和登记人口之间的直接联系减弱，户籍中新增人数不一定全是新出生人口。'];
      }],
    ['compare-farm-household-and-cultivated-land-shares-before-land-reform','shares','用两把尺看土地分配','分别擦亮两条百分尺。箭头表明超过或不足，约数只标参考位置。数据来自本课所引教材第10页。',
      [C('组别',['地主、富农','贫农、雇农']),C('强调分母',['全部农户','全部耕地'])],'对读两项比例',([g,k],show)=>{
        const data=g?[[57,'57%以上',1],[14,'约14%',0]]:[[7,'不到7%',-1],[50,'50%以上',1]];
        const art=rect(0,0,360,200,dune)+repeat(2,i=>{
          const [n,label,d]=data[i],x=24+3.12*n,y=48+i*85;
          return tap(1,i,rect(10,y-41,340,80,i===k?parchment:dune,5)+note(80,y-14,i?'占全部耕地':'占全部农户')+
            note(260,y-14,label,i===k?green:stone,16)+rect(24,y,312,13,hair)+dot(x,y+6,6,red)+
            (d?arrow(x,y+6,x+d*Math.min(38,n*3),y+6,red,3):'')+repeat(5,j=>note(24+j*78,y+32,25*j+'%',stone,11)));
        });
        return [art,(g?'贫农、雇农':'地主、富农')+'占'+(k?'全部耕地':'全部农户')+'的比例为'+data[k][1]+'。另一个百分数的分母不同。',
          '土地改革前，这一组农户份额为'+data[0][1]+'，耕地份额为'+data[1][1]+'。两项对照显示分配差异，不能相减当作田亩数。某户田亩需查田册。'];
      }],
    ['recover-relative-change-from-a-historical-index-and-its-base-year','index','指数差是不是增长率','选择比较起点，再改变结束年份的产量指数。原始基期固定为100，各指数是教学例数。',
      [C('比较起点',['原基期 100','后来 120'],1),R('结束指数',100,160,135,'',5)],'重算增幅',([k,n],show)=>{
        const base=k?120:100,rate=decimal(100*(n-base)/base);
        const art=rect(0,0,360,200,dune)+repeat(4,i=>line(30,154-40*i,331,154-40*i,hair,1,'3 5'))+
          repeat(2,i=>{const v=i?n:base;return rect(63+i*167,161-v*.8,67,v*.8,i?green:stone,3)+note(96+i*167,151-v*.8,v,ink,16)+note(96+i*167,183,i?'结束指数':'起点指数')})+
          line(131,161-base*.8,228,161-base*.8,red,2,'5 3')+note(180,115,show?rate+'%':(n-base)+'点',red,15);
        return [art,'指数从 '+base+' 到 '+n+'，相差 '+(n-base)+' 点。调整起点，看结束指数相同时增幅怎样变化。',
          '增幅用差值除以比较起点。（'+n+' − '+base+'）÷ '+base+' × 100% ≈ '+rate+'%。只有比较起点为100，指数点数变化才与百分比变化的数值相同。'];
      }],
    ['hanjia-evidence-scale','granary','含嘉仓只开一窖能看到什么','模拟核查一组粮窖。先单查160号，再选择同期使用清单，逐窖补入存量记录。图中其他窖和格数均为演示假设。',
      [C('查哪组',['仅160号','同期清单']),R('存量记录',1,5,2,'份')],'判断能否合计',([k,n],show)=>{
        const stock=[4,3,6,5,2],total=stock.slice(0,k?n:1).reduce((a,b)=>a+b);
        const art=rect(0,0,360,200,'#caddc8',0)+rect(0,66,360,134,'#ccaa7c',0)+hall(57,47,.65)+note(220,38,'洛阳 · 含嘉仓示意剖面',ink,15)+
          repeat(5,i=>{const x=42+i*69,on=i===0||k&&i<n;return rect(x-26,74,52,80,umber,13)+
            (on?repeat(stock[i],j=>rect(x-20,139-10*j,40,8,gold,2)):note(x,121,'？',ivory,21))+sign(x,177,63,i===0?'160号':'示例'+i)});
        return [art,'可核记录 '+(k?n:1)+' 份，相应存量为 '+total+' 格。'+(k&&n===5?'已覆盖模拟清单。':'未查到的记录不能当作零。'),
          '洛阳含嘉仓的160号窖有炭化谷物，这能说明该窖曾储粮。估算全仓库存仍要确定当期使用了哪些粮窖以及各窖的实际存量。'];
      }],
    ['interpret-a-cumulative-model-production-count-with-its-time-cutoff','assembly','让底盘沿着装配线移动','拖动生产节拍，让各岗位依次装上车轮和车身。节拍、工序和数量都是简化示例，不是福特工厂的实际数据。',
      [R('生产节拍',1,9,4,'步'),C('产量口径',['本段','含上段五辆'])],'检查生产规模',([n,k],show)=>{
        const count=Math.max(0,n-2),art=rect(0,0,360,200,dune)+repeat(3,i=>{
          const x=61+i*119;
          return tap(0,i+1,sign(x,28,110,['放底盘','装车轮','装车身'][i],i<n?mint:parchment)+
            (i<n?rect(x-42,90,84,11,stone,2):'')+(i<n&&i>0?repeat(2,j=>dot(x-24+48*j,102,10,ink)+dot(x-24+48*j,102,4,hair)):'')+
            (i<n&&i>1?place(x,90,path('M-38 0V-17H-20L-10 -40H19L24 -17H40V0Z',green,umber)+rect(-8,-36,21,18,sky,2)):''));
        })+rect(7,113,346,12,hair)+repeat(16,i=>dot(15+i*22,119,4,stone))+banner((k?'两段合计 ':'本段完成 ')+(count+5*k)+' 辆',150)+track(0,n-1,9,24,312,177);
        return [art,'第 '+n+' 步，本段有 '+count+' 辆完成最后一道工序。'+(k?'已把上段五辆计入累计量。':'不计入上段产量。'),
          '福特汽车厂把装配分成连续工序，零部件沿线移动，便于大批量生产T型汽车。比较车型，须同时使用年产量或同一时期的累计量。'];
      }]
  ];
  for(const args of benchTests)add(...args);

  // Two periods share their scope and units. Sliders deliberately allow the
  // total to increase while a per-person or sector measure declines.
  const ratios=[
    ['qing-population-growth-and-land-per-person','人口和垦田哪项涨得快','耕地','人口','人均耕地','亩','人','明清部分地区人口增速超过耕地增速，人地压力可能增加。比较前要统一地域和人口口径。'],
    ['compare-historical-output-totals-and-per-capita-indicators-using-population','总量与人均能否反向','总产量','同期人口','人均产量','份','人','总量增加并不保证人均增加。分子和分母须来自同年、同一地区。'],
    ['industrial-urbanization-population-and-migration-measures','城市变大就更城市化吗','城镇人口','总人口','城镇人口占比','人','人','工业和服务业创造岗位，可能吸引乡村人口进城。城镇人口增长不一定等于城镇化率上升。',true],
    ['population-resource-and-sustainable-development-indicators','总用水与个人用水','用水量','同期人口','人均用水','吨','人','讨论资源消耗和可持续发展，总用水量与人均用水量需要分别解释。'],
    ['pressure-scale','人均资源为何减少','资源总量','人口','人均资源','份','人','现有资源总量和人均资源揭示不同问题。长期变化需要逐期核对。'],
    ['compare-industrial-starting-points-using-the-years-in-each-table-heading','钢产量够不够说明工业水平','钢产量','同期人口','人均钢产量','吨','人','新中国成立初期工业基础薄弱。跨国比较钢产量除看总量还要看人均，并统一年份及单位。'],
    ['interpret-jiangnan-bureau-overhead-share-with-its-denominator-and-peak','最高费用占比能否代表每年','非生产费','总经费','非生产费占比','份','份','江南机器制造总局材料的55%是峰值。模拟一组较低读数，即可看出峰值与逐年比例的区别。',true],
    ['read-current-price-and-poverty-standard-notes-on-the-1978-2012-living-standards-chart','收入增加能多买几份吗','收入','每份价格','可购数量','元','元','按当年价格记录的是名义收入，购买力还取决于物价。示例只比较同一种可分割商品。'],
    ['song-southward-economic-center-evidence','南方增长等于重心南移吗','南方产出','全国产出','南方所占比重','份','份','经济重心南移从唐朝中期开始，到南宋最后完成。要结合农业、手工业、商业和财政资料，观察南北相对比重。',true],
    ['industrial-growth-and-worker-living-conditions','工资涨了生活会更好吗','工资','同篮商品价格','可购篮数','元','元','机器生产提高产量，工人生活还受工时、住房与食品价格影响。示例按同一篮商品折算，可计部分篮。'],
    ['postwar-us-growth-and-economic-structure','新产业份额如何变化','新产业产出','总产出','产业份额','份','份','美国20世纪90年代信息技术等产业迅速发展。要判断产业结构变化，须比较同口径的产出或就业份额。',true],
    ['r847.112','一家企业扩大后占多少市场','企业销量','市场总销量','市场份额','份','份','大企业可通过扩产或兼并扩大份额。判定是否有垄断组织还要查协议和控制价格、销路的证据。',true]
  ];
  for(const [id,title,num,den,label,u,v,limit,pct] of ratios){
    const fixed=pct?[6,20]:[24,8],base=fixed[0]/fixed[1],factor=pct?100:1,end=pct?'%':'';
    add(id,'ratio',title,'调节第二期的两项数值。图中统一使用教学例数，不代表史实。先看总量，再比较两期的'+label+'。',
      [R('后期'+num,pct?1:12,pct?12:48,pct?7:30,u),R('后期'+den,pct?12:4,pct?32:16,pct?26:12,v)],'核对分母',([a,b],show)=>{
        const z=a/b,top=pct?1:12;
        const art=rect(0,0,360,200,dune)+repeat(2,i=>{
          const x=94+i*172,[m,n]=i?[a,b]:fixed,val=m/n;
          return panel(x-81,7,162,151)+note(x,29,(i?'后期':'前期')+' · '+label,green,14)+
            rect(x-65,44,130,26,dune,4)+rect(x-65,44,val/top*130,26,i?green:stone,4)+
            note(x,94,decimal(val*factor)+end,i?green:stone,18)+note(x,119,num+' '+m+u)+note(x,142,den+' '+n+v);
        })+banner(show?label+loss(z,base):'比较相同范围的分子与分母',185);
        return [art,num+loss(a,fixed[0])+'，'+den+loss(b,fixed[1])+'。后期'+label+'为 '+a+' ÷ '+b+(pct?' × 100%':'')+' ≈ '+decimal(z*factor)+end+'。',
          label+'从 '+decimal(base*factor)+end+' 到 '+decimal(z*factor)+end+'，'+loss(z,base)+'。'+limit];
      });
  }

  // A three-part exhibit: pin evidence on the table, open one panel at a time,
  // then remove a piece and find which part of the claim loses its support.
  // The branches are evidentiary links rather than asserted causal effects.
  const exhibits=[
    ['iron-oxen-farming-capacity','春秋战国的两种耕作变化','shard 铁农具|field 牛耕|clock 使用时期','铁制农具有助开垦和深耕|牛拉犁把畜力用于翻土，提高生产效率|春秋开始使用，战国进一步推广','早期发现一件农具，不等于所有地区已普遍采用。'],
    ['jiangnan-harvest-diversity','魏晋南北朝的江南农家','grain 粮食收成|shirt 养蚕|tree 果树','比较同地区同口径收获记录，查粮食是否增产|养蚕说明经营中还有丝织原料来源|栽培果树又提供一种经营类型','多种经营需比较品种，粮食增产需比较产量，两者口径不同。'],
    ['late-ming-rural-crisis-and-uprising','明朝末年的长时段与节点','scroll 财政赋役|field 局部灾害|gate 北京失守','财政与政治困难持续，赋役加重|一些地区遭灾，生活负担与原有矛盾交织|李自成军于1644年进入北京，明朝灭亡','灾害、负担等解释起义扩展的背景，北京失守是政权变化的具体事件。'],
    ['ming-qing-american-crops-and-adoption','从港口到田间的作物','map 原产地|ship 抵达|grain 推广','玉米、甘薯原产美洲|明代引入我国，港口记录可以提示到达时间|明清时期逐步推广，部分丘陵、旱地也能种植','到港和大范围种植之间可能相隔多年，推广应查各地农事记载。'],
    ['qing-social-conflicts-and-white-lotus','清代社会压力从何而来','crowd 人口压力|field 土地兼并|scroll 赋役吏治','清代人口增长，人均耕地减少|土地兼并使部分农民失去土地|贫困与沉重负担、吏治腐败等问题相互交织','这些因素可共同解释矛盾加深，不能断言某项压力必然导致当地起义。'],
    ['song-farming-crops-and-water-management','占城稻和南方农业','grain 稻种|clock 农时|channels 水利','北宋推广从越南引进的占城稻|早熟腾出农时，部分地区可以增加复种|水利和灌溉条件也影响实际收成','查复种先看同一块地一年内的耕收轮次，增产还要看收获记录。'],
    ['sui-reform-types','隋初的户籍与经济恢复','scroll 户籍整顿|hall 精简机构|field 耕地人口','核实人口使政府掌握更多户口和赋役来源|精简机构、减轻负担属于治理措施|耕地增加、人口增长提供社会经济恢复的线索','新增登记可能包括原本漏报的户口，不能全部折算为新生人口。'],
    ['tang-production-city-craft','在唐代经济中追一件商品','field 农业|jar 制造|hall 市肆','曲辕犁便于耕作，筒车用于提水灌溉|丝织与制瓷工艺体现制造活动|长安东市、西市等提供交易空间','农具、作坊、市肆各有证明范围，商品成交量另查交易资料。'],
    ['use-agricultural-book-categories-to-locate-a-claim-and-check-its-passage','打开徐光启的农学分类','field 田制|grain 农事|channels 水利','查田地管理与制度，先找田制类材料|查耕作技术和农时，先找农事类材料|查灌溉条件与设施，先找水利类材料','《农政全书》将多种生产条件纳入农学，找到类目后还要查具体段落。'],
    ['r845.009','秦代农户的双重负担','scroll 赋税|gate 工程徭役|clock 农时','农户缴纳赋税，可支配的收成受影响|修长城、陵墓等工程征发大量劳力|劳力长期离家可能错过播种、收获等农时','赋税和徭役通过不同途径影响生计，不能只用纳税数解释全部负担。'],
    ['r847.032','三国各地如何发展生产','grain 曹魏|shirt 蜀汉|ship 孙吴','重视屯田以保证粮食供应|发展织锦业|在江南发展农业和造船业','战争影响生产，部分区域开发仍在继续。不能把一地事例推到三国。'],
    ['match-a-reform-contract-issue-record-with-a-separate-harvest-evidence-card','小岗村怎样安排经营','field 土地权属|scroll 承包合同|grain 家庭收益','土地仍归集体所有|安徽凤阳小岗村等地探索包干到户，由农户承包经营|劳动成果与家庭收益更直接相连，能调动生产积极性','发放合同可查制度实施，实际收成还需收获和家庭收支记录。'],
    ['trace-industrial-and-urban-inputs-in-new-rural-policy-records','从城乡支持追到乡村使用','factory 农机技术|hall 学校医院|scroll 使用记录','工业部门向农村提供农机与加工技术|城镇学校、医院与乡村结对有助于改善公共服务|核查设备使用、服务对象和使用时间才知道是否落地','拨付有凭据不能代替真实使用，还需比较使用前后的实际效果。'],
    ['r847.054','抗日根据地怎样应对困难','scroll 租息安排|crowd 团结抗日|grain 生产自给','地主减租减息，农民交租交息|减轻农民负担，有利于团结各阶层抗日|军民通过大生产运动开荒种地、努力自给','减租减息重在调整负担，大生产运动重在应对物资困难。'],
    ['r848.039','分得土地后收成怎样变化','field 分地农具|scroll 租约|grain 自留收成','土地改革使许多原来租种地主土地的农民分得土地和农具|耕种所分土地不再向地主缴租|可以留下更多收成，用于生活和发展生产','即使产量相同，地租负担减轻也会改变农户可支配的收成。'],
    ['india-burden','一战期间印度承担了什么','crowd 人力|grain 物资|scroll 经费','英国从印度征召士兵，查看征召人数|调集粮食等物资，核对数量及其计量单位|经费负担要查征收或财政支出记录','三类负担加重民众困难，推动战后反英情绪高涨。人数、物资与金额不能直接相加。'],
    ['western-europe-lord-vassal-obligations-and-land','中古西欧封授的双方','field 土地封授|gate 保护|crowd 效忠服务','封君向封臣封授土地等，土地封授是关系纽带|封君向封臣提供保护|封臣向封君宣誓效忠，并承担军事服务等义务','义务是双向的。具体期限和内容还要依时代、地区查明。'],
    ['r847.090','早期农业怎样改变食物来源','grain 栽培植物|bead 饲养与渔猎|map 地区比较','栽培让人类能够主动生产部分食物|饲养动物并不意味着采集和狩猎从此消失|西亚较早栽培小麦、大麦，东亚一些地区栽培水稻','不同地区转变并不同步，不能用某一处作物的年代代表全世界。'],
    ['r847.097','湖上城市如何连接陆地','channels 堤道|field 人工田|ship 水道','特诺奇蒂特兰城以堤道联系陆地|阿兹特克人在浅水处用泥土、植物等构筑田地|水道用于运输人员或物资','连接、耕作和运输解决不同问题，共同体现对墨西哥高原湖沼环境的适应。'],
    ['ming-qing-workshops-and-commercial-cities','江南丝织工场的机户与机工','shirt 设备原料|crowd 机工劳动|scroll 工钱','机户出资购置织机、提供原料|机工付出劳动完成生产|领取工钱的记录能支持雇佣关系的判断','家庭手工业与雇佣工场长期并存。货运记录只能直接说明流通。'],
    ['separate-textual-recovery-claims-from-craft-object-evidence-in-early-han-sources','汉代漆器能代表多少家庭','jar 木胎与漆|scroll 文献记述|hall 家庭比较','木胎等器物经多道工序涂漆，实物保留造型和装饰|文献关于社会恢复的概括需落实到所记时代和对象|比较不同家庭用品才有助于研究生活改善','精美漆器能显示工艺，无法单独代表普通家庭的生活水平。'],
    ['china-modern-ledger-migration','战火中迁往内地的工厂','map 迁出地|factory 机器设备|crowd 技术人员','全民族抗战爆发后，沿海和沿江工业区受到威胁|一些工厂将设备迁入内地，保存部分工业生产能力|技术人员也向内地迁移，有助于为长期抗战提供物资','厂数、设备数、人数应各记范围和约数。迁出数也不能直接当作复工数。'],
    ['new-republic-consolidation-and-social-order-evidence','新中国成立初期的物价','grain 调运物资|hall 市场管理|scroll 财政收支','调运粮食、棉纱等物资，缓解市场供应困难|打击投机，应对价格波动|统一管理财政收支，处理财政困难','这些措施为稳定物价、恢复国民经济创造条件，效果可结合物价与财政资料判断。'],
    ['qian-xuesen-deng-jiaxian-scientific-cooperation-and-historical-evidence','科研贡献怎样归属','scroll 钱学森|tablet 邓稼先|crowd 协作群体','钱学森为我国导弹和航天事业作出重要贡献|邓稼先参与领导我国核武器理论研究和设计|众多科研单位与建设者参与“两弹一星”工作','介绍个人贡献须说明领域和分工，不能把集体成果归为一人独立完成。'],
    ['separate-a-technology-education-argument-from-evidence-that-an-industry-adopted-it','技术从成果到企业日常','scroll 成果记录|factory 试用改造|crowd 推广应用','成果记录可确认技术已经提出或研制|试用、设备改造和人员培训是进入生产的环节|核查实际投产记录与采用范围，才能了解推广程度','评价推广效果再比较同类产品的质量、产量和成本。'],
    ['r845.012','近代民族工业的短暂春天','map 欧洲战局|factory 国内投资|ship 战后竞争','一战期间欧洲列强忙于战争，暂时放松对中国的经济侵略|国内投资增加，纺织、面粉等行业迅速发展|战后外国商品竞争加剧，有利条件未能持久','国际局势提供机会，国内实业投资参与推动增长，战后条件又发生变化。'],
    ['r846.023','公私合营怎样改变所有制','factory 原有企业|scroll 赎买政策|hall 所有制变化','改造涉及原资本主义工商业的生产资料私有制|国家通过公私合营等形式，实行赎买政策|逐步转向社会主义公有制','政策方式和所有制变化相关，但识别具体企业的进度还要查当时的企业资料。'],
    ['britains-early-industrialization-and-diffusion','一台机器和一个地区','clock 英国起点|map 地域扩展|factory 机器占比','第一次工业革命于18世纪后期首先在英国展开|随后扩展到欧洲大陆和北美等地|地区工业化程度要考察工厂分布和机器生产所占比重','首台机器的引入时间不能代表全地区完成工业化的时间。'],
    ['compare-first-and-second-industrialization-power-and-industry','从蒸汽到电力的证据','factory 蒸汽动力|clock 新兴产业|map 实际覆盖','第一次工业革命中蒸汽机得到广泛应用|第二次工业革命中电力、内燃机和化学工业发展突出|各国电气化进度要查发电设施、工业用电和覆盖范围的变化','新技术出现和大面积覆盖之间可能相隔很久。'],
    ['industrial-factory-organization','机器怎样改变工作地点','hall 家庭作坊|factory 机器集中|clock 统一工时','早期家庭作坊中劳动者较分散|机器和动力设备需要集中使用，工人逐渐转入工厂|工厂按统一时间、分工及操作要求安排生产','机器集中与劳动组织变化相联系，说明现代工厂制度的发展。'],
    ['industrial-women-child-labor-and-factory-regulation','工厂保护规定保护到谁','crowd 年龄与岗位|scroll 法规适用|factory 工厂执行','妇女与儿童参与纺织等行业，先查年龄与岗位分布|19世纪一些国家出台针对部分工厂的工时、年龄或教育规定|查看监察与工资记录，核实哪些工人实际获得保护','法规公布、适用范围和日常执行需要分别核查。'],
    ['industry-social-indicators','工业化怎样进入社会生活','hall 学校|channels 城市设施|crowd 家庭使用','比较入学人数及适龄人口，考察大众教育普及|城市通电记录可确定基础设施到达时间|家庭接电和用电记录反映普通居民的实际使用','第二次工业革命的社会影响要用分领域的社会资料核查，专利数量并不能代替。'],
    ['medieval-guilds-merchants-and-urban-occupations','行会怎样管理手艺人','crowd 学徒训练|scroll 入行规章|shirt 产品质量','中古西欧同业手工业者组织行会，规定训练方式|入行资格可以维护成员利益，也可能限制外人加入|行会还可规定产品质量等事项','研究特定城市和行业须看当地章程，不能认为所有行会都有相同门槛。'],
    ['putting-out-and-centralized-handicraft-workshops','原料如何抵达手艺人','shirt 原料发放|hall 分散生产|crowd 集中协作','经营者提供原料，组织生产与产品收取|商人将原料分给各家工人，定期收货和支付报酬|工人也能集中在一起分工协作','两种方式主要依靠手工劳动，场所集中不能单独作为机器生产的证据。'],
    ['watt-improvement-and-steam-power-adoption','瓦特改进与蒸汽机普及','channels 早期排水|factory 技术改进|scroll 采用条件','瓦特之前已有用于排水等工作的蒸汽机|分离冷凝等改进降低燃料消耗，后续机型扩大用途|工场还要考虑煤、投资、运输与维护','发明、改进、实际采用分别查技术记载和工场购买、使用资料。'],
    ['r847.098','西欧城乡经营者的变化','field 租地雇工|shirt 发料制货|hall 市场销售','中世纪晚期一些富裕农民租入更多土地并雇人耕作|城市商人向手工业者提供原料、组织生产|农产品进入市场，商人也组织手工业品销售','城乡经营方式发生变化，推动新兴社会力量壮大，但生产领域和劳动组织有别。'],
    ['r847.113','钢材供给与需求怎样联动','factory 技术改进|ship 下游用途|scroll 追加需求','19世纪后半期炼钢技术进步，能以较低成本大批生产钢材|铁路、桥梁、轮船、机器制造大量使用钢材|这些行业的需求增加又推动钢铁工业扩张','联系是双向的。不能把技术、价格或下游需求单独当作唯一原因。'],
    ['r845.002','秦统一的三类标准','tablet 文字|coins 货币|scroll 度量衡','小篆作为通行的规范文字，便利文书往来|圆形方孔半两钱作为统一货币，方便交易|统一长度、容量、重量的标准，减少换算障碍','统一标准分别解决读写、支付与计量问题，不能仅凭一种器物同时确认三项落实。'],
    ['restoration-of-entrance-exams-and-education-access','恢复高考后谁进入了高校','scroll 招生意见|tablet 准考证|hall 录取材料','1977年恢复高考，招生意见记录制度变化|准考证提供个人报考线索，约570万考生是当年考生口径|录取材料反映录取结果，当年录取约27.3万人','考生和录取者存在包含关系，不能相加作参加人数。'],
    ['steel-production-scale-and-infrastructure-demand','钢材变便宜后用在哪里','factory 生产规模|scroll 采购价格|ship 工程用途','19世纪中后期技术进步使部分工厂可更大批量炼钢|核对同规格价格和供应条件，检查大批量使用的成本|铁路、桥梁和机械等领域需要钢材，还要核查强度、耐久性等要求','供应增多提供条件，某项工程用何材料还取决于性能和采购规定。'],
    ['two-world-wars-comparable-outcomes-and-civilian-costs','两次世界大战如何比较损失','crowd 人员身份|scroll 伤亡类别|map 空间与时段','区分军人和平民，保持人员统计范围一致|死亡、受伤和流离失所是不同口径，迁移记录还可能重复|检查国家和年份是否同样覆盖双方所比较的对象','同一家庭可能多次迁移，登记次数不能直接作为受影响家庭数。'],
    ['early-urban-enterprise-reform-and-management','国有企业改革的地方试点','map 四川等地|factory 企业权责|scroll 经营记录','20世纪70年代末，四川等地试行扩大国有企业经营自主权|以后城市经济体制改革逐步扩大，集体与个体经济也得到发展|用用工、生产经营资料核实不同企业发生的实际变化','地方试点的起始时间与其他地区普遍实施的时间需要分开。']
  ];
  specimen.tree=(x,y,s=1)=>tree(x,y+20*s,1.2*s);
  for(const [id,title,records,points,limit] of exhibits){
    const fields=records.split('|').map(r=>r.split(' ')),names=fields.map(p=>p[1]),facts=points.split('|');
    add(id,'exhibit',title,'点选物件查看依据。切换为移走这一项，检查剩下的记录还能说明什么。图标按主题归类。',
      [C('资料',names),C('展台',['重点查看','移走这一项'])],'检查解释是否完整',([k,missing],show)=>{
        const art=rect(0,0,360,200,'#e2d7bf',0)+rect(0,0,360,135,'#f4ecd9',0)+
          repeat(3,i=>{
            const x=61+119*i,on=i===k,hide=on&&missing;
            return tap(0,i,rect(x-54,10,108,124,on?hide?dune:ivory:parchment,7,on?hide?red:green:hair,on?2:1)+
              (hide?dot(x,59,34,'none',hair,2)+note(x,66,'？',red,24):dot(x,59,36,on?mint:dune)+specimen[fields[i][0]](x,58,on ? .95 : .72))+
              words(x,119,names[i],103,hide?red:ink)+rect(x-50,134,100,8,stone,2)+line(x,146,x,159,hide?hair:green,2,hide?'3 4':'')+dot(x,161,4,hide?ivory:green,green));
          })+banner(missing?'缺少 · '+names[k]:'聚焦 · '+names[k],187,missing?red:green);
        return [art,missing?'剩余两项。'+facts.filter((_,i)=>i!==k).join('。')+'。':facts[k]+'。',
          (missing?'移走后还需补证。'+facts[k]+'。':'三项合读。')+limit];
      });
  }

  // Year coordinates are proportional, not equally spaced event cards.
  // Snapping to an event has a keyboard equivalent. An empty year means
  // this lesson has not supplied a node, never that nothing happened.
  const chronicle=[
    ['label-regional-and-world-war-milestones-by-the-scale-of-the-event-being-dated','何时进入哪一场战争','1937 中国全民族抗战开始|1939 第二次世界大战全面爆发','同一页并列的是中国与世界两个范围，还要和1931年中国人民抗日战争的起点区别。'],
    ['napoleonic-wars-occupation-reform-and-resistance','拿破仑战争与控制范围','1812 远征俄国受挫|1815 最终战败','控制图必须注明日期。法律行政变化、战争负担和当地抵抗还须分别取证。'],
    ['declaration-of-rights-and-active-citizenship-1791','权利原则与参与资格','1789 《人权宣言》提出自由平等等原则|1791 宪法规定君主立宪框架','把原则和政治参与资格逐项对照。“积极公民”等条件限制了许多人的实际参与。'],
    ['r846.037','一座城市的四次名称变化','1928 北京改称北平|1937 日军占领后伪政权使用北京|1945 抗战胜利后恢复北平|1949 9月改称北京','同一地名可以多次出现。辨认旧地图还要查所绘时间和制图者，不能凭单个地名断代。'],
    ['read-prewar-map-legends-as-dated-territorial-statuses-without-collapsing-them-into-one-boundary','战前地图的两层年份','1933 德国疆域的参照年|1939 3月控制地域范围','基准疆域与后来控制区域的含义不同，还须核对图中各地标注的发生年代。'],
    ['normandy-1944-and-western-european-front','从诺曼底登陆到德国投降','1944 6月盟军在诺曼底登陆|1945 德国投降','登陆扩大了西欧方向的攻势，配合东西两线推进。会战节点与德国投降分属两年。'],
    ['use-labeled-years-to-read-an-unscaled-textbook-timeline','把等距图点拉回年份尺','1861 第一处年标|1883 第二处年标|1884 第三处年标|1885 第四处年标','上方图点按年份定位，下方按钮只标顺序。等间隔排版不能当作等长时间。'],
    ['chronology-three-diplomatic-links','外交原则与亚非会议','1953 提出和平共处五项原则|1955 中国参加万隆会议','提出原则与参加会议是同一外交主题下的不同事项，查找文件须分别按年份定位。'],
    ['cultural-revolution-timeline-and-social-effects','对齐起止与受影响的时段','1966 “文化大革命”开始|1976 10月粉碎江青反革命集团','后者标志“文化大革命”结束。研究其间对机构、教育科研及社会生活的严重冲击，须查各项资料日期和范围。'],
    ['equal-spacing-timeline','两个年距是否相同','2015 单元时间线第一项|2017 单元时间线中间项|2019 单元时间线末项','改变图点排版不会改变年标。比较时间长短须用后一个标注年份减去前一个。'],
    ['memorial-inscription-scope','把碑文追溯期放在同一把尺上','1840 碑文追溯的更早节点|1919 从1949年追溯三十年|1946 从1949年追溯三年|1949 碑文的追溯参照年','切到末年回看。三段共用1949年作参照，较短时段包含在较长时段中，不能相加。'],
    ['national-revolution-breakdown-and-nanking-government','南京政府成立与东北易帜','1927 南京国民政府成立|1928 年底东北易帜','1927年第一次国共合作破裂、国民革命失败。东北易帜后的形式统一不能替代地方权力运行证据。'],
    ['new-century-event-labels','经贸安排与农业税','2003 内地与港澳的经贸安排|2006 取消农业税','一个涉及内地与港澳经贸合作，一个涉及农业税负，查材料要核对作用对象。'],
    ['taiping-jintian-tianjing-development','从金田到天京','1851 广西金田起义，建号太平天国|1853 太平军攻占南京，改称天京','起事地点和后来政权中心分属不同阶段。建立天京后形成与清朝对峙的局面。'],
    ['egypt-1952-republic-and-1956-suez-canal-nationalization','埃及革命和运河管理权','1952 埃及革命|1953 埃及共和国成立|1956 苏伊士运河公司国有化','纳赛尔宣布国有化引发外交和军事危机。政权、公司所有权与运河通航量是不同问题。'],
    ['emancipation-proclamation-1863-scope-and-exceptions','美国废奴的不同适用范围','1863 1月1日解放宣言生效|1865 第十三条修正案确立全国废奴','宣言适用于仍处反叛状态的指定地区并有例外。全国宪法层面的废奴另有文件。'],
    ['europe-names','从欧共体到欧盟','1967 欧洲共同体成立|1993 欧洲联盟成立','按材料所述年份使用那一阶段的组织名称，不能把后来的名称套在早期文书上。'],
    ['hong-kong-macao-returns-and-basic-laws','香港、澳门的交接记录','1997 7月1日香港回归|1999 12月20日澳门回归','两地特别行政区分别成立。各自基本法提供制度依据，交接记录说明实际发生时间。'],
    ['infrastructure-sports-and-comprehensive-capacity-evidence','北京赛事与上海世博会','2008 北京举办夏季奥运会和残奥会|2010 上海举办世界博览会','大型活动可对应不同组织能力与社会参与记录，不能用一项活动数据代表另一项。'],
    ['mukden-incident-occupation-and-puppet-state','九一八事变之后','1931 9月18日日军发动九一八事变|1932 日本扶植伪满洲国','九一八事变标志中国人民抗日战争的起点。日军随后占领东北主要地区，不能将所有后续事件都记在当天。'],
    ['special-administrative-regions-and-cross-strait-new-era-records','两岸会面与香港立法','2015 两岸领导人在新加坡会面|2020 全国人大常委会通过香港国安法','两岸交流与香港特别行政区治理适用的资料对象有别。港珠澳大桥等工程还应另查区域联通资料。'],
    ['twentieth-congress-chinese-modernization-and-two-step-plan','报告公布和目标时间','2020 第一阶段起点|2022 二十大报告公布|2035 基本实现社会主义现代化的目标年','2035年也是下一阶段起点，目标指向本世纪中叶。计划中的年份不能登记为成果已实现的年份。'],
    ['whampoa-school-and-revolutionary-institutions','军校与政府档案','1924 黄埔军校创办|1925 广州国民政府成立','培养军事和政治人才可查学校档案，政务及统一组织应查政府档案。'],
    ['dias-and-da-gama-rounding-africa-to-india','越过非洲南端与抵达印度','1488 迪亚士绕过非洲南端|1498 达·伽马到达印度','两段航程由不同人物完成。港口已有当地人活动，当地航海经验参与了联系。'],
    ['internal-combustion-automobiles-and-aviation-adoption','汽车专利与动力飞行','1886 本茨的早期汽车取得专利|1903 莱特兄弟完成有动力可控飞行','新技术演示与广泛运输应用之间还需要制造、道路和配套服务等条件。'],
    ['magellan-elcano-expedition-and-route-continuity','谁率队出发，谁完成环球航行','1519 麦哲伦率领船队出发|1522 埃尔卡诺率一艘船返抵西班牙','船队经南美海峡进入太平洋。麦哲伦在菲律宾遇难，后续航程经印度洋、非洲南端继续西行。'],
    ['tokugawa-limited-trade-and-kanagawa-treaty','开港要求和条约','1853 佩里率舰队提出要求|1854 《神奈川条约》规定开放部分港口','德川幕府原已保有部分交往渠道，开港规定也不能替代后续商约的具体条款。'],
    ['us-secession-and-civil-war-from-election-to-hostilities','选举、政治脱离和战争','1860 林肯当选总统|1861 冲突进入战争阶段','南部一些州先后宣布脱离联邦并建立南部邦联。政治脱离与军事交火需分开标注。'],
    ['wwii-turning-points-by-front-and-outcome','不同战区的转折','1942 中途岛海战与阿拉曼战役|1943 年初斯大林格勒战役结束','中途岛对应太平洋，阿拉曼对应北非，斯大林格勒对应苏德战场。战局转折并非全部战事终止。'],
    ['cross-border-public-health-cooperation-and-reporting-evidence','国际卫生文件何时生效','2005 《国际卫生条例》通过|2007 《国际卫生条例》生效','制度规定合作与信息通报，比较不同时期记录仍要核对覆盖范围与检测条件。'],
    ['institutional-reform-and-civil-code-milestones','机构改革与民法典','2018 推进党和国家机构改革|2020 全国人大通过民法典|2021 1月1日民法典施行','机构职能调整和法律制定须分别查文件。法律通过与开始施行属于不同节点。'],
    ['reform-forum-sequence','连续两年的两项决定','2013 全面深化改革的决定|2014 全面推进依法治国的决定','编目时把年份、会议届次、决定主题相互核对。两项决定不能并作同一次会议。'],
    ['sequence-cardena-reform-enactment-and-outcomes-without-merging-land-and-industry','墨西哥的改革依据与启动','1917 宪法文本|1934 改革启动','土地、产业、教育领域的具体措施及效果，仍需分别核查落实记录。'],
    ['english-republic-protectorate-and-restoration','英国革命中的政体反复','1649 查理一世被处死，进入共和时期|1653 克伦威尔出任护国主|1660 查理二世复辟','不能把共和时期理解为政权始终稳定，名称和权力运行方式需要分别判断。'],
    ['french-republic-1792-and-revolutionary-governments','法国革命的政体与权力','1791 法国尚有君主|1792 废除君主制，建立第一共和国|1794 雅各宾派主要领导人倒台','共和政体与某一政治派别的执政时间并不等长，还要核对紧急措施所处的时段。'],
    ['hong-kong-macao-cooperation-and-cross-strait-exchange','两岸法规和实际往来','2005 通过《反分裂国家法》|2008 两岸直接通邮通航通商取得进展','政策文件和实际往来各有相应资料。内地与港澳的经贸安排也有不同适用对象。'],
    ['japanese-surrender-and-taiwan-restoration','战争文书与台湾光复','1943 《开罗宣言》宣布归还台湾等|1945 《波茨坦公告》重申有关条件','1945年8月15日日本宣布无条件投降，9月2日签署投降书，10月25日中国战区台湾省受降典礼举行，台湾光复。'],
    ['rule-of-law-constitutional-amendment-and-social-practice','从基本方略到宪法','1997 中共十五大提出依法治国基本方略|1999 依法治国写入宪法','认识实际治理还需立法、行政和司法办理记录，不由政策文本代替。'],
    ['us-china-rapprochement-and-formal-relations','中美接触、公报与建交','1971 乒乓交流和政府人员访问等接触|1972 尼克松访华，发表《上海公报》|1979 中美正式建交','关系开始走向正常化与正式建交是不同阶段，依次查交流、公报及建交文件。'],
    ['confederation-weakness-and-constitutional-convention','从邦联到联邦','1781 《邦联条例》生效|1787 制宪会议形成新宪法','邦联层级在财政协调方面受限。新宪法明确联邦政府权限，并保留各州职能。'],
    ['italian-fascism-and-ethiopia-invasion','意大利政权与对外侵略','1922 墨索里尼领导的法西斯势力掌权|1935 意大利入侵埃塞俄比亚','埃塞俄比亚抵抗并寻求国际支持。国际联盟作出制裁，却未能阻止侵略。'],
    ['all-direction-diplomacy-and-1990s-regional-engagement','区域外交的两个平台','1996 中国成为东盟全面对话伙伴|2001 上海举办亚太经合组织领导人非正式会议','不同区域机制的活动各有文件，会议举办地与伙伴关系不能混作一项身份。'],
    ['chongqing-negotiations-and-october-tenth-agreement','重庆谈判与政治协商会议','1945 10月10日签订《双十协定》|1946 年初政治协商会议在重庆召开','协定、会议决议与实际实施分别需要文件和行动资料，不能把协定签署直接当作完成履行。'],
    ['five-principles-proposal-and-joint-endorsement','提出与共同确认','1953 年底周恩来提出和平共处五项原则|1954 中印和中缅联合声明确认相关原则','会谈中提出、共同声明确认是不同阶段。核对时还要看各次会谈和声明的参与方。'],
    ['peace-development-and-reform-era-diplomatic-setting','两个双边外交节点','1978 签署中日和平友好条约|1979 中美正式建交','两份双边文件涉及不同国家。判断对外开放与经济发展还需另查国内经济资料。'],
    ['tianjin-and-beijing-treaties-timeline','两组不平等条约','1858 清政府被迫签订多份《天津条约》|1860 与英国、法国签订《北京条约》','1858年涉及俄、美、英、法等国。核查开天津为商埠和割让九龙司地方一区，需辨认1860年中英文本。'],
    ['later-jin-to-qing-entry','后金、清与定都北京','1616 努尔哈赤建立后金|1636 皇太极改国号为清|1644 清军入关，进而定都北京','建立政权、更改国号与政治中心变化要分别标注。皇太极先改族名为满洲。']
  ];
  for(const [id,title,series,limit] of chronicle){
    const rows=series.split('|').map(t=>[+t.slice(0,4),t.slice(5)]),dates=rows.map(r=>r[0]),lo=dates[0],hi=dates[dates.length-1],px=y=>30+300*(y-lo)/(hi-lo);
    add(id,'chronicle',title,'拖动金色年标，或点上方年份跳转。下方刻度与年距成正比。切换参照端比较年份差，不折算实际月日。',
      [R('观察年',lo,hi,lo,'年'),C('参照端',['从首年算','从末年回看'])],'核对年代和含义',([year,back],show)=>{
        const anchor=back?hi:lo,n=Math.abs(year-anchor),pos=dates.indexOf(year),start=px(anchor),x=px(year);
        const art=rect(0,0,360,200,dune,0)+repeat(rows.length,i=>{
          const [y,t]=rows[i],w=345/rows.length,u=7.5+(i+.5)*w;
          return tap(0,y,line(u,38,px(y),76,year===y?green:hair,year===y?2:1)+sign(u,24,w-6,y+'年',year===y?gold:ivory)+dot(px(y),76,4,green));
        })+line(30,89,330,89,hair,4)+line(start,89,x,89,green,6)+repeat(hi-lo+1,i=>line(px(lo+i),85,px(lo+i),i%5?94:98,stone,.8))+
          grip(x,89,0,300/(hi-lo))+panel(9,116,342,74)+note(180,139,year+'年 · 与'+anchor+'年相差 '+n+' 年',green,14)+
          words(180,172,pos<0?'两点之间 · 本组未列该年节点':rows[pos][1],323,umber);
        const info=pos<0?'该年未列入这组资料，不表示没有事件发生。':year+'年对应「'+rows[pos][1]+'」。';
        return [art,info+'以 '+anchor+' 年为参照，年标差 '+n+' 年。','相邻年标依次相差 '+dates.slice(1).map((d,i)=>d-dates[i]).join('、')+' 年。'+limit];
      });
  }

  // Cross-sections intentionally show function, not ancient boundaries or
  // survey dimensions. The water setting controls the layer under study,
  // and makes no quantitative forecast about flow, floods or crop yields.
  const hydraulic=[
    ['ming-qing-agricultural-recovery-waterworks','明清农田复垦和水利维护','canal','可耕土地与水源','修渠筑堤','复垦可以恢复耕种面积。','修渠筑堤有助灌溉和排涝，建成后还要维护。','比较恢复程度要查赋役、工程运行和实际收获，面积恢复与产量增加是不同指标。'],
    ['liangzhu-waterworks-organization','从良渚的多处堤坝看组织','dam','地形水系','修筑堤坝','古城周边的自然山体和水系提供工程条件。','良渚先民发展稻作、建设古城，多处堤坝需要协调修筑和维护。','多处工程的协调布局和持续分工能反映组织大量人力的能力。'],
    ['qianliu-lake-functions','钱镠治理两种水患','tide','西湖一侧','钱塘江一侧','吴越钱镠组织疏浚西湖，便利农田引水。','修筑捍海塘是为了防范钱塘江潮患。','疏浚让水路更畅，筑塘着眼于挡潮。两幅示意按作用对比，不表示两地连成同一水道。'],
    ['separate-built-dams-and-natural-terrain-on-the-liangzhu-map','把良渚水利分成两层','dam','天然山体','人工水坝','天然山体能成为整个水利系统的一部分。','水坝属于人工营建部分，应核对具体筑造痕迹。','估算组织投入只统计有营建证据的部分，不把自然山体算作人工筑坝的土方。'],
    ['irrigation-works-and-actual-water-benefits','沿着红旗渠查受益范围','canal','用水环境','渠道工程','河南林县部分地区长期缺水，可查实际水源和农田分布。','渠线、施工和验收档案可核对引水工程是否建成。','持续供水要查水量记录，农业受益还需灌溉范围和种植资料。'],
    ['mesopotamia-rivers-irrigation-and-city-states','两河流域的水和城市','canal','河流平地','灌溉管理','底格里斯河、幼发拉底河一带南部较平坦，河流提供条件。','一些社群组织修筑灌溉设施发展农业，乌鲁克等城市成长。','河流存在不能自动说明城市国家形成，另查组织能力和公共管理。'],
    ['nile-floodplain-farming-and-settlement','尼罗河谷如何发展农业','flood','季节泛滥','耕作灌溉','尼罗河季节性泛滥给沿岸带来泥沙和水源。','古埃及人还要安排河谷和三角洲的耕作、灌溉与管理。','各地洪水和土地条件并不完全相同，农业发展还需要人群长期组织。'],
    ['nile-floodplain-farming-and-settlement@history/moe-junior-history-2025/170','水源与早期文明','flood','尼罗河涨落','水利组织','古埃及人利用河水季节涨落安排农时，沿岸农田得到水分和淤泥。','尼罗河和两河流域都可见有组织的灌溉农业。','有相似灌溉需求，不能据此认定具体国家制度相同。两地须分别考察。']
  ];
  for(const [id,title,mode,a,b,x,y,limit] of hydraulic){
    const tide=mode==='tide',dam=mode==='dam',flood=mode==='flood';
    add(id,'watershed',title,tide?'分别看引水和挡潮两张剖面。对照水流方向，再开关工程层。':'分层查看地形条件与人的活动。拖动剖面下的把手改变观察范围。示意图不表示实际地形比例、流量或年代。',
      [C('观察',tide?[a,b]:[a,b,'叠合']),tide?C('工程层',['隐藏','显示'],1):R('观察窗',0,2,1,'档')],'解释人力作用',([k,n],show)=>{
        const wall=dam||tide&&k,work=tide?n:k>0,focus=tide?'':(n===0?'水源':n===1?'设施位置':'田地');
        let art=rect(0,0,360,200,'#e5f2ef',0)+dot(301,43,17,'#ffce72')+
          path('M0 80L47 29L111 82L154 54L208 98L253 79L305 104L360 59V176H0Z','#a5c4ad')+
          path('M0 100H123L160 115L180 102H360V171H0Z',sand)+
          repeat(3,i=>line(12,142+i*9,348,142+i*9,'#b99161',1,'4 7'))+
          path('M0 91Q50 86 100 91L146 90V122H0Z','#74b4cc')+
          repeat(3,i=>line(7+34*i,100+i%2*6,29+i*34,100+i%2*6,ivory,2));
        if(wall){
          if(work)art+=path('M118 123L142 55H163L189 123Z',stone,umber,1.5)+repeat(5,i=>line(141-4*i,68+i*11,164+4*i,68+i*11,sand,2));
          if(tide)art+=arrow(56,77,125,77,blue,3);
          else art+=path('M212 104L262 28L325 104Z',patina,green)+path('M212 104L262 28L255 104Z',green);
        }else{
          if(flood)art+=path('M88 95Q174 81 236 96L318 108V114H90Z','#8abbcc');
          if(work)art+=path('M103 108L150 114H326','none',stone,13)+path('M103 108L150 114H326','none',blue,7)+arrow(181,114,283,114,ivory,2);
        }
        if(!dam)art+=repeat(4,i=>grain(220+i*37,88,.59));
        art+=sign(180,20,198,tide?[a,b][k]:k===2?'自然与工程叠合':[a,b][k],ivory);
        if(!tide)art+=rect(14+n*118,38,96,98,'none',5,umber,2)+sign(62+n*118,152,98,focus)+track(1,n,3,62,236,182);
        else art+=banner(work?(k?'筑塘挡潮':'疏浚引水'):'工程层已隐藏',184);
        const detail=tide?'':(['先看自然水源。','在水与陆地相接处核查设施。',dam?'右侧峰体属于自然地形。':'田间是否受益要另查实况。'][n]);
        return [art,detail+(tide?(work?'已显示工程。':'仅看背景。'):'')+(k===2?x+y:k?y:x),x+y+limit];
      });
  }
  const mapBench=[
    ['nine-upper-compare-baghdad-round-city-core-and-later-urban-layer-from-a-map','baghdad','圆城之外就一定在城外吗','将考察点从中心移向外缘，再切换初建与后来两个阶段。圆圈为教学示意，不能据此测距或复原真实街道。',
      [R('距中心',0,10,6,'格'),C('图层',['初建圆城','后来扩展'])],'检验城内城外',([n,k],show)=>{
        const x=113+16*n,inside=n<=4||k&&n<=8;
        const art=rect(0,0,360,200,dune)+path('M245 0Q190 43 231 78T267 200','none','#7cafc6',16)+
          (k?oval(160,90,81,59,mint,green,2)+repeat(5,i=>rect(165+14*i,68+i%2*37,10,17,stone,1)):'')+
          dot(113,90,64,sand,stone,3)+dot(113,90,50,'none',stone,1.5)+repeat(8,i=>place(113,90,line(0,-19,0,-62,stone,1.5),1,i*45))+
          dot(113,90,17,ivory,stone,2)+line(113,90,x,90,red,3)+dot(x,90,9,red,ivory,3)+grip(x,179,0,16)+
          line(x,101,x,159,red,1,'3 3')+note(292,26,k?'后来城区':'初建城区',ink,14)+note(302,139,inside?'在范围内':'在范围外',red,14);
        return [art,'模型考察点距中心 '+n+' 格，'+(inside?'落在所示城区内或边缘。':'落在所示城区外。')+'切换图层时点位不变。',
          '巴格达初建时以圆形城区为核心，后来城市向外发展。初建圆城外的地点到9世纪可能已在城区内，须查分期地图。'];
      }],
    ['atlantic-forced-migration-and-plantation-economy','triangle','分清三角航线上的人与货物','点选三条箭头，辨别流向和性质。示意图概括主要流向，不代表单艘船的连续航迹。',
      [C('航段',['欧洲至非洲','非洲至美洲','美洲至欧洲'],1),C('范围',['单段','全图'])],'核查图例与范围',([k,all],show)=>{
        const points=[[266,38],[255,142],[68,96]],terms=['欧洲','非洲','美洲'],things=['商品','被奴役者被强迫渡海','蔗糖、烟草等'];
        const art=rect(0,0,360,200,sky)+repeat(3,i=>{
          const [x,y]=points[i],[u,v]=points[(i+1)%3],c=i===1?red:green;
          return tap(0,i,arrow(x,y,u,v,all||i===k?c:hair,i===k?5:3)+arrow(x+(u-x)*.46,y+(v-y)*.46,x+(u-x)*.61,y+(v-y)*.61,all||i===k?c:hair,3)+line(x,y,u,v,'transparent',24));
        })+repeat(3,i=>sign(...points[i],82,terms[i]))+sign(180,181,259,things[k],ivory,k===1?red:green);
        return [art,[ '欧洲商人把商品运往非洲。','商人强迫被奴役的非洲人渡海到美洲。此段用红色标注强迫迁移。','商人将蔗糖、烟草等从美洲运回欧洲。'][k]+(all?'当前显示三条主要流向。':'只突出当前航段。'),
          '红色代表强迫迁移，绿色代表商品运输。被奴役者是遭受暴力与剥夺的人。三角形概括主要流向，单船行程还应查具体航海记录。'];
      }],
    ['song-farm-painting-separate-stages-from-a-single-moment','harvest','把《耕获图》按农时拆开','移动观察窗，依次核对田间和仓里的活动。改成整幅观看，比较一幅画与一次劳动能分别告诉我们什么。',
      [R('工序',1,4,2,'步'),C('观看',['单看此步','整幅并看'])],'核对实际日期',([n,all],show)=>{
        const stages=['翻地','插秧','收获','入仓'];
        const art=rect(0,0,360,200,dune)+repeat(4,i=>{
          const x=47+89*i,active=all||n===i+1;
          return tap(0,i+1,rect(x-42,14,84,131,active?parchment:'#ebdbbd',6,n===i+1?green:hair,2)+
            (i===0?field(x,74,.98):i===1?field(x,78,1)+repeat(3,j=>grain(x-13+j*13,65,.32)):i===2?grain(x,68,1):hall(x,66,.86)+grain(x,84,.37))+
            sign(x,121,75,stages[i],active?mint:dune));
        })+track(0,n-1,4,47,267,175);
        return [art,'当前聚焦'+stages[n-1]+'。'+['先整地，准备耕种。','秧苗移入稻田。','稻谷成熟后收获。','收获后再入仓储存。'][n-1]+(all?'画面把多时段农事放在一起。':'这里只强调一项工序。'),'《耕获图》集中画出不同季节的工序。画中同时出现不表示同日发生，要确定某户耕收日期还需农事记录。'];
      }]
  ];
  for(const args of mapBench)add(...args);

  return labs;
})();
