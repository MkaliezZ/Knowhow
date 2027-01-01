// Companion models for graded variants in English and art. Diagrams use local,
// hypothetical observations. Earlier exercises are independent of these controls.
const variants881Labs=(()=>{
  const {labs,lab,choose:C,range:R,rect:b,dot:d,line:l,txt:t,path:p,place:at,repeat:r,tap,grip,drag,chip,person,tree,ink,jade,teal,mint,blue,sky,gold,ochre,orange,coral,paper,ivory}=projectLabKit('english880');
  const ocean='#193f56',olive='#678c41',clay='#b15235',water='#69bbd2',snow='#f1f6f7',forest='#126a5a',purple='#70477d',shadow='#c9dddc',mist='#f6f5ec';
  const fmt=(n,k=1)=>Number(n.toFixed(k)),circle=Math.PI*2;
  const field=(c=snow)=>b(0,0,360,200,c,0);
  const oval=(x,y,u,v,c,s='none',w=1)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+u+'" ry="'+v+'" fill="'+c+'" stroke="'+s+'" stroke-width="'+w+'"/>';
  const tag=(x,y,w,str,c=jade,fg=paper)=>b(x-w/2,y-13,w,26,c,7)+t(x,y+5,str,fg,14);
  const track=(i,v,lo,hi,L=26,U=334,y=178)=>{
    const size=(U-L)/(hi-lo),x=L+(v-lo)*size;
    return l(L,y,U,y,'#bacfd0',6)+l(L,y,x,y,teal,6)+grip(x,y,i,size);
  };
  const arrow=(x,y,u,v,c=blue,w=2)=>l(x,y,u,v,c,w)+at(u,v,p('M2 0L-8 -5V5Z',c),1,Math.atan2(v-y,u-x)*360/circle);
  const toggle=(i,n,labels,y=176,base=0)=>r(labels.length,j=>{
    const w=344/labels.length;return tap(i,j+base,chip(8+w*(j+.5),y,w-6,labels[j],n===j));
  });
  const add=(id,title,prompt,controls,draw)=>{
    lab(id,title,'variant-881-'+id,prompt,controls,'说明判断依据',draw);
    if(id.startsWith('english.')&&!id.startsWith('english.spoken-intonation'))englishPlayback880(labs[id],controls[0]);
  };
  const paperCard=(x,y,w,h,fill=paper,stroke='none')=>b(x,y,w,h,fill,7,stroke,1.4);
  const thin=(x,y,str,c=ink,s=13)=>t(x,y,str,c,s);
  const pathline=(points,c=jade,w=2.7)=>points.slice(1).map(([x,y],i)=>l(...points[i],x,y,c,w)).join('');
  const indexRow=(list,curr,y=128)=>r(list.length,j=>{
    const size=316/list.length,x=22+(j+.5)*size;
    return tag(x,y,size-6,list[j],curr===j?gold:paper,ink);
  });
  const badge=(x,y,txt,c=jade,fg=paper)=>d(x,y,15,c)+thin(x,y+5,txt,fg,15);
  const book=(x,y,c)=>at(x,y,b(-22,-15,44,30,c,4)+b(-18,-10,40,19,mist,2)+l(-15,13,-15,-13,blue,2));
  const plant=(x,y,wet)=>at(x,y,p('M-18 -2L-14 19H14L18 -2Z',ochre)+b(-21,-6,42,8,orange,2)+
    l(0,-5,0,-31,jade,3)+p('M0 -15Q-18 -12 -19 -31Q-3 -31 0 -15M0 -23Q18 -19 20 -38Q3 -37 0 -23',olive)+
    (wet?d(8,-8,3,water)+d(-12,-11,3,water)+d(-7,-18,2,blue):''));
  const soundCards=(tokens,n,piece,offset=1)=>{
    const size=330/tokens.length;
    return tokens.map((word,j)=>{
      const x=15+size*(j+.5),active=n===j+offset;
      return tap(0,j+offset,paperCard(x-size/2+3,18,size-6,61,active?mint:paper,active?teal:shadow)+
        t(x,48,word,active?jade:ink,18)+l(x-14,65,x+14,65,piece(j)?teal:shadow,3));
    }).join('');
  };
  const letters=(word,mark,atPos=0,y=120)=>{
    const start=180-18*(word.length-1);
    return r(word.length,i=>b(start+i*36-16,y-20,32,40,i>=atPos&&i<atPos+mark?gold:sky,6)+
      t(start+i*36,y+7,word[i],ink,21));
  };
  add('english.match-spoken-letter-names-to-written-symbols@english/en-comp-2025/620','听到改口时哪一格要换','逐个听字母名。黄色框跟着声音向右走，收到更正时回到指定的格子。用“听英文”核对当前项。',
    [R('第几条口令',1,6,3),C('更正位置',['第二格','第四格'])],([n,k])=>{
      const a=['M','B','G','D','T'],j=k?3:1,now=n===6?j:n-1;
      if(n===6)a[j]='P';
      const fig=field()+r(5,i=>{
        const x=49+65*i;
        return tap(0,i+1,thin(x,32,i+1)+paperCard(x-28,44,56,65,i===now?gold:paper)+t(x,87,i<n?a[i]:'·',ink,28));
      })+(n===6?arrow(180,145,49+j*65,116,clay,3):thin(180,140,'听到一个字母，填入一格'))+track(0,n,1,6);
      return [fig,(n===6?'Change number '+(j+1)+' to P.':a[now]+'.')+'\n当前记录为 '+a.slice(0,n).join(' ')+'。',
        '听到 change 后，先听编号，再听替换用的字母。已经确认的其他格保留。原题下方另有独立录音。'];
    });
  add('english.first-sound-letter-not-letter-name@english/en-comp-2025/621','开头听起来都像哪一个词','点单词卡，听完整的词。切换目标音，比较开头相同但首字母不同的例子。',
    [R('第几张卡',1,4,1),C('参照',['kite','sun'])],([n,k])=>{
      const a=['cat','key','city','sock'],word=a[n-1],same=i=>Boolean(k)===(i>1);
      const fig=field()+soundCards(a,n,same)+letters(word,1)+track(0,n,1,4);
      return [fig,(k?'Sun. ':'Kite. ')+word+'.\n'+(same(n-1)?'开头相同。':'开头不同。')+'下划线标出同组。',
        'cat 和 key 都以 /k/ 起音，city 和 sock 都以 /s/ 起音。首字母相同也要核对实际读音。'];
    });
  add('english.compare-vowel-letter-pairs-ee-oa-ou-in-known-words@english/en-comp-2025/622','相同的两个字母总是一个音吗','点词卡听读，拖动下方指针换词。关注黄色字母组合，再找与它同音的熟词。',
    [R('词卡',1,4,1),C('对照组',['ee 和 oa','两种 ou'])],([n,k])=>{
      const a=k?['loud','out','soup','group']:['tree','feet','boat','road'],word=a[n-1],cut=k?'ou':n<=2?'ee':'oa';
      const fig=field()+soundCards(a,n,i=>Math.floor(i/2)===Math.floor((n-1)/2))+letters(word,2,word.indexOf(cut))+track(0,n,1,4);
      return [fig,word+'. '+a[(n-1)^1]+'.\n标线连接同组词，黄色是 '+cut+'。',
        k?'loud 和 out 里的 ou 读 /aʊ/，soup 和 group 里读 /uː/。':'在这四个例词中，ee 和 oa 分别对应两组不同的元音。可用范读检验其他词。'];
    });
  add('english.digraph-sh-ch-th@english/en-comp-2025/623','两个字母拼出的开头','点词卡，先看黄色拼写，再按听到的开头找同伴。比较两种 th。',
    [R('词卡',1,4,2),C('对照组',['sh 与 ch','两种 th'])],([n,k])=>{
      const a=k?['thin','thick','this','that']:['ship','shell','chair','chick'],word=a[n-1],group=n>2?1:0;
      const sound=(k?['θ','ð']:['ʃ','tʃ'])[group];
      return [field()+soundCards(a,n,i=>Math.floor(i/2)===group)+letters(word,2)+track(0,n,1,4),
        word+'. '+a[(n-1)^1]+'.\n两个词都从 /'+sound+'/ 开始。',
        k?'比较 th 起音时的振动。this、that 起音时声带振动。':'在这组词里，sh 和 ch 各用两个字母表示一个辅音。'];
    });
  add('english.keep-each-consonant-in-common-starting-clusters@english/en-comp-2025/624','听清靠在一起的辅音','点一个词听连读。换到另一排看第二个辅音怎样改变，留意中间有没有多加元音。',
    [R('词卡',1,4,2),C('对照组',['有无 s','换第二个音'])],([n,k])=>{
      const a=k?['play','pray','blue','brown']:['top','stop','pin','spin'],word=a[n-1],
        tw=k||!(n%2),sounds=(k?['p l','p r','b l','b r']:['t','s t','p','s p'])[n-1].split(' ');
      return [field()+soundCards(a,n,i=>Math.floor(i/2)===Math.floor((n-1)/2))+letters(word,tw?2:1)+track(0,n,1,4),
        word+'. '+a[(n-1)^1]+'.\n开头有 '+sounds.length+' 个辅音，按顺序为 /'+sounds.join('/、/')+'/。',
        '先听整词，再跟读。相邻辅音连续发出，留心每个音在开头的位置。'];
    });
  add('english.spoken-intonation-and-context-check-or-confirm@english/en-comp-2025/628','同一句话传递的态度','点下方情境，沿横轴看句尾音高。按前文判断听者该回答时间，还是确认收到。再听原题录音。',
    [C('前文',['没听清','有人问时间']),C('音高走势',['上扬','下降'])],([n,k])=>{
      const pts=[[48,91],[117,97],[205,86],[302,k?135:61]];
      return [field()+t(180,26,n?'When is the show?':'Sorry, I missed that.',ink,17)+
        pathline(pts,k?blue:jade)+pts.map(([x,y],i)=>tap(1,1-k,d(x,y,5,i===3?clay:teal)+thin(x,y-13,['At','half','past','nine.'][i]))).join('')+
        toggle(0,n,['没听清','有人问时间']),
        (n===k?(n?'结合问句，像在给出时间。':'结合没听清的前文，像在求证时间。'):'语气和常见情境不完全吻合。对方也可能在犹豫，继续听下一句。'),
        '示意线只表示音高变化方向。升调或降调都要结合语境，不能仅凭箭头确定意图。'];
    });
  const bubble=(x,y,str,right=false,c=paper)=>at(x,y,
    b(-134,-17,268,34,c,12)+p(right?'M116 10L143 15L129 2Z':'M-116 10L-143 15L-129 2Z',c)+t(0,5,str,ink,15));
  add('english.use-dialogue-context-to-identify-indirect-intention@english/en-comp-2025/632','一句回答能确认到哪一步','点下方回话片段，先判断邀请是否已经被接受，再点选下一句追问。',
    [C('回答',['还有课','提出改期','接受邀请']),C('接话',['确认是否能来','说到时见'])],([n,k])=>{
      const reply=['I have a class then.','How about Sunday?','Sure, I can come.'][n],ask=k?'See you then!':'Can you make it on Saturday?';
      const fig=field()+bubble(154,28,'Join us on Saturday?')+bubble(205,80,reply,true,mint)+tap(1,1-k,bubble(154,132,ask,false,gold))+toggle(0,n,['还有课','提出改期','接受邀请']);
      return [fig,'Join us on Saturday? '+reply+' '+ask+'\n'+['提到了冲突，尚未答应。','对方建议改到周日。','周六的邀请已经得到确认。'][n],
        ['有安排不一定是拒绝，可以再确认能否参加。','先确认双方周日是否有空，再定时间。','明确答应后可以说到时见。'][n]];
    });
  const clock=(x,y,h,m,c=teal)=>at(x,y,d(0,0,29,paper,c,2)+r(12,i=>at(0,0,l(0,-26,0,-24,ink,1.5),1,i*30))+
    at(0,0,l(0,0,0,-14,ink,4),1,(h+m/60)*30)+at(0,0,l(0,0,0,-22,clay,2),1,m*6)+d(0,0,3,c));
  add('english.listen-to-chores-dialogues-and-keep-the-time-frame@english/en-comp-2025/650','听到任务后放到哪个时间','点三面钟依次听，换约定时间。哪一项说的是习惯，哪一项正在发生？',
    [R('对话片段',1,3,2),C('约定时刻',['下午五点','下午六点半'])],([n,k])=>{
      const when=k?'six thirty':'five',parts=['I often wash the car at ten.','I am cleaning my room now.','Let us meet at '+when+'.'];
      const fig=field()+r(3,i=>tap(0,i+1,at(63+117*i,76,
        paperCard(-51,-66,102,135,i===n-1?mint:paper,i===n-1?jade:shadow)+
        t(0,-44,['平时','此刻','稍后'][i])+clock(0,-3,[10,15,k?18:17][i],i===2&&k?30:0)+thin(0,48,['wash','clean','meet'][i]))))+track(0,n,1,3);
      return [fig,parts[n-1]+'\n'+['often 表示经常。','图示现在是下午三点。','邀约已调到下午 '+(k?'6:30。':'5:00。')][n-1],
        '按 often、now 和 let us 区分习惯、眼前的动作和建议。换约定时刻时，前两条不跟着变。'];
    });
  add('english.incident-timeline-integrate-alert-and-observation-sources@english/en-comp-2025/656','河岸消息里的两个时间','点卡片听一条消息。改报时延迟，看亲见时刻和消息发布时刻能否互换。',
    [C('消息',['预告','亲见','转述']),R('转发间隔',5,35,15,'分钟',5)],([n,k])=>{
      const stamp=m=>'3:'+String(m).padStart(2,'0'),points=[0,10,10+k],x=m=>24+m*6.7;
      const fig=field()+l(22,85,340,85,shadow,8)+
        r(3,i=>{
          const q=x(points[i]),top=i!==1,y=top?36:131,c=i===n?jade:ocean;
          return tap(0,i,l(q,85,q,y,c,2)+d(q,85,7,i===n?orange:c)+tag(Math.min(319,Math.max(q,42)),y,72,stamp(points[i]),i===n?gold:paper,ink));
        })+toggle(0,n,['预告','亲见','转述']);
      return [fig,['At three, the radio said the river might rise.','At three ten, I saw water cover the path.',
        'At three '+(10+k)+', Jo told me what Sam saw at three ten.'][n]+'\n'+
        ['预告说水位可能上涨。','记录者当时亲眼看到水漫过小路。','转述时是 '+stamp(10+k)+'，描述的是 '+stamp(10)+' 的观察。'][n],
        '预告、现场记录和稍后转述的证据不同。把消息转发推迟，不改变亲见时刻。'];
    });
  add('english.leave-and-relay-an-english-phone-message-with-confirmed-fields@english/en-comp-2025/662','电话改口后重写留言条','逐段回放新增信息。把最后的更正改为地点或时间，核对哪一格要重写。',
    [R('听到第几段',1,4,3),C('更正',['换地点','改时间'])],([n,k])=>{
      const labels=['Time','Place','Bring'],words=[n===4&&k?'Sat 4:00':'Sat 2:00',n===4&&!k?'Art room':'Hall','Paper'],
        pic=r(3,i=>tap(0,i+1,paperCard(24,10+49*i,312,43,n===4&&k===1-i?gold:paper)+t(77,37+49*i,labels[i],jade,15)+
          t(223,37+49*i,n>i?words[i]:'···',ink,18)));
      return [field()+pic+track(0,n,1,4),['Meet on Saturday at two.','We will meet in the hall.','Please bring paper.',
        k?'Sorry, make that four o’clock.':'Sorry, meet in the art room instead.'][n-1]+'\n'+(n===4?'只改写 '+labels[1-k]+' 这一栏。':'听到哪一项就先记哪一项。'),
        '复述时读回日期、时间、地点、准备物品，并请对方确认最后改动的内容。'];
    });
  add('english.irregular-verb-forms-in-three-positions@english/en-comp-2025/390','句子留出的动词位置','点句子框听例句，换动词，再对照三个位置里的拼写。',
    [C('句子',['can','yesterday','has']),C('动词',['write','take','cut'])],([n,k])=>{
      const a=[['write','wrote','written'],['take','took','taken'],['cut','cut','cut']][k],name=['a note','a photo','the paper'][k],
        start=['Jo can','Jo','Jo has'][n],end=name+(n===1?' yesterday.':'.');
      return [field()+t(180,32,start,teal,18)+tag(180,72,128,a[n],gold,ink)+t(180,129,end,ink,17)+toggle(0,n,a),
        start+' '+a[n]+' '+end+'\n'+['can 后用原形。','叙述昨天完成的动作，用过去式。','has 后用过去分词。'][n],
        k===2?'三个位置恰好同形，可以通过前面的词和时间线索辨认功能。':'句子结构决定哪一栏适用，拼写变化可以帮助核对。'];
    });
  const kid=(x,y,c,gaze=1,arm=0)=>at(x,y,
    b(-17,-5,34,49,c,13)+l(-8,37,-10,61,ocean,7)+l(8,37,10,61,ocean,7)+
    l(-14,9,-23,29,c,7)+l(14,9,26,18-arm*33,c,7)+d(26,18-arm*33,5,'#f1bd98')+
    d(0,-18,20,'#f1bd98')+p('M-21 -12Q-25 -43 4 -40Q21 -39 22 -22Q1 -22 -9 -28Z',ocean)+d(8,-16,2,ocean),1,0)
      .replace('scale(1)','scale('+gaze+' 1)');
  add('english.greeting-versus-leave-taking@english/en-comp-2025/489','校门口的两句英语','点时段看小伙伴的行动方向，再替第二个人选一句回应。',
    [C('时段',['上学','放学']),C('回应',['早上好','明天见'])],([n,k])=>{
      const sign=k?'See you tomorrow!':'Good morning!';
      const fig=field(sky)+b(0,137,360,63,mint,0)+b(149,12,62,128,ivory,1)+b(159,38,42,102,jade,1)+t(180,30,'School',ink,14)+
        kid(68,78,blue,n?-1:1,1)+kid(292,78,clay,n?1:-1,1)+
        arrow(n?141:107,89,n?107:141,89,jade,4)+arrow(n?219:253,89,n?253:219,89,jade,4)+toggle(0,n,['上学','放学']);
      return [fig,(n?'Goodbye! ':'Good morning! ')+sign+'\n'+(n===k?'这句接得上。':'再看一眼人物走向，试试另一句。'),
        '刚见面适合互相问好，将要分开时可以约定下次见面的时间。'];
    });
  add('english.picture-title-make-and-test-prediction@english/en-comp-2025/493','翻到下一页验证猜想','看封面选一个猜想，翻到下一页。再换一个结尾，看哪句能证实你的猜想。',
    [C('阅读进度',['看封面','翻一页']),C('猜想',['借书','还书']),C('续文',['借出','归还'])],([n,k,j])=>{
      const line=j?'I return it.':'I borrow a book.';
      const fig=field(mist)+paperCard(44,7,272,145,paper,shadow)+t(180,31,'A Library Visit',jade,18)+
        kid(91,81,teal)+b(220,52,79,83,ochre,6)+r(3,i=>b(226,59+25*i,67,18,mist,1)+r(7,a=>b(230+8*a,62+25*i,6,15,[clay,blue,olive][(a+i)%3],1)))+
        book(158,91,gold)+(n?arrow(j?125:203,60,j?203:125,60,teal,3)+thin(168,139,line,ink,11):'')+toggle(0,n,['看封面','翻一页']);
      return [fig,(n?line:'A Library Visit.')+'\n'+(!n?'书和书架支持图书馆这个话题，方向还不明确。':j===k?'文字支持这次猜想。':'文字指向另一种行动，修正原来的猜想。'),
        '先找图文共有的线索，读到 borrow 或 return 才能判断书的去向。'];
    });
  add('english.tell-sharing-helping-and-listening-apart@english/en-comp-2025/599','一盒画笔和两个人','点场景切换动作。替穿蓝衣服的同学选一句话，听一听是否符合图里的细节。',
    [C('场景',['一起用','帮忙捡','听朋友讲']),C('短句',['We can share.','Let me help.','I am listening.'])],([n,k])=>{
      const pen=(x,y,c,angle)=>at(x,y,b(-3,-15,6,30,c,1)+p('M-3 -15L0 -23L3 -15Z',ink),1,angle);
      const action=[b(144,92,72,25,ivory,3,ochre)+r(6,j=>pen(153+j*11,85,[clay,teal,blue][j%3],0))+arrow(169,61,140,61)+arrow(191,61,220,61),
        pen(210,136,clay,82)+pen(174,123,orange,28)+arrow(155,110,131,72,blue),
        paperCard(132,33,96,42,paper,shadow)+p('M213 70L232 80L226 58Z',paper)+r(3,j=>d(165+15*j,53,4,teal))][n];
      return [field()+kid(96,n===1?89:78,blue)+kid(264,78,clay,-1,n===2?1:0)+action+toggle(0,n,['一起用','帮忙捡','听朋友讲']),
        ['We can share.','Let me help.','I am listening.'][k]+'\n'+(n===k?'符合当前动作。':'再找一找谁在做什么。'),
        ['同一盒画笔可以轮流用。','画笔掉了，蓝衣同学主动来帮忙。','同伴在讲，蓝衣同学用简短回应表示在听。'][n]];
    });
  // Two inks on separate plates. The crosshair and the second pass share
  // the same offsets. Keep the display a diagram instead of simulating CMYK.
  const cross=(x,y,c)=>l(x-7,y,x+7,y,c,1.7)+l(x,y-7,x,y+7,c,1.7);
  add('arts.register-layers-and-troubleshoot-a-color-print@arts.register-layers-and-troubleshoot-a-color-print.q1','套印纸上的两对十字','拖动橙色版的横向手柄，调整纵向偏移。先看角上的对版标记，再看花心和花瓣。',
    [R('横向偏移',-12,12,8,'格'),R('纵向偏移',-8,8,-4,'格'),C('印色',['第一版','两版'],1)],([x,y,k])=>{
      const dx=x*2,dy=y*2,petals=r(8,i=>at(0,0,oval(0,-35,11,19,jade),1,i*45));
      const marks=c=>cross(62,46,c)+cross(285,120,c);
      const fig=field(mist)+b(22,9,302,144,paper,2)+marks(jade)+at(172,80,petals+d(0,0,17,sky))+
        (k?at(dx,dy,marks(clay)+d(172,80,16,orange)+r(8,i=>at(172,80,d(0,-52,3,clay),1,i*45))):'')+
        track(0,x,-12,12,27,288,176)+l(338,26,338,150,shadow,5)+grip(338,88+y*7.75,1,7.75,true);
      return [fig,k?(x||y?'两版错位，橙版向'+(x<0?'左':'右')+' '+Math.abs(x)+' 格，向'+(y<0?'上':'下')+' '+Math.abs(y)+' 格。':'两对十字重合。花心落在正中。'):'只印了底色，第二版暂时不可见。',
        '同向等距的偏移可以平移修正。若两个标记的错位方向不同，还要查转角或纸张伸缩。'];
    });
  add('arts.plan-warm-and-cool-color-dominance-for-visual-intent@arts.plan-warm-and-cool-color-dominance-for-visual-intent.q1','只换背景和点色的面积','点配色，拖动太阳的半径，比较哪种颜色占的画面面积最大。锁定一张再并排观察。',
    [C('底色',['暖橙','冷蓝']),R('太阳半径',6,54,18,'格',2)],([n,k])=>{
      const c=n?['#16436b','#367dab','#71b6be','#ffb144']:['#a14334','#df6333','#efaf56','#1e639d'];
      const fig=field(mist)+b(19,9,322,145,c[2],1)+d(217,69,k,c[3])+
        p('M19 114Q61 46 132 99T283 110L341 67V154H19Z',c[1])+p('M19 106Q84 160 167 133T341 96V154H19Z',c[0])+
        tap(0,1-n,tag(81,38,94,'换主调',paper,c[0]))+track(1,k,6,54);
      return [fig,(n?'冷色':'暖色')+'占主调。圆面若完全露出，约占画框 '+fmt(Math.PI*k*k/322/145*100)+'%。',
        '色相与面积一起影响对比。山丘可能遮住部分圆面，画面里实际露出的点色会更少。'];
    });
  const triangle=[[56,124],[178,34],[305,124]];
  const weave=[[60,131],[138,118],[209,94],[166,69],[197,45],[286,21]];
  const outline=(points,n,c)=>pathline(points.slice(0,n),c,3);
  const ring=(x,y,hue)=>d(x,y,14,hue)+d(x,y,6,ivory);
  add('arts.compare-circular-s-shaped-and-triangular-compositions@arts.compare-circular-s-shaped-and-triangular-compositions.q1','试画六个形体之间的动线','点画面中的圆片，逐段连出一条可能的观察路径。换布局后，圆片个数和大小保持不变。',
    [R('连到第几片',1,6,4),C('布局',['曲折','斜排','围成圈'])],([n,k])=>{
      const pts=k===0?weave:k===1?weave.map((_,i)=>[43+55*i,135-22*i]):
        weave.map((_,i)=>[180-105*Math.cos((i-1)*circle/6),78-54*Math.sin((i-1)*circle/6)]);
      return [field(mist)+outline(pts,n,jade)+pts.map(([x,y],i)=>tap(0,i+1,ring(x,y,n>i?clay:shadow))).join('')+track(0,n,1,6),
        '已连 '+(n-1)+' 段。'+['经过中部时转向。','沿同一方向延伸。','顺着外围绕行。'][k],
        '试着从不同形体开始看。这里连出的是一种可能的观看顺序，实际目光也受色彩和细节影响。'];
    });
  const face=(points,c)=>p('M'+points.map(q=>q.join(' ')).join('L')+'Z',c,ink,1.4);
  // Pinhole projection with two families of horizontal world directions.
  add('arts.differentiate-one-point-and-two-point-cube-perspective@arts.differentiate-one-point-and-two-point-cube-perspective.pep-art-p47-2c07b-basic','从正面转到角部','在同一视平线上比较两种朝向。点楼房开关辅助线，查每组退行边汇在哪里。',
    [C('朝向',['正面','朝向角部']),C('作图',['轮廓','延长线'],1),R('视平线向下',0,32,12,'格',2)],([n,k,h])=>{
      const c=n?Math.SQRT1_2:1,s=n?Math.SQRT1_2:0,hz=52+h,f=117,
        project=(x,y,z)=>[180+f*(x*c-z*s)/(3.2+x*s+z*c),hz+y*f/(3.2+x*s+z*c)];
      const pt=(i,y)=>project(i===2?1:-1,y,i===0?1:-1);
      const wall=i=>[pt(i,-.63),pt(i+1,-.63),pt(i+1,1.03),pt(i,1.03)];
      const left=180-f*s/c,right=n?180+f*c/s:180;
      const rays=(x,i,color)=>[-.63,1.03].map(y=>l(...pt(i,y),x,hz,color,1.8)).join('')+d(x,hz,5,color);
      const fig=field(sky)+b(0,hz,360,200-hz,mist,0)+l(13,hz,347,hz,blue,1.4,'5 4')+
        tap(1,1-k,(n?face(wall(0),'#88c4bd'):'')+face(wall(1),'#f6dab0')+(k?
          rays(left,1,jade)+rays(right,n?1:2,n?clay:jade)+(!n?face([pt(0,-.63),project(1,-.63,1),project(1,1.03,1),pt(0,1.03)],'none'):'') :''))+
        toggle(0,n,['正面','朝向角部']);
      return [fig,(n?'两组水平边分别趋向左右两个点。':'正面水平边保持平行，向后的一组边趋向中央一点。')+(k&&!n?'内部小框表示被挡住的后面。':''),
        '相机保持水平。在这个模型里，移动画框使视平线上下平移，灭点仍在视平线上，竖直方向保持平行。'];
    });
  add('arts.choose-print-matrices-and-check-layer-quality-before-export@arts.choose-print-matrices-and-check-layer-quality-before-export.q1','比较两块版材对细节的保留','在两边放同一组细线。逐格增加间距，找到每块版材第一次分清线条的位置。',
    [R('线条间距',1,7,3,'格'),C('视图',['版面图','模拟印样'],1)],([n,k])=>{
      const draw=i=>{
        const x=92+176*i,thick=k?(i?2:5):1;
        return tap(1,1-k,paperCard(x-80,10,160,137,mist,shadow)+thin(x,34,i?'细纹版':'宽纹版')+
          r(7,j=>l(x+3*(j-3)*n,57,x+3*(j-3)*n,119,i?blue:jade,3*thick)));
      };
      return [field()+draw(0)+draw(1)+track(0,n,1,7),'线距 '+n+' 格，印样中'+(n>5?'两边均能留白。':n>2?'细纹版能留白。':'印样两边都会连片。'),
        '本例把两种印样线宽设成 5 格和 2 格。实际效果须在课堂允许的条件下固定纸张、着色和压力后试印。'];
    });
  add('arts.evaluate-hue-lightness-and-chroma-in-separate-swatches@arts.evaluate-hue-lightness-and-chroma-in-separate-swatches.q1','三张色样只改变哪一项','选择要改变的通道，拖动幅度，比较两侧色样与正中的参照。',
    [C('通道',['色相','饱和度','亮度']),R('改动量',0,36,24,'',3)],([n,k])=>{
      const units=['°','%','%'],names=['H','S','L'];
      const fig=field('#e4e6e9')+r(3,i=>{
        const a=[209,58,53],x=66+114*i;a[n]+=k*(i-1);
        const cl='hsl('+a[0]+', '+a[1]+'%, '+a[2]+'%)';
        return tap(0,(n+1)%3,paperCard(x-52,12,104,137,paper)+b(x-46,18,92,88,cl,3)+
          t(x,132,names[n]+' '+a[n]+units[n],ink,16));
      })+track(1,k,0,36);
      return [fig,'参照 HSL 为 209°、58%、53%。两侧只改 '+names[n]+'，各差 '+k+units[n]+'。',
        '这是屏幕 HSL 通道的比较。即使 L 值相同，人眼感到的明暗也会随色相和饱和度改变。'];
    });
  const vase=(x,y,w,h,c)=>at(x,y,oval(0,0,w*.68,4,shadow)+
    p('M'+(-w*.45)+' 0Q'+(-w*1.3)+' '+(-h*.48)+' '+(-w*.4)+' '+(-h*.72)+'V'+(-h)+'H'+(w*.4)+'V'+(-h*.72)+'Q'+(w*1.3)+' '+(-h*.48)+' '+(w*.45)+' 0Z',c)+oval(0,-h,w*.4,3,ocean));
  const skeleton=(a,b,c)=>pathline([a,b,c,a],ink,1.8)+[a,b,c].map(([x,y])=>d(x,y,4,ink)).join('');
  add('arts.compare-compositions-by-path-weight-and-focal-changes@arts.compare-compositions-by-path-weight-and-focal-changes.r769-p19-basic','让高瓶在两只矮杯之间移动','拖动高瓶，观察它向底边的投影。点画面开关轮廓线，看视觉重心怎样改变。',
    [R('高瓶位置',0,16,8,'格'),R('底边半宽',4,7,6,'格'),C('辅助线',['收起','展开'],1)],([n,k,h])=>{
      const x=44+17*n,u=180-17*k,v=180+17*k;
      const fig=field(mist)+b(0,105,360,95,'#efe1b8',0)+tap(2,1-h,
        vase(x,117,38,91,jade)+vase(u,145,31,39,clay)+vase(v,145,31,39,blue)+
        (h?skeleton([u,130],[x,26],[v,130])+l(x,28,x,130,olive,1.6,'4 4')+d(x,130,4,olive):''))+track(0,n,0,16,44,316);
      return [fig,'顶点距中线 '+Math.abs(n-8)+' 格。'+(x<u||x>v?'投影已落到底边外侧。':x===u||x===v?'投影正对端点。':'投影在底边内。'),
        '在保持器物大小和颜色时比较对称与偏移。真实观感也受明暗与留白影响。'];
    });
  add('arts.compare-compositions-by-path-weight-and-focal-changes@arts.compare-compositions-by-path-weight-and-focal-changes.q1','三点何时排成一条线','拖起中间形体，切换三点标记。观察从横排变到有明显三角形的过程。',
    [R('中点抬高',0,9,4,'格'),C('标记',['只看形体','连中心'],1)],([n,k])=>{
      const y=119-10*n;
      const fig=field(mist)+r(10,i=>l(32,119-10*i,328,119-10*i,shadow,1))+
        tap(1,1-k,d(61,119,24,orange)+d(299,119,24,olive)+d(180,y,26,blue)+(k?skeleton([61,119],[180,y],[299,119]):''))+track(0,n,0,9);
      return [fig,n?'中间形体比底边高 '+n+' 格。':'三个中心落在同一横线上。',
        '三点不共线就能围出三角形。中点离底边很近时，画面仍可能给人横排的印象。'];
    });
  add('arts.construct-cylinder-ellipses-along-a-shared-perspective-axis@arts.construct-cylinder-ellipses-along-a-shared-perspective-axis.q1','转动圆筒看杯口','从与杯口齐平的一侧看，再把杯口转向观察者。点圆筒显示两条轴，测量短轴和长轴的比。',
    [R('转角',0,90,30,'°',5),C('剖析',['外观','显示轴线'],1)],([n,k])=>{
      const a=circle*n/360,s=Math.sin(a),h=44*Math.cos(a),v=57*s,top=83-h,bot=83+h;
      const fig=field()+tap(1,1-k,
        oval(180,bot,57,v,'#549a9d',jade,2)+b(123,top,114,h*2,'#7abdbb',0)+
        l(123,top,123,bot,jade,2)+l(237,top,237,bot,jade,2)+
        oval(180,top,57,v,paper,jade,2)+oval(180,top,49,v*49/57,mint,jade,1.3)+
        (n?'':l(123,top,237,top,jade,2)+l(123,bot,237,bot,jade,2))+
        (k?l(180,top,180,bot,blue,2,'4 4')+l(123,top,237,top,clay,2)+l(180,top-v,180,top+v,clay,2)+d(180,top,4,ink):''))+
        tag(55,82,76,n+'°',ocean)+track(0,n,0,90);
      return [fig,'正投影中短长轴比约为 '+fmt(s,2)+'。'+(n===90?'正对杯口时是圆。':n?'斜看杯口时是椭圆。':'侧面齐平时退成线段。'),
        '这是平行投影的简化观察。近距离透视还会让远近两个圆面的投影大小产生差异。'];
    });
  // Cutaway of the hair follicle and an eccrine duct. The winding path
  // and labels describe tissue relationships, not measured transit time.
  add('biology.bnu-seven-lower-folio-83','打开皮肤剖面看腺体出口','点盘曲的小管或毛囊旁的小叶。切到“去向”，拖动观察点，追踪分泌物经过的路径。',
    [C('位置',['汗腺','皮脂腺']),C('标注',['名称','去向']),R('沿管观察',0,5,2)],([n,k,j])=>{
      const wet='#23769f',oil='#a3610d',c=n?oil:wet;
      const sweat=[[80,118],[101,124],[96,99],[84,74],[94,51],[93,29]],
        sebum=[[272,84],[258,77],[241,79],[222,85],[213,65],[204,42]],pts=n?sebum:sweat;
      const follicle=l(203,49,240,128,'#cf8062',33)+l(203,47,240,128,'#f4cead',23)+l(191,13,240,128,'#6c4e40',7);
      const skin=b(10,47,340,108,'#f7cfb8',6)+b(10,43,340,14,'#dc9d78',5)+follicle;
      const coils=pathline(sweat.slice(0,5),'#f8fbfc',11)+pathline(sweat.slice(0,5),wet,4)+
        at(86,121,p('M-9 0C-4 -29 29 -18 24 0S8 26 -13 13S-1 -17 8 0S-14 22 -23 4S-23 -20 4 -20','none',wet,4));
      const lobes=pathline(sebum.slice(0,4),oil,6)+[[255,73],[258,94],[279,90],[272,74]].map(([x,y])=>oval(x,y,11,12,gold,oil,2)).join('');
      const trace=pathline(pts.slice(0,j+1),c,4)+d(...pts[j],7,paper,c,3);
      const fig=field()+skin+tap(0,0,coils)+tap(0,1,lobes)+trace+
        tap(0,0,tag(48,21,73,k?'体表':'汗腺',n?paper:wet,n?ink:paper))+
        tap(0,1,tag(277,21,117,k?'毛囊开口':'皮脂腺',n?oil:paper,n?paper:ink))+
        (n?thin(289,132,'油脂',oil):thin(139,93,'汗液',wet))+track(2,j,0,5);
      return [fig,(n?'皮脂腺分泌皮脂。':'汗腺分泌汗液。')+'观察点 '+(j+1)+'/6，'+
        (j===5?(n?'沿毛囊到达体表。':'从汗孔到达体表。'):j>=3?(n?'进入毛囊。':'沿导管向上。'):'仍位于腺体附近。'),
        (k?'观察两条路径的出口。':'注意盘管和小叶的位置。')+'这里画常见的小汗腺和与毛囊相连的皮脂腺，图中距离和速度不按实际比例。'];
    });
  const gauge=(x,y,w,c,ratio,label)=>b(x,y,w,16,shadow,6)+b(x,y,w*Math.min(1,ratio),16,c,6)+t(x+w/2,y-8,label,ink,14);
  add('science.distinguish-useful-power-from-efficiency-on-a-common-task','提升同一箱货物的两种比较','把重 120 N 的箱子匀速升高 2 m。固定输入功只改用时，再固定用时改变输入功。',
    [R('用时',2,12,6,'秒'),R('输入功',240,480,300,'焦',20),R('观察时刻',0,12,3,'秒')],([n,k,j])=>{
      const f=Math.min(1,j/n),y=126-f*92,power=240/n,eff=240/k;
      const fig=field()+b(21,11,115,8,ocean,2)+l(80,20,80,y,ink,3)+
        r(5,i=>l(22,126-i*23,34,126-i*23,jade,2))+l(22,34,22,126,jade,2)+b(46,y-9,68,36,ochre,4)+
        thin(80,y+13,'120 N',paper)+gauge(156,41,180,jade,power/120,'平均有用功率 '+fmt(power)+' W')+
        gauge(156,94,180,blue,eff,'机械效率 '+fmt(100*eff)+'%')+thin(246,142,j+' s · 上升 '+fmt(2*f,2)+' m')+
        track(2,j,0,12);
      return [fig,'完成全程有用功 240 J，平均有用功率 '+fmt(power)+' W，机械效率 '+fmt(100*eff)+'%。',
        '平均有用功率用 240 J 除以 '+n+' s，效率用 240 J 除以 '+k+' J。'+(j>=n?'已到顶。':'目前只完成全程的 '+fmt(100*f)+'%。')];
    });
  add('science.electric-lamp-energy-conversion','灯泡接收的能量去了哪里','切换三盏假想灯，保持总输入相同，数光和其他输出各占多少。再调输入观察总量。',
    [C('灯样',['白炽灯','荧光灯','LED']),R('输入能量',20,100,60,'焦',20)],([n,k])=>{
      const share=[.05,.2,.35][n],light=Math.round(k*share),rest=k-light;
      const fig=field(ocean)+r(12,i=>at(81,78,l(0,-34,0,-37-22*light/35,gold,3),1,i*30))+
        d(81,78,29,'#ffedbb',gold,3)+b(64,103,34,21,ivory,4)+l(66,112,96,112,ochre,3)+
        thin(243,36,'总输入 '+k+' J',paper,16)+b(146,56,194,30,snow,3)+b(146,56,1.94*k,30,orange,3)+b(146,56,1.94*light,30,gold,2)+
        thin(245,110,'可见光 '+light+' J',gold,15)+thin(245,134,'其余 '+rest+' J',paper,15)+toggle(0,n,['白炽灯','荧光灯','LED']);
      return [fig,'示例可见光占 '+Math.round(share*100)+'%。'+light+' J 加 '+rest+' J 等于 '+k+' J。',
        '这里用假设值练习能量分配。其他输出包括向环境传热及非可见辐射等。不同产品的实际效率要查实测数据。'];
    });
  add('science.motor-output-motion-energy','盯住小电机转轴的白点','拨动开关再拖时间，追踪同一个白点。模拟传动脱开，观察指示灯能否证明输出轴在转。',
    [C('开关',['断开','闭合'],1),C('传动',['接合','脱开']),R('观察',0,10,3,'帧')],([n,k,j])=>{
      const angle=n?j*48:0,turn=k?0:angle;
      const rotor=(x,y,R,a,c)=>at(x,y,d(0,0,R,c,ink,2)+at(0,0,
        r(3,i=>at(0,0,l(0,0,0,5-R,ink,6),1,i*120))+d(0,6-R,5,paper),1,a)+d(0,0,6,ink));
      const fig=field()+b(17,60,108,58,blue,9)+l(122,90,166,90,ocean,10)+l(184,90,225,90,ocean,10)+
        tap(1,1-k,b(149,76,k?17:50,28,k?shadow:ochre,5)+b(183,76,16,28,k?shadow:ochre,5))+
        rotor(84,90,31,angle,teal)+rotor(268,90,48,turn,orange)+tap(0,1-n,d(31,27,10,n?gold:shadow,ink,2)+
          l(60,32,98,n?32:16,jade,4)+d(102,32,4,ink)+d(60,32,4,ink))+
        thin(173,59,k?'脱开':'接合')+thin(84,145,'电机轴')+thin(270,27,'输出轴')+track(2,j,0,10);
      return [fig,'第 '+j+' 帧，电机轴累计转动 '+angle+'°，输出轴累计转动 '+turn+'°。',
        '白点的位置变化说明转动。模型忽略启动过程和惯性。'+(!n?'开关断开，两轴都停。':k?'电机仍转，脱开的输出轴不随动。':'电能转为机械能，也有发热、发声等其他输出。')];
    });
  add('science.open-living-systems-at-several-levels','把边界从叶肉细胞移到池塘','点击三个视野，沿虚线看交换方向。切换物质和能量，分开记录进来的、出去的。',
    [C('层次',['叶肉细胞','整株植物','池塘系统']),C('追踪',['物质','能量'])],([n,k])=>{
      const flow=k?[['光能','热量'],['光能','热量'],['光能','热量']][n]:
        [['二氧化碳','氧气'],['水和盐类','水蒸气'],['上游来水','下游径流']][n];
      const c=k?ochre:blue;
      const cell=oval(180,83,38,32,mint,jade,3)+oval(186,81,11,13,purple)+r(6,i=>at(180,83,oval(0,-23,7,4,olive),1,i*60));
      const scene=[cell,plant(180,97,true),oval(180,91,51,26,water)+r(2,j=>at(160+34*j,90+j*5,
        oval(0,0,10,6,clay)+p('M-7 0l-10 -7v14Z',clay)+d(4,-2,1,paper)))+plant(197,65,false)][n];
      const fig=field(k?ivory:sky)+at(180,81,'<circle r="61" stroke="'+c+'" stroke-width="2" stroke-dasharray="5 4" fill="#fff"/>')+
        scene+tap(1,1-k,arrow(25,75,136,75,c,3)+arrow(223,96,330,96,c,3)+
          t(69,57,flow[0],c,15)+t(289,122,flow[1],c,15))+toggle(0,n,['叶肉细胞','整株植物','池塘系统']);
      return [fig,'白色范围内是'+['叶肉细胞','整株植物','一个池塘及其生物'][n]+'。'+flow[0]+'进入，'+flow[1]+'离开。',
        '选取光照下的部分交换作示意。'+(k?'化学能可以随物质进出，图中单列光能与热量。':'光、热与水、气体等物质应分栏记录。')+'改边界后要重新判断哪些过程跨越了边界。'];
    });
  // An interval spans all possible dates when the evidence gives only a
  // year or month. The shared 2002 calendar zooms in on the meeting.
  const dates=(id,title,year,list,precision,explain,proof)=>{
    const zoom=year===2002;
    add(id,title,'点资料条切换事件。先只读年份，再补入月和日。看两条可能的日期范围是否还重合。',
      [C('时间资料',['年份','到月','完整日期']),C('查看事项',list.map(x=>x[0]))],([n,k])=>{
        const max=zoom&&n===2?30:year===2016?366:365;
        const day=(m,d)=>zoom&&n===2?d-1:(Date.UTC(year,m-1,d)-Date.UTC(year,0,1))/86400000;
        const bars=list.map(([name,m,d,u])=>{
          if(!n)return [0,max,''+year+' 年'];
          if(n===1||!d)return [day(m,1),day(m+1,1),m+' 月'];
          return [day(m,d),day(m,u||d)+1,m+' 月 '+d+(u?'–'+u:'')+' 日'];
        });
        const span=v=>20+320*v/max;
        const fig=field()+t(180,19,year+' 年'+(zoom&&n===2?' 11 月':'')+' · '+(n===2?precision:'按材料保留范围'),ink,15)+
          r(2,i=>{
            const [lo,hi,word]=bars[i],top=35+i*60,c=i===k?jade:blue;
            return tap(1,i,paperCard(9,top-8,342,55,i===k?mint:paper)+t(107,top+11,list[i][0],c,14)+t(273,top+11,word,c,14)+
              l(20,top+31,340,top+31,shadow,8)+l(span(lo),top+31,span(hi),top+31,c,8));
          })+toggle(0,n,['年份','到月','完整日期']);
        const order=bars[1][1]<=bars[0][0]?1:bars[0][1]<=bars[1][0]?0:-1;
        return [fig,'当前查看'+list[k][0]+'。'+(order<0?(zoom&&n===2?'通过修正案在会期内。':'时间范围重叠，先后待查。'):list[order][0]+'在前。'),
          (n===2?proof[k]:'只使用当前放开的日期资料。')+explain[n]];
      });
  };
  dates('history.read-a-shared-year-cell-without-inventing-within-year-event-order','同一格年份里能排先后吗',2016,[['杭州峰会',9,4,5],['英国脱欧公投',6,23]],'两条日期',
    ['年表的上下排版不能说明顺序。','六月早于九月，月份已经足够。','公投日与正式退出日期要分开。'],
    ['杭州峰会为 9 月 4 日至 5 日。','英国公投日为 6 月 23 日。']);
  dates('history.sixteenth-congress-and-three-represents','大会与党章修正案落在哪几天',2002,[['中共十六大',11,8,14],['通过党章修正案',11,14]],'放大当月',
    ['两项都登记在 2002 年。','同在十一月，还需补入会期。','这次把“三个代表”重要思想作为指导思想写入党章。'],
    ['会议于 8 日开幕，14 日闭幕。','修正案在会议最后一天通过。']);
  dates('history.year-overlap','同年不同地点的两条记录',1933,[['德国总理任命',1,30],['罗斯福就职',3,4]],'各自的日期',
    ['同一年不能推出是同一事件。','一月早于三月，两项仍各有自身的背景。','就职后罗斯福推行新政。这里标就职日，新政的多项措施分期推出。'],
    ['希特勒于 1 月 30 日被任命为德国总理。','罗斯福 3 月 4 日宣誓就任美国总统。']);
  return labs;
})();

// Four earlier views use an outline with no fill. Pass its radius and stroke
// separately so that the browser can actually display the selection.
const restored881Labs=(()=>{
  const {labs,lab,range:R,choose:C,ink,jade,teal,sky,blue,gold,ivory,ochre,paper,orange,
    rect:b,line:l,path:p,txt:t,repeat:r,pill,grip,person,outside,card,tap}=projectLabKit('reference881');
  const green='#417946',bark='#875437',foot=s=>pill(180,178,332,s,ink);
  function make(names,title,ask,controls,view){
    for(const id of names.split('|')){
      const prefix=id.startsWith('biology.')?'organism-':'matter-';
      lab(id,title,prefix+title,ask,controls,'验证我的观察',view);
    }
  }
  make('chemistry.use-a-chemistry-term-index-to-verify-a-reference-in-context','从索引跳回样品剖面','选择术语，再沿样品层次移动取景框。合成树脂这一组分和整块复合板能否用同一个术语概括？',[C('索引词',['合成材料','复合材料']),R('取景层',0,2,1)],([k,n])=>{
    return [card(10,11,340,140)+b(28,30,171,96,teal,7)+r(4,i=>l(40,48+i*19,187,48+i*19,ivory,7))+
      [b(42,54,92,8,'none',2,gold,3),b(53,80,95,12,'none',2,gold,3),b(23,24,181,108,'none',2,gold,3)][n]+t(274,52,['树脂','玻璃纤维','整块板'][n],ink,16)+t(274,90,k?'查组分组合':'查材料来源',jade,13)+foot(k?'复合 · 多种材料共同发挥作用':'合成 · 关注来源与制备类别'),
      '黄色框指向'+['青色树脂层','浅色纤维','整体'][n]+'。同一条索引可能只指向某一组分。','树脂可属于合成材料，玻璃纤维和树脂结合的整板属于复合材料。应回到正文确认研究对象，索引相邻不能说明术语同义。'];
  });
  make('biology.emergency-trip-record','在完整任务中框出行程','模拟职业时间表按分钟记录。移动行程起点和终点，再与完整任务时长比较。',[R('离开时刻',2,12,7,'分'),R('到达时刻',13,36,28,'分'),C('范围',['途中','完整任务'])],([a,q,i])=>{
    return [card(10,10,340,142)+l(33,79,327,79,sky,16)+l(33+7*a,79,33+7*q,79,blue,16)+
      (i?b(25,60,310,38,'none',3,ochre,3):b(25+7*a,60,16+7*(q-a),38,'none',3,ochre,3))+
      t(45,38,'接到通知')+t(312,38,'返回')+t(39,125,'0 分')+t(312,125,'42 分')+
      grip(33+7*a,58,0,7)+grip(33+7*q,103,1,7)+foot(i?'全过程 42 分钟':'行程 '+q+' − '+a+' ＝ '+(q-a)+' 分钟'),
      '第 '+a+' 分钟离开，第 '+q+' 分钟到达，蓝段是去程，橙框是当前统计范围。','去程持续 '+(q-a)+' 分钟。完整任务还包括出发前和到达后至返回的时间，比去程多 '+(42-q+a)+' 分钟。'];
  });
  make('biology.career-task-matching|biology.nutritionist-workplace','同一地点里的不同工作','移动观察位置，追踪两个虚构职业角色的工作单。再切换所在地点，观察任务名称是否随之自动改变。',[C('工作场所',['学校','社区']),R('工作单',1,2,1),C('凭据',['场所名称','实际任务'])],([k,n,h])=>{
    return [outside()+b(16,32,328,116,ivory,8)+b(16,32,328,25,blue,6)+t(180,50,k?'社区服务站':'校园服务室',paper)+l(180,62,180,142,teal,1)+
      person(59,116,teal,1.2)+person(109,116,blue,1.2)+p('M69 74Q82 61 100 75','none',ochre,2)+
      person(222,116,blue,1.2)+b(250,73,56,45,paper,4,bark)+r(3,j=>b(258,80+j*11,18+j*9,6,[green,teal,orange][j]))+
      b(n===1?22:184,61,153,81,'none',3,ochre,3)+t(97,135,h?'倾听和交流':'工作单甲',ink,13)+t(262,135,h?'整理膳食记录':'工作单乙',ink,13)+
      foot(h?(n===1?'工作线索 · 心理支持':'工作线索 · 营养分析'):'只凭地点不能区分'),
      '观察'+(n===1?'甲':'乙')+'。'+(h?(n===1?'关注交流中的感受与表达。':'对照膳食构成记录。'):'暂时只有地点和场景线索。'),
      '同一场所可以有不同职业，同一职业也可能在不同场所工作。以上只是工作内容线索，不能用来推断人员资质。'];
  });
  return labs;
})();
