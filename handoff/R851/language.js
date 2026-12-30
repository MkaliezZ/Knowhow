// Original examples are keyed by card or lesson ID. The learner's answers
// and marked exercises are independent of the activity.
const languageScenes={};
const languagePairs=new Map();
(()=>{
  const {labs,lab,range,choose,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,ivory,paper,
    rect,dot,line,path,txt,place,repeat,pill,tap,drag,grip,chip,tree,person,outside,card}=projectLabKit('language-graphic');
  const node=(tag,cls='',text='')=>{const el=document.createElement(tag);el.className=cls;el.textContent=text;return el};
  function button(text,action,cls=''){
    const b=node('button',cls,text);b.type='button';b.onclick=action;return b;
  }
  const pairings=languagePairs;
  const names=s=>s.split('|');

  function install(cards,title,build){
    for(const name of names(cards)){
      const key='英语/'+name;
      if(languageScenes[key])throw Error('Duplicate English card '+key);
      const create=id=>{
        const box=node('section','lab-widget language-scene'),heading=node('div','language-heading');
        const source=window.studyData?.find(d=>d.name==='english');
        const lesson=source?.tasks?.[id]||source?.more?.[id];
        const headingText=pairings.has(id)?'对齐语境和例句':typeof title==='function'?title(name):title;
        const out=node('output');out.setAttribute('aria-live','polite');
        heading.append(node('h3','',headingText),button('重置',()=>{
          const next=create(id);
          if(typeof Sortable!=='undefined')box.querySelectorAll('.language-sort').forEach(list=>Sortable.get(list)?.destroy());
          box.replaceWith(next);next.querySelector('button').focus({preventScroll:true});
        },'language-reset'));
        box.setAttribute('aria-label',headingText);box.append(heading);
        if(pairings.has(id))matchContexts(box,out,pairings.get(id));
        else build(box,out,name,lesson);
        box.append(out);return box;
      };
      languageScenes[key]=create;
    }
  }
  function visual(cards,title,ask,controls,view,check='看变化的原因'){
    const key='en.'+cards;
    lab(key,title,'language',ask,controls,check,view);
    install(cards,title,(box,out)=>labs[key].run(box,out));
  }
  const clock=m=>Math.floor(m/60)+':'+String(m%60).padStart(2,'0');
  const blueTag=(x,y,text)=>pill(x,y,Math.max(58,8*text.length+20),text,blue);
  const arrow=(x,y,end,c=blue)=>line(x,y,end,y,c,3)+path('M'+end+' '+y+'l'+(end>x?-9:9)+' -6v12Z',c);
  const face=(x,y,idx)=>person(x,y,[jade,blue,ochre][idx],1.4)+txt(x,y+19,['Mia','Ben','Sam'][idx],ink);
  const book=(x,y,c=coral)=>place(x,y,rect(-20,-17,40,18,c,3)+rect(-16,-13,36,9,ivory,2));
  const pl=(n,word)=>n+' '+word+(n===1?'':'s');
  const star=(x,y)=>place(x,y,path('M0-13L4-4L14-4L6 3L9 13L0 7L-9 13L-6 3L-14-4L-4-4Z',gold,ochre,1.5));
  const calendar=(names,active)=>repeat(names.length,i=>tap(0,i,pill(42+i*(276/(names.length-1)),27,70,names[i],active===i?jade:blue)));

  // The satchel always rests on a drawn surface. The same anchor point
  // drives its drag handle, contact shadow, support and spatial wording.
  let roomNo=0;
  function classroom(column,level){
    const id='enRoom'+(++roomNo);
    const fill=k=>'url(#'+id+k+')';
    const grad=(k,a,b,x=1,y=1)=>'<linearGradient id="'+id+k+'" x2="'+x+'" y2="'+y+'"><stop stop-color="'+a+'"/><stop offset="1" stop-color="'+b+'"/></linearGradient>';
    const ellipse=(x,y,w,h,c)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+w+'" ry="'+h+'" fill="'+c+'"/>';
    const oak='#965433',outline='#642e22',frame='#324f54',stem='#276957';
    const x=180+104*column,y=level<0?170:level===0?(column?137:107):79;
    const ledge=(x,y,w)=>place(x,y,path('M0 0L5-5H'+(w-5)+'L'+w+' 0Z','#ffe0a4',oak,1)+
      rect(0,0,w,5,'#d58e4a',1,oak,1)+line(2,1,w-2,1,'#ffd98c',1));
    const greenery=(x,y,s)=>place(x,y,ellipse(1,0,19,4,'#304c4940')+
      path('M0-16Q-4-32-13-42M0-20Q4-43 16-52M0-19L-1-58M2-20L20-37','none',stem,1.7)+
      path('M-2-43Q-14-58-5-70Q7-61-2-43Z',stem)+path('M4-36Q4-57 22-61Q22-46 4-36Z','#3b9664')+
      path('M-1-28Q-26-29-25-48Q-8-47-1-28Z','#509654')+path('M2-24Q10-44 27-39Q24-24 2-24Z',stem)+
      path('M-4-20Q-20-16-24-31Q-13-33-4-20Z','#71a75d')+
      path('M-16-21L-12-3Q0 1 12-3L16-21Z','#c46840','#913f2a',1.1)+
      path('M-15-20L-12-4L-3-3L-4-19Z','#f09a69')+rect(-18,-25,36,7,'#f8ac75',2,'#913f2a',1),s);
    const bag=place(x,y,
      ellipse(7,1,26,3.5,'#46281a59')+ellipse(1,0,19,2.5,'#46281a70')+
      path('M-15-31Q-26-31-22-8H22Q26-32 12-32','none',frame,3)+
      path('M-7-37V-41Q-1-48 6-41V-37','none',outline,3.8)+
      path('M-7-37V-41Q-1-48 6-41V-37','none','#ffc676',1.2)+
      rect(-22,-18,10,15,'#ce4d2e',3,outline,1.4)+rect(14,-19,9,16,'#c14528',3,outline,1.4)+
      path('M-18-4Q-20-16-17-29Q-14-40 0-39Q16-40 18-27L19-6Q19 0 12 0H-12Q-18 0-18-4Z',fill('Bag'),outline,1.65)+
      path('M-16-30Q-11-39 1-37Q12-37 15-30L13-23Q3-19-15-23Z','#ff9866')+
      path('M-15-27Q-8-38 6-34','none','#ffd3a1',1.4)+path('M-15-24Q-1-20 15-24','none',outline,1.5)+
      rect(-14,-18,28,14,'#fbac56',3,outline,1.1)+line(-12,-14,12,-14,'#86362a',1.25)+
      line(8,-14,8,-10,frame,2)+line(-11,-22,-11,-19,frame,2)+
      path('M-4-30L0-34L4-30L0-26Z',ivory,outline,.9)+path('M-3-12L-6-9L-3-6M2-12L5-9L2-6','none',outline,1.2)+
      rect(-26,-47,52,51,'transparent'));
    let art='<defs>'+grad('Wall','#fff6d8','#ecd2af')+grad('Wood','#f7cb90','#ce8c5e',0,1)+
      grad('Bag','#ff7448','#ae291e')+grad('Sky','#82cced','#f5f8cf',0,1)+grad('Board','#215d54','#103b3a')+
      '<clipPath id="'+id+'Window">'+rect(13,10,87,69,paper,1)+'</clipPath></defs>';
    art+=rect(0,0,360,151,fill('Wall'),0)+rect(0,96,360,53,'#b8cfc1',0)+
      repeat(19,i=>line(20*i,98,20*i,146,'#9fbcb2',1))+rect(0,94,360,5,'#89aa9a',0)+
      rect(0,143,360,7,'#617e77',0)+rect(0,149,360,51,fill('Wood'),0)+
      repeat(12,i=>line(11+31*i,149,11+31*i+(i-5)*15,200,'#af764d',.65))+
      line(0,159,360,159,'#b97f55',.7)+line(0,177,360,177,'#b97f55',.7)+
      path('M0 145L91 145L195 200H32Z','#fff7c267')+path('M8 88H92L139 144H42Z','#fff9bc44')+
      path('M12 95L61 145L150 200','none','#7b512924',4);
    art+=rect(9,6,95,79,'#b17d53',3)+rect(10,7,93,76,ivory,2)+
      '<g clip-path="'+fill('Window')+'">'+rect(13,10,87,70,fill('Sky'),0)+dot(83,24,9,'#ffea9c')+
      ellipse(33,27,18,5,paper)+dot(30,24,6,paper)+dot(39,24,5,paper)+
      path('M9 68Q32 28 56 54Q78 31 105 55V89H9Z','#9bc587')+
      tree(34,78,.75)+tree(85,81,.6)+path('M14 63L62 10H70L15 70Z','#ffffff44')+
      '</g>'+line(56,9,56,79,ivory,4)+line(11,42,102,42,ivory,4)+ledge(6,80,102)+
      greenery(27,79,.58);
    art+=rect(118,14,144,67,'#77462f44',3)+rect(114,10,145,66,'#ae6b40',3,oak,1.1)+
      rect(118,14,137,58,fill('Board'),2)+line(119,15,253,15,'#12342d',1.2)+
      (column===0&&level===1?txt(140,43,'A',ivory,20):txt(178,42,'English',ivory,18)+path('M143 48Q181 52 219 46M215 43L222 46L217 50','none','#efcb74',1.45))+
      path('M231 26L236 33L244 30L239 38L244 45L235 42L230 47L230 39L223 36L231 34Z','none',ivory,1)+
      rect(129,68,21,3,ivory,1)+rect(226,64,21,7,'#d8be97',1)+
      rect(274,16,68,53,'#cda470',3,oak,1.2)+place(285,26,rect(0,0,22,32,ivory,1)+dot(11,2,2.5,coral)+
        path('M3 26L10 14L14 18L18 9L20 26Z',teal)+dot(6,10,3,gold),1,-7)+
      place(314,21,rect(0,0,21,24,'#cce6e8',1)+dot(10,3,2,blue)+repeat(3,i=>line(5,10+4*i,16,10+4*i,blue,1)),1,7);
    art+=ellipse(199,170,84,8,'#633b2535')+path('M110 165H250L278 179H145Z','#68352326')+
      line(129,122,129,170,frame,7)+line(232,122,232,170,frame,7)+
      line(129,123,129,165,'#719190',2)+line(232,123,232,165,'#719190',2)+
      rect(120,110,120,14,'#b87545',2,oak)+rect(122,113,115,9,'#d69257',1)+rect(167,115,26,3,frame,1)+
      path('M111 108L121 96H239L249 108Z','#f8c58a',oak,1.3)+rect(110,107,140,6,'#cd8545',2,oak,1.3)+
      line(113,108,247,108,'#ffe3ae',1.4)+
      place(222,104,rect(-13,-6,26,6,blue,1)+rect(-11,-5,24,3,paper,1)+rect(-14,-12,26,6,coral,1)+rect(-12,-11,24,3,ivory,1))+
      place(137,105,line(-1,-4,-8,-25,orange,2.5)+line(3,-4,4,-28,blue,2.5)+line(4,-6,9,-24,ochre,2.5)+
        path('M-9-17H9L7 0H-7Z',teal,frame,1.1)+line(-4,-15,-3,-4,'#a8d697',2));
    if(level===0&&column){
      art+=place(x,137,ellipse(3,34,31,5,'#5d3b2440')+line(-16,4,-20,33,frame,5)+line(16,4,20,33,frame,5)+line(-17,20,17,20,frame,3))+
        ledge(x-27,137,54);
    }else if(level===1){
      art+=place(x,79,path('M-21 4V15L-10 4M21 4V15L10 4',oak))+ledge(x-29,79,58);
    }
    art+=greenery(330,152,.96)+drag(0,bag,104);
    if(column)art+=tap(0,0,rect(151,94,58,31,'transparent'));
    return art;
  }
  visual('空间位置和参照物|图像和文字的对应|存在句的用法','把书包放到课桌旁','左右拖动书包，再改变高度。以中间的课桌为参照，说说书包放在哪里。',
    [range('左右位置',-1,1,-1),range('高度',-1,1,-1)],([x,y])=>{
      const where=x?(x<0?'to the left of':'to the right of'):y===1?'above':y===0?'on':'under';
      const support=y===1?'墙上搁板':y===0?'矮凳':'地板';
      return [classroom(x,y),'There is a bag '+where+' the desk.',x?'书包放在'+support+'上，和课桌相比在'+(x<0?'左':'右')+'边。移到正中后试着调整高度。':
        y===1?'书包放在搁板上，在桌面上方但没有接触桌面，用 above。':y===0?'书包底部接触桌面，用 on。':'书包放在桌子下方的地面上，用 under。'];
    });
  function reader(actor,bookColor,focus){
    const skin=['#f0bc92','#dda474','#a56443'][actor],shirt=['#257b7a','#e3a43e','#43679c'][actor],hair=['#5e332a','#483431','#372c27'][actor];
    const top=[path('M-18-10Q-19-31 2-30Q22-29 18-8L8-17Q-1-10-18-10Z',hair)+dot(-17,-25,8,hair)+dot(-15,-23,3,orange),
      path('M-18-11Q-17-27-8-26L-10-31L0-28L5-33L10-29Q21-30 17-8L4-17Q-4-13-18-11Z',hair),
      repeat(6,j=>dot(-15+6*j,-18-Math.sin(j*.63)*6,6,hair))][actor];
    let art=rect(-49,-44,98,132,focus?'#fff4cd':paper,10,focus?ochre:'#c3ddd9',focus?2:1)+
      dot(0,2,39,focus?'#fbe5a3':sky)+rect(-25,13,50,45,shirt,12)+
      path('M-10 13Q0 29 10 13Z',ivory)+rect(-7,6,14,12,skin)+
      dot(-17,-5,4,skin)+dot(17,-5,4,skin)+dot(0,-7,18,skin)+top+
      dot(-7,-6,1.8,ink)+dot(7,-6,1.8,ink)+path('M-4 1Q0 5 4 1','none','#723328',1.65);
    if(actor===1)art+=dot(-7,-6,5.7,'none',ink,1.2)+dot(7,-6,5.7,'none',ink,1.2)+line(-1,-6,1,-6,ink,1.4);
    art+=line(-20,28,-25,48,shirt,11)+line(20,28,25,48,shirt,11);
    if(bookColor){
      art+=path('M-28 23L0 28L28 23V55L0 60L-28 55Z',bookColor,ink,1.5)+
        path('M-26 21L0 25L26 21V24L0 29L-26 24Z',ivory,ink,1)+line(0,29,0,58,ivory,1.8)+
        place(14,39,star(0,0),.48)+line(-21,32,-7,35,ivory,1.6)+line(-21,37,-11,39,ivory,1.5);
    }
    art+=dot(-26,48,5.5,skin)+dot(26,48,5.5,skin)+txt(0,77,['Mia','Ben','Sam'][actor],ink,14);
    return art;
  }
  visual('细节定位和对象核对|事件中的人物和任务|听读中的关键细节','谁拿走了哪本书？','三人各拿一本书。第一轮 Mia 和 Ben 交换，第二轮 Ben 和 Sam 交换。移动时间线，点人物追踪手里的书。',
    [range('交换进度',0,2,0,'次'),choose('追踪',['Mia','Ben','Sam'])],([k,p],show)=>{
      const actors=['Mia','Ben','Sam'],colors=['red','blue','green'],map=[[0,1,2],[1,0,2],[1,2,0]][k];
      const art=rect(0,0,360,200,'#e2f1ee',0)+
        repeat(3,i=>tap(1,i,place(62+i*118,57,reader(i,['#ce3b32','#296abc','#148259'][map[i]],i===p))))+
        (k?place(k===1?121:239,65,dot(0,0,13,jade,paper,2)+path('M-7-3H6L2-7M7 3H-6L-2 7','none',paper,1.8)):'')+
        txt(180,179,['Each friend has a book.','Mia swaps books with Ben.','Ben swaps books with Sam.'][k],ink,15);
      const original=colors[p],held=colors[map[p]];
      return [art,actors[p]+' has the '+held+' book.',(original===held?'手里仍是原来的 '+original+' book。':'最初是 '+original+' book，现在是 '+held+' book。')+'每次只交换两人的书，人物的名字和位置不变。'];
    },'核对这本书的去向');
  visual('borrow 与 lend 的借用方向|人称代词的格|所属关系|回指和省略','同一本书，从谁的角度说？','换一个借出人，再从借入人的角度讲述。观察书的方向和代词的位置。',
    [choose('书的主人',['Mia','Ben']),choose('讲述角度',['主人','借书人']),range('借出进度',0,2,1)],([o,b,k],show)=>{
      const n=['Mia','Ben'],pos=['her','his'],obj=['her','him'],sub=['She','He'];
      const art=place(68,63,reader(0,k===(o?2:0)?coral:null,(b?1-o:o)===0))+
        place(292,63,reader(1,k===(o?0:2)?coral:null,(b?1-o:o)===1))+
        arrow(o?232:128,91,o?128:232)+
        (k===1?book(180,71):'')+txt(180,38,n[o]+' owns it.',ink,13)+pill(180,177,146,['Before','On the way','After'][k],blue);
      const sentence=b?sub[1-o]+' borrows the book from '+obj[o]+'.':sub[o]+' lends '+pos[o]+' book to '+obj[1-o]+'.';
      return [art,sentence,n[o]+' 是书的主人。'+n[1-o]+' 借入，书的移动方向不随叙述人称改变。lend ... to 和 borrow ... from 描述同一次借用。'];
    });
  visual('比较的共同标准|比较级和最高级|外形描写中的特征和部位','把三个风筝放到同一把尺上','改动风筝的高度或宽度，再换比较标准。哪两只一样？有没有一只在两个方向上都最大？',
    [range('红风筝高度',3,9,7,'格'),range('红风筝宽度',2,7,3,'格'),choose('比较',['高度','宽度'])],([h,w,k],show)=>{
      const dims=[[h,w],[5,6],[8,4]],v=dims.map(d=>d[k]);
      const art=repeat(10,i=>line(18,155-i*14,342,155-i*14,'#c4dbe0',1))+
        dims.map(([a,b],i)=>place(69+i*111,155,
          path('M0 0L'+(-7*b)+' '+(-9*a)+'L0 '+(-14*a)+'L'+(7*b)+' '+(-9*a)+'Z',[orange,blue,jade][i],ink)+
          line(0,0,0,-14*a,ivory,2)+line(-7*b,-9*a,7*b,-9*a,ivory,2)+
          txt(0,25,['Red','Blue','Green'][i]+' · '+v[i],ink,14))).join('');
      const adj=k?'wide':'tall';
      return [art,'The red kite is '+(v[0]===v[1]?'as '+adj+' as':(v[0]>v[1]?(k?'wider':'taller'):(k?'narrower':'shorter'))+' than')+' the blue kite.',
        '此处只比较'+(k?'宽度':'高度')+'，最大值为 '+Math.max(...v)+' 格。'+(v.filter(n=>n===Math.max(...v)).length>1?'不止一只并列最大。':'范围包含三只时，可用 the '+(k?'widest':'tallest')+'。')];
    });
  visual('时间介词|日期和时间点|日程与时段|通知变更与最终安排|交谈中的确认与更正|听记时间和地点','海报改了哪一处？','移动活动时间，再修改地点。切换到新通知时，比较原海报上还能保留的内容。',
    [range('14 点后过了',0,180,120,'分',15),choose('地点',['Room 2','Room 4']),choose('查看',['原海报','新通知'],1)],([m,room,k],show)=>{
      m+=840;const t=k?m:900,r=k?room:0;
      const art=card(11,12,338,176)+txt(180,36,'FRIDAY · ART CLUB',blue,16)+
        repeat(5,i=>line(34+73*i,85,34+73*i,100,ink,2)+txt(34+73*i,120,(14+i)+':00',ink,13))+
        line(34,92,326,92,blue,3)+rect(34+(t-840)*73/60,76,73,18,teal)+
        txt(180,61,clock(t)+' – '+clock(t+60),jade,17)+pill(180,155,136,r?'Room 4':'Room 2');
      return [art,'Meet in Room '+(r?4:2)+' at '+clock(t)+' on Friday.',(m===900?'时间没变。':'新时间从 '+clock(m)+' 开始，持续一小时。')+(room?'地点也要写成 Room 4。':'地点仍在 Room 2。')+'地点用 in，钟点用 at，星期用 on。'];
    });
  visual('前后变化的对照|计划和结果|日期和事件顺序|将来安排和预测|一般过去时|按时间线索选择动词形式|一般现在时|现在进行时','把镜头移到不同时间','校园花园有个种树计划。切换日期和镜头，区分计划、正在发生的动作和完成的结果。',
    [choose('镜头',['计划','进行中','已完成','每年']),range('实际棵数',1,4,2,'棵')],([k,n],show)=>{
      const art=outside()+calendar(['Plan','Now','Done','Yearly'],k)+
        rect(0,116,360,14,'#f5dfae',0)+repeat(19,i=>line(4+i*20,102,4+i*20,127,'#ba9163',4))+
        line(0,108,360,108,'#eec791',4)+line(0,121,360,121,'#eec791',4)+
        repeat(4,i=>place(49+i*86,153,rect(-25,-8,50,12,'#90623a',6)+rect(-19,-4,38,7,'#ba8354',4)+
          (i<(k===0?4:n)?(k===0?path('M-18-24Q-28-50-10-46Q0-70 11-46Q33-48 22-24Q0-17-18-24M0-23V0','none',jade,2):
            tree(0,0,k===1 ? .7 : 1.2)+repeat(4,j=>dot(-10+7*j,-29-8*Math.sin(j*2),2.4,k===3?ivory:gold))):'')))+
        (k===1?person(88,157,blue,1.25)+line(72,125,64,154,ink,2):'')+
        pill(180,181,218,['Monday · plan','Tuesday · 9:00','Tuesday · 12:00','Every spring'][k]);
      const text=['We will plant four trees.','We are planting '+pl(n,'tree')+'.','We planted '+pl(n,'tree')+'.','We plant '+pl(n,'tree')+' every spring.'][k];
      return [art,text,['will 只表示这里的计划，未必等于实际数量。','are planting 把镜头放在动作进行时。','planted 记录已发生的事，可以和原计划不同。','every spring 指重复发生的事，用一般现在时。'][k]];
    });
  visual('提取数字与单位|数量和可数性|名词的单复数|基数词与编号','看标签，数果汁','改动桌号、杯数和每杯容量。读订单时，哪个数字表示位置，哪个表示有多少？',
    [range('桌号',1,6,3,'号'),range('杯数',1,5,2,'杯'),range('每杯容量',100,300,200,'mL',50)],([t,n,v],show)=>{
      const art=card(13,13,334,174)+pill(180,37,124,'Table '+t,blue)+line(21,143,338,143,ochre,5)+
        repeat(n,i=>place(180+(i-(n-1)/2)*62,139,rect(-21,-78,42,78,sky,5,blue,2)+rect(-17,-v*.22,34,v*.22,gold,4)))+
        txt(180,168,v+' mL each',ink);
      return [art,'Table '+t+' needs '+pl(n,'cup')+' of juice.',n+' × '+v+' mL = '+(n*v)+' mL。Table '+t+' 是编号，不参加数量计算。'+(n===1?'单杯用 cup。':'多杯用 cups。')];
    });
  visual('调查和人数统计|英文百分数的统计范围|图表与文字对读|证据的适用范围|对照清单和分类记录','这份调查代表谁？','两组同学分别投票，每人投一次。改变每组投给阅读角的人数，观察分母和图形。',
    [range('甲组支持',0,10,7,'人'),range('乙组支持',0,10,2,'人'),choose('报告范围',['A','B','A + B'])],([a,b,k],show)=>{
      const n=[a,b,a+b][k],d=k===2?20:10;
      const art=[a,b].map((v,i)=>place(0,15+i*61,rect(12,0,336,52,k===2||i===k?paper:'#d9e5ea',8)+
        txt(34,31,i?'B':'A',ink)+repeat(10,j=>person(65+j*29,44,j<v?jade:'#afc3ce',.87)))).join('')+
        rect(28,151,304,19,sky)+rect(28,151,304*n/d,19,jade)+txt(180,191,n+' / '+d+'  ·  '+(100*n/d)+'%',ink);
      return [art,n+' out of '+d+' students chose the reading corner.',(100*n/d)+'% of '+(k===2?'the two groups':k?'Group B':'Group A')+'。只描述参加投票的人，不能把这个比例直接写成全校的结果。'];
    });

  // Authors specify complete alternative texts. Assembly is checked against
  // the stated writing constraints, never against a live assessment.
  function assemble(cards,title,lead,first,next,reason) {
    install(cards,title,(box,out,name,lesson)=>{
      const versions=[first,next],prompt=node('p'),story=node('div','language-story'),list=node('ol','language-sort lab-sequence');
      story.lang='en';list.setAttribute('aria-label','按示范要求组织词句');
      const nav=node('div','language-nav'),buttons=[];
      let current=lesson?.grade>=8?1:0,parts=[],nodes=[];
      const verify=button('核对示范结构',()=>render(true),'language-check');
      function render(mark=false){
        const actual=[...list.children],order=actual.map(row=>nodes.indexOf(row));
        const error=order.findIndex((n,i)=>i!==n);
        actual.forEach((row,i)=>{
          row.firstChild.textContent=i+1;
          row.dataset.verify=mark?(order[i]===i?'ok':'move'):'';
          row.querySelectorAll('button').forEach((b,j)=>b.disabled=j?i===actual.length-1:i===0);
        });
        story.textContent=order.map(i=>parts[i]).join(' ').replace(/ +([,.?!])/g,'$1');
        out.textContent=!mark?'拖动词句或按上下箭头。上方同步显示你组织的文本。':error<0?'和示范结构一致。'+reason:
          '从第 '+(error+1)+' 块开始与本次要求的示范次序不同。'+reason;
      }
      function show(index){
        current=index;
        const [hint,source]=versions[index];parts=source.split('/');
        prompt.textContent=lead+' '+hint;
        buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
        nodes=parts.map((text,i)=>{
          const row=node('li'),handle=node('span','language-handle',text);
          row.append(node('small'),handle);
          for(const dir of [-1,1]){
            const b=button(dir<0?'↑':'↓',()=>{
              const other=dir<0?row.previousElementSibling:row.nextElementSibling;
              if(!other)return;
              if(dir<0)list.insertBefore(row,other);else list.insertBefore(other,row);
              render();
              (b.disabled?row.querySelector('button:not(:disabled)'):b)?.focus({preventScroll:true});
            });b.setAttribute('aria-label',(dir<0?'上移 ':'下移 ')+text);row.append(b);
          }
          return row;
        });
        list.replaceChildren(...nodes.slice(1).reverse(),nodes[0]);render();
      }
      versions.forEach((item,i)=>{const b=button(i?'变换语境':'第一种语境',()=>show(i));buttons.push(b);nav.append(b)});
      box.append(nav,prompt,story,list,verify);
      show(current);
      if(typeof Sortable!=='undefined')Sortable.create(list,{handle:'.language-handle',animation:matchMedia('(prefers-reduced-motion: reduce)').matches?0:140,ghostClass:'language-ghost',chosenClass:'language-pick',onEnd:()=>render()});
    });
  }
  assemble('叙事中的线索与推断|读前预测和读后核实|事件转折与后果','小狗留下的线索','按先观察、再猜测、最后核实的顺序还原短文。',
    ['留意看到的小脚印。','I found wet paw prints./I thought Max was inside./Then I saw him under the desk.'],
    ['先听声音，再打开门。','I heard a scratch./Perhaps Max wanted to come in./I opened the door./It was only a branch.'],
    'thought 和 perhaps 提示猜测，最后的观察才说明原先的想法是否成立。');
  assemble('段落组织和支撑细节|主旨和细节|概要与复述|说明和论证的结构','让一段话围绕中心展开','先放总起句，再按提示展开，最后收束。',
    ['按早晨、下午的顺序写图书角。','Our reading corner is busy./In the morning, children borrow books./After lunch, they read together./It is in use all day.'],
    ['说明新车站好在哪里，先写距离，再写天气。','The new stop helps us./First, it is closer to school./Also, its roof keeps us dry./Now the trip is easier.'],
    '中心句给出话题，后面的时间或顺序词组织细节，末句回到主题。');
  assemble('操作步骤和先决条件|听懂并执行指令|祈使句的用法|制作说明中的材料与成品','拼一份可执行的说明','把口令交给同伴，检查每一步要用的东西在前面是否已经准备好。',
    ['从空白纸开始制作姓名卡。','Take a sheet of paper./Fold it in half./Write your name on the folded card./Stand it on your desk.'],
    ['从一个空文件夹开始。','Open the folder./Create a new file inside it./Write a title in the file./Save your work.'],
    '祈使句常以动词原形开头。it、the folded card 和 the file 都要能在前面的步骤中找到所指。');
  assemble('连词与逻辑关系|原因和目的|转折与让步','给两件事搭一座桥','按指定关系拼出有上下文的复句。',
    ['先让步，再写实际发生的事。','Although/it was raining,/we went out/to feed the ducks.'],
    ['先说做法，再补充原因和目的。','We left early/because/we wanted/to catch the first bus.'],
    'although 引出让步，because 引出原因，to 加动词可以说明目的。两件事的逻辑关系决定连接方式。');
  assemble('条件句和假设|条件和例外|行为规则和替代做法|条件筛选与选择','给活动计划加上条件','把条件放在开头，接着说明符合或不符合条件时的做法。',
    ['雨天改到室内，其他时候去操场。','If it rains,/we will play inside./Otherwise,/we will use the field.'],
    ['没有通行证也能进，但要先登记。','Unless you have a pass,/please sign in/before you enter.'],
    'if 说明条件，otherwise 切换到其他情况，unless 表示“除非”。');
  assemble('特殊疑问句|一般疑问句|对话问答的对应','采访小小发明家','把问题放在回答前面。根据回答的信息判断询问的重点。',
    ['要问模型是什么时候做的。','When/did/you/build this model?/I built it on Sunday.'],
    ['询问它能不能移动。','Can/your model/move?/Yes, it can.'],
    '有特殊疑问词时先放疑问词，再放助动词或情态动词和主语。回答要回应问题。');
  assemble('动词和句子成分|方式副词|词形与句中位置','把动作、对象和方式放回句子','先写谁做了什么，再补充方式，最后放场所。',
    ['Mia 在门边轻声问候大家。','Mia/greeted/everyone/quietly/by the door.'],
    ['Ben 在教室里认真地摆好了画笔。','Ben/arranged/the brushes/carefully/in the classroom.'],
    '动作后先接宾语。quietly 和 carefully 修饰动作，表示用什么方式做。');
  assemble('短语动词的意思和宾语位置','拿起还是放下？','把名词替换为代词，观察它和动词小品词的位置。',
    ['桌上的盒子挡住视线，用 it 指代盒子。','Please/pick/it/up/for me.'],
    ['手里的书太重，用 them 指代书。','Please/put/them/down/on the bench.'],
    '这些可分短语动词的代词宾语放在动词和小品词之间，例如 pick it up。');
  assemble('不定式和动名词|功能和用途|活动名称和动词搭配','同一项活动，两种说法','从人物开始，按提示说明做什么和为什么做。',
    ['用 enjoy 表示爱好，再写出工具用途。','I/enjoy/drawing./I use this pen/to draw trees.'],
    ['用 want 表示打算，再写练习内容。','We/want/to swim faster./We practise/swimming every week.'],
    'enjoy、practise 后面用动词的 -ing 形式。want 后接 to 加动词，use ... to ... 可以说明用途。');
  assemble('规则与可能性的语气|情态动词和规则','把规则和可能性分开','先说规则，随后说明理由或可能出现的情况。',
    ['提醒同伴遵守馆内规则。','You/must not/run here./Someone/might fall.'],
    ['带伞可以自己决定。','You/do not have to/bring an umbrella./But it/may rain.'],
    'must not 表示禁止，do not have to 表示没有必要，may 与 might 在这里提示可能性。');
  assemble('应用写作中的读者和目的|书信的对象和格式|邀请与答复','让邀请信有来有回','分清发信人和收信人，把每一行放回它的位置。',
    ['Lin 写给朋友，邀请对方参观展览。','Dear Alex,/Would you like to visit our show?/It opens at ten on Saturday./See you soon,/Lin'],
    ['Alex 给 Lin 回信，先致谢再回应。','Dear Lin,/Thank you for inviting me./I would love to come./Best wishes,/Alex'],
    '开头写收信人，结尾署发信人的名字。请求或答复要符合写信目的。');
  assemble('立场与理由|部分赞同和保留意见|同一方案的收益与代价','整理班会上的发言','先亮明态度，再按提示补充证据或限制。',
    ['支持开设午休阅读室，先说好处再提代价。','I support the plan./It gives us a quiet place./However,/we need a helper every day.'],
    ['赞同目标，但对地点持保留意见。','I agree that we need more space./But/the hall is too noisy./Could we use Room 3?'],
    'however 和 but 后面的信息可能限制前面的赞同范围，不能只截取第一句。');
  assemble('追踪对话中的说话人|电话转接和留言|访谈中的有效追问','谁在电话另一端？','根据每次发言中新增的信息还原对话。',
    ['Ben 来电找 Mia，接电话的人请他留言。','Ben: May I speak to Mia?/Jo: She is out. Can I take a message?/Ben: Please ask her to call me./Jo: Sure.'],
    ['Mia 回电，Ben 根据新消息追问。','Mia: This is Mia returning your call./Ben: How was the show?/Mia: We won a prize!/Ben: What did you win it for?'],
    '先确定谁在说话，再跟踪 she、her 和 it 的指向。追问依赖前一句给出的新信息。');
  assemble('剧本台词和舞台提示|手势和话语的配合','排演一场迷你短剧','动作提示放在对应台词前，最后写出对方的回应。',
    ['先挥手，再邀请伙伴过来。','[Jo waves.]/Jo: Come over here!/[Ben walks over.]/Ben: What is it?'],
    ['先指向小路，再提醒伙伴。','[Ben points to a path.]/Ben: This way!/[Jo turns around.]/Jo: I see it now.'],
    '方括号里的文字是动作提示，不用念成台词。人物名帮助核对谁先做了什么。');
  assemble('人物传记的时间与成就|经历与具体事例|行动与人物品质','用行动写出人物特点','沿时间顺序列事实，最后再写可由这些事支持的评价。',
    ['关注练习过程。','In May, Jo joined the team./In June, she trained every day./In July, she won her first race./Her hard work paid off.'],
    ['关注帮助同伴的细节。','On Monday, Kit noticed a new pupil./On Tuesday, he showed her around./By Friday, they were friends./Kit was welcoming.'],
    '时间词组织事实，人物评价要能在具体行动中找到依据。');
  assemble('问候与称呼|自我介绍和介绍同伴|换人称改写介绍','把话筒交给同伴','问好后介绍人物，再补充他的爱好。留意说话人改变后哪些词要换。',
    ['Ben 向大家介绍自己。','Good morning!/I am Ben./I like chess./I play after school.'],
    ['Mia 向大家介绍 Ben。','Hello, everyone!/This is Ben./He likes chess./He plays after school.'],
    'I 是说话人本人。介绍 Ben 时用 he，一般现在时中的 like 和 play 也跟着改变。');
  assemble('引语与转述','换一位叙述者','按人物、话语或转述内容的顺序拼成一段。',
    ['Jo 原话里用 I 指自己。','Jo/said,/“I/am ready.”'],
    ['Ben 回忆 Jo 当时说的话。','Jo/said/that she/was ready.'],
    '原话里的 I 指 Jo，回忆当时状态可以写 she was ready。');
  assemble('关系从句|短语的中心词与修饰范围','让修饰语跟对人和物','先找中心词，再把说明它的从句贴在后面。',
    ['我认识制作这架风筝的女孩。','I know/the girl/who/made this kite.'],
    ['她展示的是昨天制作的风筝。','She showed us/the kite/that/she made yesterday.'],
    'who 或 that 引导的从句跟在被修饰的名词后面，先看它说明谁或什么。');
  assemble('too 和 enough 表示的条件','什么条件下能过门？','读懂门的宽度和箱子的关系，再用指定结构描述结果。',
    ['大箱子过不去，用 too。','The box/is/too wide/to fit through the door.'],
    ['小箱子能过，用 enough。','The box/is/narrow enough/to fit through the door.'],
    'too 放在形容词前，enough 放在形容词后。两种说法表达的条件正好相反。');

  const days=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
  const dayLine=(mask,index)=>repeat(7,i=>{
    const x=12+i*48;
    const art=rect(x,33,43,73,mask[i]?mint:paper,7)+txt(x+22,56,days[i].slice(0,3),ink,13)+
      (mask[i]?star(x+21,82):dot(x+21,82,4,'#bbced4'));
    return index===undefined?art:tap(index,i,art);
  });
  visual('时长与频率|频率副词|过去的习惯','一周里有几天去跑步？','拖动每周次数，再单独调整每次时长。比较过去和现在的日历，区分多久一次和每次多久。',
    [range('现在每周',0,7,3,'天'),range('每次时长',5,45,20,'分钟',5),choose('时间',['现在','以前'])],([n,m,old])=>{
      const order=[0,2,4,6,1,3,5],k=old?5:n,mins=old?15:m;
      const art=dayLine(order.map(i=>i<k))+txt(180,21,old?'Last year · one week':'This week',ink)+
        rect(18,132,324,16,sky)+rect(18,132,mins*k,16,teal)+txt(180,177,k+' days × '+mins+' min = '+mins*k+' min',ink);
      const times=['','once','twice','three times','four times','five times','six times','seven times'][k];
      const line=old?'I used to run five times a week.':n===0?'I never run now.':n===7?'I run every day.':'I run '+times+' a week.';
      return [art,line+(k?' Each run '+(old?'lasted':'lasts')+' '+mins+' minutes.':''),'How often 问频率。How long 问持续时间。'+(old?'used to 描述过去的习惯，未说明现在仍这样做。':'本周总时长是 '+k*mins+' 分钟。')];
    });
  visual('相对时间的参照点|星期、月份与跨日安排','从哪一天开始算？','以图中这一周的 6 月 3 日星期一为起点。点一个参照日，再把活动往前或往后移一两天。',
    [range('参照日序号',0,6,2),range('相隔',-2,2,1,'天')],([a,d])=>{
      const j=a+d,k=(j+7)%7,rel=['the day before yesterday','yesterday','today','tomorrow','the day after tomorrow'][d+2];
      const art=dayLine(days.map((_,i)=>i===a),0)+txt(180,20,'June · 3 – 9',ink)+
        repeat(7,i=>txt(34+i*48,125,i+3,ink,13))+pill(180,162,232,days[k]+' · June '+(3+j),blue);
      return [art,'Today is '+days[a]+'. The trip '+(d<0?'was':'is')+' '+rel+'.',
        '活动在 6 月 '+(3+j)+' 日，'+days[k]+'。'+(j<0?'已经退到上一周。':j>6?'已经进入下一周。':'参照日改变，相对时间对应的日期也要跟着变。')];
    });
  visual('日期和名次的序数词','比赛名次和报名号码','改变三名队员的用时，看看固定不变的号码与不断变化的名次有什么不同。并列用时按相同名次处理。',
    [range('Mia',10,20,13,'秒'),range('Ben',10,20,16,'秒'),range('Sam',10,20,12,'秒')],(a)=>{
      const rank=i=>a.filter(m=>m<a[i]).length,ord=['1st','2nd','3rd'];
      const art=a.map((v,i)=>place(0,i*55+12,
        rect(9,0,342,49,paper)+txt(45,30,['Mia','Ben','Sam'][i],ink)+rect(80,20,188,10,sky)+rect(80,20,v*9,10,teal)+
        txt(80+v*9,15,v+' s',blue,12)+txt(45,44,'No. '+(5+i),blue,11)+txt(310,32,ord[rank(i)],jade,19))).join('')+
        txt(180,192,'Shorter time → better place',ink,13);
      return [art,'Mia is number five. She finished '+['first','second','third'][rank(0)]+'.','号码是身份标记。Mia 前面有 '+rank(0)+' 人，她排第 '+(rank(0)+1)+'。'];
    });

  // A point in the past, an ongoing interval, and the reference time
  // are manipulated separately. The examples use different time frames.
  function timeFrame(cardName,title,kind){
    visual(cardName,title,'蓝条是画画的时间，橙点是另一个事件。拖动橙点越过蓝条的两端，比较句子。图中都是同一天下午。',
      [range('来电时间',0,12,7,'格'),range('画画时长',2,6,4,'格')],([k,d])=>{
        const stamp=t=>clock(840+t*10),finish=3+d,inside=k>=3&&k<finish;
        const art=card(11,13,338,175)+txt(180,36,'Mia · '+stamp(3)+' – '+stamp(finish),ink)+
          rect(108,66,d*24,37,blue,6)+txt(108+d*12,90,'draw',paper,14)+line(36,119,324,119,ink,2)+
          repeat(13,i=>line(36+i*24,114,36+i*24,125,ink,1)+(i%3?'':txt(36+i*24,144,stamp(i),ink,12)))+
          drag(0,line(36+k*24,46,36+k*24,117,orange,3)+dot(36+k*24,59,11,gold,ochre,2)+dot(36+k*24,60,21,'transparent'),24)+
          txt(180,173,'The phone rang at '+stamp(k)+'.',blue,14);
        const sentence=k<3?'Mia had not started drawing when the phone rang.':k===3?'Mia started drawing just as the phone rang.':
          inside?'Mia was drawing when the phone rang.':k===finish?'Mia finished drawing just as the phone rang.':'Mia had finished drawing before the phone rang.';
        return [art,sentence,kind===0?'把来电点放在两端之间。用 was drawing 描述当时正在进行的动作，rang 标明短事件。':
          '把来电点移到蓝条右侧。相对于过去的来电，画完这件事更早，写作 had finished。'];
      });
  }
  timeFrame('过去进行时','来电时正在做什么？',0);
  timeFrame('过去完成时','哪件事在过去的另一件事之前完成？',1);
  visual('现在完成时','从过去到现在的阅读记录','改变读完的册数，切换说话时的关注点。关注现在的累计成果和讲述具体过去时间，表达有什么区别？',
    [range('已读',0,5,2,'本'),choose('关注',['截至此刻','上周五'])],([n,past])=>{
      const art=card(10,10,340,180)+repeat(5,i=>place(49+i*65,96,rect(-23,-63,45,61,i<n?jade:sky,4)+
        line(-17,-59,-17,-5,ivory,2)+txt(0,-30,i+1,i<n?paper:blue,16)))+line(25,98,335,98,ink,4)+
        arrow(39,142,323)+dot(past?90:300,142,10,gold,ochre,2)+txt(90,172,'last Friday',blue)+txt(300,172,'now',blue);
      const count=n?pl(n,'book'):'no books';
      return [art,past?'I read '+count+' last Friday.':'I have read '+count+' so far.',
        past?'last Friday 是已经结束的过去时间。这里的 read 是过去式，读 /red/。':'so far 把过去的阅读积累到现在。have read 是现在完成时，read 是过去分词。'];
    });
  visual('被动语态|一般时中的被动语态','动作相同，镜头转向谁？','改变制作对象，再把镜头从制作者切换到成品。箭头指向动作的承受者。',
    [choose('聚焦',['制作者','成品']),choose('时间',['每周','昨天','明天']),range('作品数',1,3,1,'件')],([passive,t,n])=>{
      const obj=pl(n,'kite'),be=n===1?['is','was','will be'][t]:['are','were','will be'][t];
      const art=card(12,13,336,173)+(passive?rect(208,47,128,100,'none',8,ochre,2):rect(23,47,104,100,'none',8,ochre,2))+
        face(73,107,0)+arrow(141,94,196)+repeat(n,i=>place(272+(i-(n-1)/2)*34,89,path('M0-26L15-3L0 27L-15-3Z',[teal,blue,orange][i],ink)))+
        txt(272,134,obj,ink,13)+txt(180,34,['Every week','Yesterday','Tomorrow'][t],blue);
      const noun=n===1?'One kite':n===2?'Two kites':'Three kites';
      return [art,(passive?noun+' '+be+' made by Mia':'Mia '+['makes','made','will make'][t]+' '+obj)+' '+['every week','yesterday','tomorrow'][t]+'.',
        '制作者始终是 Mia。被动句让风筝作主语，' + (passive?'这里写 '+be+' made。':'切换到成品，观察 be 的数和时态。')];
    });
  visual('预算与收支记录|点餐购物中的确认|约数和数量上下限','给社团采购点心','预算 20 元，书面要求是 at least two apples 和 at most three sandwiches。修改清单，再核对小票。',
    [range('苹果',0,6,2,'个'),range('三明治',0,5,3,'份')],([a,s],show)=>{
      const cost=2*a+5*s,ok=a>=2&&s<=3&&cost<=20;
      const art=card(10,10,340,180)+txt(25,37,'Snack shop',blue,16,'start')+txt(329,37,'¥20',blue,16,'end')+
        repeat(a,i=>place(43+i*32,69,dot(0,0,12,coral)+line(0,-10,4,-18,jade,3)))+txt(329,75,'¥2 × '+a,ink,15,'end')+
        repeat(s,i=>place(43+i*36,110,path('M-14 6H14L-14-14Z',gold,ochre)+line(-14,10,14,10,jade,3)))+
        txt(329,115,'¥5 × '+s,ink,15,'end')+line(24,135,336,135,blue)+txt(28,163,'Total',ink,15,'start')+txt(329,163,'¥'+cost,cost>20?coral:jade,18,'end');
      return [art,'We need '+pl(a,'apple')+' and '+s+' sandwich'+(s===1?'':'es')+'.',
        ok?'三条要求都满足。'+(20-cost)+' yuan left.':[(a<2?'at least two 包括 2 个，但不能更少。':''),(s>3?'at most three 表示至多 3 份。':''),(cost>20?'超出预算 '+(cost-20)+' 元。':'')].join('')];
    },'按三条要求核对');
  visual('天气预报和活动条件','哪天可以在草地上读书？','英文约定为 No rain and below 30°C。改变预报，把活动移到满足两项条件的一天。',
    [choose('日期',['Mon','Tue','Wed']),range('周二气温',20,35,31,'℃'),choose('周二降雨',['无雨','有雨'])],([day,t,rain])=>{
      const temps=[26,t,33],wet=[true,!!rain,false];
      const art=repeat(3,i=>tap(0,i,place(11+i*116,11,rect(0,0,106,178,i===day?mint:paper,9,i===day?jade:sky,2)+txt(53,26,days[i],ink,14)+
        (wet[i]?dot(38,71,18,blue)+dot(58,64,22,blue)+dot(75,74,16,blue)+repeat(4,j=>line(28+j*15,95,23+j*15,109,blue,3)):dot(53,73,26,gold))+
        txt(53,142,temps[i]+'°C',ink,17)+txt(53,166,wet[i]?'Rain':'Dry',blue))));
      return [art,days[day]+': '+temps[day]+'°C and '+(wet[day]?'rain.':'no rain.'),wet[day]?'预报有雨，不能同时满足两个条件。':temps[day]>=30?'below 30 不包括恰好 30 度。':'没有降雨且低于 30 度，这一天符合约定。'];
    });
  visual('指示词的远近与单复数|用 have 和 has 表示拥有|主谓一致','近处和远处各有几本书？','调节书的数量，拖动书堆改变离说话人的距离。再从指认书本切换到说明归属。',
    [range('离我远近',0,1,0),range('书本数量',1,4,2),choose('观察',['指示','拥有'])],([far,n,own])=>{
      const x=far?275:91;
      const art=card(10,10,340,178)+person(65,106,blue,1.5)+person(293,106,jade,1.5)+txt(65,54,'I',blue)+txt(293,54,'Mia',jade)+
        line(26,160,333,160,ochre,5)+drag(0,repeat(n,i=>book(x,157-i*18,[blue,orange,jade,coral][i]))+dot(x,135,24,'transparent'),184)+txt(180,183,'Near me                     Far from me',ink,12);
      return [art,own?(far?'Mia has ':'I have ')+pl(n,'book')+'.':(far?(n===1?'That is':'Those are'):(n===1?'This is':'These are'))+(n===1?' a book.':' books.'),
        own?'约定每个人面前的书归自己。主语是 I 用 have，Mia 是第三人称单数，用 has。':'近处单数 this，复数 these。远处单数 that，复数 those。be 的形式还要和数量一致。'];
    });
  visual('亲属称谓和家庭树','从谁出发看一张家庭树？','下排两个孩子是兄妹。点击不同人物，看看同一个人为什么有不止一个家庭称谓。',
    [choose('说话人',['Eva','Tom','Leo','Mia'],3),choose('正在介绍',['Eva','Tom','Leo','Mia'])],([a,b])=>{
      const pos=[[77,55],[279,55],[77,150],[279,150]],ns=['Eva','Tom','Leo','Mia'];
      const kin=[['me','my husband','my son','my daughter'],['my wife','me','my son','my daughter'],['my mother','my father','me','my sister'],['my mother','my father','my brother','me']];
      const art=line(77,55,279,55,ink,2)+line(178,55,178,111,ink,2)+line(77,111,279,111,ink,2)+line(77,111,77,150)+line(279,111,279,150)+
        repeat(4,i=>tap(1,i,pill(...pos[i],100,ns[i],a===i?jade:b===i?ochre:blue)+txt(pos[i][0],pos[i][1]-22,i===a?'Speaker':i===b?'About':['mother','father','son','daughter'][i],ink,12)));
      return [art,ns[a]+': “This is '+kin[a][b]+'.”',a===b?'说话人正在介绍自己。':'把 '+ns[a]+' 作为参照，'+ns[b]+' 的称谓是 '+kin[a][b]+'。换说话人后重新沿线看一次。'];
    });


  // Evidence strips can be moved by touch, with a mouse, or by selecting
  // an item then its destination with the keyboard. Empty lanes accept drops.
  function sortEvidence(cards,title,story,groups,why){
    install(cards,title,(box,out,name,lesson)=>{
      const names=groups.map(g=>g[0]),items=groups.flatMap(([label,...items],index)=>items.map(s=>({index,s})));
      const quote=node('div','language-story',story);quote.lang='en';
      const lanes=node('div','language-lanes'),tray=node('div','language-inbox'),bar=node('div','language-tags');
      box.append(quote,node('p','','把短条移到对应栏。拖动左边的把手，也可以先点短条，再点栏名。'),tray,bar,lanes);
      const choices=[],rows=[],bins=[];
      let marked=null;
      function report(check=false){
        let moved=0,wrong=0;
        bins.forEach((list,k)=>{
          const n=list.children.length;
          if(k){
            moved+=n;
            choices[k].textContent=names[k-1]+' · '+n;
          }
          for(const item of list.children){
            const correct=items[rows.indexOf(item)].index===k-1;
            if(k&&!correct)wrong++;
            item.dataset.verify=!check||!k?'':correct?'ok':'move';
            item.querySelector('button').setAttribute('aria-pressed',String(item===marked));
          }
        });
        out.textContent=marked?'已选中 “'+marked.querySelector('button').textContent+'”。点栏名放下，或再次点短条取消。':
          check?(moved<items.length?'还有 '+(items.length-moved)+' 条留在上方。':wrong?'有 '+wrong+' 条与原文或分组标准不符。复查橙色短条。'+why:'全部放对。'+why):
          '已归入 '+moved+' / '+items.length+' 条。可以移动已经归过类的短条。';
      }
      const group='en-'+name;
      for(const [k,name] of ['移回上方',...names].entries()){
        const part=k?node('div','language-bin'):tray,choice=button(name,()=>{
          if(!marked){out.textContent='先点一条英文短条，再点栏名。';return}
          const old=marked;
          bins[k].append(old);marked=null;report();
          old.querySelector('button').focus({preventScroll:true});
        },'language-binhead');
        const bin=node('ul','language-sort language-stack');bin.setAttribute('aria-label',k?name:'待整理的短条');
        bins.push(bin);choices.push(choice);
        if(k){part.append(choice,bin);lanes.append(part)}else{part.append(bin);bar.append(choice)}
        if(typeof Sortable!=='undefined')Sortable.create(bin,{group,handle:'.language-grip',animation:matchMedia('(prefers-reduced-motion: reduce)').matches?0:140,
          ghostClass:'language-ghost',onEnd:()=>{marked=null;report()}});
      }
      items.forEach(({index,s})=>{
        const row=node('li'),handle=node('span','language-grip','⠿');
        handle.setAttribute('aria-hidden','true');
        row.append(handle,button(s,()=>{marked=marked===row?null:row;report()}));rows.push(row);
      });
      const seq=rows.map((r,i)=>i).sort((a,b)=>((a*5+3)%(rows.length+1))-((b*5+3)%(rows.length+1)));
      if(seq[0]===0)seq.push(seq.shift());
      seq.forEach(i=>bins[0].append(rows[i]));
      box.append(button('对照原文和分类依据',()=>{marked=null;report(true)},'language-check'));
      report();
    });
  }
  sortEvidence('表达的搭配和语义','为社团日记整理动作','We made lunch together. Later, we took a walk and did our homework.',
    [['make','a plan','a cake'],['take','a photo','a break'],['do','the dishes','some exercise']],
    '短语要整体积累。例如 make a plan 表示制定计划，take a break 表示休息，do the dishes 表示洗餐具。');
  sortEvidence('固定搭配和惯用语','校园广播里的两种 take','Dan took part in the race. His sister took care of the bags.',
    [['参加活动','take part in a match','take part in a show'],['照看对象','take care of a pet','take care of a child']],
    'take 后面的整体短语决定意思。part in 引出活动，care of 引出照看的对象。');
  sortEvidence('语境中的词义辨析|查词和义项选择','同一个 light，放在哪一页？','The room was full of light. My bag was light, too.',
    [['光线','in the morning light','a beam of light'],['重量轻','a light box','as light as a feather']],
    '先看 light 在句中是中心名词还是描述重量的形容词，再核对周围词语。');
  sortEvidence('已知信息与待查项|多份资料互证','两张通知能告诉我们什么？','Poster: Art walk, Friday. Meet by the gate.\nEmail: Friday at nine. Bring a pen.',
    [['两份都有','Friday'],['只在一份','a pen','the gate','nine o’clock'],['都未说明','a bus fare','a finish time']],
    '时间要分开核对日期、开始时刻和结束时刻。没有写到的细节应保留为待查项。');
  sortEvidence('事实与观点|书评和影评中的评价依据','给影评做边注','Our class watched Blue River. The film lasted 80 minutes. I loved the last scene.',
    [['可以直接查证','The film is called Blue River.','It lasted 80 minutes.'],['个人评价','The ending was lovely.','The music was too slow.']],
    '片名、时长可以核对，lovely 和 too slow 带有评价。评价需要说明理由。');
  sortEvidence('文化介绍的范围|节日名称和庆祝活动','给节日访谈标出范围','Lin: My family makes paper lanterns. In our class, some children write cards. Our school has a show.',
    [['Lin’s family','makes paper lanterns'],['Some classmates','write cards'],['The school','has a show']],
    '家庭、部分同学和学校是不同范围。一次访谈不能推广到每个家庭。');
  sortEvidence('交际意图与回应|一起做事的提议','给对话找到合适的回应','Ivy: Shall we fly a kite?\nBo: Sorry, I can’t today. How about tomorrow?',
    [['提出建议','Let’s go outside.','How about a game?'],['接受提议','That sounds great.','Yes, let’s!'],['婉拒','Sorry, I’m busy.','Maybe another time.']],
    'Shall we、Let’s 和 How about 都能发出提议。婉拒后还可以提出另一个时间。');
  sortEvidence('建议和问题对应|问题、对策与效果检查','给学习伙伴送对建议','Jo: I forget new words.\nAl: I miss the bus.\nNia: I can’t hear the teacher at the back.',
    [['Jo','Try a word diary.','Review yesterday’s words.'],['Al','Check the bus times.','Leave home earlier.'],['Nia','Sit nearer the front.','Ask the teacher to speak up.']],
    '每条建议都应针对当事人提出的困难。执行后再核对这个困难是否有所改善。');
  sortEvidence('人物动机和感受','读出人物为什么行动','Mina joined the play to make friends. At first her hands shook. After the show, she smiled and thanked everyone.',
    [['动机','to make friends'],['可见动作','her hands shook','she smiled'],['可能的感受','nervous at first','pleased at the end']],
    '动作是文中可观察到的证据。对心情的判断还要用 may 或 might 保留不确定性。');
  sortEvidence('学习目标与自我检查|从目标写到具体行动','把目标变成可检查的记录','My goal is to describe a route in English. I will practise after class and ask a partner to follow my directions.',
    [['学习目标','give clear directions'],['练习做法','draw a route','say the steps aloud'],['检查结果','my partner reaches the library','my partner takes a wrong turn']],
    '练习次数和独立效果要分开看。能否沿着说明找到终点可以用来检查表达是否清楚。');
  sortEvidence('职业称谓与工作内容','学校开放日来访者','A baker, a mechanic and a librarian tell the class about their work.',
    [['Baker','mix flour and water','bake bread'],['Mechanic','repair an engine','fit a new wheel'],['Librarian','lend books','help readers find a story']],
    '职业名称和动作一起记。注意工作中处理的对象，例如 bread、engine 和 books。');
  sortEvidence('思维导图的分支与层次|类别词和具体例子','给观察记录接上分支','A duck has a broad bill and two wings. It swims in ponds and can fly.',
    [['Looks','a broad bill','two wings'],['Places','ponds'],['Actions','swim','fly']],
    '每条分支使用同一种分类标准。身体部位、活动场所和动作不能混在同一层。');
  sortEvidence('因果证据|观察、试验与推论','两张阅读记录能证明因果吗？','One group read in a quiet room for 20 minutes and recalled 8 facts. Another read outside for 10 minutes and recalled 5.',
    [['条件差别','room or outdoors','20 or 10 minutes'],['实际记录','8 facts','5 facts'],['还待验证','Quiet alone caused the difference.','Time alone caused the difference.']],
    '两组的地点和时长同时改变。需要有更可比的记录才能单独判断某个因素。');
  sortEvidence('隐私与公开信息|沟通方式的选择','制作校园活动海报','A public poster announces a drawing day. The school will send individual seat numbers to registered pupils.',
    [['公开活动信息','event title','opening time','public hall'],['仅发给本人','personal seat number','private collection code']],
    '先明确谁需要这条信息。只为个人办理事务的编号应单独通知本人。');
  sortEvidence('诗歌意象与主题|比喻中的共同特征','先找画面，再说感受','The window is a silver eye.\nA pale moon watches the lane.\nThe little street sleeps.',
    [['眼前景物','window','moon','street'],['拟人或比喻','a silver eye','watches','sleeps'],['读者感受','a quiet evening','a peaceful mood']],
    '比喻把窗和眼睛联系起来，watches、sleeps 赋予景物人的动作。读者感受要能指回这些词。');
  sortEvidence('推断写作目的|从文本形式判断体裁','墙上贴的是哪一种文字？','Notice: Bring a hat on Friday.\nDiary: I loved the walk yesterday.\nInvitation: Will you join us next time?',
    [['告知与提醒','Bring a hat.','Meet at the gate.'],['个人回顾','I enjoyed the trip.','I felt tired.'],['邀请加入','Will you come?','Would you like to join us?']],
    '同一次活动可以写成通知、日记和邀请。留意要求、个人感受和对读者提出的请求。');
  sortEvidence('单元词表的栏目和标记|目录、附录和索引的查用','词典页面和书后索引','A word list gives spelling, sound and meaning. An index points to a page. A contents page lists units.',
    [['Word list','kite /kaɪt/ n. 风筝','run /rʌn/ v. 跑'],['Index','kites, pp. 12, 35','running, pp. 9, 42'],['Contents','Unit 1 · Sports','Unit 2 · Toys']],
    '查词义看词表，按关键词找相关页用索引，想了解整本书的单元安排先看目录。');
  sortEvidence('新闻导语与消息来源|第一人称日记中的见闻和感受','把消息来源写在旁边','I saw a new bus at school today. Our teacher said it would run on Monday. I felt excited.',
    [['亲眼看到','a new bus at school'],['别人告知','a Monday start'],['个人感受','excitement']],
    'I saw、our teacher said 和 I felt 分别说明见闻、转述和感受。');
  sortEvidence('申请信中的岗位与能力证据','为两个岗位整理经历','The school needs a tour guide and a poster designer. What evidence supports each application?',
    [['Tour guide','led visitors around the school','explained the route in English'],['Designer','drew the cover of a school book','designed a club poster']],
    '把之前完成的具体任务和岗位职责对起来，比只说 I am good at it 更有说服力。');
  sortEvidence('任务指令要求的回答形式','给任务单配上交付形式','Read the instruction word first. A list, a description and a reason need different kinds of answers.',
    [['List','bus, train, bike'],['Describe','The bus is long and red.'],['Explain why','I cycle because the park is nearby.']],
    'List 可以列项目，Describe 要写特征，Explain why 需要说明理由。');


  // The pronunciation boards are silent diagrams, with the sounds printed
  // beneath the exact spelling units. They use no system voice or microphone.

  function sounds(cards,title,guide,words,why){
    install(cards,title,(box,out,card,lesson)=>{
      const intro=node('p','',guide),menu=node('div','language-toolbar'),panel=node('div','language-sounds'),switches=node('div','language-nav');
      const sample=node('div','language-story'),left=node('div','language-strip'),right=node('div','language-strip');
      sample.lang='en';panel.append(left,right);box.append(intro,menu,panel,switches,sample);
      const pick=words.findIndex(([spelling])=>new RegExp('(?:^|[^A-Za-z])'+spelling.split('|').join('')+'(?:[^A-Za-z]|$)','i').test(lesson?.title||''));
      let current=pick<0?0:pick,other=(current+1)%words.length,visible=false,unit=1;
      function strip(row,n){
        const [spelling,sound]=words[n];
        row.replaceChildren();
        const units=spelling.split('|'),pron=sound.split('|');
        units.forEach((token,i)=>{
          const b=button('',null,'language-unit');
          b.append(node('b','',token||'·'),node('small','',visible||unit===i?(pron[i]||'—'):'…'));
          b.setAttribute('aria-label',(token||'空位')+'，位置 '+(i+1));b.setAttribute('aria-pressed',String(i===unit));row.append(b);
          if(i===unit)b.onclick=()=>{visible=!visible;render();row.children[i].focus({preventScroll:true})};
          else b.onclick=()=>{unit=i;visible=true;render();row.children[i].focus({preventScroll:true})};
        });
      }
      function render(){
        strip(left,current);strip(right,other);
        picks.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===current||i===other)));
        sample.textContent=words[current][2]+'\n'+words[other][2];
        reveal.textContent=visible?'只看选中的一列':'显示全部音标';
        const a=words[current][1].split('|')[unit],b=words[other][1].split('|')[unit];
        out.textContent=(a&&b?a===b?'这一列都读 /'+a+'/。':'这一列分别是 /'+a+'/ 和 /'+b+'/。':
          '横线表示这栏没有单独的音。')+(visible?why:'点另一列看对应读音，再点上方其他词换一组。');
      }
      const picks=words.map(([s],i)=>button(s.replaceAll('|',''),()=>{
        if(i!==current&&i!==other){current=other;other=i}
        else [current,other]=[other,current];
        visible=false;render();
      }));
      menu.append(...picks);
      const reveal=button('显示全部音标',()=>{visible=!visible;render()});
      switches.append(button('换下一组',()=>{
        current=(current+1)%words.length;other=(current+1)%words.length;
        visible=false;render();
      }),reveal);
      render();
    });
  }
  sounds('元音字母和元音组合|字母与实际读音','拼写一样，发音一样吗？','点两个词，让它们上下对齐。点亮相同位置，比较书写和读音。这里只做拼读示意。',
    [['b|oo|k','b|ʊ|k','Read a book.'],['m|oo|n','m|uː|n','Look at the moon.'],['f|oo|d','f|uː|d','We need food.'],['l|oo|k','l|ʊ|k','Look at me.'],['s|oo|n','s|uː|n','See you soon.']],
    '中间都是 oo，读音却有两组。结合整词记住它在这一词里的读法。');
  sounds('辅音和字母组合|辅音辨听','拆开读一读开头','观察开头一列。改变第一个音，保持后面的读音不变，看看词义是否也会改变。',
    [['sh|i|p','ʃ|ɪ|p','A ship sails.'],['ch|i|p','tʃ|ɪ|p','Eat a chip.'],['s|i|p','s|ɪ|p','Take a sip.'],['sh|o|p','ʃ|ɒ|p','Visit a shop.'],['ch|o|p','tʃ|ɒ|p','Chop the carrots.']],
    '这里按常见英式读音标示。sh 和 ch 各由两个字母组成，分别代表不同的辅音。');
  sounds('押韵和韵尾','把韵脚对齐','先点中间的元音，再看末尾的辅音。保留完整韵脚，尝试换掉开头。',
    [['r|ai|n','r|eɪ|n','Here comes the rain.'],['tr|ai|n','tr|eɪ|n','Here comes the train.'],['g|a|me','ɡ|eɪ|m','Play a game.'],['n|a|me','n|eɪ|m','Write your name.'],['p|ai|n','p|eɪ|n','I felt a little pain.']],
    '押韵要从重读元音一直比到结尾。中间都读 /eɪ/ 还不够，还要区分结尾的 /m/ 和 /n/。');
  visual('短元音和不发音的 e','加一个 e 后发生了什么？','切换词组，再把 e 推到末端。比较中间元音和整个词的意思。这些是常见例子。',
    [choose('词组',['cap','kit','cub','tap']),range('加上 e',0,1,0)],([i,k])=>{
      const base=['cap','kit','cub','tap'][i],phon=[['æ','eɪ'],['ɪ','aɪ'],['ʌ','juː'],['æ','eɪ']][i][k];
      const art=card(9,11,342,177)+repeat(3,j=>rect(48+j*67,50,58,65,j===1?gold:sky,9)+txt(77+j*67,93,base[j],ink,32))+
        tap(1,1-k,rect(250,50,58,65,k?mint:paper,9,jade,2)+txt(279,93,k?'e':'+',jade,32))+
        txt(180,152,'/'+phon+'/',blue,24)+txt(180,35,k?'The final e is silent.':'Three letters',ink,14);
      return [art,[['a red cap','a long cape'],['a first aid kit','a blue kite'],['a fox cub','an ice cube'],['a water tap','a roll of tape']][i][k],
        base+(k?'e':'')+' 中，'+(k?'结尾 e 没有单独的音。':'中间的元音较短。')+'切换另一组试试。不能把这个变化套到所有以 e 结尾的词上。'];
    });
  visual('词首辅音连缀|失去爆破|语流中的连读和弱读','把音连起来读','把两段声音移近，选择不同的词边界。观察连接的位置，再读短语。图中没有插入新的元音。',
    [choose('例子',['blue','big dog','pick it up','at home']),range('靠近',0,3,1)],([k,n])=>{
      const a=['b','big','pick','at'][k],b=['lue','dog','it up','home'][k],d=48-16*n;
      const art=card(12,13,336,173)+pill(125-d,81,109,a,blue)+pill(235+d,81,109,b,jade)+
        path('M'+(160-d)+' 104Q180 '+(159-10*n)+' '+(200+d)+' 104','none',ochre,3)+
        txt(180,161,['/b/ + /l/','/ɡ/ + /d/','/k/ + /ɪ/','/ət/ + /h/'][k],ink,19);
      return [art,['The sky is blue.','A big dog is here.','Pick it up, please.','I am at home.'][k],
        ['blue 词首的 /b/ 和 /l/ 连着读，不在中间加元音。','big 的 /ɡ/ 先形成阻碍，接 dog 的 /d/ 时前一个释放声可以不明显。','pick 的词尾辅音可以连到 it 的开头，再把 it 和 up 自然连起来。','at 在非重读位置常读 /ət/。弱读仍然保留这个词。'][k]];
    });
  visual('拼读和词重音|句子节奏与轻重音|重音和信息焦点','哪一拍更突出？','点一个音节或单词，把重拍移到这个位置。根据图形读一遍。试试改变重音后能否回应不同的问题。',
    [choose('材料',['pencil','today','I saw Sam.','Sam found it.']),range('重拍位置',1,3,1)],([k,n])=>{
      const parts=[['pen','cil'],['to','day'],['I','saw','Sam'],['Sam','found','it']][k];
      const active=n-1,missing=active>=parts.length;
      const art=card(9,12,342,175)+parts.map((s,j)=>{
        const x=180+(j-(parts.length-1)/2)*98;
        return tap(1,j+1,dot(x,66,j===active?32:15,j===active?gold:sky)+txt(x,134,s,j===active?jade:ink,j===active?24:19)+txt(x,165,j+1,blue,13));
      }).join('');
      const goals=k===2?['Who saw Sam?','Did you hear Sam?','Did you see Ben?']:['Who found it?','Did Sam lose it?','Did Sam find something else?'];
      return [art,missing?'这个词只有两个音节，请把重拍移回第 1 或第 2 拍。':k<2?'重拍试放在 '+parts[active]+'。':'Imagine the question: '+goals[active],
        k<2?(active===k?'和常见重音位置相符。':'换一拍再读。')+(k===0?'PEN-cil 的第一拍突出。':'to-DAY 的第二拍突出。'):
        '话语里可以把重拍移到想纠正或补充的信息上。突出 '+parts[active]+' 时，要看前面的问题是否与它对应。'];
    });
  visual('疑问语调|选择疑问句','用语调线画出问题','拖动右端改变尾音方向。试着用自己的声音跟着读，再切换问句，比较中性读法。图线只表示相对高低。',
    [choose('问句',['一般疑问','特殊疑问','二选一']),range('尾音方向',-1,1,1)],([k,d])=>{
      const phrases=[['Are','you','ready?'],['Where','is','Ben?'],['Tea','or','juice?']][k];
      const ys=k===2?[51,98,98-42*d]:[87,90,90-42*d];
      const art=card(10,10,340,179)+line(34,90,326,90,'#b6cfd2',1,'5 4')+
        line(68,ys[0],180,ys[1],jade,4)+line(180,ys[1],292,ys[2],jade,4)+
        repeat(3,i=>dot(68+i*112,ys[i],7,blue)+txt(68+112*i,166,phrases[i],ink,18))+
        grip(292,ys[2],1,-42,true);
      return [art,phrases.join(' ')+'  '+(d>0?'↗':d<0?'↘':'→'),
        ['中性的一般疑问句可以用尾升，表达询问。','普通的信息问句常见尾降，重音可能落在要问的内容上。','明确让对方二选一时，可以在第一项升起，在最后一项落下。'][k]+'实际语调会受意图影响。'];
    });
  visual('数词辨听与核对','分钟数是十几还是几十？','切换末尾部分，看看时钟分针怎样转动。按数字分组读出时间，再用英语复述确认。',
    [choose('开头',['thir','four','fif']),choose('词尾',['teen','ty'])],([a,b])=>{
      const mins=b?30+10*a:13+a;
      const art=card(10,10,340,179)+place(100,98,dot(0,0,74,paper,blue,3)+repeat(12,i=>place(0,0,line(0,-61,0,-69,ink,2),1,i*30))+
        place(0,0,line(0,0,0,-34,ink,5),1,240+.5*mins)+place(0,0,line(0,0,0,-60,jade,4),1,mins*6)+dot(0,0,5,ink))+
        txt(256,61,'8:'+mins,ink,23)+txt(256,98,[['thirTEEN','THIRty'],['fourTEEN','FORty'],['fifTEEN','FIFty']][a][b],blue,19)+
        txt(256,135,b?'ends in /i/':'ends in /n/',jade,15);
      return [art,'Do you mean eight '+[['thirteen','thirty'],['fourteen','forty'],['fifteen','fifty']][a][b]+'?',
        '单独范读中，-teen 常在后半更突出并以 /n/ 结尾，整十词一般前半突出。注意 forty 的拼写。真实句子还要结合上下文确认。'];
    });
  visual('英语字母和检索顺序|按字母位置核对拼写|字母的大小写与字形','第一处不同在哪里？','两个词从左到右逐字对齐。移动阅读框，先找第一处不同。改变大小写后，检索顺序会变吗？',
    [choose('词对',['cap / cat','sport / spoon','tree / trip','look / book']),range('第几位',1,5,1),choose('字形',['小写','大写'])],([m,k,u])=>{
      const [a,b]=[['cap','cat'],['sport','spoon'],['tree','trip'],['look','book']][m],d=[...a].findIndex((ch,i)=>ch!==b[i]);
      const art=card(10,11,340,178)+repeat(5,i=>tap(1,i+1,rect(31+i*61,34,55,121,i===k-1?gold:sky,8)+
        txt(58+i*61,71,(u?a.toUpperCase():a)[i]||'·',ink,24)+txt(58+i*61,127,(u?b.toUpperCase():b)[i]||'·',ink,24)+txt(58+i*61,175,i+1,blue,13)));
      return [art,k>Math.max(a.length,b.length)?'这个词对没有第 '+k+' 个字母。':'第 '+k+' 位是 '+(a[k-1]||'空位')+' 和 '+(b[k-1]||'空位')+'。',
        '第 '+(d+1)+' 位首次不同，比较 '+a[d]+' 和 '+b[d]+'。按字母表，'+(a<b?a:b)+' 排在前面。大小写不改变这里的先后顺序。'];
    });
  visual('动词的 -ing 拼写|第三人称单数动词的拼写','给动词装上词尾','切换主语和时间线索，观察词干是否要先变形。试试 run、make 和 study。',
    [choose('动词',['run','make','study','watch']),choose('语境',['I · often','She · often','She · now'])],([i,k])=>{
      const base=['run','make','study','watch'][i],parts=k===0?[base,'']:k===1?[['run','s'],['make','s'],['stud','ies'],['watch','es']][i]:[['runn','ing'],['mak','ing'],['study','ing'],['watch','ing']][i];
      const art=card(11,10,338,178)+pill(180,38,122,base,blue)+line(180,59,180,86,blue,2)+
        txt(178,119,parts[0],ink,27,'end')+txt(178,119,parts[1]||'·',coral,27,'start')+
        txt(180,161,['I often ...','She often ...','She is ... now.'][k],jade,16);
      return [art,['I often ','She often ','She is '][k]+parts.join('')+[' in the park',' paper boats',' English',' birds'][i]+(k===2?' now.':'.'),
        k===0?'主语 I 搭配一般现在时原形。':k===1?['直接加 s。','直接加 s。','辅音字母加 y 结尾，变 y 为 i 再加 es。','ch 结尾，加 es。'][i]:
        ['run 双写末尾 n 再加 ing。','make 去掉末尾不发音的 e 再加 ing。','study 保留 y 加 ing。','watch 直接加 ing。'][i]];
    });


  install('地图与路线','转弯时，谁的左边？',(box,out)=>{
    const guide=node('p','','小箭头是你面向的方向。读英文路线，边走边看地图。每次只前进一个街区。');
    const pathText=node('div','language-story');pathText.lang='en';
    const stage=node('div','language-map'),actions=node('div','language-toolbar'),footer=node('div','language-toolbar');
    const log=node('div','language-log');
    const paths=[
      ['Go straight. Turn right. Go two blocks. Turn left. Go one block.',[3,0]],
      ['Go one block. Turn left. Walk one block. Turn right. Go one block.',[0,0]],
      ['Turn right. Go one block. Turn left. Walk two blocks. Turn left. Walk one block.',[1,0]]
    ];
    const places=[[0,0,'Library'],[1,0,'Park'],[3,0,'Museum'],[0,1,'Shop'],[3,1,'Cafe'],[1,2,'School'],[2,2,'Pool']];
    const xy=([x,y])=>[50+87*x,52+73*y];
    let mission=0;
    const steps=[],poses=[[1,2,0]];
    function walk(dir){
      if(steps.length>=24){out.textContent='已经记录 24 步，退一步或重新出发。';return}
      let [x,y,d]=poses.at(-1);
      if(dir)d=(d+dir+4)%4;
      else {x+=[0,1,0,-1][d];y+=[-1,0,1,0][d]}
      if(x<0||x>3||y<0||y>2){out.textContent='前面已经是地图边界。先判断面向哪里，再试试转弯。';return}
      poses.push([x,y,d]);steps.push(dir);render();
    }
    const [left,go,right]=[button('↶ 左转',()=>walk(-1)),button('↑ 前进',()=>walk(0)),button('↷ 右转',()=>walk(1))];
    const back=button('退一步',()=>{if(steps.length){steps.pop();poses.pop()}render()});
    const check=button('核对目的地',()=>render(true),'language-check');
    const another=button('换路线',()=>{mission=(mission+1)%paths.length;poses.splice(1);steps.length=0;render()});
    actions.append(left,go,right);footer.append(back,another);
    const mapKeys={ArrowUp:0,ArrowLeft:-1,ArrowRight:1};
    stage.tabIndex=0;stage.setAttribute('role','group');stage.setAttribute('aria-label','校园地图。上箭头前进，左右箭头转弯。');
    stage.onkeydown=e=>{if(Object.hasOwn(mapKeys,e.key)){e.preventDefault();walk(mapKeys[e.key])}};
    box.append(guide,pathText,stage,actions,log,footer,check);
    function render(done=false){
      const here=poses.at(-1),[x,y,d]=here,location=places.find(([a,b])=>x===a&&y===b)?.[2]||'Crossing';
      let art=rect(0,0,360,238,'#deefe8')+repeat(4,i=>line(50+87*i,52,50+87*i,198,paper,17))+
        repeat(3,i=>line(50,52+i*73,311,52+i*73,paper,17));
      for(let i=1;i<poses.length;i++)art+=line(...xy(poses[i-1]),...xy(poses[i]),teal,5);
      art+=places.map(([a,b,text])=>{const [u,v]=xy([a,b]);return rect(u-33,v-42,66,24,(x===a&&y===b)?gold:sky,7)+txt(u,v-25,text,ink,13)}).join('');
      art+=place(...xy(here),dot(0,0,16,blue,paper,2)+path('M0 -12L10 9L0 4L-10 9Z',paper),1,d*90);
      stage.innerHTML='<svg viewBox="0 0 360 238" aria-hidden="true">'+art+'</svg>';
      pathText.textContent=paths[mission][0];
      log.textContent=steps.length?steps.map(i=>['左转','前进','右转'][i+1]).join(' · '):'从 School 出发，面朝上方。';
      back.disabled=!steps.length;
      const [u,v]=paths[mission][1];
      out.textContent='当前位于 '+location+'，面朝'+['上','右','下','左'][d]+'方。'+
        (done?(x===u&&y===v?'终点相同。再对照路线中的转弯和街区数，确认路径也一致。':'终点还没对上。turn 只改变朝向，不往前走。'):'先预测下一次前进会到哪里。');
    }
    render();
  });
  visual('位置与移动路径','沿着走，还是穿过去？','改变路线，移动进度。看人物和公园的相对位置，用 along、through 和 across 描述路径。',
    [choose('路径',['街边','公园','过桥']),range('进度',0,10,2,'格')],([p,k])=>{
      const x=42+27*k,y=[161,95,94][p];
      const art=rect(0,0,360,200,mint)+rect(22,24,316,100,'#a3d7a1',16)+
        repeat(5,i=>tree(50+i*64,63,.86))+rect(0,142,360,30,sky)+
        (p===2?rect(111,0,130,200,'#80bfd0')+rect(102,78,148,36,'#d3a571'):rect(20,83,322,24,'#e0cfa9'))+
        line(42,y,312,y,blue,3,'6 5')+drag(1,person(x,y,jade)+dot(x,y-12,22,'transparent'),27)+
        txt(180,194,['along the road','through the park','across the river'][p],ink,14);
      return [art,['Walk along the road.','Walk through the park.','Walk across the river on the bridge.'][p],
        ['along 说明沿线移动，公园一直在路线一侧。','through 的路线进入公园内部，再从另一侧出去。','across 强调从河的一侧到另一侧，桥是通行方式。'][p]];
    });
  visual('喜好与最爱|用 prefer 比较偏好','最喜欢和也喜欢','把喜欢程度画成三条彩带。试试让两种水果并列，再比较其中两种。这里分数只表示个人偏好。',
    [range('Apples',0,5,5,'分'),range('Pears',0,5,2,'分'),range('Oranges',0,5,4,'分')],(v)=>{
      const labels=['apples','pears','oranges'];
      const art=card(11,10,338,180)+repeat(3,i=>txt(27,54+55*i,labels[i],ink,15,'start')+
        repeat(5,j=>tap(i,j+1,dot(127+j*43,48+55*i,17,v[i]>j?[coral,jade,ochre][i]:sky)+txt(127+j*43,53+55*i,j+1,v[i]>j?paper:ink,13))));
      const max=Math.max(...v),top=labels.filter((fruit,i)=>v[i]===max);
      const phrase=v[0]===v[1]?'I have no preference between apples and pears.':'I prefer '+(v[0]>v[1]?'apples to pears.':'pears to apples.');
      return [art,phrase,max===0?'三项都是 0，不能据此说有最喜欢的水果。':top.length>1?'最高分并列，不能把其中一种称为唯一最爱。':'I like '+top[0]+' best. 比较两种时的偏好还不能代表三者中的最爱。'];
    });
  visual('用 can 表达能力|否定回答和补充说明','排练日的能力卡','切换说话人，更改单项能力。跟着卡片用英语回答两个问题，再合成一句完整介绍。',
    [choose('人物',['Mia','Ben','I']),choose('游泳',['不会','会'],1),choose('滑冰',['不会','会'])],([who,a,b])=>{
      const subject=['Mia','Ben','I'][who],pron=['she','he','I'][who];
      const art=card(9,9,342,179)+txt(180,34,subject,ink,17)+repeat(2,i=>{
        const v=[a,b][i];
        const picture=i?path('M-23 8L-13-10H2L12 4H26V13H-23Z',blue)+line(-28,18,27,18,ink,3):
          dot(8,-7,8,ochre)+path('M-27 6Q-17-4-7 6T13 6T33 6M-27 16Q-17 6-7 16T13 16T33 16','none',blue,3);
        return tap(i+1,1-v,place(94+i*173,89,rect(-67,-41,134,87,v?mint:sky)+picture+txt(0,39,i?'skate':'swim',ink,14)+pill(0,68,103,v?'can':'can’t',v?jade:blue)));
      });
      const intro=subject+' '+(a?'can':'can’t')+' swim'+(a===b?(a?' and skate.':' or skate.'):', but '+pron+' '+(b?'can':'can’t')+' skate.');
      return [art,intro,'Can '+(who===2?'you':subject)+' swim? '+(a?'Yes, '+pron+' can.':'No, '+pron+' can’t.')+' 同一人物做两件事，逐项核对能力。'];
    });
  visual('替代和反身指代','one、ones 能代替什么？','两位同伴各选一组球。调整每组数量和取球的人数，看看替代表达与反身代词如何变化。',
    [range('每组数量',1,3,2,'个'),choose('指向',['红组','蓝组']),choose('听众',['一人','一组人'])],([n,c,g])=>{
      const art=card(9,9,342,180)+repeat(2,i=>tap(1,i,place(95+171*i,65,rect(-74,-43,148,85,i===c?mint:sky,10)+
        repeat(n,j=>dot((j-(n-1)/2)*44,0,20,i?blue:coral,paper,2)))))+
        repeat(g?3:1,i=>person(180+(g?i-1:0)*55,177,i?blue:jade,1.2));
      return [art,'Choose the '+(c?'blue':'red')+' '+(n===1?'one':'ones')+' for '+(g?'yourselves':'yourself')+'.',
        'one 或 ones 看被代替的 ball 或 balls。yourself 或 yourselves 则看这句话是对一个人还是一组人说。'];
    });
  visual('并列与选择|不定代词和范围|陈述句和否定范围','两盏灯都亮吗？','点图里的开关。区分“两盏都亮”“只有一盏亮”“两盏都不亮”，再把否定放在 both 前。',
    [choose('A 灯',['灭','亮'],1),choose('B 灯',['灭','亮']),choose('表述',['直接描述','核对否定'])],([a,b,k])=>{
      const art=rect(0,0,360,200,'#173b4d')+[a,b].map((v,i)=>tap(i,1-v,place(91+i*178,83,line(0,-83,0,-19,paper,3)+
        (v?repeat(8,j=>place(0,0,line(0,-36,0,-47,gold,3),1,j*45)):'')+dot(0,0,30,v?gold:'#bdd2d6',paper,2)+
        pill(0,75,84,i?'B':'A',v?jade:blue)))).join('');
      const n=a+b;
      return [art,k?'“Not both lights are on.” '+(n<2?'True.':'False.'):['Neither light is on.','Only one light is on.','Both lights are on.'][n],
        'not both 只排除“两盏全亮”。两盏全灭也符合 not both。neither 则明确两盏都不亮。'];
    });
  visual('共同所有和分别所有','一辆车还是两辆车？','切换共用和各自拥有。观察车的数量以及所有格符号落在谁的名字后。',
    [choose('拥有方式',['共用','各自']),choose('物品',['车','书'])],([separate,item])=>{
      const art=card(10,10,340,180)+face(92,80,0)+face(268,80,1)+
        line(92,108,separate?92:180,136,jade,3)+line(268,108,separate?268:180,136,blue,3)+
        repeat(separate?2:1,i=>place(separate?92+i*176:180,162,item?book(0,4):
          dot(-25,0,12,sky,ink,2)+dot(25,0,12,sky,ink,2)+path('M-25 0L-3 0L18-18L-12-18Z M-3 0L-12-18M25 0L18-25H10','none',jade,3)));
      return [art,(separate?'Mia’s and Ben’s ':'Mia and Ben’s ')+(item?'book':'bike')+(separate?'s': ''),
        separate?'两人分别拥有物品，两个人名都带 ’s。':'两人共同拥有同一件物品，只在最后一个人名后加 ’s。'];
    });
  visual('感官词和观察描写|系动词与表语','观察这杯柠檬水','改变颜色、口味和温度，再切换感官，看看哪一种英语描述受影响。画面是虚构观察记录。',
    [choose('观察',['眼睛','味觉','触觉']),choose('颜色',['浅黄','橙色']),choose('味道',['酸','甜']),choose('杯子',['凉','温'])],([mode,c,t,h])=>{
      const art=card(8,8,344,182)+path('M122 34L140 152H220L238 34Z',sky,blue,3)+path('M132 70L145 147H215L228 70Z',c?orange:gold)+
        dot(221,62,27,ivory,ochre,2)+repeat(6,j=>place(221,62,line(0,0,0,-24,gold,3),1,j*60))+
        (h?path('M163 60Q153 49 163 41T163 22M185 60Q175 49 185 41T185 22','none',orange,2):
          rect(155,65,26,26,paper,5,'#7fb7c9')+rect(182,80,26,26,paper,5,'#7fb7c9'))+
        txt(180,178,[c?'orange':'pale yellow',t?'sweet':'sour',h?'warm':'cool'][mode],ink,15);
      return [art,['The drink looks '+(c?'orange.':'pale yellow.'),'The drink tastes '+(t?'sweet.':'sour.'),'The cup feels '+(h?'warm.':'cool.')][mode],
        'look、taste、feel 在这里连接主语和描述状态的形容词。只改口味，颜色和触感不必跟着变。'];
    });
  visual('艺术欣赏中的形式和感受|展签里的作品身份与展出地点','替小画廊布展','调整画面线条，移动作品的展出地点。区分展签上的事实和你自己对作品的感受。',
    [choose('线条',['平缓','起伏','锐角']),choose('展出地',['East Hall','West Hall']),choose('感受',['平静','活泼'])],([kind,hall,op])=>{
      const art=rect(0,0,360,200,'#dfe8ec')+rect(48,13,264,128,ochre)+rect(57,22,246,110,ivory,1)+
        repeat(4,j=>place(68,49+j*19,path(['M0 0C50-8 130 8 222 0','M0 0Q27-28 55 0T110 0T165 0T220 0','M0 0L27-18L55 0L82 18L110 0L138-18L165 0L193 18L220 0'][kind],'none',[blue,teal,ochre,coral][j],4)))+
        rect(43,150,274,38,paper)+txt(180,166,'Lines · Mia · 2024',ink,13)+txt(180,181,'Made in New Bay · '+(hall?'West':'East')+' Hall',blue,12);
      return [art,'The '+['gentle','wavy','sharp'][kind]+' lines make me feel '+(op?'lively.':'calm.'),
        '作品名、作者和制作地不因换展厅而改变。展出地点是 '+(hall?'West':'East')+' Hall。感受要用自己的观察支持。'];
    });
  visual('分数与带分数的读写','切开一份，再加一份','改变分母和取走的小块数。先用英语说出图中着色部分，再增加一个完整单位。',
    [choose('等分',['两份','三份','四份']),range('要取',1,3,1,'小块'),choose('额外完整单位',['无','一份'])],([d,k,w])=>{
      const n=d+2,num=Math.min(k,n-1);
      const art=card(10,10,340,180)+repeat(2,i=>place(94+172*i,79,repeat(n,j=>rect(-70+140*j/n,-32,140/n-2,64,(i?j<num:w)?teal:sky,3))+
        txt(0,65,i?num+' / '+n:w?'1':'0',ink,20)))+txt(180,84,'+',blue,19);
      const word=num===1?['one half','one third','one quarter'][d]:num+' '+(d===1?'thirds':'quarters');
      return [art,(w?'one and ':'')+word.replace('2 ','two ').replace('3 ','three '), (num<k?'这里保留不足一整份的部分，最多取 '+(n-1)+' 块。':'')+
        '先读整数，再用 and 接分数。分子大于 1 时，本例里的 third 或 quarter 用复数。'];
    });


  install('听写字母名与顺序','听写小便笺',(box,out)=>{
    const instruction=node('p','','配合本页录音使用。先选格数，再依次按字母。听到更正时点回原来的一格，单独修改。便笺不会评分。');
    const layout=node('div','language-nav'),slots=node('div','language-letters'),kb=node('div','language-keyboard'),tools=node('div','language-toolbar');
    const history=node('div','language-log');
    let n=5,current=0,letters=[],copy=null;
    const lens=[5,3].map(k=>button(k+' 格',()=>{n=k;letters=[];current=0;copy=null;render()}));
    layout.append(...lens);
    const positions=Array.from({length:5},(_,i)=>button('',()=>{current=i;render()}));
    slots.append(...positions);
    function write(c){
      letters[current]=c;
      if(current<n-1)current++;
      render();
    }
    for(const ch of 'ABCDEFGHIJKLMNOPQRSTUVWXYZ')kb.append(button(ch,()=>write(ch)));
    const clear=button('清除当前格',()=>{letters[current]='';render()});
    const save=button('留下这次记录',()=>{copy=letters.slice();render()});
    tools.append(clear,save);box.append(instruction,layout,slots,kb,tools,history);
    box.addEventListener('keydown',e=>{
      if(e.ctrlKey||e.metaKey||e.altKey)return;
      if(/^[a-zA-Z]$/.test(e.key)){e.preventDefault();write(e.key.toUpperCase())}
      if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
        e.preventDefault();current=Math.max(0,Math.min(n-1,current+(e.key==='ArrowLeft'?-1:1)));render();
        positions[current].focus({preventScroll:true});
      }
    });
    function render(){
      const changed=[];
      positions.forEach((b,i)=>{
        b.hidden=i>=n;
        b.textContent=letters[i]||'·';b.setAttribute('aria-pressed',String(i===current));
        b.setAttribute('aria-label','第 '+(i+1)+' 格，'+(letters[i]||'空白'));
        if(i<n&&copy&&letters[i]!==copy[i])changed.push(i+1);
      });
      lens.forEach((b,i)=>b.setAttribute('aria-pressed',String(n===[5,3][i])));
      save.disabled=Array.from({length:n},(_,i)=>!letters[i]).some(Boolean);
      history.hidden=!copy;
      if(copy)history.textContent='上次记录  '+copy.join(' · ');
      out.textContent='当前第 '+(current+1)+' 格。'+(copy?(changed.length?'改动了第 '+changed.join('、')+' 格。':'和上次记录相同。'):'可以按键盘上的英文字母，方向键左右移格。');
    }
    render();
  });
  const smallNumbers=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'];
  function underThousand(n){
    if(n>=100)return smallNumbers[Math.floor(n/100)]+' hundred'+(n%100?' and '+underThousand(n%100):'');
    if(n<20)return smallNumbers[n];
    return ['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'][Math.floor(n/10)]+(n%10?'-'+smallNumbers[n%10]:'');
  }
  visual('英文大数的分组与补位','没读出的数位填什么？','把百位或十位拨到 0，再观察英文读法和数字写法。图中采用常见的英式读法。',
    [range('千位',1,9,3),range('百位',0,9,0),range('十位',0,9,6),range('个位',0,9,2)],([a,b,c,d])=>{
      const low=b*100+c*10+d;
      const art=card(10,10,340,180)+[a,b,c,d].map((v,i)=>place(54+84*i,33,txt(0,0,['1000','100','10','1'][i],ink)+
        rect(-31,17,62,72,v?sky:gold)+txt(0,66,v,ink,32)+txt(0,122,v*10**(3-i),blue,15))).join('')+txt(95,112,',',ink,28);
      return [art,smallNumbers[a]+' thousand'+(low?(low<100?' and ':' ')+underThousand(low):''),
        a+','+String(low).padStart(3,'0')+' = '+(a*1000)+' + '+low+'。即便某一位没有单独念出，写数字时仍要让它占一格。'];
    });
  visual('副词的比较级和最高级','把跑步成绩写成一句话','移动两位队员的成绩，先在两人之间比较，再把第三人纳入。同样的距离，用时越短速度越快。',
    [range('Mia 用时',10,18,12,'秒'),range('Ben 用时',10,18,15,'秒'),choose('范围',['两人','三人'])],([a,b,k])=>{
      const times=k?[a,b,11]:[a,b],n=['Mia','Ben','Sam'];
      const art=card(11,11,338,178)+times.map((v,i)=>place(0,49+55*i,txt(48,5,n[i],ink,14)+rect(87,-12,v*12,22,i?blue:jade)+txt(321,5,v+' s',ink,13))).join('');
      const best=times.map((v,i)=>n[i]).filter((_,i)=>times[i]===Math.min(...times));
      return [art,k?(best.length===1?best[0]+' ran fastest.':'There was a tie for first place.'):
        a===b?'Mia ran as fast as Ben.':a<b?'Mia ran faster than Ben.':'Ben ran faster than Mia.',
        'fast 在这里修饰动作 ran。两人中更快写 faster，三人中唯一最快可写 fastest。注意横条表示用时。'];
    });
  visual('一般现在时的 be|形容词的位置与描述对象','人物、状态和地点','改变主语，再从人物身份切换到状态和位置，看看 be 与表语怎么变。',
    [choose('主语',['I','She','They']),choose('介绍',['身份','状态','地点'])],([a,k])=>{
      const x=[1,1,3][a];
      const art=outside()+rect(40,30,280,65,paper,7)+txt(180,56,'SCHOOL GATE',blue,18)+txt(180,80,'Art Club',jade,14)+
        repeat(x,j=>person(180+(j-(x-1)/2)*82,160,[jade,blue,ochre][j],1.5))+
        txt(180,186,k===0?(a===2?'young artists':'a young artist'):k===1?'happy':'at school',ink);
      return [art,['I am ','She is ','They are '][a]+[a===2?'young artists':'a young artist','happy','at school'][k]+'.',
        'be 随主语改变。'+['young 放在名词前，修饰 artist 或 artists。','happy 在 be 后面，说明主语的状态。','at school 表明人在什么地点。'][k]];
    });
  visual('规则词尾的发音','读出相同字母背后的不同结尾','切换 -s 和 -ed 词尾，再把词根换到另一列。观察单词末尾的音和多出来的音节。只显示发音示意。',
    [choose('词尾',['-s','-ed']),choose('词组',['第一组','第二组','第三组'])],([mode,k])=>{
      const item=[[['cat','s','t','s'],['dog','s','ɡ','z'],['bus','es','s','ɪz']],
        [['walk','ed','k','t'],['play','ed','eɪ','d'],['need','ed','d','ɪd']]][mode][k];
      const [stem,end,root,tail]=item;
      const art=card(11,10,338,179)+txt(180,55,stem,ink,29,'end')+txt(180,55,end,coral,29,'start')+
        blueTag(114,103,'/'+root+'/')+arrow(157,103,203)+pill(247,103,74,'/'+tail+'/',jade)+
        repeat(k===2?2:1,i=>dot(k===2?155+50*i:180,156,14,i?gold:teal));
      return [art,stem+end+'  ·  词干末音 /'+root+'/，词尾 /'+tail+'/。',k===2?'这里的词尾自成一个音节，所以比词干多一拍。':'这里的词尾紧接在词干后面，不另外增加音节。不要只看最后一个字母。'];
    });
  visual('意群和朗读停顿','停在哪两个词之间？','拖动停顿标记，让开头的时间或地点短语保持完整。按自己的划分试读，再和建议的意群比较。',
    [choose('句子',['时间','地点','条件']),range('停在第几词后',1,6,2)],([caseNo,i])=>{
      const phrases=['After the show we went home together','In our garden two birds are singing','If it rains we will stay inside'];
      const a=phrases[caseNo].split(' ');
      const art=card(10,10,340,180)+a.map((w,j)=>{
        const x=59+(j%4)*80,y=j<4?65:135;
        return tap(1,Math.min(j+1,6),rect(x-35,y-22,70,42,j<i?mint:sky,8)+txt(x,y+5,w,ink,14)+
          (j===i-1?line(x+38,y-22,x+38,y+22,coral,4):''));
      }).join('');
      const sentence=k=>a.slice(0,k).join(' ')+' / '+a.slice(k).join(' ')+'.';
      return [art,sentence(i),(i===3?'你保留了开头的完整意群。':'本例建议读作 '+sentence(3))+' 停顿应照顾意思，不能只按照行宽来切。'];
    });
  visual('诗行与音节安排','一行有几个音节？','改变诗行里的词。把每个圆点当作一拍，朗读后比较上下两行的音节数。',
    [choose('第一行',['small','quiet']),choose('第二行',['bright','golden'])],([a,b])=>{
      const lines=[[['A',1],[a?'quiet':'small',a+1],['bird',1],['flies',1]],[['A',1],[b?'golden':'bright',b+1],['star',1],['shines',1]]];
      const art=card(10,10,340,180)+lines.map((l,i)=>l.map(([word,n],j)=>{
        const x=57+82*j,y=45+84*i;
        return txt(x,y,word,ink,16)+repeat(n,k=>dot(x+23*(k-(n-1)/2),y+28,8,i?blue:jade));
      }).join('')).join('');
      return [art,'A '+(a?'quiet':'small')+' bird flies. A '+(b?'golden':'bright')+' star shines.',
        '两行分别为 '+(4+a)+' 和 '+(4+b)+' 个音节。quiet 和 golden 在这里各读两拍，flies 中的双元音只占一拍。'];
    });


  // Hold a sentence still while changing just one contextual constraint.
  // The learner can slide the boundary over the text to rehearse each chunk.
  function transform(cards,title,ask,fields,examples){
    install(cards,title,(box,out,name,lesson)=>{
      const nav=node('div','language-nav'),labels=node('div','language-effects');
      const note=node('p','',ask),stage=node('div','language-edit');
      const source=node('div','language-sentence'),result=node('div','language-sentence');
      source.lang=result.lang='en';
      const above=node('span','language-index'),below=node('span','language-index');
      stage.append(above,source,below,result);
      const mask=node('label'),bar=node('input'),count=node('b');
      bar.type='range';bar.min=0;bar.step=1;bar.setAttribute('aria-label','逐块显示改写结果');
      mask.append(node('span','','揭开'),bar,count);
      const buttons=[];
      let variant=0,mode=0;
      const target=lesson?.title||'';
      const initial=examples.findIndex(e=>e[0].length>2&&target.toLowerCase().includes(e[0].toLowerCase()));
      if(initial>0)variant=initial;
      const run=()=>{
        const [caption,from,...to]=examples[variant];
        const [after,details]=to[mode];
        const a=from.split('|'),b=after.split('|');
        if(a.length!==b.length)throw Error('Misaligned word chunks '+name);
        const n=Number(bar.value);
        const chunks=(words,hidden)=>{
          const row=[];
          words.forEach((s,i)=>{
            const el=node('span','',hidden&&i>=n?'•••':s);
            el.className=(hidden&&i>=n)?'language-covered':a[i]!==b[i]?'language-changed':'';
            row.push(el);
          });return row;
        };
        source.replaceChildren(...chunks(a,false));result.replaceChildren(...chunks(b,true));
        above.textContent='原句 · '+caption;below.textContent='改写 · '+fields[mode];
        count.textContent=n+' / '+b.length;bar.setAttribute('aria-valuetext','已显示 '+n+' 块，共 '+b.length+' 块');
        buttons.forEach((btn,i)=>btn.setAttribute('aria-pressed',String(i===variant)));
        options.forEach((btn,i)=>btn.setAttribute('aria-pressed',String(i===mode)));
        out.textContent=n<b.length?'先看上方标出的结构。把下方的句子说完整，再逐块揭开核对。':details;
      };
      const switchTo=(i,j)=>{
        variant=i;mode=j;
        bar.max=examples[i][1].split('|').length;bar.value=bar.max;run();
      };
      const options=fields.map((s,i)=>button(s,()=>switchTo(variant,i)));
      options.forEach(b=>labels.append(b));
      examples.forEach(([s],i)=>buttons.push(button(s,()=>switchTo(i,mode))));
      nav.append(...buttons);
      bar.oninput=run;
      const practice=node('div','language-toolbar');
      practice.append(button('盖住改写句',()=>{bar.value=0;run()}),button('揭开下一块',()=>{bar.value=Math.min(+bar.max,+bar.value+1);run()}));
      box.append(note,nav,stage,labels,mask,practice);
      switchTo(variant,mode);
    });
  }
  transform('间接疑问和宾语从句','问题装进另一句话','交换询问的场景，观察原来的问句怎样变成一句话中的一部分。遮住下方试着转述。',
    ['礼貌询问','说明想知道的事'],[
      ['问时间','When|does the bus leave?',['Could you tell me when|the bus leaves?','从句里把 the bus 移到动词前，去掉 does，动词用 leaves。'],['I wonder when|the bus leaves.','主句在陈述想知道的内容，整句用句号。']],
      ['问地点','Where|are the tickets?',['Do you know where|the tickets are?','整句的疑问语序在 Do you know，从句中主语在 are 前。'],['I wonder where|the tickets are.','where 引出地点信息，后面是 the tickets are。']],
      ['问是否','Is|the shop open?',['Could you tell me if|the shop is open?','一般疑问句变为间接问题时，这里用 if 引出。'],['I wonder whether|the shop is open.','whether 表示是否，从句用陈述语序。']]
    ]);
  transform('助动词和动词形式|附加疑问句','把一句话变成两种问题','对同一事实，先直接提问，再用句尾的短问句寻求确认。观察哪个词带着时态。',
    ['直接提问','句尾求证'],[
      ['习惯','Mia|plays|chess.',['Does Mia|play|chess?','does 显示第三人称单数，后面恢复 play。'],['Mia|plays|chess, doesn’t she?','主句肯定，附加问句用否定形式，Mia 对应 she。']],
      ['过去','They|visited|the farm.',['Did they|visit|the farm?','did 表示过去，visit 不再加 -ed。'],['They|visited|the farm, didn’t they?','跟随过去时用 didn’t。']],
      ['正在','Sam|is washing|the car.',['Is Sam|washing|the car?','把已有的 is 放到主语前。'],['Sam|is washing|the car, isn’t he?','假定 Sam 用 he，短问句复用 is。']]
    ]);
  transform('英语短缩形式的还原','把缩写展开再读一遍','观察相同的短缩形式在不同句子里代表什么。先切换句子，再试着还原和否定。',
    ['写出全形','写成否定'],[
      ['he’s + 状态','He’s|at home.',['He is|at home.','at home 说明所在位置，这里的 ’s 是 is。'],['He isn’t|at home.','is 后加 not，is not 可缩成 isn’t。']],
      ['he’s + 完成','He’s|finished the task.',['He has|finished the task.','这里表达已完成任务，’s 表示 has。'],['He hasn’t|finished the task.','现在完成时把 not 放到 has 后。']],
      ['they’re','They’re|ready.',['They are|ready.','’re 还原成 are。'],['They aren’t|ready.','are not 可以缩写成 aren’t。']]
    ]);
  transform('不规则动词的过去式和过去分词','动词怎样装进时间线？','同一个动作，分别写成昨天的经历和截至今天的成果。试着不用过去式去猜过去分词。',
    ['昨天','截至此刻'],[
      ['write','I|write|a note every day.',['I|wrote|a note yesterday.','write 的过去式是 wrote。'],['I|have written|three notes so far.','完成时需要 have 和过去分词 written。']],
      ['take','We|take|a photo every week.',['We|took|a photo yesterday.','过去发生的动作在此处用 took。'],['We|have taken|ten photos so far.','take 的过去分词是 taken。']],
      ['make','They|make|a card every year.',['They|made|a card yesterday.','make 的过去式是 made。'],['They|have made|six cards so far.','过去分词也写 made，但这里前面还有 have。']]
    ]);
  transform('感叹句的用法|感叹词表达的情绪','同一件事，怎样表达惊叹？','把画面换成不同的消息，分别突出名词短语和形容词。注意感叹词与后面内容的关系。',
    ['What 感叹句','How 感叹句'],[
      ['风筝升空','It is|a beautiful kite.',['Wow!|What a beautiful kite!','What 引出包含名词 kite 的词组。'],['Wow!|How beautiful the kite is!','How 后面先放形容词。Wow 在这里表示赞叹。']],
      ['比赛失利','It is|a disappointing result.',['Oh!|What a disappointing result!','Oh 要结合 disappointing 理解这里的失望。'],['Oh!|How disappointing the result is!','How 后面突出 disappointing，再交代主语。']]
    ]);
  transform('形式主语和形式宾语','把真正的动作移到句末','看上方讨论的是什么动作。切换框架后，观察 it 放在什么位置、动作移到了哪里。',
    ['形式主语','形式宾语'],[
      ['练习','To practise daily|is|useful.',['It|is useful|to practise daily.','it 先站在主语位置，真正被评价的动作在句末。'],['I find|it useful|to practise daily.','find 后的 it 是形式宾语，to practise daily 说明真正的内容。']],
      ['解释','To explain this rule|is|hard.',['It|is hard|to explain this rule.','it 在句首，真正的主语内容放到句尾。'],['We find|it hard|to explain this rule.','hard 描述解释规则的难度。']]
    ]);
  transform('it 强调句|副词修饰的范围','聚光灯打在哪里？','切换要突出的内容。比较强调结构与 only 的位置，留意 only 会加入排除其他可能的意思。',
    ['强调句','加入 only'],[
      ['人物','Mia|sent a card|on Monday.',['It was Mia|who sent a card|on Monday.','强调发卡片的人，who 后面保留动作和时间。'],['Only Mia|sent a card|on Monday.','突出只有 Mia 做了这件事。']],
      ['时间','Mia|sent a card|on Monday.',['It was on Monday|that Mia|sent a card.','把时间放进 It was ... that 之间。'],['Mia|sent a card|only on Monday.','only 紧靠时间，限定星期一。']]
    ]);
  transform('并列分句和主从关系|并列和补充信息','连接之后，信息关系变了吗？','把相邻的两件事连接起来。试着只陈述并列事实，再明确其中一种时间关系。',
    ['并列陈述','标出时间关系'],[
      ['同时','Mia was drawing.|Ben was reading.',['Mia was drawing,|and Ben was reading.','and 连接两件事，但不单独说明是否同时。'],['While Mia was drawing,|Ben was reading.','此版本假设两件事同时进行，用 while 引出时间。']],
      ['先后','Mia closed the book.|She left the room.',['Mia closed the book|and left the room.','两个动作的主语相同，可共用 Mia。'],['After Mia closed the book,|she left the room.','after 明确先关书再离开，主句里仍要有主语。']]
    ]);
  transform('冠词与特指|some 和 any','从第一次提到再次提到','先介绍一件物品。把它换成前面说过的那一件，或改成不确定数量的提问。',
    ['再次提及','询问有没有'],[
      ['apple','I have|an apple.',['I washed|the apple.','第一次听见 apple 用 an；再说同一个时用 the。'],['Do you have|any apples?','这里询问不确定数量，复数 apples 前可用 any。']],
      ['uniform','She bought|a uniform.',['She wore|the uniform.','uniform 开头是辅音 /j/，第一次提及时用 a。'],['Did she buy|any uniforms?','用 any 和复数名词询问有没有购买。']],
      ['water','There is|some water.',['I drank|the water.','water 在这里不可数。the water 特指刚才说的那份水。'],['Is there|any water?','在一般询问里常用 any，water 不加复数词尾。']]
    ]);
  transform('倒装句的还原','从镜头出发还是从人物出发？','把地点或方向放到句首，再观察名词主语和代词主语的位置。',
    ['突出地点或方向','换成人称代词'],[
      ['进门','The children|came|in.',['In|came|the children.','方向 in 放在前面，名词主语 the children 可以移到动词后。'],['In|they|came.','代词 they 通常放在动词前。']],
      ['开走','The bus|went|away.',['Away|went|the bus.','这里的倒装突出离开这一画面。'],['Away|it|went.','主语换成 it，顺序也要调整。']]
    ]);
  transform('so 或 such 引出的程度和结果','从程度走向结果','保持结果不变，切换形容词和名词短语，观察表示程度的词要跟着怎么换。',
    ['突出形容词','突出名词短语'],[
      ['一场雨','It was|a heavy shower.|We stayed inside.',['The shower was|so heavy|that we stayed inside.','so 后直接接形容词，that 引出结果。'],['It was|such a heavy shower|that we stayed inside.','such 后接含有名词的短语，不定冠词位于 such 后。']],
      ['一个谜','It was|an easy puzzle.|We solved it quickly.',['The puzzle was|so easy|that we solved it quickly.','so easy 描述难度。'],['It was|such an easy puzzle|that we solved it quickly.','名词 puzzle 是单数，保留 an。']]
    ]);
  transform('分词作定语|分词和逻辑主语','说明谁在做，谁接受动作','把从句缩短成分词结构。先判断人物或物件与动作的关系。',
    ['修饰名词','移到句首'],[
      ['孩子在等','The child|who is waiting outside|looks excited.',['The child|waiting outside|looks excited.','child 是 wait 的执行者，waiting outside 修饰 child。'],['Waiting outside,|the child|looks excited.','放在句首时，waiting 的执行者仍是主句主语 the child。']],
      ['玩具被修好','The toy|that was repaired yesterday|works well.',['The toy|repaired yesterday|works well.','toy 接受修理动作，用过去分词 repaired。'],['Repaired yesterday,|the toy|works well.','主句主语要能承接 repaired 描述的对象。']]
    ]);
  transform('分词形容词与感受者','刺激来自哪里？','把镜头从引起感受的事物移到感受者，比较描述两端所用的词形。',
    ['事物的特点','人的感受'],[
      ['interest','The story|interests|Mia.',['The story|is|interesting.','故事引起兴趣，用 interesting。'],['Mia|is|interested in the story.','Mia 感兴趣，用 interested。']],
      ['excite','The game|excites|Ben.',['The game|is|exciting.','游戏使人兴奋。'],['Ben|is|excited about the game.','这里是 Ben 感到兴奋。']]
    ]);
  transform('双宾语和宾语补足语|及物动词和不及物动词','动词后面装了哪些信息？','比较动词后两个位置。想想后面的短语是另一件东西，还是对前一个对象的补充。',
    ['看原来顺序','换一种表达'],[
      ['转交物品','Mia gave|Jo|a book.',['Mia gave|Jo|a blue book.','Jo 是接收者，a blue book 是物品，两个成分都是宾语。'],['Mia gave|a book|to Jo.','书作直接宾语，接收者可以用 to 引出。']],
      ['改变颜色','Mia painted|the box|blue.',['Mia painted|the box|light blue.','light blue 说明箱子被刷完后的颜色，是宾语补足语。'],['The box|turned|blue.','turn 在这句里表示变成，blue 描述主语的状态。']],
      ['门开了','Mia|opened|the door.',['Mia|opened|the front door.','open 后接宾语，表示把门打开。'],['The door|opened|slowly.','open 也可作不及物动词，slowly 说明方式。']]
    ]);


  transform('词根和派生词|推测生词含义','在词根两边装配新词','先认出不变的部分。换前缀和后缀后，观察新词在整句的哪个位置、表达什么意思。',
    ['加前缀','加后缀'],[
      ['help','It is|helpful|to ask.',['It is|unhelpful|to shout.','在 helpful 前加 un-，表示没有帮助。'],['She is|a helper|at the library.','help 加 -er 可以表示提供帮助的人。']],
      ['use','I|use|this jar.',['I|reuse|this jar.','re- 在这里表示再一次。reuse 是再次使用。'],['This jar|is useful|for storing pens.','use 加 -ful 后描述物品的用途。']],
      ['play','They|play|the video.',['They|replay|the video.','replay 表示再放一遍。'],['The|player|is ready.','-er 可以把动词变成表示人或设备的名词，完整语境才能确定所指。']]
    ]);
  transform('缩写和全称的选用','替不同读者解释缩写','同一份消息，在第一次出现和后续再次出现时，改用不同的写法。',
    ['第一次介绍','后文简写'],[
      ['PE','Our timetable includes|PE.',['Our timetable includes|physical education (PE).','先给全称和对应缩写，帮助新读者理解。'],['We have|PE on Monday.','前面已经说明过 PE 的全称，后文可以直接使用。']],
      ['AI','Our club studies|AI.',['Our club studies|artificial intelligence (AI).','第一次出现时把全称和缩写对应起来。'],['We discuss|AI every week.','读者已知道 AI 指什么，后文可以简写。']]
    ]);
  transform('同音异形词的拼写|双关表达中的两层意思','声音相同，文字怎样选？','先读原句，再看同一个声音如何切换语义。展开最后一个版本，解释两种拼写为什么能同时出现。',
    ['换一个含义','让两个含义相遇'],[
      ['see / sea','I can|see|a boat.',['The|sea|is calm.','see 表示看见，sea 指海，两词都读 /siː/。'],['Can you|see the sea|from here?','前一个表示看见，后一个是被看见的海。两个相同的声音连在一起。']],
      ['flower / flour','I bought|a flower|today.',['I bought|some flour|today.','flower 是花，flour 是面粉。要用上下文确定拼写。'],['The baker gave me|a flower|instead of flour!','把花和面粉放进同一个误会，读音相同，东西却换了。']]
    ]);
  transform('英美拼写变体','给两份校刊统一拼写','把句子换成一套拼写风格，再回到原句。核对变化的是字母还是物品。',
    ['英式写法','美式写法'],[
      ['海报','Use the|same|colour.',['Use the|same|colour.','英式常写 colour，保留字母 u。'],['Use the|same|color.','美式常写 color。两种拼写都表示颜色。']],
      ['场地','Meet me|at the sports|center.',['Meet me|at the sports|centre.','英式常写 centre，最后两个字母是 re。'],['Meet me|at the sports|center.','美式常写 center。这里指同一个运动中心。']]
    ]);
  transform('同形异音词的读法','同一个 bow，语境改变了读音','把词放进舞台和演奏两个场景。先读整句，再揭开押韵提示和近义说明。',
    ['加押韵提示','换成释义'],[
      ['演奏','The violinist|picked up|a bow.',['Here, bow|rhymes with|go.','指演奏用的弓。先看 violinist 和 picked up。'],['She picked up|the stick with hair|for playing her violin.','表示乐器的配件。']],
      ['谢幕','The violinist|took|a bow.',['Here, bow|rhymes with|now.','take a bow 表示鞠躬致意。'],['She|bent forward|to thank the audience.','同一拼写进入谢幕场景，表示动作。']]
    ]);
  transform('构词中的词类转化','同一个词，放回不同位置','观察相同的拼写如何在名词和动词之间转换。切换后检查复数或第三人称单数的词尾。',
    ['变成动词','变成复数名词'],[
      ['label','I made|a label|for the jar.',['Please|label|the jar.','祈使句中的 label 表示贴标签的动作。'],['I made|two labels|for the jars.','可数名词在 two 后面用复数。']],
      ['water','We need|water|for the plants.',['She|waters|the plants.','这里 water 作动词，第三人称单数加 s。'],['We crossed|the waters|of the bay.','这里 waters 指一片水域。一般指植物需要的水时不用复数。']]
    ]);
  transform('国名、居民称谓和来源形容词|地名的类别与指称','国家、城市和来源词','沿同一条旅行记录切换表达。区分国家、国家里的城市和描述来源的词。',
    ['所在城市','来源形容词'],[
      ['Canada','We flew to|Canada|last summer.',['We visited|Ottawa, a city in Canada,|last summer.','Ottawa 是城市，Canada 是国家。'],['We took|a Canadian train|last summer.','Canadian 在名词前说明来源。']],
      ['Japan','We went to|Japan|in May.',['We visited|Kyoto, a city in Japan,|in May.','Kyoto 是城市，Japan 是国家。'],['We saw|a Japanese garden|in May.','Japanese 在这个词组中说明园林风格。']]
    ]);
  assemble('道歉与补救','把一声抱歉落到行动上','按要求先道歉，再承担责任，最后提出具体的补救办法。',
    ['借来的书弄湿了。','I’m sorry./I left your book in the rain./I will replace it.'],
    ['迟到让同伴等了一会。','I’m sorry I’m late./I kept you waiting./Next time I will call if I am delayed.'],
    '道歉后要针对造成的实际影响提出补救，书弄湿和等人需要不同的回应。');
  assemble('安慰与鼓励','排一次同伴支持对话','让同伴先说出困难，接着表示理解，最后提出下一步能做的事。',
    ['一次比赛失利。','A: I missed the last shot./B: That must feel disappointing./B: Shall we practise together?'],
    ['在台上忘了词。','A: I forgot my lines./B: That happened to me once, too./B: Let’s read the first part together.'],
    '先回应对方的感受，再提供与困难有关的支持。');
  assemble('具体表达感谢','一张有细节的感谢卡','把帮助者放在开头，说清感谢哪件事，再说明它带来的帮助，最后署名。',
    ['感谢同学画路线。','Dear Flo,/Thanks for drawing the map./I found the hall in time./Best,/Jo'],
    ['感谢同学练习台词。','Dear Pat,/Thank you for practising with me./I felt calmer on stage./Best,/Ivy'],
    'for 后面交代具体帮助。末尾的一句结果可以让对方知道帮助起了什么作用。');
  assemble('演讲和倡议中的行动号召','给倡议写下可做的一步','先说问题，再提出行动，然后告诉伙伴何时、何地加入。',
    ['给低年级同学募集图书。','Our reading shelves are nearly empty./Please bring a book to share./Meet us at the library on Friday.'],
    ['让午休后的教室更整洁。','Old paper is piling up./Please sort it after lunch./Use the box by the classroom door.'],
    '行动号召应有清晰的动词和可以落实的条件，不能只说明问题。');
  assemble('格言与故事寓意','把故事放回道理前面','按先发生什么、人物做了什么、产生什么后果、得出什么道理整理故事。',
    ['留意小步积累。','Kit wanted to read a long book./He read two pages each day./Soon he finished the book./Small steps add up.'],
    ['留意先判断再行动。','Ben was in a hurry./He took the wrong bus./He got to school late./Look before you leap.'],
    '末句应能解释前面行动与结果的联系。先形成因果关系，再概括寓意。');
  assemble('从实际需要解释发明设计','看见问题，改造物品','先摆出使用者遇到的困难，再找出设计要求、改造方法和试用结果。',
    ['黑色书包在暗处难看清。','The bag was hard to see at dusk./We needed a visible mark./We added bright strips./Now it is easier to spot.'],
    ['水瓶在桌子上滚走。','The bottle rolled off the desk./It needed a stable base./We made a flat holder./Now the bottle stays in place.'],
    '每一个设计变化都应对应前面的需要，试用结果才能用来评估是否解决了问题。');
  assemble('文化词语的简短释义','给初次见面的读者作介绍','先给出中文名称和大类，再补充外形、用法或出现的场合。',
    ['介绍春联。','Chunlian are pairs of written lines./People put them on the two sides of a door./They are common at Spring Festival.'],
    ['介绍粽子。','Zongzi are rice dumplings./They are wrapped in leaves./Many families eat them during the Dragon Boat Festival.'],
    '先让读者知道是哪一类事物，再补充特点。many families 不等于所有家庭。');
  sortEvidence('复合名词的中心词','词尾决定它是哪一类东西吗？','A toy shop sells toys. A toy box holds toys. Group the words by the kind of thing they name.',
    [['A place to shop','toy shop','bookshop'],['A kind of box','toy box','lunch box'],['A kind of room','classroom','bedroom']],
    '这些例子右边的词决定主要类别，前面补充用途或内容。');
  sortEvidence('谜语中的区别性线索','谜语里哪一句能排除另一个？','Think of a cat and a duck. Separate the clues that fit only one from the clues that fit both.',
    [['Cat only','It says “meow”.','It has fur.'],['Duck only','It has a bill.','It has feathers.'],['Both','It has eyes.','It needs water.']],
    '两者都满足的线索仍然有用，但只有符合其中一个的线索能在这一对里作出区分。');


  install('请求的礼貌程度|沟通场合与语气|礼貌请求与许可','把请求交给谁？',(box,out,name)=>{
    let situation=name==='沟通场合与语气'?1:0,other=name==='请求的礼貌程度'?1:0,style=0;
    const head=node('p','','保持事情不变，切换谁来做和说话场合。观察两个角色之间的动作方向，以及答话该由谁来完成。');
    const stage=node('div','language-roles'),speech=node('div','language-talk');
    const options=node('div','language-options'),advice=button('核对行动者',()=>render(true),'language-check');
    const examples=[['open the window','window'],['move the chair','chair'],['turn on the light','light']];
    const sets=[];
    function control(label,choices,update){
      const row=node('div','language-toolbar');
      const buttons=choices.map((s,i)=>button(s,()=>{update(i);render()}));
      row.append(node('span','',label),...buttons);sets.push(buttons);options.append(row);
    }
    control('事情',['开窗','挪椅子','开灯'],v=>situation=v);
    control('谁来做',['我来做','请对方做'],v=>other=v);
    control('场合',['熟悉的同伴','初次见面的老师'],v=>style=v);
    function render(show=false){
      const partner=style?'Ms Lane':'Ben',subject=other?'you':'I',modal=style?'Could':'Can';
      const intro=style?'Excuse me, Ms Lane. ':'';
      const question=intro+modal+' '+subject+' '+examples[situation][0]+(style||other?', please?':'?');
      const answer=other?'Of course. I’ll do it now.':'Of course. Go ahead.';
      sets.forEach((buttons,j)=>buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String([situation,other,style][j]===i))));
      const object=[rect(148,46,64,64,sky,4,blue,2)+line(180,46,180,110,blue,2)+line(149,78,211,78,blue,2),
        path('M163 47V99H199V112M164 98V112','none',ochre,5)+line(163,88,199,88,ochre,5),
        dot(180,66,21,gold,ochre,2)+rect(170,88,20,16,ink)][situation];
      stage.innerHTML='<svg viewBox="0 0 360 152" aria-hidden="true">'+rect(0,0,360,152,sky)+card(11,9,338,132)+
        face(48,97,0)+person(311,97,blue,1.4)+txt(311,116,partner,ink,13)+object+
        arrow(other?279:81,78,other?226:134,teal)+txt(180,132,examples[situation][1],ink,12)+'</svg>';
      speech.replaceChildren(node('div','language-say','Mia · '+question),node('div','language-say',partner+' · '+answer));
      out.textContent=show?(other?'you 是听话人，Mia 在请求 '+partner+' 动手。':'I 指说话人 Mia，她在征求对方的许可。')+
        (style?'公共场合可以先说明称呼，再用较委婉的 Could。':'同伴之间也可以用 please 表示礼貌。'):
        '先看谁说话，再看情态动词后的主语。切换行动者，观察答复和箭头。';
    }

    box.append(head,stage,speech,options,advice);render();
  });
  install('写后校改','编辑一张活动通知',(box,out)=>{
    const brief=node('div','language-story','Club note · Poetry walk\nSaturday, 9:00 · Meet by the lake.\nBring a notebook.');
    brief.lang='en';
    const guide=node('p','','读者希望知道正确的日期、集合地点和要带的物品。点下方各条改动，查看通知如何变化。保留有效的修改，再对照原始记录。');
    const draft=node('div','language-story language-draft');draft.lang='en';
    const edits=node('div','language-toolbar');
    const controls=['校对星期','补集合地点','加上物品','把时间推迟一小时'];
    const flags=controls.map(()=>false),buttons=controls.map((label,i)=>button(label,()=>{flags[i]=!flags[i];render()}));
    edits.append(...buttons);
    box.append(brief,guide,draft,edits,button('逐项回查',()=>render(true),'language-check'));
    function render(check=false){
      const [day,place,gear,late]=flags;
      const changed=(s,k)=>node('span',flags[k]?'language-added':'',s);
      draft.replaceChildren('Join our poetry walk on ',changed(day?'Saturday':'Sunday',0),' at ',changed(late?'10:00':'9:00',3),'.',
        changed(place?' Meet by the lake.':'',1),changed(gear?' Bring a notebook.':'',2));
      buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(flags[i])));
      const failures=[!day&&'星期与记录不一致',!place&&'缺集合地点',!gear&&'没有写要带的物品',late&&'改动后的钟点没有依据'].filter(Boolean);
      out.textContent=check?(failures.length?'还要检查 '+failures.join('，')+'。':'星期和时间都对，集合地点和物品也交代清楚了。'):'已采用 '+flags.filter(Boolean).length+' 条修改。绿色处是现在稿件里的变化。';
    }
    render();
  });
  install('略读、寻读和细读','同一页活动指南，三种读法',(box,out)=>{
    const rows=[
      ['Book club','Meet in Room 3 on Tuesday. Bring a favourite story.'],
      ['Garden club','Meet by the gate on Friday. Gloves are provided.'],
      ['Art club','Meet in Room 6 on Tuesday. Bring paper, but leave paint at home.']
    ];
    let mode=0,query=0;const kept=new Set();
    const modes=node('div','language-toolbar'),terms=node('div','language-toolbar'),doc=node('div','language-reader');
    const search=['Tuesday','gate','Bring'];
    const buttons=['略读','寻读','细读'].map((s,i)=>button(s,()=>{mode=i;render()}));
    const keywords=search.map((s,i)=>button(s,()=>{query=i;render()}));
    const pins=[];
    for(let i=0;i<rows.length;i++){
      const row=node('div','language-paragraph'),pin=button(rows[i][0],()=>{
        if(kept.has(i))kept.delete(i);else kept.add(i);render();
      });
      const body=node('div');body.lang='en';row.append(pin,body);pins.push([pin,body]);doc.append(row);
    }
    modes.append(...buttons);terms.append(...keywords);
    box.append(node('p','','先找出有哪些社团，再定位周二的活动。把可能的记录点亮，最后细读，找出要求带纸的那一组。'),modes,terms,doc,
      button('核对所留记录',()=>render(true),'language-check'));
    function render(check=false){
      buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(mode===i)));
      keywords.forEach((b,i)=>b.setAttribute('aria-pressed',String(query===i)));
      terms.hidden=mode!==1;
      pins.forEach(([b,text],i)=>{
        b.setAttribute('aria-pressed',String(kept.has(i)));text.hidden=!mode;
        const sentence=rows[i][1],j=sentence.indexOf(search[query]);
        if(mode!==1||j<0)text.textContent=sentence;
        else text.replaceChildren(sentence.slice(0,j),node('mark','',search[query]),sentence.slice(j+search[query].length));
      });
      out.textContent=check?(kept.size===1&&kept.has(2)?'Art club 的日期与材料都相符。but 后面还说明颜料不用带。':
        '对照每行的时间和物品。只看到 Tuesday 还会保留两条，最后要按 paper 区分。'):
        ['略读时只看标题，先建立整页印象。','寻读时扫过同一个关键词，点栏名保留候选。','细读时回到整句，留意 but 后的补充或限制。'][mode]+' 已留 '+kept.size+' 条。';
    }
    render();
  });
  install('词汇记忆与主动回想','先回想，再换个语境',(box,out)=>{
    const words=[
      ['take a photo','拍一张照片','Mia took a photo by the gate.','在博物馆里先询问能否拍照。','May I take a photo here?'],
      ['keep a diary','写日记','Ben keeps a diary in English.','邀请同伴从今天开始写日记。','Let’s keep a diary from today.'],
      ['make a plan','制订计划','We made a plan for the visit.','询问同伴是否已经制订计划。','Have you made a plan yet?'],
      ['catch a bus','赶上公交车','I ran to catch a bus.','说明你明早需要赶一班公交车。','I need to catch a bus tomorrow morning.']
    ];
    const cue=node('div','language-story'),back=node('div','language-story'),track=node('div','language-index');
    back.lang='en';
    let index=0,stage=0,count=0;
    const queue=words.map((v,i)=>i);
    const nav=node('div','language-nav'),flip=button('',advance),repeat=button('稍后再练',()=>next(false)),known=button('我已独立说出',()=>next(true));
    nav.append(flip,repeat,known);box.append(track,cue,back,nav);
    function advance(){if(!queue.length){queue.push(0,1,2,3);count=0;stage=0;index=0}else stage++;render()}
    function next(ok){
      const current=queue.shift();if(!ok)queue.push(current);
      if(ok)count++;
      index=queue[0];stage=0;render();
    }
    function render(){
      track.textContent='本次已独立回想 '+count+' / 4 组';
      const item=words[index];back.hidden=!(stage%2);
      repeat.hidden=known.hidden=stage!==3;flip.hidden=stage===3;
      if(!item){
        cue.textContent='四组词块已过一遍。';
        out.textContent='这是你的自评。本次进度只在当前活动内保留。';
        flip.textContent='再来一轮';return;
      }
      cue.textContent=stage<2?item[1]:item[3];
      back.textContent=stage===1?item[0]+'\n'+item[2]:stage===3?item[4]:'';
      flip.textContent=['核对词块','进入新情境','查看示例'][stage]||'';
      out.textContent=['先不要翻开。根据中文意思说出一个完整的英文词块。','把词块放进刚才的例句读一遍。','不看前一张卡，用刚才的词块说一句新话。','可以有多种正确表达。对照后再决定是否需要重练。'][stage];
    }
    render();
  });


  // Two parallel readings of an authored example. Only the left column
  // is anchored. Reordering the right column changes the proposed pairing.
  function matchContexts(box,out,items){
    const guide=node('p','','右边是一组完整例句。拖动句子或用箭头，让左右两栏描述同一件事。对齐后换边复述。');
    const board=node('div','language-anchor'),anchors=node('div','language-aims'),lines=node('ol','language-sort language-match lab-sequence');
    const toolbar=node('div','language-toolbar');
    board.style.setProperty('--pairs',items.length);
    const aim=[],rows=[],marks=[];
    let side=0,cover=false;
    const flip=button('中英换边',()=>{side=1-side;cover=false;render()});
    const hide=button('盖住右栏',()=>{cover=!cover;render()});
    const check=button('核对语境',()=>{cover=false;render(true)},'language-check');
    const again=button('换一组位置',()=>{
      lines.append(lines.firstChild);cover=false;render();
    });
    toolbar.append(flip,hide,again);
    function render(verify=false){
      const order=[...lines.children];
      const wrong=order.filter((row,i)=>rows[i]!==row);
      hide.textContent=cover?'打开右栏':'盖住右栏';
      order.forEach((row,i)=>{
        const original=rows.indexOf(row);
        const [up,down]=row.querySelectorAll('button');
        up.disabled=!i;down.disabled=i===items.length-1;
        const value=items[original][1-side];
        const text=cover?'•••':value;
        up.setAttribute('aria-label','上移 '+text);down.setAttribute('aria-label','下移 '+text);
        row.querySelector('small').textContent=i+1;
        marks[original].textContent=text;aim[i].textContent=items[i][side];
        row.dataset.verify=verify?(rows[i]===row?'ok':'move'):'';
      });
      out.textContent=cover?'看左边，独立说出另一种语言的意思。准备好再揭开对照。':verify?
        wrong.length?'还有 '+wrong.length+' 行对不上。先检查第 '+(order.indexOf(wrong[0])+1)+' 行，找出它描述的人、物或动作。':
        '每行都对上了。试着把右栏盖住，用自己的例子复述左边的意思。':
        '数字只表示当前位置。调整右栏时，留意左栏的意思是否还对应。';
    }
    items.forEach((entry,i)=>{
      const fixed=node('div','language-aim'),row=node('li'),text=node('span','language-handle'),nav=node('div','language-match-nav');
      aim.push(fixed);rows.push(row);marks.push(text);
      anchors.append(fixed);nav.append(node('small'));
      for(const dir of [-1,1]){
        const b=button(dir===1?'↓':'↑',()=>{
          const other=dir===1?row.nextElementSibling:row.previousElementSibling;
          if(!other)return;
          dir===1?lines.insertBefore(other,row):lines.insertBefore(row,other);
          render();(b.disabled?row.querySelector('button:not(:disabled)'):b).focus({preventScroll:true});
        });
        nav.append(b);
      }
      row.append(text,nav);
    });
    lines.append(...rows.slice(1),rows[0]);board.append(anchors,lines);
    box.append(guide,board,toolbar,check);
    if(typeof Sortable!=='undefined')Sortable.create(lines,{handle:'.language-handle',animation:matchMedia('(prefers-reduced-motion: reduce)').matches?0:140,
      ghostClass:'language-ghost',onEnd:()=>render()});
    render();
  }

  pairings.set('english.pep-starting-line-g2l-distinguish-middle-temperature-labels-on-a-four-level-strip',[["暖和的午后","It is warm this afternoon."],["凉爽的早晨","It is cool this morning."]]);
  pairings.set('english.pep-three-lower-distinct-toy-names',[["把球滚过来","Roll the ball to me."],["抱一抱娃娃","Give the doll a hug."]]);
  pairings.set('english.jieli4-now-report-an-action-with-i-or-we-as-the-answering-speaker',[["我是新同学","I am new here."],["我们是新同学","We are new here."]]);
  pairings.set('english.and-or-choice-instructions',[["两样都带上","Bring a pen and a ruler."],["任选其一","Bring a pen or a ruler."]]);
  pairings.set('english.jieli6b-sense-p61',[["划一只小船","Row a little boat."],["排成一行","Stand in a row."]]);
  pairings.set('english.fltrp-seven-upper-distinct-pick-context',[["摘树上的苹果","Pick an apple from the tree."],["捡起掉在地上的苹果","Pick up the fallen apple."]]);
  pairings.set('english.yilin-eight-lower-remind-pair',[["提醒我带球","Remind me to bring the ball."],["这首歌让我想起家乡","This song reminds me of home."]]);
  pairings.set('english.fltrp-nine-upper-distinct-own-way',[["她总能如愿","She always has her way."],["这是回家的路","This is the way home."]]);
  pairings.set('english.pep-starting-line-g2l-choose-a-weather-word-rather-than-an-object-label-for-a-symbol',[["今天有风","It is windy today."],["我有一把伞","I have an umbrella."]]);
  pairings.set('english.pep-starting-line-g2l-separate-a-lets-invitation-from-a-speakers-i-want-choice',[["邀同学一起画","Let’s draw a boat."],["说自己想画","I want to draw a boat."]]);
  pairings.set('english.pep-three-lower-distinct-eat-drink',[["吃三明治","Eat a sandwich."],["喝牛奶","Drink some milk."]]);
  pairings.set('english.sense-verbs-see-look-hear-listen-for-task',[["我看见了一只鸟","I see a bird."],["看那只鸟","Look at the bird."],["我听见了铃声","I hear a bell."],["听音乐","Listen to the music."]]);
  pairings.set('english.tell-sharing-helping-and-listening-apart',[["两个人共用一本书","We share a book."],["我帮她找书","I help her find a book."],["我们听老师说话","We listen to the teacher."]]);
  pairings.set('english.tell-sharing-helping-and-listening-apart@english/en-comp-2025/599',[["和大家分享苹果","Share the apples."],["帮朋友一把","Help your friend."],["听同伴说话","Listen to your partner."]]);
  pairings.set('english.ar-or-use-common-word-anchors',[["车停在院子里","The car is in the yard."],["这是给你的","This is for you."]]);
  pairings.set('english.beijing-four-lower-choose-wh-ph-or-ck-to-finish-known-words',[["一只白鲸","A white whale"],["一张照片","A photo"],["一只黑鸭子","A black duck"]]);
  pairings.set('english.beijing-four-lower-keep-different-groups-in-a-holiday-report',[["一部分人在唱歌","Some people are singing."],["另一些人在跳舞","Others are dancing."]]);
  pairings.set('english.beijing-four-upper-animal-narrator-us',[["我们看见了一棵树","We saw a tree."],["她给我们拍了照","She took a photo of us."]]);
  pairings.set('english.beijing-four-upper-separate-final-er-from-er-inside',[["词尾有 er","My sister is here."],["词中有 er","It is a green fern."]]);
  pairings.set('english.jieli4-food-keep-an-unchanged-drink-with-its-new-temperature-word',[["一杯热茶","A cup of hot tea"],["一杯凉茶","A cup of cold tea"]]);
  pairings.set('english.jieli4-vocab-choose-rice-potato-or-soup-from-a-dish-description',[["一碗米饭","A bowl of rice"],["一颗土豆","A potato"],["一碗汤","A bowl of soup"]]);
  pairings.set('english.jieli4-vocab-distinguish-a-destination-there-from-motion-away-from-it',[["她站在那里","She is standing there."],["她走开了","She is walking away."]]);
  pairings.set('english.jieli4-vocab-distinguish-climb-from-get-down-in-a-model-scene',[["往上爬","Climb up the ladder."],["下来","Get down from the ladder."]]);
  pairings.set('english.jieli4-vocab-distinguish-tell-as-an-action-and-story-as-the-content',[["讲故事","Tell a story."],["一个有趣的故事","A funny story"]]);
  pairings.set('english.jieli4-vocab-identify-an-aunt-or-uncle-from-the-family-relationship',[["妈妈的姐姐","She is my aunt."],["爸爸的弟弟","He is my uncle."]]);
  pairings.set('english.jieli4-vocab-match-gym-and-playground-to-indoor-and-outdoor-school-sport-settings',[["在体育馆里","We are in the gym."],["在操场上","We are on the playground."]]);
  pairings.set('english.jieli4-vocab-read-a-railway-a-mountain-and-drive-in-separate-map-roles',[["火车经过的线路","The railway runs north."],["山很高","The mountain is high."],["开车去那里","We can drive there."]]);
  pairings.set('english.jieli4-vocab-read-careful-as-how-someone-works-and-deep-as-a-box-dimension',[["她做事小心","She is careful."],["水很深","The water is deep."]]);
  pairings.set('english.jieli4-vocab-read-next-as-coming-immediately-after-in-a-sequence',[["下一步关门","Next, close the door."],["在门的旁边","Stand next to the door."]]);
  pairings.set('english.jieli4-vocab-separate-a-drink-name-from-a-judgement-about-taste',[["饮品类别","Choose a drink."],["具体饮品","I like coffee."],["味道评价","It is yummy."]]);
  pairings.set('english.keep-the-place-and-the-object-apart-in-an-english-warning',[["把它拿过来","Bring it here."],["在那里等我","Wait for me there."]]);
  pairings.set('english.pep-four-lower-original-time-for-or-to',[["活动名称接在后面","It is time for lunch."],["动作接在后面","It is time to eat."]]);
  pairings.set('english.jieli5a-appendix-choose-between-finding-bringing-and-buying-from-the-action',[["在桌下找到了","I found it under the desk."],["把它带过来","Bring it here."],["花钱购买","I want to buy it."]]);
  pairings.set('english.jieli5a-appendix-recover-the-food-preference-follow-up-behind-what-about-you',[["追问年龄","I’m nine. What about you?"],["追问喜欢的颜色","I like red. What about you?"]]);
  pairings.set('english.jieli5a-appendix-separate-roll-as-an-action-from-race-as-an-event',[["参加一场比赛","Join the race."],["把球滚出去","Roll the ball."]]);
  pairings.set('english.jieli5a-appendix-tell-a-food-group-from-the-fruit-subgroup-on-labels',[["食物大类","We need some food."],["水果小类","Fruit is one kind of food."]]);
  pairings.set('english.jieli5a-jobs-distinguish-a-family-identity-answer-from-a-job-answer',[["询问人物身份","Who is that woman?"],["询问职业","What does she do?"]]);
  pairings.set('english.jieli5a-weekend-pick-go-swimming-or-go-to-the-cinema-from-the-purpose',[["参加游泳活动","Let’s go swimming."],["去电影院","Let’s go to the cinema."]]);
  pairings.set('english.jieli5b-combined-angry-bored-and-bad-in-separate-description-fields',[["小男孩生气了","The boy is angry."],["她觉得无聊","She is bored."],["这条消息不好","It is bad news."]]);
  pairings.set('english.jieli5b-combined-animal-bamboo-and-bear-in-a-label-key',[["动物大类","A bear is an animal."],["动物名称","I can see a bear."],["植物名称","This is bamboo."]]);
  pairings.set('english.jieli5b-combined-back-by-and-bring-through-an-object-handover',[["走回来","Walk back."],["在大树旁边","Sit by the tree."],["把书带过来","Bring the book here."]]);
  pairings.set('english.jieli5b-combined-build-buy-and-clever-in-a-team-record',[["动手建模型","Build a model."],["购买模型","Buy a model."],["主意很巧妙","It is a clever idea."]]);
  pairings.set('english.jieli5b-combined-horse-house-and-heavy-in-a-cartoon-inventory',[["牵一匹马","Lead a horse."],["走进房子","Go into the house."],["箱子很重","The box is heavy."]]);
  pairings.set('english.jieli5b-combined-lunch-and-noodle-in-a-menu-card',[["询问午餐","What’s for lunch?"],["一碗面条","A bowl of noodles"]]);
  pairings.set('english.jieli5b-combined-merry-christmas-and-wonderful-in-reply',[["节日问候","Merry Christmas!"],["对经历的评价","It was wonderful!"]]);
  pairings.set('english.jieli5b-combined-people-policeman-party-and-ready-in-a-report',[["人们聚在一起","People are together."],["一名男警察","A policeman"],["一次聚会","A party"],["已准备好","We are ready."]]);
  pairings.set('english.jieli5b-combined-piano-song-and-science-on-an-open-day-card',[["会弹的乐器","I play the piano."],["会唱的曲目","I know this song."],["在学校学的科目","We study science."]]);
  pairings.set('english.jieli5b-combined-play-games-and-play-sports-on-activity-cards',[["和伙伴玩游戏","We play card games."],["课后做运动","We play sports after school."]]);
  pairings.set('english.jieli5b-combined-strong-toy-and-take-in-a-paper-return-log',[["风力很强","The wind is strong."],["一件玩具","A toy"],["把它带走","Take it away."]]);
  pairings.set('english.jieli5b-combined-teach-think-and-try-in-a-feedback-log',[["教同伴跳舞","I teach Jo to dance."],["表达自己的看法","I think it is fun."],["试一试","Let me try."]]);
  pairings.set('english.jieli5b-combined-visit-weekend-and-year-in-an-invitation-record',[["拜访朋友","We visit friends."],["本周末","This weekend"],["明年","Next year"]]);
  pairings.set('english.jieli5b-combined-worry-and-be-afraid-of-in-a-speakers-report',[["感到担心","I worry about my friend."],["害怕黑暗","I am afraid of the dark."]]);
  pairings.set('english.jieli5b-direct-hamburger-roast-duck-and-the-great-wall',[["一份汉堡","A hamburger"],["一道北京菜","Beijing roast duck"],["著名地标","The Great Wall"]]);
  pairings.set('english.jieli5b-direct-holiday-trip-and-have-a-good-time-as-three-fields',[["假期将至","The holiday starts soon."],["短途旅行","We took a short trip."],["玩得愉快","We had a good time."]]);
  pairings.set('english.jieli5b-direct-mountain-and-beautiful-in-a-travel-caption',[["那是一座山","It is a mountain."],["景色很美","The view is beautiful."]]);
  pairings.set('english.jieli5b-direct-over-and-fence-in-a-paper-model-caption',[["房子四周的栏杆","A fence around a house"],["越过栏杆","Fly over the fence."]]);
  pairings.set('english.jieli5b-direct-photo-and-hobby-for-a-student-display',[["展示照片","Here is a photo."],["介绍爱好","Drawing is my hobby."]]);
  pairings.set('english.jieli5b-direct-yesterday-and-last-in-dated-and-final-position-uses',[["昨天见过她","I saw her yesterday."],["上周见过她","I saw her last week."]]);
  pairings.set('english.jieli5b-lex-choose-by-the-way-or-on-the-way-home-from-the-function-of-the-sentence',[["顺便问一句","By the way, how is Jo?"],["在回家路上","I met Jo on the way home."]]);
  pairings.set('english.jieli5b-lex-label-a-photo-that-shows-snow-without-counting-it-as-a-snowman',[["有许多雪","There is a lot of snow."],["有两个雪人","There are two snowmen."]]);
  pairings.set('english.jieli5b-lex-separate-find-as-an-outcome-from-feel-as-a-persons-reaction',[["发现了钥匙","I found my key."],["感到开心","I feel happy."]]);
  pairings.set('english.jieli5b-lex-tell-a-letter-greeting-from-the-exclamation-oh-dear',[["写信时的称呼","Dear Kim,"],["感叹麻烦事","Oh dear! I’m late."]]);
  pairings.set('english.jieli5b-lex-use-call-for-reaching-someone-and-talk-for-the-content-exchange',[["打电话联系","Please call me."],["一起交谈","Let’s talk about the trip."]]);
  pairings.set('english.jieli5b-lex-use-station-for-a-place-and-by-bus-for-a-transport-field',[["约定会合地点","Meet at the station."],["说明交通方式","I will go by bus."]]);
  pairings.set('english.jieli5b-review-match-a-verb-and-object-with-the-action-recorded-on-a-card',[["把衣服叠好","Fold the clothes."],["把地板扫干净","Sweep the floor."],["把窗户打开","Open the window."]]);
  pairings.set('english.pep-five-upper-original-food-and-drink',[["用餐吃的东西","I eat some bread."],["用餐喝的东西","I drink some juice."]]);
  pairings.set('english.pep-five-upper-original-from-and-make',[["食材的来处","These apples are from our farm."],["食材的用途","We use them to make a pie."]]);
  pairings.set('english.pep5b11-meaning-p76',[["一片叶子落下来","A leaf falls."],["秋季树叶变色","Leaves turn yellow in the fall."]]);
  pairings.set('english.pep5b11-sh-p26',[["以 ch 开始","A chair"],["以 sh 开始","A shoe"]]);
  pairings.set('english.pep5b11-turns-p62',[["大家轮流进行","Take turns."],["靠右边走","Keep to the right."]]);
  pairings.set('english.beijing-six-lower-answer-a-nurse-with-the-symptom-asked-about',[["用 I 作主语","I have a headache."],["用身体部位作主语","My head hurts."]]);
  pairings.set('english.beijing-six-lower-use-context-to-read-cold-and-a-cold',[["外面天气冷","It is cold outside."],["说自己感冒了","I have a cold."]]);
  pairings.set('english.distinguish-english-career-roles-with-want-to-be-from-actions-with-want-to',[["希望成为画家","I want to be an artist."],["希望画一幅画","I want to draw a picture."]]);
  pairings.set('english.fj6b-body-p17',[["胳膊疼","My arm hurts."],["膝盖疼","My knee hurts."]]);
  pairings.set('english.fj6b-body-p20',[["脖子疼","My neck hurts."],["双脚疼","My feet hurt."]]);
  pairings.set('english.fj6b-word-p74',[["眼睛不舒服","My eyes hurt."],["背疼","My back hurts."]]);
  pairings.set('english.fltrp-wusi-six-lower-distinct-cannot-help',[["忍不住笑","I can’t help laughing."],["帮他整理","I help him tidy up."]]);
  pairings.set('english.fltrp-wusi-six-lower-distinct-stripes-without',[["有一条长尾巴","An animal with a long tail"],["没有尾巴","An animal without a tail"]]);
  pairings.set('english.fltrp-wusi-six-upper-distinct-afford',[["钱不够","I can’t afford this bike."],["抽不出时间","I can’t spare an hour today."]]);
  pairings.set('english.fltrp-wusi-six-upper-distinct-collocations',[["先吃早餐","First, have breakfast."],["接着刷牙","Then brush your teeth."],["最后背好书包","Finally, put on your schoolbag."]]);
  pairings.set('english.fltrp-wusi-six-upper-distinct-family-links',[["我有一只猫","I’ve got a cat."],["他有两只猫","He’s got two cats."]]);
  pairings.set('english.fltrp-wusi-six-upper-distinct-sharing',[["说明一起使用的物品","We share a desk."],["点出一起使用的同伴","I share it with Mia."]]);
  pairings.set('english.jieli6b-look-p29',[["书拿在手里","She is holding a book."],["帽子戴在头上","She is wearing a hat."]]);
  pairings.set('english.jieli6b-sound-p6',[["奶酪里的 ch","Some cheese"],["绵羊里的 sh","A sheep"]]);
  pairings.set('english.jieli6b-tool-p9',[["画的对象","I draw a tree."],["画画的工具","I draw with a pencil."]]);
  pairings.set('english.pep-six-upper-original-gathering-together',[["两人一起去","I go with Jo."],["独自一人去","I go alone."]]);
  pairings.set('english.she54-six-upper-distinct-sports-verb',[["球类活动","We play tennis."],["游泳活动","We go swimming."],["体操活动","We do gymnastics."]]);
  pairings.set('english.tell-finally-after-waiting-from-the-last-step',[["终于等到车","The bus finally arrived!"],["最后一个操作步骤","Finally, close the box."]]);
  pairings.set('english.fltrp-seven-lower-distinct-proud-of',[["为同伴骄傲","I am proud of my team."],["为完成任务自豪","I am proud to finish the task."]]);
  pairings.set('english.fltrp-seven-lower-distinct-surprise-frame',[["表达惊讶的人","Jo was surprised."],["引起惊讶的结果","Jo was surprised at the result."]]);
  pairings.set('english.fltrp-seven-upper-distinct-reader-number',[["对一个人说","Ben, enjoy yourself."],["对一组人说","Everyone, enjoy yourselves."]]);
  pairings.set('english.fltrp-seven-upper-distinct-root-family',[["决定要走","We decide to leave."],["作出一个决定","We make a decision."]]);
  pairings.set('english.fltrp-seven-upper-distinct-self-referent',[["两个女孩自己做","The girls made it themselves."],["她自己做","She made it herself."]]);
  pairings.set('english.fltrp-seven-upper-distinct-stop-purpose',[["不再唱歌","They stopped singing."],["停下别的事去唱歌","They stopped to sing."]]);
  pairings.set('english.fltrp-seven-upper-distinct-symbol-versus-wait',[["代表一种含义","The star stands for hope."],["支持同伴","I stand by my friend."]]);
  pairings.set('english.fltrp-wusi-seven-lower-distinct-recipe-verb',[["给水果去皮","Peel the orange."],["把配料拌匀","Mix the ingredients."],["把果汁倒进杯子","Pour the juice into a cup."]]);
  pairings.set('english.fltrp-wusi-seven-lower-distinct-tech-vocabulary',[["给手机充电","Charge the phone."],["打开应用","Open the app."],["发出消息","Send a message."]]);
  pairings.set('english.fltrp-wusi-seven-upper-distinct-challenge-try',[["向同伴发起挑战","I challenged Ben to a race."],["接受对方挑战","He took up the challenge."]]);
  pairings.set('english.fltrp-wusi-seven-upper-distinct-money-perspective',[["我把尺借给你","I can lend you my ruler."],["我借用你的尺","May I borrow your ruler?"]]);
  pairings.set('english.fltrp-wusi-seven-upper-distinct-past-in-progress',[["一个人正在写","She was writing."],["多个人正在唱歌","They were singing."]]);
  pairings.set('english.fltrp-wusi-seven-upper-distinct-show-verbs',[["演员的动作","The actors performed."],["观众的反应","The audience clapped."],["剧场的安排","The theatre opened at six."]]);
  pairings.set('english.pep-seven-upper-distinct-house-work',[["完成作业","I do my homework."],["做家务","I help with the housework."]]);
  pairings.set('english.pep-seven-upper-distinct-like-similar',[["和另一幅画相似","It is similar to the other picture."],["和我的画不同","It is different from mine."]]);
  pairings.set('english.pep-seven-upper-distinct-wish-actions',[["点蜡烛","Light the candles."],["许愿","Make a wish."],["唱生日歌","Sing a birthday song."]]);
  pairings.set('english.separate-an-ongoing-interest-from-would-love-to-in-a-club-email',[["日常爱好","I love drawing."],["表达这次意愿","I’d love to join the art club."]]);
  pairings.set('english.sflep-seven-upper-choose-is-or-are-when-counting-containers',[["问饮料本身","Is there any tea?"],["问复数容器","Are there any cups?"]]);
  pairings.set('english.she54-seven-lower-distinct-polite-comparison',[["两人比较","Jo spoke more politely than I did."],["三人中最有礼貌","Jo spoke the most politely of the three."]]);
  pairings.set('english.she54-seven-upper-distinct-study-action',[["查单词","Look up a word."],["记笔记","Take notes."],["复习一节课","Review a lesson."]]);
  pairings.set('english.sport-collocations-good-at-for-and-with',[["擅长某事","He is good at chess."],["对什么有益","Walking is good for us."],["善于与孩子相处","She is good with children."]]);
  pairings.set('english.yilin-seven-lower-distinct-chat-over',[["边吃饭边谈","We talked over lunch."],["在桌子上方","A lamp hangs over the table."]]);
  pairings.set('english.yilin-seven-lower-distinct-grouped-words',[["每天做的事","I read every day."],["日常用品","These are everyday objects."]]);
  pairings.set('english.yilin-seven-lower-distinct-habitat-home',[["野生动物的家园","The forest is home to owls."],["人的住址","Her home is in town."]]);
  pairings.set('english.yilin-seven-lower-distinct-hand-made',[["说明材料","It is made of paper."],["说明制作方法","It is made by hand."]]);
  pairings.set('english.yilin-seven-lower-distinct-worth-entry',[["标出价值","The vase is worth ten pounds."],["给出推荐","The museum is well worth a visit."]]);
  pairings.set('english.yilin-seven-upper-distinct-festival-sequence',[["布置房间","We decorate the room."],["纪念诗人","We remember the poet."],["家人团聚","Our family gets together."]]);
  pairings.set('english.yilin-seven-upper-distinct-length-last',[["持续多长时间","The show lasts an hour."],["上一次的活动","We went to the last show."]]);
  pairings.set('english.yilin-seven-upper-distinct-price-verbs',[["人花钱买书","I spent ten yuan on the book."],["人付款买书","I paid ten yuan for the book."],["书值多少钱","The book cost me ten yuan."]]);
  pairings.set('english.yilin-seven-upper-distinct-saving-idiom',[["为意外留备用金","Save for a rainy day."],["真正在下雨","Take an umbrella on a rainy day."]]);
  pairings.set('english.yilin-seven-upper-distinct-sweet-tooth',[["爱吃甜食","I have a sweet tooth."],["牙齿疼","My tooth hurts."]]);
  pairings.set('english.choose-an-english-frame-for-pain-hurt-and-sore',[["以部位作主语","My arm hurts."],["用形容词描写","I have a sore arm."],["用名词说明","I have a pain in my arm."]]);
  pairings.set('english.compare-english-quantities-with-more-less-and-fewer',[["数量更少的杯子","We need fewer cups."],["用量更少的水","We need less water."],["再多一点水","We need more water."]]);
  pairings.set('english.distinguish-an-experiencer-from-a-cause-in-ed-and-ing-adjectives',[["引起兴趣的事","The game is interesting."],["产生兴趣的人","I am interested in the game."]]);
  pairings.set('english.distinguish-auxiliary-be-do-have-from-main-verbs',[["正在进行","I am drawing."],["一般疑问","Do you draw?"],["已完成","I have drawn a picture."]]);
  pairings.set('english.fltrp-eight-lower-distinct-all-over',[["浑身湿透","She was wet all over."],["遍及世界","The news spread all over the world."]]);
  pairings.set('english.fltrp-eight-lower-distinct-cannot-help',[["情不自禁","I can’t help smiling."],["帮助别人","I help Mia carry books."]]);
  pairings.set('english.fltrp-eight-lower-distinct-carry-research',[["开展调查","Carry out a survey."],["搬动箱子","Carry a box."]]);
  pairings.set('english.fltrp-eight-lower-distinct-hardly-frequency',[["认真努力","They worked hard."],["几乎不工作","They hardly worked."]]);
  pairings.set('english.fltrp-eight-lower-distinct-others-set',[["一部分其他人","Some stayed. Others left early."],["其余所有人","Five stayed. The others left."]]);
  pairings.set('english.fltrp-eight-lower-distinct-reading-display',[["仪器显示","The display reads 25°C."],["阅读说明","Read the instructions."]]);
  pairings.set('english.fltrp-eight-lower-distinct-shoulder-verb',[["身体部位","My bag is on my shoulder."],["承担责任","We shoulder the responsibility."]]);
  pairings.set('english.fltrp-eight-upper-distinct-block-entry',[["一个街区","Walk one block."],["阻挡道路","A tree blocks the road."]]);
  pairings.set('english.fltrp-eight-upper-distinct-blown-away',[["使我赞叹","Her performance blew me away."],["被风吹走","The wind blew my hat away."]]);
  pairings.set('english.fltrp-eight-upper-distinct-stick-plan',[["粘贴一张便条","Stick a note here."],["坚持一个计划","Stick to the plan."]]);
  pairings.set('english.fltrp-wusi-eight-upper-distinct-communication-partner',[["告诉某人","Tell Mia the news."],["说出一句话","Say hello to Mia."]]);
  pairings.set('english.fltrp-wusi-eight-upper-distinct-how-or-more',[["说明这种做法的结果","This way, we save time."],["补充另一项优点","What’s more, it costs less."]]);
  pairings.set('english.fltrp-wusi-eight-upper-distinct-question-link',[["一个关于雨的问题","A question about rain"],["问题的答案","The answer to the question"]]);
  pairings.set('english.frame-an-english-event-with-happen-in-or-hit-a-place',[["事情发生的地点","The storm happened in Maytown."],["受到影响的地点","The storm hit Maytown."]]);
  pairings.set('english.good-read-trace-the-direction-of-an-adaptation-credit',[["作为依据的原作","The story is the basis for the film."],["改编而成的电影","The film is based on the story."]]);
  pairings.set('english.kepu8-lower-agree-on-shared-plan',[["共同定下方案","We agreed on a date."],["同意某人的观点","We agreed with Mia."]]);
  pairings.set('english.kepu8-lower-compound-rainstorm',[["复合词指暴风雨","A rainstorm is coming."],["普通小雨","We had light rain."]]);
  pairings.set('english.kepu8-lower-context-run-business',[["经营一家小店","They run a shop."],["沿街跑步","They run down the street."]]);
  pairings.set('english.kepu8-lower-exclamation-verb-degree',[["感叹程度","How clever she is!"],["突出一个人","What a clever girl!"]]);
  pairings.set('english.kepu8-lower-hardly-frequency',[["经常去","He often visits."],["几乎不去","He hardly ever visits."]]);
  pairings.set('english.kepu8-lower-lap-vs-laptop',[["膝盖上方的位置","The cat sat on my lap."],["便携电脑","I closed my laptop."]]);
  pairings.set('english.kepu8-lower-poet-versus-playwright',[["诗人","The poet wrote a poem."],["剧作家","The playwright wrote a play."]]);
  pairings.set('english.kepu8-lower-pound-money-or-mass',[["价格为三英镑","It costs three pounds."],["重量为三磅","It weighs three pounds."]]);
  pairings.set('english.kepu8-lower-search-location-versus-object',[["搜查某个范围","We searched the garden."],["寻找具体目标","We searched for a key."]]);
  pairings.set('english.kepu8-lower-state-context-senses',[["地理上的州","We drove across the state."],["物品的状态","The bike is in a poor state."]]);
  pairings.set('english.kepu8-lower-translate-versus-translation',[["翻译这一动作","Please translate the note."],["译文这一成果","Read my translation."]]);
  pairings.set('english.kepu8-lower-weigh-and-ton',[["表示重量的动词","How much does it weigh?"],["重量单位","It weighs a ton."]]);
  pairings.set('english.ljpep-eight-upper-distinct-team-idiom',[["令人失望","I won’t let my team down."],["把东西放低","Let the rope down slowly."]]);
  pairings.set('english.pep8-communicate-read-make-up-as-reconciling-after-a-disagreement',[["编一个故事","Make up a story."],["争执后和好","They argued, then made up."]]);
  pairings.set('english.read-warn-others-to-as-reported-advice-not-completed-action',[["接到提醒的人","The coach warned Ben."],["被告知的行动","The coach warned him to slow down."]]);
  pairings.set('english.sh8-appendix-file-whether-and-agree-with-by-decision-status',[["是否还没决定","I wonder whether to join."],["已经认同","I agree with my partner."]]);
  pairings.set('english.sh8-appendix-read-up-to-as-capacity-or-responsibility-by-its-complement',[["数量上限","The room holds up to ten people."],["由某人决定","The choice is up to you."]]);
  pairings.set('english.sh8-body-choose-ed-or-ing-for-a-person-by-checking-their-role-in-a-reaction',[["事物令人兴奋","The news was exciting."],["人物感到兴奋","We were excited."]]);
  pairings.set('english.she54-eight-upper-distinct-paper-suggestions',[["自己计划去做","I plan to join."],["邀请别人去做","I invited Jo to join."]]);
  pairings.set('english.yilin-eight-lower-carry-on',[["暂停后继续","After lunch, we carried on drawing."],["把画拿走","We carried the pictures away."]]);
  pairings.set('english.yilin-eight-lower-effect-affect',[["动作影响","Noise can affect our work."],["产生的影响","Noise has an effect on us."]]);
  pairings.set('english.yilin-eight-lower-found-family',[["创立机构","They plan to found a club."],["找到丢失的物品","They found my bag."]]);
  pairings.set('english.yilin-eight-lower-pairs-adverbs',[["描写态度","He is polite."],["修饰动作","He answered politely."]]);
  pairings.set('english.yilin-eight-lower-practice-prefix-speed',[["高速列车","A high-speed train"],["高科技设备","A high-tech device"]]);
  pairings.set('english.yilin-eight-upper-distinct-adjective-negation',[["前缀表示否定","The door is unlocked."],["开头是单词的一部分","My uncle is here."]]);
  pairings.set('english.yilin-eight-upper-distinct-offer-seat',[["主动提供物品","Would you like some water?"],["向别人提出请求","Could I have some water?"]]);
  pairings.set('english.yilin-eight-upper-distinct-school-data',[["数量更少","We took fewer bags."],["时间更短","We spent less time."]]);
  pairings.set('english.yilin-eight-upper-distinct-word-family-stress',[["描述发音的动作","How do you pronounce it?"],["指发音这一名词","Check the pronunciation."]]);
  pairings.set('english.bnu-nine-upper-choose-where-or-which-by-the-gap-after-a-place',[["从句缺地点状语","This is the park where we met."],["从句缺动作的对象","This is the park which we visited."]]);
  pairings.set('english.bnu-nine-upper-infer-budget-from-the-order-of-saving-actions',[["做预算","Plan a budget."],["追踪支出","Record each expense."]]);
  pairings.set('english.contrast-initial-and-postverb-it-in-evaluations',[["客观说明难度","It is easy to begin."],["说出个人判断","I find it easy to begin."]]);
  pairings.set('english.fltrp-nine-upper-distinct-benefit-flow',[["让学校受益","The project benefits our school."],["学校从中受益","Our school benefits from the project."]]);
  pairings.set('english.fltrp-nine-upper-distinct-fruit-result',[["努力的成果","We saw the fruit of our work."],["食物中的水果","Fresh fruit is on the table."]]);
  pairings.set('english.fltrp-nine-upper-distinct-word-pollution',[["造成污染","Cars can pollute the air."],["污染这一现象","Air pollution is a problem."],["受污染的状态","The air is polluted."]]);
  pairings.set('english.fltrp-wusi-nine-distinct-booking-steps',[["出发前预订","Book a room in advance."],["出发地点","Leave from the station."],["抵达后的活动","Explore the old town."]]);
  pairings.set('english.fltrp-wusi-nine-distinct-inspired-action',[["产生影响的人","Our teacher inspired us."],["受到鼓舞后采取的行动","She inspired us to write."]]);
  pairings.set('english.fltrp-wusi-nine-distinct-opposite-habits',[["养成习惯","Form a new habit."],["改掉习惯","Break a bad habit."]]);
  pairings.set('english.fltrp-wusi-nine-distinct-storm-idiom',[["迅速受到热捧","The show took the city by storm."],["真实的暴风雨","A storm hit the city."]]);
  pairings.set('english.fltrp-wusi-nine-distinct-travel-collocate',[["预订机票","Book a flight."],["启程","Set off at six."],["抵达目的地","Arrive in London."]]);
  pairings.set('english.it-adjective-of-evaluates-person-for-evaluates-task',[["对人物品质作评价","It is kind of you to help."],["说明某人做事的难度","It is easy for you to help."]]);
  pairings.set('english.sflep-nine-lower-review-climate-and-landform-adjectives',[["气候温和","The climate is mild."],["空气潮湿","The air is humid."],["地形多丘陵","The area is hilly."]]);
  pairings.set('english.sh9-appendix-match-a-preposition-to-a-criterion-object-or-topic',[["向某人说","Talk to Ben."],["谈论话题","Talk about music."],["对安排达成一致","Agree on the time."]]);
  pairings.set('english.sh9-family-select-the-contextual-sense-of-practice-and-shame-in-an-english-story',[["熟练需要练习","It takes practice."],["表达遗憾","What a shame!"]]);
  pairings.set('english.sh9-love-choose-a-preposition-that-matches-the-sense-of-look-in-an-english-scene',[["看眼前的物品","Look at the box."],["寻找丢失的物品","Look for the box."],["调查原因","Look into the problem."]]);
  pairings.set('english.sh9-love-read-how-pass-down-or-lie-acts-in-sentence-context',[["代代相传","They pass down the story."],["位于山脚","The village lies below the hill."]]);
  pairings.set('english.yilin-nine-upper-distinct-advice-collocation',[["向同伴请教","Ask a friend for help."],["注意书写间距","Pay attention to spacing."]]);
  pairings.set('english.fltrp-seven-lower-distinct-spicy-hot',[["温度太高","The soup is too hot to touch."],["辣椒很辣","The peppers are hot."]]);
  pairings.set('english.fltrp-wusi-six-lower-distinct-time-linker',[["不久以后","Before long, the train came."],["很久以前","We knew her long before the trip."]]);
  pairings.set('english.beijing-three-upper-separate-naming-a-bird-from-having-a-pet',[["给宠物起名","We named the dog Lucky."],["饲养宠物","We keep a dog."]]);
  pairings.set('english.jieli4-vocab-choose-arrive-or-receive-for-get-from-the-words-after-it',[["到达某处","We get to school at eight."],["得到一件东西","I get a gift."]]);
  pairings.set('english.jieli4-vocab-distinguish-opening-something-from-already-using-it',[["打开盒子","Open the box."],["用它放玩具","Use it for toys."]]);
  pairings.set('english.jieli4-vocab-distinguish-study-as-a-room-and-name-the-other-home-places',[["读书办公的房间","I keep books in the study."],["做饭的房间","I cook in the kitchen."],["睡觉的房间","I sleep in my bedroom."]]);
  pairings.set('english.jieli4-vocab-match-football-and-basketball-to-their-different-sport-scenes',[["用脚把球踢进球门","We play football."],["把球投进篮筐","We play basketball."]]);
  pairings.set('english.pep-four-upper-original-short-meaning',[["个子矮","The boy is short."],["头发短","The boy has short hair."]]);
  pairings.set('english.beijing-five-lower-read-flowers-as-garden-plants-or-plant-parts',[["花卉这一类","We grow flowers and trees."],["一棵植株上的花","Look at the flowers on this plant."]]);
  pairings.set('english.jieli5a-appendix-select-helpful-or-funny-by-the-stated-effect',[["给了我很大帮助","Your map was helpful."],["让我笑了","Your story was funny."]]);
  pairings.set('english.jieli5a-appendix-tell-sure-as-agreement-from-sure-as-certainty',[["答应帮忙","Sure, I can help."],["很确定自己没记错","I am sure it was Tuesday."]]);
  pairings.set('english.jieli5a-subject-use-a-timetable-label-to-identify-what-class-was-meant',[["美术课","We paint in Art."],["计算机课","We type in Computer class."],["体育课","We run in PE."]]);
  pairings.set('english.jieli5b-combined-about-again-and-also-in-a-project-note',[["说出话题","Talk about the zoo."],["要求重来","Try again."],["追加一件事","I also like skating."]]);
  pairings.set('english.jieli5b-combined-art-and-chinese-as-distinct-classes',[["美术课开始了","It’s time for Art."],["今天有中文课","We have Chinese today."]]);
  pairings.set('english.jieli5b-combined-camp-and-chess-on-two-activity-cards',[["在湖边野营","Camp by the lake."],["下国际象棋","Play chess."]]);
  pairings.set('english.jieli5b-combined-early-and-email-in-a-message-delivery',[["一封邮件","I sent an email."],["提早到达","I arrived early."]]);
  pairings.set('english.jieli5b-combined-maths-and-music-in-a-timetable-correction',[["计算数字","We add numbers in maths."],["练习唱歌","We sing in music class."]]);
  pairings.set('english.jieli5b-combined-word-and-window-on-a-word-card',[["在纸上写一个词","Write a word here."],["站在窗边","Stand by the window."]]);
  pairings.set('english.jieli5b-direct-film-and-bookshop-as-a-media-item-and-a-place',[["观看一部影片","We watch a film."],["去买书的地方","We go to the bookshop."]]);
  pairings.set('english.jieli5b-direct-picnic-as-an-outdoor-meal-and-pick-as-gathering-fruit',[["一起野餐","Let’s have a picnic."],["摘一些水果","Let’s pick some fruit."]]);
  pairings.set('english.jieli5b-lex-check-close-closet-and-clothes-by-the-role-in-the-sentence',[["关门","Close the door."],["打开壁橱","Open the closet."],["叠好衣服","Fold your clothes."]]);
  pairings.set('english.jieli5b-lex-choose-learn-for-gaining-a-skill-and-know-for-information-already-held',[["正在学习游泳","I’m learning to swim."],["已经知道怎么游泳","I know how to swim."]]);
  pairings.set('english.jieli5b-lex-distinguish-pe-as-a-subject-from-a-sport-entered-on-an-interest-card',[["课程名称","PE starts at ten."],["喜欢的一项运动","My favourite sport is tennis."]]);
  pairings.set('english.jieli5b-lex-separate-a-printed-sign-from-the-rule-it-communicates',[["墙上的标牌","There is a sign on the wall."],["必须遵守的规定","The rule is to keep quiet."]]);
  pairings.set('english.match-regional-english-sign-labels-to-the-same-facility',[["英国常见的卫生间标识","Toilets"],["美国常见的卫生间标识","Restrooms"]]);
  pairings.set('english.pep-five-upper-original-scope-of-less',[["减少看电视的时间","I watch less TV now."],["完全不看电视","I don’t watch TV at all."]]);
  pairings.set('english.pep5b11-meaning-p19',[["落到地上的动作","Leaves fall to the ground."],["表示季节","We visit in the fall."]]);
  pairings.set('english.beijing-six-lower-read-sunshine-as-a-feeling-in-a-song',[["把人比作阳光","Your smile brings sunshine to my day."],["真实天气","There is sunshine this morning."]]);
  pairings.set('english.beijing-six-lower-track-the-two-readings-of-fans-in-one-scene',[["赛场观众","The fans cheered for their team."],["送风的设备","The fans cooled the room."]]);
  pairings.set('english.classify-reduce-reuse-and-recycle-by-the-action-in-a-short-guide',[["减少垃圾","Reduce waste."],["再用一次","Reuse the bag."],["回收加工","Recycle the paper."]]);
  pairings.set('english.exhibit-caption-tell-object-from-replica',[["原作","This is the original painting."],["复制品","This is a copy of the painting."],["缩小的模型","This is a model of the hall."]]);
  pairings.set('english.fj6b-class-p55',[["查地图","We use maps in geography."],["计算长方形面积","We find areas in maths."]]);
  pairings.set('english.fltrp-wusi-six-lower-distinct-experience-count',[["一次具体经历","It was an exciting experience."],["积累的经验","She has teaching experience."]]);
  pairings.set('english.fltrp-wusi-six-lower-distinct-wear-or-put',[["正在穿上外套","He is putting on a coat."],["穿着外套","He is wearing a coat."]]);
  pairings.set('english.fltrp-wusi-six-upper-distinct-opposites',[["期待见面","I feel happy to see them."],["离别难过","I feel sad to leave them."]]);
  pairings.set('english.fltrp-wusi-six-upper-distinct-school-clues',[["研究植物","We study plants in biology."],["探究过去","We study the past in history."]]);
  pairings.set('english.fltrp54-six-lower-host-at-home-and-on-air',[["主持节目的人","The host introduced the next guest."],["家里待客的人","Our host showed us the guest room."]]);
  pairings.set('english.yilin-6u-box-speaks',[["原来的盒子装笔","I reused the box for pens."],["纸板加工成新纸","The cardboard was recycled."]]);
  pairings.set('english.check-which-parts-of-a-chinese-expression-carry-over-into-english',[["表达读书这个动作","Read a book."],["表示看电影","Watch a film."],["表示看这张图","Look at this picture."]]);
  pairings.set('english.fltrp-seven-upper-distinct-sudden-idea',[["球撞上门","The ball hit the door."],["忽然想到一件事","It hit me that I was late."]]);
  pairings.set('english.fltrp-seven-upper-distinct-travel-through',[["穿过一段空间","We walked through a tunnel."],["经历一段时间","We went through a hard year."]]);
  pairings.set('english.fltrp-wusi-seven-lower-distinct-injury-place',[["一个动作","Raise your hand."],["身体部位","My hand is clean."],["发生的地点","We met on the playground."]]);
  pairings.set('english.fltrp-wusi-seven-lower-distinct-transfer-direction',[["保留修改","Save the file."],["从网站取回文件","Download the file."],["把文件发送到网站","Upload the file."]]);
  pairings.set('english.fltrp-wusi-seven-upper-distinct-covered-short',[["路面被雪覆盖","The road was covered with snow."],["缺少物资","We were short of food."]]);
  pairings.set('english.fltrp-wusi-seven-upper-distinct-repeated-actions',[["一个接一个","They went in one by one."],["各自完成","They worked separately."]]);
  pairings.set('english.fltrp-wusi-seven-upper-distinct-review-entertainment',[["系列节目","We watched a TV series."],["一次现场演出","We saw a live performance."]]);
  pairings.set('english.pep-seven-lower-distinct-times-contrast',[["发生两次","I called her twice."],["数量是两倍","I have twice as many stamps."]]);
  pairings.set('english.pep-seven-lower-distinct-too-much',[["不可数的水","There is too much water."],["可数的瓶子","There are too many bottles."]]);
  pairings.set('english.pep-seven-lower-distinct-trip-verbs',[["到达村子","We reached the village."],["参观博物馆","We visited the museum."],["记下要点","We recorded the key facts."]]);
  pairings.set('english.pep-seven-upper-distinct-shared-space',[["上课的场所","The classroom is on the left."],["课堂使用的设备","The projector is on the desk."]]);
  pairings.set('english.pep7-clubs-read-even-as-emphasis-within-an-ability-list',[["突出唱歌这一项","I can dance and even sing."],["突出滑冰这一项","I can swim and even skate."]]);
  pairings.set('english.she54-seven-upper-distinct-action-verbs',[["只提醒主人做","The clock reminds me to water the plants."],["设备代为执行","The machine waters the plants for me."]]);
  pairings.set('english.yilin-seven-lower-distinct-landscape-vocabulary',[["水体","A lake lies ahead."],["地形","A hill rises behind the village."]]);
  pairings.set('english.yilin-seven-upper-distinct-take-apart',[["拆开的动作","I took the radio apart."],["拆开的目的","I wanted to see how it worked."]]);
  pairings.set('english.fltrp-eight-lower-distinct-afraid-reply',[["委婉告知取消行程","I’m afraid our trip has been cancelled."],["表达对雷声的害怕","I’m afraid of thunder."]]);
  pairings.set('english.fltrp-eight-lower-distinct-live-by',[["谋生方式","They live by fishing."],["居住位置","They live by the sea."]]);
  pairings.set('english.fltrp-eight-upper-distinct-light-up',[["屏幕亮起","The screen lit up."],["表情变得欣喜","Her face lit up."]]);
  pairings.set('english.fltrp-wusi-eight-upper-distinct-celebration-terms',[["表演的人","The dancers are ready."],["表演场地","The stage is large."],["节日装饰","The lanterns are red."]]);
  pairings.set('english.fltrp-wusi-eight-upper-distinct-channel-clue',[["口头转述","Tell them what I said."],["书面翻译","Translate the letter into English."],["发布信息","Post the news online."]]);
  pairings.set('english.kepu8-lower-bread-roll-or-motion',[["食物中的面包卷","I ate a bread roll."],["滚动的动作","Roll the ball."]]);
  pairings.set('english.kepu8-lower-pour-in-weather',[["大雨倾盆","It’s pouring outside."],["把果汁倒出来","Pour the juice into a glass."]]);
  pairings.set('english.kepu8-lower-select-online-services-by-action',[["查找地图","Search for a map."],["把地图下载到设备","Download the map."]]);
  pairings.set('english.sh8-space-distinguish-cannot-afford-a-mistake-from-cannot-afford-a-price',[["无法承担时间损失","We can’t afford to waste time."],["买不起这辆车","We can’t afford this car."]]);
  pairings.set('english.sh8-wildlife-read-progress-as-tracked-movement-or-a-judgment-of-improvement',[["行程有所推进","We made good progress along the path."],["英语有了进步","She made progress in English."]]);
  pairings.set('english.she-eight-lower-distinct-invention-discovery',[["发现已有现象","They discovered a new pattern."],["创造新的工具","They invented a tool."]]);
  pairings.set('english.she54-eight-upper-distinct-curiosity-verbs',[["自己想出一个主意","We came up with an idea."],["查找已有答案","We looked up the answer."]]);
  pairings.set('english.yilin-eight-lower-count-down',[["从十开始倒数","Count down from ten."],["清点来宾人数","Count the guests."]]);
  pairings.set('english.yilin-eight-lower-recycling-verbs',[["给废物分类","Sort the waste."],["回收纸张","Recycle the paper."],["用完材料","Run out of paper."]]);
  pairings.set('english.fltrp-nine-upper-distinct-species-neighbours',[["同一栖息地的邻居","Owls and squirrels share the forest."],["住在隔壁的人","My neighbour lives next door."]]);
  pairings.set('english.fltrp-wusi-nine-distinct-adjust-words',[["在新环境中安顿","Settle into a new home."],["报名参加","Sign up for a class."],["婉拒邀请","Turn down an invitation."]]);
  pairings.set('english.fltrp-wusi-nine-distinct-class-method',[["交流观点","Discuss the question in groups."],["扮演人物","Act out the scene."],["观察变化","Watch how the shadows move."]]);
  pairings.set('english.lujiao-pep-wusi-nine-whole-distinct-borrow',[["只是暂时借用道具","I borrowed the hat for the play."],["把帽子送给同伴","I gave her the hat to keep."]]);
  pairings.set('english.sh9-ideas-use-context-and-direction-to-interpret-fill-displace-and-run-over',[["装满容器","Fill the cup with water."],["排开水","The stone displaces water."],["水从边缘溢出","The water spills over the edge."]]);
  pairings.set('english.shanghai-wusi-nine-upper-distinct-portrait',[["支持她的想法","They supported her idea."],["嘲笑她","They laughed at her."],["模仿她的做法","They copied her method."]]);
  pairings.set('english.she54-nine-lower-height-vocabulary',[["以海平面为参照","The hill is 500 metres above sea level."],["以山脚为参照","The top is 200 metres above the foot of the hill."]]);
  pairings.set('english.she54-nine-lower-ignored-message',[["没有人理睬他","No one paid any attention to him."],["大家认真听他说","Everyone listened to him."]]);
  pairings.set('english.yilin-nine-upper-distinct-career-reply-clue',[["对工作忙碌的评价","I’m busy. I have ten visits today."],["对工作有趣的评价","It’s fun. I learn something new every day."]]);
  pairings.set('english.read-a-fixed-phrase-as-one-vocabulary-entry',[["轻而易举的小事","The test was a piece of cake."],["一块真正的蛋糕","I ate a piece of cake."]]);
  pairings.set('english.fltrp-wusi-eight-upper-distinct-idiom-use',[["从语境猜意思","Read the whole story first."],["换场景练习","Use the phrase in a new dialogue."]]);
  pairings.set('english.understand-a-familiar-english-idiom-from-two-contexts',[["打破沉默","Jo told a joke to break the ice."],["打破真正的冰","The boat broke the ice on the lake."]]);
  pairings.set('english.pep-four-upper-original-care-object',[["照看弟弟","I look after my little brother."],["照顾小猫","I look after a kitten."]]);
  pairings.set('english.report-travel-mode-with-by-and-on-foot',[["步行去学校","I go to school on foot."],["坐公共汽车去学校","I go to school by bus."]]);
  pairings.set('english.time-for-noun-time-to-action',[["接名词","It’s time for dinner."],["接动词原形","It’s time to eat."]]);
  pairings.set('english.jieli5a-appendix-separate-a-strength-from-a-fear-using-two-word-list-phrases',[["游泳是强项","I’m good at swimming."],["害怕水","I’m afraid of water."]]);
  pairings.set('english.jieli5b-lex-separate-take-a-trip-from-take-a-physical-item-away',[["外出旅行","Take a trip."],["把玩具拿走","Take the toy away."]]);
  pairings.set('english.fltrp-wusi-six-upper-distinct-on-way',[["后面接地点名词","I met Jo on the way to school."],["后面接 home","I met Jo on the way home."]]);
  pairings.set('english.fltrp-seven-lower-distinct-chance-verb',[["抓住机会","Take the chance."],["迎接挑战","Meet the challenge."]]);
  pairings.set('english.fltrp-seven-lower-distinct-eager-wait',[["迫不及待想看海","I can’t wait to see the sea."],["没有时间等车","I can’t wait for the bus. I’m late."]]);
  pairings.set('english.fltrp-seven-lower-distinct-make-it',[["及时赶到","The bus was slow, but we made it on time."],["亲手制作","We made it from paper."]]);
  pairings.set('english.fltrp-seven-lower-distinct-miss-out',[["错过一次演出","He missed out on the show."],["错过一个机会","She missed out on a chance to travel."]]);
  pairings.set('english.fltrp-seven-lower-distinct-see-as',[["把同伴视为朋友","I see Jo as a friend."],["把同伴视为榜样","I see Jo as a role model."]]);
  pairings.set('english.fltrp-seven-upper-distinct-better-form',[["提醒立刻出发","You’d better leave now."],["建议带上地图","You’d better take a map."]]);
  pairings.set('english.fltrp-seven-upper-distinct-cup-idiom',[["真正的一杯茶","Here is a cup of tea."],["不是自己喜欢的事","Skating isn’t my cup of tea."]]);
  pairings.set('english.fltrp-wusi-seven-lower-distinct-not-at-all',[["一点也不难","It’s not difficult at all."],["有一点难","It’s a little difficult."]]);
  pairings.set('english.pep-seven-lower-distinct-weather-idiom',[["感觉不舒服","I feel under the weather."],["描述下雨的天气","The weather is wet today."]]);
  pairings.set('english.pep-seven-lower-distinct-work-links',[["正在研究问题","I’m working on a problem."],["解出问题","I worked out the answer."]]);
  pairings.set('english.pep-seven-upper-distinct-day-phrase',[["周末活动","I visit Gran at weekends."],["每天的习惯","I read every day."]]);
  pairings.set('english.pep-seven-upper-distinct-near-next',[["时间上的下一个","We leave next week."],["空间上的紧邻","Sit next to me."]]);
  pairings.set('english.yilin-seven-upper-distinct-name-by',[["日常使用的名字","My name is Elizabeth. I go by Liz."],["出行方式","I go by train."]]);
  pairings.set('english.yilin-seven-upper-distinct-one-time',[["单次借两本","Borrow two books at a time."],["借书时间为两周","Keep the books for two weeks."]]);
  pairings.set('english.yilin-seven-upper-distinct-turn-duty',[["大家轮流做","Take turns cleaning the board."],["大家一起做","Clean the room together."]]);
  pairings.set('english.fltrp-eight-lower-distinct-by-no-means',[["绝对不容易","It is by no means easy."],["相当容易","It is quite easy."]]);
  pairings.set('english.fltrp-eight-lower-distinct-known-as',[["以某身份著称","She is known as a poet."],["因某作品闻名","She is known for her poems."]]);
  pairings.set('english.fltrp-eight-lower-distinct-no-wonder',[["解释为何口渴","You ran a long way. No wonder you’re thirsty."],["解释为何湿透","It poured. No wonder you’re wet."]]);
  pairings.set('english.fltrp-eight-upper-distinct-above-all',[["最重要的提醒","Above all, be kind."],["另外一种提醒","Also, be on time."]]);
  pairings.set('english.fltrp-eight-upper-distinct-touch-idiom',[["重新取得联系","We got in touch again."],["一直保持联系","We kept in touch."]]);
  pairings.set('english.fltrp-wusi-eight-upper-distinct-gradual-change',[["逐日进步","He improved day by day."],["某一天取得进步","He did better on Friday."]]);
  pairings.set('english.fltrp-wusi-eight-upper-distinct-revealed-truth',[["原先的猜想","I thought it was a cat."],["后来揭晓的事实","It turned out to be a fox."]]);
  pairings.set('english.good-read-match-a-proverb-to-role-reversal-in-a-new-plot',[["设身处地","Put yourself in her shoes."],["真的换上鞋子","Put on her shoes."]]);
  pairings.set('english.had-better-advise-to-prevent-a-near-term-problem',[["针对下雨提出建议","It’s raining. You’d better take an umbrella."],["针对最后一班车提醒","The last bus leaves soon. You’d better hurry."]]);
  pairings.set('english.kepu8-lower-in-the-eyes-of',[["评价来自老师","In the eyes of his teacher, he is careful."],["评价来自朋友","In the eyes of his friends, he is funny."]]);
  pairings.set('english.kepu8-lower-take-notes-versus-by-heart',[["课上写笔记","We take notes in class."],["熟记一首诗","We learn a poem by heart."]]);
  pairings.set('english.replace-a-story-paraphrase-with-an-idiom-that-preserves-emotional-polarity',[["非常高兴","I was over the moon."],["有一点高兴","I was a little pleased."]]);
  pairings.set('english.she-eight-lower-distinct-return-gesture',[["作为回报","I helped him in return."],["归还物品","I returned the book."]]);
  pairings.set('english.yilin-eight-lower-difference-degree',[["影响很大","It made a big difference."],["几乎没有影响","It made little difference."]]);
  pairings.set('english.yilin-eight-lower-managed',[["只说明尝试","I tried to open the door."],["明确最终做到了","I managed to open the door."]]);
  pairings.set('english.yilin-eight-upper-distinct-as-possible',[["尽可能常练","Practise as often as possible."],["尽可能快地答复","Reply as soon as possible."]]);
  pairings.set('english.yilin-eight-upper-distinct-better-not',[["建议带上它","You’d better take it."],["建议不要带","You’d better not take it."]]);
  pairings.set('english.yilin-eight-upper-distinct-secret-word',[["保守秘密","Keep a secret."],["把消息告诉大家","Tell everyone the news."]]);
  pairings.set('english.fltrp-nine-upper-distinct-according-source',[["信息来自日记","According to her diary, she arrived in May."],["信息来自朋友","According to her friend, she arrived in June."]]);
  pairings.set('english.fltrp-nine-upper-distinct-call-on',[["被号召的对象","The club called on students to help."],["倡议采取的行动","The club asked for help with planting trees."]]);
  pairings.set('english.fltrp-nine-upper-distinct-come-to-life',[["展示让故事生动起来","The pictures bring the story to life."],["说明故事作者","The writer created the story."]]);
  pairings.set('english.fltrp-nine-upper-distinct-lost-in',[["沉浸在故事里","She was lost in a story."],["在森林里迷路","She got lost in the forest."]]);
  pairings.set('english.fltrp-nine-upper-distinct-pride-object',[["她为团队自豪","She takes pride in her team."],["团队为她自豪","The team takes pride in her."]]);
  pairings.set('english.fltrp-wusi-nine-distinct-role-part',[["个人参与设计","Jo played a part in the design."],["全体参与建设","Everyone played a part in building it."]]);
  pairings.set('english.read-no-wonder-as-a-reaction-to-an-explained-result',[["原因","He practised every evening."],["不意外的结果","It’s no wonder that he won."]]);
  pairings.set('english.sh9-great-choose-with-in-mind-or-in-addition-to-by-the-relation-between-two-facts',[["考虑到小读者","With young readers in mind, I used pictures."],["除了文字还用图片","In addition to words, I used pictures."]]);
})();
