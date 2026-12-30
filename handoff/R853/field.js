// All inputs and scenes are local. The simulations do not consult the answer key.
const fieldLabs=(()=>{
  const {range:R,choose:C,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,ivory,paper,rect:b,dot:d,line:l,path:p,txt:t,
    place:at,repeat:r,pill,tap,grip,chip,tree,person,outside,card}=projectLabKit();
  const book={},night='#16364c',lime='#94c76a',ice='#a1d7e7',red='#c04843',bark='#915d42',peach='#ffc599',sand='#e4c49d',gray='#c7d5d8';
  const oval=(x,y,w,h,c,s='none',u=1)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+w+'" ry="'+h+'" fill="'+c+'" stroke="'+s+'" stroke-width="'+u+'"/>';
  const arrow=(x,y,u,v,c=ink,w=2.3)=>l(x,y,u,v,c,w)+at(u,v,p('M1 0L-8-4V4Z',c),1,Math.atan2(v-y,u-x)*180/Math.PI);
  const note=s=>b(6,164,348,30,night,8)+t(180,184,s,paper,14);
  const pct=(a,n=1)=>Number(a.toFixed(n));
  const leaf=(x,y,s=1,angle=0,c=jade)=>at(x,y,p('M0 0Q-7-28 22-34Q29-9 0 0Z',c,ink,1)+l(0,0,18,-28,ink,1.3),s,angle);
  const wave=(x,y,w,k=0)=>at(x,y,r(4,i=>p('M'+(i*w/4)+' '+k+'q'+w/8+' -6 '+w/4+' 0','none',paper,1.5)));
  const chart=(x,y,w,value,c=teal)=>b(x,y,w,11,'#e1ede8')+b(x,y,Math.min(w,Math.max(0,w*value)),11,c);
  const deg=Math.PI/180;
  // The per-task controls open at the exact state named in the prompt.
  function add(model,title,controls,draw,entries){
    for(const [keys,prompt,start,check='核对观察结果'] of entries){
      for(const key of keys.split('|')){
        const id='science.'+key;
        if(book[id])throw Error('Duplicate field task '+id);
        const specs=controls.map((s,i)=>({...s,start:start?.[i]??s.start}));
        if(specs.some(s=>!(s.start>=(s.min??0)&&s.start<=(s.max??s.labels.length-1))))throw Error('Initial state '+id);
        const kit=projectLabKit('field-lab');
        kit.lab(id,title,'field-'+model,prompt,specs,check,(values,why)=>draw(values,key,why));
        book[id]={...kit.labs[id],run(root,out){
          kit.labs[id].run(root,out);
          const lab=root.querySelector('.field-lab'),stage=lab.querySelector('.project-stage');
          const rows=Array.from(lab.querySelectorAll('.project-row'));
          const read=()=>rows.map(row=>row.querySelector('input')?.valueAsNumber??Array.from(row.querySelectorAll('button')).findIndex(b=>b.getAttribute('aria-pressed')==='true'));
          const make=(tag,text)=>{const el=document.createElement(tag);el.textContent=text;return el};
          const box=make('details',''),summary=make('summary','对照上一组条件'),image=make('div',''),save=make('button','保存对照'),back=make('button','恢复这组条件'),params=make('p','');
          box.className='life-log';image.className='project-stage';box.hidden=true;
          save.type=back.type='button';
          let snapshot=[];
          save.onclick=()=>{
            snapshot=read();
            const copy=stage.firstElementChild.cloneNode(true);
            for(const item of copy.querySelectorAll('[data-control],[data-tap]')){
              item.removeAttribute('data-control');item.removeAttribute('data-tap');
            }
            image.replaceChildren(copy);
            params.textContent=specs.map(({name,labels,unit},i)=>name+' '+(labels?labels[snapshot[i]]:snapshot[i]+unit)).join(' · ');
            save.textContent='更新对照';box.hidden=false;box.open=true;
          };
          back.onclick=()=>rows.forEach((row,i)=>{
            const input=row.querySelector('input');
            if(input){input.value=snapshot[i];input.dispatchEvent(new Event('input'))}
            else row.querySelectorAll('button')[snapshot[i]].click();
          });
          box.append(summary,params,image,back);
          lab.append(save,box);
        }};
      }
    }
  }
  add('tumbler','推开不倒翁，松手后往哪边转？',
    [R('向右倾斜',-50,50,30,'°',5),C('配重位置',['下方','中心','上方']),R('松手后',0,6,0,'格')],
    ([ang,k,z])=>{
      const a=!ang?0:k===0?ang*[1,.65,.1,-.2,-.1,.03,0][z]:k===1?ang:Math.sign(ang)*Math.min(83,Math.abs(ang)*(1+z*.36));
      const h=30-30*k,offset=-h*Math.sin(a*deg),x=128+42*a*deg,y=96;
      return [card(6,5,348,151)+b(11,147,338,9,sand,2)+
        at(x,y,d(0,0,51,peach,ink,2)+d(0,-36,37,ivory,ink,2)+
          d(-12,-39,4,ink)+d(12,-39,4,ink)+p('M-7-28Q0-20 7-28','none',red,3)+d(-22,-27,5,peach)+d(22,-27,5,peach)+
          l(0,-63,0,45,ink,1.3,'2 5')+d(0,h,12,bark,ink)+d(0,h,4,paper),1,a)+
        l(x,99,x,147,jade,1.5,'3 3')+d(x,147,5,jade)+arrow(x+offset,y+h*Math.cos(a*deg),x+offset,146,red)+
        t(295,38,'配重',ink)+d(263,33,6,bark)+t(295,74,'接触点',ink)+d(253,69,5,jade)+
        t(286,117,pct(a)+'°',blue,22)+note(!a?'直立':!h?'重力线通过接触点':h>0?'重力使玩具回正':'重力使玩具继续倾斜'),
        '圆底着地的点会移动。看红箭头落在绿点的哪一边，再把进度拖到最后。',
        '下部配重让重心低于圆底的圆心，倾斜时产生回正作用。这里用慢镜头示意，忽略头部触地与摩擦细节。'];
    },[['toy-restores-upright-from-a-rounded-weighted-base|r835.059','把进度拉到最右。再把配重挪到上面，从头看一次。']]);
  add('footprint','重心投影还能落在底面内吗？',
    [R('顶端右移',-10,10,6,'格'),R('底面宽',2,10,5,'格'),C('配重',['下部','中部','上部'],1)],
    ([s,w,k])=>{
      const f=[.25,.5,.75][k],x=164+13*s*f,y=135-103*f,h=6.5*w,margin=pct(w/2-Math.abs(f*s),2);
      return [card(6,5,348,151)+r(23,i=>l(21+13*i,12,21+13*i,150,'#e1eeee',1))+
        p('M'+(164-h)+' 137L'+(164+13*s-20)+' 32h40L'+(164+h)+' 137Z',mint,ink,2)+
        l(164-h,138,164+h,138,teal,8)+l(164-h,146,164+h,146,jade,2)+
        grip(164+s*13,29,0,13)+grip(164+h,138,1,6.5)+d(x,y,9,orange,ink)+arrow(x,y+2,x,148,coral)+
        t(s<0?300:54,88,'余 '+margin+' 格',margin<0?coral:jade,14)+note(margin>0?'投影在内 · 有余量':margin===0?'在边缘 · 临界位置':'投影在外 · 有倾倒趋势'),
        '示意配重的投影偏离底面中心 '+pct(f*s,2)+' 格。底面半宽 '+w/2+' 格。',
        '忽略支架自重和滑动，位置越高的配重在同样倾斜下偏移越大。底面加宽可增加余量，但不能据此判断材料是否会断裂。'];
    },[['stable-support-footprint-lean','拖动上面的手柄使支架临近倾倒，试着只调底面宽度恢复稳定。']]);
  add('frame','会变形、会断开，还是稳稳托住？',
    [C('结构',['方框','加斜撑','双柱']),R('载荷',1,8,3,'块'),C('接头',['完好','左上松开','已加固'])],
    ([k,n,j])=>{
      const limit=Math.max(1,[3,6,5][k]+[0,-2,1][j]),lean=k===0?n*5:Math.max(0,n-limit)*4,x=103+lean;
      const broken=n>limit,joint=j===1||broken,top=61+Math.max(0,n-limit)*4;
      return [card(6,6,194,150)+b(26,137,157,9,gray)+
        l(51,137,x-52,top+(joint?12:0),bark,k===2?14:8)+l(155,137,x+52,top,bark,k===2?14:8)+
        (k===1?l(51,137,x+52,top,teal,6):'')+l(x-61,top,x+61,top,bark,9)+
        d(x-52,top,j===2?9:6,joint?red:gold,ink)+d(x+52,top,6,gold,ink)+
        r(n,i=>b(x-43+i%4*22,top-22-19*Math.floor(i/4),20,17,orange,3,ink))+
        card(207,6,146,150)+t(280,32,'教学样架记录')+
        r(3,i=>t(219,63+i*31,['方框','斜撑','双柱'][i],i===k?jade:ink,13,'start')+chart(252,53+i*31,66,Math.max(1,[3,6,5][i]+[0,-2,1][j])/8,i===k?teal:gray)+t(334,63+i*31,Math.max(1,[3,6,5][i]+[0,-2,1][j])) )+
        note((broken?'超过记录值':j===1?'留意松动位置':'未超过记录值')+'　上限 '+limit+' 块'),
        '这组虚构样架记录的是相同尺寸下最多托住的块数。把载荷调小，观察形状是否仍有变化。',
        '斜撑能限制方框歪斜。接头松动时先检查连接，材料开裂则需要另查构件。示意数值只适用于这组样架，不能用于真实承重设计。'];
    },[['mechanical-support-shape','让接头都完好，比较三种样架承受相同载荷时的记录。'],
      ['frame-shape-stability-and-load|r835.071','加一条斜撑，观察顶边横移。再增加载荷，检查能否托住。',[0,2,0]],
      ['joint-reinforcement-holds-load','找出断开的接头，在相同载荷下对照加固前后。',[1,5,1]]]);
  add('bridge-strain','弯曲时，梁的哪一面被拉长？',
    [R('中间向下挠',0,40,28,'格',2),C('标记层',['上层','中层','下层']),C('标距',['显示','遮住'])],
    ([s,k,h])=>{
      const radius=s?11250/s+s/2:1e8,angle=Math.asin(150/radius),offset=16*(k-1);
      const pt=(i,j)=>[180+(radius+j)*Math.sin(angle*i),68+s+j-(radius+j)*2*Math.sin(angle*i/2)**2];
      const length=(radius+offset)*angle,base=radius*angle;
      const path=j=>Array.from({length:41},(_,i)=>pt(i/20-1,j).join(',')).join(' ');
      return [card(6,5,348,150)+r(2,i=>at(30+300*i,87,p('M0 0L-14 20H14Z',gray,ink)+l(-17,23,17,23,ink)))+
        '<polygon points="'+path(-16)+' '+path(16).split(' ').reverse().join(' ')+'" fill="'+mint+'"/>'+
        r(3,i=>tap(1,i,'<polyline points="'+path(16*(i-1))+'" stroke="'+(i===k?coral:jade)+'" stroke-width="'+(i===k?5:2)+'" fill="none"/>'))+
        r(9,i=>l(...pt(i/4-1,-16),...pt(i/4-1,16),ink,1.4))+
        d(...pt(-.5,offset),5,gold,ink)+d(...pt(.5,offset),5,gold,ink)+arrow(180,17,180,44+s)+grip(180,26+s,0,1,true)+
        t(180,145,h?'先预测两个黄点之间的弧长变化':'相对中层　'+pct(100*(length/base-1))+' %',ink,14)+note(!s?'梁尚未弯曲':k===0?'上层 · 受压':k===1?'中性层 · 基准':'下层 · 受拉'),
        '同一截面上的标线保持对应。比较两个黄点之间沿梁面的距离。',
        '简支梁向下弯曲时，外弧比内弧长。红色层的弧长按半径和夹角计算，以同角度的中层为基准。图形放大了弯曲，不能据此估算真实桥梁变形。'];
    },[['read-compression-and-extension-in-a-simply-supported-beam|r835.121','拖中间手柄让梁向下弯。固定弯曲程度，逐层比较标距。']]);
  add('bridge-load','从桥面沿着力的传递往下找',
    [C('桥型',['悬索桥','斜拉桥']),R('桥面位置',1,7,3,'号'),R('追踪进度',0,4,2,'段')],
    ([k,n,z])=>{
      const x=24+39*n,top=u=>35+60*(1-((u-180)/117)**2),tower=x<=180?63:297;
      let art=b(0,0,360,164,sky,0)+b(0,131,360,32,ice,0)+wave(40,145,287)+r(2,i=>b(56+i*234,20,14,125,ink,3)+b(44+i*234,136,38,17,bark));
      if(!k)art+=p('M10 113L63 35Q180 155 297 35L350 113','none',jade,3);
      art+=r(7,i=>{
        const u=63+39*i;
        return tap(1,i+1,l(u,112,k?(u<=180?63:297):u,k?26:top(u),n===i+1&&z>=1?red:teal,n===i+1?3:1.7)+d(u,113,6,n===i+1?gold:paper,ink));
      })+l(12,120,348,120,bark,7)+arrow(x,83,x,105,coral,3);
      if(z>=2)art+=d(k?tower:x,k?26:top(x),7,gold,ink);
      if(z>=3)art+=arrow(tower,37,tower,132,orange,3);
      if(z===4)art+=b(tower-19,135,38,18,gold,3,ink);
      return [art+note(['桥面受载',k?'斜拉索':'吊杆',k?'塔上连接点':'主缆','桥塔','基础'][z]),
        '第 '+n+' 号位置。'+(k?'斜拉索把桥面与桥塔相连。':'竖直吊杆连接桥面与主缆。'),
        '高亮表示一条简化传力路径，沿红色构件向上找连接点。荷载也会由其他构件分担，悬索桥还依赖两端锚固。'];
    },[['trace-deck-load-through-hangers-or-stays-to-supports','点选桥面上的圆点。切换桥型，找从桥面出发经过的第一个悬挂构件。']]);
  add('fan','风从哪里吹来？',
    [C('来风',['从左','从右']),R('风力',0,4,2,'档'),R('看了多久',1,4,3,'段')],
    ([k,v,z])=>{
      const dir=k?-1:1,x=k?313:47,tx=180+dir*15*v,ty=38+Math.sqrt(68**2-(15*v)**2);
      return [outside()+at(x,77,l(0,27,0,66,blue,7)+l(-25,66,25,66,ink,8)+d(0,0,38,paper,ink,2)+
        r(4,i=>at(0,0,p('M0 0Q-28-28-3-31Q20-31 0 0Z',teal),1,i*90+v*z*7))+d(0,0,6,gold))+
        (v?r(3,i=>arrow(x+dir*49,53+25*i,180+dir*75,53+25*i,blue,1.4+v*.45)):'')+
        l(180,18,180,140,ink,4)+l(148,139,211,139,ink,6)+l(180,38,180,107,paper,2,'3 3')+
        r(z,i=>p('M180 38L'+(tx+dir*v*1.4*(i%2))+' '+ty,'none',i===z-1?coral:'#efaf67',7))+
        d(180,38,6,gold,ink)+note(v?'纸带向'+(k?'左':'右')+'偏　'+(z>1?'多次看到同向偏转':'再看一会儿'):'停风 · 纸带垂下'),
        '把风力调到零，比较纸带和白色虚线的位置。','空气看不见，纸带受力会偏转。反复出现同向偏转，比只看一眼更能支持有持续气流的判断。'];
    },[['air-clear-trace-movement|r835.014','先停风，再开风。看红纸带动不动。',[0,0,1]],
      ['air-flow-wind-indicator','猜来风方向，调换风向，看纸带朝哪边偏。',[1,3,4]]]);
  add('air-pocket','倒扣的杯里真的空吗？',
    [R('杯口入水深度',0,6,4,'格'),C('杯顶',['密闭','有孔']),R('观察进度',0,4,2,'段')],
    ([z,k,n])=>{
      const bottom=79+11*z,top=bottom-66,f=k?n/4:0,water=(bottom-79)*(.05+.95*f),level=bottom-water;
      return [card(6,6,347,150)+b(13,79,333,69,ice,4)+wave(18,79,320)+
        b(107,top,111,level-top,ivory,0)+p('M105 '+bottom+'V'+top+'H151M174 '+top+'H220V'+bottom,'none',ink,5)+
        (!k?l(149,top,179,top,ink,5):z&&n<4?r(3,i=>d(163+(i%2)*9,top-7-i*9,3+i,paper,teal)):'')+
        l(107,level,217,level,blue,2)+l(65,bottom,259,bottom,teal,1,'3 4')+grip(220,bottom,0,11,true)+
        t(163,top+17,level-top>20?'空气':'',ochre)+t(280,65,'水面',blue)+arrow(280,68,280,78,blue)+
        note(!z?'杯口刚接触水面':k?'空气可排出　留意杯内水位':'杯内仍有空气　水只能进入一小段'),
        '杯口在水下 '+z+' 格，杯内进水高度约 '+pct(water/11)+' 格。刻度用于比较。',
        '密闭时空气占据空间，随入水加深可略被压缩。开孔后水面逐渐趋向外侧水面。模型没有按实际气压和深度换算。'];
    },[['air-occupies-space-model','先保持杯顶密闭，把杯口向下拖。再打开顶部，拖动观察进度。'],
      ['air-in-pores-and-wind','沿气泡追踪空气离开的方向。比较打开和封住顶部时的水面。',[5,1,1]]]);
  add('soft-bag','袋子为什么慢慢瘪了？',
    [C('袋口',['封好','打开']),R('经过时间',0,5,3,'段')],
    ([k,z])=>{
      const count=k?18-3*z:18;
      return [card(6,5,348,151)+oval(159,83,110,16+count*2.7,sky,blue,3)+
        b(259,72,43,22,sky,4,blue,2)+(!k?l(281,67,281,100,orange,8):arrow(278,83,335,83,jade))+
        r(count,i=>d(159+Math.cos(i*2.4)*83*Math.sqrt((i+1)/count),83+Math.sin(i*2.4)*(10+count*2)*Math.sqrt((i+1)/count),4,teal))+
        note(k?'空气从袋口出去':'袋口封好 · 袋子鼓鼓的'),
        '小点表示袋里的一份份空气。'+(k?'往后看，袋子怎样变？':'把袋口打开再看。'),
        '袋里的空气占空间，能把软袋撑起来。圆点只帮助比较多少，没有把实际空气画成可见的颗粒。'];
    },[['air-inflate-firm-shape-comparison','让袋口封好和打开。看同样一段时间后，哪个袋子更鼓。']]);
  add('eddy','追踪一团流体的去向',
    [C('流体',['水','空气']),C('较暖的一侧',['左','右','不加热']),R('追踪位置',0,12,2,'步')],
    ([k,side,z])=>{
      const dir=side===1?-1:1,still=side===2;
      const pt=i=>[178-119*dir*Math.cos(i*30*deg),83-51*Math.sin(i*30*deg)];
      return [b(6,5,348,151,k?ivory:sky,9,teal,1.5)+
        (still?'':b(dir<0?242:23,144,88,9,orange)+t(dir<0?282:75,132,'较暖',coral,13)+t(dir<0?75:282,132,'较冷',blue,13))+
        oval(178,83,119,51,'none',gray,1.5)+r(12,i=>still?d(...pt(i),4,teal):arrow(...pt(i+.04),...pt(i+.75),(i<3||i>9)?coral:blue,2))+
        d(...pt(still?0:z),11,gold,ink,2)+t(178,83,k?'空气':'水',ink,17)+t(178,107,still?'未形成环流':z+' / 12',blue,13)+
        note(still?'无持续温差 · 此图不设环流':'较暖侧上升　较冷侧下沉'),
        '黄点是一小团'+(k?'空气':'水')+'。改变暖侧的位置，再追踪方向。',
        '在这组常温条件下，较暖的流体密度较小，在重力作用下上升，周围较冷流体补入。示意轨迹用于读方向，真实流动未必封闭。'];
    },[['warm-air-updraft-location','看黄点在哪边升高。把暖侧换到另一边，比较上升位置。',[1,0,1]],
      ['water-convection-current|r835.095','拖进度走完一圈，比较同一团水在左右两边的方向。']]);
  add('wick','水停在表面，还是进入了材料？',
    [C('材料',['薄纸','厚布','薄膜']),R('过了多久',0,6,3,'段'),C('观察',['正反面','竖起来看','受拉记录'])],
    ([k,z,mode])=>{
      const absorb=k!==2,leak=absorb&&z>=[2,5][k],h=absorb?Math.sqrt(z)*[39,28][k]:0;
      let art=card(6,6,348,151);
      if(mode===0)art+=r(2,i=>at(92+176*i,84,t(0,-51,i?'背面':'正面')+b(-62,-39,124,98,[ivory,sand,sky][k],6,bark,1)+
        r(7,j=>l(-53+j*17,-32,-53+j*17,52,'#ffffff77',1.7))+
        (i&&!leak?'':absorb&&z?oval(0,7,Math.sqrt(z)*17,Math.sqrt(z)*13,i?ice:'#5caed6',blue):d(0,7,9,ice,blue,2))));
      if(mode===1)art+=b(36,124,288,25,ice,5)+b(101,22,84,122,[ivory,sand,sky][k],2,bark,1)+
        r(6,i=>l(109+i*13,28,109+i*13,136,bark,1))+b(102,124-h,82,h,'#5fbbeac4',0)+
        arrow(260,124-h,192,124-h,blue)+t(268,49,'湿痕高度')+t(268,78,pct(h/10)+' 格',jade,16);
      if(mode===2)art+=r(3,i=>tap(0,i,b(19,15+i*44,321,38,i===k?mint:ivory)+t(52,39+44*i,['薄纸','厚布','薄膜'][i])+
        chart(83,28+44*i,167,[.24,.82,.51][i])+t(291,39+i*44,[24,82,51][i]+' 份')));
      return [art+note(mode===2?'相同宽度和干燥条件下的受拉记录':!z?'起始时刻':!absorb?'水留在表面':mode===1?'水沿小空隙向上移动':leak?'背面也能看见湿痕':'正面湿　背面暂时干'),
        '三份材料使用同一组虚构记录。'+(mode===2?'条形越长，能承受的拉力越大。':'先比较同一时间，再看湿痕怎样变化。'),
        '水进入材料叫吸水。水穿到背面还要看厚度和时间。小空隙里的水可以向上移动，耐拉强弱要另作比较。'];
    },[['waterproof-material-leak-check','看背面。现在没有漏，过一会儿会漏吗？',[1,3,0]],
      ['compare-paper-tearing-and-wet-front-under-matched-conditions','切换竖起来看和受拉记录，湿痕高的材料也更耐拉吗？',[0,4,2]],
      ['r835.050|capillary-water-wick|r835.080','选一种材料，拖动时间，看湿痕能爬多高。',[0,2,1]],
      ['water-absorbs-versus-sits-on-top','点薄膜，再点纸。水珠的样子有什么不同？',[2,2,0]]]);
  add('soil','一杯水去了哪里？',
    [C('土样',['砂质','混合','黏质']),R('经过时间',0,5,3,'段'),C('观察窗',['颗粒','沥水','湿样'])],
    ([k,z,m])=>{
      const rad=[9,6,4][k],cols=[6,8,11][k],out=Math.round([72,51,26][k]*Math.sqrt(z/5));
      const art=card(5,5,170,152)+card(183,5,171,152)+
        p('M19 21H160L146 108H34Z',ivory,bark,2)+
        r(cols*4,i=>d(39+(i%cols)*102/(cols-1),39+Math.floor(i/cols)*17,rad-(k===1?i%3:0),i%5?sand:bark,bark,1))+
        (m===0?r(4,i=>d(52+i*24,22+(5-z)*5,3+i%2,sky,blue)):'')+
        (m===1?b(36,106-(100-out)*.53,107,(100-out)*.53,'#3295c488',1)+r(3,i=>d(57+i*33,116,3,blue))+b(29,132-out*.15,120,8+out*.15,ice,4):'')+
        t(89,150,['局部放大','下方集水','土样截面'][m],ink,12)+
        (m===2?oval(265,82,[40,46,58][k],[34,24,13][k],sand,bark,2)+r(k?2:12,i=>d(214+i*8,118+i%3*4,3,bark))+
          t(266,33,['容易散开','能短暂成团','能保持长条'][k]):t(268,32,'共同加水 100 份')+
          t(268,60,'流出 '+out+' 份',blue)+chart(207,70,122,out/100,blue)+t(268,111,'留下 '+(100-out)+' 份',jade)+chart(207,121,122,1-out/100))+
        note(m===0?'颗粒间的空隙可以容纳空气和水':m===1?'流出和留下的合起来仍是 100 份':'相同湿润程度 · 比较成形情况');
      return [art,'同体积的虚构土样，假设水全部进入土样且没有蒸发。'+(z===5?'观察到沥水末段。':'尚不能把暂时留下的量当作最终保水量。'),
        '要比较流出快慢，用同一时刻的集水量。比较保水量要等沥水结束。还可把颗粒大小、湿样表现和气泡记录一起核对。'];
    },[['soil-types-two-tests-combine','先看湿样能否成团，再看颗粒大小。两种线索都支持你的分类吗？',[1,5,2]],
      ['soil-components-and-collection|r835.077','切换三张土样记录，比较颗粒大小和空隙。',[1,0,0]],
      ['soil-air-pore-bubbles|r835.020','在颗粒窗追踪蓝色小气泡。它们来自哪里？',[0,3,0]],
      ['soil-water-drainage','在第 2 段切换土样，比较同样时间流出多少水。',[0,2,1]],
      ['soil-water-retention-after-drain','等沥水结束，再用 100 份减去集水量，看看谁留下的水最多。',[2,5,1]]]);
  add('quake','同一次震动，三个测点的记录为何不同？',
    [R('波前半径',0,320,176,'格',8),C('地面',['一致','乙地较软']),C('读数',['甲','乙','丙'],1)],
    ([z,k,i])=>{
      const pts=[86,171,279],dist=pts.map(x=>Math.hypot(x-32,57)),strength=dist.map((len,j)=>z<len?0:78/(1+len/100)*(j===1&&k?1.8:1));
      return [b(0,0,360,59,sky,0)+pathSoil()+
        r(4,j=>z>j*30?d(32,111,z-j*30,'none',j?peach:paper,1.5):'')+
        (k?b(130,53,84,22,sand,6):'')+l(0,53,360,53,jade,3)+d(32,111,9,gold,coral,3)+t(35,138,'震源',paper)+
        pts.map((x,j)=>tap(2,j,at(x,52,b(-26,-37,52,34,j===i?gold:paper,5,blue)+
          t(0,-14,'甲乙丙'[j],ink,15)+b(-10,12,20,78,'#624934',5)+b(-7,86-strength[j],14,strength[j],gold,4)+
          t(0,102,strength[j]?Math.round(strength[j]):'未到',paper,12)))).join('')+
        note('测点'+ '甲乙丙'[i]+'　'+(z<dist[i]?'波前尚未到达':'已收到信号 · 读柱高')),
        '拉动波前，留意最先亮起的测点。柱高为示例相对振幅，保留到达时的记录。',
        '同一次地震有一个震源，地面震动还受传播距离和场地条件影响。波前表示扰动传到哪里，地面本身没有跟着向外跑。非地震预测模型。'];
      function pathSoil(){return b(0,53,360,111,bark,0)}
    },[['quake-same-source-different-site-shaking','点乙地，等三个测点都有记录后切换地面条件。哪个测点变了？',[304,1,1]],
      ['seismic-wave-surface-model','从震源开始把波前推远，先猜三个地点收到信号的顺序。',[40,0,0]]]);
  add('volcano','打开地球剖面，追踪岩浆的路径',
    [C('尺度',['整颗地球','火山局部','地表记录']),R('观察点',1,3,2,'号')],
    ([k,n])=>{
      const names=[['地壳','地幔','地核'],['岩浆聚集区','火山通道','地表熔岩'],['附近建筑','下风向','长期地貌']][k];
      const pin=(x,y,i)=>tap(1,i,d(x,y,12,n===i?gold:paper,ink,1.5)+t(x,y+5,i));
      const globe=d(103,82,74,teal)+d(103,82,69,orange)+d(103,82,36,gold)+d(103,82,18,ivory)+
        p('M103 82L34 53Q56 10 103 8Z',sky)+l(103,82,103,9,ink,1.5)+l(103,82,34,53,ink,1.5)+pin(164,42,1)+pin(56,100,2)+pin(119,96,3);
      const mountain=p('M7 119L72 53L83 61L104 53L190 119V156H7Z',bark)+
        b(8,118,181,37,'#815242',0)+ellipseMagma()+p('M90 131L99 85L84 58L100 52L154 108','none',orange,8);
      const surface=mountain+tree(172,127,.86)+b(18,91,23,24,ivory)+p('M12 91L29 75L46 91Z',ink)+
        r(4,i=>oval(89+i*23,35-i*4,20,10,gray))+arrow(120,47,177,47,blue)+pin(28,119,1)+pin(161,21,2)+pin(171,137,3);
      function ellipseMagma(){return oval(90,130,45,17,orange,coral,3)+oval(87,136,27,8,gold)}
      return [card(7,5,184,151)+[globe,mountain+pin(91,130,1)+pin(96,84,2)+pin(132,87,3),surface][k]+card(198,5,155,151)+
        r(3,i=>tap(1,i+1,chip(276,35+44*i,136,names[i],n===i+1)))+note(['由外向内　厚度已夸张','局部剖面　沿通道向上看','把近期影响与长期变化分开'][k]),
        [['地壳最靠近外表。','地幔大部分为固体。','地核位于最内部。'],['局部熔融物可在地下聚集。','岩浆可能沿裂隙和通道上移。','流出地面的岩浆称为熔岩。'],['近处建筑可能受到破坏。','火山灰可能随风影响远处。','喷发物堆积可改变地貌，部分地区形成地热资源。']][k][n-1],
        '地球整体与火山局部用了不同尺度。岩浆可以来自上地幔或地壳局部熔融，不能把地幔画成一整层流动的岩浆。'];
    },[['earth-interior-layers-model','点最外层，再逐层向内找。切换到局部，看图中哪些结构已经看不到。',[0,1]],
      ['volcano-vent-material-route','在火山局部从 1 号读到 3 号，找到名称改变的位置。',[1,1]],
      ['volcano-eruption-effects-and-benefits','分别点建筑、风向和地表，比较影响范围和发生时间。',[2,1]]]);
  add('rocks','把镜头推近一块岩石',
    [C('样本',['结晶','沉积','变质']),C('尺度',['整块','局部']),C('记录',['看纹理','看成因'])],
    ([k,j,h])=>{
      const size=j?28:14,pattern=k===0?r(25,i=>at(i%5*size,Math.floor(i/5)*size,p('M-1 5L7-2L15 1L14 12L9 15L-1 11Z',[peach,gray,ivory,bark][i*7%4],ink,.5),size/14)):
        k===1?r(7,i=>b(0,i*18,133,18,i%2?sand:bark,0)+r(7,m=>oval(8+m*19,9+i*18,4+i%3,3+i%2,ivory))):
        r(9,i=>p('M0 '+i*15+'q30-18 60 0t74 0','none',i%2?bark:peach,12));
      return [card(5,6,177,150)+
        '<svg x="21" y="19" width="143" height="123" viewBox="0 0 '+(j?'60 53':'120 106')+'" overflow="hidden">'+(k?pattern:r(4,i=>at(i%2*70,Math.floor(i/2)*70,pattern)))+'</svg>'+
        l(33,129,93,129,ink,3)+b(28,103,70,21,paper,4)+t(63,118,j?'5 mm':'10 mm',ink,13)+card(189,6,165,150)+
        t(271,32,h?'形成线索':'可见纹理',blue)+t(271,79,(h?['熔融物冷却','颗粒沉积固结','高温高压改变']:['晶粒镶嵌','层状颗粒','条带弯曲'])[k],ink,16)+
        t(271,131,j?'同一块的局部':'原视图',jade)+note('图示样本　'+['岩浆岩','沉积岩','变质岩'][k]),
        '放大时应比较比例尺。'+(k===0?'原来已有的晶粒变得容易辨认。':'还要检查其他部位是否也有相同纹理。'),
        '岩浆冷却形成岩浆岩，沉积物经压实、胶结等可形成沉积岩。原有岩石在高温、高压等条件下可发生变质。纹理是一条线索，不能单独定名。'];
    },[['rock-formation-process-evidence','先描述可见纹理，再翻开形成记录。能把三类样本一一对应吗？',[1,0,0]],
      ['rocks-observe-grain-texture|r835.088','看两个尺度下的标尺，样品本身的晶粒变大了吗？'],
      ['r843.002','选择结晶样本，结合形成线索说明它的来源。',[0,1,1]]]);
  add('tides','每次都在同一水位，是海水没动吗？',
    [C('间隔',['1 小时','3 小时','6 小时','12 小时'],2),R('首次观测',0,5,0,'时'),C('背景',['只看记录','完整曲线'],1)],
    ([i,start,show])=>{
      const step=[1,3,6,12][i],pt=n=>[28+n*12.5,78-48*Math.cos(n*Math.PI/6)],nums=[];
      for(let j=start;j<=24;j+=step)nums.push(j);
      const levels=nums.map(j=>Math.round(200+100*Math.cos(j*Math.PI/6)));
      const delta=Math.max(...levels)-Math.min(...levels);
      return [card(6,5,348,151)+r(5,j=>l(28+j*75,24,28+j*75,136,gray,1)+t(28+j*75,150,j*6+' 时',ink,12))+
        l(28,78,329,78,teal,1,'2 4')+(show?r(120,j=>l(...pt(j/5),...pt((j+1)/5),blue,2.5)):'')+
        nums.map(j=>d(...pt(j),5,gold,ink)).join('')+note(nums.length+' 次观测　记录极差 '+delta+' cm'),
        '同一地点的理想化水位，周期设成 12 小时，最高与最低相差 200 厘米。记录从第 '+start+' 小时开始。',
        '按一个周期的间隔取样，水位读数可能次次相同。缩短间隔、延长观测才能看出反复涨落。此图不对应具体海岸，不能用来判断海上活动时间。'];
    },[['ephemeral-tide-repeat-record|r835.004','先每隔 12 小时看一次。再把间隔缩短，打开完整曲线，核对漏掉了什么。',[3,0,0]]]);
  add('compass','转动星图，找到几乎不动的那颗星',
    [R('月份',1,12,4,'月'),R('夜间时刻',19,23,21,'时'),C('视图',['北方天空','斗口连线','侧看距离'])],
    ([m,h,k])=>{
      const angle=(m-4)*30+(h-21)*15,points=[[0,45],[0,54],[21,56],[19,43],[38,38],[49,26],[63,22]];
      const a=points.map(([x,y])=>[x*Math.cos(angle*deg)+y*Math.sin(angle*deg),y*Math.cos(angle*deg)-x*Math.sin(angle*deg)]);
      return [b(4,4,352,154,night,10)+r(30,i=>d(16+(i*79)%324,14+(i*47)%132,.9,gray))+
        (k===2?r(7,j=>l(35+j*48,133,35+j*48,125-(j*57%102),teal,2)+d(35+j*48,125-(j*57%102),4+(j%3),ivory))+
          t(180,148,'示意深度 · 不按实际距离',paper,13):at(180,82,
          a.map(([x,y],i)=>(i?l(...a[i-1],x,y,teal,1.3):'')+d(x,y,3.6,i<2?gold:paper)).join('')+
          l(...a[0],...a[3],teal,1.3)+(k?l(...a[1],0,0,gold,2,'3 4'):'')+d(0,0,4,gold)+d(0,0,10,'none',teal,1.5))+
          t(54,29,k?'斗口延长':'面朝北',paper,13)+t(286,145,'北极星在圆内',paper,12))+
        note(k===2?'天球上相邻，实际距离可能很远':'星图转过约 '+(angle+360)%360+'°'),
        '旋转示意以四月 21 时为起点，每月约转 30°，每小时约转 15°。图形不表示真实地点的当晚星位。',
        '从斗口靠底的一颗经过另一颗，向外延长约五倍斗口间距可找北极星。亮度还与恒星本身的发光能力有关，不能只凭亮度判断远近。'];
    },[['read-planisphere-date-time-and-facing-direction','朝北读图。把时刻推后两小时，与原时刻推后一个月比较。'],
      ['find-north-polaris-sky-anchor','沿金色连线找北极星。改变时刻，观察哪些星绕它转。',[4,21,1]],
      ['star-brightness-distance-and-constellations|r841.006','转动北斗七星，再从侧面看。亮点就一定离得近吗？',[3,20,0]],
      ['stars-constellation-pattern-not-depth','看侧面示意。切到北方天空，为什么能把它们连成一个图案？',[9,20,2]]]);
  // Mean surface temperatures in degrees C, NASA Science, Solar System Temperatures.
  add('planet-heat','离太阳最近，平均温度就最高吗？',
    [C('行星甲',['水星','金星','地球','火星']),C('行星乙',['水星','金星','地球','火星'],1),C('资料',['看温度','看大气'])],
    ([a,c,k])=>{
      const temp=[167,464,15,-65],names=['水星','金星','地球','火星'];
      return [[a,c].map((i,j)=>{
        const x=89+j*181;
        return b(x-82,6,165,151,night,10)+t(x,28,names[i]+'　距日第 '+(i+1),paper,14)+
          d(x,76,34,[gray,'#efba63','#459dcc',orange][i])+
          (i===2?at(x,76,p('M-21-24L-5-32L4-13L-4 2L-21-9Z M2 2L23 4L5 31Z',lime)):
            r(5,m=>oval(x+Math.sin(m*3.7)*15,55+10*m,10,4,'#66352144')))+
          (k?d(x,76,37,'none','#b9f1f0b5',[.5,10,4,1][i]):'')+
          t(x,139,k?['极稀薄','浓厚大气','有大气层','稀薄大气'][i]:temp[i]+' ℃',paper,17);
      }).join('')+note(a===c?'换一颗比较':'两地平均温差约 '+Math.abs(temp[a]-temp[c])+' ℃'),
        'NASA 的行星平均温度资料。外圈只表示大气的相对差异，星体大小和外圈厚度都不按比例。',
        '水星离太阳更近，金星平均表面温度却更高，浓厚大气造成的强温室效应是重要原因。比较居住条件时还需考虑气压、可用水等。'];
    },[['venus-mercury-atmosphere-temperature-evidence','先猜水星和金星谁更热，再切换到大气资料找原因。'],
      ['mars-environment-and-settlement-plan','比较地球和火星的平均温度与大气条件。提出一个还缺资料的问题。',[2,3,1]]]);
  add('clips','磁铁移开，回形针还连在一起吗？',
    [C('材料记录',['甲','乙']),R('移开磁铁',0,5,0,'格'),R('经过时间',0,4,1,'段')],
    ([i,s,z])=>{
      const count=!s?4:s===1?3:i?Math.max(0,3-Math.floor(z/2)):Math.max(0,2-z);
      const clip=(x,y,a)=>at(x,y,b(-8,-13,16,26,'none',8,blue,3)+b(-3,-10,7,18,'none',4,teal,1.6),1,a);
      return [card(6,5,348,151)+b(74+32*s,12,51,24,red,4)+b(125+32*s,12,52,24,blue,4)+
        t(98+32*s,29,'N',paper)+t(145+32*s,29,'S',paper)+grip(177+32*s,24,1,32)+
        l(24,43,84,43,bark,5)+l(84,43,97,49,bark,3)+r(4,j=>j<count?clip(99,55+j*23,0):clip(172+(j-count)*45,138,90))+
        t(249,78,'仍相连 '+count+' 枚',jade,17)+t(249,104,'落下 '+(4-count)+' 枚')+note(s?'对照移开后的保持时间':'磁铁靠近 · 先记起点'),
        '图中最上端有支撑。只看这一组假想记录，不能据此鉴定材料。','磁铁靠近时回形针可能被磁化，移开后还能保持的磁性与材料等有关。比较时要保持移开的距离与经过时间一致。'];
    },[['magnetic-chain-retention-after-removal|r835.005','把上方磁铁拖远，比较相同时间后两条记录中仍然连在一起的数量。']]);
  add('bud','冬芽里面的结构，后来变成了什么？',
    [C('观察',['幼叶','芽轴','芽原基']),R('展开过程',0,5,3,'段')],
    ([k,z])=>{
      const y=114-15*z,ang=-55+9*z;
      return [card(6,6,155,150)+card(169,6,185,150)+
        r(2,i=>at(81,135,p('M0 0Q-48-56 0-104Q44-64 0 0Z',i?mint:lime,jade,1.5),1-i*.27))+
        tap(0,1,l(81,140,81,73,k===1?orange:jade,7))+tap(0,0,leaf(81,103,1.2,0,k===0?gold:teal))+
        tap(0,2,d(69,112,8,k===2?gold:jade,ink))+t(82,24,'冬芽剖面')+
        arrow(148,81,182,81,blue)+l(261,147,261,y,k===1?orange:jade,7)+
        r(3,i=>at(261,y+5+i*(4+z*3),leaf(0,0,.48+z*.13,-ang-40,k===0?gold:lime)+leaf(0,0,.48+z*.13,ang-26,teal)))+
        d(253,y+20+z*2,6,k===2?gold:jade,ink)+note(['幼叶 → 叶','芽轴 → 茎','芽原基 → 侧芽'][k]),
        '点左图的结构，再拉动展开进度。颜色标出前后对应部分。',
        '芽内的幼叶、芽轴和芽原基会发生不同变化。判断它们的去向，要在多帧里比较相对位置。'];
    },[['junior-bud-to-shoot','先收拢成芽，再看新梢。新长出的茎和叶分别来自哪里？']]);
  add('seed-flight','搭风、漂流，还是挂在身上？',
    [C('结构',['薄翅','浮层','小钩']),C('环境',['有风','有水','动物经过']),R('观察进度',0,6,3,'段')],
    ([k,j,z])=>{
      const match=k===j,x=51+(match?37:6)*z,y=j===1?match?100:Math.min(144,100+z*9):j===0?Math.min(136,39+z*(match?10:30)):105;
      const seed=at(x,y,oval(0,0,9,13,bark,ink)+[p('M0-4Q-6-42 36-29Q33-13 0-4Z',ivory,bark),oval(0,0,21,14,'none',ochre,5),
        r(6,i=>at(0,0,p('M0-6v-13q0-6 6-2','none',bark,2),1,60*i))][k]);
      return [outside()+tree(43,136,2.4)+(j===0?r(3,i=>arrow(100,24+21*i,173,24+21*i,blue)):j===1?
        b(0,99,360,65,ice)+wave(18,104,328)+arrow(139,141,238,141,blue):
        at(55+37*z,86,oval(0,0,38,22,ivory,bark,2)+d(28,-15,14,ivory,bark,2)+d(32,-19,3,ink)+l(-18,18,-24,46,bark,5)+l(16,18,23,46,bark,5)))+
        seed+note(match?'图示结构与传播条件相配':'换个环境再比较移动距离'),
        '按同一段进度，图中移动 '+(x-51)+' 格。距离由教学模型设定。',
        '翼状结构有利于随风传播，能浮的果实可随水漂移，带钩的果实可附着在动物身上。动物携带花粉与搬运果实、种子是不同过程。'];
    },[['seed-dispersal-structure','挑一种果实，再换不同环境，找有利于它远行的条件。'],
      ['fruit-structure-and-dispersal-models','保持水流不变。哪种结构更能让果实留在水面？',[1,1,4]],
      ['r841.002','观察动物带走的是什么。花粉、果实和种子分别可能走向哪里？',[2,2,3]]]);
  add('egg-file','出生记录比喂养方式更早',
    [C('动物',['鸡','猫','鸭嘴兽']),C('档案',['最早记录','后续喂养','卵的剖面']),C('剖面位置',['卵壳','卵黄','胚盘'])],
    ([k,j,z])=>{
      const young=(x,y,i)=>at(x,y,oval(0,1,26,20,i===1?sand:gold,ink)+d(16,-21,16,i===1?sand:gold,ink)+d(21,-25,3,ink)+
        (i===1?p('M5-32L4-47L18-34L26-45L29-30Z',sand,ink):p('M28-25L47-18L29-14Z',orange,ink)));
      const answer=k===1?'胎生':'卵生';
      return [card(6,6,348,150)+(j===2?oval(109,81,78,61,ivory,bark,4)+d(105,88,39,gold,ochre)+oval(108,49,11,6,paper,ink)+
        [[35,82],[110,99],[108,49]].map(([x,y],i)=>tap(2,i,d(x,y,10,i===z?teal:paper,ink)+t(x,y+4,i+1,i===z?paper:ink,12))).join('')+
        t(266,59,'鸟卵示意')+t(266,94,['外层保护','储存养料','含细胞核'][z],blue,16):
        (j||k===1?young(96,92,k):oval(91,81,41,53,ivory,bark,3))+t(250,58,['鸡','猫','鸭嘴兽'][k],ink,18)+
          t(250,101,j?k?'以乳汁哺育':'雏鸡自行啄食':k===1?'产下幼体':'产下卵',jade,16))+
        note(j===2?'点序号核对结构':j?'喂养发生在出生或孵化之后':'据最早记录判断 · '+answer),
        j===2?'这里固定展示鸟卵。切回最早记录比较三种动物。':'先看离开母体时的状态，再看后来怎样获得营养。',
        '鸭嘴兽产卵，幼体也能获得乳汁。仅凭喂养方式不能判定卵生或胎生。鸟卵的胚盘是受精后发育成胚胎的部位。'];
    },[['compare-eggs-birth-first-nurture','选鸭嘴兽。只看喂养时容易怎样误判？打开最早记录复核。',[2,1,0]],
      ['oviparous-viviparous-and-egg-structure','先比较鸡与猫的出生记录。再打开鸟卵剖面，点一处查看作用。']]);
  add('behaviour','鸟会打开取食盒，能判断是学来的吗？',
    [C('证据',['只看这次','看连续记录']),R('记录轮次',1,5,4,'轮'),C('比较对象',['同一只鸟','另一只鸟'])],
    ([k,z,a])=>{
      const rows=a?[4,5,3,5,4]:[9,8,6,4,3],n=rows[z-1];
      return [outside()+b(68,107,77,36,bark,4)+r(6,i=>d(79+i*11,105,5,gold,ink))+
        at(71,99,l(0,0,73,0,ochre,6),1,-(11-n)*5)+at(47,87,oval(0,4,19,14,ivory,ink)+d(11,-10,11,peach,ink)+d(13,-13,2,ink)+p('M21-11L33-7L21-5Z',orange))+
        card(173,8,179,146)+t(263,34,'打开前尝试数')+
        r(5,i=>tap(1,i+1,b(184+i*32,124-(k&&i<z||i===z-1?rows[i]*8:0),22,k&&i<z||i===z-1?rows[i]*8:0,z===i+1?teal:gray)+t(195+i*32,145,i+1)))+
        note('第 '+z+' 轮　尝试 '+n+' 次'),
        '打开盒子可以获得食物。图中的连续记录是虚构的。',
        '获得食物说明行为的作用。比较同一只鸟多次尝试的变化，才能讨论经验的影响。即使越来越快，也还需排除其他条件变化。'];
    },[['animal-behavior-function-and-acquisition','先说行为有什么用，再看每次尝试数。只看最后一次够吗？']]);
  add('superposition','空气和食物在哪里分路？',
    [C('追踪',['空气','食物']),R('路径位置',1,5,3,'站'),C('空气支路',['画面左','画面右'])],
    ([k,z,i])=>{
      const pts=k?[[124,39],[106,55],[118,76],[118,107],[146,133]]:[[125,25],[106,55],[91,75],[91,95],[i?124:58,119]];
      const names=k?['口腔','咽','食管入口','食管','胃']:['鼻腔','咽','喉','气管','支气管'];
      return [card(7,6,186,151)+oval(97,36,30,27,ivory,ochre)+oval(60,118,22,29,'#c0e3eb',blue)+oval(125,117,21,29,'#c0e3eb',blue)+
        p('M125 25L106 55L91 75V95L58 119M91 95L124 119','none',blue,6)+
        p('M124 39L106 55L118 76V107L146 133','none',ochre,5)+oval(148,135,18,12,peach,ochre)+
        pts.map(([x,y],j)=>tap(1,j+1,d(x,y,z===j+1?9:4,z===j+1?gold:paper,ink))).join('')+
        card(200,6,153,151)+r(5,j=>tap(1,j+1,b(212,13+j*28,129,24,z===j+1?gold:sky)+t(277,30+j*28,names[j],ink,13)))+
        note('第 '+z+' 站　'+names[z-1]+(z===2?' · 共同经过':'')),
        '蓝线通向两肺，棕色线通向胃。'+(k?'食物沿食管到胃。':'空气在气管下方分向两条主支气管。'),
        '空气和食物都会经过咽。位置经过简化，两条线在平面图上相交不表示器官相通。'];
    },[['early-human-organs-route-and-care','把进度放在第 2 站，切换空气和食物。下一站还相同吗？',[1,2,0]],
      ['respiratory-organs-and-lung-model|r835.075','沿蓝线走到末端，换一条支路。两条支路分别通向哪里？',[0,5,0]]]);
  add('brain-map','看见球、接住球，各部分怎样配合？',
    [C('活动',['辨认来球','协调动作','维持呼吸']),C('区域',['大脑','小脑','脑干'])],
    ([k,i])=>{
      const xy=[[93,50],[156,107],[100,118]];
      return [card(6,6,188,151)+p('M93 72L100 136L111 137L117 75Z',i===2?gold:peach,ink,2)+
        oval(146,105,32,23,i===1?gold:teal,ink,1.5)+r(4,j=>l(128,95+j*6,164,95+j*6,ink,1))+
        oval(96,62,75,44,i===0?gold:roseTone(),ink,2)+r(5,j=>p('M'+(55+j*20)+' 32q-17 10 0 21t0 27','none',bark,2))+
        xy.map(([x,y],j)=>tap(1,j,d(x,y,11,j===i?ink:paper,ink)+t(x,y+4,j+1,j===i?paper:ink,12))).join('')+
        card(201,6,152,151)+person(276,135,teal,1.65)+d(300,45,13,orange,ink)+arrow(328,25,309,36)+
        t(261,32,['看','接','呼吸'][k],jade)+note(['分析信息与发出指令','参与运动协调与平衡','参与呼吸等基本活动调节'][i]),
        '这项活动的重点与所选区域'+(k===i?'相符。':'有差别，再看看其他区域。'),
        '大脑、小脑和脑干在不同环节各有侧重，完成一个动作往往需要多个区域和身体其他器官配合。'];
      function roseTone(){return '#f3ab9a'}
    },[['brain-parts-and-functions|r835.006','点脑图的三个编号。选接球动作，找出帮助动作协调的部分。']]);
  add('heat-flow','产热和散热抵消了吗？',
    [R('产热',1,8,5,'份'),R('散热',1,8,3,'份'),R('持续',1,4,2,'段')],
    ([a,c,z])=>{
      const net=(a-c)*z;
      return [card(6,6,348,150)+person(178,132,teal,2.4)+t(70,39,'产热 '+a,coral)+t(284,39,'散热 '+c,blue)+
        r(a,i=>arrow(29,53+i*11,139,53+i*11,orange,2))+r(c,i=>arrow(216,53+i*11,330,53+i*11,blue,2))+
        note('净热量变化 '+(net>0?'+':'')+net+' 份'),
        '净变化等于每段产热与散热的差乘以持续时间。模型暂时固定这两个量。',
        '产热与散热相等时，净热量变化为零。体温调节涉及多种生理反应，图中份数不能换算为体温读数。'];
    },[['coordinate-body-systems-for-temperature-regulation','保持产热不变，调节蓝色箭头数量。怎样让热量收支平衡？']]);
  add('signal','随血流经过，为什么只有部分细胞响应？',
    [C('信号形状',['圆形','三角形']),R('随血流前进',0,6,2,'段'),C('观察细胞',['甲','乙'])],
    ([k,z,a])=>{
      const glyph=(x,y,i,c)=>at(x,y,i?p('M0-9L10 8H-10Z',c,ink,1.4):d(0,0,9,c,ink));
      const atCell=z===(a?5:3);
      return [card(6,6,348,150)+b(21,33,318,36,'#ffd8cb',15,red)+arrow(40,50,319,50,red)+
        oval(47,105,31,24,gold,bark)+t(47,110,'腺体')+arrow(47,84,47,68,ochre)+
        r(2,j=>tap(2,j,oval(179+88*j,114,36,29,a===j?mint:sky,jade,2)+glyph(179+88*j,85,j,paper)+t(179+88*j,120,j?'乙':'甲')))+
        glyph(47+44*z,50,k,teal)+(atCell&&k===a?arrow(179+88*a,63,179+88*a,75,jade):'')+
        note(!atCell?'信号随血液运输':k===a?'有相应受体，可以响应':'缺少相应受体'),
        '图形代表两类信号。第 3 段经过甲，第 5 段经过乙。',
        '内分泌腺分泌的激素可随血液运输。具有相应受体的靶细胞可以对信号作出反应。几何形状只是配对示意。'];
    },[['junior-hormones-and-targets|r841.011','让两种信号分别经过同一个细胞。观察受体形状能否对应。']]);
  add('coast','一片近海能同时做哪些事？',
    [C('海区',['岸边','大陆架','深海']),C('活动',['盐田','捕捞','深海观测']),C('时段',['普通期','示例禁渔期'])],
    ([k,a,z])=>{
      const fit=k===a,ok=fit&&!(a===1&&z);
      const fish=(x,y)=>at(x,y,oval(0,0,10,5,paper,blue)+d(-4,-1,1.5,ink)+p('M8 0L16-5V5Z',paper,blue));
      return [b(5,5,350,151,sky,8)+b(5,51,350,105,blue)+b(5,51,350,45,teal,0)+p('M5 48L75 42L133 88L202 94L270 138L354 148V157H5Z',sand)+
        r(3,i=>b(14+i*22,38,21,11,ice,2,bark))+r(3,i=>fish(136+i*24,62+i%2*13))+
        l(301,49,301,121,gray)+b(289,116,24,13,gold,4,ink)+d(300,122,4,blue)+
        r(3,i=>tap(0,i,chip(57+i*122,23,93,['岸边','大陆架','深海'][i],i===k)+b(10+i*119,40,101,111,'none',6,i===k?gold:'transparent',3)))+
        note(!fit?'查一查活动需要的水深和设施':ok?'本例具备相应条件':'本例暂停捕捞'),
        '虚构海岸规定盐田在低平岸边，渔场在大陆架，深海仪器在海沟一侧。海底剖面不按比例。',
        '空间条件与使用时段都要核对。禁渔期的范围和日期以当地规定为准，不能从这幅示意图推断实际许可。'];
    },[['ocean-resources-and-shared-space','点海域，给三种活动找位置。为什么不能随意交换？'],
      ['ocean-resources-and-sustainable-use','先找到渔场，再切换禁渔期。地点合适就一定允许捕捞吗？',[1,1,1]]]);
  add('supply','两种资源，先用完的是哪一种？',
    [R('水供应',40,200,120,'份',10),R('食物供应',40,200,150,'份',10),R('每人需水',1,5,3,'份')],
    ([w,f,n])=>{
      const caps=[Math.floor(w/n),Math.floor(f/4)],m=Math.min(...caps);
      return [card(6,6,348,150)+r(2,i=>t(45,37+i*39,i?'食物':'水')+chart(77,24+i*39,184,caps[i]/200,i?ochre:teal)+
        t(302,37+i*39,caps[i]+' 人',i?ochre:jade))+r(10,i=>person(34+i*32,142,i<Math.floor(m/5)?jade:gray,.96))+
        note('每人还需食物 4 份　同时满足 '+m+' 人'),
        '1 个着色小人代表 5 人，不足一组按上方人数读数。'+(caps[0]===caps[1]?'两项余量都不足再增加一人。':'先受'+(caps[0]<caps[1]?'水':'食物')+'限制。'),
        '把同期供给分别除以每人需求，取较小的完整人数。模型只考虑水和食物，现实还受环境、交通和其他资源约束。'];
    },[['local-population-capacity-by-limiting-resource','先只增加水供应。能满足的人数为什么有时不变？']]);
  add('air-record','同一个测点，改变源头还是接触时间？',
    [C('源头',['原状','减少一半']),R('在场时长',1,6,4,'段'),C('测点',['近处','远处']),C('介质',['空气','河水'])],
    ([k,z,a,m])=>{
      const level=(k?4:8)*(a?.5:1);
      return [outside()+b(0,112,360,52,m?blue:'#91c69f',0)+b(18,58,48,65,gray,2,ink)+b(23,26,13,47,bark,2)+
        r(8,i=>d(29+i%2*24,83+Math.floor(i/2)*10,3,blue))+
        r(k?8:16,i=>d(71+i*(k?28:14),m?132+(i%4)*4:42+Math.sin(i)*16,5-i/(k?4:8),'#89655899'))+
        arrow(81,m?124:21,253,m?124:21,ink)+r(2,i=>tap(2,i+0,at(132+i*148,111,person(0,0,a===i?coral:jade,1)+
          chip(0,-54,69,i?'远处':'近处',a===i))))+note('测点读数 '+level+'　累计指标 '+level*z+' 单位'),
        '这张虚构记录把相同读数按在场时段相加。改变时长会改变累计指标，测点读数可以保持不变。',
        '核对源头、传播介质和接触对象。比较前后效果时要在相同地点和时段复测。数值只用于读图，不能用作暴露限值或健康判断。'];
    },[['pollution-identify-source-pathway-and-control','从左向右追踪源头、传播路径和测点。换一种介质，再找对应位置。',[0,3,0,1]],
      ['breathing-air-quality-choice','看看烟尘从哪里来。点两个位置，比较图中读数。',[0,1,0,0]],
      ['environment-sign-action-reason-test','先保存对照。只改源头，再对照原测点的读数。',[0,2,1,0]],
      ['junior-exposure-measure','保持源头和地点不动，再把时间加倍，累计指标怎样变？',[0,3,1,0]]]);
  add('nature-cycle','把同一份氮送回环境',
    [R('路径位置',1,6,3,'站'),C('支路',['陆地','水域'])],
    ([n,k])=>{
      const xy=[[59,29],[62,113],[178,93],[294,61],[274,134],[156,142]],labels=['大气氮','可用氮',k?'藻类':'植物','动物','遗体等','无机氮'];
      let art=outside()+(k?b(0,89,360,75,ice,0):b(0,119,360,45,bark,0))+tree(179,83,.94)+
        oval(293,30,21,12,peach,ink)+d(308,24,9,ivory,ink);
      if(k)art=b(0,0,360,200,sky,0)+b(0,73,360,91,ice,0)+wave(8,74,345);
      art+=r(6,i=>arrow(...xy[i],...xy[(i+1)%6],ink))+
        arrow(148,142,63,115,teal)+xy.map(([x,y],i)=>tap(0,i+1,chip(x,y,72,labels[i],n===i+1))).join('');
      return [art+note(['从大气出发','经转化成为可利用的形态','被生产者吸收','通过取食转移','进入分解环节','转回环境，可再次利用'][n-1]),
        '第 '+n+' 站 · '+labels[n-1]+'。框之间的线只表示部分可能路径。',
        '固氮等过程让一部分大气氮转为可利用形态。氮可随食物转移，经分解回到环境。部分含氮物质经过反硝化等过程又回到大气。'];
    },[['nitrogen-cycle-land-water-air|r835.041','点每一站，追踪食物里的氮。换到水域，生产者变成了谁？']]);
  add('leaf-log','照片能说明谁让叶片改变吗？',
    [C('档案',['枯叶','面包','酸奶']),R('记录编号',1,4,2,'张'),C('信息层',['外观','资料说明'])],
    ([k,z,h])=>{
      const color=[lime,'#c6c261','#b28659',bark][z-1];
      return [card(7,6,194,151)+b(16,16,176,129,ivory,8)+
        (k===0?leaf(60,132,3,0,color)+r(z*3-3,i=>d(91+i%3*16,65+i%4*13,4+i%3,ivory)):
          k===1?b(46,109-12*z,118,20+12*z,'#db9d5b',10,bark,2)+r(z*3,i=>d(61+i%4*25,110-13*Math.floor(i/4),5,ivory)):
            b(61,33,90,101,sky,8,blue,2)+b(65,55,82,71,paper)+r(z*2,i=>oval(83+i%3*21,77+i%4*11,7,4,ivory,gray)))+
        card(208,6,144,151)+t(280,37,'档案 '+z+' / 4')+t(280,77,(h?['分解者参与','酵母菌参与','乳酸菌参与']:['叶面与孔洞','内部孔隙','外观状态'])[k],jade,15)+
        t(280,125,h?'来源 · 附注':'来源 · 示意图',ink,12)+note(h?'资料可以补充过程解释':'外观记录只能描述可见现象'),
        '这是编绘的材料阅读练习。比较各张示意图，再打开该档案的说明。',
        '不同微生物能参与分解或食品的形成。不能仅凭图片确定具体微生物，也不能根据外观判断食品是否安全。'];
    },[['microbes-roles-from-known-examples','分别打开三份资料说明，比较微生物在其中的作用。',[0,4,1]],
      ['food-waste-decomposition-record|r835.083','沿编号对照同一片枯叶的变化。哪条记录能从图上直接看到？'],
      ['food-fermentation-microbes','阅读面包与酸奶的附注，把食品与资料注明的微生物对应起来。',[1,3,1]]]);
  add('food-proof','如果没有对照，这张记录能用吗？',
    [C('观察单',['纸痕','示色记录']),C('对照',['齐全','缺空白','缺已知样本']),C('状态',['初始','后续'],1)],
    ([k,c,z])=>{
      const names=['空白','已知样本','待判样本'];
      return [card(7,6,346,149)+r(3,i=>{
        const x=65+i*115,miss=c===i+1&&i<2,color=k?(z&&i!==0?'#524882':i===0?peach:sand):i!==0?'#d9c8a5':z?ivory:ice;
        return at(x,73,b(-48,-54,96,110,ivory,5,gray)+t(0,-32,names[i],ink,13)+(miss?t(0,19,'缺记录',coral):d(0,8,24,color,gray,1))+
          t(0,47,miss?'—':k?['空白色','含淀粉','材料甲'][i]:['清水','油样','材料乙'][i],ink,12));
      })+note(!z?'初始颜色也要记录':c?'对照不完整':'对照齐全　比较变化方向'),
        '给定一组课堂观察单，切换到后续记录再比较。'+(k?'样本原本有底色。':'水痕在干燥后不再明显。'),
        '空白和已知样本给出比较基准。待判样本的变化与已知记录接近，支持相应解释，仍须留意初始颜色与其他可能影响。'];
    },[['use-a-dried-paper-comparison-to-distinguish-oil-and-water-marks','先比较刚留下的痕迹，再翻到纸干以后的照片。哪张和油样相似？',[0,0,0]],
      ['food-nutrient-indicator-test-evidence|r835.105','遮住空白记录，再把它补回。看初始与后续的颜色变化。',[1,1,1]]]);
  add('biomimic','像果实的小钩，就一定更牢吗？',
    [C('设计',['平面','短钩','长钩']),C('接触面',['光滑','有环']),R('载荷',1,8,4,'格')],
    ([k,m,z])=>{
      const limit=m?[1,4,6][k]:1,hold=z<=limit;
      return [card(6,5,115,152)+oval(64,78,25,27,sand,bark)+r(10,i=>at(64,78,p('M0-22V-41q0-10 11-3','none',bark,2),1,i*36))+
        t(64,143,'果实原型')+card(129,5,224,152)+b(147,19,184,20,teal)+
        r(5,i=>at(165+36*i,39,(k?p('M0 0v'+(11+k*10)+'q0 15 13 4','none',ink,3):'')+
          (m?oval(7,34+(hold?0:25),12,17,'none',orange,3):'')))+
        b(147,85+(hold?0:25),184,9,bark)+arrow(238,hold?97:120,238,hold?133:142,coral)+note((hold?'挂住':'脱开')+'　样件记录上限 '+limit+' 格'),
        '切换接触面，看弯钩和环是否有机会相互勾住。承载值来自虚构试验表。',
        '自然原型提供形状上的启发。验证性能需要在相同接触面和载荷下比较。不能单凭外形相似断言效果。'];
    },[['compare-invention-inspiration-with-test','保存一份对照。只改钩长，再换到光滑表面，比较效果。']]);
  add('showcase','用同一张评分表改进展演',
    [C('分工',['缺协调','缺主持','已齐全']),C('改进',['原样','调音准','改外形']),C('评价重点',['音准','外观','配合'])],
    ([team,k,j])=>{
      const scores=[k===1?5:2,k===2?5:3,team===2?5:2];
      return [card(6,6,347,150)+r(3,i=>tap(2,i,at(65+i*115,44,person(0,17,team===i&&i!==2?gray:teal,.97)+
        t(0,37,['协调','主持','演奏'][i],ink,13)+b(-49,47,98,51,j===i?ivory:sky,6)+t(0,66,['音准','外观','配合'][i],ink,13)+
        r(5,m=>d(-33+m*16,84,6,m<scores[i]?teal:paper,ink,.8)))))+
        note('同伴评价　所选项目 '+scores[j]+' / 5'),
        '节目单含开场、乐器展示和同伴评议。浅色人物代表分工缺位。这组评分为示例。',
        '先补齐角色，再按评价指标选改法。用同一指标对照前后结果，外观提高不能代替音准改善。'];
    },[['instrument-showcase-and-evaluation','补齐展演分工，再根据同伴评价选一个改进点。保存对照，比较哪项分数变了。']]);
  add('school-health','校园卫生海报，行动和理由能配上吗？',
    [C('图中环节',['来源','途径','可能受影响的人'],1),C('海报',['注意手卫生','咳嗽时遮挡','改善通风']),C('重点',['手部接触','飞沫','室内空气'])],
    ([k,j,v])=>{
      const names=['来源','途径','人群'];
      return [card(6,6,348,151)+person(49,88,orange,1.4)+r(2,i=>person(288+i*31,88,teal,1.27))+
        b(97,21,155,61,sky,6)+[at(177,47,b(-24,-9,48,31,paper,9,blue)+r(4,i=>b(-21+i*11,-20,9,21,paper,4,blue))+d(0,10,4,ice)),
          at(177,48,b(-31,-18,62,38,paper,3,teal)+l(-29,-14,0,8,teal)+l(0,8,29,-14,teal)),
          b(158,24,43,54,paper,3,blue)+r(3,i=>arrow(114,35+i*15,228,35+i*15,teal))][j]+
        r(3,i=>tap(0,i,chip(63+118*i,123,93,names[i],k===i)))+note(k!==1?'再想想措施直接作用的环节':v===j?'重点相配 · 还要结合具体情境':'这张海报的直接重点不同'),
        '海报重点是'+['手部卫生','咳嗽礼仪','空气流通'][j]+'。三个环节是读图用的概括。',
        '手卫生、遮挡咳嗽和改善通风都是校园常见的预防措施，可结合使用。单张海报不能保证消除所有风险，也不能用来判断某个同学是否患病。'];
    },[['infectious-disease-three-links','点三个环节，找出手卫生主要影响的环节。',[0,0,0]],
      ['hygiene-classroom-paper-scenario','给咳嗽礼仪图选择重点。再看手卫生海报，重点有没有变？',[1,1,0]],
      ['junior-transmission-prevention-match','把海报和要改善的条件对应起来，区分措施的直接作用与实际效果。',[1,2,1]]]);
  add('label-check','两件物品，先看哪一栏？',
    [C('物品',['家用品','药品标签']),C('放大',['外观','标签','存放']),C('记录',['清楚','模糊'])],
    ([k,z,h])=>{
      const text=k?['相似包装','成分和适用对象','妥善保管']:['外形相近','用途和警示','分开存放'];
      return [card(6,6,181,150)+r(2,i=>at(58+i*76,87,b(-27,-39,54,91,sky,11,blue,1.6)+b(-18,-57,36,19,teal,4)+
        tap(1,1,b(-24,-19,48,49,ivory,4,ochre)+t(0,0,h?'？':i?'乙':'甲',ink,16)+r(3,n=>l(-12,8+n*5,12,8+n*5,gray,2)))))+
        card(195,6,158,150)+t(274,34,text[z],ink,15)+
        r(2,i=>t(275,84+i*29,h&&z===1?'资料不清':(z===0?['甲 · 蓝盖','乙 · 蓝盖']:z===1?k?['甲 · 成分 X','乙 · 成分 X']:['甲 · 清洁用','乙 · 其他用途']:['甲 · 专用柜','乙 · 待核对'])[i],jade,14))+
        note(k?'虚构标签 · 同成分线索需要核对':'外观相似不能证明可以入口'),
        '这两张虚构记录只用于识读。'+(k?'同一成分可能出现在不同包装上。':'查看标签，核对用途和存放位置。'),
        k?'用药要核对说明书、成分、适用对象等信息，有疑问向医生或药师确认。图上没有可用于自行选药的资料。':'不尝不明物品，保持原包装并与食品分开，发现误食风险及时告诉成年人。疑似中毒时立即寻求急救帮助。'];
    },[['household-hazards-identify-prevent-and-report','把标签遮模糊，仅看瓶盖能否辨认？再核对存放位置。'],
      ['junior-medicine-label-check','两种名称能代表不同成分吗？查看成分记录，找出还需要核对的信息。',[1,1,0]]]);
  add('help-call','把求助地点说清楚',
    [C('位置',['公园','东门','东门内的服务台']),C('情况',['漏报','一人倒地']),C('回电',['未留','已留'])],
    ([k,j,a])=>{
      const ready=k===2&&j&&a;
      return [b(6,5,348,151,mint)+r(7,i=>tree(32+i*42,i%2?45:148,.7))+
        b(13,59,331,27,ivory,4)+b(291,41,13,63,bark,4)+t(323,39,'东门',ink,13)+
        b(181,88,78,44,sky,5,blue)+t(220,115,'服务台')+d(222,76,6,red,ink)+
        tap(0,0,chip(66,30,87,'公园',k===0))+tap(0,1,chip(303,125,77,'东门',k===1))+
        tap(0,2,b(167,53,107,86,'none',6,k===2?coral:'transparent',3))+
        (k===0?b(11,9,338,143,'none',7,coral,3):k===1?d(300,74,31,'none',coral,3):arrow(295,74,236,74))+
        note(ready?'位置、情况、回电信息均已记录':'检查位置、情况与回电信息'),
        '模拟口述，不会发起通话。'+(k===2?'地点已经指向具体地标。':'还可以把地点说得更具体。'),
        '在中国大陆遇到需要医疗急救的情况，确保自身安全并立即拨打 120，说明详细地址、主要情况和联系方式，听从调度指导。无需等信息齐全才呼救。'];
    },[['junior-safe-emergency-hand-off','练习向调度员说明地图上的红点在哪里，核对还有哪些信息要说明。']]);
  add('record-clock','把两组记录对齐到同一个起点',
    [R('乙晚开始',0,4,3,'分钟'),R('甲经过',1,6,5,'分钟'),C('对齐方式',['同一钟面','相同用时'])],
    ([delay,z,sync])=>{
      const elapsed=sync?z:z-delay,values=[z,elapsed],delta=[6,4];
      const time=i=>'9:'+String(i).padStart(2,'0');
      return [card(6,6,348,150)+r(2,i=>{
        const x=52+delay*i*26,y=41+69*i,span=Math.max(0,values[i]),end=52+26*(z+i*(sync?delay:0));
        return t(29,y+5,i?'乙':'甲')+l(52,y,312,y,gray,3)+l(x,y,x+span*26,y,i?blue:jade,6)+
          r(11,j=>l(52+j*26,y-5,52+j*26,y+5,ink,1))+d(x,y,5,gold,ink)+d(end,y,6,orange,ink)+
          t(x,y-14,time(i*delay),ink,12)+t(180,y+25,values[i]<0?'尚未开始':time(z+i*(sync?delay:0))+'　已过 '+span+' 分　集水 '+span*delta[i]+' mL',ink,13);
      })+note(elapsed===z?'用时相同 · 可以比较':'用时不同 · 先把记录对齐'),
        '黄色起点，红色读数时刻。假设两组每分钟分别流出 6 mL 和 4 mL，供读图练习。',
        '同时看表不一定经过相同时间。乙晚开始 '+delay+' 分钟，比较相同用时的记录时，乙也要晚读 '+delay+' 分钟。'];
    },[['r853.004','把两组都调到经过 5 分钟，再看红点的钟面时刻为什么不同。']]);
  add('internode','只量同一对节之间的距离',
    [R('原有节间伸长',0,8,5,'毫米'),C('顶端',['维持原样','再长一节'],1),C('标记',['原来的两节','整段新梢'])],
    ([z,k,m])=>{
      const art=r(2,i=>{
        const x=74+175*i,h=4+i*z,top=128-h*6-(i*k?26:0);
        return card(x-68,6,170,150)+t(x+13,25,i?'后来':'起初')+l(x,140,x,top-10,jade,5)+
          [128,128-h*6,...(i*k?[top]:[])].map((y,n)=>leaf(x,y,.68,n%2?14:-79,n===2?lime:teal)+d(x,y,5,n===2?mint:gold,ink)).join('')+
          l(x+38,128,x+38,m?top:128-h*6,coral,2)+l(x+33,128,x+43,128,coral,2)+l(x+33,m?top:128-h*6,x+43,m?top:128-h*6,coral,2)+
          t(x+35,148,m&&k&&i?'含新节':h+' mm',ink,13);
      });
      return [art+note('原来两节之间增加 '+z+' mm'+(k?'　另有新节':'')),
        '黄点标出原来的两个节。看红线是否仍然指向同一对黄点。',
        '只长出新节也能让整段新梢变长。原来两个节之间的距离从 4 mm 变为 '+(4+z)+' mm，增加 '+z+' mm。'];
    },[['r853.007','先把节间伸长设为零，切换顶端。新梢变长是否说明原来的节间伸长？']]);
  add('exposure-area','把分段读数换成相同宽度的小格',
    [R('前段读数',1,10,8,'格'),R('后段读数',1,10,4,'格'),R('前段时长',1,3,1,'小时'),R('后段时长',1,3,2,'小时')],
    ([a,b1,z,w])=>{
      const v=a*z+b1*w;
      return [card(6,6,348,150)+r(6,j=>r(10,i=>b(31+j*34,124-i*11,30,9,j>=z+w||i>=(j<z?a:b1)?'#e4f1ef':j<z?jade:blue,2))+
        t(46+j*34,148,j+1,ink,12))+t(294,46,a+' × '+z,jade,15)+t(294,76,b1+' × '+w,blue,15)+
        t(294,119,v,ink,26)+note('共 '+(z+w)+' 小时　累计 '+v+' 格时　最高 '+Math.max(a,b1)+' 格'),
        '每列表示一小时。比较不同方案的总色块数和最高一列。','累计指标为各段读数与对应时长之积的和。累计值相同的记录仍可能有不同峰值，课堂图不能直接换算成健康风险。'];
    },[['r853.008','两段读数不同，比较每段占了多少小格。试着让两段面积相等。']]);
  return book;
})();
