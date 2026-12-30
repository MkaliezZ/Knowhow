// Each example opts in independently. A different question on the same card
// must never inherit a model, a grade or a citation from its neighbour.
const topicLabs = (() => {
  const catalog = {
    "moon":["月相观察窗",["science.moon-shapes-and-lunar-dates","science.moon-phase-viewing-geometry","science.moon-visible-shape-by-date","science.month-phase-log-sequence","science.lunar-calendar-and-phase-cycle","geography.r848.004"]],
    "sun":["换个纬度看昼长与影长",["geography.gded7-upper-season","geography.gded7-upper-daylight","geography.earth-orbit-seasons","science.read-daylight-hours-from-log","science.solar-noon-season-same-rod","science.solar-terms-and-seasonal-cycle"]],
    "shadow":["三球排一排",["geography.r848.005","science.eclipse-sun-earth-moon-alignment","science.eclipse-alignment-and-forecast-evidence","science.solar-lunar-eclipse-and-relative-motion"]],
    "gears":["啮合与链条传动",["science.gear-drive-speed-count-mesh","science.gear-mesh-direction-sequence"]],
    "mix":["三束色光叠加",["science.sunlight-spectrum-and-color-mixing"]],
    "level":["等量水与水柱高度",["science.capacity-scale-calibration-shape"]],
    "meridian":["跨过东西半球分界线",["geography.gded7-upper-hemisphere","geography.r848.009"]],
    "climate":["气温曲线与降水柱",["geography.draw-climate-dual-axis-from-monthly-series","geography.r848.018"]],
    "scale":["地图复印台",["geography.compare-map-coverage-and-detail-at-equal-paper-width","geography.r848.011"]],
    "terrain":["越过山脊看通视",["geography.r848.010","geography.contour-slope"]],
    "layers":["地层里的后来者",["history.r847.001"]],
    "jin":["女真建金与辽朝灭亡",["history.r848.019"]],
    "calendar":["月份跟着什么走",["history.r848.026"]],
    "carbon":["排放下降就中和了吗",["civics.r848.049"]],
    "diplomacy":["和平共处与万隆会议",["history.r844.015","history.bandung-voices","history.r847.062","history.bandung-afro-asian-cooperation-in-cold-war-context"]],
    "relations":["从访华到建交",["history.r844.017"]],
    "alliances":["结盟和参战是同一回事吗",["history.wwi-rivalry-and-prewar-alliance-structure"]],
    "branches":["美国联邦权力分工",["history.us-constitutional-branches-checks-and-political-limits"]],
    "budget":["班级展板预算",["civics.reserve-spending-for-a-later-need"]],
    "values":["十二个词归入三个层面",["civics.r844.001"]],
    "duties":["权利和义务的交集",["civics.rights-duties-map"]],
    "care":["未成年人保护的六个方面",["civics.five-four-six-lower-six-fields"]],
    "privacy":["收到领奖私信之后",["civics.r848.011"]],
    "team":["让每个人参与",["civics.r848.012"]]
  };
  const index=new Map();
  for(const [key,[,ids]] of Object.entries(catalog)) for(const id of ids) index.set(id,key);
  const subjects={science:'科学',geography:'地理',history:'历史',civics:'道德与法治'};
  const menu=()=>Object.values(catalog).map(([name,[id]])=>[subjects[id.split('.')[0]]+' · '+name,id]);
  const make=(type,text='',cls='')=>{
    const el=document.createElement(type);
    el.className=cls;
    el.textContent=text;
    return el;
  };
  const button=(title,act)=>{
    const b=make('button',title);
    b.type='button';
    b.onclick=act;
    return b;
  };
  const teal='#087668', gold='#e79937', navy='#193f53', blue='#4889c3';
  const circle=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const bar=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${c}"/>`;
  const line=(a,b,x,y,c=navy,w=2)=>`<path d="M${a} ${b}L${x} ${y}" stroke="${c}" stroke-width="${w}"/>`;
  const label=(x,y,t,c=navy)=>`<text x="${x}" y="${y}" text-anchor="middle" fill="${c}">${t}</text>`;
  const range=(label,min,max,start,unit='')=>({label,min,max,start,unit});
  const choices=(label,...names)=>({label,names,start:0});
  const models={};
  // Static diagrams contain only local constants and bounded numeric inputs.
  // Assistive technology receives the equivalent text after every change.
  function diagram(name,prompt,spec,draw) {
    models[name]=(root,result)=>{
      const view=make('div','','topic-figure');
      view.setAttribute('aria-hidden','true');
      root.append(make('p',prompt),view);
      const values=spec.map(s=>s.start);
      const render=()=>{
        const [svg,explanation]=draw(...values);
        view.innerHTML=`<svg viewBox="0 0 320 142" focusable="false">${svg}</svg>`;
        result.textContent=explanation;
      };
      spec.forEach(({label,names,min,max,start,unit},i)=>{
        const row=make(names?'div':'label','','topic-input');
        root.append(row);
        if(names) {
          row.setAttribute('role','group');
          row.setAttribute('aria-label',label);
          const controls=names.map((n,j)=>button(n,()=>{
            values[i]=j;
            controls.forEach((b,k)=>b.setAttribute('aria-pressed',j===k));
            render();
          }));
          controls.forEach((b,j)=>b.setAttribute('aria-pressed',j===start));
          row.append(...controls);
        } else {
          const caption=make('span');
          const slider=make('input');
          slider.type='range';
          slider.min=min;
          slider.max=max;
          slider.value=start;
          slider.setAttribute('aria-label',label);
          slider.oninput=()=>{
            values[i]=Number(slider.value);
            caption.textContent=label+' · '+values[i]+unit;
            slider.setAttribute('aria-valuetext',values[i]+unit);
            render();
          };
          row.append(caption,slider);
          slider.oninput();
        }
      });
      render();
    };
  }

  diagram('moon','比较每天北京时间 20 时的月相估算。这时当地未必看得见月亮。',
    [range('2025 年 1 月',1,31,7,' 日')],day=>{
      const {phase,fraction}=SunCalc.getMoonIllumination(new Date(Date.UTC(2025,0,day,12)));
      const lunar=day<29?'腊月'+('初二 初三 初四 初五 初六 初七 初八 初九 初十 十一 十二 十三 十四 十五 十六 十七 十八 十九 二十 廿一 廿二 廿三 廿四 廿五 廿六 廿七 廿八 廿九'.split(' ')[day-1]):'正月'+['初一','初二','初三'][day-29];
      const waxing=phase<.5;
      const phaseName=fraction<=.01?'新月':fraction>=.99?'满月':
        fraction<.45?(waxing?'蛾眉月':'残月'):fraction>.55?(waxing?'盈凸月':'亏凸月'):(waxing?'上弦月':'下弦月');
      // The terminator is the projected ellipse of a great circle.
      const r=51, x=160, y=70, radius=Math.max(.001,Math.abs(1-2*fraction)*r);
      const side=phase<.5?1:0;
      const shape=`<path d="M160 19 A51 51 0 0 ${side} 160 121 A${radius} 51 0 0 ${fraction>.5?side:1-side} 160 19" fill="#fff3c7"/>`;
      return [bar(0,0,320,142,navy)+circle(x,y,r,'#44627b')+shape+label(49,64,day+' 日','white')+label(49,86,lunar,'white')+
        label(264,73,Math.round(fraction*100)+'%','white'),
        `农历${lunar}，月面亮部约占 ${Math.round(fraction*100)}%，外观接近${phaseName}。太阳一直照亮月球的约一半，我们看到的亮面比例在变。图示按北向朝上，未模拟当地可见时段或月食。`];
    });

  diagram('sun','先固定北纬 40°，比较两个至日，再把纬度改为南纬 40°。',
    [choices('日期','3 月 20 日','6 月 21 日','9 月 23 日','12 月 22 日'),range('纬度（北正南负）',-60,60,40,'°')],(term,lat)=>{
      const [month,day]=[[2,20],[5,21],[8,23],[11,22]][term];
      const times=SunCalc.getTimes(new Date(Date.UTC(2025,month,day,12)),lat,0);
      const hours=(times.sunset-times.sunrise)/3600000;
      const stamp=t=>new Date(t.getTime()+30000).toISOString().slice(11,16);
      const alt=SunCalc.getPosition(times.solarNoon,lat,0).altitude;
      const length=1/Math.tan(alt), f=hours/24;
      const a=alt*180/Math.PI;
      const sunX=160-47*Math.cos(alt),sunY=60-47*Math.sin(alt);
      const end=160+Math.min(138,length*37);
      return [circle(sunX,sunY,10,gold)+line(sunX,sunY,end,60+(end-160)/length,gold)+line(15,97,304,97,"#c4d6df")+
        line(160,60,160,97,teal,5)+line(160,97,end,97,navy,5)+label(237,36,a.toFixed(1)+'°')+
        bar(12,111,296,23,navy)+bar(12,111,296*f,23,'#ffce77')+
        label(12+148*f,128,'昼')+label(160+148*f,128,'夜','white'),
        `日出 ${stamp(times.sunrise)}，日落 ${stamp(times.sunset)}（UTC），昼长约 ${hours.toFixed(1)} 小时。正午太阳高度约 ${a.toFixed(1)}°，1 米竖杆影长约 ${length.toFixed(2)} 米。2025 年零经线附近估算，按平坦地面计算，长影在图边截断。`];
    });

  diagram('shadow','切换日地月顺序，再把月球移出同一直线。哪颗球能进入影区？',
    [choices('排列','日 · 月 · 地','日 · 地 · 月'),range('月球偏移',-40,40,0)],(order,v)=>{
      const a=order?20:10, b=order?10:20;
      const y1=order?71:71-v,y2=order?71-v:71;
      const c1=order?blue:'#8b8275',c2=order?'#8b8275':blue;
      const enters=Math.abs(v)<a+b;
      return [circle(29,71,26,gold)+[52,71,90].map(y=>line(59,y,118,y,gold)).join('')+
        bar(141,y1-a,174,2*a,'#beccda')+circle(141,y1,a,c1)+circle(267,y2,b,c2)+
        label(29,118,'太阳')+label(141,14,order?'地球':'月球')+label(267,14,order?'月球':'地球'),
        (enters?(order?'月球进入地影，可见月食。':'月影落到地球，影区内可见日食。'):'影区没有覆盖后面的球，不发生食。')+
        '灰带按平行光简化，忽略半影，大小和距离未按比例。月球轨道有倾角，朔望不一定发生食。'];
    });

  diagram('gears','主动轮每转一圈，带过多少个齿？观察中间多加一个轮会怎样。',
    [choices('连接方式','两轮啮合','加中间轮','开式链条'),choices('从动齿数','12 齿','24 齿','36 齿'),range('主动轮圈数',1,6,1,' 圈')],
    (kind,choice,n)=>{
      const z=[12,24,36][choice], turns=24*n/z;
      const wheel=(x,teeth,dir,c)=>{
        const r=teeth*1.35;
        return circle(x,63,r,c)+circle(x,63,10,'white')+label(x,68,dir?'↻':'↺',navy)+
          Array.from({length:teeth},(_,j)=>{
            const a=2*Math.PI*j/teeth;
            return line(x+r*Math.sin(a),63+r*Math.cos(a),x+(r+3)*Math.sin(a),63+(r+3)*Math.cos(a),c,3);
          }).join('')+label(x,133,teeth+' 齿');
      };
      const gap=kind===2?182:(24+z)*1.35+4+(kind===1?53:0);
      const x=160-gap/2, y=160+gap/2;
      const link=kind===2?[-1,1].map(s=>line(x,63+32.4*s,y,63+1.35*z*s)).join(''):'';
      return [link+wheel(x,24,true,'#74cdba')+(kind===1?wheel(x+58.7,18,false,'#cccfd5'):'')+
        wheel(y,z,kind!==0,'#ffd18a'),
        `左轮顺时针带过 ${n*24} 齿。右轮${kind===0?'逆':'顺'}时针转 ${+turns.toFixed(2)} 圈${Number.isInteger(turns)?'':'（约）'}。${['外啮合改变一次方向。','两次外啮合，方向恢复，中间轮不改变总传动比。','开式链条不打滑，两轮同向。'][kind]}`];
    });
  diagram('mix','把一束光调到零，再试三束等强的光。这里混合的是色光。',
    [range('红光',0,255,255),range('绿光',0,255,210),range('蓝光',0,255,0)],(r,g,b)=>{
      const rgb=`rgb(${r},${g},${b})`;
      return [bar(0,0,320,142,'#112333')+bar(40,20,34,102,`rgb(${r},0,0)`)+
        bar(80,20,34,102,`rgb(0,${g},0)`)+bar(120,20,34,102,`rgb(0,0,${b})`)+circle(238,71,52,rgb),
        '右边为屏幕加色示意 '+rgb+'。'+(r===b&&g===b?(r===0?'没有光，呈黑色。':r===255?'三通道全亮，呈白色。':'等强的三个通道合成灰色。'):'把三个通道同时调到最大值可合成白色。')+' 与颜料混合不同。'];
    });
  diagram('level','同样多的水分别倒入两个直壁容器。试着只改右边的底面积。',
    [range('各加水量',10,40,20,' 毫升'),range('右杯底面积',4,16,10,' 平方厘米')],(v,b)=>{
      const cup=(x,a)=>bar(x-a*3-3,8,a*6+6,110,'#c0dfe4')+bar(x-a*3,8,a*6,106,'#fff')+
        bar(x-a*3,114-v/a*10,a*6,v/a*10,blue)+label(x,136,a+' cm²');
      return [cup(80,5)+cup(235,b),`左杯升高 ${v/5} 厘米，右杯升高约 ${+(v/b).toFixed(2)} 厘米。限定截面积各自恒定，用水的体积除以底面积。若把窄段接在宽段下方，等量加水时，下段刻度较疏、上段较密。只看正面宽度无法确定底面积。`];
    });

  diagram('meridian','从西经 10° 向西移动，找到东西半球的分界。再试东经 170°。',
    [range('经度（东正西负）',-180,180,-10,'°')],v=>{
      const x=deg=>160+deg*.78;
      const edge=v===-20||v===160;
      const pos=Math.abs(v)+(v===0||Math.abs(v)===180?'°':v>0?'°E':'°W');
      return [bar(x(-180),48,280.8,53,'#d9e8fc')+bar(x(-20),48,140.4,53,'#b5e6d7')+
        label(81,80,'西半球')+label(212,80,'东半球')+
        [-20,0,160].map((a,i)=>line(x(a),41,x(a),105)+label(x(a),i===1?137:120,['20°W','0°','160°E'][i])).join('')+
        line(x(v),35,x(v),100,'#a14818',4)+circle(x(v),37,5,gold)+label(Math.min(292,Math.max(28,x(v))),20,pos),
        pos+(edge?' 在分界线上。':v>-20&&v<160?' 在东半球。':' 在西半球。')+
        '两端的 180° 是同一条经线。东经 170° 到西经 170° 跨过图的接缝，短弧只差 20°。'];
    });
  diagram('climate','左轴读红色气温线，右轴读蓝色降水柱。找出最热月与最湿月。',
    [range('模拟记录',1,12,7,' 月')],m=>{
      const temps=[1,3,9,14,19,25,28,27,22,16,9,4];
      const rain=[8,10,24,50,65,116,145,162,86,53,29,15];
      const x=i=>44+i*21, y=t=>112-t*3;
      const mean=temps.reduce((a,b)=>a+b,0)/12;
      const peak=(Math.max(...temps)+Math.min(...temps))/2;
      return [bar(x(m-1)-9,14,18,100,'#f9ebce')+label(18,14,'°C')+label(299,14,'mm')+
        [0,1,2,3].map(i=>line(35,y(i*10),282,y(i*10),'#d7e2e3',1)+label(18,y(i*10)+5,10*i)+label(300,y(i*10)+5,60*i)).join('')+
        rain.map((v,i)=>bar(x(i)-6,112-v/2,12,v/2,blue)+label(x(i),133,i+1)).join('')+
        temps.map((v,i)=>(i?line(x(i-1),y(temps[i-1]),x(i),y(v),'#b5442c'):'')+circle(x(i),y(v),i===m-1?5:2,'#b5442c')).join(''),
        `${m} 月气温 ${temps[m-1]} °C，降水量 ${rain[m-1]} 毫米。全年 12 个月平均气温约 ${mean.toFixed(1)} °C，只算最高和最低月的平均会得到 ${peak} °C。`];
    });
  diagram('scale','原图比例尺为 1∶50 000。复印时改变大小，实地距离会变吗？',
    [range('原图距离',1,8,5,' 厘米'),choices('复印比例','原尺寸','放大到 2 倍','缩小到一半')],(d,i)=>{
      const factor=[1,2,.5][i];
      const ruler=(y,k)=>bar(20,y,16*d*k,9,teal)+
        Array.from({length:d+1},(_,j)=>line(20+j*16*k,y,20+j*16*k,y+15)).join('')+
        label(149,y-10,k*d+' 厘米');
      return [ruler(36,1)+ruler(99,factor),`两幅图都表示实地 ${d*.5} 千米。复印后比例尺为 1∶${50000/factor}。图上同一段越长，分母越小，同样纸宽下分母越大，实地覆盖越宽。复印放大不会增加原图细节。`];
    });
  diagram('terrain','两处观察点同高，视线能否越过中间山脊？试着让坡脚离山顶更远。',
    [range('山脊高出坡脚',10,100,80,' 米'),range('坡脚到山顶水平距离',50,130,90,' 米')],(h,w)=>{
      const top=122-h;
      return [`<path d="M10 122 H${160-w} L160 ${top} L${160+w} 122 H310 V134 H10 Z" fill="#97d6bb"/>`+
        [12,308].map(x=>line(x,122,x,62,teal,4)+circle(x,62,5,navy)).join('')+
        line(12,62,308,62,h>=60?'#b64029':teal,2)+label(53,44,'视线 60 m')+
        Array.from({length:Math.floor(h/10)},(_,i)=>circle(160-w*(1-10*(i+1)/h),112-i*10,2,teal)).join(''),
        (h>=60?'视线碰到地形，两点不能直接通视。':'视线高于山脊，两点可以通视。')+
        `每上升 10 米，水平前进约 ${+(10*w/h).toFixed(1)} 米，距离越短，坡越陡。忽略植被和地球曲率。`];
    });
  diagram('layers','一块陶片比另一块埋得深，能直接断定它更古老吗？',
    [choices('地层状态','原地堆积','后人挖坑回填'),range('陶片甲埋深',15,100,84,' 厘米')],(pit,v)=>{
      const y=v+15;
      const where=v<35?'上层':v>35?'下层':'交界处';
      const result=pit?'甲在后挖的坑里。回填晚于被切开的地层，甲的制作时间还需其他证据。':
        (v>35?'甲在下层，所在层一般比乙所在层早。':'甲在'+where+'，不能只凭深度判断两件器物的制作先后。');
      return [bar(8,15,304,35,'#ebc397')+bar(8,50,304,77,'#c58d64')+
        (pit?'<path d="M111 15 H211 L195 116 Q160 131 125 116 Z" fill="#ffecc8" stroke="#865d43" stroke-dasharray="4 3"/>':'')+
        label(44,37,'上层')+label(44,96,'下层')+circle(160,y,12,teal)+label(160,y+5,'甲','white')+
        circle(260,34,12,navy)+label(260,39,'乙','white'),result+' 层位关系首先说明堆积先后。'];
    });
  function timeline(key,prompt,events) {
    diagram(key,prompt,[range('时间节点',1,events.length,1)],n=>{
      const [year,name,text]=events[n-1];
      return [line(28,72,292,72,'#afc6ca',4)+events.map(([stamp],i)=>{
        const x=32+256*i/(events.length-1);
        return circle(x,72,i===n-1?10:6,i===n-1?gold:teal)+label(x,49,stamp);
      }).join('')+label(160,114,name,teal),year+' 年 · '+text+' 节点按顺序等距排列。'];
    });
  }
  timeline('jin','建国与灭辽相隔多少年？',[
    [1115,'阿骨打建金','完颜阿骨打建立金政权。建金时辽朝仍然存在。'],
    [1125,'金灭辽','金朝建立十年后，辽朝灭亡。不能把建金与灭辽记成同一件事。']
  ]);
  timeline('diplomacy','把“首次提出”“共同倡导”“求同存异”各自放回当年的场合。',[
    [1953,'首次提出和平共处五项原则','周恩来接见印度代表团时首次提出。'],
    [1954,'中印、中缅分别共同倡导','中国分别与印度、缅甸倡导五项原则。此前已有首次提出的记录。'],
    [1955,'万隆会议','周恩来提出求同存异，争取亚非国家间的理解与合作。']
  ]);
  timeline('relations','时间拨到 1978 年，能说双方已经正式建交了吗？',[
    [1972,'尼克松访华','双方发表《上海公报》，关系开始走向正常化。'],
    [1978,'发表建交公报','公布建交决定，正式建交日期在次年。'],
    [1979,'正式建交','1 月 1 日中美正式建立外交关系。']
  ]);
  timeline('alliances','沿着意大利的选择读时间轴，区分战前结盟与实际参战。',[
    [1882,'三国同盟形成','德国、奥匈帝国和意大利结成同盟。'],
    [1907,'两大军事集团对峙','英国、法国、俄国形成三国协约，意大利仍属同盟国集团。'],
    [1914,'大战爆发','意大利宣布中立。仅凭战前盟约无法判断实际参战时间和阵营。'],
    [1915,'意大利参战','意大利加入协约国一方，向奥匈帝国宣战。']
  ]);
  diagram('carbon','去年的排放量为 80 吨。改变同一地区今年的排放和移除量，观察净排放。',
    [range('排放量',0,100,70,' 吨'),range('移除量',0,100,30,' 吨')],(out,removed)=>{
      const net=out-removed;
      return [bar(79,19,out*2.2,25,gold)+bar(79,59,removed*2.2,25,teal)+
        label(38,37,'排放')+label(38,77,'移除')+label(160,119,'净排放 '+net+' 吨'),
        (net===0?'收支平衡，模型中净排放为零。':net>0?'排放仍大于移除，尚未中和。':'移除量超过排放量，模型中为净负排放。')+
        (out<80?'排放比去年低。':'排放没有比去年低。')+' 只有两年数据，不能确认已达峰并持续下降。示例仅计二氧化碳。'];
    });
  diagram('budget','先留出展板费，再决定买多少装饰。试试把展板费从 18 元改成 21 元。',
    [range('展板费',12,25,18,' 元'),range('装饰费',0,18,10,' 元')],(board,extras)=>{
      const left=30-board-extras, factor=6.3;
      return [label(110,27,'班费 30 元')+bar(20,44,30*factor,32,'#c9dfdc')+
        bar(20,44,board*factor,32,teal)+bar(20+board*factor,44,extras*factor,32,gold)+
        (left<0?bar(20+30*factor,44,-left*factor,32,'#bd4534'):'')+line(20+30*factor,32,20+30*factor,88)+
        label(78,115,'展板 '+board+' 元',teal)+label(205,115,'装饰 '+extras+' 元','#905116'),
        '装饰最多可以花 '+(30-board)+' 元。'+(left<0?'现在超出 '+(-left)+' 元，试着减少装饰费。':left?'还剩 '+left+' 元。':'正好用完班费。')];
    });

  function sortCards(key,prompt,groups,rows) {
    models[key]=(root,result)=>{
      const item=make('strong','','topic-case'), tray=make('div','','topic-input');
      const boxes=groups.map(g=>make('div',g+' · 暂无','topic-bin'));
      const picked=groups.map(()=>[]);
      let cursor=0;
      const show=()=>item.textContent=cursor===rows.length?'已完成 '+cursor+' 项归类':
        (cursor+1)+' / '+rows.length+'　'+rows[cursor][0];
      groups.forEach((name,i)=>{
        tray.append(button(name,()=>{
          const [prompt,right,reason]=rows[cursor];
          if(right!==i){
            result.textContent='再想一想。'+reason;
            return;
          }
          picked[i].push(prompt);
          boxes[i].textContent=name+' · '+picked[i].join('、');
          result.textContent='归类正确。'+reason;
          cursor++;
          show();
          if(cursor===rows.length){
            tray.hidden=true;
            item.tabIndex=-1;
            item.focus();
          }
        }));
      });
      item.setAttribute('aria-live','polite');
      root.append(make('p',prompt),item,tray,...boxes);
      show();
      result.textContent='选择一个类别。分好后可以在下方核对。';
    };
  }
  sortCards('calendar','把确定月份的依据和调节方法分给两种历法。',['传统农历','沈括的十二气历设想'],[
    ['按月相周期安排月份',0,'看月球从朔到下一次朔的周期。'],
    ['以立春为一年之始',1,'这里的起点取决于太阳周年运动中的节气。'],
    ['通过闰月协调月份与季节',0,'十二个朔望月比一个回归年短，需要协调。'],
    ['月份按节气来划分',1,'沈括希望月份和农时对应得较稳定。']
  ]);
  sortCards('branches','按美国 1787 年宪法的联邦分权设计，为下列主要职责找机构。',
    ['国会','总统','联邦法院'],[
      ['行使行政权',1,'总统领导行政部门。'],
      ['行使立法权',0,'参议院和众议院组成国会。'],
      ['行使司法权',2,'最高法院和依法设立的下级联邦法院承担审判职责。'],
      ['审议联邦法案并投票',0,'两院通过的法案还要交总统处理，体现权力间的制约。']
    ]);
  sortCards('values','每次选一个层面，看看十二个词分别回答什么问题。',['国家','社会','个人'],
    ['诚信','富强','平等','民主','友善','敬业','自由','和谐','法治','文明','公正','爱国'].map((word,i)=>{
      const k=[2,0,1,0,2,2,1,0,1,0,1,2][i];
      return [word,k,['想一想要建设怎样的国家。','这里说的是社会应当追求的价值。','这里说的是公民个人如何行动。'][k]];
    }));
  sortCards('duties','按我国宪法的表述归类。交集里的事项同时具有两种性质。',['权利','义务','两者都是'],[
    ['受教育',2,'公民享有受教育的权利，也应履行受教育的义务。'],
    ['依法纳税',1,'达到法定条件要依法履行。'],
    ['对国家机关及其工作人员提出批评和建议',0,'公民可以依法行使批评和建议的权利。'],
    ['劳动',2,'宪法同时规定劳动的权利和义务。']
  ]);
  sortCards('care','从情境中找到承担具体职责的主体，按主要保护方式归类。',
    ['家庭','学校','社会','网络','政府','司法'],[
      ['平台提供未成年人模式',3,'留意在线服务为未成年人设置的功能。'],
      ['监护人照护子女生活',0,'留意亲子关系和监护责任。'],
      ['人民法院依法保护未成年当事人隐私',5,'关键是由审判机关在办案中实施。'],
      ['学校建立学生欺凌防控制度',1,'这一措施由校园管理者落实。'],
      ['县级政府建立未成年人保护工作协调机制',4,'这里由地方行政机关统筹各方。'],
      ['公共图书馆为未成年人设置阅读专区',2,'这里是公共文化服务场所提供的便利。']
    ]);
  function branch(key,nodes) {
    models[key]=(root,result)=>{
      const prompt=make('strong','','topic-case'),actions=make('div','','topic-input');
      const trail=make('div','','topic-bin');
      const history=[];
      root.append(prompt,actions,trail);
      const go=(i,moved=false)=>{
        const [question,feedback,...rows]=nodes[i];
        prompt.textContent=question;
        result.textContent=feedback;
        trail.textContent='我的选择 · '+history.join(' → ');
        trail.hidden=!history.length;
        actions.replaceChildren(...rows.map(([text,next])=>button(text,()=>{
          history.push(text);
          go(next,true);
        })));
        actions.hidden=!rows.length;
        prompt.tabIndex=-1;
        if(moved) prompt.focus({preventScroll:true});
      };
      go(0);
    };
  }
  branch('privacy',[
    ['陌生账号发来领奖链接，要求先填写登录密码。','只需选择接下来的做法，无须输入任何个人信息。',['先核实消息',1],['按要求填写',2]],
    ['对方催促说名额就要失效。','紧迫感不能证明对方身份。',['去官方渠道核实',3],['请对方再发一个链接',4]],
    ['假如密码已经交出，下一步呢？','此时账号有被他人使用的风险。',['通过官方入口修改密码并求助',5],['等对方回复',4]],
    ['你绕开了可疑链接。','从自己熟悉的官方入口查询，并向可信赖的成年人说明情况。'],
    ['可疑消息还在继续。','对方提供的新链接不能独立证明身份，拖延也可能扩大损失。',['停止联系，找可信赖的成年人帮忙',5]],
    ['一起检查账号。','如已泄露密码，立即通过官方渠道修改。和家长一起检查登录记录、保留证据并举报可疑消息。']
  ]);
  branch('team',[
    ['新同学想参加班级展览，还不熟悉讲解流程。','你负责小组分工。',['替他决定只旁听',1],['先问想承担的部分',2]],
    ['他没能参与制作。','替人决定会错过了解对方意愿和特长的机会。',['重新征求意见',2]],
    ['他想试着讲解，也擅长画图。','共同任务需要每个人都能实际参与。',['合画示意图，再一起试讲',3],['挂上姓名就算参与',4]],
    ['两人一起完成试讲。','让成员参与决定，提供练习机会，再按反馈调整分工。'],
    ['展板有了名字，却没有他的工作。','署名不能替代参与过程。',['请他共同完成图和讲解',3]]
  ]);
  function create(id){
    const key=index.get(id);
    const root=make('section','','topic-lab');
    const heading=make('div','','topic-head');
    const name=catalog[key][0];
    root.dataset.model=key;
    root.setAttribute('aria-label',name);
    const reset=button('重置',()=>{
      const next=create(id);
      root.replaceWith(next);
      next.querySelector('button').focus({preventScroll:true});
    });
    heading.append(make('strong',name),reset);
    const result=make('p','','topic-result');
    result.setAttribute('role','status');
    root.append(heading);
    models[key](root,result);
    root.append(result);
    if(key==='moon'||key==='sun') root.append(make('small','估算工具 · SunCalc 1.9.0 © Vladimir Agafonkin'));
    return root;
  }
  return {has:id=>index.has(id),menu,create};
})();
