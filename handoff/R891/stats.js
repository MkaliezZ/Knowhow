// Recompute the active diagram from the controls. Each source exercise is independent of the exploration.
const stats891Labs=(()=>{
  const {labs,lab,choose:C,range:R,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,ivory,paper,
    rect:b,dot:d,path:p,line:l,place:at,txt:t,repeat:r,tap,grip,person}=projectLabKit('stats891');
  const cream='#fff7e8',green='#69b481',plum='#75598b',fog='#dae8e7',slate='#708f95',sand='#f6d997',night='#183d52',sea='#76bed5',red='#b84736';
  const add=([id,title],prompt,controls,draw)=>{
    if(labs[id])throw Error('Duplicate '+id);
    lab(id,title,'stats-891-'+id,prompt,controls,'核对过程',(values,show)=>{
      const [art,caption,lesson]=draw(...values,show);
      return [art,caption,lesson||caption];
    });
  };
  const txt=(x,y,s,w,c=ink,size=15)=>t(x,y,s,c,Math.min(size,w/Math.max(1,Array.from(String(s)).reduce((a,q)=>a+(/[㐀-鿿]/.test(q)?1.02:.67),0))));
  const panel=(x,y,w,h,c=paper,stroke='#bdd7d1')=>b(x,y,w,h,c,10,stroke,1);
  const tag=(x,y,w,s,c=mint,fg=ink,size=14)=>b(x-w/2,y-14,w,28,c,7)+txt(x,y+5,s,w-6,fg,size);
  const tabs=(i,k,words,y=177,x=180,w=340)=>words.map((s,j)=>tap(i,j,tag(x+((j+.5)/words.length-.5)*w,y,w/words.length-5,s,j===k?gold:sky))).join('');
  const rail=(i,n,min,max,y=175,x=43,w=274)=>{
    const unit=w/(max-min),u=x+(n-min)*unit;
    return l(x,y,x+w,y,fog,6)+l(x,y,u,y,teal,5)+grip(u,y,i,unit);
  };
  const ellipse=(x,y,a,h,c,s='none',k=1)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+h+'" fill="'+c+'" stroke="'+s+'" stroke-width="'+k+'"/>';
  const sin=Math.sin,cos=Math.cos,pi=Math.PI;
  const line=(dots,c=ink,w=2)=>p('M'+dots.join('L'),'none',c,w);
  const arrow=(x,y,u,v,c=teal,w=3)=>l(x,y,u,v,c,w)+at(u,v,p('M0 0L-10 -5L-8 0L-10 5Z',c),1,Math.atan2(v-y,u-x)*180/pi);
  const ring=(x,y,size=11,c=ochre)=>d(x,y,size+2,'none',paper,4)+d(x,y,size,'#ffcc6025',c,2.2);
  const sun=(x,y,a=15)=>d(x,y,a+6,'#ffdb7152')+r(10,i=>at(x,y,l(0,a+4,0,a+9,gold,3),1,36*i))+d(x,y,a,gold,ochre);
  const num=(x,k=3)=>Number(x.toFixed(k)),sum=a=>a.reduce((s,x)=>s+x,0),mean=a=>sum(a)/a.length;
  const range=(n,f=i=>i)=>Array.from({length:n},(_,i)=>f(i)),sorted=a=>a.slice().sort((x,y)=>x-y);
  const gcd=(a,b)=>b?gcd(b,a%b):a,frac=(a,b)=>{const g=gcd(a,b);return b===g?String(a/g):a/g+'/'+(b/g)};
  const pct=(a,b)=>num(a*100/b,2)+'%',poly=(points,c=paper,edge=ink,w=1.6)=>p('M'+points.join('L')+'Z',c,edge,w);
  const cold=[mint,sky,'#f3dfd3','#e1dcf0'],warm=[jade,blue,coral,plum],ABC=['甲','乙','丙','丁'];
  const tile=(x,y,w,h,s,c=paper,fg=ink,size=15)=>b(x-w/2,y-h/2,w,h,c,4)+txt(x,y+5,s,w-4,fg,size);
  const note=(line1,line2,line3,x=287,w=126)=>panel(x-w/2,16,w,128,ivory)+txt(x,44,line1,w-9)+txt(x,88,line2,w-9,jade,21)+txt(x,125,line3,w-9,ink,14);
  const stage=(art,pick,words,i=0)=>panel(8,7,344,147)+art+tabs(i,pick,words);
  const tally=(n,cols,x,y,col,unit=16,h=unit,kind='dot')=>r(n,i=>{
    const X=x+i%cols*unit,Y=y+Math.floor(i/cols)*h,c=col(i);
    return kind==='dot'?d(X,Y,Math.min(unit,h)*.35,c,slate,.6):b(X-unit*.44,Y-h*.44,.88*unit,.88*h,c,2,slate,.65);
  });
  const median=ordered=>(ordered[Math.floor((ordered.length-1)/2)]+ordered[Math.floor(ordered.length/2)])/2;
  const ratio=(n,m)=>n+'／'+m+' = '+frac(n,m);
  const windowed=(i,n,v,words,x,y,w)=>tap(i,(v+1)%n,tag(x,y,w,words[v],gold));

  // A dimension bit of 1, 2 or 4 changes length, vertical height or depth.
  // The hidden rear-left-bottom vertex is 6. Every edge occurs once.
  const edgeList=[1,4,2].flatMap((bit,k)=>range(8).filter(v=>!(v&bit)).map(v=>[v,v|bit,k]));
  function cuboid(w,h,z,fill,edge,faceTap,edgeTap,corner=-1){
    const P=range(8,i=>[24+(i&1?w:0)+(i&4?z:0),19+(i&2?h:0)+(i&4?0:z*.66)]);
    let art=[[0,1,3,2],[0,4,5,1],[1,5,7,3]].map((face,j)=>{
      const fig=poly(face.map(i=>P[i]),fill[j]||cold[j],slate,.8);return faceTap?faceTap(j,fig):fig;
    }).join('');
    for(const [u,v,j]of edgeList){
      const hidden=u===6||v===6,[col,width]=edge(u,v,j),bar=l(...P[u],...P[v],col,width,hidden?'4 5':'');
      art+=edgeTap?edgeTap(u,v,j,l(...P[u],...P[v],'transparent',17)+bar):bar;
    }
    return art+(corner>=0?ring(...P[corner],8):'');
  }
  add(["math.surface-outline-and-solid","区分实物整体与一个面的几何形状"],'点盒子的一个面，把它正对眼睛。拖动纸盒高度，比较正面、顶面和侧面的实际形状。',[C('面',['正面','顶面','侧面']),R('高度',2,6,4,'格')],(j,h)=>{
    const [x,y]=[[6,h],[6,3],[3,h]][j];
    return [panel(8,6,344,147)+cuboid(109,h*16,39,cold.map((q,i)=>i===j?gold:q),()=>[ink,1.5],(i,o)=>tap(0,i,o))+
      tap(0,(j+1)%3,b(277-9*x,75-9*y,18*x,18*y,gold,0,ink,2)+t(277,146,x+' × '+y))+rail(1,h,2,6),
      '选中面边长为 '+x+' 格和 '+y+' 格，正视是'+(x===y?'正方形，也是特殊的长方形。':'长方形。'),'长方体是立体图形。每次取出的一张面都是平面图形，斜视看起来变形不改变实际边长。'];
  });
  add(["math.bnu-seven-upper-check","由顶点处三面相交检验折叠结果"],'点一个面检查它是否经过金色顶点。逐层涂前、顶、右面，观察三个面如何围住顶点。',[C('涂色',['一面','两面','三面'],2),C('检查',['前面','顶面','右面'])],(j,k)=>{
    const active=[0,1,2].map(i=>i<=j?cold[i]:paper);
    return [stage(cuboid(94,94,53,active,(a,z)=>a===1||z===1?[ochre,3]:[slate,1.6],(i,q)=>tap(1,i,q),null,1)+
      note(['前面','顶面','右面'][k],k<=j?'已涂':'还未涂','选中 '+(j+1)+' 面')+d([71,98,146][k],[99,37,87][k],11,warm[k],paper,2),j,['一面','两面','三面']),
      '三个面都经过金色顶点。'+['前面','顶面','右面'][k]+''+(k<=j?'已涂色。':'未涂色。')+'还有 '+(2-j)+' 面待涂。','同一顶点接触 3 个面、3 条棱。'];
  });
  function edgeModel(info,parallel){
    const modes=parallel?['长方向','宽方向','高方向']:['上圈','下圈','合起来','连接棱'];
    add(info,parallel?'点一条棱选方向，再用下方“原棱”选择该方向上的一条。金色表示原棱，蓝色为与它平行的其他棱。':'点上圈、下圈或竖棱，分别计数。题目只数上下两圈。虚线为背面被遮挡的棱。',[C('观察',modes),R('盒高',3,6,5,'格'),...(parallel?[C('原棱',['第一条','第二条','第三条','第四条'])]:[])],(j,h,q)=>{
      const select=(u,v,k)=>parallel?j===k:j===3?k===2:k!==2&&(j===2||Number(!!(u&2))===j),list=edgeList.filter(a=>select(...a));
      return [panel(7,7,346,148)+cuboid(112,h*15,59,[ivory,sky,mint],(u,v,k)=>select(u,v,k)?[parallel&&list[q][0]===u?ochre:blue,4]:[slate,1.6],null,
        (a,z,i,art)=>tap(0,parallel?i:i===2?3:Number(!!(a&2)),art))+
        note(modes[j],list.length+' 条',parallel?'另有 3 条':j===3?'本题不计':'不含竖棱',285,118)+rail(1,h,3,6),
        '盒高 '+h+' 格。'+(parallel?modes[j]+'第 '+(q+1)+' 条与同方向的另 3 条平行。':modes[j]+'有 '+list.length+' 条。'),
        parallel?'12 条棱分为 3 个方向，每组 4 条，排除原棱后还有 3 条。':'上下两圈相合有 4＋4＝8 条，再加 4 条竖棱才是全部 12 条。'];
    });
  }
  edgeModel(["math.count-box-edges-by-layers","分上面下面和连接部分数盒子的棱"],false);
  edgeModel(["math.identify-parallel-edges-from-a-cuboid-corner","按延伸方向找出长方体上互相平行的棱"],true);
  function faceSum(info,cover){
    const modes=cover?['前后两面','再加左右','最后加顶']:['顶面','前面','右面','合计'],w=cover?4:5,unit=cover?'m²':'dm²';
    add(info,cover?'从前后两面开始，点面补齐无底罩。两侧的相对面等大。':'箱子靠左墙、后墙和地面。点箱面，再调高箱子，观察露出面积的变化。',[C('计入',modes),R('箱高',1,5,2,cover?'m':'dm')],(j,h)=>{
      const chosen=cover?[true,j===2,j>=1]:[1,0,2].map(i=>j===3||j===i),areas=[w*h,w*3,3*h],nums=areas.map((a,i)=>(i!==1&&cover?2:1)*a),total=sum(nums.filter((n,i)=>chosen[i]));
      return [panel(7,7,346,147)+(!cover?poly([[12,55],[70,15],[70,105],[12,147]],fog)+poly([[70,15],[190,15],[190,105],[70,105]],sky):'')+
        cuboid(w*23,h*18,56,chosen.map((a,i)=>a?cold[i]:paper),()=>[slate,1.5],(i,q)=>tap(0,(cover?[0,2,1]:[1,0,2])[i],q))+
        r(3,i=>tap(0,(cover?[0,2,1]:[1,0,2])[i],tag(281,29+33*i,127,[(cover?'前后':'前')+' '+nums[0],'顶 '+nums[1],(cover?'左右':'右')+' '+nums[2]][i],chosen[i]?cold[i]:fog)))+
        tap(0,cover?2:3,t(280,142,total+' '+unit,jade,17))+rail(1,h,1,5),
        '长、宽、高为 '+w+'、3、'+h+'。计入 '+nums.filter((a,i)=>chosen[i]).join('＋')+'，共 '+total+' '+unit+'。',
        (cover?'底面不用材料。':'贴墙的后、左和落地的底都不外露。')+'当前全部所需面积 '+nums.join('＋')+'＝'+sum(nums)+' '+unit+'。'];
    });
  }
  faceSum(["math.select-the-covered-faces-of-a-solid-from-its-views-and-purpose","看清模型的用途再决定哪些面需要用料"],true);faceSum(["math.bnu-seven-upper-corner","只给墙角箱子外露的面列面积和"],false);

  function panels(info,inventory){
    const sizes=inventory?[[8,5],[8,3],[5,3]]:[[8,6],[8,5],[6,5]],names=sizes.map(z=>z.join(' × ')),words=inventory?['已备纸板','检查缺口','补齐']:['已有两面','配 8 × 6','再配 8 × 5','封闭整盒'];
    add(info,inventory?'两张同色板是一对相对面。点不同尺寸，检查 5 张板能否配齐。':'前两列是题给相邻面及其对面。点选板材，区分只配两张相对面和封好整个盒子。',[C('备料',words),C('核尺寸',names)],(j,k)=>{
      const count=inventory?[2,2,j===2?2:1]:[1+(j>=1),1+(j>=2),j===3?2:0],area=sizes.map(([w,h])=>w*h),total=sum(area.map((a,i)=>a*count[i]));
      return [stage(r(3,i=>{
        const [w,h]=sizes[i],x=65+115*i;
        return tap(1,i,panel(x-51,11,102,139,k===i?cream:paper)+txt(x,29,names[i],90)+r(2,z=>
          b(x-w*4,59+50*z-h*4,w*8,h*8,z<count[i]?cold[i]:paper,1,z<count[i]?warm[i]:slate,1.5)+
            txt(x,64+50*z,z<count[i]?area[i]:j===1&&inventory?'缺板':'—',w*7))+txt(x,146,count[i]+' 块',91,ink,12));
      }),j,words),
      names[k]+' 每块 '+area[k]+' cm²，'+(count[k]===2?'已配对。':'还缺 '+(2-count[k])+' 块。')+'已计入 '+total+' cm²。',
      inventory?'五块板中，5 × 3 只有一块，还缺一块 15 cm²。':'题设另配两块只需 48＋40＝88 cm²。完整盒子还需一对 6 × 5 的面，总面积 236 cm²。'];
    });
  }
  panels(["math.bnu-five-lower-sides-total","从相邻矩形推断整盒表面积"],false);panels(["math.cuboid-panel-inventory","按三种边长的搭配检查长方体缺哪块面板"],true);
  // Project a labelled net onto the cube's twelve unordered edge pairs.
  // Every crease is one segment, every seam two separated segments.
  function cuts(info){
    const faces=[[0,1,'4037'],[1,1,'0123'],[2,1,'1562'],[3,1,'5476'],[1,0,'4510'],[1,2,'3267']];
    const byPair={},cell=(x,y)=>[28+47*x,10+47*y];
    for(const [x,y,f]of faces){
      const points=[cell(x,y),cell(x+1,y),cell(x+1,y+1),cell(x,y+1)];
      for(let j=0;j<4;j++){
        const z=(j+1)%4,k=[f[j],f[z]].sort().join('');
        const edges=byPair[k]||(byPair[k]=[]),row=[points[j],points[z]];
        if(!edges.some(([a,z])=>String(a)===String(row[1])&&String(z)===String(row[0])))edges.push(row);
      }
    }
    const seams=Object.values(byPair).filter(a=>a.length===2),folds=Object.values(byPair).filter(a=>a.length===1);
    if(folds.length!==5||seams.length!==7)throw Error('展开图棱数不符');
    const opts=['全部棱','保留折痕','剪开接缝'];
    add(info,'点外边找折起后贴到一起的另一条边。蓝色虚线为折痕，金色两段只算一条接缝。',[C('范围',opts),R('追踪接缝',1,7,1,'号')],(j,k)=>{
      const focus=seams[k-1];
      return [stage(faces.map(([x,y],i)=>b(...cell(x,y),47,47,cold[i%4],0)+t(52+47*x,39+47*y,'左前右后上下'[i])).join('')+
        folds.map(([[a,z]])=>tap(0,1,l(...a,...z,'transparent',14)+l(...a,...z,j===2?slate:blue,j===1?4:2.3,'5 4'))).join('')+
        seams.map((pair,i)=>tap(1,i+1,pair.map(([a,z])=>l(...a,...z,'transparent',16)+l(...a,...z,i===k-1?ochre:j===1?slate:teal,i===k-1?5:2.6)).join(''))).join('')+
        focus.map(([a,z])=>d((a[0]+z[0])/2,(a[1]+z[1])/2,5,gold,ink)).join('')+
        note('第 '+k+' 对边',[12,5,7][j]+' 条',j===2?'14 段配成 7 对':j===1?'6 面连成一片':'5 ＋ 7 ＝ 12',287,124),j,opts),
        opts[j]+' · '+[12,5,7][j]+' 条。第 '+k+' 号标出的两条外边合成同一条棱。','连通展开图保留 5 条折痕，12−5＝7 条棱被剪开。检查边界的 14 段，两两配成 7 对。'];
    });
  }
  cuts(["math.bnu-five-lower-net-cut","根据六格纸样的连接数核对裁开的棱"]);cuts(["math.bnu-seven-upper-cuts","数清完整展开时保留的连接棱"]);
  add(["math.pep3a-fold-overlap","通过检查面是否重叠判断方格纸样能否围成立方体"],'横排四格围成四壁，第一格上面已有顶面。点第六格的候选位置，看折好后是空缺、重叠还是封闭。',[C('第六格',['暂不加','也放上方','移到下方']),C('检查',['上盖','下盖'])],(j,k)=>{
    return [stage(r(4,i=>b(21+i*41,59,41,41,sky,0,ink)+t(41+41*i,84,i+1))+
      b(21,18,41,41,mint,0,ink)+t(41,43,5)+r(2,i=>tap(0,j===1+i?0:i+1,b(144,18+i*82,41,41,j===i+1?gold:fog,0,ink)+t(164,43+82*i,j===i+1?6:'+')))+
      r(2,i=>tap(1,i,tag(269,38+83*i,130,(i?'底面 ':'顶面 ')+(i?(j===2?'6':'空'):(j===1?'5 和 6':'5')),k===i?gold:mint)))+
      txt(266,86,['仅 5 面','上盖重叠','6 面齐全'][j],136),j,['只用五格','同侧加格','异侧加格']),
      (k?'底面'+(j===2?'由第六格封闭。':'仍然空着。'):'上盖'+(j===1?'有两格叠在一起。':'由第五格封闭。'))+'共占 '+(j===2?6:5)+' 个不同面。','六张等大方片只是数量条件。要让正方体封闭，各面必须恰好对应一格。'];
  });
  add(["math.carry-oriented-prism-cap-markings-around-a-net","按标号和方向核对直棱柱展开图的两端接缝"],'三棱柱侧带的三段依次应接 AB、BC、CA。点一段，把上方底盖沿该段对齐，再翻转两端。',[C('核验边',['AB','BC','CA']),C('方向',['对齐','反向'])],(j,k)=>{
    const x=30+j*98,a='ABC'[j],z='BCA'[j],labels=k?[z,a]:[a,z];
    return [stage(r(3,i=>tap(0,i,b(30+98*i,95,98,50,i===j?gold:cold[i],0,ink)+txt(79+98*i,126,'ABC'[i]+' → '+'BCA'[i],91)))+
      tap(1,1-k,poly([[x,65],[x+49,16],[x+98,65]],k?sky:mint)+t(x+18,59,labels[0])+t(x+80,59,labels[1])+t(x+49,39,'CAB'[j]))+
      r(2,i=>l(x+98*i,65,x+98*(i===k?0:1),95,k?coral:teal,2.5,'5 4')),k,['端点对齐','反向'],1),
      a+z+' 处，左端 '+labels[0]+' 对 '+a+'，右端 '+labels[1]+' 对 '+z+'。'+(k?'交叉意味着方向不符。':'端点一一相合。'),'核验一条缝时，既检查等长，也要按标号核对两端。图中各段宽度只示标记顺序。'];
  });
  add(["math.locate-a-point-light-from-two-object-shadow-rays","从两组物点和影点反找点光源"],'点一条光路，交换该路物点与影点。拖灯点改变会聚位置，检查两路的先后。绿为物点，蓝为影点。',[C('上路',['物在前','影在前']),C('下路',['物在前','影在前']),R('候选灯高',1,7,4,'格')],(a,z,h)=>{
    const y=143-15*h;
    return [panel(7,7,346,148,night)+r(2,i=>{
      const v=i?z:a,Y=37+86*i,Q=t=>[50+t*245,y+(Y-y)*t];
      return tap(i,1-v,l(50,y,295,Y,'transparent',34)+arrow(50,y,295,Y,gold)+d(...Q(.53),10,v?sea:green,paper,2)+
        d(295,Y,10,v?green:sea,paper,2)+txt(328,Y+5,v?'物':'影',31,paper));
    })+sun(50,y,11)+grip(50,y,2,-15,true)+tabs(0,a,['上物先','上影先'],177,93,165)+tabs(1,z,['下物先','下影先'],177,268,165),
      '候选灯高 '+h+' 格。'+(a?'上路颠倒。':'上路物在前。')+(z?'下路颠倒。':'下路物在前。')+(a||z?'排除此点。':'两路都符合。'),'先连同一对物点和影点并延长求交，再沿光线逐一核对灯、物、影的顺序。'];
  });
  add(["math.bnu-eight-lower-parts","由内角比例定位斜边和短边"],'点角观察与它正对的边，拖动短边长度检查放大后角度是否改变。',[C('角',['最小角','中间角','最大角']),R('短边长',2,6,4,'格')],(j,k)=>{
    const x=28,y=130,h=k*16,w=h*Math.sqrt(3),V=[[x+w,y],[x,y-h],[x,y]],amount=[30,60,90],a=V[(j+1)%3],z=V[(j+2)%3];
    return [panel(7,7,346,148)+poly(V,sky)+l(...a,...z,teal,5)+r(3,i=>tap(0,i,d(...V[i],16,i===j?gold:paper,slate)+txt(V[i][0],V[i][1]+4,amount[i]+'°',29,ink,12)))+
      note(['最短边','较长直角边','斜边'][j],[k,k+'√3',2*k][j]+' 格',(j+1)+' 份 · '+amount[j]+'°',285,124)+rail(1,k,2,6),
      '角度比 1∶2∶3。'+amount[j]+'° 所对边长 '+[k,k+'√3',2*k][j]+' 格。','180°÷6＝30°，三角分别为 30°、60°、90°。最小角对最短边，斜边长是它的 2 倍。'];
  });

  add(["math.locate-a-map-point-by-cross-checking-two-location-clues","用两条位置线索共同筛出藏宝点"],'点方格选列，点右边的行号选行。蓝色表示列，橙色表示行，核对相交位置。',[R('甲列号',1,5,3),R('乙行号',1,4,2),C('线索',['甲线索','乙线索','同时满足'],2)],(a,z,j)=>[
    stage(r(20,i=>{const u=1+i%5,v=1+Math.floor(i/5),x=36+36*(u-1),y=43+28*(v-1);
      return tap(0,u,tile(x,y,34,26,'',u===a&&j!==1?v===z&&j===2?gold:sky:v===z&&j!==0?sand:fog))+
        (u===a&&v===z&&j===2?d(x,y,7,jade):'');
    })+r(5,i=>tap(0,i+1,tile(36+36*i,19,34,19,i+1,a===i+1?sky:paper)))+
      r(4,i=>tap(1,i+1,tile(214,43+28*i,27,24,i+1,z===i+1?sand:ivory)))+
      note('候选位置',[4,5,1][j]+' 个',a+'列 '+z+'行',288,106),j,['只看列','只看行','取交点'],2),
    '第 '+a+' 列、第 '+z+' 行。'+['列内 4 格待选。','行内 5 格待选。','两条同时满足只剩一格。'][j],'列从左往右数，行从上往下数。原题定位在第 3 列第 2 行。']);
  add(["math.treasure-two-origin-clues","保持宝物不动从另一处地标改写方向提示"],'丁处的宝物固定。点地标换出发点，核对向东、向南各走几格。',[C('起点',['甲','乙','丙']),C('路线',['直线方向','按格走'])],(j,k)=>{
    const pos=[[80,42],[164,42],[80,126],[164,126]],east=j!==1,south=j!==2;
    return [stage(l(80,42,164,42,fog,4)+l(80,42,80,126,fog,4)+l(80,126,164,126,fog,4)+l(164,42,164,126,fog,4)+
      (k&&j===0?arrow(80,42,164,42)+arrow(164,42,164,126):arrow(...pos[j],164,126))+
      r(3,i=>tap(0,i,d(...pos[i],20,i===j?gold:mint,teal)+t(pos[i][0],pos[i][1]+5,ABC[i])))+d(164,126,18,ochre)+t(164,131,'丁',paper)+
      arrow(282,65,282,34)+t(282,27,'北')+t(282,101,['东南','正南','正东'][j],jade,17)+t(282,135,'从'+ABC[j]+'出发'),k,['直线方向','按格走'],1),
      ABC[j]+'到丁 · '+(k?(east?'向东一格':'')+(south?'向南一格':''):['东南','正南','正东'][j])+'。','甲的东南和乙的正南指向同一位置丁。'];
  });
  const arc=(x,y,radius,a,z,fill=gold)=>p('M'+x+' '+y+'L'+(x+radius*cos(a))+' '+(y+radius*sin(a))+'A'+radius+' '+radius+' 0 '+(z-a>pi?1:0)+' 1 '+(x+radius*cos(z))+' '+(y+radius*sin(z))+'Z',fill,ink,1.3);
  add(["math.bound-a-circle-area-with-full-and-boundary-grid-cells","数整格和边界格给圆面积定上下界"],'题给四分之一圆有 12 整格和 5 边界格，每格 1 cm²。格子按类别摆放，不重建圆弧。拖动边界格的平均覆盖比例。',[C('区域',['四分之一圆','整圆'],1),R('边界格平均覆盖',0,100,50,'%',10)],(j,q)=>{
    const n=j?4:1;
    return [panel(7,7,346,147)+tap(0,1-j,tally(12,4,32,37,()=>teal,24,24,'rect')+
      r(5,i=>b(21+i*24,104,20,20,fog,1)+b(21+i*24,124-q*.2,20,q*.2,gold,1))+
      d(180,59,33,j?sky:fog,blue)+arc(180,59,33,-pi/2,0,teal)+l(147,59,213,59,blue)+l(180,26,180,92,blue)+
      t(184,130,'× '+n))+note(j?'整圆':'四分之一',num(n*(12+5*q/100))+' cm²',q===0?'下界':q===100?'上界':'估计值',286,122)+rail(1,q,0,100),
      '按 '+q+'% 计边界格，('+12+'＋5 × '+q+'%) × '+n+' ＝ '+num(n*(12+5*q/100))+' cm²。','边界格按零或全格算得到界限，不是实测覆盖率。整圆下界 48 cm²、上界 68 cm²。'];
  });
  add(["math.pep6a-boundary-area","根据用途区分圆的边长用料和铺面用料"],'点圆盘切换沿边包条和铺面软垫。拖动半径，分别检查长度与面积。',[C('用途',['沿边绕一圈','铺满桌面']),R('半径',1,5,1,'米')],(j,k)=>{
    const a=14*k;
    return [panel(8,5,344,149)+tap(0,1-j,d(100,79,72,'transparent')+d(100,79,a,j?mint:paper,j?teal:ochre,j?2:5)+
      l(100,79,100+a,79,ink,2)+d(100,79,3,ink))+grip(100+a,79,1,14)+
      note(j?'铺面面积':'沿边长度',(j?k*k:2*k)+'π '+(j?'m²':'m'),'r = '+k+' m',269,145)+tabs(0,j,['包边','铺面']),
      '半径 '+k+' 米，'+(j?'面积 πr²＝'+k*k+'π 平方米。':'周长 2πr＝'+2*k+'π 米。'),'给圆桌铺垫看面积。半径加倍，周长加倍、面积变为 4 倍。'];
  });
  add(["math.include-the-diameter-when-the-perimeter-is-the-closed-boundary-of-a-semicircular-piece","分别计算半圆弧和半圆片的一整圈边界"],'点弧或直径看分段，再点合计。拖动标尺改变模拟卡片的直径。',[C('路线',['沿弧走','补直径','合计'],2),R('直径',4,16,14,'cm',2)],(j,k)=>{
    const a=k*5.5;
    return [panel(7,6,346,149)+tap(0,0,p('M'+(110-a)+' 119A'+a+' '+a+' 0 0 1 '+(110+a)+' 119Z',sky,slate,2)+
      p('M'+(110-a)+' 119A'+a+' '+a+' 0 0 1 '+(110+a)+' 119','none',j===1?slate:teal,5))+
      tap(0,1,l(110-a,119,110+a,119,j===0?slate:orange,5)+l(110-a,119,110+a,119,'transparent',21))+
      t(110,144,k+' cm')+tap(0,2,note('长度 / cm',[k/2+'π',k,k/2+'π＋'+k][j],'点此合计',280,130))+rail(1,k,4,16),
      '直径 '+k+' cm。'+['弧长 '+k/2+'π。','直线段长度 '+k+'。','包边总长 '+k/2+'π＋'+k+'。'][j],'整圈要走完弧线和直径。起始直径 14 cm，整圈为 7π＋14 cm。'];
  });
  function sleeve(info,w,base,top){
    add(info,(top?'纸帽有顶无底。':'笔筒有底无盖。')+'点上、下圆面试装，展开的侧面始终计入。图示不按尺寸比例。',[C('上端',['开口','封上'],+top),C('下端',['开口','封上'],+!top)],(u,v)=>{
      const z=w+(u+v)*base;
      return [panel(7,6,346,149)+b(28,42,94,77,mint,1,teal)+ellipse(75,119,47,17,mint,teal)+
        tap(0,1-u,ellipse(75,42,47,18,u?gold:paper,ink,2)+txt(75,47,u?'封顶':'开口',70))+
        tap(1,1-v,ellipse(75,119,47,17,v?sky:paper,ink,2)+txt(75,124,v?'封底':'开口',70))+
        b(162,47,114,66,mint,1,teal)+t(219,85,w+' cm²')+
        r(2,i=>tap(i,1-[u,v][i],d(314,45+68*i,24,[u,v][i]?gold:fog,slate)+t(314,50+68*i,[u,v][i]?base:'—')))+
        tabs(0,u,['顶开','顶封'],177,93,158)+tabs(1,v,['底开','底封'],177,266,158),
        '顶'+(u?'封':'开')+'、底'+(v?'封':'开')+'。'+w+'＋'+base+' × '+(u+v)+'＝'+z+' cm²。'+(u===+top&&v===+!top?'符合用途。':'重新核对哪端开口。'),
        '侧面只算一次。题目只封'+(top?'顶':'底')+'，需 '+(w+base)+' cm²，不计接缝。'];
    });
  }
  sleeve(["math.pep6b-open-hat","按开口数量选择需要计算的底面"],160,32,true);sleeve(["math.bnu-six-lower-exposed-disc","按是否封口计算圆柱制作用料"],52,19,false);
  add(["math.compute-a-triangular-tent-cover-from-sloping-width-and-selected-faces","先求斜面宽度，再按要覆盖的面核算三角帐篷用料"],'点端面或两块展开斜面，拖动帐篷长度。底宽 2.4 m、垂直高 1.6 m，忽略底、门窗和接缝。',[C('计入',['两端面','两斜面','全部覆盖'],2),R('长度',2,5,3,'m')],(j,k)=>{
    const w=28*k;
    return [panel(7,5,346,148)+tap(0,0,poly([[18,113],[78,33],[138,113]],j===1?fog:sky)+l(78,33,78,113,blue,2,'4 4')+
      t(78,136,'2.4 m')+t(112,65,'2 m',jade)+t(54,106,'1.6',blue,12))+
      tap(0,1,r(2,i=>b(172,18+58*i,w,56,j===0?fog:cold[i],0,ink)+txt(172+w/2,51+i*58,k+' × 2',w)))+
      grip(172+w,75,1,28)+tabs(0,j,['端面','斜面','合计']),
      '长 '+k+' m。所选面积 '+[3.84,4*k,num(4*k+3.84)][j]+' m²。','斜宽 √(1.2²＋1.6²)＝2 m。两端合计 3.84 m²，两斜面共 '+4*k+' m²，合计 '+num(4*k+3.84)+' m²。'];
  });
  const angleForRatio=target=>{
    let lo=0,hi=pi;
    for(let i=0;i<48;i++){const m=(lo+hi)/2;if(sin(m)/m>target)lo=m;else hi=m}
    return (lo+hi)/2;
  };
  add(["math.calculate-minor-and-major-circular-segment-areas-from-sector-minus-triangle","按题意确定弓形在哪一侧，再用扇形与三角形或整圆的面积差计算"],'弦上方是小弓形。原题给扇形、三角形面积 30、19 cm²，再换已知半径的练习核对优弧一侧。',[C('区域',['整扇形','三角形','小弓形','大弓形'],2),C('数据',['给定面积','半径 6，90°'])],(j,k)=>{
    const a=k?pi/2:angleForRatio(19/30),x=72*sin(a/2),y=-72*cos(a/2),names=['整扇形','三角形','小弓形','大弓形'],M=k?['9π','18','9π−18','27π＋18']:['30','19','11','整圆−11'];
    return [stage(at(101,80,d(0,0,72,j===3?gold:sky,ink)+arc(0,0,72,-pi/2-a/2,-pi/2+a/2,j===1||j===3?sky:gold)+
      poly([[-x,y],[x,y],[0,0]],j===2?sky:gold)+d(0,0,4,ink)+
      tap(0,3,b(-42,20,84,34,'transparent'))+tap(0,1,poly([[-x,y],[x,y],[0,0]],'transparent'))+tap(0,2,b(-27,-71,54,20,'transparent')))+
      tap(1,1-k,note(names[j]+' / cm²',M[j],k?'半径 6 cm':'按已知面积',266,146)),j,names),
      names[j]+' · '+M[j]+' cm²。'+(k?'扇形 9π、三角形 18。':'用题给面积直接相减。'),
      '小弓形＝小扇形−圆心三角形，大弓形＝整圆−小弓形。原题小弓形 30−19＝11 cm²。'];
  });

  const tangram=[
    [[0,0],[4,0],[2,2]],[[0,0],[2,2],[0,4]],[[4,2],[4,4],[2,4]],[[3,1],[4,0],[4,2]],
    [[2,2],[3,1],[4,2],[3,3]],[[1,3],[2,2],[3,3]],[[0,4],[1,3],[3,3],[2,4]]
  ];
  const pieces=['一小块','帆','全部','左大三角形','中三角形','右小三角形','正方形','平行四边形'];
  const objIndex=[1,3,4,5,6,0,7];
  const areas=tangram.map(vs=>Math.abs(sum(vs.map(([x,y],i)=>{
    const [a,z]=vs[(i+1)%vs.length];
    return x*z-y*a;
  })))/2);
  add(["math.tangram-area-not-pieces","先按等大的小三角形计数再求拼图中的面积份额"],'七块拼回正方形，面积保持。点作帆的大三角形或任一块，展开辅助线，按等大三角形数份。',[C('对象',pieces,1),C('分割',['原七块','等面积线'],1)],(j,k)=>{
    const n=j===2?sum(areas):areas[objIndex.indexOf(j)];
    const fig=tangram.map((vs,i)=>tap(0,objIndex[i],poly(vs.map(([x,y])=>[x*34,y*34]),j===2?cold[i%4]:objIndex[i]===j?gold:fog,ink,1.6))).join('');
    return [stage(at(30,12,fig+(k?'<g pointer-events="none">'+r(4,i=>{const x=i%2*68,y=Math.floor(i/2)*68;return l(x,y,x+68,y+68,slate,1.1,'4 3')+l(x+68,y,x,y+68,slate,1.1,'4 3')})+l(68,0,68,136,slate,1.1,'4 3')+l(0,68,136,68,slate,1.1,'4 3')+'</g>':''))+
      tap(1,1-k,note(pieces[j]+' · '+n+' 份',frac(n,16),k?'收起辅助线':'打开辅助线',262,152)),j,['小块','帆','全部']),
      (k?'每个小正方形分成 4 份，共 16 份。':'原有 7 块大小不全相等。')+pieces[j]+'占 '+n+'÷16＝'+frac(n,16)+'。','帆对应一块大三角形，4÷16＝1/4，不能直接按七块中的一块计算。'];
  });
  add(["math.verify-equal-area-before-naming-one-of-several-pieces","检查每一块是否等大再按块数写分数"],'拖两个分界。每格同样大，调到三块面积都相等，看看每块占几分之几。',[R('左块格数',1,4,2,'格'),R('右块格数',1,4,4,'格')],(a,z)=>{
    const k=[a,9-a-z,z];
    return [panel(6,8,348,185)+r(9,i=>b(23+i*35,70,33,49,cold[i<a?0:i<9-z?1:2],1,slate))+
      r(3,i=>tag(65+115*i,34,100,k[i]+' 格 · '+frac(k[i],9),k[i]===3?gold:cold[i]))+
      l(22+35*a,65,22+35*a,139,jade,3)+grip(22+35*a,140,0,35)+l(22+35*(9-z),63,22+35*(9-z),162,coral,3)+grip(22+35*(9-z),166,1,-35),
      '三块依次为 '+k.join('、')+' 格，'+(k.every(x=>x===3)?'每块都是 1/3。':'没有平均分。'),'要把整张的 9 格分成面积相等的三块，每块应为 3 格。'];
  });
  // Means and quartiles. The orange guide is recomputed after sorting
  // or excluding records and never reads rounded values from the display.
  function columns(values,limit,labels,choose,i,ref=null){
    const W=320/values.length,Y=q=>121-82*q/limit;
    return panel(8,7,344,146)+l(17,122,343,122,ink,2)+values.map((v,j)=>{
      const x=20+W*(j+.5),q=Y(v);
      return tap(i,j,b(x-W*.46,11,W*.92,137,choose(j)?ivory:'transparent',3)+
        b(x-W*.33,q,W*.66,121-q,choose(j)?teal:sea,1)+txt(x,30,v,W-6)+txt(x,143,labels[j],W-4,ink,13));
    }).join('')+(ref===null?'':l(17,Y(ref),343,Y(ref),coral,2.5,'6 3'));
  }
  function append(info,n,m,q,units,title){
    const max=20;
    add(info,title+' 前段同高柱表示原均值，不代表每天或每轮的实测值。点新增记录切换是否计入，再拖动它。',[C('记录',['未计入','计入'],1),R('新记录',0,max,q,units)],(j,v)=>{
      const current=(n*m+j*v)/(n+j),delta=current-m,X=290,Y=v=>121-v*4.7;
      return [panel(8,7,344,147)+r(n,i=>b(27+i*205/n,Y(m),180/n,121-Y(m),sky,2,blue))+
        tap(0,1-j,b(256,14,73,108,j?mint:fog)+b(267,Y(v),46,v*4.7,j?teal:slate,1))+
        l(22,Y(current),336,Y(current),coral,2,'5 4')+t(123,143,'前 '+n+' 项均值 '+m)+t(X,143,'新增 '+v)+grip(X,Y(v),1,-4.7,true)+
        tabs(0,j,['不计新增','计入新增']),
        '新增 '+v+units+'，'+(j?'总量 '+(n*m+v)+' ÷ '+(n+1)+'，新均值 '+num(current)+units+'，变化 '+num(delta)+units+'。':'暂不合入，原均值仍为 '+m+units+'。'),
        '计入后的均值变化＝(新增值−原均值)÷新项数，即 ('+v+'−'+m+')÷'+(n+1)+'。新增为零时也算一项。显示至多三位小数。'];
    });
  }
  append(["math.jj4a-pa-mean-change","加入一天记录后重算日平均量"],6,4,11,'毫米','原题前六天日均 4 毫米，第七天 11 毫米。');
  append(["math.bnu-eight-upper-mean-outlier","用新增记录偏离原均值的程度求均值改变量"],4,12,0,'分','原题前四轮均分 12，第五轮得 0 分。');
  function trim(info,data,upper){
    const modes=['看全部','去一个最低','再去一个最高'];
    add(info,'点任一条评分，拖动下方标尺模拟修订。按数值选取两个极端位置，各删一次。灰色不计入，横线是当前均值。原始评分 '+data.join('、')+'。',[C('步骤',modes),C('选中',data.map((q,i)=>'第'+(i+1)+'条'),4),R('该条调整',-3,3,0,'分')],(j,k,z)=>{
      const a=data.map((x,i)=>i===k?Math.max(0,Math.min(upper,x+z)):x),order=range(5).sort((i,l)=>a[i]-a[l]||i-l),left=order.slice(j>0?1:0,j===2?4:5),kept=left.map(i=>a[i]),m=mean(kept),ss=sum(kept.map(x=>(x-m)**2)),Y=x=>114-75*x/upper;
      return [panel(8,7,344,146)+r(5,i=>{
        const x=48+66*i,y=Y(a[i]),on=left.includes(i);
        return tap(1,i,b(x-28,12,56,134,i===k?cream:paper)+b(x-19,y,38,114-y,on?teal:fog,1)+
          txt(x,30,a[i],49)+txt(x,140,on?'保留':'去掉',52,on?jade:coral,13)+(on?'':l(x-21,110,x+21,y,red,3)));
      })+l(17,Y(m),343,Y(m),coral,2,'4 3')+rail(2,z,-3,3),
      modes[j]+' · 第 '+(k+1)+' 条调整为 '+a[k]+' 分。保留 '+kept.join('、')+'，均值 '+sum(kept)+' ÷ '+kept.length+' ≈ '+num(m)+' 分。',
      '按 '+kept.length+' 条保留记录计算。离差平方和约 '+num(ss)+'，方差约 '+num(ss/kept.length)+' 分²。并列极值各只去一个。调整后限制在 0 到 '+upper+'。'];
    });
  }
  trim(["math.jj4a-pa-drop-extremes","去掉一个最高分和一个最低分后确定要除以几"],[80,85,88,91,96],100);
  trim(["math.recompute-mean-and-variance-after-trimming-one-extreme-at-each-end","去一高一低后按剩余记录重算均值和方差"],[1,3,5,7,14],20);
  trim(["math.remove-one-high-and-one-low-score-without-dropping-all-ties","按计分规则各去掉一次最高分和最低分"],[6,8,9,10,10],10);
  trim(["math.judges-trim-denominator","去掉最高分和最低分后重算平均分"],[6,8,8,8,10],10);
  add(["math.mean-and-outlier","解释极端值对平均数的影响"],'点柱子看该项与均值线的差。拖下方标尺改变末项，换到五次用时记录对比。',[C('样本',['读数','五次用时']),R('末项在原值上加',-10,10,0),C('观察',['第1项','第2项','第3项','第4项','第5项'],2)],(j,v,k)=>{
    const a=j?[21,22,22,23,47+v]:[9,12,15+v],m=mean(a),z=k;
    return [columns(a,j?60:27,a.map((_,i)=>'第'+(i+1)+'项'),i=>i===z,2,m)+rail(1,v,-10,10),
      z>=a.length?'当前只有三条记录，未列第 '+(z+1)+' 项。均值 '+num(m)+'。':'第 '+(z+1)+' 项为 '+a[z]+'，均值 '+num(m)+'，此项减均值为 '+num(a[z]-m)+'。','把末项改变 '+v+'，均值改变 '+num(v/a.length)+'。'+(j?'较大的末项会把用时均值拉高。':'原三项均值为 12。')];
  });

  function orderLab(info,lists,choices,mode,unit=''){
    const labels=['原顺序','下半中点','中位数','上半中点'];
    add(info,'点数据追踪排序后的位置。按排序后上下两半各自的中位数取 Q₁、Q₃。'+(choices.length>1?'可换资料对读。':''),[C('观察',labels,mode),C('追踪',range(lists[0].length,i=>'原第'+(i+1)+'条')),...(choices.length>1?[C('数据',choices)]:[])],(j,k,v)=>{
      const q=choices.length>1?v:0,a=lists[q],n=a.length,start=k,o=range(n).sort((i,z)=>a[i]-a[z]||i-z),ordered=o.map(i=>a[i]),mid=n/2,
        Q=[0,median(ordered.slice(0,mid)),median(ordered),median(ordered.slice(mid))],
        indices=j===1?range(mid):j===2?range(n):range(mid,i=>i+mid),pair=indices.slice(Math.floor((indices.length-1)/2),Math.floor(indices.length/2)+1),X=i=>21+318*(i+.5)/n;
      const dev=num(sum(a.map(x=>(x-mean(a))**2)));
      return [panel(7,7,346,147)+r(n,i=>tap(1,i,tile(X(i),31,306/n,32,a[i],start===i?gold:sky)+
        l(X(i),49,X(o.indexOf(i)),73,i===start?ochre:fog,i===start?3:1.7)))+
        r(n,i=>tap(1,o[i],tile(X(i),90,306/n,32,ordered[i],j&&pair.includes(i)?gold:mint)))+
        txt(180,137,j?labels[j]+' = '+Q[j]+unit:'上排原记录 · 下排排序',309)+tabs(0,j,['原数','Q₁','中位数','Q₃']),
        choices[q]+(start<n?'，原第 '+(start+1)+' 项排在第 '+(o.indexOf(start)+1)+' 位。':'有 '+n+' 项，没有第 '+(start+1)+' 项。')+(j?'取 '+pair.map(i=>ordered[i]).join(' 和 ')+'，得到 '+Q[j]+unit+'。':'重复记录仍各占一位。'),
        'Q₁、Q₂、Q₃ 分别为 '+Q.slice(1).join('、')+'，四分位距 '+num(Q[3]-Q[1])+'。均值约 '+num(mean(a))+'，离差平方和约 '+dev+'。'];
    });
  }
  orderLab(["math.bnu-eight-upper-central-pair","偶数项排序后取中央两项的均值"],[[210,180,160,360,190,240]],['字数'],2,' 字');
  orderLab(["math.calculate-three-quartiles-using-the-sorted-half-convention","按题设约定排序后计算 Q1、Q2、Q3"],[[7,1,9,3,11,5,15,13]],['八个读数'],1);
  orderLab(["math.bnu-eight-upper-half-medians","从有序序列的上下两半求四分位数"],[[-6,-4,-2,0,1,3,5,8]],['最低气温'],1,' ℃');
  orderLab(["math.exhibit-distinct-middle-spreads-despite-equal-means-and-variances","在均值和方差相同的数据中找出不同的中部跨度"],[[1,1,4,4,6,6,9,9],[0,5,5,5,5,10],[1,2,5,5,8,9]],['原数据','等方差甲','等方差乙'],3);
  add(["math.keep-the-number-of-groups-and-comparison-rules-fixed","核对候选方案的组数与约束，解释单纯细分为何会降低组内平方差"],'点不同分组，再拖动两组的分界。竖线是每个读数与所在组均值的距离，平方后再相加。',[C('组数',['一组','两组','四组'],1),R('第一组条数',1,3,2)],(j,z)=>{
    const a=[2,4,7,9],groups=j===0?[a]:j===2?a.map(x=>[x]):[a.slice(0,z),a.slice(z)],ss=sum(groups.map(g=>sum(g.map(q=>(q-mean(g))**2)))),Y=y=>135-y*11;
    return [panel(7,7,346,146)+r(4,i=>{
      const x=51+84*i,k=j===2?i:j?+(i>=z):0,m=mean(groups[k]);
      return tap(0,j===2?0:j+1,b(x-36,18,72,121,cold[k])+l(x-33,Y(m),x+33,Y(m),warm[k],2.5)+
        l(x,Y(a[i]),x,Y(m),coral,4)+d(x,Y(a[i]),10,paper,ink)+t(x,Y(a[i])+4,a[i],ink,12));
    })+l(9+84*z,11,9+84*z,147,ochre,2,'4 4')+grip(9+84*z,142,1,84)+tabs(0,j,['一组','两组','各一组']),
      (j===1?'第一组 '+z+' 条。':'备用分界在第 '+z+' 项后。')+'组均值 '+groups.map(x=>num(mean(x))).join('、')+'，组内平方和 '+num(ss)+'。','每个数独成一组时离差为零。若题设要求两个非空组，应在两组条件下比较。'];
  });
  add(["math.explain-quartile-ranks-with-ties-and-small-samples","解释四分位数的位置含义并核对严格小于的实际条数"],'点记录观察相等值，拖动阈值。原记录下四分位数为 3，注意“小于”和“不大于”的区别。',[C('比较',['小于','等于','不大于']),R('阈值',2,11,3)],(k,v)=>{
    const a=[3,3,3,3,7,9,10,11],yes=n=>[n<v,n===v,n<=v][k],n=a.filter(yes).length,X=x=>29+(x-2)*33;
    return [stage(l(26,119,338,119,slate)+r(10,i=>t(X(i+2),142,i+2))+a.map((x,i)=>{
      const y=104-24*a.slice(0,i).filter(u=>u===x).length;return tap(1,x,d(X(x),y,10,yes(x)?teal:fog,ink));
    }).join('')+l(X(v),20,X(v),119,coral,2,'3 4')+grip(X(v),22,1,33),k,['小于','等于','不大于']),
    ['小于','等于','不大于'][k]+v+' 的有 '+n+' 条，占 '+pct(n,8)+'。','Q₁＝3。有 4 项等于 3，严格小于它的有 0 项。'];
  });
  function box(info,full){
    const words=full?['中位线','箱体','两侧跨度']:['一班','二班','同时看'];
    add(info,full?'两组中位数和箱宽固定。拖动模拟中位线在箱内的相对位置，观察箱体可以不对称。原记录未给须长。':'点箱体切换班级，用同一数轴拖动参照线。只有箱体端点已知，不另画中位线和须。',[C('比较',words,full?0:2),full?R('中位线占箱宽',25,75,50,'%',5):R('参照值',115,155,130,'次')],(k,v)=>{
      const left=full?4:115,max=full?22:155,X=x=>44+284*(x-left)/(max-left),pairs=full?[8,3].map((w,i)=>[12+i*3-w*v/100,12+i*3+w*(100-v)/100]):[[120,148],[131,151]];
      return [stage(r(2,i=>{
        const y=46+i*56,[a,z]=pairs[i],mid=12+3*i;
        return tap(0,full?(k+1)%3:k===i?2:i,t(25,y+5,full?'AB'[i]:'一二'[i])+b(X(a),y-14,X(z)-X(a),28,full||i===k||k===2?cold[i]:fog,0,warm[i],2)+
          (full?l(X(mid),y-18,X(mid),y+18,k===0?red:ink,3)+txt(X(mid),y-20,[mid,'宽 '+(8-5*i),'左 '+num(mid-a)+' · 右 '+num(z-mid)][k],119,ink,12):t(X(a),y-18,a)+t(X(z),y-18,z)));
      })+l(44,131,328,131,slate)+r(5,i=>t(44+71*i,148,left+(max-left)*i/4,ink,11))+
      (full?grip(X(pairs[0][0]),46,1,-284/18*8/100):l(X(v),18,X(v),130,ochre,2,'4 4')+grip(X(v),75,1,284/40)),k,words),
      words[k]+' · '+(full?'模拟中位线在箱内 '+v+'% 处。A 箱左段 '+num(8*v/100)+'、右段 '+num(8*(100-v)/100)+'。':'参照值 '+v+' 次，一班宽 28 次，二班宽 20 次。'),
      full?'B 中位数 15 大于 A 的 12，A 的箱宽 8 大于 B 的 3。端点只是一种满足题设的画法。':'第二班的中间部分窄 28−20＝8 次，不能凭箱体推出两班中位数。'];
    });
  }
  box(["math.bnu-eight-upper-two-boxes","在同刻度箱线图上分开比较中位线与箱宽"],false);box(["math.compare-boxplots-for-center-spread-and-asymmetry-on-a-shared-axis","在同一刻度同时比较中位数、箱宽和两侧跨度"],true);
  const colors=[red,blue,gold],colorNames=['红','蓝','黄'];
  add(["math.sector-label-swap","用数量大小和相等关系找出扇形图中放反的类别标签"],'红 20、蓝 10、黄 10 张。点扇区核对名称和实际张数，再交换指定的一对名称。扇区大小保持不变。',[C('图签',['原图','交换红蓝','交换红黄','交换蓝黄']),C('查看',['半圆','左下','左上'])],(j,k)=>{
    const perm=[[1,0,2],[0,1,2],[1,2,0],[2,0,1]][j],target=[20,10,10],ends=[-.5,.5,1,1.5].map(v=>pi*v),names=perm.map(x=>colorNames[x]),ok=perm[0]===0;
    return [stage(r(3,i=>{const m=(ends[i]+ends[i+1])/2,idx=perm[i];return tap(1,i,arc(99,81,68,ends[i],ends[i+1],colors[idx])+
      d(99+40*cos(m),81+40*sin(m),17,i===k?ivory:paper,i===k?ochre:ink,2)+t(99+40*cos(m),86+40*sin(m),names[i]))})+
      note(names[k]+'卡应有 '+target[perm[k]],'图示 '+target[k]+' 张',ok?'三类相符':'尚未对齐',265,149),j,['原图','红蓝换','红黄换','蓝黄换']),
      names[k]+'色占所选扇区，图示 '+target[k]+' 张，清单中有 '+target[perm[k]]+' 张。'+(ok?'全图相符。':'再看半圆上的标签。'),
      '半圆对应 20 张。交换原图的红蓝名称，蓝、黄都占四分之一。'];
  });
  add(["math.merge-two-grouped-bar-tables-by-the-shared-category-labels","合并两张统计图时按类别标签对齐，不照柱位硬并"],'甲乙两张图的年份排列不同。请选择乙的一条记录，再点对齐按钮，跟踪它应放到甲的哪一组。',[C('对照',['原次序','按年份对齐']),C('追踪',['2021','2019','2020'])],(j,k)=>{
    const ids=[2,0,1],year=ids[k],X=i=>85+105*i,idx=j?year:k;
    return [stage(t(25,40,'甲')+t(25,131,'乙')+r(3,i=>{
      const s=j?i:ids[i];
      return l(X(i),52,X(j?i:ids.indexOf(i)),105,i===year?ochre:slate,i===year?4:1.3)+
      tap(1,ids.indexOf(i),tag(X(i),37,89,2019+i,i===year?gold:sky))+tap(1,ids.indexOf(s),tag(X(i),122,89,2019+s,s===year?gold:mint));
    }),j,['原次序','按年份对齐']),
      '乙的 '+(2019+year)+' 年位于第 '+(idx+1)+' 列，甲图对应第 '+(year+1)+' 列。'+(j?'同年已对齐。':'直接按列合并会错配。'),'乙首项 2021 对应甲第三组。移动记录时，年份和读数一起移动。'];
  });
  add(["math.distinguish-a-peak-sales-day-from-the-larger-total-in-a-fixed-pair-of-days","最高的一根柱和两天合计最多是两种问法"],'点单日柱，比较当天销量与两天合计。拖动标尺模拟修订周四销量，原值 18 台。',[C('日期',['周一','周二','周三','周四'],1),R('周四',10,30,18,'台')],(j,v)=>{
    const a=[8,26,20,v],p=20+v,h=Math.max(...a);
    return [columns(a,30,['周一','周二','周三','周四'],i=>i===j,0)+rail(1,v,10,30),
      '周'+'一二三四'[j]+'售 '+a[j]+' 台。单日最多 '+h+' 台。前两天 34 台，后两天 '+p+' 台。',
      '单日最高在 '+a.map((x,i)=>x===h?'周'+'一二三四'[i]:'').filter(Boolean).join('、')+'。'+(p===34?'两段合计相同。':(p>34?'后':'前')+'两天共多 '+Math.abs(p-34)+' 台。')];
  });
  add(["math.pep4b-menu","按菜单编号取数并分别计算各栏合计"],'点菜名改变份数，切换指标核算同一列。原题甲乙各取一份。',[C('指标',['能量','蛋白质'],1),R('甲菜',0,3,1,'份'),R('乙菜',0,3,1,'份')],(j,a,z)=>{
    const u=j?'g':'kJ',n=j?[8,11]:[630,720],data=[a*n[0],z*n[1]];
    return [stage(r(2,i=>{const q=[a,z][i],x=58+126*i;
      return tap(1+i,(q+1)%4,tag(x+18,30,111,ABC[i]+'菜 '+n[i]+u)+r(3,s=>ellipse(x+17,111-20*s,36,12,s<q?cold[i]:fog,s<q?warm[i]:slate))+t(x+18,143,q+' 份'))})+tag(298,81,94,sum(data)+u,gold),j,['能量','蛋白质']),
      data.join('＋')+'＝'+sum(data)+' '+u+'。','每份含量分别乘份数，再对同一指标求和。各一份时蛋白质合计 19 g，能量合计 1350 kJ。'];
  });
  add(["math.pep4a-row-order","按年份匹配表中的大数再排序"],'点年份追踪整行。图中横条只表示比 108 万多出的册次，核对大数要读完整数值。',[C('顺序',['原顺序','从少到多','从多到少']),C('追踪',['2022','2023','2024'],1)],(j,k)=>{
    const a=[1085000,1080500,1100000],indices=[[0,1,2],[1,0,2],[2,0,1]][j];
    return [stage(r(3,q=>{const i=indices[q],y=35+46*q;
      return tap(1,i,tag(62,y,84,2022+i,k===i?gold:sky)+b(113,y-10,(a[i]-1080000)*.006,20,k===i?teal:sea,1)+t(290,y+5,a[i]))}),j,['原顺序','从少到多','从多到少']),
      (2022+k)+' 年 '+a[k]+' 册次，当前第 '+(1+indices.indexOf(k))+' 行。','先对齐位数，从高位比较。最少为 2023 年 1080500 册次。'];
  });
  add(["math.bnu-eight-upper-software-range","检查电子表格统计函数的取数范围"],'点表格选择公式末行。B7 是前五项的合计，试着改变 B6，观察合计与中位数同时怎样变。',[R('引用到 B',3,7,7,'行'),R('B6',1,10,9)],(q,v)=>{
    const data=[3,8,5,6,v,22+v],arr=sorted(data.slice(0,q-1)),m=median(arr);
    return [panel(7,5,346,149)+r(6,i=>{const x=36+57*i;
      const box=tile(x,31,50,30,'B'+(i+2),i+2<=q?gold:sky)+tile(x,67,50,31,data[i],i===5?sand:i+2<=q?mint:fog);
      return i?tap(0,i+2,box):box;
    })+txt(180,108,'=MEDIAN(B2:B'+q+')　→　'+m,308)+txt(180,137,'排序后 '+arr.join('、'),307)+rail(1,v,1,10),
      'B6 为 '+v+'，选中 '+arr.length+' 格，中位数 '+m+'。'+(q===6?'取数范围正确。':q===7?'误选合计 B7。':'原始用时尚未选全。'),'取 B2 至 B6。B7 是派生数据，不能作为第六条用时参与。'];
  });
  add(["math.keep-distinct-data-views-when-summary-input-has-blanks-or-duplicates","区分有效零值、空白缺测和重复记录再核对统计量"],'点数据列切换入选规则。换第二组观察两个相同的 6 是否都要保留。破折号表示缺测。',[C('规则',['只留正数','计入实测零','缺测补零'],1),C('数据',['0、6、空、9','0、空、6、6'])],(j,k)=>{
    const a=k?[0,null,6,6]:[0,6,null,9],yes=q=>j===2||q!==null&&(q!==0||j===1),vals=a.filter(yes).map(Number);
    return [stage(r(4,i=>tap(1,1-k,tile(54+84*i,39,72,38,a[i]??'—',a[i]===null?fog:sky)+
      (yes(a[i])?arrow(54+84*i,62,54+84*i,87):'')+tile(54+84*i,112,72,35,yes(a[i])?Number(a[i]):'排除',yes(a[i])?mint:fog))),j,['只留正数','含实测零','缺测补零']),
      vals.join('＋')+'，共 '+vals.length+' 项，均值 '+mean(vals)+'。'+['漏掉实测零。','保留每次有效观测。','加入了未经观测的零。'][j],
      '实测 0 进入分母，缺测不补值。来源不同的两条有效记录即使同为 6 也各计一次。'];
  });
  add(["math.describe-histogram-location-gaps-and-tail-without-raw-values","从直方图描述集中区间、空档和尾部并保留原值限制"],'点直方柱设置甲，或拖两个圆钮，选取两组之间的全部数据（含端点组）。每组左闭右开。末组高度为零，也能按横轴点选。',[R('端点甲',1,4,2),R('端点乙',1,4,3)],(a,z)=>{
    const n=[1,9,10,0],lo=Math.min(a,z)-1,hi=Math.max(a,z),tot=sum(n.slice(lo,hi));
    return [panel(7,7,346,185)+r(4,i=>tap(0,i+1,b(39+70*i,15,70,119,'transparent')+b(39+70*i,120-9*n[i],70,9*n[i],i>=lo&&i<hi?teal:sky,0,ink)+t(74+70*i,114-9*n[i],n[i])))+
      l(39,120,319,120,ink)+r(5,i=>t(39+70*i,143,i*5))+l(39+70*lo,172,39+70*hi,172,ochre,3)+t(23,163,'甲')+t(23,190,'乙')+
      grip(74+70*(a-1),158,0,70)+grip(74+70*(z-1),185,1,70),5*lo+' ≤ x ＜ '+5*hi+'，共 '+tot+' 条，占 '+pct(tot,20)+'。',
      '5 到不足 15 有 19 条。15 到不足 20 没有记录。分组后不能还原各项的具体数值。'];
  });
  add(["math.distinguish-group-midpoint-approximation-from-sampling-uncertainty","区分组中值代替原数与样本推及总体的两次估计"],'原记录为抽取 40 盏，按组中值加权得到 920 小时。用一组能得到同一估计的模拟分组，拖动组内偏移，观察两层误差。',[C('范围',['这批样本','整批']),R('模拟原值相对中值',-40,40,0,'小时',10)],(j,v)=>{
    return [panel(7,7,346,148)+tap(0,1-j,r(2,i=>t(66,42+52*i,(850+100*i)+' h')+
      tally([12,28][i],14,112,29+i*52,()=>i?blue:teal,12,15,'rect'))+b(283,14,59,103,j?sky:fog)+
      txt(312,51,'未抽',54)+t(312,91,'?',ink,24)+t(175,140,'模拟样本均值 '+(920+v)+' h'))+rail(1,v,-40,40),
      (j?'整批尚有未测量部分。':'40 盏的组中值估计为 920 h。')+'模拟原值均值 '+(920+v)+' h。',
      '示例中 (12×850＋28×950)÷40＝920。找回原始量可消除分组近似，推及总体仍有抽样不确定性。'];
  });
  add(["math.recover-a-batch-success-count-from-cumulative-trial-records","从累计记录的前后差值得到新增一批的频率"],'前 20 次中 6 次成功，前 50 次累计成功 18 次。点不同区间，拖动累计成功次数做比较。点阵按结果分组，不代表原次序。',[C('范围',['前 20 次','前 50 次','新增 30 次'],2),R('累计成功',6,36,18,'次')],(j,v)=>{
    const x=[6,v,v-6][j],n=[20,50,30][j];
    return [panel(7,8,346,146)+r(2,i=>tap(0,i?2:0,b(17,16+i*61,211,58,i===0&&j===2||i===1&&!j?fog:ivory)+tally(i?30:20,10,32,26+i*61,a=>a<(i?v-6:6)?teal:paper,20,18)))+
      tap(0,1,note('选中 '+n+' 次',pct(x,n),x+' 次成功',286,108))+rail(1,v,6,36),
      '本段 '+x+' ÷ '+n+'，频率约 '+pct(x,n)+'。','后一批频率＝('+v+'−6)÷(50−20) ≈ '+pct(v-6,30)+'。不能直接减两个累计频率。'];
  });
  add(["math.distinguish-known-failures-from-unreadable-trial-records","单独记录无效或漏读试验，避免把缺失直接判失败"],'18 次亮、12 次不亮、5 次未知。点未知记录切换统计口径，拖标尺补做不同的假设。',[C('口径',['可读记录','假设补齐']),R('假设未知中亮',0,5,0,'次')],(j,v)=>{
    const n=j?35:30,q=j?18+v:18;
    return [panel(8,8,344,145)+tap(0,1-j,tally(30,10,28,36,i=>i<18?ochre:slate,20,23)+
      r(5,i=>tile(36+38*i,124,34,30,!j?'?':i<v?'亮':'灭',!j?fog:i<v?gold:sky)))+
      note(j?'假设值':'可读记录',pct(q,n),q+' / '+n,281,123)+rail(1,v,0,5),
      '假设未知中有 '+v+' 次亮。'+(j?'假设补齐后频率约 '+pct(q,n)+'。':'只算可读记录，频率 18÷30＝60%。'),
      '未知记录不能直接判成失败。所有 35 次的真实成功数只知在 18 与 23 之间。'];
  });
  // Counting boards keep individual identities until the selected
  // grouping actually discards them.
  add(["math.pep1b-match-row","在分类记录中选同一类的两个数相减"],'点一支笔查看同色一排，再切换借出记录。红笔原有 14 支，蓝笔原有 16 支，斜线表示借出。',[C('笔',['红笔','蓝笔'],1),C('时点',['借出前','借出后'],1)],(j,k)=>{
    const a=14+j*2,z=k*(6+j*3);
    return [stage(r(2,i=>tap(0,i,b(16,12+i*70,326,65,i===j?ivory:paper)+
      r(14+2*i,q=>{const x=27+16*q,y=22+70*i;return b(x,y,9,32,i?blue:red,1)+poly([[x,y+32],[x+9,y+32],[x+4,y+42]],sand,ink,1)+
        (k&&q<6+3*i?l(x-2,y+32,x+13,y,ink,2.5):'')})+t(312,52+i*70,14+2*i-k*(6+3*i)+' 支'))),k,['借出前','借出后'],1),
      (j?'蓝':'红')+'笔 '+a+'−'+z+'＝'+(a-z)+' 支。','借出的红笔从红色一行扣，蓝笔从蓝色一行扣。16−9＝7 支蓝笔。'];
  });
  const pear=(x,y)=>at(x,y,p('M-11 18Q-23 10-12-3Q-8-7-8-14Q0-26 8-14Q8-7 12-3Q23 10 11 18Z',gold,ochre,1.5)+l(0,-13,6,-24,jade,3));
  add(["math.tally-every-item-write-once","边检查原清单边用记号累计每类数量"],'第三件是梨，其他物品种类还没有给出。点登记栏添记号，再点梨标为已查，看是否漏记或多记。',[R('给这件记几次',0,2,0,'次'),C('第三件',['待查','已查'])],(k,j)=>{
    return [stage(r(6,i=>tap(1,1-j,tile(41+i*55,48,48,62,i===2?'':'?',i===2&&j?mint:sky)+
      (i===2?pear(151,48)+(j?l(130,70,172,27,jade,3):''):'')))+
      tap(0,(k+1)%3,tag(81,111,111,'苹果　—',ivory)+b(164,91,161,44,mint)+t(203,119,'梨')+r(k,i=>l(248+i*28,100,243+i*28,127,jade,4))),j,['待查','已查'],1),
      '第三件'+(j?'已标记。':'还未标记。')+(k===1?'梨栏记了一次。':k?'同一件多记了一次。':'梨栏还没记。'),'只新增一个梨的记号，再标明第三件已查。不能补猜其余五件的类别。'];
  });
  add(["math.read-count-table-intersection","同时核对行名和列名定位统计表里的数"],'点星期和任务追踪交点。表里只有示例位置，点号不表示实际人数。',[C('星期',['一','二','三'],1),C('任务',['擦桌','扫地'],1)],(j,k)=>[
    stage(r(3,i=>tap(0,i,tag(79,57+36*i,108,'星期'+'一二三'[i],j===i?gold:fog)))+r(2,h=>tap(1,h,tag(186+h*106,23,96,['擦桌','扫地'][h],k===h?gold:fog)+
      r(3,i=>tile(186+h*106,57+36*i,94,30,i===j&&k===h?'这里':'·',i===j&&k===h?mint:i===j||k===h?sky:ivory)))),k,['擦桌','扫地'],1),
    '第 '+(j+1)+' 个数据行和第 '+(k+1)+' 个数据列相交，表示星期'+'一二三'[j]+['擦桌','扫地'][k]+'的人数。','先找星期二一行，再找扫地一列。没有读数就不能补猜人数。']);
  add(["math.check-whether-unlabelled-tallies-identify-a-classification","给分类记录补上能看懂的类别名称"],'记录只写气球 4 个和 3 个。右边小点表示模拟实物颜色。点问号试填两种不同的标签，再对照一组假设的实物。',[C('标签',['不标颜色','红在前','蓝在前']),C('模拟实物',['红 4 个','红 3 个'])],(j,k)=>{
    return [stage(r(2,i=>tap(0,(j+1)%3,tag(63,44+65*i,86,j?['红','蓝'][i^(j-1)]:'?',j?cold[i]:fog)+
      r(4-i,q=>{const x=136+43*q,y=40+i*63;return l(x,y,x-6,y+27,slate)+ellipse(x,y,14,19,!j?fog:i^(j-1)?blue:red)})+t(309,48+i*65,4-i+' 个')+d(341,42+i*65,6,i===k?red:blue))),j,['无名称','红在前','蓝在前']),
      '模拟实物为红 '+(4-k)+' 个、蓝 '+(3+k)+' 个。'+(!j?'原表只能算出共 7 个。':j===1+k?'对应实物。':'标签和实物不符。'),'两串数对应哪种颜色要有原始记录。单凭合计不能恢复名称。'];
  });
  function ledger(info,reading){
    const labels=reading?['教师','学生']:['美工','阅读'];
    add(info,reading?'拖动标尺改变上午学生的补登记数量。观察同一个格子怎样影响行、列和全表。':'点表内各格，核对所在行与列。切换合并方向，比较两种总和。',[C('查看',['按时段','按'+(reading?'身份':'活动')]),C('定位',['左上','右上','左下','右下'],1),R(reading?'上午学生补记':'上午阅读补记',0,3,0,reading?'人':'次')],(j,k,z)=>{
      const A=reading?[7,13+z,9,15]:[5,8+z,7,6],rows=[A[0]+A[1],A[2]+A[3]],cols=[A[0]+A[2],A[1]+A[3]],Y=i=>62+i*33,X=i=>137+81*i;
      return [panel(7,5,346,149)+r(3,i=>t(X(i),30,labels[i]||'合计')+t(52,Y(i)+5,['上午','下午','合计'][i]))+
        r(4,i=>{const on=j?i%2===k%2:Math.floor(i/2)===Math.floor(k/2);
          return tap(1,i,tile(X(i%2),Y(Math.floor(i/2)),74,30,A[i],i===k?gold:on?mint:fog));
        })+tap(0,1-j,r(2,i=>tile(X(2),Y(i),74,30,rows[i],j?fog:sky)+tile(X(i),Y(2),74,30,cols[i],j?sky:fog)))+
        tap(2,(z+1)%4,tile(X(2),Y(2),74,30,sum(A),gold))+rail(2,z,0,3),
        (k<2?'上午':'下午')+labels[k%2]+A[k]+'，'+(j?'按列':'按行')+'核对 '+(j?cols:rows).join('＋')+'＝'+sum(A)+'。',
        '上午共 '+rows[0]+'，'+labels[1]+'共 '+cols[1]+'，全天共 '+sum(A)+'。行、列合计是同一批数据的两种算法。'];
    });
  }
  ledger(["math.audit-a-two-way-count-table-by-summing-both-margins-to-the-same-total","用行合计与列合计双向核对同一张分类统计表"],false);ledger(["math.update-both-margins-on-a-two-way-table-after-one-cell-count-changes","更正交叉表一格时同步更新两侧分量和全表人数"],true);
  add(["math.identify-what-a-category-tally-can-no-longer-reveal-about-order-or-individuals","判断分类合计后还能回答哪些关于原记录的问题"],'点上面的票，在两种假设的投票顺序间切换。下方拉条改变跳绳票数，总票数固定 12。',[C('排列',['先跳绳','先拍球']),R('跳绳票',1,11,7,'票')],(j,v)=>[
    panel(7,7,346,146)+tap(0,1-j,r(12,i=>tile(31+i*27,34,24,33,(j?i>=12-v:i<v)?'绳':'球',(j?i>=12-v:i<v)?mint:sand))+
      r(2,i=>t(51,85+40*i,['跳绳','拍球'][i])+b(86,66+40*i,20*(i?12-v:v),24,i?gold:teal)+t(327,85+40*i,i?12-v:v)))+rail(1,v,1,11),
    (j?'拍球票':'跳绳票')+'排在前面，两项相差 '+Math.abs(2*v-12)+' 票。','同样的票数可以来自不同顺序，汇总值不能证明个人选择或投票次序。']);
  add(["math.use-response-identifiers-to-find-an-omission-hidden-by-a-repeat","图表总数碰巧对上时，还要核对每人的一次记录"],'一人只能登记一次。点名册查每个人的登记数，再按复核答卷把卡片记录转给 C。',[C('名册',['A','B','C','D'],1),C('登记',['原表','复核后'])],(j,k)=>{
    const rows=k?[0,1,2,3]:[0,1,1,3],n=rows.filter(x=>x===j).length;
    return [stage(r(4,i=>{
      const X=v=>54+84*v;
      return tap(0,i,tag(X(i),29,69,'ABCD'[i],j===i?gold:sky))+tap(0,rows[i],l(X(rows[i]),44,X(i),103,j===rows[i]?ochre:slate,2.7)+tag(X(i),120,69,'书笔卡书'[i],j===rows[i]?gold:mint));
    }),k,['原名单','复核更正'],1),'ABCD'[j]+' · 登记 '+n+' 次。'+(k?'已按原答卷核实每人一次。':'总数 4 仍掩盖了 B 重复、C 缺失。'),'更正必须对照答卷。B 实际选笔，C 选卡。只核对总数会漏掉这类问题。'];
  });

  add(["math.fraction-report-denominator","为分组统计中的同一个人数选择正确分母"],'每点一名学生。点甲班或其余同学改变分母，拖动甲班合唱人数。原记录 18 名。',[C('整体',['甲班','全年级']),R('合唱',1,30,18,'人')],(j,n)=>{
    const z=j?120:30;
    return [panel(6,7,348,145)+tap(0,1-j,tally(120,15,20,21,i=>i<n?jade:i<30?gold:j?sea:fog,14,16)+b(12,12,211,32,'none',4,ochre,2))+
      note(j?'全年级':'甲班',frac(n,z),n+' / '+z,288,111)+rail(1,n,1,30),
      n+' 人占'+(j?'全年级':'甲班')+'的 '+ratio(n,z)+'。','只改变比较的整体，参加合唱的这组人不变。18÷120＝3/20。'];
  });
  add(["math.combine-quarter-counts","从季度人数表计算半年所占份额"],'点第一或第二季度，查看占全班的份额。原题一季度 6 人，二季度 9 人。拖动第二季人数，全年固定 36 人。',[C('季度',['第一季','第二季','上半年'],2),R('第二季',1,18,9,'人')],(j,v)=>{
    const a=[6,v,6+v][j];
    return [panel(7,7,346,146)+tap(0,(j+1)%3,tally(36,9,32,38,i=>i<6?(j!==1?teal:fog):i<6+v?(j!==0?blue:fog):paper,21,28,'rect'))+
      tap(0,2,note(['第一季','第二季','上半年'][j],frac(a,36),a+' / 36',281,122))+rail(1,v,1,18),
      '第二季 '+v+' 人。选中 '+ratio(a,36)+'。','每人只属于一个出生季度。上半年占 '+(6+v)+'/36＝'+frac(6+v,36)+'。'];
  });
  add(["math.count-events-separately","把分项优秀的人次与获评过的不同人数分开报告"],'每列对应一人，每行对应一个项目。把二、三项分别右移一倍、两倍的所选列数，越过末列从第一列继续。点一列看该人获评次数。',[R('错开',0,12,0,'列'),R('查看第',1,35,1,'人')],(v,j)=>{
    const hits=i=>[i<16,i>=v&&i<v+14,i>=2*v&&i<2*v+12||i<2*v+12-35],covered=range(35).filter(i=>hits(i).some(Boolean)).length;
    return [panel(7,7,346,147)+r(35,i=>tap(1,i+1,r(3,k=>b(15+i*9.43,21+k*27,8,23,hits(i)[k]?warm[k]:fog,1))+
      (i===j-1?b(14+i*9.43,15,10,88,'none',2,ochre,2):'')))+
      txt(180,132,'16＋14＋12＝42 人次 · '+covered+' 人',310)+rail(0,v,0,12),
      '第 '+j+' 人获评 '+hits(j-1).filter(Boolean).length+' 次。当前 '+covered+' 人获评。','各项相加为人次。同一列多个色块只对应一名同学。'];
  });
  add(["math.bnu-six-upper-nested-age","核对年龄分组的包含关系再比较人数"],'每格十人。点深浅区域切换包含关系，拖动 65 岁及以上人数。总数 420 不变，原记录 310。',[C('范围',['60 岁起','65 岁起','60～64 岁'],2),R('65 岁起',100,420,310,'人',10)],(j,v)=>{
    const n=[420,v,420-v][j];
    return [panel(7,7,346,147)+tap(0,(j+1)%3,tally(42,7,31,23,i=>i<v/10?(j===2?fog:teal):j===1?fog:gold,25,23,'box'))+
      note(['60 岁起','65 岁起','60～64 岁'][j],n+' 人',n/10+' 格',278,127)+rail(1,v,100,420),
      '65 岁起 '+v+' 人，所选 '+n+' 人。','65 岁起的人已在 60 岁起的集合内。60～64 岁人数为 420−'+v+'＝'+(420-v)+'。'];
  });
  add(["math.corner-tile-count-once","区分沿两边已经摆好的方片数和铺满还差的方片数"],'点方格区域选择要合并的边，拖动调整宽度。整张长方形有 4 行，起始每行 6 格。',[C('区域',['顶行','左列','合并'],2),R('一行',3,9,6,'块')],(j,n)=>[
    panel(7,7,346,147)+r(4*n,i=>{const col=i%n,row=Math.floor(i/n);
      return tap(0,!row&&col?0:!col&&row?1:2,b(18+col*21,32+row*24,19,22,!i?gold:!row&&j!==1?teal:!col&&j!==0?blue:fog,2));
    })+note('已摆 '+[n,4,n+3][j]+' 块','共 '+4*n+' 块','还差 '+(4*n-[n,4,n+3][j]),277,130)+rail(1,n,3,9),
    '每行 '+n+' 格。当前已选 '+[n,4,n+3][j]+' 格。','顶行和左列共享一个角，合计 '+n+'＋4−1＝'+(n+3)+' 块，铺满还差 '+(3*n-3)+' 块。']);
  function border(info,start,flower){
    const labels=['上下两边','补左右','核对四角'];
    add(info,'每边起始 '+start+' 个，含两端。点四角查重复，拖动每边个数观察总数怎样增加。',[C('清点',labels,1),R('每边',3,10,start,'个')],(j,n)=>{
      const size=117/(n-1),radius=Math.min(9,size*.37);
      return [panel(7,7,346,147)+r(n*n,i=>{
        const u=i%n,v=Math.floor(i/n),x=39+size*u,y=22+size*v,side=!u||u===n-1,ends=!v||v===n-1;
        if(!side&&!ends)return '';
        const corner=side&&ends,c=corner&&j===2?ochre:ends?teal:j?blue:fog;
        return tap(0,corner?2:ends?0:1,(flower?d(x,y,radius,c)+b(x-radius*.73,y+radius*.3,radius*1.46,radius*.7,orange,1):d(x,y,radius,c))+
          (corner&&j===2?ring(x,y,radius+3):''));
      })+tap(0,(j+1)%3,note(labels[j],j?4*n-4:2*n,j===2?'四角减 4':j?'再加 '+(2*n-4):'中间未计',267,148))+rail(1,n,3,10),
      labels[j]+' · 每边 '+n+'，当前计入 '+(j?4*n-4:2*n)+' 个。','上下各 '+n+'，左右各补 '+(n-2)+'，共 '+(4*n-4)+' 个。每边再多一个，整圈多四个。'];
    });
  }
  border(["math.bnu-two-upper-border-split","把空心长方形分成不重叠的四段"],4,false);border(["math.hollow-dot-growth","用四个角不重复的数法解释点框每次增加几颗"],6,false);border(["math.jj4a-corner-lights","按每边灯数合计时扣除四个重复角点"],9,true);
  // Each cell is one ordered physical outcome. Equal labels on
  // different cards remain distinct until after counting.
  function matrix(info,prompt,rows,cols,labels,rule,explain,first=1,render=(a,z)=>a+z){
    const n=rows.length,m=cols.length,coords=range(n*m,i=>[Math.floor(i/m),i%m]),W=174/m,H=117/n;
    add(info,prompt+'点表格核对一格。绿格计入本层，红叉为不允许的组合。',[C('范围',labels),R('行优先格号',1,n*m,first)],(j,k)=>{
      const [a,z]=coords[k-1],test=coords.map(([u,v])=>rule(j,u,v)),cnt=test.filter(x=>x>0).length,all=test.filter(x=>x>=0).length;
      return [stage(r(m,i=>tap(1,1+a*m+i,tile(41+W*(i+.5),21,W-3,23,cols[i],i===z?gold:sky)))+
        r(n,i=>tap(1,1+i*m+z,tile(25,33+H*(i+.5),31,H-3,rows[i],i===a?gold:sky)))+
        r(n*m,i=>{const [u,v]=coords[i],x=41+W*(v+.5),y=33+H*(u+.5);
          return tap(1,i+1,b(x-W/2+2,y-H/2+2,W-4,H-4,test[i]<0?fog:test[i]?mint:ivory,3,k===i+1?ochre:'none',2.6)+
            txt(x,y+5,test[i]<0?'×':render(rows[u],cols[v],j,u,v),W-6,test[i]<0?coral:ink,14));
        })+note('行 '+rows[a]+' · 列 '+cols[z],cnt+' 格',all+' 格可选',284,118),j,labels),
        labels[j]+' · '+rows[a]+' 行、'+cols[z]+' 列得到 '+render(rows[a],cols[z],j,a,z)+'，'+(test[k-1]<0?'不允许。':test[k-1]?'在选区内。':'不在选区。'),explain(j,cnt,all,a,z)];
    });
  }
  const same=['0','2','5','8'],digits=['2','4','7'],four=['A','B','C','D'],chip=['1a','1b','2'],alleles=['A','a'],rw=['红1','红2','红3','白'],tickets=['R1','R2','W'];
  matrix(["math.five-multiple-card-count","按末位分类数清含零卡片能组成的两位五的倍数"],'行是十位，列是个位。用 0、2、5、8 各一张。',same,same,['末位 0','末位 5','合计'],(j,u,v)=>!u||u===v?-1:+((j!==1&&!v)||(j!==0&&v===2)),
    (j,n)=>'本层有 '+n+' 个。末位 0 可得 20、50、80，末位 5 可得 25、85。共 5 个。',5);
  matrix(["math.complete-and-audit-a-two-stage-outcome-grid","按行列标记补全双阶段结果表并检查漏列"],'横向找第二个标签，纵向找第一个。检查乙行第 2 项。',['甲','乙'],['1','2','3'],['乙行','第 2 列','交叉'],(j,u,v)=>+[u===1,v===1,u===1&&v===1][j],
    ()=>'乙行与第 2 列交点只能填（乙，2），其余五格各有自己的标签。',5,(a,z)=>a+'·'+z);
  matrix(["math.build-a-simple-inheritance-table-with-equal-parental-contributions","用一张两来源结果表区分杂合组合与显性表现的概率"],'行和列分别独立、等可能地给出 A 或 a。保留来源顺序。',alleles,alleles,['行给 A','列给 A','至少一个 A','杂合'],(j,u,v)=>+[!u,!v,!u||!v,u!==v][j],
    (j,n)=>'四种来源组合等可能，本层占 '+frac(n,4)+'。Aa 和 aA 在两个不同格，AA 只占一格。',3);
  matrix(["math.paired-spinner-subdivision","将不等扇区等分后按两次的颜色次序计数"],'红色 270° 拆成三个同样的 90° 区，另一区为白。行列为独立的两次转动。',rw,rw,['先红','后白','同时满足'],(j,u,v)=>+[u<3,v===3,u<3&&v===3][j],
    (j,n)=>'当前 '+n+'/16。先红后白的交点有 3 格，概率 3/16。',4,(a,z)=>a[0]+z[0]);
  matrix(["math.repeated-label-tie-allocation","按实物卡片配对核对同分规则对胜率的影响"],'三张实物卡，1a、1b 都写着 1。甲抽后放回，乙再独立抽取。',chip,chip,['同为 1','同为 2','全部同分'],(j,u,v)=>+(j===0?u<2&&v<2:j===1?u===2&&v===2:(u===2)===(v===2)),
    (j,n)=>'本层 '+n+'/9。同分有 4＋1＝5 格。',2,(a,z)=>a[0]+'·'+z[0]);
  matrix(["math.bnu-seven-upper-digit","按各数位出现次数求排列和"],'2、4、7 三张数字卡。行作十位，列作个位。',digits,digits,['候选格','排除重复','固定十位 2'],(j,u,v)=>j&&u===v?-1:+(j!==2||u===0),
    (j,n)=>'选区有 '+n+' 格。合法数为 24、27、42、47、72、74，每个数字在每一位各出现 2 次，总和 286。',2);
  const unordered=(a,z)=>a+'·'+z;
  matrix(["math.remove-repeat-identities-from-a-without-replacement-outcome-grid","在不放回有序表中划掉重复抽到同一实体的格子"],'三张签的编号各不相同，行先列后，抽出第一张后不放回。',tickets,tickets,['先列全部','排除重抽','两红签'],(j,u,v)=>j&&u===v?-1:+(j!==2||u<2&&v<2),
    ()=>'去掉对角线，剩 6 个有序结果。R1 与 R2 同色但可连续出现。',2,unordered);
  matrix(["math.combine-unordered-draws-only-when-each-pair-has-equal-multiplicity","把顺序无关的抽取结果成对合并并检查权重"],'四张卡不放回，行是第一次，列是第二次。',four,four,['全部候选','不放回','A 与 B'],(j,u,v)=>j&&u===v?-1:+(j!==2||u+v===1),
    (j,n)=>'本层 '+n+' 格。12 个合法次序两两合并为 6 个无序对，AB 和 BA 共同占 2/12。',2,unordered);

  const cards=(n,sel,f,choose,cols=5)=>r(n,i=>{
    const x=32+(i%cols)*288/(cols-1),y=46+66*Math.floor(i/cols);
    return tap(choose,i+1,b(x-20,y-23,41,48,f(i+1)?mint:paper,6,i+1===sel?ochre:slate,i+1===sel?3:1)+t(x,y+6,i+1));
  });
  function union(info,n,v,marked){
    const labels=['第一类','第二类','重合','至少一类'];
    add(info,(marked?'先看圆标 5 张、星标 4 张、两标同时有 2 张。外圈数量未知，图中只摆有标记的卡。再切换到倍数题。':'从 1 到 10 中找偶数或 5 的倍数。')+'点卡片逐张核对。',[C('统计',labels,3),R('追踪编号',1,n,marked?4:10),...(marked?[C('情形',['双标卡','1 到 12'])]:[])],(j,k,u)=>{
      const stars=marked&&!u,a=stars?7:n,z=k,hit=q=>stars?[q<=5,q>=4]:[q%2===0,q%v===0],selected=q=>{const [x,y]=hit(q);return [x,y,x&&y,x||y][j]},total=range(a,i=>i+1).filter(selected).length,who=hit(z);
      let art=cards(a,z,selected,1,stars?4:n/2);
      if(stars)art+=(z>7?tag(316,113,65,z+' 无卡'):'' )+r(7,i=>{const x=32+96*(i%4),y=46+66*Math.floor(i/4);return tap(1,i+1,(i<5?d(x-10,y-13,5,blue):'')+(i>=3?t(x+11,y-9,'★',coral,12):''))});
      return [stage(art,j,stars?['圆','星','重合','合并']:['偶数',v+' 的倍数','重合','合并']),
        (stars?'双标卡':'倍数题')+' · '+z+(z>a?' 号不在这份清单。':' 号符合 '+who.filter(Boolean).length+' 类。')+labels[j]+'共 '+total+' 张。',
        stars?'有标记的卡共 5＋4−2＝7 张，整副牌数量未知。':n===10?'10 已是偶数，再补入 5，共 6 个。':'6、12 各重复一次，6＋4−2＝8 个。'];
    });
  }
  union(["math.count-union-with-shared-outcomes","用清单去掉两个随机事件中的重复结果"],10,5,false);union(["math.count-overlapping-qualifiers-once-in-an-event-union","统计满足至少一个条件的结果时去掉重复计数"],12,3,true);
  add(["math.simulate-a-specified-chance-with-equal-labeled-random-digits","用等可能数字给重复实验设置指定的成功机会"],'0 至 9 十个数字等可能。拖标记改变连续的成功数字个数，点数字改变起始位置，超过 9 再从 0 数。',[R('成功个数',1,10,3),R('从数字',0,9,0)],(n,k)=>{
    const ok=i=>(10+i-k)%10<n;
    return [panel(7,8,346,146)+r(10,i=>tap(1,i,tile(45+67*(i%5),45+66*Math.floor(i/5),55,45,i,i===k?gold:ok(i)?mint:fog)))+
      rail(0,n,1,10),'成功数字 '+range(10).filter(ok).join('、')+'，成功概率 '+n+'/10＝'+n/10+'。','只要三张不同数字映射到成功，概率就为 0.3。0 到 3 含四个数。'];
  });
  add(["math.distinguish-any-match-from-designated-pair","区分任意两人相同和指定两人相同"],'甲 3 月、乙 5 月。点月份移动丙，再检查指定一对与任意一对。',[C('问题',['甲乙','甲丙','乙丙','任意一对'],3),R('丙生日月',1,12,5,'月')],(j,k)=>{
    const a=[3,5,k],pairs=[[0,1],[0,2],[1,2]],yes=pairs.filter(([x,y],i)=>(i===j||j===3)&&a[x]===a[y]);
    return [stage(r(12,i=>tap(1,i+1,tile(24+i*28,127,26,29,i+1,i+1===k?gold:sky,ink,13)))+
      r(3,i=>tap(0,i,l(69+112*i,54,24+(a[i]-1)*28,112,j===3||pairs[j].includes(i)?teal:fog,3)+tag(69+112*i,35,98,ABC[i]+a[i]+'月'))),j,['甲乙','甲丙','乙丙','任意']),
      '丙在 '+k+' 月。'+['甲乙','甲丙','乙丙','任意一对'][j]+' · '+(yes.length?yes.map(([x,y])=>ABC[x]+ABC[y]).join('、')+'同月。':'不符合。'),'乙丙同月就能说明存在同月的一对，不必甲也在同一个月。'];
  });
  add(["math.compare-win-shares-when-a-tied-round-is-replayed","区分单轮胜率与平局重来后的胜者份额"],'均匀抽八张卡中的一张。点平局切到独立重抽，调整甲胜卡数，甲乙胜卡合计为四。原题各两张。',[C('口径',['单轮','平局重来']),R('甲胜卡',1,3,2,'张')],(j,v)=>[
    panel(7,6,346,149)+tap(0,1-j,r(8,i=>tile(57+i%4*82,46+68*Math.floor(i/4),67,50,i<v?'甲':i<4?'乙':j?'重抽':'平',i<v?mint:i<4?sky:j?fog:sand)))+rail(1,v,1,3),
    (j?'最终':'本轮')+'甲胜 '+frac(v,j?4:8)+'，乙胜 '+frac(4-v,j?4:8)+'。','平局放回重抽，规则不变。决定胜负的四张中甲占 '+v+' 张。起始双方最终胜率都是 1/2。']);
  add(["math.list-possible-totals-when-choosing-two-of-three-distinct-boxes","从三个实物盒中选不同的两盒，列全可能的总数"],'点不选的那只盒子，再拖动目标数。两整盒必须不同，不拆分。',[C('留下',['甲盒','乙盒','丙盒'],2),R('目标',4,9,8,'枚')],(j,v)=>[
    panel(7,8,346,145)+r(3,i=>tap(0,i,b(18+115*i,35,93,74,i===j?fog:mint)+tally(i+2,2,49+115*i,58,()=>i===j?slate:ochre,31,30)+t(65+115*i,136,ABC[i]+'盒 '+(i+2))))+rail(1,v,4,9),
    '留下'+ABC[j]+'，选中两盒共 '+(7-j)+' 枚。目标 '+v+'，差 '+Math.abs(v-7+j)+' 枚。','只能得到 2＋3、2＋4、3＋4，即 5、6、7。']);
  add(["math.maximize-a-number-while-controlling-how-many-zeros-are-read","按读零次数限制排列数字卡"],'点下排数位把 0 放入候选位置。其余四张按当前次序排，先检查首位和读零，再比大小。',[C('其余数字',['8642','8624','8462']),R('零的位置',1,5,4)],(j,v)=>{
    const a=[...['8642','8624','8462'][j]];a.splice(v-1,0,'0');
    return [panel(8,8,344,145)+r(5,i=>tap(1,i+1,t(47+66*i,37,'万千百十个'[i])+tile(47+66*i,91,57,76,a[i],a[i]==='0'?gold:mint,ink,24)+r(Number(a[i]),h=>d(29+66*i+h*5,115,1.65,teal))))+rail(1,v,1,5),
      a.join('')+' · '+(v===1?'首位为零，不能组成五位数。':v<5?'内部零要读出。':j?'末尾零不读，还可比较高位。':'不读零的最大数。'),'0 只能放在个位而不读出，非零数字由大到小排成 86420。'];
  });
  add(["math.enumerate-one-success-by-positions-in-three-trials","用成功所在位置列全三步试验中恰成功一次的路径"],'点任一次改变 0 或 1。下方的三条横排是成功一次的全部路径。',[0,1,2].map(i=>C('第'+(i+1)+'次',['失败','成功'],i===1?1:0)),(a,z,w)=>{
    const bits=[a,z,w],n=sum(bits);
    return [panel(7,7,346,185)+r(3,i=>tap(i,1-bits[i],tile(77+103*i,43,83,52,bits[i],bits[i]?gold:sky,ink,20)))+
      r(3,j=>r(3,i=>tap(i,1-bits[i],tile(77+103*i,94+j*34,89,29,+(i===j),n===1&&bits[j]?mint:fog)))),
      bits.join('')+' · 成功 '+n+' 次。'+(n===1?'第 '+(bits.indexOf(1)+1)+' 次成功。':'不是恰好一次。'),'只让一个位置为 1，得到 100、010、001 三种次序。'];
  });
  function census(info,uniform){
    const total=uniform?24:40;
    add(info,(uniform?'给示例班 24 名同学订演出服，格子代表尺码表。':'调查 40 人班的活动时间，格子代表个人记录。')+'点一格标出已逐个核对到哪一位，再查看另一种调查任务。',[R('逐人核实',1,total,total/2,'人'),C('任务',uniform?['全班做衣服','估计意愿']:['全班个人记录','分组人数'])],(v,j)=>{
      const a=uniform?6:8;
      return [stage(r(total,i=>tap(0,i+1,tile(29+i%a*24,26+Math.floor(i/a)*27,22,24,i+1,i<v?(j&&!uniform?(i<7?sand:i<16?sky:mint):mint):fog,ink,12)))+
        note(j?(uniform?'只求群体估计':'小于 3 小时'):'已确认',!uniform&&j?Math.min(v,16)+' 人':v+' 人','待核 '+(total-v)+' 人',286,113),j,uniform?['逐人尺码','估计意愿']:['全班记录','按时长分组'],1),
        '已核实 '+v+' 人。'+(j?uniform?'估计意愿可以另取有代表性的样本。':'题设分组为 7、9、24 人。':v===total?'人人有记录，属于普查。':'尚不能提供每个人的结果。'),
        uniform?'估计比例和为每人订衣服目的不同。定做尺码须覆盖全班。':'全班已知不足 2 小时 7 人，2 到不足 3 小时 9 人，至少 3 小时有 40−7−9＝24 人。'];
    });
  }
  census(["math.bnu-seven-upper-f-full-count","辨认完整调查范围和分组人数合计"],false);census(["math.survey-missing-person","根据是否需要逐人结果选择调查方式"],true);
  add(["math.restore-the-full-frame-between-rounds-and-compare-sample-means-to-a-known-class-mean","在重复抽样前恢复全班抽签名单，用全班均值核对各轮误差"],'一班 30 张卡。点抽出的六张，在抽取和还原间切换，再看三轮与总体均值的差。亮色只是一组可能的卡。',[C('卡组',['抽取前','抽出六张','还原全班'],1),C('示例轮次',['第一轮','第二轮','第三轮'])],(j,k)=>{
    const avg=[149,152,150][k],ids=range(6,i=>(7*i+3*k)%30);
    return [stage(tap(0,j===1?2:1,tally(30,6,29,25,i=>ids.includes(i)?j===1?fog:j===2?gold:teal:teal,31,26,'tile'))+
      tap(1,(k+1)%3,note('池内 '+(j===1?24:30)+' 张',avg+' cm','全班 150 cm',278,130)),j,['抽取前','暂不放回','放回六张']),
      (j===1?'暂不放回则剩余 24 人。':j?'还原全部 30 人的抽取机会。':'初始 30 人都可参加。')+'示例第 '+(k+1)+' 轮均值减总体为 '+(avg-150)+' cm。',
      '一轮内部不重复，下一轮开始前应还原全班名单再随机抽取。给出的样本均值另有记录，不由卡号计算。'];
  });
  add(["math.simple-random-sample-draw-distinct-ids-from-full-frame","从完整编号名单随机抽取互不重复的个体"],'每人一张不同编号卡。点选名单范围，再逐张展开一份可能的抽取记录。灰色未进入名单，金色已抽出。',[C('范围',['仅前排','举手优先','全班名单']),R('已抽',1,6,4,'张')],(j,v)=>{
    const draws=[[2,6,5,1,4,3],[4,11,18,25,32,2],[8,13,2,31,36,15]][j].slice(0,v);
    return [panel(7,7,346,147)+r(36,i=>tap(0,(j+1)%3,tile(30+i%9*37,28+35*Math.floor(i/9),33,31,i+1,draws.includes(i+1)?gold:j===2||!j&&i<6||j===1&&[4,11,18,25,32,2,1,10].includes(i+1)?mint:fog)))+
      rail(1,v,1,6),['其他排不能被抽到。','是否举手影响机会。','全班每人有一张卡。'][j]+'这次取 '+draws.join('、')+'。',
      '示例是可复查的固定次序。实际简单随机抽样从完整的 36 人名单无放回地随机选 6 人。'];
  });
  add(["math.distinguish-simple-random-selection-from-guaranteed-balance-in-one-realized-sample","区分同等抽中机会和某一次随机样本必然构成均衡"],'两班各 8 张不同的卡，混合后无放回选 4 张。拖动甲班张数，点任意一班查看入选和未入选。',[R('样例甲班',0,4,4,'人'),C('追踪',['甲班','乙班'])],(v,k)=>[
    panel(8,7,344,145)+r(2,i=>tap(1,i,tag(56,45+68*i,69,ABC[i]+'班',k===i?gold:sky)+
      r(8,h=>tile(113+30*h,45+68*i,27,38,h+1,h<(i?4-v:v)?mint:fog))))+rail(0,v,0,4),
    '示例中'+ABC[k]+'班抽到 '+(k?4-v:v)+' 人。'+(v===4||!v?'恰好全来自一班。':'两班都有人。'),'检查随机性应看名单与抽取过程。每人机会相同，并不保证一次抽取必定各班两张。']);
  add(["math.distinguish-sample-size-from-representativeness","区分记录数量与样本代表性"],'三年级组分别有 8、12、16 人。点不同年级，比较合计同为 9 人的三种名额分法。',[C('渠道',['同一地点','同一个班','按比例']),C('观察',['甲组','乙组','丙组'])],(j,k)=>{
    const a=[8,12,16],q=[[1,3,5],[0,9,0],[2,3,4]][j];
    return [stage(r(3,i=>tap(1,i,tag(41,33+47*i,54,ABC[i]+'组',i===k?gold:sky)+tally(a[i],16,84,33+47*i,v=>v<q[i]?jade:fog,14,14)+txt(324,38+47*i,q[i]+'/'+a[i],47,ink,12))),j,['同一地点','同班','按比例']),
      ABC[k]+'组入样比例 '+pct(q[k],a[k])+'。'+['在特定地点等待会漏掉不来的人。','另外两组没有入选机会。','各年级组均取 1/4。'][j],'合理分配名额之后，还要在各组完整名单内随机抽取。示例只显示数量，不表示按前后排选人。'];
  });
  add(["math.bnu-seven-upper-f-cost","按检测代价选择调查方式"],'一批 24 只模拟灯泡还要销售。点数量查看若检查到失效会占用多少只，再和只核编号对照。只做统计模拟。',[C('记录',['只核编号','抽查寿命','全部寿命'],1),R('计划抽样',1,12,4,'只')],(j,n)=>{
    const a=[0,n,24][j];
    return [panel(7,8,346,146)+tap(0,(j+1)%3,r(24,i=>{const x=30+i%6*31,y=21+33*Math.floor(i/6);return d(x,y,10,i<a?slate:gold,ink)+b(x-6,y+8,12,7,ink,2)}))+
      note('占用 '+a+' 只','余 '+(24-a)+' 只',['无寿命记录','取代表样本','无货可留'][j],282,119)+rail(1,n,1,12),
      '拟抽 '+n+' 只。按当前方案检查寿命 '+a+' 只，余 '+(24-a)+' 只。','核编号不能说明寿命，全部耗尽又无法销售。了解一批产品的情况可考虑随机抽查。'];
  });
  add(["math.diagnose-marked-sample-bias-in-display","在估算海报上解释标记样本偏多造成的偏差"],'盒中共 20 张，5 张有标记。点上层查看样本，再拖标尺改变上层五张中的标记数。',[C('范围',['全盒','只取上层'],1),R('上层有标记',0,5,5,'张')],(j,v)=>{
    const a=j?v:5,n=j?5:20;
    return [panel(7,8,346,146)+tap(0,1-j,tally(20,5,36,30,i=>i<v||i>=5&&i<10-v?ochre:fog,36,33,'box')+b(17,12,182,j?36:137,'none',5,blue,2.5))+
      note(j?'选上层':'全盒',pct(a,n),a?'反推约 '+num(5*n/a,2)+' 张':'不可除以零',276,134)+rail(1,v,0,5),
      '上层 '+v+' 张有标记，所选范围内占 '+pct(a,n)+'。'+(a?5*n/a<20?'比全盒比例高，反推总量偏小。':5*n/a>20?'比例偏低，反推量偏大。':'比例相同。':'零比例不能用于反推。'),
      '反推总量＝已知标记数 ÷ 样本标记比例。上层全是标记时会估成 5 张，实际 20 张。'];
  });
  function sample(info,groups,question,caution,max=100){
    const names=groups.split('/');
    add(info,question+'两行代表两类可被访问者。拖动样本数，再换抽取渠道。条长表示示例名额，不代表调查结果。',[C('来源',['只取第一类','覆盖两类']),R('总样本',10,max,max,'人',10)],(j,n)=>{
      const a=j?[n/2,n/2]:[n,0];
      return [panel(7,8,346,146)+r(2,i=>tap(0,1-j,txt(80,36+63*i,names[i],133)+t(296,36+63*i,a[i]+' 人')+
        b(23,46+63*i,312,22,fog,3)+(a[i]?b(23,46+63*i,312*a[i]/max,22,warm[i],3):'')))+rail(1,n,10,max),
        '共 '+n+' 人。'+names[1]+'分到 '+a[1]+' 个名额。'+(j?'还要核对两类的实际占比和组内抽法。':caution),
        '名单之外的人没有入选机会。增加单一渠道的样本量不能弥补另一类的遗漏，两边各半也只是示例。'];
    });
  }
  sample(["math.sample-representativeness","识别抽样渠道造成的系统偏差"],'校队成员/非校队成员','想了解全校课后运动习惯。','运动积极程度可能被高估。');
  sample(["math.bnu-seven-upper-f-location","找出调查地点带来的样本偏差"],'常到借阅处/不来借阅处','调查全社区的读书习惯。','借阅点只能遇到来这里的人。');
  sample(["math.bnu-seven-upper-f-coverage","用答卷覆盖范围检查大样本的偏差"],'校车乘客/非乘客','从校车乘客名单抽 500 人研究全校到校方式。','非乘客不在名单里。',500);
  sample(["math.bnu-seven-upper-f-fans-bias","解释只访问爱好者产生的选择偏差"],'合唱社团成员/其他学生','估计全校喜欢合唱的学生比例。','喜欢者比例可能偏高。');

  function forecast(info,base,time){
    add(info,time+'降水概率 '+base+'%。拖动预报值，再点下方模拟时段。每格只表示一成机会，不是时钟。',[R('预报概率',10,90,base,'%',5),C('可能实况',['没有下雨','短时有雨','较长时间有雨'],1)],(v,k)=>{
      const end=[0,1,5][k];
      return [panel(7,7,346,148)+t(181,31,'有雨 '+v+'% · 无雨 '+(100-v)+'%')+
        b(30,43,300,26,fog,3)+b(30,43,3*v,26,blue,3)+r(9,i=>l(60+30*i,43,60+30*i,69,paper,1))+grip(30+3*v,56,0,3)+
        tap(1,(k+1)%3,r(6,i=>tile(52+i*51,118,46,40,i<end?'雨':'干',i<end?sky:ivory)))+tabs(1,k,['整段无雨','短时有雨','较久有雨']),
        '有雨概率 '+v+'%，无雨概率 '+(100-v)+'%。当前示意中 '+end+' 段有雨。',
        '预报说的是某个时段是否下雨的机会，不能用来分配时长。三个示例仅展示可能的时长差别。'];
    });
  }
  forecast(["math.rainfall-forecast-scope","把降水可能性的大小同降水时长和必然结果分开"],80,'本镇明天上午');forecast(["math.forecast-chance-not-duration","区分某时段下雨的概率和下雨时长"],70,'明天白天');
  add(["math.measure-how-a-fixed-change-alters-success-frequency-in-a-controlled-comparison","按控制条件的试验比较两种设置的目标频率"],'两种倾角的课堂模拟记录。每组十次，点斜面更换条件，拖动乙的命中数。图示仅用于比较记录。',[C('条件',['只换倾角','同时换表面','乙无记录']),R('假设乙命中',0,10,6,'次')],(j,k)=>{
    return [panel(8,7,344,147)+r(2,i=>{
      const x=20+170*i,skip=i&&j===2;
      return tap(0,(j+1)%3,txt(x+74,32,ABC[i]+' · '+(skip?'未观察':pct(i?k:4,10)),128)+
        poly([[x,86],[x+130,86],[x+130,62-22*i]],j===1&&i?sand:sky)+
        l(x+18,83-3*i,x+49,77-8*i,teal,5)+(skip?txt(x+74,125,'待补记录',135):tally(10,5,x+19,106,a=>a<(i?k:4)?teal:fog,25,20)));
    })+rail(1,k,0,10),'乙命中设定 '+k+' 次。'+(j===2?'尚无乙的实际记录，不能比较。':j?'表面也变了，无法单独讨论倾角。':'示例频率之差（乙减甲）为 '+(k-4)*10+' 个百分点。'),
      '只改变倾角，其余条件相同。多次记录的频率未必等于理论概率。'];
  });
  add(["math.bnu-five-upper-cap-evidence","以多轮结果审查两面朝上的机会"],'抛瓶盖 20 次，原记录朝上 13 次。拖动朝上次数模拟另一轮，点图切换计数与频率。按朝向排，未记录次序。',[R('朝上',0,20,13,'次'),C('显示',['次数','频率'])],(n,j)=>[
    panel(7,7,346,147)+tap(1,1-j,r(20,i=>{const x=36+39*(i%5),y=29+34*Math.floor(i/5);
      return d(x,y,14,i<n?teal:cream,slate)+d(x,y,i<n?5:10,i<n?mint:paper,ink,1);
    })+note('朝上 '+(j?pct(n,20):n+' 次'),j?pct(20-n,20):(20-n)+' 次','朝下',284,117)+(j?b(235,54,98,10,fog,2)+b(235,54,98*n/20,10,teal,2):''))+rail(0,n,0,20),
    '朝上 '+(j?pct(n,20):n+' 次')+'，朝下 '+(j?pct(20-n,20):(20-n)+' 次')+'。相差 '+Math.abs(2*n-20)+' 次。',
    '起始资料 13−7＝6 次。即使两种朝向在这 20 次中次数接近，也无法单凭这一轮确定长期机会。']);
  add(["math.fix-a-reproducible-trial-protocol-before-collecting-frequency-data","预先约定随机试验的操作、记录和结束规则"],'用同样的两只模拟转盘。点转盘切换成功颜色，点下方约定采用哪种停止规则。',[C('乙的成功事件',['蓝格','黄格']),C('结束条件',['看到结果再定','事先各定 20 次'],1)],(j,k)=>[
    stage(r(2,i=>{const x=94+172*i;
      return tap(0,1-j,d(x,69,49,gold,ink)+arc(x,69,49,-pi/2,0,blue)+arrow(x,69,x+(i&&j?-22:23),45,i&&j?ink:paper,3)+
        tag(x,134,131,ABC[i]+' · '+(i&&j?'黄':'蓝')+'格',i&&j?sand:sky));
    }),k,['事后才定','事前约定各 20 次'],1),
    (j?'比较了不同颜色。':'两组都定义蓝格成功。')+(k?'已事先规定次数。':'观察结果后才定停止点可能引入偏差。'),
    '事先统一成功事件、边界处理、有效次数和记录方法。转盘箭头指目标区域，不表示真实抽取结果。']);
  add(["math.require-an-eligible-comparison-record-before-asking-a-relative-survey-item","调查比较题先核实受访者拥有可用的比较对象"],'点观众切换到访经历。试着让每个人评价本次，并只给有上次经历的人显示比较题。',[C('观众',['初次来','来过']),C('比较题',['人人回答','有经历才答'])],(j,k)=>{
    const enabled=!k||j;
    return [stage(tap(0,1-j,person(51,113,blue,1.73)+t(53,139,j?'来过':'初次来'))+
      arrow(79,72,115,72)+tag(169,73,102,'本次评价')+
      (enabled?arrow(222,72,243,72):l(222,72,243,72,slate,2,'4 3'))+
      tag(295,73,100,enabled?'前后比较':'跳过',enabled?j?mint:gold:fog)+
      (j?txt(292,130,'有前次资料',107):txt(292,130,'无前次资料',107)),k,['人人作比较','有经历才答'],1),
      (j?'有上次经历。':'初次来。')+(k?'按经历分流，':'若要求所有人比较，')+(enabled&&!j?'此人没有可比对象。':'当前题目可以作答。'),
      '保留针对本次的评价。比较题先问有无相关经历，无经历则跳过，不能补造一份上次评分。'];
  });
  add(["math.bnu-seven-upper-f-observed","区分人口折线上的已知记录与预测值"],'点实线段或虚线段核对两个端点。第一张只有年份与资料性质，第二张另给出到访人数。',[C('图表',['2022 年编制','到访记录']),C('区间',['前一段','后一段'])],(j,k)=>{
    const a=j?[2021,2024,2027]:[2012,2022,2032],v=[12,17,21],Y=i=>j?140-v[i]*4.6:85;
    return [stage(r(2,i=>tap(1,i,l(52+i*128,Y(i),180+i*128,Y(i+1),'transparent',34)+l(52+i*128,Y(i),180+i*128,Y(i+1),i===k?ochre:slate,4,i?'6 4':'')))+
      r(3,i=>tap(1,i===1?1-k:i/2,d(52+128*i,Y(i),8,i<2?teal:paper,ink)+
        txt(52+128*i,Y(i)-17,(j?v[i]+'万 ':'')+(i===2?'预测':'实测'),81,ink,13)+t(52+128*i,139,a[i]))),k,['前一段','后一段'],1),
      a[k]+' 至 '+a[k+1]+' · '+(k?'后端是预测值。':j?'实测增加 5 万人。':'两端都实测，未给读数，不计算具体增量。'),
      '实测增量只能比较两次实测。无数值的时间线只表示先后，不表示数量不变。'];
  });

  add(["math.pep6a-sport-query","把运动中的问题改写成可计数的比较"],'核对一分钟有效跳绳次数。点乙的计时条和记录卡，检查能否直接比较。下方还可查看人数不同的组均值。',[C('两人记录',['时长不同','判定不同','都统一']),C('另查组均值',['不展开','展开'])],(j,k)=>{
    return [stage(r(2,i=>{const y=40+52*i,bad=i&&j===0;
      return tap(0,(j+1)%3,t(39,y+5,ABC[i])+b(60,y-13,bad?174:87,26,cold[i],3)+t(103,y+5,bad?'2 分':'1 分')+
        tag(289,y,99,j===1&&i?'口径不同':'同一标准',j===1&&i?gold:mint));
    })+tap(1,1-k,k?r(2,i=>tile(94+170*i,126,151,23,i?'420÷4＝105':'330÷3＝110',sky)+b(25+170*i,141,1.22*(i?105:110),6,warm[i],1)):tag(181,132,298,'另查组均值',sky)),j,['时长不同','判定不同','都统一']),
    ['计时长度不同。','对有效次数的判定不同。','时长和有效判定都一致，可比。'][j]+(k?'另一题甲组人均 110、乙组 105，差 5 次。':'还可单独比较组均值。'),
    '先统一时长与有效标准，组人数不同时再看人均次数。'];
  });
  add(["math.design-separate-comparable-measures-for-reading-preference-and-quantity","用两种可比记录分别调查阅读爱好和阅读量"],'阅读爱好和阅读量需要两列记录。点组别追踪填表条件，再对齐两组的问题。',[C('表单',['仅页数','选项不同','两列同口径']),C('对象',['甲组','乙组'])],(j,k)=>[
    stage(t(145,36,'爱好选项')+t(278,36,'页数')+
      r(2,i=>tap(1,i,tile(53,73+i*48,68,41,ABC[i]+'组',i===k?gold:fog)+tile(146,73+i*48,110,41,!j?'未填':j===1&&i?'另一套':'同一套',!j?fog:j===1&&i?sand:mint)+
        tile(278,73+i*48,117,41,'过去 7 天',sky))),j,['仅页数','选项不同','同口径']),
      ABC[k]+'组 · '+['页数记录不能说明最喜欢的类别。','爱好选项不同，难以比较。','两组分别记录相同选项和 7 天页数。'][j],
      '页数反映阅读量，最爱类别反映爱好。比较两组需统一选项与时间范围。']);
  add(["math.normalize-repeat-attempts-to-a-common-observation-rule","先统一多次尝试如何汇总为一条有效记录"],'任务约定取两次中较远的记录。点比较方式，拖动第二次读数。原值 140 cm。',[C('方式',['最大值','平均','相加']),R('第二次',110,160,140,'cm')],(j,n)=>{
    const z=[Math.max(132,n),(132+n)/2,132+n][j];
    return [panel(7,7,346,147)+tap(0,(j+1)%3,r(2,i=>t(53,44+i*47,(i?n:132)+' cm')+b(92,25+i*47,1.5*(i?n:132),26,cold[i],2,warm[i]))+
      t(180,134,'选得 '+z+' cm'))+grip(92+1.5*n,85,1,1.5)+tabs(0,j,['最大值','平均','相加']),
      '第二次 '+n+' cm，所选结果 '+z+' cm。'+(j?'汇总方式与题设不同。':'符合取较远值的约定。'),'按原规则这轮保留 '+Math.max(n,132)+' cm。两次原始记录都应保存。'];
  });
  add(["math.sh54-1b-adjacent-integers","用减一和加一找到两个邻数"],'点数轴换出发点，沿箭头走一步。起始数 56。',[R('出发点',53,59,56),C('移动',['向左','向右'])],(n,k)=>{
    const X=i=>28+38*(i-52);
    return [stage(l(26,101,335,101,ink,3)+r(9,i=>{
      const a=52+i,q=tile(X(a),101,33,36,a,n===a?gold:n+(k?1:-1)===a?mint:sky);
      return i&&i<8?tap(0,a,q):q;
    })+tap(1,1-k,arrow(X(n),60,X(n+(k?1:-1)),60,ochre,4)),k,['向左一步','向右一步'],1),
      n+(k?'＋1＝':'−1＝')+(n+(k?1:-1))+'。','相邻整数相差 1。'+n+' 的左邻是 '+(n-1)+'，右邻是 '+(n+1)+'。'];
  });
  add(["math.survey-audit-returned-records-duplicates-and-validity-rules","在汇总前按规则核对重复、缺失和不可能值"],'每个匿名编号只能交一次。点第二份答卷，再切换平台是否确认重复点击。只有核实后才能剔除。',[C('平台',['待核对','已确认重复'],1),C('汇总',['保留两行','剔除第二行'])],(j,k)=>[
    stage(r(2,i=>tap(1,1-k,panel(22+118*i,28,102,98,i&&k?fog:ivory)+t(73+118*i,56,'编号 08')+r(3,z=>l(42+118*i,74+14*z,103+118*i,74+14*z,slate))+
      (i&&k?l(144,122,232,34,coral,4):'')))+tap(0,1-j,tag(301,81,82,j?'已确认':'待核',j?mint:gold)),k,['两行都留','只纳入首行'],1),
      (j?'确认属于重复提交。':'仍需核对提交来源。')+'现统计 '+(2-k)+' 行。'+(!j?'勿据此直接定稿。':k?'保留了唯一答卷。':'同一个人算了两次。'),
      '不要只因为答案相同就认定重复。本题平台已确认第二份是重复点击，记下剔除原因。']);
  add(["math.audit-statistics-software-input-range-labels-and-counts","用原表核对软件图的选区、标签和记录数"],'第一行是列名，后面有 20 条有效长度记录。拖动选区的起始行，再核对软件统计数和原表。',[R('起始行',1,5,1),C('软件频数合计',['21','20'])],(n,k)=>{
    const a=22-n;
    return [panel(7,7,346,148)+r(21,i=>tap(0,Math.min(i+1,5),tile(29+29*(i%7),33+46*Math.floor(i/7),25,34,i?i+1:'列名',!i?gold:i>=n-1?mint:fog,ink,12)))+
      tap(1,1-k,note('选中 '+a+' 行',21-k+' 条','图中合计',290,111)+b(248,54,84,10,fog,2)+b(248,54,(21-k)*4,10,teal,2))+rail(0,n,1,5),
      '从第 '+n+' 行起，'+(n===1?'包含列名，需核实是否误计。':n===2?'恰有 20 条有效记录。':'漏掉 '+(n-2)+' 条有效记录。')+'软件合计 '+(21-k)+' 条。',
      '选区应是第 2 至 21 行。合计异常提示检查标签、额外选中行及重复，不能直接确定原因。'];
  });
  add(["math.match-physical-measurement-records-by-id-before-analyzing-two-variables","按匿名编号配对两项测量并处理缺测"],'点距离记录连到时间。切换按行与按编号，试着拿掉 B 的时间，观察还能组成几对。',[C('配对',['按行位置','按共同编号']),C('时间表',['完整','B 缺测']),C('追踪',['A','B'])],(j,k,m)=>{
    const i=j?1-m:m,ok=!k||i!==0;
    return [stage(r(2,n=>{
      const v=j?1-n:n,y=48+68*n,z=48+68*v;
      return tap(2,n,tag(72,y,114,['A 138 cm','B 142 cm'][n],n===m?gold:sky)+
        (!k||v?l(131,y,228,z,j?teal:coral,n===m?4:2):l(131,y,228,z,slate,2,'4 5')));
    })+r(2,n=>tap(1,1-k,tag(288,48+68*n,110,n?'A 0.26 s':k?'B 缺失':'B 0.34 s',n===i?gold:sky))),j,['按行位置','按编号']),
      ['A','B'][m]+' 的距离联系到 '+(ok?(i?'A':'B')+' 的时间。':'缺测。')+(k?'B 没有完整记录。':'时间表完整。'),
      '同一编号才是有效配对。A 为 (138, 0.26)'+(k?'，B 缺测，只有一对。':'，B 为 (142, 0.34)，共两对。')];
  });
  add(["math.detect-identifier-collisions-before-combining-anonymous-class-measurements","在合并班级调查表前识别局部编号的冲突"],'点班牌对照原班与合并名单。拖动乙班局部编号，查看同号冲突何时出现。',[R('乙班编号',5,10,7),C('合并',['只留编号','加上班级'])],(v,k)=>{
    const pad=q=>String(q).padStart(2,'0');
    return [panel(7,8,346,146)+tap(1,1-k,r(2,i=>tag(76,44+68*i,107,ABC[i]+'班 '+pad(i?v:7),cold[i])+arrow(136,44+i*68,218,!k&&v===7?78:44+i*68)+
      (i&&v===7&&!k?'':tag(284,!k&&v===7?78:44+i*68,113,(k?ABC[i]+'班':'')+pad(i?v:7),k?mint:gold))))+rail(0,v,5,10),
      '乙班 '+pad(v)+'，'+(k?'保留原班，始终可区分。':v===7?'两个对象合成同一编号。':'目前编号恰好不同，仍应注明班级。'),'班级和班内唯一编号合起来，才能避免不同班的同号被误合并。'];
  });
  add(["math.water-plan-matched-window","用相同任务和观察时长检查两份节水记录能否比较"],'点两排示意物中的乙排，核对方法之外是否是同一清洗任务。另打开两段匀速水量记录，比较每分钟流量。',[C('任务',['数量不同','对象不同','同样任务']),C('记录',['看任务','另比水量'])],(j,k)=>{
    return [stage(r(2,i=>{
      const plate=j===1&&i,n=!j&&i?5:10,y=44+i*69;
      return tap(0,(j+1)%3,t(29,y+5,ABC[i])+r(n,h=>at(55+h*22,y,plate?d(0,0,9,sky,blue):p('M-8-11H8L6 11H-6Z',mint,jade,1.5)))+
        tag(304,y,74,n+(plate?' 盘':' 杯'),i&&j!==2?gold:mint));
    })+tap(1,1-k,k?r(2,i=>tile(95+i*170,79,151,23,i?'9 L ÷ 3 分':'8 L ÷ 2 分',sky)+b(26+i*170,92,i?93:124,4,warm[i],1)):tag(181,78,207,'都要求同样洁净',sky)),j,['数量不同','对象不同','同样任务']),
      ['数量改变。','物品改变。','同样多、同种杯子，要求相同。'][j]+(k?'另一题两段匀速记录每分钟分别为 4 L、3 L。':'只核对任务的可比性。'),
      '比较方法要控制物品、数量、原来脏污情况和洁净标准。比较流量还要按相同时间换算。'];
  });
  add(["math.compare-average-fall-distance-as-an-inverse-indicator-of-reaction-speed","用同样零点条件下的平均落尺距离比较反应快慢"],'仅比较两份同流程各 10 次的平均距离。点尺看甲、乙，改变乙的起始零位检查读数是否还能直接比较。',[C('观察',['甲','乙']),R('乙零刻度低于起点',0,3,0,'cm')],(j,v)=>{
    return [panel(8,7,344,146)+r(2,i=>{
      const x=61+i*101,o=i?v:0,q=i?16:12;
      return tap(0,i,b(x-30,14,59,126,i===j?ivory:fog)+r(21,z=>l(x-11,26+5*z,x+(z%5?0:10),26+5*z,slate,1.5))+
        l(x-27,26,x+24,26,ink,2)+l(x-27,26+o*5,x+24,26+o*5,blue,2)+arrow(x+17,26+o*5,x+17,26+(o+q)*5,teal)+
        t(x,149,ABC[i]));
    })+note('记录读数',j?'16 cm':'12 cm',v?'乙零位不同':'同一零位',283,123)+rail(1,v,0,3),
      ABC[j]+'的平均刻度读数 '+(j?16:12)+' cm。'+(v?'模拟乙起始差 '+v+' cm，不宜直接比较。':'原例同零位，甲的平均距离较短。'),
      '图按从起点向下的位移表示。零刻度在拇指下方 '+v+' cm 时，乙实际位移为 16＋'+v+'＝'+(16+v)+' cm。应统一零位和流程。'];
  });
  add(["math.disjoint-club-fractions","两项活动的份额相加前先查有没有重复的人"],'八人中画画有三人、唱歌有两人。原题没有兼项。点活动，再拖动唱歌名单改变重合人数。',[C('活动',['画画','唱歌','合并'],2),R('兼项',0,2,0,'人')],(j,n)=>{
    const tot=[3,2,5-n][j];
    return [panel(7,8,346,146)+r(8,i=>{
      const x=34+i*42,a=i<3,z=i>=3-n&&i<5-n;
      return tap(0,2,person(x,78,(a&&j!==1||z&&j!==0)?jade:slate,1.14)+t(x,26,i+1))+
        tap(0,0,tile(x,96,36,26,a?'画':'—',a?sand:fog))+tap(0,1,tile(x,127,36,26,z?'唱':'—',z?sky:fog));
    })+rail(1,n,0,2),'兼项 '+n+' 人，选中 '+ratio(tot,8)+'。','合并时每人只数一次，3＋2−'+n+'＝'+(5-n)+' 人。原题没有兼项，占 5/8。'];
  });
  add(["math.total-disjoint-age-groups-in-a-table","合并互不重叠的人数记录再取近似数"],'点年龄段核对它的人数，拖动年龄指针过 14 岁和 15 岁之间的分界。图上位置表示年龄，不表示人数大小。',[C('合计',['0～14 岁','15～59 岁','合并'],2),R('年龄',0,59,14,'岁')],(j,v)=>{
    const x=30+v*5;
    return [stage(r(2,i=>tap(0,i,b(30+75*i,67,i?225:75,33,j===2||j===i?cold[i]:fog,1,warm[i])+txt(67+150*i,89,i?'15～59':'0～14',70)))+
      grip(x,48,1,5)+l(x,61,x,68,ink)+tap(0,2,tag(181,129,260,'选中 '+[153000,186000,339000][j]+' 人')),j,['低龄段','后一段','合计']),
      v+' 周岁归入'+(v<15?'前一段。':'后一段。')+'当前共 '+[153000,186000,339000][j]+' 人。',
      '周岁范围没有交叉，153000＋186000＝339000 人。若按整万人四舍五入，合计后约 34 万人。'];
  });
  add(["math.geometry-field-roles-overlap","按岗位数与不同人数核验几何观察项目的分工"],'一人可以兼任。点两列之间的连线，观察负责人是否也记录，再按岗位或不同人员清点。',[C('责任人',['另设一人','兼任记录'],1),C('计数',['岗位','人员'])],(j,k)=>{
    const names=['负责人','记录一','记录二','拍摄一','拍摄二'],roles=j?[0,0,1,2,3]:[4,0,1,2,3];
    return [stage(r(5,i=>{const x=47+i*66,y=roles[i]*64+52;
      return tap(0,1-j,tile(x,30,61,32,names[i],k?fog:sand,ink,13)+l(x,48,y,101,i===0?ochre:slate,2.5));
    })+r(5-j,i=>tap(1,1-k,d(52+64*i,121,21,k?gold:sky)+t(52+64*i,126,'甲乙丙丁戊'[i]))),k,['按岗位','按人'],1),
      (j?'甲负责并记录。':'另由戊负责。')+'按'+(k?'人员有 '+(5-j)+' 人。':'岗位有 5 个。'),'负责人兼任一名记录员，另有一人记录、两人拍摄，合计 1＋2＋2−1＝4 人。'];
  });
  const shirt=c=>p('M-9-17L-23-9L-16 3L-12 0V18H12V0L17 3L23-9L9-17Q0-5-9-17Z',c,ink,1.5);
  const pants=c=>p('M-15-14H15L19 13H4L0 1L-4 13H-19Z',c,ink,1.4);
  add(["math.pep3a-pair-list","固定一件上装逐件搭配下装"],'点一件上衣，再选一条裤子，看看这件上衣配出了几套。两件上衣都能与四条裤子配。',[C('固定',['上衣一','上衣二','全部'],2),C('查看',['裤一','裤二','裤三','裤四'])],(j,k)=>[
    stage(r(2,i=>tap(0,i,at(47,47+65*i,shirt(warm[i]),1.28)))+
      r(8,q=>{const i=Math.floor(q/4),h=q%4,x=111+h*64,y=47+65*i;
        return tap(1,h,b(x-27,y-30,54,60,h===k?gold:ivory,7)+at(x,y-13,shirt(i===j||j===2?warm[i]:fog),.68)+at(x,y+12,pants(i===j||j===2?warm[h]:fog),.68));
      }),j,['上衣一','上衣二','全部']),
      '当前展示 '+(j===2?8:4)+' 套。第 '+(k+1)+' 条裤子有 '+(j===2?2:1)+' 套搭配被选中。','固定一件上衣有 4 种选择，两排互不重复，合计 2×4＝8 套。']);
  return labs;
})();
