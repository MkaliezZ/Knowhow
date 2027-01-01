// Linked views in one coordinate system. The two marked exercises are kept independent.
const models883Labs=(()=>{
  const {labs,lab,choose:C,range:R,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,ivory,paper,
    rect:b,dot:d,line:l,path:p,txt:t,place:at,repeat:r,tap,drag,grip,person,tree,card}=projectLabKit('models883');
  const rows=[
    ["math.angle-bisector-both-interior-and-two-equal-angles", "用射线在内部且分出两个相等角检验角平分线"],
    ["math.derive-the-angle-between-adjacent-angle-bisectors-from-their-total", "把相邻两角的平分角相加，检验平分线间是否为直角"],
    ["math.local-map-frame-origin-orientation-and-units", "按明确的原点、方向和尺度用坐标绘制地点图"],
    ["math.locate-a-missing-light-in-a-numbered-formation", "按约定的数对顺序检查方阵中的空位"],
    ["math.ordered-pair-coordinate", "用有序数对定位平面上的点"],
    ["math.quadrants-axes-and-origin-by-coordinate-signs", "用坐标符号区分四个象限、坐标轴和原点"],
    ["math.reconstruct-part-coordinates-from-dimension-offsets-and-arc-radius", "根据零件的尺寸标注还原圆心和边缘的坐标"],
    ["math.check-if-a-sheet-can-balance-at-a-marked-point", "用重心的竖直投影核对薄板的支承位置"],
    ["math.circle-tangent-radius-perpendicular", "用过切点的半径垂直检验切线"],
    ["math.locate-the-center-of-a-circular-paper-disk-with-two-right-angle-placements", "让直角顶点落在纸片圆周，取两边的另两个交点并重复定位圆心"],
    ["math.perpendicular-motion-minimum-separation", "以两物体间距的平方求最近时刻并核对观测时长"],
    ["math.recognize-the-circle-as-an-exact-distance-locus", "用点到圆心的精确距离判断对象是否属于生成的圆周"],
    ["math.recover-a-circular-arcs-radius-from-three-grid-points", "用三个格点恢复残缺圆弧的圆心和半径"],
    ["math.relate-the-angle-between-two-tangents-to-the-central-angle-at-their-contact-points", "从构成的凸四边形找两处 90°，计算剩下的圆心角或切线夹角"],
    ["math.bnu-two-lower-hidden-side", "用另一面核对被遮住的图案"],
    ["math.bnu-two-lower-view-label", "对照观察位置认出盒子的面"],
    ["math.bnu-three-upper-car-view", "从车身标志判断观察位置"],
    ["math.bnu-three-upper-corner-photo", "由照片中两件物品的位置选拍摄点"],
    ["math.bnu-three-upper-opposite-seats", "按对面同学的视角还原摆放"],
    ["math.infer-view-ambiguity-request-second-view", "判断只看一面时能否唯一确定立体物体"],
    ["math.match-opposite-observer-views-by-reversing-left-and-right", "换到物体正对面时核对看到的左右顺序"],
    ["math.mug-handle-faces-observer", "用杯把挡住杯身还是被挡住确定观察位置"],
    ["math.recognize-object-view-front-top-side", "根据观察方向辨认方块组合的正视、俯视和侧视形状"],
    ["math.bnu-four-lower-column-cross", "交叉核对正面图和侧面图的层高"],
    ["math.bnu-four-lower-footprint-top", "从俯视图判断底层占格"],
    ["math.bnu-four-lower-hidden-depth", "解释同一正面图为什么能有不同摆法"],
    ["math.bnu-four-lower-layered-rebuild", "从占格和总块数还原层数"],
    ["math.bnu-four-upper-binary-view", "逐层从上往下观察并按行记录有无方块"],
    ["math.compare-aligned-front-and-side-heights-in-a-single-row-block-layout", "用最高堆和观察方向解释同一排积木的两个轮廓"],
    ["math.compare-the-share-of-a-fixed-selection-in-different-collections", "固定取出的数量再比较不同总数中的占比"],
    ["math.hidden-extra-cube", "在正面与上面都看不出变化的位置添一块积木"],
    ["math.reconstruct-a-cube-layout-by-cross-checking-three-views", "用俯视占格和两侧轮廓还原方块摆法"],
    ["math.single-view-ambiguity", "用两种叠法说明只看上面不一定知道正面形状"],
    ["math.top-view-spare-block", "从上面看到的格数判断还有几块要叠放"],
    ["math.bnu-five-lower-quotient-shift", "判断同一正数除以分数后大小的变化"],
    ["math.cube-stack-check-allowed-heights-from-multiple-views", "用占位和各方向最高层数共同限制积木摆法"],
    ["math.explain-correction-evidence", "用一次改错和一道新题说明自己学会了什么"],
    ["math.find-a-minimum-and-test-hidden-depth-from-one-cube-silhouette", "从一张正面图找最少方块并检验隐藏深度"],
    ["math.fraction-common-denominator", "用通分统一份的大小"],
    ["math.fraction-compare-using-a-benchmark", "用二分之一或一作参照比较两个分数"],
    ["math.grouped-colour-fraction", "用同色等量成叠检查约分后分子分母的含义"],
    ["math.pep5a-view-footprint", "从俯视图和各格高度还原积木块数"],
    ["math.project-a-cube-and-a-long-rectangular-block-with-correct-width", "用长方体实际尺寸画组合体的投影"],
    ["math.recover-fraction-operator", "根据目标分数反推该填加号还是减号"],
    ["math.rounded-fraction-order-tie", "小数近似值相同时回到原分数比较大小"],
    ["math.fraction-division-inverse-multiplication-operator", "把除以非零分数变成乘它的倒数并乘回校验"],
    ["math.fraction-known-part-recover-referent-whole", "已知对应部分及其分数，用除法找回原整体"],
    ["math.pep6a-operation-map", "按已知量和未知量整理分数乘除关系"],
    ["math.pep5a-angle-fan", "从同一顶点分割凸多边形推算内角和"],
    ["math.bnu-seven-upper-diagonal", "由不相邻顶点找出对角线"],
    ["math.derive-convex-polygon-angle-sum-from-a-vertex-fan-triangulation", "由同点引出的 n−3 条合法对角线得到 n−2 个互不重叠三角形，并合计角和"],
    ["math.polygon-fan-count", "区分从一个顶点引出的对角线数与三角形数"],
    ["math.triangulate-a-hinged-polygon-frame-with-nonintersecting-interior-braces", "在理想凸框的内部选择不交叉的斜撑，按 n−3 条线把框分成固定的三角形"],
    ["math.angle-leg-switch", "切换参照锐角时重新认对边与邻边"],
    ["math.check-overdetermined-right-triangle-measurements-against-an-independent-reconstructed-ratio", "用独立于已选输入的角或边检查直角模型是否自洽"],
    ["math.derive-and-check-the-acute-sine-cosine-square-sum-with-pythagoras", "用勾股关系除以斜边平方检查同一个锐角的两个比值"],
    ["math.identify-right-triangle-side-roles-relative-to-a-selected-acute-angle", "按指定锐角区分对边、邻边和斜边"],
    ["math.pep9b-old-terms", "用直角三角形的边长检验英文三角比术语"],
    ["math.read-the-cosine-of-an-acute-angle-as-adjacent-leg-over-hypotenuse", "用与所选锐角相接的直角边除以斜边求余弦"],
    ["math.read-the-tangent-of-an-acute-angle-as-opposite-leg-over-adjacent-leg", "用两个直角边表达某锐角的正切"],
    ["math.solve-a-right-triangle-from-two-legs-with-tangent-and-pythagoras", "分别用正切反求参考锐角、用勾股得到斜边"],
    ["math.verify-that-tangent-equals-sine-divided-by-cosine-for-the-same-acute-angle", "把正弦和余弦的共同斜边消去以检查正切"],
    ["math.pep3b-unit-square", "用横竖各十格解释相邻面积单位相差一百倍"],
    ["math.tile-convert-before-cover", "核对用两种方法算铺垫块数时的换算差错"],
    ["math.compare-decimetre-tile-and-card", "把借书卡的面积和一平方分米的纸样统一到平方厘米"],
    ["math.convert-between-hectares-square-kilometres-and-square-metres", "用方形土地的边长解释公顷与平方千米的换算"],
    ["math.linear-balance", "同解变形求一元一次方程"],
    ["math.slope-as-rate", "用斜率解释变化率"],
    ["english.she-eight-lower-distinct-climate-months", "读英语国家资料卡时按月份定位跨年的干湿季"],
    ["english.fltrp-seven-lower-distinct-equal-degree", "用英语 as 与原级表达两个对象程度相等"],
    ["english.fltrp-seven-lower-distinct-unequal-degree", "把英语否定同级比较改述成方向正确的比较级"],
    ["english.comparison-as-as-matched-criterion", "在同一指标下用 as … as 判断是否相当"],
    ["english.yilin-eight-upper-distinct-friend-comparison", "依据英文人物数据和 as 结构确认朋友的相同与不同"],
    ["english.yilin-eight-upper-distinct-negative-equality", "从 not as ... as 的英语比较中复原高低关系"],
    ["english.r873.018", "谈喜欢的一类水果和指一只水果"],
    ["english.r873.020", "游戏格里的数字可能表示编号，也可能表示个数"],
    ["english.r873.035", "换了杯子也要按饮品名称来找"],
    ["english.r873.058", "Me too 接着同伴刚说的去向"],
    ["english.r873.061", "There is 和 There are 跟着看到的数量变"],
    ["english.r873.064", "There is a ... 能接着把新东西和地点说清楚"],
    ["english.zero-and-first-conditional-choose-general-or-future-outcome", "用零条件句与第一条件句区分常规结果和未来安排"],
    ["english.conditional-first-outcome", "用真实条件句表达未来可能性"],
    ["english.fltrp-eight-upper-distinct-lasting-condition", "用 as long as 表达英语鼓励话语的成立条件"],
    ["english.if-routine-versus-single-future-action", "用 if 区分反复适用的规则与一次未来行动"],
    ["english.pep8-communicate-detect-a-condition-chain-that-skips-a-step", "核对英语条件接龙的下一环是否有承接或缺了一步"],
    ["english.pep8-communicate-distinguish-an-if-suggestion-from-a-speaker-promise", "从条件句区分建议对方行动和说话人作出的承诺"],
    ["english.pep8-communicate-move-an-if-clause-without-changing-what-it-controls", "移动 if 分句时保留它限制的行动"],
    ["english.second-conditional-hypothesis", "用第二条件句设想与现实有距离的结果"],
    ["english.sflep-nine-lower-keep-a-poems-imagined-condition-in-a-rewrite", "改写英语假想诗时让 would 后的变化回应 if 提出的设定"],
    ["english.sh54-six-respond-to-a-check-with-a-correction", "核对英语问尾前的判断并给出正确信息"],
    ["english.fltrp-seven-upper-distinct-preference-order", "按英语 prefer 后两项的顺序还原偏好"],
    ["english.form-an-english-tag-question-from-pronoun-auxiliary-and-polarity", "按主语、限定动词和肯否形式构成英语反意疑问句"],
    ["english.kepu8-lower-order-of-prefer", "还原 prefer 两项活动的偏好顺序"],
    ["english.state-an-english-preference-with-two-parallel-choices", "用平行结构表达英语个人偏好"],
    ["english.yilin-eight-lower-prefer-pattern", "用 prefer doing A to doing B 表达旅行偏好"],
    ["english.fl54-nine-recover-the-verb-behind-an-english-check", "从英语附加问句辨认前句的时间和主语"],
    ["english.fltrp-wusi-nine-distinct-wonder-tag", "在英文古迹介绍的反意疑问句中复用被动助动词"],
    ["english.sflep-nine-upper-build-positive-tags-after-never-and-hardly", "为含 never 或 hardly 的英文观演记录补肯定式附加问句"],
    ["english.landmark-turn-verify-destination-after-route-update", "用地标、转向和入口核对英文路线更新"],
    ["english.adverb-comparative-link-to-action-and-degree", "比较做事方式时用副词比较级修饰动作"],
    ["english.sport-timeline-evidence", "按英文比赛时间表回读并核对成绩"]
  ];
  const sea='#23648b',night='#103d4f',fog='#e8f1f3',light='#f7fbfa',grey='#9bb7be',sand='#ffdf9e',plum='#764876',pink='#f6c7a5';
  const pi=Math.PI,rad=a=>a*pi/180,cos=a=>Math.cos(rad(a)),sin=a=>Math.sin(rad(a)),f=(x,n=2)=>+x.toFixed(n);
  const stroke=(q,c=ink,w=2)=>p(q,'none',c,w),base=(c=fog)=>b(0,0,360,200,c,0);
  const fit=(x,y,v,w=90,c=ink,h=14)=>t(x,y,v,c,Math.min(h,w/[...String(v)].reduce((q,k)=>q+(/[^\x00-\x7f]/.test(k)?1.04:k===' '?.38:.68),0)));
  const tag=(x,y,v,w=88,c=paper,g=ink)=>b(x-w/2,y-13,w,26,c,7)+fit(x,y+5,v,w-8,g);
  const tabs=(i,k,a,x=6,y=180,w=348)=>a.map((v,n)=>tap(i,n,tag(x+(n+.5)*w/a.length,y,v,w/a.length-5,k===n?gold:paper))).join('');
  const rule=(x,y,w,k,u,v,i)=>l(x,y,x+w,y,grey,4)+r(Math.min(10,v-u)+1,j=>d(x+j*w/Math.min(10,v-u),y,2,ink))+grip(x+(k-u)*w/(v-u),y,i,w/(v-u));
  const grid=(x,y,m,n,u)=>b(x,y,m*u,n*u,paper,0)+r(m+1,i=>l(x+i*u,y,x+i*u,y+n*u,grey,1))+r(n+1,i=>l(x,y+i*u,x+m*u,y+i*u,grey,1));
  const make=(i,v,ask,controls,check,view)=>{
    const [id,title]=rows[i]; lab(id,v||title,'model883-'+i,ask,controls,check,view);
  };
  const polar=(x,y,z,a)=>[x+z*cos(a),y-z*sin(a)];
  const arc=(x,y,z,a,q,c=teal,w=3)=>stroke('M'+polar(x,y,z,a)+'A'+z+' '+z+' 0 '+(Math.abs(q-a)>180?1:0)+' '+(q<a?1:0)+' '+polar(x,y,z,q),c,w);
  const mark=(x,y,label,color=jade)=>d(x,y,11,color,paper,1.5)+t(x,y+4,label,paper,12);
  make(0,'让两把量角尺重合','拖动金色游标转动射线。两块角一样大时，再看射线在角的哪一侧。',
    [R('射线方向',-20,160,30,'°',5),R('原角',50,140,100,'°',10)],'判定是否平分',([a,q],show)=>{
      const x=150,y=140,inside=a>0&&a<q,ok=inside&&2*a===q;
      const art=base()+d(x,y,118,paper)+r(37,i=>l(...polar(x,y,109,i*5),...polar(x,y,i%6?104:98,i*5),grey,1))+
        p('M150 140H244A94 94 0 0 0 '+polar(x,y,94,q)+'Z',mint)+l(x,y,266,y,ink,3)+l(x,y,...polar(x,y,116,q),ink,3)+
        arc(x,y,46,0,a,blue)+arc(x,y,62,a,q,coral)+l(x,y,...polar(x,y,104,a),orange,3)+d(x,y,4,night)+
        (show?l(x,y,...polar(x,y,118,q/2),jade,2,'4 3'):'')+tag(307,45,Math.abs(a)+'°',80,blue,paper)+tag(307,83,Math.abs(q-a)+'°',80,coral,paper)+
        tag(307,121,inside?'内部':a===q||a===0?'边界':'外部',80,ok?gold:paper)+rule(27,181,302,a,-20,160,0);
      return [art,'原角 '+q+'°，两读数相差 '+Math.abs(Math.abs(a)-Math.abs(q-a))+'°。',ok?'射线在角内，两个角都等于 '+q/2+'°。':(inside?'两角没有等分。':'先把射线移入角内。')+'虚线指向 '+q/2+'°。'];
    });
  make(1,'共边转动时的两条平分线','改变共边方向，再移动外边。两条虚线夹角什么时候保持直角？',
    [R('左侧外边',120,180,180,'°',10),R('共边方向',15,105,55,'°',5)],'把两个半角相加',([q,a],show)=>{
      const x=134,y=150,h=a/2,k=(a+q)/2;
      const art=base()+p('M134 150H251A117 117 0 0 0 '+polar(x,y,117,a)+'Z',sand)+
        p('M134 150L'+polar(x,y,117,a)+'A117 117 0 0 0 '+polar(x,y,117,q)+'Z',mint)+
        [0,a,q,h,k].map((z,i)=>l(x,y,...polar(x,y,122,z),i<3?ink:blue,2,i<3?'':'4 4')).join('')+
        arc(x,y,51,h,k,sea,5)+d(x,y,4,ink)+tag(301,38,'右 '+h+'°',99,sand)+tag(301,77,'左 '+(k-a)+'°',99,mint)+
        tag(301,119,show?q/2+'°':'合起来？',99,sea,paper)+rule(27,181,306,a,15,105,1);
      return [art,'两外边张开 '+q+'°。虚线方向分别为 '+h+'° 和 '+k+'°。',h+'° + '+(k-a)+'° = '+q/2+'°。两角互补时两条内角平分线才垂直。'];
    });
  for(const i of [2,3,4,5,6]){
    const seat=i===3,part=i===6,land=i===2;
    const fields=seat?['先列后排','先排后列']:part?['半径 1','半径 2']:land?['每格 1 km','每格 2 km','西为正向']:['先横后纵','交换顺序'];
    make(i,['地图里的一格有多远','方阵中的空位','有序数对的转角','坐标与象限分界','定位圆孔和切边'][i-2],
      seat?'移动列标和排标。哪一种报数顺序能指向方阵里的空位？':part?'移动零件的圆孔，检查圆孔是否越过边缘。':land?'移动营地标记，切换比例尺和横轴正向，读出新坐标。':'拖动水平和竖直游标，把点移到轴上或另一象限。再交换两个数。',
      [R(seat?'列':'横格',seat?1:-4,seat?6:4,2),R(seat?'排':'纵格',seat?1:-4,seat?6:4,seat?4:-1),C(seat?'报数':part?'孔径设置':land?'地图约定':'读法',fields)],'核对图中位置',([a,z,k],show)=>{
        const flipped=!part&&!land&&k===1,x=flipped?z:a,y=flipped?a:z,step=seat?25:18,X=x*step+(seat?1:93),Y=(seat?175:88)-y*step;
        const m=land&&k===1?2:1,u=land&&k===2?-x:x*m,v=y*m;
        const text='('+u+', '+v+')',quad=!x&&!y?'原点':!x?'纵轴上':!y?'横轴上':'第'+(y>0?x>0?'一':'二':x>0?'四':'三')+'象限';
        const spare=4-Math.max(Math.abs(x),Math.abs(y))-k-1;
        const heading=seat?(x===4&&y===2?'正好空位':'这里有人'):part?(spare<0?'超出边缘':spare?'还留有边距':'与边相切'):land?['东正北正','东正北正','西正北正'][k]:quad;
        let art=base()+grid(21,16,8,8,18);
        if(seat)art=base()+b(10,11,157,157,paper)+r(36,j=>j===9?d(101,125,8,paper,coral,2):at(26+j%6*25,150-Math.floor(j/6)*25,person(0,9,j%2?blue:teal,.43)));
        else art+=(i===5?r(4,j=>{const X=[94,21,21,94][j],Y=[16,16,89,89][j];return b(X,Y,71,71,['#49d39a44','#6ca4d255','#af7aca44','#efaf4d55'][j],1)+t(X+35,Y+41,'ⅠⅡⅢⅣ'[j],grey,24)}):'')+l(21,88,165,88,ink)+l(93,16,93,160,ink)+t(land&&k===2?12:176,88,'x')+t(93,13,'y',ink,12)+d(93,88,3,ink);
        art+=l(X,Y,X,seat?165:88,coral,2,'4 3')+l(X,Y,seat?12:93,Y,blue,2,'4 3')+
          (part?d(X,Y,(k+1)*step,spare<0?'#e797724a':'#4cbb983e',spare<0?coral:jade,2):'')+
          (land?at(X,Y,p('M-11 6L0 -10L11 6Z',gold,ink,1.5)+p('M-4 6L0 -3L4 6Z',ink)):d(X,Y,seat?11:6,seat?'none':gold,ink,2))+
          grip(X,180,flipped?1:0,step)+grip(194,Y,flipped?0:1,-step,true)+tag(285,45,fields[k],132,night,paper)+tag(285,86,text,132)+tag(285,127,show?heading:'下方切换 ↓',132,mint)+
          tabs(2,k,land?['1 km','2 km','西正']:fields,214,177,142);
        return [art,seat?'按列、排定位到 '+text+'。':part?'孔心 '+text+'，距最近边 '+(4-Math.max(Math.abs(x),Math.abs(y)))+' 格。':land?'原点在十字交点。营地 '+text+' km。':'横坐标 '+x+'，纵坐标 '+y+'。',heading+'。'+(seat?'空位在第 4 列第 2 排。':part?'横向边缘坐标为 '+(x-k-1)+' 和 '+(x+k+1)+'，纵向为 '+(y-k-1)+' 和 '+(y+k+1)+'。最近边距离减半径为 '+spare+' 格。':land?'从原点'+(x?'向'+(x>0?'东':'西')+Math.abs(x*m)+' km':'不作横移')+'，'+(y?'向'+(y>0?'北':'南')+Math.abs(y*m)+' km':'不作纵移')+'。'+(k===2?'向西记为正。':'向东记为正。'):i===5?'两轴上的点和原点不属任何象限。':'横、纵两次移动的终点才是这个点。')];
      });
  }
  make(7,'重心会落在支架上吗','拖动底座，观察均匀三角形薄板的重心。把尖端向一侧拉长，重心会跟着走多远？',
    [R('支架中心',-4,4,1,'格'),R('尖端横移',-6,6,-4,'格'),R('支架半宽',1,3,1,'格')],'判断静止支承',([k,x,w],show)=>{
      const a=180+x*19,m=180+x*19/3,z=180+k*19,u=m-z,status=Math.abs(x-3*k)<3*w?'投影在内部':Math.abs(x-3*k)===3*w?'恰好临界':'投影在外侧';
      const art=base()+b(z-w*19,130,w*38,27,night,2)+p('M66 130H294L'+a+' 25Z',sand,ochre,2)+
        l(a,25,180,130,ochre,1.6)+l(66,130,(294+a)/2,77.5,ochre,1.6)+d(m,95,6,coral,paper,2)+
        l(m,95,m,156,coral,2,'5 3')+d(m,130,4,gold,ink)+l(22,157,338,157,ink,3)+
        grip(z,176,0,19)+grip(a,25,1,19)+(show?tag(x>0?65:295,18,status,112):'');
      return [art,'重心投影相对支架中心偏移 '+f(u/19)+' 格，向右为正。',status+'。从三条中线的交点作竖直线，偏移量的绝对值与半宽 '+w+' 格比较。仅讨论重力和静止支承。'];
    });
  make(8,'切点处的一条直线','在圆周上移动接触点，再让直线绕接触点转动。找出第二个交点消失的位置。',
    [R('半径方向',-60,120,30,'°',10),R('偏离垂线',-45,45,-15,'°',5)],'标出交点',([a,h],show)=>{
      const [x,y]=polar(118,94,62,a),q=a+90+h,[u,v]=polar(x,y,124*sin(h),q);
      const art=base()+d(118,94,62,paper,jade,2)+l(118,94,x,y,ink,2)+l(...polar(x,y,-216,q),...polar(x,y,216,q),coral,2)+
        mark(118,94,'O',ink)+d(x,y,6,gold,ink,2)+(show&&h?d(u,v,5,blue,paper,1.5):'')+
        (!h?at(x,y,stroke('M-11 0V-11H0'),1,-a):'')+b(224,20,127,122,night,9)+fit(287,51,'半径与直线',107,sky)+
        t(287,87,90-Math.abs(h)+'°',gold,24)+fit(287,121,show?h?'两点相交':'相切':'找出临界角',110,paper)+
        b(0,164,360,36,fog,0)+rule(27,181,306,h,-45,45,1);
      return [art,'直线经过圆上定点，较小夹角为 '+(90-Math.abs(h))+'°。',h?'还有蓝色交点。夹角到 90° 时两交点重合。':'直线经过半径的外端且垂直于该半径，因此与圆相切。'];
    });
  make(9,'圆周上的直角尺','将角尺顶点沿圆滑动，再合拢角尺。两条边与圆的另两个交点还在同一直径上吗？',
    [R('顶点方向',65,115,95,'°',5),R('角尺开口',50,120,90,'°',5)],'检查弦是否过心',([a,q],show)=>{
      const A=polar(118,101,78,a),B=polar(118,101,78,a+180-q),D=polar(118,101,78,a+180+q);
      const m=B.map((v,i)=>(v+D[i])/2);
      const art=base()+d(118,101,78,paper,jade,2)+p('M'+A+'L'+B+'L'+D+'Z',mint)+l(...A,...B,blue,3)+l(...A,...D,blue,3)+l(...B,...D,coral,3)+
        (q===90?l(...polar(118,101,78,a),...polar(118,101,78,a+180),teal,2,'5 3'):'')+d(118,101,4,ink)+[A,B,D].map(h=>d(...h,5,gold,ink,1.5)).join('')+(show?l(118,101,...m,ochre,2,'3 2'):'')+
        tag(276,46,'顶角 '+q+'°',134)+tag(276,85,'弦长 ≈ '+f(2*sin(q),3)+' R',146)+tag(276,125,show?q===90?'直径':'偏离圆心':'连接两端',139,night,paper)+rule(211,173,125,q,50,120,1);
      return [art,'两条蓝边相交成 '+q+'°，红弦所对的不含顶点的弧为 '+2*q+'°。','圆心到弦的距离约为 '+f(Math.abs(cos(q)),3)+' 倍半径。'+(q===90?'弦通过圆心。虚线是把角尺再转 90° 得到的第二条直径，两条直径的交点就是圆心。':'只有直角对应半圆。')];
    });
  make(10,'直角路口的最近距离','甲从路口以西 7 m 向东走，乙从以南 3 m 向北走，速度均为 1 m/s。拖动时刻，再改变观测截止时间。',
    [R('观察时刻',0,8,3,'s',.25),R('记录截止',2,8,6,'s')],'标注区间最小值',([a,k],show)=>{
      const x=22+15*a,y=90-15*(a-3),m=Math.min(5,k),D=v=>(7-v)**2+(3-v)**2,X=196+18*a;
      const art=base()+b(8,7,163,148,night)+l(12,90,164,90,sea,23)+l(127,15,127,145,sea,23)+
        l(13,90,161,90,sky,1,'4 3')+l(127,15,127,145,sky,1,'4 3')+l(x,90,127,y,gold,3)+
        mark(x,90,'甲',coral)+mark(127,y,'乙',jade)+fit(49,34,'北 ↑',56,paper)+
        b(196,56,k*18,88,mint,2)+l(196,144,340,144,ink,1)+
        stroke('M'+Array.from({length:33},(_,i)=>[196+i*4.5,144-1.45*D(i/4)]).join('L'),blue,2.5)+l(196+k*18,53,196+k*18,144,jade,2)+
        (show?d(196+m*18,144-1.45*D(m),7,coral,paper,2):'')+d(X,144-1.45*D(a),4,ink)+tag(268,28,'d² = '+D(a)+' m²',166)+
        t(196,160,'0',ink,12)+t(340,160,'8 s',ink,12)+fit(196+k*18,49,k+' s',38,jade,12)+
        rule(26,182,306,a,0,8,0);
      return [art,(a>k?'光标已超出绿色记录区。':'记录内。')+a+' s 时相距约 '+f(Math.sqrt(D(a)))+' m。','d² = (7−t)² + (3−t)² = 2(t−5)² + 8。区间 [0, '+k+'] 内在 '+m+' s 最近，最短距离约 '+f(Math.sqrt(D(m)))+' m。'];
    });
  make(11,'格点和圆的边界','移动十字标。先看格点似乎落在哪里，再用距离的平方判断是否正好在圆上。',
    [R('横坐标',-5,5,3),R('纵坐标',-5,5,4),R('半径',2,5,4)],'精确检验',([x,y,q],show)=>{
      const u=98+14*x,v=92-14*y,m=x*x+y*y,n=q*q,status=m>n?'圆外':m<n?'圆内':'圆上';
      const art=base()+grid(28,22,10,10,14)+d(98,92,q*14,'#75cda142',jade,2)+l(98,92,u,92,ink)+l(u,92,u,v,blue)+l(98,92,u,v,coral,2)+d(u,v,5,gold,ink,2)+
        grip(u,182,0,14)+grip(192,v,1,-14,true)+tag(282,51,'距离²  '+m,126)+tag(282,88,'半径²  '+n,126)+tag(282,125,show?status:'相等吗？',126,night,paper)+rule(235,174,93,q,2,5,2);
      return [art,'格点 ('+x+', '+y+')，半径 '+q+'。','('+x+')² + ('+y+')² = '+m+'，半径平方为 '+n+'，判定为'+status+'。'];
    });
  make(12,'残缺圆弧的修复台','拖动十字圆心，再调整半径，让试画的圆经过三个橙点。需要提示时打开两条中垂线。',
    [R('圆心横格',-2,2,0),R('圆心纵格',-2,2,1),R('半径',2,5,3,'格'),C('辅助线',['隐藏','显示'])],'比较三个半径',([x,y,q,k],show)=>{
      const X=102+12*x,Y=93-12*y,P=[[-3,-1],[1,3],[5,-1]],m=P.map(([a,h])=>(x-a)**2+(h-y)**2),ok=m.filter(v=>v===q*q).length;
      const art=base()+grid(18,9,14,14,12)+d(X,Y,q*12,'#71adcb1d',blue,2)+arc(114,105,48,0,180,ochre,3)+
        (k||show?l(42,33,174,165,teal,2,'4 4')+l(54,165,186,33,teal,2,'4 4'):'')+
        P.map(([a,h],i)=>l(X,Y,102+a*12,93-h*12,grey,1.4)+d(102+a*12,93-h*12,6,m[i]===q*q?jade:orange,ink,1.5)+t(102+a*12,93-h*12-10,'ABC'[i],ink,12)).join('')+
        d(X,Y,4,ink)+grip(X,185,0,12)+grip(207,Y,1,-12,true)+tag(289,26,'距离²',119,night,paper)+
        r(3,i=>tag(289,59+31*i,'ABC'[i]+'   '+m[i],119,m[i]===q*q?mint:paper))+rule(247,170,88,q,2,5,2);
      return [art,'有 '+ok+' 个点在蓝圆上。半径平方为 '+q*q+'。','两条不平行弦的中垂线交于 (1, −1)，半径为 4。'+(ok===3?'三点全部吻合。':'先检查三个距离是否相等。')];
    });
  make(13,'一对切线夹成的角','移动切点，让两条切线在 P 相交。先找出两个直角，再检验 P 处夹角与圆心角的和。',
    [R('圆心角',50,130,90,'°',5),C('辅助线',['不连圆心','连接两条半径'],1)],'核对剩余角',([a,z],show)=>{
      const h=a/2,O=[93,97],A=polar(...O,71,h),B=polar(...O,71,-h),P=[93+71/cos(h),97];
      const art=base()+d(...O,71,paper,jade,2)+p('M'+[O,A,P,B].join('L')+'Z','#f8cc6629')+
        l(...A,...P,coral,3)+l(...B,...P,coral,3)+
        (z||show?l(...O,...A,blue,2)+l(...O,...B,blue,2)+arc(...O,29,-h,h,blue)+
          at(...A,stroke('M-10 0V10H0'),1,-h)+at(...B,stroke('M-10 0V-10H0'),1,h):'')+
        arc(...P,22,90+h,270-h,ochre)+mark(...O,'O',night)+mark(...P,'P',coral)+
        tag(277,25,'圆心角 '+a+'°',144)+tag(277,157,show?'∠P = '+(180-a)+'°':'∠P = ？',144,sand)+rule(28,182,156,a,50,130,0);
      return [art,'两切点之间较短的弧为 '+a+'°。','切线与相应半径垂直，两个直角已占 180°。∠P = 180° − '+a+'° = '+(180-a)+'°。'];
    });
  // Looking from the south means picture-right points east. The same rotation is
  // applied to the handle, the truck and the two objects in plan view.
  const cardinal=['南','东','北','西'];
  const rose=(i,k)=>r(4,j=>tap(i,j,tag(92+sin(j*90)*66,90+cos(j*90)*68,cardinal[j],37,k===j?gold:paper)));
  const eye=(k)=>at(92+sin(k*90)*44,90+cos(k*90)*44,stroke('M-7 5L0 -4L7 5',coral,3),1,-90*k);
  const ball=(x,y,col)=>d(x,y,14,col,ink,1.4)+d(x-4,y-5,4,'#ffffffa6');
  const toy=(x,y,kind)=>kind===0?ball(x,y,orange):b(x-13,y-13,26,26,blue,4)+p('M'+(x-13)+' '+(y-13)+'l6 -6h26l-6 6Z',teal);
  for(const i of [14,15,16,17,18,19,20,21]){
    const mug=i===21,car=i===16,cube=i===14||i===15,pair=[17,18,20].includes(i),kind=i===19;
    const title=['箱子的隐藏面','包装盒的四面','观察小货车','找相机的位置','面对面摆模型','圆形照片的来历','转到玩具的另一面','杯把的遮挡'][i-14];
    const rotation=kind?C('实物',['球','圆柱','圆锥']):C('物体旋转',['原位','逆时针 90°','转半圈','顺时针 90°']);
    make(i,title,kind?'从上方看三个实物，再点侧面。能单凭圆形照片认出它吗？':pair?'点俯视图四周的方位。橙球在彩块的哪边？再转到对面。':mug?'点选观察方位，让杯把转到杯身前、后或侧面。':'点选观察方位，再转动物体，看取景框中出现的细节。',
      [C('观察点',kind?['正面','上面']:cardinal,kind?1:i===15?3:i===20||i===18?2:0),rotation],'核对观察方向',([k,j],show)=>{
        if(kind){
          const art=base()+tag(90,27,'实物示意',130)+tag(269,27,k?'从上向下':'从正面看',130,night,paper)+
            (j===0?d(90,97,40,teal)+d(75,81,9,mint):(j===1?b(50,61,80,75,teal,0):p('M50 136L90 61L130 136Z',teal))+at(90,136,'<ellipse rx="40" ry="11" fill="'+teal+'"/>')+(j===1?at(90,61,'<ellipse rx="40" ry="11" fill="'+mint+'"/>'):''))+
            (k||j===0?d(269,97,40,night):j===1?b(229,57,80,80,night,0):p('M229 137L269 57L309 137Z',night))+tabs(1,j,rotation.labels);
          return [art,'观察'+rotation.labels[j]+'的轮廓，'+(k||j===0?'是圆。':j===1?'是长方形。':'是三角形。'),'三个物体沿竖直方向看都是圆形轮廓。改看正面，球的轮廓还是圆。'];
        }
        const a=(k-j+4)%4,col=[jade,blue,coral,plum],sign=['◆','●','★','▲'];
        let plan='',view='',read='',tip='';
        if(pair){
          const opposite=i===18||i===20;
          plan=toy(-20,0,0)+toy(20,0,1);
          const x=cos(a*90),y=sin(a*90);
          view=a%2?toy(0,-5,y>0?0:1)+toy(0,3,y>0?1:0):toy(-25*x,0,0)+toy(25*x,0,1);
          if(opposite){
            const other=a%2?toy(0,-5,y<0?0:1)+toy(0,3,y<0?1:0):toy(25*x,0,0)+toy(-25*x,0,1);
            view=at(0,-16,view,.82)+l(-70,4,70,4,grey,1)+at(0,24,other,.82)+fit(-52,-14,'我',28)+fit(-52,29,'对面',34);
          }
          read=['球在左边','彩块在前','球在右边','球在前'][a];tip='对面看见'+['球在右边','球在前','球在左边','彩块在前'][a]+'。视线方向反转，两件玩具没有移动。';
        }else if(mug){
          plan=d(0,0,21,ivory,ink,2)+d(0,0,17,ochre)+stroke('M20 -6Q43 0 20 6',ink,4);
          const handle=stroke(a%2?'M-2 -15Q8 -4 -2 14':a===0?'M26 -15C56 -20 56 13 26 13':'M-26 -15C-56 -20 -56 13 -26 13',ink,6);
          view=(a===1?'':handle)+b(-28,-25,56,55,teal,9)+b(-28,-26,56,6,night,2)+b(-28,12,56,7,mint,1)+(a===1?handle:'');
          read=['杯把朝右','杯把靠近你','杯把朝左','杯把在背后'][a];tip='杯把朝'+['东','北','西','南'][j]+'。从相反方向观察，杯身会遮住杯把。';
        }else if(car){
          plan=b(-31,-15,62,30,blue,4)+b(12,-15,19,30,gold,4)+b(20,-12,5,24,night,2);
          view=a%2?b(-25,-26,50,50,a===1?gold:blue,5)+b(-21,-22,42,18,night)+r(2,k=>d(-16+32*k,16,4,a===1?paper:orange)):
           at(0,0,'<g transform="scale('+(a===0?1:-1)+' 1)">'+b(-53,-28,70,48,blue,5)+p('M17 -19H36L53 -2V20H17Z',gold)+p('M22 -14H34L45 -1H22Z',ink)+d(-33,21,10,ink)+d(32,21,10,ink)+t(-18,2,a?'★':'◆',paper,21)+'</g>');
          read=['车头向右','迎面车灯','车头向左','车尾红灯'][a];tip='车头朝'+['东','北','西','南'][j]+'。先找驾驶室和车灯，再判定侧面的标志。';
        }else{
          plan=b(-26,-26,52,52,ivory,2)+r(4,n=>at(0,0,b(-25,17,50,10,col[n],2),1,-n*90));
          view=b(-41,-34,82,68,col[a],6)+t(0,12,sign[a],paper,33);
          read='看到 '+sign[a]+' 面';tip='与 '+sign[a]+' 相对的是 '+sign[(a+2)%4]+' 面。点击'+cardinal[(k+2)%4]+'方验证。';
        }
        return [base()+d(92,90,58,paper)+at(92,90,plan,1,-90*j)+eye(k)+rose(0,k)+card(184,10,166,151)+tag(267,29,cardinal[k]+'侧取景',138,night,paper)+at(267,88,view,1.12)+fit(267,151,show?read:'看图判断',144)+tabs(1,j,['原位','左转 90°','转半圈','右转 90°'],8,184,344),
          '站在'+cardinal[k]+'面，图中物体'+rotation.labels[j]+'。',read+'。'+tip];
      });
  }
  // Height maps run from front to back. The right elevation has the front
  // row on its left. Draw the far stacks first, including exposed floors.
  const stackView=(A,x,y,w=21,h=21,only=0)=>{
    let art='';
    for(let z=1;z>=0;z--)for(let u=0;u<3;u++){
      const k=u+3*z,count=A[k],tx=x+(u+z)*w,ty=y+(u-z)*w*.5;
      const top=(n,c)=>at(tx,ty-h*n,p('M0 '+(-w/2)+'L'+w+' 0L0 '+w/2+'L'+(-w)+' 0Z',c,paper,1));
      art+=top(0,'#adc7cd');
      for(let n=1;n<=count;n++){
        if(only&&n!==only)continue;
        const face=(sign,c)=>p('M0 '+(w/2)+'L'+sign*w+' 0v'+h+'L0 '+(w/2+h)+'Z',c,paper,1);
        art+=at(tx,ty-n*h,face(-1,z?teal:sea)+face(1,z?jade:night))+top(n,z?sand:mint);
      }
    }
    return art;
  };
  const frontOf=A=>A.slice(0,3).map((k,j)=>Math.max(k,A[j+3])),sideOf=A=>[Math.max(...A.slice(0,3)),Math.max(...A.slice(3))];
  const total=A=>A.reduce((x,y)=>x+y,0);
  const solid=(x,y,F,w=18,h=18,color=sea)=>F.map((a,i)=>r(3,z=>b(x+i*w,y-h*(z+1),w-1,h-1,z<a?color:paper,2))).join('');
  const names=['前左','前中','前右','后左','后中','后右'];
  const plans=[
    [22,[2,1,0,0,2,1],2,5,'三面投影','让前右堆从空位升到三层。正面和右面会同时改变吗？'],
    [23,[1,2,1,1,0,1],4,1,'交叉检查层高','把后中堆升到两层。先看哪一面发现变化，再试第三层。'],
    [24,[2,0,1,1,0,1],1,4,'俯视图里的底面','多添一块时，俯视图一定多一格吗？试着从空位开始搭。'],
    [25,[2,1,2,0,0,1],3,4,'同一张正面图','让后左堆在零至三层间变化。哪些摆法的正面图完全相同？'],
    [26,[1,1,0,1,1,0],1,4,'按总数配层','保留四个占位，用六块积木。前中与后中两堆分别可以有多高？'],
    [27,[1,2,1,3,1,0],4,0,'切开一层积木','选择切片高度。把该层有积木的位置按后排、前排记录下来。'],
    [28,[1,2,3,0,0,0],1,2,'哪堆决定轮廓','积木都在前排，升高前中堆。观察右面轮廓何时发生变化。'],
    [30,[1,3,0,0,1,2],4,0,'藏在后排的一块','保持正面图和俯视占位不变，试着增加一块。右面有变化吗？'],
    [31,[1,0,2,0,1,1],4,5,'用三面图反推叠法','让正面各列高为 1、2、2，右面两列都高为 2，保持占位。'],
    [32,[1,1,1,0,1,0],0,1,'俯视相同的两座塔','保持四个占位，改变前左堆高度。哪张图能看出来？'],
    [33,[1,1,1,1,0,0],3,2,'多出来的积木叠在哪儿','只占四格，用六块。扣掉每个格子底下的一块还剩几块？'],
    [35,[2,0,1,0,1,1],5,4,'两列轮廓的限制','右面两列都要两层，正面最右仍为一层，能在后右堆到两层吗？'],
    [37,[2,3,1,0,0,0],4,3,'正面轮廓的最少块数','给后排加积木再减掉。比较正面轮廓的格数与实际块数。'],
    [41,[3,1,2,0,1,1],5,1,'从俯视图读出总数','逐堆调整高度，把标出的六个格数相加，再用分层法验算。']
  ];
  for(const [i,start,slot,second,v,ask] of plans){
    const slice=i===27;
    make(i,v,'点俯视图的黄格调整高度，三层后回到零。'+ask,
      [R(names[slot]+'高度',0,3,start[slot],'层'),R(names[second]+'高度',0,3,start[second],'层'),slice?R('观察层',1,3,2,'层'):C('俯视信息',['看占位','看高度'],Number(i===41))],'核对三视图',([a,m,k],show)=>{
        const A=start.slice();A[slot]=a;A[second]=m;
        const F=frontOf(A),S=sideOf(A),z=slice?k:0,bottom=A.filter(Boolean).length,all=total(A),high=slice||k||show;
        const same=frontOf(start).join()===F.join(),foot=A.every((v,j)=>!!v===!!start[j]);
        const art=base()+b(6,6,160,148,paper,8)+fit(86,24,z?'第 '+z+' 层':'从右前方看',142)+
          stackView(A,53,111,22,18,z)+fit(39,133,'前',30,sea)+fit(146,93,'右',30,jade)+
          fit(216,22,'正面',84)+fit(305,22,'右面',84)+solid(183,89,F,22,20)+solid(283,89,S,22,20,jade)+
          fit(202,118,'后排',43,ink,12)+fit(202,146,'前排',43,ink,12)+
          r(6,j=>{
            const x=245+34*(j%3),y=j<3?141:112,h=A[j],live=h>=(z||1),edit=j===slot||j===second;
            const tile=b(x-16,y-13,32,26,edit?gold:live?mint:paper,4,edit?ochre:grey)+fit(x,y+5,high?(z?+live:h):live?'■':'·',28);
            return edit?tap(j===slot?0:1,(h+1)%4,tile):tile;
          })+tag(275,178,'俯视占 '+bottom+' 格',146,night,paper)+rule(23,180,134,a,0,3,0);
        const lines=A=>A.slice(3).map(v=>+(v>=k)).join(' ')+' / '+A.slice(0,3).map(v=>+(v>=k)).join(' ');
        const read='正面 '+F.join('、')+' 层，右面 '+S.join('、')+' 层。';
        const clue=slice?'后排 / 前排为 '+lines(A):i===37?'保持当前正面，最少需要 '+total(F)+' 块。现在多出 '+(all-total(F))+' 块。':
          [33,26,41].includes(i)?'每格一块后还需 '+(all-bottom)+' 块。三层块数依次为 '+[1,2,3].map(n=>A.filter(v=>v>=n).length).join('、')+'。':
          '与起点相比，正面'+(same?'没变':'改变')+'，俯视占位'+(foot?'没变':'改变')+'。正面逐列取最高，右面从前到后逐排取最高。';
        return [art,names[slot]+' '+a+' 层。共 '+all+' 块。'+read,clue];
      });
  }
  make(42,'把零件的尺寸带进投影','改变后侧凸台的宽和高，比较俯视图、正面图、右面图。底座宽 6 cm、深 4 cm、高 1 cm。',
    [R('凸台宽',1,6,3,'cm'),R('凸台高',1,4,2,'cm'),R('凸台深',1,3,2,'cm')],'计算外接尺寸',([a,h,q],show)=>{
      const part=(x,y,w,z,W,H,title)=>b(x,y,w,z,sea,1)+b(x+(title==='右面'?w-W:0),y-H,W,H,gold,1,ochre,1.25)+fit(x+w/2,y+z+21,title,w+38);
      const art=base()+part(33,98,96,16,16*a,16*h,'正面')+part(154,98,64,16,16*q,16*h,'右面')+
        b(243,50,96,64,sea,1)+b(243,50,16*a,16*q,gold,1)+t(291,135,'俯视')+
        (show?r(3,i=>tag([81,186,291][i],156,['6 × '+(1+h),'4 × '+(1+h),'6 × 4'][i],90)):'')+rule(27,181,306,a,1,6,0);
      return [art,'金色凸台位于左后角。凸台 '+a+' × '+q+' × '+h+' cm。','总高 '+(h+1)+' cm，正面看宽 6 cm，右面看深 4 cm。凸台深 '+q+' cm 体现在右面和俯视图。'];
    });
  const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
  const ratio=(n,m)=>{const g=gcd(n,m);return n% m?n/g+'/'+(m/g):String(n/m)};
  const fraction=(y,n,m,c,sub=1)=>{
    const w=254/m;
    return b(17,y,254,36,paper,3)+b(17,y,254*n/m,36,c,3)+
      r(m*sub+1,k=>l(17+w*k/sub,y,17+w*k/sub,y+36,k%sub?'#77949b':ink,k%sub?1:1.6,k%sub?'3 2':''))+
      tag(315,y+18,n*sub+'/'+m*sub,75,night,paper);
  };
  for(const i of [29,38,39,40,44]){
    const targets={
      29:['同样多，所占一样吗','两盒彩笔各取三支。改变第二盒原有支数，再比较两盒彩笔中取出的比例。'],
      38:['把每一份切成同样大','把三分之二和四分之三放在同样长的纸条上。沿虚线细分，试着得到相同的分母。'],
      39:['一半和一个整体','让分数条跨过一半，再向一个整体靠近。看哪条参照线更近。'],
      40:['把等量小格成组收起','沿粗线把涂色格和总格子各自分组。每组同样多时，比较上下两条色带的长度。'],
      44:['四舍五入会藏起什么','十二分之五和七分之三都舍入到十分位时一样吗？移动读数尺，再算交叉乘积。']
    };
    const params=i===29?[R('第一盒',3,12,6,'支'),R('第二盒',3,12,8,'支')]:i===38?[R('三等份再分',1,4,2),R('四等份再分',1,3,2)]:
      i===39?[R('八等份取',1,8,3,'份'),C('参照',['一半','整体'])]:i===40?[R('每组',2,5,3,'格'),R('涂色组',1,4,3,'组')]:
      [R('保留小数',1,4,1,'位'),C('检验',['近似数','精确值'])];
    make(i,...targets[i],params,'解释比较结果',([a,k],show)=>{
      const [n,m,u,v]=i===29?[3,a,3,k]:i===38?[2,3,3,4]:i===39?[a,8,1,k?1:2]:i===40?[k,5,k,5]:[5,12,3,7];
      const sx=i===38||i===40?a:1,sy=i===38?k:1,sign=n*v>m*u?'＞':n*v===m*u?'＝':'＜';
      const labels=i===44&&!k?[(n/m).toFixed(a),(u/v).toFixed(a)]:[n*sx+'/'+m*sx,u*sy+'/'+v*sy];
      let art=base()+fraction(36,n,m,teal,sx)+fraction(105,u,v,orange,sy)+
        l(17+254*n/m,72,17+254*n/m,98,jade,1.5,'3 2')+l(17+254*u/v,78,17+254*u/v,105,coral,1.5,'3 2')+
        fit(108,22,labels[0],110)+fit(249,22,labels[1],110)+fit(180,22,i===44&&!k&&labels[0]===labels[1]?'=':show||i===44&&k?sign:'？',36)+rule(31,174,295,a,params[0].min,params[0].max,0);
      const clue=i===38?(3*a===4*k?'同样大小的 12 份中，8 份比 9 份少。':'每小份还不等大。把上条每份再分 4 份，下条每份再分 3 份。'):
        i===39?'相差 '+ratio(Math.abs(a*v-8),8*v)+' 个整体。四份正好一半，八份正好是一个整体。':
        i===40?'分子和分母同时除以 '+a+'，比值不变。结果是 '+k+'/5。':
        i===44?'比较同分母 84 下的 35 份和 36 份，5/12 比 3/7 少 1/84。':
        '取出数量相等且大于零。总数越多，所占比例越小。总数相等时两者相等。';
      return [art,labels[0]+' 和 '+labels[1]+'。'+(i===44&&!k?'上方读数按指定精度四舍五入。':'两条色带以同样长的一条为单位。'),n+'/'+m+' '+sign+' '+u+'/'+v+'。'+clue];
    });
  }
  for(const i of [34,36,43,45,46,47]){
    const which=[34,36,43,45,46,47].indexOf(i);
    const title=['商会变大吗','改错后换数再试','补上运算符号','量出能装几杯','从部分还原整条','谁是已知量'][which];
    const ask=['把每杯占一升的份数调到小于、等于、大于一升，看杯数与原来的升数如何比较。','有人说除法一定让数变小。选一组数据检验，再换一组，找出这句话遗漏的条件。','从上条涂色部分出发，试着添上或减去两格，让结果正好是六格。','把每杯容量换算成四分之一升的份数。分完后的杯数乘回杯量，能得到原量吗？','拖动已知部分的长度。已知它占全长的几分之几，怎样恢复剩下的部分？','在同一幅图上切换问题，把整体、占比和部分中的一项盖住，再试着恢复它。'][which];
    if(i===43){
      make(i,title,ask,[R('原有格数',2,8,4),C('运算',['加','减'],1)],'验算目标',([a,k],show)=>{
        const q=a+(k?-2:2);
        return [base()+fraction(19,a,10,teal)+fraction(79,q,10,orange)+l(169.4,8,169.4,130,coral,2,'4 3')+tag(170,135,'目标 6/10',118)+tabs(1,k,['+ 2/10','− 2/10']),a+'/10 '+(k?'−':'+')+' 2/10 = '+q+'/10。',q===6?'正好六格。还原时交换加减号。':'离六格还差 '+Math.abs(6-q)+' 格。加两格要从四格开始，减两格要从八格开始。'];
      });continue;
    }
    if(i>=46){
      const unknown=['求整体','求部分','求占比'];
      make(i,title,ask,[R('每一份',1,6,4,'cm'),R('选取',1,4,3,'份'),...(i===47?[C('问题',unknown)]:[])],'揭开缺少的量',([a,k,u=0],show)=>{
        const parts=[a*5+' cm',a*k+' cm',k+'/5'];
        const art=base()+r(5,j=>b(15+j*66,57,63,44,j<k?teal:paper,5))+l(15,42,342,42,ink)+l(15,114,12+66*k,114,ink)+
          tag(180,24,!show&&u===0?'全长 ？':parts[0],115,night,paper)+tag(16+33*k,135,!show&&u===1?'？':parts[1],80)+
          tag(304,134,!show&&u===2?'？':parts[2],78,gold)+(i===47?tabs(2,u,unknown):rule(23,176,314,a,1,6,0));
        return [art,unknown[u]+'。图上每份代表的长度随设置改变。',[parts[1]+' ÷ '+parts[2]+' = '+parts[0],parts[0]+' × '+parts[2]+' = '+parts[1],parts[1]+' ÷ '+parts[0]+' = '+parts[2]][u]+'。五等份中取了 '+k+' 份。'];
      });continue;
    }
    make(i,title,ask,[R('每杯装几份（每份 ¼ L）',1,8,i===34?5:i===36?2:3),R('总量',1,4,2,'L')],'把商乘回去',([a,k],show)=>{
      const n=Math.floor(k*4/a),left=k*4%a,v=ratio(k*4,a);
      const art=base()+r(k*4,j=>b(13+j*21,14,20,26,Math.floor(j/a)%2?blue:teal,2))+
        r(n+Number(!!left),j=>at(15+41*(j%8),53+47*Math.floor(j/8),
          b(1,33-(j<n?33:33*left/a),27,j<n?33:33*left/a,j%2?blue:teal,1)+stroke('M0 0V33H29V0',ink,1.5)))+
        tag(76,151,show?v+' 杯':'每杯 '+ratio(a,4)+' L',136,night,paper)+tag(251,151,i===45?'× '+ratio(a,4)+' = '+k:i===36?'商一定更小？':'总量 '+k+' L',182,sand)+rule(22,181,310,a,1,8,0);
      return [art,k+' L ÷ ('+a+'/4 L)。装满 '+n+' 杯，剩 '+left+'/4 L。',k+' × 4/'+a+' = '+v+'，商'+(a<4?'大于':a===4?'等于':'小于')+'原升数。'+v+' × '+a+'/4 = '+k+'。'];
    });
  }
  for(const i of [48,49,50,51,52]){
    const title=['一束对角线','哪条是对角线','从一个点出发','三角形与对角线','给凸框加斜撑'][i-48];
    const pick=i===49;
    make(i,title,pick?'点选顶点作为线段的另一端。改变边数，看哪些连线是边、哪些是对角线。':'拖动滑块逐根添加从 A 出发的连线，再改变边数。数出小三角形，找出完全分割需要的条数。',
      [R('边数',4,10,[5,6,7,8,5][i-48]),R(pick?'连接第几个顶点':'尝试连接数',pick?1:0,pick?10:7,2)],pick?'检验两点是否相邻':'核对完整分割',([n,k],show)=>{
        const V=Array.from({length:n},(_,j)=>polar(99,99,81,90-j*360/n)),count=Math.min(k,n-3),tri=count===n-3?n-2:count;
        const side=k===2||k===n,valid=k>=3&&k<n;
        const art=base()+p('M'+V.join('L')+'Z',paper,ink,2)+
          (pick?(k<=n?l(...V[0],...V[k-1],valid?jade:coral,4):''):
          r(tri,j=>p('M'+[V[0],V[j+1],V[j+2]].join('L')+'Z',[mint,sand,sky,pink][j%4],ink,1))+
          r(count,j=>l(...V[0],...V[j+2],i===52?ochre:jade,i===52?4:2)))+
          V.map(([x,y],j)=>{
            const pin=mark(x,y,String.fromCharCode(65+j),!j?coral:pick&&k===j+1?blue:night);
            return pick?tap(1,j+1,pin):pin;
          }).join('')+tag(273,29,n+' 边形',142,night,paper)+
          tag(273,68,pick?k>n?'超出顶点数':'A → '+String.fromCharCode(64+k):(i===52?'斜撑 ':'对角线 ')+count,142)+
          tag(273,105,pick?(show?valid?'对角线':side?'相邻边':k===1?'同一个点':'没有此点':'判断连线'):'三角形 '+tri+' 个',142,mint)+
          fit(273,143,pick?'点选图中顶点':show?(n-2)+' × 180°':'从 A 分割',146)+rule(216,178,114,k,pick?1:0,pick?10:7,1);
        const explain=pick?(valid?'两个端点不同且不相邻。':side?'只能沿多边形的边相连。':k===1?'端点不能是自己。':'请选择图上已有的顶点。'):
          '去掉 A 和两邻点，能连 '+(n-3)+' 条，全部连好有 '+(n-2)+' 个三角形，内角和为 '+180*(n-2)+'°。';
        return [art,pick?'第一个顶点为 A。另一端编号 '+k+'。':(k>count?'已经没有空位。':'')+'已连 '+count+' 条，'+(count===n-3?'正好全部分开。':'还缺 '+(n-3-count)+' 条。'),explain];
      });
  }
  for(let i=53;i<=61;i++){
    const en=i===57,index=i-53;
    const title=['交换参考角','检验一条独立测量','单位斜边','找出三条边','给三条边配英文','从投影到余弦','坡度与正切','已知两条直角边','消去共同的斜边'][index];
    const goal=['点 A 或 B，观察哪两条边互换身份。','改变外部实测斜边，再看它与直角模型是否相容。读数精确到 0.1。','改变直角边的比值，再比较用同一个斜边归一后的平方和。','点选参考角，再沿着角两边找出邻边和斜边。','点选参考角，看 opposite 与 adjacent 如何交换。','改变邻边，观察邻边占斜边的比例。','改变高度和水平距离，保持坡度相同比较两组数据。','调整两条直角边，先求参考角，再估计斜拉线长度。','比较正弦与余弦的比值和两条直角边直接相除的结果。'][index];
    const extra=i===54?[R('独立斜边读数',2,10,5.3,'',.1)]:[];
    make(i,title,goal,[R('水平长度',2,8,[4,4,3,6,5,7,3,6,4][index]),R('竖直长度',1,6,i===55?4:3),C('参考角',['A','B'],i===56?1:0),...extra],'核对角和边',([a,z,k,m],show)=>{
      const q=Math.hypot(a,z),adj=k?z:a,opp=k?a:z,angle=Math.atan2(opp,adj)*180/pi;
      const A=[22,149],B=[22+a*21,149-21*z],T=[B[0],149];
      const code=[en?'opp.':'对',en?'adj.':'邻',en?'hyp.':'斜'];
      const texts=['换角后对、邻互换',i===54?'实测 '+f(m,1):'',opp*opp+' + '+adj*adj+' = '+(a*a+z*z),'∠'+(k?'B':'A')+' 的三边','right triangle','cos ≈ '+f(adj/q,3),'tan ≈ '+f(opp/adj,3),'角约 '+f(angle,1)+'°','sin / cos ≈ '+f(opp/adj,3)];
      const art=base()+grid(22,23,8,6,21)+p('M'+[A,T,B].join('L')+'Z','#98dfc470')+
        l(...A,...T,k?coral:jade,4)+l(...T,...B,k?jade:coral,4)+l(...A,...B,blue,3)+stroke('M'+(T[0]-9)+' 149v-9h9',ink,1.5)+
        (k?arc(...B,17,-90,Math.atan2(z,a)*180/pi-180,ochre,2):arc(...A,17,0,angle,ochre,2))+
        [A,B].map(([x,y],j)=>tap(2,j,mark(x,y,j?'B':'A',j===k?ochre:ink)+d(x,y,18,'transparent'))).join('')+
        tag(282,23,'∠'+(k?'B':'A')+' ≈ '+f(angle,1)+'°',140,night,paper)+
        r(3,j=>tag(282,56+31*j,code[j]+'   '+[opp,adj,f(q,2)][j],140,[coral,jade,blue][j],paper))+
        fit(282,155,texts[index],144)+rule(25,180,156,a,2,8,0)+fit(279,185,show?'tan = '+opp+'/'+adj:'点击 A 或 B',140,jade);
      const proof=['对边 '+opp+'，邻边 '+adj+'。斜边仍对着直角。',i===54?(f(q,1)===f(m,1)?'按给定精度相符。':'按给定精度不相符。')+'计算斜边约为 '+f(q,1)+'。':'',
        '('+opp+'² + '+adj+'²)/'+(opp**2+adj**2)+' = 1，所以 sin² + cos² = 1。','邻边与参考角相接，且是直角边。斜边在直角对面。','Opposite = '+opp+', adjacent = '+adj+', hypotenuse ≈ '+f(q)+'.',
        '余弦是邻边除以斜边，约为 '+f(adj/q,4)+'。','正切是对边除以邻边，等于 '+ratio(opp,adj)+'。','由 tan = '+opp+'/'+adj+' 反求参考角约为 '+f(angle,1)+'°，斜边为 √'+(a*a+z*z)+'。','(对边/斜边) ÷ (邻边/斜边) = '+opp+'/'+adj+'，就是该角的正切。'][index];
      return [art,'∠'+(k?'B':'A')+'，水平边 '+a+'，竖直边 '+z+'。',proof];
    });
  }
  for(let i=62;i<=65;i++){
    const field=i===65,cardSize=i===64,tiles=i===63;
    const unit=field?'公顷':tiles?'块':'cm²',title=['放大一平方分米','垫块够铺几排','借书卡和纸样','一平方千米的方格'][i-62];
    const goal=field?'拖动游标圈出长方形土地。每格边长 100 m，十行十列占几公顷？':cardSize?'按照借书卡的长宽涂色。一张边长 1 dm 的纸样比卡片大多少？':tiles?'每块垫子是边长 1 dm 的正方形。按行计数，再用面积单位换算验算。':'改变长和宽。把两边都扩大到 10 cm，数一数要铺多少个平方厘米。';
    make(i,title,goal,[R(field?'宽（百米）':tiles?'每排块数':'宽',1,10,cardSize?8:tiles?5:10,tiles||field?'':'cm'),R(field?'长（百米）':tiles?'排数':'长',1,10,field?10:cardSize?5:6,tiles||field?'':'cm')],'把两个方向分别换算',([x,y],show)=>{
      const u=x*y;
      const art=base()+grid(15,11,10,10,16)+r(u,k=>b(16+k%x*16,156-Math.floor(k/x)*16,14,14,field?(k%2?jade:teal):tiles?(Math.floor(k/x)%2?sea:blue):cardSize?orange:teal,2))+
        grip(15+16*x,185,0,16)+grip(195,171-16*y,1,-16,true)+tag(281,34,field?'100 m × 100 m':tiles?'1 dm × 1 dm':'1 cm × 1 cm',136,night,paper)+
        t(281,84,x+' × '+y,ink,22)+tag(281,118,u+' '+unit,132,gold)+
        fit(281,163,field?f(u/100)+' km²':tiles?u+' dm²':cardSize?'余 '+(100-u)+' cm²':'满格 1 dm²',139);
      const answer=field?'每格 1 公顷，十行十列共 100 公顷，正好是 1 km²。':tiles?'每块占 1 dm²，合 '+f(u/100)+' m²。只换一个方向会漏掉一个十倍。':'1 dm² = 100 cm²。'+(cardSize?'纸样还剩 '+(100-u)+' cm²。':'把长和宽的 10 倍合起来，面积换算相差 100 倍。');
      return [art,'已选 '+x+' 列、'+y+' 行，共 '+u+' 格。',answer];
    });
  }
  make(66,'天平上的同解变形','左边有两袋等重的豆子和三颗散豆，右边有九颗。先两边同时减三，再均分成两组。',
    [R('左盘减去',0,3,0,'颗'),R('右盘减去',0,3,0,'颗'),C('查看',['整盘','每盘的一半'])],'代回原方程',([x,y,k],show)=>{
      const a=3-x,q=9-y,slant=(x-y)*3,h=k?2:1;
      const bag=at(0,0,p('M-7 -3Q-23 20 0 21Q23 20 7 -3L12 -11H-12Z',sand,ochre,1.5)+t(0,12,'x'));
      const plate=(u,n,s)=>at(u,0,b(-64,20,128,5,night)+r(s,j=>at(-43+j*27,-4,bag,.88))+r(Math.floor(n),j=>d((s?24:-43)+(j%5)*19,10-16*Math.floor(j/5),7,teal))+(n%1?at((s?24:-43)+Math.floor(n)*19,10,p('M0 -7A7 7 0 0 1 0 7Z',teal)):''));
      const art=base()+p('M155 149H205L180 99Z',blue)+at(180,76,plate(-88,a/h,2/h)+plate(88,q/h,0)+l(-170,25,170,25,night,4),1,slant)+
        tag(180,22,(k?'x':'2x')+' + '+a/h+' = '+q/h+' ？',206)+tabs(2,k,['整盘','各取一半']);
      return [art,'按原解 x = 3 试放，左盘 '+(6+a)/h+'，右盘 '+q/h+'。',x!==y?'两边减去的数不同，原解已不能让天平平衡。':a?'同减一个数，等式依然成立。继续消去左边的散豆。':'两边都除以 2 得 x = 3，代回 2 × 3 + 3 = 9。'];
    });
  make(67,'在两点之间读变化率','拖动右端横坐标。再改变每格上升量，看直线斜率是否随取点改变。',
    [R('横向间隔',1,6,4),R('每格变化',-3,3,2),R('初始值',-2,2,1)],'用两次变化量相除',([a,k,z],show)=>{
      const y=100-z*4,x=30+a*27,end=y-a*k*4;
      const art=base()+grid(30,19,6,6,27)+l(18,100,208,100,grey)+l(30,y,192,y-6*k*4,blue,3)+l(30,y,x,y,jade,3)+l(x,y,x,end,coral,3)+
        d(30,y,5,night)+d(x,end,6,gold,ink,1.5)+grip(x,182,0,27)+
        tag(282,35,'横向 '+a,139,mint)+tag(282,73,'纵向 '+a*k,139,pink)+tag(282,111,show?'斜率 '+k:'Δy / Δx',139,night,paper)+fit(282,149,'横纵刻度不同',140);
      return [art,'从 (0, '+z+') 到 ('+a+', '+(a*k+z)+')。','斜率 = '+a*k+' ÷ '+a+' = '+k+'。改变截距或在同一条直线上改取点，都不改变斜率。'];
    });
  const lang=projectLabKit('english880 models883');
  const phrase=(i,title,cue,controls,view)=>{
    const id=rows[i][0];
    lang.lab(id,title,'model883-'+i,cue,controls,'核对画面与句意',(v,show)=>{
      const [art,say,why]=view(...v,show);
      return [art,say+'\n'+cue,why];
    });
    labs[id]=lang.labs[id];englishPlayback880(labs[id],controls[0]);
  };
  const sun=(x,y)=>at(x,y,r(8,j=>l(...polar(0,0,18,j*45),...polar(0,0,24,j*45),ochre,2))+d(0,0,14,gold));
  const cloud=(x,y,rain=false)=>at(x,y,d(-14,0,10,paper)+d(1,-6,15,paper)+d(18,0,10,paper)+b(-16,-2,36,12,paper)+(rain?r(5,k=>l(-18+k*9,16,-21+k*9,24,sea,2)):''));
  const months='January February March April May June July August September October November December'.split(' ');
  phrase(68,'跨年的天气日历','点月份读示例资料卡。雨季从十一月到三月，要从十二月接回一月。',
    [R('月份',1,12,12),C('日期',['当月','下月'])],(a,k)=>{
      const j=(a-1+k)%12,wet=n=>n<=2||n>=10;
      const art=base()+b(10,9,340,104,wet(j)?'#9ccee2':sand,8)+(wet(j)?cloud(79,48,true):sun(79,54))+tree(44,99,.8)+tree(112,99)+
        fit(235,51,months[j],184,night,23)+tag(235,82,wet(j)?'wet season':'dry season',167)+
        r(12,i=>tap(0,i+1,tag(29+i*27.5,135,i+1,25,(a-1)===i?gold:wet(i)?sky:paper)))+rule(27,178,306,a,1,12,0);
      return [art,months[j]+' is in the '+(wet(j)?'wet':'dry')+' season.','金色格是出发月份。'+months[j]+' 在示例卡的'+(wet(j)?'雨季。':'旱季。')+'月份顺序循环，十二月的下个月是一月。'];
    });
  for(const i of [69,70,71,72,73,99]){
    const run=i===99,neg=i===70||i===73;
    const labels=run?['同时出发','两秒后','四秒后']:['身高','臂展'];
    const ask=run?'让两人同时起跑。经过相同时间，谁跑得更快？':neg?'先看尺上的高低，再比较 not as … as 和比较级两句中的人物顺序。':'点击同一指标比较两人。试着让两人身高相同但臂展不同。';
    phrase(i,run?'把快慢放回动作':['一样高吗','同一关系的两种说法','用同一把尺','两位朋友的记录','还原高低顺序'][i-69],ask,
      [C('观察',labels,run?2:i===72?1:0),R(run?'Kai 的速度':'Kai 的身高',run?3:140,run?7:170,run?6:i===69?155:neg?145:165,run?'m/s':'cm',run?1:5)],(k,v,show)=>{
        const a=run?v:k?160:v,z=run?5:k?150:155,adj=run?'fast':k?'long':'tall',cmp=run?'faster':k?'longer':'taller';
        const name=n=>k&&!run?n+"'s reach":n,verb=run?' runs ':' is ';
        const hi=name(a>z?'Kai':'Sam'),lo=name(a>z?'Sam':'Kai');
        const same=a===z,line=same?name('Kai')+verb+'as '+adj+' as '+name('Sam')+'.':neg?lo+verb+'not as '+adj+' as '+hi+'.':hi+verb+cmp+' than '+lo+'.';
        let art=base();
        if(run){
          art+=r(2,j=>{
            const x=20+2*k*[v,5][j]*10,y=62+j*72;
            return b(9,y-43,342,53,j?mint:sand)+l(20,y,337,y,paper)+person(x,y,j?jade:coral,.8)+fit(180,y-37,(j?'Sam':'Kai')+' · '+[v,5][j]+' m/s',180);
          })+tabs(0,k,['Start','2 s','4 s']);
        }else{
          art+=r(2,j=>{
            const x=91+178*j,h=[a,z][j],A=j?jade:coral;
            return card(8+j*178,6,165,148)+(k?l(x-h*.4,86,x+h*.4,86,A,8):l(x+42,148,x+42,148-h*.61,A,2))+
              person(x,148,A,(j?155:v)*.61/42)+tag(x,24,(j?'Sam':'Kai')+'  '+h+' cm',136,k?mint:sand);
          })+tabs(0,k,['Height','Reach']);
        }
        return [art,line,same?'选定的指标相同，用 as + 原级 + as。':(lo+verb+'not as '+adj+' as '+hi+'. '+hi+verb+cmp+' than '+lo+'. 两句的比较方向相同。')];
      });
  }
  const leaf=p('M-1 -14Q2 -31 16 -23Q13 -13 -1 -14Z',jade);
  const apple=(x,y)=>at(x,y,d(-7,0,15,coral)+d(7,0,15,coral)+l(0,-12,-3,-23,ink,3)+leaf+d(-11,-5,4,pink));
  const drink=(x,y,c,shape)=>at(x,y,b(-20,-27,40,56,paper,shape?15:3,ink,2)+
    b(-17,-14,34,40,c,shape?11:2)+(shape?stroke('M20 -15Q48 0 20 15',ink,4):l(7,5,15,-41,coral,3)));
  const hut=(x,y,color,name)=>at(x,y,b(-39,-16,78,44,paper,3)+p('M-46 -16L0 -44L46 -16Z',color)+b(-8,5,16,23,ink)+
    r(2,k=>b(-32+k*49,-8,15,16,sky,1,blue))+fit(0,46,name,108));
  const book=(x,y,c)=>at(x,y,b(-18,-20,36,40,c,3)+b(-16,11,32,6,ivory,2)+l(-11,-18,-11,8,paper,2));
  phrase(74,'一只还是一类','点选说话目标。说喜欢一类水果和递出一只苹果，用词有什么变化？',
    [C('目标',['一类水果','手里的一只']),R('果盘数量',2,5,4)],(k,n)=>{
      const art=base()+b(12,16,336,126,paper)+b(12,98,336,44,sand)+r(n,j=>tap(0,0,apple(43+j*47,87+j%2*7)))+
        tap(0,1,at(297,k?73:96,apple(0,0)+stroke('M-27 20Q0 37 27 20',ochre,6)))+
        tag(k?297:104,27,k?'an apple':'apples',k?83:100,gold)+tabs(0,k,['I like …','Here is …']);
      return [art,k?'Here is an apple.':'I like apples.',k?'an apple 指递出的一个。':'apples 泛指这类水果。盘里剩几个都不改变这个意思。'];
    });
  phrase(75,'格号和点数','移动棋子，点数可以保持不变。听清数字是在说格号还是数量。',
    [R('格号',1,6,3),R('点数',1,6,5),C('提问',['位置','数量'])],(n,k,u)=>{
      const art=base()+r(6,j=>tap(0,j+1,b(6+58*j,80,55,50,n===j+1?gold:paper)+t(33+58*j,114,j+1,ink,22)))+
        person(33+(n-1)*58,78,jade,.9)+b(137,3,85,34,night)+r(k,j=>d(154+(j%3)*25,13+14*Math.floor(j/3),5,paper))+
        tabs(2,u,['Which square?','How many dots?'],8,170);
      return [art,u?k===1?'One dot.':k+' dots.':'Square '+n+'.',u?'数深色框里有几个点。':'棋子脚下的数字是格子的编号。'];
    });
  phrase(76,'换杯不换饮料','把两种饮料换杯，按饮品名点选。听见 juice 时，哪只杯子里装着果汁？',
    [C('杯子',['原来','交换']),C('指认',['左杯','右杯'])],(a,k)=>{
      const art=base()+r(2,j=>tap(1,j,b(17+j*169,10,155,130,k===j?sand:paper)+drink(94+169*j,73,j===a?orange:sky,j)+fit(94+169*j,120,j===a?'juice':'water',130)))+
        tabs(0,a,['原来','交换饮料'],8,171);
      return [art,k===a?'This is juice.':'This is water.',k===a?'找到了果汁。换的是杯子，juice 不变。':'这杯是水。找标有 juice 的一杯。'];
    });
  phrase(77,'两人去同一个地方吗','先点同伴要去的地方，再选你的目的地。什么时候可以接 Me too？',
    [C('同伴',['学校','图书馆']),C('自己',['去学校','去图书馆'])],(n,k)=>{
      const art=base()+r(2,j=>tap(0,j,hut(89+181*j,59,j?coral:jade,j?'Library':'School')))+person(71+n*181,152,blue,.85)+person(106+k*181,152,coral,.85)+tabs(1,k,['To school','To the library']);
      const where=j=>j?'the library':'school';
      return [art,"I'm going to "+where(n)+'. '+(n===k?'Me too!':"I'm going to "+where(k)+'.'),n===k?'两人去向相同，Me too 接着同伴刚才说的内容。':'两人的目的地不同，直接说自己的去向。'];
    });
  for(const i of [78,79]){
    const count=i===78;
    phrase(i,count?'架子上有几本书':'第一次介绍物品',count?'移动游标改变书的数量。听听动词和名词怎样一起变化。':'点选两个位置，把书或苹果放在那里，再听完整的一句。',
      [count?R('数量',1,4,2):C('物品',['书','苹果']),C('位置',['书架','桌上'])],(n,k)=>{
        const q=count?n:1,thing=count||!n?'book':'apple';
        const art=base()+tap(1,0,b(24,11,312,59,paper)+b(17,62,326,9,ochre,2))+
          tap(1,1,b(20,76,320,78,ivory)+b(20,126,320,12,ochre)+r(2,j=>b(29+j*289,137,12,16,ochre,1)))+
          r(q,j=>(thing==='apple'?apple:book)(180+(j-(q-1)/2)*60,42+64*k,teal))+tabs(1,k,['on the shelf','on the table']);
        return [art,(q===1?'There is '+(thing==='apple'?'an':'a')+' '+thing:'There are '+q+' books')+(k?' on the table.':' on the shelf.'),q===1?'用 There is 引出一件物品，末尾说清位置。':'多本书用 There are，名词也要用复数 books。'];
      });
  }
  const umbrella=(x,y)=>at(x,y,p('M-24 0Q0 -38 24 0Z',coral)+stroke('M0 0V28Q-1 37 -8 30',ink,3));
  const bird=(x,y)=>at(x,y,p('M-25 -15Q-10 -16 0 -2Q10 -16 25 -15Q6 -7 0 7Q-8 -8 -25 -15Z',night));
  const rainTile=(k,x,y)=>at(x,y,b(-67,-50,134,100,k?'#bbd6e1':sand,10)+(k?cloud(0,-19,true):sun(0,-14))+tree(28,42,.85)+tree(-33,43));
  const routeArrow=(u,c=jade)=>stroke('M158 74H202M194 66L202 74L194 82',c,3)+fit(180,105,u,44,c,12);
  for(const i of [80,81,82,83,84,85,86,87,88]){
    const n=i-80;
    const title=['每次还是明天','雨天计划','鼓励的条件','同一场雨','接上下一环','建议和承诺','换序保留条件','假如我会飞','让后半句回应想象'][n];
    const cue=['换到通常规律或一次计划，听主句的动词。','点选天气，看明天的安排由哪个条件引出。','对照坚持练习和中途停下。条件没有满足时，还能依据这句话保证结果吗？','比较每次的惯例和这一次的计划。','检查第一句的结果是不是下一句的条件。缺少哪项信息？','点右边画面，比较命令式建议和说话人承诺。','把条件移到句末，检查受它限制的计划有没有改变。','切换现在和想象，观察 would 后的动作。','先看假想的身份，再选能对应这个形象的动作。'][n];
    const alt=n===2?['继续练习','停止练习']:n===4?['雨天','晴天']:n>6?['现实','想象']:['晴天','雨天'];
    const mode=[['平时','明天'],['外出','改在室内'],['准确度','朗读'],['通常','本周日'],['承接','跳步'],['建议','承诺'],['条件在前','条件在后'],['飞过河','飞过山'],['小鸟','雨滴']][n];
    phrase(i,title,cue,[C('情境',alt,[1,1,0,0,0,1,1,1,1][n]),C('对照',mode)],(k,z,show)=>{
      let left=rainTile(k,80,75),right=b(212,25,136,100,paper,9),line='',hint='',flag='if';
      const rain=k?'rains':'is sunny';
      if([0,1,3,5,6].includes(n)){
        const place=k&&!(n===1&&z)?'umbrella':k?'in':n===1&&z?'in':'out';
        right+=place==='umbrella'?person(280,108,jade,1.2)+umbrella(290,46):place==='in'?hut(280,73,blue,'Hall'):tree(305,104,1.5)+person(266,105,orange,1.35);
        const verb=place==='umbrella'?'take an umbrella':place==='in'?'play inside':'go to the park';
        const start='If it '+rain;
        if(n===5){
          line=start+', '+(z?'I will ':'')+verb+'.';
          hint=z?'I will 表示说话人会做什么。':'动词原形开头，给听者建议。';
          flag=z?'I':'you';
        }else if(n===6){
          line=z?'I will '+verb+' if it '+rain+'.':start+', I will '+verb+'.';
          hint='条件在前通常加逗号。换到句末，限制的仍然是同一行动。';
          flag=z?'← if':'if →';
        }else{
          const future=n===1||z;
          line=start+(future?(n===3?' this Sunday':' tomorrow'):'')+', I '+(future?'will ':'')+verb+'.';
          hint=future?'一次计划的条件用一般现在时，结果用 will 加动词原形。':'一般现在时说明每次遇到这类天气通常怎么做。';
          flag=future?'will':'often';
        }
      }else if(n===2){
        left=b(12,25,136,100,sand)+book(84,62,jade)+r(5,j=>b(26+j*23,100,19,10,j<2||!k?blue:paper,3));
        right+=person(270,104,coral,1.3)+fit(304,57,k?'?':z?'Aa':'A',57,jade,24);
        line='As long as you keep practising, you can improve your '+(z?'oral reading.':'reading accuracy.');
        hint=k?'条件中断，不能仅凭此句断定结果会发生或不会发生。':'as long as 引出需要保持的条件。';
        flag=k?'?':'can';
      }else if(n===4){
        left=rainTile(!k,80,75);
        right+=k?tree(273,112,1.7):umbrella(270,77);
        const cause=k?'we go outside':'I take an umbrella';
        line=(k?'If it is sunny, we go outside. ':'If it rains, I take an umbrella. ')+'If '+(z?'the bus arrives':cause)+', '+(k?'we play together.':'I walk to school.');
        flag=z?'?':'then';hint=z?'前一句没有给出公交车到达的信息，接龙缺了一环。':'把第一句的结果完整带到下一句的 if 从句。';right+=fit(280,44,z?'bus?':'linked',106);
      }else{
        left=b(12,25,136,100,sky)+person(80,106,teal,1.3)+tree(122,111);
        right+=b(212,25,136,100,sky);
        if(n===7){
          right+=(z?p('M212 124L261 67L283 92L300 70L348 124Z',jade):stroke('M212 96Q271 119 348 92',sea,12))+(k?bird(258,54):person(228,95));
          line=k?'If I could fly, I would cross the '+(z?'mountains.':'river.'):'I cannot fly over the '+(z?'mountains.':'river.');
        }else{
          right+=z?cloud(280,61,k)+(k?d(279,104,6,blue):''):(k?bird(280,72):tree(280,110,1.4));
          line=k?z?'If I were a raindrop, I would land on a leaf.':'If I were a bird, I would rise above the trees.':z?'I am not a raindrop.':'I am not a bird.';
        }
        hint=k?'假想的条件和 would 后的动作彼此呼应。':'先辨认现实条件，再切换到想象。';flag=k?'would':'now';
      }
      const art=base()+tap(0,1-k,left)+routeArrow(flag,flag==='?'?coral:jade)+tap(1,1-z,right)+fit(182,146,title,322)+tabs(1,z,mode);
      return [art,line,hint];
    });
  }
  const clocks=(x,y,h)=>d(x,y,33,paper,ink,2)+r(12,j=>d(...polar(x,y,27,90-30*j),1.7,jade))+l(x,y,x,y-21,blue,2)+l(x,y,...polar(x,y,19,90-30*h),coral,4);
  const tags=[
    [89,'先看时间再回答','The club starts at two','does it','doesn’t it','starts 是一般现在时，主语用 it。'],
    [91,'确认是谁在做什么','The girls are reading','aren’t they','aren’t we','the girls 对应用 they，保留 are 并改变肯否。'],
    [95,'找回过去的动作','He played yesterday','doesn’t he','didn’t he','played 是过去式，用 did。'],
    [96,'古桥的被动语态','The bridge was built in 1900','wasn’t it','didn’t it','was built 保留 was。日期是假设的资料卡。'],
    [97,'否定意义藏在哪里','He never misses a show','doesn’t he','does he','never 已含否定意义，问尾用肯定式。']
  ];
  for(const [i,label,main,A,B,why] of tags){
    const tagword=i===91||i===96?0:1,correct=[A,B][tagword];
    phrase(i,label,'先看记录是否支持前半句，再尝试两个问尾。听到的是完整的规范示例。',
      [C('查记录',['记录甲','记录乙']),C('试接问尾',[A,B],1-tagword)],(k,j,show)=>{
        let clue='',reply='',art=base();
        if(i===89){
          art+=clocks(62,60,2+k);clue=k?'3 pm':'2 pm';reply=k?'No, it starts at three.':'Yes, it does.';
        }else if(i===91){
          art+=person(36,89,plum,1.2)+person(93,89,jade,1.2)+(k?ball(66,85,orange):book(31,78,blue)+book(98,78,blue));
          clue=k?'Playing':'Reading';reply=k?'No, they are playing.':'Yes, they are.';
        }else if(i===95){
          art+=b(15,29,104,65,paper)+b(15,29,104,18,blue)+fit(67,79,k?'REST':'GAME',88);clue='Yesterday';reply=k?'No, he rested.':'Yes, he did.';
        }else if(i===96){
          art+=b(10,75,114,18,sky)+stroke('M12 82Q64 4 122 82',ochre,9)+l(11,38,123,38,ink,5)+r(5,m=>l(22+22*m,38,22+22*m,42+1.8*(m-2)**2*3,ochre,2));
          clue=k?'1910':'1900';reply=k?'No, it was built in 1910.':'Yes, it was.';
        }else{
          art+=r(6,j=>b(12+j%3*37,25+Math.floor(j/3)*38,30,30,k&&j===3?coral:jade)+t(27+j%3*37,46+Math.floor(j/3)*38,k&&j===3?'×':'✓',paper,17));
          clue=k?'Missed one':'Every show';reply=k?'Yes, he does. He missed one.':'No, he never does.';
        }
        const tail=[A,B][j]+'?';
        art+=tag(66,121,clue,115)+card(138,14,210,127)+fit(243,43,main+',',198,night)+
          tag(243,79,tail,173,show?j===tagword?mint:pink:sand)+fit(243,118,show?reply:'Check the record',193)+tabs(1,j,[A+'?',B+'?'],8,172);
        return [art,main+', '+correct+' '+reply,(j===tagword?'问尾相符。':'试着换一个问尾。')+why+' 根据记录回答 '+reply];
      });
  }
  for(const i of [90,92,93,94]){
    const j=[90,92,93,94].indexOf(i);
    const words=[['apples','pears'],['reading','running'],['tea','juice'],['drawing','swimming']][j];
    phrase(i,['水果的选择','两项活动的顺序','名词并列','两个动名词'][j],'点图选出更喜欢的一项。再交换两张图的位置，看句子中哪一项仍然在前面。',
      [C('更喜欢',words),C('位置',['原位','换位'])],(k,z)=>{
        const picture=(v,x)=>at(x,77,[
          v?d(0,-11,16,mint)+d(0,10,22,'#98ac48')+at(0,-11,leaf):at(0,0,apple(0,0),1.45),
          v?person(0,30,orange,1.45)+stroke('M-41 4H-19M-34 16H-16',blue):at(0,0,book(0,0,blue),1.45),
          drink(0,0,v?orange:ochre,+!v),
          v?b(-47,1,94,22,sky)+d(-22,-2,10,ochre)+stroke('M-9 9L9 -15L24 3',blue,6):b(-29,-25,58,50,paper,3,grey)+stroke('M-19 14L0 -15L19 14Z',orange,3)+l(8,6,32,-21,night,4)
        ][j]);
        const art=base()+r(2,m=>{
          const v=(m+z)%2,x=90+m*180;
          return tap(0,v,b(x-80,8,160,136,k===v?sand:paper,10)+fit(x,28,k===v?'1  ★':'2',100,k===v?ochre:grey)+picture(v,x)+fit(x,133,words[v],143));
        })+tabs(1,z,['原位','交换图画'],8,173);
        return [art,'I prefer '+words[k]+' to '+words[1-k]+'.','更喜欢的 '+words[k]+' 跟在 prefer 后。to 后接 '+words[1-k]+'。两端都是'+(j%2?'动名词。':'名词。')];
      });
  }
  phrase(98,'走到地标再转向','从南向北走到树旁。按更新的提示转弯，再检查入口是否在街道这一侧。',
    [C('路线',['原路线','新路线']),R('步数',0,5,2)],(k,s)=>{
      const x=180+(k?1:-1)*Math.max(0,s-2)*44,y=147-Math.min(s,2)*34;
      const art=base(mint)+l(180,150,180,79,paper,24)+l(26,79,330,79,paper,24)+
        tree(209,60,1.2)+at(48,36,hut(0,0,coral,''),.76)+at(312,36,hut(0,0,sea,''),.76)+
        tag(52,120,'Hall',88)+tag(308,120,'Library',89)+stroke('M180 147V'+y+'H'+x,teal,6)+d(x,y,9,gold,ink,2)+
        tag(112,31,'N ↑',62,night,paper)+rule(27,180,306,s,0,5,1);
      return [art,'At the tree, turn '+(k?'right to reach the library.':'left to reach the hall.'),'朝北行走时，'+(k?'右转朝东，图书馆在东端。':'左转朝西，礼堂在西端。')+(s===5?'已经到达入口前。':'继续移动到第五步。')];
    });
  phrase(100,'把比赛与成绩对齐','点场次和选手，先核对比赛项目，再比较用时。短跑成绩用时越短越好。',
    [C('场次',['上午','下午']),C('选手',['Kai','Sam'])],(k,j)=>{
      const names=['Kai','Sam'],times=k?[34,32]:[15,16];
      const art=base()+clocks(55,63,k?2:9)+tag(55,122,k?'2 pm':'9 am',87)+
        r(2,m=>tap(1,m,b(105,20+m*65,246,54,j===m?sand:paper)+fit(134,52+m*65,names[m],49)+
          b(165,37+m*65,times[m]*3.6,19,teal)+fit(319,52+m*65,times[m]+' s',55)))+tabs(0,k,['100 m','200 m']);
      return [art,names[j]+' ran the '+(k?200:100)+' metres in '+times[j]+' seconds.','看同一场比赛。'+names[+k]+' 快了 '+Math.abs(times[0]-times[1])+' 秒。'];
    });
  return labs;
})();
