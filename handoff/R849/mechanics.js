// Independent workbench for the law on each card. Range controls also
// capture all state needed to replay a comparison, including SVG gestures.
const mechanicsScenes = (() => {
  const scenes={};
  const ink='#163a4b',blue='#206397',green='#096756',amber='#a64b12',gold='#ffbf66',water='#addbf3';
  const rows=(count,draw)=>Array.from({length:count},(_,i)=>draw(i)).join('');
  const box=(x,y,w,h,c,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" rx="${r}"/>`;
  const disc=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const line=(x,y,a,b,c=ink,w=2,dash='')=>`<path d="M${x} ${y}L${a} ${b}" fill="none" stroke="${c}" stroke-width="${w}" stroke-dasharray="${dash}"/>`;
  const label=(x,y,s,c=ink,size=15)=>`<text x="${x}" y="${y}" fill="${c}" font-size="${size}" font-weight="600" text-anchor="middle">${s}</text>`;
  const grip=(x,y,c=amber)=>disc(x,y,9,'#fff')+disc(x,y,7,c)+disc(x,y,2.5,'#fff');
  const handle=(id,x,y,w,h)=>`<rect data-move="${id}" x="${x}" y="${y}" width="${w}" height="${h}" fill="transparent"/>`;
  const arrow=(x,y,a,b,c)=>line(x,y,a,b,c,3)+
    `<path d="M0 0L-8 -5V5Z" fill="${c}" transform="translate(${a} ${b}) rotate(${Math.atan2(b-y,a-x)*180/Math.PI})"/>`;
  const dial=(x,y,r,f,value,unit)=>{
    const p=(t,l)=>[x-l*Math.cos((1.3*t-.15)*Math.PI),y-l*Math.sin((1.3*t-.15)*Math.PI)];
    return disc(x,y,r,ink)+disc(x,y,r-4,'#fff')+
      rows(21,i=>line(...p(i/20,r-7),...p(i/20,r-(i%5?11:16)),i>16?amber:green,i%5?1:2))+
      line(x,y,...p(f,r-11),amber,3)+disc(x,y,6,ink)+disc(x,y,3,gold)+
      box(x-35,y+9,70,21,ink,5)+label(x,y+25,value,'white',16)+label(x,y+45,unit,ink,13);
  };
  const short=n=>Number(n.toFixed(3));
  const reading=n=>(short(n)===n?'＝ ':'≈ ')+short(n);
  function register(keys,title,guide,height,fields,draw,drag,presets=[]) {
    const create=()=>{
      const node=document.createElement('section');
      node.className='lab-widget mechanics-scene';
      node.innerHTML=`<div class="mechanics-top"><h3>${title}</h3><button type="button">重置</button></div>
        <p>${guide}</p><svg role="img" viewBox="0 0 360 ${height}"></svg>
        <div class="mechanics-choices"></div><output aria-live="polite"></output>`;
      const svg=node.querySelector('svg'),out=node.querySelector('output');
      const inputs=fields.map(([name,min,max,value,step=1])=>{
        const row=document.createElement('label');
        row.innerHTML=`<span>${name}</span><input type="range" aria-label="${name}" min="${min}" max="${max}" value="${value}" step="${step}"><b aria-hidden="true"></b>`;
        out.before(row);
        const input=row.querySelector('input');
        input.oninput=()=>render();
        return input;
      });
      function render(next=[]) {
        const values=inputs.map((input,i)=>{
          if(Number.isFinite(next[i]))input.value=String(next[i]);
          input.nextElementSibling.textContent=input.value;
          return input.valueAsNumber;
        });
        const [image,reading]=draw(...values);
        svg.innerHTML=image;
        svg.setAttribute('aria-label',title+'。'+reading);
        out.textContent=reading;
      }
      node.querySelector('button').onclick=()=>render(fields.map(f=>f[3]));
      for(const [name,values] of presets){
        const b=document.createElement('button');
        b.type='button'; b.textContent=name; b.onclick=()=>render(values);
        node.querySelector('.mechanics-choices').append(b);
      }
      let active=null;
      function move(e) {
        if(active?.id!==e.pointerId)return;
        const pt=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());
        render(drag(active.name,pt.x,pt.y));
      }
      svg.onpointerdown=e=>{
        if(active||e.button!==0||!e.target.hasAttribute('data-move'))return;
        active={id:e.pointerId,name:e.target.dataset.move};
        svg.setPointerCapture(e.pointerId);
        move(e);
      };
      svg.onpointermove=move;
      svg.onlostpointercapture=()=>{active=null;};
      render();
      return node;
    };
    for(const k of keys)scenes[k]=create;
  }

  register(['物理/质量与密度','科学/质量与密度'],'排水法测密度',
    '先称质量，再把不溶、不吸水的样品完全压入水中。上下拖量筒中的蓝点换体积，横拖秤下的橙点换质量。忽略细杆体积。',238,
    [['质量（g）',20,160,90,10],['体积（cm³）',10,80,30,10]],(m,v)=>{
      const y=200-60-v,h=v*1.6,w=40,knob=28+(m-20)*.8;
      const sample=(x,y)=>box(x,y,w,h,gold,3)+box(x+32,y,8,h,'#cf7835',2)+box(x+4,y+3,4,h-6,'#ffdfa3',2);
      const image=label(84,20,'单独称量')+sample(64,154-h)+
        box(28,154,112,7,'#7a9ca7',3)+box(44,161,80,5,ink)+box(17,166,134,34,'#395b6d',8)+
        box(29,172,79,22,'#d1f5dc',4)+label(69,189,m+' g',green,17)+disc(130,183,7,gold)+
        line(28,218,140,218,ink,4)+grip(knob,218)+
        label(261,20,(60+v)+' mL',blue,17)+
        box(230,y,64,200-y,water)+line(262,31,262,196-h,ink,2)+sample(242,196-h)+
        rows(16,i=>line(230,200-i*10,i%5?236:243,200-i*10,ink,1)+
          (i%5?'':label(208,205-i*10,i*10,ink,13)))+
        line(230,36,230,202)+line(294,36,294,202)+line(225,36,299,36)+
        box(219,201,86,7,'#43687a',3)+line(228,140,302,140,ink,1.5,'4 3')+label(326,151,'初始',ink,13)+label(326,167,'60',ink,14)+
        line(230,y,304,y,blue)+grip(299,y,blue)+label(261,229,'完全浸没',blue)+
        handle('v',224,40,95,155)+handle('m',12,198,144,40);
      return [image,`水面读数增加 ${60+v} − 60 ＝ ${v} mL，样品体积为 ${v} cm³。\nρ ＝ m / V ＝ ${m} / ${v} ${reading(m/v)} g/cm³。`];
    },(id,x,y)=>id==='m'?[20+(x-28)/.8]:[null,140-y],
    [['同种材料 · 小块',[40,20]],['同种材料 · 大块',[120,60]]]);

  register(['物理/液体压强','科学/液体压强'],'把探头沉入液体',
    '拖动探头，沿竖直方向量出它到液面的距离。表盘只计液体产生的压强，液体静止、密度均匀，取 g ＝ 10 N/kg。',230,
    [['深度（cm）',0,100,60,5],['密度（kg/m³）',800,1200,1000,100]],(d,rho)=>{
      const y=43+1.5*d,p=rho*d/10;
      const image=label(109,22,'液面以下深度',blue)+box(44,43,139,162,water)+
        rows(10,i=>box(44,43+15*i,139,15,`rgba(0,83,148,${i*.017})`))+
        line(44,28,44,206)+line(183,28,183,206)+line(44,206,183,206)+line(44,43,183,43,blue)+
        rows(11,i=>line(44,43+i*15,i%2?50:56,43+i*15,ink,1.2)+(i%2?'':label(24,48+i*15,10*i,ink,13)))+
        `<path d="M126 ${y}Q200 ${y} 202 110T254 98" fill="none" stroke="#4b7280" stroke-width="4"/>`+
        line(82,43,82,y,ink,1.5,'4 2')+line(73,y,112,y)+
        disc(126,y,17,ink)+disc(126,y,13,'#effbff')+grip(126,y)+
        dial(275,102,66,p/12000,p,'Pa')+label(275,192,'量程 12 kPa',blue,14)+
        label(109,224,d+' cm',blue)+handle('d',46,27,135,180);
      return [image,`p ＝ ρgh ＝ ${rho} × 10 × ${short(d/100)} ＝ ${p} Pa。\n`+
        (d?'同一种液体中，深度加倍，液体产生的压强也加倍。':'探头到达液面，液体产生的压强为零，仍受大气压作用。')];
    },(_,x,y)=>[(y-43)/1.5],[['浅处',[25]],['深度加倍',[50]],['到液面',[0]]]);

  register(['物理/压力与受力面积','科学/压力与压强'],'相同压力，接触面有多大？',
    '横拖绿色圆点，改变承压面的宽度，前后长度固定为 10 cm。上下拖橙点改变总压力，观察平均压强。',226,
    [['压力（N）',10,60,30,5],['接触面积（cm²）',10,100,60,10]],(f,s)=>{
      const w=s*1.46,x=107-w/2,y=104-1.35*f,p=10000*f/s;
      const image=box(19,152,176,29,'#c5d6d7',5)+rows(10,i=>line(31+16*i,159,24+16*i,174,'#96afb4',1.5))+
        box(x,116,w,36,'#77bda7',3)+box(x,116,w,7,green,2)+box(x,145,w,7,amber)+
        arrow(107,y+10,107,114,amber)+grip(107,y)+label(150,y+5,f+' N',amber)+
        line(x,193,x+w,193,green)+line(x,187,x,199,green)+grip(x+w,193,green)+
        label(107,218,s/10+' cm',green)+dial(277,102,65,p/60000,short(p/1000),'kPa')+
        label(277,193,'量程 60 kPa',blue,14)+handle('s',86,141,123,77)+handle('f',52,9,119,118);
      return [image,`S ＝ ${s} cm² ＝ ${s/10000} m²。\np ＝ F / S ＝ ${f} / ${s/10000} ${reading(p/1000)} kPa。`];
    },(id,x,y)=>id==='s'?[null,(x-107)/.73]:[(104-y)/1.35],
    [['宽面朝下',[30,100]],['窄面朝下',[30,20]]]);

  register(['物理/光的反射','科学/光的反射'],'对着平面镜改变入射方向',
    '在镜面左上方拖动光源，光沿入射线射向镜面中心。两角都从垂直镜面的虚线量起。',230,
    [['入射角（°）',0,85,40,5]],(angle)=>{
      const a=angle*Math.PI/180,s=Math.sin(a),c=Math.cos(a);
      const point=(sign,r)=>[180+sign*r*s,184-r*c];
      let image=box(19,184,322,10,'#80a5b5')+line(19,184,341,184,ink,3)+
        rows(25,i=>line(30+i*12.5,194,24+i*12.5,201,'#6e939c',1.5))+
        line(180,24,180,184,ink,1.5,'4 4')+label(180,19,'法线')+
        label(72,25,'入射 '+angle+'°',amber)+label(288,25,'反射 '+angle+'°',green)+
        label(180,220,'平面镜',ink)+
        rows(19,i=>{
          const t=(i*10-90)*Math.PI/180,l=i%3?51:57;
          return line(180+47*Math.sin(t),184-47*Math.cos(t),180+l*Math.sin(t),184-l*Math.cos(t),'#7ca6ae',1.4);
        });
      for(const sign of [-1,1]){
        const col=sign<0?amber:green,q=point(sign,38);
        image+=`<path d="M180 184V146A38 38 0 0 ${sign>0?1:0} ${q[0]} ${q[1]}Z" fill="${col}" fill-opacity=".15"/>`;
        image+=line(180,184,...point(sign,143),col,angle||sign===1?2.7:6)+
          (sign<0?arrow(...point(sign,93),...point(sign,75),col):arrow(...point(sign,99),...point(sign,117),col));
      }
      image+=disc(180,184,4,ink)+grip(...point(-1,143))+handle('angle',9,29,186,158);
      return [image,angle?`入射角和反射角都是 ${angle}°，两条光线分居法线两侧。入射光线与镜面的夹角为 ${90-angle}°。`:
        '沿法线垂直入射，入射角和反射角都是 0°，反射光沿原路返回。'];
    },(_,x,y)=>[Math.atan2(180-x,Math.max(0,184-y))*180/Math.PI],
    [['垂直入射',[0]],['斜射',[45]],['接近镜面',[85]]]);

  register(['物理/杠杆平衡','科学/杠杆两边的平衡'],'哪一端会下沉',
    '轻杆起初水平，两边的力都竖直向下。沿杆拖动挂钩改变力臂，上下拖动箭尾的圆点改变力。每格 10 cm。',235,
    [['左力（N）',1,8,3],['左臂（格）',1,6,4],['右力（N）',1,8,4],['右臂（格）',1,6,3]],(f,a,g,b)=>{
      const left=10*f*a,right=10*g*b;
      const outcome=left===right?'两边平衡。':left>right?'松手后左端先下沉。':'松手后右端先下沉。';
      let image=box(28,99,304,15,ink,5)+box(28,99,304,4,'#698793',2)+
        rows(13,i=>line(42+i*23,100,42+i*23,109,'#fff',1.6))+
        '<path d="M180 106L161 191H199Z" fill="#679989"/>'+box(150,190,60,8,ink,4)+
        disc(180,106,10,'#527787')+disc(180,106,5,gold)+
        label(180,221,left===right?'＝':left>right?'＞':'＜',ink,15);
      for(const [sign,force,len,col] of [[-1,f,a,green],[1,g,b,amber]]){
        const x=180+sign*23*len,y=88-7.5*force;
        image+=arrow(x,y+10,x,98,col)+grip(x,y,col)+label(x,y-13,force+' N',col,14)+
          line(x,108,x,126,ink,3)+disc(x,107,6,gold)+box(x-15,125,30,25,col,4)+
          line(x-9,131,x+9,131,'white',1.5)+line(x-9,136,x+9,136,'white',1.5)+
          line(x,159,180,159,col)+line(x,154,x,164,col)+
          label(180+sign*(36+len*9),181,len*10+' cm',col,14)+
          label(180+sign*87,221,10*len*force+' N·cm',col)+
          handle(sign<0?'f':'g',x-20,3,40,90)+handle(sign<0?'a':'b',sign<0?14:184,94,162,67);
      }
      return [image,`左侧 ${f} × ${10*a} ＝ ${left} N·cm，右侧 ${g} × ${10*b} ＝ ${right} N·cm。${outcome}`];
    },(id,x,y)=>({f:[(88-y)/7.5],a:[null,(180-x)/23],g:[null,null,(88-y)/7.5],b:[null,null,null,(x-180)/23]})[id],
    [['等臂平衡',[4,3,4,3]],['左边省力',[2,6,6,2]]]);

  register(['物理/物体的浮沉条件','物理/排液与浮力','科学/水的浮力','科学/排液与浮力'],'松手后，物体会怎样',
    '把体积 1 L 的均匀实心块完全浸没，从静止释放。两力并列画出以便比较。上下拖左图中的两个圆点，改变液体或物体密度。取 g ＝ 10 N/kg。',236,
    [['物体密度（kg/m³）',400,1600,600,100],['液体密度（kg/m³）',800,1200,1000,100]],(rho,fluid)=>{
      const weight=rho/100,force=fluid/100,ratio=rho/fluid;
      const state=ratio<1?'漂浮平衡':ratio===1?'悬浮':'下沉中';
      const waterline=81,h=54;
      const tank=(x,y)=>box(x-73,waterline,146,195-waterline,water)+
        line(x-73,43,x-73,195)+line(x+73,43,x+73,195)+line(x-74,195,x+74,195)+
        box(x-27,y,54,h,gold,2)+box(x-27,y,54,5,'#db8335',2)+
        box(x-27,Math.max(y,waterline),54,Math.min(h,y+h-waterline),'#12689d31')+
        line(x-73,waterline,x+73,waterline,blue,1.6,'4 2');
      const endY=ratio<1?waterline-h*(1-ratio):ratio===1?89:130;
      const image=label(91,22,'释放瞬间')+label(269,22,state,green)+tank(91,89)+tank(269,endY)+
        arrow(78,116,78,116-4*force,green)+grip(78,106-4*force,green)+
        arrow(104,116,104,116+4*weight,amber)+grip(104,126+4*weight,amber)+
        label(91,43,'浮力 '+force+' N',green)+label(91,220,'重力 '+weight+' N',amber)+
        label(269,220,'排液 '+short(Math.min(1,ratio))+' L',blue)+
        handle('fluid',24,48,130,60)+handle('object',31,117,130,86);
      const outcome=ratio<1?`先上浮。漂浮平衡时排液体积约 ${short(ratio)} 升，浮力等于重力。`:
        ratio===1?'两力相等，保持悬浮。':'重力较大，物体下沉。右图表示触底前。';
      return [image,`完全浸没时浮力 ${force} N，重力 ${weight} N。${outcome}`];
    },(id,x,y)=>id==='fluid'?[null,(106-y)*25]:[(y-126)*25],
    [['上浮',[600,1000]],['悬浮',[1000,1000]],['下沉',[1400,1000]]]);
  return scenes;
})();
