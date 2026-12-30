// Small, original visual studies. Each registration names a specific
// learning objective and the extra questions for that same objective.
const artLabs = (() => {
  const labs = {};
  const ink='#183846', white='#fff', orange='#e86f35', teal='#04675c', gold='#ffce66';
  const rect=(x,y,w,h,fill,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`;
  const ellipse=(x,y,a,b,color)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${color}"/>`;
  const dot=(x,y,r,color)=>ellipse(x,y,r,r,color);
  const line=(x,y,a,b,c=ink,w=1.8,dash='')=>
    `<path d="M${x} ${y}L${a} ${b}" fill="none" stroke="${c}" stroke-width="${w}" stroke-dasharray="${dash}"/>`;
  const path=(d,color,stroke='none',width=1.5)=>
    `<path d="${d}" fill="${color}" stroke="${stroke}" stroke-width="${width}" stroke-linejoin="round"/>`;
  const text=(x,y,s,color=ink,size=16)=>
    `<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" font-weight="600" fill="${color}">${s}</text>`;
  const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const grip=(x,y,angle=0)=>`<g transform="translate(${x} ${y}) rotate(${angle})">
    <circle r="14" fill="${gold}" stroke="${ink}" stroke-width="1.5"/>
    ${path('M-4 -4L-8 0L-4 4M4 -4L8 0L4 4','none',ink,2)}</g>`;
  const slider=(name,min,max,start,unit='',step=1)=>({name,min,max,start,unit,step});
  const choices=(name,...items)=>({name,items,start:0});
  function lesson(key,model,title,prompt,fields,draw,move,extras=['q1']) {
    const tid='arts.'+key;
    const route={model,title,run(root,result,id) {
      const panel=document.createElement('div');
      panel.className='art-lab';
      panel.innerHTML=`<p>${prompt}</p><div class="art-stage">
        <svg viewBox="0 0 360 224" role="img" focusable="false"></svg></div>
        <div class="art-tools"></div><button class="art-check" type="button">看看依据</button>`;
      root.append(panel);
      const svg=panel.querySelector('svg'), tools=panel.querySelector('.art-tools');
      const check=panel.querySelector('.art-check');
      const values=fields.map(f=>f.start);
      let drag=null, shown=false;
      const sync=fields.map((f,i)=>{
        const row=document.createElement(f.items?'div':'label');
        row.className='topic-input';
        tools.append(row);
        const caption=document.createElement('span');
        caption.textContent=f.name;
        row.append(caption);
        if(f.items) {
          row.setAttribute('role','group');
          row.setAttribute('aria-label',f.name);
          const buttons=f.items.map((item,j)=>{
            const b=document.createElement('button');
            b.type='button';b.textContent=item;
            b.onclick=()=>{values[i]=j;shown=false;render();};
            row.append(b);
            return b;
          });
          return ()=>buttons.forEach((b,j)=>b.setAttribute('aria-pressed',values[i]===j));
        }
        const input=document.createElement('input');
        input.type='range';input.min=f.min;input.max=f.max;input.step=f.step;
        input.setAttribute('aria-label',f.name);
        input.oninput=()=>{values[i]=input.valueAsNumber;shown=false;render();};
        row.append(input);
        return ()=>{
          input.value=values[i];
          caption.textContent=f.name+' · '+values[i]+f.unit;
          input.setAttribute('aria-valuetext',values[i]+f.unit);
        };
      });
      function render(){
        const [picture,description,reason]=draw(values,shown);
        svg.innerHTML=picture;
        svg.setAttribute('aria-label',title+'。'+description);
        sync.forEach(fn=>fn());
        check.setAttribute('aria-expanded',shown);
        check.textContent=shown?'收起依据':'看看依据';
        result.textContent=description+(shown ? reason : '');
      }
      function update(event) {
        if(!drag||event.pointerId!==drag.pointer)return;
        const pt=new DOMPoint(event.clientX,event.clientY).matrixTransform(svg.getScreenCTM().inverse());
        const changes=move(pt.x,pt.y,drag);
        changes.forEach((raw,i)=>{
          if(!Number.isFinite(raw))return;
          const f=fields[i];
          values[i]=Math.max(f.min,Math.min(f.max,f.min+Math.round((raw-f.min)/f.step)*f.step));
        });
        shown=false;
        render();
      }
      svg.onpointerdown=event=>{
        if(drag||event.button!==0)return;
        svg.setPointerCapture(event.pointerId);
        const pt=new DOMPoint(event.clientX,event.clientY).matrixTransform(svg.getScreenCTM().inverse());
        drag={pointer:event.pointerId,x:pt.x,y:pt.y,values:values.slice()};
        update(event);
      };
      svg.onpointermove=update;
      svg.onlostpointercapture=()=>{drag=null;};
      check.onclick=()=>{shown=!shown;render();};
      render();
    }};
    labs[tid]=route;
    for(const suffix of extras)labs[tid+'@'+tid+'.'+suffix]=route;
  }

  // Same shapes and luminance ordering in both palettes, with an adjustable
  // reveal line. The position compares two separate pictures side by side.
  function landscape(warm,sail) {
    const [sky,sun,mist,far,hill,water,wave,trees,shade] = warm ?
      ['#ffd998','#fff2bd','#fff0cc','#d89168','#ac5745','#efa562','#ffdc92','#894035','#582f38'] :
      ['#9dcde3','#fff6d0','#d8ecef','#79a8c1','#42769a','#498ea9','#8ccbcf','#25546b','#122f46'];
    return rect(0,0,360,224,sky)+dot(83,55,25,sun)+
      path('M-5 61Q12 54 38 55Q55 38 69 57H93Q104 55 114 61Z M218 62Q230 55 250 55Q265 35 284 51Q313 47 330 62Z',mist)+
      path('M0 128L0 93L54 71L98 93L174 46L192 53L215 43L277 80L326 69L360 79V130Z',far)+
      path('M0 113L45 93L63 99L100 81L167 113L215 88L234 85L268 70L317 88L360 83V141H0Z',hill)+
      rect(0,125,360,100,water)+repeat(32,i=>{
        const x=i*103%350,y=128+i*17%84;
        return line(x,y,x+7+i%5*5,y,wave,1.2);
      })+repeat(8,i=>line(69-i*1.2,132+i*6,92+i*1.9,132+i*6,mist,2.2))+
      path('M0 224V179L22 173L62 192L107 193L164 224Z M223 224L266 204L308 194L360 163V224Z',trees)+
      repeat(16,i=>{
        const x=i<8?i*11:360-(i-8)*12,y=180+(i%8)*5;
        return `<g transform="translate(${x} ${y}) scale(${1.4-(i%8)*.13})">`+
          path('M0 -49L-9 -25H-5L-13 -12H-8L-15 0H15L8 -12H13L5 -25H9Z',shade)+rect(-1,0,3,5,shade)+'</g>';
      })+line(223,106,223,164,shade,2)+path('M220 108L220 156H181Z',sail)+
      path('M226 122L246 156H226Z',sun)+path('M176 162H251L241 172H188Z',shade)+
      line(192,177,238,177,wave,3)+line(201,181,229,181,wave,2);
  }
  lesson('plan-warm-and-cool-color-dominance-for-visual-intent','art-palette','同一片湖，两种主调',
    '拖动分界线，对比同一幅画的冷暖两版。把帆换成蓝色或橙色，看看在哪种背景里更醒目。',
    [slider('分界位置',5,95,48,'%',1),choices('船帆','橙色','蓝色','白色')],
    ([p,a])=>{
      const x=3.6*p,sail=['#ff842c','#1c66c3','#fff'][a];
      const picture=`<clipPath id="art-cool-view">${rect(0,0,x,224,white)}</clipPath>`+
        landscape(true,sail)+'<g clip-path="url(#art-cool-view)">'+landscape(false,sail)+'</g>'+
        line(x,0,x,224,white,3)+grip(x,94);
      return [picture,'左边是蓝色主调，右边是橙色主调。画中的山、树和船没有移动。',
        '在常用的绘画色相环上，蓝与橙是一对互补色。主调由大面积颜色形成，小面积的互补色能突出局部。'];
    },x=>[x/3.6]);

  // OKLCH keeps lightness and chroma separate. The ranges deliberately
  // stay within a small gamut so that changing hue does not clip RGB.
  const color=(h,l,c)=>`oklch(${l}% ${c/100} ${h})`;
  lesson('evaluate-hue-lightness-and-chroma-in-separate-swatches','art-swatches','同一块色样，什么变了？',
    '拖动色带选色相，再单独改变明度或鲜灰程度。左边保留原样。使用屏幕色彩模型，不模拟颜料混合。',
    [slider('色相',0,345,240,'°',15),slider('明度',54,78,65,'%'),slider('色度',0,8,2,' 级')],
    ([h,l,c])=>{
      const swatch=(x,paint,name)=>rect(x,12,156,116,white,8)+rect(x+8,20,140,100,paint,5)+text(x+78,150,name);
      const picture=swatch(16,color(240,65,8),'原样')+swatch(188,color(h,l,c),'试色')+
        repeat(24,i=>rect(12+i*14,169,14.4,36,color(i*15,65,8)))+grip(19+14*h/15,187);
      const changes=[h!==240?'色相':'',l!==65?'明度':'',c!==8?'色度':''].filter(Boolean);
      return [picture,changes.length?'与原样相比，改变了'+changes.join('、')+'。':'两块色样现在相同。',
        c===0?'色度为零时呈中性灰，转动色相仍看不到彩色。':'明度描述明暗，色度越低越趋近灰色。只改一个量，更容易辨别差异。'];
    },x=>[15*(x-19)/14]);

  const marks=fill=>[[48,28],[312,28],[48,196],[312,196]].map(([x,y])=>
    line(x-9,y,x+9,y,fill,2.1)+line(x,y-9,x,y+9,fill,2.1)).join('');
  function print([x,y,mode],shown) {
    const centers=[[122,84],[183,61],[233,98]];
    const black=marks(ink)+centers.map(([a,b])=>
      path(`M${a} ${b}Q${a} 130 182 183`,'none',ink,4)+
      `<circle cx="${a}" cy="${b}" r="22" fill="#fffaed" stroke="${ink}" stroke-width="3"/>`+
      path(`M${a} ${b-21}q5 -18 23 -18q-1 17 -23 18`,ink)).join('')+
      path('M161 155Q100 157 97 122Q150 123 161 155M186 170Q248 172 256 137Q206 136 186 170',ink)+
      path('M154 151L109 130M199 165L246 145','none','#fffaed',1.3);
    const colorPlate=centers.map(([a,b])=>dot(a,b,18,orange)+dot(a-5,b-6,4,'#ffe4a8')).join('');
    const picture=rect(0,0,360,224,'#c8d9d5')+rect(24,11,316,207,'#a6b6b1',5)+
      rect(21,8,316,207,'#fffaed',5)+black+(mode===1?'':`<g transform="translate(${x} ${y})">`+
      (mode===2?colorPlate.replace(dot(233,98,18,orange),dot(233,98,18,'#fcd4be')):colorPlate)+marks(orange)+'</g>')+
      (shown&&mode!==1?line(48,28,48+x,28+y,teal,2):'');
    const aligned=x===0&&y===0;
    const offset=(n,negative,positive)=>n===0?'':(n<0?negative:positive)+Math.abs(n)+' 格';
    return [picture,mode===1?'只印黑版，观察四个定位十字。':aligned?'两版的定位十字已经重合。':
      '彩版相对黑版'+[offset(x,'偏左','偏右'),offset(y,'偏上','偏下')].filter(Boolean).join('，')+'。',
      mode===2?'右侧的果实仍偏淡。位置和着墨是两个问题，可分开检查接触与压力。':
        mode===1?'固定纸面和定位点，叠印彩版后再比较。':'保持黑版不动，核对四角的定位十字和果实边缘。'];
  }
  for(const [key,quality] of [['register-layers-and-troubleshoot-a-color-print',false],['choose-print-matrices-and-check-layer-quality-before-export',true]]) {
    lesson(key,'art-print',quality?'试印哪里出了问题？':'把两块版对准',
      '拖动彩版，让四个橙色十字对准黑色十字。切换到局部偏淡的试样，看看对齐能解决哪些问题。',
      [slider('左右偏移',-10,10,8,' 格'),slider('上下偏移',-9,9,-7,' 格'),
        {name:'试印',items:['套色','黑版','局部偏淡'],start:quality?2:0}],
      print,(x,y,start)=>start.values[2]===1?[]:[start.values[0]+x-start.x,start.values[1]+y-start.y]);
  }

  // Level camera with vertical edges. For two vanishing points at ±f,
  // each horizontal edge is turned 45° to the image plane. All receding
  // vertices use the same depth increment and pinhole projection.
  function cube([h,mode,guides]) {
    const f=144, side=82, near=mode?180:76;
    const left=mode?180-f:180+f,right=180+f;
    const delta=side*(mode?Math.SQRT1_2:1)/f;
    function vertex(i,j,k) {
      const z=1+(mode?i+j:j)*delta;
      return [(near+(mode?i*delta*left:i*side)+j*delta*right)/z,h+(94+k*side-h)/z];
    }
    const a=vertex(0,0,0),b=vertex(1,0,0),c=vertex(1,1,0),d=vertex(0,1,0);
    const A=vertex(0,0,1),B=vertex(1,0,1),C=vertex(1,1,1),D=vertex(0,1,1);
    const face=(pts,color)=>path('M'+pts.map(p=>p.join(' ')).join('L')+'Z',color,ink,2);
    let picture=rect(0,0,360,h,'#d8ecf3')+rect(0,h,360,224-h,'#f0e5cb')+
      line(0,h,360,h,'#597a87',1.8,'6 3')+
      face([a,b,B,A],mode?'#ffca83':'#ffdba6')+
      (mode?face([a,d,D,A],'#de8a56'):face([b,c,C,B],'#de8a56'));
    if(h<94)picture+=face([a,b,c,d],'#fff5dc');
    if(h>176)picture+=face([A,B,C,D],'#b96942');
    if(!guides) {
      const rays=(ends,x,color)=>ends.map(pt=>line(...pt,x,h,color,1.6,'5 4')).join('')+
        dot(x,h,6,color);
      picture+=mode?rays([a,A],left,teal)+rays([a,A],right,'#ae4732'):rays([a,A,b,B],right,teal);
    }
    picture+=text(180,21,'视平线高度可调',ink,14)+grip(16,h,90);
    return [picture,mode?'成角透视。两组水平棱分别趋向左右两个消失点。':'平行透视。正面保持方形，向深处延伸的棱趋向同一个消失点。',
      h<94?'视平线在立方体上方，可见顶面。':h>176?'视平线在立方体下方，可见底面。':'视平线穿过或贴着立方体，顶面和底面都没有展开。'];
  }
  lesson('differentiate-one-point-and-two-point-cube-perspective','art-cube','视平线和消失点',
    '上下拖动视平线，看看什么时候能看见顶面。切换两种透视，沿虚线找消失点。',
    [slider('视平线距上边',36,198,54,' 格'),choices('视角','正对一面','正对一条棱'),choices('辅助线','显示','隐藏')],
    cube,(x,y)=>[y],['pep-art-p47-2c07b-basic']);

  lesson('construct-cylinder-ellipses-along-a-shared-perspective-axis','art-cylinder','圆柱的两端对齐了吗？',
    '上下拖动改变俯视角，左右拖动故意错开上圆面。试着让两个圆心回到同一条竖直轴线上。这里用平行投影近似远处的圆柱。',
    [slider('俯视角',0,65,28,'°'),slider('上圆心偏移',-50,50,20,' 格')],
    ([a,dx])=>{
      const theta=a*Math.PI/180, r=58, ry=r*Math.sin(theta), half=62*Math.cos(theta);
      const top=112-half,bottom=112+half,x=180+dx;
      const picture=rect(0,0,360,224,'#eef5f1')+
        ellipse(189,bottom+8,86,ry+2,'#d4e4db')+
        path(`M${x-r} ${top}L122 ${bottom}A58 ${ry} 0 0 0 238 ${bottom}L${x+r} ${top}Z`,'#75bab6',ink,2)+
        path(`M${x+12} ${top}L192 ${bottom}L212 ${bottom}L${x+32} ${top}Z`,'#a7dcd3')+
        `<ellipse cx="${x}" cy="${top}" rx="58" ry="${ry}" fill="#d5f4e7" stroke="${ink}" stroke-width="2"/>
         <path d="M122 ${bottom}A58 ${ry} 0 0 1 238 ${bottom}" stroke="${ink}" stroke-width="1.7" fill="none" stroke-dasharray="4 4"/>`+
        line(180,14,180,210,teal,1.8,'4 3')+line(x-r,top,x+r,top,ink,1.4)+
        dot(180,bottom,5,ink)+grip(x,top)+text(53,35,a+'°',teal);
      return [picture,dx?'上圆心偏离竖直轴线，这是故意画错的样例。':'两个圆心在共同的竖直轴线上。',
        a===0?'平视圆面边缘时，圆面投影收成一条线。':'俯视角越大，圆面投影的短轴越长。检查竖直圆柱时，可同时看两条轮廓线和中心轴。'];
    },(x,y,start)=>[start.values[0]+(start.y-y)/2,start.values[1]+x-start.x]);

  function school([mode,size],shown) {
    const points=mode===0?[[180,41],[263,62],[296,113],[265,165],[180,182],[95,163],[64,110],[100,60]]:
      mode===1?[[62,196],[136,179],[244,163],[269,131],[180,113],[95,88],[132,54],[233,44],[303,22]]:
      mode===2?[[180,32],[230,86],[281,139],[303,179],[214,179],[139,179],[58,179],[93,127],[138,80]]:
      [[54,186],[103,155],[152,125],[201,95],[250,65],[298,34]];
    const loop=mode===0||mode===2;
    let picture=rect(0,0,360,224,'#153f52')+repeat(20,i=>
      dot((77*i+22)%360,(23*i+12)%224,2+i%4,'#356978'));
    if(shown)picture+=`<path d="M${points.map(p=>p.join(' ')).join(' L')}${loop?' Z':''}" fill="none" stroke="#ffda85" stroke-dasharray="4 4" stroke-width="2"/>`;
    points.forEach(([x,y],i)=>{
      const next=points[i+1]||(loop?points[0]:[x+46,y-30]);
      const angle=Math.atan2(next[1]-y,next[0]-x)*180/Math.PI, scale=i ? .83 : size/100;
      picture+=`<g transform="translate(${x} ${y}) rotate(${angle}) scale(${scale})">`+
        path('M-12 0L-24 -10L-21 0L-24 10Z',i?'#70c9be':'#ef7f47')+
        path('M-15 0Q0 -19 20 0Q0 19 -15 0',i?'#87dbcf':'#ffbd5d')+
        dot(10,-2,2.5,ink)+line(3,-5,3,5,i?'#3c9187':'#d26937')+'</g>';
    });
    return [picture,'当前采用'+['环形','S 形','三角形','斜线'][mode]+'构图，橙色鱼的大小为原来的 '+size+'%。',
      ['环绕的形体可以引导视线回到起点。','两次折回连接近处与远处。','下方两端展开，上部聚拢，形成稳定的骨架。','斜向排列让视线沿一条方向移动。'][mode]+'形体大小和色彩对比也会改变画面重心。'];
  }
  for(const key of ['compare-circular-s-shaped-and-triangular-compositions','compare-compositions-by-path-weight-and-focal-changes']){
    lesson(key,'art-composition','鱼群怎样带动视线？',
      '先找出自己第一眼看到的鱼，再左右拖动改变橙色鱼的大小。切换构图，点“看看依据”核对视线走向。',
      [choices('构图','环形','S 形','三角形','斜线'),slider('橙色鱼大小',60,150,110,'%',5)],
      school,(x,y,start)=>[,start.values[1]+(x-start.x)/2],key.includes('path-weight')?['q1','r769-p19-basic']:['q1']);
  }
  return labs;
})();
