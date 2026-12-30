// Task-specific mini experiments. All readings come from the local models
// below. No exercise data, attempt storage, sound or external services.
const physicsPlusLabs = (() => {
  const bank={};
  const {range:R,choose:C,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,ivory,paper,
    rect:b,dot:d,line:l,path:p,txt:t,place:at,repeat:r,pill,tap,drag,grip,chip,tree,person,card}=projectLabKit();
  const grid='#c6dadd',tau=2*Math.PI,rad=a=>a*Math.PI/180,sin=a=>Math.sin(rad(a)),cos=a=>Math.cos(rad(a));
  const fmt=(v,n=2)=>+v.toFixed(n),signed=(v,n=2)=>fmt(v,n)>0?'+'+fmt(v,n):String(fmt(v,n));
  const xy=(x,y,m,a)=>[x+m*cos(a),y+m*sin(a)];
  const seg=(points,color=ink,w=2,dash='')=>'<polyline points="'+points.join(' ')+'" fill="none" stroke="'+color+'" stroke-width="'+w+'" stroke-dasharray="'+dash+'" stroke-linejoin="round" stroke-linecap="round"/>';
  const arrow=(x,y,u,v,c=jade,w=2.6)=>{
    const len=Math.hypot(u-x,v-y);
    if(len<.01)return d(x,y,2,c);
    return l(x,y,u,v,c,w)+at(u,v,p('M1 0L-8-4L-7 0L-8 4Z',c),Math.min(1,len/9),Math.atan2(v-y,u-x)*180/Math.PI);
  };
  const ring=(x,y,s,c=ink,w=1.7)=>d(x,y,s,'none',c,w);
  const foot=s=>pill(180,207,338,s,ink);
  const badge=(x,y,label,c=blue)=>d(x,y,12,c)+t(x,y+5,label,paper,14);
  const label=(x,y,w,s,c=jade)=>b(x-w/2,y-13,w,26,paper,7,c,1.3)+t(x,y+5,s,c,14);
  const meter=(x,y,w,a,c=jade)=>b(x,y,w,13,'#d8e7e4',4)+b(x,y,w*a,13,c,4);
  const tab=(i,k,current,x,y,w,s)=>tap(i,k,chip(x,y,w,s,k===current));
  const rail=(i,v,lo,hi,y=167,x=43,w=274)=>{
    const a=w/(hi-lo),u=x+a*(v-lo);
    return l(x,y,x+w,y,grid,5)+l(x,y,u,y,teal,5)+t(x-21,y+5,lo,ink,13)+t(x+w+21,y+5,hi,ink,13)+grip(u,y,i,a);
  };
  const icon=(x,y,out,c=blue,size=11)=>d(x,y,size,paper,c,2)+
    (out?d(x,y,size*.35,c):at(x,y,p('M-5-5L5 5M5-5L-5 5','none',c,2),size/11));
  const bulb=(x,y,lit)=>at(x,y,d(0,0,14,lit?gold:paper,ink,2)+p('M-9-9L9 9M-9 9L9-9','none',ink,1.7));
  const name=i=>['甲','乙','丙','丁'][i];
  function add(id,model,title,task,fields,draw) {
    if(Object.hasOwn(bank,id))throw Error('Duplicate physics lab '+id);
    bank[id]={model:'phys-'+model,title,run(root,result) {
      const make=(tag,cls='',s='')=>{const el=document.createElement(tag);el.className=cls;el.textContent=s;return el;};
      const node=make('div','physics-plus');
      node.append(make('p','px-task',task));
      const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
      svg.setAttribute('viewBox','0 0 360 230');svg.setAttribute('role','img');svg.setAttribute('focusable','false');
      node.append(svg);root.append(node);
      const values=fields.map(s=>s.start),sync=[];
      function paint(){
        const [art,note]=draw(...values);
        svg.innerHTML=art;
        svg.setAttribute('aria-label',title+'。'+note);
        result.textContent=note;
        sync.forEach(fn=>fn());
      }
      function change(i,v){
        const spec=fields[i],lo=spec.min??0,hi=spec.max??(spec.labels.length-1),step=spec.step??1;
        const next=fmt(Math.min(hi,Math.max(lo,lo+Math.round((v-lo)/step)*step)),6);
        if(next===values[i])return;
        values[i]=next;paint();
      }
      fields.forEach(({name,labels,min,max,step,unit},i)=>{
        const row=make(labels?'div':'label','px-row');
        row.append(make('strong','',name));
        if(labels){
          row.setAttribute('role','group');row.setAttribute('aria-label',name);
          labels.forEach((v,j)=>{
            const btn=make('button','',v);btn.type='button';btn.onclick=()=>change(i,j);
            row.append(btn);sync.push(()=>btn.setAttribute('aria-pressed',String(j===values[i])));
          });
        }else{
          const f=make('input'),mark=make('b');f.type='range';f.min=min;f.max=max;f.step=step;
          f.setAttribute('aria-label',name);f.oninput=()=>change(i,f.valueAsNumber);
          sync.push(()=>{f.value=values[i];mark.textContent=values[i]+' '+unit;f.setAttribute('aria-valuetext',mark.textContent);});
          row.append(f,mark);
        }
        node.append(row);
      });
      let moving;
      svg.onclick=e=>{
        const hit=e.target.closest('[data-tap]');if(hit)change(+hit.dataset.tap,+hit.dataset.value);
      };
      svg.onpointerdown=e=>{
        const hit=e.target.closest('[data-control]');if(!hit||e.button!==0||moving)return;
        const i=+hit.dataset.control,axis=hit.dataset.vertical?'clientY':'clientX';
        moving={id:e.pointerId,i,axis,x:e[axis],v:values[i],unit:+hit.dataset.unit};
        svg.setPointerCapture(e.pointerId);e.preventDefault();
      };
      svg.onpointermove=e=>{
        if(moving?.id!==e.pointerId)return;
        const {i,axis,x,v,unit}=moving;
        change(i,v+(e[axis]-x)*360/svg.getBoundingClientRect().width/unit);
      };
      svg.onpointerup=svg.onpointercancel=svg.onlostpointercapture=e=>{if(moving?.id===e.pointerId)moving=null;};
      paint();
    }};
  }


  // Horizontal magnetic field. An external two-pole approximation is used
  // for direction only. Positive screen y is down and angles are clockwise.
  const north=coral,south=blue;
  const needle=(x,y,a,size=20,mark=true)=>at(x,y,
    d(0,0,24,paper,'#acc8cb',1.4)+at(0,0,p('M-21 0L0-5V5Z',south)+p('M21 0L0-5V5Z',north)+d(0,0,2.8,ink),1,a),size/24)+
    (mark?t(...xy(x,y+4,size+7,a),'N',north,12):'');
  function bar(x,y,side=1,w=120,h=34){
    return b(x-w/2,y-h/2,w/2,h,side===1?north:south,2)+b(x,y-h/2,w/2,h,side===1?north:south,2)+
      t(x-w*.35,y+5,side===1?'N':'S',paper,15)+t(x+w*.35,y+5,side===1?'S':'N',paper,15);
  }
  function field(x,y,polarity=1){
    let u=0,v=0;
    for(const i of [-1,1]){
      const dx=x-180-i*53,dy=y-93,k=-polarity*i/Math.max(1,Math.hypot(dx,dy))**3;
      u+=k*dx;v+=k*dy;
    }
    return Math.atan2(v,u)*180/Math.PI;
  }
  function fluxPaths(side,levels=[28,50,77],mark=true){
    let art='';
    for(const q of levels)for(const sign of [-1,1]){
      let x=180,y=93+q*sign;
      const half=[[x,y]];
      for(let i=0;i<150;i++){
        const a=field(x,y);
        [x,y]=xy(x,y,1.7,a);half.push([x,y]);
        if(Math.abs(y-93)<14&&x<=240)break;
      }
      const curve=half.slice(1).reverse().map(([x,y])=>[360-x,y]).concat(half);
      art+=seg(curve,'#75a7a0',1.3);
      if(mark)art+=arrow(180-7*side,93+q*sign,180+7*side,93+q*sign,jade,1.8);
    }
    return art;
  }
  const probePoints=[[64,93],[118,40],[180,30],[242,40],[296,93],[180,155]];
  const pointField=(pos,side)=>{
    const [x,y]=probePoints[pos],a=field(x,y,side);
    return needle(x,y,a,20)+arrow(...xy(x,y,29,a),...xy(x,y,43,a),north,2.3);
  };
  add('physics.map-a-magnetic-field-with-a-compass-and-distinguish-a-diagram-from-physical-lines','tangent','用六个测点检验画线方向',
    '点测点，再翻转条形磁体。红色尖端是小磁针的 N 极。对照针尖与绿线在该点的局部走向，曲线按两极近似模型绘出。',
    [C('测点',['左侧','左上','正上','右上','右侧','正下'],2),C('左端磁极',['N','S']),C('磁感线',['显示','隐藏'])],
    (pos,k,hide)=>{
      const side=k?-1:1,[x,y]=probePoints[pos],a=field(x,y,side);
      return [(hide?'':fluxPaths(side,[32,63]))+bar(180,93,side)+
        probePoints.map(([u,v],j)=>tap(0,j,j===pos?needle(u,v,a,19):
          d(u,v,16,paper,grid,1.5)+t(u,v+5,j+1,ink,14))).join('')+
        foot('第 '+(pos+1)+' 点 · N 端指向给出局部场方向'),
        '从针心看向红端。磁感线的切向应与此处磁场相同，非零场处不能有两条不同方向的线相交。弱到看不出偏转，也不能据此断言磁场为零。'];
    });
  add('physics.compass-local-north','needle-pair','两根小磁针各指向哪里？',
    '甲针固定在左侧轴线上。点选乙的测点，再比较两根针的红色北极。假设条形磁体占主导，忽略地磁。',
    [C('乙的测点',['磁体正上方','磁体右侧','磁体正下方']),C('翻转磁体',['左 N','左 S'])],
    (i,k)=>{
      const side=k?-1:1,pos=[2,4,5][i];
      return [bar(180,93,side)+pointField(0,side)+t(64,139,'甲',ink,14)+
        [2,4,5].map((j,m)=>tap(0,m,j===pos?pointField(j,side):badge(...probePoints[j],m+1,teal))).join('')+
        t(probePoints[pos][0],probePoints[pos][1]+(pos===5?-32:36),'乙',ink,14)+
        foot('甲向'+(k?'右':'左')+' · 乙向'+(Boolean(k)===(pos===4)?'右':'左')),
        '在轴线外侧，磁场从 N 极指出或指向 S 极。在中垂线处，方向从 N 极一侧指向 S 极一侧。分点记录，不要照抄甲的箭头。'];
    });
  add('physics.distinguish-a-compass-reading-of-earths-field-from-a-local-disturbance','bias','移开磁扣，再读一次指南针',
    '保持针的位置不动，拖动模拟磁扣。设当地水平地磁场朝上，磁扣在针处另加一个向右的场，强度采用简化的距离三次方反比。',
    [R('磁扣距离',1,6,2,'格'),C('附近磁扣',['保留','移走'])],
    (z,off)=>{
      const a=Math.atan(off?0:8/z**3)*180/Math.PI,x=151+z*24;
      return [ring(88,91,57,grid,3)+l(88,32,88,149,teal,1.5,'4 3')+t(88,21,'北',ink,14)+
        needle(88,91,a-90,37)+
        (off?t(254,84,'移开局部磁源',blue,14):drag(0,bar(x,91,-1,63,32)+t(x,131,'磁扣',ink,14),24))+
        rail(0,z,1,6)+foot('偏东约 '+fmt(a,1)+'°'),
        '静止后指针沿合磁场定向。'+(off?'当前只保留地磁背景。':'距离变化时，局部干扰也会变。')+
        '移开磁源再复测，比较同一位置的结果。真实地磁方向还可能偏离地理北。'];
    });
  add('physics.distinguish-magnetic-attraction-from-a-pole-identification','pole-test','吸住就一定是磁体吗？',
    '点选待测物，再翻转已知磁体。用同一物体比较吸引和排斥，箭头仅表示左右方向。',
    [C('已知相对端',['N 极','S 极']),C('待测物',['左端 N','左端 S','软铁块'],2)],
    (k,q)=>{
      const repel=k===q,sign=repel?-1:1;
      return [t(88,38,'已知磁体',ink,15)+t(272,38,'待测物',ink,15)+
        tap(0,1-k,bar(88,91,k?1:-1))+
        tap(1,(q+1)%3,q===2?b(212,74,120,34,'#7b9099')+t(272,96,'软铁',paper):bar(272,91,q?-1:1))+
        arrow(88,146,88+sign*52,146,north)+arrow(272,146,272-sign*52,146,blue)+foot(repel?'出现排斥':'出现吸引'),
        repel?'排斥表明相对的两端是同名磁极。已知端为 '+(k?'S':'N')+'，待测端也相同。':
        '异名磁极会相吸，软铁也能被磁化而受到吸引。仅凭这次吸引，无法证明待测物原来就有磁性。'];
    });
  add('physics.filings-pattern-limit','filings','给无箭头的铁屑图定向',
    '细短线模拟铁屑排列。点选左端极性，先看相同的条纹，再放入小磁针。中央色块暂时遮住了磁极标记。',
    [C('左端磁极',['N 极','S 极']),C('观察工具',['只看铁屑','加入磁针'])],
    (k,probe)=>{
      const s=k?-1:1;
      return [r(20,i=>r(10,j=>{
        const x=17+i*17,y=14+j*17,a=field(x,y,s);
        return l(...xy(x,y,-4.6,a),...xy(x,y,4.6,a),'#55767b',1.6);
      }))+b(115,73,130,40,ink,5)+t(180,98,'遮住标记',paper,14)+
        tap(1,1-probe,probe?needle(180,37,s===1?0:180,25):d(180,37,18,paper,grid)+t(180,42,'＋',jade,18))+
        foot(probe?'此处 N 端朝'+(k?'左':'右'):'点 ＋ 放入一枚小磁针'),
        '反转磁极，铁屑条纹的大致走向不变。条纹能提示分布，却没有箭头。'+(probe?'小磁针的 N 端补上了方向证据。':'试试加入磁针再反转。')];
    });
  add('physics.suke9-lower-declination','declination','沿真正的北线量偏角',
    '甲、乙分别是两个地方的记录。以地理北为零，偏东记正，偏西记负。拖动刻度下的圆点，比较两方向的小夹角。',
    [R('甲的磁偏角',-15,15,3,'°'),R('乙的磁偏角',-15,15,-5,'°')],
    (a,z)=>{
      const desc=v=>v?'北偏'+(v>0?'东':'西')+Math.abs(v)+'°':'正北';
      return [r(7,i=>{
        const v=i*5-15;return l(180,143,...xy(180,143,107,v-90),v?grid:ink,v?1:2);
      })+t(180,24,'地理北',ink,14)+
        arrow(180,143,...xy(180,143,105,a-90),blue)+arrow(180,143,...xy(180,143,86,z-90),coral)+
        label(65,72,110,'甲 '+desc(a),blue)+label(295,72,110,'乙 '+desc(z),coral)+rail(0,a,-15,15,169,52,256)+
        foot('两方向夹角 '+Math.abs(a-z)+'°'),
        '甲的偏角大小为 '+Math.abs(a)+'°，乙为 '+Math.abs(z)+'°。在这段小角度范围内，两方向的夹角是 |'+a+' − ('+z+')| ＝ '+Math.abs(a-z)+'°。'];
    });
  add('physics.suke9-lower-field-evidence','deflection','磁体不碰针，针也会转吗？',
    '点磁体改变朝向。假设地磁水平分量朝上，磁体在针处产生向左或向右的等强分量。比较直接观察和解释。',
    [C('磁体状态',['移走','左端 N','左端 S'],1)],
    k=>[t(87,27,'地磁北向',ink,14)+l(87,37,87,142,teal,1.5,'4 3')+needle(87,94,-90+[0,-45,45][k],38)+
      tap(0,(k+1)%3,k?bar(251,94,k===1?1:-1):label(250,94,131,'放入磁体'))+
      arrow(145,148,178,148,blue)+t(236,153,'始终有间隔',blue,14)+
      foot(['只受背景场影响','向左偏转','向右偏转'][k]),
      '能直接看见的是针的方向'+(k?'发生了变化。':'回到原来的北向。')+'磁场是用来解释这一变化的物理概念。']);
  add('physics.suke9-lower-local-arrow','map-north','纸面方向和地理方向相同吗？',
    '小磁针已经静止，红端是 N。改变地理北箭头和针尖的朝向，先记录纸面方向，再按图例换成地理方向。',
    [C('图例北向',['上','右','下','左'],1),C('红端指向',['上','右','下','左'],2)],
    (n,u)=>{
      const dirs=['北','东','南','西'];
      return [tap(0,(n+1)%4,ring(94,93,63,grid)+arrow(94,93,...xy(94,93,39,90*n-90),blue)+
        t(...xy(94,98,52,n*90-90),'北',blue,15))+
        tap(1,(u+1)%4,needle(263,93,u*90-90,49))+t(94,178,'图例',ink,14)+t(263,178,'测点 P',ink,14)+
        foot('纸面向'+['上','右','下','左'][u]+' · 地理'+dirs[(u-n+4)%4]+'方'),
        '针心指向 N 端就是磁场方向。把图例的北向顺时针转 90° 得到东向，以此类推。'];
    });
  add('physics.suke9-lower-model','flux-lines','一块磁体，两种画法',
    '拖动圆点改变绘图时选取的线数。条形磁体和 P 点都没有移动。再翻转磁体，看局部箭头如何变化。',
    [R('每侧画线条数',2,6,3,'条'),C('左端磁极',['N','S'])],
    (n,k)=>{
      const side=k?-1:1;
      return [fluxPaths(side,Array.from({length:n},(_,i)=>26+46*i/(n-1)))+bar(180,93,side)+
        d(180,21,4,ink)+t(212,17,'P',ink,13)+arrow(180-17*side,21,180+17*side,21,north)+
        rail(0,n,2,6,176)+foot('同一磁体 · 画了 '+(2*n)+' 条外部曲线'),
        'P 点箭头沿曲线的切向。这里改变的是示意线数量，磁场并未因此变强。只有在同一绘图约定下才可借疏密比较强弱。'];
    });
  add('physics.suke9-lower-pole','pole-regions','铁屑在哪儿最集中？',
    '横拖观察框，对照条形磁体中央和两端。图中短线数量是定性示意，不是测量磁场强度的单位。',
    [R('观察位置',-3,3,-3,'格'),C('极性标记',['遮住','揭开'])],
    (i,show)=>{
      const x=180+i*35;
      return [r(7,j=>r(2,h=>r(1+Math.abs(3-j)**2,m=>{
        const u=75+j*35+(m%5-2)*5,v=92+(h?1:-1)*(42+Math.floor(m/5)*15);
        return l(u,v,u+(m%3-1)*4,v-9,ink,1.8);
      })))+(show?bar(180,92,1,236,42):b(62,71,236,42,'#4f7082',2)+t(180,97,'标记已遮住',paper))+
        drag(0,b(x-17,17,34,139,'#ffc75d29',5,ochre,2),35)+rail(0,i,-3,3,172)+
        foot(Math.abs(i)===3?'端部附近 · 铁屑较集中':i===0?'中部附近 · 铁屑较少':'继续比较两端和中央'),
        '两端对铁屑的吸引通常较明显。两端都能吸引，单看疏密还分不出哪一端是 N。'];
    });
  add('physics.suke9-lower-ring','ring-stack','沿三个磁环逐面找相邻磁极',
    '点磁环翻面。下面的磁环保持上端为 N。模型把磁环固定在支架上，只看相邻两面吸引或排斥的趋势。',
    [C('中环上表面',['N','S'],1),C('顶环上表面',['N','S'])],(mid,top)=>{
      const face=[top,mid,0],repel=i=>face[i]!==face[i+1];
      return [b(103,9,14,171,grid,4)+r(3,i=>{
        const y=14+65*i,F=face[i];
        const body=at(110,y,b(-50,0,100,15,F?south:north,4)+b(-50,15,100,15,F?north:south,4)+
          t(0,12,F?'S':'N',paper,13)+t(0,27,F?'N':'S',paper,13)+t(-78,21,['顶','中','底'][i],ink,14));
        return i===2?body:tap(1-i,1-F,body);
      })+r(2,i=>{
        const y=61+65*i,sg=repel(i)?1:-1;
        return arrow(110,y-7*sg,110,y-15*sg,blue,2)+arrow(110,y+7*sg,110,y+15*sg,blue,2)+
          t(250,y+5,(face[i]?'N':'S')+' 对 '+(face[i+1]?'S':'N')+' · '+(repel(i)?'相斥':'相吸'),ink,15);
      })+foot('从底环上表面开始往上读'),
      '同名相斥，异名相吸。每个磁环的上、下表面极性相反。'+(repel(0)&&repel(1)?'当前两处都相斥，顶环下表面为 S。':'翻转中环会同时改变它上、下两处的相对极性。')];
    });


  // Side and end views of a coil. The circulation is the conventional current.
  function coil(x,y,n,amp,showCore=true){
    return at(x,y,(showCore?b(-65,-13,130,26,'#65818c',4):'')+
      r(n,i=>{
        const h=-50+100*i/(n-1);
        return seg([[h-4,18],[h+3,-18]],amp?ochre:'#7a9094',3)+l(h-4,18,h+1,18,ink,1.4);
      })+l(-72,18,-54,18,ink)+l(53,-18,72,-18,ink));
  }
  const loopEnd=(x,y,N)=>at(x,y,
    ring(0,0,39,ochre,5)+ring(0,0,31,'#d09564',1.7)+
    arrow(N?11:-11,-39,N?-10:10,-39,ink)+arrow(N?-11:11,39,N?10:-10,39,ink)+
    d(0,0,19,N?north:south)+t(0,6,N?'N':'S',paper,17));
  const wireNeedle=(x,y,dir,tilt=0)=>at(x,y,
    d(0,0,42,sky)+l(0,-47,0,47,blue,1.3,'4 3')+needle(0,0,-90-dir*43+tilt,30)+
    (dir?arrow(-51,dir*28,-51,-dir*28,ochre):l(-51,28,-51,-28,ink,2,'3 4')));
  add('physics.electromagnet-current-effect','ampere-turns','匝数、电流与磁性',
    '同一根线芯，忽略剩磁和饱和。每画一圈代表 10 匝。用安匝数 N × I 比较励磁作用，不把它当成能吸起的重量。',
    [R('线圈匝数',40,160,80,'匝',20),R('电流',0,1,0.5,'A',0.1)],(n,i)=>{
      const f=fmt(n*i);
      return [coil(95,67,n/10,i)+t(95,119,n+' 匝',ink,14)+
        b(184,34,159,90,paper,8)+t(264,61,'N × I ＝ '+f,ink,15)+meter(202,78,122,f/160)+
        t(264,113,i?'励磁作用示意':'电流为零',jade,14)+rail(0,n,40,160,166,54,252)+foot('当前电流 '+i+' A · '+f+' 安匝'),
        i?'保持电流不变，再只改匝数。固定结构、匝数时，增大电流也会增强励磁。电源相同不保证电流相同。':'电流为零，线圈电流产生的磁场消失。'];
    });
  add('physics.determine-solenoid-poles-from-current-circulation-not-drawing-orientation','circulation','转纸面还是反转电流？',
    '正对固定端面。点图旋转纸面半圈，或改变实际绕线和供电方向。箭头表示常规电流。观察 N 极究竟什么时候改变。',
    [C('绕向',['原绕向','反绕']),C('电流接入',['原方向','反向']),C('纸面',['原位','半圈'])],(r,k,v)=>{
      const N=r===k;
      return [tap(2,1-v,at(102,94,loopEnd(0,0,N)+at(0,-59,tagCorner()),1,180*v))+
        t(255,60,'正对同一端',ink,15)+label(255,99,119,N?'逆时针':'顺时针',blue)+t(255,145,'该端为 '+(N?'N':'S')+' 极',N?north:south,15)+
        foot('橙色角标随纸面转动'),
        '端面电流逆时针时为 N，顺时针时为 S。'+(v?'纸面旋转没有改变真实电流。':'只改其中一个电气条件，真实绕行方向反转。')];
      function tagCorner(){return p('M-9 4H9L0-7Z',ochre);}
    });
  add('physics.check-a-solenoid-pole-claim-with-an-external-field-arrow','pole-label','用外部箭头追查标错的一端',
    '箭头和右侧小磁针来自同一个场。点线圈换一套标注，再和磁针红端核对。忽略地磁场，线圈示意只画外形。',
    [C('上方箭头',['向右','向左']),C('标注左端',['N','S'],1)],(dir,k)=>{
      const sign=dir?-1:1;
      return [fluxPaths(sign,[37,65])+tap(1,1-k,coil(180,93,12,1)+badge(103,93,k?'S':'N',k?south:north)+badge(257,93,k?'N':'S',k?north:south))+
        needle(309,93,dir?0:180,21)+foot('线圈右侧 · 针的 N 端向'+(dir?'右':'左')),
        '外部磁感线从 N 极到 S 极。此图右端应为 '+(dir?'N':'S')+' 极，当前标签与测点方向'+(dir===k?'一致。':'矛盾。点线圈试着对换标签。')];
    });
  add('physics.isolate-current-caused-compass-deflection-with-off-and-reversed-controls','oersted','通电、断电、反向三次记录',
    '磁针在南北向直导线下方。上方为北，左为西，导线在图中移到针旁以免遮挡。点记录卡放大观察，角度只作示意。',
    [C('观察电流',['断开','向北','向南'],1),C('外来磁场',['已移走磁扣','磁扣不固定'])],(i,k)=>{
      const dirs=[0,1,-1];
      return [r(3,j=>tap(0,j,b(6+117*j,11,113,165,i===j?mint:paper,8)+
        t(63+117*j,35,['断开','向北','向南'][j],ink,15)+
        at(70+117*j,98,wireNeedle(0,0,dirs[j],k?[15,-22,23][j]:0),i===j?.93:.75)+
        t(63+117*j,161,k?'有干扰':['朝北','偏西','偏东'][j],blue,14)))+
        foot(k?'额外改变了磁源位置':'导线与指针的位置固定'),
        k?'磁扣也会影响指针，三次读数无法只归因于电流。移走额外磁源再比较。':
        ['先记录断电方向作为参照。','通电后针发生偏转，说明电流产生了磁场。','电流反向，导线产生的磁场也反向，针相对原方向偏向另一边。'][i]];
    });
  const record=(i,y,label,n,u,num,active)=>tap(0,i,b(11,y,338,37,active?mint:paper,6)+
    t(40,y+24,label,ink,15)+t(121,y+24,n+' 匝',ink,15)+t(209,y+24,u+' A',blue,15)+t(299,y+24,num+' 枚',ink,15));
  add('physics.suke9-lower-coil-claims','control-current','多吸了多少能归因于匝数？',
    '固定铁芯和铁片规格。甲是基准，点乙或丙和它比较。数据为课堂模拟记录，吸起的枚数不是磁场单位。',
    [C('和甲比较',['乙','丙'],1)],i=>{
      const n=i?26:21;
      return [t(180,23,'编号　　　　匝数　　　　电流　　　　吸起数',ink,14)+
        b(11,34,338,37,sky,6)+t(40,58,'甲',ink,15)+t(121,58,'80 匝',ink,15)+t(209,58,'0.4 A',blue,15)+t(299,58,'15 枚',ink,15)+
        record(0,78,'乙',120,.4,21,!i)+record(1,122,'丙',120,.6,26,i)+foot('比甲多 '+(n-15)+' 枚 · 约 '+fmt((n-15)/15*100,1)+'%'),
        i?'丙的匝数和电流同时增大，不能分清各自贡献。':'甲乙电流相同。增加量以甲为基准，(21 − 15) ÷ 15 ＝ 40%。'];
    });
  add('physics.suke9-lower-coil-data','control-turns','从三份记录挑出匝数对照组',
    '三个模型用相同铁芯和同规格铁片。点两组的名称，对照匝数和电流，再读第二组吸起的枚数是第一组的几倍。',
    [C('比较组',['甲与乙','甲与丙','乙与丙'],1)],i=>{
      const data=[[50,.3,12],[100,.3,18],[100,.5,24]],pair=[[0,1],[0,2],[1,2]][i];
      const [a,z]=pair.map(j=>data[j]);
      return [r(2,j=>{
        const y=49+83*j;
        return coil(85,y-6,[a,z][j][0]/10,1)+t(85,y+32,name(pair[j])+' · '+[a,z][j][0]+' 匝',ink,14)+
          t(211,y+1,[a,z][j][1]+' A',blue,15)+r([a,z][j][2],m=>d(269+(m%6)*12,y-20+11*Math.floor(m/6),4,jade))+
          t(300,y+32,[a,z][j][2]+' 枚',ink,14);
      })+tap(0,(i+1)%3,foot('下一组  ↻　枚数比约 '+fmt(z[2]/a[2]))) ,
      ['甲乙只改变匝数，18 ÷ 12 ＝ 1.5。','甲丙同时改变匝数和电流。','乙丙匝数相同，可用于比较电流变化。'][i]];
    });
  add('physics.suke9-lower-current-field','probe-position','前后两次，针还在原处吗？',
    '模型把同一根南北向导线放在针的上方。点右图开关，再比较保持针位置和移到另一测点的记录。',
    [C('第二次',['断电','通电'],1),C('针的位置',['保持不变','移到远处'])],(on,far)=>[
      t(87,27,'起初 · 断电',ink,15)+wireNeedle(87,97,0)+
      tap(0,1-on,t(264,27,'后来 · '+(on?'通电':'断电'),ink,15)+wireNeedle(264,97,on*(far?.21:1))+
        label(264,164,127,far?'另一测点':'同一测点'))+foot(far?'位置也变了':on?'可对照通断':'两次都没通电'),
      far?'换了测点，针到导线的距离也变了。把位置固定后再观察通断差异。':
      on?'同一点通电前后指向不同，可作为电流周围存在磁场的证据。':'只记录了背景方向，还没有比较通电状态。']);
  add('physics.suke9-lower-reverse-coil','view-end','从两个端面看同一线圈',
    '同一个线圈，左右两位观察者各自正对最近的端面。点击观察者切换视角，再单独改变电流方向。',
    [C('观察端',['左端','右端']),C('左端所见',['逆时针','顺时针'])],(view,k)=>{
      const N=view===k;
      return [coil(180,48,12,1)+r(2,j=>tap(0,j,person(48+j*264,74,view===j?ochre:teal)+
        arrow(61+j*238,52,95+j*170,52,view===j?ochre:teal)))+
        loopEnd(113,134,N)+t(246,120,view?'从右端看':'从左端看',ink,15)+t(246,151,N?'逆时针':'顺时针',blue,16)+
        foot('正对你的这一端为 '+(N?'N':'S')+' 极'),
        '只换观察端，看到的绕行方向就相反，近端也换成另一极。保持观察端不动再反转电流，才是同一端极性改变。'];
    });
  add('physics.suke9-lower-solenoid','field-analogy','条形磁体换成通电螺线管',
    '点中央器件，在同一位置换入等效的通电螺线管。这里比较外部方向与大致形状，曲线不表示两者场强处处相等。',
    [C('器件',['条形磁体','通电螺线管']),C('场线出口',['左端','右端'])],(q,k)=>[
      fluxPaths(k?-1:1)+tap(0,1-q,q?coil(180,93,14,1,false)+badge(98,93,k?'S':'N',k?south:north)+badge(262,93,k?'N':'S',k?north:south):
      bar(180,93,k?-1:1))+foot((q?'通电螺线管':'条形磁体')+' · 外部从 '+(k?'右向左':'左向右')),
      '通电螺线管的外部磁场与条形磁体相似。根据外部箭头，本图 '+(k?'右':'左')+' 端为 N 极。']);


  // Induction and changing signals. Waveforms are computed snapshots and
  // normalized comparisons, not recordings or audio.
  const wave=(x,y,w,h,cycles,fn,c=blue)=>l(x,y,x+w,y,grid,1.4)+
    seg(Array.from({length:161},(_,i)=>[x+w*i/160,y-h*fn(360*i*cycles/160)]),c,2.3);
  function galvo(x,y,i,unit='μA'){
    return at(x,y,b(-64,-46,128,90,paper,11,grid)+
      r(13,j=>{
        const a=-150+j*10;
        return l(...xy(0,26,j%3?42:36,a),...xy(0,26,47,a),ink,j%3?1.1:2);
      })+t(-44,-5,'−',ink,14)+t(44,-5,'＋',ink,14)+t(0,-28,'0',ink,13)+
      arrow(0,26,...xy(0,26,39,-90+10*i),north)+d(0,26,4,ink)+t(0,41,unit,blue,12));
  }
  add('physics.suke9-lower-induction-question','two-questions','电流生磁和磁生电，测量对象相同吗？',
    '左图观察通电导线旁的磁针。右图观察闭合线圈旁磁体运动时的电流计。分别点两台仪器，比较能观察到什么。',
    [C('导线',['断电','通电'],1),C('线圈旁磁体',['静止','靠近','远离'])],(i,m)=>[
      tap(0,1-i,wireNeedle(90,73,i)+label(86,149,132,i?'导线通电':'导线断电'))+
      tap(1,(m+1)%3,galvo(261,71,[0,4,-4][m],'G')+label(261,149,151,['磁体静止','磁体靠近','磁体远离'][m]))+
      foot('左看针的方向 · 右看有无感应电流'),
      (i?'左针偏转，支持电流产生磁场。':'断电先看背景方向。')+
      (m?'右图中磁通量变化，电流计发生偏转。':'磁体虽在旁边，磁通量不变，右表无持续偏转。')]);
  const rails=(v,B,open=false)=>{
    const dir=v*B;
    return r(3,j=>r(3,h=>icon(107+64*j,62+h*36,B<0,teal,8)))+
      seg([[246,38],[44,38],[44,76]],ink,3)+seg([[44,119],[44,157],[246,157]],ink,3)+
      d(44,98,21,paper,ink,2)+t(44,103,'G',ink,14)+l(202,34,202,open?146:162,ochre,7)+
      (v?arrow(202,21,202+v*39,21,blue):'')+(dir&&!open?arrow(186,98+dir*27,186,98-dir*27,north):'');
  };
  add('physics.compare-induced-current-polarity-using-motion-and-field-reversal-in-a-generator-demo','induced-sign','切割方向和磁场方向一起改',
    '闭合框的右边是活动导体。叉号表示磁场向纸内，圆点表示向纸外。蓝箭头为运动，红箭头为导体中感应电流。点右侧两项分别反向。',
    [C('运动',['向右','向左']),C('磁场',['向纸内','向纸外'])],(i,k)=>[
      rails(i?-1:1,k?-1:1)+tab(0,1-i,-1,303,62,91,'改运动')+tab(1,1-k,-1,303,124,91,'翻磁场')+
      foot('导体中的电流向'+(i===k?'上':'下')),
      (i&&k?'同时反转运动和磁场，电流方向与初始相同。':i||k?'只反转一个条件，感应电流相对初始方向反转。':'以向右运动、磁场向里作基准。')+'其余导线固定，接线方向不变。']);
  add('physics.induction-flux-change','moving-together','磁体和线圈同车移动',
    '点选一种运动，再拖动进度。简化模型只比较磁体到线圈的相对距离。忽略外部其他磁场，电流计按当下运动示意方向。',
    [C('状态',['磁体靠近','保持静止','同向同速','磁体远离']),R('观察进度',0,10,4,'格')],(k,n)=>{
      const m=[n,4,n,10-n][k],c=k===2?n:0,gap=86+4*(c-m),motion=[1,0,0,-1][k];
      return [bar(49+4*m,66,1,78,32)+at(186+4*c,66,coil(0,0,7,1,false),.62)+
        l(15,100,337,100,ink,2)+l(88+4*m,119,174+4*c,119,teal,2)+
        t(170,143,'间隔示意 '+fmt(gap/4,1)+' 格',ink,14)+
        at(313,55,galvo(0,0,motion*4,'G'),.66)+rail(1,n,0,10)+
        foot(motion?'磁通量正在变化':'磁通量保持不变'),
        motion?'相对位置变化，闭合线圈中有感应电流。若停住，偏转就会消失。':
        k===2?'一起平移保持间距和朝向，穿过线圈的磁通量不变，不能维持感应电流。':'磁场仍然存在，静止不变的磁通量不能持续产生电流。'];
    });
  add('physics.suke9-lower-cut-lines','cut-field','运动却没有切割的记录',
    '直导体垂直纸面，轨道使它在运动中保持回路闭合。匀强磁场竖直向上。点箭头改变运动方向，或让回路断开。',
    [C('瞬时运动',['向右','向上','向下','向左']),C('回路',['闭合','断开'])],(m,k)=>{
      const side=[1,0,0,-1][m],a=[0,-90,90,180][m];
      return [r(4,i=>arrow(50+46*i,141,50+46*i,35,teal,2))+
        tap(0,(m+1)%4,arrow(119,88,...xy(119,88,48,a),ochre,4)+d(119,88,14,paper,ink,2)+
          (!k&&side?icon(119,88,side===1):d(119,88,4,ink)))+
        galvo(277,86,k?0:side*4,'G')+t(118,169,'绿为磁场 · 橙为运动',ink,14)+
        foot(!side?'沿场线运动，没有切割':k?'有切割，但回路断开':'横向切割且回路闭合'),
        !side?'运动方向平行或反平行于磁场，速度没有垂直于磁场的分量。':
        k?'断路时可有感应电压，但这里没有持续回路电流。':'横向运动产生切割，圆点表示电流向纸外，叉号表示向里。'];
    });
  add('physics.suke9-lower-deflection','galvo','比较偏转方向、幅度和改变量',
    '两台表用相同接线和量程，每格 1 微安。分别调甲乙的指针，比较距中央的格数和从甲到乙的示数变化。',
    [R('甲示数',-6,6,-4,'μA'),R('乙示数',-6,6,3,'μA')],(a,z)=>[
      galvo(91,60,a)+galvo(269,60,z)+t(91,130,'甲 '+signed(a)+' μA',ink,15)+
      t(269,130,'乙 '+signed(z)+' μA',ink,15)+rail(1,z,-6,6)+foot('乙 − 甲 ＝ '+signed(z-a)+' μA'),
      (a*z<0?'两次方向相反。':a*z>0?'两次同向。':'零读数没有电流方向。')+
      '偏转幅度分别为 '+Math.abs(a)+' 格、'+Math.abs(z)+' 格。示数的变化保留正负号。']);
  add('physics.suke9-lower-generator','cycle','线圈转一圈，电流变几次？',
    '理想双极交流发电机配电阻负载。线圈法线与磁场平行处为零相位。橙点标出这一刻的电流，波形纵轴用峰值归一化。',
    [R('转过四分之几周',0,24,3,'个四分之一周')],q=>{
      const a=q*90,n=Math.max(1,Math.ceil(q/4)),u=143+193*q/(4*n);
      return [ring(73,82,47,grid,2)+arrow(24,82,122,82,teal)+arrow(73,82,...xy(73,82,43,a),ochre)+
        l(...xy(73,82,32,a+90),...xy(73,82,32,a-90),blue,4)+t(73,146,'法线转 '+a+'°',ink,13)+
        wave(143,83,193,47,n,sin)+d(u,83-47*sin(a),5,orange)+t(236,145,'当前 '+(q/4)+' 周期',ink,14)+
        rail(0,q,0,24,173)+foot('每一整周有一个正峰和一个负峰'),
        '转 '+(q/4)+' 周，对应 '+(q/4)+' 个电流周期。已到达的峰（含负峰）共 '+Math.floor((q+1)/2)+' 个。'];
    });
  add('physics.suke9-lower-wave','peak-period','相邻峰和跨多个峰测周期',
    '第一道正峰固定在 0.2 s。拖动选择结束峰，改变峰间距试试看。计数时数完整间隔，别把峰的个数直接当周期数。',
    [R('结束正峰编号',2,5,5),R('峰间距',0.4,0.8,.5,'s',.1)],(n,k)=>{
      const t0=.2,z=t0+(n-1)*k;
      return [wave(15,88,330,38,5,a=>cos(a-180),blue)+
        r(5,i=>{
          const x=48+66*i;
          return tap(0,Math.max(2,i+1),d(x,50,6,i===0||i===n-1?ochre:teal)+
            t(x,31,fmt(t0+i*k)+' s',ink,13)+t(x,145,'峰 '+(i+1),ink,13));
        })+l(48,61,48+66*(n-1),61,ochre,2)+rail(0,n,2,5,171)+foot('跨 '+(n-1)+' 个间隔 · 用时 '+fmt(z-t0)+' s'),
        '周期 T ＝ ('+fmt(z)+' − 0.2) ÷ '+(n-1)+' ＝ '+k+' s。相邻正峰间走完一个完整周期。'];
    });
  add('physics.trace-a-generator-current-through-rings-and-brushes','slip-rings','铜环转动时电刷还能接通吗？',
    '简化连接图。两个铜环彼此绝缘，分别接线圈两端。线圈匀速转，点任意电刷移开它。灯泡按一周期平均功率示意。',
    [C('上电刷',['接触','离开']),C('下电刷',['接触','离开']),R('转动相位',0,360,45,'°',15)],(u,v,a)=>{
      const ok=!u&&!v;
      return [seg([[133,53],[48,53],[48,130],[133,130]],blue,4)+t(81,98,'线圈',ink,14)+
        [u,v].map((off,i)=>{
          const y=53+i*77,x=182+off*28;
          return ring(157,y,24,ochre,6)+d(...xy(157,y,24,a),4,ink)+
            tap(i,1-off,b(x,y-10,51,20,ink,3)+t(x+26,y+5,'电刷',paper,13))+
            seg([[x+51,y],[314,y],[314,91]],ink,2.4);
        }).join('')+bulb(314,91,ok)+rail(2,a,0,360,170,57,246)+
        foot(ok?'两刷接触 · 回路完整':'电刷与铜环有间隙 · 回路断开'),
        ok?'沿线圈、铜环、电刷、灯泡和另一组电刷铜环追踪，路径回到线圈。':'线圈仍在转，仍可能有感应电压。断开任一处，灯泡回路就没有电流。'];
    });
  function transducer(pos,coupled,emitter=false){
    const a=88+pos,h=coupled?a:88;
    return b(149,43,96,23,north,4)+b(149,116,96,23,south,4)+t(198,60,'N',paper)+t(198,133,'S',paper)+
      b(198,82,103,18,'#7a949e',3)+p('M'+a+' 45L'+(a+34)+' 82V100L'+a+' 137Z',sky,blue,2)+
      l(a,42,a,140,ink,4)+b(h+54,71,47,40,'none',3,ochre,5)+
      (coupled?l(a+34,91,h+54,91,ink,4):'')+
      t(84,158,emitter?'纸盆':'膜片',blue,14)+t(173,158,'线圈',ochre,14)+t(274,158,'磁体组件',ink,14)+
      r(3,i=>p('M'+(53-i*13)+' 68q-16 23 0 46','none',teal,2));
  }
  add('physics.suke9-lower-mic','mic-signal','波形跟着位移还是速度？',
    '理想动圈话筒。膜片与线圈一起振动。令位移按正弦变化，输出电压取与运动速度成正比的方向。拉动相位看端点和中点。',
    [R('振动相位',0,360,0,'°',15)],a=>[
      at(-2,-5,transducer(10*sin(a),true),.68)+wave(217,47,124,21,1,sin,blue)+wave(217,111,124,21,1,cos,ochre)+
      t(278,16,'膜片位移',blue,13)+t(278,85,'输出电压',ochre,13)+
      d(217+124*a/360,47-21*sin(a),4,blue)+d(217+124*a/360,111-21*cos(a),4,ochre)+rail(0,a,0,360,168,57,246)+
      foot('位移 '+fmt(sin(a))+' · 电压 '+fmt(cos(a))+'（相对值）'),
      '声波使膜片振动，膜片带动线圈，产生变化的电信号。到最远处速度瞬时为零，经过中点速度最大。扬声器的转换方向相反。']);
  add('physics.trace-diaphragm-and-coil-motion-to-the-electrical-signal-in-a-dynamic-microphone','mic-link','断开膜片和线圈的连接',
    '拖动相位比较同一声波下的两台话筒。点图中线圈切换连接。假设脱开时线圈不动，磁体固定，位移已放大。',
    [R('振动相位',0,360,45,'°',15),C('机械连接',['连在一起','脱开'])],(a,k)=>[
      tap(1,1-k,at(10,0,transducer(10*sin(a),!k),.84))+wave(265,88,82,32,1,k?()=>0:cos,ochre)+
      t(305,38,'电压',ink,14)+d(265+82*a/360,88-(k?0:32*cos(a)),4,ochre)+rail(0,a,0,360,167,57,246)+
      foot(k?'膜片振动 · 线圈静止':'膜片和线圈同步振动'),
      k?'线圈相对磁体静止，磁通量不变。即使膜片仍振动，此模型也没有感应输出。':'声波带动膜片和线圈，线圈相对磁体运动使磁通量变化，输出随之变化。']);


  // Looking along the axle, x is right, y up, positive current out of page.
  // Screen angles increase clockwise. For B right, out-of-page current feels
  // an upward force. For B up the same current feels a leftward force.
  const fieldBox=(x,y,i,k,rot=0,scale=1)=>{
    const sign=(i===k?1:-1);
    return at(x,y,at(0,0,
      r(3,j=>arrow(-38+38*j,k?-32:32,-38+38*j,k?32:-32,teal,1.8))+
      icon(0,0,i===0,ink,11)+arrow(-13*sign,0,-55*sign,0,north,3),1,rot),scale);
  };
  add('physics.predict-a-current-carrying-conductors-force-direction-after-field-or-current-reversal','force-pair','两股相反的力，能带动线圈吗？',
    '从转轴方向看，点表示电流向外，叉表示向里。磁场朝上时，上方导体里向外的电流使它受力向左。点绿色或红色箭头反向。',
    [C('上方电流',['向外','向里']),C('磁场',['向上','向下']),R('两力作用线间距',0,8,6,'格')],(i,k,n)=>{
      const sign=i===k?1:-1,a=7*n;
      const wire=(x,y,s,out)=>tap(0,1-i,arrow(x+s*12,y,x+s*72,y,north,3)+icon(x,y,out));
      return [tap(1,1-k,r(2,j=>arrow(64+j*234,k?29:148,64+j*234,k?148:29,teal,3)))+
        l(161,89-a,199,89+a,ink,3)+wire(161,89-a,-sign,!i)+wire(199,89+a,sign,i)+
        rail(2,n,0,8,171)+foot('上端受力向'+(sign===1?'左':'右')+' · 力臂间距 '+n+' 格'),
        (n?'两力大小相同、方向相反，但作用线错开，形成使线圈转动的力偶。':'作用线重合，转动效果抵消。')+
        '单独反转电流或磁场都会使力反向，二者同时反转则恢复。'];
    });
  add('physics.diagnose-coil-motor-starting-by-separating-contact-balance-and-field','start-torque','逐项改变起转条件',
    '仅在模型中比较。最大驱动力矩设为 10 个相对单位，起转阻力矩可调。起始角从平衡位置量起。先只改一个条件，再比较两条色带。',
    [R('起始角',0,90,15,'°',5),R('起转阻力矩',1,10,4),C('磁场',['正常','较弱']),C('接触',['导通','断开'])],
    (a,f,k,off)=>{
      const torque=off?0:fmt((k?5:10)*sin(a),4),go=torque>f;
      return [ring(76,83,50,grid,3)+l(...xy(76,83,40,a-90),...xy(76,83,40,a+90),blue,6)+
        d(76,83,6,ink)+l(76,31,76,138,teal,1.4,'4 3')+
        t(233,37,'驱动力矩 '+fmt(torque),ink,14)+meter(158,51,154,torque/10)+
        t(233,100,'起转阻力矩 '+f,ink,14)+meter(158,114,154,f/10,ochre)+rail(0,a,0,90,165)+
        foot(go?'可克服阻力起动':'静止起步的驱动力矩不足'),
        off?'断开时没有驱动力矩。':!a?'正好处于平衡位置。试试只改变起始角。':
        '起转模型比较两力矩。改变磁场、起始角和阻力都可能改变结果。固定其余条件，单独比较一个因素。'];
    });
  add('physics.distinguish-a-rotating-component-from-a-fixed-frame-of-reference','rotor-frame','镜头转了，轴相对外壳转了吗？',
    '深色线是机壳标记，橙色线固定在轴上。改变转子角度，再转动画面，观察两条标记之间的夹角。',
    [R('轴相对外壳转角',0,180,40,'°',10),R('画面转角',0,180,0,'°',15)],(a,z)=>[
      at(94,79,ring(0,0,59,ink,6)+l(0,-63,0,-37,ink,5)+ring(0,0,30,teal,7)+
        arrow(0,0,...xy(0,0,39,a-90),ochre,4)+d(0,0,5,ink),1,z)+
      t(245,57,'机壳转 '+z+'°',ink,15)+t(245,94,'轴标记转 '+(z+a)+'°',ochre,15)+
      t(245,127,'画面内累计角度',blue,13)+rail(0,a,0,180,167,56,248)+foot('相对外壳转 '+a+'°'),
      '两角相减得到 '+(z+a)+'° − '+z+'° ＝ '+a+'°。镜头带来的共同转角抵消。随轴转的是转子，固定在壳上的是定子。']);
  add('physics.suke9-lower-commutator','commutator','把每次换向标在转数轴上',
    '单线圈理想电机，每半周换向一次。起点取两次换向的中间。拖动滑块看计数，恰到切换时显示刚换完的方向。',
    [R('累计转角',0,1080,360,'°',45)],a=>{
      const n=Math.floor((a+90)/180);
      return [ring(84,78,55,grid,3)+at(84,78,l(-42,0,42,0,ink,3)+icon(-42,0,n%2===0)+icon(42,0,n%2===1)+d(-42,-19,4,orange),1,a)+
        l(84,15,84,141,teal,1.5,'4 3')+t(245,34,'每次经过竖直线',ink,14)+
        r(6,i=>badge(200+i%3*43,68+37*Math.floor(i/3),i+1,i<n?jade:'#728895'))+
        t(244,144,'已换向 '+n+' 次',ink,14)+rail(0,a,0,1080,171,59,242)+foot('累计 '+a/360+' 周 · 电流与起初'+(n%2?'相反':'相同')),
        '跟踪有橙点的一边。每 180° 切换一次，完整一周切换 2 次。累计奇数次与起初相反，偶数次恢复。'];
    });
  add('physics.suke9-lower-double-reverse','signed-force','两次反向后，带符号的力怎样写？',
    '向右记正，向左记负。起初电流向纸内、磁场向上。点两种反向操作，力的大小固定为你选择的数值。',
    [C('电流',['保持','反向']),C('磁场',['保持','反向']),R('力的大小',1,6,3,'mN')],(i,k,f)=>{
      const sign=i===k?1:-1;
      return [fieldBox(92,80,1-i,k)+t(238,35,'水平力（mN）',ink,14)+
        l(166,89,338,89,ink,1.5)+r(7,j=>t(172+j*27,115,2*j-6,ink,13))+
        arrow(253,89,253+13.5*f*sign,89,north,4)+t(253,139,signed(sign*f)+' mN',ink,16)+
        rail(2,f,1,6,168)+foot('原来为 +'+f+' mN · 现在 '+signed(sign*f)+' mN'),
        '叉表示电流向里，点表示向外。'+(i===k?'两项都保持或都反向，力的方向保留。':'一个条件反向，力的符号改变，大小不变。')];
    });
  add('physics.suke9-lower-force-sign','force-table','保留初始行，逐列改条件',
    '红箭头表示受力。先改初始朝向，再把乙行中的一个因素反转。绿箭头为磁场，点表示电流向纸外，叉表示向里。',
    [C('甲受力',['向左','向上']),C('乙与甲相比',['电流反向','磁场反向','二者反向'])],(rot,k)=>{
      const nameDir=rot?['上','下']:['左','右'];
      return [r(2,j=>{
        const y=45+91*j,i=j&&k!==1,h=j&&k!==0;
        return card(13,y-33,334,71)+badge(40,y,name(j),j?jade:blue)+
          fieldBox(117,y,i?1:0,h?1:0,90*rot,.69)+
          t(249,y-7,'电流向'+(i?'里':'外')+' · 场向'+(rot?(h?'左':'右'):(h?'下':'上')),ink,14)+
          t(249,y+18,'受力向'+nameDir[i!==h?1:0],north,15);
      })+tap(1,(k+1)%3,foot('换一组对照  ↻')) ,
      '甲行受力向'+nameDir[0]+'，乙行向'+nameDir[k===2?0:1]+'。逐列看，'+(k===2?'两项一起反转，方向不变。':'只改一项，受力相反。')];
    });
  add('physics.suke9-lower-mini-motor','drive','玩具车的轴转了，车轮也转吗？',
    '点驱动带接合或分开。设电机转轴匀速，传动比为 2 比 1，车轮无打滑，忽略起步和停机过程。',
    [R('电机转过',0,4,1,'周',.25),C('传动带',['接合','分开'])],(n,off)=>{
      const q=off?0:n/2;
      return [b(32,35,294,98,sky,17)+b(46,52,117,60,teal,8)+t(104,74,'电动机',paper,14)+
        l(17,165,343,165,ink,3)+ring(275,118,46,ink,7)+ring(275,118,34,blue,3)+
        (!off?seg([[104,80],[275,84],[275,152],[104,114],[104,80]],ochre,2):'')+
        d(104,97,17,paper,blue,3)+l(104,97,...xy(104,97,15,n*360),north,3)+
        l(275,118,...xy(275,118,32,q*360),north,3)+tap(1,1-off,label(228,54,90,off?'接合':'分开'))+
        rail(0,n,0,4,175)+foot('轴转 '+n+' 周 · 车轮转 '+q+' 周'),
        '电动机把电能转成机械能。'+(off?'传动断开时，这个轴不再驱动车轮。':'传动带把运动传给车轮，轮每转一周，轴转两周。')+
        '线圈和磁体也可出现在发电机中，判断功能要看能量转换方向。'];
    });
  add('physics.suke9-lower-speaker','speaker','电流怎样让纸盆振动？',
    '理想低频示意，忽略机械惯性和相位延迟，位移随电流变化。拖动相位，或切断输入，观察线圈、纸盆和空气。',
    [R('输入相位',0,360,90,'°',15),C('输入',['交变电流','断开'])],(a,k)=>{
      const z=k?0:sin(a);
      return [at(10,0,transducer(z*10,true,true),.83)+wave(266,88,83,28,1,k?()=>0:sin)+
        d(266+83*a/360,88-z*28,4,ochre)+t(305,39,'输入电流',blue,14)+
        (k?b(18,50,33,49,'#f1f7f5',0):arrow(42,140,42+z*20,140,blue))+
        rail(0,a,0,360,167,57,246)+foot(k?'断开后 · 稳定时无振动':'电信号 → 线圈受力 → 纸盆振动'),
        '变化的电流让磁场中的线圈受到变化的力，带动纸盆，直接推动空气振动。动圈话筒的转换方向与它相反。'];
    });
  add('physics.suke9-lower-turning','dead-centre','零力矩的一瞬，转速也为零吗？',
    '拖动线圈穿过竖直平衡位置，点选已经转动或从静止释放。忽略摩擦，过线时换向。箭头表示两边所受磁场力。',
    [R('离平衡位置',-45,45,0,'°',5),C('初始状态',['已经转动','静止释放'])],(a,k)=>{
      const x=100+55*sin(a),y=91-55*cos(a),sign=a>0?1:-1;
      return [l(100,19,100,159,teal,1.5,'4 3')+l(x,y,200-x,182-y,ink,5)+d(100,91,5,ink)+
        arrow(x,y,x,y+sign*32,north)+arrow(200-x,182-y,200-x,182-y-sign*32,north)+
        icon(x,y,sign<0,blue,7)+icon(200-x,182-y,sign>0,blue,7)+
        t(260,41,'相对转矩大小',ink,15)+meter(188,61,143,Math.abs(sin(a)))+
        t(260,111,fmt(Math.abs(sin(a))),blue,20)+rail(0,a,-45,45,168,54,252)+
        foot(a?'作用线分开，有转动效果':k?'从静止开始 · 此刻不能自行起转':'已在转动 · 惯性使它越过'),
        '磁场向右，点为向外电流。竖直时两力作用线重合，转矩瞬时为零。转矩影响角速度的变化，不能仅凭它为零断定已经停转。'];
    });
  add('physics.trace-a-relays-control-circuit-and-separate-switched-load-path','relay','衔铁动了，负载灯为什么还不亮？',
    '图中两个电源彼此独立。点左侧开关观察衔铁，再检查右侧电源和触点。虚线表示机械带动，不能传导电流。',
    [C('控制开关',['断开','闭合'],1),C('触点',['常开','常闭']),C('负载电源',['可用','无输出'])],(on,nc,off)=>{
      const shut=on!==nc,lit=shut&&!off;
      return [t(80,22,'控制回路',blue,14)+t(264,22,'受控回路',jade,14)+
        seg([[61,43],[20,43],[20,156],[151,156],[151,43],[109,43]],on?blue:ink,2.5)+
        tap(0,1-on,l(61,43,109,on?43:29,ochre,3)+d(61,43,5,ink)+d(109,43,5,ink)+b(49,26,71,32,'transparent'))+
        b(12,86,19,32,paper,2)+l(9,94,31,94,ink,3)+l(14,108,26,108,ink,3)+
        at(151,101,coil(0,0,8,on),.57,90)+l(on?175:192,75,181,136,ink,5)+l(on?177:188,95,shut?217:231,95,teal,2,'4 3')+
        seg([[217,83],[217,43],[320,43],[320,156],[217,156],[217,115]],lit?jade:ink,2.5)+
        d(217,83,5,ink)+d(217,115,5,ink)+l(217,115,shut?217:240,83,ochre,3)+bulb(320,96,lit)+
        tap(2,1-off,label(267,156,87,off?'无输出':'电源正常',off?ochre:blue))+
        foot('线圈'+(on?'通电':'断电')+' · 触点'+(shut?'闭合':'断开')+' · 灯'+(lit?'亮':'灭')),
        '常开和常闭以线圈未通电时为准。'+(shut&&off?'触点已经闭合，但负载电源无输出。衔铁动作不能代替右侧供电。':
        '控制回路只改变机械触点，受控回路还需要自己的电源和完整通路。')];
    });


  // Ideal meters and diagram nodes. Dial marks are calculated from the
  // selected scale; they are not a separate source of values.
  function dial(n,max,unit,extra=0,negative=0) {
    const theta=j=>-150+4*j;
    return b(17,8,326,139,paper,14,grid)+
      r(31,j=>l(...xy(180,135,j%5?102:96,theta(j)),...xy(180,135,109,theta(j)),ink,j%5?1.2:2.4))+
      r(7,j=>t(...xy(180,139,81,theta(j*5)),fmt(max*j/6),ink,13))+
      (extra?r(4,j=>t(...xy(180,139,58,theta(j*10)),fmt(extra*j/3),blue,13)):'')+
      arrow(180,135,...xy(180,135,98,theta(negative||n)),coral,2.1)+d(180,135,5,ink)+t(292,134,unit,blue,14);
  }
  const roundMeter=(x,y,letter,hi=true)=>d(x,y,17,paper,hi?jade:grid,2.3)+t(x,y+5,letter,hi?jade:ink,15);
  const supply=(x,y)=>b(x-14,y-10,28,20,paper,1)+l(x-5,y-12,x-5,y+12,ink,3)+l(x+4,y-7,x+4,y+7,ink,3);
  const parallel=()=>seg([[65,99],[16,99],[16,23],[344,23],[344,99],[295,99]],ink,2)+supply(180,23)+
    b(20,88,45,22,'transparent')+seg([[65,99],[65,67],[295,67],[295,135],[65,135],[65,99]],ink,2)+
    bulb(180,67,true)+bulb(180,135,true)+t(213,72,'L₁',ink,14)+t(213,141,'L₂',ink,14)+d(65,99,4,ink)+d(295,99,4,ink);
  const tracks=[[39,99],[120,67],[120,135],[246,67],[322,99]];
  add('physics.meter-series-parallel','meter-route','电表与灯在同一条路径吗？',
    '点图中的电表切换测量目标。只看理想电路图，灯用固定电阻模型表示。描出从灯前到灯后的路径。',
    [C('测量对象',['通过灯的电流','灯两端电压']),R('模拟电源',1,6,3,'V')],(v,u)=>[
      seg([[43,89],[43,26],[314,26],[314,89],[43,89]],ink,2.5)+supply(180,26)+
      (v?seg([[122,89],[122,136],[238,136],[238,89]],jade,2.4)+d(122,89,4,ink)+d(238,89,4,ink):l(72,89,140,89,jade,3))+
      bulb(180,89,true)+t(180,64,'10 Ω',ink,14)+tap(0,1-v,v?roundMeter(180,136,'V'):roundMeter(102,89,'A'))+
      rail(1,u,1,6,172)+foot(v?'V 跨接灯的两端 · '+u+' V':'A 在灯的同一路径 · '+u/10+' A'),
      v?'理想电压表比较两端电势差，图中和灯并联。':'理想电流表与灯串联，读数等于流过灯的电流。电流 I ＝ U ÷ 10 Ω。']);
  add('physics.identify-an-ammeters-measured-part-from-its-place-on-the-path','branch-before','分叉之前还是进入支路之后？',
    '模拟两支路各有 0.2 A、0.4 A。点任一小圆点移动理想电流表。比较 L₁ 前后的两个位置。',
    [C('表的位置',['分流前','L₁ 前','L₂ 前','L₁ 后','汇合后'],1)],i=>[
      parallel()+tracks.map(([x,y],j)=>tap(0,j,j===i?roundMeter(x,y,'A'):d(x,y,13,sky,blue,1.3)+t(x,y+4,j+1,blue,13))).join('')+
      t(180,177,'L₁ 为 0.2 A · L₂ 为 0.4 A',ink,14)+foot(['干路','第一支路','第二支路','第一支路','干路'][i]+' · '+[.6,.2,.4,.2,.6][i]+' A'),
      i===0||i===4?'两条支路都经过这个位置，理想表示数为两支路之和。':'同一条支路上没有新的分叉，表放在灯前或灯后读数相同。']);
  add('physics.interpret-voltage-with-the-specified-terminal-pair','terminal-pair','电压表跨过了哪一段？',
    'A、B、C 三点相对 C 的电势分别为 5 V、2 V、0 V。选取端点顺序，按前一点减后一点显示。点图中的点轮换。',
    [C('端点',['A → B','B → C','A → C','B → A'],2)],k=>{
      const xs=[40,164,314],v=[5,2,0],[a,z]=[[0,1],[1,2],[0,2],[1,0]][k];
      const u=xs[a],w=xs[z],mid=(u+w)/2;
      return [seg([[u,62],[u,145],[w,145],[w,62]],jade,2.5)+roundMeter(mid,145,'V')+
        l(40,62,314,62,ink,2.3)+bulb(102,62,true)+b(211,50,60,24,sky,2,blue,2)+
        r(3,j=>tap(0,(k+1)%4,b(xs[j]-18,10,36,65,'transparent')+d(xs[j],62,7,ink)+t(xs[j],32,'ABC'[j],ink,16)))+
        t(u+14,121,'＋',north,15)+t(w-14,121,'−',blue,15)+
        foot('U'+['AB','BC','AC','BA'][k]+' ＝ '+v[a]+' − '+v[z]+' ＝ '+(v[a]-v[z])+' V'),
        ['只跨过灯。','只跨过电阻。','跨过灯和电阻组成的整段。','交换端点顺序，电势差变号。'][k]+'只报一个点的电压，需要另说参考点。'];
    });
  add('physics.match-a-digital-meter-range-to-the-reported-quantity','digital-units','同一个电阻，两个数字窗口',
    '统一换成 Ω 后再比较。这里模拟 2 kΩ 和 2000 Ω 两种显示格式，量程内给同一元件换单位。',
    [R('元件电阻',250,1750,750,'Ω',50),C('表面单位',['kΩ','Ω'])],(v,k)=>[
      b(40,16,280,121,ink,17)+tap(1,1-k,b(55,29,250,61,mint,6)+
      t(162,70,k?v:(v/1000).toFixed(2),ink,30)+t(264,69,k?'Ω':'kΩ',jade,18))+
      t(180,120,k?'模拟量程 2000 Ω':'模拟量程 2 kΩ',paper,14)+rail(0,v,250,1750,167,62,236)+
      foot((v/1000).toFixed(2)+' kΩ ＝ '+v+' Ω'),
      '量程和单位都属于记录。1 kΩ ＝ 1000 Ω。切换显示后数字变了，所测电阻保持不变。']);
  add('physics.read-a-voltmeter-and-check-the-same-node-pair-under-load','voltage-terminal','量程变了，读数按哪一排？',
    '同一刻度位置有两排数字。外排 0 至 3 V，内排 0 至 15 V。各记录独立，切换模拟接点时保留格数，比较两次对应的电压。',
    [R('偏过格数',0,30,19,'格'),C('使用接点',['3 V','15 V'])],(n,k)=>{
      const scale=k?.5:.1;
      return [dial(n,3,'V',15)+rail(0,n,0,30,169)+foot((k?'内':'外')+'排 · '+n+' × '+scale+' ＝ '+fmt(n*scale)+' V'),
        '30 个小格分完 '+(k?15:3)+' V。若接 15 V 端却照抄外排数字，非零时实际电压是所抄数字的 5 倍。'];
    });
  add('physics.read-an-ammeter-using-its-selected-range-and-stable-deflection','ammeter-terminal','选定端子，再看指针偏向',
    '这是两次独立的仪表记录。量程分为 30 格。切到反偏示意时只识别异常，不能按正向刻度读数。',
    [C('量程',['0.6 A','3 A']),R('正偏格数',0,30,12,'格'),C('记录状态',['正偏','反偏示意'])],(k,n,rev)=>[
      dial(n,k?3:.6,'A',0,rev?-4:0)+rail(1,n,0,30,168)+
      foot(rev?'指针在零点以外 · 无有效正向读数':n+' 格 · '+fmt(n*(k?.1:.02))+' A'),
      rev?'指针向反方向偏转，先核对资料中的接线极性与电流方向。反偏角度只是示意。':
      '每小格 '+(k?.1:.02)+' A，从零起数 '+n+' 格。']);
  add('physics.suke9-upper-ammeter-branch','branch-sum','汇合后的读数少算了哪一支？',
    '两条支路共用理想电压源。干路电流固定为 0.8 A，模拟调节两支路阻值重新分配电流。点表突出其中一条路径。',
    [R('L₁ 电流',100,700,300,'mA',50),C('突出显示',['汇合后','第一支路','第二支路'])],(i,k)=>{
      const u=[800,i,800-i];
      return [parallel()+[4,1,2].map((j,a)=>tap(1,a,roundMeter(...tracks[j],['A','A₁','A₂'][a],a===k))).join('')+
        rail(0,i,100,700,171,58,244)+foot(['干路','L₁','L₂'][k]+' · '+u[k]+' mA ＝ '+u[k]/1000+' A'),
        '汇合后的示数等于两支路之和。0.8 A ＝ 800 mA，L₂ 电流为 800 − '+i+' ＝ '+(800-i)+' mA。'];
    });
  add('physics.suke9-upper-ammeter-scale','scale-step','把一段大刻度放大看',
    '电流表上 6 个大间隔，每个又分 5 小格。拖动指针，下面单独放大一个大间隔，比较两个量程的分度值。',
    [R('从零偏过',0,30,11,'格'),C('满刻度',['0.6 A','3 A'],1)],(n,k)=>{
      const step=k?.1:.02;
      return [at(5,0,dial(n,k?3:.6,'A'),.78)+drag(0,d(...xy(145,105,77,-150+4*n),15,'transparent'),5)+
        r(6,j=>l(60+48*j,126,60+48*j,138,blue,2)+t(60+48*j,156,fmt(step*j),ink,13))+
        t(304,45,'每格',ink,14)+t(304,69,step+' A',jade,14)+rail(0,n,0,30,176)+
        foot(n+' 格对应 '+fmt(step*n)+' A'),
        '数间隔，6 × 5 ＝ 30 格。满刻度 '+(k?3:.6)+' A 除以 30，每小格 '+step+' A。'];
    });
  add('physics.suke9-upper-voltage-analogy','two-levels','把两边都升高，差值会变吗？',
    '左图比较同种液体对两个独立水槽底部的压强，右图比较两点电势。这里只类比“差”，两组数字没有物理换算关系。',
    [R('共同基准',0,4,2,'格'),R('甲比乙高',0,4,3,'格')],(v,h)=>[
      r(2,i=>{
        const n=v+(i?0:h),x=26+75*i,u=223+68*i,y=131-n*12;
        return b(x,30,48,101,paper,0,ink)+b(x+1,y,46,12*n,sky,0)+l(x,y,x+48,y,blue,2)+
          t(x+24,23,name(i),ink,14)+l(u,131,u,35,grid,2)+d(u,y,6,jade)+t(u+5,y-12,n+' V',ink,13);
      })+l(184,15,184,140,grid,2)+rail(1,h,0,4,165)+foot('液面差 '+h+' 格 · 电势差 '+h+' V'),
      '两端同时增加相同数值，差值不变。电压是两点间的电势差，不能把它当作流过导线的电流。']);
  add('physics.suke9-upper-voltmeter-grid','dual-scale','同一指针，两排刻度分别是多少？',
    '两排零点重合，各有 30 个小格。只模拟读图，不改变指针位置。拖到第 18 格试试。',
    [R('指针格数',0,30,18,'格')],n=>[
      dial(n,3,'V',15)+rail(0,n,0,30,169)+foot('外排 '+fmt(n*.1)+' V　·　内排 '+fmt(n*.5)+' V'),
      '外排每格 3 ÷ 30 ＝ 0.1 V，内排每格 15 ÷ 30 ＝ 0.5 V。实际使用要依照有效量程，只取对应的一排。']);
  add('physics.suke9-upper-zero-mark','zero-error','先读空表，再扣起点偏差',
    '刻度每小格 0.02 A。模拟两次记录中保持不变的正零偏。蓝针是电流为零时的初始示数，红针是测量示数。',
    [R('起点偏移',0,4,2,'格'),R('测量记录',5,30,16,'格')],(z,n)=>[
      dial(n,.6,'A')+arrow(180,135,...xy(180,135,100,-150+4*z),blue,2)+rail(0,z,0,4,169)+
      foot(fmt(n*.02)+' − '+fmt(z*.02)+' ＝ '+fmt((n-z)*.02)+' A'),
      '本例假定只有恒定的零点偏差。每次示数偏大 '+fmt(z*.02)+' A，扣除后为 '+fmt((n-z)*.02)+' A。']);


  // Forces, motion and reference frames. Horizontal positive means right.
  const cart=(x,y,c=blue,w=82)=>at(x,y,b(-w/2,-27,w,25,c,5)+d(-w*.3,0,9,ink)+d(w*.3,0,9,ink)+
    d(-w*.3,0,4,paper)+d(w*.3,0,4,paper));
  const block=(x,y,w=68,h=42,c=teal)=>b(x-w/2,y-h/2,w,h,c,4,ink,1.2);
  const vector=(x,y,val,unit,c=blue)=>val?arrow(x,y,x+val*unit,y,c,3):d(x,y,3,c);
  const horizon=(y=135)=>l(13,y,347,y,ink,2)+r(27,i=>l(18+i*12,y,13+i*12,y+7,grid,1.4));
  const direction=f=>f>0?'向右':f<0?'向左':'为零';
  function book(x,y,c=blue) {
    return b(x-33,y-10,66,20,c,4)+b(x-30,y-6,63,12,ivory,2)+l(x-20,y,x+29,y,grid,1);
  }
  add('physics.two-force-balance-object','same-object','平衡力要画在谁的图上？',
    '悬灯静止，灯重 4 N。另一幅图是绳向右拉着箱子匀速移动。点物体，换成只显示它的受力箭头。',
    [C('受力对象',['灯','箱子']),C('图层',['两力','只看一个力'])],(i,one)=>{
      const lamp=l(53,16,139,16,ink,4)+l(96,16,96,81,ink,2)+bulb(96,90,true);
      return [tap(0,0,lamp)+tap(0,1,l(154,123,334,123,ink,3)+block(250,101))+
        (i?arrow(250,101,321,101,blue)+(!one?arrow(250,101,179,101,north):'')+
          t(286,78,'拉力',blue,14)+(!one?t(201,78,'摩擦力',north,14):''):
          arrow(96,90,96,38,blue)+t(135,43,'拉力',blue,14)+(!one?arrow(96,90,96,142,north)+t(135,150,'重力',north,14):''))+
        foot(i?'只分析箱子的水平方向':'只分析灯的竖直方向'),
        i?'箱子做匀速直线运动，绳拉力与摩擦力大小相等、方向相反。':'灯所受重力与绳的拉力各为 4 N。灯对绳的力作用在绳上，不在灯的受力图中。'];
    });
  add('physics.distinguish-inertia-from-a-force-in-motion-explanations','release','手已离开，小车为什么还在动？',
    '把时刻从松手瞬间推到后来。设松手速度为 4 m/s，水平阻力让速度每秒减少 1 m/s。再换成静止的书。',
    [R('松手后',0,4,1,'s'),C('对象',['小车','静放的书'])],(time,k)=>{
      const v=k?0:4-time,x=k?172:60+27*(4*time-.5*time*time);
      return [horizon(122)+(k?book(x,112):cart(x,113))+t(178,23,'向右速度 '+v+' m/s',blue,15)+
        (v?vector(x,51,v,22,blue)+arrow(x,88,x-36,88,north)+t(180,151,'红色是阻力 · 没有向前推力',ink,14):'')+
        rail(0,time,0,4,172)+foot('惯性是物体自身的性质'),
        k?'书静止时仍有惯性。没有合力改变它的速度，它会保持静止。':'松手后手的推力消失。小车因惯性仍能向前，阻力让它逐渐减速。不能把惯性画成额外的力。'];
    });
  add('physics.extrapolate-cart-resistance-with-matched-entry-speed','entrance','两条不同轨道，先对齐入口速度',
    '同一小车，水平阻力取恒定。甲的减速度为 2 m/s²，乙为 1 m/s²。拖动乙的入口速度，看看还能不能只比较阻力。',
    [R('乙入口速度',2,5,3,'m/s',.5)],v=>{
      const dist=v*v/2;
      return [r(2,j=>{
        const y=49+67*j,s=j?dist:2.25;
        return t(36,y-13,j?'乙':'甲',ink,14)+t(63,y-13,(j?v:3)+' m/s',ink,12)+
          l(94,y,94+18*s,y,j?jade:ochre,6)+l(94,y-19,94,y+14,ink,2)+
          at(94+18*s,y-5,cart(0,0,j?jade:ochre),.53)+t(180,y+20,'滑行 '+fmt(s)+' m',ink,14);
      })+rail(0,v,2,5,169)+foot(v===3?'入口速度相同':'入口速度也改变了'),
      '模型按初速度平方除以两倍减速度算停止距离。'+(v===3?'相同入口速度下，阻力小的轨道滑得远。':'两项都改变，不能把距离差全部归因于阻力。')];
    });
  add('physics.inertia','first-law','合力为零时的连续位置',
    '选择静止课桌或已经滑出的冰球。每隔一秒标一个位置。竖直方向支持力和重力平衡，水平方向不计阻力。',
    [R('经过时间',0,5,3,'s'),C('情境',['静止课桌','松杆后的球'],1)],(s,k)=>{
      const x=k?42+s*54:112;
      return [horizon(120)+r(s+1,j=>d(k?42+j*54:112,106,8,grid))+
        (k?d(x,106,14,blue):b(x-45,70,90,11,blue)+l(x-33,80,x-33,119,ink,4)+l(x+33,80,x+33,119,ink,4))+
        t(180,26,k?'每秒沿直线前进相同距离':'每秒的位置重合',ink,15)+rail(0,s,0,5)+foot('合力为零 · 速度保持不变'),
        k?'冰球离开球杆后不再受它的推力，在理想条件下保持匀速直线运动。':'初速度为零，合力为零，课桌保持静止。两种状态都符合牛顿第一定律。'];
    });
  const forceRow=(y,label,v,color=blue,scale=6)=>t(44,y+5,label,ink,14)+vector(186,y,v,scale,color)+
    t(315,y+5,signed(v)+' N',color,14);
  add('physics.infer-an-unknown-collinear-force-from-a-calibrated-equivalent-force','known-sum','标定相同效果，再找缺少的力',
    '同一标尺上，向右为正。先看产生相同效果的合力，再拖动已知力，观察另一力要怎样补足它。',
    [R('已知力',-9,9,-5,'N'),R('等效合力',-4,4,2,'N')],(a,z)=>[
      l(186,14,186,142,grid,2,'4 3')+forceRow(32,'已知力',a)+forceRow(78,'另一力',z-a,ochre)+forceRow(124,'合力',z,jade)+
      rail(0,a,-9,9)+foot('未知力 ＝ '+z+' − ('+a+') ＝ '+signed(z-a)+' N'),
      '代回检验，'+signed(a)+' ＋ ('+(z-a)+') ＝ '+signed(z)+' N。负号表示朝负方向，不能先把符号去掉再相减。']);
  add('physics.infer-horizontal-motion-from-a-flattened-return-ramp','inclines','把回升的斜面一点点放平',
    '从 1 m 高处静止释放，不计阻力和碰撞损失。用右侧斜面的倾角改变回升路径。坡面超出图框时只画可见部分。',
    [R('回升角度',0,75,30,'°',5)],a=>{
      const s=a?1/sin(a):Infinity,x=Math.min(230,80*cos(a)*s),y=129-x*Math.tan(rad(a));
      return [l(22,49,102,129,ink,4)+l(102,129,102+x,y,blue,4)+l(17,49,340,49,teal,1.4,'4 4')+
        d(22,40,8,ochre)+t(59,29,'1 m',ink,14)+
        (a&&y<50?d(102+x,y-9,8,jade):arrow(280,129-(178*Math.tan(rad(a)))-10,319,129-(217*Math.tan(rad(a)))-10,jade))+
        rail(0,a,0,75,167)+foot(a?'回升斜面路程约 '+fmt(s)+' m':'右侧变为水平，不再回升'),
        a?'理想情况下能回到原高度。达到同样的高度，坡度越小，需要沿斜面走得越远。':'没有沿水平方向的阻力，球将保持匀速直线运动。这是理想条件下的推论。'];
    });
  add('physics.infer-resultant-from-straight-train-stages','train','把车厢拖过三个速度阶段',
    '只看沿一条直线向右行驶的列车。速度图中每个小点间隔一秒。拖动时刻，观察所在的一秒里速度如何变。',
    [R('第几秒',1,9,5,'s')],i=>{
      const v=[1,2,3,4,4,4,4,8/3,4/3,0],phase=Math.floor((i-1)/3),dv=v[i]-v[i-1];
      return [l(45,122,334,122,ink)+l(45,122,45,22,ink)+t(50,15,'v (m/s)',blue,13)+t(323,143,'t (s)',ink,13)+
        b(45+(i-1)*30,26,30,96,mint,1)+seg(v.map((n,j)=>[45+j*30,122-22*n]),blue,3)+
        r(10,j=>d(45+30*j,122-22*v[j],3,ink))+t(18,39,'4',ink,14)+
        vector(171,138,Math.sign(dv),43,north)+rail(0,i,1,9,171)+foot(['加速 · 合力向右','匀速 · 合力为零','减速 · 合力向左'][phase]),
        '这一秒从 '+fmt(v[i-1])+' m/s 变到 '+fmt(v[i])+' m/s。合力方向看速度变化的方向，和运动方向不一定相同。'];
    });
  add('physics.measure-pulley-efficiency-with-matched-travel-and-a-stable-pull','work-span','拉绳的空程能算提升路程吗？',
    '稳定段重物匀速升高 0.20 m，重 6 N，绳端移动 0.60 m，拉力 2.5 N。点色带切换记录时段，比较误把之前空程计入时的影响。',
    [R('之前空程',0,.4,.2,'m',.05),C('计算区间',['稳定段','错把空程计入'])],(gap,k)=>{
      const len=.6+gap*k,eff=100*1.2/(2.5*len);
      return [t(180,26,'绳端路程记录',ink,15)+tap(1,1-k,b(29,46,300*gap,28,k?orange:grid,2)+
        b(29+300*gap,46,180,28,jade,2))+t(180,98,'空程 '+gap+' m　稳定段 0.60 m',ink,14)+
        meter(43,119,274,eff/100)+rail(0,gap,0,.4,167)+foot((k&&gap?'误算 ':'效率 ')+fmt(eff)+'%'),
        '有用功 6 × 0.20 ＝ 1.2 J，稳定段总功 2.5 × 0.60 ＝ 1.5 J，效率 80%。'+(k&&gap?'把空程也乘上提升拉力，分母偏大，结果偏低。':'力、绳端路程和提升高度必须取自同一段。')];
    });
  add('physics.net-force','co-linear','两人推同一个箱子',
    '向右为正，忽略其他水平力。改变两边推力，或点第三支小箭头增加 1 N。橙色箭头单独表示等效合力。',
    [R('右向推力',0,12,11,'N'),R('左向推力',0,12,7,'N'),C('额外右推',['无','1 N'])],(a,z,k)=>{
      const f=a-z+k;
      return [block(180,63)+vector(146-8*a,63,a,8,blue)+vector(214+8*z,63,-z,8,north)+
        t(69,36,a+' N',blue,14)+t(289,36,z+' N',north,14)+tap(2,1-k,label(180,22,105,k?'加力 1 N':'加力 0 N'))+
        vector(180,120,f,9,ochre)+rail(0,a,0,12,169)+foot(a+' − '+z+' ＋ '+k+' ＝ '+signed(f)+' N'),
        '三项都作用在箱子上。合力'+direction(f)+'，大小 '+Math.abs(f)+' N。合力为零也可能正在匀速直行。'];
    });
  add('physics.recover-opposing-force-direction','other-pull','从合力终点倒推另一段',
    '向东为正。沿蓝箭头走完已知的力，再沿橙箭头走到标出的合力终点，留意第二段朝向。',
    [R('已知向东拉力',1,10,9,'N'),R('合力',-8,8,4,'N')],(a,z)=>[
      t(174,24,'西 ←　　　　　　　 → 东',ink,14)+
      arrow(165,56,165+14*a,56,blue)+vector(165+14*a,94,z-a,14,ochre)+
      l(165+14*a,56,165+14*a,94,blue,1.5,'4 3')+l(165+14*z,94,165+14*z,127,ochre,1.5,'4 3')+
      vector(165,127,z,14,jade)+rail(1,z,-8,8,168)+foot('另一力 '+signed(z-a)+' N'),
      '合力减已知力为 '+z+' − '+a+' ＝ '+(z-a)+' N。'+(z<a?'负号说明另一力向西。':z>a?'另一力向东。':'另一力为零。')]);


  add('physics.suke8-lower-cart','relative-cart','在地面看，还是跟着车看？',
    '模拟小车速度突然改变后的短时间。把上部看作不受水平冲量的质点，暂不计后续接触。切换参照物，对照两条位移。',
    [R('经过',0,.5,.3,'s',.1),C('小车',['突然向右起步','向右行驶后停下']),C('参照物',['地面','小车'])],(dt,k,frame)=>{
      const u=k?0:2,v=k?2:0,base=frame*u,x=166+110*dt*(u-base),z=166+110*dt*(v-base);
      return [horizon(139)+cart(x,130)+d(z,66,16,orange)+l(z,83,z,106,ochre,1,'3 3')+
        t(166,26,'橙点表示未固定的物体',ink,14)+l(166-110*dt*base,114,166-110*dt*base,151,blue,2)+rail(0,dt,0,.5,172)+
        foot('物体相对车位移 '+signed((v-u)*dt)+' m'),
        '以地面为参照，物体暂时保持 '+v+' m/s 的原速度。与车相比，物体倾向于向'+(k?'右前方':'左后方')+'移动。参照物改变，实际相对位移不变。'];
    });
  add('physics.suke8-lower-collinear','balance-lines','等大反向，还要看哪两件事？',
    '两支箭头都是 4 N。切换为同一块板或两辆车，再调作用线的间距。箭头从受力点出发。',
    [C('受力者',['同一板','两辆车']),R('作用线间距',0,6,3,'cm')],(two,gap)=>{
      const h=gap*6;
      return [(two?cart(105,99-h,blue,54)+cart(255,99+h,jade,54):block(180,85,154,104,sky))+
        l(21,85-h,331,85-h,grid,1.5,'4 3')+l(21,85+h,331,85+h,grid,1.5,'4 3')+
        arrow(107,85-h,43,85-h,blue)+arrow(253,85+h,317,85+h,coral)+
        rail(1,gap,0,6)+foot(two?'受力对象不同':gap?'作用线不重合':'同体、等大、反向、共线'),
        two?'作用在不同车上，不能组成同一个物体的一对平衡力。':
        gap?'合力虽然为零，但有转动效果。这两个力不能使原来静止的板保持平衡。':'若只受这两个力，平动与转动效果都抵消。'];
    });
  add('physics.suke8-lower-descent','fall','在向下运动，就一定向下加速吗？',
    '纸模型竖直向下运动，重 4 N。只看这一瞬间，调节向上的空气阻力，绿色箭头表示向下的速度。',
    [R('向上阻力',0,8,4,'N')],f=>[
      p('M75 92Q114 61 153 92L114 105Z',gold,ochre,2)+arrow(114,91,114,91+4*10,coral,3)+
      arrow(114,91,114,91-f*10,blue,3)+arrow(41,58,41,118,jade)+t(232,50,'阻力 '+f+' N',blue,15)+
      t(232,94,'重力 4 N',north,15)+t(232,136,'合力 '+Math.abs(4-f)+' N',ink,15)+
      rail(0,f,0,8,170)+foot(f>4?'向下减速':f<4?'向下加速':'此刻加速度为零'),
      f===4?'阻力与重力平衡。如果持续保持，就会匀速下降。':f>4?'合力向上，速度向下，速率在减小。':'合力向下，与当前运动同向，速率在增加。']);
  add('physics.suke8-lower-football','post-kick','只观察足球离脚之后',
    '忽略空气，球离脚时速度 4 m/s。草地上的等效阻力使速度每秒少 1 m/s。改成理想水平面，看相同时刻的位置。',
    [R('离脚后',0,4,2,'s',.5),C('地面',['草地','理想无阻力'])],(z,ideal)=>{
      const v=ideal?4:4-z,x=44+15*(4*z-(ideal?0:.5*z*z));
      return [l(14,126,345,126,ideal?blue:jade,5)+(!ideal?r(29,i=>l(17+i*11,137,23+i*11,130,teal,2)):'')+
        d(x,105,19,ivory,ink,2)+at(x,105,p('M0-8L8-2L5 7H-5L-8-2Z',ink),1,z*100)+
        vector(x,59,v,13,blue)+(!ideal&&v?vector(x,105,-1,30,coral):'')+
        t(180,24,'蓝色速度 '+v+' m/s',blue,15)+rail(0,z,0,4,169)+foot(ideal?'无水平合力':'红色为草地等效阻力'),
        ideal?'球离脚后不受脚的推力。在理想条件下，速度保持不变。':'惯性使足球保持已有运动的趋势。阻力改变速度，停下后不再画滑行阻力。'];
    });
  add('physics.suke8-lower-habit','eraser','盒子停住后，橡皮在哪儿？',
    '短时模型忽略盒底阻力。盒子突然停止，橡皮原速度可调。把时刻拖到橡皮接触盒壁以前。',
    [R('停下后',0,100,60,'ms',10),R('起初速度',0,1,.6,'m/s',.1)],(ms,v)=>{
      const s=ms*v/10;
      return [b(26,42,308,95,sky,9,blue,3)+b(51,72,52,34,'none',5,teal,1.5)+b(51+s*20,72,52,34,gold,5,ochre)+
        t(180,23,'盒子已停止 · 虚框位置为起点',ink,14)+rail(0,ms,0,100,168,55,250)+foot('相对盒子向右 '+fmt(s)+' cm'),
        v?'橡皮因惯性仍向前运动，没有一个新的向前推力。实际碰壁后会受到盒壁作用。':'初速度为零时，橡皮也有惯性，它保持静止。'];
    });
  add('physics.suke8-lower-ideal','limit','从有限记录到理想推论',
    '同车同初速度。示例给出三个阻力下的停止距离。点“零阻力”观察在同一个有限视窗内能否找到停止点。',
    [C('阻力',['4 N','2 N','1 N','零阻力'])],k=>{
      const s=[2,4,8,Infinity][k];
      return [r(4,j=>{
        const y=26+42*j;
        return tap(0,j,b(11,y-16,337,36,k===j?mint:paper,6)+t(46,y+6,['4 N','2 N','1 N','0 N'][j],ink,14)+
          (j===3?arrow(85,y,326,y,blue):l(85,y,85+2**j*50,y,jade,5)+t(119+2**j*50,y+5,2**(j+1)+' m',ink,14)));
      })+foot(k===3?'理想推论 · 保持匀速':'课堂模拟记录 · '+s+' m'),
      k===3?'零阻力是理想化条件下的推论。合力一直为零，车保持匀速直线运动，不能给出有限停止距离。':'在给定阻力下有有限的停止距离。三组数据可支持阻力越小越难停下的趋势。'];
    });
  add('physics.suke8-lower-lift','spring-reading','向上拉、向下放，示数会变吗？',
    '只比较静止和竖直匀速的阶段，忽略空气阻力和测力计自身质量。点不同运动状态，保持钩码重力不变。',
    [C('运动状态',['静止','匀速向上','匀速向下']),R('钩码重力',1,6,3,'N')],(k,g)=>[
      b(52,13,59,93,paper,5,ink,2)+r(7,j=>l(61,23+j*12,78,23+j*12,ink,1.4)+(j%2?'':t(94,27+j*12,j,ink,12)))+
      l(53,23+12*g,83,23+12*g,coral,3)+l(82,106,82,119,ink)+block(82,132,46,26,ochre)+
      (k?arrow(152,k===1?116:55,152,k===1?55:116,jade):'')+
      t(246,61,'拉力 '+g+' N',blue,16)+t(246,105,'重力 '+g+' N',north,16)+rail(1,g,1,6,171)+
      foot('示数 '+g+' N · 竖直合力为零'),
      '静止或做匀速直线运动时，速度都不变。仅有竖直拉力和重力，两力必须平衡。起步或停下的变速阶段不在本图范围内。']);
  add('physics.suke8-lower-net','sum-three','两支向右，一支向左',
    '向右取正。把作用在同一物体上的三支力箭头首尾相接。改变阻力，让最后的端点回到起点的竖线上。',
    [R('向左阻力',2,16,9,'N'),R('第二个右向力',1,10,7,'N')],(f,g)=>{
      const x=172+8*g,u=x-8*f;
      return [l(132,12,132,152,teal,1.5,'4 3')+arrow(132,23,172,23,blue)+arrow(172,54,x,54,blue)+
        arrow(x,85,u,85,north)+l(172,23,172,54,grid)+l(x,54,x,85,grid)+l(u,85,u,125,grid)+
        vector(132,125,5+g-f,8,jade)+t(303,28,'5 N',blue,14)+t(303,59,g+' N',blue,14)+t(303,90,f+' N',north,14)+
        rail(0,f,2,16,166)+foot('合力 '+signed(5+g-f)+' N'),
        '向右共 '+(5+g)+' N，减去向左 '+f+' N。合力'+direction(5+g-f)+'。匀速直行要求合力为零。'];
    });
  add('physics.suke8-lower-steady','two-states','静止和匀速有什么共同点？',
    '上图的花瓶静止。下图的小车在水平路上匀速向右，除牵引力和阻力外没有其他水平力。改变阻力，保持匀速。',
    [R('水平阻力',1,10,8,'N')],f=>[
      p('M168 24H192Q184 38 202 58Q206 67 196 70H164Q154 67 158 58Q176 38 168 24Z',sky,blue,2)+
      arrow(180,44,180,10,blue)+arrow(180,44,180,78,north)+t(70,47,'静止',ink,15)+
      cart(180,132)+vector(139,115,-f,10,north)+vector(221,115,f,10,blue)+
      t(80,101,f+' N',north,14)+t(282,101,f+' N',blue,14)+rail(0,f,1,10,168)+foot('花瓶与小车的合力都是零'),
      '花瓶竖直方向两力平衡。小车竖直方向也平衡，图中只画水平分量。要维持匀速，牵引力应为 '+f+' N。']);
  add('physics.suke8-lower-truck','resistance','从匀速段反推阻力',
    '甲段匀速直行，牵引力等于阻力。保持阻力大小不变，改变乙段的牵引力，观察刚改变后的合力。',
    [R('甲牵引力',5,20,12,'N'),R('乙牵引力',0,25,19,'N')],(f,g)=>[
      r(2,i=>{
        const y=41+i*72,u=i?g:f;
        return cart(180,y+14,blue,66)+vector(147,y,-f,4.5,north)+vector(213,y,u,4.5,blue)+
          t(104,y-15,'阻力 '+f,ink,13)+t(250,y-15,'牵引 '+u,ink,13)+t(180,y+5,name(i),paper,14);
      })+rail(1,g,0,25,165)+foot('乙段合力 '+g+' − '+f+' ＝ '+signed(g-f)+' N'),
      '甲匀速给出阻力为 '+f+' N。乙刚改变后合力'+direction(g-f)+'，方向说明速度的变化趋势，不要求立刻改变运动方向。']);
  add('physics.suke8-lower-vase','vase','往静止花瓶里加水',
    '把花瓶和水一起作为研究对象。花瓶质量 0.60 kg，取 g ＝ 10 N/kg。横拖圆点加水，看支持力的增量。',
    [R('水的质量',0,.5,.25,'kg',.05)],m=>{
      const w=fmt(6+m*10);
      return [horizon(141)+p('M113 30H157V49L180 73V140H90V73L113 49Z',paper,blue,2)+
        b(92,139-120*m,86,120*m,sky,0)+d(135,96,4,ink)+
        arrow(135,139,135,139-w*7,blue)+arrow(135,96,135,96+w*7,north)+
        t(265,61,'支持力 '+w+' N',blue,15)+t(265,105,'重力 '+w+' N',north,15)+
        rail(0,m,0,.5,174)+foot('支持力增加 '+fmt(m*10)+' N'),
        '重力作用于整体的重心附近，支持力作用于底部。静止时支持力 ＝ (0.60 ＋ '+m+') × 10 ＝ '+w+' N。箭头起点只作示意。'];
    });
  add('physics.test-two-force-balance-by-changing-one-condition','test-plate','轻板上的两条拉力线',
    '俯视轻板，忽略桌面摩擦。先让作用线重合，只改变右边的拉力，再保持等大只改变错开距离。观察板的初始趋势。',
    [R('右拉力',1,6,4,'N'),R('错开距离',0,6,2,'cm')],(f,h)=>{
      const y=80+7*h;
      return [block(180,89,170,108,sky)+arrow(95,80,23,80,blue)+arrow(265,y,265+f*12,y,coral)+
        l(95,80,265,80,blue,1,'4 4')+l(95,y,265,y,north,1,'4 4')+
        t(55,63,'4 N',blue,14)+t(305,y-14,f+' N',north,14)+rail(1,h,0,6,169)+
        foot(f!==4?'两拉力不等':h?'合力为零，仍有转动效果':'两力平衡'),
        f!==4?'仅这两个拉力的合力为 '+signed(f-4)+' N。若粗糙桌面上仍静止，还需考虑摩擦等其他力。':
        h?'错开 '+h+' cm，两力对板形成转动效果。':'两力同体、等大、反向、共线。此时可单独改变一个条件再比较。'];
    });


  // Friction is relative to the contacting surface. Zero slip alone does
  // not determine the sign or magnitude of static friction.
  function belt(v,u){
    const diff=v-u;
    return b(29,106,302,32,'#759493',16)+r(9,i=>ring(46+i*33,122,10,paper,2))+
      block(178,83,92,46,sky)+vector(178,45,v,25,blue)+vector(178,148,u,25,jade)+
      (diff?vector(178,104,-Math.sign(diff),66,north):'')+t(180,20,'蓝为箱速 · 绿为带速',ink,14);
  }
  add('physics.friction-relative','slip','箱子向右，摩擦力也能向右吗？',
    '箱和带都以地面为参照。红箭头是带对箱的滑动摩擦力。把带速调得比箱子快，比较两者的相对速度。',
    [R('箱速',0,4,2,'m/s'),R('带速',0,5,3,'m/s')],(v,u)=>[
      belt(v,u)+rail(1,u,0,5,175)+foot('相对速度 '+signed(v-u)+' m/s'),
      v===u?'此刻没有相对滑动。是否有静摩擦还需看相对滑动趋势。':
      '箱相对带面向'+(v>u?'右':'左')+'滑，箱受到的滑动摩擦力向'+(v>u?'左':'右')+'。']);
  function bearing(k,turn=0){
    return horizon(141)+block(180,k===0?119:83,177,44,sky)+
      (k===1?r(3,i=>{
        const x=117+i*63;return d(x,123,18,teal)+l(x,123,...xy(x,123,16,turn),paper,3);
      }):k===2?r(9,i=>arrow(102+i*19,136,102+i*19,111,blue,2)):'')+
      arrow(180,41,250,41,blue,3);
  }
  add('physics.distinguish-rolling-supports-from-separating-the-contact-surfaces','rollers','滚动还是把两个表面隔开？',
    '同一块展板向右移动。点选支承方式，观察板底附近哪些部分转动、哪些部分留有间隔。只比较机制。',
    [C('支承',['直接滑动','滚筒','气垫'],1),R('示意转角',0,180,45,'°',15)],(k,a)=>[
      bearing(k,a)+rail(1,a,0,180,170,53,254)+foot(['表面直接接触','白线随滚筒转动','气垫承托'][k]),
      ['直接滑动时两表面互相摩擦。','滚筒转动，把大部分相对滑动改为滚动。','稳定气垫把固体表面分开，减少直接摩擦。稳定油膜也可以减少接触。'][k]]);
  add('physics.distinguish-static-and-sliding-friction-at-a-contact','static-move','箱子正在加速，为什么还是静摩擦？',
    '质量 2 kg 的箱子跟着带面一起向右加速，两者始终不打滑。设接触面能提供所需静摩擦。水平力只有带面的作用。',
    [R('共同加速度',0,3,2,'m/s²',.5),R('经历时间',0,1,.5,'s',.1)],(a,s)=>[
      belt(a*s,a*s)+vector(178,104,2*a,12,coral)+rail(0,a,0,3,173)+foot('相对速度为零 · 静摩擦 '+2*a+' N'),
      a?'接触处没有相对滑动，带面用向右的静摩擦带动箱子。两者相对地面都在运动。':'本例匀速或静止且无其他水平力，无需静摩擦。手握瓶子不滑时，也要看接触处而非只看地面。']);
  add('physics.infer-static-friction-from-the-tendency-to-slip','friction-tendency','如果去掉摩擦，它往哪边滑？',
    '比较水平轻推和静止斜板。红箭头是实际静摩擦，虚线指向假设没有摩擦时的滑动趋势，假设最大静摩擦足够。',
    [C('情形',['轻推盒子','放在斜面']),R('推力或沿坡分力',1,5,1,'N')],(k,n)=>{
      const sign=k?1:-1;
      return [at(178,91,l(-131,18,131,18,ink,3)+block(0,-4,58,42,sky)+
        l(0,-36,-90*sign,-36,blue,2,'4 3')+arrow(-80*sign,-36,-90*sign,-36,blue)+
        vector(0,17,n*sign,17,coral)+vector(0,-6,-n*sign,17,blue),1,k?-23:0)+
        rail(1,n,1,5,172)+foot((k?'沿坡向上':'水平向左')+' · '+n+' N'),
        k?'没有摩擦就会下滑，所以实际静摩擦向上，抵消重力沿斜面的分力。':'没有摩擦，盒子就有向右运动的趋势。保持静止时静摩擦与推力等大反向。'];
    });
  const trials=[['毛毡',5,2.5],['木板',5,1.5],['毛毡',8,4]];
  add('physics.isolate-contact-material-and-normal-load-in-friction-trials','surface-control','换材料时，压力变了吗？',
    '模拟三次匀速水平拉动，物块相同。甲固定为基准。点乙或丙，检查哪一列改变，再解释测力计读数。',
    [C('与甲比较',['乙','丙'],1)],k=>[
      t(180,24,'编号　　　接触面　　　压力　　　　拉力',ink,14)+
      r(3,j=>{
        const [s,g,f]=trials[j],y=57+j*46,art=b(15,y-20,330,40,j===0?sky:j===k+1?mint:paper,5)+
          t(49,y+5,name(j),ink,14)+t(125,y+5,s,blue,15)+t(212,y+5,g+' N',ink,15)+t(299,y+5,f+' N',jade,15);
        return j?tap(0,j-1,art):art;
      })+foot(k?'接触面相同 · 压力改变':'压力相同 · 接触面改变'),
      k?'甲和丙可比较压力的影响。乙和丙同时改变压力与接触面，无法单独解释。':'甲乙压力都是 5 N，可以比较材料对滑动摩擦的影响。']);
  add('physics.measure-sliding-friction-at-constant-speed','force-record','起动峰值和匀速段，读哪一段？',
    '模型先逐渐拉紧，再开始滑动。拖动记录线选一时刻。图中匀速段由独立的速度记录确认，斜拉示例只改变读法。',
    [R('记录时刻',0,7,2,'s',.5),C('绳方向',['水平','向上倾斜 30°'])],(z,k)=>{
      const f=z<=2?1.5*z:z<3?3-.9*(z-2):2.1,u=40+40*z;
      return [b(160,24,160,109,mint,2)+l(40,132,324,132,ink)+l(40,132,40,19,ink)+
        seg([[40,132],[120,42],[160,69],[320,69]],blue,3)+l(u,22,u,139,ochre,2)+d(u,132-30*f,6,north)+
        t(120,25,'3.0 N',ink,13)+t(238,59,'2.1 N',ink,14)+t(240,115,'匀速段',jade,15)+rail(0,z,0,7,166)+
        foot('绳拉力 '+fmt(f)+' N · 水平分量 '+fmt(f*cos(k*30))+' N'),
        k?'斜拉时测力计读的是绳拉力。水平分量小于示数，竖直分量还改变压力。':
        z<3?'这一段包含起动过程，不能直接把峰值当成滑动摩擦力。':'水平匀速阶段，滑动摩擦力与拉力平衡，为 2.1 N。'];
    });
  add('physics.select-traction-or-friction-reduction-by-function','axle-loss','手推架为什么费力？',
    '简化到两部分等效阻力。轮缘抓地正常，推架匀速。点轮心改变轮轴阻力，对照总推力。数值仅为课堂示例。',
    [C('轮轴',['发涩','转动顺畅']),C('支承方式',['滚动','拖底'])],(k,m)=>{
      const axle=k?1:6,F=m?19:axle+3;
      return [horizon(135)+tap(1,1-m,block(161,m?112:76,162,46,sky)+t(161,m?117:81,m?'换滚轮':'改拖底',blue,14))+
        (m?'':r(2,j=>tap(0,1-k,d(111+j*99,117,19,ink)+d(111+j*99,117,10,k?mint:orange))))+
        arrow(78,44,78+F*10,44,ochre)+meter(53,160,254,F/20)+foot('维持匀速需推力 '+F+' N'),
        m?'改为直接拖底时，这组记录体现的是滑动阻力，轮轴没有参加。':'轮轴折算阻力 '+axle+' N，其他滚动阻力 3 N。改善轮轴转动可以减阻，不必削弱轮缘抓地。'];
    });
  add('physics.select-traction-or-reduce-contact-drag','suitcase','一只行李箱，两处摩擦要求',
    '点把手或轮子选择观察部位。改变表面设计，对比手能否握稳和箱子是否容易移动。',
    [C('选部位',['把手','箱底']),C('把手',['光滑','有纹理'],1),C('箱底',['无轮','有轮'],1)],(part,grip,wheel)=>[
      b(104,52,139,92,sky,9,blue,2)+tap(0,0,b(136,19,79,31,part?paper:gold,6,ink,2)+
        (grip?r(8,i=>l(145+9*i,25,141+9*i,45,ink,1.5)):''))+
      tap(0,1,b(99,139,149,22,part?gold:teal,3)+(wheel?d(122,164,13,ink)+d(227,164,13,ink):''))+
      t(175,97,part?'移动更省力':'手不易打滑',ink,15)+foot(part?(wheel?'用滚动减小阻力':'底部直接滑动'):(grip?'纹理帮助握稳':'光滑把手较容易打滑')),
      part?'箱底需要容易移动，滚轮可以减少拖动阻力。':'把手要避免相对滑动。握持条件相同时，适当纹理有助于提高防滑能力。起跑鞋底也有类似需要。']);
  add('physics.suke8-lower-control','friction-pair','两次匀速拉动，谁改变了压力？',
    '模拟同一木板上的水平匀速记录。保持接触面和运动状态相同，选择是否加码。刻线读的是水平方向的拉力。',
    [C('第二次',['未加码','加码'],1)],k=>[
      r(2,j=>{
        const x=j&&k?3.1:2.4,y=44+83*j;
        return tap(0,1-k,b(13,y-42,330,68,'transparent')+l(16,y+21,341,y+21,ink,2)+block(69,y+1,66,38)+(j&&k?block(69,y-29,33,20,ochre):'')+
          arrow(102,y,102+x*56,y,blue)+t(307,y+5,x+' N',ink,15));
      })+foot('两次相差 '+(k?'0.7':'0')+' N'),
      '两次水平匀速时，读数分别等于滑动摩擦力大小。'+(k?'3.1 − 2.4 ＝ 0.7 N。这里改变的是压力。':'检验材料影响还需保持压力相同，换另一种接触面。')]);
  add('physics.suke8-lower-grip','tread','自行车外胎和轴心',
    '点轮缘或中心选中一个部位。转动车轮，观察哪里和地面接触，哪里绕轴转动。',
    [C('关注部位',['轮缘','轮轴']),R('转角',0,180,30,'°',15)],(k,a)=>[
      l(22,148,211,148,ink,3)+tap(0,0,ring(110,83,60,k?ink:ochre,10)+
        r(18,j=>l(...xy(110,83,57,a+j*20),...xy(110,83,65,a+j*20),paper,2))+
        r(5,j=>l(110,83,...xy(110,83,54,a+j*72),teal,2)))+
      tap(0,1,d(110,83,17,k?gold:sky,ink,2)+d(110,83,6,blue))+t(269,66,k?'轮轴内部':'轮胎外表',ink,15)+
      t(269,104,k?'减少阻力':'防止打滑',blue,16)+rail(1,a,0,180,171,55,250)+foot(k?'希望转动顺畅':'希望轮地之间有足够摩擦'),
      k?'轮轴内部希望减小阻力，减少能量损失。':'轮缘要有足够的抓地能力。与鞋底加纹路相似，目标是让接触时不易打滑。']);
  add('physics.suke8-lower-slide','signed-friction','滑动摩擦力应该填哪个符号？',
    '右为正。水平台面不动，书正在滑动。点击书切换滑动方向，红箭头标台面对书的滑动摩擦。',
    [C('书相对桌面',['向右滑','向左滑'],1),R('摩擦力大小',1,5,3,'N')],(k,f)=>[
      horizon(116)+tap(0,1-k,at(180,103,book(0,0),1.3))+vector(180,51,k?-1:1,70,blue)+vector(180,116,k?f:-f,21,north)+
      t(180,27,'蓝箭头为速度方向',ink,14)+rail(1,f,1,5,166)+foot('摩擦力 '+signed(k?f:-f)+' N'),
      '书相对桌面向'+(k?'左':'右')+'滑，摩擦力指向'+(k?'右':'左')+'，取'+(k?'正':'负')+'号。']);
  add('physics.suke8-lower-static','static-limit','静摩擦总取最大值吗？',
    '水平推力缓慢增大。假设最大静摩擦是 10 N，超过它会开始滑动。滑动后本例取摩擦力 7 N，每次从静止重新观察。',
    [R('水平推力',0,12,6,'N')],f=>{
      const moving=f>10,z=moving?7:f;
      return [horizon(111)+block(180,83,96,56,sky)+vector(133,83,f,11,blue)+vector(180,111,-z,11,north)+
        t(180,22,'最大静摩擦 10 N',ink,14)+meter(49,140,262,z/10,moving?ochre:jade)+rail(0,f,0,12,173)+
        foot((moving?'开始滑动':'保持静止')+' · 摩擦力 '+z+' N'),
        moving?'推力超过静摩擦上限，不能继续按静止条件反推。':'保持静止时，摩擦力按需要平衡推力。推力从 6 N 改成 9 N，静摩擦大小也增加 3 N。'];
    });
  add('physics.suke8-lower-wheels','pull-log','拉同一个箱子，少用了多少力？',
    '同一段水平路、相同载荷、匀速运动。示例中拖行要 28 N，滚动要 6 N。拖动距离，比较少用的力和少做的功。',
    [R('移动距离',1,5,3,'m')],s=>[
      r(2,i=>{
        const y=42+74*i,force=i?6:28;
        return block(62,y,56,32,sky)+(i?d(45,y+20,7,ink)+d(79,y+20,7,ink):'')+
          arrow(90,y,90+force*7,y,blue)+t(315,y+5,force+' N',ink,14)+t(208,y+26,force*s+' J',jade,14);
      })+rail(0,s,1,5,171)+foot('少用 22 N · 少做 '+22*s+' J 的功'),
      '匀速时水平拉力和阻力平衡。滚轮让拖动阻力减少 28 − 6 ＝ 22 N。距离变长，少做的功也增加。']);


  // Action/reaction and the choice of body on the diagram.
  const hand=(x,y,flip=1)=>at(x,y,b(-45,-15,50,29,'#edb88a',12)+
    r(4,j=>b(-10,-14+j*7,32,6,'#f2c498',3))+b(-32,-25,13,20,'#edb88a',6),1,flip===1?0:180);
  add('physics.suke8-lower-pair','press-table','手按桌面，谁还受到力？',
    '点桌面切换研究对象。竖直按桌，忽略形变，力的大小和作用时间同时变化。只显示这对接触力。',
    [R('按压力',0,20,15,'N'),C('研究对象',['手','桌面','同时看'],2)],(f,k)=>[
      tap(1,(k+1)%3,b(56,88,247,16,ochre,3)+l(75,104,75,152,ink,6)+l(285,104,285,152,ink,6)+hand(180,73))+
      (k===1?'':arrow(180,88,180,88-f*3,blue))+(k===0?'':arrow(180,88,180,88+f*3,north))+
      t(84,38,'桌对手',blue,14)+t(230,145,'手对桌',north,14)+rail(0,f,0,20,170)+foot('这对力的大小都为 '+f+' N'),
      '研究手，看桌面向上的作用。研究桌面，看手向下的作用。它们同时出现，作用在不同物体上。']);
  add('physics.interpret-force-diagram-point-direction-magnitude','vector-origin','把力的三个要素都画出来',
    '力的图示每格代表 3 N。点橙色起点换到面板边缘，试着只改变作用点，保持大小和方向不变。',
    [R('箭长格数',1,6,4),C('作用点',['中间','边缘']),C('方向',['右','左'])],(n,k,u)=>{
      const y=k?39:91;
      return [block(180,89,107,129,sky)+r(13,j=>l(48+22*j,19,48+22*j,154,'#9fbac3',1,'3 4'))+
        vector(180,y,u?-n:n,22,blue)+tap(1,1-k,d(180,y,10,orange))+rail(0,n,1,6,174)+foot('向'+(u?'左':'右')+' · '+n+' × 3 ＝ '+3*n+' N'),
        '箭尾标出力的作用点。即使长度和方向相同，作用点不同时，力使物体转动的效果也可能不同。'];
    });
  const squashed=(x,y,k)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+(24-k)+'" ry="'+(24+k)+'" fill="#efb443" stroke="'+ochre+'" stroke-width="2"/>';
  add('physics.ball-turn-deform','catch','接住球和反弹球的连续画面',
    '从左到右看三个时刻。蓝箭头代表速度，球的压扁程度作夸张示意。点每个画面放大当时的状态。',
    [C('时刻',['接触前','接触中','接触后'],1),C('结果',['接住球','等速反弹'])],(pos,k)=>[
      r(3,i=>tap(0,i,b(9+115*i,21,110,144,i===pos?mint:paper,8)+squashed(63+115*i,91,i===1?11:0)+
        (i===0||i===2&&k?vector(63+115*i,46,i?-1:1,38,blue):'')+
        t(63+115*i,148,['靠近','压扁',k?'返回':'停下'][i],ink,14)))+foot(['看速度方向','球面形状变化','速度发生变化'][pos]),
      '压扁是形变的直接证据。'+(k?'前后速率相等，运动方向反过来，速度仍改变。':'被接住后速度变为零，运动状态改变。')]);
  add('physics.distinguish-balance-forces-from-action-reaction-by-object','alarm','闹钟图里，哪两力能抵消？',
    '静止的闹钟重 3 N。蓝色始终表示桌对钟的力，点击红箭头更换另一支力，核对受力者。',
    [C('红色箭头',['钟受重力','钟压桌面'])],k=>[
      b(38,121,284,19,ochre)+d(153,80,41,sky,ink,2)+l(153,80,153,53,ink,3)+l(153,80,175,80,ink,3)+
      arrow(153,120,153,51,blue)+tap(0,1-k,arrow(153,k?122:80,153,k?191:149,north)+label(259,108,117,k?'钟压桌面':'钟受重力',north))+
      foot(k?'两种受力者 · 相互作用力':'都作用在钟上 · 平衡力'),
      k?'桌对钟的支持力和钟对桌的压力是一对相互作用力。换成悬带时，也要找清谁在拉谁。':'重力与支持力都作用在钟上，大小都是 3 N。箭尾标出各自的作用点。']);
  add('physics.force-agent-receiver-contact','source','在力箭头旁补上施力者',
    '点选钢丝悬挂和离手后的球，图中只突出要研究的一种力。再调整力的大小，观察箭头的变化。',
    [C('情境',['悬挂招牌','球已离手']),R('所示力',1,8,4,'N')],(k,f)=>[
      (k?d(180,58,26,gold)+arrow(180,58,180,58+f*10,north):
        l(180,12,180,104,ink,3)+block(180,116,119,43,sky)+arrow(180,95,180,95-f*10,blue))+
      t(73,75,k?'地球施力':'钢丝施力',ink,14)+t(285,75,k?'球受力':'招牌受力',ink,14)+
      rail(1,f,1,8,166)+foot(k?'地球对球的重力':'钢丝对招牌的拉力'),
      k?'球已与手分离，忽略空气作用，此时手不再施力。':'图中只标钢丝的作用。要分析悬挂平衡，还要另画地球对招牌的重力。']);
  add('physics.force-effect-shape-or-velocity','foam','位置没变，力也有作用吗？',
    '拖动夹板压缩泡棉。两片夹板对称靠近，中心用红点标出。比较泡棉的宽度和中心位置。',
    [R('每侧推进',0,5,3,'cm')],n=>{
      const half=100-12*n;
      return [b(80,37,200,91,'none',4,teal,1.4)+l(180,16,180,148,blue,1,'4 3')+b(180-half,37,2*half,91,mint,5)+
        r(2,i=>b(180+(i?half:-half-12),25,12,115,ink,3))+d(180,83,5,north)+rail(0,n,0,5,166)+foot('总宽度缩短 '+2*n+' cm'),
        '固定中心并不意味着没有形变。若换成球碰软挡板，压扁和反向离开还可以分别记录为形状、速度的变化。'];
    });
  add('physics.hand-push-subject','push-hands','改写两人推手记录',
    '甲在左，乙在右。点选一句动作记录，只保留写进这一句的箭头。受力者是箭头作用的对象。',
    [C('记录',['甲推乙','乙推甲','两句并看'])],k=>[
      tap(0,1,hand(138,83))+tap(0,0,hand(182,83,-1))+t(122,40,'甲',ink,15)+t(221,40,'乙',ink,15)+
      (k===1?'':arrow(160,83,252,83,blue))+(k===0?'':arrow(160,83,68,83,north))+
      t(180,153,k===2?'两个力同时出现':k?'甲手受到向左的力':'乙手受到向右的力',ink,15)+foot('点手掌看它受到的力'),
      '交换施力者和受力者，就得到成对记录。两支力方向相反，不能画在同一只手的受力图里。']);
  add('physics.identify-reciprocal-force-participants-when-pushing-off','reaction','给主动施力配反作用力',
    '点动作标签，在推箱和蹬地之间切换。用同一标尺画两力，把施力者与受力者的名称也交换。',
    [C('动作',['手推箱子','脚向后蹬地']),R('作用力大小',1,10,6,'N')],(k,f)=>[
      t(180,26,k?'脚对地 · 向后':'手对箱 · 向右',ink,15)+vector(180,53,k?-f:f,13,blue)+
      t(180,98,k?'地对脚 · 向前':'箱对手 · 向左',ink,15)+vector(180,125,k?f:-f,13,north)+
      rail(1,f,1,10,167)+foot('两支力各 '+f+' N，作用对象不同'),
      '两行属于同一时刻。交换对象后还要反转箭头，不能写成一个力先发生、另一个稍后发生。']);
  add('physics.isolate-the-point-of-application-by-matched-door-pushes','door','推门的位置有多重要？',
    '俯视门板，左端为转轴。拖动施力点，比较相同力在不同位置的转动效果。角度从门板方向量起。',
    [R('离轴距离',.1,1,.8,'m',.1),R('推力',2,8,5,'N'),R('夹角',30,90,90,'°',15)],(z,f,a)=>{
      const x=45+230*z;
      return [b(45,49,230,14,sky,2,blue)+d(45,56,9,ink)+t(45,29,'门轴',ink,14)+
        arrow(x,56,...xy(x,56,10*f,a),north)+l(x,56,x,144,blue,1,'4 3')+
        drag(0,d(x,56,10,orange)+d(x,56,20,'transparent'),230)+rail(0,z,.1,1,168)+foot('转矩约 '+fmt(f*z*sin(a))+' N·m'),
        '转矩等于力乘垂直力臂。要单独检验作用点，应保持推力和夹角相同。垂直推门时，同样的力离轴越远越容易转动。'];
    });
  const carts=(repel,gap,F)=>{
    const x=136-gap,u=224+gap;
    return [horizon(132)+cart(x,123,teal)+bar(x,80,-1,72,27)+cart(u,123,blue)+bar(u,80,repel?1:-1,72,27)+
      vector(x,38,repel?-1:1,F,blue)+vector(u,38,repel?1:-1,F,coral),x,u];
  };
  add('physics.match-paired-forces-without-touching','paired-carts','隔开的小车，磁力符号如何写？',
    '两车的相对端都是 N。右向取正。调节同一时刻的力记录，车距只为示意。箭头分别表示两车受到的磁力。',
    [R('右车所受力',.2,1,.6,'N',.2)],f=>[
      carts(true,35,75*f)[0]+rail(0,f,.2,1,166)+foot('左车 −'+f+' N　右车 +'+f+' N'),
      '两车没有接触也能相互排斥。右车对左车的力为 −'+f+' N，同一时刻左车对右车为 +'+f+' N。']);
  add('physics.stationary-contact-effect','stretch','被拉长后静止的弹簧',
    '虚线是弹簧原长 8 cm 的终点。横拖端点，让弹簧保持在另一个长度，比较伸长量。',
    [R('保持长度',8,12,11,'cm')],n=>{
      const x=37+23*n;
      return [l(37,34,37,134,ink,6)+l(221,29,221,125,blue,2,'4 3')+
        seg(Array.from({length:33},(_,i)=>[37+23*n*i/32,i===0||i===32?78:78+(i%2?18:-18)]),ochre,3)+
        grip(x,78,0,23)+t(180,139,'原长 8 cm · 当前 '+n+' cm',ink,14)+rail(0,n,8,12,169)+foot('伸长 '+(n-8)+' cm'),
        n>8?'形变保持不变，弹簧仍有弹力。静止只说明平衡，不能由此说没有受力。':'长度回到原长，本模型不计自重，此时没有拉伸产生的弹力。'];
    });
  add('physics.suke8-lower-agent','train-pull','车头拉车厢，车厢也拉车头',
    '列车向右开。点选你要分析的车体，图上只画另一辆车通过连接装置给它的拉力。',
    [C('研究对象',['车厢','车头'])],i=>[
      l(52,95,306,95,ink,6)+tap(0,0,cart(102,108,teal,119))+tap(0,1,cart(263,108,blue,119))+
      arrow(182,62,i?116:248,62,north)+t(100,145,'车厢',ink,15)+t(260,145,'车头',ink,15)+
      foot(i?'车厢对车头 · 向左':'车头对车厢 · 向右'),
      '箭头平移到上方以便观察。被选中的是受力者，另一车是施力者。列车运动方向不能代替拉力方向。']);
  add('physics.suke8-lower-cars','approach','接触前就开始靠近',
    '两辆等质量小车只考虑相互磁力。切换相邻极性，拖动等时间间隔的示意记录。只读受力方向和间隔变化。',
    [R('记录序号',1,4,2),C('相邻两极',['异名','同名'])],(n,k)=>{
      const gap=12+3*(k?n*n:(5-n)*(5-n));
      return [carts(k,gap,33)[0]+rail(0,n,1,4,168)+foot(k?'相互排斥 · 间隔增加':'相互吸引 · 间隔缩小'),
        '车间仍有空隙，磁力已能改变运动状态。左车受力向'+(k?'左':'右')+'，右车向'+(k?'右':'左')+'。箭长未按磁力大小绘制。'];
    });
  add('physics.suke8-lower-run','push-ground','跑步蹬地，地面给脚的力向哪边？',
    '把向右设为前方。点跑鞋或地面，比较接触处两侧的水平作用力。箭头错开便于看清。',
    [C('关注',['跑鞋','地面','两者'],2)],k=>[
      tap(0,0,p('M98 43H157L171 75L237 88V108H98Z',sky,blue,2))+
      tap(0,1,b(24,111,312,46,'#c6dbbb',4))+
      (k===1?'':arrow(159,101,262,101,north,4))+(k===0?'':arrow(159,122,56,122,blue,4))+
      t(180,23,'前方在右边',ink,14)+foot(k===0?'地对脚 · 向前':k===1?'脚对地 · 向后':'两个受力者 · 一对相互作用力'),
      '脚向后蹬地，地面对鞋施加向前的摩擦力。这两个力分别作用在地面和脚上，不能互相平衡。']);
  add('physics.suke8-lower-size','scale-arrow','同一箭长，可以表示两种力吗？',
    '这里的厘米是图纸标尺的长度。保持箭头格数不变，只换比例尺，再试着让箭头代表 35 N。',
    [R('图上长度',0,7,3.5,'cm',.5),C('每厘米表示',['4 N','5 N'])],(n,k)=>[
      r(15,i=>l(36+20*i,88,36+20*i,i%2?105:116,ink,1.4)+(i%2?'':t(36+20*i,138,i/2,ink,14)))+
      l(36,88,316,88,ink)+vector(36,63,n,40,blue)+t(180,29,'图纸标尺 · cm',ink,14)+rail(0,n,0,7,168)+
      foot(n+' × '+(4+k)+' ＝ '+n*(4+k)+' N'),
      '先读比例尺。每厘米代表 '+(4+k)+' N 时，35 N 对应 '+35/(4+k)+' cm。屏幕上的实际尺寸可随窗口变化。']);
  add('physics.suke8-lower-start','start-effect','起跑和落垫，各看到什么？',
    '拖动时间比较两种独立的观察。起跑模型用相同时间间隔记录位置，垫子的变形作放大示意。',
    [R('画面编号',0,4,2),C('观察',['起跑','落垫'])],(n,k)=>[
      (k?p('M45 93H114Q180 '+(93+15*n)+' 246 93H315V147H45Z',mint,jade,2)+person(180,93+7.5*n,blue,1.3):
        horizon(127)+r(n+1,j=>d(44+15*j*j,126,5,blue))+person(44+15*n*n,123,teal,1.6))+
      rail(0,n,0,4,171)+foot(k?'凹陷深度变化 · 形变':'相邻记录距离增大 · 速度改变'),
      k?'从凹痕本身能看出垫子的形状改变。仅看一个画面不能确定速度怎样变。':'相等时间内通过的距离越来越大，能支持速度增大的判断。起跑时地面给脚的向前摩擦力有助于加速。']);
  add('physics.suke8-lower-types','classify-force','按来源辨认三种力',
    '点图切换情境。只画要辨认的那一种力，比较有没有接触、有没有形变或相对滑动。',
    [C('来源',['地球吸引','蹦床回弹','桌面摩擦'])],k=>[
      tap(0,(k+1)%3,b(15,8,330,172,'transparent')+[
        d(180,140,38,teal)+d(180,37,14,gold)+arrow(180,37,180,95,north),
        p('M48 91Q180 169 312 91','none',blue,4)+person(180,130,teal,1.45)+arrow(180,130,180,35,north),
        horizon(126)+book(180,116)+arrow(180,126,92,126,north)+arrow(180,73,254,73,blue)
      ][k])+foot(['地球吸引 · 重力','受压后支持 · 弹力','阻碍相对滑动 · 摩擦力'][k]),
      ['没有接触也可以受到重力。距离和尺寸只作示意。','蹦床发生弹性形变，对人产生向上的支持力。','蓝箭头表示书向右滑动，桌面给书的摩擦力向左。'][k]]);
  add('physics.trace-wall-contacts-in-pause','contact','一张静止图里有几个接触处？',
    '图中人手扶岩角、脚踩岩台。点两处接触标记，再看记录中应当写谁对谁。只判断接触关系，不据姿态推定数值。',
    [C('观察部位',['手','脚'])],k=>[
      b(216,22,68,160,'#98b5b0',7)+b(177,48,64,16,teal,4)+b(112,150,142,22,teal,4)+
      at(136,148,person(0,0,blue,2.5))+l(148,91,181,53,ink,8)+
      tap(0,0,ring(183,54,19,k?paper:orange,4)+t(102,31,'手',ink,15))+
      tap(0,1,ring(135,147,21,k?orange:paper,4)+t(74,162,'脚',ink,15))+
      foot(k?'脚下岩台 → 人的脚':'手扶岩角 → 人的手'),
      '选人作研究对象，接触处的岩石是施力者。照片只能提示接触部位，各处承担多少力还需更多资料。']);

  return bank;
})();
