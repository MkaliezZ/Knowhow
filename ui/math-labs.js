// The drawing and the written result share the same input values at every step.
(() => {
  const ink='#193e40', green='#086e60', mint='#b5e4d2', blue='#257294';
  const orange='#b75719', peach='#ffd498', grid='#b9d4cd', paper='#f7fbf9';

  // Inputs are integers. All SVG coordinates use the same 360-unit drawing width.
  function register(titles, heading, help, height, controls, draw) {
    studyLabs.register(titles.map(t=>'数学/'+t), () => {
      const box=document.createElement('section');
      box.className='lab-widget';
      function append(tag,text) {
        const n=document.createElement(tag);
        n.textContent=text;
        box.append(n);
        return n;
      }
      append('h3',heading);
      append('p',help);
      const ns='http://www.w3.org/2000/svg';
      const svg=document.createElementNS(ns,'svg');
      svg.setAttribute('viewBox','0 0 360 '+height);
      svg.setAttribute('role','img');
      svg.setAttribute('width','100%');
      box.append(svg);
      function add(tag,attrs,caption='') {
        const n=document.createElementNS(ns,tag);
        for(const [name,v] of Object.entries(attrs)) n.setAttribute(name,v);
        n.textContent=caption;
        svg.append(n);
      }
      const pen={
        rect(x,y,width,height,fill,stroke='none',rx=0) {
          add('rect',{x,y,width,height,fill,stroke,rx});
        },
        line(x1,y1,x2,y2,stroke=grid,w=1,dash='') {
          add('line',{x1,y1,x2,y2,stroke,'stroke-width':w,'stroke-dasharray':dash});
        },
        dot(cx,cy,r=4,fill=orange,stroke='none') {
          add('circle',{cx,cy,r,fill,stroke,'stroke-width':1.7});
        },
        text(x,y,t,fill=ink,anchor='middle') {
          add('text',{x,y,fill,'font-size':16,'text-anchor':anchor},t);
        },
        path(d,stroke) {
          add('path',{d,stroke,fill:'none','stroke-width':2.5,'stroke-linejoin':'round'});
        }
      };
      const sliders=controls.map(([name,min,max,initial,step=1])=>{
        const label=append('label','');
        const nameTag=document.createElement('span');
        nameTag.textContent=name;
        const input=document.createElement('input');
        input.type='range';
        input.min=min;
        input.max=max;
        input.step=step;
        input.value=initial;
        input.setAttribute('aria-label',name);
        const value=document.createElement('b');
        value.setAttribute('aria-hidden','true');
        label.append(nameTag,input,value);
        input.addEventListener('input',update);
        return {input,value};
      });
      const output=append('output','');
      output.setAttribute('aria-live','polite');
      function update() {
        const values=[];
        for(const {input,value} of sliders) {
          value.textContent=input.value;
          values.push(input.valueAsNumber);
        }
        svg.replaceChildren();
        const result=draw(pen,...values);
        svg.setAttribute('aria-label',heading+'。'+result);
        output.textContent=result;
      }
      update();
      return box;
    });
  }

  register(['分数的意义','分数的基本性质'],'把每一份再平分',
    '每个完整长框代表一个整体。把上排的每一格再平分成两份，下排要涂几格？',126,
    [['平均分成',1,8,4],['涂色份数',0,8,3]],({rect,text},d,n)=>{
      // Allow improper fractions by drawing enough whole paper strips in each row.
      const wholes=Math.max(1,Math.ceil(n/d));
      const width=(272-5*(wholes-1))/wholes;
      for(let row=0;row<2;row++) {
        const scale=row+1, parts=d*scale, y=16+row*56;
        for(let i=0;i<wholes;i++) {
          const start=6+i*(width+5);
          for(let j=0;j<parts;j++) {
            const filled=i*parts+j<n*scale;
            rect(start+j*width/parts,y,width/parts,35,filled?(row?peach:mint):paper,ink);
          }
        }
        text(319,y+23,(n*scale)+'/'+parts,row?orange:green);
      }
      return n+'/'+d+' ＝ '+(2*n)+'/'+(2*d)+'。分子、分母都乘2，涂色总量不变。';
    });

  register(['周长与面积'],'同一根绳，能围多大',
    '用24厘米长的绳围长方形，边长取整厘米。每小格代表1平方厘米。',222,
    [['横边长（厘米）',1,11,8]],({rect,text},a)=>{
      const b=12-a, unit=16, x=(360-unit*a)/2, y=(220-unit*b)/2;
      for(let i=0;i<a;i++) for(let j=0;j<b;j++) {
        rect(x+unit*i,y+unit*j,unit,unit,mint,paper);
      }
      rect(x,y,a*unit,b*unit,'none',green);
      text(180,y-6,a+' cm',green);
      text(x+a*unit+9,115,b+' cm',ink,'start');
      return '周长 ＝ 2 × ('+a+' ＋ '+b+') ＝ 24 厘米。面积 ＝ '+a+' × '+b+' ＝ '+a*b+
        ' 平方厘米。'+(a===b?'这时围成正方形，面积最大。':'试着让两条邻边更接近。');
    });

  register(['比和比例','按比分配'],'每一份都一样多',
    '把总量按甲、乙两组的份数分配。每一格大小相同，格内数字表示这一份的数量。',122,
    [['甲的份数',1,6,3],['乙的份数',1,6,2],['每份数量',1,10,6]],({rect,text},a,b,unit)=>{
      const total=(a+b)*unit;
      for(const [label,count,y,color] of [['甲',a,14,mint],['乙',b,66,peach]]) {
        text(20,y+25,label);
        for(let i=0;i<count;i++) {
          const x=41+i*42;
          rect(x,y,39,38,color,'none',5);
          text(x+19.5,y+25,unit);
        }
        text(327,y+25,count*unit);
      }
      return '甲与乙的比为 '+a+'∶'+b+'。总量 '+total+' ÷ ('+a+' ＋ '+b+') ＝ 每份 '+unit+
        '。甲分得 '+a*unit+'，乙分得 '+b*unit+'。';
    });

  function fraction(n,d) {
    let a=n,b=d;
    while(b) [a,b]=[b,a%b];
    return d===a?String(n/a):n/a+'/'+d/a;
  }
  register(['用方程解题','一元一次方程'],'先减去，再平均分',
    '上条表示等号左边，下条表示右边。先在两边减去相同的数，再把余量平均分给每个 x。',142,
    [['x 的系数',1,6,3],['加上的数',0,7,4],['等式右边',8,36,19]],({rect,line,text},a,b,c)=>{
      const rest=c-b, unit=320/c, cut=20+rest*unit;
      rect(20,15,rest*unit,35,mint);
      for(let j=0;j<a;j++) {
        const width=rest*unit/a;
        if(j>0) line(20+j*width,15,20+j*width,50,green,1.5);
        if(width>=14) text(20+(j+0.5)*width,38,'x',green);
      }
      rect(20,69,rest*unit,35,mint);
      for(const y of [15,69]) if(b) {
        rect(cut,y,b*unit,35,peach);
        if(b*unit>=15) text((cut+340)/2,y+23,b,orange);
      }
      text((20+cut)/2,92,rest,green);
      line(cut,7,cut,111,orange,1.5,'4 3');
      const lhs=(a===1?'':a)+'x'+(b?' ＋ '+b:'');
      text(180,132,lhs+' ＝ '+c);
      return '两边同减 '+b+'，得 '+(a===1?'':a)+'x ＝ '+rest+'。系数 '+a+' 不为零，两边同除以 '+a+
        '，得 x ＝ '+fraction(rest,a)+'。';
    });

  register(['二次函数的图像','二次函数在限定范围内的最值'],'移动抛物线的顶点',
    '观察 y＝a(x−h)²＋k 在 −4≤x≤4 上的取值。纵轴刻度随范围调整。橙点是顶点，空心点是区间端点。',218,
    [['系数 a',-2,2,1],['横移 h',-3,3,1],['纵移 k',-3,3,-2]],({line,dot,text,path},a,h,k)=>{
      const f=x=>a*(x-h)**2+k;
      const min=Math.min(f(-4),f(4),k), max=Math.max(f(-4),f(4),k);
      const lo=Math.min(min,0)-1, hi=Math.max(max,0)+1;
      const X=x=>180+33*x, Y=y=>183-158*(y-lo)/(hi-lo);
      for(let x=-4;x<=4;x++) line(X(x),13,X(x),186);
      line(40,Y(0),338,Y(0),ink,1.4);
      line(180,10,180,189,ink,1.4);
      text(350,Y(0)+5,'x');
      text(167,19,'y');
      text(40,28,hi,ink,'end');
      text(40,186,lo,ink,'end');
      for(const x of [-4,0,4]) text(X(x),207,String(x));
      let d='';
      for(let i=0;i<=160;i++) {
        const x=-4+i/20;
        d+=(i?'L':'M')+X(x)+' '+Y(f(x));
      }
      path(d,green);
      for(const x of [-4,4]) dot(X(x),Y(f(x)),4,paper,green);
      if(!a) return 'a＝0 时，图像是水平直线 y＝'+k+'，不再是抛物线。此区间内最大值和最小值都是 '+k+'。';
      line(X(h),14,X(h),188,orange,1.5,'4 3');
      dot(X(h),Y(k),5,orange);
      return '顶点 ('+h+', '+k+')，开口向'+(a>0?'上':'下')+'。端点值为 '+f(-4)+' 和 '+f(4)+
        '。在此区间内，最小值为 '+min+'，最大值为 '+max+'。';
    });

  function rounded(n) {
    return String(Number(n.toFixed(3)));
  }
  register(['单位圆与三角函数值'],'转动单位圆上的点',
    '从正横轴逆时针量角。圆的半径是1，橙点的横坐标是余弦值，纵坐标是正弦值。',228,
    [['角度（度）',0,360,45,5]],({line,dot,text,path},angle)=>{
      const a=angle*Math.PI/180, x=Math.cos(a), y=Math.sin(a);
      const cx=180,cy=114,r=91,px=cx+r*x,py=cy-r*y;
      dot(cx,cy,r,paper,grid);
      line(57,cy,303,cy,ink);
      line(cx,7,cx,221,ink);
      text(316,cy+5,'x'); text(cx+30,19,'y');
      text(46,cy+5,'−1'); text(289,cy+18,'1');
      if(angle===360) dot(cx,cy,24,'none',orange);
      else if(angle) path('M204 114 A24 24 0 '+(angle>180?1:0)+' 0 '+(cx+24*x)+' '+(cy-24*y),orange);
      line(cx,cy,px,cy,green,4);
      line(px,cy,px,py,blue,4);
      line(px,py,cx,py,blue,1.3,'4 3');
      line(cx,cy,px,py,ink,2);
      dot(cx,cy,3,ink);
      dot(px,py,5,orange);
      return angle+'° 时，cos ≈ '+rounded(x)+'，sin ≈ '+rounded(y)+'。'+
        (angle%180===90?'横坐标为0，正切无定义。':'tan ≈ '+rounded(y/x)+'。');
    });

  register(['等差数列','首尾配对求和'],'把相同的一排数倒过来',
    '绿色按原顺序排列，橙色按倒序排列。两排叠起来，每一列的合计都一样。',185,
    [['首项',1,8,2],['每次增加',0,4,2],['项数',2,9,6]],({rect,text},first,d,n)=>{
      const last=first+(n-1)*d, pair=first+last, w=324/n;
      for(let i=0;i<n;i++) {
        const x=18+i*w, term=first+i*d, cut=154-122*term/pair;
        rect(x+2,32,w-4,cut-32,peach);
        rect(x+2,cut,w-4,154-cut,mint);
        text(x+w/2,22,pair-term,orange);
        text(x+w/2,175,term,green);
      }
      return '首项 '+first+'，末项 '+last+'。两排合计是 '+n+' × '+pair+'，所以原来一排的和是 '+
        n+' × ('+first+' ＋ '+last+') ÷ 2 ＝ '+n*pair/2+'。';
    });
})();
