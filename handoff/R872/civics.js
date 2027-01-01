// Independent textbook scenarios. The models are scoped to one classroom
// question, with no learner records, real requests or live services.
// Rules, thresholds and outcomes in a school game hold only for that game.
const civics872Labs=(()=>{
  const {labs,lab,range:R,choose:C,ink,jade,teal,mint,blue,sky,ochre,gold,orange,ivory,paper,
    rect,dot,line,path,txt,place,repeat,tap,drag,grip,tree,person,label}=projectLabKit('civics-872');
  const ocean='#304c72',sea='#8ca5b1',wash='#eeeafa',forest='#186753',leaf='#79bd89',lime='#d7e8a3',clay='#ba663e',earth='#80442a',
    plum='#665688',rose='#a73553',peach='#ffe2cc',night='#123448',sand='#fed68a',fog='#e9e4da',slate='#527281',snow='#faf8f2';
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
  function compare(root,controls){
    const box=root.querySelector('.civics-872'),stage=box.querySelector('.project-stage'),caption=box.querySelector('.project-legends');
    const rows=Array.from(box.querySelectorAll('.project-row'));
    const read=()=>rows.map(row=>row.querySelector('input')?.valueAsNumber??Array.from(row.querySelectorAll('button')).findIndex(b=>b.getAttribute('aria-pressed')==='true'));
    const details=node('details','','civic872-saved'),summary=node('summary','对照两次选择'),save=node('button','记下当前方案'),back=node('button','恢复这一组');
    const snap=node('div','','civic872-still'),memo=node('p'),result=node('p');
    let old=null;
    back.type=save.type='button';back.hidden=true;
    save.onclick=()=>{
      old=read();
      const copy=stage.firstElementChild.cloneNode(true);
      copy.setAttribute('aria-hidden','true');
      for(const item of copy.querySelectorAll('[data-control],[data-tap]')){
        item.removeAttribute('data-control');item.removeAttribute('data-tap');
      }
      snap.replaceChildren(copy);back.hidden=false;
      memo.textContent=controls.map((c,i)=>c.name+' · '+(c.labels?c.labels[old[i]]:old[i]+c.unit)).join('，');
      result.textContent=caption.textContent;
      save.textContent='更新对照';summary.textContent='已记下方案，可改变上方条件再比';
    };
    back.onclick=()=>{
      if(!old)return;
      rows.forEach((row,i)=>{
        const input=row.querySelector('input');
        if(input){input.value=old[i];input.dispatchEvent(new Event('input'))}
        else row.querySelectorAll('button')[old[i]].click();
      });
    };
    details.append(summary,save,back,memo,snap,result);box.append(details);
  }
  const register=(table,models)=>{
    for(const [id,title,note,kind,...args] of table){
      const [prompt,controls,draw,check='核对这次决定']=models[kind](...args);
      if(labs[id])throw Error('Duplicate R872 model '+id);
      lab(id,title,'civics-872-'+kind+'-'+id,prompt,controls,check,(values,shown)=>{
        const [art,summary,explain='']=draw(values,shown);
        return [art,summary,explain+note];
      });
      const run=labs[id].run;
      labs[id].run=(root,result,id)=>{run(root,result,id);compare(root,controls)};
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
  const factory=(x,y,s=1)=>place(x,y,
    rect(-21,-23,12,22,earth,1)+rect(5,-27,10,30,slate,1)+
    path('M-31 20V-8L-10 -17V-8L10 -17V-8L32 -17V20Z',clay,earth)+
    repeat(4,j=>rect(j*15-27,-1,8,11,mint,1)),s);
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
  const plane=(x,y,s=1)=>place(x,y,
    path('M-48 4L-57 -20L-48 -19L-33 -7H42Q56 -7 61 3Q49 10 26 9H-25Z',paper,deep,1.8)+
    path('M-17 1L-41 22H-28L14 1Z',sea,deep)+repeat(7,j=>dot(-27+j*9,-2,1.6,navy))+line(41,-3,47,-3,navy,3),s);
  const token=(x,y,n,c=teal)=>dot(x,y,11,c,ink,1)+words(x,y+5,n,19,paper,13);
  const pageIcon=(x,y,t,c=paper)=>place(x,y,
    path('M-46 -33H23L46 -12V35H-46Z',c,slate,1.4)+path('M23 -33V-12H46Z',water,slate)+
    line(-34,-17,10,-17,sea,2)+line(-34,-8,1,-8,sea,2)+words(0,17,t,86));
  const lineSet=(items,i,j,y=141)=>repeat(items.length,t=>{
    const x=180+(t-(items.length-1)/2)*(342/items.length),on=t===i;
    return tap(j,t,tag(x,y,items[t],342/items.length-5,on?ocean:paper,on?paper:ink));
  });
  const goal=(t,ok)=>tag(180,146,t,267,ok?mint:peach);
  const tick=(x,y,v,s=1)=>place(x,y,dot(0,0,10,v?forest:rose)+path(v?'M-5 1L-1 5L6 -4':'M-4 4L4 -4M4 4L-4 -4','none',paper,2),s);
  const lineSteps=(n,i,j,lo=1,y=182)=>track(j,i-lo,n-1,38,y,284);
  const routePilot=()=>['翻开一条虚拟航线的项目档案。只有航班实际载客后，才计入已服务人次。调整每班的乘客记录与班次，观察哪些进度材料能支持估算。',[R('项目进度',1,4,2,'项'),R('商业航班记录',1,5,3,'班'),R('每班乘客',10,80,50,'人',10),C('附件',['试飞单','商业客运单'],1)],([n,a,b,k])=>{
    const stages=['设计图','首飞报告','开航计划','商业运营'],actual=n===4&&k;
    return [head(stages[n-1]+' · 设 '+a+' 班，每班 '+b+' 人',ice)+cloud(47,59,.69)+cloud(297,74,.78)+
      rect(0,103,360,16,slate,2)+line(10,112,350,112,paper,2,'14 7')+
      (n===1?pageIcon(82,74,'机翼图样'):plane(55+n*41,n===2?64:87,.83))+
      repeat(4,j=>tap(0,j+1,tag(51+86*j,138,stages[j],80,n===j+1?gold:paper)))+
      tag(295,52,k?'客运单':'试飞单',117,k?mint:peach)+lineSteps(4,n,0),
      '进度到'+stages[n-1]+'。设 '+a+' 班，每班 '+b+' 人。'+(actual?'客运单支持 '+a+' × '+b+' = '+a*b+' 人次。':k?'当前尚无已执行的商业航班记录。':'试飞单只作试飞证据，不登记商业客运量。')];
  }];
  const corridor=()=>['三地共用通道示意，不指向真实工程。展开规划、分工、两段通行和实际客流材料。再改变某一段的状态，比较通道连通和已经使用两种判断。',[R('资料进度',1,4,3,'层'),C('甲乙段',['未通','已通'],1),C('乙丙段',['未通','已通']),C('客流附件',['未附','附全程记录'],1)],([n,a,b,h])=>{
    const active=n>2,works=active&&a&&b,proof=works&&n===4&&h;
    return [head(['规划方向','分段协作','分段通行','查验全程客流'][n-1]+(h?' · 选附页':' · 不附页'),sky)+
      path('M0 63L68 42L100 79L156 49L211 76L257 55L339 53L360 82V152H0Z',grass)+
      repeat(2,i=>{
        const j=i?b:a,x=57+i*128,y=103;
        return tap(i+1,1-j,line(x,y,x+112,y,paper,9)+line(x,y,x+112,y,active&&j?teal:slate,5,active&&j?'':'5 7')+
          words(x+56,135,n===1?'拟建':n===2?label(i)+'方协调':j?'已通':'未通',103));
      })+repeat(3,j=>house(52+128*j,86,1.11)+token(52+128*j,104,label(j),ocean))+
      (proof?bus(186,82,.75):'')+track(0,n-1,3),
      ['规划只说明拟建。','本图分别注明分段协调方。','按两段通行登记判断。','全程使用情况需要客流记录。'][n-1]+
      '甲乙段设为'+(a?'已通':'未通')+'，乙丙段'+(b?'已通':'未通')+'。'+(h?'选用客流附件。':'未附客流。')+(proof?'可见全程使用记录。':works?'两段相通，实际客流另核。':active?'两段未全通，不能计为全程。':'通行情况待查。')];
  }];
  const merch=()=>['按户展开虚构的商品标签，计算样本来自甲地的件数。换上年度再对照。图中的衣服不是工厂产量，哪怕看完三户，也要分清样本和全行业。',[R('查看家庭',1,3,2,'户'),C('年度',['上年','今年'],1),C('商品',['衣服','鞋子','合并'],2)],([n,k,h])=>{
    const data=k?[[1,0,1,1],[0,0,1,0],[1,1,0,1]]:[[0,1,1,0],[1,0,0,1],[1,1,1,1]];
    let count=0,total=0;
    const art=repeat(3,j=>repeat(4,i=>{
      const p=i<2?0:1,show=j<n&&(h===2||h===p),x=55+83*i,y=55+35*j,c=data[j][i]?teal:plum;
      if(show){total++;count+=data[j][i]}
      return tap(0,j+1,fade(show?1:.14,place(x,y,p?path('M-27 -10H-13Q-10 -1 -1 1L3 10H-27Z',c):
        path('M-17 -12L-29 -6L-26 1L-22 -1V11H-3V-1L0 2L3 -6L-7 -12Q-12 -5 -17 -12Z',c))+
        words(x+19,y+5,data[j][i]?'甲':'乙',31,c)));
    }));
    return [head((k?'今年':'上年')+' · '+['衣服','鞋子','两种商品'][h],ice)+art+
      words(180,155,'甲地标记 '+count+' / '+total,237)+lineSteps(3,n,0),
      (k?'今年':'上年')+'前 '+n+' 户的'+['衣服','鞋子','衣服和鞋子'][h]+'中，'+count+' 件标明甲地，占 '+fmt(count/total*100,1)+'%。这些信息只说明所选标签，不能解释生产成本或整个产业的变化。'];
  }];
  const fairness=q=>['按模拟招募简章核查两个报名记录。公开条件只有'+(q?'朗读清晰度':'同一项试讲成绩')+'达到门槛。调换乙的班级，看看结果是否随无关条件改变。切回“按简章”核算复查结果。',[R('公开门槛',3,9,6,'格'),R('乙的记录',1,10,7,'格'),C('乙的班级',['本班','外班'],1),C('审核方法',['按简章','另限本班'],q?1:0)],([d,b,j,h])=>{
    const a=q?7:8;
    return [head(q?'朗读组 · 公布的门槛 '+d:'试讲组 · 公布的门槛 '+d,ice)+repeat(2,i=>{
      const x=52,y=65+i*60,v=i?b:a,diff=i&&j&&h;
      return tap(i?2:3,i?1-j:1-h,young(x-23,y+14,.71,i?plum:teal)+
        words(x+13,y-2,label(i)+(i&&j?'外班':'本班'),59)+bar(99,y-14,148,v,10,i?plum:teal,fog,20)+
        line(99+14.8*d,y-18,99+14.8*d,y+10,rose,2.1)+words(113,y+22,v+' 格',71)+
        tag(297,y,diff?'班级挡下':v>=d?'达到':'未到',89,diff?peach:v>=d?mint:paper));
    })+track(1,b-1,9), '甲 '+a+' 格，乙 '+b+' 格，门槛 '+d+' 格。乙'+(j?'外班。':'本班。')+
      (h?'另设班级限制，已偏离公布条件。':'按同一门槛核查。')+
      (b>=d?(h&&j?'去掉限制复查，乙应达到所列条件。':'乙符合条件。'):'乙未达门槛。')];
  }];
  const privacy=()=>['给虚构的借阅回执做课堂投影。只需要看书号与归还状态。点字段切换保留和遮挡，再拖动投影范围。所有图标是模拟标记，不关联任何读者。',[R('展示范围',1,3,2,'组'),C('书号',['遮挡','展示'],1),C('归还记录',['遮挡','展示'],1),C('个人标识',['遮挡','展示'],1)],([n,a,b,c])=>{
    const vals=[a,b,c];
    return [head('模拟回执 · '+n+' 组可见',ice)+rect(15,44,176,112,paper,7,slate)+
      repeat(3,j=>tap(j+1,1-vals[j],rect(25,53+32*j,156,28,vals[j]?j===2?peach:mint:fog,4)+words(103,72+32*j,vals[j]?['书号 K7','已经归还','个人标识 ◇'][j]:'已遮挡',153)))+
      repeat(3,j=>tap(0,j+1,fade(j<n?1:.21,young(226+50*j,109,.98,[teal,plum,orange][j])+words(226+50*j,145,'组 '+(j+1),49))))+
      track(0,n-1,2),
      n+' 组看到'+(['书号','归还记录','个人标识'].filter((_,j)=>vals[j]).join('、')||'空白回执')+'。'+(!a||!b?'借阅信息还不够。':'可以说明借阅状态。')+(c?'个人标识与任务无关，建议遮住。':'无关标识已遮住。')];
  }];
  const consent=()=>['两人约好讨论手工作品。对方可以只同意当面谈，也可以另外同意文字摘录。圆圈内的勾或叉表示这次是否得到允许。分别打开三种用途，比较原约定和现在的选择。双方都可改变想法。',[C('同伴表态',['只当面谈','可做摘录','先停下']),C('讨论',['暂停','进行'],1),C('摘录',['不记','记录'],1),C('公开',['不展示','展示'])],([i,a,b,c])=>{
    const now=[a,b,c],allowed=[i!==2,i===1,false],conflict=now.map((v,j)=>v&&!allowed[j]),names=['当面谈','做摘录','公开贴'];
    return [head(['只同意当面交谈','另同意摘录','想先停下'][i],ice)+repeat(3,j=>{
      const x=62+118*j;
      return tap(j+1,1-now[j],rect(x-54,45,108,107,now[j]?conflict[j]?peach:mint:paper,9)+
        (j===0?young(x-15,99,.78)+young(x+18,99,.78,blue):j===1?pageIcon(x,82,'摘要'):rect(x-34,60,68,43,slate,3)+rect(x-30,64,60,35,sky,2)+line(x,99,x,110,ink,4))+
        words(x,139,names[j]+(now[j]?' · 开':' · 关'),103)+tick(x+41,55,!!allowed[j],.73));
    })+tag(180,178,conflict.some(Boolean)?'有超出约定的项目':'本次在约定内',239,conflict.some(Boolean)?peach:mint),
      ['只当面交谈。','也可摘录。','对方希望先停止。'][i]+(now.some(Boolean)?'当前有'+names.filter((_,j)=>now[j]).join('、')+'。':'全部暂停。')+
      (conflict.some(Boolean)?'应停下'+names.filter((_,j)=>conflict[j]).join('、')+'。':'各项没有超出这次表态。')];
  }];
  const exchange=()=>['两地同时开展校园观测。拖动时刻，选择寄出或各自保留记录，再决定对方是否回复。把“同时在做”“有信息往来”“根据反馈改动”分开查证。',[R('时刻',0,5,3,'格'),C('甲的记录',['仅自存','发给乙'],1),C('乙收到后',['不回复','回传建议'],1),C('甲收到后',['再核对','修改图例'])],([n,a,b,c])=>{
    const got=a&&n>=2,reply=got&&b&&n>=4,edit=reply&&c&&n>=5,x=88+176*clamp(n-1,0,1),u=264-176*clamp(n-3,0,1);
    return [head(edit?'图例已修改':reply?'甲已收到建议':got?'乙已收到记录':'双方各自观察',ice)+house(42,124,1.53)+house(320,124,1.53)+
      young(87,143,.86)+young(270,143,.86,plum)+
      line(83,60,271,60,sea,1.5,'4 3')+line(83,96,271,96,sea,1.5,'4 3')+
      (a&&n>=1?tag(x,60,'观察单',88,mint):'')+(b&&got&&n>=3?tag(u,96,'建议',77,peach):'')+
      (edit?tick(116,132,1):tag(181,138,c?'拟修改图例':'拟核对',108))+lineSteps(6,n,0,0),
      '第 '+n+' 格。甲'+(a?'选择寄出':'只自存')+'，乙设为'+(b?'回传':'不回传')+'，甲拟'+(c?'修改图例。':'先核对。')+
      (edit?'有反馈和改动记录。':reply?'已见双向交流。':got?'已见单向传递。':'当前还没有收件记录。')];
  }];
  register([
    ["civics.airliner-project-evidence","区分大型客机的研制、首飞和投入运营","介绍大型客机的进展，要把研发、首次飞行和商业运营分别标注，结合实际应用说明创新成果如何提供服务。首飞表明取得阶段进展，投入运营与实际服务还要看运行记录。",'routePilot','航线'],
    ["civics.bay-area-planning","分开大湾区规划、地区协作和实际结果","分析粤港澳大湾区材料，要区分规划写明的方向、不同地区的具体分工及已取得的结果，每项都需对应证据。",'corridor','通道'],
    ["civics.distinguish-a-shopping-label-sample-from-an-industry-conclusion","从商品标签提出问题并标明样本范围","第44页第一项探究从一户家庭接触到的服装鞋类和玩具标签提问，随后说明可能涉及劳动力成本和产业变化。产地标签提供制造地点的线索，考察产业变化还要比较多地区、多个时期的生产资料。",'merch','标签'],
    ["civics.equal-access-records","比较相同条件下的机会与处理标准","理解平等权要核对可比较的条件，再看不同对象适用的标准。仅凭结果有差异还不能说明差异从何而来。",'fairness',0],
    ["civics.pep-eight-upper-exclusion","据已公布条件指出无关身份限制并提出复核","指出标准偏离并要求一致复核，能把异议落到可检查的环节。",'fairness',1],
    ["civics.limit-identifying-fields-in-a-public-demonstration-record","按公开用途保留展示所需字段","展示资料先明确谁能看到和要说明什么。为学习演示保留完成任务所需的字段，并使用虚构或已获同意的样例。",'privacy','回执'],
    ["civics.personal-space-requests","把同意限定在本人认可的具体范围内","交往中要尊重个人空间和表达意愿。答应一次活动不意味着同意额外安排，对方拒绝后应停止相关要求。",'consent','同意'],
    ["civics.world-time-links","分辨同一时刻发生的事情与真正的跨地互动","同一时间的多地生活片段有的只是并列出现，有的存在信息往来。要说明互动，需找到发送、接收或回应的记录。互动需要信息或行动的联系。可以根据伙伴反馈调整自己的学习任务。",'exchange','互动']
  ],{routePilot,corridor,merch,fairness,privacy,consent,exchange});

  const panel=(x,y,t,sub,on,w=112)=>rect(x-w/2,y-22,w,44,on?mint:paper,7,on?teal:sea,1.2)+words(x,y-2,t,w-7)+words(x,y+16,sub,w-9,slate,13);
  const briefing=(title,docs,verbs,claims,notes,q)=>['展开“'+title+'”的三份课堂摘记。先指定要说明的主题，再打开对应出处与正文。试着只留下标题，或者用一份摘记替换另一份，观察引文和结论是在哪里断开的。图中顺序仅为整理次序。',[R('查阅材料',1,3,q,'份'),C('正在说明',claims),C('显示层',['标题','展开记录','核对引用'],1)],([n,k,h])=>{
    const i=n-1,ok=i===k,x=j=>64+116*j;
    return [head(title,ice)+repeat(3,j=>tap(0,j+1,panel(x(j),67,docs[j],h&&j===i?verbs[j]:'第 '+(j+1)+' 份',j===i)))+
      line(x(i),91,x(k),122,h===2?ok?teal:rose:slate,2.4,!ok&&h===2?'4 4':'')+
      (h===2?tick((x(i)+x(k))/2,106,ok):'')+lineSet(claims,k,1,136)+lineSteps(3,n,0),
      '要说明'+claims[k]+'。'+docs[i]+(h?'中，'+notes[i]+'。':'只看标题，正文尚未核实。')+(h===2?ok?'引用与主题相合。':'请查'+docs[k]+'的正文。':'')];
  }];
  const library=()=>['小组轮用图书。模拟约定是每人可借 3 本，借出后第 7 天结束前归还。拖动借出后的天数，改变已还数量，分别查借用与归还。',[R('最初借出',1,4,3,'本'),R('已过整天',0,12,5,'天'),R('拿来归还',0,4,1,'本')],([a,n,b])=>{
    const back=Math.min(a,b),left=a-back;
    return [head((a>3?'借出超额':'借出合规')+' · 还在外面 '+left+' 本',ice)+
      repeat(2,j=>rect(13+174*j,48,159,62,paper,5,sea)+words(92+174*j,133,j?'归还架':'借阅袋',130))+
      repeat(a,j=>tap(2,j+1,rect(31+30*j+(j<back?174:0),62,23,40,[teal,plum,orange,slate][j],3)+
        words(42+30*j+(j<back?174:0),85,j+1,22,paper)))+
      line(29,153,205,153,teal,6)+line(205,153,331,153,rose,6)+dot(29+n*302/12,153,6,gold,navy)+track(1,n,12),
      '当初借 '+a+' 本，'+(a>3?'多借 1 本。':'未超借出数量。')+'过了 '+n+' 天，拿来 '+b+' 本，计入 '+back+' 本。'+(left?n>=7?'到期仍欠 '+left+' 本。':'还有 '+(7-n)+' 天到期，尚有 '+left+' 本。':'所借书都已还，是否按期另核归还时间。')];
  }];
  const openDay=()=>['根据模拟法院开放日的签到和学习记录编写简报。用参观和申请数据推算能参加练习的人数上限。切换活动图与文书图，检查能否从参观人数推断案件数。',[R('登记参观',2,12,9,'人'),R('申请练习',0,12,6,'人'),C('证据',['活动图','角色练习','裁判材料另查'])],([n,d,k])=>{
    const u=Math.min(n,d);
    return [head(['参观签到','角色练习','另查文书'][k],ice)+
      path('M12 70L79 39L146 70Z',slate)+rect(20,71,118,65,paper,1)+repeat(5,j=>rect(28+22*j,73,15,64,sky,2,slate))+
      rect(12,133,135,10,slate,2)+(k===2?pageIcon(252,92,'未附文书',peach):
        repeat(n,j=>tap(1,j+1,young(180+44*(j%4),68+33*Math.floor(j/4),.55,k&&j<u?teal:slate))))+
      words(249,157,'参观 '+n+' · 最多 '+u+' 人练习',198)+track(0,n-2,10),
      '签到 '+n+' 人，申请 '+d+' 人，登记人员中最多 '+u+' 人练习。'+['参观属于普法活动。','实际掌握还要核对练习表现。','缺少案件文书，不能推断裁判次数。'][k]];
  }];
  const flightArchive=q=>['翻到教材中不同航天记录。点一处位置看谁在这里，再打开附注。图上只有记录所支持的主体才会出现。图示不按距离、比例或任务年代排布。',[R('查阅记录',1,3,q?1:2,'项'),C('定位',['地面','轨道','舱外或远方'],1),C('资料',['只读名称','打开任务说明'],1)],([n,k,h])=>{
    const pages=q?['神舟一号','首次载人飞行','神舟七号']:['地面协作','火星探测','载人飞行'],
      things=q?[['地面团队','无人飞船','未载人'],['地面团队','航天员在舱内','未说明出舱'],['地面团队','载人飞船','航天员出舱']]:
        [['共享观测记录','未说明','未说明'],['地面团队','探测器','火星车到达'],['地面团队','航天员在舱内','未说明出舱']],
      msg=things[n-1][k],personInOrbit=q?n>1:n===3;
    return [board(navy)+repeat(49,j=>dot((j*113)%355,(j*79)%165,1,sea))+tag(180,20,pages[n-1],262,ocean,paper)+
      dot(46,94,45,deep,sky,2)+path('M23 62L52 71L53 105L27 112Z',leaf)+
      (h?young(49,101,.64,orange):'')+
      (h&&(q||n!==1)?rect(138,70,84,48,sky,20,slate,2)+rect(147,79,66,30,night,12)+
        (personInOrbit?young(183,102,.44,orange):dot(178,92,6,mint)):'')+
      (h&&q&&n===3?line(217,98,277,102,sea,1.4)+rect(270,79,21,25,paper,4)+line(278,102,272,113,paper,7)+line(286,102,292,113,paper,7)+dot(281,72,13,night,paper,4):h&&!q&&n===2?dot(302,91,40,clay)+rect(282,80,40,13,sand,2,night)+line(292,80,292,65,paper,2)+rect(289,61,14,7,ice,2)+repeat(3,j=>bead(286+15*j,96,5,slate)):'')+
      repeat(3,j=>tap(1,j,tag(57+122*j,142,k===j&&h?msg:['地面','轨道','舱外或远方'][j],112,j===k?gold:sky)))+lineSteps(3,n,0),
      pages[n-1]+'，查看'+['地面','轨道','舱外或远方'][k]+'。'+(h?msg+'。只按这一记录填写，不能把设备抵达说成人员抵达。':'需看任务详情，不能只凭任务名填写。')];
  }];
  const contextBadge=()=>['修改一张校园板报。选提醒对象和要采取的动作，再开关出处和案例姓名占位。预览时核对读者能否直接照做，展示中有没有不必要的标识。',[C('对象',['未注明','图书角读者']),C('行动',['注意保护','遮住借阅姓名'],1),C('资料出处',['未写','附班级约定'],1),C('个案标识',['匿名','留姓名占位'],1)],([a,b,c,d])=>{
    const flags=[a,b,c,1-d];
    return [head('板报预览 · 已落实 '+sum(flags)+' / 4',snow)+rect(18,45,324,114,forest,4,earth,5)+
      repeat(4,j=>tap(j,1-[a,b,c,d][j],tag(98+164*(j%2),77+47*Math.floor(j/2),
        [a?'图书角读者':'谁来看？',b?'遮住借阅姓名':'注意保护',c?'据班级约定':'出处待补',d?'姓名 ◇':'匿名案例'][j],145,flags[j]?mint:peach)))+
      words(180,185,'点板报上的文字试改',260),
      (a?'有读者。':'读者待补。')+(b?'有具体动作。':'还要说怎么做。')+(c?'已列出处。':'请补出处。')+(d?'姓名不是示例所需。':'已做匿名处理。')];
  }];
  const council=()=>['安排一次 20 分钟的模拟班会。给读方案、讨论分配时间，剩余时间用于表决。再改动要比较的服务方案，看看程序是否跟着改变。',[R('介绍方案',1,10,4,'分'),R('分组讨论',3,15,10,'分'),C('甲方案',['旧书角','旧书箱']),C('乙方案',['绘本架','交换摊'])],([a,b,c,d])=>{
    const rest=20-a-b,items=[a,b,Math.max(0,rest)],full=Math.max(20,a+b);
    return [head('程序 · '+(rest<=0?'没有留出表决时间':'可表决 '+rest+' 分钟'),ice)+repeat(3,j=>{
      const x=15+330*sum(items.slice(0,j))/full;
      return rect(x,48,330*items[j]/full,19,[teal,plum,orange][j],2)+words(61+118*j,88,['介绍','讨论','表决'][j]+' '+items[j],111);
    })+repeat(2,j=>tap(2+j,1-[c,d][j],tag(89+182*j,128,j?d?'乙 交换摊':'乙 绘本架':c?'甲 旧书箱':'甲 旧书角',158,j?wash:mint)))+
      track(1,b-3,12),
      '介绍 '+a+' 分，讨论 '+b+' 分。'+(rest>0?'还能表决 '+rest+' 分。':'需压缩前两项，留出表决时间。')+'比较'+(c?'旧书箱':'旧书角')+'与'+(d?'交换摊':'绘本架')+'，改变方案并不自动改变议程。'];
  }];
  const nearRange=()=>['用一把纸尺检查数量说法。标出“近百”和“四十余”的参照位置，移动一个假设的数，再试把原话写成精确整数。图中刻度是转述练习，不是新增史实。',[C('教材措辞',['近百条江河','四十余座高山']),R('偏离参照数',-8,8,3,'个'),C('展签',['保留原词','填精确数'])],([i,d,h])=>{
    const ref=i?40:100,point=ref+d;
    return [head((i?'四十余座高山':'近百条江河')+' · 参照数 '+ref,ice)+
      (i?repeat(4,j=>peak(66+j*73,105,.84,j%2?teal:forest)):
        repeat(3,j=>path('M5 '+(61+j*16)+'q44 -22 88 0t88 0t88 0t88 0','none',j===1?blue:water,8)))+
      repeat(17,j=>tap(1,j-8,line(29+j*302/16,122,29+j*302/16,j===8?145:134,slate,2)))+
      dot(180+d*302/16,122,6,h?rose:teal)+words(180,158,h?'展签写成 '+point:'保留数量范围',253)+track(1,d+8,16),
      '假设数 '+point+'。'+(i?d>0?'在四十以上。':'与“余”不符。':'“近百”只表示大约数量，不规定精确上下限。')+
      (h?'不能只凭原句填精确数。':'保留原话，更适合说明途中困难。')];
  }];
  register([
    ["civics.civic-poster-revision","把守法主题板报改成读者能照着做的提示","制作宣传板报时，可以先确定要提醒谁、在什么地方、做什么。引用材料时标明出处，使用生活例子时注意保护当事人的个人信息。",'contextBadge','板报'],
    ["civics.constitution-map","从根本法的地位读懂单元导图","单元开篇交代宪法的地位。读图时把根本制度、国家任务和具体事务分开。",'briefing','宪法单元导图',['宪法地位','根本事项','读书节'],['国家根本法','制度和任务','校内活动'],['根本地位','规定什么','具体安排'],['地位从根本法理解','制度和任务属于根本事项','学校日程另查通知'],2],
    ["civics.court-open-day","区别法院开放日的普法活动与具体审判","法院可以通过开放日帮助公众认识司法工作。分析活动时应分清学习目标、参与情况与审判职能。",'openDay','讲解'],
    ["civics.distinguish-court-judgment-and-procuratorial-action","用起诉书和裁判文书区分检察权与审判权","人民检察院依法行使检察权，人民法院依法行使审判权。公诉案件中的起诉书表明指控，判决书记载法院裁判。",'briefing','课堂阅读·公诉材料',['检察院','法院','旁听笔记'],['起诉书','判决书','学习摘记'],['指控','裁判','个人记录'],['起诉书说明指控内容','判决书记载法院裁判','摘记说明学习内容'],1],
    ["civics.document-event-tags","按文件类型标明会议、提出和写入的关系","阅读会议相关资料时，应逐项核对会议名称、所用动词和对应文件，避免把提出、写入和后来回顾混为一谈。会议提出、正式文本写入与后来回顾各有时间和载体，说明指导思想的地位需核对正式文本。",'briefing','会议与文件',['会议报道','正式文本','回顾文章'],['提出','写入','回忆'],['当时提出','正式写入','后来回顾'],['会议报道需核实发言与日期','写入要查对应正式文本','回顾的写作时间另记'],2],
    ["civics.ownership-timeline","把所有制结构的形成放回不同历史阶段","读经济制度变迁材料时，区分社会主义改造阶段的任务与改革开放后所有制结构的发展。",'briefing','经济制度的阶段',['社会主义改造','改革开放后','企业报表'],['所有制变化','多种并存','产量变化'],['改造任务','结构发展','生产数量'],['追踪生产资料由谁所有','查各类所有制经济发展','数量不能单独说明所有制'],2],
    ["civics.theory-outline-functions","按作用区分理论内容概括和方法概括","整理理论框架时，主要内容与立场观点方法可以分栏标记。先读每组概括的功能说明，再记录具体条目。",'briefing','理论笔记的分层',['内容提要','方法提要','数字索引'],['总任务等','分析方法','数量目录'],['讲什么','怎么看','几项'],['总任务属于内容','系统分析问题体现方法','只记数量不能辨认含义'],2],
    ["civics.global-classroom-flight-milestones","在飞天大事记里区分人亲自到达和探测器到达","人类探索更广阔空间的历程中，有人亲自抵达的记录，也有探测器带回的信息。写图注时要说清谁或什么到达了哪里。共享观测资料、共同分析和人员亲自到达是不同的参与方式。介绍合作时应按任务记录分别说明各方贡献。",'flightArchive',0],
    ["civics.space-milestone-target","分清无人飞行和航天员首次太空漫步","本页按不同任务介绍神舟一号与神舟七号的航天成果。把无人飞行、首次载人飞行和航天员出舱分别标注，能用具体成果说明航天技术的进步。",'flightArchive',1],
    ["civics.pair-a-shared-benefit-with-what-the-user-owes","说清同一件事中自己能做什么、应当做什么","先看谁在使用物品，再找这个人应当遵守的约定。能使用物品和按约归还可以同时成立。",'library','借书'],
    ["civics.fivefour4-class-distinguish-a-meeting-agenda-from-a-proposal-for-choice","分别写清会议怎样进行和班会要比较的方案","保留两类信息能使同学理解如何开会和可以评价什么。",'council','班会'],
    ["civics.journey-number-words","用近和余保留长征材料中的数量范围","本页用江河和高山的数量说明长征途中面临的困难。翻越高山、跨越江河的记录可以说明途中困难。讲述长征精神时应保留原有数量范围，再结合持续行动说明坚持的意义。",'nearRange','数量']
  ],{contextBadge,briefing,openDay,flightArchive,library,council,nearRange});

  const facility=(name,actors,counts,kind,q)=>['调阅一组模拟'+name+'记录。点参与者核对分工，拖到不同阶段查看可用情况。再切换实地复查，看看提出、登记、办理和实际可用能否互相替代。',[R('记录阶段',1,4,q,'步'),C('主体',actors,1),C('实地复查',['还不能用','已经可用'],1),C('人数记录',['没附','附本次人数'],1)],([n,j,k,h])=>{
    const complete=n===4&&k,seen=n===4,total=counts,roles=['反映需要','协调登记','具体办理','使用复查'],
      image=kind===0?house(217,100,1.68):kind===1?bus(215,89,1.1):kind===2?rect(175,56,80,43,ivory,2,earth)+
      line(183,72,247,72,slate)+line(183,83,238,83,slate):factory(216,91,1.17);
    return [head(name+' · '+roles[n-1]+(n===4?'':' · 模拟复查'),ice)+rect(0,97,360,23,grass,1)+
      fade(n>2?1:.36,image)+
      (seen?'':tag(280,61,(k?'可用':'不可用')+(h?' · 附人数':' · 不计数'),146,h?mint:peach))+(complete&&h?repeat(Math.min(total,6),v=>young(272+14*v,108,.44,v%2?plum:teal)):seen?tick(287,78,!!k):'')+
      repeat(3,v=>tap(1,v,fade(v===j?1:.44,young(33+49*v,103,.96,[teal,blue,orange][v]))))+
      lineSet(actors,j,1,140)+lineSteps(4,n,0),
      '第 '+n+' 步，'+roles[n-1]+'。'+actors[j]+'在这里负责'+[roles[0]+'和复查',roles[1],roles[2]][j]+'。设复查'+(k?'可用':'未恢复')+'，'+(h?'有本次人数记录。':'未附人数。')+
      (complete?h?'本次有 '+total+' 人使用，不能推及所有人。':'看出已经可用，不能确定人数。':seen?'已办理仍需跟进。':'还不能报告实际效果。')];
  }];
  const useSeats=(name,role,cause,restore,kind,q)=>[(name==='读书角'?'我梦想让堆满纸箱的角落成为小伙伴们的读书角。':name==='图书架'?'管理员刚理好图书架，想让同学一直都能借到书。':'')+'一处'+name+'有 6 个位置。先看'+cause+'占去几个，再看使用者能否恢复位置。点下方的人可以改变到场人数。本例只统计此处的可用位置。',[R('需要使用',1,8,q,'人'),R('受影响位置',0,6,3,'个'),C('后续行动',['保持原状',restore]),C('查看',['占用位置','使用者'])],([n,b,r,k])=>{
    const free=6-(r?0:b),wait=Math.max(0,n-free);
    return [head(name+' · '+(k?'等候 '+wait+' 人':'可用 '+free+' 个'),ice)+repeat(6,j=>{
      const x=37+j*57,broken=j>=free;
      return tap(1,6-j,rect(x-25,44,51,50,paper,4,sea)+
        (kind===0?rect(x-22,76,44,9,rock,2)+rect(x-17,83,5,8,earth)+rect(x+13,83,5,8,earth):
          kind===1?dot(x-10,74,8,paper,slate,2)+dot(x+11,74,8,paper,slate,2)+path('M'+(x-10)+' 74l7 -15 14 15','none',teal,2.7):
            repeat(3,i=>rect(x-16+11*i,52+i*4,9,32-i*4,[teal,plum,clay][i],2)))+
        (broken?rect(x-19,51,38,35,amber,4,earth)+line(x,52,x,84,ivory,2):''));
    })+repeat(8,j=>tap(0,j+1,fade(j<n?1:.2,young(28+43*j,143,.68,j<free?teal:rose))))+track(1,b,6),
      role+'来了 '+n+' 人。'+cause+'原占 '+b+' 个位置。'+(r?restore+'后。':'保持原状。')+(k?'有 '+wait+' 人暂时用不到。':'可用 '+free+' 个位置。')+(name==='读书角'?'腾出位置能让想读书的伙伴受益。':name==='图书架'?'用完放回原位，让下一位同学也能找到书。':'设施需要大家一起维护。')];
  }];
  const yearGrid=q=>['沿横排看同一时期的选择，再沿同一列对照过去和现在。图中是两个家庭、两次活动的模拟资料，开启跨地联系后看是否出现交流记录。',[C('对比',['看同一年','看同一家'],q),C('选取',['第一组','第二组'],1),C('档案',['本地活动','加国际视频记录'],q?0:1)],([k,a,h])=>{
    const data=[['社区来信','电话联络'],['网络留言',h?'国际视频':'社区面谈']];
    return [head(k?'同一家庭的前后变化':'同一时期的不同方式',ice)+
      repeat(4,j=>{
        const i=Math.floor(j/2),t=j%2,hit=(k?t:i)===a,x=90+180*t,y=66+i*58;
        return tap(1,k?t:i,panel(x,y,label(t)+'家 · '+(i?'现在':'从前'),data[i][t],hit,157));
      })+tag(179,177,h?'含一份跨国交流记录':'只有本地资料',258,h?mint:peach),
      (k?label(a)+'家的前后记录。':a?'看现在的两家。':'看从前的两家。')+['同一时期的选择可以不同。','同一家庭可看出方式变化。'][k]+
      (h?'只有乙家现在的国际视频记录支持跨国互动。':'这些本地记录不能说明国际影响。')];
  }];
  const pingPong=(x,y)=>place(x,y,rect(-22,-21,44,22,teal,1,paper)+line(0,-25,0,-1,paper)+dot(9,-18,4,gold)+line(-18,1,-18,11,slate,3)+line(18,1,18,11,slate,3));
  const places=(name,sites,jobs,icons,start,q)=>['在'+name+'示意图上点一个地点，再拖动脚步。不同地点里能看到哪些活动？把人物的目标换掉，看看走到哪一处才有对应线索。路线只用于本题。',[R('行进位置',0,6,start,'格'),C('活动',jobs,q),C('入口',['从左进','从右进']),C('图层',['地点','活动'],1)],([p,i,h,k])=>{
    const step=h?6-p:p,index=step%2?((step-1)/2):-1,mapx=m=>30+m*50,dist=abs(1+2*i-step);
    return [head(name+' · '+jobs[i],ice)+rect(0,93,360,63,grass,0)+
      repeat(3,j=>{
        const x=80+100*j,pic=icons[j];
        return tap(0,h?5-j*2:1+2*j,rect(x-46,40,92,71,index===j?mint:paper,6)+
          (pic==='花'?place(x,78,sprig(0,0,1),.53)+flowerHead(x,53,.44,peach):pic==='球'?pingPong(x,74):pic==='书'?books(x,73,4,1.02):pic==='画'?place(x,64,sourceIcon(0,0,'画'),.66):pic==='车'?bus(x,78,.79):
          pic==='说'?young(x-11,75,.58)+young(x+14,75,.58,plum):pic==='树'?tree(x,80,.99):house(x,77,1.03))+
          words(x,100,k?jobs[j]:sites[j],84));
      })+line(30,145,330,145,paper,8)+repeat(7,j=>tap(0,h?6-j:j,dot(mapx(j),145,6,slate)))+
      young(mapx(step),141,.62,orange)+lineSteps(7,p,0,0),
      (h?'从右进':'从左进')+'，走了 '+p+' 格，'+(index<0?'还在路上。':'在'+sites[index]+'。')+
      '要找'+jobs[i]+'，'+(dist?'还差 '+dist+' 格，在'+(1+2*i>step?'右边。':'左边。'):'已到相应地点。')+(k?'按活动内容判断。':'用地名定位。')];
  }];
  const landmark=()=>['移动讲解员，按图例看三处地标。再打开一份活动记录，看建筑、馆藏或纪念活动能说明什么。图标为识别示意，排列不表示实际街道方位。',[R('讲解员站点',1,3,2,'站'),C('展板',['活动','建筑与资料']),C('讲解对象',['大会堂','纪念碑','故宫'],2)],([n,k,i])=>{
    const names=['人民大会堂','人民英雄纪念碑','故宫博物院'],tasks=['参加会议','缅怀先烈','看建筑和馆藏'],sources=['会议记录','纪念活动','馆藏介绍'];
    return [head('北京 · '+names[n-1],ice)+rect(0,114,360,42,sand,0)+
      repeat(3,j=>tap(0,j+1,place(63+117*j,112,(j===1?rect(-8,-66,16,65,ivory,1,slate)+rect(-21,-9,42,9,slate):
        rect(-46,-37,92,36,j?red:ivory,2)+repeat(5,t=>rect(-36+17*t,-38,5,36,paper,1))+
          path('M-51 -36L-35 -50H34L51 -36Z',j?gold:slate))+
        tag(0,26,k?sources[j]:tasks[j],109,i===j?mint:paper))))+
      young(40+117*(n-1),110,.61,blue)+lineSteps(3,n,0),
      '讲解对象是'+names[i]+'。停在'+names[n-1]+'，'+(k?'资料是'+sources[n-1]:'活动是'+tasks[n-1])+'。'+(n===i+1?'地标与讲解对象一致。':'换站再看。')];
  }];
  register([
    ["civics.coordination-and-roles","从公共事项报道提取统筹和落实的不同主体","综合项目中确定方向、协调各方与具体办理属于不同工作。读报道时要找准每个动作的主语和对象。",'facility','老街服务点',['居民','协调组','办理组'],5,0,2],
    ["civics.respond-to-public-needs","按群众意见、政策回应和后续反馈整理材料","梳理民生举措，可以从原来的困难出发，核对政策回应了什么，再看群众使用后的反馈是否带来了改进。",'facility','就业信息栏',['求职者','联络处','服务站'],6,2,3],
    ["civics.update-a-shared-facility-record-only-when-evidence-shows-the-function-returned","按最新观察区分设施已登记和功能已恢复","本页从观察设施现状、写建议到反映损坏，明确需要后续维护回应。",'facility','公园展板',['参观者','服务台','维修组'],4,2,2],
    ["civics.identify-the-beneficiary-and-change-in-a-livelihood-case","从民生案例说清哪一群人的生活有了什么改善","缩短通学时间、获得稳定住处等都可以是民生改善的证据。说明变化时写清对象和时间，单个受益者的经历只能直接说明这个案例。",'facility','山村教学点',['学生','协调组','建设组'],5,0,4],
    ["civics.trace-how-facility-damage-blocks-other-users-tasks","由设施受损具体说明哪些人无法完成原来的事","设施受损的对话和阅读情境要求理解损害最终影响公共使用者。",'useSeats','自行车棚','骑车同学','纸箱','挪走纸箱',1,6],
    ["civics.pep-eight-upper-public-life","用共享利益和共同维护解释社会生活的公共性","公共空间的使用者和管理者可以用不同方式维护共同利益。",'useSeats','共享长椅','休息的人','杂物','清走杂物',0,5],
    ["civics.keep-a-campus-workers-completed-work-useful","让校园工作人员做好的事继续有用","第48页指出校园其他工作人员的劳动，并设感谢卡活动。题目辨别感谢与日常维护能怎样对应。",'useSeats','图书架','借书同学','杂物','整理书架',2,4],
    ["civics.identify-who-benefits-from-a-shared-dream","从一个梦想里找出能一起受益的人","读到一种愿望，可以追问它要解决什么事，以及谁的日常生活会因此更方便。用人物希望做的事来解释两者的关系。",'useSeats','读书角','阅读的孩子','纸箱','腾出座位',0,7],
    ["civics.dimensions-of-significance","按讨论范围区分生活体验与国际影响","讨论时代意义时，身边体验、国家发展和国际交流提供的证据范围不同，结论应与所用材料的范围一致。",'yearGrid',0],
    ["civics.pep-eight-upper-variety","从同一时点的多样选择与前后变化认识社会生活","家庭联系的需要相同，沟通方式随时间发生变化。",'yearGrid',1],
    ["civics.describe-a-shared-school-corner-by-what-people-can-do-there","介绍校园一角时用可见特点说明大家能做的事","本页描写校园各处与学生的校园生活，邀请学生用观察介绍喜欢的校园一角。",'places','校园',['花坛','球台','阅读室'],['赏花','打球','借书'],['花','球','书'],1,1],
    ["civics.introduce-a-campus-corner-with-location-and-shared-use","用位置和大家的活动介绍校园一角","第55页用花坛、乒乓球台区和教室三例介绍学生与场所的关系，鼓励为喜爱的校园一角命名。介绍场地还要了解同伴需要，给出容易找到的路线和可以加入的任务。",'places','兴趣小组',['花坛','球台','教室'],['看花','练球','画图'],['花','球','画'],3,0],
    ["civics.pep-eight-upper-domains","从一日活动辨认社会生活的不同场景","打球为锻炼，议事为参与公共事务，地点无法代替活动内容。",'places','社区一日',['活动室','运动场','车站'],['议事','锻炼','乘车'],['说','球','车'],3,0],
    ["civics.trace-public-places-in-a-day-story-by-shared-use","在一天的故事里按公共用途找出经过的场所","从人物当天的活动说出公共场所，并结合多人在该处共同活动的特点判断。",'places','一天的路程',['公园','图书馆','站台'],['散步','读书','候车'],['树','书','车'],5,1],
    ["civics.capital-landmark-purpose","把首都北京的一处地方和它的用处连起来","课文介绍了天安门广场、人民大会堂、人民英雄纪念碑和故宫博物院。介绍故宫博物院时，可以从建筑和馆藏两方面说明人们怎样了解和珍惜传统文化。",'landmark','北京']
  ],{facility,useSeats,yearGrid,places,landmark});

  const weather=(rain=true)=>board(sky)+(rain?cloud(207,40,.8,slate)+repeat(47,j=>line(15+j*59%324,52+j*73%93,12+j*59%324,59+j*73%93,blue,1.5)):dot(295,55,15,gold)+cloud(59,60,.93))+
    rect(0,141,360,59,grass,0);
  const rainyDay=q=>['班级相约'+(q?'去球场活动。拖动下雨的时段，换到还能一起玩的地点。':'参加活动。点换衣物和场地，看看装备能否满足这两项需要。')+'模拟规则是露天活动遇雨先暂停，室内场地需要空出来。',[R('降雨时段',0,3,q?2:1,'段'),C('选时段',['上午','中午','下午'],q?1:2),C('场地',['露天','室内']),C('准备',q?['室内已约满','室内可用']:['穿正装','穿运动装'])],([r,t,i,h])=>{
    const rain=r===t+1,open=q?i?h:!rain:i||!rain;
    return [weather(rain)+tag(144,20,(rain?'有雨':'无雨')+' · '+(i?'室内':'球场'),242,ocean,paper)+
      tap(2,0,pingPong(80,129))+
      tap(2,1,rect(209,61,142,87,paper,3,earth)+path('M204 61L279 43L354 61Z',clay)+pingPong(316,132))+
      young(i?245:119,135,1.1,h?teal:plum)+tap(3,1-h,tag(140,64,q?h?'可进馆':'已约满':h?'运动装':'正装',93,ivory))+
      lineSet(['上午','中午','下午'],t,1,179),
      (r?'第 '+r+' 段下雨。':'全天无雨。')+'选择第 '+(t+1)+' 段，'+(i?'室内。':'露天。')+(q?h?'室内可用。':'室内已约满。':h?'衣着便于运动。':'正装活动不方便。')+
      (!open?i?'另找空闲时段。':'换地点或等雨停。':q||h?'本组条件允许活动。':'还要换合适的衣服。')];
  }];
  const ant=(x,y,s=1)=>place(x,y,repeat(3,j=>place(0,0,path('M-5 -8L0 0L-5 8','none',earth,1.1),1,22*j-22))+
    oval(-5,0,5,3.8,earth)+dot(1,0,3,earth)+dot(7,0,3.7,earth)+path('M8 -2L11 -7M9 0L15 -2','none',earth,1.1),s);
  const fieldNotes=q=>['翻开三次模拟记录。'+(q?'看同一株植物有没有长出新叶子。改变每次的观察位置，检查能否拿来比较。':'蚂蚁在移动，天上有云。点开后来的天气资料，看看先前的想法与记录是否相同。一次相合不能用来预报。'),[R('观察次序',1,3,2,'次'),C('记录',q?['同一株','换一株']:['只看眼前','查稍后记录']),C('另份资料',q?['原图','放大看叶']:['稍后有雨','稍后无雨'])],([n,k,h])=>{
    const leaves=k?5-n:n;
    return [weather(!q&&k&&!h)+tag(135,21,q?'第 '+n+' 次 · '+(k?'另一株':'原株'):k?'稍后天气 · '+(h?'无雨':'有雨'):'先观察，再猜想',238,ocean,paper)+
      (q?place(96,138,sprig(0,0,leaves),1)+tap(2,1-h,rect(191,54,132,81,paper,8,teal)+leafBlade(262,126,h?1.15:.72,5)):
        cloud(89,72,n*.3+.35,sea)+repeat(3,j=>ant(22+29*n+49*j,123+j%2*10,1.07))+
        tap(1,1-k,tag(264,90,k?h?'没有下雨':'记录有雨':'会下雨吗',128,h?paper:ivory)))+
      words(179,156,q?(h?'局部':'全图')+' · '+leaves+' 片侧叶':'第 '+n+' 页 · '+(k?'回查':'还没查'),245)+lineSteps(3,n,0),
      '第 '+n+' 次。'+(q?(h?'看放大图。':'看原图。')+'数到 '+leaves+' 片侧叶。'+(k?'换了植株，不能直接推断原株变化。':'继续记录这一株。'):
      (k?'回看天气附件。':'眼前只能记录云和蚂蚁。')+'把稍后天气设为'+(h?'无雨':'有雨')+'，不能把猜想写成眼前事实。')];
  }];
  const season=()=>['翻看池塘和天空的两幅季节图，拖动观察窗数一数发现了什么。再点选想记录的乐趣，看看心情和自然线索各来自哪里。',[C('季节',['春','秋']),R('观察范围',1,5,3,'格'),C('感受',['喜欢数一数','想画下来'])],([i,n,k])=>{
    return [board(sky)+rect(0,114,360,86,water,1)+tree(35,123,1.7)+
      repeat(5,j=>tap(1,j+1,fade(j<n?1:.21,i?
        path('M'+(61+j*60)+' '+(82+abs(j-2)*13)+'q10 -14 19 0q10 -14 19 0','none',night,3):
        place(73+j*60,135+j%2*15,oval(0,0,7,5,ink)+path('M-4 0Q-17 3 -22 -5','none',ink,2),1,-26))))+
      tag(166,28,(i?'秋天 · 雁群':'春天 · 蝌蚪')+' · '+(k?'想画':'想数'),260,ivory)+track(1,n-1,4),
      (i?'秋天看雁群':'春天看蝌蚪')+'，窗口中有 '+n+' 只。'+(k?'我想把它们画下来。':'数一数让我开心。')];
  }];
  const entryMat=(object,cause,fix,unit,q)=>['这组'+object+'试用记录里，每遇到一次'+cause+'就记一个标记。点击前后两张图可以切换实物和问题记录。改变问题数和可能改善的次数，再换外观设计。比较前后仍有几个问题。数字为课堂示例。',[R('原来有',1,8,q,'次'),R('可改善',0,6,3,'次'),C('选用改动',['只改外观',fix],1),C('复查',['看外观','看原问题'],1)],([n,m,t,k])=>{
    const rest=n-(t?Math.min(m,n):0);
    return [head(object+' · '+(t?fix:'换花纹'),ice)+repeat(2,j=>{
      const x=14+174*j,note=j?'改后':'改前',v=j?rest:n;
      const fixed=j&&t,pattern=j&&!t;
      const sketch=()=>place(x+79,83,(object==='进门处'?
          rect(-53,-32,106,65,ivory,2,slate)+rect(-22,-30,44,45,earth,1)+dot(13,-12,3,sand)+
          (fixed?rect(-33,13,66,16,teal,3)+repeat(6,i=>line(-26+i*10,16,-26+i*10,27,mint,2)):drop(-13,19,.62)+drop(14,24,.66)):
          object==='便携杯'?rect(-18,-22,36,53,water,4,slate,2)+rect(-20,-25,40,7,slate,2)+
          (fixed?rect(-23,-30,46,10,teal,3)+line(-17,-16,17,-16,orange,3):drop(28,-12,.7)+drop(33,12,.85)):
          rect(-47,-16,94,49,sand,4,earth)+repeat(4,i=>rect(-35+19*i,-12,13,36,[clay,teal][i%2],2))+
          (object==='整理盒'?(fixed?repeat(3,i=>line(-19+19*i,-24,-19+19*i,28,plum,3)):''):
            (fixed?rect(-53,-24,106,11,teal,4):drop(15,-25,.73)+drop(-12,-27,.58))))+
          (pattern?flowerHead(0,3,.76,peach):''));
      return tap(3,1-k,rect(x,44,159,79,j&&t?mint:paper,6,j?teal:slate,1.4)+
        (k?repeat(v,z=>unit==='水'?drop(x+21+39*(z%4),65+35*Math.floor(z/4),.8):rect(x+14+39*(z%4),54+34*Math.floor(z/4),16,24,z%2?plum:clay,3)):sketch())+
        words(x+79,146,note+(k?' '+v+' 次':j?t?' · 新功能':' · 新花纹':' · 原样'),139));
    })+lineSteps(7,m,1,0),
      '原来'+cause+' '+n+' 次，设功能最多改善 '+m+' 次。'+(t?fix:'只改外观')+'。'+(k?'还记录 '+rest+' 次，减少 '+(n-rest)+' 次。':'看外观不足以判断功能，换到原问题。')];
  }];
  const noise=q=>['教室里有人'+(q?'想热闹地玩桌面游戏，旁边有人读书。':'拖凳子或关门。')+'拖动距离，再改变声源处的动作。弧线只表示图中的声音线索，没有音频，不测量分贝。',[C('声源',q?['拍桌玩','敲桌玩']:['拖凳子','门碰框']),R('与读书处距离',1,5,3,'格'),C('做法',q?['照旧','改成无声游戏']:['照旧','轻拿轻放'])],([i,n,h])=>{
    const x=146+n*34,v=h?q?0:1:i?5:4;
    return [head((q?i?'敲桌':'拍桌':i?'门碰框':'拖凳子')+' · '+(h?'换做法':'照旧'),ice)+rect(0,132,360,26,grass)+
      (q?rect(24,87,67,12,clay)+line(35,99,35,134,earth,5)+line(81,99,81,134,earth,5)+young(56,89,.88,plum):
      i?rect(17,46,67,88,earth,2)+rect(22,50,h?45:58,82,sand,2)+dot(h?61:74,96,4,slate):
      place(52,h?105:122,rect(-21,-17,42,11,clay)+line(-17,-9,-17,12,earth,4)+line(17,-9,17,12,earth,4)+line(-20,-17,-20,-56,earth,5)))+
      tap(2,1-h,repeat(v,z=>path('M'+(97+13*z)+' 76q21 18 0 39','none',rose,2.3)))+
      young(x,129,1.13,blue)+rect(x-21,98,42,22,ivory,2,earth)+line(x,98,x,120,earth,1.1)+lineSteps(5,n,1),
      [q?'拍桌玩':'拖凳子',q?'敲桌玩':'门碰框'][i]+'，相隔 '+n+' 格，'+(h?q?'换成安静的玩法。':i?'扶着门轻轻关。':'轻轻抬起再放下。':'发声动作未改。')+'从声源处改变，更照顾旁边的人。'];
  }];
  const jointWork=q=>['两人一起完成一幅小花图。'+(q?'伙伴没看清画花心这一步。先示范，再给伙伴自己试一次。':'先看看伙伴已经画好哪里，再点一下补完剩下的部分。')+'下方能切换由谁完成最后一笔。',[C('已有部分',['画好花瓣','画好花心']),C('补画',['只画花瓣','只画花心']),C('最后一笔',['自己画','伙伴试画'],q?0:1),C('示范',['未示范','已示范'],1)],([a,b,c,h])=>{
    const flower=(x,y,p,t)=>place(x,y,(p?repeat(6,j=>place(0,0,oval(0,-21,12,19,peach,clay,1.6),1,j*60)):dot(0,0,32,'none',sea))+(t?bead(0,0,12,gold,earth):''));
    return [head((h?'看过示范':'还没示范')+' · '+(c?'伙伴试画':'自己画'),ice)+
      tap(0,1-a,flower(79,92,!a,a))+arrow(134,95,205,95)+tap(1,1-b,flower(267,92,!a||!b,a||b))+
      young(c?197:151,144,.63,c?plum:teal)+lineSet(['补花瓣','补花心'],b,1,174),
      '已有'+(a?'花心':'花瓣')+'，补'+(b?'花心':'花瓣')+'。'+(a===b?'画到已有部分了。':'两部分齐了。')+(h?'示范过。':'没示范。')+(c?'伙伴自己试了一次。':'还要让伙伴自己试。')];
  }];
  const startSignal=()=>['让三人看同一个信号。拨动格子，比较每人什么时候举牌。给看不见信号的同伴换个位置，再试一次。',[R('进度',1,5,3,'格'),C('约定',['第2格','第3格'],1),C('视线',['丙看不见','都能看见'])],([n,k,h])=>{
    const start=2+k,lit=n===start,total=lit?h?3:2:0;
    return [head('约好第 '+start+' 格举牌',ice)+repeat(5,j=>tap(0,j+1,dot(104+38*j,57,12,n===j+1?gold:paper,j+1===start?forest:sea,2)+words(104+38*j,62,j+1,21)))+
      repeat(3,j=>tap(2,1-h,young(67+j*109,143,1.1,j===2&&!h?slate:teal,j<total?17:0)+
        rect(81+j*109,j<total?91:126,22,17,j<total?gold:j===2&&!h?slate:mint,2,ink)))+lineSteps(5,n,0),
      '第 '+n+' 格。约好第 '+start+' 格，'+(h?'大家都看得到。':'丙没有看到。')+'举牌 '+total+' 人。'+(lit&&total<3?'让每位伙伴都能看见信号。':'一起看共同的信号。')];
  }];
  register([
    ["civics.clothes-for-occasion","根据活动和天气说明衣着选择","教材请同学联系不同场合选衣服，体会服装用途的多样。先确认活动、天气和家人需求，再整理自己能负责的物品，可以减少家人重复检查的负担。",'rainyDay',0],
    ["civics.sunny-second-plan","活动遇到变化时找出还可以做的事","单元开头的小伙伴们相约到户外活动。",'rainyDay',1],
    ["civics.clue-not-promise","把看到的自然现象与对天气的猜想分开","儿歌写了云和蚂蚁，还用上了表示猜测的词。可以安静地看蚂蚁的行动，记录看到的现象，把天气猜测留待核对。",'fieldNotes',0],
    ["civics.science-goal","从身边的好奇心开始学科学","学科学可以先留意每天看见的现象，再提出想弄懂的小问题，试着通过观察或查资料来了解。",'fieldNotes',1],
    ["civics.season-joy-detail","用一个季节里的自然变化讲自己的乐趣","童谣把蝌蚪和大雁排成的队伍写进春秋两季。",'season','春秋'],
    ["civics.home-small-idea","从家中遇到的不便提出可行的小点子","教材举出雨天门口放垫子等例子，说明孩子也能为家里出主意。",'entryMat','进门处','水脚印','加门垫','水',5],
    ["civics.link-a-product-change-to-the-need-it-addresses","把产品的改动和它要解决的不便对应起来","介绍工业产品的改进，要先说出使用者原先遇到的困难，再看新功能是否针对这个困难。",'entryMat','便携杯','杯口渗水','换密封盖','水',4],
    ["civics.test-a-small-design-against-an-everyday-need","用试用结果判断小设计有没有解决原来的不便","把装饰效果和实际用途分别观察。让真正会用它的人试试，用同一项任务看看做起来有什么不同。",'entryMat','整理盒','找错书','加分类格','书',6],
    ["civics.match-plastic-convenience-to-task","按具体用途解释塑料制品带来的方便","一种材料有多种特点。说明选择它的理由时，要把看得见的特点和使用时要解决的困难连起来。",'entryMat','塑料收纳箱','书被溅湿','加防水盖','水',3],
    ["civics.fair-fun-check","看看自己的快乐会不会让别人为难","快乐门诊部请大家想一想，有的事做起来开心，做得对吗？",'noise',1],
    ["civics.reduce-noise-at-its-source-in-a-shared-room","找出声音从哪里来，再让它轻一点","噪声有时来自凳脚拖地、东西碰桌面或门撞上门框。轻拿轻放、扶住门把等动作能从声音发出的地方解决问题。",'noise',0],
    ["civics.complete-a-classmates-contribution-with-a-different-needed-part","接着伙伴做过的一部分把事情做完整","第20页以同学互助和一起完成小作品展示团结友爱，支持观察贡献之间的配合。",'jointWork',0],
    ["civics.show-the-step-a-peer-needs-to-repeat-a-shared-method","示范伙伴没看清的一个步骤","先听清同伴问的是哪一步。面对面示范那一个动作，给同伴自己做一遍，再一起看看结果。",'jointWork',1],
    ["civics.use-one-shared-cue-to-coordinate-a-class-start","用大家看得懂的一个信号一起开始","第19页集体活动图强调共同节奏和步调配合。本题只读文字信号和卡片，不要求做动作。",'startSignal','信号']
  ],{rainyDay,fieldNotes,season,entryMat,noise,jointWork,startSignal});

  const books=(x,y,n,s=1)=>place(x,y,rect(-34,1,68,5,earth,1)+
    repeat(n,j=>rect(-29+j*10,j%2?-18:-23,9,j%2?19:24,[teal,plum,clay][j%3],1,ink,.7)),s);
  const findBook=q=>['在模拟图书馆从入口去找书。每查一排用 1 格时间，点亮目录即可直接查目标排。'+(q?'换一本借出的书，看共享屏怎样让下一位同学少跑一趟。':'换一个目标，看看有目录能省几次查找。')+'只计找书用时。',[R('目标书架',1,6,q?4:5,'排'),C('目录',['没开','已打开'],1),C('目标书',['在架','已借出'],q),C('用完屏幕',['保留占用','退出'],1)],([t,k,l,h])=>{
    const time=k?l?0:1:t;
    return [head('本次查找 '+time+' 排 · '+(h?'已退出':'仍占用'),ice)+
      repeat(6,j=>tap(0,j+1,rect(9+j*57,45,53,68,j+1===t?gold:paper,6)+books(35+j*57,80,j+1===t&&l?2:4,.73)+
        words(35+j*57,104,j+1,30)))+
      line(27,140,332,140,slate,2,'4 3')+tap(1,1-k,(k&&l?tag(176,142,'提示已借出，不去书架',229,peach):
        k?arrow(21,140,35+(t-1)*57,117,teal,3):repeat(t,j=>dot(35+j*57,140,6,teal))))+lineSteps(6,t,0),
      '目标在第 '+t+' 排，'+(l?'已借出。':'在架。')+(k?'查过目录。':'逐排查看。')+'比逐排查找少 '+(t-time)+' 格。'+(h?'屏幕留给下一位。':'下一位还不能用屏幕。')];
  }];
  const intake=()=>['还书箱里有几本书？先给它们登记，再让另一位同学把已登记的放回书架。先只增加上架名额，观察卡在哪一步。',[R('收到图书',1,6,5,'本'),R('登记名额',0,6,3,'本'),R('上架名额',0,6,4,'本')],([a,b,c])=>{
    const logged=Math.min(a,b),end=Math.min(logged,c),parts=[a-logged,logged-end,end];
    return [head('图书角 · 接力还书',ice)+repeat(3,j=>{
      const x=62+118*j;
      return rect(x-54,49,108,102,paper,7)+words(x,68,['还书箱','登记待上架','可借阅'][j],101)+books(x,109,parts[j],1.02)+
        words(x,137,parts[j]+' 本',93);
    })+repeat(2,j=>arrow(108+j*118,89,131+j*118,89,orange,2))+lineSteps(7,b,1,0),
      '收到 '+a+' 本，设登记 '+b+'、上架 '+c+' 本。实际已登记 '+logged+' 本，上架 '+end+' 本。'+(logged<a?'还要继续登记。':logged>end?'已有登记，仍需上架。':'本批已可借阅。')];
  }];
  const storyCircle=q=>['一场小小故事会。'+(q?'点图标看看谁已准备好材料，再轮到自己。':'一本书可以读给大家，也可以把故事演出来。')+'试着改变坐在旁边的同伴人数。',[R('身边同伴',1,5,q?2:4,'人'),C('准备',['没听清要求','已听清要求'],1),C('材料',['书没带来','带了书'],q?0:1),C('活动',['自己读','讲给大家','一起演'],1)],([n,a,b,k])=>{
    const ready=a&&b,total=ready&&k?n:0;
    return [head((a?'听清了':'再听一遍')+' · '+(b?'有书':'缺书'),ice)+
      tap(2,1-b,young(70,124,1.4,teal,ready&&k?21:0)+(b?books(43,119,1):tag(38,144,'找书',63,peach)))+
      repeat(n,j=>tap(0,j+1,young(133+44*j,115+(j%2)*16,.91,total?plum:slate,ready&&k===2?17:0)))+
      (total?arrow(98,69,116+n*37,69,teal):'')+words(216,155,['自己读','讲给大家','一起演'][k]+' · 同伴 '+n+' 人',231)+lineSteps(5,n,0),
      '有 '+n+' 位同伴。'+(a?'听清了要求。':'先听清要求。')+(b?'有书。':'还要准备书。')+['自己读。','准备分享。','准备合演。'][k]+(q?ready?'材料和要求都备好了。':'还有准备工作。':'本次能分享给 '+total+' 位同伴。')];
  }];
  const sportsLog=()=>['把进度拨到不同时间，看看什么时候只是在找球，什么时候已经在踢球。改一改开球时间，数数有几格真正动了起来。',[R('已过时间',1,6,3,'格'),R('准备时间',1,5,2,'格'),C('运动',['踢球','跳绳'])],([t,p,h])=>{
    const work=Math.max(0,t-p);
    return [head(work?h?'正在跳绳':'正在踢球':'正在准备',ice)+rect(0,126,360,39,grass,1)+
      young(169,work&&h?101:121,1.41,teal,work?14:0)+
      (h?oval(170,90,work?36:23,work?51:16,'none',rose,2.5):bead(197+work*22,118-work*8,13,ivory,ink))+
      repeat(6,j=>tap(0,j+1,tag(37+57*j,150,j>=t?'稍后':j<p?'准备':'运动',53,j>=t?fog:j<p?peach:mint)))+lineSteps(6,t,0),
      '过了 '+t+' 格。准备需要 '+p+' 格，实际'+(h?'跳绳':'踢球')+' '+work+' 格。'+(work?'已经开始运动。':'准备不能算已经运动。')];
  }];
  const toolIcon=(x,y,j,s=1)=>place(x,y,j===0?rect(-26,-6,51,13,sand,1,earth)+repeat(8,t=>line(-21+t*6,-5,-21+t*6,t%2?-1:2,earth,1.1)):
      j===1?rect(-24,-5,42,9,gold,1,earth)+path('M18 -5L28 0L18 4Z',earth):
      rect(-15,-17,30,32,teal,6,navy)+rect(-10,-4,20,13,mint,3),s,j<2?-16:0);
  const putAway=q=>['点图选一样东西，再从桌面、地上和收纳位置中挑一个。打开复查，看看下次还能不能在约定的位置找到。',[C('物品',['尺子','铅笔','书包'],q),C('放到',['桌面','地上','收纳处'],q),C('检查',['刚用完','下次来找'])],([i,k,h])=>{
    const places=['桌面','地上',i===2?'挂钩':'笔袋'];
    return [head(['画直线','写字','装书'][i]+' · '+(h?'下次来找':'刚用完'),ice)+rect(0,115,360,47,sand,0)+
      rect(16,85,92,12,clay)+line(27,96,27,124,earth,6)+line(98,96,98,124,earth,6)+
      (i===2?path('M274 42V74Q293 90 300 65','none',earth,5):rect(242,66,100,36,peach,6,earth))+
      repeat(3,j=>tap(1,j,tag(60+119*j,145,places[j],106,k===j?gold:paper)))+
      tap(0,(i+1)%3,toolIcon([59,177,291][k],[67,110,78][k],i,1.2))+
      (h?tick(316,46,k===2):'')+lineSet(['尺子','铅笔','书包'],i,0,182),
      ['尺子帮我画线。','铅笔帮我写字。','书包装好书本。'][i]+'放在'+places[k]+'。'+(h?k===2?'在约定位置找到了。':'没在约定位置找到。':'再看看有没有物品落下。')];
  }];
  const checkWork=q=>['每份小记录有 4 行。点一行查看是否漏做，再调整已经写过和已经检查的行数。遇到空行要自己补上。'+(q?'最后核对有没有漏写姓名栏。':'先找出漏了哪一步。'),[R('已经写到',0,4,3,'行'),R('检查到',0,4,2,'行'),C('姓名栏',['未标','已标'],q?0:1)],([n,h,k])=>{
    const missing=Math.max(0,h-n);
    return [head('查到 '+missing+' 个空行',ice)+
      rect(15,40,178,120,paper,5,slate)+repeat(4,j=>tap(1,j+1,rect(27,51+j*25,149,21,j<h?j<n?mint:peach:ice,3)+
        words(45,66+j*25,j+1,25)+(j<n?line(68,61+j*25,123+8*j,61+j*25,slate,1.8):'')+
        (j<h?tick(166,61+j*25,j<n,.68):'')))+
      tap(2,1-k,tag(271,70,k?'姓名已标':'姓名待补',139,k?mint:peach))+
      words(269,106,'已写 '+n+' 行',113)+words(269,136,'已查 '+h+' 行',113)+lineSteps(5,n,0,0),
      '写了 '+n+' 行，查过 '+h+' 行。发现 '+missing+' 行漏写。'+(h<4?'还要往下查。':'已查到底。')+(k?'姓名栏有标记。':'姓名栏空着。')];
  }];
  const reuse=()=>['家里还有几小块可以再用的布。试着把它们做成小袋，每个用两块。看看能做几个，还剩多少块。只计能继续使用的材料。',[R('旧布数量',1,10,7,'块'),R('需要小袋',1,5,3,'个'),C('方案',['都用新布','先用旧布'],1)],([n,d,k])=>{
    const made=k?Math.min(Math.floor(n/2),d):0;
    return [head('节俭小工坊 · 剩布 '+(n-2*made)+' 块',ice)+
      repeat(n,j=>tap(0,j+1,rect(18+j*33,49,28,32,j<2*made?teal:peach,3,earth)+line(23+j*33,57,41+j*33,57,ivory,2,'2 3')))+
      repeat(d,j=>tap(1,j+1,place(46+67*j,132,path('M-10 -16V-31Q0 -45 10 -31V-16','none',earth,3)+
        rect(-21,-21,42,36,j<made?teal:peach,5,earth)+words(0,1,j<made?'旧':'新',30,j<made?paper:ink))))+
      track(1,d-1,4),
      '旧布 '+n+' 块，做 '+d+' 个。'+(k?'先用旧布。':'全部用新布。')+'旧布做 '+made+' 个，还要用新布做 '+(d-made)+' 个，省下 '+2*made+' 块新布。'];
  }];
  register([
    ["civics.everyday-convenience","说明科技给一件日常小事带来的方便","介绍生活中的科技时，可以从原来怎样做、现在怎样做说起，找出解决了什么问题。",'findBook',0],
    ["civics.link-an-observed-device-use-to-a-specific-benefit-and-its-limits","把看得见的用品用法和它帮上的那件事写清","本页用一天中的观察把某种用品、它被使用的情境与生活便利连在一起。共享设备可以减少查找时间，用完恢复可用状态能让下一位同学也受益。",'findBook',1],
    ["civics.explain-how-different-jobs-complete-one-service","用互相衔接的工作解释一项日常服务","跟着一次借书、乘车或收件的经过，查明不同的人分别做了什么。指出其中一道工作缺少时，下一步会有什么困难。",'intake','登记'],
    ["civics.notice-readiness-in-everyday-actions","从做事的样子看出有没有准备好","准备好可以表现在听清要求、拿好材料、能轮到自己时开口。不同同学可以用适合自己的方式参与。衣服是否漂亮不能说明这些事情。",'storyCircle',1],
    ["civics.pep-one-lower-story-sharing","看懂一本书怎样让更多人听到故事","画中的孩子从收到书、和同学一起读，到讲给朋友听、把故事演出来，分享的形式在变化。",'storyCircle',0],
    ["civics.notice-active-part","分清参加锻炼和为锻炼做准备","图上的小朋友有的跳绳，有的踢球。准备器材是开始前的一步，记录完成情况要对照约定的活动内容。",'sportsLog','锻炼'],
    ["civics.pep-one-lower-useful-things","从物品帮过的忙说出怎样爱惜它","铅笔、书包、袜子在图中被当成小伙伴。先说它们给了什么帮助，再想用完后怎样对待它们。",'putAway',0],
    ["civics.put-belongings-back-where-the-next-use-begins","用完物品自己归位并检查","分类只决定放在哪里。每次用完归位、定时看看桌上和地上还有没有落下的物品，下次才找得到。",'putAway',1],
    ["civics.remove-a-repeat-check-with-a-reliable-classroom-submission","把交作业时可自行检查的一步做清楚","第47页用工整作业和同伴相处的例子讨论如何用行动体谅老师，并给学生留下自己可做到的记录栏。",'checkWork',1],
    ["civics.trace-a-careless-error-to-a-specific-missed-step","根据发生的事找出疏漏在哪一步","三个孩子回想自己看错题、当时太急、忘了检查，讨论马虎的原因。",'checkWork',0],
    ["civics.thrift-saying-action","把节俭格言用在家里和学校的一件小事上","教材请同学收集关于节俭的名言和故事。理解一句话后，可以找出身边哪种做法体现了它的意思，再说明为什么。",'reuse','旧布']
  ],{findBook,intake,storyCircle,sportsLog,putAway,checkWork,reuse});

  const terrainWindow=()=>['沿示意图移动取景框。切换地表、位置说明和保护提示，判断哪些内容能直接从画面看出。地表示意不按比例，不代表所有同类地点。',[R('景观',1,3,2,'幅'),C('观察',['地表','附注','保护提示']),C('访客位置',['指定步道','越过步道'])],([n,k,h])=>{
    const i=n-1;
    return [head(['低平原野','沙漠','极地夏季'][i],ice)+rect(0,90,360,69,[grass,sand,paper][i],0)+
      (i===0?repeat(5,j=>tree(20+j*68,110,.77)):i===1?path('M0 103Q60 33 160 86Q224 44 360 75V143H0Z','#f2c26d'):peak(235,126,1.08,water)+dot(82,66,18,gold))+
      line(12,145,349,145,rock,9)+young(164,h?105:143,.91,teal)+
      tag(180,49,[['地面较平','沙丘起伏','太阳在地平线上方'],['补查海拔','气候十分干燥','记录时刻是午夜'],['走在步道上','保留原有地表','按当地提示参观']][k][i],218,paper)+lineSteps(3,n,0),
      ['平原','沙漠','极地'][i]+'，'+['先描述地表。','附注意味着有额外的记录。','遵守这处的参观约定。'][k]+['低平是地形线索。','干燥还需气候资料。','要证明午夜能看见太阳，需有时刻记录。'][i]+(h?'人物已偏离指定步道。':'人物在指定步道上。')];
  }];
  const rivers=()=>['展开四处早期文明的区域摘图。先看单幅再比较多幅。关闭河流图层时，还能据图判断位置关系吗？每幅只表示与河流邻近，不给距离和方向。',[R('展开范围',1,4,2,'幅'),C('河流',['不显示','标出来'],1),C('概括范围',['所选例子','所有河流'])],([n,k,h])=>{
    const sites=['尼罗河','两河流域','印度河','黄河'];
    return [head(h?'概括所有河流？':'概括选取的例子',ice)+repeat(4,j=>{
      const x=51+j*86;
      return tap(0,j+1,fade(j<n?1:.28,rect(x-40,42,81,87,j%2?sand:grass,5)+
        (k?repeat(j===1?2:1,t=>path('M'+(x-17+t*43)+' 43q-23 29 -4 47t-10 39','none',blue,4)):'' )+
        house(x+(j===1?1:9),91,.71)+token(x,111,j+1,ocean)+words(x,150,sites[j],78)));
    })+lineSteps(4,n,0),
      '展开 '+n+' 幅。'+(k?'所示文明标记都靠近图中河流。':'关掉河流层，缺少比对依据。')+(h?'这些摘图没有覆盖全部河流。':n>1?'只在所选例子内比较。':'再打开一幅找共同点。')];
  }];
  const relic=()=>['一边是金字塔外形，一边是刻文石柱。选择研究问题，再滑动局部放大镜。刻线仅代表文字所在的位置，不复刻铭文；在没有释读时不能断定条文的具体内容。',[C('研究',['建筑形制','文字规则']),C('材料',['金字塔','刻文石柱'],1),R('放大位置',1,3,2,'处'),C('说明页',['未附','已附'])],([k,i,n,h])=>{
    const spot=42+40*n,ok=k===i;
    return [head(k?'寻找规则记录':'观察建筑外形',ivory)+
      (i?rect(66,39,112,112,slate,22,ink)+repeat(8,j=>line(83,63+10*j,165-j%3*9,63+10*j,ice,2,'4 2 1 3')):
        path('M28 141L119 46L198 136L119 151Z',sand,earth)+path('M119 46V151L198 136Z',amber,earth))+
      rect(spot-15,91,30,31,'none',4,rose,2)+line(spot+15,99,225,84,clay,1.6,'4 3')+
      dot(275,90,50,i?slate:sand,earth,2)+(i?repeat(5,j=>line(244,66+j*12,311,66+j*12,ivory,3,j%2?'8 3 6 4':'2 5 4 3')):
      repeat(4,j=>line(245,62+j*17,307,62+j*17,earth,2)))+
      track(2,n-1,2,24,180,107)+tag(249,176,h?i?'附条文释读':'附建筑图解':'只看外观',185,h?mint:paper),
      '第 '+n+' 处，'+(i?'刻文石柱。':'金字塔。')+(h?'有附页。':'只有图形。')+(ok?k?h?'有了释读，可核对规则。':'还需查可靠释读。':'轮廓可帮助看形制，尺寸要另核。':k?'应转查刻文。':'应转查建筑图。')];
  }];
  const irrigation=()=>['在古埃及河谷生产示意中查找取水动作，再打开文字附注。两层资料能否一起说明河水与农作物的关系？画面为依据教材主题重绘的示意。',[R('观察位置',1,3,2,'处'),C('画面',['只看画','打开图名'],1),C('文字',['未附','附作物记录'])],([n,k,h])=>{
    const obs=['水面','取水动作','田地'];
    return [head(k?'古埃及人取水灌溉':'河谷画面 · 图名未开',ivory)+rect(0,100,360,60,sand,1)+
      path('M0 91H110Q90 114 130 159H0Z',water)+repeat(3,j=>line(10,113+j*13,80,113+j*13,blue,2))+
      young(167,127,1.31,clay,9)+line(112,93,154,109,earth,4)+rect(100,90,21,18,slate,4)+
      arrow(185,97,250,115,blue)+repeat(4,j=>sprig(246+j*32,142,2))+
      rect(6+116*(n-1),47,112,110,'none',4,rose,2.5)+tag(266,56,h?'附注 · 小麦等':'未附文字',152,h?mint:paper)+lineSteps(3,n,0),
      '正看'+obs[n-1]+'。'+(k?'图名点明取水灌溉。':'图名未开。')+(h?'附注补充作物线索。':'仅凭画面还不能确定作物。')+(k&&h?'合看可以说明取水给农田灌溉，帮助种植小麦等。':'')];
  }];
  const services=(name,items,needs,show,q)=>['在模拟'+name+'中核对两项需要。点场所或工具查看已知服务，开关附加要求。未标出的服务要另查。',[R('选择',1,3,q,'项'),C('第一项需要',needs.slice(0,2)),C('附加需要',['不要求',needs[2]],1)],([n,i,k])=>{
    const bits=[5,3,6],mask=(1<<i)+(k?4:0),ok=(bits[n-1]&mask)===mask;
    return [head(name+' · '+needs[i]+(k?'＋'+needs[2]:''),ice)+repeat(3,j=>{
      const x=63+117*j;
      return tap(0,j+1,rect(x-54,42,108,111,n===j+1?mint:paper,5)+
        (show?house(x,80,1.09,j===1?teal:clay):rect(x-25,52,50,26,slate,4)+rect(x-20,56,40,18,water,2))+
        words(x,101,items[j],99)+[0,1,2].filter(t=>bits[j]&(1<<t)).map((t,z)=>words(x,123+z*20,needs[t],96,mask&(1<<t)?forest:slate,13)).join(''));
    })+lineSteps(3,n,0),
      '查到'+items[n-1]+'。要求'+needs[i]+(k?'和'+needs[2]:'')+'。'+(ok?'公告列出的功能齐全。':'公告没有列全所需功能，换一个或补查。')];
  }];
  const emblems=()=>['给展示区安排文字介绍牌。先读特征线索，再放好介绍牌和留言本。这里只看文字索引，不画或改动国旗、国徽图案。',[C('介绍牌',['国旗','国徽']),C('特征',['五星红旗','天安门、谷穗等'],1),C('留言位置',['另设签名板','占用展示区'])],([a,b,c])=>{
    return [head('班级展示区 · 文字索引',ivory)+rect(15,45,194,105,paper,6,slate)+
      tap(0,1-a,tag(c?63:111,72,a?'国徽':'国旗',c?82:152,peach))+tap(1,1-b,tag(c?63:111,116,c?'受遮挡':b?'天安门、五星等':'五星红旗',c?82:172,mint))+
      tap(2,1-c,pageIcon(c?158:282,99,'签名板'))+
      words(181,181,c?'挡住了介绍牌':'留言本放在旁边',267),
      '介绍'+(a?'国徽':'国旗')+'。线索是'+(b?'天安门、五星、谷穗和齿轮。':'五星红旗。')+(a===b?'特征对应。':'还要对一对。')+(c?'签名板另外摆放更合适。':'展示区保持完整、庄重。')];
  }];
  const venue=()=>['按场馆给出的约定改一条提示。安静区需要低声交流，试用区可用模型，原件区只供观看。改变张贴位置、提示动作和例外限定，看看来访者会怎样理解。',[C('张贴处',['安静区','原件区','试用区'],1),C('提示动作',['请轻声','只看不摸','可试用'],1),C('范围',['本区','全馆'],1)],([i,k,h])=>{
    const names=['安静区','原件区','试用区'],verbs=['请轻声','只看不摸','可试用'];
    return [head((h?'全馆':'仅本区')+' · '+verbs[k],ice)+repeat(3,j=>{
      const x=63+117*j,affected=h||j===i;
      return tap(0,j,rect(x-51,43,102,104,j===i?sky:paper,5,j===i?blue:sea)+
        (j===0?books(x,81,5):j===1?rect(x-29,53,58,39,sand,3,earth):bus(x,80,.71))+
        words(x,115,names[j],91)+(affected?tick(x,132,k===j,.82):''));
    })+lineSet(verbs,k,1,176),
      names[i]+'，写的是“'+verbs[k]+'”。'+(i===k?'对应本区任务。':'换成“'+verbs[i]+'”更贴题。')+(h?'同一句用于全馆，不能说明各区不同的约定。':'范围限于本区。')];
  }];
  const teacherTime=()=>['老师正在听一位同学发言。你要归还画笔。拨到不同时间，看怎样先取得注意，等对方方便再说明。',[R('时间',1,5,2,'格'),R('对话结束',2,4,3,'格'),C('我的动作',['等一等','先问候','说明来意'])],([n,d,k])=>{
    const free=n>=d;
    return [head(free?'老师现在有空':'老师正在听同学说话',ice)+young(69,139,1.13,plum)+young(183,140,1.52,blue)+
      young(free?239:290,137,1.06,teal,k===1?19:0)+
      (free?'':tag(79,56,'我还没说完',133,paper))+
      tag(281,57,['我等一等','老师好','我来还画笔'][k],145,mint)+
      line(36,153,38+(d-1)*71,153,rose,4)+lineSteps(5,n,0),
      '第 '+n+' 格，约好第 '+d+' 格谈话结束。'+['我先等一等。','我先问候。','我想还画笔。'][k]+(free?k===2?'先确认老师方便，再说来意。':'等老师回应后再说。':'让对话先说完。')];
  }];
  register([
    ["civics.global-classroom-landscapes","为不同自然景观挑选能说明其特点的介绍","同一张世界地图上有平原、高原、沙漠等不同景观。介绍一处地方时，要让举出的线索与想说明的特点相符。景观介绍除了说明自然特点，还可以提醒参观者按照当地保护要求行动，避免损伤植被和地表。",'terrainWindow','景观'],
    ["civics.global-classroom-river-sites","比较早期文明标记和河流位置概括共同点","把图中几处早期文明的位置同附近河流对照。概括时要记得地图选取的是一些代表性地区。河流附近的文明可以有共同的用水需要，也可能形成不同的生产和生活方式。地图只展示选取的例子。",'rivers','河流'],
    ["civics.global-classroom-two-witnesses","按探究问题选择古代建筑或文字遗产","金字塔和刻有古代条文的石柱都能见证早期文明。不同的问题需要选择不同的观察对象与记录。建筑遗存适合观察空间和形制，刻文可以帮助了解社会规则。交流时应交代每类材料的用途与限制。",'relic','遗产'],
    ["civics.global-classroom-wall-irrigation","从古代壁画和文字配对说明河水如何服务生产","教材把古埃及人取水灌溉的壁画和河谷农业的文字放在一起。对照时要分清画面呈现的动作和文字补充的作物信息。观察取水动作、核对文字说明，再和其他地方的生产经验比较，可以避免仅凭画面臆测当地生活。",'irrigation','河谷'],
    ["civics.match-a-shopping-place-to-a-specific-service-and-item","读不同购物场所的特点，按商品和服务选择去处","按新任务核对场所是否提供看色样服务。场所类别只是初步线索，仍应核对实际服务。",'services','文具市场',['校门小店','社区商场','印刷柜台'],['单张买','可打印','看色样'],1,2],
    ["civics.media-task-choice","先说要解决的事，再选择合适的媒体","单元扉页介绍电视和网络与学习生活的联系。选择媒体时，先把要解决的事情说具体，再找能帮上忙的功能。",'services','学习资料库',['图解页','故事短片','听力课件'],['有插图','可重播','查目录'],0,3],
    ["civics.recognize-and-care-for-national-symbols","区分国旗国徽并选择规范的使用方式","五星红旗是国旗，国徽图案中有天安门、五星、谷穗和齿轮。使用和展示时应当保持完整、庄重。",'emblems','展示'],
    ["civics.turn-a-venue-observation-into-an-actionable-visitor-instruction","把场馆里观察到的问题写成可执行的参观须知","先回看在哪个展区发生了什么，再写清访客应做的动作和如有例外时的条件。提示应直接回应可观察的问题，同行的人能用它检查自己是否做到了。",'venue','参观'],
    ["civics.use-polite-timing-with-a-teacher","选在合适的时候向老师说话","问候、先取得注意、等对方方便后说明来意，能兼顾礼貌和正在进行的事情。",'teacherTime','交谈']
  ],{terrainWindow,rivers,relic,irrigation,services,emblems,venue,teacherTime});

  const bookSort=q=>['学着整理四张借书卡。点上方看同伴怎样把圆和方分开，再点卡片，逐张归位。试试让同伴代放，比较哪几张能记入自己练习。',[C('同伴',['没展示','示范分类'],1),R('已经整理',0,4,2,'张'),C('整理者',['自己','同伴'],q),C('办法',['照原顺序','按标记分'],q)],([a,n,k,h])=>{
    const order=h?[0,2,1,3]:[0,1,2,3],right=order.slice(0,n).filter((v,i)=>v%2===Math.floor(i/2)).length;
    return [board(ice)+tap(0,1-a,tag(180,20,a?'示范 · 先圆再方':'点看同伴示范',302,ocean,paper)+(a?dot(53,20,8,mint)+dot(75,20,8,mint)+rect(275,12,16,16,peach,1)+rect(298,12,16,16,peach,1):''))+
      repeat(4,j=>{const i=order.indexOf(j),m=i<n,x=m?45+90*i:47+j*88,y=m?120:63;
        return tap(1,i+1,rect(x-23,y-17,46,34,m?mint:paper,5,sea)+(j%2?rect(x-9,y-9,18,18,plum,1):dot(x,y,10,teal)));
      })+line(179,87,179,157,slate,2,'4 4')+words(80,156,'放圆标记',126)+words(269,156,'放方标记',126)+
      track(1,n,4,28,179,161)+tag(276,181,k?'同伴放':'自己放',122),
      (a?'看过分类示范。':'还未看示范。')+(h?'按标记分。':'保留原顺序。')+'放了 '+n+' 张，位置对了 '+right+' 张。自己练习 '+(k?0:n)+' 张。'];
  }];
  const attemptArt=(icon,x,j)=>{
    const star=(a,b,r=4)=>place(a,b,path('M0 -5L1 -1L5 0L1 1L0 5L-1 1L-5 0L-1 -1Z',gold),r/4);
    if(icon==='树')return place(x,107,leafBlade(0,0,.76,0,j%2?leaf:teal),1,(j-2)*9);
    if(icon==='书')return books(x,101,4,.76);
    if(icon==='筝')return place(x,79,path('M-15 0L0 -18L15 0L0 19Z',j%2?clay:orange,earth)+line(0,-16,0,18,ivory)+path('M0 19q12 4 5 9','none',earth,1.3),1,j*12-24);
    if(icon==='星')return place(x,82,dot(0,0,24,navy)+star(-12,-7)+star(14,j*2-5)+star(j*3-6,13)+star(4,-13,2),1,j*34);
    if(icon==='绳')return place(x,83,path(j%2?'M-14 -4Q-29 36 0 25Q28 35 14 -4':'M-14 -4Q-30 -38 0 -32Q30 -38 14 -4','none',plum,2.2)+young(0,j%2?10:16,.81,teal,10));
    if(icon==='球')return young(x-6,103,.9,teal,14)+bead(x+16,58+abs(j-2)*12,8,orange);
    return house(x,95,1.15,j%2?teal:clay)+words(x,71,j+1,35,ink,12);
  };
  const dailyGoal=(title,act,unit,focus,icon,q)=>['把“'+title+'”变成一个本周能试的小任务。选'+act+'或只看介绍，再点下方记录已经亲手完成的'+unit+'数。愿望本身不记作完成。',[R('这次目标',1,5,q,unit),R('记录数量',0,5,2,unit),C('学习方式',['只看介绍',act],1)],([d,n,k])=>{
    const done=k?n:0;
    return [head(title+' · 目标 '+d+unit,ice)+repeat(5,j=>{
      const x=42+j*69;
      return tap(1,j+1,fade(j<n?1:.25,rect(x-31,45,62,92,j<done?mint:paper,7,sea)+
        attemptArt(icon,x,j)+
        words(x,129,j<n?k?'试过':'看过':'未记',55)));
    })+line(12,150,12+d*68,150,clay,4)+lineSteps(6,n,1,0),
      '想做 '+d+unit+'，'+(k?act:'只看介绍')+' '+n+unit+'，亲手试过 '+done+unit+'。'+(done>=d?'已达到这次的小目标。':focus+'。')];
  }];
  const skillCompare=(title,step,unit,area,q)=>['读一份模拟成长档案。看'+title+'前后两次的记录。打开练习说明，确认是谁试过'+step+'。再换掉比较的任务，分数或次数还能直接比吗？',[R('第一次',0,5,1,unit),R('第二次',0,5,q,unit),C('中间记录',['只看别人','亲手练过'],1),C('任务',['同一项','换了内容'])],([a,b,k,h])=>{
    return [head(title+' · '+(k?'亲手练习':'旁观'),ice)+repeat(2,j=>{
      const x=23+174*j,v=j?b:a;
      return rect(x-10,45,151,105,paper,6,sea)+words(x+65,68,j&&h?'其他任务':area,137)+
        repeat(5,t=>{const u=x+12+26*t,tone=t<v?j?teal:plum:sea;
          return tap(j,t+1,fade(t<v?1:.22,j&&h?rect(u-11,83,23,27,tone,3):unit==='步'?
            place(u,98,oval(0,2,6,10,tone)+dot(0,-12,3,tone),1,t%2?16:-16):unit==='条'?
            rect(u-11,80,23,34,tone,3)+words(u,94,t+1,17,paper,13)+arrow(u-8,104,u+7,104,paper,1.4):unit==='件'?
            rect(u-10,81,20,34,ivory,3,slate)+place(u,98,toolIcon(0,0,t%3,.41),1,t%3===2?0:100):
            bead(u,98,11,[teal,plum,rose,gold,clay][t])));
        })+
        words(x+65,139,(j?'后来 ':'起初 ')+v+unit,123);
    })+lineSteps(6,b,1,0),
      '起初 '+a+unit+'，后来 '+b+unit+'。'+(k?'中间自己试了'+step+'。':'中间只有观看记录。')+(h?'任务不同，不能直接比较。':'同样任务，'+(a===b?'表现相同。':(b>a?'增加':'减少')+abs(b-a)+unit+'。'))];
  }];
  const speaking=(name,old,newPlace,idea,q)=>[(name==='无声演前资料'?'首场有些听众不熟悉作品。试一下演出前讲清创作背景，再问听众能否理解。':'')+'给'+name+'做一次小试。左边是已有记录，右边换成'+newPlace+'。点选准备办法，再看新场景中的反馈。记录到的听懂人数只作课堂练习，不预测下一场。',[R('已有记录',1,5,4,'人'),C('准备方式',['直接开始',idea],q),C('再试',['尚未试','做一次'],q),R('新反馈',0,5,3,'人')],([a,k,h,b])=>{
    return [head(name+' · '+(k?idea:'直接开始'),ice)+repeat(2,j=>{
      const x=92+176*j,v=j?b:a,known=!j||h;
      return rect(x-80,40,158,115,known?paper:fog,6)+words(x,63,j?newPlace:old,142)+
        repeat(5,t=>tap(j?3:0,t+1,fade(!known ? .17 : t<v?1:.27,young(x-57+t*28,112,.7,j?teal:blue))))+
        words(x,145,known?v+' 人听懂':'缺新记录',122);
    })+track(3,b,5),
      old+' '+a+' 人听懂。'+(k?idea:'直接开始')+'，'+(h?newPlace+'记录 '+b+' 人听懂，继续查哪些部分还需改善。':'反馈栏假设 '+b+' 人，未试不能当作事实。')];
  }];
  const glider=()=>['对照三次纸飞机的投飞记录。每次试了两架，改了不同的地方。滑到同一次，看看换折法是否每次都飞得更远。距离来自模拟记录。',[R('试飞轮次',1,3,1,'轮'),C('乙的改动',['换图案','换折法'],1),C('比较',['本轮','累计'])],([r,k,h])=>{
    const a=[4,6,5],b=k?[6,5,7]:[4,5,5],d=h?sum(b.slice(0,r))-sum(a.slice(0,r)):b[r-1]-a[r-1];
    return [head((k?'改折法':'改图案')+' · '+(h?'累计':'第 '+r+' 轮'),ice)+repeat(2,j=>{
      const v=(j?b:a)[r-1],y=62+64*j;
      return line(39,y,331,y,sea,1.4,'4 4')+words(21,y+6,label(j),29)+
        repeat(8,z=>line(41+z*38,y+4,41+z*38,y+9,slate,1.4))+
        tap(1,1-k,place(41+38*v,y,path('M-30 -13L22 0L-25 11L-15 0Z',j&&!k?peach:paper,blue,1.4)+
          line(-16,0,21,0,blue,1.1)))+words(90,y+24,v+' 格',63);
    })+lineSteps(3,r,0),
      '第 '+r+' 轮，甲 '+a[r-1]+' 格，乙 '+b[r-1]+' 格。乙'+(k?'换折法。':'换图案。')+(h?'累计':'本轮')+(d===0?'一样远。':d>0?'乙多 '+d+' 格。':'乙少 '+(-d)+' 格。')+'改后还要再试。'];
  }];
  const cuePractice=()=>['三位伙伴约好看老师抬手后一起举小旗。拖到老师发出信号前后，对比自己和伙伴的举旗时刻。这里只有无声的动作图。',[R('观察时刻',1,4,2,'格'),R('我准备举旗',1,4,3,'格'),C('老师抬手',['第2格','第3格'])],([t,n,k])=>{
    const goalAt=k+2;
    return [head('老师第 '+goalAt+' 格抬手',ice)+young(53,140,1.42,teal,t>=goalAt?30:0)+
      repeat(3,j=>{const x=135+j*81,on=t>=(j===1?n:goalAt),y=on?57:102;
        return young(x,136,.97,j===1?plum:blue,on?23:0)+line(x+16,y,x+16,y+29,earth,2)+
          rect(x+16,y,22,13,orange,2)+words(x,158,j===1?'我':'伙伴',63);
      })+lineSteps(4,t,0),
      '现在第 '+t+' 格，老师第 '+goalAt+' 格抬手。我第 '+n+' 格举旗，'+(n===goalAt?'能跟上伙伴。':n>goalAt?'比伙伴晚。':'比伙伴早。')];
  }];
  register([
    ["civics.borrow-good-method","看见别人有长处就去请教一种方法","故事讲到孔子向人求教，启发大家向有长处的人看齐。",'bookSort',0],
    ["civics.tell-a-before-practice-after-story-about-how-one-ability-grew","把原先不会、练过什么和现在会什么说完整","课首按成长经历回忆本领如何在学习中逐步形成。",'bookSort',1],
    ["civics.global-classroom-plan-first","为想学的本领想好自己先做哪一步","翻到单元开头，看看自己想学什么。遇到难处可以请教别人，再自己接着试。",'dailyGoal','认识树木','观察树叶','片','先看一片叶的叶脉','树',3],
    ["civics.pep-one-lower-aim-step","给想学的本领找对练习","图中有人想登上山顶，有人想学跳绳，有人想把床铺叠整齐。给目标配上合适的行动。",'dailyGoal','学跳绳','试着跳','次','可以先试一次','绳',2],
    ["civics.pep-one-lower-now-for-later","把长大的心愿落在今天能做的事上","单元图里孩子们一起放风筝，图上用今天和明天说成长。想想自己的心愿可以从哪里起步。",'dailyGoal','长大想当画家','画风筝','张','先画一个轮廓','筝',3],
    ["civics.plant-dream-step","给一个未来的心愿配上今天能做的事","单元开头用太空探索的画面引出梦想和奋斗。",'dailyGoal','了解太空','认星图','幅','先看一幅星图','星',4],
    ["civics.reward-next-skill","给未来奖章配上一项看得见的练习","小朋友给自己设想了健身、思考等方面的奖。",'dailyGoal','运动小奖章','练习抛球','次','记下一次练习','球',5],
    ["civics.transition-first-attempt","把初中生活的新期待落到第一项尝试","进入初中，陌生的学习环境和人际交往带来新的机会。可以从一个具体发现出发，选择力所能及的尝试。",'dailyGoal','融入新校园','访问教室','间','先去了解一间教室','屋',3],
    ["civics.growing-memory","用学本领的经过讲述自己的成长","回想小时候怎么学走路、说话，可以从谁在帮助、自己怎样尝试、后来有什么变化讲起。",'skillCompare','小时学步','扶着走','步','连走步数',3],
    ["civics.identify-how-a-skill-was-learned","从经历中认出本领是怎样学会的","回想刚开始时哪里不会、后来做了什么、现在能独立完成哪一步。不同的本领也可以在课堂、游戏和生活劳动中学到。",'skillCompare','读站牌','查行车方向','条','读对线路',4],
    ["civics.learning-by-doing","在亲手做事的经历里找出学会的方法","亲自尝试一件事时，遇到问题、换个办法再做也是学习。回顾时可以说说自己改了哪一步。",'skillCompare','整理书包','分袋收纳','件','放对位置',5],
    ["civics.school-skills","从两次表现找出上学后新学的本领","上学后，大家学到的本领可能各不相同。把以前和现在做同一件事的表现放在一起，就能看见自己的变化。",'skillCompare','课堂绘画','调配颜色','种','调出目标色',3],
    ["civics.calibrate-confidence-to-performance","用已有表现确定有根据的信心和下一步尝试","自信需要认识自己的长处和当前局限。把判断限定到做过的任务，用新的练习检验改变条件后的表现。",'speaking','介绍小实验','教室','大厅','排练一遍',0],
    ["civics.replace-an-unchecked-worry-with-an-action-that-can-produce-new-information","识别尚待核实的担心，再选一个能试的小步骤","原页用表演和竞赛中的担心说明预想、已发生的事情和可尝试的行动应区分。",'speaking','分享提纲','小组','邻组','补充例子',0],
    ["civics.school-life-value-opportunity","把珍惜自己的表现落实到认真准备和接纳不足","讨论中的同学从身体、形象和珍惜演讲机会等角度说自爱。面对一次展示，可以从准备过程看自己有没有认真对待这次机会。",'speaking','故事交流','同桌小组','同伴小组','试讲一次',1],
    ["civics.music-outreach-plan","从音乐普及故事提取实现愿望的实际办法","分析音乐家在演出前讲解作品的故事，可以把听众的困难、采用的办法和希望产生的效果对应，再设计自己的实践计划。",'speaking','无声演前资料','首场听众','下场听众','先讲作品背景',1],
    ["civics.dream-as-motor","看出梦想怎样让人想办法再试一次","小朋友为了让纸飞机飞得更远，改了机头的折法。",'glider','试飞'],
    ["civics.pep-one-lower-ready-together","配合伙伴精神饱满地参加表演","图上有认真听课、响亮说话和高兴唱歌的场景。一起唱时还要看老师的手势。",'cuePractice','配合']
  ],{bookSort,dailyGoal,skillCompare,speaking,glider,cuePractice});

  const peerRead=()=>['邻组展示时把说明字写得很小，后来请同伴坐到后排试读。我们组也有一张海报。调整海报和试读位置，看看两次观察条件哪里相同，再看实际试读记录。人数由你设定。',[C('邻组海报',['小字','大字']),C('我组海报',['小字','大字'],1),C('试读位置',['同在后排','我组在前排']),R('我组读清',0,5,3,'人')],([a,b,h,n])=>{
    return [head('试读记录 · 每组五人',ice)+repeat(2,j=>{
      const x=j?268:92,k=j?b:a;
      return tap(j,1-k,rect(x-76,42,152,114,paper,7,sea)+rect(x-50,49,100,32,k?mint:ivory,1,slate)+
        words(x,71,'作品说明',94,ink,k?20:12)+
        repeat(5,i=>young(x-55+i*27,j&&h?110:125,.54,i<(j?n:2)?teal:sea))+
        words(x,149,(j?'我组':'邻组')+' · '+(j&&h?'前排':'后排')+' '+(j?n:2)+'人',143));
    })+track(3,n,5),
      '邻组用'+(a?'大':'小')+'字，后排读清 2 人。我组用'+(b?'大':'小')+'字，'+(h?'前排':'后排')+'读清 '+n+' 人。'+
      (h?'位置不同，可借鉴后排试读的办法再测。':a===b?'字号相同，只能核对两组各自的表现。':'可以比较记录，但两组读者不同。若想核实字号的影响，再让同一批读者在同位置对照。')];
  },'核对可借鉴的办法'];
  const storyReview=()=>['故事会有三轮。记录员看到每轮都有同伴传来道具，但有两轮没看清先后顺序。先找可保留的做法，再给下一次改动环节。模拟没有分工时，道具暂留原处。',[R('回看轮次',1,3,2,'轮'),C('下一次分工',['保留传递','撤下传递']),C('下一次顺序',['照旧','给每轮编号'],1),C('资料',['原来记录','下次设想'],1)],([n,p,k,h])=>{
    const passed=!(h&&p),clear=h&&k;
    return [head(h?'下次设想 · 等复查':'原有记录 · 三轮',ice)+repeat(3,j=>{
      const x=62+118*j;
      return tap(0,j+1,rect(x-54,43,108,116,j===n-1?mint:paper,6)+young(x-31,120,.76,teal)+young(x+30,120,.76,plum)+
        (passed?arrow(x-13,95,x+14,95,forest):'')+flowerHead(x+(passed?16:-14),111,.44,peach)+
        tag(x,63,clear?'编号 '+(j+1):j?'顺序不明':'顺序清楚',93,clear||!j?paper:peach)+words(x,149,passed?'道具到位':'缺人传递',94));
    })+lineSteps(3,n,0),
      '原记录第 '+n+' 轮，传递到位，'+(n===1?'顺序清楚。':'先后不清。')+'下次拟'+(p?'撤下传递':'保留传递')+'、'+(k?'给每轮编号。':'顺序照旧。')+
        (h?(p?'原有的传递分工丢了。':'传递分工仍在。')+(k?'编号能提示顺序，效果待复查。':'顺序问题还没回应。'):'先从资料中找一项值得保留的做法。')];
  },'核对保留和改进两项'];
  const planTime=(name,period,unit,task,other,q)=>['有 8 个'+unit+'可以安排。模拟“'+name+'”计划，每个'+unit+'最多完成一项。拖动'+other+'占用的格子，再分配'+task+'。检查已完成记录和剩下的空格。',[R(period+'目标',1,8,q,'项'),R(other,0,8,3,unit),R(task,0,8,4,unit),C('进度',['在计划','有完成记录'],1)],([d,b,n,k])=>{
    const scheduled=Math.min(n,8-b),done=k?scheduled:0,left=8-b-scheduled;
    return [head(period+' · '+name,ice)+repeat(8,j=>{
      const x=49+j%4*88,y=62+Math.floor(j/4)*44,v=j<b?0:j<b+scheduled?1:2;
      return tap(2,clamp(j+1-b,0,8),tag(x,y,[other,k?'已做':'待做','空闲'][v],81,[peach,k?mint:wash,paper][v]));
    })+bar(27,133,304,done,d,teal,fog,16)+words(180,146,done+' / '+d,100)+track(1,b,8),
      '目标 '+d+' 项。'+other+'占 '+b+unit+'，想给'+task+'留 '+n+unit+'，可安排 '+scheduled+unit+'。'+(k?'记为已做 '+done+' 项。':'未见完成记录。')+
      (d>scheduled+left?'剩余格数不够，需调整安排。':d>scheduled?'还要安排 '+(d-scheduled)+' 项。':'已留够时间，实际进度看记录。')];
  }];
  const feedback=(name,problem,idea,review,role,q)=>['复查一次模拟'+name+'。原记录有 6 处'+problem+'。自主选择是否'+idea+'，再查实施和下一轮同项记录。只比同一指标，不能只看两次数就断言原因。',[R('记录进度',1,4,q,'步'),C('方案',['照旧',idea],1),R('复查发现',0,8,3,'处'),C('核验',['只听说','有核对记录'],1)],([n,k,b,h])=>{
    const late=n===4&&h,d=6-b;
    return [head(name+' · '+['事前预想','发现问题','调整做法','回查结果'][n-1],ice)+
      repeat(2,j=>{const x=13+175*j,seen=j?late:n>1,num=j?b:6;
        return rect(x,43,158,84,paper,6)+words(x+79,63,j?'复查 · '+review:'原记 · '+problem,142)+
          (seen?repeat(8,z=>dot(x+30+33*(z%4),82+25*Math.floor(z/4),8,z<num?j?teal:clay:fog)):words(x+79,99,'待核',77,rose));
      })+tag(180,146,(k?idea:'原方案')+' · '+(h?'有据':'待核'),265)+track(2,b,8),
      '第 '+n+' 步，'+role+'拟'+(k?idea:'保持原安排')+'。把复查值设成 '+b+' 处。'+(h?'有核对记录。':'目前只听说。')+(late?'按'+review+'比较，'+(d>0?'少 '+d+' 处。':d<0?'多 '+-d+' 处。':'数量相同。'):'到复查阶段再核实，不能先报效果。')];
  }];
  const interviews=q=>['依次查看模拟'+(q?'小组交流中，我在六个场合复述对方观点的记录。只在这次听明白，能说明我每次都能听明白吗？':'成长访谈中，六位同伴主动提问的记录。检查能否从这些材料推到所有人。')+'灰色部分还没有记录。',[R('打开记录',1,6,3,'份'),C('后续情况',['都出现','出现不同表现'],1),C('说法范围',['这些记录','所有情况'])],([n,k,h])=>{
    const yes=k?Math.min(n,3):n;
    return [head((q?'我的六次交流':'六位同伴提问')+' · '+(h?'所有情况？':'本组记录'),ice)+repeat(6,j=>tap(0,j+1,
      fade(j<n?1:.28,q?rect(7+58*j,75,51,77,paper,6,sea)+words(33+58*j,96,['讨论','晨会','排练','值日','班会','展览'][j],48)+words(33+58*j,118,'复述',45)+words(33+58*j,143,j>=n?'待看':j<yes?'有':'未见',49,j<yes?forest:plum):young(33+58*j,116,.8,j<yes?teal:plum,j<yes?19:0)+words(33+58*j,143,j>=n?'待看':j<yes?'出现':'未见',53))))+
      words(180,57,k?'后续有不同记录':'后续表现相同',257)+lineSteps(6,n,0),
      '前 '+n+' 份看到 '+yes+(q?' 次能复述。':' 位主动提问。')+(k?'换入不同后续记录。':'换入一致后续记录。')+(h?'小组资料还不能代表所有情形。':'可以限定到已查看的记录。')];
  }];
  const habit=q=>['翻到后一页，查看这件事后来有没有继续。'+(q?'把读书会当月和后续月份分开，看记录能否说明习惯一直保持。':'自己主动收好物品一次，和每天都主动收好有什么不同？')+'空白表示未记，不能直接当成没做。',[R('看到第几页',1,6,4,'页'),C('提醒',['主动完成','别人提醒后']),C('后续资料',['逐页齐全','第3页空白'],1)],([n,i,h])=>{
    const count=n-(h&&n>2?1:0);
    return [head(q?'读书会后的阅读记录':'用后收好',ice)+repeat(6,j=>{
      const x=32+59*j,open=j<n&&!(h&&j===2);
      return tap(0,j+1,rect(x-26,49,53,102,open?i?peach:mint:paper,5)+words(x,71,(j+1)+(q?'月':'日'),46)+
        (open?q?books(x,122,3,.7):toolIcon(x,106,1,.72):words(x,110,j<n?'空白':'…',44))+
        (open?words(x,144,i?'提醒':'主动',49):''));
    })+lineSteps(6,n,0),
      '到第 '+n+' 页，见到 '+count+' 条'+(i?'提醒后完成':'主动完成')+'记录。'+(h?'第 3 页没填。':'各页都有记录。')+(count<2?'一次还不能说坚持。':count<n?'中间缺资料。':'能说这几页都有记录，之后还要继续看。')];
  }];
  const scenarioWhy=(title,actions,causes,results,q)=>['还原一次“'+title+'”的课堂故事。先选择当时的做法和理由，再点开同伴留下的记录。根据结果能否支持解释，决定下次要保留或改动哪一步。不同理由只表示对故事的假设。',[C('当时做法',actions,q),C('我的理由',causes),R('复盘阶段',1,3,2,'步'),C('同伴记录',['只有经过','附后续结果'],1)],([a,b,n,h])=>{
    const matched=a===b;
    return [head(title+' · '+['回忆','追问','复盘'][n-1],ice)+
      young(56,117,1.14,teal)+young(307,117,1.08,plum)+
      tap(0,1-a,tag(181,58,actions[a],165,mint))+
      tap(1,1-b,tag(181,98,n>1?causes[b]:'为什么？',165,n>1?matched?sky:peach:paper))+
      tap(3,1-h,tag(181,138,h&&n===3?results[a]:h?'待核后续':'缺后续',265,paper))+lineSteps(3,n,2),
      '第 '+n+' 步。'+actions[a]+'，设想理由是'+causes[b]+'。'+(n<2?'先把经过说清。':matched?'理由与选择有联系。':'这条理由没有解释当时选择，换一个试试。')+
      (h?n===3?'后续记录为'+results[a]+'。':'有后续资料可查。':'缺少结果，不能推断效果。')];
  }];
  const questions=()=>['预习时把每个问题用小书签标记。调整上课时听清的数量，再逐一复述，看看还有几处需要追问。',[R('预习问题',1,5,3,'处'),R('课堂听清',0,5,2,'处'),R('课后能复述',0,5,1,'处')],([a,b,c])=>{
    const heard=Math.min(a,b),done=Math.min(heard,c);
    return [head('读书签 · 模拟课堂',ice)+repeat(5,j=>{
      const x=44+68*j;
      return tap(2,j+1,fade(j<a?1:.23,rect(x-29,44,58,86,paper,5,sea)+
        path('M'+(x-14)+' 44h28v35l-14 -9 -14 9Z',j<done?teal:j<heard?gold:clay)+
        words(x,101,j<done?'讲清':j<heard?'听过':'待问',50)+words(x,121,j+1,32)));
    })+words(180,154,'还要回看 '+(a-done)+' 处',242)+lineSteps(6,b,1,0),
      '原有 '+a+' 处问题，听清栏填 '+b+'，复述栏填 '+c+'。只按三栏都能对上的计 '+done+' 处。'+(done<a?'回看剩下的问题。':'这组问题都有复述记录。')];
  }];
  const bug=(x,y,s=1)=>place(x,y,
    repeat(3,j=>path('M-22 '+(-11+13*j)+'l11 -7h22l9 7','none',earth,2))+
    oval(0,1,11,18,teal,ink)+dot(0,-16,8,ink)+line(0,-12,0,18,navy,1.6)+
    path('M-5 -21Q-25 -43 -29 -19M5 -21Q26 -43 32 -18','none',ink,1.5),s);
  const discovery=()=>['放大树干上的小访客。拖动相邻两幅记录，看看位置有什么变化、触角是什么样子。时间、地点和看到的动作，哪些能写进发现卡？',[R('观察画面',1,4,2,'幅'),C('焦点',['身体位置','触角']),C('画面',['看一幅','和前幅对照'],1)],([n,k,h])=>{
    const x=54+16*n,y=149-18*n;
    return [head('树旁记录 · 第 '+n+' 幅',grass)+rect(16,42,178,114,'#cb9469',4)+
      repeat(8,j=>line(26+j*21,51,29+j*21,148,earth,1.3))+
      (h&&n>1?fade(.26,bug(x-16,y+18,.75)):'')+bug(x,y,.75)+
      dot(x,y-k*16,18,'none',gold,2.4)+line(x+18,y-k*16,212,98,ivory,2)+
      dot(271,98,56,paper,forest,1.6)+bug(271,k?116:97,k?1.36:1)+
      lineSteps(4,n,0),
      '第 '+n+' 幅，'+(k?'触角细长。':'身体在树干上。')+(h?n>1?'和前幅比，位置向右上方变了。':'第一幅还没有前一幅。':'只看一幅，还不能比较移动。')];
  }];
  register([
    ["civics.connect-a-middle-school-goal-to-a-checkable-near-term-milestone","给长期成长愿望设一个可检查的近期里程碑","规划书邀请从多方面写出不同年段的成长愿景，并把长期努力放回每天的行动。",'planTime','读书介绍','本周','时段','介绍练习','其他安排',5],
    ["civics.favorable-adverse-comparison","区分环境提供的便利和本人作出的努力","顺境和逆境说明外在条件的不同。分析一个人的成长，还要说明他怎样利用条件、克服困难，不能只凭环境推断结果。",'planTime','利用图书馆','一周','时段','自己查阅','闭馆',4],
    ["civics.goal-and-distraction","用长期方向判断面对干扰时的取舍","目标能够帮助人比较不同活动的意义，安排有限时间。判断目标有没有发挥作用，可以看遇到冲突时如何取舍。",'planTime','介绍家乡','今晚','时段','内容练习','临时娱乐',6],
    ["civics.holiday-checkpoint","放假中途看一看还有什么没做","连环画中的孩子快开学才想起作业，另一位小朋友平时就有安排。",'planTime','补阅读卡','余下几天','格','写卡片','别的活动',5],
    ["civics.compare-a-past-choice-with-a-current-change-and-a-future-check","把以往的教训接到现在的改变和以后的检查","旧经历能给今天的决定提供依据。想知道新办法是否有用，还要约定下一次观察什么。",'feedback','队伍准备','遗漏','检查队牌','漏项数','领队',3],
    ["civics.drill-review-evidence","从演练复盘中分清预先考虑和事后调整","安全意识可以通过学习和演练培养。读校园演练资料时，要核对事先提出的问题、观察到的情况和演练后的改进。集体改进要写明发现的问题、负责核实的人和如何确认改动生效。",'feedback','集合演练','标识不明','补齐标注','待改位置','记录员',2],
    ["civics.global-classroom-borrow-lessons","从别人的成败中选出自己能够验证的一条经验","除了自己的成功与失误，同伴遇到的困难和解决方法也能引发反思。想想自己的任务有没有相同的地方。",'peerRead','展示试读'],
    ["civics.keep-one-success-and-select-one-improvement-after-a-class-event","用同一份复盘材料找出该保留和该改的一项","课后回顾同一班级活动，分别讨论同伴付出、哪些环节组织得好和哪处可以改进。",'storyReview','故事活动'],
    ["civics.turn-an-observed-school-problem-into-a-supported-prevention-plan","按已知原因和可复查结果设计预防措施","措施要对应有证据的原因。如果原因未核明，应先补查。可用保护隐私的方式记录措施是否落实及观察到的变化。",'feedback','材料交接','误放','改分类签','误放次数','接收组',3],
    ["civics.five-four-six-lower-child-portrait","区分成长特点与对所有人的断言","访谈活动从好奇心、判断能力等方面了解成长特点，借此理解为什么需要关爱。好奇心有助于探索，经验不足时也可能忽略风险。帮助应结合具体情境，不能把少数访谈说成所有人的固定特点。",'interviews',0],
    ["civics.self-portrait-evidence","用具体经历检验对自己的概括","认识自己时，可以把对自己的判断与实际表现相对照。少数经历只能说明一部分特点，还可留意其他场景。",'interviews',1],
    ["civics.own-task-again","分清主动做一次和坚持自己做","小朋友主动帮忙浇花，也说到自己的事情要一直自己做。",'habit',0],
    ["civics.school-experience-long-term","用长期变化说明初中经历的影响","回顾一段学习生活时，可把当时做过的事和后来保持的习惯联系起来，说明成长经历带来了什么。",'habit',1],
    ["civics.global-classroom-voluntary-review","为自己主动回看一次经历提出可分析的问题","反思可以由自己发起。回想一件亲历的事时，试着提出一个要弄明白的问题，再看看哪些材料能帮助自己。",'scenarioWhy','合作时的提醒',['先问进度','再讲一遍'],['想知道卡点','没听清步骤'],['找到要帮的位置','同伴按步骤完成'],1],
    ["civics.school-life-reflection-occasion","在平常经历中找出值得回想的选择","同学们回顾不同阶段的经历，交流反思给自己带来的收获。平常顺利做成的小事，也可以回想当时做了什么选择。",'scenarioWhy','顺利完成展览',['分好工','预先排练'],['避免重复','检验衔接'],['没有漏项','交接顺畅'],0],
    ["civics.separate-replaying-an-event-from-reflecting-on-ones-decision","在回忆经过后追问自己当时为什么这样做","回忆能说清发生了什么。再想一想自己当时为什么作出这个选择，结果怎样，才开始看清自己的做法。",'scenarioWhy','排队时的选择',['换到队尾','提醒伙伴'],['我刚到达','伙伴没看到队伍'],['顺序保留','伙伴找到队尾'],1],
    ["civics.self-image-metaphor","从想象中的自己找出平日可以练习的特点","教材用想象来帮助认识自己。想象中的形象可以代表一种愿望，再用平时的具体行动说明这个愿望对自己意味着什么。",'scenarioWhy','像桥一样沟通',['复述两边','留出轮次'],['确认意思','让大家表达'],['双方确认','每人说了一次'],0],
    ["civics.lesson-cycle","把预习时的问题带到课堂再回看","学习一个新内容，可以在课前发现疑问、课堂上带着疑问听讲，课后检查是否已经弄明白。",'questions','疑问'],
    ["civics.observe-and-share","用假期里的一个小发现讲收获","假期里，孩子们在树旁看天牛的动作。",'discovery','天牛']
  ],{planTime,feedback,peerRead,storyReview,interviews,habit,scenarioWhy,questions,discovery});

  const libraryChange=(title,at,aspect,unit,before,after,q)=>[(at==='家'?'这里用一个同学搬家后通勤时间的故事练习前后对比。':at==='场'?'图为校史照片示意，老教师的访谈另记每周上课使用次数。':'钟面以整点 0 为基准，短针转过一大格代表开放一小时。')+'用“'+title+'”比较两份课堂记录，数字是另设的小例子。先比较两图，再核对所指对象和材料日期。翻到规划页时，记得把设想与已发生的变化分开。',[R('后期'+aspect,1,8,after,unit),C('来源',[at==='家'?'同一同学':'同一地点',at==='家'?'另一同学':'换了地方']),C('后期资料',['实地记录','未来规划'],q),C('辅助资料',['仅外观',at==='场'?'附老师访谈':at==='家'?'附通勤记录':'附开放记录'],1)],([n,j,h,k])=>{
    const change=n-before;
    return [head(title+' · '+(h?'设想':'实地'),ice)+repeat(2,t=>{
      const x=90+180*t,v=t?n:before;
      return tap(1,t,rect(x-83,41,166,114,ivory,6)+words(x,63,(at==='家'?(t&&j?'乙同学':'甲同学'):t&&j?'乙地':'甲地')+' · '+(t?h?'规划':'后来':'从前'),158)+
        (at==='书'?books(x-27,108,4,1)+dot(x+36,94,21,paper,ocean,1.4)+line(x+36,94,x+36,77,ocean,2.7)+
          (k?line(x+36,94,x+36+17*sin(v*30),94-17*cos(v*30),teal,2.5):words(x+36,101,'?',16)):
          at==='家'?house(x-50,111,1.06,clay)+line(x-27,105,x+28,105,rock,5)+
          house(x+51,111,1.12,teal)+(k?repeat(v,j=>dot(x-28+j*8,105,3.3,gold,ink,.5)):''):
          rect(x-62,75,124,34,grass)+oval(x,92,51,15,'none',t?clay:slate,4)+
          (k?repeat(v,j=>dot(x-35+10*j,92,3.5,teal,ink,.7)):''))+
        (k?words(x,143,aspect+' '+v+unit,151):words(x,143,'只见外观',129)));
    })+track(0,n-1,7),
      '设原先'+aspect+' '+before+unit+'，后期资料 '+n+unit+'。'+(j?'记录对象不同。':'记录对象一致。')+(h?'规划还不能当作现实。':'有实地资料。')+
      (!k?'只有图像，不足以确认使用情况。':!j&&!h?'记录中'+(change?change>0?'增加 ':'减少 ':'变化 ')+abs(change)+unit+'。':'条件未对齐，先不作差。')];
  }];
  const patternShow=()=>['看完拼纸画节目，试着把新图样拼成左边的山景。点两张拼片各转四分之一圈，也可以请同伴操作。最后分别记录喜爱程度和自己完成的事。',[R('喜欢程度',1,3,3,'格'),C('左片转向',['朝上','朝右','朝下','朝左'],1),C('右片转向',['朝上','朝右','朝下','朝左'],3),C('谁在拼',['自己','伙伴'])],([n,a,b,k])=>{
    const tile=(j,x,y,angle,s)=>place(x,y,rect(-32,-32,64,64,sky,1,slate)+
      path(j?'M-32 -26L32 21V32H-32Z':'M-32 21L32 -26V32H-32Z',j?teal:forest)+
      (j?dot(18,-17,10,gold):tree(-19,24,.61)),s,90*angle);
    return [head('新拼图 · '+(k?'伙伴来拼':'我来拼'),ivory)+
      tile(0,57,91,0,.86)+tile(1,112,91,0,.86)+words(84,148,'参考图样',146)+
      tap(1,(a+1)%4,tile(0,220,91,a,1.14))+tap(2,(b+1)%4,tile(1,293,91,b,1.14))+
      words(255,148,!a&&!b?'拼好了':'点拼片转一转',157)+
      words(68,183,'喜欢程度',113)+repeat(3,j=>tap(0,j+1,flowerHead(157+j*65,178,.79,j<n?peach:fog))),
      '喜欢程度 '+n+' 格，'+(k?'伙伴':'我')+'拼对 '+((a===0)+(b===0))+' 片。'+(k?'还需自己试一次。':a||b?'再比较山边和太阳的位置。':'这次自己完成了新图样，可以用来说明学到的办法。')];
  },'分开看喜欢和学会'];
  const bounceRecord=()=>['我想学拍球。来翻一段模拟练习记录，自己拍或观看同伴拍。每一次球落地再回到手边记一次，两次之间接住停下就重新数。',[R('回放到',0,6,4,'次'),C('拍球人',['我在拍','同伴在拍']),C('中途',['连续拍','三次后停一下'])],([n,k,h])=>{
    const streak=h&&n>3?n-3:n,best=h?Math.min(n,3):n;
    return [head((k?'同伴':'自己')+' · 这段连拍 '+streak+' 次',ice)+rect(0,135,360,26,grass,0)+
      young(35,127,1.4,k?plum:teal,15)+
      repeat(6,j=>{const x=60+46*j;
        return tap(0,j+1,fade(j<n?1:.26,path('M'+x+' 71L'+(x+23)+' 128L'+(x+46)+' 71','none',teal,2)+
          bead(x+23,127,8,orange,earth)+words(x+23,153,j+1,29)));
      })+
      (h?line(198,62,198,154,rose,2,'4 4')+tag(198,53,'停一下',92,peach):'')+
      bead(60+46*n,71,12,orange,earth)+lineSteps(7,n,0,0),
      (k?'看同伴':'我自己')+'完成 '+n+' 次，'+(h?'设第三次后停一下。':'没有中断。')+(k?'这段不能算我会拍。':n?'记录中最多连续 '+best+' 次。':'还未见练习记录。')];
  },'检查自己的记录'];
  const drawNature=()=>['把“躬行”放进自然观察任务中。先看叶片的例图，换成一片新叶，再在右边逐笔补上轮廓、主脉和侧脉。比较读方法、看别人完成和自己试一次。',[C('实物',['短叶','长叶']),R('画到',0,3,1,'步'),C('绘图者',['我自己','伙伴']),C('说明',['不看例图','对照例图'],1)],([k,n,i,h])=>{
    const shape=(x,stage,tone)=>place(x,137,
      (stage?path('M0 1C-18 -12 -25 -30 0 -57C26 -32 16 -12 0 1Z',tone,forest,1.25):'')+
      (stage>=2?line(0,2,0,-54,forest,1.7):'')+
      (stage>=3?repeat(4,j=>path('M'+(-10+j*.6)+' '+(-14-j*9)+'l'+(10-j*.6)+' 6 '+(10-j*.6)+' -6','none',forest,1)):''),
      k?1.47:1.13);
    return [head((i?'伙伴':'我')+'的观察图 · '+['空白','叶缘','主脉','侧脉'][n],ivory)+
      tap(0,1-k,rect(11,43,128,113,mint,6)+shape(74,3,leaf))+
      tap(1,(n+1)%4,rect(193,43,155,113,paper,5,sea)+shape(267,n,'none'))+
      tap(3,1-h,h?place(167,94,sourceIcon(0,0,'书'),.74):tag(167,94,'合起',53,fog))+lineSteps(4,n,1,0),
      '选'+(k?'长':'短')+'叶，'+(h?'看了例图。':'合上例图。')+(i?'伙伴':'我自己')+'完成 '+n+' 步。'+(i||n===0?'还缺自己动手的记录。':n<3?'已经亲手试画，还可以补下一步。':'观察图有自己动手的过程，可以举出“躬行”的例子。')];
  },'核实亲自实践的证据'];
  const actionLog=(title,look,act,what,icon,q)=>['把“'+title+'”分成想做、了解、试做和能展示四格。点进度查看已有材料，再拖动记录数量。切换代做，比较哪一格能说明自己做过。',[R('进度',1,4,q,'格'),R('记录数量',1,5,2,'次'),C('谁完成',['自己','同伴'])],([n,v,k])=>{
    const done=n>2&&!k?v:0;
    return [head(['愿望',look,act,'展示'+what][n-1],ice)+
      young(49,109,1.08,k?slate:teal,done?22:0)+young(311,109,1.08,k?teal:slate,k?22:0)+
      (icon==='书'?books(181,95,v,1.4):icon==='花'?repeat(v,j=>flowerHead(112+j*34,83,.72,peach)):
       repeat(v,j=>rect(106+32*j,61,25,41,j%2?mint:gold,3,slate)+line(111+32*j,76,125+32*j,76,slate)))+
      repeat(4,j=>tap(0,j+1,tag(51+86*j,140,['想做','了解','试做','展示'][j],81,n===j+1?gold:paper)))+lineSteps(5,v,1),
      '第 '+n+' 格，'+(k?'同伴':'自己')+'的记录有 '+v+' 次。'+(n<=2?look+'属于准备，还要试。':done?'我自己试过'+act+' '+done+' 次，'+(n===4?'可以展示'+what+'。':'再看做出的结果。'):'同伴替我做，我还要自己试。')];
  }];
  const trainingRecords=()=>['只读一份模拟学习档案。这一组约定先看资料再培训，参加者才能登记通过。改变参加活动的人数和已通过评估的人数，观察看过资料、参加培训和通过评估三种记录能够确认到哪一步。仅作证据阅读。',[R('资料登记',1,10,8,'人'),R('参加记录',0,10,5,'人'),R('评估通过记录',0,10,3,'人'),C('核对',['同一组','名单未对齐'])],([a,b,c,h])=>{
    const consistent=a>=b&&b>=c,vals=[a,b,c];
    return [head(h?'分开统计':consistent?'同组逐层登记':'同组记录待核',ice)+repeat(3,j=>{
      const y=62+39*j;
      return words(57,y+6,['看过资料','参加培训','评估通过'][j],104)+repeat(10,z=>tap(j,z+1,
        dot(126+21*z,y,8,z<vals[j]?[teal,plum,clay][j]:fog)));
    })+track(2,c,10),
      '观看 '+a+' 人，参加 '+b+' 人，有通过评估记录 '+c+' 人。'+(h?'名单未对齐，不能推断哪些人完成所有阶段。':consistent?'同一组中，只有通过记录支持最后一栏。':'这三项人数与逐层登记的约定不符，需复核。')];
  }];
  const artwork=()=>['把镜头从全景移到人物，再拉远。改变两个人物之间的距离和画面明暗，看怎样为“相互支持”找到画面依据。历史日期要另查图签。',[R('人物间距',1,6,2,'格'),C('色调',['清晨','夜色']),C('视角',['全景','近看'])],([n,k,h])=>{
    const gap=15+10*n,s=h?1.16:.89;
    return [board(k?navy:sky)+dot(82,42,18,k?ivory:gold)+
      peak(86,138,1.64,k?slate:teal)+peak(290,138,1.73,k?ocean:leaf)+
      path('M0 129Q170 106 360 137V200H0Z',k?deep:grass)+
      young(180-gap/2,133,s,orange)+young(180+gap/2,133,s,plum)+
      tag(186,23,(h?'近看':'全景')+' · 相隔 '+n+' 格',166,paper)+track(0,n-1,5),
      (k?'夜色。':'清晨色调。')+(h?'人物突出。':'可见远山。')+'人物相隔 '+n+' 格。'+(gap<45?'靠在一起，可用来解释相互陪伴。':'间距拉开，需再找其他支持线索。')+'画面观察与作者想法要分开。'];
  }];
  const ship=(x,y,s,big)=>place(x,y,path('M-55 0H54L42 15H-31Z',big?ocean:red,ink,1.2)+
    (big?rect(-32,-31,65,31,ivory,2)+rect(-28,-44,28,15,clay,1)+repeat(5,j=>dot(-26+j*12,-15,3,blue)):
      path('M-28 0V-11Q0 -33 27 -11V0Z',clay,earth)+rect(-18,-11,35,11,peach)),s);
  const redShip=()=>['拖动导语里的两幅船影。先看小船的起点，再看画面怎样表现成长。切换示意比例，想一想船影大小能否说明真实速度。',[R('展开程度',0,5,3,'格'),C('比较',['同样大小','突出巨轮'],1),C('读图',['船的形象','导语比喻'])],([n,k,h])=>{
    return [head(h?'导语 · 从起步到发展':'船影 · 外形对照',sky)+rect(0,119,360,81,water,0)+
      repeat(4,j=>path('M0 '+(128+j*9)+'q20 14 40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0','none',paper,1.6))+
      ship(67,112,.91,false)+arrow(122,97,158,97,slate)+fade(.12+n*.176,ship(253,110,k?.93+n*.13:.91,true))+lineSteps(6,n,0,0),
      '展开 '+n+' 格，'+(k?'突出后一艘船。':'改成接近同样大小。')+(h?'小船和巨轮可以表现从起步到壮大。':'可比图中轮廓，不能读出真实速度。')];
  }];
  const foggyPath=()=>['同一条未来的小路，保留远处的光或改变雾的浓淡。看清哪些是景象、哪些是读者的理解。并排保留期待和迷茫，不能替叙述者决定方向。',[R('雾的浓淡',0,5,3,'档'),C('远处亮光',['关','开'],1),C('阅读',['看景象','读感受'])],([n,k,h])=>{
    return [board('#839eae')+peak(89,118,1.62,slate)+peak(265,118,1.55,ocean)+
      (k?dot(182,55,24,gold):'')+path('M0 110H360V200H0Z',leaf)+path('M40 190L182 93L305 190Z',sand)+
      repeat(n,j=>fade(.59,cloud(78+49*j,85+j%2*23,2.2)))+
      tag(180,20,h?'可能的感受':'画面线索',228,ice)+lineSteps(6,n,0,0),
      '雾 '+n+' 档，远处'+(k?'有亮光。':'没有亮光。')+(h?(n?'雾可让人想到迷茫。':'远路变得清楚。')+(k?'亮光可寄托期待。':'要查原句是否还写到期待。'):'先记所见，再联系上下文。')];
  }];
  const evidenceLayer=q=>['翻看一组独立观察。先看原来的猜想，再展开后续记录，找出哪一次不符合'+(q?'“亮点始终静止”':'“树梢每次都会动”')+'。图为课堂模拟，位置记录还不足以直接解释成因。',[R('打开至',1,4,2,'页'),C('第三页',['沿用先前','出现新情况'],1),C('图层',['观察','原来猜想'])],([n,k,h])=>{
    const contra=n>=3&&k;
    return [head(h?q?'假设始终静止':'假设每次都动':'逐页观察',q?navy:ice)+repeat(4,j=>{
      const x=49+j*87,shift=j===2&&k&&!h;
      return tap(0,j+1,fade(j<n?1:.22,rect(x-39,52,78,86,q?night:mint,5,j===2&&k?orange:sea)+
        (q?line(x,64,x,127,sea,1.5,'3 3')+dot(x+(shift?19:0),83,6,gold):
          place(x,123,tree(0,0,1.35),1,shift?0:-13)+(!shift?arrow(x+1,76,x+22,76,slate):''))+
        words(x,154,'第'+(j+1)+'页',72,q?ice:ink)));
    })+lineSteps(4,n,0),
      '打开 '+n+' 页，第三页设为'+(k?'新情况。':'原样。')+(h?'看的是假设图，切回观察核实。':contra?'第 3 页与猜想不合，需重新检查。':'目前没有反例，不能保证以后都相同。')];
  }];
  register([
    ["civics.life-story-before-after","用个人经历讲清生活处境的前后变化","阅读角讲述库尔班·吐鲁木在不同时期的生活。",'libraryChange','生活变化','家','到校时间','分钟',7,4,0],
    ["civics.everyday-change-witness","从单元导语中的见证找到生活实例","第四单元导语把时代变化与个人生活中的感受联系起来。",'libraryChange','家乡变化','书','阅读开放','小时',2,6,0],
    ["civics.future-life-description","把美好生活愿景转成可观察的生活场景","表达对未来生活的期待，可以写明谁在什么地方会遇到怎样的变化，并把想象中的情景与今天的事实分开。",'libraryChange','未来图书馆','书','开放时间','小时',4,8,1],
    ["civics.school-history-comparison","用校史实物与访谈相互印证办学变化","校史照片能呈现设施外观，老教师的讲述可补充使用情形。对照两类资料时应确认年代、地点和所谈对象。建筑照片能记录设施变化，课程表与访谈可补充使用情况。说明变化要同时交代时间和对象。",'libraryChange','校史照片比对','场','上课使用','次',2,5,0],
    ["civics.pep-one-lower-growing-roles","说出参加队活动学到了什么","图中有参观科技成果展览、学习少先队知识、主动做力所能及的事等场景。看图后说说收获。",'actionLog','参加队活动','看归位示范','整理图书','归位图书','书',3],
    ["civics.pep-one-lower-learn-by-doing","把学到的好品质用在身边的小事上","最后一页用做创新、爱劳动、懂感恩的画面提示学习榜样。选一件今天就能做到的小事。",'actionLog','学会感谢','听故事','写感谢卡','感谢卡','卡',2],
    ["civics.pep-one-lower-real-gains","用已经做成的事说明自己的收获","孩子们说起交到朋友、照顾花和学会游泳，把想做的事和已经办到的事分开。",'bounceRecord','学拍球'],
    ["civics.virtue-reading-to-practice","区分读过美德故事与在生活中落实美德","读经典可以帮助理解做人做事的道理。说明自己如何践行，还要写清在何种情境下作出了怎样的选择。",'actionLog','敬老实践','读故事','帮老人整理书架','整理记录','书',2],
    ["civics.classical-line-to-action","由古语中的关键词找出现实启示","理解经典语句时可以抓住关键字词，核对上下文，再用一件生活中的行动说明自己的理解。",'drawNature','理解躬行'],
    ["civics.school-activity-value","用自己的经历回应校园活动有没有用","校园活动有时能让我们学到课堂以外的本领。讨论活动是否有用，举出自己在活动中的收获更能说清理由。",'actionLog','校园活动','看介绍','动手种花','观察记录','花',3],
    ["civics.separate-program-pleasure-from-learning","把节目的趣味和学到的本领分开举例","喜欢节目和学会一件事可以同时发生。说收获时，试着用看到的办法完成一个新任务。",'patternShow','节目收获'],
    ["civics.training-attendance-vs-mastery","区分了解急救常识参加培训与完成技能评估","看过介绍、报名参加培训和通过技能评估是不同的记录。填写学习档案时应按已有证据描述进度，不以观看代替掌握。参加、完成与通过评估分别需要不同记录，诚实承认尚未验证的能力有助于继续学习。",'trainingRecords','档案'],
    ["civics.art-message-and-form","从作品形象解释形式如何服务主题","阅读绘画等作品时，可以先说明看到了什么，再结合背景和表现手法理解作品寄托的情感与道理。",'artwork','画面'],
    ["civics.boat-image-meaning","从船的大小变化读出单元导语的比喻","单元导语用红船和巨轮的对照回顾一段发展历程。",'redShip','船影'],
    ["civics.read-youth-metaphors","从比喻读出对未来的期待和迷茫","同一段文字可以借不同景象写青春的多种体验。理解他人的感受时要回到原句，不能替对方断定今后的选择。",'foggyPath','未来'],
    ["civics.explain-with-evidence","用观察到的现象解释故事里的疑问","故事可以充满想象。遇到想知道原因的自然现象时，我们还可以查资料、找事实，看看哪些解释站得住。",'evidenceLayer',0],
    ["civics.separate-an-explanation-from-observation-in-science-history","在科学史材料里把提出解释与观察记载分开","人们可以提出一种理解世界的说法，也可以随后记录观察并检验说法。写科学史材料时，可分别说明解释、可核对的观察及其联系。科学史中的观察与解释可以分栏记录。遇到反例时要检查自己原先的判断，并说明还要查什么。",'evidenceLayer',1]
  ],{libraryChange,actionLog,patternShow,bounceRecord,drawNature,trainingRecords,artwork,redShip,foggyPath,evidenceLayer});

  // The object icons below identify a type of source. They are not replicas
  // of an artwork, document, publication, stamp or historical photograph.
  const sourceIcon=(x,y,k)=>place(x,y,
    k==='画'?rect(-38,-27,76,54,sky,1,earth,5)+peak(0,16,.53,teal)+dot(21,-13,6,gold):
    k==='信'?rect(-37,-24,74,48,ivory,3,earth)+path('M-37 -24L0 5L37 -24','none',earth,1.6):
    k==='物'?oval(0,10,34,17,amber,earth)+rect(-30,-10,60,22,amber,2,earth)+oval(0,-9,31,10,sand,earth)+
      repeat(5,j=>line(-21+j*10,2,-21+j*10,19,earth,1)):
    k==='帐'?path('M-43 25L0 -29L46 25Z',sand,earth)+path('M-17 25L0 -24L13 25Z',slate):
    k==='碑'?path('M-28 25V-21L-5 -28L6 -17L27 -26V25Z',slate)+words(0,10,'9·18',47,paper):
    k==='票'?rect(-28,-31,56,62,paper,3,teal,3)+rect(-22,-24,44,48,sky)+
      repeat(4,j=>dot(0,-14+9*j,3.2,teal))+line(-13,18,14,18,blue,2):
    k==='述'?young(-18,19,.74)+rect(0,-20,37,22,paper,7,slate)+repeat(3,j=>dot(8+j*10,-9,2,plum)):
    k==='图'?repeat(4,j=>rect(-31+j*17,-2-j*7,12,20+j*7,j%2?blue:teal,1)):
    k==='日期'?rect(-33,-26,66,54,paper,5,slate)+rect(-33,-26,66,15,rose,5)+
      repeat(8,j=>dot(-21+j%4*14,16*Math.floor(j/4),4,sea)):
    k==='书'?books(0,19,5,1.15):
    pageIcon(0,0,k),.89);
  const exhibition=(name,items,icons,focus,info,q)=>['给“'+name+'”做展签。移动取景框，分别打开材料、说明和引用范围。图标只标材料类型。切换想说明的事项，看看还缺哪件资料。',[R('展柜位置',1,3,q,'格'),C('问题',focus),C('资料层',['看图标','展开说明','复查引文'],1)],([n,i,h])=>{
    const j=n-1,ok=i===j,x=t=>63+117*t;
    return [head(name+' · '+focus[i],ivory)+repeat(3,z=>tap(0,z+1,
      rect(x(z)-54,44,108,88,j===z?mint:paper,5,j===z?forest:sea,j===z?2.6:1)+
      sourceIcon(x(z),78,icons[z])+words(x(z),121,h||j!==z?items[z]:'图标 '+n,99)))+
      (h===2?line(x(j),132,x(i),156,ok?teal:rose,2.6,ok?'':'4 3')+tick(x(i),153,ok,.82):
        words(180,154,h?info[j]:'先查展签，不从图标补写史实',333,ink,13))+lineSteps(3,n,0),
      items[j]+'，要说明'+focus[i]+'。'+(h?info[j]+'。':'只有材料图标。')+(h===2?ok?'所查资料与问题相合。':'再打开'+items[i]+'。':'')];
  }];
  const anniversary=()=>['用另一份虚拟展览的周年标记练习年尺。将事件和后来的纪念放到各自位置，再拖动回顾文章的时间。展览时刻不会改变原事件发生的年份。',[R('纪念活动年份',2005,2025,2018,'年'),R('纪念周年数',10,50,40,'年',5),R('随后回顾',1,6,3,'年'),C('强调',['原事件','纪念活动','后来的回顾'],1)],([n,v,d,i])=>{
    const dates=[n-v,n,n+d],x=z=>27+(dates[z]-1955)*4;
    return [head('虚拟纪念活动 · '+v+' 周年',ice)+line(26,143,333,143,slate,2.1)+
      repeat(3,j=>tap(3,j,line(62+118*j,106,x(j),143,j===i?teal:slate,1.6)+
        panel(62+118*j,78,['发生','纪念','回顾'][j],dates[j]+' 年',j===i)+dot(x(j),143,5,j===i?rose:teal)))+
      track(1,v-10,40),
      n+' 年纪念 '+v+' 周年，事件在 '+(n-v)+' 年。'+d+' 年后回顾。选中'+['发生','纪念','回顾'][i]+'，登记 '+dates[i]+' 年。'];
  }];
  const journal=()=>['翻阅教材中有关《新青年》的三层记录。开关办刊记载、文章署名和读者反馈，判断哪些环节有材料可查。图标只作索引，未收录不等于没发生。',[C('办刊记载',['缺','有'],1),C('发表署名',['缺','有'],1),C('读者反馈',['缺','有']),R('位置',1,3,2,'处')],([a,b,c,n])=>{
    const present=[a,b,c],names=['创办刊物','发表文章','读者接触'],clues=['陈独秀创办刊物','李大钊撰文介绍马克思主义','在练习中另附读者记录'];
    return [head('《新青年》· '+names[n-1],ice)+repeat(3,j=>{
      const x=62+j*118;
      return tap(j,1-present[j],rect(x-51,47,102,105,present[j]?mint:fog,4,n===j+1?ocean:sea,1.7)+
        fade(present[j]?1:.25,sourceIcon(x,88,['书','署名','述'][j]))+words(x,139,present[j]?['办刊','文章','读者'][j]:'待核',89))+
        (j===2?'':line(x+48,88,x+70,88,present[j]&&present[j+1]?teal:rose,2,'3 3'));
    })+lineSteps(3,n,3),
      names[n-1]+'，'+(present[n-1]?clues[n-1]+'。':'这份材料缺失。')+'当前有 '+sum(present)+' 类记录。'+(c?'读者记录只证明对应个例。':'不能从刊物或署名直接确认谁已读过。')];
  }];
  const criterion=()=>['为成长辩论组选取证据。活动档案里有自己做计划、主动承担任务和两项都有三种记录。换一下评判标准，再看同一组材料可以支持几项判断。',[R('打开活动',1,6,4,'件'),C('标准',['自己计划','主动负责','两项同时']),C('凭据',['活动名称','附过程记录'],1)],([n,k,h])=>{
    const bits=[1,2,3,1,3,2],mask=k+1,items=['自排时间','承担联络','组织参观','预排功课','带队整理','主动值日'];
    const matches=bits.slice(0,n).filter(v=>(v&mask)===mask).length;
    return [head(['自主安排','主动承担','两项都有'][k],ice)+repeat(6,j=>{
      const x=22+56*j;
      return tap(0,j+1,fade(j<n?1:.22,rect(x-13,46,54,101,paper,4)+words(x+14,67,'记录'+(j+1),49)+
        repeat(2,t=>dot(x+14,90+27*t,9,h&&bits[j]&(1<<t)?t?plum:teal:fog))+
        (h&&(bits[j]&mask)===mask?tick(x+15,139,1,.69):'')));
    })+lineSteps(6,n,0),
      '第 '+n+' 件 · '+(h?items[n-1]:'活动名称页')+'。绿色表示计划，紫色表示负责。按'+['自己计划','主动负责','两项同时'][k]+'核对，'+(h?'有 '+matches+' 件符合。':'需补过程记录。')];
  }];
  const storyEdit=(name,parts,focus,points,q)=>['读原创片段“'+name+'”。拖动书签改变引用位置，再选推荐理由。检查引文和理由能不能互相印证。遮住具体行动，看看只有题名或结果还少了什么。',[R('选段',1,3,q,'段'),C('理由',focus),C('证据',['只见题名','附片段','核对推荐'],1)],([n,k,h])=>{
    const match=n===k+1;
    return [head('《'+name+'》 · '+focus[k],ivory)+rect(18,45,323,109,paper,8,rock)+
      repeat(3,j=>tap(0,j+1,rect(24,51+j*33,311,29,j===n-1?mint:paper,3)+words(49,71+j*33,j+1,29)+
        (h?words(184,71+j*33,parts[j],235):line(75,66+33*j,276,66+33*j,fog,6))+
        (h===2&&j===n-1?tick(315,67+j*33,match,.82):'')))+lineSteps(3,n,0),
      '第 '+n+' 段，理由是'+focus[k]+'。'+(h?points[n-1]+'。':'还需找到具体段落。')+(h===2?match?'引文扣住理由。':'试对照第 '+(k+1)+' 段。':'')];
  }];
  register([
    ["civics.artwork-and-event-date","给历史题材油画标明所画事件与作品类别","阅读角用历史题材油画局部配合对1927年史事的介绍。油画可以呈现创作者对历史事件的理解。说明南昌起义在革命历程中的位置时，要结合文字记载核对年代和事件。",'exhibition','南昌起义资料',['油画图签','事件记载','创作资料'],['画','日期','签名'],['作品类别','史事年代','创作年'],['图签说明是历史题材油画','1927年指向历史事件','需另查作品创作的年代'],1],
    ["civics.explain-revolutionary-life-from-a-museum-label","按展品说明讲清革命年代人们怎样共同生活","实物、后来创作的作品和展厅复原场景能回答的问题不同。说明卡能帮助确定年代与用途，要核实某个人的经历还需对应记录。",'exhibition','井冈山生活展',['实物说明','挑粮题材画','人物记录'],['物','画','信'],['用途','画面主题','个人经历'],['实物说明有助查明物品用途','后来作品表现挑粮故事','个人经历需要对应资料'],2],
    ["civics.global-classroom-childhood-voices","将儿童生活照片和亲历者讲述分别用于对应问题","教材将照片、亲历者的讲述和统计数字放在一起。比较它们分别能让人看见怎样的生活处境，再表达对和平的期望。",'exhibition','儿童生活资料',['上课照片','亲历者讲述','统计表'],['帐','述','图'],['可见场景','个人感受','群体数量'],['帐篷课堂只能说明所摄场面','当事人自己的感受要看讲述','群体判断要核对统计范围'],2],
    ["civics.memorial-and-song","分辨纪念碑文和歌曲各自提供的线索","活动园安排观察九一八历史博物馆前的残历碑，并聆听歌曲。残历碑以日历造型提示历史日期，歌曲表达离乡之痛。了解抗战历史时，可把日期、事件和人们的感受分别说明。",'exhibition','纪念馆的线索',['残历碑','历史资料','感受说明'],['碑','日期','述'],['日期线索','事件经过','情感'],['日历形制帮助定位历史日期','事件经过要核对史料','思乡作品可表达离乡之痛'],1],
    ["civics.translation-and-stamp","区分译本出版与纪念邮票发行","阅读材料把陈望道翻译著作的故事和纪念中文全译本出版的邮票放在一起。陈望道翻译的《共产党宣言》中文全译本为中文读者提供了阅读条件，后来发行的纪念邮票反映后人对这一事件的纪念。",'exhibition','翻译与纪念',['修改稿','中文全译本','纪念邮票'],['稿件','书','票'],['修改过程','中文阅读','后世纪念'],['修改痕迹需查手稿','译本为中文读者提供阅读条件','后来的邮票纪念译本出版'],3],
    ["civics.global-classroom-memory-date","按事件和纪念活动的先后说明铭记历史的意义","读教材的纪念活动资料时，留意原事件发生的年代和后来纪念的年份。纪念活动提供了了解人们怎样珍惜和平的例子。",'anniversary','纪念'],
    ["civics.magazine-and-writer","区分刊物创办者和撰文者","本页介绍《新青年》与陈独秀、李大钊等人的活动。研究中国共产党成立前的思想传播，可把办刊、撰文和读者接触新思想的过程连起来，分别注明参与者。",'journal','办刊'],
    ["civics.debate-growth-evidence","在成长辩论中把论据对应到判断标准","判断是否长大可以分自主安排、承担责任等方面。辩论时要先说明标准，再用对应的事例支持观点。",'criterion','辩论'],
    ["civics.conviction-in-context","结合人物所处困境解释信念与选择","读人物故事时，先还原当时有哪些困难和选择，再看人物怎样做、怎样说明原因，用事实支持品质判断。",'storyEdit','一盏灯',['山路难走','想让村里孩子也能借书','每月带书进村'],['困难','信念','行动'],['山路说明不便','愿望说明为何坚持','定期送书是可见行动'],2],
    ["civics.humanistic-spirit-in-stories","从故事情节说明作品传达的人文精神","作品可以借人物选择表现勇于追求、坚持不懈等精神。说明感悟时应指向具体情节，不能只靠作品名称。",'storyEdit','小小渡口',['第一道桥被冲坏','反复试搭新桥','终于连通两岸'],['困境','坚持','结果'],['面临断桥','多次试搭表明坚持','连通是结果'],2],
    ["civics.virtue-book-recommendation","以可查的故事片段和理由推荐美德读物","推荐读物时可交代书名，选一段与主题有关的情节，说明人物的选择给读者怎样的启发。",'storyEdit','放学以后',['发现同伴找不到图书','陪伙伴查编号','两人找到图书'],['观察需要','乐于助人','事情结果'],['看到了同伴的困难','陪同查找是帮助','找到图书是结果'],2],
    ["civics.work-recommendation","用作品中的具体片段说明推荐理由","推荐歌曲、图书或影片时，先说明作品及其表现对象，再选取具体片段解释它如何扣合活动主题。",'storyEdit','舞台背后',['纸景立不稳','两人分别扶稳和连接','舞台搭好'],['难处','协作','结果'],['展示出结构问题','分工和配合相互衔接','完成是共同结果'],1],
    ["civics.trace-a-personal-dream-to-an-experience","把一个人的梦想与促成它的经历连起来","介绍梦想时，一句话可以说希望将来做什么，另一句话可以说第一次有这个想法是因为看见、听说或尝试了什么。",'storyEdit','小画册',['看到一座老桥','想把家乡画下来','开始画桥头'],['起因','梦想','第一步'],['见到老桥是起因','想画家乡是愿望','动手画是行动'],2]
  ],{exhibition,anniversary,journal,criterion,storyEdit});

  const sharedPurpose=(name,people,steps,benefit,together,art,q)=>['按教材主题编排两份简记。点开人物或情境，分别查看各自的行动与受益对象。滑动两侧对照层，分清共同追求和各自的实际做法。图示不表示真实人物外貌。',[C('先查',people,q),R('翻至',1,3,2,'层'),C('视图',['只看一方','并排比较'],1),C('栏目',['做了什么','帮助谁'])],([i,n,k,h])=>{
    return [head(name+' · '+(h?'受益对象':'实际行动'),ice)+repeat(2,j=>{
      const x=90+180*j,selected=k||i===j,pic=art[j];
      return tap(0,j,rect(x-81,42,162,94,j===i?mint:paper,6)+
        words(x,61,people[j],149)+
        (selected?(name==='科学家的接力'?place(x-41,88,pageIcon(0,0,'归来'),.57):young(x-40,104,.72,j?plum:teal))+
          (pic==='树'?tree(x+33,109,1.01):pic==='家'?house(x+34,106):pic==='书'?books(x+35,105,4,.86):pic==='水'?drop(x+36,89,1.2):sourceIcon(x+26,89,pic))+
          words(x,128,n===1?'先认清对象':h?benefit[j]:steps[j],152):
          words(x,101,'点开对照',111)));
    })+words(181,157,n===3&&k?together:'先查 '+people[i]+' · 第 '+n+' 层',315)+lineSteps(3,n,1),
      '先看'+people[i]+'，第 '+n+' 层。'+(h?'帮助'+benefit[i]+'。':'记录为'+steps[i]+'。')+
      (k?n===3?'共同点是'+together+'，做法仍要分开说明。':'对方是'+people[1-i]+'，继续核对。':'只有这一方不能概括共同点。')];
  }];
  const celebrate=q=>['给两组孩子安排不同的活动。点场景切换'+(q?'自己挑书和陪伴家人':'画家乡和写祝福')+'，移动人数标记。看看能否用不同方式表达快乐或共同祝福。',[R('甲组人数',1,5,2,'人'),C('甲组方式',q?['挑书','陪家人']:['画家乡','祝福卡']),C('乙组方式',q?['挑书','陪家人']:['画家乡','祝福卡'],1),C('旁白',['只看活动','读孩子的话'],1)],([n,a,b,h])=>{
    const names=q?['挑书','陪家人']:['画家乡','送祝福卡'];
    return [head(q?'节日的快乐':'国庆的祝福',ivory)+repeat(2,j=>{
      const x=90+180*j,i=j?b:a,v=j?6-n:n;
      return tap(j+1,1-i,rect(x-82,43,164,116,paper,6)+
        (q?i?young(x,97,1.02,teal):books(x,91,5):i?pageIcon(x,78,'祝福',peach):house(x,93,1.5))+
        repeat(v,t=>young(x-(v-1)*14+t*28,137,.56,j?plum:blue))+
        words(x,154,h?q?i?'团聚真开心':'我找到了好书':'祝福祖国':names[i],146));
    })+lineSteps(5,n,0),
      '甲组 '+n+' 人'+names[a]+'，乙组 '+(6-n)+' 人'+names[b]+'。'+(h?q?'可以从自己的活动说快乐。':'表达的祝福相同。':'先看做了什么，再读小朋友的说明。')];
  }];
  const dailyCare=()=>['学校有四张公共桌。日常整理会留下记录，拖到一周末，再加入一天的缺页。比较实际观察到的可用桌数和能证明确实检查过的天数。',[R('读到第几天',1,5,4,'天'),C('记录',['齐全','周三缺页'],1),R('当天可用',0,4,3,'张')],([n,h,c])=>{
    const days=n-(h&&n>2?1:0);
    return [head('桌椅维护 · '+days+' 天可查',ice)+
      repeat(5,j=>tap(0,j+1,tag(43+69*j,58,h&&j===2?'缺页':'周'+'一二三四五'[j],62,j>=n?fog:h&&j===2?peach:mint)))+
      repeat(4,j=>tap(2,j+1,place(46+89*j,132,line(-22,-24,-22,13,earth,4)+line(22,-24,22,13,earth,4)+
        rect(-33,-30,66,9,j<c?clay:slate,2)+(j<c?tick(0,-8,true,.86):tick(0,-8,false,.86)))))+
      lineSteps(5,c,2,0),
      '查看 '+n+' 天，'+(h?'周三缺页。':'记录齐全。')+'有 '+days+' 天可核对，当天另观察到 '+c+' 张可用。'+(days===1?'一次维护还不能看出坚持。':days<n?'只能确认有记录的几天，缺页不等于没做。':'这几天一直有维护记录。')];
  }];
  const beetleWatch=()=>['看一个由观察故事启发的小例子。把放大窗移到同一处树皮，再看不同时刻的小虫是否还在。切换成每次换地方，看看哪些记录可以比较。',[R('观察时刻',1,5,3,'次'),R('第一处位置',1,3,2,'格'),C('办法',['保持位置','每次换位置'])],([n,p,k])=>{
    const i=k?(p+n-2)%3:p-1,spot=[0,1,1,2,2][n-1],hits=Array.from({length:n},(_,j)=>[0,1,1,2,2][j]===(k?(p-1+j)%3:p-1)).filter(Boolean).length;
    return [head('观察记录 · '+(k?'变换地点':'同一处'),grass)+repeat(3,j=>tap(1,j+1,rect(16+110*j,47,108,96,[amber,sand,amber][j],5,earth)+
      repeat(4,t=>line(37+t*22+110*j,53,31+t*22+110*j,136,clay,1.4))+
      (j===spot?bug(69+110*j,103,1.15):'')))+
      dot(69+110*i,96,43,'#ffffff33',navy,4)+line(99+110*i,129,121+110*i,150,navy,8)+lineSteps(5,n,0),
      '从第 '+p+' 格开始，看了 '+n+' 次，当前第 '+(i+1)+' 格，'+(spot===i?'看到小虫。':'没看到小虫。')+'一共看见 '+hits+' 次。'+(k?n===1?'下一次会换地方。':'换过地点。':'同一处可以连续观察。')];
  }];
  const volunteer=()=>['青年想让村里的孩子读到书。登记他能使用的培训机会、亲自出车天数和实际送书量。切换成计划单，比较愿望、条件和可查的贡献。',[C('社会条件',['没有培训记录','有图书馆培训'],1),R('送书天数',0,5,3,'天'),R('每天图书',2,10,6,'本'),C('凭证',['计划单','签收单'],1)],([a,n,b,h])=>{
    return [head('流动书车 · 模拟'+(h?'签收单':'计划单'),ice)+house(39,96,1.05,slate)+
      house(318,96,1.18)+tree(277,92,.86)+line(14,116,346,116,slate,9)+
      bus(74+43*n,106,.85)+tag(159,64,a?'有培训支持':'条件待查',154,a?mint:peach)+
      words(186,149,(h?'送达':'拟送')+' '+n*b+' 本',247)+lineSteps(6,n,1,0),
      (a?'图书馆培训属于支持条件。':'没有附上培训记录。')+n+' 天，每天 '+b+' 本。'+(h?'按签收单，送达 '+n*b+' 本。':'共计划 '+n*b+' 本，不能计为已送达。')];
  }];
  register([
    ["civics.different-generations-shared-hopes","从几代人的话语中找出共同愿望","活动园并列不同时期人物的话，请学生联系几代人的共同追求来读。",'sharedPurpose','两代人的愿望',['长辈','年轻人'],['盼有学校','盼有更多书'],['村里学生','爱读书的孩子'],'改善孩子的学习条件',['家','书'],1],
    ["civics.mission-and-deeds","用不同时期人物的事迹解释共同追求","理解初心使命时，可以把不同年代人物的岗位、行动与受益对象列在一起，从各自贡献中归纳共同追求。",'sharedPurpose','不同岗位',['建设者','志愿者'],['改善供水','陪老人读报'],['取水村民','当地老人'],'让人们生活得更好',['水','书'],0],
    ["civics.next-generation-value","找出两代人接着做的同一件有意义的事","书中讲到钱学森、黄大年等科学家学成回国报效祖国。",'sharedPurpose','科学家的接力',['钱学森','黄大年'],['学成后回国','归来贡献本领'],['祖国建设','祖国建设'],'用所学报效祖国',['书','家'],1],
    ["civics.pep-eight-upper-contexts","用不同历史时期的事迹说明共同的担当精神","保留不同背景，再概括共同的迎难而上，避免混淆史事。",'sharedPurpose','不同时代的担当',['革命年代','和平时期'],['艰难中坚持','帮助恢复生活'],['同行伙伴','受灾群众'],'在困难面前承担责任',['树','家'],0],
    ["civics.work-study-and-dignity","从不同奋斗经历中提取共同的成长启示","比较成长故事时，可以先分开写每个人的具体困难和选择，再概括共同体现的品质，避免要求所有人走同一路径。",'sharedPurpose','两种成长故事',['伙伴甲','伙伴乙'],['分担家务','坚持订正'],['家人','自己'],'在日常行动中坚持',['家','书'],1],
    ["civics.national-day-many-voices","从不同庆祝方式中听出共同祝福","国庆场景中有人歌唱，有人送上祝福，还有人一起参加庆祝活动。",'celebrate',0],
    ["civics.pep-one-lower-different-joy","说出不同过节方式中的快乐","四幅图里有伙伴一起玩、给家人表演、参加社区活动和选书。看孩子们为什么开心。",'celebrate',1],
    ["civics.ordinary-role-sustained-service","用持续尽责的细节写出平凡工作的意义","平凡岗位上的认真负责可以持续给别人带来便利。选择事例时，注意日常坚持的行动和行动产生的作用。",'dailyCare','桌椅'],
    ["civics.patient-observer","从观察故事中体会耐心和专注","读法布尔小时候的故事，可以留意他把目光放在哪件小事上，又用怎样的行动表现持续的兴趣。",'beetleWatch','观察'],
    ["civics.pep-eight-upper-biography","从人物经历串起社会条件、个人志向与实际贡献","立志在前，培训提供支持，送书则是可见的服务。",'volunteer','书车']
  ],{sharedPurpose,celebrate,dailyCare,beetleWatch,volunteer});

  const speech=(x,y,t,w=142,c=paper,tip=1)=>place(x,y,rect(-w/2,-18,w,36,c,9,sea,1.2)+
    path('M'+tip*22+' 17l'+tip*9+' 10h-3l'+(-tip*21)+' -10Z',c)+words(0,5,t,w-12));
  const lateMeet=()=>['约定 8 点开始。把时针旁边的分针往后拨，点两人的说法，分别看看迟到者说明了什么、等候者担心什么。图中想法来自虚构对话。',[R('迟到时间',1,20,7,'分'),C('原因',['还没说明','班车晚点'],1),C('我说',['说明原因','也问等候感受']),C('同伴说',['还在担心','已听到说明'])],([n,k,i,h])=>{
    const angle=(m,r)=>[180+r*sin(6*m),88-r*cos(6*m)];
    return [board(ice)+tap(1,1-k,speech(79,32,k?'班车晚点了':'让我说明一下',151,mint,-1))+tap(3,1-h,speech(281,32,h?'我听到了':'会赶不上吗',149,peach))+
      young(50,132,1.16,teal)+young(314,132,1.16,plum)+
      dot(180,88,49,paper,ocean,3)+repeat(12,j=>dot(...angle(j*5,42),2.1,slate))+
      line(180,88,...angle(40+n/12,25),ocean,4)+line(180,88,...angle(n,37),rose,2.3)+
      dot(180,88,4,ink)+tap(2,1-i,tag(179,149,i?'你等着急了吗？':'我晚了 '+n+' 分',216,i?mint:paper))+lineSteps(20,n,0),
      '8 点 '+n+' 分。迟到者'+(k?'讲了班车晚点。':'还没讲原因。')+(i?'也问到同伴的感受。':'只说了自己的情况。')+(h?'同伴表示听到了。':'同伴担心赶不上。')];
  }];
  const medal=()=>['模拟赛后介绍。先调整颁奖名额，再选一位参赛者。比较获奖与未获奖者的介绍方式。评价成绩和称呼一个人是两件事。',[R('领奖名额',1,4,2,'名'),R('正在介绍',1,6,5,'名'),C('称呼规则',['按参赛号','只尊重领奖者'])],([m,n,h])=>{
    const award=n<=m,kind=!h||award;
    return [head('第 '+n+' 名 · '+(award?'获奖':'参加比赛'),ice)+repeat(6,j=>{
      const x=33+59*j,y=129-(j<m?22:0);
      return tap(1,j+1,rect(x-24,46,48,110,n===j+1?mint:paper,6)+
        young(x,y,.72,n===j+1?teal:slate)+(j<m?bead(x,61,9,gold,earth):'')+
        words(x,147,'名次 '+(j+1),46,ink,12));
    })+tag(180,179,h?'称呼跟名次走':'都用正式称呼',195,h?peach:mint),
      '共 '+m+' 个奖项，选中第 '+n+' 名。'+(award?'按名次领奖。':'没有领到奖项。')+(h?'这套称呼规则把尊重和奖励混在一起。':'所有参赛者都被尊重。')+(kind?'当前可用参赛号介绍。':'应恢复正式称呼。')];
  }];
  const messageTrail=()=>['观察一份虚构的邀请记录。先看发出和收到，再补上同伴的说明，比较消息状态与猜测的动机。发送、阅读和回应各是一条独立证据。',[R('追踪到',1,4,2,'步'),C('同伴说明',['稍后才看到','已经在准备']),C('我的回应',['先问是否收到','先断定不理我'])],([n,k,h])=>{
    const got=n>=2,seen=n>=3;
    return [head(['已经发出','消息送达','显示已读','收到回复'][n-1],ice)+
      young(38,131,1.04,teal)+young(323,131,1.04,plum)+
      arrow(69,68,282,68,teal)+place(got?245:105,68,sourceIcon(0,0,'信'),.67)+
      (n===4?arrow(272,113,79,113,plum):'')+tap(1,1-k,tag(181,111,n===4?k?'我在准备':'我刚看到':seen?'没有原因说明':got?'送达，未显示已读':'等待送达',154,k?mint:paper))+
      words(181,132,n===4?'':'待验证 · '+(k?'在准备':'刚看见'),190,slate,12)+tap(2,1-h,words(181,153,h?'他故意不理我？':'你收到邀请了吗？',248,h?rose:forest))+lineSteps(4,n,0),
      '第 '+n+' 步。设定的说明是'+(k?'在准备。':'稍后才看到。')+(n===4?'已有本人回复。':'尚无本人解释。')+(h?'猜测不能直接作结论。':'询问可以补充信息。')];
  }];
  const aisle=()=>['横向移动展牌，让读者能看到，也让推车能沿直线从入口通过。调整通行需求再重看。展廊宽 10 格，展牌宽 2 格。每格只作模型单位，不是建筑规范。',[R('展牌左边',0,8,4,'格'),R('推车要留',1,6,5,'格'),C('通过位置',['左侧','右侧']),C('标题',['朝前','背向读者'])],([n,w,k,h])=>{
    const x=30+30*n,g=k?8-n:n,fit=g>=w,mid=k?330-w*15:30+w*15;
    return [head('通道俯视 · '+(k?'右':'左')+'侧空 '+g+' 格',ice)+
      rect(30,39,300,116,paper,0,slate)+frame(30,39,300,116,10,1,sky)+
      rect(mid-w*15+3,43,w*30-6,108,fit?'#75caa85c':'#de867d55',5)+
      arrow(mid,140,mid,fit?52:115,fit?teal:rose,4)+
      tap(3,1-h,rect(x,70,60,46,h?slate:gold,3,earth)+words(x+30,90,h?'背面':'展牌',54,h?paper:ink)+line(x+18,104,x+42,104,h?paper:ink,2)+line(x+18,110,x+42,110,h?paper:ink,2))+
      drag(0,rect(x,95,60,21,'transparent',3),30)+track(0,n,8,30,180,240)+words(317,185,'留 '+w,63),
      '左 '+n+' 格，右 '+(8-n)+' 格。选'+(k?'右':'左')+'侧，需要 '+w+' 格，'+(fit?'可以通过。':'这边不够。')+(h?'标题背向读者。':'读者可以看到标题。')+(fit&&!h?'两项都满足。':'再安排一下。')];
  }];
  const newName=()=>['同学最初没有表态，后来明确表示不喜欢这个外号。翻到这句反馈后，改变下一次的称呼和回应。示例不用真实姓名。',[R('交流轮次',1,3,2,'轮'),C('下一次',['继续外号','改用名字'],1),C('回应',['先停下并道歉','解释只是好玩'],1)],([n,k,h])=>{
    return [head(['第一次称呼','同伴明确回应','再见面'][n-1],ice)+
      tap(1,1-k,speech(85,70,n===1?'用了外号':k?'改叫名字':'还是外号',147,mint,-1))+
      speech(274,70,n===1?'还没回应':'请别这样叫我',153,peach)+young(56,144,1.03,teal)+young(304,144,1.03,plum)+
      tap(2,1-h,tag(179,128,h?'只是好玩':'抱歉，我停下',141,h?peach:paper))+lineSteps(3,n,0),
      '第 '+n+' 轮。'+(n===1?'未回应不等于同意。':'同伴已明确反对。')+(k?'下次改用名字。':'仍用外号会忽略对方意愿。')+(h?'说好玩不能代替停止。':'先停下并道歉。')];
  }];
  const supper=()=>['客人告诉你想吃多少小块点心。先摆一盘，再决定要不要按需添一轮。试试每种安排留下多少。数字只练习待客和节约，不表示膳食建议。',[R('客人想要',1,8,5,'块'),R('先端上',1,8,3,'块'),C('再添',['不添','按需再添'],1)],([a,b,h])=>{
    const extra=h?Math.max(0,a-b):0,total=b+extra,left=Math.max(0,total-a);
    return [head('客人希望 '+a+' 块 · '+(h?'按需添':'先不添'),ivory)+
      oval(116,100,102,54,paper,teal,3)+oval(116,100,91,44,'none',sky,2)+
      repeat(total,j=>{
        const x=58+j%4*39,y=83+34*Math.floor(j/4);
        return tap(1,j+1,bead(x,y,13,j>=a?peach:j>=b?gold:amber,earth)+repeat(3,t=>dot(x+5*cos(120*t),y+5*sin(120*t),1.8,earth)));
      })+young(281,135,1.2,plum)+speech(282,59,'我想要 '+a+' 块',120)+lineSteps(8,b,1),
      '想要 '+a+' 块，先放 '+b+' 块。'+(h?'再添 '+extra+' 块。':'这次没有再添。')+'剩 '+left+' 块，'+(total<a?'还少 '+(a-total)+' 块。':left?'下次先少放些。':'刚好够。')];
  }];
  const twoJobs=()=>['两人一起做展板，甲想画图，乙想写图名。先把两项工作分给伙伴，再点亮已经完成的部分。看看两条意见有没有都得到回应。',[C('甲负责',['画图','图名']),C('乙负责',['画图','图名']),R('交来的作品',0,2,2,'份')],([a,b,n])=>{
    const art=n&&!a||n===2&&!b,name=n&&a||n===2&&b;
    return [head('收到 '+n+' 份作品',ice)+rect(84,44,192,114,paper,3,slate,2)+
      (art?house(170,120,1.3)+tree(219,119,1.3):rect(124,64,110,53,sky,4))+
      words(179,145,name?'校园一角':'图名还空着',153)+
      repeat(2,j=>tap(j,1-[a,b][j],young(41+j*278,118,.93,j?plum:teal)+
        tag(42+j*278,139,label(j)+([a,b][j]?' 图名':' 画图'),76,j?wash:mint)))+lineSteps(3,n,2,0),
      '甲'+(a?'写图名':'画图')+'，乙'+(b?'写图名':'画图')+'，交来 '+n+' 份。'+(art&&name?'图和图名都有了。':'还有内容没完成。')+(!a&&b?'两个人都按自己的想法参与。':'再听听他们的意见。')];
  }];
  const doorHelp=()=>['同伴抱着资料来到门口。改变占用的手数，打开门或先放下手里的物品。看看哪一件小事正好解决眼前的不便。',[R('被占用的手',0,2,2,'只'),C('门口',['关着','已经打开']),C('我来',['先问是否需要','帮忙扶门','只说加油'])],([n,k,h])=>{
    const clear=k||h===1||n<2;
    return [head(clear?'能打开或通过':'当前腾不出手',ice)+
      rect(223,41,90,117,earth,2)+rect(230,48,76,110,k||h===1?grass:sand,2)+
      (k||h===1?rect(226,45,13,112,clay):dot(289,101,5,earth))+
      tap(2,h===1?0:1,young(201,139,.95,plum,h===1?18:0))+
      young(78,136,1.18,teal)+repeat(n,j=>books(60+j*39,133-j*5,3,.61))+
      arrow(110,99,167,99,deep)+lineSteps(3,n,0,0),
      '占 '+n+' 只手，门'+(k?'原本开着。':'原本关着。')+['先听同伴的需要。','我帮忙扶门。','只说了加油。'][h]+(!k&&n===2?'双手不空，扶门正好有用。':'眼下也许不需要帮忙开门。')];
  }];
  const orderCheck=()=>['核对一份虚构文具订单。点击色样和到货数，先写下看见的差别，再独立选择沟通请求。提出请求不会自动改变记录或保证处理结果。',[C('约定颜色',['紫','绿']),C('到货颜色',['紫','绿'],1),R('收到数量',1,5,2,'本'),C('希望',['核对订单','商量更换'])],([a,b,n,h])=>{
    return [head('模拟沟通 · '+(h?'希望商量更换':'希望核对'),ice)+repeat(2,j=>{
      const x=91+j*178,v=j?n:3,c=j?b:a;
      return tap(j,1-c,rect(x-82,40,164,113,paper,5)+words(x,66,j?'收到':'订单',112)+
        repeat(v,z=>rect(x-13+27*(z-(v-1)/2),80,24,36,c?teal:plum,3,ink))+
        words(x,141,(c?'绿色':'紫色')+' · '+v+' 本',135));
    })+lineSteps(5,n,2),
      '订单'+(a?'绿':'紫')+'色 3 本，看到'+(b?'绿':'紫')+'色 '+n+' 本。'+(a===b&&n===3?'这两项相同。':(a!==b?'颜色不同。':'')+(n!==3?'数量不同。':''))+'希望'+(h?'商量更换。':'核对订单。')];
  }];
  register([
    ["civics.explain-delay-feelings","在迟到情境中说清原因和双方的感受","教材请同学分角色体验迟到者的着急和等候者的担心。",'lateMeet','相约'],
    ["civics.global-classroom-dignity-place","说明比赛名次为何不能决定谁配有体面的称呼","阅读教材关于平等和人格尊严的材料，再区分表彰成绩的差别和称呼一个人时应有的尊重。",'medal','称呼'],
    ["civics.global-classroom-rethink-delay","遇到小摩擦时先为另一种可能留出余地","生活里难免遇上不如意的事。试着把亲眼看到的情况同自己生气时猜测的原因分开，再考虑如何回应。",'messageTrail','消息'],
    ["civics.life-aware-decision","在作决定前把他人的处境也考虑进去","敬畏生命可以表现在作决定前认真考虑后果。除了自己的便利，还应想到他人的行动需要和可能受到的影响。",'aisle','展牌'],
    ["civics.nickname-after-refusal","根据被称呼者的反馈及时停止冒犯","一个称呼是否合适，要听取被称呼者的感受。对方已明确反对时，应停止使用并为造成的不适道歉。",'newName','反馈'],
    ["civics.replace-hosting-surplus-with-responsive-service","用按需添餐表达待客的心意","担心客人吃不够，可以先问喜好，少量上桌，吃完再添。是否用心可以看主人有没有照顾客人的意愿。",'supper','点心'],
    ["civics.restate-two-class-discussion-ideas-before-naming-the-shared-work","先说清两条意见，再找能一起做的事","第18页的班级生活图把一起讨论和一起劳动等活动并列，邀请孩子用自己的班级经历作介绍。",'twoJobs','合作'],
    ["civics.school-life-kindness-opens","从小动作看出怎样为身边人提供恰好的便利","活动园画出了为搬东西的人扶门、提醒同学书包没拉好等情景。发现对方眼下的不便，往往只需要一个合适的小动作。",'doorHelp','开门'],
    ["civics.shopping-request-facts","遇到购物问题时把实际情况和希望的处理分开说","购物情境中，发现商品与原来的约定不一致，可以先整理看到的差别，再和家人商量怎样提出清楚的请求。",'orderCheck','订单']
  ],{lateMeet,medal,messageTrail,aisle,newName,supper,twoJobs,doorHelp,orderCheck});

  const puzzleNotice=()=>['学校发出一张不完整的出发单，大家想知道集合时间和地点。点答复里的信息，放回出发单，再看看还要问什么。',[C('第一份答复',['带水杯','早上八点','在东门']),C('第二份答复',['在东门','带水杯','早上八点']),C('原问题',['时间和地点','只问时间','只问地点'])],([a,b,k])=>{
    const included=[a,(b+2)%3],time=included.includes(1),site=included.includes(2);
    const todo=[!time&&k!==2?'几点集合':'',!site&&k!==1?'在哪集合':''].filter(Boolean);
    return [head('出发单 · '+['何时、何地？','何时集合？','何处集合？'][k],ice)+
      repeat(2,j=>{
        const x=90+j*180,t=included[j],to=[298,62,180][t];
        return tap(j,((j?b:a)+1)%3,tag(x,61,['带上水杯','早上八点','在东门'][t],148,paper)+
          arrow(x,77,to+(j?6:-6),114,t?teal:sea));
      })+repeat(3,j=>tap(2,j<2?j+1:0,rect(8+118*j,118,108,73,j<2&&(k===0||k===j+1)?mint:paper,8)+
        words(62+118*j,143,['时间','地点','用品'][j],94,slate,14)+words(62+118*j,175,[time?'八点':'待追问',site?'东门':'待追问',included.includes(0)?'水杯':'未提及'][j],94))),
      '答复给了'+[time?'时间':'',site?'地点':'',included.includes(0)?'用品提示':''].filter(Boolean).join('和')+'。'+(todo.length?'还要问'+todo.join('、')+'。':'原来要问的内容都能对上。')+(a===included[1]?'两份答复重复了。':'')];
  },'检查还有什么没问到'];
  const artGift=()=>['我想画一张图，还缺画笔，也盼有人一起想办法。点开画盒，邀请家人加入，看看能记下哪些具体帮助。',[R('拿到彩笔',0,3,1,'支'),C('陪伴',['自己想','家人鼓励我','一起想办法']),C('收获簿',['看用具','听话语'])],([n,k,h])=>{
    const colors=[clay,teal,plum],say=['我先想想','你可以试试','一起画什么？'];
    return [head('收获簿 · '+(h?'陪伴与鼓励':'摸得到的用具'),snow)+
      rect(12,42,153,114,paper,9,h?fog:teal,2)+rect(176,42,171,114,ice,9,h?teal:fog,2)+
      tap(2,0,rect(29,53,119,64,ivory,4,slate)+repeat(3,j=>line(44,66+18*j,124,66+18*j,j<n?colors[j]:fog,9)+path('M125 '+(61+18*j)+'l13 5l-13 5Z',j<n?colors[j]:fog))+
      words(88,141,n?'得到 '+n+' 支':'还没拿到',133))+
      tap(1,(k+1)%3,young(221,143,.78,teal)+(k?young(293,143,1.02,plum):'')+speech(260,70,say[k],148,paper,k?1:-1))+
      lineSteps(4,n,0,0),
      (h?'听话语。':'看用具。')+(n?'多了 '+n+' 支笔可以用。':'还缺画笔。')+(k===2?'有人陪着商量画什么。':k?'听到了鼓励。':'暂时自己构思。')+(n&&k?'两种帮助都能说具体。':'')];
  }];
  const beforeHelp=()=>['放学后几本书掉在走道上。拖动回放条，看见同伴遇到困难时，我为什么愿意上前？书都拾起后，我说了什么？点画面可以换一种结尾。',[R('回放',1,4,2,'幕'),C('我的打算',['想帮他收好','想一起清出路']),C('完成后我说',['我很开心','我松了一口气'])],([n,a,b])=>{
    const left=[4,4,2,0][n-1],plan=a?'一起清出路':'帮他拾起来',later=b?'松了一口气':'很开心';
    return [head(['遇到困难','想去帮忙','一起拾书','收好以后'][n-1],ivory)+
      rect(4,121,352,39,fog,3)+line(7,150,352,150,sea,2,'12 7')+young(285,121,1.19,teal)+young(n<3?60:131,121,1.1,plum)+
      repeat(4,j=>place(j<left?165+28*j:249,j<left?137+(j%2)*7:114-(j-left)*7,rect(-12,-3,25,7,[clay,teal][j%2],1,ink),1,j<left?j*14-20:0))+
      tap(1,1-a,tag(94,53,(n<2?'备选 · ':'打算 · ')+plan,162,n===2?mint:paper))+
      tap(2,1-b,tag(266,53,(n===4?'后来 · ':'预设 · ')+later,156,n===4?peach:paper))+lineSteps(4,n,0),
      '我打算'+plan+'，结束后感到'+later+'。'+(n===1?'回到起因，伙伴掉了书。':n===2?'愿意帮忙的原因在行动前就有了。':n===3?'还有两本在地上。':'书都拾起来了，这时才记录完成后的感受。')];
  },'对照起因和感受'];
  const witnessWindows=()=>['看小凡在家、小组活动和课堂中的三个片段。先定一条评价，再点窗口找看见这件事的人。合上遮帘，试试只有评价时还缺什么。',[C('评价',['会整理','肯合作','观察仔细']),C('记录人',['家人','同组同学','老师'],1),C('活动记录',['关上','翻开'],1)],([k,i,h])=>{
    const people=['家人','同组同学','老师'],acts=['按高矮整理书','与伙伴合画图','对着叶片画纹'],judgments=['会整理','肯合作','观察仔细'];
    return [head('哪次活动看得出「'+judgments[k]+'」？',ice)+repeat(3,j=>{
      const x=64+116*j,on=i===j;
      return tap(1,j,rect(x-54,41,108,112,on?mint:paper,8,on?teal:fog,on?2:1)+
        (on&&h?[books(x,102,6,1.35),young(x-24,105,.87)+young(x+22,105,.87,plum)+place(x,102,sourceIcon(0,0,'画'),.55),leafBlade(x,107,1.02,14)+toolIcon(x+5,105,1,.69)][j]:
          repeat(5,r=>rect(x-45,49+r*13,90,12,r%2?sea:sky,2)))+words(x,141,people[j],98));
    })+tap(2,1-h,tag(180,176,h?acts[i]:'掀开这扇窗',228,h&&k===i?mint:paper)),
      '想核实“'+judgments[k]+'”。'+people[i]+(h?'见到小凡'+acts[i]+'。这件事能说明这次'+judgments[i]+'。'+(k!==i?'换个活动再核对。':'保留具体场合。'):'的活动记录尚未翻开。')];
  },'核对评价来源'];
  const listening=()=>['伙伴在接力活动中被误会。点击他的对话框听下去，试着回应他的感受，再看他此刻是否想听办法。对话只是课堂演练。',[R('听到',1,3,2,'句'),C('我回应',['你有点担心？','你觉得委屈？','我替你去说']),C('伙伴的心愿',['还想倾诉','想听办法'])],([n,k,h])=>{
    const account=['大家说我忘了','我明明转告过','我很委屈'],reply=['你有点担心？','你觉得委屈？','我替你去说'],ok=n===3&&k===1;
    return [board(ice)+tap(0,n===3?1:n+1,speech(87,32,account[n-1],156,mint,-1))+
      tap(1,(k+1)%3,speech(273,32,reply[k],157,ok?mint:paper))+
      young(52,129,1.26,teal)+young(305,129,1.26,plum)+
      repeat(3,j=>tap(0,j+1,bead(136+44*j,82,16,j<n?teal:paper)+words(136+44*j,87,j+1,24,j<n?paper:ink)))+
      tap(2,1-h,tag(180,133,h?'想听你的建议':'我还想说说',166,peach))+lineSteps(3,n,0),
      '听到第 '+n+' 句，我回应“'+reply[k]+'”。'+(n<3?'先听完整件事。':ok?'回应了伙伴说出的感受。':k===2?'先确认他是否想让你代他说。':'再核对他用的感受词。')+(h?'伙伴想听办法，可以商量。':'伙伴还想说，先留时间听。')];
  },'核对我听到了什么'];
  const borrowedHelp=()=>['报名表上有两个展台，我找不到自己的摊位。点同伴试试不同提示，再在楼上简图中点选自己的位置，替自己补上当时的感受。感受由你选择。',[C('我的展台',['绘画','阅读']),C('同伴提示',['说在楼上','带我到相应桌旁','说清左右'],2),C('我走到',['入口','左桌','右桌']),C('我当时',['还在犹豫','松一口气'])],([g,a,p,h])=>{
    const x=[180,78,282][p],loc=['入口','左桌','右桌'],hint=['在楼上','我带你去',g?'在右桌':'在左桌'][a];
    return [head((g?'阅读':'绘画')+'展台 · '+(h?'松一口气':'还在犹豫'),ivory)+
      repeat(2,j=>tap(2,j+1,rect(22+204*j,44,112,50,g===j?mint:fog,5)+place(78+204*j,65,sourceIcon(0,0,j?'书':'画'),.66)))+
      (p?arrow(180,157,x,132,teal,3):'')+tap(2,0,tag(180,181,'入口',85,paper))+
      young(x,p?133:149,.75,plum)+tap(1,(a+1)%3,young(a===1?112+204*g:43,a===1?133:175,.77,teal)+tag(180,68,hint,87,paper)),
      '我要找'+(g?'阅读':'绘画')+'展台。同伴'+(a===1?'带路。':'说“'+hint+'”。')+'我走到'+loc[p]+(p===g+1?'，找到展台了。':'，还没到对应展台。')+'我'+(h?'松了口气。':'还在犹豫。')];
  },'回看这段经历'];
  const replyMap=()=>['伙伴做小报时还没弄清操作。点出他卡在哪一步，试试不同答话。若约在午休，再核对伙伴当时能否来。',[C('伙伴想问',['哪里写标题','图片放哪里']),C('我的答话',['这也不会吗','标题放上面','图片放右边','午休一起看'],1),C('伙伴午休',['有安排','能来'])],([k,h,a])=>{
    const phrase=['这也不会吗？','标题放上面','图片放右边','午休一起看'][h],mark=h===1||h===2,match=mark&&h-1===k;
    return [head('伙伴问 · '+(k?'图片放哪里？':'哪里写标题？'),ice)+
      rect(18,44,174,141,paper,6,sea)+
      tap(0,0,rect(26,51,158,33,k===0?peach:fog,3)+words(105,73,'小报标题',134))+
      repeat(5,j=>line(31,99+j*16,92,99+j*16,slate,2))+
      tap(0,1,rect(106,92,79,81,k?peach:fog,3)+place(145,130,sourceIcon(0,0,'画'),.85))+
      (mark?arrow(216,98,h===2?176:183,h===2?129:67,match?teal:rose,3):'')+
      tap(1,(h+1)%4,speech(273,65,phrase,150,h?mint:paper))+
      young(283,146,1.09,plum)+tap(2,1-a,tag(274,179,a?'午休能来':'午休有事',146,paper)),
      '问的是'+(k?'图片':'标题')+'。伙伴午休'+(a?'能来。':'已有安排。')+'我说“'+phrase+'”。'+(h===0?'说对方不会，仍没回应问题。':!mark?a?'可以约好午休时再讨论。':'需要换个双方都方便的时间。':match?'给出了这一步能照做的提示。':'回答了另一个位置。')];
  },'检查能否接着做'];
  const teacherFrame=()=>['观察一次看图活动的回放。停在不同画面，点击开启推测层，再翻出模拟访谈。镜头里能直接看到哪些动作？',[R('回放',1,3,2,'帧'),C('推测',['暂时不加','想帮我看图','想催我画完'],1),C('补充资料',['无','老师的说明'])],([n,k,h])=>{
    const fact=['老师走到身边','老师俯身看图','老师指向图角'][n-1],intent=['暂不推测','想帮我看图','想催我画完'][k];
    return [head(fact,ice)+rect(13,41,174,116,paper,6,slate)+
      young(45,131,1,plum)+young(n===1?155:131,n===1?127:141,1.39,teal)+
      rect(38,134,131,13,earth,2)+place(85,119,sourceIcon(0,0,'画'),.65)+
      (n===3?line(118,117,106,103,clay,5)+dot(105,102,4,sand):'')+
      tap(1,(k+1)%3,tag(268,62,'推测层',137,peach)+words(268,98,intent,148))+
      tap(2,1-h,tag(268,134,h?'为帮你看懂图':'听老师说明',158,mint))+lineSteps(3,n,0),
      '看到'+fact+'。'+(k?'我猜“'+intent+'”。':'没有写推测。')+(h?'另有老师说明想让我看懂图。'+(k===1?'与推测相符，来源仍要分开。':'按本人说明记录理由。'):'画面能记录动作，用意还需询问。')];
  },'分清看到和猜想'];
  register([
    ["civics.compare-a-reply-with-the-original-question-before-closing-a-learning-inquiry","得到回答后对回原问题并保留未解决的部分","活动页从看到现象、产生疑问延伸到向不同伙伴请教、讨论和查找。",'puzzleNotice','出发'],
    ["civics.everyday-spirit-material","说出生活中物质和精神两方面的收获","单元导语从物质条件和精神生活两方面谈幸福。准备学习用品和耐心陪伴都包含付出。表达感谢时可以说清对方做过什么、自己得到什么帮助。",'artGift','画笔'],
    ["civics.help-reason-result","把愿意帮忙的原因和帮完后的感受分开","教材邀请同学问一问伙伴和自己为什么愿意帮人。",'beforeHelp','拾书'],
    ["civics.keep-different-peoples-feedback-attached-to-the-activity-they-observed","给不同人的评价补上各自看见的活动","活动园记录父母、同学和老师从不同场合看到的特点，引导将评价及来源配在一起。",'witnessWindows','评价'],
    ["civics.listen-before-comfort","先听懂伙伴的委屈再安慰","红红听薇薇说清事情的经过，理解她的感受后才帮她出主意。",'listening','倾听'],
    ["civics.received-kindness","在回忆中说清别人怎样帮我和我的感受","讲述自己得到的帮助，可以先交代遇到的小困难，再说别人做了什么，最后讲自己的感受。",'borrowedHelp','展台'],
    ["civics.replace-dismissive-replies-with-a-specific-respectful-response","把轻视别人的答话改成针对问题的回应","同伴提出疑问时，可以说明自己能解释哪一步，也可以约定稍后再谈，避免把暂时没听懂说成能力差。",'replyMap','小报'],
    ["civics.separate-a-teacher-s-observed-action-from-a-possible-reason","把看到的老师举动和猜测的用意分开","阅读与交流页通过照顾、询问和提醒等场景，引导学生理解老师举动背后的关心。",'teacherFrame','回放']
  ],{puzzleNotice,artGift,beforeHelp,witnessWindows,listening,borrowedHelp,replyMap,teacherFrame});

  const volunteerInterview=()=>['模拟采访一位志愿者。点选想问的经历，逐步追问当时的选择和事后的体会。只留下活动名称时，能否说明这段经历对他有什么意义？',[C('经历',['陪读','认养花箱']),R('追问深度',1,3,2,'层'),C('记录方式',['只写活动名','保留问答'],1)],([k,n,h])=>{
    const scene=k?'认养花箱':'陪读',answers=k?['照看一只花箱','轮流画照看记录','我能坚持一件事']:['给孩子读故事','停下来请他接着讲','我能让别人开口'],asked=['做过什么','怎样做的','你体会到什么'];
    return [head('模拟访谈 · '+scene+(h?' · 问答':' · 仅题目'),ice)+
      tap(0,1-k,k?rect(18,119,88,27,clay,3)+sprig(43,119,n)+sprig(81,119,n):
        young(34,126,.89)+young(90,121,1.36,plum)+books(60,141,n,.89))+
      repeat(3,j=>tap(1,j+1,rect(119,40+40*j,232,36,j<n?j===n-1?mint:paper:fog,6)+
        words(173,63+40*j,asked[j],94,slate,13)+words(285,63+40*j,j<n?answers[j]:'待追问',121)))+
      lineSteps(3,n,1),
      '问到“'+asked[n-1]+'”，听见“'+answers[n-1]+'”。'+(h?'保留了'+scene+'经历。'+(n===3?'可以引用本人对这段经历的体会。':'还可问这件事对他意味着什么。'):'只存活动名称会丢失他的具体回答。')];
  },'检查访谈记录'];
  const memorySource=()=>['模拟访谈。长辈回忆自己初一参加了学校读书会。打开采访者的旁注，试着把一段材料写进转述稿，看看“谁、何时、怎样想”是否发生变化。',[C('取材',['长辈回忆','采访者旁注']),C('署名',['长辈','采访者']),C('时间线',['当年初一','今天']),C('范围',['这一次','所有学生'])],([k,s,t,h])=>{
    const text=k?'我也想去试试':'我参加了读书会',role=s?'采访者':'长辈',year=t?'今天':'当年初一',bad=[k!==s?'说话人':null,k!==t?'时间':null,h?'范围':null].filter(Boolean);
    return [board(snow)+tap(0,0,rect(6,6,171,104,k?paper:mint,8)+books(117,67,5)+young(53,69,1,teal)+words(91,99,'初一 · 加入读书会',155))+
      tap(0,1,rect(183,6,171,104,k?mint:paper,8)+pageIcon(292,43,'笔记')+young(221,69,1,plum)+words(268,99,'今天 · 也想去试试',155))+
      line(91,118,268,118,sea,3)+pin(k?268:91,118)+arrow(k?268:91,124,180,137,teal)+
      tap(1,1-s,tag(72,154,role,130,k===s?mint:peach))+tap(2,1-t,tag(181,154,year,82,t===k?mint:peach))+
      tap(3,1-h,tag(286,154,h?'所有学生':'这一次',114,h?peach:mint))+words(180,191,text,290),
      '原材料是'+(k?'采访者今天的想法。':'长辈对初一的回忆。')+'当前标作'+role+'、'+year+'、'+(h?'所有学生。':'这一次。')+(bad.length?'需核对'+bad.join('、')+'。':'保留了各自的时间与身份。')];
  },'检查引用是否变了意思'];
  const workScene=(k,n)=>{
    const scene=[
      ()=>books(0,14,n===2?5:2,1.08)+repeat(n===2?3:0,j=>dot(-26+20*j,-4,3,gold,ink)),
      ()=>rect(-39,-18,78,47,sand,4,slate)+repeat(3,j=>rect(-32+22*j,n===2?-8:-11+(j%2)*12,19,26,[plum,teal,clay][j],2)+(n===2?words(-22+22*j,9,j+1,10,paper,12):'')),
      ()=>rect(-38,-21,78,49,paper,4,sea)+frame(-34,-17,70,41,5,3,sea)+(n===2?arrow(-25,18,25,-13,teal,4):''),
      ()=>dot(0,-2,20,paper,slate,2)+line(0,-2,0,-16,teal,3)+line(0,-2,11,4,clay,3)+
        (n===2?line(-42,22,42,22,teal,5):repeat(4,j=>dot(-31+j*21,22,3,sea))),
    ];
    return scene[k]();
  };
  const thanksCard=staff=>{
    const people=staff?['资料室老师','值班老师']:['阅读老师','手工老师'],work=staff?['补画查找路线','标清等候线']:['补上圆点标记','标出步骤号'],help=staff?['我能找到资料室','我知道在哪排队']:['我能挑出圆点书','我知道先做哪步'];
    return ['这两位'+(staff?'校园工作人员':'老师')+'各帮过我一次。点画面比较工作前后，选一位收卡人，把具体行动和我的收获贴到感谢卡上。',[C('送给',people),C('写下行动',['先留空',...work],1),C('写下收获',['先留空',...help]),C('记录',['工作前','工作后'],1)],([i,a,b,h])=>{
      const okA=i+1===a,okB=i+1===b;
      return [head('感谢卡 · 致'+people[i],ivory)+
        tap(3,1-h,rect(9,41,118,149,paper,7,sea)+words(68,62,h?'工作后':'工作前',102)+
        place(68,101,workScene(i+(staff?2:0),h+1),1.23)+words(68,165,h?work[i]:'点这里看变化',105))+
        rect(137,41,214,149,paper,8,clay)+flowerHead(163,65,.71,peach)+words(253,71,'谢谢您！',142,earth,17)+
        tap(1,(a+1)%3,tag(244,104,a?work[a-1]:'您做了什么？',185,okA?mint:a?peach:fog))+
        tap(2,(b+1)%3,tag(244,146,b?help[b-1]:'我得到的帮助',185,okB?mint:b?peach:fog))+
        repeat(5,j=>dot(200+j*22,175,2.7,j%2?teal:clay)),
        '看'+people[i]+(h?'工作后的记录。':'工作前的样子。')+(a?'写了“'+work[a-1]+'”。':'还缺一件具体工作。')+(b?'写了“'+help[b-1]+'”。':'还缺得到的帮助。')+
          (okA&&okB?'工作和帮助都与收卡人相符。':a&&!okA||b&&!okB?'有内容来自另一件事。':'')];
    },'核对收卡人和帮助'];
  };
  const actualWork=()=>['采访演练。老师负责给图书编号，还要布置阅读桌。切换工作和提纲，沿着一次准备过程追问。哪些问答能让你还原完成这件事的过程？',[C('想了解',['图书编号','布置阅读桌']),C('采访提纲',['任教几年','如何编号','怎样摆桌']),R('翻到记录',1,3,2,'页')],([k,q,n])=>{
    const story=[['教了八年','带过几个年级','今年教三年级'],['按题材分开','给每本贴编号','按编号排回书架'],['读者分成小组','按组围桌','留出取书通道']][q],match=q===k+1;
    return [head('模拟记录 · '+(k?'布置阅读桌':'图书编号'),ice)+
      tap(0,1-k,rect(9,42,158,116,paper,7,sea)+
        (q===0?sourceIcon(89,90,'日期'):q===1?repeat(4,j=>rect(25+j*32,67+(n===3?0:(j%2)*11),28,55,j<2?teal:plum,3)+
          (n>1?tag(39+j*32,95+(n===3?0:(j%2)*11),j+1,22,paper):'')):
        repeat(2,j=>rect(27+70*j,65,50,35,sand,4)+repeat(n<2?1:3,t=>dot(36+70*j+16*t,110,6,teal)))+(n===3?arrow(87,126,87,49,teal,3):''))+
        words(88,146,['任教情况','编号过程','桌位安排'][q],144))+
      repeat(3,j=>tap(2,j+1,tag(263,60+39*j,j<n?story[j]:'待追问',171,j===n-1?match?mint:peach:paper)))+lineSteps(3,n,2),
      '目标是'+(k?'布置阅读桌。':'图书编号。')+'刚听到“'+story[n-1]+'”。'+(match?n===3?'三页记录能串出这件工作的过程。':'可以追问接着做了什么。':q?'回答讲的是另一件工作。':'任教年数还不能说明准备经过。')];
  },'核对提纲'];
  const teachingMoment=()=>['模拟访谈里的同一节课有两件事。切换片段，先看课堂记录，再把老师的说明接上。试着拟小标题，与本人的理由逐字对照。',[C('课堂片段',['主动提问','互相讲解']),C('老师说明',['暂不打开','打开'],1),C('标题重点',['敢问了','互相帮助','写完得快'],2)],([k,h,t])=>{
    const fact=k?'两个同学轮流讲':'孩子第一次举手',voice=k?'我高兴他们愿意互相帮忙':'我高兴他终于敢问了',title=['敢问了','互相帮助','写完得快'][t];
    return [head('模拟访谈 · '+fact,ivory)+
      tap(0,1-k,rect(7,43,143,113,paper,8)+young(44,131,1.05,teal,k?5:34)+
        (k?young(115,131,1.05,plum,5)+arrow(65,81,94,81,teal,2)+arrow(94,94,65,94,plum,2):words(105,101,'？',56,rose,32)))+
      tap(1,1-h,speech(249,69,h?voice:'听听老师怎么说',199,h?mint:paper)+young(289,145,.99,blue))+
      choose(['敢问了','互相帮助','写完得快'],t,2),
      '看到'+fact+'。标题拟作“'+title+'”。'+(h?'老师说“'+voice+'”。'+(k===t?'标题有本人说明支持。':'改到老师实际提及的理由。'):'单凭画面还不能断定她最看重什么。')];
  },'看标题有没有根据'];
  const engineerDemo=()=>['模拟来访工程师介绍取书机按钮。新面板拉开两个键的间距，让试按点只落在一键中。移动试按点，切换改动前后，再选择想追问哪一次经历。这是简化的平面判读。',[R('试按点',0,10,5,'格'),C('面板',['原来','调整后']),C('追问',['怎么看出问题','后来怎样改','还有别的作品吗'])],([n,h,q])=>{
    const centers=h?[2,8]:[3,7],buttons=centers.map(c=>abs(n-c)<=2),count=buttons.filter(Boolean).length;
    return [head('面板示意 · '+['两键之间或之外','落在一个键内','恰在两键交界'][count],ice)+
      repeat(2,j=>{
        const x=40+centers[j]*28;
        return rect(x-56,46,112,66,buttons[j]?j?plum:teal:paper,2,slate,2)+
          words(x,85,j?'归还':'取书',92,buttons[j]?paper:ink,18);
      })+
      repeat(11,j=>line(40+28*j,113,40+28*j,119,slate,1.3))+
      drag(0,line(40+n*28,43,40+n*28,123,rose,2)+pin(40+n*28,109),28)+
      tap(2,(q+1)%3,tag(180,143,['发现问题 · 试按记录','解决问题 · 拉开两键','其他作品 · 新话题'][q],280,q===2?peach:mint))+
      track(0,n,10,40,181,280),
      '第 '+n+' 格，'+(h?'两键中间留了 2 格。':'两键在第 5 格相接。')+['没有按到按钮。','正好落在一键的范围内。','落在两键共同边线上。'][count]+
      ['可以问试用时在哪里难以分清。','可以问改了多大间距，再试的结果怎样。','这个问题换了话题。'][q]];
  },'回顾研究过程'];
  const attributed=()=>['五年级上册第 12 页阅读角。这里用段落索引说明材料的来源，不重写人物原话。分别展开亲历者的回答和斯诺的评价，试给摘录加上出处，再判断两段各能说明什么。',[C('摘录哪段',['亲历者回答','记者评价']),C('署名',['先不写','长征亲历者','斯诺'],2),C('研究问题',['行动者怎样想','观察者如何看']),C('对读',['看摘录','两段对读'],1)],([k,i,q,h])=>{
    const people=['长征亲历者','斯诺'],match=i===k+1;
    return [head('阅读角 · 长征资料索引',snow)+repeat(2,j=>{
      const x=91+j*178;
      return tap(0,j,rect(x-83,44,166,108,j===k?mint:paper,7,j===k?teal:sea,1.5)+
        words(x,66,['亲历者回答','采访者评价'][j],147)+
        (h||k===j?repeat(3,t=>line(x-61,81+t*10,x+53-t*12,81+t*10,j===q?teal:sea,3))+
        words(x,133,['当事人的想法','观察者的理解'][j],146,j===q?forest:slate):tag(x,105,'点开对读',128,fog)));
    })+tap(1,(i+1)%3,tag(91,177,i?'署名 · '+people[i-1]:'未写出处',165,match?mint:peach))+
      tap(2,1-q,tag(269,177,q?'找观察者看法':'找亲历者想法',167,ice)),
      (h?'同时读两段。':'只看摘录。')+'这一段是'+people[k]+(k?'的评价。':'的回答。')+(i?'当前署名为'+people[i-1]+'。':'没有署名。')+
        (match?'出处相符。':'请保留原来的说话人。')+(k===q?'这段直接对应研究问题。':'看另一段会更贴合研究问题。')];
  },'核实摘录来源'];
  register([
    ["civics.life-inquiry-questions","围绕生命的意义提出可以借经历回答的问题","探究生命的意义，可以从生活中的真实选择出发，询问当事人做了什么、怎样看待这段经历。",'volunteerInterview','志愿'],
    ["civics.school-memory-interview","分清受访者的初中回忆和采访者的发现","采访长辈时，先记录讲述者说的具体经历，再另写自己的发现。转述时要保留人物和时间范围。可以借鉴他人适应新环境的方法，再依据自身需要和学校条件试行与调整。",'memorySource','初一'],
    ["civics.thank-a-teacher-for-specific-work","根据老师做的一件事表达感谢","老师的工作有些在上课前后进行。表达感谢时，说出对方做过的一件事和自己得到的帮助，话就更清楚。",'thanksCard',0],
    ["civics.write-a-specific-thank-you-for-a-school-staff-member-s-contribution","在感谢卡里写清某位校内工作人员的实际贡献","本页从感谢老师延展到校园不同岗位的劳动，鼓励通过感谢卡表达尊重。",'thanksCard',1],
    ["civics.turn-a-teacher-interview-question-into-a-specific-story","把采访提纲里的问题接到一件真实工作","第46页的采访提纲把任教资料、工作感受与具体经历放在同一调查活动中，要求带着问题听故事。",'actualWork','编号'],
    ["civics.use-a-teacher-s-own-stated-reason-when-describing-a-meaningful-moment","用老师亲口说的理由说明某个教学时刻的意义","本页从老师自己的感受进入，例举学生成长、可信任的相处和课堂交流带来的收获。",'teachingMoment','课堂'],
    ["civics.visitor-question","向科技工作者请教时追问具体经历","科技工作者并不遥远。听他们介绍工作时，可以沿着一件真实的事追问，让自己更明白研究是怎样帮助生活的。",'engineerDemo','取书'],
    ["civics.voice-and-comment","分辨亲历者的回答与采访者的评价","阅读角既有长征亲历者的回答，也有斯诺的评价。个人回答可以呈现行动者的想法，斯诺的评价则提供观察者的理解，引用时应交代两种声音各自的来源。",'attributed','斯诺']
  ],{volunteerInterview,memorySource,thanksCard,actualWork,teachingMoment,engineerDemo,attributed});

  return labs;
})();
