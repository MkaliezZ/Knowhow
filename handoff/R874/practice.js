// Additional practice. Each activity is mounted under one exact question-set id.
// All transitions are recomputed from local inputs so the run can be rewound.
const practice874Labs=(()=>{
  const {labs,lab,range:R,choose:C,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,ivory,paper,
    rect:b,dot:d,line:l,path:p,txt:t,place:at,repeat:r,tap,drag,grip,tree,person,card}=projectLabKit('practice874');
  const navy='#274d68',red='#ae3f39',violet='#78599a',pale='#ecf4f2',rose='#ffe6db',milk='#fff5d8';
  const bg=(c=pale)=>b(0,0,360,200,c,0);
  const safe=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  const tag=(x,y,s,w=90,c=ink,n=14)=>t(x,y,safe(s),c,Math.min(n,w/Math.max(1,Array.from(String(s)).reduce((z,h)=>z+(/[^\x00-\x7f]/.test(h)?1:/[Wm@]/.test(h)?.94:.64),0))));
  const pill=(x,y,s,w=76,c=navy,z=paper)=>b(x-w/2,y-14,w,28,c,7)+tag(x,y+5,s,w-7,z,15);
  const tab=(i,a,x,y,k,option,w=79)=>tap(i,k,pill(x,y,option,w,k===a?navy:paper,k===a?paper:ink));
  const tabs=(i,a,options,y=21)=>{const w=350/options.length;return r(options.length,k=>tab(i,a,5+w*(k+.5),y,k,options[k],w-5))};
  const bar=(i,k,min,max,y=174,x=29,w=302)=>{
    const dx=w/(max-min);
    return l(x,y,x+w,y,'#bdd0d4',5)+l(x,y,x+dx*(k-min),y,teal,5)+grip(x+dx*(k-min),y,i,dx);
  };
  const total=a=>a.reduce((x,y)=>x+y,0),rnd=(n,k=2)=>Number(n.toFixed(k));
  const letter=i=>'甲乙丙丁戊己庚辛壬癸'[i]||String(i+1);
  const led=(x,y,on,size=16)=>at(x,y,d(0,0,17,on?gold:'#9caeb5',ink,2)+r(8,i=>on?at(0,0,l(0,22,0,28,ochre,2.4),1,i*45):'')+
    l(-8,19,8,19,navy,4)+l(-6,24,6,24,navy,3)+d(-6,-6,4,paper),size/16);
  const sw=(i,q,x,y,name,w=83)=>tap(i,1-q,b(x-w/2,y-19,w,38,q?jade:paper,9,q?jade:'#8bafac',1.6)+
    d(x-w/2+14,y,7,q?gold:sky,q?ochre:teal)+tag(x+9,y+5,name,w-30,q?paper:ink,14));
  const band=(x,y,z,w,name,c=jade)=>b(x,y,w,20,sky,4)+b(x,y,z*w,20,c,4)+tag(x+w/2,y+15,name,w-5,z>.68?paper:ink,13);
  const wire=(x,y,a,h,on)=>p('M'+x+' '+y+'H'+((x+a)/2)+'V'+h+'H'+a,'none',on?jade:'#9eb2b1',on?4:2);
  const arrow=(x,y,a,j=0,c=navy)=>at(x,y,l(0,0,a-5,0,c,2.7)+p('M'+a+' 0l-10-6v12Z',c),1,j);
  const names=(s)=>s.split('/');
  const ids=[
    "it.count-code-capacity-with-a-fixed-symbol-set@it.count-code-capacity-with-a-fixed-symbol-set.q1",
    "it.count-work-as-collection-grows@it.count-work-as-collection-grows.q1",
    "it.identify-signal-in-rule-action-out@it.identify-signal-in-rule-action-out.q1",
    "it.identify-signal-in-rule-action-out@it.identify-signal-in-rule-action-out.anhui6-upper-p016-basic",
    "it.turn-measurement-into-switch-by-threshold@it.turn-measurement-into-switch-by-threshold.anhui6-upper-p026-basic",
    "it.combine-switch-conditions-and-or-not@it.combine-switch-conditions-and-or-not.it6-guide-l07-basic",
    "it.combine-switch-conditions-and-or-not@it.combine-switch-conditions-and-or-not.q1",
    "it.combine-switch-conditions-and-or-not@it.combine-switch-conditions-and-or-not.it6-guide-l25-basic",
    "it.combine-switch-conditions-and-or-not@it.combine-switch-conditions-and-or-not.anhui6-lower-p048-basic",
    "it.combine-switch-conditions-and-or-not@it.combine-switch-conditions-and-or-not.q2",
    "it.test-controller-with-recorded-input-sequence@it.test-controller-with-recorded-input-sequence.anhui6-upper-p033-basic",
    "it.test-controller-with-recorded-input-sequence@it.test-controller-with-recorded-input-sequence.anhui6-lower-p054-basic",
    "it.protocol-encode-order-reassemble@it.protocol-encode-order-reassemble.r71-missing-packet-transfer",
    "it.encode-color-pixels-with-a-palette@it.encode-color-pixels-with-a-palette.q2",
    "it.filter-records-by-field-conditions@it.filter-records-by-field-conditions.q2",
    "it.sort-whole-records-and-average-a-range@it.sort-whole-records-and-average-a-range.q1",
    "it.read-trend-on-a-time-axis@it.read-trend-on-a-time-axis.it8-l19-p090-basic",
    "it.trace-a-neighbor-swap-pass-in-bubble-sort@it.trace-a-neighbor-swap-pass-in-bubble-sort.it5-guide-l19-basic",
    "it.advance-a-two-term-recurrence-without-losing-the-old-pair@it.advance-a-two-term-recurrence-without-losing-the-old-pair.q2",
    "it.compute-grid-updates-from-one-saved-generation@it.compute-grid-updates-from-one-saved-generation.q1",
    "it.map-a-measured-range-to-output-levels@it.map-a-measured-range-to-output-levels.q1",
    "it.map-a-measured-range-to-output-levels@it.map-a-measured-range-to-output-levels.anhui6-upper-p028-basic",
    "it.count-an-arrival-on-a-state-change@it.count-an-arrival-on-a-state-change.anhui6-upper-p031-basic",
    "it.apply-a-transition-rule-to-the-current-state@it.apply-a-transition-rule-to-the-current-state.it6-guide-l21-basic",
    "it.apply-a-transition-rule-to-the-current-state@it.apply-a-transition-rule-to-the-current-state.it6-guide-l22-basic",
    "it.apply-a-transition-rule-to-the-current-state@it.apply-a-transition-rule-to-the-current-state.it6-guide-l24-basic",
    "it.apply-a-transition-rule-to-the-current-state@it.apply-a-transition-rule-to-the-current-state.q2",
    "it.prioritize-a-stop-condition-in-a-simulation@it.prioritize-a-stop-condition-in-a-simulation.q1",
    "it.prioritize-a-stop-condition-in-a-simulation@it.prioritize-a-stop-condition-in-a-simulation.q2",
    "it.adjust-a-model-parameter-using-labeled-training-errors@it.adjust-a-model-parameter-using-labeled-training-errors.q2",
    "it.predict-a-next-token-from-context-specific-counts@it.predict-a-next-token-from-context-specific-counts.glossary-language-context-basic",
    "it.predict-a-next-token-from-context-specific-counts@it.predict-a-next-token-from-context-specific-counts.q1",
    "it.combine-context-using-position-specific-attention-weights@it.combine-context-using-position-specific-attention-weights.q1",
    "it.isolate-decoding-temperature-from-training-data-and-prompt@it.isolate-decoding-temperature-from-training-data-and-prompt.q1",
    "it.trace-a-sliding-filter-to-extract-local-image-features@it.trace-a-sliding-filter-to-extract-local-image-features.q1",
    "it.propagate-features-through-a-small-network@it.propagate-features-through-a-small-network.glossary-network-basic",
    "it.propagate-features-through-a-small-network@it.propagate-features-through-a-small-network.q1",
    "it.build-labeled-class-references-and-check-ambiguous-assignments@it.build-labeled-class-references-and-check-ambiguous-assignments.glossary-classification-basic",
    "it.validate-a-linear-regression-on-new-numeric-records@it.validate-a-linear-regression-on-new-numeric-records.q1",
    "it.retain-the-largest-value-seen-in-a-single-pass@it.retain-the-largest-value-seen-in-a-single-pass.it5-guide-l17-basic",
    "pe.pause-name-a-feeling-and-reset-a-team-task@pe.pause-name-a-feeling-and-reset-a-team-task.sj3-8-transfer",
    "labor.read-a-craft-diagram-before-choosing-a-process@labor.read-a-craft-diagram-before-choosing-a-process.q1",
    "labor.run-a-community-service-task-from-checklist-to-feedback@labor.run-a-community-service-task-from-checklist-to-feedback.q1",
    "practice.primary-values@practice.primary-values.guide-2017-s36-basic",
    "practice.primary-responsibility@practice.primary-responsibility.guide-2017-s36-basic",
    "practice.primary-creation@practice.primary-creation.guide-2017-s36-basic",
    "practice.design-make@practice.design-make.guide-2017-s36-basic",
    "practice.design-review@practice.design-review.guidance-p9-transfer",
    "practice.career-context@practice.career-context.guide-2017-s36-basic"
  ];
  const make=(n,key,title,guide,controls,view,verify='核对记录')=>{
    const id=ids[n];
    if(!id||labs[id])throw Error('Invalid practice assignment '+n);
    lab(id,title,'extension874-'+key+'-'+n,guide,controls,verify,view);
  };
  make(0,'codebook','多一格能编多少个号码','点亮或熄灭各盏灯来选编号，再增减灯数。向右拖动需要编号的物品数，找出从够用到不够用的分界。允许重复且全灭也算一个号。',[
    R('灯数',1,4,3,'盏'),R('需要编号',1,18,7,'件'),R('信号值',0,15,5,''),C('读法',['按亮灭','读作数字'])
  ],([count,want,code,h],show)=>{
    const max=2**count,read=code%max,s=2**Math.min(count,3),fmt=v=>v.toString(2).padStart(count,'0');
    return [bg()+r(count,j=>{
      const i=count-1-j,x=111+(j-(count-1)/2)*47,on=(read>>i)&1;
      return tap(2,read^(1<<i),led(x,33,on,12)+tag(x,73,h?String(on):on?'亮':'灭',38,navy,15));
    })+tap(3,1-h,pill(283,38,h?'值 '+read:'灯态 '+fmt(read),127))+
      r(max,j=>{
        const w=Math.min(79,340/s),x=180+w*((j%s)-(s-1)/2),y=103+Math.floor(j/s)*32;
        return tap(2,j,b(x-w*.46,y-14,w*.92,28,j===read?gold:j<want?navy:paper,5)+tag(x,y+5,fmt(j),w-5,j<want&&j!==read?paper:ink,14));
      })+bar(1,want,1,18,169)+tag(180,195,'需求 '+want+' 件 · '+(show?max+' 种状态':'深色为占用，黄色为所选'),321),
      '保留最低 '+count+' 位。当前 '+fmt(read)+'，编号从全灭开始。',count+' 盏灯有 '+max+' 种状态。'+(want>max?'还差 '+(want-max)+' 个号。':'还余 '+(max-want)+' 个号。')+' 每加一盏，每个原状态都分成两种。'];
  },'检查够不够');
  make(1,'scan','一张一张核查','把目标单放在队列的不同位置。切换两种任务，用进度钮推进检查，再只增加资料总量，看看实际检查次数会不会跟着变。',[
    R('资料总量',4,24,12,'份'),R('目标所在',1,24,6,'号'),C('任务',['找到就停','逐一核对']),R('最多检查',0,24,7,'次')
  ],([count,aim,k,h],show)=>{
    const end=k?count:Math.min(count,aim),used=Math.min(h,end),found=aim<=used,w=41;
    return [bg()+r(24,i=>{
      const x=36+w*(i%8),y=26+39*Math.floor(i/8);
      return i>=count?b(x-17,y-16,33,31,'#d9e3e2',4):tap(1,i+1,at(x,y,b(-17,-16,34,32,i<used?jade:paper,4,i+1===aim?ochre:teal,i+1===aim?3:1)+
        tag(0,5,i+1,28,i<used?paper:ink,15)+(aim===i+1?d(12,-12,4,gold):'')));
    })+bar(3,h,0,24,144)+pill(180,181,'已查 '+used+' 次 · '+(used<end?'继续':found?'目标在列':'目标缺席'),292),
      '以核一份为一次。目标在第 '+aim+' 号'+(aim>count?'，不在目前的队列中。':'。'),
      '直到结束共需 '+end+' 次。'+(k?'逐张检查必须查完全部资料。':aim<=count?'找到即可结束。目标位置不变，增加尾部资料不会再多查。':'没有这张单，只能查到最后一份。')];
  });
  make(12,'message','拼回一条分段消息','点每张卡片模拟送达或缺失。试着按到达次序拼句，再看编号槽。只收到一部分时，找出还需要补哪张。',[
    ...[1,2,3,4].map((n,i)=>C('第 '+n+' 段',['缺失','收到'],i===1?0:1)),C('拼接顺序',['先到先放','按编号'])
  ],(v,show)=>{
    const parts=['明天','上午','图书馆','见'],arrival=[2,0,3,1],lost=[0,1,2,3].filter(i=>!v[i]),got=arrival.filter(i=>v[i]),order=v[4]?[0,1,2,3]:got;
    const card=(i,x,y,ok)=>tap(i,1-v[i],b(x-39,y-21,78,42,ok?paper:rose,6,ok?teal:coral,1.5)+tag(x,y-4,i+1,59,navy,13)+tag(x,y+15,ok?parts[i]:'？',73,ink,15));
    return [bg()+r(4,j=>card(arrival[j],51+86*j,32,!!v[arrival[j]]))+arrow(182,58,25,90)+tag(83,75,'到达顺序',122)+
      r(4,j=>order[j]===undefined?b(12+j*86,88,78,42,mint,7):card(order[j],51+86*j,109,!!v[order[j]]))+
      tag(180,151,'已收 '+got.length+' 段 · '+(lost.length?'尚不完整':'段数齐全'),282)+tabs(4,v[4],['先到先放','按编号'],180),
      '到达槽固定为 3、1、4、2。点卡片模拟重新发送对应一段。',lost.length?'还缺第 '+lost.map(i=>i+1).join('、')+' 段。应先补收，再按编号复原，不能猜词补上。':
      (v[4]?'编号顺序正确。':'到达先后不是原文顺序。')+'原消息是“'+parts.join('')+'”。'];
  });
  make(13,'pixel','给方格旗添颜色','保持格数不变，只扩充调色板。再只放大方格旗，比较像素数量与表示一种颜色需要的位数。这里使用等长色码，不计算文件头和压缩。',[
    R('每边像素',3,10,7,'格'),R('色码长度',1,3,2,'位'),C('图样',['斜纹','边框','格纹']),R('选色',0,7,2,'号')
  ],([n,bits,k,q],show)=>{
    const palette=[navy,gold,red,jade,'#de7660',violet,'#49aabe','#f1eee1'],size=144/n,colors=2**bits,color=q%colors;
    const index=(i,j)=>((k===0?i+j:k===1?Math.min(i,j,n-i-1,n-j-1):i*j%5)+color)%colors;
    return [bg()+b(6,6,156,156,paper,6)+r(n,i=>r(n,j=>{
      const u=index(i,j);return tap(3,(u+1)%colors,b(12+j*size,12+i*size,size-.75,size-.75,palette[u],1));
    }))+tag(262,23,n+' × '+n+' = '+n*n+' 像素',168,navy,16)+
      r(8,i=>{const x=194+i%4*43,y=51+55*Math.floor(i/4);
        return tap(3,i%colors,b(x-17,y-16,34,29,i<colors?palette[i]:'#d6dfdd',5,i===color?ink:paper,i===color?3:1)+
          tag(x,y+29,i<colors?i.toString(2).padStart(bits,'0'):'—',40,ink,13))})+
      tag(261,161,'可用 '+colors+' 色',132)+bar(0,n,3,10,181),
      '使用编号 '+color+' 作为起色，超出时只读低 '+bits+' 位。',n*n+' × '+bits+' = '+(n*n*bits)+' 位。'+(bits<3?'色码再加一位会另需 '+n*n+' 位，格子数不变。':'三位可区分八种颜色，图样不必用完所有颜色。')];
  },'计算色码总长');
  const binary=v=>Number(Boolean(v));
  function circuit(n,name,guide,a,b0,gate,meaning,where){
    const options=['与','或','只看乙','甲且非乙'],idx=options.indexOf(gate);
    const lamp=(x,y,z)=>binary([x&&y,x||y,y,x&&!y][z]);
    make(n,'panel',name,guide+' 点两个输入开关，沿绿色连线看到达输出的值。把中间的门换掉，再用四组输入检查新规则有没有改变结果。',[
      C('甲 · '+a,['0','1'],1),C('乙 · '+b0,['0','1'],idx===3?1:0),C('规则',options,idx),C('对照',['只看本次','标出差异'])
    ],([x,y,z,m],show)=>{
      const on=lamp(x,y,z),diff=r=>lamp(r>>1,r&1,z)!==lamp(r>>1,r&1,idx);
      const misses=[0,1,2,3].filter(diff),lit=lamp(x,y,idx),label=options[z];
      const body=where==='door'?b(259,17,62,87,navy,2)+b(266,24,48,80,mint,0)+b(266,24,on?9:48,80,ochre,1)+
          d(289,30,8,on?jade:red,paper,1.6)+l(252,106,329,106,navy,4):
        where==='stage'?b(246,20,98,86,ink,6)+p('M250 23H270L260 62L251 103ZM340 23H320L330 62L340 103Z',red)+
          (on?p('M290 23L262 96H328L299 23Z',milk):'')+person(294,96,on?jade:blue,.93):
        where==='shelf'?b(249,48,95,57,paper,2,teal)+r(5,i=>b(258+15*i,59,13,37,[blue,ochre,navy,coral,teal][i],2))+
          led(296,28,on,12):led(289,59,on,23);
      return [bg()+wire(103,34,149,50,x)+wire(103,94,149,80,y)+wire(224,64,264,64,on)+
        sw(0,x,57,34,a,100)+sw(1,y,57,94,b0,100)+
        tap(2,(z+1)%4,b(141,37,83,56,navy,10)+tag(182,61,label,76,paper,16)+tag(182,84,x+' · '+y+' → '+on,79,mint,13))+
        body+tag(180,128,'输入 00 至 11 · 题设为“'+gate+'”',332,navy,14)+
        r(4,i=>{
          const q=lamp(i>>1,i&1,z),error=(m||show)&&diff(i);
          return tap((i>>1)===x?1:0,(i>>1)===x?i&1:i>>1,b(7+i*87,142,83,49,error?rose:paper,6,
              i===2*x+y?ochre:error?red:teal,i===2*x+y?3:1)+tag(48+i*87,162,(i>>1)+''+(i&1)+' → '+q,71,ink,16)+
            tag(48+i*87,183,error?'应为 '+(1-q):i===2*x+y?'当前':'试一试',68,error?red:navy,12));
        }),meaning+' '+(on?'输出 1。':'输出 0。')+' 对照区每次先换甲，再点同组的乙。',
        '题设本次应为 '+lit+'。'+(!misses.length?'四组都相符。':misses.length+' 组不同。可用 '+misses.map(i=>i.toString(2).padStart(2,'0')).join('、')+' 区分这两种规则。')];
    },'对照真值表');
  }
  circuit(5,'阅览角的感应灯','甲有人、乙光线暗时灯才需要亮。','有人','光线暗','与','看书架上方的灯。','shelf');
  circuit(6,'两只按键一束光','按左键或右键都能打开舞台灯。试试同时按下。','左键','右键','或','舞台被照亮代表输出 1。','stage');
  circuit(8,'归还桌上的提醒','物品在桌上且卡片未盖章时显示提醒。先把第二项改成“已盖章”的信号。','桌有物','已盖章','甲且非乙','亮灯表示尚待核对。','desk');
  circuit(9,'通行卡和锁标记','模型门要查两件事，有卡且没有锁标记才亮绿灯。','有卡','锁标记','甲且非乙','绿灯表示两项条件满足。','door');
  make(7,'negation','把一盏指示灯变成反向提醒','点扣带的两边，让动画在扣上与松开之间切换，再试着加入一道和两道反相门。比较输入和提醒是否相反。',[
    C('扣带',['未扣','已扣']),R('反相门',0,2,1,'个'),C('输入端',['看当前','换一种状态也看'])
  ],([a,v,h],show)=>{
    const value=(x,i)=>i%2?1-x:x;
    const trace=(x,y)=>r(4,j=>{const enabled=j===0||j===3||j<=v,q=value(x,Math.min(v,j)),z=43+j*88;
      return (j===3?'':l(z+17,y,z+71,y,q?jade:'#92a3ac',4))+(enabled?d(z,y,16,q?jade:navy)+tag(z,y+5,q,32,paper,15):l(z-16,y,z+16,y,teal,2,'5 3'));
    });
    return [bg()+tap(0,1-a,b(15,9,203,67,paper,7)+l(21,43,72,43,navy,15)+l(a?100:158,43,211,43,navy,15)+b(61,24,51,38,ink,5)+b(66,29,41,15,red,3)+b(a?99:140,35,33,16,'#b6c7ce',3,ink)+b(a?115:161,28,15,30,navy,4))+
      led(286,39,value(a,v),19)+trace(a,103)+(h||show?trace(1-a,141):tag(177,144,'输入 → 反相 → 提醒',270))+bar(1,v,0,2,177),
      '输入 '+a+'，经过 '+v+' 个反相门后输出 '+value(a,v)+'。',v===1?'一道门交换 0 和 1。未扣对应提醒 1，已扣对应提醒 0。':v?'两次反相抵消，和原信号一样。':'没有反相，照原样输出。'];
  });
  make(11,'missingCase','四张测试卡漏了哪张','给纸面演示区送入一组测试卡。题设要求两个条件同时满足才画点。试着漏查甲，再补测缺少的一组输入，看前面看似正确的运行还能否通过。',[
    R('回放到',1,4,3,'号'),C('算法',['甲与乙','漏掉甲'],1),C('卡序',['最后补测','最先补测'])
  ],([v,k,seq],show)=>{
    const cards=seq?[1,0,2,3]:[0,2,3,1],test=c=>binary(k?c&1:c===3),fail=c=>test(c)!==binary(c===3);
    const q=cards[v-1],first=cards.findIndex((c,i)=>i<v&&fail(c));
    return [bg()+b(8,5,210,92,paper,7)+b(97,12,112,78,mint,5)+tag(153,29,'演示区',87)+
      b(q&1?163:44,39,24,41,ochre)+person(q>>1?124:71,84,blue,1.1)+
      tag(284,29,'画提示点',118)+d(284,65,20,test(q)?red:paper,navy,2)+
      r(4,i=>tap(0,i+1,b(9+i*86,104,82,53,i===v-1?gold:paper,6,(i<v||show)&&fail(cards[i])?red:teal,2)+
      tag(50+i*86,124,cards[i].toString(2).padStart(2,'0'),67,ink,16)+tag(50+i*86,146,i<v?'输出 '+test(cards[i]):'待测',70)))+bar(0,v,1,4,180),
      '甲为人物在区内，乙为障碍在区内。已测 '+v+' 组。',(first===-1?'目前还没有差异。':'首个偏差在第 '+(first+1)+' 张。')+' 01 表示人物在外且有障碍。漏查甲会误画点。'];
  });
  const frame=(x,y,w,h,art)=>at(x,y,b(0,0,w,h,paper,9,'#b8d7cf',1.4)+art);
  const numBox=(x,y,w,h,n,unit='',c=navy)=>b(x,y,w,h,c,8)+tag(x+w/2,y+h*.67,n+unit,w-9,gold,25);
  const segment=(x,y,w,top,val,c=navy)=>frame(x,y,w,111,tag(w/2,25,top,w-10)+numBox(5,35,w-10,50,val,'',c));
  make(2,'clicker','按键背后的三步','点左边的按钮向计数器发一次脉冲，拖动处理进度，看新数值分别何时出现在内存和显示牌上。换成断开的显示牌，哪些数字仍会变？',[
    R('初值',0,9,4,'个'),R('信号累计',0,6,2,'次'),R('本次进度',0,3,2,'步'),C('显示牌',['接通','冻结在初值'])
  ],([a,k,v,h],show)=>{
    const prev=a+Math.max(0,k-1),next=prev+binary(k&&v>=2),out=h?a:v===3?next:prev;
    return [bg()+r(3,i=>b(6+116*i,8,111,122,i<v?milk:paper,8,i<v?ochre:'#a7cabc',1.4)+tag(61+116*i,32,['输入','处理','输出'][i],99))+
      tap(1,(k+1)%7,d(61,80,32,ochre)+d(61,v===1?78:73,29,orange,red,2)+tag(61,v===1?83:78,k===6?'清零':'+1',52,paper,18))+
      arrow(106,77,32)+numBox(135,50,82,49,next)+arrow(219,77,32)+numBox(251,50,85,49,out,'',h?red:jade)+
      tag(61,121,'第 '+k+' 次',90)+tag(177,121,v>=2&&k?prev+' + 1':'旧值 '+prev,90)+tag(293,121,out===next?'同步':'保留旧值',89)+
      bar(2,v,0,3,154)+tag(180,189,['等待脉冲','收到按钮输入','完成加法','发送结果'][v],220,navy,16),
      '已安排 '+k+' 次按键，当前查看最后一次。'+(k?'此前按键均已处理。':'尚无信号。'),
      '采集按键是输入，加 1 是处理，显示数字是输出。'+(h&&k?'显示牌停留在初值，不代表没有完成计算。':v===2&&k?'显示牌下一步才更新。':'处理值为 '+next+'，显示 '+out+'。')];
  });
  make(3,'timer','倒计时停在哪一步','用下方的时间卡设定分钟数。让时间前进，找出日志和显示第一次不一致的时刻。再冻结另一环节，观察差异从哪里开始。',[
    R('时间卡',2,6,4,'分'),R('经过',0,6,4,'分'),C('故障模拟',['正常','漏算最后一步','漏显示零'])
  ],([a,v,k],show)=>{
    const now=Math.min(a,v),target=a-now,actual=target||binary(k===1),display=actual||binary(k===2);
    const angle=360*target/a,pointer=angle=>at(84,77,l(0,0,0,-40,red,4)+d(0,0,5,navy),1,-angle);
    return [bg()+d(84,77,62,paper,navy,2)+r(a,i=>at(84,77,l(0,-58,0,-49,teal,3),1,360*i/a))+
      pointer(angle)+tag(84,112,'还剩 '+target+' 分',101,ink,14)+
      tag(210,31,'计算日志',88)+tag(305,31,'显示牌',89)+numBox(169,45,83,63,actual)+numBox(263,45,83,63,display,'',display!==actual?red:jade)+
      r(a+1,i=>tap(1,i,pill(178+165*i/a,132,a-i+'',23,i===now?ochre:i<now?jade:navy)))+
      bar(1,v,0,6,164)+tag(180,194,'每分钟减一 · 到零即结束',288,ink,13),
      '按时间卡推算 '+target+'，日志是 '+actual+'，显示 '+display+'。',(now<a?'还没到最后一步。':actual!==target?'先查处理。日志已经偏离目标。':display!==actual?'处理正确，先查最后一次显示。':'日志和显示都已归零。')+'超出设定时间的部分保持停止。'];
  });
  const thresholdBands=(n,title,ask,cut,units,start)=>{
    const compare=n===4,invert=n===20,top=compare?75:80,min=compare?42:0;
    const options=compare?['达到','超过']:invert?['亮度随读数','间距越近越快']:['按设计','接反顺序'];
    make(n,'band',title,ask+' 拖过一条分界线，再在恰好等于它时停住。点分界上的数值可以直接跳到临界点。',[
      R('读数',min,top,start,units),C('规则',options),R('第一条界线',compare?50:invert?15:10,compare?63:invert?40:30,cut,'',1)
    ],([v,h,base],show)=>{
      const levels=compare?[base]:invert&&h?[base]:invert?[base,60]:[base,40,60],max=levels.length;
      const index=levels.filter(z=>compare&&h?v>z:v>=z).length,count=compare?index:invert?(h?2-index:1+index):h?3-index:index;
      const x=z=>25+(z-min)*310/(top-min);
      const label=compare?count?'亮':'灭':invert&&h?count===2?'快':'慢':count+' 格';
      return [bg()+b(5,6,350,97,paper,7)+tag(75,34,'输入',110)+numBox(17,42,115,44,v,units)+arrow(149,64,50)+
        (compare?led(281,54,count,22):r(invert&&h?2:3,i=>b(226+i*37,71-i*21,31,20+i*21,i<count?jade:'#cddedf',3)))+
        tag(compare?213:277,25,label,compare?50:125,ink,15)+
        r(max+1,i=>{const start=x(i?levels[i-1]:min),end=x(i===max?top:levels[i]);return b(start,117,end-start,21,[sky,mint,gold,orange][i],2)})+
        r(max,i=>tap(0,levels[i],l(x(levels[i]),112,x(levels[i]),143,ink,2)+tag(x(levels[i]),159,levels[i],36)))+
        l(x(v),111,x(v),144,red,4)+bar(0,v,min,top,180,25,310),
        '界线在 '+levels.join('、')+'，当前输出 '+label+'。'+(invert&&h?'这里是间距读数。':''),
        compare?'达到包括 '+base+' 本身，超过从 '+(base+1)+' 开始。两种规则只在界线上不同。':
          invert&&h?'低于 '+base+' 属于较快档。读数增大，提示放慢。':(h?'接反后，读数增大时亮格反而减少。':'等于界线时归到较高档。')+'从 '+levels.join('、')+' 前后各取一个数，检查输出方向。'];
    },'核对临界点');
  };
  thresholdBands(4,'同一读数，两种开灯规则','改变题设读数，比较“达到”和“超过”。',55,'',55);
  thresholdBands(20,'亮度和提示节奏','先按三档亮度读表，再切到间距提示。两张模拟表只共享读数，输出的含义随任务改变。',35,'',36);
  thresholdBands(21,'重放一只四档表','把信号分成四档，再将输出顺序倒过来测试。',20,'',40);
  make(10,'gate','从重放记录找出最早的偏差','让模型车按顺序经过三个位置。上面按约定升降横杆，下面用试验记录重放。把进度拨回发现首个分歧之前，试着指出上一状态。',[
    R('进度',0,3,1,'步'),C('记录',['全程符合','通过时放下','离开后仍升起'],1),C('提示',['只看车','对照记录'])
  ],([v,k,h],show)=>{
    const expected=[0,1,1,0],taken=[expected,[0,1,0,0],[0,1,1,1]][k];
    const lane=(y,u,name)=>b(7,y,346,61,paper,7)+pill(47,y+30,name,65)+b(84,y+39,260,14,'#748b90',5)+
      b(191,y+15,12,28,navy,3)+at(197,y+17,l(0,0,41,0,gold,8)+l(0,0,41,0,red,6,'6 6')+d(0,0,6,ink),1,u?-18:39)+
      at([104,159,232,275][v],y+29,b(-17,-3,34,13,blue,4)+b(-9,-12,20,13,teal,3)+d(-9,10,5,ink)+d(9,10,5,ink))+
      (h||show?tag(323,y+19,u?'升起':'放下',47,ink,13):'');
    const first=taken.findIndex((u,i)=>i<=v&&expected[i]!==u);
    return [bg()+lane(6,expected[v],'约定')+lane(73,taken[v],'重放')+bar(0,v,0,3,155)+
      r(4,i=>tap(0,i,tag(30+100*i,191,['初始','到达','通过','离开'][i],57,v===i?red:ink,14))),
      '“通过”沿用前一状态，“离开”才放下。只比较已经播放的步骤。',first===-1?'目前两条记录一致。':'最早在第 '+first+' 步不同。先核对这一步的输入、上一状态与输出。'];
  });
  make(14,'books','筛选之后，书还在吗','点两道筛选门改变保留条件，观察中间留下哪些原编号。交换先后顺序，比较中间记录和最后记录。清除条件时原始数据应能全部回来。',[
    C('书类',['全部类别','科学','文学']),C('借还',['全部状态','在借','已还'],1),C('顺序',['先筛书类','先筛状态']),R('查看哪行',1,6,3,'号')
  ],([cat,loan,first,v],show)=>{
    const type=[1,2,1,3,2,1],out=[1,1,2,1,2,1],kinds=['','科学','文学','艺术'],checks=i=>[!cat||type[i]===cat,!loan||out[i]===loan],pass=i=>checks(i)[first],remain=i=>checks(i).every(Boolean);
    const all=[0,1,2,3,4,5],mid=all.filter(pass),last=all.filter(remain);
    const row=(i,a,x,y)=>tap(3,i+1,b(x,y,102,22,v===i+1?gold:paper,4)+d(x+12,y+11,8,navy)+tag(x+12,y+15,i+1,14,paper,11)+
      tag(x+41,y+16,kinds[type[i]],44,ink,13)+tag(x+81,y+16,out[i]===1?'在借':'已还',39,ink,13));
    const header=['原始表',first?'按借还':'按书类','最后保留'];
    return [bg()+r(3,k=>{const x=8+120*k,set=[all,mid,last][k];
      return tag(x+52,21,header[k]+' · '+set.length,105,navy)+set.map((i,j)=>row(i,k,x,29+24*j)).join('')+
        (set.length?'':tag(x+50,72,'空集',75));
    })+arrow(112,16,14)+arrow(232,16,14)+bar(3,v,1,6,185),
      '原表第 '+v+' 号 '+(remain(v-1)?'通过两关。':pass(v-1)?'在第二道被隐藏。':'在第一道被隐藏。'),
      '留下 '+last.length+' 本。'+(last.length?'编号 '+last.map(i=>i+1).join('、')+'。':'')+'先后顺序只影响中间结果。筛选并未删除原记录。'];
  });
  make(15,'rank','把整行一起移动','按时间给试跑记录排队。拖动框选取前几行来计算平均值。再试一下只移动数字，找出贴错的姓名。',[
    C('表格',['原始','从快到慢','只排秒数'],1),R('前几行',1,5,2,'行'),R('甲的用时',6,15,12,'秒')
  ],([k,v,h],show)=>{
    const raw=[h,11,13,8,10],sorted=[0,1,2,3,4].sort((i,j)=>raw[i]-raw[j]),order=k?sorted:raw.map((_,i)=>i);
    const sum=total(order.slice(0,v).map(i=>raw[i])),avg=rnd(sum/v);
    return [bg()+tag(77,19,'原表',119)+tag(234,19,k===2?'只换时间':'试跑记录',135)+
      r(5,i=>{const y=40+i*27,m=order[i],name=k===2?i:m,wrong=raw[name]!==raw[m];
        return pill(74,y,letter(i)+' · '+raw[i]+' 秒',111,navy)+
          l(131,40+m*27,178,y,wrong?red:teal,2.1)+tap(1,i+1,b(180,y-12,131,24,i<v?gold:paper,4,wrong?red:teal,1.5)+
          tag(245,y+5,letter(name)+'   '+raw[m]+' 秒',110,ink,14));
      })+b(175,25,141,v*27+2,'none',4,ochre,2)+grip(329,12+27*v,1,27,true)+tag(179,191,sum+' ÷ '+v+' ≈ '+avg+' 秒',306,navy,17),
      '框内总时间 '+sum+' 秒，分母是 '+v+'。'+(k===0?'还没有按时间排序。':''),
      (k===2?'红线提示数字脱离姓名，不能用这张表说明谁取得了成绩。':k?'按整行排序，较短用时排在前面。':'原始顺序未必就是成绩顺序。')+'现在计算的是所选 '+v+' 行的平均值。'];
  });
  make(16,'climate','一样的平均值，走势一样吗','拖动中间一天的温度，再决定是否按日期连点。交换首尾两天的读数，只比较平均值、首尾变化和局部方向。',[
    R('中间一天',14,26,22,'℃'),R('横向读数',1,3,2,'日'),C('显示',['逐日','只看平均','一起看'],2)
  ],([v,q,k],show)=>{
    const a=[17,v,23],b0=[23,v,17],x=i=>59+i*113,y=v=>160-(v-14)*10;
    const avg=total(a)/3;
    const trace=(z,c)=>r(3,i=>(i?l(x(i-1),y(z[i-1]),x(i),y(z[i]),c,3):'')+tap(1,i+1,d(x(i),y(z[i]),i===q-1?8:5,c,paper,2)));
    const art=bg()+b(6,6,347,188,paper,7)+r(4,i=>l(44,y(14+i*4),307,y(14+i*4),sky,1.6)+tag(23,y(14+i*4)+5,14+i*4,39))+
      r(3,i=>tap(1,i+1,tag(x(i),186,'第 '+(i+1)+' 天',84)))+
      (k!==1?l(x(q-1),38,x(q-1),160,navy,1.4,'3 4')+trace(a,blue)+trace(b0,coral):'')+
      (k!==0?l(45,y(avg),304,y(avg),jade,3,'6 4'):'')+
      l(332,40,332,160,navy,2)+grip(332,y(v),0,-10,true)+
      tag(85,27,'甲 '+a[q-1]+' ℃',106,blue,15)+tag(184,27,'乙 '+b0[q-1]+' ℃',89,coral,15)+tag(276,27,'均值 '+rnd(avg,1),88,jade,14);
    return [art,'甲、乙三天平均都约为 '+rnd(avg,1)+' ℃。','首尾相比甲升 6 ℃，乙降 6 ℃。'+(v>23?'两条线都先升后降。':v<17?'两条线都先降后升。':'中间读数都落在首尾之间。')+'平均值不保留日期顺序。'];
  });
  function scanner(n){
    const bubble=n===17;
    make(n,'sweep',bubble?'把最大值逐对送往右边':'扫描剩余区，留下最大的一项',
      (bubble?'拖动回放，每一步只比较相邻两个位置。':'竖线左边已经排好。移动扫描头，保留当前最大值的位置，末步才换位。')+' 切换输入序列，预测还要比较几次。',[
      C('队列',['混排','有序','含相等值']),R('回放',0,5,2,'步'),C('显示',['保留原位编号','只看数值'])
    ],([k,v,h],show)=>{
      const source=bubble?[[4,6,1,5,2,9],[1,2,3,4,5,9],[5,1,5,4,3,9]][k]:[[9,3,7,1,5,4],[9,8,7,6,5,4],[9,5,4,7,7,6]][k];
      const a=source.map((value,i)=>({value,i})),steps=Math.min(v,4);let best=bubble?0:1,count=0,compare=[];
      for(let i=0;i<steps;i++){
        const p=bubble?i:best,q=bubble?i+1:i+2;
        compare=[a[p].value,a[q].value];
        if(bubble){
          if(a[p].value>a[q].value){[a[p],a[q]]=[a[q],a[p]];count++}
          best=q;
        }else if(a[q].value>a[p].value)best=q;
      }
      const final=v===5;if(final&&!bubble)[a[1],a[best]]=[a[best],a[1]];
      const idx=final&&!bubble?1:best,x=i=>40+i*56;
      const art=bg()+r(6,i=>{
        const fixed=(bubble?i===5:i===0)||final&&i===idx,c=fixed?jade:i===idx?ochre:navy;
        return b(x(i)-21,123-10*a[i].value,42,10*a[i].value,c,5)+tag(x(i),116-a[i].value*10,a[i].value,44,c,15)+
        tag(x(i),141,h?i+1:'原 '+(a[i].i+1),53,ink,13);
      })+l(bubble?292:68,12,bubble?292:68,144,red,1.9,'5 3')+
      bar(1,v,0,5,161)+tag(180,192,final?'本轮结束':steps?'刚比较 '+compare.join(' 和 ')+' · 最大记录 '+a[idx].value:'等待第一次比较',332);
      return [art,'已比较 '+steps+' 次，'+(bubble?'交换 '+count+' 次。':'当前最大记录 '+a[idx].value+'。')+'绿色位置已确定。',
        '本轮只看未固定的 5 个数，要比较 4 次。'+(bubble?'若左边更大就与右边交换。第 5 步只标出已确定项。':'第 5 步将最大项放到剩余区开头，相等时保留较早项。')];
    },'核验这一轮');
  }
  scanner(17);scanner(39);
  make(18,'recurrence','先保存还是先改写','拖动两个初始数，逐轮把后项移到前项，再用两数之和补后项。切到先改写，沿连线找出丢失的那个数。',[
    R('前项',1,6,2,''),R('后项',1,9,5,''),R('轮次',1,6,2,'轮'),C('做法',['暂存两数之和','先覆盖前项'])
  ],([a,u,h,bad],show)=>{
    const run=err=>{const vals=[a,u];for(let i=0;i<h;i++)vals.push(vals[i+1]+vals[err?i+1:i]);return vals};
    const ref=run(0),got=run(bad),left=got[h-1],right=got[h],out=got.at(-1),x=i=>180+(i-(h+1)/2)*41;
    return [bg()+r(h+2,i=>tap(2,Math.max(1,i-1),pill(x(i),23,got[i],39,i<2?navy:ref[i]===got[i]?jade:red)))+
      numBox(13,56,96,42,left)+numBox(131,56,96,42,right)+numBox(248,56,96,42,out,'',bad?red:jade)+
      arrow(107,77,22)+arrow(224,77,22)+tag(61,117,'前项',93)+tag(179,117,'后项',91)+tag(296,117,'将写入',96)+
      tag(180,144,(bad?right:left)+' + '+right+' = '+out,318,bad?red:jade,18)+bar(2,h,1,6,178),
      '下一对为 '+right+' 和 '+out+'。'+(bad?'加法读到了两次旧后项。':'加法用的是两个原数。'),
      '第 '+h+' 轮应得到 '+ref[h]+' 和 '+ref[h+1]+'。'+(bad&&out===ref[h+1]?'本轮碰巧相同。换一对不同的初值再试。':'先保存和再移动前后项，才能保留原信息。')];
  });
  make(19,'synchronous','一个亮点往哪儿走','上排保留原来的一张灯带。下一轮每个位置接收左邻原来的亮灭，最左边总是灭。换一种写入顺序，观察亮点是否会在一轮内消失。',[
    R('原亮点',1,6,2,'号'),C('写入方式',['读原快照','从左覆盖','从右覆盖']),R('已处理',0,6,3,'格')
  ],([v,k,h],show)=>{
    const old=Array.from({length:6},(_,j)=>+(j+1===v)),next=[...old],order=Array.from({length:6},(_,i)=>k===2?5-i:i);
    for(const i of order.slice(0,h))next[i]=i?(k?next:old)[i-1]:0;
    const X=j=>36+j*57,now=order[h-1]??-1,read=now-1;
    return [bg()+b(5,5,350,62,navy,8)+b(5,91,350,62,navy,8)+
      r(6,i=>tap(0,i+1,led(X(i),32,old[i],13)+tag(X(i),61,i+1,29,paper,12))+
        tap(2,order.indexOf(i)+1,led(X(i),117,next[i],13)+tag(X(i),147,order.indexOf(i)<h?'已写':'未写',44,paper,12)))+
      (now<0?'':read<0?tag(46,84,'写 0',71,red):
        k?p('M'+X(read)+' 99q28-42 57 0','none',orange,3)+d(X(now),98,4,gold,ochre):
        l(X(read),66,X(now),93,ochre,3)+d(X(now),93,4,gold,ochre))+bar(2,h,0,6,179),
      '当前灯带 '+next.join(' ')+'。'+(h?'刚写入第 '+(now+1)+' 格。':'还没开始。'),
      '按快照，完成后应该是 '+[0,...old.slice(0,5)].join(' ')+'。'+(k===1?'从左往右覆盖时，左邻已经被写过，最后会全灭。':k===2?'本题只读左邻，从右往左时左邻还没被覆盖。':'读同一张快照，先处理哪格都不改变最终结果。')];
  },'核对下一轮');
  make(22,'arrival','车在和车来相差几次','逐格追踪入口上方的采样信号。只有从无变为有才新增一次到达。试着把持续停留拆成两次停留，再切换初始状态。',[
    C('起初',['无车','有车'],1),C('六次采样',['长时间停留','分两次停留','来回出现']),R('回放到',0,6,4,'次')
  ],([initial,k,v],show)=>{
    const seq=[initial,...[[1,1,1,1,0,0],[1,1,0,1,1,0],[1,0,1,0,1,0]][k]],event=i=>i&&seq[i]&&!seq[i-1],count=seq.slice(0,v+1).filter((x,i)=>event(i)).length;
    const x=i=>30+i*50,y=i=>seq[i]?95:127;
    return [bg()+b(6,6,348,64,paper,6)+b(14,41,159,19,'#98aeb3',3)+
      l(92,12,92,64,jade,3,'4 4')+(seq[v]?b(60,22,62,24,orange,4)+b(74,12,33,19,blue,4)+d(74,48,7,ink)+d(109,48,7,ink):'')+
      pill(265,37,'到达 '+count+' 次',133)+
      r(7,i=>tap(2,i,(i===6?'':l(x(i),y(i),x(i+1),y(i),teal,3)+l(x(i+1),y(i),x(i+1),y(i+1),teal,3))+
        d(x(i),y(i),i===v?10:6,event(i)&&i<=v?gold:navy,ink,1.4)+tag(x(i),153,i?String(i):'初始',45,ink,13)))+
      bar(2,v,0,6,178,30,300),'高电平表示有车。已回放的 '+v+' 次里有车 '+total(seq.slice(1,v+1))+' 次。',
      '到达 '+count+' 次。'+(initial?'启动时已经在场不算新到。':'初始为空。')+'连续多个 1 属于同一段停留。'];
  });
  for(const n of [23,24]){
    const floor=n===23,names=floor?['刷卡成功','选了楼层']:['外侧按键','内侧按键'];
    make(n,'lift',floor?'动画电梯收到哪两个输入':'停靠后的两只开门按钮',
      (floor?'动画从一层出发。题设规定既要有目标，又要刷卡成功。':'每轮从已经停靠、门关着的状态开始。题设规定两只键中有一只按下就开。')+' 点亮左边两只按键，拖动进度看动画。在下方试验另一种逻辑。',
      [C(names[0],['否','是'],1),C(names[1],['否','是']),R('动画',0,100,70,'%',5),C('判断方式',['与','或'],floor?0:1)],([a,u,h,k],show)=>{
        const go=k?a||u:a&&u,correct=floor?a&&u:a||u,open=!floor&&go?h*.565:0;
        const field=floor?
          b(177,7,158,134,navy,6)+r(3,i=>b(184,14+41*i,144,38,'#d4e6e9',3)+tag(309,39+41*i,3-i+'F',31))+
          at(198,96-(go?.82*h:0),b(0,0,84,38,teal,3,ink)+person(41,35,navy,.72)+l(3,37,81,37,gold,2)):
          b(171,7,167,136,ink,4)+b(182,14,145,121,paper,2)+person(254,128,jade,1.72)+
          r(2,i=>b(182+i*72+(i?open:0),14,72-open,121,'#b0c9d0',2,navy,1.7)+l(192+i*72+(i?open:0),24,192+i*72+(i?open:0),65,paper,2));
        return [bg()+sw(0,a,81,32,names[0],135)+sw(1,u,81,80,names[1],135)+pill(81,124,go?floor?'去三层':'开门':floor?'不启动':'关着',111,go?jade:navy)+field+
          bar(2,h,0,100,166),names[0]+' '+a+'，'+names[1]+' '+u+'。当前规则为'+(k?'或':'与')+'。',
          (go===correct?'本轮输出符合题设。':'本轮输出不符合题设。')+(floor?'缺任一项就不启动。':'只按一只键也应开门。')+' 只测 00 和 11 无法分辨与、或。'];
      },'比对状态');
  }
  make(25,'turn','超过分界再回转','拖动上方角度条，设定方向盘的最大转角，保留虚线作为最远位置。回拨到一半时看提示灯，再把转角改成刚好落在分界线的值。这里只模拟题设条件。',[
    R('最大转角',0,90,40,'°',5),R('回转进度',0,100,0,'%',10),R('题设分界',15,50,30,'°',5)
  ],([angle,f,limit],show)=>{
    const now=angle*(100-f)/100,off=angle>limit&&f>0;
    const ray=(a,c,w,dash='')=>at(102,98,l(0,0,0,-81,c,w,dash),1,a);
    return [bg()+d(102,98,77,paper,navy,8)+r(19,i=>at(102,98,l(0,-89,0,-84,navy,i%3?1.2:2.8),1,i*5))+
      ray(limit,red,2.6,'6 4')+ray(angle,ochre,4,'3 5')+at(102,98,r(3,i=>at(0,0,l(0,-4,0,-69,navy,8),1,180+i*90))+
      p('M0-73L-7-49H7Z',jade)+d(0,0,16,teal,navy,3),1,now)+r(7,i=>tap(0,i*15,at(102,98,d(0,-74,8,'transparent')+d(0,-74,3.2,gold),1,15*i)))+bar(0,angle,0,90,18,214,121)+
      tap(1,f===0?50:0,led(275,57,!off,15))+tag(275,97,'分界 '+limit+'°',123,red)+tag(275,121,'最远 '+angle+'°',123,ochre)+
      tag(275,145,'现在 '+rnd(now,1)+'°',123,jade)+bar(1,f,0,100,179,214,121),
      '转过 '+angle+'°。'+(f?'正在回转或已经回正。':'尚未回转。')+'灯'+(off?'灭':'亮')+'。',
      off?'两个条件都满足，回转后熄灭。':angle<=limit?'峰值没有超过分界。等于分界也不满足。':'转角已超过分界，但还没有回转。'];
  });
  const panel=(x,y,lit,pct)=>at(x,y,b(0,0,158,91,ink,8)+b(6,6,146,79,lit?sky:navy,6)+
    (lit?p('M6 60L42 26L75 57L97 36L152 68V85H6Z',jade)+d(28+93*pct,22,10,gold)+tree(112,76,.84):
    d(79,43,16,'none',paper,2)+l(79,19,79,37,paper,4)));
  make(26,'display','按两次开始会关掉吗','给开始卡和结束卡换次序。点每一帧查看状态。把“收到开始就显示”错接成“收到开始就翻转”，寻找第一个不同的时刻。',[
    R('回放到',0,4,2,'步'),C('消息',['开开停开','开停停开','停开开停']),C('逻辑',['设为显示','切换显隐'])
  ],([v,k,z],show)=>{
    const seq=['1101','1001','0110'][k].split('').map(Number),ref=[0],trace=[0];
    for(const a of seq){ref.push(a);trace.push(a?(z?1-trace.at(-1):1):0)}
    const diff=trace.findIndex((a,i)=>i<=v&&a!==ref[i]);
    return [bg()+panel(14,9,trace[v],v/4)+panel(187,9,ref[v],v/4)+tag(93,120,'测试屏',139)+tag(265,120,'参考屏',139)+
      r(5,i=>tap(0,i,pill(37+i*71,143,i===0?'初始':seq[i-1]?'开始':'结束',63,i===v?ochre:i<=v?navy:teal)))+bar(0,v,0,4,178,37,284),
      '参考屏 '+ref[v]+'，测试屏 '+trace[v]+'。1 表示显示。',(diff>0?'第一次差异在第 '+diff+' 步。':'目前没有差异。')+'连续开始应保持显示。结束把状态设为关闭。'];
  });
  make(27,'priority','两张卡一起来','改变播放卡和暂停牌，看模拟展板是否继续播放。把判断顺序颠倒，寻找能区分这两种接法的输入组合。',[
    C('播放卡',['无','有'],1),C('暂停牌',['无','有'],1),C('先处理',['暂停','播放']),R('片段位置',0,10,5,'帧')
  ],([run,stop,priority,h],show)=>{
    const lit=run&&(priority||!stop),first=priority?'播放':'暂停',v=priority?run:stop;
    return [bg()+sw(0,run,82,32,'播放卡',133)+sw(1,stop,82,85,'暂停牌',133)+
      panel(188,12,lit,h/10)+r(2,i=>{return tap(2,i,pill(93+i*175,134,(i===priority?'先看 ':'再看 ')+(i?'播放':'暂停'),155,i===priority?navy:v?'#8596a4':jade))})+
      bar(3,h,0,10,172)+tag(177,195,lit?'播放中 · 第 '+h+' 帧':'不播放',306,ink,13),
      '先看'+first+'。'+(v?'第一条成立，不再检查第二条。':'第一条未成立，继续往下判断。'),
      run&&stop?(priority?'此时错误地播放。':'按约定应暂停。')+'两张同时出现，才能检验暂停是否优先。':'这一组输入不能区分两种优先顺序。再试两张都出现。'];
  });
  make(28,'restart','移走暂停牌以后','纸面模型从运行开始。沿时间带加入暂停、撤牌和一次确认。观察盒子在等待阶段是否仍向前走。提前确认不能代替撤牌后的新确认。',[
    R('时刻',0,8,5,'格'),C('确认时刻',['提前','撤牌后','无确认'],2),C('恢复规则',['等新确认','撤牌就走'])
  ],([v,k,bad],show)=>{
    const confirm=[2,6,99][k],state=i=>i<2?0:i<4?1:bad||confirm>4&&confirm<=i?0:2;
    const moved=Array.from({length:v},(_,i)=>i+1).filter(i=>!state(i)).length,x=52+38*moved;
    return [bg()+r(9,i=>tap(0,i,at(30+37.5*i,40,b(-17,-31,34,52,i===v?gold:paper,4)+tag(0,-12,i,27)+tag(0,12,i===2?'暂停':i===4?'撤牌':i===confirm?'确认':'·',31,ink,13))))+
      (confirm===2?tag(86,78,'另有提前确认',150,red,13):'')+
      b(14,134,332,24,navy,12)+r(11,i=>at(32+29*i,146,d(0,0,9,sky)+l(0,-7,0,7,teal,2),1,moved*49))+
      b(x-19,94,38,40,'#d3a16e',2,ochre)+l(x,96,x,132,ivory,4)+
      tag(225,78,['运行','暂停','等新确认'][state(v)],131,navy,15)+bar(0,v,0,8,180,30,300),
      '模拟盒已前进 '+moved+' 格。'+(confirm===2?'提前的确认和暂停同格出现。':''),
      '最能查出错误的是第 4 至第 5 格。'+(bad?'撤牌就走跳过等待。':'暂停牌撤掉后，只有新的确认才恢复。')+'这里只跟踪图上的盒子。'];
  });
  make(29,'validation','看过答案的样例还能留作终测吗','用红、蓝标签给圆点分类，读数达到门槛就判蓝。先比较几个门槛，再声明哪些组已用于选择或调参。点开封条查看留给最后的那组。',[
    R('判蓝门槛',2,9,5,''),C('已用于调参',['只看甲','甲和乙','三组都看'],1),C('封条',['暂不拆','看当前结果'])
  ],([h,k,reveal],show)=>{
    const x=v=>26+v*30.8,sets=[[[1,0],[2,0],[5,1],[6,1],[9,1]],[[1,0],[5,0],[6,0],[7,1],[9,1]],[[2,0],[3,0],[4,1],[7,1],[8,1]]];
    const losses=sets.map(s=>s.filter(([v,t])=>+(v>=h)!==t).length);
    return [bg()+r(3,i=>{
      const y=29+i*49,hide=i>k&&!reveal&&!show;
      return tap(1,i,b(7,y-21,346,42,i>k?milk:paper,6)+tag(28,y+5,letter(i),36,ink,15)+
        (hide?pill(184,y,'未参与 · 暂封',158,navy):
          sets[i].map(([v,c])=>d(x(v),y,13,c?blue:red,+(v>=h)!==c?gold:paper,4)+tag(x(v),y+5,v,21,paper,13)).join('')+
          tag(329,y+5,'错'+losses[i],43,ink,13)));
    })+l(x(h)-15,6,x(h)-15,151,ink,2.2,'3 4')+bar(0,h,2,9,178),
      '真标签用颜色，黄圈表示错分。已在调参中用过 '+(k+1)+' 组。'+(reveal?'查看后若再据此调参，也要加入已用组。':''),
      '各组错分 '+losses.join('、')+' 例。'+(k===2?'没有独立组了，另取未见记录。':'可在参数锁定后，用'+(k===1?'丙':'乙或丙')+'组报告未见样例表现。')+'按自己声明的使用情况判断，不保留历史。'];
  },'检验是否独立');
  for(const n of [30,31]){
    const phrase=n===30,prefix=phrase?['请先','大家一起']:['请','他'],words=phrase?['排队','阅读']:['坐','看'];
    make(n,'context',phrase?'圈出相同前文再估计':'别处出现的词算不算',
      '切换前文，拖动两类接续词的出现次数。把另一行混入后，看分母发生了什么。浅色的行表示原本不该取的样本。',[
        C('当前前文',prefix),R('首行接“'+words[0]+'”',1,9,phrase?7:6,'次'),R('次行接“'+words[1]+'”',1,12,phrase?5:10,'次'),C('取样',['只看匹配','混入另一行'])
      ],([k,a,u,mix],show)=>{
        const matrix=[[a,2],[1,u]],right=matrix[k],pool=mix?[a+1,u+2]:right,target=phrase?0:1;
        const pct=z=>rnd(z[target]/total(z)*100,1)+'%';
        return [bg()+r(2,i=>{
          const y=10+i*62,z=matrix[i];
          return tap(0,i,b(7,y,346,56,i===k?paper:'#d6e2e6',6,i===k?teal:'none',1.8)+pill(54,y+28,prefix[i],87,i===k?jade:navy)+
            r(2,j=>tag(158+127*j,y+18,words[j]+' × '+z[j],111,j===target?red:navy,15)+
              r(z[j],q=>b(109+124*j+16*(q%7),y+25+14*Math.floor(q/7),13,11,j===target?orange:blue,2))));
        })+b(9,138,342,51,navy,8)+
          tag(179,159,prefix[k]+' → '+words[target]+' · '+pool[target]+' / '+total(pool)+' ≈ '+pct(pool),329,paper,16)+
          b(21,170,318,9,teal,4)+b(21,170,318*pool[target]/total(pool),9,gold,4),
          '这次拿了 '+total(pool)+' 条记录。'+(mix?'表中两行都被计入。':'只保留当前前文。'),
          '按相同前文，应为 '+right[target]+' / '+total(right)+' ≈ '+pct(right)+'。'+(mix?'另一行会改变样本范围，即使碰巧算出相同结果也要移除。':'调整另一行，当前概率不应改变。')];
      },'核对分母');
  }
  make(32,'attention','哪一条线索权重更大','左右各放一个特征值。拖动中间的分配点改变两边权重，再把词元换位，比较位置上的权重和真正传来的数。',[
    R('第一张卡',0,9,2,''),R('第二张卡',0,9,8,''),R('左侧权重',0,100,25,'%',5),C('摆放',['原位','交换卡片'])
  ],([a,u,h,k],show)=>{
    const z=k?[u,a]:[a,u],w=[h/100,(100-h)/100],values=z.map((val,i)=>rnd(val*w[i])),sum=rnd(total(values));
    return [bg()+r(2,i=>{
      const x=78+204*i;
      return tap(3,1-k,pill(x,24,letter(k?1-i:i)+' · 值 '+z[i],128,i?navy:jade))+
        (w[i]?l(x,43,180,107,i?navy:jade,1+12*w[i]):l(x,43,180,107,teal,1,'4 4'))+
        tag(x,83,rnd(w[i]*100)+'%',86,ink,16)+tag(x,105,'传出 '+values[i],96,i?navy:jade,15);
    })+numBox(137,97,86,43,sum)+b(30,155,300,15,navy,6)+b(30,155,3*h,15,jade,6)+grip(30+h*3,162,2,3)+
      tag(181,194,'两侧权重之和为 1',286),
      '线越粗，位置权重越大。合成 '+sum+'。',z[0]+' × '+w[0]+' + '+z[1]+' × '+w[1]+' = '+sum+'。合成值落在两个输入值之间。换位时权重留在原处。'];
  });
  make(33,'sampling','同一个模型，温度改变了什么','固定三个候选的分值为 2、1、0。拖动温度，比较抽样区间。保持取样点不动，再观察它落到哪个候选。取样点由你指定。',[
    R('采样温度',.5,3,1,'',.25),R('取样点',0,99,65,'%',1),C('比较',['只看本次','并排看温度 1'],1)
  ],([temp,h,k],show)=>{
    const weights=T=>{const a=[0,-1,-2].map(v=>Math.exp(v/T));return a.map(z=>z/total(a))};
    const y0=k?71:95,palette=[jade,navy,violet],pick=w=>h/100<w[0]?0:h/100<w[0]+w[1]?1:2;
    const strip=(T,y,active)=>{
      const w=weights(T);let pos=25;
      return tag(178,y-14,'温度 '+T+' · 选中 '+letter(pick(w)),258,ink,15)+
        r(3,i=>{const x=pos;pos+=w[i]*310;return b(x,y,310*w[i],25,palette[i],0)})+
        l(25+3.1*h,y-6,25+3.1*h,y+31,gold,4)+
        (active?grip(25+3.1*h,y+12.5,1,3.1):'');
    };
    const dist=weights(temp);
    return [bg()+r(3,i=>pill(64+116*i,21,letter(i)+' '+rnd(dist[i]*100,1)+'%',108,palette[i]))+
      strip(temp,y0,true)+(k?strip(1,146,false):'')+tag(180,194,'候选顺序 · 甲 乙 丙',328,ink,13),
      '分值不变，温度 '+temp+'，在 '+h+'% 处选中 '+letter(pick(dist))+'。',
      '每组先把三个分值分别除以温度，再取指数并归一化。调高温度使概率更接近，排序仍是甲、乙、丙。一次结果不能代表整体多样性。'];
  },'解释分布');
  make(34,'kernel','滑窗走过一排灰度块','拖动取景框，一次只读相邻两格。反转两格相减的顺序，或单独更改第 4 格，看哪些位置的输出会跟着变。',[
    R('窗口左端',1,6,2,'格'),R('第 4 格灰度',0,9,4,''),C('滤波器',['右减左','左减右'])
  ],([v,h,k],show)=>{
    const a=[1,6,8,h,7,2,5],diff=a.slice(1).map((z,i)=>(z-a[i])*(k?-1:1));
    const x=i=>36+48*i,left=x(v-1),val=diff[v-1];
    return [bg()+r(7,i=>tap(0,Math.min(i+1,6),b(x(i)-22,10,44,52,'hsl(196 12% '+(10+9*a[i])+'%)',4)+tag(x(i),44,a[i],41,a[i]<5?paper:ink,20)))+
      b(left-24,6,96,60,'none',6,ochre,3)+grip(left+24,72,0,48)+
      tag(left+24,104,k?'左 − 右':'右 − 左',101,red,14)+
      r(6,i=>tap(0,i+1,b(x(i)+4,117,40,29,i===v-1?gold:paper,5)+tag(x(i)+24,137,diff[i]>0?'+'+diff[i]:diff[i],36,ink,16)))+
      tag(181,182,'第 '+v+' 个输出 · '+a[v-1+k]+' − '+a[v-k]+' = '+val,327,navy,17),
      '亮色格表示灰度值大。当前输出 '+val+'。','7 格共有 6 个窗口。第 4 格参与第 3 和第 4 个输出，其余窗口不变。反过来相减，正负号交换，零保持不变。'];
  });
  const unit=(x,y,k,v,color=jade)=>at(x,y,d(0,0,23,color,paper,2)+tag(0,5,v,41,paper,16)+tag(0,40,k,68,ink,14));
  make(35,'signal','只沿相连的路径传播','点左侧两种输入。中间节点只要至少有一条输入就是 1。把甲的输出改成两倍，再观察没有经过中间节点的乙。',[
    C('边缘',['未见','出现'],1),C('弧线',['未见','出现']),C('输出甲',['照抄','放大两倍']),R('处理阶段',0,2,2,'步')
  ],([a,u,k,v],show)=>{
    const mid=+(a||u),out=(k+1)*mid;
    return [bg()+wire(72,36,156,83,a)+wire(72,124,156,83,u)+wire(204,83,279,38,mid&&v)+
      wire(206,145,279,128,v===2)+
      tap(0,1-a,unit(43,36,'边缘',a,a?jade:navy))+tap(1,1-u,unit(43,124,'弧线',u,u?jade:navy))+
      unit(180,82,'或',v?mid:'?',v?jade:navy)+unit(303,38,'甲',v===2?out:'?',navy)+unit(303,128,'乙',v===2?3:'?',violet)+
      tap(2,1-k,pill(215,23,'× '+(1+k),69,ochre))+pill(167,145,'常数 3',81,violet)+bar(3,v,0,2,182),
      ['只读输入。','中间输出 '+mid+'。','甲为 '+out+'，乙为 3。'][v],
      '中间结果 '+mid+' × '+(1+k)+' → 甲为 '+out+'。乙只有常数 3 这一路，与中间结果无关。'];
  });
  make(36,'relu','负数走到折线的哪一段','改动两个输入，跟踪加权和落在函数图的哪一侧。先保留正数，再把这个步骤旁路，观察末端差别。',[
    R('输入甲',0,4,2,''),R('输入乙',0,8,5,''),C('中间处理',['负数归零','直接传递']),R('末端倍数',1,3,2,'倍')
  ],([a,u,k,h],show)=>{
    const raw=2*a-u,mid=k?raw:Math.max(0,raw),out=mid*h,x=190+8*raw,y=84-7*mid;
    return [bg()+b(110,7,159,154,paper,8)+l(118,84,262,84,navy,1.5)+l(190,15,190,153,navy,1.5)+
      p(k?'M126 140L254 28':'M126 84L190 84L254 28','none',teal,4)+l(x,84,x,y,ochre,2,'4 4')+d(x,y,8,gold,ink,2)+
      tag(147,24,'输出',53)+tag(239,102,'输入',50)+
      tap(0,(a+1)%5,pill(56,43,'甲 '+a,79))+tap(1,(u+1)%9,pill(56,122,'乙 '+u,79))+
      tag(54,84,'2 × 甲 − 乙',94,navy,14)+
      tap(3,h%3+1,tag(312,44,'× '+h,66,navy,18)+numBox(278,62,68,50,out,'',out<0?red:jade)+tag(312,137,'末端',70))+
      tag(178,188,'加权和 '+raw+'  →  中间 '+mid+'  →  末端 '+out,337,ink,17),
      '点输入增加数值，黄点沿着函数图移动。'+(raw===0?'恰在零点。':raw<0?'加权和为负。':'加权和为正。'),
      '按负数归零的原规则，结果是 '+Math.max(0,raw)*h+'。'+(raw<0?'在负数一侧，省略中间步骤会改变结果。':'在非负一侧，两种设置输出一致。')];
  });
  make(37,'nearest','新纽扣和谁更接近','在尺上拖动新纽扣的直径。固定它后再调甲、乙两组的参照。观察距离相等时程序会不会强行选一类。',[
    R('直径',6,26,16,' mm'),R('甲组参照',6,15,12,' mm'),R('乙组参照',17,26,20,' mm')
  ],([v,a,u],show)=>{
    const x=n=>30+15*(n-6),r0=Math.abs(v-a),r1=Math.abs(v-u),ans=r0===r1?'并列待定':r0<r1?'更近甲':'更近乙';
    const button=(y,n,c)=>at(x(n),y,d(0,0,n*.8+3,c,ink,1.4)+d(0,0,n*.65,c,paper,1.2)+r(4,i=>d((i%2-.5)*5,(Math.floor(i/2)-.5)*5,1.4,paper)));
    return [bg()+l(x(a),33,x(v),33,jade,2)+l(x(u),93,x(v),93,navy,2)+
      l(x(v),14,x(v),125,ochre,1.5,'4 3')+tap(0,a,button(33,a,jade))+tap(0,u,button(93,u,navy))+
      drag(0,button(63,v,orange),15)+r(11,i=>l(30+30*i,125,30+30*i,132,ink,1.6)+tag(30+30*i,149,6+i*2,27,ink,13))+
      pill(66,175,'甲差 '+r0,111,jade)+pill(181,175,ans,107,ochre)+pill(295,175,'乙差 '+r1,109,navy),
      '单位 mm。甲参照 '+a+'，乙参照 '+u+'，新样本 '+v+'。','两距离为 '+r0+'、'+r1+'。'+(r0===r1?'两类并列，没有平局规则就无法唯一确定。':'根据单一特征，'+ans+'。')+'分界直径为 '+(a+u)/2+' mm。'];
  },'核对距离');
  make(38,'regression','给新记录画一段误差线','斜线代表用旧记录得到的模型。拖动新的一天的实测点，与同一人数对应的预测点比较。改斜率后，再比较另一条保留记录。',[
    R('等候',1,7,4,'人'),R('实测时间',1,25,15,'分'),R('每多一人',1,3,2,'分'),C('保留记录',['一条','两条'])
  ],([a,u,h,k],show)=>{
    const X=i=>36+i*30,Y=i=>159-5.25*i,pred=i=>4+h*i,gap=(i,y)=>Math.abs(pred(i)-y),error=gap(a,u),other=gap(2,10);
    const group=(i,y,c)=>l(X(i),Y(y),X(i),Y(pred(i)),c,4)+d(X(i),Y(pred(i)),6,navy,paper,2)+d(X(i),Y(y),7,c,ink,1.2);
    return [bg()+b(7,7,260,163,paper,8)+r(6,i=>l(36,Y(i*5),250,Y(i*5),sky,1.4)+tag(21,Y(i*5)+4,5*i,27,ink,12))+
      l(36,159,36,21,navy,1.6)+l(36,159,252,159,navy,1.6)+
      l(36,Y(4),X(7),Y(pred(7)),teal,3)+(k?group(2,10,violet):'')+group(a,u,coral)+
      r(8,i=>tap(0,Math.max(1,i),tag(X(i),184,i,27,ink,15)))+
      pill(314,27,'预测 '+pred(a),82)+pill(314,65,'实测 '+u,82,red)+pill(314,103,'相差 '+error,82,ochre)+
      tag(314,149,k?'另一条差':'单位',89,ink,14)+tag(314,176,k?other:'人、分',84,violet,16)+
      drag(1,d(X(a),Y(u),17,'transparent'),-5.25,true),
      '横轴为等候人数，纵轴为分钟。预测为 4 + '+h+' × 人数。'+(k?'紫色记录固定为 2 人 10 分。':'上下拖动红点改变实测。'),
      '当前绝对误差 '+error+' 分。'+(k?'两条平均绝对误差 '+(error+other)/2+' 分。':'加一条保留记录，看一次预测能否代表整体。')+'若用它们调参，再评估时需换用新的独立记录。'];
  },'比较误差');
  make(40,'relay','两人都想跑第二棒','拖动交接棒查看各位置。两人同时报第二棒时，先暂停，听两人的意愿，再分别试排两轮。检查冲突解决了没有，以及每一棒有没有人接。',[
    C('商量',['还在争','暂停倾听','约好轮换']),C('第二棒',['两人都去','乙来接','丙来接']),C('轮次',['第一轮','第二轮']),R('传到第几棒',1,4,2,'棒')
  ],([plan,pick,round,h],show)=>{
    const chosen=round&&plan===2&&pick?3-pick:pick;
    const people=[[0],chosen?[chosen]:[1,2],chosen?[3-chosen]:[],[3]],x=i=>49+87*i;
    const ready=plan===2&&chosen,reach=ready?h:1;
    return [bg(mint)+b(6,46,348,89,'#c96d56',5)+r(3,j=>l(18,53+37*j,342,53+37*j,ivory,1.8,'9 5'))+
      r(4,i=>tap(3,i+1,tag(x(i),30,'第 '+(i+1)+' 棒',82)+pill(x(i),147,people[i].length?people[i].map(letter).join('、'):'空位',77,people[i].length===1?jade:red)+
        (people[i].length?people[i].map((k,m)=>person(x(i)+31*(m-(people[i].length-1)/2),111,[ink,jade,navy,violet][k],1.24)).join(''):tag(x(i),92,'?',57,paper,25))))+
      l(x(reach-1)+13,76,x(reach-1)+22,92,gold,6)+bar(3,h,1,4,181,49,261),
      '乙和丙想接第二棒。'+(chosen?'暂排'+letter(chosen)+'接第二棒。':'第二棒重叠，第三棒空缺。'),
      plan===0?'先停下来，分别听清意愿。':plan===1?'已经听过意见，还需双方同意安排。':!chosen?'还需确定第一轮谁先接棒。':'每棒一人。下一轮由'+letter(3-chosen)+'接第二棒，双方都能轮到。'];
  },'检查能否交接');
  make(41,'fold','虚线落在哪儿，书签才会对齐','先拖动虚线，确定要折的位置。慢慢抬起右端并盖到左边。展开后换一个折点，只比较两端之间的距离。',[
    R('折点距左端',3,9,5,'格'),R('翻折角度',0,180,135,'°',5),C('布条长度',['12 格','10 格'])
  ],([v,h,k],show)=>{
    const len=12-2*k,f=99+15*v,rhs=len-v,theta=h*Math.PI/180,tip=f+15*rhs*Math.cos(theta),y=117-10*rhs*Math.sin(theta),off=2*v-len;
    const folded=p('M'+f+' 110L'+tip+' '+(y-9)+'L'+tip+' '+(y+15)+'L'+f+' 134Z',h>90?'#dd9948':'#8a6a9e',ink,1.4);
    return [bg()+r(len+1,i=>tap(0,Math.min(9,Math.max(3,i)),l(99+i*15,137,99+i*15,147,teal,1.6)+tag(99+i*15,159,i,16,ink,11)))+
      b(99,110,v*15,24,jade,2)+r(v,i=>d(107+i*15,122,3,gold))+
      folded+l(99,106,99,136,red,3)+l(f,69,f,144,navy,2,'4 3')+grip(f,82,0,15)+d(tip,y+3,5,ivory,ochre,2)+
      tag(182,21,'折线两侧 · '+v+' 格与 '+rhs+' 格',318,ink,15)+bar(1,h,0,180,181),
      '虚线左 '+v+' 格，右 '+rhs+' 格。'+(h===180?'已经合上。':'继续翻到 180° 观察。'),
      off===0?'两端对齐。左右各占一半，折线固定在中点。':'合上后右端落在左端'+(off<0?'以左':'以右')+Math.abs(off)+' 格。把折线移到第 '+len/2+' 格。'];
  },'核对折后位置');
  make(42,'returns','先查书架，再分工归还','先查三格书架的标签和空位。把小车停在一格前，选择要放回的书和数量。打开分工表，看能否按计划归位。',[
    C('查看',['只看封面','清点空位','确认分工']),R('小车靠近',1,3,2,'格'),C('书类',['故事','科学','美术']),R('数量',1,5,3,'本')
  ],([k,v,j,q],show)=>{
    const slots=[4,2,3],names=['故事','科学','美术'],x=i=>68+i*112,possible=v-1===j&&q<=slots[j]&&k===2;
    const books=(n,a,y,c)=>r(n,h=>b(a+14*h,y,12,34,c,2,ink)+l(a+14*h+3,y+9,a+14*h+9,y+9,milk,2));
    return [bg()+b(8,6,344,91,'#bb8054',7)+r(3,i=>tap(1,i+1,b(x(i)-53,13,104,76,ivory,4)+
      tag(x(i),32,k||show?names[i]+' · 空 '+slots[i]:'第 '+(i+1)+' 格',94,ink,14)+books(6-slots[i],x(i)-42,51,[navy,jade,coral][i])+
      (possible&&i===j?books(q,x(i)-42+(6-slots[i])*14,51,ochre):'')))+
      at(x(v-1),145,b(-46,-7,92,10,navy,3)+d(-32,9,7,ink)+d(32,9,7,ink)+(possible?'':books(q,-34,-41,[navy,jade,coral][j])))+
      bar(1,v,1,3,178,68,224),
      k===2?'甲按标签送书，乙按空位复核，最后一起交接。':'先查书架允许的分类和容量，再约定分工。',
      k!==2?'尚未完成清点和分工。':v-1!==j?'书架类别和待归还书不同。':possible?'可以放入。还余 '+(slots[j]-q)+' 个空位，复核后再交接。':'超过空位 '+(q-slots[j])+' 本，先协调其他位置。'];
  },'试着归还');
  make(43,'passage','给靠窗的人留一条通道','俯视展厅。左右拖动展台边缘，改变它向窗边伸出的长度。让小车经过最窄处，试着换一辆宽车，再向同伴说明为什么要留出通道。',[
    R('展台向窗延伸',0,8,5,'格'),R('小车宽',2,6,4,'格'),R('行进',0,100,52,'%')
  ],([offset,w,travel],show)=>{
    const gap=10-offset,ok=gap>=w,x=177-10*offset,atWall=travel>=26&&!ok,cy=atWall?120:151-1.18*travel,cx=77+w*5;
    return [bg()+b(8,8,343,160,paper,7)+b(77,12,100,148,sky,0)+
      r(4,i=>b(52,14+i*37,16,32,navy,2)+b(57,17+i*37,6,26,sky,1))+
      r(11,i=>l(77+10*i,12,77+10*i,160,'#abd1df',1,'3 4'))+
      b(177,19,164,131,mint,6)+b(x,52,337-x,53,ochre,5)+grip(x,78,0,-10)+
      tag(252,83,'展台',102,paper,16)+tag(253,42,'剩 '+gap+' 格',115,navy,15)+tag(257,139,'车宽 '+w+' 格',149)+
      drag(2,at(cx,cy,b(-w*5+1,-15,w*10-2,30,atWall?red:jade,4)+p('M0-10L7 1H2V10H-2V1H-7Z',paper)),-1.18,true)+
      bar(2,travel,0,100,181),
      '最窄处剩 '+gap+' 格。'+(atWall?'小车停在展台前。':'小车朝上移动。'),
      (ok?'按图能通过，宽度还剩 '+(gap-w)+' 格。':'至少还要让出 '+(w-gap)+' 格。')+'解释提醒时给出实测差别。这个格子模型未计算转向余量。'];
  });
  make(44,'handoff','交接时少的尺在哪里','点小尺调整已归还的数量，补记仍在使用的数量，再核对交班条。把尚未归还和去向不明分别记下。',[
    R('已归还',0,12,8,'把'),R('确认在用',0,12,3,'把'),C('交接条',['只报总数','分栏记录'])
  ],([h,k,s],show)=>{
    const missing=12-h-k,colors=[jade,navy,ochre];
    return [bg()+r(12,i=>tap(0,i+1,at(21+28.8*i,9,b(-9,0,19,96,colors[i<h?0:i<h+k?1:2],2)+
      r(10,j=>l(-8,6+j*9,j%2?-4:1,6+j*9,paper,1.5))+tag(0,113,i+1,24,ink,13))))+
      (s||show?r(3,i=>pill(65+115*i,146,[ '实收 '+h,'在用 '+k,missing<0?'重叠 '+(-missing):'待查 '+missing][i],106,colors[i])):pill(180,146,'原定收回 12 把',216))+
      bar(0,h,0,12,181),
      (missing<0?'记录超过总量，不能直接相加。':'绿色已收，蓝色在用，余下待查。')+'交班前逐项核实。',
      missing<0?'合计超过 12，把重复或错记的 '+(-missing)+' 把核清。':'实收 '+h+'，仍在用 '+k+'，待查 '+missing+'。'+(s?'另附跟进人和归还时间。':'单写总数会丢失去向。')];
  });
  make(45,'query','拿着编号去找展台','同伴手里只有编号。切换纸样中的输入方式，再点索引条，检查试用者能不能从编号找到唯一的桌号。加入一条重复编号，看结果还可靠吗？',[
    R('编号卡',1,4,2,'号'),C('输入框',['展品名','展品编号']),C('索引',['不展示','编号与桌号','一号两桌'],1)
  ],([q,k,h],show)=>{
    const desks=[3,1,4,2],indexes=h===2?[1,2,2,4]:[1,2,3,4],found=indexes.map((code,i)=>code===q?desks[i]:0).filter(Boolean);
    const ready=k&&h,label=!k?'缺展品名':!h?'无索引':!found.length?'没找到':found.length>1?'重号待查':'第 '+found[0]+' 桌';
    return [bg()+tap(0,q%4+1,b(9,9,108,77,milk,9,ochre)+d(28,21,5,paper,ochre)+tag(64,35,'手持卡',77)+tag(64,69,'A0'+q,98,ink,24))+
      tap(1,1-k,b(124,9,227,77,paper,8)+tag(238,34,k?'输入编号':'输入展品名',189)+pill(238,62,k?'A0'+q:'？',185))+
      r(4,i=>{
        const active=ready&&indexes[i]===q;
        return tap(0,indexes[i],b(11+i*86,98,80,59,active?gold:paper,6,active?ochre:teal,1.4)+
          tag(51+i*86,119,h?'A0'+indexes[i]:'—',73,navy,14)+tag(51+i*86,145,h?desks[i]+' 桌':'—',72,ink,16));
      })+pill(180,180,label,257,ready&&found.length===1?jade:navy),
      '只按纸样印出的线索试用，不能替同伴补上他没有的信息。',label+'。能按手持卡上的字段查询，还要确认编号和桌号对应唯一。两张卡共用一个号会让另一个编号失去匹配。'];
  });
  make(46,'insert','卡片会卡在上框吗','让卡片从袋口上方放进去。比较上下两条边。只改变上框高度，再拿同一张卡复测。袋子封口前还要核对宽度和插入方向。',[
    R('卡长',4,10,8,'格'),R('上框离袋口',5,11,7,'格'),R('试插',0,100,35,'%',5),C('袋口',['开放','已封'])
  ],([size,h,k,closed],show)=>{
    const fit=size<=h,ok=fit&&!closed,y=116-size*9+(ok?68*k/100:0),x=fit?116:9;
    const art=bg()+b(96,10,168,184,'#cfb396',5)+b(104,116-9*h,152,9*h,ivory,1)+
      b(96,104-9*h,168,12,ochre,3)+
      drag(1,at(268,110-9*h,p('M0 0L14 -8V8Z',gold,ink,1.4)+tag(34,4,h+' 格',52)),-9,true)+
      drag(2,at(x,y,b(0,0,fit?128:78,size*9,sky,6,navy,1.6)+tag(fit?64:39,21,size+' 格',70,ink,15)+
        r(2,i=>l(12,28+5*i,fit?111:63,28+5*i,teal,1.6))),.68,true)+
      b(104,116,152,70,'#19776eaa',3,jade,2)+l(104,116,256,116,closed?red:jade,closed?6:2)+
      tag(180,166,closed?'封边':'插袋',95,paper,16)+l(313,103,313,174,teal,3)+grip(313,103+.71*k,2,.71,true);
    return [art,fit?(closed?'袋口已经封住。':'上框与卡片间还余 '+(h-size)+' 格。'):'卡片无法进入上框与袋口间，暂放在左侧。',
      !fit?'上框至少再提高 '+(size-h)+' 格，再用原卡复测。':closed?'即使上框高度足够，封死袋口也不能放入。':'图中竖直试插可行，实物还要复查宽度和松紧。'];
  });
  make(47,'direction','转过展牌检查指向','归还台固定在右边。用两次试用保持展牌地点和任务相同，只转第二版箭头。再改变地点，检查比较中又多了什么变化。',[
    C('第二版',['左转','直行','右转']),C('试用地点',['同一处','改位置']),R('行走进度',0,100,65,'%',5)
  ],([k,h,v],show)=>{
    const stage=(x,i)=>{
      const cx=x+83+(i&&h?20:0),j=i?k:0,s=Math.max(v-50,0)/50,dir=[180,-90,0][j];
      return b(x,7,167,144,mint,8)+l(cx,28,cx,136,paper,22)+l(x+20,73,x+146,73,paper,22)+
        b(x+126,45,36,53,navy,4)+tag(x+144,66,'归',30,paper,13)+tag(x+144,85,'还',30,paper,13)+
        at(cx,73,arrow(0,0,32,dir,ochre))+person(cx+(j===0?x+20-cx:j===2?x+125-cx:0)*s,136-1.26*Math.min(v,50)-(j===1?36*s:0),coral,.61)+
        tag(x+46,31,i?'复测':'初测',75,navy);
    };
    return [bg()+stage(8,0)+tap(0,(k+1)%3,stage(185,1))+bar(2,v,0,100,177),
      '模拟试用者沿箭头行走。'+(h?'第二版改动了路口位置。':'两次从同一位置出发。'),
      (k===2?'第二版指向归还台。':'第二版也没有指向归还台。')+(h?'位置也变了，不能把结果差别只归给箭头。':'还应让同伴独立试走，记录是否找对。')];
  });
  make(48,'lost','失物台怎样缩小范围','左边是口述线索，右边是待查物品。逐项补充颜色、形状和标记，点候选物查看登记卡。没有唯一结果时保留待核。',[
    C('颜色',['没说颜色','蓝色','红色'],1),C('物品',['没说类别','袋子','杯子']),C('标记',['没说标记','圆点','方片']),R('选中',1,4,1,'号')
  ],([a,u,h,v],show)=>{
    const data=[[1,1,1],[2,1,2],[1,2,1],[1,1,2]],opts=[a,u,h],ids=data.map((item,i)=>item.every((t,j)=>!opts[j]||opts[j]===t)?i+1:0).filter(Boolean);
    const labels=[['颜色？','蓝色','红色'],['类别？','袋子','杯子'],['标记？','圆点','方片']];
    return [bg()+r(3,i=>tap(i,(opts[i]+1)%3,pill(54,38+i*53,labels[i][opts[i]],96,opts[i]?navy:teal)))+
      r(4,i=>{
        const [c,f,m]=data[i],color=c===1?blue:coral,match=ids.includes(i+1);
        return tap(3,i+1,at(173+i%2*118,46+Math.floor(i/2)*79,b(-55,-37,109,73,match?paper:'#c4d6d9',6,i+1===v?ochre:teal,i+1===v?3:1)+
          (f===1?p('M-35-10V-21Q-20-35-6-21V-10','none',ink,3)+b(-43,-11,48,36,color,6):
            b(-33,-23,27,48,color,5)+b(-31,-27,23,6,ink,2))+
          (m===1?d(-20,3,5,gold):b(-25,-2,10,10,gold,1))+
          tag(28,-6,i+1+' 号',41)+tag(28,17,match?'相符':'排除',45,match?jade:red,13)));
      })+bar(3,v,1,4,180),
      '找到 '+ids.length+' 个候选。所选登记卡 '+labels.map((z,i)=>z[data[v-1][i]]).join('、')+'。',
      ids.length===1?'目前只剩 '+ids[0]+' 号。仍需按岗位流程进一步核实再交接。':ids.length?'有多个候选，先请对方补充能区分的细节。':'线索与现有登记不符，检查是否记错或漏登。'];
  });
  return labs;
})();
