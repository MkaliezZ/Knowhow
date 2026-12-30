// Offline biology studio. All quantities belong to the local diagram. The
// three initial record fields are the source ID, title and concept note.
// No live sensors, circuits or lab equipment are required.
const biology864Labs=(()=>{
  const {labs,lab,range:R,choose:C,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,ivory,paper,
    rect,dot,line,path,txt,place,repeat,pill,tap,drag,grip,chip,tree,person,label}=projectLabKit('biology-864');
  const ocean='#135775',sea='#7ec7dd',wash='#e6f6f9',forest='#186453',leaf='#79bd89',lime='#d7e8a3',clay='#ba663e',earth='#834227',
    plum='#665688',rose='#a73553',peach='#ffe2cc',night='#123448',sand='#f6d896',fog='#cee1e3',slate='#527281',snow='#f5f9f8';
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
  const panel=(x,y,w,h,c=paper)=>rect(x+1,y+2,w,h,fog,7)+rect(x,y,w,h,c,7,'#b7d4d8',1);
  const frame=(x,y,w,h,dx,dy,c='#b8d8dd')=>repeat(dx+1,i=>line(x+i*w/dx,y,x+i*w/dx,y+h,c,1))+repeat(dy+1,i=>line(x,y+i*h/dy,x+w,y+i*h/dy,c,1));
  const sun=(x,y,s=1)=>place(x,y,dot(0,0,14,gold,orange,1)+repeat(12,i=>place(0,0,line(0,-19,0,-24,ochre,2),1,i*30)),s);
  const cloud=(x,y,s=1,c=paper)=>place(x,y,dot(-19,0,12,c)+dot(1,-8,17,c)+dot(23,0,12,c)+rect(-20,0,43,12,c),s);
  const house=(x,y,s=1,c=clay)=>place(x,y,rect(-13,-17,26,18,ivory,1,slate,1)+path('M-17 -17L0 -31L17 -17Z',c)+rect(-5,-11,9,12,ocean,1),s);
  const peak=(x,y,s=1,c=slate)=>place(x,y,path('M-55 0L-7 -58L4 -68L54 0Z',c)+path('M-20 -42L4 -68L24 -41L10 -49L5 -42L-7 -50Z',snow),s);
  const register=(table,models)=>{
    for(const [slug,title,note,kind,...args] of table){
      const id='biology.'+slug, [prompt,controls,draw,check='核对生物依据']=models[kind](...args);
      if(labs[id])throw Error('Duplicate biology activity '+slug);
      lab(id,title,'biology-864-'+kind+'-'+slug,'互动模型。'+prompt,controls,check,(state,show)=>{
        const [art,readout,explain='']=draw(state,show);
        return [art,readout,explain+note];
      });
    }
  };

  const G=10,abs=Math.abs,round=(x,d=3)=>Number(x.toFixed(d)),clamp=(x,min,max)=>Math.max(min,Math.min(x,max));
  const sum=a=>a.reduce((s,v)=>s+v,0),ids=n=>Array.from({length:n},(_,i)=>i),rad=a=>a*PI/180;
  const green='#137856',violet='#4f4b9c',lilac='#e7e5fd',scarlet='#bf3d34',navy='#112f47',ice='#e9f7fb';
  const vector=(x,y,a,b,c=rose,w=3)=>Math.hypot(a,b)<.001?dot(x,y,w,c):arrow(x,y,x+a,y+b,c,w);
  const arrows=(x,y,u,v,c=ocean)=>arrow(x,y,u,v,c)+arrow(u,v,x,y,c);
  const deck=(y=140,x=17,w=326)=>line(x,y,x+w,y,slate,3)+repeat(Math.floor(w/14),i=>line(x+9+i*14,y+1,x+3+i*14,y+6,slate,1));
  const bar=(x,y,w,a,b,c=teal,d=gold,h=18)=>rect(x,y,w,h,d,4)+rect(x,y,w*a/b,h,c,4);
  const cup=(x,y,w,h,f=sea)=>line(x-w/2,y-98,x-w/2,y,slate,2)+line(x+w/2,y-98,x+w/2,y,slate,2)+line(x-w/2,y,x+w/2,y,slate,2)+rect(x-w/2+2,y-h,w-4,h-2,f,2);
  const grains=(x,y,n,c=clay)=>repeat(n,j=>rect(x+(j%7)*10-35,y-8-8*Math.floor(j/7),7,7,c,1));


  // Read only the indexed classroom diagrams. These helpers keep the
  // distinction between demonstrated facts and unmeasured claims visible.
  const leafShape=(x,y,a=0,r=1,c=leaf)=>place(x,y,path('M0 0Q-25 -15 0 -45Q25 -15 0 0Z',c,forest,1.3)+line(0,0,0,-39,forest,1.4)+repeat(3,j=>path('M-7 '+(-11-j*7)+'l7 5 7-5','none',forest,1)),r,a);
  const flowerArt=(x,y,c=peach,s=1)=>place(x,y,repeat(6,j=>place(0,0,oval(0,-16,10,15,c,clay,1.2),1,j*60))+repeat(6,j=>dot(10*sin(60*j),10*cos(60*j),3,ochre))+dot(0,0,6,forest),s);
  const archive=(name,sa,a,sb,b,other,start=0)=>['重建'+name+'档案。点击左右来源开关，观察下方三条记录能否追溯。再逐条切换查询，找出即使资料齐全也无法核对的内容。',[C(sa,['收起','查阅'],start===1?0:1),C(sb,['收起','查阅'],start===1?1:0),C('查证',[a,b,other],start)],([i,j,k])=>{
    const open=[i,j,0],titles=[sa,sb],facts=[a,b,other];
    return [head(name+' · 来源 '+(i+j)+' / 2')+repeat(2,n=>tap(n,1-open[n],tag(95+170*n,58,titles[n]+(open[n]?' ✓':' ＋'),155,open[n]?mint:fog)))+repeat(3,n=>{
      const x=62+n*118;
      return line(n===1?265:95,73,x,126,n===2?fog:open[n]?teal:fog,n===k?4:2,n===2?'4 4':'')+
        tap(2,n,tag(x,138,facts[n],113,n===k?ocean:paper,n===k?paper:ink)+words(x,177,open[n]?'已关联':'待查',100,open[n]?forest:slate));
    }),'“'+facts[k]+'”'+(k===2?'超出这两份资料范围，应另查依据。':open[k]?'可追溯到'+titles[k]+'。':'尚无出处，请展开'+titles[k]+'。')+'当前可核对 '+(i+j)+' 项。'];
  }];
  const folder=(name,labels,vals,p=0)=>['翻阅'+name+'登记表。按编号查看标签或摘录，核对同一行的对应关系。切换为缺号副本，辨别哪些联系还能查证。',[C('查找',labels,p),C('显示',['完整行号','丢失行号'])],([i,k])=>[
    head(name+' · 索引')+repeat(labels.length,n=>{
      const y=67+48*n;
      return tap(0,n,tag(87,y,labels[n],145,n===i?ocean:paper,n===i?paper:ink))+(k?words(180,y+5,'?',22):vector(161,y,38,0,n===i?teal:fog))+
        tag(272,y,k?vals[(n+1)%vals.length]:vals[n],140,!k&&i===n?mint:wash);
    }),(k?'摘录已打乱，不能凭位置恢复对应。':'第 '+(i+1)+' 条，'+labels[i]+' 对应 '+vals[i]+'。')+'可追溯 '+(k?0:labels.length)+' 行。']];
  const branches=(name,labels,items,p=0)=>['整理'+name+'的概念图。点击材料挂到对应分支。各项可独立改动，核对前先检查自己的依据。',items.map(([x],j)=>C(x,['待分',...labels],0)),v=>{
    const done=v.filter(Boolean).length,ok=v.filter((r,j)=>r===items[j][1]).length;
    return [head(name+' · '+done+' / '+v.length)+repeat(labels.length,i=>tag((i+.5)*360/labels.length,61,labels[i],325/labels.length,mint))+repeat(v.length,i=>{
      const x=60+i*120,r=v[i];
      return (r?line((r-.5)*360/labels.length,76,x,122,[blue,teal,orange][r-1],3):'')+tap(i,(r+1)%(labels.length+1),tag(x,136,items[i][0],112,sky)+words(x,174,r?labels[r-1]:'未挂接',108));
    }),'可验证的配对 '+ok+' 项。'+(done<items.length?'还差 '+(items.length-done)+' 项。':ok===done?'全部符合当前标准。':'复查'+items.filter((r,i)=>v[i]!==r[1]).map(r=>r[0]).join('、')+'。')];
  }];
  const compareProof=(name,varied,base,contrast,confound,u,x,y,z)=>['比较'+name+'中的纸面记录。甲固定，切换乙和丙，再勾验是否控制了'+confound+'。数值为对照示例。',[C('与甲配对',['乙','丙']),C('条件记录',['展示','遮挡'])],([k,l])=>[
    head(name+' · '+u)+repeat(3,j=>{
      const y0=63+48*j;
      return tag(61,y0,label(j)+' '+(j?contrast:base),105,j===0||j===k+1?mint:paper)+tag(184,y0,l?'未知':j===2?'另一个条件':'条件相同',126,l?fog:j===2?peach:mint)+tag(304,y0,[x,y,z][j],76,wash);
    }),'比较 '+varied+'，两项相差 '+round(abs(x-(k?z:y)))+u+'。'+(l?'缺少'+confound+'记录。':k?confound+'也改变，不能单独归因。':'已知其他条件一致，支持本组对比。')]];
  const pathBio=(name,names,roles,q=0)=>['沿'+name+'逐站观察。点击节点或拖动进度，辨认进入和离开的次序。切换功能层，核对对应作用。',[R('位置',1,names.length,q+1,'站'),C('图层',['结构','功能'])],([n,k])=>{
    const X=i=>42+i*276/(names.length-1),Y=i=>i%2?116:68;
    return [head(name)+repeat(names.length,i=>(i?arrow(X(i-1),Y(i-1),X(i),Y(i),i<n?teal:fog,3):'')+tap(0,i+1,tag(X(i),Y(i),names[i],78,i===n-1?ocean:paper,i===n-1?paper:ink)))+
      words(180,153,k?roles[n-1]:'第 '+n+' / '+names.length+' 站',300)+track(0,n-1,names.length-1,42,179,276),
      names[n-1]+' · '+roles[n-1]+'。'+(n<names.length?'下一站为'+names[n]+'。':'到达本图终点。')];
  }];
  const pair=(name,a,b,u,op='sum',p='甲',q='乙',k=0)=>['按'+name+'读两份记录。拖动条带的读数，切换统计边界或比较对象。均为纸面练习数据。',[R(p,0,a*2,a,u),R(q,0,b*2,b,u),C('突出显示',[p,q],k)],([m,n,t])=>{
    const z=[m,n],s=m+n,d=(m-n)*(t?-1:1),M=Math.max(1,m,n);
    return [head(name+' · '+u)+repeat(2,i=>words(54,71+i*60,[p,q][i],82)+bar(101,55+i*60,183,z[i],M,i===t?teal:slate,fog)+words(314,71+i*60,z[i],54))+track(t,z[t],2*(t?b:a)),
      '选中'+[p,q][t]+' '+z[t]+' '+u+'。'+(op==='net'?'按'+p+'减'+q+'，净变化 '+(m-n)+' '+u+'。':op==='sum'?'合计 '+s+' '+u+'。'+(s?'所选部分占 '+round(z[t]*100/s,2)+'%。':'总数为零，比例无定义。'):'选中项与另一项相差 '+abs(d)+' '+u+'。'+(d>0?'所选较高。':d<0?'所选较低。':'两项相等。'))];
  }];
  const unit=()=>['同一天、同面积的两块地。移动两块地的原始读数，更换共用标尺，观察谁用水较少。单位换算固定为 1 m³ = 1000 L。',[R('甲田',0,4,2,'m³',.1),R('乙田',0,4000,1800,'L',100),C('公共标尺',['升','立方米'])],([m,n,k])=>{
    const liters=Math.round(1000*m),d=liters-n,format=t=>k?fmt(t/1000)+' m³':t+' L';
    return [head('田间用水 · 1 m³ = 1000 L')+repeat(2,i=>{
      const v=i?n:liters,y=61+57*i;
      return words(36,y+8,label(i)+'田',64)+bar(69,y-9,182,v,4000,i?teal:blue,fog,25)+words(303,y+8,format(v),92);
    })+track(0,m,4,22,177,136)+track(1,n,4000,202,177,136),
      '甲田 '+format(liters)+'，乙田 '+format(n)+'。'+(d===0?'用水相同。':(d>0?'乙田':'甲田')+'少用 '+format(abs(d))+'。')];
  }];
  const series=(name,v,u,a=0,k=1)=>['逐点检查'+name+'的变化。选择比较起点与区间终点，注意保持坐标单位一致。示意折线只连接原始记录。',[R('终点序号',2,v.length,k+1,''),C('起点',['相邻前点','第一点'],a)],([n,s])=>{
    const b=n-1,f=s?0:b-1,hi=Math.max(...v),lo=Math.min(...v),X=i=>42+i*276/(v.length-1),Y=i=>135-74*(v[i]-lo)/(hi-lo);
    return [head(name+' · '+u+(s?' · 首点起':' · 相邻'))+frame(42,61,276,74,v.length-1,3)+repeat(v.length,i=>(i?line(X(i-1),Y(i-1),X(i),Y(i),i>f&&i<=b?rose:teal,3):'')+pin(X(i),Y(i),i===b?rose:blue)+words(X(i),Y(i)-13,v[i],62)+words(X(i),157,'#'+(i+1),62))+track(0,n-2,v.length-2),
      '第 '+(f+1)+' 至 '+n+' 点，'+v[f]+' → '+v[b]+'，净变化 '+round(v[b]-v[f])+' '+u+'。'];
  }];
  const gate=(name,a,b,c,d,u,step=1)=>['根据'+name+'的上下界筛选。拖动刻尺，切换端点约定，观察恰好落在边界时的结论。',[R('读数',a,b,d,u,step),C('端点规则',['两端包含','不含端点'])],([m,k])=>{
    const [l,h]=c,x=i=>29+302*(i-a)/(b-a),ok=k?m>l&&m<h:m>=l&&m<=h;
    return [head(name+' · '+(k?'开区间':'闭区间'))+line(29,91,331,91,fog,6)+line(x(l),91,x(h),91,teal,6)+repeat(2,i=>dot(x(c[i]),91,7,k?paper:teal,teal,2)+words(x(c[i]),124,c[i],58))+pin(x(m),91)+words(clamp(x(m),55,305),67,m+u,95)+track(0,m-a,b-a),
      m+u+(ok?' 在当前范围内。':' 在当前范围外。')+'距离下端 '+round(abs(m-l))+'，距离上端 '+round(abs(m-h))+'。'];
  }];
  const table=(name,rows,cols,values,q,r,legend)=>['在'+name+'里交叉读数。依次锁定一行或一列，改变另一项，核对表注。'+legend,[C('行',rows,q),C('列',cols,r)],([a,b])=>[
    head(name)+repeat(cols.length,j=>tap(1,j,tag(165+117*j,61,cols[j],108,j===b?ocean:wash,j===b?paper:ink)))+repeat(rows.length,i=>tap(0,i,tag(56,108+47*i,rows[i],93,i===a?ocean:wash,i===a?paper:ink))+
      repeat(2,j=>tap(i===a?1:0,i===a?j:i,tag(165+117*j,108+47*i,values[i][j],107,i===a&&j===b?mint:i===a||j===b?peach:paper)))),
    rows[a]+' × '+cols[b]+' 为“'+values[a][b]+'”。同一行另一格“'+values[a][1-b]+'”，同一列另一格“'+values[1-a][b]+'”。']];
  const review=(name,steps)=>['整理'+name+'的自查记录。点击各项切换完成状态，追踪最先缺少的证据。可回退到任一步补充记录。',steps.map((s,i)=>C(s,['待完成','已留证'],i?0:1)),v=>[
    head(name+' · '+sum(v)+' / '+steps.length)+repeat(steps.length,i=>tap(i,1-v[i],tag(180,65+46*i,(i+1)+'  '+steps[i]+(v[i]?'  ✓':'  ○'),260,v[i]?mint:fog))),
    v.includes(0)?'最早缺项为“'+steps[v.indexOf(0)]+'”。还有 '+(steps.length-sum(v))+' 项。':'各环节都已标记。对照最初目标复核最终效果。']];
  const sample=(name,q)=>['模拟'+name+'的方格调查。移动起始列，改变取样范围，先按标记逐格计数，再比较样本与整体。',[R('起始列',1,5,q,''),R('列数',1,4,2,'列'),C('标记',['全部','已取样'])],([s,n,k])=>{
    let m=0,total=0;
    const art=repeat(32,i=>{
      const a=i%8+1,u=a>=s&&a<s+n,x=24+(a-1)*40,y=44+29*Math.floor(i/8),has=i%3===0||a>=7;
      if(has){total++;if(u)m++}
      return rect(x,y,35,25,u?mint:fog,3)+(has&&(u||!k)?dot(x+18,y+12,8,u?forest:slate):'');
    });
    return [head(name)+art+track(0,s-1,4),'样本 '+n*4+' 格，标记 '+m+' 个。全图 '+total+' 个，比较占格率 '+round(100*m/(4*n),1)+'% 和 '+round(100*total/32,1)+'%。'];
  }];
  const countPlan=(name,one,two,limit,start)=>['阅读'+name+'的模拟图。每格表示一条记录，拖动分界并切换计数对象。只能比较同一时间窗口。',[R(one,0,limit,start,'项'),C('汇总',[one,two])],([n,k])=>[
    head(name+' · 合计 '+limit)+repeat(limit,j=>{
      const x=(j+.5)*330/limit+15,a=j<n;
      return rect(x-142/limit,62,284/limit,64,a?teal:orange,6)+words(x,103,Number(a!==!!k)?'✓':'·',25,paper);
    })+track(0,n,limit),
    one+' '+n+' 项，'+two+' '+(limit-n)+' 项。所选占 '+round(100*(k?limit-n:n)/limit,1)+'%。']];
  const filter=(name,names,one,x,two,y,q=1)=>['点击条件卡片，保留满足所有已选条件的候选。灰色条表示被排除，先比较单条资料再求交集。',[C(one,['暂不采用','纳入'],q===2?0:1),C(two,['暂不采用','纳入'],q===0?0:1)],([i,j])=>{
    const good=names.map((_,k)=>(!i||x.includes(k))&&(!j||y.includes(k)));
    return [head(name+' · 余 '+good.filter(Boolean).length+' 项')+repeat(2,k=>tap(k,1-(k?j:i),tag(95+170*k,59,[one,two][k],159,(k?j:i)?mint:fog)))+repeat(names.length,k=>{
      const z=360*(k+.5)/names.length;
      return (i&&x.includes(k)?line(95,74,z,133,blue,2):'')+(j&&y.includes(k)?line(265,74,z,133,orange,2):'')+tag(z,146,names[k],328/names.length,good[k]?ocean:fog,good[k]?paper:ink);
    }),'仍可能的候选为 '+(names.filter((v,k)=>good[k]).join('、')||'无，需核查条件')+'。'+(good.filter(Boolean).length===1?'仅在本表候选内可区分。':'不能唯一确定。')];
  }];
  const required=(name,titles,v)=>['模拟核查'+name+'的必要条件。点击每格切换已满足、缺失和未记录。只根据同一行判断，不做实际试验。',titles.map((s,i)=>C(s,['缺失','具备','未记录'],v[i])),s=>{
    const m=s.filter(x=>x===1).length,t=s.includes(0)?'缺条件':s.includes(2)?'证据不足':'条件齐备';
    return [head(name)+repeat(s.length,j=>{
      const x=360*(j+.5)/s.length;
      return line(x,102,180,155,s[j]===1?teal:fog,4)+tap(j,(s[j]+1)%3,tag(x,64,titles[j],320/s.length)+tag(x,100,['缺失','具备','未知'][s[j]],320/s.length,[peach,mint,fog][s[j]]));
    })+tag(180,162,t,158,ocean,paper),'已确认 '+m+' / '+s.length+' 项。'+(s.includes(0)?'必要条件缺失。':s.includes(2)?'未记录不等于不存在。':'所有列出的必要条件均已满足，进一步结论取决于模型。')];
  }];
  const shareBar=(name,whole,part,u,sub,base='总量')=>['按同一次记录重新分配'+name+'。先改变'+base+'，再改动'+sub+'的实际条数。所有分子分母都按整数计。',[R(base,whole/2,whole*2,whole,u),R(sub,0,whole/2,whole*part/100,u)],([n,m])=>{
    const f=100*m/n;
    return [head(name+' · '+base+' '+n+u)+repeat(100,j=>{const x=39+28.5*(j%10),y=46+11*Math.floor(j/10);return rect(x,y,25,8,fog,2)+rect(x,y,25*clamp(f-j,0,1),8,teal,1)})+track(1,m,whole/2),
    sub+'为 '+m+u+'，其余 '+(n-m)+u+'。每格代表 1%，着色约占 '+fmt(f)+'%。'];
  }];


  // A four-cell cross enumerates meiosis outcomes, including repeated
  // labels. Rendered organisms indicate this exercise's phenotype key only.
  const pea=(x,y,h,c)=>place(x,y,line(0,0,0,-h,forest,3)+repeat(Math.floor(h/17),i=>leafShape(0,-9-15*i,i%2?69:-69,.48,c))+oval(0,-h,6,4,leaf,forest));
  const cross=(u,mode,a,b,start=0)=>{
    const f=u.toLowerCase(),T=[u+u,u+f,f+f],view=mode==='花色',stem=mode==='茎高',lab=[stem?'高茎':view?'红花':'显性表现',view?'粉花':'显性表现',stem?'矮茎':view?'白花':'隐性表现'];
    if(!view)lab[1]=lab[0];
    return ['用'+u+' 和 '+f+' 标一对等位基因。'+(view?'本例杂合花为中间色。':'本例为完全显性。')+'分别选两亲本，点击四格核对来源，再按组合或表现合并等可能格。',[C('行亲本',T,a),C('列亲本',T,b),C('对照格',['左上','右上','左下','右下'],start),C('计数',['按组合','按表现'])],([p,q,j,h])=>{
      const slot=i=>Number(T[p][Math.floor(i/2)]===f)+Number(T[q][i%2]===f),idx=slot(j),eq=i=>h?lab[slot(i)]===lab[idx]:slot(i)===idx,n=ids(4).filter(eq).length;
      return [board()+tag(109,21,'行与列各取一个',191,ocean,paper)+repeat(2,i=>tag(92+70*i,56,T[q][i],56,sky)+tag(31,102+53*i,T[p][i],43,peach))+
        repeat(4,i=>{
          const x=92+70*(i%2),y=102+53*Math.floor(i/2);
          return tap(2,i,rect(x-32,y-23,64,46,eq(i)?mint:paper,7,j===i?forest:fog,j===i?3:1)+words(x,y+6,T[slot(i)],54,ink,18));
        })+panel(207,7,145,186)+tag(279,28,lab[idx],119,wash)+(view?flowerArt(279,90,[rose,'#f495a6',paper][idx],1.25):stem?pea(279,128,idx===2?32:66,leaf)+line(238,130,320,130,earth,2):repeat(2,i=>tag(252+i*55,91,T[idx][i],49,i?sky:peach)))+
        tag(279,156,n+' / 4 = '+n*25+'%',129,mint),
        '行给 '+T[p][Math.floor(j/2)]+'，列给 '+T[q][j%2]+'。'+(h?'同表现':'同组合')+'共 '+n+' 格，重复出现的格仍需计数。假定配子等可能且随机结合。'];
    }];
  };
  const alleles=(q,m=1)=>['点击左右两列或换位点，核对标记是否位于一对染色体各自相同的位置。只有同一位点的一对版本可据此并列。',[C('左侧标记',['上','中','下'],m),C('右侧标记',['上','中','下'],q),C('右侧版本',['A','a'],1)],([i,j,k])=>[
    head('同源染色体 · 三个位点')+repeat(2,s=>{
      const x=114+132*s,r=s?j:i;
      return rect(x-22,42,44,139,s?sky:peach,18)+repeat(3,n=>tap(s,n,rect(x-25,50+42*n,50,35,n===r?ocean:paper,7)+words(x,73+42*n,n===r?s?'Aa'[k]:'A':'·',44,n===r?paper:slate)));
    })+repeat(3,n=>line(145,67+42*n,214,67+42*n,n===i&&i===j?teal:fog,3,'5 4')),
    '位点相差 '+abs(j-i)+' 格。'+(i===j?'可作同一位点对照，两个版本为 A 和 '+'Aa'[k]+'。':'两个标签不在同一高度，不能直接配对。')]];
  const gametes=(u,p)=>['每一枚配子只取一个版本。点击两枚配子中的来源标记，再组合为子代。忽略其他位点。',[C('甲提供',[u,u.toLowerCase()],p),C('乙提供',[u,u.toLowerCase()],1),C('显示',['亲本','配子','子代'],1)],([a,b,s])=>{
    const names=[u,u.toLowerCase()],child=names[a]+names[b];
    return [head(['每个亲本两个版本','两枚配子各一份','子代恢复两份'][s])+repeat(2,i=>{
      const x=88+i*184,k=i?b:a;
      return repeat(2,j=>tap(i,j,tag(x-28+56*j,65,names[j],49,k===j?i?sky:peach:fog)))+
        (s?line(x-28+56*k,80,x,110,teal,2)+dot(x,124,18,i?sky:peach,teal)+words(x,130,names[k],27):'')+(s===2?vector(x,144,i?-56:56,22,teal,2):'');
    })+(s===2?tag(180,169,child,91,mint):''),
      '当前甲给 '+names[a]+'，乙给 '+names[b]+'。'+(s===2?'按来源顺序记录为 '+child+'。':'图中每枚配子在该位点只有一个版本。')];
  }];
  const chromosome=(n,start,m=0)=>['简化二倍体模型。先按对数设置体细胞，再查看配子与受精后条数。下方条形仅用于计数，红蓝表示两套来源。',[R('体细胞对数',1,24,n,'对'),C('阶段',['体细胞','一枚配子','受精后'],start),C('标记',['全部','突出最后一组'],m)],([p,k,h])=>{
    const total=p*(k===1?1:2);
    return [head('每组 '+(k===1?1:2)+' 条 · 共 '+total+' 条')+repeat(p,j=>{
      const x=40+(j%8)*40,y=54+38*Math.floor(j/8);
      return rect(x-16,y-10,32,33,j===p-1&&h?gold:wash,6)+rect(x-9,y,7,16,j%2&&k===1?blue:rose,3)+(k===1?'':rect(x+2,y,7,16,blue,3));
    })+track(0,p-1,23),
      k===1?'一枚配子有 '+p+' 条，不能再记为 '+p+' 对。':'有 '+p+' 对即 '+total+' 条。'+(h?'除最后一组外还有 '+(p-1)+' 对。':'两套来源各 '+p+' 条。')];
  }];
  const sexChart=(q,start)=>['比较教材的两种性染色体记号。默认每类配子等可能、独立结合。选择一格追踪两个来源，切换物种时重新读图例。',[C('教材模型',['人 XX / XY','家蚕 ZW / ZZ'],q),C('组合格',['甲','乙','丙','丁'],start),C('高亮',['行来源','列来源'])],([k,j,h])=>{
    const r=k?'ZW':'XX',c=k?'ZZ':'XY',name=i=>r[Math.floor(i/2)]+c[i%2],z=name(j),n=ids(4).filter(i=>name(i)===z).length;
    return [head('行 '+r+' · 列 '+c)+repeat(2,i=>tag(160+i*103,58,c[i],91,h&&j%2===i?gold:sky)+tag(70,107+i*51,r[i],57,!h&&Math.floor(j/2)===i?gold:peach))+
      repeat(4,i=>tap(1,i,tag(160+103*(i%2),107+51*Math.floor(i/2),label(i)+' '+name(i),92,i===j?ocean:name(i)===z?mint:fog,i===j?paper:ink))),
      '所选'+label(j)+'格按行列来源为 '+z+'，四格中同组合 '+n+' 格。'+(k?'WZ 与 ZW 同组，ZW 为雌，ZZ 为雄。':'XX 与 XY 为本模型的两类组合。')];
  }];
  const draws=(name,p,start)=>['按'+name+'的等可能卡片示例，每次归还卡片后再看下一次。移动观察窗、换一份预存序列。期望比例与实际小样本可以不同。',[R('已看次数',1,24,start,'次'),C('记录册',['甲','乙','丙'])],([n,k])=>{
    const cards=['021333100123023130021211','012211322121310230320213','321130200012310222031013'][k],hits=cards.slice(0,n).split('').filter(x=>+x<p).length;
    return [head('每次 4 种等可能结果 · 目标 '+p+' 种')+repeat(24,i=>{
      const x=40+40*(i%8),y=60+36*Math.floor(i/8);
      return tap(0,i+1,dot(x,y,14,i>=n?fog:+cards[i]<p?teal:peach)+words(x,y+5,i>=n?'?':+cards[i]+1,24,i<n&&+cards[i]<p?paper:ink));
    })+track(0,n-1,23),'前 '+n+' 次命中 '+hits+' 次，观测占 '+round(100*hits/n,1)+'%，理论值 '+p*25+'%。下一次仍按原来的比例。'];
  }];
  const dnaView=q=>['在一条简化染色体上打开局部。移动窗口并切换示意层次，比较整个载体、DNA 和有功能的标记片段。线段长度仅用于定位，不含具体序列信息。',[R('窗口起点',1,11,4,'格'),C('层次',['染色体','DNA','标记片段'],q)],([n,k])=>{
    const X=96+15*n;
    return [head('遗传载体 · 局部与整体')+rect(49,50,262,23,lilac,10,plum,2)+rect(X-44,50,60,23,plum,8)+line(X-44,74,61,106,slate,1,'5 4')+line(X+16,74,299,106,slate,1,'5 4')+
      repeat(15,j=>{
        const x=62+17*j,y=116+12*sin(43*j);
        return line(x,y,x,240-y,slate,2)+dot(x,y,5,k===2&&j>=5&&j<10?rose:blue)+dot(x,240-y,5,k===2&&j>=5&&j<10?orange:teal);
      })+(k===2?rect(138,91,86,56,'none',6,rose,2):'')+track(0,n-1,10),
      '第 '+n+' 至 '+(n+3)+' 格为放大窗口。'+['染色体还含有蛋白质。','双链只表示 DNA 形态，不给出基因边界。','红框示意 DNA 上一个有遗传效应的片段，不能代表整条 DNA。'][k]];
  }];
  const phenotypeKey=(name,rows,k=0)=>['先在'+name+'中挑两条资料，比较对象、部位与项目。观察二者是同一特征的不同表现，还是换了比较标准。',[C('左记录',rows.map((_,i)=>label(i)),0),C('右记录',rows.map((_,i)=>label(i)),k||1)],([i,j])=>{
    const a=rows[i],b=rows[j],same=a[0]===b[0]&&a[1]===b[1];
    return [split(label(i)+' · '+a[0],label(j)+' · '+b[0])+repeat(2,z=>{
      const x=91+178*z,r=z?b:a;
      return tag(x,71,r[1],152,sky)+tag(x,115,r[2],152,peach)+repeat(rows.length,l=>tap(z,l,tag(x+(l-(rows.length-1)/2)*47,166,label(l),43,(z?j:i)===l?ocean:paper,(z?j:i)===l?paper:ink)));
    }),(same?a[2]===b[2]?'同一项目、同一表现。':'对象与项目一致，表现有差异。':a[0]!==b[0]?'对象类别不同，不能直接作为同种生物比较。':'比较部位或项目改变了。')];
  }];
  register([
    ["dominant-heterozygote","在简化显隐性模型中由基因型判断性状","简单完全显性模型里，携带一个显性等位基因的杂合子可呈现显性性状。外观相同的个体不一定有相同基因型。",'cross','T','茎高',1,2],
    ["allele-one-from-each-parent-trace","沿配子和受精路径追踪同一基因的两个版本","在简化成对遗传模型中，亲本在同一位置的两种基因版本可分别进入不同配子。受精卵在这一位置各取得来自一方的一种版本。模型的版本符号与可见性状由题设对应。",'gametes','M',0],
    ["representation-gamete-random-union-fair","编排抽卡模拟并区分模拟比例和期望","纸面概率模型可为每个亲本设一个代表配子类型的袋。每次独立从两袋各抽一次，再放回，形成一个模拟受精组合。抽取规则要对应题设概率，短轮次结果可偏离预期。",'draws','放回抽样',2,7],
    ["mendel-cross-genotype-versus-phenotype-ratios","用组合表分别统计基因型和表现型比例","在题设等可能且独立的配子组合模型中，两个杂合子交配可列四个同权结果。同一种基因型可能重复出现，显性表现也可包含不同基因型，统计要按所问类别合并。",'cross','R','组合',1,1,3],
    ["genotype-constraints-from-offspring-evidence","用后代出现的性状反推亲本必须携带的版本","典型隐性纯合后代的两个隐性版本分别来自两亲本。若已知两个亲本都表现显性，则在这一模型里二者须各含一个显性和一个隐性版本。没有观察到隐性后代时，有限样本通常不足以排除亲本携带。",'cross','D','组合',1,2,3],
    ["dominance-is-not-prevalence-or-fitness","区分显性表现、出现频率和环境中的优势","完全显性的课堂定义取决于杂合个体表现哪一版本对应的性状。性状在人群或作物中常不常见取决于群体分布，是否在某地有优势取决于环境和繁殖等结果。三件事证据不同。",'cross','A','组合',0,2],
    ["human-xx-xy-classroom-gamete-model","在典型XX与XY模型中列出配子组合","教材常用XX与XY作为简化模型。通常具有XX组合的一方提供含X的卵细胞，具有XY组合的一方可提供含X或Y的精子，两方组合可得到XX或XY。它描述典型路径，不用来判断个人或概括所有发育情形。",'sexChart',0,1],
    ["sex-chromosome-model-independent-events","区分概率模型的期望值与少数出生顺序","在给定X与Y精子等可能且每轮独立的课堂假设下，每轮获得XX或XY的概率相同。先前几轮结果不使下一轮必须补偿；真实统计还需注明样本和条件。",'draws','两类组合',2,8],
    ["pep8l-nuclear-parent-source","用亲子代示意图追踪遗传信息的来源","示意图用不同来源的生殖细胞说明亲代与子代的联系。",'gametes','A',1],
    ["pep8l-sibling-variation-multiple","解释同一双亲的子代为什么可以互有差异","本页总结亲代产生的生殖细胞与后代性状差异的关系。",'cross','B','组合',1,1,1],
    ["pep8l-pairs-and-pieces","区分人体染色体资料中的对数与条数","教材以通常的人体体细胞为例，按对和按条分别计数。",'chromosome',23,0],
    ["pep8l-independent-short-series","区别机会均等与少量记录恰好均分","课本的简化模型用两类结果说明随机性。第41页以带X或Y的精子和带X的卵细胞解释两类组合。练习以独立抽卡模型说明随机结果。",'draws','均等机会',2,9],
    ["suke-r354-short-mark-on-long-chain","把局部标记与整条遗传信息载体分开读","关系图把染色体、DNA及图中标出的基因片段放在不同层次上。同一条DNA上可以分布多个基因，一段局部放大图只表现其中的一部分。",'dnaView',2],
    ["suke-r354-paired-location-different-symbols","在一对示意条的对应位置核对基因符号","课本用两条相配的染色体示意同一性状相关基因所在的对应位置。比较之前先对齐两条示意棒的方向，位置相对应并不要求符号完全相同。",'alleles',1],
    ["suke-r354-same-look-different-label","比较按外观与按字母组合归类的结果","高茎豌豆的图示下出现两种字母组合，外观一致不代表组合相同。把外观作为标准得到的同一组，按字母组合细分后可能落入不同组。",'cross','A','组合',1,1,0],
    ["suke-r354-four-grid-equal-opportunities","保留棋盘格中重复出现的等可能结果","遗传示意用可能的字母组合讨论同一种表现出现的机会。每格等可能时，同一结果占的格数越多，它出现的机会就越大。",'cross','A','组合',1,1,1],
    ["suke-r354-pairs-after-one-category","从染色体总对数中扣除已标明的一类","人体常见体细胞示意按对编号，把常染色体和性染色体分栏。总对数减去已标出的对数得到剩余的对数，按条计数时一对算两条。",'chromosome',23,0,1],
    ["suke-r354-equal-paths-not-fixed-order","把图示的等可能分支和现实中的先后次序分开","性别决定的教学简图列出两种可能的组合，图示位置不代表将来的次序。左右并列表示可选情况，不能理解成先后发生或轮流出现。第85页图20-12以简化模型表示性染色体来源。等可能分支不规定出现次序或少量记录的实际比例。",'sexChart',0,3],
    ["suke-r354-grid-headers-as-parents","按行列标题核对字母组合格的两个来源","能力提升图在表格两侧给出符号，格中内容需兼顾对应的行和列。每个交叉格由行首和列首共同确定，相同字母的大小写也要核对。",'cross','D','组合',1,1,1],
    ["jishao-r357-chapter-proofs","给遗传物质层次和亲子传递两个问题选图","第二章章首提出说明遗传物质间的关系和解释代际传递等要求。结构层次图回答各部分如何关联，代际传递图回答亲代的信息怎样传到子代。",'dnaView',0],
    ["jishao-r357-middle-flower","用金鱼草中间花色解释不完全显性","拓展材料把金鱼草的中间花色和完全显性的情况作对照。金鱼草事例中粉红花的颜色介于红与白之间。课本以此说明不完全显性。",'cross','R','花色',0,2],
    ["jishao-r357-dna-shape","区分DNA形态图和基因位置图","本页有DNA双螺旋模型，并讨论基因、DNA与染色体的关系。双螺旋模型显示形态，若要指认某个基因的示意位置，还需给相应片段加上标记。",'dnaView',1],
    ["jishao-r357-pea-code","核对豌豆茎高图例中字母的大小写","教材在豌豆茎高例子中用大小写字母区别两种基因。按本页模型，大写D代表高茎的显性基因，小写d代表矮茎的隐性基因。大小写也携带信息。",'cross','D','茎高',1,2,0],
    ["jishao-r357-gene-plural","识别从“含有基因”到“只含一个”的多余限定","本页练习要求核对一条染色体上的基因数量和基因所在位置。一条DNA分子上可以分布多个基因。图中只标出一个例子，不足以证明其余部分没有基因。",'dnaView',2],
    ["jishao-r357-information-bridge","用生殖细胞补足亲代和子代之间的连线","第三节从亲子间的相似和差异提出遗传信息传递问题。有性生殖时，亲代的遗传信息通过生殖细胞传给子代。",'gametes','T',0],
    ["jishao-r357-one-per-gamete","分清一枚配子和一对基因的记法","本页以豌豆为例说明一对基因在配子中的表示。就教材的一对基因而言，单个配子带其中一个。个体能产生几种配子是另一个问题。",'gametes','M',1],
    ["jishao-r357-two-origins","核对子代符号是否各有一个亲代来源","本页说明基因借助配子在代际间传递。在一对基因的简化图中，子代的一对分别来自两个亲代的配子。",'gametes','D',0],
    ["jishao-r357-card-possibilities","用四格卡片模型分开统计组合与外在表现","教材用不同颜色的卡片表示基因，说明性状表现与组合的关系。四格中的甲乙和乙甲可有相同表现，但代表两条来源不同的路径，计数时应各算一格。",'cross','H','组合',1,1,2],
    ["jishao-r357-paired-diagram","区分染色体图上最后一对的序号和条数","性别决定一节引入人体染色体的成对排列图。图上“第23对”说明配对次序，该位置仍为一对两条。",'chromosome',23,0,1],
    ["jishao-r357-half-count","比较配子和体细胞的染色体计数单位","本页将人体配子中的染色体数与体细胞比较。人体普通体细胞有23对染色体，按本页简图，配子只有23条，两个23的单位不同。",'chromosome',23,1],
    ["jishao-r357-finite-trials","辨别模拟记录中的次数与等可能假设","课堂模拟用两类符号记录性染色体组合。等可能描述模型的规则，不能保证每一小批记录次数完全相同。纸面结果也不能预告具体家庭的情况。",'draws','四格模拟',1,10],
    ["jishao-r357-species-legends","更换物种后重新核对性染色体图例","拓展页把家蚕的性染色体组成与人类的情况作比较。家蚕资料把雌蚕标作ZW、雄蚕标作ZZ，读表时要先核对物种。",'sexChart',1,0],
    ["body-cell-gamete-chromosome-count","在简化模型中核对体细胞与配子染色体数","在教材的典型二倍体模型中，体细胞的染色体成对。通常配子取得每对中的一条，精卵结合后来自两方的染色体使成对数恢复。算题时区分条数与对数。",'chromosome',4,1],
    ["relative-traits-same-feature-alternatives","按同种同一性状识别相对性状","相对性状描述同种生物同一特征的不同表现，如某种豆的花色有两种表现。体高与花色属于不同特征，跨物种比较的相似外形也不构成这一课堂定义的相对性状。",'phenotypeKey','豌豆记录',[['豌豆','茎高','高茎'],['豌豆','茎高','矮茎'],['豌豆','子叶颜色','黄色']]],
    ["pep8l-cucumber-part-compare","比较同种植物性状时核对所述部位","黄瓜的资料分开描述叶和果实的特点。",'phenotypeKey','植物部位',[['豆苗','叶色','深绿'],['豆苗','叶色','浅绿'],['豆苗','茎色','浅绿']],2],
    ["pep8l-fur-color-pair","从遗传问题中提取要比较的同一性状","兔毛颜色等例子引出怎样用资料讨论子代的表现。",'phenotypeKey','同种比较',[['玉米','粒色','黄'],['玉米','粒色','白'],['水稻','粒色','白']],1],
    ["pep8l-within-species-feature","从鸡和菊花的图片提取种内差异","图组展示同种生物不同个体在外形上的差别。",'phenotypeKey','种内差异',[['菊花','花色','黄'],['菊花','花色','白'],['鸡','羽毛色','白']],1],
    ["suke-r354-variation-within-a-label","在同类花朵的照片中核对颜色差异","变异图版把同一种花的不同颜色并列，提醒我们看清所比较的对象。比较时把种类和所看的部位固定下来，可以更清楚地描述个体表现的差别。",'phenotypeKey','同类花朵',[['月季','花瓣色','红'],['月季','花瓣色','粉'],['月季','叶色','绿']]],
    ["suke-r354-pea-trait-and-state","在豌豆性状资料中区分比较项目和表现类别","豌豆资料把同一比较项目下的不同表现并列，例如茎的高与矮。性状是比较的项目，同一性状可以有不同的表现类型。",'phenotypeKey','豌豆性状',[['豌豆','茎高度','高茎'],['豌豆','茎高度','矮茎'],['豌豆','种子外形','圆粒']]],
    ["suke-r354-beetle-spots-and-background","把瓢虫的底色与色斑特征分开记录","资料栏介绍异色瓢虫的研究，照片中的底色与斑点可分别描述。两只瓢虫即使斑点颜色相同，底色仍可能不同。",'phenotypeKey','瓢虫记录',[['瓢虫','底色','红色'],['瓢虫','色斑','黑色'],['瓢虫','底色','黄色']]],
    ["suke-r356-same-trait-two-forms","核对相对性状是否属于同种生物的同一特征","教材图例展示相对性状，随后从豌豆性状的不同表现展开说明。相对性状要求同种生物的同一性状有不同表现。例如同种豌豆的种子形状有圆粒和皱粒之别。",'phenotypeKey','同种同项',[['豌豆','种子外形','圆粒'],['豌豆','种子外形','皱粒'],['玉米','粒色','黄']],2],
    ["jishao-r357-like-and-unlike","把“很像”拆成可以比较的性状","性状一节从生活中谈到的亲子相似现象引入。判断相似要指出比较对象和具体特征。在一种性状上相似，不等于所有性状都一样。",'phenotypeKey','外形比较',[['金鱼','尾鳍','较长'],['金鱼','尾鳍','较短'],['金鱼','躯干颜色','红色']]],
    ["jishao-r357-same-trait-grid","用同一列表头检验相对性状的两种表现","课文列举家兔毛色等性状，比较同种生物同一性状的不同表现。同种家兔的不同毛色能放在“毛色”一列比较，耳长和毛色属于不同性状。",'phenotypeKey','表头复核',[['小麦','株高','高秆'],['小麦','穗长','长穗'],['小麦','株高','矮秆']]],
    ["jishao-r357-trait-comparison","按同一项小麦性状整理不同的描述","练习用产量、抗病与抗倒伏等词描述不同小麦品种。“高产”和“低产”比较的是产量，“抗倒伏”描述的是另一项特点。",'phenotypeKey','产量表现',[['小麦','同地块产量','较高'],['小麦','同地块产量','较低'],['小麦','株型','较矮']]]
  ],{cross,gametes,draws,sexChart,chromosome,dnaView,alleles,phenotypeKey});

  const cohort=(name,unitA,unitB,one,two,q=0)=>['比较'+name+'。按同一规则拖动两次记录的目标数量，再用按钮切换数量与占比。每组总数保持固定。',[R('记录甲',0,unitA,one,'个'),R('记录乙',0,unitB,two,'个'),C('对照',['数量','比例'],q)],([a,b,k])=>{
    const totals=[unitA,unitB],ns=[a,b],p=[100*a/unitA,100*b/unitB],v=k?p:ns,h=k?100:Math.max(...totals);
    return [head(name+' · '+(k?'占比':'数量'))+repeat(2,i=>words(32,72+56*i,label(i),38)+bar(56,55+56*i,182,v[i],h,i?teal:blue,fog,21)+words(292,72+56*i,k?round(p[i],1)+'%':ns[i]+' / '+totals[i],95))+track(1,b,unitB),
      '乙比甲'+(k?'占比差 '+round(p[1]-p[0],2)+' 个百分点。':'数量差 '+(b-a)+' 个。')+'甲总数 '+unitA+'，乙总数 '+unitB+'。'];
  }];
  const selectionCycle=(a,b,q)=>['两种性状在起点已经存在且可遗传。比较每类平均留下的后代份额。环境改变可交换两类相对贡献，模型忽略随机波动。',[R(a+'相对贡献',1,4,q,'份'),R(b+'相对贡献',1,4,2,'份'),R('世代',0,6,3,'代'),C('条件',['原环境','交换优势'])],([u,v,n,k])=>{
    const p=j=>(k?v:u)**j/(u**j+v**j);
    return [head('绿 '+a+' · 橙 '+b)+repeat(7,j=>tap(2,j,rect(33+j*43,50,36,90,orange,3)+rect(33+j*43,140-90*p(j),36,90*p(j),j===n?forest:teal,2)+words(51+43*j,158,j,32)))+track(2,n,6,51,181,258),
      '起点各占一半，第 '+n+' 代'+a+'约占 '+round(100*p(n),1)+'%。'+(p(n)===.5?'本次比较无净变化。':'贡献较大的类型逐代占比上升，不表示某个体直接变成另一类。')];
  }];
  const offspring=(name,a,b)=>['记录'+name+'的存活与繁殖。两类各以十个个体起步，调节存活数和相对后代数，比较只看存活栏会遗漏什么。',[R('甲存活数',0,10,a,'个'),R('乙存活数',0,10,b,'个'),R('甲每个留下',0,4,1,'个'),C('指标',['活到成熟','留下的后代'],1)],([u,v,k,p])=>{
    const z=p?[u*k,2*v]:[u,v];
    return [head(name+' · 乙每个留下 2 个')+repeat(2,j=>rect(21+164*j,49,154,104,wash,8)+repeat(z[j],i=>dot(35+164*j+(i%8)*18,64+15*Math.floor(i/8),5,j?forest:orange))+words(96+j*164,143,label(j)+' '+z[j],109))+track(0,u,10),
      '甲、乙成熟数 '+u+'、'+v+'，后代记录 '+(u*k)+'、'+(v*2)+'。当前比较的是'+(p?'直接繁殖贡献。':'存活数。')];
  }];
  const spreads=(name,u,v)=>['在同一把刻度尺上查看'+name+'的两组模拟分布。移动一整组或查看单个分组，观察最大值、均值与重叠部分。每点一个样本。',[R('乙组位置调整',-2,2,0,'格'),R('查询刻度',1,12,6,'格')],([d,t])=>{
    const rows=[u,v.map(n=>n+d)],counts=rows.map(r=>ids(12).map(i=>r.filter(n=>n===i+1).length)),both=counts[0].filter((c,i)=>c&&counts[1][i]).length;
    return [head(name+' · 蓝甲 橙乙')+frame(37,43,286,88,11,4)+repeat(12,i=>{
      const x=37+i*26;
      return tap(1,i+1,repeat(2,j=>repeat(counts[j][i],k=>dot(x,86+(j?1:-1)*(8+11*k),5,j?orange:blue)))+words(x,150,i+1,24)+(t===i+1?rect(x-10,41,20,93,'none',4,teal,2):''));
    })+track(0,d+2,4),
      t+' 格上各 '+counts[0][t-1]+'、'+counts[1][t-1]+' 个；两组共有 '+both+' 种相同刻度。均值 '+rows.map(a=>round(sum(a)/a.length,1)).join('、')+'。'];
  }];
  const graft=q=>['在嫁接示意图上沿接口分开查看根部和枝条的资料来源。切换后续档案，判断能否评价后续成活。这里只读示意图。',[C('高亮',['接穗','砧木','接口'],q),C('记录',['只有接口图','另有新梢记录'])],([k,j])=>[
    head('嫁接图 · 甲枝 / 乙根')+rect(23,149,154,42,sand,5)+repeat(5,i=>line(100,145,49+i*26,181,earth,2))+tap(0,1,line(100,105,100,151,k===1?rose:earth,12)+dot(100,133,5,peach))+
      tap(0,0,line(100,105,100,63,k===0?rose:forest,8)+leafShape(100,82,55,1)+leafShape(100,101,-53,.9)+(j?leafShape(100,69,-14,.68,lime):''))+
      tap(0,2,rect(80,97,40,17,k===2?rose:ochre,5))+repeat(3,i=>tap(0,i,tag(258,61+i*50,['甲树提供上部','乙树提供根部','两部分交界'][i],157,i===k?mint:fog))),
      ['接穗来自甲。','砧木是接受接穗、提供根部的一方。','画出接口只能说明连接位置。'][k]+(j?'后续生长记录提供额外依据。':'还缺后续成活记录。')]];
  const boundary=(q,j)=>['只看已有的抽象轮廓记录。前后切换画面，分别记录大小、突出部位和完全独立的边界，不按外形推断形成条件。',[C('图组',['分裂图','出芽图','个体变大'],q),C('帧',['初期','中间','末帧'],j)],([a,k])=>{
    const art=(i,x)=>a===2?dot(x,107,22+9*i,sky,ocean,2):a===1?dot(x-11,107,25,mint,forest,2)+(i?dot(x+12+9*i,85,7*i,leaf,forest,2):''):
      i===0?oval(x,106,26,20,peach,clay,2):i===1?place(x,106,path('M0 -11C-52 -47 -52 47 0 11C52 47 52 -47 0 -11Z',peach,clay,2)):
      repeat(2,t=>oval(x+24*(2*t-1),106,18,21,peach,clay,2));
    return [head('轮廓对照 · 第 '+(k+1)+' 帧')+repeat(3,i=>tap(1,i,rect(9+116*i,47,110,124,i===k?wash:paper,7,i===k?teal:fog,2)+art(i,64+i*116)+words(64+116*i,162,i+1,25))),
      '此帧可单独计为 '+(a!==2&&k===2?2:1)+' 个个体。'+(k===2?['形成两个大小相近的独立边界。','侧面小芽后来成为独立个体。','只有大小改变。'][a]:'再查末帧是否有独立边界。')];
  }];
  const anonymity=(name,detail)=>['核对'+name+'。开关只显示资料类别，不录入姓名、身份或真实家庭情况。用匿名示例满足学习目的。',[C('展示内容',['匿名代号','附身份字段']),C('额外栏目',['无',detail]),C('本人意愿',['不愿分享','未说明','同意匿名示范'])],([x,y,z])=>[
    head(name+' · 演示清单')+repeat(3,i=>tap(i,i===2?(z+1)%3:1-[x,y][i],tag(180,65+49*i,[x?'含身份标识字段':'仅含虚构代号',y?'附加项 · '+detail:'无额外栏目',['不愿分享','未说明','同意匿名示范'][z]][i],269,[x,y,z<2][i]?peach:mint))),
    '额外字段 '+(x+y)+' 项。'+(z<2?'尊重意愿，使用虚构资料。':x+y?'仍应删去与学习无关的字段。':'仅按已说明的匿名范围使用。')]];
  const timeline=(name,years,events,j)=>['移动'+name+'时间标尺，选择两个事件，比较先后与间隔。横轴按年份定位，点击标记可移动前后游标。',[R('甲事件',1,years.length,j+1,''),R('乙事件',1,years.length,years.length,'')],([a,b])=>{
    const X=i=>37+286*(years[i]-years[0])/(years[years.length-1]-years[0]);
    return [head(name)+tag(180,57,years[a-1]+' · '+events[a-1],308,sky)+line(37,112,323,112,fog,7)+line(X(a-1),112,X(b-1),112,teal,5)+repeat(years.length,i=>tap(0,i+1,pin(X(i),112,i===a-1?blue:i===b-1?rose:slate)))+tag(180,159,years[b-1]+' · '+events[b-1],308,peach),
      '两者相隔 '+abs(years[a-1]-years[b-1])+' 年。'+(a===b?'同一年份。':a<b?'甲在前。':'乙在前。')];
  }];
  register([
    ["adaptation-selection-variation","用已有差异解释自然选择","种群个体常已有可遗传差异。环境可能使某些差异的携带者留后代的机会不同，从而使这些差异的比例逐代改变。",'selectionCycle','耐旱型','另一型',3],
    ["variation-environment-genetics","比较环境条件导致的性状差异","生物性状可同时受到遗传和环境影响。如果遗传背景相近而生长条件不同，性状差异不一定意味着遗传不同。",'compareProof','同品种株高','光照','光足','光少','水分','cm',14,11,9],
    ["bacterial-binary-fission-evidence","从分裂示意比较细菌繁殖与个体变大","细菌可通过二分裂形成子代，遗传物质复制并进入两个子细胞。细菌无成形细胞核，不能把有核细胞的分裂图直接套用到细菌身上。",'boundary',0,2],
    ["fungal-spore-versus-seed-and-bud","用已有图示区分真菌孢子和酵母出芽","不少真菌形成孢子，孢子不同于植物含胚的种子。一些酵母在母细胞表面形成小芽，小芽长大后可分离。依据结构和过程区分，避免用相似的日常名称替代。",'boundary',1,1],
    ["graft-rootstock-scion-function-lineage","依据结构和来源区分嫁接的接穗与砧木","嫁接中接穗是接上的芽或枝，砧木提供根系等支撑。连接成功需相应生长组织良好接合。接穗发育形成的枝叶和果实性状多由它自身遗传信息决定，也受砧木供水和环境等影响。",'graft',0],
    ["asexual-budding-versus-regeneration","用新个体能否形成区别出芽和修复","出芽过程可见母体局部形成新个体，例如水螅的代表性资料。某些生物的离体部分也可发育为新个体，而只恢复原本失去的结构属于修复。判断应检查是否有独立新个体。",'boundary',1,2],
    ["plant-tissue-culture-origin-and-development-map","从育苗示意图辨认植物组织培养的繁殖来源","植物组织培养可利用植物的一部分在适合条件下发育成新的植株。新株的主要遗传来源可追溯到取材植物，这是教材理解无性繁殖的一种情境。若目标是保留多样性，需看是否涵盖多个来源。",'branches','模型图例',['组织来源','有配子结合'],[['来自原株组织',1],['胚由受精卵发育',2],['无配子结合',1]]],
    ["grafting-project-before-after-evidence","用接口和后续生长两类证据评价嫁接模型","嫁接项目的记录可包括材料原始状态、接口贴合、接穗后续新生长。绑缚仅帮助维持位置。观察期内持续生长及明确来源的芽，才更能支持组合已经建立。",'graft',2],
    ["animal-fertilization-site-versus-development","分别判断动物受精地点与胚胎发育环境","体内、体外受精描述精卵结合的地点。卵生与胎生关注胚胎后续发育方式及幼体怎样出现。某些动物体内受精后仍能产卵。",'table','动物档案',['某鱼类','鸡'],['受精地点','幼体早期环境'],[['体外','水中卵内'],['体内','体外卵内']],0,0,'按行核对两项证据。'],
    ["trait-observation-consistent-definition","给生物性状设置可重复的观察判据","性状是生物可描述或测量的特征。比较同一类特征前应明确对象、发育阶段、测量单位和分类条件。例如可统一叶长的起止点或某色型的识别标准。",'required','叶长比较',['同一部位','统一量尺','同一时期'],[1,2,1]],
    ["chromosome-dna-gene-nested-map","用层次图解释染色体、DNA和基因的关系","典型染色体由DNA与蛋白质等组成。教材所说的基因是含遗传信息的DNA片段，多个基因可位于同一染色体上。读图时不要把全部DNA画成一个基因。",'dnaView',0],
    ["gene-trait-evidence-vs-simple-association","用对照的性状资料检验某基因可能参与的作用","特定基因版本可与一些性状有关。课堂比较可固定环境，比较不同来源或同来源的结果，同时核对是否还有其他遗传与环境条件不同。一种表型通常不能直接用单个基因包办解释。",'compareProof','同种株高','版本','甲','乙','光照','cm',13,18,12],
    ["heritable-variation-transmission-evidence","依靠跨代同条件资料区分可遗传变异与条件效应","表型可由遗传组成和环境共同影响。判断差异是否可遗传，需观察后代在可比环境下的表现，结合来源或遗传资料。只测个体接受一项条件后的变化不足以证明改变能传给后代。",'archive','遗传差异','个体记录','原株差异','同环境后代','后代表现','唯一原因'],
    ["breeding-goal-trait-tradeoffs-from-data","按育种目标和给定田间记录评估品种性状","育种可利用有遗传基础的差异。评价某个作物品种时，可看有关性状在不同地点和季节是否重复表现，兼顾产量、质量和适应性。技术名称及某一地点的最高值不能代替综合证据。",'filter','田间记录示例',['甲','乙','丙'],'收成达标',[0,1],'直立比例达标',[1,2],0],
    ["variation-distribution-and-environment-comparison","比较变异测量的整个分布与组间重叠","同种个体的某些性状如长度可呈连续差异。比较两组时可看典型值、范围及重叠，不宜由少量极端样本或只看平均数来代表全部个体。分析成因还要控制其他条件。",'spreads','叶片长度',[2,3,4,4,5,5,6,8],[4,5,6,6,6,7,7,9]],
    ["genetic-technology-claim-evidence-scope","从公开农业资料核验遗传技术相关性状的证据","杂交育种利用不同亲本的遗传组合。转基因技术可使生物获得某些基因或性状。课堂可读已有品种和田间对照资料讨论应用。技术名称、性状证据、特定环境表现和实际适用评价各需要资料。",'archive','农业资料','来源说明','亲本关系','后代记录','性状变化','所有品种表现'],
    ["selection-frequency-multi-generation-data","用多代比例变化验证自然选择的课堂推断","自然选择可使某些可遗传特征在特定环境下更常传到后代。读给定多代记录需比较各代比例与繁殖表现，区分个体在一生内改变和群体组成随世代变化。",'cohort','两代浅色类型',50,80,20,28,1],
    ["selection-pressure-changing-environment","比较环境改变前后不同性状的繁殖优势","自然选择取决于环境及在该环境中繁殖的相对表现。同一可遗传特征在不同背景中的作用可能相反。应在各环境分别核对留下后代的机会。",'selectionCycle','深色','浅色',3],
    ["artificial-selection-vs-environmental-selection","依据筛选过程区分人工选择和自然选择","人工选择中，人按所需性状决定哪些个体作为繁殖来源。自然选择来自环境条件下的繁殖差异。两者都可在已有可遗传差异的基础上经过多代改变群体。",'branches','选择依据',['人为取舍','自然环境筛选'],[['按目标形状保留',1],['自然繁殖差异',2],['人为选留',1]]],
    ["selection-claims-reproduction-survival-distinction","区分自然选择资料中的存活差异和繁殖贡献","一个有利于存活的遗传差异可能影响自然选择，但群体后代的变化还取决于繁殖贡献。能否被看到也可能影响统计。要先确定测量的是哪一阶段。",'offspring','同等起点',8,6],
    ["distinguish-group-fur-appearance-from-what-a-single-hair-record-shows","分清动物整体毛色外观和单根毛的材料记录","第87页用北极熊外表看起来偏白、毛纤维透光、皮肤颜色是另一项观察的例子，展示同一动物的不同观察层次。",'archive','外观和材料','整体照片','偏白外观','单根毛记录','透光特性','全部成因'],
    ["pep8l-life-issue-duration","读单元开篇区分生命延续与生命演变","开篇把生物代代延续同长期演变及环境联系起来。",'branches','时间尺度',['亲子延续','群体演化'],[['亲鸟育雏',1],['多代比例改变',2],['种子长成新株',1]]],
    ["pep8l-rose-shape-origin","区别描述月季外形与解释外形来源","练习图并排呈现常见月季和树状月季，引导读者追问来历。",'archive','月季资料','照片','树状外形','来源档案','培育缘由','仅凭外观判来源'],
    ["pep8l-tomato-topic-attribute","确认科学报道中的主角和所述性状","本页以番茄对低温的耐受情况引出性状与遗传信息的关系。",'archive','番茄报道','对象栏','品种名称','低温记录','耐寒表现','普遍高产'],
    ["pep8l-radish-color-environment","从同一萝卜不同部位的颜色理解环境影响","图文比较萝卜露出地面和处于地下的部分。",'table','同一萝卜',['地上部分','地下部分'],['照光','外观示例'],[['可受光','偏绿'],['较少光','偏白']],0,1,'比较一株的两个部位。'],
    ["pep8l-pea-generation-row","识别豌豆图中被省略的世代标记","课本按亲本、子一代和子二代排列豌豆的性状资料。",'pathBio','世代标记',['亲本','子一代','子二代'],['最初亲代','亲本所产生的后代','子一代繁殖的后代'],1],
    ["pep8l-privacy-in-discussion","在讨论遗传差异时保护个人隐私","练习提出怎样尊重和对待有遗传差异的人。",'anonymity','课堂分享','家庭情况'],
    ["pep8l-peanut-range-examples","分清花生大小的个体记录与整组结论","花生大小的讨论由几粒实物引出对一组数据的追问。",'spreads','花生长度',[3,4,4,4,5,6,8,10],[4,5,5,6,6,7,8,9]],
    ["pep8l-tree-environment-limit","用生活环境解释性状差异时保留证据边界","练习以生活环境不同的个体为例，要求辨别差异的来源。",'archive','同种树木','位置图','林缘和林内','叶片表','大小差异','必为遗传差异'],
    ["suke-r354-profile-records-with-a-boundary","区分遗传资料的课堂说明与个人身份信息","拓展阅读介绍遗传信息可用于区分个体，涉及个人的资料有使用边界。公开展示可用清楚标注的虚构示例说明概念，避免披露个人资料。",'anonymity','遗传展板','本人信息'],
    ["suke-r354-pedigree-symbols-and-certainty","读假想家系图时分清已注明和不能确定的信息","遗传现象的示意用给定关系说明个体间的差异，图中所给材料有限。亲属称谓和字母组合属于不同栏目，没有证据的格子应保留为未知。",'archive','虚构家系','连线图','亲属关系','字母标记','基因型记录','亲属必同组合'],
    ["suke-r354-genome-as-a-collection","分清一段遗传信息与全部遗传信息的范围","拓展材料用基因组表示全部遗传信息，并介绍研究计划的由来。一个基因只是所讨论的全部遗传信息中的一部分，局部例子不能替代完整介绍。",'dnaView',2],
    ["suke-r354-growth-setting-or-inheritance","从不同地块的小麦记录找出环境线索","图中两处小麦的长势不同，图注还说明了各自所处的土壤条件。生长条件不同时，外观差异可能与环境有关，单凭外观不能判定遗传原因。",'archive','地块说明','位置栏','所在区域','土壤栏','土壤条件','产量唯一成因'],
    ["suke-r354-variation-can-be-passed-on","给可遗传的判断写明依据","教材区分与遗传信息改变有关的差异以及仅由外界条件引起的差异。判断能否遗传需要追问差异的来源，仅凭同种生物外观不同还不能断定。",'compareProof','跨代记录','亲本类别','甲','乙','后代环境','叶长格',4,6,7],
    ["suke-r354-subject-and-claim-in-a-report","区分技术介绍中的研究对象和所述表现","本页把一类技术的总述与具体生物实例接在一起，实例中既有对象又有性状。摘录时把每一种生物与它在材料中对应的表现放在同一行，避免把不同例子的特点混在一起。",'folder','棉花展签',['研究对象','观察项目','观察表现'],['某品种棉花','纤维长度','较长']],
    ["suke-r354-title-is-not-an-outcome","把航天经历与品种表现分列在资料卡上","拓展栏介绍太空育种，图文同时涉及材料的来历与后来记述的表现。来历能说明材料经历过什么，比较表现则要有相同指标的实际资料。",'archive','航天种子','搭载档案','航天经历','田间记录','实际表现','一定高产'],
    ["suke-r356-where-a-generalization-stops","给描述个体差异的句子保留限定词","拓展材料谈到不同人出现的反应可能不同，具体表现也有差异。材料说明一种现象可能发生，不代表每个人都一定有完全相同的表现。阅读时要核对句中的对象和语气。",'cohort','某种反应记录',20,30,7,9,0],
    ["suke-r356-respecting-preferences","在关怀情境中保留对方的意愿与隐私","课后讨论提出怎样关心身边患病的人，涉及他人的感受与需要。讨论中应分开“对方实际提出的需要”和“旁人认为对方需要的事”。表达关心时也应尊重个人资料的边界。",'anonymity','关怀资料','健康详情'],
    ["suke-r356-two-time-scales","区分一代生命延续和多代演化的时间尺度","第八单元导语同时提到生物产生后代和生物界长期变化。个体产生后代的记录可以说明生命延续，跨越许多世代的资料才适合讨论类群的长期变化。",'branches','繁殖与演化',['繁殖档案','多代记录'],[['雏鸟出生',1],['群体比例变化',2],['鸟卵孵化',1]]],
    ["suke-r356-natural-division-and-bud","依据图形标记区别分裂和出芽","图中分别用变形虫和水螅展示两种无性生殖现象。变形虫的分裂图表现原个体分成两个，水螅的出芽图表现原个体一侧出现芽体。",'boundary',1,0],
    ["suke-r356-two-independent-columns","分开判断受精地点和胚胎发育环境","鸟类等图例与受精方式、后续发育环境的说明相连。受精地点和后续发育环境可以分别记录。体内受精的动物中也有产卵的种类。",'table','繁殖栏目',['蛙例','蜥蜴例'],['受精地点','胚胎位置'],[['体外','水中卵内'],['体内','卵内']],1,0,'按两项分别读取。'],
    ["suke-r356-two-ways-to-lay-eggs","按两个栏目比较同为卵生的动物","表格将体外受精、体内受精与卵生、胎生分别组合。卵生说明产卵这一特点，不能单凭它确定受精地点。需要分别读取两个栏目。",'table','繁殖资料',['动物甲','动物乙'],['受精地点','繁殖方式'],[['体外','卵生'],['体内','卵生']],1,1,'同列比较。'],
    ["suke-r356-same-family-two-aspects","从亲子相似和个体差异识别遗传与变异","章首从生活中的相似与差别引出性状的传递和变化。亲代与子代的相似反映遗传，个体之间的差异可以体现变异，两者不矛盾。",'table','母猫与幼猫',['母猫','幼猫'],['花纹形状','条纹密度'],[['相近','较密'],['相近','较疏']],0,1,'按同项核对相似与差别。'],
    ["suke-r356-trait-and-event","把生物性状同观察时的外部条件分开","性状部分引导读者留意生物个体可以描述和比较的特征。叶片形状属于植物的特征，照片的拍摄地点和日期属于记录信息。",'branches','观察栏目',['植物性状','外界条件'],[['花瓣颜色',1],['光照',2],['土壤湿度',2]]],
    ["suke-r356-what-one-trait-can-show","只按棉花资料中标明的性状评价报道","棉花资料围绕一种特定性状的差别展开，读图时要限定结论的对象与范围。一个性状的资料只能说明该性状的表现，产量和纤维品质等其他指标另需证据。",'archive','抗虫资料','调查记录','虫害程度','收获台账','产量差异','全部环境适用'],
    ["suke-r356-variety-and-human-preference","从金鱼图文中区分品种差异和人工选择的解释","图版并列展示不同品种的金鱼，并引出人们的审美偏好。品种外形可以用照片比较，解释人工选择还需要人们偏好某种表现等历史资料。",'archive','金鱼图片','影像','尾鳍差异','选留记录','人工选择','单凭尾型定历史'],
    ["suke-r356-proportion-and-generation","从跨时期比例资料判断蛾群中常见体色的变化","教材比较背景变化下不同体色桦尺蛾的情况，讨论其比例的变化。一个时期某种体色所占比例上升，表示该体色在记录中更常见，不能据此说原来的个体都改变了体色。",'cohort','深色蛾记录',50,100,10,60,1],
    ["suke-r356-book-event-dating","在达尔文生平轴上标注著作出版时间","信息库讲述达尔文与自然选择学说，并介绍一八五九年出版的著作。《物种起源》的出版年份与作者的出生年份、后人编写介绍的年份分别对应不同事件。第124页介绍达尔文和《物种起源》。练习另设虚构种群记录，对照原有变异与不同个体留下后代的差异。",'timeline','达尔文生平',[1809,1831,1836,1859,1882],['出生','随船出航','返英','《物种起源》出版','逝世'],3],
    ["suke-r356-mindmap-topic-home","按单元概念图给遗传和进化材料找分支","单元总结将遗传与变异、生物进化等内容组织为相连的分支。亲子间性状的相似与差异可在遗传和变异分支查找，古生物化石证据可在进化分支查找。",'branches','单元概念图',['性状','繁殖','演化'],[['花色差别',1],['产生新个体',2],['类群变化',3]]],
    ["suke-r356-traits-and-adaptation-summary","给自然选择的单元总结配上有差异的群体证据","单元学习要求用自然选择的观点理解生物的适应性。解释适应时要考察群体原有的差异以及不同个体在相应环境中的表现，不能用“想要”代替证据。",'selectionCycle','深色蛾','浅色蛾',1],
    ["jishao-r357-two-directions","用题目中的对象区分亲子遗传与类群演化","第六单元导语把亲代传递性状和生物界的长期变化放在同一页。一对亲子的比较属于遗传现象的线索。讨论一个类群的演化还要有跨越许多世代的材料。",'archive','亲子资料','同胞比较','个体差异','亲子记录','性状相似','所有后代相同'],
    ["jishao-r357-diagram-label-pairs","在嫁接示意图中核对两个部分的名称","嫁接图分别标出接穗和砧木，旁边的小辞典介绍了植物组织。图中称作接穗的部分和接受它的砧木各有名称，两者都不能与组织名称混作同一层次。",'graft',1],
    ["jishao-r357-anonymous-observations","只用匿名的性状分类计数回应统计问题","本页提出将不同性状表现的人数分类整理并作比较。比较不同表现的人数可用匿名汇总表。姓名、家庭关系等不属于这一统计问题的必要信息。",'cohort','匿名性状计数',20,20,9,12,0],
    ["jishao-r357-private-family","用虚构代号讨论代际关系并保护家庭资料","课后材料用人物代号提出家庭内的代际关系问题。关系图可用代号表示人物和代际联系，讨论题设不需要同学提供家庭健康资料。",'anonymity','虚拟家系','真实姓名'],
    ["jishao-r357-levels-of-cause","把遗传改变和可见形态之间的解释连起来","本页用血红蛋白与红细胞形态的关系说明不同层次的变化。本页事例把基因、蛋白质和细胞形态联系起来，细胞形态是其中可以用图表示的一层。",'pathBio','资料中的解释链',['基因变化','蛋白质','细胞外形'],['遗传信息发生变化','血红蛋白结构改变','红细胞形态可能改变'],1],
    ["jishao-r357-advantage-conditions","把有利变异的判断限定在具体环境里","教材以小麦抗倒伏等事例说明变异对生存和繁殖的影响。判断一种差异是否有利要说明环境和具体效果，不能只看外形是否显眼。",'compareProof','多风地块','品种','甲','乙','风力','直立株数',16,9,19],
    ["jishao-r357-inherited-or-not","判断一项变化能否直接算作遗传变异","本页练习区分可以遗传与不能遗传的变异。一代个体的外观变化本身不足以说明这种变化会传给后代。",'archive','毛色变化','原照','毛色较白','后照','附有泥点','遗传信息改变'],
    ["jishao-r357-site-or-output","从农业报道中分出基地位置与品种特点","本节开头介绍海南的南繁科研育种基地和农作物新品种。基地的位置回答研究在哪里进行，品种性状回答作物有什么特点。",'folder','玉米简报',['地点','作物','粒色'],['海南','玉米','黄色']],
    ["jishao-r357-two-traits","把同一品种的多个性状分别登记","本页要求概括新品种的特点及相关农业意义。一个品种可有多种特点。材料写出一种表现时，其他项目仍需证据。",'table','两项性状',['甲品种','乙品种'],['产量','抗倒伏'],[['高','未记'],['较高','有记录']],0,1,'缺项不得代填。'],
    ["jishao-r357-claim-bounds","给“抗虫”说明保留对象范围","教材以棉花等事例说明新品种可能具有特定性状。针对某种昆虫的性状记录，不能自行扩大到所有昆虫或所有环境。",'archive','范围限制','目标栏','特定昆虫','表现栏','有一定抗性','对所有昆虫有效'],
    ["jishao-r357-survival-and-offspring","比较长颈个体的存活与后代两列记录","本页以长颈鹿为例解释遗传差异、环境和自然选择。性状在下一代变得常见，还要看具有这种性状的个体留下多少后代及性状能否遗传。",'offspring','长颈与短颈',7,5],
    ["jishao-r357-selection-agents","从不同甘蓝品种的说明中找出选择者","课文以多种甘蓝和金鱼的外形差异举例说明人工选择。外形多样只说明存在差异，要说明人工选择还要有人们按偏好保留某些性状的资料。",'folder','甘蓝形态',['选择者','选择项目','资料范围'],['人们','叶形','图册品种']],
    ["jishao-r357-several-generations","用跨代比例检验性状变得常见的说法","练习围绕长颈鹿的进化和自然选择的解释展开。同一性状的个体数增加时，若总数也增加，应比较所占比例再作判断。",'cohort','同一性状',20,40,5,15,1],
    ["jishao-r357-three-branches","把繁殖、性状与演化事例分配到单元图","第六单元总结将繁殖方式、性状和长期演化分成几个主题。判断归属要看材料的重点。出现了动植物名称并不能确定它在讲遗传还是演化。",'branches','单元图',['繁殖','性状','演化'],[['新个体来源',1],['毛色表现',2],['类群历史',3]]],
    ["jishao-r357-question-and-proof","从单元自查问题判断所需的时间跨度","单元复习追问遗传信息传递和自然选择等问题。研究某种性状能否逐代增多，要按多代记录比较。研究一次亲子传递则关注相邻两代的联系。",'cohort','跨代记录',30,45,12,25,1]
  ],{selectionCycle,compareProof,boundary,graft,branches,table,required,dnaView,archive,filter,spreads,cohort,offspring,pathBio,anonymity,folder,timeline});


  // Anatomy plates. Every scale on a plate is a screen coordinate rather
  // than an unreported measurement of a living specimen.
  const fishPlate=q=>['点选鱼体上的结构，按功能核对位置。切换骨骼和体表，查看中轴骨列与体表鳞片的区别。图中先后次序为口、鳃、鳃盖后缘。',[C('结构',['鳃','脊柱','尾鳍','胸鳍','躯干'],q),C('图层',['体表','内部'],q===1||q===0?1:0),R('尾部摆动',-20,20,0,'°',5)],([k,h,a])=>{
    const F=(id,x,y,art)=>tap(0,id,art+dot(x,y,14,'transparent'));
    const skin=repeat(5,j=>repeat(8,n=>{
      const x=133+14*n+6*(j%2),y=70+j*13;
      return (j===0||j===4)&&n>4?'':path('M'+x+' '+y+'q12 6 0 12','none',ocean,1);
    }));
    const skeleton=repeat(13,i=>{
      const x=126+11*i,y=94+i*.5;
      return (i<9?path('M'+x+' '+y+'q-5 20 12 33','none',clay,1.5):'')+rect(x,y,9,8,ivory,1,clay,1);
    });
    return [head(['鳃 · 气体交换','脊柱 · 内部支撑','尾鳍 · 参与推进与转向','胸鳍 · 参与调姿','鳃盖后缘与肛门之间'][k])+
      path('M122 68L156 40L212 70Z',teal,forest)+path('M202 125L218 148L226 121Z',teal,forest)+
      place(267,101,tap(0,2,path('M-8 -7L51 -34L38 0L51 34L-8 7Z',k===2?orange:teal,forest,2)+repeat(7,i=>line(5,0,35,-21+i*7,forest,1))),1,a)+
      path('M34 101Q61 54 137 58C200 59 221 92 270 92V111Q224 117 186 136Q90 162 34 108Z',h?wash:k===4?mint:sea,ocean,2)+
      dot(70,89,9,paper,ocean,1)+dot(68,89,5,ink)+dot(66,87,1.7,paper)+line(35,105,55,104,ocean,2)+
      F(4,184,94,h?'':fade(.48,skin))+F(1,154,100,h?skeleton:'')+
      F(0,108,98,(h?repeat(4,i=>path('M'+(89+5*i)+' 80q20 25 -2 48','none',rose,3)):'')+path('M102 70Q137 104 102 137','none',ocean,2))+
      F(3,142,118,path('M120 112Q156 103 167 133Q134 132 120 112Z',k===3?orange:teal,forest,1))+
      (k===0?vector(9,103,35,0,blue)+vector(87,106,21,32,blue):k===4?line(117,66,117,147,rose,2,'4 4')+line(193,75,193,141,rose,2,'4 4'):'')+
      pin(...[[108,96],[177,100],[300,94],[142,119],[164,82]][k])+track(2,a+20,40),
      '尾部示意转角 '+a+'°。'+['水从口进入，流经鳃丝，主要在鳃部与血液交换气体，再由鳃盖后缘排出。','成串的脊椎骨位于体内，不能按鳞片判断。','躯干和尾部摆动配合鱼鳍影响运动。','成对的胸鳍为调整方向、保持平衡提供帮助。','虚线是简化的体区边界，线间为躯干。'][k]];
  }];
  const flowsFish=()=>['拖动水中示踪点，读口、鳃丝与鳃盖后缘的位置。再查看氧与二氧化碳的扩散方向。只演示已有结构关系。',[R('水流进度',0,100,55,'%',5),C('气体',['氧气','二氧化碳'])],([t,k])=>{
    const x=46+2.64*t;
    return [head('鳃部放大 · 水流向右')+rect(26,46,308,47,sky,7)+vector(41,64,275,0,blue)+pin(x,64)+
      repeat(17,i=>rect(86+11*i,89,8,43,peach,3,clay,1))+rect(28,128,304,29,lilac,6)+words(68,148,'血液',62)+
      repeat(4,i=>vector(110+46*i,k?139:81,0,k?-58:58,k?blue:rose,3))+track(0,t,100),
      '示踪点到达'+(t<15?'入口附近':t<85?'鳃丝附近':'出口附近')+'。'+(k?'二氧化碳从血液进入流过鳃的水。':'氧气由水进入鳃内毛细血管的血液。')];
  }];
  const bug=q=>['沿轮廓找出头、胸、腹。切换结构层，找到三对足的着生处。轮廓为教学简图，腹部只示意重复体节，不能按图推断全部体节数。',[C('区域',['头','胸','腹'],q),C('显示',['全部','仅体区','重点结构'])],([k,h])=>{
    const legs=repeat(2,l=>repeat(3,i=>{
      const d=l?1:-1,x=145+i*18,v=88+20*l;
      return path('M'+x+' '+v+'l'+(i-1)*31+' '+d*(34+5*i)+'l'+(i===2?69:-29)+' '+d*8,'none',k===1?rose:earth,i===2?5:3)+dot(x+(i-1)*31,v+d*(34+5*i),3,ink);
    }));
    return [head(['头 · 触角、口器','胸 · 三对足的着生处','腹 · 可见分节'][k])+
      (h!==1&&(h===0||k===1)?legs:'')+
      tap(0,2,oval(241,98,72,24,k===2?gold:leaf,forest,2)+repeat(7,i=>line(194+14*i,78+i,194+14*i,118-i,forest,1)))+
      tap(0,1,rect(127,72,66,52,k===1?gold:lime,18,forest,2)+line(148,73,148,123,forest,1)+line(170,73,170,123,forest,1))+
      tap(0,0,oval(110,98,29,27,k===0?gold:leaf,forest,2)+dot(102,90,7,ink)+dot(101,88,2,paper)+
        (h!==1&&(h===0||k===0)?path('M99 80Q65 48 35 54M91 85Q53 78 28 91M85 103L75 111L88 112','none',earth,3):''))+
      (h!==1&&(h===0||k===1)?repeat(6,i=>dot(145+i%3*18,i<3?88:108,4,rose)):'')+
      choose(['头','胸','腹'],k,0,182),
      '重点区域为第 '+(k+1)+' 个体区。'+['头部有取食和感知结构。','三对足即六条，左右各三。','三个体区不等于全身只有三个体节。'][k]];
  }];
  const annelid=(q)=>['对比细长轮廓上的重复结构与短刚毛。改变观察窗口，查看不同线索分别支持什么。体节数不按真实个体比例。',[C('图组',['光滑外表','重复环节','环节与刚毛'],q),R('放大位置',1,12,7,'段')],([k,n])=>{
    const y=j=>84+13*sin(33*j);
    return [head('局部示意 · 身体由左向右')+path(ids(12).map(j=>(j?'L':'M')+(42+25*j)+' '+y(j)).join(''),'none',clay,35)+
      (k?repeat(11,j=>line(54+25*j,y(j)-16,55+25*j,y(j)+16,sand,2)):'')+
      (k===2?repeat(12,j=>line(42+25*j,y(j)+16,36+25*j,y(j)+25,ink,2)):'')+
      rect(29+25*(n-1),y(n-1)-22,26,49,'none',5,blue,3)+words(180,145,['缺少分节证据','相似环节重复','可见辅助运动结构'][k],245)+track(1,n-1,11,42,178,275),
      '检查第 '+n+' 段。'+['仅凭细长不能判断是否分节。','重复单元与大体区是两类描述。','刚毛辅助运动，图中没有成对关节附肢。'][k]];
  }];
  const bivalve=()=>['揭开河蚌一侧贝壳，找出包围软体的外套膜。按图层逐一追踪最外层与内部位置。只看结构示意。',[C('剖面',['外表','去掉近侧壳','标示外套膜']),C('说明',['位置','作用'])],([k,h])=>[
    head('河蚌 · 由外到内')+path('M34 84Q118 27 224 60C313 89 236 158 108 158Q39 145 34 84Z',sand,clay,3)+
      (k?path('M47 86Q128 39 213 71Q265 120 129 146Q62 143 47 86Z',k===2?peach:ivory,k===2?rose:ochre,k===2?6:2)+
        oval(148,109,58,29,'#d88368',clay,1.5)+line(205,72,279,85,rose,2)+tag(295,85,'外套膜',92,mint):repeat(5,i=>path('M45 '+(82+6*i)+'Q150 '+(200-22*i)+' 241 86','none',clay,1)))+
      words(180,182,h?'外套膜能分泌形成贝壳的物质':'壳位于外侧，膜覆盖软体',302),
    '当前层级 '+(k+1)+'。'+(k===0?'壳只显示外形。':'外套膜位于壳以内。')+'并非所有软体动物都有明显外壳。']];
  const symmetry=()=>['只比较体型与对称性。旋转切面，观察多个方向是否能分成镜像两半；仅以典型水螅和涡虫为例。',[C('对象',['水螅俯视','涡虫背面']),R('切面方向',0,150,30,'°',30)],([k,a])=>[
    board()+(k?path('M180 161Q143 113 150 60L132 36Q172 16 228 36L210 60Q217 113 180 161Z',mint,forest,2)+repeat(2,j=>dot(166+28*j,44,5,ink)):
      dot(180,90,33,sky,blue,2)+repeat(6,j=>place(180,90,path('M0 -31Q-13 -50 0 -68Q13 -50 0 -31Z',mint,teal,2),1,60*j))+dot(180,90,9,blue))+
      place(180,90,line(0,-76,0,76,rose,3,'4 4'),1,a)+track(1,a,150),
    '切面 '+a+'°，'+(k?(a===0?'沿左右对称轴。':'不能平分成左右对应的两半。'):'这一简图可沿多个经过中心的方向对称。')]];
  const birdFlight=q=>['对照鸟体示意图，切换展开的翼和扇形尾羽。改变尾部偏角，区分动力、方向控制和呼吸。图不用于计算空气动力。',[C('焦点',['翼','尾羽','躯干'],q),R('尾羽偏角',-25,25,5,'°',5)],([k,d])=>[
    board()+place(180,93,path('M-9 -7Q-83 -67 -158 -37Q-120 23 -10 35Z',k===0?sea:fog,ocean,2)+path('M9 -7Q83 -67 158 -37Q120 23 10 35Z',k===0?sea:fog,ocean,2)+
      repeat(2,j=>repeat(6,i=>line((j?1:-1)*(37+13*i),-18,(j?1:-1)*(66+15*i),18-i*9,ocean,1)))+
      place(0,23,path('M-13 0L-40 32Q0 53 40 32L13 0Z',k===1?orange:sand,clay,2)+repeat(5,i=>line(0,4,-28+14*i,35,clay,1)),1,d)+
      oval(0,0,24,46,k===2?gold:slate,ink,1)+dot(0,-43,17,ocean)+path('M-7 -54L0 -73L7 -54Z',ochre)+dot(8,-45,2,paper))+track(1,d+25,50),
    '尾羽偏转 '+d+'°。'+['翼参与产生升力和推进。','尾羽可辅助改变方向和维持稳定。','躯干部支撑并连接运动结构。'][k]]];
  const avianAir=()=>['追踪同一小团示意空气。按一次吸气、一次呼气逐段检查主要去向。并列空气流和其他气囊未完全画出。',[R('阶段',1,4,1,'次'),C('定位',['气流','气体交换'])],([j,k])=>{
    const pts=[[51,92],[121,134],[188,78],[271,133],[314,60]],names=['气管','后气囊','肺','前气囊','体外'];
    return [head('鸟类呼吸 · 单团空气路径')+repeat(4,i=>arrow(...pts[i],...pts[i+1],i===j-1?rose:slate,3))+
      repeat(5,i=>tag(...pts[i],names[i],i===2?58:69,i===(k?2:j)?k?peach:mint:paper))+track(0,j-1,3),
      '第 '+j+' 段，'+(j%2?'吸气':'呼气')+'，追踪点由'+names[j-1]+'到'+names[j]+'。气囊配合通气，气体交换主要发生在肺。'];
  }];
  const jaw=q=>['比较兔和狼的简化侧面牙列。点击不同牙位，看哪种齿形适合切、撕或磨。图未逐颗复原牙数。',[C('动物',['兔','狼'],q),C('高亮',['门齿','犬齿','臼齿'],2)],([k,z])=>{
    const tooth=(a,b,kind)=>tap(1,kind,place(a,b,path(['M0 0H24L19 43H4Z','M0 0H24Q25 41 5 55Z','M0 0H31V29L23 34L13 30L5 34L0 30Z'][kind],z===kind?gold:ivory,earth,1.5)));
    return [head((k?'狼':'兔')+' · '+['门齿','犬齿','臼齿'][z])+path('M47 66Q86 43 216 46L302 60L316 89L48 85Z',peach,clay,2)+tooth(57,82,0)+(k?tooth(103,82,1):line(97,107,156,107,slate,2,'3 3'))+repeat(4,i=>tooth(162+i*34,84,2))+
      words(180,170,z===1&&!k?'此处无犬齿':['切断','撕裂与固定','磨碎和切割'][z],239),
      '当前示意标出 '+(k?3:2)+' 类牙齿。'+(z===1&&!k?'兔的门齿和臼齿之间留有间隙。':'形状说明可能的分工，不能由一颗牙还原全部食谱。')];
  }];
  const egg=q=>['点击剖面上的卵壳、卵白、卵黄或胚盘标记。切换名称与功能，用引线核对所指区域。剖面为结构示意。',[C('位置',['卵壳','卵白','卵黄','胚盘'],q),C('图签',['名称','作用'])],([k,h])=>{
    const pos=[[27,99],[70,79],[120,119],[134,75]],roles=['保护并允许气体交换','提供水和营养','储存营养物质','与胚胎发育相关'],labels=['卵壳','卵白','卵黄','胚盘'];
    return [board()+path('M26 99C26 13 141 6 212 89Q227 117 160 153C87 198 26 155 26 99Z',ivory,earth,4)+path('M39 67Q67 102 38 134','none',slate,1.5)+
      dot(121,113,41,gold,orange,2)+oval(134,75,10,5,paper,clay,1)+
      line(...pos[k],228,31+43*k,rose,2)+repeat(4,i=>tap(0,i,pin(...pos[i],i===k?rose:slate)+dot(...pos[i],16,'transparent')+tag(288,31+43*i,h?roles[i]:labels[i],131,i===k?mint:fog)))+
      words(268,187,'标记 '+(k+1)+' / 4',157),
      '第 '+(k+1)+' 项 '+labels[k]+'，'+roles[k]+'。'+(k===3?'受精卵的胚盘可发育成胚胎。':'完整卵壳有细小气孔。')];
  }];
  const leafRotate=q=>['左图固定，右图绕叶片中心转动。点击叶尖、叶缘或叶柄附近，跟踪两张图中同一位置。',[R('右图旋转',0,360,q,'°',15),C('标记',['叶尖','叶缘','靠近叶柄'],2)],([a,k])=>{
    const p=[[0,-43],[24,-4],[0,37]][k];
    return [board()+repeat(2,j=>place(92+j*176,84,leafShape(0,44,0,2.05)+line(0,38,0,61,forest,4)+pin(...p),1,j?a:0))+track(0,a,360),
      '两图相差 '+a+'°。'+['叶尖','叶缘','叶柄旁'][k]+'的点随图一起转，仍在同一结构旁。'];
  }];
  register([
    ["roundworm-annelid-arthropod-structural-key","用体节与关节附肢区分三组常见无脊椎动物","线虫常呈细长圆柱形，身体没有真正的体节；环节动物有相似体节重复排列；节肢动物具有分节的附肢和外骨骼。不同组可都形体细长，分节与附肢证据更可靠。",'annelid',1],
    ["invertebrate-symmetry-body-plan-comparison","依据身体对称和消化开口比较常见腔肠与扁形动物","水螅等刺胞动物在教材中常称腔肠动物，通常呈辐射对称，有口无肛门，具刺细胞。涡虫等常见扁形动物左右对称、身体背腹扁平，也有有口无肛门的代表。",'symmetry'],
    ["mollusc-mantle-and-variable-shells","用外套膜与软体证据识别软体动物的不同代表","常见软体动物身体柔软，有外套膜，运动器官常以足或由足演变的结构出现。有些有明显外壳，有些壳退化或不存在。单凭是否有硬壳容易和其他动物混淆。",'bivalve'],
    ["fish-gill-current-gas-exchange","跟踪鱼的鳃部水流和气体交换","鱼呼吸时水通常从口流向鳃，再从鳃的外侧流出。鳃丝等结构扩大与水接触的面积。经过鳃时，部分水中氧进入血液，二氧化碳从血液进入水中。",'flowsFish'],
    ["fish-body-fin-and-trunk-function","按鱼体运动记录区分推进、转向和平衡","鱼常靠躯干和尾部摆动产生推进，尾鳍常参与推进，其他鳍可协同转向、保持平衡或调整姿态。不同种的游动方式可有差异，应从视频或结构配合判断。",'fishPlate',2],
    ["bird-ventilation-and-gas-exchange","区分鸟的气囊通气与肺的气体交换","鸟的气囊与肺相通，帮助空气不断流经肺；主要气体交换发生在肺。教材用这类分工解释鸟类如何满足活动时较高的氧需求。",'avianAir'],
    ["mammal-dentition-and-feeding-evidence","从哺乳动物牙齿形状推断取食分工","多种哺乳动物的牙齿有分化。门齿常切断食物，犬齿常用于撕裂等，臼齿多可磨碎。某动物的食性还可用实际食物、牙齿磨损等证据复核。",'jaw',0],
    ["bird-egg-shell-membranes-nutrient-positions","依据剖面区分鸟卵的保护、营养和发育结构","鸟卵的卵壳和壳膜提供保护，壳有微孔可进行气体交换。卵黄和卵白提供不同的营养和水，受精卵可由胚盘所在的区域继续发育。卵壳并不直接形成胚的器官。",'egg',0],
    ["place-insects-within-arthropods-without-naming-every-arthropod-an-insect","用教材举例核对昆虫与节肢动物的包含关系","第75页以蝗虫及其分节附肢说明昆虫属于节肢动物，同时另列蜘蛛、虾和蟹等节肢动物。",'bug',1],
    ["trace-the-central-vertebral-series-instead-of-counting-external-ridges","沿鱼骨中轴辨认脊椎骨，区别外表分节线索","第79页鲫鱼骨骼图标出位于身体中轴的脊柱，并引导观察构成脊柱的一节节脊椎骨。",'fishPlate',1],
    ["trace-repeated-ring-segments-and-bristles-in-an-earthworm-diagram","从图中区分环节动物重复体节和辅助运动线索","图8-2与页首正文说明蚯蚓身体由许多相似环节构成，并说明部分体节所具有的刚毛。只读静态外形文本。",'annelid',2],
    ["match-a-birds-wing-outline-and-tail-to-functions-in-a-labelled-diagram","在展开的家鸽外形图中分别看翼和尾羽","图8-27标家鸽流线外形、展翅的正羽和尾羽的平衡作用。仅用已刊外形图注。",'birdFlight',1],
    ["leaf-zone-correspondence","在前后图中找回同一叶片的对应区域","图示标出同一叶片的不同区域。比对前后照片时认准叶柄、叶尖、主叶脉和区域边界，避免把方向变化误当成现象差异。",'leafRotate',180],
    ["compare-worm-shapes","用相同观察项比较细长动物的体表","第一组动物的观察任务要求分别介绍外形特点。",'annelid',0],
    ["locust-structure-questions","为蝗虫外形资料分配数量栏和位置栏","观察问题分别关注蝗虫有几对足以及足附着在哪个部分。",'bug',1],
    ["locust-body-sections","区分蝗虫身体的三区和各区所含的体节","文字说明蝗虫身体由许多体节组成，又分成头、胸、腹。",'bug',2],
    ["locust-feed-motion","分清蝗虫取食结构与运动结构","练习把蝗虫的足、翅和口器放在一起比较。",'bug',0],
    ["fish-part-boundary","根据鳃盖后缘和肛门确定鱼体分区","鲫鱼外形说明给出头部、躯干部和尾部的分界位置。",'fishPlate',4],
    ["pep7u-fish-motion-respiration","从鱼体图中区分游泳和水中呼吸的依据","鱼类适应水中生活的图文分别讨论运动和气体交换。",'fishPlate',0],
    ["pep7u-shared-tooth-labels","比较兔和狼牙齿图中的共同与特有标注","两幅牙齿图都标出门齿和臼齿，狼图另标出犬齿。",'jaw',1],
    ["pep8l-shell-label-position","用鸟卵剖面图辨别外层和内部的不同作用","鸟卵图用多个标线指向卵壳和内部结构。",'egg',2],
    ["suke-r356-egg-shell-and-yolk","用剖面引线区别鸟卵外壳和内部卵黄","鸟卵剖面图用引线标示从外层到内部的多种结构。卵壳在外层，具有保护作用。卵黄位于内部，可以为胚胎发育提供营养。",'egg',1],
    ["north-r358-same-leaf","在前后两幅叶片图中认准同一区域","本页叶片图对照同一片叶的不同区域。配对两幅叶图可依据叶尖、叶柄和主脉的位置。图转过方向后仍要追踪同一部位。",'leafRotate',90]
  ],{annelid,symmetry,bivalve,flowsFish,fishPlate,avianAir,jaw,egg,bug,birdFlight,leafRotate});

  const classify=(name,gateA,gateB,a,b,c)=>['把'+name+'的三个候选放在两级检索表上。先检查上层判断，必要时再看下层。未记录时保留多个候选。',[C(gateA,['未查','是','否'],2),C(gateB,['未查','是','否'])],([m,n])=>{
    const ok=[m!==2,m!==1&&n!==2,m!==1&&n!==1];
    return [head(name)+tag(178,55,gateA,213,mint)+line(132,70,70,135,m===1?teal:slate,2)+line(224,70,234,84,m===2?teal:slate,2)+tag(234,99,gateB,170,sky)+
      line(203,113,180,139,n===1?blue:slate,2)+line(265,113,295,139,n===2?blue:slate,2)+repeat(3,j=>tag(62+118*j,155,[a,b,c][j],111,ok[j]?ocean:fog,ok[j]?paper:slate)),
      '第一问为“是”时走左路，否则右路再分。尚余 '+[a,b,c].filter((_,j)=>ok[j]).join('、')+'。'+(m===1?'左路不需要第二问。':'右路中“是”在左。')];
  }];
  const frog=q=>['比较两套生活史图。左右切换阶段，按形态识别对象。蛙的蝌蚪与蛹是不同概念，鸟没有蝌蚪或蛹阶段。',[C('对象',['蚕','蛙','鸡'],q),C('位置',['第一','第二','第三','第四'],1)],([k,n])=>{
    const stages=[['卵','幼虫','蛹','成蛾'],['受精卵','蝌蚪','幼蛙','成蛙'],['受精卵','胚胎发育','雏鸡','成鸡']][k];
    const draw=i=>i===0?oval(0,0,15,20,ivory,clay,2):k===0?
      i===1?repeat(6,r=>dot(-22+r*9,sin(60*r)*5,8,lime,forest)):i===2?oval(0,0,12,22,clay,earth,1)+repeat(4,r=>line(-10,-10+6*r,10,-10+6*r,earth)):oval(-14,0,12,18,ivory,clay)+oval(14,0,12,18,ivory,clay)+oval(0,0,4,16,clay)
      :k===1?i===1?path('M0 5Q14 10 22 -6','none',teal,5)+dot(-10,0,12,forest):place(0,0,path('M-21 -4L-26 17L-12 9H12L26 17L21 -4Z',leaf,forest)+oval(0,0,20,14,leaf,forest)+repeat(2,j=>dot(21*j-10,-11,4,ink)),i===2?.68:1):
      i===1?oval(0,0,16,21,ivory,clay)+dot(0,3,8,peach):place(0,0,oval(0,4,19,13,sand,clay)+dot(10,-10,11,gold,clay)+dot(13,-12,2,ink)+path('M20 -10L27 -6L20 -4Z',orange),i===2?.7:1);
    return [head('阶段档案 · '+['蚕','蛙','鸡'][k])+repeat(4,i=>tap(1,i,place(49+i*87,96,rect(-39,-43,78,93,i===n?mint:wash,8)+draw(i)+words(0,40,stages[i],71))))+words(180,178,n===3?'末图':stages[n]+' → '+stages[n+1]),
      '第 '+(n+1)+' 阶段为'+stages[n]+'。'+(k===0?'茧是丝质外壳，蛹为发育阶段。':k===1?'蝌蚪经过变态成为幼蛙。':'鸡的幼体与成体基本结构相近。')];
  }];

  const lineages=(name,names,rows,n,q=1)=>['在'+name+'的摘录中选择两条记录，由上到下比较分类栏。连线只表示本表中相同的类别，点击最具体的共同栏。',[C('左记录',names,0),C('右记录',names,q),C('检查层级',n,1)],([a,b,k])=>{
    const same=n.map((_,i)=>rows[a][i]===rows[b][i]),m=same.lastIndexOf(true);
    return [board()+tag(85,22,names[a],140,sky)+tag(275,22,names[b],140,peach)+repeat(n.length,i=>{
      const y=59+i*41;
      return tap(2,i,(same[i]?line(136,y,224,y,teal,i===k?5:2):'')+tag(180,y,n[i],50,k===i?ocean:fog,i===k?paper:ink)+tag(80,y,rows[a][i],123,same[i]?mint:paper)+tag(280,y,rows[b][i],123,same[i]?mint:paper));
    }),'所选'+n[k]+'栏'+(same[k]?'相同。':'不同。')+(m>=0?'表中最具体的共同项为 '+rows[a][m]+'。':'本表未列出共同的较大类群。')];
  }];
  const cat=(q)=>lineages('哺乳动物',['狼','赤狐','虎'],[['哺乳纲','食肉目','犬科','犬属'],['哺乳纲','食肉目','犬科','狐属'],['哺乳纲','食肉目','猫科','豹属']],['纲','目','科','属'],q);
  const clues=(name,rows,j=0)=>['对照'+name+'三张记录卡。分别按两列特征聚合，检查同一组成员是否随标准改变。点击任意一张卡作为参照。',[C('参照',rows.map(r=>r[0]),j),C('依据',['第一列','第二列'])],([k,h])=>{
    const keep=rows.map(r=>r[h+1]===rows[k][h+1]);
    return [head(name)+repeat(3,i=>{
      const y=64+48*i,r=rows[i];
      return tap(0,i,tag(56,y,r[0],94,i===k?ocean:paper,i===k?paper:ink))+
        repeat(2,j=>tap(1,j,tag(169+124*j,y,r[j+1],116,h===j?keep[i]?mint:peach:fog)));
    }),'按“'+rows[k][1+h]+'”归组，共 '+keep.filter(Boolean).length+' 个对象，分别是 '+rows.filter((_,i)=>keep[i]).map(r=>r[0]).join('、')+'。'];
  }];
  const nametag=q=>['核对标牌的文字层。点击拉丁字母的前、后两部分，或按完整学名检索。单独的属名不能唯一确定物种。',[C('对象',['人','银杏','水稻'],q),C('选取',['属名','种加词','完整种名'],0)],([k,i])=>{
    const [name,a,b,loc]=[['人','Homo','sapiens','资料馆示例'],['银杏','Ginkgo','biloba','教学楼东侧'],['水稻','Oryza','sativa','稻田观测区']][k];
    return [board()+panel(23,14,314,171)+tag(180,43,name,143,ocean,paper)+
      '<g font-style="italic">'+tap(1,0,tag(111,91,a,127,i!==1?mint:fog))+tap(1,1,tag(250,91,b,127,i!==0?mint:fog))+'</g>'+
      words(180,129,loc,231)+words(180,162,['已选第一个词','已选第二个词','已选两个词'][i],223),
      '当前摘录为 '+[a,b,a+' '+b][i]+'。'+(i===2?'两个词共同构成双名。':'检索完整学名还需要另一部分。')];
  }];
  const microCards=q=>['放大三张简化结构图，核对有无细胞结构，再切换示意层。颜色只区分图中位置，大小不按比例。',[C('图卡',['细菌','酵母菌','病毒'],q),C('标记',['边界','遗传物质','细胞核'])],([k,p])=>{
    const shape=k===2?dot(122,113,54,lilac,p===0?rose:plum,4)+repeat(12,j=>dot(122+54*sin(j*30),113+54*cos(j*30),6,plum)):
      k===0?rect(38,67,167,91,mint,45,p===0?rose:forest,5):oval(122,110,64,66,sky,p===0?rose:ocean,4)+dot(122,113,26,lilac,p===2?rose:plum,3);
    return [head(['原核细胞','单细胞真菌','非细胞结构'][k])+shape+place(122,113,path('M-31 7C-24 -31 -8 33 0 0S22 27 28 -13','none',p===1?rose:plum,4),k===1?.55:1)+
      repeat(3,i=>tap(1,i,tag(277,69+44*i,['边界','遗传物质','成形的核'][i],125,i===p?mint:fog))),
      '第 '+(k+1)+' 张图。'+[['示意细胞边界。','遗传物质没有核膜包围。','没有成形的细胞核。'],['细胞外有细胞壁。','图中主要遗传物质位于细胞核内。','有成形的细胞核。'],['图中外层表示蛋白质外壳。','内部曲线表示遗传物质。','无细胞结构，不具有细胞核。']][k][p]];
  }];
  const mushroom=q=>['查看已命名的真菌外形图。切换视角，核对顶部、柄状区和菌盖下方的位置。此图只说明结构，不能据此判断食用性。',[C('图例',['伞形外观','耳状外观'],q),C('重点',['顶部','下侧','基部'])],([k,i])=>[
    head(k?'木耳 · 外形示意':'香菇 · 外形示意')+rect(49,160,260,23,earth,8)+
      (k?repeat(4,j=>place(102+j*51,151,path('M-10 12Q-4 -31 -31 -50Q-63 -88 -5 -106C40 -116 52 -54 21 -39Q-3 -15 12 12Z',j%2?earth:clay,ink,2)+path('M0 7Q23 -71 -20 -81','none',peach,2),.65+.1*j,-23+14*j)):
      rect(155,92,50,76,ivory,12,clay,2)+oval(180,99,112,24,sand,earth,2)+repeat(17,j=>line(180,95,180+103*cos(j*11.25),99+22*sin(j*11.25),clay,1.2))+
      path('M68 99Q180 -6 292 99Q199 81 68 99Z',clay,earth,2)+repeat(7,j=>dot(117+20*j,72+8*cos(j*60),3,sand)))+
      pin(...(k?[[244,59],[182,122],[155,148]]:[[187,65],[119,107],[177,142]])[i]),
    '标记 '+(i+1)+' 指向'+(k?['耳状轮廓顶部','耳状下侧','附着部位'][i]:['菌盖','菌褶区','菌柄'][i])+'。'+(k?'不同真菌的外形差别很大。':'核对图注后再记录。')]];
  const disguise=(name,t,u)=>['在'+name+'对照图中，只改变背景明暗或目标外观。固定位置和数量，查看明暗差的影响。数值为灰阶示意，不代表真实发现概率。',[R('背景灰阶',0,10,u,'格'),R('目标灰阶',0,10,t,'格'),C('轮廓标注',['隐藏','显示'])],([a,b,k])=>{
    const shade=n=>'rgb('+[1,1,1].map(()=>35+n*21).join(',')+')';
    return [head(name)+rect(28,44,304,110,shade(a),7)+repeat(4,j=>place(69+72*j,88+sin(j*90)*16,path('M0 0Q-36 -28 -26 4L-7 15L0 8L7 15L26 4Q36 -28 0 0Z',shade(b),k?orange:'none',2),.94,j*17))+track(0,a,10),
      '明暗差 '+abs(a-b)+' 格，目标始终为 4 个。'+(a===b?'与背景相同，可打开标注核对。':'此处只比较明暗，未比较纹理和运动。')];
  }];
  const thermal=(name,q)=>['按同一时刻对齐环境温度与体温。拖动游标，切换两份示意记录，先比较变化幅度再讨论稳定性。',[R('时点',1,6,4,'次'),C('记录',['个体甲','个体乙'],q)],([n,k])=>{
    const env=[15,19,22,28,25,16],body=k?[16,19,23,27,25,17]:[38,38.1,38.2,38,37.8,38.1],X=i=>34+58*i,Y=v=>142-3.5*(v-12),V=body[n-1];
    return [head(name+' · 蓝环境 橙体温')+frame(34,44,290,98,5,4)+[env,body].map((v,j)=>repeat(5,i=>line(X(i),Y(v[i]),X(i+1),Y(v[i+1]),j?orange:blue,3))).join('')+
      line(X(n-1),41,X(n-1),147,slate,2)+pin(X(n-1),Y(V),orange)+pin(X(n-1),Y(env[n-1]),blue)+track(0,n-1,5,34,178,290),
      '时点 '+n+'，环境 '+env[n-1]+'℃，体温 '+V+'℃。所列体温极差 '+round(Math.max(...body)-Math.min(...body))+'℃。'];
  }];
  const flatfish=()=>['对照图中比目鱼的不同表面，转动平面视角，追踪眼睛相对贴底一侧的位置。图只表现一种典型成鱼。',[C('视面',['朝上的一侧','贴底的一侧']),R('转角',-25,25,5,'°',5)],([i,a])=>[
    head('比目鱼 · 成鱼示意')+place(180,100,path('M-108 0Q-41 -86 72 -11L115 -25V25L72 11Q-41 86 -108 0Z',i?ivory:sand,earth,2)+
      repeat(16,j=>dot(-37+j*23%104,j*13%50-26,3,i?sand:clay))+(i?'':repeat(2,j=>dot(-63,11-21*j,8,paper,clay)+dot(-63,11-21*j,5,ink))),1,a)+track(1,a+25,50),
    '这侧可见 '+(i?0:2)+' 只眼。旋转 '+a+'° 只改变图面方向，不会改变两眼位于同一侧的特征。']];
  const shellLayer=q=>['丝质外壳和蛹需要分开记录。切换外形、剖面、发育记录三层，观察被包裹的对象与包裹物。',[C('查看',['外形','剖面','单独看蛹'],q),C('标签',['名称','依据'])],([k,h])=>[
    head('家蚕档案')+(k<2?oval(133,113,93,54,ivory,ochre,2)+repeat(9,i=>place(133,113,oval(0,0,82-i,42-i,'none',sand,1.2),1,-12+3*i)):'')+
      (k?oval(133,113,64,26,clay,earth,2)+repeat(6,j=>path('M'+(103+12*j)+' 89q9 25 0 48','none',earth,2))+dot(86,110,4,earth):'')+
      (k<2?tag(274,65,h?'幼虫吐丝形成':'茧',139,peach)+line(161,61,203,65,clay):'')+
      (k?tag(277,141,h?'发育阶段':'蛹',137,mint)+line(173,116,207,141,teal):''),
    '当前可对照 '+(k===1?2:1)+' 种结构。茧由丝形成；蛹是处于变态过程的个体。']];
  register([
    ["classify-shared-traits","依据生物共享特征建立分类","分类依据生物共有结构、功能和亲缘等证据。生活地点或俗名相近并不表明结构或亲缘一定相近。",'clues','共享特征',[['燕','有羽毛','能飞'],['鸡','有羽毛','地面活动多'],['蝙蝠','有毛发','能飞']]],
    ["life-evidence-several-processes","综合多项生命活动辨别生物","生物的生命活动包括获得物质和能量、对环境刺激作出反应、生长发育等。物体会移动或尺寸变大只能提供有限线索，应考虑这些变化的机制和更多证据。",'archive','生命活动','连续观察','生长变化','营养记录','物质摄取','外形即决定生命'],
    ["invertebrate-absence-vertebral-column","以脊柱证据区分脊椎和无脊椎动物","脊椎动物具有脊柱，无脊椎动物没有脊柱。有外壳或外骨骼的动物可能是无脊椎动物，身体柔软或个体小也不足以判定是否有脊柱。",'clues','脊柱与地点',[['鲫鱼','有脊柱','水中'],['虾','无脊柱','水中'],['家兔','有脊柱','陆地']]],
    ["amphibian-life-stage-versus-reptile","用发育与呼吸资料区分两栖和爬行动物","典型蛙类幼体多在水中用鳃，成体用肺兼以湿润皮肤辅助呼吸，繁殖常需水环境。常见蜥蜴等爬行动物用肺呼吸，具角质鳞片，许多可在陆地繁殖。常到水里活动不等于两栖动物。",'clues','两栖与爬行',[['蛙','幼体有鳃','裸露皮肤'],['蜥蜴','肺呼吸','有鳞片'],['蛇','肺呼吸','有鳞片']]],
    ["bacterial-nucleoid-and-cell-structure","以遗传物质的位置区分细菌与有核细胞","细菌是单细胞生物，有细胞膜等细胞结构，遗传物质集中于没有核膜包围的区域。看课堂图时不能把“无成形细胞核”写成“无遗传信息”。",'microCards',0],
    ["fungi-cell-types-and-hyphae","结合有核细胞、单细胞或菌丝辨认常见真菌","酵母常为单细胞。许多霉菌和大型食用菌由菌丝组成，肉眼可见的蘑菇主要是形成孢子的结构，菌丝体还可分布在所依附材料内。真菌有成形细胞核。",'microCards',1],
    ["virus-noncellular-structure-comparison","从给定结构图辨认病毒的无细胞特征","常见病毒示意图显示遗传物质由蛋白质外壳等结构包围，一些病毒还有外层包膜。病毒没有典型的细胞结构。判断要结合结构图或已有资料，个体微小不能单独区分病毒和微小细胞。",'microCards',2],
    ["virus-cell-dependency-from-existing-record","从示意证据理解病毒对活细胞的依赖","病毒缺少独立完成增殖所需的细胞系统，需依赖活细胞。课堂比较既有示意图时，单次检测到颗粒不等于观察到数量增加，更不等于确认独立增殖。",'archive','结构与依赖','结构图','无细胞结构','资料卡','依赖活细胞','是否自行分裂'],
    ["food-fermentation-microbes-product-evidence","从食品标签和课堂数据识别发酵中的作用证据","特定微生物参与了多种食品制作，例如酵母作用形成可使面团产生孔洞的二氧化碳，乳酸菌可生成乳酸。比较既有记录时用同一评价指标和可比条件，外观变化也要和具体解释相联系。",'archive','食品资料','标签','原料名称','成分报告','已检出成分','标签证明全过程'],
    ["fermentation-record-physical-versus-chemical-signs","区分食品发酵记录的气泡、酸度和产物证据","同一食品记录可包含气泡、体积、酸度和特定产物的数据。看到气泡只说明有气体出现；更具体的气体种类或酸的类别需合适资料或已有检测证据。",'archive','课堂记录','观察画面','气泡和颜色','成分报告','产物鉴别','气泡决定身份'],
    ["organism-dichotomous-key-trace","逐步走检索表辨定给定生物的类群","二歧检索表在一步提供相互排斥的两个特征分支。依次核查对照材料中的具体证据并记录路径。某一步的信息缺失要暂停核对，尤其要区分确实没有和图片未拍到。",'classify','简化检索','有脊柱','有分节附肢','脊椎动物','节肢动物','其他无脊椎'],
    ["taxonomic-rank-nested-and-species","用共同分类层级比较类群包含与亲近程度","常用课本层级由大到小为界、门、纲、目、科、属、种。种是其中最基本单位。若分类资料一致，共享更细等级的条目一般有更多分类上的联系，但同属也可以是不同的种。",'cat',1],
    ["scientific-binomial-genus-and-specific-epithet","以双名法读出属名和完整种名","动物和植物等的许多学名按双名法书写，由属名和种加词组成。属名首字母大写，种加词通常小写。比较时先核对完整学名与适用分类资料，避免只看最后一个词或俗名。",'nametag',0],
    ["metamorphosis-complete-incomplete-stage-evidence","用阶段特征区分昆虫完全变态和不完全变态","完全变态的典型昆虫经历卵、幼虫、蛹和成虫；不完全变态的典型昆虫经历卵、若虫和成虫，若虫在若干结构上逐渐接近成虫。阶段缺测不能直接判为不存在。",'pathBio','完全变态',['卵','幼虫','蛹','成虫'],['早期发育','幼虫生长','不完全变态无此阶段','成体'],2],
    ["frog-development-habitat-transition","用蝌蚪到成蛙记录解释呼吸和运动变化","许多蛙的蝌蚪主要在水中用鳃呼吸并游动。发育期间逐渐出现四肢，尾可退化，成蛙常用肺并依靠皮肤辅助呼吸。应按记录匹配具体阶段。",'frog',1],
    ["animal-sexual-reproduction-stage-success","区分产卵、受精、孵化和育幼的观测指标","很多动物的繁殖过程可以按交配与受精、胚胎发育、孵出或出生、后续照料区分。一个步骤的记录不能替代另一步。计算应说明各阶段的可观察对象和分母。",'folder','阶段证据',['窝内出现卵','雏鸟破壳','亲鸟喂食'],['产卵记录','孵化记录','育幼记录']],
    ["animal-habitat-project-functional-design","按动物需求设计并核验饲养装置示意","学校项目以老师确认的常见对象和来源为前提。装置设计先查该物种所需的食物、水、空气和空间，再选容易维护、便于观察且能减少干扰的设计。个体正常活动记录与装置外观分开评价。",'required','福利审核',['活动空间','符合需求','低干扰观察'],[1,2,1]],
    ["animal-development-project-timeline-record","用分阶段日志辨认饲养项目中的生长与发育","连续饲养观察可以分别记录大小、活动或蜕皮、结蛹等事件。测量规则应事先设定，日期或阶段须注明；未见到的事不能直接断为没有发生。",'table','阶段日志',['早期','稍后'],['体长记录','发育阶段'],[['较短','幼虫'],['较长','幼虫']],0,1,'长度增加不一定表示阶段转换。'],
    ["silkworm-observation-and-history-of-sericulture","为家蚕发育记录与养蚕史分别选取证据","生物观察需要有日期、同批次及能识别阶段的记录。研究养蚕史还要查有年代、地点和出处的材料，区分使用丝织品、贸易和当地生产。",'archive','家蚕材料','连续照片','发育阶段','历史资料','养蚕记载','起源唯一地点'],
    ["separate-a-marine-habitat-from-echinoderm-body-evidence","区分海洋生境和棘皮动物的体表证据","第76页把软体动物和棘皮动物分列，并并排给出蜗牛、海星图，正文同时说明棘皮动物的海洋生境和体表特征。",'archive','海星资料','海域照片','生境','体表记录','棘状结构','仅凭海域分类'],
    ["use-both-eye-position-and-resting-side-to-read-a-flatfish-picture","对照眼睛位置与贴底的一侧解释比目鱼图","第81页比目鱼图注明确区分成年后两眼集中于一侧以及无眼的一侧朝向海底。",'flatfish'],
    ["test-whether-scales-are-necessary-using-a-labelled-fish-example","借有无鳞片的反例区分鱼类的常见特征与分类依据","第84页先用图解分列体形、体表、呼吸器官和运动方式，接着以黄鳝属于鱼类的无鳞实例检查判断。",'clues','鱼的分类',[['鲫鱼','有鳞','鱼类'],['黄鳝','无鳞','鱼类'],['蛙','无鳞','两栖类']],1],
    ["compare-frog-front-and-hind-limb-forms-before-explaining-movement","用青蛙前后肢的位置和形状解释不同运动任务","第85页青蛙形态图给前肢和后肢分别标注，并要求比较两者的形态和可能承担的功能。",'table','青蛙四肢',['前肢','后肢'],['结构','功能线索'],[['较短','落地支撑'],['长且趾间有蹼','跳跃和划水']],1,0,'按相应部位读取。'],
    ["distinguish-neck-mobility-from-body-cover-water-retention","把蜥蜴的颈部活动和体表保水分别连到形态证据","第87页在草蜥图旁分别说明蜥蜴的颈使头能转动，以及干燥体表的角质鳞片对保护和减少水分蒸发的作用。",'folder','蜥蜴适应',['颈部','皮肤鳞片','四肢'],['头部转动','减少水分散失','移动']],
    ["compare-body-temperature-with-environment-in-the-same-observation-windows","用同一时段的体温和环境记录区分恒温与变温","第92页分别说明鸟的体温相对恒定，鱼、两栖和爬行动物的体温随环境温度改变。",'thermal','同刻比较',0],
    ["compare-ptarmigan-visibility-on-backgrounds-when-snow-arrival-changes","用降雪前后的背景资料核对雷鸟是否显眼","第66页讨论栏用雷鸟已换白色冬羽却晚降雪的情境，要求根据环境背景理解适应的条件。",'disguise','雪后对照',10,9],
    ["separate-a-life-scene-caption-from-a-period-activity-record","区分生命现象图注和一段时段的活动记录","第1页在同一版面用图注标出雪莲开花、渔鸥捕鱼和凤头鹰捕蛇，呈现的是不同场景，图上没有连续时段或活动计数。",'archive','动物活动','单帧图注','当时动作','连续视频','活动频次','终生习性'],
    ["check-a-protective-color-against-the-background-actually-recorded","用实际背景检查保护色在何种条件下显眼","第84页展示变色龙在不同背景中的影像，并讨论雷鸟换成白色后，若背景并未积雪，反而更容易被发现。",'disguise','两种背景',3,8],
    ["distinguish-visible-bract-features-from-the-coverage-of-a-rare-plant-distribution-record","用苞片形态解释珙桐别名，用分布材料说明地点","第110页图2-4-2与文字用形似翅膀的白色苞片解释鸽子树这一俗称；文字另外记载分布和数量变化。",'archive','珙桐图文','形态图','白色苞片','分布材料','记录地点','全部分布边界'],
    ["retain-uncertainty-when-a-plant-habitat-photo-lacks-classifying-structures","把生境线索与用于分类的结构线索分开","章首导语比较藻类和苔藓、蕨类、种子植物的形态与结构，用形态相似和结构差别作为阅读线索。",'clues','生境与结构',[['鲸','水中','哺乳'],['鲤鱼','水中','鳃呼吸'],['兔','陆地','哺乳']]],
    ["compare-the-same-anatomical-columns-before-classifying-frogs-and-lizards","用青蛙与蜥蜴表的同名结构栏作对照","表8-2成列比较生活环境、皮肤和覆盖物、呼吸及运动。题目仅用已给成体外形标签，不涉及繁育或干预。",'table','体表比较',['蛙','蜥蜴'],['体表','成体呼吸'],[['皮肤裸露','肺和皮肤'],['有鳞片','肺']],0,0,'统一比较时期。'],
    ["use-body-cover-and-breathing-traits-when-a-reptile-lives-in-water","遇到生活在水中的例子，仍用皮肤覆盖和呼吸证据判类","正文与龟、蛇、壁虎等图片列爬行动物的覆盖物和肺呼吸，并说明部分例子大多生活在水中。",'classify','水中动物','用鳃且有鳍','有乳养记录','鱼类线索','哺乳动物','查其他证据'],
    ["read-temperature-stability-as-a-pattern-across-conditions","由同一动物多时点的体温记录识别稳定模式","书页归纳鸟类体温相对稳定与鱼、两栖、爬行类体温随环境变化的概念区别。数据为纸面设例，不测量动物。",'thermal','体温曲线',1],
    ["test-mammal-classification-against-water-and-flight-counterexamples","用座头鲸、蝙蝠与陆地例子检验单一地点分类","图8-31并列雪豹、长颈鹿、蝙蝠、座头鲸，并在图注给出海洋例用肺及前肢的形态。",'clues','哺乳动物生境',[['座头鲸','水中','哺乳类'],['蝙蝠','能飞','哺乳类'],['猫','陆栖','哺乳类']]],
    ["test-fish-names-against-the-observed-vertebrate-classification-traits","检查名称带鱼字的例子是否有鱼类结构证据","章末概念图与能力提升并列多种名称含‘鱼’的动物，要求依据结构和生境证据再归类。",'clues','名称与结构',[['甲鱼','名称含鱼','肺呼吸'],['鲫鱼','名称含鱼','鳃呼吸'],['鲤','名称不含鱼','鳃呼吸']]],
    ["distinguish-similar-flight-functions-from-shared-animal-classification","比较鸟翼、昆虫的翅和蝙蝠前肢，避免以飞行归类","章末用燕鸻、蝗虫和蝙蝠问飞行功能及类群差别。学习活动只比对已给的结构图与分类记录。",'clues','飞行结构',[['鸟翼','支持飞行','前肢'],['昆虫翅','支持飞行','体壁延伸'],['蝙蝠翼','支持飞行','前肢']]],
    ["read-the-cap-gill-and-stalk-labels-on-a-known-shiitake-diagram","沿已标识香菇外形的顶部、柄部与下方褶状区读图","仅取图9-18已标识的香菇外形与其菌盖、菌褶、菌柄图签。问题不涉及获取、食用或处理。菌盖、菌褶和菌柄是同一子实体上的不同部位。判断真菌类别还可结合菌丝与细胞中成形的细胞核等资料。",'mushroom',0],
    ["distinguish-labeled-fungus-photo-evidence-from-a-name-guessed-by-shape","依据已有名称标签对读几种常见真菌的外形照片","仅使用图9-21的木耳、平菇、猴头菇、羊肚菌等已标名图和本页对真菌形态差异的概念文字。题目仅是图签对读。",'mushroom',1],
    ["choose-a-biodiversity-register-by-the-organisms-in-the-question","先确认名录记录的对象再核查对应资料","第86页明确并列国家重点保护野生动物名录与国家重点保护野生植物名录。练习使用课堂虚构的名录页眉和目录索引，不问法规内容或保护等级。",'branches','名录索引',['动物','植物'],[['野生乔木',2],['野生鸟类',1],['野生灌木',2]]],
    ["outline-and-grouping","把单个轮廓和许多个体的排列分栏","外形照片有时呈现许多个体。描述时先看单个轮廓，再说它们如何排列，避免用整片图案替代单个形状。",'table','图像观察',['图甲','图乙'],['单个形态','排列'],[['近圆形','成串'],['近圆形','分散']],0,1,'排列只描述同图多个对象。'],
    ["fungus-example-limits","从真菌实例辨认作用范围","教材列举真菌与自然和人类生活的多种联系。读实例时，先看所举对象和发生的事情，避免把个别例子的作用说成全部真菌的共同作用。",'branches','真菌实例',['分解作用','食物来源'],[['枯枝分解',1],['食用菌资料',2],['落叶腐解',1]]],
    ["cell-shape-not-size","从形态练习中辨清相似的形状和相等的大小","当堂练要求判断关于不同细胞形态和大小的说法。",'archive','图形尺度','轮廓图','形态相似','比例尺','实际尺寸','轮廓相似即等大'],
    ["flower-tone-not-kind","读花色资料时分开颜色变化与植物种类","花青素的阅读材料说明花色与细胞内部环境有关。",'table','花色记录',['同株早期','同株稍后'],['外观颜色','样本编号'],[['浅色','甲'],['较深','甲']],0,1,'同株前后颜色可变。'],
    ["annelid-common-group","用共同的分节结构解释环节动物的归类","教材把蚯蚓、水蛭和沙蚕等列为环节动物。",'annelid',1],
    ["frog-lizard-claim","对照两类动物资料检查能否把一方特点套给另一方","练习分别描述青蛙和蜥蜴，要求辨析它们的特征。",'archive','跨类群比较','资料甲','甲组现象','资料乙','乙组记录','一方代表全部'],
    ["bird-poster-record","给爱鸟宣传配上有地点和行为证据的图说","实践栏目要求了解当地常见鸟类，参与爱鸟宣传。",'required','活动图注',['地点','时间','可见行为'],[1,2,1]],
    ["rabbit-birth-and-nursing","区分家兔幼体出生方式和出生后的营养来源","教材在家兔内部结构图后介绍胎生与哺乳。",'folder','兔的发育',['出生方式','幼体营养','外表线索'],['胎生','哺乳','有毛发']],
    ["micro-qualifiers","在微生物概述中保留一般和主要这类限定词","章首用一般和主要概括微生物的共同特点及范围。",'branches','限定范围',['有限概括','绝对判断'],[['通常',1],['主要',1],['毫无例外',2]]],
    ["chapter-map-tasks","概念图中分清类群、结构特点和生活联系","章末概念图同时列出微生物主要类群、结构和与人类的关系。",'branches','概念图',['类群','结构','生活联系'],[['鸟类',1],['有羽毛',2],['栖息环境',3]]],
    ["classify-vs-identify","分清给一组生物分类和鉴别未知对象的任务","章首把生物分类与鉴别列为相互联系的两项学习任务。",'folder','研究任务',['一组标本','未知标本','统一名称'],['按标准分组','逐项鉴别','查学名']],
    ["zoo-zones-comparison","读动物园分区时辨认各区使用的不同标准","教材导语列举草食动物区和两栖爬行馆等分区。",'clues','动物园分区',[['企鹅','鸟类','水边'],['鸭','鸟类','水边'],['水獭','哺乳类','水边']]],
    ["classify-traits-habit","识别分类依据是形态结构还是生活习性","教材把有无种子、能否飞行和生活环境等材料分栏。",'branches','分类依据',['形态结构','生活习性'],[['体表覆盖',1],['活动时段',2],['足部结构',1]]],
    ["reverse-class-size","从较小的分类单位反推可包含的种类范围","练习同时涉及分类单位大小、包含的生物种类和成员差异。",'cat',2],
    ["missing-key-trait","在鉴别线索缺失的分叉处保留待定","本页说明检索表依据生物间的不同特征编制。",'classify','植物检索','有种子','有真根','种子植物','蕨类线索','无真根类群'],
    ["cabbage-radish-taxonomy","从萝卜、白菜和番茄的分类栏找最具体的共同层级","三张分类卡标出萝卜和白菜同属十字花科，番茄属于茄科。",'lineages','蔬菜名录',['萝卜','白菜','番茄'],[['被子植物','十字花科'],['被子植物','十字花科'],['被子植物','茄科']],['类群','科'],1],
    ["flowering-before-leaves","用花叶出现的先后判断检索表中的时间特征","蔷薇科检索表把花叶同出与花先叶开放列为不同情况。",'folder','物候线索',['开花时无叶','先叶后花','同时出现'],['先花后叶线索','叶较早','同步记录']],
    ["key-vs-rank-chart","分清分类等级图与鉴别检索表的用途","章末小结同时列出分类单位与用于鉴别的检索表。",'archive','图册用途','分类等级图','所属层级','鉴别检索表','特征分叉','全部演化历史'],
    ["silk-origin-product","追溯丝绸制品里的生物原料","开篇由丝绸服装和蚕丝被引出家蚕与纺织业的联系。",'pathBio','丝织品来源',['蚕','丝茧','蚕丝','丝织品'],['幼虫','吐丝形成','生物原料','加工制品'],2],
    ["silkworm-life-phases","按自然生活史区分家蚕的幼虫、蛹和成虫","资料图列出卵、幼虫、蛹、成虫四个阶段。",'frog',0],
    ["highland-mammal-class","顺着高原动物分类图确认共享的纲","单元评价将藏羚、藏野驴和胡兀鹫放在同一分类图上。",'lineages','高原动物',['藏羚','藏野驴','藏雪鸡'],[['脊椎动物','哺乳纲'],['脊椎动物','哺乳纲'],['脊椎动物','鸟纲']],['大类','纲'],1],
    ["animal-data-limits","限定动物观察资料可以支持的结论","教材讨论从水蚤观察到人体健康时，需要区分观察对象和要推断的对象。",'archive','观察边界','地点栏','特定样地','照片','一次行为','所有动物习性'],
    ["pep7u-matched-outline-columns","让外形比较落在两种生物的相应部位上","图中树枝旁的蝉和植株形态相异，正文追问区分依据。",'table','同项比较',['柳树','蝉'],['外形','位置'],[['叶细长','路旁'],['有翅','树上']],0,0,'外形和位置分栏。'],
    ["pep7u-flower-observation-purpose","从观察目的筛出可直接比较的花叶特征","以叶子花为例的图文引导读者细看颜色和形状。",'table','叶子花',['甲株','乙株'],['叶形','苞片颜色'],[['卵形','红'],['较长','浅色']],0,0,'示例颜色记录不能替代叶形。'],
    ["pep7u-mobile-counterexample","反驳用能否移动划定生物界限的说法","机器人与外形像石块的植物形成一组对照材料。",'clues','移动与生命',[['幼苗','不主动移位','生物'],['鸟','可移动','生物'],['玩具车','可移动','非生物']]],
    ["pep7u-breath-response-index","按呼吸和外界反应给动物图注归类","本页用鲸换气和斑马奔逃分别说明不同生命活动。",'branches','生命活动',['呼吸','外界反应'],[['气体交换',1],['见光转向',2],['对声音转头',2]]],
    ["pep7u-specimen-site-label","分开读取标牌上的物种名称和地理信息","红腹锦鸡的故事从标本及标牌上的信息引出。",'nametag',1],
    ["pep7u-aquatic-arthropod-case","用水生例子检查关于节肢动物的概括","练习页需要判断关于动物栖息环境的概括是否准确。",'clues','节肢动物',[['虾','水生','附肢分节'],['蝗虫','陆生','附肢分节'],['蟹','水生','附肢分节']]],
    ["pep7u-softshell-name-test","从鳖的俗称回到类群判断的依据","本页把鳖的俗称、体表特点和生活资料并排介绍。",'clues','俗名与分类',[['甲鱼（鳖）','名称含鱼','爬行类'],['草鱼','名称含鱼','鱼类'],['龟','名称不含鱼','爬行类']]],
    ["pep7u-bird-majority-scope","区别鸟类的共同特征与多数鸟的运动方式","海鸥旁的文字同时提及不能飞行的鸟。",'clues','羽毛与飞行',[['燕子','有羽毛','善飞'],['企鹅','有羽毛','不能飞'],['蝙蝠','无羽毛','善飞']]],
    ["pep7u-fungal-gallery-examples","对照真菌照片和图名辨认不同外形","图文将香菇、平菇、木耳和银耳的照片并列。",'mushroom',1],
    ["pep7u-fungal-impact-scope","用正反两类资料说明真菌与其他生物的关系","本页记录真菌给人类生活带来的不同影响。",'archive','真菌作用','分解记录','参与分解','危害记录','特定损害','所有种类都相同'],
    ["pep7u-species-synonym-index","理解统一名称与分类对查找资料的作用","李时珍编书的故事从名称混乱和分类无序说起。",'nametag',2],
    ["pep7u-rank-folder-tree","从层级表读出生物分类单位的上下关系","本页将生物从界到种按分类等级依次列出。",'pathBio','鸟类层级',['纲','目','科','属','种'],['鸟纲','甲目','乙科','丙属','丁种'],3],
    ["pep7u-wolf-shared-rank","用狼的分类位置判断共同类群的范围","图示沿多层分类单位展示狼同其他动物的关系。",'cat',1],
    ["pep7u-classification-rule-output","理清单元概念图中的分类依据和分类结果","单元小结一处写如何分类，另一处列出分成的类群。",'folder','分类步骤',['观察','选择依据','形成分组'],['描述特征','比较标准','分类结果']],
    ["pep7u-spine-fork-members","用脊柱这一层标准核对动物分类树","复习页将两大类动物分别展开为多个类群。",'classify','脊柱检索','有脊柱','分节附肢','脊椎动物','节肢动物','其他无脊椎'],
    ["pep8l-ptarmigan-background","把保护色的判断放回具体环境","教材用雷鸟在雪地里的外形说明体色与周围背景的联系。",'disguise','雪地雷鸟',9,10],
    ["north-r354-chipmunk-in-a-still-picture","给单元图中的动物写可从画面核实的动作","单元扉页呈现两只小动物与周围植物，可以先描述画面再提出问题。一幅画面可以呈现位置和姿态，单凭这一瞬间往往不能确定动物的打算。",'archive','可见行为','瞬时照片','所在位置','连续照片','动作变化','行为全部动机'],
    ["north-r354-natural-history-and-naming","区分日常认识生物的记载与系统分类的成果","生物学发展史从早期人们认识动植物谈到科学家建立分类体系。整理某些生物分在哪一类时，应优先核对分类表中的名称和归属。",'archive','名称演变','生活记载','俗名用途','系统分类表','所属类群','全部演化时间'],
    ["north-r354-taxon-column-contained","从分类表辨认较小类群所归属的较大类群","表中同一种生物在各层分类单位内都有相应名称。读分类表要从较大的类逐层找到较小的类，同科的两种植物也可能分属不同的属。",'pathBio','层级包含',['哺乳纲','食肉目','猫科'],['较大范围','属于哺乳纲','属于食肉目'],1],
    ["suke-r356-two-ways-to-group","辨别同一组材料采用的不同分类依据","章末复习的概念图与分类练习从不同角度归纳本章内容，读表时需要先认准所按的标准。同一条资料可以在不同分类标准下各有位置。判断两个标签是否冲突，要先问它们各回答什么问题。",'clues','分类依据',[['燕子','有羽毛','善飞'],['鸡','有羽毛','地面活动多'],['蝙蝠','无羽毛','善飞']]],
    ["suke-r356-poem-and-bird-record","从诗句的动作线索区分筑巢与育雏","章首借诗中的鸟类活动引出生物产生后代的主题。衔泥可成为理解筑巢的线索，不能仅凭衔泥断言雏鸟已经出壳。",'folder','行为线索',['衔泥加巢','护卵','喂雏'],['筑巢','孵卵阶段','育雏']],
    ["suke-r356-two-nestlings","在相同发育时期比较雏鸡和雏鸽","教材把雏鸡、雏鸽和亲鸟育雏的图片放在相邻位置。刚出壳的幼鸟发育程度可以不同。比较时要确认都是刚出壳的个体，并按相同特征描述。",'required','雏鸟比较',['同龄阶段','同一部位','相同尺度'],[1,2,1]],
    ["suke-r356-cocoon-and-pupa","把蛹与包在外面的茧分开理解","家蚕生活史图按顺序列出各阶段，并提到幼虫结茧后在茧内的变化。茧是包在外面的丝质结构，蛹是家蚕发育中的一个阶段，两个名称含义不同。",'shellLayer',1],
    ["suke-r356-sericulture-sources","给养蚕历史与家蚕发育问题选不同证据","跨学科任务同时涉及我国养蚕的历史和家蚕的生活史。古代丝织品资料可以帮助了解历史，家蚕的发育记录则适合回答生物一生经历哪些阶段。",'archive','养蚕资料','历史文献','古代记载','阶段图','发育先后','一图确定年代'],
    ["suke-r356-silk-and-sources","给蚕丝来源与丝织文化分别配材料","活动末页把蚕茧、丝织品与社会文化联系起来，要求交流资料。蚕茧与丝的对应关系说明材料来源，丝织品在特定年代的用途还需要相应的实物或文献。",'shellLayer',0],
    ["suke-r356-third-category-not-missing","在生殖资料中保留卵胎生的独立栏目","拓展材料在卵生和胎生之外介绍卵胎生。教材另列卵胎生。整理本页全部类别时，只列卵生和胎生会漏掉这一项。",'folder','繁殖类型',['卵生','胎生','卵胎生'],['产卵体外发育','母体内发育出生','体内卵黄供养']],
    ["suke-r356-moth-on-bark","比较蛾体颜色与当时树皮的明暗关系","本页用浅色树干背景下的桦尺蛾图说明可见程度与环境的联系。体色和背景较接近时通常较不显眼，换了背景就要重新比较。",'disguise','树皮与蛾',2,4],
    ["suke-r356-traits-and-uses-of-fowl","按图注区分鸡的外形资料与用途分组","复习图列出原鸡和若干品种的鸡，在图注中标明不同用途。羽色和尾羽长短表示形态，用于观赏或产蛋表示用途。两种分类依据可以分别记录。",'branches','鸡的分类依据',['外形','用途'],[['羽毛颜色',1],['观赏用',2],['鸡冠形态',1]]],
    ["bnu-seven-lower-folio-126","识别足部图形资料的解释限度","练习把足部外形与身体支撑结构相联系。",'archive','足部资料','轮廓图','趾部形态','行为资料','实际运动','单凭外形定速度'],
    ["pond-visible-evidence","用可见特征支持池塘生物记录","观察记录要指明对象和可见特征。水面上的倒影和波纹都不能单独证明那里还有另一种生物。",'required','池塘记录',['位置','可见特征','时间标记'],[1,1,2]],
    ["repeatable-class-key","按同一可见特征设计分类检索项","同一步分类应针对同一特征提出互补选项。观察不全时要保留待查项，不能把没看见当成没有。",'classify','叶片检索','叶缘有明显齿','叶片细长','有齿组','无齿细长组','无齿其他组']
  ],{clues,archive,microCards,classify,cat,nametag,pathBio,frog,folder,required,table,flatfish,thermal,disguise,mushroom,branches,annelid,lineages,shellLayer});


  // The position of a tip on the page is never a measure of kinship.
  // The two nested nodes stay fixed when either fork is turned.
  const phylo=(a,b,c,focus=0,turn=0)=>['旋转各处分叉，再选两条末端支系。沿高亮线回溯到第一个共同节点。叶片均为末端类群，横向长度没有年代标尺。',[C('比较',[a+' 与 '+b,a+' 与 '+c,b+' 与 '+c],focus),C('外层分叉',['原状','翻转'],turn),C('内层分叉',['原状','翻转'])],([p,t,k])=>{
    const names=[a,b,c],pairs=[[0,1],[0,2],[1,2]],seen=pairs[p],close=p===0,Y=i=>i===2?(t?49:163):(t?103:49)+48*(i^k),
      y=(Y(0)+Y(1))/2,w=(y+Y(2))/2;
    return [head('演化分支 · 由左向右')+line(18,w,59,w,slate,3)+path('M59 '+Y(2)+'V'+y+'H157','none',close?slate:teal,3)+line(157,Y(0),157,Y(1),teal,3)+
      repeat(3,i=>line(i===2?59:157,Y(i),231,Y(i),seen.includes(i)?teal:fog,4)+tag(287,Y(i),names[i],109,seen.includes(i)?mint:paper))+
      pin(59,w,close?slate:rose)+pin(157,y,close?rose:slate)+words(54,w+25,'甲',40)+words(127,y+23,'乙',40)+words(181,190,'红点为所选支系的最近共同节点',319,slate,13),
      names[seen[0]]+' 与 '+names[seen[1]]+' 最近的共同节点为'+(close?'乙，较晚分开。':'甲，较早分开。')+'旋转分支不改变亲缘关系。'];
  }];
  const strata=q=>['图示连续、未倒转且未受扰动的地层。自下而上逐层核对。隐藏某段出露后，比较能看到什么、能否由空缺判定灭绝。',[C('当前层',['底层','中层','上层'],q),C('观察条件',['连续露出','中段缺失','中层未见标本'])],([k,h])=>{
    const fossil=(i,x,y)=>place(x,y,i===0?oval(0,0,18,13,sand,earth,1)+repeat(5,l=>line(-10+5*l,-9,-10+5*l,10,earth,1)):
      i===1?leafShape(-9,11,48,.75,ivory):repeat(3,l=>line(0,6,11*sin(30*l-30),-10,earth,4))+dot(0,8,5,earth));
    return [head('沉积剖面 · 上新下老')+repeat(3,i=>{
      const y=142-i*46;
      return tap(0,i,rect(26,y,221,42,h===1&&i===1?fog:[clay,sand,'#ddbb85'][i],4,i===k?ocean:paper,i===k?3:1)+
        (i===1&&h?words(132,y+26,h===1?'缺少露头':'已查未见',170):repeat(3,l=>fossil(i,71+60*l,y+21)))+tag(296,y+21,['底层','中层','上层'][i],88,i===k?mint:paper));
    }),['底层最早。','中层介于两者之间。','上层最晚。'][k]+(h===1?'中段缺少可观察材料。':h===2?'未见标本不等于当时不存在。':'相对层序不提供确切年龄。')];
  }];
  const tracesPlate=(name,q)=>['将'+name+'档案中的压印与推测轮廓分层。颜色和缺失区属于展示选择。示意仅用于练习辨认资料类别，不是实物复刻。',[C('档案',['足迹','叶印','羽痕'],q),C('图层',['已保存','加推测轮廓','推测着色'])],([k,h])=>{
    const mark=(i,j)=>place(i,j,path('M0 9L-11 -9M0 9V-16M0 9L11 -9','none',earth,5)+dot(0,9,6,earth),.82,24);
    return [head(name)+rect(17,44,326,121,sand,9)+path('M19 78L74 69L125 82L196 63L274 79L343 56M20 154L120 142L261 155L342 126','none',clay,.7)+
      (h>0?oval(193,107,126,46,h===2?sky:'none',blue,2):'')+
      (k===0?repeat(6,i=>mark(57+47*i,109-30*(i%2))):k===1?leafShape(154,139,36,1.8,ivory):
        repeat(4,i=>place(120+28*i,146,line(0,0,8,-84,earth,2)+repeat(8,j=>path('M-6 '+(-j*9)+'l9 -9 10 8','none',earth,1.5)),1,17)))+
      words(180,188,['只查保存区','蓝线是模拟补绘','蓝色区域为推定色'][h],290),
      '此图包含 '+[6,1,4][k]+' 处标记。'+['可查足迹间隔，不能直接确定颜色。','叶片形态是实物线索。','羽毛压痕能支持有羽毛的判断。'][k]+(h?'新增部分不能作为独立证据。':'')];
  }];
  const deepTime=(u,s,n,q=0)=>['现在在右端。设每'+u+'表示 '+s+' 亿年。拖动时间标记，改变整幅模型的比例尺，再查看相隔多长。',[R('距今',0,50,n,'亿年'),C('比例',[s+' 亿年/'+u,(s*2)+' 亿年/'+u],q),C('参考',['现在','距今 10 亿年'])],([d,k,b])=>{
    const x=v=>324-5.8*v,h=s*(k+1);
    return [head('地质年代缩尺 · 右端为现在')+line(34,101,324,101,slate,3)+repeat(11,i=>line(x(i*5),95,x(i*5),109,ink)+words(x(i*5),133,i*5,25,ink,13))+
      line(x(d),87,x(10*b),87,teal,5)+pin(x(10*b),87,blue)+pin(x(d),87)+tag(180,56,'相距 '+abs(d-10*b)+' 亿年',228,mint)+track(0,d,50),
      '当前位置距右端 '+round(d/h,2)+' '+u+'，到参考点 '+round(abs(d-10*b)/h,2)+' '+u+'。全图代表 50 亿年。'];
  }];
  const bounds=(name,p,q)=>['旧记录为一个范围，选择新记录的中心和误差。看是否缩窄、部分重合或分离。数据为年代练习示例，不指真实遗址。',[R('新记录中心',10,90,p,'万年前'),R('误差半宽',0,10,q,'万年')],([m,d])=>{
    const x=v=>330-3*v,a=m-d,b=m+d;
    return [head(name+' · 距今万年')+frame(30,57,300,85,10,2)+line(x(30),74,x(70),74,blue,10)+line(x(a),119,x(b),119,teal,10)+pin(x(a),119)+pin(x(b),119)+words(180,157,'蓝色 30 至 70 · 绿色新资料',290)+track(0,m-10,80),
      '新记录 '+a+' 至 '+b+' 万年前。'+(b<30||a>70?'两范围分离，需查资料冲突。':a>=30&&b<=70?'新范围落在旧范围内且较窄。':'两者部分重合。')];
  }];
  const limb=q=>['框选前肢的对应部位，切换位置关系与主要功能。同色表示本例中比较的对应骨段。各段不按真实大小。',[C('对照',['近端单骨','中部两骨','末端指骨'],q),C('显示',['结构','功能'])],([k,h])=>{
    const arm=(x,y,z)=>place(x,y,line(0,0,0,31,k===0?rose:clay,12)+repeat(2,i=>line(i?5:-5,34,i?12:-12,60,k===1?rose:blue,6))+
      repeat(5,i=>line(-8+i*4,65,(i-2)*(z?12:8),z?90:103-7*abs(i-2),k===2?rose:teal,5))+dot(0,33,5,ivory));
    return [split('前肢甲','前肢乙')+arm(92,44,0)+arm(267,44,1)+repeat(2,i=>words(92+175*i,174,h?i?'适于抓握':'适于游泳':['近端一骨','中部两骨','末端指骨'][k],145)),
      '选中的第 '+(k+1)+' 段在两图位置对应。结构线索可支持进一步考查同源性，不能只按功能认定。'];
  }];
  const records=(name,title,one,two,three,q=0)=>['对齐'+name+'的三个字段。选择需要引用的来源，切换完整记录和缺栏样本。标题下只保留必要的原始信息。',[C('字段',title,q),C('版本',['完整','缺一栏'])],([k,h])=>[
    head(name)+repeat(3,j=>tap(0,j,tag(82,65+48*j,title[j],140,k===j?ocean:fog,k===j?paper:ink)+tag(248,65+48*j,h&&j===k?'待补':[one,two,three][j],174,k===j?mint:paper))),
    '可核查 '+(3-h)+' 栏。'+title[k]+(h?'尚无记录，不能拿另一栏替代。':'对应“'+[one,two,three][k]+'”。')]];
  const assertion=(name,claim,one,other)=>['判断“'+claim+'”能否由图中记录支持。加入第二份资料，改变断言范围，检查反例对“全部”和“至少一个”的不同意义。',[C('材料',['仅甲','甲乙合看','仅乙']),C('范围',['全部','至少一个'])],([k,h])=>{
    const ok=k!==2,contra=k!==0;
    return [head(name+' · '+(h?'至少一个':'全部'))+repeat(2,i=>tap(0,i?(contra?0:1):(ok?2:1),tag(180,75+53*i,label(i)+' · '+(i?other:one),304,(i?contra:ok)?i?peach:mint:fog)))+
      words(180,176,'已查看 '+(k===1?2:1)+' 项',273),
      h?(ok?'存在一条支持记录，但不能据此推广到全部。':'缺乏符合条件的记录。'):(contra?'乙提供反例，全称断言不成立。':'单条正例不能支持“全部”。')];
  }];
  register([
    ["origin-of-life-organics-versus-life-evidence","区分有机物形成的证据与生命出现的证据","生命起源研究考察早期地球条件如何可能产生有机物，以及何时出现能维持、复制并演化的系统。生成某些有机成分仅支持其中的一个可能环节，不能单凭这一结果证明生命已经出现。",'archive','早期地球模型','假设清单','模拟前提','已有报告','有机物线索','生命已出现'],
    ["early-earth-origin-hypotheses-evidence","按观测和模型条件评价生命起源假设","古老地质记录、化学证据和模拟模型可从不同角度提供线索。过去的环境很难直接观察，某一结果与某假设相容也不代表排除了所有其他解释。验证需使用独立证据。",'archive','起源证据','模型资料','可能条件','古老化石','生命活动线索','确定唯一途径'],
    ["fossil-superposition-relative-timeline","在未扰动岩层中按上下关系排列化石相对先后","未倒转且未明显扰动的连续沉积层中，较下的层通常先形成。原位化石可随层位提供相对年代。遇到断层、重沉积或跨地点对照时，需要其他地质信息支持。",'strata',0],
    ["fossil-record-gaps-preservation-sampling","辨认化石缺口是灭绝线索还是保存和采样问题","化石记录受到保存机会、岩层出露和调查范围影响。某地某层未见化石可由没有找到、没有保存或当时未出现等原因造成。应比较多地点连续资料。",'strata',1],
    ["evolution-tree-shared-node-versus-tip","根据共同分支节点读出亲缘关系","进化树的分叉表示不同谱系的共同祖先关系。通常比较最近的共同分叉节点，不能只凭末端横向接近。绕同一分叉翻转支条可保持亲缘关系。",'phylo','乙支','丙支','甲支'],
    ["evolutionary-trend-branching-not-universal","用多分支历史解释进化趋势的适用范围","课堂概括的长期趋势来自许多类群记录，并非每一支都同时遵循同一方向。多个谱系可以同时生活，一些保持简单结构或重新适应水生环境。",'phylo','谱系一','谱系二','另一支',2],
    ["homologous-structure-versus-analogous-function","以结构位置和功能资料比较同源与相似功能线索","同源线索关注相应结构的组成与位置等，功能可以不同。不同来源的结构也可能因为相似活动而表现近似功能。应把多个可靠证据放到同一亲缘推断中。",'limb',1],
    ["human-apes-shared-ancestor-branching-evidence","用分支图解释人类与现代类人猿的共同祖先","人类与今天的其他类人猿属于不同的现存谱系，可追溯到在较早时期的共同祖先。化石、比较解剖和遗传资料可在不同方面帮助检验这一历史关系。",'phylo','人','黑猩猩','外群',0],
    ["human-evolution-mosaic-trait-evidence","按化石部位和年代辨认人类演化的多条线索","有些化石骨骼和足迹可帮助分析直立行走，头骨提供脑部空间等线索，工具遗存可帮助理解生活行为。各线索出现和变化的时间不一定相同，要核对层位与上下文。",'tracesPlate','古代足迹',0],
    ["human-evolution-evidence-updates","用新发现修正人类演化示意图的范围","人类演化的示意图汇集不同地点、不同年代和不同特征的资料。新发现有时改变分支位置或时间范围。修订应写清变化依据及仍有哪些未知点。",'bounds','旧资料与新资料',50,6],
    ["speciation-branching-and-isolation-evidence","用分支及多源证据理解物种分化","原有群体若长期交流受限，可在不同条件下累积差异，历史上部分分支后来形成不同物种。是否已分化通常需要综合结构、遗传及繁殖等资料，地理阻隔不能独立判定。",'archive','种群分隔','地形资料','山脉阻隔','交流记录','往来减少','已经形成新物种'],
    ["test-universal-animal-claims-against-counterexamples-and-life-stages","用反例和生活阶段检验关于所有动物的概括","先确定命题包含的种类和生活阶段，再检查有无相反的可靠记录。多个相符的例子不足以证明对所有动物都成立，一个满足范围条件的反例就能否定全称判断。",'assertion','动物运动','所有动物成体都自由移动','鲫鱼游动','成年藤壶固着生活'],
    ["separate-fossil-impressions-from-inferred-features-in-a-reconstruction","区分化石图中的保存痕迹与复原图中推定的特征","化石材料保存的部分可以直接描述。复原图综合了标本、比较材料和绘图假设。要判断复原的是颜色、姿态还是形状，应分项查找对应证据。",'tracesPlate','标本与复原',2],
    ["separate-habitability-clues-from-direct-evidence-of-life-in-a-planet-report","区分可能适居的环境线索与生命存在证据","第56页以火星环境线索和空间探测为例，分别谈可能支持生命的环境条件及是否存在生命的问题。",'archive','环境与生命','观测报告','环境线索','生命记录','生命存在证据','适居等于有生命'],
    ["read-a-fossil-groups-age-range-without-assigning-it-to-one-named-specimen","把化石记录的类群年代范围与具体实例分开","第57页给出三叶虫类群生活的年代范围，并分别用约1.31亿年前和约1.25亿年前介绍郑氏始孔子鸟与辽宁古果实例。",'bounds','年代与范围',46,2],
    ["match-footprints-and-leaf-impressions-to-the-traces-they-can-prove","按足迹与叶印分开判断痕迹化石能说明什么","第62页练习以恐龙足迹和叶的印迹为例，提示生活遗迹可形成化石，并比较化石证据与其他证据。",'tracesPlate','足印与叶印',0],
    ["keep-fossil-recovery-dates-and-organism-age-in-separate-timeline-fields","区分周口店化石的发现年份和生物生活年代","第76页列出北京猿人头盖骨化石在1929年和1936年的发掘记录，并另标有化石模型和复原像。",'records','周口店发现',['地点','发现年份','生活年代'],'北京周口店','1929 年','另查年代资料',1],
    ["choose-a-direct-sighting-record-or-document-for-the-nature-question","按自然问题选择直接观察或文献记录","第15页列举自然科学的观察、调查、查阅文献与交流等活动，图1-5分别示范观察和水生生物调查。活动只读给定资料。",'branches','资料类型',['直接观察','文献记录'],[['野外笔记',1],['书中记载',2],['同期照片',1]]],
    ["separate-externally-visible-traits-from-labelled-internal-organs-in-a-rabbit-chart","按家兔观察表区分外形与图里标注的内部器官","表8-4把外形与内部结构分栏，内部栏再区分胸腔和腹腔。相邻第46页已刊示意图仅作为课堂配对语境。",'archive','家兔资料','外形图','体表位置','内部结构图','器官名称','仅靠外观判内部'],
    ["scientist-source-and-contribution","沿屠呦呦的研究史区分文献线索和研究贡献","人物材料串起查阅古籍、团队研究和后来获奖等不同事件。阅读时把文献提供的线索与研究者取得的成果列在不同栏里。",'archive','研究史','古籍摘录','历史线索','研究报告','现代研究成果','古籍完成验证'],
    ["discovery-timeline","按时间轴分清科学发现与后续应用","科学史材料将最初观察、后来研究和实际应用排在不同年份。复述时既要核对先后，也要区分不同研究者的贡献。在微生物研究史中，首次记录一种现象、提出解释和验证应用效果需要分别查证。",'pathBio','成果进程',['观察','解释','应用'],['记录新现象','形成解释','进入实际用途'],1],
    ["optional-structure-statement","给结构图上的有些和共有划清范围","结构练习区分一般结构与有的细菌还具有的结构。",'assertion','结构限定','所有个体都具有结构乙','部分有结构乙','另有个体不具备'],
    ["food-history-periods","区分传统食品史中的年代记录与确切起源","资料讲到西汉时部分面食制作方法已有应用。第129页技术资料介绍我国传统面食制作方式的历史变化。某时期已有应用的记载只能证明至迟当时已经使用，还需更早资料才能追溯起源。",'archive','食品史','古代记载','当时已有','现代考证','可能年代','确切起源日'],
    ["food-citation-path","对比书籍资料和口述资料的来源说明","资料页提到网络、书籍和咨询等途径。",'records','材料来源',['书籍','口述','转引'],'作者与书名','叙述者与时间','原始出处',0],
    ["health-history-source","在科学史中区分研究记录和公共卫生评价的日期","科学家的研究成果和后来的人群健康评价属于不同事件。做年表时每个日期都应对应明确的事件和来源。",'archive','研究年表','原始资料','研究时间','纪念文章','发表时间','两者必定同年'],
    ["field-source-check","用实地考察和文献互证本草记录","整理本草资料时，旧书引文、实地所见和访谈各有来源。不同记载可按对象逐一复核。",'filter','重复转引',['原文甲','原文乙','原文丙'],'三书均指向甲',[0],'独立采集',[1,2],0],
    ["silent-spring-evidence","核对环境著作的警示和当地调查的证据","读卡森的环境著作介绍时，区分书中提出的生态问题和评价本地现状所需的观测资料。",'archive','环境著作','封面','书名','当地调查','本地记录','封面证明当地变化'],
    ["pep7u-hooke-book-date","区分显微观察与成果发表的时间","胡克的故事分别写到观察对象和著作问世。第12页以胡克的观察与出版记录引入细胞研究。时间轴应区分证据形成与报告公开。",'archive','显微观察','实验笔记','观察日期','出版信息','出版年份','必定同一天',1],
    ["pep7u-example-versus-group","判断单一代表能说明的类群范围","本节选择草履虫作为介绍单细胞生物的实例。",'assertion','类群概括','该类都具有特征 A','代表甲有 A','同类乙没有 A'],
    ["pep7u-dinosaur-reconstruction-limit","区别恐龙复原图与灭绝原因的证据","练习页并列马门溪龙复原图和对灭绝原因的讨论。",'archive','恐龙资料','复原图','绘出的体形','地层记录','保存层位','由体形定灭绝原因'],
    ["pep7u-image-history-timeline","顺着发现史辨别提出问题和取得图像的先后","科学史叙述跨越两个世纪，图旁还有放大照片。",'pathBio','发现史',['提出疑问','进一步研究','取得图像'],['较早线索','中间过程','较晚图像记录'],2],
    ["pep7u-impact-target-scope","把资料中的不同影响对应到具体对象","页面分列人、动物和植物等对象，要求归纳生活中的影响。",'records','影响资料',['人','饲养动物','栽培植物'],'人的相关记录','动物相关记录','植物相关记录'],
    ["pep8l-chengjiang-two-dates","把化石发现时间和生物生活年代分开","澄江化石的故事同时提及现代考察和古生物生活的时期。",'records','化石档案',['形成时期','发现年份','对象说明'],'寒武纪','1984 年','标本资料',1],
    ["pep8l-primitive-earth-illustration","读原始地球想象图时区分推测和实景","页图以想象画呈现远古环境，正文强调推测应当有依据。",'archive','原始地球图','模型图','推想的场景','岩石资料','现存证据','远古实景照片'],
    ["pep8l-origin-claim-strength","区分提出生命起源假说和证实假说","练习列出有关生命起源的不同观点并要求说明依据。",'archive','起源假说','假设','待检验解释','观测资料','已有证据','已唯一证实'],
    ["pep8l-ancestor-tree-tips","用分支关系解释人类与现代类人猿的联系","本节讨论共同祖先，并用现代类人猿照片提出疑问。",'phylo','黑猩猩','人','外群',0,1],
    ["pep8l-sparse-branch-record","识别演化图中没有依据的停止变化判断","复习页要求辨析共同祖先分支以后各类群的变化。",'phylo','人','现代猿类','外群',0],
    ["pep8l-prosthetic-model-scope","从科技展板区分应用实例和普遍承诺","页面通过仿生假肢等例子引发对科技影响的讨论。",'assertion','应用范围','所有情况均有效','给定案例有效','另一环境未达到目标'],
    ["suke-r354-before-life-or-after-life","给生命最初出现和后来变化的问题分栏","章首把生命如何出现与生物后来怎样变化作为不同问题提出。追问第一批生命是怎样出现的，和追问已有生物后来发生了什么变化，指向两个不同阶段。",'branches','时间尺度',['生命起源','后来演化'],[['最早生命',1],['类群分化',2],['性状逐代变迁',2]]],
    ["suke-r354-past-earth-picture-not-camera","认出远古地球图景中依据资料作出的推想","课文用图描绘原始地球，示意景象帮助理解科学家提出的假说。远古场景复原图表现的是根据证据作出的推测，画作完成的日期不代表场景发生的日期。",'archive','远古环境','复原图','可能景象','地质记录','现存材料','图中全部为实测'],
    ["suke-r354-atmosphere-then-and-now","按相同项目对照原始与现代大气的描述","本页要求比较原始大气和现代大气，关注两段资料中对应成分的差异。比较不同时期时，应当逐项核对两侧写的是不是同一种成分或同一个指标。",'table','大气比较',['早期模型','现代大气'],['游离氧','证据类型'],[['极少','推断'],['有一定比例','实测']],0,0,'按同一列对照。'],
    ["suke-r354-span-after-life-began","区分生命出现后的时长和一种化石的年代","引入进化问题时，课文用漫长时间概括最初生命出现后生物界的发展。描述一段历程的持续时间与一件标本所处的年代需要分别注明。",'archive','时间范围','时间线','总体历程','测年报告','该标本年代','单件等于全程'],
    ["suke-r354-different-evidence-different-claims","为古生物问题配上合适的化石证据","本页列举多类化石及研究生物演化的不同证据，图例展示保存下来的不同部分。不同化石能保留的信息各有侧重，应根据问题需要的形状、位置或距离来选择证据。",'tracesPlate','化石档案',1],
    ["suke-r354-one-specimen-several-comparisons","说明同一化石为何可以和两类生物分别比较","孔子鸟与种子蕨相关问题要求分部位寻找可与不同类群对照的特征。逐项写出可比较的部位和对应的特征，比笼统地说整个标本像哪一类更便于核验。",'table','同一化石',['部位一','部位二'],['类似对象','比较项目'],[['甲类','外形'],['乙类','骨架']],1,0,'每条相似性保留对应结构。'],
    ["suke-r354-reconstruction-completeness","给复原模型中补出的部位加上说明","复原研究的介绍提示，化石可能保存不全，模型可以包含后来的推断。复原图应区分已有化石直接保存的部分与根据其他资料补出的部分，新证据也可能改变原来的推测。",'tracesPlate','保存区与补绘',2],
    ["suke-r356-history-of-ideas","分清科学史中已有成果与后来解释的时间","历史回顾先提到詹纳的工作，再介绍后来科学家的研究，说明取得成果和了解原因有时并不同步。一种现象被注意到、相关成果出现、形成进一步解释，可能分别发生在不同年代。第10页将早期成果与后续解释分开。",'pathBio','先后次序',['观察效果','后续解释','再核对'],['已有记录','讨论原因','核查证据边界'],0],
    ["suke-r356-historical-record-and-modern-view","分开标注古代记载与现代编者的说明","科学与社会栏目介绍我国古代面对疾病的历史资料，并从今天的角度回顾其意义。记录发生的年代和后人解释它的年代可能相距很远。引用时要分清原文、转述与评价。",'archive','史料摘录','古籍原文','古人陈述','编辑说明','现代解说','两种说法同一作者'],
    ["suke-r356-birth-date-and-report","分开记录科学新闻中的出生年份和报道年份","拓展图注把我国一项动物研究成果与具体诞生年份联系起来。图注中的诞生年份对应所介绍的动物，教材出版和新闻转载有各自的时间。",'timeline','档案日期',[2018,2020],['出生','图片发表'],0],
    ["suke-r356-branches-not-ladder","给生物演化的总体描述保留适用范围","课文用总体趋势概括生物的进化，随后介绍有关演化的学说。演化的总体趋势不能读成所有生物沿一条路线前进，不同分支可以同时存在。",'archive','演化趋势','谱系甲','部分变化','谱系乙','另一方向','所有谱系同向'],
    ["suke-r356-modern-apes-are-branches","区分现生类人猿与所说的共同祖先","资料页列举长臂猿、猩猩、黑猩猩和大猩猩等现生类人猿。人类与现代类人猿有共同祖先，不能据此把某一种现生类人猿列为现代人类的直接祖先。",'phylo','人','现生近缘猿','外群',0,1],
    ["suke-r356-distribution-not-descent","区分类人猿分布资料和亲缘资料","课文介绍多种类人猿的地理分布，并讨论人与现代类人猿的共同祖先。讨论分布需要地点证据，讨论亲缘需要能比较亲缘的信息。两类资料不能随意替换。",'archive','分布资料','地理图','出现地点','分支图','亲缘线索','仅靠地点定祖先'],
    ["suke-r356-cooperation-in-long-history","把交流与合作放回长期演化的叙述中","课文回顾人类长期发展中的语言、交流与合作。材料将语言与交流合作联系起来，“逐渐”表达长期变化，没有指定唯一的日期。",'archive','长期演化','行为资料','合作记录','考古资料','时期线索','变化在一刻完成'],
    ["suke-r356-discovery-timeline","在北京猿人资料中区分出土地点与发现时间","科学史栏目介绍北京猿人化石的发现及我国学者的贡献。北京周口店是发现地点，考古发现年份说明研究史中的事件。古人类生活年代还需对应的年代依据。",'records','出土档案',['地点','年份','对象'],'北京周口店','1929 年','头盖骨化石'],
    ["suke-r356-separate-evidence-types","按资料种类分开整理演化证据","信息库把分子层面的比较资料与古生物化石的介绍放在同一页。古生物留下的化石属于化石证据。资料中对生物分子相似程度的概述属于另一类证据。",'branches','演化证据',['化石','分子'],[['标本照片',1],['分子相似摘要',2],['地层足迹',1]]],
    ["suke-r356-fossil-versus-restoration","把奇虾化石照片和复原图中的信息分开","图版将奇虾化石与复原图上下对照。化石照片展示现存标本，复原图按研究资料表现可能的外貌，不能保证每一处都保存在同一件化石上。",'archive','奇虾图组','标本照片','保留的轮廓','复原图','补画的细节','真实完整颜色'],
    ["suke-r356-wing-or-feather","给始祖鸟相似性判断配具体部位证据","始祖鸟资料从羽毛、前肢等特点讨论它与鸟类的相似之处。比较相似性时应写明哪个部位和哪类动物的何种特点相似。标本的展示位置不能代替结构依据。",'tracesPlate','始祖鸟形态线索',2],
    ["suke-r356-possibility-in-summary","保留生命起源概念图中的推测语气","章末概念图回顾生命起源和演化，其中有表示可能程度的连接词。概念图的连接语也传递判断的把握程度。表达可能性时应保留相应限定。",'archive','概念图','假说分支','可能过程','证据分支','已有支持','唯一还原'],
    ["suke-r356-time-model-scaling","把漫长的演化历程换算成时间模型","课末实践要求用时钟等熟悉的尺度来表示漫长的演化时间。时间模型按相同比例缩短真实时长。先统一模型的时间单位，再根据实际跨度求对应间隔。",'deepTime','小时',5,10],
    ["jishao-r357-old-examples","分开古籍中的相似记载与现代解释","遗传物质一节先介绍古籍中亲代和后代相似的记载。早期记载可以说明人们已留意代际相似现象，不能仅凭一条记载断定作者知道其物质基础。",'archive','古籍遗传记录','旧文','亲子相似','现代资料','遗传解释','古人已知具体机制'],
    ["jishao-r357-museum-evidence","在博物馆分辨古生物实物和复原展示","第三章从博物馆里的古生物化石引出生命历史的问题。化石标本保存了古代生物的部分信息。复原场景中还包含设计者依据资料补出的内容。",'tracesPlate','展品与复原',1],
    ["jishao-r357-origins-question","区分现有类群的比较和最早生命的起源问题","本节从现存生物的异同转向最早生命怎样出现。现存类群的比较能呈现当今生物的异同。最早生命如何出现需要专门的证据。",'branches','研究范围',['起源','现生比较'],[['最早生命',1],['现生结构',2],['现生类群分布',2]]],
    ["jishao-r357-model-boundary","保留生命起源模型结论中的可能性","本页借科学史上的模拟研究讨论早期地球的一种可能情形。模拟研究能支持部分环节有可能发生，不能单独还原早期地球一切事件的细节。",'archive','模拟与历史','模型说明','假设条件','结果页','模型内结果','真实过程必然如此'],
    ["jishao-r357-ancient-or-found","区分古海底遗迹的形成年代与发现年份","阅读材料并列古海底热泉遗迹的形成年代和现代发现时间。发现记录属于现代研究活动，形成时间指向古代地球环境，两者可相距很久。",'records','遗迹档案',['形成时间','发现时间','时代单位'],'约 14.3 亿年前','2002 年','距今与公历',1],
    ["jishao-r357-similarity-is-not-identity","读懂“相似”和“相同”的证据差别","本页在讨论早期生命相关模型时使用了表示结构相似的语言。结构上某一方面相似不等于成分、功能和来源都一样。",'table','两个样本',['甲','乙'],['轮廓','长度'],[['近圆','9 格'],['近圆','15 格']],0,1,'形状相似不代表完全相同。'],
    ["jishao-r357-trace-types","从痕迹化石中选择能回答问题的部分","本节从岩石上留下的动植物印痕讨论化石证据。足迹和叶片印痕保存的特征不同，选择化石时要先明确想比较什么。",'tracesPlate','痕迹化石',0],
    ["jishao-r357-undisturbed-beds","在地层记录中把相对先后和确切年份分开","课文要求对照化石所在的地层推断出现先后。已知地层次序时可以判定哪些层较早。若没有年代数据，层间相差几年仍是未知。",'strata',2],
    ["jishao-r357-fossil-trend","给化石记录显示的总体趋势保留例外","本页概括不同类群在地质年代中的出现顺序和结构变化趋势。总体趋势允许不同类型的生物在同一时期并存，不能只按结构复杂程度给单件化石判年代。",'phylo','谱系甲','谱系乙','另一支',1,1],
    ["jishao-r357-missing-preservation","辨别化石记录不足和生物从未存在","课后题引导学生检查古生物留下化石的条件与证据价值。不是每个古生物个体都能成为化石。没有记录时，还应考虑保存与发现的局限。",'strata',1],
    ["jishao-r357-bird-fossil","把孔子鸟化石的保存特征写成图注","阅读资料说明孔子鸟化石保留骨骼和羽毛印迹。羽毛印迹支持曾有羽毛的判断，不能由印迹单独还原鸣声。",'tracesPlate','羽毛痕迹',2],
    ["jishao-r357-common-ancestor","从分支相交处寻找人和现代类人猿的共同祖先","本节由动物园里的现代类人猿引出人类亲缘问题。共同祖先在分支分开以前。今天的类人猿与人类属于不同的现生分支。",'phylo','人','黑猩猩','远缘类群',0],
    ["jishao-r357-compare-structures","在人和黑猩猩的结构表中分开相同和不同","本页从手指、骨骼等方面比较黑猩猩与人。同一种结构可从数目、形状等多个方面比较。一个方面相同不能代替其他方面的记录。",'table','对应部位',['人','黑猩猩'],['单手指数量','比例'],[['五指','另查'],['五指','另查']],0,0,'同一个栏目相同不能推广到全部结构。'],
    ["jishao-r357-slow-change","在人类演化叙述中区分逐渐变化与瞬时变化","教材从长期变化角度介绍直立行走与身体结构的关系。演化叙述涉及许多代的变化，不是一个个体在一天中学会某个姿势。",'pathBio','演化阶段示意',['较早','中间时期','较晚'],['已有差异','世代积累','出现新的组合'],1],
    ["jishao-r357-specimens-vs-people","把周口店的化石件数和个体数分栏","北京人阅读材料分别说明化石的件数与其代表的个体数量。同一个体可以留下多件化石，按件和按个体计数可能得到不同结果。",'records','化石数量',['件数','个体数量','发现日期'],'按标本件计','需鉴定归属','按考察记录'],
    ["jishao-r357-chapter-tree","用分支图检查人类演化小结","本章小结并列古猿、人类和现代类人猿等概念。自评时除了列出名称，还可检查图中是否表达了共同祖先和分别发展的关系。",'phylo','人','现代近缘猿','外群',0,1],
    ["jishao-r357-geologic-scale","为地质年代模型选统一的时间尺度","跨学科活动要求用模型表示不同生物出现的时间和演化历程。同一根等比例时间轴的每厘米代表相同的时长，不能按事件多少随意改变长度。",'deepTime','厘米',1,3],
    ["jishao-r357-present-end","从“现在”端点量出距今的时长","教材地质年代模型把现在设在时间轴的一端。距今的数值越大，事件离现在越远。轴的左右安排可以改变，端点的含义不能改变。",'deepTime','格',1,4],
    ["jishao-r357-timeline-and-cause","判断地质年代表能否独自解释演化原因","活动要求利用年代模型分析演化事件，并讨论环境等综合因素。时间轴能帮助排列先后。解释某个类群的兴衰，还要结合当时的环境与生物资料。",'archive','地质年表','年代栏','事件先后','化石栏','出现线索','唯一演化原因'],
    ["north-r358-history-review","把显微镜发展阶段和细胞研究发现对齐","小报告任务要求按技术发展的不同时期整理细胞研究成就。整理技术与发现的关系要核对年份，等宽的栏目不一定表示相同的时长。第42页要求按显微技术发展阶段整理细胞研究成就。各时期的图像应分别标注对象、比例尺和可辨认特征。",'timeline','教材年表',[1665,1831,1933],['胡克的显微镜','植物细胞核的发现','透射电子显微镜'],1],
    ["jishao-eight-upper-case-limits","用免疫史中的材料检验概括是否超出事例","从本页历史材料中找出人物、年份和事件，辨别资料有无提供结论所需的信息。 原材料只涵盖甲病的一项研究，不能概括成所有疾病的结论。",'assertion','证据范围','一次观察可推广至全部模型','模型甲符合','给定模型乙不符'],
    ["bnu-seven-lower-folio-8","区分发现史中的见闻与后来的命名","维生素发现故事把航海见闻与后来的研究联系起来。",'archive','日记和命名','航海日记','当日见闻','后续资料','命名时间','见闻等于命名'],
    ["bnu-seven-lower-folio-91","限定反应资料能支持的结论","反应记录讨论和调节实例提示区分个体与群体。",'assertion','现象范围','所有样例都出现该反应','样例甲有记录','样例乙未发生'],
    ["bnu-seven-lower-folio-112","区分激素命名史与功能说明","激素研究史料将命名和作用解释分别呈现。",'archive','术语史','文献年代','名称出现','功能研究','功能认识','两者必在同一时间'],
    ["origin-model-evidence","限定生命起源模拟记录的结论","模拟记录说明在给定条件下出现了哪些物质。形成某类有机小分子与形成具有生命活动的个体是不同的结论。",'archive','模拟结果','实验报告','发现氨基酸','记录条件','假设环境','形成完整生命'],
    ["tree-rotation-kinship","转动分支后按共同节点判断亲缘","进化树的分支可以绕节点旋转。要比较类群的亲缘远近，应沿分支找最近共同祖先，不能只看末端的排列。",'phylo','甲支','乙支','丙支',0]
  ],{archive,strata,phylo,limb,tracesPlate,bounds,assertion,records,branches,pathBio,filter,table,timeline,deepTime});


  // Ecological networks use directed links. A disabled edge means the
  // hypothesized route is unavailable, not that the species has vanished.
  const graph=(name,labels,a,b,extra,start=0)=>['读'+name+'的两条候选路径。箭头从食物到摄食者。点击支路查看移除后的连通性，区分节点数与路径数。模型不依据连线多少预测种群量。',[C('第一支路',['移去','启用'],1),C('第二支路',['移去','启用'],1),C('突出',['第一条','第二条','全部'],start)],([i,j,k])=>{
    const xy=[[44,103],[177,63],[177,146],[314,103]],paths=[a,b],edge=(l,r,c,w)=>{
      const [x,y]=xy[l],[u,v]=xy[r],dx=u-x,dy=v-y,s=Math.min(.43,40/Math.max(1,Math.abs(dx))),t=Math.min(.35,19/Math.max(1,Math.abs(dy))),f=Math.min(s,t);
      return arrow(x+dx*f,y+dy*f,u-dx*f,v-dy*f,c,w);
    };
    return [head(name)+paths.map((set,p)=>set.slice(1).map((v,x)=>edge(set[x],v,[i,j][p]?p?blue:teal:fog,p===k||k===2?4:2)).join('')).join('')+
      repeat(labels.length,n=>tag(...xy[n],labels[n],78,labels[n]===extra?peach:paper))+
      words(180,185,'绿 '+(i?'可用':'移去')+' · 蓝 '+(j?'可用':'移去'),265),
      '全图 '+labels.length+' 种生物，当前保留 '+(i+j)+' 条记录。'+(k===2?'同一物种在多条路径中只计一次。':paths[k].map(x=>labels[x]).join(' → ')+'，按本路线有 '+paths[k].length+' 个位置。')];
  }];
  const carbonCycle=(name,q)=>['在'+name+'示意图上选中一支箭头，核对物质的来源和去向。切换能量层，比较哪些箭头不能原路返回。只画其中一条路径。',[C('路线',['植物获取','有机物转移','遗体残体','分解者呼吸'],q),C('图层',['含碳物质','能量'])],([k,p])=>{
    const xy=[[68,63],[68,151],[289,63],[289,151],[175,110]],ed=[[0,1],[1,4],[4,3],[3,p?2:0]],titles=p?['太阳光','植物','散失的热','分解者','动物']:['大气 CO₂','植物','','分解者','动物'],arcs=[[68,78,68,135],[112,143,138,121],[213,121,244,143],[289,136,289,79]];
    const leaves=name==='林地落叶'||name==='分解者归还',sel=j=>k===j?rose:teal;
    if(leaves)titles[4]='落叶';
    const fromAir=path('M289 136V88Q289 63 264 63H142','none',sel(3),k===3?4:2)+arrow(148,63,122,63,sel(3),k===3?4:2);
    return [board()+repeat(4,j=>!p&&j===3?fromAir:arrow(...arcs[j],sel(j),k===j?4:2))+
      repeat(5,j=>!p&&j===2?'':tag(...xy[j],titles[j],j===4?75:104,ed[k].includes(j)?mint:fog))+
      words(180,23,p?'能量路径 · 只取其中一条':'碳路线 · 仅画一组返回路径',323)+words(181,190,['植物获取',leaves?'落叶形成':'取食','分解利用','呼吸'][k],189),
      '第 '+(k+1)+' 段 '+ed[k].map(x=>titles[x]).join(' → ')+'。'+(p?'能量逐级传递，最终以热等形式散失。':['植物从空气中取得碳。',leaves?'落叶含有植物制造的有机物。':'动物摄食获得有机物。','遗体残体等可被分解者利用。','分解者经呼吸将二氧化碳归还大气。'][k])];
  }];
  const algaeRoutes=()=>['同一幅水景有取食与呼吸两种关系。点击路线标签，分别追踪进入小动物的有机物和氧。改变箭头图例，检查能否把两者读作同一条食物链。',[C('显示',['有机物','氧气','两者']),C('图例',['分别标注','合并图例'])],([k,j])=>[
    head('水域示意 · 藻类与小动物',wash)+repeat(4,i=>oval(45+i*8,70+i*21,14,10,leaf,forest,2)+dot(43+i*8,69+i*21,4,forest))+
      oval(290,103,29,17,clay)+dot(278,98,3,ink)+repeat(6,i=>line(275+i*6,116,263+i*9,135,clay,3))+
      (k===1?'':arrow(96,90,253,90,teal,4)+words(176,74,j?'同一箭头':'有机物 · 取食',155,forest))+
      (k===0?'':arrow(96,117,253,117,j?teal:blue,4)+words(176,145,j?'同一箭头':'氧气 · 呼吸',155,j?forest:ocean))+
      choose(['有机物','氧气','两者'],k,0),
      ['小动物取食藻类，有机物随取食关系转移。','氧气用于呼吸，不能把这条线当作取食关系。','同一对对象可有多种物质联系。'][k]+(j?'合并图例混淆了两种含义。':'分别标注后才能辨认相应过程。')]];
  const loopStory=(name,nodes,q)=>['按'+name+'的环路读图。移动箭头选择正在追踪的物流，再切换末端是否回流。这里只表示物质路线，不能据此断言无需外界供能。',[C('路线',nodes,q),C('末端',['回流','无回流'])],([k,b])=>{
    const xy=[[75,72],[285,72],[180,161]];
    return [head(name)+repeat(3,i=>{
      const [x,y]=xy[i],[u,v]=xy[(i+1)%3];return arrow(x+.26*(u-x),y+.26*(v-y),x+.73*(u-x),y+.73*(v-y),i===2&&b?fog:i===k?rose:teal,4);
    })+repeat(3,i=>tap(0,i,tag(...xy[i],nodes[i],116,i===k?mint:paper))),
      nodes[k]+' → '+nodes[(k+1)%3]+'。'+(b?'末端未回到起点，当前为开链。':'第三步回到第一节点，路线闭合。')];
  }];
  const baseLine=(name,units,seriesA,seriesB,q)=>['对比'+name+'的两份模拟时间序列。参考区间用绿色带表示。拖动时点，观察偏离、接近和再次离开的情形。单一指标不代表整个系统。',[R('时点',1,seriesA.length,q,'次'),C('观察组',['甲','乙']),R('基准半宽',1,8,3,units)],([n,j,d])=>{
    const v=j?seriesB:seriesA,base=v[0],x=i=>37+286*i/(v.length-1),Y=z=>145-2.7*z,val=v[n-1],ok=abs(val-base)<=d;
    return [head(name+' · '+units)+rect(37,Y(base+d),286,5.4*d,mint,1)+frame(37,48,286,97,v.length-1,4)+repeat(v.length,i=>(i?line(x(i-1),Y(v[i-1]),x(i),Y(v[i]),teal,3):'')+tap(0,i+1,pin(x(i),Y(v[i]),i===n-1?rose:blue)))+
      line(x(n-1),44,x(n-1),149,slate,1,'4 4')+track(0,n-1,v.length-1,37,178,286),
      '第 '+n+' 次读数 '+val+units+'，比起点变化 '+(val-base)+units+'。'+(ok?'已在基准区间内。':'超出当前基准区间。')];
  }];
  const triPlot=()=>['图中三列是把课内关系改写成的模拟指数，不代表三个种群有相同个体数。点选各曲线，逐点比较峰值出现顺序。',[R('时点',1,8,4,''),C('突出',['草','兔','狼'])],([n,k])=>{
    const r=[[4,9,6,3,2,3,5,7],[3,5,9,6,3,2,3,5],[2,3,6,9,7,4,2,3]],names=['草','兔','狼'],col=[forest,orange,plum],x=i=>40+40*i,y=j=>146-11*j;
    return [head('变化次序 · 绿草 橙兔 紫狼')+frame(40,47,280,99,7,3)+repeat(3,i=>repeat(7,j=>line(x(j),y(r[i][j]),x(j+1),y(r[i][j+1]),col[i],i===k?4:1.5)))+
      line(x(n-1),40,x(n-1),150,rose,2,'5 3')+pin(x(n-1),y(r[k][n-1]),col[k])+track(0,n-1,7,40,176,280),
      names[k]+'在第 '+n+' 点的指数为 '+r[k][n-1]+'。本序列峰值位于第 '+(r[k].indexOf(9)+1)+' 点，不能仅按先后断言唯一因果关系。'];
  }];
  const rich=(name,q)=>['对照两份等量的示意记录。改变各类计数或临时只留下第一类，分别统计种类数和个体总数。相同形状和颜色为同一类。',[R('甲中 A',0,10,5,'个'),R('甲中 B',0,10,3,'个'),R('乙中 A',0,10,10,'个'),C('计数',['全部','仅 A'],q)],([a,b,c,k])=>{
    const rows=[[a,k?0:b],[c,0]],count=r=>r.filter(Boolean).length;
    return [split('样本甲','样本乙')+repeat(2,j=>{
      const [m,n]=rows[j],x=27+j*178;
      return repeat(m+n,i=>i<m?dot(x+30*(i%5),64+24*Math.floor(i/5),8,teal):rect(x+30*(i%5)-7,57+24*Math.floor(i/5),15,15,orange,2))+
        words(89+j*178,171,count(rows[j])+' 类 · '+(m+n)+' 个',139);
    }),'甲有 '+count(rows[0])+' 类，乙有 '+count(rows[1])+' 类。个体总数相差 '+abs(sum(rows[0])-sum(rows[1]))+' 个。'];
  }];
  const ecoBalance=(name,p,q,t)=>['查看'+name+'的年度模拟台账。每年先补充，再取用。库存不足时只按实际可用量扣减。此处不模拟真实种群的生长率。',[R('每年补充',0,20,p,'份'),R('计划取用',0,25,q,'份'),R('第几年度',1,9,t,'年')],([a,b,n])=>{
    let v=[80],short=0;
    for(let i=0;i<9;i++){const r=v[i]+a-b;v.push(Math.max(0,r));if(i<n)short+=Math.max(0,-r)}
    return [head(name+' · 初始 80 份')+repeat(10,i=>tap(2,Math.max(1,i),rect(20+i*32,147-.35*v[i],25,.35*v[i],i===n?orange:i<n?teal:fog,2)+words(32+i*32,164,i,25)))+track(2,n-1,8,64,183,256),
      '第 '+n+' 年末余 '+v[n]+' 份。累计短缺 '+short+' 份，计划每年净变化 '+(a-b)+' 份。'];
  }];
  const stocks=()=>['比较两片林地。只调期末储量，再切换统计口径，分清当前储量较大与本期增量较大。',[R('甲期末',40,120,84,'份'),R('乙期末',40,120,68,'份'),C('展示',['储量','净变化'])],([a,b,k])=>{
    const v=k?[a-80,b-60]:[a,b],x=k?150:42;
    return [head(k?'本期净变化':'期末碳储量')+line(x,41,x,147,slate,2)+repeat(2,i=>rect(x+Math.min(0,v[i]*1.8),52+55*i,1.8*abs(v[i]),21,i?orange:teal,3)+words(315,70+55*i,label(i)+' '+v[i],78))+
      track(0,a-40,80),'起始为 80、60 份。本期变化 '+(a-80)+'、'+(b-60)+' 份。所选口径下'+(v[0]===v[1]?'两者相同。':v[0]>v[1]?'甲较大。':'乙较大。')];
  }];
  const service=()=>['只计制造资源分值。甲袋每只 2 分且只用一次，乙袋每只 12 分。调整共同服务次数和乙袋寿命，按整只向上取整。',[R('总服务次数',1,24,10,'次'),R('乙每只可用',1,12,10,'次')],([n,m])=>{
    const bags=Math.ceil(n/m),v=[2*n,12*bags];
    return [head('制造分值 · 同一服务量')+repeat(2,j=>bar(30,54+55*j,210,v[j],Math.max(...v),j?teal:orange,fog,23)+words(291,73+55*j,label(j)+' '+v[j],80))+track(0,n-1,23),
      '甲需 '+n+' 只，乙需 '+bags+' 只。仅计制造，两者差 '+abs(v[0]-v[1])+' 分。'];
  }];
  const sphere=(t,b)=>['海平面为 0。分别设置上方高度与水下深度，竖线为选中范围。生物圈的端点只是教材近似尺度，不代表每个位置都有同样多生物。',[R('上界高度',0,12,t,'km'),R('下界深度',0,12,b,'km'),C('图层',['范围','环境分区'])],([u,d,k])=>[
    board()+rect(0,0,360,95,wash,0)+rect(0,95,360,105,sea,0)+cloud(60,28,.6)+peak(69,96,.94,clay)+path('M0 95L114 95L225 195L0 195Z',earth)+
      line(123,95,338,95,ocean,2)+line(225,95-6*u,225,95+6*d,rose,4)+pin(225,95-6*u,orange)+pin(225,95+6*d,blue)+
      tag(293,40,k?'大气圈下层':'+'+u+' km',116,wash)+tag(294,147,k?'水圈大部':(d?'−':'')+d+' km',114,sky)+tag(75,126,k?'岩石圈表层':'海平面 0',128,sand),
    '上界 '+u+' km，下界 '+(-d)+' km。垂直跨度 '+(u+d)+' km。']];
  const patchMap=(q)=>['地图为六列三行的等面积样格。移动拟保护地的虚线边界，核对圈内的生境记录，不能把未观测区域当作无生物。',[R('边界起列',1,4,q,''),C('目标',['林地','水域','观测点'])],([start,k])=>{
    let n=0;
    const art=repeat(18,i=>{
      const x=51+i%6*43,y=45+Math.floor(i/6)*38,hab=[1,1,0,0,0,1,0,1,0,1,1,1,1,1,0,0,0,0][i],hit=[1,6,7,11,14,15].includes(i),inside=i%6>=start-1&&i%6<start+2;if(inside&&(k===2?hit:k===hab))n++;
      return rect(x,y,40,35,hab?sky:mint,4)+(hab?path('M'+(x+5)+' '+(y+18)+'q8 -8 15 0t15 0','none',blue,2):tree(x+21,y+32,.7))+(hit?pin(x+9,y+11):'');
    });
    return [head('绿色林地 · 蓝色水域 · 红点记录')+art+path('M'+(47+(start-1)*43)+' 42h134v118h-134Z','none',rose,3).replace('stroke-linejoin','stroke-dasharray="7 4" stroke-linejoin')+track(0,start-1,3,66,181,129),
      '范围包括第 '+start+' 至 '+(start+2)+' 列，共 9 格。圈内'+['林地','水域','观测点'][k]+'为 '+n+' '+(k===2?'处。':'格。')];
  }];
  const quantity=(name,a,b,q)=>['选择'+name+'的一列。用当前页的虚拟数字比较某一组的数量和另一项记录，两列单位不同不能直接相减。',[C('栏目',[a,b],q),R('甲第一列',1,50,28,'格'),R('乙第二列',1,50,36,'格')],([j,m,n])=>{
    const rows=[[m,24],[16,n]];
    return [head(name)+repeat(2,k=>tap(0,k,tag(130+138*k,61,[a,b][k],130,j===k?ocean:fog,j===k?paper:ink)))+
      repeat(2,i=>words(38,110+i*51,label(i),35)+repeat(2,k=>tag(130+138*k,105+i*51,rows[i][k],113,j===k?mint:wash))),
      '在“'+[a,b][j]+'”栏，乙减甲为 '+(rows[1][j]-rows[0][j])+' 格。另一列不能替代这一指标。'];
  }];
  register([
    ["ecology-decomposer-recycling","用分解者解释物质返回环境","许多微生物能分解遗体等已有有机物。分解将部分物质转化为环境中其他生物可以重新利用的成分。",'carbonCycle','林地落叶',2],
    ["ecosystem-components-boundary-and-interaction","用边界、组成和相互作用辨认生态系统","生态系统由一定空间内的生物与非生物环境通过相互作用形成。确定调查范围有助于统一记录；边界内可能涵盖多个角色，边界外仍可输入光和物质。",'patchMap',1],
    ["food-web-multi-path-indirect-effects","用食物网的替代路径分析间接变化","食物网由不同食物链相互联系组成。某种资源减少可同时影响多个消费者，影响强度还取决于其他食物来源与环境。推断时按箭头方向逐段核对。",'graph','两条取食路径',['草','甲','乙','丙'],[0,1,3],[0,2],'草',2],
    ["ecosystem-energy-flow-versus-material-cycle","用两张图分开追踪能量流动与物质循环","许多生态系统由生产者获得的光能进入食物关系，能量在生物活动中转移，部分以热散出，不能按同样方式循环回光源。碳、水等物质可经摄取、排出、分解改变去向。",'carbonCycle','物质与能量',0],
    ["food-chain-persistent-pollutant-graph","按给定数据解释某些难分解物质沿食物链浓度升高","某些持久且不易排出的物质会在生物体内累积，在特定食物关系中更高营养层可测得较高浓度。应按物质、样本以及浓度的单位解释，区分浓度与物质总质量。",'series','沿食物链浓度',[2,5,11],'同单位',1,2],
    ["ecological-recovery-and-limits","用时间序列判断生态系统调节及其限度","有些生态系统可以通过相互作用缓冲部分扰动，指标可在一段时间后回落到原先范围附近。扰动强度、频率或累积负荷超过其能力时，可能长期偏离。少量数据不能保证永久恢复。",'baseLine','池塘恢复','格',[21,20,10,14,18,20],[21,20,10,12,14,13],4],
    ["ecosystem-role-by-actual-function","按实际物质来源识别生态系统功能角色","生产者可将无机物合成有机物，消费者可取食其他生物或有机物，分解者参与有机残体分解。判断给定材料中的角色，优先看它的营养来源和活动证据。",'carbonCycle','水生植物',0],
    ["biosphere-boundaries-and-connected-systems","用物质和迁移线索把局部生态系统放回生物圈","生物圈涵盖大气圈底部、水圈的大部与岩石圈表面等有生命活动的部分。河水、空气、迁移的生物和物质可跨生态系统边界，局部变化有时会影响其他地点。",'sphere',10,11],
    ["life-support-model-light-gas-material","用系统图核验生物再生生命保障模型","受控生物再生环境可以借植物与其他生物过程支持气体交换和物质再利用。输入、消耗和再生速率需要匹配，光及调节装置等常由外部提供。模型不能只用一次氧读数判长期运行。",'loopStory','舱内物质流',['植物','消费者','分解环节'],2],
    ["ecobottle-time-series-and-failure-revision","按生态瓶的连续记录修正方案","可用既有的光照、温度、水体清晰度及活动记录做核验。解释模型状态需合看多项指标与变化过程。若出现持续偏离，应核对记录误差和条件变化，再提出一项改动。",'baseLine','水体清澈度','格',[21,21,16,15,11,8,4],[20,19,17,18,20,20,20],7],
    ["nutrient-enrichment-dissolved-oxygen-chain","读给定记录解释水体富营养化的因果链","富营养化常与某些营养盐输入过多有关。藻类等异常增多后，死亡有机物的分解可消耗水中氧，影响鱼等生物。要结合时间、温度和指标，多条证据才能判断具体水体。",'pathBio','氧变化示意',['营养盐增多','藻类增加','分解增强','溶氧降低'],['输入来源需核查','可能大量增殖','耗氧过程增加','影响部分水生动物'],2],
    ["ecological-safety-capacity-and-use","按补给、承载和生态服务评价利用强度","生态安全与支撑持续发展的服务能力有关。取用明显超过补充、修复或系统维持能力时，有累积风险。评估时应区分资源存量、每期流量和对其他生物的影响。",'ecoBalance','水域补给',8,13,5],
    ["ecosystem-restoration-multiple-indicators","用基线、参照与多项指标评价生态修复","生态修复应明确要恢复的生境、蓄水、水质或连接等目标。应保留基线，尽量利用相似参照和连续记录。不同目标的恢复进度有差别，不能只以工程外观代替实测。",'baseLine','湿地蓄洪量示例','份',[17,18,11,12,14,17],[17,16,16,16,17,17],5],
    ["biodiversity-levels-species-genes-ecosystems","按比较对象区分生物多样性的三个层次","遗传多样性着眼于同种内的遗传差异，物种多样性关注不同物种，生态系统多样性关注不同系统与生境组合。保护同种的多个群体和保护多个物种各有意义。",'branches','多样性层次',['遗传','物种','生态系统'],[['品系不同',1],['不同生物种',2],['森林与湿地',3]]],
    ["genetic-diversity-stability-and-resource","联系本地品系差异和长期环境变化理解种内保护","同种内不同群体或品系可有不同的遗传特征。保留较多来源有助于保存目前和未来可用的性状。多样性提高可选择性，还需栖息地、持续监测等其他条件。",'rich','不同品系',0],
    ["conservation-in-situ-ex-situ-complement","按威胁和生境条件选择就地与迁地保护","就地保护着眼于原有自然生境及生态关系。迁地保护可在植物园、救护繁育机构或种质库等场合保存对象，提供必要支持。采用哪类措施要看威胁和目标。",'patchMap',2],
    ["conservation-recovery-evidence-across-generations","用野外种群及生境的长期指标评价保护效果","保护效果需同时考虑对象的野外数量、繁殖、分布和适宜生境。短期看到较多个体可能还受观察力度影响。长期恢复要看后续世代能否持续，并与基线比较。",'baseLine','野外记录','只',[20,18,12,14,16,18],[20,21,19,20,21,21],3],
    ["distinguish-algal-food-and-oxygen-paths-in-an-aquatic-diagram","在水域关系图中分开食物来源和氧气来源","取食时动物得到有机物；利用溶解在水中的氧气进行呼吸是另一条联系。看见呼吸现象还不能确定动物吃了哪一种食物。",'algaeRoutes'],
    ["separate-total-water-use-from-water-use-per-unit-of-plant-output","分开比较植物产出的单位用水与区域总用水","「节水农业」栏目把水资源用量、生产量和节水效率一同讨论。练习只分析课堂记录和统计口径。",'pair','同面积用水',80,100,'份','delta','甲田','乙田'],
    ["distinguish-stored-forest-carbon-from-the-change-during-an-interval","在森林碳记录中区分期末储量和期间增加量","「碳中和」栏目并列树木生长的碳吸收以及人工林积蓄量，用于建立期间变化和时点库存的区别。",'stocks'],
    ["compare-trophic-counts-with-energy-evidence","用同一时段的能量资料检验数量推断","营养层中的个体数与该层获得的能量总量采用不同单位。若已有同范围同一时段下每个个体获得的平均能量，可以按平均量乘个体数估计总量。",'quantity','个体与能量','个体数','总能量',1],
    ["estimate-biosphere-vertical-span-from-sea-level","以海平面为零点估算生物圈的上下跨度","以海平面作共同零点，上方和下方可以用相反符号表示。跨度是两端读数之差的绝对值，结果仍保留原资料给出的近似程度。",'sphere',10,11],
    ["match-shelterbelt-service-claims-to-observable-indicators","按防护林的服务目标选择观察指标","造林面积说明行动规模。评价防风固沙功能应比较相近风况下的失土等直接指标，并用前后与参照记录检验自然波动。",'compareProof','防护林','时期','之前','之后','风速','风蚀格',16,7,5],
    ["compare-product-impacts-for-equal-service","按相同服务次数比较生活用品的资源负担","比较可重复用品和一次性用品时，先统一服务次数，再按同一指标核算需要的用品和额外消耗。结论适用于当前比较范围与使用假设。",'service'],
    ["distinguish-a-restoration-activity-photo-from-later-vegetation-outcomes","用植树照片说明活动发生，另用后续记录判断成效","第48页图3-24是一张栽植红树树苗的活动照片，正文提出植被保护与绿化目标。",'baseLine','植树后续','株',[26,25,23,22,21,20],[26,25,25,25,24,23],5],
    ["show-biosphere-height-and-water-depth-with-one-sea-level-zero","在同一海面零点下读生物圈的高度和深度","第6页的章首用海平面以下约11 000米和以上约10 000米表述生物圈的垂直范围，还分别说明所涉及的地球圈层。练习给出纸面剖面记录。",'sphere',10,11],
    ["name-the-counting-whole-before-reading-a-biodiversity-category-share","读物种类群比例前先注明整表的统计对象","第8页正文叙述已发现、命名并记录的生物中各类所占比例。小资料另列《中国生物物种名录2024版》的全国收录数，两段总体各有边界。",'shareBar','类群份额',150,20,'条','目标类群','记录总数'],
    ["show-a-city-ecosystems-external-supply-as-a-boundary-crossing","给城市生态系统概念图补上外部供给箭头","第89页图7-1-22逐类说明生态系统的特点，特别指出城市生态系统对其他生态系统有很大依赖。",'loopStory','城市物质回收',['外部资源','城市利用','循环利用'],0],
    ["locate-a-consumer-at-different-steps-on-two-documented-food-chains","按具体食物链标注同一消费者的位置","第94页图7-1-24和正文记鼠既吃草也吃蝗虫，所以同一种动物可以位于多条不同食物链，步骤应沿各链判断。",'graph','鼠的两种位置',['草','蝗虫','鼠','鹰'],[0,2,3],[0,1,2,3],'鼠',0],
    ["read-two-different-return-arrows-to-the-same-nonliving-carbon-node","在碳循环图中分清回到共同节点的不同箭头","第97页图7-1-25把大气中的二氧化碳作为共同节点，用不同过程的箭线把产生它的生物角色与该节点相连。",'carbonCycle','返回大气',3],
    ["find-the-return-link-that-completes-a-material-loop-in-a-case-description","根据案例文字在物质路线里找出回到起点的一步","第99页“桑基鱼塘”文字说明同一个综合生态系统中有顺次传递和返回原环节的关系。该练习只分析给定的抽象流程文本。",'loopStory','资料中的循环',['树园','昆虫','鱼塘'],2],
    ["compare-sustained-pressure-with-local-ecosystem-recovery","先按地域和时间判断生态承载压力能否缓解","章首把生态系统的动态平衡同人类活动、生态承载力相联系，并说明自我调节有一定限度。",'baseLine','植被量','格',[22,23,18,21,23,22],[22,21,18,15,13,9],3],
    ["compare-grassland-curve-turning-order-without-exact-peak-dates","顺着草兔狼曲线辨认谁先变化","图7-2-1用同一横轴画草、兔、狼十年间的数量变化。正文用食物来源与相互作用解释可能的先后关系。",'triPlot'],
    ["separate-a-disturbance-snapshot-from-further-recovery-evidence","用恢复前后序列解释一次受扰照片的限度","页上举图7-2-2说明强扰动后短期难恢复。图像只呈现一个时点，正文说明自我调节能力有限。",'baseLine','裸地变化','格',[8,24,20,16,13,10],[8,24,24,22,21,23],5],
    ["distinguish-fishing-closure-records-from-resource-recovery","把休渔实施记录和水域资源恢复证据分开","图7-2-3以停泊渔船显示休渔期。正文将减少捕捞压力与水域资源有机会恢复相联系。",'ecoBalance','水域恢复示意',12,9,6],
    ["pair-greening-coverage-with-a-measured-ecosystem-function","把新增林草覆盖与生态功能变化分开核对","本页介绍国土绿化与退耕还林还草的范围，并分别提到水土保持、水源涵养和空气等生态功能。图7-2-10为修复案例照片。",'compareProof','坡地泥沙','植被','较少','增加','降雨量','泥沙格',15,6,4],
    ["confine-an-air-quality-trend-to-its-reported-aggregate","按统计范围写空气质量趋势说明","原表以全国地级及以上城市为统计范围，分年列细颗粒物浓度并注明单位。课堂题采用另拟的简单指数。",'series','所列城市年度指数',[48,42,39],'指数',1,2],
    ["support-a-biodiversity-stability-claim-with-more-than-one-kind-of-record","给多样性与生态稳定的说法配多类证据","章首把生物多样性与生物圈稳定相联系，并列出生物资源、面临的威胁和保护措施。题目只审读已给的假想年度记录，不做实地调查。",'baseLine','受扰前后指数','格',[17,21,10,14,16,20],[17,21,10,12,14,14],6],
    ["match-an-in-situ-preserve-boundary-to-the-mentioned-habitat","用保护地边界图核对已记载的生境","第82页把就地保护解释为保护包括保护对象的陆地或水体，图10-7是三江源国家公园鄂陵湖的景观例。练习只审图中方格与资料栏。",'patchMap',3],
    ["keep-protected-species-and-protected-ecosystem-percentages-separate","把陆地生态系统类型与保护物种的比例分别说明","第88页的我国生物多样性有效保护栏目分别给陆地生态系统类型与国家重点保护野生动植物物种的比例；只采这一小栏，题中数值均为虚构。",'cohort','保护记录',6,10,3,6,1],
    ["decomposition-return","沿物质循环图辨认分解者的归还途径","图中植物和动物的遗体等有机物经过分解，一部分物质回到环境，又能被植物利用。箭头表示的物质去向与生物分类是两回事。",'carbonCycle','分解者归还',3],
    ["carbon-peak-net","从年度碳记录分清排放峰值与净排放","材料介绍碳达峰和碳中和。原有排放量开始下降和同一范围内排放与吸收相抵是不同指标，比较前先统一时间和范围。",'series','三年排放',[80,95,90],'份',0,1],
    ["biosphere-outline","在地球剖面上标出生物圈所含的环境","生物圈包含地球上的全部生物及其生活的环境。绘图时需区分地球各圈层与生物圈的范围。",'sphere',10,11],
    ["pep7u-rabbit-census-base","区别引入时的个体数和后来的种群记录","材料开头给出澳大利亚一地引入兔子的年份及数量。",'series','模拟引入记录',[24,28,31,38,35],'只',1,4],
    ["jishao-r354-arrows-from-food-to-eater","按食物到取食者的方向读草原关系图","草原生物示意要求按取食关系连接图中的生物，并规定箭头的指向。按食物指向取食者的图例，箭尾一端表示食物，箭头所指的一端表示取食者。多条线可以有共同的食物来源。",'graph','草原食物网',['青草','兔','食草昆虫','鹰'],[0,1,3],[0,2],'兔'],
    ["jishao-r354-shared-species-or-different-paths","分开数食物网里的路径和不同的生物种类","练习用编号图表示多种生物的取食关系，有的路径从同一起点出发，又在后面会合。数路径时要区分途中经过的不同节点。数生物种类时，同一编号在多条路径上出现也只计一次。",'graph','两条路线',['甲','乙','丙','丁'],[0,1,3],[0,2,3],'甲',2],
    ["jishao-r354-plant-and-animal-sources","按有机物的来源区分水草与食草鱼的角色","第五节从落花和水中生物的图景引出物质去向，并比较水草与鱼获得有机物的方式。生态角色取决于生物在生态系统中的作用。水草通过光合作用制造有机物，食草鱼从食物中获得有机物。",'graph','水生植物',['水草','食草鱼','水生小动物','肉食鱼'],[0,1,3],[0,2,3],'水草',1],
    ["jishao-r354-two-kinds-of-arrows","分清会循环的物质与沿取食关系传递的能量","章节归纳同时讨论物质与能量，强调两者都与食物链有关，又各有不同的变化特点。物质循环和能量流动同时发生。营养物质中的能量随取食传递，传递过程中有一部分以热的形式散失。",'carbonCycle','物质与能量',1],
    ["jishao-r357-sphere-and-local","读懂生物圈与局部环境图中的范围","第七单元导语从海洋、山川和原野谈到生物圈及生物与环境的联系。一块草地可以是生物圈的一部分。描述局部现象时不能把范围写成整个生物圈。",'sphere',9,10],
    ["jishao-r357-carbon-return","在碳循环图上补出返回大气的方向","本页碳循环图联系大气中的碳、植物和其他生物成分。植物通过光合作用利用大气中的二氧化碳。呼吸作用等过程又使部分碳回到大气。",'carbonCycle','大气碳',3],
    ["jishao-r357-limited-recovery","在生态系统总结中保留调节能力的限度","单元总结把生态系统的自我调节能力与生态安全相联系。一定程度的变化后系统可能恢复。受到很大影响时，不能保证自动回到原有状态。",'baseLine','恢复边界','格',[22,15,7,8,12,20],[22,15,7,5,3,2],6],
    ["jishao-r357-summary-web","给营养关系自评题选择有方向的图示","第七单元总结要求用图示或模型表述生态系统中的营养关系。食物链的箭头从食物指向取食者。只写生物名录并没有表示谁吃谁。",'graph','食物方向',['青草','兔','鼠','鹰'],[0,1,3],[0,2,3],'青草',1],
    ["north-r358-temperature-scale","分开长期气温趋势与一次天气记录","温室效应阅读材料从较长时间讨论大气与气温变化。一地一天的气温记录和多年多地的平均气温变化是不同尺度的信息。",'series','长期气温示例',[13.2,13.3,13.2,13.6,14],'℃',1,4],
    ["jishao-eight-upper-water-units","按相同面积和时段核对植物用水资料","比较资料中的用水数据，先核对记录单位、面积和时间是否一致。 两立方米等于两千升，第二块比第一块少两百升。",'unit'],
    ["jishao-eight-upper-net-carbon","把碳中和记录中的净变化和实际排放量分开","读碳中和的含义，区分一段时间内的净变化与实际排放量。 排放和吸收各三十份，差为零，但排放量本身仍是三十份。",'pair','同年碳收支',30,30,'份','net','排放','吸收'],
    ["plankton-richness-count","分开比较水样中的浮游生物种类数与个体总数","同样的观察范围内，种类数只计有记录的种类，个体总数要把各类的个体数相加。未见某类不等于整片水域都没有。",'rich','水样记录',0]
  ],{carbonCycle,algaeRoutes,patchMap,graph,series,baseLine,sphere,loopStory,pathBio,ecoBalance,branches,rich,pair,stocks,quantity,compareProof,service,shareBar,triPlot,cohort,unit});


  const rangeRecord=(name,at,step,unit,up)=>['沿剖面拖动游标，核对已记录的位置。向相邻地带扩展检索，观察没有报告的位置怎样标记。剖面示意，不按比例。',[R(up?'海拔':'深度',0,Math.round(at/step)+4,Math.round(at/step),'格'),C('显示',['原记录','范围推断'])],([n,k])=>{
    const j=Math.round(at/step),y=m=>up?163-114*m/(j+4):49+114*m/(j+4),h=y(j),p=y(n),c=n===j?forest:rose;
    return [head(name+' · 每格 '+step+unit)+(up?path('M0 146L33 122L89 48L128 73L195 161H0Z',slate)+path('M68 76L89 48L128 73L107 70L95 79L85 66Z',paper)+leafShape(100,h,0,.6):rect(0,49,196,116,ocean,1)+repeat(6,i=>line(0,48+i*19,196,48+i*19,sea,1))+dot(102,h,6,orange))+
      line(191,47,191,165,ink,2)+repeat(1+(j+4)/5,i=>line(183,y(i*5),192,y(i*5),ink,1))+
      tap(0,j,line(100,h,191,h,gold,3)+pin(100,h,orange))+arrow(215,p,194,p,c,3)+tag(280,75,fmt(n*step)+unit,117,wash)+
      tag(280,128,n===j?'记录点':k?'不可外推':'未给记录',117,n===j?mint:peach)+track(0,n,j+4),
      '相隔 '+fmt(abs(n-j)*step)+unit+'。'+(n===j?'此处有出现记录。':k?'当前位置既不能断定存在，也不能断定缺失。':'点亮原记录来复核。')+'一次出现不能划定极限。'];
  }];
  const woodland=(p)=>['回放同一株瓶树的干湿季。点选季节或切换树冠和茎的特写。叶片符号只表示有无新叶，不代表实测数。',[C('季节',['旱季','雨季开始'],p),C('观察',['树冠','粗茎'])],([k,l])=>{
    const canopy=repeat(7,j=>{
      const x=142+j*27,y=66-(j%3)*9;
      return line(219,94,x,y,earth,3)+(k?leafShape(x,y-6,(j-3)*23,.85):'');
    });
    return [board(k?wash:ivory)+rect(0,139,360,61,k?leaf:sand,2)+(k?cloud(71,43)+repeat(9,j=>line(41+8*j,65,35+8*j,83,blue,2)):sun(62,47))+
      canopy+path('M177 149Q199 131 197 106L211 78L224 78Q236 113 239 120T254 149Z',clay,l?gold:earth,l?4:2)+path('M205 128Q209 116 216 92', 'none',peach,4)+
      (l?'':oval(222,52,101,40,'none',teal,2))+choose(['旱季','雨季开始'],k,0),
      (k?'转湿后长新叶。':'旱季落叶，可减少叶片蒸腾。')+(l?'留意瓶状粗茎。':'对照树冠轮廓。')+'这里只比较相对季节，不套用固定月份。'];
  }];
  const soilFace=(q)=>['点击土壤图层，区分照片可定位的结构和推测出来的作用。拖动放大镜焦点，逐一核对。',[C('剖面',['蚯蚓通道','根与根瘤'],q),C('目标',['地表','地下浅层','更深处'],1)],([k,j])=>{
    const xy=k?[[73,44],[92,94],[173,147]]:[[56,44],[110,99],[158,146]],facts=k?['植株的茎基部','侧根上的根瘤','伸入下层的侧根']:['土层表面','穿行通道','蚯蚓身体的一段'];
    return [board(wash)+rect(0,44,360,147,'#c18c61',0)+rect(0,152,360,39,'#aa6a45',0)+repeat(46,i=>dot(9+(i*31)%338,53+(i*43)%128,1+i%3,peach))+
      (k?line(73,44,73,17,forest,4)+leafShape(73,26,40,.8)+path('M73 43Q66 87 103 171M75 76Q124 111 152 80M78 99L23 138M91 126Q148 129 173 147','none',ivory,5)+repeat(4,i=>dot(92+i*9,94+4*(i%2),5,peach,clay,1)):
      path('M56 44Q25 86 80 90T158 146','none',earth,15)+path('M126 111Q148 120 158 146T185 167','none',peach,11)+repeat(6,i=>line(136+4*i,115+5*i,129+4*i,124+5*i,clay,2)))+
      repeat(3,i=>tap(1,i,dot(...xy[i],i===j?19:10,'none',i===j?gold:paper,3)+line(xy[i][0]+16,xy[i][1],230,xy[i][1],ivory,2)+tag(286,xy[i][1],['地表','浅层','深层'][i],107,i===j?mint:paper))),
      '本图定位到'+facts[j]+'。'+(k?'这是结构和位置证据，不能凭轮廓看清里面的微小生物。':'通道是土壤结构的线索，养分、通气量仍须相应记录。')];
  }];
  const tideDay=(name,day,night,body,q)=>['拖动时间游标，切换昼夜记录的完整程度。太阳与弯月表示时段，图中只演示两份记录。',[C('时段',['白天','夜间'],q),C('夜间资料',['缺失','有记录'],1-q)],([k,n])=>{
    const show=!k||n,dim=k?nightColor():wash;
    function nightColor(){return '#173b57'}
    return [board(dim)+(k?dot(61,50,22,ivory)+dot(70,45,21,dim)+repeat(11,i=>dot(120+17*i,20+13*(i%3),1.7,paper)):sun(61,50))+
      rect(0,133,360,67,k?forest:leaf,0)+(body&&show?line(144,137,144,86,forest,4)+repeat(16,i=>place(144,87,oval(0,-14,4,15,gold,orange),1,k?(i-7.5)*2:i*22.5))+dot(144,87,7,ochre):'')+
      tag(244,91,show?k?night:day:'没有记录',156,show?ivory:peach)+choose(['白天','夜间'],k,0),
      name+' · '+(show?(k?night:day)+'。':'记录缺失，不可当作未发生。')+(n?'两个时段可以对读，无法只凭两次观察锁定原因。':'尚缺夜间的同地点记录。')];
  }];
  const relations=(name,labels,edges,why,q=0)=>['点击关系线两端对应的配对。每组图只记录一件事，切换行为层和关系层，比较换了对象后关系是否改变。',[C('对象',edges.map(([a,b])=>labels[a]+'和'+labels[b]),q),C('图层',['记录','关系'])],([n,k])=>{
    const xy=labels.length===3?[[73,79],[287,79],[180,141]]:[[73,68],[287,68],[73,146],[287,146]];
    return [head(name)+edges.map(([a,b],i)=>tap(0,i,line(...xy[a],...xy[b],i===n?orange:fog,i===n?7:4))).join('')+
      repeat(labels.length,i=>tap(0,Math.max(0,edges.findIndex(([a,b])=>a===i||b===i)),tag(...xy[i],labels[i],112,edges[n].slice(0,2).includes(i)?mint:paper)))+
      words(180,187,edges[n][k+2],309,ink,16),edges[n].slice(0,2).map(i=>labels[i]).join('、')+' · '+edges[n][2]+'。'+(k?edges[n][3]+'。':'切到关系层复查。')+why];
  }];
  const pondImage=(q)=>['把图中对象逐个收入池塘记录。切换分类依据，比较漏记哪一组会让清单不完整。',[C('视图',['现场','归类']),C('环境记录',['移出','保留'],q),C('生物记录',['移出','保留'],1)],([k,a,b])=>{
    const fish=(x,y)=>place(x,y,oval(0,0,22,12,orange)+path('M-16 0L-37 -14V14Z',clay)+dot(12,-3,3,ink));
    return [board(wash)+fade(a?1:.1,sun(50,37)+cloud(297,36)+rect(0,78,360,80,sea,0))+
      fade(b?1:.1,fish(154,103)+fish(226,125)+repeat(4,j=>path('M'+(18+18*j)+' 158q23 -31 9 -69','none',forest,5)))+
      (k?tag(179,37,'光、水、空气',134,a?mint:fog)+tag(283,96,'水草、鱼',110,b?mint:fog):'')+
      tap(1,1-a,tag(91,179,'环境 '+(a?'✓':'○'),149,a?ocean:fog,a?paper:ink))+tap(2,1-b,tag(269,179,'生物 '+(b?'✓':'○'),149,b?ocean:fog,b?paper:ink)),
      '已记 '+(a*3+b*2)+' 项。'+(k?'按是否属于生物归组。':'先看原图。')+(a&&b?'两组都有例子，仍可补充分解者等。':'尚缺'+[a?'':'非生物条件',b?'':'生物'].filter(Boolean).join('和')+'。')];
  }];
  const landWater=()=>['点图上的取食区或巢址，再切换功能层。追踪同一个体如何在不同位置利用不同资源。',[C('停留处',['河中','河岸树冠']),C('标记',['地点','用途'])],([k,j])=>{
    const bird=place(k?272:100,k?60:122,line(-9,1,-11,25,earth,2)+line(1,1,7,25,earth,2)+oval(0,-1,20,10,paper,slate)+path('M-8 -5Q-28 -28 -11 -35','none',paper,7)+dot(-11,-35,7,paper,slate)+path('M-16 -35L-34 -31L-15 -29Z',orange)+dot(-12,-36,1.5,ink));
    return [board(wash)+rect(0,118,360,82,leaf,0)+path('M0 92Q95 109 175 156T220 200H0Z',sea)+rect(255,46,13,94,clay)+oval(264,56,73,47,forest)+
      path('M218 74Q279 121 315 74Z',clay)+line(218,76,316,76,sand,3)+oval(57,140,12,4,ocean)+path('M67 140L77 134V146Z',ocean)+bird+
      repeat(2,i=>tap(0,i,tag(86+180*i,178,(j?['取食','筑巢']:['河水','树冠'])[i],139,k===i?ocean:paper,k===i?paper:ink))),
      '观察鹭 · '+(k?'在河岸树上筑巢，树冠可作为繁殖场所。':'河水提供取食空间。')+(j?'这里标的是用途。':'这里只定位地点。')];
  }];
  register([
    ["observation-note-versus-claim","区分校园观察事实与成因推测","观察日志先记录时间、地点、可见特征和数量。未认出的对象可赋代号。把因果解释另列为假设，保留可以复查的现场证据。",'archive','校园观察','现场记述','叶面有孔','同期天气','当天有雨','孔由雨造成'],
    ["retain-darwins-observation-place-and-time-when-comparing-fossils-and-living-examples","在达尔文的考察材料中保留发现地点和证据类型","第70页的达尔文故事将环球航行的自然观察、南美古代与现代动物材料的比较和后来著作分段叙述。",'records','达尔文考察',['地点','比较材料','后来成文'],'南美','化石与现生动物','著作发表'],
    ["link-each-deep-sea-depth-number-to-its-event-and-year","给科考报道中的每个深度数值标明事件","第12页同一科普框报道2017年某次深度有生物观察，并另记2020年另一航次的抵达深度。它未把这些数值写成同一事件。",'table','两次深海记录',['2017 年','2020 年'],['事件','标注深度'],[['观察动物','动物所在处'],['潜器抵达','潜器到达处']],0,1,'两个深度各自对应一次事件。'],
    ["jishao-r357-travel-record","从达尔文旅行记中提取所在地与观察对象","人物阅读把达尔文的观察兴趣与群岛考察经历相连。一条考察记录应说明谁在何时何地观察什么，后人的介绍日期不替代考察日期。",'records','考察卡',['年份','地点','观察对象'],'1835 年','加拉帕戈斯群岛','群岛生物',1],
    ["jishao-r357-site-and-find","在泥河湾材料中区分遗址群与单个地点","练习中的泥河湾材料既介绍遗址群又提到其中的发现地点。遗址群包含多个地点。群内某处的发现要注明具体地点和相应记录。",'pathBio','由广及窄查地点',['泥河湾','马圈沟','具体发现'],['遗址群','具体地点','与所属地点对应']],
    ["north-r358-team-log","按记录和绘图任务安排生活史展示分工","活动表按生长阶段整理资料，并要求明确成员分工和观察记录。生活史展示需要把各阶段证据对应到照片。整理者与绘图者共用日期或编号，可以减少错配。",'review','生活史图册交接',['甲核实日期顺序','乙按记录画图','图注与原卡逐条对齐']],
    ["microbes-distribution-detection-limits","从给出的检测表辨析微生物分布证据","微生物可出现在许多环境中。课堂用已有图像或检测表讨论时，应保留采样位置、检测对象和方法。报告的未检测到只代表本次方法和样本没有给出阳性证据。",'records','水质报告边界',['对象','时间','甲类结果'],'该份水样','本次','未检出'],
    ["sort-algal-records-by-documented-water-habitat","按水域记录归档藻类图例，区分产地和颜色","把生物名称、可见颜色和记录水域分栏。教材给的是实例，某种颜色不能替代产地信息。",'table','藻类照片编目',['照片甲','照片乙'],['水域','生物类群'],[['淡水池塘','藻类'],['沿海水体','藻类']],0,0,'颜色须另找证据。'],
    ["separate-an-observed-high-altitude-occurrence-from-a-distribution-limit","分清高海拔见到的植物与整个分布上限","某地点出现过某物种并不能给出其全部分布范围。判断上下限需要足够覆盖范围且口径可比的记录，还要写清观测时段和环境条件。",'rangeRecord','高海拔植物记录',5000,250,'米',1],
    ["limit-deep-habitat-claims-to-observed-evidence","用深海生物记录分开出现证据和分布推断","一次有坐标和深度的生物影像只能直接说明该生物当时在那里出现。判断常见程度和分布边界需要在多个位置与时段按可比方法重复观察。",'rangeRecord','狮子鱼影像',8.3,.1,'千米',0],
    ["separate-an-animal-caption-trait-from-its-reported-range","区分动物图注所写的外形和所报的分布","图10-1的江豚、褐马鸡等图注写外形，另有藏羚羊和大熊猫的概括分布。只比较纸面图注字段，不提供敏感位置。",'branches','动物图注',['形态','分布'],[['长尾',1],['高原东部',2],['耳短',1]]],
    ["water-fish-caption","按图版分栏核对淡水鱼和海水鱼示例","本页图版把鲤鱼、草鱼等和带鱼、鲨鱼等按水域分开排列。",'clues','鱼类水域与名称',[['鲤鱼','淡水','鲤鱼'],['草鱼','淡水','草鱼'],['带鱼','海水','带鱼']]],
    ["pep7u-fungal-survey-locality","给地方真菌资源资料标明地区与时间","本页扩展栏目提及当地食用菌的种类和生产情况。",'archive','当地真菌资料','县志名录','收录种类','年产量表','当年产量','下年产量'],
    ["biotic-abiotic-factor-and-relevance","从生境现场记录辨认相关的生物和非生物因素","生态因素指环境中会影响生物生活或分布的因素。其他生物带来的取食、遮蔽、竞争等影响可属于生物因素；实际光照、湿度和温度属于非生物条件。需要注明所研究对象和具体影响。",'branches','草地环境',['生物','非生物'],[['光照',2],['周围草本',1],['土壤水分',2]]],
    ["adaptation-feature-evidence-by-habitat","用结构或行为证据说明生物如何适应生境","某些结构或行为可帮助生物在相应条件下完成取食、保水或温度调节等活动。判断适应意义要找特征影响这一功能的证据。生物同处一地并不证明每个特征都有同一功能。",'compareProof','叶片水分损失','保护层','较薄','较厚','环境湿度','克',6,3,2],
    ["match-plant-cover-comparisons-to-long-term-rainfall-rather-than-weather","给植被差异配对相同时间尺度的降水记录","第73页图7-1-1、图7-1-2并列沙漠与热带雨林的植被差别，正文联系年降水量。照片本身没有给出拍摄当天的降水量。",'filter','地区降水记录',['多年年均','当日天气','多年气温'],'降水值',[0,1],'多年尺度',[0,2],0],
    ["place-dry-season-and-rainy-season-leaf-states-on-one-local-calendar","按当地干湿季给同一种树的叶片变化配时段","第83页说明瓶树在旱季落叶、雨季长新叶，与其生境旱季长、雨季短相适应。正文给出季节相对顺序。",'woodland',0],
    ["distinguish-drawn-fur-from-a-measured-thermal-effect","区分图中可见的家兔被毛与解释中的保温效果","图8-32的家兔照片与相邻文字给出被毛外形以及粗毛、绒毛作用的解释。只审纸面照片与文字证据。",'archive','被毛证据','照片','有被毛','图签','粗毛和绒毛','保温实测值'],
    ["earthworm-soil-evidence","从蚯蚓活动痕迹辨认它与土壤的关系","蚯蚓与土壤的关系可以用剖面图说明。图中通道能支持关于土壤孔隙的判断，土壤养分状况则需要另有资料。",'soilFace',0],
    ["highland-trait-evidence","从高原畜种介绍中分出环境适应和生产特点","资料分别介绍犏牛适应高原环境的能力与乳肉生产特点。",'branches','高原畜种',['适应环境','生产特点'],[['耐寒',1],['耐低氧',1],['产奶量',2]]],
    ["pep7u-repeated-closure-times","由昼夜开闭辨别对环境变化的反应","复习页以蒲公英的昼夜变化引出生命活动的判断。",'tideDay','蒲公英','白天张开','傍晚闭合',1,0],
    ["pep8l-growth-factor-categories","给植物生长资料区分自身特点和环境信息","项目背景介绍植物本身的状态及周围环境都可能影响表现。",'branches','园艺展板',['植株本身','所处环境'],[['光照时长',2],['土壤水分',2],['叶的形状',1]]],
    ["jishao-r354-one-feature-two-explanations","为同一形态特征保留材料中提到的两种作用","适应环境的资料页分别介绍瓶树和耳廓狐，描述耳廓时既提到散热又提到听觉。一项形态特征可能有多种作用。做笔记时，可以让同一部位分别连向资料中明确提到的每一种作用。",'archive','耳廓狐','热交换资料','有助散热','听觉资料','收集声波','体温实测值'],
    ["jishao-r354-organism-or-setting-changes","辨别适应环境的特征和生物对环境的影响","图文练习一方面列出适合不同生境的形态，另一方面让读者辨认生物带来的环境变化。看问题的落脚点。结构怎样适合生活条件，讲的是适应。生物使周围哪些条件改变，讲的是影响环境。",'branches','作用方向',['适应环境','改变环境'],[['保水表皮',1],['蚯蚓松土',2],['树荫降温',2]]],
    ["jishao-r357-two-factors","给鼠妇出现地点的明暗和干湿分别做标记","教材比较庭院中不同地方的观察，引出非生物因素问题。两个地点若明暗和干湿都不同，只凭出现记录还不能分清是哪一项因素在起作用。",'records','鼠妇记录',['光照','湿度','对象'],'阴暗','潮湿','鼠妇'],
    ["biotic-relationships-from-outcomes","按受益与资源关系区分捕食、竞争与合作","捕食涉及一方直接取食另一方。竞争表现为不同个体或物种对有限共享资源的争用。某些相互作用使双方获得益处。空间接近本身只提供发生关系的线索。",'relations','水域食物资源',['鱼甲','鱼乙','小动物'],[[0,1,'争用有限的小动物资源','竞争'],[0,2,'鱼甲取食小动物','捕食']],'先分清比较的是哪两个对象。'],
    ["label-cooperation-and-feeding-as-different-relational-edges-in-one-scene","在同一自然场景里分开标注协作与摄食","第78页并列狼群协作与兔取食草、猎豹取食羚羊的例子，区分同种的行动配合与不同种的取食关系。",'relations','共同捕猎',['个体甲','同种乙','猎物'],[[0,1,'配合包围','协作'],[0,2,'甲取食猎物','捕食']],'合作并不描述谁被吃。'],
    ["keep-neighbor-shelter-and-shared-prey-competition-separate-in-a-web","把邻巢的庇护作用和共同猎物的竞争分开","第81页写雪雁借相邻雪鸮巢的防御获得庇护，并另写北极狐与雪鸮均以旅鼠为食。不同关系作用在不同对象之间。",'relations','邻巢的作用',['雪鸮','雪雁','北极狐'],[[0,1,'雪鸮防御使邻巢也受益','邻巢庇护'],[0,2,'同食有限的旅鼠','竞争']],'两条关系涉及不同对象。'],
    ["jishao-r354-two-sides-of-a-living-link","给两种生物分别列出它们从关系中得到的好处","教材用不同生物之间的实例对比一方得利而另一方受害与双方都受益的情况。某一方有收获并不表示另一方也有收获。判断双方得益要找到分别对应两种生物的证据。",'table','互惠关系',['开花植物','访花蜂'],['提供','获得'],[['花蜜','传粉帮助'],['传粉帮助','花蜜']],0,1,'本例已记录有效传粉。'],
    ["predation-teamwork-evidence","从谁吃谁和谁共同搬运辨别生物关系","捕食需要一种生物取食另一种生物的证据。同种个体共同完成任务能体现种内合作，仅仅靠近还不足以判断。",'relations','捕食和搬运',['瓢虫','蚜虫','蚂蚁甲','蚂蚁乙'],[[0,1,'瓢虫取食蚜虫','捕食'],[2,3,'合力搬运种子','合作']],'同一画面里可有多对关系。'],
    ["ecosystem-types-and-resource-service","从生态条件和服务证据辨别常见系统类型","不同生态系统在气候、水体、生产者和人类管理强度等方面可有鲜明差异。森林可保持水土；湿地可调蓄和提供生境；农田依靠有目的的管理。许多服务需要具体的监测条件才能评价。",'filter','典型河漫滩湿地',['河漫滩湿地','常年深水湖心','干燥沙丘'],'经常受水影响',[0,1],'浅水或裸露地表',[0,2],0],
    ["ecobottle-project-balance-and-controls","用生态瓶模型权衡光照、组成与观察条件","生态瓶用较小尺度表示部分生态过程。比较两瓶时要写清是否封闭、接受光的情况和内部组成。最好先用教师提供的图像和指标核对，不以动物数量多作为模型稳定的标准。",'compareProof','生态瓶光照示例','光照','弱光','强光','瓶内组成','观察格',3,5,8],
    ["separate-habitat-types-and-ecosystem-service-records-when-comparing-forest-scenes","用雨林与桉树林图先识别生境，再核对服务记录","第81页并列热带雨林和桉树林照片，正文从地形气候、生境差异及生态系统服务解释生态系统多样性。",'archive','森林图版','雨林照片','树冠外观','桉林照片','林木分布','涵水实测量'],
    ["place-an-ecosystem-photo-under-a-type-and-the-larger-system","给一处生态系统的照片补上所属类型和更大范围","第10页图1-3列出荒漠、森林、农田等照片；正文把生物圈、陆地湿地海洋类型、森林和局地实例分层说明。",'pathBio','从具体到整体',['这片森林','森林生态系','陆地类型','生物圈'],['实例','一类生态系统','更大的类别','地球上全部生物及其环境']],
    ["fill-matching-ecosystem-role-columns-with-local-evidence-and-an-open-gap","用同一组生态角色字段比较两份地方记录","第91页收集活动要求从生产者、消费者与分解者三个角度分析不同系统。栏目支持按同一功能项比较纸面资料。",'table','两地生态角色',['陆地','水域'],['生产者','消费者'],[['绿草','食草动物'],['水草','食水草动物']],0,0,'固定角色列，换一行比较。'],
    ["jishao-r354-one-boundary-two-columns","在同一片区域内找齐生物和非生物环境","章节开头从树林、池塘和农田举例，说明生态系统包括一定区域内的生物及其非生物环境。先明确区域，把生物和非生物环境分为两栏，再联系材料说明它们之间的作用。只写生物名录没有覆盖整个生态系统。",'pondImage',1],
    ["jishao-r354-includes-versus-affects","辨认生态系统概念图中的组成关系与相互作用","章末概念图用不同的连线标出生态系统的组成，并表示生物与非生物环境之间的影响。“包括”引出同一类中的若干项目，“影响”则要求说明哪一方使另一方的情况产生了变化。",'branches','概念图连线',['包含','相互作用'],[['环境含水',1],['兔吃草',2],['光影响草',2]]],
    ["jishao-r357-ecosystem-inventory","核对生态系统组成表是否漏记环境","生态系统章首列出不同生物成分和非生物环境，强调整体关系。生态系统除了生物成分还包括非生物环境，各成分之间存在相互作用。",'pondImage',0],
    ["pond-abiotic-columns","把池塘生物与非生物条件分栏","生物栏记录池中或岸边的生物，条件栏记录水、温度、空气、光等。生物的数量即使用数字表示，仍是生物信息。",'branches','池塘清单',['生物','环境条件'],[['鱼',1],['水温',2],['光照',2]]],
    ["distinguish-a-plant-input-effect-from-a-whole-biosphere-benefit-claim","分开判断植物原料变化和整个生物圈的结果","第50页概念检测比较“二氧化碳是植物光合作用原料”和“提高大气浓度对生物圈有利”这两层说法。",'archive','原料与整体','光合作用图','CO₂ 是原料','某株记录','该株变化','全圈都受益'],
    ["keep-a-biosphere-reserve-count-tied-to-the-programme-and-report-date","为生物圈保护区数量注明名录和截止日期","第90页“保护生物圈”材料说明一个具体的国际计划，并用截至某月的已列入数量说明情况。数字的对象和截止时点均有注明。",'records','保护区名录',['范围','时点','数量单位'],'指定计划名录','截至原表月份','保护区个数'],
    ["label-pressure-response-and-self-regulation-on-a-concept-map","在生态图中注明压力、管理措施和系统自我调节","本章小结用概念图分支标记人类活动对环境的正负影响、保障生态安全的措施与系统自我调节能力。",'branches','恢复概念图',['压力','管理','恢复迹象'],[['游客激增',1],['分区管理',2],['植被回稳',3]]],
    ["north-r358-plant-questions","按植株活动与生物圈影响归类章首问题","第四章目标同时涉及植物自身活动和生物圈中的碳氧平衡。一株植物在做什么和众多植物对大气有什么影响，所需的资料尺度不同。",'branches','问题尺度',['单株活动','生物圈'],[['该株蒸腾',1],['全球碳循环',2],['该株开花',1]]],
    ["map-life-functions-to-multiple-habitats","按活动功能标出动物使用的不同栖息地","一些动物会在不同地点觅食、筑巢或繁殖。保护范围能否维持一个种群，需核对每个关键活动所依赖的场所以及相互可达性。",'landWater'],
    ["separate-shared-water-layer-from-shared-diet-in-fish-records","把淡水鱼的栖息水层与食物记录分开比较","第80页并列鲢鱼、鳙鱼、草鱼、青鱼图注，分别描述水层或活动位置和常见食物。",'table','水层与食性',['草鱼','青鱼'],['活动水层','主要食物'],[['部分重合','水草'],['部分重合','螺和蚌']],1,0,'重合不等于全部相同。'],
    ["cite-the-surrounding-habitat-clue-rather-than-an-organism-name-alone","据照片背景指出生境线索和仍需查的条件","第14页第3题让学生从现场照片推测生活环境并说出依据。图中有海带与岸边水面、仙人柱与疏旷背景等组合。",'soilFace',1],
    ["keep-daytime-and-nighttime-sightings-in-separate-activity-windows","分开白天与夜间的动物活动记录再作判断","第74页分别举昼行与夜行的动物。页中的例子说明活动时段可不同，题目只比较已给自然观察摘要。",'tideDay','同一草地示例','见到蝴蝶','记录夜蛾',0,1],
    ["pep7u-porpoise-food-region","将哺乳动物的分布地点与取食信息分栏","猕猴、亚洲象和江豚的资料将栖息地和食物来源分列。",'records','长江江豚',['主要分布','主要食物','类群'],'长江中下游一带','鱼','哺乳动物',1],
    ["pep7u-nodule-place-grammar","区别植物身上的结构与其中生活的生物","图文以豆科植物根上的根瘤为例提出问题。",'records','生活地点',['植物','所在结构','居住者'],'豆科植物','根瘤','根瘤菌',1],
    ["suke-r356-swallow-nest-record","把家燕巢址与鸟的活动分别写入图注","课末报告活动配有家燕巢穴图片，提示用图文展示观察信息。鸟巢所在的位置可以从环境线索中识别，是否有亲鸟往返还要另看行为记录。",'archive','屋檐照片','画面','有巢','背景','屋檐下','亲鸟在喂食']
  ],{archive,records,table,pathBio,review,rangeRecord,branches,clues,compareProof,filter,woodland,soilFace,tideDay,relations,pondImage,landWater});


  const cropBudget=()=>['推演一份简化的还田账。移动秸秆分配线，再改变每份还田成本。只追踪秸秆中的物质与已列成本，不把返回田间等同于当季全部吸收。',[R('留田',0,10,4,'份'),R('每份成本',1,8,3,'元'),C('突出',['留田','移出'])],([a,b,k])=>{
    const d=k?10-a:a;
    return [head('秸秆 10 份 · 收获物另记')+repeat(10,i=>{
      const x=33+32*i;
      return tap(0,i+1,rect(x-14,47,28,50,i<a?mint:peach,3)+repeat(3,j=>line(x-9+j*6,87,x-5+j*6,58,ochre,3))+line(x-11,74,x+10,72,earth,2));
    })+line(17+32*a,39,17+32*a,102,ocean,3)+arrow(17+a*16,97,91,117,k?fog:teal)+arrow(177+a*16,97,269,117,k?orange:fog)+
      tag(91,132,'还田 '+a+' 份',143,k?paper:mint)+tag(269,132,'移出 '+(10-a)+' 份',143,k?peach:paper)+track(0,a,10,17,178,320),
      (k?'移出':'还田')+'的物质占 '+d*10+'%。'+a+' 份 × '+b+' 元/份，列支 '+a*b+' 元。还需其他环境影响记录。'];
  }];
  const habitatReserve=(name,second,a,b,c)=>['把两种保护措施分开启动，再同时保留。点击左右示意图切换记录，核对每项行动能留下哪类证据。',[C('原地保护',['未列','列入'],1),C(second,['未列','列入'])],([i,j])=>{
    const houseGlass=path('M208 132V82L270 54L331 82V132Z',wash,slate,2)+line(270,54,270,132,slate,2);
    return [split('原生境',second)+tap(0,1-i,rect(10,49,160,104,i?mint:fog,5)+
      fade(i?1:.32,repeat(6,n=>tree(39+n%3*48,102+38*Math.floor(n/3),1.23))+path('M17 143Q32 103 57 145Q97 132 136 150','none',sea,5)))+
      tap(1,1-j,rect(190,49,160,104,j?mint:fog,5)+fade(j?1:.32,houseGlass+
        (c?repeat(3,n=>rect(219+35*n,93,28,33,ivory,4,clay)+repeat(3,u=>oval(224+8*u+n*35,103+u*7,3,5,[ochre,clay,leaf][n]))):repeat(3,n=>tree(231+39*n,129,.87)))))+
      repeat(2,n=>tap(n,1-[i,j][n],tag(91+178*n,173,[i,j][n]?'已列入':'添加措施',126,[i,j][n]?ocean:paper,[i,j][n]?paper:ink))),
      name+' · '+(i?a+'。':'')+(j?b+'。':'')+(i&&j?'两方面互补，仍需后续评估。':i||j?'当前只列一种途径。':'还没有列出措施。')];
  }];
  const reserveOverlap=()=>['叠合两张功能图。蓝圆为涵养水源，绿色方块为维持多样性。按地块和按功能登记分别汇总，再对照重复计数。',[C('涵养水源',['隐藏','显示'],1),C('维持多样性',['隐藏','显示'],1),C('口径',['地块','功能条目'])],([a,b,k])=>{
    let t=0,n=0,d=0;
    const map=repeat(12,j=>{
      const x=43+j%4*47,y=47+45*Math.floor(j/4),m=a&&j%3!==1,l=b&&j>4;
      t+=Number(m)+Number(l);n+=Number(m||l);d+=Number(m&&l);
      return rect(x,y,43,41,m&&l?peach:fog,5)+(m?dot(x+13,y+21,8,blue):'')+(l?rect(x+23,y+13,16,16,forest,3):'');
    });
    return [head('等大地块 · 两项功能可重叠')+map+tag(286,67,'重叠 '+d+' 格',114,peach)+tag(286,108,k?'条目数':'地块数',114,ocean,paper)+words(286,158,k?t:n,92,forest,26),
      '功能记录 '+t+' 项，涵盖 '+n+' 块。'+(k?'一地多项要逐条保留。':'汇总地块时重复的 '+d+' 格只计一次。')];
  }];
  const versionList=()=>['对照两个版本的模拟名录。调整同一条目的两次登记，核查“调级”和“新列入”分别需要什么证据。',[C('旧版',['未列','一级','二级'],2),C('新版',['未列','一级','二级'],1)],([a,b])=>{
    const note=!a&&!b?'两版均未列':!a?'新增列入':!b?'新版未列':a===b?'原级保留':'调整级别';
    return [head('模拟名录 · 同一物种')+arrow(133,56+43*a,226,56+43*b,orange,3)+repeat(2,j=>repeat(3,i=>{
      const ok=[a,b][j]===i;
      return tap(j,i,tag(72+216*j,56+43*i,(j?'新 · ':'旧 · ')+['未列','一级','二级'][i],119,ok?ocean:paper,ok?paper:ink));
    }))+tag(180,180,note,202,mint),note+'。已列 '+[a,b].filter(Boolean).length+' 次。不能由纸面级别推断野外数量或物种消失。'];
  }];
  const statusHistory=(name,event,earlier,later,q)=>['移动时间界线，只引用截止点以前的证据。切换是否有后续可比观察，比较单次事件和连续状态能支持的判断。',[R('截止',1,4,q,'期'),C('后续观察',['缺记录','补入模拟记录'])],([n,h])=>{
    const rs=[earlier,event,h?later:'缺记录',h?later:'缺记录'];
    return [head(name+' · 截至第 '+n+' 期')+line(50,105,308,105,fog,4)+line(50,105,50+(n-1)*86,105,teal,4)+
      repeat(4,j=>tap(0,j+1,dot(50+j*86,105,9,j>=n?fog:j===1?orange:teal)+tag(50+86*j,j%2?136:71,j<n?rs[j]:'未到',86,j<n?mint:fog)))+track(0,n-1,3,50,179,258),
      (n<2?'尚未看到“'+event+'”记录。':'已有“'+event+'”记录。')+'后续可比资料 '+(h*Math.max(0,n-2))+' 期。'+(h&&n>2?'只在记录范围内判断持续情况。':'暂不能推断后续状态。')];
  }];
  const pondCompare=(name,what,caveat,q)=>['两张等面积、同视角的示意图各有 16 格。拖动后图覆盖格数并切换显示层，区分画面记录与未被记录的指标。',[R('后图着色',0,16,q,'格'),C('观察',['景观','方格','缺测指标'])],([n,k])=>{
    return [split('早期记录','后期记录')+repeat(2,j=>{
      const a=j?n:10;
      return repeat(16,i=>{
        const x=23+34*(i%4)+178*j,y=50+28*Math.floor(i/4),hit=i*5%16<a;
        return rect(x,y,k?32:34,k?26:28,k===2?fog:hit?forest:sea,k?2:0)+(k===2?words(x+15,y+18,'?',20,slate,12):'');
      })+words(90+j*178,185,k===2?'缺测':a+' / 16',148);
    }),name+' · '+what+'较早期'+(n===10?'没有变化。':(n>10?'增加':'减少')+abs(n-10)+' 格。')+(k===2?caveat+'没有提供，不能用色块代替。':'只统计所见范围。')];
  }];
  const nestCheck=()=>['切换十只模拟巢箱的记录类型。仅看到安装照片时，不给占用情况填零。补入同一时期的示例巡护表再读比例。',[C('记录',['安装照','占用巡护表']),R('表中占用',0,10,3,'只')],([k,n])=>[
    head(k?'同一时段 · 模拟巡护':'安装照片 · 10 只巢箱')+repeat(10,i=>{
      const x=44+i%5*68,y=64+60*Math.floor(i/5);
      return rect(x-16,y-9,32,37,k?i<n?mint:paper:peach,4,earth)+path('M'+(x-23)+' '+(y-7)+'l23 -17l23 17Z',clay)+dot(x,y+6,10,k&&i<n?forest:slate)+words(x,y+11,k?i<n?'✓':'–':'?',17,paper);
    })+track(1,n,10),(k?'占用 '+n+' / 10，比例 '+n*10+'%，只计本次调查。':'目前只能确认安装数。假设占用 '+n+' 只时，仍需展开巡护表核实。')+'占用并不代表繁殖成功。']];
  register([
    ["straw-return-budget","把秸秆中物质的去向与还田方案的代价并列","分析秸秆利用方案时，追踪营养物质能否回到农田，再比较劳动、成本与环境影响。",'cropBudget'],
    ["protected-species-observation-and-reporting","用公开渠道核实野生动植物保护记录","识别某种野生生物应核对可用的图鉴和主管部门公开信息，避免因摄影或采集干扰。发现受困或受伤个体可请可信成年人协助，向当地主管部门或专业机构报告。公开展示可用概略区域保护敏感位置。",'review','野生鸟类公开记录',['远观并保留概略区域','核对图鉴与可靠公告','展签去除敏感巢位']],
    ["germplasm-storage-and-living-habitat","区分保存种质资料与维持生境中持续更新","种质资源保存可以保留能够利用的种内差异。自然生境保护让种群在当地继续繁殖并与其他生物和环境相互作用。保存对象、可用性与野外长期存续应分别评估。",'habitatReserve','本地品系','种质保存','保持野外相互作用','保存种内差异',1],
    ["index-variety-photos-under-the-named-species-or-organism-group","为品种照片保留品种标签和所属生物的名称","第9页图1-2分别展示不同品种的金鱼、菊花和狗，各组把共有的生物名称与多张品种照片分层标注。",'clues','金鱼编目示例',[['照片甲','金鱼','品种一'],['照片乙','金鱼','品种二'],['照片丙','金鱼','品种一']]],
    ["label-overlapping-protection-functions-without-adding-area-twice","同一片保护地可支持多项生态功能","页边栏以水源涵养、生物多样性和水土保持等举例介绍重要生态功能，强调生态保护红线所涉及的空间范围。",'reserveOverlap'],
    ["compare-dated-conservation-list-entries-without-equating-a-status-change-with-disappearance","对读两个年代名录，区别调级、首次列入和已无记录","第112页以2021年名录调整为资料，分开说明原有物种保留、若干物种调整保护级别与新增列入。练习只辨纸面列表变化。",'versionList'],
    ["distinguish-where-protection-occurs-from-where-a-wild-population-still-needs-evidence","读植物园的迁地记录与野生生境变化时分别注明地点","第115页以国家植物园说明迁地保护，另一处野生植物原有生境的状态仍需独立记录。只读植物所在地和记录对象。",'table','出生地点与范围',['保护中心','野外生境'],['今年幼崽','多年趋势'],[['2 只','缺记录'],['缺记录','缺记录']],0,0,'未观察项均保留为空缺。'],
    ["distinguish-rare-species-examples-and-types-of-conservation-in-a-concept-map","在概念图中分清珍稀物种实例和保护方式两个分支","第121页概念图将我国珍稀动植物及其例子，与资源保护和迁地保护等安排在不同分支。练习只读这两支。",'branches','保护概念图',['包括','威胁','措施'],[['系统类型',1],['生境破碎',2],['就地保护',3]]],
    ["audit-a-class-biodiversity-caption-against-the-captioned-record","给保护多样性展板的图片说明核对证据范围","第92页素养小结要求关注生物资源和多样性保护，并能宣传其意义。题面采用学生虚构展板，围绕信息准确和结论边界改写。",'archive','校园池塘','照片','可见景物','图注','本年拍摄','多年多样性'],
    ["wild-horse-return","区分普氏野马放归记录与野外持续生存证据","阅读保护历程时，分开放归的时间、地点与多年后种群活动和繁殖的记录。",'statusHistory','普氏野马','放归事件','此前资料','野外观察',2],
    ["eco-rule-scope","按保护对象和适用范围整理生态保护规定","读生态保护材料时，标出受保护的对象、适用地点、行为要求与承担责任的人。",'records','公园模拟规定',['时间','地点','限制行为'],'繁殖季','湖心鸟岛','进入'],
    ["pep8l-swallow-query-scope","区分个体繁殖和生物多样性保护两类导问","单元导问把燕子养育后代、亲子相似与保护多样性等问题并列。",'archive','亲鸟与保护','育雏观察','喂食记录','保护地档案','保护范围','全种数量'],
    ["pep8l-living-collection-site","说明就地保护与迁地保护怎样互相补充","教材介绍两种保护途径，并指出实践中可以结合使用。",'habitatReserve','珍稀树木','异地植物园','保留原生境','在异地保存植株',0],
    ["jishao-r357-conservation-scope","区分繁殖个案与物种保护成效","本页把动物繁殖的应用与濒危物种保护联系起来。新生个体是繁殖记录。评价物种的总体状况，还要看多地、多时段的种群资料。",'statusHistory','保护中心幼豹','幼豹出生','此前资料','个体观察',3],
    ["chinese-rare-species-and-field-record-scope","用我国珍稀动植物实例核对物种与生境记录","长江江豚是淡水哺乳动物，银杉和珙桐是植物。保护地、物种名录和现场记录分别回答不同问题，园圃标签要区分采集来源与现有栽植地。",'clues','珍稀动植物示例',[['银杉','植物','陆生'],['珙桐','植物','陆生'],['长江江豚','哺乳动物','淡水']]],
    ["compare-species-checklist-editions-with-a-matched-counting-scope","按名录版本区分条目增长与野外物种变化","名录记录某一版本认可并收录的条目。范围、认定或分类修订都可能改变记录数。真实的野外变化需要可比的观察证据。",'table','名录的条目数',['鸟类','哺乳动物'],['2024 名录','实际增减'],[['1505 种','待调查'],['694 种','待调查']],0,0,'条目数不能代替可比野外调查。'],
    ["name-the-shared-limited-resource-before-classifying-intraspecific-competition","说明同种个体争用的资源后再判断种内竞争","第77页下段用同种个体争食等说明种内斗争，正文也列食物、空间等不同资源。",'relations','同种个体竞争',['鹿甲','鹿乙','有限草料'],[[0,1,'争用同一份有限草料','种内竞争'],[0,2,'鹿甲吃草','取食']],'先说明资源是否有限。'],
    ["read-visible-lake-change-without-counting-its-species-from-a-photo","从湖面前后图区分可见变化与水生物种结论","太湖案例配有两幅环境图并描述水质与水生生物面临的压力。只比较静态景观和虚构名录证据，不从图推断水质数值、成因或操作方式。",'pondCompare','模拟湖面','可见漂浮斑块','鱼类名录',5],
    ["distinguish-a-park-system-list-from-one-sites-species-list","分清国家公园名单与公园内物种记录的范围","第83页并列自然保护区案例、首批国家公园名单和全国陆域重点保护种类比例。练习只读虚构公园列表、对象及覆盖范围。",'records','模拟公园清单',['表名','行数','计数单位'],'首批国家公园名称','3 行','座',2],
    ["jishao-r354-first-record-and-local-impact","把外来物种出现的记录与当地影响的记录分栏","练习里的历史材料分别交代一种动物传入的时间、数量变化和当地草场受到的影响。首次出现的记录能说明何时观察到某种生物。若要说明当地资源或其他生物发生了变化，还需相应的前后资料。",'archive','地方纪事','首次观察','外来动物','本地可食草量','草料减少','唯一成因'],
    ["native-alien-invasive-evidence-chain","从来源、扩张和影响证据区分外来与入侵","外来物种经人为活动引入其原有自然分布范围以外的地区。能否持续建立和是否造成生态影响需要分别验证。若记录显示扩张且与本地物种竞争资源等影响相关，需报告专业机构核验。",'required','外来扩张影响证据',['外来来源','扩张记录','影响记录'],[1,2,2]],
    ["first-record-date","分开外来植物首次发现时间和后来记录的分布范围","黄顶菊资料按两个年份分别介绍发现情况和涉及地区。",'table','黄顶菊的两次记录',['早期','后来'],['株数','涉及地区'],[['数株','待核'],['待核','十余县市区']],0,0,'不同单位不可直接相减。'],
    ["separate-local-plant-distribution-abundance-and-use-records","将本地植物资源的分布、数量和利用记录分别取证","分布记录回答在哪里，数量记录回答指定范围内有多少，用途或旧档案则说明人们怎样利用。写报告时交代每份证据的日期、地点和方法。",'records','资源档案样例',['分布记录','数量记录','利用记录'],'示例林地甲','本次记录八株','观赏用途',2],
    ["match-a-plant-photo-feature-to-its-part-without-using-it-to-claim-rarity","把银杉照片上的可见部位和种群状态证据分栏","第109页配银杉图及叶的形态描述，文字另述分布和数量。可见部位与种群多少须由不同证据说明。",'archive','银杉资料','叶部照片','叶片外形','分布资料','记载地区','全区总株数'],
    ["separate-a-gap-in-observation-records-from-an-actual-absence-in-a-conservation-timeline","区分长期未见记录、后来确认有观察和数量趋势","第117页黑嘴鸥短文按时间叙述长期缺记录、再次确认存在及后来数量变化，给出不同类型的证据。",'statusHistory','黑嘴鸥记录','确认出现','缺记录','再次出现',2],
    ["pep8l-panda-event-series","区别一次出生记录与长期繁育状况","大熊猫的故事先记下一次出生事件，再提到此后多年遇到的困难。",'statusHistory','大熊猫资料','幼仔出生','旧档案','繁育记录',2],
    ["pep8l-protection-stamp-evidence","分清珍稀植物宣传材料和种群资料","本页的百山祖冷杉邮票配合生物多样性保护练习。",'archive','百山祖冷杉','邮票图像','设计所画','票面文字','所标名称','种群增长'],
    ["insect-life-stage-crop-effect","按生活阶段和具体作用判断昆虫与作物的关系","评价昆虫对作物的影响要辨明种类、阶段、行为和观察指标。取食叶片和传递花粉作用于不同结构，二者的记录应分别解释。",'table','同一蛾的不同阶段',['幼虫','成虫'],['作用部位','活动记录'],[['叶片','取食'],['花的柱头','传粉']],0,0,'比较同一物种本例中的两项具体活动。'],
    ["carbon-action-scope","为低碳生活建议标清比较范围","章末材料引导思考低碳生活和植物的作用。比较两份资料时要区分一次活动、一个家庭与区域总量，说明计入哪些环节。",'records','旧纸再利用',['统计对象','统计时段','记录内容'],'一个班','一周','再利用量'],
    ["forest-work-shift","从林业工作变化区分木材利用和森林维护","沿林区人物经历整理采伐、造林和管护任务，再区分木材产出和生境维护等不同目标。",'table','林区工作日志',['早期','后来'],['记录','关注点'],[['木材产量','木材利用'],['幼树成活','森林管护']],0,1,'同一地区的两类记录。'],
    ["match-a-conservation-announcement-to-a-separate-outcome-record","为保护行动另找能说明环境结果的记录","第4页分别列举国家公园、保护区等行动与生态环境改善的总体叙述，配图没有为某一地点提供改善的前后数据。",'pondCompare','草地保护示例','草地覆盖','政策因果证据',13],
    ["separate-sanjiangyuan-designation-milestones-from-monitoring-years","分别登记三江源保护节点和生态指标年份","阅读材料分别给出三江源划定自然保护区、批准国家级自然保护区和成为国家公园的年份，并描述植被、水源与动物等方面的变化。",'branches','三江源资料',['保护节点','生态指标'],[['设立日期',1],['植被覆盖率',2],['指标年份',2]]],
    ["match-an-environmental-measure-to-what-its-indicator-can-test","为不同绿色措施选择能检验其直接作用的指标","正文和图7-2-5至图7-2-7分别讨论能源利用、垃圾分类与水资源节约等措施，不同措施对应不同结果。",'table','绿色方案',['垃圾分类','节约用水'],['直接指标','计量示例'],[['正确投放','百分比'],['用水总量','立方米']],0,0,'观察等长时段及相同对象。'],
    ["read-plant-structure-and-environmental-role-as-separate-table-columns","分清浮岛图表中的植物结构栏和已列环境作用","自测表分别列水域植物的根系结构与同页记录的环境作用，并配生态浮岛示意。只读原表栏目和证据适用范围。",'table','浮岛原表分栏',['甲记录','乙记录'],['根系特点','作用依据'],[['根系发达','查甲作用栏'],['根系发达','查乙作用栏']],1,0,'保留原表逐行对应关系。'],
    ["school-eco-plan","把校园环保目标写成可以复查的行动计划","行动计划要写明原有情况、目标、人员分工和检查时间，随后用同口径资料评估变化。",'review','一次性用品减量',['登记一周原用量','列明目标与责任人','同一周长复核用量']],
    ["pep8l-nest-week-results","区别爱鸟活动的实施记录和实际成效","练习资料介绍爱鸟周的宣传活动以及人工巢箱等实例。",'nestCheck'],
    ["pep8l-conservation-promise","把人与自然和谐共生的愿望写成可核对的行动","结语邀请同学思考继续学习生物学与珍爱生命的联系。",'review','春游观察约定',['留在允许通行区','远观并避免扰动','离开前核对废弃物']],
    ["jishao-eight-upper-carbon-job","把碳排放管理的岗位记录与个人倡议分栏","从职业资料中找出碳排放管理员的职责，并把职业介绍与个人倡议分开。 年度表保留了各月的核对记录，能说明已经完成数据汇总。",'branches','排放资料',['岗位记录','个人倡议'],[['月报汇总',1],['核对凭据',1],['呼吁步行',2]]],
    ["jishao-r354-glacier-photo-and-climate-record","辨认冰川照片与多年气温记录各能说明什么","拓展阅读介绍温室效应加剧可能带来的环境变化，并配有冰川景象的照片。一幅照片提供的是特定地点和时刻的景象。要说明某地多年的气温变化，应当比较同一基准下逐年的记录。",'archive','冰川照片','照片','冰面形态','图注','时间地点','多年气温']
  ],{cropBudget,review,habitatReserve,clues,reserveOverlap,versionList,table,branches,archive,statusHistory,records,relations,pondCompare,required,nestCheck});


  // Schematic anatomy. All callouts refer to a two-dimensional conceptual cut,
  // never an individual's health records, laboratory instructions or decisions.
  const defenseSkin=(q)=>['切换皮肤剖面和体内细胞示意。移动对象选择器，看看不同形状是否都能由同一类防御处理。仅作功能定位。',[C('位置',['体表屏障','体内吞噬细胞'],q),C('形状',['圆形','方形']),C('标记',['轮廓','结构名称'])],([k,a,b])=>{
    const obj=(x,y)=>a?rect(x-6,y-6,12,12,plum,2):dot(x,y,7,plum);
    const cell=path('M197 127Q202 106 224 105L247 92Q264 86 257 104Q298 115 279 143Q270 168 246 157Q204 181 197 127Z',k?mint:ivory,teal,2)+oval(225,132,13,8,teal);
    return [board(wash)+rect(0,61,360,139,peach,0)+repeat(20,i=>rect(i%10*36,54+21*Math.floor(i/10),35,20,k?sand:orange,6,earth,1))+
      cell+repeat(3,i=>obj(62+44*i,26+i*5))+(k?dot(254,126,14,ivory,teal,2)+obj(254,126):repeat(3,i=>line(62+44*i,43,62+44*i,51,plum,2)))+
      (b?tag(84,123,'皮肤屏障',115,k?paper:mint)+tag(259,180,'吞噬细胞',115,k?mint:paper):'')+
      tap(0,1-k,tag(75,175,k?'回到体表':'查看细胞',126,ocean,paper)),
      (a?'方形':'圆形')+'符号 · '+(k?'图中吞噬细胞包围吞入的对象。':'完整体表阻挡外来物。')+(b?'名称用于定位，':'比较不同形状，')+'这两类机制都属于非特异性防御。'];
  }];
  const matchingImmune=(q)=>['用不同端部表示抗体，用形状表示两种抗原特征。改变配对并移动两者距离，看结构对应和位置接近是否同时满足。',[C('抗原特征',['圆头','三角'],q),C('抗体端部',['弧形','折角']),R('靠近',0,10,7,'格')],([a,b,n])=>{
    const ok=a===b,t=ok&&n===10,x=237-9*n,c=t?forest:plum;
    return [head('识别模型 · 概念形状')+path('M49 106H93L139 75M93 106L139 137','none',teal,13)+repeat(2,i=>{
      const y=75+62*i;
      return place(145,y,path(b?'M6 -17L-11 0L6 17':'M6 -17Q-20 0 6 17','none',forest,6))+
        place(x,y,a?path('M-10 0L8 -16V16Z',c):dot(0,0,10,c))+line(x+9,y,x+31,y,c,5)+dot(x+38,y,13,c);
    })+track(2,n,10),
      '特征'+(ok?'对应':'不对应')+'，距离还差 '+(10-n)+' 格。'+(t?'简图表示对应结合。':ok?'拖到最近，观察结合位置。':'靠近本身不能替代识别。')+'图形不表示真实分子轮廓。'];
  }];
  const immuneTrace=(name,q)=>['固定第一次识别对象为甲。对齐两个起点，拖动同一观察时点。比较换成另一对象后还能否沿用“再次”这一标题。曲线只示意相对反应，不预测个人情况。',[C('第二幅图',['再次遇甲','初次遇乙'],q),R('相对时点',0,6,3,'格'),C('对照',['叠图','分图'])],([k,n,b])=>{
    const values=[[0,0,1,3,4,3,2],k?[0,0,1,3,4,3,2]:[0,2,6,8,7,5,3]],X=(i,j)=>b?32+168*i+21*j:42+46*j,Y=v=>151-11*v;
    return [head(name+' · 蓝为初次遇甲')+repeat(2,i=>{
      const c=i?clay:blue;
      return line(X(i,0),151,X(i,6),151,slate,1)+repeat(6,j=>line(X(i,j),Y(values[i][j]),X(i,j+1),Y(values[i][j+1]),c,i?3:5,i?'6 3':''))+
        line(X(i,n),61,X(i,n),151,c,1,'4 3')+dot(X(i,n),Y(values[i][n]),i?4:7,c)+words(90+176*i,51,i?(k?'初次乙':'再次甲'):'初次甲',125,c);
    })+track(1,n,6),'相对时点 '+n+'，两条示意值 '+values[0][n]+'、'+values[1][n]+'。'+(k?'换了对象，不可把乙的初次反应当作对甲的再次反应。':'本例再次遇甲，示意较早、较强的反应。')+(b?'分图可辨重合部分。':'重合代表该时点示意值相同。')];
  }];
  const aboKey=()=>['仅比对教学图中的 A、B 表面标志与血浆抗体。选择标志组合，用对应连线查看是否有相遇的配对。本图不判断临床适用性。',[C('红细胞表面',['无 A/B','A','B','A 和 B'],1),C('血浆示意',['无相应抗体','抗 A','抗 B','两种均有'],2)],([a,b])=>{
    const hit=a&b;
    return [head('ABO 模式图 · 不作配血依据')+oval(85,108,55,49,rose,clay,2)+oval(76,100,35,25,'#fc8a81')+
      repeat(2,i=>{
        const y=83+54*i,c=i?plum:ocean,on=1<<i;
        return (a&on?dot(132,y,14,c)+words(132,y+5,i?'B':'A',23,paper):dot(132,y,8,peach))+
          (hit&on?line(148,y,234,y,orange,4,'5 5'):'')+(b&on?place(260,y,path('M-18 -15L0 0L-18 15M0 0H22','none',c,7))+
            words(315,y+6,i?'抗 B':'抗 A',58,c):line(239,y,314,y,fog,3));
      })+words(180,181,'左侧为标志 · 右侧为抗体',303),
      '表面标志组合 '+['无 A/B','A','B','A 和 B'][a]+'，血浆栏 '+['无相应抗体','抗 A','抗 B','抗 A 和抗 B'][b]+'。'+(hit?'出现对应组合，课堂模型提示凝集风险。':'本图未出现对应组合，无法据此作输血决定。')];
  }];
  const kidneySection=()=>['点剖面外层、内层或中央，核对三个标记所在的位置。把示意图左右翻转，观察内外关系是否改变。',[C('定位',['外层','内层','汇集区']),C('朝向',['原图','镜像'])],([k,h])=>{
    const kidney=path('M188 84Q192 107 217 117Q250 137 207 171C159 206 80 160 89 84C98 15 162 12 204 34Q234 50 188 84Z',k===0?orange:'#cd5d60',earth,2)+
      repeat(6,i=>{const p=111+33*i;return place(166,101,path('M-17 -46Q0 -58 17 -46L3 -16L-3 -16Z',k===1?gold:'#842d53',peach,1.5),1,p-269)})+
      path('M145 78Q157 90 192 88L182 102Q221 116 225 181L216 181Q211 114 177 113L157 135L157 109L128 99L158 98Z',k===2?gold:ivory);
    const labels=['皮质','髓质','肾盂'],xy=[[101,69],[131,105],[170,103]],X=x=>h?360-x:x;
    return [board()+('<g transform="'+(h?'translate(360 0) scale(-1 1)':'translate(0 0)')+'">'+kidney+'</g>')+
      repeat(3,i=>tap(0,i,line(X(xy[i][0]),xy[i][1],X(252),41+55*i,k===i?ink:slate,k===i?2:1)+pin(X(xy[i][0]),xy[i][1],k===i?ocean:slate)+tag(X(297),41+55*i,labels[i],97,k===i?ocean:paper,k===i?paper:ink))),
      (h?'镜像':'原图')+' · '+labels[k]+['靠近肾脏表面。','在皮质内侧。','位于中央附近，汇集尿液。'][k]];
  }];
  const earlyStage=(q)=>['把分裂图放在输卵管到子宫的示意路径上。拖动时期游标，放大右侧图，比较细胞数变化和位置变化。仅示意通常过程，不按真实比例或天数绘制。',[R('相对时期',1,5,q,'段'),C('图层',['位置','细胞示意'])],([n,h])=>{
    const names=['排卵后','受精卵','早期分裂','胚泡','开始着床'],pos=[[39,103],[70,64],[122,60],[165,89],[173,123]],x=pos[n-1][0],y=pos[n-1][1],cells=[1,1,4,12,12][n-1];
    return [head(names[n-1]+' · 第 '+n+' 段')+oval(42,127,20,13,sand,orange)+path('M32 95Q67 30 126 62L168 97','none','#de8591',14)+
      path('M124 71Q158 82 195 68Q220 117 175 139L175 156H153L153 139Q125 128 124 71Z','#fbb6ac',rose,2)+path('M138 78Q155 108 166 132Q177 108 185 78Z',ivory,clay,3)+
      repeat(5,i=>tap(0,i+1,pin(...pos[i],i+1===n?rose:slate)))+
      (h?line(x,y,245,100,slate,2,'3 4')+dot(287,101,46,ivory,teal,3)+repeat(cells,i=>{const a=i*360/cells,r=cells===1?0:cells===4?19:32,cx=287+r*sin(a),cy=101+r*cos(a);return dot(cx,cy,cells===1?32:cells===4?15:9,mint,forest)+dot(cx+2,cy,3,forest)}):tag(285,98,['输卵管附近','输卵管','输卵管','子宫腔','子宫内膜'][n-1],129,mint))+
      track(0,n-1,4),'第 '+n+' 段 · '+names[n-1]+'。'+(h?'只表示从单个细胞到多个细胞的结构变化。':'图中左下椭圆代表卵巢，中部凹腔代表子宫。')];
  }];
  const stageWeeks=()=>['对齐两张发育卡的周次区间，再改变印刷图的缩放。移动周次游标，检验图面占用大小是否可靠。',[R('周次',15,30,19,'周'),C('版面',['甲图较大','乙图较大'])],([n,k])=>{
    const x=i=>55+17*(i-15),r=n>=17&&n<=20?0:n>=25&&n<=28?1:2;
    return [head('发育卡 · 以周次为准')+
      repeat(2,i=>tag(52,69+i*58,label(i),k===i?78:42,k===i?mint:wash)+rect(x(17+8*i),51+i*58,64,36,r===i?orange:fog)+words(x(17+8*i)+32,74+i*58,(17+i*8)+'–'+(20+i*8),57))+
      line(x(n),40,x(n),150,rose,2)+track(0,n-15,15,55,179,255),
      '第 '+n+' 周'+(r===2?'在两张卡的标注范围之外。':'落在'+label(r)+'卡时段。')+label(k)+'印刷较大，但 17–20 周始终先于 25–28 周。'];
  }];
  const growthLine=(name,a,b,q)=>['两组为匿名示例。拖动同龄游标，读出同一年龄点两条曲线的差值；再观察各自上一个等长时段的变化。不能用于个体评估。',[R('年龄点',2,a.length,q,'点'),C('比较',['同龄差值','各自增长'])],([n,k])=>{
    const X=i=>33+294*i/(a.length-1),lo=Math.min(...a,...b),hi=Math.max(...a,...b),Y=v=>141-80*(v-lo)/(hi-lo),r=n-1;
    return [head(name+' · 蓝甲 橙乙')+frame(33,61,294,80,a.length-1,4)+line(X(r),44,X(r),149,rose,2,'5 4')+
      repeat(2,i=>{const c=i?orange:ocean,z=i?b:a;
        return repeat(z.length,j=>(j?line(X(j-1),Y(z[j-1]),X(j),Y(z[j]),c,j===r&&k?5:2):'')+dot(X(j),Y(z[j]),j===r?6:4,c))+words(X(r),Y(z[r])+(i?18:-10),z[r],58,c);
      })+track(0,n-2,a.length-2,X(1),179,X(a.length-1)-X(1)),
      '第 '+n+' 点 · '+(k?'上一时段甲增长 '+(a[r]-a[r-1])+'，乙增长 '+(b[r]-b[r-1])+'。':'甲 '+a[r]+'，乙 '+b[r]+'，相差 '+abs(a[r]-b[r])+' 个图示单位。')];
  }];
  const actionLoop=()=>['沿餐后示意曲线移动标记。切换“记录”和“调节作用”两层，区分曲线实际方向和胰岛素总作用方向。任意单位，不给个人判断。',[R('时点',1,6,3,'点'),C('图层',['记录','调节作用'])],([n,k])=>{
    const v=[4,6,9,7,5,4],y=j=>150-v[j]*10,x=j=>39+j*55,p=n-1;
    return [head('血糖相对变化 · 示意')+frame(39,48,275,95,5,4)+repeat(6,j=>(j?line(x(j-1),y(j-1),x(j),y(j),teal,3):'')+
      tap(0,j+1,pin(x(j),y(j),j===p?rose:ocean)))+(k?arrow(x(p),y(p)+9,x(p),y(p)+35,rose,4):words(x(p),y(p)-13,v[p],59))+track(0,n-1,5),
      '示意值 '+v[p]+'。'+(n===1?'开始记录。':v[p]>v[p-1]?'前一段上升。':'前一段下降。')+(k?'红箭头表示胰岛素推动血糖下降的方向，不代表曲线始终在降。':'曲线只反映时间变化。')];
  }];
  register([
    ["immune-specificity-response","区分皮肤屏障和特异免疫反应","皮肤等构成广泛的物理屏障。特异性免疫中的识别过程可以针对某些抗原。",'defenseSkin',0],
    ["immune-barriers-and-innate-response","用防御位置和识别范围解释非特异性防御","完整皮肤和黏膜可帮助阻拦病原。有些体液成分和吞噬细胞等也参与先天防御。这类反应通常不依赖为某一个特定抗原建立免疫记忆。",'table','先天防御',['皮肤屏障','吞噬细胞'],['作用','识别范围'],[['阻挡','广泛'],['吞入','广泛']],0,1,'这两项均不要求先建立针对某一抗原的记忆。'],
    ["antigen-response-specificity-and-memory","用不同抗原的概念图解释免疫特异性和记忆","适应性免疫能根据特定抗原产生对应反应并形成免疫记忆。模型可用不同形状表示结合或识别，用时间曲线比较初次和再次遇到相同抗原的反应。反应强弱取决于多项因素。",'matchingImmune',1],
    ["vaccine-memory-and-immunization-program","联系疫苗、特异保护和预防接种服务","疫苗能使机体对相应抗原建立免疫反应和准备。免疫规划面向一定人群安排接种服务。接种信息以疾控机构和合规接种单位发布的适用要求为准，课程模型不用于自行制定个人计划。",'immuneTrace','免疫准备',1],
    ["defense-scale","把免疫防御中的器官、细胞和作用按层次整理","图中器官的位置、细胞的形态和细胞承担的功能是不同层次的信息，应分栏整理。",'branches','防御系统层次',['器官','细胞','作用'],[['脾',1],['吞噬细胞',2],['屏障保护',3]]],
    ["suke-r356-model-is-not-the-body","区分屏障作用的类比和人体本身的资料","教材借助模拟材料帮助理解皮肤的保护作用。类比只取两者的某项相似处。外层都有保护作用，并不表示内部结构也处处相同。",'table','类比适用范围',['书本','人体'],['外部结构','起到作用'],[['封面','保护书页'],['皮肤','体表防护']],0,1,'只类比保护作用。'],
    ["suke-r356-second-response-caption","用图题中的“再次”识别免疫记忆所需的前后关系","连续的示意图分别描绘初次和再次免疫反应，比较时需核对图题中的时间与对象。在讨论免疫记忆的简化图中，先看前后是否指同一抗原，再看两幅图分别对应哪一次反应。",'immuneTrace','初次与再次',0],
    ["suke-r356-structure-and-its-role","把人体结构和相应的保护作用连成解释","单元总结提示从结构和功能的关系理解人体的免疫防线。结构名称说明“是什么”，作用说明“能做什么”。解释结构与功能的联系要把两者一起说清。",'defenseSkin',0],
    ["skin-defence-sequence","按位置区分皮肤屏障和吞噬作用","完整皮肤能够阻挡外来物质。一些病原体越过屏障后，吞噬细胞可将其包围、吞入并清除。两者均属于非特异性防御。",'defenseSkin',1],
    ["human-reproduction-organs-gamete-path","按结构与功能追踪人的生殖细胞与受精位置","睾丸可产生精子，卵巢可产生卵细胞。通常情况下受精在输卵管内发生。受精卵早期继续分裂，随后可进入子宫并开始在内膜中着床。",'table','生殖细胞来源',['精子','卵细胞'],['来源','通常结合处'],[['睾丸','输卵管'],['卵巢','输卵管']],0,0,'区分产生场所和受精位置。'],
    ["life-stages-order","用阶段词排列人类新个体发育的早期过程","本节开头概述生殖细胞结合、胚胎发育和出生的先后关系。",'pathBio','一般阶段',['生殖细胞','受精','胚胎发育','出生'],['精子与卵细胞','形成受精卵','细胞分裂分化等','进入出生后阶段'],1],
    ["suke-r356-development-sequence","顺着时期标记读受精卵到胚胎的变化","课本用连续图示表示人体早期发育中的几个时期。一个受精卵是人体新个体发育的起点，后来经过细胞分裂等变化形成胚胎。",'earlyStage',2],
    ["suke-r356-birth-as-time-marker","用出生这一事件区分出生前后的资料","本页将胎儿生活的环境与出生这一事件联系起来。出生可作为整理发育资料的时间分界点，出生前的胎儿记录与出生后的婴儿记录分属不同阶段。",'branches','出生分界',['出生前','出生后'],[['胎儿与羊水',1],['婴儿活动',2],['胚胎着床',1]]],
    ["suke-r356-nickname-and-fact","避免用技术俗称推断整个发育环境","科学与社会栏目介绍“试管婴儿”这一名称及科学史资料。名称里的“试管”不能解释为整个胎儿期都在试管中度过，胎儿期仍在母体内。",'archive','技术名称','名称说明','早期环节','胎儿期资料','母体内发育','全程在试管'],
    ["jishao-r357-weeks-not-size","依据周次标记排列早期发育图","发育过程插图用周次范围标示不同阶段，旁边另有胎盘和脐带图。周次表示发育进程中的位置。图片经排版缩放后，画面大小不一定反映实际大小。",'stageWeeks'],
    ["early-development-landmarks","按位置和顺序读受精与早期发育图","卵细胞从卵巢排出后进入输卵管。受精通常发生在输卵管，受精卵开始分裂，形成的胚泡随后植入子宫内膜。",'earlyStage',4],
    ["puberty-growth-curves-and-variation","用连续记录辨认青春期变化与个体差异","青春期常见身高变化加快、生殖器官成熟和第二性征逐渐出现。开始时间和节律存在个体差异。班级数据课可用匿名或模拟记录比较趋势，避免把单次记录当作结论。",'growthLine','等间隔身高记录',[141,145,153,157,160],[137,141,144,151,157],3],
    ["puberty-health-credible-support","为青春期的身心疑问选择可信支持与卫生做法","青春期的身心感受可随发育改变。保持日常卫生、合理作息，与信任的成年人和有资质的专业人员沟通，有助于获得可靠帮助。网上单一经历或广告不能替代适用的健康知识。",'anonymity','发育问题的隐私','私人细节'],
    ["independence-and-dialogue","从对话看青春期独立意识和交流可以并存","本页谈到青春期独立意识逐渐增强，也提到与他人交流。",'archive','周末对话','个人计划','独立安排','交流记录','听取意见','拒绝所有人'],
    ["development-metric","用同一发育标志比较两组观察记录","发育快慢可以用达到同一发育阶段所需的时间来比较。记录还需写清观察起点和其他条件。",'pair','同起点同标志',8,11,'天','delta','甲','乙'],
    ["suke-r356-age-sequence-not-deadline","把发育阶段的一般先后与个人确切年龄分开","阶段图表现出生后到青春期的发育过程。发育阶段有大致先后，同龄个体进入某一阶段的时间可能不同。",'pathBio','发展顺序',['婴儿期','幼儿期','儿童学龄期','青春期'],['出生后早期','逐渐学习独立活动','学龄阶段','开始时间存在差异']],
    ["bnu-seven-lower-folio-110","按同龄位置读取生长曲线","生长资料以不同年龄的变化显示发育节律。",'growthLine','同龄点读数',[35,40,48,54,58],[33,37,43,49,53],3],
    ["micronutrient-needs-and-evidence","用已给资料连结代表性无机盐、维生素与生理作用","铁参与构成血红蛋白，钙是骨骼等的重要成分。维生素 A 与视觉有关，维生素 D 参与钙的利用等。课堂上可用资料建立关联，评价个人情况需有更多证据。",'table','营养作用配对',['铁','钙'],['代表结构','相关作用'],[['血红蛋白','运输氧'],['骨骼','支持身体']],0,0,'只列代表性作用。'],
    ["abo-red-cell-matching-model","用给定表解释 ABO 红细胞相容性的课堂模型","课本用 ABO 表解释红细胞表面标志与血浆抗体如何关联到凝集。教学题仅讨论给定的 ABO 红细胞示意。临床输血还需按规范考虑成分、其他血型和配合检验。",'aboKey'],
    ["insulin-feedback-model-evidence","用模拟血糖曲线读出胰岛素调节方向","课堂模型里，血糖在一餐后可能暂时升高。胰岛素有助于葡萄糖进入某些组织并被利用或储存，推动血糖降低。读图要区分观测的时间变化与将其归因的额外证据。",'actionLoop'],
    ["bnu-seven-lower-folio-77","读肾脏剖面中的外层与内层","肾脏剖面资料区分皮质与髓质的位置。",'kidneySection']
  ],{defenseSkin,table,matchingImmune,immuneTrace,branches,pathBio,earlyStage,archive,stageWeeks,growthLine,anonymity,pair,aboKey,actionLoop,kidneySection});


  const reportLine=(name,a,b,z,unit,max,step,allow)=>['对准'+name+'中给出的两个端点。移动游标，保留原单位或遮住单位，判断是否已有足够信息和本行比较。',[R('示例值',0,max,z,unit,step),C('单位',['与表相同','未标明'])],([n,k])=>{
    const X=i=>24+i*312/max,ok=n>=a&&n<=b;
    return [head(name+' · '+(k?'单位缺栏':unit))+line(24,97,336,97,fog,12)+line(X(a),97,X(b),97,teal,12)+repeat(2,j=>{
      const v=j?b:a;
      return dot(X(v),97,7,teal)+words(X(v),130,v,56,forest);
    })+line(X(n),73,X(n),106,k?slate:rose,3)+tag(clamp(X(n),57,303),57,n+(k?' ?':''),92,k?fog:peach)+track(0,n,max,24,177,312),
      k?'单位未标明，先确认 '+n+' 的计量口径。':n+unit+(ok?'落在':'不在')+a+' 至 '+b+unit+' 的给定范围内，包含端点。'+allow];
  }];
  const labelsRead=(name,labels,values,p)=>['翻看'+name+'的正面、背面和附页。将对应字段展开或遮住，核对信息是来自名称、分类还是正文。均为虚构样张，不作实际选择。',[C('查看',labels,p),C('资料',['展示','遮挡'])],([k,n])=>{
    return [head(name+' · 模拟档案')+path('M18 73L39 45H199L177 73Z',sea)+path('M177 73L199 45V126L177 150Z',slate)+
      rect(18,73,159,77,wash,3,ocean,1)+tag(96,107,k===0&&!n?values[0]:'样张',138,ivory)+rect(212,44,134,105,ivory,3,ochre,1)+
      repeat(3,j=>tap(0,j,tag(279,63+j*34,n&&j===k?'缺栏':values[j],122,k===j?mint:paper)))+choose(labels,k,0),
      '正在查“'+labels[k]+'”。'+(n?'本栏缺失，不能从相邻栏推定。':'对应“'+values[k]+'”。')];
  }];
  const soundRoad=()=>['沿公路、隔声屏和听者定位作用位置。开启或移除屏障，再显示测量标记。示意线只区分位置，不表示声级。',[C('屏障',['移除','设置'],1),C('测量记录',['不显示','显示']),C('突出',['声源','路径','接收处'],1)],([a,b,k])=>{
    return [board(wash)+rect(0,131,360,69,leaf,0)+rect(0,134,145,27,slate,1)+rect(23,95,95,37,orange,6)+rect(42,71,57,37,orange,7)+rect(50,76,43,18,paper,3)+
      repeat(2,i=>dot(45+54*i,130,11,ink)+dot(45+54*i,130,5,fog))+person(303,139,forest,1.4)+
      repeat(3,i=>path('M141 '+(73+i*17)+(a?'L184 '+(73+i*17)+' M199 '+(73+i*17)+'L269 96':'L269 96'),'none',a?slate:blue,a?1:2))+
      (a?rect(181,38,13,99,ocean,2):'')+(b?rect(236,94,19,39,night,4)+dot(245,91,7,forest)+tag(285,46,'记录声级',104):'')+
      dot([71,187,300][k],95,54,'none',rose,2)+choose(['声源','路径','接收处'],k,2),
      ['左侧车辆发声。','屏障影响中间的传播路径。','右侧是听者位置。'][k]+(a?'当前有隔声屏。':'当前无屏。')+(b?'测量标记表示取得记录，并不直接降噪。':'调出记录标记比较。')];
  }];
  const periods=(name,a,b,q)=>['把同一段活动分成若干连续时段。改变每段时长和段数，对照累计时长与最长连续时段。为示例安排，不定义安全界限。',[R('每段时长',5,30,a,'分钟',5),R('段数',1,6,b,'段'),C('记录',['近距离用眼','听音频'],q)],([m,n,k])=>{
    const u=48*m/30;
    return [head(name+' · '+(k?'音频':'视线'))+repeat(n,i=>rect(16+55*i,66,u,55,k?ocean:teal,3)+words(40+55*i,143,m+' 分',49))+
      track(0,m-5,25),'共 '+m+' × '+n+' = '+m*n+' 分钟，最长连续时段 '+m+' 分钟。'+(k?'另核对声音大小。':'另核对照明与间歇安排。')];
  }];
  const iconsRatio=(name,value,p)=>['一格代表一名匿名参与者。拖动两条计数线，比较分母或选中人数变化后的百分数。灰色为不属于本次统计的格子。',[R('符合记录',0,40,value,'人'),R('统计范围',40,80,40,'人'),C('显示',['分数','百分数'],p)],([n,m,k])=>[
    head(name+' · '+(k?fmt(100*n/m)+'%':n+' / '+m))+repeat(80,i=>dot(31+15.7*(i%20),56+26*Math.floor(i/20),6,i<n?teal:i<m?sand:fog))+
      track(0,n,40,31,173,146)+track(1,m-40,40,203,173,126),
      '同一时段 '+n+' / '+m+' 人。'+(k?'约占 '+fmt(100*n/m)+'%。':'余下 '+(m-n)+' 人。')+'分母取同一统计范围。']];
  const mergeShare=()=>['分别给两个组的格子着色。比较按全部记录汇总和把组比例直接平均的结果，找出两者恰好相等的情况。',[R('甲组选中',0,4,2,'次'),R('乙组选中',0,16,6,'次'),C('显示',['全班合并','组率平均'])],([a,b,k])=>{
    const h=(a+b)*5,t=(a/4+b/16)*50;
    return [head(k?'两组比例的平均值':'按记录数合并')+repeat(2,j=>words(44,75+j*56,label(j)+'组',58)+
      repeat(j?16:4,i=>rect(82+i*16,55+j*56,12,28,i<(j?b:a)?teal:fog,2)))+
      tag(180,171,(k?'组均值 '+t:'合并率 '+h)+'%',247,k?peach:mint),
      (k?'('+a+'/4 + '+b+'/16) ÷ 2 = '+t+'%。':'('+a+' + '+b+') ÷ 20 = '+h+'%。')+(t===h?'本次两组比例相同，两算法恰好一致。':'两者相差 '+abs(t-h)+' 个百分点，全班记录应用合并率。')];
  }];
  const yearsReport=()=>['读同一地区前后的图例。改变每格数量和后一期格数，比较原始条数的变化。模型不对变化原因作推断。',[R('每格',10,50,20,'例',10),R('后一期',0,6,1,'格')],([m,n])=>[
    head('报告数 · 一格 '+m+' 例')+repeat(2,i=>words(49,78+i*51,i?'后来':'原先',64)+repeat(i?n:4,j=>rect(95+38*j,56+i*51,33,29,i?teal:orange,3)))+
      track(1,n,6),4*m+' 例 → '+n*m+' 例，'+(n===4?'不变。':n>4?'增加 '+(n-4)*m+' 例。':'减少 '+(4-n)*m+' 例。')]];
  const ratioRead=()=>['用 1 作参照。改变两个模拟人群的比例关系，切换相对倍数和原始百分比。注意区分百分点和百分数。',[R('比较值',.5,2,1.3,'倍',.1),R('参照组比例',1,40,10,'%'),C('图层',['倍数','原始率'])],([x,m,k])=>{
    const mul=fmt(x),v=k?[m,mul*m]:[1,mul];
    return [head(k?'原始率 · %':'相对倍数')+repeat(2,i=>tag(59,66+60*i,i?'比较组':'参照组',90,ivory)+bar(113,54+60*i,159,v[i],k?80:2,i?teal:blue,fog,23)+words(311,71+60*i,fmt(v[i])+(k?'%':' 倍'),69))+
      track(0,mul-.5,1.5),'相对值 '+mul+'，表示比较组'+(mul===1?'与参照相同。':(mul>1?'相对高 ':'相对低 ')+fmt(abs(mul-1)*100)+'%。')+(k?'原始率差 '+fmt((mul-1)*m)+' 个百分点。':'不能直接当作个人结果。')];
  }];
  const eventKey=()=>['图例只展示匿名符号。切换线条，分别点选节点层和箭头层，核对哪种符号描述关系，哪些信息没有给出。',[C('箭头',['不显示','显示'],1),C('图例',['节点','关系'])],([a,b])=>[
    head('匿名示意 · 只辨图例')+(a?arrow(90,94,152,94,b?rose:slate,b?5:2)+arrow(208,94,270,94,b?rose:slate,b?5:2):'')+
      repeat(3,i=>dot(64+i*116,94,25,!b?ocean:fog)+words(64+i*116,100,label(i),35,!b?paper:ink))+
      choose(['人物节点','可能关系'],b,1),'图中 3 个节点，当前展示 '+a*2+' 支箭头。'+(b?'箭头只是图示的可能关系，不能确认为实际事件。':'节点代表匿名人物，图中没有身份资料。')]];
  const outcomeProof=(name,action,measure,topic,q)=>['还原'+name+'的证据表。切换是否有同口径的前后资料，辨认活动规模和结果变化能否分别核查。数量均为虚构课堂记录。',[C('反馈资料',['缺失','仅后来','前后都有'],q),R('后测记录',0,20,15,'人'),C('聚焦',['活动','结果'],1)],([k,n,h])=>{
    return [head(name)+tag(180,57,action+' · 到场 20 人',278,h?wash:mint)+
      repeat(2,i=>words(43,100+35*i,i?'后测':'前测',58)+bar(80,86+35*i,162,k>=(i?1:2)?i?n:12:0,20,i?teal:orange,fog)+words(300,100+35*i,k>=(i?1:2)?(i?n:12)+' 人':'待补',90))+
      track(1,n,20),(h?measure+' · ':'活动规模 · 20 人。')+(k===2?'后测减前测 '+(n-12)+' 人，变化原因尚需其他证据。':k?'仅后测记 '+n+' 人，缺前测。':'两期都未记录。后测假设 '+n+' 人不能代替实际反馈。')+topic];
  }];
  register([
    ["food-safety-label-storage-chain","按给定标签和保存记录判断食品安全线索","食品的标签可提供日期、储藏要求、配料等信息。保质期依赖给定保存条件，包装破损或冷藏中断都需要另行判断。颜色或气味正常不能证明所有安全条件均满足。",'required','按标注解释期限',['日期范围','指定冷藏','保存记录'],[1,0,1]],
    ["commercial-pickle-batch-test-interpretation","从泡菜批次检测单区分亚硝酸盐数值与感官描述","颜色、气味、酸度与亚硝酸盐浓度是不同指标。不同批次的市售食品检测报告要先对齐样品和单位，再据测值作有限范围的比较。",'branches','A 批报告',['测量记录','感官记录'],[['数值与单位',1],['颜色描述',2],['气味描述',2]]],
    ["record-batch-key","用编号和日期核对食品资料是否来自同一记录","资料整理包含不同日期和不同编号。把表格与照片配对时，两项都要一致，避免把不同日期的结果混在一起。",'filter','乙组三日照片',['乙组三日','乙组四日','甲组三日'],'乙组',[0,1],'五月三日',[0,2],0],
    ["allergen-evidence","从配料表和过敏原提示辨认具体成分","包装正面的口味名、背面的配料清单和过敏原提示承担不同的信息功能。",'labelsRead','饮品信息',['正面','配料','提示'],['果香','含乳粉','乳成分'],1],
    ["bnu-seven-lower-folio-27","判读食品包装中的适用条件","食品安全部分强调保存信息与食品状态的联系。",'records','条件与期限',['条件','时间长度','适用范围'],'样张指定条件','七天','本包装'],
    ["bnu-seven-lower-folio-28","分清食品安全记录能证明的范围","章末问题把食品安全知识与日常信息判断联系起来。",'archive','食品照片','正面','可见外观','背面','印刷信息','实际检测值'],
    ["blood-count-reference-and-evidence","按报告提供的单位与参考区间读血常规教学数据","读给定血常规示例时，先找同一项目的计量单位与报告给出的参考范围。区间之外说明这一数值值得结合更多信息讨论，单项数据不能说明病因。",'reportLine','教学表血小板',150,350,180,'表内单位',500,10,'仅练读表。'],
    ["eye-ear-health-exposure-patterns","比较日常用眼与用耳记录中的可改变因素","日常保护眼睛可重视学习照明、近距离用眼间歇和适宜的户外活动。减少持续接触过大的声音和科学使用个人音频设备有助于保护听力。两类记录都要看程度与持续时间。",'periods','时段比较',20,3,0],
    ["noise-location","按声音传播位置区分降噪与记录噪声","沿声源、传播路径和接收处划分措施。记录声级可以提供证据，记录动作本身不等于降低噪声。",'soundRoad'],
    ["infectious-versus-noninfectious-evidence","依据病因和传染性证据分类常见健康事件","传染病由病原体等引起，并可通过某些途径传播。不同疾病可有相似表现，同处一个地点的人出现相似症状也可能有共同的非感染性原因。分类应结合可靠资料和专业判断。",'table','教材病因分类',['血吸虫病','流行性感冒'],['病因类别','教学分类'],[['寄生虫','传染病'],['病毒','传染病']],0,0,'只核对已有类别记录。'],
    ["infection-prevention-links-classification","把防控措施与传播链的不同环节对应","分析传染病防控可关注病原的传染源、传播途径和易感人群。符合情境的隔离管理、环境和个人卫生、疫苗接种等分别影响不同环节。实际措施随病种及当地专业指引变化。",'branches','教材防控概念',['传染源','传播途径','易感人群'],[['隔离管理',1],['环境卫生',2],['预防接种',3]]],
    ["diagram-roles","用图例辨认传播示意图中人物和箭头的不同含义","读公共卫生课本图时先看图例。人物代表不同角色，箭头表示关系，不能把图示关系当成真实个案记录。",'eventKey'],
    ["hiv-everyday-contact","区分日常交往事实与对感染者的偏见","日常握手不传播艾滋病病毒。讨论健康知识时应保护个人隐私，避免给同学贴标签。",'archive','日常交往','情境','握手','教材说明','不传播 HIV','个人身份'],
    ["suke-r356-illness-categories","区分疾病总类和其中一种分类","第二节开头让读者比较生活中听过的疾病，关注并非所有疾病都具有传染性。疾病是总称，传染病是其中的一类。不能把两者写成大小范围完全相同的标签。",'pathBio','疾病分类层级',['疾病','传染病','流行性感冒'],['上位类别','其中一类','教材列举实例']],
    ["suke-r356-row-label-example","把疾病分类表中的类别与举例逐行对齐","教材用多栏表格整理不同类别及常见实例，行首和列标题分别提供线索。表格左侧的类别与这一行的实例相配。“常见病”栏举出的是例子，不一定列全本类的所有成员。",'table','类别与举例',['传染病','非传染病'],['示例甲','示例乙'],[['流感','血吸虫病'],['心血管疾病','癌症']],1,0,'教材列举实例，不代表完整名单。'],
    ["suke-r356-paired-terms-and-summary","用章节概念图核对疾病类别与教材举例","本章复习将生活方式、非传染性疾病等内容联系起来，并提到心血管疾病与癌症。章末概念图里的大类可以包含多个例子，两个并列的例子不能互相替代上层概念。",'branches','类别索引',['传染病','非传染病'],[['心血管疾病',2],['癌症',2],['流感',1]]],
    ["public-health-counts-denominator","用分母和时间范围核对校园疾病统计","读健康统计先明确数的是新发生、现存还是报告的事件，再确认人群分母、时间和定义。同样病例数在人群大小不同时对应不同比例。观测条件改变也可能影响报告数。",'iconsRatio','班级模拟统计',8,0],
    ["immunization-periods","按年代和单位读免疫规划资料里的病例变化","比较不同时期的报告病例数，先核对病种、地区、时间跨度和统计单位。",'yearsReport'],
    ["suke-r354-combine-class-counts-not-rates","合并各组模拟记录时先合并次数再求比例","教材讨论个人记录和全班汇总的模拟结果，两个范围的记录总数不同。把各组同类结果次数相加后除以全班总次数，各组总数不同时不能简单平均所占比例。",'mergeShare'],
    ["bnu-seven-lower-folio-22","给饮食习惯调查找对分母","调查材料列出多项饮食习惯并要求讨论。",'iconsRatio','早餐问卷',30,1],
    ["medicine-label-and-active-ingredient-check","按可靠标签和说明书核对药品关键信息","处方药需要按医师处方购买和使用。非处方药也要理解说明书，核对用途、禁忌、用法及有效期。名称或包装不同的药品仍可能含相同成分，联合使用前需核对并咨询专业人员。",'review','教材样张信息',['确认名称和分类标志','核对说明与注意事项','疑问留给合格专业人员']],
    ["suke-r356-mark-versus-title","区别药品分类标志和具体品名","本节用专门的图示介绍非处方药标志，同时示出分类名称。分类标志表示一类，具体品名用来区别各项。这里仅练习识别资料字段。",'labelsRead','图册字段',['品名','类别','编号'],['样品甲','OTC','图 01'],1],
    ["suke-r356-record-or-packing-date","把资料的生产日期和登记日期分开读","家庭药箱资料提示核对物品标签，阅读记录时要注意日期所指的事件。每个日期要和标明它的栏目配对。登记日期说明何时整理资料，生产日期说明标签所记的生产时间。",'records','日期核查',['生产日期','登记日期','资料类型'],'三月十五日','四月八日','虚构包装'],
    ["jishao-eight-upper-sample-label","从课堂包装样张里区分名称成分和编号","按包装资料的信息类别给模拟档案卡归类，辨认名称、成分等栏位。 成分栏列出物质名称，资料编号用来查找样张。",'labelsRead','包装资料',['名称','成分','资料编号'],['样品甲','物质乙','记录 02'],2],
    ["jishao-eight-upper-reading-purpose","按说明文字的内容选择能回答的阅读问题","辨认阅读练习中资料说明与读者所提问题的对应关系，不据此作个人用药判断。 原文明确按产品名称排序，其他问题需要另外的资料。",'archive','索引说明','排序规则','按产品名称','条末标记','资料出处','临床效果'],
    ["antibiotic-scope-and-responsible-use","用病原类别与可靠诊疗区分抗菌药的使用依据","抗菌药作用于适用的细菌等对象。类似感冒的症状可有不同病因，不能只由发热或咳嗽推断需要抗菌药。合理使用由专业人员按诊疗证据和药品信息决定。",'branches','课堂证据层次',['已核定','仍需核验'],[['报告写病毒',1],['具体用药',2],['个体方案',2]]],
    ["first-aid-scene-emergency-communication","在模拟急救场景中判断安全和呼救信息","应急演练先辨认现场风险并呼救。在中国大陆拨打 120 时，应按接线人员要求说明地址或地标、发生的情况、可观察到的状态和联系方式，并配合急救调度。",'review','应急演练信息',['识别现场危险并远离','呼救并说明准确地点','说明情况并确认收到']],
    ["suke-r356-place-versus-observation","区分模拟求助记录的地点与现场描述","本页用模拟通话图提示地点和现场情况属于不同的信息。在纸面情境中，“在哪里”与“发生了什么”需要不同线索。整理记录时要把两者分开。",'records','模拟求助卡',['地点','现场描述','接收状态'],'学校体育馆东门','有同学摔倒','原句未说明'],
    ["health-risk-population-versus-individual","用人群比较读生活方式与疾病风险","健康资料常比较不同生活方式下人群出现某种结果的比例。风险相关可能受年龄、环境和其他行为等因素影响。一个人与人群总体趋势不同并不否定总体数据，也不能仅靠人群数据解释个人病因。",'ratioRead'],
    ["suke-r356-one-classroom-case","保留班级案例中的可能性和观察范围","第一节从班级里的一个事例引出人体的免疫防线，描述原因时留有推测的余地。观察记录可以说明发生了什么。仅有现象时，对原因的解释仍需证据。",'branches','请假材料',['已记事实','未证推测'],[['今天缺席',1],['或身体不适',2],['或家中有事',2]]],
    ["suke-r356-named-example-and-group","用材料中的范围限制班级事例的结论","本页通过一个具体的流行性感冒事例引导读者回答问题。班级事例中的人数只对应给出的班级和时段，不能自动成为全校或全年数据。",'records','请假人数',['班级','时间','因病请假'],'二班','本周','四人',2],
    ["suke-r356-age-band-of-summary-table","按表头年龄范围判断资料能否对应问题","页面介绍青少年生活习惯，并有一张明确列出年龄范围的参考表。读表先看年龄、单位和栏目说明。表中只涉及一个年龄段时，不能据它推断其他年龄段的数据。",'reportLine','年龄表头',13,15,14,'岁',20,1,'适用范围只看标题。'],
    ["suke-r356-public-health-population","辨别面向人群的统计与个人记录","科学与社会栏目从预防医学谈到人群健康，关注的范围可以超出单个个体。群体统计概括给定范围内多人的资料，某个人的经历只能作为个案，不能填补整组统计。",'filter','全年级活动统计',['年级活动表','个人活动卡','年级书目'],'全年级',[0,2],'活动记录',[0,1],2],
    ["jishao-eight-upper-group-limit","保留花粉材料中表示个体差异的词","花粉和个体反应的例子中，留意表示一部分人的用语，不能把个例推广给所有人。 “有些人”限定了观察范围，原句没有比较程度，也没限定季节。",'assertion','花粉个体差异示例','接触花粉后出现反应','记录有反应','记录无反应'],
    ["jishao-eight-upper-date-headers","区分免疫资料表的发布年份和年龄表头","看表题标出的资料版本和表头的年龄分栏，两类时间信息不能混读。 年份位于版次说明中，表头的年龄另有含义。",'records','资料题注',['版本','列标题','单位示例'],'2021 年版','年龄','岁'],
    ["jishao-eight-upper-sample-reach","读生活习惯研究时区分受访者和推广范围","区分研究材料所说的人群和结论覆盖范围，核对证据是否支持这项概括。 调查对象限于该校八年级受访者，不能扩写成全市学生。",'filter','调查对象',['本校八年级','本校七年级','外校八年级'],'本校',[0,1],'八年级',[0,2],0],
    ["healthy-daily-pattern-and-support","从多日记录识别可持续的健康选择","身心健康重在长时间的行为组合。适量活动、规律作息、饮食搭配和远离烟草、酒精、毒品能帮助维护健康。同学遇到持续的困扰，可以向信任的成年人或专业人员表达需要。",'series','一周模拟休息时长',[8,8,7,9,8,8,8],'小时',1,6],
    ["health-dimensions","用不同维度描述健康状况","体能、情绪和与人相处的情况分别提供身体、心理和社会适应方面的线索。",'branches','问卷维度',['身体表现','心理感受','社会适应'],[['跑步成绩',1],['心情记录',2],['同伴合作',3]]],
    ["suke-r356-wellbeing-at-a-glance","从单元图分开记录可见活动和健康评价","第七单元扉页画有跑步和户外活动，文字提到影响健康的多种因素。一幅图能表示正在进行的活动，无法提供完整的身体、心理和社会生活资料。",'archive','运动图注','人物','两个孩子','动作','跑步','总体健康'],
    ["suke-r356-habit-record-and-opinion","把日常记录和自我评价分别填入表格","生活习惯自评表把不同方面的记录与评价放在相应栏目中。“我做过什么”与“我怎样看这件事”是两个问题。先写可核对的记录，再把看法写进评价栏。",'branches','日常记录',['实际安排','自我评价'],[['跑步十分钟',1],['感觉愉快',2],['参加社团',1]]],
    ["jishao-eight-upper-opening-scene","从出行照片分清活动事实与整家人的健康结论","从单元导语中的家庭出行画面找出直接可见的活动，再读单元提出的健康问题。 照片记录了同行看风景这一刻，没给出频率或健康档案。",'archive','出行画面','人物动作','背着包','画面背景','山水','全家健康'],
    ["jishao-eight-upper-health-chart","读健康主题表格时保留指标和记录时段","根据综合练习的多个角度，判断表中的证据支持哪一种有限结论。 表头限定为本周，记录的是次数，不是社团数或综合评价。",'records','社团统计',['时段','观察项目','计数单位'],'本周','参加活动','次',2],
    ["health-exhibit-evidence-and-message","把健康宣传主张、证据和行动请求对齐","健康宣传宜先明确受众与要解释的问题，再挑适合的权威资料、课堂图或模拟。模型的结论限定在它展示的过程，统计需带范围。任何涉及同学个人资料的展示均应保护隐私。",'review','健康主张核验',['明确宣传主题','核对可靠来源与证据','行动建议回应主题']],
    ["suke-r356-figure-and-campaign-message","把公益图示的内容和画面外的成效分开","页面将多幅公共卫生图示与简短的文字说明配在一起。公益图示可以表达要传达的主题，效果评价还需要活动后的相应调查或记录。",'outcomeProof','志愿讲解','完成讲解','主题理解人数','图片只记录现场。',0],
    ["suke-r356-activity-versus-result","在公共卫生宣传记录中分出活动和效果","章节末的实践栏目引导学生整理有关资料并开展交流。活动照片和到场人数可以说明开展情况。若要知道听众了解了什么，需要另有符合问题的反馈资料。",'outcomeProof','健康活动','举办活动','答对人数','到场不等于理解。',1],
    ["suke-r356-public-poster-and-statistic","分清无烟宣传语与调查数据","本节以烟酒等对健康的影响引出公共宣传主题。宣传语传达主张，调查数据说明特定范围内记录到的情况。两者不能互相代替。",'branches','无烟展板',['行动倡议','调查信息'],[['共建无烟校园',1],['样本人数',2],['调查时间',2]]],
    ["suke-r356-planned-versus-observed","把无烟主题活动的目标和结果分栏","本页列出活动目标，引导学生提出想了解的问题。“计划了解”说明想做什么，结果栏只记录经过资料支持的发现。",'outcomeProof','无烟图标','开展交流','认出图标人数','目标与实测分列。',2],
    ["jishao-eight-upper-drawing-purpose","区分卫生主题图的活动说明和效果证据","同一页的插图和图注各有分工。先辨认画面展示的是一项活动还是活动成效。 讲解可以直接画出，是否掌握或提高还要有别的证据。",'archive','卫生主题图','画面左','志愿者讲解','画面右','同学看展板','理解提高'],
    ["jishao-eight-upper-public-theme","为拒绝毒品主题展选择明确且有依据的标题","本节提出拒绝毒品的主题，辨认宣传标题有没有说清楚它要表达的态度。 “说不”直接表明拒绝，另几项只说一般的活动或安排。",'filter','宣传标题',['拒绝毒品','拒绝浪费','毒品主题展'],'明确拒绝',[0,1],'明确毒品主题',[0,2],2],
    ["public-health-disruption-and-service-evidence","用分项记录解释公共卫生事件对社会的影响","公共卫生事件的社会影响有多种。就医人数、课程安排、商铺营业和研究经费记录的对象不同，跨地区比较需要同一时段、范围和指标。",'records','社区年鉴',['影响项目','持续时间','范围'],'课后活动暂停','十天','记载社区'],
    ["jishao-eight-upper-impact-levels","从个人家庭和社会三个角度归纳主题材料","按个人、家庭与社会三个角度整理材料中的影响，保留原文的讨论范围。 这句话关注家庭成员之间的相处，直接对应家庭一栏。",'branches','材料范围',['个人','家庭','社会'],[['个人感受',1],['家人相处',2],['社区活动',3]]],
    ["emotion-and-event","在情绪记录中分清事件和感受","遇到挫折时，可以把外部事件、个人感受和希望得到的帮助分开表达。",'branches','接力赛记录',['事件','感受'],[['接力掉棒',1],['很懊恼',2],['比赛结束',1]]],
    ["attention-switch","辨认短暂转移注意与随后处理问题","读情绪调节故事时，留意活动改变了关注点，还是直接处理了引发烦恼的事情。",'pathBio','虚构棋赛故事',['棋赛失误','感到烦恼','听音乐','复盘'],['事件','情绪','暂时转移注意','随后处理问题']],
    ["suke-r356-cell-organ-category","在免疫系统图中把细胞与器官分栏","防御功能的说明列举了吞噬细胞，人体示意图另标有胸腺、脾等免疫器官。细胞和器官属于不同的结构层次。即使与同一项生理功能有关，也应按题目指定的层次分别记录。",'branches','免疫名录',['器官','细胞'],[['胸腺',1],['脾',1],['吞噬细胞',2]]],
    ["suke-r356-immune-term-glossary","按图注区分抗原与抗体两个术语","这一页的图文介绍抗体，并用不同符号提示抗原和抗体在示意图中的对应关系。抗原和抗体是不同概念。在本页的简化说明中，抗体是人体产生的、能与相应抗原结合的一类蛋白质。",'matchingImmune',0],
    ["suke-r356-immune-roles-beyond-one","用另一项免疫功能检验“只有”这一表述","免疫功能的归纳既谈到防御作用，又提到清除体内衰老或损伤的细胞。免疫功能包括防御和清除衰老或损伤细胞等。只列出其中一个例子，不能据此限定全部功能。",'assertion','免疫功能','所列作用都是抵御外来侵害','外来防御','清除衰老细胞'],
    ["suke-r356-organ-name-or-phenomenon","给免疫器官和免疫现象分别建立索引","信息库将有关免疫器官的材料与过敏反应的介绍分栏呈现。免疫器官指身体中的相应结构，过敏反应描述一种现象。它们虽都与免疫有关，却不能按器官名称并列。",'branches','词条索引',['免疫器官','免疫现象'],[['脾',1],['胸腺',1],['过敏反应',2]]],
    ["jishao-eight-upper-classification-axis","按获得方式读免疫分类的分组依据","先读清免疫分类使用的依据，再检查同一栏里的事例是否符合这一依据。 “按获得方式”说明分类角度，甲、乙才是并列分组。",'records','免疫分类目录',['分类依据','一类','另一类'],'获得方式','先天性免疫','适应性免疫'],
    ["suke-r356-dignity-in-classroom-discussion","讨论疾病与社会生活时把事实和对人的评价分开","有关艾滋病的课堂讨论涉及与他人相处的情境。健康资料并不能说明一个人的品格。课堂讨论可以使用匿名材料，不能把猜测当成同学的真实经历。",'anonymity','故事讨论','品格猜测']
  ],{required,branches,filter,labelsRead,records,archive,reportLine,periods,soundRoad,table,eventKey,pathBio,iconsRatio,yearsReport,mergeShare,review,ratioRead,assertion,series,outcomeProof,matchingImmune,anonymity});


  // Hold the raw observation constant while switching interpretation:
  // distance is not time, shared drift is not a response, nearby reaches
  // are not interchangeable, two changed factors do not isolate a cause.
  const driftFrame=()=>['拖动视频帧。上方是随水移动的碎屑，下方是草履虫轮廓。固定画面或随碎屑移动，比较相对于水的位移。只分析合成影像，不判定趋性。',[R('影像帧',0,8,6,'帧'),C('对齐',['原画面','随碎屑移动']),C('片段',['共同漂移','另有相对位移'])],([i,k,m])=>{
    const x=45+(k?0:20*i),u=x+(m?9*i:0);
    return [head('运动参照 · '+(k?'碎屑':'原画面'),wash)+frame(45,50,272,94,8,2)+
      line(x,48,x,150,plum,1,'5 4')+line(45,68,x,68,slate,2)+rect(x-7,61,14,14,clay,3)+
      line(45,121,u,121,forest,2)+place(u,121,oval(0,0,22,10,leaf,forest)+repeat(18,j=>line(21*cos(j*20),9*sin(j*20),25*cos(j*20),13*sin(j*20),forest,1))+oval(5,0,5,3,forest))+
      track(0,i,8),'碎屑相对画面右移 '+i*20+' 格，草履虫右移 '+(20+m*9)*i+' 格，二者相差 '+9*m*i+' 格。'+(k?'已扣除共同漂移。':'可用随动参照核对。')+'判断趋性还需对照。'];
  }];
  const fallingRecord=()=>['回放两次下落尺记录。拖动截取距离，在相同起点和静止释放的理想模型下比较时间。再切换记录条件，核查能否直接比较。',[R('甲下降',1,40,11,'厘米'),R('乙下降',1,40,20,'厘米'),C('记录',['起点一致','起点不明','练习次数不同'])],([a,b,h])=>{
    const T=c=>fmt(Math.sqrt(2*c/980),3);
    return [split('甲 · '+a+' cm','乙 · '+b+' cm')+repeat(2,j=>{
      const m=j?b:a,d=48+2.8*m,x=70+178*j;
      return rect(x,46,42,117,sand,3,earth)+repeat(21,i=>line(x,48+5.6*i,x+(i%5?8:19),48+5.6*i,earth,1))+
        arrow(x+81,d,x+29,d,rose,3)+line(x-20,d,x+24,d,ocean,2)+words(x+21,186,h===1?'起点待核':T(m)+' s',138);
    }),h===1?'登记数值相差 '+abs(a-b)+' cm，起点不明，不能把它当作下落距离差。':
      '按 g≈9.8 m/s² 换算，约 '+T(a)+' s 与 '+T(b)+' s。'+(h===2?'练习差异也可能影响结果。':a===b?'两次相同。':(a<b?'甲':'乙')+'用时较短。')];
  }];
  const reachPlan=()=>['对齐改动前后各两个河段的示例数据。移动下游后期读数，切换比较方向，核对两地共同变化和下游额外变化。指标为任意教学单位。',[R('下游后期',0,20,13,'格'),C('比较',['同地前后','同期上下游','变化之差']),C('降雨',['背景相近','背景不同'])],([n,k,b])=>{
    const A=[[6,8],[7,n]],d=(n-7)-(8-6);
    return [head('流向由上至下 · '+(b?'雨量不同':'雨量相近'))+path('M53 39Q109 74 65 101T68 158','none',sea,24)+arrow(66,104,65,146,ocean,3)+
      repeat(2,i=>tag(67,71+i*65,i?'下游':'上游',80,mint)+words(166+i*117,50,i?'后':'前',71)+repeat(2,j=>{
        const x=166+j*117,y=75+61*i;
        return (k===0&&!j?arrow(x+31,y,x+81,y,ocean):k===1&&!i?arrow(x,y+17,x,y+43,ocean):'')+
          tag(x,y,A[i][j],60,i===1&&j===1?peach:paper);
      }))+track(0,n,20),
      ['上游变化 2，下游变化 '+(n-7),'前期上下游相差 1，后期相差 '+abs(n-8),'下游变化减上游变化为 '+d][k]+'。'+(b?'降雨不同，需另行核查。':'即使背景相近，也不能单独证明改动是原因。')];
  }];
  const oneFactor=(name,factors,values,q)=>['甲列固定。点击乙列各行，在相同值与另一项记录之间切换。试着只保留一个差异，再判断对应的比较问题。纸面核验，不作真实操作。',factors.map((v,i)=>C(v,values[i],q[i])),v=>{
    const changed=factors.filter((f,i)=>v[i]);
    return [head(name+' · 左甲 右乙')+repeat(3,i=>{
      const y=63+47*i;
      return tag(58,y,factors[i],103,wash)+tag(167,y,values[i][0],94,ivory)+words(227,y+5,v[i]?'≠':'=',21,v[i]?rose:teal)+tap(i,1-v[i],tag(294,y,values[i][v[i]],105,v[i]?peach:mint));
    }),changed.length?'当前差异为'+changed.join('、')+'。'+(changed.length===1?'列出的三项中仅此因素不同。':'同时改变多项，不能把差异只归于一项。'):'三项记录相同，尚无可比较的差异。'];
  }];
  const sideCounts=()=>['对读两张既有位置图，湿侧标蓝。第二次对调干湿方向，检查分布是跟随湿度还是仍留在左侧。计数只是模拟记录。',[R('第一图左侧',0,10,8,'只'),R('第二图左侧',0,10,2,'只'),C('光照记录',['两侧一致','两侧有别'])],([a,b,k])=>{
    return [split('第一次 · 左湿','第二次 · 右湿')+repeat(2,i=>{
      const x=16+178*i,n=i?b:a;
      return rect(x,50,149,111,peach,4)+rect(x+i*74,50,75,111,sea,4)+repeat(10,j=>{
        const m=j<n?j:j-n;
        return oval(x+(j<n?20:94)+30*(m%2),63+21*Math.floor(m/2),8,6,ink);
      })+words(x+74,184,'湿侧 '+(i?10-b:a)+' 只',135);
    }),'湿侧共计 '+(a+10-b)+' / 20 个记录。'+(k?'光照也有差异，难以归因。':a>5&&b<5?'两图均为湿侧较多。':a>5&&b>5?'两图均为左侧较多，要查位置偏差。':'两图尚不支持一致的湿侧偏向。')];
  }];
  const scaleHeights=()=>['调整两张观察卡的高度。先保留各自单位，再把它们放到同一毫米尺上，比较数值和差距。图中只画等价直条。',[R('甲高',1,60,14,'毫米'),R('乙高',1,15,11,'厘米'),C('单位',['原单位','统一毫米'])],([a,b,h])=>[
    head('竖向标尺 · 1 cm = 10 mm')+frame(79,47,204,105,2,5)+repeat(2,j=>{
      const v=j?10*b:a;
      return rect(110+97*j,152-.7*v,42,.7*v,j?teal:plum,3)+words(131+97*j,175,j&&!h?b+' cm':v+' mm',89);
    }),'甲 '+a+' mm，乙 '+(h?b*10+' mm':b+' cm')+'。相差 '+abs(a-b*10)+' 毫米。'+(a===b*10?'高度相同。':a>b*10?'甲较高。':'乙较高。')]];
  const venous=()=>['把血流方向设为朝心或倒流趋势，再比较有瓣、无瓣的两段模型。蓝色箭头表示推动方向，点列仅示意是否能越过中央。',[C('推动',['朝心','反向'],1),C('瓣膜',['省略','有瓣'],1),R('回放进度',0,10,7,'格')],([k,v,n])=>{
    const shut=k&&v,x=k?291-22*n:69+22*n;
    return [head('静脉瓣 · 图右为向心')+rect(17,73,326,71,sky,8)+line(16,73,343,73,ocean,6)+line(16,144,343,144,ocean,6)+
      (v?path(shut?'M150 74Q177 70 193 108L176 98Z M150 143Q177 147 193 108L176 118Z':'M150 74Q180 89 213 87L188 81Z M150 143Q180 128 213 130L188 136Z',teal,forest,2):'')+
      repeat(3,i=>dot(shut?Math.max(205,x)+12*i:x+(k?1:-1)*12*i,108,5,rose))+
      arrow(k?266:94,52,k?94:266,52,ocean,3)+track(2,n,10),
      '回放 '+n+' / 10。'+(shut?'反向推动时瓣叶合拢，本模型阻止倒流。':v?'瓣叶开放，血流可向心。':k?'无瓣时点列可逆行，便于对照。':'无瓣模型中点列能朝心移动。')];
  }];
  const lungCover=(q)=>['拖动示意罩底部的膜，观察气球变化和箭头方向。点选对应结构，比较模型元件与人体的功能。无刻度示意，不作容量换算。',[R('膜下移',0,10,6,'格'),C('突出',['外罩','气球','底膜','流动箭头'],q)],([n,k])=>{
    const e=n-5,d=150+e*4;
    return [board(wash)+path('M53 150V73Q53 42 122 42Q191 42 191 73V150','none',k===0?rose:ocean,4)+
      path('M122 14V67L95 93M122 67L149 93','none',slate,8)+repeat(2,i=>oval(93+58*i,100,11+n,17+n*1.3,k===1?orange:'#f19a9a',clay,2))+
      path('M53 150Q122 '+(2*d-150)+' 191 150','none',k===2?rose:forest,5)+
      (e?arrow(145,e>0?9:34,145,e>0?34:9,k===3?rose:teal,3):dot(145,22,4,slate))+
      repeat(4,j=>tap(1,j,tag(277,33+44*j,['罩 · 胸廓','球 · 肺','膜 · 膈','空气方向'][j],140,k===j?ocean:paper,k===j?paper:ink))),
      '下移刻度 '+n+' · '+(e===0?'基准状态。':e>0?'相对基准，膜向下，内部空间增大，气球膨大。':'相对基准，膜向上，内部空间减小，气球缩小。')+['外罩只代表范围。','气球未表示肺泡细节。','膜只表示部分运动。','箭头表示从基准变化时的流向。'][k]];
  }];
  const exchangeWall=(name,titles,dots,q)=>['切换纵向流动和跨壁交换，拖动进度。蓝箭头沿区域延伸，橙箭头跨越边界。用不同图例指认模型借用的功能。',[C('观察',['沿通道','穿过边界'],q),R('进度',0,10,5,'格')],([k,n])=>{
    const x=66+19*n,y=78+5*n;
    return [head(name)+rect(23,49,314,53,wash,5)+rect(23,107,314,58,peach,5)+line(23,104,337,104,slate,3,'7 3')+
      words(85,76,titles[0],108)+words(283,156,titles[1],106)+
      arrow(42,133,313,133,blue,k?1:4)+arrow(174,58,174,130,orange,k?4:1)+
      (k?dot(174,y,8,orange,earth):oval(x,133,12,7,blue,ocean))+
      track(1,n,10,36,184,288),
      (k?dots[1]+(n<5?'还在上方。':n===5?'来到边界。':'已示意跨过边界。'):dots[0]+'沿通道移动。')+'第 '+n+' 格，模型没有给出流量或真实尺寸。'];
  }];
  const roomAir=(q)=>['在无烟的纸面房间中移动空气示意标记，切换方向并显示所在区域。颜色只编码图中位置，不能给出暴露量。',[C('方向',['向右','向左'],q),R('进度',0,10,6,'格'),C('标记',['隐藏','展开'],1)],([k,n,h])=>{
    const x=55+(k?10-n:n)*25;
    return [head('课堂模拟 · 空气流动')+rect(38,48,284,102,wash,2,slate,3)+repeat(3,i=>arrow(k?302:58,65+i*33,k?58:302,65+i*33,blue,2))+
      (h?repeat(11,j=>dot(x+8*sin(63*j),65+j*6,4,plum)):'')+track(1,n,10),
      '空气方向向'+(k?'左':'右')+'，'+(h?'纸面标记':'假定标记')+'前进 '+n+' 格，在'+(x<132?'左区':x>228?'右区':'中区')+'。流动可关联不同位置，图中没有实测数据。'];
  }];
  register([
    ["ciliate-directional-response-evidence","用有对照的影像记录检验草履虫的趋性","草履虫借纤毛运动。课堂可以用已有影像比较有刺激和无刺激时的方向或分布，保证其他条件相近并排查水流，避免把偶然聚集读作趋性。",'driftFrame'],
    ["plant-project-comparable-growth-record","用统一时点和指标记录栽培项目的生长","研究环境条件对植物表现的作用，需选定株高、展开叶数等指标，事先写清测量起止点、日期、缺测处理与控制变量。只挑长得最好的个体会使展示偏离整组。",'oneFactor','株高可比性',['单位','观察时点','起量位置'],[['毫米','厘米'],['固定时点','另一个时点'],['同一基准','另一基准']],[0,1,1]],
    ["plant-project-hypothesis-check-after-confounding","把栽培项目中的成组差异拆成可检验假设","若位置、光照、水量等同时改变，首轮结果可用来提出原因，但不能确认某一个。后续应保持其他条件、用同批材料重复比较，并说明结果具体适用于什么条件。",'oneFactor','幼苗差异',['光照','水量','品种'],[['多','少'],['少','多'],['同品种','另一品种']],[1,1,0]],
    ["reaction-time-data-ruler-drop","从反应时测量记录识别公平比较与练习效应","直尺下落模型中，尺下落较短通常代表在相似释放条件下更快抓住。不同人或不同轮次比较要随机释放时刻、固定起点并记录多次。尺的距离是该装置的间接指标。",'fallingRecord'],
    ["ecology-preference-choice-control","用选择装置记录检验小动物对环境条件的偏向","判别对某一环境条件的偏向，应尽量让两侧只在目标因素上不同，交换条件的位置以检查装置偏差。比较多个试次或时间点，结论限定在给定条件。",'sideCounts'],
    ["human-impact-upstream-downstream-comparison","用前后与上下游配对分析人类活动的影响","评估人类活动对环境的影响，通常要比较活动前后、受影响区域和参照区域，并核对降雨、地点条件等。上下游常有不同天然背景，简单一次比对只能提出线索。",'reachPlan'],
    ["acid-deposition-seedling-model-reading","用对照和酸度记录解读酸性降水的模拟影响","酸性降水涉及一定的大气污染过程，可改变部分环境的酸度。材料比较需要有可比对照和酸度记录。既有模拟结果可支持指定条件下的植物变化，不能直接代替真实地区的长期监测。",'oneFactor','酸度记录',['酸度','起始高度','观察时段'],[['甲值','乙值'],['同高','不同高'],['等长','不等长']],[1,0,1]],
    ["cutting-project-controlled-survival-measures","用统一成活指标比较植物扦插项目","扦插项目可先选择同来源、状态相近的材料，预定观察期并记录根和新生长。短期叶片保持绿色不足以说明形成了能支持长久生长的根。对比不同条件需保留原样本分母。",'archive','已有扦插照片','枝条照片','叶片仍绿','根部照片','出现新根','长期成活率'],
    ["compare-measured-moss-and-fern-heights-with-sample-limits","统一单位比较样株高度，限定记录能说明的范围","标签要保留对象、数值与单位。比较前换成相同单位，结论写明哪几株已经测量。",'scaleHeights'],
    ["audit-carbon-dioxide-as-the-only-changing-factor-in-a-given-plant-record","检查给定光合记录是否只改变了二氧化碳条件","第33页提出检验二氧化碳作为光合作用原料的证据问题，强调两组比较只保留该项差异。",'oneFactor','光合记录',['CO₂ 条件','照明时长','叶片面积'],[['甲值','乙值'],['短','长'],['同面积','异面积']],[1,1,0]],
    ["compare-river-recovery-phases-with-a-matched-reach","用分期和相邻河段记录核对河道变化","本页小镇案例分别叙述原来河水情况、旅游增多时期的变化和治理后的回升。活动以同一条河的不同阶段提出问题。",'records','河道照片时间轴',['早期','客流增加时','治理后'],'清澈','发黑','部分恢复',1],
    ["align-river-protection-dates-with-the-waterbody-named-in-each-row","按时间和水域对齐长江保护资料的记录单位","STSE专栏分水域和时间介绍长江保护背景。题面只比较虚构分区、日期与记录中的观察年份，不复述具体禁渔规定。",'table','流域模拟记录',['支流甲','湖区乙'],['资料性质','年份'],[['方案记录','2021 年'],['方案记录','2023 年']],1,1,'资料年份按水域分别登记。'],
    ["light-comparison-material","从对照资料中找出真正改变的光照条件","本页用图示比较光照与气体变化。核对记录时先确认植物材料、时长和起点是否可比，再判断有无光照能解释哪些差异。",'oneFactor','光照对读',['光照','叶量','观察时长'],[['有光','无光'],['等量','另一个量'],['同长','更长']],[1,0,0]],
    ["endocrine-timeline","从研究时间线区分相关现象与功能证据","读腺体研究资料时，先整理观察先后，再找可比较的对象和其他条件是否一致。",'archive','同时变化','膳食记录','饮食变化','生长曲线','生长变化','唯一原因'],
    ["north-r358-linked-factors","区分番茄资料里的光照差异和因果判断","跨学科概念栏联系光照条件与植物有机物积累。两组记录同时有多项差异时，不能把结果只归到其中一项。",'branches','番茄资料',['光照记录','生长记录','推论'],[['日照时长',1],['同期株高',2],['全由光照',3]]],
    ["bnu-seven-lower-folio-76","对读活动状态和尿量资料","节首比较活动状态下的水分数据并介绍排尿途径。",'pair','同两小时排汗量',40,130,'毫升','delta','状态甲','状态乙'],
    ["greenhouse-record-match","把设施农业的光照记录和同期生长量配对","比较光照条件时，应对齐植物品种、苗龄、时段和生长指标，还要核对温度、水分等条件。多项条件同时变化时不能把差异只归于光照。",'table','同期模拟档案',['同龄甲','同龄乙'],['日照时长','当周增长'],[['8 小时','2 厘米'],['10 小时','3 厘米']],0,0,'本表不用于推断唯一原因。'],
    ["cutting-comparison-records","检查扦插记录中的比较条件","从已有记录识别哪项因素不同、哪些条件一致，再核对观察时段与结果指标。多项条件一起变化时，不能只归因于其中一项。",'oneFactor','枝条资料',['种类','叶片数','天数'],[['同种','异种'],['少','多'],['等长','不同']],[0,1,0]],
    ["human-structure-model-flow-validation","用可操作的人体模型核验结构与流向","制作心脏、呼吸系统等模型之前，要先说明要演示的位置或功能。用颜色、水流、气球状态等可观察证据核验，记录可正确模拟的部分与材料和尺度的限制。",'venous'],
    ["smoke-exposure-model-scope","用无烟课堂示意说明烟雾暴露与证据限制","烟雾可随空气流动在同一空间传播，附近的人也可能暴露。课堂可使用图示和既有数据说明分布与风险，避免把模拟图的颜色直接解读为健康风险量。",'roomAir',0],
    ["model-accuracy-and-beauty","区分人体模型的科学性证据与外观评价","单元项目提出人体模型既要科学也要美观。",'branches','模型评价',['科学性','外观'],[['部件对应',1],['流向准确',1],['配色漂亮',2]]],
    ["model-part-boundary","核对呼吸模型中部件与所代表结构的关系","模型图分别说明玻璃罩、气球和底部薄膜所代表的部分。",'lungCover',1],
    ["exchange-function-analogy","用功能上的相似解释人工肺这一称呼","科学技术阅读材料用人工肺比喻一种装置的气体交换功能。",'exchangeWall','人工肺功能类比',['气体侧','血液侧'],['流动标记','氧的标记'],1],
    ["object-and-supporting-diagram","分开生物个体和配套物品的示意图","本页配有物品示意图，图内可见规则的格子和外框。第125页将家蚕饲养装置与结茧装置分别画出。格位属于装置结构，观察到的茧数应另行记录，并注明是否存在遮挡。",'archive','配套格示意','器具图','格子总数','图例','格子用途','实际家蚕数'],
    ["pep7u-material-symbol-key","从模型图例读出材料与所代表对象的关系","学生模型旁的问题要求说明不同材料表示的部分。",'records','模型图例',['模型材料','图例所指','真实颜色'],'蓝色纸片','结构代号甲','图例未说明',1],
    ["suke-r356-simulation-versus-occurrence","给课堂模拟记录补上“模型中”的限定","这一页以课堂模拟表示生活中的某类现象，图中的活动属于学习情境。模拟得到的是课堂情境下的记录，解释时要保留模拟条件，不能据此判定真实个人的健康状况。",'filter','课堂相册',['模拟活动图','现场照','模拟记录表'],'明确为模拟',[0,2],'属于图像',[0,1],2],
    ["suke-r356-paper-model-evidence","识别无烟主题资料中的模型证据","页面用图示呈现模拟活动的学习情境。模拟图可以帮助读者理解某个现象，不能直接当作个人体检材料。",'roomAir',1],
    ["jishao-r357-model-and-sequence","按问题选择器官模型或发育影像","有性生殖一节开头安排结构模型与早期发育影像两类资料。带标注的模型适合看组成和相对位置。连续影像能呈现不同阶段的变化。",'table','模型和影像',['结构模型','连续影像'],['直接显示','适合查'],[['器官位置','系统归属'],['时期变化','发育顺序']],0,1,'按本例提供的图例选资料。'],
    ["jishao-r357-model-limit","给简化环境模型的图注划定范围","实践活动用示意图介绍用于讨论环境问题的模型。模型突出研究者关心的一部分关系，通常不能容纳真实环境中的全部因素。",'archive','简化环境','模型图','已选要素','图注','简化假设','完整现场'],
    ["bnu-seven-lower-folio-81","认识人工器官名称借用的功能","人工肾原理示意以膜两侧物质交换说明功能类比。",'exchangeWall','人工肾功能类比',['膜的一侧','另一侧'],['液体标记','可通过的物质'],1],
    ["bnu-seven-lower-folio-137","确认跨学科模型可以回答的问题","实践活动开篇说明模型可用于展示人体部分生理过程。",'review','人体模型评价',['说清要表示的功能','核对部件和对应过程','注明尺度和材料限制']],
    ["bnu-seven-lower-folio-140","识别装置示意图与真实结构的差别","资料以已有示意图表示人体某些功能的对应关系。",'lungCover',3],
    ["human-model-flow-versus-wall-transfer","用不同可见符号表示人体模型的流动与跨壁交换","展示呼吸、消化和循环协作时，可用不同线条或标记区分空气、血液和可经边界的物质。模型是否需要交换面取决于问题，简单外形或粗管不能表示所有微观结构。",'exchangeWall','血液流动与氧交换',['肺泡','血液'],['血液标记','氧的标记'],0]
  ],{driftFrame,oneFactor,fallingRecord,sideCounts,reachPlan,archive,scaleHeights,records,table,branches,pair,venous,roomAir,lungCover,exchangeWall,filter,review});


  const conceptLink=(name,left,link,right,distractor,q)=>['在词条之间放入连线词，再试着交换方向。依次读出起点、关系、终点，和教材中的原关系对照。只核对这条具体关系。',[C('关系',['空缺',link,distractor],q),C('方向',['从左至右','从右至左'])],([k,h])=>{
    const r=['……',link,distractor][k],a=h?right:left,b=h?left:right;
    return [head(name)+line(67,81,67,124,slate,2)+line(293,81,293,124,slate,2)+arrow(h?293:67,125,h?67:293,125,k===1&&!h?teal:slate,3)+
      tag(67,65,left,120,sky)+tag(293,65,right,120,mint)+tag(180,125,r,165,k?ivory:fog)+choose(['无连线词',link,distractor],k,0),
      a+' '+r+' '+b+'。'+(k===0?'缺少描述关系的词。':k===1&&!h?'保持了原图的对象、方向与含义。':'请核对连线词及原箭头方向。')];
  }];
  const twoArcs=(name,parent,a,b,c,kind,q)=>['比较分支起点与图例。切换连线高亮，选中一个分支再展开两支，判断表示类别并列、不同判断结果还是时间先后。',[C('聚焦',[a,b,'两条都看'],q),C('关系层',['隐藏','标出'])],([k,h])=>{
    return [head(name)+tag(180,62,parent,195,mint)+repeat(2,j=>{
      const x=91+j*178,c0=k===j||k===2?teal:slate;
      return tap(0,j,arrow(180,76,x,136,c0,k===j||k===2?4:1)+tag(x,151,j?b:a,137,j===k||k===2?mint:paper)+(h?tag(121+j*118,105,c[j],100,ivory):''));
    })+words(180,188,h?kind:'展开关系层核查',315),
      '聚焦 '+(k===2?a+'、'+b:k?b:a)+'。'+(h?'图中表示'+kind+'。':'箭头形状本身不能决定连线含义。')];
  }];
  const parentsCount=()=>['拖动聚焦点切换统计亲本来源、后代或连线。隐藏一部分图层，检查怎样避免把箭头总数当成个体总数。仅统计图示符号。',[C('图层',['仅丙','丙与丁']),C('统计',['亲本','后代','连线'])],([a,k])=>{
    const counts=[2,a+1,2*(a+1)];
    return [head('图例 · 从亲本指向后代')+repeat(2,j=>repeat(a+1,i=>arrow(102,70+j*60,249,a?70+i*60:100,k===2?orange:slate,3)))+
      repeat(2,j=>tag(61,70+j*60,label(j),82,k===0?mint:fog))+repeat(a+1,i=>tag(290,a?70+i*60:100,label(2+i),82,k===1?mint:fog))+
      choose(['亲本','后代','连线'],k,1),
      '所选计数为 '+counts[k]+'。本图中 '+counts[0]+' 个亲本、'+counts[1]+' 个后代、'+counts[2]+' 支来源箭头，每个后代有两条入线。'];
  }];
  const photoPair=(name,detail,claim,mode,q)=>['读示意图，拖动游标展开细节。点击资料层，区分画面能支持的描述和需要额外证据的解释。图像均为重绘示例。',[R('展开细节',1,6,4,'级'),C('申请图注',[detail,claim],q)],([n,k])=>{
    const stem=path('M170 143Q180 99 180 54','none',forest,5);
    const art=mode===1?rect(7,39,346,113,wash,4)+stem+repeat(3,i=>leafShape(175,136-i*25,i%2?54:-49,1.14))+
      repeat(n,i=>dot(218+i%3*14,132-i*14,5+i%3,paper,blue,2)):
      mode===2?stem+place(178,94,repeat(6,i=>place(0,0,oval(0,-28,15,27,paper,clay,1.2)+(i<n?path('M0 -15L0 -45M0 -24L6 -38','none',rose,2):''),1,i*60))+dot(0,0,8,ochre)):
      mode===3?repeat(2,i=>leafShape(148+64*i,144,i?13:-13,2.1,i?forest:['#e6efc7','#d4edb7','#bfdf98',lime,'#abc973','#94be69'][n-1])):
      stem+leafShape(176,145,-40,2)+leafShape(176,134,53,1.7)+repeat(n,i=>oval(137+i%3*10,88+18*Math.floor(i/3)+i%2*6,5,3,ochre));
    return [head(name)+art+track(0,n-1,5),
      '细节 '+n+' · “'+(k?claim:detail)+'”'+(k?'属于解释，图中没有提供独立验证资料。':'可按画面登记。不同展开程度仍属于同一份示意图。')];
  }];
  const earPhoto=()=>['点选耳朵或眼部，放大两张轮廓图的同一区域。比较图上可见的相对位置和形态，换到“听力”问题核对证据缺口。',[C('查看',['耳部','眼部']),C('问题',['可见形态','听力强弱'])],([k,h])=>{
    return [split('猫 · 示意','兔 · 示意')+repeat(2,j=>{
      const c=j?ivory:peach;
      return place(92+j*178,119,repeat(2,i=>{
        const x=i?25:-25;
        return j?oval(x,-42,13,36,c,k?slate:rose,k?1:3)+oval(x,-46,6,26,peach):
          place(x,-34,path('M-18 13L0 -31L19 13Z',c,k?slate:rose,k?1:3));
      })+oval(0,0,46,35,c,earth,1.5)+repeat(2,i=>dot(i?18:-18,-5,6,ink,k?rose:ink,k?3:1))+oval(0,5,5,3,clay));
    })+words(180,181,h?'无听力记录':k?'眼的相对位置':'两图耳廓形状',300),
      (k?'两图画有眼睛。':'此处猫耳呈三角，兔耳细长。')+(h?'外形图无法给出听力测值。':'不按相同比例绘制，不能量出实际长短。')];
  }];
  const lapse=(name,dates,notes,q)=>['读连续日期，先收起中间记录，再加入补充示例。移动日期界线，找出“本图首次可见”并判断能否确定实际开始时刻。',[R('读到',1,4,q,'项'),C('中间资料',['缺失','加入示例'])],([n,h])=>{
    const rs=[0,h?0:-1,h?1:-1,1],first=rs.slice(0,n).indexOf(1);
    return [head(name)+repeat(4,i=>{
      const x=51+86*i,s=i<n?rs[i]:-2;
      return tap(0,i+1,panel(x-37,52,74,91,s<0?fog:wash)+words(x,73,dates[i],62)+
        (s===1?repeat(7,j=>oval(x-19+6*j,107+6*sin(65*j),8,13,leaf)):words(x,111,s===-2?'未到':s===-1?'缺测':'未见',62)));
    })+track(0,n-1,3,51,177,258),
      (h?'补充模拟记录后，':'仅看已有记录，')+(first<0?'尚无可见记录。':'最早可见为'+dates[first]+'。')+'无法确定'+notes+'。'];
  }];
  const testQuestion=(name,subject,aspect,need,wrong,start)=>['组合可追查的问题。调整观察对象、需要比较的量和资料范围，检查哪里还不能由指定记录回答。',[C('对象',['未指明',subject],1),C('比较',[aspect,wrong],start),C('资料',['未提供',need],1)],([a,b,c])=>{
    const cards=[a?subject:'对象？',b?wrong:aspect,c?need:'资料？'],ok=a&&!b&&c;
    return [head(name)+arrow(74,94,165,94,teal)+arrow(197,94,292,94,teal)+repeat(3,i=>tap(i,1-[a,b,c][i],tag(61+119*i,94,cards[i],111,[a,!b,c][i]?mint:peach)+words(61+119*i,57,['对象','问题','依据'][i],97)))+
      tag(180,160,ok?'可以核对':'仍有缺项',208,ok?mint:peach),
      cards[0]+' × '+cards[1]+' · '+cards[2]+'。'+(!a?'先指定观察对象。':!c?'需要对应记录。':b?'这份材料没有给出所问信息。':'对象和比较量在指定资料内可核对。')];
  }];
  const intervalTime=(name,min,max,a,b,u)=>['拖动两个时间标记，读出各自时点和经过的间隔。刻度等距，首尾时刻都作为点，间隔数比含首尾的点数少一。',[R('起点',min,max,a,u),R('终点',min,max,b,u)],([m,n])=>{
    const X=i=>32+296*(i-min)/(max-min);
    return [head(name+' · '+u)+line(32,99,328,99,slate,3)+repeat(1+max-min,i=>line(X(i+min),91,X(i+min),107,slate,1))+
      line(X(m),99,X(n),99,m<=n?teal:rose,7)+repeat(2,i=>{const v=i?n:m,x=X(v),y=i?128:68;return line(x,y,x,99,i?orange:ocean,2)+tag(x,y,v,52,i?peach:sky)})+
      track(0,m-min,max-min,32,170,138)+track(1,n-min,max-min,190,170,138),
      n<m?'起点 '+m+u+' 晚于终点 '+n+u+'，先核对先后。':n+' − '+m+' = '+(n-m)+u+'。含首尾共有 '+(n-m+1)+' 个时点。'];
  }];
  const lifeWheel=()=>['旋转阶段指针。改变图上弧段的长度，再问相邻标记之间能否换算天数。图例只给先后。',[R('指针',1,4,2,'段'),C('图形',['等分','不等分'])],([n,k])=>{
    const names=['卵','幼虫','蛹','成虫'],angles=k?[0,115,203,292]:[0,90,180,270],X=i=>180+119*sin(angles[i]),Y=i=>101-71*cos(angles[i]);
    return [board()+repeat(4,i=>{const j=(i+1)%4,x=X(i),y=Y(i),dx=X(j)-x,dy=Y(j)-y;return arrow(x+.2*dx,y+.2*dy,x+.73*dx,y+.73*dy,i===n-1?rose:teal,i===n-1?4:2)})+
      repeat(4,i=>tap(0,i+1,tag(X(i),Y(i),names[i],81,i===n-1?ocean:paper,i===n-1?paper:ink)))+tag(180,100,'无时间刻度',109,peach),
      '示例蝴蝶 · '+names[n-1]+' → '+names[n%4]+'。'+(k?'线长改变，顺序不变。':'等分图形不代表实际等时。')+'繁殖后进入下一代。'];
  }];
  const fishTurn=()=>['拖动连续画面，观察鱼的朝向和轨迹。只保留末帧，对照哪些判断需要前后两幅以上的画面。',[R('帧序',0,8,6,'帧'),C('片段',['直游','转向'],1),C('显示',['连续轨迹','单帧'])],([n,k,h])=>{
    const X=i=>62+i*27,Y=i=>139-(k?i*i*1.3:0),a=i=>k?-Math.atan(2.6*i/27)*180/PI:0;
    return [board(wash)+repeat(5,i=>line(14,23+i*30,346,23+i*30,paper,2))+
      (h?'':repeat(n,i=>line(X(i),Y(i),X(i+1),Y(i+1),teal,2)+dot(X(i),Y(i),3,teal)))+
      place(X(n),Y(n),oval(0,0,29,13,orange,clay)+path('M-24 0L-44 -16V16Z',clay)+dot(17,-3,3,ink)+arrow(0,-21,36,-21,ocean),1,a(n))+track(0,n,8),
      '图中方向角约 '+fmt(-a(n),1)+'°。'+(h||!n?'一帧只能读当前朝向。':k?'与起点相比方向发生变化。':'这个片段保持原方向。')];
  }];
  register([
    ["distinguish-topic-grouping-arrows-from-ecological-cause-arrows","分清知识分类图的连线与生态过程图的因果箭头","第96页给出初中生物学知识结构图，将生物与环境、生态系统和生态安全按主题层次归类。",'twoArcs','知识分类图','生物与环境','生态系统','生态安全',['主题一','主题二'],'并列主题',2],
    ["aid-flow-reading","按判断条件解读急救教学图的分支","在教学流程图中，分支标签表示不同的判断结果，箭头指出相应路径。读图练习仅考查图示理解。",'twoArcs','纸面流程图','判断框','支路甲','支路乙',['满足','不满足'],'判断结果不同',0],
    ["pep8l-concept-map-verbs","在单元概念图中核对连线上的关系词","单元小结用位置、控制和影响等不同关系组织概念。",'conceptLink','环境与性状','环境','影响','性状表现','属于',0],
    ["suke-r354-source-lines-and-parent-count","沿来源箭头区分亲本数和后代数","教材用来源不同的遗传信息说明两类生殖方式，图中箭头表示传递方向。图例决定箭头的含义。数来源要看有几个不同的起点，数去向要看指向几个不同的终点。",'parentsCount'],
    ["suke-r354-read-the-connector-as-a-verb","把概念图中的连线词读进完整的生物学判断","章节回顾用概念图串联性状、基因与遗传信息，线上短语指明概念关系。按箭头方向把两个概念和关系词连成一句，再判断整体与局部的关系是否正确。",'conceptLink','基因与 DNA','基因','是具有遗传效应的','DNA 片段','包含全部',0],
    ["suke-r356-object-or-relationship","读概念图时区分对象名称与关系说明","教材用几个相互联系的概念说明传染病流行需要的条件。列出几个词只能表明讨论的对象。要表达它们之间的联系，还要读出图中的连接词和适用条件。",'conceptLink','免疫知识图','胸腺','属于','免疫器官','等同于',1],
    ["jishao-r357-self-check-map","用图中的连线检查遗传知识自评","本章小结要求检查自己能否说明染色体、DNA与基因的关系。能认出三个名词和能说明三者关系是两种学习成果，可用带有说明的连线检查后一项。",'conceptLink','自评遗传知识','基因','是具有遗传效应的','DNA 片段','代表全部',2],
    ["separate-the-first-sighting-of-algae-from-their-unobserved-origin","分清绿膜第一次被看见的时间和它的来处","连续图片可记录某个位置什么时候出现可见物。回溯其来源需要另有能够连接前后身份的记录。",'lapse','绿膜相册',['周一','周二','周三','周四'],'实际出现时刻或来处',4],
    ["separate-visible-gas-bubbles-from-evidence-identifying-the-gas","分开登记叶面出现气泡和气体成分已得到确认","第32页“观察·思考”先引导看金鱼藻叶片表面的气泡，后文再说明确认气体成分还需要另一类现象。",'photoPair','水草旁的气泡','有气泡','已确认成分',1,1],
    ["distinguish-a-windy-island-wing-count-from-a-proven-cause","把海岛昆虫翅部比例与海岛有风的解释分开","第63页用常有大风的海岛与无翅、残翅昆虫图片引导比较现象和解释。",'archive','海岛昆虫','计数表','无翅者较多','环境资料','岛上有风','唯一成因'],
    ["separate-visible-plant-damage-from-attributed-environmental-cause","分开记录植物受损景象与环境成因证据","图7-2-4作为环境压力影响生物的景象，正文另说明其环境因果背景。本页调查活动要求找能支持所述影响的资料。",'photoPair','叶片外观','叶片斑驳','环境所致',0,1],
    ["historical-observation-boundary","从科学史图分清被观察的现象和解释","教材的历史图示用几幅画面对照植物和空气的关系。复述时区分图中可见的现象、据此作出的解释与后来补充的证据。",'archive','科学史旧图','图中轮廓','画有植物','图中颜色','绿色','空气已改变'],
    ["visible-description-explanation","分开食品外观的日常称呼和教材中的解释","导语用食品表面长毛的日常说法引出真菌。",'branches','日常称呼',['外观','解释'],[['毛状外表',1],['颜色记录',1],['真菌相关',2]]],
    ["north-r358-evidence-vs-claim","从叶片图中分开看见的颜色和推断的条件","本页围绕叶片不同部位的现象与解释提出讨论。颜色变化可以写在现象栏，对光的作用的判断应列在解释栏。",'photoPair','叶色对比','深浅不同','光照不同',3,0],
    ["north-r358-gas-evidence","分辨气泡记录与气体成分结论","本页叙述水生植物资料中出现气泡的现象，讨论气体是什么。一张气泡照片可以说明有气泡，不能单凭气泡的外形确定气体成分。",'photoPair','水草观察','叶旁有气泡','气体是氧',1,0],
    ["north-r358-lily-observation","将百合花图上的颜色分布和物质运输解释分开","本页用百合花的图文记录追踪植物体内的运输部位。颜色出现的位置属于图像信息，关于运输的作用需要把不同部位的证据联系起来。",'photoPair','花瓣图版','红色纹路','证明运输',2,0],
    ["bnu-seven-lower-folio-141","按评价表分辨记录与推论","作品评价表将说明依据、展示表现等项目分列。",'branches','观察或推论',['观察','推论'],[['叶有斑点',1],['叶色较深',1],['原因是缺水',2]]],
    ["egg-white-observation","从蛋清记录中区分条件、现象与解释","比较记录时，把温度等条件、肉眼可见的变化与对原因的解释分别登记。外观变化不能直接给出营养成分含量。",'branches','原记录分栏',['条件','现象','解释'],[['较高温度',1],['白色凝块',2],['结构变化',3]]],
    ["specify-an-organism-and-an-observable-comparison-in-a-nature-question","给自然现象的问题补上观察对象和比较项","第2页由叶变色、冬眠等现象引出关于具体生物及其变化的科学问题，支持从泛问转向可核查的问题。",'testQuestion','秋季记录','同一树种','叶色差别','两期彩图','叶内含量',1],
    ["sort-biology-questions-by-form-function-and-environment-relationship","把生物问题按形态、活动过程和环境关系归栏","第19页讨论框和正文列出生物学研究的多个面向，包括形态、结构、生理和生态，为同一生物材料的不同提问提供分类依据。",'branches','生物问题',['形态','生命活动','环境关系'],[['叶片形状',1],['蒸腾作用',2],['干旱影响',3]]],
    ["pep7u-individual-composition-question","识别导问中关于生物体组成的问题","导问把细胞的比较、来源和生物体的组成分开提问。",'filter','细胞数量与运动',['草履虫','人','酵母菌'],'单个细胞',[0,2],'依靠纤毛游动',[0],0],
    ["pep7u-head-photo-limits","对照猫和兔的头部照片提出可回答的问题","猫、兔头部的配图提示读者从可见细节继续追问。",'earPhoto'],
    ["pep7u-occurrence-question-words","区分询问分布地点和询问多少的句子","本页把在哪里出现和数量差异分为不同的问题。",'branches','野外提问',['地点','数量'],[['分布区域',1],['观察地名',1],['个体多少',2]]],
    ["pep8l-inquiry-retrospective","用具体学习成果说明探究能力的进步","回顾页邀请学生用实例介绍自己在学习中的收获。",'review','问题前后对比',['保留原问题','在修改稿中标出对象','按同一要求对照修改']],
    ["north-r354-questions-about-life","用现象和活动规律辨认生物学问题","导读把认识生命现象与科学家发现、思考问题的经历连在一起。判断问题属于哪一类，应看它想了解的是生物的活动，还是观察所用工具的特征。",'branches','研究主题',['生命活动','观察工具'],[['植物蒸腾',1],['鱼类取食',1],['望远镜',2]]],
    ["jishao-r357-question-and-goal","给环境专题分开写研究问题和学习目标","跨学科活动以温室效应为例，在不同栏目呈现问题和活动目标。问题提出需要解释的现象，学习目标说明希望学会的本领，二者都不能代替研究结论。",'branches','环境课题',['研究问题','学习目标'],[['哪里树多',1],['学会读图',2],['掌握统计',2]]],
    ["jishao-eight-upper-project-question","辨认跨学科项目中需要继续查证的问题","把任务一中待查的问题和已经收集到的资料分栏，明确还缺少哪一类证据。 带有标注的图例可以把名称和位置对应起来，出版年份做不到。",'testQuestion','图名与位置','图中两处','所在位置','标注详图','出版年份',0],
    ["tell-a-short-lived-response-from-growth-in-a-timed-life-record","用连续时间记录区分一时反应和持续生长","第11页图1-4及正文把生物的应激反应及其生长并列，给出叶姿改变和幼体逐渐长大的不同例子。",'table','时间尺度',['叶片','幼树'],['时程','变化'],[['短时','姿态恢复'],['数月','持续长高']],0,1,'不可仅凭单幅图判断持续生长。'],
    ["strawberry-milestone-time","从草莓记录分清首次观察日和阶段历时","草莓生长图按阶段展示植株的变化。读日志时核对每个阶段的日期，首次记下的日子可能晚于实际发生的时刻。",'intervalTime','五月同一时刻',1,14,3,9,'天'],
    ["photo-count-not-time","区分并列照片的图序与可核实的时间信息","资料页下方安排多幅照片，可看见不同画面并列。",'archive','并列图版','排版序号','图二','照片','可见结构','拍摄时刻'],
    ["pep8l-timepoint-gaps","辨认资料表中时点与时间间隔的区别","练习表把起点和两个后续时点写在同一行。",'intervalTime','课堂时间表',0,12,8,12,'个月'],
    ["suke-r356-circular-diagram-no-time-scale","从生活史图中区分阶段顺序与持续时间","拓展页用环形示意呈现生物生活史，箭头连接不同阶段。未注明时间比例的生活史示意图主要表示先后联系。图上弧线的长短不能当成各阶段实际持续的天数。",'lifeWheel'],
    ["suke-r356-classification-or-chronology","把生殖分类图和发育时间图分开读","章末复习用概念图归纳不同生殖方式。有性生殖和无性生殖是并列的类别。发育阶段的时间图则表示同一个体经历的阶段。",'twoArcs','生殖分类','生殖方式','有性生殖','无性生殖',['类别一','类别二'],'同一标准下并列',1],
    ["north-r358-project-menu","区分植物生活史项目与器具设计项目","跨学科实践导语列出植物一生变化和无土栽培两个主题。记录番茄从种子到结果的经历与介绍一套装置，展示的重点不同。跨学科实践导语区分植物生活史和栽培装置。记录植物生活史时，要追踪花中子房与胚珠的发育去向。",'filter','番茄生活史',['番茄分期图','工具草图','番茄单张照'],'有番茄记录',[0,2],'包含阶段变化',[0],0],
    ["locate-the-unchecked-part-of-a-natural-history-claim","找出自然观察结论中仍缺证据的那一段","第24页单元总结从上一页接续论述以证据和数据作逻辑判断，并强调严谨求实。题目仅使用编写的自然图文记录。",'archive','池塘观察','北池照片','有一尾鱼','图片日期','周二','南池也有鱼'],
    ["fish-hypothesis-match","给鱼的运动假设配上对应画面","教材中的几种设想分别涉及体形、鳍和水中运动。每个设想需要与所指部位、动作和结果对应的画面证据。",'fishTurn'],
    ["north-r354-prediction-keeps-its-condition","复述一条预期时保留它成立的前提","探究材料把暂时的解释和由此预计会见到的情形分开表述。叙述预期时要保留成立的条件和推测性的语气，不能先写成实际发生的事。",'records','条件性预期',['前提','情境','预期'],'鸟随成熟果实而来','该坡果实先熟','该坡可能先见鸟'],
    ["north-r354-what-follows-from-a-mismatch","用已有记录判断某条预期有没有得到支持","研究方法的归纳提醒读者把所得材料和原先预期相对照。核对预期时要把每条记录都考虑进去，特别留意与“全都”这类说法不符的资料。",'table','落叶记录',['草稿','秋季记录'],['性质','先落叶'],[['预期','甲树'],['本年观察','乙树']],0,1,'比较本年观察是否与预期相符。']
  ],{twoArcs,conceptLink,parentsCount,lapse,photoPair,archive,branches,testQuestion,filter,earPhoto,review,table,intervalTime,lifeWheel,fishTurn,records});


  const trendOnly=()=>['沿曲线读方向。切换两把不同的假想纵尺，观察同样的曲线怎样对应不同数值。假想刻度仅用于比较，不可引用作原图数量。',[R('时段终点',2,5,3,'点'),C('纵轴',['无刻度','假想尺甲','假想尺乙'])],([n,k])=>{
    const vals=[1,3,5,4,2],X=i=>63+65*i,Y=i=>148-17*vals[i],m=k===1?10:100;
    return [head(k?'假设刻度 · 非原始数据':'狼数量曲线 · 趋势重绘')+line(47,45,47,151,ink,2)+line(47,151,337,151,ink,2)+
      repeat(5,i=>(i?line(X(i-1),Y(i-1),X(i),Y(i),i===n-1?rose:teal,4):'')+dot(X(i),Y(i),5,teal)+
        (k?words(X(i),Y(i)-12,vals[i]*m,56):''))+track(0,n-2,3),
      '第 '+(n-1)+' 至 '+n+' 点，'+(vals[n-1]>vals[n-2]?'上升。':'下降。')+(k?'假想尺上相差 '+abs(vals[n-1]-vals[n-2])*m+'，不能当作原图实测值。':'原图没有可换算的纵轴量。')];
  }];
  const signedDiff=(name,first,last,unit,step,max)=>['两支标尺共享零点。移动起始和末尾读数，比较末值、变化量和差的绝对值。保留题表中的单位。',[R('起始',0,max,first,unit,step),R('末尾',0,max,last,unit,step),C('显示',['末减初','绝对差'])],([m,n,k])=>{
    const d=fmt(n-m),X=v=>48+v/max*260;
    return [head(name+' · '+unit)+repeat(2,i=>{
      const v=i?n:m,y=i?135:69;
      return line(48,y,308,y,fog,10)+line(48,y,X(v),y,i?orange:ocean,10)+dot(X(v),y,7,i?orange:ocean)+
        words(X(v),y+(i?24:-15),v,77)+words(22,y+5,i?'末':'初',33);
    })+(d?arrow(X(m),102,X(n),102,teal,3):dot(X(m),102,4,teal))+
      tag(180,182,(k?'差值大小 ':'净变化 ')+(k?abs(d):d),183,mint),
      (k?'|'+n+' − '+m+'| = '+abs(d):n+' − '+m+' = '+d)+' '+unit+'。'+(d>0?'末值较大。':d<0?'末值较小。':'两值相同。')];
  }];
  const missingCells=(name,values,u,q)=>['点击每张记录，在原读数、零和缺测之间切换。只汇总有效的数值格，留意“0”也占一条有效记录。',values.map((v,j)=>C('第 '+(j+1)+' 格',[v+u,'0'+u,'缺测'],q[j])),v=>{
    const rows=v.map((b,j)=>b===2?null:b===1?0:values[j]),nums=rows.filter(x=>x!==null);
    return [head(name+' · 有效 '+nums.length+' 格')+repeat(3,i=>tap(i,(v[i]+1)%3,tag(61+i*119,74,label(i),96,wash)+tag(61+i*119,112,v[i]===2?'—':rows[i]+u,101,[mint,peach,fog][v[i]])))+
      words(180,170,'已测零值 '+nums.filter(x=>x===0).length+' · 缺测 '+(3-nums.length),307),
      '有效 '+nums.length+' 格，缺测 '+(3-nums.length)+' 格。'+(nums.length?'合计 '+sum(nums)+u+'，平均约 '+fmt(sum(nums)/nums.length)+u+'。':'全部缺失，不计算平均。')];
  }];
  const means=(name,a,b,c,u,N,n)=>['移动各条测值，再改变展示的记录条数。横线表示当前平均值。可以试着改变单条读数，同时保持平均不变。',[R('甲',1,N,a,u),R('乙',1,N,b,u),R('丙',1,N,c,u),R('展示',1,3,n,'条')],([x,y,z,j])=>{
    const A=[x,y,z].slice(0,j),avg=sum(A)/j,Y=i=>147-85*i/N;
    return [head(name+' · '+u)+repeat(j,i=>rect(52+i*98,Y(A[i]),57,147-Y(A[i]),A[i]>=avg?teal:sea,4)+words(80+i*98,Y(A[i])-10,A[i],84))+
      line(28,Y(avg),332,Y(avg),rose,2,'6 3')+tag(180,179,'平均 '+fmt(avg),212,ivory),
      '合计 '+sum(A)+' ÷ '+j+' ≈ '+fmt(avg)+u+'。'+(j===1?'单个数据不能评价波动。':'极差 '+(Math.max(...A)-Math.min(...A))+u+'，'+(A.every(v=>v===avg)?'本组数值相同。':'本组并非每一个读数都等于平均值。'))];
  }];
  const hypothesis=(name,problem,a,b,source,q)=>['把暂时解释与研究问题对齐。切换候选解释，再展开证据目录，检查它是否回答同一个问题，是否已经被证实。',[C('候选解释',[a,b],q),C('证据目录',['不展开','查看所需资料'])],([i,j])=>[
    head(name+' · '+problem)+choose([a,b],i,0,73)+arrow(95+170*i,88,180,124,i?rose:teal,3)+tag(180,143,j?source:'还需哪些资料？',256,j?mint:fog)+
      words(180,183,i?'与问题错位':'指向原问题',230), (i?b:a)+' · '+(i?'未解释原问题。':'是待核验的解释。')+(j?'需查“'+source+'”，列出所需证据不代表已经取得。':'点击第二层，检查看什么证据。')]];
  const chartLegend=()=>['查看没有班级标签的活动统计图，尝试切换两种配法。只有补回原登记标签时才确认哪班对应哪根柱。图为虚构记录。',[C('原始标签',['遮住','显示']),C('尝试配对',['甲左乙右','乙左甲右'])],([k,n])=>[
    head('活动统计 · 人次')+repeat(2,i=>rect(79+i*147,i?55:81,56,i?85:59,i?teal:blue,3)+words(107+i*147,i?47:72,i?17:12,60)+
      tag(107+i*147,167,(k?'原表 ':'假设 ')+label((i+(k?0:n))%2)+'班',117,k?mint:peach)),
      (n?'假设乙班 12 人次。':'假设甲班 12 人次。')+(k?n?'与原表标签不符。':'与原表相符。':'只见柱高，无法确认班级。')]];
  const daylight=()=>['比较两张示意日程。改变日照时长并独立调节选定时刻的亮度，检查白昼更长是否就能断定某一刻更亮。',[R('晚春白昼',8,16,14,'小时'),R('晚春正午读数',1,9,4,'格'),C('比较',['白昼长短','正午读数'])],([n,v,k])=>[
    head('示例资料 · '+(k?'亮度格':'小时'))+repeat(2,i=>{
      const m=i?n:12,t=i?v:6,y=66+i*60;
      return words(44,y+5,i?'晚春':'初春',61)+rect(78,y-15,192,30,night,3)+rect(174-4*m,y-15,m*8,30,sand,3)+
        fade(t/9,sun(174,y,.61))+tag(311,y,k?t:m,65,ivory);
    })+track(0,n-8,8),
    '晚春相对初春，白昼差 '+(n-12)+' 小时，正午亮度差 '+(v-6)+' 格。'+(k?'记录特定时刻。':'记录时间跨度。')]];
  const grams=()=>['在组成表旁移动体积刻度。切换每升含量与本杯总量，观察体积改变时哪一个保持不变。只做给定数字换算。',[R('体积',.1,1,.5,'L',.1),R('每升含量',1,8,4,'g/L'),C('查看',['每升值','本杯总量'])],([v,c,k])=>[
    head('每升含量 × 体积')+rect(52,161-107*v,109,107*v,sea,0)+path('M52 49V161H161V49','none',ocean,3)+
      repeat(11,i=>line(52,161-10.7*i,52+(i%5?10:19),161-10.7*i,ink,1))+words(111,136,v+' L',82)+
      tag(259,78,c+' g/L',139,k?fog:mint)+tag(259,128,fmt(v*c)+' g',139,k?mint:fog)+track(0,v-.1,.9),
      c+' g/L × '+v+' L = '+fmt(v*c)+' g。'+(k?'本杯总克数随体积变。':'每升含量由表给出。')]];
  register([
    ["read-relative-rise-when-ecosystem-curves-have-no-count-scale","给无计数刻度的生物数量曲线保留读数边界","图7-2-1横轴标年，纵轴只标生物数量，未提供数字刻度或单位。线形可支持同一条曲线的相对高低和变化方向。",'trendOnly'],
    ["chart-point-vs-interval","把数量曲线上的时点读数和时段变化分开","教材曲线的横轴和纵轴分别表示时间与记录量。练习借用校园名录的累计记录，区分某时点的总数和一段时间的增加量。",'series','周一至周三累计照片',[4,10,12],'张',0,2],
    ["germination-temperature-delta","从温度记录中读出各组自己的温升","记录表同时列出起始温度和后来温度。先用每组自己的末值减初值，再比较温升，避免把起点不同误认为变化量不同。",'signedDiff','本行温升',19,23,'℃',1,40],
    ["bnu-seven-lower-folio-60","比较同一列记录的起止温度","能量观察表用温度变化值记录前后差异。",'signedDiff','同列温升',21,28,'℃',1,40],
    ["use-a-fern-habitat-clue-without-inferring-an-exact-site-soil-value","依据芒萁图注提出待核的土壤环境判断","图7-14给芒萁常见于酸性土壤的指示关系，另列其他蕨类形态与用途。只解释已有资料。",'hypothesis','芒萁记录','土壤特点？','可能偏酸','鸟飞去了别处','同地土壤记录',0],
    ["pep7u-discussion-hypothesis-role","识别讨论材料里有待检验的解释","本页将问题、假设和结论放进不同的讨论环节。",'hypothesis','研究札记','叶色为何不同？','光照条件不同','图片编号相同','同期条件与叶色',1],
    ["pep7u-hypothesis-question-match","识别科学故事中提问与假设的对应关系","本页的科学史故事追问研究者要解释的现象及其假设。",'hypothesis','模拟阅读卡','鸟为何减少？','可能转移地点','花有多种颜色','可比时段的活动记录',0],
    ["north-r354-question-before-idea","给自然笔记中的疑问与暂时解释分别加标签","探究故事由观察到的现象引出问题，再讨论可能的解释。提问指出想知道的事情，假设则尝试给出一个有待检验的回答。",'hypothesis','枝头记录','鸟为何减少？','可能去了果园','树叶本身有色','两地同期观察',0],
    ["suke-r356-chapter-question-or-answer","把章首提出的问题和已经给出的事实分栏","第十七章导读先回顾人类抵御疾病的经历，再列出这一章准备讨论的问题。导读中的问题指明接下来要寻找的内容。要回答它，还需从后面的材料提取证据。",'branches','预习卡',['待回答','给定信息'],[['如何抵御',1],['皮肤覆盖',2],['何为免疫',1]]],
    ["north-r358-proposal-data","在叶绿素资料中分清假设与颜色记录","教材提出有关叶绿素形成的讨论问题，要求说明假设的依据。叶片呈现的颜色是可记录的信息，环境怎样影响叶色属于需要解释的问题。",'branches','叶色资料',['观察','原因假设'],[['甲叶较浅',1],['乙叶较深',1],['或与环境有关',2]]],
    ["north-r358-reserve-claim","分辨种子营养问题中的疑问与猜想","教材提出种子里可能贮藏哪些成分的讨论问题。问“有哪些”是提出问题，答“可能有”是提出猜想，是否成立还需要资料。",'branches','种子资料',['问题','假设','已有记录'],[['含什么物质',1],['可能有淀粉',2],['照片有种子',3]]],
    ["project-missing-observation","区分项目记录中的空白、零值与失访","小组报告要能回查每个编号的观察记录。空白可能代表未填写，零表示实际观察后未见目标现象，二者的统计含义不同。",'missingCells','月季新叶',[2,1,4],'片',[1,2,0]],
    ["pep8l-fruit-count-row","按题表的颜色栏核对整组子代株数","复习页的表格逐组列出两种果色对应的株数。",'pair','单株仅计一次',350,110,'株','sum','红果','黄果'],
    ["suke-r354-blank-versus-absence","辨认性状调查表里的未填和明确不符","调查表规定相符与不符各用一种记号，空白格还没有给出判断。空白没有提供肯定或否定的信息，统计明确回答时只计入填写了相应符号的格子。",'branches','调查图例',['符合','不符','未填'],[['对号',1],['叉号',2],['空白',3]]],
    ["bnu-seven-lower-folio-61","区分没有记录与数值为零","能量资料讨论提醒比较读数和结论的依据。",'missingCells','能量登记',[24,12,30],'千焦',[0,2,0]],
    ["energy-data-repeatability","从并列记录判断能量数据是否稳定","讨论题让读者思考只看一次记录是否可靠，并列有数据表。",'means','单位质量能量示例',7,9,6,'示意单位',12,1],
    ["silk-average-individual","解释家蚕资料表中的平均值与个体值","表题注明平均值，表头分别标出长度、质量等指标。",'means','家蚕体长示例',2,3,4,'厘米',7,3],
    ["suke-r356-mean-and-observation","从记录表中区分组平均值与各次读数","章末资料表按组列出记录，读表时需分清单项结果与汇总信息。组平均值是对整组数据的概括，不能据此断言每次或某一次的记录一定等于平均值。",'means','课堂三次计数',7,9,14,'次',20,3],
    ["north-r358-day-mean","区分每日平均值和单粒种子的记录","萌发记录页连续列出多日测量与绘图任务。同一天多粒种子的平均长度是组内数值的概括，未必等于每一粒的长度。",'means','三粒种子长度',2,4,6,'毫米',10,3],
    ["north-r358-mean-dry-mass","从每株平均干重读出差值与单位","课后数据表按组列出第14天的每株平均干重。每株平均干重可直接与另一组同日同单位的平均值比较，不能当作整组总量。",'signedDiff','第二组到第一组',4,4.3,'克/株',.1,8],
    ["silk-source-column","为蚕桑文化资料保留可回查的出处","资料任务提到书籍、网络和博物馆等来源，并提醒关注可靠性。",'review','蚕丝织物展签',['保留博物馆与展区','核对展品和图签题名','注明参观日期或出处']],
    ["research-credit","把调节研究中的个人贡献与合作成果分开","阅读科学家资料时，分别标记提出问题、参与研究、提供证据和发表成果的主体。评价研究贡献既要指出谁记录了什么，也要区分资料支持的调节方式。激素由血液运输，神经调节依靠神经系统传递信息。",'archive','人物贡献','人物简介','参与研究','团队署名','合作成果','个人独占'],
    ["suke-r356-exhibit-source-types","给展览中的文字、图画和数据标明出处","本页从小组交流转向参观主题展览，适合练习整理展览资料。展板上的原文、参观者概括的意思和自己提出的问题应当分别标明，便于他人查证。",'records','展图出处样例',['展览名称','图题','所在展区'],'校园主题展','活动统计','资料区'],
    ["training-evidence","区分识图成绩与模拟练习的表现证据","识别示意图、观看示范、参加指导下的模拟练习对应不同的学习记录。",'archive','识图与表现','图卡作答','器材名称','图中指认','位置对应','演练熟练度'],
    ["suke-r356-comment-and-evidence","用可核对的依据评价小组展示","本页以展示、交流和评价整理学习成果。一条有用的评语可以指出缺少的资料、它影响了哪个判断以及怎样使表达更清楚。",'chartLegend'],
    ["suke-r356-learning-goal-and-evidence","用具体作品说明健康学习目标达成了哪一项","单元回顾列出学习后的能力和社会责任方面的目标。学习目标描述希望具备的能力，学习证据要展示已经完成的任务或作品。二者需要相互对应。第50页将模拟练习与健康生活态度分列。课堂作品应按具体学习目标分类评价。",'review','宣传数据出处说明',['定位原始数据表','注明调查范围和时间','同伴按说明找回原表']],
    ["pep7u-growth-same-dog","从生长记录中区分原个体和新个体","图文并列种子长成幼苗和亲代产生后代的实例。",'table','小狗相册',['前期','后期'],['个体编号','示例体长'],[['小狗甲','25 厘米'],['小狗甲','37 厘米']],0,0,'按同一编号追踪同一个体。'],
    ["life-signs-paired-scenes","用结果与取食的细节说明不同生命活动","果实中形成种子可作为植物繁殖的证据，动物捕获并吃下猎物表明它要获取食物。判断时要说清画面中的具体变化。",'table','生命活动',['黄瓜','螳螂'],['记录细节','对应活动'],[['结果有种子','繁殖'],['捕食昆虫','取食']],1,1,'比较记录中的活动。'],
    ["north-r354-keep-the-unit-of-an-entry","按资料的计数单位分开条目种数和方数","思考题分别列出古籍收录的药物种数与附方数量，两项统计各有所指。比较数字先辨清计数对象，种数、照片数和附加条目数不能相互替代。第23页将药物、附图和药方分项计数。条目和图片可有多对多关系，统计物种需要独立的分类依据。",'branches','古籍计数单位',['药物种类','附方数量'],[['药物种数',1],['方剂个数',2],['收录几种药',1]]],
    ["jishao-eight-upper-survey-columns","核对卫生调查表的列名与每格信息","核对本节调查表里的列名，看每一条记录是否回答了对应问题。 “在哪里”问地点，对应调查地区这一列。",'records','卫生调查示例',['材料题名','调查地区','记录年份'],'班级调查','示例地区甲','2024 年',1],
    ["jishao-r354-light-duration-not-brightness","把光照时长与某一时刻的明亮程度分开","非生物因素的实例中，有的说明光照时间的长短，有的说明温度。记录光照时长要看起止时刻，判断光线强弱则需要另有能说明明亮程度的资料。",'daylight'],
    ["bnu-seven-lower-folio-82","从组成表辨认浓度与总量的区别","练习表以每升克数比较几种液体的物质组成。",'grams'],
    ["bnu-seven-lower-folio-107","分开记录温度示数与主观感受","温度感觉讨论对照主观描述和客观读数。",'branches','温度资料',['仪表示数','主观感受'],[['温度计 21℃',1],['感觉冷',2],['感觉热',2]]]
  ],{trendOnly,series,signedDiff,hypothesis,branches,missingCells,pair,means,review,archive,records,chartLegend,table,daylight,grams});

  return labs;
})();
