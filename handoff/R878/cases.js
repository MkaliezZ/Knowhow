// The earlier sorting cards and branching questions are still available
// after these models. All examples are local and have no effect on scores.
const cases878Labs=(()=>{
  const {labs,lab,range:R,choose:C,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,ivory,paper,
    rect:b,dot:d,line:l,path:p,txt:t,place:at,repeat:r,tap,grip,chip,person}=projectLabKit('case-lab');
  const ocean='#173c54',dusk='#385172',clay='#bf6141',foam='#dcece6',mist='#f4f6ed',wine='#8a4057',pale='#fff1d1';
  const field=(c=mist)=>b(0,0,360,200,c,0);
  const label=(x,y,w,text,c,fg=paper)=>b(x-w/2,y-12,w,24,c,6)+t(x,y+5,text,fg,13);
  const slide=(i,n,max,left=24,right=336,y=180)=>{
    const unit=(right-left)/max,x=left+unit*n;
    return l(left,y,right,y,'#b2c8cc',5)+l(left,y,x,y,teal,5)+grip(x,y,i,unit);
  };
  const arrow=(x,y,u,v,col=blue)=>l(x,y,u,v,col,3)+at(u,v,p('M1 0L-9 -6V6Z',col),1,Math.atan2(v-y,u-x)*180/Math.PI);
  const add=(id,key,title,guide,controls,render)=>lab(id,title,'case-878-'+key,guide,controls,'看判断依据',render);
  const terms='立春 雨水 惊蛰 春分 清明 谷雨 立夏 小满 芒种 夏至 小暑 大暑 立秋 处暑 白露 秋分 寒露 霜降 立冬 小雪 大雪 冬至 小寒 大寒'.split(' ');
  add('history.r848.026','month','从立春沿年轮找月首',
    '拨动年轮，每格跨一个节气。再改变纸上的月相，观察哪一种月首会随朔移动。',
    [R('节气序号',1,24,3),C('假设当天月相',['朔','上弦','望','下弦'],1)],([k,phase])=>{
      const i=k-1,m=Math.floor(i/2)+1,first=i%2===0;
      const dial=at(93,97,d(0,0,82,paper)+d(0,0,72,mint)+d(0,0,45,ocean)+
        r(24,j=>tap(0,j+1,at(0,0,l(0,-54,0,j%2?-62:-72,j===i?clay:j%2?teal:jade,j===i?6:3)+
          d(0,-66,8,'transparent'),1,15*j)))+
        at(0,0,p('M-7 -48L0 -78L7 -48Z',orange),1,i*15)+
        t(0,-2,terms[i],paper,17)+t(0,20,'第 '+m+' 月',gold,14));
      const moon=d(202,114,20,ocean)+[ '',p('M202 94A20 20 0 0 1 202 134Z',gold),
        d(202,114,20,gold),p('M202 94A20 20 0 0 0 202 134Z',gold)][phase];
      const fig=field()+dial+label(266,24,160,'十二气历设想',jade)+
        t(266,56,terms[i-i%2]+' 起月',ink,15)+t(266,77,first?'当天换月':'尚在同一月内',first?jade:ochre,14)+
        moon+t(287,110,'传统农历',ink)+t(287,130,phase?'当天非初一':'朔日为初一',blue)+
        slide(0,i,23,22,338,184);
      return [fig,'节气序号 '+k+'，设想中的第 '+m+' 月从'+terms[i-i%2]+'开始。'+(first?'当天就是月首。':'这一天是该月的中气。'),
        '十二气历是沈括提出的设想。它按节划定月首，传统农历以朔定月首，并以节气协调季节。月相选择为对照假设，等分刻度不表示各段天数相等。'];
    });
  add('history.us-constitutional-branches-checks-and-political-limits','veto','让议案走完否决后的路径',
    '两院已经通过一项普通法案。试着退回重议，再改变每院的赞成票。两组票数均为课堂假设。',
    [C('总统处理',['签署','否决退回'],1),R('众议院重议赞成票',0,12,8,' 票'),R('参议院重议赞成票',0,9,5,' 票')],
    ([v,h,s])=>{
      const approved=!v||h>=8&&s>=6;
      const chamber=(name,x,i,n,max,cut)=>{
        const color=!v?'#71818a':n>=cut?jade:wine;
        return b(x-77,65,154,89,paper,8,color,1.5)+t(x,83,name,color,14)+
          r(max,j=>tap(i,j+1,d(x+(j-(max-1)/2)*11,103,5,v&&j<n?color:'#d9e4e3')))+
          t(x,122,v?n+' / '+max+'　门槛 '+cut:'不进入重议',ink,13)+
          (v?slide(i,n,max,x-58,x+58,144):l(x-49,142,x+49,142,foam,3));
      };
      const fig=field()+label(61,23,99,'两院通过',ocean)+arrow(114,23,147,23)+
        tap(0,1-v,chip(235,23,161,v?'总统否决 ↺':'总统签署',true))+
        (v?l(235,40,235,51,clay)+l(94,51,266,51,clay)+arrow(94,51,94,63,clay)+arrow(266,51,266,63,clay):'')+
        chamber('众议院',94,1,h,12,8)+chamber('参议院',266,2,s,9,6)+
        label(180,179,284,!v?'签署后成为法律':approved?'两院均达到 2/3，法案通过':'至少一院未过线，不能推翻否决',approved?jade:wine);
      return [fig,!v?'本例签署生效，无须重议。':h<8?'众议院还差 '+(8-h)+' 票。流程止于提出法案的一院。':s<6?'众议院已达标，参议院还差 '+(6-s)+' 票。':'两院分别达到三分之二，可以推翻否决。',
        '按美国宪法第一条第七款，这里设众议院为提出法案的一院，两院均满足法定人数且全员投票。不能把两院的票数相加判断。图只演示立法与行政之间的一种制约。'];
    });
  const names=['受教育','纳税','批评建议','劳动'],types=[1,2,0,1],articles=['第四十六条','第五十六条','第四十一条','第四十二条'];
  add('civics.rights-duties-map','overlap','把同一件事放进两圈',
    '点一个事项，再把标记从左向右拖过两圈。读页面下方的判断依据，换一件事情再试。',
    [C('事项',names),R('圆心之间的位置',0,100,50,'%')],([k,q])=>{
      const x=120+q*1.2,a=q<=55,z=q>=45;
      const position=a&&z?1:a?0:2,regions=['权利一侧','两圈交集','义务一侧'];
      const text=names[k],actual=types[k];
      return [field()+r(4,i=>tap(0,i,chip(45+i*90,20,83,names[i],i===k)))+
        d(120,109,66,'#b2decddb',jade,2)+d(240,109,66,'#bbd7efb8',blue,2)+
        t(108,76,'权利',jade,15)+t(252,76,'义务',blue,15)+
        l(120,109,240,109,ink,1,'3 5')+d(x,109,5,coral,paper,1.5)+l(x,115,x,162,ink,1)+
        slide(1,q,100,120,240,179)+t(45,185,'宪法',ink,13)+t(303,185,articles[k],ink,13),
        '按红点中心判断。你把“'+text+'”放在'+regions[position]+'。'+(position===actual?'所在区域与条文相符。':'再核对条文怎样表述。'),
        articles[k]+'规定'+['受教育既是公民的权利，也是义务。','公民有依照法律纳税的义务。','公民有权对国家机关和国家工作人员提出批评和建议。','公民有劳动的权利和义务。'][k]+'这里按具体条文分类，圆的大小没有数量含义。'];
    });
  const levels=['国家','社会','个人'];
  const phrases=['富强 民主 文明 和谐','自由 平等 公正 法治','爱国 敬业 诚信 友善'].map(s=>s.split(' '));
  const prompts=['怎样建设国家','怎样建设社会','怎样做公民'];
  add('civics.r844.001','levels','把十二个词放回三层图',
    '先选择一个词，尝试把它送到回答相应问题的一层，再点亮各层的词语作核对。',
    [R('查看第几个词',1,12,5),C('放到哪层',levels,2),C('对照表',['遮住','打开'])],([k,j,on])=>{
      const i=[3,7,8,0,11,6,4,1,9,2,5,10][k-1],group=Math.floor(i/4),word=phrases[group][i%4];
      const fig=field(sky)+r(3,row=>{
        const y=12+row*49;
        return tap(1,row,b(12,y,336,43,row===j?ivory:paper,8,row===j?ochre:'#96b7ca',1.6)+
          b(19,y+5,58,33,[ocean,blue,jade][row],6)+t(48,y+27,levels[row],paper)+
          (on?r(4,col=>label(112+col*65,y+21,59,phrases[row][col],i===row*4+col?gold:foam,ink)):
            t(152,y+27,prompts[row],ink,14)+(row===j?label(286,y+21,83,word,gold,ink):'')));
      })+label(52,178,79,word,ink)+slide(0,k-1,11,117,332,178);
      return [fig,'第 '+k+' 张是“'+word+'”。你选了'+levels[j]+'层面，回答“'+prompts[j]+'”的问题。',
        (group===j?'选对了。':'试着改放到'+levels[group]+'层。')+word+'和'+phrases[group].filter(x=>x!==word).join('、')+'同属'+levels[group]+'层面。这里按社会主义核心价值观的三个层面归类。'];
    });
  const fields=['家庭','学校','社会','网络','政府','司法'];
  const people=['监护人','学校','图书馆','平台','县级政府','法院'];
  const tasks=['安排家庭照护','建立防欺凌制度','提供儿童阅读区','设置未成年人模式','建立协调机制','保护涉案儿童隐私'];
  add('civics.five-four-six-lower-six-fields','circle','给未成年人保护情境连线',
    '点选一项行动，找出直接承担职责的主体。再点图中的保护类别。试试同样与上网有关、主体不同的两张卡。',
    [C('行动',['照护','防欺凌','阅读区','上网模式','协调机制','隐私保护','家庭上网约定'],3),C('保护类别',fields,2)],
    ([k,j])=>{
      const n=k===6?0:k,subject=people[n],job=k===6?'商定家庭上网时间':tasks[n];
      const fig=field()+r(6,i=>{
        const a=i*Math.PI/3,dx=Math.cos(a),dy=Math.sin(a);
        return l(180+56*dx,98+26*dy,180+132*dx,98+82*dy,i===j?clay:'#aac9c5',i===j?5:2);
      })+r(6,i=>{
        const a=i*Math.PI/3;
        return tap(1,i,chip(180+139*Math.cos(a),98+82*Math.sin(a),70,fields[i],i===j));
      })+b(107,61,146,74,paper,13,teal,2)+person(130,97,jade,.66)+
        t(187,91,subject,blue,15)+t(180,119,job,ink,14)+t(180,184,'保护圈',jade,13);
      return [fig,subject+'负责“'+job+'”。你将它连接到'+fields[j]+'保护。',
        (j===n?'连线相符。':'先找直接责任主体。')+'这项行动主要体现'+fields[n]+'保护。'+(k===6||k===3?'家庭协商上网约定与平台设置保护模式都涉及网络，承担行动的主体有别。':'其他主体也可以配合，具体情境可能涉及多种保护。')];
    });
  add('civics.r848.011','message','两条消息来自同一个地方吗',
    '收到模拟的领奖邀请。沿着线查看“核实消息”实际来自哪里。图中所有入口均为图标，无须输入信息。',
    [C('核实渠道',['消息内的按钮','自己打开官方应用','和家长一起核对']),C('对方又发来',['催促消息','一张截图','又一个按钮']),C('我的选择',['暂缓','向可信成人求助'])],([way,extra,ask])=>{
      const second=['请立即领取','对方发来的截图','消息里的新按钮'][extra];
      const platforms=['原发送方','独立入口','共同核对'];
      const fig=field('#edf1f9')+b(14,9,129,182,ocean,17)+b(20,18,117,163,paper,12)+
        b(51,22,52,5,ocean,3)+label(78,49,108,'领奖邀请',blue)+
        t(78,79,'索要账号密码',wine,14)+t(78,105,second,ink,12)+
        tap(0,0,chip(78,141,108,'这里核实',!way))+d(78,170,4,dusk)+
        r(3,i=>{
          const y=31+i*54;
          return (i===way?arrow(147,139,217,y,i?jade:clay):l(147,139,217,y,'#b6c1d2',1,'4 6'))+
            tap(0,i,chip(284,y,117,platforms[i],i===way));
        })+label(254,181,183,ask?'已选择求助':'暂缓操作',ask?jade:dusk);
      return [fig,way?'已离开对方提供的消息路径。核对活动前先停下，不提供密码。':'仍在同一条消息路径。'+second+'不能独立证实邀请。',
        '不要向对方提供密码或验证码。可请可信成人陪同，从自己熟悉的官方入口核实。截图、催促和新按钮都可能由原发送方提供。'];
    });
  add('civics.r848.012','team','让展览小组的每个人都有发言权',
    '三人准备一次班级展览。先问新同学的意愿，再调节他的讲解时间和准备方式。能否让每个人都有机会？',
    [C('新同学的想法',['还没询问','愿意讲解','更想演示']),R('给新同学的讲解时间',0,6,2,' 分钟'),C('安排',['只排讲解','先结对试讲','安排演示'])],
    ([wish,n,role])=>{
      const colors=[blue,clay,jade],share=[(6-n)/2,(6-n)/2,n],match=wish===1?n>0&&role!==2:wish===2&&role===2;
      const fig=field()+r(3,i=>{
        const x=62+i*118;
        return b(x-51,8,102,122,paper,10)+label(x,26,90,['甲','乙','新同学'][i],colors[i])+
          person(x-23,115,colors[i],1.25)+b(x+4,112-share[i]*9,21,share[i]*9,colors[i],3)+
          t(x+14,106-share[i]*9,share[i]+'分',ink,13);
      })+t(180,151,(role===2?'另有演示机会':role===1?'另有结对准备时间':'只有讲解环节')+' · 讲解共六分钟',ink)+slide(1,n,6);
      return [fig,'甲、乙各讲 '+share[0]+' 分钟，新同学讲 '+n+' 分钟。'+(!wish?'还未了解他的想法。':match?'安排中包含他希望尝试的角色。':'还可以再调整分工。'),
        (!wish?'先询问本人。':!match?'可以把新同学的意愿带回讨论。':n===6?'也要给其余成员留下参与机会。':'还可以商量需要哪些准备与帮助。')+'平等参与要看意见有没有被听到、能否承担合适的任务。分配的时间只是一个观察角度。'];
    });
  return labs;
})();
