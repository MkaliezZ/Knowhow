// Comparative history studio. All material is local. Illustrations
// are original diagrams. Classroom simulations are identified separately.
const history875Labs=(()=>{
  const {labs,lab,range:R,choose:C,ink,jade,teal,mint,blue,sky,ochre,gold,orange,ivory,paper,
    rect,dot,line,path,txt,place,repeat,tap,drag,grip,tree,person,label}=projectLabKit('history875');
  const ocean='#184552',sea='#8ca5b1',wash='#eeeafa',forest='#186753',leaf='#81b69c',lime='#d7e8a3',clay='#ba663e',earth='#80442a',
    plum='#814b62',rose='#a73553',peach='#ffe2cc',night='#123448',sand='#fed68a',fog='#e9e4da',slate='#527281',snow='#faf8f2';
  const PI=Math.PI,sin=a=>Math.sin(a*PI/180),cos=a=>Math.cos(a*PI/180),fmt=(v,d=2)=>+v.toFixed(d);
  const oval=(x,y,a,b,c,s='none',w=1)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="'+c+'" stroke="'+s+'" stroke-width="'+w+'"/>';
  const fade=(opacity,a)=>'<g opacity="'+opacity+'">'+a+'</g>';
  const words=(x,y,t,w=320,c=ink,size=15)=>txt(x,y,t,c,Math.min(size,w/String(t).length));
  const tag=(x,y,t,w=98,bg=paper,c=ink)=>rect(x-w/2,y-14,w,28,bg,8)+words(x,y+5,t,w-9,c);
  const arrow=(x,y,u,v,c=ocean,w=2)=>line(x,y,u,v,c,w)+place(u,v,path('M1 0L-9 -5V5Z',c),1,Math.atan2(v-y,u-x)*180/PI);
  const track=(i,n,max,x=29,y=178,w=302)=>line(x,y,x+w,y,fog,6)+line(x,y,x+w*n/max,y,ocean,6)+grip(x+w*n/max,y,i,w/max);
  const split=(a,b)=>rect(0,0,360,200,fog,0)+rect(5,5,172,190,snow,11)+rect(183,5,172,190,snow,11)+tag(91,24,a,160,wash,ocean)+tag(269,24,b,160,mint,forest);
  const board=(c=snow)=>rect(0,0,360,200,c,0);
  const choose=(labels,k,i,y=178)=>repeat(labels.length,j=>{const w=343/labels.length;return tap(i,j,tag(8.5+(j+.5)*w,y,labels[j],w-6,k===j?ocean:paper,k===j?paper:ink))});
  const pin=(x,y,c=rose)=>dot(x,y,9,paper)+dot(x,y,6,c);
  const frame=(x,y,w,h,dx,dy,c='#b8d8dd')=>repeat(dx+1,i=>line(x+i*w/dx,y,x+i*w/dx,y+h,c,1))+repeat(dy+1,i=>line(x,y+i*h/dy,x+w,y+i*h/dy,c,1));
  const house=(x,y,s=1,c=clay)=>place(x,y,rect(-13,-17,26,18,ivory,1,slate,1)+path('M-17 -17L0 -31L17 -17Z',c)+rect(-5,-11,9,12,ocean,1),s);
  const abs=Math.abs,clamp=(x,min,max)=>Math.max(min,Math.min(max,x)),sum=a=>a.reduce((s,v)=>s+v,0);
  const navy='#153252',ice='#edfafd',water='#a9dcea',deep='#1d6b86',grass='#dfebc7',rock='#967357',amber='#e9ad61',red='#b43a34';
  const bar=(x,y,w,a,b,c=teal,d=fog,h=16)=>rect(x,y,w,h,d,4)+rect(x,y,w*clamp(a/b,0,1),h,c,4);
  const node=(name,text='',style='')=>{const n=document.createElement(name);n.textContent=text;n.className=style;return n};
  const steps=(n,v,i,lo=1,y=181)=>track(i,v-lo,n-1,35,y,290);
  const brass='#d5a35b',bronze='#9f753b',pine='#153d42',patina='#689b8e',deepGold='#78532a',tea='#ebd5ad',indigo='#3b5085';
  const linen=()=>board('#f7efdf')+repeat(18,i=>line(3,5+11*i,356,6+11*i,'#aa744310',.8));
  const beam=(x,y,w)=>rect(x,y,w,6,earth,2,deepGold,.6)+line(x+2,y+1,x+w-3,y+1,brass,1.4)+repeat(2,j=>rect(x+j*(w-5),y-1,5,8,brass,1));
  const scroll=(x,y,w,h,tone=ivory)=>rect(x,y,w,h,tone,2,tea,1.5)+repeat(2,i=>beam(x-5,y+i*h-4,w+10));
  const column=(x,y,x1,y1,c=clay)=>line(x,y,x1,y1,c,4)+line(x-1,y+1,x1-1,y1-1,brass,.85);
  const ruled=(x,y,w,h,n,c=tea)=>repeat(n,i=>line(x,y+i*h/n,x+w-(i%2?6:0),y+i*h/n,c,2.4));
  const chron=(year,extra='')=>tag(180,20,year+(extra?' · '+extra:''),315,ocean,paper);
  const station=(x,y,active,accent=teal)=>dot(x,y,active?10:7,paper,accent,2.3)+(active?dot(x,y,5,accent):'');
  const zoomArchive=(root,controls,source)=>{
    const box=root.querySelector('.history875'),stage=box.querySelector('.project-stage'),caption=box.querySelector('.project-legends'),check=box.querySelector('.project-check');
    const rows=[...box.querySelectorAll('.project-row')];
    const read=()=>rows.map(row=>row.querySelector('input')?.valueAsNumber??[...row.querySelectorAll('button')].findIndex(b=>b.getAttribute('aria-pressed')==='true'));
    const details=node('details','','h875-archive'),summary=node('summary','放大图像和对照记录');
    const button=(t,fn)=>{
      const b=node('button',t);b.type='button';b.onclick=fn;return b;
    };
    const still=node('div','','h875-still'),memo=node('p'),note=node('p'),bar=node('div','','h875-tools'),status=node('span');
    let held=null,zoom=1,px=.5,py=.5,shown=false,start=null;
    function crop(){
      const svg=still.firstElementChild;if(!svg)return;
      const w=360/zoom,h=200/zoom;
      px=clamp(px,.5/zoom,1-.5/zoom);py=clamp(py,.5/zoom,1-.5/zoom);
      svg.setAttribute('viewBox',[px*360-w/2,py*200-h/2,w,h].join(' '));
      status.textContent='放大 '+zoom+' 倍';still.classList.toggle('h875-panning',zoom>1);
    }
    const save=button('保留这一幅',()=>{
      held=read();shown=check.getAttribute('aria-expanded')==='true';
      const copy=stage.firstElementChild.cloneNode(true);
      copy.setAttribute('aria-hidden','true');
      for(const item of copy.querySelectorAll('[data-control],[data-tap]')){item.removeAttribute('data-control');item.removeAttribute('data-tap')}
      still.replaceChildren(copy);bar.hidden=back.hidden=false;zoom=1;px=py=.5;crop();
      memo.textContent=controls.map((c,i)=>c.name+' · '+(c.labels?c.labels[held[i]]:held[i]+c.unit)).join('，');
      note.textContent=caption.textContent;summary.textContent='已保留一幅，改变上图进行对照';save.textContent='更新留图';
    });
    const back=button('恢复这一组',()=>{
      if(!held)return;
      rows.forEach((row,i)=>{
        const input=row.querySelector('input');
        if(input){input.value=held[i];input.dispatchEvent(new Event('input'))}
        else row.querySelectorAll('button')[held[i]].click();
      });
      if(shown!==(check.getAttribute('aria-expanded')==='true'))check.click();
    });
    back.hidden=bar.hidden=true;status.setAttribute('aria-live','polite');
    const pan=(x,y)=>{px+=x/zoom;py+=y/zoom;crop()};
    bar.append(button('放大',()=>{zoom=Math.min(4,zoom+1);crop()}),button('缩小',()=>{zoom=Math.max(1,zoom-1);crop()}),status);
    [['左',-.32,0],['右',.32,0],['上',0,-.32],['下',0,.32]].forEach(([dir,x,y])=>{
      bar.append(button('向'+dir+'看',()=>pan(x,y)));
    });
    still.onpointerdown=e=>{
      if(zoom===1||e.button!==0||start)return;
      still.setPointerCapture(e.pointerId);start=[e.clientX,e.clientY,px,py,e.pointerId];
    };
    still.onpointermove=e=>{
      if(!start||e.pointerId!==start[4])return;
      const r=still.getBoundingClientRect();
      px=start[2]-(e.clientX-start[0])/r.width/zoom;
      py=start[3]-(e.clientY-start[1])/r.height/zoom;crop();
    };
    still.onlostpointercapture=still.onpointercancel=still.onpointerup=()=>{start=null};
    details.append(summary,save,back,memo,still,bar,note);
    box.append(node('small','依据 · '+source,'h875-origin'),details);
  };
  const register=(table,models)=>{
    for(const [id,title,note,source,kind] of table){
      const [prompt,controls,draw,check='核对证据']=models[kind]();
      if(labs[id])throw Error('Duplicate R875 model '+id);
      lab(id,title,'hist875-'+kind,prompt,controls,check,(values,shown)=>{
        const [art,summary,explain='']=draw(values,shown);
        return [art,summary,explain+note];
      });
      const run=labs[id].run;
      labs[id].run=(root,result,id)=>{run(root,result,id);zoomArchive(root,controls,source)};
    }
  };
  const young=(x,y,s=1,c=teal,a=0)=>place(x,y,
    line(-6,-5,-8,8,navy,5)+line(6,-5,9,8,navy,5)+
    line(-8,-21,-17,-8,clay,5)+line(8,-21,17,-12-a,clay,5)+
    rect(-11,-25,22,23,c,6)+dot(0,-34,13,'#fbca99',earth,1.1)+
    path('M-13 -32Q-16 -48 0 -48Q14 -48 14 -34L8 -40L1 -35L-5 -39Z',night)+
    dot(-5,-33,1.4,night)+dot(5,-33,1.4,night)+path('M-3 -29q3 3 6 0','none',earth,1.4),s);
  const pageIcon=(x,y,t,c=paper)=>place(x,y,
    path('M-46 -33H23L46 -12V35H-46Z',c,slate,1.4)+path('M23 -33V-12H46Z',water,slate)+
    line(-34,-17,10,-17,sea,2)+line(-34,-8,1,-8,sea,2)+words(0,17,t,86));
  const books=(x,y,n,s=1)=>place(x,y,rect(-34,1,68,5,earth,1)+
    repeat(n,j=>rect(-29+j*10,j%2?-18:-23,9,j%2?19:24,[teal,plum,clay][j%3],1,ink,.7)),s);

  const grainSack=(x,y,c)=>place(x,y,
    path('M-5 -9Q0 -6 5 -9L3 -5Q11 6 5 9H-5Q-11 5 -3 -5Z',c,deepGold,.9)+line(-4,-5,4,-5,earth,1.45)+
    path('M-4 0Q-7 5 -3 6','none',ivory,1.3));
  const gate=(x,y,s=1,tone=clay)=>place(x,y,
    path('M-29 21L-25 -3H25L29 21Z',slate,pine)+repeat(3,j=>rect(-25+17*j,1,15,3,'#738e8d',0))+
    path('M-7 21V12A7 7 0 0 1 7 12V21Z',pine)+rect(-20,-21,40,20,deepGold,1)+
    repeat(4,j=>rect(-16+9*j,-14,5,10,tea,0))+
    path('M-33 -17Q-22 -15 -14 -29H14Q22 -15 33 -17L24 -12H-24Z',tone,deepGold)+
    line(-16,-30,16,-30,deepGold,2.5)+line(0,-30,0,-35,deepGold,2),s);
  const barge=(x,y,s=1,tone=deepGold)=>place(x,y,
    path('M-27 -3H27L18 7H-16Z',tone,pine,1)+line(-10,-3,-10,-27,pine,1.7)+
    path('M-8 -25Q12 -15 11 -6H-8Z',ivory,bronze,1.3)+line(-22,10,22,10,blue,1.4),s);
  const tower=(x,y,s=1,tone=slate)=>place(x,y,
    path('M-14 11L-11 -12H11L14 11Z',tone,pine)+rect(-14,-16,28,7,tone,0,pine)+
    repeat(4,j=>rect(-14+j*8,-20,5,5,tone,0,pine))+rect(-4,0,8,11,pine,1)+rect(-3,-8,6,4,sand,1),s);
  const seal=(x,y,t,c=rose)=>place(x,y,rect(-22,-13,44,26,ivory,2,c,1.7)+words(0,5,t,40,c,13),1,-7);
  const hall=(x,y,s=1)=>place(x,y,
    rect(-38,-13,76,39,paper,1,slate)+repeat(5,j=>rect(-33+14*j,-13,9,35,tea,1,bronze,.65))+
    rect(-43,19,86,7,slate,1)+path('M-46 -14L0 -35L46 -14Z',slate,pine)+line(-30,-17,30,-17,ivory,2)+
    rect(-7,-6,14,25,ocean,1),s);
  const mill=(x,y,s=1)=>place(x,y,
    rect(-29,-19,11,44,clay,2,earth)+rect(-15,-10,10,34,slate,1)+
    path('M-33 25V3L-10 -6V1L10 -8V1L31 -8V25Z',brass,deepGold)+
    repeat(4,i=>rect(-27+15*i,7,11,11,[ivory,deep][i%2],1)),s);

  const work=(title,q='',bg=ice)=>board(bg)+tag(180,20,title+(q?' · '+q:''),328,ocean,paper);
  const steel='#829cab',silver='#b7cdd3';
  const panel=(x,y,w,h,c=paper,s='#abc4ce')=>rect(x+1.4,y+2.1,w,h,'#14324a19',6)+rect(x,y,w,h,c,6,s,.9);
  const stripe=(x,y,n,m,w,tone=teal,h=14)=>repeat(m,j=>rect(x+j*w/m,y,w/m-2,h,j<n?tone:fog,2));
  const slider=(i,n,min,max,x=29,y=180,w=302)=>track(i,n-min,max-min,x,y,w);
  const pottery=(x,y,s=1,c=clay)=>place(x,y,path('M-21 -39H21Q16 -27 22 -20Q49 -6 37 20L21 39H-21L-37 20Q-49 -6 -22 -20Q-16 -27 -21 -39Z',c,earth,1.5)+
    oval(0,-39,21,5,earth,bronze,2)+oval(-19,6,8,21,'#ffffff33')+repeat(5,i=>path('M'+(-35+i*14)+' -5l7 14 7 -14','none',ivory,2))+line(-34,14,34,14,ivory,2),s);
  const oldCoin=(x,y,s=1,c=brass)=>place(x,y,dot(0,0,44,c,deepGold,3)+dot(0,0,37,'none',bronze,1.8)+
    rect(-12,-12,24,24,ivory,1,bronze,3)+repeat(4,i=>place(0,0,line(0,19,0,31,earth,3)+line(-7,24,8,24,earth,2),1,i*90)),s);


  const course=(name,state='',bg='#f7efdf')=>work(name,state,bg);
  const lane=(x,y,w,t,active)=>tag(x,y,t,w,active?ocean:paper,active?paper:ink);
  const twoTracks=(i,n,lo,hi,j,k,mx,my)=>track(i,n-lo,hi-lo,25,181,126)+track(j,k-mx,my-mx,209,181,126);
  const cargoValue=()=>['教材分别用“五六十个”和“一百四十多个”概括宋元贸易伙伴。用一份小得多的模拟账检验推理。前期四个伙伴各成交三格，后期改变伙伴数和每家的货值。',[R('后期伙伴',3,8,6,'个'),R('每家货值',1,5,2,'格'),C('账目',['只有名单','另附货值'],1)],([n,k,h])=>{
    const v=n*k;
    return [course('海贸小账 · 模拟',h?'附成交额':'只有名单',ice)+
      repeat(2,i=>tap(2,1-h,panel(10+174*i,43,165,114)+
        repeat(i?n:4,j=>{
          const x=21+174*i+19*j;
          return (h?repeat(i?k:3,m=>rect(x,101-9*m,16,8,brass,1,bronze,.7)):'')+barge(x+7,119,.33);
        })+words(92+174*i,58,(i?'后期 ':'前期 ')+(i?n:4)+' 个',142)+
        words(92+174*i,146,h?(i?v:12)+' 格':'金额待查',135)))+
      twoTracks(0,n,3,8,1,k,1,5),
      '后期 '+n+' 个伙伴，每家设 '+k+' 格。'+(h?'前期 12 格，后期 '+v+' 格，货值'+(v===12?'不变。':v>12?'增加。':'减少。'):'名单只能比较范围。')+'不能把伙伴数量的变化比例直接当成货值变化比例。'];
  },'核对两个指标'];
  const lunarClock=()=>['比较两种校正。课堂模型把十二个月合计近似为 354 天，季节周期近似为 365 天，查看补一个 30 天月份前后的累计差。右侧拨动独立的六十进位盘。示例不复原古代具体历表。',[R('经过周期',1,5,3,'轮'),C('累计补月',['未补','补一个月']),R('数量示范',50,70,59,'小单位')],([n,k,v])=>{
    const d=11*n-30*k,a=v*6;
    return [course('季节参照与进位','两个独立尺度')+
      tap(1,1-k,dot(87,96,48,ivory,bronze,2)+repeat(12,j=>dot(87+41*sin(30*j),96-41*cos(30*j),3,teal))+
        line(87,96,87,54,rose,3)+line(87,96,87+40*sin(360*d/365),96-40*cos(360*d/365),slate,3)+
        tag(87,139,abs(d)+' 天差',104,k?mint:paper))+
      dot(266,96,48,paper,slate,2)+repeat(60,j=>line(266+45*sin(6*j),96-45*cos(6*j),266+(j%5?42:38)*sin(6*j),96-(j%5?42:38)*cos(6*j),teal,1.2))+
      arrow(266,96,266+37*sin(a),96-37*cos(a),clay,3)+tag(266,139,Math.floor(v/60)+' 大 '+v%60+' 小',121,mint)+
      twoTracks(0,n,1,5,2,v,50,70),
      n+' 轮'+(k?'补一次月':'未补月')+'，模型历月总天数比季节参照'+(d>0?'少 ':'多 ')+abs(d)+' 天。'+v+' 个小单位换成 '+Math.floor(v/60)+' 大、余 '+v%60+' 小。数量进位没有改变季节差。'];
  },'区分历法与计数'];
  const households=()=>['教材中关中按人口记，汾河流域另有户数资料。用两份虚构地方清册试算。乙地登记 16 人，拖动甲地户数，比较补齐户内名册前后，可以怎样描述两地人数。',[R('甲地户数',2,6,4,'户'),R('每户人数',2,5,4,'人'),C('凭证',['只有户册','另附齐全名册'])],([n,k,h])=>[
    course('迁入清册 · 练习',h?'每户人数相同':'未列人数')+
    repeat(n,i=>tap(2,1-h,house(44+i*54,84,.89)+
      (h?repeat(k,j=>dot(26+54*i+9*j,101,3.8,teal)):tag(44+i*54,103,'？',35,fog))))+
    tag(87,141,h?'甲 '+n*k+' 人':'甲 '+n+' 户',145,mint)+
    tag(271,141,'乙 16 人',146,paper)+twoTracks(0,n,2,6,1,k,2,5),
    '甲凭证写 '+n+' 户，每户设 '+k+' 人。'+(h?'补齐示例名册后共 '+n*k+' 人，'+(n*k===16?'与乙相同。':'和乙相差 '+abs(n*k-16)+' 人。'):'未附名册，不能把设定当成甲地真实人口。')+'不能拿两个地区不同单位的数字直接相减。'
  ],'对齐登记单位'];
  const assembly=()=>['模拟一场有 18 人的交流活动。改变来源国数，再把代表团人数从尽量均分改为集中在一个团。观察哪些总数没有改变，哪些信息不能由两个总数唯一还原。',[R('来源国',2,6,4,'国'),C('分配',['尽量均分','集中到第一团']),R('检视团号',1,6,2,'团')],([n,k,h])=>{
    const size=i=>i>=n?0:k?i?1:19-n:Math.floor(18/n)+(i<18%n?1:0);
    return [course('交流活动 · 共 18 人',n+' 国')+
      repeat(6,i=>tap(2,i+1,panel(11+i*57,43,52,112,i===h-1?sand:i<n?paper:fog)+
        words(37+57*i,62,i<n?'团 '+(i+1):'—',47)+
        repeat(size(i),j=>dot(22+57*i+j%4*10,75+11*Math.floor(j/4),4,teal))+
        words(37+57*i,146,size(i)+' 人',46)))+
      twoTracks(0,n,2,6,2,h,1,6),
      '来源国 '+n+'，'+(k?'集中分配':'尽量均分')+'，总人数仍是 18。第 '+h+' 团'+(h<=n?'有 '+size(h-1)+' 人。':'不在本次名单内。')+'教材原记录中的两个总数也不能直接给出各国人数。'];
  },'比较分组与总数'];
  const population=()=>['工业化时期人口增长是一项记录。用基期都为 100 的假设指数表，把人口与生活资料的增速分开调整，再检验马尔萨斯所担心的情形。指数不代表英国实测数据。',[R('人口指数',100,220,180,'点',10),R('生活资料指数',100,220,150,'点',10),C('证据',['只有人口表','两表并列'],1)],([a,b,h])=>[
    course('人口与生活资料','基期均为 100')+
    repeat(2,i=>{
      const y=65+i*58,v=i?b:a;
      return tap(2,1-h,words(50,y+6,i?'生活资料':'人口',81)+
        bar(102,y-10,183,!i||h?v:0,220,i?teal:clay,fog,22)+
        line(185.2,y-16,185.2,y+16,indigo,2)+words(320,y+6,i&&!h?'缺表':v,56));
    })+
    twoTracks(0,a,100,220,1,b,100,220),
    '设人口指数 '+a+'，生活资料 '+b+'。'+(h?'两表中人均生活资料相对基期为 '+fmt(100*b/a,1)+'%。':'只有人口表，无法比较。')+'解释贫困还需考察分配、价格等条件。'
  ],'检查解释的前提'];
  register([
    ["history.compare-song-yuan-trading-partner-counts-without-inferring-trade-value","用宋元贸易伙伴数区分交往范围与贸易金额","据记载，与中国有贸易往来的国家和地区从宋代的五六十个增至元代的一百四十多个。伙伴增多表明交往范围扩大，贸易总值还要看各笔成交金额。","统编版 · 七年级下册 · 印刷第 73 页",'cargoValue'],
    ["history.distinguish-seasonal-calendar-correction-from-sexagesimal-time-notation","区分闰月调整季节与六十进位记录时间的用途","按月相记月份和按太阳周期安排季节可能逐渐产生差距。闰月调整历月与季节的关系，六十进位则描述数量如何分组和进位。两河流域按月相计月并用闰月调节季节差异。古埃及民用历以一年365天计，比较时应区分年长、月序和数量进位。","统编版 · 九年级上册 · 印刷第 12 页",'lunarClock'],
    ["history.keep-households-and-people-distinct-in-migration-records","给内迁记录的户数和人数分别注明口径","第100页末段并列西晋关中人口和内迁各族所占比例，并以户数描述迁入汾河流域的另一人群。","统编版 · 七年级上册 · 印刷第 100 页",'households'],
    ["history.parade-country-participant","区分国际交流活动中的国家数与参加人数","第21课开篇的庆典材料给出参加者来自多少个国家和参加者共多少人。人数与国家数不在同一层级。","统编版 · 八年级下册 · 印刷第 124 页",'assembly'],
    ["history.separate-industrial-population-counts-from-malthus-causal-claims","分清工业化人口统计与《人口原理》中的解释","英国工业化时期人口增长，贫困和粮食供应引发讨论。马尔萨斯在《人口原理》中提出人口增长可能超过生活资料增长的观点。检验这种解释还需比较农业生产、收入分配和粮价变化。","统编版（2018年审定） · 九年级下册 · 印刷第 23 页",'population']
  ],{cargoValue,lunarClock,households,assembly,population});

  const loom=(x,y,s=1)=>place(x,y,line(-24,18,-14,-19,earth,4)+line(24,18,14,-19,earth,4)+
    repeat(10,j=>line(-12+j*2.7,-15,-19+j*4.2,8,j%2?teal:slate,1.6))+
    beam(-21,-20,42)+beam(-24,6,48)+line(-15,3,8,-7,clay,2),s);
  const spinning=()=>['盘点一组虚构作坊。每家有三张织机，工人数量另外登记。调节开册的作坊数和每家登记人数，再遮掉名册。能否用织机数替代织工人数？',[R('作坊',1,4,3,'家'),R('每家织工',2,6,4,'人'),C('所见资料',['设备簿','附工人册'],1)],([n,m,h])=>[
    course('织造档案','每坊三张机')+
    repeat(n,i=>tap(2,1-h,panel(11+85*i,49,81,101)+loom(51+85*i,76,.75)+words(51+85*i,113,'3 张',71)+
      (h?repeat(m,j=>dot(24+85*i+j*11,134,4.6,teal)):words(51+85*i,140,'人待查',72))))+
    twoTracks(0,n,1,4,1,m,2,6),
    '作坊 '+n+' 家，织机 '+3*n+' 张，每家设 '+m+' 人。'+(h?'另据名册，合计 '+n*m+' 人。':'设备簿只能统计机数。')+'比较另一地区时也要选同一单位。'
  ],'按三种单位入账'];
  const envoys=()=>['用郑和第六次返航的资料布置展板。拖动数量图例，左边按一个来源一个圆点，右边每格表示一百人。留意“余”字，再切换到另一航次关联的立碑记录。',[R('人数格数',1,14,10,'百人'),C('尾数',['恰好','另有余数'],1),C('时段',['第六次返航','后续立碑'])],([n,h,k])=>[
    course(k?'后续立碑':'返程使团','人数图例校读',ice)+
    barge(178,83,.98)+
    tap(2,1-k,k?scroll(26,58,92,68)+ruled(40,69,65,36,4):
      repeat(16,i=>dot(39+20*(i%4),61+18*Math.floor(i/4),6,teal)))+
    words(68,149,k?'碑文时点':'16 个来源',119)+
    repeat(14,i=>tap(0,i+1,rect(231+15*(i%7),62+24*Math.floor(i/7),12,20,i<n?clay:fog,2)))+
    tap(1,1-h,tag(278,143,100*n+(h?' 余人':' 人'),132,h?mint:paper))+steps(14,n,0),
    '拟画 '+n+' 格，'+(h?'注明有余数。':'未保留余数。')+(k?'立碑属另一时间线索，不能移作第六次回程人数。':n===12&&h?'与记录中的人数口径一致。':'对照原文“1200 余人”，检查整百格和尾数。')+'来源数量另外登记。'
  ],'核对图例与航次'];
  const beforeEra=()=>['把年代指针移到公元前 8 至 5 世纪之间。色块表示公元前 8 世纪，圆点记罗马共和国约建于公元前 509 年。切换“距今”标签，检查同一个数字能否放在同一刻度上。',[R('数字',401,800,509,'年'),C('纪年',['公元前','距今']),C('精度',['保留约字','当作确年'])],([n,k,h])=>{
    const x=a=>24+(800-a)*312/399;
    return [course('时间向右推进',k?'距今 · 参考点待核':'公元前轴')+
      rect(x(800),69,x(700)-24,59,mint,3)+
      repeat(4,i=>words(62+78*i,62,'前 '+(8-i)+' 世纪',74,slate,13))+
      arrow(24,101,344,101)+repeat(4,i=>line(x(800-100*i),85,x(800-100*i),117,slate,2))+
      pin(x(509),101,plum)+(k?'':drag(0,arrow(x(n),143,x(n),113,rose,3),-312/399))+
      tag(180,151,(h?'':'约')+(k?'距今 ':'公元前 ')+n+' 年',232,paper)+slider(0,n,401,800),
      (h?'省掉约字。':'保留估计性质。')+(k?'距今 '+n+' 年要先核对参考点，不能直接入公元前年表。':'公元前 '+n+' 年在公元前 '+Math.ceil(n/100)+' 世纪，'+(n===509?'与圆点数字相同。':n>509?'早于圆点年代。':'晚于圆点年代。'))];
  },'检查纪年口径'];
  const pyramid=(x,y,s=1)=>place(x,y,path('M-56 28L5 -42L63 28Z',sand,bronze)+path('M5 -42L20 28H63Z',bronze)+
    repeat(5,j=>line(-3-j*10,-31+j*12,7+j*2.6,-31+j*12,'#b3814f',1.1))+rect(0,19,10,9,earth,1),s);
  const egypt=()=>['在同一公元前时间轴上放置两份资料。胡夫金字塔约在公元前 2600 年修建，教材将“法老”这一自称放在公元前 16 世纪以后。滑动假想碑铭的年代，判断是否与要解释的时期对应。',[R('假想碑铭 · 公元前',1000,2800,1400,'年',100),C('署名',['未注明','注明当时统治者']),C('判断对象',['修建时期','假想碑铭时期'])],([t,h,k])=>{
    const x=y=>33+(2800-y)/1800*294;
    return [course(k?'核碑铭时期':'核修建时期',h?'身份可查':'身份不明')+
      pyramid(74,81,.89)+tag(82,130,'约前 2600',120,ivory)+
      tap(1,1-h,scroll(231,46,80,64)+ruled(241,55,60,42,5)+tag(270,130,'碑 · 前 '+t,135,paper))+
      arrow(24,171,347,171,slate)+pin(x(2600),171,plum)+grip(x(t),171,0,-294/1800),
      '模拟碑在公元前 '+t+' 年，'+(t===2600?'与修建年代接近。':'与修建年代约差 '+abs(t-2600)+' 年。')+(k?'讨论碑铭时期。':'讨论早期营建者。')+
        (!h?'先核自称者身份。':!k&&t!==2600?'不能据异时碑铭反推当时自称。':'年代与身份只是条件，还要核原文用语。')];
  },'查年代是否适用'];
  const concurrence=()=>['教材把多个文明排在一张时间轴上。拖动虚构地区乙的一段记录，对照甲的活动区间。统一按整年计，首尾年份都算在内。再查看是否存在两地交往的独立线索。',[R('乙起始年',601,660,629,'年'),R('乙持续',5,20,12,'年'),C('交往记录',['只有年代','另有两地往来文书'])],([n,t,h])=>{
    const end=n+t-1,c=Math.max(0,Math.min(649,end)-Math.max(n,620)+1),x=y=>22+4*(y-601);
    return [course('时间轴示例 · 共时 '+c+' 年',h?'附文书':'只有年表')+
      frame(22,58,320,78,8,2)+rect(x(620),62,120,26,teal,3)+
      drag(0,rect(x(n),105,t*4,25,plum,3),4)+
      (c?rect(x(Math.max(n,620)),61,c*4,70,'#ffc05577',2,bronze):'')+
      tap(2,1-h,words(180,154,'甲 620—649 年 · 乙 '+n+'—'+end+' 年',314))+
      twoTracks(0,n,601,660,1,t,5,20),
      '甲 620—649，乙 '+n+'—'+end+'，重叠 '+c+' 年。'+(h?'文书可另查交往时间、地点和内容。':'时间重叠或先后都不能独立证明传播。')];
  },'比较先后与联系'];
  register([
    ["history.separate-looms-workshops-and-workers-before-comparing-craft-scale","区分织机、作坊与工人三种规模单位","教材列出手工业中心，并用机户拥有织机数和个别行业从业人数说明不同方面的规模。","统编版 · 七年级下册 · 印刷第 117 页",'spinning'],
    ["history.zheng-return-envoys","给郑和第六次返航的使团数字标明口径","郑和下西洋也为沿途使团来华提供了交通条件。第六次远航返程时，来自16个国家和地区的1200余人随船来华。前一个数字表示来源范围，后一个表示人数。","统编版 · 七年级下册 · 印刷第92页",'envoys'],
    ["history.pep9-early-civilization-preserve-approximate-time-in-two-era-notations","在早期文明时间线上保留约数和区分两类纪年","约8200年和公元前约4800年采用不同参考点；准确录入要保留各自的时间口径。","统编版 · 九年级上册 · 印刷第 22 页",'beforeEra'],
    ["history.pep9-early-civilization-separate-pyramid-construction-date-from-later-ruler-title","给古埃及展签分别标明陵墓修建年代和称号的时代","后一时期的王碑可讨论该期称号。核早期自称需要同时段且身份来源明确的文本。","统编版 · 九年级上册 · 印刷第15页",'egypt'],
    ["history.pep9-early-civilization-keep-two-usefully-concurrent-regional-timelines","并列多个文明的时间线时，不用先后直接证明传播","两个时间范围重叠不等于有交流；来源、地点和往来文书可增加独立证据。","统编版 · 九年级上册 · 印刷第 52 页",'concurrence']
  ],{spinning,envoys,beforeEra,egypt,concurrence});

  const compassField=(title,state)=>course(title,state,'#eef3e2')+
    path('M8 124Q64 104 90 126T181 115T265 113T352 97','none','#d3dfbb',3)+
    path('M12 88Q83 118 144 74T242 76T349 44','none','#e0e7cd',4);
  const trackRoad=(x,y,u,v,j,n,c=teal)=>{
    const dx=u-x,dy=v-y;
    return line(x,y,u,v,sea,2,'6 5')+(j?arrow(x,y,x+dx*j/n,y+dy*j/n,c,3):'')+
       station(x+dx*j/n,y+dy*j/n,true,c);
  };
  const diplomacy=()=>['教材并列周边交往、中非合作论坛和二十国集团等。以下是虚构会议图，每个席位代表一方。增减席位，再逐层打开议程、共同文本和后续档案，哪些记录能支持“已经落实”？',[R('参与方',2,7,4,'方'),R('材料展开',1,3,2,'层'),C('后续记录',['只有计划','有一项执行记录'])],([n,t,h])=>[
    course('模拟会议 · '+(n===2?'双边':'多边'),t+' 层记录')+
    oval(100,100,55,31,brass,bronze,2)+
    repeat(n,j=>tap(0,Math.max(2,j+1),dot(100+74*sin(j*360/n),100-46*cos(j*360/n),12,ocean)+
      words(100+74*sin(j*360/n),105-46*cos(j*360/n),j+1,23,paper)))+
    repeat(3,i=>tap(1,i+1,lane(268,59+41*i,154,['会议议程','共同文本',h?'一项执行':'实施计划'][i],i<t)))+
    twoTracks(0,n,2,7,1,t,1,3),
    '本例有 '+n+' 方，后续档案设为'+(h?'执行记录':'计划')+'。'+['议程只表明拟讨论的问题。','共同文件说明列入的内容，尚不等于行动。',h?'一项执行记录只支持相应事项。':'计划不能算作执行结果。'][t-1]
  ],'核对合作证据'];
  const regions=()=>['沿汉代西域经营的相对时序展开图。移动年代窗，再切换“查机构”和“查人物往来”，观察什么时候出现与问题对应的记录。连线仅表示联系，不代表具体路线。',[R('读到节点',1,3,2,'处'),C('追索',['行政机构','人物往来']),C('看法',['仅当前','累计到此'],1)],([n,h,k])=>{
    const labels=['西汉 · 前 60 年','东汉 · 班超','东汉 · 后来'],sel=i=>(k?i<n:i===n-1)&&(i===1)===!!h;
    return [compassField('汉代西域经营',labels[n-1])+
      repeat(3,i=>tap(0,i+1,fade(i<n?1:.32,(i===1?
        trackRoad(217,81,145,81,3,3,clay)+young(181,98,.72):
        gate(67+i*113,83,.92,i?teal:clay))+
        lane(67+113*i,141,109,['西域都护府','班超','西域长史府'][i],sel(i)))))+
      steps(3,n,0),
      labels[n-1]+'，'+(k?'累计':'当前')+'查'+(h?'人物':'机构')+'，符合 '+[0,1,2].filter(sel).length+' 条。'+(h?'人物活动提供往来线索。':'机构记录要注明政权与时段。')];
  },'区分设官与人员往来'];
  const maritime=()=>['跟随早期殖民扩张的三条区域关系线，比较海港控制、矿业开采与殖民地统治。位置为大区示意，线条不表示航行顺序和疆界。打开社会影响层，检查仅列货物是否充分。',[R('追踪进度',0,4,3,'格'),C('路径',['葡萄牙 · 亚非','葡萄牙 · 巴西','西班牙 · 美洲']),C('记录层',['地点与经济','另查社会代价'])],([n,k,h])=>{
    const pts=[[314,111],[93,135],[48,91]],names=['亚非港口','巴西殖民地','美洲矿业'],[u,v]=pts[k];
    return [course('区域关系示意',h?'同时追问强制与剥夺':'先看经济活动',ice)+
      rect(9,40,342,117,water)+path('M10 48H90L61 81L75 108L120 123L85 155L50 116L15 88Z',tea)+
      path('M163 71L198 42L350 42V105L315 119L273 84L253 93L234 152L202 138L189 91L155 88Z',grass)+
      trackRoad(184,66,u,v,n,4,clay)+
      repeat(3,i=>tap(1,i,station(...pts[i],i===k)))+
      tap(2,1-h,tag(251,142,n===4?names[k]:'追踪 '+n+' / 4',150,ivory))+steps(5,n,0,0),
      '第 '+n+' 格，'+['葡萄牙控制亚非航线的一些港口。','葡萄牙在巴西也发展殖民地。','西班牙在美洲以矿业等获取财富。'][k]+
        (h?'还要查暴力征服、强制劳役和剥夺。':'地点与贸易记录不能穷尽殖民活动。')];
  },'对照不同殖民方式'];
  const oldPlaces=()=>['把两个古地图标注放进现代地名索引。两个古地名的今地说明相同，能否因此把古图标记叠为一点？移动两个图钉间距，并尝试合并索引。图为抽象定位练习。',[R('模拟间距',0,6,4,'格'),C('图层',['古图标注','增加今地索引'],1),C('索引处理',['保留两条','合为一条'])],([n,h,k])=>[
    compassField('古地名和今地',h?'今湖北襄阳':'古图')+
    frame(30,44,300,66,10,3)+repeat(2,i=>{
      const x=180+(i?1:-1)*n*15;
      return tap(1,1-h,line(85+i*190,125,x,74,i?clay:teal,2)+
        station(x,74,true,i?clay:teal)+lane(85+190*i,143,131,['樊城','襄阳'][i],!i||!k));
    })+steps(7,n,0,0),
    '图钉间距 '+n+' 格。'+(n?'古图标出两个地点。':'模拟重合会丢失原图中的位置区别。')+(h?'今地同属湖北襄阳。':'未加今地说明。')+(k?'合并会漏古地名条目。':'两条索引可分别追溯。')
  ],'分别查古名与今地'];
  const cultivation=()=>['三份假设考古简报各有不同证据。沿地层检查作物鉴定与长期遗存，再叠加独立的区域交往资料。分层顺序只用于本例，不能直接当作三个地区的真实发掘日期。',[C('区域索引',['西亚','中国','美洲']),R('已核地层',1,3,2,'层'),C('材料',['只查动植物','另有路径资料'])],([k,n,h])=>{
    const a=[[0,1,2],[1,2,2],[0,0,1]][k],v=a[n-1];
    return [course(['西亚','中国','美洲'][k]+' · 模拟简报',h?'附交往线索':'本地线索')+
      repeat(3,i=>tap(1,i+1,rect(12,43+(2-i)*40,175,37,[rock,tea,brass][i],3)+
        (i<n?repeat(2+2*a[i],j=>oval(24+j*28,60+(2-i)*40,6,10,ivory,bronze)):'')+
        tag(270,61+(2-i)*40,i<n?['野生种子','栽培鉴定','多期栽培遗存'][a[i]]:'待核',143,n===i+1?sand:paper)))+
      steps(3,n,1),
      ['西亚','中国','美洲'][k]+'索引第 '+n+' 层。'+['野生种子不足以证明农业。','栽培鉴定提供食物生产线索。','多期记录更能讨论延续。'][v]+(h?'还要核对路径、年代与材料来源。':'不能直接推定跨区传播。')];
  },'查栽培和交往证据'];
  const frontiers=()=>['按明代两次不同性质的对外交往，切换参与方关系图。移动记录节点，再点开被关注的关系。图线表示往来或援助关系，线条长短没有距离意义。',[R('阶段',1,3,2,'段'),C('史事',['隆庆和议','万历援朝']),C('图线',['主要联系','另看背景'],1)],([n,k,h])=>{
    const stages=k?['日本侵略朝鲜','明军援朝','参与抗击侵略']:['明廷与俺答汗','达成和议','边境互市发展'];
    return [course(k?'万历 · 援朝':'隆庆 · 和议',stages[n-1])+
      gate(57,94,.91)+gate(289,94,.91,teal)+
      trackRoad(94,96,252,96,n-1,2,k?blue:teal)+
      (h?(k?tag(302,54,'日本',72,peach)+arrow(335,57,313,89,clay,2):tag(175,59,'边境往来',113,mint)):'')+
      tag(57,140,'明廷',91,paper)+tag(287,140,k?'朝鲜':'俺答汗',117,paper)+steps(3,n,0),
      '第 '+n+' 段，'+stages[n-1]+'。'+(h?k?'图中分开侵略与援助的方向。':'联系边境往来和互市。':'先读双方之间的主线。')+(k?'这是援助关系。':'这是议和关系。')];
  },'核对对象和关系'];
  register([
    ["history.balanced-diplomacy-and-participation-in-world-forums","从周边、发展中国家和全球论坛辨认新世纪外交合作","进入21世纪，中国继续发展周边、主要国家和发展中国家关系，参与中非合作论坛、二十国集团等多边合作。会议议题、成员构成与随后实践所需的证据不同。","统编版 · 八年级下册 · 印刷第 105 页",'diplomacy'],
    ["history.han-western-regions-administration","按时序区分西汉西域都护府与东汉西域经营","西汉于公元前60年设置西域都护府，管理西域事务。东汉经营西域，班超发挥重要作用，后来设置西域长史府继续处理相关事务。机构设置和人员出使分别提供行政和交往的历史证据。","统编版 · 七年级上册 · 印刷第 82 页",'regions'],
    ["history.iberian-colonial-ports-mines-and-forced-labor","按港口、矿场和种植园比较葡萄牙与西班牙的早期殖民","葡萄牙在亚非航线上控制一些港口，也在巴西发展殖民地。西班牙在美洲建立大范围殖民统治，以矿业等获取财富。两者的活动既有贸易，也有暴力征服、强制劳役和剥夺。","统编版 · 九年级上册 · 印刷第 80 页",'maritime'],
    ["history.identify-shared-modern-jurisdictions-without-merging-ancient-places","分别记录古地图地点和今地行政归属","第94页图旁将樊城、襄阳都标作今湖北襄阳，图中仍分别标了两个地点，并另外解释其他古今地名。","统编版 · 七年级上册 · 印刷第 94 页",'oldPlaces'],
    ["history.independent-farming-centers-and-food-production","用多地动植物遗存解释食物生产的转变","进入新石器时代后，一些地区开始栽培作物与驯养动物，磨制工具及陶器逐渐普及。西亚、中国与美洲一些地区各有较早的农业发展线索。遗存出现的年代、是野生还是栽培、是否经过交流需分别核对。","统编版 · 九年级上册 · 印刷第 6 页",'cultivation'],
    ["history.ming-late-diplomacy-longqing-and-korea","区分隆庆和议与万历援朝的对象与影响","明隆庆年间，明廷与蒙古俺答汗达成和议，边境往来和互市得到发展。后来日本侵略朝鲜，明朝在万历年间派援军参与援朝。两项史事涉及不同地区、对象与国家间关系。","统编版 · 七年级下册 · 印刷第 95 页",'frontiers']
  ],{diplomacy,regions,maritime,oldPlaces,cultivation,frontiers});

  const ports=()=>['在海贸关系图上分别查看澳门的租住资料与福建月港等口岸的部分贸易许可。拖动相对时序，再把档案放到对应港口。两类资料各自能说明什么？',[R('时段',1,2,2,'段'),C('选择港口',['澳门','月港']),C('档案',['租住记录','部分贸易许可'])],([n,k,h])=>[
    course('海贸关系示意',n===1?'隆庆以前的线索':'隆庆年间',ice)+
    rect(10,43,340,112,water)+path('M10 43H319L273 76L161 92L124 130L10 155Z',grass)+
    repeat(2,i=>tap(1,i,gate(65+i*153,74,.72)+station(128+i*143,125-49*i,k===i)+
      tag(58+145*i,139-28*i,i?'月港':'澳门',82,i===k?sand:paper)))+
    (n===2?barge(304,118,.77):'')+tap(2,1-h,tag(257,179,h?'贸易许可':'租住记录',153,mint))+track(0,n-1,1,25,179,102),
    ['前段','隆庆'][n-1]+'查'+(k?'月港':'澳门')+'。'+(h?'部分贸易许可':'租住记录')+(h!==k?'与此地点的目标档案不符。':h&&n===1?'不能前移到较早阶段。':h?'支持部分受管贸易，不能概括全部海贸。':'可核租住事实，不能据此推断地方官府停止管理。')
  ],'核对港口与文件'];
  const envoyJourney=()=>['跟踪陈诚出使与苏禄国东王来访两种方向。拖动行程节点，分别核对出发、到访和途中所留遗迹。路径是事件关系示意，不代表实际航线。',[C('记录',['陈诚','苏禄国东王'],1),R('沿途记录',1,3,2,'站'),C('资料',['行程','另看遗迹'])],([k,n,h])=>{
    const names=k?['苏禄国','到访明朝','山东德州']:['明朝','奉命出使','抵达中亚'],x=i=>k?56+124*i:304-124*i;
    return [course(k?'外使来访':'明使出访',h?'遗迹对读':'行程记载')+
      trackRoad(x(0),97,x(2),97,n-1,2,teal)+
      repeat(3,i=>tap(1,i+1,tag(x(i),137,names[i],101,i===n-1?sand:paper)))+
      (h&&k?scroll(273,46,64,35)+words(305,68,'墓址',57):gate(x(2),70,.69))+
      (k?barge(x(0),73,.78):pageIcon(x(0),72,'国书'))+
      steps(3,n,1),
      (k?'来访':'出使')+'记录第 '+n+' 处，'+names[n-1]+'。'+(h?k?'德州是回国途中病逝与安葬地。':'墓址资料不能改写陈诚出使目的地。':'先按方向辨认谁去了哪里。')];
  },'核查起点和遗迹'];
  const nanzhao=()=>['追踪从南诏出发的两条交往线。移动使者标记，再把朝见与求学两条图注放到对应地点。图例不表示沿途停靠站。',[C('目的地',['长安','成都']),R('沿线进度',0,4,2,'格'),C('拟配图注',['朝见唐玄宗','学习儒学'])],([k,n,h])=>{
    const x=[251,118],y=[60,65];
    return [compassField('南诏 · 出行关系图',h?'求学图注':'朝见图注')+
      repeat(2,i=>line(140,143,x[i],y[i],sea,2,'4 5'))+
      trackRoad(140,143,x[k],y[k],n,4)+
      repeat(2,i=>tap(0,i,gate(x[i],y[i],.59)+tag(i?55:303,70,['长安','成都'][i],81,k===i?sand:paper)))+
      station(140,143,true)+tag(77,142,'南诏',90,ivory)+
      tap(2,1-h,tag(261,137,h?'学习儒学':'朝见唐玄宗',141,peach))+steps(5,n,1,0),
      '第 '+n+' 格，路线指向'+(k?'成都。':'长安。')+(h?'拟标求学。':'拟标朝见。')+(n<4?'移至终点核验。':h!==k?'目的与地点不符。':h?'符合派人学习儒学的记录。':'符合皮逻阁派孙子朝见唐玄宗的记载。')];
  },'核查出行目的'];
  const harbor=()=>['亚历山大城兼有港口与学术机构。两册模拟档案各覆盖连续三个时段。平移馆藏目录，检验同一时段是否同时保留货船往来和学者活动的证据。',[R('目录首期',1,6,3,'期'),R('检视时段',1,8,3,'期'),C('目录资料',['仅有书目','附学者记录'],1)],([n,t,h])=>{
    const overlap=Math.max(0,Math.min(4,n+2)-Math.max(2,n)+1),at=t>=n&&t<n+3,ship=t>=2&&t<=4;
    return [course('亚历山大城 · 模拟档案','重合 '+overlap+' 期')+
      barge(53,83,.89)+books(53,145,5,.99)+
      frame(103,50,240,102,8,2)+rect(133,57,90,34,teal,3)+
      drag(0,rect(103+30*(n-1),111,90,33,h?plum:slate,3),30)+
      drag(1,rect(103+30*(t-1),47,30,108,'#ffffff23',3,rose,2),30)+
      twoTracks(0,n,1,6,1,t,1,8),
      '目录从第 '+n+' 期起，'+(h?'附学者资料。':'未附学者资料。')+'第 '+t+' 期，'+(ship?'有货船记录。':'缺货船记录。')+(at?'有馆藏记录。':'缺馆藏记录。')+(ship&&at&&h?'两类活动在本期都有证据。':'不能把缺页当作活动消失。')];
  },'查两种活动的时期'];
  const gateName=()=>['对照两张虚构城图。拖动新图使两座固定塔的位置重合，再查门名对照。图纸偏移以示意长度计，每格宽 31 个单位。',[R('叠图偏移',-30,30,15,'单位',5),C('门址记录',['原位','东移一格']),C('地名对照',['缺图注','有改称记载'])],([n,k,h])=>[
    compassField('模拟叠图',h?'旧称甲门 · 后称乙门':'缺少名称对照')+
    frame(25,45,310,111,10,3)+
    repeat(2,i=>place(i?n:0,0,fade(i?.73:1,line(78,121,277,121,i?blue:bronze,3)+
      tower(78,115,.8,i?blue:bronze)+tower(277,115,.8,i?blue:bronze)+
      gate(178+(i&&k?31:0),108,.9,i?blue:clay))))+
    tag(85,61,'旧图 · 甲门',118,ivory)+tag(265,61,'新图 · 乙门',118,sky)+
    slider(0,n,-30,30),
    '图纸偏移 '+n+' 单位。门址设为'+(k?'相差一格。':'相同。')+(h?'图注记录改称。':'缺旧名与新名的对应。')+(n?'先对齐两座固定塔。':k?'对齐后仍有位置差，还要核查迁移记录。':'图上位置重合，单凭改称推不出迁移。')
  ],'先校准再比较'];
  const exchange=()=>['沿王建诗中两组学习线索画箭头。箭头指向学习者。点开一条或两条，再把箭头切换为从学习者向外查来源，观察关系如何反向。图标只代表题材。',[R('显示线索',1,2,1,'组'),C('先看',['洛阳人家学胡乐','其他族群学耕种']),C('读图方向',['指向学习者','追溯来源'])],([n,k,h])=>[
    course('诗中的交流方向',h?'回溯来源':'指向学习者')+
    tag(63,55,'洛阳人家',107,ivory)+tag(296,55,'其他族群',107,ivory)+
    repeat(n,j=>{
      const i=(k+j)%2,y=90+48*i,right=i!==h;
      return tap(1,i,arrow(right?40:319,y,right?319:40,y,i?teal:clay,3)+tag(180,y,i?'耕种经验':'音乐风俗',114,i?mint:peach));
    })+steps(2,n,0),
    '共 '+n+' 组，先看'+(k?'耕种':'音乐')+'，箭头'+(h?'回溯来源。':'指向学习者。')+(n===2?'两个题材合看，能讨论双向交流。':'单一方向还不能展示另一方向。')
  ],'核对谁向谁学习'];
  const treaty=()=>['回放郾城战事与后来宋金和议。先定位战事，再展开和议中的分界表述。把战事标记与约定的分界线区分开。图示只列节点，不用于复原实际疆界。',[R('读到阶段',1,3,1,'段'),C('显示层',['战事','和议','并看'],2),C('资料',['简图','附条文摘要'])],([n,k,h])=>[
    compassField('南宋与金',['抗金战事','后来议和','南北对峙'][n-1])+
    (k===1?'':tower(179,67,.79)+tag(245,64,'郾城',77,sand))+
    (k===0?'':fade(n>=2?1:.25,line(52,115,310,115,clay,3,'6 5')+station(52,115,true)+station(310,115,true)+
      tag(60,145,'大散关',99,paper)+tag(301,145,'淮水',90,paper)))+
    tap(2,1-h,tag(174,143,h?'条文摘要':'简图',110,ivory))+
    steps(3,n,0),
    '第 '+n+' 段，'+['查战事。','查和议。','两者并读。'][k]+(h?'有和议资料。':'仅为示意。')+(n===1?'战役记录不能预先决定后来的分界。':'淮水至大散关的划界属于后来和议，不能归为单次战役结果。')
  ],'区分战事与议和'];
  register([
    ["history.ming-maritime-rules-and-macao-lease","用港口与管理记录理解明代海贸和澳门租住","明代海上管理政策随时期变化。隆庆年间允许商人由福建月港等受管口岸开展部分海外贸易。此前葡萄牙人取得在澳门的租住权。租住安排会涉及地方官府管理，并不能凭外国商人活动推定全部管理权变化。","统编版 · 七年级下册 · 印刷第 95 页",'ports'],
    ["history.ming-visits-both-ways","在明初往来中区分出使地和来访者安葬地","明朝既派使者出访，也接待各国来使。陈诚携带国书前往中亚，苏禄国东王则来明朝访问，回国途中病逝于山东德州。出发地、到访地和安葬地各有不同含义。","统编版 · 七年级下册 · 印刷第96页",'envoyJourney'],
    ["history.nanzhao-study-journeys","按出行目的区分南诏朝见与求学的去处","南诏地处今云南一带。皮逻阁曾派孙子到长安朝见唐玄宗，南诏又多次派人到成都学习儒学。朝见与求学体现了两地往来的不同内容。","统编版 · 七年级下册 · 印刷第28页",'nanzhao'],
    ["history.pep9-early-civilization-support-port-and-learning-center-claims-with-different-records","分开核对古代城市的贸易与知识中心功能","古代埃及的亚历山大城位于地中海沿岸，海路贸易便利。城内的图书馆等学术机构吸引学者汇集。研究商业活动可看港口往来，研究知识传播则可看馆藏和学者的活动。","统编版 · 九年级上册 · 印刷第17页",'harbor'],
    ["history.recognize-a-dated-place-name-change-without-inventing-a-moved-location","凭图注分开地名改称与地点迁移","教材的明清北京城图底部标明一处门名在清代改称，提醒读者把名称变化和位置变化分开。","统编版 · 七年级下册 · 印刷第 124 页",'gateName'],
    ["history.tang-poetry-exchange-directions","从唐诗中的学习者看交流方向","唐代诗人王建写洛阳人家学胡乐，也写其他族群学习耕种。前者涉及音乐风俗，后者涉及生产经验。观察谁向谁学习，就能看出交往的双向性。","统编版 · 七年级下册 · 印刷第30页",'exchange'],
    ["history.yue-fei-resistance-and-song-jin-peace","用不同史事解释抗金与宋金和议","南宋初年岳飞率岳家军抗金，在郾城等地取得胜利。后来宋金达成和议，双方以淮水至大散关一线划界，形成南北对峙的局面。","统编版 · 七年级下册 · 印刷第 55 页",'treaty']
  ],{ports,envoyJourney,nanzhao,harbor,gateName,exchange,treaty});

  const lens=(x,y,r,color=indigo)=>dot(x,y,r,'#ffffff1a',color,3)+line(x+r*.72,y+r*.72,x+r*1.22,y+r*1.22,color,5.5);

  const evidenceBoard=(title,flag)=>linen()+chron(title,flag);
  const archive=(x,y,t,sub='')=>scroll(x-70,y-47,140,94)+words(x,y-20,t,120,earth)+ruled(x-53,y-8,108,23,3)+words(x,y+36,sub,120);
  const lake=()=>['把南湖红船题材的后绘作品放入双层年表。上层标史事，下层以假想创作日期练习。拖动作品年代，再翻开馆藏说明。画面能否当作亲历者的现场照片？',[R('假想创作年',1941,2001,1981,'年',10),C('资料',['图像','附创作说明']),C('标记对象',['史事','作品'])],([n,h,k])=>{
    const x=y=>40+(y-1921)*3.5;
    return [evidenceBoard('嘉兴南湖 · 中共一大',h?'有图注':'仅看图')+
      panel(16,46,132,84,water)+barge(80,102,1.35,rose)+
      tap(1,1-h,lane(249,71,159,'史事 · 1921',!k)+lane(249,110,159,h?'后绘 · '+n:'创作年待核',k))+
      line(40,146,320,146,slate)+pin(40,146,k?sea:rose)+pin(x(n),146,k?rose:sea)+
      slider(0,n,1941,2001,x(1941),178,210),
      '标注'+(k?'作品':'史事')+'，假想作品晚 '+(n-1921)+' 年。'+(h?'图注明确是后绘作品，可研究后人怎样表现史事。':'画面不足以确定创作日期。')];
  },'核对图像与事件'];
  const playhouse=(x,y,s=1)=>place(x,y,rect(-53,-27,106,54,earth,2)+rect(-37,-23,74,50,tea)+
    path('M-56 -26H56V-20Q35 -15 14 -20Q-7 -14 -25 -20Q-43 -13 -56 -20Z',rose,earth)+beam(-61,25,122)+repeat(4,j=>column(-50+33*j,-29,-50+33*j,-37)),s);
  const theater=()=>['置身雅典节庆资料的模拟展台。用题材札记和节庆节目单对号，检查哪一部剧有公演记录。档号为课堂示例，不复原具体剧本和演出。',[R('剧本档号',1,3,2,'号'),R('节目单档号',1,3,1,'号'),C('场合资料',['只有剧本','附节庆比赛记录'],1)],([n,k,h])=>[
    evidenceBoard('古希腊戏剧',h?'节庆公演':'仅知题材')+
    archive(88,98,'剧本 '+n,['神话传说','日常讽刺','传说故事'][n-1])+
    tap(2,1-h,playhouse(267,83,1.01)+words(267,144,h?'节目单 '+k:'节目单待查',137))+
    twoTracks(0,n,1,3,1,k,1,3),
    '剧本 '+n+'，节目单设 '+k+'。'+(!h?'可查写了什么，不能确定场合。':n===k?'同号材料可分别说明题材和公演。':'档号不符，不能将此场合写给该剧。')
  ],'核对题材与场合'];
  const ancientCity=()=>['把《吉尔伽美什史诗》的英雄线索放在乌鲁克遗址示意旁。移动观察窗查看城址、营建年代与英雄经历三个问题。图上符号只代指材料类型。',[R('追问',1,3,2,'项'),C('出土资料',['见到遗址','另附建筑断代']),C('叙事片段',['冒险','友谊','思考生命'])],([n,h,k])=>[
    evidenceBoard('乌鲁克 · '+['地点','年代','人物经历'][n-1],h?'有断代':'仅遗址')+
    tap(2,(k+1)%3,archive(89,99,'史诗片段',['冒险','友谊','思考生命'][k]))+
    tap(1,1-h,repeat(4,j=>rect(198,109+j*10,144,10,j%2?brass:tea,1))+tower(236,87,1.6)+tower(303,88,1.45)+
      (h?seal(271,132,'断代'):'')+lens([229,271,118][n-1],[86,123,121][n-1],26))+
    steps(3,n,0),
    '史诗突出'+['冒险','友谊','生命思考'][k]+'。'+(h?'建筑有断代资料。':'没有建筑断代。')+
      ['古城遗存可供核对地点。','年代需查具体地层和断代依据。','故事可供研究英雄形象，不能因遗址存在就确认每次经历。'][n-1]
  ],'核对文学与考古'];
  const rites=()=>['把诗歌与器物铭文放在一处。选取农事或祭祀题材，再逐项核查器物的时代、地区、场合能否与诗歌相接。铭文只用线条表示，不仿写原件。',[C('题材',['《诗经》农事','楚辞祭祀'],1),R('已查栏目',0,3,2,'项'),C('器物记载',['场合相似','另一个场合'])],([k,n,h])=>[
    evidenceBoard('诗与礼仪',h?'场合不同':'场合相近')+
    tap(0,1-k,archive(89,99,k?'楚辞':'《诗经》',k?'祭仪':'收割与储粮'))+
    pottery(257,76,.77,patina)+repeat(3,j=>tap(1,j+1,lane(207+56*j,137,53,['时代','地区','场合'][j],j<n&&!(j===2&&h))))+
    steps(4,n,1,0),
    (k?'祭祀线索。':'农事线索。')+'已核对 '+n+' 项，'+(h?'铭文场合不同。':'场合相近。')+(!k?'不能直接当作相同祭祀材料。':n<3?'继续核对时代、地区和场合。':h?'保留场合差异。':'可比较类似记述，避免把相似等同于同一事件。')
  ],'检查互证条件'];
  const inscription=()=>['大金得胜陀颂碑兼用两种文字。移动两段释读笔记的行框，把人名、地点和行动列在同一行。方块表示字段，顺序是练习设定，不冒充碑文原字或实际行次。',[R('女真文笔记',1,3,2,'行'),R('汉文笔记',1,3,2,'行'),C('内容核查',['只有字段名','已查一处人名'])],([n,k,h])=>{
    const left=['人名','地点','行动'],right=['行动','人名','地点'],match=left[n-1]===right[k-1];
    return [course('双文碑铭 · 释读示意',h?'附人名核查':'先对字段')+
      repeat(2,i=>panel(17+i*180,42,146,116,slate)+words(90+i*180,61,i?'汉文':'女真文',128,paper)+
        repeat(3,j=>tap(i,j+1,lane(91+180*i,80+30*j,120,(i?right:left)[j],j+1===(i?k:n)))))+
      line(151,50+30*n,210,50+30*k,match?teal:clay,3)+twoTracks(0,n,1,3,1,k,1,3),
      left[n-1]+'对'+right[k-1]+'，'+(match?'字段已对齐。':'比较对象不同。')+(h?'示例核查两处都提到阿骨打，地点与行动仍要对读。':'仅有两种文字的证据，还不能确认叙述一致。')];
  },'逐项对齐释读'];
  const troupes=()=>['从班社进京、声腔交流到剧种形成，逐段移动观察窗。把一份剧本与连续演出记录分别接入图中。图线只表示资料关系，不能据此推算形成的确切日期。',[R('资料进度',1,3,2,'段'),C('材料',['一份剧本','多期演出记录'],1),C('追踪',['昆曲剧目资料','京剧形成线索'],1)],([n,h,k])=>[
    course('戏曲史 · '+(k?'京剧形成':'昆曲剧目'),h?'连续记录':'单本')+
    playhouse(285,95,.9)+
    repeat(3,i=>tap(0,i+1,lane(80,60+42*i,137,k?['徽班进京','徽调与汉调','吸收地方特色'][i]:['剧本题名','班社记录','演出场合'][i],i<n)+
      fade(i<n?1:.2,line(151,60+42*i,226,96,i===1?teal:bronze,2.5))))+
    steps(3,n,0),
    '第 '+n+' 段，'+(k?'追踪京剧。':'追踪昆曲剧目。')+(h?'连续演出资料可查演变。':'单本只能核相应文本。')+(k?'班社进京有时点，多种声腔相互吸收是一个过程。':'作品题名不能直接代替实际演出场合。')
  ],'区分时点和演变'];
  register([
    ["history.china-modern-ledger-red-boat","给南湖红船题材的展品标出史事与载体","活动课以嘉兴南湖的红船引入红色文化探究，配有中共一大题材作品。","统编版 · 八年级上册 · 教材第 133 页",'lake'],
    ["history.compare-greek-drama-source-material-and-civic-occasion","戏剧题材和公开演出场合","古希腊的悲剧常取材于神话传说，喜剧也会讽刺现实生活。雅典的节庆活动中有戏剧表演和竞赛。读剧本可以了解写了什么，查节庆记载可以知道何时何地演出。","统编版 · 九年级上册 · 印刷第29页",'theater'],
    ["history.distinguish-an-epic-hero-from-urban-archaeological-evidence","分辨史诗中英雄的经历和古城遗址记录","两河流域的《吉尔伽美什史诗》讲述乌鲁克国王的冒险、友谊和对生命的思考。乌鲁克遗址为了解古城提供实物证据，人物的具体经历和神话情节则要区分文学表达与可考史事。","统编历史（五四学制·2022课标修订教材） · 世界历史第一册 · 印刷第 13 页",'ancientCity'],
    ["history.early-poetry-social-source","从《诗经》与楚辞辨认早期文学和社会线索","《诗经》中的收割和储粮描写留下先秦农事线索，楚辞也保存了楚地的祭祀文化。用器物铭文印证诗中的礼仪，要先核对年代、地区和祭祀场合。","统编版 · 七年级上册 · 印刷第 48 页",'rites'],
    ["history.jin-inscription-scripts","从双文碑铭分辨书写文字和记述事件","大金得胜陀颂碑使用女真文和汉文，留下了多种文字并用的实物证据。研究两种文字怎样记述阿骨打的事迹，可以对读其中的人名、地点和行动。","统编版 · 七年级下册 · 印刷第54页",'inscription'],
    ["history.ming-qing-kunqu-peking-opera-and-performance","用剧本、声腔与演出记录辨认昆曲和京剧的发展","清代徽班进京后，徽调与汉调等声腔在演出中相互吸收，又融入其他地方戏曲的特点，逐步形成京剧。班社进京有具体日期，剧种形成要看连续的演出记录。","统编版 · 七年级下册 · 印刷第 126 页",'troupes']
  ],{lake,theater,ancientCity,rites,inscription,troupes});

  const caves=()=>['把云冈与龙门的简图沿轮廓对齐。焦点由整体移到纹样，再核对两地与开凿时期。示意衣纹是观察练习，不对应特定窟号。两地都有后续开凿，不能把每件作品都定为开创时期。',[R('对读轮廓',1,4,2,'处'),C('题记',['仅图像','另附出土地与时期']),C('位置标注',['大同在左','洛阳在左'])],([n,h,k])=>[
    course('左云冈 · 右龙门',h?'另附题记资料':'图像并读')+
    repeat(2,i=>tap(2,1-k,panel(17+i*170,44,153,114,tea)+
      place(94+170*i,112,path('M-46 9V-19A46 46 0 0 1 46 -19V9Z',rock,earth)+
        dot(0,-39,13,brass)+path('M-34 8L-22 -19Q0 -34 21 -19L34 8Z',brass)+
        repeat(4,j=>path('M-20 '+(-20+6*j)+' Q0 '+(3+6*j-i*5)+' 20 '+(-20+6*j),'none',j===n-1?ivory:bronze,2.4)))+
      words(93+i*170,147,(i===k?'山西大同':'河南洛阳'),138)))+steps(4,n,0),
    '第 '+n+' 道衣纹。'+(k?'两处地点标注对调。':'两处地点对应。')+(h?'题记还要与作品位置对应。':'相似处可提示交流，不能单独定年或认定直接影响。')
  ],'核对位置和时期'];
  const capital=()=>['沿两段题材摘要移动取景框。一边是都城铺陈，另一边是劳动场景。把乐府材料分为创制或采集两种来源，检查一段文字能否代表全部人的生活。',[R('场景焦点',1,3,1,'处'),C('乐府来源',['采集','创制','未说明']),C('题材',['宫殿都城','劳动征役'])],([n,k,h])=>[
    evidenceBoard(h?'乐府诗 · 劳动征役':'汉赋 · 都城铺陈',['采集材料','创制材料','来源待查'][k])+
    repeat(3,i=>tap(0,i+1,(h?young(58+121*i,117,.94,teal)+grainSack(81+121*i,113,brass):
      gate(60+120*i,92,1,i?teal:clay))+
      lane(60+120*i,146,107,h?['人物','劳动','场景'][i]:['楼阁','城门','都城'][i],n===i+1)))+steps(3,n,0),
    '观察第 '+n+' 处，'+(h?'从劳动题材找社会线索。':'从铺陈中看都城描写。')+'乐府材料'+['标为采集，不宜全归个人创制。','标为创制，不等于全部民间实录。','要补查来源。'][k]
  ],'标明题材与出处'];
  const cityCulture=()=>['沿宋词与元曲的展陈线切换资料。把作家、作品形式、演出和城市文化分层核对。假设一部杂剧写到不公案件，查看材料能支持怎样的历史说明。',[R('作者索引',1,4,4,'号'),C('舞台资料',['仅作品','有演出记录']),C('查证',['文艺活动','案件处理'])],([n,h,k])=>[
    evidenceBoard(['苏轼','李清照','辛弃疾','关汉卿'][n-1],k?'核案件':'核文化活动')+
    archive(86,98,n===4?'元杂剧':'宋词',n===4?'人物与情节':'作品题材')+
    tap(1,1-h,fade(h?1:.36,playhouse(263,83,.95))+words(264,145,h?'活动有记录':'演出待核',159))+
    steps(4,n,0),
    ['苏轼','李清照','辛弃疾','关汉卿'][n-1]+(n===4?'与元杂剧。':'与宋词。')+(h?'另有活动资料。':'缺活动记录。')+(k?'剧情不能当成每件同类案件的档案。':'作品题材与演出场合要分别核查。')
  ],'辨认体裁与社会线索'];
  const memoryLine=()=>['让视线从作者时代移向作品追忆的时代。比较苏轼的赤壁怀古作品与一首虚构的南宋咏唐城作品，给早期史事或城市布局选择旁证。时代距离不按比例。',[R('回望进度',0,4,2,'格'),C('作品',['苏轼怀古','南宋咏唐城']),C('旁证',['作者自述','早期图文档案'])],([n,k,h])=>[
    course('作品回望','右边为写作时期')+
    (k?gate(56,75,.84):barge(60,85,1))+pageIcon(290,77,'写作')+
    trackRoad(293,117,60,117,n,4,plum)+tag(63,145,k?'唐代':'三国旧事',106,ivory)+tag(293,145,k?'南宋':'北宋',92,mint)+
    tap(2,1-h,tag(178,68,h?'早期档案':'作者自述',101,sand))+steps(5,n,0,0),
    '回望 '+n+' 格，'+(k?'南宋作者追忆唐代。':'北宋苏轼追忆三国旧事。')+(h?'要核早期史事，还需检查早期资料的时地。':'作者自述用于研究后人怎样想象过去。')
  ],'区分回望与亲历'];
  const copies=()=>['移动后世摹本对齐基准线，再调整笔画末端差异。查看重合与差异会怎样影响证据。两条笔画为原创几何线条示意，不摹写原作。',[R('整体平移',-20,20,10,'格',5),R('局部偏差',0,8,4,'格'),C('比较对象',['书法线条','人物画轮廓'])],([x,d,h])=>{
    const brush=(a,c)=>place(160,103,h?
      path('M-52 -35Q36 -66 41 -14L'+(53+a)+' -2L39 2Q37 51 -25 36Q-60 20 -52 -35Z','none',c,3):
      path('M-105 15Q-66 -38 -12 -23T66 18Q95 32 103 '+(-15+a),'none',c,5));
    return [evidenceBoard(h?'顾恺之 · 人物画':'王羲之 · 书法','摹本对读')+
      frame(25,46,308,109,11,4,tea)+brush(0,slate)+drag(0,place(x,0,fade(.78,brush(d,clay))),1)+
      twoTracks(0,x,-20,20,1,d,0,8),
      (h?'人物画轮廓':'笔势')+'，平移 '+x+' 格，局部偏差 '+d+' 格。'+(x?'先消除整张图的错位。':d?'对齐后仍有差异，要查摹写年代与来源。':'图上重合也不能认定为原作。')];
  },'查摹本差异'];
  const tablet=()=>['在西夏铜币与敕牌之间移动检视框，分别看载体、文字和用途记录。图上刻线只表示有铭文。两件都有文字，能否证明它们都用来传达政令？',[R('核读层次',1,3,2,'层'),C('选件',['铜币','敕牌']),C('用途图注',['未查','另有用途说明'],1)],([n,k,h])=>[
    evidenceBoard('西夏文 · '+(k?'敕牌':'铜币'),h?'有图注':'查图像')+
    tap(1,1-k,oldCoin(90,98,1,patina)+rect(225,51,72,98,brass,13,earth,2)+dot(261,64,6,ivory,earth)+
      ruled(235,82,53,51,6,earth)+lens(k?265:88,94,44,indigo))+
    steps(3,n,0),
    '第 '+n+' 层，'+(k?'敕牌。':'铜币。')+(h?'附用途资料。':'用途图注缺失。')+
    ['先看器物外形。','铭文说明文字出现在哪种载体上。',h?k?'敕牌图注可支持文字用于传达政务。':'钱币文字可见于铸币，不能凭它确认政令传达。':'只凭刻线不足以判用途。'][n-1]
  ],'检查使用场景'];
  const postage=()=>['把 1955 年的纪念邮票记录连接到被纪念的科学家。拖动日期签，查看“发行”和“生活时代”两个栏位。图中邮票是课堂符号，未复刻原票。',[R('日期签位置',1,3,2,'栏'),C('附加资料',['邮票题注','另有古代人物资料'])],([n,h])=>[
    course('祖冲之 · 纪念邮票',h?'附生平材料':'仅题注')+
    tap(1,1-h,panel(125,44,108,65,paper)+repeat(8,i=>dot(133+13*i,44,3,tea)+dot(133+13*i,109,3,tea))+
      dot(179,77,23,ivory,teal,3)+words(179,82,'π',35,deepGold,21))+
    repeat(3,i=>tap(0,i+1,lane(61+119*i,143,112,['人物生活','待查日期','邮票发行'][i],n===i+1)))+
    drag(0,tag(61+119*(n-1),179,'1955',98,sand),119),
    '日期签位于'+['人物生活栏，发行年不能充当生卒年。','待查栏，先读发行题注。','发行栏，对应邮票制作与发行时代。'][n-1]+(h?'生平资料需另行注明来源。':'缺独立生平资料。')
  ],'分开两个年代'];
  register([
    ["history.northern-cave-art-cross-cultural-evidence","比较云冈、龙门石窟中的艺术线索","云冈石窟位于今山西大同，龙门石窟位于今河南洛阳，均始建于北魏时期，此后有不同阶段的开凿。石窟艺术反映宗教传播、当地艺术传统和不同区域的文化交流。需要结合图像、位置与题记判断时代。","统编版 · 七年级上册 · 印刷第 117 页",'caves'],
    ["history.read-han-fu-and-yuefu-as-different-text-types-before-inferring-daily-life","从汉赋与乐府诗的题材区分文学证据的用途","汉赋长于铺陈描写，有的描绘宫殿和都城。汉代乐府机构采集民间歌谣，也组织创作，流传下来的乐府诗中有许多反映劳动和征役生活的作品。","统编版 · 七年级上册 · 学生用书印刷第89页",'capital'],
    ["history.song-ci-yuan-drama-and-audiences","用体裁和场景比较宋词、元曲及城市文化","宋词有依曲调形成的表达特点，苏轼、李清照、辛弃疾等是代表作者。元曲包括散曲、杂剧等形式，关汉卿以杂剧创作知名。作品、场地和演出记载可用于研究城市文化，文学情节仍需结合其他史料。","统编版 · 七年级下册 · 印刷第 81 页",'cityCulture'],
    ["history.song-nostalgic-ci-separate-authors-era-and-the-remembered-past","读怀古作品时分开作者时代与追忆年代","原页署名苏轼的《念奴娇·赤壁怀古》及其他选句是文学材料。读怀古作品时，应分清作者的生活时代与作品回望的更早时代，再按问题选择旁证。","统编版 · 七年级下册 · 印刷第 81 页",'memoryLine'],
    ["history.wei-jin-calligraphy-painting-sources","用书画作品和摹本说明魏晋艺术传承","东晋王羲之以书法闻名，代表作有《兰亭集序》。顾恺之擅长人物画，重视表现人物神情。后世摹本使艺术风格得以流传，笔画细节也可能出现差异。","统编版 · 七年级上册 · 印刷第 116 页",'copies'],
    ["history.western-xia-coin-and-command-token-evidence-roles","用西夏铜币和敕牌图区分交易与政务证据","西夏创制并使用西夏文。铜币上的文字可看出铸币时用了什么字，传达政令的敕牌则直接显示这种文字进入了政务活动。","统编版 · 七年级下册 · 2024年审定修订本印刷第50页",'tablet'],
    ["history.zu-chongzhi-stamp-dates","区分纪念邮票发行年代与科学家生活时代","课后活动介绍1955年发行的古代科学家纪念邮票，其中有祖冲之。","统编版 · 七年级上册 · 印刷第118页",'postage']
  ],{caves,capital,cityCulture,memoryLine,copies,tablet,postage});

  const strips=(x,y,n,c=tea)=>repeat(n,j=>rect(x+13*j,y+(j%2)*3,11,68,c,2,bronze,.7)+
    repeat(6,i=>line(x+13*j+3,y+9+9*i,x+13*j+7,y+9+9*i,deepGold,1)))+repeat(2,i=>line(x-2,y+15+41*i,x+13*n,y+15+41*i,earth,1.5));
  const classics=()=>['展开《黄帝内经》的文本形成示意，再对读扁鹊相关记述。图中简条数与层次为教学假设，不能据图推算成书时间。切换出处范围，看看书题本身提供什么信息。',[R('展开层次',1,3,2,'层'),C('出处',['仅书名','附形成背景']),C('研究对象',['人物形象','理论整理'])],([n,h,k])=>[
    evidenceBoard(k?'理论的整理':'人物记述',h?'有成书背景':'仅见书题')+
    tap(2,0,archive(81,98,'扁鹊','文献中的医家'))+
    tap(2,1,repeat(n,i=>strips(194+i*17,49+i*7,8,i===n-1?tea:brass))+lane(268,147,151,'《黄帝内经》',k))+
    steps(3,n,0),
    '展开 '+n+' 层。'+(k?'从医书内部查概念怎样联系。':'从人物记述查医家形象。')+(h?'形成背景提示内容经历长期汇集和整理。':'标题中的名字不能单独给出全书年代。')
  ],'区分题名和成书背景'];
  const scholars=()=>['把同属儒家的两种治理主张拆成“措施—目的”两段。点按两端交换位置，沿线看配对。把孟子的论点和目的放在第一行，荀子的放在第二行，再核对人名。',[C('左端论点',['原位','交换']),C('右端目的',['原位','交换'],1),R('追踪人物',1,2,1,'位')],([a,b,n])=>{
    const j=n-1;
    return [course('儒家内部比较','聚焦'+['孟子','荀子'][j])+
      repeat(2,i=>line(128,74+54*i,233,74+54*(i^a^b),i===j?teal:sea,i===j?4:1.8))+
      repeat(2,i=>tap(0,1-a,lane(70,74+54*i,120,['减轻负担','礼法并用'][i^a],i===j))+
        tap(1,1-b,lane(292,74+54*i,119,['争取民心','维护秩序'][i^b],i===(j^a^b))))+
      steps(2,n,2),
      '当前第 '+n+' 行按'+['孟子','荀子'][j]+'核读。'+(a?'论点已交换。':'论点原位。')+(b?'目的已交换。':'目的原位。')+
        (a?'先对准人物的着重点。':b?'两端异行，沿线检查。':'两端均与人物行对应。')];
  },'沿论证线核对'];
  const traditions=()=>['在两汉材料图上移动时代窗，查看两条线怎样展开。虚线代表跨地区联系，同心环代表本土组织线索。点亮一种或两种资料，检验在同一地方出现是否就有共同来源。',[R('时代窗',1,3,2,'段'),C('线索',['往来','组织','叠加'],2)],([n,k])=>[
    compassField('两汉史料线索',n===1?'两汉往来':'东汉阶段')+
    gate(263,99,1.06)+
    (k===1?'':trackRoad(46,96,224,96,n,3,clay)+tag(73,142,'佛教传入',113,ivory))+
    (k===0?'':repeat(n-1,i=>dot(263,95,37+9*i,'none',teal,2))+tag(265,149,n>1?'本土道教组织':'待后段',147,mint))+
    steps(3,n,0),
    '时段 '+n+'，'+['追踪外来往来。','核对本土组织。','并看两种线索。'][k]+(n>1?'东汉阶段可讨论本土组织逐步形成。':'资料按相对先后示意。')+'地点相同不能推出来源相同。'
  ],'核对形成过程'];
  const doctorArchives=()=>['浏览古代医学史书架。用题名、署名和内容摘要三处书签追溯资料，区分系统论述和人物传记。仅讨论史料类型。',[R('书签位置',1,3,2,'处'),C('资料架',['东汉末医书','史传人物']),C('查找',['归纳经验','人物经历'])],([n,k,h])=>[
    evidenceBoard('东汉末年',h?'查人物经历':'查书面归纳')+
    tap(1,1-k,books(72,109,6,1.51)+words(72,148,k?'史传':'医书',117))+
    scroll(145,47,191,107)+repeat(3,i=>tap(0,i+1,lane(241,70+31*i,175,(k?['人物传记','记载华佗','行医事迹']:['《伤寒杂病论》','张仲景','经验与论述'])[i],i===n-1)))+
    steps(3,n,0),
    '书签 '+n+' 处，'+(k?'史传对应个人经历。':'医书对应经验归纳。')+(k===h?'与研究问题相合。':'研究问题需要另一类资料。')+'古代记述不用于今天的个人诊断。'
  ],'核对资料性质'];
  const restraint=()=>['用一个课堂情境体会“条件变化”和“节制干预”。书架只有八格，移动入库数和整理腾出的空格数，看看何时会由有余转为不足。它是现代类比，不是老子原文。',[R('现有书册',1,8,6,'册'),R('新增书册',0,5,3,'册'),R('移到别架',0,3,1,'册')],([a,b,n])=>{
    const m=Math.min(a,n),d=a-m+b;
    return [course('现代类比 · 八格书架',d>8?'空间不足':'尚可容纳')+
      repeat(8,i=>tap(0,i+1,rect(16+41*i,54,37,64,i<a-m?teal:i<d?clay:paper,4,bronze)+
        (i<d?ruled(23+41*i,61,23,36,4,ivory):'')))+beam(14,120,328)+
      words(180,151,'转出 '+m+' 册 · 新入 '+b+' 册',298)+twoTracks(1,b,0,5,2,n,0,3),
      '原有 '+a+' 册，拟移 '+n+' 册，实际可移 '+m+' 册，新入 '+b+' 册，'+(d>8?'多出 '+(d-8)+' 册。':'还余 '+(8-d)+' 格。')+'改变条件会改变局面，节制过度干预与一概不行动要区分。'];
  },'查条件怎样改变结果'];
  const publicInterest=()=>['沿《明夷待访录》的问题线索，分清黄宗羲批评的对象和衡量政治得失的尺度，再调整展签覆盖的人数。图中的五席只表示演示资料的取样范围。',[R('论证展开',1,3,2,'层'),R('拟概括人数',1,5,4,'人'),C('证据',['只查黄宗羲','补看其他四人的书目'])],([n,k,h])=>[
    evidenceBoard('黄宗羲','观点证据仅一人')+
    archive(90,98,'《明夷待访录》',['讨论政治','批评一家之私','看天下人利害'][n-1])+
    repeat(5,i=>tap(1,i+1,rect(182+i*33,52,28,59,i===0?teal:h?tea:fog,3)+
      (i<k?dot(196+i*33,129,7,rose):'')))+
    words(263,151,h?'另见书目':'其余待查',158)+twoTracks(0,n,1,3,1,k,1,5),
    '第 '+n+' 层，拟涵盖 '+k+' 人。'+(h?'书目没有逐人提供论证。':'只见黄宗羲的材料。')+(k>1?'不能推广为其余人的共同立场。':'保留作者与问题，限制结论范围。')
  ],'核对观点范围'];
  register([
    ["history.bianque-and-medical-texts","区分扁鹊的医学记述和《黄帝内经》的文本价值","扁鹊是古代医家，相关文献记载可用于认识早期诊察经验与医者形象。《黄帝内经》汇集和整理了古代医学理论，其内容经过长期形成。两种材料提供的历史信息不同，需要核对成书背景。","统编版 · 七年级上册 · 印刷第 45 页",'classics'],
    ["history.compare-mencius-and-xunzi-within-confucianism","从同一学派的内部比较孟子和荀子的治理主张","战国时期百家争鸣，同一学派内部也各有侧重。儒家的孟子主张施行仁政、减轻百姓负担以争取民心，荀子重视礼治，主张礼法并用以维护社会秩序。","统编版 · 七年级上册 · 2022年版课标修订本印刷第41页",'scholars'],
    ["history.han-buddhism-and-daoism-transmission","区分汉代佛教传入与道教形成的历史线索","两汉时期，佛教经多方往来逐步传入中国。东汉时期，本土道教组织逐步形成。研究宗教传播可利用文字、遗存和文化交流等线索，避免把不同信仰活动归于同一来源。","统编版 · 七年级上册 · 印刷第 88 页",'traditions'],
    ["history.han-medical-works-and-memory","区分张仲景的著作和华佗的行医记述","东汉末年，张仲景总结前人和自己的经验，写成《伤寒杂病论》。华佗的行医事迹见于史传。医书保留系统论述，人物传记则记录个人经历。","统编版 · 七年级上册 · 印刷第 86 页",'doctorArchives'],
    ["history.laozi-change-and-governance","识别老子思想中的变化、节制与治理","与老子有关的道家思想重视顺应事物运行的规律，留意对立面在一定条件下转化。理解无为时，可着重辨认对强行干预和过度折腾的节制。可以用具体语境说明这两个方面。","统编版 · 七年级上册 · 印刷第 39 页",'restraint'],
    ["history.ming-qing-intellectual-arguments-and-experience","比较明清思想家的问题意识和论证","明清之际，黄宗羲在《明夷待访录》中批评君主把天下当作一家私产，提出以天下人的利害衡量政治得失。这体现了当时部分思想家对专制统治的反思。","统编版 · 七年级下册 · 印刷第 124 页",'publicInterest']
  ],{classics,scholars,traditions,doctorArchives,restraint,publicInterest});

  const witness=()=>['把普罗柯比有关战争的著述与《秘史》并列。用示意书签分开记录、转述与评论，再看另一本书能否作为独立作者的旁证。具体书签是假定练习。',[R('页内标记',1,3,2,'栏'),C('来源',['战争记述','《秘史》']),C('对照',['同作者另一本','其他来源'])],([n,k,h])=>[
    evidenceBoard('普罗柯比',h?'异源对照':'同一作者')+
    arrow(161,98,210,58+43*(n-1),h?teal:clay,2.5)+
    tap(1,1-k,archive(86,99,k?'《秘史》':'战争记述',k?'宫廷批评':'战事线索'))+
    repeat(3,i=>tap(0,i+1,lane(279,58+i*43,131,['亲见记录','转述','作者评论'][i],n===i+1)))+
    steps(3,n,0),
    (k?'宫廷批评':'战争记述')+' · '+['亲见也有观察范围。','转述要核第一来源。','评论可查作者立场。'][n-1]+(h?'异源还需检查是否互相引用。':'同作者的两本书不能视作两位独立见证人。')
  ],'区分叙述和立场'];
  const censorship=()=>['把书目记录与案件号分开核读。示例甲乙丙三部书分属收书、查禁、状态不明，再加入与文字相关的案件。只有目录能否确定作者遭遇？',[R('卷号',1,3,1,'号'),C('卷宗',['仅有目录','另有乙案文书']),C('查证',['出版控制','作者因文获罪'])],([n,k,h])=>[
    evidenceBoard('清代文化控制',h?'查案件':'查书目')+
    repeat(3,i=>tap(0,i+1,books(61+i*119,87,5,1.18)+lane(61+i*119,118,107,['甲 · 收录','乙 · 查禁','丙 · 待核'][i],i===n-1)))+
    tap(1,1-k,tag(180,150,k?'乙案 · 因文字获罪':'案卷未附',196,k?peach:paper))+steps(3,n,0),
    '第 '+n+' 卷，'+(k?'有乙案文书。':'缺案卷。')+(h?(k&&n===2?'有同号案件支持判断。':'书目不能替代相应案件证据。'):['收录与查禁是不同处置。','查禁可查出版控制。','未见记录不说明没有限制。'][n-1])
  ],'核对处置对象'];
  const titles=()=>['把唐代两次称号记录转成关系箭头。拖动称号沿线移动，起点要对应尊奉者或册封者。切到另一条史料，检查箭头方向为何改变。',[C('称号',['天可汗','怀仁可汗']),C('箭头',['向左','向右']),R('进度',0,4,2,'格')],([k,h,n])=>[
    course('唐代称号',k?'册封':'尊奉')+
    lane(82,64,147,k?'唐玄宗':'唐太宗',!h)+lane(274,64,152,k?'骨力裴罗':'各族首领',h)+
    trackRoad(h?81:279,100,h?279:81,100,n,4)+
    tap(1,1-h,tag(81+49.5*(h?n:4-n),141,k?'怀仁可汗':'天可汗',123,sand))+steps(5,n,2,0),
    '第 '+n+' 格，'+(k?'怀仁可汗':'天可汗')+'朝'+(h?'右':'左')+'。'+(n<4?'追踪到接收者。':k===h?'与材料的授受方向相符。':'发起者和接受者颠倒了。')
  ],'核对授受方向'];
  const debates=()=>['把两位唐代作者的材料分解成问题、讨论角度和可支持范围。扩大结论圈，检查一份作者材料能否涵盖同时代的所有人。外圈只表示主张范围。',[C('文集',['韩愈','柳宗元']),R('结论范围',1,3,2,'圈'),C('线索',['问题','讨论角度'])],([k,n,h])=>[
    course('唐代思想争论',k?'柳宗元':'韩愈')+
    tap(2,1-h,archive(89,99,h?'讨论角度':'议题',k?(h?'自然与历史':'社会问题'):(h?'儒学立场':'秩序与佛教')))+
    repeat(3,i=>dot(263,101,54-i*16,i===3-n?sand:paper,bronze,1.4))+young(263,111,.57)+
    steps(3,n,1),
    (k?'柳宗元':'韩愈')+'，'+(h?'核讨论角度。':'核具体问题。')+['本人的论证要落实到文本。','扩大到同一群体还需其他人的材料。','不能把单人论述推广到所有唐人。'][n-1]
  ],'核对谁的主张'];
  const materia=()=>['追踪唐代知识整理工作的署名、主持者和传抄。移动栏目光标，比较个人著述与政府主持编纂两种来源。仅用于古籍编纂史。',[R('原始栏目',1,3,2,'栏'),C('编纂线',['孙思邈','政府主持']),C('署名凭证',['未附','附主持者记录'])],([n,k,h])=>[
    evidenceBoard('唐代知识整理',h?'有编者资料':'主持者待核')+
    tap(1,1-k,archive(82,99,k?'《新修本草》':'《千金方》',k?'药物知识':'经验整理'))+
    repeat(3,i=>tap(0,i+1,lane(254,60+i*41,160,['书题',h?k?'官方主持':'个人著述':'编者待查','后世抄本'][i],i===n-1)))+
    steps(3,n,0),
    '栏目 '+n+'，'+(k?'查官修。':'查个人整理。')+(h?'主持者记录可查编纂身份。':'不能只靠题名认定编者。')+'后世抄本可以讨论传播，不能用于个人健康判断。'
  ],'核对编者与传本'];
  const northern=()=>['北魏孝文帝改革后，怎样把都城、官场规定与日常交往分别落图？查看改革线索，再打开虚构的三组生活资料。图标表示记录类型，不能用来推算普及比例。',[R('追踪措施',1,3,1,'项'),C('日常材料',['只看规定','另有民间记录']),C('观察对象',['官场','民间'])],([n,k,h])=>[
    course('北魏 · 迁都洛阳以后',h?'民间生活':'官场措施')+
    gate(75,96,1.19)+lane(73,145,113,['语言','衣着','姓氏'][n-1],!h)+
    repeat(3,j=>tap(1,1-k,fade(k?1:.3,young(183+62*j,109,1.1,[teal,clay,slate][j]))))+
    lane(248,145,172,k?'多样生活记录':'民间资料待核',h)+steps(3,n,0),
    ['语言','衣着','姓氏'][n-1]+'。'+(k?'有不同生活记录。':'缺民间资料。')+(h?'官场规定不能直接推出民间人人一致。':'政策材料可以查改革方向，执行状况另核。')
  ],'核对政策与生活'];
  register([
    ["history.nine-upper-choose-between-two-works-by-procopius-using-what-each-could-witness","对照普罗柯比两部著作，按问题选择材料并保留局限","普罗柯比生活在查士丁尼时代，既记录战争，也在《秘史》中批评宫廷人物。亲历者也有自己的立场，使用他的作品要区别所见、转述和评论，并与其他作者或官方文书对读。","统编版 · 九年级上册 · 印刷第50页",'witness'],
    ["history.qing-literary-inquisition-and-book-control","从案件和目录区分文字狱与出版控制","清代一些作者因文字内容被指触犯统治而遭查办，形成文字狱。清廷还实施书籍审查，既组织编纂典籍，也曾对不合统治要求的作品查禁。研究文化控制可以对照案件记录、收书与禁毁目录。","统编版 · 七年级下册 · 印刷第 111 页",'censorship'],
    ["history.tang-honors-recipients","给唐代尊号与册封称号找对人物","唐太宗得到许多民族首领拥戴，被尊为天可汗。唐玄宗则册封回纥首领骨力裴罗为怀仁可汗。两件事中，尊奉或册封的方向恰好不同。","统编版 · 七年级下册 · 印刷第27页",'titles'],
    ["history.tang-intellectual-debates-texts","对照韩愈与柳宗元的材料认识唐代思想争论","唐代佛教传播较广，也引发政治与思想层面的讨论。韩愈从儒学立场讨论社会秩序与佛教，柳宗元等人讨论自然、历史变化与社会问题。读到不同主张，应先辨认作者论证的具体问题，再联系历史语境。","统编版 · 七年级下册 · 印刷第 39 页",'debates'],
    ["history.tang-medical-knowledge-classification","比较孙思邈医书与官修本草的历史作用","唐代孙思邈的《千金方》等著述整理医学经验。唐朝还组织编纂《新修本草》，是由政府主持整理药物知识的典型例子。史料可用于认识知识如何编写、分类和流传。","统编版 · 七年级下册 · 印刷第 38 页",'materia'],
    ["history.xiaowen-reform-and-cultural-exchange","用北魏改革与日常材料说明交往交融","北魏统一北方后，孝文帝迁都洛阳，推行说汉语、穿汉服、改汉姓等措施，鼓励鲜卑贵族与汉族士族通婚。这些改革促进了北方各族的交往交融。","统编版 · 七年级上册 · 印刷第 111 页",'northern']
  ],{witness,censorship,titles,debates,materia,northern});

  const paddies=(x,y,n,w=42,h=44)=>repeat(n,j=>place(x+j*w,y,rect(0,0,w-2,h,grass,2,forest)+
    repeat(3,i=>line(4,7+i*10,w-6,13+i*10,leaf,2))));
  const cooperative=()=>['把三户农户或三家手工作坊放入同一张示意图。逐个接入共用农具或共同采购的记录，核查组织变化。数量为课堂设定，不代表实际合作社规模。',[R('已接入',0,3,2,'户'),C('行业',['农业','手工业']),C('观察',['个体记录','协作关系'],1)],([n,k,h])=>[
    course('20 世纪 50 年代',k?'手工业':'农业')+
    repeat(3,i=>{
      const x=62+118*i;
      return tap(0,i+1,(i<n&&h?line(x,101,180,143,teal,3):'')+
        (k?loom(x,77):house(x,77,.91)+paddies(x-25,78,1,52,31)));
    })+tap(2,1-h,tag(180,143,h?(k?'共同采购':'共用农具'):'分户档案',164,mint))+steps(4,n,0,0),
    (k?'手工业者':'农户')+'，设 '+n+' 户参与。'+(h?n>1?'图上线条表示不同户发生协作。':'还未展示多户共同活动。':'只见个体信息。')+'取得土地与加入生产合作组织要分开说明。'
  ],'比较参加者与协作'];
  const landPicture=()=>['一张示意图表现宣传，另一张表现田间立界。点击切换画面，再尝试用照片统计全村四户分地面积。拖动登记册页数，哪些面积有了可追溯的记录？',[C('照片内容',['宣传','田间立界'],1),R('登记册覆盖',0,4,2,'户'),C('统计对象',['照片所见','全村面积'])],([k,n,h])=>{
    const units=[3,4,2,5];
    return [course(k?'田间界标':'宣传资料',h?'全村':'画面')+
      tap(0,1-k,k?paddies(14,79,4,42,47)+young(82,107,.87)+line(114,58,114,105,earth,4)+rect(112,56,33,17,clay,1):
        scroll(23,51,134,88)+words(90,79,'土地法大纲',116)+ruled(33,96,112,33,4))+
      repeat(4,i=>tap(1,i+1,lane(267,54+i*31,145,label(i)+(i<n?' · '+units[i]+' 格':' · 待补'),i<n)))+steps(5,n,1,0),
      (k?'画面能见界标。':'画面能见宣传。')+'有 '+n+' 户记录，合计 '+sum(units.slice(0,n))+' 格。'+(h?n<4?'缺户不能报全村总面积。':'已含示例四户。':'面积数字来自登记册，不能从画面估出。')];
  },'区分宣传与分地'];
  const laborRecord=()=>['对照工业社会中的工人处境、抗争形式与改革构想。沿一例假设作坊记录查看事件先后，再加入合作设想。先后发生是否足以解释全部工人的主张？',[R('作坊记录',1,3,2,'段'),C('所见行动',['停工','破坏机器']),C('思想资料',['未附','另有合作构想'])],([n,k,h])=>[
    course('工业社会 · 模拟作坊',h?'附构想':'活动记录')+
    mill(64,87,1.27)+repeat(3,i=>tap(0,i+1,lane(249,59+43*i,176,['收入下降',k?'破坏机器':'停工','后来裁员'][i],i<n)))+
    tap(2,1-h,tag(76,143,h?'合作设想':'观点待查',134,h?mint:paper))+steps(3,n,0),
    '第 '+n+' 段，行动栏选'+(k?'破坏机器。':'停工。')+(h?'合作构想属于另外的思想资料。':'缺少当事人主张。')+'不能从一例行动推出所有工人都持同一看法。'
  ],'区分行动与主张'];
  const contract=()=>['在虚构村庄的六块地上分配经营责任。移动田界，让甲乙两户承担的块数改变，再切换到土地所有权层。用小岗村与后来推广记录，核对时间和范围。',[R('甲户负责',1,5,3,'块'),C('土地层',['集体所有','分户经营'],1),C('材料范围',['小岗村探索','后来推广'])],([n,k,h])=>[
    course(h?'后来推广':'1978 年前后小岗村',k?'经营责任':'所有权')+
    repeat(6,i=>tap(0,Math.min(5,i+1),rect(19+54*i,53,52,73,k?i<n?grass:tea:mint,3,slate)+
      repeat(5,j=>line(23+i*54,60+j*12,66+i*54,69+j*12,forest,1.5))))+
    drag(0,line(18+54*n,44,18+54*n,133,rose,3),54)+
    tap(1,1-k,tag(180,146,k?'甲 '+n+' 块 · 乙 '+(6-n)+' 块':'村集体所有',227,ivory))+steps(5,n,0),
    '示例中甲经营 '+n+' 块，乙 '+(6-n)+' 块。'+(k?'责任和生产经营落实到户。':'地块仍属集体。')+(h?'全国推广情况需查后续汇总。':'小岗村个案不代表全国当时比例。')
  ],'核对所有与经营'];
  const cultivationArea=()=>['用两期假设地块检验扩大垦地与提高单产之间的区别。前期 4 块田，每块 5 份。调节后期面积和单产，能否让总产增加而单产下降？数据不代表苏联实际产量。',[R('后期面积',2,8,6,'块'),R('后期单产',2,8,4,'份'),C('焦点',['总产','单产'])],([a,b,h])=>[
    course('农业变化 · 两期示例',h?'按每块比较':'按总量比较')+
    repeat(2,i=>{
      const area=i?a:4,yieldPerBlock=i?b:5;
      return tap(2,1-h,repeat(area,j=>rect(18+i*172+19*j,48,18,78,grass,1,slate)+
        repeat(yieldPerBlock,v=>oval(27+i*172+19*j,119-v*9,6,3,bronze)))+
        words(92+172*i,151,(i?'后期 ':'前期 ')+(h?yieldPerBlock:area*yieldPerBlock)+' 份',142));
    })+twoTracks(0,a,2,8,1,b,2,8),
    '后期 '+a+' × '+b+' = '+a*b+' 份。'+(h?'单产'+(b===5?'相同。':b<5?'下降。':'上升。'):'总产'+(a*b===20?'相同。':a*b<20?'下降。':'上升。'))+'垦地面积不能代替单产或其他改革成效。'
  ],'分开面积与单产'];
  const landTax=()=>['从 1871 年废藩置县的行政关系图切到后来的地税资料。示例前期交纳 8 格，移动后期记录。缺少负担数据时，能否由行政区名称推算税款？',[R('档案阶段',1,3,2,'段'),R('后期税额',5,12,9,'格'),C('税簿',['不附','另有同户凭证'])],([n,k,h])=>[
    course('明治国家建设',['废藩置县','地价评定','货币税簿'][n-1])+
    gate(81,73,.79)+repeat(3,i=>line(81,93,33+i*47,123,slate,2)+tag(33+i*47,135,'县',41,mint))+
    tap(2,1-h,panel(178,49,168,102)+words(261,73,n===1?'行政资料':'地税资料',152)+
      stripe(193,85,n===3&&h?8:0,12,137,bronze,15)+stripe(193,113,n===3&&h?k:0,12,137,teal,15))+
    twoTracks(0,n,1,3,1,k,5,12),
    '第 '+n+' 段，后期设 '+k+' 格。'+(h?'选取同户税簿。':'无税簿。')+(n===3&&h?'前期 8 格，后期'+(k===8?'相同。':k<8?'减少。':'增加。'):'行政设置或地价资料不足以判断税负增减。')
  ],'查行政与财政依据'];
  register([
    ["history.agriculture-and-handicrafts-cooperative-organization","比较农业和手工业合作化的对象及组织形式","土地改革后，农业生产以农户经营为主。20世纪50年代，农业合作化逐步发展，各类生产互助与合作组织先后出现。手工业者也陆续参加手工业生产合作社。分析变化应查参加者、生产资料及经营规则。","统编版 · 八年级下册 · 印刷第 22 页",'cooperative'],
    ["history.china-modern-ledger-boundary","用照片和文字分别核查土改宣传与分地","书页将宣传土地法大纲和农民在地里插界标的照片放在一起。","统编版 · 八年级上册 · 教材第 127 页",'landPicture'],
    ["history.early-socialist-proposals-and-machine-breaking","区分早期社会主义构想与工人针对直接处境的抗争","早期社会主义者批评工业社会的不平等，提出合作或公有等不同设想。一些工人面对失业和收入恶化，曾破坏机器或开展罢工。政治设想、抗争形式和对困难原因的分析应分别阅读。","统编版 · 九年级上册 · 印刷第 111 页",'laborRecord'],
    ["history.household-responsibility-system-and-collective-land","从小岗村合同理解家庭联产承包责任制","1978年前后，安徽凤阳小岗村等地探索把生产责任落实到农户。20世纪80年代初，家庭联产承包责任制逐步推广。土地仍为集体所有，农户按承包安排生产经营并承担相应责任。随着农村改革推进，乡镇企业也为农村就业和经营提供了新渠道。","统编版 · 八年级下册 · 印刷第 57 页",'contract'],
    ["history.khrushchev-reform-and-soviet-planning-adjustment","用农业、企业和政治材料分析赫鲁晓夫改革的方向与限度","赫鲁晓夫执政时期，苏联提高部分农产品的收购价格，组织大规模垦荒，试图提高农业产量。扩大播种面积能影响总产量，单位面积产量还取决于土壤、气候和耕作条件。","统编版（2018年审定） · 九年级下册 · 印刷第 84 页",'cultivationArea'],
    ["history.meiji-prefectures-and-land-tax-reform","从废藩置县与地税资料辨认明治国家建设的不同措施","1871年明治政府废藩置县，加强中央对地方的控制。其后的地税改革涉及确认土地权属、评定地价及以货币纳税。行政设置的变化和财政来源的变化可分别检验。","统编版（2018年审定） · 九年级下册 · 印刷第 15 页",'landTax']
  ],{cooperative,landPicture,laborRecord,contract,cultivationArea,landTax});

  const independence=()=>['在关系图里，先看外部殖民统治的变化，再看国内制度变化。把拉丁美洲多地独立与俄国改革并列，检查断开的究竟是哪一条线。圆点只表示关系端点。',[C('材料',['拉丁美洲多地','俄国改革']),R('观察节点',1,3,2,'处'),C('焦点',['外部统治','国内制度'])],([k,n,h])=>[
    course(k?'俄国 · 废除农奴制':'拉美多地 · 摆脱西班牙殖民统治')+
    repeat(2,i=>tap(2,i,fade(i===h?1:.45,
      tag(69,71+i*58,['殖民统治','农奴制'][i],113,ivory)+
      line(126,71+i*58,i===k?236-(n-1)*37:236,71+i*58,clay,4)+
      tag(290,71+i*58,i?'国内关系':'殖民地',118,mint))))+steps(3,n,1),
    '第 '+n+' 处，'+(k?'俄国改革':'拉美独立')+(k===h?'与关注的关系对应。':'主要改变的不是这一层关系。')+'未变化的图线是另一地区的参考材料。'
  ],'核对发生变化的关系'];
  const peter=()=>['把彼得一世改革的军队与行政、工场、海上联系逐层加入图中。对照农奴制记录，观察增加船只或工场资料能否直接说明农奴获得自由。',[R('展开项目',1,3,2,'项'),R('船模图例',1,3,2,'件'),C('制度资料',['未查','附农奴制记录'])],([n,k,h])=>[
    course('彼得一世改革 · 资料层',h?'制度另查':'项目图')+
    gate(57,88,1.05)+fade(n>=2?1:.22,mill(169,85,1.1))+
    fade(n>=3?1:.26,repeat(k,j=>barge(251+32*j,99,.57)))+
    lane(180,143,298,h?'农奴制仍延续':'农奴身份待核',h)+twoTracks(0,n,1,3,1,k,1,3),
    '已展开 '+n+' 项，船模设 '+k+' 件。'+(h?'另有制度延续的记录。':'项目图不能代替农奴身份记录。')+'图例数量没有统计意义。'
  ],'区分项目与制度'];
  const continuity=()=>['同步推进商鞅个人经历与秦国新法两条记录。把“人物去世”节点放在中央，再逐步补上后来执行土地登记与奖赏军功的规则。',[R('时间窗',1,3,2,'段'),C('核对制度',['田地登记','军功奖赏']),C('补充材料',['仅人物记述','附后来同类执行记录'])],([n,k,h])=>[
    course('商鞅与新法',['变法','人物去世','去世以后'][n-1])+
    words(48,78,'人物',68)+words(48,132,'制度',68)+
    line(92,73,201,73,clay,5)+line(92,126,201,126,teal,5)+
    line(201,126,316,126,h?teal:sea,5,h?'':'5 5')+
    repeat(3,i=>station(92+112*i,126,i+1<=n))+line(92+(n-1)*112,47,92+(n-1)*112,150,plum,2)+
    tap(1,1-k,tag(279,69,k?'军功奖赏':'田地登记',118,ivory))+steps(3,n,0),
    '第 '+n+' 段，查'+(k?'军功奖赏。':'田地登记。')+(h?'有后来执行资料，可核对具体规则。':'人物经历不足以判断该项制度是否停止。')
  ],'核对两条时间线'];
  const regionsCount=()=>['核对教材政策地图的两种行政层级。每个大框代表一个省级地域，小格是另列的地市级行政区。试着把小格扩成整省，判断为何会误读延边的图例。图形不表示行政边界。',[R('地市级条目',1,3,3,'项'),C('图例处理',['保留地市范围','错误扩成整省']),C('政策线',['区域协调','科教发展'])],([n,k,h])=>[
    course(h?'科教主题 · 需要另查':'西部大开发','范围示意')+
    repeat(12,i=>rect(13+i%6*34,55+Math.floor(i/6)*44,30,40,teal,3))+
    repeat(3,j=>tap(0,j+1,rect(237,46+37*j,103,32,j<n&&k?clay:paper,3,bronze)+
      rect(243,51+37*j,25,22,j<n?clay:fog,1)))+
    steps(3,n,0),
    (h?'科教主题要另找相应政策。':'区域协调主题。')+'12 个省级地域，另选 '+n+' 个地市级条目。'+(k?'整框着色扩大范围。':'小格只对应相关地市，不能合写省级总数。')
  ],'按图例区分层级'];
  const dam=()=>['模拟两类苏联史料。水电站建设图表现工业工程，农业政策影响需要同地持续记录。逐年展开一组虚构农业指数，比较只看一年与连续多年的结论。',[R('统计年数',1,5,2,'年'),C('记录范围',['同地同指标','地点有更换']),C('资料',['只有工程图','附农业表'],1)],([n,k,h])=>[
    course('工业与农业 · 模拟对照',k?'地点不同':'同一地点',ice)+
    rect(10,76,155,78,water)+path('M35 57H130L157 143H13Z',steel,slate)+
    repeat(4,i=>rect(32+28*i,98,19,52,blue,4))+
    tap(2,1-h,panel(180,49,169,106)+
      (h?repeat(n,i=>rect(195+i*30,144-[51,51,54,63,80][i],20,[51,51,54,63,80][i],k&&i>1?clay:teal,2)):words(264,106,'农业记录待查',150)))+
    steps(5,n,0),
    '选 '+n+' 年，'+(k?'地点有变化。':'同地同指标。')+(!h?'工业图不能直接证明农业结果。':n<=2?'短期记录不足以判断长期趋势。':k?'跨地拼接不能代表一地。':'示例后段增长，不能概括为一直停滞。')
  ],'查长期变化的证据'];
  const renaissance=()=>['在佛罗伦萨的两条材料线上追踪工商业与文化活动。加入商人资助记录，再展开意大利以外地区的后续传播。示意箭头表达联系，不能推定具体的起始日。',[R('相对进程',1,3,2,'段'),C('资料',['同一时期','另有资助记录']),C('聚焦',['经济','文化'])],([n,h,k])=>[
    course('约 14 世纪前后',k?'文化线索':'经济线索')+
    tap(2,0,fade(k?.47:1,oldCoin(58,88,.76)))+
    tap(2,1,fade(n===1?.25:k?1:.55,hall(180,88,1)))+
    (h&&n>1?arrow(98,85,133,85,teal,3):'')+
    fade(n===3?1:.23,arrow(225,83,269,83,clay)+books(303,97,6))+
    words(180,147,n===3?'后来向其他地区传播':'佛罗伦萨 · 工商业与艺术',300)+steps(3,n,0),
    '进程 '+n+'，'+(k?'查作品活动。':'查商业活动。')+(h?'有资助记录支持一项联系。':'共时本身不能证明因果。')+'不能把后来传播改写成全欧洲同日发生。'
  ],'核查联系与传播'];
  const programmes=()=>['展开太平天国两份文件的关注点。从文本、地方执行到可观察结果逐层核对。地方记录均为教学假设，不据此认定真实执行情况。',[C('文本',['《天朝田亩制度》','《资政新篇》']),R('档案层',1,3,2,'层'),C('地方材料',['未找到','有执行记录'])],([k,n,h])=>[
    evidenceBoard(k?'《资政新篇》':'《天朝田亩制度》',h?'有模拟执行单':'只有主张')+
    (k?mill(70,96,1.35):paddies(15,77,3,40,49))+
    line(172,59,172,139,sea,2,'4 4')+repeat(3,i=>tap(1,i+1,station(172,59+40*i,i===n-1)+lane(266,59+40*i,150,[k?'发展工商业':'土地分配',h?'执行记录':'执行待查','成效待查'][i],i===n-1)))+
    steps(3,n,1),
    '第 '+n+' 层，'+(k?'工商业':'土地')+'主张。'+(h?'题设有模拟执行单，不能代替真实史料。':'文字存在不代表地方已经执行。')+'执行和成效仍需不同证据。'
  ],'追查执行材料'];
  register([
    ["history.nineteenth-parallel-themes","按问题分清民族独立与国内制度变革","单元导语并列殖民地反抗和俄、美、日资本主义发展两条线索。","统编版（2018年审定） · 九年级下册 · 印刷第1页",'independence'],
    ["history.peter-one-state-led-reform-and-serfdom-continuity","比较彼得一世的改革项目和仍延续的农奴制","17世纪末至18世纪初，彼得一世引进部分西欧技术和制度经验，改革军队、行政并发展工场与海上联系。相关措施强化国家动员能力，但农奴制和沙皇统治仍延续。","统编版（2018年审定） · 九年级下册 · 印刷第 6 页",'peter'],
    ["history.reformer-versus-policy","区分变法主持者的个人遭遇与新法存续","商鞅变法有利于秦国发展生产、增强军力。商鞅死后，秦国仍沿用新法。判断具体措施是否延续，可看后来登记田地、奖赏军功时采用的规则。","统编版 · 七年级上册 · 印刷第38页",'continuity'],
    ["history.regional-development-and-science-strategy-at-century-turn","比较科教兴国与西部大开发的目标和政策证据","实施西部大开发战略旨在促进区域协调发展。除西部省区市外，延边朝鲜族自治州等地也参照享受相关政策。自治州适用一项政策，范围只及该州。","统编版 · 八年级下册 · 印刷第 80 页",'regionsCount'],
    ["history.separate-industrial-project-evidence-from-household-agricultural-outcome-records","区分水电站建设图和农业制度结果各能证明什么","本页并置一五时期的工业项目图、施行农业集体化及其对农村的影响。","统编历史（五四学制·2019年审定教材） · 世界历史第二册 · 印刷第 49 页",'dam'],
    ["history.separate-near-modern-economic-cultural-starts","区分同一时期的生产变化与思想文化变化","14世纪前后，意大利佛罗伦萨等城市工商业兴盛，富裕商人等资助艺术活动。文艺复兴率先在意大利兴起，后来才传播到欧洲其他地区。","统编版 · 九年级上册 · 印刷第 68 页",'renaissance'],
    ["history.taiping-land-program-and-economic-reform-texts","比较《天朝田亩制度》和《资政新篇》关注的问题","《天朝田亩制度》提出按一定办法分配土地等主张，反映部分农民对改变土地关系的要求。洪仁玕提出《资政新篇》，包含发展工商业等近代改革设想。文本存在说明有相应主张，是否实行需核对执行材料。","统编版 · 八年级上册 · 印刷第 17 页",'programmes']
  ],{independence,peter,continuity,regionsCount,dam,renaissance,programmes});

  const sections=()=>['对照南北地区的三类资料。移动观察窗，检查“增长”“部分地区”和“所有”三种范围。再指向西部新领地的制度争论。图标仅分栏，不表示实际疆界或人口数量。',[R('展开材料',1,3,2,'类'),C('范围',['保留限定','扩大到所有']),C('追踪',['地区经济','西部争论'])],([n,k,h])=>[
    course('美国内战前',h?'新领地争论':'经济变化')+
    tap(2,1-h,n===1?repeat(2,i=>repeat(3,j=>young(48+180*i+j*41,93,.84,i?slate:teal))):
      n===2?mill(89,78,1.2)+paddies(199,66,3,44,38):tag(180,73,'争论 · 新领地是否允许奴隶制',298,ivory))+
    lane(92,130,147,n===1?'北部人口材料':k?'北部只有工业':'北部工业增长',!h)+
    lane(265,130,170,n===1?'南部人口材料':k?'南部全是种植园':'南部部分地区',!h)+
    stripe(44,150,n,3,272,h?plum:teal,9)+steps(3,n,0),
    ['人口资料','再看生产资料','再核对政治文本'][n-1]+'。'+(k?'扩大了材料范围。':'保留地区差别。')+(h?'新领地争论的焦点在是否允许奴隶制。':'不能凭北部工业增长就否认当地也有农业。')
  ],'限制概括范围'];
  const levies=()=>['明代改革练习账。原来三项赋役折为 3、4、5 格，比较归并后的总额。把另一张进度单切进来，分辨它考核的是政务办理还是征收。假设数字不代表实际税额。',[R('归并后总额',6,18,12,'格'),R('完成事项',0,5,3,'件'),C('核对',['一条鞭法','考成办法'])],([n,k,h])=>[
    course('张居正改革',h?'政务进度':'赋役整理')+
    fade(h?.39:1,repeat(3,i=>rect(18+31*i,93-8*(i+3),26,8*(i+3),[teal,blue,clay][i],2))+
      arrow(121,70,165,70)+stripe(177,60,n,18,163,bronze,23))+
    tap(2,1-h,fade(h?1:.5,words(80,136,'已办 '+k+' / 5',132)+stripe(166,117,k,5,170,teal,25)))+
    twoTracks(0,n,6,18,1,k,0,5),
    '三项共 12 格，归并为 '+n+' 格，'+(n===12?'总额未降。':n<12?'总额下降。':'总额增加。')+'已办 '+k+' 项。'+(h?'考成看按期办结情况。':'税目减少不决定总额。')
  ],'分开税目与实额'];
  const polis=()=>['切换城邦和观察问题。把资料层从一个制度扩到两地，核对城邦间的差异。人物和席位是图例，不表示人口比例。',[C('观察',['议事组织','社会训练']),R('已查城邦',1,2,1,'处'),C('起点',['雅典','斯巴达'])],([k,n,h])=>[
    course('希腊城邦','查'+(k?'社会训练':'议事组织'))+
    repeat(2,i=>tap(2,i,fade(i===h||n===2?1:.24,
      (i===0?hall(91,82,.96):tower(270,84,1.52))+
      tag(91+177*i,122,i?'斯巴达':'雅典',149,paper)+
      words(91+177*i,158,(k?['本条待查','重视军事训练']:['公民大会议事','国王与长老会议'])[i],145))))+
    steps(2,n,1),
    '从'+(h?'斯巴达':'雅典')+'查 '+n+' 处，'+(k?'训练资料属于社会生活。':'议事机构可比较治理方式。')+'单一城邦的制度不能代表全部城邦。'
  ],'查同一比较维度'];
  const institution=()=>['沿新中国国防建设档案的相对时序检查机构、交接与工业资料。只核史料类别，不推测具体装备能力或数量。',[R('时序',1,2,1,'段'),C('凭证',['挂牌合影','组织文书','交接记录']),C('产业材料',['未附','附部分工业统计'])],([n,k,h])=>[
    course(n===1?'新中国成立前后':'1966 年','公开历史记录')+
    tap(1,(k+1)%3,archive(85,99,['合影','组织文书','交接记录'][k],n===1?'海军与空军':'专门部队组建'))+
    tap(2,1-h,fade(h?1:.3,mill(263,86,1.33))+words(264,146,h?'部分统计':'工业资料待查',139))+
    steps(2,n,0),
    '第 '+n+' 段，'+['合影可见挂牌场景。','文书可以核机构设立。','交接单可核所列交接事项。'][k]+(h?'部分工业统计只能按范围引用。':'缺工业资料。')+'不能断言所有装备都已自主制造。'
  ],'分辨不同进展'];
  const supplies=()=>['在抗美援朝展览的模拟目录里，逐期翻查国内支援档案，区分筹集、发出和接收。打开前线记载，检查两类贡献是否分别有材料。期次只表示示意档案跨度。',[R('查阅期次',1,4,2,'期'),C('资料范围',['仅当期','累计前期']),C('另附',['未附','前线事迹'],1)],([n,k,h])=>[
    course('国内支援与前线事迹','第 '+n+' 期')+
    repeat(4,j=>tap(0,j+1,fade((k?j<n:j===n-1)?1:.23,place(49+j*87,91,pageIcon(0,0,['筹集','发出','接收','又一批'][j],ivory),.86))))+
    tap(2,1-h,tag(180,146,h?'另附志愿军事迹':'前线资料待查',229,h?mint:fog))+
    steps(4,n,0),
    '第 '+n+' 期，'+(k?'合看 '+n+' 期。':'只看当期。')+(h?'另有前线事迹可并列。':'后方资料不能代替作战事迹。')+'说明持续支援还要有多期相连的证据。'
  ],'查材料涵盖时段'];
  const resolution=()=>['比较两种议事机制。在国联须一致同意的示例中加入反对意见，再看联合国安理会实质事项出现常任理事国反对票的情况。其余票均设为赞成，只模拟这一约束。',[C('机制',['国联一致同意','安理会实质事项']),R('指定反对票',0,3,1,'票'),C('后续',['未查执行','另附行动记录'])],([k,n,h])=>[
    course(k?'联合国安理会':'国际联盟',k?'只看常任理事国反对票':'须一致的示例')+
    hall(80,88,1.04)+repeat(3,j=>tap(1,j+1,dot(183+j*61,84,21,j<n?peach:mint,j<n?clay:forest)+
      words(183+j*61,89,j<n?'反对':'赞成',34)))+
    tap(2,1-h,tag(180,145,h?'另查行动 · 需关联编号':'执行情况未附',256,ivory))+steps(4,n,1,0),
    '图中三票是局部记录。'+(k?'常任理事国':'须一致的参与方')+'有 '+n+' 票反对，'+(n?'该条件未满足。':'此项约束满足。')+(h?'行动资料另核来源和授权，不能自动归入本案。':'通过文本不证明已执行。')
  ],'分开通过与实际行动'];
  const indexTerms=()=>['移动译名查阅窗，先看英文末词，再展开全称、中文名称和持续活动资料。能否只凭一个词把会议当作持续运作的机构？',[R('索引行',1,3,2,'行'),R('展开程度',1,3,2,'层'),C('附页',['单次记录','跨期材料'])],([n,r,h])=>{
    const a=['World Trade Organization','Bandung Conference','European Union'][n-1];
    return [course('译名与机构',h?'跨期核查':'单次核查')+
      repeat(3,i=>tap(0,i+1,station(32,61+40*i,n===i+1)))+
      tap(1,r%3+1,tag(199,69,r>1?a:a.split(' ').at(-1),279,mint)+
        tag(199,118,r===3?['世界贸易组织','万隆会议','欧洲联盟'][n-1]:'中文名待查',276,ivory))+
      twoTracks(0,n,1,3,1,r,1,3),
      '第 '+n+' 行，第 '+r+' 层。'+(h?'跨期材料需核对机构是否相同。':'单次记录不能证明长期运行。')+(r<3?'先查全称与中文对应。':n===2?'这是一次会议。':'这是组织名称。')];
  },'核对译名与持续性'];
  register([
    ["history.us-sectional-slavery-and-western-expansion-dispute","用人口、生产与政治文件解释美国内战前的奴隶制争端","美国北部工业增长，南部部分地区依靠奴隶劳动和种植园出口。西部扩张引发新领地是否允许奴隶制的争论。地区差别与权利冲突应由人口、经济和政治文本交叉核查。","统编版（2018年审定） · 九年级下册 · 印刷第 11 页",'sections'],
    ["history.zhang-juzheng-reform-office-and-taxes","区分张居正改革中的官员考核与赋役调整","明万历初年，张居正主持改革。考成办法用于督促官员完成政务，一条鞭法等措施整理赋役征收。分析改革成效可分别查办理事项、地方赋税与财政变化，还要考虑执行范围和持续时间。","统编版 · 七年级下册 · 印刷第 97 页",'levies'],
    ["history.athens-sparta-and-political-diversity","比较雅典与斯巴达的治理特点和社会结构","古希腊各城邦的治理方式各有特点。雅典公民可在公民大会参与议事，斯巴达设有国王和长老会议，重视军事训练。","统编版 · 九年级上册 · 印刷第 26 页",'polis'],
    ["history.early-defense-modernization-and-service-organization","用组织与装备记录理解新中国国防现代化起步","新中国成立前后，人民解放军海军、空军建设逐步展开，1966年组建专门的导弹部队。我国还逐渐发展国防科研和工业。研究国防现代化起步，可以分别用组织文书、公开的装备交接记录和工业统计确认阶段性变化。","统编版 · 八年级下册 · 印刷第 45 页",'institution'],
    ["history.korean-war-public-support-and-historical-effects","辨认志愿军事迹、国内支援与抗美援朝的历史作用","抗美援朝期间，中国人民志愿军在前线作战，国内民众通过捐献物资、参加医疗救护等方式支援前线。分期记录药品的筹集和运送，可以了解后方怎样维持供应。","统编版 · 八年级下册 · 印刷第 14 页",'supplies'],
    ["history.league-of-nations-and-un-collective-security-comparison","对照国联与联合国如何议事并组织国际合作","一战后的国际联盟通常要求重大决定获得一致同意，制止侵略的能力受到限制。二战后联合国赋予安理会维护国际和平与安全的主要责任。安理会实质性事项的表决受常任理事国否决权制约。","统编版（2018年审定） · 九年级下册 · 印刷第 93 页",'resolution'],
    ["history.lookup-organization","在译名续表中区分组织名称与会议名称","英文译名中的Organization、Union和Conference等词可辅助判断对象类别，具体历史含义还要核对中文名称。万隆会议体现亚非国家交流合作，欧盟的持续运作可用不同时期的机构文件和共同政策记录说明。","统编历史（五四学制·2019年审定教材） · 世界历史第二册 · 印刷第 112 页",'indexTerms']
  ],{sections,levies,polis,institution,supplies,resolution,indexTerms});

  const alignment=()=>['把英、美、法三国档案对齐。先移动国家索引，再移动文件窗与问题窗。示意交叉线连接当前三项，全部对应时变为绿色。',[R('国家行',1,3,2,'行'),R('文件行',1,3,1,'行'),R('制度问题行',1,3,3,'行')],([a,b,c])=>{
    const y=i=>34+39*i,fit=a===b&&b===c;
    return [course('近代文件对读',fit?'三项对应':'逐栏查证')+
      line(56,y(a),132,y(b),a===b?teal:clay,3)+line(198,y(b),241,y(c),b===c?teal:clay,3)+
      repeat(3,i=>tap(0,i+1,lane(41,y(i+1),59,['英国','美国','法国'][i],a===i+1))+
        tap(1,i+1,lane(148,y(i+1),127,['《权利法案》','1787 年宪法','《人权宣言》'][i],b===i+1))+
        tap(2,i+1,lane(290,y(i+1),111,['议会与王权','联邦制','平等权利'][i],c===i+1)))+
      track(2,c-1,2,236,181,100),
      '国家第 '+a+' 行，文件第 '+b+' 行，问题第 '+c+' 行。'+(fit?'对应同一制度议题。':a!==b?'先查文件国别。':'再核文件针对的问题。')];
  },'核对国家、文件与问题'];
  const curriculum=()=>['中古大学教学档案练习。为两所假设学校各补齐相同时段的课表，逐项比对法学、医学、神学。空白表示该记录没列，不能概括所有年份。',[R('乙校已读',1,3,2,'项'),C('甲校资料',['仅章程','另有课表'],1),C('年代',['同时段','跨时段'])],([n,h,k])=>[
    course('模拟两校课表',k?'时期错开':'时期一致')+
    repeat(2,i=>tap(1,1-h,hall(48+264*i,85,.77)+tag(48+264*i,137,label(i)+'校',71,ivory)))+
    repeat(3,i=>tap(0,i+1,tag(180,60+i*42,['法学','医学','神学'][i],72)+
      dot(117,60+i*42,12,!h?fog:i===2?paper:teal,slate)+
      dot(242,60+i*42,12,i>=n?fog:i===0?paper:teal,slate)))+
    steps(3,n,0),
    '乙校读 '+n+' 项。绿色为课表已列，白色为这期未列，灰色待查。'+(h?'甲有课表。':'甲只有章程。')+(k?'时期不同，不能直接作同期比较。':h&&n===3?'此例两表都列医学，另外两项不同。':'同名大学不保证课程相同。')
  ],'核查课程资料'];
  const munich=()=>['重建 1938 年慕尼黑协定签约方与受影响方的关系。转动席位索引，再展开领土条款和后来事态。示意席位不表示真实座次。',[R('查签约方',1,4,2,'席'),R('史料阶段',1,3,2,'段'),C('说明',['签约方','受影响方'])],([n,t,k])=>{
    const names=['德国','意大利','英国','法国'];
    return [course('1938 年慕尼黑协定',['签约','让地条款','后来扩张'][t-1])+
      oval(104,96,75,47,brass,bronze,2)+repeat(4,i=>tap(0,i+1,lane(i%2?154:52,i<2?66:127,93,names[i],i===n-1&&!k)))+
      arrow(184,96,216,96,t>1?clay:sea,3)+tap(2,1-k,lane(280,73,143,'捷克斯洛伐克',k)+
      tag(280,122,t>1?'苏台德地区':'受影响',138,ivory))+
      twoTracks(0,n,1,4,1,t,1,3),
      '第 '+n+' 席'+names[n-1]+'。'+(k?'捷克斯洛伐克受影响，却未参与签约。':'四国是签约者。')+['签署只说明协定达成。','该条款要求让出苏台德地区。','后来扩张说明要把宣称的和平目标与结果对读。'][t-1]];
  },'区分目标与结果'];
  const universities=()=>['沿“谁组织—管什么—凭什么”查两所中古大学。拖动讲义与会议记录的对照窗，判断哪些记录能说明管理主体。',[C('学校',['博洛尼亚','巴黎']),R('核查环节',1,3,2,'段'),C('凭证',['课堂讲义','组织记载'])],([k,n,h])=>[
    course(k?'巴黎大学':'博洛尼亚大学',h?'组织记录':'讲义')+
    repeat(3,j=>young(35+j*32,95,.79,k?clay:teal))+
    trackRoad(127,86,236,86,n-1,2)+pageIcon(289,87,h?'组织':'课程')+
    tag(71,140,k?'教师团体':'学生团体',127,mint)+tag(260,140,k?'日常校务':'参与聘用教师',165,ivory)+
    steps(3,n,1),
    '第 '+n+' 段，'+(k?'巴黎教师团体与日常管理。':'博洛尼亚学生团体与聘师。')+(h?'组织资料能核对办事主体和事项。':'讲义可查课程，却难以核实谁管理。')
  ],'用同一管理问题比较'];
  const recovery=()=>['把三种战后发展问题并列在同一观察窗。先移动关注点，再展开资料覆盖。示意横条仅代表问题类别，不表示各地持续时间或发展速度。',[R('并列主题',1,3,2,'类'),R('聚焦',1,3,1,'类'),C('资料',['各一条','仅西欧产量'])],([n,t,h])=>{
    const tags=['西欧经济恢复','社会主义建设','亚非拉民族解放'];
    return [course('战后世界 · 同期对照',h?'只有西欧资料':'分地区记录')+
      repeat(3,i=>tap(1,i+1,fade(i<n?1:.29,lane(98,60+i*42,176,tags[i],i===t-1)+
        line(190,60+i*42,337,60+i*42,sea,3)+
        (!h||!i?station(260,60+i*42,i===t-1):''))))+
      twoTracks(0,n,1,3,1,t,1,3),
      '已并列 '+n+' 类，关注'+tags[t-1]+'。'+(t>n?'先展开这一行。':h&&t>1?'西欧产量不足以回答本题。':'当前可查本行材料。')+(h?'仅有一地指标。':'三个主题不能合写成单一任务。')];
  },'检查地域范围'];
  const goals=()=>['检视 1922 年中共二大文件中的时间层次。沿事件线选择“提出”位置，再查当时任务与最终目标。文件提出的年份不是实际完成时间。',[R('读图窗口',1,3,1,'段'),C('问题',['当时民主革命任务','最终目标']),C('证据',['会议文件','另有后续记载'])],([n,k,h])=>[
    course('1922 年 · 上海',k?'最终目标':'现实任务')+
    tap(2,1-h,archive(86,99,'会议文件',k?'长远目标':'民主革命纲领'))+
    line(189,61,189,143,sea,2,'4 4')+line(189,61,189,h?102:61,teal,4)+
    repeat(3,i=>tap(0,i+1,station(189,61+i*41,i===n-1)+lane(275,61+i*41,136,['提出',h?'另有行动记录':'行动待查','结果待查'][i],i===n-1)))+
    steps(3,n,0),
    '第 '+n+' 段，'+(k?'长远目标和现实任务有区别。':'当时提出反帝反封建的民主革命纲领。')+(h?'后续行动要按记载范围核对，仍需查结果。':'会议文件直接说明提出了什么。')
  ],'核对文件动词'];
  register([
    ["history.match-constitutional-documents-to-polities","把国家、历史文件和要解释的制度问题逐行对齐","英国《权利法案》限制王权、保障议会权利。美国1787年宪法确立联邦制，安排政府权力。法国《人权宣言》主张人生来自由、权利平等，反对封建等级特权。","统编版 · 九年级上册 · 印刷第 87 页",'alignment'],
    ["history.medieval-universities-corporate-autonomy-and-scholarship","从大学章程与课表理解中古欧洲大学兴起","随着西欧城市发展和知识需求增加，巴黎、博洛尼亚等地出现大学。法学、医学和神学等逐渐成为专门的学习领域。各校开设的课程有所不同，可用同时期课表和讲义来比较。","统编版 · 九年级上册 · 印刷第 45 页",'curriculum'],
    ["history.munich-agreement-appeasement-and-czechoslovakia","用慕尼黑协定辨认领土让步、签约者和绥靖政策的后果","1938年德国、意大利、英国和法国在慕尼黑达成协定，要求捷克斯洛伐克让出苏台德地区。受直接影响的一方未参与这项签约。可以对照协定和后来德国扩张检验绥靖政策的结果。","统编版（2018年审定） · 九年级下册 · 印刷第 66 页",'munich'],
    ["history.nine-upper-compare-who-holds-teaching-decisions-in-bologna-and-paris","用相同管理问题对比博洛尼亚学生团体与巴黎教师团体","中古西欧的大学由师生组织起来，不同大学的管理方式有所不同。博洛尼亚的学生团体可以参与聘用教师，巴黎大学的日常事务主要由教师团体管理。","统编版 · 九年级上册 · 印刷第45页",'universities'],
    ["history.postwar-regional-paths","在同一时间轴并列战后各地区的发展问题","单元导语并述西欧经济恢复、社会主义建设和亚非拉国家的民族解放。","统编版（2018年审定） · 九年级下册 · 印刷第73页",'recovery'],
    ["history.second-party-congress-program-levels","用中共二大纲领区分近期目标与长期目标","1922年中共二大在上海召开，在明确最终目标的同时提出当时反帝反封建的民主革命纲领。解读文件时要对应目标的时间层次和所针对的现实问题。","统编版 · 八年级上册 · 印刷第 74 页",'goals']
  ],{alignment,curriculum,munich,universities,recovery,goals});

  const treatyVoices=()=>['比较巴黎和会相关评论。把作者、关注的问题和模拟账目并排。假设有一份写明 8 格的应付安排，拖动另存的实付记录。两人的评论能代替收据吗？',[C('评论',['凯恩斯','劳合·乔治']),R('模拟实付',0,10,5,'格'),C('资料',['仅有评论','另有模拟收据'])],([k,n,h])=>[
    evidenceBoard('条约评论与账目',h?'有收据':'实付待核')+
    tap(0,1-k,archive(82,98,k?'劳合·乔治':'凯恩斯',k?'政治预警':'经济负担'))+
    words(262,64,'假设应付 8 格',144)+stripe(181,73,8,10,157,bronze,15)+
    tap(2,1-h,words(262,118,h?'实付 '+n+' 格':'实付待查',144)+stripe(181,127,h?n:0,10,157,teal,15))+
    steps(11,n,1,0),
    (k?'对未来报复的担心':'对赔款安排的批评')+'不能核实金额。模拟实付 '+n+' 格，'+(h?'与安排相差 '+abs(8-n)+' 格。':'没有收据，不能登记为已付。')
  ],'分辨评论与账目'];
  const jointTexts=()=>['沿 2013 年外交讲话与后续合作文件的资料关系线，核对共同措辞、文件主体与使用目的。示意摘记只说明栏目，不仿造真实文件原文。',[R('对读栏目',1,3,2,'处'),C('主体资料',['未列署名','附主体说明']),C('阅读对象',['外交讲话','国际组织文件'])],([n,h,k])=>[
    course('人类命运共同体理念',k?'组织文件':'外交讲话')+
    repeat(2,i=>tap(2,i,fade(i===k?1:.62,archive(88+i*183,98,i?'组织文件':'2013 年讲话',
      n===1?'合作议题':n===2?h?(i?'文件主体':'讲话方'):'待查主体':i?'核文件用途':'阐述理念'))))+
    steps(3,n,0),
    '第 '+n+' 栏，'+(k?'读组织文件。':'读外交讲话。')+(h?'主体信息须分别核对。':'署名未列。')+'使用相同合作术语不能推出签署主体相同。'
  ],'检查主体与用途'];
  const revolution=()=>['把俄国革命后的和平文件与土地文件分成两条线。推进到 1918 年，再打开甲、乙两地的模拟登记。什么时候可以把“提出诉求”改成“有落实证据”？',[R('资料阶段',1,3,2,'段'),C('路线',['和平','土地']),C('地方登记',['两地只宣读','甲地另有登记'])],([n,k,h])=>[
    course('十月革命后 · 双线核查',h?'甲地有登记':'只有宣读')+
    repeat(2,i=>tap(1,i,lane(61,73+56*i,107,i?'土地文件':'和平文件',i===k)+
      trackRoad(122,73+56*i,201,73+56*i,n-1,2,i?teal:plum)+
      tag(276,73+56*i,n<3?'后续待查':i?h?'甲地登记':'地方宣读':'1918 年和约',137,ivory)))+
    steps(3,n,0),
    '阶段 '+n+'，'+(h?'有甲地登记。':'无地方登记。')+(k?'两地都宣读，不等于两地同步完成分配。':n<3?'文件与正式退出大战须分开。':'1918 年签署布列斯特和约是另一节点。')
  ],'分开文件与实行'];
  const orbit=()=>['同在 2020 年 7 月，两个航天项目使用的事件动词不同。拖动档案回放标记，切换发射图和服务覆盖图，核查记录只到哪一步。示意图不描述实际轨道和信号范围。',[C('事件',['天问一号','北斗三号'],1),R('图解',1,4,3,'格'),C('后续资料',['只见本月','另有后续目录'])],([k,n,h])=>[
    board(navy)+repeat(39,j=>dot(15+47*j%329,40+27*j%115,1,silver))+
    tag(180,20,'2020 年 7 月 · '+(k?'北斗三号':'天问一号'),311,paper)+
    dot(79,103,46,blue,water,2)+oval(79,103,22,46,'none',water)+oval(79,103,46,17,'none',water)+
    (k?repeat(n,j=>{
      const x=79+67*sin(j*90+45),y=103-67*cos(j*90+45);
      return line(x,y,79,103,brass,1.7)+place(x,y,rect(-16,-6,32,12,blue,1,ice)+rect(-6,-9,12,18,silver,2),.75,45+j*90);
    }):trackRoad(106,91,210,57,n-1,3,sand))+
    tap(2,1-h,tag(260,102,k?'正式开通':'发射',132,mint)+tag(260,139,h?'有后续目录':'仅本月',132,slate,paper))+
    steps(4,n,1),
    '图示 '+n+' 格，'+(k?'导航服务开通。':'成功发射，不能据此写成同日着陆。')+(h?'目录还要回查相应日期和记录正文。':'本月资料只支持该月列出的事件。')
  ],'核查事件动词'];
  const targets=()=>['从 1982 年中共十二大的报告追踪到 20 世纪末的目标时间。设置一个模拟消费指标，检查单项变化和综合目标的差别。指数只用于练习，不是实际统计。',[R('观察年份',1982,2000,1992,'年',2),R('消费指数',80,180,120,'点',10),C('资料',['仅目标','另有当期指标'])],([t,n,h])=>[
    course('建设有中国特色的社会主义',h?'指标对读':'报告目标')+
    tag(78,69,'1982 年',112,ivory)+tag(280,69,'世纪末目标',133,mint)+
    arrow(31,102,333,102)+drag(0,pin(34+(t-1982)*16,102),16)+
    tap(2,1-h,words(96,143,h?'指数 '+n:'指标待查',152)+bar(177,126,159,h?n:0,180,teal))+
    twoTracks(0,t,1982,2000,1,n,80,180),
    '窗口 '+t+' 年，假设消费指数 '+n+'。'+(h?'单一指标不能代替小康目标的综合核验。':'政策提出与实际达到要分查。')
  ],'核对目标年份'];
  const unBodies=()=>['追踪联合国文件从署名机关、文本内容到后续记录的证据链。对照联大建议与安理会的和平安全职责。示例只比较机关和文件类型，不讨论具体冲突。',[C('署名',['联合国大会','安全理事会']),R('核读进度',1,3,2,'步'),C('后续',['仅有文本','另有实施记录'])],([k,n,h])=>[
    course('组织与文件',k?'安理会':'联大')+
    hall(56,86,.8)+trackRoad(97,87,247,87,n-1,2)+
    tap(2,1-h,pageIcon(298,86,h?'实施':'文本',ivory))+
    lane(180,144,278,[k?'安全理事会':'联合国大会',k?'维护国际和平与安全':'广泛讨论与建议',h?'核对实施记录':'实际结果待查'][n-1],n===2)+steps(3,n,1),
    '第 '+n+' 步，'+(k?'核安理会文件。':'核联大建议。')+(h?'实施材料还要核对成效。':'没有后续证据。')+'文件通过不能直接证明冲突已解决。'
  ],'查授权与结果'];
  register([
    ["history.separate-economic-criticism-from-political-warning-in-two-treaty-commentaries","比较两位当事人的条约评论，分清经济负担与政治预警","同页并列经济学家凯恩斯与条约缔结者劳合·乔治的评论，提供不同角度观察。","统编历史（五四学制·2019年审定教材） · 世界历史第二册 · 印刷第 46 页",'treatyVoices'],
    ["history.shared-future-concept-and-international-documents","用讲话和国际文件区分国际合作理念与共同文本","2013年中国在外交场合阐述推动构建人类命运共同体理念。理解这一理念，可以查当时面对的共同挑战，以及外交讲话和国际组织文件各自如何表述。同一措辞出现需要结合文件主体和用途判断。","统编版 · 八年级下册 · 印刷第 125 页",'jointTexts'],
    ["history.soviet-peace-and-land-decrees-versus-implementation","区分十月革命后的和平土地文件与后续条约或地方措施","革命后通过和平、土地等方面的文件，回应结束战争和土地变革的诉求。俄国在1918年签署布列斯特和约，退出大战。土地重分配的施行要核对地方记录，不能将法令日期用于所有地方。","统编版（2018年审定） · 九年级下册 · 印刷第 41 页",'revolution'],
    ["history.space-milestones-verb","用事件动词区分航天发射与导航服务开通","2020年7月栏同时记载天问一号发射和北斗三号全球卫星导航系统正式开通。两项都涉及航天，却不是同一种进展。","统编版 · 八年级下册 · 印刷第 128 页",'orbit'],
    ["history.twelfth-party-congress-and-early-moderate-prosperity-goal","用中共十二大文件解释建设中国特色和小康目标的提出","1982年中共十二大召开，提出建设有中国特色的社会主义，并安排到20世纪末的经济建设目标，使城乡人民生活水平达到小康。政策目标和后续不同时期实际达到的水平，可以用不同文献与数据来核验。","统编版 · 八年级下册 · 印刷第 62 页",'targets'],
    ["history.un-general-assembly-security-council-and-peacekeeping-mandates","从决议署名辨认联大与安理会的不同职能","联合国大会由全体会员国组成，可以讨论广泛的国际问题并提出建议。安全理事会对维护国际和平与安全负有主要责任，可以依照《联合国宪章》决定制裁等措施。","统编版（2018年审定） · 九年级下册 · 印刷第 93 页",'unBodies']
  ],{treatyVoices,jointTexts,revolution,orbit,targets,unBodies});

  return labs;
})();
