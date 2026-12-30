const forcesLabs = {};
// A scene explores its card's central idea, independently of question
// selection and grading. All edits, including direct manipulation of a
// drawing, go through the same numeric controls used for saved comparisons.
const forcesScenes = (() => {
  const scenes = {};
  const ink='#193f4c', green='#086956', mint='#a9e3cd', blue='#266a99', sky='#b3daef';
  const amber='#a54c12', honey='#ffd189', grid='#bed6d6';
  const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const text=(x,y,value,fill=ink,size=16)=>
    `<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" font-weight="600" fill="${fill}">${value}</text>`;
  const rect=(x,y,w,h,fill,r=0)=>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`;
  const dot=(x,y,r,fill)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
  const line=(x,y,a,b,color=grid,stroke=1,dash='')=>
    `<path d="M${x} ${y}L${a} ${b}" fill="none" stroke="${color}" stroke-width="${stroke}" stroke-dasharray="${dash}"/>`;
  const grip=(x,y,c=amber)=>dot(x,y,9,'#fff')+dot(x,y,7,c)+dot(x,y,2.5,'#fff');
  const target=(name,x,y,w,h)=>
    `<rect data-move="${name}" x="${x}" y="${y}" width="${w}" height="${h}" fill="transparent"/>`;
  const button=(title,action)=>{
    const b=document.createElement('button');
    b.type='button';
    b.textContent=title;
    b.onclick=action;
    return b;
  };
  function register(titles, heading, guide, height, fields, draw, move, more=[]) {
    const create=()=>{
      const box=document.createElement('section');
      box.className='lab-widget forces-scene';
      box.innerHTML=`<div class="forces-heading"><h3>${heading}</h3></div><p>${guide}</p>
        <svg viewBox="0 0 360 ${height}" role="img" focusable="false"></svg>
        <output aria-live="polite"></output>`;
      const svg=box.querySelector('svg'), output=box.querySelector('output');
      const sliders=fields.map(([name,min,max,value,step=1])=>{
        const label=document.createElement('label');
        label.innerHTML=`<span>${name}</span><input type="range" aria-label="${name}" min="${min}" max="${max}" step="${step}" value="${value}"><b aria-hidden="true"></b>`;
        const input=label.querySelector('input');
        input.oninput=render;
        output.before(label);
        return input;
      });
      const values=()=>sliders.map(el=>el.valueAsNumber);
      const actions=more.map(([label,apply,limit])=>{
        const b=button(label,()=>set(apply(...values())));
        return {b,limit};
      });
      if(actions.length) {
        const row=document.createElement('div');
        row.className='forces-actions';
        row.append(...actions.map(a=>a.b));
        svg.after(row);
      }
      function render() {
        sliders.forEach((input,i)=>{
          const maxFor=fields[i][6];
          if(maxFor)input.max=String(maxFor(...values()));
        });
        const v=values(), [image,reading]=draw(...v);
        svg.innerHTML=image;
        svg.setAttribute('aria-label',heading+'。'+reading);
        output.textContent=reading;
        sliders.forEach((input,i)=>{
          const format=fields[i][5];
          const display=format?format(v[i]):input.value;
          input.nextElementSibling.textContent=display;
          if(format)input.setAttribute('aria-valuetext',display);
        });
        actions.forEach(({b,limit})=>{b.disabled=Boolean(limit?.(...v));});
      }
      function set(next) {
        next.forEach((value,i)=>{
          const maxFor=fields[i][6];
          if(maxFor)sliders[i].max=String(maxFor(...values()));
          if(Number.isFinite(value)) sliders[i].value=String(value);
        });
        render();
      }
      box.querySelector('.forces-heading').append(button('重置',()=>set(fields.map(f=>f[3]))));
      let active=null;
      function update(event) {
        if(active?.id!==event.pointerId)return;
        const pt=new DOMPoint(event.clientX,event.clientY).matrixTransform(svg.getScreenCTM().inverse());
        set(move(active.name,pt.x,pt.y,...values()));
      }
      svg.onpointerdown=e=>{
        if(active||e.button!==0||!e.target.matches('[data-move]'))return;
        active={name:e.target.dataset.move,id:e.pointerId};
        svg.setPointerCapture(e.pointerId);
        update(e);
      };
      svg.onpointermove=e=>{if(active&&!active.name.startsWith('!'))update(e);};
      svg.onlostpointercapture=()=>{active=null;};
      render();
      return box;
    };
    for(const title of titles) {
      if(Object.hasOwn(scenes,title))throw Error('Duplicate experiment '+title);
      scenes[title]=create;
    }
    return create;
  }

  const polygon=(pts,fill,stroke=ink,w=2)=>
    `<polygon points="${pts.join(' ')}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"/>`;
  const tag=(x,y,label,col=green,w=114)=>rect(x-w/2,y-20,w,30,col,7)+text(x,y,label,'white',15);
  const gridAt=(x,y,a,b,u)=>repeat(a+1,j=>line(x+j*u,y,x+j*u,y+b*u))+
    repeat(b+1,j=>line(x,y+j*u,x+a*u,y+j*u));

  const rad=n=>Math.PI*n/180;
  const round=n=>Number(n.toFixed(2));
  const gcd=(n,d)=>d?gcd(d,n%d):Math.abs(n);
  const frac=(n,d)=>d===gcd(n,d)?String(n/d):n/gcd(n,d)+'/'+d/gcd(n,d);
  const arc=(x,y,r,a,b,col,w=2)=>{
    const point=t=>[x+r*Math.cos(rad(t)),y-r*Math.sin(rad(t))];
    return `<path d="M${point(a)}A${r} ${r} 0 ${b-a>180?1:0} 0 ${point(b)}" stroke="${col}" stroke-width="${w}" fill="none"/>`;
  };
  const arrow=(x,y,a,b,c)=>line(x,y,a,b,c,2)+
    `<path d="M0 0L-8 -4V4Z" fill="${c}" transform="translate(${a} ${b}) rotate(${Math.atan2(b-y,a-x)*180/Math.PI})"/>`;


  const lab=(p,s,m,...args)=>register([p,s,m].flatMap((k,i)=>k?k.split('|').map(n=>['物理','科学','数学'][i]+'/'+n):[]),...args);
  const choice=(label,items,v=0)=>[label,0,items.length-1,v,1,n=>items[n]];
  const preset=(title,...values)=>[title,()=>values];
  const oval=(x,y,w,h,fill,c=ink)=>`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="${fill}" stroke="${c}" stroke-width="1.6"/>`;
  const wire=(pts,c=ink,w=2)=>`<polyline points="${pts.join(' ')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"/>`;
  const meter=(x,y,w,f,col=green)=>rect(x,y,w,12,'#d7e6e6',4)+rect(x,y,w*f,12,col,4);
  const knob=(value,min,max,y=210,id='x',col=blue)=>line(30,y,330,y,col,3)+
    repeat(11,i=>dot(30+i*30,y,2.4,col))+grip(30+300*(value-min)/(max-min),y,col)+target(id,9,y-22,342,44);
  const drag=(x,min,max)=>min+(x-30)*(max-min)/300;
  const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
  const circle=(x,y,r,c,w=2)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
  const wave=(x,y,w,a,n,c,phase=0)=>wire(Array.from({length:161},(_,i)=>[x+w*i/160,y-a*Math.sin(n*i*Math.PI/80+phase)]),c,2.5);
  const tiles=(items,v,id,y=132)=>{
    const dx=336/items.length;
    return items.map((s,i)=>rect(14+i*dx,y,dx-4,38,v===i?green:'#d9ebeb',6)+
      text(12+(i+.5)*dx,y+24,s,v===i?'white':ink,14)+target('!'+id+i,13+i*dx,y,dx-2,42)).join('');
  };
  const selected=id=>Number(id.slice(2));
  const states=['固态','液态','气态'];
  const matter=(x,y,k)=>rect(x,y,112,99,k===1?'#d8eff8':'#e7efef',9)+repeat(12,i=>{
    const u=(i%4)*22,v=Math.floor(i/4)*22;
    return k===0?dot(x+22+u,y+31+v,7,blue):k===1?dot(x+19+u+Math.sin(i)*4,y+35+v+Math.cos(i*2)*5,7,green):
      dot(x+15+(i*37%87),y+12+(i*47%82),4.5,amber);
  });
  const transitions=[['','熔化','升华'],['凝固','','汽化'],['凝华','液化','']];
  function phases(p,s,start,finish){
    lab(p,s,'','物态改变，热量怎样传递？',
      '点选第一行设置起点，第二行设置终点。按直接变化判断，中间不经历第三种状态。点数相同，表示同一份物质。位置和间隔为示意。',252,
      [choice('起点',states,start),choice('终点',states,finish)],(a,b)=>{
        const label=transitions[a][b],dir=a===b?'状态未变':a<b?'吸热':'放热';
        const image=text(74,23,'开始 · '+states[a],blue)+text(286,23,'结束 · '+states[b],green)+
          matter(18,35,a)+matter(230,35,b)+arrow(138,84,221,84,ink)+
          text(180,67,label||'同态',ink)+text(180,113,dir,a<b?amber:blue,14)+tiles(states,a,'a',146)+tiles(states,b,'b',197);
        const example=[['','冰变成水','冰直接变成水蒸气'],['水结成冰','','水蒸发成水蒸气'],['水蒸气直接形成霜','水蒸气凝成小水滴','']][a][b];
        return [image,!label?'起点和终点的物态相同，不能单凭这一点判断是否吸热。':
          `${example}，叫作${label}，物质${dir}。反过来的变化叫${transitions[b][a]}。\n水蒸气本身看不见，常见的白雾是许多小水滴。`];
      },id=>id[1]==='a'?[selected(id)]:[null,selected(id)],[['交换起点和终点',(a,b)=>[b,a]]]);
  }
  phases('汽化与液化|水循环中的物态变化','汽化与液化|自然界的水循环',1,2);
  phases('升华与凝华|物态变化与吸放热','露与霜',2,0);

  lab('熔化与凝固','水的凝固与冰的熔化|晶体熔化与温度平台','','冰水共存时温度怎么变？',
    '横拖曲线上的时间点。标准大气压下纯水缓慢吸热或放热，忽略过冷。横轴表示过程进度，斜率和停留时长为示意。',239,
    [['进度（%）',0,100,50,5],choice('过程',['吸热','放热'])],(t,cold)=>{
      const q=cold?100-t:t,deg=q<20?(q-20)/2:q>80?(q-80)/2:0,liquid=clamp((q-20)/60,0,1);
      const X=t=>47+t*2.8,Y=d=>108-d*6;
      const image=rect(X(20),35,168,148,'#d9f0eb',5)+repeat(5,i=>line(47,48+i*30,327,48+i*30,grid)+text(27,53+i*30,10-i*5,ink,13))+
        text(44,22,'温度 ℃',ink,14)+text(222,22,cold?'放热 · 凝固':'吸热 · 熔化',cold?blue:amber,14)+
        wire([[47,Y(cold?10:-10)],[103,108],[271,108],[327,Y(cold?-10:10)]],green,3)+
        line(X(t),37,X(t),181,blue,1.5,'4 4')+grip(X(t),Y(deg))+
        rect(48,192,278,15,sky,4)+rect(48,192,278*liquid,15,green,4)+text(180,228,'液态水约占 '+round(liquid*100)+'%',green,14)+
        target('t',33,28,310,159);
      return [image,`此时约 ${deg} ℃。`+(liquid>0&&liquid<1?'冰和水共存，温度保持 0 ℃。热量的传递改变了物态，温度不一定变化。':
        liquid===1?'全部是液态水。':'全部是冰。')];
    },(_,x)=>[(x-47)/2.8],[preset('熔化中',50,0),preset('凝固中',50,1),preset('结束',100)]);

  lab('物态与形状、体积|微粒模型与物态','固体、液体和气体|气体的压缩','','换一个容器，哪些量不变？',
    '拖动右壁改变密闭容器宽度。物质总量不变，温度保持不变。相同颜色的小点代表同类微粒，位置只用于示意。',231,
    [choice('物态',states,2),['容器宽度（格）',5,10,8]],(k,w)=>{
      const width=28*w,H=600/w;
      const image=text(180,24,states[k]+' · 同一份物质')+rect(34,37,width,142,'#e3edef',3)+
        (k===0?rect(40,79,120,100,sky,4):k===1?rect(34,179-H,width,H,mint):'')+
        repeat(30,i=>{
          const u=i%6,v=Math.floor(i/6);
          return k===0?dot(50+20*u,89+20*v,6.7,blue):k===1?
            dot(34+(u+.5+.2*Math.sin(i))*width/6,179-(v+.5)*H/5,4,green):
            dot(34+(u+.5+.25*Math.sin(i))*width/6,37+(v+.5+.27*Math.cos(i))*28,4,amber);
        })+line(34,37,34,179,ink,3)+line(34,179,34+width,179,ink,3)+line(34+width,37,34+width,179,ink,4)+
        grip(34+width,107)+text(180,212,k===2?'气体充满整个容器':k===1?'液面随容器变宽而降低':'固体的外形保持不变',green,15)+target('w',141,31,205,156);
      return [image,['固体通常有一定的形状和体积，微粒在各自位置附近振动。','液体随容器改变形状，体积近似不变，微粒能相互移动。','气体没有固定形状和体积。缩小空间后，微粒间平均距离减小，气体压强增大。'][k]];
    },(_,x)=>[null,(x-34)/28],states.map((s,k)=>preset(s,k)));

  lab('液体温度计测温|温标与温差|传感器与信号转换','热胀冷缩|气温测量与温差','','液柱顶端对着哪条刻线？',
    '拖动液柱顶端读数。左侧每小格 1 ℃，右侧显示同一温度的华氏数值。示意液体相对玻璃的热胀冷缩，读数时视线与液柱顶端等高。',250,
    [['摄氏温度（℃）',-10,40,18],['上次读数（℃）',-10,40,10]],(d,b)=>{
      const y=171-3.25*d;
      const image=rect(80,23,31,193,'#bed4d9',14)+rect(86,27,19,184,'white',9)+dot(95,220,24,ink)+
        rect(91,y,9,220-y,'#bf4629',3)+dot(95,220,19,'#bf4629')+
        repeat(51,i=>line(i%5?70:59,203.5-3.25*i,79,203.5-3.25*i,ink,1)+(i%5?'':text(39,208-3.25*i,i-10,ink,13)))+
        line(73,y,149,y,amber,2)+grip(136,y)+text(236,38,'当前温度',ink)+
        tag(240,77,d+' ℃',amber)+tag(240,118,round(32+1.8*d)+' ℉',blue)+
        text(240,166,'上次 '+b+' ℃',ink,14)+text(240,202,'相差 '+Math.abs(d-b)+' ℃',green)+target('y',27,27,146,193);
      return [image,`读数为 ${d} ℃，相当于 ${round(1.8*d+32)} ℉。两次温差为 ${Math.abs(d-b)} ℃，对应 ${round(Math.abs(d-b)*1.8)} ℉。\n温度换算要加 32，温差只乘 1.8。`];
    },(_,x,y)=>[(171-y)/3.25],[preset('冰点',0),preset('低于零度',-6),preset('室温示例',24)]);

  lab('读数与刻度|排水法测体积','读数与刻度','','凹液面从哪里读？',
    '拖动蓝点改变不吸水石块的体积。石块完全浸没，无气泡、无溅出。在凹液面最低处平视读数。',239,
    [['石块体积（mL）',5,40,25,5],choice('最小分度',['5 mL','1 mL'])],(v,k)=>{
      const tank=(x,n,rock)=>{
        const y=205-1.85*n;
        return rect(x-33,y,66,205-y,sky)+(rock?polygon([[x-22,198],[x-22,198-2*v],[x,198-2.7*v],[x+22,198-2*v],[x+22,198]],'#76958a'):'')+
          `<path d="M${x-33} ${y-6}Q${x} ${y+6} ${x+33} ${y-6}" fill="none" stroke="${blue}" stroke-width="2"/>`+
          repeat(k?101:21,i=>{const t=i*(k?1:5);return line(x-33,205-1.85*t,x-(t%10?27:20),205-1.85*t,ink,1)+
            (t%20?'':text(x-53,209-1.85*t,t,ink,12));})+
          line(x-33,17,x-33,206,ink,2)+line(x+33,17,x+33,206,ink,2)+rect(x-45,204,90,6,ink,3)+
          line(x-33,y,x+56,y,blue,1.5,'5 3')+(rock?grip(x+45,y,blue):'')+text(x,231,n+' mL',ink,15);
      };
      return [tank(92,50,false)+tank(269,50+v,true)+target('stone',209,17,134,169),
        `每小格 ${k?1:5} mL。石块体积 ＝ ${50+v} − 50 ＝ ${v} mL ＝ ${v} cm³。读两次液面时都要保持视线水平。`];
    },(_,x,y)=>[(205-y)/1.85-50],[preset('小石块',10),preset('大石块',35)]);

  lab('累积测量|单位与数量级|尺度比较与比例模型','长度的比较与累加|观察尺度与局部特征','','一张纸太薄，怎样量？',
    '横拖底部圆点叠放同样的纸张。厚度按示例值计算，图像放大，不计压缩和空隙。',241,
    [['张数',10,100,50,10],['每张（μm）',50,120,80,10]],(n,t)=>{
      const h=n*t/1000;
      const image=rect(26,164-t/100,97,t/100,blue)+repeat(n,i=>rect(194,164-(i+1)*t/100,89,t/100,i%2?green:mint))+
        repeat(13,i=>line(286,164-10*i,296,164-10*i,ink,1.3)+(i%2?'':text(321,169-10*i,i,ink,12)))+
        text(76,88,t+' μm',blue)+text(180,22,'叠厚 '+h+' mm',green)+text(75,185,'1 张',blue)+text(235,185,n+' 张',green)+knob(n,10,100,215);
      return [image,`每张厚 ${h} ÷ ${n} ＝ ${t/1000} mm ＝ ${t} μm。1 mm ＝ 1000 μm。\n同样的读数误差分摊到更多张纸上，对单张厚度估计的影响通常更小。`];
    },(_,x)=>[drag(x,10,100)],[preset('叠 10 张',10),preset('叠 100 张',100)]);


  lab('公平比较|探究问题与可测量的变量|物理观察与模型检验','公平比较|模型、实物与推断','控制变量与对照测量|三角形的稳定性',
    '只增加斜撑，框架改变多少？','右边可开关斜撑。横拖底部滑点改变右侧推力。两框架的杆长和接头相同，横移读数用假设的弹性模型生成。',239,
    [['试验推力（N）',1,6,3],choice('斜撑',['去掉','加上'],1)],(f,k)=>{
      const frame=(x,n,c)=>{
        const d=n*(c?1:5),y=145-Math.sqrt(85**2-d*d);
        return wire([[x,145],[x+d,y],[x+82+d,y],[x+82,145],[x,145]],ink,5)+
          (c?line(x,145,x+82+d,y,green,4):'')+arrow(x+d-13,y-16,x+d+8*n,y-16,amber)+
          text(x+48,22,n+' N',amber)+text(x+48,173,'横移 '+d+' mm',green,14);
      };
      return [frame(28,3,false)+frame(194,f,k)+knob(f,1,6),f!==3?'推力也变了，不能把横移差异归因于斜撑。把推力调回 3 N。':
        k?'只改变了斜撑。相同推力下，带斜撑的框架横移更小。斜撑把四边形分成三角形，限制了变形。':'条件完全相同，这是重复测量。比较斜撑的影响，还要改变斜撑这一项。'];
    },(_,x)=>[drag(x,1,6)],[preset('只加斜撑',3,1),preset('推力不同',5,1),preset('重复',3,0)]);

  lab('测量误差与重复记录','测量误差与重复记录','','多量一次就一定更准吗？',
    '同一物体前三次长度为 9.9、10.0、10.1 cm。上下拖第四个点，再切换“未记录”。模拟标尺偏移会影响全部读数。',235,
    [['第四次（mm）',95,110,101],choice('记录',['未记录','已记录'],1),choice('零点',['正常','偏高 2 mm'])],(v,k,b)=>{
      const values=[99,100,101,...(k?[v]:[])].map(t=>t+2*b),avg=values.reduce((a,b)=>a+b,0)/values.length;
      const Y=t=>180-(t-95)*8;
      const image=repeat(4,i=>line(42,Y(95+5*i),333,Y(95+5*i),grid)+text(23,Y(95+5*i)+4,9.5+i*.5,ink,12))+
        line(42,Y(avg),332,Y(avg),green,2,'5 3')+repeat(4,i=>text(77+73*i,209,'第 '+(i+1)+' 次',ink,13)+
          (values[i]?grip(77+i*73,Y(values[i]),i===3?amber:blue):text(296,87,'缺测',amber)))+
        text(180,21,'平均长度约 '+round(avg/10)+' cm',green)+target('read',249,29,89,158);
      return [image,`共 ${values.length} 次有效记录，平均值约 ${round(avg/10)} cm。`+
        (!k?'缺失不能记成 0。':Math.abs(v-100)>3?'第四次明显偏离，先复核原因，不随意删除。':'重复测量取平均有助于减小随机误差。')+(b?'零点偏高会使各次读数一起偏高，取平均不能消除。':'')];
    },(_,x,y,v,k,b)=>[95+(180-y)/8-2*b,1],[preset('零点偏高',100,1,1),preset('缺测',100,0,0)]);

  lab('托盘天平的调平与称量','质量的比较|同体积比质量','', '天平平衡，物体多重？',
    '空载时先调零。这里天平已经调好，左右等臂。左盘放质量 42 g 的样品，横拖下方游码，右盘可更换砝码。倾角只表示偏向。',235,
    [['砝码（g）',30,50,40,5],['游码（g）',0,5,0]],(m,u)=>{
      const d=Math.sign(m+u-42)*10;
      const pan=(x,y,val,c)=>line(x,y,x-50,y+71,ink)+line(x,y,x+50,y+71,ink)+rect(x-52,y+71,104,7,ink,3)+
        rect(x-27,y+36,54,34,c,4)+text(x,y+59,val,ink,14);
      return [polygon([[180,44],[154,151],[206,151]],mint)+line(67,44-d,293,44+d,blue,5)+
        pan(67,44-d,'样品',honey)+pan(293,44+d,m+' g',sky)+
        text(180,23,d===0?'平衡':d>0?'右侧重':'左侧重',green)+knob(u,0,5,178)+
        repeat(6,i=>text(30+60*i,213,i+' g',ink,14)),
        `砝码与游码合计 ${m+u} g。`+(d===0?'两盘平衡，样品的质量是 42 g。':'两盘还没有平衡。更换砝码或调整游码，不再动调平螺母。')];
    },(_,x)=>[null,drag(x,0,5)],[preset('试 40 g',40,0),preset('对准刻度',40,2)]);

  lab('力的作用与相互作用|合力与分力','力的方向与作用点|反冲与相互作用','','两支箭头能不能合成一个力？',
    '点选两力作用的对象，再横拖蓝点。只研究同一直线上的水平力。右方为正。',231,
    [['力的大小（N）',1,8,4],choice('情形',['相互作用','同一物体'])],(n,k)=>{
      const image=text(180,24,k?'同一木箱受两力':'甲、乙两车互推',ink)+
        (k?rect(129,76,102,63,mint,5):rect(69,76,111,63,mint,5)+rect(180,76,111,63,honey,5))+
        text(k?180:117,124,'甲')+(k?'':text(245,124,'乙'))+
        arrow(k?129:180,89,(k?129:180)-12*n,89,blue)+arrow(k?231:180,89,(k?231:180)+12*(k?4:n),89,amber)+
        text(71,58,n+' N',blue)+text(286,58,(k?4:n)+' N',amber)+line(18,141,342,141,ink,3)+
        text(180,173,k?'水平合力 '+(4-n)+' N':'两个力作用在不同的车上',green)+knob(n,1,8,205);
      return [image,k?`同一物体上的两力反向，合力 ＝ 4 − ${n} ＝ ${4-n} N。${n===4?'这两个力平衡。':n>4?'向左。':'向右。'}`:
        '甲推乙，乙也推甲。这两个力大小相等、方向相反，作用在不同物体上，不能当作同一辆车的平衡力。'];
    },(_,x)=>[drag(x,1,8)],[preset('互推',6,0),preset('平衡',4,1),preset('向左',7,1)]);

  lab('气压与液面|连通器与液面高度','气压与液面|静止液面与水流','','两边液面为什么不一样高？',
    '等截面的 U 形管装同一种静止的水。拖动圆点改变左侧气压。右边与外界相通。水的密度取 1000 kg/m³，g 取 10 N/kg。',228,
    [['左侧相对气压（Pa）',-800,800,400,100]],p=>{
      const a=88+p/20,b=88-p/20;
      const image=wire([[81,30],[81,152],[273,152],[273,30]],ink,54)+wire([[81,29],[81,152],[273,152],[273,29]],'#e6eff0',48)+
        wire([[81,a],[81,152],[273,152],[273,b]],sky,48)+line(57,a,105,a,blue,2)+line(249,b,297,b,blue,2)+
        line(81,a,177,a,blue,1.5,'4 3')+line(178,b,274,b,blue,1.5,'4 3')+
        line(178,a,178,b,amber,2)+text(177,134,Math.abs(p/100)+' cm',amber,14)+text(85,19,p+' Pa',blue)+
        text(271,19,'外界气压',ink,14)+knob(p,-800,800,204);
      return [image,`液面高度差 h ＝ 压强差大小 ÷ (ρg) ＝ ${Math.abs(p/100)} cm。`+(p===0?'两端气压相等，静止时液面相平。':(p>0?'左':'右')+'侧气压更大，把这一侧液面压低。')];
    },(_,x)=>[drag(x,-800,800)],[preset('左侧低压',-500),preset('两端相通',0),preset('左侧高压',500)]);

  lab('流速与静压|体积流量','流速与静压|流动与计时','','窄处的水流怎样变化？',
    '假设水在水平管中稳定流动，不可压缩且忽略损耗。入口面积 20 cm²，流速 1 m/s。横拖滑点调整第二段面积。管宽仅作示意。',231,
    [['第二段面积（cm²）',10,30,16,2]],s=>{
      const v=20/s,dp=500*(1-v*v);
      const image=polygon([[18,65],[131,65],[211,105-2*s],[342,105-2*s],[342,105+2*s],[211,105+2*s],[131,145],[18,145]],sky,blue)+
        arrow(44,105,95,105,green)+arrow(221,105,221+51*v,105,green)+text(76,31,'入口 1 m/s')+text(263,31,'约 '+round(v)+' m/s')+
        text(180,185,'每秒通过 2 L 水',blue)+knob(s,10,30,210);
      return [image,`体积流量相同。第二段流速约 ${round(v)} m/s，静压比入口${dp===0?'不变':(dp<0?'低':'高')+'约 '+round(Math.abs(dp))+' Pa'}。\n这些比较依赖于相同高度和忽略损耗等条件。`];
    },(_,x)=>[drag(x,10,30)],[preset('变窄',10),preset('等宽',20),preset('变宽',30)]);

  lab('重心与悬挂法','','悬挂法定位重心','换个悬点，重心在哪里？',
    '点选薄板边上的悬点。每次静止后沿铅垂线留下标记，再把均匀薄板放回原方向对照。虚线和实线是在同一块板上留下的两次标记。',240,
    [['第二个悬点',1,3,2]],n=>{
      const points=[[72,36],[279,36],[187,36],[302,112]],p=points[n],g=[180,108];
      const mark=([x,y],c,dash='')=>line(x,y,360-x,216-y,c,2.6,dash);
      const image=rect(58,36,244,144,honey,3)+mark(points[0],blue,'6 3')+mark(p,green)+
        dot(72,36,5,blue)+grip(...p,green)+dot(...g,6,ink)+text(180,100,'G')+tiles(['右上附近','中间附近','右侧附近'],n-1,'p',191);
      return [image,'自由悬挂并静止时，重心在悬点的正下方。两条不重合的铅垂标记相交于 G。均匀长方形薄板的重心也在两条对角线的交点。'];
    },id=>[selected(id)+1]);


  lab('平面镜成像','平面镜成像','对称法求折线最短路|反射与图形的绕向',
    '镜子只有这么长，还能看见像吗？','拖动上方物点或下方观察点。虚线表示反射光线的反向延长线。改变镜面长度，检查交点是否落在镜面上。',246,
    [['物点高度（格）',2,10,8],['眼睛高度（格）',1,7,3],['镜长（格）',2,10,6]],(a,b,L)=>{
      const ya=215-18*a,yb=215-18*b,h=(2*a+b)/3,y=215-18*h,top=113-9*L,base=113+9*L,ok=y>=top&&y<=base;
      const image=line(180,13,180,218,grid,2,'4 4')+rect(178,top,7,18*L,ink,2)+
        line(106,ya,254,ya,blue,1.3,'5 3')+line(180,y,254,ya,amber,2,'4 3')+
        (ok?wire([[106,ya],[180,y],[32,yb]],green,2.5):line(32,yb,180,y,amber,2,'5 3'))+
        polygon([[106,ya],[85,ya+10],[106,ya+20]],'#ffd18988',amber,1.5)+
        polygon([[254,ya],[275,ya+10],[254,ya+20]],'#9bdac988',green,1.5)+
        dot(180,y,5,ok?green:amber)+grip(106,ya)+grip(32,yb,blue)+circle(254,ya,7,amber)+
        text(106,ya-14,'物',amber,14)+text(254,ya-14,'虚像',amber,14)+text(32,yb+24,'眼',blue,14)+
        text(233,233,ok?'交点在镜面上':'镜面没有覆盖交点',ok?green:amber,14)+
        target('a',70,12,70,202)+target('b',12,64,56,159);
      return [image,`物和虚像关于镜面所在直线对称，到镜面的距离相等。小三角形按对应顶点连线，镜像后的绕向相反。交点高度约为 ${round(h)} 格。`+
        (ok?'反射光能进入眼睛。镜面上经过该点的折线路程最短，等于眼睛到虚像的直线距离。':'连接眼睛和虚像的直线错过镜面，这个位置看不到该物点的像。')];
    },(id,x,y)=>id==='a'?[(215-y)/18]:[null,(215-y)/18],[preset('短镜',9,6,2),preset('长镜',9,6,10)]);

  lab('直线传播与影子','透光与清晰度','','影子为什么变大？',
    '横拖不透明挡片，改变它到点光源的距离。光在均匀介质中直线传播。光源到屏幕 12 格，挡片高 2 格。',242,
    [['挡片距离（格）',3,11,6]],d=>{
      const X=36+24*d,h=24*12/d;
      const image=rect(321,9,7,212,ink,2)+polygon([[36,115],[324,115-h],[324,115+h]],'#ffe3ae95',amber,1.4)+
        polygon([[X,91],[324,115-h],[324,115+h],[X,139]],'#677e91aa','#617888')+
        line(324,115-h,324,115+h,blue,8)+dot(36,115,12,honey)+dot(36,115,5,amber)+
        rect(X-4,91,8,48,ink,2)+grip(X,115)+text(89,26,'点光源',amber)+
        text(170,226,'影高约 '+round(24/d)+' 格',blue)+target('d',78,58,222,113);
      return [image,`相似三角形的对应边成比例，影高 ＝ 2 × 12 ÷ ${d} ≈ ${round(24/d)} 格。挡片越靠近光源，影子越大。理想点光源模型没有半影。`];
    },(_,x)=>[(x-36)/24],[preset('靠近灯',3),preset('靠近屏',11)]);

  const colours=['黑','红','绿','黄','蓝','品红','青','白'];
  const rgb=v=>'#'+[1,2,4].map(i=>v&i?'ff':'00').join('');
  lab('色光的混合|物体的颜色|光源与反射光','白光与色光|物体颜色与观察条件','','照明变了，物体看起来是什么颜色？',
    '点红、绿、蓝三盏灯切换发光。左图按理想加色合成，右边是不发光的色板，只反射指定成分。',239,
    [choice('红灯',['关','开'],1),choice('绿灯',['关','开'],1),choice('蓝灯',['关','开']),choice('色板',['白','红','绿','蓝','黄'])],(a,b,c,k)=>{
      const mask=a+2*b+4*c,seen=mask&[7,1,2,4,3][k];
      const image=rect(8,8,344,170,'#102c3d',12)+[a,b,c].map((n,i)=>
        dot(50+56*i,42,19,n?rgb(1<<i):'#435969')+circle(50+56*i,42,20,rgb(1<<i),2)+
        line(50+56*i,67,106,96,n?rgb(1<<i):'#435969',2)+target('!'+i,24+56*i,12,50,57)).join('')+
        dot(106,128,30,rgb(mask))+arrow(157,123,216,123,'white')+rect(231,80,92,78,rgb(seen),5)+
        text(278,48,['白','红','绿','蓝','黄'][k]+'色板','white')+text(106,209,'混合 · '+colours[mask],ink)+text(273,209,'看见 · '+colours[seen],green);
      return [image,`光源提供${mask?colours[mask]+'光':'的光为零'}。色板只反射照到它且能够反射的成分，所以呈${colours[seen]}色。白光包含三种基色成分，黑色表示没有可见光到达观察者。`];
    },(id,x,y,...v)=>v.map((n,i)=>i===+id[1]?1-n:n),
    [preset('白光',1,1,1),preset('全关',0,0,0),preset('红光照绿板',1,0,0,2)]);

  const spectral=['紫','蓝','青','绿','黄','橙','红','红端外'];
  lab('白光的色散|红外线与热效应','','','红光外也有能量吗？',
    '拖动测温点。棱镜把白光分开，示例读数用于比较同样吸收面、同样照射时间下的温升。红端外用虚线标记，不是可见色。',235,
    [choice('位置',spectral,6)],i=>{
      const temp=[.4,.6,.8,.8,1,1.3,1.4,1.1][i];
      const image=rect(8,9,344,179,'#133246',10)+polygon([[100,42],[56,148],[156,148]],'#9bdae6','white')+
        line(17,71,79,91,'white',5)+line(79,91,132,105,'white',4)+
        repeat(8,j=>line(132,105,313,167-j*18,['#bd88ff','#599fff','#65dded','#6eed9d','#ffef72','#ffb15d','#ff6359','#e4ecf1'][j],j===7?2:4,j===7?'4 4':''))+
        grip(315,167-i*18)+text(92,173,'玻璃棱镜','white',13)+
        text(180,218,spectral[i]+' · 示例温升 '+temp+' ℃',green)+target('i',236,19,112,165);
      return [image,i===7?'红光外的探头也记录到温升。若遮光对照没有相应升温，支持此处存在不可见的红外辐射。':
        '不同色光通过玻璃棱镜时偏折程度不同。温升还与光源、吸收材料等有关，示例数值不代表固定的能量排序。'];
    },(_,x,y)=>[(167-y)/18],[preset('紫端',0),preset('红端',6),preset('红端外',7)]);

  lab('曲面镜对光的作用','','抛物线的反射性质','平行光碰到曲面镜',
    '拖动镜面下方的滑点调焦距。入射光与主轴平行，使用抛物线截面。实线是反射光，虚线是反向延长线。',244,
    [choice('镜面',['凹面','凸面']),['焦距（格）',3,6,4]],(conv,k)=>{
      const f=18*k,q=conv?1:-1,X=y=>191+q*y*y/(4*f),focus=191+q*f;
      const image=line(13,106,344,106,grid,2,'4 3')+
        wire(Array.from({length:81},(_,j)=>[X(2*j-80),26+2*j]),ink,5)+
        [-60,-30,30,60].map(y=>{
          const x=X(y),d=conv?-1:1;
          return arrow(18,106+y,x,106+y,amber)+
            arrow(x,106+y,x+(focus-x)*d*(conv?.47:1),106+y-y*d*(conv?.47:1),green)+
            (conv?line(x,106+y,focus,106,green,1,'4 3'):'');
        }).join('')+dot(focus,106,5,blue)+text(focus,127,conv?'虚焦点':'焦点',blue,14)+knob(k,3,6,216);
      return [image,conv?'反射光发散，反向延长线交于镜后虚焦点。实际光线没有穿过镜面。':'抛物面镜把与主轴平行的入射光反射到焦点。改变焦距，焦点位置也随之改变。'];
    },(_,x)=>[null,drag(x,3,6)],[preset('凹面',0),preset('凸面',1)]);

  lab('近视与远视的矫正','','','焦点在视网膜前还是后？',
    '远处物体发来的光近似平行。选择眼睛模型，再横拖滑点选择镜片。只示意固定调节状态下等效会聚能力的变化。',237,
    [choice('眼睛',['近视','正常','远视']),choice('镜片',['凹透镜','无镜片','凸透镜'],1)],(e,l)=>{
      const f=267+(e-l)*31;
      const image=oval(202,101,81,76,'#dbeaec')+oval(126,101,12,49,'#b6e3e2')+
        line(267,51,267,151,amber,5)+text(264,180,'视网膜',amber,14)+
        (l===1?'':l===2?oval(78,101,9,53,sky):`<path d="M67 47 Q82 100 67 155H89Q74 100 89 47Z" fill="${sky}" stroke="${ink}"/>`)+
        [-1,1].map(t=>wire([[16,101+31*t],[78,101+31*t],[126,101+t*(31+(1-l)*7)],[f,101]],green,2)).join('')+
        dot(f,101,5,blue)+knob(l,0,2,210);
      return [image,(f===267?'焦点落在视网膜上。':f<267?'焦点在视网膜前，会聚过强。':'若无遮挡，焦点会在视网膜后，会聚不足。')+
        '凹透镜使光先发散，凸透镜使光先会聚。图中镜片为简化模型。'];
    },(_,x)=>[null,drag(x,0,2)],[preset('近视',0,1),preset('远视',2,1),preset('正常',1,1)]);

  lab('显微镜与望远镜','','','物镜和目镜各做了什么？',
    '切换仪器，点选目镜倍率。示意常见复合显微镜和开普勒式折射望远镜的中间实像，距离不按比例绘制。',236,
    [choice('仪器',['显微镜','望远镜']),choice('目镜',['5 倍','10 倍','15 倍'],1)],(k,v)=>{
      const h=k?9:34,m=(v+1)*5;
      const image=line(12,88,344,88,grid,2)+oval(90,88,7,44,sky)+oval(266,88,8,51,sky)+
        arrow(31,88,31,k?50:75,green)+arrow(204,88,204,88+h,amber)+
        text(90,25,'物镜',blue)+text(266,25,'目镜',blue)+text(169,148,'倒立实像',amber,14)+
        text(48,143,k?'远景示意':'样品',green,13)+text(290,122,'观察端',ink,13)+tiles(['5 倍','10 倍','15 倍'],v,'m',173);
      return [image,k?'望远镜物镜把远处景物成倒立、缩小的实像，目镜增大观察视角。不能直接套用显微镜的标称倍率乘法。':
        `显微镜物镜先成放大的倒立实像。物镜取 10 倍，目镜 ${m} 倍，总放大倍数 10 × ${m} ＝ ${10*m}。`];
    },id=>[null,selected(id)],[preset('显微镜',0),preset('望远镜',1)]);


  lab('磁极与磁场','磁极与磁场|磁铁的两极|磁铁的形状与用途','','什么情况下互相吸引？',
    '点磁铁翻转磁极，拖动下方圆点调距离。箭头只表示相互作用的方向，不表示真实力的大小。',229,
    [choice('左磁铁',['N 在左','S 在左']),choice('右磁铁',['N 在左','S 在左']),['间距（格）',1,6,3]],(a,b,d)=>{
      const magnet=(x,n,id)=>[0,1].map(i=>rect(x+44*i,77,44,54,n===i?'#b44931':blue,3)+
        text(x+22+44*i,111,n===i?'N':'S','white',20)).join('')+target('!'+id,x,71,88,68);
      const l=92-10*d,r=180+10*d,sign=a===b?1:-1;
      return [magnet(l,a,0)+magnet(r,b,1)+arrow(l+44,55,l+44+sign*36,55,amber)+
        arrow(r+44,55,r+44-sign*36,55,green)+text(180,165,sign>0?'异名磁极相吸':'同名磁极相斥',ink)+knob(d,1,6,200),
        `相对的是 ${a?'N':'S'} 极与 ${b?'S':'N'} 极。${sign>0?'相吸':'相斥'}时两块磁铁都受力。即使没有接触，磁场也能传递这种作用。`];
    },(id,x,y,a,b)=>id==='!0'?[1-a]:id==='!1'?[null,1-b]:[null,null,drag(x,1,6)],
    [preset('相吸',0,0),preset('相斥',0,1)]);

  lab('电荷与静电|原子结构与摩擦起电','静电与电荷转移','','电子转移后，总电荷怎样变？',
    '把蓝点向右拖，表示部分电子从甲转移到乙。向左拖则相反。图中只记录一小部分正、负电荷。',246,
    [['甲转给乙的电子数',-3,3,2]],n=>{
      const block=(x,v,l)=>rect(x,35,138,117,'#dce8ec',9)+text(x+69,24,l,ink)+
        repeat(6,i=>text(x+16+i*21,59,'＋',amber,15))+
        repeat(6-v,i=>dot(x+16+i%6*21,89+Math.floor(i/6)*34,9,blue)+text(x+16+i%6*21,93+Math.floor(i/6)*34,'−','white',13))+
        text(x+69,177,'净电荷 '+(v>0?'+':'')+v+'e',v>=0?amber:green,14);
      return [block(20,n,'甲')+block(202,-n,'乙')+knob(n,-3,3,216),
        n?`${n>0?'甲':'乙'}失去 ${Math.abs(n)} 个电子而带正电，另一方得到电子而带负电。两者净电荷之和仍为 0。这里移动的是电子。`:'两边正负电荷数量相等，整体都不带电。'];
    },(_,x)=>[drag(x,-3,3)],[preset('乙给甲',-2),preset('不转移',0),preset('甲给乙',2)]);

  lab('导体的电阻|滑动变阻器','','','滑片向右，接入电阻怎样变？',
    '拖动橙色滑片。只计从固定接线端到滑片之间那一段。温度恒定，每格长 1 m，以示例材料电阻率 0.5 Ω·mm²/m 计算。',225,
    [['滑片位置',0,10,6],['截面积（mm²）',1,4,2],choice('固定端',['左','右'])],(p,a,k)=>{
      const len=k?10-p:p,x=40+28*p;
      const image=rect(40,82,280,18+a*5,'#cad8d9',5)+rect(k?x:40,82,len*28,18+a*5,green,4)+
        repeat(71,i=>line(40+4*i,82,40+4*i,100+a*5,'#fff8',1.5))+
        wire([[k?320:40,101],[k?320:40,50],[k?280:80,50]],ink,3)+arrow(x,33,x,82,amber)+grip(x,34)+
        repeat(11,i=>text(40+28*i,143,i,ink,13))+text(180,170,'有效长度 '+len+' m',green)+
        tag(180,207,'电阻 '+round(.5*len/a)+' Ω',blue,169)+target('slide',15,9,332,114);
      return [image,`R ＝ ρL / S ＝ 0.5 × ${len} ÷ ${a} ≈ ${round(.5*len/a)} Ω。连接${k?'右':'左'}端时，滑片向右移动，有效长度${k?'减小':'增大'}。这是单个元件的理想模型。`];
    },(_,x)=>[(x-40)/28],[preset('固定左端',4,2,0),preset('固定右端',4,2,1)]);

  lab('电流方向与电子移动|电势差与电场功','','','电子移动和电流同向吗？',
    '观察金属导体中的自由电子。切换两端的电势，比较电流方向、电子定向移动方向和单位正电荷从左到右时电场所做的功。',244,
    [['左端电势（V）',0,6,5],['右端电势（V）',0,6,1]],(a,b)=>{
      const sign=Math.sign(a-b);
      const image=text(62,24,a+' V',blue)+text(297,24,b+' V',green)+rect(20,71,320,50,sky,12)+
        repeat(10,i=>dot(42+30*i,96,10,blue)+text(42+i*30,101,'−','white',15))+
        (sign?arrow(180-sign*100,51,180+sign*100,51,amber)+arrow(180+sign*100,143,180-sign*100,143,blue):'')+
        text(180,28,'电流',amber)+text(180,170,'电子定向移动',blue,14)+knob(a,0,6,208);
      return [image,(sign?'在金属中，电流从高电势向低电势流，电子定向移动的方向相反。':'两端电势相同，没有电势差驱动的定向电流。')+
        `\n若把 1 C 正电荷从左端移动到右端，电场做功 W ＝ qU ＝ ${a-b} J。`];
    },(_,x)=>[drag(x,0,6)],[preset('正向',5,1),preset('反向',1,5),preset('等势',3,3)]);

  const pole=(x,y,n)=>rect(x,y,49,106,n?blue:'#b74632',5)+text(x+25,y+61,n?'S':'N','white',20);
  const cross=(x,y,into)=>circle(x,y,13,ink,2)+(into?line(x-8,y-8,x+8,y+8,ink,2)+line(x-8,y+8,x+8,y-8,ink,2):dot(x,y,5,ink));
  lab('电动机的转动原理','磁场对电流的作用','','线圈的哪一边向上？',
    '从线圈一端看两条边的截面。点磁极或导线反转方向。圆点表示电流朝向你，叉号表示背向你。比较这一瞬间的受力。',245,
    [choice('左边电流',['向外','向里']),choice('左磁极',['N','S'])],(i,b)=>{
      const s=i===b?1:-1;
      const image=pole(21,47,b)+pole(290,47,1-b)+repeat(3,j=>arrow(b?284:76,61+38*j,b?76:284,61+38*j,'#759cb3'))+
        line(127,99,233,99,ink,4)+dot(180,99,6,ink)+[1,-1].map(q=>{
          const x=180-53*q;
          return dot(x,99,15,'white')+cross(x,99,q===1?i:1-i)+arrow(x,99-17*q*s,x,99-65*q*s,amber);
        }).join('')+text(180,191,s>0?'左上右下 · 顺时针趋势':'左下右上 · 逆时针趋势',green,15)+
        target('!b',12,26,64,140)+target('!i',93,30,168,135)+text(180,222,'橙色箭头表示磁场力',amber,14);
      return [image,'两边电流相反，受力方向也相反，形成转动效果。单独反转磁场或电流，转动趋势改变。同时反转两者，转动趋势不变。'];
    },(id,x,y,i,b)=>id==='!b'?[i,1-b]:[1-i,b],[['反转电流',i=>[1-i]],['反转磁场',(i,b)=>[i,1-b]],['同时反转',(i,b)=>[1-i,1-b]]]);

  lab('电流的磁效应','电流的磁效应','','电流周围的磁场绕向',
    '这是一根直导线的横截面。点选电流方向，拖动小磁针沿圆周移动。只看电流产生的磁场，忽略地磁场。',251,
    [['位置角（°）',0,345,45,15],choice('电流',['向外','向里'])],(a,k)=>{
      const x=180+69*Math.cos(rad(a)),y=105-69*Math.sin(rad(a));
      const dx=(k?1:-1)*Math.sin(rad(a)),dy=(k?1:-1)*Math.cos(rad(a));
      const image=[36,69,91].map(r=>circle(180,105,r,'#92bcbe',1.6)).join('')+cross(180,105,k)+
        arrow(x-24*dx,y-24*dy,x+24*dx,y+24*dy,amber)+grip(x,y,blue)+
        text(49,66,'磁针',ink,14)+text(49,88,'北极方向',amber,14)+
        target('angle',74,8,211,187)+tiles(['电流向外','电流向里'],k,'d',201);
      return [image,`从这个方向看，电流${k?'背向':'朝向'}观察者，磁场沿${k?'顺':'逆'}时针环绕导线。小磁针北极沿所在点的磁场切线方向。`];
    },(id,x,y)=>id==='angle'?[(Math.atan2(105-y,x-180)*180/Math.PI+360)%360]:[null,selected(id)]);

  lab('电磁感应','电磁感应','','线圈中的磁通量改变了吗？',
    '拖动磁铁到线圈附近，再选择它此刻的运动。假设线圈接成闭合回路。表针只示意偏转方向，正负随接线约定。',247,
    [['磁铁位置',1,6,4],choice('运动',['靠近','静止','远离']),choice('朝向',['N 极','S 极'])],(p,m,k)=>{
      const x=14+15*p,dir=(1-m)*(k?-1:1);
      const image=rect(x,69,40,38,k?'#b74632':blue)+rect(x+40,69,40,38,k?blue:'#b74632')+
        text(x+20,94,k?'N':'S','white')+text(x+60,94,k?'S':'N','white')+grip(x+40,55)+
        repeat(6,i=>oval(197+i*5,88,10,45,'none',amber))+
        wire([[196,134],[196,162],[310,162],[310,124]],ink,2)+line(222,43,282,43,ink,2)+line(282,43,282,63,ink,2)+
        circle(293,94,44,ink,3)+text(293,68,'0',ink,13)+line(293,110,293+dir*26,77+Math.abs(dir)*10,amber,3)+dot(293,110,5,ink)+
        text(290,132,'G',green,13)+target('p',10,23,177,135)+tiles(['靠近','静止','远离'],m,'m',189);
      return [image,dir?'磁铁与线圈相对运动使穿过线圈的磁通量变化，产生感应电流。只反转运动方向或只换磁极，电流方向改变。':'磁铁虽然可能很近，但静止时磁通量不变，理想表针回到零。'];
    },(id,x)=>id==='p'?[(x-54)/15]:[null,selected(id)]);

  lab('交变电流的有效值','','','一个周期换向几次？',
    '横拖时间点观察理想正弦电流。图中显示两个周期，虚线标出正、负峰值，中线是零电流。',230,
    [['时间（ms）',0,40,14],['峰值（A）',1,4,2]],(t,a)=>{
      const v=a*Math.sin(Math.PI*t/10),x=29+7.5*t;
      const image=line(29,102,329,102,ink)+[-1,1].map(q=>line(29,102+q*a*16,329,102+q*a*16,blue,1,'4 4')).join('')+
        wave(29,102,300,a*16,2,green)+line(x,31,x,171,amber,1.5)+grip(x,102-v*16)+
        repeat(5,i=>text(29+75*i,186,10*i,ink,13))+text(180,216,'时间（ms）')+
        text(180,19,'此刻 '+round(v)+' A',green)+target('t',12,28,333,154);
      return [image,`周期 20 ms，频率 50 Hz。每周期换向两次。正弦电流有效值 ＝ 峰值 ÷ √2 ≈ ${round(a/Math.SQRT2)} A，按相同电阻的发热效果比较。`];
    },(_,x)=>[drag(x+1,0,40)]);

  lab('电池容量与储能|能源利用与等效比较','','','相同容量，储存的能量一样吗？',
    '拖动能量条改变标称容量，比较两种电压。假设电压恒定、能量全部可用，忽略损耗。',222,
    [['容量（Ah）',1,10,5],['电压（V）',2,12,6],['功率（W）',1,10,4]],(a,u,p)=>{
      const battery=(y,v,c)=>rect(31,y,290,32,'#c9dadd',6)+rect(321,y+10,9,12,ink,2)+
        rect(31,y,290*v*a/120,32,c,5)+text(174,y-9,v+' V · '+a+' Ah · '+v*a+' Wh',ink,14);
      return [battery(38,4,blue)+battery(108,u,green)+text(180,177,'下方用于 '+p+' W 设备',ink,14)+knob(a,1,10,201),
        `能量约等于电压乘安时数。下方储能 ${u*a} Wh，理想工作时间约 ${round(u*a/p)} h。相同容量下还要看电压，不能只比安时数。`];
    },(_,x)=>[drag(x,1,10)]);


  lab('信号的编码与传输|电磁波与信息传播','电磁波与信息传递','','接收端还能还原图案吗？',
    '点选左边格子改变一个像素，深色编码为 1，浅色编码为 0。再模拟传输中一位发生错误。波形只表示载波概念。',242,
    [['图案编码',0,15,9],choice('受影响位置',['无','左上','右上','左下','右下'])],(code,k)=>{
      const receive=code^(k?1<<(4-k):0);
      const panel=(x,v,title)=>text(x+43,29,title,green)+repeat(4,i=>{
        const X=x+45*(i%2),Y=48+45*Math.floor(i/2);
        return rect(X,Y,42,42,(v>>(3-i))&1?green:'#dce9eb',5)+
          (title==='发送'?target('!'+i,X,Y,42,42):k===i+1?circle(X+21,Y+21,17,amber,3):'');
      })+text(x+43,169,v.toString(2).padStart(4,'0'),ink,18);
      return [panel(24,code,'发送')+panel(249,receive,'接收')+wave(125,88,110,21,4,blue)+arrow(128,126,230,126,blue)+
        text(180,214,k?'有 1 位改变':'逐位一致',k?amber:green),
        '按从左到右、从上到下的顺序编码。电磁波可以携带信息，接收端再按同样规则还原。'+(k?'图案中对应位置改变，传到不等于传对。':'两边的编码和图案一致。')];
    },(id,x,y,v)=>[v^(1<<(3-Number(id[1])))],[preset('无误码',9,0),preset('翻转一位',9,2)]);

  lab('噪声控制|双耳听觉与声源定位','','','声源移到哪一边？',
    '横拖声源。两只接收器相距 20 cm，声源在前方 1 m 处沿直线移动。取声速 340 m/s。假设没有反射，图形不按比例。',252,
    [['偏离中央（cm）',-100,100,-50,10],choice('减噪位置',['无','声源','途中','接收端'])],(x,k)=>{
      const u=180+1.4*x,L=Math.hypot(100,x+10),R=Math.hypot(100,x-10);
      const image=line(37,37,323,37,blue,2)+grip(u,37)+[118,242].map((p,i)=>line(u,46,p,153,grid,k===1?1:3)+
        dot(p,153,12,i?green:blue)+text(p,185,i?'右耳':'左耳',ink,14)+(k===3?circle(p,153,18,amber,4):'')).join('')+
        (k===2?rect(66,94,228,13,amber,4):k===1?circle(u,37,16,green,3):'')+
        target('x',14,7,332,65)+tiles(['原场景','声源处','传播中','接收端'],k,'k',202);
      return [image,`原场景中，${x===0?'声音同时到达。':(x<0?'左耳':'右耳')+'先收到声音，约早 '+round(Math.abs(L-R)/34)+' ms。'}\n`+
        ['试选一个减噪位置。','在声源处减弱振动。','在传播途中用屏障减弱声音。','在接收端减弱进入耳朵的声音。'][k]+'图中未模拟降噪后的到达时间。'];
    },(id,x)=>id==='x'?[drag(x,-100,100)]:[null,selected(id)]);

  lab('光年与光的传播时间','天体距离与光行时间','','同一时刻看到的是同一年代吗？',
    '横拖光点，改变光源与观察者的距离。光在真空中传播，忽略天体相对运动。两束光都在此刻到达。',222,
    [['甲距离（光年）',1,12,5],['乙距离（光年）',1,12,9]],(a,b)=>{
      const row=(y,v,c,n)=>line(44,y,320,y,grid,2)+repeat(13,j=>dot(320-23*j,y,3,blue))+
        arrow(320-23*v,y,320,y,c)+grip(320-v*23,y,c)+text(180,y-22,n+' · '+v+' 光年',c,14)+target(n,17,y-22,324,51);
      return [row(60,a,green,'甲')+row(135,b,amber,'乙')+line(320,42,320,155,ink,3)+text(180,200,'光年是距离单位',green),
        `光传播 ${a} 年到达甲图右端，乙图中传播 ${b} 年。`+
        (a===b?'两束光在同一时刻发出。':(a>b?'甲':'乙')+'发出的光比另一束早 '+Math.abs(a-b)+' 年。看到更远的天体，就是在看它更早的状态。')];
    },(id,x)=>id==='甲'?[(320-x)/23]:[null,(320-x)/23]);

  lab('圆周运动|引力与轨道|天体位置与观测时序','太阳系天体与轨道','',
    '沿圆形轨道走了多远？','横拖进度点，观察简化的卫星圆轨道。绿色箭头表示速度方向，橙色箭头指向中心。轨道半径以格表示，图中箭头只表示方向。',252,
    [['转角（°）',0,360,60,15],['轨道半径（格）',3,6,5]],(a,r)=>{
      const c=Math.cos(rad(a)),s=Math.sin(rad(a)),x=122+14*r*c,y=110-14*r*s;
      const image=circle(122,110,r*14,grid)+dot(122,110,23,blue)+oval(117,105,13,7,mint,green)+
        (a===360?circle(122,110,r*14,green):arc(122,110,r*14,0,a,green,3))+
        arrow(x,y,x-30*c,y+30*s,amber)+arrow(x,y,x-34*s,y-34*c,green)+dot(x,y,7,ink)+
        text(280,46,'转过 '+a+'°',green,14)+text(280,84,'弧长约',ink,14)+text(280,112,round(rad(a)*r)+' 格',blue)+
        text(280,156,'中心引力',amber,14)+knob(a,0,360,222);
      return [image,`转过一周的 ${frac(a,360)}，沿轨道路程约 ${round(rad(a)*r)} 格。相同转角时，半径越大，弧长越长。\n圆轨道上速度沿切线方向，中心天体的引力使运动方向不断改变。`];
    },(_,x)=>[drag(x,0,360)],[preset('半周',180),preset('回到起点',360)]);

  const levels=['地月系','太阳系','银河系','宇宙'];
  lab('太阳系与天体层次|热宇宙模型的观测证据','恒星、星系与宇宙','','层层放大，看见什么？',
    '点选下方范围，观察包含关系。图形只画出部分成员，不比较真实大小或距离。',237,
    [choice('观察范围',levels,1)],k=>{
      const names=[['地球','月球'],['太阳','地月系','火星'],['太阳系','其他恒星系统'],['银河系','其他星系']][k];
      const image=rect(12,11,336,157,'#153546',14)+repeat(35,i=>dot(24+(i*73%304),20+(i*89%138),i%3?.9:1.7,'#9cb9c7'))+
        names.map((n,i)=>{
          const x=180+(i-(names.length-1)/2)*101;
          return (k<2?dot(x,78,i?15:28,i?'#91c5e7':k?honey:blue):
            oval(x,78,40,20,'#7ebbbb77',sky)+oval(x,78,24,10,sky,'white'))+text(x,137,n,'white',14);
        }).join('')+tiles(levels,k,'k',184);
      return [image,['月球绕地球运动，地月系是太阳系的一部分。','太阳是恒星，地球和火星是太阳系中的行星。','太阳系属于银河系，银河系还包括许多其他恒星系统。','银河系只是众多星系之一。宇宙年龄是结合观测和模型得到的估计值，不能当作直接计时的精确读数。'][k]];
    },id=>[selected(id)]);

  lab('扩散与分子热运动|分子间的作用力|晶体与非晶体','','','排列、间距和无规则运动',
    '拖动圆点逐步观察简化的微粒图。扩散图用许多微粒的位置变化表示混合，排列图只比较规则性，作用力图只表示趋势。',233,
    [['进度',0,10,6],choice('模型',['扩散','排列','作用力'])],(v,k)=>{
      let image=rect(23,31,314,132,'#e3eeef',8),note;
      if(k===0){
        image+=repeat(84,i=>{
          const x=35+(i%14)*22,y=43+Math.floor(i/14)*21;
          const z=(i*31)%84;
          return dot(x+4*Math.sin(i+v),y+5*Math.cos(i-v),5,(z<8.4*v?i%2:i%14>=7)?amber:blue);
        });
        note='更多不同颜色的微粒混合在一起。即使没有整体流动，微粒的无规则运动也可以引起扩散。这里不是单颗微粒的真实轨迹。';
      }else if(k===1){
        image+=repeat(50,i=>dot(45+(i%10)*30+v*Math.sin(6.8*i),46+25*Math.floor(i/10)+v*.8*Math.cos(2*i),6,green));
        note='晶体内部有长程有序的排列，非晶体缺少这种长程有序。改变图中位置只为对照，不表示实际转变过程。';
      }else{
        const d=20+9*v,s=v<3?-1:v>3?1:0;
        image+=[-1,1].map(q=>dot(180+d*q,92,19,blue)+(s?arrow(180+d*q,124,180+d*q-s*q*(v>7?10:31),124,amber):'')).join('');
        note=v<3?'距离较小时斥力占优势。':v===3?'示意平衡距离，吸引和排斥作用平衡。':'适当拉开后引力占优势，距离很大时作用很弱。';
      }
      return [image+text(180,22,['两种微粒','由整齐到无序','间距由小到大'][k],green,14)+knob(v,0,10,199),note];
    },(_,x)=>[drag(x,0,10)],[preset('扩散',5,0),preset('排列',0,1),preset('作用力',6,2)]);

  lab('热力学第一定律|四冲程内燃机','','','活塞与气体之间的能量传递',
    '拖动滑点查看四个冲程。下方另用密闭气体模型计算内能，约定气体吸热和外界对气体做功为正。',244,
    [['循环位置（°）',0,710,450,10],['净吸热（J）',-40,40,20,10],['外界做功（J）',-40,40,-10,10]],(a,q,w)=>{
      const k=Math.floor(a/180),h=57+40*(1-Math.cos(rad(a)));
      const image=rect(29,33,121,h-33,k===2?honey:sky)+wire([[29,170],[29,33],[150,33],[150,170]],ink,3)+
        rect(34,23,38,10,k===0?mint:ink,3)+rect(108,23,38,10,k===3?mint:ink,3)+
        rect(30,h,119,13,ink,3)+line(90,h+12,90,176,ink,8)+
        text(249,47,['吸气','压缩','做功','排气'][k]+'冲程',green)+text(250,83,a+'°',blue,18)+
        text(250,119,'密闭气体例题',ink,14)+tag(254,154,'ΔU '+(q+w)+' J',amber,139)+knob(a,0,710,210);
      return [image,['进气门开，活塞下行。','两门闭合，活塞上行，气体被压缩。','两门闭合，气体膨胀推动活塞下行。','排气门开，活塞上行。'][k]+
        `曲轴转两周完成四个冲程。\n另例，密闭气体内能变化 ΔU ＝ Q ＋ W ＝ ${q+w} J。这里 W 为外界对气体做的功。`];
    },(_,x)=>[drag(x,0,710)]);

  lab('热值与燃料放热|一次能源与可再生性','能源与用能装置','','同样质量，释放的能量一样吗？',
    '只读给定数据。两种假想燃料的热值分别为每千克 15 MJ 和 25 MJ。横拖圆点改变共同质量。',235,
    [['质量（kg）',1,10,4]],m=>{
      const image=[15,25].map((q,i)=>text(180,32+i*79,(i?'煤样':'生物质样品')+' · '+m*q+' MJ',ink,15)+meter(34,48+i*79,292,m*q/250,i?amber:green)).join('')+
        text(180,175,'每份 '+m+' kg',green,15)+knob(m,1,10,205);
      return [image,`完全燃烧放热量 Q ＝ mq。两份相差 ${10*m} MJ。热值与来源不同。煤属于不可再生一次能源，生物质在可持续补充条件下可再生。`];
    },(_,x)=>[drag(x,1,10)]);

  lab('水资源的数量与比例','','','面积占比和水量占比能混用吗？',
    '用一份虚拟区域资料练习。横拖滑点改变水中淡水的体积占比。两张图分别按地表面积和水的体积计算。',229,
    [['淡水体积占比（%）',1,30,5],['水域面积占比（%）',30,80,60,5]],(v,a)=>{
      const image=[a,v].map((n,j)=>repeat(100,i=>rect(38+168*j+12*(i%10),43+Math.floor(i/10)*12,11,11,i<n?blue:'#dae4ea',1))+
        text(95+168*j,25,j?'全部水量':'地表总面积',ink,14)+text(95+168*j,184,(j?'淡水 ':'水域 ')+n+'%',blue,14)).join('')+knob(v,1,30,207);
      return [image,`地表每 100 个面积单位中水域占 ${a} 个。每 100 个水量单位中淡水占 ${v} 个。分母和单位不同，不能直接相加或相减，也不能把全部淡水算成可直接利用的水。`];
    },(_,x)=>[drag(x,1,30)]);


  lab('安全用电与绝缘保护|家庭电路中的计量与保护','用电环境与绝缘','','电能表、保护装置和外壳，职责相同吗？',
    '点选模型中的部件，辨别各自功能。只是图标分类，未展示实际线路或操作步骤。',229,
    [choice('观察部件',['电能表','保护装置','绝缘外壳'])],k=>{
      const image=rect(19,37,95,95,k===0?mint:grid,8)+rect(28,54,77,32,ink,4)+text(66,75,'0246','white',16)+text(66,114,'kWh',ink,14)+
        polygon([[180,32],[222,47],[213,111],[180,137],[147,111],[138,47]],k===1?honey:grid)+
        wire([[163,82],[177,95],[199,67]],green,5)+
        circle(292,85,34,k===2?green:grid,20)+dot(292,85,19,amber)+
        tiles(['电能表','保护装置','绝缘外壳'],k,'k',166)+repeat(3,i=>target('!k'+i,9+112*i,15,110,133));
      return [image,['电能表记录消耗的电能，千瓦时是能量单位。它不代替保护装置。','保护装置用于在相应异常条件下中断供电。不同装置识别的异常类型不同。','完整绝缘层将可接触表面与导电部分隔开。遇到破损设备，应远离并告知成年人。'][k]];
    },id=>[selected(id)]);

  lab('导体、绝缘体与半导体|半导体开关与集成电路','导体与绝缘体|半导体与超导','','同样的输入，信号能通过吗？',
    '点选材料模型，改变控制信号。只看理想开关的导通或截止，不代表材料在任何条件下都表现相同。',242,
    [choice('模型',['导体','绝缘体','半导体开关'],2),choice('控制信号',['低','高'])],(m,k)=>{
      const pass=m===0||m===2&&k;
      const image=tag(175,31,m===2?'控制信号 '+(k?'高':'低'):'固定状态',blue,150)+
        line(42,93,134,93,green,5)+line(218,93,317,93,pass?green:grid,5)+
        rect(126,63,99,60,pass?mint:honey,7)+text(175,99,pass?'导通':'截止',ink)+dot(317,93,14,pass?green:grid)+
        tiles(['导体','绝缘体','半导体开关'],m,'m',137)+tiles(['控制信号低','控制信号高'],k,'k',189);
      return [image,['导体在通常条件下容易导电。良导体仍可能有电阻，不能等同于超导体。','绝缘体在通常条件下不易导电。','半导体器件能受控制信号影响，在两种状态之间切换。很多微小元件集成在同一芯片上，可节省空间。'][m]];
    },id=>id[1]==='m'?[selected(id)]:[null,selected(id)]);

  lab('电磁继电器','','','什么条件会让指示灯亮？',
    '拖动模拟温度。控制器在 25 ℃ 及以上使电磁铁吸合，指示灯显示状态。可选常开或常闭触点。只表示控制关系。',227,
    [['温度（℃）',15,35,22],choice('触点',['常开','常闭'])],(t,c)=>{
      const active=t>=25,lit=active!==Boolean(c);
      const image=tag(72,47,t+' ℃',blue,93)+arrow(125,40,166,40,ink)+
        rect(170,24,105,31,active?green:grid,4)+text(222,45,active?'吸合':'释放',active?'white':ink,14)+
        rect(102,111,107,33,ink,3)+repeat(8,i=>oval(116+i*11,127,6,23,'none',active?amber:blue))+
        line(94,83,228,active?99:63,green,6)+dot(94,83,8,ink)+dot(299,120,25,lit?honey:grid)+
        text(299,168,lit?'灯亮':'灯灭',green,15)+knob(t,15,35,199);
      return [image,`电磁铁${active?'吸合':'释放'}，${c?'常闭':'常开'}触点${lit?'闭合':'断开'}。低于设定值和高于设定值的输出不同。\n这里指示灯只显示状态。要形成反馈，还需由执行器改变被测温度，再检测变化。`];
    },(_,x)=>[drag(x,15,35)],[preset('略低于阈值',24),preset('达到阈值',25)]);

  lab('材料的减量与再利用|材料的物理性质与用途','','','相同用途下，哪种杯子用料更少？',
    '示例数据中两个同容量杯子都能盛水。甲每只 8 g，只用一次。乙每只 80 g，每只至多用 20 次。只比较制造杯子所用的质量。',239,
    [['使用次数',1,40,15]],n=>{
      const a=8*n,b=80*Math.ceil(n/20);
      const image=[a,b].map((v,i)=>polygon([[24,23+83*i],[68,23+83*i],[62,69+83*i],[30,69+83*i]],i?mint:honey)+
        text(200,38+i*83,(i?'乙 · 可复用':'甲 · 一次性')+'　'+v+' g',ink,14)+meter(92,55+83*i,231,v/320,i?green:amber)).join('')+
        text(180,176,n+' 次 · '+(a===b?'一样多':a<b?'甲用料少':'乙用料少'),ink,15)+knob(n,1,40,210);
      return [image,`甲需要 ${n} 只，乙需要 ${Math.ceil(n/20)} 只。耐用性和防渗漏性能都要满足使用要求。只比较材料质量，不能直接推断清洗、运输和回收的总影响。`];
    },(_,x)=>[drag(x,1,40)],[preset('用 1 次',1),preset('用 10 次',10),preset('用 20 次',20)]);

  lab('核裂变与核聚变','核能与辐射应用','','从概念图辨别变化方向',
    '只比较名称和概念。圆形表示原子核类别，大小与数量不用于计算，不表示具体反应。',219,
    [choice('观察',['裂变','聚变','发电中的能量'])],k=>{
      const pair=x=>dot(x,58,21,blue)+dot(x,108,17,blue);
      return [(k===2?['核能','内能','机械能','电能'].map((v,i)=>tag(48+i*87,88,v,i===3?green:blue,66)+
        (i<3?arrow(83+i*87,82,99+i*87,82,ink):'')).join(''):
        dot(k?271:89,84,39,green)+pair(k?89:271)+arrow(145,84,214,84,ink))+
        tiles(['裂变','聚变','发电中的能量'],k,'k',159),
        ['裂变是较重的原子核分成较轻原子核的过程，可能伴随能量释放。','聚变是较轻原子核结合成较重原子核的过程。太阳能量主要来自核聚变。','常见核电站利用核裂变释放的能量产生热，再经机械能转化为电能。图中省去了能量损耗。'][k]];
    },id=>[selected(id)]);

  // Resource exercises are keyed by their individual readings. The example
  // snippets below are fictional records for practising source boundaries.
  function evidence(id,title,question,facts,answers,key,note){
    const draw=i=>{
      const val=i===0?'先选择证据能支持的结论':i===key+1?'符合这条证据':'还需要别的资料';
      const image=rect(14,13,332,89,'#d7eee8',8)+facts.map((v,j)=>text(180,40+j*23,v,ink,14)).join('')+
        answers.map((v,j)=>rect(14,115+j*41,332,36,i===j+1?green:'#e5edef',6)+
          text(180,139+j*41,(j+1)+'　'+v,i===j+1?'white':ink,14)+target('!'+(j+1),14,115+j*41,332,35)).join('')+
        text(180,261,val,i===key+1?green:amber,14);
      return [image,i?val+'。'+note:'先读示例资料，再点选一条能由它直接支持的结论。'];
    };
    const make=register([],title,question,278,[choice('选择结论',['待选择','第一项','第二项','第三项'])],draw,
      id=>[Number(id.slice(1))]);
    forcesLabs['physics.'+id]={title,model:'sources',run:(root,out)=>{
      const box=make(),result=box.querySelector('output');
      box.querySelector('.forces-heading').remove();
      result.hidden=true;result.style.display='none';
      box.querySelector('input').addEventListener('input',()=>{out.textContent=result.textContent;});
      const sync=()=>{out.textContent=result.textContent;};
      box.querySelector('svg').addEventListener('pointerdown',sync);
      root.append(box);sync();
    }};
  }
  evidence('choose-a-stage-colour-cue-that-preserves-the-required-figure-background-contrast','舞台前景和背景',
    '纸面模型只比较前景与背景的明暗差。',['场景要求　前景亮、背景暗','甲　亮衣服与亮背景','乙　亮衣服与暗背景'],
    ['甲更符合要求','乙更符合要求','两组明暗差相同'],1,'乙的前景亮、背景暗。相同服装在不同照明下也可能呈现不同明暗。');
  evidence('keep-map-coded-ozone-condition-separate-from-surface-radiation-evidence','图例能证明什么？',
    '只根据这份图例判断证据范围。',['深蓝区　臭氧层空洞','图中没有地面测量站读数'],
    ['深蓝标示臭氧层空洞','地面紫外线指数恰为 8','深蓝是当地天空实际颜色'],0,'区域编码用于识别图例类别。地面紫外观测需要另一组记录。');
  evidence('locate-term-first-use','索引指向哪一页？','这是一份自拟的索引样例。',['名词索引 · 首次出现页','光源　32　　光线　34','光的反射　38'],
    ['全书只有第 34 页出现光线','光线首次出现于第 32 页','光线首次出现于第 34 页'],2,'首次出现页不能代表后续出现的全部位置。');
  evidence('motion-sound-light','同一辆车，三种现象','根据记录寻找声音的来源。',['小车向前移动','车铃振动，听到铃声','反光片把光反射到眼睛'],
    ['位置变化','车铃振动','光路改变'],1,'声音来自振动，位置变化描述运动，反光片对应光的反射。');
  evidence('sk8u-optics-tree','按问题查知识树','要找“平行光经过透镜后往哪里走”。',['甲　透镜的会聚和发散','乙　物距和像距','丙　光学仪器'],
    ['先查甲','先查乙','先查丙'],0,'先按光路问题找透镜作用。成像条件和仪器是另两个分支。');
  evidence('sk8u-weather-label','指数和标签属于谁？','判断两个数字分别描述的对象。',['天气预报　紫外线指数','产品说明　标有防护等级'],
    ['标签就是当天预报','两者单位和量程必然相同','前者是天气信息，后者是产品信息'],2,'只凭两个标记不能把产品指标换算成当天天气读数。');
  evidence('suke8-lower-crew','人数与人次','在相同统计截止日期内计数。',['示例　任务一有甲、乙两人','任务二有乙、丙两人'],
    ['4 人，4 人次','3 人，4 人次','3 人，3 人次'],1,'乙参加两次，人数只计一个人，人次计两次。');
  evidence('suke8-lower-survey','桥梁跨度与总长','示例中的三段首尾相接，无其他引桥。',['甲跨 30 m，乙跨 50 m','丙跨 40 m'],
    ['最大跨度 50 m，总长 120 m','最大跨度 120 m','总长等于最大跨度'],0,'最大跨度取单跨最大值，总长要按题设把三段相加。');
  evidence('suke9-lower-research','研究目标和成果','判断材料中已经做到了哪一步。',['任务计划　拟验证卫星传输','进度记录　接收端已完成测试'],
    ['已经验证全部研究目标','尚未开始任何测试','接收端测试已完成'],2,'拟验证的目标要有相应实际记录才能作为完成的成果。');
  evidence('suke9-lower-satellite','卫星图注的证据','只按所给图注判断。',['图注　东方红一号','我国第一颗人造地球卫星'],
    ['所有卫星的传输频率相同','图注能确认卫星身份','图注给出了完整通信链路'],1,'图注介绍身份。判断通信过程还要查发射和接收记录。');
  evidence('suke9-upper-battery-history','区分发明和应用','两条资料各能支持什么？',['资料甲　记录早期电池的制成','资料乙　说明电池后来用于设备供电'],
    ['甲能支持发明史，乙能支持应用史','乙单独证明首次发明时间','两条都只在说明用途'],0,'制成记录和使用记录回答的问题不同，先核对研究对象和时间。');


  // Shared timeline for quantities that can be read at discrete positions.
  function track(m,s,title,guide,field,extra,draw){
    const [name,lo,hi]=field;
    lab('',s,m,title,guide+' 横拖底部圆点改变'+name.split('（')[0]+'。',233,[field,...extra],(...values)=>{
      const [pic,note]=draw(...values);
      return [pic+knob(values[0],lo,hi,205),note];
    },(_,x)=>[drag(x,lo,hi)],[preset('最小值',lo),preset('最大值',hi)]);
  }
  const number=(x,y,n,c=ink)=>text(x,y,String(n),c,14);
  const ring=(x,y,r,a)=>[x+Math.cos(rad(a))*r,y+Math.sin(rad(a))*r];
  const polar=(x,y,r,a)=>[x+Math.sin(rad(a))*r,y-Math.cos(rad(a))*r];

  lab('','天气与活动条件','','今天吹的什么风？',
    '绕圆盘拖动风向标。箭头尖端迎着来风，右侧显示空气流动的方向。风向按风吹来的方向命名。',222,
    [['来向角（°）',0,315,45,45]],a=>{
      const dirs=['北','东北','东','东南','南','西南','西','西北'];
      const image=circle(110,109,68,blue)+repeat(8,i=>{
        const [x,y]=polar(110,109,90,i*45);return text(x,y+5,dirs[i],ink,13);
      })+arrow(...polar(110,109,50,a+180),...polar(110,109,59,a),amber)+grip(...polar(110,109,34,a))+
        text(281,46,'空气流向',ink,14)+arrow(...polar(281,108,37,a),...polar(281,108,37,a+180),green)+
        tag(280,183,dirs[a/45]+'风',blue,106)+target('angle',8,7,204,204);
      return [image,`风从${dirs[a/45]}方吹向${dirs[(a/45+4)%8]}方，因此记录为${dirs[a/45]}风。记录天气还需注明观测地点和时间。`];
    },(_,x,y)=>[Math.round((Math.atan2(x-110,109-y)*180/Math.PI+360)/45)*45%360]);

  track('平均变化率','','雨量增加了多少？',
    '模拟雨量筒没有清空，记录从当天 8 时开始。两次读数相减才是这段时间新增的降水量。',['结束时刻（时）',9,14,12],[],t=>{
      const values=[3,4,4,9,12,12,15],n=t-8,amount=values[n]-3;
      const image=repeat(7,i=>rect(29+44*i,139-7*values[i],33,7*values[i],i===n?green:sky,4)+
        number(45+44*i,130-7*values[i],values[i])+number(45+44*i,159,i+8))+
        text(177,20,'累计读数（mm）',blue,14)+text(180,181,'时刻（时）',ink,14);
      return [image,`${n} 小时新增 ${values[n]} − 3 ＝ ${amount} mm，平均每小时增加约 ${round(amount/n)} mm。一次短时记录描述天气，不能单独代表当地气候。`];
    });

  track('周期现象的观测记录','太阳能装置的受光方向','同一地点的正午影长',
    '假设北纬 40°，一根 1 m 的直杆竖在水平面上。采用一年等分 12 份的简化模型，起点在北半球春分。',['年内步数',0,12,3],[],i=>{
      const h=50+23.44*Math.sin(Math.PI*i/6),length=1/Math.tan(rad(h));
      const image=line(14,145,344,145,ink,3)+line(150,145,150,74,green,5)+
        line(150,145,150+71*length,145,blue,7)+line(150-48*Math.cos(rad(h)),74-48*Math.sin(rad(h)),150+71*length,145,amber,1.8)+
        dot(150-48*Math.cos(rad(h)),74-48*Math.sin(rad(h)),11,honey)+
        text(257,43,'太阳高度约 '+round(h)+'°',ink,13)+text(180,174,'正午影长约 '+round(length)+' m',green,15);
      return [image,(i===9?'冬至附近影子最长。':i===3?'夏至附近影子最短。':'同地正午太阳越高，影子越短。')+
        '太阳高度有年周期。若要使平板正对来光，平板法线应指向太阳。'];
    });

  track('经纬度定位','','经线和纬线怎样交会？',
    '经纬网是局部平面示意。向东为正经度，向北为正纬度。参考点 B 位于东经 30°、北纬 20°。',['经度（°）',-60,60,-30,10],[['纬度（°）',-40,40,20,10]],(a,b)=>{
      const X=180+a*2.3,Y=80-b*1.55;
      const coords=(v,u,w)=>v===0?'0°':(v>0?u:w)+Math.abs(v)+'°';
      return [repeat(13,i=>line(42+23*i,18,42+23*i,142,grid))+repeat(9,i=>line(42,18+15.5*i,318,18+15.5*i,grid))+line(180,12,180,149,ink,2)+line(35,80,324,80,ink,2)+
        line(X,14,X,147,green,2)+line(36,Y,324,Y,blue,2)+circle(249,49,8,amber,3)+dot(X,Y,5,ink)+
        text(180,178,coords(a,'东经','西经')+'　'+coords(b,'北纬','南纬'),green),
        (a===30?'与 B 同经线。':'与 B 经度不同。')+(b===20?'与 B 同纬线。':'与 B 纬度不同。')+'经纬度都相同才是同一个位置。'];
    });

  track('时差与跨日换算','','同一时刻，日期也一样吗？',
    '只考虑固定时差，城市 A 取零时区。图中时钟按 24 小时一圈，向东为正时差。',['A 城时刻（时）',0,23,20],[['B 城时差（时）',-12,12,8]],(t,k)=>{
      const raw=t+k,b=(raw+24)%24;
      return [[t,b].map((v,i)=>{
        const x=91+178*i;
        return circle(x,84,58,grid,5)+repeat(24,j=>dot(...polar(x,84,58,15*j),j%6?2:4,green))+
          arrow(x,84,...polar(x,84,48,15*v),i?amber:blue)+text(x,170,(i?'B 城 ':'A 城 ')+v+' 时',green,15);
      }).join(''),`B 城时刻 ＝ ${t} ＋（${k}）＝ ${raw}。换成 24 小时钟，B 城是${raw<0?'前一天':raw>=24?'后一天':'同一天'} ${b} 时。地球自转让不同经度地区的昼夜交替时刻不同。`];
    });

  track('平移坐标原点','','只移动原点，地点变了吗？',
    '蓝点位置固定。橙点是新原点，两条轴保持方向和单位不变。绿色虚线标出相对位移。',['原点横坐标',-4,4,1],[['原点纵坐标',-2,2,-1]],(x,y)=>{
      const u=180+21*x,v=86-21*y;
      return [gridAt(54,23,12,6,21)+arrow(44,v,324,v,ink)+arrow(u,155,u,12,ink)+
        line(u,44,243,44,green,2,'4 3')+line(243,44,243,v,green,2,'4 3')+
        grip(u,v)+dot(243,44,5,blue)+text(180,176,'新坐标（'+(3-x)+'，'+(2-y)+'）',green),
        `原坐标（3，2）。减去新原点（${x}，${y}），得到（${3-x}，${2-y}）。地点没有发生移动。`];
    });

  track('方格路线的最短长度','','走几格才能到终点？',
    '每次只沿网格向左、右、上、下移动一格。绿色线给出一条最短路线，虚线是两点的直线距离。',['横向格数',1,10,6],[['纵向格数',1,5,4]],(a,b)=>{
      const x=54+25*a,y=141-25*b;
      return [gridAt(54,16,10,5,25)+wire([[54,141],[x,141],[x,y]],green,4)+line(54,141,x,y,blue,2,'5 4')+
        dot(54,141,6,ink)+grip(x,y)+text(180,173,'最少 '+(a+b)+' 步',green),
        `至少横走 ${a} 格，竖走 ${b} 格，合计 ${a+b} 步。两点直线距离约 ${round(Math.hypot(a,b))} 格，不能沿虚线斜穿格子。`];
    });

  track('点到线段的最短距离','','垂足在线段外怎么办？',
    '可到达的范围只有 AB 这一段。拖动观察点的横坐标，比较垂足和最近点。',['横坐标',-3,9,8],[],x=>{
      const a=118+22*x,c=118+22*clamp(x,0,6);
      return [line(36,131,329,131,grid,2,'4 4')+line(118,131,250,131,blue,5)+
        text(118,158,'A')+text(250,158,'B')+line(a,43,a,131,ink,1.6,'4 3')+line(a,43,c,131,green,3)+
        dot(a,43,6,ink)+dot(c,131,7,amber)+text(180,22,'最短距离约 '+round(Math.hypot(4,(a-c)/22)),ink,14),
        x<0?'垂足在 A 左侧，最近点只能取 A。':x>6?'垂足在 B 右侧，最近点只能取 B。':'垂足在线段上，垂线段给出最短距离。'];
    });

  track('固定线段的最大视角','','走到哪一点视角最大？',
    '墙上标记 A、B 离地分别为 2 和 8 格。沿地面观察，限制到墙的最小距离。',['观察距离（格）',1,10,4,1,null],[['最小距离',1,7,2]],(d,min)=>{
      const angle=x=>(Math.atan2(8,x)-Math.atan2(2,x))*180/Math.PI,best=Math.max(4,min);
      const u=95+16*d;
      return [line(95,17,95,161,ink,3)+line(95,149,325,149,ink,2)+line(95,149,95+16*min,149,amber,5)+
        polygon([[95,21],[95,117],[u,149]],'#a9e3cd77',blue)+dot(u,149,6,d<min?amber:green)+
        text(78,26,'B')+text(78,121,'A')+text(225,37,'视角约 '+round(angle(d))+'°',green)+
        text(180,177,d<min?'观察点在限制范围内':'位置允许',d<min?amber:green),
        `视角为两个仰角之差。自由移动时在 √(2 × 8) ＝ 4 格处达到最大，之后逐渐减小。允许区间是 ${min} 到 10 格，最佳距离为 ${best} 格。`];
    });

  track('切线长定理','','一个外点引出的两条切线',
    '圆的半径 3 格，橙点在圆外。观察圆心到外点的距离改变时，两条切线段怎样变化。',['外点到圆心（格）',4,10,6],[],d=>{
      const x=89+23*d,u=89+23*9/d,v=69*Math.sqrt(1-9/(d*d));
      return [circle(89,90,69,green)+[-1,1].map(s=>line(89,90,u,90+s*v,green,1.5)+line(x,90,u,90+s*v,blue,2.2)+
        dot(u,90+s*v,4,ink)).join('')+line(89,90,x,90,ink,1.5,'4 4')+grip(x,90)+text(180,177,'两段各约 '+round(Math.sqrt(d*d-9))+' 格',green),
        '半径垂直于切线。两个直角三角形的斜边相同、半径相等，所以两个切线段等长。'];
    });


  track('乘数和除数变化的影响|商与被除数的比较','','扩大相同倍数，积与商怎样变？',
    '两个正数分别从 2 和 0.5 开始，同时乘同一个倍数。两行方块对照被除数与除数。',['倍数',1,6,3],[],k=>{
      const a=2*k,b=k/2;
      return [text(180,26,a+' × '+b+' ＝ '+a*b,green)+text(180,58,a+' ÷ '+b+' ＝ 4',ink)+
        meter(35,87,285,a/12,green)+meter(35,117,285,b/12,amber)+text(180,162,'商 4 '+(b<1?'大于':b===1?'等于':'小于')+'被除数 '+a,blue,15),
        `积变为原来的 ${k*k} 倍，商不变。除数 ${b} ${b<1?'小于':b===1?'等于':'大于'} 1，所以商${b<1?'大于':b===1?'等于':'小于'}被除数。`];
    });

  track('作差比较大小|除去含未知数的因式','','自己的两倍一定更大吗？',
    '比较 x 与 2x。上排是 x，下排是 2x，使用同一把数轴尺。',['输入 x',-5,5,-2],[],x=>{
      const at=v=>180+14*v;
      return [line(180,22,180,125,ink,1,'4 4')+[x,2*x].map((v,i)=>line(28,58+53*i,332,58+53*i,ink)+
        grip(at(v),58+53*i,i?amber:green)+text(at(v),41+i*53,v,i?amber:green,14)).join('')+
        text(180,163,'2x − x ＝ '+x,ink),`差为 ${x}，所以 2x ${x<0?'＜':x===0?'＝':'＞'} x。\n解 2x ＝ x 时，x ＝ 0 正好是解。如果直接除以 x，就会漏掉它。`];
    });

  track('自然数没有最大数','','写出一个更大的数',
    '左边显示候选数，右边给它加一。滑杆有限，试着说明为什么数学中的数可以一直写下去。',['候选数',0,100,23],[],n=>[
      tag(76,88,n,green,100)+arrow(131,83,224,83,amber)+text(179,64,'加 1',amber)+tag(282,88,n+1,blue,100)+
      text(180,150,n+' ＋ 1 ＝ '+(n+1),ink),`比 ${n} 大 1 的 ${n+1} 仍是自然数。无论提出哪个自然数都能这样加一，所以自然数没有最大数。`]);

  track('多项式乘法与指定项系数|整体代入','','乘积中这一项从哪里来？',
    '展开 (x ＋ 2)(x ＋ 3)。按次数点亮对应乘积。再将 x² ＋ 5x 当成整体代入。',['目标次数',0,2,1],[['整体值',0,15,6]],(n,k)=>{
      const image=['x²','3x','2x','6'].map((v,i)=>{
        const x=88+i%2*106,y=45+Math.floor(i/2)*47;
        return rect(x,y,103,44,[2,1,1,0][i]===n?mint:'#e3ebec',4)+text(x+51,y+27,v);
      }).join('')+text(139,29,'x')+text(245,29,'3')+text(65,75,'x')+text(65,121,'2')+text(184,167,'x² ＋ 5x ＋ 6',green);
      return [image,`${n} 次项的系数为 ${[6,5,1][n]}。只合并次数相同的乘积。若已知 x² ＋ 5x ＝ ${k}，则原式为 ${k+6}，不需要先求 x。`];
    });

  track('数列求和','','相邻分数怎样抵消？',
    '把每一项 1/[k(k＋1)] 拆成 1/k − 1/(k＋1)。同色的相反数相加得 0。',['项数',1,5,3],[],n=>{
      const image=repeat(n,i=>{
        const x=48+65*i;
        return text(x,45,i?'1/'+(i+1):'1',i?blue:green,15)+text(x,95,'−1/'+(i+2),i===n-1?green:blue,15)+
          (i<n-1?line(x+16,81,x+55,55,blue,1.8):'');
      })+text(180,150,'1 − 1/'+(n+1)+' ＝ '+frac(n,n+1),green);
      return [image,`第 ${n} 项是 1/${n*(n+1)}。依次相消，前 ${n} 项的和只剩首项拆出的 1 和最后的 −1/${n+1}。`];
    });

  track('有理数的分类','','约分后是什么数？',
    '把分数化到最简形式，再按正、负、零和整数、非整数分类。',['分子',-8,8,-4],[['分母',1,8,2]],(a,b)=>{
      const v=a/b;
      return [text(180,46,a+'/'+b+' ＝ '+frac(a,b),ink,20)+line(28,99,332,99,ink,2)+
        repeat(9,i=>number(36+36*i,130,i*2-8))+grip(180+v*18,99)+text(180,169,v===0?'零':v<0?'负数':'正数',green),
        (a%b===0?'这个有理数能化成整数。':'这个有理数不是整数，最简分母大于 1。')+(v===0?'0 既不是正数，也不是负数。':'')];
    });

  track('平局重赛的胜率','','平局重来后谁占优势？',
    '每轮独立，十个等可能结果中甲胜 3 个，其余为平局或乙胜。平局后按同一规则再赛。',['平局结果数',0,6,4],[],n=>[
      repeat(10,i=>rect(26+i*31,55,28,47,i<3?green:i<10-n?amber:grid,4))+
      text(180,30,'甲胜 3 · 乙胜 '+(7-n)+' · 平局 '+n,ink,15)+text(180,149,'甲最终胜率 '+frac(3,10-n),green,19),
      `单轮甲胜率始终为 3/10。重来时概率不变，决出胜负的结果共有 ${10-n} 个，甲在其中占 ${frac(3,10-n)}。`]);

  track('标记重捕估计总数','','彩球口袋中共有多少颗？',
    '先把 20 颗球做标记。放回后充分混匀，抽出 10 颗，蓝色表示抽到的有标记球。这里只研究数学模型。',['有标记颗数',0,10,2],[],n=>[
      repeat(10,i=>dot(52+64*(i%5),51+55*Math.floor(i/5),19,i<n?blue:grid))+
      text(180,160,n?'估计共 '+round(200/n)+' 颗':'缺少可用比例',green),
      n?`假定样本有标记的比例接近总体比例。估计总数 ＝ 20 × 10 ÷ ${n} ≈ ${round(200/n)}，结果会有抽样误差。`:'没有抽到标记球，不能用 0 作分母，不能据此估计总数。']);

  track('混合中的质量与浓度','','浓度能直接取平均吗？',
    '甲、乙两份同种溶液质量分数分别为 10% 和 30%。假定混合后没有损失，也不析出。',['甲质量（g）',10,100,30,10],[['乙质量（g）',10,100,60,10]],(a,b)=>{
      const solute=.1*a+.3*b;
      return [[a,b,a+b].map((n,i)=>{
        const x=33+i*106,h=n*.54,q=[a*.1,b*.3,solute][i];
        return rect(x,146-h,76,h,sky)+rect(x,146-q*.54,76,q*.54,green)+
          text(x+38,27,n+' g',ink,14)+text(x+38,171,['甲','乙','混合后'][i],blue,14);
      }).join(''),`绿色条表示溶质质量。混合后总质量 ${a+b} g，溶质质量 ${round(solute)} g，质量分数约 ${round(100*solute/(a+b))}%。相同质量的两份才可直接平均这两个百分数。`];
    });

  track('连续变化与平均增长率','','每次下降，基准量一样吗？',
    '初始值为 100，先下降 20%，再按第二次下降率变化。比较实际记录和两次等率变化的结果。',['第二次下降率（%）',0,60,30,5],[],r=>{
      const end=80*(1-r/100),v=Math.sqrt(end/100);
      return [[100,80,end].map((n,i)=>rect(30+105*i,154-n,35,n,green)+rect(67+105*i,154-100*v**i,35,100*v**i,honey)+
        number(47+105*i,146-n,round(n))).join('')+text(180,176,'绿色为实际量，橙色为等率模型',ink,14),
        `第二次以 80 为基准。平均每次减少 ${round((100-end)/2)}。等效每次下降率为 1 − √(${round(end)}/100)，约 ${round(100*(1-v))}%。`];
    });

  track('并行任务与总用时','','等待时还能做什么？',
    '机器自动运行 8 分钟，手工整理可以同时开始。两项都完成后还要 2 分钟合并记录。图中每格宽表示 1 分钟。',['整理分钟数',1,12,6],[],n=>{
      const b=Math.max(8,n);
      return [gridAt(40,21,14,6,20)+rect(40,26,160,30,sky)+rect(40,66,20*n,30,mint)+rect(40+20*b,106,40,30,honey)+
        text(120,47,'自动运行 8 分',ink,14)+text(180,169,'并行后共 '+(b+2)+' 分钟',green),
        `前两项的完成时刻取较大值 ${b} 分钟，不能重叠的最后一步再加 2 分钟。与依次完成相比节省 ${Math.min(8,n)} 分钟。`];
    });

  track('顺流、逆流与静水速度','','顺水和逆水，速度怎样变？',
    '假设船在静水中速度恒为每小时 8 千米，水流均匀，水速小于静水速度。',['水速（km/h）',0,7,3],[],n=>[
      text(180,33,'顺流 '+(8+n)+' km/h',green)+arrow(33,57,33+19*(8+n),57,green)+
      text(180,114,'逆流 '+(8-n)+' km/h',amber)+arrow(327,140,327-19*(8-n),140,amber),
      `顺流速度 8 ＋ ${n} ＝ ${8+n} km/h，逆流速度 8 − ${n} ＝ ${8-n} km/h。两种速度的和除以 2 得静水速度。`]);

  track('弦的振型与频率比','','弦长减半，频率怎样变？',
    '两条均匀弦张力和线密度相同，比较两端固定时的基频。曲线表示某一时刻的形状，振幅放大显示。',['第二根长度（cm）',20,80,40,5],[],n=>[
      [80,n].map((v,i)=>line(32,75+76*i,32+v*3.6,75+76*i,grid,2)+wave(32,75+76*i,3.6*v,34,.5,i?green:blue)+
        dot(32,75+i*76,4,ink)+dot(32+v*3.6,75+i*76,4,ink)+number(180,28+76*i,v+' cm')).join(''),
      `基频和弦长成反比。第二根与第一根的基频之比为 80∶${n} ＝ ${80/gcd(80,n)}∶${n/gcd(80,n)}。每根弦的基振型各有一个波腹。`]);


  track('圆周等分点的循环步数|有限状态下的循环','','固定步长，几步能回到起点？',
    '圆周均分 12 份。从正上方的 0 号点开始，每步顺时针前进相同格数。在回到起点之前，每个状态按唯一规则转移。',['每步格数',1,11,4],[['已走步数',0,12,3]],(d,n)=>{
      const at=i=>polar(119,90,64,i*d*30),period=12/gcd(12,d);
      const image=circle(119,90,64,grid)+repeat(12,i=>dot(...polar(119,90,64,i*30),4,blue)+
        number(polar(119,90,80,i*30)[0],polar(119,90,80,i*30)[1]+5,i))+
        (n?wire(Array.from({length:n+1},(_,j)=>at(j)),green,2):'')+grip(...at(n))+
        text(281,49,'第 '+n+' 步',ink)+text(281,91,'落在 '+n*d%12+' 号',blue)+text(281,133,'周期 '+period,green);
      return [image,`首次回到起点需走 ${period} 步，此时共前进 ${period*d} 格，恰为 12 的倍数。由于规则固定，后面的访问顺序会重复。`];
    });

  track('均匀薄板的组合重心','','切掉一角，重心移向哪里？',
    '把一块 10 × 6 的均匀薄板右上角切掉一块高为 3 的长方形。左下角作原点，单位为格。空心圈是原重心。',['切除宽度',0,8,4],[],w=>{
      const area=60-3*w,x=(300-3*w*(10-w/2))/area,y=(180-3*w*4.5)/area;
      return [rect(28,27,230,138,mint)+rect(258-23*w,27,23*w,69,'#fbf8ef')+gridAt(28,27,10,6,23)+
        circle(143,96,6,ink)+grip(28+23*x,165-23*y)+
        text(305,60,'余面积',blue,14)+text(305,88,area,ink)+text(305,129,'G',amber),
        `把切下的部分补回，以面积作为权重。剩余部分的重心约为（${round(x)}，${round(y)}）。\n原面积乘原重心坐标，减去切下部分的面积乘其中心坐标，再除以剩余面积。`];
    });

  track('平行四边形的第四个顶点','','给三个点，可以得到几种第四点？',
    '已知 A(0,0)、B(3,0)、C(1,2)。轮流把三点作为两条邻边的共同顶点。',['共同顶点编号',1,3,1],[],k=>{
      const pts=[[0,0],[3,0],[1,2]],a=pts[k-1],b=pts[k%3],c=pts[(k+1)%3],d=a.map((v,i)=>b[i]+c[i]-v);
      const xy=([x,y])=>[145+32*x,88-32*y];
      return [gridAt(49,24,8,4,32)+polygon([a,b,d,c].map(xy),'#98dbc57a',green)+
        pts.map((p,i)=>dot(...xy(p),5,k-1===i?amber:ink)+text(xy(p)[0]-10,xy(p)[1]-7,'ABC'[i],ink,13)).join('')+
        grip(...xy(d))+text(180,179,'D（'+d.join('，')+'）',green),
        `选 ${'ABC'[k-1]} 为共同顶点。另两个已知点是对角线两端，坐标相加再减去共同顶点的坐标，即得 D。三种选择都满足对角线互相平分。`];
    });

  track('平面图形旋转成体','','把长方形绕边旋转一周',
    '左边的虚线是旋转轴。右边画出扫过的圆柱，椭圆表示斜看的圆面。',['边长（cm）',2,6,5],[choice('旋转轴',['沿竖边','沿横边'])],(a,k)=>{
      const r=k?4:a,h=k?a:4,x=40,y=147-18*h;
      return [rect(x,y,18*r,18*h,mint)+line(x,19,x,161,ink,2,'4 3')+
        text(97,177,'轴长 '+h+' cm',green,14)+
        oval(263,149,13*r,3*r,sky)+rect(263-13*r,149-18*h,26*r,18*h,sky)+
        oval(263,149-18*h,13*r,3*r,mint)+line(263,149-18*h,263+13*r,149-18*h,amber,2)+
        text(263,24,'半径 '+r+' cm',blue,14),
        `与旋转轴垂直的边扫出半径为 ${r} cm 的圆。圆柱高 ${h} cm，直径 ${2*r} cm，体积 ${r*r*h}π cm³。两图缩放比例不同。`];
    });

  track('相邻两项求下一项','','下一块正方形的边长',
    '以 1、1 起步，后一个数等于前两个数之和。用正方形的边长表示所选项的大小。',['项数',3,8,6],[],k=>{
      const a=[1,1,2,3,5,8,13,21],x=a[k-3],y=a[k-2],z=x+y;
      return [[x,y,z].map((v,i)=>rect(26+i*112,143-v*4.8,v*4.8,v*4.8,[sky,mint,honey][i])+
        number(50+109*i,169,'第 '+(k-2+i)+' 项')).join('')+
        text(180,25,x+' ＋ '+y+' ＝ '+z,green),
        `第 ${k} 项是 ${z}。反向检验，${z} − ${y} ＝ ${x}。只有相邻两项确实遵守给定规律，才可以这样推算。`];
    });

  track('等距取样与二次差分','','等间距的差再做一次差',
    '观察 y ＝ ax² 在 0、1、2、3、4 五个位置的取值。第二行是相邻值之差，第三行再对相邻差作差。',['系数 a',-4,4,2],[],a=>{
      const row=(n,y,f,c)=>repeat(n,i=>tag(180+(i-(n-1)/2)*63,y,f(i),c,54));
      return [row(5,34,i=>a*i*i,blue)+row(4,88,i=>a*(2*i+1),green)+row(3,142,i=>2*a,amber),
        `二阶差分恒为 ${2*a}，这里步长是 1，所以它等于 2a。`+(a?'保持采样间距相同是比较的前提。':'这时二次项消失，不能称为二次函数。')];
    });

  track('茎叶图','','同一茎上的数字怎样读？',
    '把两位数的十位当作茎，个位当作叶。拖动圆点增加一条成绩，叶按从小到大排列。',['新增成绩',60,99,85],[],n=>{
      const scores=[63,68,72,72,75,83,85,88,91,n].sort((a,b)=>a-b);
      return [line(110,18,110,149,ink,2)+repeat(4,j=>{
        const v=scores.filter(x=>Math.floor(x/10)===6+j);
        return text(76,37+33*j,6+j,blue)+v.map((x,i)=>text(145+34*i,37+33*j,x%10,x===n?amber:green)).join('');
      })+text(180,174,'每片叶对应一条记录',ink,15),
      `新增成绩 ${n}，茎是 ${Math.floor(n/10)}，叶是 ${n%10}。重复出现的分数要保留所有叶。共 ${scores.length} 条记录。`];
    });

  track('立体表面的最短路线','','盒子的对角之间，沿表面怎样走？',
    '长方体棱长为 3、4、6。沿相邻两个面从一个顶点走到相对顶点，把它们展开后连直线。',['展开方案',1,3,1],[],k=>{
      const [a,b,c]=[[3,4,6],[3,6,4],[4,6,3]][k-1],w=(a+b)*23,h=c*23;
      return [rect(51,16,23*a,h,mint)+rect(51+23*a,16,b*23,h,sky)+line(51,16,51+w,16+h,amber,3)+
        line(51+23*a,16,51+23*a,16+h,ink,1.5,'4 3')+text(180,178,'展开后 '+(a+b)+' × '+c,ink),
        `此方案长度为 √(${(a+b)**2+c*c}) ≈ ${round(Math.hypot(a+b,c))}。比较三种展开后，最短为 √85。穿过盒内的空间对角线不符合要求。`];
    });




  track('等宽曲线与圆','','上下平行线的距离一样，轴心也一样稳吗？',
    '左边是圆，右边是由三段等半径圆弧组成的等宽曲线。两者都贴住上下边界。橙点是各自的几何中心。',['转角（°）',0,120,40,5],[],a=>{
      const r=108/Math.sqrt(3),pts=[];
      for(let j=0;j<3;j++){
        const t=rad(a+120*j),x=r*Math.sin(t),y=-r*Math.cos(t);
        for(let v=60;v<=120;v+=2)pts.push(ring(x,y,108,v+a+120*j));
      }
      const center=36-Math.min(...pts.map(p=>p[1]));
      const image=line(13,36,347,36,ink,2)+line(13,144,347,144,ink,2)+circle(90,90,54,blue,3)+
        polygon(pts.map(([x,y])=>[264+x,center+y]),mint,green)+dot(264,center,5,amber)+dot(90,90,5,amber)+
        line(90,90,...ring(90,90,54,a),blue,2)+line(90,90,264,90,ink,1,'4 3')+
        text(90,173,'圆心高度不变',blue,14)+text(265,173,'中心高度 '+round(144-center),green,14);
      return [image,'两形状的宽都是 108 个图示单位。等宽只保证两条平行支撑线的间距相同，不保证中心离地高度不变。圆可以绕固定高度的中心轴平稳滚动。'];
    });

  track('莫比乌斯带的面与边界','','沿着一条边，需要走几圈？',
    '普通纸环和扭转半圈再接合的纸带，用不同的边界路线表示。橙色线是已走过的边，点在交叠处仍沿原边继续走。',['沿环进度（°）',0,720,360,30],[choice('纸带',['普通环','莫比乌斯带'],1)],(a,k)=>{
      const point=(u,w)=>{
        const t=rad(u),b=k*t/2,r=103+w*Math.cos(b);
        return [180+r*Math.cos(t),86+.5*r*Math.sin(t)-w*Math.sin(b)];
      };
      const surface=repeat(72,i=>polygon([point(i*5,-20),point(i*5,20),point((i+1)*5,20),point((i+1)*5,-20)],i<36?mint:sky,i<36?mint:sky,.5));
      const route=(w,n,col,thick)=>wire(Array.from({length:Math.floor(n/5)+1},(_,i)=>point(i*5,w)),col,thick);
      return [surface+route(-20,360,blue,1.6)+route(20,360,green,1.6)+route(20,a,amber,3)+
        circle(...point(0,20),8,ink)+grip(...point(a,20))+text(180,177,'绕行 '+frac(a,360)+' 圈',ink,14),
        k?'莫比乌斯带只有一条边界和一个面。沿边走一圈到原截面的另一端，走两圈才回到起点。沿中线剪开会得到一个更长的环。':
          '普通纸环有两条边界和两个面。沿其中一边走一圈就回到原点，再走一圈也不会走到另一条边。'];
    });

  track('齿轮的转速与转向','','每分钟经过啮合处的齿数相同',
    '左轮 12 齿，每分钟正转 60 圈。右轮可变。圆圈表示节圆，短线表示齿距。两轮直接外啮合。',['右轮齿数',12,30,24,2],[['左轮转角（°）',0,360,45,15]],(n,a)=>{
      const gear=(x,count,t,c)=>{
        const r=count*2.45;
        return circle(x,90,r,c,3)+repeat(count,i=>line(...ring(x,90,r-4,t+i*360/count),...ring(x,90,r+4,t+i*360/count),c,2))+
          line(x,90,...ring(x,90,r-7,t),c,3)+dot(x,90,4,ink);
      };
      const center=173+(n-12)*2.45/2;
      return [gear(center-29.4,12,a,blue)+gear(center+n*2.45,n,180+180/n-a*12/n,green)+
        text(54,71,'左轮顺时针',blue,14)+text(54,112,'右轮逆时针',green,14)+
        text(177,182,'右轮约 '+round(720/n)+' 圈/分',ink,14),
        `左轮每分钟经过 12 × 60 ＝ 720 个齿。右轮每分钟转 720 ÷ ${n} ≈ ${round(720/n)} 圈，转向相反。插入一个惰轮会让首末轮同向，理想转速比不变。`];
    });

  lab('','','定义、基本事实与定理','一条数学表述在做什么？',
    '点选三个示例，观察相应图形。区分给概念规定含义、直接采用的基本事实和可以推理证明的结论。',231,
    [choice('示例',['定义','基本事实','定理'])],k=>{
      const linePic=line(40,99,320,99,blue,2)+dot(95,99,5,blue)+dot(265,99,5,blue);
      return [(k===0?circle(180,92,53,green)+line(180,92,233,92,ink,2)+dot(180,92,5,amber):
        k===1?linePic:polygon([[82,142],[269,142],[134,52]],mint,green))+
        text(180,19,['圆心与定长','不同两点确定一条直线','三角形内角和为 180°'][k],ink,14)+
        tiles(['定义','基本事实','定理'],k,'k',176),
        ['平面内到一个定点的距离等于定长的所有点组成圆。这句话规定“圆”的含义。','两点确定一条直线，是这里直接采用的基本事实。','平面三角形的内角和定理可以通过作平行线、利用角的关系推导出来。'][k]];
    },id=>[selected(id)]);

  lab('','','实物的几何抽象','同一座塔，什么时候看成一个点？',
    '点选不同问题，观察几何模型保留了哪些条件。塔的轮廓是示意，不按真实比例。',234,
    [choice('研究问题',['地图定位','塔高','占地','外形'])],k=>{
      const tower=x=>polygon([[x-32,145],[x-11,59],[x,37],[x+11,59],[x+32,145]],sky,blue);
      return [tower(79)+line(23,146,140,146,ink,2)+arrow(128,95,193,95,ink)+
        [dot(268,93,7,green),line(268,38,268,145,green,4),rect(219,67,96,58,mint,3),tower(268)][k]+
        text(268,169,['点','线段','平面图形','立体'][k],green,14)+tiles(['定位','高度','占地','外形'],k,'k',184),
        ['在大范围地图上定位，忽略塔本身的尺寸。','测高度时保留竖直方向的长度。','估算占地面积时，保留底面的形状和尺寸。','研究空间外形时，除了高度，还要保留宽度和深度等信息。'][k]];
    },id=>[selected(id)]);

  lab('','','计算器的输入与纠错','算式输错一位，保留什么？',
    '模拟计算器要算 36 ＋ 27，已经误输入 36 ＋ 29。选择一种纠错键，再观察后续按键和屏幕。这里的 CE 清当前数，AC 清整个算式。',245,
    [choice('纠错键',['退格','CE','AC']),choice('步骤',['刚纠错','重新输入','求值'])],(k,s)=>{
      const cleared=['36 ＋ 2','36 ＋ □','0'][k],next=['7','27','36 ＋ 27'][k];
      return [rect(46,16,268,53,ink,8)+text(180,50,[cleared,'36 ＋ 27','63'][s],'white',21)+
        text(180,100,'需要重新输入 '+next,green,15)+tiles(['退格','CE','AC'],k,'k',124)+tiles(['刚纠错','重新输入','求值'],s,'s',182),
        ['退格只删去最后一位 9，保留前面的 2。','CE 清除当前输入的 29，保留前面的 36 和加号。','AC 清空整个算式，需要重新输入全部数字和符号。'][k]+'最终 36 ＋ 27 ＝ 63。'];
    },id=>id[1]==='k'?[selected(id),0]:[null,selected(id)]);

  return scenes;
})();
