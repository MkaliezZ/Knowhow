// All values are local to one ungraded illustration. Gas differences are
// qualitative. The anatomical drawings show connections, not relative sizes.
const lifeCards=(()=>{
  const {choose,range,ink,blue,teal,sky,mint,jade,gold,orange,ivory,ochre,paper,
    rect,dot,line,path,txt,place,pill,chip,repeat,tap,grip,drag,tree,card}=projectLabKit('life-lab');
  const cards={},red='#b33b50',rose='#ef8f87',sea='#387eae',lime='#8fc760',bark='#955c41';
  const oval=(x,y,w,h,c,s='none',sw=1)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+w+'" ry="'+h+'" fill="'+c+'" stroke="'+s+'" stroke-width="'+sw+'"/>';
  const arrow=(x,y,u,v,c=ink,w=2)=>line(x,y,u,v,c,w)+place(u,v,path('M1 0L-7-4V4Z',c),1,Math.atan2(v-y,u-x)*180/Math.PI);
  const rim=(x,y,r=13)=>dot(x,y,r,'none',ink,3)+dot(x,y,r-1,'none',gold,3);
  const leaf=(x,y,s=1,a=0,c=jade)=>place(x,y,path('M0 0Q-23-25 18-39Q31-9 0 0Z',c)+path('M0 0Q4-14 14-32M5-14L1-21M6-16L16-19','none',mint,1.5),s,a);
  const bubble=(x,y,n,c=jade)=>dot(x,y,11,c,paper,1.5)+txt(x,y+4,n,paper,12);
  function lesson(model,keys,title,prompt,controls,check,draw){
    const run=(root,result,id)=>{
      // An individual inquiry supplies a new question and a known state.
      // Card-only siblings still open the broader model.
      const kit=projectLabKit('life-lab');
      const start=lifeStart[id];
      if(start&&start.values.length!==controls.length)throw Error('Unexpected control count '+id);
      const specs=controls.map((control,i)=>({...control,start:start?.values[i]??control.start}));
      let previous=specs.map(spec=>spec.start);
      kit.lab(model,title,model,start?.question||prompt,specs,check,(values,show)=>{
        const frame=draw(values,show,previous);
        previous=values.slice();
        return frame;
      });
      kit.labs[model].run(root,result);
      const node=root.querySelector('.life-lab'),stage=node.querySelector('.project-stage');
      const fields=Array.from(node.querySelectorAll('.project-row'));
      const read=()=>fields.map(row=>{
        const input=row.querySelector('input');
        return input?input.valueAsNumber:Array.from(row.querySelectorAll('button')).findIndex(b=>b.getAttribute('aria-pressed')==='true');
      });
      const log=document.createElement('details'),head=document.createElement('summary'),image=document.createElement('div');
      log.className='life-log';
      head.textContent='对照上次观察';
      image.className='project-stage';
      const snapshot=document.createElement('button'),restore=document.createElement('button');
      const note=document.createElement('p');
      snapshot.type=restore.type='button';
      snapshot.textContent='记下这组条件';
      restore.textContent='恢复记录';
      log.hidden=true;
      let saved;
      snapshot.onclick=()=>{
        saved=read();
        note.textContent=specs.map(({name,labels,unit},i)=>name+' '+(labels?labels[saved[i]]:saved[i]+unit)).join(' · ');
        const frozen=stage.firstElementChild.cloneNode(true);
        frozen.querySelectorAll('[data-tap],[data-control]').forEach(group=>{
          group.removeAttribute('data-tap');group.removeAttribute('data-control');
        });
        frozen.querySelectorAll('.life-air').forEach(g=>g.remove());
        image.replaceChildren(frozen);
        log.hidden=false;log.open=true;
        snapshot.textContent='用当前条件更新记录';
      };
      restore.onclick=()=>fields.forEach((row,i)=>{
        const input=row.querySelector('input');
        if(input){input.value=saved[i];input.dispatchEvent(new Event('input'))}
        else row.querySelectorAll('button')[saved[i]].click();
      });
      log.append(head,note,image,restore);
      node.append(snapshot,log);
    };
    for(const k of keys.split('|')){
      if(cards[k])throw Error('Duplicate life activity '+k);
      cards[k]={model,title,run};
    }
  }
  const feel=(n,names)=>names.map((v,i)=>tap(0,i,chip(300,27+36*i,102,v,n===i))).join('');
  const channel=(p,color,active=true)=>path(p,'none',color,10)+(active?'<g class="life-stream">'+path(p,'none',paper,2)+'</g>':'');
  const stops=['右心室','肺动脉','肺部毛细血管','肺静脉','左心房','左心室','主动脉','组织毛细血管','腔静脉','右心房'];
  lesson('heart-loop','生物/血液循环|科学/血液对氧的运输','跟着一滴血走完两条循环',
    '拖动进度或点选心腔和血管。先猜血液在哪里得到氧，再切换观察指标。',
    [range('血流位置',1,10,2,'站'),choose('追踪',['氧气','二氧化碳','流向'])],'下一站在哪里？',([v,mode])=>{
      const i=v-1,sites=[[92,119],[47,62],[116,25],[201,62],[148,86],[148,119],[201,142],[116,177],[20,135],[92,86]];
      const rich=i>=3&&i<=6,lung=i===2,body=i===7,exchange=lung||body;
      const rising=mode===1?body:lung,level=mode===1?!rich:rich;
      const why=['右心室把血液泵进肺动脉','肺动脉离开心脏，这里的血含氧相对较少','氧由肺泡进入血液，二氧化碳由血液进入肺泡','肺静脉流回心脏，这里的血含氧相对较多','来自肺的血液进入左心房','左心室把血泵入主动脉','主动脉把血送往全身各处','氧由血液进入组织，组织产生的二氧化碳进入血液','腔静脉把血带回心脏','全身回流的血先到右心房'][i];
      let art=rect(7,7,218,186,'#fafffc',17)+rect(231,7,122,186,ink,17);
      const pipes=['M92 120H61Q47 120 47 105V40Q47 25 64 25H85','M148 25H178Q201 25 201 40V62Q201 85 180 85H148',
        'M148 120H181Q201 120 201 140V155Q201 177 180 177H148','M85 177H43Q20 177 20 154V109Q20 86 37 86H92'];
      // The bridge at the venous crossing separates the two blood paths.
      for(const j of [3,0,1,2]){
        if(!j)art+=path(pipes[j],'none',paper,15);
        art+=tap(0,[2,4,7,9][j],channel(pipes[j],j===0||j===3?sea:red,j===[0,0,1,1,1,2,2,3,3,3][i]));
      }
      art+=arrow(47,72,47,54,paper)+arrow(201,45,201,66,paper)+arrow(201,140,201,157,paper)+arrow(20,146,20,123,paper);
      for(const [n,y,label] of [[2,25,'肺'],[7,177,'组织']]){
        art+=tap(0,n+1,rect(78,y-14,76,28,y===25?'#fbd9cf':'#fdebbb',14,orange)+
          repeat(3,j=>path('M82 '+(y+7*j-6)+' q8 -6 17 0t17 0t17 0t17 0','none',j===1?rose:orange,1.4))+
          rect(98,y-12,36,24,ivory,9)+txt(116,y+5,label,ink,14));
      }
      art+=path('M120 69C58 34 43 119 120 156C202 107 176 40 120 69Z','#f2afa1','#9b4c43',2);
      for(const j of [0,4,5,9]){
        const [x,y]=sites[j];
        art+=tap(0,j+1,rect(x-23,y-15,46,30,x<120?blue:red,10,paper,1.2)+txt(x,y+5,stops[j],paper,13));
      }
      art+=arrow(92,96,92,108,gold)+arrow(148,96,148,108,gold);
      const [x,y]=sites[i];
      art+=i===0||i===4||i===5||i===9?rect(x-24,y-16,48,32,'none',10,gold,3):exchange?
        rect(77,y-15,78,30,'none',15,ink,2):rim(x,y,10)+dot(x,y,5,gold);
      let readout=mode===2?(['泵出','离心','交换','回心','流入','泵出','离心','交换','回心','流入'][i]):exchange?rising?'升高':'降低':level?'较高':'较低';
      art+=txt(292,30,'第 '+v+' 站',mint)+txt(292,56,stops[i],paper,16)+line(245,71,339,71,teal,1)+
        txt(292,95,['氧气含量','二氧化碳含量','血流方向'][mode],mint)+txt(292,126,readout,gold,23)+
        txt(292,155,'红色 · 富氧',paper,13)+txt(292,177,'蓝色 · 低氧',sky,13);
      return [art,(why.startsWith(stops[i])?'':stops[i]+'。')+why+'。颜色表示相对含氧量。','接下来到'+stops[(i+1)%10]+'。'+(exchange?'交换发生在毛细血管处。':'动脉把血带离心脏，静脉把血带回心脏。肺动脉和肺静脉是辨别命名依据的好例子。')];
    });
  lesson('breath','生物/肺通气与气体交换|科学/肺通气与气体交换|生物/呼吸道与换气','拖动膈，观察气流与气体交换',
    '拖动黄色把手模拟平静呼吸。点开肺泡或组织，比较氧和二氧化碳的去向。',
    [range('膈下移程度',0,10,4,'格'),choose('观察位置',['胸廓','肺泡','组织'])],'解释气流和扩散',([d,k],shown,[last])=>{
      const h=d*4,y=122+h;
      let art=path('M91 13Q91 34 70 35C17 43 8 74 13 165Q104 200 195 165C203 65 175 43 136 35Q116 34 116 13','#fce7d7','#bb805f',1.6);
      for(const sign of [-1,1]){
        const shape='M-7 75Q-9 34 -32 48Q-76 72 -76 149Q-52 '+(y-9)+' -6 '+(y-7)+'Z';
        const side=path(shape,'#e99286','#b44f54',1.6)+path('M0 51L-39 86M-17 67L-24 100M-39 86L-58 91M-39 86L-42 114','none',ivory,5)+
          repeat(4,j=>path('M-22 '+(43+j*20)+'Q-68 '+(46+j*20)+' -88 '+(95+j*16),'none','#b97e6f',1));
        art+='<g transform="translate(104,0) scale('+sign+',1)">'+side+'</g>';
      }
      art+=line(104,13,104,52,ink,16)+line(104,13,104,52,sky,12)+repeat(4,j=>line(99,18+j*8,109,18+j*8,teal,1.2))+
        path('M20 165Q104 '+(2*y-165)+' 188 165','none',jade,7)+txt(104,192,'膈',jade,15)+grip(104,y,0,4,true);
      if(!k){
        const big=d>5;
        art+=card(212,12,139,173)+txt(281,38,'胸廓容积示意')+
          rect(234,50,94,92,sky,8,ink)+rect(238,54,86,42+h,blue,5)+line(239,117,323,117,ivory,2,'4 4')+
          txt(281,79,'肺',paper,17)+txt(281,168,d===5?'参考位置':big?'较参考大':'较参考小',jade);
        if(d!==last)art+='<g class="life-air">'+arrow(130,d>last?8:38,130,d>last?38:8,blue,3)+txt(161,27,d>last?'吸气':'呼气',blue,13)+'</g>';
      }else{
        const a=k===1;
        art+=tap(1,k===1?2:1,card(210,9,143,178)+rect(217,17,129,46,a?sky:mint,18)+txt(281,45,a?'肺泡内':'组织细胞')+
          rect(217,129,129,50,'#ffe2d8',16)+repeat(4,i=>oval(234+i*31,161,11,5,red))+txt(281,149,'毛细血管')+
          arrow(239,a?63:127,239,a?127:63,jade,3)+arrow(315,a?127:63,315,a?63:127,ochre,3)+
          rect(224,85,31,22,paper)+txt(239,101,'O₂',jade)+rect(295,85,41,22,paper)+txt(315,101,'CO₂',ochre));
      }
      return [art,[(d===last?'向下移动膈模拟吸气，向上返回模拟呼气。':d>last?'刚才膈下移，胸廓容积增大，模拟吸气。':'刚才膈上移，胸廓容积减小，模拟呼气。')+'停住后气流会趋于停止。','氧从肺泡进入血液，二氧化碳从血液进入肺泡。','氧从血液进入组织，二氧化碳由组织进入血液。'][k],
        k?'交换依靠各气体在两侧的分压差。呼气时，肺泡和血液之间的氧扩散方向通常不会跟着反转。':'平静吸气时膈收缩下移，胸廓扩大，肺随之扩张，肺内气压暂时低于外界，空气进入。平静呼气过程相反。箭头表示刚才移动时的气流。'];
    });
  const stages=['花开','传粉','受精','结果'];
  lesson('flower-fruit','生物/开花、传粉与结果','剖开一朵花，追踪果实的来历',
    '点左图中的花药、柱头或子房。推到结果阶段，试着分清哪一层变成了果皮。',
    [range('发育阶段',1,4,2,'步'),choose('聚焦',['花药','柱头','子房壁','胚珠'],3)],'揭示发育关系',([v,k])=>{
      const n=v-1,fruit=n===3;
      const wall=fruit?'#de6849':'#519762',interior=fruit?'#ffe3a0':'#e0f0aa';
      let art=rect(7,7,181,186,'#fffaf2',14)+line(97,162,97,194,jade,9)+
        path('M97 165Q61 172 43 143Q79 146 97 165Q128 141 154 138Q144 165 97 165',jade);
      if(!fruit){
        for(const s of [1,-1])art+='<g transform="translate(97,0) scale('+s+',1)">'+
          path('M0 156C-50 137 -97 63 -74 32Q-46 50 -38 19Q-9 28 0 112Z','#ffc7c4','#d8797b',1.5)+
          path('M-14 148Q-54 92 -70 57M-10 133L-38 55','none','#e48b8f',1.6)+
          path('M-14 137Q-46 82 -46 68','none',ochre,3)+tap(1,0,oval(-47,61,11,18,gold,ochre)+
            repeat(5,j=>dot(-51+6*(j%2),49+j*6,2,ochre)))+'</g>';
        art+=rect(91,43,12,86,lime,5,jade)+tap(1,1,oval(97,44,18,7,teal,jade)+
          (n?repeat(4,j=>dot(86+7*j,36+(j%2)*2,4,gold,ochre)):''))+
          (n===1?path('M52 42Q65 18 87 32','none',ochre,2)+arrow(77,27,86,32,ochre):'');
      }
      art+=tap(1,2,oval(97,fruit?98:133,fruit?68:29,fruit?67:35,wall,jade,1.7)+
        oval(97,fruit?98:133,fruit?54:21,fruit?53:27,interior));
      const px=fruit?78:87,py=fruit?94:131;
      for(const x of [px,194-px]) art+=tap(1,3,oval(x,py,fruit?13:7,fruit?21:11,fruit?bark:ivory,ochre,1.5)+dot(x,py,fruit?6:3,n>=2?gold:teal));
      if(n===2)art+=path('M95 37L95 93Q95 105 87 110V129','none',ochre,2.2)+dot(87,131,3.3,orange);
      let [x,y]=[[50,61],[97,43],[fruit?157:122,fruit?105:132],[px,py]][k];
      if(!fruit||k>1) art+=rim(x,y,k===3&&fruit?23:15);
      const subject=[['花药','花粉从这里来'],['柱头','接住花粉'],['子房壁','发育成果皮'],['胚珠','发育成种子']][k];
      art+=card(194,8,159,184)+pill(273,32,104,'0'+v+'  '+stages[n])+
        txt(273,71,subject[0],ink,18)+arrow(273,82,273,100,ochre)+txt(273,122,subject[1],jade,16)+
        repeat(4,j=>tap(0,j+1,dot(220+35*j,161,15,j===n?gold:sky)+txt(220+35*j,166,j+1)));
      return [art,['在这朵两性花中，雄蕊的花药产生花粉，雌蕊下部的子房里有胚珠。','花粉已落到同种植物的柱头上。此时还无法确定是否完成受精。','图中花粉管通往胚珠。精子与卵细胞结合形成受精卵。','这里展示正常受精后的典型果实。花瓣和雄蕊等已凋落。'][n],
        subject.join('，')+'。子房整体发育成果实，其中的胚珠发育成种子，受精卵发育成胚。一枚子房里可以有多个胚珠。'];
    });
  lesson('germination','生物/种子萌发与幼苗|科学/种子萌发与幼苗|科学/种子发芽的条件','同一批菜豆，哪一粒先露出根？',
    '推进观察时间。左侧条件适宜，右侧只改一个条件。点开种子，辨认胚根和子叶。',
    [range('观察进程',0,3,2,'格'),choose('右侧条件',['相同','缺水','缺氧','温度过低','胚失活'],1),choose('视图',['外观','剖面'],1)],'比较两侧证据',([n,c,open])=>{
      const seed=(x,stage,b)=>{
        let a=rect(x-82,8,164,184,b?'#fff9e7':'#f7fffb',16)+txt(x,29,b?['相同条件','缺水','缺氧','温度过低','胚失活'][c]:'适宜条件',b?ochre:jade,15)+
          rect(x-74,115,148,47,'#e3c8a9',11)+repeat(11,i=>dot(x-64+i*12,122+6*(i%5),2,bark));
        if(stage>1){
          a+=path('M'+x+' 108q-14 15 2 '+(stage===3?48:27),'none',paper,5);
          if(stage===3)a+=line(x-3,126,x-19,137,paper,3)+line(x-2,137,x+12,147,paper,3)+line(x,115,x,72,jade,5)+leaf(x,74,.72,-75)+leaf(x,74,.8,27);
        }
        const bean=path('M-15 13C-55-2 -14-39 19-19Q44-4 23 15Q11 25 0 12Q-7 6 -15 13Z',open?'#ffebad':bark,bark,2.6)+
          (open?path('M-15 9Q-7-9 10 1Q3-3 1 10','none',jade,4)+dot(-14,8,4,teal):path('M-11 8Q-6 4 1 9','none',ivory,4));
        a+=tap(2,1-open,place(x+9,stage===3?93:102,bean,stage===3?.72:stage?1.16:1));
        if(open&&stage<3)a+=txt(x+34,60,'子叶',ochre,13)+line(x+32,65,x+24,83,ochre,1.5)+txt(x-48,86,'胚根',jade,13)+line(x-35,90,x-9,109,jade,1.4);
        return a+txt(x,182,['未露根','吸水膨胀','胚根伸出','幼苗展开'][stage],ink);
      };
      const actual=c===0?n:c===1?0:Math.min(1,n);
      return [seed(92,n,false)+seed(268,actual,true),'左侧'+['未露根','吸水','露根','展开幼叶'][n]+'，右侧'+['未露根','吸水','露根','展开幼叶'][actual]+'。这是示意序列，格数不代表固定天数。',
        ['相同条件提供参照。实际种子之间还会有个体差异。','比较中只缺水，支持水是萌发条件之一。','种子可以吸水，却因氧气不足难以正常萌发。','温度太低时，种子可能暂时不萌发。','失活的胚即使吸水也不能长成幼苗。'][c]+'要推断整批的发芽率，需要观察多粒种子。'];
    });
  lesson('vascular','生物/植物的水分运输|生物/木质部与韧皮部|生物/根、茎、叶的分工|科学/植物的水分运输|科学/根、茎、叶的结构与作用|生物/植物器官与生长|科学/植物器官与生长',
    '打开茎，追踪水和糖的去向','点叶片、茎或根。切换运送的物质，再把茎的截面放大，观察两条不同的通道。',
    [choose('观察',['根','茎','叶'],1),choose('追踪',['水和无机盐','叶制造的糖']),choose('切面',['纵切','横切'])],'判断运输方向',([k,s,c])=>{
      const root=path('M86 136Q89 153 77 183M84 151Q61 152 46 174M80 168L67 179M85 158Q116 153 137 178M83 163Q98 165 105 184','none',ivory,4);
      let art=rect(7,7,158,186,sky,14)+rect(7,137,158,56,'#b18163',13)+
        dot(32,31,14,gold)+tap(0,0,root+rect(28,143,113,44,'transparent'))+tap(0,1,line(86,140,86,43,jade,12))+
        tap(0,2,leaf(86,46,1,-34)+leaf(86,74,1.22,-79)+leaf(86,70,1.32,32)+leaf(86,103,1.2,41)+leaf(86,114,1,-85))+
        channel(s?'M126 39L91 67V150L120 168':'M54 168L81 146V68L53 51',s?ochre:blue)+
        arrow(s?91:81,s?89:117,s?91:81,s?117:89,paper,2)+rim(86,[161,106,49][k],19);
      const headings=['根 · 吸收或储存','茎 · 运输','叶 · 制造与散失'];
      art+=card(172,8,180,184)+txt(262,31,headings[k],ink,16);
      if(c)art+=dot(262,103,57,jade)+dot(262,103,49,s?gold:'#ebd19b')+dot(262,103,39,s?'#e6ece0':sea)+dot(262,103,14,ivory)+
        repeat(14,j=>place(262,103,oval(0,-28,4,9,sky,blue),1,j*360/14))+
        rim(262,s?58:75,9);
      else for(const j of [0,1]){
        const x=224+j*77,color=j?ochre:blue;
        art+=tap(1,j,rect(x-25,43,50,116,j?'#f8daa0':sky,9,j===s?color:mint,j===s?3:1)+
          repeat(4,i=>line(x-20,54+i*30,x+20,54+i*30,color,2,j?'3 6':'5 30'))+
          (s===j?arrow(x,j?65:136,x,j?136:65,color,4):'')+txt(x,181,j?'筛管':'导管',color));
      }
      if(c)art+=txt(262,181,s?'外侧韧皮部 · 筛管':'内侧木质部 · 导管',s?ochre:blue,14);
      return [art,(s?['这株植物的根正在储存从叶运来的有机物。','叶制造的糖经韧皮部中的筛管运往需要的部位。','成熟叶制造糖，向生长或储存部位输出。']:['根毛扩大与土壤溶液的接触面积，有利于吸收水和无机盐。','根吸收的水和无机盐沿木质部中的导管向上运输。','水沿叶脉到达叶片，大部分吸收的水最终以水蒸气形式散失。'])[k],
      s?'图中根是接收端。新芽也能成为接收端，糖的运输方向取决于制造和消耗、储存的位置。':'切面采用典型木本双子叶植物茎的简图。蒸腾作用为向上运水提供重要动力，无机盐不会随水蒸气一起散失。'];
    });
  lesson('stoma','生物/气孔与保卫细胞|生物/植物的水分收支','调节保卫细胞，观察水分收支',
    '拖动滑块开合气孔，寻找水分收支平衡的一组条件。再把根吸水量调小。',
    [range('气孔开度',0,6,4,'格'),range('根吸水量',0,6,3,'格')],'解释水分去向',([a,b])=>{
      let art=rect(7,8,195,184,'#b3d89c',16)+repeat(4,i=>repeat(3,j=>rect(11+j*63,11+i*45,61,42,'#d7eec0',15,'#89c485')))+
        oval(104,101,40,70,'#264755');
      for(const sign of [-1,1]){
        art+='<g transform="translate(104,102) scale('+sign+',1)">'+path('M0-68C-85-68 -85 68 0 68Q'+(-a*9)+' 0 0-68Z','#81be65',jade,2.8)+
          repeat(6,i=>oval(-25-24*Math.sin(Math.PI*i/5),-54+i*22,5,7,jade))+oval(-41,0,6,10,ivory,teal)+'</g>';
      }
      art+=card(209,8,144,184)+txt(281,31,'同一段时间')+repeat(2,i=>{
        const value=i?a:b,x=250+60*i;
        return rect(x-17,45,34,95,sky,6)+rect(x-17,140-15*value,34,value*15,i?orange:sea,5)+txt(x,159,i?'散失':'吸收');
      })+txt(281,182,'净变化 '+(b>a?'+':'')+(b-a)+' 格',ink);
      return [art,'水分收支示意。吸收 '+b+' 格，散失 '+a+' 格，植株中水分'+(a===b?'暂时持平':a>b?'减少':'增加')+'。',
        '一对保卫细胞的形状改变会调节气孔开度。图中固定外界条件、忽略其他失水途径，用格数演示收支。真实蒸腾量还受湿度、光照等因素影响。'];
    });
  const cell=(x,y,r=13,kind=0)=>place(x,y,(kind===1||kind===3?rect(-12,-11,24,22,kind===3?'#ffd8b8':'#bcdd8d',4,jade,1.5):
    kind===2?oval(0,0,22,7,rose,red):dot(0,0,12,'#fbe1c2',ochre,1.5))+
    (kind===1?repeat(4,i=>dot(i%2?8:-8,i<2?6:-6,2.1,jade)):kind===2?repeat(5,i=>line(-11+i*5,-4,-11+i*5,4,'#f8c7c3',1.4)):'')+
    dot(0,0,4.7,blue)+dot(-1,-1,1.6,sky),r/12);
  lesson('cell-fates','生物/细胞分裂与分化|科学/细胞分裂与分化|生物/细胞与生命活动','把细胞的数目、大小和功能分开看',
    '先让起始细胞连续分裂，再单独改变大小或指定细胞的功能。比较显微视野和右侧计数。',
    [range('分裂轮数',0,4,2,'轮'),range('相对大小',1,3,2,'级'),choose('分化示意',['未指定','收缩功能','覆盖功能'])],'核对发生了哪种变化',([n,v,k])=>{
      const count=2**n,cols=2**Math.ceil(n/2),rows=count/cols;
      let art=rect(6,7,203,186,'#184350',18)+repeat(30,i=>dot(22+(i*47)%176,17+(i*71)%161,i%2?.8:1.3,'#3f7382'));
      art+=repeat(count,i=>{
        const x=107+(i%cols-(cols-1)/2)*(k===1?46:k===2?14+v*6:43),y=99+(Math.floor(i/cols)-(rows-1)/2)*(k===2?13+v*6:40);
        return tap(2,(k+1)%3,cell(x,y,k===1?5+v*2:7+v*3,k===1?2:k===2?3:0));
      });
      // Epithelial cells are drawn without the plant pigment markers.
      art+=card(217,7,136,186)+txt(285,32,'细胞数')+txt(285,67,count+' 个',jade,26)+
        repeat(5,i=>tap(0,i,rect(228+i*24,126-2**i*2.8,17,2**i*2.8,i===n?teal:sky,3)+txt(236+i*24,144,i,i===n?jade:ink,13)))+
        txt(285,174,'横轴 · 分裂轮数',ink,13);
      return [art,'从 1 个细胞开始，每轮全部一分为二，完成 '+n+' 轮后有 '+count+' 个。'+['大小可以独立调整。','有收缩功能的细胞呈细长形。','覆盖细胞彼此靠拢排列。'][k],
        '数量增加看分裂，单个体积增大看生长，结构和功能出现稳定差异看分化。为便于分开比较，图中各变量可独立调节。真实细胞的生长、分裂和分化受调控。'];
    });
  lesson('cell-layers','生物/生物体的结构层次|科学/生物体的结构层次|生物/器官系统的协作','在细胞和个体之间变焦',
    '点击右侧层次，跟随一片叶或一颗心脏，找出动植物结构层次的差别。',
    [range('结构层次',1,5,3,'层'),choose('标本',['开花植物','人体'])],'找出中间缺少的一层',([v,a])=>{
      const names=a?['心肌细胞','肌肉组织','心脏','循环系统','人体']:['叶肉细胞','叶肉组织','叶','植株'];
      const k=Math.min(v,names.length)-1;
      const heart=place(106,96,path('M-39 -34C-64-18 -31 41 21 57Q62 8 40-39Q19-52-8-37Z',rose,red,2)+
        path('M12 20V-36Q10-67-19-58V-43','none',red,12)+path('M-33-64V-22L27-44','none',sea,11)+
        path('M-28 -8Q2-10 8 16L25 24M2 5L-10 23','none',red,3));
      const whole=path('M107 58V119M75 109L82 62L107 58L132 62L139 109M90 162L97 117L117 117L124 162','none','#d7a992',19)+dot(107,32,18,'#d7a992')+
        rect(87,53,40,65,'#e5ba9e',12);
      const plant=line(106,144,106,39,jade,6)+leaf(106,55,1,-51)+leaf(106,86,1.25,27)+leaf(106,105,1.17,-92)+leaf(106,131,1.25,35)+
        path('M106 144L109 161M106 144L87 159M106 144L123 156','none',bark,3)+repeat(5,i=>place(106,37,oval(0,12,8,13,rose,red),1,72*i))+dot(106,37,10,gold);
      let art=rect(7,7,197,186,paper,15)+tap(0,k===names.length-1?1:v+1,[
        cell(106,92,39,a?2:1),repeat(12,i=>cell(106+((i%3)-1)*(a?56:34),91+(Math.floor(i/3)-1.5)*(a?19:29),a?14:16,a?2:1)),
        a?heart:leaf(80,152,3.1,0,'#5da653'),a?whole+path('M103 39V115L88 156M103 69L76 105M111 39V115L126 156M111 69L138 105','none',red,3)+
          path('M98 39V114L83 154M98 62L72 102M116 39V115L131 155M116 62L142 105','none',blue,3)+dot(110,76,8,red):plant,whole][k])+
        txt(106,182,names[k],jade,16);
      art+=['细胞','组织','器官',...(a?['系统']:[]),'个体'].map((s,i)=>tap(0,i+1,chip(282,25+37*i,125,s,i===k))).join('');
      return [art,['一个细胞是基本的结构和功能单位。','结构和功能相近的细胞及其间质组成组织。','器官包括多种组织。例如叶有表皮、叶肉和叶脉，心脏也有多种组织。',a?'心脏与血管等共同参与血液循环。':'根、茎、叶等器官共同组成植株。','多个系统协调配合，维持人体的生命活动。'][k]+(!a&&v===5?'开花植物在第 4 层已到个体。':''),
        '开花植物按细胞、组织、器官、个体来描述。人体在器官与个体之间还有系统这一层次。不同层次的示意图没有按同一比例绘制。'];
    });
  lesson('elbow','生物/骨、关节与运动|生物/动物的运动结构','屈肘时，哪块肌肉在牵拉？',
    '拖动腕部的黄点，再单独显示肌肉或骨。对比主动屈肘和主动伸肘时的主要动力。',
    [range('屈曲角度',0,135,70,'°',5),choose('主动动作',['屈肘','伸肘']),choose('显示',['全部','骨与关节','肌肉'])],'解释为什么需要两组肌肉',([d,b,k])=>{
      const a=-d*Math.PI/180,x=149+104*Math.cos(a),y=151+104*Math.sin(a);
      const ins=[149+30*Math.cos(a),151+30*Math.sin(a)];
      const bone=(x,y,X,Y)=>line(x,y,X,Y,'#ab8c66',15)+line(x,y,X,Y,ivory,12)+dot(x,y,10,ivory,bark)+dot(X,Y,10,ivory,bark);
      let art=rect(7,7,254,186,paper,16)+line(149,151,253,151,teal,2,'5 5')+
        path('M192 151A43 43 0 0 0 '+(149+43*Math.cos(a))+' '+(151+43*Math.sin(a)),'none',teal,2);
      if(k!==2)art+=bone(32,151,149,151)+bone(149,151,x,y);
      const muscle=(from,to,thickness,active)=>{
        const length=Math.hypot(to[1]-from[1],to[0]-from[0]),turn=Math.atan2(to[1]-from[1],to[0]-from[0])*180/Math.PI;
        return place(...from,line(0,0,length,0,bark,4)+oval(length/2,0,length*.39,thickness,active?red:rose,red)+
          repeat(3,j=>line(length*.25,3*j-3,length*.75,3*j-3,'#f7b89f',1)),1,turn);
      };
      if(k!==1)art+=muscle([26,134],ins,8+d*.06,!b)+muscle([30,165],[152,169],15-d*.05,b)+
        path('M152 169Q165 159 '+(149-9*Math.cos(a))+' '+(151-9*Math.sin(a)),'none',bark,4);
      art+=dot(149,151,6,gold,ink,2)+drag(0,dot(x,y,12,gold,ink,2)+dot(x,y,21,'transparent'),-1.4)+
        txt(62,30,d+'°',jade,21)+txt(313,38,'主要动力')+tap(1,0,rect(270,54,84,44,b?paper:red,9)+txt(312,81,'肱二头肌',b?ink:paper))+
        tap(1,1,rect(270,108,84,44,b?red:paper,9)+txt(312,135,'肱三头肌',b?paper:ink))+
        txt(312,179,b?'伸肘':'屈肘',jade,16);
      return [art,'以伸直为 0°，当前屈曲 '+d+'°。向左拖动增加屈曲角度。红色标出所选动作的主要动力肌。',
        (b?'主动伸肘时肱三头肌收缩，牵动前臂伸直。':'主动屈肘时肱二头肌等收缩，牵动前臂弯曲。')+'骨骼肌通过肌腱牵拉骨，围绕关节运动。角度相同，动作方向可以不同，图中只示意主要肌群。'];
    });
  const animals=['鲫鱼','青蛙','麻雀','蝙蝠'];
  const observe=(i,x,y,s=1)=>place(x,y,[
    path('M-36 0Q-10-32 28-5L43-18L38 0L43 16L28 5Q-10 30-36 0Z',sea,blue,1.4)+
      path('M-17-10Q-6 0-17 10M0-10L14-17L19-9','none',sky,2)+dot(-23,-3,3,ink),
    oval(0,1,26,16,lime,jade)+repeat(2,j=>place(j?11:-11,-10,dot(0,0,9,lime,jade)+dot(0,0,4,ink)))+
      path('M-15 5L-31 20H-16M15 5L31 20H16','none',jade,5)+path('M-11 2Q0 8 11 2','none',jade,2),
    line(-1,6,3,20,bark,2)+line(10,7,14,20,bark,2)+path('M-4-6L34-6L23 5L0 13Z',bark)+
      oval(-2,0,22,14,'#c79a68',bark)+dot(-17,-11,11,bark)+dot(-20,-14,2,paper)+
      path('M-26-14L-36-8L-24-8Z',gold)+path('M-8-6Q-5 16 24 4Q12-8-8-6',ivory,bark),
    path('M-3-4Q-25-30-44-12Q-33-12-34 4Q-24-4-18 11Q-10 3-4 16L4 16Q9 4 18 12Q23-3 34 4Q33-12 44-12Q25-30 3-4Z',blue,ink)+
      path('M-8 8L-9-17L0-10L9-17L8 8L0 18Z',ink)+dot(-4,-5,1.4,ivory)+dot(4,-5,1.4,ivory)
  ][i],s);
  lesson('animal-key','生物/生物分类|生物/分类检索表|科学/生物分类|科学/可观察的特征与分类','用特征筛掉不符合的动物',
    '先选一个线索，再补第二条。试着只凭会飞找到蝙蝠，再把没看清的线索设为未知。',
    [choose('成体能飞',['未知','能','不能'],1),choose('体表覆盖',['未知','羽毛','毛发','鳞片','裸露']),choose('成体用鳃',['未知','是','否'])],'验证哪些线索有效',([a,b,c])=>{
      const flags=animals.map((_,i)=>(!a||a===(i>1?1:2))&&(!b||b===[3,4,1,2][i])&&(!c||c===(i===0?1:2)));
      const list=animals.filter((_,i)=>flags[i]);
      let art=repeat(4,i=>place(i%2?271:89,i<2?49:148,
        tap(1,[3,4,1,2][i],rect(-82,-44,164,89,flags[i]?paper:'#d6e4e3',12,flags[i]?jade:'#afc9c8',flags[i]?2:1)+
        '<g opacity="'+(flags[i]?1:.42)+'">'+observe(i,0,-11,1.2)+'</g>'+txt(0,34,animals[i]+' · '+['鳞片','裸露','羽毛','毛发'][i],flags[i]?jade:'#4e6b75',14)+
        bubble(-62,-25,flags[i]?'✓':'×',flags[i]?jade:'#607a84'))));
      return [art,'四种成体中'+(list.length?'还剩 '+list.length+' 种符合条件，分别是'+list.join('、')+'。':'没有符合所有线索的。检查是否把未知误当作否。'),
        '在这四种动物里，飞行能力无法把麻雀和蝙蝠分开。加入羽毛或毛发的观察才能区分。检索只对列出的候选范围负责。'];
    });
  const plants=['苔藓','蕨','松','桃'];
  lesson('plant-key','生物/植物类群的区别|科学/植物类群的判别','看叶背、球果和果实给植物归类',
    '点击标本，打开它的结构特写。找找哪些依靠孢子繁殖，谁的种子有果皮包被。',
    [choose('标本',plants,1),choose('镜头',['整株','结构特写'],1),choose('判断',['孢子植物','裸子植物','被子植物'])],'核对分类依据',([i,n,b])=>{
      const fern=repeat(7,j=>place(0,-13*j,leaf(0,0,.65-j*.045,30)+leaf(0,0,.65-j*.045,-83)))+line(0,-91,0,27,jade,3);
      const moss=repeat(5,j=>place((j-2)*19,31,leaf(0,0,.68,-62)+leaf(0,0,.58,41)+line(0,0,3,-36-(j%3)*8,jade,2)+oval(3,-42-(j%3)*8,5,8,bark)));
      const pine=rect(-6,-9,12,49,bark)+repeat(3,j=>place(0,-j*22,path('M-50 8L0-54L50 8Z',j%2?'#408556':jade),1-j*.11));
      const peach=rect(-5,-12,11,52,bark)+repeat(6,j=>place(0,-33,place(30,0,dot(0,0,28,'#76af61')+dot(-4,-8,9,rose,red)),1,60*j));
      const art=rect(6,6,200,188,paper,15)+tap(1,1-n,dot(106,90,78,'#ecf5ea',mint,3)+
        (n?place(106,93,[
          line(0,0,0,66,jade,5)+oval(0,-8,28,39,bark,ochre)+oval(0,-10,21,27,ivory)+repeat(18,j=>dot(Math.sin(j*2)*13,Math.cos(j*3)*18-10,2.6,ochre)),
          place(-24,51,leaf(0,0,2.85),1,0)+repeat(5,j=>dot(18-j*7,-36+j*17,5,bark,gold)+dot(-1-j*7,-42+j*17,4,bark,gold)),
          path('M-18 58Q-45-48 14-58Q78-50-18 58',bark)+oval(0,-11,15,26,gold,ochre)+oval(22,-20,10,21,ivory,ochre),
          dot(0,0,56,rose,red)+dot(0,0,48,'#ffe8ac')+oval(0,0,23,32,bark)+oval(0,0,13,24,ivory)
        ][i]):place(106,i===1?124:113,[moss,fern,pine,peach][i])))+txt(106,186,n?['孢蒴与孢子','叶背的孢子囊群','种鳞和种子','果皮和种子'][i]:plants[i],jade)+feel(i,plants)+txt(300,184,'点图切换镜头',ink,13);
      return [art,['苔藓的孢蒴中能产生孢子。典型苔藓有假根，没有真正的根。','蕨有真正的根、茎、叶。叶背褐色的小点是一群孢子囊，内有许多孢子。','松的种子着生在种鳞上，没有果皮包被。球果的名字有“果”，但它不是真正的果实。','桃的果皮包被种子，坚硬的桃核外壳也属于果皮的一部分。'][i],
        (b===[0,0,1,2][i]?'判断正确。':'再看看特写。')+plants[i]+'属于'+['孢子植物','孢子植物','裸子植物','被子植物'][i]+'。先看有无种子，再查种子外有没有果皮。'];
    });
  lesson('richness','生物/物种数与个体数|生物/生物多样性|生物/物种分布与观察范围|科学/生物多样性|生物/样方估计与代表性','把两片样地的记录合起来',
    '点样地图选择调查范围。只增加同一种，再引入一种未见过的动物，比较两次计数。',
    [choose('范围',['甲','乙','合并'],2),range('甲地新增麻雀',0,4,2,'只'),choose('乙地蝙蝠',['未记录','记录到'])],'核对合并名录',([k,n,b])=>{
      const animalsA=[1,1,2,...Array(n).fill(2)],animalsB=[0,0,2,2,...(b?[3]:[])];
      const ids=k<2?[animalsA,animalsB][k]:animalsA.concat(animalsB),unique=new Set(ids);
      let art=[animalsA,animalsB].map((group,i)=>place(91+i*178,73,tap(0,i,rect(-83,-67,166,139,k===i||k===2?paper:'#cde0dd',13,k===i||k===2?jade:mint,2)+
        txt(0,-44,(i?'乙':'甲')+' · '+group.length+' 只',jade)+rect(-74,26,148,37,sky,10)+
        group.map((v,j)=>observe(v,-48+48*(j%3),-25+31*Math.floor(j/3),.5)).join('')))).join('');
      art+=tap(0,2,rect(8,152,344,42,ink,10)+txt(89,179,unique.size+' 种  '+ids.length+' 只',gold,17)+
        txt(241,179,[...unique].map(i=>animals[i]).join(' '),paper,13));
      return [art,'本次记录有 '+unique.size+' 种、'+ids.length+' 只。假定两地调查同时进行，个体没有被重复记录。',
        '麻雀在两张名录中都出现，合并时物种只算一次。发现新物种才会增加记录的物种数。一次未记录到，无法证明当地不存在。'];
    });
  lesson('phylogeny','生物/演化与共同祖先','转动分支，看亲缘关系会不会变',
    '点选两条末端支系，沿高亮线往回找。调换分支的上下位置，再看共同节点。',
    [choose('第一条',['人','黑猩猩','大猩猩']),choose('第二条',['人','黑猩猩','大猩猩'],1),choose('分支方向',['原图','翻转近端','翻转整支'])],'为什么不能按左右远近判断？',([a,b,f])=>{
      const names=['人','黑猩猩','大猩猩'],y=[[33,89,145],[89,33,145],[145,89,33]][f];
      const m=(y[0]+y[1])/2,r=(m+y[2])/2,same=a===b,near=a!==2&&b!==2;
      const branch=(x,u,i)=>tap(1,i,path('M'+x+' '+u+'V'+y[i]+'H253','none',i===a||i===b?jade:'#8bb0af',6)+chip(300,y[i],98,names[i],i===a||i===b));
      let art=line(16,r,72,r,ink,5)+path('M72 '+r+'V'+m+'H178','none',near?'#8bb0af':jade,6)+
        branch(178,m,0)+branch(178,m,1)+branch(72,r,2)+dot(72,r,7,ink)+dot(178,m,7,ink)+
        (same?'':rim(near?178:72,near?m:r,12))+arrow(23,179,253,179,ink)+txt(39,195,'较早',ink,12)+txt(247,195,'现代',ink,12);
      return [art,same?'选两个不同的支系寻找共同祖先。':names[a]+'和'+names[b]+'的最近共同祖先用黄圈标出。'+(near?'它们在图中较晚分开。':'它们在图中较早分开。'),
        '三条末端都代表现代类群。人和黑猩猩共享更近的共同祖先，转动分支不改变节点连接。横向只表示先后，没有标注实际年代。'];
    });
  lesson('eye-focus','生物/感觉器官与神经|科学/感觉器官与神经|生物/瞳孔与晶状体','让入眼的光聚在视网膜上',
    '用平行光模拟远处物体。拖动黄色焦点，再改变眼球前后径。缩小瞳孔，观察透过的光束。',
    [range('焦距示意',85,165,108,'格'),range('晶状体到视网膜',95,150,130,'格'),range('瞳孔半径',7,30,23,'格')],'核对成像和视觉',([f,d,h])=>{
      const x=115+d,fx=115+f,blur=Math.abs(h*(1-d/f));
      let art=rect(6,6,348,188,'#103343',15)+path('M'+(x-8)+' 98L317 141','none','#c8a16f',21)+
        oval((x+62)/2,93,(x-62)/2,77,'#ffe7c9','#dd9b74',4)+oval((x+62)/2,93,(x-62)/2-8,69,'#fbf9ec')+
        path('M98 53Q43 92 98 133','none',sky,5)+line(95,55,95,93-h,jade,7)+line(95,93+h,95,132,jade,7)+
        oval(115,93,7+(165-f)/8,42,'#99dae0',blue,2)+line(x,58,x,130,red,4)+line(17,93,310,93,teal,1,'4 4');
      for(const t of [-1,-.5,0,.5,1]){
        art+=path('M14 '+(93+h*t)+'H115L'+(Math.max(fx,x)+5)+' '+(93+h*t*(1-(Math.max(f,d)+5)/f)),'none',ochre,1.8);
      }
      art+=line(x,93-blur,x,93+blur,gold,4)+grip(fx,93,0,1)+txt(62,31,'平行光',ivory)+txt(115,152,'晶状体',blue,13)+
        line(x,133,x+19,154,paper,1.4)+txt(x+21,174,'视网膜',paper)+txt(69,179,'光斑半径 '+blur.toFixed(1),gold,13);
      return [art,'焦点在视网膜'+(f===d?'上':f<d?'前':'后')+'。'+(f===d?'几何光斑最小。':'尝试把焦距调到 '+d+' 格。'),
        '在简化薄透镜模型中，焦距控制会聚位置，孔径影响光束宽度。视网膜感受光刺激，视觉在大脑相应区域形成。格数只用于演示。'];
    });
  lesson('glucose-route','生物/消化与吸收|生物/小肠的吸收面积|科学/消化与吸收','跟随一口饭，打开小肠内壁',
    '沿图点击消化道，分开追踪淀粉的变化和消化液的来源。放大小肠，对比内壁轮廓。',
    [choose('位置',['口腔','食管','胃','小肠','大肠'],3),choose('观察',['淀粉','分泌物','吸收'],2),range('示意绒毛',0,7,5,'个')],'核对消化与吸收',([i,q,n])=>{
      let art=rect(6,7,156,186,'#fff8eb',14)+tap(0,1,line(82,28,82,63,bark,13))+
        tap(0,0,oval(78,21,18,9,rose,red,2))+tap(0,2,path('M77 52Q82 72 104 56C143 48 129 108 69 94L60 106Q37 80 75 78Q69 72 77 52Z',rose,red,1.5))+
        path('M20 58Q32 38 73 58Q64 76 20 84Z',bark)+
        tap(0,4,path('M38 161V127Q38 113 53 113H117Q133 113 133 130V152Q133 176 93 172V188','none','#ac6e58',14))+
        tap(0,3,path('M57 100L60 128H111Q125 136 110 142H59Q45 152 63 156H99','none','#e99c70',10)+
          path('M99 156Q81 167 38 156','none','#e99c70',8));
      const site=[[78,22],[82,42],[98,77],[86,141],[132,141]][i];
      art+=rim(...site,14)+card(169,7,184,186)+txt(261,30,'小肠内壁 · 示意',ink)+
        rect(182,123,158,48,'#ffe2ce',9)+line(185,151,337,151,red,7);
      const w=154/(n||1);
      for(let j=0;j<n;j++){
        const x=185+(j+.5)*w;
        art+=path('M'+(x-10)+' 128Q'+(x-11)+' 57 '+x+' 57Q'+(x+11)+' 57 '+(x+10)+' 128','#ffe2ce',bark,1.4)+
          path('M'+(x-4)+' 151V96Q'+x+' 77 '+(x+4)+' 96V151','none',red,2);
      }
      if(!n)art+=line(184,123,338,123,bark);
      art+=repeat(7,j=>dot(191+j*23,46,4,jade))+txt(261,187,'红色 · 血管',red,13);
      const p=[['口腔中淀粉开始被分解。','食管把食团送到胃。','胃主要参与蛋白质的初步消化。','淀粉的消化产物在小肠内进一步分解为葡萄糖。','大肠的主要工作不包括分解淀粉为葡萄糖。'],
      ['唾液腺分泌唾液，经导管流入口腔。','食团沿食管下行。','胃腺在胃壁内，分泌胃液。','胰液和胆汁等进入小肠，食物不会穿过胰腺和肝脏。','大肠可吸收部分水和无机盐。'],
      ['咀嚼把食物变小，与营养物质进入血液不同。','食管的作用主要是输送。','胃可吸收少量水等物质。','葡萄糖穿过小肠上皮，进入绒毛内的毛细血管。','部分剩余水分在大肠中被吸收。']][q][i];
      return [art,p,'消化把大分子分解成可吸收的小分子，吸收指这些物质进入体内。图中在同样宽度的内壁上增加绒毛，接触面积随之增大。0 个表示用于比较的平面。'];
    });
  lesson('food-label','生物/营养成分与膳食|科学/营养成分与膳食|生物/类别、计数与含量','换算两份食物里的营养成分',
    '两种食品的标签都按每 100 克标注。调整实际份量，试试能否让蛋白质摄入量相同。',
    [range('甲食品',0,250,150,'克',25),range('乙食品',0,250,100,'克',25),choose('成分',['蛋白质','脂肪','碳水化合物'])],'核对标签与实际份量',([a,b,k])=>{
      const u=[4,8,24][k],v=[6,4,12][k],l=u*a/100,r=v*b/100;
      const art=repeat(2,i=>{
        const g=i?b:a;
        return place(0,i?87:0,rect(7,8,346,82,paper,10)+rect(21,20,49,57,i?jade:blue,6)+
          rect(21,19,49,8,gold,3)+txt(45,58,i?'乙':'甲',ivory,20)+txt(85,35,'每 100 克含 '+(i?v:u)+' 克',ink,14,'start')+
          txt(331,35,g+' 克',ink,15,'end')+rect(87,51,239,15,sky,7)+rect(87,51,g*.95,15,i?teal:sea,7)+grip(87+g*.95,58,i,.95));
      })+txt(180,195,'该成分合计 '+(l+r)+' 克',ink);
      return [art,'示例标签。甲含 '+l+' 克，乙含 '+r+' 克，'+(l===r?'含量相同。':'相差 '+Math.abs(l-r)+' 克。'),
        '每 100 克的标示值乘以实际克数再除以 100。这里的条长代表食物份量。一次进食中的单一成分不足以说明长期膳食是否均衡。'];
    });
  lesson('fossil-column','生物/化石与演化证据|生物/地质年代与演化时间轴','逐层打开岩层，核对化石记录',
    '点选没有倒转或错断的地层。缩小采样范围，再看某层没找到化石能说明什么。',
    [range('自下而上',1,4,2,'层'),choose('采样范围',['西段','东段','完整剖面'])],'判断年代和缺失证据',([v,k])=>{
      const data=[[1,1,0,0],[0,0,1,1],[1,0,2,2],[0,2,2,0]];
      const records=data[v-1].filter((_,i)=>k===2||k===(i>>1)).filter(Boolean);
      let art=rect(8,7,224,186,sky,12)+txt(63,26,'西段')+txt(174,26,'东段');
      for(let i=0;i<4;i++){
        const y=151-i*39;
        art+=tap(0,i+1,rect(12,y,216,36,['#855b46','#c88d5c','#e1b172','#edce8c'][i],4,i===v-1?ink:paper,i===v-1?3:1)+
          data[i].map((val,j)=>place(39+j*54,y+18,!val?'':val===1?
            path('M-1 1a3 3 0 1 0 3-5a7 7 0 1 0 6 9a12 12 0 1 0-9 7','none',ivory,3):
            path('M-17 0Q0-16 13 0Q0 16-17 0M-15 0H15M-6 0L2-6M-6 0L2 6','none',ivory,2))).join(''));
      }
      if(k!==2)art+=rect(k?12:120,32,108,157,'#163c45ed',6)+txt(k?65:173,115,'未采样',paper);
      art+=line(120,34,120,186,ivory,2,'5 5')+card(238,8,115,184)+txt(295,32,'第 '+v+' 层',jade,17)+
        txt(295,67,'本次记录')+txt(295,99,'卷贝  '+records.filter(i=>i===1).length,ink,16)+txt(295,127,'叶印  '+records.filter(i=>i===2).length,ink,16)+
        txt(295,170,v===1?'最早沉积':v===4?'最晚沉积':'下早上晚',ochre);
      return [art,'选定范围共见 '+records.length+' 枚化石。地层关系只给出相对顺序。','西段第二层未见卷贝，东段同层仍有记录。化石会受保存和采样影响，不能靠某个样区没有找到就断言物种当时已经灭绝。'];
    });
  lesson('pond','生物/生态系统的组成|科学/生态系统的组成|生物/生物与环境的相互影响|科学/生物与环境的相互影响|生物/物质循环与能量流动',
    '给池塘划边界，追踪能量和物质','点图选择观察对象，切换边界，看看光、食物和分解产物的去向。',
    [choose('观察',['阳光','水草','小鱼','分解者']),choose('范围',['整个池塘','只看水中']),choose('路径',['能量','物质'])],'分别解释两条路径',([k,r,m])=>{
      const sites=[[48,31],[77,119],[216,99],[208,167]];
      let art=rect(7,6,346,188,sky,15)+rect(7,63,346,128,'#93d0d5',12)+
        path('M7 136Q128 181 342 141L352 180Q352 194 339 194H22Q7 194 7 179Z','#b4946c')+
        tap(0,0,dot(48,31,20,gold,ochre)+repeat(8,j=>place(48,31,line(0,23,0,27,ochre,2),1,j*45)))+
        tap(0,1,leaf(73,151,1,-44)+leaf(73,151,1,9)+leaf(73,151,1,46))+
        tap(0,2,observe(0,216,99,1.04))+tap(0,3,repeat(7,i=>oval(190+(i*11)%39,160+9*(i%2),5,3,mint,jade)));
      if(!m)art+=arrow(50,57,64,98,ochre,3)+arrow(111,116,166,101,ink,3)+arrow(207,124,207,149,ink,3)+
        arrow(245,84,267,52,ochre,3)+txt(295,48,'热量',ochre);
      else art+=arrow(111,116,166,101,ink,3)+arrow(207,124,207,149,ink,3)+
        path('M183 166Q115 182 98 140','none',jade,3)+arrow(101,148,98,140,jade,3)+txt(138,165,'无机盐',ink,12);
      art+=rect(11,r?65:9,338,r?76:181,'none',12,blue,2)+rim(...sites[k],k===2?34:24)+
        txt(196,32,['非生物因素','生产者','消费者','分解者'][k],ink,15);
      return [art,['阳光从边界外提供能量。','水草利用光能制造有机物。','图中小鱼以水草为食，获得物质和能量。','底泥中的分解者利用遗体和残余物中的有机物。'][k]+
        (r&&[0,3].includes(k)?'该对象在本次水中观察框以外。':'')+'图只追踪部分路径。',
        m?'残体中的一些物质经分解后可再次被植物利用。图中只示意部分元素随无机盐返回水草的路径。':'能量沿取食和分解等路径传递，部分以热的形式散失，需要外界持续输入。完整的生态系统还包括非生物环境。'];
    });
  lesson('resilience','生物/生态系统的稳定性|科学/生态系统的稳定性|生物/生态保护的成效指标',
    '扰动过后，种群恢复了吗？','选择不同情境。拖动图上的时间标记，对照扰动前的范围，找出第一次回到范围内的记录。',
    [choose('记录',['短期波动','持续影响','第二次扰动']),range('观察时点',0,8,4,'期'),choose('显示',['单组','加参照组'],1)],'怎样判断恢复？',([k,t,ref])=>{
      const sample=[[80,83,37,45,60,72,78,81,79],[80,83,37,44,45,42,43,43,45],[80,83,37,58,79,60,39,52,57]][k];
      const other=[79,84,77,79,76,82,83,81,79],x=i=>39+37*i,y=a=>163-1.56*a;
      const trace=(series,c)=>repeat(9,i=>(i?line(x(i-1),y(series[i-1]),x(i),y(series[i]),c,2.4):'')+dot(x(i),y(series[i]),3,c));
      const art=rect(7,7,346,186,paper,15)+rect(39,y(85),296,y(75)-y(85),mint,3)+
        repeat(5,i=>txt(32,y(i*20)+5,i*20,ink,12,'end')+line(39,y(i*20),335,y(i*20),'#b7d1cb',1))+
        repeat(9,i=>tap(1,i,txt(x(i),184,i,ink,12)+rect(x(i)-13,35,26,151,'transparent')))+
        (ref?trace(other,blue):'')+trace(sample,ochre)+line(x(t),34,x(t),162,ink,1,'4 4')+
        dot(x(t),y(sample[t]),6,gold,ink,2)+grip(x(t),147,1,37)+txt(89,26,'观察 '+sample[t],ochre)+
        txt(190,26,ref?'参照 '+other[t]:'',blue)+txt(291,26,'75–85 只',jade,13);
      return [art,'示例记录，横轴为期数，纵轴为种群个体数。第 '+t+' 期有 '+sample[t]+' 只，'+(sample[t]<75?'低于':'回到或处在')+'参考范围。第 2 期出现扰动影响。',
        ['第 6 期第一次回到范围内，后两期仍在其中。','记录期内未回到原范围。仅凭这段记录无法断定永远不能恢复。','第 4 期短暂回到原范围，后面又下降。只看一个时点会漏掉后续变化。'][k]+'种群计数是一项指标，判断整体恢复还要结合其他物种和环境。'];
    });
  lesson('trait-grid','生物/遗传性状与相对性状|生物/遗传与性状|生物/生物的遗传与变异|生物/遗传概率与观察比例|生物/染色体与遗传信息',
    '打开组合格，比较基因组成和性状','在简化的豌豆粒形模型里，每格各取一个亲本传来的字母。点击格子，切换看基因组成和外观。',
    [choose('亲本甲',['RR','Rr','rr'],1),choose('亲本乙',['RR','Rr','rr'],1),choose('显示',['基因组成','粒形']),range('选中',1,4,3,'格')],'为什么四格不等于四粒？',([a,b,k,v])=>{
      const l=['RR','Rr','rr'][a],r=['RR','Rr','rr'][b];
      const cells=Array.from({length:4},(_,i)=>[l[i%2],r[i>>1]].sort().join('')),n=cells.filter(s=>s==='rr').length;
      let art=rect(7,6,184,188,paper,14)+txt(37,31,'乙 / 甲',ink,12)+repeat(2,i=>txt(89+65*i,33,l[i],jade,19)+txt(35,88+66*i,r[i],blue,19))+
        cells.map((s,i)=>{
          const x=89+65*(i%2),y=81+66*(i>>1);
          return tap(3,i+1,rect(x-30,y-30,60,60,i+1===v?ivory:sky,8,i+1===v?ochre:mint,2)+
            (k?(s==='rr'?place(x,y,path('M-19-8Q-18-20-4-18Q6-7 12-14Q24-10 15 2Q20 19 5 17Q0 7-9 17Q-22 14-15 6Z',lime,jade,2)):dot(x,y,19,lime,jade,2)):txt(x,y+7,s,ink,21)));
        }).join('');
      art+=card(199,7,154,186)+txt(276,32,'等可能的组合',ink)+txt(276,66,'圆粒  '+(4-n)+' / 4',jade,17)+
        rect(214,79,124,19,gold,7)+rect(214,79,31*(4-n),19,jade,7)+txt(276,127,'皱粒  '+n+' / 4',ochre,17)+
        txt(276,166,cells[v-1]+' → '+(cells[v-1]==='rr'?'皱粒':'圆粒'),ink,16);
      return [art,'第 '+v+' 格，甲传来 '+l[(v-1)%2]+'，乙传来 '+r[(v-1)>>1]+'。这里假定单基因完全显性、配子等机会随机结合。',
        '在这个模型中 RR 和 Rr 都表现为圆粒，rr 表现为皱粒。四格列出四个等可能的字母来源组合，实际少量种子的数量不必恰好等于理论比例。'];
    });
  lesson('selection','生物/自然选择|生物/保护色与环境背景',
    '换一种背景，追踪深色个体的比例','在两种体色原本就存在的种群中，改变背景与观察代数。先看容易被发现的个体，再读比例变化。',
    [choose('背景',['浅色沙地','深色岩石','无偏好']),range('起始深色个体',0,20,10,'只'),range('经过代数',0,6,3,'代')],'变化发生在个体还是种群？',([k,n,t])=>{
      const p=n/(n+(20-n)*(k===2?1:k===0?1.5:1/1.5)**t),count=Math.round(p*20);
      let art=rect(6,6,214,188,['#ead5ad','#495563','#99b1ad'][k],13)+repeat(45,i=>dot(16+(i*71)%191,18+(i*31)%166,1+i%3,'#00000017'));
      for(let i=0;i<20;i++)art+=place(31+41*(i%5),31+45*Math.floor(i/5),
        path('M-14-6L-5 0L-14 6M14-6L5 0L14 6','none',ink,1.5)+dot(0,-9,4,ink)+oval(0,0,8,10,(i*13)%20<count?'#334253':'#f4ddba',ink),1,i*59);
      art+=card(227,7,126,186)+txt(290,35,'深色占比')+txt(290,67,(p*100).toFixed(1)+'%',jade,20)+
        rect(240,82,100,17,'#f1d6a8')+rect(240,82,100*p,17,ink)+txt(290,128,'最初 '+5*n+'%',ink)+txt(290,166,'第 '+t+' 代',ochre);
      return [art,'示例模型。'+(k===2?'两类留下后代的机会相等。':(k?'深色':'浅色')+'个体平均留下的后代数为另一类的 1.5 倍。')+'图中 20 个图标按比例取整，读数按模型算。',
        '这里假设体色可以遗传。种群原本有差异，多代后所占比例可能改变，单个个体并未按需要更换体色。若某种体色初始为零，本模型不会凭空产生这种类型。'];
    });
  return cards;
})();

// A shared diagram gets a different starting experiment only when its
// parameters match the selected topic. These still count as shared cards.
const lifeStart=(()=>{
  const bank={};
  function start(model,rows){
    for(const [key,values,question] of rows){
      const id=key.startsWith('science.')?key:'biology.'+(key.length===3?'r851.':'')+key;
      if(bank[id])throw Error('Duplicate inquiry '+id);
      bank[id]={model,values,question};
    }
  }
  start('heart-loop',[
    ['001',[4,2],'从肺静脉起步，沿流向滑到第 10 站，再回到第 1 站接着走。怎样才能回到起点？'],
    ['020',[6,0],'从左心室出发，找出下一次氧含量显著降低的位置。'],
    ['bnu-seven-lower-folio-40',[9,2],'从腔静脉和主动脉各走一站。谁流向心脏？'],
    ['bnu-seven-lower-folio-44',[10,2],'点按两个心房，找出各自相连的心室。右心房的血接着流向哪里？'],
    ['bnu-seven-lower-folio-48',[5,2],'肺循环回到哪一个心房？前进一站，找到体循环的起点。'],
    ['bnu-seven-lower-folio-49',[2,0],'记下肺动脉的读数，再点肺静脉。血管名称能直接告诉你氧含量吗？'],
    ['heart-vessel-flow-direction',[7,2],'从主动脉开始，把读数切到流向。再去看肺动脉，它们的共同点是什么？'],
    ['pulmonary-systemic-loops-trace',[1,2],'从右心室出发，在肺和组织各停一次。记下两处血液分别流向哪个心房。'],
    ['r835.023',[5,2],'点四个心腔，沿流向倒查左心房和右心房分别连接哪类大血管。']
  ]);
  start('breath',[
    ['002',[5,1],'记下肺泡两侧的箭头，切到组织处。怎样把两幅图中的氧气路径接起来？'],
    ['003',[5,0],'从参考位置缓慢往下拉，再停住。移动和静止时，肺内外气压差有什么区别？'],
    ['alveolar-diffusion',[7,1],'把膈上移，肺泡和毛细血管之间氧的扩散方向跟着改变了吗？'],
    ['bnu-seven-lower-folio-70',[4,2],'观察组织细胞旁的两根箭头，哪一种气体从组织细胞进入血液？'],
    ['airflow-versus-gas-exchange-compartments',[2,0],'先看气流经过的管道，再打开肺泡。哪些箭头穿过了肺泡壁？'],
    ['science.junior-lung-and-tissue-exchange',[7,1],'依次切换胸廓、肺泡和组织，每次说出氧气从哪里去往哪里。']
  ]);
  start('flower-fruit',[
    ['004',[3,3],'先数一数图中的胚珠，再推进到结果。看到两粒种子能否确定原有胚珠的总数？'],
    ['019',[4,2],'选中子房壁，回到花开时再播放到结果。试着找出种皮所在的边界。'],
    ['north-r358-seed-and-wall',[1,2],'跟踪子房壁从花开到结果的变化。再点胚珠，看看它们最终在哪里。'],
    ['pollination-distinguished-from-fertilization',[2,1],'现在花粉刚落在柱头上。向后推一步，精子与卵细胞结合的位置在哪里？'],
    ['ovary-ovule-embryo-fate',[1,3],'记下花开时胚珠的位置，再观察果实内部。什么结构包住了种子？']
  ]);
  start('germination',[
    ['005',[1,1,1],'先比较吸水后的体积，再推进一格。哪一个变化才能满足露根判据？'],
    ['germination-oxygen-water-temperature',[3,2,0],'左侧作为参照。在右侧分别选择缺水、缺氧和温度过低，比较幼苗状态。'],
    ['germination-embryo-sequence',[0,0,1],'从第 0 格慢慢向后推。胚根和展开的幼叶，哪个先出现？'],
    ['science.seed-germination-needs',[2,1,0],'只改变水分条件，比较两粒菜豆。把右侧也改成适宜条件再看。']
  ]);
  start('vascular',[
    ['006',[2,1,0],'从成熟叶开始，沿糖的路径找到接收端。换到横切面，指出这条通路的位置。'],
    ['north-r358-two-pipelines',[1,1,1],'比较两种运输物质所在的环带，哪个更靠近树皮？'],
    ['science.junior-plant-water-route',[0,0,0],'从根开始点击茎和叶。水沿哪条通路进入叶片，又以什么状态离开？']
  ]);
  start('stoma',[
    ['007',[5,5],'把吸水量和散失量调成相等。水量暂时稳定时，无机盐也从气孔出去了吗？']
  ]);
  start('cell-fates',[
    ['008',[0,2,0],'把一个细胞分成两个。原细胞还要再加一次吗？接着推算若同时有细胞脱落会怎样。'],
    ['cell-differentiation-function-evidence',[3,2,0],'保持细胞数量不变，切换收缩和覆盖功能。观察形态怎样改变。'],
    ['north-r358-split-count',[0,1,0],'每次加一轮，比较前后总数。一分为二后，原来那一个还应重复计算吗？']
  ]);
  start('cell-layers',[
    ['009',[2,0],'从叶肉组织开始，放大到细胞，再退回整片叶。哪一层还包含其他组织？'],
    ['pep7u-muscle-heart-levels',[1,1],'逐层放大观察范围。心肌细胞、肌肉组织和心脏在哪一层出现？'],
    ['animal-levels-organ-versus-system',[3,1],'从心脏向外扩大一层。要形成完整的循环系统，还需要哪些结构？']
  ]);
  start('elbow',[['010',[60,0,0],'把屈曲角设为 20°，再到 60°。从 100° 回到 60° 时，哪一组肌肉主要发力？']]);
  start('animal-key',[
    ['011',[1,0,0],'只知道能飞时，哪些动物仍然符合？把没看清的体表特征保留为未知。'],
    ['missing-key-trait',[0,0,2],'只知道成体不用鳃呼吸，要查明它是不是麻雀，还缺什么特征？'],
    ['organism-dichotomous-key-trace',[0,0,0],'依次加上能飞、有毛发两项条件。再倒过来筛选，最后会留下谁？']
  ]);
  start('plant-key',[
    ['012',[2,1,1],'打开松的种鳞，再换成桃的纵切面。周围的结构都是果皮吗？'],
    ['angiosperm-gymnosperm-seed-cover',[3,1,0],'从桃开始，记录种子周围的结构。再与松比较，哪种有果皮？']
  ]);
  start('richness',[['species-richness-count-and-sampling-effort',[0,0,0],'先多记录四只麻雀，再合并两片样地。哪些操作改变了记录的物种数？']]);
  start('phylogeny',[
    ['013',[0,1,1],'翻转整支，记下黄圈两端的类群。再只翻转近端，节点所连的支系变了吗？'],
    ['human-apes-shared-ancestor-branching-evidence',[0,2,0],'先记下人和大猩猩的共同节点，再把大猩猩换成黑猩猩，哪一组节点更近？']
  ]);
  start('fossil-column',[['014',[2,0],'第二层西段没有卷贝。先预测整层情况，再打开东段检查。']]);
  start('eye-focus',[
    ['015',[100,120,28],'保持焦距不动，缩小瞳孔。比较焦点位置和光斑半径各自怎样变化。'],
    ['bnu-seven-lower-folio-101',[156,120,20],'把焦点从视网膜后拖到视网膜前。哪一刻光斑最小？']
  ]);
  start('glucose-route',[
    ['016',[2,1,3],'从胃到小肠，比较食物和消化液的来路。它们会经过同一组器官吗？'],
    ['017',[3,2,0],'记下平直的肠壁，再增加绒毛。若沿内壁描线，哪次的线更长？'],
    ['digestive-absorption-villi',[3,2,2],'把绒毛增加到 7 个，保持图框不变，找出接触面增加在哪里。'],
    ['science.digestion-path-sequence-model',[0,0,3],'从口腔开始依次点食物要经过的器官。肝脏在这条管道上吗？']
  ]);
  start('food-label',[['018',[100,100,0],'先记下等量时的结果。保持乙的份量不动，把甲调到刚好一样多，再试着超过乙。']]);
  return bank;
})();
