// A scene explores its card's central idea, independently of question
// selection and grading. All edits, including direct manipulation of a
// drawing, go through the same numeric controls used for saved comparisons.
const mathScenes = (() => {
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
      box.className='lab-widget math-scene';
      box.innerHTML=`<div class="math-heading"><h3>${heading}</h3></div><p>${guide}</p>
        <svg viewBox="0 0 360 ${height}" role="img" focusable="false"></svg>
        <output aria-live="polite"></output>`;
      const svg=box.querySelector('svg'), output=box.querySelector('output');
      const sliders=fields.map(([name,min,max,value])=>{
        const label=document.createElement('label');
        label.innerHTML=`<span>${name}</span><input type="range" aria-label="${name}" min="${min}" max="${max}" value="${value}"><b aria-hidden="true"></b>`;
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
        row.className='math-actions';
        row.append(...actions.map(a=>a.b));
        svg.after(row);
      }
      function render() {
        const v=values(), [image,reading]=draw(...v);
        svg.innerHTML=image;
        svg.setAttribute('aria-label',heading+'。'+reading);
        output.textContent=reading;
        sliders.forEach(input=>{input.nextElementSibling.textContent=input.value;});
        actions.forEach(({b,limit})=>{b.disabled=Boolean(limit?.(...v));});
      }
      function set(next) {
        next.forEach((value,i)=>{
          if(Number.isFinite(value)) sliders[i].value=String(Math.round(value));
        });
        render();
      }
      box.querySelector('.math-heading').append(button('重置',()=>set(fields.map(f=>f[3]))));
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
      svg.onpointermove=update;
      svg.onlostpointercapture=()=>{active=null;};
      render();
      return box;
    };
    for(const title of titles)scenes['数学/'+title]=create;
  }

  function digits(n) {
    return [Math.floor(n/100),Math.floor(n/10)%10,n%10];
  }
  register(['整数的十进位值','加减法的进退位'],'个位满十，哪一位会变？',
    '上下拨动各列的计数珠。试试给 299 加 1，再减 1，看看连续进位和退位。',242,
    [['百位',0,9,2],['十位',0,9,9],['个位',0,9,9]],(a,b,c)=>{
      const n=a*100+b*10+c;
      const image=[a,b,c].map((v,i)=>{
        const x=68+112*i, color=[green,blue,amber][i];
        return text(x,23,['百位','十位','个位'][i],color)+rect(x-41,35,82,153,'#e6efef',14)+
          line(x,41,x,182,'#89a8a5',4)+repeat(9,j=>{
            const y=167-15*j;
            return rect(x-28,y,56,13,j<v ? color : '#fff',7)+
              (j<v ? rect(x-19,y+2,24,3,'#ffffff61',2) : '');
          })+text(x,221,v,color,28)+target(i,x-44,35,88,162);
      }).join('');
      return [image,`${n} ＝ ${a} × 100 ＋ ${b} × 10 ＋ ${c}。10 个一换 1 个十，10 个十换 1 个百。`];
    },(column,x,y,...v)=>{v[Number(column)]=1+(173-y)/15;return v;},[
      ['减 1',(a,b,c)=>digits(100*a+10*b+c-1),(a,b,c)=>a+b+c===0],
      ['加 1',(a,b,c)=>digits(100*a+10*b+c+1),(a,b,c)=>a+b+c===27]
    ]);

  register(['乘除法的意义'],'每排同样多，一共多少个？',
    '拖动橙点改变点阵。沿行数一遍，再按列分一分。',234,
    [['每排个数',1,9,6],['排数',1,9,4]],(cols,rows)=>{
      const x=67+24*(cols-1), y=43+20*(rows-1);
      return [text((67+x)/2,21,cols+' 个',green)+text(26,(43+y)/2+5,rows+' 排',blue)+
        rect(55,33,cols*24,rows*20,'#d9f3e8',9)+repeat(81,i=>{
          const c=i%9,r=Math.floor(i/9);
          return dot(67+24*c,43+20*r,7,c<cols&&r<rows ? green : '#d1e1dd');
        })+grip(x,y)+target('array',47,28,250,200),
        `${cols} × ${rows} ＝ ${cols*rows}。平均分成 ${rows} 排，每排 ${cols*rows} ÷ ${rows} ＝ ${cols} 个。若每排放 ${rows} 个，就能摆 ${cols} 排。`];
    },(_,x,y)=>[1+(x-67)/24,1+(y-43)/20]);

  register(['和差关系与逆推'],'从两条线段找出相差的部分',
    '左右拖动两条线段的端点。甲比乙多出的部分用橙色表示。',202,
    [['乙的数量',1,12,7],['甲比乙多',0,8,4]],(b,d)=>{
      const a=b+d, sum=a+b;
      const strip=(y,n,name)=>text(22,y+22,name)+
        repeat(n,i=>rect(44+14*i,y,13,32,i<b ? mint : honey,2))+
        grip(44+14*n,y+16)+text(64+14*n,y+22,n)+target(name,40,y-10,306,54);
      return [text(180,24,`合计 ${sum}    相差 ${d}`)+strip(48,a,'甲')+strip(112,b,'乙')+
        line(44+14*b,37,44+14*b,155,green,1.4,'3 3')+text(180,184,`${sum} − ${d} ＝ ${2*b}`,green,18),
        `合计减去相差的部分，剩下两份乙。乙为 (${sum} − ${d}) ÷ 2 ＝ ${b}，甲为 ${b} ＋ ${d} ＝ ${a}。`];
    },(which,x,y,b,d)=>which==='甲' ? [b,(x-44)/14-b] : [(x-44)/14,d]);

  register(['周长与面积'],'固定周长，怎样围出最大的面积？',
    '用 24 厘米的绳子围长方形，边长取整厘米。左右拖动右下角，每小格代表 1 平方厘米。',246,
    [['横边长（厘米）',1,11,8]],a=>{
      const b=12-a, x=61+17*a, y=211-17*b;
      return [repeat(121,i=>rect(61+17*(i%11),195-17*Math.floor(i/11),16,16,
        i%11<a&&Math.floor(i/11)<b ? a===b ? honey : mint : '#e4eeee',1))+
        `<rect x="61" y="${y}" width="${17*a}" height="${17*b}" fill="none" stroke="${green}" stroke-width="3"/>`+
        text(61+8.5*a,236,a+' cm',green)+text(29,(y+211)/2+5,b+' cm',green)+
        text(299,100,'面积')+text(299,130,a*b,amber,24)+text(299,154,'平方厘米',ink,15)+
        grip(x,211)+target('width',49,170,219,64),
        `周长 ＝ 2 × (${a} ＋ ${b}) ＝ 24 厘米。面积 ＝ ${a} × ${b} ＝ ${a*b} 平方厘米。`+
        (a===b ? '这时围成正方形，面积最大。' : '试着让两条邻边更接近。')];
    },(_,x)=>[(x-61)/17]);

  register(['勾股定理及逆定理'],'直角三角形旁的三个正方形',
    '拖动两个圆点改变直角边。比较浅绿、浅蓝两个正方形的面积之和与橙色正方形的面积。',269,
    [['直角边 a',1,8,6],['直角边 b',1,8,8]],(a,b)=>{
      const x=92,y=178,A=10*a,B=10*b,s=a*a+b*b;
      return [rect(x,y,A,A,mint)+rect(x-B,y-B,B,B,sky)+
        `<path d="M${x+A} ${y}l${B} ${-A} ${-A} ${-B} ${-B} ${A}Z" fill="${honey}"/>
        <path d="M${x} ${y}h${A}l${-A} ${-B}Z M${x} ${y-7}h7v7" fill="#fff" stroke="${ink}" stroke-width="2"/>`+
        text(300,93,'a² = '+a*a,green)+text(300,123,'b² = '+b*b,blue)+text(300,153,'c² = '+s,amber)+
        grip(x+A,y,green)+grip(x,y-B,blue)+
        target('a',x+3,y-7,112,54)+target('b',x-41,y-106,44,101),
        `两直角边长为 ${a}、${b}，斜边长 c 满足 c² ＝ ${a}² ＋ ${b}² ＝ ${s}。`+
        (Number.isInteger(Math.sqrt(s)) ? '所以 c ＝ '+Math.sqrt(s)+'。' : '所以 c ＝ √'+s+'。')];
    },(which,x,y,a,b)=>which==='a' ? [(x-92)/10,b] : [a,(178-y)/10]);

  // Both graphs use a closed interval, with each endpoint included.
  function plot(values, curve, extra) {
    const low=Math.min(0,...values)-1, high=Math.max(0,...values)+1;
    const X=x=>166+30*x, Y=y=>202-178*(y-low)/(high-low);
    const graph=repeat(9,i=>line(X(i-4),24,X(i-4),202))+
      repeat(5,i=>line(46,24+i*44.5,286,24+i*44.5))+
      line(X(0),18,X(0),207,ink,1.4)+line(40,Y(0),293,Y(0),ink,1.4)+
      text(22,29,high)+text(22,207,low)+text(155,19,'y')+text(304,Y(0)+5,'x')+
      [-4,-2,0,2,4].map(x=>text(X(x),224,x)).join('')+
      `<path d="${repeat(161,i=>{const x=i/20-4;return (i?'L':'M')+X(x)+' '+Y(curve(x));})}"
        fill="none" stroke="${green}" stroke-width="3"/>`+
      [-4,4].map(x=>dot(X(x),Y(curve(x)),4,green)).join('');
    return graph+extra(X,Y);
  }
  const rail=(value,name,color)=>text(335,21,name,color)+
    line(335,47,335,191,grid,4)+repeat(7,i=>dot(335,47+24*i,3,color))+
    grip(335,119-24*value,color)+target(name,315,31,45,181);
  const term=n=>n<0 ? ' − '+(-n) : n>0 ? ' ＋ '+n : '';
  register(['二次函数的图像','二次函数在限定范围内的最值'],'移动抛物线的顶点',
    '在 −4 ≤ x ≤ 4 上左右拖动橙点改变 h，拖动右边的蓝点改变 k。纵轴范围随函数调整。',244,
    [['系数 a',-2,2,1],['横移 h',-3,3,1],['纵移 k',-3,3,-2]],(a,h,k)=>{
      const f=x=>a*(x-h)**2+k, values=[f(-4),f(4),k];
      const graph=plot(values,f,(X,Y)=>(a ?
        line(X(h),20,X(h),207,amber,1.5,'4 4')+grip(X(h),Y(k))+target('h',43,11,249,199) : '')+
        rail(k,'k',blue));
      if(!a)return [graph,`a＝0 时得到水平直线 y＝${k}，不再是抛物线。区间内最大值和最小值都是 ${k}。`];
      const formula=(a===1 ? '' : a===-1 ? '−' : a)+(h ? '(x'+term(-h)+')' : 'x')+'²'+term(k);
      return [graph,`y ＝ ${formula}。顶点 (${h}, ${k})，开口向${a>0?'上':'下'}。端点值为 ${f(-4)} 和 ${f(4)}，最小值为 ${Math.min(...values)}，最大值为 ${Math.max(...values)}。`];
    },(which,x,y,a,h,k)=>which==='k' ? [a,h,(119-y)/24] : [a,(x-166)/30,k]);

  register(['一次函数与斜率'],'向右走一格，纵坐标怎样变？',
    '拖动右侧蓝点改变斜率 k，再调截距 b。橙色虚线标出从 x＝0 到 x＝1 的变化。纵轴范围随函数调整。',244,
    [['斜率 k',-3,3,2],['截距 b',-3,3,1]],(k,b)=>{
      const f=x=>k*x+b;
      return [plot([f(-4),f(4)],f,(X,Y)=>line(X(0),Y(b),X(1),Y(b),amber,2,'4 3')+
        line(X(1),Y(b),X(1),Y(f(1)),amber,2,'4 3')+dot(X(0),Y(b),5,amber)+dot(X(1),Y(f(1)),5,amber)+
        rail(k,'k',blue)), k===0 ? `k＝0 时，y 恒等于 ${b}，图像是水平直线，此时不是一次函数。` :
        `y ＝ ${k===1?'':k===-1?'−':k}x${term(b)}。从 (0, ${b}) 到 (1, ${f(1)})，x 增加 1，y ${k>0?'增加':'减少'} ${Math.abs(k)}。`];
    },(_,x,y,k,b)=>[(119-y)/24,b]);

  register(['统计图的读法和选择','分类统计与核对','平均数','数据的集中趋势'],'移动柱顶，平均线会怎样移动？',
    '上下拖动三天的借书数量。实心点表示每天的本数，虚线表示平均数。',236,
    [['周一（本）',0,12,4],['周二（本）',0,12,8],['周三（本）',0,12,6]],(...v)=>{
      const total=v[0]+v[1]+v[2], mean=total/3, Y=n=>198-13*n;
      const result=Number.isInteger(mean) ? '＝ '+mean : '≈ '+Number(mean.toFixed(2));
      const chart=repeat(5,i=>line(43,Y(i*3),336,Y(i*3))+text(23,Y(i*3)+5,3*i))+
        v.map((n,i)=>rect(58+i*102,Y(n),60,13*n,mint,4)).join('')+
        line(43,Y(mean),336,Y(mean),amber,2,'6 3')+
        v.map((n,i)=>grip(88+102*i,Y(n),green)+text(88+i*102,Y(n)-13,n,green)+
          text(88+i*102,224,['周一','周二','周三'][i])+target(i,44+i*102,19,90,191)).join('');
      return [chart,`三天共借 ${total} 本，平均每天借 (${v.join(' ＋ ')}) ÷ 3 ${result} 本。最高和最低相差 ${Math.max(...v)-Math.min(...v)} 本。`];
    },(i,x,y,...v)=>{v[Number(i)]=(198-y)/13;return v;});

  return scenes;
})();
