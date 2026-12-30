// All examples are teaching models. The sliders share one state with the
// SVG handles and the host's comparison log. No answer or progress is read.
const earthLabs={};
const earthScenes=(()=>{
  const scenes={},models={},ink='#153f49',jade='#086d60',mint='#bbdfba',blue='#1e6686',aqua='#60b6cc';
  const dark='#113347',sky='#d2eaf2',ice='#def4fb',ochre='#945016',gold='#ffcf69',rust='#b34226';
  const sand='#e7c28d',paper='#ffffff',pale='#f2f8f3',leaf='#65a669',sea='#2386a6';
  const rad=Math.PI/180,sin=a=>Math.sin(a*rad),cos=a=>Math.cos(a*rad);
  const clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),round=n=>Math.round(n*10)/10;
  const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
  const rect=(x,y,w,h,fill,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`;
  const dot=(x,y,r,fill,s='none',w=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${s}" stroke-width="${w}"/>`;
  const oval=(x,y,rx,ry,fill,s='none',w=1)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${s}" stroke-width="${w}"/>`;
  const path=(d,fill='none',s='none',w=1,dash='')=>`<path d="${d}" fill="${fill}" stroke="${s}" stroke-width="${w}" stroke-dasharray="${dash}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const line=(x,y,u,v,s=ink,w=1.6,dash='')=>path('M'+x+' '+y+'L'+u+' '+v,'none',s,w,dash);
  const txt=(x,y,t,color=ink,n=14,a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${color}" font-size="${n}" font-weight="600">${t}</text>`;
  const group=(x,y,art,s=1,a=0)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})">${art}</g>`;
  const pill=(x,y,w,t,color=jade,fg=paper)=>rect(x-w/2,y-14,w,28,color,9)+txt(x,y+5,t,fg);
  const hand=(name,art,axis='x')=>`<g data-hand="${name}" ${axis!=='x'?'data-y=""':''} ${axis==='xy'?'data-free=""':''}>${art}</g>`;
  const tap=(index,value,art)=>`<g data-tap="${index}" data-value="${value}">${art}</g>`;
  const grip=(x,y,i,axis='x')=>hand(i,group(x,y,dot(0,0,12,gold,ink,1.6)+path('M-3-4L-7 0L-3 4M3-4L7 0L3 4','none',ink,2)+dot(0,0,19,'transparent'),1,axis==='y'?90:0),axis);
  const rail=(i,t,y=194)=>line(26,y,334,y,'#819e9b',5)+line(26,y,26+308*t,y,jade,5)+grip(26+308*t,y,i);
  const tree=(x,y,s=1)=>group(x,y,rect(-3,-10,6,12,ochre,1)+dot(-6,-14,9,leaf)+dot(6,-15,9,jade)+dot(0,-24,9,'#80bf72'),s);
  const house=(x,y,s=1)=>group(x,y,rect(-10,-16,20,16,'#fff6de',2)+rect(-4,-11,7,11,blue)+path('M-14-14L0-25L14-14Z',rust),s);
  const sun=(x,y,s=1)=>group(x,y,dot(0,0,14,gold)+repeat(10,i=>line(18*cos(i*36),18*sin(i*36),22*cos(i*36),22*sin(i*36),gold,2)),s);
  const cloud=(x,y,s=1)=>group(x,y,path('M-19 10C-37 11-30-13-17-8Q-7-26 7-13Q17-16 20-5C35-5 31 12 19 10Z',paper,blue)+path('M-23 4Q-12 8-4 5T25 3Q24 9 17 9H-16Q-24 9-23 4','#c2deed'),s);
  const rain=(x,y,n)=>repeat(n,i=>line(x+8*i,y,x+8*i-5,y+12,blue,2));
  const base=(fill=pale)=>rect(0,0,360,218,fill);
  const clip=(t,min,max)=>clamp(t,min,max);
  const button=(caption,fn)=>{const b=document.createElement('button');b.type='button';b.textContent=caption;b.onclick=fn;return b};
  function add(name,title,guide,fields,draw,move,picks=[]){
    function make(host=null,prompt='',initialValues=[]){
      const el=document.createElement('section');
      el.className='lab-widget earth-scene';
      el.innerHTML='<div class="earth-top"><h3></h3></div><p></p><svg viewBox="0 0 360 218" role="img" focusable="false"></svg><div class="earth-picks"></div>';
      const get=selector=>el.querySelector(selector),svg=get('svg'),out=host||document.createElement('output');
      get('h3').textContent=title;get('p').textContent=prompt||guide;
      get('.earth-top').append(button('重置',()=>set(fields.map(f=>f[3]))));
      if(host)get('.earth-top').remove();
      const bars=fields.map(([caption,min,max,initial,unit,step=1],i)=>{
        const label=document.createElement('label');
        label.innerHTML='<span></span><input type="range"><b aria-hidden="true"></b>';
        const input=label.querySelector('input');
        label.firstElementChild.textContent=caption;
        input.setAttribute('aria-label',caption);
        Object.assign(input,{min,max,step,value:initialValues[i]??initial});
        input.oninput=render;el.append(label);return input;
      });
      if(!host){out.setAttribute('aria-live','polite');el.append(out)}
      const read=()=>bars.map(b=>b.valueAsNumber);
      function render(){
        const values=read(),[image,feedback]=draw(...values);
        svg.innerHTML=image;svg.setAttribute('aria-label',title+'。'+feedback);
        out.textContent=feedback;
        values.forEach((v,i)=>{
          const format=fields[i][4];
          const value=typeof format==='function'?format(v):v+(format||'');
          bars[i].nextElementSibling.textContent=value;bars[i].setAttribute('aria-valuetext',value);
        });
      }
      function set(values){
        values.forEach((v,i)=>{
          if(!Number.isFinite(v))return;
          const [,min,max,,,step=1]=fields[i];
          bars[i].value=clamp(min+Math.round((v-min)/step)*step,min,max);
        });
        render();
      }
      for(const [label,apply] of picks)get('.earth-picks').append(button(label,()=>set(apply(...read()))));
      if(!picks.length)get('.earth-picks').remove();
      let active=null;
      function position(e){
        return new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());
      }
      function drag(e){
        if(active?.id!==e.pointerId)return;
        const {x,y}=position(e),{name,p,initial}=active;
        set(move(name,x,y,initial,x-p.x,y-p.y));
      }
      svg.onpointerdown=e=>{
        const hit=e.target.closest('[data-hand]');
        if(!hit||active||e.button!==0)return;
        active={name:hit.dataset.hand,p:position(e),initial:read(),id:e.pointerId};
        svg.setPointerCapture(e.pointerId);drag(e);
      };
      svg.onpointermove=drag;
      svg.onpointerup=svg.onpointercancel=svg.onlostpointercapture=e=>{if(active?.id===e.pointerId)active=null};
      svg.onclick=e=>{
        const t=e.target.closest('[data-tap]');
        if(t){const v=read();v[+t.dataset.tap]=+t.dataset.value;set(v)}
      };
      render();return el;
    }
    if(Array.isArray(name)){
      for(const id of name)earthLabs[id]={model:'earth-study',title,run:(root,result)=>root.append(make(result))};
    }else if(name.startsWith('geography.')){
      earthLabs[name]={model:'earth-study',title,run:(root,result)=>root.append(make(result))};
    }else{scenes['地理/'+name]=()=>make();models[name]={title,make};}
  }

  // Orthographic graticule viewed from above the equator. Latitude maps
  // to R sin(phi), so equal angular steps do not get equal screen spacing.
  const north=n=>n===0?'赤道':Math.abs(n)+'°'+(n>0?'N':'S');
  const east=n=>n===0||Math.abs(n)===180?Math.abs(n)+'°':Math.abs(n)+'°'+(n>0?'E':'W');
  const wrap=n=>((n+540)%360)-180;
  const starfield=()=>base(dark)+repeat(32,i=>dot((17+i*71)%360,(48+i*131)%216,i%3?.9:1.5,'#b9e8fa7a'));
  const sphere=(cx,cy,r,angle=0)=>{
    let art=dot(cx,cy,r+5,'#74ebff2b')+dot(cx,cy,r,sea,'#90e5ef',2);
    for(let l=-180;l<180;l+=15){
      const a=wrap(l-angle);
      if(Math.abs(a)>90)continue;
      const mag=r*Math.abs(sin(a));
      art+=!mag?line(cx,cy-r,cx,cy+r,'#cfefefaa',1):
        path('M'+cx+' '+(cy-r)+'A'+mag+' '+r+' 0 0 '+(a<0?0:1)+' '+cx+' '+(cy+r),'none','#cfefefab',1.1);
    }
    for(let p=-75;p<=75;p+=15)art+=line(cx-r*cos(p),cy-r*sin(p),cx+r*cos(p),cy-r*sin(p),p===0?'#ffdc89':'#cfefef9e',p===0?2:1);
    return art;
  };
  const latitude=['纬度',-85,85,30,north,1];
  add('经纬网与方向','转动地球，读出经纬度','横拖球面改变中央经线，竖拖定位点。向西转过 20°W，观察东西半球分界与经度名称。',
    [['经度',-180,180,45,east],latitude],(lon,lat)=>{
      const y=109-88*sin(lat);
      let art=starfield()+sphere(115,109,88,lon);
      for(const l of [-20,160]){
        const a=wrap(l-lon);
        if(Math.abs(a)>90)continue;
        const w=88*Math.abs(sin(a));
        art+=w?path('M115 21A'+w+' 88 0 0 '+(a<0?0:1)+' 115 197','none',gold,2.5,'5 4'):line(115,21,115,197,gold,3,'5 4');
      }
      const side=lon===-20||lon===160?'半球分界':lon>-20&&lon<160?'东半球':'西半球';
      art+=line(115,21,115,197,paper,1.8)+dot(115,y,8,gold,ink,2)+
        txt(115,15,'北极',ice,13)+txt(115,214,'南极',ice,13)+
        txt(282,40,'中央经线',ice)+txt(282,68,east(lon),gold,21)+
        txt(282,109,'定位点纬度',ice)+txt(282,136,north(lat),gold,21)+pill(282,175,112,side,ice,ink)+
        hand('globe',dot(115,109,93,'transparent'),'xy');
      return [art,east(lon)+' 与 '+north(lat)+' 相交。'+side+'。东西半球以 20°W 和 160°E 分界，虚线标出可见的分界经线。'];
    },(i,x,y,[lon,lat],dx,dy)=>[wrap(lon-dx*1.2),Math.asin(clip(sin(lat)-dy/88,-1,1))/rad],
    [['西经 10°',(_,p)=>[-10,p]],['西经 20°',(_,p)=>[-20,p]],['东经 170°',(_,p)=>[170,p]]]);
  const solarAngle=t=>t*15-180;
  add('地球自转与昼夜','从北极上空看自转','以二分日为例，拖动赤道上的黄点。太阳光从右边来，地球自西向东旋转。',
    [['当地太阳时',0,23,8,n=>String(n).padStart(2,'0')+':00']],t=>{
      const a=solarAngle(t),x=134+79*cos(a),y=109-79*sin(a);
      const day=t>6&&t<18,word=t===6?'日出':t===18?'日落':day?'白昼':'黑夜';
      const art=starfield()+sun(313,105,1.26)+repeat(3,i=>path('M286 '+(77+i*32)+'h-55m7 -5l-7 5 7 5','none',gold,2.4))+
        dot(134,109,85,'#183d5a',aqua,2)+path('M134 24A85 85 0 0 1 134 194Z','#7ad0c9')+
        repeat(12,i=>line(134,109,134+84*cos(a+30*i),109-84*sin(a+30*i),'#cee9e754',1))+
        line(134,24,134,194,ice,2,'4 3')+dot(134,109,4,ink,ice)+txt(134,135,'北极',paper)+
        path('M36 113Q36 169 87 195m-10-2 10 2-3-10','none',gold,2)+txt(49,203,'自转',ice,13)+
        txt(300,47,'太阳光',gold)+pill(290,178,94,word,sky,ink)+
        hand('clock',dot(x,y,11,gold,ink,2)+dot(x,y,23,'transparent'),'xy');
      return [art,t+' 时，位于'+word+(t===6||t===18?'分界。':'一侧。')+'图中按当地太阳时计，未计大气折射。'];
    },(i,x,y)=>[(Math.round(Math.atan2(109-y,x-134)/rad/15)+36)%24],
    [['日出',()=>[6]],['正午',()=>[12]],['日落',()=>[18]],['午夜',()=>[0]]]);
  function sunEarth(lat,dec,zones){
    const y=109-86*sin(lat),x=115+86*cos(lat);
    const theta=90-Math.abs(lat-dec);
    const ratio=-Math.tan(lat*rad)*Math.tan(dec*rad);
    const hours=24*Math.acos(clamp(ratio,-1,1))/Math.PI;
    let body=dot(115,109,86,'#23485d',ice,1.8)+group(115,109,path('M0-86A86 86 0 0 1 0 86Z','#4fadad'),1,-dec);
    if(zones){
      const limits=[-90,-66.56,-23.44,23.44,66.56,90];
      // Trace both arcs, avoiding a clipPath so a saved SVG stays portable.
      for(let j=0;j<5;j++){
        const side=d=>Array.from({length:22},(_,i)=>{
          const a=limits[j]+(limits[j+1]-limits[j])*i/21;
          return (115+d*86*cos(a))+' '+(109-86*sin(a));
        });
        body+=path('M'+[...side(1),...side(-1).reverse()].join('L')+'Z',[ice,mint,gold,mint,ice][j]);
      }
      body+=group(115,109,path('M0-86A86 86 0 0 0 0 86Z','#14374e85'),1,-dec);
    }
    for(const p of [-66.56,-23.44,0,23.44,66.56])body+=line(115-86*cos(p),109-86*sin(p),115+86*cos(p),109-86*sin(p),zones?ink:p===0?gold:ice,1.4,p===0?'':'4 3');
    const art=starfield()+body+group(115,109,line(86,0,115,0,gold,2)+path('M94-5L86 0L94 5','none',gold,2)+sun(131,0,.73),1,-dec)+
      line(115,12,115,206,'#9bc8df',1.4)+txt(100,16,'北',ice,13)+txt(100,211,'南',ice,13)+
      txt(301,24,'正午太阳高度',ice,13)+txt(301,48,theta<0?'地平线下':round(theta)+'°',gold,19)+
      txt(298,159,'几何昼长',ice,13)+txt(298,185,ratio<=-1?'极昼':ratio>=1?'极夜':round(hours)+' 小时',gold,18)+
      line(115-86*cos(lat),y,x,y,zones?rust:gold,2.3)+hand('lat',dot(x,y,9,gold,ink,2)+dot(x,y,23,'transparent'),'y');
    const belt=(lat>0?'北':'南')+(Math.abs(lat)>66.56?'寒带':'温带');
    return [art,zones?(Math.abs(lat)<23.44?'热带，南北回归线之间一年有两次太阳直射。':belt+'，这里没有太阳直射。')+'图中虚线表示回归线与极圈。':
      '太阳直射'+(dec===0?'赤道':north(Math.abs(dec)===23.44?dec:round(dec)))+'。'+(lat===0?'赤道全年昼夜近等长。':dec===0?'二分日昼夜近等长。':lat*dec>0?'所在半球昼长于夜。':'所在半球夜长于昼。')+'采用理想球体，不计折射。'];
  }
  const seasonal=[['春分或秋分',p=>[p,0]],['六月至日',p=>[p,90]],['十二月至日',p=>[p,-90]],['换半球',(p,d)=>[-p,d]]];
  const sunFields=[latitude,['直射点纬度',-90,90,90,a=>north(Math.abs(a)===90?Math.sign(a)*23.44:round(Math.asin(sin(23.44)*sin(a))/rad))]];
  const dragLat=(i,x,y)=>[Math.asin(clip((109-y)/86,-1,1))/rad];
  for(const [name,zones] of [['公转与四季',false],['五带与太阳照射',true]]){
    add(name,zones?'回归线与极圈在哪里':'换一个节气，看昼夜长短',
      '拖动右侧球缘的黄点选纬度，再切换节气。图示过太阳直射点的南北剖面，右侧为当地正午。',
      sunFields,(lat,a)=>sunEarth(lat,Math.asin(sin(23.44)*sin(a))/rad,zones),dragLat,seasonal);
  }

  // All point maps, transects and station series below are made-up data
  // for controlled comparisons. Distances are given in map units, never
  // inferred from the screen's physical size.
  const mapLand=()=>base('#d8e9cb')+repeat(5,i=>path('M-5 '+(4+i*16)+'Q55 '+(123+i*10)+' 156 76T370 28','none','#abc899',1.3))+
    path('M258-8Q188 71 226 115T232 234','none','#89c9e1',17)+
    repeat(4,i=>tree(49+i*22,157-(i%2)*14,.52))+tree(313,63,.62);
  const compass=(x,y,a=0)=>group(x,y,dot(0,0,23,paper,'#c6d6bd')+group(0,0,path('M0-21L7 9L0 5L-7 9Z',rust)+path('M0-21L7 9L0 5Z',ink),.86,a)+txt(0,19,'北',ink,11));
  add('比例尺','放大地图，实地距离变了吗','拖动乙点量图上距离。点“同路放大”时保持实地距离，观察两点在图上的间隔。示意尺以标注为准。',
    [['图上距离',1,10,4,' 厘米'],['比例尺分母',1,5,2,n=>n+' 万']],(d,k)=>{
      const x=42+27*d;
      const art=mapLand()+compass(327,31)+line(42,105,x,105,ink,4)+line(42,105,x,105,gold,2,'6 4')+
        house(42,96,1.2)+house(x,96,1.2)+txt(42,130,'甲')+txt(x,130,'乙')+
        pill(94,25,158,'1 ∶ '+k+'0 000')+pill(94,54,158,'1 厘米 = '+k*100+' 米',paper,ink)+
        rect(16,163,328,45,paper,9)+repeat(11,i=>line(42+i*27,164,42+i*27,178,ink,1.5)+txt(42+i*27,197,i,ink,13))+
        line(x,108,x,163,ink,1.4,'4 4')+grip(x,105,0);
      return [art,'图上 '+d+' 厘米 × '+k+' 万 = 实地 '+d*k*100+' 米。相同图幅中，分母越小，画出的实地范围越小。'];
    },(i,x)=>[(x-42)/27],[['同路放大',()=>[8,1]],['同路缩小',()=>[2,4]],['同路原图',()=>[4,2]]]);
  function contour(w,spot){
    const cx=119,cy=100;
    const colors=['#c6d898','#b4c977','#dfc17e','#c18e60','#a36c4b'];
    let art=base('#e9f0ce')+repeat(5,i=>{
      const a=(5-i)*w;
      return oval(cx,cy,a,a*.82,colors[i],ochre,1.3);
    });
    const x=cx+spot,idx=clip(5-Math.floor(spot/w),0,5);
    const height=spot===0?'至少 250 米':spot>w*5?'低于 50 米':spot%w===0?(300-50*spot/w)+' 米':
      idx===5?'高于 250 米':idx*50+'～'+(idx+1)*50+' 米之间';
    art+=line(11,cy,227,cy,ink,1.6,'4 3')+txt(15,cy-11,'西')+txt(221,cy-11,'东')+
      repeat(3,i=>txt(cx,cy+(i*2+1)*w*.82+4,250-i*100,ink,11))+
      txt(293,27,'东西剖面')+line(240,133,347,133,ink)+path('M'+(293-2.5*w)+' 133L293 48L'+(293+2.5*w)+' 133Z',sand,ochre,1.5)+
      dot(293+spot*.5,133-85*clip(1-spot/(w*5),0,1),5,rust,paper,1.5)+
      txt(294,156,w===20?'较缓':w===12?'较陡':'比较坡度',ink,13)+
      pill(180,197,309,'等高距 50 米 · 读数 '+height,ink)+grip(x,cy,0);
    return [art,'拖黄钮看测点与等高线的关系。同一比例尺、等高距相同，线越密坡越陡。图上只标出部分高度，剖面是简化示意。'];
  }
  add('等高线与坡度','在等高线和剖面之间定位','同一座示意山，压缩或拉开东坡的等高线。先把黄钮放在线上，再停在两线之间。',
    [['离山心',0,100,48,' 格'],['等高线距',12,20,16,' 格']],(x,w)=>contour(w,x),(i,x)=>[x-119],
    [['压缩山坡',x=>[x,12]],['拉开山坡',x=>[x,20]]]);
  const profiles=[
    [100,110,120,113,130,127,103,115,94],
    [100,340,800,1150,820,1440,760,350,170],
    [100,260,950,1100,1090,1150,1090,1010,900],
    [900,720,320,150,130,175,350,780,1030]
  ];
  add('地形类型与剖面','把海拔和局部起伏分开读','拖动剖面测杆，比较附近两个测点。切换示意地形，看看海拔高的地方一定起伏大吗？',
    [['测点',1,9,5],['地形',0,3,1,n=>['平原','山地','高原边缘','盆地'][n]]],(n,k)=>{
      const h=profiles[k],x=36+37*(n-1),y=i=>172-.095*h[i];
      const range=h.slice(Math.max(0,n-2),n+1);
      const art=base(sky)+sun(320,32,.6)+repeat(4,i=>line(35,172-i*47.5,343,172-i*47.5,blue,.8,'3 4')+
        txt(17,177-i*47.5,i*500,ink,12))+
        path('M36 172'+repeat(9,i=>'L'+(36+i*37)+' '+y(i))+'V172Z',mint,jade,2)+
        repeat(9,i=>tap(0,i+1,dot(36+37*i,y(i),4,paper,jade,1.7)+txt(36+37*i,204,i+1)))+
        line(x,y(n-1),x,188,ink,2,'5 3')+grip(x,y(n-1),0)+pill(164,18,130,'海拔 '+h[n-1]+' 米',ink);
      return [art,'以测点及相邻点为一组，最高与最低相差 '+(Math.max(...range)-Math.min(...range))+' 米。'+['平原总体较低平。','山地常有明显起伏。','高原内部也可以较平坦。','盆地中部低，四周相对较高。'][k]];
    },(i,x)=>[1+(x-36)/37],profiles.map((_,i)=>[['平原','山地','高原','盆地'][i],n=>[n,i]]));
  const regions=['甲','乙','丙','丁','戊','己'];
  const valuesA=[21,9,40,38,16,null];
  add('地图图例与分布','同一种底色，到底说明什么','点选示意区域，更换分级界线。底色表示每平方千米人口，黑点表示城镇，斜纹表示无数据。',
    [['区域',0,5,3,n=>regions[n]],['分级间隔',10,20,15,' 人',5]],(n,w)=>{
      const colors=['#c5e7d6','#7ec8ad','#258c84','#13516a'];
      let art=base()+repeat(6,i=>{
        const x=12+i%3*71,y=14+Math.floor(i/3)*75,v=valuesA[i],j=Math.min(3,Math.floor(v/w));
        const town=[0,2,1,3,2,0][i];
        return tap(0,i,rect(x,y,69,73,v===null?'#e5e5df':colors[j],4)+
          (v===null?repeat(6,z=>line(x+4+10*z,y+9,x+15+10*z,y+67,'#b2bdba',2)):'')+
          txt(x+33,y+30,regions[i],v!==null&&j>1?paper:ink,18)+
          repeat(town,r=>dot(x+19+r*14,y+53,4,ink,paper))+
          (n===i?path('M'+(x+3)+' '+(y+3)+'h63v67h-63Z','none',gold,4):''));
      });
      art+=txt(286,26,'人口密度')+repeat(4,i=>rect(242,39+i*29,24,19,colors[i],4)+txt(304,54+i*29,i===3?'≥ '+3*w:i*w+'～<'+(i+1)*w,ink,13))+
        pill(180,190,304,regions[n]+'区 · '+(valuesA[n]===null?'无资料':valuesA[n]+' 人/平方千米'),ink);
      return [art,valuesA[n]===null?'没有数据，不能当作零人口。':'同档只说明落在同一范围，数值未必相等。调整分级，'+regions[n]+'区的底色可能变化，原始值保持不变。'];
    },()=>[]);
  const chart=(temps,water,n)=>{
    const x=i=>39+i*25,y=t=>141-t*3.2;
    return base()+repeat(5,i=>line(28,182-i*36,329,182-i*36,'#b7cbd1',1,'3 4')+txt(344,186-i*36,i*70,blue,11))+
      repeat(5,i=>txt(14,y(-10+i*10)+4,i*10-10,rust,11))+
      repeat(12,i=>tap(0,i+1,rect(x(i)-11,36,22,172,i===n-1?'#ffebbe':'transparent',4)+
        rect(x(i)-7,182-water[i]*36/70,14,water[i]*36/70,i===n-1?blue:aqua,2)+txt(x(i),202,i+1,ink,12)))+
      path('M'+temps.map((t,i)=>x(i)+' '+y(t)).join('L'),'none',rust,2.8)+
      repeat(12,i=>dot(x(i),y(temps[i]),3.5,rust,paper,1))+
      txt(26,19,'℃',rust)+txt(336,19,'毫米',blue,12)+
      pill(177,17,219,n+' 月 · '+temps[n-1]+' ℃ · '+water[n-1]+' 毫米',ink)+
      grip(x(n-1),y(temps[n-1]),0);
  };
  const climates=[
    ['热带雨林',[26,26,27,27,27,26,26,26,26,26,26,26],[222,173,211,175,157,140,115,134,160,213,237,236]],
    ['热带草原',[23,25,27,29,29,28,26,25,26,26,24,23],[6,8,24,52,115,167,225,233,188,83,14,5]],
    ['温带海洋性',[5,6,8,10,14,16,18,18,16,13,9,6],[57,45,49,42,49,48,45,54,55,70,65,59]],
    ['温带季风',[-8,-5,3,12,19,23,26,24,19,11,2,-5],[4,7,12,27,46,89,194,173,65,31,15,6]],
    ['地中海',[9,10,12,15,19,24,27,27,23,19,14,10],[108,86,77,48,29,10,4,5,31,69,106,120]],
    ['南半球对照',[26,24,20,16,12,8,7,8,12,17,21,25],[31,38,44,70,84,107,99,88,65,49,43,31]]
  ];
  const month=['月份',1,12,7,' 月'],climate=['示意站',0,5,3,n=>climates[n][0]];
  const dragMonth=(i,x)=>[1+(x-39)/25];
  const total=v=>v.reduce((sum,n)=>sum+n,0);
  add('世界气候类型','比较全年干湿和冷暖','按示意站切换气候图。拖动红线上黄钮找最冷月。比较全年高温的两站，看看雨季是否相同。',
    [month,climate],(n,k)=>{
      const [label,t,p]=climates[k];
      return [chart(t,p,n),'最冷月 '+Math.min(...t)+' ℃，最干月 '+Math.min(...p)+' 毫米。'+
        ['各月都比较湿润。','气温常年高，干湿季分明。','冬季较温和，全年有降水。','冬季寒冷干燥，夏季高温多雨。','炎热季节比较干燥。','最热月出现在年初，判读季节时要先看半球。'][k]];
    },dragMonth,[['热带雨林',n=>[n,0]],['热带草原',n=>[n,1]],['地中海',n=>[n,4]]]);
  add('气温与降水统计','双轴气候图怎样读','拖动选月。红线对应左边气温，蓝柱对应右边降水。三处示意站的纵轴刻度相同。',
    [month,climate],(n,k)=>{
      const [,t,p]=climates[k];
      return [chart(t,p,n),'气温年较差 '+Math.max(...t)+' − ('+Math.min(...t)+') = '+(Math.max(...t)-Math.min(...t))+' ℃。年降水量是十二个月的和，共 '+total(p)+' 毫米。'];
    },dragMonth,[['找最热月',(_,k)=>[climates[k][1].indexOf(Math.max(...climates[k][1]))+1,k]],['找最湿月',(_,k)=>[climates[k][2].indexOf(Math.max(...climates[k][2]))+1,k]]]);

  // Two districts share a fixed population. All figures are illustrative.
  const sign=n=>n>0?'+'+round(n):String(round(n));
  const person=(x,y,s=1,c=jade)=>group(x,y,dot(0,-9,4,c)+path('M-5 3V-1Q0-8 5-1V3Z',c),s);
  const difference=(a,b)=>a>b?'高于':a<b?'低于':'等于';
  const moved=(index,v)=>[...Array(index),v];
  add('人口密度与聚落','全县平均，能代表每个乡镇吗','两镇共两万人，面积合计 100 平方千米。拖分界线调面积，拖底部黄钮把人口从乙迁到甲。',
    [['甲镇人口',1,19,13,' 千人'],['甲镇面积',20,80,40,' 平方千米',5]],(n,area)=>{
      const x=25+3.1*area,a=n*1000/area,b=(20-n)*1000/(100-area);
      const block=(start,w,p,c)=>repeat(p,i=>dot(start+10+(w-20)*((i*43)%19)/18,57+((i*11)%19)*3.7,4,c,paper));
      const art=base()+rect(25,43,x-25,97,'#aedacc',8)+rect(x,43,335-x,97,'#f6d9aa',8)+
        block(25,x-25,n,jade)+block(x,335-x,20-n,ochre)+line(x,39,x,144,ink,2)+grip(x,94,1)+
        txt((25+x)/2,29,'甲 '+round(a),jade)+txt((335+x)/2,29,'乙 '+round(b),ochre)+
        txt(180,165,'1 点 = 1 千人 · 密度单位为人/平方千米',ink,13)+rail(0,(n-1)/18);
      return [art,'全县平均密度始终是 200 人/平方千米。甲镇密度'+difference(a,b)+'乙镇。单看全县平均数，无法确定人口集中在哪一镇。'];
    },(i,x)=>i==='0'?[1+(x-26)*18/308]:[, (x-25)/3.1],[['两镇同密度',(_,a)=>[a/5,a]],['人口集中到甲',(_,a)=>[18,a]]]);
  add('人口增长与迁移','人口变化分两本账','示意地区期初 10 万人。拖动三个标记，试着让自然增长为正，年末人口反而减少。',
    [['出生人数',0,20,12,' 百人'],['死亡人数',0,20,7,' 百人'],['净迁入',-20,20,-8,' 百人']],(birth,death,move)=>{
      const nature=birth-death,delta=nature+move;
      const art=base()+repeat(3,i=>{
        const v=[birth,death,move][i],y=40+i*48,x=207+v*5.5;
        return txt(37,y+5,['出生','死亡','净迁入'][i])+line(i===2?97:207,y,317,y,'#d8e4dd',15)+
          line(207,y,x,y,[jade,rust,blue][i],12)+grip(x,y,i)+txt(345,y+4,v,ink,12);
      })+line(207,15,207,155,'#25485666',1.2,'4 4')+txt(200,13,'0',ink,12)+
        pill(95,187,152,'自然增减 '+sign(nature),jade)+pill(264,187,158,'总增减 '+sign(delta),blue);
      return [art,'以百人为单位，自然增减 '+birth+' − '+death+' = '+nature+'。再加净迁入 '+move+'，年末人口约为 '+(100000+delta*100)+' 人。净迁入为负表示迁出多于迁入。'];
    },(i,x)=>moved(+i,(x-207)/5.5),[['自然增加、总数下降',()=>[14,6,-12]],['总数不变',()=>[9,12,3]]]);
  add('城镇化','人口进城和用地扩张','总人口保持 10 万。横拖分界线改变城镇人口，竖拖城区边缘改变用地。两项能否分别变化？',
    [['城镇人口',2,8,5,' 万人'],['建成区',2,8,4,' 平方千米']],(city,land)=>{
      const x=30+30*city,y=177-land*12;
      const art=base()+repeat(10,i=>person(45+30*i,42,1.7,i<city?jade:ochre))+line(x,17,x,59,ink,2)+grip(x,51,0)+
        rect(24,74,155,103,mint,4)+rect(24,y,155,177-y,'#719797',2)+
        repeat(land,i=>rect(31+i%4*37,160-28*Math.floor(i/4),25,12,ice,2))+
        grip(171,y,1,'y')+txt(266,90,'城镇人口占比')+txt(266,126,city*10+'%',jade,29)+txt(266,157,'比初期 '+sign(city*10-40)+' 个百分点',ink,12)+
        txt(180,201,'绿色为城镇人口 · 灰蓝为建成区',ink,13);
      return [art,'初期城镇化率 40%。现在 '+city+' 万 ÷ 10 万 = '+city*10+'%。仅改变建成区面积，城镇化率不会随之改变。'];
    },(i,x,y)=>i==='0'?[(x-30)/30]:[,(177-y)/12],[['只扩用地',()=>[4,8]],['只变人口',()=>[7,4]]]);
  add('人均量、占比与总量','占比升高，总量就会增加吗','比较一个示意地区的两份年报。拖动乙年条形的分界点和右端，改变服务业占比与全年产值。',
    [['乙年产值',50,150,70,' 亿元',5],['服务业占比',10,90,60,'%',5],['乙年人口',5,20,14,' 万人']],(v,s,p)=>{
      const amount=v*s/100;
      const art=base()+repeat(2,i=>{
        const y=39+79*i,w=(i?v:100)*2,x=30+w*(i?s:50)/100;
        return txt(27,y-12,i?'乙年':'甲年',ink,14,'start')+txt(335,y-12,(i?v:100)+' 亿元',ink,14,'end')+
          rect(30,y,w,29,'#e1c89d',5)+rect(30,y,x-30,29,jade,5)+
          (i?grip(x,y+15,1)+grip(30+w,y+15,0):'')+txt(30,y+50,'服务业 '+(i?s:50)+'% · '+(i?amount:50)+' 亿元',jade,14,'start');
      })+pill(180,196,306,'乙年人均产值 '+round(v/p)+' 万元',ink);
      return [art,'乙年服务业占比变化 '+sign(s-50)+' 个百分点，产值变化 '+sign(amount-50)+' 亿元。人均产值用全地区产值除以总人口。'];
    },(i,x,y,[v])=>i==='0'?[(x-30)/2]:[,(x-30)*50/v],[['占比升、产值降',()=>[60,70]],['占比降、产值升',()=>[140,40]]]);

  const stream=(x,y,w,s=1)=>group(x,y,line(0,0,w,0,aqua,9)+repeat(3,i=>path('M'+(w*(i+1)/4-4)+' -4l6 4-6 4','none',paper,2)),s);
  add('区域水量收支','湖泊能留下多少洪水','示意湖初有 30 单位水。改变同一天的入湖、出湖量和可用库容，观察湖面与溢流。',
    [['入湖量',0,80,50,' 单位',5],['计划出湖',0,30,20,' 单位',5],['总库容',40,100,80,' 单位',5]],(into,out,cap)=>{
      const raw=30+into-out,end=Math.min(cap,raw),extra=raw-end,y=181-1.4*end;
      const art=base(sky)+rect(0,94,360,124,sand)+rect(89,39,181,142,ice)+
        rect(89,y,181,181-y,aqua)+line(89,139,270,139,blue,2,'5 4')+
        path('M87 56V183H270V56','none',ink,4)+
        line(80,181-cap*1.4,278,181-cap*1.4,rust,2,'5 3')+grip(269,181-cap*1.4,2,'y')+
        (into?stream(8,75,79):'')+(out?stream(273,158,77):'')+
        (extra?path('M265 '+y+'Q294 24 327 91','none',blue,6):'')+
        txt(44,55,'进 '+into,blue)+txt(313,188,'出 '+out,ink)+
        pill(179,19,160,extra?'溢出 '+extra:'库容未超',extra?rust:jade)+
        txt(179,206,'湖内存水 '+end+' / '+cap,ink,14);
      return [art,'初始 30 + 入湖 '+into+' − 计划出湖 '+out+' = '+raw+'。'+(extra?'超过库容，另有 '+extra+' 单位水溢出。':'湖内水量变化 '+sign(end-30)+'。')+'示例忽略蒸发和渗漏，蓝虚线为初始水位。'];
    },(i,x,y)=>[,,(181-y)/1.4],[['收缩库容',(a,b)=>[a,b,40]],['恢复库容',(a,b)=>[a,b,100]]]);
  add('水资源供需','同样的年水量，哪个季节缺水','比较示意流域的丰枯季。左右拖动水量标记，把丰水季的富余部分留到枯水季。',
    [['丰季可供',60,120,100,' 万吨',5],['枯季可供',15,80,35,' 万吨',5],['计划调蓄',0,60,20,' 万吨',5]],(wet,dry,plan)=>{
      const store=Math.min(wet-60,plan),supply=dry+store;
      const art=base()+repeat(2,i=>{
        const y=45+72*i,v=i?dry:wet;
        return txt(20,y-17,i?'枯水季':'丰水季',ink,14,'start')+
          rect(24,y,308,22,'#e0e9e5',4)+rect(24,y,(i?dry:wet-store)*2,22,blue,4)+
          rect(24+(i?dry:wet-store)*2,y,store*2,22,gold,3)+grip(24+v*2,y+11,i)+
          txt(333,y-17,'实际可用 '+(i?supply:wet-store),ink,14,'end');
      })+line(144,35,144,155,rust,2,'5 3')+
        pill(180,187,290,'红线为需求 60 · 黄色调蓄 '+store,ink);
      return [art,'每季需求均为 60 万吨。丰季先满足当季，最多可留 '+(wet-60)+' 万吨。实际调蓄 '+store+' 万吨。枯季'+(supply<60?'还缺 '+(60-supply)+' 万吨。':'供水达到需求。')+'暂不计蓄水损失。'];
    },(i,x)=>moved(+i,(x-24)/2),[['不调蓄',(a,b)=>[a,b,0]],['尽量补缺',(a,b)=>[a,b,Math.max(0,60-b)]]]);
  add('地势与河流','一滴雨会流向哪一侧','示意山脊分开两个流域。横拖雨滴，移动分水岭，看看同一落点的去向会不会改变。',
    [['雨滴落点',1,29,11,' 格'],['山脊位置',6,24,15,' 格']],(p,r)=>{
      const x=30+p*10,ridge=30+r*10,left=p<r,y=55+105*(left?1-p/r:(p-r)/(30-r));
      const art=base(sky)+path('M0 161H30L'+ridge+' 55L330 161H360V218H0Z',sand)+
        line(30,160,ridge,55,leaf,6)+line(ridge,55,330,160,jade,6)+
        rect(0,161,44,40,aqua,5)+rect(316,161,44,40,aqua,5)+
        line(ridge,55,ridge,197,ink,1.7,'5 4')+grip(ridge,194,1)+
        line(x,27,x,y,blue,1.3,'4 5')+(p===r?'':line(x,y,left?30:330,160,blue,6))+
        hand(0,group(x,25,path('M0-17Q18 2 9 9Q0 17-9 9Q-18 2 0-17',blue,ink)+dot(-4,3,3,paper)+dot(0,0,20,'transparent')))+
        txt(22,187,'甲')+txt(339,187,'乙')+txt(180,175,'山脊下方虚线',ink,13);
      return [art,p===r?'正好落在分水岭上，微小起伏就可能改变水流去向，图中无法确定。':'沿地表由高处流到低处，雨滴流向'+(left?'左侧甲流域。':'右侧乙流域。')+'山脊两侧的水流向不同，分水岭是流域的分界。'];
    },(i,x)=>moved(+i,(x-30)/10),[['把山脊移到西边',p=>[p,7]],['把山脊移到东边',p=>[p,23]]]);
  add('河流补给','哪一个月流量最大','拖黄钮逐月读图。调节示意河流的融雪与雨水补给，观察春夏的峰值如何变化。',
    [month,['春季融雪',0,10,7,' 份'],['夏季雨水',0,10,9,' 份']],(n,snow,rain)=>{
      const s=[0,0,3,9,4,1,0,0,0,0,0,0],p=[0,0,0,0,1,4,9,7,3,1,0,0];
      const q=s.map((v,i)=>10+v*snow+p[i]*rain),x=i=>37+26*i,y=i=>172-q[i]*1.25;
      const art=base()+repeat(5,i=>line(29,172-i*31.25,340,172-i*31.25,'#b7cbd1',1,'4 3')+txt(14,176-i*31.25,i*25,ink,12))+
        repeat(12,i=>tap(0,i+1,rect(x(i)-10,37,20,135,'transparent')+
          rect(x(i)-9,159.5,18,12.5,'#557b85')+rect(x(i)-9,159.5-s[i]*snow*1.25,18,s[i]*snow*1.25,leaf)+
          rect(x(i)-9,y(i),18,p[i]*rain*1.25,aqua)+txt(x(i),192,i+1,ink,12)))+
        path('M'+q.map((_,i)=>x(i)+' '+y(i)).join('L'),'none',blue,2.5)+grip(x(n-1),y(n-1),0)+
        pill(180,19,247,n+' 月 · '+q[n-1]+' 立方米/秒',ink)+txt(180,211,'绿色为融雪，蓝色为雨水，深灰为基流',ink,12);
      const peak=q.map((v,i)=>v===Math.max(...q)?i+1:0).filter(Boolean);
      return [art,peak.length===12?'各月流量相同，没有明显峰值。':'流量最大的是 '+peak.join('、')+' 月，最大值 '+Math.max(...q)+' 立方米/秒。峰值月只是一处记录，判断汛期还要看高水持续多久。'];
    },(i,x)=>[1+(x-37)/26],[['只看融雪',n=>[n,9,0]],['只看雨水',n=>[n,0,9]],['双峰',n=>[n,9,9]]]);
  add('河流侵蚀与堆积','泥沙留在河床，还是被带走','示意河段中，入沙量和可搬运量使用同一单位。拖黄钮改变水流的搬运能力，比较河床变化。',
    [['上游来沙',1,12,9,' 份'],['可搬运量',1,12,5,' 份']],(sandIn,cap)=>{
      const change=sandIn-cap,y=141-3*change;
      const art=base(sky)+rect(0,61,360,119,aqua)+path('M0 144Q180 '+(y*2-144)+' 360 144V181H0Z',sand)+line(0,144,360,144,ochre,2,'4 3')+
        repeat(sandIn,i=>dot(18+i%4*14,82+Math.floor(i/4)*16,5,ochre))+
        repeat(cap,i=>dot(294+i%4*14,82+Math.floor(i/4)*16,5,ochre))+
        path('M99 80H254m-10-8 10 8-10 8','none',paper,4)+
        txt(50,44,'入 '+sandIn)+txt(310,44,'出 '+cap)+pill(180,26,145,change>0?'河床淤高':change<0?'河床受侵蚀':'冲淤平衡',ochre)+
        rail(1,(cap-1)/11,199);
      return [art,'入 '+sandIn+' − 出 '+cap+' = '+sign(change)+' 份。'+(change<0?'在有足够松散泥沙可冲刷时，多出的泥沙来自河床。':change>0?'水流未能带走的部分沉积在河床。':'这一时段没有净冲淤。')+'虚线是原河床，剖面起伏仅示意趋势。'];
    },(i,x)=>[,1+11*(x-26)/308],[['来沙增多',(_,c)=>[12,c]],['搬运增强',p=>[p,12]]]);

  const peak=(h=42)=>path('M0 168L55 153L180 '+h+'L312 155L360 165V218H0Z',mint,leaf,2)+
    path('M135 '+(h+(153-h)*.36)+'L180 '+h+'L225 '+(h+(155-h)*.34)+'L196 '+(h+23)+'L176 '+(h+34)+'L161 '+(h+20)+'Z',paper);
  add('气温与地形','山脚和山腰相差多少度','向上拖动山坡测站。模型采用平均每升高 100 米降温约 0.6 ℃ 的估算，先固定山脚气温。',
    [['高出山脚',0,3000,1700,' 米',100],['山脚气温',-5,35,24,' ℃']],(h,t)=>{
      const x=55+125*h/3000,y=153-111*h/3000,top=round(t-h*.006);
      const art=base(sky)+sun(319,35,.81)+peak()+tree(121,160,.83)+house(66,158,.82)+
        line(x,y,218,y,ink,1.5,'4 4')+line(220,y,220,153,ink,1.5)+line(220,153,61,153,ink,1.5,'4 4')+
        grip(x,y,0,'y')+pill(95,19,161,'测站 '+top+' ℃',blue)+
        txt(276,118,'高差')+txt(276,142,h+' 米')+pill(180,191,210,'山脚 '+t+' ℃',ink);
      return [art,'温差约 '+round(h*.006)+' ℃。测站估计气温 '+top+' ℃。平均规律适合粗略估算，实际气温还受时段、天气和坡向等影响。'];
    },(i,x,y)=>[(153-y)*3000/111],[['下降到山脚',()=>[0]],['上升 1 千米',h=>[h+1000]]]);
  add('地形与降水','换个风向，哪一坡迎风','拖动观测点跨过山脊。改变湿润气流来向，观察哪侧空气被地形抬升。示意图只比较趋势。',
    [['从西向东',0,10,2,' 格'],['水汽来向',0,1,0,n=>n?'从东来':'从西来']],(n,east)=>{
      const p=30+n*30,windward=east?n>5:n<5,h=45+Math.abs(5-n)*20;
      const art=base(sky)+peak(44)+
        '<g transform="'+(east?'translate(360 0) scale(-1 1)':'')+'">'+
        path('M12 99Q66 99 124 39Q170-4 231 42T340 88','none',blue,3)+
        path('M330 78L340 88L326 94','none',blue,3)+cloud(85,53,1.1)+rain(64,74,6)+'</g>'+
        txt(24,25,'西')+txt(336,25,'东')+line(p,h,p,185,ink,1.6,'4 3')+dot(p,h,6,gold,ink,2)+
        rail(0,n/10)+pill(180,161,100,n===5?'山脊':windward?'迎风坡':'背风坡',ink);
      return [art,n===5?'山脊两侧的空气运动不同，向任一侧移一格比较。':windward?'迎风坡，湿润空气沿坡上升、冷却，水汽容易凝结，常有较多降水。':'背风坡，空气下沉增温，通常比迎风坡干燥。'];
    },(i,x)=>[10*(x-26)/308],[['西风',n=>[n,0]],['东风',n=>[n,1]]]);
  add('水土流失','看坡面径流带走的泥沙','用同一类疏松土壤做坡面示意对照，保持降雨强度不变，只改变植被覆盖或坡度。',
    [['覆盖情况',0,2,0,n=>['裸地','部分植被','较密植被'][n]],['坡度',0,2,1,n=>['缓','中','陡'][n]]],(cover,steep)=>{
      const y=115-steep*34,risk=2-cover+steep;
      const art=base(sky)+path('M0 '+y+'L285 166H360V218H0Z',sand)+
        repeat(cover*5,i=>tree(20+i*24,y+(166-y)*(20+i*24)/285,.64))+
        path('M0 '+y+'L285 166','none',cover?leaf:ochre,6)+
        repeat(3,i=>cloud(87+i*93,20,.98)+rain(63+i*93,37,6))+
        rect(263,155,97,63,aqua,4)+repeat(3+risk*6,i=>dot(269+i*17%84,166+i*13%47,2.9,ochre))+
        line(30,y+(166-y)*.105+5,236,y+(166-y)*.828+5,blue,2.5,'8 6')+
        grip(27,y+(166-y)*.095,1,'y')+pill(112,194,190,'流失倾向'+(risk>2?'较强':risk<2?'较弱':'居中'),ink);
      return [art,'相同雨强、土壤和坡长的示意比较。'+(cover?'植被能减弱雨滴冲击并帮助固土。':'缺乏植被保护时，雨水容易冲走表土。')+'右下泥沙颗粒只表示趋势，不能折算为实际泥沙量。'];
    },(i,x,y)=>[,(120-y)/31],[['裸地',()=>[0]],['增加植被',()=>[2]]]);
  add('降水、蒸发与植被','同样的降水，为什么干湿不同','示意样地没有额外灌溉。拖动蓝柱与橙柱，比较年降水和潜在蒸发需求，观察水分限制。',
    [['年降水',100,1200,600,' 毫米',50],['潜在蒸发',200,1400,800,' 毫米',50]],(p,e)=>{
      const ratio=p/e,kind=ratio<.4?0:ratio<1?1:2;
      const art=base()+repeat(2,i=>{
        const v=i?e:p,x=23+75*i,y=175-v*.1;
        return rect(x,y,45,v*.1,i?gold:aqua,5)+grip(x+22,y,i,'y')+txt(x+22,199,i?'潜在蒸发':'降水',ink,13);
      })+line(11,176,157,176,ink)+rect(176,11,173,196,sky,10)+sun(311,43,.8)+
        path('M177 145Q262 114 349 141V198H177Z',[sand,'#c1ce89',mint][kind])+
        repeat(2+kind*3,i=>tree(189+(i*55)%151,152+i*11%36,[.3,.67,1.25][kind]))+
        txt(263,86,'降水 / 潜在蒸发',ink,13)+txt(263,114,Math.round(ratio*100)/100,jade,21);
      return [art,'降水'+difference(p,e)+'潜在蒸发。比值越小，水分限制通常越强。植被只表示趋势，具体植被类型还与气温、土壤和地下水等条件有关。'];
    },(i,x,y)=>moved(+i,(175-y)*10),[['蒸发需求低',p=>[p,400]],['蒸发需求高',p=>[p,1200]]]);

  // The schedules and costs in these diagrams are scenarios, not timetable
  // or route data for a real operator. A line by itself is not evidence of use.
  const clock=n=>String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0');
  const arrow=(x,y,u,v,c=blue,w=3)=>{
    const a=Math.atan2(v-y,u-x)/rad;
    return line(x,y,u,v,c,w)+group(u,v,path('M0 0L-11-5L-8 0L-11 5Z',c),1,a);
  };
  const carriage=(x,y,s=1)=>group(x,y,rect(-27,-13,53,21,paper,6,ink)+
    path('M-26 3H26','none',rust,2)+repeat(4,i=>rect(-22+12*i,-9,9,8,blue,1))+
    dot(-15,9,4,ink)+dot(15,9,4,ink),s);
  const node=(x,y,name,active=false)=>dot(x,y,15,active?gold:paper,ink,2.5)+txt(x,y+5,name);
  const routeNames=['北站','东站','南站'];
  add('交通节点与区域联系','线路连上，能赶上换乘吗','示意铁路在乙站交会。点选目的站，拖动黄钮改变抵达乙站的时间。换乘至少需要 10 分钟。',
    [['到达乙站',480,540,510,clock,5],['目标车站',0,2,1,n=>routeNames[n]]],(t,dest)=>{
      const times=[515,530,545],v=times[dest],gap=v-t;
      let art=mapLand()+path('M8 107H339M172 8V208','none',ink,8)+
        path('M8 107H339M172 8V208','none',paper,2.2,'4 6')+
        line(23,108,172,108,blue,5)+node(24,108,'甲')+node(172,108,'乙',true)+carriage(95,90,.83);
      for(let i=0;i<3;i++){
        const [x,y]=[[172,20],[332,107],[172,195]][i];
        art+=tap(1,i,(dest===i?line(172,107,x,y,gap>=10?jade:rust,5,'7 4'):'')+
          node(x,y,'北东南'[i],dest===i)+pill(i===1?296:240,i===1?70:y,82,clock(times[i]),dest===i?ink:paper,dest===i?paper:ink));
      }
      art+=pill(77,25,126,'到达 '+clock(t),blue)+line(23,161,134,161,jade,4)+grip(23+(t-480)*111/60,161,0);
      return [art,routeNames[dest]+'列车 '+clock(v)+' 发车。'+(gap>=10?'有 '+gap+' 分钟可换乘，满足要求。':gap<0?'列车已开出。':'相差 '+gap+' 分钟，不够换乘。')+'线路图只能说明两地有连接。'];
    },(i,x)=>[480+(x-23)*60/111],routeNames.map((n,i)=>[n,t=>[t,i]]));
  add('城镇空间与服务','隔河相望，步行有多远','沿河拖动唯一一座桥。示意街区里每格路长 100 米，医院和学校之间只能走街道、过桥。',
    [['桥的位置',1,7,6,' 号街'],['医院所在街',1,7,3,' 号街']],(bridge,town)=>{
      const y=i=>22+28*(i-1),b=y(bridge),h=y(town),d=(Math.abs(2-bridge)+Math.abs(town-bridge)+4)*100;
      const art=base('#dcebcf')+rect(158,0,44,218,aqua)+
        repeat(7,i=>line(23,y(i+1),145,y(i+1),paper,6)+line(213,y(i+1),336,y(i+1),paper,6)+txt(12,y(i+1)+4,i+1,ink,12))+
        line(124,12,124,201,paper,8)+line(236,12,236,201,paper,8)+line(145,b,212,b,ochre,10)+
        line(124,50,236,h,rust,2,'3 4')+path('M124 50V'+b+'H236V'+h,'none',jade,5)+
        dot(124,50,6,ink,paper)+dot(236,h,6,ink,paper)+pill(70,49,78,'学校',blue)+pill(294,h,79,'医院',rust)+
        grip(180,b,0,'y')+rect(45,167,68,25,paper,5)+txt(79,184,'100 米',ink,13)+line(39,166,39,194,ink,2);
      return [art,'绿色折线路程 '+d+' 米。红虚线是直线距离，约 '+Math.round(Math.hypot(4,town-2)*100)+' 米。桥位落在学校与医院所在街之间时，沿路绕行最少。'];
    },(i,x,y)=>[1+(y-22)/28],[['桥靠近学校',()=>[2]],['桥在街区最南端',()=>[7]]]);
  const travel=['公路','铁路','水运'];
  const freight=(q,mode)=>[q*100,700+q*45,1200+q*20][mode];
  add('交通运输与可达性','给一批货选运输方式','示意运价已含装卸。比较总运费之前，先拖动最迟到达时间，筛掉超时路线。',
    [['货量',1,40,16,' 吨'],['最长期限',6,54,24,' 小时'],['待核路线',0,2,2,n=>travel[n]]],(q,dest,mode)=>{
      const duration=[8,18,42],x=t=>65+t*4.9;
      const good=duration.map((t,i)=>t<=dest?freight(q,i):Infinity);
      const best=good.indexOf(Math.min(...good)),cost=freight(q,mode);
      const art=base()+repeat(3,i=>{
        const y=60+47*i;
        return tap(2,i,rect(8,y-23,344,44,i===mode?'#daece2':paper,7)+txt(34,y+4,travel[i])+
          line(65,y,x(duration[i]),y,good[i]<Infinity?jade:rust,10)+
          txt(343,y+4,freight(q,i)+' 元',ink,13,'end')+txt(69,y-10,duration[i]+' h',ink,11,'start'));
      })+line(x(dest),26,x(dest),179,ochre,2,'4 3')+grip(x(dest),20,1)+
        txt(180,203,'条长表示全程用时 · 黄钮为期限',ink,13);
      return [art,'所选'+travel[mode]+'共花 '+cost+' 元，'+(duration[mode]<=dest?'能按时运到。':'超过期限。')+
        (good[best]===Infinity?'三条路线都超时。':travel[best]+'在可按时到达的路线里运费最低。')+'示例中运量大时，固定费用可分摊。'];
    },(i,x)=>[,(x-65)/4.9],[['轻货急送',()=>[3,10,0]],['大宗货物',()=>[36,48,2]]]);
  add('行政区与地理分区','同一地点，两种分区','点选示意地图上的村镇，切换行政范围和流域范围。河流经过哪些地方，和哪些地方属于同一省，是两个问题。',
    [['地点',0,3,1,n=>'甲乙丙丁'[n]],['图层',0,2,0,n=>['行政区','流域','叠加'][n]]],(p,k)=>{
      const x=[88,254,82,263][p],y=[51,57,152,154][p];
      let art=base(paper)+rect(8,8,344,185,'#e4ecde',9);
      if(k!==0)art+=path('M8 8H352V85L222 116L150 91L8 114Z','#a9e3db')+
        path('M8 114L150 91L222 116L352 85V193H8Z','#efd3a9')+
        path('M31 34Q135 97 325 40M37 174Q170 119 315 174','none',blue,4)+
        path('M8 114L150 91L222 116L352 85','none',ochre,2.4,'6 4');
      if(k!==1)art+=path('M177 8V193','none',rust,3)+path('M8 97H177M177 104H352','none',rust,1.5,'5 4')+
        txt(40,28,'西省',rust)+txt(318,28,'东省',rust);
      art+=repeat(4,i=>tap(0,i,node([88,254,82,263][i],[51,57,152,154][i],'甲乙丙丁'[i],p===i)))+
        txt(180,212,k===0?'红实线为省界，红虚线为县界':k===1?'底色分流域，棕虚线为分水岭':'比较红色省界与棕色分水岭',ink,13);
      return [art,'示意图中'+'甲乙丙丁'[p]+'镇属于'+(x<177?'西省':'东省')+(y<100?'北县，位于北侧流域。':'南县，位于南侧流域。')+'同一流域可以跨过省界，选择边界要看研究目的。'];
    },()=>[],[['行政区',p=>[p,0]],['流域',p=>[p,1]],['两层叠加',p=>[p,2]]]);
  const factory=(x,y,s=1)=>group(x,y,rect(-19,-22,38,24,ice,2)+rect(-17,-35,7,23,ochre,2)+
    path('M-19-14L-4-25V-14L8-25V-14L19-25V-10H-19Z',blue)+repeat(3,i=>rect(-14+i*11,-8,6,7,jade,1)),s);
  add('产业区位与分工','把工厂放在货运线上','矿区与港口相距 300 千米。拖动工厂，分别比较原料较重和成品较重时的运输量。两段单位运费相同。',
    [['距矿区',0,300,170,' 千米',10],['外运原料',1,10,8,' 吨'],['外运成品',1,10,4,' 吨']],(d,a,b)=>{
      const x=30+d;
      const art=base(sky)+path('M0 64L22 17L50 59L69 37L103 94H0Z','#a48b72')+
        rect(0,90,360,128,mint)+rect(298,77,62,61,aqua,4)+path('M302 61H354L346 74H316Z',ink)+
        txt(38,121,'矿区')+txt(330,121,'港口')+line(30,94,x,94,ochre,7)+line(x,94,330,94,blue,7)+
        hand(0,factory(x,79)+grip(x,94,0))+pill(180,24,137,'工厂选址',ink)+
        rect(15,140,330,66,paper,7)+txt(26,165,'原料 '+a*d+' 吨千米',ochre,14,'start')+
        txt(26,192,'成品 '+b*(300-d)+' 吨千米',blue,14,'start')+
        rect(180,153,a*d*.05,12,ochre,4)+rect(180,180,b*(300-d)*.05,12,blue,4);
      return [art,'总周转量 = 吨数 × 各段运距后相加，为 '+(a*d+b*(300-d))+' 吨千米。'+(a===b?'两段吨数相同，移动工厂不改变合计。':a>b?'靠近矿区可缩短较重原料的运距。':'靠近港口可缩短较重成品的运距。')+'仅比较图中两段货流。'];
    },(i,x)=>[x-30],[['靠近矿区',()=>[20]],['靠近港口',()=>[280]],['调换吨数',(d,a,b)=>[d,b,a]]]);
  add('产业结构与协作','零件怎样汇到装配厂','同一批汽车需要两家企业按时供货。拖动期限，调整交货用时，看看哪个环节限制了发车时间。',
    [['车灯到货',1,10,4,' 天'],['座套到货',1,10,7,' 天'],['交付期限',4,14,10,' 天']],(a,b,d)=>{
      const done=Math.max(a,b)+3;
      let art=base()+repeat(2,i=>{
        const y=58+i*63;
        return factory(34,y,.7)+txt(34,y+18,i?'座套':'车灯')+arrow(62,y-3,151,79,i?blue:ochre,3)+
          pill(100,y-21,64,(i?b:a)+' 天',i?blue:ochre);
      });
      art+=factory(181,87,1.08)+txt(181,115,'装配 2 天')+arrow(212,78,284,78)+
        txt(247,63,'运 1 天')+house(310,83,1.35)+txt(309,110,'交付')+
        txt(180,150,'同时发货 · 两家全部到齐才能装配',ink,13)+
        rail(2,(d-4)/10,190)+line(26+(done-4)*30.8,169,26+(done-4)*30.8,209,rust,2);
      return [art,'最早交付用 '+Math.max(a,b)+' + 2 + 1 = '+done+' 天。'+(done>d?'超过期限 '+(done-d)+' 天。':'能按时交付。')+(a===b?'两种零件同时到。':'优先缩短'+(a>b?'车灯':'座套')+'的到货时间。')+'红线为交付日，黄钮为期限。'];
    },(i,x)=>[,,4+(x-26)/30.8],[['缩短车灯到货',(a,b)=>[a-2,b]],['缩短座套到货',(a,b)=>[a,b-2]]]);
  add('旅游资源与承载量','景区一天能接待多少人','示意景区要求每位游客乘车并预约入园。拖动班次数，比较交通能力和当天开放名额。',
    [['每日班次',1,10,5,' 班'],['开放名额',40,400,280,' 人',20],['申请人数',40,400,300,' 人',20]],(bus,open,vis)=>{
      const cap=Math.min(bus*40,open),served=Math.min(cap,vis);
      const art=base(sky)+sun(320,27,.7)+peak(27)+tree(66,130)+tree(284,109)+house(247,109,1.4)+
        repeat(bus,i=>carriage(27+34*i,138,.55))+pill(78,25,132,'每班 40 人',ink)+
        rect(0,150,360,68,pale)+txt(180,172,'运力 '+bus*40+' 人 · 开放名额 '+open+' 人')+rail(0,(bus-1)/9,195);
      return [art,'两项上限取较小值，最多 '+cap+' 人。可接待 '+served+' 人，还需另约 '+(vis-served)+' 人。'+(open<bus*40?'继续加车也不能突破开放名额。':'加车前还要看开放名额。')];
    },(i,x)=>[1+(x-26)*9/308],[['加开两班',b=>[b+2]],['开放减半',(b,d)=>[b,d/2]]]);

  add('地球形状的证据','地球看起来为什么这么圆','拖动放大倍数。赤道半径保持不变，只放大极半径与赤道半径的差值。数字取自本卡讲解。',
    [['差值放大',1,80,1,' 倍']],factor=>{
      const r=86,ry=r*(6378-21*factor)/6378;
      const art=starfield()+dot(110,96,r,'none','#ffd88f',1.4)+
        oval(110,96,r,ry,sea,ice,1.3)+repeat(3,i=>oval(110,96,23+i*19,ry,'none','#d1e8fcaa'))+
        repeat(5,i=>{const p=i*30-60;return line(110-r*cos(p),96-ry*sin(p),110+r*cos(p),96-ry*sin(p),ice,1)})+
        line(110,96,110,96-ry,gold,3)+line(110,96,196,96,gold,3)+dot(110,96,4,gold)+
        txt(276,36,'极半径约',ice)+txt(276,59,'6,357 千米',gold,17)+txt(276,94,'赤道半径约',ice)+
        txt(276,118,'6,378 千米',gold,17)+pill(276,156,128,factor===1?'原比例':'差值 × '+factor,ice,ink)+
        line(45,198,317,198,ice,3)+grip(45+272*(factor-1)/79,198,0);
      return [art,'两半径相差约 21 千米，约是赤道半径的 0.33%。'+(factor===1?'原比例下很难用肉眼分出差别。':'已夸大差值，不能量图求地球实际扁平程度。')];
    },(i,x)=>[1+79*(x-45)/272],[['原比例',()=>[1]],['放大差值',()=>[60]]]);
  add('天体系统的层次','月球跟随地球一起走','用俯视模型移动地球和月球，再切换观察范围。轨道近似圆形，大小、距离和时间没有按实物比例绘制。',
    [['地球位置',0,355,28,'°',5],['月球位置',0,355,65,'°',5],['观察范围',0,1,0,n=>n?'地月系':'太阳系局部']],(a,b,zoom)=>{
      const x=zoom?128:124+71*cos(a),y=zoom?109:109-65*sin(a);
      const mx=x+(zoom?73:26)*cos(b),my=y-(zoom?73:26)*sin(b);
      const art=starfield()+(zoom?'':oval(124,109,71,65,'none','#bfd0de99',1.5)+sun(124,109,1.05))+
        dot(x,y,zoom?73:26,'none',ice,1.4)+
        hand(0,dot(x,y,zoom?25:12,sea,ice,1.5)+oval(x-3,y+1,zoom?11:5,zoom?16:8,leaf)+dot(x,y,18,'transparent'),'xy')+
        hand(1,dot(mx,my,zoom?12:6,'#e5dfce')+dot(mx-2,my,zoom?4:2,'#bcb9b1')+dot(mx,my,15,'transparent'),'xy')+
        txt(289,35,zoom?'地月系':'太阳系局部',ice,16)+
        repeat(3,i=>tap(2,i?1:0,dot(254,73+i*37,[10,8,6][i],[gold,sea,'#e5dfce'][i])+txt(290,78+i*37,['太阳','地球','月球'][i],ice)))+
        txt(279,191,zoom?'地球的卫星':'点右侧切换',gold,13);
      return [art,zoom?'月球是地球的天然卫星。地球与月球共同组成地月系。':'地球属于太阳系，月球随地球一起绕太阳运行。图中只画出太阳系的一部分。'];
    },(i,x,y,[a,b,z])=>{
      const u=i==='0'?124:z?128:124+71*cos(a),v=i==='0'||z?109:109-65*sin(a);
      return moved(+i,(Math.atan2((v-y)*(i==='0'?71/65:1),x-u)/rad+360)%360);
    },[['太阳系局部',(a,b)=>[a,b,0]],['单看地月系',(a,b)=>[a,b,1]]]);
  add('月相与日月食','满月时为什么不总有月食','从侧面看满月前后。拖动月球穿过地球背后的阴影，改变轨道偏离程度。影区大小已夸大，图中只显示本影。',
    [['相对位置',-50,50,10,' 格'],['上下偏离',-50,50,20,' 格']],(along,off)=>{
      const x=263+along*.93,y=107+off,R=23-(x-160)*.064;
      const shadow=Math.abs(off)<R+10,full=Math.abs(off)+10<=R;
      const art=starfield()+sun(34,107,1.33)+repeat(3,i=>arrow(69,79+i*26,117,79+i*26,gold,1.5))+
        line(155,107,350,107,ice,1,'3 4')+line(204,y,336,y,'#a5c9db',1.2,'6 3')+
        dot(155,107,23,sea,ice)+path('M155 84A23 23 0 0 1 155 130Z','#235673')+
        dot(x,y,10,'#fff4d9',ice)+path('M155 84L360 97V117L155 130Z','#050f1cd9')+
        hand('moon',dot(x,y,10,'transparent',gold,1.6)+dot(x,y,22,'transparent'),'xy')+
        txt(45,157,'太阳',ice)+txt(151,157,'地球',ice)+txt(282,33,'月球轨迹',ice)+
        pill(180,194,240,full?'月球完全进入本影':shadow?'月球部分进入本影':'月球避开本影',ice,ink);
      return [art,shadow?'当太阳、地球、月球接近排成一线，地球的影子可遮住部分或整个可见月面。':'月球轨道面与地球公转轨道面有夹角。满月时月球可能从地影上方或下方经过。'];
    },(i,x,y)=>[(x-263)/.93,y-107],[['正好对齐',()=>[0,0]],['偏离本影',()=>[0,-44]]]);
  add('海陆分布','经纬格一样大，实地呢','比较两个经度跨度均为 30°、纬差均为 10° 的球面格子。把黄框拖向高纬，观察它在地球仪上的面积。',
    [['南界纬度',0,80,50,north,5]],p=>{
      const top=109-89*sin(p+10),bottom=109-89*sin(p),ratio=(sin(p+10)-sin(p))/sin(10);
      const box=lat=>{
        const a=89*cos(lat)*sin(15),b=89*cos(lat+10)*sin(15),u=109-89*sin(lat),v=109-89*sin(lat+10);
        return path('M'+(112-a)+' '+u+'H'+(112+a)+'L'+(112+b)+' '+v+'H'+(112-b)+'Z',lat?'#ffcc67b3':'#b4f5aeab',ice,1.1);
      };
      const art=starfield()+sphere(112,109,89)+box(0)+box(p)+
        line(52,(top+bottom)/2,112,(top+bottom)/2,gold,1.6,'4 3')+grip(52,(top+bottom)/2,0,'y')+
        txt(281,42,'相对面积',ice)+txt(280,75,round(ratio*100)+'%',gold,25)+
        rect(221,94,117,17,mint,4)+txt(279,131,'赤道附近',ice)+
        rect(221,146,117*ratio,17,gold,4)+txt(279,185,north(p)+' 起',ice,13);
      return [art,'按球形地球计算，这一格面积为赤道以北 0°～10° 同经差格子的 '+round(ratio*100)+'%。估算海陆比例应使用等面积格网，不能把每个经纬格等权计数。'];
    },(i,x,y)=>[Math.asin(clip((109-y)/89,-1,1))/rad-5],[['赤道附近',()=>[0]],['高纬地区',()=>[70]]]);
  const terrains=()=>path('M87 157L104 128L147 119L186 81L225 115L272 75L319 88L360 120V218H87Z',mint,leaf,2);
  add('季风与降水','追踪冬夏季风中的水汽','示意我国东部一段海陆剖面。切换冬夏季风，再拖动观测站，对照不同位置能否获得海洋水汽。',
    [['距海位置',0,10,3,' 格'],['主导风向',0,1,0,n=>n?'冬季风':'夏季风']],(n,winter)=>{
      const x=102+n*23;
      const art=base(sky)+rect(0,133,132,85,aqua)+terrains()+
        rect(0,134,99,84,aqua)+
        (winter?arrow(315,37,39,37,blue,4):arrow(27,28,310,28,blue,4))+
        (!winter?cloud(122,70,1.05)+rain(99,88,6)+cloud(232,63,.74)+rain(221,80,3):'')+
        txt(48,180,'海洋')+txt(297,183,'陆地')+line(102,146,332,146,ink,1.4,'4 4')+grip(x,146,0)+
        pill(212,197,219,winter?'陆地 → 海洋':'海洋 → 陆地',ink);
      return [art,winter?'示意冬季风主要从大陆吹来，通常较干燥。':'夏季风从海洋带入水汽。'+(n<4?'靠海一侧更容易获得海洋水汽。':'向内陆深入时，水汽输送还会受距离与山地阻挡影响。')+'当地实际雨量还需结合观测。'];
    },(i,x)=>[(x-102)/23],[['夏季风',n=>[n,0]],['冬季风',n=>[n,1]]]);
  const windNames=['北','东北','东','东南','南','西南','西','西北'];
  add('风向与天气观测','风从哪个方向来','在罗盘上拖动风的起点，或点方位名。比较同一观测站两段时间的风向与天气，按来向命名。',
    [['上午来向',0,7,1,n=>windNames[n]+'风'],['观测时段',0,1,0,n=>n?'午后':'上午']],(n,period)=>{
      const a=(n+period*2)%8,dx=sin(a*45),dy=-cos(a*45);
      const art=base(sky)+dot(113,109,103,paper)+dot(113,109,69,'none','#83afb2',1.5)+
        repeat(8,i=>{
          const u=sin(i*45),v=-cos(i*45);
          return tap(0,(i-period*2+8)%8,line(113+u*20,109+v*20,113+u*72,109+v*72,'#c8d9de',1.4)+
            dot(113+u*86,109+v*86,15,'transparent')+txt(113+u*86,114+v*86,windNames[i],a===i?rust:ink,13));
        })+arrow(113+dx*58,109+dy*58,113-dx*50,109-dy*50,blue,4)+
        hand(0,dot(113+dx*58,109+dy*58,10,gold,ink,2)+dot(113+dx*58,109+dy*58,16,'transparent'),'xy')+
        (period?cloud(292,60,1.28)+rain(270,83,6):sun(292,67,1.34))+
        pill(291,136,108,windNames[a]+'风',ink)+txt(291,180,period?'午后有雨':'上午晴');
      return [art,'示意记录中，风从'+windNames[a]+'方吹向'+windNames[(a+4)%8]+'方，叫'+windNames[a]+'风。风向表示风吹来的方向。'];
    },(i,x,y,[n,t])=>[(Math.round(Math.atan2(x-113,109-y)/(45*rad))+8-2*t)%8],[['上午',n=>[n,0]],['午后',n=>[n,1]]]);
  const weather=[28,31,21,24,34,28,19,26,25,25,34,29,30,31,28,28,22,27,35,34,30,19,28,31,22,20,29,28,33,27];
  add('天气与气候','一天的记录，能概括气候吗','示意站有一个月的逐日记录，另给出多年同月平均气温。拖动取样框，比较不同长度记录的结论。',
    [['选取日期',1,30,7,' 日'],['样本长度',0,2,0,n=>['一天','近七天','全月'][n]]],(n,k)=>{
      const width=[1,7,30][k],start=clip(n-width,0,30-width),data=weather.slice(start,start+width),avg=round(total(data)/width);
      const art=base()+rect(18+start*11,40,width*11,135,'#f6dfa9',5)+
        repeat(30,i=>tap(0,i+1,rect(18+i*11,40,11,132,'transparent')+rect(20+i*11,165-(weather[i]-15)*6,7,(weather[i]-15)*6,i===n-1?jade:aqua,2)))+
        line(14,93,350,93,rust,2,'6 4')+
        txt(180,24,'红虚线 · 多年同月平均 27 ℃',rust)+
        txt(180,207,'样本平均 '+avg+' ℃',ink,15)+grip(24+(n-1)*11,179,0);
      return [art,'取第 '+(start+1)+'～'+(start+width)+' 日，平均 '+avg+' ℃。其中第 '+n+' 日为 '+weather[n-1]+' ℃。一日或一个月的异常不能单独代表当地多年气候。'];
    },(i,x)=>[1+(x-24)/11],[['一天',n=>[n,0]],['连续七天',n=>[n,1]],['整月',n=>[n,2]]]);
  add('气候变化与长期趋势','逐年起伏与长期趋势','连续 30 个示意年采用同一基准。拖动窗口，比较短区间与较长区间端点差值，再看前后十年的均值。',
    [['区间末年',5,30,23,' 年'],['最多取年数',5,30,10,' 年']],(n,length)=>{
      const t=weather.map((v,i)=>round((v-27)*.05+.04*i-.55));
      const end=n-1,start=Math.max(0,end-length+1),y=v=>105-v*65,x=i=>29+10.5*i;
      const first=round(total(t.slice(0,10))/10),last=round(total(t.slice(20))/10);
      const art=base()+rect(x(start)-4,30,x(end)-x(start)+8,148,'#ffedbf',5)+
        repeat(3,i=>line(24,y(i-1),338,y(i-1),'#a0b7b7',1,'4 3')+txt(13,y(i-1)+4,i-1,ink,12))+
        path('M'+t.map((v,i)=>x(i)+' '+y(v)).join('L'),'none',blue,2)+
        line(x(0),y(first),x(9),y(first),jade,4)+line(x(20),y(last),x(29),y(last),jade,4)+
        dot(x(start),y(t[start]),5,rust)+grip(x(end),y(t[end]),0)+txt(180,21,'距平 / ℃ · 绿线为十年平均')+
        txt(180,202,'第 '+(start+1)+' 年 → 第 '+(end+1)+' 年 · '+sign(t[end]-t[start])+' ℃');
      return [art,'最初十年平均距平 '+first+' ℃，最后十年为 '+last+' ℃。短期可能下降，长期比较仍可看到升温。示意数列不代表全球实际观测。'];
    },(i,x)=>[1+(x-29)/10.5],[['短期下降',()=>[22,5]],['看全段',()=>[30,30]]]);

  const field=(x,y,w,h)=>rect(x,y,w,h,'#dec061',3)+repeat(4,i=>line(x+4,y+4+i*(h-8)/3,x+w-4,y+4+i*(h-8)/3,'#b08739',1));
  add('农业区位','给一块试验田匹配作物','切换示意作物，再调整可用水量和生长期。已假设地块平坦，水量单位是覆盖田地的等效水深。',
    [['供水量',200,1000,650,' 毫米',50],['适温日数',60,210,145,' 天',5],['试种方案',0,1,0,n=>n?'耐旱作物乙':'喜湿作物甲']],(water,days,k)=>{
      const needs=k?[350,105]:[750,140],checks=[water>=needs[0],days>=needs[1]];
      const art=base(sky)+sun(320,28,.72)+cloud(36,31,.74)+
        rect(0,113,360,105,mint)+field(16,138,220,66)+rect(244,120,104,98,aqua,7)+
        repeat(2,i=>{
          const y=40+i*50,v=i?days:water,m=i?210:1000;
          return txt(57,y+5,i?'日数':'水量')+rect(93,y-9,201,18,paper,6)+
            rect(93,y-9,v/m*201,18,checks[i]?jade:ochre,6)+
            line(93+needs[i]*201/m,y-16,93+needs[i]*201/m,y+16,rust,2)+grip(93+v/m*201,y,i);
        })+pill(130,173,180,checks.every(Boolean)?'两项均达标':'仍有条件不足',ink);
      return [art,'示例需求至少 '+needs[0]+' 毫米、'+needs[1]+' 天。'+(checks.every(Boolean)?'水热两项达标，实际种植还需核实土壤和市场。':
        [!checks[0]?'缺水 '+(needs[0]-water)+' 毫米':'',!checks[1]?'适温日数少 '+(needs[1]-days)+' 天':''].filter(Boolean).join('，')+'。')+'红线为各项要求。'];
    },(i,x)=>moved(+i,(x-93)*(i==='0'?1000:210)/201),[['换耐旱方案',(w,d)=>[w,d,1]],['换喜湿方案',(w,d)=>[w,d,0]]]);
  add('地形与土地利用','把地块移到坡地和谷底','拖动黄色地块。比较土地平整程度、离水源远近和林地保护范围，判断是否值得继续调查。',
    [['候选地块',0,4,2,n=>'甲乙丙丁戊'[n]],['供水渠',0,1,0,n=>n?'有支渠':'无支渠']],(i,canal)=>{
      const names=['陡坡林地','低丘缓坡','河谷平地','山麓平地','陡坡林地'],x=42+i*69;
      const art=base(sky)+path('M0 23L64 91L110 127L149 148H264L290 111L360 21V218H0Z',mint,leaf,2)+
        repeat(4,j=>tree(12+j*16,35+17*j,.55)+tree(348-j*16,38+20*j,.55))+
        field(155,138,46,11)+rect(202,132,16,86,aqua,2)+
        (canal?path('M210 148H113V121M210 148H259','none',blue,4):'')+
        repeat(5,j=>tap(0,j,dot(42+69*j,[68,114,127,129,71][j],12,paper,ink,1)+txt(42+69*j,[73,119,132,134,76][j],'甲乙丙丁戊'[j])))+
        line(x,181,x,[82,128,141,143,85][i],ochre,2,'5 4')+grip(x,187,0)+
        pill(181,25,150,names[i],ink);
      return [art,i===0||i===4?'陡坡林地。开垦会增加水土流失风险，优先保留林地。':i===2?'谷底平坦，靠近水源。还要查看洪水风险和土壤。':
        (i===1?'低丘缓坡要考虑保土措施。':'山麓平坦，还要核实土层。')+(canal?'有供水支渠，可进一步核对供水量。':'图中没有支渠到达，不能据直线距离认定已有灌溉。')];
    },(i,x)=>[(x-42)/69],[['显示支渠',n=>[n,1]],['收起支渠',n=>[n,0]]]);
  const landBlock=(i,k)=>{
    const x=16+i%8*41,y=17+Math.floor(i/8)*36;
    return rect(x,y,39,34,['#9dcd9f','#f2d582','#8abed0','#d7ccc1'][k],3)+
      [tree(x+19,y+30,.78),field(x+3,y+4,32,25),line(x+5,y+17,x+34,y+17,ice,2),house(x+19,y+28,.77)][k];
  };
  add('土地利用变化','同一地点，哪些地块变了','拖动时间分隔线，左侧显示后期，右侧保留原状。每格 1 公顷，图幅、季节和比例尺相同。',
    [['显示后期',0,8,4,' 列'],['方案',0,1,0,n=>n?'绕开保护区':'沿路扩耕']],(n,k)=>{
      const before=[0,0,0,0,2,0,0,0,0,0,1,1,2,3,0,0,0,1,1,1,2,3,3,0,0,0,1,1,2,1,1,1];
      const converted=k?[24,25,14]:[0,1,8,9,25,14];
      const shown=converted.filter(i=>i%8<n);
      const art=base()+repeat(32,i=>landBlock(i,shown.includes(i)?1:before[i]))+
        path('M14 13H97V90H14Z','none',rust,2.8,'5 4')+line(15+n*41,8,15+n*41,169,ink,2.5)+grip(15+n*41,92,0)+
        txt(18,193,'后期',ink,14,'start')+txt(342,193,'原状',ink,14,'end')+
        pill(180,188,191,'已看到 '+shown.length+' 格转为耕地',ink);
      return [art,'红虚线标出保护区。'+(n<8?'先拖到最右，核对全部变化。':'林地转为耕地 '+shown.length+' 公顷，其中 '+shown.filter(i=>[0,1,8,9].includes(i)).length+' 公顷落在保护区。')+'实际判读还需核查影像日期与地面记录。'];
    },(i,x)=>[(x-15)/41],[['看原状',()=>[0]],['看后期',()=>[8]],['换方案',(_,k)=>[8,1-k]]]);
  add('城乡规划与用地','加楼层还是扩占地','示意建筑每层一样大，单个地块 100 平方米。拖屋顶加层，用横向黄钮改变底面，比较地面空地。',
    [['占地块数',1,6,3,' 块'],['楼层',1,8,4,' 层']],(n,h)=>{
      const w=n*29,x=26,y=177-17*h;
      const art=base(sky)+sun(309,58,.77)+rect(0,156,360,62,mint)+
        repeat(6,i=>rect(26+i*29,179,28,18,pale,2))+
        repeat(h,i=>group(x,161-i*17,rect(0,0,w,16,'#f7e7b9')+repeat(n,j=>rect(7+j*29,3,15,10,blue,1))))+
        path('M'+x+' '+y+'l16-9h'+w+'l-16 9Z',ochre)+path('M'+(x+w)+' '+y+'l16-9v'+(h*17)+'l-16 9Z','#be925c')+
        grip(x+w/2,y,1,'y')+grip(x+w,187,0)+
        pill(278,113,132,'占地 '+100*n+' m²',ink)+pill(278,148,132,'楼面 '+n*h*100+' m²',jade)+
        txt(278,197,'空地 '+(600-100*n)+' m²');
      return [art,'本地块共 600 平方米。楼面合计 '+n*100+' × '+h+' = '+n*h*100+' 平方米。占地相同，加层不会直接挤占地面空地。'];
    },(i,x,y)=>i==='0'?[(x-26)/29]:[,(177-y)/17],[['低层铺开',()=>[6,2]],['少占地加层',()=>[2,6]]]);
  add('地表形态的外力作用','堆出黄土，切出沟谷','把模型分成两个阶段，先用风搬运的细颗粒堆出一层黄土，再让流水下切。黄钮控制下切深度。',
    [['黄土厚度',4,12,9,' 格'],['下切程度',0,10,4,n=>n*10+'%']],(depth,k)=>{
      const y=176-depth*10,bottom=y+depth*k;
      const art=base(sky)+sun(313,31,.8)+
        rect(0,176,360,42,'#776752')+repeat(depth,i=>rect(0,166-10*i,360,10,i%2?'#ddb06d':'#eac38c'))+
        path('M'+(170-8*k)+' '+y+'L167 '+bottom+'H189L'+(192+8*k)+' '+y+'Z',sky)+
        line(170-8*k,y,192+8*k,y,ochre,1.4,'5 4')+
        line(163,bottom,193,bottom,aqua,6)+grip(178,bottom,1,'y')+
        (k===0?repeat(3,i=>arrow(22,16+i*11,132+i*18,16+i*11,ochre,2)):cloud(110,21)+rain(92,35,6))+
        txt(178,205,'基岩',paper)+txt(58,162,'黄土层',ink);
      return [art,'原厚度 '+depth+' 格，下切 '+round(depth*k/10)+' 格。'+(k?'风成黄土的堆积与后来的流水侵蚀是两个过程。虚线表示原地表。':'细颗粒长期沉积形成黄土层，尚未被图中的流水切开。')];
    },(i,x,y,[d])=>[,(y-176+10*d)/d],[['只看堆积',()=>[8,0]],['再看下切',d=>[d,7]]]);
  add('板块运动','读板块交界两侧的箭头','拖时间钮观察两侧相对运动，再切换碰撞、张裂与错动。剖面是运动方式示意，不能据此预报地震。',
    [['相对位移',0,10,5,' 格'],['运动方式',0,2,0,n=>['相向挤压','背向张裂','沿界错动'][n]]],(n,k)=>{
      let art=base(sky);
      if(k===2)art+=rect(20,12,159,146,mint,8)+rect(181,12,159,146,sand,8)+
        line(30,85-4*n,179,85-4*n,blue,7)+line(181,85+4*n,330,85+4*n,blue,7)+
        arrow(87,127,87,38,ink,4)+arrow(269,38,269,127,ink,4)+line(180,12,180,158,rust,3,'4 4');
      else{
        const r=k?n*3:0,h=k?0:n*6;
        art+=rect(0,118,360,48,'#cb7445')+
          path('M0 83H111L155 '+(83-h*.52)+'L180 '+(83-h)+'L204 '+(83-h*.52)+'L252 83H360V127H0Z',sand,ochre)+
          (k?path('M'+(180-r)+' 83L180 129L'+(180+r)+' 83Z',aqua)+line(180,36,180,144,rust,1.7,'4 4'):line(180,83-h,180,137,rust,2,'4 3'))+
          (k?arrow(145,103,51,103,ink,4)+arrow(215,103,309,103,ink,4):arrow(48,103,132,103,ink,4)+arrow(312,103,228,103,ink,4));
      }
      art+=rail(0,n/10)+pill(69,23,105,k===2?'俯视':'侧视',ink);
      return [art,['两侧相互靠近。大陆板块碰撞时，岩层可被挤压抬升。','两侧背向移动，交界带可逐渐张裂。','地块沿边界相对滑动，原来连在一起的蓝色标线发生错位。'][k]+'板块内部也可能发生地震。'];
    },(i,x)=>[10*(x-26)/308],[['碰撞',n=>[n,0]],['张裂',n=>[n,1]],['错动',n=>[n,2]]]);
  add('我国地势与区域差异','先分干湿，再看热量和地势','将示意地点的自然条件逐层展开。三项都是线索，不能单凭一条等值线画出四大地理区域。',
    [['示意地点',0,3,1,n=>'甲乙丙丁'[n]],['查看线索',1,3,2,n=>n+' 项']],(p,k)=>{
      const zone=['北方地区','南方地区','西北地区','青藏地区'][p],wet=['半湿润','湿润','干旱','不同地段有差异'][p];
      const art=base(sky)+sun(324,29,.68)+
        (k>2&&p===3?peak(26):rect(0,145,360,73,[sand,mint,'#dfbf8b','#b2c6bb'][p]))+
        (p===1?cloud(260,51)+rain(237,72,6):'')+
        (k===3&&p!==3?repeat(p===2?2:5,i=>tree(197+28*i,185-i%2*21,p===2?.49:.83)):'')+
        repeat(3,i=>rect(16,12+i*53,162,48,i<k?paper:'#f2f8f39a',6)+
          txt(97,30+i*53,['水分','温度','地形'][i],blue,12)+
          txt(97,51+i*53,i>=k?'待展开':[wet,['冬季偏冷','冬季较暖','温差较大','高寒'][p],['东部平原','东部低丘','内陆盆地','高原'][p]][i]))+
        line(46,192,153,192,ink,4)+grip(46+(k-1)*53.5,192,1);
      return [art,k<3?'先记录已知线索，拖动黄钮补全温度和地形，再判断更符合哪一地区。':'更符合'+zone+'的典型条件。'+['注意冬季气温和水分。','温暖湿润与丘陵地形可以同时出现。','受海陆位置和地形影响，干旱是突出线索。','气温偏低与海拔高密切相关。'][p]];
    },(i,x)=>[,1+(x-46)/53.5],[['补全线索',p=>[p,3]],['换一地',p=>[(p+1)%4,1]]]);
  add('区域位置','换参照物，重说海陆位置','横拖定位点，在亚洲大陆与太平洋之间切换参照对象。方位关系示意，不表示国界和海岸轮廓。',
    [['观察点',0,2,1,n=>['亚洲内陆','大陆东岸','太平洋'][n]],['参照物',0,1,1,n=>n?'太平洋':'亚洲大陆']],(n,k)=>{
      const x=58+n*117,u=k?292:58;
      const art=base('#b4ddea')+rect(0,0,190,218,mint)+line(190,0,190,218,blue,4)+compass(318,33)+
        txt(75,36,'亚洲大陆',jade)+txt(263,75,'太平洋',blue)+
        (x!==u?arrow(u,112,x,112,rust,3):'')+dot(u,112,6,ink)+grip(x,112,0)+
        txt(58,151,'内陆')+txt(172,151,'东岸')+txt(291,151,'海洋')+
        pill(180,190,277,'西 ←      上北下南      → 东',ink);
      return [art,x===u?'观察点与参照点重合，换一个参照或移动观察点。':'观察点在参照点的'+(x>u?'东侧。':'西侧。')+'同一海陆位置可以描述为亚洲东部，也可说位于太平洋西岸，取决于参照对象。'];
    },(i,x)=>[(x-58)/117],[['从大陆看',()=>[1,0]],['从海洋看',()=>[1,1]]]);

  add('自然资源与储量','矿产储量和年产量分开看','两处示意矿区已探明可采储量不同。拖动年产量，观察在没有新增探明量时，估算还能开采多少年。',
    [['甲年产量',1,10,8,' 万吨'],['乙年产量',1,10,3,' 万吨'],['推算时长',0,10,4,' 年']],(a,b,t)=>{
      const art=base(sky)+repeat(2,i=>{
        const n=i?b:a,stock=i?90:120,remaining=Math.max(0,stock-n*t),x=i?189:12;
        return rect(x,70,159,143,sand,7)+
          repeat(12,j=>line(x+7,81+10*j,x+151,81+10*j,ochre,.6,'3 4'))+
          rect(x+9,207-stock,88,stock,'#eddac4',4)+rect(x+9,207-remaining,88,remaining,ink,4)+
          rect(x+114,207-n*12,27,n*12,blue,3)+grip(x+127,207-n*12,i,'y')+
          txt(x+79,22,(i?'乙矿':'甲矿')+' · '+stock+' 万吨')+txt(x+79,46,'余 '+remaining+' 万吨',blue);
      });
      return [art,'深色柱表示剩余储量，蓝柱表示年产量，单位和比例尺不同。初始储量 ÷ 年产量，甲约 '+round(120/a)+' 年，乙约 '+round(90/b)+' 年。假定按固定速率采至用尽。'];
    },(i,x,y)=>moved(+i,(207-y)/12),[['同样年产量',()=>[5,5]],['调换快慢',(a,b)=>[b,a]]]);
  const fish=(x,y,s=1,c=gold)=>group(x,y,path('M-12 0L-21-7V7Z',c,ink)+oval(0,0,13,7,c,ink)+dot(7,-1,1.7,ink),s);
  add('可再生资源','鱼群每年能补回多少','示意水域年初 30 群。按今年净补充量和捕捞量，估算年末数量。模型只讨论一年。',
    [['净补充量',0,12,7,' 群'],['捕捞量',0,18,12,' 群']],(s,g)=>{
      const end=30+s-g;
      const art=base('#b9e2ed')+rect(0,51,360,120,sea)+cloud(61,27,.85)+
        repeat(end,i=>fish(29+i%9*38,66+21*Math.floor(i/9),.67,i>=30?mint:gold))+
        pill(237,25,201,'年末还有 '+end+' 群',ink)+rail(1,g/18,195);
      return [art,'年末 = 30 + '+s+' − '+g+' = '+end+' 群。'+(g>s?'捕捞超过净补充，数量下降。可再生资源也可能被过度利用。':g===s?'今年净补充恰好抵消捕捞。':'净补充多于捕捞，数量增加。')+'下一年补充量还需重新观测。'];
    },(i,x)=>[,18*(x-26)/308],[['停止捕捞',s=>[s,0]],['补充与捕捞相等',s=>[s,s]]]);
  add('资源利用与生态修复','治理面积就是恢复面积吗','一格代表 1 公顷。初期 12 格退化。点选治理成效，改变新增退化量，比较治理投入和净减少量。',
    [['治理面积',1,12,8,' 公顷'],['治理后恢复率',0,2,1,n=>['未恢复','约一半','全部'][n]],['新增退化',0,8,4,' 公顷']],(managed,rate,loss)=>{
      const gain=Math.floor(managed*rate/2),remain=12-gain+loss;
      const art=base()+repeat(24,i=>{
        const x=15+i%6*55,y=15+Math.floor(i/6)*38,ok=i<gain||i>=12+loss;
        return rect(x,y,51,35,ok?mint:i<12?sand:'#ecaa93',4)+(ok?tree(x+25,y+31,.76):'')+
          (i<managed?path('M'+x+' '+y+'h51v35h-51Z','none',blue,2):'')+
          (i>=12&&!ok?txt(x+25,y+23,'新',rust):'');
      })+grip(15+((managed-1)%6)*55+49,32+Math.floor((managed-1)/6)*38,0,'xy')+
        txt(180,193,'蓝框是治理地块 · 绿色是当前未退化地块',ink,13);
      return [art,'按整格取已恢复 '+gain+' 公顷。期末退化 '+remain+' 公顷，比期初'+(remain>12?'增加 '+(remain-12):remain<12?'减少 '+(12-remain):'变化 0')+' 公顷。治理后未恢复的地块仍算退化。'];
    },(i,x,y)=>[clip(Math.floor((x-15)/55)+1,1,6)+(y>52?6:0)],[['尚未恢复',n=>[n,0]],['恢复一半',n=>[n,1]],['全部恢复',n=>[n,2]]]);
  add('灾害风险','同一场洪水，哪些房屋受影响','示意剖面中黄钮是河流水位。把房屋移到地势较高的地块，比较同一水位下的暴露情况。不能用于实际避险。',
    [['水位',0,10,6,' 格'],['低地房屋',0,6,4,' 座']],(level,n)=>{
      const y=175-level*11;
      const art=base(sky)+cloud(55,23,.85)+rain(33,37,5)+path('M0 69H155V138H288V175H360V218H0Z',sand)+
        repeat(6-n,i=>house(16+i*24,69,.81))+repeat(n,i=>house(165+i*22,138,.8))+
        rect(level>=10?0:level>=4?155:288,y,level>=10?360:level>=4?205:72,175-y,'#329fc9b8')+
        line(10,y,340,y,blue,1.6,'5 4')+grip(327,y,0,'y')+
        pill(175,195,262,'地块进水的房屋 '+(level===10?6:level>=4?n:0)+' / 6',ink);
      return [art,'同一水位下，地块高程和房屋位置会影响暴露数量。实际损失还与建筑、持续时间等有关，图中间距与水位均为假设。'];
    },(i,x,y)=>[(175-y)/11],[['集中在低处',n=>[n,6]],['移至高地',n=>[n,0]]]);
  add('生物栖息地与保护','两次调查能否直接比较','同一片示意海湾，点选不同调查范围，再比较每次实际记录到的种类。不同颜色是不同种类。',
    [['调查时点',0,1,0,n=>n?'第二次':'第一次'],['取样范围',0,2,0,n=>['近岸','外湾','两区'][n]]],(t,k)=>{
      const a=t?[1,1,1,2,2,2]:[0,1,1,2,2,2],b=t?[0,0,1,3,3,3]:[1,1,1,3,3,3];
      const count=(u,v)=>new Set(k===0?u:k===1?v:[...u,...v]).size;
      const art=base(aqua)+path('M0 0H360V40Q155 23 0 48Z',sand)+tree(39,37,.8)+
        repeat(2,i=>tap(1,i,rect(14+i*170,53,161,121,k===i||k===2?blue:'#8dc7d2',8)+
          repeat(6,j=>fish(47+i*170+j%3*47,83+35*Math.floor(j/3),.89,[paper,gold,mint,'#fa877b'][(i?b:a)[j]]))+
          txt(95+i*170,157,i?'外湾':'近岸',k===i||k===2?paper:ink)))+
        pill(180,196,239,'当前样区记录到 '+count(a,b)+' 种',ink);
      return [art,'同一范围比较，'+(k===2?'两次全湾都记录到 4 种，但分布有变化。':k===0?'近岸从 3 种降至 2 种。只看近岸会漏掉外湾的物种。':'外湾从 2 种增至 3 种，不能据此说整个海湾的种类增加。')+'实测还要保持季节和方法可比。'];
    },()=>[],[['第一次',(_,k)=>[0,k]],['第二次',(_,k)=>[1,k]],['查看全湾',t=>[t,2]]]);
  add('专题地图与统计图表','合并的类别还能拆开吗','100 格代表示意区总面积。拖动山地与高原之间的界线，查看合并两类后，能从图上读出什么。',
    [['山地占比',5,55,35,'%',5],['图例',0,1,0,n=>n?'合并图':'分项图']],(m,k)=>{
      const art=base()+repeat(100,i=>rect(15+(i%10)*18,19+Math.floor(i/10)*18,16,16,
        i<60?(i<m||k?'#926349':'#e6b76c'):mint,3))+
        line(218,38,218,178,ink,3)+grip(218,178-(m-5)*2.8,0,'y')+
        (k?pill(291,62,114,'两类共 60%',ochre):txt(293,54,'山地 '+m+'%',ochre)+txt(293,92,'高原 '+(60-m)+'%',ochre))+
        txt(293,140,'其他 40%',jade)+txt(293,187,'每格 1%',ink,13);
      return [art,k?'即使拖动黄钮，合并色块仍占 60%。只从合并图不能确定山地和高原各占多少。':'高原比重 = 60% − '+m+'% = '+(60-m)+'%。换成合并图再移动分界比较。'];
    },(i,x,y)=>[5+(178-y)/2.8],[['分开',m=>[m,0]],['合并',m=>[m,1]]]);
  add('发展水平与国际贸易','追踪进口和出口的分母','以示意经济体甲为中心，点选贸易伙伴或切换货流方向。箭头指向收货地，数值是同一年的货值。',
    [['贸易方向',0,1,0,n=>n?'出口去向':'进口来源'],['合作方',0,2,1,n=>'乙丙丁'[n]],['乙方货值',10,90,50,' 亿元',5]],(dir,i,amount)=>{
      const v=dir?[amount,25,65]:[amount,55,15],sum=total(v);
      const art=base()+repeat(3,j=>{
        const x=272,y=36+j*69;
        return tap(1,j,(dir?arrow(75,107,x-20,y,blue,1+v[j]/18):arrow(x-20,y,75,107,blue,1+v[j]/18))+
          node(x,y,'乙丙丁'[j],j===i)+txt(322,y+4,v[j],ink)+dot(288,y,27,'transparent'));
      })+node(58,107,'甲',true)+txt(21,24,dir?'出口':'进口',ink,15,'start')+
        line(19,188,153,188,ink,3)+grip(19+(amount-10)*134/80,188,2)+txt(92,166,'乙方货值',ink,13);
      return [art,'甲的'+(dir?'出口总额':'进口总额')+'为 '+sum+' 亿元，'+(dir?'销往':'来自')+'乙丙丁'[i]+'方的比重约 '+round(v[i]*100/sum)+'%。切换方向后，合计和分母也要重算。'];
    },(i,x)=>[,,10+(x-19)*80/134],[['查进口',()=>[0]],['查出口',()=>[1]]]);

  add('文化景观的形成','坡屋顶和架空层各有什么用','调整示意民居的屋顶坡度和底层高度，再切换雨季情景。把观察到的建筑形式和可能的用途分开记录。',
    [['屋顶升高',1,6,4,' 格'],['架空层',0,4,2,' 格'],['环境情境',0,1,1,n=>n?'雨季':'晴天']],(pitch,height,raining)=>{
      const y=187-height*13,top=y-48-9*pitch;
      const art=base(sky)+(raining?cloud(54,31,1.1)+rain(32,49,6)+rain(31,69,6)+cloud(296,43)+rain(275,59,5):sun(305,38,1.05))+
        rect(0,178,360,40,mint)+tree(44,182,1.28)+tree(309,188,1.67)+
        repeat(5,i=>rect(102+35*i,y,6,190-y,ochre))+
        rect(94,y-48,159,48,'#e8c296',4)+repeat(5,i=>line(96,y-40+i*8,250,y-40+i*8,'#b78655',1))+
        repeat(2,i=>rect(115+i*87,y-35,27,22,blue,3)+line(128+i*87,y-34,128+i*87,y-14,ice,2))+
        rect(162,y-37,28,37,ochre,2)+rect(84,y-4,178,7,'#805336',2)+
        path('M75 '+(y-48)+'L175 '+top+'L274 '+(y-48)+'Z','#ac593a','#753e29',2)+
        (raining?arrow(165,top-4,84,y-56,blue,2.4)+arrow(184,top-4,266,y-56,blue,2.4)+rect(0,168,360,50,'#3dabc895'):'')+
        grip(175,top,0,'y')+grip(251,y,1,'y')+txt(175,211,'民居结构示意');
      return [art,(raining?(y>168?'示意积水高过地板。':'地板高于示意积水。'):'晴天能看清民居的底层和屋顶。')+
        '坡屋顶便于排水，架空结构有助于通风、防潮。判断具体民居的成因还要找材料、习俗和历史记录。'];
    },(i,x,y,[p,h])=>i==='0'?[(139-h*13-y)/9]:[,(187-y)/13],[['晴天',(p,h)=>[p,h,0]],['雨季',(p,h)=>[p,h,1]]]);
  add('遥感判读与地面核实','把河岸影像和地面记录对齐','在同一河段拖动黄色样点。比较两期模拟影像和地面记录，检查蓝色增加能否说明河岸被永久冲走。',
    [['样点横坐标',0,12,6,' 格'],['观测条件',0,2,0,n=>['常水位','高水位','退水复查'][n]]],(n,t)=>{
      const edge=t===1?8:t===2?5:4,wet=n<=edge;
      const art=base()+repeat(13*6,j=>{
        const x=j%13,y=Math.floor(j/13),delta=[1,0,0,0,-1,1][y],water=x<=edge+delta;
        return rect(10+x*16,13+y*27,16,27,water?['#47889b','#5495a2','#3f8a9c'][j%3]:['#83ae77','#afd099','#d0bd81','#72a877'][j%4]);
      })+line(11,80,218,80,paper,1.5,'4 4')+grip(18+n*16,80,0)+
        rect(228,13,120,162,sky,7)+txt(288,35,'地面记录')+
        (wet?rect(228,92,120,83,aqua,3)+repeat(4,i=>line(240,111+i*14,329,111+i*14,ice,1.5,'8 5')):
          rect(228,133,120,42,sand,3)+tree(261,138,1.3)+tree(316,142,.9))+
        txt(288,61,wet?'水面':'裸地和植被',ink,13)+txt(179,201,'同一观察线 · 黄钮标出取样点');
      return [art,'第 '+n+' 格此时为'+(wet?'水面。':'陆地。')+
        (t===1?'高水位时的可见水面扩大，需等水位回落再比较。':t===2?'复查可见水边线仍有差异。判断侵蚀还需核实相同水位、地面形态等条件。':'先记录原有水边线，再看以后两期。')];
    },(i,x)=>[(x-18)/16],[['常水位',n=>[n,0]],['高水位',n=>[n,1]],['退水复查',n=>[n,2]]]);
  add('国际组织与合作','给一个组织找两个坐标','示意资料分为活动范围、发起成员两栏。拖动黄点，同时按两个维度归类，再换一组资料。',
    [['活动范围',0,1,0,n=>n?'全球性':'区域性'],['组织性质',0,1,1,n=>n?'非政府':'政府间'],['资料',0,3,0,n=>'甲乙丙丁'[n]]],(a,b,k)=>{
      const scope=k%2,kind=Math.floor(k/2);
      const art=base()+pill(180,21,316,(scope?'成员遍及世界各地':'成员来自同一区域')+' · '+(kind?'民间团体自愿组成':'各国政府依协议建立'),ink)+
        txt(145,61,'区域性')+txt(273,61,'全球性')+txt(48,106,'政府间')+txt(48,172,'非政府')+
        repeat(4,i=>rect(84+i%2*128,73+66*Math.floor(i/2),123,61,[mint,'#b2d6d6','#e9d197','#d4c0da'][i],9))+
        hand('org',dot(145+a*128,103+b*66,19,gold,ink,2)+txt(145+a*128,108+b*66,'甲乙丙丁'[k]),'xy');
      return [art,a===scope&&b===kind?'两个维度都吻合。换一份资料，看看活动范围相同的组织是否一定由相同类型的成员组成。':
        '回看'+(a!==scope?'成员来自哪些地区':'是谁发起组成')+'。范围看区域或全球，性质看政府间协议或民间联合。'];
    },(i,x,y)=>[x<210?0:1,y<136?0:1],[['换资料',(a,b,k)=>[a,b,(k+1)%4]]]);
  add('太空探测与地球观测','改变分辨率，辨认月面细节','示意探测器在不同距离拍摄同一片月面。拖动取景点，比较同样像素数时能分清的细节与覆盖范围。',
    [['取景位置',1,9,5],['观察范围',0,2,0,n=>['大范围','局部','近距离'][n]]],(n,k)=>{
      const x=15+n*15,windowWidth=[90,54,24][k],start=clip(x-windowWidth/2,13,168-windowWidth);
      const shade=(u,v)=>{
        const d=Math.hypot(u-91,v-90),d2=Math.hypot(u-111,v-74),d3=Math.hypot(u-43,v-114);
        const r=d2<9?d2/9:d3<15?d3/15:d/28;
        return r<.78?'#6f8090':r<1?'#d3dde2':'#a3aeb2';
      };
      let art=starfield()+rect(12,36,156,136,'#a3aeb2',6)+
        [[91,90,28],[111,74,9],[43,114,15]].map(([x,y,r])=>dot(x,y,r,'#d3dde2')+dot(x,y,r*.78,'#6f8090')).join('')+
        path('M'+start+' '+(90-windowWidth/2)+'h'+windowWidth+'v'+windowWidth+'h-'+windowWidth+'Z','none',gold,2)+
        repeat(144,j=>rect(190+13*(j%12),25+13*Math.floor(j/12),13,13,shade(start+(j%12+.5)*windowWidth/12,90+(Math.floor(j/12)-5.5)*windowWidth/12)))+
        line(30,194,150,194,ice,3)+grip(x,194,0)+txt(88,22,'原始地形示意',ice,13)+txt(267,205,'12 × 12 像素',ice,13);
      return [art,'每个像素覆盖 '+windowWidth/12+' 格宽。缩小取景范围后，细小坑缘更容易分辨，但同一次拍摄可见的区域缩小。右图采用像素中心取样。'];
    },(i,x)=>[(x-15)/15],[['远观',n=>[n,0]],['近看',n=>[n,2]]]);
  add('地理调查与比较','会分类和实际分类是一回事吗','两项示意调查各收到 20 份答卷。移动黄钮，检查把未回答者也算进分母，会怎样影响结果。',
    [['调查问题',0,1,0,n=>n?'上周有分类':'知道方法'],['分母选择',0,1,0,n=>n?'有效回答':'全部问卷']],(i,valid)=>{
      const yes=i?8:15,total=i?16:18,den=valid?total:20;
      const art=base()+repeat(20,j=>{
        const x=32+j%5*43,y=31+41*Math.floor(j/5);
        return rect(x-16,y-15,33,32,j<yes?'#c6e4d5':j<total?'#e8ccae':'#dce2dd',6)+
          (j<total?person(x,y+7,1.3,j<yes?jade:ochre):txt(x,y+5,'—',ink));
      })+txt(285,39,'回答“是”',jade)+txt(285,70,yes+' / '+den,ink,20)+
        txt(285,103,round(100*yes/den)+'%',jade,22)+
        txt(289,133,'未填 '+(20-total),ink,13)+line(254,162,318,162,ink,3)+grip(254+64*valid,162,1)+
        txt(180,204,'绿色为是 · 棕色为否 · 横线为未填',ink,13);
      return [art,valid?'按本题有效回答计算，比例约 '+round(100*yes/total)+'%。自报行为与实际投放还要通过观察核实。':'这个分母包含未填者。要算回答者中“是”的比例，应改用 '+total+' 份有效回答。'];
    },(i,x)=>[,x>=286?1:0],[['问知识',()=>[0]],['问行为',()=>[1]]]);

  // Reuse a demonstration for a single reading only after matching its
  // question, with an explicit prompt and (where needed) a starting state.
  for(const [id,card,prompt,start] of [
    ["geography.asia-commentary-link","地势与河流","用这段简化剖面试着解释分水岭两侧的水为什么流向不同，不能把图中水路当作亚洲实测河道。"],
    ["geography.basin-and-plateau","地形类型与剖面","分别查看高原边缘和盆地剖面。在两图中移动测点，比较起伏与海拔。这里用假设测点练习，不代表四川实测值。",[5,3]],
    ["geography.city-services-coverage","城镇空间与服务","比较学校与医院之间的实际步行距离。地图上已经标有设施，为什么还要核对桥和道路？"],
    ["geography.distinguish-a-hemisphere-lighting-snapshot-from-a-single-places-day-night-sequence","地球自转与昼夜","在北极上空俯看地球，沿赤道拖动黄点。比较同一地点经过晨昏线的前后，而不只看一个时刻。"],
    ["geography.distinguish-built-footprint-and-floor-area-under-one-land-total","城乡规划与用地","保持可开发用地 600 平方米不变，逐步增加楼层。留意楼面面积、建筑占地与空地。"],
    ["geography.explain-seasonal-storage-and-release-in-the-liangzhu-water-system","区域水量收支","先让来水多于放水，再反过来。用示意库容理解古代水利工程的蓄放作用，勿将示意量代入遗址。"],
    ["geography.gded7-upper-curve","气温与降水统计","先选月份，再沿红线向左读气温。蓝色柱用另一条纵轴，别把两种量混读。"],
    ["geography.gded7-upper-density","人口密度与聚落","拖动分界线，保持甲乙两镇人数不变。观察面积改变后，各自密度如何变化。"],
    ["geography.gded7-upper-equator","经纬网与方向","把黄点向上或向下拖过赤道，观察 N 和 S 在哪一刻改变。左右拖动能改变经度。",[0,20]],
    ["geography.gded7-upper-landforms","地形类型与剖面","分别切换高原边缘、平原和山地。把测杆移到较平坦的高原内部，核对海拔和周围起伏。",[5,2]],
    ["geography.gded7-upper-loss","水土流失","雨强不变，先只换植被，再只换坡度。比较模拟坡面和泥沙记录，不用示意图推算真实泥沙量。"],
    ["geography.gded7-upper-migration","人口增长与迁移","固定出生和死亡人数，只改变净迁入。哪些变化能归入自然增加？"],
    ["geography.gded7-upper-scale","比例尺","拖动乙点，先把图上厘米换成地面米，再按 1000 米为 1 千米换算。"],
    ["geography.gded8-upper-mode","交通运输与可达性","保持货量和期限相同，按路线上标注的全程时间和总价逐项比较。"],
    ["geography.gded8-upper-season","河流补给","拖动月份，比较示意河流各月流量。流量是单位时间的水量，先看峰值月与高值期。"],
    ["geography.high-plateau-interior","地形类型与剖面","滑过整条高原剖面，再切换山地。哪些高度描述大片区域，哪些只代表一个位置？",[5,2]],
    ["geography.identify-the-earths-thermal-belts-by-reading-tropics-and-polar-circles-as-boundaries","五带与太阳照射","沿球缘拖过回归线与极圈。换六月与十二月至日，核对有没有极昼或极夜。",[70,90]],
    ["geography.kubuqi-statistics","资源利用与生态修复","在同一片示意区域区分完成治理的地块和已恢复植被的地块。治理面积能直接当作绿化面积吗？"],
    ["geography.local-waste-survey","地理调查与比较","在同一份调查里切换“知道方法”和“上周有分类”，核对两问的有效回答数。"],
    ["geography.restoration-tracking","资源利用与生态修复","固定治理规模，再让部分地块新增退化。比较修复前后同一范围内的实际净变化。"],
    ["geography.separate-east-west-longitude-labels-from-the-chosen-hemisphere-classification","经纬网与方向","把定位点设为 10°W，再移到 170°E。黄色虚线是半球分界，经度标签与东西半球的名称是否总相同？",[-10,20]],
    ["geography.use-paired-earth-radii-to-report-both-absolute-and-relative-shape-differences","地球形状的证据","比较地球两半径。把原比例和夸大差值的轮廓并看，判断绝对差和相对差说明什么。"],
    ["geography.xiang8-upper-july-plateau-exception","气温与地形","同一季节和相近纬度下，改变观测点海拔。用示意估算理解夏季高地的低温现象。",[2300,25]],
    ["geography.xiang8-upper-lake-function","区域水量收支","比较洪水进出湖泊时的存水变化，库容变化有什么后果？本图只演示原理，不是洞庭湖实测数据。"],
    ["geography.xiang8-upper-sichuan-interior","地形类型与剖面","拖动测杆，对比盆地外围与内部低地。本图用简化剖面模拟盆地地形。",[5,3]],
  ]){
    const {title,make}=models[card];
    earthLabs[id]={model:'earth-study',title,run:(root,result)=>root.append(make(result,prompt,start))};
  }

  // Durations are hypothetical and disjoint. The bars share a minute scale.
  function itinerary(ids,title,lead,prev,now,labels,[fixed,variable,delay,threshold],meaning){
    add(ids,title,lead+' 拖动下方两个分界点，对比相同起终点的全程用时。数据为示例。',
      [[labels[1],0,variable*2,variable,' 分'],[labels[2],0,delay*3,delay,' 分']],(v,d)=>{
        const sum=fixed+v+d,k=300/Math.max(fixed+2*variable+3*delay,threshold);
        const x=27+k*fixed,y=x+v*k,z=y+d*k;
        const art=base()+txt(23,24,prev,ink,15,'start')+txt(333,24,threshold+' 分',ink,15,'end')+
          rect(27,36,k*threshold,17,ink,6)+line(27+k*threshold,53,27+k*threshold,143,rust,2,'4 3')+
          txt(23,87,now,ink,15,'start')+txt(333,87,sum+' 分',sum<=threshold?jade:rust,15,'end')+
          rect(27,102,k*fixed,20,blue)+rect(x,102,k*v,20,jade)+rect(y,102,k*d,20,ochre)+
          grip(y,112,0)+line(z,123,z,144,ochre,2)+grip(z,145,1)+
          repeat(3,i=>dot(28+110*i,172,5,[blue,jade,ochre][i])+txt(72+110*i,177,labels[i])+
            txt(72+110*i,201,[fixed,v,d][i]+' 分',ink,15));
        return [art,fixed+'＋'+v+'＋'+d+'＝'+sum+' 分，'+(sum===threshold?'刚好与参照相等。':'比参照'+(sum>threshold?'多':'少')+Math.abs(sum-threshold)+' 分。')+meaning];
      },(i,x,y,[v])=>moved(+i,(x-27)*Math.max(fixed+2*variable+3*delay,threshold)/300-fixed-(+i?v:0)),
      [['只压缩末段',v=>[v,0]],['增加末段',v=>[v,3*delay]],['换一种行程',()=>[2*variable,delay]]]);
  }
  itinerary(["geography.bridge-crossing-time","geography.bridge-time"],'湾区跨海行程','研究跨海行车节省的时间能否抵消通关等候。','原路线全程','跨海路线',['市区路段','桥上行车','口岸等候'],[20,30,15,90],'每段只计一次，再判断新路线是否更快。');
  itinerary(["geography.gded8-upper-air","geography.xiang8-upper-air-timetable"],'从家门到目的地','把两端的接驳和机场等候分别合计。','铁路全程','航空全程',['飞行','两端接驳','候机等候'],[70,45,40,185],'飞行用时短，还要看两端接驳与等候。');
  itinerary(["geography.verify-a-one-hour-service-area-with-route-and-transfer-time"],'一小时边界','改变换乘等候，看目的地是否仍在一小时可达范围内。','时间上限','联程用时',['接驳','乘车','换乘等候'],[12,32,9,60],'按全程不超过 60 分钟判定。');
  itinerary(["geography.xiang8-upper-journey-stages","geography.xiang8-upper-network-development"],'旅行线路对照','同一条线路改造后里程不变，调整各段用时检验可达性。','原线用时','改造后用时',['短途步行','干线乘车','末段乘车'],[15,40,12,80],'里程相同也可能有时间差，需分段记录。');
  add(["geography.airport-reach-region"],'机场的可达范围','拖动机场标记，观察两地接驳时间。直线公路模型，沿线时速统一取 60 千米，图中为假设城市。',
    [['距甲市',10,90,38,' 千米'],['乙侧延误',0,40,10,' 分']],(d,t)=>{
      const x=40+2.8*d,b=100-d+t;
      const art=base(sky)+cloud(188,37,1.2)+path('M0 94L90 51L156 95L256 54L360 82V218H0Z',mint)+
        house(40,95,1.5)+house(320,95,1.5)+line(40,112,320,112,paper,15)+line(40,112,x,112,jade,7)+line(x,112,320,112,blue,7)+
        txt(40,51,'甲市')+txt(320,51,'乙市')+pill(x,81,58,'机场',ink)+grip(x,112,0)+
        pill(76,154,120,'甲 · '+d+' 分')+pill(284,154,120,'乙 · '+b+' 分',blue)+rail(1,t/40);
      return [art,'乙市需 '+(100-d)+'＋'+t+'＝'+b+' 分。'+(b===d?'两市用时相同。':(b>d?'甲':'乙')+'市少用 '+Math.abs(b-d)+' 分。')+'位置与交通状况都会改变服务范围。'];
    },(i,x)=>+i?[,40*(x-26)/308]:[(x-40)/2.8],[['居中选址',()=>[50,0]],['乙侧拥堵',()=>[55,30]],['平衡用时',(d,t)=>[50+t/2,t]]]);
  for(const [ids,road,detour] of [[["geography.gded8-upper-bend"],false,false],[["geography.gded8-upper-roadlength"],true,false],[["geography.desert-road-detour"],true,true]]){
    const name=detour?'绕行公路':road?'盘山路':'河道';
    add(ids,name+'与直线距离','拖动折点，按图上每格代表的千米数换算。'+(detour?'比较绿洲间绕行与直达。':'沿折线分段测量，再与两端直距对照。')+' 示意图。',
      [['偏离直线',0,2,1.5,' 格',.25],['每格代表',1,detour?100:10,detour?50:3,' 千米']],(d,k)=>{
        const y=107-d*30,b=107+d*30,dist=4*Math.hypot(2,d)*k;
        const route='M60 107L120 '+y+'L180 107L240 '+b+'L300 107';
        const art=base(detour?'#f4dba4':pale)+repeat(11,i=>line(30+i*30,47,30+i*30,167,'#a4bdb5',1))+
          repeat(5,i=>line(30,47+i*30,330,47+i*30,'#a4bdb5',1))+
          path(route,'none',road?ink:blue,11)+path(route,'none',road?paper:aqua,3,road?'5 5':'')+
          line(60,107,300,107,rust,2.4,'5 4')+node(60,107,'甲')+node(300,107,'乙')+grip(120,y,0,'y')+
          pill(92,22,136,'直距 '+8*k+' km',rust)+pill(266,22,157,'沿程 '+round(dist)+' km',jade)+
          line(30,194,60,194,ink,5)+txt(76,199,'1 格 = '+k+' 千米',ink,14,'start')+txt(330,199,name+'示意',jade,14,'end');
        return [art,'沿程约 '+round(dist/k)+' 格，按未取整的图长换算约 '+round(dist)+' 千米。'+(d?'比直距多约 '+round(dist-8*k)+' 千米。':'路线拉直，两种距离相等。')+'曲折程度变化时两端直距保持不变。'];
      },(i,x,y)=>[(107-y)/30],[['拉直',()=>[0]],['曲折',()=>[2]],['换比例尺',(d,k)=>[d,k>1?1:5]]]);
  }

  // Link the numerator, denominator and unit on the same panel. An index
  // of 1 compares like with like regardless of the physical dimensions.
  function efficiency(ids,title,what,unit,output,measure,note,limit=false){
    add(ids,title,'示例中甲、乙采用相同口径。拖动乙的两条色带，与甲比较总量及每'+measure+'的'+what+'。'+(limit?'总量上限为 120 '+unit+'。':''),
      [[what,20,200,120,' '+unit,5],[output,10,80,60,' '+measure,5]],(a,b)=>{
        const rate=a/b,per=unit==='亿元'?'万元/人':unit+'/'+measure;
        const strip=(i,v,anchor,max,tint,desc,u)=>{
          const y=51+i*68,end=35+290*v/max,ref=35+290*anchor/max;
          return txt(19,y-23,desc,ink,14,'start')+txt(340,y-23,'甲 '+anchor+' · 乙 '+v+' '+u,ink,14,'end')+
            rect(35,y-6,290,12,'#dce8e5',5)+rect(35,y-6,end-35,12,tint,5)+
            line(ref,y-14,ref,y+14,ink,2.5)+grip(end,y,i);
        };
        const art=base()+strip(0,a,100,200,blue,what,unit)+strip(1,b,40,80,jade,output,measure)+
          (limit?line(209,34,209,70,rust,2,'3 3'):'')+rect(14,149,332,56,ink,10)+
          txt(30,171,'甲  2.5 '+per,ice,14,'start')+txt(330,171,'乙  '+round(rate)+' '+per,gold,14,'end')+
          txt(180,194,a+' ÷ '+b+' ≈ '+round(rate),paper,15);
        return [art,'乙的'+what+difference(a,100)+'甲，每'+measure+what+(rate>2.5?'更高':rate<2.5?'更低':'相同')+'。'+(limit?'乙总量'+(a>120?'超过上限 '+(a-120)+' '+unit:'在上限内')+'。':'')+note];
      },(i,x)=>moved(+i,(x-35)/290*(+i?80:200)),[['相同'+output,()=>[75,40]],['扩量',()=>[150,80]],['相同总量',()=>[100,25]]]);
  }
  efficiency(["geography.resource-intensity","geography.resource-use-ceiling","geography.xiang8-upper-water-efficiency"],'节水与生产规模','用水量','吨','产量','件','按甲的单耗折算乙的产量，可判断同产出下的差别。',true);
  efficiency(["geography.xiang8-upper-smart-factory"],'工厂成本核算','成本','元','产量','件','增产时单件成本下降，总支出仍可能上升。');
  efficiency(["geography.xiang8-upper-compare-harvest-efficiency"],'收割同一块田','工时','小时','作业量','亩','比较相同面积的工时，才便于判断机械化带来的效率变化。');
  efficiency(["geography.gded8-upper-rush"],'春运总量与日均客流','客流量','万人次','时段长度','天','只有天数相同，才能从总量大小直接判断日均客流排序。');
  efficiency(["geography.development-cooperation-indicators-total-and-per-person"],'地区规模与人均产出','产出','亿元','人口','万人','亿元除以万人，折合万元/人。衡量发展还可补查服务覆盖情况。');
  efficiency(["geography.coastal-cleanup"],'净滩记录复核','收集量','千克','岸线长度','百米','两组均记录一小时，还需保持人数、调查方式与垃圾分类标准一致。');

  function donut(cx,cy,p,color){
    const end=(p/100*360)-90;
    return dot(cx,cy,46,'none','#dfeae5',20)+(p===100?dot(cx,cy,46,'none',color,20):p?
      path('M'+cx+' '+(cy-46)+'A46 46 0 '+(p>50?1:0)+' 1 '+(cx+46*cos(end))+' '+(cy+46*sin(end)),'none',color,20):'')+
      txt(cx,cy+6,p+'%',ink,17);
  }
  for(const [ids,all] of [[["geography.identify-usable-land-as-the-whole-in-a-land-use-composition"],'可利用土地'],[["geography.xiang8-upper-land-share"],'陆地']]){
    add(ids,'把整圆换成面积','图例规定整圆表示本区的'+all+'。拖动圆周上的手柄，检验耕地占比不变时面积怎样变化。数据为示例。',
      [['耕地占比',1,99,25,'%'],[all+'总面积',50,500,280,' km²',10]],(p,a)=>{
        const d=p*3.6-90,v=round(a*p/100);
        const art=base()+donut(85,102,p,jade)+grip(85+46*cos(d),102+46*sin(d),0,'xy')+
          txt(250,42,'整圆 · '+all)+pill(250,69,144,a+' km²',ink)+
          txt(250,112,'耕地面积',jade)+pill(250,139,144,v+' km²')+rail(1,(a-50)/450);
        return [art,a+' × '+p+'% ＝ '+v+' 平方千米。整圆取'+all+'。换成别的总面积，需核对这份比例是否仍适用。'];
      },(i,x,y)=>+i?[,50+(x-26)*450/308]:[((Math.atan2(y-102,x-85)/rad+450)%360)/3.6],[['占一半',()=>[50]],['换分母',p=>[p,500]],['缩小范围',p=>[p,100]]]);
  }
  function fractions(ids,title,a,b,lead,explain){
    add(ids,title,'示例 · '+lead+' 拖动两圆下方的手柄独立调整。',[[a,0,100,28,'%'],[b,0,100,67,'%']],(p,q)=>{
      const art=base()+repeat(2,i=>{
        const v=i?q:p,x=92+176*i;
        return txt(x,25,i?b:a)+donut(x,98,v,i?blue:jade)+line(x-62,185,x+62,185,ink,4)+grip(x-62+1.24*v,185,i);
      });
      return [art,explain(p,q)];
    },(i,x)=>moved(+i,(x-30-176*i)/1.24),[['相同比例',p=>[p,p]],['交换比例',(p,q)=>[q,p]],['极端条件',()=>[20,80]]]);
  }
  fractions(["geography.check-separate-denominators-for-grain-share-and-commercialization"],'从全国产量追到商品粮','本地区占全国粮产','本地粮食商品化率','假定全国粮产为 100 万吨。',(p,q)=>
    '本地产粮 '+p+' 万吨，其中出售 '+round(p*q/100)+' 万吨。左图用全国粮产作分母，右图用本地粮产作分母。');
  fractions(["geography.ecosystem-indicator-bases"],'生态指标能相加吗','森林覆盖率','草原植被盖度','本区土地共 100 平方千米，另在草地内调查 100 平方米样方。',(p,q)=>
    '全区森林面积为 '+p+' 平方千米，草地样方内植被垂直投影覆盖 '+q+' 平方米。范围与调查对象不同，两百分数不能直接相加。');
  fractions(["geography.xiang8-upper-runoff-regions"],'径流与土地分布','甲区径流份额','甲区面积份额','全国径流、全国面积各为 100%。',(p,q)=>
    q?'甲区单位面积径流量约为全国均值的 '+Math.round(100*p/q)/100+' 倍。'+(p===q?'两项份额相等。':'这项比值'+(p>q?'高于':'低于')+'全国均值。'):'面积份额为零，无法计算单位面积径流量。');

  add(["geography.compare-terrain-records-only-after-aligning-the-geometric-quantity","geography.gded8-upper-deep","geography.seabed-profile-zero"],'海岛与海底的高度差','沿海平面作零线。上下拖动岛顶与海底的测量点，判断何时要把两段距离相加。单位为米，示意剖面。',
    [['岛顶海拔',100,1000,650,' m',50],['测点水深',100,1600,1150,' m',50]],(h,d)=>{
      const a=88-h*.065,b=88+d*.065;
      const art=base(sky)+rect(0,88,360,130,sea)+path('M0 91L31 '+(87-h*.025)+'L72 '+a+'L141 95L201 '+(b-4)+'L260 '+b+'L360 '+(b-5)+'V218H0Z',sand,ochre,1.5)+
        line(0,88,360,88,paper,2,'5 4')+line(72,a,72,88,ink,3)+line(260,b,260,88,paper,3)+
        grip(72,a,0,'y')+grip(260,b,1,'y')+txt(247,79,'海平面 0 m')+
        pill(180,29,125,'+'+h+' m',jade)+pill(180,154,114,'−'+d+' m',ink)+
        path('M313 '+a+'h9V'+b+'h-9','none',ink,2)+pill(94,193,139,'高差 '+(h+d)+' m',ink);
      return [art,'水深 '+d+' 米表示测点海拔为 −'+d+' 米。岛顶到测点的高差是 '+h+'＋'+d+'＝'+(h+d)+' 米。面积指标另列，与高度分开比较。'];
    },(i,x,y)=>+i?[,(y-88)/.065]:[(88-y)/.065],[['浅水近岸',()=>[150,100]],['深水点',h=>[h,1600]],['高度对称',h=>[h,h]]]);
  add(["geography.gded7-upper-seafloor","geography.separate-a-single-depth-observation-from-a-region-wide-extreme"],'沿海底布设测站','拖动探测器沿剖面移动，分清浅缓陆架与陡降大陆坡。切换测区检查深度纪录。虚拟剖面，垂直方向夸大。',
    [['测站',1,9,4,' 号'],['最远测站',1,9,6,' 号']],(v,limit)=>{
      const ds=[80,140,190,1500,3400,4200,4240,5900,4450],x=i=>36+i*36,y=i=>54+ds[i]*.022;
      const j=v-1,k=Math.max(...ds.slice(0,limit)),where=['大陆架','大陆架','陆架外缘','大陆坡','大陆坡','深海底','深海底','海沟','深海底'][j];
      const art=base(sky)+rect(0,47,360,171,sea)+path('M0 24L18 47'+repeat(9,i=>'L'+x(i)+' '+y(i))+'L360 143V218H0Z',sand,ochre,2)+
        rect(x(limit-1)+1,47,360-x(limit-1),171,'#072f49a6')+line(x(j),39,x(j),y(j),paper,2,'3 3')+
        repeat(9,i=>tap(0,i+1,dot(x(i),y(i),6,i===j?gold:paper,ink,1.4)))+
        grip(x(j),26,0)+pill(86,191,141,where,ink)+pill(260,191,122,ds[j]+' m',ink);
      return [art,v+' 号站水深 '+ds[j]+' 米，'+(v>limit?'位于阴影中的待测区。':'落在已选测区内。')+'前 '+limit+' 站最深 '+k+' 米。'+(limit<9?'扩大测区，纪录还有可能改变。':'仅凭这条剖面仍无法确定整个海区最深处。')];
    },(i,x)=>[x/36],[['浅缓区',()=>[2,3]],['陡降段',()=>[4,5]],['全线比照',()=>[8,9]]]);

  add(["geography.river-section-shape"],'水面以下有多大','上下拖动河面，测量梯形过水断面。两侧边坡均按水平 2 米、升高 1 米绘制，网格示意。',[['垂直水深',1,6,3,' 米',.5],['河底宽',4,14,8,' 米']],(h,b)=>{
    const t=b+4*h,l=180-b*4,r=180+b*4,y=164-8*h;
    const art=base(sky)+path('M0 82L'+l+' 164H'+r+'L360 82V218H0Z',sand)+
      path('M0 92H'+(l-144)+'L'+l+' 164H'+r+'L'+(r+144)+' 92H360V218H0Z','#bf9466')+
      path('M'+(l-16*h)+' '+y+'H'+(r+16*h)+'L'+r+' 164H'+l+'Z',sea,blue,2)+
      line(180,y,180,164,paper,2,'4 3')+grip(180,y,0,'y')+grip(r,164,1)+
      pill(180,28,144,'水面宽 '+t+' m',blue)+txt(180,67,'水深 '+h+' m')+pill(180,195,140,'河底宽 '+b+' m',ink);
    return [art,'（'+t+'＋'+b+'）× '+h+' ÷ 2 ＝ '+(t+b)*h/2+' 平方米。只取蓝色过水部分。水深变化时，这个断面的水面宽也会改变。'];
  },(i,x,y)=>+i?[,(x-180)/4]:[(164-y)/8],[['低水位',()=>[1]],['高水位',()=>[6]],['宽河底',h=>[h,14]]]);

  add(["geography.gded8-upper-silt","geography.loess-river","geography.xiang8-upper-loess-sediment"],'追踪黄河泥沙','模拟黄河进入和流出黄土高原的两个观测点。拖动水样液柱改变含沙记录，再检验证据是否足够。示例数值。',
    [['进入前',1,20,4,' kg/m³'],['流出后',1,20,16,' kg/m³']],(a,b)=>{
      const color=n=>'rgb('+(68+n*7)+','+(156-n*2)+','+(193-n*7)+')';
      const art=base(sky)+path('M0 44H51L78 75L95 50H135L157 90L197 39H251L294 88L317 48H360V218H0Z',sand)+
        repeat(7,i=>path('M'+(40+i*50)+' 74l-8 24l12 43','none','#aa7646',2))+
        path('M0 130C90 94 101 150 179 132','none',color(a),33)+path('M179 132C268 110 292 179 360 130','none',color(b),33)+
        arrow(133,122,223,122,paper,3)+pill(180,24,128,'高原河段',ink)+
        repeat(2,i=>{
          const v=i?b:a,x=58+i*244,h=v*5;
          return rect(x-23,44,46,119,paper,9)+rect(x-18,157-h,36,h,color(v),4)+grip(x,157-h,i,'y')+
            pill(x,190,104,(i?'流出 ':'进入 ')+v,ink);
        });
      return [art,'流出后每立方米泥沙含量变化 '+sign(b-a)+' 千克。'+(b>a?'含沙增加与沿途泥沙输入相符，需结合支流及侵蚀资料追溯来源。':'这组记录不足以说明沿途含沙量增加。')+'水色仅示意，输沙总量还与流量有关。'];
    },(i,x,y)=>moved(+i,(157-y)/5),[['同样浓度',a=>[a,a]],['沿程增沙',()=>[5,18]],['浓度下降',()=>[14,6]]]);

  add(["geography.xiang8-upper-valley-energy","geography.xiang8-upper-yangtze-river-profile"],'沿江查看落差与水能','从源区向河口移动测标，比较长江不同河段的一般地势变化。等长河段示意，数字用于对照条件。',
    [['河段',0,2,0,v=>['上游示意','中游示意','下游示意'][v]],['相同时间过水量',1,8,3,' 份']],(k,q)=>{
      const yy=[39,121,151,159],x=35+k*97,fall=yy[k+1]-yy[k];
      const art=base(sky)+path('M0 40L35 39L132 121L229 151L326 159L360 159V218H0Z',mint)+
        repeat(3,i=>{
          const px=35+i*97;
          return tap(0,i,line(px,yy[i],px+97,yy[i+1],i===k?blue:aqua,i===k?4+q:5)+txt(px+47,192,['上游','中游','下游'][i],i===k?jade:ink));
        })+line(x,yy[k],x+97,yy[k],ink,1.6,'3 4')+line(x+97,yy[k],x+97,yy[k+1],rust,3)+
        pill(244,28,180,'本段落差 '+fall+' 格',ink)+grip(x+48,yy[k+1]+7,0);
      return [art,'同一简化模型下，水量 × 落差的相对值为 '+q+' × '+fall+' ＝ '+q*fall+'。保持水量不变时，落差越大，水能潜力越大。实际开发还要评估生态等条件。'];
    },(i,x)=>[(x-83)/97],[['陡段少水',()=>[0,1]],['缓段多水',()=>[2,8]],['保持水量',(k,q)=>[(k+1)%3,q]]]);

  add(["geography.alishan-belts","geography.compare-changbai-vegetation-with-altitude-and-slope-exposure"],'山地垂直带谱','沿坡面拖动探针，比较海拔变化与同高度的两侧差别。借长白山植被类型构造剖面，带界高度和坡面偏移均为假设。',
    [['海拔',200,2600,1600,' m',100],['对照坡带界偏移',-200,200,100,v=>sign(v)+' m',100]],(h,offset)=>{
      const colors=[jade,leaf,'#b5c576','#ceac7a'],names=['混交林','针叶林','岳桦林','高山苔原'];
      const py=a=>187-a*.055;
      const zone=a=>a<1000?0:a<1600?1:a<2000?2:3;
      const px=(a,r)=>180+(r?1:-1)*(163-163*a/2600);
      const art=base(sky)+cloud(59,59)+sun(315,53)+
        repeat(2,r=>repeat(4,i=>{
          const z=[0,1000+r*offset,1600+r*offset,2000+r*offset,2600],a=z[i],b=z[i+1];
          return path('M180 '+py(a)+'L'+px(a,r)+' '+py(a)+'L'+px(b,r)+' '+py(b)+'H180Z',colors[i],paper,1);
        }))+repeat(2,r=>repeat(6,i=>{
          const a=150+i*300;
          return tree(px(a,r),py(a),.42);
        }))+line(10,py(h),350,py(h),ink,2,'4 3')+dot(px(h,1),py(h),7,gold,ink,2)+grip(px(h,0),py(h),0,'y')+
        pill(85,19,145,'甲 · '+names[zone(h)],ink)+pill(275,19,145,'乙 · '+names[zone(h-offset)],ink)+
        txt(180,210,h+' 米 · 同高对照');
      return [art,'甲坡为'+names[zone(h)]+'，乙坡为'+names[zone(h-offset)]+'。沿坡上升观察垂直更替，两坡比较要固定海拔。真实带界还与水分、坡向等因素有关。'];
    },(i,x,y)=>[(187-y)/.055],[['山脚',()=>[300]],['同高分异',()=>[1600,200]],['近山顶',()=>[2400]]]);

  add(["geography.loess-landforms","geography.loess-remnant-shapes"],'从顶面读黄土地貌','横拖山顶改变长度，上下拖动前缘改变宽度。对照俯视和斜视示意，分辨塬、梁、峁。分类只用于本组典型形状。',
    [['顶部横向跨度',18,62,52,' 格'],['顶部纵向跨度',12,42,36,' 格']],(w,h)=>{
      const long=Math.max(w,h)/Math.min(w,h)>=2,broad=w>=35&&h>=28;
      const kind=long?'梁':broad?'塬':'峁';
      const top=(x,y,oy)=>{
        if(kind==='塬')return rect(x-w,y-oy,w*2,oy*2,'#ecce91',9);
        return oval(x,y,w,oy,'#ecce91');
      };
      const art=base('#f3ead5')+rect(180,0,180,218,'#f9f2e3')+txt(90,25,'俯视')+txt(270,25,'斜视')+
        repeat(4,i=>oval(90,100,w+18-i*5,h+18-i*5,'#d6a766',ochre,1))+top(90,100,h)+
        oval(270,135,w+19,h*.42+8,'#c69656')+path('M'+(270-w-19)+' 135L'+(270-w)+' 74H'+(270+w)+'L'+(270+w+19)+' 135Z','#c69656')+
        repeat(7,i=>line(270+w*(i-3)/3,74,270+(w+18)*(i-3)/3,136+10*sin(i*30),'#af7a42',2))+
        top(270,74,h*.43)+(kind==='峁'?oval(270,72,w*.67,h*.3,'#efd89c'):'')+
        grip(90+w,100,0)+grip(90,100+h,1,'y')+pill(180,191,175,'典型形态 · '+kind,ink);
      return [art,kind==='塬'?'顶部较平、两向开阔，符合塬的典型形态。':kind==='梁'?'沿一向狭长延伸，符合梁（墚）的典型形态。':'顶面较小、近似孤立丘状，接近峁的轮廓。边界样本还需结合侧视与沟谷分布。'];
    },(i,x,y)=>+i?[,y-100]:[x-90],[['宽阔平顶',()=>[57,39]],['长条延伸',()=>[60,14]],['孤立山丘',()=>[20,17]]]);
  add(["geography.gorge-cliffs"],'峡谷横剖面','拖动两壁间的谷底边界，再改变谷深，观察河道与侧壁的相对位置。为理解太鲁阁峡谷设计的概念剖面。',
    [['谷底半宽',18,85,26,' 格'],['谷深',40,135,125,' 格']],(w,h)=>{
      const y=169-h,l=180-w,r=180+w;
      const art=base(sky)+cloud(180,34,.8)+
        path('M0 '+y+'H'+(l-30)+'L'+l+' 169H'+r+'L'+(r+30)+' '+y+'H360V218H0Z','#c2ad8e')+
        repeat(6,i=>line(0,y+h*i/6,l-30+i*5,y+h*i/6,'#ad9166',2)+line(360,y+h*i/6,r+30-i*5,y+h*i/6,'#ad9166',2))+
        repeat(3,i=>tree(15+i*20,y,.67)+tree(345-i*20,y,.67))+
        path('M162 169Q180 202 198 169Z',blue)+line(162,169,198,169,sea,3)+
        line(l,154,r,154,ink,2,'4 3')+grip(r,154,0)+grip(r+30,y,1,'y')+
        txt(180,206,'谷底宽 '+2*w+' 格 · 河面宽 36 格');
      return [art,'谷壁平均坡度以高差/水平距离表示，约为 '+round(h/30)+'。'+(w<30?'河面接近谷底宽度，河道受两壁约束明显。':'谷底展宽，河面两侧留出的空间增加。')+'仅凭这一形态，不能推断峡谷形成历时。'];
    },(i,x,y)=>+i?[ ,169-y]:[x-180],[['窄深峡谷',()=>[20,135]],['展宽谷底',()=>[80,135]],['变缓',w=>[w,40]]]);

  add(["geography.mountain-strike"],'山脉走向与局部弯曲','拖动山脉一端改变整体走向，再调整中段弯曲。北向固定，按两端连线归纳主方向。',
    [['主轴方位',0,135,45,v=>v+'°',45],['中段偏移',-27,27,12,' 格',3]],(a,d)=>{
      const endX=180+75*sin(a),endY=109-75*cos(a);
      const art=mapLand()+compass(36,35)+
        group(180,109,repeat(4,i=>path('M0 75Q'+2*d+' 0 0 -75','none',['#96c891','#7ab484','#629c6c','#4d8068'][i],54-i*12))+
          repeat(11,i=>group(4*d*i/10*(1-i/10),75-15*i,path('M-7 6L0-8L7 6Z',sand,ochre))),1,a)+
        line(360-endX,218-endY,endX,endY,ink,2,'5 4')+
        dot(360-endX,218-endY,6,ink)+grip(endX,endY,0,'xy')+
        pill(286,192,134,['南北','东北—西南','东西','西北—东南'][a/45],ink);
      return [art,'从正北顺时针量主轴一端为 '+a+'°，反向为 '+(a+180)+'°。局部弯曲改变山脊形状，两端不动时整体走向保持。'];
    },(i,x,y)=>[45*(Math.round((Math.atan2(x-180,109-y)/rad+180)/45)%4)],[['南北向',()=>[0]],['西北向',()=>[135]],['反向弯曲',(a,d)=>[a,d?-d:18]]]);

  add(["geography.read-temperature-change-from-isotherm-spacing-only-on-matched-map-scales"],'等温线间距与温度梯度','同一比例尺的示意图。拖动最右一条等温线，再改变相邻等温线的温差，检验只看疏密是否可靠。',
    [['相邻间距',20,90,50,' km',5],['等温距',1,6,2,' ℃']],(d,t)=>{
      const art=base(sky)+repeat(4,i=>{
        const x=43+i*d;
        return path('M'+x+' 40q24 35 0 66t0 60H360V40Z',['#9bd4ce','#bfd9a2','#f4db86','#e9aa70'][i])+
          path('M'+x+' 40q24 35 0 66t0 60','none',ink,2)+txt(x,26,(5+i*t)+'°',ink,13);
      })+line(43,106,43+3*d,106,ink,2,'3 4')+grip(43+3*d,106,0)+
        line(28,195,78,195,ink,4)+txt(91,200,'50 km',ink,14,'start')+pill(252,193,170,'每百千米 '+round(t*100/d)+'℃',ink);
      return [art,'沿虚线跨越 3 个间隔，温差 '+3*t+'℃，距离 '+3*d+' 千米。等温距相同时，线越密，每百千米温差越大。'];
    },(i,x)=>[(x-43)/3],[['稀疏',()=>[90]],['密集',()=>[25]],['等温距 4℃',d=>[d,4]]]);

  add(["geography.gded7-upper-prime","geography.gded7-upper-seam"],'校准地球仪的起点','横拖球面转动中央经线，竖拖探针查看赤道和两极。再给同一位置换一个约定的经度起点。虚线为候选起算经线（可见时）。',
    [['中央经线',-180,180,30,east],['探针纬度',-90,90,0,north],['候选起点',-90,90,45,east,15]],(lon,lat,zero)=>{
      const a=wrap(zero-lon),r=Math.abs(83*sin(a)),y=109-83*sin(lat);
      const art=starfield()+hand('globe',sphere(107,109,83,lon),'xy')+
        line(107,26,107,192,paper,2)+(Math.abs(a)>90?'':r?
          path('M107 26A'+r+' 83 0 0 '+(a<0?0:1)+' 107 192','none',gold,3,'3 4'):line(107,26,107,192,gold,3,'4 5'))+
        txt(107,18,'北极',ice)+txt(107,212,'南极',ice)+
        txt(276,35,'格林尼治起算',ice)+txt(276,64,east(lon),gold,18)+txt(276,107,'候选线起算',ice)+
        txt(276,135,east(wrap(lon-zero)),gold,18)+pill(276,180,114,north(lat),paper,ink)+grip(107,y,'pole','y');
      return [art,(Math.abs(lat)===90?'各经线相交在极点，不能用单一经度区分极点。':lat===0?'中缝与赤道重合，南北两极到赤道等距。':'沿中央经线走向极点，纬度绝对值逐渐增大。')+'同一条中央经线换起算线会改变读数，统一以本初子午线作 0° 才便于交流。'];
    },(i,x,y,[lon],dx)=>[i==='pole'?lon:lon-dx,Math.asin(clip((109-y)/83,-1,1))/rad],[['统一起点',(lon,lat)=>[lon,lat,0]],['赤道',lon=>[lon,0]],['北极',lon=>[lon,90]],['南极',lon=>[lon,-90]]]);

  add(["geography.time-date-rollover"],'跨过午夜的两地钟面','拖动甲地时针调整整点。按乙地相对甲地的给定时差换算，观察两地日期是否一致。',
    [['甲地整点',0,23,20,v=>clock(v*60)],['乙相对甲的时差',-12,12,6,v=>sign(v)+' 小时']],(a,d)=>{
      const b=(24+a+d)%24,day=a+d<0?'前一天':a+d>=24?'后一天':'同一天';
      const art=base(ink)+repeat(2,i=>{
        const h=i?b:a,x=i?267:93,daytime=h>=6&&h<18;
        return dot(x,98,58,daytime?sky:dark,paper,2)+
          repeat(12,k=>line(x+46*sin(k*30),98-46*cos(k*30),x+52*sin(k*30),98-52*cos(k*30),daytime?ink:ice,k%3?1.7:3.2))+
          line(x,98,x,55,daytime?ink:paper,2)+line(x,98,x+33*sin(h*30),98-33*cos(h*30),daytime?rust:gold,6)+
          dot(x,98,4,daytime?ink:paper)+txt(x,26,(i?'乙 · ':'甲 · ')+clock(h*60),paper,16)+
          (i?'':grip(x+33*sin(h*30),98-33*cos(h*30),0,'xy'))+pill(x,187,105,i?day:'基准日',paper,ink);
      });
      return [art,'甲地 '+a+' 时，乙地时刻按 '+a+' ＋（'+sign(d)+'）换算，为'+day+' '+b+' 时。越过 24 时进一天，低于 0 时退一天。钟面底色按示例时段区分。'];
    },(i,x,y,[a])=>{
      const h=(Math.round(Math.atan2(x-93,98-y)/rad/30)+12)%12;
      return [(a+((h-a+30)%12)-6+24)%24];
    },[['次日',()=>[22,5]],['前日',()=>[3,-7]],['同日',()=>[12,2]]]);

  add(["geography.pep-seven-upper-orbital-control"],'四个位置的地轴指向','单击轨道位置或拖动地球环绕太阳。开关错误演示，逐一对照白色参照箭头和金色北端的指向。俯斜示意，距离与大小均简化。',
    [['轨道位置',1,4,1,' 号'],['地轴设置',0,1,0,v=>v?'随位置转动':'指向固定']],(k,bad)=>{
      const px=[50,180,310,180],py=[109,39,109,179],angle=23.5+(bad?90*(k-1):0);
      const globe=(i,a,main)=>group(px[i],py[i],dot(0,0,20,sea,ice)+oval(0,0,19,5,'none',paper,1.6)+line(0,-29,0,29,main?gold:paper,2)+dot(0,-29,4,gold),main?1.13:.8,a);
      const art=starfield()+oval(180,109,130,70,'none','#9dd7e6',2)+sun(180,109,1.7)+
        repeat(4,i=>i+1===k?'':tap(0,i+1,globe(i,23.5,false)))+
        group(55,38,arrow(0,19,0,-20,paper,3),1,23.5)+txt(92,31,'参照',ice)+
        hand('orbit',globe(k-1,angle,true),'xy')+pill(288,191,114,bad?'试错模式':'固定指向',bad?rust:jade);
      return [art,bad?(k===1?'起点看似正确，切换位置再检查。':'地轴北端偏离参照，演示引入了额外的方向变化。'):'地轴方向保持近似不变，公转到轨道相对两侧时，向阳倾斜的半球互换。'];
    },(i,x,y)=>[Math.abs(x-180)/130>Math.abs(y-109)/70?x<180?1:3:y<109?2:4],[['换到对面',k=>[(k+1)%4+1]],['错误演示',()=>[3,1]],['恢复平行',k=>[k,0]]]);

  add(["geography.pep-seven-upper-gravity-ratio"],'同一物体去月球','给两个秤放上相同的物体，按月面重力约为地面六分之一对照。简化取地面重力与质量之比 10 N/kg。',
    [['物体质量',6,60,24,' kg',6]],m=>{
      const art=starfield()+repeat(2,i=>{
        const x=93+i*174,f=m*10/(i?6:1);
        return dot(x,290,161,i?'#8996a1':sea)+
          rect(x-45,131,90,16,paper,6)+rect(x-25,83,50,48,sand,6)+txt(x,111,m+' kg')+
          txt(x,29,i?'月球':'地球',ice,17)+
          txt(x,57,f+' N',gold,17)+arrow(x+55,79,x+55,79+f*.132,gold,2.7);
      })+rail(0,(m-6)/54);
      return [art,'质量均为 '+m+' 千克。地面重力约 '+m*10+' 牛，月面约 '+m*10/6+' 牛。相同物体换了地点，重力随当地引力条件改变。'];
    },(i,x)=>[6+(x-26)*54/308],[['轻物体',()=>[6]],['重物体',()=>[60]]]);

  add(["geography.gded7-upper-extent","geography.switch-world-bay-location-and-local-membership-maps-with-the-question"],'同图幅下的放大镜','左图显示完整区域，黄色取景框对应右图同样大小的图幅。拖框定位，再调比例尺。抽象海湾示意，每一格边长 5 千米。',
    [['横向位置',0,100,30,'%'],['纵向位置',0,100,55,'%'],['放大倍数',1,4,2,' 倍']],(a,b,k)=>{
      const w=144/k,x=(144-w)*a/100,y=(144-w)*b/100;
      const m=detail=>rect(0,0,144,144,aqua)+path('M0 0H144V58L104 93L91 53L60 43L38 81L81 144H0Z',mint)+
        repeat(9,i=>line(0,i*18,144,i*18,'#648f9966',.8)+line(i*18,0,i*18,144,'#648f9966',.8))+
        [[23,35],[22,82],[97,22],[130,56],[52,25],[44,124]].map(([u,v],i)=>i<3||detail?dot(u,v,detail?2:4,i<3?ink:rust):'').join('');
      const art=base()+txt(90,24,'区域位置')+txt(270,24,'局部细节 × '+k)+
        group(18,36,m(false)+hand('frame',path('M'+x+' '+y+'h'+w+'v'+w+'h-'+w+'Z','#ffdf5b40',ochre,3),'xy')+grip(x+w/2,y+w/2,'frame','xy'))+
        '<svg x="198" y="36" width="144" height="144" viewBox="'+x+' '+y+' '+w+' '+w+'" overflow="hidden">'+m(k>1)+'</svg>'+
        txt(90,204,'图宽 40 km')+txt(270,204,'图宽 '+round(40/k)+' km');
      return [art,'右图比例尺为左图的 '+k+' 倍，实际覆盖面积为左图的 1/'+k*k+'。总图看相对位置，放大图可添加次级地点（红点）。'];
    },(i,x,y,[a,b,k])=>k===1?[a,b]:[(x-18-72/k)*100/(144-144/k),(y-36-72/k)*100/(144-144/k)],[['全域',()=>[50,50,1]],['西岸',()=>[24,26,3]],['东岸',()=>[100,36,4]]]);

  function symbolMap(ids,theme,names,detail){
    add(ids,theme+'的图例筛选','拖动下方手柄，逐层检查符号的类别和分布。为练习读图而设的虚拟地图，点位与数量均为假设。',
      [['显示图层',0,3,0,i=>i?names[i-1]:'全部'],['西侧增点',0,3,1,' 个']],(k,n)=>{
        const points=[[50,55,0],[98,108,0],[97,32,0],[203,45,1],[249,117,1],[284,73,1],[167,91,2],[314,29,2],
          ...[[64,90,0],[42,122,0],[137,68,0]].slice(0,n)];
        const mark=(x,y,i)=>group(x,y,[dot(0,0,7,rust,paper,1.6),path('M-8 7H8L0-8Z',ink,paper,1.6),rect(-7,-7,14,14,ochre,1)][i]);
        const art=mapLand()+line(180,0,180,137,ink,1.5,'4 5')+
          points.map(([x,y,i])=>!k||i===k-1?tap(0,i+1,mark(x,y,i)):'').join('')+
          rect(0,139,360,79,pale)+repeat(3,i=>tap(0,i+1,mark(31+114*i,157,i)+txt(79+114*i,162,names[i],i+1===k?rust:ink)))+rail(0,k/3);
        const chosen=points.filter(([x,y,i])=>!k||i===k-1),west=chosen.filter(([x])=>x<180).length;
        return [art,'全图共 3 类、'+points.length+' 个点。当前图层西侧 '+west+' 个、东侧 '+(chosen.length-west)+' 个。'+detail];
      },(i,x)=>[(x-26)*3/308],[['全部图层',()=>[0]],['西侧加点',()=>[1,3]],['还原点位',()=>[0,0]]]);
  }
  symbolMap(["geography.gded8-upper-symbols","geography.xiang8-upper-mineral-categories"],'矿产',['煤','铁矿','铜矿'],'同一类新增矿点，矿种数保持不变。储量须查对应统计表。');
  symbolMap(["geography.separate-mineral-symbols-from-factory-products-on-a-northeast-map"],'矿产与工业',['煤','铁矿','工业中心'],'工业中心单独计数。具体产品名称需查看旁注。');
  symbolMap(["geography.crop-legend","geography.gded8-upper-regions"],'农牧业',['水稻','茶叶','畜牧业'],'符号描述分布，作物别称与产量排名还要另查说明和统计。');

  add(["geography.delta-mouth","geography.estuary-side-chronology","geography.hong-kong-macao","geography.pearl-estuary-banks"],'沿珠江口辨认两岸','北向朝上，拖动标记横跨河口，检查相邻城市与回归年份。关系简图仅表达相对方位，未绘行政边界。',
    [['所在岸',0,1,1,n=>n?'东岸':'西岸'],['显示资料',0,1,0,n=>n?'回归年份':'相邻城市']],(i,k)=>{
      const x=87+i*186;
      const art=base(mint)+path('M145 0Q176 58 139 115L71 218H289L221 115Q184 58 215 0Z',aqua)+
        compass(33,34)+txt(180,175,'珠江口')+txt(180,204,'南 海')+
        repeat(2,j=>tap(0,j,pill(87+j*186,99,80,j?'香港':'澳门',i===j?ink:jade)+
          txt(87+j*186,61,k?['1999 年','1997 年'][j]:['珠海','深圳'][j])+txt(87+j*186,166,j?'东岸':'西岸')))+
        grip(x,132,0);
      return [art,(i?'香港位于珠江口东侧，陆上与深圳相邻。':'澳门位于珠江口西侧，陆上与珠海相邻。')+(k?'回归年份按时间资料核对，不能从东西位置推出。':'切换年份资料，检查位置与时间两条证据。')];
    },(i,x)=>[(x-87)/186],[['西岸',()=>[0]],['东岸',()=>[1]],['切换资料',(i,k)=>[i,1-k]]]);

  add(["geography.gded7-upper-canal","geography.separate-the-land-groups-beside-a-channel-from-the-waters-it-joins"],'水道的两种关系','拖动探针，分别查看横跨水道的大陆联系与沿水道的海域联系。关系图只表达连接方向，图面方位经过旋转。',
    [['水道',0,1,0,i=>i?'巴拿马运河':'苏伊士运河'],['观察轴',0,1,0,i=>i?'沿水道':'跨水道']],(k,d)=>{
      const a=k?['北美洲','南美洲','大西洋一侧','太平洋一侧']:['非洲','亚洲','地中海','红海'];
      const art=base(aqua)+path('M0 26Q100 37 163 61L153 151Q74 144 0 194Z',mint)+
        path('M360 40Q300 37 197 61L187 151Q245 155 360 184Z',sand)+
        repeat(4,i=>tap(1,i<2?0:1,txt([70,289,180,180][i],[104,104,23,181][i],a[i],(i>=2)===!!d?ink:blue,16)))+
        (d?line(182,35,169,156,ink,4,'6 4'):line(120,99,239,99,ink,4,'6 4'))+
        grip(d?181:132,d?67:99,1,'xy')+txt(180,208,k?'巴拿马运河':'苏伊士运河');
      return [art,d?'沿水道可从'+a[2]+'连通'+a[3]+'。'+(k?'大西洋一侧经加勒比海。':''):'跨水道辨认两侧大陆，分别为'+a[0]+'与'+a[1]+'。沿线两端要改读水域名称。'];
    },(i,x,y)=>[,Math.abs(x-180)<Math.abs(y-100)?1:0],[['沿线海域',k=>[k,1]],['两侧大陆',k=>[k,0]],['换水道',k=>[1-k]]]);

  add(["geography.test-the-town-belt-with-oasis-water-and-basin-edge-overlays"],'叠合绿洲与城镇','逐层揭开模拟盆地中的水源、绿洲和镇点。拖动分界，检查镇点是否都能由绿洲解释。图中点位假设，借此理解塔里木盆地边缘现象。',
    [['揭开图层',0,100,64,'%'],['显示绿洲',0,1,1,v=>v?'显示':'隐藏']],(p,k)=>{
      const x=28+3*p,spots=[[80,75],[141,49],[235,65],[275,117],[201,151],[108,140],[165,103]];
      const art=base('#ce9b67')+oval(180,101,168,84,sand)+
        repeat(18,i=>group(180+163*cos(i*20),101+80*sin(i*20),path('M-12 10L0-15L12 10Z',ochre)+path('M-6-3L0-15L6-3Z',ice)))+
        repeat(6,i=>{
          const [u,v]=spots[i];
          return line(180+1.4*(u-180),105+1.4*(v-105),u,v,blue,3)+(k?oval(u,v,21,12,leaf):'');
        })+spots.map(([u,v])=>u<x?house(u,v,.72):'').join('')+
        rect(x,0,360-x,181,'#fffbf066')+line(x,0,x,182,ink,2)+grip(x,100,0)+rect(0,182,360,36,pale)+
        txt(180,205,'青线 · 山地来水     房屋 · 镇点');
      const n=spots.filter(([u])=>u<x).length,o=spots.slice(0,6).filter(([u])=>u<x).length;
      return [art,'已揭开 '+n+' 个镇点。'+(k?'其中 '+o+' 个与山前绿洲重合。':'重叠关系需打开绿洲图层核对。')+'山地来水为绿洲提供条件，个别镇点还需另查交通等因素。'];
    },(i,x)=>[(x-28)/3],[['只看镇点',()=>[100,0]],['叠加绿洲',()=>[100,1]],['从西开始',()=>[0,1]]]);

  add(["geography.gded8-upper-peak","geography.xiang8-upper-tarim-water-source"],'追踪内陆河的夏季峰值','用模拟过程线研究塔里木河的季节变化。拖动月份，再调整高山冰雪融水的夏季贡献。示例相对量，实际流量须查测站记录。',
    [month,['融水强度',0,10,8,' 级']],(n,m)=>{
      const flow=[1,1,1,2,2,3,3,3,2,2,1,1].map((v,i)=>v+[0,0,0,0,.2,.5,.9,1,.5,.1,0,0][i]*m);
      const x=i=>31+27*i,y=i=>171-flow[i]*10,k=n-1;
      const art=base(sky)+pill(88,23,141,'流量相对值',ink)+sun(319,30)+
        path('M31 171'+repeat(12,i=>'L'+x(i)+' '+y(i))+'V171Z',aqua,blue,2)+
        repeat(12,i=>tap(0,i+1,dot(x(i),y(i),5,paper,ink)+txt(x(i),196,i+1)))+
        line(x(k),48,x(k),171,ink,1.8,'4 3')+grip(x(k),y(k),0);
      const peak=flow.map((v,i)=>v===Math.max(...flow)?i+1:0).filter(Boolean);
      return [art,n+' 月相对流量 '+round(flow[k])+'，最高值出现在 '+peak.join('、')+' 月。增大夏季融水贡献会抬高暖季流量，曲线本身还不足以认定唯一补给来源。'];
    },(i,x)=>[(x-31)/27+1],[['冬季',()=>[1]],['夏季',()=>[8]],['去掉融水',n=>[n,0]]]);

  function trend(ids,title,item,unit,hint){
    add(ids,title,'示例记录。拖动末次观测点调整时间和数量。比较两段总变化，用间隔年数换算年均变化。',
      [['间隔年数',2,20,6,' 年'],[item,30,160,105,' '+unit,5]],(n,t)=>{
        const x=143+9*n,y=183-.85*t,avg=(t-80)/n;
        const art=base()+txt(18,21,item+'（'+unit+'）',ink,14,'start')+repeat(4,i=>line(35,183-34*i,335,183-34*i,'#a7c7c2',1,'4 3')+txt(26,188-34*i,40*i,ink,12,'end'))+
          line(53,132,143,115,jade,3)+line(143,115,x,y,blue,3)+dot(53,132,5,jade)+dot(143,115,5,jade)+grip(x,y,0,'xy')+
          txt(53,115,60)+txt(131,99,80)+txt(Math.max(179,x),y-18,t)+txt(53,205,'起点')+txt(130,205,'10 年')+txt(Math.max(191,x),205,(10+n)+' 年');
        return [art,'前 10 年合计增加 20 '+unit+'，年均增加 2 '+unit+'。后 '+n+' 年合计变化 '+sign(t-80)+' '+unit+'，年均约 '+sign(avg)+' '+unit+'。'+hint];
      },(i,x,y)=>[(x-143)/9,(183-y)/.85],[['等长比较',()=>[10,110]],['拉长间隔',()=>[20,110]],['总量下降',()=>[10,65]]]);
  }
  trend(["geography.annualize-northeast-population-changes-over-unequal-census-windows","geography.xiang8-upper-equal-period-growth"],'人口增量与时间间隔','人口','万人','年均增减人数与百分比增长率需要分开读。');
  trend(["geography.output-bar-axis"],'国内生产总值的时间轴','生产总值','亿元','连线连接已知年份，无法还原每一年的波动。');
  trend(["geography.separate-between-year-water-variability-from-within-year-seasonality"],'跨年份的水量变化','年度水资源总量','亿立方米','年际变化要对齐年份。年内丰枯还要另看月或季的数据。');

  function twoScales(ids,title,labels,units,hint){
    add(ids,title,'假设记录。拖动末期两项读数。蓝柱看左轴，红线看右轴。改变右轴刻度，检验画面高度与读数的关系。',
      [[labels[0],10,100,80,' '+units[0],5],[labels[1],1,10,4,' '+units[1]],['右轴上限',10,20,10,' '+units[1],10]],(a,b,max)=>{
        const y=174-124*b/max;
        const art=base()+txt(15,22,labels[0]+' · '+units[0],blue,14,'start')+txt(345,22,labels[1]+' · '+units[1],rust,14,'end')+
          repeat(6,i=>line(57,174-24.8*i,303,174-24.8*i,'#cbdbd8',1)+txt(45,179-24.8*i,20*i,blue,13,'end')+txt(315,179-24.8*i,max*i/5,rust,13,'start'))+
          repeat(3,i=>rect(75+i*74,174-[45,60,a][i]*1.24,41,[45,60,a][i]*1.24,aqua,4)+txt(95+i*74,197,['首期','中期','末期'][i]))+
          path('M95 '+(174-868/max)+'L169 '+(174-744/max)+'L244 '+y,'none',rust,3)+
          dot(95,174-868/max,5,rust)+dot(169,174-744/max,5,rust)+line(244,y,280,y,rust,2)+grip(280,y,1,'y')+grip(244,174-a*1.24,0,'y');
        return [art,'末期'+labels[0]+'为 '+a+units[0]+'，'+labels[1]+'为 '+b+units[1]+'。'+hint];
      },(i,x,y,[a,b,max])=>+i?[,(174-y)*max/124]:[(174-y)/1.24],[['换右轴',(a,b,m)=>[a,b,30-m]],['柱升线降',()=>[90,2]],['柱降线上升',()=>[40,9]]]);
  }
  twoScales(["geography.read-disaster-loss-panels-by-indicator-unit-and-axis-scale"],'分轴读取灾情',['受灾人数','损失'],['万人','亿元'],'受灾人数与经济损失单位不同，图面重合也不能直接比较大小。');
  twoScales(["geography.trade-contribution"],'贸易额与增长贡献',['贸易额','增长贡献率'],['亿元','%'],'贸易总规模与占增长的份额分开判读，计算前还需核对贡献的统计对象。');
  add(["geography.xiang8-upper-population-rates-dual-axes"],'人口增加时增速能否回落','示例按连续两年增长率推算。调整增长率，让人口总量柱继续升高，同时让右轴的增速折线下降。',
    [['首年增长率',0,10,8,'%'],['次年增长率',0,10,4,'%']],(a,b)=>{
      const vals=[100,100+a,(100+a)*(1+b/100)],y=174-a*12,z=174-b*12;
      const art=base()+txt(18,24,'人口 · 万人',blue,14,'start')+txt(342,24,'增速 · %',rust,14,'end')+
        repeat(3,i=>line(49,174-i*60,315,174-i*60,'#9baeb0')+txt(27,179-i*60,65*i,blue)+txt(333,179-i*60,5*i,rust)+
          rect(68+i*90,174-vals[i]*12/13,44,vals[i]*12/13,aqua,2)+txt(90+i*90,198,['期初','首年','次年'][i]))+
        line(180,y,270,z,rust,3)+grip(180,y,0,'y')+grip(270,z,1,'y');
      return [art,'人口从 100 到 '+(100+a)+'，再到约 '+round(vals[2])+' 万人。次年增长率'+difference(b,a)+'首年，人口总量'+(b?'较首年增加。':'保持不变。')+'增长率为正时，降速仍可增量。'];
    },(i,x,y)=>moved(+i,(174-y)/12),[['放缓',()=>[9,2]],['增速上升',()=>[3,8]],['停止增长',a=>[a,0]]]);

  function parts(ids,title,a,b,totalName,unit,tip,initial=60){
    add(ids,title,'示例模型。拖动色带分界改变组成，切换总量检验相同占比的含义。',[[a+'占比',0,100,initial,'% ',5],[totalName,20,200,100,' '+unit,20]],(p,t)=>{
      const u=t*p/100,v=t-u;
      const art=base()+pill(180,29,236,totalName+' '+t+' '+unit,ink)+donut(83,120,p,jade)+
        txt(244,84,a+' '+u+' '+unit,jade)+txt(244,120,b+' '+v+' '+unit,blue)+
        rect(26,185,308,15,blue,5)+rect(26,185,3.08*p,15,jade,5)+grip(26+3.08*p,193,0);
      return [art,a+'占 '+p+'%，'+b+'占 '+(100-p)+'%。'+tip(u,v,t)];
    },(i,x)=>[(x-26)/3.08],[['各占一半',()=>[50]],['第一类增加',()=>[85]],['减少总量',p=>[p,40]]]);
  }
  parts(["geography.gded8-upper-imports"],'进口来源集中度','甲来源地','乙来源地','进口量','万吨',(a,b,t)=>'仅设两个来源地。较大一方占 '+Math.round(100*Math.max(a,b)/t)+'%，份额越不均衡，进口越集中。');
  parts(["geography.xiang8-upper-energy-transition"],'资源型城市产业构成','采掘业','其他行业','增加值','亿元',()=> '采掘业占比下降只说明构成变化，还要比较绝对量及替代产业的具体构成。');
  parts(["geography.xiang8-upper-stacked-disasters"],'分段灾情图','旱灾','水灾','两段合计','万亩',(a,b,t)=>'读蓝色段时用右端刻度减左端刻度，'+t+' − '+a+' ＝ '+b+' 万亩。这里按两个统计分段合计，不能据此确认去重后的土地面积。');
  parts(["geography.compare-total-crossing-and-nested-bridge-and-tunnel-lengths"],'先拆主段再看全程','海上桥梁','海底隧道','主段长度','千米',(a,b,t)=>'假设主段由这两部分组成，另有连接段 10 千米。全长 '+(t+10)+' 千米，主段各分量不能再重复加入。');
  parts(["geography.polar-sea-ice-season-matched-months-and-record-length"],'比较同一极区的海冰','暖季保留','季节缩减','寒季海冰范围','万 km²',(a,b,t)=>'同一极区从寒季 '+t+' 变为暖季 '+a+' 万平方千米。追踪长期变化要对齐同一极区、同一季节，南北两极季节相反。');

  function pairedBars(ids,title,a,b,unit,lead,report){
    add(ids,title,'示例 · '+lead+' 拖动右组的两根柱子，分别比较组内差和同色柱的变化。',
      [[a,10,100,80,' '+unit,5],[b,10,100,55,' '+unit,5]],(v,w)=>{
        const art=base()+rect(38,15,10,10,jade,2)+txt(55,26,a,ink,14,'start')+rect(192,15,10,10,blue,2)+
          txt(209,26,b,ink,14,'start')+repeat(5,i=>line(50,179-i*32,340,179-i*32,'#c3d5d7')+
            txt(40,184-i*32,25*i,ink,12,'end'))+repeat(4,i=>{
              const x=[71,121,224,274][i],y=179-[50,40,v,w][i]*1.28;
              return rect(x,y,36,179-y,i%2?blue:jade,3)+(i>=2?grip(x+18,y,i-2,'y'):'');
            })+txt(114,201,'甲组')+txt(267,201,'乙组');
        return [art,'甲组两值为 50、40，乙组为 '+v+'、'+w+'，单位为'+unit+'。'+report(v,w)];
      },(i,x,y)=>moved(+i,(179-y)/1.28),[['同组等高',v=>[v,v]],['次项更高',()=>[35,70]],['重现甲组',()=>[50,40]]]);
  }
  pairedBars(["geography.pep-seven-upper-trade-bars"],'货物与服务贸易','货物贸易','服务贸易','亿元','甲、乙为相邻两年。',(v,w)=>
    '货物贸易变化 '+sign(v-50)+' 亿元，服务贸易变化 '+sign(w-40)+' 亿元。乙年两类相差 '+Math.abs(v-w)+' 亿元。');
  pairedBars(["geography.rainforest-carbon-stock-versus-net-uptake"],'雨林碳库的年度变化','吸收','释放与移出','吨碳','观察同一片林地连续两年，期初碳储量为 500 吨碳。',(v,w)=>
    '甲年净增加 10 吨碳。乙年净变化 '+sign(v-w)+' 吨碳，期末储量为 '+(510+v-w)+' 吨碳。仅凭吸收量难以判断净变化。');
  pairedBars(["geography.regional-evidence-fleet-boundary"],'同任务的车辆排放','常规车队','替代车队','千克','两组测试中各车队运输任务相同，仅计算使用阶段二氧化碳排放。',(v,w)=>
    '乙组替代车队相对常规车队排放变化 '+sign(w-v)+' 千克。全生命周期还要另外核算制造及能源供应等环节。');
  pairedBars(["geography.compare-water-use-before-and-after-a-plan-on-the-same-billing-basis","geography.gded8-upper-poster"],'家庭节水账单','原日用量','现日用量','升','每组都按 30 天、每立方米水价 4 元、无其他费用折算。',(v,w)=>
    '乙组 30 天用水变化 '+sign(30*(w-v))+' 升，按 1 000 升折 1 立方米，费用变化 '+sign((w-v)*.12)+' 元。家庭实际用量须按可比周期的抄表数据核对。');
  pairedBars(["geography.sub-saharan-africa-export-mix-and-processing-value"],'原料与加工品出口','原料出口额','加工品出口额','万元','两组为相同原料数量的出口方案。',(v,w)=>
    '乙组加工后出口额变化 '+sign(w-v)+' 万元。出口额差异还需结合加工成本、运费和年份口径，才能判断净收益。');
  pairedBars(["geography.compare-changes-from-their-own-starts-before-attributing-unequal-warming-to-light-angle"],'同一时段的两组温升','末温','初温','摄氏度','甲、乙模拟不同照射角度下等时读数，其他条件相同。',(v,w)=>
    '甲组温升 10℃，乙组温度变化 '+sign(v-w)+'℃。'+(v<w?'乙组出现降温，应回查测量与条件。':'两组温升比较要分别扣除初温。'));

  return scenes;
})();
