// Local schematic specimens and evidence models. Data and drawings are not measurements
// of a real specimen. No clinical decisions, laboratory procedures, or external services.
const biology884Labs=(()=>{
  const {labs,lab,range:R,choose:C,ink,jade,teal,mint,blue,sky,ochre,gold,orange,ivory,paper,
    rect:b,dot:d,line:l,path:p,txt:t,place:at,repeat:r,tap,drag,grip,tree,person}=projectLabKit('biology884');
  const deep='#113649',dark='#0b2536',sea='#87cddd',lake='#267d9c',leaf='#8cc76f',pine='#226855',grass='#529b60',soil='#a06543',sand='#ecd097',foam='#e5f6ef',
    plum='#7d5395',violet='#cdb1e5',lilac='#eae0f5',coral='#db795e',rose='#b53f51',pink='#f4a6a0',blush='#ffe4da',blood='#b83349',steel='#56828e';
  const f=(x,n=2)=>+x.toFixed(n),sin=a=>Math.sin(a*Math.PI/180),cos=a=>Math.cos(a*Math.PI/180),sum=a=>a.reduce((x,y)=>x+y,0),clamp=(x,a,z)=>Math.max(a,Math.min(z,x));
  const oval=(x,y,w,h,c,s='none',sw=1)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+w+'" ry="'+h+'" fill="'+c+'" stroke="'+s+'" stroke-width="'+sw+'"/>';
  const fade=(k,s)=>'<g opacity="'+k+'">'+s+'</g>';
  const blur=(n,s)=>n?'<g style="filter:blur('+n+'px)">'+s+'</g>':s;
  const size=(s,w,max)=>Math.min(max,w/[...String(s)].reduce((a,c)=>a+(/[^\x00-\xff]/.test(c)?1.04:c===' '?.36:.69),0));
  const T=(x,y,s,w=130,c=ink,h=14)=>t(x,y,s,c,size(s,w,h));
  const tag=(x,y,s,w=112,c=paper,h=ink)=>b(x-w/2,y-12,w,25,c,8)+T(x,y+5,s,w-9,h);
  const field=(color=foam)=>b(0,0,360,200,color,0);
  const box=(x,y,w,h,c=paper)=>b(x+1,y+2,w,h,'#1048661d',10)+b(x,y,w,h,c,10);
  const press=(i,k,n,x,y,s,w)=>tap(i,k,b(x-w/2,y-14,w,28,n===k?gold:paper,8,n===k?ochre:'#a3c5c7',1)+T(x,y+5,s,w-7));
  const tabs=(i,n,labels,y=180,x=8,w=344)=>labels.map((s,k)=>press(i,k,n,x+(k+.5)*w/labels.length,y,s,w/labels.length-5)).join('');
  const rail=(i,n,min,max,y=179,x=27,w=306)=>l(x,y,x+w,y,'#abc8ca',5)+l(x,y,x+(n-min)*w/(max-min),y,teal,5)+grip(x+(n-min)*w/(max-min),y,i,w/(max-min));
  const knob=(i,x,y,u,vertical=false)=>drag(i,at(x,y,d(0,2,14,'#162e3930')+d(0,0,12,gold,ink,1.6)+p('M-3 -4L-7 0L-3 4M3 -4L7 0L3 4','none',ink,2)+d(0,0,21,'transparent'),1,vertical?90:0),u,vertical);
  const arrow=(x,y,a,z,c=rose,w=2.6)=>l(x,y,a,z,c,w)+at(a,z,p('M0 0L-10 -5L-8 0L-10 5Z',c),1,Math.atan2(z-y,a-x)*180/Math.PI);
  const grid=(x,y,w,h,n=4,m=3)=>r(n+1,j=>l(x+j*w/n,y,x+j*w/n,y+h,'#679ca750',1))+r(m+1,j=>l(x,y+j*h/m,x+w,y+j*h/m,'#679ca750',1));
  const layer=(x,y,rx,ry,c,accent)=>oval(x,y+ry*.08,rx,ry,accent)+oval(x,y,rx*.986,ry*.978,c)+fade(.44,oval(x-rx*.23,y-ry*.36,rx*.62,ry*.42,paper));
  const eyelet=(x,y,k=1)=>at(x,y,d(0,0,10,'none',paper,3.4)+d(0,0,9,'none',rose,2)+d(0,0,2.8,rose)+d(0,0,18,'transparent'),k);
  const lens=(id,x,y,radius,art,color=foam)=>at(x,y,d(0,2,radius+4,dark)+d(0,0,radius+2,sea,deep,1.5)+d(0,0,radius,color)+
    '<defs><clipPath id="b884-'+id+'"><circle cx="0" cy="0" r="'+radius+'"/></clipPath></defs><g clip-path="url(#b884-'+id+')">'+art+'</g>'+
    d(0,0,radius,'none',deep,1.3)+p('M'+(-radius*.81)+' '+(-radius*.45)+'Q'+(-radius*.59)+' '+(-radius*.81)+' '+(-radius*.2)+' '+(-radius*.88),'none','#ffffffa6',3));
  const selectors={};
  function spec(key,numbers,make){for(const n of numbers){if(selectors[n])throw Error('Already illustrated '+n);selectors[n]=[key,make]}}


  const nucleus=(x=0,y=0,z=1)=>at(x,y,layer(0,0,13,12,violet,plum)+r(5,j=>d(-7+j*3,3*sin(j*60),1.4,plum))+d(3,2,4,plum)+d(2,1,1.4,paper),z);
  const chlor=(x=0,y=0,z=1,a=0)=>at(x,y,layer(0,0,10.7,5.6,leaf,pine)+r(4,j=>l(-5+j*3,-2,-5+j*3,2,pine,1.4)),z,a);
  const mito=(x,y,z=1,a=0)=>at(x,y,layer(0,0,9,4.7,orange,rose)+p('M-6 0Q-5 -6 -3 0T0 0T3 0T6 0','none',ivory,1.1),z,a);
  const plantOutline='M-53 -29Q-52 -42 -38 -44L39 -44Q53 -43 53 -29V30Q53 43 40 44L-39 44Q-54 43 -53 30Z';
  const animalOutline='M-49 -5C-55 -20 -22 -47 7 -42C35 -38 55 -14 51 8Q47 48 9 42C-24 38 -49 33 -49 -5Z';
  const cell=(kind,active=-1,select=null)=>{
    const plant=kind!==2,chosen=(i,art)=>select===null?art:tap(select,i,art);
    return (plant?chosen(3,at(0,0,p(plantOutline,leaf,pine,2.3),1.15)):'')+
      chosen(1,p(plant?plantOutline:animalOutline,plant?mint:blush))+
      chosen(0,p(plant?plantOutline:animalOutline,'none',active===0?rose:plant?fernColor:coral,active===0?4:2.3))+
      chosen(1,r(12,j=>d((plant?40:35)*sin(j*57),(plant?30:24)*cos(j*57),j%2?1.5:2.2,plant?teal:coral)))+
        (plant?chosen(5,layer(12,-3,31,24,sea,waterColor)):chosen(1,p('M-30 -13Q-42 8 -25 16M-34 -17Q-48 8 -29 20M-26 -10Q-34 7 -20 14','none',coral,2.2)))+
      chosen(2,nucleus(plant?-27:-5,plant?7:1,plant?.96:1.33))+
      (kind===0?chosen(4,r(5,j=>chlor([-33,5,28,24,-3][j],[-24,-34,-32,30,30][j],.96,[-17,15,15,-12,28][j]))):'')+
      (plant?mito(-34,29,.83,26)+mito(44,8,.73,67):mito(25,-15,1.1,42)+mito(18,21,.98,-21)+mito(-22,-21,.83,25))+
      (active===3&&plant?at(0,0,p(plantOutline,'none',rose,3),1.15):'')+
      (active===2?d(plant?-27:-5,plant?7:1,plant?15:20,'none',rose,1.8):'');
  };
  const fernColor='#157667',waterColor='#4c8ead';
  const specimens=['叶肉','内表皮','动物细胞'];
  const parts=['细胞膜','细胞质','细胞核','细胞壁','叶绿体','大液泡'];
  const focusPoints=[[[50,17],[-39,-7],[-27,7],[18,-48],[24,30],[12,-3]],[[50,17],[-39,-7],[-27,7],[18,-48],[24,30],[12,-3]],[[44,16],[21,14],[-5,1],[50,-25],[26,-22],[15,-2]]];
  const detailLabels=['细胞膜将细胞内部与外界分隔。','细胞质内分布着多种结构。','细胞核内有主要的遗传信息。','细胞壁在细胞膜外侧，起支持和保护作用。','绿色叶肉里的叶绿体与光合作用有关。','成熟植物细胞的大液泡中含有细胞液。'];
  spec('cellSection',[97,98,100,103,106,109,112,113,114,123],i=>{
    const [start,part,task]=({
      97:[0,3,'切换动植物，观察外层的差异。'],98:[2,2,'选择先观察内部再比较外形。'],100:[2,3,'先找细胞壁，再换一类细胞。'],103:[1,4,'比较叶肉与鳞片叶内表皮。'],106:[0,1,'先找到结构，再比较另一份材料。'],109:[1,4,'核对两种植物细胞的绿色颗粒。'],112:[0,4,'先看绿色叶肉，再查鳞片叶内表皮。'],113:[2,0,'换样本找共同的边界。'],114:[0,2,'沿共同的结构向内观察。'],123:[2,1,'分别打开植物与动物两个样本。']
    })[i];
    return [task+'点击左图结构或下方名称。点击圆镜切换整细胞和局部，拖放大尺。',[C('材料',specimens,start),C('追踪',parts,part),R('局部放大',1,4,2.5,'倍',.5),C('观察',['整体','局部'],1)],(n,k,z,h)=>{
      const [x,y]=focusPoints[n][k],present=k<=2||k===3&&n!==2||k===4&&n===0||k===5&&n!==2,scale=h?z:.88;
      const source=n===1?'洋葱鳞片叶内表皮':n===2?'典型有核动物细胞':'绿色叶肉细胞';
      const cut=h?at(-x*scale,-y*scale,cell(n,k),scale):at(0,0,cell(n,k),scale);
      return [field(dark)+T(87,20,source,161,paper)+T(267,20,(h?'局部 '+z+'×':'整体')+' · '+parts[k],162,gold)+
        at(85,88,cell(n,k,1)+tap(3,1-h,eyelet(x,y,.78)),1.11)+
        tap(3,1-h,lens(i,267,89,59,cut,deep))+T(173,90,'›',25,paper,24)+
        tabs(0,n,specimens,178,4,215)+rail(2,z,1,4,178,242,96),
        source+' · '+parts[k]+'。'+(present?detailLabels[k]:k===5?'此动物细胞不具成熟植物细胞常见的中央大液泡。':k===3?'动物细胞没有细胞壁，外缘可见膜。':n===1?'该表皮通常没有可见的叶绿体，仍属植物细胞。':'此动物细胞不具有叶绿体。')+(h?'当前为 '+z+' 倍局部示意。':'已回到完整结构，局部倍率预设为 '+z+' 倍。'),
        '圆镜显示结构模型，颜色和放大倍数均为示意。'];
    }];
  });
  const microField=(offset=0,type=0)=>r(4,j=>r(4,k=>at(k*43-67+(j%2)*8,j*34-48,
    b(-21,-17,42,34,type?blush:mint,5,type?coral:pine,1.5)+
    layer(2,2,12,8,type?pink:sea,type?coral:teal)+nucleus(-12+offset,3,.39),1,type?-18:0)));
  spec('focalPlane',[94,102,104],i=>{
    const modes=['单层','重叠','圆环'];
    return ['拖焦面指示钮，对照同一观察图的清晰度。点图中标记切换已有视野，比较光亮和轮廓。',[C('视野',modes,i===94?1:0),R('焦面偏移',-3,3,i===104?2:0,'格'),C('亮度',['偏暗','适中','偏亮'],i===102?0:1)],(n,k,h)=>{
      const art=blur(Math.abs(k)*.8,microField())+(n===1?fade(.65,blur(Math.abs(k-2)*.8,at(12,4,microField(2,1),1,27))):n===2?d(10,-5,35,'#fffff3d9',dark,5)+d(10,-5,30,'none',paper,4):'')+(h===1?'':fade(.51,d(0,0,95,h?paper:dark)));
      return [field(deep)+tap(0,(n+1)%3,lens(i,91,94,79,art))+T(268,24,'焦面 '+k+' 格',144,paper)+
        rail(1,k,-3,3,53,203,129)+T(268,93,n===1?'第二层焦面 +2':'主轮廓焦面 0',164,sea)+
        press(2,(h+1)%3,-1,267,123,['偏暗','适中','偏亮'][h]+' ›',131)+tabs(0,n,modes,175,173,182),
        (n===1&&k===2?'第二层清楚，但第一层仍在。':k?'主轮廓偏离清晰面。':'第一层轮廓较清楚。')+(n===2?'深边亮心的圆环与相邻细胞排列不一致。':'')+'亮度'+['偏暗','适中','偏亮'][h]+'，亮度和焦面是两种条件。'];
    }];
  });
  spec('fieldDrawing',[95,96,101,110,115,118,119,120],i=>{
    const dotMode=i===119,ratio=[95,101].includes(i),names=['轮廓','核与分区','点描'];
    return ['点右侧画纸切换图层。'+(ratio?'对照外形和局部的相对比例。':'比较视野、草图和图注的分工。')+'横拖局部比例，查看是否失真。',
      [C('画纸内容',names,dotMode?2:1),R('局部大小',.5,1.5,ratio?1.4:1,'倍',.1),C('记录',['一例','相邻区域'],i===120?1:0)],(n,k,h)=>{
        const inkDot=r(25,j=>d(-6+2*(j%6),-5+2*Math.floor(j/6),.64,deep));
        const outline=p(animalOutline,paper,deep,1.9)+(n?at(-5,1,oval(0,0,17,15,paper,ink,1.2)+(n===2?inkDot+d(3,1,4,ink):d(3,1,4,'none',ink)),k):'')+
          (n===2?r(17,j=>d(18+8*sin(j*130),22*cos(j*130),.9,steel)):'');
        return [field(deep)+tap(2,1-h,lens(i,85,85,68,h?r(4,j=>at(-35+70*(j%2),-27+54*Math.floor(j/2),cell(2),.57)):cell(2),foam))+
          tap(0,(n+1)%3,box(170,11,180,143)+T(260,32,names[n]+' ›',136)+at(260,87,outline,.97)+T(260,144,'局部 '+k+'×',146))+
          T(86,184,h?'多个邻近细胞':'一个示例',144,paper)+rail(1,k,.5,1.5,179,191,139),
          names[n]+' · '+(n===0?'仅有外轮廓，未画内部结构。':k===1?'内部示意保持原比例。':'内部相对原图放大 '+k+' 倍，整体轮廓未变，比例失真。')+(h?'左图显示相邻区域，单个草图不代表实际数量。':'当前记录一例。'),
          dotMode?'用点的疏密表示明暗。':'图形和局部不提供真实长度。'];
      }];
  });
  const algae=(x,y,z=1)=>at(x,y,layer(0,0,12,17,mint,fernColor)+chlor(-4,-6,.63,42)+chlor(4,5,.58,-21)+nucleus(1,-2,.28),z);
  const proto=(x,y,z=1)=>at(x,y,r(22,j=>at(0,0,l(0,0,0,4,teal,1),1,j*360/22).replace('translate(0 0)','translate('+(14*sin(j*360/22))+' '+(-24*cos(j*360/22))+')'))+
    layer(0,0,14,24,sky,lake)+nucleus(-2,1,.46)+d(4,12,3,mint,lake)+d(-4,-13,3,mint,lake),z,29);
  spec('specimenCount',[90,91,105,111,116,125],i=>{
    const mode=i===116?1:i===125?2:0,labels=mode===1?['草履虫','放大单个']:mode===2?['酵母示意','内部结构']:['单细胞','多细胞'];
    return ['点左侧个体查看内部，横拖范围尺改变纳入的记录数。'+(i===111?'切换复拍，按标签编号去重。':'区分个体外框和内部结构。'),[C('结构',labels,i===91?1:0),R('记录数',1,6,i===105?6:3,'个'),C('记录方式',['原图','同编号复拍'])],(n,k,h)=>{
      const glyph=mode===1?proto:mode===2?(x,y,z)=>at(x,y,layer(0,0,14,19,blush,rose)+d(4,6,7,ivory,coral)+nucleus(-5,-6,.37),z):
        n?(x,y,z)=>at(x,y,r(3,j=>b(-9,-28+j*18,18,18,mint,2,fernColor,1.4)+chlor(0,-19+j*18,.6)),z):algae;
      return [field(deep)+lens(i,91,86,71,r(k,j=>tap(0,1-n,glyph(-36+j%3*36,-24+Math.floor(j/3)*48,.74))))+
        tap(0,1-n,lens(i+'view',255,75,54,glyph(0,0,n?1.66:1.23),foam))+
        press(2,1-h,-1,256,145,h?'复拍 · 同编号':'原始记录',154)+T(90,185,'个体 '+k+' 个',150,paper)+rail(1,k,1,6,180,190,139),
        '记录 '+k+' 个不同编号，视图 '+k*(h?2:1)+' 张。'+(mode?'每个完整个体就是一个细胞，内部结构不另计。':n?'每个示意体含 3 个细胞，共 '+(k*3)+' 个细胞。':'每个个体由一个细胞构成。')+'同号复拍不增加样本数。'];
    }];
  });

  const arteryCell=(x,y,z=1,a=0)=>at(x,y,layer(0,0,12,7,pink,rose)+oval(0,0,8,4,rose)+oval(0,-1,5,2,coral),z,a);
  const neuron=(x,y,z=1,angle=0)=>at(x,y,r(6,j=>at(0,0,p('M0 0Q-20 -8 -19 -27L-26 -32M-18 -20L-10 -29M-18 -12L-29 -16','none',plum,2),1,j*47-50))+
    p('M5 0Q22 20 36 5L54 -7M33 6L45 23','none',plum,3)+r(4,j=>at(12+j*7,8+2*sin(j*55),b(-3,-4,6,8,gold,2),1,20-j*18))+layer(0,0,13,12,violet,plum)+nucleus(-2,-1,.46),z,angle);
  const fiber=(x,y,s=1,short=0)=>at(x,y,b(-40,-8,80,16,pink,6,rose,1.4)+r(10,j=>l(-33+j*7,-7,-33+j*7,7,coral,1.7))+oval(-7,0,6,3,plum),s,short);
  const tissue=(n,k=0)=>{
    const a=1-k*.08;
    return [()=>r(3,j=>r(5,h=>at(h*25-50,30*j-31,b(-12,-14,24,29,blush,4,coral,1.2)+nucleus(0,4,.52)))),
      ()=>r(4,j=>p('M-63 '+(-39+24*j)+'q42 25 70 5t67 -3','none',soil,2))+r(7,j=>layer(42*sin(115*j),39*cos(j*65),11,10,sand,soil)),
      ()=>r(5,j=>fiber(0,j*18-36,1.38*a,-8+3*j)),()=>neuron(-7,-10,1.13,8)+neuron(8,28,.64,165)
    ][n]();
  };
  const tissueNames=['上皮','结缔','肌肉','神经'],work=['连续覆盖、保护或分泌','支持和连接等','收缩与舒张','接受、传递和处理信息'];
  spec('tissue',[92,107,108,117,121,122,124,161],i=>{
    const muscle=[107,117,124].includes(i),neural=i===108,defaultType=muscle?2:neural?3:i===121?1:0;
    const names=['细胞','组织','器官'],organ=neural?'脑':i===107?'心脏':i===117?'骨骼肌':i===124?'翅部构造':'皮肤';
    return ['点左图的结构放大。拖观察层次，在细胞、组织与'+organ+'的局部模式图之间切换。',[C('成分',tissueNames,defaultType),R('观察层次',1,3,2),C('显示',['外形','功能'])],(n,k,h)=>{
      const glyph=neural?r(12,j=>layer(39*sin(30*j),28*cos(j*30),19,18,violet,plum))+neuron(-9,0,.91):
        i===107?p('M0 48C-92 -9 -34 -66 0 -32C54 -76 77 3 0 48Z',coral,rose,2)+p('M-18 -38Q-26 -64 -8 -57M15 -29Q25 -52 43 -47','none',rose,11):
        muscle?at(0,0,oval(0,0,70,29,ivory,soil)+r(3,j=>fiber(-3,16*j-17,1.16))+p('M-51 19Q-20 -17 21 4L50 -15','none',rose,4),1,-19):
        b(-64,-41,128,93,sand,7)+b(-64,-41,128,18,pink,4)+r(4,j=>layer(-42+j*26,31,12,11,ivory,soil))+p('M-55 11Q23 -15 56 12','none',rose,6);
      const selected=[at(0,0,cell(2),.8),tissue(n,h),glyph][k-1];
      const unit=['上皮细胞','脂肪细胞示意','肌细胞','神经细胞'][n];
      const one=[b(-27,-36,54,72,blush,8,coral,2)+nucleus(0,12,1.25),layer(0,0,40,39,sand,soil)+nucleus(-28,10,.58),
        fiber(0,0,1.2),neuron(-8,0,1.1)][n];
      return [field(deep)+T(85,22,organ+' · 多种组织',150,paper)+tap(1,k===3?1:k+1,at(83,89,glyph,.92)+eyelet(70,72))+
        tap(2,1-h,lens(i,260,80,65,(k===1?one:selected)+(h?tag(0,31,['覆盖保护','支持连接','肌肉收缩','传递信息'][n],95,gold):''),foam))+
        T(84,153,names[k-1]+'层次',130,sea)+T(260,160,k===1?unit:k===2?tissueNames[n]+'组织':organ,149,paper)+
        tabs(0,n,tissueNames,183,7,221)+rail(1,k,1,3,182,247,85),
        names[k-1]+'层次。'+(h?tissueNames[n]+'组织可'+work[n]+'。':'观察形态后点圆镜看功能。')+(k===3?'这里示意多个组成部分。':unit+'属于'+tissueNames[n]+'组织的示意例。'),
        '圆镜分层比较典型组织，不代表同一视野的连续实拍。'];
    }];
  });
  spec('cube',[93],()=>['横拖边长。点击方块，沿剖面区分表面小方格和内部体积单位。',[R('边长',1,6,3,'格'),C('显示',['外表','分层'])],(n,k)=>{
    const size=n*14;
    return [field(foam)+tap(1,1-k,r(n,j=>at(28+j*9,143-j*(k?11:8),b(0,-size,size,size,j===0?teal:sea,0,deep)+grid(0,-size,size,size,n,n),1))+
      grid(28,143-size,size,size,n,n))+tag(259,31,'棱长 '+n,140)+T(258,71,'表面积 '+6*n*n+' 格²',157)+
      T(258,106,'体积 '+n**3+' 格³',153)+tag(258,141,'比值 '+f(6/n),142,gold)+rail(0,n,1,6),
      '6 × '+n+'² ÷ '+n+'³ ≈ '+f(6/n)+'。'+(k?'分层表示体积，内部接触面不能计入外表。':'外表由六个相同正方形组成。')];
  }]);
  spec('balance',[99,150],i=>['横拖时间，观察每轮新增、离开和剩余个数。点击上方图窗改变模型。只用于数量关系。',[R('记录轮次',0,5,2),C('示意',['数量平衡','持续增加'],i===99?1:0)],(n,k)=>{
    const count=8+(k?4:0)*n;
    return [field(deep)+tap(1,1-k,box(8,8,196,151)+r(count,j=>at(25+j%6*31,27+27*Math.floor(j/6),cell(2),.258)))+
      T(282,30,'原有 8 个',128,paper)+T(282,63,'新增 '+n*4+' 个',125,mint)+T(282,94,'离开 '+(k?0:n*4)+' 个',127,blush)+tag(281,132,'现有 '+count,119,gold)+rail(0,n,0,5),
      '经过 '+n+' 轮，8 + '+(n*4)+' − '+(k?0:n*4)+' = '+count+'。'+(k?'模型只表示数量持续增加。':'数量不变也可能伴随更新。')];
  }]);
  const tube=(x,y,w,h,c=blush)=>b(x,y,w,h,c,h*.35,coral,2)+l(x+11,y+6,x+w-11,y+6,paper,2);
  const gland=(x,y,s=1)=>at(x,y,r(6,j=>layer(15*sin(60*j),12*cos(60*j),11,11,pink,rose))+nucleus(1,0,.66),s);
  spec('signal',[127,128,129,130],i=>['点信号源切换途径。横拖进度，观察信号怎样到达不同部位。位置与时间都是概念示意。',[C('信号',['激素','神经'],i===130?1:0),R('传递进度',0,100,42,'%'),C('靶部位',['能响应','不能响应'])],(n,k,z)=>{
    const x=59+2.37*k,y=n?84+14*sin(3.6*k):89;
    return [field(foam)+(n?p('M57 84Q118 111 176 84T295 84','none',plum,8)+r(5,j=>b(91+38*j,76+14*sin((j+1)*58),26,16,violet,6)):
      tube(39,66,274,48)+r(5,j=>arteryCell(89+j*43,79+j%2*20,.84,13*j)))+
      tap(0,1-n,n?neuron(48,85,.81):gland(43,89))+
      tap(2,1-z,at(312,87,cell(2),.71)+(z?'':p('M278 80L287 88L278 98','none',teal,4)))+
      drag(1,d(x,y,9,gold,ochre,2)+d(x-2,y-2,3,paper),2.37)+
      tag(80,23,n?'神经细胞 ›':'内分泌腺 ›',132)+tag(277,23,z?'不响应 ›':'能响应 ›',131)+T(180,144,n?'专门的神经通路':'激素随血液运输',246)+rail(1,k,0,100),
      '传递进度 '+k+'%。'+(n?'示意沿神经通路传递。':'信号随血流运输，不等于每个细胞都响应。')+(k<100?'当前还在途中。':z?'到达但未响应。':'到达并出现响应。')+'图标大小不表示含量。'];
  }]);
  const beanKidney=(x,y,s=1)=>at(x,y,p('M8 -38C-25 -48 -44 -17 -32 20S20 49 18 17Q2 4 22 -6Q29 -29 8 -38Z',rose,blood,2)+p('M5 -31C-28 -32 -41 17 -8 29L10 25Q-8 6 9 -10Z',pink)+p('M-12 -13L17 2L-9 19M13 2Q24 3 21 47','none',ivory,5),s);
  spec('nephron',[131,132,133,134],i=>{
    const labels=['滤过','重吸收','剩余液体'],samples=['水','葡萄糖','大分子蛋白'];
    return ['点左图分区看放大图。切换物质，拖进度观察跨界方向。只示意典型去向。',[C('区段',labels,[2,0,1,0][i-131]),C('物质',samples,i===131?1:0),R('过程',0,100,68,'%'),...(i===133?[C('对照',['肾单位','人工膜'])]:[])],(n,z,k,m=0)=>{
      const artificial=m===1,stop=z===2||!artificial&&z===1&&n===2;
      const target=artificial?'两侧液体':labels[n],amount=stop?0:k,rev=!artificial&&n===1;
      const desc=artificial?'膜两侧的交换方向受条件影响，此处只看通透性。':
        z===2?'大分子蛋白通常大部分留在血中。':n===0?'部分水和小分子能进入肾小囊。':n===1?'许多水和葡萄糖等可从肾小管返回血液。':z===1?'通常情况下葡萄糖已被重吸收。':'部分水继续随剩余液体流动。';
      const y=stop?-29:rev?29-.58*amount:-29+.58*amount,way=!artificial&&n===2;
      return [field(dark)+tap(0,0,d(60,57,33,ivory,sand,4)+r(6,j=>oval(59+14*sin(60*j),55+11*cos(60*j),9,12,pink,blood,1.6))+
        p('M9 38L46 56M68 47Q123 28 145 61','none',blood,6))+
        tap(0,1,p('M79 79Q101 105 113 76T145 81V133Q145 151 130 142L112 110','none',gold,9)+p('M147 67L157 132','none',rose,5))+
        tap(0,2,p('M111 110Q102 98 91 131L62 142','none',gold,9))+
        tap(0,(n+1)%3,eyelet([60,124,78][n],[57,91,132][n]))+
        lens(i,267,83,65,b(-70,-68,140,68,blush,0)+b(-70,0,140,68,sky,0)+r(9,j=>b(-64+15*j,-3,10,6,deep,2))+
          T(0,-42,artificial?'一侧':'血液',88,blood,12)+T(0,51,artificial?'另一侧':n?'小管液':'囊内液',90,blue,12)+
          (stop?'':way?arrow(-39,25,40,25,lake):arrow(0,rev?27:-27,0,rev?-27:27,lake))+
          drag(2,d(way&&!stop?-38+.76*k:0,way&&!stop?25:y,z===2?11:7,[waterColor,gold,plum][z],deep),way?.76:rev?-.58:.58,!way))+
        T(99,16,target,154,paper)+tabs(1,z,samples,179,5,221)+rail(2,k,0,100,180,246,91),
        target+' · '+samples[z]+' · '+k+'%。'+desc,'仅标一条代表路径；图中颜色、数量和速率都不代表实际浓度。'];
    }];
  });
  spec('excretion',[126,135,136],i=>{
    const names=['肺','肾脏','皮肤','消化道'];
    return ['点击器官查看一条去向。拖动箭头上的观察点，比较物质的来源与终点。',[C('部位',names,i===135?2:i===126?3:0),R('追踪',0,100,54,'%')],(n,k)=>{
      const lung=p('M-4 -22Q-34 -21 -29 18Q-28 31 -4 16ZM4 -22Q34 -21 29 18Q28 31 4 16Z',pink,blood,1)+p('M0 -32V-9L-12 2M0 -9L12 2','none',deep,4);
      const skin=b(-35,-13,70,45,sand,3)+b(-35,-17,70,8,pink,3)+p('M0 -20V3q31 24 4 23t-4 -13t3 6','none',plum,3)+d(0,-24,4,waterColor);
      const gut=p('M-24 23V-27H25V21H0V33M-14 -16H13Q27 -6 9 -4H-14Q-25 7 -8 8H14','none',coral,9);
      const pictures=[lung,beanKidney(0,0,.75),skin,gut],what=['二氧化碳','尿素等','水和少量无机盐等','未消化残渣'][n];
      return [field(foam)+r(4,j=>tap(0,j,box(8+75*(j%2),11+74*Math.floor(j/2),67,65,j===n?gold:paper)+at(41+75*(j%2),42+74*Math.floor(j/2),pictures[j],.71)))+
        lens(i,254,80,64,at(0,-4,pictures[n],1.32))+T(254,157,what,191)+arrow(29,180,334,180,deep)+knob(1,29+3.05*k,180,3.05),
        names[n]+' · '+what+' · '+k+'%。'+['气体随呼气离开。','部分代谢废物随尿液排出。','分泌部位和通往皮肤表面的管道不同。','食物残渣经消化道排出，属于排遗。'][n]];
    }];
  });

  spec('optics',[142,143,144],i=>{
    const eye=i===142,pupil=i===143;
    const controls=eye?[R('物距',130,450,180,'格',10),C('调节',['随物距','固定看远'])]:pupil?[R('外界光照',1,8,5,'档'),C('虹膜',['自动变化','固定开口'])]:[R('焦距',80,180,120,'格',2),R('孔径半径',6,35,24,'格')];
    return [eye?'横拖观察距离，比较调节前后的折光路径。':pupil?'拖动光照尺。点击前视图切换开口是否随光照调节。':'横拖焦点，再竖拖孔径边缘。观察紫色屏面与光束交会的位置。',controls,(a,z)=>{
      if(pupil){
        const radius=z?23:34-3*a;
        return [field(deep)+tap(1,1-z,lens(i,88,83,67,d(0,0,51,pine,lake,3)+r(48,j=>at(0,0,l(0,-44,0,-29,j%3?teal:sea,2),1,7.5*j))+
          d(0,0,radius,dark)+d(-10,-15,6,'#ffffff8a'),paper))+
          box(170,14,181,137)+b(254,22,9,61-radius,teal,3)+b(254,83+radius,9,59-radius,teal,3)+
          r(15,j=>{const y=83+(j-7)*5;return fade(.27+.09*a,l(182,y,Math.abs(y-83)<radius?336:252,y,ochre,2))})+
          tag(260,23,z?'固定孔径':'自动调节',135)+T(260,137,'开口半径 '+radius+' 格',162)+rail(0,a,1,8),
          '光照 '+a+' 档，模拟瞳孔半径 '+radius+' 格。'+(z?'固定孔径用来作对照。':'光较强时，开口相应缩小。')+'射线只用来比较遮挡范围。'];
      }
      const x=140,y=86,D=eye?a:Infinity,focus=eye?(z?112.5:150*D/(D+150)):a,distance=1/(1/focus-1/D),rad=eye?23:z;
      const end=eye?290:313,left=eye?Math.max(15,x-a):15,half=rad*Math.abs(1-150/distance);
      const ray=j=>{
        const u=j*rad/2;
        return p('M'+left+' '+(y+u*(1-(x-left)/D))+'L'+x+' '+(y+u)+'L'+end+' '+(y+u*(1-(end-x)/distance)),'none',gold,1.7);
      };
      return [field(dark)+(eye?oval(218,86,83,66,deep,sea,2):grid(16,27,327,116,8,4))+
        l(15,y,335,y,steel,1.4,'4 3')+oval(x,y,clamp(1450/focus,7,24),44,lake,sea,2)+
        b(x-9,30,8,56-rad,fernColor,2)+b(x-9,y+rad,8,56-rad,fernColor,2)+
        l(290,32,290,141,violet,4)+r(5,j=>ray(j-2))+l(290,y-half,290,y+half,coral,4)+
        (eye?press(1,1-z,-1,77,24,z?'固定看远 ›':'随物距 ›',126)+rail(0,a,130,450):
          knob(0,x+distance,y,1)+knob(1,x-10,y-rad,-1,true)+T(175,183,'焦距 '+a+' 格 · 光斑半宽约 '+f(half)+' 格',315,paper))+
        T(289,159,eye?'视网膜示意':'屏面',115,paper),
        (eye?'物距 '+a+' 格。'+(!z||a===450?'光束会聚在视网膜位置。':'保持远处调节时，近物成像点落在视网膜后方。'):'焦距 '+a+' 格，屏面距透镜 150 格，光斑半宽约 '+f(half)+' 格。')+
        (eye?'近物需要较强的折光能力。':'在相同焦距下孔径影响光斑，焦点位置不变。'),'采用薄透镜几何光路，不表示真实眼球尺寸。'];
    }];
  });
  const bone=(a,bx,length,angle)=>at(a,bx,b(0,-6,length,12,ivory,4,soil,1.3)+d(0,0,9,ivory,soil,1.7)+d(length,0,9,ivory,soil,1.7),1,angle);
  spec('elbow',[140,141],i=>['横拖肘角到同一位置。点上臂肌群切换施力方向，再叠加上一帧。',[R('肘角',45,150,95,'°',5),C('主动动作',['屈肘','伸肘'],i===141?1:0),C('参考',['上一帧','单帧'])],(n,k,h)=>{
    const arm=v=>bone(119,87,80,v-90),last=n+(k?-15:15);
    return [field(foam)+(!h?fade(.43,arm(last)):'')+bone(119,89,67,-90)+arm(n)+
      tap(1,0,layer(135,52,k?6:11,28,k?pink:rose,blood)+l(135,78,119+18*sin(n),87-18*cos(n),rose,3)+tag(47,25,'肱二头肌',88,k?paper:gold))+
      tap(1,1,layer(102,54,k?11:6,30,k?rose:pink,blood)+l(102,82,113,94,blood,3)+tag(47,60,'肱三头肌',88,k?gold:paper))+
      d(119,87,8,ivory,earthColor,2)+T(79,135,n+'°',76)+box(216,14,135,137)+
      T(283,39,k?'主动伸肘':'主动屈肘',117)+T(283,76,h?'只有当前位置':last+'°  →  '+n+'°',119,rose)+press(2,1-h,-1,283,119,h?'叠加上一帧':'收起上一帧',123)+rail(0,n,45,150),
      '当前 '+n+'°。'+(h?'单帧不足以推出运动方向。':'从 '+last+'° 变化，肘角'+(k?'增大':'减小')+'。')+'所选动作中主要主动肌为'+(k?'肱三头肌。':'肱二头肌。'),'典型主动动作的简化示意，肌群状态不由关节角度单独决定。'];
  }]);
  const earthColor='#855434';
  spec('membrane',[1,139],i=>{
    const codes=['A','B','AB','O'];
    return ['点红细胞外缘观察标志，再选择抽象识别符号。只按图中两类符号核对，不作临床判断。',[C('表面模型',codes,i===1?2:0),C('识别符号',['A 类','B 类']),R('局部倍率',1,3,1.5,'倍',.5)],(n,k,h)=>{
      const marked=n===2||n===k;
      const shape=j=>j?p('M0 -7L7 5H-7Z',gold,deep,1):d(0,0,6,sea,deep,1);
      return [field(blush)+tap(0,(n+1)%4,layer(84,78,54,47,pink,blood)+oval(84,78,30,21,blood)+oval(84,78,16,10,coral)+
        (n===3?'':r(8,j=>at(84+53*sin(j*45),78-44*cos(j*45),shape(n===2?j%2:n)))))+
        eyelet(84,32)+tap(1,1-k,lens(i,264,74,57,at(0,0,b(-75,10,150,65,pink,3)+l(-60,10,60,10,blood,3)+
          (marked?at(0,7,shape(k)):n!==3?at(0,7,shape(1-k)):'')+p('M0 -28V-16L-9 -6M0 -16L9 -6','none',plum,4),h)))+
        T(86,147,codes[n]+' 型示意',126)+T(259,147,(k?'B':'A')+' 标记'+(marked?'存在':'未见'),144)+tabs(0,n,codes,180,6,208)+rail(2,h,1,3,179,244,93),
        '圆形为 A、三角为 B。图中'+(n===3?'两种标记均无。':n===2?'两种标记都有。':'只画出 '+codes[n]+' 标记。')+(i===1?'相应识别符号与标志对应时，课堂表提示可能发生凝集。':'未显示其他类型的表面分子。')];
    }];
  });
  spec('circulation',[148,153,154],i=>{
    const fish=i===153,names=fish?['含氧水','鳃丝','毛细血管']:['肺泡','血液','组织'];
    return ['点不同位置打开结构层。拖动气体标记，区分氧和二氧化碳两条相反的路径。',[C('分区',names,i===148?0:1),C('气体',['氧气','二氧化碳']),R('传递进度',0,100,38,'%')],(n,k,z)=>{
      const x=38+2.82*(k?100-z:z),label=k?'CO₂':'O₂';
      const shape=fish&&n===0?b(-68,-64,136,134,sea,0)+r(13,j=>d(43*sin(j*159),44*cos(j*65),3+j%4,sky,waterColor,1.4)):
        fish&&n===1?b(-68,-64,136,134,sea,0)+r(8,j=>l(-45+j*11,-28,-50+j*11,31,pink,7))+l(-44,-35,40,-35,rose,6):
        n===0?r(7,j=>layer(30*sin(j*51),31*cos(j*51),20,19,blush,pink))+d(0,0,23,ivory,coral,2):
        (n===1||fish)?tube(-68,-24,136,48)+r(4,j=>arteryCell(-42+j*27,7*sin(63*j),1,j*42)):at(0,0,cell(2),.88);
      return [field(deep)+tap(0,(n+1)%3,lens(i,70,73,55,shape))+
        r(3,j=>press(0,j,n,234,27+j*37,names[j],155))+tag(69,149,names[n]+' ›',122)+press(1,1-k,-1,234,145,label+' ›',121)+
        arrow(k?321:36,180,k?36:321,180,k?gold:sea,3)+drag(2,d(x,180,15,k?gold:sky)+T(x,185,label,26,deep,12),k?-2.82:2.82),
        label+' · '+z+'%。'+(fish?k?'血液中的二氧化碳进入水。':'水中氧进入鳃丝的血液，流出水含氧相对降低。':k?'组织 → 血液 → 肺泡。':'肺泡 → 血液 → 组织。')+'当前放大'+names[n]+'。','气体箭头只表示交换方向，具体位置以结构图为准。'];
    }];
  });
  spec('pulse',[155],()=>['拖动探针读曲线。点击峰谷线显示两者差值。数值是课堂模拟单位。',[R('周期进度',0,100,20,'%'),C('对照',['峰谷线','只读曲线'])],(n,k)=>{
    const value=m=>m<20?80+2*m:m<=50?120-(m-20)*.8:m<=55?96+(m-50)*.8:100-(m-55)*20/45,y=m=>139-(value(m)-80)*2.3,x=m=>25+3.1*m;
    return [field(foam)+grid(25,47,310,92,10,4)+tap(1,1-k,b(22,30,314,122,'transparent')+(!k?l(25,47,335,47,blood,1.6,'4 3')+l(25,139,335,139,blue,1.6,'4 3'):'')+
      p('M25 139L87 47L180 '+y(50)+'L195.5 '+y(55)+'L335 139','none',rose,4))+
      l(x(n),37,x(n),146,deep,1.5)+knob(0,x(n),y(n),3.1)+tag(183,21,'读数 '+f(value(n)),162)+
      T(180,178,k?'同一周期 · 点击曲线标出峰谷':'峰值 120 · 谷值 80 · 相差 40',315),
      '进度 '+n+'%，读数 '+f(value(n))+'。'+(k?'单一读数不能表示完整变化。':'同周期最高值与最低值之差为 40 个模拟单位。')];
  }]);
  spec('vessels',[164],()=>['点管壁比较两幅横切图。拖动血流追踪点，判断它相对心脏的方向。',[C('观察',['动脉','静脉']),R('进度',0,100,36,'%')],(n,z)=>[
    field(blush)+r(2,j=>tap(0,j,lens('164-'+j,91+j*178,77,55,d(0,0,48,j?lake:blood)+d(0,0,j?41:28,ivory)+
      r(3,h=>arteryCell(-15+h*16,h===1?9:-6,.76,33)),paper)+tag(91+j*178,149,j?'静脉':'动脉',144,n===j?gold:paper)))+
    arrow(n?319:39,180,n?39:319,180,n?blue:blood,4)+drag(1,d(39+2.8*(n?100-z:z),180,12,gold,deep),n?-2.8:2.8)+T(18,185,'心',25),
    '进度 '+z+'%。'+(n?'静脉血向心脏回流，此例管壁相对较薄。':'动脉中的血液离开心脏，此例管壁相对较厚。')+'蓝红用于区分途径。']]);

  const blade=(x,y,s=1,rot=0,c=leaf)=>at(x,y,p('M0 0Q-16 -29 0 -51Q20 -26 0 0Z',c,pine,1.3)+l(0,-1,0,-44,pine,1)+r(3,j=>p('M-7 '+(-20-j*8)+'l7 6l7 -6','none',fernColor,.9)),s,rot);
  const shoot=(x,y,s=1,a=0)=>at(x,y,l(0,0,0,-71,pine,5)+blade(0,-25,.85,-65)+blade(0,-37,.96,58)+blade(0,-59,.64,-43)+blade(0,-67,.62,24)+
    r(6,j=>p('M0 0q'+(-17+j*6)+' 11 '+(-29+j*12)+' 35','none',soil,1.5)),s,a);
  const kernel=(x,y,s=1,stage=0)=>at(x,y,layer(0,0,stage?14:11,stage?10:8,sand,soil)+p('M-10 -1L-5 2L4 0','none',soil,1.6)+
    (stage===2?p('M3 1q17 3 9 17q-3 3 1 8','none',pine,3):''),s,-22);
  const flower=(x,y,s,c)=>at(x,y,r(6,j=>at(0,0,layer(0,-12,9,14,c,rose),1,60*j))+d(0,0,9,gold,ochre),s);
  spec('seed',[146,147],i=>['点击右图切换记录判据。拖动黄钮检查已标记的二十粒种子，核对膨胀与胚根出现的区别。',[R('已查看',1,20,i===147?15:20,'粒'),C('判据',['胚根突破','只看膨胀'],i===146?0:1)],(n,k)=>{
    const stages=[2,1,2,2,0,1,2,2,2,1,2,0,2,2,1,2,2,2,0,1],count=stages.slice(0,n).filter(v=>k?v>0:v===2).length;
    return [field(foam)+r(20,j=>{
      const x=25+j%5*37,y=24+Math.floor(j/5)*36;
      return tap(0,j+1,b(x-16,y-15,33,33,j<n?paper:mint,5,j+1===n?rose:paper)+fade(j<n?1:.44,kernel(x,y,.7,stages[j])));
    })+tap(1,1-k,lens(i,272,65,51,kernel(0,-9,1.89,stages[n-1])))+
      T(272,142,count+' / '+n+' · '+f(count*100/n,1)+'%',163)+rail(0,n,1,20,180),
      '第 '+n+' 粒 · '+['未见变化','仅膨胀','胚根已突破'][stages[n-1]]+'。'+(k?'计入了只膨胀的个体，不能当作按突破判据得到的发芽率。':'按胚根突破计 '+count+' 粒。')+'当前分母为已查看的 '+n+' 粒。'];
  }]);
  spec('storage',[159,160],i=>{
    const fruit=i===160;
    return [fruit?'点击子房放大，拖动已发育数，比较胚珠数与成熟种子数。':'点开内部，比较两种常见种子。拖取景倍率，核对主要贮藏组织的位置。',fruit?[R('胚珠总数',5,10,8,'枚'),R('其中成熟',0,5,4,'枚'),C('阶段',['子房','果实'])]:[C('材料',['菜豆','玉米']),R('放大',1,3,1.5,'倍',.5),C('层次',['外形','剖面'],1)],(n,k,z)=>{
      const inside=fruit?layer(0,0,47,55,z?pink:leaf,pine)+r(n,j=>at(0,0,kernel(0,-31,.54,z&&j<k?1:0)+d(0,-31,4,z&&j<k?soil:ivory),1,j*360/n)):
        n?layer(0,0,32,39,gold,ochre)+oval(-1,-5,27,30,ivory)+oval(19,15,9,19,sand,soil)+p('M18 5Q14 17 22 28','none',pine,3):
        layer(-13,0,21,35,sand,soil)+layer(14,0,21,35,ivory,soil)+p('M0 -10Q8 11 -1 21','none',pine,3);
      return [field(deep)+T(84,23,fruit?z?'成熟果实':'子房示意':n?'玉米':'菜豆',145,paper)+
        tap(2,1-z,at(88,89,fruit||z?inside:kernel(0,0,3.5),1)+eyelet(128,122))+
        tap(2,1-z,lens(i,264,79,62,fruit?at(0,0,inside,1.08):z?at(n?-7:0,0,inside,k):kernel(0,0,k*1.6)))+
        T(261,156,fruit?z?k+' 粒成熟':n+' 枚胚珠':z?n?'主要在胚乳':'主要在子叶':'外形示意',155,paper)+
        (fruit?rail(0,n,5,10,180,24,130):tabs(0,n,['菜豆','玉米'],180,5,159))+rail(1,k,fruit?0:1,fruit?5:3,180,198,137),
        fruit?'同一子房原有 '+n+' 枚胚珠，其中 '+k+' 枚发育成种子，另有 '+(n-k)+' 枚未成熟。':(n?'玉米示例中胚乳占较大部分，胚有一片子叶。':'菜豆有两片发达的子叶。')+'局部倍率 '+k+' 倍。'];
    }];
  });
  spec('bud',[166,167,168,169,170,171,172,173],i=>{
    const parent=i<170,orientation=i===171,branch=i===172;
    const labels=parent?['匍匐茎','叶缘','块茎']:branch?['左侧','右侧','全株']:orientation?['顶芽','侧芽']:['幼叶','芽轴','生长点'];
    return [parent?'点开着生处，拖动记录时序，看原器官和新株的连接位置。':orientation?'拖动角度旋转整枝。点开顶部或叶腋，观察位置关系。':branch?'点左右侧枝分组计数，再拖动视野，比对前后记录的范围。':'点击叶芽结构，拖动发育阶段，对照它在新枝上的位置。',[C('观察',labels,i===169?1:i===166?2:i===173?1:0),R(orientation?'转角':'观察进度',0,orientation?180:100,orientation?45:60,orientation?'°':'%',5),C('视窗',['整体','局部'],1)],(n,k,z)=>{
      const v=k/100,origin=n===0?l(-48,17,46,17,grass,6)+shoot(-36,16,.53):n===1?blade(-47,38,2.08,48):layer(-10,29,52,26,sand,soil);
      const stem=l(0,-47,0,55,soil,6)+r(6,j=>{const s=j%2?1:-1,w=branch?Math.floor(j/2)*29-13:j<2?-16:j<4?10:35;
        return fade(branch&&(n===2||n===1===(j%2===1))?1:branch?.33:1,at(0,w,blade(0,0,branch?.93:.72,s*61)+oval(s*5,-7,4,7,grass,pine)))})+
        oval(0,-45,6,11,grass,pine);
      const bud=at(0,39,l(0,0,0,-33-42*v,fernColor,6)+r(4,j=>blade(0,-10-5*j-v*10*j,.32+v*.65,(j%2?1:-1)*(18+v*33)))+d(0,-33-42*v,5,gold));
      const picture=parent?origin+(k>20?shoot(13,15,.22+v*.54):''):orientation?at(0,0,stem,1,k):branch?at(0,0,stem,.69+.29*v):bud;
      const dx=parent?13:orientation?n?6*cos(k)+21*sin(k):45*sin(k):0,dy=parent?15:orientation?n?6*sin(k)-21*cos(k):-45*cos(k):branch?0:n===2?6-42*v:9;
      return [field(foam)+tap(2,1-z,at(83,83,picture)+eyelet(83+dx,83+dy,.9))+
        tap(0,(n+1)%labels.length,lens(i,258,74,61,z?at(-1.55*dx,-1.55*dy,picture,1.55):at(0,0,picture,.82),paper))+
        T(260,151,labels[n]+(z?' · 局部':' · 整体'),157)+tabs(0,n,labels,180,5,208)+rail(1,k,0,orientation?180:100,180,233,103),
        labels[n]+' · '+k+(orientation?'°。':'%。')+(parent?k>20?'新株从标记处出现，回看早期判断连接位置。':'仅凭原体变大不能确认新个体已经出现。':orientation?n?'侧芽位于枝侧的叶腋。':'顶芽始终位于枝端。':branch?n===2?'两侧共六条。':'选中侧有三条。单幅图不说明出现时间。':['幼叶展开成为叶片。','芽轴伸长形成茎。','生长点的分生组织提供新细胞。'][n])];
    }];
  });
  spec('transport',[162,163,165],i=>{
    const labels=i===162?['叶到根','叶到芽']:i===163?['水','无机盐']:['蒸腾','土壤蒸发'];
    return ['点模型切换物质或路径，再沿进度尺追踪标志。右窗放大当前所在的部位。',[C('路径',labels),R('进度',0,100,42,'%'),C('对照',['整体','放大'],1)],(n,k,h)=>{
      const route=i===162?[[125,52],[87,81],n?[87,29]:[87,143]]:i===163?[[68,149],[87,89],[122,56],n?[122,56]:[153,18]]:n?[[42,115],[42,65],[42,17]]:[[76,144],[87,77],[122,56],[150,16]];
      const q=k/100*(route.length-1),j=Math.min(Math.floor(q),route.length-2),alpha=q-j,[x,y]=route[j].map((v,index)=>v+alpha*(route[j+1][index]-v));
      const image=b(0,0,179,115,sky,0)+b(0,115,179,44,sand,0)+shoot(87,115,.94);
      return [field(foam)+tap(0,1-n,image)+r(route.length-1,u=>l(...route[u],...route[u+1],deep,2,'4 3'))+
        d(x,y,7,i===162?gold:lake,paper,2)+tap(2,1-h,lens(i,263,75,64,h?at(-x*2,-y*2,image+d(x,y,4,rose),2):at(-64,-51,image,.7)))+
        T(269,155,labels[n],162)+tabs(0,n,labels,180,7,167)+rail(1,k,0,100,180,201,136),
        '进度 '+k+'%。'+(i===162?'成熟叶制造的糖经筛管送往'+(n?'芽。':'根。'):i===163?n?'无机盐随水到达叶片，通常留在植物体内。':'部分水从叶片以水蒸气形式散失。':n?'水从土壤表面散失，未经过植物体。':'水经根、茎、叶再到空气。')];
    }];
  });
  spec('plantBudget',[151,152],i=>{
    const carbon=i===151;
    return ['上方叶片代表光合作用，圆镜中追踪呼吸。分别拖动两条量尺，和初始净值比较。',[R(carbon?'光合吸收':'光合制造',0,16,12,'份'),R(carbon?'呼吸释放':'呼吸消耗',0,16,7,'份'),C('显示',['植物','内部'])],(n,k,h)=>[
      field(sky)+tap(2,1-h,blade(68,134,2.34,18)+eyelet(99,63))+
      lens(i,274,67,50,h?cell(0):at(0,32,shoot(0,0),.72))+r(n,j=>d(154+j%4*12,25+Math.floor(j/4)*11,4,fernColor))+
      r(k,j=>d(154+j%4*12,81+Math.floor(j/4)*11,4,rose))+tag(176,141,'净值 '+(n-k),135,gold)+
      rail(0,n,0,16,179,21,135)+rail(1,k,0,16,179,203,135),
      n+' − '+k+' = '+(n-k)+' 份。'+(carbon?'相对原来的净吸收 5 份，变化 '+(n-k-5)+' 份。':'正值表示净积累，负值表示消耗超过同期制造。')]];
  });
  spec('fungus',[43,44,45],i=>{
    const labels=i===45?['菌盖','菌柄','菌褶']:i===43?['木耳','平菇','猴头菇','羊肚菌']:['香菇','平菇','木耳','银耳'];
    const shroom=()=>b(-10,-5,20,50,ivory,7,soil)+oval(0,-13,48,17,sand,soil)+r(15,j=>l(0,-8,45*sin(24*j),-13+15*cos(24*j),earthColor,1.2))+p('M-49 -13Q-30 -77 22 -43Q44 -36 49 -13Z',soil,earthColor,1.7)+r(7,j=>d(-22+j*7,-31+6*cos(j*62),2.5,sand));
    const shape=i===45?()=>shroom():n=>{
      const label=labels[n];
      return label==='香菇'?shroom():label==='平菇'?r(3,j=>at(-17+j*19,20-j*10,shroom(),.59,-35+34*j)):
        label==='羊肚菌'?b(-10,0,22,46,sand,3)+oval(0,-14,27,39,soil)+r(12,j=>oval(-14+(j%3)*14,-35+Math.floor(j/3)*14,6,5,earthColor,sand)):
        label==='猴头菇'?layer(0,-11,45,39,ivory,sand)+r(25,j=>l(-36+j*3,0,-36+j*3,24+16*cos(j*18),ivory,2.4)):
        r(6,j=>at(20*sin(j*60),17*cos(j*60),oval(0,0,24,19,label==='银耳'?ivory:earthColor,sand,2),1,j*37));
    };
    return ['按已标识的图签观察。点击左图切换标记，拖动放大尺。只用于教材图形对读。',[C('图签',labels),R('放大',1,3,1.5,'倍',.5)],(n,k)=>{
      const [x,y]=i===45?[[0,-31],[0,26],[25,-5]][n]:[0,0];
      return [field(deep)+tap(0,(n+1)%labels.length,at(86,87,shape(n),1.17)+eyelet(86+x*1.17,87+y*1.17))+
        lens(i,264,79,63,at(-k*x,-k*y,shape(n),k),mint)+T(91,19,labels[n],120,paper)+
        tabs(0,n,labels,180,5,220)+rail(1,k,1,3,180,243,94),labels[n]+' · '+k+' 倍局部示意。'+(i===45?['上部覆盖部分。','支撑菌盖的部分。','菌盖下方的褶状结构。'][n]:'不同图签对应的典型外形有差别。')];
    }];
  });

  const fish=(x,y,s=1,orangeFish=false)=>at(x,y,p('M11 0L31 -12L28 0L31 12Z',orangeFish?coral:teal,deep,1)+layer(0,0,21,12,orangeFish?gold:sea,deep)+
    p('M-5 -10Q5 1 -5 10M-9 -9Q0 0 -9 9','none',orangeFish?rose:lake,1.3)+d(-13,-3,3,deep)+d(-14,-4,1,paper),s);
  const insect=(x,y,s=1)=>at(x,y,oval(0,0,20,7,leaf,pine)+d(-16,-2,7,pine)+d(-17,-4,2,paper)+p('M-18 -5L-26 -14M4 0L18 -12L14 9M-9 2L-15 13','none',pine,2),s);
  const mouse=(x,y,s=1)=>at(x,y,p('M12 2Q31 5 34 -8','none',soil,2)+layer(0,0,17,11,sand,soil)+d(-13,0,9,sand)+d(-8,-10,6,blush,soil)+d(-16,-2,1.9,deep)+d(-22,2,1.6,deep),s);
  const trace=(pts,k,color=rose)=>{
    const i=Math.min(pts.length-2,Math.floor(k*(pts.length-1)/100)),t=k*(pts.length-1)/100-i;
    const [x,y]=pts[i].map((v,j)=>v+(pts[i+1][j]-v)*t);
    return r(pts.length-1,j=>arrow(...pts[j],...pts[j+1],color,2.4))+d(x,y,7,gold,deep,1.6);
  };
  spec('carbon',[3,4,5,6,7,8,9,24],i=>{
    const labels=['分解归还','生物呼吸','能量转移'];
    return ['点图中生物选择路径，再拖金色示踪点。比较箭头能否回到出发位置。',[C('追踪',labels,i===5||i===7?2:i>=8&&i<24?1:0),R('进度',0,100,i===24?65:25,'%'),C('来源',['植物','取食者'],i===6||i===9?1:0)],(n,k,h)=>{
      const env=[181,30],start=[65,92],consumer=[293,92],end=[181,126];
      const chain=[env,start,...(h||n===2?[consumer]:[]),...(n!==1?[end]:[]),...(n===2?[]:[env])];
      return [field(foam)+b(0,106,360,52,sand,0)+tap(0,(n+1)%3,tag(180,15,n===2?'光能':'大气二氧化碳',155,sky))+
        tap(2,0,shoot(35,109,.68)+tag(51,139,'植物',86,h?paper:gold))+
        tap(2,1,mouse(310,82,.84)+tag(310,139,'取食者',89,h?gold:paper))+
        tap(0,0,tag(181,144,n===2?'热量散失':'分解者',121,ivory))+
        trace(chain,k,n===2?earthColor:pine)+rail(1,k,0,100,180,24,145)+press(0,(n+1)%3,-1,266,179,labels[n]+' ›',143),
        labels[n]+' · 进度 '+k+'%。'+['有机残体经分解，部分碳可通过分解者呼吸回到大气。',(h?'取食者':'植物')+'的呼吸使部分碳返回大气。','光能经植物进入取食关系，有一部分以热散失。能量不能循环回光源。'][n]+(i===24?'秸秆去向与运输等代价还要分开记录。':''),
        '箭线代表其中一条路径，不表示真实通量。'];
    }];
  });
  spec('foodWeb',[31,32,33,34,35,36,149],i=>{
    const lake=i===33||i===149,names=lake?['水草','小型植食动物','杂食鱼','大型鱼']:['草','蝗虫','鼠','蛇'];
    return ['点上方中间节点选择经过它的路径。点击下排切换直达路线，沿箭头拖动进度。',[C('选择',['经过中间节点','直接取食'],i===36?1:0),R('进度',0,100,33,'%'),C('图层',['完整食物网','只看本链'])],(n,k,h)=>{
      const points=[[46,110],[139,53],[223,110],[320,110]],chain=n?[points[0],points[2],points[3]]:points;
      const detail=()=>{
        if(i===31)return r(2,j=>tap(0,j,at(48,29+j*28,tag(0,0,j?'吃草':'吃蝗虫',82,n===j?gold:paper))))+
          (n?arrow(89,94,177,94,rose):arrow(162,56,202,82,rose));
        if(i===32){
          const edge=Math.min(chain.length-2,Math.floor(k*(chain.length-1)/100)),start=chain[edge],end=chain[edge+1];
          return d(...start,9,ivory,rose,2.5)+arrow(...start,...end,rose,3.5)+tag(51,27,'圈为食物',93);
        }
        if(i===34)return points.map(([x,y],j)=>!h||!n||j!==1?d(x,y,12,paper,lake,1.5)+T(x,y+5,j+1,18):'').join('')+
          tag(48,24,(h?'1':'2')+' 条路径',85);
        if(i===35)return chain.map(([x,y],j)=>at(x,y,d(0,0,9,j<=k*(chain.length-1)/100?rose:paper,ink,1)+
          T(0,4,j+1,15,j<=k*(chain.length-1)/100?paper:ink,12))).join('')+tag(51,28,'食物起点',91)+l(51,44,46,69,ink,1.2);
        return '';
      };
      const s=i===149?'示例浓度 '+[1,2,4,8][points.indexOf(chain[Math.round(k*(chain.length-1)/100)])]+' 份':names[2]+'为第 '+(n?2:3)+' 个环节';
      return [field(lake?sky:mint)+tap(0,0,lake?fish(139,28,.86):insect(139,27,.84))+
        (lake?fish(222,85,.89,true)+fish(311,82,1.25):mouse(218,84,.9)+p('M297 78Q316 56 326 80T346 81','none',pine,7))+
        blade(37,95,.89,9)+blade(39,96,.69,-36)+
        T(218,30,names[1],119)+[0,2,3].map(j=>T(points[j][0],135,names[j],77)).join('')+
        (h?'':fade(.37,trace(n?points:[points[0],points[2]],0,lakeColor)))+trace(chain,k,pine)+
        (i===34||i===35?r(chain.length-1,j=>{
          const [x,y]=chain[j],[u,v]=chain[j+1],m=Math.hypot(u-x,v-y);
          return arrow(u-38*(u-x)/m,v-38*(v-y)/m,u-18*(u-x)/m,v-18*(v-y)/m,pine,2.5);
        }):'')+detail()+
        press(0,1-n,-1,91,178,n?'直接取食 ›':'经过中间节点 ›',154)+rail(1,k,0,100,180,194,137),
        '进度 '+k+'%。'+(n?[names[0],names[2],names[3]]:names).join(' → ')+'。'+s+'。'+(i===149?'浓度倍数仅作示意，不能当作摄入总量。':h?'这里只追踪一条路径。':'全图有两条主路径、四种生物。'),
        '箭头从食物指向取食者。'];
    }];
  });
  const lakeColor='#2b739a';
  spec('branch',[54,55,56,57,58,59,60,61,62,63,156],i=>{
    const human=[56,57,58,60,62].includes(i),names=human?['人类','黑猩猩','大猩猩']:['甲支','乙支','丙支'];
    const pairs=[[0,1],[0,2],[1,2]],labels=pairs.map(pair=>pair.map(j=>names[j]).join('和'));
    const inspect=({56:'追踪两种颜色的回溯路线，判断它们在哪里合并。',57:'比较甲、乙两处分叉。翻转后还有几个分支点和几个末端？',58:'沿两支向左回溯，观察红点第一次合并的位置。',60:'看金线上的三个末端，判断它们能否互为祖先。',62:'沿白箭头走到同一时期，看今天的类群是否排成一条直线。'})[i];
    return [(inspect||'找到高亮支系最先相遇的节点。')+'点分叉处翻转，拖时间尺向过去回溯。',[C('比较',labels,i===54||i===156?1:0),C('支条',['原顺序','翻转'],i===63?1:0),R('回溯进度',0,100,30,'%')],(n,h,k)=>{
      const x=235-1.99*k,y=[h?76:32,h?32:76,121],node=n?86:165,joined=x<=node;
      const marker=j=>x>165||j===2?y[j]:54;
      const ending=j=>x>86?marker(j):86;
      const trail=(j,c)=>{
        const tip=y[j],right=j===2?86:165;
        return l(235,tip,Math.max(x,right),tip,c,3.5)+
          (x<right?l(right,tip,right,j===2?86:54,c,3.5):'')+
          (x<165&&j!==2?l(165,54,Math.max(x,86),54,c,3.5):'')+
          (x<86&&j!==2?l(86,54,86,86,c,3.5):'')+(x<86?l(86,86,x,86,c,3.5):'');
      };
      const focus=()=>{
        if(i===56)return pairs[n].map((j,u)=>trail(j,u?orange:leaf)).join('');
        if(i===57)return r(3,j=>d(232,y[j],6,pairs[n].includes(j)?paper:steel,deep,1))+
          r(2,j=>at(j?86:165,j?86:54,d(0,0,17,'none',gold,2)+T(-21,-18,j?'甲':'乙',34,paper)));
        if(i===58)return d(node,n?86:54,joined?29:21,'none',gold,3)+
          arrow(node-35,15,node-13,(n?86:54)-20,gold,2);
        if(i===60)return l(235,10,235,134,gold,2,'4 3')+r(3,j=>at(235,y[j],d(0,0,8,deep,gold,2)+d(0,0,4,pairs[n].includes(j)?gold:steel)));
        if(i===62)return r(3,j=>at(199,y[j],l(-24,0,26,0,sea,3)+p('M26 0L14 -7V7Z',paper)))+
          l(224,16,224,137,paper,1,'5 3');
        return '';
      };
      return [field(deep)+l(20,86,86,86,sea,3)+p('M86 121V54H165M165 32V76','none',sea,3)+
        r(3,j=>tap(0,(n+1)%3,l(j===2?86:165,y[j],235,y[j],pairs[n].includes(j)?gold:steel,4)+tag(295,y[j],names[j],102,pairs[n].includes(j)?gold:paper)))+
        tap(1,1-h,d(165,54,10,teal,paper,2)+d(165,54,20,'transparent'))+tap(1,1-h,d(86,86,10,teal,paper,2)+d(86,86,19,'transparent'))+
        focus()+l(x,14,x,137,paper,1.4,'4 3')+pairs[n].map(j=>d(x,ending(j),7,rose,paper,2)).join('')+
        knob(2,x,151,-1.99)+T(58,188,'更早',94,paper)+T(226,188,'现在',90,paper)+T(314,170,joined?'已相遇':'回溯中',78,gold),
        labels[n]+' · '+k+'%。'+(joined?'已达到或经过共同分支点。':'红点尚未合并。')+(n?'共同节点在靠左的分叉。':'共同节点在靠右的分叉。')+(human?'这些现生类群分属不同支系。':'翻转只改变末端排列。'),
        '枝长只表示分叉先后，不是等比例年代轴。'];
    }];
  });
  spec('pond',[17,65,68,137,145],i=>{
    const area=i===65,algal=i===137,counts=i===68;
    return ['横拖观察窗口，核对图上记录和全区记录。点击水体切换'+(algal?'物质去向。':counts?'记录单位。':'对照资料。'),[R('观察范围',20,100,60,'%',5),C('对照',algal?['营养盐进入','分解耗氧']:counts?['个体总数','类型数量']:area?['早期','后期']:i===17?['记录甲','记录乙']:['遮蔽','展开'])],(n,k)=>{
      const point=18+3.23*n,visible=Array.from({length:8},(_,j)=>j).filter(j=>35+j*40<=point&&(i!==145||k||j<5));
      const tags=new Set(visible.map(j=>j%3)).size;
      return [field(sky)+tap(1,1-k,b(15,42,330,109,sea,13)+r(8,j=>{
        const x=35+j*40,y=68+(j%3)*26;
        return algal?algae(x,y,k?.79:.6):counts?j%3===1?algae(x,y,.63):j%3?proto(x,y,.5):d(x,y,9,fernColor,paper):fish(x,y,.53,j%2);
      })+(algal?r(k?3:7,j=>d(37+j*43,139,5,ivory)):r(5,j=>blade(212+j*24,151,i===145&&!k?1.91:.75,-8)))+
        (area&&k?b(15,42,87,109,leaf,6):'')+(i===17&&k?b(15,42,330,108,'#0b213965',10):''))+
        b(point,42,341-point,109,'#12354c8b',0)+l(point,37,point,154,rose,2)+knob(0,point,100,3.23)+
        T(180,24,algal?k?'分解时溶氧可能降低':'营养盐可能促进藻类增多':counts?k?'可见 '+tags+' 类':'可见 '+visible.length+' 个':area?k?'后期水面缩小':'早期水面':i===17?k?'乙 · 较暗':'甲 · 较亮':'窗口内 '+visible.length+' 条',307)+
        T(180,181,'窗口覆盖 '+n+'%',284),
        '当前取景 '+n+'%。'+(algal?'有机残体分解时会消耗氧。圆点仅示相对变化。':counts?'按中心计 '+visible.length+' 个，分 '+tags+' 类。':area?'水面面积变化不能直接说明物种数量变化。':i===17?'比较图示光照与记录，不能凭一次观察判断长期稳定。':'按中心和遮挡范围观察到 '+visible.length+' 条，全区示意共有 8 条。')];
    }];
  });
  spec('biosphere',[76,77,78,79,80],i=>['竖拖海平面两侧的指示钮，读出截面高差。点击局部放大海陆交界。数值是课堂示例。',[R('上界',1,12,9,'km'),R('示意深度',1,12,10,'km'),C('视角',['整体','海岸'])],(a,z,h)=>{
    const scene=b(0,0,200,82,sky,2)+b(0,82,200,87,lakeColor,2)+p('M0 46L34 25L78 70L108 81L132 119L200 153V170H0Z',soil)+
      p('M0 46L34 25L78 70L108 81','none',leaf,9)+tree(69,62,.63)+fish(153,111,.65);
    return [field(deep)+tap(2,1-h,at(11,14,scene))+l(10,96,337,96,ivory,2,'4 3')+
      l(201,96-6*a,201,96+6*z,gold,2)+knob(0,201,96-6*a,-6,true)+knob(1,201,96+6*z,6,true)+
      lens(i,283,76,54,h?at(-202,-161,scene,2):at(-53,-42,scene,.54))+
      T(278,154,'跨度 '+(a+z)+' km',134,paper)+T(278,182,'+'+a+' 至 −'+z,133,sea),
      '相对同一海面，跨度为 '+a+' − (−'+z+') = '+(a+z)+' km。'+(h?'海岸局部涉及海水、岩土和空气。':'示意上、下界只用于计算，不是所有地点固定的生物圈边界。')];
  }]);
  spec('reserve',[20,21,46,47,48,64,66,67],i=>{
    if(i===66)return ['拖动蓝色水源涵养区的右边界，切换图层。每块面积相同，数一数两种功能合起来占多少块。',[R('水源涵养列数',1,8,5,'列'),C('功能层',['水源涵养','水土保持','叠合核算']),C('坡地位置',['靠东','靠西'])],(n,k,h)=>{
      const land=j=>h?j<4:j>=4,over=4*(h?Math.min(4,n):Math.max(0,n-4)),unique=4*n+16-over;
      const blocks=r(8,j=>r(4,q=>at(19+40*j,11+29*q,
        b(0,0,38,27,ivory,3)+(k!==1&&j<n?b(0,0,38,27,sea,3)+d(19,14,6,lake):'')+
        (k!==0&&land(j)?r(3,w=>l(3+w*9,24,17+w*9,3,pine,3)):'')
      )));
      return [field(foam)+blocks+l(18+40*n,9,18+40*n,126,blue,2)+knob(0,18+40*n,66,40)+
        tap(2,1-h,tag(101,145,h?'坡地靠西 ›':'坡地靠东 ›',142))+
        T(254,151,k===2?'合计 '+unique+' 块':(k?16:n*4)+' 块',134)+tabs(1,k,['水源涵养','水土保持','叠合核算']),
        '蓝点表示水源涵养，斜纹表示水土保持。'+(k===2?'两种功能重合 '+over+' 块。':'点叠合核算查看同时具备两种功能的区域。'),
        '合并范围为 '+4*n+' + 16 − '+over+' = '+unique+' 块。同一地区可以有多项功能。'];
    }];
    if(i===20)return ['固定相同风况，增减防护林排数。在林后读集沙器，再看同一时段的空地记录。数值是比较用的假设记录。',[R('林带排数',0,4,2,'排'),C('观测项目',['林带图','集沙器','对照记录']),C('风况',['微风','较强风'])],(n,k,h)=>{
      const ref=h?80:40,v=ref-n*(h?10:4);
      return [field('#f5e8ca')+b(0,118,360,35,sand,0)+tap(2,1-h,r(h?4:2,j=>arrow(10,32+20*j,h?109:70,32+20*j,lake,2.8)))+
        r(n,j=>tree(105+30*j,121,1.27))+rail(0,n,0,4,138,105,90)+
        (k?r(k,i=>at(261+60*i,119,b(-20,-89,40,89,foam,4,soil,2)+b(-18,-(i?ref:v),36,i?ref:v,soil,2)+
          T(0,-97,(i?ref:v)+' g',51)+T(0,24,i?'空地':'林后',57))):tag(273,68,n+' 排',85))+
        tabs(1,k,['林带图','集沙器','对照记录']),
        (h?'较强风':'微风')+'条件，'+(k?'林后集沙 '+v+' 克。':'排数只能表示林带规模。')+(k===2?'空地 '+ref+' 克。':''),
        '同风况下两处的差为 '+(ref-v)+' 克，不能拿不同风况下的集沙量直接比较。'];
    }];
    if(i===21)return ['拖动绿化覆盖边界。在相同覆盖率的坡地间切换，核对等量降雨后的径流。示意记录不能用于推算别处的径流。',[R('林草覆盖',0,100,55,'%',5),C('资料',['覆盖边界','降雨记录','出水读数']),C('地块',['甲坡','乙坡'])],(n,k,h)=>{
      const v=h?7:4,x=20+2.4*n;
      return [field(sky)+p('M0 40L260 118H360V158H0Z',sand)+l(20,44,x,44+.72*n,pine,6)+
        r(Math.floor(n/10),j=>tree(30+24*j,47+7.2*j,.63))+
        (k?r(12,j=>l(24+j*20,12,19+j*20,25,blue,2)):tag(286,24,n+'%',87))+
        tap(2,1-h,tag(302,58,h?'乙坡 ›':'甲坡 ›',85))+
        b(277,78,59,77,paper,2,ink,1.3)+(k===2?b(279,154-v*9,55,v*9,sea,1)+T(306,143,v+' L',50):'')+
        rail(0,n,0,100,140,20,240)+tabs(1,k,['覆盖边界','降雨记录','出水读数']),
        (h?'乙坡':'甲坡')+' · 覆盖 '+n+'%。'+(k===0?'尚未查看径流。':k===1?'两地各收降雨 20 升。':'查到径流 '+v+' 升。'),
        '示例中两处径流相差 3 升。还要核实土壤、坡度等情况，不能只用绿化面积代替功能记录。'];
    }];
    if(i===64)return ['把调查时间移到公告前后。打开各期同一湖岸的记录，比较湿地面积，检查公告能支持什么判断。',[R('调查年份',1,5,3,'年'),C('材料',['划定公告','岸线记录','对照岸段']),C('单位',['公顷','平方米'])],(n,k,h)=>{
      const scale=h?10000:1,unit=h?'平方米':'公顷',a=[8,8,7,9,10],c=[6,7,6,8,8],values=k===2?c:a;
      return [field(mint)+r(5,j=>tap(0,j+1,at(44+j*68,123,b(-27,-108,54,108,j+1===n?paper:'#f2faf5',5)+
        (k?b(-21,-8*values[j],42,8*values[j],k===2?jade:lake,3)+T(0,-8*values[j]-6,scale*values[j],57):
          j===2?tag(0,-48,'公告',55,gold)+T(0,-87,unit,51):l(-16,-45,16,-45,steel,2))+
        T(0,20,'第'+(j+1)+'年',59))))+b(153,15,54,108,'none',5,orange,2)+
        tabs(1,k,['划定公告','岸线记录','对照岸段']),
        '第 '+n+' 年。'+(k?'示例湿地面积 '+values[n-1]*scale+' '+unit+'。':n===3?'发布划定公告。':'没有新公告。')+'当前单位为'+unit+'。',
        '第 3 年发布公告，后两年两处湿地面积都增加。不能单凭公告判断成效。'];
    }];
    const names=[46,47,48,67].includes(i)?['生境范围','保护线','补充观察']:['林草覆盖','环境指标','复查记录'];
    return ['拖动保护边界，再点图层。比较范围内的点位和实际复查记录，检查证据是否充分。',[R('保护范围向东',0,100,57,'%'),C('资料',names,i===46?1:0),C('时期',['之前','之后'])],(n,k,h)=>{
      const x=20+3.2*n,count=[53,101,175,244,286].filter(a=>a<=x).length;
      return [field(mint)+tap(1,(k+1)%3,grid(10,11,339,145,8,4)+p('M0 81Q108 19 190 87T360 95','none',sea,17)+
        r(5,j=>{const a=[53,101,175,244,286][j],v=[57,122,109,64,128][j];
          return tree(a,v,.85)+(h?tree(a+14,v+9,.64):'')+(k?eyelet(a,v-20,.69):'')+(k===2?tag(a,v+17,[12,15,9,23,18][j]+(h?[-2,1,0,-1,2][j]:0)+' 份',57):'');
        }))+b(20,10,x-20,146,'#18755a20',1,fernColor,2)+knob(0,x,83,3.2)+
        tabs(1,k,names,180,5,234)+press(2,1-h,-1,299,180,h?'之后 ›':'之前 ›',103),
        '纳入 '+count+' 个样点。'+(k===2?'示意记录使用同一指标，变化方向并不都相同。':h?'图上林木增加，仍需观察相应功能或物种变化。':'边界图只表示范围。')+'当前显示'+names[k]+'。'];
    }];
  });

  const wing=(x,y,s=1,c=soil)=>at(x,y,r(8,j=>at(0,0,p('M0 0Q-10 -35 0 -57Q9 -29 0 0Z',c,earthColor)+l(0,3,0,-52,ivory,1),1,j*7-40)),s,-27);
  const footprint=(x,y,z=1)=>at(x,y,oval(0,0,8,11,earthColor)+r(3,j=>at(0,0,oval(0,-16,3,10,earthColor),1,-33+j*33)),z,-12);
  const remains=(type,mode)=>{
    const slab=p('M-74 -35L-48 -52L48 -49L72 -17L61 42L-43 56L-73 29Z',sand,soil,2)+
      r(23,j=>d(53*sin(j*79),40*cos(j*53),j%3?1.3:2,soil));
    const fossil=[r(3,j=>footprint(-35+35*j,j%2?8:-4,.78)),blade(-26,28,1.63,41,soil),
      wing(22,25,1.15,soil)+footprint(34,28,.51),r(7,j=>d(-38+j*11,13*sin(j*17),5,ivory,soil))+bone(-26,4,32,-49)+bone(-6,-20,34,165),
      p('M-33 23L-9 -30L24 -7L19 22Z',steel,earthColor,2)+p('M-28 16L-7 -20L9 -9L-2 14Z',sky)][type];
    return slab+fossil+(mode?fade(.66,type===2?wing(22,25,1.15,teal):type===3?oval(10,0,46,30,teal):type===1?blade(-26,28,1.63,41):oval(17,10,39,27,teal)):'');
  };
  spec('fossil',[81,82,83,84,85,86,87,88,89],i=>{
    const pack=i===81?[0,3,4]:i===84||i===85?[0,1]:i===82||i===89?[2,3]:[3,2,1];
    const names=pack.map(j=>['足迹','叶印','羽痕','骨骼','工具遗存'][j]);
    return ['点标本切换直接记录与假设补色。横拖放大镜，检查哪些部分能从原标本核实。',[C('材料',names),R('取景位置',0,100,50,'%'),C('线索',['保存部分','叠加推测'])],(n,k,h)=>{
      const type=pack[n],x=k-50,art=remains(type,h);
      return [field(deep)+T(90,19,h?'青色 · 假设补绘':'原有线索示意',168,paper)+
        tap(2,1-h,at(90,89,art))+knob(1,90+x,90,1)+lens(i,270,78,66,at(-x*2,0,art,2),ivory)+tabs(0,n,names),
        names[n]+' · 取景 '+k+'%。'+['足迹间距和排列能提供运动线索。','叶印保留轮廓和部分叶脉位置。','羽毛印迹支持羽毛存在判断，不能据此确定颜色或鸣声。','骨段的连接和位置可供比较，不直接说明全部外观。','工具要和地层、年代等资料一起使用。'][type]+(h?'青色是假设层。':'正在查看保存线索。'),'图中纹理为原创示意，并非原件细节。'];
    }];
  });
  spec('time',[26,27,28],i=>['将 100 百万年的示例时间窗缩为一根等比例轴。拖动年代标记，点击端点翻转。',[R('距今',0,100,i===27?75:36,'百万年'),C('现在位于',['右侧','左侧'],i===27?1:0),C('等比例模型',['10 厘米','24 小时'],i===28?1:0)],(n,k,h)=>{
    const x=k?28+n*3.04:332-n*3.04,val=f(n*(h?.24:.1));
    return [field(foam)+r(5,j=>b(28+60.8*j,65,60.8,45,[sand,leaf,mint,sea,sky][k?4-j:j],0))+
      r(11,j=>l(28+j*30.4,109,28+j*30.4,120,deep,1.5)+T(28+j*30.4,136,k?j*10:100-j*10,29,ink,11))+
      tap(1,1-k,tag(57,27,k?'现在':'更早',91,k?gold:paper)+tag(301,27,k?'更早':'现在',91,k?paper:gold))+
      l(x,53,x,119,rose,2.3)+knob(0,x,84,k?3.04:-3.04)+T(180,32,'距今 '+n+' 百万年',142)+
      press(2,1-h,-1,180,174,'离现在端 '+val+(h?' 小时':' 厘米')+' ›',222),
      '占总跨度的 '+n+'%，对应 '+val+(h?' 小时。':' 厘米。')+'翻转坐标轴不会改变距离。'];
  }]);
  spec('observation',[10,49,50,51,52,53],i=>{
    const gas=i===50||i===52,color=i===51;
    const art=gas?blade(-8,44,1.23,7)+r(5,j=>d(14*sin(j*57),-j*13+6,3+j%3,sky,lake)):
      color?flower(0,0,2,ivory)+r(6,j=>at(0,0,l(0,-16,0,-42,rose,2),1,60*j)):
      blade(0,54,2.05,0)+r(6,j=>oval(9*sin(j*48),-30+j*12,5,3,i===53?soil:gold));
    return ['在记录中拖定位圈。点右镜对照补充材料，区分可见现象和需要另证的解释。',[R('竖向位置',0,100,42,'%'),C('证据',['只有图像','另有记录'])],(n,k)=>{
      const y=n-.5*100,extra=gas?'另有标明气体种类的记录':color?'另有位置和时间对照':i===53?'另有环境监测':'另有条件对照';
      return [field(deep)+at(85,85,art)+knob(0,85,85+y,1,true)+tap(1,1-k,lens(i,249,74,62,at(0,-2*y,art,2),foam))+
        T(258,151,k?extra:'只看视野',192,paper)+tabs(1,k,['只有图像','另有记录']),
        '位置 '+n+'%。可见'+(gas?'气泡':color?'花瓣颜色分布':'叶片斑块')+'。'+(k?extra+'，还需核实是否与同一对象对应。':'只凭外形不能确定'+(gas?'气体成分。':'产生原因。')),
        i===10?'评价展示要指出缺失材料和受影响的判断。':''];
    }];
  });
  const snail=(x,y,z=1)=>at(x,y,layer(0,9,36,10,sand,soil)+d(-23,-3,12,sand,soil)+d(8,-9,22,soil,earthColor)+
    p('M15 4Q-10 9 -7 -12T19 -15T5 -4Q-1 -7 5 -14','none',sand,3)+r(2,j=>l(-26+j*7,-11,-39+19*j,-33,soil,2)+d(-39+19*j,-33,3,ink)),z);
  const turtle=(x,y,z=1)=>at(x,y,r(4,j=>oval(-15+j*10,10,4,9,grass,pine))+oval(-31,-2,12,8,leaf,pine)+d(-35,-4,2,deep)+
    oval(0,0,28,18,pine)+r(5,j=>d(-19+j*10,-5+2*sin(j*70),5,leaf)),z);
  spec('taxonomy',[2,11,12,13,14,15,16],i=>{
    const records=[['蜗牛',snail,'无脊柱','有外套膜','软体动物'],['鱼',fish,'有脊柱','用鳃呼吸','鱼类'],['龟',turtle,'有脊柱','用肺呼吸','爬行动物'],['蝗虫',insect,'无脊柱','身体分节','节肢动物']];
    const names=records.map(q=>q[0]);
    return ['点击示意图，逐层打开检索证据。切换缺失记录，检查可以判断到哪一步。',[C('对象',names,i===15?2:i===16?1:0),R('已读线索层数',0,2,1),C('记录',['齐全','末条缺失'],i===11?1:0)],(n,k,h)=>{
      const [name,g,a,z,cl]=records[n],full=k===2&&!h;
      return [field(deep)+tap(1,(k+1)%3,lens(i,83,77,65,g(0,0,1.28),foam))+
        T(255,21,'检索 '+k+' / 2',177,paper)+tag(255,52,k?a:'脊柱记录待查',169)+arrow(254,67,254,80,sea)+
        tap(2,1-h,tag(255,95,full?z:h?'末条缺失 ›':'其他线索待查',167,h?blush:mint))+tag(255,134,full?cl:'暂不细分',168,gold)+
        tabs(0,n,names,178,7,224)+rail(1,k,0,2,179,249,86),
        name+' · '+(k?a+'。':'先查脊柱。')+(full?z+'，在给定四个例子中可判为'+cl+'。':h?'缺少资料时等待补证，不能当作结构不存在。':'还要核实下一项条件。'),'这些特征仅用于给定样本。'];
    }];
  });
  spec('silk',[70,71],i=>['拖动剖开程度观察外层与内部，再点资料窗比较丝的来源和织物用途。',[R('显示内部',0,100,i===70?65:30,'%'),C('材料',['茧','织物'])],(n,k)=>{
    const cocoon=oval(0,0,45,59,ivory,sand,2)+r(15,j=>at(0,0,oval(0,0,41,52,'none',sand,.9),1,j*23));
    const pup=layer(0,0,24,46,soil,earthColor)+r(5,j=>l(-17,1+j*7,17,1+j*7,sand,1.2));
    return [field(deep)+at(87,83,cocoon+fade(n/100,pup))+knob(0,40+.94*n,141,.94)+
      tap(1,1-k,lens(i,260,81,62,k?r(12,j=>l(-61,-59+j*11,61,-59+j*11,sand,5)+l(-59+j*11,-61,-59+j*11,61,soil,3)):at(0,0,cocoon+fade(n/100,pup),1.37)))+
      T(85,182,'内部显现 '+n+'%',151,paper)+press(1,1-k,-1,257,177,k?'织物纹理 ›':'茧的结构 ›',158),
      (k?'可见交织的纤维，具体年代或用途需再查出处。':'浅色外层是丝质茧，内部棕色是蛹。')+'当前显现 '+n+'%，透明度表示模型剖视程度。'];
  }]);
  spec('limbs',[29,37],i=>{
    const faces=i===29;
    return ['在两份记录中选择同一部位。拖动局部倍率，比较能直接观察的特征。',[C('对象',faces?['猫','兔']:['前肢甲','前肢乙']),C('定位',faces?['耳','眼']:['上段','下段']),R('放大',1,2,1.4,'倍',.1)],(n,k,v)=>{
      const head=layer(0,10,39,32,sand,soil)+r(2,j=>{const x=j?22:-22;
        return (n?oval(x,-27,10,32,sand,soil):at(x,-25,p('M-13 13L0 -12L16 16Z',sand,soil)))+d(x*.72,5,5,ink)+d(x*.72-1,3,1.6,paper)})+oval(0,15,5,3,rose);
      const limb=bone(-43,-25,44,n?42:20)+bone(n?-11:-2,n?5:-10,42,n?20:54);
      const art=faces?head:limb;
      return [field(deep)+tap(0,1-n,at(83,78,art,1.12))+tap(1,1-k,lens(i,261,80,61,at(faces?-17: k?-6:21,k?0:23,art,v)))+
        tabs(0,n,faces?['猫','兔']:['前肢甲','前肢乙'],178,6,169)+rail(2,v,1,2,179,201,136),
        (faces?(n?'兔':'猫')+'的'+(k?'眼部':'耳部'):'前肢'+(n?'乙':'甲')+(k?'远端':'近端'))+' · '+v+' 倍。'+(faces?'图像可比较外形，听力等能力需另查。':'对应位置和组成可作同源线索，功能相似不等于同源。')];
    }];
  });

  spec('contrast',[18,19,22,23],i=>{
    const wind=i===19;
    return ['拖动观察时刻，比较两份作物记录。点标签分别对齐来源和环境，看看还剩哪些差异。',[C('来源',['相同','不同'],i===18?1:0),C('环境',wind?['无风','有风']:['相同','不同'],i===23?1:0),R('生长记录',1,6,4,'期')],(n,k,z)=>{
      const height=[z*14,z*(14-4*n+(wind?0:k*3))];
      return [field(sky)+height.map((h,j)=>{
        const x=90+180*j;
        return tap(j,1-(j?k:n),box(x-79,12,157,141)+b(x-73,122,146,23,sand,3)+at(x,122,
          l(0,0,0,-h,fernColor,4)+r(3,m=>blade(0,-h*(m+1)/4,.4,m%2?51:-51))+flower(0,-h,.32,gold),1,wind&&k&&h>50?37:0)+
          T(x,36,j?'乙':'甲',32)+T(x,140,'株高 '+h+' 格',119));
      }).join('')+rail(2,z,1,6),
        '第 '+z+' 期，来源'+(n?'不同':'相同')+'，环境'+(wind?k?'有风':'无风':k?'不同':'相同')+'。'+(wind?'长秆受风偏移是模型条件，不能据此断言某一差异总是有利。':n&&k?'两项都不同，不能把差别只归于一项。':'这些记录可以提出问题，不能单独证明可遗传性。')];
    }];
  });
  spec('inheritance',[25,138],i=>{
    const color=i===25,variants=color?['RR','RW','WW']:['AA','Aa','aa'];
    return ['点行或列标签切换双亲模型。点击格子查看一种组合。四格表示等可能的组合位置。',[C('甲',variants,1),C('乙',variants,1),R('观察格',1,4,2)],(n,k,h)=>{
      const all=Array.from({length:4},(_,j)=>[variants[n][j%2],variants[k][Math.floor(j/2)]].sort().join('')),v=all[h-1],count=all.filter(c=>c===v).length;
      return [field(foam)+tap(0,(n+1)%3,tag(129,20,'甲 '+variants[n]+' ›',137))+
        tap(1,(k+1)%3,tag(34,97,'乙 '+variants[k],63))+
        r(4,j=>press(2,j+1,h,97+j%2*66,68+57*Math.floor(j/2),all[j],60))+
        lens(i,278,87,61,color?flower(0,0,1.78,[rose,pink,paper][variants.indexOf(v)]):T(0,10,v,70,plum,30),lilac)+
        T(180,179,v+' 占 '+count+' / 4 · '+(color?['红色','中间花色','白色'][variants.indexOf(v)]:v==='aa'?'隐性性状':'显性性状'),300),
        '甲 '+variants[n]+' 与乙 '+variants[k]+'，第 '+h+' 格为 '+v+'，同类组合占 '+count*25+'%。'+(color?'两种不同字母对应中间花色。':'隐性个体的两个小写字母分别来自双亲。')+'理论比例不保证少数后代恰好按比例出现。'];
    }];
  });
  spec('measuredSet',[30,38,39,40,41,69,73,74,75],i=>{
    const [label,unit,values]=({
      30:['下落距离','cm',[18,13,16,15]],38:['能量记录','格',[13,14,13,15]],39:['种子长度','mm',[14,17,9,12]],40:['蚕体长','mm',[19,18,14,15]],
      41:['测量值','格',[14,8,10,12]],69:['样株高度','cm',[8,10,13,12]],73:['温度','℃',[12,17,16,21]],74:['温度','℃',[11,22,14,23]],75:['每株干重','g',[4,7,5,9]]
    })[i],difference=[73,74].includes(i),plants=[39,69].includes(i);
    return ['点击图中标记选择记录，竖拖调整所选项，其他项保持原值。'+(difference?'用各组后一项减前一项。':'比较单个记录与平均值。'),[R('记录编号',1,4,2),R('选中项修正',-3,3,0,unit),C('对照',['显示','隐藏'])],(n,k,h)=>{
      const a=values.map((v,j)=>j===n-1?v+k:v),avg=sum(a)/4,one=a[1]-a[0],two=a[3]-a[2];
      return [field(sky)+box(8,8,344,147)+grid(18,31,319,102)+a.map((v,j)=>{
        const x=49+84*j,y=132-v*3.6;
        return tap(0,j+1,b(x-25,y,50,132-y,j===n-1?teal:sea,3)+
          (plants?blade(x,128,v*.056):i===40?r(4,u=>d(x-13+u*9,y+5,5,ivory,soil)):i===30?r(5,z=>l(x-23,y+v*z*.7,x-17,y+v*z*.7,deep,1)):'')+
          T(x,26,v+unit,74)+T(x,149,i===75?['甲组','乙组','丙组','丁组'][j]:difference?['甲前','甲后','乙前','乙后'][j]:j+1,60,deep,12));
      }).join('')+(!h&&!difference?l(20,132-3.6*avg,337,132-3.6*avg,rose,1.7,'5 3'):'')+
        knob(1,49+84*(n-1),132-3.6*a[n-1],-3.6,true)+T(180,183,h?'已隐藏对照':difference?'甲差 '+one+unit+' · 乙差 '+two+unit:'平均 '+avg+unit,305),
        label+'第 '+n+' 项为 '+a[n-1]+unit+'。'+(difference?'甲组差值 '+one+unit+'，乙组差值 '+two+unit+'。':'合计 '+sum(a)+unit+'，平均 '+avg+unit+'。')+
        (i===69?'选中植株折合 '+a[n-1]*10+' mm。':i===30?'还需核对起点、随机性和练习影响。':'')];
    }];
  });
  spec('pooled',[42,72],i=>{
    const choice=i===72;
    return ['拖动两组记录的分界线，比较各组与合并比例。'+(choice?'点击乙组图窗交换条件所在侧。':'点下排标签切换计算。'),[R('甲组标记数',0,10,7),R('乙组标记数',0,20,8),C('观察',choice?['原位置','交换位置']:['合并','简单平均'])],(a,z,h)=>{
      const v=choice&&h?20-z:z,w=(a*10+v*5)/2,merged=f((a+v)/30*100);
      return [field(foam)+r(2,j=>{
        const y=31+j*63,n=j?z:a,total=j?20:10,u=297/total;
        return tap(2,1-h,r(total,q=>d(30+(q+.5)*u,y,6,q<n?fernColor:sand)))+knob(j,30+n*u,y+18,u);
      })+T(180,148,'甲 '+a+'/10 · 乙 '+v+'/20',272)+press(2,1-h,-1,181,180,choice?(h?'乙组左右交换 ›':'乙组按原位置 ›'):h?'简单平均 '+w+'% ›':'合并 '+merged+'% ›',246),
        '合并标记 '+(a+v)+' 次，共 30 次，比例 '+merged+'%。'+(choice?'乙组左侧原始记录 '+z+'，交换条件后要查另一侧对应数。':'两组比例的简单平均为 '+w+'%，样本量不同应按次数汇总。')];
    }];
  });
  spec('portion',[157,158],i=>['保持标签的每百克含量，拖动各自的实际份量。点上方标签切换比较口径。均为虚构标签。',[R('甲份量',10,200,60,'g',10),R('乙份量',10,200,120,'g',10),C('指标',i===157?['钙','铁']:['每百克','本份'],1)],(a,z,h)=>{
    const nutrient=i===157,values=nutrient&&h?[4,3]:[80,55],amounts=[a,z].map((g,j)=>f(g*values[j]/100));
    return [field(foam)+[a,z].map((n,j)=>{
      const x=90+180*j;
      return tap(2,1-h,box(x-82,9,163,144)+T(x,29,(j?'乙':'甲')+' · '+values[j]+' mg/100g',150)+
        oval(x,80,60,38,sky,lake)+oval(x,80,Math.sqrt(n/200)*54,Math.sqrt(n/200)*34,j?sand:leaf)+
        T(x,85,n+' g',87)+tag(x,134,(nutrient||h?amounts[j]:values[j])+' mg',136,gold))+rail(j,n,10,200,179,x-63,126);
    }).join(''),
      (nutrient?h?'铁':'钙':h?'本份':'每百克')+' · 甲份 '+a+' g，乙份 '+z+' g。按份量换算，甲 '+amounts[0]+' mg、乙 '+amounts[1]+' mg。'+(nutrient?h?'铁与血红蛋白相关。':'钙是骨和牙齿的重要组成元素。':'按份量比较的结果可能与每百克不同。')];
  }]);

  const lessons=[
    [1,"biology.abo-red-cell-matching-model","用给定表解释 ABO 红细胞相容性的课堂模型","课本用 ABO 表解释红细胞表面标志与血浆抗体如何关联到凝集。教学题仅讨论给定的 ABO 红细胞示意。临床输血还需按规范考虑成分、其他血型和配合检验。"],
    [2,"biology.mollusc-mantle-and-variable-shells","用外套膜与软体证据识别软体动物的不同代表","常见软体动物身体柔软，有外套膜，运动器官常以足或由足演变的结构出现。有些有明显外壳，有些壳退化或不存在。单凭是否有硬壳容易和其他动物混淆。"],
    [3,"biology.decomposition-return","沿物质循环图辨认分解者的归还途径","图中植物和动物的遗体等有机物经过分解，一部分物质回到环境，又能被植物利用。箭头表示的物质去向与生物分类是两回事。"],
    [4,"biology.ecology-decomposer-recycling","用分解者解释物质返回环境","许多微生物能分解遗体等已有有机物。分解将部分物质转化为环境中其他生物可以重新利用的成分。"],
    [5,"biology.ecosystem-energy-flow-versus-material-cycle","用两张图分开追踪能量流动与物质循环","许多生态系统由生产者获得的光能进入食物关系，能量在生物活动中转移，部分以热散出，不能按同样方式循环回光源。碳、水等物质可经摄取、排出、分解改变去向。"],
    [6,"biology.ecosystem-role-by-actual-function","按实际物质来源识别生态系统功能角色","生产者可将无机物合成有机物，消费者可取食其他生物或有机物，分解者参与有机残体分解。判断给定材料中的角色，优先看它的营养来源和活动证据。"],
    [7,"biology.jishao-r354-two-kinds-of-arrows","分清会循环的物质与沿取食关系传递的能量","章节归纳同时讨论物质与能量，强调两者都与食物链有关，又各有不同的变化特点。物质循环和能量流动同时发生。营养物质中的能量随取食传递，传递过程中有一部分以热的形式散失。"],
    [8,"biology.jishao-r357-carbon-return","在碳循环图上补出返回大气的方向","本页碳循环图联系大气中的碳、植物和其他生物成分。植物通过光合作用利用大气中的二氧化碳。呼吸作用等过程又使部分碳回到大气。"],
    [9,"biology.read-two-different-return-arrows-to-the-same-nonliving-carbon-node","在碳循环图中分清回到共同节点的不同箭头","第97页图7-1-25把大气中的二氧化碳作为共同节点，用不同过程的箭线把产生它的生物角色与该节点相连。"],
    [10,"biology.suke-r356-comment-and-evidence","用可核对的依据评价小组展示","本页以展示、交流和评价整理学习成果。一条有用的评语可以指出缺少的资料、它影响了哪个判断以及怎样使表达更清楚。"],
    [11,"biology.missing-key-trait","在鉴别线索缺失的分叉处保留待定","本页说明检索表依据生物间的不同特征编制。"],
    [12,"biology.organism-dichotomous-key-trace","逐步走检索表辨定给定生物的类群","二歧检索表在一步提供相互排斥的两个特征分支。依次核查对照材料中的具体证据并记录路径。某一步的信息缺失要暂停核对，尤其要区分确实没有和图片未拍到。"],
    [13,"biology.pep7u-spine-fork-members","用脊柱这一层标准核对动物分类树","复习页将两大类动物分别展开为多个类群。"],
    [14,"biology.repeatable-class-key","按同一可见特征设计分类检索项","同一步分类应针对同一特征提出互补选项。观察不全时要保留待查项，不能把没看见当成没有。"],
    [15,"biology.use-body-cover-and-breathing-traits-when-a-reptile-lives-in-water","遇到生活在水中的例子，仍用皮肤覆盖和呼吸证据判类","正文与龟、蛇、壁虎等图片列爬行动物的覆盖物和肺呼吸，并说明部分例子大多生活在水中。"],
    [16,"biology.adaptation-feature-evidence-by-habitat","用结构或行为证据说明生物如何适应生境","某些结构或行为可帮助生物在相应条件下完成取食、保水或温度调节等活动。判断适应意义要找特征影响这一功能的证据。生物同处一地并不证明每个特征都有同一功能。"],
    [17,"biology.ecobottle-project-balance-and-controls","用生态瓶模型权衡光照、组成与观察条件","生态瓶用较小尺度表示部分生态过程。比较两瓶时要写清是否封闭、接受光的情况和内部组成。最好先用教师提供的图像和指标核对，不以动物数量多作为模型稳定的标准。"],
    [18,"biology.gene-trait-evidence-vs-simple-association","用对照的性状资料检验某基因可能参与的作用","特定基因版本可与一些性状有关。课堂比较可固定环境，比较不同来源或同来源的结果，同时核对是否还有其他遗传与环境条件不同。一种表型通常不能直接用单个基因包办解释。"],
    [19,"biology.jishao-r357-advantage-conditions","把有利变异的判断限定在具体环境里","教材以小麦抗倒伏等事例说明变异对生存和繁殖的影响。判断一种差异是否有利要说明环境和具体效果，不能只看外形是否显眼。"],
    [20,"biology.match-shelterbelt-service-claims-to-observable-indicators","按防护林的服务目标选择观察指标","造林面积说明行动规模。评价防风固沙功能应比较相近风况下的失土等直接指标，并用前后与参照记录检验自然波动。"],
    [21,"biology.pair-greening-coverage-with-a-measured-ecosystem-function","把新增林草覆盖与生态功能变化分开核对","本页介绍国土绿化与退耕还林还草的范围，并分别提到水土保持、水源涵养和空气等生态功能。图7-2-10为修复案例照片。"],
    [22,"biology.suke-r354-variation-can-be-passed-on","给可遗传的判断写明依据","教材区分与遗传信息改变有关的差异以及仅由外界条件引起的差异。判断能否遗传需要追问差异的来源，仅凭同种生物外观不同还不能断定。"],
    [23,"biology.variation-environment-genetics","比较环境条件导致的性状差异","生物性状可同时受到遗传和环境影响。如果遗传背景相近而生长条件不同，性状差异不一定意味着遗传不同。"],
    [24,"biology.straw-return-budget","把秸秆中物质的去向与还田方案的代价并列","分析秸秆利用方案时，追踪营养物质能否回到农田，再比较劳动、成本与环境影响。"],
    [25,"biology.jishao-r357-middle-flower","用金鱼草中间花色解释不完全显性","拓展材料把金鱼草的中间花色和完全显性的情况作对照。金鱼草事例中粉红花的颜色介于红与白之间。课本以此说明不完全显性。"],
    [26,"biology.jishao-r357-geologic-scale","为地质年代模型选统一的时间尺度","跨学科活动要求用模型表示不同生物出现的时间和演化历程。同一根等比例时间轴的每厘米代表相同的时长，不能按事件多少随意改变长度。"],
    [27,"biology.jishao-r357-present-end","从“现在”端点量出距今的时长","教材地质年代模型把现在设在时间轴的一端。距今的数值越大，事件离现在越远。轴的左右安排可以改变，端点的含义不能改变。"],
    [28,"biology.suke-r356-time-model-scaling","把漫长的演化历程换算成时间模型","课末实践要求用时钟等熟悉的尺度来表示漫长的演化时间。时间模型按相同比例缩短真实时长。先统一模型的时间单位，再根据实际跨度求对应间隔。"],
    [29,"biology.pep7u-head-photo-limits","对照猫和兔的头部照片提出可回答的问题","猫、兔头部的配图提示读者从可见细节继续追问。"],
    [30,"biology.reaction-time-data-ruler-drop","从反应时测量记录识别公平比较与练习效应","直尺下落模型中，尺下落较短通常代表在相似释放条件下更快抓住。不同人或不同轮次比较要随机释放时刻、固定起点并记录多次。尺的距离是该装置的间接指标。"],
    [31,"biology.food-web-multi-path-indirect-effects","用食物网的替代路径分析间接变化","食物网由不同食物链相互联系组成。某种资源减少可同时影响多个消费者，影响强度还取决于其他食物来源与环境。推断时按箭头方向逐段核对。"],
    [32,"biology.jishao-r354-arrows-from-food-to-eater","按食物到取食者的方向读草原关系图","草原生物示意要求按取食关系连接图中的生物，并规定箭头的指向。按食物指向取食者的图例，箭尾一端表示食物，箭头所指的一端表示取食者。多条线可以有共同的食物来源。"],
    [33,"biology.jishao-r354-plant-and-animal-sources","按有机物的来源区分水草与食草鱼的角色","第五节从落花和水中生物的图景引出物质去向，并比较水草与鱼获得有机物的方式。生态角色取决于生物在生态系统中的作用。水草通过光合作用制造有机物，食草鱼从食物中获得有机物。"],
    [34,"biology.jishao-r354-shared-species-or-different-paths","分开数食物网里的路径和不同的生物种类","练习用编号图表示多种生物的取食关系，有的路径从同一起点出发，又在后面会合。数路径时要区分途中经过的不同节点。数生物种类时，同一编号在多条路径上出现也只计一次。"],
    [35,"biology.jishao-r357-summary-web","给营养关系自评题选择有方向的图示","第七单元总结要求用图示或模型表述生态系统中的营养关系。食物链的箭头从食物指向取食者。只写生物名录并没有表示谁吃谁。"],
    [36,"biology.locate-a-consumer-at-different-steps-on-two-documented-food-chains","按具体食物链标注同一消费者的位置","第94页图7-1-24和正文记鼠既吃草也吃蝗虫，所以同一种动物可以位于多条不同食物链，步骤应沿各链判断。"],
    [37,"biology.homologous-structure-versus-analogous-function","以结构位置和功能资料比较同源与相似功能线索","同源线索关注相应结构的组成与位置等，功能可以不同。不同来源的结构也可能因为相似活动而表现近似功能。应把多个可靠证据放到同一亲缘推断中。"],
    [38,"biology.energy-data-repeatability","从并列记录判断能量数据是否稳定","讨论题让读者思考只看一次记录是否可靠，并列有数据表。"],
    [39,"biology.north-r358-day-mean","区分每日平均值和单粒种子的记录","萌发记录页连续列出多日测量与绘图任务。同一天多粒种子的平均长度是组内数值的概括，未必等于每一粒的长度。"],
    [40,"biology.silk-average-individual","解释家蚕资料表中的平均值与个体值","表题注明平均值，表头分别标出长度、质量等指标。"],
    [41,"biology.suke-r356-mean-and-observation","从记录表中区分组平均值与各次读数","章末资料表按组列出记录，读表时需分清单项结果与汇总信息。组平均值是对整组数据的概括，不能据此断言每次或某一次的记录一定等于平均值。"],
    [42,"biology.suke-r354-combine-class-counts-not-rates","合并各组模拟记录时先合并次数再求比例","教材讨论个人记录和全班汇总的模拟结果，两个范围的记录总数不同。把各组同类结果次数相加后除以全班总次数，各组总数不同时不能简单平均所占比例。"],
    [43,"biology.distinguish-labeled-fungus-photo-evidence-from-a-name-guessed-by-shape","依据已有名称标签对读几种常见真菌的外形照片","仅使用图9-21的木耳、平菇、猴头菇、羊肚菌等已标名图和本页对真菌形态差异的概念文字。题目仅是图签对读。"],
    [44,"biology.pep7u-fungal-gallery-examples","对照真菌照片和图名辨认不同外形","图文将香菇、平菇、木耳和银耳的照片并列。"],
    [45,"biology.read-the-cap-gill-and-stalk-labels-on-a-known-shiitake-diagram","沿已标识香菇外形的顶部、柄部与下方褶状区读图","仅取图9-18已标识的香菇外形与其菌盖、菌褶、菌柄图签。问题不涉及获取、食用或处理。菌盖、菌褶和菌柄是同一子实体上的不同部位。判断真菌类别还可结合菌丝与细胞中成形的细胞核等资料。"],
    [46,"biology.conservation-in-situ-ex-situ-complement","按威胁和生境条件选择就地与迁地保护","就地保护着眼于原有自然生境及生态关系。迁地保护可在植物园、救护繁育机构或种质库等场合保存对象，提供必要支持。采用哪类措施要看威胁和目标。"],
    [47,"biology.ecosystem-components-boundary-and-interaction","用边界、组成和相互作用辨认生态系统","生态系统由一定空间内的生物与非生物环境通过相互作用形成。确定调查范围有助于统一记录；边界内可能涵盖多个角色，边界外仍可输入光和物质。"],
    [48,"biology.match-an-in-situ-preserve-boundary-to-the-mentioned-habitat","用保护地边界图核对已记载的生境","第82页把就地保护解释为保护包括保护对象的陆地或水体，图10-7是三江源国家公园鄂陵湖的景观例。练习只审图中方格与资料栏。"],
    [49,"biology.north-r358-evidence-vs-claim","从叶片图中分开看见的颜色和推断的条件","本页围绕叶片不同部位的现象与解释提出讨论。颜色变化可以写在现象栏，对光的作用的判断应列在解释栏。"],
    [50,"biology.north-r358-gas-evidence","分辨气泡记录与气体成分结论","本页叙述水生植物资料中出现气泡的现象，讨论气体是什么。一张气泡照片可以说明有气泡，不能单凭气泡的外形确定气体成分。"],
    [51,"biology.north-r358-lily-observation","将百合花图上的颜色分布和物质运输解释分开","本页用百合花的图文记录追踪植物体内的运输部位。颜色出现的位置属于图像信息，关于运输的作用需要把不同部位的证据联系起来。"],
    [52,"biology.separate-visible-gas-bubbles-from-evidence-identifying-the-gas","分开登记叶面出现气泡和气体成分已得到确认","第32页“观察·思考”先引导看金鱼藻叶片表面的气泡，后文再说明确认气体成分还需要另一类现象。"],
    [53,"biology.separate-visible-plant-damage-from-attributed-environmental-cause","分开记录植物受损景象与环境成因证据","图7-2-4作为环境压力影响生物的景象，正文另说明其环境因果背景。本页调查活动要求找能支持所述影响的资料。"],
    [54,"biology.evolution-tree-shared-node-versus-tip","根据共同分支节点读出亲缘关系","进化树的分叉表示不同谱系的共同祖先关系。通常比较最近的共同分叉节点，不能只凭末端横向接近。绕同一分叉翻转支条可保持亲缘关系。"],
    [55,"biology.evolutionary-trend-branching-not-universal","用多分支历史解释进化趋势的适用范围","课堂概括的长期趋势来自许多类群记录，并非每一支都同时遵循同一方向。多个谱系可以同时生活，一些保持简单结构或重新适应水生环境。"],
    [56,"biology.human-apes-shared-ancestor-branching-evidence","用分支图解释人类与现代类人猿的共同祖先","人类与今天的其他类人猿属于不同的现存谱系，可追溯到在较早时期的共同祖先。化石、比较解剖和遗传资料可在不同方面帮助检验这一历史关系。"],
    [57,"biology.jishao-r357-chapter-tree","用分支图检查人类演化小结","本章小结并列古猿、人类和现代类人猿等概念。自评时除了列出名称，还可检查图中是否表达了共同祖先和分别发展的关系。"],
    [58,"biology.jishao-r357-common-ancestor","从分支相交处寻找人和现代类人猿的共同祖先","本节由动物园里的现代类人猿引出人类亲缘问题。共同祖先在分支分开以前。今天的类人猿与人类属于不同的现生分支。"],
    [59,"biology.jishao-r357-fossil-trend","给化石记录显示的总体趋势保留例外","本页概括不同类群在地质年代中的出现顺序和结构变化趋势。总体趋势允许不同类型的生物在同一时期并存，不能只按结构复杂程度给单件化石判年代。"],
    [60,"biology.pep8l-ancestor-tree-tips","用分支关系解释人类与现代类人猿的联系","本节讨论共同祖先，并用现代类人猿照片提出疑问。"],
    [61,"biology.pep8l-sparse-branch-record","识别演化图中没有依据的停止变化判断","复习页要求辨析共同祖先分支以后各类群的变化。"],
    [62,"biology.suke-r356-modern-apes-are-branches","区分现生类人猿与所说的共同祖先","资料页列举长臂猿、猩猩、黑猩猩和大猩猩等现生类人猿。人类与现代类人猿有共同祖先，不能据此把某一种现生类人猿列为现代人类的直接祖先。"],
    [63,"biology.tree-rotation-kinship","转动分支后按共同节点判断亲缘","进化树的分支可以绕节点旋转。要比较类群的亲缘远近，应沿分支找最近共同祖先，不能只看末端的排列。"],
    [64,"biology.match-a-conservation-announcement-to-a-separate-outcome-record","为保护行动另找能说明环境结果的记录","第4页分别列举国家公园、保护区等行动与生态环境改善的总体叙述，配图没有为某一地点提供改善的前后数据。"],
    [65,"biology.read-visible-lake-change-without-counting-its-species-from-a-photo","从湖面前后图区分可见变化与水生物种结论","太湖案例配有两幅环境图并描述水质与水生生物面临的压力。只比较静态景观和虚构名录证据，不从图推断水质数值、成因或操作方式。"],
    [66,"biology.label-overlapping-protection-functions-without-adding-area-twice","同一片保护地可支持多项生态功能","页边栏以水源涵养、生物多样性和水土保持等举例介绍重要生态功能，强调生态保护红线所涉及的空间范围。"],
    [67,"biology.genetic-diversity-stability-and-resource","联系本地品系差异和长期环境变化理解种内保护","同种内不同群体或品系可有不同的遗传特征。保留较多来源有助于保存目前和未来可用的性状。多样性提高可选择性，还需栖息地、持续监测等其他条件。"],
    [68,"biology.plankton-richness-count","分开比较水样中的浮游生物种类数与个体总数","同样的观察范围内，种类数只计有记录的种类，个体总数要把各类的个体数相加。未见某类不等于整片水域都没有。"],
    [69,"biology.compare-measured-moss-and-fern-heights-with-sample-limits","统一单位比较样株高度，限定记录能说明的范围","标签要保留对象、数值与单位。比较前换成相同单位，结论写明哪几株已经测量。"],
    [70,"biology.suke-r356-cocoon-and-pupa","把蛹与包在外面的茧分开理解","家蚕生活史图按顺序列出各阶段，并提到幼虫结茧后在茧内的变化。茧是包在外面的丝质结构，蛹是家蚕发育中的一个阶段，两个名称含义不同。"],
    [71,"biology.suke-r356-silk-and-sources","给蚕丝来源与丝织文化分别配材料","活动末页把蚕茧、丝织品与社会文化联系起来，要求交流资料。蚕茧与丝的对应关系说明材料来源，丝织品在特定年代的用途还需要相应的实物或文献。"],
    [72,"biology.ecology-preference-choice-control","用选择装置记录检验小动物对环境条件的偏向","判别对某一环境条件的偏向，应尽量让两侧只在目标因素上不同，交换条件的位置以检查装置偏差。比较多个试次或时间点，结论限定在给定条件。"],
    [73,"biology.bnu-seven-lower-folio-60","比较同一列记录的起止温度","能量观察表用温度变化值记录前后差异。"],
    [74,"biology.germination-temperature-delta","从温度记录中读出各组自己的温升","记录表同时列出起始温度和后来温度。先用每组自己的末值减初值，再比较温升，避免把起点不同误认为变化量不同。"],
    [75,"biology.north-r358-mean-dry-mass","从每株平均干重读出差值与单位","课后数据表按组列出第14天的每株平均干重。每株平均干重可直接与另一组同日同单位的平均值比较，不能当作整组总量。"],
    [76,"biology.biosphere-boundaries-and-connected-systems","用物质和迁移线索把局部生态系统放回生物圈","生物圈涵盖大气圈底部、水圈的大部与岩石圈表面等有生命活动的部分。河水、空气、迁移的生物和物质可跨生态系统边界，局部变化有时会影响其他地点。"],
    [77,"biology.biosphere-outline","在地球剖面上标出生物圈所含的环境","生物圈包含地球上的全部生物及其生活的环境。绘图时需区分地球各圈层与生物圈的范围。"],
    [78,"biology.estimate-biosphere-vertical-span-from-sea-level","以海平面为零点估算生物圈的上下跨度","以海平面作共同零点，上方和下方可以用相反符号表示。跨度是两端读数之差的绝对值，结果仍保留原资料给出的近似程度。"],
    [79,"biology.jishao-r357-sphere-and-local","读懂生物圈与局部环境图中的范围","第七单元导语从海洋、山川和原野谈到生物圈及生物与环境的联系。一块草地可以是生物圈的一部分。描述局部现象时不能把范围写成整个生物圈。"],
    [80,"biology.show-biosphere-height-and-water-depth-with-one-sea-level-zero","在同一海面零点下读生物圈的高度和深度","第6页的章首用海平面以下约11 000米和以上约10 000米表述生物圈的垂直范围，还分别说明所涉及的地球圈层。练习给出纸面剖面记录。"],
    [81,"biology.human-evolution-mosaic-trait-evidence","按化石部位和年代辨认人类演化的多条线索","有些化石骨骼和足迹可帮助分析直立行走，头骨提供脑部空间等线索，工具遗存可帮助理解生活行为。各线索出现和变化的时间不一定相同，要核对层位与上下文。"],
    [82,"biology.jishao-r357-bird-fossil","把孔子鸟化石的保存特征写成图注","阅读资料说明孔子鸟化石保留骨骼和羽毛印迹。羽毛印迹支持曾有羽毛的判断，不能由印迹单独还原鸣声。"],
    [83,"biology.jishao-r357-museum-evidence","在博物馆分辨古生物实物和复原展示","第三章从博物馆里的古生物化石引出生命历史的问题。化石标本保存了古代生物的部分信息。复原场景中还包含设计者依据资料补出的内容。"],
    [84,"biology.jishao-r357-trace-types","从痕迹化石中选择能回答问题的部分","本节从岩石上留下的动植物印痕讨论化石证据。足迹和叶片印痕保存的特征不同，选择化石时要先明确想比较什么。"],
    [85,"biology.match-footprints-and-leaf-impressions-to-the-traces-they-can-prove","按足迹与叶印分开判断痕迹化石能说明什么","第62页练习以恐龙足迹和叶的印迹为例，提示生活遗迹可形成化石，并比较化石证据与其他证据。"],
    [86,"biology.separate-fossil-impressions-from-inferred-features-in-a-reconstruction","区分化石图中的保存痕迹与复原图中推定的特征","化石材料保存的部分可以直接描述。复原图综合了标本、比较材料和绘图假设。要判断复原的是颜色、姿态还是形状，应分项查找对应证据。"],
    [87,"biology.suke-r354-different-evidence-different-claims","为古生物问题配上合适的化石证据","本页列举多类化石及研究生物演化的不同证据，图例展示保存下来的不同部分。不同化石能保留的信息各有侧重，应根据问题需要的形状、位置或距离来选择证据。"],
    [88,"biology.suke-r354-reconstruction-completeness","给复原模型中补出的部位加上说明","复原研究的介绍提示，化石可能保存不全，模型可以包含后来的推断。复原图应区分已有化石直接保存的部分与根据其他资料补出的部分，新证据也可能改变原来的推测。"],
    [89,"biology.suke-r356-wing-or-feather","给始祖鸟相似性判断配具体部位证据","始祖鸟资料从羽毛、前肢等特点讨论它与鸟类的相似之处。比较相似性时应写明哪个部位和哪类动物的何种特点相似。标本的展示位置不能代替结构依据。"],
    [90,"biology.distinguish-cell-count-from-whole-organism-count-in-algal-records","明确藻类资料里的数目指细胞还是完整个体","如题设分别标出个体外框和内部细胞，就可以区分一幅图中两类计数，比较时选同一种统计对象。"],
    [91,"biology.algae-photosynthetic-body-plan","用器官分化证据识别藻类的简单结构","课本中的常见藻类能利用光进行光合作用，有单细胞类型，也有多细胞类型。海带等虽有叶状、柄状或附着部分，不能仅凭形状把这些部分认成开花植物的根茎叶。"],
    [92,"biology.animal-tissue-by-primary-function","依据主要功能辨认典型动物组织","上皮组织常成层覆盖或衬里；结缔组织包含多种支持、连接和运输类型；肌肉组织以收缩为主要特点；神经组织参与接收、传递和处理信息。组织判断应结合细胞与功能。"],
    [93,"biology.north-r358-area-volume","用方块模型比较单位体积对应的外表面积","表格并列方块的表面积、体积及二者的比值。外表面积变大时，体积可能增加得更快。比较两者的比值要用面积除以体积。"],
    [94,"biology.r835.037","临时装片的重叠影像与气泡","两层材料重叠处常能看见交错的细胞边界，调焦时两层可能先后清晰。气泡常呈深色圆边、中央明亮，判断时还要和周围的细胞排列比较。"],
    [95,"biology.north-r358-drawing-scale","检查生物图放大后各部分的比例","绘图要求强调物像的位置与大小比例。把整个图形放大几倍时，对应局部长度也应按相同倍数放大。"],
    [96,"biology.north-r358-model-and-caption","核对活动图表中示意图与说明栏的分工","本页表格把设计说明和带标注的模式图并列。模式图能显示各部分位置，文字说明可交代理由。评价作品时两类信息都要看。"],
    [97,"biology.cell-basic-plan-comparison","按结构表比较典型动物和植物细胞","典型有核动物细胞和植物细胞都有细胞膜、细胞质和细胞核。多数常见观察材料里的植物细胞还可见细胞壁，有些组织见叶绿体，部分细胞有明显中央液泡。比较要限定样本类型。"],
    [98,"biology.pep7u-frog-ginkgo-units","区分外形差异和共同的细胞基础","单元开篇把镇海林蛙和银杏放在同一幅图里讨论。"],
    [99,"biology.pep7u-division-restraint-metaphor","读懂细胞分裂失去调控的比喻","科普短文用形象的比喻说明部分细胞的分裂失控。"],
    [100,"biology.north-r358-two-column-check","看两列记录确定哪种结构能区分动植物细胞","动物与植物细胞比较表分列部分结构的有无。比较典型动物与植物细胞时，细胞膜是共有结构，细胞壁可作区分线索。"],
    [101,"biology.suke-r354-models-not-scale-drawings","不把结构示意图上画出的长度当作实际尺寸","信息库把不同的分子示意并列在一起，图形用来说明结构特点。要从图上长度比较实际大小，需先核对比例，画得同样大也可能代表不同的实际大小。"],
    [102,"biology.bnu-seven-lower-folio-146","用已有成像记录核对模型表现","成像展示与评价表要求区分记录和效果判断。"],
    [103,"biology.north-r358-plant-summary","区分画出一例和归纳植物细胞共性","植物细胞活动的目标既有绘图，也有归纳共同结构。一幅图可以描述一个例子，要说几幅图共有某结构，应逐图核实。"],
    [104,"biology.microscope-light-and-focus-diagnosis","按视野明暗和边缘清晰度排查成像","光路被挡或物镜没有对准时，可能出现整体暗场。视野有光而细节模糊，先查焦面及制片。低倍定位时保持物镜和装片安全距离，接近高倍焦点用细准焦。"],
    [105,"biology.pep7u-group-individual-units","读图时分清肉眼看到的群体和其中的个体","图片旁的说明把个体的大小同群体的外观作了区分。"],
    [106,"biology.north-r358-cell-goals","把细胞章的辨认目标与比较目标分开","第二章开头将认识结构和比较动植物细胞列为学习任务。能为一种细胞标注名称，还需要另一种细胞的对应资料才能比较异同。第26页要求识别动植物细胞及其异同。比较时须让两张图按相同的结构名称对齐。"],
    [107,"biology.pep7u-muscle-heart-levels","关联心肌的结构层次与收缩功能","本页把心肌图同人体组织的功能问题放在一起。"],
    [108,"biology.bnu-seven-lower-folio-96","把神经细胞与脑这一器官分层","人脑相关资料介绍神经元与大脑皮层。"],
    [109,"biology.r835.011","绿色叶肉与非绿色表皮中的叶绿体","同一株植物不同部位的细胞结构可以有差别。绿色叶肉细胞通常有许多叶绿体，洋葱鳞片叶内表皮细胞通常看不到叶绿体。缺少叶绿体不能单独作为判断动物细胞的依据。"],
    [110,"biology.diagram-vs-field","确认结构示意图和单幅视野图分别回答什么问题","练习分别给出两类细胞的示意图和多个视野。"],
    [111,"biology.count-unique-algal-records-by-sample-id-across-image-views","用编号区分藻类照片视图数和记录的样本数","一份样本可以有不同视角或复拍照片。先读照片标签，按相同编号合并后再计样本数和水域分布。照片张数不等于样本数。典型绿色藻类能进行光合作用，没有真正的根、茎、叶分化，不能只凭水生环境归类。"],
    [112,"biology.chloroplast-evidence-by-plant-tissue","按植物取材部位判断能否看到叶绿体","叶绿体与光合作用有关，许多受光叶组织的细胞中能看到绿色颗粒。地下根组织和洋葱鳞片叶内表皮等材料通常不具备可见的叶绿体，不能由一个部位概括整株。"],
    [113,"biology.north-r358-shared-basis","给外形迥异的动植物找共同结构","第二单元导语对比微小生物和大树，提出细胞这一共同基础。小草和大树都由细胞构成，树高并不能说明每个细胞都更大。"],
    [114,"biology.identify-which-cell-traits-are-shared-at-the-right-level-of-a-diagram","在细胞图解中按层次核对共享结构","第89页思维训练将不同细胞类型排列在不同支路，再汇总各层次的共同点。"],
    [115,"biology.pep7u-schematic-ratio-label","区别放大照片与简化模式图提供的信息","同页并置带倍率的照片与用标线说明的模式图。"],
    [116,"biology.north-r358-one-cell-count","辨清单细胞生物的个体数和细胞数","本节用变形虫和草履虫介绍单细胞生物。每个草履虫个体就是一个细胞，细胞内的结构不另算个体。"],
    [117,"biology.bnu-seven-lower-folio-128","识别骨骼肌内不同组织的分工","骨骼肌资料说明一块肌肉中有血管和神经等结构。"],
    [118,"biology.picture-type-vs-object","区分模式图和图像资料所提供的信息","本页导语提醒阅读模式图、照片及文字三种材料。"],
    [119,"biology.draw-an-observed-cell-with-stippling-and-separate-unseen-model-features","按实际视野绘制细胞观察图并用点的疏密表示明暗","先轻画实际可辨的轮廓，再用细点疏密表示明暗，引线指到所标结构。模式图有助于解释所见，某一结构本次未能看清时，应另记为待核。"],
    [120,"biology.pep7u-shape-icon-count","区分形态模式图中的形状信息和数量信息","一组示意图用简化轮廓表示不同的基本形态。"],
    [121,"biology.north-r358-structure-level","按细胞、组织和器官给资料卡分类","第三章目标介绍从细胞到组织再到器官的层次。同一个器官中有多种组织，组织又由细胞组成。"],
    [122,"biology.north-r358-human-tissues","按功能核对人体组织图的标签","本页安排比较人体四种基本组织及其功能。肌肉组织能够收缩和舒张，上皮组织常覆盖体表或衬在器官内部。"],
    [123,"biology.pep7u-cell-history-witness","用植物和动物两方面的证据读细胞学说史","科学史资料介绍两位学者怎样从不同对象归纳共同规律。"],
    [124,"biology.north-r358-multiple-tissues","根据鸡翅配图中的不同标注判断组织组成","鸡翅图片分别标示脂肪、神经等部分。同一张动物结构图可有多种组织的标记，一条引线只说明它指的部分。"],
    [125,"biology.count-one-depicted-yeast-cell-separately-from-its-labelled-parts","将普通酵母概念图中的细胞数量与部件数量分开","只依据页首正文‘酵母菌是单细胞真菌’及其列出的细胞内部结构。题目不使用页内其他栏目。"],
    [126,"biology.excretion-versus-egestion-body-routes","按废物来源区分排泄和排遗","排泄涉及将代谢产生的废物或多余物质排出，包括呼出的二氧化碳、尿液中的尿素及汗液中的部分成分。未消化食物残渣由消化道排出常称排遗。"],
    [127,"biology.regulation-map","按结构和调节方式整理人体生命活动概念图","神经系统和内分泌腺是结构，神经调节和激素调节是调节方式，连线要交代对应关系。"],
    [128,"biology.bnu-seven-lower-folio-109","沿血液路线追踪激素信息","内分泌腺介绍用血液运输解释激素怎样到达作用部位。"],
    [129,"biology.bnu-seven-lower-folio-114","确认激素含量与作用描述的边界","小结材料同时说明激素含量与人体调节作用。"],
    [130,"biology.hormone-blood-route-versus-nerve","从信号载体与路径区分激素调节和神经调节","内分泌腺可把激素释放到血液，信号随血到达能响应的部位。神经调节经专门神经通路传递。两类调节常有时间尺度差异，也能在同一活动中配合。"],
    [131,"biology.urine-data-comparing-fluid-spots","比较血浆、原尿和尿液的组成线索","典型资料中，血浆含较多大分子蛋白，原尿中的大分子蛋白很少而可含葡萄糖，尿液在通常情况下不含可检出的葡萄糖。应将数据与流程配合，给出的课堂数据用于解释机制。"],
    [132,"biology.bnu-seven-lower-folio-78","在肾单位图中分清结构层级","肾单位模式图表示肾小球和肾小囊等结构的关系。"],
    [133,"biology.dialysis-membrane-model-vs-nephron","从示意图比较透析膜选择性和肾单位两个过程","血液透析简图展示血液和透析液被膜分隔，部分水和小溶质可跨界交换。肾单位还包括尿液形成过程中的滤过、肾小管重吸收等。模型比较关注分隔与跨界箭头，不能把装置解释成完整的肾。"],
    [134,"biology.glomerular-filtration-versus-reabsorption","用肾单位分区图辨认滤过与重吸收","肾小球附近血浆中的一部分水及小分子可滤入肾小囊，通常血细胞及大部分大分子蛋白留在血中。肾小管沿途将许多水和有用成分重吸收到血液，留下的液体随后形成尿液。"],
    [135,"biology.bnu-seven-lower-folio-84","区分汗液中的物质和排出结构","本页以皮肤腺体资料说明汗液的组成和去向。"],
    [136,"biology.bnu-seven-lower-folio-74","归纳人体排出的主要代谢产物","细胞代谢资料列举二氧化碳和尿素等物质。"],
    [137,"biology.r835.006","营养盐来源与水体耗氧","流域中进入水体的氮、磷增多，可能使藻类过度生长。大量藻类死亡后的分解会消耗氧气。减少流入的营养盐与清除已有藻体，作用在这条因果链的不同环节。"],
    [138,"biology.r835.030","由隐性后代判断亲本的基因组成","在一对等位基因完全显性的模型中，隐性后代的两个隐性基因分别来自双亲。若双亲都表现显性，又有隐性后代，双亲必定都是杂合子。少量后代全为显性则不能反推双亲为纯合子。"],
    [139,"biology.r835.022","ABO血型与红细胞表面标记","课堂模型只考虑红细胞表面的A、B两种标记。A型有A标记，B型有B标记，AB型两种都有，O型两种都没有。模型中没画其他标记，不表示其他标记都不存在。"],
    [140,"biology.r835.028","屈肘与伸肘的肌肉配合","简化的上臂模型中，主动屈肘主要靠肱二头肌收缩，主动伸肘主要靠肱三头肌收缩。骨骼肌收缩时能牵拉骨，反向转动需要另有牵拉力或外力。"],
    [141,"biology.r851.010","同一个肘角，动作方向可能不同","静止画面只记录某时刻的关节位置。要推断屈伸方向，还需先后画面或角度变化。"],
    [142,"biology.r835.027","看近与看远时晶状体的调节","眼睛从看远转到看近时，晶状体通常变得较凸，折光能力增强。重新看远时，晶状体变得较扁。正常调节时，物像仍落在视网膜上。"],
    [143,"biology.r835.034","光照改变时虹膜调节瞳孔","虹膜中肌肉的活动能改变瞳孔大小。光线增强时瞳孔通常缩小，减少进光量。晶状体主要调节成像，瞳孔缩小也有调节限度。"],
    [144,"biology.r851.015","分开调节孔径和会聚位置","薄透镜示意中，平行光经过透镜后的会聚位置由焦距决定。固定焦距时缩小孔径可以缩小离焦光斑，焦点位置不随之移动。"],
    [145,"biology.r835.003","鱼的生境需求与观察偏差","鱼用鳃从水中获取氧气。有的鱼还需要躲藏空间。观察窗前可见的鱼数会受遮蔽物和人的活动影响，看到的数量少不一定表示鱼的总数少。"],
    [146,"biology.r835.008","发芽率与种子活力的判断","同一批种子在不同环境中的发芽率可能不同。未萌发的种子还可能处于休眠状态。要判断两批种子的发芽表现是否有差别，应在相同适宜条件下用同一判据和期限比较。"],
    [147,"biology.r851.005","吸水膨胀与胚根突破种皮的证据不同","种子吸水会膨胀。记录时可预先约定以胚根突破种皮作为萌发判据，避免把每粒膨胀的种子都算入。"],
    [148,"biology.r835.025","肺泡的交换面积与扩散距离","肺泡数目多，总表面积大，周围有丰富的毛细血管。肺泡壁和毛细血管壁都很薄，气体在肺泡与血液之间扩散的距离很短。正常气体交换时，氧气从肺泡扩散到血液，二氧化碳从血液扩散到肺泡。"],
    [149,"biology.r835.031","食物链中的生物放大","某些难分解、难排出的污染物会随取食传递，在较高营养级生物体内的浓度可能更高，这种现象称为生物放大。比较时要统一浓度单位，不能把浓度与总量混为一谈。"],
    [150,"biology.r851.008","用新生和离开的细胞同时解释总数","一轮观察中，细胞总数的改变等于新增加的细胞数减去减少的细胞数。一个细胞分成两个，总数净增一个。"],
    [151,"biology.r835.007","光合固碳量与净增汇量","植物通过光合作用吸收二氧化碳、固定碳并释放氧气。在只计光合吸收和呼吸释放的模型中，二者的差是净吸收量。与原来相比增加的净吸收量才是这部分新增的碳汇。"],
    [152,"biology.r835.017","光合作用、呼吸作用与有机物净积累","同一时段内，若只考虑光合作用制造和呼吸作用消耗的有机物，二者之差就是净积累量。白天制造的有机物，还会在夜间被呼吸作用消耗一部分。"],
    [153,"biology.r835.020","鱼鳃两侧的气体变化","水从鱼口流入，经过鳃丝，最后从鳃盖后缘流出。水中的氧进入鳃丝的毛细血管，血液中的二氧化碳进入水。比较进出鳃的水和血液，两者含氧量的变化方向相反。"],
    [154,"biology.r851.002","把两处交换画成一条氧气路径","从肺泡到组织细胞，氧先进入血液，再由血液进入组织。血液是两处交换之间的运输环节。"],
    [155,"biology.r835.004","动脉压曲线的峰值与谷值","同一心动周期内，动脉压曲线的最高值对应收缩压，最低值对应舒张压。两者之差称为脉压。只保留其中一个值，就无法还原这个周期的压力变化幅度。"],
    [156,"biology.r851.013","在翻转后的分支图里找同一共同祖先","分支可以绕着节点转动，末端上下次序会改变。两条支系向过去回溯，首先相交的节点表示最近共同祖先。"],
    [157,"biology.r835.005","钙和铁的作用与标签含量","钙是骨和牙齿的重要组成元素，铁是血红蛋白的组成元素。比较两份食物提供的同一种元素的量，要同时看每百克含量和每份质量。"],
    [158,"biology.r851.018","比较实际份量时标签排序可能反转","每百克含量表示相同质量下的比较结果。实际获得的量还取决于份量，两种排序可能不同。"],
    [159,"biology.r835.013","菜豆和玉米储存养分的部位","菜豆种子主要在两片子叶中储存养分。玉米种子只有一片子叶，养分主要储存在胚乳中。子叶属于胚，胚乳是胚以外的结构。"],
    [160,"biology.r851.004","用一个果实里的种子数追溯胚珠","通常一枚胚珠发育成一粒种子。同一子房内可以有多个胚珠，其中部分可能未发育成成熟种子。"],
    [161,"biology.r851.009","从局部样本推断能看到的最高层次","只拍到一层形态相似、承担相近功能的细胞时，可以描述组织。若要论证器官的组成，还要观察多种组织怎样结合。"],
    [162,"biology.r851.006","用接收部位判断糖的运输方向","成熟叶输出的糖可以运往根，也可以运往顶端生长的芽。判断方向要先确定制造部位和消耗或储存部位。"],
    [163,"biology.r851.007","区分随水运输与随水蒸气离开","水携带溶解的无机盐经导管到达叶片。蒸腾时水以水蒸气形式散失，溶解的无机盐通常留在植物体内。"],
    [164,"biology.r835.024","动脉与静脉的管壁和管腔","在同一部位比较口径相近的动脉和静脉，动脉壁通常较厚、弹性较大，静脉壁较薄、管腔相对较大。血流相对心脏的方向能进一步确认血管类别。"],
    [165,"biology.transpiration-flux","区分植物蒸腾和土壤蒸发","根毛增大吸水面积，水和无机盐主要沿导管向上运输。水从气孔散失形成蒸腾拉力，筛管主要运输有机物。"],
    [166,"biology.vegetative-origin-root-stem-leaf","按新株发生部位判断营养繁殖的来源","营养繁殖可由亲本的营养器官产生新植株。辨认时看最早出现的新根和芽与原器官如何相连。块茎上的芽、匍匐茎节点或某些叶缘都可作为例证。"],
    [167,"biology.vegetative-origin-organs","按幼株与原植株的连接部位区分来源","草莓、落地生根等示意图展示新植株可以来自根、茎或叶。图中的关键是新植株最初连着什么器官。"],
    [168,"biology.jishao-r357-new-individual","从繁殖事例中找新个体出现的证据","第一章章首页以个体寿命和繁殖后代的关系提出问题。繁殖延续的是后代。原个体变大并不表示已有后代产生。"],
    [169,"biology.jishao-r357-nickname-and-leaf","从落地生根的别称中分出想象和实物特征","拓展阅读先讲神话中的凤凰，再描述落地生根叶缘的小芽。落地生根叶缘可以出现新的小植株。“不死鸟”是借名，不能据此断定这种植物没有寿命。"],
    [170,"biology.leaf-bud-maps-to-shoot","把叶芽内部结构与新枝的组成对应","叶芽内有能够持续分裂的组织，并已有幼叶或叶原基与芽轴等结构。发育时芽轴伸长形成枝条的轴，幼叶发育为叶，芽内组织不断提供新细胞。"],
    [171,"biology.identify-terminal-and-lateral-buds-by-position-on-the-same-shoot","按芽在同一枝条上的着生位置区分顶芽和侧芽","判断时先确定正在观察哪一条枝。顶芽生在这条枝的顶端，侧芽生在它侧面的叶腋处。枝条倾斜或照片旋转后，芽在枝上的着生位置仍然相同。"],
    [172,"biology.jishao-eight-upper-branch-record","把树冠照片中的可见分枝和生长解释分开","看树木画面时先写观察到的轮廓和分枝，再区分可能的解释。 两组各有三条侧枝，共六条。照片没有记录发生时间。"],
    [173,"biology.jishao-eight-upper-bud-and-shoot","沿着叶芽发育方向分清幼叶和芽轴的去向","按课文中的发育对应关系区分芽中的幼叶、芽轴及芽原基。 芽轴发育成茎，幼叶发育成叶，两条线的起点不同。"]
  ];
  for(const [index,id,title,note] of lessons){
    const [key,init]=selectors[index], [prompt,controls,scene]=init(index);
    lab(id,title,'bio-884-'+key+'-'+id.slice(8),'图解模型。'+prompt,controls,'核对观察依据',(values,show)=>{
      const [art,caption,proof='']=scene(...values.map(v=>f(v,7)));
      return [art,caption,proof+note];
    });
  }
  return labs;
})();
