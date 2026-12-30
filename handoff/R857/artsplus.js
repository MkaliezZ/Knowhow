// Original, self-contained classroom sketches. No artwork, recorded sound,
// notation, historical footage or exercise keys are imported into this studio.
const artsPlusLabs=(()=>{
  const {labs,lab,range:R,choose:C,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,ivory,paper,
    rect,dot,line,path,txt,place,repeat,pill,tap,grip,chip,tree,person}=projectLabKit('arts-plus');
  const plum='#504380',iris='#8674c8',mist='#edeafd',lilac='#d9d0ff',berry='#a13a57',blush='#f7b5b2',shell='#fcf9f0',
    slate='#496570',night='#163548',fog='#d5e5e8',forest='#186353',leaf='#70b991',butter='#ffe4a3',clay='#cf7553',clayDark='#8e422e';
  const oval=(x,y,rx,ry,c,s='none',w=1)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+c+'" stroke="'+s+'" stroke-width="'+w+'"/>';
  const warp=(x,y,s,t,art)=>'<g transform="translate('+x+' '+y+') scale('+s+' '+t+')">'+art+'</g>';
  const veil=(opacity,a)=>'<g opacity="'+opacity+'">'+a+'</g>';
  const words=(x,y,t,w=315,c=ink,size=15)=>txt(x,y,t,c,Math.min(size,w/String(t).length));
  const tag=(x,y,t,w=98,bg=paper,c=ink)=>rect(x-w/2,y-14,w,28,bg,9)+words(x,y+5,t,w-8,c);
  const lineArrow=(x,y,u,v,c=plum,w=2)=>line(x,y,u,v,c,w)+place(u,v,path('M0 0L-9 -5V5Z',c),1,Math.atan2(v-y,u-x)*180/Math.PI);
  const track=(i,n,max,x=29,y=177,w=302)=>line(x,y,x+w,y,fog,6)+line(x,y,x+w*n/max,y,plum,6)+grip(x+w*n/max,y,i,w/max);
  const split=(a,b)=>rect(0,0,360,200,fog,0)+rect(6,6,171,188,shell,10)+rect(183,6,171,188,shell,10)+tag(91,26,a,148,mist,plum)+tag(269,26,b,148,mint,forest);
  const board=(c=shell)=>rect(0,0,360,200,c,0);
  const badge=(x,y,r,c)=>dot(x,y,r+3,paper)+dot(x,y,r,c);
  const choice=(labels,k,i,y=176)=>repeat(labels.length,j=>{const w=343/labels.length;return tap(i,j,tag(8.5+(j+.5)*w,y,labels[j],w-6,k===j?plum:paper,k===j?paper:ink))});
  const leafShape=(x,y,angle,s,c=leaf,veins=true)=>place(x,y,path('M0 0Q-19 -25 0 -48Q20 -25 0 0Z',c,forest,1)+
    (veins?path('M0 2V-38M0 -10L-7 -20M0 -10L7 -20M0 -21L-6 -30M0 -21L6 -30','none',forest,1.3):''),s,angle);
  const flower=(x,y,s=1,c=gold)=>place(x,y,repeat(6,i=>place(0,0,oval(0,-12,7,11,c),1,i*60))+dot(0,0,6,berry),s);
  const fish=(x,y,s=1,c=teal,d=orange,dir=1)=>warp(x,y,s*dir,s,path('M-25 0L-52 -21Q-43 0 -52 21Z',d,ink,1.5)+oval(0,0,35,21,c,ink,1.5)+
    path('M8 -19Q-4 0 8 19','none',ink,1.2)+dot(20,-5,5,paper)+dot(21,-5,3,ink)+path('M27 7Q31 10 33 6','none',ink,1.5));
  const star=(x,y,s,c=gold)=>place(x,y,path('M0 -20L6 -7L20 -6L10 4L13 18L0 11L-13 18L-10 4L-20 -6L-6 -7Z',c,ochre,1.2),s);
  const frame=(x,y,w,h,c=paper)=>rect(x+2,y+3,w,h,fog,7)+rect(x,y,w,h,c,7,'#c8cfe0',1);
  const hand=(x,y,s=1,c=gold)=>place(x,y,oval(0,7,20,22,c)+repeat(4,i=>rect(-19+10*i,-31-(i%3)*5,9,35+(i%3)*5,c,4))+place(-21,4,rect(-6,-17,11,32,c,5),1,-39),s);
  const pine=(x,y,s=1)=>place(x,y,rect(-2,-20,4,21,clayDark)+path('M0 -48L-14 -21H-8L-19 -9H19L8 -21H14Z',forest),s);
  const blossom=(x,y,s=1)=>place(x,y,path('M0 0Q-9 -37 4 -71','none',forest,3)+leafShape(0,-15,51,.64)+leafShape(-3,-30,-54,.5)+flower(4,-71,.72),s);
  function add(id,kind,title,prompt,controls,check,view){
    const key='arts.'+id;
    if(labs[key])throw Error('Duplicate arts activity '+id);
    lab(key,title,'art-'+kind+'-'+id,prompt,controls,check,view);
  }
  const models=[
    ['observe-outline-color-and-texture-in-nature','leaf','一片叶子的三种观察','轮廓','先辨外缘，再用能分清深浅和纹路的描述补足形状。'],
    ['observe-outline-color-and-texture-in-nature@arts.observe-outline-color-and-texture-in-nature.pep-art2u-p2-basic','leaf','一张叶印露出什么','叶脉','叶缘和中间纹路要分开描述，叶脉有主有支，不能只说颜色。'],
    ['test-paint-mixtures-to-distinguish-primary-secondary-and-mixed-colors','blend','两种原色和第三种颜料',0,'红、黄、蓝是这里选用的课堂颜料原色，先用两种调出间色，再试加入第三种。'],
    ['test-paint-mixtures-to-distinguish-primary-secondary-and-mixed-colors@arts.test-paint-mixtures-to-distinguish-primary-secondary-and-mixed-colors.q1','blend','留下黄蓝试样再混合',1,'不要覆盖前一次的试样。每张色卡记下用了哪些色，再比较第三色对结果的影响。'],
    ['make-a-season-or-animal-colour-palette-from-observation','palette','幼鱼与成鱼的色卡',0,'保留身体的大色块，再记录尾端小面积的变化。比色时要留意照片光照。'],
    ['make-a-season-or-animal-colour-palette-from-observation@arts.make-a-season-or-animal-colour-palette-from-observation.q1','palette','草地与零星花朵',1,'摄取大面积的草地色与小面积的花色。配色中主色和点缀的面积应能解释观察。'],
    ['make-a-season-or-animal-colour-palette-from-observation@arts.make-a-season-or-animal-colour-palette-from-observation.q2','palette','同一条鱼的尾色变化',2,'把身体和尾部分开记录，再在相同光线下核查尾端是否真的变色。'],
    ['choose-neighbor-and-complement-relationships-on-a-color-wheel','circle','给橙色找近邻',1,'在这组六色色环里，橙与红、黄相邻，和蓝色相对。换色时保留叶形和大小。'],
    ['choose-neighbor-and-complement-relationships-on-a-color-wheel@arts.choose-neighbor-and-complement-relationships-on-a-color-wheel.q1','circle','让绿色标记更突出',3,'在这组六色色环里，绿与红相对。还要比较色块的明暗和面积，不能只看色相。'],
    ['compare-center-and-side-brush-strokes-with-ink-values','ink','树枝和叶片的用锋',0,0,'中锋较易留出细而连贯的线，侧锋可铺开宽面。远近层次还可调墨色。'],
    ['compare-center-and-side-brush-strokes-with-ink-values@arts.compare-center-and-side-brush-strokes-with-ink-values.pep-art4u-p17-basic','ink','鸟画试笔的控制条件',1,0,'两次只改变用锋或墨色中的一项，才容易看出哪一项造成了差异。'],
    ['compare-center-and-side-brush-strokes-with-ink-values@arts.compare-center-and-side-brush-strokes-with-ink-values.r705-p37-basic','ink','绳线和衣面怎样试墨',1,1,'细绳重在连续线条，宽衣面可用侧锋。想调浅又保留宽度，先只改变墨色。'],
    ['choose-brush-moisture-to-try-two-ink-marks','wash','笔里水多会怎样',0,'纸、用锋和原墨不变，观察水量变化后的宽度、边缘和墨色。实际纸张吸水性也有影响。'],
    ['choose-brush-moisture-to-try-two-ink-marks@arts.choose-brush-moisture-to-try-two-ink-marks.r705-p3-basic','wash','干笔和湿笔的痕迹',1,'水较少时可出现断续的干笔，水较多更易晕开。比较时保留同纸、同墨、同笔。'],
    ['use-a-second-wash-before-the-first-ink-dries','wash','让深墨落在鱼背上',2,'纸面尚湿时墨色更容易相互渗化。只改变落第二笔的时机，另留已干样本作比较。'],
    ['compare-line-outline-and-freehand-brush-methods','outline','树木轮廓还是墨点',0,'从细线交代轮廓到墨块概括形态，重点是画中留下了什么证据。'],
    ['compare-line-outline-and-freehand-brush-methods@arts.compare-line-outline-and-freehand-brush-methods.r769-p9-basic','outline','花叶用线和用墨',1,'有无起稿不能直接决定画法。看最后的线条、设色、浓淡和概括程度。'],
    ['compare-line-outline-and-freehand-brush-methods@arts.compare-line-outline-and-freehand-brush-methods.q1','outline','简练花枝仍要辨认',2,'比较花叶的轮廓与墨块。保留主要走向，局部简化也能说明枝叶关系。'],
    ['use-three-distances-and-painting-treatment-for-a-landscape@arts.use-three-distances-and-painting-treatment-for-a-landscape.q2','outline','雾里花枝的设色',3,'先勾再染与直接用色成形留下的边缘不同。调整浓淡时注意前后层次。'],
    ['use-three-distances-and-painting-treatment-for-a-landscape','mount','从山脚看到山后',0,'从山脚仰看峰顶是高远，在近山前探向山后是深远，由近望远铺开是平远。'],
    ['use-three-distances-and-painting-treatment-for-a-landscape@arts.use-three-distances-and-painting-treatment-for-a-landscape.q1','mount','小小行旅和高山',1,'近山脚下的小人能衬托上方高峰。用山势的仰望关系解释高远，不只按纸张方向判断。'],
    ['predict-a-mirrored-print-across-a-fold','mirror','折线两边的红点',0,'翻过去要保持到折线的垂直距离。左右对印不改变上下位置，上下对印不改变左右位置。'],
    ['predict-a-mirrored-print-across-a-fold@arts.predict-a-mirrored-print-across-a-fold.q1','mirror','三角形怎样对印',1,'边缘贴齐后再打开，三角的尖也会随折线方向翻转。对不齐时先查纸边。'],
    ['set-a-half-contour-on-the-fold-for-a-joined-paper-cut','mirror','剪出连在一起的心',2,'半个外形要让一段直边贴住折边并保留连接。偏离折边会得到两片。'],
    ['predict-the-reading-direction-of-a-seal-imprint','stamp','试盖图形印看方向',0,'固定上下方向，印面和纸上印迹左右相反。看准图形的相对位置和朝向。'],
    ['predict-the-reading-direction-of-a-seal-imprint@arts.predict-the-reading-direction-of-a-seal-imprint.q1','stamp','试印一面小旗',1,'按所需的纸上朝向反推印面。试印时把上下边作记号，检查左右是否翻转。'],
    ['compare-script-features-with-seal-layout-and-impression','script','落笔与印文的痕迹',0,'书写看笔画与字间连带，盖印看印面转印和布局。这里演示笔迹关系，不作具体书体鉴定。'],
    ['compare-script-features-with-seal-layout-and-impression@arts.compare-script-features-with-seal-layout-and-impression.gd-visual-p031-basic','script','印面里的疏密',1,'字间是否连带要看书写痕迹。模拟印面里还要看留白和字距是否满足表达。'],
    ['use-block-steps-to-place-and-repeat-a-room-design','loop','先画还是先移动',0,'先移再画会使第一个图标错开一个步长。逐个核对起点、步长和重复次数。'],
    ['use-block-steps-to-place-and-repeat-a-room-design@arts.use-block-steps-to-place-and-repeat-a-room-design.q1','loop','两排卡片如何分开',1,'单排间距和换行位移分别控制横向与纵向。要解决叠排，先检查换行后的纵坐标。'],
    ['repeat-a-wrapping-sequence-on-a-craft-form','loop','给圆筒绕彩线',2,'颜色按一个单位循环。要让后面的线圈均匀，改进每一步的间距，不必改动颜色次序。'],
    ['rub-or-print-an-animal-surface-with-marks-that-follow-its-texture','fur','软毛向哪边倒',0,'跟随看到的毛向安排细线，长短和间距能改变绒毛的感觉。'],
    ['rub-or-print-an-animal-surface-with-marks-that-follow-its-texture@arts.rub-or-print-an-animal-surface-with-marks-that-follow-its-texture.q1','fur','顺着兔毛画短线',1,'用笔方向顺着皮毛生长方向，保留轮廓，在内部改变长短和疏密。'],
    ['rub-or-print-an-animal-surface-with-marks-that-follow-its-texture@arts.rub-or-print-an-animal-surface-with-marks-that-follow-its-texture.q2','fur','同色的皮毛和鳞片',2,'短线成束与弧片相叠能表现不同表面。保持同色比较，减少颜色带来的干扰。'],
    ['trace-a-facial-expression-to-changing-feature-shapes','face','一张脸怎样从平静变吃惊',0,'保留头形、发型和五官位置，比较眼睛张开和嘴形的变化。'],
    ['trace-a-facial-expression-to-changing-feature-shapes@arts.trace-a-facial-expression-to-changing-feature-shapes.r705-p46-basic','face','卷发小信使笑了',1,'保留卷发和面部轮廓，试着让眉眼弧度、嘴角方向共同表达变化。'],
    ['keep-editable-subject-and-background-on-separate-art-layers','layers','隐藏一层会擦掉背景吗',0,'隐藏人物会露出背景，重新显示可恢复人物。图层开关没有改动其他层。'],
    ['keep-editable-subject-and-background-on-separate-art-layers@arts.keep-editable-subject-and-background-on-separate-art-layers.q1','layers','给同一个人换天空',1,'角色与天空分层保存后，只切背景就能对照两稿而不必重画角色。'],
    ['keep-editable-subject-and-background-on-separate-art-layers@arts.keep-editable-subject-and-background-on-separate-art-layers.q2','layers','移动人物时山为什么也动',2,'单独选中人物时远山应保持原位。若一起动，应检查选区、链接或合并情况。'],
    ['compare-relative-size-and-parallel-perspective-in-a-scene','depth','街道和两盏路灯',0,'同样高的灯在透视图中近大远小。朝同一纵深延伸的平行路沿在画面里趋向同一消失点。'],
    ['compare-relative-size-and-parallel-perspective-in-a-scene@arts.compare-relative-size-and-parallel-perspective-in-a-scene.q1','depth','走廊里的两棵假树',1,'远树沿路移向消失方向，树根也要跟着移动。近大远小须与地面的纵深对应。'],
    ['apply-front-or-side-view-for-art-objects','rotate','转动同一个带把杯',0,'同一件物体从不同位置观察，遮挡和轮廓会改变。先按同一处标记核对视角。']
  ];
  const shades=['#cf4551','#ee913e','#f3d04e','#58a561','#396ac3','#8552a9'],hues=['红','橙','黄','绿','蓝','紫'];
  const hexBlend=(a,b,n)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-n)+parseInt(b.slice(i,i+2),16)*n).toString(16).padStart(2,'0')).join('');
  const perType=(bank,schemas)=>{
    for(const [id,kind,title,...args] of bank){
      const limit=args.pop(),[prompt,controls,draw,check='对照观察要点']=schemas[kind](...args);
      add(id,kind,title,prompt,controls,check,(state,show)=>{
        const [art,story,answer='']=draw(state,show);
        return [art,story,answer+limit];
      });
    }
  };
  function face(x,y,s,mouth,eye,curly=0){
    return place(x,y,oval(0,0,50,54,'#ffc997',ink,2)+repeat(2,i=>dot((2*i-1)*47,3,9,'#fcb584',ink))+
      path('M-48 -7Q-63 -54 0 -57Q58 -55 46 -9Q21 -15 7 -35Q-1 -13 -48 -7Z',night)+
      (curly?path('M-2 -54C-19 -82 26 -80 15 -62Q6 -54 3 -66','none',night,5):'')+
      repeat(2,i=>place((2*i-1)*20,2,(eye===1?path('M-8 2Q0 -8 8 2','none',ink,3):oval(0,0,5,eye===2?10:5,ink)+dot(-1,-1,1.7,paper))+
        place(0,eye===2?-18:-11,path('M-9 0Q0 -4 9 0','none',ink,2),1,(2*i-1)*(eye===1?-7:0))+oval(7*(2*i-1),12,9,5,'#f29275')))+
      (mouth===2?oval(0,27,9,12,berry):mouth===1?path('M-17 20Q0 45 17 20Q0 25 -17 20Z',berry,berry,2):line(-11,26,11,26,ink,2)),s);
  }
  function peaks(mode,tone){
    const rock=(x,y,w,h,c)=>warp(x,y,w,h,path('M0 0Q15 -10 19 -35L31 -39Q43 -85 50 -100Q66 -82 69 -49L81 -24Q91 -21 100 0Z',c)+
      path('M50 -95L44 -58L38 -42L25 -30M65 -59L60 -40L72 -20','none','#fff9',1.5));
    let out=board('#f6efdd')+dot(279,54,21,'#dc7256');
    const coords=[[[38,176,2.4,1.64],[180,180,1.75,1.1],[-36,188,1.75,.83]],[[95,126,2,1.12],[-19,150,1.91,1.22],[160,182,2.12,1.08]],[[34,108,1.9,.59],[157,119,2.08,.61],[-28,171,1.68,.53]]][mode];
    coords.forEach(([x,y,w,h],i)=>{out+=rock(x,y,w,h,[tone?'#acc8bd':'#d1d9cf','#82a49e','#365f61'][i])+
      repeat(3,j=>line(135+41*j,y-11+j*5,195+38*j,y-11+j*5,'#f7f2df',3))});
    return out+pine(41,180,.9)+pine(67,174,.72)+person(125,177,berry,.47)+line(17,184,186,184,forest,2);
  }
  perType(models,{
    leaf:(focus)=>['按顺序加上观察到的细节，再换一种着色。比较'+focus+'和其他特征。',[C('观察',['外形','添叶脉','添锯齿']),C('颜色',['深绿','黄绿'])],([n,k])=>{
      const body=leafShape(171,163,15,3,k?'#b7cf4a':leaf,n>0);
      return [board()+body+(n===2?repeat(2,j=>repeat(8,i=>{const y=139-i*14;return dot(171+(163-y)*.268+(j*2-1)*Math.sin((i+1)*Math.PI/9)*27,y,2.5,forest)})):''),
        ['先看叶尖和外轮廓。','叶脉由中央向两边分支。','边缘添了细小的点状齿记号。'][n]+'叶面为'+(k?'黄绿色。':'深绿色。')];
    }],
    blend:k=>['用红黄蓝颜料的示意色块留样。屏幕只近似展示混色，实际结果受颜料和用量影响。',[C('两色',['黄与蓝','红与黄','蓝与红']),R('第三色',0,5,k,'格')],([i,n])=>{
      const [a,b,c,d]=[[2,4,3,0],[0,2,1,4],[4,0,5,2]][i],t=hexBlend(shades[c],'#715b4d',n/5);
      return [board()+dot(55,49,26,shades[a])+dot(55,116,26,shades[b])+lineArrow(87,82,128,82)+badge(174,82,40,shades[c])+
        dot(235,40,12,shades[d])+lineArrow(217,82,249,82)+badge(299,82,40,t)+words(170,147,'两色留样',86)+words(300,147,'加色试样',86)+track(1,n,5),
        hues[a]+'和'+hues[b]+'在示意里调成'+hues[c]+'色。右格'+(n?'又加入'+n+'格'+hues[d]+'色，鲜艳感减弱。':'还没加入第三色。')];
    }],
    palette:k=>['对照左侧观察稿，改变右侧的色样。保留色块的位置和面积关系，再说明选色理由。',[C('时点',['先看','再看']),R('点缀面积',1,8,4,'格')],([i,n])=>{
      const grass=k===1,c=grass?(i?'#619450':'#8fb959'):'#759eaa',d=grass?gold:i?'#da5c47':'#adcacc',t=grass?1:2;
      return [split('观察稿','试排色卡')+(grass?rect(18,53,146,86,c)+repeat(3,j=>flower(41+j*44,74+j%2*39,.45)):fish(96,97,1.4,c,d))+
        rect(194,52,146,86,c)+rect(194,52,14.6*n,86,d)+tag(269,165,n+' 格点缀',120,mist),grass?(i?'草色变深，花的占比没有变化。':'留意草地占多大面积，花朵占多大面积。'):(i?'再看时鱼尾偏红。':'先看时鱼尾呈浅青灰。')+'右侧点缀色占 '+n+' 格。',n<=t?'试稿以大面积主体色为主。':'点缀面积偏大，再与观察稿对照。'];
    }],
    circle:j=>['点色环选择背景，再换叶片色。观察叶片在两种背景上是否同样显眼。',[C('叶片',hues,j),C('背景',hues,(j+1)%6)],([i,k])=>{
      const d=Math.min(Math.abs(i-k),6-Math.abs(i-k));
      return [board()+dot(84,96,54,'none',fog,18)+repeat(6,n=>{const a=n*Math.PI/3,x=84+56*Math.sin(a),y=96-56*Math.cos(a);return tap(1,n,dot(x,y,22,shades[n],n===k?ink:paper,n===k?3:1)+words(x,y+5,hues[n],24,n>3?paper:ink))})+
        rect(176,13,173,173,shades[k],12)+leafShape(246,159,15,2.65,shades[i])+tag(85,181,['同色','相邻','隔一色','相对'][d],110,mist),
        hues[i]+'叶与'+hues[k]+'背景在色环上最少相隔 '+d+' 步。'];
    }],
    ink:(p,q)=>['左侧保留原样，右侧调整。只改一个因素，再比较笔痕的宽窄与深浅。',[C('用锋',['中锋','侧锋'],p),C('墨色',['浓墨','淡墨'],q)],([k,n])=>{
      const mark=(x,w,v)=>place(x,111,path(w?'M-43 47Q-33 -26 44 -59Q55 -1 -43 47Z':'M-43 47Q-33 -26 44 -59',w?v?'#889997':ink:'none',v?'#889997':ink,4)+
        repeat(4,i=>place(i*1.4,0,path('M-43 47Q-33 -26 44 -59','none',v?'#abb9b2':slate,.8))));
      return [split('中锋 · 浓','本次试笔')+mark(91,0,0)+mark(269,k,n),(k?'侧锋铺出宽面。':'笔锋行在线条中间，痕迹较细。')+(n?'本次墨色较浅。':'本次墨色较深。')];
    }],
    wash:q=>['观察墨色边缘的示意变化。先看干样，再改变第二笔落下的条件，实际效果以纸上试笔为准。',[R(q===2?'底墨湿度':'笔含水量',0,4,q+1,'格'),C('看法',['近看边缘','两次并看'])],([n,k])=>{
      const mark=(x,t)=>place(x,106,(q===2?oval(0,12,64,35,'#9baca9')+dot(44,6,4,ink):'')+
        repeat(6,i=>veil(.16,oval(0,-6,48+t*i*.9,9+t*i*1.3,ink)))+
        (q!==2&&t<2?repeat(6,i=>line(-33+i*6,-12+i*2,38-i*2,-11+i*2,shell,.9)):''));
      return [(k?split('偏干留样','本次示意')+mark(91,0)+mark(269,n):board()+place(180,87,mark(0,n).replace('translate(0 106)','translate(0 0)'),1.55))+
        track(0,n,4),n===0?'边缘较清楚，渗化少。':n===4?'边缘晕开较多，原来的界线变弱。':'墨色在边缘逐渐过渡，仍能辨出落笔处。'];
    }],
    outline:q=>['保留枝条位置，切换勾线与色块。再试着改变浓淡，比较形状和神态。',[C('表现',['线描','墨块','线与色']),R('深浅',1,4,q===3?2:4,'格')],([k,n])=>{
      const c=['','#bbc6ba','#879f98','#48655f','#223936'][n];
      return [board()+path('M42 143Q120 138 181 78T309 31M130 110Q131 66 92 42M207 57Q247 87 302 92','none',c,k?5:2)+
        [[83,135,-36],[130,98,104],[148,91,-12],[182,75,117],[241,76,2],[264,89,129],[269,34,-51]].map(([x,y,a])=>place(x,y,path('M0 0Q-28 -32 0 -55Q24 -32 0 0Z',k?c:'none',k===1?'none':ink,1.5)+(k===1?'':line(0,0,0,-38,ink,1)),1,a)).join('')+
        (q?flower(90,43,.95,k===0?shell:blush):'')+track(1,n-1,3),['细线交代了外轮廓与叶脉。','墨块直接组织叶片的形与方向。','勾线和色面同时保留。'][k]+'深浅第 '+n+' 格。'];
    }],
    mount:q=>['切换观看方向，比较山脚、远峰、近树和人物的位置关系。画面是新绘的空间示意。',[C('视线',['高远','深远','平远'],q),C('远山',['淡墨','浅设色'])],([k,n])=>[peaks(k,n),['从谷底小人仰望峰顶。','近山遮住一部分远峰，视线向山后探入。','视线横向展开，近岸和远山之间留出水面。'][k]+(n?'远山带有青绿色。':'远山用较淡的灰色。')]],

    mirror:q=>['以虚线为折边，移动左侧或上侧的图形，再打开纸张检查。',[R('离折线',0,5,q===2?0:2,'格'),C('折线',['竖放','横放']),C('纸面',['展开','看原稿'])],([n,k,one])=>{
      const a=q===2?path('M0 -23C-35 -62 -65 -11 0 33Z',berry):q?path('M0 -13L-28 3L0 19Z',orange,ink,2):dot(0,0,9,berry),d=n*9;
      return [board()+frame(18,8,324,145)+place(180,80,line(0,-70,0,70,plum,2,'5 4')+place(-d,0,a)+(one?'':warp(d,0,-1,1,a)),1,k?90:0)+track(0,n,5),
        '图形参考点离折线 '+n+' 格。'+(one?'想一想，展开后哪一点正好与它重合？':n===0?'对印的参考点重合。':'对应点之间相隔 '+2*n+' 格。')];
    }],
    stamp:q=>['固定上边标记，试着翻转印面图案，再看纸上的方向。',[C('印面',['朝左','朝右'],q),C('试印',['已盖印','先遮住纸面'])],([k,h])=>{
      const emblem=path('M-26 35V-36H27L14 -20L27 -5H-26','none',berry,4)+star(-10,-21,.44,berry)+(q?'':dot(29,18,10,berry));
      return [split('印面 ↑','印迹 ↑')+repeat(2,i=>rect(42+i*178,61,98,98,ivory,8,berry,4)+(i&&h?words(269,115,'？',46,ink,26):warp(91+i*178,110,i===k?-1:1,1,emblem))),
        '印面小旗朝'+(k?'右':'左')+'。'+(h?'预想印迹朝向，再揭开纸面。':'纸上小旗朝'+(k?'左':'右')+'。')];
    }],
    script:q=>['比较相同字形的示意排布。改变留白、连带和外框，看哪些痕迹有助于描述书写或印面。',[C('表现',['分写','连带','印面'],q*2),R('字距',1,5,3,'格')],([k,n])=>{
      const d=24+n*7,c=k===2?berry:ink;
      return [board()+rect(57,13,246,133,ivory,6,k===2?berry:fog,k===2?5:1)+
        repeat(2,i=>place(180+(i?d:-d),79,path('M-22 -28H22M-28 0H28M-35 29H35','none',c,6)))+
        (k===1?path('M'+(210-d)+' 108Q120 131 '+(159+d)+' 51','none',ink,2):'')+track(1,n-1,4),
        ['笔画分开，观察字间的空隙。','两字之间添了一条牵连笔迹。','红色边框内保留模拟印文。'][k]+'字距为 '+n+' 格。'];
    }],
    loop:q=>['按步骤重排图形。保持其他条件不动，改变其中一条指令。',[R(q===1?'两排距离':'每次移动',1,4,2,'格'),C(q===1?'起点':'次序',q===1?['同列','错一格']:['先画再移','先移再画'])],([n,k])=>{
      if(q===2)return [board()+rect(41,55,278,84,butter,16,ochre)+repeat(9,i=>line(64+(i+k)*n*7,56,64+(i+k)*n*7,138,i%3===0?blue:gold,7))+track(0,n-1,3),
        '蓝、黄、黄为一组重复三组。相邻间距为 '+n+' 格，首圈'+(k?'先移一步。':'从起点开始。')];
      const seq=[0,1,2,3].map(i=>1+(i+k)*n);
      return [board()+repeat(17,i=>rect(11+20*i,29,18,102,fog,2)+words(20+i*20,148,i+1,18,ink,10))+
        (q?repeat(2,j=>repeat(4,i=>rect(20+i*77+k*j*19,47+j*n*13,56,29,j?plum:teal,5,paper))):seq.map(i=>star(20+20*(i-1),79,.59)).join(''))+track(0,n-1,3),
        q?'两排卡片纵向相距 '+n+' 格，'+(n<3?'边缘还叠在一起。':'两排已分开。'):'四个图形依次落在第 '+seq.join('、')+' 格。'];
    }],
    fur:q=>['保持同一底色，分别改变记号的形状和间距。',[C('记号',['斜线','竖线','叠弧'],q),R('疏密',1,4,2,'格')],([k,n])=>{
      const count=n*4+5;
      return [board()+rect(19,10,322,142,fog,48)+repeat(5,j=>repeat(count,i=>place(46+i*270/(count-1)+(j%2)*5,25+j*23,k===2?path('M-12 0Q-5 26 13 2',fog,slate,2):path(k?'M0 0Q-4 13 1 20':'M-8 0Q-7 9 9 20','none',slate,1.6))))+track(1,n-1,3),
        ['短线向右下方倾斜。','短线向下生长。','一排排弧线相互遮叠。'][k]+'每排 '+count+' 个记号。'];
    }],
    face:q=>['保留同一个人的发型与脸型，在右边更换眉眼和嘴部。试出两种不同心情。',[C('眉眼',['放松','弯起','睁大'],q?1:2),C('嘴形',['平直','上扬','张圆'])],([e,m])=>[split('原样','试表情')+face(91,121,.95,0,0,q)+face(269,121,.95,m,e,q),
      '眉眼'+['放松','弯起','睁大'][e]+'，嘴形'+['平直','上扬','张圆'][m]+'。把两处组合起来，你读到了什么情绪？']],
    layers:q=>['拖动人物，切换图层的可见性与联动。看天空和远山是否跟着人物变化。',[R('水平移动',-3,3,0,'格'),C('状态',['单独移动','隐藏人物','与山联动'],q===2?2:0),C('背景',['白天','傍晚'],q===1?1:0)],([n,k,b])=>[
      board(b?'#ffd4bc':sky)+dot(278,47,24,b?orange:gold)+place(k===2?n*19:0,0,path('M-80 145L93 39L171 102L228 67L450 144Z',b?iris:teal))+
      path('M0 125Q120 106 360 127V200H0Z',b?plum:leaf)+pine(317,128,.96)+(k===1?'':person(165+n*28,146,berry,1.64))+track(0,n+3,6),
      ['人物移动，远山不动。','人物隐藏，背景仍完整。','人物和远山都随滑块移动。'][k]+(b?'当前为傍晚背景。':'当前为白天背景。')]],
    depth:q=>['沿直路把远处物件前后移动，再打开辅助线。图中两件实物假定同高。',[R('远端深度',1,6,4,'格'),C('辅助线',['开','关'])],([n,k])=>{
      const prop=(z)=>place(180-110*z,45+130*z,q?pine(0,0,2):line(0,0,0,-91,ink,5)+dot(0,-93,12,gold,ink,2),z),z=1-n*.13;
      return [board(sky)+rect(0,45,360,155,mint)+path('M180 45L63 200H297Z',slate)+repeat(7,i=>{const u=1/(i+1);return line(180,45+133*u,180,45+152*u,paper,6*u)})+
        (!k?line(180,45,48,200,plum,1.6,'5 3')+line(180,45,312,200,plum,1.6,'5 3')+dot(180,45,5,berry)+tag(180,19,'消失点',87):'')+
        prop(z)+prop(1),'此时远处'+(q?'树':'灯')+'的图上高度约是近处的 '+Math.round(z*100)+'%。'+(k?'比较两物件所占高度。':'虚线指向同一个点。')];
    }],
    rotate:()=>['转动杯身，看看杯把在哪些角度被遮住，又在哪些角度能看清外轮廓。',[R('转角',0,360,0,'°',15),C('提示',['正面视图','加俯视图'])],([a,k])=>{
      const s=Math.sin(a*Math.PI/180),c=Math.cos(a*Math.PI/180);
      const handle=oval(163+54*s,87,27*Math.abs(s)+5,27,'none',plum,9);
      return [board()+ (c>=0?handle:'')+path('M107 47H219L209 134Q163 150 117 134Z',iris,plum,2)+oval(163,47,56,15,mist,plum,2)+
        oval(163,47,47,10,plum)+flower(163,94,.8)+(c<0?handle:'')+(k?dot(294,54,30,mist,plum)+line(294+27*s,54-27*c,294+46*s,54-46*c,plum,7):'')+track(0,a,360),
        '杯把'+(c>.95?'位于背面，容易被挡住。':c<-.95?'来到正面，与杯身重合。':'向'+(s>0?'右':'左')+'侧伸出。')+'转角 '+a+'°。'];
    }]
  });

  const craft=[
    ['shape-paper-or-clay-for-a-three-dimensional-form','clay','怎么做一团圆泥',0,'搓圆能得到饱满的形体，压扁后更像片。立起的纸树则需另查底脚。'],
    ['shape-paper-or-clay-for-a-three-dimensional-form@arts.shape-paper-or-clay-for-a-three-dimensional-form.pep-art2l-p41-basic','clay','压扁还是团圆',0,'比较高度和宽度。材料相同，团、搓、压会形成不同形状。'],
    ['shape-paper-or-clay-for-a-three-dimensional-form@arts.shape-paper-or-clay-for-a-three-dimensional-form.pep-art1u-p13-transfer','clay','碗上的细提手',1,'把细长泥条弯出需要的弧度，保留两端的连接处。'],
    ['choose-between-coiled-and-slab-built-clay-parts','clay','平整书包和小罐',2,'泥板利于形成平面，连续泥条一层层叠起适合表现盘筑痕迹。'],
    ['choose-between-coiled-and-slab-built-clay-parts@arts.choose-between-coiled-and-slab-built-clay-parts.q1','clay','让泥碗上宽下窄',3,'随盘筑逐层略微加大每一圈的直径，观察口沿与底部的关系。'],
    ['choose-between-coiled-and-slab-built-clay-parts@arts.choose-between-coiled-and-slab-built-clay-parts.q2','clay','平板和弯提带',2,'前后大片可用泥板，弯曲提带可另做泥条。还要检查接合处。'],
    ['model-a-clay-form-and-compare-retained-traditional-features','pot','两只耳朵装在哪里',0,'同时对照把手位置、耳形与接缝。要验证实际牢固程度还需看小样。'],
    ['model-a-clay-form-and-compare-retained-traditional-features@arts.model-a-clay-form-and-compare-retained-traditional-features.q1','pot','保留纹样检查接口',1,'纹样相同不等于握持方便。接缝先对准，再用同条件小样比较牢固程度。'],
    ['match-a-pottery-fragment-by-edge-and-pattern','pot','拼回缺角的陶罐',2,'断口吻合后还要核对纹样的走向。看不清的位置保留疑问。'],
    ['distinguish-observed-fragments-from-an-imagined-restoration','pot','补出的一耳如何标注',3,'左耳实存不代表右耳必然对称。补画处用虚线标为推测。'],
    ['distinguish-observed-fragments-from-an-imagined-restoration@arts.distinguish-observed-fragments-from-an-imagined-restoration.q1','pot','枝尖上原来有什么',4,'邻枝叶形是推测的参照。缺失部位不能用实线冒充观察所得。'],
    ['distinguish-observed-fragments-from-an-imagined-restoration@arts.distinguish-observed-fragments-from-an-imagined-restoration.q2','pot','背面新资料改变了什么',5,'新图若推翻原先的对称假设，保留版本和依据，再修改推测层。'],
    ['read-process-evidence-in-a-traditional-craft-object','weave','条纹怎样交替出现',0,'沿一条纸带逐个交叉点检查上下关系，不能只凭颜色猜编法。'],
    ['choose-a-craft-material-by-bending-and-texture@arts.choose-a-craft-material-by-bending-and-texture.q1','weave','纸条能弯过交叉点吗',1,'穿插需要可弯折的材料。粗糙程度、柔韧性要分别用材料小样核实。'],
    ['use-cutting-and-weaving-to-make-a-small-craft@arts.use-cutting-and-weaving-to-make-a-small-craft.q1','weave','找出纸带跳过的一格',2,'交替穿插既要看一上一下，还要看相邻行是否错开。松角另查末端固定。'],
    ['preserve-the-key-process-when-making-a-traditional-craft-sample@arts.preserve-the-key-process-when-making-a-traditional-craft-sample.q1','weave','核验重复编织工序',3,'先找第一个破坏交替规律的交点，改一处再沿同一方向复查。'],
    ['explain-a-realistic-way-to-support-craft-transmission-in-a-short-talk','weave','从成品追到手艺过程',4,'成品照保存外观。增加穿插顺序、材料说明和示范记录，才能帮助后来者复做。'],
    ['explain-a-realistic-way-to-support-craft-transmission-in-a-short-talk@arts.explain-a-realistic-way-to-support-craft-transmission-in-a-short-talk.q1','weave','为传习者留下几步记录',4,'工序图展示动作次序。还应注明示范来源和关键操作，记录学习者的复做反馈。'],
    ['transfer-a-texture-by-rubbing-or-printing','press','叶脉的高低怎样留痕',0,'覆纸轻拓使起伏显现。压印靠着色面转印，两种方法的用色位置不同。'],
    ['transfer-a-texture-by-rubbing-or-printing@arts.transfer-a-texture-by-rubbing-or-printing.pep-art2l-p31-basic','press','试拓看纹理',0,'观察凹凸表面与覆盖纸的接触。换样时保持用纸与试拓方式相同。'],
    ['transfer-a-texture-by-rubbing-or-printing@arts.transfer-a-texture-by-rubbing-or-printing.r102-basic','press','找出压印不全的位置',1,'着色不足、接触不全都可能使印迹缺漏，每次只改变一个条件再试。'],
    ['transfer-a-texture-by-rubbing-or-printing@arts.transfer-a-texture-by-rubbing-or-printing.pep-art1u-p16-basic','press','重复印同一个纹样',1,'保持版面与着色条件，观察多次转印能否保留相同特征。'],
    ['plan-print-and-sculpture-tests-by-material-and-join-behavior','press','粗绳和纸带的纹理',2,'同样的墨量和压力下，纹理差异才较能对应材料表面的差异。'],
    ['shape-an-art-surface-by-stamping-and-inking-a-relief-plate','press','凸面着红，凹线留白',3,'只给凸面涂色，凹线对应纸上留白。如果凹槽也积色，白线会变窄或消失。'],
    ['shape-an-art-surface-by-stamping-and-inking-a-relief-plate@arts.shape-an-art-surface-by-stamping-and-inking-a-relief-plate.q1','press','蓝地里的白色小路',4,'要留白的部分做成凹槽，四周凸面着色。试印后检查凹槽是否积色。'],
    ['reveal-a-light-underlayer-by-scratching-a-dark-art-surface','scratch','从夜空里显出一条路',0,'刮开处显底色，没刮开的地方保留面层。要换路的颜色，先比较不同底纸。'],
    ['use-cutting-and-weaving-to-make-a-small-craft','window','让花朵牵上手',0,'连续花样需保留正好连在一起的纸桥，剪断桥会分成独立的几块。'],
    ['preserve-the-key-process-when-making-a-traditional-craft-sample','window','小花和外框相连吗',1,'先查花瓣有没有纸桥连到外框，确认连通后再加细节。'],
    ['leave-connected-bars-when-designing-a-paper-window','window','透过花窗能看到什么',1,'空处显出窗后景物，留下的纸条既要构成花样也要连接窗口。'],
    ['leave-connected-bars-when-designing-a-paper-window@arts.leave-connected-bars-when-designing-a-paper-window.pep-art2u-p41-basic','window','换底纸检查镂空',2,'换色后能透出底色的是空隙，留下的花瓣要与外框保持实际连接。'],
    ['align-paired-parts-on-a-folded-paper-model','bilateral','两边手臂一样高吗',0,'先对齐肩部和折线，再看左右末端是否重合，不能只比较长度。'],
    ['align-paired-parts-on-a-folded-paper-model@arts.align-paired-parts-on-a-folded-paper-model.q1','bilateral','对折检查纸飞机',1,'保持机身中线不动，翼尖不重合时分别检查两边的宽度与起折位置。'],
    ['keep-the-hinged-part-of-a-folded-paper-model-free-to-move','hinge','纸门为什么还能打开',0,'保留作铰接的折边，其他边按图示切开。折线与剪线承担不同作用。'],
    ['keep-the-hinged-part-of-a-folded-paper-model-free-to-move@arts.keep-the-hinged-part-of-a-folded-paper-model-free-to-move.pep-art1u-p20-basic','hinge','纸片关节卡在哪里',1,'若连接处被整个粘住，活动范围会受限。只改关节处再试。'],
    ['keep-the-hinged-part-of-a-folded-paper-model-free-to-move@arts.keep-the-hinged-part-of-a-folded-paper-model-free-to-move.q1','hinge','纸人怎么抬手',2,'活动处需要既能转动又保持连接。折线若被完全剪断就无法带动手臂。'],
    ['keep-the-hinged-part-of-a-folded-paper-model-free-to-move@arts.keep-the-hinged-part-of-a-folded-paper-model-free-to-move.q2','hinge','纸脚为什么要折出来',3,'小脚向外展开能增加接触范围。能否站稳还取决于上部的重量分布。'],
    ['test-a-v-fold-pop-up-through-opening-and-closing','hinge','立体书两页如何带动纸桥',4,'两只粘贴脚要分别随两页运动，合书还需核对纸片能否收进书页。'],
    ['place-joints-on-a-paper-figure-for-a-readable-action','hinge','纸板人的活动关节',2,'活动点应落在两段相接处，让上臂和前臂可以相对转动。'],
    ['reuse-a-visible-motif-in-a-new-image','pattern','尖角变成小旗',0,'沿用尖角与重复关系，添加圆点或转向时，仍要能认出借用的特点。'],
    ['reuse-a-visible-motif-in-a-new-image@arts.reuse-a-visible-motif-in-a-new-image.pep-art1u-p9-basic','pattern','卷起的纹样做书签',1,'保留卷曲方向等可见特征，说明借用了哪处细节，又怎样改变用途。'],
    ['reuse-a-visible-motif-in-a-new-image@arts.reuse-a-visible-motif-in-a-new-image.q1','pattern','一排云纹如何变化',1,'先保留弯曲走向，再改变大小或排布。改动后检查能否看出与原来相同的部分。'],
    ['compare-formal-choices-and-give-evidence-for-an-art-critique','pattern','重复中有一处对比',0,'形状重复和局部颜色对比可以同时存在。检查镜像关系时不能只数图形。'],
    ['compare-formal-choices-and-give-evidence-for-an-art-critique@arts.compare-formal-choices-and-give-evidence-for-an-art-critique.r705-p12-basic','pattern','花边是重复还是镜像',2,'沿同方向重复和沿轴反射是两种关系。观察每朵花的侧枝朝向，再解释变化。'],
    ['keep-a-turning-paper-toys-hub-centred-and-free','rotor','偏心还是被夹住',0,'偏心时外缘到轴的距离不一。若轴心已合适而仍不转，再检查夹紧和摩擦。'],
    ['keep-a-turning-paper-toys-hub-centred-and-free@arts.keep-a-turning-paper-toys-hub-centred-and-free.pep-art2u-p7-basic','rotor','风车绕哪里转',1,'转动时轴心位置不变，叶片上的标记沿圆周移动。'],
    ['balance-a-small-art-toy-by-adjusting-one-side','balance','给两边装饰找平衡',0,'同一重物离支点越远，转动作用越大。只改变一侧的位置再比较。'],
    ['test-join-and-support-in-a-built-sculpture','stand','先查接缝还是底脚',0,'整体倾倒先查支撑范围，只有头部松动则重点查颈部。两类问题不能混在一起。'],
    ['test-join-and-support-in-a-built-sculpture@arts.test-join-and-support-in-a-built-sculpture.pep-art4u-p49-basic','stand','骨架放得稳吗',1,'先比较同样重心位置下的支撑范围，再单独改变上部位置。实际作品需用小样复核。'],
    ['test-join-and-support-in-a-built-sculpture@arts.test-join-and-support-in-a-built-sculpture.q1','stand','怎样支撑又不挡住正面',2,'底部站稳后再查插接深度和正面遮挡。支架过宽也可能挡住重点部位。'],
    ['plan-print-and-sculpture-tests-by-material-and-join-behavior@arts.plan-print-and-sculpture-tests-by-material-and-join-behavior.q1','stand','接口松还是整个不稳',3,'逐个检查不同接头。比较材料时让尺寸、负载和插入深度保持一致。'],
    ['use-an-artwork-revision-log-to-persist-through-material-or-media-problems','stand','手臂下垂如何留样',3,'保留同一姿态和观察角度，比较接口变化，必要时增加侧面记录。'],
    ['use-an-artwork-revision-log-to-persist-through-material-or-media-problems@arts.use-an-artwork-revision-log-to-persist-through-material-or-media-problems.q1','stand','侧面不稳怎样修正',0,'先记录重心与底面位置，再针对一个可疑部位修改。保留原样便于复查。']
  ];
  function vase(x,y,offset,details=0){
    const part=path('M34 -30Q74 -38 63 -8Q58 6 41 14','none',clayDark,8);
    return place(x,y,warp(0,0,-1,1,part)+(details===1?place(0,offset,path('M34 -30Q74 -38 63 -8Q58 6 41 14','none',slate,3).replace('<path','<path stroke-dasharray="4 4"')):details===2?'':place(0,offset,part))+
      path('M-34 -49H34L28 -32Q63 -7 32 51H-32Q-63 -7 -28 -32Z',clay,clayDark,2)+oval(0,-49,34,7,butter,clayDark,2)+
      repeat(2,i=>line(-38,-3+i*15,38,-3+i*15,ivory,4))+repeat(5,i=>dot(-28+14*i,5,3,plum)));
  }
  const dashed=(x,y,u,v,c=plum)=>line(x,y,u,v,c,2,'6 4');
  const guide=(art)=>art.replaceAll('<path ','<path stroke-dasharray="5 4" ');
  perType(craft,{
    clay:q=>['左边留一团原泥。改变成形手法和变化程度，观察高低、宽窄与边缘。造型为轮廓示意。',[C('手法',['团圆','搓弯','压板','盘筑'],q),R('程度',1,4,3,'格')],([k,n])=>{
      const ball=(x,y,r,h)=>oval(x,y,r,h,clay,clayDark,2)+oval(x-r*.24,y-h*.41,r*.46,h*.27,'#f3a16f');
      const a=[ball(269,99,32+n*2,46-n*2),path('M215 118Q269 '+(76-26*n)+' 323 118','none',clayDark,19)+path('M215 117Q269 '+(76-26*n)+' 323 117','none',clay,15),
        place(269,103,path('M-56 -27H47L57 -16V26H-47L-56 15Z',clayDark)+rect(-56,-27,103,42,clay,2),.7+.1*n),
        repeat(n+2,i=>oval(269,134-13*i,34+i*5,13,clay,clayDark,2)+oval(269,133-13*i,26+i*5,7,clayDark))][k];
      return [split('原泥','成形结果')+ball(91,99,34,33)+a+track(1,n-1,3),['团成圆润的泥球。','细泥条弯成弧形。','压成较平的泥板。','叠起 '+(n+2)+' 层泥圈，观察开口。'][k]];
    }],
    pot:q=>['点选观察层，再移动右侧部件。虚线表示设想，实线表示本图有记录的部分。',[C('观察',q>=3?['现存','补绘','核查']:['比对','放大接缝']),R(q===2?'纹样偏移':'上下移动',-2,2,1,'格')],([k,n])=>{
      const d=n*11;
      if(q===4)return [board()+line(52,131,310,81,clayDark,7)+repeat(3,i=>line(98+77*i,123-i*15,98+77*i,76-i*15,clayDark,5)+(i!==1?leafShape(98+77*i,76-i*15,28,.9):k?place(d,0,guide(path('M175 61Q149 23 188 17Q204 42 175 61Z','none',plum,2))):''))
        +tag(254,126,k?'虚线为推测':'中枝残缺',135)+track(1,n+2,4),'中枝'+(k?'按邻枝形态试补，位置还需核查。':'没有完整记录。')+'试配偏移 '+n+' 格。'];
      if(q===2)return [board()+vase(92,82,0)+rect(98,66,25,34,shell,1)+frame(200,21,132,126)+repeat(2,i=>line(208,71+16*i,322,71+16*i,blue,4))+
        rect(240,53,44,52,clay,3)+repeat(2,i=>line(240,71+16*i+d*.62,284,71+16*i+d*.62,blue,4))+track(1,n+2,4),
        '断口尺寸固定。'+(n?'两道纹样尚有偏移。':'两道纹样已接续。')+(k?'近看右框接缝。':'查看整器与右框局部。')];
      const missing=q>=3;
      return [board()+vase(91,84,0,missing?2:0)+vase(264,84,d,missing?k===1?1:2:0)+
        tag(179,147,missing?['原样记录','虚线推测','仍须查证'][k]:k?'检查右耳接缝':'两耳比高低',126,mist)+track(1,n+2,4),
        missing?(k===1?'右侧补画是推测。':'缺损处没有完整记录。')+'试配偏移 '+n+' 格。':'右耳相对原样'+(n===0?'已对齐。':(n>0?'下移':'上移')+Math.abs(n)+' 格。')+(k?'观察接口是否落在器身上。':'先比较整体位置。')];
    }],
    weave:q=>['拖动把手逐条穿入纸带。试一处跳格，再对照上下相邻的交叉点。',[R('穿入',1,6,q===4?2:4,'条'),C('穿法',['上下交替','第三行跳格'],q===2?1:0)],([n,k])=>{
      const warpBand=(x,y,h)=>rect(x,y,24,h,teal,1,forest)+line(x+4,y+1,x+4,y+h-1,'#aff1da',1);
      return [board()+repeat(8,i=>warpBand(46+i*35,11,142))+repeat(n,j=>{const y=19+j*22;return rect(21,y,318,17,j%2?gold:blush,2,clayDark)+repeat(8,i=>((i+j)%2===0)!==(!!k&&j===2&&i===4)?warpBand(46+i*35,y-1,19):'')})+
        (k&&n>=3?dot(198,72,15,'none',berry,3):'')+track(0,n-1,5),'已穿入 '+n+' 条。'+(n<3?(k?'准备在第三条跳一格。':'继续采用交替穿法。'):k?'圈中一格越过了应有的交叉。':'上下两行的交叉方向相反。')];
    }],
    press:q=>['比较模板和纸上的显色。只改变一个试印条件，查看原先的留白是否还在。',[C('条件',['正常接触','局部漏印','凹处积色']),C('视图',['版与印迹','放大纸样'])],([k,h])=>{
      const mark=(x,plate)=>place(x,108,rect(-58,-44,116,88,plate?slate:q===4?blue:q===0?fog:clay,4)+
        (q===0?leafShape(-8,35,11,1.5,plate?leaf:paper):q===2?repeat(6,j=>line(-45,-35+j*13,45,-35+j*13,ivory,j<3?4:7,j<3?'3 3':'')):
        path('M-58 18Q-33 -43 -5 -3T58 -12','none',plate?night:k===2?clayDark:paper,8))+
        (q===0&&k===2&&!plate?rect(-22,-14,44,35,forest):'')+(q===2&&k===2&&!plate?rect(-45,-33,90,62,clayDark):'')+(!plate&&k===1?rect(7,-44,51,88,ivory,0):''));
      return [h?board()+place(180,-54,mark(0,false),1.46):split('起伏示意','纸上示意')+mark(91,true)+mark(269,false),
        ['观察纹样和空白的分布。','右侧接触不全，纹样缺了一块。','凹处出现颜色，纹样界限发生变化。'][k]+(h?'此时只看纸样。':'左右按同一图案比较。')];
    }],
    scratch:()=>['拖动进度，观察深色面层去掉后露出了什么。切换底纸再试。',[R('显出长度',0,12,7,'段'),C('底纸',['黄色','红色'])],([n,k])=>{
      const dots=Array.from({length:13},(_,i)=>[21+i*26,126-4*i+18*Math.sin(i*.75)]);
      return [board(night)+repeat(18,i=>dot(17+17*i,20+34*Math.abs(Math.sin(i*13)),1.5,ivory))+dot(315,34,15,ivory)+repeat(n,i=>line(...dots[i],...dots[i+1],k?'#ff8a73':gold,8))+track(0,n,12),
        '面层深蓝不变，已露出 '+n+' 段'+(k?'红色':'黄色')+'底纸。'];
    }],
    window:q=>['观察留下的纸和露出的底色。切换连接条，再模拟移走没有接到外框的部分。',[C('连接',['保留','断开']),C('检查',['平放','提起纸框']),C('背景',['蓝纸','窗外'],q%2)],([k,h,b])=>{
      const c='#bc3959';
      return [board(b?sky:blue)+(b?pine(187,154,2.5):'')+
        rect(49,17,262,167,'none',5,c,13)+(k&&h?'':repeat(3,i=>place(104+76*i,101,repeat(4,j=>place(0,0,oval(0,-19,13,20,c),1,90*j))+dot(0,0,9,b?sky:blue))))+
        (k?'':line(53,101,307,101,c,8)),(k?'已断开纸桥。':'纸桥贯通外框。')+(h?k?'提起后中间花样留在桌上。':'提起时中间花样跟着框走。':'平放时孤立部分也可能看似相连。')];
    }],
    bilateral:q=>['改变右侧部件，再沿中线试合。蓝色是左件，红色是右件。',[R(q?'翼宽变化':'高低变化',-3,3,2,'格'),C('状态',['展开','合看'])],([n,k])=>{
      const half=(x,y,s,c)=>warp(x,y,s,1,q?path('M0 -59L'+(77+(c===berry?8*n:0))+' 31L0 52Z','none',c,4):line(0,0,64,0,c,14)+dot(75,0,13,c));
      return [board()+dashed(180,7,180,153)+(q?'':rect(156,54,48,88,lilac)+rect(148,20,64,44,iris)+dot(167,42,4,paper)+dot(193,42,4,paper))+
        half(180,83,-1,blue)+veil(.72,half(180,83+(q?0:n*11),k?-1:1,berry))+track(0,n+3,6),
        (k?'两侧叠在同一边。':'两侧相对中线展开。')+(n?'端点仍相差 '+Math.abs(n)+' 格。':'两个部件对称。')];
    }],
    hinge:q=>['改变连接方式，拖动右侧部件。虚线标活动位置，断开的部分不再跟随。图示仅说明连接关系。',[C('接口',q===4?['两页各一脚','两脚在同页']:['可转动','被粘住','断开']),R('开合',0,6,3,'格')],([k,n])=>{
      const a=k===1?0:n*12,b=q===4;
      const art=b?frame(36,97,288,44)+line(180,97,180,141,plum)+line(84,111,180,105-a,iris,7)+line(180,105-a,k?140:276,111,iris,7)+dot(84,111,6,berry)+dot(k?140:276,111,6,berry):
        place(160,90,rect(-103,-29,103,58,lilac,4,plum,2)+place(k===2?26:0,k===2?17:0,rect(0,-27,96,54,leaf,3,forest,2)+star(62,0,.68),1,k===2?0:a*.68)+dashed(0,-32,0,32)+dot(0,0,6,gold,plum,2));
      return [board()+art+track(1,n,6),b?(k?'两脚在同一页，翻页未带动它。':'两页分别牵动一脚，纸桥随开合改变高度。'):['两片仍相接，转角 '+a+'°。','接口固定，不能随把手转动。','两片断开，不能由原关节带动。'][k]];
    }],
    pattern:q=>['把同一个形重复排开，试着让右半边翻转，再改一处颜色。',[C('排列',['重复','左右镜像']),R('变色位置',1,8,5,'号')],([k,n])=>{
      const item=(x,i,c)=>warp(x,96,k&&i>3?-1:1,1,q===0?path('M-17 22V-24L16 -4L-17 7Z',c,ink)+dot(-7,-6,4,gold):q===1?path('M-16 17Q24 11 12 -12Q0 -25 -8 -6Q-9 5 2 1','none',c,7):flower(0,-5,.78,c)+line(-12,31,0,10,forest,3));
      return [board()+rect(6,40,348,101,mist)+repeat(8,i=>item(31+i*42,i,i+1===n?orange:plum))+dashed(178,22,178,151)+track(1,n-1,7),
        '第 '+n+' 个形用橙色。'+(k?'轮廓左右镜像，单个变色使配色不完全对称。':'形的朝向一致，沿横向重复。')];
    }],
    rotor:q=>['拖动转角，比较轴心与叶片标记的运动。试试偏心和夹紧两种情况。',[R('试转',0,360,45,'°',15),C('安装',['居中','偏心','夹紧'],q?0:1)],([n,k])=>{
      const a=k===2?0:n;
      return [board()+line(180,85,180,183,slate,8)+dot(180,85,75,'none',fog)+
        place(180,85,place(k===1?17:0,0,repeat(4,i=>place(0,0,path('M0 0L-25 -53Q4 -66 29 -48L17 -3Z',[iris,teal,blush,gold][i],ink),1,i*90))+dot(0,-42,6,paper,ink,2)),1,a)+dot(180,85,8,gold,ink,2)+track(0,n,360),
        ['轴心在中心，白点绕轴转。','轴心偏离中心，叶尖到轴的距离不同。','夹得太紧，改变试转刻度也不转。'][k]+'当前转过 '+a+'°。'];
    }],
    balance:()=>['用相同小球表示相同重量。左边两个球，右边改变数量。移动左边，观察支点两侧的转动作用。',[R('左臂距离',1,6,2,'格'),R('右边球数',1,4,2,'个')],([n,k])=>{
      const d=3*k-2*n;
      return [board()+path('M155 146L180 91L205 146Z',teal,ink)+place(180,90,line(-138,0,138,0,plum,7)+repeat(13,i=>dot(-126+i*21,0,2,paper))+
        repeat(2,i=>dot(-n*21,-11-i*15,8,orange,ink))+repeat(k,i=>dot(63,-11-15*i,8,gold,ink)),1,Math.sign(d)*12)+dot(180,90,6,paper,ink)+track(0,n-1,5),
        '左侧 2 × '+n+' = '+2*n+'，右侧 '+k+' × 3 = '+3*k+'。'+(d>0?'右侧下沉。':d<0?'左侧下沉。':'两侧平衡。')+'角度仅示方向。'];
    }],
    stand:q=>['改动支撑宽度，看看重心投影是否仍在底面内。再单独检查连接。这是正面静态示意。',[R('支撑半宽',1,5,2,'格'),R('重心右移',0,5,3,'格'),C('接口',['对齐','松开'],q>1?1:0)],([n,k,h])=>{
      const x=122+19*k;
      return [board()+rect(122-19*n,136,38*n,16,plum)+line(122,135,x,89,iris,15)+
        line(0,155,360,155,slate,2)+dot(x,76,29,teal)+dot(x+h*28,29,18,gold,ink,2)+
        dashed(x,77,x,155,berry)+dot(x,77,7,berry,paper,2)+dot(x,154,5,berry)+tag(177,178,'红点投影 · '+(k<n?'在支撑内':k===n?'在边缘':'越过底脚'),220,mist),
        '红点表示设定的整体重心，投影'+(k<n?'落在支撑范围内。':k===n?'落在边缘，稍有扰动就可能倾倒。':'越过支撑范围，有倾倒趋势。')+(h?'另有一个接口偏离。':'接口已对齐。')];
    }]
  });

  // The actors are generic paper figures. Keyframes are for reading a pose,
  // not a reconstruction of any particular play or choreographic work.
  const stage=(w=0)=>board(night)+path('M75 0H135L216 151H10ZM225 0H285L350 151H144Z','#ffffff11')+
    rect(0,143,360,57,'#e3d7bf',0)+repeat(8,i=>line(33+i*40,144,6+i*49,200,'#c4b69c',1))+
    rect(0,0,9+w,144,berry,1)+rect(351-w,0,9+w,144,berry,1);
  function actor(x,y,s,c,a=0,g=0,dir=1,wide=1,look=0){
    const bend=Math.max(0,g)*9,hip=-35+bend,shoulder=hip-30,head=shoulder-17;
    const handPos=(f)=>[f*(13+29*Math.sin(a*1.25))*wide,shoulder+29*Math.cos(a*1.25)];
    return warp(x,y,s*dir,s,repeat(2,i=>{
      const f=i?1:-1,x=f*(10+wide*5);
      return line(0,hip,x/2+5*g,hip/2,ink,8)+line(x/2+5*g,hip/2,x,-3,ink,7)+line(x-3,-3,x+6,-3,paper,5);
    })+path('M-10 '+shoulder+'h20l5 34h-30Z',c)+repeat(2,i=>{
      const f=i?1:-1,[u,v]=handPos(f);
      return line(f*8,shoulder+3,u*.63,shoulder+(v-shoulder)/2,c,7)+line(u*.63,shoulder+(v-shoulder)/2,u,v,c,6)+dot(u,v,4.5,'#ffc897');
    })+dot(0,head,13,'#ffd0a0')+path('M-13 '+head+'q-3 -17 13 -16q13 0 14 12q-6 -5 -17 -1Z',ink)+dot(5+look*2,head,2,ink)+line(5,head+6,10,head+5,berry,1.4));
  }
  const performance=[
    ['script-a-dramatic-conflict-from-two-incompatible-goals','scene','两组都要用场地','争用场地','提出轮流使用','换到约定位置','角色目标要能相互牵制。把提议和对方的实际行动放在同一段，才能看出矛盾如何变化。'],
    ['organize-a-small-musical-script-around-role-purpose-and-entry','scene','误会为何消除','误以为来阻拦','看到同伴送来材料','接下材料并致谢','帮助行为让角色改变态度。在转折处补上看见、回应的动作，再请观众解释原因。'],
    ['copy-a-role-with-an-expression-and-gesture','scene','门口的一次探望','听到门外动静','慢慢探头查看','认出伙伴并迎接','动作速度、身体朝向和表情一起说明角色的变化。试着先只改变其中一项。'],
    ['choose-role-prop-and-entrance-for-a-small-scene','scene','小船出发的配合','船手就位','同伴递来船桨','船手示意出发','道具不能遮住交接的手。先看关键动作，再约定第二位何时给出提示。'],
    ['record-performed-gesture-and-music-cue-in-an-opera-scene','scene','把转身与提示接起来','进入场地','角色转身','接唱的提示出现','把动作、唱念和提示的发生先后写入同一记录。这里仅用文字标示，不重放唱段。'],
    ['evaluate-and-rework-a-role-in-a-composite-performance','scene','身体朝向告诉观众什么','想留又准备离开','停步回望同伴','转回同伴身边','角色的语言和身体朝向有时会矛盾。固定台词，只改回望时点，再让观众复述。'],
    ['turn-a-stage-role-objective-into-an-observable-action','scene','丢了书的人在做什么','藏起空书袋','犹豫后看向伙伴','走近请求帮助','把遮掩、犹豫、请求变成能执行的动作，不能只写抽象的情绪。'],
    ['revise-a-short-play-into-a-performable-written-script','scene','把转折写成能排练的动作','甲先到约定处','乙出示新线索','甲转身走向乙','记明场次、角色、位置、动作与触发线索。修改时标出哪一步改变。'],
    ['compare-opera-conventions-and-write-a-viewing-note','scene','少道具如何交代空间','定步观察','按约定步态转身','手势交代方向','这里用自编动作说明线索。判断具体剧种、行当、程式还要有注明来源的观演记录。'],
    ['choose-role-prop-and-entrance-for-a-small-scene@arts.choose-role-prop-and-entrance-for-a-small-scene.pep-music-g1b-65-basic','scene','谁先离开谁再进场','先交代事情','说话者离开','下一角色登场','后一个角色过早出现会分散注意。明确上场提示，先保留观众要看的动作。'],
    ['evaluate-and-rework-a-role-in-a-composite-performance@arts.evaluate-and-rework-a-role-in-a-composite-performance.q1','scene','为什么停在门口','走到门边','听见伙伴的提示','停步回看伙伴','只增大声音不一定能交代停步原因。调整动作与提示的衔接，再按同一问题复看。'],
    ['storyboard-a-character-decision-with-shot-size-and-sound','scene','把人物的选择拍出来','发现遗落物品','看见寻物的同伴','决定归还并递出','交代触发事件后再拍决定和表情，观众才容易解释人物为何改变行动。'],
    ['agree-on-scene-rules-and-roles-for-a-drama-game','cast','图书室里轮流找失物','找失物者','管理员','闭馆前的图书室','固定地点和任务，每轮轮换两位演员和一位观察者。检查每个人是否都进入过情境。'],
    ['agree-on-scene-rules-and-roles-for-a-drama-game@arts.agree-on-scene-rules-and-roles-for-a-drama-game.q1','cast','站牌倒下以后谁来观察','等车人','同伴','站牌被风吹倒的车站','轮换角色不改变共同地点和事件。观察者还要记录一处可改动作。'],
    ['teach-in-role-and-compare-solutions-through-educational-drama','role','旧戏台保留还是改建','犹豫的居民','提出理由','比较取舍','良心巷让两边给出不同意见。需要查证史料时还可以赋予学生策展顾问等专家身份。'],
    ['plan-a-forum-theatre-event-with-an-audience-intervention','role','义演取消以后','作决定者','追问动机','尝试别的行动','坐针毡让观众向角色追问。剧场论坛邀请观众试演替代行动，再比较后果。'],
    ['teach-in-role-and-compare-solutions-through-educational-drama@arts.teach-in-role-and-compare-solutions-through-educational-drama.q1','role','怎样核查展览资料','来访馆长','给出证据','顾问回应','教师入戏引入情境，专家外衣让学生承担研究者职责。讨论选择时再听不同立场。'],
    ['plan-a-forum-theatre-event-with-an-audience-intervention@arts.plan-a-forum-theatre-event-with-an-audience-intervention.q1','role','食堂里怎样减少浪费','用餐者','提出建议','按建议复演','追问要围绕虚构角色与情境。论坛要让建议变成可执行的行动，再看情节如何变化。'],
    ['compare-spoken-theatre-versions-through-stage-evidence-and-history','gesture','两版答话前的转身',0,'评述记录演出版本、场次与动作，分清看见的转身时点和对人物态度的解释。'],
    ['compare-spoken-theatre-versions-through-stage-evidence-and-history@arts.compare-spoken-theatre-versions-through-stage-evidence-and-history.q1','gesture','剧本与演出版本怎样对照',1,'创作时间、首演、当前演出版本各有日期。动作证据只能用于所看的版本。'],
    ['use-breath-diction-and-tone-to-show-a-role-intention','gesture','同一句话的两种态度',2,'看停顿、眼神与身体朝向。要核对尾字清晰度还需实际听辨，不能由表情代替。'],
    ['mime-an-invisible-object-with-consistent-space-and-weight','box','看不见的箱子',0,'两个角色要在同一时刻、同一高度摸到相应的把手，假定道具才像同一个物体。'],
    ['keep-an-identifying-action-and-tool-when-drawing-a-worker','box','手有没有接到工具',1,'工具位置和双手的动作共同交代人物正在做的工作。用苗和移栽工具补足情境。'],
    ['keep-an-identifying-action-and-tool-when-drawing-a-worker@arts.keep-an-identifying-action-and-tool-when-drawing-a-worker.pep-art2l-p39-basic','box','给书贴上编号',2,'把编号贴纸放到手和书相接的位置，观众才能从动作读出工作内容。'],
    ['block-stage-entries-using-distance-angle-and-audience-view','block','高布景后如何出场',0,'候场时遮住人可以有用。独白时要让表情落到无遮挡的位置，并检查进出路线。'],
    ['block-stage-entries-using-distance-angle-and-audience-view@arts.block-stage-entries-using-distance-angle-and-audience-view.q1','block','对话时怎么露出后排',1,'保留人物相互朝向，将前后站位横向错开，再检查转场是否相撞。'],
    ['rehearse-a-full-dance-with-safe-props-and-sight-lines','block','扇面会挡住谁',2,'从观众角度看扇面展开的全过程，不能仅凭定格照判定整段都无遮挡。'],
    ['rehearse-a-full-dance-with-safe-props-and-sight-lines@arts.rehearse-a-full-dance-with-safe-props-and-sight-lines.q1','block','小舞台的转身与定格',2,'缩小扇面动作并调整站位，再从后排核查关键造型能否看清、停留是否足够。'],
    ['stage-and-revise-a-complete-short-dance-with-a-scene-map','formation','一支小舞的进入与收束',0,'把每段开始位置、转换提示和最后造型记入脚本，复排时单查收束是否可读。'],
    ['use-basic-dance-steps-in-a-song-scene','formation','从一列到两列',1,'先约定共同切换点，再缩小不必要的移动，给角色留下完成动作的时间。'],
    ['coordinate-a-short-dance-formation-from-shared-cues','formation','聚拢和花朵绽放',2,'收拢与展开方向相反，但都需要共同提示。留意路径相交和到达的先后。'],
    ['coordinate-a-short-dance-formation-from-shared-cues@arts.coordinate-a-short-dance-formation-from-shared-cues.q1','formation','从两列到三角形',3,'转换时标明每个人的起点和终点，再查是否在同一拍挤到同一点。'],
    ['stage-and-revise-a-complete-short-dance-with-a-scene-map@arts.stage-and-revise-a-complete-short-dance-with-a-scene-map.r232-dance-p93-basic','formation','从侧边进入中央',4,'复排记录应有提示拍、方位与落点。比较两版只改变转换提示，才容易解释差异。'],
    ['adapt-a-representative-dance-combination-to-stage-space','pose','组首伸展与组末收步',0,'动作发生在组首还是组末会改变观感。改编要注明观察来源，不凭几个动作确定地域风格。'],
    ['compare-dance-and-drama-gestures-before-imitation','pose','同样向前怎样区分',1,'观察重复的拍点和对情境的反应。表演类别需结合场景、行动目的等证据。'],
    ['compare-dance-shape-with-transitions-and-musical-dynamics','pose','从抬手到定格',2,'连续伸展需要在中间时点保持方向，避免把两段连贯变化切成彼此无关的动作。'],
    ['compare-dance-vocabulary-from-two-contexts','pose','短促脚步和连续手臂',3,'先描述身体哪个部位怎样动，再补表演场合。不能只凭一个姿态概括一种文化。'],
    ['adapt-a-representative-dance-combination-to-stage-space@arts.adapt-a-representative-dance-combination-to-stage-space.q1','pose','小空间保留动作特点',4,'缩小位移或动作幅度时仍可保留时点、方向与收步特点，再查互相遮挡。'],
    ['compare-dance-vocabulary-from-two-contexts@arts.compare-dance-vocabulary-from-two-contexts.q1','pose','低位顿步和连贯移步',3,'服装相同不一定舞步相同。比较重心、连续性和原来的表演情境。'],
    ['compare-dance-shape-with-transitions-and-musical-dynamics@arts.compare-dance-shape-with-transitions-and-musical-dynamics.q1','pose','同一终点的不同到达过程',2,'终点相同，逐渐打开与突然停住的过程仍有区别。要描述进入、延续和收束。'],
    ['perform-two-dance-styles-with-distinct-weight-and-phrasing','pose','重心起伏还是平稳移动',3,'观察头部和腰部高度随拍点的变化。要保留两类语汇的差别，不能只换服装。'],
    ['follow-dance-phrases-and-adjust-range-from-a-model','pose','侧移、收脚和停住',1,'先核对侧移、收脚和停住各在哪一拍，再根据可控范围调整幅度。'],
    ['follow-dance-phrases-and-adjust-range-from-a-model@arts.follow-dance-phrases-and-adjust-range-from-a-model.q1','pose','换向时怎样保留拍点',4,'先固定重心转换的时点，再调整伸展幅度。图示只比较形态，不要求模仿极限。'],
    ['perform-two-dance-styles-with-distinct-weight-and-phrasing@arts.perform-two-dance-styles-with-distinct-weight-and-phrasing.q1','pose','屈伸与轻巧移步',3,'观察每拍屈伸时头部高度的变化，与连续移步分开练习后再对照。']
  ];
  const actors=['甲','乙','丙'];
  perType(performance,{
    scene:(a,b,c)=>['沿三格场记移动，试着拿掉中间的提示。观察动作是否还能解释转折。',[R('场记',1,3,2,'格'),C('转折',['保留线索','拿掉线索'])],([n,k])=>{
      const clue=n===2&&!k,x=[79,120,161][n-1];
      return [stage()+tag(180,22,n===2&&k?'提示缺失':[a,b,c][n-1],278)+actor(x,144,.95,orange,n===2&&k?0:n*.43,0,n===1?-1:1)+
        (n===1?'':actor(252,144,.92,teal,clue?1.45:.47,0,-1))+(clue?star(184,80,.85):'')+track(0,n-1,2,55,175,250),
        '第 '+n+' 格，'+(n===2&&k?'关键提示被拿掉了。':[a,b,c][n-1]+'。')+(k?'把开头和结果相连，观众还读得出原因吗？':'留意另一人的位置和回应。')];
    }],
    cast:(a,b,c)=>['每轮有两位演员和一位观察者。推进轮次，再换一种轮值办法。',[R('轮次',1,3,1,'轮'),C('规则',['轮换三人','固定观察者'])],([n,k])=>{
      const roles=[a,b,'观察员'],ids=k?n===2?[1,0,2]:[0,1,2]:[n-1,n%3,(n+1)%3];
      return [stage()+tag(180,21,c,248)+repeat(3,i=>actor(61+119*i,118,.78,[teal,orange,iris][ids[i]],i===2?.1:.83)+tag(61+119*i,143,actors[ids[i]]+' · '+roles[i],112))+track(0,n-1,2),
        '本轮'+actors[ids[2]]+'观察，'+actors[ids[0]]+'和'+actors[ids[1]]+'表演。'+(k?'丙一直没有换上场。':n===3?'三人都完成过一次观察和两次表演。':'下一轮交换职责。')];
    }],
    role:(a,b,c)=>['切换角色和观众的任务。沿箭头看先由谁发起，随后是回答问题还是用行动试演。',[C('任务',[b,c]),C('交流',['观众发起','角色回应'])],([k,n])=>{
      return [stage()+actor(92,145,.96,teal,n?1.37:.4)+actor(265,145,.96,orange,n?.3:1.37,0,-1)+lineArrow(n?137:224,84,n?224:137,84,gold,4)+
        tag(180,24,k?c:b,181)+tag(91,173,a,130)+tag(267,173,k?'参与试演':'观察者',128),n?(k?'把建议化为具体行动，再看局面如何变化。':'由角色说明理由，留下未解决的问题。'):'先由观众'+(k?'建议一个替代行动。':'提出与角色目标相关的问题。')];
    }],
    gesture:q=>['两版固定同一角色。改变转身和停顿的时点，分别记下动作证据与自己的解释。',[R('场记',1,5,2,'格'),C('乙版',['先停顿','立即转身'],q%2)],([n,k])=>{
      const a=n>=2,b=n>=(k?2:4);
      return [stage()+repeat(2,i=>{const on=i?b:a;return actor(62+179*i,145,.94,teal,on?1.24:0,0,on?1:-1)+actor(133+179*i,145,.8,orange,.25,0,-1)+tag(90+179*i,23,i?'乙版':'甲版',91)})+track(0,n-1,4),
        '第 '+n+' 格，甲'+(a?'已回应':'仍背向对方')+'，乙'+(b?'已回应。':'仍背向对方。')+(q===2?'猜一猜语气，再向表演者求证。':'先写下你看到的不同。')];
    }],
    box:q=>['对准两个角色的手部高度，再暂时隐藏道具。看手势是否仍能交代同一处物件。',[R('右手高低',-2,2,1,'格'),C('道具',['显示','隐去'])],([n,k])=>{
      const obj=[rect(139,84,82,48,clay,3,ink)+line(180,85,180,130,butter,3),rect(140,87,80,32,clay)+blossom(180,88,.56),rect(140,71,80,47,lilac,2,plum)+tag(180,93,'03',39)][q];
      return [stage()+actor(96,146,1,orange,1.37)+actor(264,146,1,teal,1.37+.29*n,0,-1)+dashed(126,77,234,77,gold)+(k?'':obj)+track(0,n+2,4),
        (n===0?'两手在相近高度。':'右侧手与左侧高度不同。')+(k?'道具已隐藏，检查动作本身。':'比较动作和'+['箱子','幼苗','书的编号'][q]+'的位置。')];
    }],
    block:q=>['正面观察。拖动前排位置，再展开道具，检查后排的脸和关键动作有没有被挡。',[R('前排位移',-4,4,0,'格'),C('遮挡物',q===2?['合扇','开扇']:['演员','高布景'],q===0||q===2?1:0)],([n,k])=>{
      const x=180+n*32,obstacle=q!==2&&k?rect(x-38,29,76,116,plum)+star(x,75,1):
        actor(x,150,1.19,orange,.32,0,-1)+(q===2&&k?place(x,100,path('M0 0L-68 -58Q0 -112 68 -58Z',blush,berry,1.5)+repeat(7,i=>line(0,0,-65+i*22,-58-24*Math.sin(i*Math.PI/6),berry,1))):'');
      const hidden=Math.abs(n*32)<(q===2&&k?39:k?38:15);
      return [stage()+actor(180,129,.94,teal,1.11)+obstacle+track(0,n+4,8),
        '前后中心相差 '+Math.abs(n)+' 格。'+(hidden?'后排面部附近有遮挡，试着错开。':'中心已错开，还要看手势和走位。')];
    }],
    formation:q=>['俯视舞台。白点是起点，彩色圆点是演员。拖动拍点并延迟一位的出发提示，看谁还没到位。',[R('拍点',1,8,5,'拍'),C('提示',['一起出发','末位晚两拍'])],([n,k])=>{
      let at=0;
      const art=board(night)+repeat(5,i=>line(21,19+30*i,339,19+30*i,slate,1,'3 4'))+repeat(6,i=>{
        const row=i%2,j=Math.floor(i/2),start=q===4?[28+j*43,40+69*row]:q===1?[38+55*i,67]:[39+139*j,31+96*row];
        const end=q===2?[180+60*Math.cos(i*Math.PI/3),77+53*Math.sin(i*Math.PI/3)]:q===3?[[180,20],[136,73],[224,73],[92,125],[180,125],[268,125]][i]:[112+j*68,52+49*row];
        const f=Math.min(1,Math.max(0,(n-1-(k&&i===5?2:0))/6));if(f===1)at++;
        const [x,y]=end.map((v,j)=>v*f+start[j]*(1-f));
        return dashed(...start,...end,fog)+dot(...start,4,paper)+dot(...end,13,'none',leaf,1.2)+dot(x,y,10,i===5?gold:i%2?blush:mint)+dot(x,y,3,ink);
      })+track(0,n-1,7);
      return [art,'第 '+n+' 拍，有 '+at+' 人到达目标。'+(k?'金色的第六人比其他人晚两拍。':'所有人按同一提示开始。')];
    }],
    pose:q=>['观察同一组四拍的两种处理。拖动到中间拍，比较手臂、脚步和重心的变化。',[R('拍点',1,4,2,'拍'),C('乙版',['连贯','停顿','低位屈伸'],q===3?2:1),C('幅度',['较小','展开'],q===4?0:1)],([n,k,m])=>{
      const amp=m?1:.65,f=n/4,t=k===1?(n<=2?.25:1):f,g=k===2?n%2?.9:.3:0;
      return [stage()+tag(78,20,'甲 · 连贯',136)+tag(272,20,['乙 · 连贯','乙 · 顿开','乙 · 屈伸'][k],136)+actor(56+f*49,146,1.03,teal,2*f*amp,0,1,amp)+
        actor(237+49*t,146,1.03,orange,2*t*amp,g,1,amp)+dashed(19,110,341,110,paper)+track(0,n-1,3),
        '第 '+n+' 拍。'+(k===2?'乙版重心随拍点上下变化。':k===1?'乙版先停后迅速打开，甲版逐拍展开。':'两人的手臂连续展开。')+(m?'当前幅度较大。':'已缩小动作幅度。')];
    }]
  });

  // A silent storyboard. Cues, voice and track labels are editorial timing
  // marks on a diagram. No song, performance or recording is embedded.
  const films=[
    ['plan-hand-drawn-or-object-animation-through-exposure-and-preview','frames','花苞怎样慢慢开放',0,'相邻帧保持花心和背景位置，逐渐增大花瓣展开程度。差得太远的两帧之间可补画过渡。'],
    ['make-a-stop-motion-scene-with-small-orderly-moves','frames','从左向右的小圆点',1,'按位移方向给帧排序。若中间跨距过大，补入更小的移动再看。'],
    ['make-a-stop-motion-scene-with-small-orderly-moves@arts.make-a-stop-motion-scene-with-small-orderly-moves.pep-art1u-p28-basic','frames','从蹲下到落地',2,'表现一次跳跃，要让蹲下、离地、最高点和落地有顺序地衔接。'],
    ['plan-hand-drawn-or-object-animation-through-exposure-and-preview@arts.plan-hand-drawn-or-object-animation-through-exposure-and-preview.q1','frames','从直线变成波纹',3,'让相邻帧的波幅逐步变化，保持背景稳定，再判断转折是否有意。'],
    ['edit-a-stop-motion-story-with-frames-and-holds','frames','幼苗到开花的分镜',4,'先核对成长先后，关键画面可适当多停留。拖动时相同画面跨越更多格代表延长。'],
    ['edit-a-stop-motion-story-with-frames-and-holds@arts.edit-a-stop-motion-story-with-frames-and-holds.q1','frames','门口停一下再出发',5,'用相同姿态延长停留，背景位置固定，避免静止部分无意跳动。'],
    ['keep-a-few-observed-stages-in-an-illustrated-growth-record','frames','把植物变化画成观察卡',4,'动画里的中间帧可以补绘。真实观察卡缺少的日期只能留空或明确标为推想，不能当作观察。'],
    ['keep-a-few-observed-stages-in-an-illustrated-growth-record@arts.keep-a-few-observed-stages-in-an-illustrated-growth-record.q1','frames','豆苗怎样长出新叶',6,'观察卡应按记录的时间排序，注明每次看到的新芽和叶片数。示意过程不能代替实际观察。'],
    ['find-a-class-life-event-and-plan-shots-for-a-short-film','camera','先看图书角，再看递书',0,'让观众先辨认场地、人物关系，再放大交接动作。换地点要补足空间信息。'],
    ['choose-framing-and-camera-movement-for-a-short-film-exercise','camera','从操场到球的细节',1,'同一个场景放大后的景别不同。两张静帧不能单独证明镜头在两者之间连续移动。'],
    ['write-a-shootable-campus-script-using-long-shots-and-close-ups','camera','隔桌而坐与纸条特写',2,'全景说明两人位置，局部画面强调纸条。犹豫的持续过程还要给动作留足时间。'],
    ['write-a-shootable-campus-script-using-long-shots-and-close-ups@arts.write-a-shootable-campus-script-using-long-shots-and-close-ups.q1','camera','完整合作与卡片细节',2,'保留连续协作画面，再给改变的卡片局部。改编中虚构的情节要标清。'],
    ['choose-framing-and-camera-movement-for-a-short-film-exercise@arts.choose-framing-and-camera-movement-for-a-short-film-exercise.q1','camera','向右移动该留多少空间',3,'固定机位预留运动方向的空间。若需观察连续移动过程，可与跟随主体的视图对照。'],
    ['read-a-documentary-by-linking-framing-to-what-it-can-prove','camera','画框外的事情能下结论吗',4,'只能据画面描述本时段画框内的活动，不可概括整个学校全天的情况。分日期的材料需另标。'],
    ['design-a-stage-prop-to-serve-a-shared-theme','camera','让后排看清一棵树',5,'先从远处看大轮廓与背景对比，别让装饰遮住表演者的眼睛。'],
    ['design-a-stage-prop-to-serve-a-shared-theme@arts.design-a-stage-prop-to-serve-a-shared-theme.pep-art2l-p11-basic','camera','纸树挡住了什么',5,'保留必要的场景标志。道具可以调整大小或位置，不能让它持续挡住关键行动。'],
    ['read-music-function-in-stage-and-screen-scenes','sync','提示在角色进门之前还是之后','进门','提示',-2,'提示提前可让观众有所预期，落在行动之后更像回应。此处只比较时点。'],
    ['evaluate-music-under-the-same-stage-or-screen-action','sync','在同一转身上比提示','回头','提示',1,'保持画面和动作时点一致，只改一个条件再记录观众描述。听觉效果须实际听辨。'],
    ['edit-a-campus-montage-to-check-spatial-time-and-sound-continuity','sync','画面中的门已关上','关门','门响',1,'若本意是同时发生，先对齐关键点。删去画面片段后要复查后续各段是否整体错位。'],
    ['co-edit-a-sound-and-image-animation-with-shared-assets','sync','第一次触水在哪一格','触水','水声',-1,'起跳前补帧后，画面触水时点会后移。相应提示也应跟着移动，再复查版本。'],
    ['evaluate-music-under-the-same-stage-or-screen-action@arts.evaluate-music-under-the-same-stage-or-screen-action.q1','sync','调整转身所在的时点','转向','提示',2,'先核对动作与提示的相对位置。不能只凭这一条证据判断剧种、角色或表现效果。'],
    ['edit-a-campus-montage-to-check-spatial-time-and-sound-continuity@arts.edit-a-campus-montage-to-check-spatial-time-and-sound-continuity.q1','sync','进门时刻有提示吗','进门','提示',-3,'有意先给提示与无意错位不同。跨日剪辑还要标出日期，不把不同日子当作连续实况。'],
    ['co-edit-a-sound-and-image-animation-with-shared-assets@arts.co-edit-a-sound-and-image-animation-with-shared-assets.q1','sync','道具接触是不是同一格','接触','对应声',-2,'比较接触帧和对应提示，先改相对位置。替换素材时保留各层版本。'],
    ['compare-stage-and-screen-music-against-movement-and-dialogue','sync','钟声与画面里的门','门外画面','钟声',0,'舞台的提示可以让人想象场外空间，录像还能直接切到门外。要分别记录声与画证据。'],
    ['compare-stage-and-screen-music-against-movement-and-dialogue@arts.compare-stage-and-screen-music-against-movement-and-dialogue.q1','sync','先有提示再切雨景','雨景','雨声',-2,'声音先行是可设计的衔接。是否掩盖采访还须检查清晰度，不能只看时点。'],
    ['evaluate-an-everyday-music-event-and-participant-role','sync','队伍什么时候进场','入场','集合提示',-1,'记录发出提示到队伍开始行动的时间，再结合实际队员反馈，不能只凭提示出现就认定有效。'],
    ['construct-a-documentary-sequence-from-observation-and-interview@arts.construct-a-documentary-sequence-from-observation-and-interview.q1','sync','切到工序图后采访仍继续','切换工序','采访结束',2,'采访可以延续到下一幅画面。需标明说话者、画面来源和拍摄日期，不能据此认定两者同时拍摄。'],
    ['compare-two-clip-orders-and-review-an-internet-ready-cut','edit','空场与人群的前后顺序','空操场','人群出现','先空场再出现人群可暗示聚集，反过来更像散场。分享前核对发布副本的顺序。'],
    ['compare-two-clip-orders-and-review-an-internet-ready-cut@arts.compare-two-clip-orders-and-review-an-internet-ready-cut.q1','edit','同一手势指向哪里','指向花坛','指向书角','改变衔接的对象会改变对手势的理解。发布还要实际打开分享副本测试。'],
    ['construct-a-documentary-sequence-from-observation-and-interview','edit','图书角怎样恢复开放','整理场地','重新开放','先展示问题和整理，再核对开放结果。一次拍摄不能代表整个月，应对访谈另作查证。'],
    ['find-a-class-life-event-and-plan-shots-for-a-short-film@arts.find-a-class-life-event-and-plan-shots-for-a-short-film.r705-p36-basic','edit','小苗怎样站起来','雨后倒伏','支撑直立','先给出问题，再安排行动和结果。检查中间动作有没有讲明变化原因。'],
    ['compare-screen-adaptations-by-point-of-view-and-sequence','edit','观众什么时候知道答案','提前交代','末尾揭示','调整信息出现位置会改变观众比角色早知道还是晚知道。比较文本与影像时标明具体位置。'],
    ['compare-expressive-media-in-an-integrated-stage-scene','edit','是谁提示换场','人物手势','场地变化','动作、叙述和镜头转换都能交代场景。根据实际看到的手段描述，不能由题材代替。'],
    ['assemble-a-three-minute-class-film-and-a-role-handoff','budget','三分钟里的台前与后台',0,'交替呈现两个场地时可补共同时间线索。三分钟只约束总长，不能证明两场活动同时发生。'],
    ['assemble-a-three-minute-class-film-and-a-role-handoff@arts.assemble-a-three-minute-class-film-and-a-role-handoff.q1','budget','给关键内容留出时间',1,'先留足关键信息，再缩减无关片段。移交时另附素材版本、分工和许可说明。'],
    ['plan-and-review-a-campus-film-exhibition-with-permission-notes','version','课堂版能否改作全校展示',0,'用在班内的素材若要改为全校展示，应按目标范围核对许可或换成合适素材。片尾还要试读。'],
    ['plan-and-review-a-campus-film-exhibition-with-permission-notes@arts.plan-and-review-a-campus-film-exhibition-with-permission-notes.q1','version','校内版和公开版',1,'校内同意不自动包含公开发布，换用途要重新核实，使用的副本仍应保留来源与分工。'],
    ['verify-music-files-and-share-an-attributed-edit','version','为两版剪辑登记素材',0,'来源、原文件、使用范围与所用片段均应留档。改文件名不会扩大许可。'],
    ['verify-music-files-and-share-an-attributed-edit@arts.verify-music-files-and-share-an-attributed-edit.q1','version','改名后还知道来源吗',1,'不能只凭文件名确认出处。逐版保存原始记录、用途和授权范围，再检查分享对象。'],
    ['distinguish-study-copy-and-attributed-public-art-reuse','version','班展图片与公开展示',1,'临摹或引用应清楚标出来源。署名不等于已经取得目标用途所需的许可。'],
    ['differentiate-historical-film-records-from-dramatized-scenes','evidence','旧信里有蓝衣吗','旧信所记日期','表演中的衣色','两页转述同一访谈仍同源。服饰与心理等未经核实的细节应标明重演。'],
    ['differentiate-historical-film-records-from-dramatized-scenes@arts.differentiate-historical-film-records-from-dramatized-scenes.q1','evidence','档案照片与彩色重演','档案照片','演员重演','带档案号的旧照与当代演员重演应标明不同来源，角色动机还须独立材料。'],
    ['translate-attributed-archive-materials-into-an-historical-short','evidence','桥梁修缮的记录与补演','修缮记录','人群场景','修桥年代有记录不表示现场细节已有证明。重演须单独标注。'],
    ['translate-attributed-archive-materials-into-an-historical-short@arts.translate-attributed-archive-materials-into-an-historical-short.q1','evidence','旧校刊和补写的对白','校刊照片','补写对白','标明旧校刊期次、照片出处及口述者。补写对白属于改编，不当作原话。'],
    ['read-a-documentary-by-linking-framing-to-what-it-can-prove@arts.read-a-documentary-by-linking-framing-to-what-it-can-prove.q1','evidence','镜头记录与解释','修复动作','动机推想','区分画面直接显示的工序和对人物动机的解释。不同采访意见要分别注明来源。'],
    ['read-revolution-era-art-against-corroborated-history','evidence','作品描绘的时间和版本','表现的事件','作品的版本','并列作品图像、馆藏说明和历史资料。所画场景的时间不能当作作品创作或修改时间。']
  ];
  const smallFilm=(i,n,x,y,s=1)=>{
    const t=n/6,xx=-58+116*t;
    const art=[line(0,43,0,0,forest,5)+flower(0,-5,.33+t*1.33,blush),dot(xx,0,12,berry),
      place(xx,18-56*4*t*(1-t),oval(0,0,17,13,ivory,ink)+dot(10,-11,11,ivory,ink)+oval(7,-24,4,11,ivory,ink)+oval(16,-24,4,11,ivory,ink)+dot(14,-12,2,ink)),
      repeat(32,j=>line(-69+j*4,Math.sin(j*.38)*34*t,-65+j*4,Math.sin((j+1)*.38)*34*t,teal,3)),
      dot(0,30,5,ochre)+line(0,29,0,27-54*t,forest,3)+(n>1?leafShape(0,21,-46,.6):'')+(n>3?leafShape(0,11,41,.62):'')+(n>4?flower(0,-26,n===5?.38:.75,orange):''),
      rect(-23,-38,46,70,plum,2)+actor(xx,34,.64,teal,.78),
      line(0,30,0,19-54*t,forest,3)+repeat(n<2?0:n<5?2:4,j=>leafShape(0,20-22*Math.floor(j/2),j%2?57:-57,.59))][i];
    return place(x,y,art,s);
  };
  perType(films,{
    frames:q=>['拖动逐格查看。下排小图可以跳转，比较相邻帧，看看插入停留或少拍一格会怎样。',[R('播放格',1,7,3,'格'),C('安排',['连续','中段跳格','稍停再走'])],([n,k])=>{
      const seq=[[0,1,2,3,4,5,6],[0,1,2,5,5,6,6],[0,1,3,3,3,4,6]][k],frameNo=seq[n-1],jump=n===1?0:frameNo-seq[n-2];
      return [board(night)+rect(24,8,312,98,mist)+smallFilm(q,frameNo,180,62,.92)+repeat(7,i=>tap(0,i+1,
        rect(10+49*i,113,45,40,i===n-1?gold:fog,4)+smallFilm(q,seq[i],32+49*i,136,.26)))+track(0,n-1,6),
        '第 '+n+' 格对应原稿 '+(frameNo+1)+'。'+(n===1?'这是起点。':jump===0?'和上一格相同，形成停留。':jump===1?'与上一格连续。':'跳过了 '+(jump-1)+' 个中间状态。')];
    }],
    camera:q=>['在场景上移动取景框，再收紧画幅。半透明区域在框外，检查本次保留了哪些线索。',[R('取景',-3,3,0,'格'),C('画幅',['全景','中景','局部']),C('前景',['原样','移动'])],([n,k,m])=>{
      const w=[276,166,92][k],h=w*.46,x=180+n*(330-w)/6,y=87;
      const u=x-w/2,v=y-h/2,uu=x+w/2,vv=y+h/2;
      const shade=(a,b,width,height)=>rect(a,b,width,height,'#142343a8',0);
      const prop=q===1?dot(180,86,18,orange,ink):q===2?tag(180,86,'约定卡',66):rect(159,72,42,26,berry,2,paper)+line(180,73,180,96,ivory);
      let art=board(sky)+rect(0,117,360,83,leaf)+rect(28,34,299,81,mist)+repeat(6,i=>rect(36+48*i,43,37,42,paper,3))+
        (q===3?actor(94+m*134,136,1.04,teal,.31):q===4?repeat(3,i=>actor(91+83*i,134,.9,[iris,teal,orange][i],1.25)):q===5?place(180,103,path('M-49 -4Q0 6 49 -4L29 17H-27Z',plum)+path('M0 -5L0 -53L-33 -5Z',orange)):actor(132,137,1.13,teal,1.03)+actor(228,137,1.13,iris,1.03,0,-1)+prop)+
        pine(m?171:41,144,q===5?2.6:1.37);
      art+=shade(0,0,u,161)+shade(uu,0,360-uu,161)+shade(u,0,w,v)+shade(u,vv,w,161-vv)+rect(u,v,w,h,'none',1,paper,2)+
        line(x-5,y,x+5,y,paper,1)+line(x,y-5,x,y+5,paper,1)+track(0,n+3,6);
      const point=q===3?94+m*134:180,focus=point>u&&point<uu;
      return [art,['全景','中景','局部'][k]+'。'+(focus?'目标中心落在框内。':'目标中心已经出框。')+(m&&q!==3?'前景树靠近中央，注意遮挡。':'再查画框两侧的环境线索。')];
    }],
    sync:(a,b,base)=>['无声时间条。竖线表示重要画面，圆点表示另一条轨道上的事件。拖动圆点试出提前、同步和延后。',[R('提示偏移',-4,4,base,'格'),C('画面调整',['不变','前面添两格'])],([n,k])=>{
      const x=180+k*42,y=180+n*21,d=n-2*k;
      return [board()+repeat(13,i=>line(54+i*21,48,54+i*21,163,fog,1))+rect(16,54,328,33,mist)+rect(16,115,328,33,mint)+
        line(x,40,x,165,plum,3)+dot(x,70,7,plum)+line(y,94,y,156,jade,3)+grip(y,132,0,21)+
        tag(73,24,a,117,lilac)+tag(285,24,b,117,mint)+tag(180,178,d===0?'两个标记对齐':d>0?'提示晚 '+d+' 格':'提示早 '+(-d)+' 格',195),
        b+'相对'+a+(d===0?'同步。':d>0?'晚 '+d+' 格。':'早 '+(-d)+' 格。')+(k?'画面前面补了两格。':'画面位置未调整。')];
    }],
    edit:(a,b)=>['切换两格的先后，再查看交出的副本。注意观众先获得什么信息。',[C('剪辑顺序',['先甲后乙','先乙后甲']),C('副本',['跟随修订','仍是旧版'])],([n,k])=>{
      const names=[a,b];
      return [board()+repeat(2,row=>{
        const order=row&&k?0:n;
        return tag(52,49+row*98,row?(k?'旧副本':'已同步'):'剪辑',87,row?mint:mist)+repeat(2,j=>{
          const x=157+j*130,y=43+row*98,key=j^order;
          return frame(x-61,y-35,122,81,key?butter:sky)+actor(x+(key?-12:0),y+6,.43,key?orange:iris,key?1.35:.2)+(key?star(x+21,y-11,.58):'')+words(x,y+32,names[key],114);
        });
      }), '编辑版先看「'+names[n]+'」，再看「'+names[1-n]+'」。'+(k?(n?'交出副本仍是反向次序。':'旧副本恰好同序，调换剪辑试试。'):'当前两版次序同步。')];
    }],
    budget:q=>['给一个虚构的180秒短片分配时间。开场与收束共30秒，比较另两段的长度，调整超出部分。',[R(q?'次要画面':'台前',20,100,80,'秒',5),R(q?'重点画面':'后台',20,100,85,'秒',5)],([a,b])=>{
      const total=30+a+b;
      return [board()+repeat(3,i=>{const x=25+[0,30,30+a][i]*1.34,w=[30,a,b][i]*1.34;return rect(x,67,w,50,[plum,teal,orange][i],1)+words(x+w/2,98,[30,a,b][i]+'',w-3,paper)})+
        dashed(266.2,43,266.2,141,berry)+tag(266,28,'180 秒',94,blush)+tag(180,167,'合计 '+total+' 秒',167,mist),
        '合计 '+total+' 秒，'+(total>180?'超出 '+(total-180)+' 秒。':total<180?'还可以安排 '+(180-total)+' 秒。':'恰好三分钟。')];
    }],
    version:q=>['模拟素材卡上的约定。分别切换目标观众和记录状态，找出发布前需要再核对的部分。',[C('范围',['班内','全校','公开'],q+1),C('记录',['仅限本班','允许三种范围','来源缺失']),C('署名',['保留','遗漏'])],([n,k,h])=>{
      const ok=k===1||k===0&&n===0;
      return [board()+repeat(3,i=>tap(0,i,rect(10+116*i,18,108,115,i===n?mist:paper,5,i===n?plum:fog,2)+repeat(i+1,j=>actor(64+116*i+(j-i/2)*28,88,.56,[teal,orange,iris][j],.43))+
        tag(64+i*116,113,['班内','全校','公开'][i],93,i===n?lilac:fog)))+tag(180,165,ok&&!h?'示例登记已对应':'至少一项待查',238,ok&&!h?mint:butter),
        (k===2?'找不到来源。':ok?'约定范围涵盖本次用途。':'本次用途超出约定范围。')+(h?'署名栏为空。':'署名栏已填。')];
    }],
    evidence:(a,b)=>['假设只有左边的材料已查到原始记录。点选画面更换资料标记，再看两段能否分开辨认。',[C('画面',[a,b]),C('标记',['只写主题','分开标注'])],([k,n])=>{
      return [board()+repeat(2,i=>tap(0,i,frame(10+i*174,10,166,138,i?mist:ivory)+rect(19+i*174,17,148,71,i?lilac:fog)+
        (i?actor(269,86,.65,teal,1.3):rect(62,30,64,44,paper,2,slate)+repeat(3,j=>line(74,40+11*j,114,40+11*j,slate,1.3)))+
        words(93+174*i,109,i?b:a,150)+words(93+174*i,136,n?(i?'重演或解释':'已核材料'):'主题片段',150,n?plum:slate)))+
        tag(180,176,k?'正在检查右格':'正在检查左格',188,mint),
        (k?'右格含后来添加的表现或解释。':'左格有可查的原始记录。')+(n?'观众可以分清两类标记。':'只写主题不能显示二者来源差异。')];
    }]
  });

  const design=[
    ['compose-a-name-or-place-card-with-a-clear-layout','poster','从门口找导游席卡','导游组','小禾 · 一组','把组别与姓名放在清楚位置，装饰可以辅助识别。试读要回到实际观看距离。'],
    ['compose-a-name-or-place-card-with-a-clear-layout@arts.compose-a-name-or-place-card-with-a-clear-layout.q1','poster','相同插图怎样分组','校园讲解','小雨 · 二组','把名字和组别突出，不能只让插图不同。再请没见过席卡的人查找。'],
    ['organize-essential-information-in-a-school-event-design','poster','来访者能找到教室吗','造型小展','周五 · 二楼','标题吸引注意后，时间和地点也要读得清。补充楼层或教室名称再试读。'],
    ['adapt-a-poster-or-invitation-to-its-viewing-distance','poster','墙上海报与手中请柬','校园戏剧','午间 · 礼堂','海报要能远看抓住重点，请柬可容纳更多细节。两种都应方便找到时间地点。'],
    ['compose-an-illustrated-letter-around-readable-words','poster','感谢信的留白','谢谢帮忙','致志愿者','把小字放在简洁底色上。手机预览中还要检查按钮与正文是否互相遮挡。'],
    ['organize-essential-information-in-a-school-event-design@arts.organize-essential-information-in-a-school-event-design.r769-p71-basic','poster','走过走廊看书展','旧书交流','午休 · 书角','让时间地点与底色形成足够明暗差，再从走廊实际试读。'],
    ['organize-essential-information-in-a-school-event-design@arts.organize-essential-information-in-a-school-event-design.q1','poster','让浅底小字清楚','手工市集','周二 · 操场','保持文案不变，逐项改动字号和底色，再测试同一距离下能否看清。'],
    ['compose-an-illustrated-letter-around-readable-words@arts.compose-an-illustrated-letter-around-readable-words.q1','poster','花园背景上放一封信','春天来信','花园见闻','给文字留一块较安静的区域，避免枝叶纹理穿过字形。'],
    ['compose-an-illustrated-letter-around-readable-words@arts.compose-an-illustrated-letter-around-readable-words.q2','poster','让标题先被读到','家乡来信','小禾敬上','用字号、位置和留白区分题目和落款，再请收信人复述最先读到的内容。'],
    ['choose-and-revise-a-group-art-role-with-peer-feedback','poster','装饰太多会遮住主题吗','校园合展','二楼画室','小组并排保留两版，按同一试读任务比较。另记每位同学承担的修改。'],
    ['compare-two-prototypes-using-feedback-and-a-shared-rubric','poster','同样条件下试读','阅读角','轻声说话','固定距离和提示词，让同伴独立描述图标含义。模拟画面不能代替真实读者的反馈。'],
    ['compare-two-prototypes-using-feedback-and-a-shared-rubric@arts.compare-two-prototypes-using-feedback-and-a-shared-rubric.q1','poster','位置和主题都读得清吗','校园声景','安静区 · 东','读者能不能找到指定地点，比笼统说更漂亮更便于复查。新版要保留原先清楚的关键信息。'],
    ['sketch-a-functional-improvement-with-a-measurable-constraint','access','收纳盒的短笔能拿到吗','提取位置','盒口','先让短笔露出可拿的位置，再根据尺寸、材料和使用者反馈核查提手。'],
    ['notice-how-the-shape-of-a-daily-object-helps-its-use','access','笔盒的开口够大吗','取笔位置','盒口','日用品的开口尺寸要和手、物品相配。只有外观说明不足以验证容易取用。'],
    ['revise-a-daily-item-and-check-it-with-a-user','access','装饰别封住福袋口','纸条入口','袋口','先留出放入纸条和开合的空间，装饰改到其他位置再试用。'],
    ['revise-a-daily-item-and-check-it-with-a-user@arts.revise-a-daily-item-and-check-it-with-a-user.q1','access','借书盒的留口','借书入口','盒口','插入取出应顺畅。装饰留在不影响开口与识别的位置。'],
    ['revise-a-daily-item-and-check-it-with-a-user@arts.revise-a-daily-item-and-check-it-with-a-user.pep-art4u-p36-basic','access','未来车门的把手','握持空间','车门','需要留出手握把手、进出车门的空间，再让同伴按用途试读改稿。'],
    ['revise-a-daily-item-and-check-it-with-a-user@arts.revise-a-daily-item-and-check-it-with-a-user.pep-art1u-p32-basic','access','给书签加一朵花','书页插口','书角','保留能卡住书页的插口。把花移到外侧再检验能否套入、取下。'],
    ['read-a-worker-outfits-feature-through-the-job-it-supports','apron','围裙上的功能区',0,'工具放在手够得到的口袋，胸前姓名与抬手动作要能同时看清。'],
    ['read-a-worker-outfits-feature-through-the-job-it-supports@arts.read-a-worker-outfits-feature-through-the-job-it-supports.r705-p34-basic','apron','背心条带别被挡住',1,'花纹不能盖住预定的反光区域。图示只检查位置，材料实际效果仍需另查。'],
    ['read-a-worker-outfits-feature-through-the-job-it-supports@arts.read-a-worker-outfits-feature-through-the-job-it-supports.q1','apron','归还卡片放哪里',0,'口袋要能实际放进并取出还书卡，标注位置时还要交代用途。'],
    ['read-a-worker-outfits-feature-through-the-job-it-supports@arts.read-a-worker-outfits-feature-through-the-job-it-supports.q2','apron','导览员的姓名牌',2,'保留胸前识别区，检查抬手指路时姓名是否仍能辨认。'],
    ['balance-protection-use-and-material-in-package-design','wrap','纸车装盒不压轮',0,'留出车轮和取件空间，同时限制滑动。材料用量和防护效果需一起比较。'],
    ['balance-protection-use-and-material-in-package-design@arts.balance-protection-use-and-material-in-package-design.q1','wrap','三张卡片共用纸套',1,'纸套要能重复取用。翻转后若滑出，试加可开启的挡片，再检查材料用量。'],
    ['draft-a-scaled-sketch-or-model-for-a-school-space','plan','阅览区还留有通道吗','阅览区','座位','先画出通道、座位与需要保留的范围。实际比较要用同一比例。'],
    ['compare-a-community-layout-model-against-user-and-environment-evidence','plan','树旁的转弯余量','老树','休息凳','同时保留树木和车模通过的空间。示意只算横向间隙，还要核对转弯与现场尺寸。'],
    ['draft-a-scaled-sketch-or-model-for-a-school-space@arts.draft-a-scaled-sketch-or-model-for-a-school-space.gd-visual-p087-basic','plan','校园图上的通行比例','教学楼','活动台','同一比例下比较实际可走路线，直线距离不能替代绕开障碍后的路程。'],
    ['compare-a-community-layout-model-against-user-and-environment-evidence@arts.compare-a-community-layout-model-against-user-and-environment-evidence.q1','plan','增加座椅会挤掉什么','绿化带','座椅','保留植物保护范围，再检查出入口是否被新增座椅压缩。'],
    ['document-a-local-historic-site-and-test-a-protection-model@arts.document-a-local-historic-site-and-test-a-protection-model.q1','plan','入口排队不遮构件','老建筑','排队区','调查时分清现场观察与推测。在同一底图上比较通行、视线与原有构件保护。'],
    ['write-a-site-observation-note-with-separate-use-and-nature-clues','plan','树荫等候区如何摆放','树荫','等候区','点位和时段要有观察记录。方案仍要到现场核查遮荫、通行和植物保护。'],
    ['design-accessible-visual-communication-for-a-reported-need','map','先到哪里找平坡入口','校门','路口','平坡入口','找初到者按图试走，核验入口真实条件、分岔提示和目的地能否对应。'],
    ['choose-and-place-landmarks-for-an-illustrated-route-map','map','经过花坛再右转','校门','花坛','图书角','从画面下方出发，先到地标，再按行进方向右转。转向箭头应放在需要作决定的位置。'],
    ['choose-and-place-landmarks-for-an-illustrated-route-map@arts.choose-and-place-landmarks-for-an-illustrated-route-map.pep-art2u-p21-basic','map','公园到邮局','小公园','面包店','邮局','标出起点和关键转弯处，面对图上方时左转去往左侧。请同伴按箭头复述。'],
    ['design-accessible-visual-communication-for-a-reported-need@arts.design-accessible-visual-communication-for-a-reported-need.gd-culture-upper-p35-basic','map','在新生犹豫前给提示','南门','岔口','接待处','提示应出现在分路前或选择处。再观察同一任务下走错或停顿是否减少。'],
    ['document-a-local-historic-site-and-test-a-protection-model','map','会馆入口的临时指引','入口','中轴前','展室','历史空间的原有布局与当代路线分层记录。可在不接触原建筑的位置测试临时提示。'],
    ['plan-a-museum-route-from-an-art-viewing-question','map','两件把手怎样对照看','大厅','陶器厅','铜器厅','按要比较的细节选择展品和路线，出发前查开放情况。若闭馆要找可回答同一问题的替代品。'],
    ['plan-a-museum-route-from-an-art-viewing-question@arts.plan-a-museum-route-from-an-art-viewing-question.q1','map','有限时间先找目标展厅','入口','壶展甲','壶展乙','把能比较把手的展品列为核心目标，另核实展厅开放和往返时间。'],
    ['plan-a-museum-route-from-an-art-viewing-question@arts.plan-a-museum-route-from-an-art-viewing-question.q2','map','目标藏品借展怎么办','大厅','常设厅','替代展位','先核实替代展品能否回答同一个问题，再根据更新的展厅位置调整参观路线。'],
    ['analyze-input-feedback-and-aesthetic-choice-in-interactive-art','interactive','按钮变了，结果也变了吗',0,'即时反馈不同不等于最后结果一定不同。分别记录输入、即时变化与终点。'],
    ['analyze-input-feedback-and-aesthetic-choice-in-interactive-art@arts.analyze-input-feedback-and-aesthetic-choice-in-interactive-art.gd-culture-lower-p077-basic','interactive','滑动和自动循环',1,'保持显示环境不变，比较不动、慢动、快动三种输入。自动循环不一定读取了观众操作。'],
    ['analyze-input-feedback-and-aesthetic-choice-in-interactive-art@arts.analyze-input-feedback-and-aesthetic-choice-in-interactive-art.gd-science-p083-basic','interactive','输入越强线条越快吗',2,'输入强度为模拟量。改变一项再看同一时间内位移，避免同时改变底色。'],
    ['analyze-input-feedback-and-aesthetic-choice-in-interactive-art@arts.analyze-input-feedback-and-aesthetic-choice-in-interactive-art.q3','interactive','环幕自动播放算响应吗',1,'保持播放时点相同，再比较不同观众输入。只按时间变化的画面还不能说明发生了交互。'],
    ['analyze-input-feedback-and-aesthetic-choice-in-interactive-art@arts.analyze-input-feedback-and-aesthetic-choice-in-interactive-art.q4','interactive','小舟停靠哪里',3,'在相同起点更换选择，比较终点是否真的不同。先区分提示变化与实际路线变化。'],
    ['prototype-an-accessible-digital-art-exhibit-and-test-on-devices','interactive','两条路线都能选到吗',0,'最小原型应能选择和看到结果。这里可用键盘聚焦按钮并切换，验证当前选择是否可见。'],
    ['prototype-an-accessible-digital-art-exhibit-and-test-on-devices@arts.prototype-an-accessible-digital-art-exhibit-and-test-on-devices.q1','interactive','触屏和键盘也能改变画面吗',3,'不能只靠悬停提示。试用点击、触屏或键盘选择，确认结果反馈清楚可见。'],
    ['select-an-information-structure-for-a-cover-book-or-chart','layout','订口会压到标题吗',0,'装订时把标题移出订口。图表比较多选报名人数可用同一尺度的条形图，不能把人数当互斥份额。'],
    ['select-an-information-structure-for-a-cover-book-or-chart@arts.select-an-information-structure-for-a-cover-book-or-chart.q1','layout','活动册的标题和统计图',1,'封面和内页承担不同任务。对比活动人数时应统一图表的数值尺度。'],
    ['keep-a-counting-unit-consistent-in-a-class-picture-chart','legend','每个图形表示几人',0,'同一图表的图例要统一。图形个数乘每个所代表的人数，才是实际人数。'],
    ['design-food-picture-cards-with-a-shared-comparison-key','legend','同一分量下看食物图卡',1,'先统一食物分量，再按同一点数图例换算。不能只看圆点多就比较。'],
    ['tie-an-imagined-vehicle-feature-to-its-invented-setting','car','松软星球上的车轮',0,'宽轮可扩大与地面的接触范围。若环境设定变化，就要重新说明部件的用途。'],
    ['tie-an-imagined-vehicle-feature-to-its-invented-setting@arts.tie-an-imagined-vehicle-feature-to-its-invented-setting.q1','car','跨越星球地缝',1,'让模型图明确标出与缝隙有关的装置，再核对跨距。故事设定不能替代真实车辆验证。']
  ];
  design.forEach(row=>{if(row[1]==='map')row.splice(3,0,row[5]==='邮局'?1:0)});
  perType(design,{
    poster:(headline,sub)=>['保留同样的文字与插图，每次只切换一种排法。比较远看与近看时最先读到的内容。',[C('层级',['标题突出','信息突出','相同字号']),C('背景',['浅底浅字','留白深字'],1),C('预览',['近看','远看'])],([n,k,h])=>{
      const s=h?.67:1;
      return [board(mist)+place(180,99,frame(-140,-83,280,166,k?ivory:butter)+flower(-97,-44,.92,blush)+flower(105,40,.97,leaf)+
        words(0,-2,headline,190,plum,[29,16,20][n])+words(0,40,sub,170,k?night:ivory,[15,25,20][n])+line(-67,11,67,11,k?leaf:paper,2),s),
        (h?'远看缩略图。':'近看原样。')+(k?'深字配浅底。':'浅字与浅底接近。')+['标题较大。','第二行更大。','两行同样大小。'][n]];
    }],
    access:(a,b)=>['移动装饰，试着扩大开口。蓝色标记代表需要保留的功能区，检查两者有没有重叠。',[R('装饰位置',-3,3,0,'格'),C('所需开口',['窄','宽'])],([n,k])=>{
      const x=180+41*n,w=k?146:74;
      return [board()+rect(32,33,296,123,butter,12,ochre,2)+rect(180-w/2,44,w,44,blue,8)+
        tag(180,123,b+' · '+a,201,ivory)+flower(x,65,1.27,blush)+track(0,n+3,6,57,178,246),
        '装饰中心偏离中间 '+Math.abs(n)+' 格。'+(Math.abs(n)*41<w/2+27?'花朵仍与功能区相交。':'花朵已让开蓝色功能区。')];
    }],
    apron:q=>['横向移动花饰，再切换手臂状态，看看哪一处标记需要留出位置。',[R('花饰',-3,3,0,'格'),C('手臂',['放下','抬起'])],([n,k])=>{
      const y=[126,95,65][q];
      return [board(mist)+repeat(2,i=>line(i?230:130,56,i?301:59,k?15:127,orange,19))+path('M111 38L152 17Q180 52 208 17L249 38L233 66V150H127V66Z',plum)+
        tag(180,65,'小禾',64)+rect(128,88,104,14,gold,1)+rect(145,111,70,29,lilac,4)+dashed(149,116,211,116)+flower(180+n*24,y,.93,blush)+track(0,n+3,6),
        (k?'抬手时':'垂手时')+'重点观察'+['口袋','横向条带','姓名牌'][q]+'。'+(Math.abs(n)*24<[56,73,53][q]?'装饰仍在该区附近。':'装饰已让出这一位置。')];
    }],
    wrap:q=>['查看包装剖面。改变余量与挡片，在平放和翻转之间切换。位移仅示风险，不是跌落实验。',[R('边缘余量',0,4,1,'格'),C('挡片',['无','有']),C('试放',['平放','翻转'])],([n,k,h])=>{
      const w=80+n*12,y=h?54:105;
      return [board()+place(180,87,path('M-'+w+' -48V48H'+w+'V-48','none',plum,6)+(k?line(-w,-48,w,-48,iris,5):''),1,h?180:0)+
        place(180,h?92+(k?0:40):91,q?repeat(3,j=>rect(-70+j*4,-27+j*5,130,45,[teal,gold,blush][j],5,ink)):rect(-75,-10,150,26,teal)+rect(-35,-37,72,30,leaf)+dot(-43,20,15,ink)+dot(43,20,15,ink))+
        track(0,n,4),'余量 '+n+' 格。'+(h?k?'翻转时挡片限制滑出。':'翻转后物件可能滑出。':n<1?'取物的空隙较少。':'留出取物间隙还要检查晃动。')];
    }],
    plan:(a,b)=>['保持左侧保留区不变，移动右侧设施。中央虚线框是模型要通过的宽度，格数仅为教学例数。',[R('设施位置',1,6,2,'格'),C('通行物',['小模型','宽模型'])],([n,k])=>{
      const w=32+n*22,need=k?98:57;
      return [board()+repeat(15,i=>line(13+i*24,12,13+i*24,154,fog,1))+rect(12,15,90,139,mint,5,forest)+words(57,88,a,78)+
        rect(102+w,15,244-w,139,butter,4,ochre)+words(224+w/2,88,b,236-w)+
        rect(105,34,need,94,'none',3,w>=need+4?jade:berry,3).replace('<rect','<rect stroke-dasharray="5 4"')+
        lineArrow(105+need/2,109,105+need/2,54,w>=need+4?jade:berry,4)+track(0,n-1,5),
        a+'与'+b+'之间'+(w>=need+4?'能放下整段示意通道。':'还会挤占虚线通道。')+'当前选择'+(k?'较宽':'较窄')+'的模型。'];
    }],
    map:(dir,a,b,c)=>['从下方向上走到岔口，调整提示位置与箭头方向。路线为教学草图，不代表真实场馆。',[C('提示',['分路前','转弯后']),C('转向',['左转','右转'],dir)],([late,k])=>{
      const x=dir?62:298;
      return [board(mint)+path('M35 72H325M180 72V181','none',paper,28)+tag(180,179,a,120)+tag(180,24,b,103)+tag(x,26,c,110,mist)+
        dot(x,72,9,teal)+lineArrow(180,151,180,106,forest,3)+place(late?x:180,late?112:72,lineArrow(k?-21:21,0,k?21:-21,0,berry,4))+
        pine(36,147,.9)+pine(316,163,1.04),'箭头在'+(late?'到达支路后':'分岔决策处')+'，指向'+(k?'右边。':'左边。')+(k!==dir?'方向对应目标。':'方向偏离目标。')];
    }],
    interactive:q=>['改变输入，重复观察同一进度。对比跟随输入的版本与仅按固定进度显示的版本。',[C('输入',q===2?['弱','中','强']:q===1?['静止','慢滑','快滑']:['左岸','中间','右岸']),C('响应',['按输入','固定过程']),R('进度',0,4,3,'格')],([n,k,t])=>{
      const rate=k?1:n,x=180+(rate-1)*29*t;
      let art=board(night)+tag(180,24,'输入 · '+(n+1)+' 号',139,mist);
      if(q===1||q===2)art+=repeat(q===1?4+rate*9:9,i=>line(28+i*(q===1?13:15)+(q===2?t*rate*20:t*4),55,38+i*(q===1?13:15)+(q===2?t*rate*20:t*4),143,i%2?gold:leaf,5));
      else art+=repeat(3,i=>tap(0,i,rect(28+116*i,114,72,25,i===n?gold:lilac,5)))+place(x,94,path('M-31 -6H31L15 10H-15Z',teal)+path('M0 -8V-43L-22 -8Z',ivory));
      return [art+track(2,t,4),'输入第 '+(n+1)+' 档，'+(k?'输出仍按预设过程。':q===1?'显示 '+(4+9*n)+' 根线。':q===2?'线组右移 '+(n*t)+' 个单位。':'船位随选择和进度变化。')];
    }],
    layout:q=>['切换封面和内页。检查标题有无进入订口，比较同样两条数据在不同尺度下的效果。',[C('书页',['封面','图表'],q),C('排版',['原稿','修订'])],([n,k])=>{
      return [board()+frame(33,10,294,180,mist)+
        (n?repeat(2,i=>rect(65,53+69*i,(i?8:6)*(k?24:i?16:28),25,i?iris:teal)+words(176,45+69*i,(i?'乙 8 人':'甲 6 人')+' · 每人 '+(k?24:i?16:28)+' 格',231)):
        words(k?197:127,93,'校园作品集',221,plum,30)+flower(225,137,1.1,orange))+
        rect(33,10,26,180,slate,4)+repeat(6,i=>dot(46,25+i*29,4,ivory)),
        n?(k?'每人对应长度相同，8人条更长。':'同样一人对应长度不同，图上长短会误导。'):k?'标题与订口之间保留了空白。':'标题左边压进订口。'];
    }],
    legend:q=>['选择统一图例。改变第二张的记录口径，再核对单位是否相同。数值为练习例数。',[C('图例',['每点 2','每点 3']),C('口径',q?['均按100克','乙按50克']:['相同','乙另用每点 4'])],([n,k])=>{
      const d=n+2;
      return [board()+repeat(2,i=>{const t=i?12:6,z=i&&k&&!q?4:d;return tag(67,51+i*91,(i?'乙':'甲')+' · '+t+(q?' 克':' 人'),106,mist)+
        repeat(t/z,j=>dot(154+j*33,51+i*91,12,i?teal:iris))+words(223,86+i*91,(q?'每'+(i&&k?50:100)+'克 · ':'')+'每点代表 '+z+(q?'克':'人'),201)}),
        '甲 '+6/d+' 点，乙 '+12/(k&&!q?4:d)+' 点。'+(k?'两栏口径不同，应先统一。':'两栏可以按相同图例读数。')];
    }],
    car:q=>['切换故事中的地面条件，再改变车辆部件。观察设计是否回应设定。示意图不模拟真实受力。',[C('星球',['松软地面','有缝地面'],q),R('部件宽度',1,5,3,'格')],([k,n])=>{
      return [board(mist)+dot(280,39,20,gold)+rect(0,120,360,80,k?slate:clay,0)+(k?rect(138,120,84,49,night,2):'')+
        rect(94,63,172,43,teal,12)+rect(134,33,97,36,blue,16)+repeat(2,i=>dot(121+117*i,104,18,ink,paper,2))+
        (k?rect(180-13*n,119,n*26,9,gold,3):repeat(2,i=>rect(116+117*i-7*n,116,10+14*n,11,butter,3)))+track(1,n-1,4),
        k?(n*26>84?'辅助跨板探到缝隙两侧。':'跨板长度还不够搭到两侧。'):'模拟的轮下接触部件宽度为 '+n+' 格。'];
    }]
  });

  const motifs=[
    ['recombine-observation-into-representational-or-abstract-work','motion','把站台变成节奏线',0,'保留长度、方向和疏密的对比，去掉具体车厢也能组织节奏。请同伴指出哪里显得忙碌。'],
    ['compare-deformation-and-medium-to-convey-a-specific-idea@arts.compare-deformation-and-medium-to-convey-a-specific-idea.q1','motion','让路显得拥挤',1,'增加密度时保留共同的延伸方向，让人依旧看出路的走向。'],
    ['recombine-observation-into-representational-or-abstract-work@arts.recombine-observation-into-representational-or-abstract-work.pep-cu-24-transfer','motion','风从哪边吹来',2,'保留成排柳树共同倾斜的特点，简化枝叶时仍能传达风的方向。'],
    ['relate-a-paintings-plant-form-to-its-inscribed-verse','motion','花枝怎样低首又挺起',3,'把题句中的动作与花枝的弯曲和恢复联系起来。情感解释还要结合题句与周围物象。'],
    ['share-an-artwork-and-ask-about-a-choice','motion','用曲线说出一条路',4,'先指出小路的弯曲，再描述联想。向同伴提问时也可从颜色与形状的选择入手。'],
    ['select-realistic-or-exaggerated-forms-by-intended-expression','animal','急奔的长耳兔',0,'保留长耳与体形，把迈步的跨度夸大。动作夸张后仍应能识别原来的动物。'],
    ['select-realistic-or-exaggerated-forms-by-intended-expression@arts.select-realistic-or-exaggerated-forms-by-intended-expression.pep-art4u-p27-basic','animal','让小狗跃起',1,'观察稿要重视真实比例，强调跳跃时可改变伸展幅度。能否看出离地是动作证据之一。'],
    ['show-a-homes-or-animals-distinctive-outline-with-basic-shapes@arts.show-a-homes-or-animals-distinctive-outline-with-basic-shapes.pep-art2u-p29-basic','animal','三角形拼成耳朵',1,'在不改变身体主体的情况下，三角形的位置和腿的方向会改变辨认与动作感。'],
    ['identify-an-animal-by-distinctive-body-parts-in-a-simplified-image','animal','靠耳朵分清两个圆脸',2,'比较长耳和尖耳。即使颜色相同，保留几个有区别的轮廓也能帮助辨认。'],
    ['test-two-representations-and-prepare-a-shared-art-station@arts.test-two-representations-and-prepare-a-shared-art-station.q1','animal','比较写实和夸张草稿',0,'同一动物的不同表现可先保留比例，再挑一处变化。这里是轮廓示意，实际比例还要参照观察记录。'],
    ['recombine-observation-into-representational-or-abstract-work@arts.recombine-observation-into-representational-or-abstract-work.pep-cu-69-basic','shape','行走的鸟能省去哪些细节',0,'保留身体方向、腿的开合与鸟嘴等特征，再简化成线与形。'],
    ['turn-a-found-natural-shape-into-an-image-by-its-outline','shape','叶片拼成长颈鸟',0,'细长叶可提示颈的走向，宽叶可构成身体。先观察材料原形再决定摆法。'],
    ['turn-a-found-natural-shape-into-an-image-by-its-outline@arts.turn-a-found-natural-shape-into-an-image-by-its-outline.pep-art2l-p7-basic','shape','一双舒展的叶片翅膀',1,'保留长叶尖端和原有弯度。左右伸展的方向能改变振翅的感觉。'],
    ['turn-a-found-natural-shape-into-an-image-by-its-outline@arts.turn-a-found-natural-shape-into-an-image-by-its-outline.pep-art2u-p5-basic','shape','用细石与圆石拼出骆驼',2,'长石顺着颈部走向，小圆石组合出躯干和驼峰。保留材料原先的形态。'],
    ['turn-a-found-natural-shape-into-an-image-by-its-outline@arts.turn-a-found-natural-shape-into-an-image-by-its-outline.pep-art4u-p44-basic','shape','树枝人把手举起来',3,'分叉的地方可作为手臂与躯干的连接点。转动枝条试出举手姿态。'],
    ['identify-an-animal-by-distinctive-body-parts-in-a-simplified-image@arts.identify-an-animal-by-distinctive-body-parts-in-a-simplified-image.pep-art2l-p15-basic','shape','用长翅认蜻蜓',4,'细长身体与两对展开的翅比表面装饰更有辨识度。缩小后再检查。'],
    ['build-an-image-by-adding-lines-to-a-simple-print','imprint','从指印里找小鱼',0,'保留椭圆印痕，在两端分别添眼睛和尾巴，就能改变游动方向。'],
    ['show-a-homes-or-animals-distinctive-outline-with-basic-shapes@arts.show-a-homes-or-animals-distinctive-outline-with-basic-shapes.q1','imprint','圆和三角片拼小鱼',1,'三角片可作尾巴，鱼眼靠近另一端。左右换位后再判断鱼朝哪里游。'],
    ['build-an-image-by-adding-lines-to-a-simple-print@arts.build-an-image-by-adding-lines-to-a-simple-print.q1','imprint','拇指印怎样添成刺猬',2,'保留印痕作身体，沿背部添刺，再利用尖端表现鼻子。'],
    ['build-an-image-by-adding-lines-to-a-simple-print@arts.build-an-image-by-adding-lines-to-a-simple-print.q2','imprint','一只手印变成鱼',3,'用指印的一端表示尾部，再在掌心靠外一端添眼睛。不要把原有印痕全部盖掉。'],
    ['show-a-homes-or-animals-distinctive-outline-with-basic-shapes','house','把屋顶和墙身接起来',0,'两块形要在合适位置相接。按同一比例缩小两块，可以表现远处的小屋。'],
    ['show-a-homes-or-animals-distinctive-outline-with-basic-shapes@arts.show-a-homes-or-animals-distinctive-outline-with-basic-shapes.pep-art2u-p17-basic','house','风车房的轮廓',1,'调整高度时保留风车叶片和房顶的关系，让人认出特有外形。'],
    ['draw-a-name-by-turning-character-strokes-into-recognizable-images','logo','禾字怎样长出稻穗',0,'沿字形已有走向加稻穗。保留原来的主要笔画，再让同学试认。'],
    ['use-meaningful-details-to-design-an-award-symbol','logo','给照料幼苗的人一枚奖章',1,'主图应能说出获奖缘由。圆形外框可以保留，换掉不相关的装饰再试认。'],
    ['keep-a-school-emblem-identifiable-across-applications','logo','缩小后的社徽还看得清吗',2,'叶片与书页是共同识别特征。不同用品上的外框可以改变，但要检查缩小后的可辨性。'],
    ['read-a-public-sign-by-its-shape-and-lines','sign','图形和外框一起传达意思',0,'三角警示、红圈斜线和箭头有不同作用。这里的简图用于比较，不作为现场标准标识。'],
    ['read-a-public-sign-by-its-shape-and-lines@arts.read-a-public-sign-by-its-shape-and-lines.q1','sign','让走廊提示说清方向',1,'要提示行进方向，箭头比只画场所图形更明确。箭头方向必须符合现场。'],
    ['compare-deformation-and-medium-to-convey-a-specific-idea','stretch','投篮时手臂还能怎样表现',0,'把手臂和球的位置一起改变，可以突出向上的动作。改动后检查人物仍然能否辨认。'],
    ['focus-a-group-picture-on-the-people-and-their-occasion','stretch','靠近与团聚',1,'通过主角位置、人群朝向及背景颜色突出团聚。不改变人物关系时，可只改一处颜色试效果。'],
    ['curate-an-evidence-based-visual-exhibition-and-improve-it','hang','哪张展签属于哪幅画',0,'作品大小不同，先在合适视平线安排主要画面。展签应靠近对应作品并留出分隔。'],
    ['curate-an-evidence-based-visual-exhibition-and-improve-it@arts.curate-an-evidence-based-visual-exhibition-and-improve-it.gd-visual-p037-basic','hang','让观众看出改稿顺序',1,'依次标明初稿和修改稿，再写具体变化。请观众复述顺序，检查标记是否管用。'],
    ['curate-an-evidence-based-visual-exhibition-and-improve-it@arts.curate-an-evidence-based-visual-exhibition-and-improve-it.q1','hang','展签要解释模型解决了什么',2,'按展览问题组织不同媒介的作品。补上对应的方案目的和使用证据，再请观众试读。'],
    ['distinguish-folk-art-by-material-process-and-occasion','folk','剪出来还是印出来',0,'镂空让底色透出来，纸上印画则保留纸面。题材和颜色相近也可能工艺不同。'],
    ['distinguish-folk-art-by-material-process-and-occasion@arts.distinguish-folk-art-by-material-process-and-occasion.q1','folk','影偶、纸花与印画',1,'适合幕布后操演的影偶通常要有可动部件。静态外形之外还应查看结构与使用场合。'],
    ['trace-a-traditional-craft-to-its-community-use@arts.trace-a-traditional-craft-to-its-community-use.q1','folk','节日里的窗花',0,'能透出底色的镂空、保留的纸桥和贴窗使用的情境可以共同说明窗花特点。']
  ];
  perType(motifs,{
    motion:q=>['在原形与线稿之间切换，拖动幅度，检查方向、间隔或曲率的变化能否让人读出主题。',[R('变化',0,5,3,'格'),C('表现',['保留物象','简化线形'])],([n,k])=>{
      let art=board(q===4?mint:mist);
      if(q<2)art+=lineArrow(22,29,319,29,plum,2)+repeat(6+3*n,i=>{const x=24+i*303/(5+3*n),y=62+(i%3)*32;return k?line(x-8,y+7,x+7,y-7,i%2?berry:teal,3):rect(x-12,y-8,24,16,i%2?orange:blue,4)+dot(x-7,y+8,4,ink)+dot(x+7,y+8,4,ink)});
      else if(q<4)art+=repeat(4,i=>place(47+i*72,144,path('M0 0Q-9 -66 0 -105','none',forest,k?3:5)+
        (k?'':q===3?flower(0,-106,.75):repeat(4,j=>leafShape(0,-77+j*11,64-39*j,.62))),1,n*6));
      else art+=path('M173 153Q'+(167-22*n)+' 92 175 72T184 10','none',k?plum:clay,k?4:14)+(k?'':flower(241,107,1.23));
      return [art+track(0,n,5),['物象间隔与疏密','道路上的聚集程度','树的共同倾斜','花枝弯曲程度','小路弯曲程度'][q]+'调到 '+n+' 格。'+(k?'看简化后的主要方向。':'看物象之间的关系。')];
    }],
    animal:q=>['保留轮廓，再换耳朵或改变四肢伸展。两张图里什么决定了辨认，什么让动作更明显？',[R('伸展',0,4,2,'格'),C('耳形',['长耳','尖耳'],q%2)],([n,k])=>{
      const pup=(x,d,e)=>place(x,110-d*7,repeat(2,i=>line(i?-15:15,10,(i?-1:1)*(18+9*d),29-4*d,plum,8))+
        oval(-4,0,37,23,iris,plum)+dot(-41,-7,10,lilac,plum)+dot(29,-16,20,iris,plum)+
        repeat(2,i=>e?place(17+i*19,-28,path('M-8 0L0 -22L9 -2Z',plum)):oval(20+i*12,-45,6,24,plum))+dot(37,-20,3,paper)+dot(49,-9,4,ink));
      return [split('原形','改稿')+pup(86,0,q===1?1:0)+pup(259,n,k)+track(0,n,4),
        '改稿用了'+(k?'尖耳。':'长耳。')+(n?'身体离地，四肢向两侧展开。':'保持原地姿态。')];
    }],
    shape:q=>['转动其中一组形状。观察原料的长短、尖端和分叉怎样帮助认出对象。',[R('方向',0,4,2,'格'),C('阶段',['只看材料','组合完成'],1)],([n,k])=>{
      const a=n*19,stem=(x,y,h)=>place(x,y,oval(0,-33,11,37,q===2?slate:leaf,ink),1,h);
      let art=board(mist);
      if(q===3)art+=line(180,65,180,121,clayDark,7)+repeat(2,i=>place(180,84,line(0,0,0,-61,clayDark,6),1,(i?1:-1)*(122-a)))+(k?dot(180,43,20,gold,ink)+line(180,121,151,149,clayDark,5)+line(180,121,209,149,clayDark,5):'');
      else if(q===1||q===4)art+=repeat(q===4?4:2,i=>leafShape(180,83,(i%2?1:-1)*(35+a+Math.floor(i/2)*31),1.64,leaf))+(k?oval(180,92,q===4?6:19,46,plum)+dot(180,45,12,iris):'');
      else art+=oval(152,105,47,25,q===2?slate:leaf)+stem(186,99,a-15)+(q===2?dot(142,77,21,slate):'')+
        (k?place(186,99,dot(0,-67,14,plum)+path('M9 -71L35 -64L9 -61Z',gold),1,a-15)+line(131,122,129,149,ink,4)+line(170,122,185,149,ink,4):'');
      return [art+track(0,n,4),'方向调到第 '+n+' 格。'+(k?'组合后留意各部位的连接。':'先辨认材料的原有轮廓。')];
    }],
    imprint:q=>['在底形上逐步添加局部，再把方向反过来。观察哪一步最容易让人认出来。',[C('步骤',['底形','加眼睛','补齐外形'],1),C('朝向',['向左','向右'],q?1:0)],([k,d])=>{
      const shape=q===3?place(0,0,hand(0,0,1.8),1,-90):oval(0,0,q===1?38:61,38,gold,ochre,1.6);
      return [board(mist)+warp(180,103,d?1:-1,1,shape+(k>0?dot(q===1?19:29,-8,7,paper,plum,2)+dot(q===1?21:31,-8,3,ink):'')+
        (k===2?q===2?repeat(9,i=>place(0,0,path('M-7 -31L0 -61L7 -31Z',clayDark),1,-65+i*16))+dot(60,3,6,ink):q===3?path('M22 14Q33 29 39 9','none',plum,3):path('M-31 0L-91 -31V31Z',orange,ochre,2):'')),
        ['只留下基本形。','添上眼睛，提示朝向。','已经补上轮廓细节。'][k]+'当前设定朝'+(d?'右。':'左。')];
    }],
    house:q=>['移动三角屋顶，再改变墙身高度。保持顶部连接，比较高矮与轮廓。',[R('屋顶偏移',-3,3,1,'格'),R('墙高',1,4,2,'格')],([n,k])=>{
      const y=111-k*12,x=180+n*23;
      return [board(sky)+rect(0,151,360,49,mint)+rect(127,y,106,151-y,butter,1,ochre)+rect(164,117,32,34,clay)+place(x,y,path('M-60 0L0 -49L60 0Z',berry,plum)+
        (q?repeat(4,i=>place(0,-5,rect(0,-6,38,13,ivory,2,ink),1,i*90+25))+dot(0,-5,6,teal):''))+track(0,n+3,6),
        (n?'屋顶偏离墙身中线 '+Math.abs(n)+' 格。':'屋顶正好居中。')+'墙高第 '+k+' 格。'];
    }],
    logo:q=>['放大或缩小同一图案，再比较装饰前后还能看出什么。',[R('显示尺寸',1,5,4,'格'),C('细节',['主图','加装饰'])],([n,k])=>{
      const emblem=q===0?path('M25 -29L-22 -15M-34 -7H34M0 -22V36M0 -7L-32 25M0 -7L32 25','none',forest,5)+repeat(4,i=>oval(10-i*8,-27+3*i,4,7,gold)):
        q===1?blossom(0,33,.86):path('M-35 8Q-15 1 0 16Q15 1 35 8V32Q16 25 0 40Q-16 25 -35 32Z',teal,forest)+leafShape(0,15,26,1.17);
      return [board(mist)+place(180,81,dot(0,0,60,ivory,plum,3)+emblem+(k?repeat(8,i=>place(0,0,flower(0,-45,.43),1,i*45)):''),.19+n*.187)+track(0,n-1,4),
        '尺寸第 '+n+' 格，'+(k?'加入一圈装饰。':'只留识别图形。')+'让同伴描述第一眼看到了什么。'];
    }],
    sign:q=>['通过图形和外框辨认提示种类，再比较箭头方向。图形是新画的课堂草稿。',[C('图案',['注意','禁止触摸','指路'],q?2:0),C('方向',['原向','镜像'])],([k,n])=>{
      const symbol=k===2?lineArrow(-46,0,46,0,plum,8):k===1?dot(0,0,58,paper,berry,8)+hand(0,6,1.12,ink)+line(-39,-39,39,39,berry,8):
        path('M0 -70L-70 54H70Z',gold,ink,5)+line(0,-21,0,13,ink,9)+dot(0,32,6,ink);
      return [board()+warp(180,108,n?-1:1,1,symbol),k===2?'箭头指向'+(n?'左。':'右。'):k===1?'手、圆圈和斜线共同表示禁止触摸。':'黄色三角与感叹号提示注意。'];
    }],
    stretch:q=>['改变人物与周围形状的相对位置。再保持姿态不变，只切换背景。',[R(q?'间距':'手臂伸展',1,4,3,'格'),C('背景',['冷色','暖色'])],([n,k])=>{
      const a=n*.45;
      return [board(k?butter:sky)+(q?actor(180,140,1.13,iris,.34)+actor(180-36-22*n,139,.92,teal,.86)+actor(216+22*n,139,.92,orange,.86,0,-1):
        actor(165,144,1.26,iris,a)+dot(165+1.26*(13+29*Math.sin(a*1.25)),144+1.26*(-65+29*Math.cos(a*1.25))-13,14,orange,ink,2))+track(0,n-1,3),
        '第 '+n+' 档，'+(q?'人物间距':'伸手幅度')+'可独立于背景颜色变化。'];
    }],
    hang:q=>['以视平线为参照，移动展签。检查标题、展品与说明是否能一一对应。',[R('展签右移',0,4,2,'格'),C('信息',['只写序号','补充说明'])],([n,k])=>{
      const names=[['花枝','鱼群'],['起稿','改稿'],['拥堵位置','改进方案']][q];
      return [board(mist)+dashed(3,75,357,75)+frame(16,14,141,103)+frame(202,31,121,71)+blossom(88,106,.86)+fish(266,67,.89)+
        repeat(2,i=>tag(79+i*165+n*11,137,(i+1)+(k?' · '+names[i]:''),113))+track(0,n,4),
        '展签偏移 '+n+' 格。'+(k?'可以核对对应的文字线索。':'只看编号还需查找对应关系。')];
    }],
    folk:q=>['保持颜色相近，切换工艺对象和使用方式。看看背景能否透过，哪些部分会动。',[C('对象',['剪纸','影偶','印画'],q),C('状态',['静置','换底并操演'])],([n,k])=>{
      return [board(k?sky:butter)+(n===1?actor(180,167,1.38,berry,k?1.86:.44)+line(180,131,180,194,clayDark,4):
        (n===2?frame(83,14,194,170):'')+rect(104,24,152,150,'none',4,berry,8)+repeat(8,i=>place(180,99,oval(0,-42,16,35,berry),1,i*45))+dot(180,99,20,berry)),
        ['空隙显出背景，外框与花瓣相连。','可动影偶能随操演改变手势。','图案依附纸张，换底后纸面仍在。'][n]+(k?'此时背景为浅蓝。':'此时背景为浅黄。')];
    }]
  });

  return labs;
})();
