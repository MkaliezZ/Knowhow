// Textbook reading and project workshops. All material is local. Illustrations
// are original diagrams. Classroom simulations are identified separately.
const history873Labs=(()=>{
  const {labs,lab,range:R,choose:C,ink,jade,teal,mint,blue,sky,ochre,gold,orange,ivory,paper,
    rect,dot,line,path,txt,place,repeat,tap,drag,grip,tree,person,label}=projectLabKit('history873');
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
  const head=(t,c=snow)=>board(c)+tag(180,20,t,302,ocean,paper);
  const choose=(labels,k,i,y=178)=>repeat(labels.length,j=>{const w=343/labels.length;return tap(i,j,tag(8.5+(j+.5)*w,y,labels[j],w-6,k===j?ocean:paper,k===j?paper:ink))});
  const pin=(x,y,c=rose)=>dot(x,y,9,paper)+dot(x,y,6,c);
  const frame=(x,y,w,h,dx,dy,c='#b8d8dd')=>repeat(dx+1,i=>line(x+i*w/dx,y,x+i*w/dx,y+h,c,1))+repeat(dy+1,i=>line(x,y+i*h/dy,x+w,y+i*h/dy,c,1));
  const cloud=(x,y,s=1,c=paper)=>place(x,y,dot(-19,0,12,c)+dot(1,-8,17,c)+dot(23,0,12,c)+rect(-20,0,43,12,c),s);
  const house=(x,y,s=1,c=clay)=>place(x,y,rect(-13,-17,26,18,ivory,1,slate,1)+path('M-17 -17L0 -31L17 -17Z',c)+rect(-5,-11,9,12,ocean,1),s);
  const peak=(x,y,s=1,c=slate)=>place(x,y,path('M-55 0L-7 -58L4 -68L54 0Z',c)+path('M-20 -42L4 -68L24 -41L10 -49L5 -42L-7 -50Z',snow),s);
  const abs=Math.abs,clamp=(x,min,max)=>Math.max(min,Math.min(max,x)),sum=a=>a.reduce((s,v)=>s+v,0);
  const navy='#153252',ice='#edfafd',water='#a9dcea',deep='#1d6b86',grass='#dfebc7',rock='#967357',amber='#e9ad61',red='#b43a34';
  const bar=(x,y,w,a,b,c=teal,d=fog,h=16)=>rect(x,y,w,h,d,4)+rect(x,y,w*clamp(a/b,0,1),h,c,4);
  const bead=(x,y,r,c,s=ink)=>dot(x+1.5,y+2,r,'#1b344522')+dot(x,y,r,c,s,.7)+dot(x-r*.28,y-r*.35,r*.41,'#ffffff47');
  const node=(name,text='',style='')=>{const n=document.createElement(name);n.textContent=text;n.className=style;return n};
  const steps=(n,v,i,lo=1,y=181)=>track(i,v-lo,n-1,35,y,290);
  const brass='#d5a35b',bronze='#9f753b',pine='#153d42',patina='#689b8e',deepGold='#78532a',tea='#ebd5ad',indigo='#3b5085';
  const linen=()=>board('#f7efdf')+repeat(18,i=>line(3,5+11*i,356,6+11*i,'#aa744310',.8));
  const wood=()=>board('#11343b')+repeat(11,i=>path('M1 '+(13+18*i)+'q90 -11 180 0t180 -1','none','#56878720',1.1));
  const beam=(x,y,w)=>rect(x,y,w,6,earth,2,deepGold,.6)+line(x+2,y+1,x+w-3,y+1,brass,1.4)+repeat(2,j=>rect(x+j*(w-5),y-1,5,8,brass,1));
  const scroll=(x,y,w,h,tone=ivory)=>rect(x,y,w,h,tone,2,tea,1.5)+repeat(2,i=>beam(x-5,y+i*h-4,w+10));
  const column=(x,y,x1,y1,c=clay)=>line(x,y,x1,y1,c,4)+line(x-1,y+1,x1-1,y1-1,brass,.85);
  const ruled=(x,y,w,h,n,c=tea)=>repeat(n,i=>line(x,y+i*h/n,x+w-(i%2?6:0),y+i*h/n,c,2.4));
  const chron=(year,extra='')=>tag(180,20,year+(extra?' · '+extra:''),315,ocean,paper);
  const anchors=(i,k,arr)=>choose(arr,k,i,178);
  const station=(x,y,active,accent=teal)=>dot(x,y,active?10:7,paper,accent,2.3)+(active?dot(x,y,5,accent):'');
  const nodeTag=(x,y,t,w,hit=false)=>tag(x,y,t,w,hit?sand:paper,hit?deepGold:ink);
  const zoomArchive=(root,controls,source)=>{
    const box=root.querySelector('.history873'),stage=box.querySelector('.project-stage'),caption=box.querySelector('.project-legends'),check=box.querySelector('.project-check');
    const rows=[...box.querySelectorAll('.project-row')];
    const read=()=>rows.map(row=>row.querySelector('input')?.valueAsNumber??[...row.querySelectorAll('button')].findIndex(b=>b.getAttribute('aria-pressed')==='true'));
    const details=node('details','','h873-archive'),summary=node('summary','放大图像和对照记录');
    const button=(t,fn)=>{
      const b=node('button',t);b.type='button';b.onclick=fn;return b;
    };
    const still=node('div','','h873-still'),memo=node('p'),note=node('p'),bar=node('div','','h873-tools'),status=node('span');
    let held=null,zoom=1,px=.5,py=.5,shown=false,start=null;
    function crop(){
      const svg=still.firstElementChild;if(!svg)return;
      const w=360/zoom,h=200/zoom;
      px=clamp(px,.5/zoom,1-.5/zoom);py=clamp(py,.5/zoom,1-.5/zoom);
      svg.setAttribute('viewBox',[px*360-w/2,py*200-h/2,w,h].join(' '));
      status.textContent='放大 '+zoom+' 倍';still.classList.toggle('h873-panning',zoom>1);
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
    box.append(node('small','依据 · '+source,'h873-origin'),details);
  };
  const register=(table,models)=>{
    for(const [id,title,note,source,kind,...args] of table){
      const [prompt,controls,draw,check='核对材料']=models[kind](...args);
      if(labs[id])throw Error('Duplicate R873 model '+id);
      lab(id,title,'hist873-'+kind,prompt,controls,check,(values,shown)=>{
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
  const young=(x,y,s=1,c=teal,a=0)=>place(x,y,
    line(-6,-5,-8,8,navy,5)+line(6,-5,9,8,navy,5)+
    line(-8,-21,-17,-8,clay,5)+line(8,-21,17,-12-a,clay,5)+
    rect(-11,-25,22,23,c,6)+dot(0,-34,13,'#fbca99',earth,1.1)+
    path('M-13 -32Q-16 -48 0 -48Q14 -48 14 -34L8 -40L1 -35L-5 -39Z',night)+
    dot(-5,-33,1.4,night)+dot(5,-33,1.4,night)+path('M-3 -29q3 3 6 0','none',earth,1.4),s);
  const bus=(x,y,s=1,c=teal)=>place(x,y,rect(-37,-23,74,26,c,6,navy)+
    repeat(4,j=>rect(-31+17*j,-19,13,10,ice,2))+line(-34,-4,33,-4,gold,2)+
    repeat(2,j=>bead(-21+43*j,3,6,ink)),s);
  const pageIcon=(x,y,t,c=paper)=>place(x,y,
    path('M-46 -33H23L46 -12V35H-46Z',c,slate,1.4)+path('M23 -33V-12H46Z',water,slate)+
    line(-34,-17,10,-17,sea,2)+line(-34,-8,1,-8,sea,2)+words(0,17,t,86));
  const books=(x,y,n,s=1)=>place(x,y,rect(-34,1,68,5,earth,1)+
    repeat(n,j=>rect(-29+j*10,j%2?-18:-23,9,j%2?19:24,[teal,plum,clay][j%3],1,ink,.7)),s);
  const toolIcon=(x,y,j,s=1)=>place(x,y,j===0?rect(-26,-6,51,13,sand,1,earth)+repeat(8,t=>line(-21+t*6,-5,-21+t*6,t%2?-1:2,earth,1.1)):
      j===1?rect(-24,-5,42,9,gold,1,earth)+path('M18 -5L28 0L18 4Z',earth):
      rect(-15,-17,30,32,teal,6,navy)+rect(-10,-4,20,13,mint,3),s,j<2?-16:0);

  // Hubei Provincial Museum, 曾侯乙编钟, https://www.hbkgy.com/zgzb/p/4695.html
  // Suizhou municipal record, 擂鼓墩曾侯乙墓, middle tiers and lower register.
  // https://www.suizhou.gov.cn/gkxx/lyfw/yzsz/202001/t20200104_588562.shtml
  // Flattened inventory by type. The count is authentic, spacing and ornament
  // diagrammatic. No audio, score or reconstruction of music.
  const bell=(x,y,s,k,active,accent=false)=>place(x,y,
    (k===0?path('M-6 1V-5Q0 -12 6 -5V1','none',brass,2.3):
      k===1?rect(-2,-8,4,9,brass,1)+line(-4,-5,4,-5,bronze,2):
      path('M-8 1Q-8 -9 0 -4Q8 -9 8 1','none',gold,3))+
    path('M-10 0H10Q10 18 15 29Q0 22 -15 29Q-10 18 -10 0Z',active?accent?gold:brass:'#488176',active?sand:'#82ac95',1.35)+
    path('M-10 1H-4Q-4 17 -7 26L-14 28Q-10 18 -10 1Z','#ffefb852')+
    path('M10 1H5L7 25L14 28Q10 19 10 1Z','#1b383a57')+
    line(-10,4,10,4,pine,1.1)+line(0,0,0,23,pine,1.3)+
    repeat(6,i=>dot(i%2?-5:5,8+Math.floor(i/2)*5,1.5,pine))+
    path('M-12 24Q0 18 12 24','none',pine,1.35),s);
  const chimes=()=>['把曲尺形钟架展开成清点图。点一层，在清单中依次加入钮钟、中层与下层甬钟，再查看另列的镈钟。移动清点线检查漏记。间距和纹饰为示意，不还原具体组内次序。',[C('观察层',['上层','中层','下层'],1),R('清点到',0,33,21,'号'),C('镈钟',['先放一旁','计入下层']),C('汇总',['本层','跨层合计'])],([k,n,b,h])=>{
    const totals=[19,33,12+b],sizes=[.4,.286,.61],ys=[45,83,127],name=['上层','中层','下层'][k],m=Math.min(n,totals[k]);
    const across=(h?sum(totals)-totals[k]:0)+m,remain=totals[k]-m,guide=27+306*n/33;
    const lot=['三组钮钟','三组甬钟，分项 11、12、10 件','两组甬钟，另查镈钟'][k];
    return [wood()+tag(180,20,name+' · '+lot,319,'#27545c',ivory)+
      rect(11,40,7,116,bronze,1)+rect(342,40,7,116,bronze,1)+
      repeat(3,j=>{
        const y=ys[j],size=sizes[j],count=[19,33,13][j],dx=306/count;
        return tap(0,j,rect(7,y-6,346,34,k===j?'#f9c86a1d':'transparent',3)+beam(9,y,342)+
          repeat(count,i=>{
            const x=27+(i+.5)*dx,extra=j===2&&i===12,lit=j===k?i<m:h;
            return extra&&!b?rect(x-8,y+7,18,20,'none',2,brass,1.5):bell(x,y+10,size,extra?2:+!!j,lit,extra);
          })+
          (j===1?repeat(2,i=>line(27+(i?23:11)*dx,y+7,27+(i?23:11)*dx,y+26,sand,1.6)):'')+
          (k===j?line(27,y+31,27+m*dx,y+31,gold,2):''));
      })+
      line(27,182,333,182,slate,5)+line(27,182,guide,182,brass,5)+grip(guide,182,1,306/33),
      name+'核到 '+n+' 号，计入 '+m+' 件。'+(remain?'本层还余 '+remain+' 件。':'本层清点到头。')+(b?'镈钟列入下层，清点到末格才算。':'镈钟单列，右端空框为待核项。')+
        (h?'其余两层按清单计，合计已记 '+across+' 件。':'当前单查本层。'),
      '层是位置，组是分类，件才是单件数量。件数依据湖北省博物馆《曾侯乙编钟》及随州市《擂鼓墩曾侯乙墓》。'];
  },'复查钟架清单'];
  // Unicode Standard, Counting Rod Numerals, units U+1D360 and tens U+1D369.
  // https://www.unicode.org/charts/PDF/U1D360.pdf
  const rods=(n,h)=>{
    const m=n>5?n-5:n;
    const stick=(x,y,u,v,c)=>line(x,y,u,v,deepGold,5.9)+line(x,y,u,v,c,4.8)+line(x+.5,y+.8,u+.5,v+.8,'#fdd9a1',.7);
    if(!n)return '';
    if(h)return (n>5?stick(0,-25,0,13-(m-1)*9,clay):'')+
      repeat(m,i=>{const y=n>5?21-(m-i-1)*9:10*(i-(m-1)/2);return stick(-22,y,22,y,rose)});
    return (n>5?stick(-22,-22,22,-22,clay):'')+repeat(m,i=>{
      const x=(i-(m-1)/2)*10;
      return stick(x,n>5?-12:-21,x,21,rose);
    });
  };
  const rodBoard=()=>['点格加一，到九再点会清空。把同一个数字换到不同数位，试试空格左右互换，观察代表五的那一根和其余算筹怎样摆。带色的细线只分隔数位。',[R('百位',0,9,7,'格'),R('十位',0,9,0,'格'),R('个位',0,9,4,'格'),C('对照板',['原顺序','对调百十位','对调十个位'])],([a,b,c,t])=>{
    const digits=[[a,b,c],[b,a,c],[a,c,b]][t],raw=100*a+10*b+c,value=100*digits[0]+10*digits[1]+digits[2],indices=[[0,1,2],[1,0,2],[0,2,1]][t];
    return [linen()+chron('原数 '+raw,'对照板 '+value)+repeat(3,j=>{
      const x=64+j*116,n=digits[j];
      return tap(indices[j],(n+1)%10,rect(x-52,43,104,114,n?ivory:'#e9d8bb',3,bronze,1.3)+
        words(x,64,['百','十','个'][j]+'位 · '+(j===1?'横式':'纵式'),97,deepGold,14)+
        place(x,103,rods(n,j===1))+
        words(x,146,n?n+' × '+[100,10,1][j]:'零 · 空位',92,n?ink:deepGold));
    })+anchors(3,t,['原顺序','百十对调','十个对调']),
      '原来 '+a+' 百 '+b+' 十 '+c+' 个。'+['保持不变','交换百十位','交换十个位'][t]+'，对照板读为 '+value+'。'+
      (digits.includes(0)?'零仍占一位。':'三位都摆了筹。')+(digits.some(v=>v>5)?'六到九用一根表示五，其余筹按该数位的方向摆。':'')];
  },'核对位值'];
  const grainSack=(x,y,c)=>place(x,y,
    path('M-5 -9Q0 -6 5 -9L3 -5Q11 6 5 9H-5Q-11 5 -3 -5Z',c,deepGold,.9)+line(-4,-5,4,-5,earth,1.45)+
    path('M-4 0Q-7 5 -3 6','none',ivory,1.3));
  const grainLedger=()=>['一份虚构农户账，以袋作单位。先按固定数交粮食税，再预留自用与种粮。点粮袋看分配去向，设置拟出售数，再核对实际记账权限。税额只为课堂练习。',[R('收粮',12,30,20,'袋'),R('自用与种粮',0,15,9,'袋'),R('拟出售',0,15,7,'袋'),C('政策材料',['只见税额','另见处分权'],1)],([n,r,d,k])=>{
    const tax=5,after=n-tax,kept=Math.min(after,r),left=after-kept,ask=Math.min(d,left);
    const names=['缴税','预留','拟售','余粮'],colors=[clay,brass,teal,peach];
    return [linen()+chron('税后 '+after+' 袋',k?'可出售剩余':'待查处分权')+
      repeat(30,j=>{
        const x=36+j%10*32,y=53+27*Math.floor(j/10),cat=j<tax?0:j<tax+kept?1:k&&j<tax+kept+ask?2:3;
        return j>=n?oval(x,y+9,8,3,fog):tap(j<tax?3:j<tax+kept?1:2,j<tax?1-k:j<tax+kept?j+1-tax:clamp(j+1-tax-kept,0,15),grainSack(x,y,colors[cat]));
      })+repeat(4,j=>tag(48+88*j,142,names[j]+' '+[tax,kept,k?ask:'?',k?left-ask:left][j],84,colors[j],j===0?paper:ink))+
      track(2,d,15),
      '收 '+n+' 袋，扣税 '+tax+' 袋，想留 '+r+' 袋，'+(r>after?'预留缺 '+(r-after)+' 袋，':'')+'可再分 '+left+' 袋。拟卖 '+d+' 袋。'+(k?'按允许出售的材料，本次最多卖 '+ask+' 袋。':'税额不能单独说明可出售。')];
  },'核对粮食去向'];
  const rates=()=>['在两段虚构的失业率记录上拖动起止标记。先看同一范围，再试接入另一地区的末值。图上政策标记只定位时序，不采用实际美国失业率。',[R('起点年序',1,6,2,'年'),R('终点年序',1,6,5,'年'),C('末值来源',['同一序列','另一地区']),C('参照事件',['隐去','第 3 年试行政策'],1)],([a,b,t,k])=>{
    const series=[7,13,22,18,12,14],alt=[11,15,19,14,10,7],x=j=>47+55*j,y=v=>147-4.3*v,
      start=series[a-1],end=(t?alt:series)[b-1],diff=end-start;
    return [board(ice)+repeat(6,j=>line(39,y(5*j),337,y(5*j),sea,1)+words(19,y(5*j)+5,5*j+'%',37,ink,12)+words(x(j),166,j+1,30))+
      (k?line(x(2),33,x(2),147,bronze,2,'4 3'):'')+
      repeat(t+1,j=>{
        const data=j?alt:series,tone=j?plum:teal;
        return repeat(5,r=>line(x(r),y(data[r]),x(r+1),y(data[r+1]),tone,3,j?'4 4':''))+
          repeat(6,i=>tap(j?1:0,i+1,dot(x(i),y(data[i]),5,paper,tone,2)));
      })+
      line(x(a-1),18,x(a-1),y(start),teal,2.5)+line(x(b-1),150,x(b-1),y(end),rose,2.7)+
      dot(x(a-1),y(start),8,'none',teal,2)+dot(x(b-1),y(end),10,'none',rose,2)+
      grip(x(a-1),17,0,55)+grip(x(b-1),184,1,55),
      '起点第 '+a+' 年 '+start+'%，末点第 '+b+' 年 '+end+'%。'+(t?'紫色虚线来自另一个地区，先统一范围。':a>=b?'把终点移到起点之后。':'同一序列'+(diff>0?'上升':'下降')+abs(diff)+' 个百分点，相对起点变化 '+fmt(100*diff/start,1)+'%。')+
      (k?'第 3 年只标试行时间，不能据此断定因果。':'未标政策时间。')];
  },'核对百分点与相对变化'];
  const trophy=(x,y,tone)=>place(x,y,rect(-12,13,24,5,earth,2)+line(0,1,0,13,bronze,4)+
    path('M-13 -14H-21Q-22 -3 -10 -2M13 -14H21Q22 -3 10 -2','none',bronze,2.7)+
    path('M-16 -17H16Q14 5 0 7Q-14 5 -16 -17Z',tone,bronze,1.2)+path('M-10 -13Q-9 -3 -5 -2','none',ivory,2.3));
  const titlesWon=()=>['拖动年份，沿等距年轴查中国女排的赛事记录。开关同场报道和观众回忆，改变统计范围。没有冠军标记的年份，仅表示这组材料没有列出该年夺冠。',[R('查到',1981,1986,1984,'年'),C('口径',['三项合看','世界杯','世锦赛','奥运会']),C('另附资料',['无','同场报道','观众回忆'],1)],([n,i,h])=>{
    const events=[1,2,0,3,1,2],names=['三项合看','世界杯','世锦赛','奥运会'],taken=events.slice(0,n-1980).filter(Boolean),count=taken.filter(t=>!i||t===i).length;
    return [linen()+chron(names[i],['','附报道 · ','附回忆 · '][h]+'统计至 '+n+' 年')+
      line(30,123,330,123,bronze,2)+repeat(6,j=>{
        const x=30+j*60,opened=j+1981<=n,type=events[j],fit=type&&(!i||type===i);
        return tap(0,1981+j,fade(opened?1:.36,rect(x-27,46,54,66,fit?ivory:fog,4,tea)+
          (type?trophy(x,71,fit?gold:sea):line(x-10,71,x+10,71,sea,2))+
          words(x,105,type?names[type]:'未列',51,ink,13)+station(x,123,opened&&fit,fit?teal:sea)+words(x,151,1981+j,52)));
      })+track(0,n-1981,5,30,181,300),
      '至 '+n+' 年，赛事条目 '+taken.length+' 条，'+['无附件。','加一张首场重复报道，不重复计入。','观众回忆能补充感受，不新增比赛结果。'][h]+'按“'+names[i]+'”统计 '+count+' 次。'];
  },'核实统计范围'];
  const shadow=()=>['模拟历法校核。先把日影观测、历书推算和后来观测分开，再比较日期。仅在同一地点、同一现象、同一观测时刻和相同标杆条件下核对。日序和影长为演示数据。',[R('推算日序',1,9,5,'日'),R('另册观测日',1,9,7,'日'),C('另册地点',['同一站','换站']),C('观测时刻',['同一时刻','换时刻'])],([a,b,k,h])=>{
    const xs=d=>28+38*(d-1);
    return [head('观测与历书 · '+(k?'异地':'同地')+' · '+(h?'异时':'同时'),ice)+
      rect(8,97,345,17,grass,3)+
      repeat(2,j=>{
        const x=j?221:52,length=j?51+20*k+16*h:51;
        return tap(2,1-k,line(x,62,x,102,earth,5)+line(x,102,x+length,102,slate,5)+
          line(x-length*.25,52,x+length,102,bronze,1.5,'4 4')+dot(x-length*.25,52,8,gold)+words(x+54,62,j?'观测册':'目标影长',93));
      })+
      repeat(9,j=>line(xs(j+1),118,xs(j+1),164,sea,1)+words(xs(j+1),152,j+1,29))+
      line(28,128,xs(a),128,teal,3)+line(28,176,xs(b),176,plum,3)+grip(xs(a),128,0,38)+grip(xs(b),176,1,38),
      '历书推算第 '+a+' 日，观测册第 '+b+' 日。'+(k?'地点已变。':'地点一致。')+(h?'时刻已变。':'时刻一致。')+
      (k||h?'影长条件不齐，不能直接核对相同现象。':a===b?'同一条件下，这次日序相合。':'观测比推算'+(b>a?'晚':'早')+abs(b-a)+' 日，只能说明这一项。')];
  },'检查可比条件'];
  register([
    ["history.bianzhong-group-check","按层、组、件核对曾侯乙编钟的分项数字","知识拓展分别给出编钟的悬挂层次、分组及不同种类的件数。教材列出一套出土编钟的悬挂结构、分项件数和铭文信息。单套器物的记录不能证明各地乐器都遵循同一配置。","统编版 · 七年级上册 · 第49页",'chimes','编钟'],
    ["history.decode-rod-numerals-by-alternating-position-and-preserving-a-gap","沿算筹表读数位并识别空位","第114页相关史事说明纵横算筹在相邻数位交替使用，遇零留空，并以两行符号表逐项示范。算筹表能说明怎样按位记数。判断某位数学家的具体成果，还需要能够指明人物和成果的记录。","统编版 · 七年级上册 · 第114页",'rodBoard','算筹'],
    ["history.track-what-a-fixed-tax-policy-left-for-household-disposition","在虚构农户账中分开粮食税、纳税后的余粮和处分权","本页说明粮食税代替余粮收集制，并允许出售纳税后的剩余。","统编历史（五四学制·2019年审定教材） · 世界历史第二册 · 第47页",'grainLedger','粮仓'],
    ["history.read-unemployment-percentage-points-from-a-historical-time-series-with-labeled-years","用同一序列的年份和值算失业率相差的百分点","本页列美国劳动市场的长期失业率曲线，并在正文交代新政启动时点。","统编历史（五四学制·2019年审定教材） · 世界历史第二册 · 第60页",'rates','比率'],
    ["history.volleyball-title-sequence","把女排首次夺冠和跨赛事连续夺冠分别计数","1981年中国女排首次夺得世界杯冠军，随后又在三大赛事中夺冠四次。连续夺冠的总数与单项赛事的冠军数要区分。回忆可说明观赛体验，核对夺冠次数要逐条记录年份、赛事名称和成绩，避免同一场比赛重复计入。","统编版 · 八年级下册 · 第66页",'titlesWon','女排'],
    ["history.yixing-observations-and-calendar","用观测与历日核对解释一行的历法工作","唐代僧人一行等人组织天文观测，制订《大衍历》。记录不同时间和地点的现象、依据观测作推算、将结果编入历书，是可以分别考察的工作。评估历法时可检查预测日期与后来观测是否吻合。","统编版 · 七年级下册 · 第38页",'shadow','历书']
  ],{chimes,rodBoard,grainLedger,rates,titlesWon,shadow});

  // Spatial boards show relations among places, not borders, coordinates,
  // reconstructed travel paths or archaeological plans.
  const gate=(x,y,s=1,tone=clay)=>place(x,y,
    path('M-29 21L-25 -3H25L29 21Z',slate,pine)+repeat(3,j=>rect(-25+17*j,1,15,3,'#738e8d',0))+
    path('M-7 21V12A7 7 0 0 1 7 12V21Z',pine)+rect(-20,-21,40,20,deepGold,1)+
    repeat(4,j=>rect(-16+9*j,-14,5,10,tea,0))+
    path('M-33 -17Q-22 -15 -14 -29H14Q22 -15 33 -17L24 -12H-24Z',tone,deepGold)+
    line(-16,-30,16,-30,deepGold,2.5)+line(0,-30,0,-35,deepGold,2),s);
  const barge=(x,y,s=1,tone=deepGold)=>place(x,y,
    path('M-27 -3H27L18 7H-16Z',tone,pine,1)+line(-10,-3,-10,-27,pine,1.7)+
    path('M-8 -25Q12 -15 11 -6H-8Z',ivory,bronze,1.3)+line(-22,10,22,10,blue,1.4),s);
  const compass=(x,y)=>words(x,y-17,'北',30,slate,12)+path('M'+x+' '+(y-10)+'l-6 21 6 -4 6 4Z',rose);
  const sitesArchive=()=>['查人名索引里的老地图。把年代拨到更名前、更名后和今天，保持同一城市的位置。点开另一条旧省名注释，检查能否仅凭同名定位。位置只作索引。',[C('检索条目',['北京一地','察哈尔']),R('资料期次',1,3,2,'期'),C('检索方式',['同名检索','附沿革注释'],1)],([k,n,h])=>{
    const year=['1928 年更名前','更名后 · 1931 年','今天'][n-1],term=k?n===3?'今图另查':'察哈尔':n===2?'北平':'北京';
    const found=!k&&(n!==2||h);
    return [linen()+chron(year,term)+scroll(16,48,175,102)+
      tap(0,1,rect(24,55,80,86,k?tea:fog,5)+peak(63,108,.61,slate)+words(64,131,'旧省名',72))+
      tap(0,0,rect(107,55,77,86,k?fog:mint,5)+gate(145,94,.83)+words(146,131,'城市',68))+
      tap(2,1-h,rect(207,46,144,108,paper,6,bronze)+words(279,69,h?'沿革注释':'名称对照',128)+
        words(279,101,k?'旧省·察哈尔':'北京与北平',131,deepGold)+
        tag(279,133,k?h?'查区划沿革':'今无同名省':found?'同一城市':'同名未匹配',128,k||!found?peach:mint))+steps(3,n,1),
      year+'，检索'+term+'。'+(k?h?'注释标明这是旧省名。具体区域还要找当时地图。':'仅按今天的同名省份无法定位。':h?'1928 年的更名记录能把两种名称联系起来。保留原称，另列今名。':found?'该条与今名相同，名称一样也要核实地点。':'仅查今名会漏掉北平的旧记。')];
  },'核对原称和今名'];
  const riverOverlay=()=>['图中蓝线代表河道，褐色虚线代表省界。拖动竖标逐段核对。再只显示一类线，看看只靠一条线能否确定它们重合。几何示意与真实省界无关。',[R('观察段',1,6,2,'段'),C('图层',['只看河道','只看省界','合看'],2),C('资料',['图例齐全','缺图例'])],([n,k,h])=>{
    const river=[81,112,75,95,66,118,93],border=[123,112,75,95,125,118,63],x=j=>24+j*52;
    const count=river.slice(1).filter((_,j)=>river[j]===border[j]&&river[j+1]===border[j+1]).length,
      tallied=river[n-1]===border[n-1]&&river[n]===border[n],corner=river[n-1]===border[n-1]||river[n]===border[n];
    return [board('#f4f0db')+chron(h?'只见两种符号':['河道层','省界层','两线叠图'][k],'第 '+n+' 段')+
      peak(75,96,.85,'#dbe0b8')+peak(286,124,1.23,'#dbe0b8')+
      repeat(6,j=>tap(0,j+1,rect(x(j),49,52,100,j===n-1?'#e5b54259':'#ffffff11',0)+line(x(j),46,x(j),151,sea,.75,'3 3')+words(x(j)+26,158,j+1,32)))+
      repeat(6,j=>(k!==1?line(x(j),river[j],x(j+1),river[j+1],water,11)+line(x(j),river[j],x(j+1),river[j+1],blue,2.5):'')+
        (k!==0?line(x(j),border[j],x(j+1),border[j+1],earth,2.5,'5 5'):''))+
      drag(0,rect(x(n-1),41,52,99,'transparent',3,bronze,1.9),52)+line(x(6),47,x(6),151,sea,1)+track(0,n-1,5,50,182,260),
      '第 '+n+' 段，'+['蓝色层','虚线层','两层对读'][k]+'。'+(h?'缺图例，先查颜色与线型的含义。':'蓝线指河道，虚线指省界。')+
        (k===2?(tallied?'本段全程重合。':corner?'仅端点相接，本段没有完全重合。':'不能视为全段重合。')+'全图只有 '+count+' 段全程重合。':'要用同一点的另一图层对照。')];
  },'核对重合范围'];
  const tower=(x,y,s=1,tone=slate)=>place(x,y,
    path('M-14 11L-11 -12H11L14 11Z',tone,pine)+rect(-14,-16,28,7,tone,0,pine)+
    repeat(4,j=>rect(-14+j*8,-20,5,5,tone,0,pine))+rect(-4,0,8,11,pine,1)+rect(-3,-8,6,4,sand,1),s);
  const wall=()=>['明长城东西端之间展开一段示意剖面。找出连接山脊的墙体、低处的关隘和附属设施。切换一张未断代的城墙照片，检验它能否直接用来证明明代的工程。',[R('查看位置',1,5,3,'处'),C('剖面层',['只看地形','叠加墙体','关隘与设施'],2),C('照片注记',['缺年代','附明代修筑记录'],1)],([n,k,h])=>{
    const points=[[28,117],[100,73],[180,127],[260,80],[332,113]],names=['嘉峪关一端','山脊与墙','低地关隘','沿线设施','辽东一端'];
    const [a,b]=points[n-1];
    return [head('明长城 · '+names[n-1],sky)+cloud(188,64,.77)+
      path('M0 143L0 110L28 117L100 73L180 127L260 80L332 113L360 101V160H0Z',patina)+
      path('M0 148Q48 120 85 102L183 149L253 117L332 144L360 126V160H0Z',forest)+
      (k?repeat(4,j=>{
        const [x,y]=points[j],[u,v]=points[j+1];
        return line(x,y,u,v,deepGold,7)+line(x,y-4,u,v,tea,3)+line(x,y-6,u,v,bronze,4,'5 4');
      }):'')+
      repeat(5,j=>{
        const [x,y]=points[j];
        return tap(0,j+1,dot(x,y-8,22,j===n-1?'#ffe1988c':'#ffffff01',j===n-1?rose:'none',2)+
          (k!==2?station(x,y,j===n-1):!j||j===2?gate(x,y-1,.69):j===3?tower(x,y-6,1.09):station(x,y-3,j===n-1)));
      })+
      words(55,153,'西 · 嘉峪关',104,paper,13)+words(305,153,'辽东 · 东',100,paper,13)+
      tap(2,1-h,tag(179,76,h?'明代记录':'照片未断代',112,h?mint:peach))+steps(5,n,0),
      '观察'+names[n-1]+'。'+['只有地形，尚不见建筑。','墙体沿地势起伏，还看不全设施。','这里可以区分跨地区的墙体、通行处的关隘与其他设施。'][k]+(h?'已附修筑记录，仍须确认照片位置。':'单张无年代照片不足以断代。')];
  },'查验工程证据'];
  const qin=()=>['在秦代示意图里点选北方、灵渠或岭南，再分别打开工事、行政和水运图层。移动船形标记，比较只看河段和加入渠道时，能否连续读出水运联系。只示意空间关系。',[C('图层',['防御','行政','水运'],2),C('观察处',['北方','岭南','湘江与漓江'],2),C('渠道图层',['隐去','亮出'],1),R('航线位置',1,5,3,'格')],([k,i,h,n])=>{
    const points=[[262,55],[244,77],[234,99],[211,123],[187,148]],placeBoat=h?n-1:Math.min(1,n-1),
      names=['北方','岭南','湘江与漓江'],jobs=['连接部分旧长城','设置郡县','灵渠联通水运'];
    return [board('#f8f2de')+tap(1,0,rect(11,7,341,38,i===0?tea:paper,5)+
      repeat(5,j=>line(95+j*40,23+j%2*5,135+j*40,28-j%2*5,k===0?earth:sea,4,'9 2'))+
      words(52,32,'北方',68)+tower(303,30,.78,k===0?clay:sea))+
      tap(1,1,rect(12,109,148,48,i===1?tea:grass,4)+gate(42,137,.62,k===1?clay:slate)+words(107,138,'岭南郡县',91))+
      tap(1,2,rect(177,51,169,109,i===2?'#c4e5ec88':'#ffffff01',4)+
        repeat(4,j=>!h&&(j===1||j===2)?'':line(...points[j],...points[j+1],k===2?j===1||j===2?teal:blue:sea,6))+
        words(300,69,'湘江',67,blue)+words(292,105,h?'灵渠':'待接',67,h?forest:rose)+words(250,148,'漓江',68,blue))+
      compass(34,83)+tag(113,79,['工事','行政','水运'][k],96,mint)+
      (k===2?barge(...points[placeBoat],.72):station(...points[n-1],true))+steps(5,n,3),
      '正看'+names[i]+'，材料指出'+jobs[i]+'。'+(k===i?'对应当前图层。':'应切到'+['防御','行政','水运'][i]+'层。')+'第 '+n+' 格。'+(h?'图中有渠道可以连接两河。':k===2?'隐去渠道后，船标只能读到湘江一段，这不表示真实航运中断。':'需打开渠道再核对水运联系。')];
  },'核对地点和职能'];
  const yuan=()=>['在示意图上选一个区域，开启机构与职掌两层说明。多处用相同点号时，哪些资料能查到它们的不同职责？这里只标所涉大致方位，不绘疆界或机构驻地。',[R('读到图层',1,3,2,'层'),C('区域',['西域','西藏地区','澎湖等地'],1),C('标注方式',['同一符号','分类符号'])],([n,i,t])=>{
    const pts=[[74,64],[125,115],[289,118]],names=['西域','西藏地区','澎湖等地'],offices=['北庭都元帅府等','宣政院','澎湖巡检司'],roles=['西域治理','西藏军政、全国佛教事务','治理澎湖、台湾等地'];
    return [board('#eaf5f7')+rect(7,9,213,154,grass,7)+repeat(7,j=>peak(15+30*j,102+j%2*27,.53,'#ccd6ae'))+
      repeat(4,j=>path('M237 '+(71+j*25)+'q13 -7 26 0t26 0t26 0t26 0','none',water,2))+repeat(3,j=>tap(1,j,
        (t?[tower(...pts[j],.75),gate(...pts[j],.63),barge(...pts[j],.75)][j]:station(...pts[j],i===j))+
        dot(...pts[j],23,'#ffffff06',i===j?rose:'none',2)))+
      tap(1,0,tag(73,20,i===0&&n>1?offices[0]:names[0],133,i===0?tea:paper))+
      tap(1,1,tag(157,71,i===1&&n>1?offices[1]:names[1],103,i===1?tea:paper))+
      tap(1,2,tag(286,38,i===2&&n>1?offices[2]:names[2],132,i===2?tea:paper))+
      tap(2,1-t,tag(153,150,n===3?roles[i]:n===2?'继续查职掌':'先定位所涉区域',217,n===3?mint:paper))+steps(3,n,0),
      '点到'+names[i]+'。'+(t?'符号只作分类。':'同一点号不表示职责相同。')+(n>1?'对应'+offices[i]+'。':'还未开机构名。')+(n===3?roles[i]+'。':'职掌须另查说明。')];
  },'核对职掌和区域'];
  const biographyMap=()=>['冯子材小传把籍贯和任职分开记，编者另作今地注释。点选一行，把这一条放进索引。试着用今名检索或用旧称转录，检查是否误当成了任职证据。',[C('取材',['小传籍贯','页下注释','任职栏']),C('写入',['籍贯','今属','任职地'],1),C('记录方式',['只留地名','保留来源'],1)],([i,k,h])=>{
    const records=['广东钦州','钦州今属广西','另查任职条目'],roles=['籍贯','今属','任职地'];
    return [linen()+scroll(15,22,156,155)+scroll(202,22,142,155,paper)+
      repeat(3,j=>tap(0,j,tag(93,53+48*j,records[j],144,i===j?sand:ivory)))+
      repeat(3,j=>tap(1,j,rect(209,31+46*j,128,42,k===j?i===k?mint:peach:fog,4)+
        words(273,47+46*j,roles[j],116,slate,13)+words(273,65+46*j,k===j?i===2?'待核':records[i]:'—',121)))+
      arrow(165,53+48*i,205,52+46*k,teal,2.7)+tap(2,1-h,words(178,195,h?'保留传记与注释来源':'只留地名',267,deepGold)),
      '取“'+records[i]+'”写入'+roles[k]+'。'+(i===k?i===2?'需要再查任职资料，暂不填地名。':'栏目相合。':'栏目错位，地名所属时间和用途需分开。')+(h?'已保留资料位置。':'只留地名会失去出处。')];
  },'查索引用途'];
  register([
    ["history.china-modern-ledger-historic-name","按脚注识别北平和北京的地名沿革","人物和区域叙述下的注释解释了北平一名，也指出察哈尔为旧省名。","统编版 · 八年级上册 · 第98页",'sitesArchive','地名'],
    ["history.china-modern-ledger-river","从省界与河流标记辨别不同地理要素","历史地图同时标注多条河流、区域名称和省界，读图时需要区分符号所指。","统编版 · 八年级上册 · 第124页",'riverOverlay','叠图'],
    ["history.ming-great-wall-network-and-construction","用路线和城关遗存解释明长城的工程体系","明朝在北方多次修筑长城。明长城东起辽东、西至嘉峪关，由墙体、关隘及相关设施组成跨地区的防御体系。秦及其他时期也曾修筑长城，现存具体段落的年代应按位置和修筑材料核对。","统编版 · 七年级下册 · 第122页",'wall','关隘'],
    ["history.qin-frontier-spatial-governance","把秦塞、岭南和灵渠放在空间框架中理解治理","秦朝在北方整修、连接部分旧长城，开展边疆防御。在岭南设置郡县，灵渠沟通湘江与漓江的水运联系。理解这些措施要把地点与防御、行政、运输的功能分别对应。","统编版 · 七年级上册 · 第56页",'qin','灵渠'],
    ["history.yuan-frontier-institution-names-and-evidence","把元代不同边疆管理机构放到区域框架中","元代以宣政院管理全国佛教事务和西藏地区军政事务，在西域设置北庭都元帅府等机构，在澎湖设巡检司，治理澎湖、台湾等地。比较区域治理要对照设置地点、机构职责和有出处的文献。","统编版 · 七年级下册 · 第62页",'yuan','图例'],
    ["history.social-records-biography-locations","在冯子材小传里分开籍贯、任职地和今地注释","冯子材小传写有广东钦州，页下注释说明钦州今属广西，正文另列任职经历。籍贯旧称、今天的区划和任职地点各有依据。","统编版 · 八年级上册 · 第27页",'biographyMap','传记']
  ],{sitesArchive,riverOverlay,wall,qin,yuan,biographyMap});

  const sheet=(x,y,w,h,c=paper)=>rect(x+3,y+4,w,h,'#46371622',3)+rect(x,y,w,h,c,3,tea);
  const seal=(x,y,t,c=rose)=>place(x,y,rect(-22,-13,44,26,ivory,2,c,1.7)+words(0,5,t,40,c,13),1,-7);
  const hall=(x,y,s=1)=>place(x,y,
    rect(-38,-13,76,39,paper,1,slate)+repeat(5,j=>rect(-33+14*j,-13,9,35,tea,1,bronze,.65))+
    rect(-43,19,86,7,slate,1)+path('M-46 -14L0 -35L46 -14Z',slate,pine)+line(-30,-17,30,-17,ivory,2)+
    rect(-7,-6,14,25,ocean,1),s);
  const rail=(x,y,w)=>line(x,y,w+x,y,slate,3)+line(x,y+9,w+x,y+9,slate,3)+
      repeat(Math.floor(w/12),i=>line(x+6+i*12,y-3,x+6+i*12,y+12,deepGold,2.3));
  const train=(x,y,s=1)=>place(x,y,rect(-28,-23,27,22,teal,2,ink)+rect(-24,-19,11,10,ivory)+
    rect(-4,-16,33,15,slate,5,pine)+rect(13,-25,8,12,pine,2)+rect(11,-27,12,5,pine,1)+
    repeat(4,j=>bead(-20+13*j,1,5,pine,tea)),s);
  const artDate=()=>['这张山地符号图只标绘画主题，不复制画作。把档案中的两条时间放回年尺，分别为“画的事件”和“何时创作”找证据。关掉作品题名，看看还缺什么。',[R('从 1927 年 10 月往后',0,6,4,'月'),C('图签',['未附题名','附题名'],1),C('登记字段',['事件时间','创作时间'])],([m,k,q])=>{
    const date=m<3?'1927 年 '+(10+m)+' 月':'1928 年 '+(m-2)+' 月',e=m===0?'开始创建根据地':m===6?'井冈山会师':'本月没有所列事件';
    return [linen()+chron(date,e)+
      tap(1,1-k,rect(14,46,160,105,brass,2,deepGold,2)+rect(21,53,146,90,sky,1)+peak(65,135,.78,teal)+peak(131,136,.69,patina)+
      path('M22 132Q87 101 166 135V143H22Z',forest)+arrow(35,106,85,118,ivory,2.5)+arrow(151,98,105,118,ivory,2.5)+
        tag(93,72,k?'《井冈山会师》':'题名未附',138,ivory))+
      tap(2,1-q,sheet(190,46,153,105)+words(266,70,q?'创作时间':'事件时间',134)+ruled(208,83,116,25,3)+seal(263,125,q?'待查':k&&m===6?'相合':'待对'))+
      repeat(7,j=>line(35+j*290/6,158,35+j*290/6,165,bronze,1.5))+steps(7,m,0,0),
      '年尺指向'+date+'，'+e+'。'+(k?'题名提供事件线索。':'还缺题名。')+(q?'创作年应查落款或作品档案。':k&&m===6?'可以填写所画事件的年月。':'先把题名对回所列事件。')];
  },'查图签证据'];
  const peaceFile=()=>['像编辑单元导读那样阅读材料。先停在重庆谈判，再逐步打开后续报道。拖动阅读截止线，分别检查当时的努力和能核实的结果。资料条表示阅读先后，不表示持续时长。',[R('读至第几条',1,3,2,'条'),C('提问',['为和平做过什么','后来局势怎样']),C('保留首条',['保留','抽走'])],([n,i,h])=>{
    const labels=['重庆谈判','内战爆发','局势演变'],notes=['争取和平','局势变化','继续追踪'];
    return [linen()+chron(i?'核对后来局势':'寻找和平努力','展开 '+n+' 条')+
      repeat(3,j=>{
        const active=j<n&&(j!==0||!h),match=active&&(i?j>0:!j),x=9+116*j;
        return tap(0,j+1,sheet(x,46,107,109,active?match?mint:ivory:fog)+
          (active?(!j?hall(x+53,94,.76):ruled(x+17,70,75,38,5,slate)+seal(x+51,89,j===1?'变局':'后续')):words(x+53,92,n>j?'已抽走':'待查',89,slate))+
          words(x+53,129,active?labels[j]:'档案 '+(j+1),99)+words(x+53,147,active?notes[j]:'',89,slate,12));
      })+steps(3,n,0),
      '读到第 '+n+' 条。'+(h?'抽去谈判记录。':'有重庆谈判记录。')+(i?n<2?'先看后续材料才能谈结果。':'内战爆发说明局势发生变化，不能仅凭谈判认定已实现持久和平。':h?'缺第一条，不能从后果倒推出努力的细节。':'谈判属于争取和平的努力。')];
  },'核对努力与结果'];
  const nextYear=()=>['叶挺小传写 1924 年 8 月下旬出发，次年回国。给“次年”补上年份，再试几种假设月份。图中的候选月只用于比较可能的跨度，不能填入真实传记。',[R('假设回国月份',1,12,3,'月'),C('时间证据',['只有“次年”','加出发年份'],1),C('年表',['保留月份范围','试放候选月'],1)],([m,k,h])=>{
    const gap=4+m,x=j=>38+(j-1)*26;
    return [linen()+chron(k?'1924 年出发':'出发年未附',k?'次年为 1925 年':'回国年待查')+
      repeat(2,j=>{
        const y=57+58*j;
        return words(15,y+6,j?'后':'前',24,slate,13)+repeat(12,i=>{
          const month=i+1,on=!j?month===8:!h||month===m;
          return tap(0,month,rect(x(month)-11,y-13,23,27,on?j?h?sand:mint:teal:paper,3)+words(x(month),y+5,month,22,on&&!j?paper:ink,13));
        });
      })+arrow(x(8),75,x(h?m:8),98,bronze,2.4)+
      words(180,155,h?'假设 '+m+' 月 · 相差 '+gap+' 个月份刻度':'次年内任何一月都有可能',310)+steps(12,m,0),
      (k?'1924 年的次年可定位到 1925 年。':'需先找到出发年。')+'候选为 '+m+' 月。'+(h?'月份标记相差 '+gap+' 格，只是演示。':'暂时保留次年全年。')+'回国月日没有确定，不能计算确切在外时长。'];
  },'核定时间精度'];
  const congressAxis=()=>['拿一把等距年尺校正三张卡。点选会议或工运记录，把标记挪到对应年份。切到逆向年尺，试试同一对事件的历史先后会不会改变。',[C('移动对象',['中共一大','中共二大','京汉铁路工运'],2),R('放在',1921,1923,1922,'年'),C('年尺方向',['向右递增','向左递增']),C('查阅',['先排再看','打开年份'],1)],([i,n,h,k])=>{
    const name=['中共一大','中共二大','京汉铁路工运'],x=y=>54+126*(h?1923-y:y-1921),diff=n-1921-i;
    return [head('年尺 · '+(h?'向左':'向右')+'递增',ice)+repeat(3,j=>tap(0,j,tag(61+119*j,56,name[j],113,j===i?mint:paper)))+
      arrow(x(1921),133,x(1923),133,slate,2.6)+
      repeat(3,j=>tap(1,j+1921,station(x(j+1921),133,n===j+1921)+words(x(j+1921),159,j+1921,82)))+
      (k?line(x(1921+i),79,x(1921+i),132,rose,2,'4 3'):'')+
      drag(1,i===2?train(x(n),110,.92):hall(x(n),101,.65),h?-126:126)+
      tag(180,182,k?(diff?'偏差 '+abs(diff)+' 年':'位置吻合'):'待查日期',228,k&&!diff?mint:ivory),
      name[i]+'放在 '+n+' 年，'+(h?'向左年份增大。':'向右年份增大。')+(k?'记录为 '+(1921+i)+' 年。'+(diff?'向'+(h===+(diff<0)?'左':'右')+'移 '+abs(diff)+' 格。':'与年尺相合。'):'未开启年份注记。')];
  },'核对年距'];
  const mandate=()=>['分别看护国、护法两段记录。展开政局变化、维护对象和后续处境。在图上撤下一类资料，试试看能否只用“维护”两个字区分两次行动。',[C('聚焦',['护国','护法'],1),R('展至',1,3,2,'层'),C('依据',['只显示行动名','附背景材料'],1)],([k,n,h])=>{
    const subjects=['维护共和','临时约法与国会'],context=['反对袁氏称帝','约法和国会未恢复'],later=['反对复辟帝制','广州护法受挫'];
    return [linen()+repeat(2,j=>{
      const x=91+178*j;
      return tap(0,j,sheet(x-83,7,166,151,j===k?ivory:snow)+
        tag(x,28,j?'护法 · 1917 年':'护国 · 1916 年局势',156,k===j?pine:tea,k===j?ivory:deepGold)+
        (h?hall(x,69,.68)+words(x,106,context[j],154)+
          (n>=2?words(x,127,subjects[j],150,forest):'')+(n===3?words(x,149,later[j],153,rose,13):''):
          words(x,99,'背景未附',149,slate)));
    })+steps(3,n,1),
      '聚焦'+(k?'护法':'护国')+'，第 '+n+' 层。'+(h?context[k]+'。'+(n>=2?'核心在'+subjects[k]+'。':'再找维护对象。')+(n===3?later[k]+'。':''):'只看名称难以说明对象。')];
  },'对照两次运动'];
  const laborRail=()=>['回看京汉铁路工运。沿示意线打开筹备、工人诉求和遭遇挫折的记录，再对照另一组农民组织的材料。线只表示史料的联系，不代表事件发生站点。',[R('资料进度',1,4,2,'步'),C('另附',['无','农民协会记录']),C('阅读角度',['工人组织','事后认识'])],([n,h,k])=>{
    const headings=['中共成立后','1922 至 1923 年','1923 年京汉铁路','工运受挫以后'],details=['推动工人组织','多地出现罢工','争取组织工会权利','进一步思考联合力量'];
    return [head(headings[n-1]+' · '+(k?'事后认识':'工人组织'),ivory)+
      rail(25,86,310)+train(51+86*(n-1),75,1.03)+repeat(4,j=>tap(0,j+1,station(51+j*86,90,j<n)+words(51+j*86,119,['组织','发展','诉求','反思'][j],72)))+
      tap(1,1-h,tag(180,145,h?'另附 · 农民协会资料':'未附农民组织资料',283,h?mint:paper))+
      steps(4,n,0),
      headings[n-1]+'，'+details[n-1]+'。'+(k?n===4?'工人罢工遭军阀镇压，后来有联合其他力量的思考。':'事后反思要再看后续材料。':'注意组织发展与具体诉求。')+(h?'农民协会是另一类组织，不能直接当成铁路工会。':'目前只看工运材料。')];
  },'对照行动与认识'];
  const monthLens=()=>['把年份放大到月份，再缩到年表。对着档案移动十字标，分别定位筹备会议和成立事件。只在原文写明的精度上作答。',[R('观察月份',8,11,9,'月'),C('镜头',['只看年','展开月份'],1),C('焦点',['政协第一届全体会议','新中国成立']),C('索引',['只见日期','附事件名'],1)],([m,k,i,h])=>{
    const x=j=>48+88*(j-8),title=['政协第一届全体会议','新中国成立'];
    return [linen()+chron('1949 年',h?title[i]:'事件名暂隐')+
      (k?repeat(4,j=>{
        const z=8+j;
        return tap(0,z,rect(x(z)-39,41,78,84,z===m?tea:paper,4,bronze)+words(x(z),67,z+' 月',69)+
         ([9,10].includes(z)?tag(x(z),98,h?z===9?'会议':'成立':'有记录',72,z===9?sky:mint):''));
      })+arrow(x(m),151,x(m),128,rose,3):
      tap(1,1,sheet(48,47,264,81)+words(180,73,'1949 年',215,deepGold,19)+
        tag(180,100,'两张年签落在同一格',235,tea)))+
      (k?'':words(180,150,'候选 '+m+' 月 · 需展开查证',279))+track(0,m-8,3,48,181,264),
      '检查'+title[i]+'的 '+m+' 月候选。'+(k?h?m===9+i?'月签吻合。':'月签没有对应所选事件。':'有月份，还需看事件名称。':'两事同年，未展开月份。'+(h?'带名称。':'不带名称。'))+'不能只凭月序算精确天数。'];
  },'检查日期精度'];
  const pressure=()=>['把 1874 年侵台与交涉、1895 年被迫割让分开。移动读史截止年，在 1874 年内再逐步打开几份记录。材料间没有记录的年份留空。',[R('截止到',1874,1895,1882,'年'),R('1874 年材料',1,3,2,'条'),C('范围',['只核当次结果','追踪长期变化'])],([n,v,k])=>{
    const later=n===1895,notes=['日军侵犯台湾','当地人民抵抗','交涉后日军撤离'];
    return [linen()+chron('截至 '+n+' 年',k?'长期变化':'当次结果')+
      repeat(3,j=>tap(1,j+1,tag(99,57+j*33,j<v?notes[j]:'材料待开',176,j<v?mint:paper)))+
      tap(2,1-k,sheet(205,43,142,93,k&&later?peach:fog)+words(276,70,'1895 年',125)+
        words(276,105,k&&later?'被迫割让台湾':k?'尚未读到':'未纳入范围',125))+
      words(46,157,1874,72)+words(311,157,1895,72)+
      repeat(22,j=>line(33+14*j,166,33+14*j,177,slate,1))+track(0,n-1874,21,33,180,294),
      '截至 '+n+' 年，首批读到第 '+v+' 条，'+notes[v-1]+'。'+(k?later?'再看相隔 21 年的被迫割让记录，可知两次事件应分别定位。':'还不能从第一批资料推知长期结果。':v===3?'可以说明当次交涉后日军撤离。':'继续查当次结果。')];
  },'核对两次事件'];
  register([
    ["history.china-modern-ledger-art-source","给井冈山会师题材的绘画补写说明","井冈山根据地创建和会师分别列出年月，相关美术作品表现其中一个场景。","统编版 · 八年级上册 · 第85页",'artDate','题名'],
    ["history.china-modern-ledger-effort","概括争取和平的努力和后来局势的变化","单元导语先写争取和平民主的努力，随后交代内战爆发和局势演变。","统编版 · 八年级上册 · 第119页",'peaceFile','和平'],
    ["history.china-modern-ledger-following-year","用传记的次年还原叶挺留学经历","人物栏目以明确年份和相对时间先后叙述叶挺赴国外学习和回国的经历。","统编版 · 八年级上册 · 第80页",'nextYear','叶挺'],
    ["history.china-modern-ledger-years","按年份复原三项活动的顺序","单元年表将中共一大、二大和京汉铁路工人大罢工分别配上年份。","统编版 · 八年级上册 · 第63页",'congressAxis','校准'],
    ["history.constitutional-protection-movement-and-parliament","用护法运动说明约法与国会之争","1917年政治局势动荡，张勋恢复清帝的尝试很快失败，北京政权仍未恢复《中华民国临时约法》和国会。孙中山等在广州开展护法运动，试图维护约法及国会秩序，并在地方势力掣肘下受挫。","统编版 · 八年级上册 · 第61页",'mandate','护法'],
    ["history.early-labor-movement-organizing-and-limits","从京汉铁路工人运动认识早期工运的发展与挫折","中国共产党成立后推动工人组织工作。1922至1923年多地罢工，1923年京汉铁路工人争取组织工会的权利，遭到军阀镇压。此次挫折促使一些革命者进一步认识联合其他力量的重要性。同期也出现了农民协会等组织探索。","统编版 · 八年级上册 · 第74页",'laborRail','工运'],
    ["history.founding-month-precision","用年与月辨明建国筹备和成立的顺序","单元年表把政协第一届全体会议与中华人民共和国成立放在同一年。比较先后还要看月份，不能只保留年份。","统编版 · 八年级下册 · 第2页",'monthLens','精度'],
    ["history.late-qing-japan-invasion-and-taiwan-defence","定位1874年日本侵台与交涉结果","十九世纪七十年代，日本加紧对外扩张。1874年日军侵犯台湾，受到当地人民抵抗。清政府与日本交涉，日军后来撤离。本事件用来认识近代台湾面临的外来压力，需同1895年被迫割让台湾分别定位。","统编版 · 八年级上册 · 第24页",'pressure','台湾']
  ],{artDate,peaceFile,nextYear,congressAxis,mandate,laborRail,monthLens,pressure});

  const mill=(x,y,s=1)=>place(x,y,
    rect(-29,-19,11,44,clay,2,earth)+rect(-15,-10,10,34,slate,1)+
    path('M-33 25V3L-10 -6V1L10 -8V1L31 -8V25Z',brass,deepGold)+
    repeat(4,i=>rect(-27+15*i,7,11,11,[ivory,deep][i%2],1)),s);
  const bolt=(x,y,c)=>place(x,y,rect(-14,-10,28,20,c,3,ink)+oval(-11,0,4,10,ivory,deep)+line(-4,-10,-4,10,tea,2));
  const cotton=(x,y)=>place(x,y,path('M-14 6Q0 19 14 6L0 8Z',leaf,forest)+
    dot(-7,0,7,ivory,bronze)+dot(7,-1,7,ivory,bronze)+dot(0,-5,8,paper,bronze));
  const shipping=()=>['这是一份虚构的纺织厂港口账。拖动货船，检查厂里买进和在海外卖出的货物。再换一份只写投资的材料，核对哪一种记录能支持所研究的问题。',[C('单据',['进口棉花','出口布匹','投资记录']),R('路段',0,6,2,'格'),C('所查项目',['原料来源','销售市场','投资去向'],1)],([k,n,i])=>{
    const x=71+(k?n:6-n)*36,types=['棉花从海外运回厂里','布匹由厂里运往海外销售','跨地投资安排'],fields=['原料来源','商品销路','投资去向'];
    return [head('记录所指 · '+fields[i],ice)+rect(0,88,360,70,water,0)+
      rect(0,83,83,75,grass,0)+rect(277,83,83,75,grass,0)+mill(40,70,.98)+gate(316,73,.82)+
      tap(2,(i+1)%3,tag(178,61,['棉花采购单','布匹销售单','投资凭证'][k],153,k===i?mint:paper))+
      (k===2?repeat(7,j=>tap(1,j,bead(71+j*36,106,10,j<=n?gold:paper))):
        arrow(k?83:274,147,k?274:83,147,blue,2.6)+drag(1,barge(x,113,1.16)+(k?bolt(x+9,99,rose):cotton(x+8,98)),k?36:-36))+
      words(38,145,'纺织厂',72)+words(320,145,'海外港口',76)+steps(7,n,1,0),
      types[k]+'，示意进度 '+n+' 格。'+(k===2?'投资单没有货物品名。':'按纺织厂的视角看方向。')+'查'+fields[i]+'，'+(k===i?'单据能直接提供线索。':'还要找相应业务记录。')];
  },'核对贸易方向'];
  const cycles=()=>['模拟一个开放试点的订单和本地供应。每件成品需一份原料，先满足国内订单，余量再看外贸记录。改变试点覆盖范围。规则和数量只供理解两个市场的联系，不代表实际政策或统计。',[R('本地供应',2,12,7,'份'),R('国内订单',0,8,5,'件'),R('外贸订单',0,8,3,'件'),C('材料范围',['只有展销信息','另有试点账'],1)],([s,d,e,k])=>{
    const home=Math.min(s,d),away=Math.min(e,s-home),rest=s-home-away;
    return [head('试点模型 · '+(k?'订单与供应':'展销一项'),ice)+
      tap(0,s===12?2:s+1,rect(7,43,105,112,paper,5)+mill(59,81,1.03)+words(59,139,'供应 '+s,95))+
      arrow(113,70,228,70,k?teal:sea,3)+arrow(113,125,228,125,k?plum:sea,3)+
      repeat(2,j=>{const x=292,y=68+j*54,v=j?e:d,key=j?away:home;
        return tap(j+1,(v+1)%9,rect(x-58,y-24,117,50,paper,6)+words(x,y-4,(j?'外贸':'国内')+'订单 '+v,105)+
          repeat(8,z=>rect(x-46+z*12,y+6,8,10,k&&z<key?j?plum:teal:z<v?tea:fog,2)))+
          tag(169,y-11,k?'交付 '+key:'待查',78,k?j?wash:mint:fog);
      })+tap(3,1-k,words(172,98,k?'供应账':'未附账',95,slate,13))+track(0,s-2,10),
      '设供应 '+s+'，国内、外贸订单各 '+d+'、'+e+'。'+(k?'国内可交付 '+home+'，外贸可交付 '+away+'，余 '+rest+' 份。只对这份试点账成立。':'仅凭一次展销信息还不能确认供应和实际交付。')];
  },'核对试点范围'];
  const salt=()=>['从 1920 年的抵制记录移到 1930 年的食盐进军。点开日用品、殖民地盐法规和更广诉求三层材料。撤掉其中一层，检查还可连起哪两件事。',[C('时期',['1920 年','1930 年'],1),C('日常生活',['隐去','附线索'],1),C('法规材料',['隐去','附线索']),C('诉求材料',['隐去','附线索'],1)],([k,a,b,c])=>{
    const items=k?['日常用盐','盐的管制','反殖民诉求']:['抵制记录','制度另查','不合作运动'],bits=[a,b,c];
    return [linen()+chron(k?'1930 · 食盐进军':'1920 · 抵制活动')+
      repeat(3,j=>{
        const x=61+119*j;
        return tap(j+1,1-bits[j],sheet(x-49,44,98,109,bits[j]?ivory:fog)+
          (bits[j]?(!j&&k?oval(x,105,37,9,patina,slate)+path('M'+(x-31)+' 103l31 -35 31 35Z',paper,sea)+repeat(7,i=>dot(x-18+i*6,101-i%3*5,2,sky)):
           j===1&&!k?words(x,92,'？',32,slate,24):place(x,83,pageIcon(0,0,j===2?'诉求':!j?'抵制':'盐规'),.77)):
            words(x,89,'未取出',83,slate))+
          words(x,138,bits[j]?items[j]:'待查',87))+
          (j<2?arrow(x+48,92,x+69,92,bits[j]&&bits[j+1]?forest:sea):'');
      })+anchors(0,k,['1920 年','1930 年']),
      (k?'食盐进军。':'较早的抵制活动。')+'保留'+(items.filter((_,j)=>bits[j]).join('、')||'零项')+'。'+
      (k?a&&b&&c?'生活必需品受到管制，这使挑战盐法规能联系更广的政治诉求。':'检查普通人何以关注、针对何种管制和表达何种诉求。':'不能把后一时期的盐法规材料直接挪来解释这一轮行动。')];
  },'核对时期和诉求'];
  const competition=()=>['抽取冷战期间美苏及相关集团的三层材料。给政治、军事和经济的记录分别标记，再单独加入一地的冲突报道。图中箭头为竞争关系，不代表实际战线。',[C('材料层',['政治','军事','经济'],1),R('已查阵营',1,2,2,'方'),C('局部材料',['没有附页','另附一地冲突']),C('观察尺度',['集团','局部'])],([i,n,k,t])=>{
    const term=['政治立场','军事联盟','经济竞争'][i];
    return [head(term+' · '+(t?'局部':'集团')+'视角',ice)+
      repeat(2,j=>{
        const x=69+222*j;
        return tap(1,j+1,fade(j<n?1:.24,
          rect(x-57,47,114,95,j?wash:mint,8)+
          (i===0?hall(x,91,.75):i===1?repeat(3,u=>line(x,87,x+(u-1)*29,61+(u%2)*49,slate,2)+station(x+(u-1)*29,61+(u%2)*49,true,j?plum:teal)):mill(x,85,.9))+
          words(x,132,j?'苏联一方':'美国一方',106)));
      })+(n===2?arrow(132,76,226,76,teal,2.4)+arrow(226,97,132,97,plum,2.4):words(181,87,'待对读',90))+
      tap(2,1-k,tag(180,147,k?'出现一份局部报道':'尚无局部报道',190,k?peach:paper))+
      anchors(0,i,['政治','军事','经济']),
      term+'，查了 '+n+' 方。'+(n===2?'两方材料可互证集团竞争。':'还缺另一方材料。')+(k?'有一份局部冲突报道。':'没有加入局部报道。')+
        (t?'说明此地冲突需要当地记录。':'不能把集团对立写成全程直接全面战争。')];
  },'检验证据尺度'];
  const afterCold=()=>['用一组假设的冷战后档案练习跨区域对读。甲地有区域冲突和后续回应，乙地另有合作记录。调整时间窗、资料范围和所查报道，核对同一时期可以并存的现象。',[R('观察期次',1,4,3,'期'),C('范围',['只查甲','只查乙','并读'],2),C('附件',['未附回应','国际回应记录'],1),C('时窗',['这一期','累计到本期'])],([n,k,h,t])=>{
    const inTime=j=>t?j<n:j===n-1;
    const entries=[[0,1,1,0],[0,0,h,h],[1,0,1,1]],names=['甲地冲突','国际回应','乙地合作'];
    const focus=entries.map((vs,j)=>vs.some((v,i)=>v&&inTime(i)&&(j===2?k!==0:k!==1)));
    return [linen()+chron('冷战后 · 模拟阅读',t?'累计到 '+n+' 期':'第 '+n+' 期')+
      repeat(3,j=>words(56,62+37*j,names[j],99)+
        repeat(4,i=>{const x=136+61*i,y=57+37*j,seen=j===2?k!==0:k!==1;
          return tap(0,i+1,rect(x-25,y-15,51,29,seen&&inTime(i)?tea:paper,4)+
            (entries[j][i]&&seen?dot(x,y,9,[rose,blue,teal][j]):line(x-6,y,x+6,y,sea,1.7)));
        }))+
      repeat(4,j=>words(136+61*j,161,'第'+(j+1)+'期',55,slate,13))+track(0,n-1,3,136,181,183),
      (t?'累计至':'查看')+'第 '+n+' 期，'+['甲地','乙地','甲乙并读'][k]+'，'+(h?'附国际回应。':'未附回应。')+'所选窗口中可见'+(names.filter((v,j)=>focus[j]).join('、')||'零项')+'。'+
        (focus[0]&&focus[2]?'冲突和合作可见于同一观察范围。':'横线只指所选材料未列，不能推断世界各地情况。')];
  },'检查地域和时间'];
  const crisis=()=>['比较教材并列的 1929 年和 2008 年两次危机。拖动两边的观察窗，把起点、扩展和后续政策分开。所示传播圈只是概念图，不表示波及国家数或强度。',[R('1929 年资料窗',1,3,2,'层'),R('2008 年资料窗',1,3,1,'层'),C('对齐方式',['分别调节','按左侧对齐'])],([a,b,k])=>{
    const v=k?a:b,labels=['起点','扩展','政策比较'];
    return [linen()+chron(k?'同栏对照':'各查一栏','右侧设定 '+labels[b-1])+repeat(2,j=>{
      const x=91+178*j,t=j?v:a,tone=j?plum:teal;
      return sheet(x-81,43,162,110)+tap(j,t===3?1:t+1,words(x,65,j?'2008 年':'1929 年',145)+
        (t<3?(t===2?repeat(5,z=>line(x,99,x+45*cos(z*72),99+25*sin(z*72),tone,2)+dot(x+45*cos(z*72),99+25*sin(z*72),4,tone)):'')+
        oval(x,99,27,15,tone)+words(x,104,'美国',47,paper):
          tag(x,99,'政策材料待查',137,peach))+
        words(x,143,labels[t-1],146));
    })+track(0,a-1,2,29,181,123)+track(1,b-1,2,208,181,123),
      '左查'+labels[a-1]+'，右设'+labels[b-1]+'，'+(k?'已按左侧对齐。':'单独调节。')+(a!==v?'两窗问题不同，先对齐。':a===3?'不能用共同起点代替两次政策资料。':a===2?'都扩大到更广范围，后果仍需分别核实。':'有相似起点，但相距 79 年。')];
  },'检查类比边界'];
  const han=()=>['翻阅西汉三个阶段。点选保留的记录类型，把对峙与和亲放回原来的时段。试着只读一类材料，检查会漏掉什么。横向只表示先后，非等距年表。',[R('查至阶段',1,3,2,'段'),C('材料',['只看和亲','只看军事','合看'],2),C('时间范围',['单段','此前各段也看'],1)],([n,k,h])=>{
    const events=['汉初和亲','汉武帝时反击','昭君出塞'],visible=j=>(j===n-1||h&&j<n)&&(k===2||Number(j===1)===k);
    return [head('西汉与匈奴 · '+(h?'截至':'只看')+'第 '+n+' 段',ivory)+repeat(3,j=>{
      const x=62+118*j,seen=visible(j);
      return tap(0,j+1,rect(x-53,45,106,106,seen?j===1?peach:mint:paper,5,n===j+1?pine:tea,1.4)+
        (seen?(j===1?tower(x,87,1.32):gate(x-25,91,.72)+gate(x+25,91,.72,patina)+
          line(x-18,108,x+17,108,teal,3)+dot(x,108,5,gold))+
          words(x,139,events[j],102):words(x,99,j<n?'筛掉':'待看',95,slate)));
    })+steps(3,n,0),
      '第 '+n+' 段，'+['只读和亲','只读军事','合读'][k]+'，'+(h?'回看此前。':'只看当段。')+'保留'+(events.filter((_,j)=>visible(j)).join('、')||'零项')+
      '。保留阶段再解释和亲与冲突，不能用一段涵盖全部。'];
  },'复查所选时段'];
  const tang=()=>['把唐与吐蕃之间的联姻、后续人员交往和会盟记录放在两端之间。变换证据范围和想研究的问题。连接表示往来类型，不能据此恢复具体行程。',[C('材料',['文成公主入藏','金城公主入藏','唐蕃会盟']),C('观察',['人物联系','政治往来']),C('前后对读',['仅本条','附前后资料'],1)],([k,i,h])=>{
    const details=['文成公主与松赞干布成婚','后来金城公主入藏','唐与吐蕃会盟'],early=k===0;
    return [head(early?'唐太宗时期':'后来记录',sky)+peak(162,124,1,patina)+peak(205,123,1.13,teal)+
      gate(48,98,.94)+gate(316,98,.94,patina)+words(48,141,'唐',83)+words(313,141,'吐蕃',90)+
      repeat(3,j=>tap(0,j,fade(j===k?1:h ? .52 : .1,
        line(78,51+j*30,284,51+j*30,j===2?plum:deepGold,j===k?4:2,j===2?'6 4':'')+
        tag(181,51+j*30,['文成公主','金城公主','会盟'][j],104,j===k?sand:paper))))+
      tap(1,1-i,tag(179,145,i?'查看会盟关系':'查看人员往来',192,ivory))+
      anchors(0,k,['文成入藏','后续入藏','会盟记录']),
      details[k]+'。'+(i?k===2?'可用于研究当时政治往来。':'要研究会盟还需查后期记录。':k!==2?'可查人员往来的时段和对象。':'单凭会盟不能代替较早联姻的记录。')+
        (h?'前后资料说明关系存在不同形式。':'这一条只能说明所列事件。')];
  },'核实往来形式'];
  register([
    ["history.market-motive","把列强争夺的原料来源与商品销路分栏","列强的经济竞争涉及原料产地、商品市场和投资场所，整理材料时可按目标分别标注。","统编历史（五四学制·2019年审定教材） · 世界历史第二册 · 第34页",'shipping','纺织'],
    ["history.dual-circulation-and-pilot-opening-evidence","用试验区和区域合作案例解释新发展格局","2020年提出加快构建以国内大循环为主体、国内国际双循环相互促进的新发展格局。自由贸易试验区和其他开放措施可作为理解国内市场与国际交往关系的案例。相关政策各有试行范围和日期。","统编版 · 八年级下册 · 第131页",'cycles','试点'],
    ["history.gandhi-salt-march-and-colonial-tax-symbolism","结合1930年食盐进军解释日常物品如何成为政治诉求的载体","1930年甘地领导食盐进军，针对英国殖民统治下的盐法规，并带动更广范围的公民不服从。食盐涉及许多人日常生活，因此可用来表达更广的反殖民诉求。两轮运动应按年代和具体目标区分。","统编版（2018年审定） · 九年级下册 · 第53页",'salt','食盐'],
    ["history.cold-war-bloc-evidence","用竞争关系解释冷战期间集团对立","冷战期间，美苏及其相关集团在政治、军事和经济等方面对立。局部战争存在，但不等于双方一直彼此直接全面作战。","统编版（2018年审定） · 九年级下册 · 第76页",'competition','竞争'],
    ["history.post-cold-war-regional-conflict-and-international-response-evidence","用区域事件与国际回应认识冷战后仍存在的安全问题","冷战结束后，许多国家仍推进合作，但区域冲突、外部干预等问题继续出现。可通过不同地区的资料比较当事方、冲突范围和国际回应，并避免以局部代表全世界。","统编版（2018年审定） · 九年级下册 · 第97页",'afterCold','区域'],
    ["history.historical-analogy","用共同点提出历史问题并保留时代差异","教材把2008年国际金融危机与1929年经济大危机并列讨论。相似的起点可以引出比较，结果仍要分别查证。","统编历史（五四学制·2019年审定教材） · 世界历史第二册 · 第107页",'crisis','类比'],
    ["history.han-xiongnu-changing-relations","用分期理解汉朝与匈奴的往来和冲突","西汉与匈奴之间既有战争，也有谈判、和亲和往来。汉初的和亲、汉武帝时期的反击与后来王昭君出塞分别处于不同阶段。不同时期的力量对比与政策选择需要结合史事说明。","统编版 · 七年级上册 · 第70页",'han','西汉'],
    ["history.tang-tubo-marriage-contact","用文成公主入藏理解唐蕃交往","唐太宗时期，文成公主入藏，与吐蕃赞普松赞干布成婚，推动唐与吐蕃的人员与文化交往。后来还有金城公主入藏和唐蕃会盟等史事。研究双方关系要核对交流对象、时间和史料背景。","统编版 · 七年级下册 · 第25页",'tang','唐蕃']
  ],{shipping,cycles,salt,competition,afterCold,crisis,han,tang});

  const opposed=()=>['把广州三元里和吴淞的抗英记录放进同一展板。点选两则材料，分别核对行动地点和身份。只留行为描述时，能否断言两处参与者身份相同？',[C('地点',['三元里','吴淞','并列'],2),C('身份栏',['暂隐','补上'],1),C('行动栏',['暂隐','补上'],1),C('问题',['当地百姓参与','不同群体共同抵抗'])],([i,h,k,t])=>{
    const name=['广州三元里','吴淞'],who=['乡民','江南提督陈化成'];
    return [linen()+chron(t?'不同群体参与？':'有乡民参与？')+
      repeat(2,j=>{
        const on=i===2||i===j,x=92+176*j;
        return tap(0,i===j?2:j,fade(on?1:.32,sheet(x-81,43,162,115,j?ivory:mint)+
          words(x,64,name[j],139)+
          (j?path('M'+(x-59)+' 107q18 -7 39 0t39 0t39 0','none',blue,3)+tower(x,98,.89):repeat(3,l=>house(x-39+l*39,106,l===1?1:.7)))+
          words(x,132,h?who[j]:'身份暂隐',149)+words(x,151,k?'抗英行动':'行动暂隐',142,k?forest:slate,13)));
      })+anchors(0,i,['三元里','吴淞','两地并列']),
      ['查三元里','查吴淞','比较两地'][i]+'。'+(h?'有身份。':'身份暂隐。')+(k?'有行动。':'行动暂隐。')+(t?
        h&&k&&i===2?'两份材料可对读不同群体的抵抗。':'还要两地各自的身份与行动。':
        h&&k&&i!==1?'乡民的身份与行动能说明当地百姓参与。':'要把当地百姓的身份和行动对起来。')];
  },'核对参与者'];
  const offices=()=>['仿照古代职官材料的阅读方法整理一份虚构议事档案。三所机构的名称用甲乙丙代替。移动批准印和主持席，再调换名册次序。哪种变化会改写职权判断？',[C('主持',['甲','乙','丙'],1),C('核准',['甲','乙','丙'],2),C('名册',['正排','倒排']),C('附页',['仅名录','附权限记录'],1)],([i,k,h,a])=>{
    return [linen()+chron('虚构议事簿',a?'查办事记录':'查名册')+repeat(3,j=>{
      const x=62+118*j,l=h?2-j:j;
      return tap(0,l,sheet(x-51,46,102,105)+hall(x,87,.84)+words(x,131,label(l)+'机构',93)+
        (a&&i===l?seal(x,85,'主持'):''));
    })+repeat(3,j=>{const x=62+118*j,l=h?2-j:j;
      return tap(1,l,tag(x,176,label(l)+(k===l?' · 核准':' · 未选'),103,k===l?sand:paper));
    }),
      '名录'+(h?'倒排。':'正排。')+'设主持为'+label(i)+'，核准为'+label(k)+'。'+(a?i===k?'同一机构承担两个事项，仍要分列。':'主持与核准分属两方，不能凭排位推断。':'附页未开，职权限于演练设定，名录只能确认机构名称。')];
  },'核对职权依据'];
  const plate=(x,y,s,c=teal)=>place(x,y,
    oval(0,3,47,36,c,deepGold,1.4)+oval(0,-2,44,31,ivory,tea,2)+oval(0,-3,34,22,'none',c,3)+
    repeat(10,j=>place(24*cos(j*36),-3+15*sin(j*36),oval(0,0,4,2,c),1,36*j))+dot(0,-3,6,c),s);
  const exhibit=()=>['用虚构的校史展练习标注一只有花纹的盘。点开实物、课堂复制品或后绘图。选择图注信息，再问观众能否凭它追到来源，哪种说法超过了这件材料所能证明的范围。',[C('展品',['旧盘','复制件','后绘图'],1),C('来源',['略去','附入藏卡'],1),C('时间',['略去','附形成记录']),C('提问',['可见纹样','旧盘材质','当天用途'])],([i,k,h,q])=>{
    const type=['旧盘','课堂复制','后绘图'][i],stamp=['原藏品','仿制品','示意图'][i];
    return [wood()+tag(180,20,'模拟展 · '+type,268,pine,ivory)+
      tap(0,(i+1)%3,(i===2?sheet(24,49,141,88)+plate(96,92,1.09,slate):plate(96,92,1.39,i?clay:teal))+
      beam(19,144,152))+
      sheet(185,44,159,109)+words(264,67,stamp,137)+
      tap(1,1-k,tag(264,96,k?'校史室 · 07 号':'来源未记',145,k?mint:fog))+
      tap(2,1-h,tag(264,130,h?['旧盘 · 1980','复制 · 2020','后绘 · 2024'][i]:'形成时间未记',145,h?mint:fog))+
      anchors(3,q,['纹样','材质','当天用途']),
      type+'，'+(k?'保留入藏索引。':'来源缺失。')+(h?'有本件形成时间。':'形成时间未记。')+
        ['可描述本件可见纹样，复制和绘图还需对照原物。',i?'复制品或图像不能替代原物的材质检测。':'旧盘能供查验，还需材质鉴定。','当天如何使用还需当日活动资料。'][q]];
  },'查展签是否可复核'];
  const charter=()=>['历史文本检索。选择《中华民国临时约法》里的一个问题，滑动索引划到相应主题。再切换到运行情况，检查仅有条文时还缺哪类材料。主题均为概括，画面不复刻原文。',[R('索引位置',1,3,1,'栏'),C('查找',['主权归属','权利安排','机关职责'],1),C('视角',['制度设计','实际运行'])],([n,i,h])=>{
    const topics=['主权归属','权利安排','机关职责'],clues=['国民全体','人民权利','机关职权'],extra=['实际参与材料','权利实现的个案','办事和履职记录'];
    return [linen()+chron('临时约法 · '+(h?'实际运行':'制度设计'))+
      scroll(13,48,199,101)+repeat(3,j=>tap(0,j+1,rect(22,54+30*j,181,26,n===j+1?tea:ivory,3)+
        words(106,72+30*j,clues[j],150)+dot(184,67+30*j,5,i===j?teal:fog)))+
      tap(2,1-h,sheet(224,47,123,105)+words(286,70,'所查问题',110,slate)+words(286,99,topics[i],114)+
        tag(286,130,h?'还需实录':i===n-1?'条文对应':'换一栏',109,h||i!==n-1?peach:mint))+
      steps(3,n,0),
      '所查是'+topics[i]+'，索引划到'+clues[n-1]+'。'+(h?'要查'+extra[i]+'，条文不能独自证明运行。':i===n-1?'记录能用于分析这一设计。':'先对照主题，当前栏不能直接回答。')];
  },'核对文本能证明什么'];
  const speechImage=()=>['把林肯当时的演说、后来修建的纪念堂和建筑照片分开归档。拖动裁景框，从照片里取出建筑细节。切换问题，判断哪份材料包含所需的信息。建筑是示意，不是原照片。',[C('阅览',['演说文字','纪念建筑','建筑照片'],2),R('细看区域',1,3,2,'处'),C('所查',['公开表述','后世纪念','拍摄日期']),C('照片题注',['没附日期','有日期栏'],1)],([k,n,q,h])=>{
    const m=22+59*(n-1),now=['当时演说','后来建筑','建筑照片'][k],detail=k?hall(104,103,1.57):ruled(27,58,151,84,8,sea);
    return [linen()+chron(now,'查'+['公开表述','后世纪念','拍摄日期'][q]+' · '+n+' 区')+
      tap(0,k?0:2,sheet(12,43,186,112)+
        detail+
        (k===2?rect(19,50,172,96,'none',0,slate,3):''))+
      drag(1,rect(m,71,42,24,'#fec95822',2,rose,2.4),59)+
      line(m+37,78,221,77,rose,1.4,'3 4')+
      sheet(218,46,125,108)+
      '<svg x="228" y="52" width="105" height="60" style="width:105px;height:60px;overflow:hidden;border-radius:0" viewBox="'+m+' 71 42 24" overflow="hidden">'+detail+'</svg>'+
      tap(3,1-h,tag(280,132,h?'照片 · 有日期':'照片 · 缺日期',116,h?mint:fog))+
      steps(3,n,1),
      now+'，查看第 '+n+' 处。'+(h?'另设有日期的照片题注。':'暂缺照片日期。')+
        (q===0?k?'建筑不能代替当时演说。':'文字可研究当时公开表述。':q===1?k?'纪念堂可用于了解后来的纪念。':'要研究后世纪念还需后出材料。':k===2&&h?'照片题注可定位拍摄时间，不能直接填作建筑落成时间。':'先核对照片及有日期的题注。')];
  },'检验归档依据'];
  const revision=()=>['模拟一份议事簿。甲日决定整理旧书架，乙日再议改为添置借书柜，丙日收集验收凭据。移动日期，换项目、换单据，查看能否据此认定第二次决定已落实。',[C('凭据日期',['甲日','丙日'],1),C('项目',['同一图书角','另一阅览室']),C('内容',['整理书架','添借书柜']),C('文种',['议决页','验收单'],1)],([d,p,b,j])=>{
    const failures=[!d?'日期早于再议':'',p?'地点不同':'',!b?'内容不合':'',!j?'只有决定':''].filter(Boolean);
    return [linen()+chron('虚构议事簿',failures.length?'待核 '+failures.length+' 项':'四项相合')+
      repeat(3,i=>{
        const x=62+i*118;
        return tap(0,i===0?0:1,sheet(x-53,43,106,103,i===d*2?tea:paper)+
          words(x,66,['甲日初议','乙日再议','丙日查验'][i],97)+
          (i===0?books(x,112,5,1):i===1?rect(x-26,80,52,37,clay,3)+rect(x-23,83,23,31,sand,1)+dot(x+6,101,3,ivory):seal(x,97,j?'验收':'议决'))+
          words(x,138,['整理书架','添借书柜','核对单据'][i],93));
      })+
      tap(1,1-p,tag(95,174,p?'另一阅览室':'同一图书角',165,p?peach:mint))+
      tap(2,1-b,tag(267,174,b?'添借书柜':'整理书架',159,b?mint:peach)),
      (d?'丙日':'甲日')+(p?'另一阅览室':'同一图书角')+(b?'添借书柜':'整理书架')+(j?'验收单。':'议决页。')+
        (failures.length?failures.join('、')+'，暂不能证明落实。':'与再议决定吻合，可作落实证据。')];
  },'核对决定与验收'];
  register([
    ["history.china-modern-ledger-local-resistance","从不同身份的抵抗者理解民众参与","三元里乡民和在吴淞抵抗的陈化成提供不同群体参与的记录。","统编版 · 八年级上册 · 第7页",'opposed','抵抗'],
    ["history.compare-roman-republic-named-offices-with-recorded-authorities","职官名录和实际权限","档案给出了两个操作和两个负责方。要判断权限，需保留这一分工。","统编版 · 九年级上册 · 第31页",'offices','职官'],
    ["history.historical-exhibition-claims-and-source-boundaries","把历史调查转为观众能复核的小型展览","学习成果可用展板、讲解或电子图册呈现。观众需要看清哪条材料支撑哪项结论，物件标签应注明资料形成时间、来源及其用途。后出作品、重制件和同题材的原始材料可同时展示，并标明类别。","统编版 · 八年级上册 · 第134页",'exhibit','展签'],
    ["history.provisional-constitution-rights-and-institutions","用条文解释《中华民国临时约法》的共和设计","中华民国南京临时政府时期颁布《中华民国临时约法》。文件规定主权属于国民全体，并对人民权利及国家机关职权等作出安排。评价制度意义还要追问实际运行及其受到的限制。","统编版 · 八年级上册 · 第55页",'charter','约法'],
    ["history.separate-a-contemporary-political-speech-from-a-later-memorial","将当时演说与后世纪念建筑分开作证","第13页给一段林肯当时演说并配林肯纪念堂照片，分别可供了解当事人表述和后来纪念。","统编历史（五四学制·2019年审定教材） · 世界历史第二册 · 第13页",'speechImage','演说'],
    ["history.separate-voting-record-from-enactment-in-a-reopened-assembly","议决、再议与实际执行","项目、日期和内容相互匹配，完成记录才能成为新决定已经实施的证据。","统编版 · 九年级上册 · 第24页",'revision','议决']
  ],{opposed,offices,exhibit,charter,speechImage,revision});

  const ciIndex=()=>['给两张练习题签编目录。只用词牌名称和虚构题目，不展示词文或曲谱。改变后半题名、遮住署名，再按词牌或题目检索。',[C('乙签词牌',['念奴娇','满江红']),C('乙签题目',['江畔晚望','雨后寻花'],1),C('署名资料',['略去','附作者代号']),C('索引依据',['词牌','题目'])],([a,b,h,k])=>{
    const met=a?'满江红':'念奴娇',title=b?'雨后寻花':'江畔晚望',same=k?!b:!a;
    return [linen()+chron('宋词题签 · 模拟检索',k?'按题目':'按词牌')+
      repeat(2,j=>{
        const y=49+57*j;
        return scroll(16,y,328,42)+words(37,y+26,label(j),22)+
          tap(0,1-a,tag(108,y+21,j?met:'念奴娇',99,!k?mint:ivory))+
          dot(165,y+21,2.7,bronze)+tap(1,1-b,tag(224,y+21,j?title:'江畔晚望',109,k?mint:ivory))+
          tap(2,1-h,tag(310,y+21,h?'作'+label(j):'待查',54,tea));
      })+tap(3,1-k,tag(180,178,same?'同一索引组 · 2 条':'按本栏分成两组',229,same?mint:paper)),
      '乙签“'+met+'·'+title+'”。按'+(k?'题目':'词牌')+(same?'可同组。':'应分组。')+(h?'两位作者的代号来自另附的署名。':'目前不能从题签推定作者。')];
  },'核对目录字段'];
  const springMeeting=()=>['沿会盟记录依次打开邀约、会址和盟约线索。分别点选谁召集、在哪里、谁领衔。再抽去邀约，检查仅靠会议地点能否补回召集人。图上方向表示记录关系。',[R('展开记录',1,3,2,'条'),C('查找',['召集者','会址','盟约领衔方'],1),C('邀约记录',['抽去','保留'],1)],([n,k,h])=>{
    const role=['召集','会址','领衔'],names=['宋国大夫向戌','宋国都城','晋、楚'],vis=j=>j<n&&(j!==0||h);
    return [linen()+chron('会盟记录 · 查'+role[k])+
      repeat(3,j=>{
        const x=61+119*j,open=vis(j);
        return tap(1,j,sheet(x-50,47,100,105,k===j?tea:paper)+words(x,67,role[j],83,slate)+
          (open?(j===0?place(x,96,pageIcon(0,0,'邀约'),.61):j===1?gate(x,101,.77):seal(x-20,98,'晋')+seal(x+22,98,'楚')):words(x,103,'缺',28,rose))+
          words(x,142,open?names[j]:'未收录',95))+
          (j<2?arrow(x+48,102,x+71,102,open&&vis(j+1)?teal:sea):'');
      })+steps(3,n,0),
      '已查到第 '+n+' 条。邀约'+(h?'保留。':'抽去。')+'核对'+role[k]+'，'+(vis(k)?'该栏记为'+names[k]+'。':'当前未见对应材料，不能由其他角色补写。')];
  },'查三种角色'];
  const programme=()=>['读《民报》发刊词的主张索引。点选一个社会问题，转动对应的概括栏，再问自己要说明“提出了什么”还是“是否已经实行”。三栏只是主题提示。',[C('问题',['民族危机','政权制度','社会经济'],1),R('概括栏',1,3,1,'项'),C('追问',['提出主张','现实运行'])],([i,n,k])=>{
    const terms=['民族','民权','民生'],issues=['民族危机','政权制度','社会经济'],j=n-1;
    return [linen()+scroll(11,21,132,166)+words(77,47,'《民报》',114,ink,19)+
      repeat(3,z=>tap(0,z,tag(77,77+40*z,issues[z],116,z===i?tea:ivory)))+
      arrow(136,77+40*i,185,83,i===j?teal:clay,2.6)+
      dot(256,84,67,tea,bronze,2)+dot(256,84,29,paper,brass,1.6)+
      repeat(3,z=>{const a=180+120*(z-j);return tap(1,z+1,tag(256+50*cos(a),84+50*sin(a),terms[z],52,z===j?pine:paper,z===j?ivory:ink))})+
      words(256,89,k?'运行':'主张',51)+track(1,j,2,183,180,143),
      '把'+issues[i]+'与“'+terms[j]+'”对照。'+(i===j?'概括与问题对应。':'再核对该主张指向的问题。')+(k?'运行情况还需实际办事或账册资料。':'发刊词可说明对主张的概括。')];
  },'核对主张与依据'];
  const alliance=()=>['复原中国同盟会的材料关系。选择组织者、结社记录、共同纲领和机关刊物。撤下一处材料后，被遮住的是哪种联系？节点表示资料关系，不统计人数。',[C('推动者',['略去','附记录'],1),C('联合材料',['略去','附记录'],1),C('共同纲领',['略去','附记录'],1),C('机关刊物',['略去','附记录'])],([a,b,c,d])=>{
    const labels=['孙中山、黄兴等','多个革命团体','共同纲领','《民报》'],active=[a,b,c,d],xs=[86,86,275,275],ys=[40,154,40,154];
    return [linen()+repeat(4,j=>{
      const x=xs[j],y=ys[j];
      return tap(j,1-active[j],line(x,y,180,98,active[j]?teal:sea,2,active[j]?'':'4 4')+
        sheet(x-72,y-28,144,56,active[j]?ivory:fog)+words(x,y-6,['推动','联合','提出','主办'][j],132,slate,12)+
        words(x,y+17,active[j]?labels[j]:'缺此记录',130));
    })+tag(180,90,'中国同盟会',157,pine,paper)+tag(180,122,'1905 年 · 东京',134,ivory),
      '有'+sum(active)+' 类联系。'+(a?'有组织者。':'组织者待查。')+(b?'可查多个团体的联合。':'还需查结社。')+(c?'有共同纲领。':'纲领待查。')+(d?'刊物提供传播线索。':'刊物未列。')+'不宜由统一主张推断每位成员的行动相同。'];
  },'查材料关系'];
  const farmBook=()=>['为《农政全书》做读书摘记。这是按主题编的示意页，不是原文。展开水利、耕作或作物目录，区分引述的旧经验、明代讨论和推广建议。翻到地方记录再判断能否证明确已采用。',[C('专题',['水利','耕作','作物'],2),R('摘记栏',1,3,2,'栏'),C('地方记录',['未附','另附同地实作记录']),C('目的',['研究怎样汇集','核实是否采用'])],([i,n,h,k])=>{
    const kinds=['旧经验','明代讨论','推广建议'],subject=['水利','耕作','作物'][i];
    return [linen()+chron('《农政全书》 · '+subject,k?'查实施':'查编纂')+
      tap(0,(i+1)%3,sheet(15,45,143,113,ivory)+
        (i===0?rect(25,85,119,47,water,2)+repeat(3,j=>line(44+j*34,66,44+j*34,132,earth,5))+beam(33,70,88):
          i===1?repeat(5,j=>path('M'+(29+j*25)+' 129L'+(67+j*11)+' 59','none',j%2?bronze:tea,8)):
          repeat(3,j=>place(45+j*42,132,sprig(0,0,j+1),.82)))+
        words(86,150,'示意索引',122))+
      repeat(3,j=>tap(1,j+1,tag(256,60+32*j,kinds[j],164,n===j+1?tea:paper)))+
      tap(2,1-h,words(256,154,h?'另附地方记录':'本地记录待查',149,h?forest:slate,14))+
      steps(3,n,1),
      subject+'材料归于'+kinds[n-1]+'。'+(h?'模拟档案另附同地实作记录。':'没有附地方记录。')+(k?h?'还需核对同一时期、同一事项。':'仅看编书内容不能确定推广结果。':'可用来追查各类经验怎样进入书中。')];
  },'核对编书和实作证据'];
  register([
    ["history.song-ci-read-tune-label-separately-from-the-poem-title","从词牌和题目两个字段识读宋词标题","原页在宋词段说明词牌用于命名词所依循的曲调，并列出若干例子。相同词牌可和不同作品题目组合，作者与时代要查独立署名。教材把词的可歌唱性与宋代城市生活相联系。词牌可以提示曲调，不能单凭它断定一首词描写了哪种社会活动。","统编版 · 七年级下册 · 第80页",'ciIndex','题签'],
    ["history.spring-conference-roles","把会盟的召集人、会址和领衔方分栏","知识拓展交代向戌召集代表、在宋国都城开会以及晋楚在盟约中的地位。","统编版 · 七年级上册 · 第32页",'springMeeting','分栏'],
    ["history.three-peoples-principles-and-political-program","把民族、民权、民生与同盟会的历史主张对应起来","孙中山在《民报》发刊词中，将中国同盟会纲领概括为民族、民权、民生三方面。理解这些主张需要联系当时的民族危机、政权制度和社会经济问题。纲领所提出的目标与制度实际建立、运行不同。","统编版 · 八年级上册 · 第48页",'programme','背景'],
    ["history.tongmenghui-foundation-and-new-organization","用宗旨和团体关系理解中国同盟会成立","1905年，在孙中山、黄兴等推动下，中国同盟会在东京成立，联合多个革命团体并提出共同纲领，办有机关刊物《民报》。理解其组织作用，要看联络范围、参与团体和统一主张。","统编版 · 八年级上册 · 第48页",'alliance','同盟'],
    ["history.xu-guangqi-agricultural-compilation","用《农政全书》解释明代农业经验怎样汇集","徐光启的《农政全书》系统汇集传统农学知识，也记录和讨论明代水利、耕作、作物等问题。阅读具体篇章时应区分引用的旧经验、作者所处时代的材料和建议。","统编版 · 七年级下册 · 第121页",'farmBook','农书']
  ],{ciIndex,springMeeting,programme,alliance,farmBook});

  // Independent simulations for the 2017 integrated practice objectives.
  // Times, participant symbols, measurements and capacities are illustrative.
  const practice=(t,sub='')=>board(ice)+tag(180,20,t+(sub?' · '+sub:''),320,deep,paper);
  const watch=(x,y,m,s=1)=>place(x,y,
    dot(0,0,31,paper,sea,1.7)+repeat(12,j=>dot(26*cos(30*j),26*sin(30*j),1.45,slate))+
    line(0,0,21*sin(m*6),-21*cos(m*6),rose,2.3)+line(0,0,16*sin(m/2),-16*cos(m/2),ocean,3.4)+dot(0,0,3,ink),s);
  const kids=(n,x,y,w,tone=teal)=>repeat(n,j=>young(x+w*(j+.5)/n,y,Math.min(.7,w/n/42),tone));
  const queue=()=>['模拟两次课间排队。每分钟先有新同学到达，再办完一批，图中只数这一分钟末还在等的人。让两次观察从铃后相同的分钟开始，再换一个时间，看结论是否改变。',[R('甲次铃后',1,5,2,'分'),R('乙次铃后',1,5,3,'分'),R('每分钟可办',1,3,2,'人'),C('看法',['只读这次','回看五分钟'])],([a,b,r,h])=>{
    const arrivals=[[4,5,1,0,1],[2,3,3,2,0]];
    const data=arrivals.map(row=>row.reduce((s,n)=>s.concat(Math.max(0,(s[s.length-1]||0)+n-r)),[]));
    const values=[data[0][a-1],data[1][b-1]],d=values[0]-values[1];
    return [practice('课间排队','每分钟可办 '+r+' 人')+
      repeat(2,j=>{
        const y=42+j*65,n=values[j],m=j?b:a;
        return rect(9,y,342,60,paper,7)+tap(j,m%5+1,tag(55,y+18,label(j)+' · '+m+' 分',84,j?wash:mint)+
          words(56,y+50,n+' 人在等',81))+
          (h?repeat(5,v=>tap(j,v+1,rect(113+46*v,y+3,40,54,v===m-1?tea:snow,5)+
            rect(121+46*v,y+36-data[j][v]*4,24,data[j][v]*4,j?plum:teal,2)+words(133+46*v,y+52,v+1,38,slate,13))):
          tap(3,1-h,rect(109,y+4,230,50,ice,6)+(n?kids(n,117,y+42,205,j?plum:teal):words(215,y+35,'无人等候',157))));
      })+track(0,a-1,4,32,184,120)+track(1,b-1,4,208,184,120),
      '每分钟办 '+r+' 人。甲第 '+a+' 分末 '+values[0]+' 人，乙第 '+b+' 分末 '+values[1]+' 人。'+(a!==b?'观察时刻没对齐，先调到同一分钟。':d?(d>0?'甲':'乙')+'这次多等 '+abs(d)+' 人。':'这次人数相同。')+
        (h?'横向读每次的第 1 至 5 分钟。':'一次记录只说明这一时刻。')];
  },'检查比较条件'];
  const publicService=()=>['体验一份服务点记录。中午十二点暂停受理，队伍中还有几件已登记的急事。经同意延长服务，每件按三分钟顺次办理。区分现场所见、办结单和参访感受。',[R('待办急事',1,5,4,'件'),R('延长服务',0,15,8,'分'),C('依据',['现场时钟','办结记录','个人感受'],1),C('交接',['未写','附待办清单'])],([n,m,k,h])=>{
    const end=Math.min(n,Math.floor(m/3)),extra=m%3&&end<n;
    return [practice(['时钟记录','办结记录','参访感受'][k],'十二点过 '+m+' 分')+
      tap(2,(k+1)%3,rect(13,43,118,110,paper,7)+watch(72,84,m,1.09)+
        words(72,141,['仍在服务','凭单复核','我很感动'][k],103))+
      repeat(5,j=>tap(0,j+1,fade(j<n?1:.23,rect(145,42+j*24,199,22,j<end?mint:paper,4)+
        words(184,58+j*24,'第'+(j+1)+'件',66)+
        bar(224,48+j*24,57,m-3*j,3,teal,fog,11)+
        words(316,58+j*24,j<end?'办结':j===end&&extra?'在办':'未办',52,slate,13))))+
      tag(76,182,h?'已附交接':'未附交接',119,h?mint:peach)+track(1,m,15,159,181,174),
      '延长 '+m+' 分钟，'+n+' 件中办结 '+end+' 件，未办结 '+(n-end)+' 件。'+(h?'另附交接记录。':'未附交接。')+['时钟能说明时点，件数还要查记录。','办结单能说明具体帮助，可以据此讨论服务价值。','感受要与实际办理记录分栏。'][k]];
  },'核对所见与感受'];
  const penBox=()=>['改一只三格文具盒。内宽 21 厘米，两道隔板各占 1 厘米。保留左、中两格各至少 3 厘米给小件，试着将右格画笔水平放平。拉动隔板检查盒盖能否合上，不考虑斜放和厚度余量。',[R('左格宽',3,8,5,'厘米'),R('中格宽',3,8,4,'厘米'),R('画笔长',7,13,12,'厘米'),C('试装',['打开盒盖','试着合盖'],1)],([a,b,n,h])=>{
    const free=19-a-b,x=17+13*(a+b+2),d=free-n,ok=d>=0;
    const y=h&&ok?111:h?86:65;
    return [practice('三格盒 · 右格 '+free+' 厘米',h?ok?'可合盖':'隔板挡住':'打开观察')+
      rect(13,87,281,63,tea,5,deepGold,2)+rect(17,91,273,55,ivory,2)+
      rect(x,91,free*13,55,ok?mint:peach,1)+
      repeat(2,j=>{const u=j?x-13:17+a*13;return drag(j,rect(u,89,13,60,bronze,1)+
        line(u+4,102,u+4,121,ivory,1.2)+line(u+9,102,u+9,121,ivory,1.2),13)})+
      repeat(3,j=>words([17+6.5*a,30+a*13+b*6.5,x+6.5*free][j],141,[a,b,free][j],32))+
      tap(3,1-h,rect(14,y-7,280,9,h&&ok?teal:patina,2,ink)+
        (ok&&h?'':line(17,87,17,y+3,slate,2)))+
      drag(2,place(290,109,rect(-13*n,-6,13*n-13,12,gold,1,deepGold)+path('M-13 -6L0 0L-13 6Z',earth)+
        line(-13*n,0,-13,0,ivory,1.4)),-13)+
      (!ok?line(x-6,95,x-6,126,rose,4):'')+
      tag(326,114,n+'cm',57,paper)+words(178,183,ok?'笔端到隔板还余 '+d+' 厘米':'要再腾 '+(-d)+' 厘米',300,ok?forest:rose),
      '左 '+a+'、中 '+b+' 厘米，另扣隔板 2 厘米，右格余 '+free+' 厘米。笔长 '+n+' 厘米。'+(h?'正在试盖。':'保持打开。')+
      (ok?'水平放下后盖板可合。':'水平放不下。只调整一格再试。')];
  },'核对各部件'];
  const seats=()=>['我猜座位多的阅览点空位也多。两地同时观察，甲有 8 个座位、乙有 12 个。逐个记录已使用数，切换表单字段，检查资料能否支持猜想。',[R('甲已使用',0,8,4,'席'),R('乙已使用',0,12,10,'席'),C('记录表',['只记座位总数','补记使用数'],1),C('检查时刻',['同一时刻','相差两小时'])],([a,b,k,h])=>{
    const d=(12-b)-(8-a);
    return [practice('空位观察',h?'乙地晚两小时':'同时记录')+
      repeat(2,j=>{
        const x=91+j*178,n=j?12:8,used=j?b:a;
        return sheet(x-80,44,160,113)+words(x,65,label(j)+' · '+n+' 席',130)+
          repeat(n,t=>{
            const u=x-47+(t%4)*31,y=80+Math.floor(t/4)*19;
            return tap(j,t+1,rect(u-10,y-7,20,14,k?t<used?teal:sky:tea,3,sea)+line(u-8,y+3,u+8,y+3,slate,1));
          })+words(x,147,k?'空 '+(n-used)+' 席':'未记占用',130);
      })+track(0,a,8,30,182,122)+track(1,b,12,208,182,122),
      '设甲已使用 '+a+'、乙 '+b+' 席。'+(h?'观察时刻不同。':'观察时刻相同。')+(k?'字段齐全。'+(h?'先统一时刻。':d>0?'这一刻乙空位多 '+d+' 席，与猜想相符。':d<0?'乙反而少 '+(-d)+' 个空位。':'这次空位一样多。'):'只知总数，不能推知空位。')];
  },'检验猜想'];
  const missing=()=>['模拟观察同一片水面。移动遮挡板，再选择是否到场。看清全区且完成观察，才能写下这一刻的浮叶总数。部分遮挡时可另记看得见几片。',[R('遮挡列数',0,5,2,'列'),R('画面设定',0,5,3,'片'),C('观察',['未到场','已到场'],1),C('记录字段',['只填数量','附时间、单位与组别'],1)],([n,leaves,h,k])=>{
    const points=[3,1,4,0,2],visible=h?points.slice(0,leaves).filter(j=>j<5-n).length:0,full=h&&!n;
    const x=30+(5-n)*60;
    return [practice('模拟观察 · '+(h?n===5?'全部遮挡':n?'部分遮挡':'现场可见':'未到场'),full?'可记总数':'总数待查')+
      rect(30,43,300,96,water,2)+frame(30,43,300,96,5,1,sea)+
      repeat(5,j=>line(32,59+16*j,326,59+16*j,'#e4f9ff88',2,'14 10'))+
      (h?repeat(leaves,j=>place(60+points[j]*60,88+(j%2?16:-8),leafBlade(0,19,.7,j*23-33,leaf),1)):
       rect(30,43,300,96,fog,2)+words(180,86,'没有现场记录',190))+
      (h&&n?drag(0,rect(x,43,60*n,96,slate,1)+repeat(n,j=>line(x+11+j*60,51,x+46+j*60,132,sea,2)),-60):'')+
      tap(3,1-k,words(180,160,(k?'甲组 · 午间 · ':'')+(full?visible+(k?' 片':''):'缺测'),285))+
      line(30,182,330,182,sea,5)+grip(x,182,0,-60),
      '图中设有 '+leaves+' 片，遮挡 '+n+' 列。'+(h?full?'看清全区，总数 '+visible+' 片。':n===5?'看不到水面，不能把缺测写成零。':'可见 '+visible+' 片，全部数量未核实。':'未到场，不计作零。')+(k?'已标甲组、午间和单位。':'还需补时间、组别与单位。')];
  },'核对零与缺测'];
  const plants=()=>['两盆植物的模拟观察卡，均从 2 片叶开始。点一盆切换光照记录，核对两盆的浇水记录，再拖到同一天看叶片。条件来自已有记录，不根据光照直接生成结果。',[R('观察日序',1,5,4,'日'),C('光照记录',['两盆相同','窗边较亮'],1),C('浇水记录',['两盆相同','两盆不同','缺失'],1),C('解释',['报告差别','提出光照假设'])],([n,a,b,h])=>{
    const grow=[[0,0,1,2,3],[0,0,0,1,1]].map(d=>d[n-1]),delta=grow[0]-grow[1];
    return [practice('第 '+n+' 日',h?'光照假设':'读新增叶数')+repeat(2,j=>{
      const x=90+j*180;
      return tap(1,1-a,sheet(x-81,43,162,115)+dot(x-58,67,a&&j?8:14,a&&j?tea:gold)+
        (b===2?words(x+55,72,'？',32):repeat(b===1&&j?2:1,z=>drop(x+49+15*z,66,.68)))+
        line(x,122,x,70,forest,2.7)+repeat(2+grow[j],v=>leafBlade(x,120-v*10,.61,v%2?55:-55,v<2?teal:leaf))+
        rect(x-22,119,44,10,clay,3)+words(x,150,(j?'门边':'窗边')+' · 新增 '+grow[j]+' 片',146));
    })+steps(5,n,0),
      '第 '+n+' 日，窗边新增 '+grow[0]+'、门边 '+grow[1]+' 片。'+(a?'窗边较亮。':'光照相同。')+['浇水相同。','浇水不同。','浇水记录缺失。'][b]+
        (h?!a?'光照没有差别，需另设计对照。':b?'先统一并记录浇水条件。':'可以进一步检验光照假设，单次差别不足以确定原因。':'本次相差 '+delta+' 片。')];
  },'分开事实与推测'];
  const entrants=()=>['模拟图书角进门记录，不含个人信息。每个图案代表一位访客。同一图案重复出现时，人数和人次怎样变化？调整图表单位，补上数据出处，再回应听众追问。',[R('读取记录',1,8,6,'条'),C('口径',['人次','不同人数']),C('重复记录',['保留图案','看不到标记']),C('图注',['略去','附时段与来源'],1)],([n,i,h,k])=>{
    const events=[0,1,2,0,3,4,1,4].slice(0,n),unique=new Set(events).size,can=!i||!h,v=i?unique:n;
    return [practice(k?'周二午间 · 图书角记录':'图注未附',i?'人数':'人次')+
      repeat(8,j=>tap(0,j+1,rect(14+42*j,44,37,42,j<n?paper:fog,4)+
        (j<n?h?words(32+42*j,71,'?',22):bead(32+42*j,65,14,[plum,teal,clay,blue,slate][events[j]])+words(32+42*j,70,label(events[j]),28,paper):'')))+
      frame(37,100,296,34,8,1,sea)+
      (can?tap(1,1-i,rect(37,104,37*v,26,teal,1)):words(184,123,'缺标记，不能去重',240))+
      tap(2,1-h,words(180,157,can?v+(i?' 人':' 人次')+(h?' · 无标记':' · 有标记'):'先查重复进入的记录',260))+steps(8,n,0),
      '已查 '+n+' 条，'+(h?'缺少重复标记。':'图案可用于去重。')+(k?'图注有时间和来源。':'图注不全。')+
        (i?can?'按图案去重，'+unique+' 人。':'现在不能确定有多少人。':'记录 '+n+' 人次，同一位再次进门也计一次。')];
  },'答复图表追问'];
  register([
    ["practice.primary-inquiry","把校园观察变成能记录的小问题","用自己能数、能比、能记录的条件写问题。先按同一办法试记两次，再用看到的结果说出一个有限的解释。","中小学综合实践活动课程指导纲要（2017年） · 小学阶段 · 二（二）1 小学阶段具体目标 · 问题解决",'queue','课间'],
    ["practice.junior-values","用活动细节说明社会角色或公共服务的价值","把亲历所见、场馆材料和个人感受分开写。交换解释时说明事实出处和自己的推断，留下一项进一步了解的方向。","中小学综合实践活动课程指导纲要（2017年） · 七至九年级 · 二（二）2 初中阶段具体目标 · 价值体认",'publicService','延时'],
    ["practice.junior-creation","用试用记录改进包含多个部件的作品","用指标描述功能，画清部件或交互的关系。发现故障后先判断是哪一步受到限制，再改变能验证的一项。","中小学综合实践活动课程指导纲要（2017年） · 七至九年级 · 二（二）2 初中阶段具体目标 · 创意物化",'penBox','试装'],
    ["practice.inquiry-method","从可检验猜想选择方法和记录字段","先预测两种情形会怎样，再选数、量、访谈或查资料。用同一个记录单位试记，查看是否遗漏条件。","中小学综合实践活动课程指导纲要（2017年） · 三至六年级 · 三（二）1 考察探究 · 提出假设、选择方法、研制工具",'seats','空位'],
    ["practice.inquiry-evidence","按现场条件记录证据并标出缺测","写时间、对象、单位和记录者标记。漏记时说明原因，零必须来自一次确实完成的观察。","中小学综合实践活动课程指导纲要（2017年） · 三至六年级 · 三（二）1 考察探究 · 获取证据",'missing','浮叶'],
    ["practice.inquiry-explanation","用可回查的观察解释现象并标出推测","从数据中找到支持说法的一处差别，指出没有控制的条件。若证据不足，写出下一项可检验的猜想。","中小学综合实践活动课程指导纲要（2017年） · 三至六年级 · 三（二）1 考察探究 · 提出解释或观念",'plants','叶片'],
    ["practice.inquiry-communication","用图表、出处和现场追问展示研究结果","用一张合适的表或图呈现主要发现，标注单位与样本范围。遇到新问题说明已有证据或待查事项。","中小学综合实践活动课程指导纲要（2017年） · 七至九年级 · 三（二）1 考察探究 · 交流和评价探究成果",'entrants','进门']
  ],{queue,publicService,penBox,seats,missing,plants,entrants});

  const listenFirst=()=>['模拟给新同学帮忙。他可以只想知道位置，也可能希望有人带路。点开原话，复述给他确认，再选择自己能做的范围。地图为本次活动示意。',[C('对方说',['只告诉我借书处','请带我找活动室']),C('我的复述',['想知道借书处','想有人带路']),C('准备做',['口头指路','陪到活动室','替他报名']),C('取得确认',['尚未确认','请对方核对'],1)],([n,a,b,h])=>{
    const valid=n===a&&h,plan=valid&&n===b;
    return [practice(n?'请带我找活动室':'只告诉我借书处',h?'核对中':'还没问')+
      rect(20,46,320,104,grass,8)+line(48,108,180,108,paper,13)+line(180,108,264,71,paper,12)+line(180,108,264,131,paper,12)+
      tap(2,0,books(262,76,4,.91)+words(306,70,'借书处',60))+
      tap(2,1,house(258,141,.98)+words(304,132,'活动室',69))+
      (b<2?arrow(86,108,179,108,teal,3)+arrow(179,108,231,b?131:77,teal,3):tag(172,116,'替他报名？',135,peach))+
      tap(1,1-a,tag(127,64,a?'希望有人带路':'只想知道地点',174,a===n?mint:peach))+
      young(49,131,.85,plum)+(b===1?young(81,131,.85,teal):'')+
      anchors(2,b,['指路','带路','代报名']),
      '同伴'+(n?'要人陪到活动室。':'只要借书处位置。')+'我复述为'+(a?'希望带路。':'询问位置。')+'拟'+['指路。','带路。','代报名。'][b]+(!h?'先征求确认。':!valid?'复述还没对上。':plan?'行动在已确认的范围内。':'调整行动，勿擅自增加任务。')];
  },'核实服务范围'];
  const handover=()=>['借用点在 12 点至 12 点 30 分开放，每格五分钟。前班连续值守三格，后班接至结束。交接需两班在岗时间至少重叠一格，同时要有接手人。',[R('前班第几格到岗',1,4,1,'格'),R('后班第几格到岗',2,6,4,'格'),C('后班',['乙在岗','乙请假','丙替班']),C('交接单',['未填','已填'],1)],([a,b,p,h])=>{
    const on=t=>t>=a&&t<a+3,back=t=>t>=b&&p!==1,slots=[1,2,3,4,5,6],
      missed=slots.filter(j=>!on(j)&&!back(j)),both=slots.filter(j=>on(j)&&back(j));
    return [practice('周三 · 连续开放 30 分钟',h?'附交接单':'交接未填')+
      words(35,85,'甲',51)+words(35,128,['乙','缺岗','丙'][p],51)+
      repeat(6,j=>{const x=85+46*j,t=j+1;
        return words(x,55,'12:'+String(5*j).padStart(2,'0'),42,slate,12)+
          repeat(2,i=>tap(i,i?Math.max(2,t):Math.min(4,t),rect(x-21,65+43*i,42,34,(i?back(t):on(t))?i?plum:teal:fog,4)))+
          (both.includes(t)?line(x,81,x,126,gold,5):missed.includes(t)?dot(x,103,6,rose):'');
      })+
      tag(105,172,'缺岗 '+5*missed.length+' 分钟',155,missed.length?peach:mint)+tag(267,172,'重叠 '+5*both.length+' 分钟',155,both.length?mint:peach),
      '甲从第 '+a+' 格值守，后班计划从第 '+b+' 格开始。'+['乙到岗。','乙请假。','丙替班。'][p]+(h?'已写交接单。':'还缺交接单。')+
      (missed.length?'第 '+missed.join('、')+' 格没人值守。':'开放时间已覆盖。')+(both.length?'双方共同在岗 '+both.length*5+' 分钟。':'还需共同交接时间。')];
  },'核对排班'];
  const serviceChange=()=>['管理员调整了开放入口。先看当前公告，把服务台指向开放处，再改下一班的交接单。入口未核实前暂停引导，把超出职责的问题交给负责人。',[C('当前公告',['东门开放','改为西门','等待核实'],1),C('指引方向',['东门','西门','暂停引导']),C('交接单',['东门','西门','待核实']),C('未决事项',['自己答应','交给负责人'],1)],([n,k,m,h])=>{
    const door=['东门','西门','待核实'];
    return [practice('服务台 · '+['东门开放','西门开放','待管理员核实'][n],h?'转交':'自行答应')+
      rect(8,43,344,110,grass,7)+line(56,105,304,105,paper,14)+
      repeat(2,j=>{const x=j?55:305;
        return tap(1,j,gate(x,86,.94,j===n?teal:slate)+
          tag(x,132,door[j]+(j===n?'开':n===2?'待核':'关'),84,j===n?mint:peach));
      })+tap(1,2,tag(180,65,'服务台',129,ivory))+
      (k<2?arrow(180,105,k?86:274,105,n===k?teal:rose,4):station(180,105,true,rose))+
      tap(2,(m+1)%3,tag(180,143,'交接 · '+door[m],146,n===m?mint:peach))+
      anchors(1,k,['向东','向西','暂停']),
      '公告为'+door[n]+'，当前'+(k===2?'暂停。':'指向'+door[k]+'。')+'交接写'+door[m]+'。'+(n===k&&n===m?'公告、行动和交接一致。':'先核公告，再同步行动和交接。')+(h?'未决事项有人接手。':'不能越权答应。')];
  },'复查引导与记录'];
  const shelfPlan=()=>['为美术角画一张俯视草图。走廊模型宽 16 格，每格代表 5 厘米。纸袋长 5 格，要求架子至少放得下，且给通行留出约定格数。拖动边缘试装。这里的通道要求是课堂约定。',[R('架子进深',2,9,7,'格'),R('约定净空',7,13,10,'格'),C('标签',['只写名称','标尺寸和用途'],1),C('摆放位置',['左墙','右墙'])],([w,n,k,p])=>{
    const x=p?324-18*w:36,free=16-w,m=p?36:324-18*n,d=w>=5,a=n<=free;
    return [practice('画材架 · 俯视图',p?'沿右墙':'沿左墙')+
      rect(36,46,288,106,paper,0,slate)+frame(36,46,288,106,16,1,'#b9d2dc')+
      rect(m,49,n*18,100,a?'#b5e2cd99':'#f2b59d77',0)+
      drag(0,rect(x,55,w*18,87,sand,3,earth,2)+
        line(p?x+7:x+18*w-7,58,p?x+7:x+18*w-7,137,earth,3),p?-18:18)+
      rect(p?230:40,80,85,40,ivory,3,d?teal:rose,2)+words(p?272:82,105,k?'纸袋 25cm':'纸袋',79)+
      arrow(p?90:272,125,p?90:272,64,a?teal:rose,3)+
      (a?'':rect(p?x:324-18*n,48,(n-free)*18,100,'#d8505036',0,rose,1.5))+
      tap(2,1-k,tag(180,179,k?'架深 '+5*w+' cm · 净空 '+5*free+' cm':'画材架 · 通道',284,k?mint:paper)),
      '沿'+(p?'右':'左')+'墙设架 '+w+' 格，余 '+free+' 格，约定至少 '+n+' 格。'+(d?'能放纸袋。':'纸袋放不下。')+(a?'通行条件够。':'净空差 '+(n-free)+' 格。')+
       (k?'已注明尺寸与用途。':'补上尺寸与用途。')+(n>11?'两项要求合计超出 16 格，要换位置或调整方案。':'')];
  },'验算两项尺寸'];
  const materialTest=()=>['模拟桌牌小样。两种材料都测了三次，按相同经过时间观察。换一次记录，看看能否据此保证所有样品都站稳。连接方式还要符合课堂可用条件。',[R('试放时间',1,8,4,'分'),C('试验记录',['甲次','乙次','丙次']),C('连接方式',['现有纸扣','需教师示范的工具']),C('本课条件',['尚无示范','已安排示范'])],([n,r,k,h])=>{
    const falls=[[3,7],[2,null],[5,null]][r],ok=falls.map(t=>t===null||n<t);
    return [practice('试样 · 同看第 '+n+' 分钟',label(r)+'次')+
      repeat(2,j=>{
        const x=91+178*j;
        return tap(1,(r+1)%3,rect(x-80,45,161,107,paper,6)+line(x-63,117,x+63,117,earth,4)+
          (ok[j]?path('M'+(x-38)+' 114l38 -57 38 57Z',j?tea:sky,j?bronze:slate,j?4:1.7)+line(x,57,x+31,85,slate,1.2):
            rect(x-45,106,91,8,j?tea:sky,1,slate))+
          words(x,142,(j?'厚纸板':'薄纸')+' · '+(ok[j]?'站立':'已倒'),145));
      })+track(0,n-1,7,28,180,148)+tap(2,1-k,tag(271,180,(k?'专用工具':'纸扣')+(h?' · 已示范':' · 未示范'),156,k&&!h?peach:mint)),
      label(r)+'次第 '+n+' 分钟，薄纸'+(ok[0]?'站立。':'已倒。')+'厚纸板'+(ok[1]?'站立。':'已倒。')+(k?'选专用工具。':'选现有纸扣。')+(h?'已安排示范。':k?'缺少示范，暂不使用。':'不依赖专用工具。')+'这组测试只说明记录时段内的表现。'];
  },'核对试用与条件'];
  const libraryShift=()=>['模拟图书岗接收四本书。用核对框沿清单逐本查编号。按岗位卡，只登记能确认的书，其余留给负责人核实。点书移动核对框，切换交接清单，查看哪些异常还需处理。',[R('接收到第几本',1,4,3,'本'),C('交接清单',['不附例外','附所有异常']),C('第 2 本',['编号脱落','管理员补核'],0),C('第 4 本',['与清单相符','编号不符'],1)],([n,k,b,d])=>{
    const seen=['A14',b?'B08':'—','D02',d?'F18':'F81'],list=['A14','B08','D02','F81'],
      issues=list.slice(0,n).flatMap((v,j)=>v===seen[j]?[]:[j+1]);
    return [practice('清单在上 · 实物在下',k?'另列异常':'未附例外')+
      repeat(4,j=>{const x=48+88*j;
        return tap(0,j+1,fade(j<n?1:.4,tag(x,57,list[j],78,paper)+rect(x-25,82,52,65,j<n&&seen[j]!==list[j]?clay:teal,4,ink)+
          rect(x-20,88,5,54,tea,1)+tag(x+6,115,seen[j],43,ivory)));
      })+drag(0,rect(7+88*(n-1),40,82,114,'#ffd4730d',6,bronze,2.5),88)+
      tap(1,1-k,tag(181,179,k?'已交接 '+issues.length+' 本':'异常未交接',270,k?mint:paper)),
      '查到第 '+n+' 本，实物编号 '+seen[n-1]+'，清单为 '+list[n-1]+'。可确认 '+(n-issues.length)+' 本。'+
        (issues.length?'第 '+issues.join('、')+' 本待核，'+(k?'已列交接。':'补上交接。'):k?'已核，无例外。':'目前未附例外。')+'第 2 本'+(b?'已补核。':'缺号。')+'第 4 本'+(d?'编号不同。':'相符。')];
  },'核对异常交接'];
  const visitReport=()=>['模拟接待。访客要找二楼阅览室，还要知道开放时间。对照工作卡，逐步回放介绍，切换同伴反馈和个人感受。哪些内容可以写进任务完成栏？',[R('回放',1,3,2,'步'),C('我的指引',['一楼','二楼'],1),C('时间信息',['未介绍','告知午间开放']),C('观察角度',['岗位标准','同伴反馈','自我感受'],1)],([n,i,h,k])=>{
    const loc=n>=2&&i,when=n>=3&&h;
    return [practice('接待回放 · '+['询问','指路','介绍时间'][n-1],['工作卡','同伴记录','感受'][k])+
      rect(14,45,145,109,paper,4,slate)+repeat(2,j=>tap(1,j,tag(85,125-j*51,j?'二楼 · 阅览室':'一楼 · 门厅',126,i===j&&n>1?tea:fog)))+
      (n>=2?arrow(196,107,149,i?74:125,i?forest:rose,3):'')+young(213,142,1.1)+
      tap(2,1-h,rect(246,46,104,106,ivory,5)+watch(298,84,0,.82)+words(298,133,n<3?h?'待说时间':'无时间项':when?'午间开放':'未提时间',95))+
      steps(3,n,0),
      '第 '+n+' 步，设指向'+(i?'二':'一')+'楼，'+(h?'准备说时间。':'时间项未填。')+
      ['标准要有地点和开放时间。','同伴看到'+(loc?'地点说对。':n<2?'还没指路。':'地点有误。')+(when?'已说开放时间。':'尚未说开放时间。'),'我觉得接待很有趣，这项记入感受。'][k]+'可确认的任务项 '+(Number(loc)+Number(when))+' / 2。'];
  },'复核体验记录'];
  register([
    ["practice.service-need","先听服务对象确认力所能及的需要","把对方说的话复述给他核对。准备做事前问清地点、时间与责任范围。","中小学综合实践活动课程指导纲要（2017年） · 小学阶段 · 三（二）2 社会服务 · 明确对象和需要",'listenFirst','带路'],
    ["practice.service-plan","把服务需要写成有分工、时点和交接的计划","把事情拆成能检查的步骤，先确认可用时间和条件，再在组内核对谁负责什么。","中小学综合实践活动课程指导纲要（2017年） · 三至六年级 · 三（二）2 社会服务 · 制订服务活动计划",'handover','排班'],
    ["practice.service-action","在服务现场按约定行动并记录变化","在实际服务中记录做过的事和没完成的事项。问题超出职责时交给负责人员。","中小学综合实践活动课程指导纲要（2017年） · 三至六年级 · 三（二）2 社会服务 · 开展服务行动",'serviceChange','轮值'],
    ["practice.design-idea","画出回应使用需要的第一版草图","说清谁使用、要做什么和哪项限制，再在图上标出主要部位。","中小学综合实践活动课程指导纲要（2017年） · 小学阶段 · 三（二）3 设计制作 · 创意设计",'shelfPlan','架深'],
    ["practice.design-material","根据功能和使用条件选择材料与工具","用功能确定必要条件，再从候选材料中做小样比较。工具不熟悉时请教师示范。","中小学综合实践活动课程指导纲要（2017年） · 三至六年级 · 三（二）3 设计制作 · 选择活动材料或工具",'materialTest','材料'],
    ["practice.career-action","按岗位约定完成演练任务并报告异常","先确认该做哪一步，再按工作卡执行。遇到无法处理的问题应记录并交给负责人。","中小学综合实践活动课程指导纲要（2017年） · 三至六年级 · 三（二）4 职业体验 · 岗位演练",'libraryShift','交接'],
    ["practice.career-reflection","按任务证据和反馈总结职业体验","把做过的事、收到的反馈和自己感受各占一栏，用同一项标准审视。","中小学综合实践活动课程指导纲要（2017年） · 七至九年级 · 三（二）4 职业体验 · 总结反思和交流岗位经历",'visitReport','访客']
  ],{listenFirst,handover,serviceChange,shelfPlan,materialTest,libraryShift,visitReport});

  const deviceSlots=()=>['两组在同一场地各需连续观察十分钟。场地只开半小时，横排每格五分钟。拖动观察块，先试用同一台计数器，再加入同伴借来的第二台。超出开放时段的部分不能执行。',[R('甲组第几格开始',1,6,2,'格'),R('乙组第几格开始',1,6,3,'格'),C('同伴反馈',['共用一台','可借第二台']),C('场地',['全程开放','提前五分钟关门'])],([a,b,k,h])=>{
    const stop=6-h,late=[a,b].map(j=>Math.max(0,j+1-stop)),overlap=Math.max(0,Math.min(a+1,b+1,stop)-Math.max(a,b)+1),clash=k?0:overlap;
    return [practice('共 '+(k?2:1)+' 台计数器','开放 '+(stop*5)+' 分钟')+
      repeat(7,j=>{const x=58+j*42;
        return rect(x,68,41,86,j<stop?paper:fog,0)+words(x+20,57,j<stop?j+1:'关',35,slate,13);
      })+repeat(2,j=>{
        const t=j?b:a,y=73+43*j;
        return words(27,y+24,label(j)+'组',48)+
         drag(j,rect(58+42*(t-1),y,83,34,j?plum:teal,5)+words(99+42*(t-1),y+22,'10 分',77,paper),42);
      })+(clash?rect(58+42*(Math.max(a,b)-1),67,42*clash,90,'#a735533d',3,rose,2):'')+
      repeat(7-stop,j=>line(69+(stop+j)*42,74,89+(stop+j)*42,150,rose,2.4,'3 4'))+
      tap(2,1-k,tag(180,178,clash||sum(late)?'设备或场地有冲突':'两组都能完成观察',290,clash||sum(late)?peach:mint)),
      '甲第 '+a+' 格、乙第 '+b+' 格开始，'+(k?'借到第二台。':'共用一台。')+(h?'提前关门。':'开放半小时。')+
        '设备冲突 '+5*clash+' 分钟。超时为甲 '+late[0]*5+' 分、乙 '+late[1]*5+' 分。'+(sum(late)?'先移回开放时段。':clash?'可错开观察时段。':'可按此安排试行。')];
  },'核对方案约束'];
  const interviewPlan=()=>['两名同学分工访谈，甲提问、乙记录。户外第 2 题听不清，改到室内时保留原记录，再给复问内容标注时间和记录者。只是模拟活动，不采集真实语音。',[R('读到第几题',1,4,3,'题'),C('处理',['继续户外','室内复问','跳过第 2 题'],1),C('记录者',['乙','临时换丙']),C('调整说明',['未记','补明时间与分工'],1)],([n,k,p,h])=>{
    const fixed=n>=2&&k===1,filled=n-Number(n>=2&&!fixed);
    return [practice('访谈回看','甲问 · '+(p?'丙':'乙')+'记')+
      repeat(4,j=>{
        const x=49+87*j,unclear=j===1;
        return tap(0,j+1,fade(j<n?1:.26,rect(x-39,43,78,107,paper,6)+words(x,63,'题 '+(j+1),64)+
          repeat(7,i=>line(x-25+8*i,85-abs(sin(42*i))*12,x-25+8*i,85+abs(sin(42*i))*12,unclear?rose:teal,3))+
          words(x,112,unclear?'听不清':'已记',72,unclear?rose:forest,13)+
          (unclear?tag(x,133,['原处','复问','留空'][k],69,k===1?mint:peach):'')
        ));
      })+
      track(0,n-1,3,26,180,128)+tap(3,1-h,tag(260,180,h?'附变更记录':'未写变更',151,h?mint:peach)),
      '至第 '+n+' 题，选择'+['原处继续','室内复问','跳过'][k]+'，有 '+filled+' 题可辨。'+(fixed?'第 2 题保留原缺项，另记复问。':'')+
        '记录人'+(p?'由乙换丙。':'仍是乙。')+(h?'已附时间与分工。':'变更时需另记，不能覆盖原始记录。')];
  },'复查现场调整'];
  const summaryTrials=()=>['活动展板要回答“书签夹能否稳定夹住纸页”。依次打开五次模拟试用结果。按听众的意见切换到全部记录，再选择下一次要补查的条件。',[R('查看试用',1,5,1,'次'),C('展板',['只贴成功照','附全部记录'],1),C('听众追问',['不同纸厚呢','多试几次呢']),C('下一步',['换一种纸重试','原条件重复'])],([n,k,h,a])=>{
    const trial=[1,0,1,1,0],won=sum(trial.slice(0,n));
    return [practice('书签夹试用',k?'每次均入表':'仅成功照片')+
      repeat(5,j=>{const x=40+70*j,on=j<n&&(k||trial[j]);
        return tap(0,j+1,rect(x-30,43,61,112,paper,6)+words(x,62,'试'+(j+1),49)+
          (on?rect(x-18,70,36,52,tea,1,bronze)+ruled(x-13,85,27,30,4,ivory)+
            place(x+(trial[j]?0:17),trial[j]?73:114,path('M-6 14V-5Q0 -13 6 -5V12Q0 17 -2 12V0','none',trial[j]?teal:rose,3),1,trial[j]?0:69):'')+
          words(x,145,on?trial[j]?'夹住':'滑落':j<n?'未贴':'待看',49,slate,13));
      })+tap(2,1-h,tag(87,178,h?'次数？':'纸厚？',144,ivory))+
      tap(3,1-a,tag(254,178,a?'再做一次':'换纸厚',167,h===a?mint:peach)),
      '查了 '+n+' 次，夹住 '+won+' 次。'+(k?'展出全部记录。':'成功照遮掉 '+(n-won)+' 次滑落。')+
      (h?'听众要增加次数。':'听众追问纸厚。')+(a?'下一次准备重复。':'下一次准备换纸。')+(h===a?'能回应追问。':'调整下一次试验。')+'一次成功不能代表长期稳定。'];
  },'核对下一步'];
  const reviseNotice=()=>['同伴的记录表有三次观察。移动检查框找缺项，点反馈条比较“评个名次”和“告诉他下一步”。补记只能根据当次原始材料，不能凭猜测改表。',[R('查看记录',1,3,2,'份'),C('反馈方式',['只说排名','指出缺项','给出改法'],2),C('原记录',['没有留存','有时间戳'],1),C('第二份处理',['暂留空','据原件补记'])],([n,k,h,a])=>{
    const times=['12:05',h&&a?'12:10':'—','12:15'],who=n-1,missingTime=times[who]==='—';
    return [practice('同伴反馈',h?'原件有时间':'原件未留')+
      repeat(3,j=>{
        const x=64+116*j;
        return tap(0,j+1,sheet(x-50,43,100,106,n===j+1?ivory:paper)+words(x,65,'观察 '+(j+1),85)+
          words(x,99,times[j],88,times[j]==='—'?rose:ink,19)+
          tag(x,130,[4,5,2][j]+' 人',76,mint)+
          (n===j+1?rect(x-51,42,103,108,'none',6,bronze,2):''));
      })+
      tap(1,(k+1)%3,tag(179,177,k===0?'第三名':missingTime?k===1?'此条缺时间':h?'核对时间戳再补记':'标明缺测，下次当场记':k===1?'人数、时间都在':'保留时刻，再补观察地点',309,k===2?mint:peach)),
      '第 '+n+' 份'+(missingTime?'还缺时间。':'已写时刻。')+(h?'留有时间戳。':'没留原始时刻。')+(a?h?'第二份已据原件补记。':'要求补记但没有依据，保留空栏。':'第二份暂不补记。')+
        ['名次没有说明怎样改。','说明了当前情况，还可补下一步。','行动提示要落在可核对的记录上。'][k]];
  },'检查反馈依据'];
  const evidenceShift=()=>['在模拟值日登记表里分清签到、领取、归还和负责人核收。拖动时刻，更换实际归还人，检查哪一段能写进甲的工作记录。',[R('12 点过几分',0,15,9,'分'),C('实际归还人',['甲','乙'],1),C('附件',['只有签到','附交接登记'],1),C('核收',['尚未核收','第 12 分核收'],1)],([m,p,k,h])=>{
    const dates=[0,4,8,12],roles=['甲','甲',p?'乙':'甲','负责岗'],events=['签到','领取','归还','核收'],has=j=>m>=dates[j]&&(!j||k)&&(j!==3||h);
    return [practice('值日登记 · 12:'+String(m).padStart(2,'0'),(k?'附交接':'只看签到')+(h?' · 预定核收':' · 核收待定'))+
      repeat(4,j=>{
        const x=47+88*j;
        return tap(0,dates[j],sheet(x-40,44,80,97,has(j)?mint:paper)+words(x,65,events[j],69)+
          words(x,93,'12:'+String(dates[j]).padStart(2,'0'),73,slate)+words(x,123,has(j)?roles[j]:'待核',73,has(j)?forest:slate));
      })+
      repeat(4,j=>line(30+20*dates[j],152,30+20*dates[j],166,bronze,2))+
      track(0,m,15,30,181,300),
      '回看到第 '+m+' 分，设'+(p?'乙':'甲')+'归还，'+(h?'安排核收。':'未安排核收。')+(k?'有交接登记。':'只附签到。')+
      (has(2)?p?'归还者是乙，不能记成甲。':'可登记甲已归还。':'目前不能确认归还人。')+(has(3)?'负责人已核收。':'核收仍待查。')];
  },'核对谁完成了什么'];
  const portfolio=()=>['为纸桥活动整理作品档案。每列是一类材料，点选加入或撤出。除了看最后成品，还要能说明第一版哪里有问题、依据什么改过。无关个人字段只用图标代指，不采集信息。',[C('初版草图',['缺','加入'],1),C('试用反馈',['缺','加入']),C('第二版',['缺','加入'],1),C('无关信息',['遮住','保留占位符'],1)],([a,b,c,h])=>{
    const fields=[a,b,c],art=j=>line(-35,12,35,12,slate,3)+rect(-44,7,13,24,bronze,3)+rect(33,7,13,24,bronze,3)+
      (j===1?path('M-37 5Q0 33 37 5','none',rose,4)+arrow(0,-19,0,8,rose,2.2):
        j===2?repeat(3,v=>path('M'+(-36+24*v)+' 8l12 -20 12 20','none',teal,3)):line(-36,5,36,5,deepGold,4));
    return [practice('纸桥档案','已收 '+sum(fields)+' 类材料')+
      repeat(3,j=>{
        const x=62+118*j;
        return tap(j,1-fields[j],sheet(x-51,43,103,109,fields[j]?mint:paper)+
          words(x,64,['初稿','试用','改版'][j],85)+fade(fields[j]?1:.17,place(x,93,art(j),.88))+
          words(x,141,fields[j]?['平纸面','出现下弯','加入折边'][j]:'未入档',91));
      })+tap(3,1-h,tag(180,178,h?'无关字段 · 待遮挡':'无关字段已遮挡',294,h?peach:mint)),
      '已归档'+(['初稿','试用','改版'].filter((t,j)=>fields[j]).join('、')||'零项')+'。'+(a&&b&&c?'能说明改动过程，成效还需再试。':!b?'缺反馈，尚不能解释为何修改。':'还要把修改前后两版放在一起。')+
        (h?'展示前先去掉无关字段。':'保留过程，隐藏无关字段。')];
  },'核对档案内容'];
  register([
    ["practice.project-preparation","用真实条件和同伴反馈修订活动方案","先确认问题和预期证据，再列谁何时能动手、用什么。根据反馈更新会改变执行的约束。","中小学综合实践活动课程指导纲要（2017年） · 三至六年级 · 四（二）4 教师指导 · 准备阶段",'deviceSlots','设备'],
    ["practice.project-implementation","在实际活动中按角色执行并记录调整","保留真实时间和参与角色。调整计划时写明受影响的任务以及新旧记录怎样对照。","中小学综合实践活动课程指导纲要（2017年） · 三至六年级 · 四（二）4 教师指导 · 实施阶段",'interviewPlan','访谈'],
    ["practice.project-summary","梳理活动过程并把交流中的反馈转成下一步","先让观众理解问题和做法，再呈现结果与待查。记录反馈并说明会怎样用在下一次。","中小学综合实践活动课程指导纲要（2017年） · 七至九年级 · 四（二）4 教师指导 · 总结阶段",'summaryTrials','展示'],
    ["practice.evaluation-development","用可改进的做法代替简单排名","一条反馈至少说出发生的事和能行动的一步，避免把一个结果评价为人的全部能力。","中小学综合实践活动课程指导纲要（2017年） · 三至六年级 · 四（二）5 活动评价 · 发展性反馈",'reviseNotice','反馈'],
    ["practice.evaluation-record","把活动时间、角色和真实完成情况写成可查记录","做过什么按实际记，分开已完成、在做和待核。用可找到的证据支持记录。","中小学综合实践活动课程指导纲要（2017年） · 三至六年级 · 四（二）5 活动评价 · 写实记录",'evidenceShift','记录'],
    ["practice.evaluation-portfolio","选择能呈现过程变化的材料组成档案袋","先按活动和角色归档，再选初稿、实作、反馈及改版等可相互核查的证据。","中小学综合实践活动课程指导纲要（2017年） · 七至九年级 · 四（二）5 活动评价 · 建立档案袋",'portfolio','档案']
  ],{deviceSlots,interviewPlan,summaryTrials,reviseNotice,evidenceShift,portfolio});

  return labs;
})();
