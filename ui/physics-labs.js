// Idealized teaching models. Coordinates and all variable SVG labels come from numeric controls.
(() => {
  const dark='#1d4244',green='#087460',mint='#b5e5d0',blue='#20728e';
  const amber='#b35620',peach='#ffd59c',pale='#d7edfa',grid='#adccc9';
  const round=n=>Number(n.toFixed(3));
  function line(x,y,X,Y,c=dark,w=2,dash='') {
    return `<line x1="${x}" y1="${y}" x2="${X}" y2="${Y}" stroke="${c}" stroke-width="${w}" stroke-dasharray="${dash}"/>`;
  }
  function arrow(x,y,X,Y,c) {
    const a=Math.atan2(Y-y,X-x), angle=0.41, len=Math.min(9,Math.hypot(Y-y,X-x)*.45);
    const wing=t=>line(X,Y,X-len*Math.cos(t),Y-len*Math.sin(t),c,2.5);
    return line(x,y,X,Y,c,2.5)+wing(a+angle)+wing(a-angle);
  }
  function label(x,y,s,color=dark) {
    return `<text x="${x}" y="${y}" fill="${color}" text-anchor="middle" font-size="16">${s}</text>`;
  }
  function rect(x,y,w,h,fill,stroke='none') {
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}" rx="3"/>`;
  }
  function dot(x,y,r,fill) {
    return `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
  }
  function lab(keys,title,help,height,controls,model) {
    studyLabs.register(keys,()=>{
      const root=document.createElement('section');
      root.className='lab-widget';
      root.innerHTML=`<h3>${title}</h3><p>${help}</p><svg viewBox="0 0 360 ${height}" width="100%" role="img"></svg>`;
      const svg=root.querySelector('svg');
      const inputs=controls.map(([name,min,max,initial,step=1])=>{
        const row=document.createElement('label');
        row.innerHTML=`<span>${name}</span><input type="range" aria-label="${name}" min="${min}" max="${max}" step="${step}" value="${initial}"><b aria-hidden="true"></b>`;
        root.append(row);
        const input=row.querySelector('input');
        input.addEventListener('input',update);
        return input;
      });
      const out=document.createElement('output');
      out.setAttribute('aria-live','polite');
      root.append(out);
      function update() {
        const [picture,result]=model(...inputs.map(input=>{
          input.nextElementSibling.textContent=input.value;
          return input.valueAsNumber;
        }));
        svg.innerHTML=picture;
        svg.setAttribute('aria-label',title+'。'+result);
        out.textContent=result;
      }
      update();
      return root;
    });
  }

  lab(['物理/杠杆平衡','科学/杠杆两边的平衡'],'哪一端会下沉',
    '轻杆起初水平，两边的力都竖直向下。每格长10厘米，箭头越长表示力越大。',166,
    [['左力（N）',1,8,3],['左臂（格）',1,6,4],['右力（N）',1,8,4],['右臂（格）',1,6,3]],
    (F,a,G,b)=>{
      const left=10*F*a,right=10*G*b;
      let drawing=rect(24,95,312,10,dark)+'<path d="M180 105 L161 134 H199 Z" fill="#8fb8ad"/>';
      for(let i=-6;i<=6;i++) drawing+=line(180+23*i,95,180+23*i,101,'#fff',1.4);
      for(const [force,len,color,sign] of [[F,a,green,-1],[G,b,amber,1]]) {
        const x=180+23*len*sign, y=83-7*force;
        drawing+=arrow(x,y,x,92,color)+label(x,y-7,force+' N',color);
        drawing+=line(180,142,x,142,color)+line(x,137,x,147,color);
        drawing+=label((180+x)/2+sign*15,162,len*10+' cm',color);
      }
      const outcome=left===right?'两边平衡。':left>right?'松手后左端先下沉。':'松手后右端先下沉。';
      return [drawing,'左侧 '+F+' × '+(10*a)+' ＝ '+left+' N·cm，右侧 '+G+' × '+(10*b)+' ＝ '+right+' N·cm。'+outcome];
    });

  lab(['物理/电阻与欧姆定律','科学/电阻与欧姆定律'],'改变电压或电阻',
    '理想直流电源接定值电阻，忽略温度影响和导线电阻。电流方向按正电荷运动方向标记。',170,
    [['电压（V）',0,12,6],['电阻（Ω）',1,24,12]],(u,r)=>{
      const current=u/r;
      let drawing=line(48,46,134,46)+line(226,46,312,46)+
        line(48,46,48,127)+line(312,46,312,127)+line(48,127,174,127)+line(186,127,312,127)+
        line(174,108,174,146,green,3)+line(186,116,186,138,green,4)+
        label(158,117,'＋',green)+label(202,117,'−',green)+label(180,166,u+' V',green)+
        rect(134,34,92,24,peach,amber)+label(180,23,r+' Ω',amber)+label(180,90,'I ≈ '+round(current)+' A',blue);
      if(u) drawing+=arrow(66,46,116,46,blue)+arrow(312,62,312,107,blue);
      return [drawing,'I ＝ U ÷ R ＝ '+u+' ÷ '+r+' ≈ '+round(current)+' A。'+
        (u?'电阻不变时，电压加倍，电流也加倍。':'两端电压为零，电路中没有电流。')];
    });

  lab(['物理/物体的浮沉条件','物理/排液与浮力','科学/水的浮力','科学/排液与浮力'],'松手后，物体会怎样',
    '体积1升的均匀实心块从液体中完全浸没处静止释放。取 g＝10 N/kg，左图为松手时，右图比较平衡位置或下沉方向。',194,
    [['物体密度（kg/m³）',400,1600,600,100],['液体密度（kg/m³）',800,1200,1000,100]],
    (rho,fluid)=>{
      const weight=rho/100,force=fluid/100,ratio=rho/fluid;
      const state=ratio<1?'漂浮平衡':ratio===1?'悬浮':'下沉';
      const immersed=ratio<1?ratio:1;
      let drawing='';
      for(const x of [91,269]) {
        const first=x===91;
        const y=first||ratio===1?86:ratio<1?59-48*(1-immersed):112;
        drawing+=rect(x-72,59,144,105,pale)+line(x-72,163,x+72,163,dark)+
          line(x-72,34,x-72,164,dark)+line(x+72,34,x+72,164,dark)+
          rect(x-24,y,48,48,peach,amber)+line(x-72,59,x+72,59,blue,1.5,'5 3')+
          label(x,186,first?'完全浸没':state,first?dark:green);
      }
      drawing+=arrow(78,110,78,110-3*force,green)+arrow(104,110,104,110+3*weight,amber)+
        label(81,21,'浮力 '+force+' N',green)+label(267,21,'重力 '+weight+' N',amber);
      const result=ratio<1?'先上浮。漂浮平衡时排液体积约 '+round(immersed)+' 升，浮力等于重力。':
        ratio===1?'两力相等，保持悬浮。':'重力较大，物体下沉。右图表示触底前。';
      return [drawing,'完全浸没时浮力 '+force+' N，重力 '+weight+' N。'+result];
    });

  lab(['物理/匀变速直线运动的速度与位移','物理/运动图像','物理/加速度与速度变化'],'读速度与时间图',
    '直线运动中加速度保持不变。横轴上方的面积记正，下方记负，合起来是位移。橙点表示当前时刻。',221,
    [['初速度（m/s）',0,6,4],['加速度（m/s²）',-3,3,-2],['时间（s）',0,6,3]],
    (v0,a,t)=>{
      const speed=s=>v0+a*s,v=speed(t),x=(v0+v)*t/2;
      const X=s=>43+s*47,Y=u=>118-4*u;
      let drawing='';
      for(let i=-3;i<=4;i++) if(i) drawing+=line(43,Y(i*6),325,Y(i*6),grid,1)+label(21,Y(i*6)+5,i*6);
      const turn=a?-v0/a:0;
      const stops=turn>0&&turn<t?[0,turn,t]:[0,t];
      for(let i=1;i<stops.length;i++) {
        const l=stops[i-1],r=stops[i],fill=speed((l+r)/2)<0?peach:mint;
        drawing+=`<polygon points="${X(l)},118 ${X(l)},${Y(speed(l))} ${X(r)},${Y(speed(r))} ${X(r)},118" fill="${fill}"/>`;
      }
      drawing+=line(43,12,43,194)+line(43,118,338,118)+label(32,123,0)+
        label(93,18,'v (m/s)')+label(275,18,'t (s)');
      for(let i=1;i<=6;i++) drawing+=line(X(i),22,X(i),190,grid,0.85,'3 4')+label(X(i),214,i);
      drawing+=line(X(0),Y(v0),X(6),Y(speed(6)),blue,2.5)+line(X(t),Y(v),X(t),118,amber,1.6,'4 3')+dot(X(t),Y(v),5,amber);
      const distance=turn>0&&turn<t?(v0*turn+Math.abs(v)*(t-turn))/2:Math.abs(x);
      return [drawing,'v ＝ v₀ ＋ at ＝ '+v+' m/s，位移 ＝ (v₀ ＋ v)t ÷ 2 ＝ '+x+' m。路程为 '+round(distance)+' m。'+
        (turn>0&&turn<t?'中途改变了方向，两段路程要取正值相加。':a===0?'加速度为零，速度保持不变。':'')];
    });

  lab(['物理/动能与势能','物理/能量转化与守恒','科学/动能与势能','科学/能量转化与守恒'],'下落时能量去了哪里',
    '小球从10米高处由静止释放。地面为零势能面，只考虑重力，取 g＝10 N/kg。高度为零时观察触地前的一刻。',172,
    [['质量（kg）',1,5,2],['当前高度（m）',0,10,6]],(m,h)=>{
      const potential=m*10*h,total=m*100,kinetic=total-potential;
      const y=144-12*h;
      let drawing=line(63,24,63,144,grid,1.6,'4 3')+line(16,155,117,155)+
        label(99,28,'10 m')+label(99,149,'0 m')+dot(63,y,10,amber);
      for(const [name,amount,level,fill,color] of [['势能',potential,36,mint,green],['动能',kinetic,104,peach,amber]]) {
        drawing+=label(232,level-8,name+' '+amount+' J',color)+rect(132,level,200,27,'#e9f1ee')+
          rect(132,level,200*amount/total,27,fill);
      }
      return [drawing,'势能 mgh ＝ '+potential+' J，动能 ＝ '+kinetic+' J。机械能保持为 '+total+' J。'+
        (h===10?'释放时速度为零。':'下落 '+(10-h)+' 米，势能减少量等于动能增加量。')];
    });

  lab(['物理/光的折射','物理/全反射与临界角','科学/光的折射'],'光线穿过两种介质',
    '光从上方射向界面。角度从竖直法线量起。只画入射光和折射光，发生全反射时改画反射光。',218,
    [['入射角（度）',0,89,40],['上方折射率',1,2,1,0.1],['下方折射率',1,2,1.5,0.1]],(angle,n1,n2)=>{
      const a=angle*Math.PI/180, s=n1*Math.sin(a)/n2;
      const critical=n1>n2?Math.asin(n2/n1)*180/Math.PI:null;
      const reflect=s>1+1e-10, grazing=Math.abs(s-1)<1e-10;
      const b=reflect?a:Math.asin(grazing?1:s);
      let drawing=rect(4,109,352,106,pale)+line(5,109,355,109,blue)+line(180,3,180,215,dark,1.3,'5 4')+
        label(48,25,'n₁ = '+n1)+label(48,201,'n₂ = '+n2,blue);
      const rayLength=r=>Math.min(157,73/Math.max(.001,Math.cos(r)));
      const l1=rayLength(a),l2=rayLength(b);
      drawing+=arrow(180-l1*Math.sin(a),109-l1*Math.cos(a),180,109,green)+
        arrow(180,109,180+l2*Math.sin(b),109+(reflect?-1:1)*l2*Math.cos(b),amber)+dot(180,109,3,dark);
      const threshold=critical===null?'':'临界角约 '+round(critical)+'°。';
      const result=reflect?'发生全反射，反射角 '+angle+'°。':grazing?'恰好达到临界角，折射角为90°。':
        '折射角约 '+round(b*180/Math.PI)+'°。'+(angle===0||n1===n2?'传播方向不变。':n1<n2?'折射光靠近法线。':'折射光偏离法线。');
      return [drawing,'入射角 '+angle+'°。'+threshold+result];
    });
})();
