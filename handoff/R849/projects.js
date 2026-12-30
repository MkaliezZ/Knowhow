// These are teaching scenarios. Their state never modifies a marked exercise.
function projectLabKit(className='') {
  const labs = {};
  const ink='#163c45', jade='#006e61', teal='#379d92', mint='#cce9dc', blue='#315f93', sky='#d8edf3';
  const ochre='#a75b1c', gold='#ffcc60', orange='#df7149', coral='#ae4528', ivory='#fff8e7', paper='#fff';
  const rect=(x,y,w,h,fill,r=5,s='none',sw=1)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${s}" stroke-width="${sw}"/>`;
  const dot=(x,y,r,fill,s='none',sw=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${s}" stroke-width="${sw}"/>`;
  const line=(x,y,u,v,s=ink,w=2,d='')=>`<path d="M${x} ${y}L${u} ${v}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="${d}"/>`;
  const path=(d,fill,s='none',w=1)=>`<path d="${d}" fill="${fill}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const txt=(x,y,value,fill=ink,size=14,align='middle')=>`<text x="${x}" y="${y}" fill="${fill}" font-size="${size}" text-anchor="${align}">${value}</text>`;
  const place=(x,y,art,scale=1,angle=0)=>`<g transform="translate(${x} ${y}) rotate(${angle}) scale(${scale})">${art}</g>`;
  const repeat=(count,fn)=>Array.from({length:count},(_,i)=>fn(i)).join('');
  const pill=(x,y,w,text,color=jade,fg=paper)=>rect(x-w/2,y-14,w,28,color,10)+txt(x,y+5,text,fg);
  const tap=(i,value,art)=>`<g data-tap="${i}" data-value="${value}">${art}</g>`;
  const drag=(i,art,pixels,vertical=false)=>`<g data-control="${i}" data-unit="${pixels}" ${vertical?'data-vertical="true"':''}>${art}</g>`;
  const grip=(x,y,i,unit,vertical=false)=>drag(i,place(x,y,
    dot(0,0,13,gold,ink,1.5)+path('M-4 -4L-8 0L-4 4M4 -4L8 0L4 4','none',ink,2)+dot(0,0,24,'transparent'),1,vertical?90:0),unit,vertical);
  const chip=(x,y,w,label,active=false)=>rect(x-w/2,y-14,w,28,active?gold:paper,7,active?ochre:'#aacdc5')+txt(x,y+5,label,ink);
  const tree=(x,y,s=1)=>place(x,y,rect(-3,-16,6,18,'#885b32',1)+dot(-7,-22,10,teal)+dot(5,-22,11,jade)+dot(0,-31,11,'#65b885'),s);
  const person=(x,y,color=jade,s=1)=>place(x,y,
    path('M-6-2L-5-15 5-15 6-2','none',ink,4)+rect(-9,-27,18,16,color,5)+dot(0,-32,8,'#ffc193')+
    path('M-8-32Q-9-44 1-41Q10-40 8-33L-3-36Z',ink),s);
  const outside=()=>rect(0,0,360,200,sky,0)+dot(306,34,17,'#ffdb81')+
    path('M0 100Q60 50 123 105Q230 49 360 82V200H0Z','#acd7bd')+
    path('M0 150Q120 97 360 126V200H0Z','#76b491');
  const card=(x,y,w,h)=>rect(x+1,y+3,w,h,'#cde2dc',9)+rect(x,y,w,h,paper,9);
  const label=(n)=>['甲','乙','丙','丁','戊','己'][n];
  const range=(name,min,max,start,unit='',step=1)=>({name,min,max,start,unit,step});
  const choose=(name,labels,start=0)=>({name,labels,start});
  function lab(index,title,model,prompt,controls,check,view) {
    const id=typeof index==='string'?index:'practice.r849.'+String(index).padStart(3,'0');
    labs[id]={title,model,run(root,result) {
      const node=(tag,cls='',value='')=>{const el=document.createElement(tag);el.className=cls;el.textContent=value;return el};
      const box=node('div','project-lab '+className),stage=node('div','project-stage'),caption=node('div','project-legends');
      const group=node('div','project-tools'),reveal=node('button','project-check',check);
      reveal.type='button';stage.setAttribute('aria-hidden','true');
      box.append(node('p','project-question',prompt),stage,caption,group,reveal);root.append(box);
      const values=controls.map(s=>s.start),sync=[];
      let shown=false,pointer=null;
      function render() {
        const [art,summary,feedback]=view(values,shown);
        stage.innerHTML='<svg viewBox="0 0 360 200" focusable="false">'+art+'</svg>';
        caption.textContent=summary;
        sync.forEach(f=>f());
        reveal.textContent=shown?'收起验证结果':check;
        reveal.setAttribute('aria-expanded',String(shown));
        result.textContent=shown?feedback:summary;
        caption.hidden=!shown;
      }
      function update(i,value) {
        if(values[i]===value)return;
        values[i]=value;shown=false;render();
      }
      controls.forEach((spec,i)=>{
        const row=node(spec.labels?'div':'label','project-row');
        row.append(node('strong','',spec.name));
        if(spec.labels) {
          const options=node('div','project-choices');
          options.setAttribute('role','group');options.setAttribute('aria-label',spec.name);
          const buttons=spec.labels.map((name,j)=>{
            const button=node('button','',name);button.type='button';button.onclick=()=>update(i,j);
            options.append(button);return button;
          });
          sync.push(()=>buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(values[i]===j))));
          row.append(options);
        } else {
          const bar=node('input'),out=node('output');
          bar.type='range';bar.min=spec.min;bar.max=spec.max;bar.step=spec.step;
          bar.setAttribute('aria-label',spec.name);
          bar.oninput=()=>update(i,bar.valueAsNumber);
          sync.push(()=>{bar.value=values[i];out.textContent=values[i]+' '+spec.unit;bar.setAttribute('aria-valuetext',out.textContent)});
          row.append(bar,out);
        }
        group.append(row);
      });
      stage.addEventListener('click',e=>{
        const hit=e.target.closest('[data-tap]');
        if(hit)update(+hit.dataset.tap,+hit.dataset.value);
      });
      stage.addEventListener('pointerdown',e=>{
        const handle=e.target.closest('[data-control]');
        if(!handle||pointer||e.button!==0)return;
        const i=+handle.dataset.control,axis=handle.hasAttribute('data-vertical')?'clientY':'clientX';
        pointer={id:e.pointerId,i,axis,at:e[axis],value:values[i],unit:+handle.dataset.unit};
        stage.setPointerCapture(e.pointerId);e.preventDefault();
      });
      stage.addEventListener('pointermove',e=>{
        if(!pointer||e.pointerId!==pointer.id)return;
        const {axis,i,at,value,unit}=pointer,{min,max,step}=controls[i];
        const next=value+(e[axis]-at)*360/stage.getBoundingClientRect().width/unit;
        update(i,Math.max(min,Math.min(max,min+Math.round((next-min)/step)*step)));
      });
      for(const type of ['lostpointercapture','pointercancel','pointerup'])
        stage.addEventListener(type,e=>{if(e.pointerId===pointer?.id)pointer=null});
      reveal.onclick=()=>{shown=!shown;render()};
      render();
    }};
  }

  return {labs,lab,range,choose,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,ivory,paper,rect,dot,line,path,txt,place,repeat,pill,tap,drag,grip,chip,tree,person,outside,card,label};
}

const projectLabs = (() => {
  const {labs,lab,range,choose,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,ivory,paper,rect,dot,line,path,txt,place,repeat,pill,tap,drag,grip,chip,tree,person,outside,card,label}=projectLabKit();
  lab(1,'格纸上的光和影','shadow-trace','猜一猜，灯移到右边，影子会偏向哪边？拖灯试一试。',
    [range('灯的横向位置',-5,5,-4,'格'),range('纸片高度',1,3,2,'格')],'核对影子方向',([x,h],show)=>{
      const lx=180+x*24,yt=169-h*24,end=180-x*24*h/(6-h);
      const art=rect(0,0,360,200,'#19394d')+repeat(15,i=>line(12+i*24,9,12+i*24,169,'#335366',1))+
        repeat(7,i=>line(0,25+24*i,360,25+24*i,'#335366',1))+
        path(`M${lx} 25 L0 169 H360Z`,'#ffe49944')+line(lx,25,end,169,gold,2,'5 4')+
        rect(0,169,360,31,'#abcac1',0)+rect(173,yt,14,169-yt,orange,2)+
        line(180,169,end,169,ink,9)+dot(end,169,4,paper)+txt(180,191,'固定纸片',ink)+
        drag(0,dot(lx,25,23,'#fff4b92e')+dot(lx,25,15,gold)+txt(lx,30,'↔',ink,18),24)+
        (show?pill(x>0?72:284,130,108,x===0?'落在底部':x>0?'影子向左':'影子向右',jade):'');
      return [art,`灯在${x===0?'正上方':x<0?'左侧':'右侧'}，纸片高 ${h} 格。虚线经过纸片顶端。`,
        x===0?'灯正对纸片上方，侧视图中影子缩在底部。':'影子伸向灯的另一侧。只研究灯的方向时，保持纸片高度和格纸位置不变。'];
    });

  lab(2,'给还书口指路','wayfinding','从校门往上走，到有牌子的路口才转弯。把箭头放在能到达还书口的地方。',
    [range('路牌所在路口',1,2,1),choose('箭头方向',['向左','向右'])],'走一遍路线',([row,dir],show)=>{
      const y=172-row*57,x=dir?290:70;
      let art=rect(0,0,360,200,'#d8ead8',0)+rect(165,20,30,180,'#fff5da',0);
      const names=['操场','画室','书架','还书口'];
      for(let r=0;r<2;r++){
        const cy=115-r*57;
        art+=rect(43,cy-12,274,24,'#fff5da')+txt(146,cy+5,(r+1)+'',jade,16);
        for(let j=0;j<2;j++)art+=pill(j?310:50,cy,78,names[r*2+j],r+j===2?jade:blue);
      }
      art+=tree(107,185)+tree(275,174,.83)+tree(215,36,.62)+txt(180,192,'校门');
      if(show)art+=path(`M180 171 V${y}H${x}`,'none',orange,4)+person(dir?256:104,y,orange,.75);
      art+=drag(0,rect(155,y-19,50,38,gold,10,ink,2)+txt(180,y+7,dir?'→':'←',ink,22),-57,true);
      return [art,`从下往上，第一路口通操场和画室，第二路口通书架和还书口。路牌在第 ${row} 个路口。`,
        `按牌子会走到${names[(row-1)*2+dir]}。`+(row===2&&dir?'位置和方向同时对上了。':'保留一个条件，只改变另一个，试试看。')];
    });

  function vegetable(i,x,y){
    const green=i%2===0,pepper=i<2,color=green?'#409251':'#ce4c35';
    return place(x,y,(pepper?path('M0 -10Q-18 -18-14 4 Q-12 21-3 15 Q3 21 10 14 Q20-14 7-12Z',color):path('M-9-12Q12-20 10-3L2 17Q-5 21-9-12Z',color))+
      path('M-6 -10L0 -14L6 -10M0 -13L4 -19','none',jade,3)+path('M-6-5L-4 5','none','#ffffff88',3));
  }
  lab(3,'同一筐蔬菜，两种分法','vegetable-sets','先按颜色分，再换成按外形分。点图里的蔬菜，把它移到另一筐。',
    [choose('分组规则',['看颜色','看形状']),...['绿圆椒','红圆椒','绿长果','红长果'].map((name,i)=>choose(name,['左筐','右筐'],+(i>1)))],
    '检查两筐',([rule,...side],show)=>{
      const wanted=side.map((v,i)=>rule?+(i>1):i%2);
      let art=rect(0,0,360,200,ivory,0);
      for(let j=0;j<2;j++)art+=rect(12+j*176,45,160,144,'#e9bc7d',14,ochre,2)+
        rect(19+j*176,51,146,131,'#ffebbf',10)+txt(92+j*176,30,(rule?['左筐 · 圆','右筐 · 长']:['左筐 · 绿','右筐 · 红'])[j]);
      const counts=[0,0];
      side.forEach((bin,i)=>{
        const n=counts[bin]++,x=55+176*bin+71*(n%2),y=81+65*Math.floor(n/2);
        art+=tap(i+1,1-bin,dot(x,y,28,paper,show&&bin!==wanted[i]?coral:mint,2)+vegetable(i,x,y)+txt(x+19,y+19,label(i),ink,12));
      });
      const wrong=side.map((v,i)=>v!==wanted[i]?label(i):'').filter(Boolean);
      return [art,'甲绿圆、乙红圆、丙绿长、丁红长。共四件，左筐 '+counts[0]+' 件，右筐 '+counts[1]+' 件。',
        wrong.length?'再看 '+wrong.join('、')+' 的'+(rule?'外形。颜色不同也能形状相同。':'颜色。形状不同也能颜色相同。'):'两筐都符合规则。换一种规则，看看哪些蔬菜需要挪动。'];
    });

  lab(4,'对齐纸套再找差别','paper-overlay','移动下面的纸套，先对齐左边，再看右边。两只纸套是不是一样宽？',
    [range('下面纸套左边距',0,6,1,'格'),range('下面纸套宽度',4,10,9,'格')],'叠合检查',([off,width],show)=>{
      const x=20+20*off;
      const sleeve=(x,y,w,col)=>rect(x,y,w,56,col,3)+path(`M${x} ${y}l${w/2} 34 ${w/2} -34Z`,'#ffffff66',ink,1.2);
      let art=rect(0,0,360,200,'#eaf4f8')+repeat(17,i=>line(20+i*20,16,20+i*20,182,'#c2d6d7',1))+
        sleeve(80,25,140,'#ffc766')+drag(0,sleeve(x,116,width*20,'#72c9be'),20)+
        line(80,12,80,185,ink,1.7,'4 4')+line(220,12,220,185,ink,1.7,'4 4')+
        grip(x,144,0,20)+grip(x+width*20,144,1,20);
      if(show)art+=rect(x,25,width*20,56,'#1d837644',3,jade,2);
      return [art,'上面是样品，虚线标出两边。拖动下面纸套的左端可平移，右端可调宽。',
        off!==3?'左边还未对齐。把左边移到第一条虚线，再比较右边。':width===7?'两边都重合，宽度相同。':'左边已对齐，下面比样品'+(width>7?'宽':'窄')+Math.abs(width-7)+'格。'];
    });

  lab(5,'建议传递站','message-relay','小雨想周三午休多开一次图书角。替代表整理三张便签，再对照原话。',
    [choose('时间',['每天','周三午休']),choose('次数',['加开一次','整天开放']),choose('性质',['已经决定','个人建议'])],
    '请小雨核对',([a,b,c],show)=>{
      const words=[a?'周三午休':'每天',b?'整天开放':'加开一次',c?'个人建议':'已经决定'];
      let art=rect(0,0,360,200,sky)+person(36,95,teal,1.4)+card(68,15,273,71)+txt(204,43,'“我希望图书角能在周三午休')+txt(204,66,'多开一次。”');
      const matches=[!!a,!b,!!c];
      for(let i=0;i<3;i++)art+=tap(i,1-[a,b,c][i],rect(12+116*i,110,104,68,show?(matches[i]?mint:'#ffddc4'):ivory,9)+
        txt(64+116*i,131,['时间','次数','性质'][i],jade,13)+txt(64+116*i,160,words[i]));
      return [art,'汇报稿：'+words.join(' · '),matches.every(Boolean)?'三处都符合原意。同学的提议还要交给大家讨论。':'需要重新核实'+['时间','次数','性质'].filter((_,i)=>!matches[i]).join('、')+'。试着只改这些便签。'];
    });

  lab(6,'家里的收纳格','shelf-retrieval','约定围巾放在中间一格上层，手套放在最右一格下层。先点选收纳格，再让家人按约定取。',
    [choose('移动物品',['围巾','手套']),range('围巾格号',1,6,1),range('手套格号',1,6,5)],'按约定找一找',([which,a,b],show)=>{
      let art=rect(0,0,360,200,'#e6f1f1')+rect(14,11,332,178,'#a96a42',9);
      for(let i=1;i<=6;i++){
        const x=74+108*((i-1)%3),y=i<4?57:143;
        let tile=rect(x-50,y-39,100,78,show&&[2,6].includes(i)?'#b3dfd0':'#ffe6be',4)+txt(x-36,y-18,i,ochre,13);
        if(a===i)tile+=place(x-(b===i?18:0),y,path('M-15-16H15V-5H8V20H-5V-5H-15Z',orange)+line(-4,12,6,12,ivory,3)+line(-9,-12,10,-12,ivory,3));
        if(b===i)tile+=place(x+(a===i?21:0),y,repeat(2,j=>place(j*18-10,1,rect(-7,-15,14,29,blue,7)+rect(-10,-4,7,12,blue)+rect(-7,10,14,5,paper,2))));
        art+=tap(which+1,i,tile);
      }
      return [art,'从左到右，先上后下。围巾在 '+a+' 号，手套在 '+b+' 号。',
        (a===2?'第二格找到了围巾。':'第二格没找到围巾。')+(b===6?'第六格找到了手套。':'第六格没找到手套。')+'用完也要按约定放回去。'];
    });

  lab(7,'两地的春天','season-journal','两所学校用同一种树做观察。拖动日历，找出只有一所学校记录到开花的日子。',
    [range('观察日',1,7,4,'日')],'对照两张记录',([day],show)=>{
      const inBloom=[day>=3,day>=6];
      let art=outside();
      for(let i=0;i<2;i++){
        const x=90+180*i;
        art+=tree(x,145,2.5)+pill(x,23,110,(i?'乙校':'甲校')+(show?(inBloom[i]?' · 已开花':' · 未开花'):''),i?blue:jade);
        for(let j=0;j<8;j++)art+=dot(x+Math.cos(j*2.4)*(15+3*j),80+Math.sin(j*2.4)*(15+3*j),inBloom[i]?6:3,inBloom[i]?'#ffe6eb':'#a6d577');
      }
      art+=rect(0,149,360,51,ivory)+repeat(7,i=>tap(0,i+1,dot(36+i*48,174,18,i+1===day?gold:paper)+txt(36+i*48,179,i+1)));
      return [art,'示例观察周 · 第 '+day+' 日，甲校'+(inBloom[0]?'有花':'无花')+'，乙校'+(inBloom[1]?'有花':'无花')+'。',
        (inBloom[0]!==inBloom[1]?'同一日，两地记录不同。':'这一天两地状况相同，再查相邻几天。')+'节气日期可从日历查到，植物状况要看当地记录。'];
    });

  lab(8,'借还书的难点在哪里','library-bottleneck','六名同学有人找错书架。把志愿者放到最需要的环节，观察哪一步的困难减少了。',
    [range('志愿者所在站',1,3,1,'站')],'查看服务后记录',([pos],show)=>{
      const counts=[1,4,2],after=counts.map((n,i)=>show&&i+1===pos?Math.max(0,n-3):n);
      let art=rect(0,0,360,200,sky)+line(18,167,341,167,jade,3,'6 6');
      counts.forEach((n,i)=>{
        const x=66+i*114;
        art+=tap(0,i+1,card(x-49,14,98,122)+txt(x,39,['借书','找架','归还'][i])+
          repeat(4,j=>rect(x-33+j*17,55,14,39,j<after[i]?orange:mint,3))+
          txt(x,119,after[i]+' 次求助',after[i]>2?coral:jade));
      });
      art+=drag(0,person(66+114*(pos-1),185,jade,1.15)+dot(66+114*(pos-1),168,24,'transparent'),114);
      return [art,'示例中志愿者最多解决本站三次求助。原记录从左到右为 1、4、2 次。',
        '三站剩余 '+after.join('、')+' 次求助。'+(pos===2?'同样的帮助量，放到求助最集中的环节解决了更多问题。':'把志愿者移到求助次数最多的站再比。')];
    });

  lab(9,'小鸟观察本','bird-keyframes','逐格回看小鸟，记录嘴从离地到碰地的次数。连续两格都碰地，只算一次。',
    [range('回放到第',1,8,1,'格'),range('啄地记录',0,5,0,'次')],'逐格核对',([frame,count],show)=>{
      const seq=[0,1,0,1,1,0,1,0],hit=i=>i<frame&&seq[i]&&!seq[i-1];
      const n=seq.filter((_,i)=>hit(i)).length;
      const bird=(x,y,down,s)=>place(x,y,line(-9,-16,-9,0,ochre,3)+line(7,-16,7,0,ochre,3)+
        place(0,-25,path('M-14 2L-46-12L-28 10Z',ink)+dot(0,0,22,blue)+dot(19,-14,14,ink)+
          path('M32-16L47-12L32-8Z',gold)+dot(22,-18,3,paper)+path('M-21-8Q10-13 6 8Q-10 21-27 7Z',teal),1,down?46:0),s);
      let art=outside()+tree(40,132,2)+line(112,129,267,129,jade,2)+bird(165,127,seq[frame-1],1.55)+
        rect(0,143,360,57,ivory)+repeat(8,i=>tap(0,i+1,rect(5+i*44,149,40,45,show&&hit(i)?'#fbd590':frame===i+1?mint:paper,5)+bird(24+44*i,175,seq[i],.38)+txt(24+44*i,191,i+1,ink,12)));
      return [art,'第 '+frame+' 格，鸟嘴'+(seq[frame-1]?'碰地':'离地')+'。记下的是动作，是否在吃东西还要另找证据。',
        '截至本格，一共 '+n+' 次。'+(n===count?'你的记录和画面一致。':'看标出的画格，再数一次从离地到碰地的变化。')];
    });

  lab(10,'一小时能装下多少事','after-school-timeline','先留出转场和休息，再给两项活动分时间。试着刚好用完一小时。',
    [range('阅读',10,35,30,'分钟',5),range('练习',10,35,30,'分钟',5),range('休息',5,15,5,'分钟',5)],
    '检查能否按时结束',([read,practice,rest],show)=>{
      const widths=[read,5,practice,rest],total=widths.reduce((a,b)=>a+b,0);
      let x=18,art=rect(0,0,360,200,ivory)+txt(18,28,'放学',ink,14,'start')+txt(234,28,'一小时',ink);
      art+=repeat(10,i=>line(18+i*36,44,18+i*36,113,'#dbca98',1)+txt(18+36*i,129,i*10,ink,12));
      widths.forEach((n,i)=>{
        const width=n*3.6;
        art+=rect(x,62,width,38,[jade,orange,blue,'#95613b'][i],3)+txt(x+width/2,86,n,paper,12);
        x+=width;
      });
      art+=line(234,37,234,109,coral,2,'3 3')+txt(180,160,'阅读   →   转场 5 分钟   →   练习   →   休息',ink,13);
      if(show)art+=txt(180,186,'总用时 '+total+' 分钟',total>60?coral:jade);
      return [art,'横轴每格十分钟。阅读与练习之间有五分钟路程。',total===60?'正好一小时，路程和休息都保留了。':total>60?'还要压缩 '+(total-60)+' 分钟，不能把转场时间算两遍。':'还剩 '+(60-total)+' 分钟，可以留作机动。'];
    });

  lab(11,'文物展签取证','museum-notes','观察木盒和展签，把证据放回各自的来源。点下方便签切换栏目。',
    ['清代','有锁扣','装过首饰'].map(name=>choose(name,['展签','外观','推测'])),'比对证据',([a,b,c],show)=>{
      let art=rect(0,0,360,200,'#eee5d8')+rect(0,99,360,18,'#a36543')+
        rect(28,42,125,59,'#ba683c',7,ochre,2)+rect(24,29,133,26,'#e1934d',7,ochre,2)+rect(79,47,22,28,gold,4,ink)+dot(90,57,3,ink)+
        card(183,22,155,66)+txt(260,49,'木盒   清代')+txt(260,72,'编号  A–17',blue);
      [a,b,c].forEach((v,i)=>{
        art+=tap(i,(v+1)%3,rect(10+i*116,130,108,60,show?(v===i?mint:'#ffd8b9'):paper)+txt(64+116*i,152,['清代','有锁扣','装过首饰'][i])+
          txt(64+116*i,177,['展签','外观','推测'][v],jade,13));
      });
      return [art,'展签注明木盒、清代和编号。木盒正面可见锁扣，盒内没有展示。',a===0&&b===1&&c===2?'三种信息分清了。展签和外观都没有说明曾经装过什么。':'用手指逐一对照展签上的字、实物的外观和还要查证的推测。'];
    });

  lab(12,'找到二组的第二版','file-retrieval','四份文件混在一起。给文件名增加字段，直到同伴只凭名称就能找到二组第二版。',
    [choose('文件名中的组别',['省略','写入']),choose('文件名中的版本',['省略','写入'],1)],'试着检索',([g,v],show)=>{
      let art=rect(0,0,360,200,sky)+pill(180,28,272,'检索条件 · 二组／第二版',blue);
      const hit=[];
      for(let i=0;i<4;i++){
        const group=1+i%2,ver=1+Math.floor(i/2),ok=(!g||group===2)&&(!v||ver===2);
        if(ok)hit.push(i);
        const x=12+i%2*173,y=57+Math.floor(i/2)*68;
        art+=rect(x,y,163,58,show&&ok?'#fff0c4':paper,8,show&&ok?ochre:'#a6c7d2')+
          place(x+13,y+15,path('M0 0H15L20 5H30V24H0Z',gold)+rect(0,9,32,17,'#e99d40',2))+
          txt(x+101,y+35,(g?group+'组·':'')+'班报'+(v?'·v'+ver:''),ink,13);
      }
      return [art,'每组各有第一版、第二版。当前列表有 '+new Set([0,1,2,3].map(i=>(g?i%2:0)+(v?2*Math.floor(i/2):0))).size+' 种名称。',
        '符合已写字段的文件有 '+hit.length+' 份。'+(hit.length===1?'组别和版本一起区分了目标文件。':'名字里还缺少可区分的条件。')];
    });

  lab(13,'找卡片的对照试验','controlled-search','检验分隔片是否有帮助。先让两组的卡片总数和目标位置相同，再比较逐张查看的次数。',
    [range('乙组卡片总数',6,18,9,'张'),range('两组共同的目标编号',1,6,6,'号'),choose('甲组放分隔片',['不放','放入'])],
    '按编号检索',([total,target,div],show)=>{
      let art=rect(0,0,360,200,ivory);
      const rows=[[12,!!div],[total,true]],steps=[];
      rows.forEach(([size,divider],i)=>{
        const y=28+i*92,start=divider?Math.floor((target-1)/3)*3:0;steps.push(target-start);
        art+=txt(14,y,label(i)+'组 · '+size+' 张',ink,14,'start')+txt(343,y,show?'逐张看了 '+steps[i]+' 张':divider?'每三张一组':'从头开始',jade,13,'end');
        art+=repeat(size,j=>{
          const x=13+j*18;
          return rect(x,y+10,16,44,show&&j>=start&&j<target?gold:paper,3,teal)+txt(x+8,y+36,j+1,ink,11)+
            (divider&&j%3===0?line(x-1,y+5,x-1,y+60,orange,3):'');
        });
      });
      return [art,'卡片按编号排好。分隔片标明每组三张的起点，能直接从目标所在组开始逐张看。',
        total!==12?'总张数不同。先让两组都是十二张，再做完整对照。':div?'两组都用了分隔片，缺少原做法。':'这次少看了 '+(steps[0]-steps[1])+' 张。换个目标再试，查看次数和实际用时要分开记录。'];
    });

  function campus(){
    return outside()+rect(38,54,108,73,ivory,2)+path('M24 54L91 20L158 54Z',orange)+
      rect(81,85,22,42,jade,1)+repeat(3,i=>rect(51+32*i,60,16,16,blue,2))+
      path('M81 127H103L158 200H47Z','#fbe9c0')+tree(195,120,1.2)+tree(323,129,1.6)+
      rect(233,145,76,23,'#b35c38')+repeat(6,i=>dot(238+i*13,143-i%2*8,7,i%2?gold:orange));
  }
  lab(14,'镜头里少了什么','camera-framing','拖动取景框，给花坛和教学楼入口留一张能说明相对位置的照片。',
    [range('取景中心',90,270,234),range('取景宽度',90,320,130,'格',10)],'查看取景范围',([x,width],show)=>{
      const left=Math.min(360-width,Math.max(0,x-width/2)),right=left+width;
      const inside=[left<=81&&right>=103,left<=230&&right>=310];
      let art=campus()+path(`M0 0H360V200H0Z M${left} 12V182H${right}V12Z`,'#10293dad')+
        drag(0,rect(left,12,width,170,'transparent',2,paper,3),1)+grip(left+width/2,23,0,1);
      if(show)art+=pill(180,104,144,inside.every(Boolean)?'两处都入镜':'还缺完整参照物',inside.every(Boolean)?jade:coral);
      return [art,'教学楼入口在画面左侧，花坛在右侧。深色区域不会出现在照片里。',
        (inside[0]?'门口完整。':'门口被截去。')+(inside[1]?'花坛完整。':'花坛被截去。')+'镜头外的物体仍可能存在。'];
    });

  lab(15,'校门口的新旧照片','repeat-photography','两张照片拍摄方向相同，但横向错开了。拖动旧照片，把校门和路灯对齐，再找新变化。',
    [range('旧照横移',-60,60,40,'格',5),choose('叠合方式',['两图叠放','仅旧图','仅新图'])],'检查共同地标',([off,mode],show)=>{
      const gate=rect(58,77,16,78,ochre)+rect(137,77,16,78,ochre)+rect(49,64,114,25,orange)+txt(106,81,'学校',paper)+line(257,74,257,155,ink,6)+dot(257,65,12,gold,ink);
      let art=outside()+rect(0,155,360,45,'#e5d9bb');
      if(mode!==1)art+=gate+tree(200,151,1.2)+rect(274,147,71,8,jade)+rect(279,121,60,24,blue)+txt(310,138,'站牌',paper,13);
      if(mode!==2)art+=drag(0,'<g opacity="'+(mode===1?1:.52)+'">'+place(off,0,gate+tree(200,151,.85))+'</g>',1)+grip(180+off,177,0,1);
      if(show)art+=line(66,33,66,159,jade,2,'3 4')+line(257,35,257,159,jade,2,'3 4');
      return [art,'左边是校门，右边是路灯。两处都对上，比较才更有依据。',
        mode!==0?'单看一张照片无法核对位置。请回到两图叠放。':off!==0?'地标还错开 '+Math.abs(off)+' 格。继续平移旧照片。':'地标重合，新照片多了一块站牌。要查设置年份，还需找到对应的公开记录。'];
    });

  lab(16,'校舍模型的两把尺','scale-check','实物长 6 米、宽 3 米。拖动两个把手，做一张长度和宽度都合乎 1∶100 的俯视图。',
    [range('模型长度',3,9,6,'厘米'),range('模型宽度',1,5,4,'厘米')],'叠上标准图',([l,w],show)=>{
      const right=55+30*l,top=167-29*w;
      let art=rect(0,0,360,200,'#e8f4f6')+repeat(10,i=>line(55+30*i,20,55+30*i,169,'#aacfd3',1)+txt(55+30*i,188,i,ink,12))+
        repeat(6,i=>line(53,167-29*i,326,167-29*i,'#aacfd3',1)+txt(36,171-29*i,i,ink,12));
      art+=rect(55,top,30*l,29*w,'#71c1b3',2,jade,2)+line(55+14*l,top,55+14*l,167,jade,2)+
        path('M70 167v-13h15v13',paper,jade,1.5);
      if(show)art+=`<rect x="55" y="80" width="180" height="87" fill="none" stroke="${coral}" stroke-width="3" stroke-dasharray="6 3"/>`;
      art+=grip(right,(top+167)/2,0,30)+grip(55+15*l,top,1,-29,true);
      return [art,'俯视图每格代表模型的 1 厘米，当前 '+l+' 厘米 × '+w+' 厘米。',
        l===6&&w===3?'两个方向都符合比例。可再量一处已知尺寸复核。':'虚线为目标。长度'+(l===6?'吻合':'相差 '+Math.abs(l-6)+' 厘米')+'，宽度'+(w===3?'吻合':'相差 '+Math.abs(w-3)+' 厘米')+'。'];
    });

  lab(17,'义卖摊位清点台','handover-count','领到 18 枚徽章。把记录里的售出和退回数填到台账，再和桌上的实物比较。',
    [range('售出',0,12,9,'枚'),range('退回',0,6,3,'枚')],'开箱复点',([sold,back],show)=>{
      const left=18-sold-back;
      let art=rect(0,0,360,200,'#f6ead1')+txt(91,28,'台账 · 初领 18 枚')+txt(270,28,'实物盘')+
        rect(12,42,158,122,paper,9)+rect(190,42,158,122,paper,9);
      const badge=(i,x,color)=>place(x+24*(i%6),72+Math.floor(i/6)*31,dot(0,0,10,color)+path('M0-6L2-2 6 0 2 2 0 6-2 2-6 0-2-2Z',ivory));
      art+=repeat(18,i=>badge(i,31,i<left?teal:i<left+sold?blue:orange));
      art+=show?repeat(5,i=>badge(i,209,teal)):rect(200,51,138,103,'#bd8656')+pill(269,103,86,'待复点',ivory,ink);
      art+=txt(91,187,'账面还剩 '+left+' 枚',jade)+txt(269,187,show?'实物 5 枚':'等待开箱',ink);
      return [art,'交接单写着售出 10 枚、退回 3 枚。青色为结存，蓝色为售出，橙色为退回。',
        (left===5?'账实总数一致。':'账实相差 '+Math.abs(left-5)+' 枚。')+(sold===10&&back===3?'两笔去向也和交接单吻合。':'还要逐项对照交接单，不能为了对上总数随意改账。')];
    });

  lab(18,'把讲解词变成路线','exhibit-route','听众从入口出发，想找到东厅 2 号柜的陶瓶。给讲解词补上定位信息。',
    [choose('展厅',['省略','东厅','西厅']),choose('柜号',['省略','1 号','2 号'])],'让同伴找一找',([hall,num],show)=>{
      let art=rect(0,0,360,200,'#e1f0eb')+pill(180,180,72,'入口',ink);
      const targets=[];
      for(let j=0;j<2;j++){
        const hx=91+j*178;
        art+=card(hx-80,10,160,126)+txt(hx,34,j?'东厅':'西厅');
        for(let k=0;k<2;k++){
          const x=hx-36+k*72,ok=(!hall||hall===2-j)&&(!num||num===k+1);
          if(ok)targets.push([x,j,k]);
          art+=rect(x-30,43,60,81,show&&ok?gold:sky)+place(x,72,path('M-7-20H7L5-10Q25 2 9 19H-9Q-25 2-5-10Z',j?teal:orange)+line(-11,5,11,5,ivory,3))+txt(x,116,(k+1)+' 号',ink,13);
          if(show&&ok)art+=path(`M180 162 V149 H${x}V129`,'none',jade,2);
        }
      }
      return [art,'讲解词：请看'+['', '东厅','西厅'][hall]+['',' 1 号柜',' 2 号柜'][num]+'的陶瓶。每个柜里都有陶瓶。',
        targets.length>1?'还有 '+targets.length+' 个可能位置，需要更具体的线索。':hall===1&&num===2?'只剩东厅 2 号柜，位置正确。':'只找到了一个柜子，但和目标柜不符。'];
    });

  lab(19,'问卷从哪里来','survey-scope','不同时间段的意见都一样吗？把两批自愿答卷依次纳入，再检查能向谁报告结果。',
    [range('纳入上午答卷',0,10,10,'份'),range('纳入下午答卷',0,10,0,'份'),choose('提问用语',['需要延时吧？','希望几点关门？'])],
    '检查调查边界',([morning,afternoon,word],show)=>{
      const rows=['1110111011','0100010010'];
      let art=rect(0,0,360,200,sky)+pill(180,27,204,word?'希望几点关门？':'需要延时吧？',word?jade:coral),yes=0;
      [morning,afternoon].forEach((n,r)=>{
        art+=txt(30,86+60*r,r?'下午':'上午',ink,13);
        art+=repeat(10,i=>{
          const x=64+30*i,y=80+60*r,j=rows[r][i]==='1';
          if(j&&i<n)yes++;
          return dot(x,y,13,i<n?(j?jade:blue):paper)+txt(x,y+5,i<n?(j?'延':'原'):'·',i<n?paper:ink,12);
        });
      });
      const total=morning+afternoon;
      if(show)art+=txt(180,184,'延时 '+yes+' 人 ／ 已纳入 '+total+' 人');
      return [art,'模拟记录 · 延表示希望延时，原表示保留原时间。换提问方式不会重写已收到的答卷。',
        (word?'开放提问给不同意见留下空间。':'问句暗示了答案，可以改成开放提问。')+(!total?'还没纳入任何答卷。':(morning<10||afternoon<10?'这次只看了部分答卷。':'即使汇总两批答卷，也只能描述这些自愿参与者。'))];
    });

  lab(20,'签到册中的重叠','attendance-sets','两场各有六人签到。拖动重复参加人数，先估计一共有几位不同的同学。',
    [range('两场都参加',0,6,2,'人'),range('预计不同人数',6,12,12,'人')],'合并签到册',([overlap,guess],show)=>{
      const x=overlap?180+12*overlap:176,z=360-x;
      let art=rect(0,0,360,200,ivory)+rect(12,42,x-12,131,'#69c0ab77',12,jade,1.5)+rect(z,42,x-12,131,'#7eabd877',12,blue,1.5)+
        txt(65,27,'第一场',jade)+txt(294,27,'第二场',blue);
      for(let j=0;j<6-overlap;j++){
        const py=89+Math.floor(j/3)*44;
        art+=person(36+j%3*29,py,jade,.67)+person(324-j%3*29,py,blue,.67);
      }
      for(let j=0;j<overlap;j++)art+=person(overlap===1?180:168+j%2*24,79+36*Math.floor(j/2),ochre,.65);
      art+=grip(x,172,0,12);
      if(show)art+=pill(180,23,102,(12-overlap)+'人／12人次',ink);
      return [art,'两场各六人，共十二人次。棕色代表两次都参加的同一批人，示意图不按面积计数。',
        (guess===12-overlap?'预计人数吻合。':'预计人数还差 '+Math.abs(guess-(12-overlap))+' 人。')+'合并时每位重复参与者只保留一份，所以人数为 '+(12-overlap)+'。'];
    });

  lab(21,'纸样关节试验台','sleeve-travel','同一人偶的两版袖窿活动范围不同。拖动抬臂角度，找出旧版开始受限、新版仍能完成的动作。',
    [range('两版要求抬臂',0,120,35,'°',5),range('新版可动上限',45,115,100,'°',5)],'对照两次试验',([angle,limit],show)=>{
      let art=rect(0,0,360,200,sky);
      [65,limit].forEach((max,i)=>{
        const x=65+i*174,y=95,t=Math.min(max,angle),arm=v=>[x+62*Math.sin(v*Math.PI/180),y+62*Math.cos(v*Math.PI/180)];
        const [u,v]=arm(t),[tx,ty]=arm(angle),[mx,my]=arm(max);
        art+=card(x-56,10,168,180)+txt(x+26,35,(i?'新版':'原版')+' · 上限 '+max+'°')+
          rect(x-29,y-10,36,68,i?teal:blue,7)+dot(x-10,y-32,16,'#f5b982')+
          line(x,y,mx,my,ochre,2,'5 3')+line(x,y,u,v,i?teal:blue,15)+dot(x,y,7,ink)+dot(u,v,8,'#f2b482');
        art+=line(x,y,tx,ty,ink,1.4,'2 4')+dot(tx,ty,10,'none',ink,2);
        if(show)art+=txt(x+25,180,t===angle?'可达到':'受限',t===angle?jade:coral,13);
      });
      return [art,'示例纸样的活动上限事先量得。空圈是目标位置，实心圆是手实际到达处。',
        angle>65&&angle<=limit?'同样抬臂要求下，新版增加了活动余量。真实成衣还要单独试穿。':'比较时保持目标角度一致。原版实际抬起 '+Math.min(65,angle)+'°，新版 '+Math.min(limit,angle)+'°。'];
    });

  lab(22,'叶脉与纸桥','leaf-ribs','试验组仿照分叉叶脉布置纸筋。把纸张总量和桥的跨度调到与普通组相同，再读两组记录。',
    [range('试验组用纸',1,3,3,'张'),range('试验组跨度',12,24,18,'厘米',2)],'调取匹配的记录',([sheets,span],show)=>{
      const match=sheets===2&&span===18;
      let art=rect(0,0,360,200,'#e4f2dd')+path('M14 158Q-5 61 98 29Q123 126 14 158Z',teal)+
        line(13,162,96,32,ivory,3)+repeat(4,i=>path(`M${17+13*i} ${102-15*i}l${18+i} 27 40 -6`,'none',ivory,2));
      for(let i=0;i<2;i++){
        const y=53+i*87,width=(i?span:18)*8,amount=i?sheets:2;
        art+=txt(227,y-26,i?'分叉纸筋':'普通纸桥 · 2 张 ／ 18 厘米')+
          rect(226-width/2,y,15,34,'#b67748')+rect(211+width/2,y,15,34,'#b67748')+
          rect(226-width/2,y-5,width,9,ivory,2,ochre)+repeat(amount,j=>rect(126+j*6,y-4+j*5,28,19,paper,1,blue));
        if(i)art+=repeat(3,j=>path(`M${226-width*.4+j*width*.3} ${y}l${width*.1} 15 ${width*.1}-15`,'none',jade,3));
        if(show&&match)art+=txt(227,y+33,'样本承重 '+(i?9:6)+' 枚垫圈',jade,13);
      }
      return [art,'左图为叶脉示意。示例记录只测了用纸两张、跨度十八厘米的两种纸桥。',
        match?'在这次示例中，分叉纸筋组多承受三枚垫圈。这一结果只适用于本次材料和测试条件。':'两组条件还没有对齐。不能用一组记录去推算其他用纸量或跨度的承重。'];
    });

  lab(23,'校园观察样线','field-transect','沿同一条路观察，保留没有认清的记录。到哪个路标，才能和第一次的完整路线比较？',
    [range('本次走到第',1,5,3,'处'),choose('不认识的鸟',['单列待核','并入甲种'])],'汇总观察记录',([n,merge],show)=>{
      const birds=['甲','乙','甲','?','乙'],seen=new Set(birds.slice(0,n).filter(x=>x!=='?'));
      let art=outside();
      const points=[[38,149],[108,118],[177,139],[245,104],[319,129]];
      for(let i=0;i<4;i++)art+=line(...points[i],...points[i+1],i<n-1?jade:paper,7);
      points.forEach(([x,y],i)=>{
        const kind=birds[i];
        art+=tap(0,i+1,tree(x+15,y-23,1.28)+dot(x,y,15,i<n?gold:paper)+txt(x,y+5,i+1)+
          (i<n?dot(x-9,y-63,16,kind==='甲'?blue:kind==='乙'?jade:ochre)+txt(x-9,y-58,kind,paper):''));
      });
      art+=pill(180,181,225,show?'已确认 '+seen.size+' 种 · 待核 '+(n>=4?1:0)+' 条':'上次 · 走到第 5 处',ink);
      return [art,'本次记录 '+birds.slice(0,n).join('、')+'。每处目击一只，问号表示尚未辨认。',
        n<5?'两次路线长度不一致。补完相同路线，还要核对观察时长。':merge?'缺少识别证据，问号不应并入甲种。保留特征待复查。':'五次目击中可确认两种，另有一条待核。仍不能据此断定当地只有两种鸟。'];
    });

  lab(24,'河段和报告要对得上','river-observation','东桥附近周三有漂浮物。移动采样位置、选择记录日期，找出值得对照的公告。',
    [range('公告观测点',1,3,1,'号'),range('公告日期 · 周',1,5,2)],'叠加周三的记录',([pos,day],show)=>{
      let art=rect(0,0,360,200,'#cde6c7')+path('M-5 41Q82 67 158 43T365 48V148Q281 108 170 142T-5 120Z','#6ebccd');
      [64,180,296].forEach((x,i)=>{
        art+=rect(x-17,22,34,137,'#bf8153')+repeat(9,j=>rect(x-15,25+j*15,30,12,'#f4c58b',1))+
          txt(x,184,['西桥','中桥','东桥'][i],ink,15);
      });
      art+=tree(110,166,.72)+tree(227,190,.84)+tree(25,49,.72);
      if(show)art+=repeat(6,i=>dot(321+i%3*10,76+Math.floor(i/3)*14,4,ochre));
      const x=64+116*(pos-1);
      art+=drag(0,line(x,41,x,75,ink,2)+dot(x,75,11,gold,ink,2)+pill(x,26,81,'公告 '+pos+' 号',blue),116);
      return [art,'从左到右依次为一至三号观测点。当前公告在'+['西桥','中桥','东桥'][pos-1]+'，日期为周'+['一','二','三','四','五'][day-1]+'。',
        pos===3&&day===3?'时段和河段都能对照。即使同一天、同一地点，还要另查证据才能判断漂浮物的来源。':'位置和时间至少有一项不对应。这份公告不能直接说明东桥当天的情况。'];
    });

  lab(25,'试行班规前后','weekly-normalization','以前两周收到 8 条意见，试行第一周只收到 4 条。拖动观察窗口，比较每周平均数。',
    [range('试行后的观察周数',1,4,1,'周'),choose('图上比较',['总条数','每周平均'])],
    '核算效果',([weeks,mean],show)=>{
      const parts=[4,4,2,2].slice(0,weeks),sum=parts.reduce((a,b)=>a+b,0),average=sum/weeks;
      let art=rect(0,0,360,200,sky)+card(12,12,336,176)+txt(180,39,mean?'每周平均意见数':'累计收到的意见');
      [mean?4:8,mean?average:sum].forEach((v,i)=>{
        const y=60+i*52;
        art+=txt(40,y+20,i?'试行':'原来')+rect(75,y,230,30,'#e1efec')+rect(75,y,v*19,30,i?teal:blue)+txt(326,y+21,+v.toFixed(1));
      });
      art+=txt(180,170,'试行各周 · '+parts.join('、')+' 条',ink,13);
      return [art,'示例数据。原来两周的意见数为五条、三条，试行后目前记录了 '+weeks+' 周。',
        '原来平均每周 4 条，试行后约 '+(+average.toFixed(1))+' 条。'+(weeks<=2?'平均数相同，不能仅凭第一周的总数说减少了。':'还要查开放时间、参与人数和记录口径是否相近。')];
    });

  lab(26,'祝福卡的分享边界','sharing-scope','同伴只同意在班会展示文字。试着改变材料和接收范围，看看哪条传递路径超出约定。',
    [choose('材料',['文字','声音','文字和声音']),range('接收范围',1,3,2,'级')],'预演分享路径',([type,scope],show)=>{
      let art=rect(0,0,360,200,'#f5ead6')+rect(17,40,102,119,paper,9)+txt(68,66,'毕业祝福',jade,15);
      if(type!==1)art+=repeat(3,i=>line(35,83+i*10,99-(i===2?18:0),83+i*10,teal,4));
      if(type!==0)art+=repeat(14,i=>line(34+i*5,128-12*Math.abs(Math.sin(i)),34+i*5,128+12*Math.abs(Math.sin(i)),blue,2));
      for(let i=0;i<3;i++){
        const y=39+i*61,on=i<scope,ok=i===0&&type===0;
        art+=line(119,101,215,y,on?(show&&!ok?coral:jade):'#bfb6a5',on?3:1.5,on?'':'4 4')+
          tap(1,i+1,rect(212,y-24,130,48,on?(show&&!ok?'#ffc8ac':mint):paper,8)+person(231,y+16,i?blue:jade,.8)+txt(288,y+5,['班会','年级群','公开网页'][i]));
      }
      return [art,'模拟预演，不会发送任何内容。范围从班会扩大到年级群，再扩大到公开网页。',
        type===0&&scope===1?'文字与班会都在同意范围内。参与者也可以改变主意。':'这次改变了'+(type!==0&&scope!==1?'材料和受众':type!==0?'材料形式':'受众范围')+'，要重新征得同意；未获同意就不扩大分享。'];
    });

  lab(27,'展品编号核对台','accession-check','把检查镜移到每个展品，逐一核对上方实物标签和下方清单。点清单中的编号标记差异。',
    [range('检查位置',1,4,1,'号'),...['甲','乙','丙','丁'].map(n=>choose(n+'号记录',['相同','有差异']))],
    '交给下一班复核',([position,...marks],show)=>{
      const tags=['A17','B26','C31','D08'],records=['A17','B62','C31','D80'];
      let art=rect(0,0,360,200,ivory)+txt(180,21,'实物展签与登记清单',ink,15);
      tags.forEach((tag,i)=>{
        const x=48+88*i,match=Boolean(marks[i])===(tag!==records[i]);
        art+=rect(x-37,33,74,90,paper,7)+place(x,67,path('M-7-22H7L6-14Q29 4 12 22H-12Q-29 4-6-14Z',[teal,blue,orange,jade][i])+line(-12,5,12,5,ivory,3))+
          txt(x,111,label(i)+' '+tag,ink,13)+tap(i+1,1-marks[i],chip(x,161,73,records[i],marks[i]));
        if(show)art+=txt(x,193,match?'一致':'复查',match?jade:coral,12);
      });
      const x=48+88*(position-1);
      art+=drag(0,rect(x-40,90,80,37,'#ffffff0a',10,blue,3)+line(x+27,128,x+34,137,blue,6),88);
      const errors=marks.map((m,i)=>Boolean(m)===(tags[i]!==records[i])?'':label(i)).filter(Boolean);
      return [art,'正核对 '+label(position-1)+'，展签 '+tags[position-1]+'，清单 '+records[position-1]+'。黄色表示已标记差异。',
        errors.length?'再检查 '+errors.join('、')+'。逐位比较字母和数字，特别留意数字的位置。':'已准确标出乙、丁两处差异。交接时保留两份原记录，请负责人核对后更正。'];
    });

  // The 31 source activities use the 2017 outline's original IDs. The
  // junior-inquiry queue exercise already lives in the shared sequence lab.
  function activity(key,title,question,controls,button,view) {
    lab('practice.'+key,title,'outline-'+key,question,controls,button,view);
  }
  // Keep the same concrete experiment when a skill and one applied project
  // ask students to examine the very same evidence, with different goals.
  const applied=[
    ['primary-responsibility',6,'用品归还的交接卡','你负责把两件物品交给下一班。请把围巾放在第二格、手套放在第六格，让接手人按约定复查。'],
    ['junior-responsibility',8,'图书角的服务前后','老师反馈找架环节求助较多。安排一位志愿者试岗，比较服务前后的求助总数。'],
    ['service-feedback',18,'把听众的反馈用到下一次讲解','访客说“展馆里到处都是陶瓶”。改善你的讲解，让同伴只靠介绍就能走到东厅 2 号柜。'],
    ['career-context',27,'资料员的一次值岗','你要交付一张差异单。沿展柜移动检查镜，对照登记清单，点出需要向负责人报告的编号。'],
    ['inquiry-improvement',19,'扩大访问时段','上一组选了上午十人就作了结论。把下午的记录逐份补入，看看延时意见占比会怎样变。'],
    ['inquiry-question',7,'观察同一种校园树','把“春天到了吗”换成“哪一棵树先开花”。逐日对比，把初次看到花的日期记在观察卡上。'],
    ['design-review',21,'带着试用指标看两版作品','试用人希望纸样能抬到 90°。设置相同的目标动作，再给第二版调整结构余量，核对两次结果。'],
    ['design-make',4,'先用样品检查第一件纸套','按虚线确定图样宽度。试折后，把第一件左侧对齐再核对另一侧，检查通过后才能继续制作。'],
    ['primary-creation',12,'给作品写找得到的标签','同伴想用名称找到二组第二版。分别试试只写组别、只写版本和两个都写，选择只会找到一份的标签。'],
    ['primary-values',2,'公共空间里的指路标志','学校要求沿校门通道走，到路牌处才转弯。调试路牌，看看遵守标志怎样帮助新同学找到还书口。'],
  ];
  for (const [key,index,title,prompt] of applied) {
    const base=labs['practice.r849.'+String(index).padStart(3,'0')];
    labs['practice.'+key]={title,model:base.model,run(root,result,id){
      base.run(root,result,id);
      root.querySelector('.project-question').textContent=prompt;
    }};
  }

  activity('primary-inquiry','课间等候有几人','相同的饮水处，哪一课间等待的人多？在两个课间用相同的开始时刻观察。',
    [range('铃响后第',1,5,2,'分钟'),range('两次观察相差',0,2,1,'分钟')],'对照观察卡',([start,diff],show)=>{
      const row1=[2,5,7,5,3],row2=[3,3,5,4,2,1,0],a=row1[start-1],b=row2[start-1+diff];
      let art=rect(0,0,360,200,sky);
      [a,b].forEach((n,i)=>{
        const y=20+i*88;
        art+=card(10,y,340,76)+txt(23,y+25,'第'+(i+1)+'次课间',ink,13,'start')+txt(23,y+53,'第 '+(start+i*diff)+' 分钟',blue,13,'start')+
          repeat(n,j=>person(111+j*26,y+59,j%2===0?jade:orange,.88))+
          rect(307,y+21,26,40,blue)+rect(313,y+10,14,14,teal);
        if(show)art+=txt(299,y+16,n+' 人',jade,13);
      });
      return [art,'第一次观察在第 '+start+' 分钟，第二次在第 '+(start+diff)+' 分钟。',
        diff?'两次看的时刻不同。把时差调到零，再比较同一时刻的队伍。':'同一时刻，两次分别有 '+a+' 人和 '+b+' 人等候。换个时刻，结论也可能变化。'];
    });

  activity('junior-values','服务点交接体验','管理员要让两批借用者都拿到资料。先把资料送到对应地点，再检查有没有人要多走一趟。',
    [range('送到东点',0,8,4,'份'),range('东点申请数',1,7,5,'份')],'比对需求和交付',([sent,demand],show)=>{
      let art=rect(0,0,360,200,'#e9f0df');
      [demand,8-demand].forEach((want,i)=>{
        const actual=i?8-sent:sent,x=94+172*i;
        art+=card(x-77,13,154,174)+txt(x,37,(i?'西点':'东点')+' · 申请 '+want+' 份')+
          repeat(want,j=>person(x-56+j*18,80,teal,.68))+
          repeat(actual,j=>rect(x-66+j*17,99,14,40,blue,2)+line(x-63+j*17,106,x-55+j*17,106,paper,2))+
          txt(x,168,'送达 '+actual+' 份',show&&actual<want?coral:jade);
      });
      return [art,'同一批八份资料，只能在两处之间调配。',sent===demand?'两处都够用。管理员核对人数再分发，能减少借用者往返。':'有 '+Math.abs(sent-demand)+' 位拿不到资料。总量充足也可能分配不合适。'];
    });

  activity('junior-creation','试装借用盒','每格只放一类文具。每种文具占一个格，试用者希望盒体不超过 24 厘米宽。调整分隔宽度试装。',
    [range('每格净宽',3,10,5,'厘米'),range('每块隔板厚度',1,3,2,'厘米')],'开展试装',([slot,wall],show)=>{
      const factor=8,total=slot*3+wall*2,w=slot*factor;
      let art=rect(0,0,360,200,ivory)+line(23,40,23+24*factor,40,jade,3)+txt(119,27,'可用宽度 24 厘米',jade);
      const sizes=[4,7,6];
      for(let i=0;i<3;i++){
        const x=23+i*(slot+wall)*factor,l=sizes[i];
        art+=rect(x,57,w,98,'#b9d2c3',2,ink);
        if(i<2)art+=rect(x+w,57,wall*factor,98,ochre,1);
        const y=show&&slot<l?116:75;
        art+=rect(x,y,l*factor,26,show&&slot<l?orange:blue,4)+txt(x+l*factor/2,y+18,l,paper,13);
      }
      art+=line(215,41,215,168,jade,1.5,'3 4')+txt(180,185,'合计 '+total+' 厘米（不计外壳）');
      return [art,'三件文具分别宽 4、7、6 厘米。每个格都要能放下对应文具。',slot<7?'先看最宽的文具。它伸出了分隔线。':total>24?'内容物都能放下，但外部可用宽度不够。':'满足两项要求。记录这一版尺寸，再请同伴按实际用途试装。'];
    });

  activity('inquiry-method','阅览点的空位','同一时刻，座位多的地方空位也多吗？记录总座位与使用情况，核查预测。',
    [range('观察时段',1,4,2),range('预计甲比乙多几个空位',-5,5,2,'个')],'点数核对',([slot,guess],show)=>{
      const used=[[8,2],[6,4],[3,5],[2,1]][slot-1],gap=2-used[0]+used[1];
      let art=rect(0,0,360,200,sky);
      [8,6].forEach((total,i)=>{
        const x=92+176*i;
        art+=card(x-80,13,160,172)+txt(x,39,label(i)+'点  ·  '+total+' 座')+
          repeat(total,j=>rect(x-68+(j%4)*35,56+Math.floor(j/4)*46,29,35,j<used[i]?teal:ivory,6,ink)+
            (j<used[i]?dot(x-54+(j%4)*35,73+Math.floor(j/4)*46,7,paper):''))+
          txt(x,170,show?'空位 '+(total-used[i])+' 个':'已坐 '+used[i]+' 人',jade);
      });
      return [art,'实色为已坐，浅色为空位。若甲比乙少，预测值可写负数。', '空位差为 '+gap+'。'+(guess===gap?'预测与本次记录相符。':'对照各点总座位减去入座人数，再比较结果。')];
    });

  activity('inquiry-evidence','被挡住的车棚','原始表格里有一个问号。移动遮挡板，看看哪些数目可以记录成零。',
    [range('遮挡板位置',1,3,2,'号'),choose('补录方式',['填零','写缺测'])],'审核计数表',([pos,how],show)=>{
      let art=outside()+rect(0,119,360,81,ivory);
      [2,1,0].forEach((n,i)=>{
        const x=61+119*i;
        art+=rect(x-55,58,110,61,'#f4e7c8')+rect(x-57,48,114,14,blue)+txt(x,149,(i+1)+' 号车棚');
        art+=repeat(n,j=>place(x-27+j*53,100,dot(-12,0,10,'none',ink,2)+dot(12,0,10,'none',ink,2)+path('M-12 0L0-14 12 0H-12M0-14L-4-19','none',teal,3)));
        art+=txt(x,177,pos===i+1?(how?'缺测':'0 辆'):n+' 辆',show&&pos===i+1&&!how?coral:jade);
      });
      const x=61+(pos-1)*119;
      art+=drag(0,rect(x-55,46,110,80,ink,4)+txt(x,91,'遮挡板 ↔',paper),119);
      return [art,'当前第 '+pos+' 号车棚被挡住。记录此刻直接看到的数量，别用前一次的印象填。',how?'写清哪个位置没有测到和原因，之后再补查。':'写零意味着看清了车棚且里面没有车。看不见时应标缺测。'];
    });

  activity('inquiry-explanation','两盆植物的观察表','窗边和书架上各放一盆。比较新增叶片数，查看还有哪些条件不相同。',
    [range('观察周',1,4,2),choose('查看附加记录',['只看叶片','查浇水记录'])],'复核原因',([week,water],show)=>{
      const leaves=[[2,3,5,6],[2,3,3,4]];
      let art=rect(0,0,360,200,sky);
      leaves.forEach((history,i)=>{
        const x=94+i*172,n=history[week-1];
        art+=card(x-78,10,156,178)+txt(x,33,(i?'书架':'窗边')+' · '+n+' 片')+
          rect(x-20,125,40,24,orange)+line(x,122,x,122-n*13,jade,3);
        art+=repeat(n,j=>place(x,117-j*13,path('M0 0Q20-24 36-13Q19 8 0 0Z',j%2?teal:jade),1,j%2?0:180));
        if(water)art+=txt(x,175,'每周 '+(i?1:2)+' 次',blue);
      });
      return [art,'模拟观察记录。两盆植物开始时各有两片叶。',show&&water?'光照位置和浇水次数都不同。可以报告叶片变化，不能只凭这组数据认定原因。':'还有一列记录没有核查。先看两盆植物的浇水情况。'];
    });

  activity('inquiry-communication','给图表加上出处','向同伴展示两次用水记录。拖动图上标尺，再补上同伴复查需要的信息。',
    [range('每格代表',2,6,4,'升'),choose('图注',['只写标题','补单位','加单位和记录号'])],'请同伴复核',([unit,legend],show)=>{
      let art=rect(0,0,360,200,sky)+card(12,9,336,182)+txt(180,33,'两次用水观察');
      art+=repeat(7,j=>line(46,153-j*17,319,153-j*17,'#ccdadd',1)+(legend?txt(30,157-j*17,j*unit,ink,11):''));
      [8,12].forEach((n,i)=>{art+=rect(88+i*119,153-17*n/unit,65,17*n/unit,i?jade:blue,2)+txt(120+i*119,176,(i?'乙':'甲')+(legend===2?' · 表 0'+(i+1):''),ink,13)});
      if(legend)art+=txt(315,35,'升',blue);
      return [art,'原始表 01 为 8 升，表 02 为 12 升。改标尺时柱高会变。',legend===2?'同伴能从图上读到单位，再按表号找回记录。改变量尺并没有改变原数。':legend?'读数有单位了，还缺可以回查的记录号。':'同伴不知道每格的单位，也无法定位记录表。'];
    });

  activity('service-need','同伴需要什么','同伴说“只请帮我把蓝纸放在桌上，红纸我自己收”。点选每叠纸的位置。',
    [choose('蓝纸',['原处','桌上','抽屉']),choose('红纸',['原处','桌上','抽屉'])],'请同伴确认',([a,b],show)=>{
      let art=rect(0,0,360,200,sky);
      ['原处','桌上','抽屉'].forEach((name,i)=>{
        const x=64+116*i;
        art+=rect(x-52,43,104,127,ivory,7,ochre,2)+txt(x,29,name)+
          (i===2?rect(x-16,153,32,6,ochre):'');
      });
      [a,b].forEach((v,i)=>{
        const x=64+116*v,y=58+49*i;
        art+=tap(i,(v+1)%3,rect(x-35,y+4,70,34,paper,2)+rect(x-29,y,70,34,i?orange:blue,2)+txt(x+6,y+22,i?'红纸':'蓝纸',paper));
      });
      return [art,'点一下纸叠，可以移到下一处。蓝纸在'+['原处','桌上','抽屉'][a]+'，红纸在'+['原处','桌上','抽屉'][b]+'。',a===1&&b===0?'需要和实际行动一致，红纸留给同伴自己收。':b!==0?'同伴没有请你动红纸。把红纸放回原处。':'再听一次地点，蓝纸要放在哪里？'];
    });

  // A shift is valid only inside the opening window with no unattended gap.
  function shift(key,title,ask,job,other,breakAt){
    activity(key,title,ask,[range(job+'开始',0,40,0,'分',5),range(other+'开始',0,40,25,'分',5),range('第一班时长',10,30,15,'分',5)],'沿时间线复查',([a,b,length],show)=>{
      const end=breakAt||40;
      let art=rect(0,0,360,200,sky)+card(8,9,344,182)+rect(80,46,4*end,108,mint,0);
      art+=repeat(7,j=>line(80+j*40,41,80+j*40,153,'#99bfb6',1)+txt(80+j*40,32,10*j,ink,12));
      [a,b].forEach((n,i)=>{
        art+=txt(42,76+55*i,i?other:job,ink,13)+drag(i,rect(80+4*n,55+55*i,4*(i?20:length),33,i?blue:jade,4)+txt(80+4*n+2*(i?20:length),77+55*i,'↔',paper,18),4);
      });
      const finish=b+20,tooLong=a+length>end||finish>end;
      const gaps=Array.from({length:end},(_,i)=>i).filter(i=>!(i>=a&&i<a+length)&&!(i>=b&&i<finish));
      if(show)for(const t of gaps)art+=rect(80+4*t,150,4,4,coral,0);
      art+=txt(182,177,'绿色为第 0 至 '+end+' 分钟的服务窗口',ink,13);
      return [art,'第二班持续 20 分钟。沿条形拖动，两班之间不应出现空档。',
        tooLong?'有一班超过了可用时段。缩短第一班或提前第二班。':gaps.length?'有 '+gaps.length+' 分钟无人接手，检查红线标出的时段。':b<=a?'覆盖了整个窗口，但两班先后次序与计划不符。':end===30&&b<a+length?'两个环节占用同一间房，时间重叠了 '+(a+length-b)+' 分钟。试着让布展结束时正好开始讲解。':'交接可行。第一班第 '+(a+length)+' 分钟结束，第二班从第 '+b+' 分钟接手。'];
    });
  }
  shift('service-plan','旧书摊位轮值表','摊位只开放 40 分钟。排好两班，确保从开始到收摊始终有人，第一班先到。','甲班','乙班',40);
  shift('project-preparation','活动室的可用时段','同伴反馈房间只能借半小时，布展人员先到，讲解组接着使用。修订时间线，让两个环节无缝交接。','布展','讲解',30);

  activity('service-action','指引台临时变更','原来在东门接待，现在老师通知改到西门。调整值岗位置和交接卡，让下一班找对地方。',
    [range('值岗点',1,3,3),range('交接卡所写位置',1,3,3)],'模拟接班',([post,record],show)=>{
      let art=outside();
      const names=['西门','中门','东门'];
      names.forEach((name,i)=>{
        const x=62+118*i;
        art+=rect(x-35,64,70,70,ivory,0)+rect(x-23,84,46,50,ink,0)+pill(x,58,82,name,i?blue:jade);
      });
      art+=drag(0,person(62+(post-1)*118,146,orange,1.25)+dot(62+(post-1)*118,125,25,'transparent'),118);
      art+=drag(1,pill(62+(record-1)*118,175,90,'交接卡 ↔',ink),118);
      if(show)art+=person(84+118*(record-1),146,teal,.9);
      return [art,'当前值岗在'+names[post-1]+'，记录指向'+names[record-1]+'。',post!==1?'先按最新通知到西门。':record!==post?'人已改到西门，接手人却会按旧记录走错。':'人和记录都到位了。交接卡还应记上变更时间和未完成事项。'];
    });

  activity('design-idea','材料架的第一张草图','矮架从下到上有三层。常用画笔要容易取，作品纸不能被其他材料压住。给两样材料标好位置。',
    [range('画笔所在层',1,3,3),range('作品纸所在层',1,3,3)],'请同伴试取',([pen,sheet],show)=>{
      let art=rect(0,0,360,200,'#e4f1f7')+rect(96,13,241,173,'#bc8153')+person(52,179,jade,2.3);
      for(let i=1;i<=3;i++)art+=rect(105,187-55*i,223,48,ivory,3)+txt(304,218-55*i,i+' 层');
      art+=drag(0,place(146,211-55*pen,rect(-23,-18,46,34,blue)+txt(0,5,'画笔',paper)), -55,true);
      art+=drag(1,place(238,211-55*sheet,rect(-32,-12,64,24,gold)+txt(0,5,'作品纸')), -55,true);
      if(show)art+=line(18,76,343,76,coral,2,'4 3');
      return [art,'试用者能取到第一、二层，两件物品需要分层放置。',pen>2?'画笔超过试用者能拿到的高度。':sheet===pen?'两件物品挤在同层，换一层试试。':'画笔可取，作品纸有单独一层。再让实际使用者检查。'];
    });

  activity('design-material','桌牌站立测试','两种等大的纸板都折成桌牌。按相同的测试时间去看，哪一张还能保持站立？',
    [range('回看记录到第',0,10,3,'秒'),range('要求维持',2,10,8,'秒')],'对照试用要求',([t,min],show)=>{
      const times=[5,10];let art=rect(0,0,360,200,sky)+rect(0,141,360,59,'#e8c393');
      times.forEach((n,i)=>{
        const x=90+180*i,angle=t>n?76:0;
        art+=txt(x,30,i?'乙板':'甲板')+
          place(x-32,142,rect(0,-91,63,91,i?teal:blue,3)+txt(32,-41,'展台',paper),1,angle)+txt(x,180,angle?'已倒下':'仍站立',ink);
      });
      return [art,'示例记录从开始至第十秒，测试条件相同。',t<min?'记录还没看到目标时长，不能提前确认。':min<=5?'第 '+min+' 秒时两张都符合要求。时间再长一些，结果可能不同。':'目标时刻只有乙板仍站立。这个结论只针对这次折法和测试环境。'];
    });

  // A visual evidence board: select original records, then inspect the
  // resulting handoff or report for missing and unnecessary evidence.
  function folder(key,title,prompt,items,required,comment,avoid=-1){
    activity(key,title,prompt,items.map((name,i)=>choose(name,['暂存','装入'],i===0?1:0)),'复查提交夹',([a,b,c,d],show)=>{
      const states=[a,b,c,d];let art=rect(0,0,360,200,sky)+path('M12 116H124L143 130H348V192H12Z','#cc863a')+rect(12,135,336,57,'#f4c478',8);
      states.forEach((on,i)=>{
        const x=49+87*i,y=on?101:16;
        const fill=show&&on&&i===avoid?'#ffd0b4':on?ivory:paper;
        art+=tap(i,1-on,rect(x-38,y,76,73,fill,6,on?ochre:'#9ebec3')+line(x-24,y+14,x+20,y+14,on?teal:blue,4)+line(x-24,y+23,x+4,y+23,on?jade:blue,3)+txt(x,y+51,items[i],ink,13));
      });
      art+=txt(180,190,'提交夹 · '+states.filter(Boolean).length+' 份',ink,12);
      const missing=required.filter(i=>!states[i]);
      return [art,'点击材料放入或移出提交夹。已装入：'+(items.filter((_,i)=>states[i]).join('、')||'暂无')+'。',
        states[avoid]?'请先移出“'+items[avoid]+'”，这份材料不应随本次记录提交。':missing.length?'还缺“'+items[missing[0]]+'”。'+comment:'关键材料都在。'+comment];
    });
  }
  folder('career-action','登记员的异常交接','登记时发现两张票编号相同。保留原票据、异常位置和接收人，不抄录私人电话。',
    ['原票据','异常位置','接收人','私人电话'],[0,1,2],'接手者应能回到原始票据核对差异。',3);
  folder('career-reflection','模拟岗位复盘','准备一份岗位复盘，让同伴能核对实际动作、接手人的反馈和下一次改法。',
    ['模拟记录','本人排名','接班反馈','改动计划'],[0,2,3],'排名无法解释哪个动作需要重做。');
  folder('project-implementation','现场调整记录','原定周三观察，因场地关闭改到周五。把原计划、变更原因和最后的实际记录交给下一组。',
    ['周三计划','周五实录','封场通知','活动照片'],[0,1,2],'改动单要同时解释时间变化和实际完成情况。');
  folder('project-summary','让同伴复查修订过程','同伴追问“原始人数在哪里，图表改了什么”。为两次追问准备证据。',
    ['原始人数','展示封面','初版图表','修订图表'],[0,2,3],'用原数回查图表，再对照两版标出改动。');
  folder('evaluation-development','把评价换成行动','同伴只收到排名，还不知道怎么改进。选出能说明做法、困难和下次行动的三件材料。',
    ['名次表','成功示例','困难记录','下轮目标'],[1,2,3],'反馈要能指向一次可观察的改动。');
  folder('evaluation-record','活动记录能复查吗','活动完成后，老师要知道你何时做了什么、负责哪部分，并能回查到作品。',
    ['日期任务','角色分工','作品编号','合影'],[0,1,2],'仅有合影无法核实每个人完成的工作。');
  folder('evaluation-portfolio','给成长档案挑材料','准备公开交流的档案。展示作品从试用到改进的过程，移除同伴私人联系方式。',
    ['私人电话','试作稿','试用反馈','修订稿'],[1,2,3],'把反馈放在两次作品之间，就能说明为什么改。',0);

  return labs;
})();
