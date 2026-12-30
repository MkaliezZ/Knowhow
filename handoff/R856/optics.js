// Ray diagrams use a deliberately small field of view. Solid paths represent
// propagation and dotted paths locate an apparent source. Lengths in cm.
const opticLabs=(()=>{
  const {labs,lab,choose:C,range:R,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,ivory,paper,
    rect:b,dot:d,line:l,path:p,txt:t,place:at,repeat:r,tap,drag,grip,chip,tree,person,card}=projectLabKit('optics');
  const pi=Math.PI,rad=x=>x*pi/180,sin=x=>Math.sin(rad(x)),cos=x=>Math.cos(rad(x)),tan=x=>Math.tan(rad(x));
  const atan=(y,x)=>Math.atan2(y,x)*180/pi,asin=x=>Math.asin(x)*180/pi;
  const round=(x,digits=1)=>+x.toFixed(digits),cap=(x,a,z)=>Math.min(z,Math.max(a,x));
  const faint='#b4d6d0',rose='#ec9d81',sea='#c2e8f4';
  const base=()=>b(0,0,360,200,'#f3f8f5',0)+r(18,j=>l(10+j*20,0,10+j*20,170,'#e6efeb',.9))+r(9,i=>l(0,i*20,360,i*20,'#e6efeb',.9));
  const text=(x,y,msg,color=ink,size=13,width=144)=>{
    const units=Array.from(msg).reduce((m,c)=>m+(/[^\x00-\x7F]/.test(c)?1:.62),0);
    return t(x,y,msg,color,Math.min(size,width/Math.max(1,units)));
  };
  const ribbon=(msg,color=ink)=>b(0,170,360,30,color,0)+text(180,190,msg,paper,14,342);
  const label=(x,y,msg,bg=jade,w=84)=>b(x-w/2,y-11,w,22,bg,11)+text(x,y+4,msg,paper,13,w-9);
  const eye=(x,y,a=0)=>at(x,y,p('M-14 0Q0-14 14 0Q0 14-14 0',paper,ink,1.5)+d(0,0,6,blue)+d(0,0,3,ink)+d(-2,-2,1.6,paper),1,a);
  const ray=(x,y,u,v,color=ochre,w=2.2,along=.58)=>{
    const m=x+(u-x)*along,n=y+(v-y)*along;
    return l(x,y,u,v,color,w)+(Math.hypot(x-u,y-v)>14?at(m,n,p('M-5-4L5 0-5 4-3 0Z',color),1,atan(v-y,u-x)):'');
  };
  const tick=(x,y,dx,dy,msg,s=ink)=>l(x,y,x+dx,y+dy,s,1.2)+text(x+dx,y+dy+(dy<0?-4:12),msg,s,12);
  const section=(i,on,list,y=18)=>list.map((item,k)=>{
    const w=344/list.length,x=8+(k+.5)*w;
    return tap(i,k,b(x-w/2+2,y-13,w-4,26,on===k?jade:paper,7,faint)+text(x,y+5,item,on===k?paper:ink,14,w-10));
  }).join('');
  const group=(source,ids,model,prompt,controls,explain,draw)=>{
    for(const ref of ids){
      const [n,...custom]=Array.isArray(ref)?ref:[ref];
      const [id,title]=source[n];
      if(Object.hasOwn(labs,id))throw Error('Duplicate optics '+id);
      const message=typeof prompt==='function'?prompt(n):prompt;
      const fields=controls.map((row,j)=>custom[j]===undefined?row:{...row,start:custom[j]});
      lab(id,title,'optics-'+model,message,fields,explain,(values,show)=>draw(values,show,n));
    }
  };
  const lens=[
    ["physics.convex-lens-image", "按物距判断凸透镜成像性质"], // 0
    ["physics.select-a-lens-application-by-whether-it-needs-a-small-screen-image-a-large-screen-image-or-a-visible-virtual-image", "根据成像目标选择照相、投影与放大的透镜用法"], // 1
    ["physics.align-object-lens-and-screen-centres-before-reading-image-position", "用三个中心的高度记录排查像偏离光屏的问题"], // 2
    ["physics.align-source-lens-and-screen-centers-before-interpreting-a-missing-image", "先校准物、镜、屏的中心高度，再诊断找不到像"], // 3
    ["physics.assign-the-objective-and-eyepiece-roles-in-a-two-lens-telescope-and-align-a-safe-distant-target", "在双凸透镜望远镜中区分先成像的物镜与观察用目镜"], // 4
    ["physics.bound-focal-length-from-image-scale-and-bench-distances", "用缩小实像的物距和像距共同限制焦距"], // 5
    ["physics.classify-lens-profiles-by-central-and-edge-thickness", "用中心与边缘的厚度比较辨认透镜截面"], // 6
    ["physics.compare-equal-object-distances-on-two-lenses-in-units-of-their-own-focal-lengths", "用各自焦距比较相同物距落在什么成像区间"], // 7
    ["physics.compare-equal-object-steps-with-unequal-increments-in-real-image-distance", "用等时间记录检验匀速移动的物体是否对应匀速移动的实像"], // 8
    ["physics.convert-signed-optical-power-and-focal-length-in-metres", "由带符号的焦距、焦度和度数核查薄透镜标注"], // 9
    ["physics.distinguish-a-physical-focus-from-a-backward-extension-focus-in-a-lens-diagram", "从实线与虚线分清透镜焦点的两种证据"], // 10
    ["physics.estimate-convex-lens-focal-length-by-finding-the-smallest-sharp-spot-from-a-distant-source", "用近似平行的照明与最小清楚光斑估算凸透镜焦距"], // 11
    ["physics.hold-the-screen-fixed-and-vary-lens-convergence-to-refocus-near-objects", "固定接收屏时用透镜会聚能力变化解释远近调焦"], // 12
    ["physics.infer-camera-distance-changes-from-constant-focal-length-framing", "在同焦距、同画幅的两张照片中用取景差别判断远近"], // 13
    ["physics.infer-the-effect-of-an-added-lens-from-the-screen-shift-at-restored-focus", "由重新清晰时光屏的移动方向推断附加透镜的作用"], // 14
    ["physics.jiaoke8-upper-accommodation", "固定接收面时比较远近调焦方式"], // 15
    ["physics.jiaoke8-upper-bench", "根据光具座位置记录物距和像距"], // 16
    ["physics.jiaoke8-upper-converge", "用平行光线间距的变化判断透镜作用"], // 17
    ["physics.jiaoke8-upper-focus-change", "从远景转拍近景时判断接收面移动方向"], // 18
    ["physics.jiaoke8-upper-instrument", "依据实像的放缩区分照相与投影"], // 19
    ["physics.jiaoke8-upper-lens-variable", "从放大镜下不同朝向的像提出猜想"], // 20
    ["physics.jiaoke8-upper-profile", "用中央与边缘的厚度差识别透镜"], // 21
    ["physics.jiaoke8-upper-retina", "把照相机的接收面与眼球结构对应"], // 22
    ["physics.jiaoke8-upper-variable-focus", "用焦距变化说明模型相机如何实现重新成像"], // 23
    ["physics.magnifier-range-record", "用近物和远物的对照记录描述放大镜所成的像"], // 24
    ["physics.map-the-aperture-imaging-and-screen-roles-between-camera-and-eye-models", "把相机和眼球模型中的通光口、成像部件与接收面配对"], // 25
    ["physics.measure-object-and-image-coordinate-differences-from-the-same-lens-origin", "用同一透镜坐标算物距和像距并填记录表"], // 26
    ["physics.predict-how-sharp-real-image-position-and-size-change-as-an-object-moves-toward-the-focus-from-outside", "根据物体向焦点靠近时像距和大小的变化调节光屏"], // 27
    ["physics.predict-which-parts-of-a-focused-image-survive-a-partial-lens-cover", "遮住凸透镜的一部分时判断实像的完整性与亮度"], // 28
    ["physics.recover-incident-rays-from-lens-output-and-focal-markers", "根据已给出射线和焦点反推入射线"], // 29
    ["physics.screen-separation-adjust", "把简易照相机的镜筒伸缩对应到镜头与屏的间距"], // 30
    ["physics.separate-object-distance-and-object-height-when-testing-plane-mirror-image-size", "用两组分开的成像记录隔离物距和物高"], // 31
    ["physics.separate-optical-zoom-from-enlarging-a-digital-crop", "根据镜片和取景记录区分光学变焦与数码放大"], // 32
    ["physics.sk8u-cup-comparison", "比较透过水杯观察同一物体的两次记录"], // 33
    ["physics.sk8u-far-field", "把焦距作为长度单位判断物距所在区间"], // 34
    ["physics.sk8u-fixed-retina", "用眼球模型对应透镜和接收像的屏"], // 35
    ["physics.sk8u-index-focus", "从中英文索引区分焦点和焦距"], // 36
    ["physics.sk8u-lens-sign", "在光路示意图中核对两类镜片的符号"], // 37
    ["physics.sk8u-mirror-record", "在方格记录中配对物距与像距"], // 38
    ["physics.sk8u-rail-variables", "以同一透镜刻度为基准区分物距与像距"], // 39
    ["physics.sk8u-ray-bundle", "从光束间距辨别会聚和发散"], // 40
    ["physics.sk8u-section-thickness", "统一单位后按中间与边缘的厚薄识别透镜"], // 41
    ["physics.technology-observation-cycle", "辨认物理规律推动技术与新工具促进研究的两种联系"], // 42
    ["physics.telescope-adjustment-window", "按清晰成像所需间距检查镜筒可调范围"], // 43
    ["physics.trace-a-camera-sensor-image-separately-from-the-screen-display-signal", "区分相机感光面上的像和显示屏呈现的信号"], // 44
    ["physics.trace-a-ray-through-the-optical-center-of-a-thin-lens", "用薄透镜光心的位置判断能否直接延长入射光线"], // 45
    ["physics.treat-a-single-blurred-spot-as-ambiguous-on-a-focal-position-diagram", "看到一个偏大的光斑时保留焦点在两侧的可能"], // 46
    ["physics.use-the-outgoing-directions-of-the-same-parallel-beam-to-identify-converging-and-diverging-lenses", "用同一束平行光的出射方向辨认会聚和发散透镜"], // 47
    ["physics.use-two-outgoing-rays-to-justify-the-focal-plane-boundary-case", "用两条出射光线解释物在焦点时为何没有有限屏像"], // 48
    ["physics.virtual-ray-extension", "用实际光线和反向延长线的交点区分实像虚像"], // 49
    ["physics.r835.017", "遮住凸透镜的一部分与实像完整性"], // 50
    ["physics.r835.018", "放大镜的物距与正立虚像"], // 51
  ];
  const water=[
    ["physics.refraction-air-water", "判断空气与水交界的折射偏折"], // 0
    ["physics.check-apparent-depth-by-tracing-refracted-rays-back-to-a-shallower-virtual-position", "追踪水中光线出水后的反向延长线解释视深变浅"], // 1
    ["physics.trace-light-guidance-and-loss-in-a-fiber-link", "沿光纤的输入、反射与输出解释光信号传输"], // 2
    ["physics.distinguish-revealing-a-coin-by-lifting-the-eye-from-refraction-at-a-water-surface", "区分抬高视线和折射造成的两种硬币可见"], // 3
    ["physics.distinguish-surface-reflection-from-refraction-of-submerged-object-in-one-view", "将同一幅水景里的倒影和水下物体分别追到入眼光线"], // 4
    ["physics.distinguish-two-branch-ray-records-at-one-boundary-from-two-light-sources", "用同一次界面图的两条出射支路辨认反射与折射"], // 5
    ["physics.jiaoke8-upper-bend", "从法线两侧比较入射角与折射角"], // 6
    ["physics.jiaoke8-upper-boundary", "在空气和水的交界处分辨折射光线"], // 7
    ["physics.jiaoke8-upper-depth", "由水中物体的视深与实际深度区分像和物"], // 8
    ["physics.jiaoke8-upper-telescope", "按光线先后辨认折射式望远镜两端的镜片"], // 9
    ["physics.label-the-two-outgoing-branches-from-a-single-interface-event", "给同一交点处的反射和折射两条出射线分栏"], // 10
    ["physics.predict-a-bottom-spot-shift-from-the-replaced-air-column", "用水面升高后改变的那段光路判断光斑移向"], // 11
    ["physics.reverse-a-refracted-ray-and-test-direction-with-the-new-incidence-medium", "反向换光源后沿原折射路径复查对应的入射线"], // 12
    ["physics.separate-a-multiple-sunlight-path-explanation-from-counting-light-sources", "用传播路径解释幻日图的多个亮区"], // 13
    ["physics.separate-an-increasing-refraction-angle-from-a-proportional-rule", "从成对折射角记录区分同向变化和成正比"], // 14
    ["physics.sk8u-surface-bend", "比较垂直入水和斜入水的光路"], // 15
    ["physics.trace-two-viewing-routes-for-one-point-on-a-submerged-object", "为水中同一点的两个像分别追踪出水路径"], // 16
    ["physics.use-ray-direction-records-to-distinguish-graded-and-uniform-media", "根据介质均匀条件区分内部弯曲与边界折射"], // 17
    ["physics.use-the-interior-ray-as-the-incident-ray-at-the-second-face", "把玻璃内的光线当成第二界面的入射线"], // 18
    ["physics.r835.015", "水面倒影与水下物体的像"], // 19
    ["physics.suke9-lower-guide", "从弯曲光纤示意图辨认光的路径"], // 20
    ["physics.use-a-water-jet-analogy-without-confusing-it-with-a-solid-fiber", "从水流导光的演示辨认光纤类比的限度"], // 21
  ];
  const reflection=[
    ["physics.predict-output-motion-from-a-rotated-plane-mirror-with-a-fixed-incident-ray", "固定入射方向时用转动的法线判断反射光朝哪里偏"], // 0
    ["physics.jiaoke8-upper-diffuse", "从多个观察位置理解粗糙表面的反射"], // 1
    ["physics.jiaoke8-upper-idiom", "依据光的去向区分遮挡形成的影与镜中像"], // 2
    ["physics.jiaoke8-upper-normal", "区分镜面夹角和相对法线的入射角"], // 3
    ["physics.jiaoke8-upper-ray-map", "为常见光景选择合适的研究方向"], // 4
    ["physics.jiaoke8-upper-reverse", "从反向观察判断反射路径能否重走"], // 5
    ["physics.light-reflection-angle", "用法线确定反射方向"], // 6
    ["physics.plane-mirror-diffuse-reflection", "用表面方向变化说明漫反射"], // 7
    ["physics.recompute-the-incidence-angle-from-the-local-normal-on-a-turned-interface", "界面斜放时用入射点法线重读角度"], // 8
    ["physics.reverse-a-single-reflection-path-without-moving-the-mirror-or-normal", "保持镜面与法线不动，交换反射路径的起止"], // 9
    ["physics.sk8u-divider-path", "用反向折线路径检验能否隔板相见"], // 10
    ["physics.sk8u-reference-normal", "在反射示意图上找出法线的正确位置"], // 11
    ["physics.sk8u-reflection-pair", "按入射角和反射角两栏核验成对记录"], // 12
    ["physics.sk8u-reflective-building", "联系观察位置解释玻璃外墙的亮斑"], // 13
    ["physics.sk8u-rough-paper", "用纸面局部方向解释不同位置都能看见它"], // 14
    ["physics.sk8u-virtual-trace", "区别反射光线与镜后虚线的含义"], // 15
    ["physics.test-coplanarity-in-a-reflection-experiment-by-folding-one-half-of-the-observation-screen", "沿法线折动观察屏，检验入射光与反射光是否共面"], // 16
    ["physics.trace-two-perpendicular-mirror-reflections-and-keep-return-direction-distinct-from-ray-position", "逐次作法线解释尾灯把光送回入射方向一侧"], // 17
    ["physics.validate-same-trial-reflection-angle-pairs-with-a-declared-tolerance", "逐次配对角度，并按误差限核对反射记录"], // 18
    ["physics.verify-whether-a-board-glare-zone-moves-with-the-viewpoint", "用座位与亮斑的对应证据判断黑板反光"], // 19
    ["physics.test-coplanarity-in-a-reflection-experiment-by-folding-one-half-of-the-observation-screen@physics/moe-physics-2025/111", "沿法线折动观察屏，检验入射光与反射光是否共面"], // 20
    ["physics.r835.014", "平面镜转角与反射光线的偏转"], // 21
  ];
  const mirror=[
    ["physics.mirror-virtual-image", "用对称关系确定平面镜像"], // 0
    ["physics.test-which-parts-of-an-image-are-visible-through-a-finite-plane-mirror-with-a-line-of-sight", "用眼到像的视线是否穿过有限镜面判断能否看到"], // 1
    ["physics.distinguish-repeated-mirror-images-from-multiple-independent-light-sources", "把相对反射面产生的多重像与光源数量分开"], // 2
    ["physics.jiaoke8-upper-locate", "用等大替代物寻找平面镜中像的位置"], // 3
    ["physics.jiaoke8-upper-mirror-distance", "用物像等距关系求物与像之间的间隔"], // 4
    ["physics.jiaoke8-upper-mirrors", "解释两面相对镜子中的长廊效果"], // 5
    ["physics.jiaoke8-upper-virtual", "读反向延长线确定虚像而不误画光路"], // 6
    ["physics.locate-a-plane-mirror-image-experimentally-with-a-matching-object-behind-clear-glass", "用透明玻璃与等大替代物定位平面镜的像"], // 7
    ["physics.separate-image-formation-by-a-projector-lens-from-redirection-by-a-plane-mirror", "区分投影仪镜头的成像与平面镜的转向作用"], // 8
    ["physics.set-a-plane-mirror-orientation-from-the-incident-and-required-outgoing-rays", "由已知来光和要求的出光方向反求平面镜朝向"], // 9
    ["physics.sk8u-lake-image", "把平静水面当作对称轴定位树的倒影"], // 10
    ["physics.sk8u-lit-face", "从镜中看清面部所需的光路"], // 11
    ["physics.sk8u-mirror-endpoints", "用端点的垂直平分关系补画镜像"], // 12
    ["physics.sk8u-mirror-motion", "比较人靠近平面镜前后的像距变化"], // 13
    ["physics.sk8u-skyline", "以水岸线核对楼群和倒影的对应关系"], // 14
    ["physics.r835.016", "平面镜移动时像的位置"], // 15
  ];
  const shadow=[
    ["physics.light-ray-occlusion", "用光的直线传播解释影子"], // 0
    ["physics.separate-total-partial-and-annular-eclipse-zones-by-which-light-rays-are-blocked", "按遮挡范围判读日全食、偏食和环食示意"], // 1
    ["physics.jiaoke8-upper-pinhole", "沿穿过针孔的光线判断成像方向"], // 2
    ["physics.bound-the-visible-field-through-an-opening-from-a-fixed-eye-point", "用眼点与开口两沿限定能看见的范围"], // 3
    ["physics.check-the-one-changing-condition-before-attributing-a-shadow-length-difference", "对照影长记录时找出唯一变化的条件"], // 4
    ["physics.jiaoke8-upper-ray-line", "用同种均匀介质中的直线路径解释遮挡"], // 5
    ["physics.locate-a-shared-point-light-source-by-extending-two-shadow-boundaries", "把两条影端边线回推到共同的点光源"], // 6
    ["physics.pinhole-map-ray-endpoints-to-the-limited-receiving-screen", "从小孔光路判断有限屏面接到像的哪一部分"], // 7
    ["physics.sk8u-curved-light", "用介质的均匀条件审读弯曲光路图"], // 8
    ["physics.sk8u-eclipse-order", "按三个天体的遮挡顺序区分日食和月食"], // 9
    ["physics.sk8u-hand-shadow", "从手影轮廓辨认挡光范围"], // 10
    ["physics.sk8u-light-branches", "按光的行进方式整理现象与原理"], // 11
    ["physics.sk8u-model-ray", "读带箭头的直线判断平行光与点光源"], // 12
    ["physics.sk8u-mohist-image", "从古代小孔成像图追踪上端与下端"], // 13
    ["physics.sk8u-shadow-minimum", "按相等时间间隔找出记录中的最短杆影"], // 14
    ["physics.sk8u-shadow-model", "从影子轮廓提取光线模型的证据"], // 15
    ["physics.sk8u-shadow-question", "辨认路灯下影长问题里的比较条件"], // 16
    ["physics.straight-light-medium", "说清用直线表示光路所需的介质条件"], // 17
  ];
  // Gaussian thin lens. Rays and image have the same scale on both axes.
  const glass=(x,y,convex=true,height=56)=>at(x,y,p(convex?
    'M0-56Q-27 0 0 56Q27 0 0-56Z':
    'M-14-56H14Q-3 0 14 56H-14Q3 0-14-56Z','#83d1e78a',blue,1.4)+
    p(convex?'M-2-44Q-14-6-9 18':'M-9-48Q-3-20-5 0','none',paper,2),height/56);
  const arrow=(x,y,h,c=jade)=>l(x,y,x,y-h,c,3)+
    at(x,y-h,p('M0 0L-5 9H5Z',c),Math.min(1,Math.abs(h)/11),h>0?0:180);
  const fRange=()=>R('焦距',4,8,6,'cm'),uRange=()=>R('物距',2,30,18,'cm');
  const mapTip={
    0:'把物距调到两倍焦距、焦点和焦点以内，核对倒正与大小。',
    1:'把物距从远调到近，找出适合拍照、投影和放大观察的三个区间。',
    5:'先得到缩小实像，对照像距、物距与焦距，看看 f 在哪两个刻度之间。',
    7:'固定物距，换三种焦距。为什么同一位置有时得到放大像，有时得到缩小像？',
    8:'令物距每次减少 1 cm，尤其比较 12 到 11 和 8 到 7 时像距的变化。',
    19:'保持焦距不变，缩小实像和放大实像之间的分界点在哪里？',
    20:'切换到焦点以内，再移出两倍焦距，比较橙色箭头的方向。',
    24:'从近处移向远处，比较放大镜与屏上成像时的物距和箭头方向。',
    27:'从两倍焦距的地方让物体靠近焦点，像在哪里？为了接到它，屏要向哪里移？',
    34:'把焦距当一份，切换物距。找出物距为一份和两份时的特殊结果。',
    45:'追踪从物顶穿过光心 O 的一条光线。通过光心的光线怎样传播？',
    48:'把物距调到与焦距相等，找一找两条出射光线在哪里相交。',
    49:'点选两种线条，比较真实光线和反向延长线的交点各在哪里。',
    51:'把物体移进一倍焦距以内，追踪虚线的交会位置。'
  };
  group(lens,[0,[1,9],[5,21],[7,11],[8,8],[19,9],[20,4],[24,3],[27,12],[34,12],[45,14],[48,6],[49,4],[51,5]],
    'image',i=>mapTip[i]+' 横拖绿色物箭头或调滑块，图会等比缩放。',[
      uRange(),fRange(),R('物高',1,3,2,'cm'),C('追踪',['两条光线','过光心','平行入射'])
    ],'用交点检验',([u,f,h,which],show,id)=>{
      const focus=u===f,v=focus?0:f*u/(u-f),m=focus?0:-v/u,real=u>f;
      const max=Math.max(2*f,u,Math.abs(v||0)),scale=Math.min(155/max,60/Math.max(h,Math.abs(h*m)));
      const x=180,y=93,a=x-u*scale,top=y-h*scale,xi=x+v*scale,yi=y-h*m*scale;
      const end=(sx,sy,slope)=>{const dx=Math.min(348-sx,(slope>0?155-sy:sy-32)/Math.abs(slope));return [sx+dx,sy+dx*slope]};
      const orient=focus?'出射光线平行，有限远处无清晰像':(real?'倒立':'正立')+(u===2*f?'等大':Math.abs(m)>1?'放大':'缩小')+(real?'实像':'虚像');
      const vLabel=focus?'无有限像距':(real?'像距 ':'虚像在镜前 ')+round(Math.abs(v))+' cm';
      let art=base()+l(6,y,354,y,ink,1.3)+glass(x,y,true,61)+text(180,22,'凸透镜',blue,14)+
        label(55,17,'物距 '+u+' cm',jade,96)+label(291,17,vLabel,blue,130)+text(181,y+18,'O',blue,13);
      for(const k of [-2,-1,1,2]){
        const s=x+f*k*scale;
        art+=d(s,y,2.8,ink)+text(s,y+(k<0?17:-7),Math.abs(k)===1?'F':'2F',ink,11);
      }
      const send=(offset,slope,color)=>{
        const [xe,ye]=end(x,offset,slope);
        return ray(a,top,x,offset,color)+ray(x,offset,xe,ye,color)+
          (!focus&&!real?l(x,offset,xi,yi,color,1.7,'4 4'):'');
      };
      if(which!==2)art+=send(y,h/u,blue);
      if(which!==1)art+=send(top,h/f,ochre);
      if(!focus)art+=arrow(xi,y,y-yi,coral)+d(xi,yi,3,coral);
      art+=drag(0,arrow(a,y,y-top,jade)+d(a,top,3,jade)+b(a-12,top-9,24,y-top+21,'transparent'),-9)+ribbon(orient+' · 物距为 '+round(u/f,2)+' 倍焦距');
      const detail=id===5&&u>2*f?'缩小实像时，像距在一倍和两倍焦距之间，物距超过两倍焦距。':
        id===8&&u>f+1?'再近 1 cm，像距会增加约 '+round(f*(u-1)/(u-1-f)-v,2)+' cm。物距每步相同，像距的变化量仍会改变。':
        id===45?'在薄透镜近轴模型中，穿过光心的蓝线方向不变。':
        focus?'物点发出的光经过透镜后平行射出，无法用有限距离的屏接到清晰像。':
        !real?'向左反向延长两条出射线，交点位于物体同侧。放大镜这样使用，虚像不能投到屏上。':
        (u===2*f?'物距等于两倍焦距，物像大小相等。':u>2*f?'物距大于两倍焦距，适合类似照相机的用途。':'物体在一倍与两倍焦距之间，适合投影。')+' 两条出射线实际相交。';
      return [art,'绿色为物，橙红为像。'+orient+'，'+vLabel+(focus?'。':'，像高约 '+round(Math.abs(h*m),2)+' cm。'),
        detail+' 采用理想薄透镜模型。'];
    });

  group(lens,[6,[9,1,3],[10,1],[17,0,3],[21,1,2],[29,0,1,1],[36,0,2],[37,1,5],[40,0,4],[41,1,1],[47,1,4]],'parallel',
    i=>i===29?'先看出射线指向哪里，再补出入射线。经过焦点或看似从焦点发出的光线，入射时是什么方向？':
      '比较镜片中央与边缘的厚度，沿箭头查平行光经过镜片后的间距。镜片轮廓仅区分类型。',[
      C('镜片',['凸透镜','凹透镜']),R('焦距绝对值',1,6,2,'dm'),C('显示',['完整','只看出射'])
    ],'核对焦点和焦距',([negative,k,output],show,id)=>{
      const sign=negative?-1:1,f=sign*k/10,F=180+sign*98;
      const D=1/f,legend=negative?'中间薄 · 发散':'中间厚 · 会聚';
      const xEnd=negative?292:338;
      let art=base()+section(0,negative,['凸 · converging','凹 · diverging'])+glass(180,97,!negative,61)+l(9,97,350,97,ink,1);
      for(const h of [-26,-13,13,26]){
        const y=97+h,yEnd=y-(xEnd-180)*h*sign/98;
        art+=(!output||show?ray(17,y,180,y,blue,1.75):'')+ray(180,y,xEnd,yEnd,ochre,1.85)+
          (negative?l(180,y,F,97,coral,1.4,'5 4'):'');
      }
      art+=d(F,97,4,coral)+text(F,83,'F',coral,14)+l(180,148,F,148,teal)+
        text((180+F)/2,165,'| f | = '+k*10+' cm',ink,12)+ribbon(legend+'　f = '+(f>0?'+':'')+f+' m');
      const description=id===9?'以米为单位，焦度为 1/f，即 '+round(D,2)+' D。按常用度数表示约为 '+Math.round(D*100)+' 度，保留正负号。':
        id===41?'换算长度单位后再比较厚薄，1 cm 等于 10 mm。':
        id===36?'焦点 focus 是 F 这个点，焦距 focal length 是光心到焦点的距离。':
        id===37?'光路图中符号可用箭头表示。凸透镜两端箭头向外，凹透镜两端向内。':
        negative?'虚线是反向延长线，光没有沿它走到 F。':'光束先收拢，在焦点后张开。判断会聚作用要比较经过镜片时的方向变化。';
      return [art,legend+'。'+(negative?'出射线反向延长到左侧虚焦点。':'出射光实际通过右侧焦点。')+' 图以焦距为一份。',description];
    });

  group(lens,[2,[3,2,1,1]],'align','点选物、镜、屏分别调高。经过物体中心和光心的直线到屏上时，能落在屏中央吗？',[
    R('物中心',-2,2,1,'格'),R('镜中心',-2,2,0,'格'),R('屏中心',-2,2,0,'格')
  ],'找准三个中心',([o,m,s])=>{
    const obj=84-12*o,L=84-12*m,S=84-12*s;
    const impact=2*L-obj,diff=Math.round((S-impact)/12);
    const state=!diff?'落在屏中央':Math.abs(diff)>2?'中心落在屏外':'偏'+(diff>0?'高':'低')+Math.abs(diff)+' 格';
    let art=base()+r(9,i=>l(16,36+i*12,344,36+i*12,faint,1,'4 3'))+l(56,145,310,145,ink,4)+
      r(3,j=>l(56+j*127,145,56+j*127,[obj,L,S][j],ink,2))+
      glass(183,L,true,36)+b(299,S-27,22,54,ivory,3,blue,1.4)+d(56,obj,8,gold,ochre,2);
    const endpoint=cap(impact,24,148);
    const stop=Math.abs(impact-endpoint)<1?310:183+127*(endpoint-L)/(impact-L);
    art+=ray(56,obj,183,L,coral)+ray(183,L,stop,endpoint,coral)+d(183,L,4,ink)+d(310,S,4,blue)+d(stop,endpoint,5,coral)+
      r(3,j=>text(56+j*127,17,['物','镜','屏'][j]))+ribbon('等距示例 · '+state);
    return [art,'物与屏分别到透镜的水平距离相同，预测光束中心'+state+'。',o===m&&m===s?'三个中心已等高。还需考虑物距和接收屏的距离。':
      '把三个中心调到同一高度，减少偏离主轴造成的干扰。'+(!diff?'斜线也可穿过三个点，只看居中还不够。':'先把物中心与光心调平，再调屏。')];
  });

  group(lens,[[16,21,7],[26,19,11],[39,16,10]],'rail','光具座上三点的刻度不是三段距离。移动镜片，分别看左右两段标尺。',[
    R('透镜刻度',13,27,20,'cm'),R('物体刻度',1,12,6,'cm'),R('光屏刻度',28,39,33,'cm')
  ],'核对记录',([x,a,s])=>{
    const X=n=>20+8*n;
    const art=base()+b(16,107,328,38,ivory,2,ochre)+r(41,i=>l(X(i),108,X(i),i%5?115:125,ochre,1.2)+(i%5?'':text(X(i),140,''+i)))+
      glass(X(x),72,true,34)+arrow(X(a),103,48)+b(X(s)-3,39,6,66,blue)+
      l(X(a),32,X(x),32,jade)+l(X(x),32,X(s),32,coral)+d(X(x),32,3,ink)+
      label(83,16,'物距 '+(x-a)+' cm',jade,112)+label(273,16,'镜到屏 '+(s-x)+' cm',coral,136)+
      grip(X(x),156,0,8)+ribbon('物 '+a+'　·　镜 '+x+'　·　屏 '+s+' cm');
    return [art,'物距 '+(x-a)+' cm，镜到屏 '+(s-x)+' cm。此图只演示读尺。',
      '以同一镜片为界。'+x+' − '+a+' = '+(x-a)+'，'+s+' − '+x+' = '+(s-x)+'。只有确认屏上成清晰像，镜到屏的距离才可记作像距。'];
  });

  group(lens,[[11,10,7],[46,9,7]],'spot','移动接收屏，找光斑最小处。再在焦点两侧各移 2 cm，比较两次光斑直径。',[
    R('镜到屏',2,15,10,'cm'),R('焦距',6,10,8,'cm')
  ],'比较焦点两侧',([x,f],show)=>{
    const X=85+16*x,F=85+16*f,H=28*Math.abs(1-x/f);
    const art=base()+l(10,91,344,91,ink,1)+glass(85,91,true,54)+
      r(5,j=>{
        const h=(j-2)*14,y=91+h;
        return ray(8,y,85,y,blue,1.5)+ray(85,y,X,91+h*(1-x/f),ochre,1.8);
      })+b(X-2,36,5,110,ink,2)+b(X-3,90-H,7,2*H+2,gold,3)+
      (show?d(F,91,4,coral)+text(F,79,'F',coral):'')+
      label(77,17,'平行入射',blue,97)+label(268,17,'光斑 '+round(2*H/16,2)+' cm',ochre,123)+
      grip(X,155,0,16)+ribbon(x===f?'光斑最小 · 理想焦点':'光屏可左右移动');
    return [art,'镜到屏 '+x+' cm，几何光斑直径约 '+round(H/8,2)+' cm。',x===f?'平行光会聚在焦点处。实际有像差及衍射，光斑不一定缩成一个点。':
      '屏在焦点的'+(x<f?'前方':'后方')+'。只知道斑大不能判断方向，试移一小段并与原来比较。'];
  });

  group(lens,[[12,0,8,6,10],[14,2,12,6,12],[15,1,18,6,9],[18,1,30,6,8],[23,0,12,6,12],[30,1,18,6,9],[43,1,10,6,8]],'focus',
    i=>i===14?'附加薄透镜紧贴主镜。切换前后比较像面位置，再移动屏重新接像。':
      '改变物距后，先看接收面落在会聚点的哪一侧。切换调节方式，试着使两条光线在接收面相交。',[
      C('方式',['调焦距','移接收面','加镜片']),R('物距',8,32,12,'cm'),R('主镜焦距',4,7,6,'cm'),R('屏距',6,16,10,'cm'),C('加镜片模式下',['无','会聚','发散'])
    ],'验证清晰条件',([mode,u,f,s,add],show,id)=>{
      const strength=mode===2?[0,1/36,-1/36][add]:0,coef=1/f+strength-1/u;
      const v=coef>0?1/coef:Infinity,S=92+14*s;
      const sharp=Math.abs(1-s*coef)<1e-6;
      const X=92+14*v,inside=v<=18;
      const status=sharp?'清晰':!Number.isFinite(v)?'屏后无实焦点':s<v?'屏在会聚点前':'屏在会聚点后';
      const gap=30*Math.abs(1-s*coef);
      const summary=Number.isFinite(v)?'所需屏距约 '+round(v,2)+' cm':'没有有限距离的实像';
      let art=base()+section(0,mode,['调焦距','移接收面','加镜片'])+l(10,96,344,96,ink,1)+glass(92,96,true,54)+
        (strength?glass(111,96,strength>0,46):'');
      for(const h of [-30,-15,0,15,30]){
        const edge=96+h*(1-s*coef),dy=cap(edge,42,149)-96;
        const endX=edge===96+dy?S:92+(1-dy/h)/coef*14;
        art+=ray(10,96+h*(1-82/14/u),92,96+h,blue,1.5)+ray(92,96+h,endX,96+dy,ochre,1.7);
        if(h!==0&&v>s&&inside)art+=l(S,edge,X,96,coral,1.1,'4 4');
      }
      art+=b(S-3,36,6,117,ink,3)+b(S-4,95-Math.min(53,gap),8,Math.min(106,2*gap)+2,gold,3)+
        (inside?d(X,96,4,coral):'')+grip(S,155,3,14)+ribbon(status+' · '+summary);
      const msg=mode===2?'相贴的薄透镜组合中，会聚镜使总焦度增加，发散镜使总焦度减小。图中分开画便于辨认。':
        mode===0?'把屏距固定，物体移近时需要增强会聚作用，即缩短焦距。':'物距减小时，固定焦距下的实像面远离镜头。'+(v>16||v<6?'所需距离超出此镜筒的 6 至 16 cm 范围。':'所需位置在此镜筒调节范围内，刻度可能只能近似到达。');
      return [art,status+'。'+summary+'。'+(mode!==2?'附加镜仅在「加镜片」模式生效。':''),
        msg+' 比较同一因素时请保持其他参数相同。虚线表示没有屏时的继续传播。'];
    });
  group(lens,[28,[50,2]],'aperture','切换遮挡位置，分别追踪物体顶端和底端发出的光。哪部分光到达同一点？',[
    C('挡片',['移开','遮住上半','遮住下半','完全遮住']),C('追踪',['两个物点','只看顶端','只看底端'])
  ],'检查像的范围',([cover,end],show)=>{
    let art=base()+section(0,cover,['移开','遮住上半','遮住下半','全遮'])+glass(180,98,true,54)+
      l(14,98,342,98,ink,1.1)+arrow(44,121,46)+b(314,46,5,107,ink,2);
    const transmission=cover===3?0:cover?.5:1;
    for(let j=0;j<2;j++){
      if((j===0&&end===2)||(j===1&&end===1))continue;
      const h=23*(2*j-1),color=j?blue:ochre;
      for(const m of [-39,-15,15,39]){
        const blocked=cover===3||cover===1&&m<0||cover===2&&m>0;
        art+=blocked?ray(44,98+h,156,98+h+(m-h)*112/136,color,1.3):ray(44,98+h,180,98+m,color,1.3);
        if(!blocked)art+=ray(180,98+m,316,98-h,color,1.6);
      }
      if(transmission)art+=d(316,98-h,4,color);
    }
    if(cover)art+=b(156,cover===2?98:41,13,cover===3?114:57,ink,2);
    if(transmission)art+='<g opacity="'+transmission+'">'+arrow(316,75,-46,coral)+'</g>';
    return [art+ribbon(!transmission?'无光通过':cover?'像仍完整 · 亮度下降':'完整实像'),(transmission?'两端仍有光路通向屏上相应的像点。':'全遮后没有物光穿过镜片。')+' 模型忽略边缘暗角和衍射。',
      '从每个物点出发的光可以经过镜片的不同部分。只遮一半仍能形成完整的像，接收的光变少。追踪开关只改变示意线。'];
  });
  const scenic=(x,y,scale=1,a=0)=>at(x,y,p('M-54 17Q-32-5 0 5Q32 7 54-7V31H-54Z','#89b782')+
    tree(-29,19,.88)+b(-2,-9,29,28,ivory,1)+p('M-8-8L12-27 32-8Z',coral)+b(9,4,7,15,ochre,1)+d(35,-22,6,gold),scale,a);
  group(lens,[[13,3],[32,2,1],[44,2,0,1]],'camera','先改变拍摄距离，再分别试镜头和画面裁切。右图比较同一个景物在接收面或显示画面上占多大。',[
    R('距离',2,6,4,'m'),C('镜头',['标准','两倍焦距']),C('查看',['屏幕','感光面']),C('裁切',['不裁切','取中央一半'])
  ],'比较采集与显示',([u,long,raw,crop])=>{
    const f=long?80:40,mm=f*1000/(1000*u-f),ratio=mm/36;
    const display=raw?1:crop?2:1;
    const zoom=ratio*1.34*display;
    const art=base()+b(8,37,152,108,sea,9)+b(191,37,160,108,sky,9)+
      scenic(85,97,.92)+
      '<svg x="194" y="39" width="154" height="104" viewBox="0 0 154 104" overflow="hidden">'+
      scenic(77,52,zoom,raw?180:0)+'</svg>'+
      label(85,19,'景物 · '+u+' m',jade,131)+label(270,19,raw?'感光面 · 倒立像':'显示 · 正立画面',blue,147)+
      p('M168 91H185M178 84L185 91 178 98','none',ink,2)+
      (crop&&raw?b(232,65,77,52,'none',1,coral,2):'')+
      ribbon('焦距 '+f+' mm　·　1 m 景物的像高约 '+round(mm)+' mm');
    return [art,'以 36 mm 高的接收面为例。物高 1 m 时，像高约占 '+round(ratio*100)+'%。'+(crop?'裁切仅影响显示。':''),
      '同一镜头，越近的物体在感光面上成的像越大。增大焦距可改变光学像高。裁切放大使用已经记录的部分，不能增加原来采集到的细节。屏幕已作方向修正。'];
  });
  group(lens,[[22,2],[25,0],[35,1]],'eye','点选相机中的通光口、成像部件或接收面，在下图找到作用相似的眼部结构。',[
    C('部件',['通光口','会聚部件','接收面']),C('标注',['只看位置','显示名称'])
  ],'核对功能',([part,labelled],show)=>{
    const names=[['光圈开口','镜头','感光面'],['瞳孔','角膜和晶状体','视网膜']];
    const color=j=>part===j?ochre:blue;
    const row=(j,y)=>{
      const left=j?133:91,focus=j?160:127,target=j?271:254;
      return (j?at(197,y,p('M-80 0Q-70-43 12-34Q78-30 74 0Q78 30 12 34Q-70 43-80 0Z','#fdedd8',ink,1.5)):
        b(119,y-30,144,60,'#d6e9ee',5,ink,2)+b(84,y-24,50,48,'#ebf7fa',4,ink,1))+
        r(3,k=>l(28,y+(k-1)*10,focus,y+(k-1)*10,ochre,1.4)+ray(focus,y+(k-1)*10,target,y,ochre,1.5))+
        tap(0,2,l(target,y-20,target,y+20,color(2),part===2?6:3)+b(target-10,y-24,20,48,'transparent'))+
        tap(0,1,glass(focus,y,true,24)+b(focus-12,y-26,24,52,'transparent',8,part===1?ochre:'none',2))+
        tap(0,0,l(left,y-24,left,y-11,color(0),5)+l(left,y+11,left,y+24,color(0),5)+b(left-10,y-22,20,44,'transparent'))+
        text(46,y-18,j?'眼球':'相机',ink,13)+text(308,y+(part===1&&j?28:5),labelled||show?names[j][part]:'？',color(part),13,j&&part===1?80:69);
    };
    return [base()+row(0,44)+row(1,127)+ribbon(['控制进光','改变光路','接收光线'][part]),names[0][part]+'在眼球中对应哪部分功能？',
      names[0][part]+'与'+names[1][part]+'的作用可作类比。'+['瞳孔是开口，大小由虹膜调节。','图中把角膜和晶状体的折光作用合在一个简化元件上。','感光面和视网膜都接收会聚的光，后续的信息处理不同。'][part]];
  });
  const telescope=[C('观察',['物镜','目镜','两镜配合']),R('目镜焦距',2,5,3,'cm')];
  const scope=(source,i)=>group(source,[[i,2]],'telescope','拖动目镜焦距，查看两片凸透镜之间的距离和共同焦面。切换观察位置，追踪来自一个远处物点的平行光。',telescope,'解释两步成像',([k,f])=>{
    const obj=56,focus=208,oc=208+f*12,mag=(152/12)/f;
    const art=base()+section(0,k,['物镜','目镜','两镜配合'])+glass(56,99,true,50)+glass(oc,99,true,30)+
      l(6,99,346,99,ink,1)+l(focus,49,focus,141,coral,1.4,'4 4')+
      [-36,-18,0,18,36].map(h=>{
        const y=99+h,z=99+10-(h-10)/mag;
        return (k!==1?ray(8,y-48*10/152,obj,y,blue,1.4)+ray(obj,y,focus,109,ochre,1.5):'')+
          (k!==0?ray(focus,109,oc,z,ochre,1.5)+ray(oc,z,316,z-(316-oc)*10/(f*12),blue,1.5):'');
      }).join('')+arrow(focus,99,-10,coral)+eye(334,105,90)+
      text(54,163,'物镜',blue)+text(focus-28,61,'中间像',coral)+text(oc,163,'目镜',blue)+ribbon('理想远焦调节 · 角放大率约 '+round(mag,2)+' 倍');
    return [art,'物镜焦距约 12.67 cm。两镜间距约 '+round(152/12+f,2)+' cm。','物镜先在共同焦平面附近形成倒立实像。目镜使来自中间像一点的光近似平行射出。目镜焦距越小，角放大率越大。只用屏幕模拟。'];
  });
  scope(lens,4);scope(water,9);

  // Snell's law. Angles are measured from the normal. Reflected light is
  // always represented even when the transmitted branch is absent.
  const arc=(x,y,r,a1,a2,c=blue)=>{
    const X=a=>x+r*cos(a),Y=a=>y+r*sin(a);
    return Math.abs(a2-a1)<.01?'':p('M'+X(a1)+' '+Y(a1)+'A'+r+' '+r+' 0 0 '+(a2>a1?1:0)+' '+X(a2)+' '+Y(a2),'none',c,2);
  };
  const wave=(x,y,w,h,fill=sea)=>b(x,y,w,h,fill,0)+l(x,y,x+w,y,teal,1.8);
  group(water,[0,[5,42,0,1],[6,35,1],[7,58],[10,50,0,1],[12,30,1,0,1],[14,25],[15,0]],'bend',
    i=>i===12?'先让光穿过水面，再点「按原路返回」。交换的是起点、终点和法线两侧的哪个角？':
      i===14?'先记录入射角为 25° 的折射角，再将入射角改成 50°。折射角也正好变为两倍吗？':
      '拖动入射角，再交换入射介质。逐条追踪同一点处反射与折射的光。',[
      R('入射角',0,78,45,'°'),C('入射介质',['空气','水']),C('支路',['透射','同时看反射']),C('追踪方向',['正向','按原路返回'])
    ],'用法线核对',([a,from,both,back],show,i)=>{
      const term=sin(a)*(from?1.333:1/1.333),full=term>1,angle=full?0:asin(term),y=96;
      const up=from?1:-1,sx=180-65*sin(a),sy=y+up*65*cos(a),tx=180+65*sin(angle),ty=y-up*65*cos(angle);
      const rX=360-sx;
      const send=(x,y,X,Y,color)=>back?ray(X,Y,x,y,color):ray(x,y,X,Y,color);
      let art=b(0,0,360,200,'#f6f7ec',0)+wave(0,y,360,74)+l(180,26,180,163,ink,1.3,'4 4')+
        label(51,41,'空气',blue,64)+label(51,147,'水',jade,64)+text(180,17,'法线',ink,13)+
        send(sx,sy,180,y,ochre)+arc(180,y,23,90*up,up*(90+a),ochre)+d(180,y,3,ink);
      if(!full)art+=send(180,y,tx,ty,jade)+arc(180,y,29,-90*up,up*(-90+angle),jade);
      if(both||full)art+=send(180,y,rX,sy,coral)+arc(180,y,19,90*up,up*(90-a),coral);
      if(back&&both&&!full){
        // Reversing only the chosen transmitted path does not reverse a
        // second, unrelated incoming beam. Show the new reflected branch.
        art=b(0,0,360,200,'#f6f7ec',0)+wave(0,y,360,74)+l(180,26,180,163,ink,1.3,'4 4')+
          label(51,41,'空气',blue,64)+label(51,147,'水',jade,64)+text(180,17,'法线')+
          ray(tx,ty,180,y,ochre)+ray(180,y,sx,sy,jade)+ray(180,y,360-tx,ty,coral)+
          arc(180,y,23,90*up,up*(90+a),jade)+arc(180,y,29,-90*up,up*(-90+angle),ochre);
      }
      const info=full?'超过临界角 · 全反射':'入射 '+round(back?angle:a)+'°　·　折射 '+round(back?a:angle)+'°';
      const start=back&&!full?!from:from;
      const rule=full?'由水射向空气，入射角超过约 48.6°，没有传播到空气中的折射光。':a===0?'正入射时传播方向不偏折。':
        (start?'水到空气，折射光偏离法线。':'空气到水，折射光靠近法线。')+
        (i===14?'角度的正弦之比固定，两个角本身一般不成正比。':'沿折射路径反向入射时，入射与折射角互换。');
      return [art+ribbon(info),info+'。'+(both||full?'红色表示反射，反射角等于入射角。':'此处只画选定路径。'),
        rule+' 折射率取空气 1、水 1.333，忽略光强差异。'];
    });
  group(water,[1,[3,25,8],[4,45,10,1],[8,35,13],[19,31,9,1]],'depth',
    '移动观察者的视线。实线表示入眼路径，虚线沿出水方向向后延伸。比较水面倒影与水下物点的视深。',[
      R('出水角',5,68,43,'°'),R('实深',5,14,12,'cm'),C('看什么',['水下物点','水面倒影'])
    ],'解释虚线',([a,h,reflection],show,id)=>{
      const z=asin(sin(a)/1.333),w=reflection?a:z;
      const scale=Math.min(5.6,77/h,120/(h*tan(w)));
      const y=82,x=165,H=scale*h,source=x-H*tan(w),depth=H*tan(w)/tan(a);
      const xe=x+68*sin(a),ye=y-68*cos(a);
      const marker=(x,y,ghost)=>at(x,y,d(0,0,7,ghost?ivory:gold,ghost?coral:ochre,1.7)+d(0,0,2.5,ghost?coral:ochre));
      let art=base()+wave(0,y,360,88)+l(x,7,x,165,ink,1.2,'4 4')+
        ray(source,reflection?y-H:y+H,x,y,ochre)+ray(x,y,xe,ye,jade)+
        l(x,y,source,y+depth,coral,1.7,'4 3')+l(source,y,source,y+H,blue,1.2,'2 4')+
        marker(source,reflection?y-H:y+H,false)+marker(source,y+depth,true)+eye(xe,ye,a)+
        label(294,46,'空气',ochre,79)+label(292,109,reflection?'物高 '+h+' cm':'实深 '+h+' cm',blue,104)+
        label(292,140,(reflection?'像深 ':'视深 ')+round(depth/scale)+' cm',coral,104);
      const info=reflection?'物像到水面的距离相等':'视深约 '+round(depth/scale)+' cm · 小于实际深度';
      return [art+ribbon(info),info+'。橙黄色实心点标物，浅色点标虚像位置。',
        reflection?'倒影由水面反射形成。光线未经过水下的虚像位置。':
          '光从水进入空气后偏离法线。按出水光线反向追踪到物点所在竖线，得到这个观察方向估计的视深。'+
          (id===3?'抬高视线也可改变可见范围，比较加水前后要固定观察位置。':'改变观察方向，估计的视深也可能改变。')];
    });
  group(water,[[11,46,6],[18,40,8,1]],'slab','移动上界面。第一段折射后的传播方向，怎样决定下一段的位置？',[
    R('入射角',0,55,36,'°'),R('厚度',2,9,6,'格'),C('材料',['水','玻璃'])
  ],'对照两条光路',([a,H,g])=>{
    const h=H*10,index=g?1.5:1.333,z=asin(sin(a)/index),top=140-h;
    const x=28+(top-15)*tan(a),end=x+h*tan(z),ref=x+h*tan(a);
    const art=base()+wave(0,top,360,h)+l(0,140,360,140,blue,2)+
      l(x,top-31,x,top+25,ink,1.3,'4 3')+l(end,115,end,165,ink,1.3,'4 3')+
      l(x,top,ref,140,coral,1.4,'5 4')+ray(28,15,x,top,ochre)+ray(x,top,end,140,blue)+
      ray(end,140,end+24*tan(a),164,jade)+d(end,140,4,jade)+d(ref,140,4,coral)+
      label(288,22,'入射 '+a+'°',ochre,110)+text(304,top+h/2+4,g?'玻璃':'水',ink)+
      ribbon('介质内 '+round(z)+'° · 底面偏移 '+round((ref-end)/10,2)+' 格');
    return [art,'两侧为空气，边界平行。虚线是没有材料时的直线路径。','进入后偏向法线，第二界面的入射角是 '+round(z)+'°。再次进入空气时出射方向与初始方向平行。入射角不为零时，加厚材料会增大底面的横向偏移。'];
  });

  const point=(x,y,theta,size)=>[x+size*sin(theta),y-size*cos(theta)];
  group(reflection,[[0,30,12],[10,45,0,1],[3,50],[5,40,0,1],[6,45],[8,28,-15],[9,60,0,1],[11,50,10],[12,32],[15,39,0,0,1],[18,40,0,0,0,1],[21,38,8]],'turn',
    i=>[0,8,21].includes(i)?'固定来光，转动下方镜面。对照灰色的原方向，反射光转过的角是镜面转角的几倍？':
      i===18?'读反射角，再给记录加入指定偏差。允许误差为 1°，哪一组需要复查？':'先找与镜面垂直的法线。调节光源方位，反向追踪，核对两个角各从哪条线量起。',[
      R('光源偏左',5,65,40,'°'),R('镜面转角',-15,15,0,'°'),C('追踪',['顺向','逆向']),C('辅助线',['原方向','镜后延长']),R('读数偏差',-3,3,0,'°')
    ],'核对两角',([a,q,back,ext,error],show,id)=>{
      const x=180,y=99,theta=a+2*q,inc=Math.abs(a+q);
      const pos=(r,w=72)=>point(x,y,r,w),A=pos(-a),B=pos(theta),N=pos(q,75);
      const order=back?[B,A]:[A,B];
      const axes=at(x,y,b(-143,0,286,7,sky,2,blue)+r(26,i=>l(-135+i*10,8,-140+i*10,14,blue,1.2))+
        p('M0-14H14V0','none',teal,1.2),1,q);
      const art=base()+axes+l(x,y,...N,teal,1.4,'4 3')+l(x,y,...pos(q+180,53),teal,1,'4 3')+
        (ext?l(x,y,...pos((back?-a:theta)+180,58),coral,1.6,'4 4'):l(x,y,...pos(a),faint,2.5,'3 2'))+
        ray(...order[0],x,y,ochre)+ray(x,y,...order[1],blue)+
        arc(x,y,23,-90-a,-90+q,ochre)+arc(x,y,30,-90+q,-90+theta,blue)+
        d(...order[0],5,gold,coral)+d(x,y,3,ink)+
        label(64,16,'入射 '+inc+'°',ochre,102)+label(296,16,'反射 '+inc+'°',blue,102)+text(179,14,'法线',jade)+
        ribbon(id===18?'记录 '+(inc+error)+'° · 与理论相差 '+Math.abs(error)+'°':
          ext?'镜后虚线只标方向':'镜面 '+q+'° · 顺向反射光偏转 '+2*q+'°');
      return [art,'两角均为 '+inc+'°，光线与镜面的夹角为 '+(90-inc)+'°。记录读数 '+(inc+error)+'°。'+(inc+error<0?'负值提示读数异常。':''),
        id===18?(Math.abs(error)<=1&&inc+error>=0?'偏差在约定范围内。':'应检查记录和法线。')+' 模拟偏差不会改变真实反射方向。':
        ext?'虚线表示反射方向的反向延长，光不沿虚线传播。':
        '法线垂直于镜面，入射角等于反射角。逆向追踪可重合。固定来光时，镜面转过一个角度，顺向反射光转过两倍的角度。'];
    });

  group(reflection,[1,[7,2],[13,0],[14,1],[19,0,1]],'rough','比较光滑和粗糙表面。点选一处局部镜面，在那里作法线，看看反射光线送到了哪个方向。',[
    C('表面',['光滑','略粗','更粗'],1),C('观察点',['左侧','中央','右侧']),R('观察的微面',1,5,2)
  ],'核对局部反射',([rough,place,n],show)=>{
    const slopes=[-2,1,-1,2,0].map(q=>q*rough*5),x=57+61*(n-1);
    const height=113,q=slopes[n-1],a=q*2,watch=[-35,0,35][place];
    const near=Math.abs(watch-a)<=5;
    const art=base()+r(5,j=>{
      const X=57+61*j,s=slopes[j],active=n===j+1;
      return tap(2,j+1,b(X-27,102,54,62,'transparent')+
        ray(X,24,X,height,ochre,active?2.4:1.5)+ray(X,height,...point(X,height,s*2,83),blue,active?2.6:1.6)+
        at(X,height,l(-23,0,23,0,active?coral:ink,5),1,s)+
        (active?l(X,height,...point(X,height,s,60),jade,1.6,'3 3'):'')+
        d(X,145,12,active?gold:paper,active?ochre:faint)+text(X,150,String(j+1)));
    })+eye(...point(x,height,watch,69),watch)+ribbon('微面 '+n+' · 入射角和反射角均为 '+Math.abs(q)+'°');
    return [art,'第 '+n+' 处反射方向相对竖直偏 '+a+'°。'+(near?'接近观察方向。':'偏离观察方向。'),
      '每个小面都服从反射定律。各处法线不同，反射方向可分散。这里把相差 5° 以内作为接近，仅比较方向。'];
  });

  group(reflection,[[16,30],[20,55]],'plane','沿法线转动右侧的观察屏。将它复原时，留意图上的反射光有没有改变方向。',[
    R('屏折起',0,80,0,'°',5),R('入射角',15,55,35,'°',5)
  ],'判断是否共面',([a,i])=>{
    const x=165,y=145,s=122*cos(a),t0=40*sin(a);
    const art=base()+b(40,43,125,102,'#f9f3da',0,ochre)+
      p('M165 145V43L'+(x+s)+' '+(43-t0)+'v102Z',a?sky:'#f9f3da',blue,1.5)+
      l(165,35,165,155,ink,1.4,'3 4')+l(29,146,304,146,ink,4)+ray(...point(x,y,-i,96),x,y,ochre)+
      ray(x,y,...point(x,y,i,96),blue,2.8)+label(75,19,'来光 '+i+'°',ochre,104)+
      ribbon(a?'折屏离开光路 · 纸上看不到完整光迹':'两屏展开 · 光迹在同一平面');
    return [art,'折屏 '+a+'°，反射角仍为 '+i+'°。蓝色箭头标空间中的反射方向。',
      '折起后没有在纸上看到反射光迹，因为反射光仍在由入射光线和法线确定的平面内。复原右屏可再次接到。'];
  });

  // Coordinates increase to the right. Reflecting the object and intersecting
  // the sightline with the mirror yields the unique physical reflection point.
  const mirrorTip={
    0:'点选物点后调整距离，试着从垂直镜面的短线找出像的位置。',
    1:'缩短镜面，再移动眼睛。眼睛和像的连线在哪里穿过镜面所在直线？',
    3:'把替代物移到橙色虚像处。改变物距以后重新定位。',
    4:'每次只改变 1 格物距，物像间隔变化多少？',
    6:'沿着蓝色反射光的反向延长线寻找发光点的像。',
    7:'玻璃板后放一枚替代物。调整它与反射面的间隔，让标记重合。',
    12:'物点与像点之间的连线在哪里被镜面垂直平分？',
    13:'改变物距，比较物体靠近前后的像距。观察位置可以单独移动。',
    15:'物体保持原位，每次将镜面向右移动一格，比较成像位置移动几格。'
  };
  group(mirror,[[0,6],[1,9,5,1],[3,7,3,0,4],[4,5],[6,11],[7,5,3,0,8],[12,6],[13,10],[15,5]],'reflected',
    i=>mirrorTip[i],[
      R('初始物距',3,11,8,'格'),R('眼睛位置',0,10,4,'格'),C('镜面',['长镜','短镜']),R('替代物距',1,14,7,'格'),R('镜向右移',0,3,0,'格')
    ],'用交点判断',([distance,row,small,dummy,shift],show,id)=>{
      const x=171+10*shift,A=171-10*distance,I=x*2-A,ox=31,oy=47+row*11,ay=60;
      const impact=oy+(ay-oy)*(x-ox)/(I-ox),a=small?77:38,z=small?111:160,hit=impact>=a&&impact<=z;
      const found=distance+shift===dummy;
      const art=base()+b(x,31,360-x,137,'#dfe8f2',0)+l(x,27,x,163,ink,1,'4 4')+
        l(x,a,x,z,blue,5)+r(6,k=>l(x+2,a+5+k*(z-a)/6,x+9,a+k*(z-a)/6,blue,1))+
        l(A,ay,I,ay,jade,1.2,'3 3')+l(x,ay-6,x+6,ay-6,jade,1.2)+l(x+6,ay-6,x+6,ay,jade,1.2)+
        l(x,impact,I,ay,coral,1.7,'3 3')+(hit?
          ray(A,ay,x,impact,ochre)+ray(x,impact,ox,oy,blue):l(x,impact,ox,oy,coral,1.8,'5 4'))+
        d(x,impact,4,hit?jade:coral)+d(A,ay,7,gold,ochre,2)+d(I,ay,7,ivory,coral,1.8)+
        text(A,47,'物',ink)+text(I,47,'像',coral)+eye(ox,oy,70)+
        (d(x+dummy*10,ay,11,'none',found?jade:blue,2.5)+text(x+dummy*10,87,'替',blue))+
        label(82,16,'物距 '+(distance+shift)+' 格',jade,120)+label(277,16,'像距 '+(distance+shift)+' 格',coral,120)+
        ribbon((id===3||id===7)?(found?'替代物与像重合':'替代物还没对准'):hit?'视线穿过镜面 · 可见':'交点在镜面外 · 此处看不见');
      return [art,'物像间隔 '+2*(distance+shift)+' 格，镜面移动 '+shift+' 格，像相对初始位置移动 '+shift*2+' 格。'+(hit?'观察者可见。':'观察者不可见。'),
        '像位于物点关于镜面的对称位置。'+'圆环为替代物，相距镜面 '+(distance+shift)+' 格时重合。虚线只用于几何定位。'+
        '镜面长度只决定哪些路径能到达观察者。'];
    });

  group(mirror,[2,[5,4]],'corridor','两面镜平行相对。逐层增加允许的反射次数，再移动中间的物体，看像的位置怎样变化。',[
    R('追踪至',1,4,2,'次'),R('物在镜间',1,4,2,'格')
  ],'区分物与像',([n,k])=>{
    const left=161,w=38,X=left+w*k/5;
    const art=base()+r(2,i=>b(left-2+w*i,40,4,94,blue,1))+
      r(2*n+1,i=>{
        const j=i-n,s=Math.abs(j),x=left+w*j+(s%2?w-(X-left):X-left);
        return d(x,79,6,j?ivory:gold,j?coral:ochre,1.8)+text(x,j%2?116:61,j?String(s):'物',j?coral:ink,12);
      })+text(180,24,'平行相对的镜面',ink,15)+text(180,157,'标号表示反射次数',jade)+ribbon('物体 1 个 · 本图中标出 '+(2*n)+' 个像');
    return [art,'两镜相距 5 格。显示到第 '+n+' 次反射。','前一面镜形成的像还可作为另一面镜成像的对象。模型只画有限次，实际还受镜面范围和亮度影响。'];
  });
  group(mirror,[10,[14,2,1]],'pond','改变物体到水面的竖直距离，比较物顶、像顶和水面的位置。试着只改变岸线标记。',[
    R('底部高度',0,3,1,'格'),C('景物',['树','建筑']),R('参考线',-2,2,0,'格')
  ],'检查对称轴',([h,tower,k])=>{
    const shape=tower?b(-21,-51,42,51,ochre,1)+r(9,i=>b(-15+i%3*11,-44+Math.floor(i/3)*12,7,8,ivory,1)):tree(0,0,1.22);
    const art=b(0,0,360,200,sky,0)+wave(0,85,360,85)+at(115,85-h*8,shape)+
      '<g transform="translate(115 '+(85+h*8)+') scale(1 -1)" opacity=".6">'+shape+'</g>'+
      l(24,85-8*k,312,85-8*k,coral,1.4,'4 4')+l(174,85,174,85-h*8-51,ink,1.6)+l(174,85,174,85+h*8+51,blue,1.6)+
      label(260,41,'物顶',jade)+label(260,132,'对应像点',blue,112)+ribbon(k?'参考线偏离水平反射面':'参考线与反射面重合');
    return [art,'蓝色水平边界代表水面，橙色虚线是待检验的参考线。','对称关系以平静的水平水面为准。画面中的岸边轮廓不一定就是反射面的准确位置。'];
  });

  group(shadow,[0,[5,12,4],[6,15,3],[10,7,6],[15,9,6]],'shadow','改变点光源到物体的距离，再改变挡板高度。两条影边线向左延长会在哪里相交？',[
    R('光源到物',6,18,10,'格'),R('挡板高',2,6,4,'格'),R('物到屏',3,12,7,'格')
  ],'验证影长',([u,h,v],show)=>{
    const x=22,y=95,O=x+u*10,S=O+v*10,H=5*h,V=H*(u+v)/u;
    const art=base()+b(S,39,8,110,paper,2,teal)+b(S,95-V,8,2*V,ink,0)+
      p('M'+O+' '+(95-H)+'L'+S+' '+(95-V)+'V'+(95+V)+'L'+O+' '+(95+H)+'Z','#4b677a4d')+
      ray(x,y,S,y-V,ochre)+ray(x,y,S,y+V,ochre)+d(x,y,7,gold,ochre)+
      b(O-3,y-H,6,2*H,jade,2)+label(58,18,'点光源',ochre,82)+label(259,18,'屏上影长 '+round(V/5,2)+' 格',ink,156)+
      grip(O,151,0,10)+ribbon('挡板高 '+h+' 格 · 放大到约 '+round((u+v)/u,2)+' 倍');
    return [art,'灰区没有点光源的直射光。屏上影长约 '+round(V/5,2)+' 格。',
      '挡板和屏平行。相似三角形给出影长 = 挡板高度 × 光源到屏的距离 ÷ 光源到挡板的距离。保持其他距离不变，挡板更靠近光源时影更大。'];
  });
  group(shadow,[[2,8,8],[7,5,14,1],[13,11,7]],'pinhole','移动小孔前的物体，调节屏距。点选短屏，看看影像是不是全部落在屏上。',[
    R('物距',5,14,8,'格'),R('屏距',5,14,8,'格'),C('光屏',['长屏','短屏']),C('追踪',['两端','上端','下端'])
  ],'沿光线看上下',([u,v,k,side],show)=>{
    const x=180,y=95,left=x-u*10,right=x+v*10,H=v/u*21,L=k?25:62;
    const art=base()+b(176,24,8,69,ink,0)+b(176,97,8,65,ink,0)+
      b(right-4,y-L,8,2*L,'#bdd7ee',2,blue)+arrow(left,116,42,teal)+
      (side===2?'':ray(left,74,x,y,ochre)+ray(x,y,right,y+H,ochre)+d(left,74,4,gold,ochre)+d(right,y+H,4,ochre))+
      (side===1?'':ray(left,116,x,y,blue)+ray(x,y,right,y-H,blue)+d(left,116,4,blue)+d(right,y-H,4,blue))+
      (H<=L?arrow(right,y-H,-2*H,coral):l(right,y-L,right,y+L,coral,3))+
      text(180,15,'针孔',ink)+text(left,57,'物',teal)+ribbon('倒立实像 · '+(H<=L?'屏上可接全':'两端超出屏面'));
    return [art,'像高约 '+round(H/5,2)+' 格，屏高 '+L/5+' 格。','物体上端的光经针孔射向下方，下端的光射向上方。像高与物高之比等于屏距与物距之比。屏短只能截取一部分。'];
  });
  group(shadow,[[4,10,3],[14,14,2]],'sundial','点选相邻的整点，比较等长竖杆的影子。切换杆长，再判断两条记录能不能直接比较。',[
    R('时刻',9,15,12,'时'),R('杆高',1,4,3,'格')
  ],'根据高度角判断',([hour,h])=>{
    const angle=70-Math.abs(hour-12)*12,L=h/tan(angle),side=hour<=12?1:-1;
    const X=180+L*side*20,Y=140-h*20;
    const sun=point(180,Y,side*(angle-90),44);
    const art=b(0,0,360,200,sky,0)+b(0,140,360,30,mint,0)+
      ray(...sun,X,140,ochre)+d(...sun,9,gold,ochre)+l(180,140,180,Y,jade,4)+l(180,140,X,140,ink,5)+
      r(7,j=>tap(0,9+j,b(12+j*48,148,44,20,9+j===hour?ink:paper,6)+text(34+j*48,162,(j+9)+'时',9+j===hour?paper:ink,12)))+
      label(53,18,'高度 '+angle+'°',blue,95)+ribbon('示例影长 '+round(L,2)+' 格');
    return [art,'模拟时刻 '+hour+' 时，太阳高度角 '+angle+'°，杆影长约 '+round(L,2)+' 格。','在同一水平地面比较相同高度的竖杆。太阳高度角越大，杆影越短。这里用自定角度演示，真实最短影未必在钟表 12 时。'];
  });

  group(shadow,[16],'street','先只移动人，再改变灯高。试一试人离灯柱越远，地面上影长怎样变化。',[
    R('人距灯柱',1,8,5,'m'),R('灯高',3,6,4,'m'),R('身高',12,18,15,'dm')
  ],'比较相似三角形',([s,H,a])=>{
    const h=a/10,L=h*s/(H-h),q=Math.min(22,289/(s+L)),X=36+q*s,Y=149;
    const art=b(0,0,360,200,'#e1eef6',0)+b(0,Y,360,21,ivory,0)+l(36,149,36,Y-q*H,ink,5)+
      ray(36,Y-q*H,X+q*L,Y,ochre)+person(X,Y,jade,q*h/42)+d(36,Y-q*H,8,gold,ochre)+
      l(X,Y,X+q*L,Y,ink,5)+label(270,25,'身高 '+h+' m',blue,119)+ribbon('影子长约 '+round(L,2)+' m');
    return [art,'灯和人相距 '+s+' m，灯高 '+H+' m。图随范围等比缩放。','灯和身高不变时，地面上的影长与人到灯柱的水平距离成正比。只在同样的条件下作这项比较。'];
  });
  group(shadow,[1,[9,0,1]],'eclipse','切换观察位置，再移动遮挡物。左边只表示排列顺序，右边表示两个视圆的重叠。',[
    R('横向错开',0,10,2),C('排列',['日月地','日地月']),C('遮挡视圆',['较大','较小'])
  ],'按相对位置辨认',([s,moon,small])=>{
    const X=231,Y=92,R0=31,R1=moon?41:small?22:41,dx=s*8;
    const state=dx>=R0+R1?'未遮住':dx+R0<=R1?'全部遮住':dx+R1<=R0?'边缘成环':'部分遮住';
    const art=base()+d(29,Y,20,gold,ochre)+l(49,Y,149,Y,ochre)+d(87,Y,moon?15:8,moon?blue:'#8c999e')+
      d(147,Y,moon?8:15,moon?'#8c999e':blue)+text(29,137,'日')+text(87,137,moon?'地':'月')+text(147,137,moon?'月':'地')+
      d(X,Y,R0,moon?'#e0d2b4':gold,ochre)+d(X+dx,Y,R1,moon?'#8a4546d0':ink)+
      label(93,24,moon?'地影遮月':'月球遮日',blue,123)+label(267,24,'视圆示意',jade,108)+ribbon(state);
    return [art,state+'。示意图未按天体大小和距离比例绘制。',moon?
      '月食时月球经过地球的影区。图中以地球本影与月面的重合表示月食程度，本影大小固定。':
      '月球处在太阳和地球之间时，从地面特定位置可见日食。月面完全挡住太阳为全食，只挡住部分为偏食，较小月面完全在日面内会形成环食。'];
  });
  group(shadow,[12],'bundle','拖动光源，比较平行光与点光源发出的三条光线。逆着箭头找共同的出发点。',[
    R('起点高度',1,7,4,'格'),C('光束',['点光源','平行光'])
  ],'核对光线间距',([k,s])=>{
    const y=38+14*k;
    return [base()+r(3,i=>ray(32,s?y+(i-1)*26:y,320,94+(i-1)*(s?26:52),ochre)+
      d(32,s?y+(i-1)*26:y,5,gold,ochre))+ribbon(s?'平行光 · 间距不变':'点光源 · 间距增大'),
      s?'本图中三束光线相互平行。':'本图中三条光线从同一点发出。','在同一种均匀介质中，光线沿直线传播。多条光线彼此是否平行还要看传播方向。'];
  });
  const paths=(source,indices)=>group(source,indices,'medium','切换介质。点选逐段追踪，观察方向是在一处改变，还是沿路持续变化。',[
    C('光路',['均匀介质','两层介质','连续变化']),R('沿途追踪',1,12,8,'段')
  ],'区分变化条件',([kind,n])=>{
    const value=i=>37+4*i+(kind===2?.42*i*i:kind===1?5*Math.max(0,i-6):0);
    const art=base()+(kind===2?r(12,i=>b(12+28*i,41,28,124,'rgba(62,164,193,'+(.04+i*.04)+')',0)):kind===1?b(180,40,165,124,sea,0)+l(180,42,180,163,teal,2):'')+
      section(0,kind,['均匀','两层','连续变化'])+
      r(12,i=>ray(12+i*28,value(i),40+i*28,value(i+1),i<n?ochre:faint,1.9))+d(12+n*28,value(n),5,coral)+ribbon(['方向保持','在界面折转','方向逐渐改变'][kind]);
    return [art,'第 '+n+' 段。这里只示意传播方向如何变化。','在同一种均匀介质中按直线追踪。跨介质界面可能折射，在折射率连续变化的介质中路径可能平滑弯曲，图中用短线段近似。'];
  });
  paths(shadow,[8,[17,0]]);paths(water,[[17,2]]);
  group(lens,[31,[38,6]],'twin','点格子改变物距。先只移动同一支箭头，再保持位置不变，换不同高度的箭头。',[
    R('物距',1,7,4,'格'),R('物高',1,5,3,'格')
  ],'核对两组记录',([n,k])=>{
    const art=base()+r(15,i=>l(40+20*i,36,40+20*i,150,faint,1))+
      l(180,20,180,160,blue,4)+l(20,142,340,142,ink,1)+
      arrow(180-20*n,142,20*k)+arrow(180+20*n,142,20*k,coral)+
      r(7,i=>tap(0,i+1,b(150-20*i,32,20,118,'transparent',0)+text(160-20*i,162,i+1,ink,11)))+
      label(86,18,'物高 '+k+' 格',jade,128)+label(273,18,'像高 '+k+' 格',coral,128)+ribbon('物距 '+n+' 格　·　像距 '+n+' 格');
    return [art,'平面镜成像。两箭头的高度都为 '+k+' 格，间隔 '+2*n+' 格。','只变物距，像高不变。只改变物高，像高随之改变。物体与镜中像关于镜面对称。'];
  });
  group(mirror,[11],'light-face','点选灯光照向。沿眼睛到脸颊像点的路径核对哪一种照明更合适。',[
    C('照向',['脸部','镜子','关灯']),R('照明强弱',1,5,4,'档')
  ],'追踪入眼光线',([k,n])=>{
    const skin=k===0?'#fec78f':'#839294';
    const face=(x,dir)=>at(x,94,'<g transform="scale('+dir+' 1)">'+d(0,0,30,skin)+
      p('M-30 4Q-40-30-8-35Q16-40 24-20L-13-12-15 11Z',ink)+d(20,-6,3,ink)+l(16,13,22,13,coral)+'</g>');
    return [base()+section(0,k,['照脸','照镜子','关灯'])+face(70,1)+face(290,-1)+
      l(180,41,180,164,blue,5)+
      (k!==2?ray(125,48,k?180:86,k?75:99,ochre,n):'')+d(125,48,8,gold,ochre)+
      (k===0?ray(86,99,180,93.4,coral)+ray(180,93.4,90,88,blue)+l(180,93.4,274,99,coral,1.7,'3 3'):'')+
      ribbon(k===0?'脸的反射光可经镜面入眼':'缺少照亮脸部的光'),k===0?'脸先被照亮，来自脸部的光经镜面反射进入眼睛。':'这里只考虑选定的直接照明，忽略环境散射。',
      '要看清脸，先让脸有足够的照明。把镜面照得很亮不保证脸部有足够的光进入眼睛。'];
  });
  group(mirror,[[9,0],[8,1]],'steer','先选定出射方向，再把镜面转到合适角度。点核对，看看法线是否把来路与去路之间的角平分。',[
    C('目标',['向上','右上','左上']),R('镜面方向',-75,-15,-45,'°',2.5)
  ],'检查目标',([j,q],show)=>{
    const goal=[-90,-45,-135][j],target=point(180,115,goal+90,70),end=point(180,115,2*q+90,70);
    const ok=q===goal/2;
    return [base()+section(0,j,['向上','右上','左上'])+l(180,115,...target,teal,2,'3 3')+d(...target,7,gold,ochre)+
      at(180,115,l(-47,0,47,0,blue,6)+l(0,0,0,-68,ink,1.4,'4 4'),1,q)+ray(21,115,180,115,ochre)+ray(180,115,...end,coral)+
      ribbon(ok?'光线到达目标':'与目标偏差 '+Math.abs(goal-2*q)+'°'),
      '入射方向向右。屏幕上顺时针角为正，镜面的方向角为 '+q+'°。','目标对应镜面方向角 '+goal/2+'°。镜面反射用来转向，投影镜头负责会聚成像。'];
  });

  group(reflection,[17],'corner','拖动来光斜率，再移开第二块镜面。比较两次反射前后的水平与竖直分量。',[
    R('斜率分子',1,4,2,'份'),C('直角镜',['两面','只留右面'])
  ],'逐次作法线',([k,only],show)=>{
    const dx=47,dy=k*7,hitX=260,hitY=138-dy;
    const art=base()+l(260,15,260,138,blue,5)+(only?'':l(35,138,260,138,blue,5))+
      ray(72,hitY-dy*4,260,hitY,ochre)+ray(hitX,hitY,hitX-dx,138,coral)+
      (only?l(hitX-dx,138,hitX-dx-40,138+dy*40/dx,coral,2):
        ray(hitX-dx,138,72,138-dy*3,jade))+
      (show?l(188,hitY,294,hitY,ink,1,'3 4')+(only?'':l(213,94,213,160,ink,1,'3 4')):'')+
      ribbon(only?'第一次 · 左下':'第二次 · 左上，与来光反向平行');
    return [art,'入射方向向右下。'+(only?'右镜反射后向左下方。':'经过两次反射后向左上方。'),'在这张平面图中，右镜先反转水平分量，下镜再反转竖直分量。方向与原来相反，通常不在原直线上。'];
  });
  group(shadow,[3],'opening','点灯再移动挡板的开口。只要连接灯点和眼睛的直线在开口处通过，就能直接看到。',[
    C('光源',['甲','乙','丙']),R('开口位置',1,7,3,'格'),R('眼睛位置',1,5,3,'格')
  ],'逐灯核对',([k,a,e])=>{
    const L=43+49*k,E=44+16*e,M=41+13*a,Y=(L+E)/2,ok=Math.abs(Y-M)<14;
    return [base()+b(176,27,8,M-41,ink,1)+b(176,M+14,8,153-M,ink,1)+eye(322,E,90)+
      r(3,j=>tap(0,j,d(38,43+49*j,10,j===k?gold:ivory,ochre,1.5)+text(16,48+49*j,'甲乙丙'[j])))+
      ray(38,L,180,Y,ochre)+(ok?ray(180,Y,322,E,jade):l(180,Y,322,E,coral,1.5,'4 4'))+
      ribbon('甲乙丙'[k]+(ok?'灯的光能直接到眼睛':'灯被挡板挡住')),'当前选择'+'甲乙丙'[k]+'灯。'+(ok?'可见。':'不可见。'),
      '均匀空气中选用直线模型。虚线只表示假设没有遮挡时的方向。恰好碰到孔沿按遮住处理。'];
  });

  const phenomena=(source,ids)=>group(source,ids,'phenomenon','同一棵树，分别看树影与水面倒影。点选要研究的现象，追踪哪一段光进入眼睛。',[
    C('现象',['树影','水面倒影']),R('树高',1,4,3,'档')
  ],'选用合适的规律',([j,H])=>{
    const h=32+H*9,y=97-h,shape=tree(102,97,h/42);
    const figure=j?wave(0,97,360,73)+shape+
      '<g transform="translate(0 194) scale(1 -1)" opacity=".65">'+shape+'</g>'+
      ray(102,y,201,97,ochre)+ray(201,97,300,y,blue)+l(201,97,102,97+h,coral,1.5,'4 3')+eye(300,y,80):
      b(0,97,360,73,'#bddfa6',0)+l(102,97,102+h,97,ink,6)+ray(102-y+10,10,102,y,ochre)+
      l(102,y,102+h,97,ochre,1.5,'4 4')+shape;
    return [b(0,0,360,200,sky,0)+figure+ribbon(j?'水面反射 · 像在水下':'光被树挡住 · 地面影区较暗'),
      j?'从树冠到水面再到眼睛，光路折回空气中。':'平行光从左上方照向地面，轮廓边界跟树高有关。',
      j?'水面类似平面镜。倒影是反射光反向延长所确定的虚像。':'树挡住部分直射光，几何影区可用均匀介质中光沿直线传播来说明。'];
  });
  phenomena(reflection,[2,[4,1]]);phenomena(shadow,[11]);

  group(water,[[2,0],[20,1],[21,1]],'guide','沿实线追踪六段光路。点选直段和弯段，再去掉一段边界，比较出口信号。',[
    C('路径',['直段','弯段']),R('追踪',1,6,5,'段'),C('边界',['完整','第三处缺口'])
  ],'解释边界的作用',([bend,n,gap],show,id)=>{
    const route=Array.from({length:7},(_,i)=>bend?point(180,265,-48+i*16,199):[24+i*52,i%2?111:55]);
    let art=base()+section(0,bend,['直段','弯段']);
    if(bend)art+=arc(180,265,188,-138,-42,'#bedee7').replace('stroke-width="2"','stroke-width="22"')+arc(180,265,199,-138,-42,blue)+arc(180,265,177,-138,-42,blue);
    else art+=b(23,55,314,56,sky,0)+l(24,55,336,55,blue)+l(24,111,336,111,blue);
    const stop=gap?Math.min(3,n):n;
    if(gap)art+=b(167,bend?62:109,26,6,paper,1);
    for(let j=0;j<stop;j++)art+=ray(...route[j],...route[j+1],ochre);
    const [X,Y]=route[3],before=route[2];
    if(gap&&n>3)art+=ray(X,Y,X+(X-before[0])*.8,Y+(Y-before[1])*.8,coral);
    art+=d(...route[0],5,jade)+d(...route[6],6,n===6&&!gap?gold:paper,teal)+
      text(33,153,'输入')+text(326,153,'输出')+ribbon(gap&&n>3?'光在缺口离开所画通道':n===6?'到达出口':'追踪到第 '+n+' 段');
    return [art,'边界反射的几何示意。每一小段按直线追踪，缺口仅作通道中断的假设。',id===21?
      '水流导光也能展示边界的作用。光纤有专门的纤芯和包层，不能用水流代替通信系统。':
      '合适的折射率差和入射角可使光在通道中多次全反射。弯曲程度与传播损耗有关，图中没有模拟真实衰减。'];
  });
  group(water,[13],'sun-dogs','只观察模拟天幕。点开两侧的亮区，切换冰晶层，数一数亮区和光源各有几个。',[
    C('冰晶层',['无','有'],1),C('观察',['左侧','中央','右侧'])
  ],'核对光源数',([on,j])=>{
    const art=b(0,0,360,200,sky,0)+p('M0 140L59 96 87 115 146 91 206 126 280 82 360 140V170H0Z','#85a9b4')+
      p('M0 129Q101 175 175 144T360 147V170H0Z',paper)+
      r(3,i=>tap(1,i,d(65+i*115,65,30,i===j?'#fff5bd88':'transparent',i===j?blue:'none',1.5)+
        (i===1?d(180,65,19,gold)+d(180,65,13,paper):on?
          r(4,k=>b(55+i*115+5*k,55,6,20,[coral,gold,ivory,paper][i===0?3-k:k],4)):'')+
        text(65+i*115,24,i===1?'太阳':on?'亮区':'无亮区')))+ribbon('光源 1 个　·　亮区 '+(on?3:1)+' 个');
    return [art,j===1?'中央标出唯一的太阳。':on?'两侧亮区对应经冰晶折射后到达的光。':'模拟移去冰晶，侧面亮区消失。',
      '幻日可由阳光经高空冰晶折射形成。两侧同时出现是可能的情况，图中角度未按实际比例绘制。'];
  });

  // Minimise optical path at each interface with a bounded bisection.
  group(water,[16],'two-images','点选水面和杯侧两条出水路径。橙点和眼睛都不动，比较两条反向延长线与过物点的法线相交的位置。',[
    C('路径',['水面','杯侧','两条'],2),R('眼睛高度',1,5,3,'格')
  ],'解释为何像的位置不同',([which,k])=>{
    const ax=98,ay=140,bx=298,by=70-k*10,sy=85,sx=198;
    let art=base()+wave(44,sy,sx-44,74)+l(sx,sy,sx,161,blue,3)+l(44,sy,44,161,blue,3)+l(44,161,sx,161,blue,3)+
      label(80,17,'薄壁近似',blue,116);
    for(const side of [0,1]){
      if(which!==2&&which!==side)continue;
      const D=side?ay-by:bx-ax,h=side?sx-ax:ay-sy,H=side?bx-sx:sy-by;
      let a=0,b=D;
      for(let j=0;j<35;j++){
        const m=(a+b)/2;
        if(1.333*m/Math.hypot(h,m)>(D-m)/Math.hypot(H,D-m))b=m;else a=m;
      }
      const M=(a+b)/2,z=M*H/(D-M),X=side?sx:ax+M,Y=side?ay-M:sy;
      const U=side?sx-z:ax,V=side?ay:sy+z,c=side?blue:coral;
      art+=ray(ax,ay,X,Y,c)+ray(X,Y,bx,by,c)+l(X,Y,U,V,c,2,'4 3')+d(U,V,4,ivory,c,2);
    }
    return [art+d(ax,ay,6,gold,ochre)+eye(bx,by)+ribbon('同一物点，两处界面，观察者不动'),
      '红色经过水面，蓝色经过杯侧。空心点是在各自方向估计的视位置。','两条光路的入射点和法线不同。按出水方向反向延长时会得到不同的视位置。模型忽略杯壁厚度，示意观察方向。'];
  });

  group(lens,[33],'cup','杯中有水时横向折光可近似为会聚作用。调节物距，让左右两个色点在同一高度上换位。',[
    C('杯内',['空杯','加水'],1),R('物距',2,15,4,'格')
  ],'比较同一对标记',([full,u])=>{
    const inf=full&&u===7,m=full?7/(7-u):1;
    const marks=(x,y,s=1)=>at(x,y,l(-20*s,0,20*s,0,ink,3)+d(-20*s,0,6,coral)+d(20*s,0,6,blue));
    const art=base()+label(78,20,'原标记',jade)+label(257,20,'观察效果',blue,108)+
      marks(78,93)+p('M169 41L182 151H319L337 41Z',full?sea:paper,blue,2)+
      (inf?text(255,94,'没有有限的像'):marks(254,93,cap(m,-3,3)))+
      ribbon(inf?'在理想焦点处':m<0?'左右次序对换':'左右次序保持');
    return [art,'水平截面近似，示意焦距为 7 格。忽略空杯壁折光，图上放大幅度最多显示三倍。','比较同一个物体时固定杯形和观察条件。水杯的弧面可以使不同方向的放大程度不同，真实效果还取决于观察位置。'];
  });
  group(lens,[42],'telescope-use','沿着两步放大路径，切换已知规律和观测能力，判断哪一步利用了已有知识，哪一步给研究提供新证据。',[
    C('任务',['设计镜筒','观察远处']),R('视场放大',1,4,2,'倍')
  ],'核对因果方向',([k,m])=>{
    const art=base()+section(0,k,['设计镜筒','观察远处'])+
      b(27,78,145,34,sky,5,blue)+glass(34,95,true,35)+glass(164,95,true,18)+ray(34,77,125,95,ochre)+ray(34,113,125,95,ochre)+
      p('M178 95H208M198 86L208 95 198 104','none',jade,3)+d(277,95,56,ink)+
      r(2,j=>d(277+(j?1:-1)*m*5,95,5,j?gold:paper))+ribbon(k?'工具 → 可分辨的细节':'折光规律 → 镜头组合');
    return [art,'右侧模拟分辨两处亮点，放大倍数只影响示意间隔。',k?'观测工具可以帮助区分原来看不清的细节。实际还受分辨本领限制。':'利用光学规律设计镜头组合，体现知识推动技术。'];
  });
  return labs;
})();
