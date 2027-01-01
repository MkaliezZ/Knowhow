// Local chemistry workbench. Simulated measurement records, comparisons
// and symbolic models are independent from the assessed item. No instruments,
// live measurements or external services are used.
const chemistry874Labs=(()=>{
  const {labs,lab,range:R,choose:C,ink,jade,teal,mint,blue,sky,ochre,gold,orange,ivory,paper,
    rect,dot,line,path,txt,place,repeat,tap,drag,grip,tree,label}=projectLabKit('chemistry874');
  const ocean='#253d61',sea='#8ca5b1',wash='#eeeafa',forest='#186753',leaf='#81b69c',lime='#d7e8a3',clay='#ba663e',earth='#80442a',
    plum='#6e5088',rose='#a73553',peach='#ffe2cc',night='#123448',sand='#fed68a',fog='#dce4ec',slate='#527281',snow='#faf8f2';
  const PI=Math.PI,sin=a=>Math.sin(a*PI/180),cos=a=>Math.cos(a*PI/180),fmt=(v,d=2)=>+v.toFixed(d);
  const oval=(x,y,a,b,c,s='none',w=1)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="'+c+'" stroke="'+s+'" stroke-width="'+w+'"/>';
  const fade=(opacity,a)=>'<g opacity="'+opacity+'">'+a+'</g>';
  const words=(x,y,t,w=320,c=ink,size=15)=>txt(x,y,t,c,Math.min(size,w/String(t).length));
  const tag=(x,y,t,w=98,bg=paper,c=ink)=>rect(x-w/2,y-14,w,28,bg,8)+words(x,y+5,t,w-9,c);
  const arrow=(x,y,u,v,c=ocean,w=2)=>line(x,y,u,v,c,w)+place(u,v,path('M1 0L-9 -5V5Z',c),1,Math.atan2(v-y,u-x)*180/PI);
  const track=(i,n,max,x=29,y=178,w=302)=>line(x,y,x+w,y,fog,6)+line(x,y,x+w*n/max,y,ocean,6)+grip(x+w*n/max,y,i,w/max);
  const board=(c=snow)=>rect(0,0,360,200,c,0);
  const choose=(labels,k,i,y=178)=>repeat(labels.length,j=>{const w=343/labels.length;return tap(i,j,tag(8.5+(j+.5)*w,y,labels[j],w-6,k===j?ocean:paper,k===j?paper:ink))});
  const pin=(x,y,c=rose)=>dot(x,y,9,paper)+dot(x,y,6,c);
  const frame=(x,y,w,h,dx,dy,c='#b8d8dd')=>repeat(dx+1,i=>line(x+i*w/dx,y,x+i*w/dx,y+h,c,1))+repeat(dy+1,i=>line(x,y+i*h/dy,x+w,y+i*h/dy,c,1));
  const cloud=(x,y,s=1,c=paper)=>place(x,y,dot(-19,0,12,c)+dot(1,-8,17,c)+dot(23,0,12,c)+rect(-20,0,43,12,c),s);
  const house=(x,y,s=1,c=clay)=>place(x,y,rect(-13,-17,26,18,ivory,1,slate,1)+path('M-17 -17L0 -31L17 -17Z',c)+rect(-5,-11,9,12,ocean,1),s);
  const peak=(x,y,s=1,c=slate)=>place(x,y,path('M-55 0L-7 -58L4 -68L54 0Z',c)+path('M-20 -42L4 -68L24 -41L10 -49L5 -42L-7 -50Z',snow),s);
  const abs=Math.abs,clamp=(x,min,max)=>Math.max(min,Math.min(max,x)),sum=a=>a.reduce((s,v)=>s+v,0);
  const navy='#153252',ice='#edf6fb',water='#a9dcea',deep='#1d6b86',grass='#dfebc7',rock='#967357',amber='#e9ad61';
  const bar=(x,y,w,a,b,c=teal,d=fog,h=16)=>rect(x,y,w,h,d,4)+rect(x,y,w*clamp(a/b,0,1),h,c,4);
  const bead=(x,y,r,c,s=ink)=>dot(x+1.5,y+2,r,'#1b344522')+dot(x,y,r,c,s,.7)+dot(x-r*.28,y-r*.35,r*.41,'#ffffff47');
  const node=(name,text='',style='')=>{const n=document.createElement(name);n.textContent=text;n.className=style;return n};
  const steps=(n,v,i,lo=1,y=181)=>track(i,v-lo,n-1,35,y,290);
  const brass='#d5a35b',bronze='#9f753b',pine='#153d42',patina='#689b8e',deepGold='#78532a',tea='#ebd5ad',indigo='#3b5085';
  const linen=()=>board('#f7efdf')+repeat(18,i=>line(3,5+11*i,356,6+11*i,'#aa744310',.8));
  const beam=(x,y,w)=>rect(x,y,w,6,earth,2,deepGold,.6)+line(x+2,y+1,x+w-3,y+1,brass,1.4)+repeat(2,j=>rect(x+j*(w-5),y-1,5,8,brass,1));
  const scroll=(x,y,w,h,tone=ivory)=>rect(x,y,w,h,tone,2,tea,1.5)+repeat(2,i=>beam(x-5,y+i*h-4,w+10));
  const ruled=(x,y,w,h,n,c=tea)=>repeat(n,i=>line(x,y+i*h/n,x+w-(i%2?6:0),y+i*h/n,c,2.4));
  const chron=(year,extra='')=>tag(180,20,year+(extra?' · '+extra:''),315,ocean,paper);
  const station=(x,y,active,accent=teal)=>dot(x,y,active?10:7,paper,accent,2.3)+(active?dot(x,y,5,accent):'');
  const nodeTag=(x,y,t,w,hit=false)=>tag(x,y,t,w,hit?sand:paper,hit?deepGold:ink);
  const zoomArchive=(root,controls,source)=>{
    const box=root.querySelector('.chemistry874'),stage=box.querySelector('.project-stage'),caption=box.querySelector('.project-legends'),check=box.querySelector('.project-check');
    const rows=[...box.querySelectorAll('.project-row')];
    const read=()=>rows.map(row=>row.querySelector('input')?.valueAsNumber??[...row.querySelectorAll('button')].findIndex(b=>b.getAttribute('aria-pressed')==='true'));
    const details=node('details','','h874-archive'),summary=node('summary','放大图像和对照记录');
    const button=(t,fn)=>{
      const b=node('button',t);b.type='button';b.onclick=fn;return b;
    };
    const still=node('div','','h874-still'),memo=node('p'),note=node('p'),bar=node('div','','h874-tools'),status=node('span');
    let held=null,zoom=1,px=.5,py=.5,shown=false,start=null;
    function crop(){
      const svg=still.firstElementChild;if(!svg)return;
      const w=360/zoom,h=200/zoom;
      px=clamp(px,.5/zoom,1-.5/zoom);py=clamp(py,.5/zoom,1-.5/zoom);
      svg.setAttribute('viewBox',[px*360-w/2,py*200-h/2,w,h].join(' '));
      status.textContent='放大 '+zoom+' 倍';still.classList.toggle('h874-panning',zoom>1);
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
    box.append(node('small','依据 · '+source,'h874-origin'),details);
  };
  const register=(table,models)=>{
    for(const [id,title,note,source,kind] of table){
      const [prompt,controls,draw,check='核对证据']=models[kind]();
      if(labs[id])throw Error('Duplicate R874 model '+id);
      lab(id,title,'chem874-'+kind,prompt,controls,check,(values,shown)=>{
        const [art,summary,explain='']=draw(values,shown);
        return [art,summary,explain+note];
      });
      const run=labs[id].run;
      labs[id].run=(root,result,id)=>{run(root,result,id);zoomArchive(root,controls,source)};
    }
  };
  const leafBlade=(x,y,s=1,angle=0,tone=leaf)=>place(x,y,
    path('M0 1C-18 -12 -25 -30 0 -57C26 -32 16 -12 0 1Z',tone,forest,1.2)+
    path('M0 0Q-4 -24 0 -56Q21 -31 0 0Z','#144b4933')+
    repeat(4,i=>path('M'+(-11+i*.8)+' '+(-16-i*9)+'l'+(11-i*.8)+' 7 '+(11-i*.8)+' -7','none',ivory,.9))+
    line(0,4,0,-53,forest,1.3),s,angle);
  const flowerHead=(x,y,s=1,c=ivory)=>place(x,y,repeat(6,i=>place(0,0,oval(0,-11,6,10,c,clay,.7),1,60*i))+bead(0,0,6,gold,ochre),s);
  const sprig=(x,y,stage)=>place(x,y,
    line(0,3,0,-25-stage*12,forest,3)+
    repeat(stage,j=>leafBlade(0,-10-12*j,.59+j*.035,j%2?57:-52,j%2?leaf:teal))+
    (stage===5?flowerHead(0,-99,.87,peach):leafBlade(0,-25-stage*12,.42,4,teal)));
  const drop=(x,y,s=1,c=water)=>place(x,y,path('M0 -11Q-2 -6 -6 0C-14 17 14 17 6 0Q2 -6 0 -11Z',c,deep,.85)+oval(-3,2,2,3,paper),s);
  const pageIcon=(x,y,t,c=paper)=>place(x,y,
    path('M-46 -33H23L46 -12V35H-46Z',c,slate,1.4)+path('M23 -33V-12H46Z',water,slate)+
    line(-34,-17,10,-17,sea,2)+line(-34,-8,1,-8,sea,2)+words(0,17,t,86));

  const cobalt='#225d9b',aqua='#7accdf',copper='#ba7047',rust='#904020',steel='#829cab',silver='#b7cdd3',pale='#f3f8fc',glass='#e3f3f6',lemon='#f8d97d',magenta='#af4371';
  const work=(title,q='',bg=ice)=>board(bg)+tag(180,20,title+(q?' · '+q:''),328,ocean,paper);
  const panel=(x,y,w,h,c=paper,s='#abc4ce')=>rect(x+1.4,y+2.1,w,h,'#14324a19',6)+rect(x,y,w,h,c,6,s,.9);
  const wire=(x0,y0,x1,y1,c=slate,w=4)=>line(x0,y0,x1,y1,c,w)+line(x0-1,y0-1,x1-1,y1-1,'#ffffff76',w/3);
  const trace=(xs,ys,tone=teal,weight=2.7,dash='')=>repeat(xs.length-1,j=>line(xs[j],ys[j],xs[j+1],ys[j+1],tone,weight,dash));
  const stripe=(x,y,n,m,w,tone=teal,h=14)=>repeat(m,j=>rect(x+j*w/m,y,w/m-2,h,j<n?tone:fog,2));
  const slider=(i,n,min,max,x=29,y=180,w=302)=>track(i,n-min,max-min,x,y,w);
  const glassJar=(x,y,h,w,color=water,top=.6,marked=false)=>{
    const level=clamp(top,0,1)*h;
    return place(x,y,oval(0,3,w*.52,4,'#183c5736')+
      path('M'+(-w/2)+' '+(-h)+'h'+w+'v'+(h-6)+'q0 8 -9 8h'+(18-w)+'q-9 0 -9 -8Z',glass,slate,1.3)+
      (level>3?rect(-w*.47,-level,w*.94,level,color,2)+oval(0,-level,w*.47,3,color,slate,.75):'')+
      oval(0,-h,w*.51,4,'#fafdffc4',slate,1.4)+
      line(-w*.33,-h+6,-w*.33,-8,'#ffffffaf',3.8)+
      (marked?repeat(9,j=>line(w*.32,-h*(j+1)/10,w*.47,-h*(j+1)/10,slate,1.25)):''));
  };
  const atom=(x,y,r,c,a='')=>bead(x,y,r,c,pine)+(a?words(x,y+r*.28,a,r*1.5,[gold,ivory,paper,water,silver,lemon,sky].includes(c)?night:paper,Math.min(14,r)): '');
  const carbonDioxide=(x,y,s=1)=>place(x,y,
    line(-27,0,27,0,slate,8)+atom(-28,0,12,rose,'O')+atom(28,0,12,rose,'O')+atom(0,0,12,slate,'C'),s);
  const waterModel=(x,y,s=1)=>place(x,y,line(-12,12,0,-4,slate,4)+line(12,12,0,-4,slate,4)+
    atom(0,-4,12,rose,'O')+atom(-14,7,8,paper,'H')+atom(14,7,8,paper,'H'),s);
  const lens=(x,y,r,color=indigo)=>dot(x,y,r,'#ffffff1a',color,3)+line(x+r*.72,y+r*.72,x+r*1.22,y+r*1.22,color,5.5);

  const resolution=()=>['把一份“约 20 mL”的旧标签放在模拟读数旁。拖动液面，看看两组显示怎样变化。仪表按最接近的显示档取数，恰在两档中间时取较大一档。显示分度不代表全部测量误差。',[R('模拟体积',19,21,20.2,'mL',.1),C('显示分度',['1 mL','0.1 mL']),C('留存资料',['只有旧标签','另有读数截图'])],([n,p,h])=>{
    const val=Number(n).toFixed(1),v=p?val:Math.round(n),y=139-44*(n-19);
    return [work('刻度放大 · 19 至 21 mL',p?'细档':'整档')+
      rect(37,42,96,112,paper,6,slate,1.5)+rect(40,y,90,151-y,water,1)+line(52,46,52,147,'#f3fbff',4)+
      repeat(21,j=>{
        const a=139-4.4*j;
        return j%10===0?line(89,a,130,a,slate,1.8)+words(158,a+5,19+j/10,37):p?line(111,a,130,a,sea,1.15):'';
      })+
      drag(0,line(42,y,129,y,rose,2.3)+path('M35 '+y+'l-15 -9v18Z',rose),-44,true)+
      tap(1,1-p,rect(193,43,152,60,ocean,7)+words(269,66,'模拟显示',135,sky,13)+words(269,91,v+' mL',139,ivory,20))+
      tap(2,1-h,tag(269,132,h?'另存读数':'只留约 20 mL',158,h?mint:paper))+
      track(0,n-19,2),
      '模型位置 '+val+' mL，按 '+(p?'0.1':'1')+' mL 档显示 '+v+' mL。'+(h?'能按截图分度转录，不继续补零。':'旧标签只写约 20 mL，不能倒推出仪器读数和误差界限。')];
  },'核对精度证据'];
  const quality=()=>['观察两个等宽的虚拟色片。先描述明暗，再打开同一光照下的仪表数据。点选不同记录方式，看哪一种能回答“透过光量相差多少”。数值均为模拟。',[R('甲片透光率',10,90,40,'%',5),R('乙片透光率',10,90,65,'%',5),C('记录表',['只记明暗','附仪表读数']),C('比较',['定性描述','定量差值'],1)],([a,b,h,k])=>{
    const d=b-a,desc=d>0?'甲较暗':d<0?'乙较暗':'两片一样亮';
    return [work('色片透光 · 同一条件',k?'量的差别':'明暗差别')+
      repeat(2,j=>{
        const x=91+178*j,v=j?b:a;
        return tap(2,1-h,panel(x-81,43,162,111)+rect(x-62,51,124,59,ocean,4)+
          fade(v/100,rect(x-62,51,124,59,paper,4))+
          words(x,138,h?label(j)+' · '+v+' %':label(j)+' · 看明暗',137));
      })+track(0,a-10,80,25,181,126)+track(1,b-10,80,209,181,126),
      '模拟条件给定甲 '+a+'%、乙 '+b+'%。'+(h?'有透光率记录。':'纸面只记外观。')+(k?h?'相差 '+abs(d)+' 个百分点。':'仅凭明暗不能报告相差多少。':'可以描述“'+desc+'”。')];
  },'查看记录类型'];
  const axisMatch=()=>['拖动两图上的读数标记。左图按时间查温度，右图按体积查 pH。打开记录表，核对两个标记是否属于同一观察点。折线只连接已给的模拟数据，不据此设计实验。',[R('甲图时刻',0,20,10,'秒',5),R('乙图体积',0,16,8,'mL',2),C('同步记录',['未附','打开'],1),C('批次',['同一组','两组独立'])],([t,v,k,h])=>{
    const times=[0,5,10,15,20],vols=[0,2,6,10,16],temp=[22,23,25,28,26],ph=[2,2.2,2.5,2.9,3.5,7,10.8,11.4,11.8],i=t/5,j=v/2,hit=v===vols[i];
    return [work('中和曲线 · 记录索引',h?'批次不同':'同一批次')+
      repeat(2,q=>{
        const x=q?209:33,values=q?ph:temp,n=q?j:i,u=124/(values.length-1),xs=values.map((_,z)=>x+u*z),ys=values.map(v=>q?122-v*4.3:122-(v-20)*6.4),tone=q?plum:teal;
        return rect(x-22,41,168,119,paper,6)+words(x+61,59,q?'pH '+ph[n]:temp[n]+' ℃',143,tone)+
          frame(x,67,124,55,4,2,fog)+trace(xs,ys,tone)+
          repeat(values.length,z=>tap(q,(q?2:5)*z,dot(xs[z],ys[z],3,tone)))+
          drag(q,line(xs[n],64,xs[n],124,rose,1.6)+dot(xs[n],ys[n],7,paper,tone,2.8),u/(q?2:5))+
          words(x+62,147,q?'体积 '+v+' mL':'时刻 '+t+' s',145);
      })+tap(2,1-k,tag(180,181,k?(h?'异批次不可配对':t+' 秒对应 '+vols[i]+' mL'):'两轴对照记录未附',294,k&&!h?hit?mint:peach:paper)),
      '甲图 '+t+' 秒为 '+temp[i]+' ℃，乙图 '+v+' mL 处 pH 为 '+ph[j]+'。'+(k?'已附对照。':'缺时刻与体积对应记录。')+(h?'批次不同，不能拼作同一次测量。':k?hit?'同组记录吻合。':'同组在此时对应 '+vols[i]+' mL，再移动右图。':'两轴数值相近也不能直接配对。')];
  },'核对两轴的记录'];
  const chartUnits=()=>['比较虚构的能量与排放记录。调节排放图纵轴每格代表的克数，观察同一个排放读数的柱高。点开刻度，再尝试跨图比较。',[R('输出能量',20,100,60,'kJ',10),R('排放记录',2,10,6,'g'),C('右图每大格',['2 g','4 g']),C('图例',['隐藏单位','显示单位'],1)],([e,m,k,h])=>{
    const h1=e/100,h2=m/(k?20:10);
    return [work('同一道读数 · 不同纵轴',h?'已标单位':'单位未标')+repeat(2,j=>{
      const x=51+176*j,ratio=j?h2:h1,total=j?k?20:10:100,unit=h?j?'g':'kJ':'？',tones=j?clay:blue;
      return panel(x-40,42,160,115)+
        repeat(6,l=>words(x-18,145-15*l,l*total/5,32,slate,11)+line(x,141-15*l,x+103,141-15*l,sea,1))+
        tap(3,1-h,words(x+41,59,(j?'排放':'能量')+' · '+unit,129,tones))+
        drag(j,rect(x+30,141-75*ratio,50,75*ratio,tones,1),-75/total,true);
    })+track(0,e-20,80,25,181,126)+track(1,m-2,8,209,181,126),
      '模型记录能量 '+e+' kJ、排放 '+m+' g。右图一格 '+(k?4:2)+' g。'+(h?'可读各轴。':'缺单位，需补注。')+(h1===h2?'柱子等高也不表示量相同。':'两种量的柱高不适合直接比大小。')];
  },'复核纵轴'];
  const solarPanel=(x,y,s=1,c=cobalt)=>place(x,y,rect(-26,-17,52,34,c,2,night)+frame(-24,-15,48,30,4,3,water),s);
  const solarRecords=()=>['模拟同一场地的两组光伏板。甲有 4 平方米，本月发电 8 kWh。乙的电表数与面积可以调整。切换时间标签，核对能否按平方米比较。模型不推算实际效率。',[R('乙组面积',1,8,6,'m²'),R('乙组电量',1,20,10,'kWh'),C('乙记录时段',['同月','两个月累计']),C('证据',['只看布置','附电表记录'],1)],([a,b,t,h])=>{
    const d=b-2*a;
    return [work('光伏阵列 · 每块代表 1 m²',t?'时段不同':'同一月')+repeat(2,j=>{
      const x=92+176*j,n=j?a:4;
      return tap(3,1-h,panel(x-80,44,160,110)+
        repeat(n,z=>solarPanel(x-55+37*(z%4),68+Math.floor(z/4)*29,.62,j?deep:cobalt))+
        words(x,125,label(j)+' · '+n+' m²',149)+
        words(x,145,h?(j?b:8)+' kWh':'无电量记录',146,slate,13));
    })+track(0,a-1,7,25,181,126)+track(1,b-1,19,209,181,126),
      '乙面积 '+a+' m²，电量设为 '+b+' kWh。'+(t?'乙记两个月。':'两组同月。')+(h?t?'时段不齐，不能作同月比较。':'甲每平方米 2 kWh，乙为 '+fmt(b/a)+' kWh，'+(d?'乙较'+(d>0?'高。':'低。'):'两者相同。'):'布置图不能给出电量。')];
  },'核对面积与时段'];
  const reserves=()=>['同一模型区有季节性积雪和可供使用的淡水。用水记录按月结算，积雪存量不能全计为当月可供水量。先对齐地点和月份。每一格代表一万立方米。',[R('月内可供水',1,10,5,'格'),R('当月用量',1,10,7,'格'),C('用量资料',['本区当月','邻区当月','本区上月']),C('查看',['积雪存量','月供水'],1)],([s,d,k,h])=>{
    const diff=s-d;
    return [work('淡水 · 模拟记录',['本区当月','异地','异月'][k])+
      tap(3,1-h,panel(9,43,138,115,h?paper:sky)+peak(77,121,1.03,slate)+words(78,149,'积雪 · 16 格',125))+
      repeat(2,j=>{const count=j?d:s,x=156;
        return words(252,66+52*j,(j?'用量 ':'可供 ')+count+' 格',180)+
          repeat(10,z=>tap(j,z+1,rect(x+19*z,76+52*j,16,21,z<count?j?plum:teal:fog,3)));
      })+tap(3,1-h,tag(180,181,h?'对照月供水与用量':'查看积雪，不计入月供水',279,h?mint:paper)),
      '月供水 '+s+' 格，用量 '+d+' 格。'+['同地同月。','不同地区。','不同月份。'][k]+
        (!h?'积雪要经过补给等环节，存量不能直接与当月用量相减。':k?'地点和月份要同时一致。':(diff===0?'本模型中供水与用量相同。':'本模型中供水比用量'+(diff>0?'多 '+diff+' 格。':'少 '+(-diff)+' 格。')))];
  },'核定统计范围'];
  register([
    ["chemistry.beijing-nine-upper-approximate-volume","区分近似体积和有精度依据的读数","读到“约10毫升”，不能把它当成精确到百分之一毫升的测量值。保留近似词能避免夸大记录精度。","北京版（2022课标） · 九年级上册 · 教材第 19 页",'resolution'],
    ["chemistry.beijing9-lower-qualitative","区分定性描述和定量记录","比较图把性质差异与测得数值列为两类证据。","北京版（2022课标） · 九年级下册 · 印刷第 82 页",'quality'],
    ["chemistry.different-sensor-axes","核对横轴再关联两张中和曲线","习题中一幅图以时间为横轴，另一幅以加入液体的体积为横轴。要核对同一时刻的两类读数，需要时间与体积的对应记录。","科粤版（2022年版课标修订） · 九年级下册 · 印刷第93页",'axisMatch'],
    ["chemistry.compare-energy-and-emission-bars-by-their-own-axes","分别读取能量图与排放图的纵轴和单位","练习把两幅柱形图并列。柱高对应各自的单位和刻度，不同量之间不能直接比较柱子的绘制高度。","人教版（2022课标） · 九年级上册 · 印刷第180页",'chartUnits'],
    ["chemistry.compare-photovoltaic-installations-by-matched-output-period-and-area","按同一时段和面积比较光伏发电记录","照片能提示装置布置。发电量依赖面积、光照、设备和时段等条件。要比较每平方米的发电量，分子和分母应来自对应设备与同一时段。","人教版（2022课标） · 九年级下册 · 按2022年版课标修订，印刷第111页",'solarRecords'],
    ["chemistry.compare-freshwater-availability-and-use-with-a-shared-place-and-time-window","按地点、年份和可用口径比较淡水资源与用水量","水资源统计先说明区域、时间和可用口径。许多淡水并不在特定地点或时段可直接使用。对照供给、用量、损失与水质时，要保证分母一致，也要考虑补给和需求的时段。","人教版（2022课标） · 九年级上册 · 印刷第 83 页",'reserves']
  ],{resolution,quality,axisMatch,chartUnits,solarRecords,reserves});

  const seawater=()=>['在海水示意图里点选微粒，再查元素质量排序。水分子和离子画的是种类，数量和半径都不代表含量。切换成离子清单，看同样的字母指什么。',[C('视图',['元素质量排序','离子举例']),R('查看序号',1,5,1,'项'),C('水分子',['收起','展开'],1)],([k,n,h])=>{
    const elems=['O','H','Cl','Na','Mg'],ions=['Na⁺','Cl⁻','Mg²⁺','Ca²⁺','SO₄²⁻'],names=['氧','氢','氯','钠','镁'],active=(k?ions:elems)[n-1],link=k?n-1:[4,-1,1,0,2][n-1];
    return [work(k?'海水中的离子示例 · 不排序':'海水元素质量排序 · 前五项')+
      rect(9,42,342,86,'#bde6ec',9)+
      tap(2,1-h,h?waterModel(49,84,1.27)+(n<3&&!k?dot(n===1?49:31,n===1?79:92,n===1?19:13,'none',rose,1.8):''):
        tag(49,85,'水',61,paper))+
      repeat(5,j=>{
        const x=112+j*52;
        return tap(0,1,bead(x,86,23,link===j?sand:paper,link===j?bronze:sea)+words(x,91,ions[j],44,ink,13))+
          tap(1,j+1,nodeTag(40+j*70,148,(k?ions:elems)[j],63,n===j+1));
      })+steps(5,n,1),
      (k?'离子示例第 '+n+' 项为 '+active+'，序号没有含量意义。':'质量排序第 '+n+' 为'+names[n-1]+'元素。')+
        (h?'展开的水分子中也有氧和氢。':'水分子已收起，元素组成并未改变。')+(k?'上标表示离子所带电荷。':'含某元素不表示它只以单质存在。')];
  },'核对统计对象'];
  const massFraction=()=>['用同一种有色溶液的模拟账页比较质量分数。甲为每 100 g 溶液含 6 g 溶质。乙的液体总质量和其中的溶质质量可调。试把照片变暗，检查它会不会改动质量记录。色深只作照片示意。',[R('乙溶质质量',1,10,4,'g'),R('乙溶液质量',50,200,100,'g',10),C('乙照片',['正常','画面偏暗'],1),C('查阅资料',['只看照片','附两份质量记录'],1)],([a,b,d,h])=>{
    const p=100*a/b,delta=100*a-6*b;
    return [work('照片与记录',d?'乙图偏暗':'同等亮度')+
      repeat(2,j=>{
        const x=91+178*j,v=j?p:6;
        return tap(j?2:3,j?1-d:1-h,panel(x-80,43,160,115)+
          rect(x-67,48,135,68,glass,4)+
          rect(x-56,58,112,50,'rgba(42,79,171,'+fmt(.13+v*.026)+')',5)+
          (d&&j?rect(x-67,48,135,68,'#0d203880',4):'')+
          words(x,141,h?(j?a+' g / '+b+' g':'6 g / 100 g'):label(j)+'照片',145));
      })+track(0,a-1,9,25,181,126)+track(1,b-50,150,209,181,126),
      '设乙溶液 '+b+' g，含溶质 '+a+' g。'+(d?'改变了照片亮度。':'同等亮度。')+(h?'甲 6%，乙 '+fmt(p)+'%，'+(delta?'乙质量分数较'+(delta>0?'高。':'低。'):'质量分数相同。'):'没有质量证据时，不能只凭照片确定质量分数。')];
  },'核对溶液总质量'];
  const physicalColumns=()=>['两种碱在资料里都有白色固体的描述。把阅读窗移到相同的栏目，打开同一温度下的水中溶解性记录，检查外观相同能否代替溶解性证据。匿名资料示意，不接触样品。',[R('阅读窗',1,3,1,'列'),C('附页',['未附','附水中溶解情况']),C('研究对象',['外观','溶解性'],1)],([n,h,k])=>{
    const cols=['颜色','状态','溶解情况'];
    return [work('物性资料 · 查'+(k?'溶解性':'外观'),h?'有附页':'未附页')+
      repeat(3,j=>{
        const x=96+j*96;
        return tap(0,j+1,panel(x-45,42,90,113,j===n-1?ivory:paper)+words(x,64,cols[j],82)+
          repeat(2,t=>{const y=90+t*41;
            return j===0?rect(x-22,y-13,44,26,paper,4,slate)+words(x,y+5,'白',39):j===1?
              repeat(3,i=>path('M'+(x-30+i*21)+' '+(y+9)+'l4 -19 12 2 2 18Z',paper,slate,1.2)):
              nodeTag(x,y,h?t?'微溶':'易溶':'待查',73,h===1);
          }));
      })+words(22,95,'甲',30)+words(22,136,'乙',30)+
      drag(0,rect(49+(n-1)*96,41,94,116,'#de714a02',5,clay,2.5),96)+steps(3,n,0),
      '查'+(k?'溶解性':'外观')+'，当前是'+cols[n-1]+'栏。'+(h?'有溶解性附页。':'附页缺失。')+
        (n===3?h?'两者在水中的溶解性有差别。':'只能记为待查。':n===1?'颜色均为白色。':'都呈固态。')+(k&&n<3?'移到溶解情况栏核对。':'')];
  },'检查栏目'];
  const reportGaps=()=>['检查五行模拟探究记录。移动观察框，打开“现象”栏与结论对读。明确记下未见变化也属于观察。空白行不能由结论倒推补写。',[R('核查到',1,5,3,'行'),C('记录附件',['只看假设和结论','展开现象'],1),C('原表状态',['第二行留空','找到第二行原记录']),C('计数口径',['明确有变化','有观察记录'],1)],([n,h,d,k])=>{
    const items=[1,d?0:null,0,1,null],calc=items.slice(0,n).filter(v=>k?v!==null:v===1).length;
    return [work('核对探究表',k?'统计有记录行':'只统计有变化')+
      repeat(5,j=>{
        const x=40+70*j,v=items[j];
        return tap(0,j+1,panel(x-31,43,62,112,j<n?paper:fog)+words(x,61,'假设',55,slate,13)+line(x,67,x,77,sea,1.6)+
          (h?v===null?rect(x-24,80,48,32,fog,2):tag(x,96,v?'变':'未见',54,v?mint:tea):words(x,100,'？',45))+
          line(x,115,x,126,sea,1.6)+words(x,145,'结论',55,slate,13));
      })+track(0,n-1,4,40,181,280),
      '核到第 '+n+' 行。第二行原表'+(d?'已找到。':'留空。')+'要数'+(k?'所有明确现象。':'变化。')+(h?'前 '+n+' 行可计 '+calc+' 行。':'现象未展开，不能仅凭结论核实。')];
  },'对照假设和证据'];
  const negatives=()=>['在九条匿名性质记录中，先设置“明显变化”条数，再圈选“明确未见”条数。其余留空。看看把空白误当作否定，会多算几份明确报告。',[R('明显变化',0,9,4,'份'),R('拟标未见',0,9,2,'份'),C('模拟整理',['留空待查','把空白误归未见'])],([a,b,k])=>{
    const u=Math.min(b,9-a),miss=9-a-u;
    return [work('性质记录 · 共九份',k?'误归演示':'保留缺项')+
      repeat(9,j=>{
        const x=64+(j%3)*116,y=60+Math.floor(j/3)*37,t=j<a?0:j<a+u?1:2;
        return tap(0,j+1,tag(x,y,t===0?'有变化':t===1?'明确未见':k?'误作未见':'留空',107,t===0?mint:t===1?sky:k?peach:fog));
      })+track(0,a,9,25,181,126)+track(1,b,9,209,181,126),
      '有变化 '+a+' 份，拟标未见 '+b+' 份，实际可标 '+u+' 份。'+(b!==u?'已到九份上限。':'')+'明确观察共 '+(a+u)+' 份。'+(k?'误归会多计 '+miss+' 份否定记录。':'留空 '+miss+' 份，暂不判断。')];
  },'核对空白和否定'];
  register([
    ["chemistry.beijing9-lower-element-list","辨认海水含量排序的统计对象","海水元素丰度资料与主要离子清单统计对象不同。","北京版（2022课标） · 九年级下册 · 印刷第 95 页",'seawater'],
    ["chemistry.separate-a-visual-concentration-clue-from-a-reported-mass-fraction","区分颜色线索和质量分数证据","章节开头区分有色液体的颜色直觉与用单位溶液定量表示浓稀，本题只使用抽象展板。","科粤版（2022年版课标修订） · 九年级下册 · 印刷第46页",'massFraction'],
    ["chemistry.beijing9-lower-physical-index","从碱的物性表选择恰当栏目","资料把碱的颜色、状态与溶解情况分作不同项目。","北京版（2022课标） · 九年级下册 · 印刷第 79 页",'physicalColumns'],
    ["chemistry.hujiao-nine-upper-folio-135","核实探究表里的证据缺项","续表和问题讨论要求检查现象能否支持结论。","沪教版（2022课标） · 九年级上册 · 印刷第 135 页",'reportGaps'],
    ["chemistry.hujiao-nine-upper-folio-71","识别观察表的空栏与明确否定","性质记录表把实验现象与结论分开填写。","沪教版（2022课标） · 九年级上册 · 印刷第 71 页",'negatives']
  ],{seawater,massFraction,physicalColumns,reportGaps,negatives});

  const sun=(x,y,s=1)=>place(x,y,dot(0,0,15,gold,orange,1)+repeat(12,i=>line(0+18*sin(i*30),18*cos(i*30),23*sin(i*30),23*cos(i*30),brass,2.4)),s);
  const works=(x,y,s=1)=>place(x,y,rect(-22,-24,9,29,clay,1)+rect(-4,-23,11,32,slate,1)+
    path('M-32 21V-4L-8 -17V-4L10 -13V-4L30 -13V21Z',tea,deepGold)+repeat(4,i=>rect(-26+i*14,1,9,12,i%2?sky:teal,0)),s);
  const layers=(x,y,w,n)=>path('M'+x+' '+y+'v'+(n*8)+'h'+w+'v-'+(n*8)+'Z',tea,bronze)+
    repeat(n,j=>path('M'+x+' '+(y+j*8)+'q'+(w/4)+' -5 '+(w/2)+' 0t'+(w/2)+' 0v4q-'+(w/4)+' 4 -'+(w/2)+' 0t-'+(w/2)+' 0Z',[slate,amber,earth,bronze][j%4]));
  const atmosphere=()=>['把一份虚构排放清单的两栏分开调节。左边只给出二氧化硫、氮氧化物这一组的记录指标，右边另记二氧化碳。数值随你指定，不根据排放条数推算降雨酸性或气温。',[R('含硫、含氮一栏',0,6,2,'格'),R('二氧化碳一栏',0,6,5,'格'),C('追踪',['降水酸性','温室效应']),C('对照',['只看本期','与上期比'],1)],([a,b,k,h])=>{
    const val=k?b:a,delta=val-4;
    return [work('大气资料 · 查'+(k?'温室效应':'降水酸性'),h?'上期均 4 格':'只查本期')+
      repeat(2,j=>{
        const x=91+178*j,v=j?b:a;
        return tap(2,j,panel(x-81,43,162,112,j===k?mint:paper)+
          (j?carbonDioxide(x,75,.76)+arrow(x-48,96,x-48,57,rose,2.5)+arrow(x+51,66,x+51,97,rose):
            cloud(x,62,.91,silver)+repeat(4,s=>drop(x-34+s*23,88,.62)))+
          words(x,119,j?'CO₂':'SO₂ 和氮氧化物',148)+
          stripe(x-66,132,v,6,132,j?rose:blue)+(h?line(x+21,125,x+21,149,bronze,2.4):''));
      })+track(0,a,6,25,181,126)+track(1,b,6,209,181,126),
      '左 '+a+' 格、右 '+b+' 格。'+(k?'重点核对长时间的大气 CO₂ 资料。':'重点追踪左栏物质在大气中向酸性物质的转化。')+
        (h?'所选栏比上期'+(delta?delta>0?'增加 '+delta+' 格。':'减少 '+(-delta)+' 格。':'不变。'):'当前没有加入上期资料。')+'两类排放不一定同向变化。'];
  },'核对排放和作用'];
  const installation=()=>['校园安装光伏板。电表记录、原供电被替代的电量和设施数量是三项数据。模型按每块板本期 3 kWh 的假设记录，先核实电表，再检查其中多少计入替代。',[R('面板块数',1,8,5,'块'),R('拟计替代',0,24,9,'kWh'),C('材料',['只有安装图','附本期电表','另附替代记录'],1),C('估算条件',['未附排放因子','假设每度减 0.4 kg'])],([n,d,k,h])=>{
    const gross=3*n,ok=d<=gross;
    return [work('低碳设施 · '+['安装','发电','替代'][k],h?'附示例因子':'不作排放换算')+
      tap(2,(k+1)%3,panel(9,43,167,112)+repeat(n,j=>solarPanel(34+39*(j%4),69+Math.floor(j/4)*34,.64))+
        words(92,142,n+' 块面板',148))+
      panel(185,43,165,112)+words(268,65,k?'发电 '+gross+' kWh':'电表未附',151)+
      bar(199,75,136,k?gross:0,24,teal)+words(268,117,k===2?'替代 '+d+' kWh':'替代记录未附',149)+
      bar(199,127,136,k===2?d:0,24,ok?plum:rose)+track(0,n-1,7,25,181,126)+track(1,d,24,209,181,126),
      '安装 '+n+' 块，拟计替代 '+d+' kWh。'+(k?'本期给定电表 '+gross+' kWh。':'只凭安装图还不能登记发电量。')+
      (k<2?'还缺替代证据。':!ok?'替代电量超过本期发电，需复核。':h?'只按本题边界估算，减少 '+fmt(.4*d)+' kg CO₂。':'代替的电量已有记录。')+(h?'模型因子为 0.4 kg CO₂/kWh。':'缺少排放因子。')];
  },'查实际替代'];
  const radiation=()=>['点开太阳到地面或地面到大气的辐射路径，拖动查看光路展开。再改变八条红外光路中示意被吸收的条数。方向箭头表示能量去向，线条数不是实际辐射占比，也不推算气温。',[C('追踪来源',['太阳入射','地表红外']),R('示意吸收',0,8,4,'条'),R('展开进度',1,3,2,'段'),C('后续资料',['只看吸收','示意大气发射'],1)],([k,n,p,h])=>{
    const positions=[0,4,2,6,1,5,3,7],taken=j=>positions[j]<n;
    return [board(navy)+repeat(30,i=>dot(i*73%350,37+(i*19)%47,1,'#d6f3ff80'))+
      rect(0,89,360,32,'#5593b470',2)+
      path('M0 161Q170 130 360 161V200H0Z',teal)+path('M0 163Q170 132 360 163V198H0Z','#27536d')+
      sun(42,64,.83)+
      fade(k ? .4 : 1,repeat(3,j=>arrow(58,66+8*j,58+p*16,66+8*j+(84-8*j)*p/3,lemon,2.9)))+
      fade(k?1:.38,repeat(8,j=>{
        const x=130+29*j,stop=taken(j);
        return arrow(x,146+11*((x-180)/180)**2,x,p===1?123:stop?109:p===2?80:48,'#ffa78c',2.8)+
           (stop?carbonDioxide(x,98,.34):'')+
           (stop&&p===3&&h?arrow(x-7,85,x-12,51,sand,2)+arrow(x+7,112,x+13,138,sand,2):'');
      }))+
      tap(0,0,tag(86,20,'太阳入射',152,k?paper:sand))+
      tap(0,1,tag(271,20,'地表红外',155,k?peach:paper))+
      tap(3,1-h,tag(94,180,h?'吸收与发射':'只看吸收',157,sky))+
      track(1,n,8,194,180,137),
      (k?'地表发出的红外辐射。':'太阳辐射到达地表。')+'图示第 '+p+' 段，设 '+n+' 条红外光路被吸收，'+(8-n)+' 条穿过。'+
        (h?'末段用黄箭头表示大气也向不同方向发射红外辐射。':'暂未标出大气向外发射的部分。')+'吸收后发射与直接反射要区分。'];
  },'核对来源与去向'];
  const costs=()=>['为同一批校园展示牌比较两种材料。分别调节乙的采购费、用水和排放记录，看较低的采购费是否一定伴随较少的环境代价。数字均为另设的批次记录。',[R('乙采购费',20,100,40,'元',10),R('乙用水',0,20,15,'L'),R('乙排放量',0,10,6,'kg'),C('关注指标',['采购费','用水','排放'],1)],([c,w,e,k])=>{
    const names=['采购费','用水','排放'],units=['元','L','kg'],a=[60,10,5],b=[c,w,e],max=[100,20,10],diff=b[k]-a[k],better=b.filter((v,j)=>v<a[j]).length;
    return [work('同等数量的展牌',names[k])+
      repeat(3,j=>{
        const x=62+118*j,H=69;
        return tap(3,j,panel(x-53,44,106,116,k===j?ivory:paper)+
          words(x,63,names[j]+' · '+units[j],96,slate,13)+
          repeat(2,i=>{
            const v=(i?b:a)[j],height=v*H/max[j],u=x+(i?22:-22);
            return rect(u-14,138-height,28,height,i?plum:teal,2)+words(u,155,v,39,ink,13);
          }));
      })+tap(3,(k+1)%3,tag(179,181,'左为甲 · 右为乙 · 乙有 '+better+' 项较低',314,sky)),
      '乙 '+c+' 元、用水 '+w+' L、排放 '+e+' kg。'+names[k]+'比甲'+(diff?(diff>0?'多 ':'少 ')+abs(diff)+' '+units[k]:'相同')+'。三项单位不同，不能把原数直接相加。'];
  },'检查多项指标'];
  const waterOutcome=()=>['某模拟工程计划将一项水质指标从 8 mg/L 降到 4 mg/L。按项目时点回放设计、施工和复测。核对点位一致性，再判断该指标在这次记录中是否达到计划值。计划值只属于示例。',[R('资料阶段',1,3,2,'段'),R('复测示例',1,10,5,'mg/L'),C('点位',['同一处','另一处']),C('凭证',['只附规划','附检测记录'],1)],([n,v,h,k])=>{
    const visible=n===3&&k;
    return [work(['方案','施工','复测'][n-1],h?'异地样本':'原点位')+
      rect(8,46,344,109,grass,6)+path('M9 116Q111 66 166 104T351 79V154H9Z',water)+
      tap(2,1-h,station(60,126,true,blue)+station(h?281:60,h?119:126,n===3,rose))+
      works(142,78,.87)+
      tag(58,65,'初始 8',95,paper)+tag(266,67,visible?'复测 '+v:'复测待查',121,visible?mint:paper)+
      tap(3,1-k,tag(174,138,k?'选用检测记录':'仅有规划',137,ivory))+
      track(0,n-1,2,25,181,126)+track(1,v-1,9,209,181,126),
      '第 '+n+' 阶段，复测值设为 '+v+' mg/L，'+(h?'变更点位。':'点位一致。')+(k?'选用复测单。':'没有复测单。')+
        (!visible?'计划目标还不能当成实测值。':h?'不能直接代替原点位结果。':'这次读数'+(v<=4?'达到':'没有达到')+'计划，不能据此评价其他指标。')];
  },'查方案与实测'];
  const watershed=()=>['查看三个时期内外来养分的输入记录和水中溶解氧读数。拖动时间标记，分别换地点或换指标。两栏来自虚构观测，不根据一栏自动计算另一栏。',[R('时期',1,3,2,'期'),C('入水记录',['氮','磷']),C('水质记录',['原观测点','另一地点']),C('查阅',['输入','水质','并读'],2)],([n,p,k,h])=>{
    const v=(p?[1,2,3]:[5,9,8])[n-1],o=(k?[7,5,6]:[7,6,4])[n-1];
    return [work('养分输入与水质 · 第 '+n+' 期',k?'异地':'同地')+
      rect(8,42,344,113,grass,7)+path('M8 115L123 71L206 110L352 78V155H8Z',water)+
      tap(1,1-p,fade(h===1 ? .37 : 1,tag(96,65,(p?'磷':'氮')+'输入 '+v+' kg',155,paper)+arrow(58,90,120,134,blue,3.2)+repeat(v,j=>dot(36+13*j,100+(j%2)*10,4,blue))))+
      tap(2,1-k,fade(h===0 ? .37 : 1,tag(266,63,'溶解氧 '+o+' mg/L',164,paper)+station(k?316:227,128,true,teal)+
       repeat(o,j=>dot(200+19*j,100+(j%2)*11,5,paper,slate,1))))+
      steps(3,n,0),
      '第 '+n+' 期，'+(p?'磷':'氮')+'输入 '+v+' kg，溶解氧 '+o+' mg/L。'+(k?'两处记录。':'同一点位。')+
        ['前者是进入水体的量。','后者是水质指标。','两者量纲不同，不能直接相减或据此确定唯一原因。'][h]];
  },'核对输入与指标'];
  register([
    ["chemistry.beijing-nine-upper-bj-emissions","区分酸雨来源与温室效应增强的证据","二氧化硫和氮氧化物等可在大气中转化成酸性物质，增加降水的酸性。二氧化碳等温室气体增加会增强温室效应。减少一类排放，另一类排放未必同步减少。","北京版（2022课标） · 九年级上册 · 教材第 131 页",'atmosphere'],
    ["chemistry.beijing-nine-upper-bj-policy","区分低碳设施建设与实际减排记录","建筑和交通设施可以提供低碳选择，但评估成效要看实际使用和能源替代量，不能把设施数量当作减排量。","北京版（2022课标） · 九年级上册 · 教材第 186 页",'installation'],
    ["chemistry.beijing-nine-upper-bj-radiation","由地表辐射资料辨别温室效应","二氧化碳等温室气体能吸收地表发出的部分红外辐射。说明这一过程要看辐射的来源与去向。","北京版（2022课标） · 九年级上册 · 教材第 165 页",'radiation'],
    ["chemistry.beijing-nine-upper-bj-trade","区分经济成本与环境影响的评价指标","一项技术在费用、资源消耗和污染物排放几方面可能表现不同，要把各项证据分别列出。","北京版（2022课标） · 九年级上册 · 教材第 155 页",'costs'],
    ["chemistry.beijing9-lower-process-eval","区分水质治理方案和实际成效","工程案例用流程图连接问题、目标与效果评价。","北京版（2022课标） · 九年级下册 · 印刷第 88 页",'waterOutcome'],
    ["chemistry.field-runoff-indicators","区分水体污染的输入线索和水质变化","教材说明氮、磷可随水进入附近水体，并讨论溶解氧变化。分析资料要把进入水体的物质与水质指标分开记录。","科粤版（2022年版课标修订） · 九年级下册 · 印刷第102页",'watershed']
  ],{atmosphere,installation,radiation,costs,waterOutcome,watershed});

  const sampleScale=()=>['同一温压下，假设 1 L 二氧化碳样品的质量是 1.8 g。换大容器并逐期翻阅某企业排放账。跟踪两组数，检查哪一项比值不随样品大小而变。',[R('样品体积',1,5,2,'L'),R('排放记录',1,4,3,'期'),C('比较',['样品质量','单位体积质量'])],([n,k,m])=>{
    const a=[4,6,3,5];
    return [work('同温同压 · 二氧化碳','两种数据尺度')+
      tap(2,1-m,panel(9,43,168,112)+repeat(n,j=>rect(21+29*j,57,28,60,sky,3,slate)+repeat(3,i=>carbonDioxide(35+29*j,67+i*20,.29)))+
        words(93,144,m?'1.8 g/L':fmt(1.8*n)+' g',145))+
      panel(184,43,165,112)+repeat(4,j=>tap(1,j+1,rect(201+36*j,123-a[j]*12,26,a[j]*12,k===j+1?teal:fog,2)))+
        words(267,144,'第 '+k+' 期 '+a[k-1]+' t',145)+track(0,n-1,4,27,180,125)+track(1,k-1,3,207,180,125),
      n+' L 样品，'+(m?'质量除以体积仍为 1.8 g/L。':'质量为 '+fmt(1.8*n)+' g。')+'第 '+k+' 期排放 '+a[k-1]+' 吨，排放变化不能说明气体密度变化。'];
  },'核对数据尺度'];
  const allocate=()=>['把十份原料分流到材料与燃料两条路径。筛看使用阶段的模拟记录，或补上加工数据。每份排放指数只是练习设定，不代表全生命周期评估。',[R('用于材料',0,10,4,'份'),R('燃料使用指数',1,5,3,'/份'),C('核算范围',['只计燃料使用','含两路加工'])],([n,k,h])=>{
    const f=10-n,v=f*k;
    return [work('资源流向','加工指数均设为 1 / 份')+
      works(53,98,1.15)+arrow(89,96,138,62,n?teal:fog,2+n*.5)+arrow(89,100,138,135,f?clay:fog,2+f*.5)+
      repeat(2,i=>tap(2,1-h,tag(234,63+i*65,['材料 '+n,'燃料 '+f][i]+' 份 · 指数 '+[n*h,v+f*h][i],185,i?peach:mint)+
        stripe(143,82+i*65,[n,f][i],10,184,i?clay:teal,11)))+steps(11,n,0,0),
      n+' 份用于材料，'+f+' 份作燃料。使用指数 '+f+' × '+k+' = '+v+'，'+(h?'另计加工 10，合计 '+(v+10)+'。':'尚未计加工。')+'两路提供的产品和服务也不同。'];
  },'按边界合计'];
  const fossil=()=>['在地层剖面上区分新探明的储量和新形成的资源。模型起初已知 12 份，另有 6 份未探明。每年用两份，几年内自然补给忽略不计。',[R('使用年数',0,6,3,'年'),C('勘查范围',['原区','另探明一处']),C('地质资料',['煤','石油','天然气'],2)],([n,h,p])=>{
    const a=12-2*n,b=h*6;
    return [work('地层示意 · '+['煤','石油','天然气'][p],'已知剩余 '+(a+b)+' 份')+
      layers(12,47,336,13)+repeat(2,i=>tap(1,1-h,panel(22+179*i,63,137,74,i&&!h?slate:paper)+
        (i&&!h?words(270,105,'未探明',112,paper):repeat(i?6:a,j=>bead(41+179*i+20*(j%6),85+28*(j>5),8,[night,bronze,water][p])))))+
      steps(7,n,0,0),
      ['煤','石油','天然气'][p]+'，'+n+' 年用掉 '+2*n+' 份。'+(h?'新探明的 6 份原先就存在。':'调查只覆盖原区。')+'已知 '+(a+b)+' 份，模型中两区实际共余 '+(a+6)+' 份。地质形成时间远超这段使用期。'];
  },'核对存量变化'];
  const conserve=()=>['给模拟节水海报配上前后两期水表差值。先看总量，再按人日折算。前期 100 人日用了 500 L。只有可比记录才便于描述变化。',[R('本期用水',100,800,400,'L',50),R('本期人日',50,200,75,'人日',25),C('证据',['仅有海报','附两期水表','另附人日数'],1)],([v,n,k])=>{
    const m=k===2,a=m?5:500,b=m?v/n:v;
    return [work('节水倡议',k?(m?'L / 人日':'两期用量 · L'):'未附记录')+
      tap(2,(k+1)%3,panel(10,42,100,113,grass)+drop(60,82,1.25,water)+words(60,138,'珍惜水源',84))+
      repeat(2,i=>words(154,70+56*i,['前期','本期'][i],43)+bar(183,56+i*56,149,k?[a,b][i]:0,m?16:800,i?teal:sea)+words(256,93+i*56,k?fmt([a,b][i]):'未知',141))+
      track(0,v-100,700,25,181,126)+track(1,n-50,150,209,181,126),
      '练习设定 '+v+' L、'+n+' 人日。'+(!k?'海报只能说明倡议。':(m?'每人日用量':'用水总量')+(a===b?'相同':b<a?'下降':'增加')+'。'+(m?'仍需检查其他用水条件。':'再看参与规模是否相同。'))];
  },'比较用水强度'];
  register([
    ["chemistry.hujiao-nine-upper-folio-141","把二氧化碳的性质和环境议题分开","章首页归纳二氧化碳性质、用途和环境影响。","沪教版（2022课标） · 九年级上册 · 教材第 141 页",'sampleScale'],
    ["chemistry.hujiao-nine-upper-folio-23","对照资源用途与环境代价","化石资源的多种用途带来利用方式的权衡。","沪教版（2022课标） · 九年级上册 · 印刷第 23 页",'allocate'],
    ["chemistry.identify-fossil-fuel-origin-and-renewability-with-the-replenishment-timescale","用形成和补给时标判断煤、石油、天然气的资源属性","煤、石油、天然气主要由古代生物来源的有机物经历漫长地质过程形成。人类利用周期里补给过慢，通常归为不可再生资源。由原料加工得到的燃料要沿来源追溯，使用是否更清洁需另看实际排放及边界。","人教版（2022课标） · 九年级上册 · 印刷第 169 页",'fossil'],
    ["chemistry.pair-a-water-conservation-message-with-a-record-that-could-check-it","把节水提示与能核实效果的纸面记录对应","第90页课后题请读国家节水标志，解释它留下的提示。选练用标志类提示区分行动目标和已取得的证据。","人教版（2022课标） · 九年级上册 · 印刷第 90 页",'conserve']
  ],{sampleScale,allocate,fossil,conserve});

  const battery=(x,y,p,s=1)=>place(x,y,rect(-32,-17,64,34,slate,6)+rect(32,-6,6,12,slate,1)+rect(-28,-13,56,26,night,3)+stripe(-25,-10,p,6,52,lime,20),s);
  const lamp=(x,y,on,s=1)=>place(x,y,rect(-8,-32,15,66,steel,3,slate)+rect(-21,31,40,6,silver,2)+rect(-27,-36,53,9,slate)+
    (on?path('M9 -30H25L38 29H8Z','#ffd06172'):'')+rect(10,-29,15,6,on?lemon:fog,3,slate),s);
  const lampLedger=()=>['点亮校园灯，沿两条路径补回收铝用量与电力台账。示例每套支架使用铝 2 kg，灯具功率 20 W。调节时长，看哪些记录随之改变。',[R('灯具数',1,5,3,'套'),R('运行',0,10,4,'小时'),C('已查凭证',['支架用料','电表','两者都有'],2)],([n,t,h])=>{
    const v=fmt(n*t*.02);
    return [work('支架与供电','使用 '+t+' 小时')+
      tap(2,0,tag(80,60,h===1?'用料待核':'再生铝 '+2*n+' kg',139,mint))+
      tap(2,1,tag(80,137,h===0?'电量待核':v+' kWh',139,sand))+
      arrow(151,60,185,105,h===1?fog:teal)+arrow(151,137,196,84,h===0?fog:clay)+
      repeat(n,j=>lamp(194+32*j,106,t>0,.81))+
      track(0,n-1,4,25,181,126)+track(1,t,10,209,181,126),
      n+' 套，运行 '+t+' 小时。'+(h===1?'缺用料凭证。':'支架用料 '+2*n+' kg。')+(h===0?'供电记录未附。':'用电 '+v+' kWh，电表不能说明发电来源。')+'使用时长不会改变已安装支架的材料用量。'];
  },'核对两路凭证'];
  const powerChain=()=>['回放一个负载逐段用电。假设储能电池只够工作 3 段，另两种电源不配储能。改变光照或外供反应物是否持续，检查哪个条件影响当前输出。只比较能量来源，不比较效率。',[C('电源',['储能电池','燃料电池','光伏'],1),R('用电时段',1,6,2,'段'),C('外供反应物',['中断','持续'],1),C('光照',['无光','有光'])],([k,t,h,q])=>{
    const on=[t<=3,h,q][k],c=on?teal:sea;
    return [work('第 '+t+' 段','有色格表示该段可供电')+
      tap(2,1-h,tag(70,63,h?'持续供料':'供料中断',114,h?mint:fog))+
      tap(3,1-q,tag(70,110,q?'光照充足':'无光',114,q?sand:fog))+
      (k?arrow(127,k===1?63:110,159,85,c):'')+
      tap(0,(k+1)%3,[battery(194,85,2*Math.max(0,4-t)),panel(161,60,68,52)+repeat(6,j=>rect(167+j*9,67,6,38,j%2?water:slate,1)),solarPanel(194,85,1.2,q?cobalt:slate)][k])+
      arrow(235,85,286,85,c,3)+lamp(307,90,on)+
      repeat(6,i=>tap(1,i+1,rect(14+55.5*i,137,50,20,i<t?([i<3,h,q][k]?teal:peach):fog,3)))+steps(6,t,1),
      '第 '+t+' 段，'+['电池段初剩 '+Math.max(0,4-t)+' 段电量','燃料电池要持续获得反应物','光伏依赖光能'][k]+'。当前'+(h?'供料':'断料')+'、'+(q?'有光':'无光')+'，所选电源'+(on?'可以':'不能')+'供电。'];
  },'检查断供边界'];
  const orbital=()=>['虚构任务限重 9 kg，每期需电 80 Wh。光伏阵每片 2 kg，完全展开且受光时每片按 10 W 估算。拖动展开锁定的片数，核对电量和验证阶段。',[R('携带片数',1,6,4,'片'),R('完全展开',0,6,3,'片'),R('有效光照',1,5,3,'h'),C('样机资料',['地面试验','在轨短测','长期记录'],1)],([n,m,h,k])=>{
    const v=10*m*h,ok=m<=n;
    return [board(navy)+repeat(54,j=>dot(j*71%355,j*31%190,1,'#90b6c851'))+
      tag(180,20,['地面试验','在轨短测','长期记录'][k]+' · '+(ok?v+' Wh':'请核对展开数'),304,paper)+
      sun(44,72,.84)+wire(70,112,296,112)+repeat(n,j=>solarPanel(86+39*j,112,j<m?.69:.26,j<m?cobalt:slate))+
      panel(19,92,46,43,silver)+dot(42,114,13,night,steel,2)+
      tag(180,147,n*2+' kg · 光照 '+h+' h',202,n*2<=9?mint:peach)+steps(7,m,1,0),
      '共 '+n+' 片，展开 '+m+' 片，光照 '+h+' h。'+(!ok?'展开数超过携带，不能估算。':v+' Wh，'+(v>=80?'电量够':'电量不足')+'，'+(n*2>9?'超重。':'未超重。'))+
        ['地面结果不能证明在轨可靠。','在轨短测未覆盖长期表现。','长期记录也需核对任务和环境是否相同。'][k]];
  },'核对任务限制'];
  register([
    ["chemistry.separate-component-material-flow-from-operating-energy-supply-in-a-resource-map","用资源流程图分开核查材料去向和运行能源来源","原页整理图分别列材料和能源两类去向，并把自然资源、利用和环境连接起来。选练用校园设备的虚构台账核查构件用料与运行电力的来源。","人教版（2022课标） · 九年级下册 · 印刷第 112 页",'lampLedger'],
    ["chemistry.trace-energy-conversion-and-material-flows-in-cells-without-confusing-fuel-and-storage","沿输入与输出分辨电池、燃料电池和光伏的能量链","电池放电可借化学变化向外提供电能。燃料电池工作时依赖外部持续供给相应反应物，光伏器件则把光能直接转为电能。比较电源方案还应看真实供电条件、材料和环境边界。","人教版（2022课标） · 九年级下册 · 印刷第 104 页",'powerChain'],
    ["chemistry.compare-space-material-and-energy-designs-with-mission-specific-measurements","用任务约束检验航天新材料和新型能源的选型依据","航天材料和电源选择要满足同一任务的质量、工作环境、时间和可靠性约束。实验室性能、在轨验证和长期使用分别提供不同证据。空间电池阵的质量、光照输出与展开等问题要按相同应用条件核对。","人教版（2022课标） · 九年级下册 · 印刷第 115 页",'orbital']
  ],{lampLedger,powerChain,orbital});

  const phaseChange=()=>['同样是二氧化碳，起初的位置相同吗？逐帧回放两段示意，把六个追踪标记按初始状态和气态分别计数。箭头只表示干冰升华时的传热方向。',[C('片段',['干冰逐渐消失','汽水冒泡']),R('进入气相',0,6,3,'格'),C('观察',['整体','追踪微粒'],1)],([k,n,h])=>{
    const left=6-n;
    return [work(k?'汽水中的二氧化碳':'固态二氧化碳','气相 '+n+' 格')+
      (k?glassJar(173,147,85,142,water,.7):rect(96,147,149,7,steel,2)+
        (n>0&&n<6?repeat(2,j=>arrow(44+254*j,121,104+137*j,121,clay,4)):'')+
        repeat(left,j=>rect(114+j%3*39,122-24*Math.floor(j/3),38,24,sky,2,sea)))+
      repeat(6,j=>{
        const gas=j>=left,x=gas?50+j*43:k?127+j%3*43:133+j%3*39,y=gas?48+j%2*12:k?132-23*Math.floor(j/3):134-24*Math.floor(j/3);
        return h?carbonDioxide(x,y,.42):gas?dot(x,y,6,glass,sea):'';
      })+tap(2,1-h,tag(301,93,h?'示意微粒':'整体图',96,ivory))+steps(7,n,1,0),
      (h?'标记显示。':'暂时隐藏分子。')+left+' 格仍'+(k?'溶于液体':'处于固态')+'，'+n+' 格进入气相。'+(k?'这里发生气体逸出，没有固态干冰。':'常压下从固态直接变成气态，升华吸热。')];
  },'追溯气体来源'];
  const flame=(x,y,s=1)=>place(x,y,path('M0 0Q-21 -3 -7 -24L-6 -15Q5 -29 0 -42Q28 -11 4 -1Z',orange,clay)+path('M0 0Q-9 -3 1 -22Q13 -7 0 0Z',lemon),s);
  const gasControl=()=>['只看档案回放。甲为参照，切换乙的记录位置，向后拖动到第 3 帧。检查起始火焰大小是否匹配，再核对独立的气体分析是否对应同一位置。',[R('回放',1,3,2,'帧'),C('乙记录',['上部','下部'],1),C('乙初始',['与甲相同','较大']),C('成分资料',['未附','乙下部已检出 CO₂'])],([n,j,h,k])=>{
    const off=n===3&&j;
    return [work('模拟档案 · 第 '+n+' 帧',k?'附下部分析':'成分待核')+
      repeat(2,i=>tap(i?1:2,i?1-j:1-h,panel(15+170*i,41,158,114)+
        rect(85+170*i,119,15,26,tea,2,bronze)+line(93+170*i,111,93+170*i,120,night)+
        (i&&off?'':flame(93+170*i,114,(i&&h?1.08:.8)*(i&&j&&n===2?.52:1)))+
        words(94+170*i,61,i?'乙 · '+(j?'下部':'上部'):'甲 · 参照',140)))+steps(3,n,0),
      '第 '+n+' 帧，乙'+(j?'下部':'上部')+(off?'可见火焰熄灭。':'仍有火焰。')+(h?'起始大小不同，不能单独比较环境。':'起始大小相同。')+(k?(j?'独立记录支持含有二氧化碳。':'下部报告不能代替上部。'):'火焰表现不能单独确定气体名称。')];
  },'查同位对照'];
  const cloudJar=(x,y,n,c=water)=>glassJar(x,y,77,72,c,.69)+repeat(n*7,j=>dot(x-28+(j*17%55),y-7-(j*13%41),2+j%3,'#fefdfa',silver,.55));
  const differentTests=()=>['两类检验记录共用一个样品号。阅读模拟指示色或石灰水记录，再让空白记录与样品并排。颜色仅按本页参照解读，档案未列可能的干扰。',[C('资料',['指示色','石灰水'],1),R('观察时点',1,3,2,'期'),C('空白背景',['保持不变','同步改变'])],([k,t,p])=>{
    const v=t-1;
    return [work(k?'浑浊记录':'参照 · 本页偏红提示酸性','期次 '+t)+
      repeat(2,i=>tap(2,1-p,words(95+i*168,57,i?'样品':'空白',124)+
        cloudJar(95+i*168,147,k&&(p||i)?v*3:0,k?sky:(i||p)?['#b5a4ce','#d991aa','#c74b77'][v]:'#b5a4ce')))+steps(3,t,1),
      '第 '+t+' 期，'+(k?'查浑浊度。':'查指示色。')+(p?'空白同步变化。':'空白保持原状。')+(!v?'尚无差异。':p?'先查背景，不能只归因于样品。':k?'符合给定检验下的二氧化碳特征，仍应排查干扰。':'记录支持酸碱性改变，不能独自确定气体。')];
  },'核对两类证据'];
  const soda=()=>['翻看汽水录像并清点可见气泡，打开同批气体分析档案。追加画面，能代替有鉴别力的检验吗？',[R('可见气泡',1,12,5,'个'),C('检验资料',['未附','石灰水变浑浊']),C('其他可能气体',['未排查','已排除相同干扰'])],([n,h,k])=>[
    work('录像定格',k?'有排查记录':'未排查干扰')+
    glassJar(86,148,98,106,amber,.86)+repeat(n,j=>dot(50+j%4*24,138-20*Math.floor(j/4)-3*(j%3),4+j%3,ivory,bronze,1))+
    arrow(147,107,193,107,h?teal:fog)+tap(1,1-h,h?cloudJar(257,149,7):tag(264,106,'检验记录缺页',134,ivory))+
    words(256,58,h?'附同批记录':'待核',141)+steps(12,n,0),
    '画面共 '+n+' 个气泡。'+(h?'同批资料记载浑浊。':'缺少检验记录。')+(k?'已排查干扰。':'干扰未排除。')+(k&&h?'两项资料共同支持二氧化碳判断。':'气泡数量本身不能给出气体名称。')
  ],'查气体名称依据'];
  const photosynthesis=()=>['追踪光合作用示意中的碳。把三份带标记的碳分配给已固定的有机物和剩余二氧化碳，再点看能量来源和产物。标记仅追踪碳，不表示完整反应式或转化速率。',[R('固定的碳',0,3,2,'份'),C('另看路径',['光能','水','氧气'])],([n,k])=>[
    work('叶片中的碳去向',['光提供能量','水是原料','氧气为产物之一'][k])+
    repeat(3-n,j=>carbonDioxide(58,57+j*37,.78))+
    arrow(96,95,137,95,slate)+leafBlade(162,151,1.86,8,teal)+
    repeat(n,j=>atom(169,69+27*j,11,slate,'C'))+
    tap(1,(k+1)%3,k===0?sun(297,95,1.2)+arrow(254,94,211,94,bronze,3):k===1?waterModel(295,94,1.6)+arrow(252,94,211,94,deep,3):
      arrow(207,94,256,94,plum,3)+atom(282,95,14,rose,'O')+atom(311,95,14,rose,'O'))+steps(4,n,0,0),
    '仍在二氧化碳中的碳 '+(3-n)+' 份，进入有机物 '+n+' 份。'+['光提供能量，不提供碳。','水也参与反应，但不含碳。','氧气是释放的产物之一，不携带碳。'][k]
  ],'数清碳的去向'];
  const bottleMap=()=>['移动图中记录针，切换另一张编号不同的图，再对照档案写明的取样位置。相同字母能跨图通用吗？',[R('记录针位置',0,2,1,'区'),C('图例顺序',['A 在上','C 在上']),C('资料注明',['瓶口','瓶中','瓶底'],2)],([j,k,h])=>{
    const mark=i=>'ABC'[k?2-i:i],pos=i=>['瓶口','瓶中','瓶底'][i];
    return [work('位置对读','图例 '+(k?'乙':'甲'))+
      path('M75 42H135V65L166 83V154H44V83L75 65Z',glass,slate,2)+
      repeat(3,i=>tap(0,i,tag(104,53+i*44,mark(i),48,j===i?sand:paper)))+
      drag(0,arrow(196,53+j*44,139,53+j*44,rose,3),44,true)+tap(2,(h+1)%3,tag(271,52,'档案 · '+pos(h),130,ivory))+
      tag(271,125,'针 · '+pos(j),130,mint)+steps(3,j,0,0),
      '图 '+(k?'乙':'甲')+' 的 '+mark(j)+' 对应'+pos(j)+'，记录来自'+pos(h)+'。'+(h===j?'位置一致，尚未涉及气体性质。':'尚未对齐。按本图图例定位。')];
  },'核对位置编号'];
  register([
    ["chemistry.beijing-nine-upper-bj-use","按性质解释二氧化碳的不同用途","干冰是固态二氧化碳，常压下升华成气体时从周围吸热，可用来制冷。汽水冒泡则主要是溶解的二氧化碳逸出。","北京版（2022课标） · 九年级上册 · 教材第 181 页",'phaseChange'],
    ["chemistry.check-carbon-dioxide-collection-and-property-records-with-position-and-comparison-controls","用分点取样和独立性质对照核验二氧化碳实验记录","制取气体的记录可由收集位置、气体鉴别与性质对照组成。对二氧化碳，观测到火焰在富二氧化碳环境中熄灭可说明给定样品和条件下不支持该燃烧。气体身份仍以相应独立资料核对。","人教版（2022课标） · 九年级上册 · 印刷第 148 页",'gasControl'],
    ["chemistry.distinguish-carbon-dioxide-identification-from-water-response-and-dilution","用对照分开二氧化碳检测和溶液性质变化的证据","部分二氧化碳进入水后可使溶液呈酸性，酸碱指示的变化量依条件而异。石灰水出现浑浊可作为课堂上检验二氧化碳的典型证据，前提是规定条件和对照可靠。变化量本身还受溶液背景和稀释等因素影响。","人教版（2022课标） · 九年级上册 · 印刷第 138 页",'differentTests'],
    ["chemistry.hujiao-nine-upper-folio-145","区分汽水现象和气体鉴定","汽水冒泡只能说明有气体逸出。结合气体使澄清石灰水变浑浊的现象，并排除有相同现象的干扰气体，才有依据判断它是二氧化碳。","沪教版（2022课标） · 九年级上册 · 印刷第 145 页",'soda'],
    ["chemistry.hujiao-nine-upper-folio-147","依据植物需要解释二氧化碳用途","二氧化碳用途资料联系农业中的物质需求。","沪教版（2022课标） · 九年级上册 · 印刷第 147 页",'photosynthesis'],
    ["chemistry.hujiao-nine-upper-folio-151","区分气体图中的位置标注和判断结论","装置图旁的问题要求分清图上位置和证据含义。","沪教版（2022课标） · 九年级上册 · 印刷第 151 页",'bottleMap']
  ],{phaseChange,gasControl,differentTests,soda,photosynthesis,bottleMap});

  const pond=()=>['翻看模拟水生植物观察记录，图中每个圆圈对应一个可见气泡。将另一时段的气体成分资料移过来，再选择同一时段。哪些证据能配对？',[R('录像时段',1,4,2,'段'),R('分析时段',1,4,3,'段'),C('资料',['录像','另有氧含量'],1)],([n,k,h])=>{
    const q=[2,4,5,3][n-1],v=[24,32,31,27][k-1];
    return [work('观察段 '+n,h?'分析段 '+k:'仅有录像')+
      glassJar(93,153,104,144,water,.85)+sprig(76,149,1)+
      repeat(q,j=>dot(119+10*sin(j*86),133-j*14,5+j%2,paper,teal))+
      tap(2,1-h,panel(190,47,154,108)+words(267,72,h?'氧气体积分数':'未附分析',130)+
        bar(205,87,126,h?v:0,100,teal)+words(267,136,h?v+' %':'第 '+k+' 段待查',120))+
      track(0,n-1,3,25,181,126)+track(1,k-1,3,209,181,126),
      '第 '+n+' 段可见 '+q+' 个气泡。'+(h?'第 '+k+' 段样本含氧 '+v+'%。'+(k===n?'能用于同段讨论，不能断定全部为氧气。':'时段不同，不能直接配对。'):'第 '+k+' 段缺成分资料。')+'气泡计数不等于气体质量。'];
  },'对齐同段记录'];
  const supply=()=>['沿图追踪氧气的去向。先在呼吸供氧与燃烧供氧的模型间切换，再打开燃料路径。分子图标只标注物质身份，不表示真实供氧量。',[C('情境',['呼吸供氧','燃烧供氧']),R('追踪进度',1,3,2,'段'),C('路径',['仅看氧气','另看燃料'])],([k,n,h])=>{
    const lungs=place(287,87,wire(0,-28,0,-2)+wire(0,-2,-14,9)+wire(0,-2,14,9)+
      repeat(2,i=>oval(-16+32*i,18,14,26,'#e8a39e',rose)));
    return [work(k?'燃烧模型':'呼吸模型',h?'分开追踪':'只跟踪氧气')+
      panel(12,47,68,71)+atom(32,81,13,rose,'O')+atom(60,81,13,rose,'O')+
      repeat(3,i=>arrow(84+55*i,82,134+55*i,82,i<n?teal:fog,3))+
      (k?flame(287,116,1.4):lungs)+
      tap(2,1-h,tag(76,140,h?(k?'燃料':'未列燃料'):'氧气',114,h?peach:mint))+
      (h&&k?arrow(139,140,279,121,clay,3):'')+steps(3,n,1),
      '第 '+n+' 段，氧气'+(k?'在燃烧图中起助燃作用。':'沿呼吸路径到达肺部，支持呼吸。')+
      (h?k?'燃料路径另列，不能把助燃物写成燃料。':'这张图没有燃烧供料路径。':'只显示氧气去向。')];
  },'核对所起作用'];
  const candidates=()=>['档案限定为氧气或氮气两种纯气体之一。两者都能在录像里形成气泡。改变气泡数，再加入独立性质记录，看能排除哪些候选。',[R('气泡数',1,8,3,'个'),C('同条件资料',['未附','明显助燃','不支持该燃烧']),C('候选范围',['限定两种','还有未知候选'])],([n,j,h])=>[
    work('候选筛查',h?'另有未知候选':'只有两种')+
    glassJar(70,149,98,91,water,.87)+repeat(n,i=>dot(50+11*(i%4),136-9*i,5,paper,deep))+
    repeat(2,i=>{
      const fits=!j||j===i+1;
      return tap(1,i+1,panel(145,41+60*i,193,54,fits?paper:peach)+
        repeat(2,m=>atom(171+m*29,68+i*60,14,i?cobalt:rose,i?'N':'O'))+
        words(278,73+i*60,fits?'保留':'不符',93));
    })+steps(8,n,0),
    n+' 个气泡不能区分候选。'+['资料不足，两者都保留。','明显助燃与氧气相符。','给定不支持燃烧的记录符合氮气。'][j]+(h?'还有未知候选，不能唯一确定。':'判断范围限于所列两种。')
  ],'按性质筛选'];
  const recordRows=()=>['把三份气体样品和观察表连线。移动观察行的索引，试着遮去一行编号或增加重号。查看还有几行能单凭编号一一回查。',[R('聚焦行',1,3,2,'行'),C('第三行编号',['清晰','模糊','与首行重复']),C('次序',['原表','前两行互换'])],([n,k,h])=>{
    const ids=[h?0:1,h?1:0,k===0?2:k===1?-1:h?0:1],matches=i=>i>=0&&ids.filter(x=>x===i).length===1;
    return [work('样品号 ⇄ 观察表',h?'互换后':'原表次序')+
      repeat(3,i=>ids[i]<0?'':line(101,60+ids[i]*39,195,60+i*39,i===n-1?(matches(ids[i])?teal:rose):sea,i===n-1?3:1.4))+
      repeat(3,i=>tag(58,60+i*39,'气体 '+(i+1),90)+
        tap(0,i+1,tag(267,60+i*39,(ids[i]<0?'？':ids[i]+1)+' · '+['有变化','无变化','有变化'][h&&i<2?1-i:i],150,n===i+1?sand:paper)))+
      steps(3,n,0),
      (h?'互换后':'原次序')+'，第 '+n+' 行'+(matches(ids[n-1])?'能唯一连线。':'需回查缺失或重复编号。')+['号齐。','有缺号。','出现重号。'][k]+'可一一对应 '+ids.filter(matches).length+' 行。'];
  },'按编号回查'];
  const inert=()=>['查看 20 格包装气氛模型。初始氧气占 4 格，改变被氮气替换的氧气格数。再切换到氩气材料记录，核对使用条件是否与原验证一致。此为简化份额图。',[R('替换氧气',0,4,2,'格'),C('核对',['包装气氛','氩气材料资料']),C('应用条件',['原条件 A','新条件 B'])],([n,k,h])=>[
    work(k?'氩气材料对照':'氮气包装示意',h?'条件 B':'条件 A')+
    panel(10,44,163,112)+repeat(20,i=>dot(33+29*(i%5),62+23*Math.floor(i/5),9,i<4-n?rose:i<4?teal:sea))+
    words(264,63,'氧气 '+(4-n)+' / 20',152,rose)+bar(197,75,133,4-n,20,rose)+
    tap(1,1-k,panel(190,107,153,45,k?wash:mint)+words(265,135,k?(h?'氩 · 条件待核':'氩 · 少有反应'):'氮气替换 '+n+' 格',141))+
    steps(5,n,0,0),
    '红色氧气 '+(4-n)+' 格，绿色氮气替换 '+n+' 格，灰色为其余气体。'+(k?'氩气与指定材料在 A 下很少反应。':'减少氧气可减弱与氧气接触。')+(h?'换成 B，需查新条件下的适用性。':'当前为 A 条件。')
  ],'核对应用条件'];
  register([
    ["chemistry.hujiao-nine-upper-folio-165","识别植物气泡记录的证据边界","章末图示给出植物在光照下出现气泡的现象。","沪教版（2022课标） · 九年级上册 · 印刷第 165 页",'pond'],
    ["chemistry.hujiao-nine-upper-folio-47","从供氧用途区分氧气与燃料","氧气的用途展示供给呼吸等多种不同作用。","沪教版（2022课标） · 九年级上册 · 印刷第 47 页",'supply'],
    ["chemistry.hujiao-nine-upper-folio-53","由特征记录判断气体证据是否充分","气体性质资料涉及观察现象与辨别气体的区别。","沪教版（2022课标） · 九年级上册 · 印刷第 53 页",'candidates'],
    ["chemistry.hujiao-nine-upper-folio-70","把氧气资料表的样品和现象对应起来","基础实验的记录表把观察对象和现象逐栏对应。","沪教版（2022课标） · 九年级上册 · 印刷第 70 页",'recordRows'],
    ["chemistry.match-air-components-to-evidence-of-inertness-oxygen-support-and-industrial-use","用具体性质解释空气中的氮气和稀有气体为何有不同用途","空气中氮气占比大，常温下在许多应用条件中反应性较低，可用作保护环境。氩等稀有气体在适用条件下化学反应性低，有些气体在特定放电装置中可发光。用途还需考虑纯度、使用条件和实际安全要求。","人教版（2022课标） · 九年级上册 · 印刷第 33 页",'inert']
  ],{pond,supply,candidates,recordRows,inert});

  const inference=()=>['同类样品在给定条件下都有可见的颜色变化。逐份加入这些旧记录，再给新样品画出预测，最后打开它自己的记录。观察预测和核验结果能否同时成立。',[R('已有事例',1,5,3,'例'),C('对新样品预测',['也变色','无变化']),C('新记录',['未公开','可见变色','未见变色'])],([n,k,h])=>{
    const match=h===1+k;
    return [work('同类资料 '+n+' 例',h?'打开新记录':'只作预测')+
      repeat(n,j=>tap(0,j+1,glassJar(30+j*34,117,55,26,magenta,.72)))+
      arrow(185,97,210,97)+tap(1,1-k,glassJar(236,117,60,43,k?sky:magenta))+
      tap(2,(h+1)%3,h?glassJar(313,117,60,43,h===1?magenta:sky):tag(313,93,'？',46,sand))+
      words(98,147,'旧记录',140)+words(236,147,'预测',70)+words(313,147,'核验',70)+steps(5,n,0),
      '已有 '+n+' 例变色。新样品预测'+(k?'无变化。':'也变色。')+(!h?'事例再多，当前仍是推想。':(match?'符合':'不符合')+'本次预测，结论限于所给对象和条件。')];
  },'对比预测与结果'];
  const petals=()=>['模拟一页发现笔记。先看花材甲遇到不同溶液时的颜色，再逐行翻出其他花材的资料。哪些记录值得进一步对照？颜色是假设观察值，不代表真实物种。',[R('已查花材',1,3,1,'种'),C('展开溶液',['只看甲液','甲乙两液','另查酸碱性'],1),C('镜头',['初始','随后'],1)],([n,k,h])=>{
    const palette=[[magenta,plum],[peach,peach],[plum,sky]];
    return [work('发现笔记 · '+(h?'随后':'初始'),'花材 '+n+' 种')+
      repeat(2,j=>tap(1,j?2:1,words(164+119*j,57,j&&!k?'待查':label(j)+'液'+(k===2?(j?' · 碱性':' · 酸性'):''),110)))+
      repeat(n,i=>tap(2,1-h,tag(55,81+32*i,'花材'+label(i),88)+
        repeat(k?2:1,j=>flowerHead(164+119*j,80+i*32,.72,h?palette[i][j]:[plum,peach,sky][i]))))+
      steps(3,n,0),
      '已查 '+n+' 种，'+(h?'随后记录。':'初始记录。')+['缺另一种溶液的对照。','只知道两种溶液，尚无酸碱性记录。','附有溶液的酸碱性记录，可检验颜色与性质的联系。'][k]+
        (k&&h&&n>1?'花材乙在两液中同色，不能推广到全部花材。':'初次发现可用于提出待查问题。')];
  },'找推广边界'];
  const indicator=()=>['将模拟紫甘蓝汁的观察色移到参照带上，圈出同色的所有参照格。色带是这批样本的简化分组，不能当作通用 pH 表。换批后要重新标定。',[R('比色位置',2,10,6,'pH'),C('观察颜色',['粉红','紫','蓝绿'],1),C('参照来源',['同批','不同批'])],([n,k,h])=>{
    const color=[magenta,plum,teal],code=v=>v<=4?0:v<=7?1:2;
    const hits=Array.from({length:9},(_,j)=>j+2).filter(x=>code(x)===k);
    return [work('比色记录',h?'批次不同':'同批色带')+
      tap(1,(k+1)%3,glassJar(42,140,82,52,color[k],.74))+
      repeat(9,i=>tap(0,i+2,rect(88+i*29,67,26,39,color[code(i+2)],4)+
        words(101+i*29,128,i+2,24)+
        (!h&&code(i+2)===k?dot(101+i*29,144,5,ink):'')))+
      drag(0,arrow(101+(n-2)*29,39,101+(n-2)*29,65,rose,3),29)+slider(0,n,2,10,101,178,232),
      '观察为'+['粉红','紫','蓝绿'][k]+'色，指针在 '+n+'。'+(h?'批次不同，先查新的同批参照。':(code(n)===k?'此处同色。':'指针处不同色。')+'同色格有 '+hits.join('、')+'，只凭颜色不能给出唯一读数。')];
  },'列出同色参照'];
  const transient=()=>['追踪一个两步过程。第一步产生乙，第二步把一部分乙转成丙，每份按一比一示意。把同一列的产生和消耗配对，观察总表应保留的部分。',[R('产生乙',1,8,6,'份'),R('消耗乙',0,8,4,'份'),C('查看方式',['分步记账','抵消同列'],1)],([n,k,m])=>{
    const v=n-k;
    return [work('起初没有乙',v<0?'记录矛盾':'净余乙 '+v+' 份')+
      repeat(2,i=>words(52,77+51*i,i?'消耗':'产生',77)+
        repeat(8,j=>tap(i,j+1,rect(93+j*32,56+i*51,27,30,j<(i?k:n)?(m&&j<Math.min(k,n)?fog:i?peach:mint):paper,5,sea))))+
      repeat(Math.min(k,n),j=>tap(2,1-m,line(106+j*32,74,106+j*32,120,m?sea:plum,m?1:3,'4 3')+
        (m?line(92+j*32,128,117+j*32,62,slate,2):'')))+
      track(0,n-1,7,25,181,126)+track(1,k,8,209,181,126),
      '产生 '+n+'，消耗 '+k+'。'+(m?'已划去配对部分。':'未划去同列部分。')+(v<0?'消耗超过可用量，检查记录。':v===0?'乙全部抵消，不进入净产物。':'净余乙 '+v+' 份，不能全部抵消。')];
  },'核对总表'];
  const testPlans=()=>['甲解释认为斑点早已出现，乙解释认为到较晚的一帧才出现。两者都能说明最后一帧有斑点。拖动时间线和乙的预测时点，再揭开同一画面的原始记录。',[R('读取帧',1,5,3,'帧'),R('乙预测出现',2,5,4,'帧'),C('原始记录',['不看','查看','画面缺角'])],([n,k,h])=>{
    const a=n>=k,seen=n>=3;
    return [work('查看第 '+n+' 帧','乙预测第 '+k+' 帧出现')+
      repeat(3,i=>tap(2,(h+1)%3,panel(10+i*115,44,109,111)+words(65+i*115,68,['甲预测','乙预测','记录'][i],92)+
        (i===2&&!h?tag(295,114,'？',54,ivory):
        rect(24+i*115,79,82,64,tea,3)+repeat(4,j=>line(30+115*i,94+12*j,95+115*i,90+j*12,bronze,1))+
        ([true,a,seen][i]?dot(90+i*115,98,9,rose):'')+
        (i===2&&h===2?rect(302,76,35,40,fog,1):''))))+
      track(0,n-1,4,25,181,126)+track(1,k-2,3,209,181,126),
      '第 '+n+' 帧，乙预测从第 '+k+' 帧出现。'+(a?'两说法预测一致。':'两说法预测不同。')+
        (!h?'尚未查看原始记录。':h===2?'关键位置缺失，无法核对。':a?(seen?'记录同时符合两者。':'记录与两种预测都不符。'):'本帧仅符合'+(seen?'甲':'乙')+'。')];
  },'找有区分力的时点'];
  register([
    ["chemistry.beijing9-lower-class-logic","在类别研究图里定位预测与证实","方法图从类别认识走向性质预测，提示预测仍需证据。","北京版（2022课标） · 九年级下册 · 印刷第 76 页",'inference'],
    ["chemistry.beijing9-lower-indicator-history","从指示剂发现史辨认观察与推广","花瓣变色的故事和指示剂资料呈现由个例到类别的过程。","北京版（2022课标） · 九年级下册 · 印刷第 65 页",'petals'],
    ["chemistry.cabbage-colour-claim","分开记录指示剂颜色和酸碱性判断","先记录颜色，再与同批指示剂的参照色比较。一个颜色若对应多个酸碱度，就不能据此确定唯一的pH值。","科学粤教版化学（平台教材） · 九年级上册 · 印刷第 3 页",'indicator'],
    ["chemistry.cancel-a-transient-species-when-reading-a-net-reaction","从分步变化图中识别先出现又消失的中间物质","本页并列分步变化和总体表示。某物质若在前一步产生、后一步被等量消耗，就不列入净产物。","人教版（2022课标） · 九年级上册 · 印刷第145页",'transient'],
    ["chemistry.choose-an-observation-that-could-separate-two-explanations-of-the-same-event","先写两种解释各自会出现什么，再选能区分它们的现成记录","给相同现象的两种解释分别写出预测，再从现成数据选择两种解释会作出不同预测的记录。","人教版（2022课标） · 九年级上册 · 印刷第 21 页",'testPlans']
  ],{inference,petals,indicator,transient,testPlans});

  const partialCode=()=>['四瓶白色粉末的照片外观相同。拖动遮挡片，逐位恢复原标签。保留照片可能指向的每个登记号，再切换到另一组编号相近的照片。',[R('可辨位数',0,3,1,'位'),R('照片',1,4,2,'号'),C('顺序',['登记顺序','逆序陈列'])],([n,k,h])=>{
    const labels=['120','121','131','221'],code=labels[k-1].slice(0,n),fits=a=>a.startsWith(code);
    return [work('照片 '+k+' · 可见 '+n+' 位',h?'逆序':'原序')+
      repeat(4,j=>{
        const i=h?3-j:j,x=49+87*j,match=fits(labels[i]);
        return tap(1,i+1,glassJar(x,113,57,46,paper,.58)+rect(x-26,48,52,12,match?teal:sea,3)+tag(x,138,labels[i],71,match?mint:fog));
      })+
      tag(89,179,code+'？'.repeat(3-n),108,ivory)+track(0,n,3,187,179,140),
      '照片 '+k+'，'+(h?'逆序':'原序')+'，可辨 '+n+' 位。'+(labels.filter(fits).length===1?'此表仅剩一个候选，仍需核原标签。':'尚有 '+labels.filter(fits).length+' 个候选，应暂存待核。')];
  },'保留相符编号'];
  const diagram=()=>['这张图只说明测量容器与显示端的对应关系。移动读数窗切换通道，分别打开样品号与独立检验。检查报告中能写入哪些事实。',[R('选择通道',1,3,2,'路'),C('台账',['仅示意图','另附样品登记','另附独立检测']),C('检测指向',['第一路','第二路','第三路'],1)],([n,k,h])=>{
    const ok=h===n-1;
    return [work('装置连线示意','报告索引 '+(h+1))+
      repeat(3,i=>tap(0,i+1,wire(45+i*72,96,45+i*72,53,i+1===n?teal:sea)+
        glassJar(45+i*72,125,55,44,glass,0)+words(45+i*72,149,k?'S0'+(i+1):(i+1)+' 路',61)))+
      wire(45,51,288,51)+wire(289,51,289,71)+
      tap(1,(k+1)%3,panel(234,68,111,78,k===2&&ok?mint:paper)+words(289,96,'第 '+n+' 路',99)+
        words(289,126,k===2?(ok?'检出 CO₂':'报告异路'):'无实测',99))+
      grip(45+72*(n-1),51,0,72)+steps(3,n,0),
      '当前第 '+n+' 路，检测索引 '+(h+1)+'。'+['图示只能说明器材和连接。','已有样品号，尚无成分记录。',ok?'同路独立报告支持样品中含二氧化碳。':'检测通道不对应，不能移用结论。'][k]];
  },'区分图例与实测'];
  const film=()=>['沿器壁展开图移动检视框。依次查看水膜、股状水流和孤立水滴，看看一个局部是否足够代表整面。图中不含残留物成分分析。',[R('检查位置',1,5,3,'区'),R('不连续区',0,5,2,'区'),C('查看',['局部','整面'])],([n,k,h])=>{
    const seen=i=>h||i===n-1;
    return [work('器壁展开图',h?'整面':'仅露出一格')+
      panel(19,46,321,109,glass)+repeat(5,i=>{
        const x=22+i*63;
        return tap(0,i+1,!seen(i)?rect(x,50,62,101,fog,3):i<5-k?
          rect(x,50,63,101,water,0)+line(x+10,69,x+48,59,paper,2):
          path('M'+(x+9)+' 51q7 31 0 46t5 48','none',aqua,7)+repeat(3,j=>drop(x+36+(j%2)*11,74+30*j,.66)));
      })+drag(0,lens(53+63*(n-1),96,30),63)+steps(5,n,0),
      '第 '+n+' 区，'+(n>5-k?'有股状水流与水滴。':'水膜连续。')+'不连续区设置为 '+k+'。'+(h?k?'不能说整面均匀。':'整面均匀，支持器壁清洁的初步判断。':'只看一格不能代表整面。')+'不可据图确定残留物或下次所盛样品的成分。'];
  },'查检查范围'];
  const oxideLayers=()=>['给一张铁片表面示意配证据。滑动剖面，显示氧化铁层变薄的范围，再核对独立的氧化铁样品产物记录及金属基体记录。图示厚度仅是格数。',[R('表层减少',0,5,3,'格'),C('对照资料',['仅有外观','氧化铁对照']),C('基体记录',['未查','未检出变化','有变化'])],([n,k,h])=>{
    const band=(x,v)=>panel(x,44,162,112)+rect(x+9,104,144,40,steel,3)+
      repeat(5-v,i=>rect(x+9,96-i*8,144,8,rust,0,clay,.8))+
      repeat(10,j=>line(x+13+14*j,116,x+18+14*j,135,silver,1.6));
    return [work('氧化层与基体',k?'附氧化铁产物资料':'仅有外观')+
      band(10,0)+band(187,n)+words(90,58,'初始',127)+words(267,58,'剩 '+(5-n)+' 格',132)+
      tap(2,(h+1)%3,tag(269,125,['待核','未检出','有变化'][h],95,h?mint:ivory))+
      tap(1,1-k,tag(90,125,'金属基体',106,paper))+steps(6,n,0,0),
      '表层减少 '+n+' 格。'+(k?'独立对照中氧化铁与盐酸反应生成氯化铁和水。':'外观没有给出产物种类。')+
        ['基体还要单独核对。','检测限内未见基体变化，仍不宜断言绝对没有反应。','另有基体变化记录，不能只归因于表层。'][h]];
  },'分层核对'];
  const conditions=()=>['有六组不同条件的同类记录。拖动报告要概括的范围，改变原始档案覆盖范围。试试加入一个与预期不符的记录，看看哪些表述需要缩小范围。',[R('已核条件',1,6,3,'组'),R('报告涵盖',1,6,5,'组'),C('首组结果',['发生变化','未见变化'])],([n,k,h])=>{
    const included=Math.min(n,k)-h;
    return [work('报告主张 · 所选组都发生变化','核实 '+n+' 组')+
      rect(11,47,56*k,107,'#fbe7bb',6,bronze,1.5)+repeat(6,j=>tap(1,j+1,
        words(39+j*56,74,'条件 '+(j+1),51)+
        (j<n?glassJar(39+j*56,142,51,36,j===0&&h?glass:magenta,.71):tag(39+j*56,115,'？',38,fog))))+
      track(0,n-1,5,25,181,126)+track(1,k-1,5,209,181,126),
      '概括 '+k+' 组，已核 '+n+' 组。框内 '+included+' 组符合，'+h+' 组未见变化，'+Math.max(0,k-n)+' 组待查。'+(h?'原表述遇到反例。':k>n?'范围超过证据。':'可保留指定条件，不能外推至任意条件。')];
  },'检查概括范围'];
  register([
    ["chemistry.distinguish-a-reagent-label-from-an-observed-appearance","用标签编号保持药品与记录行一一对应","药品取用图旁的记录需要保留试样身份。外观相近时，原有标签和连续编号比颜色猜测可靠。","人教版（2022课标） · 九年级上册 · 印刷第16页",'partialCode'],
    ["chemistry.distinguish-an-apparatus-diagram-from-test-result-evidence","从装置示意图中区分设计信息与实测结果","本页并列仪器图、装置图和讨论。图形能呈现器材和连接关系，样品身份与检测结果要另查实测记录。","人教版（2022课标） · 九年级上册 · 印刷第147页",'diagram'],
    ["chemistry.distinguish-apparatus-cleanliness-from-substance-purity","用玻璃表面水膜判断清洁记录的限度","玻璃器皿的清洁可由水膜是否连续作初步判断。这项检查不能证明器皿中以后盛放的样品纯净。","人教版（2022课标） · 九年级上册 · 印刷第20页",'film'],
    ["chemistry.explain-a-common-acid-reacting-with-a-metal-oxide-from-product-evidence","从已有产物记录判断酸与某些金属氧化物的反应","许多金属氧化物能与酸反应生成盐和水。例如氧化铁与盐酸反应生成氯化铁和水。判断表面氧化层与金属基体是否都反应，需要分别寻找证据。","人教版（2022课标） · 九年级下册 · 印刷第 69 页",'oxideLayers'],
    ["chemistry.hujiao-nine-upper-folio-112","保留反应叙述里的限定词","反应实例引导辨认物质变化所需的条件。","沪教版（2022课标） · 九年级上册 · 印刷第 112 页",'conditions']
  ],{partialCode,diagram,film,oxideLayers,conditions});

  const formulaShape=(x,y,k)=>k?carbonDioxide(x,y,1.18):line(x-14,y,x+14,y,slate,6)+atom(x-15,y,14,slate,'C')+atom(x+15,y,14,rose,'O');
  const sourceBook=()=>['并排查两页档案，移动样品索引。依据编号、名称和分子图核对副本的氧原子数。发现冲突先标出，保留原页。模型只表示组成。',[R('原页样品',1,3,2,'号'),R('副本样品',1,3,2,'号'),C('副本式子',['CO','CO₂'])],([n,k,h])=>{
    const names=['一氧化碳','二氧化碳','一氧化碳'],o=n===2?1:0;
    return [work('生成物档案',n===k?'编号已对应':'编号不同')+
      repeat(2,i=>tap(2,1-h,panel(10+174*i,43,164,112)+words(92+174*i,65,(i?'副本 #'+k:'原页 #'+n),146)+
        formulaShape(92+174*i,99,i?h:o)+words(92+174*i,141,i?(h?'CO₂':'CO'):names[n-1],134)))+
      track(0,n-1,2,25,181,126)+track(1,k-1,2,209,181,126),
      '原页 '+n+' 号每个分子含 '+(o+1)+' 个氧原子，副本 '+k+' 号标出 '+(h+1)+' 个。'+(n!==k?'先按编号找同一份资料。':o===h?'名称和式子相符。':'同号资料冲突，应回查原记录。')];
  },'查名称与组成'];
  const dictionary=()=>['先选要追踪的英文索引，再翻到两份正文模型中的一份，拖动观察从反应物到生成物的类别变化。图中方块代表类别，未写系数和具体物质。',[C('索引行',['displacement reaction','neutralization reaction']),C('正文位置',['本册第 14 页','本册第 88 页'],1),R('图解进度',1,3,2,'步')],([k,h,n])=>{
    const keys=['displacement','neutralization'],terms=h?['酸','碱','盐','水']:['单质甲','化合物乙','单质丙','化合物丁'];
    return [work(keys[k]+' reaction','正文 '+(h?88:14)+' 页')+
      tap(1,1-h,repeat(4,i=>fade(i<2||n===3?1:0,tag(i<2?73:287,72+51*(i%2),terms[i],121,i<2?mint:peach)))+
        arrow(142,97,216,97,n>=2?plum:sea,n>=2?4:2))+
      steps(3,n,2),
      '查 '+keys[k]+'，第 '+(h?88:14)+' 页，图解 '+n+'。'+[terms.slice(0,2).join('与')+'参与。','检查反应前后的物质类别。',terms.slice(2).join('和')+'形成。'][n-1]+
      (n===3?'本页是'+(h?'中和':'置换')+'反应，'+(h===k?'正文与索引对应。':'索引行不符。'):'展开到末步再核对词义。')];
  },'核对反应类别'];
  const bandTime=()=>['模拟一组同一样品的定时照片。滑动查看首次可见色带的时点，补上宽度标尺与独立鉴别记录。哪些信息能从照片本身获得？',[R('查看照片',1,5,3,'张'),C('测量',['无标尺','附毫米刻度']),C('身份资料',['未附','附独立鉴别'])],([n,h,k])=>{
    const width=i=>[0,0,2,3,5][i];
    return [work('每 2 分钟一张',k?'有独立鉴别':'无鉴别')+
      repeat(5,j=>tap(0,j+1,panel(10+69*j,44,62,111,n===j+1?ivory:paper,n===j+1?bronze:sea)+
        rect(25+69*j,54,32,72,fog,1)+rect(25+69*j,105-width(j)*7,32,width(j)*7,plum,1)+
        (h?repeat(8,i=>line(17+j*69,105-7*i,25+j*69,105-7*i,slate,1)):'')+
        words(41+69*j,146,2*j+' 分',54)))+steps(5,n,0),
      '第 '+n+' 张在 '+(n-1)*2+' 分钟。'+(n<3?'该帧未见色带。':'第 4 分钟的照片首次可见，当前'+(h?'宽 '+width(n-1)+' mm。':'无标尺不能读毫米数。'))+
        (h?'附读数刻度。':'未标定。')+(k?'可另查同号鉴别。':'仅凭色带不能认定成分。')];
  },'分开核对三个问题'];
  const provenance=()=>['只在纸面追溯两份样品的分样记录。切换编号是否保留、器具来源是否独立，再查看空白及原样留存情况。出现异常时，哪些资料能用于复核？',[C('样品编号',['完整','缺失']),C('来源路径',['独立','存在共用']),C('空白记录',['未见异常','出现异常']),R('保留原样',0,3,1,'份')],([n,h,k,v])=>[
    work('分样溯源示意','留样 '+v+' 份')+
    repeat(2,i=>tap(0,1-n,tag(53,70+i*63,n?'？':'原样 '+label(i),89,paper)+
      arrow(103,70+i*63,136,h?101:70+i*63,slate)+
      arrow(173,h?101:70+i*63,209,70+i*63,slate)+
      glassJar(238,94+63*i,51,43,water,.6)))+
    tap(1,1-h,h?bead(155,101,15,rose):bead(155,70,14,teal)+bead(155,133,14,teal))+
    tap(2,1-k,glassJar(312,130,65,51,k?magenta:glass)+words(312,151,'空白',60))+
    steps(4,v,3,0),
    (n?'编号缺失。':'编号可追。')+(h?'共用路径有带入风险。':'路径独立。')+(k?'空白异常，先查共同背景。':'空白未见异常，不能排除全部干扰。')+(v?'有 '+v+' 份原样可供复核。':'缺原样，复核受限。')
  ],'复核异常来源'];
  const observe=()=>['拖动曲线上的时标，逐帧读取模拟透明样品和空白的温度。分别记下原始读数、与起点的差、与空白的差，再问能否由此确定物质身份。',[R('时点',0,5,3,'分'),C('空白记录',['未附','有小幅升温','与样品同步'],1),C('照片编号',['与曲线一致','编号不符'])],([t,h,k])=>{
    const a=[0,1,3,5,4,3],b=h===2?a:[0,0,1,1,1,1],xs=a.map((_,i)=>36+i*42),sy=q=>q.map(v=>143-v*17);
    return [work('温度曲线 · 起点 20 ℃',k?'照片异号':'照片同号')+
      frame(36,58,210,85,5,5)+trace(xs,sy(a),clay,3)+
      (h?trace(xs,sy(b),teal,2.5,'6 4'):'')+line(xs[t],48,xs[t],153,plum,2)+drag(0,pin(xs[t],sy(a)[t],clay),42)+
      tag(302,72,20+a[t]+' ℃',88,peach)+tap(1,(h+1)%3,tag(302,124,h?20+b[t]+' ℃':'缺空白',88,mint))+
      track(0,t,5,36,179,210)+words(302,184,t+' 分',74),
      '第 '+t+' 分钟，样品 '+(20+a[t])+' ℃，比起点高 '+a[t]+' ℃。'+(h?'空白'+(h===2?'同步':'变化小')+'，样品比空白高 '+(a[t]-b[t])+' ℃。':'无空白对照。')+
      (k?'照片异号，不能合并。':'同号可并列观察。')+'温升本身不能判定成分。'];
  },'区分读数和解释'];
  register([
    ["chemistry.hujiao-nine-upper-folio-160","按样品号追溯生成物资料","基础实验表把二氧化碳的名称与反应记录对应。","沪教版（2022课标） · 九年级上册 · 印刷第 160 页",'sourceBook'],
    ["chemistry.index-reaction-terms","从双语反应词条区分置换与中和的查阅位置","索引末页列出置换反应与中和反应的英文名称和首见位置。核对词义还要回到相应正文查看反应物与生成物类别。置换反应有单质与化合物反应生成另一单质和另一化合物。酸与碱生成盐和水属于中和反应。","科粤版（2022年版课标修订） · 九年级下册 · 印刷第140页",'dictionary'],
    ["chemistry.match-each-question-in-a-chemical-summary-to-the-record-that-can-answer-it","为整理报告的每个问题配对对应类型的证据","先辨认报告到底问的是身份、时点，还是幅度；一条证据可支持其中一项，其余问题各自核查。","人教版（2022课标） · 九年级上册 · 印刷第 26 页",'bandTime'],
    ["chemistry.protect-sample-identity-with-labelled-aliquots-and-clean-tools","用样品标识、分样和空白防止实验交叉污染","可比较的化学记录需要知道每份试样来自哪里，并防止器具带入其他物质。分开的洁净器具与样品标识可降低串样风险。保留原样并记录处理步骤，能使异常结果可以复核。","人教版（2022课标） · 九年级上册 · 印刷第 15 页",'provenance'],
    ["chemistry.separate-measurement-records-from-evidence-based-chemical-inferences","分开写实验观察、推断和判定条件","化学实验原始记录要描述时间、颜色、温度或测量值等可观察量。由这些量推测物质与过程时，要写推断根据和适用条件，也可用空白样、已知的样品或独立测试排除其他解释。","人教版（2022课标） · 九年级上册 · 印刷第 23 页",'observe']
  ],{sourceBook,dictionary,bandTime,provenance,observe});

  const plate=(x,y,w,h,tone=copper)=>rect(x+2,y+4,w,h,slate,5)+rect(x,y,w,h,tone,5,rust,1)+
    line(x+3,y+2,x+w-3,y+2,'#ffffff88',2)+repeat(7,i=>line(x+3,y+7+i*(h-10)/7,x+w-4,y+6+i*(h-10)/7,'#ffffff31',.9));
  const specks=(x,y,n,c=night,s=1)=>repeat(n,j=>place(x+((j*7)%4)*35+(j%2?6:0),y+Math.floor((j*7%12)/4)*22+j%3*3,oval(0,0,6+j%3,4+j%2,c)+dot(4,-1,3,c),s,j*71%180));
  const darkPatina=()=>['两张铜片照片都出现深色区域。点击照片，把检视框移到相应表面，再揭开同号成分报告。能否仅按深色面积或颜色推断两片覆盖物相同？',[R('乙图深色区域',1,12,6,'处'),C('查看样品',['铜片甲','铜片乙'],1),C('成分资料',['未附','只有甲','两片均已鉴别'])],([n,k,h])=>[
    work('表面记录 · 聚焦'+label(k),['缺鉴别','仅甲附鉴别','两份鉴别'][h])+
    repeat(2,i=>tap(1,i,plate(13+174*i,47,157,84)+specks(33+174*i,65,i?n:6)+
      (i===k?lens(91+174*i,90,39,ivory):'')+
      words(90+174*i,154,i<h?'鉴别记号 '+(i?'Y':'X'):'成分未定',149)))+steps(12,n,0),
    '选中'+label(k)+'，图上标出 '+(k?n:6)+' 处深色区。乙共 '+n+' 处。'+['没有成分证据。','甲的结果不能转给乙。','两份示例鉴别报告分别标 X、Y，外观相近而成分不同。'][h]
  ],'分开外观与成分'];
  const matrix=()=>['用行列准线锁定金属与溶液组合。把右下角的模糊记录分别标为待查或确实未见变化，重新统计各类格数。图例中“未见”只适用于所列条件。',[R('金属行',1,3,2,'行'),R('溶液列',1,4,3,'列'),C('右下角复核',['空白','明记未见变化'])],([n,k,h])=>{
    const data=[1,2,0,1,2,0,2,1,2,1,2,h?2:0],desc=['待查','变化','未见'],id=4*(n-1)+k-1;
    return [work('金属行 × 溶液列','空白 '+data.filter(j=>!j).length+' 格')+
      repeat(4,i=>tap(1,i+1,words(93+i*73,56,'液 '+(i+1),61,i+1===k?rose:slate)))+
      repeat(3,i=>tap(0,i+1,words(27,82+34*i,label(i),32,i+1===n?rose:slate)))+
      repeat(12,i=>tap(1,i%4+1,tag(93+i%4*73,78+34*Math.floor(i/4),desc[data[i]],68,[fog,mint,peach][data[i]])))+
      rect(57+(k-1)*73,62+(n-1)*34,72,32,'none',6,rose,3)+track(0,n-1,2,25,181,126)+track(1,k-1,3,209,181,126),
      '金属'+label(n-1)+'和溶液 '+k+' 的记录为“'+desc[data[id]]+'”。明记未见变化共 '+data.filter(j=>j===2).length+' 格，空白不计入。'];
  },'核对交叉格'];
  const alloyIndex=()=>['虚构合金目录用 1 至 8 格标碳含量档位，1 至 4 为低组，5 至 8 为高组。先把样品移到同一组，再对照独立韧性评级。这里的分组和档位不作工业标准。',[R('乙含碳档',1,8,3,'档'),R('乙韧性',1,5,4,'级'),C('档案',['只有组分','另有韧性'],1)],([n,m,h])=>[
    work('合金目录','组分与性能分栏')+
    words(118,58,'含碳档',129)+words(276,58,h?'韧性':'韧性待查',126)+
    repeat(2,j=>tap(2,1-h,words(29,87+56*j,label(j),28)+
      stripe(44,72+56*j,j?n:2,8,151,j&&n>4?clay:slate,20)+
      stripe(219,72+56*j,h?(j?m:3):0,5,117,teal,20)))+
    line(118,63,118,154,rose,2,'4 3')+track(0,n-1,7,25,181,126)+track(1,m-1,4,209,181,126),
    '甲为第 2 档，乙为第 '+n+' 档，'+(n<=4?'同组。':'不同组。')+'乙韧性设为 '+m+' 级。'+(h?'已附评级，甲 3 级，乙'+(m===3?'相同。':m>3?'更高。':'更低。'):'组分记录不能单独给出韧性。')
  ],'拆分两个指标'];
  const museum=()=>['复核馆藏表面褐斑。原图和后图拍摄范围可能不同，移动后图把同一个定位孔对齐，再数新增斑点。最后打开对应鉴别资料。',[R('后图横向位置',-20,20,10,'格',5),R('新增点数',0,4,2,'个'),C('成分记录',['未附','同处检出新氧化物'])],([offset,k,h])=>{
    const sample=(x,y,n)=>plate(x-90,y,180,44,tea)+dot(x-68,y+22,7,ivory,rock,2)+
       repeat(3,j=>dot(x-41+18*j,y+20+sin(92*j)*8,6,earth))+
       repeat(n,j=>dot(x+20+18*j,y+21+cos(90*j)*8,5,rust));
    return [work('上原图 · 下后图',h?'附鉴别记录':'外观资料')+
      sample(180,44,0)+drag(0,sample(180+offset*2,109,k),2)+
      line(112,41,112,160,teal,2,'3 3')+line(112+offset*2,103,112+offset*2,160,rose,2,'4 3')+
      slider(0,offset,-20,20,31,180,136)+track(1,k,4,206,180,120),
      '后图偏移 '+offset+' 格，新增设为 '+k+' 个。'+(offset?'先把定位孔对齐。':'原有 3 个，后图有 '+(3+k)+' 个。')+(h?'同处另有新氧化物证据。':'不能只从褐色判断成分。')];
  },'核对同一位置'];
  const oxidation=()=>['回放两份模拟氧化资料。甲、乙样品规格相同，氧气条件不同。对比亮度记录和产物检测首次出现信号的时刻，再打开独立的产物检验。模型不代表所有氧化反应。',[R('回放时标',1,6,3,'段'),C('记录类型',['亮度','产物检验信号'],1),C('乙亮度',['明显','微弱'])],([n,k,h])=>{
    const curves=k?[[0,0,0,1,2,3],[0,1,2,3,3,3]]:[[0,1,1,1,1,1],h?[0,1,1,1,1,1]:[0,2,4,4,3,2]];
    return [work(k?'产物信号 · 同一检验':'光亮程度 · 示意格',h?'乙微弱':'乙明显')+
      repeat(2,i=>{
        const data=curves[i],x=17+i*171,y=146;
        return tap(1,1-k,words(x+77,58,i?'乙 · 含氧较多':'甲 · 含氧较少',152)+frame(x,70,148,76,5,4)+
          repeat(n,j=>rect(x+j*27,y-18*data[j],14,18*data[j],k?teal:orange,2))+
          line(x+6+(n-1)*27,68,x+6+(n-1)*27,152,plum,1.5,'4 3'));
      })+steps(6,n,0),
      '第 '+n+' 段，甲 '+curves[0][n-1]+' 格，乙 '+curves[1][n-1]+' 格。乙发光'+(h?'微弱':'明显')+'。'+(k?'信号只对应指定检测项，比较何时首次出现。':'亮度本身不能确定产物成分。')];
  },'对齐信号与时刻'];
  register([
    ["chemistry.beijing9-lower-oxide-note","报告中把表面现象与解释分栏","金属表面变化记录要求把看到的特征和推测的成分区分开。","北京版（2022课标） · 九年级下册 · 印刷第 14 页",'darkPatina'],
    ["chemistry.beijing9-lower-record-grid","按两个对象追溯金属比较记录","金属与不同溶液的现象表中，每格记录都对应行列两项条件。","北京版（2022课标） · 九年级下册 · 印刷第 17 页",'matrix'],
    ["chemistry.classify-a-metal-product-from-composition-and-a-separate-property-card","用碳含量栏目判样品组，再单独核对性能","页末以静态组分范围和硬脆、硬韧等特性区分铁基合金类别；题中以虚构标签和数据识读这些列，不采用工业参数。","科粤版（2022年版课标修订） · 九年级下册 · 印刷第18页",'alloyIndex'],
    ["chemistry.distinguish-a-surface-rust-clue-from-a-final-corrosion-conclusion","把表面斑迹的初看线索与复核结论区分开","本节开头以生活中的锈蚀现象提出需要分析的问题，着眼于已有表面记录而非具体实作。","科粤版（2022年版课标修订） · 九年级下册 · 印刷第22页",'museum'],
    ["chemistry.distinguish-oxidation-evidence-from-intensity-and-identify-one-product-check","从氧化产物和反应条件分辨氧化现象","氧气能与一些物质反应。反应现象受气体组成、材料状态等条件影响。火焰、光亮或温升可描述过程，生成物判定依赖其成分、性质或相应检测结果。缓慢氧化也可能不显现火焰。","人教版（2022课标） · 九年级上册 · 印刷第 41 页",'oxidation']
  ],{darkPatina,matrix,alloyIndex,museum,oxidation});

  const metalCompare=()=>['两张模拟档案比的是金属表面现象。甲记录在第 3 段开始出现斑点，乙在第 5 段。拖动同步观察窗，核查档案注明的样品规格与温度是否一致。时间差不直接换成金属活动性次序。',[R('读到时段',1,6,4,'段'),C('温度栏',['相同','不同']),C('规格栏',['相同','乙片较小'])],([t,h,k])=>[
    work('同步回看 · 第 '+t+' 段',h?'温度不同':'温度相同')+
    repeat(2,i=>tap(2,1-k,
      place(94+i*172,86,plate(-72,-36,144,69,i?steel:copper)+specks(-56,-23,Math.max(0,t-2-2*i)*2,tea),i&&k?.72:1)+
      stripe(24+i*172,137,t,6,138,i?slate:teal,13)))+steps(6,t,0),
    '截至第 '+t+' 段，甲'+(t>=3?'已':'未')+'见斑点，乙'+(t>=5?'已':'未')+'见斑点。'+(k?'规格不同。':'规格相同。')+(h?'温度不同。':'温度相同。')+(k||h?'条件不齐，不能单归因于材料。':'仅能报告上述条件与时段的表现。')
  ],'对齐比较条件'];
  const metalSheet=()=>['四份金属档案各有外观和导电记录。交换陈列位置后，沿编号返回原表。点击左侧样片或拖动编号，再补回最后两份缺失的记录。',[R('原编号',1,4,2,'号'),C('相片位置',['原序','倒序']),R('已补记录',0,2,1,'格')],([n,k,h])=>{
    const a=['铜','铝','铁','锌'],colors=[copper,silver,steel,sea],row=k?4-n:n-1;
    return [work('按编号复核',k?'照片倒序':'照片原序')+
      repeat(4,i=>{
        const code=k?3-i:i;
        return tap(0,code+1,plate(14,40+30*i,87,22,colors[code])+tag(59,51+30*i,code+1,41,i===row?sand:paper));
      })+
      line(101,51+30*row,184,51+30*(n-1),teal,3)+
      repeat(4,i=>tap(0,i+1,tag(198,51+30*i,(i+1)+' '+a[i],61,i===n-1?sand:paper)+
        repeat(2,j=>tag(260+j*64,51+30*i,i*2+j<6+h?(j?'导电':'外观'):'缺',57,i*2+j<6+h?mint:fog))))+
      track(0,n-1,3,25,181,126)+track(2,h,2,209,181,126),
      '照片'+(k?'倒序':'原序')+'，第 '+(row+1)+' 个位置对应 '+n+' 号'+a[n-1]+'样。两类记录共 '+(6+h)+' / 8 格，缺 '+(2-h)+' 格。格子表示有记录，不代表性能强弱。'];
  },'按样品号复核'];
  const patinaCoverage=()=>['给同一铜片的两张资料图铺上等面积网格。拖动复核框，比较框内绿色覆盖格数。再把后图切到另一片样品，检查能否继续作前后差。每格按覆盖或未覆盖记。',[R('复核列数',1,6,4,'列'),R('后图覆盖',0,24,12,'格'),C('编号',['同一铜片','另一铜片'])],([n,k,h])=>{
    const rank=(x,y)=>(7*(x+6*y))%24;
    const count=m=>Array.from({length:4*n},(_,j)=>rank(j%n,Math.floor(j/n))<m?1:0).reduce((s,v)=>s+v,0);
    return [work('铜片影像 · 比较前 '+n+' 列',h?'不同样品':'同一样品')+
      repeat(2,i=>{
        const x=15+172*i,amount=i?k:8;
        return tap(2,1-h,plate(x,46,153,89)+
          repeat(24,j=>rank(j%6,Math.floor(j/6))<amount?rect(x+j%6*25.5,46+22.25*Math.floor(j/6),25.5,22.25,patina,0):'')+
          frame(x,46,153,89,6,4,ivory)+rect(x,46,n*25.5,89,'none',2,night,2)+
          words(x+76,158,(i?'后图 ':'前图 ')+count(amount)+' / '+n*4,151));
      })+
      track(0,n-1,5,25,181,126)+track(1,k,24,209,181,126),
      '后图共 '+k+' 格绿色。框选 '+n+' 列，前图 '+count(8)+' 格，后图 '+count(k)+' 格。'+(h?'样品不同，不能当作同片变化。':'同一框内相差 '+abs(count(k)-count(8))+' 格。'+(n<6?'注意框外区域尚未统计。':'已覆盖整片。'))];
  },'比较同一区域'];
  const patinaEvidence=()=>['从虚构录像中追踪铜绿样品。移动时标，将可见绿色区域和可见气泡的数量分开登记，再打开同号检验或其他样品的报告。两项图像计数都不等于质量。',[R('录像帧',1,5,3,'帧'),C('计数层',['绿色区域','可见气泡']),C('气体鉴别',['未附','同号确认 CO₂','另一样品确认 CO₂'])],([n,k,h])=>{
    const solid=11-2*n,gas=[0,3,5,2,1][n-1];
    return [work('录像 '+n+' · '+(k?'气泡':'绿色区域'),['待鉴别','同号报告','异号报告'][h])+
      tap(1,1-k,glassJar(90,148,102,137,water,.86)+
        repeat(solid,j=>oval(38+j*12,138-j%3*4,6,5,forest,k?teal:navy,1))+
        repeat(gas,j=>dot(51+j*19,79+17*(j%3),6,paper,k?plum:teal,1.8)))+
      repeat(2,i=>tap(1,i,tag(264,64+65*i,(i?'气泡 ':'绿色区 ')+(i?gas:solid),141,k===i?sand:paper)+
        stripe(194,84+65*i,i?gas:solid,9,142,i?plum:teal,10)))+steps(5,n,0),
      '第 '+n+' 帧，聚焦'+(k?'气泡 '+gas+' 个。':'绿色区域 '+solid+' 处。')+['气泡不能自行说明气体是什么。','同号独立资料确认所检气体为二氧化碳。','异号报告不能当作本样品的证据。'][h]];
  },'核对现象与身份'];
  register([
    ["chemistry.hujiao-nine-upper-folio-176","为金属活动性比较保留条件","多种金属的表现对照说明需要相同的比较口径。","沪教版（2022课标） · 九年级上册 · 印刷第 176 页",'metalCompare'],
    ["chemistry.hujiao-nine-upper-folio-190","将金属观察数据关联到原样品","多列表格按样品分别记录外观和其他性质。","沪教版（2022课标） · 九年级上册 · 印刷第 190 页",'metalSheet'],
    ["chemistry.hujiao-nine-upper-folio-24","将铜绿观察变成可查证的问题","铜绿的性质和变化构成观察提问的对象。","沪教版（2022课标） · 九年级上册 · 印刷第 24 页",'patinaCoverage'],
    ["chemistry.hujiao-nine-upper-folio-25","将铜绿变化的证据填入对应栏目","探究表将观察内容与分析结论分别列出。","沪教版（2022课标） · 九年级上册 · 印刷第 25 页",'patinaEvidence']
  ],{metalCompare,metalSheet,patinaCoverage,patinaEvidence});

  const hydrogenRef=()=>['在给定的稀酸档案里，甲、乙都出现气泡。拖动查看累计气泡格数，把气体鉴别资料接到活动性参照线上。这里只按给定的适用金属与反应资料讨论，不作实验指导。',[R('累计时段',1,4,2,'段'),C('已确认氢气',['均未鉴别','只有甲','甲和乙'],1),C('样品状态',['规格相同','形态不同'])],([n,k,h])=>{
    const data=[[2,5,7,8],[1,3,6,8]];
    return [work('以氢为参照',h?'形态不同':'规格相同')+
      repeat(2,j=>tap(1,(k+1)%3,words(25,64+j*43,label(j),31)+
        stripe(49,48+j*43,data[j][n-1],8,190,j?slate:teal,20)+
        tag(295,59+j*43,j<k?'已验 H₂':'气泡',96,j<k?mint:paper)))+
      line(39,142,323,142,ocean,2)+tag(242,142,'氢',51,sand)+
      tag(124,142,['待核','甲','甲、乙 · 未排序'][k],145,ivory)+steps(4,n,0),
      '第 '+n+' 段，甲 '+data[0][n-1]+' 格，乙 '+data[1][n-1]+' 格。'+['未验气体。','资料支持甲在氢前。','资料支持两者在氢前，彼此次序未知。'][k]+
      (h?'形态不同会影响速率比较。':'同规格也不能只按气泡数排序。')];
  },'核对相对氢的位置'];
  const timescale=()=>['两份虚构材料档案给出四个时点的表面照片和内部评级。移动时标，查看薄膜出现与内部评级变化是否同步。评级 5 表示本例内部状态最好。',[R('记录顺序',1,4,2,'期'),C('资料',['仅表面','含内部检查'],1),C('两件环境',['相同','不同'])],([n,h,k])=>{
    const times=['起点','第 1 月','第 6 月','第 12 月'],score=[[5,5,5,4],[5,5,3,2]];
    return [work(times[n-1],k?'环境不同':'环境一致')+
      repeat(2,i=>tap(1,1-h,plate(19+171*i,67,148,54,steel)+
        (n>1+i?rect(19+171*i,60,148,9,i?rust:teal,3):'')+
        stripe(26+171*i,88,h?score[i][n-1]:0,5,134,lime,21)+words(92+i*171,151,label(i)+(h?' · '+score[i][n-1]+' 级':' · 内部未知'),145)))+
      steps(4,n,0),
      times[n-1]+'，'+(k?'环境不同，不能单独归因于材料。':'环境一致。')+(n===1?'均未见膜。':n===2?'甲先出现膜。':'两者都可见膜。')+
      (h?'内部评级甲 '+score[0][n-1]+'、乙 '+score[1][n-1]+'。':'内部情况尚未知。')+'早期外观不能代替长期评级。'];
  },'对照长期记录'];
  const metalPredict=()=>['假设给定体系符合活动性比较的适用条件。点按甲或乙交换相对位置，对照预测栏，再逐步展开“甲与乙盐”档案。观察、成分鉴别与预测必须分别保留。',[C('活动性资料',['甲在乙前','乙在甲前']),R('开放记录',0,2,1,'栏'),C('独立报告',['检出乙','未检出乙'])],([k,n,h])=>[
    work('活动性从左向右减弱',h?'报告 B':'报告 A')+
    arrow(46,63,313,63)+tap(0,1-k,tag(105,63,label(k),58,sand)+tag(248,63,label(1-k),58,mint))+
    repeat(3,i=>tap(1,i,words(66+114*i,105,['预测','表面','鉴别'][i],108)+
      tag(66+114*i,134,[k?'不置换乙':'置换出乙',n?'颜色改变':'？',n===2?(h?'未检出乙':'检出乙'):'？'][i],104,i<=n?paper:fog)))+
    steps(3,n,1,0),
    (k?'预计不能置换出乙。':'预计置换出乙。')+'报告 '+(h?'B':'A')+'，'+(!n?'尚无观察。':n===1?'只有颜色变化，身份待核。':k===h?'独立报告与预测相容，未检出仍受检测限影响。':'报告与预测不符，需核查条件及记录。')
  ],'逐栏核对'];
  register([
    ["chemistry.order-metals-relative-to-hydrogen-using-comparable-acid-evidence","按可比的稀酸反应记录判断金属相对氢的位置","在常见初中比较中，处在氢之前的适用金属与指定稀非氧化性酸反应可产生氢气。金属表面、酸条件和测量范围会影响现象。只观察某两种都产生气体，并不能直接排出两种的相对顺序。","人教版（2022课标） · 九年级下册 · 印刷第 10 页",'hydrogenRef'],
    ["chemistry.separate-a-fast-surface-change-from-longer-term-material-case-data","区分初期表面变化与较久后记录的表现","习题用不同环境和表面状态的比较说明材料长期表现不能只靠单一活动性指标判断。","科粤版（2022年版课标修订） · 九年级下册 · 印刷第26页",'timescale'],
    ["chemistry.separate-metal-activity-predictions-from-recorded-verification","把金属活动性预测与验证记录分栏","第14页的方法导引把已有信息、对物质性质的预测、实验设计和验证分开。题组使用假想的课堂记录，检验预测和所得观察能否分别回查。","人教版（2022课标） · 九年级下册 · 印刷第 14 页",'metalPredict']
  ],{hydrogenRef,timescale,metalPredict});

  const lunar=()=>['翻看一块虚构航天展板。跟踪同一件样件从任务照片、外观记录到前后成分资料。图中轨迹只标识项目场景，两份样件档案用于练习如何识别新物质。',[R('资料层次',1,3,1,'层'),C('样件报告',['记录甲','记录乙']),C('前后样件号',['可追溯','无法对应'])],([n,j,h])=>{
    const pair=(x,y,k)=>k?atom(x-9,y,9,teal,'X')+atom(x+9,y,9,plum,'Y'):atom(x-18,y,9,teal,'X')+atom(x+18,y,9,plum,'Y');
    return [board(navy)+repeat(30,i=>dot(i*77%352,i*13%164,1,'#ffffff7b'))+
      tag(180,20,'探月展板 · '+label(j)+' · '+(h?'编号待核':'编号可追'),312,slate,paper)+
      dot(92,106,47,silver)+repeat(8,i=>dot(92+cos(i*45)*31,106+sin(i*45)*31,i%3+3,'#738ea588'))+
      place(88,63,wire(-64,0,64,0)+solarPanel(-45,0,.72)+solarPanel(45,0,.72)+rect(-17,-16,34,32,brass,5),.79,-13)+
      tap(0,n%3+1,panel(170,44,177,111,ice)+words(258,66,['任务照片','同色样件','前后检验'][n-1],147)+
      (n===1?tag(258,113,'只有项目名',134,sand):
       repeat(2,i=>(n===3?pair(213+90*i,109,i&&!j):plate(193+90*i,92,44,32))+words(213+i*90,145,i?'后':'前',60))))+
      steps(3,n,0),
      '报告'+label(j)+'，'+(h?'编号待核。':'样件可追。')+['可识别探月应用，未给物质变化资料。','外观同色不保证成分相同。',h?'前后样件无法对应。':j?'本项检验未见新的结合体。':'本模型的独立鉴别显示出现新的 XY 物质。'][n-1]];
  },'核对变化依据'];
  const industrial=()=>['从远景图沿水道定位记录。给定常温和模拟 pH 报告，分别读取厂区排口、上游、下游同一时点的档案。照片上的水色不编码 pH。',[R('记录位置',1,3,2,'处'),R('档案时段',1,3,2,'次'),C('选层',['远景','另有 pH 数据'],1)],([n,t,h])=>{
    const value=[[7,7,7],[6,8,7],[7,7,7]][n-1][t-1],point=['上游','排口','下游'][n-1];
    return [work('厂区档案 · 第 '+t+' 次',h?'监测层':'远景层')+
      rect(8,43,343,114,grass,4)+works(179,67,.83)+tree(65,86,.64)+tree(271,83,.69)+
      rect(170,84,16,38,slate)+rect(9,100,342,56,water,2)+arrow(21,143,91,143,deep,2.5)+
      repeat(3,i=>tap(0,i+1,station(59+i*119,117,i===n-1,i===n-1?rose:deep)))+
      tap(2,1-h,tag(269,144,point+(h?' pH '+value:' · 未附读数'),151,paper))+
      track(0,n-1,2,25,181,126)+track(1,t-1,2,209,181,126),
      '第 '+t+' 次，选中'+point+'。'+(h?'模拟读数 '+value+'，本次样品呈'+(value===7?'中性。':value>7?'碱性。':'酸性。'):'远景可定位，不足以判断水的酸碱性。')+'单一读数也不能说明影响来源。'];
  },'追踪同一监测点'];
  const makeWire=()=>['拖动变形倍率，观察相同体积的金属变成长丝或薄片。拉伸模型假设圆截面，压片模型假设宽度不变。打开导线剖面，区分金属和包覆层承担的作用。',[R('长度倍率',1,6,3,'倍'),C('制品',['圆丝','等宽薄片']),C('剖面',['只看金属','查看导线'])],([n,k,h])=>{
    const scale=k?1/n:1/Math.sqrt(n),len=43*n,d=40*scale;
    return [work(k?'等宽薄片':'圆丝','长度 × '+n+' · 体积不变')+
      tap(1,1-k,rect(20,80-d/2,len,d,copper,2,earth)+line(21,80-d*.26,19+len,80-d*.26,tea,2)+
        (k?rect(20+len,80-d/2,6,d,clay,1,earth):oval(20+len,80,7,d/2,amber,earth,1.2)))+
      tap(2,1-h,h?dot(319,83,29,indigo,night)+dot(319,83,16,copper,ivory,1.4):
        k?rect(291,83-d/2,55,d,amber,1,earth):dot(319,83,d/2,amber,earth))+
      tag(177,136,(k?'相对厚度 ':'相对直径 ')+fmt(scale,3)+(h?' · 右为导线示例':' · 右为截面'),301,mint)+
      steps(6,n,0),
      '长度变为 '+n+' 倍，截面积为原来的 1/'+n+'。'+(k?'厚度同样为 1/'+n+'，体现展性。':'直径为原来的约 '+fmt(scale,3)+'，体现延性。')+(h?'导线的铜芯负责导电，外层负责绝缘。':'成形性与导电性分别核对。')];
  },'检查形状与作用'];
  const seabed=()=>['拖动剖面上的取景框，在海水、近岸沉积物、海床和深部地层之间切换。将档案中的位置与组成对照，避免把水中溶质和海床矿产归为同一处。各图标仅示意赋存位置。',[R('定位对象',1,4,3,'处'),C('档案层',['只看位置','另查组成'],1),C('显示',['环境剖面','局部细节'])],([n,h,k])=>{
    const x=[48,124,208,306][n-1],y=[61,96,114,143][n-1],names=['水中镁盐','砂矿','多金属结核','油气'],sites=['海水中','近岸沉积','海床表面','海床下地层'];
    return [work(sites[n-1],h?names[n-1]:'成分待查')+
      rect(8,43,344,118,water,5)+path('M8 76L96 86L144 109L176 124H351V160H8Z',tea)+
      path('M9 126L178 142H350V160H9Z',rock)+
      repeat(4,i=>{
        const a=[48,124,208,306][i],b=[61,96,114,143][i];
        return tap(0,i+1,place(a,b,[repeat(6,j=>dot(-18+j*7,-4+j%2*8,3,slate)),repeat(9,j=>dot(-18+j*4,-7+1.9*j,3,bronze)),repeat(3,j=>bead(-14+14*j,j%2,7,night)),oval(0,0,21,7,night)+repeat(3,j=>dot(j*7-7,-1,2,amber))][i],i+1===n&&k?1.32:1));
      })+
      tap(2,1-k,rect(x-33,y-17,66,34,'none',8,rose,2.5))+steps(4,n,0),
      (k?'局部放大。':'剖面定位。')+sites[n-1]+'，'+(h?[ '档案记录溶解的镁盐。','记录是沉积物中的砂矿。','有锰、铁等多种元素，不能写成纯金属。','油气资料属于海床下地层。'][n-1]:'位置不能独自确定组成。')];
  },'核对位置和组成'];
  register([
    ["chemistry.beijing-nine-upper-bj-chapter","从科技应用资料中分离事实与解释","读化学与航天科技的关系图时，应用事例可以说明研究目的，单凭成就照片还不能断定具体物质如何变化。","北京版（2022课标） · 九年级上册 · 教材第 153 页",'lunar'],
    ["chemistry.beijing9-lower-industry","从章首工业场景提出可核实的化学问题","石化工厂的章首照片引出酸碱的性质、应用和环境议题。","北京版（2022课标） · 九年级下册 · 教材第 63 页",'industrial'],
    ["chemistry.beijing9-lower-role","由金属制品反推关键物理性质","金属能拉成细丝体现延性，能压成薄片体现展性。铜线能传输电流还要靠导电性。导线的金属芯与绝缘外皮承担不同作用。","北京版（2022课标） · 九年级下册 · 印刷第 19 页",'makeWire'],
    ["chemistry.beijing9-lower-seabed","按位置和组成整理海底矿产资料","海洋矿产资料包括油气、砂矿和多金属结核等不同对象。","北京版（2022课标） · 九年级下册 · 印刷第 97 页",'seabed']
  ],{lunar,industrial,makeWire,seabed});

  const stadium=()=>['在虚构体育场档案中选取一个支架，移动模型荷载标记，比较该支架与其样件资料的记录区间。格数是课堂指标，仅用于练习证据匹配。',[R('定位支架',1,5,3,'号'),R('要求指标',1,8,5,'格'),C('材料档案',['仅有外景','列出材料','另有同号测试'],2)],([n,v,k])=>{
    const q=[5,4,7,6,4][n-1];
    return [work('南看台 · '+n+' 号',k?['','材料 A','材料 A · 测试记录'][k]:'仅照片')+
      oval(179,97,157,51,steel,slate,2)+oval(179,97,140,42,peach,bronze,2)+oval(179,97,100,30,leaf,forest,1)+
      rect(106,81,146,31,'none',1,paper,1.3)+line(179,81,179,112,paper,1.2)+
      repeat(5,i=>{
        const x=44+67*i,y=112+19*sin(i*45);
        return tap(0,i+1,wire(x,y-45,x,y+20,n===i+1?rose:slate,6)+dot(x,y-45,5,n===i+1?sand:ivory,slate));
      })+
      stripe(34,171,k===2?q:0,8,292,teal,16)+grip(34+36.5*v,179,1,36.5),
      '第 '+n+' 号，要求 '+v+' 格。'+['能看到位置和外形。','已知所列材料，尚无测试覆盖范围。','资料覆盖 '+q+' 格，'+(q<v?'未达到要求范围。':'涵盖所设指标。')][k]+'单个档案不能评估整座场馆。'];
  },'查同号指标'];
  const exhibit=()=>['拉开展件分解图，点击框架、透明护片或布面。按编号翻阅各部件的组成资料，查看有几件能归类。材质为虚构展件的指定档案，透明度不能独自确定类别。',[R('分解距离',0,5,4,'格'),C('部件',['框架','护片','布面'],1),R('已查部件',0,3,2,'件')],([n,k,h])=>{
    const x=180+20*(k-1)*n,known=k<h,wordsByPart=['合金','无机非金属','合成纤维'];
    return [work('展件分解 · '+['框架','护片','布面'][k],known?wordsByPart[k]:'成分未知')+
      repeat(3,j=>{
        const i=[2,1,0][j],a=180+(i-1)*20*n;
        return tap(1,i,place(a,90,[
          rect(-53,-41,106,82,'none',5,slate,10)+rect(-53,-41,106,82,'none',5,silver,3),
          rect(-48,-37,96,74,'#a9dceaaf',4,deep,2)+line(-35,-31,6,26,paper,3),
          rect(-49,-37,98,74,peach,3,clay)+frame(-48,-36,96,72,12,9,bronze)
        ][i]));
      })+arrow(x,159,x,137,rose,3)+track(0,n,5,25,181,126)+track(2,h,3,209,181,126),
      '拉开 '+n+' 格，已有 '+h+' 件资料。'+['框架','护片','布面'][k]+(known?'属于'+wordsByPart[k]+'。':'组成尚未查到。')+'每条结论只属于相应部件。'];
  },'逐件标注类别'];
  const bridge=()=>['在拱桥示意上选构件。改变面漆颜色，读同号材料的承载与耐久指标。两项数据分别核对，示例指标只用于查阅练习。',[C('位置',['拱肋','吊杆','桥面']),R('耐久要求',1,8,5,'格'),C('面漆',['红色','蓝色']),C('资料',['只看图','含同号档案'],1)],([k,n,h,p])=>{
    const v=[7,4,6][k],c=h?blue:clay;
    return [work('桥梁 · '+['拱肋','吊杆','桥面'][k],p?'材料档案':'外观图')+
      rect(6,126,349,27,water,3)+
      repeat(2,i=>rect(22+287*i,113,28,35,rock,2))+
      tap(0,1,repeat(9,i=>line(52+32*i,113,52+32*i,114-65*(1-((i-4)/4)**2),c,k===1?5:2)))+
      tap(0,2,rect(12,112,336,12,c,1,k===2?night:earth,k===2?3:1))+
      tap(0,0,repeat(16,i=>{
        const y=a=>114-65*(1-((a-8)/8)**2);
        return line(52+i*16,y(i),68+i*16,y(i+1),c,k===0?9:5);
      }))+
      tag(85,177,p?'承载 '+[6,7,4][k]+' 格':'承载待查',143,paper)+
      stripe(173,169,p?v:0,8,158,teal,16)+grip(173+158*n/8,177,1,158/8),
      ['拱肋','吊杆','桥面'][k]+'为'+(h?'蓝':'红')+'色，要求耐久 '+n+' 格。'+(p?'同号记录 '+v+' 格，'+(n<=v?'覆盖此要求。':'未覆盖要求。')+'承载记录另列。':'照片不足以判定材料与性能。')];
  },'区分外形与性能'];
  const torch=()=>['对比两张模拟火炬照片。只改变照片显示增益，观察何时两图读出的亮度相同。亮度上限为 10 格，达到上限后不能继续区分更强信号。',[R('显示增益',1,5,2,'倍'),C('对照资料',['只看照片','附同号鉴别']),C('画面',['原图','放大火焰'])],([n,h,k])=>{
    const a=[Math.min(2*n,10),Math.min(4*n,10)];
    return [board(navy)+tag(180,20,'火炬影像 · '+n+' 倍增益',316,slate,paper)+
      repeat(2,i=>tap(2,1-k,place(89+182*i,119,
        path('M-17 0H17L6 33H-6Z',silver,steel)+
        fade(.2+.08*a[i],flame(0,0,k?1.86:1.3)))+
        stripe(20+182*i,159,a[i],10,136,sand,10)+
        words(89+182*i,192,h?'报告 '+(i?'Y':'X'):'亮度 '+a[i],150,paper)))+
      track(0,n-1,4,131,55,98),
      (k?'放大图。':'原图。')+'增益 '+n+' 倍，亮度 '+a.join('、')+' 格。'+(a[0]===a[1]?'都已到上限。':'亮度仍能区分。')+(h?'鉴别记录不同。':'没有独立鉴别。')+'影像亮度不能确定产物是否相同。'];
  },'检查图像上限'];
  const drawing=()=>['从三份材料档案中同时筛选导电和拉丝性能。把两道门槛移到不同等级，看哪些材料同时满足。有一项记录缺失时，将该材料保留为待核或按另一项淘汰。',[R('最低导电评级',1,5,3,'级'),R('最低拉丝评级',1,5,3,'级'),C('丙档案',['缺拉丝记录','找回记录'])],([a,b,h])=>{
    const data=[[5,2],[3,5],[4,h?4:0]],state=data.map(([x,y])=>x<a||y&&y<b?0:y?1:2);
    return [work('材料筛选','同时符合 '+state.filter(v=>v===1).length+' 种')+
      words(93,55,'导电评级',116)+words(228,55,'拉丝评级',115)+
      repeat(3,i=>tap(2,1-h,words(20,82+32*i,label(i),23)+
        stripe(35,66+32*i,data[i][0],5,119,blue,18)+
        stripe(169,66+32*i,data[i][1],5,119,teal,18)+
        tag(319,75+i*32,['不符','符合','待核'][state[i]],61,[peach,mint,ivory][state[i]])))+
      repeat(2,i=>{const x=35+i*134+[a,b][i]*23.8;return line(x,62,x,159,rose,2)+grip(x,177,i,23.8)}),
      '门槛分别为 '+a+' 和 '+b+' 级。'+(h?'丙两项均有记录。':'丙缺拉丝记录。')+state.map((s,i)=>label(i)+['不符','符合','待核'][s]).join('，')+'。'];
  },'按两项同时筛选'];
  register([
    ["chemistry.beijing9-lower-steel-frame","从场馆图追问金属构件的选材依据","章首的体育场照片引出金属材料的用途、性质与回收。","北京版（2022课标） · 九年级下册 · 教材第 1 页",'stadium'],
    ["chemistry.classify-separate-product-parts-by-their-own-material-records","按各部件的组成记录分别分类而不从一个部件推及整件","节后习题把同一生活场景中不同部件及合金、无机非金属、合成高分子等类别并排，请学生核对配对。","科粤版（2022年版课标修订） · 九年级下册 · 印刷第 122 页",'exhibit'],
    ["chemistry.distinguish-performance-and-material-label-in-bridge","用桥梁照片和材料记录分别回答造型与选材问题","单元导入用大桥图引出金属材料。外形可由图片辨认，解释结构件为什么选某种材料，还须核对材料类别、承载要求和耐久性记录。","人教版（2022课标） · 九年级下册 · 目录所列第1页",'bridge'],
    ["chemistry.hujiao-nine-upper-folio-114","区分火炬图片的直接证据和成分推断","火炬图与观察资料联系反应现象和解释。","沪教版（2022课标） · 九年级上册 · 印刷第 114 页",'torch'],
    ["chemistry.hujiao-nine-upper-folio-174","按导电性和延展性筛选金属用途","常见金属物理性质与加工用途共同出现。","沪教版（2022课标） · 九年级上册 · 印刷第 174 页",'drawing']
  ],{stadium,exhibit,bridge,torch,drawing});

  const uses=()=>['虚构资料有两组索引。按酸名查应用领域，或按产品名查含有哪些成分。移动左栏定位针，看右栏连线如何汇合或分开。表中代号只表示索引关系。',[R('左栏条目',1,3,1,'项'),C('查阅方向',['酸名 → 用途','产品 → 成分']),C('连线',['当前条目','全部条目'])],([n,k,h])=>{
    const graph=k?[[0,1,2],[0],[1,2]]:[[1,2],[0,2],[1]];
    return [work(k?'产品与成分':'物质与用途',h?'全表':'单项')+
      repeat(3,i=>graph[i].map(j=>i===n-1||h?line(112,59+41*i,247,59+j*41,i===n-1?teal:sea,i===n-1?4:1):'').join(''))+
      repeat(3,i=>tap(0,i+1,tag(65,59+41*i,(k?'产品':'酸')+label(i),102,n===i+1?sand:paper))+
        tap(1,1-k,tag(295,59+41*i,(k?'成分':'领域')+(i+1),107,graph[n-1].includes(i)?mint:paper)))+steps(3,n,0),
      (h?'全表中，':'当前，')+(k?'产品':'酸')+label(n-1)+'对应 '+graph[n-1].length+(k?' 种列明成分。成分数量不代表用途数量。':' 个使用领域。用途多不等于成分多。')];
  },'辨认两种查法'];
  const pottery=(x,y,s=1,c=clay)=>place(x,y,path('M-21 -39H21Q16 -27 22 -20Q49 -6 37 20L21 39H-21L-37 20Q-49 -6 -22 -20Q-16 -27 -21 -39Z',c,earth,1.5)+
    oval(0,-39,21,5,earth,bronze,2)+oval(-19,6,8,21,'#ffffff33')+repeat(5,i=>path('M'+(-35+i*14)+' -5l7 14 7 -14','none',ivory,2))+line(-34,14,34,14,ivory,2),s);
  const craft=()=>['沿展览图从原料、泥坯看到成品，再打开模拟成分记录。X、Y 是档案中已区分的物质代号。比较外形变化与新物质证据出现在哪一步。',[R('工艺档案',1,3,2,'步'),C('成分资料',['仅照片','附鉴别']),C('来源',['同一批次','不同批次'])],([n,h,k])=>[
    work('工艺分镜',k?'跨批次':'同一批次')+
    repeat(3,j=>tap(0,j+1,fade(j>=n?.24:1,(j?pottery(63+116*j,82,.89,j===1?rock:clay):
      oval(62,103,43,15,rock)+oval(50,86,27,16,bronze)+oval(73,69,19,11,rock)))+
      tag(63+j*116,145,h&&j<n?['X','X','X 与 Y'][j]:['原料','泥坯','成品'][j],103,n===j+1?sand:paper)))+
    steps(3,n,0),
    '已读 '+n+' 步，'+(k?'跨批资料不宜作同一物料的变化证据。':'同批次。')+(h?(n===3?'成品检出此前未列的 Y，需结合批次追踪。':'当前只列出 X。'):'形状或颜色有别不能独自证明生成新物质。')
  ],'区分外形与组成'];
  const particle=()=>['虚构粒子 XY₂ 有两种待核结构。旋转球棍示意，再打开组成式或结构资料。即使字母、数目一致，空间结构也可能不同。角度为示意，不能用来测真实键角。',[R('旋转视角',0,180,25,'°',5),C('结构主张',['直线','折线'],1),C('资料层',['球棍示意','另列组成式','另附结构证据'],1)],([n,k,h])=>{
    const u=40*cos(n),v=40*sin(n),pair=(x,y)=>atom(x,y,12,plum,'Y');
    return [work('结构主张 · '+(k?'折线':'直线'),'旋转 '+n+'°')+
      dot(94,98,55,paper,slate)+tap(1,1-k,
        wire(94,98,94+u,98+v)+wire(94,98,94+(k?-v:-u),98+(k?u:-v))+
        pair(94+u,98+v)+pair(94+(k?-v:-u),98+(k?u:-v))+atom(94,98,14,teal,'X'))+
      tap(2,(h+1)%3,panel(165,45,183,108)+tag(256,76,h?'XY₂':'模型图',123,mint)+
        words(256,127,h===2?'独立资料 · 非直线':'排列待核',166))+
      slider(0,n,0,180),
      '旋转 '+n+'°，展示'+(k?'折线':'直线')+'结构。'+['球棍图说明一种可能连接。','组成式只写 1 个 X、2 个 Y，无法判定排列。',k?'与本例独立资料相容，不说明精确角度。':'与非直线证据不符。'][h]];
  },'对照不同模型'];
  const clipPart=()=>['拖动夹片档案的回放时标。两片金属外观相近，弯曲后能否回到接近原位，要看同规格的回放记录。观察窗口内的结果不能直接证明长期耐久性。',[R('回放',1,5,3,'帧'),C('乙材料',['照片','完整回放'],1),C('试样宽度',['相同','乙更窄'])],([n,h,k])=>{
    const d=[[0,13,30,13,0],[0,13,30,27,23]];
    return [work('金属夹片示意 · 第 '+n+' 帧',k?'不同宽度':'同宽')+
      repeat(2,i=>{
        const x=15+i*173,y=133-(i&&!h?0:d[i][n-1]);
        return tap(1,1-h,words(x+76,60,i?h?'乙 · 回放':'乙 · 仅初照':'甲 · 回放',133)+
          line(x,140,x+144,140,slate,2,'5 4')+rect(x+2,83,23,68,rock,2)+
          path('M'+(x+19)+' 132Q'+(x+90)+' 131 '+(x+149)+' '+y,'none',steel,i&&k?6:12)+
          line(x+109,83,x+109,148,bronze,.9,'4 3'));
      })+steps(5,n,0),
      '第 '+n+' 帧。'+(h?n===5?'甲在图中回到原位，乙仍偏离。':'两件均有回放，继续看卸载后。':'乙只有初照，无法推断恢复情况。')+(k?'宽度不同，不能只归因于材料。':'宽度匹配。')];
  },'检查部件表现'];
  register([
    ["chemistry.match-one-acid-and-many-uses","从用途表区分一种物质有多种用途和一种产品含多种物质","用途表按酸的种类列出使用场合，配图则从日用品寻找其中的酸。按物质查用途和按产品查成分，查阅方向不同。","人教版（2022课标） · 九年级下册 · 印刷第 68 页",'uses'],
    ["chemistry.read-an-artifact-as-evidence-of-material-transformation","用器物和工艺资料分别说明材料与加工变化","陶器、青铜器等实物保存了用材线索。判断加工中有无生成新物质，还需前后材料的证据。","人教版（2022课标） · 九年级上册 · 印刷第2页",'craft'],
    ["chemistry.select-a-material-theoretical-or-symbolic-model-for-a-chemistry-question","按问题选择实物模型、理论模型或符号模型","实物模型便于查看位置和连接，理论模型提出可与证据对照的结构解释，符号模型可紧凑记录种类和数量。使用任何一种表示都要先明确它保留的特征。","人教版（2022课标） · 九年级上册 · 印刷第69页，书影第76页",'particle'],
    ["chemistry.separate-a-metal-products-appearance-from-the-property-used-in-one-part","区分制品看起来怎样和特定部件利用了什么性质","开篇图把不同形状的金属制品并列，讨论物性如何分别对应到不同制品、用途与具体部件。","科粤版（2022年版课标修订） · 九年级下册 · 印刷第 2 页",'clipPart']
  ],{uses,craft,particle,clipPart});

  const manuscripts=()=>['一张虚构研究札记分为古籍线索、现代调查及结构分析。沿时间线打开记录，再调整结构解释。检查哪份资料能区分两种结构主张。字母代表假想对象，时间不按比例。',[R('读到阶段',1,3,2,'段'),C('结构草图',['X 在两端之间','X 在一端']),C('分析归属',['对应调查对象','另一个对象'])],([n,k,h])=>{
    const plan=(x,y,j)=>line(x-27,y,x+27,y,slate,3)+repeat(3,i=>atom(x-27+i*27,y,11,(j?i===0:i===1)?teal:plum,(j?i===0:i===1)?'X':'Y'));
    return [linen()+chron('古籍线索与结构分析',h?'另一样本':'同一对象')+
      repeat(3,i=>tap(0,i+1,fade(i<n?1:.31,
        words(63+116*i,56,['古籍','现代调查','结构分析'][i],108)+
        [scroll(19,66,88,75)+ruled(32,81,63,49,5),pageIcon(179,103,'样本甲'),panel(246,69,97,69)+
          (n===3?plan(294,103,0):words(294,110,'？',74))][i])))+
      tap(1,1-k,plan(66,174,k))+track(0,n-1,2,137,178,184),
      '阶段 '+n+'，草图中 X 在'+(k?'一端。':'中间。')+(h?'分析对象与样本不符。':'分析编号一致。')+
      (n<3?'早期文献可启发研究，不能直接判定结构。':h?'异号分析不能移用。':k?'草图与对应分析不符。':'独立记录符合此排列。')];
  },'查结构证据来自何处'];
  const oldCoin=(x,y,s=1,c=brass)=>place(x,y,dot(0,0,44,c,deepGold,3)+dot(0,0,37,'none',bronze,1.8)+
    rect(-12,-12,24,24,ivory,1,bronze,3)+repeat(4,i=>place(0,0,line(0,19,0,31,earth,3)+line(-7,24,8,24,earth,2),1,i*90)),s);
  const coin=()=>['把古书插图上的方孔轮廓对到展品照片上。即使外形重合，能否靠图样判断是否含锡？沿编号核查同一件展品的成分记录。插图和展品均为课堂示意。',[R('插图大小',70,120,90,'%',5),C('展品',['甲','乙']),C('成分报告',['未附','甲检出锡','乙未检出锡'])],([n,k,h])=>[
    linen()+chron('图样与展品 · '+label(k),['无检测','甲报告','乙报告'][h])+
    tap(1,1-k,scroll(22,45,123,110)+oldCoin(83,99,n/100,tea))+
    arrow(154,99,190,99,bronze)+oldCoin(267,99,1,k?rock:brass)+
    dot(267,99,44*n/100,'none',teal,2.5)+rect(267-12*n/100,99-12*n/100,24*n/100,24*n/100,'none',1,teal,2)+
    slider(0,n,70,120),
    '插图投影 '+n+'%，'+(n===100?'轮廓对齐。':'轮廓未齐。')+'展品'+label(k)+'。'+(!h?'未附检测。':h!==k+1?'不是同号报告。':k?'本例未检出锡，不等于绝对没有。':'同号报告支持含锡。')+'古书插图属于文献线索。'
  ],'按载体核对'];
  const tieDye=()=>['比较两张蓝白纹样。先改变花纹疏密，再打开同批标签，读取溶质质量和溶液总质量。检验外观变化是否能代替标签数据。练习数据与染制工艺无关。',[R('纹样重复',1,4,2,'组'),R('溶质记录',1,10,4,'g'),C('溶液记录',['未附标签','总质量 100 g','总质量 200 g'],1)],([n,v,h])=>{
    const motif=(x,y,s)=>place(x,y,repeat(8,j=>place(0,0,oval(0,-16,6,13,ivory)+oval(0,-14,3,7,blue),1,j*45))+dot(0,0,5,ivory),s);
    return [work('扎染照片 · 示意',h?'有标签':'未附标签')+
      rect(11,42,171,116,indigo,3)+repeat(n,j=>repeat(2,i=>motif(11+171*(j+.5)/n,70+54*i,Math.min(.82,2.5/n))))+
      tap(2,(h+1)%3,panel(195,43,151,114)+words(270,67,'溶质 '+v+' g',140)+
        words(270,97,h?'溶液 '+h*100+' g':'溶液待查',140)+bar(210,113,120,h?v/h:0,10,cobalt)+
        words(270,149,h?v/h+' %':'？',134))+
      track(0,n-1,3,25,181,126)+track(1,v-1,9,209,181,126),
      '纹样 '+n+' 组，溶质设为 '+v+' g。'+(h?'标签总质量 '+h*100+' g，质量分数 '+v/h+'%。':'缺溶液总质量，不能算质量分数。')+'照片只支持蓝白图案等外观描述。'];
  },'核对分母与来源'];
  const saltField=()=>['史料顺序只说明先后。为练习单位面积产量，另给同样时长的两份假设台账。前期 4 块等面积盐田共 12 份，拖动后期面积与产量再折算。',[R('后期田块',2,8,6,'块'),R('后期总产',6,24,15,'份'),C('证据',['只有文字','附总产','另有面积'],2)],([a,b,h])=>[
    work('制盐史 · 前后对照',['史料顺序','总产台账','按块折算'][h])+
    repeat(2,i=>tap(2,(h+1)%3,panel(10+i*174,44,165,114,tea)+
      (h===2?repeat(i?a:4,j=>rect(20+i*174+36*(j%4),54+31*Math.floor(j/4),34,28,[water,sky,pale][j%3],2,bronze)):
        words(94+174*i,89,i?'后期记录':'前期记录',147))+
      words(94+174*i,143,h===2?fmt(i?b/a:3)+' 份 / 块':h?(i?b:12)+' 份':'未列数值',151)))+
    track(0,a-2,6,25,181,126)+track(1,b-6,18,209,181,126),
    '设后期 '+a+' 块、'+b+' 份。'+['文字只能排先后。','台账只补总量，缺面积。','同面积同期间比较，前期每块 3 份，后期 '+fmt(b/a)+' 份，'+(b===3*a?'相同。':b>3*a?'增加。':'降低。')][h]
  ],'核对单位面积表现'];
  const ancientColor=()=>['一份模拟古籍摘要只记录金属表面从浅色转暗。拖动合成图中的明暗程度，对比两个现代参考样，再查与原件对应的分析资料。亮暗程度只用作外观标记。',[R('暗色等级',1,5,4,'级'),C('分析资料',['未附','仅有参考样分析','另有原件分析']),C('资料时段',['原记述期间','后期修复后'])],([n,k,h])=>[
    linen()+chron('古籍记述 · 表面转暗',h?'修复后资料':'原时间范围')+
    scroll(18,45,139,104)+plate(39,65,97,61,steel)+rect(39,65,97,61,'rgba(10,26,40,'+n*.15+')',3)+
    repeat(2,i=>tap(1,(k+1)%3,plate(186+i*80,48,67,69,steel)+
      rect(186+i*80,48,67,69,'rgba(10,26,40,.60)',3)+words(220+i*80,144,k?'参考 '+(i?'Y':'X'):'未查',74)))+
    steps(5,n,0),
    '暗色 '+n+' 级。'+(n===4?'两份参考样亮暗都相符。':'当前与参考样亮暗不同。')+(h?'资料来自修复后，不能直接证明原状。':'时间相符。')+
      ['成分待核。','两个参考样成分不同。','本例原件报告列有 X，需同时保留报告时点。'][k]
  ],'核对成分和时间'];
  register([
    ["chemistry.beijing-nine-upper-history-evidence","分开标注古籍线索和现代研究证据","科学史中的早期文献可以提供研究线索，现代调查和分析则给出新的证据。写资料卡时保留各自的年代和作用。","北京版（2022课标） · 九年级上册 · 教材第 122 页",'manuscripts'],
    ["chemistry.beijing9-lower-history","古代金属资料里的实物和文献证据","古代技术资料包含文献插图，可按载体类型整理历史证据。","北京版（2022课标） · 九年级下册 · 印刷第 21 页",'coin'],
    ["chemistry.beijing9-lower-indigo","从扎染图和标签分别提取信息","扎染作品照片与溶液标签可回答不同类型的问题。","北京版（2022课标） · 九年级下册 · 印刷第 58 页",'tieDye'],
    ["chemistry.beijing9-lower-record-history","把制盐历史中的记述与推算分开","制盐史料用时代和生产方式描述技术演变。","北京版（2022课标） · 九年级下册 · 印刷第 104 页",'saltField'],
    ["chemistry.hujiao-nine-upper-folio-177","区分古籍记述与现代成分判定","古代著作中的金属变化记录联系现代理解。","沪教版（2022课标） · 九年级上册 · 印刷第 177 页",'ancientColor']
  ],{manuscripts,coin,tieDye,saltField,ancientColor});

  const traceHistory=()=>['恢复十年生产调查简图。每栏是同一口径下虚构的产量指数。拖动档案覆盖年数，试着把最近的一次访谈补进去。能否用它填满过去十年的数据空位？',[R('前九年已查',1,9,6,'年'),C('访谈出处',['缺少日期','有对象与日期']),C('末年资料',['只是访谈','另有同口径台账'])],([n,k,h])=>{
    const values=[4,3,5,4,6,8,5,4,7,6],years=Math.min(n,9)+h;
    return [work('十年调查 · 同口径 '+years+' 年',k?'访谈可追溯':'日期缺失')+
      repeat(10,j=>tap(j<9?0:2,j<9?j+1:1-h,(j<9?j<n:h)?rect(17+33*j,136-10*values[j],25,10*values[j],j===9?plum:teal,3):
        rect(17+33*j,119,25,17,fog,3)))+
      line(15,137,344,137,slate,1.6)+repeat(10,j=>words(29+33*j,157,j+1,25))+
      tap(1,1-k,tag(281,51,h?'末年有账':'访谈另列',117,ivory))+
      steps(9,n,0),
      '查到第 '+n+' 年，'+(k?'访谈有来源。':'访谈日期待补。')+(h?'有末年台账。':'末年只有访谈，未当数值使用。')+'仍缺 '+(10-years)+' 年同口径记录。'];
  },'补全来源链'];
  const dating=()=>['给一张虚构展品图定位出处。移动器物号对应的记录行，再分别查看图注、断代说明或成分报告。较深处的位置标记只用来查找，不能直接换成长短年份。',[R('图上位置',1,3,2,'层'),R('资料索引',1,3,2,'号'),C('附页',['图注','另有年代说明','另有成分资料'])],([n,k,h])=>[
    linen()+chron('展品与来源','位置 '+n+' · 资料 '+k)+
    layers(13,45,153,14)+repeat(3,i=>tap(0,i+1,fade(i===n-1?1:.48,pottery(58+31*i,66+36*i,.36))))+
    arrow(137,64+36*(n-1),199,64+36*(k-1),n===k?teal:rose,3)+
    repeat(3,i=>tap(1,i+1,tag(273,64+36*i,(i+1)+' · '+['陶器图注','含年代说明','含成分资料'][h],138,k===i+1?sand:paper)))+
    track(0,n-1,2,25,181,126)+track(1,k-1,2,209,181,126),
    '位置 '+n+' 使用资料 '+k+'。'+(k===n?'编号一致。':'编号不符，暂不引用。')+['图注能说明所标材料，不能推算年代。','年代应据对应说明引用。','组成应据同号检测查阅，不能从照片猜比例。'][h]
  ],'定位展签依据'];
  const limePoem=()=>['把《石灰吟》里的白色线索与两份同样白色的模拟样品并列。移动检视框，揭开组成图，查看外观相同的记录能否支持同一化学式。图只统计元素种类。',[R('检视样品',1,2,1,'号'),C('组成资料',['只见白色','显示元素清单']),C('阅读目标',['文学表达','样品成分'],1)],([n,h,k])=>[
    linen()+chron('《石灰吟》',k?'查组成':'读寄意')+
    tap(2,1-k,scroll(15,46,100,104)+words(65,82,'白色线索',87)+words(65,123,'联系语境',86))+
    repeat(2,i=>tap(0,i+1,glassJar(181+103*i,114,59,68,paper,.7)+
      (i===n-1?lens(181+103*i,83,40):'')+
      tag(181+103*i,148,h?(i?'Ca、C、O':'Ca、O'):'白色',98,mint)))+steps(2,n,0),
    '样品 '+n+' 号。'+(h?'所列元素有 '+(n+1)+' 种，种类不能单独确定比例和纯度。':'两份都是白色，不能据此确认身份。')+
    (k?'还需查同一样品的分析依据。':'理解寄意要结合全诗，不能只查样品。')
  ],'分开两类问题'];
  const compounds=()=>['在研究史的虚构小样本中，打开三张材料记录。沿连线统计不同的已鉴定化合物代号，同一代号只计一次。后续成果单独列，不能与材料数混加。',[R('展开材料',1,3,2,'种'),C('计数',['按记录逐条','按代号去重'],1),C('后续资料',['未附','另附两项'])],([n,k,h])=>{
    const sets=[[0,1],[1,2],[0,2,3]].slice(0,n),ids=sets.flat(),unique=new Set(ids);
    return [work('材料 → 化合物 → 后续资料',h?'附后续':'后续待核')+
      sets.map((row,i)=>row.map(j=>line(69,57+i*41,159,50+j*31,sea,1.7)).join('')).join('')+
      repeat(n,i=>tap(0,i+1,leafBlade(48,73+41*i,.57,30)+words(22,62+i*41,label(i),24)))+
      repeat(4,i=>tap(1,1-k,tag(177,50+i*31,'代号 '+(i+1),88,unique.has(i)?mint:fog)))+
      tap(2,1-h,pageIcon(290,97,h?'成果 2 项':'待查',ivory))+
      track(0,n-1,2,27,180,133)+tag(258,179,k?'去重 '+unique.size+' 种':'共 '+ids.length+' 条',153,sand),
      n+' 种材料，'+(k?'去重共 '+unique.size+' 种化合物。':'记录合计 '+ids.length+' 条。')+(h?'另有两项后续成果，不能算作化合物。':'后续成果未知。')];
  },'列出不同统计对象'];
  const gasSource=()=>['旧图只能说明一种早期用途。打开当代模拟档案，核查存量证据或比较供热费用。参考记录为 12 元提供 6 格有效热量，本期按相同有效热量折算。',[C('档案',['旧图','当代存量','当代供热'],2),R('费用',6,24,16,'元'),R('有效热量',3,12,8,'格')],([k,n,h])=>[
    linen()+chron('天然气史料与现代档案',['用途','存量','费用'][k])+
    tap(0,(k+1)%3,scroll(18,47,132,105)+house(86,104,1.2)+words(83,139,'旧图示意',115))+
    (k===0?pageIcon(256,99,'用途记录'):k===1?layers(172,65,163,9)+oval(248,107,56,12,ocean)+tag(253,52,'待查勘测量',159,ivory):
      stripe(177,71,h,12,161,clay,19)+words(256,56,'本期 '+h+' 格',144)+tag(256,125,fmt(n/h)+' 元 / 格',154,mint))+
    track(1,n-6,18,25,181,126)+track(2,h-3,9,209,181,126),
    '练习设定 '+n+' 元、'+h+' 格。'+['旧图支持曾有某种用途，不能推断资源形成时间。','仅有地层示意，缺当代勘测数量。','每格 '+fmt(n/h)+' 元，参考每格 2 元，'+(n===2*h?'相同。':n>2*h?'较高。':'较低。')][k]
  ],'比较同一统计口径'];
  const datingMetal=()=>['拖动展品说明中的年代标签，再揭开独立的金属分析图。模拟报告仅含铜和锡两类质量份额。改变年代顺序后，组成比例会自动改变吗？',[R('年代相对次序',1,4,2,'期'),R('锡质量份额',0,20,9,'%'),C('成分资料',['只有图注','模拟检测'],1)],([n,t,h])=>[
    linen()+chron('器物档案 · 第 '+n+' 期',h?'附成分资料':'只见图注')+
    oldCoin(79,100,1.11)+tap(2,1-h,panel(149,50,190,98)+
      words(244,77,h?'铜 '+(100-t)+'%':'铜制品',157)+
      rect(163,88,161,22,h?copper:fog,1)+rect(324-1.61*t,88,h?1.61*t:0,22,silver,1)+words(244,135,h?'锡 '+t+'%':'比例待核',157))+
    track(0,n-1,3,25,181,126)+track(1,t,20,209,181,126),
    '第 '+n+' 期，模拟锡占 '+t+'%。'+(h?t?'给定两成分模型中含锡，不能称纯铜。':'此模型只列铜，真实纯度还需查检测范围。':'年代和图注不足以核对比例。')+'变更年代不会修改成分记录。'
  ],'分查年代与成分'];
  register([
    ["chemistry.hujiao-nine-upper-folio-34","让地方化学生产调查可追溯","本地生产调查要求记录所见所闻和资料来源。","沪教版（2022课标） · 九年级上册 · 印刷第 34 页",'traceHistory'],
    ["chemistry.hujiao-nine-upper-folio-6","辨别实物与年代说明的依据","古代器物图和说明文字记录早期材料的使用。第6页展示彩陶和青铜器等实物图片。观察可记录外形，材料名称可以引用图注，具体成分比例仍需检测资料。","沪教版（2022课标） · 九年级上册 · 印刷第 6 页",'dating'],
    ["chemistry.lime-poem-evidence","区分《石灰吟》中的物质线索与诗人寄意","课后材料借诗句讨论石灰。文学描写可引出物质及其变化的问题，化学身份要由组成资料核对，诗人的寄意要结合文本理解。","科粤版（2022年版课标修订） · 九年级下册 · 印刷第85页",'limePoem'],
    ["chemistry.research-object-vs-result","区分研究材料、鉴定所得与后续成果","药物研究史料中，植物材料、从中鉴定出的化合物和后续研究成果属于不同层次。记录一个数量时要写清它统计的对象。","科粤版（2022年版课标修订） · 九年级下册 · 印刷第131页",'compounds'],
    ["chemistry.separate-an-energy-use-record-from-a-resource-formation-claim","用古代用气图说明利用历史并限定可推结论","历史用气图与现代资源介绍并列。古代利用场景支持当时已有某种用途，不能说明资源的形成时间和储量。旧图可说明曾有某种用法。评价家庭燃料变化需要将费用或排放换算到相同的有效供热量。","人教版（2022课标） · 九年级上册 · 印刷第172页",'gasSource'],
    ["chemistry.separate-object-date-and-metal-identification","分开核对古代器物的年代和金属成分","本页并列古代青铜器和铁制品。年代说明某时已有相关制品，材料名称和检测资料才适合回答器物由什么构成。","人教版（2022课标） · 九年级下册 · 印刷第 2 页",'datingMetal']
  ],{traceHistory,dating,limePoem,compounds,gasSource,datingMetal});

  const bottle=(x,y,s=1,c=water)=>place(x,y,
    path('M-8 -39H8V-26Q23 -22 23 -11V34Q23 42 14 42H-14Q-23 42 -23 34V-11Q-23 -22 -8 -26Z',c,slate,1.5)+
    rect(-10,-44,20,10,teal,2)+rect(-21,-8,42,23,ivory,1)+line(-15,-15,-15,30,'#ffffffaa',3),s);
  const sorting=()=>['检索两件展品的三个部件。瓶身材料代号来自课堂标签，桶图例是本次虚构统计的独立编号。切换统计表，看看同一材料的标签会不会随之改变。',[R('部位',1,3,2,'处'),C('展品',['甲','乙']),C('统计资料',['只有材料','对照表 A','对照表 B'])],([n,k,h])=>{
    const m=[['PP','PET','PP'],['PP','PET','PET']][k][n-1],index=(n+k+h)%2;
    return [work(['瓶盖','瓶身','标签'][n-1]+' · 展品'+label(k),['无桶图例','统计图 A','统计图 B'][h])+
      tap(1,1-k,bottle(67,99,1.24,k?sky:water))+
      arrow(129,[53,136,102][n-1],91,[53,136,102][n-1],rose,3)+
      tag(172,95,m,77,mint)+
      repeat(2,j=>tap(2,j+1,rect(244+57*j,66,43,72,h&&index===j?teal:sea,4)+
        rect(240+57*j,58,51,10,slate,3)+words(266+57*j,104,h?j+1:'？',34,paper)))+steps(3,n,0),
      label(k)+'的'+['瓶盖','瓶身','标签'][n-1]+'材料代号是 '+m+'。'+(h?'虚构统计表 '+(h===1?'A':'B')+' 将此部件编入第 '+(index+1)+' 桶。':'没有分类对照表。')+'材料代号不能独自决定分类去向。'];
  },'区分标识用途'];
  const scopeWords=()=>['在虚构消防器材标签上核查适用范围。图中甲、乙等均为代号，不代表真实器材或火情。移动引用范围，看看漏掉“仅限”或增写未列条件会怎样。仅做文字阅读练习。',[R('原标签所列',1,5,2,'类'),R('引用列出',1,5,3,'类'),C('限定语',['保留仅限','删除仅限'])],([n,k,h])=>[
    work('示例标签 · 适用条件',h?'删去限定语':'保留限定语')+
    repeat(2,i=>tap(2,1-h,tag(57,74+57*i,i?(h?'引用':'仅限'):'原 · 仅限',94,i?ivory:mint)+
      repeat(5,j=>tag(129+49*j,74+57*i,label(j),41,j<(i?k:n)?(j<n?mint:peach):fog))))+
    track(0,n-1,4,25,181,126)+track(1,k-1,4,209,181,126),
    '原图列 '+n+' 类，引用 '+k+' 类。'+(k===n?'范围列表一致。':k>n?'多出 '+(k-n)+' 类，缺少出处。':'漏列 '+(n-k)+' 类。')+(h?'删掉限定语，适用边界变得含糊。':'限定语仍在。')
  ],'核对限制条件'];
  const reuse=()=>['某模拟批次收集 120 kg 旧金属。调节有凭证的再利用量、已确认的其他去向，查看还有多少需要追查。每格表示 10 kg，两类凭证不能重计。',[R('已利用',0,120,70,'kg',10),R('其他去向',0,120,20,'kg',10),C('其他凭证',['同批且未重计','批号不符'])],([a,b,h])=>{
    const right=h?0:b,rest=120-a-right;
    return [work('批次追踪 · 收集 120 kg',rest<0?'合计超额':rest+' kg 待核')+
      repeat(12,j=>tap(0,(j+1)*10,plate(16+55*(j%6),49+37*Math.floor(j/6),49,28,j<a/10?teal:j<(a+right)/10?amber:silver)))+
      tag(68,141,'利用 '+a,108,mint)+tap(2,1-h,tag(187,141,h?'异号 '+b:'其他 '+b,118,h?peach:sand))+
      tag(298,141,rest<0?'冲突':'待核 '+rest,97,fog)+
      track(0,a,120,25,181,126)+track(1,b,120,209,181,126),
      '已利用 '+a+' kg。其他去向 '+b+' kg，'+(h?'批号不符，暂不扣除。':'同批扣除。')+
       (rest<0?'超出收集量 '+(-rest)+' kg，检查重复与误记。':'还有 '+rest+' kg 未核实。未核实量不等于损耗。')];
  },'按去向核账'];
  const ratioScale=()=>['用两个假想元素 X、Y 的档案练习读相对含量。总量固定为一万格，X 占百格，Y 占几格。上方条形满刻度为 100 格。放大显示 Y，再核对元素的存在形式。示例不作人体含量标准或摄入建议。',[R('Y 的份额',1,8,3,'格'),R('局部放大',1,10,6,'倍'),C('形态资料',['未附','离子形式','化合物中的元素'])],([n,k,h])=>[
    work('每万格中的份额',h?['','离子记录','化合物记录'][h]:'形态待查')+
    words(32,68,'X',41)+bar(54,51,178,100,100,teal)+words(291,66,'100 格',92)+
    words(32,107,'Y',41)+bar(54,90,178,n,100,plum)+words(291,105,n+' 格',92)+
    tap(2,(h+1)%3,rect(41,119,210,37,paper,5,sea)+bar(54,130,178,n*k,100,plum))+words(294,143,'× '+k,91)+
    track(0,n-1,7,25,181,126)+track(1,k-1,9,209,181,126),
    'Y 占 '+n+' / 10000，条形放大 '+k+' 倍后含量不变。'+['尚无存在形式资料。','档案注明离子形式。','档案注明存在于化合物中。'][h]+'相对含量不能衡量作用大小。'
  ],'区分含量与作用'];
  register([
    ["chemistry.beijing9-lower-resin-mark","读懂塑料标识与垃圾分类标识","塑料制品分类表和分类桶照片使用了不同标志。","北京版（2022课标） · 九年级下册 · 印刷第 30 页",'sorting'],
    ["chemistry.hujiao-nine-upper-folio-120","阅读消防器材说明的适用范围","多种消防器材图配有不同类别和适用说明。","沪教版（2022课标） · 九年级上册 · 印刷第 120 页",'scopeWords'],
    ["chemistry.hujiao-nine-upper-folio-193","为再生金属写可核查的去向说明","再生金属用途表和宣传任务要求区分回收与利用。","沪教版（2022课标） · 九年级上册 · 印刷第 193 页",'reuse'],
    ["chemistry.interpret-essential-elements-and-trace-elements-by-function-form-and-amount","从元素形态、含量和作用理解人体的常量与微量元素","人体中的元素常以化合物或离子形式存在。常量和微量按相对于人体总体的含量等口径区分，这不表示微量元素不重要。是否适量、以什么形式摄入、由什么途径暴露都需要相应证据，不能凭一个元素名作营养结论。","人教版（2022课标） · 九年级下册 · 印刷第 95 页",'ratioScale']
  ],{sorting,scopeWords,reuse,ratioScale});

  const plantRole=()=>['把观察框依次移到叶、果、茎，查对应的教材作用侧重。对比图中两株的叶色，再补上光照与水分记录。这里只读资料，不把叶色直接换算为某一养分的供给量。',[R('观察部位',1,3,1,'处'),C('光照资料',['未知','一致','不同']),C('水分资料',['未知','一致','不同'])],([n,h,k])=>{
    const plants=i=>place(72+140*i,151,rect(-40,-12,82,16,rock,5)+line(0,-12,0,-95,forest,4)+
      leafBlade(0,-61,.96,-55,i?lime:teal)+leafBlade(0,-73,.91,54,i?lime:teal)+
      line(0,-68,22,-49,forest,2)+bead(23,-42,12,clay)+
      repeat(3,j=>tap(0,j+1,dot([-27,23,0][j],[-77,-42,-23][j],j===0?21:14,'#ffffff09',j===n-1?plum:'none',3))));
    return [work('教材侧重 · '+['叶与氮','果与磷','茎与钾'][n-1],'已核对 '+((h?1:0)+(k?1:0))+' 项条件')+
      repeat(2,plants)+tag(314,76,['缺光照','同光照','异光照'][h],78,ivory)+tag(314,120,['缺水分','同水分','异水分'][k],78,ivory)+
      steps(3,n,0),
      '聚焦'+['叶','果','茎'][n-1]+'。光照'+['待查','一致','有差异'][h]+'，水分'+['待查','一致','有差异'][k]+'。'+(h===1&&k===1?'排除了两项差异，仍需查其余因素。':'记录不齐或有其他差异。')+'不能只凭叶色确定唯一原因。'];
  },'核对其他生长条件'];
  const recycling=()=>['一件展品用过几次与含多少再生材料是两件事。移动时间轴，核实标记 A 表示的“可重复展示”和标记 B 表示的“含再生材料”。图例仅用于本次展览。',[R('有记录的展示次数',1,6,2,'次'),R('再生材料比例',0,100,40,'%',10),C('可重复展示标记',['未列 A','列 A'],1)],([n,v,h])=>[
    work('展品档案 · 已展示 '+n+' 次',(h?'A':'无 A')+' / '+(v?'B':'无 B'))+
    tap(2,1-h,bottle(58,99,1.14,h?water:glass)+words(58,108,h?'A':'—',38))+
    repeat(6,i=>tap(0,i+1,dot(116+41*i,73,15,i<n?teal:fog)+words(116+41*i,78,i+1,22,i<n?paper:slate)))+
    stripe(104,107,v/10,10,226,plum,21)+words(220,151,'再生材料 '+v+'%',206)+
    track(0,n-1,5,25,181,126)+track(1,v,100,209,181,126),
    (h?'标记 A 表示可再次展示。':'未列 A。')+'实际展示 '+n+' 次，再次展示 '+(n-1)+' 次。'+(v?'B 对应 '+v+'% 再生材料。':'本例无再生材料。')+'标记和实际次数分开核实。'
  ],'分开统计展示与材料'];
  const starch=()=>['沿示意图追踪淀粉中的一组标记，分别观察消化后的小分子、吸收与后续氧化供能。标记数不代表反应系数，图中能量符号只表示能量转移，没有把物质直接变成能量。',[R('查看阶段',1,4,2,'段'),R('追踪标记',1,5,4,'个'),C('附图',['仅看去向','另看能量'])],([n,k,h])=>{
    const x=[66,116,239,279][n-1],end=n===4;
    return [work(['淀粉片段','消化 · 葡萄糖','吸收后','细胞中氧化'][n-1],h?'看物质与能量':'只看标记')+
      panel(12,44,146,115,ivory)+panel(200,44,146,115,mint)+
      words(84,64,'消化道',127)+words(269,64,'体内去向',137)+
      arrow(159,108,196,108,n>=3?teal:sea,3)+
      (n===1?line(35,113,35+24*(k-1),113,bronze,4):'')+
      repeat(k,i=>{
        const u=n===1?35+24*i:x+(i%2?-15:15),v=n===1?113:84+14*i;
        return end?carbonDioxide(u,v,.39):bead(u,v,11,amber,bronze);
      })+
      tap(2,1-h,end&&h?arrow(306,114,331,81,clay,3)+sun(331,76,.47):'')+
      steps(4,n,0),
      '第 '+n+' 段，追踪 '+k+' 个标记。'+['较大片段仍相连。','示意经过一系列变化形成葡萄糖。','已吸收的组分可参与后续反应。','只示意部分碳的去向，未画全所有产物。'][n-1]+(h?'后续氧化可供能，消化与氧化是不同环节。':'暂隐能量去向。')];
  },'对照消化与氧化'];
  const labelScope=()=>['核读虚构产品的档案。模拟方法只能报告达到门槛的信号。拖动已知模拟量与门槛，观察哪些非零量也会报告“未检出”。检查标签批号和记录条件能否对应。',[R('模拟量',0,10,3,'格'),R('报告门槛',1,10,5,'格'),C('样品批号',['一致','不符']),C('记录条件',['相符','不同'])],([n,k,h,j])=>[
    work('项目 X · '+(h?'异号':'同号'),j?'条件有变化':'同一条件')+
    tap(2,1-h,pageIcon(68,99,h?'批号 B':'批号 A',ivory))+
    stripe(127,74,n,10,211,teal,26)+line(127+21.1*k,48,127+21.1*k,113,rose,3)+
    tap(3,1-j,tag(232,138,n<k?'低于门槛 · 未检出':'达到门槛 · 检出',209,n<k?sky:mint))+
    track(0,n,10,25,181,126)+track(1,k-1,9,209,181,126),
    '模拟量 '+n+' 格，门槛 '+k+' 格。'+(n<k?'记录为未检出，不能倒推为零。':'在这项检测下达到门槛。')+
    (h?'样品异号。':'批号一致。')+(j?'条件不符，不能直接移用。':'条件相同。')+'单项结果不代表整体品质。'
  ],'核对报告边界'];
  register([
    ["chemistry.nutrient-role-scope","把养分的主要作用与唯一原因分开","课文借叶、果、茎梳理氮磷钾作用的侧重。图中植株差异可提示研究方向，一张照片无法排除其他生长条件的影响。","科粤版（2022年版课标修订） · 九年级下册 · 印刷第100页",'plantRole'],
    ["chemistry.read-the-different-claims-of-reuse-and-recycled-content-marks","同一件物品上分别读出重复使用与再生材料的不同信息","原页用一张图例表并排注明可重复使用、可回收等不同标志，并配有调查栏目。","科粤版（2022年版课标修订） · 九年级下册 · 印刷第 119 页",'recycling'],
    ["chemistry.trace-digestion-products-and-oxidation-as-different-fates-of-food-nutrients","沿消化和缓慢氧化追踪营养物质的变化","食物中的糖类、蛋白质、油脂等有不同组成。消化可将一部分较大的分子变成更易吸收的组分，例如淀粉经一系列变化可生成葡萄糖。可利用的组分后来可参与细胞反应，生理条件下的氧化可提供生命活动所需能量。","人教版（2022课标） · 九年级下册 · 印刷第 97 页",'starch'],
    ["chemistry.use-public-safety-evidence-and-respect-the-scope-of-food-and-medicine-labels","用标签与来源核对食品和药品资料的适用范围","食品和药品的公开资料可提供成分、贮存条件、使用注意事项等不同信息。评价主张先确认来源、产品身份和适用条件，再查是否有相应的检测或权威资料。课堂任务可练习读标签和判断证据边界。","人教版（2022课标） · 九年级下册 · 印刷第 98 页",'labelScope']
  ],{plantRole,recycling,starch,labelScope});

  return labs;
})();
