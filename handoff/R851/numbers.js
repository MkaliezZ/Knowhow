// A scene explores its card's central idea, independently of question
// selection and grading. All edits, including direct manipulation of a
// drawing, go through the same numeric controls used for saved comparisons.
const numberScenes = (() => {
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
      box.className='lab-widget number-scene';
      box.innerHTML=`<div class="number-heading"><h3>${heading}</h3></div><p>${guide}</p>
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
        row.className='number-actions';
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
      box.querySelector('.number-heading').append(button('重置',()=>set(fields.map(f=>f[3]))));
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
    for(const title of titles)scenes['数学/'+title]=create;
  }

  const polygon=(pts,fill,stroke=ink,w=2)=>
    `<polygon points="${pts.join(' ')}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"/>`;
  const tag=(x,y,label,col=green,w=114)=>rect(x-w/2,y-20,w,30,col,7)+text(x,y,label,'white',15);
  const gridAt=(x,y,a,b,u)=>repeat(a+1,j=>line(x+j*u,y,x+j*u,y+b*u))+
    repeat(b+1,j=>line(x,y+j*u,x+a*u,y+j*u));
  const turns=['轴对称','右移','顺转90°','转180°'];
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

  register(['图形的对称与变换','轴对称','平移与旋转','中心对称','平面直角坐标系','全等三角形','坐标中的平移'],
    '跟着一个顶点看图形变换',
    '拖动左上方三角形的橙点 A。每格为 1，橙色是原图，绿色是变换后的图形。换一种变换，观察每对对应点。',262,
    [['横坐标',-6,-2,-5],['纵坐标',1,4,3],['变换',0,3,0,1,i=>turns[i]]],(a,b,mode)=>{
      const fn=([x,y])=>[[-x,y],[x+7,y],[y,-x],[-x,-y]][mode];
      const xy=([x,y])=>[180+x*20,130-y*20];
      const first=[[a,b],[-6,0],[-2,0]],last=first.map(fn);
      const [x,y]=xy(first[0]),[u,v]=xy(last[0]);
      const image=gridAt(40,10,14,12,20)+arrow(25,130,337,130,ink)+arrow(180,254,180,3,ink)+
        text(346,129,'x')+text(195,17,'y')+text(168,147,'O',ink,13)+
        (mode===0?line(180,14,180,244,blue,3,'5 4'):mode>1?dot(180,130,5,blue):'')+
        polygon(first.map(xy),'#ffbc6675',amber)+polygon(last.map(xy),'#6fcab588',green)+
        (mode<2?line(x,y,u,v,ink,1.5,'5 4'):line(x,y,180,130,blue,1.5,'4 4')+line(180,130,u,v,blue,1.5,'4 4'))+
        text(x-15,y-7,'A',amber)+text(u+16,Math.max(23,v+5),'A′',green)+grip(x,y)+dot(u,v,6,green)+
        target('a',31,17,132,104);
      const rule=['关于纵轴对称。横坐标变号，纵坐标不变。','向右平移 7 格。横坐标加 7，纵坐标不变。','绕原点顺时针旋转 90°。原来的纵坐标变成新的横坐标，原来的横坐标变号后成为新的纵坐标。','绕原点旋转 180°。两个坐标都变号，原点是对应点连线的中点。'][mode];
      return [image,`A（${a}，${b}）→ A′（${last[0].join('，')}）。${rule}\n对应边的长度、对应角的大小都不变，这两个三角形全等。`];
    },(_,x,y)=>[(x-180)/20,(130-y)/20],
    [['对折',(a,b)=>[a,b,0]],['右移',(a,b)=>[a,b,1]],['转直角',(a,b)=>[a,b,2]],['转半圈',(a,b)=>[a,b,3]]]);

  register(['角的大小与度量','角平分线'],'量角时从哪边的零开始？',
    '圆心对准顶点，底边向右。拖动橙点改变角的大小，先从右侧 0° 读数，再看绿色射线把它分成的两个角。',226,
    [['角度（°）',10,180,70,5]],a=>{
      const point=(d,r)=>[180+r*Math.cos(rad(d)),175-r*Math.sin(rad(d))];
      const image=arc(180,175,155,0,180,blue,2)+
        repeat(37,i=>line(...point(i*5,155),...point(i*5,i%6?146:139),blue,i%6?1.3:2)+
          (i%6?'':text(point(i*5,125)[0],point(i*5,125)[1]-(i===0||i===36?8:0),i*5,ink,14)))+
        line(19,175,341,175,ink,2)+line(180,175,...point(a/2,100),green,3,'5 3')+
        line(180,175,...point(a,155),amber,3)+grip(...point(a,155))+
        arc(180,175,48,0,a/2,green,3)+arc(180,175,57,a/2,a,green,3)+dot(180,175,5,ink)+
        text(88,210,a===90?'直角':a===180?'平角':a>90?'钝角':'锐角',amber)+
        text(237,210,a/2+'° ＋ '+a/2+'°',green)+target('angle',9,6,342,183);
      return [image,`从右边的零刻度读到 ${a}°。绿色射线是角平分线，分出的两个角各为 ${a/2}°。`];
    },(_,x,y)=>[Math.atan2(Math.max(0,175-y),x-180)*180/Math.PI],
    [['锐角',()=>[40]],['直角',()=>[90]],['平角',()=>[180]]]);

  register(['三角形的边角关系','三角形的边和角','三角形的外角','垂直平分线'],
    '移动顶点，哪条边会更长？',
    '底边 AB 长 8 格。拖动 C 点，观察它到 A、B 两点的距离。虚线是 AB 的垂直平分线。显示的角度四舍五入到 0.1°。',254,
    [['水平位置',-1,9,3],['高（格）',1,5,4]],(a,h)=>{
      const x=84+24*a,y=172-24*h,la=Math.hypot(a,h),lb=Math.hypot(8-a,h);
      const alpha=Math.atan2(h,a)*180/Math.PI,beta=Math.atan2(h,8-a)*180/Math.PI;
      const degree=t=>Number(t.toFixed(1))+'°';
      const image=gridAt(36,28,12,6,24)+polygon([[84,172],[276,172],[x,y]],'#8bdccc73',green)+
        line(180,22,180,182,blue,1.8,'5 3')+line(276,172,341,172,amber,2)+
        arc(84,172,20,0,alpha,green)+arc(276,172,22,180-beta,180,green)+arc(276,172,16,0,180-beta,amber)+
        grip(x,y)+text(x,y-14,'C',amber)+text(84,192,'A')+text(276,192,'B')+
        text(99,221,(la===round(la)?'AC ＝ ':'AC ≈ ')+round(la),green)+text(261,221,(lb===round(lb)?'BC ＝ ':'BC ≈ ')+round(lb),green)+
        text(180,244,'∠A '+degree(alpha)+'　∠B '+degree(beta)+'　∠C '+degree(180-alpha-beta),ink,14)+
        target('c',32,19,295,149);
      return [image,(a===4?'C 在垂直平分线上，AC ＝ BC，∠A ＝ ∠B。':a<4?'C 更靠近 A，AC ＜ BC，∠B ＜ ∠A。':'C 更靠近 B，BC ＜ AC，∠A ＜ ∠B。')+
        `\n三个内角之和为 180°。B 点橙色外角等于 ∠A ＋ ∠C，约为 ${degree(180-beta)}。`];
    },(_,x,y)=>[(x-84)/24,(172-y)/24],
    [['等腰',()=>[4,3]],['等腰直角',()=>[4,4]],['钝角',()=>[-1,3]]]);

  register(['平行四边形及特殊情形','四边形的分类','多边形的底、高和面积'],
    '斜着推上边，面积变了吗？',
    '底边固定为 5 格。拖动橙点改变高度和倾斜程度。看虚线标出的高，再比较对角线分出的两块面积。',224,
    [['水平偏移',-3,3,2],['高（格）',1,5,3]],(a,h)=>{
      const x=125+a*22,y=149-h*22,w=110;
      const square=a===0&&h===5,diamond=a*a+h*h===25;
      const kind=square?'正方形':diamond?'菱形':a===0?'长方形':'一般平行四边形';
      const p=[x,y],q=[x+w,y],r=[235,149],s=[125,149],foot=a>=0?x:x+w;
      const image=gridAt(37,17,13,6,22)+polygon([s,p,q],mint,green)+polygon([s,q,r],honey,amber)+
        line(foot,y,foot,149,ink,1.8,'4 3')+line(foot,141,foot+8,141,ink)+line(foot+8,141,foot+8,149,ink)+
        grip(...p)+text(180,171,'底 5 格 · 高 '+h+' 格')+
        tag(95,206,kind,green,135)+tag(258,206,'面积 '+5*h+' 平方格',amber,140)+target('p',26,16,301,128);
      return [image,`底 × 高 ＝ 5 × ${h} ＝ ${5*h} 平方格，两个三角形各占 ${5*h/2} 平方格。\n`+
        (square?'它既是长方形，也是菱形。':diamond?'四条边相等，但没有直角。':a===0?'四个角都是直角。':'两组对边分别平行。')+'只推斜而不改变高，面积不变。'];
    },(_,x,y)=>[(x-125)/22,(149-y)/22],
    [['长方形',()=>[0,4]],['菱形',()=>[3,4]],['正方形',()=>[0,5]]]);

  register(['相似三角形与比例','三角比与解直角三角形','相似图形的周长比与面积比','图形的放大与缩小'],
    '斜坡放大，坡角会变吗？',
    '从左端沿水平方向量坡角。拖动橙点改变小三角形的两条直角边，绿色三角形只按相同比例放大。',244,
    [['底边',2,5,4],['高',1,4,3],['放大倍数',1,3,2]],(a,b,k)=>{
      const theta=Math.atan2(b,a)*180/Math.PI;
      const tri=(x,m,c,f)=>{
        const w=a*m*13,h=b*m*13;
        return polygon([[x,178],[x+w,178],[x+w,178-h]],f,c)+
          line(x+w-8,178,x+w-8,170,c)+line(x+w-8,170,x+w,170,c)+arc(x,178,14,0,theta,c)+
          text(x+w/2,201,a*m,c)+text(x+w+15,179-h/2,b*m,c);
      };
      const image=tri(19,1,amber,honey)+tri(135,k,green,mint)+grip(19+13*a,178-13*b)+
        text(65,53,'坡角',ink)+text(65,76,round(theta)+'°',blue,18)+
        text(180,231,'周长变为 '+k+' 倍，面积变为 '+k*k+' 倍',green)+target('b',11,101,106,86);
      return [image,`对应边同时乘 ${k}，两个直角三角形相似。\ntan θ ＝ 对边 / 邻边 ＝ ${b}/${a} ＝ ${b*k}/${a*k}，所以坡角不变。`];
    },(_,x,y)=>[(x-19)/13,(178-y)/13],
    [['原大小',(a,b)=>[a,b,1]],['放大两倍',(a,b)=>[a,b,2]],['放大三倍',(a,b)=>[a,b,3]]]);

  register(['钟表与经过时间','钟面指针的转角'],'分针转一圈，时针走多远？',
    '从左侧时刻出发，拖动右边钟面的分针，或用滑杆跨过整点。短针指小时，长针指分钟。起止时刻用 24 小时制。',241,
    [['出发时（时）',6,19,8],['出发分（分）',0,55,40,5],['经过（分）',0,180,35,5]],(h,m,d)=>{
      const clock=(x,t,col,live)=>{
        const p=(u,r)=>[x+Math.sin(rad(u*6))*r,111-Math.cos(rad(u*6))*r];
        return dot(x,111,80,col)+dot(x,111,76,'white')+
          repeat(60,i=>line(...p(i,74),...p(i,i%5?71:67),i%5?grid:col,i%5?1:2))+
          repeat(12,i=>{const [u,v]=p(i*5,58);return text(u,v+5,i||12,ink,13);})+
          line(x,111,...p(t/12,28),ink,5)+line(x,111,...p(t,43),col,3)+dot(x,111,5,col)+
          (live?grip(...p(t,43),col):'')+tag(x,222,Math.floor(t/60)+' 时 '+t%60+' 分',col,137);
      };
      const start=h*60+m;
      const gap=Math.abs(((start+d)*.5)%360-6*((start+d)%60));
      return [text(91,21,'出发',blue)+text(269,21,'到达',amber)+clock(91,start,blue,false)+clock(269,start+d,amber,true)+
        target('minute',182,29,174,165),
        `经过 ${d} 分 ＝ ${Math.floor(d/60)} 小时 ${d%60} 分。分针每走 5 小格是 5 分钟，每转一圈，时针走一大格。\n到达时，两针夹成的较小角是 ${Math.min(gap,360-gap)}°。`];
    },(_,x,y,h,m,d)=>{
      const minute=Math.round(Math.atan2(x-269,111-y)*6/Math.PI)*5;
      const delta=((minute-(m+d)+210)%60+60)%60-30;
      return [h,m,d+delta];
    },[['再走 5 分',(h,m,d)=>[h,m,d+5],(h,m,d)=>d>=180],['再走 1 小时',(h,m,d)=>[h,m,d+60],(h,m,d)=>d>120]]);

  register(['人民币与购物计算'],'拿多少钱，找回多少钱？',
    '一本笔记本 3 元 5 角，一支铅笔 5 角。拖动两排文具选择数量，换一张纸币试试。',232,
    [['笔记本（本）',0,6,2],['铅笔（支）',0,6,3],['付款',0,3,1,1,n=>[5,10,20,50][n]+' 元']],(a,b,c)=>{
      const money=[5,10,20,50][c],cost=35*a+5*b,diff=money*10-cost;
      const amount=t=>Math.floor(t/10)+' 元 '+t%10+' 角';
      const row=(y,n,books)=>repeat(6,i=>{
        const x=57+i*48,col=i<n?(books?green:amber):'#c7d9da';
        return books?rect(x,y,32,39,col,4)+line(x+6,y,x+6,y+39,'white')+rect(x+10,y+6,17,9,'white',1):
          polygon([[x,y+30],[x+27,y+3],[x+35,y+11],[x+8,y+38],[x-2,y+40]],col,col)+line(x+23,y+7,x+31,y+15,'white',3);
      })+line(25,y+52,313,y+52,grid,3)+grip(25+n*48,y+52,books?green:amber);
      const image=text(180,22,'每本 3 元 5 角',green)+row(31,a,true)+text(180,115,'每支 5 角',amber)+row(122,b,false)+
        tag(91,216,'付款 '+money+' 元',blue,140)+tag(262,216,'共 '+amount(cost),green,160)+
        target('book',7,28,342,69)+target('pen',7,119,342,70);
      return [image,`统一成角来算。35 × ${a} ＋ 5 × ${b} ＝ ${cost} 角，合 ${amount(cost)}。\n`+
        (!cost?'还没有挑选文具。':diff===0?'钱刚好，不用找零。':diff<0?'钱不够，还差 '+amount(-diff)+'。':'应找回 '+amount(diff)+'。')];
    },(id,x)=>id==='book'?[(x-25)/48]:[null,(x-25)/48],
    [['刚好付清',()=>[2,6,1]],['换 20 元',(a,b)=>[a,b,2]],['清空',()=>[0,0,0]]]);

  register(['有余数的除法','倍数与整除'],
    '装满几盒，还余几颗？',
    '每个圆点代表一颗珠子。拖动底部圆点改变珠子总数。绿色盒子已经装满，最后一个未装满的盒子用橙色表示。',244,
    [['珠子（颗）',1,36,23],['每盒（颗）',3,8,5]],(n,d)=>{
      const q=Math.floor(n/d),r=n%d;
      const image=text(180,23,'每盒 '+d+' 颗 · 共 '+n+' 颗')+repeat(Math.ceil(n/d),i=>{
        const x=17+(i%3)*111,y=38+Math.floor(i/3)*38,full=i<q;
        return rect(x,y,103,32,full?'#cbeee1':'#ffe3c2',7)+repeat(d,j=>
          dot(x+51.5+(j-(d-1)/2)*11.8,y+16,4.8,j<Math.min(d,n-i*d)?(full?green:amber):'white'));
      })+line(28,212,332,212,green,4)+grip(28+(n-1)*304/35,212)+text(28,237,1,ink,13)+text(332,237,36,ink,13)+
        target('n',10,190,340,52);
      return [image,`${n} ÷ ${d} ＝ ${q}${r?' 余 '+r:''}。验算时用 ${d} × ${q} ＋ ${r} ＝ ${n}。\n`+
        (r?`剩下 ${r} 颗，不够再装满一盒。全部装下要 ${q+1} 个盒子。`:`正好装满 ${q} 盒。${n} 是 ${d} 的倍数。`)];
    },(_,x)=>[1+(x-28)*35/304],[['少一颗',()=>[19,5]],['正好装满',()=>[20,5]],['多一颗',()=>[21,5]]]);

  register(['百分率与基准量','频数与频率'],
    '同样的次数，占比一样吗？',
    '一张记录表有 100 个位置。拖动左侧方格设置命中次数，右边改变总次数。深色为命中，浅色为未中，白格未使用。',235,
    [['命中次数',0,20,15],['总次数',20,100,60,10]],(a,b)=>{
      const image=repeat(100,i=>rect(15+i%10*18,17+Math.floor(i/10)*18,16,16,i<a?green:i<b?mint:'white',2))+
        text(105,218,'命中 '+a+' 次',green)+text(276,29,'相对频率',ink)+tag(276,65,frac(a,b),blue,120)+
        text(276,108,(a*10000%b===0?'＝ ':'≈ ')+Number((a/b).toFixed(4)),green,18)+text(276,143,(a*10000%b===0?'＝ ':'≈ ')+round(100*a/b)+'%',green,19)+
        line(222,188,335,188,grid,4)+grip(222+113*(b-20)/80,188)+text(278,219,'共 '+b+' 次',amber)+
        target('a',10,12,187,47)+target('b',205,161,148,48);
      return [image,`把总次数 ${b} 看作整体，命中 ${a} 次。频率 ＝ ${a} / ${b}，约占 ${round(100*a/b)}%。\n`+
        (b===100?'总数为 100，每个格子占百分之一。':'保持命中次数不变，增大总次数，比较频率。')];
    },(id,x,y)=>id==='a'?[Math.min(20,Math.max(0,Math.floor((y-17)/18))*10+Math.ceil((x-15)/18))]:[null,20+(x-222)*80/113],
    [['20 次中 15 次',()=>[15,20]],['100 次中 15 次',()=>[15,100]]]);

  register(['数轴与绝对值','正负数与基准','有理数运算','初值、净变化与终值'],
    '从哪个数出发，向哪边走？',
    '拖动上面的圆点确定起点，拖动下面的圆点确定终点。右侧为正，左侧为负。虚线对应数轴上的位置。',219,
    [['起点',-6,6,-3],['终点',-6,6,2]],(a,b)=>{
      const x=180+a*23,u=180+b*23;
      const image=arrow(17,105,345,105,ink)+repeat(13,i=>line(42+i*23,99,42+i*23,111,ink,1.6)+text(42+i*23,129,i-6,ink,13))+
        line(x,44,x,105,amber,2,'4 3')+line(u,136,u,170,green,2,'4 3')+
        line(180,170,u,170,green,3)+dot(180,170,4,green)+
        (a!==b?arrow(x,75,u,75,blue):'')+grip(x,44)+grip(u,170,green)+
        text(180,22,'起点 '+a+'　变化量 '+(b-a),amber)+text(180,204,'终点到原点的距离 '+Math.abs(b),green)+
        target('a',16,26,327,64)+target('b',16,134,327,53);
      return [image,`${a} ＋ ${b<a?'（'+(b-a)+'）':b-a} ＝ ${b}。${a===b?'没有移动。':(b>a?'向右':'向左')+'移动 '+Math.abs(b-a)+' 格。'}\n终点的绝对值 |${b}| ＝ ${Math.abs(b)}，表示终点到 0 的距离。`];
    },(id,x)=>id==='a'?[(x-180)/23]:[null,(x-180)/23],
    [['跨过零点',()=>[4,-2]],['相反数',a=>[a,-a]],['回到原点',a=>[a,0]]]);

  const stackCube=(x,y,a,b,h,c)=>{
    const p=[x,y],q=[x+a,y],u=[x+b,y-b*.7],v=[x+a+b,y-b*.7];
    return polygon([p,q,[q[0],y+h],[x,y+h]],c,ink,1.2)+
      polygon([q,v,[v[0],v[1]+h],[q[0],y+h]],'#72a4ab',ink,1.2)+polygon([p,q,v,u],'#f9e5b6',ink,1.2);
  };
  register(['从不同方向观察','投影与三视图','组合体的表面积与体积'],
    '看三张图，积木就能数全吗？',
    '点左边俯视图的格子增减叠放层数，3 层后回到 0。每块棱长 1，格内写层数。正视时左、右各看最高层，右视时从左到右为前、后。',282,
    [['前左',0,3,3],['前右',0,3,1],['后左',0,3,1],['后右',0,3,3]],(a,b,c,d)=>{
      const values=[a,b,c,d],count=a+b+c+d;
      const faces=2*values.filter(Boolean).length+2*count+Math.abs(a-b)+Math.abs(c-d)+Math.abs(a-c)+Math.abs(b-d);
      const front=[Math.max(a,c),Math.max(b,d)],side=[Math.max(a,b),Math.max(c,d)];
      const view=(x,heights,title)=>text(x+32,163,title)+repeat(2,i=>repeat(3,j=>
        rect(x+i*32,231-j*29,31,28,j<heights[i]?green:'#e1eced',2)));
      let image=text(85,26,'俯视 · 叠层数')+text(240,26,'立体示意')+
        repeat(4,i=>{
          const x=41+(i%2)*45,y=i<2?82:37;
          return rect(x,y,43,43,values[i]?mint:'#e1eced',5)+text(x+21,y+28,values[i],ink,18)+target('!'+i,x,y,43,43);
        });
      for(const i of [2,3,0,1]){
        const x=177+(i%2)*47+(i>1?30:0),y=138-(i>1?21:0);
        image+=polygon([[x,y],[x+47,y],[x+77,y-21],[x+30,y-21]],'#dce7e9',ink,1);
        image+=repeat(values[i],j=>stackCube(x,y-25*(j+1),47,30,25,i<2?sky:mint));
      }
      image+=view(51,front,'正视图')+view(222,side,'右视图')+
        text(83,276,'左　右',ink,13)+text(254,276,'前　后',ink,13);
      return [image,`正视两列高度 ${front.join('、')}，右视两列高度 ${side.join('、')}。\n共 ${count} 块，体积 ${count}。包括底面在内，外露 ${faces} 个单位正方形。切换两种搭法，注意三视图的轮廓与每格层数的区别。`];
    },(id,x,y,...v)=>v.map((n,j)=>j===Number(id.slice(1))?(n+1)%4:n),
    [['搭法一',()=>[3,1,1,3]],['搭法二',()=>[3,2,2,3]],['清空',()=>[0,0,0,0]]]);

  register(['长方体与正方体','体积与容积','立体图形及其表面'],
    '一层放多少，能放几层？',
    '横拖蓝点改变长，上下拖橙点改变高。每个小正方体棱长 1 cm。把长、宽、高都相等的情况和一般长方体比一比。',244,
    [['长（cm）',1,6,4],['宽（cm）',1,4,3],['高（cm）',1,5,3]],(a,b,c)=>{
      const x=35,y=171-22*c;
      let image=stackCube(x,y,a*26,b*16,c*22,mint);
      image+=repeat(a-1,i=>{
        const u=x+(i+1)*26;
        return line(u,y,u,171,green)+line(u,y,u+b*16,y-b*11.2,amber);
      })+repeat(c-1,i=>{
        const v=y+22*(i+1);
        return line(x,v,x+26*a,v,green)+line(x+26*a,v,x+26*a+b*16,v-b*11.2,ink);
      })+repeat(b-1,i=>{
        const u=x+(i+1)*16,v=y-(i+1)*11.2;
        return line(u,v,u+26*a,v,amber)+line(u+26*a,v,u+26*a,v+22*c,ink);
      })+grip(x+26*a,171,blue)+grip(x,y)+
        text(299,35,'底面',ink)+text(299,58,a*b+' cm²',green)+
        text(299,103,'体积',ink)+text(299,126,a*b*c+' cm³',green)+
        text(174,201,'长 '+a+' cm　宽 '+b+' cm　高 '+c+' cm')+
        text(180,229,a===b&&b===c?'正方体也是长方体':'长方体',green)+
        target('length',42,154,185,36)+target('height',10,36,47,119);
      return [image,`每层 ${a} × ${b} ＝ ${a*b} 个，${c} 层一共 ${a*b*c} 个。六个面的面积共 ${2*(a*b+a*c+b*c)} cm²。\n若这些尺寸是容器的内尺寸，容积为 ${a*b*c} mL。`];
    },(id,x,y)=>id==='length'?[(x-35)/26]:[null,null,(171-y)/22],
    [['正方体',()=>[3,3,3]],['加一层',(a,b,c)=>[a,b,c+1],(a,b,c)=>c===5]]);

  register(['圆的周长和面积','圆与定点距离','弧长与扇形面积'],
    '半径加倍，圆的面积也加倍吗？',
    '横拖圆上的蓝点调整半径。拖动右边的圆点改变扇形圆心角。圆上各点到圆心 O 的距离都等于半径。',238,
    [['半径（cm）',1,6,4],['圆心角（°）',30,360,90,15]],(r,a)=>{
      const R=r*16,end=[111+R*Math.cos(rad(a)),113-R*Math.sin(rad(a))];
      const image=dot(111,113,R,sky)+(a===360?dot(111,113,R,mint):
        `<path d="M111 113h${R}A${R} ${R} 0 ${a>180?1:0} 0 ${end}Z" fill="${mint}" stroke="${green}" stroke-width="2"/>`)+
        arc(111,113,R,0,180,blue)+arc(111,113,R,180,360,blue)+
        (a===360?'':arc(111,113,R,0,a,green,4))+line(111,113,111+R,113,blue,3)+
        dot(111,113,4,ink)+text(97,129,'O')+grip(111+R,113,blue)+
        text(284,39,'整个圆',blue)+text(284,65,'周长 '+2*r+'π cm',ink,14)+
        text(284,89,'面积 '+r*r+'π cm²',ink,14)+text(284,133,'绿色扇形',green)+
        text(284,158,a+'° · '+frac(a,360)+' 圆',green,14)+
        line(234,187,335,187,green,4)+grip(234+(a-30)*101/330,187)+text(111,228,'半径 '+r+' cm',blue)+
        target('r',112,83,109,63)+target('a',215,164,142,57);
      return [image,`周长 ＝ 2πr，面积 ＝ πr²。半径加倍，周长变为 2 倍，面积变为 4 倍。\n绿色部分占全圆的 ${frac(a,360)}。弧长约 ${round(a*r*Math.PI/180)} cm，扇形面积约 ${round(a*r*r*Math.PI/360)} cm²。`];
    },(id,x)=>id==='r'?[(x-111)/16]:[null,30+(x-234)*330/101],
    [['半径 2',(_,a)=>[2,a]],['半径 4',(_,a)=>[4,a]],['半圆',r=>[r,180]]]);

  register(['等可能事件的概率','有序列举','可能性与公平'],
    '两颗骰子的点数和，哪一边占优？',
    '两颗均匀的六面骰子独立掷出。按第一颗、第二颗的顺序列成表。上下拖右边的分界点，绿色表示点数和不超过分界值，橙色表示超过。',258,
    [['分界值',2,12,7]],n=>{
      let greenCount=0;
      const cells=repeat(6,i=>text(55+29*i,25,i+1,blue,14)+text(23,54+29*i,i+1,blue,14)+repeat(6,j=>{
        const sum=i+j+2,ok=sum<=n;
        if(ok)greenCount++;
        return rect(41+29*i,35+29*j,27,27,ok?mint:honey,3)+text(55+29*i,54+29*j,sum,ink,14);
      }));
      const image=cells+text(282,31,'和 ≤ '+n,green)+line(282,54,282,193,ink,3)+
        repeat(11,i=>line(281,193-i*13.9,291,193-i*13.9,ink)+(i%2?'':text(311,198-i*13.9,i+2,ink,13)))+
        grip(282,193-(n-2)*13.9,green)+tag(94,240,'绿色 '+greenCount+' 格',green,145)+
        tag(264,240,'橙色 '+(36-greenCount)+' 格',amber,145)+target('n',238,41,104,171);
      return [image,`36 种有序结果等可能。绿色概率 ${frac(greenCount,36)}，橙色概率 ${frac(36-greenCount,36)}。\n${greenCount>18?'绿色':'橙色'}机会更大。试试 6 和 7，两种分法都不能恰好各占 18 格。`];
    },(_,x,y)=>[2+(193-y)/13.9],[['和不超过 6',()=>[6]],['和不超过 7',()=>[7]]]);

  register(['一次不等式与解集'],'乘负数后，解集在哪一边？',
    '不等式左侧是一个数乘 x。拖动上方圆点移动边界，拖动下方蓝点代入检验。实心点包含边界，空心点不包含。',219,
    [['系数',0,1,1,1,i=>i?'−2':'2'],['边界',-4,4,2],['包含等号',0,1,0,1,i=>i?'是':'否'],['代入 x',-6,6,3]],(neg,b,e,v)=>{
      const a=neg?-2:2,x=180+23*b,u=180+23*v,cmp=e?'≤':'＜',relation=neg?(e?'≥':'＞'):cmp;
      const pass=e?a*v<=a*b:a*v<a*b;
      const image=tag(180,29,a+'x '+cmp+' '+a*b,ink)+
        arrow(x,79,neg?344:16,79,green)+line(x,79,x,112,green,1.6,'4 3')+
        dot(x,79,8,green)+dot(x,79,5,e?green:'white')+
        arrow(17,112,346,112,ink)+repeat(13,i=>line(42+23*i,107,42+23*i,118,ink)+text(42+23*i,137,i-6,ink,13))+
        grip(u,157,blue)+text(180,201,'x ＝ '+v+'　'+(pass?'满足':'不满足'),pass?green:amber)+
        target('b',38,51,284,52)+target('v',18,140,324,43);
      return [image,`两边同时除以 ${a}，不等号方向${neg?'改变':'不变'}，所以 x ${relation} ${b}。\n代入 x ＝ ${v}，左边等于 ${a*v}，右边等于 ${a*b}，原不等式${pass?'成立':'不成立'}。`];
    },(id,x)=>id==='b'?[null,(x-180)/23]:[null,null,null,(x-180)/23],
    [['取边界',(n,b,e)=>[n,b,e,b]],['换系数符号',(n,b,e,v)=>[1-n,b,e,v]]]);


  register(['位置与方向','比例尺'],'沿什么方向才能找到目标？',
    '上北下南，图上每个圆环相隔 1 cm。拖动目标，读出从中心学校出发的方向和距离。换一把比例尺，看看实际距离的变化。',248,
    [['方向角（°）',0,355,45,5],['图上距离（cm）',1,4,3],['1 cm 表示（m）',50,200,100,50]],(a,r,k)=>{
      const point=(t,d)=>[121+d*Math.sin(rad(t)),120-d*Math.cos(rad(t))];
      const [x,y]=point(a,r*22);
      const bearing=a%90===0?['正北','正东','正南','正西'][a/90]:
        (a<90||a>270?'北':'南')+'偏'+(a<180?'东':'西')+(a<90?a:a<180?180-a:a<270?a-180:360-a)+'°';
      const image=repeat(4,i=>`<circle cx="121" cy="120" r="${22*(i+1)}" fill="none" stroke="#9cbebf"/>`)+
        repeat(8,i=>line(121,120,...point(45*i,92),i%2?grid:blue,i%2?1:1.5,'4 4'))+
        text(121,21,'北',blue)+text(228,125,'东',blue)+text(121,232,'南',blue)+text(15,125,'西',blue)+
        line(121,120,x,y,amber,3)+dot(121,120,5,ink)+grip(x,y)+
        text(290,42,'从北顺转',ink,14)+text(290,68,a+'°',green,18)+text(290,105,bearing,amber,15)+
        text(290,152,'图上 '+r+' cm',blue,14)+text(290,180,'实际 '+r*k+' m',ink,14)+
        target('map',22,22,198,197);
      return [image,`目标在学校的${bearing}方向。比例尺为 1∶${k*100}，图上 ${r} cm 表示实际 ${r} × ${k} ＝ ${r*k} m。`];
    },(_,x,y)=>[Math.round((Math.atan2(x-121,120-y)*180/Math.PI+360)/5)*5%360,Math.hypot(x-121,y-120)/22],
    [['正北',()=>[0]],['东南',()=>[135]],['西南',()=>[225]],['西北',()=>[315]]]);

  register(['长度测量与换算','线段的中点与和差','直线、射线与线段'],
    '不从零开始，也能量出长度吗？',
    '拖动两端的圆点。尺上每大格 1 厘米，每小格 1 毫米。A、B 是这条线段的两个端点，M 是中点。',228,
    [['左端（mm）',0,40,13],['右端（mm）',50,100,83]],(a,b)=>{
      const u=30+3*a,v=30+3*b,mid=(u+v)/2;
      const image=text(180,25,'A 到 M 和 M 到 B 一样长')+
        line(u,68,v,68,green,5)+grip(u,68)+grip(v,68,blue)+dot(mid,68,4,ink)+
        text(u,53,'A',amber)+text(v,53,'B',blue)+text(mid,92,'M',ink,14)+
        rect(14,113,332,74,'#ffe4ad',7)+repeat(101,i=>line(30+3*i,113,30+3*i,i%10===0?143:i%5===0?134:125,ink,1)+
          (i%10?'':text(30+3*i,163,i/10,ink,13)))+
        line(u,77,u,113,amber,1.7,'5 3')+line(v,77,v,113,blue,1.7,'5 3')+text(311,182,'cm',ink,13)+
        text(180,215,(b-a)+' mm ＝ '+(b-a)/10+' cm',green)+target('a',9,34,154,97)+target('b',168,34,183,97);
      return [image,`线段长 ＝ 右端读数 − 左端读数 ＝ ${b} − ${a} ＝ ${b-a} mm。\nAM ＝ MB ＝ ${(b-a)/2} mm。两个端点一起平移相同距离，长度不变。`];
    },(id,x)=>id==='a'?[(x-30)/3]:[null,(x-30)/3],
    [['从零起量',()=>[0,60]],['向右移 2 cm',()=>[20,80]]]);

  register(['小数的数位和大小','小数与分数互化','近似数与估算'],
    '百分位怎样影响十分位？',
    '左边 100 个小格代表一个整体，每行是十分之一。拖动下面的数轴改变小数，观察保留一位小数时的取舍。',254,
    [['百分之一的个数',0,100,46]],a=>{
      const exact=(a/100).toFixed(2),rounded=(Math.floor((a+5)/10)/10).toFixed(1),rest=a%10;
      const image=repeat(100,i=>rect(16+17*(i%10),14+17*Math.floor(i/10),15,15,
        i<a-rest?green:i<a?honey:'#dce9eb',2))+
        tag(269,41,exact,blue,125)+text(269,76,'＝ '+a+'/100',ink)+
        text(269,107,'最简值 '+frac(a,100),ink,14)+text(269,138,'保留一位',green,14)+
        text(269,168,rounded,green,21)+line(30,212,330,212,ink,2)+
        repeat(11,i=>line(30+30*i,206,30+30*i,218,ink,1.5)+text(30+30*i,237,i/10,ink,12))+
        grip(30+a*3,212)+target('a',11,188,338,58);
      return [image,`${a} 个百分之一是 ${exact}。保留一位小数，要看百分位上的 ${rest}。\n${rest>=5?'满 5，向十分位进 1。':'不到 5，舍去百分位。'}得到 ${rounded}。`];
    },(_,x)=>[(x-30)/3],[['0.44',()=>[44]],['0.45',()=>[45]],['0.95',()=>[95]]]);

  register(['多边形的角与对角线','正多边形的中心角与边心距','凸多边形的三角剖分计数'],
    '从一个顶点出发，能分出几个三角形？',
    '横拖右侧圆点调整正多边形的边数。先看从顶点 A 出发的橙色对角线，再切换到圆心，比较两种分法。',241,
    [['边数',3,12,6],['分法',0,1,0,1,i=>i?'从中心':'从顶点']],(n,center)=>{
      const point=i=>[112+87*Math.sin(2*Math.PI*i/n),121-87*Math.cos(2*Math.PI*i/n)];
      const points=Array.from({length:n},(_,i)=>point(i)),num=center?n:n-2;
      const image=polygon(points,'#e6f3ee',green)+
        repeat(num,i=>polygon([center?[112,121]:point(0),point(i+1-center),point(i+2-center)],i%2?mint:sky,amber,1.4))+
        polygon(points,'none',green,2)+repeat(n,i=>dot(...point(i),3.5,ink))+
        text(112,22,'A')+(center?dot(112,121,5,green)+text(103,142,'O',ink,13):'')+
        text(278,51,'正 '+n+' 边形',green)+text(278,88,num+' 个三角形',ink,14)+
        text(278,124,center?'中心角':'内角和',ink,15)+text(278,152,(center?round(360/n):180*(n-2))+'°',amber,17)+
        line(224,193,332,193,ink,3)+grip(224+(n-3)*12,193)+target('n',205,160,150,68);
      const summary=center?`每个中心角是 360° ÷ ${n}，约为 ${round(360/n)}°。从圆心到各边的垂直距离相等。`:
        `A 点能引出 ${n-3} 条对角线。分成 ${n-2} 个三角形，内角和 ＝ ${n-2} × 180° ＝ ${180*(n-2)}°。`;
      return [image,summary+`\n把每个顶点引出的对角线都算一遍，每条会数两次。因此共有 ${n*(n-3)/2} 条对角线。`];
    },(_,x)=>[3+(x-224)/12],[['从顶点',n=>[n,0]],['从中心',n=>[n,1]]]);

  register(['平行线与角','相交线与角','平行与垂直'],
    '一条直线截两条平行线',
    '左右拖动上方蓝点改变截线方向。两条横线始终平行。比较两个绿色的同位角、橙色的对顶角和蓝色的邻补角。',245,
    [['截线倾角（°）',35,145,65,5]],a=>{
      const slope=1/Math.tan(rad(a)),x=180+38*slope,u=180-38*slope,h=180+84*slope;
      const image=line(15,72,345,72,ink,2)+line(15,148,345,148,ink,2)+
        line(h,26,180-84*slope,194,blue,3)+grip(h,26,blue)+
        arc(x,72,26,0,a,green,4)+arc(x,72,23,a,180,blue,3)+arc(x,72,26,180,180+a,amber,4)+
        arc(u,148,26,0,a,green,4)+text(77,225,'同位角 '+a+'°',green,14)+
        text(183,225,'对顶角 '+a+'°',amber,14)+text(290,225,'邻补角 '+(180-a)+'°',blue,14)+
        target('slope',33,7,294,51);
      return [image,`两个绿色角相等，橙色角和上面的绿色角也相等。\n${a}° ＋ ${180-a}° ＝ 180°。`+
        (a===90?'此时截线同时垂直于两条平行线。':'试把截线调成竖直，看交点处的角有什么共同点。')];
    },(_,x)=>[Math.atan2(84,x-180)*180/Math.PI],
    [['锐角',()=>[45]],['垂直',()=>[90]],['钝角',()=>[135]]]);


  const mathSigns=(n,s='')=>n>0?' ＋ '+n+s:n<0?' − '+Math.abs(n)+s:'';
  const compare=(a,b)=>a===b?'＝':a>b?'＞':'＜';

  register(['方程组与消元','方程组的图像解法','假设与替换法'],
    '两种票各卖了几张？',
    '甲票 2 元，乙票 1 元，共卖出 10 张。横拖底部蓝点，猜甲票张数 x 和乙票张数 y。两条直线的交点同时满足票数和票款条件。',275,
    [['实际收入（元）',10,20,16],['猜甲票（张）',0,10,4]],(total,x)=>{
      const sol=total-10,y=10-x;
      const image=gridAt(40,35,10,10,15)+arrow(25,185,210,185,ink)+arrow(40,199,40,17,ink)+
        text(222,192,'x')+text(30,16,'y')+text(26,203,'0',ink,13)+
        repeat(5,i=>text(70+30*i,203,2*i+2,ink,13)+text(24,160-30*i,2*i+2,ink,13))+
        line(40,35,190,185,green,3)+line(40+7.5*(total-10),35,40+7.5*total,185,amber,3)+
        dot(40+15*sol,35+15*sol,6,ink)+grip(40+x*15,35+x*15,blue)+
        text(277,51,'x ＋ y ＝ 10',green,14)+text(277,84,'2x ＋ y ＝ '+total,amber,14)+
        text(277,127,'猜测',blue,14)+text(277,155,'甲 '+x+'　乙 '+y,blue,15)+
        text(277,182,(x===sol?'符合条件':(x>sol?'多 ':'少 ')+Math.abs(x-sol)+' 元'),ink,14)+
        line(35,231,325,231,blue,4)+grip(35+29*x,231,blue)+
        text(180,262,'猜测收入 '+(10+x)+' 元 · 实际 '+total+' 元',ink,15)+target('x',11,211,336,38);
      const gap=x-sol;
      return [image,(gap===0?'猜对了。':gap>0?'猜测的票款偏多。':'猜测的票款偏少。')+
        `第二式减第一式，消去 y，得到 x ＝ ${total} − 10 ＝ ${sol}，y ＝ ${10-sol}。\n全按乙票算只有 10 元，每换成一张甲票就多 1 元，所以要换 ${sol} 张。`];
    },(_,x)=>[null,(x-35)/29],[['全按乙票',()=>[null,0]],['换一张',(t,x)=>[t,x+1],(t,x)=>x===10],['移到交点',t=>[t,t-10]]]);

  register(['运算律与简算','四则运算顺序','整式与同类项','字母表示数'],
    '两块展板怎样合起来算？',
    '两块展板的宽分别为 3 和 5，高都是 x。上下拖动圆点改变共同的高。试着把展板拼起来，看看总面积有没有改变。',228,
    [['高度 x',1,6,4],['拼法',0,1,0,1,v=>v?'合并':'分开']],(h,join)=>{
      const y=165-20*h,left=join?100:75,right=join?160:185;
      const part=(x,n,c)=>rect(x,y,n*20,h*20,c)+
        repeat(h+1,i=>line(x,y+20*i,x+n*20,y+20*i,'#ffffffbd',1.2))+
        repeat(n+1,i=>line(x+i*20,y,x+i*20,165,'#ffffffbd',1.2))+
        text(x+10*n,170-h*10,n+'x',ink,15)+text(x+10*n,185,n,ink,14);
      return [text(180,23,'高 x ＝ '+h,ink)+part(left,3,mint)+part(right,5,honey)+
        grip(left,y)+text(180,214,join?'（3 ＋ 5）× '+h+' ＝ '+8*h:'3 × '+h+' ＋ 5 × '+h+' ＝ '+8*h,green)+
        target('h',16,31,301,136),
        `分开算时先乘后加，合起来算时先算括号。\n3x ＋ 5x ＝ (3 ＋ 5)x ＝ 8x。因为两项都含相同的 x，可以把系数相加。`];
    },(_,x,y)=>[(165-y)/20],[['分开看',()=>[null,0]],['拼在一起',()=>[null,1]]]);

  register(['乘法公式','因式分解','图形的分割与拼补','边长变化与面积差'],
    '面积里为什么有两份 ab？',
    '沿上边拖动橙点，把边长 10 的正方形分成四块。绿色和蓝色是正方形，两个橙色长方形的边长都是 a 和 b。',235,
    [['边长 a',1,9,6]],a=>{
      const b=10-a,z=17*a,w=17*b;
      const piece=(x,y,width,height,c,value)=>rect(x,y,width,height,c)+
        text(x+width/2,y+height/2+5,value,ink,Math.min(width,height)<20?12:15);
      const image=piece(33,37,z,z,mint,'a²')+piece(33+z,37,w,z,honey,'ab')+
        piece(33,37+z,z,w,honey,'ab')+piece(33+z,37+z,w,w,sky,'b²')+
        line(33+z,37,33+z,207,'white',2)+line(33,37+z,203,37+z,'white',2)+
        grip(33+z,37)+text(117,20,'a ＋ b ＝ 10',ink)+
        text(280,54,'a ＝ '+a,green)+text(280,83,'b ＝ '+b,blue)+text(280,125,'a² ＝ '+a*a,green)+
        text(280,156,'2ab ＝ '+2*a*b,amber)+text(280,187,'b² ＝ '+b*b,blue)+target('a',23,25,191,185);
      return [image,`(a ＋ b)² ＝ a² ＋ 2ab ＋ b²。\n四块面积之和 ${a*a} ＋ ${2*a*b} ＋ ${b*b} ＝ 100。反过来，可以把这个完全平方式分解为 (a ＋ b)²。`];
    },(_,x)=>[(x-33)/17],[['均分',()=>[5]],['互换',a=>[10-a]]]);

  register(['反比例函数','正比例与反比例','函数的对应与取值'],
    '输入加倍，输出一定加倍吗？',
    '横拖数轴上的蓝点选择输入。切换正比例和反比例，观察同一个 x 对应的 y 和图上点的位置。只画坐标范围内的部分。',270,
    [['输入 x',-5,5,2],['系数 k',1,5,4],['关系',0,1,1,1,n=>n?'反比例':'正比例']],(x,k,inv)=>{
      const X=u=>130+21*u,Y=v=>125-21*v;
      const curve=sign=>`<polyline points="${repeat(121,i=>{
        const u=sign*(k/5+(5-k/5)*i/120);return X(u)+','+Y(k/u)+' ';
      })}" fill="none" stroke="${green}" stroke-width="2.4"/>`;
      const value=inv?frac(k*Math.sign(x),Math.abs(x)||1):k*x;
      const valid=!inv||x!==0,y=inv?(x?k/x:0):k*x,inside=Math.abs(y)<=5;
      const image=gridAt(25,20,10,10,21)+arrow(14,125,249,125,ink)+arrow(130,236,130,7,ink)+
        text(254,145,'x',ink,14)+text(144,15,'y',ink,14)+
        (inv?curve(-1)+curve(1):line(X(-5/k),Y(-5),X(5/k),Y(5),green,2.5))+
        (valid&&inside?line(X(x),Y(y),130,Y(y),blue,1.4,'4 4')+line(X(x),Y(y),X(x),125,blue,1.4,'4 4')+dot(X(x),Y(y),5,amber):'')+
        tag(295,57,inv?'y ＝ '+k+'/x':'y ＝ '+k+'x',green,105)+text(295,96,'x ＝ '+x,blue)+
        text(295,132,valid?'y ＝ '+value:'没有定义',amber,15)+text(295,184,inside?'每格为 1':'点在图外',ink,14)+
        line(25,250,235,250,blue,3)+grip(X(x),250,blue)+target('x',13,228,237,41);
      return [image,!valid?'反比例函数的分母不能是 0，所以 x ＝ 0 时没有对应的 y。':
        (inv?`输入 ${x} 对应输出 ${value}。乘积 xy ＝ ${k} 不变。只看同一支，x 增大时 y 减小。`:
          `输入 ${x} 对应输出 ${value}。正比例函数的图像经过原点。x 不为 0 时，y / x ＝ ${k}。`)];
    },(_,x)=>[(x-130)/21],[['正比例',()=>[null,null,0]],['反比例',()=>[null,null,1]],['试试 0',()=>[0]]]);

  register(['二次方程的根与判别式','平方根和立方根','一元二次方程的解法'],
    '抛物线与横轴有几个交点？',
    '拖动纵轴上的顶点改变常数 c。在实数范围内，交点的横坐标就是方程 x² ＋ c ＝ 0 的根。',255,
    [['常数 c',-9,5,-4]],c=>{
      const X=x=>180+34*x,Y=y=>90-y*13;
      const curve=repeat(161,i=>{
        const x=(i-80)/80*Math.sqrt(6-c);return X(x)+','+Y(x*x+c)+' ';
      });
      const value=c<0?(Number.isInteger(Math.sqrt(-c))?String(Math.sqrt(-c)):'√'+(-c)):'0';
      const caption=c<0?'两个不同实根':c===0?'两个相等实根':'没有实根';
      const image=repeat(9,i=>line(X(i-4),12,X(i-4),214,grid))+
        repeat(16,i=>line(44,Y(i-9),316,Y(i-9),grid))+
        arrow(29,90,332,90,ink)+arrow(180,217,180,5,ink)+text(344,96,'x')+text(193,15,'y')+
        repeat(7,i=>i===3?'':text(X(i-3),107,i-3,ink,12))+
        `<polyline points="${curve}" stroke="${green}" stroke-width="2.8" fill="none"/>`+
        (c<0?dot(X(-Math.sqrt(-c)),90,6,blue)+dot(X(Math.sqrt(-c)),90,6,blue):'')+
        grip(180,Y(c))+tag(180,240,caption,green,182)+target('c',124,10,112,209);
      return [image,`x²${mathSigns(c)} ＝ 0，即 x² ＝ ${-c}。判别式 Δ ＝ −4c ＝ ${-4*c}。\n`+
        (c<0?`两根是 ${value} 和 −${value}。其中非负的 ${value} 是 ${-c} 的算术平方根。`:c===0?'两个相等的实根都是 0，图上只有一个交点。':'实数的平方不能为负数，所以没有实根。')];
    },(_,x,y)=>[(90-y)/13],[['两个交点',()=>[-4]],['相切',()=>[0]],['不相交',()=>[2]]]);

  register(['二次根式','实数的分类与估值'],
    '根号里的数夹在哪两个平方数之间？',
    '横拖底部圆点改变正方形的面积。用相邻整数边长的正方形作参照，再看它的边长在数轴上的位置。',246,
    [['面积',1,49,13]],n=>{
      const a=Math.floor(Math.sqrt(n)),b=a+1,s=22*Math.sqrt(n),isInt=a*a===n;
      let factor=a;
      while(n%(factor*factor))factor--;
      const exact=isInt?String(a):(factor===1?'':factor)+'√'+(n/(factor*factor));
      const image=rect(24,184-s,s,s,mint)+
        (isInt?'':polygon([[24,184],[24,184-b*22],[24+b*22,184-b*22],[24+b*22,184]],'none',amber))+
        polygon([[24,184],[24,184-a*22],[24+a*22,184-a*22],[24+a*22,184]],'none',green)+
        text(264,38,'面积 '+n,green)+text(264,72,'边长 '+exact,ink,17)+
        text(264,103,(isInt?'＝ ':'≈ ')+round(Math.sqrt(n)),ink)+
        line(206,149,324,149,blue,2)+text(204,175,a,blue)+text(324,175,b,blue)+
        dot(206+(Math.sqrt(n)-a)*118,149,6,amber)+
        line(25,216,335,216,green,3)+grip(25+(n-1)*310/48,216)+target('n',6,193,348,50);
      return [image,isInt?`${a}² ＝ ${n}，所以 √${n} ＝ ${a}，它是整数，也是有理数。`:
        `${a}² ＜ ${n} ＜ ${b}²，所以 ${a} ＜ √${n} ＜ ${b}。\n√${n} 是无理数。最简形式为 ${exact}，保留两位小数约为 ${Math.sqrt(n).toFixed(2)}。`];
    },(_,x)=>[1+(x-25)*48/310],[['正好 9',()=>[9]],['试试 12',()=>[12]],['试试 13',()=>[13]]]);


  register(['分数加减与比较'],'不同大小的份，怎样放在一起比？',
    '两条纸带同样长。拖动各自的圆点，第一条按四等份分，第二条按六等份分。底部用十二分之一作共同单位拼接。',252,
    [['第一条（份）',0,4,1],['第二条（份）',0,6,2]],(a,b)=>{
      const row=(y,n,d,c)=>rect(25,y,240,34,'#dfeaec',5)+rect(25,y,240*n/d,34,c,5)+
        repeat(11,i=>line(45+20*i,y,45+20*i,y+34,'white',1.4))+
        repeat(d-1,i=>line(25+240*(i+1)/d,y,25+240*(i+1)/d,y+34,ink,2))+
        grip(25+240*n/d,y+17,c)+text(310,y+15,n+'/'+d,c,16)+text(310,y+34,n*12/d+'/12',ink,14);
      const u=3*a,v=2*b;
      const image=row(18,a,4,green)+row(78,b,6,amber)+
        text(180,148,a+'/4  '+compare(u,v)+'  '+b+'/6',ink,17)+
        rect(24,171,312,29,'#e1ebec',3)+rect(24,171,u*13,29,green)+rect(24+u*13,171,v*13,29,amber)+
        repeat(23,i=>line(37+i*13,171,37+i*13,200,'white',1.3))+
        line(180,165,180,208,ink,2)+text(24,223,'0')+text(180,223,'1')+text(336,223,'2')+
        target('a',8,7,276,57)+target('b',8,65,276,60);
      return [image,`通分后是 ${u}/12 和 ${v}/12。\n相加得到 ${u+v}/12 ＝ ${frac(u+v,12)}。较大的减去较小的，相差 ${frac(Math.abs(u-v),12)}。`];
    },(id,x)=>id==='a'?[(x-25)/60]:[null,(x-25)/40],
    [['拼成 1',()=>[2,3]],['超过 1',()=>[3,4]],['相差多少',()=>[1,4]]]);

  register(['分数乘除法','小数乘除法','面积单位与换算'],
    '两次取一部分，交叠处有多大？',
    '大正方形边长 1 dm，共 100 个 1 cm² 的小格。横拖上方圆点选宽度，竖拖左侧圆点选高度。深色是两者交叠的部分。',247,
    [['宽（cm）',1,10,6],['高（cm）',1,10,4]],(a,b)=>{
      const v=a*b;
      const image=repeat(100,i=>{
        const u=i%10,w=Math.floor(i/10);
        return rect(39+u*18,37+w*18,17,17,u<a&&w<b?green:u<a?sky:w<b?honey:'#dce9ed',1);
      })+line(39,22,219,22,blue,3)+grip(39+a*18,22,blue)+
        line(22,37,22,217,amber,3)+grip(22,37+b*18)+
        text(286,56,'宽 '+a+'/10',blue)+text(286,88,'高 '+b+'/10',amber)+
        text(286,133,'交叠',green)+text(286,159,v+' 格',green,18)+
        text(286,193,v+'/100',ink,16)+
        text(127,238,'1 dm² ＝ 100 cm²',ink,15)+target('a',39,0,204,45)+target('b',0,36,38,201);
      return [image,`${a}/10 × ${b}/10 ＝ ${v}/100 ＝ ${frac(v,100)}。\n${a/10} × ${b/10} ＝ ${v/100}，交叠面积为 ${v} cm²，也就是 ${v/100} dm²。用面积除以宽可求高。`];
    },(id,x,y)=>id==='a'?[(x-39)/18]:[null,(y-37)/18],
    [['一半的一半',()=>[5,5]],['整个正方形',()=>[10,10]]]);

  register(['分式的性质与运算','分式方程与验根'],
    '约掉的因式还有限制吗？',
    '拖动数轴上的圆点选择 x，比较约分前后能否代入。再调整等式右侧的数，检验算出的候选值。',241,
    [['代入 x',-4,6,2],['等式右侧',-2,6,2]],(x,b)=>{
      const ok=x!==1,solution=b-1;
      const image=text(83,32,'x² − 1',ink,18)+line(29,43,137,43,ink,2)+text(83,67,'x − 1',ink,18)+
        arrow(154,43,202,43,blue)+text(272,49,'x ＋ 1',green,18)+text(180,94,'约分时保留 x ≠ 1',amber)+
        tag(89,133,ok?'原式值 '+(x+1):'分母为零',ok?green:amber,144)+
        tag(270,133,'x ＋ 1 ＝ '+(x+1),blue,144)+line(30,181,330,181,ink,2)+
        repeat(11,i=>line(30+30*i,174,30+30*i,188,ink)+text(30+30*i,207,i-4,i===5?amber:ink,13))+
        dot(180,181,7,amber)+dot(180,181,4,'white')+grip(150+30*x,164,blue)+
        text(180,233,'方程目标 · 原式 ＝ '+b,blue,14)+target('x',9,144,342,66);
      return [image,(ok?`代入 x ＝ ${x}，原式和化简式的值都是 ${x+1}。`:'x ＝ 1 时原式没有意义，即使化简式可以算出 2。')+
        `\n由 x ＋ 1 ＝ ${b} 得到 x ＝ ${solution}。`+(solution===1?'这个候选值使原分母为零，必须舍去，方程无解。':'原分母不为零，代回成立。')];
    },(_,x)=>[(x-150)/30],[['试试 1',()=>[1]],['检验候选值',(x,b)=>[b-1]],['有解的例子',()=>[3,4]]]);

  register(['多位数乘法'],'第二行积为什么左移一位？',
    '拖动十位和个位下方的圆点，改变第二个两位数。观察两行部分积的数位，最后把它们相加。',252,
    [['第一个数',10,99,34],['第二个数十位',1,9,2],['第二个数个位',0,9,3]],(a,b,c)=>{
      const n=10*b+c;
      const digits=(v,y,color)=>String(v).split('').reverse().map((d,i)=>text(160-i*29,y,d,color,19)).join('');
      const image=repeat(4,i=>rect(59+i*29,12,28,212,i%2?'#dae9ef':'#e2f3ed',3))+
        digits(a,40,ink)+text(49,69,'×',ink,18)+text(131,69,b,amber,19)+text(160,69,c,green,19)+
        line(44,84,176,84,ink)+digits(a*c,113,green)+digits(a*b*10,151,amber)+line(44,164,176,164,ink,2)+
        digits(a*n,196,ink)+text(265,33,'十位 '+b,amber,15)+line(208,56,328,56,amber,3)+grip(208+(b-1)*15,56)+
        text(266,100,'个位 '+c,green,15)+line(208,124,328,124,green,3)+grip(208+c*120/9,124,green)+
        text(266,164,'两行分别乘',ink,14)+text(266,189,c+' 和 '+b*10,ink,17)+
        text(180,241,a+' × '+n+' ＝ '+a*n,blue)+target('b',187,5,162,75)+target('c',187,81,162,67);
      return [image,`先算 ${a} × ${c} ＝ ${a*c}。十位上的 ${b} 表示 ${10*b}，所以第二行是 ${a} × ${10*b} ＝ ${a*b*10}。\n两行相加，${a*c} ＋ ${a*b*10} ＝ ${a*n}。`];
    },(id,x)=>id==='b'?[null,1+(x-208)/15]:[null,null,(x-208)*9/120],
    [['个位是 0',()=>[34,2,0]],['个位是 3',()=>[34,2,3]]]);

  register(['计数与顺序','间隔与端点'],
    '从左数和从右数，一样吗？',
    '把小树排成一行。横拖上方圆点选择一棵树，再改变总数。每两棵相邻的小树之间只有一个间隔。',226,
    [['树的总数',5,12,9],['左起第几棵',0,11,2,1,n=>n+1,n=>n-1]],(n,p)=>{
      const a=Math.min(p,n-1),b=n-1-a,x=27+306*a/(n-1);
      const image=text(180,23,'一共 '+n+' 棵',green)+line(27,51,333,51,green,3)+grip(x,51)+
        repeat(n,i=>{
          const u=27+306*i/(n-1);
          return rect(u-3,105,6,26,'#936041',2)+polygon([[u,70],[u-12,111],[u+12,111]],a===i?honey:mint,a===i?amber:green,1.6)+
            (i<n-1?line(u+5,138,u+306/(n-1)-5,138,blue,2):'');
        })+arrow(21,157,115,157,green)+arrow(339,157,245,157,amber)+
        text(83,185,'左起第 '+(a+1)+' 棵',green)+text(277,185,'右起第 '+(b+1)+' 棵',amber)+
        text(180,214,(n-1)+' 个间隔',ink)+target('p',7,30,346,101);
      return [image,`左起第 ${a+1} 棵，右起第 ${b+1} 棵。${a+1} ＋ ${b+1} − 1 ＝ ${n}，减去的是被数了两次的那一棵。\n两端都有树，间隔数比树的总数少 1。`];
    },(_,x,y,n)=>[null,(x-27)*(n-1)/306],[['最左边',()=>[null,0]],['最右边',n=>[n,n-1]]]);


  register(['路程、速度与时间','函数图像中的变化过程','速度图与累计路程','单位量与合并平均速率'],
    '中途休息，平均速度怎么算？',
    '骑行 1 小时，休息半小时，再骑 1 小时。横拖图上的时间线，比较路程图的高度和速度图中已走过部分的面积。',264,
    [['经过（分）',0,150,75,5],['前段（km/h）',6,18,12,2],['后段（km/h）',6,18,16,2]],(m,a,b)=>{
      const x=56+1.8*m,part1=Math.min(m,60)/60,part2=Math.max(0,m-90)/60,s=a*part1+b*part2;
      const image=text(92,19,'路程（km）',blue,14)+text(265,19,round(s)+' km',blue)+
        text(106,146,'速度（km/h）',green,14)+
        repeat(6,i=>line(56+54*i,27,56+54*i,225,grid,1,'4 3')+text(56+54*i,242,30*i,ink,12))+
        repeat(3,i=>line(56,108-i*36,326,108-i*36,grid)+text(40,113-i*36,16*i,ink,13))+
        repeat(3,i=>line(56,225-i*36,326,225-i*36,grid)+text(40,230-i*36,9*i,ink,13))+
        line(56,108,164,108-a*2.25,blue,3)+line(164,108-a*2.25,218,108-a*2.25,blue,3)+
        line(218,108-2.25*a,326,108-(a+b)*2.25,blue,3)+
        rect(56,225-4*a,108*part1,a*4,mint)+rect(218,225-4*b,108*part2,b*4,mint)+
        line(56,225-4*a,164,225-4*a,green,3)+line(164,225,218,225,green,3)+line(218,225-4*b,326,225-4*b,green,3)+
        line(x,27,x,120,amber,1.8,'4 3')+line(x,152,x,225,amber,1.8,'4 3')+grip(x,108-2.25*s)+
        text(195,260,'经过时间（分）',ink,13)+target('t',49,26,295,205);
      const state=m===150?'行程结束':m<60?'第一段骑行':m<90?'正在休息':'第二段骑行';
      return [image,`${state}，累计路程约 ${round(s)} km。`+(m?`从出发到此时的平均速度约为 ${round(60*s/m)} km/h。`:'还没有经过一段时间，不能计算平均速度。')+
        `\n全程平均速度 ＝ (${a} ＋ ${b}) ÷ 2.5 ＝ ${(a+b)/2.5} km/h，休息时间也要计入。`];
    },(_,x)=>[(x-56)/1.8],[['休息开始',()=>[60]],['再出发',()=>[90]],['到终点',()=>[150]]]);

  const oval=(x,y,a,b,col,stroke=ink)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${col}" stroke="${stroke}" stroke-width="1.5"/>`;
  register(['圆柱和圆锥','几何体的截面'],
    '等底等高，横截面都一样大吗？',
    '左右两个立体的底面半径都是 4 cm，高都是 12 cm。拖动橙点，让截面保持与底面平行。椭圆表示斜着看时的圆。',248,
    [['离底高度（cm）',0,12,6]],h=>{
      const y=190-h*12,r=(12-h)/3,q=16*r;
      const image=oval(88,190,64,18,'#b1ddcf')+rect(24,46,128,144,'#ccece7')+
        line(24,46,24,190,ink,1.5)+line(152,46,152,190,ink,1.5)+oval(88,46,64,18,'#edf9f4')+
        oval(266,190,64,18,'#b8d5e2')+polygon([[202,190],[266,46],[330,190]],'#cee6f2',blue,1.5)+
        oval(88,y,64,18,honey,amber)+(q?oval(266,y,q,q*18/64,honey,amber):dot(266,y,5,amber))+
        line(88,190,88,46,green,1.5,'5 3')+line(266,190,266,46,blue,1.5,'5 3')+
        line(24,y,331,y,amber,1.5,'5 3')+grip(179,y)+
        text(88,21,'圆柱',green)+text(266,21,'圆锥',blue)+
        text(88,233,'截面半径 4 cm',green,14)+text(266,233,q?'半径 '+frac(12-h,3)+' cm':'顶点',blue,14)+
        target('height',110,30,142,179);
      return [image,`距底面 ${h} cm。圆柱的截面面积保持 16π cm²。`+
        (q?`圆锥的截面面积为 ${frac((12-h)*(12-h),9)}π cm²。`:'圆锥的截面缩到顶点，面积为 0。')+
        '\n整个圆柱的体积为 192π cm³，等底等高的圆锥体积是它的三分之一，即 64π cm³。'];
    },(_,x,y)=>[(190-y)/12],[['底面',()=>[0]],['半高',()=>[6]],['顶部',()=>[12]]]);

  register(['几何体的展开图','棱柱的顶点、棱和面'],
    '沿五条折痕把纸片折成正方体',
    '横拖底部圆点，看四块侧面和上盖怎样合拢。完全折好后，同色的一对面互相平行。投影随折叠自动调整大小，不能直接量图上的长度。',265,
    [['侧面折起（°）',0,90,25,5]],a=>{
      const c=Math.cos(rad(a)),s=Math.sin(rad(a));
      const A=[0,0,0],B=[1,0,0],C=[1,1,0],D=[0,1,0];
      const P=[0,1+c,s],Q=[1,1+c,s];
      const faces=[
        [A,B,C,D,mint],
        [D,C,Q,P,honey],[A,B,[1,-c,s],[0,-c,s],honey],
        [A,D,[-c,1,s],[-c,0,s],sky],[B,C,[1+c,1,s],[1+c,0,s],sky],
        [P,Q,[1,1+c+Math.cos(rad(a*2)),s+Math.sin(rad(a*2))],[0,1+c+Math.cos(rad(a*2)),s+Math.sin(rad(a*2))],mint]
      ];
      const project=([x,y,z])=>[x+.5*y,-.57*y-z],depth=([x,y,z])=>.5*x-y+.57*z;
      const polys=faces.map(f=>({pts:f.slice(0,4).map(project),c:f[4],d:f.slice(0,4).reduce((t,p)=>t+depth(p),0)}));
      const bounds=i=>{const v=polys.flatMap(f=>f.pts.map(p=>p[i]));return [Math.min(...v),Math.max(...v)];};
      const [l,r]=bounds(0),[t,b]=bounds(1),scale=Math.min(300/(r-l),178/(b-t));
      const image=polys.sort((f,g)=>f.d-g.d).map(f=>polygon(f.pts.map(([x,y])=>[180+(x-(l+r)/2)*scale,101+(y-(t+b)/2)*scale]),f.c,ink,1.6)).join('')+
        line(40,222,320,222,blue,4)+grip(40+280*a/90,222,blue)+
        text(49,252,'展开',blue,14)+text(180,252,a+'°',ink)+text(311,252,'闭合',blue,14)+
        target('angle',20,198,320,65);
      return [image,(a===0?'6 个正方形通过 5 条折痕连成一张展开图。':a===90?'此时围成正方体，3 对相对的面互相平行。':'每条折痕都在转动，上盖还跟着后侧面一起转。')+
        '\n折好后有 6 个面、12 条棱、8 个顶点。每条棱属于两个面，所以棱数是 6 × 4 ÷ 2 ＝ 12。'];
    },(_,x)=>[(x-40)*90/280],[['展开',()=>[0]],['折一半',()=>[45]],['合上',()=>[90]]]);

  register(['圆与切线','圆的弦与半径'],
    '一条直线与圆有几个交点？',
    '圆的半径为 5 格。上下拖动直线，让它保持水平。虚线表示从圆心向直线作的垂线。',253,
    [['直线的纵坐标',-6,6,3]],a=>{
      const y=119-16*a,dist=Math.abs(a),half=Math.sqrt(Math.max(0,25-a*a));
      const type=dist===5?'相切':dist<5?'相交':'相离';
      const image=gridAt(26,23,12,12,16)+dot(122,119,80,'#d4ede6aa')+
        arc(122,119,80,0,180,green)+arc(122,119,80,180,360,green)+
        line(10,y,229,y,amber,2)+line(122,119,122,y,ink,2,'4 4')+
        (dist?line(122,y+Math.sign(a)*9,131,y+Math.sign(a)*9,ink)+line(131,y+Math.sign(a)*9,131,y,ink):'')+
        (dist<=5?line(122-16*half,y,122+16*half,y,blue,4)+dot(122-16*half,y,5,blue)+dot(122+16*half,y,5,blue):'')+
        dot(122,119,4,green)+text(109,137,'O',ink,14)+grip(224,y)+
        text(291,60,'半径 5',green)+text(291,94,'距离 '+dist,amber)+tag(291,139,type,blue,102)+
        text(291,184,(dist===5?1:dist<5?2:0)+' 个交点',ink,14)+target('line',18,8,221,222);
      return [image,`圆心到直线的距离 ${dist} ${compare(dist,5)} 5，直线与圆${type}。\n`+
        (dist===5?'经过切点的半径垂直于切线。':dist<5?`垂足平分弦。半弦长为 √(${25-a*a})，弦长约为 ${round(2*half)} 格。`:'直线与圆没有公共点。')];
    },(_,x,y)=>[(119-y)/16],[['经过圆心',()=>[0]],['相切',()=>[5]],['相离',()=>[6]]]);

  register(['圆周角与圆心角'],
    '弧不变，圆周角会变吗？',
    '橙色小弧的两端是 A 和 B。拖动下方蓝点 C，比较同一条弧所对的圆周角 ACB 和圆心角 AOB。',247,
    [['圆心角（°）',40,160,100,10],['C 的方位（°）',205,335,250,5]],(a,d)=>{
      const P=f=>[125+93*Math.cos(rad(f)),122-93*Math.sin(rad(f))];
      const A=P(90+a/2),B=P(90-a/2),C=P(d),O=[125,122];
      const image=dot(...O,93,'#e4f2f0')+arc(...O,93,0,180,green)+arc(...O,93,180,360,green)+
        line(...C,...A,blue,2)+line(...C,...B,blue,2)+line(...O,...A,amber,2)+line(...O,...B,amber,2)+
        arc(...O,93,90-a/2,90+a/2,amber,4)+arc(...O,20,90-a/2,90+a/2,amber)+
        dot(...O,4,ink)+text(125,141,'O',ink,14)+text(A[0]-13,A[1]-8,'A',amber)+text(B[0]+13,B[1]-8,'B',amber)+
        grip(...C,blue)+text(C[0],C[1]+23,'C',blue)+text(291,66,'∠AOB',amber)+text(291,96,a+'°',amber,21)+
        text(291,152,'∠ACB',blue)+text(291,182,a/2+'°',blue,21)+target('C',18,138,217,105);
      return [image,`C 在另一段弧上移动时，∠ACB 仍为 ${a/2}°。它等于同弧所对圆心角 ${a}° 的一半。`];
    },(_,x,y)=>[null,360-Math.atan2(Math.max(0,y-122),x-125)*180/Math.PI],
    [['移动 C',()=>[null,310]],['改变弧长',()=>[60]]]);


  register(['数据的离散程度','百分位数与箱线图','排名、并列与达标人数'],
    '平均数不动，数据还能怎么变？',
    '横拖橙点，让两条记录绕 5 对称移动。箱体两端取排序后前四项、后四项各自的中位数，两条须延伸到最小值和最大值。',264,
    [['与 5 的距离',0,5,4],['达标线',1,10,6]],(d,t)=>{
      const xs=[5-d,3,4,5,5,6,7,5+d].sort((a,b)=>a-b),q1=(xs[1]+xs[2])/2,q3=(xs[5]+xs[6])/2;
      const X=v=>35+v*29,seen=Array(11).fill(0),var0=xs.reduce((s,w)=>s+(w-5)**2,0)/8;
      const image=text(180,24,'按从小到大排列',ink,14)+
        repeat(8,i=>text(39+40*i,50,xs[i],xs[i]>=t?green:ink,15))+
        line(X(t),62,X(t),198,blue,1.7,'5 3')+xs.map(v=>dot(X(v),108-12*seen[v]++,5.5,v>=t?green:blue)).join('')+
        line(X(xs[0]),146,X(xs[7]),146,ink)+[xs[0],xs[7]].map(v=>line(X(v),135,X(v),157,ink,2)).join('')+
        rect(X(q1),128,X(q3)-X(q1),36,mint,3)+line(X(5),128,X(5),164,green,3)+
        line(35,181,325,181,ink)+repeat(11,i=>text(X(i),201,i,ink,13))+
        line(X(5-d),226,X(5+d),226,amber,3)+dot(X(5-d),226,5,amber)+grip(X(5+d),226)+
        text(180,253,'平均数 5　方差 '+var0,green,15)+target('d',13,204,335,39);
      return [image,`最小值、下四分位数、中位数、上四分位数、最大值依次是 ${[xs[0],q1,5,q3,xs[7]].join('，')}。极差 ${xs[7]-xs[0]}。\n8 个数离均值的平方差总和除以 8，方差为 ${var0}。达到或超过 ${t} 的有 ${xs.filter(v=>v>=t).length} 个，并列者都计入。`];
    },(_,x)=>[Math.abs(x-180)/29],[['收拢',()=>[0]],['拉开',()=>[5]],['含并列值',()=>[2,5]]]);

  register(['抽样与总体','加权平均数与合并比率'],
    '只看第一组，能代表全班吗？',
    '绿色表示愿意参加活动，浅绿色表示不参加，灰色为空位。横拖圆点改变两组人数，比较只看一组和合并全班数据的差别。两组内的比例都固定。',244,
    [['甲组人数',4,20,8,4],['乙组人数',4,20,16,4]],(a,b)=>{
      const row=(y,n,k,name)=>text(61,y+16,name,ink,15)+text(61,y+40,k+'/'+n,green,15)+
        repeat(20,i=>dot(126+21*(i%10),y+10+Math.floor(i/10)*19,7,i<k?green:i<n?mint:'#e2eaea'))+
        line(127,y+54,315,y+54,blue,2)+grip(127+188*(n-4)/16,y+54,blue);
      const yes=(3*a+b)/4;
      return [row(15,a,a*3/4,'甲组')+row(103,b,b/4,'乙组')+tag(180,209,'全班约 '+round(100*yes/(a+b))+'%',green,183)+
        target('a',104,37,235,60)+target('b',104,123,235,62),
        `只看甲组是 75%，只看乙组是 25%。全班 ${a+b} 人中有 ${yes} 人愿意参加，约占 ${round(100*yes/(a+b))}%。\n`+
        (a===b?'两组人数相等，此时两组百分比的平均值恰好等于全班比例。':'两组人数不同，直接把两个百分比取平均会得到错误结果。')+'只选一组调查，样本可能缺乏代表性。'];
    },(id,x)=>id==='a'?[4+(x-127)*16/188]:[null,4+(x-127)*16/188],
    [['人数相等',()=>[12,12]],['甲组更大',()=>[20,4]],['乙组更大',()=>[4,20]]]);

  register(['统计表的行与列','统计口径与缺失记录','数据的类别与数量','数据整理与逐项核验'],
    '空白记录能当成零吗？',
    '每人只选一个项目。点表格中的格子，沿选中的行和列读数。改变二班的跳绳记录，检查合计是否仍然可算。',244,
    [['班级',0,1,1,1,v=>v?'二班':'一班'],['项目',0,2,1,1,v=>['跑步','跳绳','游泳'][v]],['二班跳绳',-1,8,-1,1,v=>v===-1?'未报':v+' 人']],(a,b,k)=>{
      const matrix=[[5,6,3],[7,k,4]],rows=['一班','二班'],cols=['跑步','跳绳','游泳'];
      const fmt=v=>v<0?'—':v;
      const image=text(181,24,'报名人数（人）',ink)+repeat(3,j=>text(113+89*j,55,cols[j],j===b?blue:ink,15))+
        repeat(2,i=>text(35,92+48*i,rows[i],a===i?green:ink,15)+repeat(3,j=>{
          const x=72+89*j,y=67+48*i,on=a===i&&b===j;
          return rect(x,y,82,42,on?green:a===i?mint:b===j?sky:'#e0eaea',6)+
            text(x+41,y+27,fmt(matrix[i][j]),on?'white':ink,18)+target('!'+i+j,x,y,82,42);
        }))+text(180,186,'“—” 代表未上报',amber,14)+text(180,221,k<0?'总人数待核实':'合计 '+(25+k)+' 人',green);
      const value=matrix[a][b];
      return [image,`${rows[a]}${cols[b]}${value<0?'未上报':'有 '+value+' 人'}。`+(k===-1?'已知五格总共 25 人，不能确定全部人数。':
        `一班 14 人，二班 ${11+k} 人，总共 ${25+k} 人。`)+
        '\n0 是已确认没有人报名，未上报则是还不知道人数。'];
    },id=>[Number(id[1]),Number(id[2])],[['未上报',()=>[1,1,-1]],['确认为 0',()=>[1,1,0]],['补报 5 人',()=>[1,1,5]]]);

  register(['年月日与周期','月历方格中的日期关系','周期规律'],
    '月历上哪些星期多出现一次？',
    '点日历中的日期，比较前后相邻两周。再换月份或年份，找出比 28 天多出的几天落在星期几。',264,
    [['年份',1896,2104,2024],['月份',1,12,2],['日期',1,31,14,1,null,(y,m)=>new Date(Date.UTC(y,m,0)).getUTCDate()]],(y,m,d)=>{
      const weekdays=['一','二','三','四','五','六','日'];
      const first=(new Date(Date.UTC(y,m-1,1)).getUTCDay()+6)%7,days=new Date(Date.UTC(y,m,0)).getUTCDate();
      const day=Math.min(days,d),which=(day-1+first)%7;
      const leap=y%400===0||y%4===0&&y%100!==0;
      const image=text(180,25,y+' 年 '+m+' 月 · '+days+' 天',ink)+
        repeat(7,i=>text(42+46*i,54,weekdays[i],i===which?green:ink,15))+
        repeat(days,i=>{
          const slot=first+i,x=21+46*(slot%7),v=66+31*Math.floor(slot/7);
          return rect(x,v,42,28,(i+1===day?green:i>=28?honey:slot%7===which?mint:'#e9f0ef'),5)+
            text(x+21,v+19,i+1,i+1===day?'white':ink,14)+target('!'+(i+1),x,v,42,28);
        });
      const extra=Array.from({length:days-28},(_,i)=>'星期'+weekdays[(first+i)%7]).join('、');
      return [image,`${y} 年是${leap?'闰':'平'}年，2 月有 ${leap?29:28} 天。${m} 月 ${day} 日是星期${weekdays[which]}，同一列相邻日期相差 7 天。\n`+
        (extra?'本月有 4 个整周再加 '+(days-28)+' 天，'+extra+'各出现 5 次。':'恰有 4 个整周，各星期出现 4 次。')];
    },id=>[null,null,Number(id.slice(1))],[['1900 年',()=>[1900,2,28]],['2000 年',()=>[2000,2,29]],['2024 年',()=>[2024,2,29]]]);

  register(['图形中的数量规律','从两个角度计数','等步长计数'],
    '每行多一个，把三角形拼成长方形',
    '横拖圆点改变行数。绿点从第一行的 1 个开始，每行多 1 个。加上一份倒着排的橙点，再按行和列数一遍。',256,
    [['行数',1,8,5],['显示配对',0,1,1,1,n=>n?'显示':'隐藏']],(n,show)=>{
      const total=n*(n+1)/2;
      const image=repeat(n,i=>repeat(n+1,j=>j<=i||show?dot(38+21*j,28+22*i,8,j<=i?green:honey):'')+
        text(237,32+22*i,i+1,green,13))+
        text(298,57,'共 '+n+' 行',ink,14)+text(298,95,'绿点',green)+text(298,123,total+' 个',green,20)+
        line(30,212,324,212,blue,3)+grip(30+42*(n-1),212,blue)+text(180,244,show?'补齐后每行 '+(n+1)+' 个':'第 '+n+' 行有 '+n+' 个',ink)+
        target('n',10,188,340,47);
      return [image,`绿点一共有 ${Array.from({length:n},(_,i)=>i+1).join(' ＋ ')} ＝ ${total} 个。\n两份拼成 ${n} 行、${n+1} 列的长方形，所以一份有 ${n} × ${n+1} ÷ 2 ＝ ${total} 个。`];
    },(_,x)=>[1+(x-30)/42],[['只看绿点',()=>[null,0]],['拼成长方形',()=>[null,1]]]);

  register(['倍数关系','归一法与归总法','工作效率与总量'],
    '先求一份，再求几份',
    '机器每小时装盒数量相同。每个小方块代表一盒。上下拖动蓝点改变第一段工作时长，橙点调整计划时长。',247,
    [['每小时（盒）',1,8,4],['已工作（时）',1,6,3],['计划（时）',1,6,5]],(r,a,b)=>{
      const chart=(x,n,c,label)=>text(x+69,27,label,c)+repeat(n,i=>repeat(r,j=>rect(x+j*16,153-i*21,14,18,c,3)))+
        line(x+143,35,x+143,168,grid,3)+grip(x+143,172-21*n,c)+
        text(x+65,200,n+' 小时',ink,14)+text(x+65,227,n*r+' 盒',c,17);
      return [chart(17,a,blue,'已知记录')+chart(195,b,amber,'另一段计划')+
        target('a',9,34,166,143)+target('b',183,34,168,143),
        `已知 ${a} 小时装 ${a*r} 盒，先求每小时装 ${a*r} ÷ ${a} ＝ ${r} 盒。\n计划 ${b} 小时装 ${r} × ${b} ＝ ${r*b} 盒，是已知总量的 ${frac(b,a)} 倍。`];
    },(id,x,y)=>id==='a'?[null,(172-y)/21]:[null,null,(172-y)/21],
    [['时间加倍',()=>[null,3,6]],['同样时长',()=>[null,4,4]]]);


  register(['条件推理','天平称量与分支判断'],
    '九颗同样大小的球，哪颗比较轻？',
    '有一颗球比较轻，其余同重。先选一个编号藏入轻球。点天平下的步骤，第一次每盘放三颗，第二次每盘放一颗。观察哪边升高。',259,
    [['轻球编号',1,9,5],['称量步骤',1,2,1]],(n,t)=>{
      const group=Math.floor((n-1)/3),list=[group*3+1,group*3+2,group*3+3];
      const left=t===1?[1,2,3]:[list[0]],right=t===1?[4,5,6]:[list[1]],rest=t===1?[7,8,9]:[list[2]];
      const delta=left.includes(n)?-11:right.includes(n)?11:0;
      const pan=(x,y,set)=>line(x,y,x-57,y+51,ink)+line(x,y,x+57,y+51,ink)+
        rect(x-60,y+51,120,8,blue,4)+set.map((v,i)=>{
          const u=x+(i-(set.length-1)/2)*31;
          return dot(u,y+36,13,honey)+text(u,y+41,v,ink,14);
        }).join('');
      const status=delta===0?'两边平衡':delta<0?'左盘升高':'右盘升高';
      const image=text(180,24,'第 '+t+' 次 · '+status,green)+
        polygon([[180,62],[160,151],[200,151]],mint,green)+rect(139,150,82,9,green,4)+
        line(70,62+delta,290,62-delta,ink,6)+dot(180,62,7,honey)+
        pan(70,62+delta,left)+pan(290,62-delta,right)+
        text(178,184,'未上秤的候选球',ink,14)+rest.map((v,i)=>{
          const u=180+(i-(rest.length-1)/2)*38;
          return dot(u,208,14,honey)+text(u,213,v,ink,14);
        }).join('')+tag(180,247,t===1?'再称一次':'回看第一次',green,145)+target('!t',92,224,176,34);
      return [image,`${status}。${delta===0?'两盘一样重，轻球在未上秤的一组。':'轻球在升高的那边。'}\n`+
        (t===1?'还可能是 '+list.join('、')+' 号。从这三颗中选两颗再称。':'确定轻球是 '+n+' 号。三种可能正好对应天平的三种结果。')];
    },(_,x,y,n,t)=>[n,3-t],[['试左盘',()=>[2,1]],['试右盘',()=>[5,1]],['试平衡',()=>[8,1]]]);

  register(['整数大小比较','等号与大小关系'],
    '先比哪一位？',
    '点任一张数字牌就能改变这一位。左边是十位，右边是个位。比较两个两位数，先看哪一位最早不同。',220,
    [['左边十位',1,9,5],['左边个位',0,9,2],['右边十位',1,9,4],['右边个位',0,9,9]],(a,b,c,d)=>{
      const v=[a,b,c,d],l=10*a+b,r=10*c+d;
      const image=v.map((n,i)=>{
        const x=[47,109,249,311][i],active=l!==r&&(a===c?i%2===1:i%2===0);
        return text(x,28,i%2?'个位':'十位',ink,14)+rect(x-27,42,54,85,active?honey:mint,9)+
          text(x,96,n,ink,36)+target('!'+i,x-28,38,56,94);
      }).join('')+text(180,96,compare(l,r),green,28)+text(180,161,l+' '+compare(l,r)+' '+r,blue,21)+
        text(180,199,l===r?'两个数相等':a===c?'看个位':'看十位',green);
      return [image,a!==c?`十位分别是 ${a} 和 ${c}，已经能看出 ${l} ${compare(l,r)} ${r}。`:
        b!==d?`十位都是 ${a}，再比个位。${b} ${compare(b,d)} ${d}，所以 ${l} ${compare(l,r)} ${r}。`:'十位、个位都一样，两个数相等。'];
    },(id,x,y,...v)=>v.map((n,i)=>+id.slice(1)===i?(n===9?(i%2?0:1):n+1):n),
    [['十位相同',()=>[4,5,4,8]],['交换位置',(a,b,c,d)=>[c,d,a,b]],['一样大',(a,b)=>[a,b,a,b]]]);

  register(['列式时的条件与问题','逆运算与验算','图形代表的数','按流程逐步求值'],
    '先添再拿，原来有几个？',
    '篮中原有一些果子，先添入几个，再拿走几个。拖动橙点或蓝点改变数量。试着遮住起点，从最后的果子数倒推。',252,
    [['原来（个）',4,10,7],['添入（个）',1,5,3],['拿走（个）',1,4,2],['原数',0,1,1,1,n=>n?'遮住':'显示']],(a,b,c,hide)=>{
      const row=(y,n,l,col,hidden=false)=>text(49,y+5,l,ink,14)+rect(84,y-15,257,32,'#e5eeee',6)+
        (hidden?text(212,y+6,'★',green,21):repeat(n,i=>dot(97+i*16,y,6.7,col)));
      const image=row(30,a,'原来',green,hide)+row(115,a+b,'添入后',amber,hide)+row(200,a+b-c,'最后',green)+
        text(53,77,'加 '+b,amber)+line(110,73,318,73,amber,3)+grip(110+52*(b-1),73)+
        text(53,163,'减 '+c,blue)+line(110,158,318,158,blue,3)+grip(110+208*(c-1)/3,158,blue)+
        text(180,241,(hide?'★':a)+' ＋ '+b+' − '+c+' ＝ '+(a+b-c),ink)+
        target('b',87,49,251,46)+target('c',87,136,251,44);
      return [image,hide?`最后有 ${a+b-c} 个。倒着想，先把拿走的 ${c} 个放回，再减去添入的 ${b} 个。点“揭开”核对。`:
        `倒推得到 ${a+b-c} ＋ ${c} − ${b} ＝ ${a}。\n正着验算，${a} ＋ ${b} ＝ ${a+b}，${a+b} − ${c} ＝ ${a+b-c}。`];
    },(id,x)=>id==='b'?[null,1+(x-110)/52]:[null,null,1+(x-110)*3/208],
    [['遮住',()=>[null,null,null,1]],['揭开',()=>[null,null,null,0]]]);

  register(['重复计数与容斥'],'两个小组一共多少人？',
    '填色小圆代表人，图形面积不表示人数。上下拖动中间的滑杆，改变两个小组都参加的人数。两个小组的成员可以重叠。',232,
    [['甲组人数',3,8,6],['乙组人数',3,8,5],['两组都参加',0,3,2]],(a,b,c)=>{
      const group=(x,n,col)=>repeat(n,i=>dot(x+(i%2)*22-11,84+Math.floor(i/2)*21,8,col));
      const image=oval(122,114,104,85,'#aee1cd80',green)+oval(238,114,104,85,'#a5d4ec80',blue)+
        text(93,62,'仅甲 '+(a-c),green,14)+text(268,62,'仅乙 '+(b-c),blue,14)+
        group(86,a-c,green)+group(272,b-c,blue)+repeat(c,i=>dot(172,91+i*23,8,amber))+
        line(199,82,199,151,ink,2)+grip(199,151-23*c)+
        text(180,221,'两组都参加 '+c+' 人',amber)+target('both',149,63,66,111);
      return [image,`甲组 ${a} 人加乙组 ${b} 人，其中 ${c} 人被数了两遍。\n至少参加一组的有 ${a} ＋ ${b} − ${c} ＝ ${a+b-c} 人。`];
    },(_,x,y)=>[null,null,(151-y)/23],[['没有重叠',()=>[null,null,0]],['完全相同',()=>[3,3,3]]]);

  register(['质量单位','计量单位与进率','小数点移动与数的大小'],
    '一袋有多重？换单位读秤',
    '拖动秤下的圆点改变袋里的质量。切换显示单位，观察同一袋东西换用克和千克表示时，数值怎样改变。',248,
    [['总质量（g）',0,3000,1350,50],['显示单位',0,1,1,1,v=>v?'千克':'克']],(m,kg)=>{
      const h=m/35,value=kg?(m/1000)+' kg':m+' g';
      const image=rect(94,23,172,96,'#d5e8ea',9)+rect(101,112-h,158,h,mint,5)+
        repeat(6,i=>line(104,111-i*14.3,117,111-i*14.3,blue,1.6))+
        rect(70,118,220,10,ink,4)+rect(51,128,258,56,'#659298',12)+rect(77,138,161,36,ink,6)+
        text(157,163,value,'white',20)+dot(270,156,18,honey)+text(270,162,kg?'g':'kg',amber,14)+
        target('!unit',246,133,49,49)+line(33,211,327,211,blue,3)+grip(33+m*294/3000,211,blue)+
        text(180,239,'1 千克 ＝ 1000 克',green,14)+target('m',15,189,331,43);
      return [image,`${m} 克 ＝ ${m/1000} 千克。等于 ${Math.floor(m/1000)} 千克 ${m%1000} 克。\n把克换成千克，数值要除以 1000。物品的质量不变。`];
    },(id,x,y,m,k)=>id==='!unit'?[m,1-k]:[(x-33)*3000/294],
    [['整千克',()=>[2000]],['不足一千克',()=>[450]],['换单位',(m,k)=>[m,1-k]]]);

  register(['数字编码与字段','用代数式表示多位数'],
    '相同座号，为什么不重号？',
    '点数字牌改变其中一位。约定用三位编码，左边一位表示班级，右边两位表示座号。座号须在 01 到 40 之间。',214,
    [['班级',1,6,3],['座号十位',0,4,0],['座号个位',0,9,7]],(a,b,c)=>{
      const value=b*10+c,valid=value>0&&value<=40;
      const image=text(78,25,'班级',green)+text(236,25,'两位座号',blue)+
        [a,b,c].map((n,i)=>{
          const x=[78,193,279][i];
          return rect(x-33,39,66,83,i?sky:mint,8)+text(x,94,n,ink,38)+target('!'+i,x-35,30,70,104);
        }).join('')+text(180,158,valid?a+' 班 '+value+' 号':'座号超出范围',valid?green:amber,17)+
        text(180,196,a+' × 100 ＋ '+b+' × 10 ＋ '+c+' ＝ '+(a*100+value),ink,15);
      return [image,valid?`编码 ${a}${b}${c}。座号只有一位时要补上 0。不同班级即便座号相同，第一位也不同。`:
        `两位座号 ${b}${c} 不符合规定。保留班级，只把座号改到 01 至 40 之间。`];
    },(id,x,y,...v)=>v.map((n,i)=>i!==Number(id[1])?n:i===0?n%6+1:i===1?(n+1)%5:(n+1)%10),
    [['三班 7 号',()=>[3,0,7]],['四班 7 号',()=>[4,0,7]],['检查 00',()=>[3,0,0]]]);


  register(['公因数与公倍数','质数与因数','奇数与偶数'],
    '找相同的因数，也找相同的倍数',
    '点选两行中的一个数，观察它有哪些因数。绿色小格表示整除，橙色表示两行都能整除。再看两个数的最小公倍数。',257,
    [['甲',1,12,8],['乙',1,12,12]],(a,b)=>{
      const g=gcd(a,b),l=a*b/g;
      const desc=n=>n===1?'1 既非质数也非合数':(n%2?'奇数':'偶数')+' · '+
        (Array.from({length:n-2},(_,i)=>i+2).some(i=>n%i===0)?'合数':'质数');
      const row=(y,n,name)=>text(97,y,name+' ＝ '+n,blue)+text(245,y,desc(n),ink,13)+repeat(12,i=>{
        const k=i+1,x=14+28*i,col=n%k?'#e0eaeb':g%k?mint:honey;
        return rect(x,y+14,25,32,col,4)+text(x+12,y+35,k,ink,13)+(n===k?line(x,y+50,x+25,y+50,blue,3):'');
      })+target(name,11,y+10,338,50);
      const common=Array.from({length:g},(_,i)=>i+1).filter(k=>g%k===0);
      return [row(27,a,'甲')+row(107,b,'乙')+text(180,198,'公因数 '+common.join('、'),amber,14)+
        tag(91,235,'最大公因数 '+g,green,152)+tag(268,235,'最小公倍数 '+l,blue,166),
        `${a} 和 ${b} 的最大公因数为 ${g}，最小公倍数为 ${l}。\n${a} × ${l/a} ＝ ${b} × ${l/b} ＝ ${l}。1 只有一个正因数，质数恰好有两个正因数。`];
    },(id,x)=>id==='甲'?[Math.floor((x-14)/28)+1]:[null,Math.floor((x-14)/28)+1],
    [['互质',()=>[8,9]],['倍数关系',()=>[4,12]],['试试 1',()=>[1,7]]]);

  register(['笔算除法','商的变化规律','除法中的零'],
    '从最高位试商，每次还剩多少？',
    '被除数最多三位。拖动蓝点改变除数。每次除完，把余数和下一位合起来再除。改变被除数时也可以试试 0。',248,
    [['被除数',0,999,408],['除数',0,9,4]],(a,b)=>{
      const row=(y,k,n,q,r)=>text(45,y,k,blue,14)+text(124,y,n,ink)+text(216,y,q,green)+text(308,y,r,amber);
      let rem=0;
      const digits=String(a).split('').map(Number);
      const image=text(180,25,a+' ÷ '+b,ink,19)+
        rect(13,40,334,30,'#cfe9e3',5)+row(61,'步骤','当前数','这一位商','余数')+
        (b?digits.map((v,i)=>{
          const n=10*rem+v,q=Math.floor(n/b);rem=n%b;
          return row(96+32*i,i+1,n,q,rem);
        }).join(''):text(180,133,'0 不能作除数',amber,17))+
        line(40,193,319,193,blue,3)+grip(40+31*b,193,blue)+
        repeat(10,i=>text(40+i*31,224,i,ink,13))+target('b',15,172,330,64);
      const sum=b?Math.floor(a/b):0;
      return [image,!b?'除数不能为 0。用乘法反查，任何数乘 0 都是 0，不能唯一确定商。':
        `商 ${sum}，余数 ${rem}。乘回检验，${b} × ${sum} ＋ ${rem} ＝ ${a}。\n`+
        (a===0?'0 除以非零数得 0。':'表中列出各位。商前面多余的零可省去，中间和末尾的零要占位。固定被除数，试试把除数从 2 换到 4。')];
    },(_,x)=>[null,(x-40)/31],[['中间有 0',()=>[408,4]],['零作被除数',()=>[0,4]],['零作除数',()=>[4,0]]]);

  register(['命题与反例','原命题与逆命题'],
    '交换条件和结论，还成立吗？',
    '在 1 到 20 的整数中点选一个数，看它在哪个集合里。先看条件，再看结论。反例必须满足条件却不满足结论。',253,
    [['选择数字',1,20,6],['命题方向',0,1,1,1,v=>v?'逆命题':'原命题']],(n,reverse)=>{
      const p=reverse?2:4,q=reverse?4:2,claim=n%p===0,conclusion=n%q===0;
      const image=text(180,27,'若能被 '+p+' 整除，则能被 '+q+' 整除',ink,16)+
        repeat(20,j=>{
          const i=j+1,x=23+j%5*64,y=43+Math.floor(j/5)*37;
          return rect(x,y,57,32,i%4===0?mint:i%2===0?honey:'#e0eaeb',5)+
            text(x+28,y+21,i,ink,15)+(n===i?line(x+6,y+29,x+51,y+29,blue,3):'')+target('!'+i,x,y,59,34);
        })+text(180,212,'绿色是 4 的倍数，橙色是其余偶数',ink,14)+
        text(180,238,!claim?'不满足条件':conclusion?'条件和结论都满足':'找到了反例',claim&&!conclusion?amber:green);
      return [image,`${n}${claim?'能':'不能'}被 ${p} 整除，${conclusion?'能':'不能'}被 ${q} 整除。\n`+
        (reverse?(claim&&!conclusion?'一条反例就足以否定逆命题。':'试选 6，检查它是否构成反例。'):
          '能被 4 整除的整数可写成 4k ＝ 2 × (2k)，所以一定能被 2 整除。')];
    },id=>[Number(id.slice(1))],[['原命题',()=>[null,0]],['逆命题',()=>[null,1]]]);

  register(['乘方的底数与指数','因数与积的符号'],
    '负号在括号里面还是外面？',
    '横拖底部的圆点，改变重复相乘的次数。第一行的负号在幂里面，第二行的负号在整个乘方外面。',228,
    [['底数绝对值',2,5,2],['指数',1,6,4]],(a,n)=>{
      const power=a**n,v=(-a)**n;
      const row=(y,inner,col)=>text(180,y,(inner?'(−'+a+')':'−'+a)+
        ['','¹','²','³','⁴','⁵','⁶'][n]+' ＝ '+(inner?v:-power),col,19)+
        text(180,y+29,(inner?'':'−（')+Array(n).fill(inner?'(−'+a+')':String(a)).join(' × ')+(inner?'':'）'),ink,14);
      const image=row(27,true,green)+row(100,false,amber)+line(35,174,325,174,blue,3)+
        repeat(6,i=>text(35+58*i,206,i+1,ink,13))+grip(35+58*(n-1),174,blue)+target('n',17,150,326,69);
      return [image,`第一行有 ${n} 个负因数，结果为${n%2?'负':'正'}。第二行先算 ${a} 的 ${n} 次方，再取相反数，结果总是负数。\n`+
        (n%2?'指数为奇数，两个结果相同。':'指数为偶数，两个结果互为相反数。')];
    },(_,x)=>[null,1+(x-35)/58],[['奇数次',()=>[null,3]],['偶数次',()=>[null,4]]]);

  register(['科学记数法'],
    '小数点移动，指数怎样变？',
    '横拖底部圆点移动小数点，保持有效数字不变。观察每次乘 10 或除以 10 时指数的变化。',220,
    [['首位数字',1,9,3],['第二位',1,9,6],['指数',-5,6,-3]],(a,b,n)=>{
      const val=n<1?'0.'+'0'.repeat(Math.max(0,-n-1))+a+b:String(a)+String(b)+'0'.repeat(n-1);
      const exact=n===0?a+'.'+b:val;
      const digits=exact.split(''),start=180-(digits.length-1)*16;
      const image=digits.map((v,i)=>v==='.'?dot(start+32*i,71,5,amber):
        rect(start+32*i-15,30,30,55,v==='0'?'#d9e9ec':mint,4)+text(start+32*i,66,v,ink,21)).join('')+
        text(180,128,a+'.'+b+' × 10',green,23)+text(244,113,n<0?'−'+(-n):n,green,15)+
        line(26,170,334,170,ink,2)+repeat(12,i=>text(26+i*28,202,i-5,ink,13))+
        grip(26+28*(n+5),170)+target('n',8,148,345,67);
      return [image,`${exact} ＝ ${a}.${b} × 10 的 ${n} 次方。系数要大于等于 1 且小于 10。\n从 ${a}.${b} 出发，`+
        (n===0?'指数为 0，数值不变。':`小数点向${n>0?'右':'左'}移动 ${Math.abs(n)} 位。`)];
    },(_,x)=>[null,null,(x-26)/28-5],[['除以 10',(a,b,n)=>[a,b,n-1],(a,b,n)=>n===-5],['乘 10',(a,b,n)=>[a,b,n+1],(a,b,n)=>n===6]]);


  register(['中位线定理','三角形的高与面积','三角形的重心'],
    '顶点移动时，哪条线段等于底边的一半？',
    '拖动橙点 A，底边 BC 固定为 8 格。切换辅助线，比较中位线、中线和高的位置。',248,
    [['A 的横向位置',-1,9,3],['高（格）',2,6,5],['辅助线',0,2,0,1,n=>['中位线','中线','高'][n]]],(x,h,mode)=>{
      const A=[92+22*x,181-22*h],B=[92,181],C=[268,181],D=[180,181];
      const mid=(p,q)=>[(p[0]+q[0])/2,(p[1]+q[1])/2];
      const M=mid(A,B),N=mid(A,C),G=[(A[0]+2*D[0])/3,(A[1]+2*D[1])/3];
      const mark=(p,l,dx,dy)=>dot(...p,4,blue)+text(p[0]+dx,p[1]+dy,l,blue,14);
      let sub='';
      if(mode===0)sub=line(...M,...N,blue,3)+mark(M,'M',-14,5)+mark(N,'N',14,5);
      if(mode===1)sub=line(...A,...D,blue,2)+line(...B,...N,blue,2)+line(...C,...M,blue,2)+
        mark(D,'D',0,18)+mark(G,'G',15,0);
      if(mode===2)sub=line(56,181,304,181,ink,1.3,'3 3')+line(...A,A[0],181,amber,2,'4 3')+
        line(A[0],172,A[0]+9,172,amber,1.5)+line(A[0]+9,172,A[0]+9,181,amber,1.5);
      const image=gridAt(48,27,12,7,22)+polygon([A,B,C],'#9edccc55',green)+sub+
        grip(...A)+text(A[0],A[1]-14,'A',amber)+text(92,200,'B')+text(268,200,'C')+
        text(180,232,['MN ＝ 4 格','AG ∶ GD ＝ 2 ∶ 1','高 '+h+' 格 · 面积 '+4*h+' 平方格'][mode],ink)+target('A',43,24,274,132);
      return [image,[
        'M、N 分别是 AB、AC 的中点。中位线 MN 平行于 BC，长度是 BC 的一半。',
        '三条中线交于重心 G。沿 AD 从顶点 A 出发，走完全长的三分之二就到 G。',
        `取 BC 为底，面积 ＝ 8 × ${h} ÷ 2 ＝ ${4*h} 平方格。${x<0||x>8?'这里的高落在底边的延长线上。':'只水平移动 A，高和面积都不变。'}`
      ][mode]];
    },(_,x,y)=>[(x-92)/22,(181-y)/22],
    [['中位线',()=>[null,null,0]],['中线',()=>[null,null,1]],['高',()=>[null,null,2]]]);

  register(['直角三角形的特殊边','尺规作图中的等距条件','圆的内心与外心'],
    '斜边的中点到三个顶点一样远吗？',
    '以 AB 为直径画圆，圆心为 O。拖动上半圆的顶点 C。比较 OA、OB、OC，观察直角三角形外接圆的圆心。',234,
    [['圆心角 AOC（°）',20,160,60,5],['半径',2,8,5]],(a,r)=>{
      const R=r*14,x=163-R*Math.cos(rad(a)),y=147-R*Math.sin(rad(a));
      const A=[163-R,147],B=[163+R,147],C=[x,y];
      const unit=P=>{const d=Math.hypot(P[0]-x,P[1]-y);return [(P[0]-x)*10/d,(P[1]-y)*10/d];};
      const u=unit(A),v=unit(B);
      const image=arc(163,147,R,0,180,blue,2)+line(...A,...B,green,2)+line(...A,...C,green,2)+line(...C,...B,green,2)+
        line(x,y,163,147,amber,2,'4 3')+dot(163,147,4,ink)+
        (R*Math.sin(rad(a/2))>10&&R*Math.cos(rad(a/2))>10?
          line(x+u[0],y+u[1],x+u[0]+v[0],y+u[1]+v[1],ink)+line(x+v[0],y+v[1],x+u[0]+v[0],y+u[1]+v[1],ink):'')+
        grip(x,y)+text(x,y-14,'C',amber)+text(A[0],168,'A')+text(B[0],168,'B')+text(163,168,'O')+
        text(180,198,'OA ＝ OB ＝ OC ＝ '+r,blue)+text(180,224,'AB ＝ '+2*r+'，∠ACB ＝ 90°',green,15)+
        target('C',31,11,267,143);
      return [image,`图中只画上半圆。C 在圆上，直径 AB 所对的圆周角为直角。\n斜边中点 O 到三个顶点的距离都为 ${r}。以 O 为圆心、${r} 为半径画圆，正好经过 A、B、C。`];
    },(_,x,y)=>[Math.atan2(Math.max(0,147-y),163-x)*180/Math.PI],
    [['等腰直角',()=>[90]],['换个顶点',()=>[40]]]);

  register(['二次函数的建模','限制条件下的方案比较'],
    '用 20 米篱笆，怎样围出最大菜地？',
    '沿墙围一个长方形，靠墙的一侧不用篱笆。竖拖橙点改变垂直于墙的宽度 x。右图只考虑宽和长都为正的情况。',251,
    [['宽 x（m）',1,9,3]],x=>{
      const w=20-2*x,f=x*w;
      const X=t=>201+13.5*t,Y=v=>166-2.65*v;
      const poly=repeat(101,i=>X(i/10)+','+Y(i/10*(20-i/5))+' ');
      const image=rect(13,52,162,10,'#749597',3)+text(93,38,'墙',ink)+
        rect(21,62,8*w,8*x,mint)+line(21,62,21,62+x*8,amber,3)+line(21,62+x*8,21+w*8,62+x*8,amber,3)+
        line(21+w*8,62+x*8,21+w*8,62,amber,3)+grip(21,62+8*x)+
        text(92,161,'长 '+w+' m，宽 '+x+' m',green,14)+
        arrow(201,166,349,166,ink)+arrow(201,166,201,20,ink)+
        `<polyline fill="none" stroke="${green}" stroke-width="2.4" points="${poly}"/>`+
        line(X(x),Y(f),X(x),166,blue,1.5,'4 3')+dot(X(x),Y(f),5,amber)+
        [0,10].map(k=>dot(X(k),166,5,green)+dot(X(k),166,3,'white')).join('')+
        text(255,22,'面积（m²）',ink,14)+text(274,187,'宽（m）',ink,14)+
        text(201,188,'0',ink,13)+text(336,188,'10',ink,13)+
        text(180,223,'面积 '+f+' m² · 篱笆 '+x+' ＋ '+w+' ＋ '+x+' ＝ 20 m',green,14)+
        target('x',6,57,169,89)+target('graph',182,25,175,149);
      return [image,`两条宽占去 2x 米，长为 20 − 2x 米。面积 S ＝ x(20 − 2x) ＝ 50 − 2(x − 5)²，0 ＜ x ＜ 10。\n`+
        (x===5?'宽 5 米、长 10 米时，面积最大，为 50 平方米。':'换成宽 '+(10-x)+' 米，也能围出同样的面积。试着找到顶点。')];
    },(id,x,y)=>[id==='x'?(y-62)/8:(x-201)/13.5],[['同面积',x=>[10-x]],['试最大值',()=>[5]]]);

  register(['一次函数与方案优化','分段计费与超额部分','分段函数的分界点'],
    '两种租车方案，什么时候一样贵？',
    '按整小时计费。甲每小时 6 元。乙前两小时共 16 元，不足两小时也收 16 元，其后每小时 2 元。拖动时间点，比较总价。',245,
    [['时长（小时）',1,8,4]],t=>{
      const X=x=>20+x*39,Y=v=>184-v*3.15,a=6*t,b=16+2*Math.max(0,t-2);
      const image=tag(91,24,'甲 '+a+' 元',blue,135)+tag(266,24,'乙 '+b+' 元',amber,135)+
        repeat(8,i=>{
          const h=i+1;
          return rect(X(h)-14,Y(h*6),12,3.15*h*6,blue,2)+rect(X(h)+1,Y(16+2*Math.max(0,h-2)),12,3.15*(16+2*Math.max(0,h-2)),honey,2)+
            text(X(h),205,h,ink,13);
        })+line(X(t),43,X(t),186,ink,1.4,'3 4')+grip(X(t),184)+
        text(180,231,'租用时长（小时）',ink,15)+target('t',35,38,316,173);
      return [image,`租 ${t} 小时，甲收 6 × ${t} ＝ ${a} 元，乙收 ${t<=2?'16 元':'16 ＋ 2 × '+(t-2)+' ＝ '+b+' 元'}。${a===b?'两种方案同价。':(a<b?'甲':'乙')+'省 '+Math.abs(a-b)+' 元。'}\n超过两小时后，解 6x ＝ 16 ＋ 2(x − 2)，两种方案在 3 小时时同价。`];
    },(_,x)=>[(x-20)/39],[['未超时',()=>[2]],['一样贵',()=>[3]],['租 6 小时',()=>[6]]]);

  register(['线段比与比例式','黄金分割','方程解的实际取舍'],
    '一根木条，怎样分才能让两个比相等？',
    '木条长 100 cm。拖动分点，让长段与全长的比接近短段与长段的比。分点只能按整厘米移动。',235,
    [['较长段（cm）',51,99,70]],n=>{
      const a=n/100,b=(100-n)/n;
      const image=text(180,26,'全长 100 cm')+rect(25,45,310,29,honey,4)+rect(25,45,3.1*n,29,mint,4)+grip(25+3.1*n,60)+
        text(89,100,n+' cm',green)+text(265,100,100-n+' cm',amber)+
        text(75,143,'长段 / 全长',green,14)+text(75,193,'短段 / 长段',amber,14)+
        rect(133,127,205*a,20,green,3)+rect(133,177,205*b,20,amber,3)+
        text(224,167,a.toFixed(4),ink,14)+text(224,219,b.toFixed(4),ink,14)+target('n',151,31,199,59);
      return [image,`两个比相差约 ${Math.abs(a-b).toFixed(4)}。整厘米分法中，62 cm 最接近黄金分割。\n设长段占全长的比例为 x。要求 x ＝ (1 − x) / x，得 x² ＋ x − 1 ＝ 0。舍去负根，取 (√5 − 1) / 2 ≈ 0.618。`];
    },(_,x)=>[(x-25)/3.1],[['60 cm',()=>[60]],['62 cm',()=>[62]],['65 cm',()=>[65]]]);


  register(['幂的运算','逐轮翻倍的上限'],
    '连续翻倍，指数怎样合并？',
    '从 1 个点开始。前后两段每轮都翻倍。横拖时间线上两个圆点，分别设定两段的轮数。最高显示 256 个点。',256,
    [['前段轮数',0,4,2],['后段轮数',0,4,3]],(a,b)=>{
      const n=2**(a+b);
      const image=repeat(n,i=>dot(22+(i%16)*10,25+Math.floor(i/16)*10,4,i<2**a?green:blue))+
        text(263,43,'前段 '+2**a+' 个',green,14)+text(263,84,'最后 '+n+' 个',blue,15)+
        text(263,130,'共 '+(a+b)+' 轮',ink)+text(263,164,'上限 8 轮',amber,14)+
        line(37,215,151,215,green,3)+grip(37+28.5*a,215,green)+text(94,247,'前段 '+a+' 轮',green,14)+
        line(209,215,323,215,blue,3)+grip(209+28.5*b,215,blue)+text(266,247,'后段 '+b+' 轮',blue,14)+
        target('a',13,189,153,55)+target('b',185,189,156,55);
      const exponent=k=>'⁰¹²³⁴⁵⁶⁷⁸'[k];
      return [image,`2${exponent(a)} × 2${exponent(b)} ＝ 2${exponent(a+b)} ＝ ${n}。同底数的幂相乘，底数不变，指数相加。\n`+
        (n===256?'再翻一倍就超过 256。':'不超过 256 个点，还能完整翻倍 '+(8-a-b)+' 轮。')];
    },(id,x)=>id==='a'?[(x-37)/28.5]:[null,(x-209)/28.5],
    [['零次幂',()=>[0,0]],['翻倍 6 轮',()=>[3,3]],['刚好到上限',()=>[4,4]]]);

  register(['调查问题与记录方法'],
    '怎样问，才能统计同一件事？',
    '要调查全班同学过去 7 天课外阅读的总时长。点选提问方式，再选择准备记录的内容。查看这份调查能否得到可以相加的数据。',262,
    [['问题编号',1,3,1],['记录编号',1,3,1]],(p,v)=>{
      const options=(arr,choice,col,j,kind)=>arr.map((label,i)=>{
        const y=j+i*33;
        return rect(11,y,338,29,i+1===choice?col:'#e1ecee',5)+
          text(180,y+20,(i+1)+'　'+label,i+1===choice?'white':ink,14)+target('!'+kind+(i+1),10,y,340,30);
      }).join('');
      const image=text(180,22,'选择问题',green)+options(['你每天都应该读书，对吗？','你平常读多久？','过去 7 天，你课外阅读了多少分钟？'],p,green,34,'p')+
        text(180,153,'每人一行，记录什么？',blue)+options(['喜欢或不喜欢','阅读总分钟数，未读记 0','阅读过几本书'],v,blue,162,'v');
      return [image,[null,'问题中含有“应该”，容易诱导回答，也没有询问时长。','“平常”没有统一的时间范围，答案也可能使用不同单位。','问题明确了 7 天的时间范围、活动和单位。'][p]+
        '\n'+(v===2?'记录时长时，应把未填写与明确回答的 0 分开。':'记录的内容不是分钟数，无法据此计算总阅读时长。')+
        (p===3&&v===2?'现在可以逐人记录，再求总和。':'')];
    },id=>id[1]==='p'?[Number(id[2])]:[null,Number(id[2])]);

  register(['分组数据能确定的范围'],
    '只知道分组人数，有多少人达标？',
    '每人得到 0 到 29 之间的整数分。横拖达标线，得分达到或超过这条线就算达标。绿色一定达标，灰色一定未达标，橙色表示不能确定。',246,
    [['达标分数',0,30,15]],n=>{
      let min=0,max=0;
      const image=[4,8,6].map((v,i)=>{
        const sure=10*i>=n,maybe=10*i+9>=n,x=29+100*i;
        if(sure)min+=v;
        if(maybe)max+=v;
        const hue=sure?green:maybe?amber:'#718991';
        return rect(x+12,146-v*14,75,v*14,hue,4)+text(x+49,137-v*14,v+' 人',ink,14)+
          text(x+49,166,(i*10)+' 至 '+(i*10+9),ink,14);
      }).join('')+line(29+10*n,19,29+10*n,190,blue,1.8,'5 4')+line(29,190,329,190,blue,3)+
        grip(29+10*n,190,blue)+text(180,228,n+' 分达标 · 至少 '+min+' 人，至多 '+max+' 人',ink,15)+target('n',10,16,339,190);
      return [image,min===max?`分界线没有切开任何一组，恰好 ${min} 人达标。`:
        `至少有 ${min} 人达标。另有 ${max-min} 人所在组跨过分界，组内具体分数未知，所以至多有 ${max} 人达标。`];
    },(_,x)=>[(x-29)/10],[['组的起点',()=>[10]],['组的内部',()=>[15]],['全部达标',()=>[0]]]);

  register(['图形的密铺','旋转对称与最小重合角'],
    '同一种正多边形，能绕一点拼满吗？',
    '拖动底部圆点换边数。用同样大小的正多边形沿边拼接，每块都以中央的点为顶点。看还能不能无缝无重叠地再放一块。',259,
    [['边数',3,8,5]],n=>{
      const angle=180-360/n,num=Math.floor((360+1e-8)/angle),gap=360-num*angle;
      const tiles=Array.from({length:num},(_,j)=>{
        let x=0,y=0;
        const pts=[[0,0]];
        for(let i=0;i<n-1;i++){
          x+=Math.cos(rad(angle*j+i*360/n));y-=Math.sin(rad(angle*j+i*360/n));pts.push([x,y]);
        }
        return pts;
      });
      const radius=Math.max(...tiles.flatMap(pts=>pts.map(([x,y])=>Math.hypot(x,y))));
      const image=tiles.map((pts,i)=>polygon(pts.map(([x,y])=>[112+96*x/radius,108+96*y/radius]),i%2?mint:sky,ink,1.5)).join('')+
        dot(112,108,4,ink)+(gap>1e-8?arc(112,108,30,angle*num,360,amber,4):'')+
        text(279,43,'正 '+n+' 边形',green)+text(279,82,'内角 '+round(angle)+'°',ink,14)+
        text(279,120,'放下 '+num+' 块',blue,14)+text(279,161,gap>1e-8?'余 '+round(gap)+'°':'刚好拼满',amber,14)+
        line(33,228,328,228,green,3)+grip(33+59*(n-3),228)+target('n',8,203,343,55);
      return [image,(gap>1e-8?'剩下的角度放不下一整块，这种相同的正多边形不能按此规则铺满。':
        '顶点处的角之和为 360°。这种正多边形可以按相同规则继续密铺。')+
        `\n单块正 ${n} 边形绕自身中心旋转，最小正重合角为 360° ÷ ${n}，约为 ${round(360/n)}°。`];
    },(_,x)=>[3+(x-33)/59],[['正方形',()=>[4]],['正五边形',()=>[5]],['正六边形',()=>[6]]]);

  register(['抽屉原理'],
    '尽量分散，哪个盒子仍然最多？',
    '把球尽量均匀地放进盒子，横拖底部圆点增加或减少小球。观察什么时候必有一个盒子的球数超过设定值。',255,
    [['球的个数',1,24,13],['盒子数',2,5,4],['每盒目标上限',1,5,3]],(n,b,k)=>{
      const step=310/b,high=Math.ceil(n/b);
      const image=repeat(b,i=>{
        const x=25+step*i,z=Math.floor(n/b)+(i<n%b?1:0);
        return rect(x+4,20,step-8,157,'#dae8ea',7)+text(x+step/2,44,z+' 个',ink,13)+
          repeat(z,j=>dot(x+step/2+(j%2?10:-10),161-Math.floor(j/2)*20,8,j>=k?amber:green));
      })+line(31,207,329,207,green,3)+grip(31+(n-1)*298/23,207)+
        text(180,240,'共 '+n+' 个球 · 最多的盒子里有 '+high+' 个',ink,14)+target('n',13,177,332,49);
      return [image,`如果每盒至多 ${k} 个，${b} 盒合计至多 ${k*b} 个。`+
        (n>k*b?`现在有 ${n} 个球，一定有一盒至少 ${k+1} 个。`:'图中的分法已经满足每盒的目标上限。')+
        `\n不论怎么分，至少有一盒不低于 ${high} 个。图中最平均的分法达到了这个下限。`];
    },(_,x)=>[1+(x-31)*23/298],[['刚好装下',()=>[12,4,3]],['多出一个',()=>[13,4,3]]]);


  register(['按位排序'],'书签按音序排在哪？',
    '四张书签的拼音都以 b 开头，不计声调。拖动橙色书签选择插入位置，逐位比较拼音字母，检查插入后的顺序。',240,
    [['插入次序',1,4,3],['待插书签',0,2,0,1,n=>['包','杯','布'][n]]],(n,choice)=>{
      const card=[['包','bao'],['杯','bei'],['布','bu']][choice],items=[['白','bai'],['本','ben'],['笔','bi']];
      const pos=items.filter(([,w])=>w<card[1]).length+1;
      items.splice(n-1,0,card);
      const image=items.map(([han,pinyin],i)=>{
        const active=i+1===n,x=22+81*i;
        return polygon([[x,34],[x+66,34],[x+66,155],[x+33,139],[x,155]],active?honey:mint,active?amber:green)+
          dot(x+33,48,4,'white')+text(x+33,86,han,ink,22)+text(x+33,118,pinyin,ink,15)+
          text(x+33,207,'第 '+(i+1)+' 张',active?amber:green,13);
      }).join('')+line(55,174,298,174,ink,2)+grip(55+(n-1)*81,174)+target('n',11,21,337,172);
      return [image,(n===pos?'顺序正确。':'顺序还需调整。')+
        ['bai 和 bao 前两位相同，第三位 i 在 o 前，所以 bao 在 bai 后、ben 前。',
          'bei 和 ben 前两位相同，第三位 i 在 n 前，所以 bei 在 ben 前、bai 后。',
          '第二位字母 u 排在 a、e、i 后面，所以 bu 在最后。'][choice]];
    },(_,x)=>[1+(x-55)/81],[['换一张',(n,c)=>[n,(c+1)%3]],['按序摆好',(n,c)=>[c===2?4:2,c]]]);

  register(['等量替换与分次称量'],
    '一次称不下，怎样分两次称？',
    '一个大包和若干相同的小袋一样重。每小袋重 100 g，秤最多称 600 g。拖动分界点分成两批，检查有没有超出量程。',237,
    [['小袋个数',7,12,9],['第一批',1,11,4,1,null,n=>n-1]],(n,a)=>{
      const b=n-a;
      const image=rect(19,17,71,67,mint,7)+text(55,57,'大包',green)+text(107,57,'＝')+
        repeat(n,i=>rect(126+i%6*36,16+Math.floor(i/6)*38,30,32,i<a?sky:honey,5)+
          text(141+i%6*36,38,i+1,ink,13))+
        line(28,115,332,115,ink,3)+grip(28+304*a/n,115)+
        [a,b].map((q,i)=>{
          const x=16+i*172,col=q>6?amber:green;
          return rect(x,147,156,46,'#d8e4e6',8)+tag(x+78,175,q>6?'超过量程':q*100+' g',col,129)+
            text(x+78,219,'第 '+(i+1)+' 批 · '+q+' 袋',col,14);
        }).join('')+target('a',9,90,342,51);
      return [image,a>6||b>6?'至少有一批超过 6 袋，不能直接读秤。重新分批，确保每次不超过 600 g。':
        `两批没有遗漏也没有重复。${a*100} ＋ ${b*100} ＝ ${n*100} g。因为先核实了两边总质量相等，所以大包重 ${n*100} g。`];
    },(_,x,y,n)=>[n,n*(x-28)/304],[['试着均分',n=>[n,Math.floor(n/2)]],['满量程',()=>[12,6]]]);

  register(['阶梯图与分段记录','起讫站与区间载量'],
    '每个站间，车上还有多少箱？',
    '两批货都在 1 站发车前上车。蓝色的 4 箱可改变卸货站，橙色的 3 箱固定在 5 站卸下。拖动蓝点选择站号，按离站后的数量画图。',247,
    [['蓝色卸货站',2,6,3],['查看站号',1,6,4]],(a,b)=>{
      const X=i=>37+56*(i-1),Y=n=>174-17*n;
      const load=i=>(i<a?4:0)+(i<5?3:0);
      const image=repeat(8,i=>line(37,Y(i),317,Y(i),grid)+text(21,Y(i)+4,i,ink,12))+
        repeat(5,i=>{
          const j=i+1,k=load(j);
          return rect(X(j),Y(k),56,17*k,'#afe3d490')+line(X(j),Y(k),X(j+1),Y(k),green,3)+
            (k!==load(j+1)?dot(X(j+1),Y(k),5,green)+dot(X(j+1),Y(k),3,'white'):'');
        })+line(X(b),43,X(b),174,amber,2,'4 3')+
        repeat(6,i=>dot(X(i+1),Y(load(i+1)),4,green)+text(X(i+1),196,(i+1)+' 站',ink,13))+
        line(93,26,317,26,blue,3)+grip(X(a),26,blue)+
        text(180,230,b+' 站卸完货后，车上有 '+load(b)+' 箱',green,15)+
        target('a',67,3,280,44)+target('b',10,53,338,148);
      return [image,`蓝色货物从 1 站运到 ${a} 站，经过 ${a-1} 个区间。橙色货物经过 4 个区间。\n在 ${b} 站操作后，蓝色剩 ${b<a?4:0} 箱，橙色剩 ${b<5?3:0} 箱。实心点表示该站卸货后的数量。`];
    },(id,x)=>id==='a'?[1+(x-37)/56]:[null,1+(x-37)/56],
    [['同站卸货',()=>[5,5]],['提前卸货',()=>[2,2]],['终点检查',()=>[6,6]]]);

  register(['温差与跨零计算','解题中的正负号'],
    '早晚温度差了几度？',
    '上下拖动两支温度计的液面。以 0 ℃ 为基准，观察温度从早到晚升高还是降低。',238,
    [['早晨（℃）',-10,10,-4],['傍晚（℃）',-10,10,6]],(a,b)=>{
      const gauge=(x,n,title,c)=>text(x,25,title+' '+n+' ℃',c,14)+
        rect(x-9,37,18,148,'#c9dade',9)+dot(x,184,16,ink)+dot(x,184,12,c)+
        rect(x-5,110-6*n,10,74+n*6,c,4)+grip(x,110-6*n,c)+
        repeat(5,i=>line(x+13,170-i*30,x+23,170-i*30,ink,1.5)+text(x+40,175-i*30,i*5-10,ink,13));
      const image=line(22,110,328,110,ink,1.5,'4 3')+gauge(82,a,'早晨',blue)+gauge(246,b,'傍晚',amber)+
        text(180,225,'这两次的温差为 '+Math.abs(b-a)+' ℃',green)+target('a',19,33,127,150)+target('b',188,33,129,150);
      return [image,`傍晚减去早晨，${b} − ${a<0?'（'+a+'）':a} ＝ ${b-a} ℃。`+
        (a===b?'两次温度相同。':'傍晚比早晨'+(b>a?'升高':'降低')+'了 '+Math.abs(b-a)+' ℃。')+
        (a*b<0?'跨过 0 ℃，温差等于两次读数到 0 的距离之和。':'')];
    },(id,x,y)=>id==='a'?[(110-y)/6]:[null,(110-y)/6],[['升温',()=>[-5,4]],['降温',()=>[4,-5]],['一样暖',()=>[6,6]]]);

  register(['度、分、秒的换算','角的和差'],
    '两个角合起来，怎样满 60 进一？',
    '给 30°45′40″ 加上一个角。横拖圆点改变第二个角的分和秒，观察两个满 60 的进位。图中角度按两条边实际张开程度绘制。',240,
    [['第二角的分',0,59,25],['第二角的秒',0,59,35]],(m,s)=>{
      const first=30+45/60+40/3600,second=45+m/60+s/3600;
      const total=75*3600+(45+m)*60+40+s,d=Math.floor(total/3600),min=Math.floor(total/60)%60,sec=total%60;
      const P=a=>[32+145*Math.cos(rad(a)),172-145*Math.sin(rad(a))];
      const image=line(32,172,...P(0),ink,2)+line(32,172,...P(first),blue,2)+line(32,172,...P(first+second),amber,2)+
        arc(32,172,55,0,first,blue,4)+arc(32,172,65,first,first+second,amber,4)+
        text(239,34,'30°45′40″',blue)+text(239,60,'＋ 45°'+m+'′'+s+'″',amber)+
        line(186,94,330,94,green,3)+grip(186+m*144/59,94,green)+text(166,99,'分',ink,14)+
        line(186,141,330,141,blue,3)+grip(186+s*144/59,141,blue)+text(166,146,'秒',ink,14)+
        text(181,213,'合计 '+d+'°'+min+'′'+sec+'″',ink,20)+target('m',172,74,173,43)+target('s',172,120,173,45);
      return [image,`秒相加得 ${40+s}″，向分进 ${Math.floor((40+s)/60)}。加上进位，分合计 ${45+m+Math.floor((40+s)/60)}′。\n60″ ＝ 1′，60′ ＝ 1°。结果为 ${d}°${min}′${sec}″。`];
    },(id,x)=>id==='m'?[(x-186)*59/144]:[null,(x-186)*59/144],
    [['不进位',()=>[5,10]],['整度数',()=>[14,20]],['两次进位',()=>[25,40]]]);


  register(['算盘的记数方法'],
    '把算珠拨向横梁',
    '这架算盘每档有一颗上珠和四颗下珠。点上珠切换 5，点下珠选择靠梁的颗数。只有靠梁的珠子才计数。',264,
    [['百位',0,9,3],['十位',0,9,5],['个位',0,9,8]],(a,b,c)=>{
      const bead=(x,y,col,key)=>oval(x,y,29,9,col,'#573c2a')+target('!'+key,x-35,y-10,70,20);
      const image=rect(30,12,300,205,'#925b38',8)+rect(39,21,282,187,'#ffeed4',5)+
        rect(39,74,282,11,'#774728',2)+[a,b,c].map((v,i)=>{
          const x=85+95*i,z=v%5;
          return line(x,22,x,207,'#855935',4)+bead(x,v>=5?63:33,v>=5?honey:'#dfc2a4',i+'u')+
            repeat(4,j=>bead(x,j<z?96+20*j:137+20*j,j<z?mint:'#dfc2a4',i+String(j+1)))+
            text(x,243,['百','十','个'][i]+'位 '+v,ink,15);
        }).join('');
      return [image,`每档一颗上珠表示 5，一颗下珠表示 1。按百、十、个位合起来，${a*100} ＋ ${b*10} ＋ ${c} ＝ ${a*100+b*10+c}。`];
    },(id,x,y,...v)=>{
      const i=Number(id[1]),n=v[i],j=Number(id[2]);
      v[i]=id[2]==='u'?(n+5)%10:n-n%5+(j<=n%5?j-1:j);
      return v;
    },[['清盘',()=>[0,0,0]],['试读 507',()=>[5,0,7]],['试读 89',()=>[0,8,9]]]);

  register(['数表中的横移与竖移'],
    '在百数表找邻居',
    '拖动或点选方格。绿色标出同一行左右紧邻的数，橙色标出同一列上下紧邻的数。试试每行开头和末尾。',296,
    [['选中的数',1,100,36]],n=>{
      const row=Math.floor((n-1)/10),col=(n-1)%10;
      const image=repeat(100,i=>{
        const a=i%10,b=Math.floor(i/10),x=10+34*a,y=10+24*b;
        const color=i+1===n?blue:row===b&&Math.abs(a-col)===1?mint:col===a&&Math.abs(row-b)===1?honey:'#e4eeed';
        return rect(x,y,32,22,color,4)+text(x+16,y+16,i+1,i+1===n?'white':ink,13);
      })+text(180,279,'第 '+(row+1)+' 行 · 第 '+(col+1)+' 列',green)+target('n',10,10,340,240);
      return [image,`从 ${n} 出发，${col===9?'已到行末，不能再往右一格':'向右一格加 1，得到 '+(n+1)}。${row===9?'已经在最后一行。':'向下一格加 10，得到 '+(n+10)+'。'}`];
    },(_,x,y)=>[Math.min(9,Math.max(0,Math.floor((y-10)/24)))*10+Math.min(9,Math.max(0,Math.floor((x-10)/34)))+1],
    [['向左',n=>[n-1],n=>n%10===1],['向右',n=>[n+1],n=>n%10===0],
      ['向上',n=>[n-10],n=>n<=10],['向下',n=>[n+10],n=>n>=91]]);

  register(['拼图的外轮廓'],
    '拼缝算外边吗？',
    '两块全等的直角三角形沿边拼在一起。拖动下方圆点切换拼法，试着从一个顶点出发，沿绿色外轮廓走一圈。',244,
    [['拼法',0,2,0,1,k=>['正方形','三角形','平行四边形'][k]],['显示拼缝',0,1,1,1,n=>n?'显示':'隐藏']],(mode,seam)=>{
      const data=[
        [[[122,43],[238,159],[122,159],[238,43]],[[122,43],[238,43],[238,159],[122,159]]],
        [[[180,43],[180,159],[64,159],[296,159]],[[64,159],[180,43],[296,159]]],
        [[[174,43],[174,159],[58,159],[290,43]],[[58,159],[174,43],[290,43],[174,159]]]
      ][mode];
      const [[p,q,r,s],outer]=data;
      const image=polygon([p,q,r],mint,mint,1)+polygon([p,q,s],seam?honey:mint,seam?honey:mint,1)+
        (seam?line(...p,...q,amber,2,'5 4'):'')+polygon(outer,'none',green,3)+
        outer.map((p,i)=>dot(...p,5,green)+text(p[0],p[1]+(p[1]<80?-13:21),i+1,green,14)).join('')+
        line(62,211,298,211,blue,3)+grip(62+mode*118,211,blue)+target('mode',36,188,291,55);
      return [image,`拼成了${['正方形','三角形','平行四边形'][mode]}，外面共有 ${outer.length} 条边。中间的拼缝不在外轮廓上。`+
        (mode===1?'底边中间没有拐弯，整段算一条边。':'')];
    },(_,x)=>[(x-62)/118],[['隐藏拼缝',()=>[null,0]],['显示拼缝',()=>[null,1]]]);

  register(['和不变与差不变'],
    '同样添上几个，差会变吗？',
    '左边两排原来相差 3 颗。拖动底部圆点，给两排添上同样多的珠子。换一种玩法，把上排的珠子移到下排。',237,
    [['珠子数',0,5,2],['操作',0,1,0,1,n=>n?'移过去':'一起添']],(n,transfer)=>{
      const a=transfer?7-n:7+n,b=4+n;
      const row=(y,count,old)=>repeat(count,i=>dot(34+23*i,y,9.5,i>=old?amber:green))+
        text(331,y+5,count+' 颗',ink,14);
      const image=text(180,25,'原来上排 7 颗，下排 4 颗')+row(62,a,7)+row(108,b,4)+
        text(180,155,transfer?a+' ＋ '+b+' ＝ '+(a+b):a+' − '+b+' ＝ '+(a-b),green,19)+
        line(33,191,327,191,green,3)+grip(33+n*58.8,191)+text(180,224,(transfer?'移动 ':'各添 ')+n+' 颗',amber,15)+target('n',13,167,334,45);
      return [image,transfer?'上排减少的颗数，正好等于下排增加的颗数。两排合起来还是 11 颗。':
        '两排添上同样多的珠子，上排一直比下排多 3 颗。'];
    },(_,x)=>[(x-33)/58.8],[['同增看差',()=>[null,0]],['移走看和',()=>[null,1]]]);


  register(['成对数据与散点图','趋势估计与外推','数学模型的假设与检验'],
    '照旧趋势猜下一次，会猜准吗？',
    '横轴是观测次数，纵轴是测量值。前四次每次多 2。上下拖动第五个点，检验把这条规律继续用下去的结果。',242,
    [['第 5 次测量值',0,14,8]],v=>{
      const X=i=>37+53*i,Y=t=>197-12*t;
      const image=repeat(8,j=>line(37,Y(2*j),326,Y(2*j),grid)+text(19,Y(2*j)+5,j*2,ink,13))+
        arrow(37,197,339,197,ink)+arrow(37,197,37,12,ink)+
        line(X(1),Y(2),X(5),Y(10),blue,2,'5 4')+
        repeat(5,i=>text(X(i+1),220,i+1,ink,14))+
        repeat(4,i=>dot(X(i+1),Y(2*i+2),6,green))+
        dot(X(5),Y(10),7,blue)+dot(X(5),Y(10),4,'white')+
        line(X(5),Y(v),X(5),Y(10),amber,2,'4 3')+grip(X(5),Y(v))+
        tag(130,43,'预测 10 · 实测 '+v,green,145)+target('v',249,10,101,197);
      return [image,`每次观测配成一个点，第 5 次记录是（5，${v}）。`+
        (v===10?'这一次符合预测，还需要更多数据检验。':'实测值比预测值'+(v>10?'高':'低')+Math.abs(v-10)+'。已有趋势并不能保证下一次一定符合。')];
    },(_,x,y)=>[(197-y)/12],[['符合',()=>[10]],['偏高',()=>[13]],['偏低',()=>[6]]]);

  register(['位似中心与位似比','坐标平面内的距离与中点'],
    '从中心出发，把位移放大',
    'O 的坐标是（1，1）。拖动 A 点，再改变放大倍数。绿色点 B 与 A 在同一条从 O 出发的射线上。每格代表 1。',250,
    [['A 的横向位移',1,3,2],['A 的纵向位移',-2,2,1],['倍数',2,3,2]],(a,b,k)=>{
      const X=x=>59+15*x,Y=y=>123-15*y;
      const image=gridAt(44,3,12,14,15)+arrow(31,123,237,123,ink)+arrow(59,220,59,3,ink)+
        line(X(1),Y(1),X(1+k*a),Y(1+k*b),green,2.5)+
        dot(X(1),Y(1),5,blue)+text(X(1)-12,Y(1)-9,'O',blue,14)+
        dot(X(1+k*a),Y(1+k*b),5,green)+grip(X(1+a),Y(1+b))+
        text(288,54,'A（'+(1+a)+'，'+(1+b)+'）',amber,14)+
        text(288,92,'B（'+(1+k*a)+'，'+(1+k*b)+'）',green,14)+text(288,136,'OB / OA',ink,14)+text(288,164,'＝ '+k,ink,17)+
        text(180,239,k===2?'A 是 OB 的中点':'OB 是 OA 的 3 倍',green)+target('A',81,55,74,100);
      return [image,`以 O 为中心，先取位移（${a}，${b}），乘 ${k} 得（${k*a}，${k*b}），最后加回 O 的坐标。\nOA ＝ √${a*a+b*b}，OB 约为 ${round(k*Math.hypot(a,b))}。\n`+
        (k===2?'此时 O、B 对应坐标的平均数正好是 A 的坐标。':'切换为 2 倍，验证中点坐标。')];
    },(_,x,y)=>[(x-74)/15,(108-y)/15],[['2 倍',()=>[null,null,2]],['3 倍',()=>[null,null,3]]]);

  register(['不同进位制的位值'],
    '相同的数码，为什么数值不同？',
    '点任意一位换数字，再换进制。每一位只能使用比进制小的数字。换到较小进制时，放不下的数字会调到新上限。',241,
    [['进制',2,10,2],['左位',0,9,1,1,null,k=>k-1],['中位',0,9,0,1,null,k=>k-1],['右位',0,9,1,1,null,k=>k-1]],(k,a,b,c)=>{
      const image=text(180,25,k+' 进制',green)+[a,b,c].map((v,i)=>{
        const x=74+i*106,w=k**(2-i);
        return rect(x-40,41,80,64,mint,6)+text(x,84,v,ink,27)+text(x,137,'位值 '+w,ink,14)+
          text(x,167,v+' × '+w,blue,15)+target('!'+i,x-42,37,84,76);
      }).join('')+tag(180,213,'十进制值 '+(k*k*a+k*b+c),blue,204);
      return [image,`从右向左，三个位置分别表示 1、${k}、${k*k}。\n${a*k*k} ＋ ${b*k} ＋ ${c} ＝ ${a*k*k+b*k+c}。向左移一位，单位扩大为原来的 ${k} 倍。`];
    },(id,x,y,k,...v)=>[k,...v.map((n,i)=>i===Number(id[1])?(n+1)%k:n)],
    [['二进制 101',()=>[2,1,0,1]],['八进制 101',()=>[8,1,0,1]]]);

  register(['杨辉三角的相邻和'],
    '下一行这个数，是哪两个数加出来的？',
    '点选任意一格。除了两边的 1，把它正上方左右相邻的两个数相加，就得到这格的数。',257,
    [['第几行',1,7,5],['从左第几格',1,7,3,1,null,n=>n]],(n,k)=>{
      const data=[[1]];
      for(let i=1;i<7;i++)data.push(Array.from({length:i+1},(_,j)=>(data[i-1][j-1]||0)+(data[i-1][j]||0)));
      const edge=k===1||k===n;
      const image=data.map((row,i)=>row.map((value,j)=>{
        const x=180+(j-i/2)*44,y=24+i*34,selected=i+1===n&&j+1===k;
        const parent=!edge&&i===n-2&&(j===k-2||j===k-1);
        return rect(x-19,y-14,38,29,selected?green:parent?honey:'#dce9eb',5)+
          text(x,y+5,value,selected?'white':ink,14)+target('!'+(i+1)+(j+1),x-21,y-16,42,32);
      }).join('')).join('');
      return [image,edge?'选中的是边上的 1。每行两端都是 1。':
        `第 ${n} 行第 ${k} 格 ＝ ${data[n-2][k-2]} ＋ ${data[n-2][k-1]} ＝ ${data[n-1][k-1]}。检查抄录时，先定位上一行的两个橙色格。`];
    },id=>[Number(id[1]),Number(id[2])],[['两边的数',()=>[6,1]],['中间的数',()=>[7,4]]]);

  register(['两圆的位置关系'],
    '两圆会有几个公共点？',
    '两圆半径分别是 5 和 3。横拖小圆的圆心，比较圆心距与半径和、半径差。',243,
    [['圆心距',0,12,6]],d=>{
      const x=108+15*d,state=d===0?'同心且内含':d<2?'内含':d===2?'内切':d<8?'相交':d===8?'外切':'外离';
      const hits=d===2||d===8?1:d>2&&d<8?2:0;
      const circle=(u,r,c)=>arc(u,104,r,0,180,c)+arc(u,104,r,180,360,c);
      let markers='';
      if(hits){
        const k=(16+d*d)/(2*d),h=Math.sqrt(Math.max(0,25-k*k));
        markers=dot(108+15*k,104+15*h,5,ink)+(hits===2?dot(108+15*k,104-15*h,5,ink):'');
      }
      const image=dot(108,104,75,'#a8e2ca80')+dot(x,104,45,'#a2cdef80')+circle(108,75,green)+circle(x,45,blue)+
        line(108,104,x,104,ink,1.8,'4 2')+dot(108,104,4,green)+grip(x,104,blue)+markers+
        text(180,205,state+' · '+hits+' 个公共点',ink)+text(180,229,'半径差 2　圆心距 '+d+'　半径和 8',green,14)+target('x',76,27,262,152);
      return [image,`圆心距 d ＝ ${d}。两圆${state}。\n当 2 ＜ d ＜ 8 时有两个公共点。d 等于 2 或 8 时只有一个公共点，分别是内切和外切。其余情况没有公共点。`];
    },(_,x)=>[(x-108)/15],[['同心',()=>[0]],['内切',()=>[2]],['相交',()=>[6]],['外切',()=>[8]]]);

  return scenes;
})();
