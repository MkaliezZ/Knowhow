// Self-contained illustrated models. Numerical examples are independent of the
// exercise records. Rendering, feedback and reset do not read learner answers.
const cellPlusLabs={};
(()=>{
  const {range:R,choose:C,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,ivory,paper,
    rect:b,dot:d,line:l,path:p,txt:t,place:at,repeat:r,pill,tap,drag,grip,chip,tree,person,outside,card}=projectLabKit();
  const deep='#102e3a',green='#306d40',lime='#87bc58',pale='#e3f1bc',wine='#964569',pink='#e5acac',plum='#72539d',lilac='#d1bddf',sand='#efd9ab',tan='#b68948',peach='#f7ddc1',steel='#6597ac';
  const E=(x,y,rx,ry,c,s='none',w=1)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+c+'" stroke="'+s+'" stroke-width="'+w+'"/>';
  const g=(art,attrs)=>'<g '+attrs+'>'+art+'</g>';
  const fade=(art,o)=>g(art,'opacity="'+o+'"');
  const text=(x,y,s,c=ink,size=16)=>t(x,y,s,c,size);
  const pathLine=(pts,c=jade,w=2)=>p('M'+pts.map(q=>q.join(' ')).join('L'),'none',c,w);
  const arrow=(x,y,u,v,c=ink,w=2.4)=>l(x,y,u,v,c,w)+at(u,v,p('M0 0L-10 -5L-10 5Z',c),1,Math.atan2(v-y,u-x)*180/Math.PI);
  const badge=(x,y,w,s,c=ink,fg=paper)=>b(x-w/2,y-15,w,30,c,10)+text(x,y+5,s,fg,15);
  const pin=(i,val,x,y,s,active=false)=>tap(i,val,at(x,y,d(0,0,22,'transparent')+d(0,0,12,active?gold:ivory,ink,1.6)+text(0,5,s,ink,14)));
  const reticle=(x,y,rad=14)=>d(x,y,rad+1,'none',paper,4)+d(x,y,rad,'none',coral,2.4)+r(4,i=>at(x,y,l(rad-4,0,rad+5,0,coral,2.2),1,i*90));
  const axis=(x,y,w,ctrl,val,min,max)=>l(x,y,x+w,y,'#b5cfcb',5)+l(x,y,x+w*(val-min)/(max-min),y,jade,5)+grip(x+w*(val-min)/(max-min),y,ctrl,w/(max-min));
  const round=n=>+n.toFixed(2), el=(tag,name='',s='')=>{const o=document.createElement(tag);o.className=name;o.textContent=s;return o};
  const btn=(name,title,handler)=>{const o=el('button',name,title);o.type='button';o.onclick=handler;return o};
  const frame=(w,h,x=10,y=10)=>b(x,y+2,w,h,'#cadeda',12)+b(x,y,w,h,paper,12,'#c5dad9',1);
  let serial=0;
  function paints(uid){
    const ids={},defs=[];
    const gradient=(key,a,z)=>{const id=uid+key;ids[key]='url(#'+id+')';defs.push('<radialGradient id="'+id+'" cx="36%" cy="29%" r="70%"><stop stop-color="'+a+'"/><stop offset="1" stop-color="'+z+'"/></radialGradient>')};
    gradient('nut','#f2dceb','#8d67b7');gradient('cyt','#fff1cb','#f2c493');gradient('leaf','#daf594','#3e9450');
    gradient('water','#f4ffff','#9cdfe7');gradient('skin','#ffefe0','#e19f92');gradient('glass','#ffffef','#c9e4dd');
    gradient('ruby','#eaaba6','#b3363c');gradient('plast','#ffe29d','#de774e');
    const crop=(name,shape,body)=>'<defs><clipPath id="'+uid+name+'">'+shape+'</clipPath></defs>'+g(body,'clip-path="url(#'+uid+name+')"');
    return {...ids,crop,defs:'<defs>'+defs.join('')+'</defs>'};
  }
  function lesson(id,model,title,prompt,scenario,...args){
    if(cellPlusLabs[id])throw Error('Duplicate cell lesson '+id);
    const {controls,view,limit}=scenario(...args);
    cellPlusLabs[id]={title,model:'cellplus-'+model,run(root,result){
      const panel=el('div','cell-plus'),figure=el('div','cp-figure'),screen=el('div','cp-screen'),caption=el('div','cp-band'),tools=el('div','cp-controls');
      const values=controls.map(s=>s.start),sync=[],colors=paints('cpx'+(++serial)+'-');
      let verified=false,handle=null;
      const verify=btn('cp-verify','对照原理',()=>{verified=!verified;render()});
      screen.setAttribute('aria-hidden','true');figure.append(screen,caption);
      panel.append(el('p','cp-prompt',prompt),figure,tools,verify,el('p','cp-note',limit));root.append(panel);
      result.setAttribute('aria-live','polite');
      function render(){
        const [art,readout,observation,explanation]=view(values,colors,verified);
        screen.innerHTML='<svg viewBox="0 0 420 286" focusable="false">'+colors.defs+art+'</svg>';
        caption.textContent=readout;result.textContent=verified?explanation:observation;
        verify.setAttribute('aria-expanded',String(verified));verify.textContent=verified?'返回观察记录':'对照原理';
        sync.forEach(f=>f());
      }
      function set(i,n){
        if(values[i]===n)return;
        values[i]=n;verified=false;render();
      }
      controls.forEach((spec,i)=>{
        const row=el(spec.labels?'div':'label','cp-row');row.append(el('strong','',spec.name));
        if(spec.labels){
          const choices=el('div','cp-group');choices.setAttribute('role','group');choices.setAttribute('aria-label',spec.name);
          spec.labels.forEach((label,j)=>{const option=btn('',label,()=>set(i,j));choices.append(option);sync.push(()=>option.setAttribute('aria-pressed',String(values[i]===j)))});
          row.append(choices);
        }else{
          const input=el('input'),out=el('span','cp-reading');
          input.type='range';input.min=spec.min;input.max=spec.max;input.step=spec.step;input.setAttribute('aria-label',spec.name);
          input.oninput=()=>set(i,input.valueAsNumber);
          sync.push(()=>{input.value=values[i];out.textContent=values[i]+(spec.unit?' '+spec.unit:'');input.setAttribute('aria-valuetext',out.textContent)});
          row.append(input,out);
        }
        tools.append(row);
      });
      screen.addEventListener('click',e=>{const o=e.target.closest('[data-tap]');if(o)set(+o.dataset.tap,+o.dataset.value)});
      screen.addEventListener('pointerdown',e=>{
        const o=e.target.closest('[data-control]');if(!o||handle||e.button!==0)return;
        const i=+o.dataset.control,key=o.hasAttribute('data-vertical')?'clientY':'clientX';
        handle={id:e.pointerId,i,key,base:values[i],unit:+o.dataset.unit,at:e[key]};screen.setPointerCapture(e.pointerId);e.preventDefault();
      });
      screen.addEventListener('pointermove',e=>{
        if(!handle||handle.id!==e.pointerId)return;
        const {key,i,base,at,unit}=handle,{min,max,step}=controls[i],v=base+(e[key]-at)*420/screen.getBoundingClientRect().width/unit;
        set(i,Math.max(min,Math.min(max,min+Math.round((v-min)/step)*step)));
      });
      for(const type of ['pointerup','pointercancel','lostpointercapture'])screen.addEventListener(type,e=>{if(handle?.id===e.pointerId)handle=null});
      render();
    }};
  }

  // Miniature cutaways are hand-drawn, not microscope photographs.
  const granules=(x,y,w,h,n,c)=>r(n,i=>d(x+(i*31%97)*w/97,y+(i*59%83)*h/83,.55+i%3*.35,c));
  const nuclear=(x,y,u,s=1)=>at(x,y,
    d(0,0,26,u.nut,plum,2.2)+d(0,0,22,'none','#eddbfa',1.6)+
    r(11,j=>at(0,0,d(0,-24,1.6,plum),1,j*360/11))+
    p('M-18 2Q-20 -11 -7 -6T6 -11Q19 -11 18 -4T13 10Q2 18 -2 12T-15 10','none','#755199',1.5)+
    d(-7,-1,8,'#6e488a')+d(-9,-3,3,'#9d79b9')+granules(-14,-14,29,28,14,'#70458075'),s);
  const chloroplast=(x,y,u,s=1,angle=0)=>at(x,y,
    E(0,0,24,13,u.leaf,green,1.6)+E(0,0,21,10,'none','#d8f0a4',1)+
    p('M-15 -2Q-6 -7 0 -1T14 0M-12 4Q1 1 8 5','none',jade,1)+
    r(3,i=>r(3,h=>b(-15+i*11,-5+h*3+(i%2)*2,8,2.1,green,1)))+E(-10,-7,7,2,'#ffffff59'),s,angle);
  const mitochondrion=(x,y,u,s=1,angle=0)=>at(x,y,
    p('M-23 3C-26 -12 -5 -16 9 -10Q29 -3 21 7Q18 14 2 10Q-20 17 -23 3Z',u.plast,coral,1.7)+
    p('M-19 3Q-15 -8 -10 -6L-9 3Q-6 8 -5 -2T1 -6L3 3Q5 9 8 2L9 -5Q17 -3 17 5','none','#aa4326',1.8)+
    p('M-15 8Q-3 5 3 8','none','#ffebae',1),s,angle);
  const vacuole=(x,y,u,s=1,pigment=false)=>at(x,y,
    p('M-70 -29Q-63 -54 -21 -45Q21 -54 58 -49Q85 -48 80 -9L77 28Q68 54 32 46L-14 47Q-46 43 -59 31Q-77 14 -70 -29Z',pigment?'#c486b9':u.water,pigment?wine:'#529ca6',2)+
    p('M-57 -27Q-45 -40 -21 -35','none','#ffffff9c',5)+E(43,23,19,9,'#ffffff3d')+
    (pigment?granules(-50,-32,113,60,45,'#983b7166'):''),s);
  const plant=(x,y,u,s=1,mode=0,depth=2)=>{
    const live=depth>1;
    return at(x,y,
      b(-121,-84,242,168,'#a1bf70',23,green,2)+b(-116,-79,232,158,'#d8ebae',18,'#eaf5da',2)+
      (depth?b(-109,-72,218,144,u.cyt,16,jade,2):'')+
      (live?granules(-96,-60,191,123,113,'#976b395c')+
      vacuole(1,0,u,1,mode===2)+nuclear(-75,16,u,.86)+
      mitochondrion(25,-58,u,.55,2)+mitochondrion(91,31,u,.56,103)+mitochondrion(-56,53,u,.54,22)+
      (mode===0?[[78,-58,0],[91,-25,85],[-87,-38,66],[-54,-57,-4],[-12,-57,0],[47,58,174],[1,58,4],[82,57,-20]].map(([a,q,z])=>chloroplast(a,q,u,.65,z)).join(''):''):'')+
      p('M-109 -51Q-109 -70 -94 -72H-15','none','#ffffffa0',2.5),s);
  };
  const animalOutline='M-108 -21 Q-95 -70 -39 -65 Q7 -84 56 -57Q112 -48 112 -3Q118 42 67 59Q28 86 -6 68Q-56 82 -87 42 Q-119 21 -108 -21Z';
  const animal=(x,y,u,s=1,depth=2)=>at(x,y,p(animalOutline,depth?u.skin:'#f3d9c3',wine,2)+
    p('M-95 -24Q-80 -56 -43 -55T2 -60','none','#fff7e599',5)+
    (depth>1?granules(-80,-44,161,90,120,'#884f4552')+nuclear(-23,4,u,1.43)+
      [[54,-32,10],[14,-49,7],[71,15,98],[-76,11,-82],[38,49,-19],[-53,-31,14]].map(([a,q,z])=>mitochondrion(a,q,u,.74,z)).join('')+
      r(3,j=>p('M-57 '+(31+j*6)+'Q-20 '+(58+j*5)+' 10 '+(32+j*6),'none','#995578',2.4))+
      r(3,j=>p('M16 '+(-26+j*7)+'Q40 '+(-15+j*7)+' 36 '+(20+j*7),'none',plum,2)):'') ,s);
  const turn=(art,x,y,flip)=>flip?at(x*2,0,g(art,'transform="scale(-1 1)"')):art;
  const corner=(x,y,n,s,c=jade)=>at(x,y,d(0,0,12,c)+text(0,5,n,paper,14)+t(21,5,s,ink,16,'start'));
  const feature=['细胞核','细胞膜','细胞壁','液泡','叶绿体','线粒体','细胞质'];
  function cutaway(initial,type=0,showLayer=2){
    const names=['叶肉','鳞片叶内表皮','有色果肉','动物细胞'];
    return {controls:[C('切换对象',names,type),C('定位结构',feature,initial),C('图层',['外缘','基质','内部结构'],showLayer)],
      limit:'概念剖面选取含核细胞的典型例子。颜色、结构数量与相对大小经过简化，质膜的厚度特意放大。',
      view([k,n,depth],u){
        const veg=k!==3,coords=veg?[[-75,16],[109,-11],[-118,-15],[10,-6],[78,-58],[25,-58],[-95,-14]]:[[-23,4],[110,-11],null,null,null,[54,-32],[48,12]],
          present=coords[n]&&(n!==4||k===0),visible=present&&(depth===2||n===2||n===1&&(!veg||depth>=1)||n===6&&depth>=1),
          art=veg?plant(139,135,u,.96,k,depth):animal(139,135,u,.96,depth);
        const mini=[nuclear(0,0,u,1.72),
          b(-48,-44,96,88,u.cyt,6)+b(-45,-7,90,51,sky,2)+l(-46,-9,46,-9,jade,4)+r(10,j=>d(-42+j*9,-9,3,teal)),
          b(-48,-43,96,86,'#d2e4a7',7)+r(11,i=>l(-42,-37+i*7,41,-33+i*7,i%2?lime:green,1.4)),
          vacuole(0,0,u,.61,k===2),chloroplast(0,0,u,1.96,-31),mitochondrion(0,0,u,2,-29),
          d(0,0,42,u.cyt)+granules(-28,-26,57,47,58,'#a1634c9e')+mitochondrion(9,13,u,.72,24)];
        const desc=['保存主要遗传信息','选择性控制物质进出','支持并保护细胞','内含细胞液','捕获光能参与光合作用','参与呼吸作用','生命活动的重要场所'];
        let surface=frame(400,266)+badge(139,35,veg&&k===1?168:120,names[k],jade)+art;
        if(visible){
          const [a,q]=coords[n],x=139+a*.96,y=135+q*.96;
          surface+=l(x,y,291,105,paper,5)+l(x,y,291,105,ink,1.5,'3 3')+reticle(x,y,n===0||n===3?22:13);
        }
        surface+=d(339,105,58,'#eef5f5','#aacdc3',2)+
          (visible?at(339,105,mini[n]):text(339,110,present?'图层未开':'本例未画',blue,16))+
          text(338,192,feature[n],ink,18)+
          badge(207,247,340,visible?desc[n]:present?'打开「内部结构」层继续定位':'换个对象，核对是否能用此结构区分',visible?ink:blue);
        coords.forEach((z,i)=>{
          if(z&&(i!==4||k===0)&&(i===2||depth===2||i===1&&(!veg||depth>0)))surface+=tap(1,i,d(139+z[0]*.96,135+z[1]*.96,i===0||i===3?26:14,'transparent'));
        });
        return [surface,names[k]+' · '+feature[n]+' · '+(visible?'定位成功':present?'被图层遮住':'本例未表示'),
          visible?'放大窗显示'+feature[n]+'。'+desc[n]+'。试着换一个部位，核对相同结构的位置。':present?'结构被简图层遮住。打开内部结构，比较显现前后的差异。':'这张'+names[k]+'示意图中没有画出'+feature[n]+'。比较不同对象后再判断。',
          ['细胞核中有染色体，携带遗传信息。不同体细胞常有相同的核遗传信息，所表达的部分可不同。','植物细胞膜在细胞壁内侧，动物细胞外缘由细胞膜界定。膜对物质进出有选择性。','植物细胞壁位于细胞膜外。外形近似方形不是判断是否有细胞壁的充分证据。','液泡是结构，细胞液是其中的液体。许多紫色果实的色素溶在细胞液中，并非所有植物细胞的液泡都有颜色。','绿色叶肉细胞常含较多叶绿体。鳞片叶内表皮等非绿色部位通常看不到叶绿体，不能据此把它判为动物细胞。','动植物的典型活细胞都有线粒体。绿色细胞有叶绿体，也需要通过呼吸作用获得可利用的能量。','细胞质位于细胞膜之内、细胞核之外，包含多种细胞器。不能把所有内部结构都叫作细胞核。'][n]];
      }};
  }
  lesson("biology.cell-nucleus-function",'nucleus','同株植物的细胞核','先在叶肉中找到细胞核，再换到非绿色表皮。结构与任务发生改变时，细胞核的位置和作用怎样区分？',cutaway,0);
  lesson("biology.north-r358-inside-vacuole",'pigment','紫色来自哪一层','打开有色果肉的内部图层。对照液泡和细胞质，把色素所在的液体与容纳它的结构分开。',cutaway,3,2,1);
  lesson("biology.plant-vacuole-cell-sap",'sap','把细胞液放回液泡','在非绿色表皮和有色果肉之间切换。如果都是液泡，放大窗中的颜色是否也必须相同？',cutaway,3,1);
  lesson("biology.north-r358-wall-and-membrane",'membrane','在两道边界中找到膜','先保留外缘，再打开基质。定位内侧的细线，比较切换到动物细胞后哪一层消失。',cutaway,1,0,0);
  lesson("biology.plant-cell-wall-mechanical-role",'wall','支撑结构在细胞的哪一侧','点植物细胞的外缘，比较厚壁和相邻细线的相对位置。核对哪一层承担支撑作用。',cutaway,2,1);
  lesson("biology.cell-model-structure-position-check",'placement','检查细胞模型的部件位置','从外缘逐层打开模型。先说出膜、壁、核的相对位置，再看标记和放大图。',cutaway,0,0,0);
  lesson("biology.north-r358-model-legend",'legend','按轮廓核对局部图例','点击图中的绿色和橙色小体，再查看各自内部纹理。试用位置和结构为图例配名。',cutaway,4);
  lesson("biology.pep7u-cell-model-omission",'omissions','模型里没有画出的部分','依次切换外缘、基质、内部结构。目标结构在哪一层出现？模型里看不见能否证明没有？',cutaway,5,3,0);
  lesson("biology.north-r358-nucleus-and-whole",'control','细胞核的“控制中心”含义','定位细胞核，再切到线粒体。比较两者的结构和主要任务，找出遗传信息与能量转换各自的位置。',cutaway,0,3);
  lesson("biology.north-r358-edge-and-inside",'animal-edge','用外缘圈定一个上皮细胞','从动物细胞的边界逐层打开，沿着细胞膜找内部的核和细胞质。引线是否都落入同一个细胞？',cutaway,1,3,0);

  const sites=['绿色叶肉','非绿色表皮','有色果肉','动物上皮'];
  function compareCells(left,right,focus){
    return {controls:[C('甲',sites,left),C('乙',sites,right),C('比较',feature,focus),C('辅助线',['显示','隐藏'])],
      limit:'比较的是两张典型结构图。是否画出某结构不能替代对全部细胞的普遍判断。',
      view([a,q,n,h],u){
        const yes=k=>k===3?[0,1,5,6].includes(n):n!==4||k===0;
        const draw=(k,i)=>at(107+i*206,120,frame(195,216,-97,-108)+badge(0,-84,163,(i?'乙 ':'甲 ')+sites[k],i?blue:jade)+
          (k===3?animal(0,-5,u,.74):plant(0,-5,u,.74,k))+
          (yes(k)&&!h?reticle(...(k===3?[[-17,-2],[81,-13],[],[],[],[40,-28],[30,7]]:[[-56,7],[80,-14],[-86,-16],[12,0],[57,-48],[18,-48],[-67,-15]])[n],11):'')+
          text(0,83,h?'先自行定位':yes(k)?'已画出':'未画出',yes(k)?jade:ochre,16));
        const count=+yes(a)+yes(q);
        return [draw(a,0)+draw(q,1)+text(210,259,'观察  ·  '+feature[n],ink,18),
          h?'请看两幅图，找到相同和不同的局部。':feature[n]+' · '+['两图均未表示','只在其中一幅表示','两幅都表示'][count],
          '甲为'+sites[a]+'，乙为'+sites[q]+'。先固定同一个结构作比较，切勿同时改变两个判据。',
          feature[n]+'在这两幅图中'+['均未表示。','仅出现在'+(yes(a)?'甲。':'乙。'),'均有表示。'][count]+(n===4?'非绿色植物细胞不一定有叶绿体。':n===2?'植物的细胞壁在膜外，典型动物细胞没有细胞壁。':'这些例子中膜、核、质与线粒体可以作为共同点。有无叶绿体还受取材部位影响。')];
      }};
  }
  lesson("biology.cell-basic-plan-comparison",'cell-pair','并排比较两种典型细胞','把两张结构图的放大程度保持一致，先查共同的膜与核，再看液泡、叶绿体和细胞壁。',compareCells,0,3,0);
  lesson("biology.chloroplast-evidence-by-plant-tissue",'sample-site','同一植株换一个部位','选中叶绿体后只更换乙图。非绿色表皮与绿色叶肉能否共用同一份结构清单？',compareCells,0,1,4);
  lesson("biology.north-r358-plant-summary",'exception','用第二幅图检验概括','甲图给出一种植物细胞。先设想所有植物细胞都像它，再从乙图寻找反例。',compareCells,0,2,4);
  lesson("biology.north-r358-shared-basis",'shared','从不同外形中提取共同点','暂时隐藏辅助线。对照植物和动物的边界，分别找出膜、核和细胞质。',compareCells,1,3,1);
  lesson("biology.north-r358-two-column-check",'diagnostic','哪项结构能区分这两个对象','改变比较的结构，检查哪一行只在甲图出现。把乙改成另一种植物细胞后再试。',compareCells,2,3,2);
  lesson("biology.r835.011",'non-green','把缺少绿色颗粒和细胞身份分开','对照绿色叶肉和非绿色表皮。两者都能看见细胞壁时，绿色小体会同时出现吗？',compareCells,0,1,4);
  lesson("biology.identify-which-cell-traits-are-shared-at-the-right-level-of-a-diagram",'shared-vs-level','把同一层级的结构放在一起','在甲、乙图各找一个细胞核和一条膜。为什么不能拿整个细胞和另一个细胞的核作同级比较？',compareCells,3,0,0);
  lesson("biology.north-r358-cell-goals",'locate-vs-compare','辨认一个部位，再沿两图比较','先在甲图辨认结构。保持选中的结构不变，切换乙图，尝试陈述一项同级异同。',compareCells,0,2,3);

  function routeEnergy(start,step){
    const names=['光合作用','有氧呼吸','遗传信息'];
    return {controls:[C('追踪路线',names,start),R('跟踪位置',1,3,step),C('光照记录',['有光','无光'])],
      limit:'示意图略去连续反应和多种中间过程，只比较主要功能。箭头不是物质转化成能量的意思。',
      view([k,n,h],u){
        const cards=[['光能','叶绿体','有机物中的化学能'],['有机物中的化学能','线粒体','供生命活动利用'],['遗传信息','细胞核','影响结构与功能']][k],blocked=k===0&&h;
        return [frame(400,266)+r(3,j=>tap(0,j,at(82+j*127,80,b(-57,-55,114,111,k===j?mint:sky,13)+
          (j===0?chloroplast(0,-12,u,1.9,-19):j===1?mitochondrion(0,-12,u,1.9,28):nuclear(0,-12,u,1.28))+
          text(0,40,['叶绿体','线粒体','细胞核'][j]))))+
          pathLine([[210,158],[82+127*k,139]],teal)+
          badge(210,171,313,blocked&&n>1?'光照条件不满足':cards[n-1],blocked?ochre:ink)+
          l(63,218,357,218,teal,3)+r(3,j=>tap(1,j+1,d(63+147*j,218,10,n===j+1?gold:paper,ink,1.5)+text(63+147*j,254,['来源','主要部位','去向'][j])))+
          grip(63+147*(n-1),218,1,147),
          names[k]+' · '+(blocked?'无光时不能持续进行光合作用':cards.join(' → ')),
          k===2?'这一行追踪的是信息，不是能量。':k===1?'无论是否有光，活细胞都可能进行呼吸作用。':'叶绿体能利用光能，制造有机物时储存化学能。',
          k===0?'光能转化为储存在有机物中的化学能。叶绿体不能凭空创造物质或能量。':k===1?'线粒体是有氧呼吸的主要场所之一。呼吸释放的能量一部分供生命活动利用，一部分以热等形式散失。':'细胞核保存主要遗传信息。功能分工的比喻只说明角色关系，不表示细胞内存在独立的指挥者。'];
      }};
  }
  lesson("biology.chloroplast-mitochondrion-energy-roles",'energy-flow','追踪两条能量路线','点开两个细胞器，按来源、部位和去向逐段对照。无光记录下，哪条能量路线仍可能存在？',routeEnergy,0,1);
  lesson("biology.north-r358-energy-maps",'organelles','为转换示意图补标题','把游标放在路线终点，再切换叶绿体和线粒体。比较“储存”和“释放”对应的变化。',routeEnergy,1,3);
  lesson("biology.pep7u-cell-duty-connectors",'information','遗传信息和能量分两栏','先追踪细胞核的作用，再看线粒体。把“信息影响功能”和“有机物释放能量”分别放入对应路线。',routeEnergy,2,2);
  lesson("biology.factory-analogy-limit",'cooperation','协作不等于功能相同','分别经过三个部位，检查哪些在说明能量转换，哪些在说明遗传信息。',routeEnergy,2,1);
  lesson("biology.pep7u-matter-energy-columns",'matter-energy','物质去向和能量去向','选择有氧呼吸，检查起点和终点。沿另一条路线返回，说明有机物中化学能的来源。',routeEnergy,1,1);


  // Rotation projects the same 3D locations; depth is sorted before painting.
  function rotateCell(start){
    return {controls:[R('旋转',0,360,start,'°',10),C('表面',['半透明','只看内部','前半剖开']),C('追踪',['核','线粒体','小泡'])],
      limit:'这是一个球形空间关系模型。结构的数量与大小经过放大。剖面只省略前半空间的模型点。',
      view([angle,cut,k],u){
        const a=angle*Math.PI/180,objects=[[0,-33,7,-35],[1,16,1,65],[1,-63,-42,7],[1,27,45,-31],[2,18,-33,-42],[2,64,20,3],[2,-14,43,54]];
        const points=objects.map(([z,x,y,h],i)=>({z,i,x:x*Math.cos(a)+h*Math.sin(a),y,depth:h*Math.cos(a)-x*Math.sin(a)})).sort((a,b)=>a.depth-b.depth);
        const object=points.find(v=>v.i===[0,1,4][k]),vis=cut!==2||object.depth<.001;
        const paint=v=>at(141+v.x,135+v.y,[nuclear(0,0,u,1.48),mitochondrion(0,0,u,1.2,34),d(0,0,19,u.water,blue,1.8)][v.z],1+v.depth/600);
        return [frame(400,266)+d(141,135,111,u.cyt,wine,2)+E(141,135,111,20,'none','#c28774',1)+
          points.filter(v=>cut!==2||v.depth<.001).map(v=>fade(paint(v),v.depth<0?.8:1)).join('')+
          (cut===0?d(141,135,109,'#fcf2d653')+p('M53 95Q71 49 118 44','none','#fff9e3b0',9):'')+
          (vis?reticle(141+object.x,135+object.y,k===0?38:22):'')+
          text(333,53,'俯视定位',ink,16)+d(334,126,58,sky,jade,1.5)+l(277,126,391,126,teal,1.5,'4 4')+
          points.map(v=>d(334+v.x*.56,126+v.depth*.56,v.i===object.i?8:4,[plum,orange,blue][v.z],v.i===object.i?ink:paper)).join('')+
          arrow(334,221,334,191)+text(334,241,'视线',ink,15)+axis(51,259,183,0,angle,0,360),
          '视角 '+angle+'° · 目标位于'+(Math.abs(object.depth)<.01?'中间平面':object.depth>0?'前半空间':'后半空间')+' · '+(vis?'保留':'暂不显示'),
          '右图从上方看，靠下为前方。大点与左侧观察环追踪同一结构。转动模型，留意原本重叠的结构。',
          '同一细胞换一个视角，投影位置和遮挡可以改变。剖开模式省略朝向观察者的半边。一个结构在某一幅图里看不见，不能推出它已经消失。'];
      }};
  }
  lesson("biology.pep7u-model-angle-occlusion",'depth','旋转细胞，找回被遮住的结构','切换到前半剖开。拖动旋转轴，找到目标刚好跨过中间平面的一刻。对照俯视图解释它为什么不见了。',rotateCell,30);
  lesson("biology.bnu-seven-lower-folio-67",'projection','把三维结构和二维图对应起来','比较正面投影和俯视图。保持结构不变，把视角旋转半周，预测哪个点会从前方转到后方。',rotateCell,0);

  function epithelial(x,y,u,i,edge=true){
    const path=['M-59 -13Q-46 -56 -8 -42L41 -35Q64 -3 44 26L11 49L-39 36Z','M-54 -25L-12 -52Q22 -52 50 -21L48 22L3 48L-51 29Z','M-49 -42L9 -57L50 -14L42 35L-22 45L-53 2Z'][i%3];
    return at(x,y,p(path,'#f8decebd',edge?wine:'#bb9285',edge?2:1.2)+granules(-33,-26,67,55,63,'#976b393f')+
      E(-4+i*2,3,16,12,u.nut,plum,1.5)+d(-9+i*2,0,4,plum));
  }
  function imageBoundary(start,viewType=0){
    return {controls:[R('标线终点',0,4,start),C('图层',['模拟视野','轮廓描图','图文叠加'],viewType),C('取景',['原位','平移视野'])],
      limit:'视野为程序绘制的示意。深浅只用于辨认轮廓，不能由此确认某次观察的实际颜色或结构尺寸。',
      view([n,k,h],u){
        const positions=[[88,121],[142,103],[194,122],[165,166],[300,86]],ox=h?-39:0;
        const [x,y]=positions[n],desc=['细胞核','细胞边界附近','细胞核','细胞质区域','细胞质区域'][n];
        const cells=r(3,i=>epithelial(92+105*i+ox,118+(i===1?6:-2),u,i,k!==0));
        return [b(11,12,398,207,deep,12)+u.crop('view',b(20,21,380,188,paper,10),
          b(20,21,380,188,u.glass)+cells+
          (k===1?pathLine([[142+ox,103],[183+ox,72],[248+ox,103],[247+ox,146],[202+ox,172],[146+ox,153],[142+ox,103]],jade,3):'')+
          (k===2?badge(203,42,125,'细胞核 A',plum)+l(203,58,194+ox,122,plum,1.5):'')+
          pathLine([[354,191],[344,181],[x+ox,y]],ink,2)+reticle(x+ox,y,10)+positions.map(([a,q],i)=>tap(0,i,d(a+ox,q,16,'transparent'))).join(''))+
          badge(358,192,60,'标线')+text(105,255,'标线 '+(n+1)+' / 5')+axis(205,251,175,0,n,0,4),
          '终点 '+(n+1)+' · '+desc+' · '+['模拟视野','强化边界','含说明文字'][k],
          '观察环随视野内结构移动，图注留在版面固定位置。'+(k===2?'字母 A 是读图标记。':'先从连续的细胞外缘开始，再找内部深色区域。'),
          '先沿细胞边界圈定一个单位，再判断标线落在边缘、内部基质还是细胞核。真实光学图像中的边界未必能分辨质膜本身的厚度。'];
      }};
  }
  lesson("biology.animal-cell-layer-shape-evidence",'epithelial','把标线放回上皮细胞轮廓','点三个深浅不同的局部，再打开轮廓描图。比较标线落在内部和外缘时的判断。',imageBoundary,0);
  lesson("biology.pep7u-inside-cheek-cell",'border','给口腔上皮的局部画出边界','选择第二处标线，沿多边形观察一圈，再去第三处寻找细胞核。它们能否属于同一个细胞？',imageBoundary,1,1);
  lesson("biology.printed-symbol-vs-cell",'overlay','分离显微图与版面标注','打开图文叠加后平移视野。比较深色小体、引线和字母的移动方向，哪一个属于图注？',imageBoundary,2,2);

  function forms(left=0){
    const names=['上皮细胞','肌细胞','神经细胞','白细胞'];
    return {controls:[C('细胞形态',names,left),C('结构',['完整外形','细胞核','细胞边界']),R('细节',1,3,2)],
      limit:'比较的是选取的含核动物细胞，图像分别缩放。并非所有细胞都具备此处显示的结构。',
      view([n,k,v],u){
        const border=k===2?coral:wine;
        const shape=[p('M-99 -22L-27 -67L73 -43L101 29L51 61L-53 57Z',u.skin,border,2.5),p('M-129 9Q-31 -42 27 -29Q70 -17 127 -8Q18 59 -129 9Z',u.skin,border,2.5)+r(v*2,j=>p('M-81 '+(j*3)+'Q-23 '+(j*3-29)+' 86 '+(j*3-7),'none',wine,1.1)),
          r(8,j=>at(-22,0,p('M0 0L-17 -26L-12 -61M-17 -26L-37 -44L-35 -65M-37 -44L-59 -47','none',border,3),.91,j*45))+
          E(-22,0,36,31,u.cyt,border,2.5)+l(6,0,103,0,border,4)+r(v+2,j=>b(16+j*16,-6,13,12,mint,5,teal,1))+p('M98 0L122 32M102 0L130 -17M110 -7L112 -25','none',border,3),
          d(0,0,64,u.skin,border,2.4)+granules(-41,-41,77,82,64*v,'#9e537954')][n];
        const cx=n===2?-22:0;
        return [frame(400,266)+at(170,124,shape+nuclear(cx,0,u,n===1?.69:n===3?1.34:1)+(k===1?reticle(cx,0,n===3?39:29):''))+
          r(4,i=>tap(0,i,at(359,50+i*51,b(-44,-21,87,41,n===i?mint:sky,8)+text(0,5,['扁平','梭形','突起','近球形'][i]))))+
          badge(164,249,225,names[n],jade),
          names[n]+'  ·  '+['轮廓比较','定位核','高亮边界'][k],
          ['扁平、多边形的轮廓可与相邻细胞拼接。','两端渐细，长轴明显。','细胞体伸出许多突起。','此处取一个近球形的含核白细胞作例子。'][n],
          '这些对象外形不同，都可作为细胞层次的例子。对照边界与内部的核比只看长、圆或扁更有依据。外形不能单独确定实际大小或全部功能。'];
      }};
  }
  lesson("biology.north-r358-animal-cell-table",'shape-function','按外形分组，再找共同边界','依次选择扁平、梭形和多突起模型。保持边界高亮，观察细胞轮廓如何变化。',forms,1);
  lesson("biology.north-r358-shared-and-varied",'diversity','把多样性和共同结构分开记录','分别选择两种外形差别最大的模型，先比较各自轮廓，再定位核。',forms,3);
  lesson("biology.pep7u-shape-and-basic-parts",'shape-pair','同为动物细胞，形状一定相同吗','调节图示细节。不要把神经细胞的突起或肌细胞的细长外形当成所有细胞的共性。',forms,2);
  lesson("biology.form-vs-common",'common-question','从外形差异提出一个可比较的问题','若想核实每张图是否都表示一个含核细胞，依次高亮边界和细胞核，记录形状之外的线索。',forms,0);
  lesson("biology.varied-cells-shared-unit",'same-tier','按同一个层次比较不同形状','一条很长的突起能单独算一个器官吗？跟踪神经细胞的连续边界，再对照扁平模型。',forms,2);
  lesson("biology.single-cell-outline-name",'outline','用形状词概括轮廓','点选右侧的形状词，核对轮廓、长轴和突起。调节纹理细节，外部形状词是否也改变？',forms,1);

  function membrane(start){
    return {controls:[C('模型',['选择性膜','简化多孔片'],start),C('对象',['小圆','大圆','三角']),R('通过进度',0,8,5)],
      limit:'抽象图形只编码不同物质。两层小球示意膜的结构层次，方向与通道数量经过简化。',
      view([k,j,n],u){
        const ok=k?j===0:j!==1,y=62+78*j,x=64+(ok?n*36:Math.min(104,n*36));
        const mark=(z,x,y)=>at(x,y,z===2?p('M0 -12L-12 9H12Z',gold,ochre,2):d(0,0,z===1?15:7,z===1?plum:blue,paper,1.4));
        return [frame(400,266)+b(20,20,175,246,sky,7)+b(225,20,175,246,mint,7)+text(91,39,'甲侧')+text(328,39,'乙侧')+
          (k?r(4,i=>b(190,19+i*66,40,i===0?32:50,steel,4)):r(25,i=>at(210,26+i*9.7,l(-16,0,16,0,'#cdb575',3)+d(-19,0,4.5,teal)+d(19,0,4.5,teal))))+
          r(3,i=>at(210,62+78*i,b(-28,-17,56,34,'#baa5d1',8,plum,2)))+
          r(3,i=>{
            const open=k?i===0:i!==1;
            return (open?b(178,62+78*i-(i?10:8),64,i?20:16,paper,1):l(183,62+78*i,237,62+78*i,plum,5))+
              tap(1,i,mark(i,i===j?x:64,62+78*i)+d(64,62+78*i,22,'transparent'));
          })+reticle(x,y,19)+badge(312,252,144,k?'按尺寸筛分':'选择性示意',jade),
          ['小圆','大圆','三角'][j]+' · '+(ok?n>5?'已到乙侧':n<4?'向界面移动':'沿通路移动':'该模型中被阻隔'),
          k?'多孔片只按设定的尺寸筛分。':'选择性膜还有对特定对象开放的通道。试着切换两个模型，再比较同一个三角形的去向。',
          '两种模型都能区分通过和阻隔，但实际细胞膜的选择性不等于固定孔径的筛网。仅凭示意图无法判断真实物质的运输速率或能量需求。'];
      }};
  }
  lesson("biology.membrane-inspiration",'analogy','人工筛片与天然膜的功能对应','把三角形移向界面，再在相同进度下切换膜与多孔片。功能相似是否代表结构相同？',membrane,1);
  lesson("biology.membrane-selective-exchange",'selective','比较三种标记能否通过','让三种标记分别走完相同时间轴。检查哪些到达另一侧，哪些只到达边缘。',membrane,0);
  lesson("biology.bnu-seven-lower-folio-12",'barrier','沿边界追踪经过和受阻','选定标记后拖动进度。把最后位置与初始位置对照，避免把靠近边界当成已经穿过。',membrane,0);


  // Microscopy. Screen scale and object scale travel together in each viewport.
  const redCell=(x,y,u,s=1)=>at(x,y,d(0,0,26,u.ruby,'#a13f3f',1.5)+d(0,0,16,'#e48b80')+d(0,0,12,'#efb9ae')+
    p('M-21 -5Q-16 -22 3 -21','none','#ffe4d78e',3),s);
  const field=(u,name,x,y,size,body)=>d(x,y,size+4,deep)+
    u.crop(name,d(x,y,size,paper),d(x,y,size,u.glass)+body)+d(x,y,size,'none',steel,2.3);
  const scale=(x,y,w,label)=>l(x,y,x+w,y,paper,6)+l(x,y,x+w,y,ink,3.3)+l(x,y-4,x,y+4,ink,2)+l(x+w,y-4,x+w,y+4,ink,2)+text(x+w/2,y-10,label,ink,15);
  function metrology(mode=0,zoom=1,unit=0){
    const samples=['长形细胞','红细胞','白细胞'];
    return {controls:[C('对象',samples,mode),C('显示倍率',['1 倍','1.5 倍','2 倍'],zoom),R('测量跨度',10,170,75,'图格'),C('单位',['μm','nm'],unit)],
      limit:'图上每一格是模型中的相对距离。数字来自独立的模拟标尺，不能作为具体样本的实测结果。',
      view([k,m,q,units],u,reveal){
        const z=1+m*.5,base=[80,56,84][k],start=139-base*z/2,ratio=[2,7,7][k]*z,width=base*z,actual=q/ratio,
          multiplier=units?1000:1,name=units?' nm':' μm',ref=k?5:10;
        const cell=k===0?at(139,120,plant(0,0,u,80/242*z,1)):k===1?redCell(139,120,u,56/52*z):at(139,120,d(0,0,42,u.skin,wine,1)+
          granules(-30,-26,55,49,42,plum)+r(3,i=>d(-14+14*i,i%2?5:-7,11,plum)),z);
        const end=start+q;
        return [frame(400,266)+field(u,'measure',139,133,112,cell+scale(139-ref*ratio/2,219,ref*ratio,ref*multiplier+name))+
          l(start,63,start,171,jade,2)+l(end,63,end,171,coral,2)+l(start,78,end,78,ink,1.6,'3 3')+grip(end,63,2,1)+
          text(331,49,'标尺',jade)+text(331,77,ref*ratio+' 格')+text(331,104,ref*multiplier+name,ink,15)+
          text(331,151,'测量跨度',jade)+text(331,179,q+' 格')+
          (reveal?l(start+width,84,start+width,169,blue,3,'4 5'):'')+
          badge(335,228,130,reveal?Math.abs(q-width)+' 格偏差':'右端可拖动',reveal?jade:ink),
          '当前估计 '+round(actual*multiplier)+name+' · 标线跨度与标尺长度之比 '+round(q/(ref*ratio)),
          '左线固定在左缘。拖动红色竖线到右缘，在同一幅图内比较测量跨度和标尺。改变显示倍率后需要重新定位。',
          '目标跨度 '+width+' 图格，实际长度约 '+round(width/ratio*multiplier)+name+'。'+(q===width?'两端已经对齐。':q<width?'还要向右移动 '+(width-q)+' 图格。':'要向左移动 '+(q-width)+' 图格。')+'长度 = 图上跨度 ÷ 图上标尺跨度 × 标尺对应长度。1 μm = 1000 nm。'];
      }};
  }
  lesson("biology.microscope-estimate-size-from-scale-bar",'calibrate','把游标停在细胞右缘','量一量这枚长形细胞。把右端停在外壁，不把核或液泡的边缘当作终点，再用标尺复核。',metrology,0);
  lesson("biology.bnu-seven-lower-folio-35",'blood-scale','用同一标尺比较血细胞','先量红细胞，再切换到白细胞，保持显示倍率相同。比较两次对齐后的实际跨度。',metrology,1,2);
  lesson("biology.north-r358-micrometre",'micron','在微米与纳米间保留同一长度','对齐两端，再改换单位。观察结构和两条边界不动时，为什么读数会相差一千倍。',metrology,2,1,1);
  lesson("biology.suke-r356-units-for-pictures",'length-reference','按同一种单位复核图签','在长形细胞和红细胞两份模拟图里读标尺。切换到统一单位，再比较实际跨度。',metrology,0,0,1);
  lesson("biology.r835.035",'two-scales','看起来长的细胞，实际也长吗','量一次一倍显示的长形细胞，再量两倍显示的白细胞。每次都查看本图的标尺。',metrology,0,0);
  lesson("biology.north-r358-image-scale",'screen-size','图像变大，样品有变化吗','对齐测量线后改成两倍显示。按新的标尺重新量，比较两次实际长度。',metrology,1,0);

  function lensLab(initial=0){
    return {controls:[C('目镜示意',['5×','10×'],1),C('物镜示意',['5×','10×','20×'],initial),R('目标横移',-5,5,2,'格'),C('细节',['基础轮廓','显示可辨细节'],1)],
      limit:'设镜筒和视场条件相同，视野直径与放大倍数成反比。可辨细节还取决于分辨率，单纯放大不产生新的结构。',
      view([e,o,h,k],u){
        const total=(e?10:5)*[5,10,20][o],z=total/50,space=32*z,diameter=224/z;
        let count=0,layer='';
        for(let i=-18;i<=18;i++)for(let j=-9;j<=9;j++){
          const x=(i+h*.6)*space,y=j*space;
          if(x*x+y*y<=112**2)count++;
          if(x*x+y*y>(112+space*.9)**2)continue;
          layer+=at(136+x,137+y,b(-14,-14,28,28,'#f1deaf',4,green,.9)+
            (k&&z>=1?d(-5,2,5,plum):'')+(k&&z>=2?E(4,-4,6,7,u.water,teal,.6)+r(4,q=>d(-10+q*6,10,1.5,green)):'')+
            (i===0&&j===0?b(-14,-14,28,28,'none',coral,2.2/z):''),z);
        }
        return [frame(400,266)+field(u,'lens',136,137,112,layer)+
          text(328,45,'总放大倍数',jade)+text(328,78,total+'×',ink,28)+
          badge(326,116,132,'中心点 '+count+' 个',blue)+text(328,163,'视野直径',jade)+text(328,191,round(diameter)+' μm')+
          (Math.abs(h*.6*space)>112?badge(328,233,131,'目标已出界',ochre):badge(328,233,131,'红框为目标'))+
          axis(51,259,169,2,h,-5,5),
          (e?10:5)+' × '+[5,10,20][o]+' ＝ '+total+' 倍 · 固定同一片模拟组织',
          '统计规则只计中心落入圆内的细胞，包括在边界上的中心。移动红框或切换倍率，比较直径和计数。',
          '倍数上升，单个细胞在图中变大，视野覆盖范围缩小。这里直径 '+round(diameter)+' μm，红框对象的实际边长始终按 28 μm 计算。切换显示细节不会让原样品产生新结构。'];
      }};
  }
  lesson("biology.microscope-field",'field','改变倍率，追踪红框目标','先把目标放到视野边缘，再提高物镜示意倍率。留意视野内的细胞数和红框位置。',lensLab,0);
  lesson("biology.compound-microscope-total-magnification",'power','两种镜头如何共同放大','用两种不同搭配得到相同总倍率。比较它们在这个理想模型下的视野直径。',lensLab,1);
  lesson("biology.increased-detail-scope",'resolution','把“新出现”和“新形成”分开','依次切换物镜示意与细节层。固定目标位置，判断哪种操作只改变可见的轮廓。',lensLab,1);
  lesson("biology.north-r358-screen-versus-object",'projection-size','屏幕中的大细胞与原样品','在同一片网格中改变图像倍率，记录有多少个中心点留在视野内。红框的实际边长变了没有？',lensLab,0);
  lesson("biology.pep7u-microscopy-era-detail",'visible-detail','观察能力改变了什么','先隐藏内部细节，再放大，最后打开可辨细节。对比两次看到的结构是否来自同一个对象。',lensLab,2);
  lesson("biology.north-r358-frame-limit",'field-boundary','给一个细胞数加上取景范围','左右移动取景目标，观察本视野内的中心数，再缩小倍率。哪个数可以代表整个样本？',lensLab,1);

  function invertLab(horizontal){
    return {controls:[R('图样左右',-4,4,horizontal,'格'),R('图样上下',-4,4,-1,'格'),C('对照',['正向','上下颠倒','半周旋转'],2)],
      limit:'只表示常见复合显微镜的倒像几何，不表示装片操作。图中正方向为右、下，坐标始终相对圆心。',
      view([x,y,k],u){
        const sx=k===2?-1:1,sy=k?-1:1;
        const fieldOne=(cx,inv)=>field(u,'inv'+cx,cx,128,89,
          r(9,i=>l(cx-80+i*20,48,cx-80+i*20,208,'#aac5ba',.8)+l(cx-80,48+i*20,cx+80,48+i*20,'#aac5ba',.8))+
          l(cx-89,128,cx+89,128,teal,1.4)+l(cx,39,cx,217,teal,1.4)+
          at(cx+x*20*(inv?sx:1),128+y*20*(inv?sy:1),g(p('M-12 18V-18H14V-9H-3V-2H9V6H-3V18Z',plum)+d(15,-18,4,coral),'transform="scale('+(inv?sx:1)+' '+(inv?sy:1)+')"')));
        return [frame(400,266)+fieldOne(111,false)+fieldOne(309,true)+text(111,32,'原图样')+text(309,32,'对照图')+
          axis(42,247,138,0,x,-4,4)+l(392,82,392,174,jade,3)+grip(392,128+y*11.5,1,11.5,true)+
          badge(304,248,143,'中心偏移 '+round(Math.sqrt(x*x+y*y)),blue),
          '原图 ('+x+', '+y+')   →   对照 ('+sx*x+', '+sy*y+')',
          ['对照图与原图方向一致。','只把上下颠倒，左右没变。','半周旋转时，上下与左右同时相反。'][k]+'红点和字母一起移动。',
          '常见复合显微镜的倒像相当于原图转过 180°。坐标 (x, y) 变成 (−x, −y)，到中心的距离不变。'+(x||y?'用两条控制轴把偏移量调到 0。':'目标已经回到中心。')];
      }};
  }
  lesson("biology.rotated-letter",'invert','半周转动和上下翻转一样吗','先看字母旁的红点，把上下颠倒改成半周旋转。哪些坐标的符号变了？',invertLab,1);
  lesson("biology.inverted-microscope-slide-motion",'restore','对照两边的位移，找回红点','保持半周旋转，分别改变横向和纵向位置，让两格中心点对齐。观察字母相对圆心的移动。',invertLab,4);

  function focusLab(mode=0){
    return {controls:[R('焦面偏差',-3,3,mode?1:2,'格'),R('图像亮度',1,5,2,'级'),C('干扰',['无','重叠','圆形亮环'],mode)],
      limit:'这是一组图像效果的独立模拟，数值只控制图层，不是器材参数或观察操作说明。',
      view([j,n,k],u){
        const id='blur'+u.nut.slice(5,-1),base=r(6,h=>at(84+h%3*73,96+Math.floor(h/3)*81,epithelial(0,0,u,h),.71));
        const blur='<defs><filter id="'+id+'" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="'+Math.abs(j)*1.8+'"/></filter></defs>';
        const layer=base+(k===1?fade(epithelial(140,143,u,0),.64):k===2?d(128,144,44,'#ffffff45',ink,4)+d(119,121,14,'#fff9f2ad')+d(128,144,39,'none',paper,2):'');
        return [frame(400,266)+blur+field(u,'focus',141,141,115,(j?g(layer,'filter="url(#'+id+')"'):layer)+d(141,141,116,'rgba(14,35,40,'+(5-n)*.145+')'))+
          text(332,53,'边缘清晰度',jade)+r(4,h=>b(282+h*26,72,21,24,h<4-Math.abs(j)?teal:sky,4))+
          text(332,134,'亮度层',jade)+r(5,h=>b(275+h*23,153,18,24,h<n?gold:sky,4))+
          badge(331,226,130,['无干扰','轮廓重叠','独立亮环'][k],ink),
          '清晰度级 '+(4-Math.abs(j))+'/4 · 亮度级 '+n+'/5 · '+(k?'叠加干扰图层':'无干扰层'),
          '改变亮度后先看细胞核边缘，再调整焦面偏差。'+(j?'目前轮廓仍有不同程度的模糊。':'当前模型的轮廓最清晰。'),
          '亮度影响明暗，不会自动消除失焦。'+['在相同焦面比较两张图的明暗更公平。','重叠能产生多条边界，不能简单把每条轮廓都数作一个细胞。','边缘清楚的亮环仍可能是气泡等干扰，不能只据轮廓判断对象。'][k]];
      }};
  }
  lesson("biology.microscope-light-and-focus-diagnosis",'focus','把亮度和清晰度分别调出来','只动亮度，记录核边缘是否仍模糊。再把偏差移向零点，区分两组变化。',focusLab,0);
  lesson("biology.r835.037",'artifact','清晰的圆环一定是细胞吗','切换干扰图层，比较真实轮廓和模拟气泡。将焦面偏差调到零，看清晰度能否消除重叠。',focusLab,2);
  lesson("biology.bnu-seven-lower-folio-146",'evidence-focus','一幅亮图能否证明细节看得清','把两条控制量分别调到端点，核对只改变亮度是否足以解释边界更清楚的记录。',focusLab,1);

  function optics(n){
    const labels=['目镜','物镜','调焦部件','载物台','镜座'];
    return {controls:[C('标记',labels,n),C('图型',['直筒示意','斜筒示意']),C('标注',['只看引线','核对功能'])],
      limit:'仪器轮廓只用于辨认部件和对应功能。图上距离、镜头数和角度不是实际仪器的尺寸。',
      view([k,j,h]){
        const pts=[[j?193:143,32],[130,133],[70,129],[155,169],[108,244]],f=['再次放大图像','使目标形成放大像','改变成像的清晰状态','支持观察对象','保持仪器稳定'];
        return [frame(400,266)+b(38,233,182,25,blue)+p('M80 236Q17 108 96 75L143 68','none',teal,27)+
          at(143,93,b(-16,-51,32,72,ink,5)+b(-22,-75,44,27,blue)+b(-16,-74,6,66,'#ffffff6a'),1,j?37:0)+
          b(111,111,78,13,jade)+r(3,i=>b(121+22*i,122,16,24-i*4,blue,3))+b(87,163,123,14,ink,4)+
          d(70,129,23,ochre,ink,2)+d(70,129,14,gold)+E(138,208,30,12,sky,ink,2)+
          l(...pts[k],254,97,ink,1.8)+pts.map(([x,y],i)=>pin(0,i,x,y,i+1,i===k)).join('')+
          badge(324,96,126,'标记 '+(k+1))+text(324,146,h?labels[k]:'沿线追到终点',jade)+
          text(324,181,h?f[k]:'',blue,13),
          h?labels[k]+' · '+f[k]:'选中的引线通向第 '+(k+1)+' 处。试着切换图型。',
          '点图中编号可以更换部件。图型不同，对应结构的方向和相对位置可以发生变化。',
          labels[k]+'的作用是'+f[k]+'。辨认时看引线落点和部件关系，不能只看序号或左右位置。'];
      }};
  }
  lesson("biology.microscope-focus-key",'lens-function','放大和调焦由同一处完成吗','点镜头与侧方圆形部件，先核对名称，再打开功能说明。',optics,2);
  lesson("biology.label-line-scope",'pointer','沿引线找到显微镜部件','切换标记，让引线经过不同零件。核对引线终点，忽略途经的结构。',optics,1);
  lesson("biology.pep7u-label-endpoint-limit",'two-scopes','两种仪器图中的共同部件','固定标记后切换直筒与斜筒示意。看哪些部件改变了位置但保留相同作用。',optics,0);


  // Leaf anatomy: separate whole-leaf, cross-section and cellular views.
  const lamina=(x,y,s=1)=>at(x,y,p('M0 0Q-42 -9 -57 -59Q-63 -113 -9 -164Q38 -157 54 -105Q76 -32 0 0Z','#569d46',green,2)+
    p('M0 0Q12 -92 -9 -164Q40 -151 54 -105Q76 -33 0 0Z','#74b155')+
    p('M0 21Q15 -74 -9 -157','none','#dce999',3)+r(5,i=>p('M'+(-43+Math.abs(2-i)*6)+' '+(-44-i*24)+'Q-24 '+(-24-i*24)+' 4 '+(-15-i*24)+'L'+(49-Math.abs(i-2)*8)+' '+(-54-i*22),'none','#c4e67e',1.8)),s);
  const palisade=(x,y,u,s=1)=>at(x,y,b(-15,-37,30,74,pale,13,green,1.4)+E(0,0,8,24,u.water)+r(8,i=>E(i%2?9:-9,-24+Math.floor(i/2)*16,3.3,6,u.leaf,green,.7))+d(0,29,4,plum),s);
  const sponge=(x,y,u,s=1,a=0)=>at(x,y,p('M-17 2Q-33 -9 -17 -18Q-10 -19 -1 -7Q5 -27 16 -16Q26 -8 13 0Q25 15 7 17Q-5 22 -4 9Q-19 21 -21 11Z',pale,green,1.3)+
    d(-3,0,5,plum)+r(4,j=>E([11,-12,7,-13][j],[-10,-10,10,8][j],4,2.6,green)),s,a);
  const stomata=(x,y,u,a=1,s=1)=>at(x,y,
    E(0,0,2+a*13,30,deep)+[-1,1].map(z=>g(at(z*(2+a*8),0,g(
      p('M2 -33C-39 -32 -42 28 0 34Q11 33 8 21Q-9 0 8 -23Q13 -33 2 -33Z','#9acc69',green,1.8)+
      r(5,i=>E(-13+Math.abs(i-2)*5,-23+i*11.5,4,3,green))+d(-21,2,4,plum),'transform="scale('+(-z)+' 1)"')),'')).join(''),s);
  function leafSection(x,y,u,open=0,selected=-1){
    const layers=[
      r(7,i=>b(i*33,0,33,20,'#cddc93',8,green,1)+d(i*33+12,9,3,plum))+l(0,-1,231,-1,teal,3),
      r(8,i=>palisade(14+i*29,36,u,.92)),
      r(9,i=>sponge(23+(i%5)*46+Math.floor(i/5)*17,18+Math.floor(i/5)*36,u,.89,i*27))+
      E(110,34,23,31,'#bacb87',green,1.4)+r(5,i=>d(102+i%3*9,22+Math.floor(i/3)*13,5.1,i<3?blue:ochre,paper)),
      r(7,i=>i===4?'':b(i*33,0,33,20,'#e2e9bc',7,green,1)+d(i*33+12,9,3,plum))+at(148,10,stomata(0,0,u,.55,.42),1,90)
    ];
    const ys=[0,21,93,166];
    return at(x,y,layers.map((art,i)=>tap(0,i,at(0,ys[i]+i*open,
       (i===selected?b(-4,-3,239,i===0||i===3?26:77,'#ffdf7b70',4,ochre,2):'')+fade(art,selected<0||i===selected?1:.67)))).join(''));
  }
  function leafLayers(start=1,opened=0){
    const names=['上表皮','栅栏组织','海绵组织','下表皮'];
    return {controls:[C('切面层',names,start),R('拉开间距',0,8,opened,'格'),C('观察窗',['组织','细胞','整片叶'])],
      limit:'图示一种常见双面叶。细胞形状、叶绿体数目与叶片两面颜色因植物而异，分层间隙只用于读图。',
      view([j,n,k],u){
        const band=[40,99,171,209][j]+j*n;
        return [frame(400,266)+leafSection(25,30,u,n,j)+l(254,band,290,116,ink,1.6,'4 3')+
          d(340,115,58,'#eaf3f3',teal,2)+
          u.crop('leaf',d(340,115,57,paper),k===2?lamina(340,151,.49):k===1?
            (j===1?palisade(340,115,u,1.31):j===2?sponge(340,115,u,1.82):j===3?stomata(340,115,u,.8,1.17):plant(340,115,u,.37,1)):
            j===1?r(3,h=>palisade(304+h*36,115,u,1.16)):j===2?r(4,h=>sponge(316+h%2*47,95+Math.floor(h/2)*44,u,.86,h*25)):
            r(4,h=>plant(308+h%2*66,91+Math.floor(h/2)*46,u,.27,1)))+
          badge(340,40,108,names[j],jade)+text(340,199,['局部排列','单个结构','器官外形'][k],ink,15)+
          badge(208,255,336,['覆盖叶表面','长柱形 · 排列紧密','形状不规则 · 间隙较多','表皮上可见成对保卫细胞'][j]),
          names[j]+' · '+['保护组织','叶肉细胞排成较整齐的层','叶肉细胞之间有较大空隙','气孔是表皮的特化结构'][j],
          '点左图任意一层，右图随之定位。切换右侧窗口时，左图所选的层不变。中间的椭圆区简示叶脉。',
          ['上表皮由一层细胞组成，覆盖和保护内部组织。放大一个细胞不等于放大整个组织。','长柱形细胞较紧密，常含较多叶绿体。许多双面叶正面较深与这一层有关，并非所有叶都相同。','海绵组织的细胞形状和排列使细胞间隙较大，便于气体在叶片内部扩散。','一对保卫细胞之间的孔隙是气孔。孔隙不是另一个细胞，表皮也不等同于一对保卫细胞。'][j]];
      }};
  }
  lesson("biology.north-r358-palisade-sponge",'palisade','把“栅栏”和“海绵”放回剖面','拖开四层切面，点最紧密和最疏松的两层。放大观察，分别指出细胞形状和间隙。',leafLayers,1,3);
  lesson("biology.north-r358-two-leaf-faces",'leaf-faces','为什么同一片叶两面深浅不同','从上表皮移到两层叶肉。对比细胞排列和绿色颗粒，再切到整片叶检查解释范围。',leafLayers,2,1);
  lesson("biology.match-a-macro-leaf-organ-image-with-a-micrograph-of-its-tissue",'organ-to-cell','一片叶里的一层和一个细胞','固定左侧的组织位置。依次切换整片叶、组织、细胞，说明每一层图像表示的对象。',leafLayers,1,4);
  lesson("biology.north-r358-protective-layer",'epidermis','一层保护组织含几个细胞','选中上表皮，再打开单个细胞窗口。比较整层的连续边界与一个细胞的范围。',leafLayers,0,5);
  lesson("biology.tissue-common-cells",'epidermal-group','把保护层和单个表皮细胞分开','拖开相邻层，找到紧贴外表面的细胞群。观察一个相邻细胞与整层结构的关系。',leafLayers,0,0);
  lesson("biology.r835.010",'functional-tissues','按位置读叶片里的不同组织','上表皮、内部叶肉和椭圆形叶脉所在的位置各有什么特点？打开分层图核对。',leafLayers,2,3);
  lesson("biology.plant-tissues-function-trace",'plant-tissue','由排列方式判断叶片组织的分工','点四层中的两层，比较连续覆盖与细胞间隙的差别，解释结构如何配合任务。',leafLayers,3,3);

  function leafSites(start=0){
    return {controls:[C('取景部位',['绿色叶肉','鳞片叶内表皮','根尖非绿色区'],start),R('取景位置',1,6,2),C('观察层',['组织','放大细胞','分工示意'])],
      limit:'绿色区域以含叶绿体的细胞作例子。色彩按教学图例赋予。没有标记不等于排除了所有光合能力。',
      view([j,n,k],u){
        const x=56+(n-1)%3*68,y=93+Math.floor((n-1)/3)*58;
        return [frame(400,266)+badge(124,39,166,['绿色叶肉','鳞片叶内表皮','根尖非绿色区'][j],jade)+
          r(6,i=>tap(1,i+1,plant(56+i%3*68,93+Math.floor(i/3)*58,u,.276,j?1:0)))+
          b(x-33,y-26,66,52,'none',4,coral,3)+l(x+31,y-7,249,115,ink,1,'4 3')+
          d(321,115,74,sky,teal,2)+u.crop('sample',d(321,115,73,paper),k===0?
            r(6,h=>plant(269+h%3*52,97+Math.floor(h/3)*37,u,.205,j?1:0)):
            k===1?plant(321,115,u,.53,j?1:0):j?mitochondrion(321,115,u,2.5,-28):chloroplast(321,115,u,2.5,-24))+
          axis(50,212,149,1,n,1,6)+text(321,219,['多个细胞','一个细胞',j?'线粒体':'叶绿体'][k])+
          text(209,253,j?'非绿色部位 · 图中没有绿色颗粒':'多个绿色颗粒可以同属一个细胞',ink,16),
          '对象 '+n+' · '+(j?'此处未画叶绿体':'一个模型细胞含 8 个绿色小体'),
          '选区保持同一编号。切换观察层时，不把细胞器重复统计为新的细胞。',
          '绿色叶肉中常有较多叶绿体，用于捕获光能。非绿色部位也可含线粒体，仍是植物细胞。图中的颗粒数只描述本模型。'];
      }};
  }
  lesson("biology.north-r358-green-granules",'green-bodies','数绿色小体还是数细胞','选中一个细胞，放大核对绿色颗粒数。再回到组织层，检查这些颗粒是否各有独立的细胞边界。',leafSites);
  lesson("biology.north-r358-leaf-color",'light-region','沿绿色区域定位细胞器','从组织进入一个细胞，再打开分工图。换到非绿色部位后比较显示的结构。',leafSites);
  lesson("biology.connect-an-organ-and-a-cell-structure-when-reading-photosynthesis-evidence",'photosynthetic-level','从一片叶追到捕光结构','对照组织、细胞和分工示意。叶的作用与内部一个绿色细胞器的作用分别处在哪个层次？',leafSites);
  lesson("biology.north-r358-specimen-caption",'sample-name','给细胞图补全取景部位','选择三个部位，检查是否都能简写为同一种绿色细胞。判断只标植物名称会缺少什么信息。',leafSites,1);

  function stomatalView(start=2,mode=0){
    return {controls:[R('开度示意',0,4,start),C('窗口',['单个气孔','等面积计数','扩大计数区'],mode),C('样本',['叶片甲','叶片乙'])],
      limit:'保卫细胞与气孔的数量按完整配对统计。开度与交换速率并非简单线性关系，图中箭头只提示通路。',
      view([n,k,j],u){
        const nh=[4,3][j],count=nh*(k===2?2:1),area=k===2?2:1;
        const guard=(x,y,s=1)=>at(x,y,E(0,0,3+n*6,58,n?deep:'#dcebd5')+[-1,1].map(q=>{
          const gap=n*6,shape='M0 -63 C-76 -66 -76 66 0 63 Q10 61 0 48 Q-'+2*gap+' 0 0 -48 Q10 -61 0 -63Z';
          return g(p(shape,'#9ccb65',green,2)+p('M0 -48Q-'+2*gap+' 0 0 48','none',green,3)+r(5,i=>E(-39+Math.abs(2-i)*8,-41+i*20,5,8,u.leaf,green))+d(-47,8,5,plum),'transform="scale('+q+' 1)"');
        }).join(''),s);
        return [frame(400,266)+(k===0?
          b(27,32,365,180,pale,14)+r(6,h=>b(27+h%3*122,32+Math.floor(h/3)*90,122,90,'none',15,green,1.3))+
          guard(152,121,1.2)+l(152,117,274,78,ink,1.6)+text(330,74,n?'孔隙':'闭合处')+
          l(205,146,279,161,ink,1.5)+text(329,168,'保卫细胞')+(n?arrow(152,42,152,192,blue,2):''):
          r(2,i=>at(26+i*186,40,b(0,0,180,164,k===1&&i?sky:pale,9,jade,2)+r(nh,h=>guard(48+86*(h%2),47+Math.floor(h/2)*73,.53))+
             (k===1&&i?b(0,0,180,164,'#ffffffc9',9)+badge(90,81,132,'未纳入'):text(89,-6,'1 面积单位',jade,14)))))+
          axis(62,247,296,0,n,0,4),
          k===0?'1 对保卫细胞 · '+(n?'孔隙可见':'开口闭合'):'完整气孔 '+count+' 个 · 保卫细胞 '+2*count+' 个 · 单位面积 '+nh+' 个',
          k?'计入 '+area+' 个面积单位，样本'+(j?'乙':'甲')+'在相同面积内有 '+nh+' 对。改变开度不会改变数量。':'两侧绿色为保卫细胞，它们之间是孔隙。改变开度，看孔隙与细胞本身哪一个发生改变。',
          k?'完整气孔数 ÷ 统计面积 = '+count+' ÷ '+area+' = '+nh+'。比较不同区域前先统一面积，每个完整气孔对应两个保卫细胞。':'气孔开闭影响气体交换和水蒸气散失。开度之外，叶片两侧浓度、温湿度等也会影响交换速率。'];
      }};
  }
  lesson("biology.guard-cells-stoma-opening",'stoma','把成对细胞和它们之间的开口分开','左右拖动开度，观察内侧壁和孔隙。切换到计数区，检查开口变小是否少了一个细胞。',stomatalView);
  lesson("biology.r835.016",'transpiration','追踪水蒸气经过的孔隙','从闭合开始逐步打开，观察哪里出现通路。能否由一张图断定实际散失了多少水？',stomatalView,0);
  lesson("biology.north-r358-pair-at-pore",'paired-guards','用成对关系复核保卫细胞数','把单个气孔放回计数区，改变统计面积。每多纳入一对，需要给两个计数栏各增加多少？',stomatalView,3,1);
  lesson("biology.north-r358-stomata-density",'stoma-density','比较气孔密度而非总数','先给甲用一个面积单位，给乙用两个面积单位，再转换成等面积。原来的多少关系还成立吗？',stomatalView,2,2);

  function vascular(start=0,mode=0){
    const records=[['根吸收','木质部','叶片'],['成熟叶','韧皮部','贮藏根']];
    return {controls:[C('追踪物',['水和无机盐','运输中的有机物'],start),C('图层',['整株','横切','纵切'],mode),R('路径进度',0,10,4)],
      limit:'示例按茎的维管束内外关系绘制，条数简化。韧皮部按一条源到库路径示意，并非永远只向下。',
      view([k,m,n],u){
        const col=k?ochre:blue,y=224-16*(k?10-n:n),z=n<3?0:n<8?1:2;
        const organ=at(110,142,p('M-6 53Q-32 62 -23 80Q-14 101 -4 108L-2 116L4 108Q18 93 21 75Q25 59 6 53Z',peach,tan,2)+
          p('M-10 62Q-21 68 -14 80M-21 75Q-42 80 -58 98M-16 94Q-37 97 -45 111M18 78Q31 79 50 101M13 94Q39 98 40 112M-7 103L-18 116','none',tan,1.4)+
          r(6,i=>l(-9+i,-3+i*10,8,i*10,green,.8))+
          l(0,71,0,-70,green,14)+at(-2,-36,lamina(0,0,.55),1,-54)+at(0,-54,lamina(0,0,.48),1,53)+
          l(8,-64,8,78,blue,4)+l(-8,-64,-8,78,ochre,4)+
          arrow(k?-8:8,k?-42:47,k?-8:8,k?39:-36,col)+d(k?-8:8,y-142,8,gold,ink,1.5));
        const cross=d(302,123,83,'#b5d886',green,2)+d(302,123,68,pale,green,1)+d(302,123,29,ivory,tan,1)+r(10,i=>at(302,123,E(0,-42,12,9,k?steel:blue)+d(0,-61,8,k?ochre:sand),1,36*i))+
          reticle(302,123-(k?61:42),11);
        const longitudinal=b(230,33,146,176,pale,9,green)+r(4,j=>b(245+j*31,37,24,168,j<2?sky:sand,5,j<2?blue:ochre)+
          r(5,h=>l(246+j*31,52+h*30,266+j*31,62+h*30,j<2?blue:ochre,1.5)))+
          l(k?320:258,k?49:195,k?320:258,k?195:49,col,4)+d(k?320:258,49+(k?n:10-n)*14.6,9,col,paper,2);
        return [frame(400,266)+organ+(m?l(126,136,220,105,ink,1,'4 4'):'')+(m===1?cross:m===2?longitudinal:
          records[k].map((name,i)=>tap(2,[1,5,9][i],badge(302,53+71*i,159,name,i===z?col:sky,i===z?paper:ink)+(i<2?arrow(302,71+71*i,302,103+71*i):''))).join(''))+
          text(303,244,m===1?'内侧蓝 · 外侧褐':m===2?'纵向观察管道':'点路径节点定位',jade,15),
          records[k].join(' → ')+' · 当前 '+records[k][z],
          '金色点沿整株中的路径移动。'+(m===1?'横切图主要比较管道位置，不显示向上或向下的流向。':m===2?'纵向展开后，同一组结构显出连续的长条。':'切换观察平面，比较同一条通路的不同外形。'),
          '木质部中的导管等结构主要运输水和无机盐。韧皮部运输有机物，方向与制造、利用和贮藏部位有关。截面上的点状结构和纵向长管可以是同一系统的两种视图。'];
      }};
  }
  lesson("biology.north-r358-two-pipelines",'bundles','把运输物放回维管束','点两种运输物，比较茎横切示意中被圈出的内外位置，再沿整株追踪方向。',vascular,0,1);
  lesson("biology.north-r358-linked-paths",'xylem','把根、茎、叶的管道连起来','沿水分路径移动金色标记。停在茎中部，切换到纵切图，说明为什么单看截面不够。',vascular,0,0);
  lesson("biology.north-r358-source-to-route",'phloem','制造、运输与利用各发生在哪里','跟踪成熟叶制造的有机物到贮藏根，分别记录起点、经过的组织和到达部位。',vascular,1,0);
  lesson("biology.north-r358-stem-views",'planes','把横切面里的点还原成长管','在两种观察平面间切换，保持蓝色结构不变。哪个视角能看到管道的延伸方向？',vascular,0,1);
  lesson("biology.underground-stem-origin",'storage','贮藏部位与制造部位能否互换','沿有机物通路反向看回起点。用横、纵切示意判断途中经过的组织。',vascular,1,2);
  lesson("biology.r835.015",'source-sink','沿茎核对有机物的来源','停在贮藏根附近，切换运输物再看金色点的位置。对照两条不同的路径。',vascular,1,0);
  lesson("biology.pep7u-cattail-toughness",'fiber','从切面理解植物材料的长纤维','比较茎的横断面与纵向结构。点或条带的外观如何受切面方向影响？图上未测的韧性不能直接推算。',vascular,1,2);


  // Schematic observations of whole organisms and their internal parts.
  function paramecium(start=0){
    const names=['纤毛','口沟与食物泡','伸缩泡','细胞核'];
    return {controls:[C('追踪',names,start),R('连续快照',0,12,4),C('观察层',['完整个体','局部放大'])],
      limit:'这些是结构与功能示意快照。时序不按真实速度绘制，图中小点、液泡和局部放大图都不增加个体数。',
      view([k,n,h],u){
        const wave=Math.sin(n*Math.PI/3),pulse=(n%6)/6,size=5+11*pulse;
        const food=[[16,108],[18,87],[16,68],[15,50],[8,35],[-6,23],[-25,19],[-43,9],[-62,3],[-71,-7],[-69,-26],[-44,-37],[-17,-39]][n];
        const star=(x,y)=>at(x,y,r(8,i=>at(0,0,p('M-1 -9L0 -27L3 -9Z',sky,steel,1.3),1,i*45))+d(0,0,size,u.water,blue,1.6));
        const main=E(0,0,113,69,u.cyt,ochre,2)+E(0,0,109,65,'none','#fcf0ad',3)+
          r(68,i=>{const a=i*Math.PI/34,x=112*Math.cos(a),y=68*Math.sin(a);return l(x,y,x+11*Math.cos(a+.39*wave),y+11*Math.sin(a+.39*wave),jade,1.5)})+
          granules(-87,-36,172,73,113,'#b485568c')+p('M12 69Q33 27 -3 19Q46 12 41 65',sky,tan,2)+
          star(-66,0)+star(69,-2)+nuclear(5,-19,u,.91)+d(31,-15,6,plum)+
          (n>=5?d(...food,13,ivory,ochre,1.5):'')+d(...food,5,green)+
          (n%6===0?arrow(68,-24,82,-83,blue):'');
        const loc=[[0,-69],food,[-66,0],[5,-19]][k];
        const center=138+n*2;
        return [b(9,10,402,266,sky,13)+field(u,'proto',148,139,126,at(center,139,main,.88))+
          reticle(center+loc[0]*.88,139+loc[1]*.88,k>1?20:12)+
          d(340,130,61,paper,teal,2)+u.crop('protoDetail',d(340,130,59,paper),at(340-loc[0]*(h?2:1.3),130-loc[1]*(h?2:1.3),main,h?2:1.3))+
          text(340,45,names[k],ink,15)+text(340,219,'快照 '+n+'/12')+axis(300,246,80,1,n,0,12),
          '一个草履虫 · '+['体表纤毛摆动','绿色点沿口沟进入食物泡','蓝色星状结构周期变化','细胞核位于个体内部'][k],
          ['观察最外圈细小突起的方向和个体位置。',n<5?'绿色标记还没有被食物泡包围。':'绿色标记在食物泡中，位置随快照变化。',n%6?'伸缩泡在本轮逐渐增大。':'当前示意多余水分排出。','整个视野只画一个个体。细胞核与相邻小体属于内部结构。'][k],
          '一个草履虫就是一个细胞，也能完成多种生命活动。纤毛参与运动和摄食，食物泡与消化有关，伸缩泡参与排出多余水分。形似小泡也要根据连续变化区分。'];
      }};
  }
  lesson("biology.unicellular-whole-life-functions",'independent','一个细胞可以完成哪些活动','播放式拖动快照轴，分别看体表、口沟和伸缩泡。判断哪些现象发生在同一个体上。',paramecium,0);
  lesson("biology.ciliate-structures-track-feeding-and-water",'vacuoles','区分两个都像小泡的结构','跟着绿色点逐帧查看，再切到星状结构。检查哪一个周期改变大小，哪一个包围食物点。',paramecium,1);
  lesson("biology.north-r358-single-living-unit",'living-cell','从体表回到完整个体','放大体表后改变快照。再换到内部的伸缩泡，说明这些不同部位为何不代表不同个体。',paramecium,2);
  lesson("biology.north-r358-structure-jobs",'ciliate','按功能找回草履虫的结构','逐个放大四个局部，检查移动、摄食和水分调节各自对应的位置。',paramecium,1);
  lesson("biology.pep7u-paramecium-map-branches",'whole','把多个生命活动连回同一个体','对照左侧完整轮廓与右侧局部。一个细胞完成多个任务时，个体总数会不会增加？',paramecium,3);

  const alga=(x,y,u,s=1)=>at(x,y,E(0,0,18,21,pale,green,1.5)+d(0,-2,6,u.nut,plum)+E(-8,7,4,8,teal)+E(8,-8,4,8,teal),s);
  function unitsLab(mode=0,n0=3){
    const samples=['单细胞藻','丝状藻模型','酵母示意'];
    return {controls:[C('图卡',samples,mode),R('个体数',1,6,n0),C('圈选',['个体','细胞','细胞核'])],
      limit:'丝状藻以编号完整的一段代表一个个体，选用每个细胞有一个核的简化记录。计数以此图明确的边界为准。',
      view([j,n,k],u){
        const q=j===1?3:1;
        return [frame(400,266)+r(n,i=>{
          const x=77+i%3*133,y=77+Math.floor(i/3)*114;
          return at(x,y,(k===0?b(-58,-45,116,88,sky,10,jade,2):'')+
            r(q,h=>at((h-(q-1)/2)*34,0,(j===2?E(0,0,24,32,u.cyt,ochre,2)+d(-7,-5,8,u.nut,plum)+d(7,8,11,u.water,blue):alga(0,0,u,q===3?.91:1.3))+
              (k===1?d(0,0,q===1?33:19,'none',coral,2):k===2?reticle(j===2?-7:0,j===2?-5:-2,10):'')))+text(0,56,'#'+(i+1),jade,13));
        })+text(210,264,samples[j]+' · 每个编号含 '+q+' 个细胞'),
          ['个体','细胞','细胞核'][k]+'计数 '+(k?n*q:n)+' · 编号从 1 到 '+n,
          '保持个体数不变，切换图卡和圈选层。当前图中每个编号有 '+q+' 个细胞。',
          '这幅图有 '+n+' 个个体、'+n*q+' 个细胞。'+(j===1?'多个细胞可以组成一个个体。':'一个个体就是一个细胞。')+'核和内部其他结构不能再计作独立细胞。'];
      }};
  }
  lesson("biology.distinguish-cell-count-from-whole-organism-count-in-algal-records",'algae','在藻类记录里分开数个体和细胞','先按编号圈出个体，再只切换到细胞层。丝状模型中两种计数为什么不相等？',unitsLab,1);
  lesson("biology.north-r358-one-cell-count",'single','个体数何时等于细胞数','保持编号不变，分别切换单细胞藻和丝状藻。检查“一个编号就是一个细胞”的适用范围。',unitsLab,0);
  lesson("biology.pep7u-group-individual-units",'group','从群体外观回到各个个体','增加个体数，核对一幅图、多个编号和多个核各表示什么。',unitsLab,0,6);
  lesson("biology.count-one-depicted-yeast-cell-separately-from-its-labelled-parts",'yeast','给酵母概念图定一个计数单位','对照黄色椭圆外框、紫色小体和浅蓝色液泡。为什么每个内部结构不能都算一个细胞？',unitsLab,2);
  lesson("biology.algae-photosynthetic-body-plan",'algal-body','细胞连接就一定形成器官吗','观察丝状藻的编号。比较细胞个数与完整个体的边界，图中能否找到真正分化出的根、茎、叶？',unitsLab,1,2);

  function euglena(){
    return {controls:[R('标线',1,4,3),C('颜色层',['图例色','灰度']),C('图签',['显示','暂时隐藏'])],
      limit:'本图按结构使用人工设色，灰度图也是示意。图中着色不等于真实样品在任何条件下的颜色。',
      view([n,k,h],u){
        const pos=[[93,57],[145,122],[198,150],[239,142]],labels=['鞭毛','眼点','细胞核','叶绿体'];
        const body=p('M87 50Q140 40 114 104Q105 122 132 132','none',green,3)+
          p('M120 163C103 120 154 84 211 105Q274 120 318 201Q248 197 196 194Q136 188 120 163Z',pale,green,2.5)+
          d(145,122,8,coral)+nuclear(198,150,u,.76)+
          [[169,119,10],[239,142,28],[153,159,44],[233,175,10],[275,172,36]].map(([x,y,a])=>chloroplast(x,y,u,.72,a)).join('');
        return [frame(400,266)+g(body,k?'style="filter:grayscale(1)"':'')+pos.map(([x,y],j)=>{
          const u=60+j*99,v=j%2?221:70;
          return l(x,y,u,v,ink,1.6)+pin(0,j+1,u,v,j+1,j+1===n)+(h?'':text(u,v+(v>100?29:-22),labels[j],jade,15));
        }).join('')+reticle(...pos[n-1],12),
          '眼虫 · 1 个个体 · 4 条引线 · '+(h?'已隐藏结构名':labels[n-1]),
          '点一个编号，观察终点和完整外缘。切到灰度层后，结构的位置与轮廓保留。',
          '鞭毛、眼点、核和叶绿体都属于同一个眼虫。图例颜色有助于区分结构，但分辨时还要用文字、引线与位置核对。'];
      }};
  }
  lesson("biology.pep7u-euglena-whole-parts",'euglena','沿眼虫引线核对整体与局部','点四处编号，检查所有终点分别指向哪一部分。四个编号是否等于四个个体？',euglena);
  lesson("biology.artificial-color-legend",'false-color','移除颜色后还能认出位置吗','在图例色和灰度层间来回切换，核对什么信息来自形态，什么信息依赖作者的设色。',euglena);
  lesson("biology.pep8l-accessible-color-key",'accessible','用位置和文字替代单一颜色','打开灰度层，先遮住名称，再用引线和图签复核。检查不能依靠颜色时还有哪些依据。',euglena);

  function seriesViews(){
    return {controls:[R('显示视图数',1,6,4),C('整理',['按图序','同编号着色'])],
      limit:'编号是模拟观察档案的样本标识。同一编号的图可来自不同视角，不能把重拍误认为增加了样本。',
      view([n,k],u){
        const codes=['A','A','B','C','B','A'],colors={A:jade,B:blue,C:ochre};
        return [frame(400,266)+r(n,j=>at(81+j%3*129,77+Math.floor(j/3)*122,
          d(0,0,42,u.glass,k?colors[codes[j]]:steel,k?4:1.5)+at(0,0,alga(0,0,u,1.3),1,j*42)+
          badge(0,46,94,'图 '+(j+1)+' · '+codes[j],k?colors[codes[j]]:ink))) ,
          '已显示 '+n+' 幅图 · 不同样本 '+new Set(codes.slice(0,n)).size+' 份',
          '图序逐张增加。同编号着色后，比较 A、B、C 三组各有多少幅图。','先按样本编号去重，当前样本为 '+[...new Set(codes.slice(0,n))].join('、')+'。图数、样本数和水域分布范围是不同问题。'];
      }};
  }
  lesson("biology.count-unique-algal-records-by-sample-id-across-image-views",'sample-index','把复拍照片归回原有样本','每次多显示一幅图，核对图序和编号。观察哪个时刻增加了照片却没增加独立样本。',seriesViews);

  function divisionLab(mode=0,n0=2){
    const stages=['细胞分裂','细胞长大','细胞分化','细胞更新'];
    return {controls:[C('过程',stages,mode),R('阶段',0,4,n0),C('计数层',['完整细胞','标出细胞核'])],
      limit:'对照时每次只强调一个过程。更新模型按一对一替代计，分裂模型假设全部细胞同步完成一轮。',
      view([k,n,h],u){
        const count=k===0?2**n:8;
        let art='';
        for(let i=0;i<count;i++){
          const cols=Math.min(4,count),rows=Math.ceil(count/cols),v=k===1?.55+n*.135:rows===4?.76:1;
          const x=210+(i%cols-(cols-1)/2)*86,y=117+(Math.floor(i/cols)-(rows-1)/2)*(rows===4?49:84);
          const changed=k===2&&i<2*n,replaced=k===3&&i<2*n;
          const cell=changed?(i%2?E(0,0,37,11,u.skin,wine,1.5)+r(4,j=>l(-21+j*14,-8,-21+j*14,8,wine,1.2)):
            r(6,j=>at(0,0,p('M0 0L22 0L30 8M22 0L31 -6','none',plum,2),1,j*60))+d(0,0,16,lilac,plum)):
            d(0,0,26,replaced?u.water:u.cyt,replaced?blue:ochre,1.6);
          art+=at(x,y,cell+nuclear(0,0,u,.31)+(h?reticle(0,0,12):''),v);
        }
        return [frame(400,266)+art+axis(58,251,304,1,n,0,4),
          stages[k]+' · 当前 '+count+' 个细胞'+(k>=2?' · 其中改变 '+2*n+' 个':''),
          ['每一轮后，模型中的细胞数是上一轮的 2 倍。','本层始终是 8 个细胞，只改变示意直径。','橙色细胞部分变成了细长型和多突起型。','蓝色示意替代旧细胞的新细胞，8 个位置总数不变。'][k],
          ['从一个细胞开始，同步分裂 '+n+' 轮共有 '+count+' 个细胞，净增加 '+(count-1)+' 个。细胞数和新增数相差起点的 1 个。','细胞自身长大不等于数目增加。图中的间距与直径只用于比较。','细胞分化往往形成稳定的形态、结构和功能差异。单次外形变化本身还不足以证明功能稳定改变。','细胞增加和减少可同时发生。本例新出现 '+2*n+' 个，离开 '+2*n+' 个，净变化为零。'][k]];
      }};
  }
  lesson("biology.cell-differentiation-function-evidence",'specialize','锁定数量，比较稳定的形态变化','把进度从起点移到终点。比较多突起和细长型，再与单纯长大对照。还需要哪类功能证据？',divisionLab,2);
  lesson("biology.north-r358-split-count",'doubling','每完成一轮有多少个新细胞','从第零轮开始逐次移动，分别记录总数和相对起点增加的数目。用核标记交叉核对。',divisionLab,0,0);
  lesson("biology.cell-division-versus-growth",'size-count','只看图变大能否判断细胞分裂','固定阶段数，比较分裂和长大。数一数哪些变化增加了独立外缘和核的数量。',divisionLab,1);
  lesson("biology.north-r358-balance-replacement",'turnover','总数相同，内部成员还是原来的吗','切换到更新模式。逐次移动观察轴，统计蓝色新成员和总位置数。',divisionLab,3);
  lesson("biology.north-r358-differentiate",'number-role','把数量增加和任务分工放在两条记录里','对比分裂和分化，看看哪一组记录说明数目变化，哪一组还需要进一步核实功能。',divisionLab,2,4);
  lesson("biology.north-r358-more-cells",'size-of-organism','整体变大有几种解释','分开拖动长大和分裂模型，观察由更多细胞构成和每个细胞更大的差别。',divisionLab,1,3);
  lesson("biology.pep7u-development-cell-number",'development','从个体发育图回到细胞数量','比较四种简化过程。总数增长、单个大小改变和形态分化是否一定同步发生？',divisionLab,0,3);
  lesson("biology.seedling-levels",'organization','幼苗变大与出现新层次','对比细胞增多与分化模型。要说明组织出现，还需要哪些排列、结构和功能依据？',divisionLab,2,1);
  lesson("biology.north-r358-meristem",'meristem','把持续产生新细胞和伸长分开','先追踪能反复完成分裂的细胞群，再切换到只改变大小的记录。哪一种能支持分生组织的主要功能？',divisionLab,0,2);


  // Tissues, organs and sections. Each click keeps a fixed anatomical reference.
  function villi(start=3){
    return {controls:[R('褶皱数量',1,6,start),R('褶皱高度',0,6,4,'格'),C('放大窗',['上皮与绒毛','几何展开'])],
      limit:'下方使用等宽三角折面模型，宽度按 1 格计算。它只说明增加表面积的几何关系，不代表实际吸收量或精确的肠壁面积。',
      view([n,h,k],u){
        const one=(x,w)=>at(x,181,p('M0 0Q-1 -27 3 -49Q5 -102 12 -102Q22 -101 22 -52L25 0Z','#f6c2a2',coral,1.8)+
          p('M5 0Q6 -28 9 -67Q14 -100 17 -65L21 0','none',coral,2.3)+l(13,0,13,-55,teal,4)+
          r(9,i=>E(i%2?1+Math.floor(i/2):24-Math.floor(i/2),-11-i*10,3.6,5,pink,coral,.8)),w);
        const length=2*n*Math.hypot(12/n,h),points=Array.from({length:2*n+1},(_,i)=>[48+162*i/n,233-(i%2?h*7:0)]);
        return [frame(400,266)+
          (k===0?u.crop('villi',b(25,24,370,151,paper),b(25,24,370,151,sky)+r(10,i=>one(30+36*i,.8+.54*Math.sin(i*1.23)**2))+
            l(28,172,395,172,coral,5))+text(56,44,'肠腔',blue):
            text(210,51,'平面与折面的展开长度',ink,17)+l(48,85,48+24*4,85,blue,9)+l(48,128,48+length*4,128,jade,9)+
            text(195,91,'平面 24 格',blue)+text(210,160,'折面 '+round(length)+' 格',jade))+
          l(48,233,372,233,blue,1.3,'3 3')+pathLine(points,ochre,3)+grip(48+162/n,233-h*7,1,-7,true)+
          text(210,263,'底面长度固定为 24 格'),
          '折面展开面积约 '+round(length)+' 平方格 · 是平面的 '+round(length/24)+' 倍',
          '每个折面由两条相同的斜边构成。将高度调为 0，再保持底面不动增加高度。',
          '斜边长度约 '+round(length/2/n)+' 格，共 '+2*n+' 条。小肠内表面的褶皱和绒毛能扩大与内容物接触的面积，吸收效果还受其他条件影响。'];
      }};
  }
  lesson("biology.bnu-seven-lower-folio-18",'villi','把小肠的局部放回折面模型','对照绒毛剖面与下方折线，把高度拉至零再恢复，判断哪条边代表与内容物接触的一侧。',villi,2);
  lesson("biology.bnu-seven-lower-folio-19",'surface','同样底面，展开后有多长','固定底面长度，分别改变折面数量和高度。切换到几何展开，比较两段长度和面积。',villi,4);

  function pipe(start=0){
    return {controls:[C('视角',['横切面','纵切面','壁的局部'],start),R('观察层',1,3,1),C('方向标记',['显示','隐藏'])],
      limit:'示意图强调气管腔与内表面的对应位置，省略了部分组织。不同视角独立放大，不可直接量取真实管径。',
      view([k,n,h],u){
        const wall=(x,y)=>at(x,y,b(0,0,160,36,pink,4)+r(8,i=>b(20*i,0,19,36,peach,5,coral,1.3)+E(10+i*20,23,4,7,plum)+r(4,j=>l(i*20+3+j*4,1,i*20+j*4,-9,ink,1.3))));
        const cross=d(132,134,100,sand,tan,2)+d(132,134,78,pink,wine,2)+d(132,134,56,sky,coral,1.7)+r(45,i=>at(132,134,l(0,-56,0,-48,ink,1.2),1,8*i))+
          text(132,139,'管腔',blue);
        const length=b(30,57,207,149,sand,6)+b(30,73,207,117,pink,1)+b(30,93,207,77,sky,0)+r(25,j=>l(35+j*8,94,32+j*8,102,ink,1.2)+l(35+j*8,170,32+j*8,162,ink,1.2))+
          text(130,138,'管腔',blue);
        const lp=wall(50,127)+b(50,74,160,42,sky,5)+b(50,163,160,48,pink,4)+text(130,101,'管腔',blue);
        const coords=[[86,71,45],[103,85,65],[116,141,182]][k];
        return [frame(400,266)+[cross,length,lp][k]+reticle(133,coords[n-1],11)+l(144,coords[n-1],272,99,ink,1.5)+
          r(3,i=>tap(1,i+1,at(332,73+i*59,chip(0,0,121,['纤毛侧','上皮','深层组织'][i],i===n-1))))+
          (h?'':arrow(33,245,226,245,blue)+text(134,268,k===0?'切面垂直长轴':'沿气管长轴观察',blue,14)),
          '视角 '+['横切','纵切','纵切局部'][k]+' · 目标 '+['靠管腔的纤毛','表面上皮','较深层组织'][n-1],
          '浅蓝区域表示管腔。找出与管腔相接的一侧，再比较另一视角。','横切面可以表示管腔周围的层次，纵切局部图适合显示上皮和纤毛。不同图中相对管腔的位置比图上“靠左”或“靠上”更有意义。'];
      }};
  }
  lesson("biology.airway-section-scale",'airway','把气管横切面翻到纵切局部','选中纤毛侧，沿管腔边界核对三个视角。为什么横切的圆环在纵切图中成为条带？',pipe);
  lesson("biology.reproductive-diagram-view",'section-legend','保持标记，改变观察平面','用内腔自定一个方向，找到引线指向的层。改成横切时检查标记有没有落到管腔外侧。',pipe,1);

  function stomach(start=1){
    return {controls:[R('取景层',1,4,start),R('层间距',0,8,3,'格'),C('辅助名称',['显示','隐藏'])],
      limit:'这是胃壁的分层概念图，突出组织与器官的关系。上皮只是黏膜的一部分，图示厚度不用于测量。',
      view([n,v,k],u){
        const names=['上皮','结缔组织','肌组织','外层轮廓'],ys=[69,102,139,184].map((y,i)=>y+v*i);
        return [frame(400,266)+at(88,118,p('M-27 -74L-23 -21Q-21 33 6 30Q-6 -50 39 -39Q84 -25 57 32Q23 89 -21 54Q-43 34 -61 53L-62 34Q-57 24 -41 20Q-48 -4 -44 -74Z',pink,coral,3)+
          p('M-30 -66Q-49 10 -9 34T34 9','none','#fff1df',6)+reticle(40,45,14))+
          l(139,168,188,ys[n-1]+11,ink,1.5)+text(82,232,'胃 · 器官',ink)+text(289,45,'内腔',blue)+
          [r(10,j=>b(20*j,0,19,30,peach,5,coral,1.1)+E(10+j*20,19,4,7,plum)),
           b(0,0,200,32,sand)+r(5,j=>p('M0 '+(3+5*j)+'Q76 '+(34-5*j)+' 191 '+(j*6+2),'none',j%2?blue:coral,1.4)),
           r(8,j=>E(25+j%4*50,11+Math.floor(j/4)*18,28,10,u.skin,wine,1.3)+d(25+j%4*50,11+Math.floor(j/4)*18,3,plum)),
           b(0,0,200,11,pale,3,green)].map((a,i)=>tap(0,i+1,at(189,ys[i],a+(n===i+1?b(-4,-2,208,[34,36,43,15][i],'none',4,ochre,3):'')))).join('')+
          badge(290,249,190,k?'第 '+n+' 个观察区域':names[n-1]),
          '从内向外 · 观察 '+n+' / 4 · '+(k?'按位置核对':names[n-1]),
          '点击右图某一层，调节层间距。结构先后保持不变。','内腔表面由上皮覆盖，深部还有结缔组织、肌组织等。整个胃由多种组织构成，属于器官。一个上皮细胞、上皮组织和胃分别是不同层次。'];
      }};
  }
  lesson("biology.locate-stomach-wall-tissues-by-their-position-relative-to-the-lumen",'stomach','展开胃壁，哪一层靠内腔','先找到内腔，再点选连续排列的小格。增大层间距，核对上皮和肌组织的相对位置。',stomach);
  lesson("biology.north-r358-digestive-steps",'digestive-level','从胃回到组成它的组织','观察器官与局部，找出紧密的一层细胞和梭形结构。把器官名称和组织名称分开。',stomach,3);
  lesson("biology.suke-r356-oocyte-structure",'organ-part','把显微局部放回器官图','切换胃壁中的标线。图中小紫点是细胞内部的标记，还是与胃并列的器官？',stomach,1);
  lesson("biology.suke-r356-leader-line-inset",'zoom-context','沿左图的观察环找局部','遮去名称，保持内腔方向，沿引线从器官找到局部，核实两个画面的放大层次。',stomach,2);

  function tissue(start=0){
    const labels=['上皮','结缔','肌','神经'];
    return {controls:[C('组织',labels,start),R('观察细节',0,5,3),C('聚焦',['排列','单个细胞'])],
      limit:'每类只举一种形态。真实组织常由多种细胞和细胞间成分构成，形态线索要和功能资料共同核对。',
      view([k,n,j],u){
        const w=62-n*4;
        const layer=[r(8,i=>at(-124+i*33,0,b(-16,-41,33,82,peach,10,wine,1.3)+nuclear(0,15,u,.41))),
          r(6+n,i=>p('M-136 '+(-45+i*9)+' Q12 '+(95-i*6)+' 138 '+(-44+i*8),'none',i%2?tan:pink,2))+
          r(4,i=>at(-95+i*66,(i%2-.5)*41,E(0,0,22,10,peach)+d(1,0,6,plum),1,i%2?-24:19)),
          r(4,h=>at(0,-54+h*36,b(-2*w,-14,w*4,28,u.skin,9,wine,1.5)+r(12,i=>l((i-6)*w*.3,-12,(i-6)*w*.3,11,coral,1.3))+d(0,0,6,plum))),
          r(3,i=>at((i-1)*86,Math.sin(i*4)*26,r(7,l1=>at(0,0,p('M0 0L28 -17L53 -11M28 -17L36 -39','none',plum,1.8),1,l1*51))+d(0,0,22,u.cyt,wine,2)+nuclear(0,0,u,.48)))][k];
        const target=[[8,14],[-29,21],[0,18],[0,-20]][k];
        return [frame(400,266)+u.crop('tissueView',b(24,25,372,176,sky,10),b(24,25,372,176,'#fff6e8',10)+at(210,116,layer,k===2?1:1+n*.06))+
          (j?reticle(210+target[0]*(1+n*.06),116+target[1],25):'')+
          badge(210,240,277,['连续覆盖','细胞间成分比较丰富','平行排列的纤维','带突起的细胞相互联系'][k]),
          labels[k]+'组织 · '+['覆盖和保护','支持连接','收缩','接收和传递信息'][k],
          k===2?'增加进度时，同一组肌纤维长度缩短，数量没有变化。':'放大相邻细胞，观察连续边界、细胞间成分或长突起。',
          ['上皮细胞紧密排列，适于覆盖和保护。','结缔组织种类多，本图强调纤维和细胞间成分。','肌组织具有收缩功能。心肌属于肌组织，完整的心脏还包含其他组织。','神经元的突起与信息传递有关。神经元是细胞，神经组织还包含其他细胞。'][k]];
      }};
  }
  lesson("biology.pep7u-muscle-heart-levels",'muscle','心肌组织为什么不等于心脏','调节收缩示意，比较纤维的长短和数目。切换到其他组织，说明器官由哪些层次组成。',tissue,2);
  lesson("biology.animal-tissue-by-primary-function",'animal-tissue','从细胞排列推测组织分工','比较上皮的连续边界、结缔组织的纤维与神经细胞的突起。切到单个细胞定位观察。',tissue,0);
  lesson("biology.north-r358-human-tissues",'tissue-tags','核对组织图与主要功能','固定取景层逐一切换组织，比较哪些形态提供保护、收缩或信息传递的结构线索。',tissue,1);
  lesson("biology.bnu-seven-lower-folio-96",'neural-tier','把神经细胞放回组织','从一条长突起追踪到细胞体，再放回周围细胞中。一个细胞与由多种组织构成的脑能否处在同一层次？',tissue,3);
  lesson("biology.bnu-seven-lower-folio-128",'skeletal','一块肌肉中能否存在多种组织','对比收缩的纤维、支持连接的结构和神经细胞。若把整个器官只当成一类组织，忽略了什么？',tissue,2);
  lesson("biology.north-r358-multiple-tissues",'wing-tissue','按功能区别肌肉和连接部位','在局部观察窗内观察不同组织的局部。对比收缩与支持连接，核实同一部位可能具有的组织。',tissue,1);
  lesson("biology.north-r358-structure-level",'tier-cell','把单个细胞放回观察窗口','先切到单个细胞，再看整个组织中相邻结构的排列。一个圆圈的大小能否决定结构层次？',tissue,0);

  function chromosomeCycle(n0=2){
    return {controls:[R('阶段',1,4,n0),R('起始染色体数',2,6,4,'条',2),C('标记',['按来源','标着丝粒'])],
      limit:'只比较普通体细胞分裂前后的数量关系。图中以易辨认的符号概括染色体，省略真实形态和时间比例。',
      view([n,v,h],u){
        const unit=(x,y,i,paired)=>at(x,y,l(-4,-15,4,15,i%2?plum:blue,5)+(paired?l(4,-15,-4,15,i%2?plum:blue,5):'')+d(0,0,h?6:3,h?gold:paper,ink,1));
        const group=(x,paired)=>r(v,i=>unit(x+(i%2?18:-18),139+(Math.floor(i/2)-(v/2-1)*.5)*45,i,paired));
        return [frame(400,266)+(n<=2?d(209,139,93,u.glass,teal,2.5)+group(209,n===2):
          (n===3?E(210,139,174,91,u.water,teal,2.5)+arrow(191,139,145,139)+arrow(229,139,275,139):
          E(116,139,74,94,u.water,teal,2.5)+E(304,139,74,94,u.water,teal,2.5))+group(n===3?111:116,false)+group(n===3?309:304,false))+
          text(210,34,['复制前','复制后 · 尚未分离','分离后 · 同一细胞内','两个子细胞'][n-1])+axis(65,253,290,0,n,1,4),
          '细胞 '+(n===4?2:1)+' 个 · 每个细胞 '+(n===3?2*v:v)+' 条染色体 · 计数依据为着丝粒',
          '第 '+n+' 阶段。'+(n===2?'每个 X 形符号是两条相连的姐妹染色单体。':'沿中间小点复核计数。'),
          '复制完成后 DNA 含量增加，染色体条数仍按着丝粒计。姐妹染色单体分开后各成为一条染色体。每个子细胞最终各有 '+v+' 条，和起始细胞相同。'];
      }};
  }
  lesson("biology.division-chromosome-copy-and-separate",'chromatid','跟踪一轮体细胞分裂','点亮着丝粒，逐步查看复制、分离和子细胞形成。不要把 X 形的两个臂单独算成染色体。',chromosomeCycle);
  lesson("biology.pep7u-count-per-daughter",'daughter-cells','分别检查两个子细胞','在最后一格改变起始条数。逆向拖回分离阶段，比较整幅图总条数和每个细胞中的条数。',chromosomeCycle,4);
  lesson("biology.jishao-r357-count-by-pairs",'pairs','从两种颜色的成组记录换算条数','按两条一组核对起始记录，再按着丝粒逐条计数。对照分裂之前和完成之后的单细胞数量。',chromosomeCycle,1);
  lesson("biology.suke-r354-color-key-not-an-extra-letter",'chromosome-symbols','颜色是图例，计数看什么','先按颜色追踪两组，再切到着丝粒层。两种颜色是否只代表两条染色体？',chromosomeCycle,2);


  function sketch(start=0){
    return {controls:[C('右侧记录',['原位轮廓','点描','结构模式图'],start),R('点的疏密',1,5,3),C('视野位置',['左侧','右侧'])],
      limit:'左图是合成的模拟视野。右图的点用于表示相对明暗，不能按点的数量计算真实颗粒。',
      view([k,n,j],u){
        const cells=r(4,i=>{
          const x=[-15,36,-53,-6][i]-j*23,y=[-40,-4,21,44][i];
          return at(x,y,epithelial(0,0,u,i),.5);
        });
        const drawing=r(4,i=>{
          const x=[-15,36,-53,-6][i]-j*23,y=[-40,-4,21,44][i];
          return at(x,y,(k?E(0,0,26,22,'none',ink,1.2):epithelial(0,0,u,i,true))+
            (k?E(0,0,10,7,'none',ink,1)+granules(-7,-5,14,10,n*6,ink)+r(n*4,b=>d((13+b%6)*Math.cos(b*2.35),(11+b%6)*Math.sin(b*2.35),1,ink)):''));
        });
        return [frame(400,266)+field(u,'raw',111,136,91,at(111,136,cells))+
          field(u,'drawn',309,136,91,d(309,136,90,paper)+at(309,136,k===2?animal(0,0,u,.72):drawing))+
          text(112,33,'模拟视野')+text(309,33,['同位置对照','明暗点描','模式图'][k])+
          badge(210,251,309,k===2?'概括结构 · 不代表本视野数量':'观察边界、数量和相对位置',jade),
          ['轮廓与左侧位置一致。','点越密，记录的局部越暗。','模式图不随本次取景位置改变。'][k],
          '左右切换取景，观察哪种记录仍与左图的位置一一对应。点描模式保留相对位置，细胞形状作了简化。',
          k===2?'模式图用一个典型例子概括结构，不能据此确定视野中只有一个细胞，也不能从示意轮廓直接量取实物尺寸。':'观察图重视数量、相对位置与实际可见轮廓。点描的疏密可以表达明暗，不能把模式图中未看到的结构照搬进观察记录。'];
      }};
  }
  lesson("biology.draw-an-observed-cell-with-stippling-and-separate-unseen-model-features",'stippling','用点的疏密记录明暗','在点描层调节疏密，把较暗的核和较浅的周围分开。平移视野，检查对应位置是否保留。',sketch,1);
  lesson("biology.diagram-vs-field",'observation','一幅视野能回答哪些问题','保持左图不变，依次切换三种记录方式。若要核对这一次观察的位置和数量，应保留哪些信息？',sketch);
  lesson("biology.north-r358-model-and-caption",'caption','为同一视野换一张说明图','比较原位轮廓和模式图，阅读下方图注。哪些信息来自图像，哪些只能通过文字说明？',sketch,0);
  lesson("biology.pep7u-schematic-ratio-label",'simplify','对照一幅放大图和概括图','移动左侧取景位置，比较右侧模式图的轮廓和数量。把个例画成简图时哪些信息被省略？',sketch,2);
  lesson("biology.pep7u-shape-icon-count",'symbol-count','模式图画了一个，实际就只有一个吗','先选模式图，再切到原位记录。比较同一视野对应的两种表达要回答的问题。',sketch,2);
  lesson("biology.picture-type-vs-object",'source-picture','记录位置还是说明结构','切换取景位置，找出保留边缘局部轮廓的记录，再查看概括图中新增的结构细节。',sketch,1);

  function proportional(first=0){
    return {controls:[R('横向显示',1,4,first?4:2,'倍'),R('纵向显示',1,4,2,'倍'),C('标尺',['隐藏','显示'])],
      limit:'原始模拟图中一格代表 1 μm。不同方向的拉伸可用于发现失真，不是实际细胞形态的变化。',
      view([x,y,h],u){
        const model=E(0,0,39,23,u.skin,wine,1.3)+E(8,0,11,11,u.nut,plum,1.1)+d(8,0,4,plum);
        return [frame(400,266)+at(210,123,g(model,'transform="scale('+x+' '+y+')"'))+
          (h?scale(210-10*x,246,20*x,'20 μm')+l(31,123-10*y,31,123+10*y,ink,3)+text(31,123-10*y-9,'20',ink,12):text(210,250,'标尺隐藏 · 不能直接读出长度',blue,15)),
          '显示宽高比 '+round(78*x/(46*y))+' · 初始宽高比 '+round(78/46),
          '核的原始轮廓是圆形，当前图中的横纵直径比为 '+x+' ∶ '+y+'。'+(x===y?'各方向同比缩放。':'各方向的缩放不同。'),
          '同时缩放标尺后，实际模拟宽度仍为 78 μm。'+(x===y?'轮廓比例被保留。':'横纵比例发生失真，横标尺不能直接用于纵向测量。')+'没有标尺和倍率依据的示意图不能当作精确的实物测量记录。'];
      }};
  }
  lesson("biology.north-r358-drawing-scale",'aspect','检查放大后有没有变形','分别拉动横、纵比例。让核重新成为圆形，核对细胞外缘的长宽比是否也同步恢复。',proportional,1);
  lesson("biology.suke-r354-models-not-scale-drawings",'diagram-size','给示意图找回尺度依据','先在没有标尺时改变图宽，再显示横纵标尺。为什么图面长度不能直接代替实物长度？',proportional,0);

  function embryo(){
    return {controls:[R('已完成轮次',0,3,2),C('显示大小',['小图','大图']),C('计数',['逐个描边','只看整体'])],
      limit:'示意早期卵裂的数量关系，外部轮廓近似固定。实际细胞不一定同步分裂，也不一定均匀等大。',
      view([n,k,h],u){
        const count=2**n,rad=74,shape=r(count,j=>at(0,0,
          (count===1?d(0,0,rad,u.cyt,wine,1.4):p('M0 0L74 0A74 74 0 0 1 '+74*Math.cos(2*Math.PI/count)+' '+74*Math.sin(2*Math.PI/count)+'Z',u.cyt,wine,1.6))+
          at(0,0,d(count===1?0:43,0,11,u.nut,plum),1,180/count),1,j*360/count));
        return [frame(400,266)+at(153,139,d(0,0,79,ivory,tan,2)+(h?d(0,0,74,u.cyt):shape),k?1.4:.8)+
          r(4,j=>tap(0,j,at(332,60+54*j,chip(0,0,111,'第 '+j+' 轮',j===n)))) ,
          '外轮廓 1 个 · 内部模型细胞 '+count+' 个 · '+(k?'放大显示':'缩小显示'),
          '保持轮次不变，只改变图像大小。再固定显示大小，比较各轮次内部边界。','同一外轮廓内，细胞从 1 到 2、4、8 个，模型中总体积没有随细胞数同比增加。图像放大只改变显示尺寸，不增加内部细胞。'];
      }};
  }
  lesson("biology.suke-r356-division-count-and-size",'cleavage','一组图变大代表细胞增多吗','先遮住内部边界，只换显示大小。再逐步打开描边，数完整分裂后有多少个细胞。',embryo);

  function cubeLab(){
    return {controls:[R('立方体边长',1,6,3,'格'),C('标记',['表面格','内部格']),R('分层展开',0,6,3,'格')],
      limit:'立方体是几何类比，突出表面积和体积的比例。实际细胞形状、交换方式和内部结构更复杂。',
      view([n,k,h]){
        const size=21,art=r(n,z=>r(n,i=>r(n,j=>{
          const outer=z===0||z===n-1||i===0||i===n-1||j===0||j===n-1;
          return at((j-i)*13,(i+j)*7-z*(size+h),
            fade(p('M0 0L-13 -7V7L0 14Z',outer?teal:ochre,ink,.6)+p('M0 0L13 -7V7L0 14Z',outer?jade:orange,ink,.6)+p('M0 0L-13 -7L0 -14L13 -7Z',outer?mint:gold,ink,.6),k&&outer?.16:1));
        })));
        return [frame(400,266)+at(124,164+(n-1)*(h+7)*.5,art)+
          text(312,61,'表面积')+text(312,93,6*n*n+' 平方格',jade,19)+text(312,151,'体积')+text(312,181,n**3+' 立方格',blue,19)+
          badge(210,249,316,'表面积 ÷ 体积 ≈ '+round(6/n)+' / 格'),
          '边长 '+n+' 格 · 表面积 '+6*n*n+' · 体积 '+n**3+' · 完全内部格 '+Math.max(0,n-2)**3,
          '透明外壳下只强调与六个外表面都不接触的格子。分层显示不改变原立方体的边长。','表面积为 6 × 边长²，体积为边长³。单位体积对应的表面积为 6 ÷ 边长。边长越大，该比值越小。表面格子的个数不能直接代替六个面的面积。'];
      }};
  }
  lesson("biology.north-r358-area-volume",'area-volume','从立方体外表面追到最内层','增大边长并展开分层。切到内部格，确认什么时候开始出现完全不接触外表面的格子。',cubeLab);

  function countControl(){
    return {controls:[R('观察时点',0,5,3),R('对照组停止增加的时点',1,4,2)],
      limit:'抽象计数模型只表现“按约束停止”和“未停止”的差别，不模拟真实生物过程，不能用于健康判断。',
      view([n,k]){
        const a=2**Math.min(n,k),q=2**n;
        return [frame(400,266)+[a,q].map((v,i)=>at(31+i*188,41,text(84,0,i?'未按时停止':'按时停止',jade)+
          r(32,j=>d(20+j%4*41,29+Math.floor(j/4)*21,8,j<v?(i?plum:teal):sky))+text(84,224,v+' 个符号'))).join(''),
          '第 '+n+' 时点 · 两侧相差 '+(q-a)+' 个符号',
          '改变对照组停止增加的时点，观察两侧从何时开始出现差异。','比喻强调数量增加受到调节。符号按固定倍数增加只是简化规则，不能据此预测真实组织的结构、发育时长或健康状况。'];
      }};
  }
  lesson("biology.pep7u-division-restraint-metaphor",'control-count','检验“停不下来”的数量比喻','控制观察时点和对照组的停止位置。比较两个模型在哪一轮出现数量差，列出它们没有表示的内容。',countControl);

  function evidence(start=0){
    return {controls:[C('已读资料',['植物记录','动物记录','两份对照'],start),C('图层',['个体线索','细胞层证据'])],
      limit:'图为课堂证据卡，不是历史原图。两份材料支持比较，不能由两例概括全部生物。',
      view([n,k],u){
        return [frame(400,266)+
          [0,1].map(i=>at(110+i*199,121,b(-89,-87,178,175,n===2||n===i?sky:'#e4e8ea',10)+
            (n===2||n===i?(k?(i?animal(0,0,u,.73):plant(0,0,u,.68)):i?animalSilhouette():lamina(0,69,.82)):text(0,4,'尚未查阅',blue))+
            text(0,119,i?'动物材料':'植物材料',jade))).join(''),
          (n===2?'两份资料':'单份记录')+' · '+(k?'细胞结构证据':'个体外形证据'),
          '先比较外形，再检查同一层次的细胞结构。选择“已读资料”可以暂时收起一类证据。','植物材料的发现不能单独替代动物材料的观察。两方面证据累积有助于形成关于细胞是动植物基本结构单位的认识。'];
      }};
  }
  function animalSilhouette(){
    return E(-12,16,46,31,peach,tan,2)+d(26,-7,22,peach,tan,2)+E(14,-37,7,26,peach,tan,2)+E(31,-38,7,23,peach,tan,2)+d(34,-8,4,ink)+d(-56,5,10,ivory,tan)+E(18,46,27,6,peach,tan);
  }
  lesson("biology.pep7u-cell-history-witness",'two-sources','让两类细胞证据并排出现','先看单独的植物材料，再加入动物材料。说明两类材料的共同结构为什么要在相同层次核对。',evidence,0);
  lesson("biology.pep7u-frog-ginkgo-units",'common-units','从外形差异回到共同结构','先看两种生物的个体线索，再展开细胞图。比较哪些共同结构无法由外观直接观察。',evidence,2);

})();
