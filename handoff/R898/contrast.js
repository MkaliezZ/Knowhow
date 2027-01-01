// One visual observation and the original matching exercise share the same board.
const contrast898Labs=(()=>{
  const {labs,lab,choose:C,range:R,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,paper,ivory,
    rect:b,dot:d,line:l,path:p,txt:t,place:at,repeat:r,tap,drag,grip}=projectLabKit('english880 contrast898');
  const {prop,back,txt,caption,shape,draw,box,round,kid,clock}=readingArt886;
  const slate='#6d878f',fog='#d6e4e7',night='#223e55',sea='#7abed3',plum='#6b588f';
  const plain=s=>s.replaceAll('~',''),escape=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  const title=(x,y,s,w,c=ink,size=14)=>txt(x,y,escape(s),w,c,size);
  const roundBox=(x,y,w,h,c=paper,stroke=fog,wid=1.4)=>b(x,y,w,h,c,8,stroke,wid);
  const arrow=(x,y,u,v,c=jade,w=2.5)=>l(x,y,u,v,c,w)+at(u,v,p('M0 0L-8 -5L-6 0L-8 5Z',c),1,Math.atan2(v-y,u-x)*180/Math.PI);
  const sizeOf=s=>Array.from(s).reduce((a,z)=>a+(/[MW@%]/.test(z)?.97:/[A-Z0-9]/.test(z)?.76:/[ ijtfl'.:!]/.test(z)?.4:/[^\x00-\x7f]/.test(z)?1.03:.64),0);
  const mark=(x,y,s,w,on=false,c=ink,size=15)=>{
    const h=Math.min(size,w/Math.max(1,sizeOf(plain(s))));
    const accent=c===ink?jade:gold;
    return caption(t(x,y,s.split('~').map((v,i)=>on&&i%2?
      '<tspan font-weight="800" text-decoration="underline" fill="'+accent+'">'+escape(v)+'</tspan>':escape(v)).join(''),c,h));
  };
  const split=(s,w)=>{
    if(sizeOf(plain(s))*14<=w)return [s];
    const q=s.split(' ');
    if(q.length<2){
      if(/^[\u4e00-\u9fff]+$/.test(s)&&s.length>6){const mid=Math.ceil(s.length/2);return [s.slice(0,mid),s.slice(mid)]}
      return [s];
    }
    const subsets=q.slice(1).map((_,i)=>[q.slice(0,i+1).join(' '),q.slice(i+1).join(' ')]);
    const cost=v=>Math.max(...v.map(x=>sizeOf(plain(x))));
    const [a,z]=subsets.sort((u,v)=>cost(u)-cost(v))[0];
    return a.split('~').length%2?[a,z]:[a+'~','~'+z];
  };
  const block=(x,y,s,w,on,c=ink,size=14.5)=>{
    const lines=split(s,w);
    return lines.map((line,i)=>mark(x,y+(i-(lines.length-1)*.5)*17+4.5,line,w,on,c,size)).join('');
  };
  const rail=(i,v,lo,hi,x,u,y=183)=>{
    const unit=(u-x)/(hi-lo),mid=x+(v-lo)*unit;
    return l(x,y,u,y,fog,6)+l(x,y,mid,y,teal,5)+grip(mid,y,i,unit);
  };
  const part=(role,svg)=>'<g data-part="'+role+'">'+svg+'</g>';
  const tag=(x,y,s,w,c=jade,n=13)=>b(x-w/2,y-10,w,20,c,5)+title(x,y+4.4,s,w-5,paper,n);
  const sig=(s,c=blue)=>tag(0,0,s,48,c,15);
  const tint=(show,ok)=>!show?sky:ok?mint:'#ffe3d7';
  const edge=(show,ok)=>!show?blue:ok?jade:coral;
  const row=(i,j,x,y,w,h,s,on,show=false,ok=false,point=false)=>
    tap(i,j,roundBox(x,y,w,h,on?tint(show,ok):paper,on?edge(show,ok):fog,on?1.8:1.15)+
      (on?b(x+1,y+h/2-7,3,14,edge(show,ok),1):'')+block(x+w/2,y+h/2,s,w-10,point,ink,13));
  const entries=(i,y,values,choice,show,ok)=>part(i,r(2,j=>row(i,j,4,y+j*39,173,37,values[j],choice===j,show,ok)));
  const clue=(v,name)=>part(2,tap(2,1-v,roundBox(5,162,171,34,v?mint:paper,v?jade:fog)+
    l(20,179,36,179,fog,11)+round(20+16*v,179,6,v?jade:paper)+title(108,184,name,123)));
  const diagrams={};
  const insert=(key,name,control,paint)=>{
    if(diagrams[key])throw Error('Duplicate '+key);
    diagrams[key]={name,control,paint};
  };
  const plot=(key,name,labels,render,start=0)=>insert(key,name,C(name,labels,start),render);
  const cosmos=b(1,1,158,110,night,7)+
    [[12,14],[51,10],[126,13],[144,28],[18,82],[38,96],[110,93],[148,89]].map(([x,y])=>d(x,y,1.15,ivory)).join('');
  const stage=(scene='light')=>scene==='space'?cosmos:at(80,56,back[scene],scene==='park'?1.45:1.5);
  const ring=(x,y,r,c=ochre)=>d(x,y,r,'none',paper,5)+d(x,y,r,'none',c,2.6);
  const dash=(x,y,u,v,color=slate)=>l(x,y,u,v,color,1.75,'4 4');
  const trail=(x,y,u,v,q,c=blue)=>dash(x,y,u,v)+l(x,y,x+q*(u-x),y+q*(v-y),c,2.8);
  const glyph=(name,x,y,s=1,rot=0)=>at(x,y,symbol(name),name==='crowd'?s*.8:s,rot);
  const symbol=name=>{
    if(name.startsWith('@'))return sig(name.slice(1));
    const icon=icons[name]||prop[name];
    if(!icon)throw Error('Missing drawing '+name);
    return icon;
  };
  const color=(item,c,old='#79bb65')=>item.replaceAll(old,c);
  const drop=shape('M0-22Q27 18 0 20Q-25 18 0-22',sea)+draw('M-7 7Q-7 12 1 13',paper,2.7);
  const bolt=shape('M3-22L-16 4H-2L-7 22L17-6H5L9-22Z',gold);
  const capFace=at(0,6,kid(blue),.82)+at(0,-14,prop.cap,.68);
  const glasses=round(-9,0,8)+round(9,0,8)+l(-1,0,1,0);
  const windmill=q=>round(0,0,22,sky)+at(0,0,r(3,i=>at(0,0,shape('M0 0 Q-10-18 0-20Q16-18 0 0',teal),1,120*i)),1,q*350)+round(0,0,3.1,gold);
  const rightChoice=(j,choices,control,show,ok)=>part(control,tap(control,1-j,
    roundBox(4,158,173,38,show?tint(true,ok):ivory,edge(show,ok))+
    d(j?171:10,177,4,edge(show,ok))+block(90,177,choices[j],151,false,ink,13.3)));
  const flag=(x,y,h,on,label)=>tap(2,1-h,roundBox(x,y,173,31,on?mint:paper)+
    l(x+15,y+16,x+31,y+16,fog,11)+round(x+15+16*h,y+16,6,on?jade:paper)+
    title(x+103,y+20,label,122,ink,13.1));
  function refer({k,type,s1,s2,opts,order,good,why}){
    const source=plain(s1),original=s2.replace('_',type);
    return {voice:0,controls:[R('选择标签',1,2,1+k%2,'号'),C('下句',['保留原文','补全']),C('上句',['自己找','标出线索'])],
      prompt:'读上句。点下方标签或拖动黄钮给「'+type+'」找指向，点第二行代回。',action:'核对回指',
      render([j,u,h],show){
        const i=j-1,yes=i===order,word=opts[i],sentence=s2.replace('_','~'+(u?word:type)+'~');
        const clueLine=part(2,tap(2,1-h,roundBox(4,3,173,42,h?mint:paper,h?teal:fog)+
          block(90,23,s1,159,h||show,ink,13.5)+(h?l(32,43,148,43,teal,2.5):'')));
        const restore=part(1,tap(1,1-u,roundBox(4,49,173,46,u?sky:ivory,u?jade:ochre)+
          block(90,71,sentence,159,true,ink,13.7)+d(u?169:11,86,4,u?teal:orange)));
        const x=46+i*89;
        const choice=part(0,l(90,95,x,113,edge(show,yes),2.8)+l(x,114,x,137,edge(show,yes),2.8)+
          r(2,z=>row(0,z+1,4+z*88,137,85,59,opts[z],z===i,show,yes))+rail(0,j,1,2,46,135,115));
        const second=(u?s2.replace('_',word):original);
        return [clueLine+restore+choice,source+' '+plain(second),source+' ｜ '+second+' → '+word,
          (yes?'代入后意思相符。':'换一处指向再读。')+s2.replace('_',good)+' '+why,
          h?'已标出上文线索。':''];
      }};
  }
  function verify({k,type,s1,s2,good,miss,why}){
    const answers=[good,miss],labels=['能确认','有反证','待查'],verdict=Array.from(type,Number);
    const state=(j,z)=>answers[j]+' · '+labels[z];
    return {voice:0,controls:[C('待归类',['第一条','第二条'],k%2),R('第一条',1,3,1+k%3,'栏'),R('第二条',1,3,1+Math.floor(k/3)%3,'栏')],
      prompt:'对照两行资料，点一种说法。拖下方黄钮或点分类框标注它，再切换另一条说法。',action:'核对两条记录',
      render([i,u,v],show){
        const sel=[u-1,v-1],correct=j=>sel[j]===verdict[j];
        const cards=r(2,j=>roundBox(4,2+35*j,173,34,paper)+block(90,19+35*j,[s1,s2][j],162,show,ink,13))+
          part(0,r(2,j=>row(0,j,4,74+36*j,151,35,answers[j],i===j,show,correct(j))));
        const details=r(2,j=>{
          const x=164,y=91+j*36,z=sel[j],c=edge(show,correct(j)),pos=31+59*z;
          return part(j+1,roundBox(x-7,y-16,19,32,paper,fog)+r(3,s=>d(x+2,y-9+s*9,z===s?4:1.9,z===s?c:fog))+
            (i===j?l(31,160,149,160,slate,3)+r(3,a=>tap(j+1,a+1,roundBox(4+a*59,176,54,22,z===a?tint(show,correct(j)):paper,z===a?c:fog)+
              title(31+59*a,191,labels[a],49,ink,12)))+grip(pos,160,1+j,59):''));
        });
        return [cards+details,plain(s1)+' '+plain(s2)+' '+answers[i],state(0,sel[0])+' ｜ '+state(1,sel[1]),
          (correct(0)&&correct(1)?'两条都归对了。':'核对记录中的原词。')+state(0,verdict[0])+'，'+state(1,verdict[1])+'。'+why,
          '当前对照第 '+(i+1)+' 条说法。'];
      }};
  }
  function exhibition({k,type,tag:data,s1,s2,good,why,opts,order}){
    const [focus,...labels]=data.split('/'),lines=[s1,s2],right=Number(type);
    return {voice:0,controls:[C('资料',labels,k%2),R('图注',1,2,1+Math.floor(k/3)%2,'号'),C('查看',['原文','标明依据'])],
      prompt:'查「'+focus+'」。点资料，移动黄钮选一条有依据的图注。',action:'复核文化介绍',
      render([i,j,h],show){
        const pass=i===right,yes=j===order+1;
        const cards=part(0,r(2,n=>tap(0,n,roundBox(4,2+45*n,173,43,n===i?tint(show,pass):paper,n===i?edge(show,pass):fog,n===i?2:1.2)+
          tag(29,23+45*n,labels[n],44,n===i?edge(show,pass):slate,12)+block(113,23+45*n,lines[n],118,n===i&&(h||show),ink,13))));
        const more=part(2,flag(4,94,h,h,h?'已标出当前依据':'标明依据'));
        const selection=part(1,tap(1,3-j,roundBox(4,159,173,38,show?tint(true,yes):paper,edge(show,yes))+
          block(90,178,opts[j-1],160,false,ink,13))+rail(1,j,1,2,31,151,141));
        return [cards+selection+more,plain(lines[i]),labels[i]+' · '+plain(lines[i])+' → '+opts[j-1],
          (pass?'材料定位正确。':'应查看“'+labels[right]+'”。')+(yes?'图注符合原文。':'图注应为 '+good+'。')+why,h?'已标出所选资料。':''];
      }};
  }
  function letter({k,tag:data,s1,s2,opts,order,good,why}){
    const [who,goal]=data.split('/'),lines=[s1,s2];
    return {voice:0,notebook:goal,controls:[C('资料',['来信','记录'],k%2),C('选用的句子',opts,k%2),C('信纸',['对照资料','预览回信'])],
      prompt:'写给「'+who+'」的回信，需要'+goal+'。点来信和记录后选用一句话。',action:'校对回信',
      render([i,j,w],show){
        const route=part(0,r(2,z=>row(0,z,4+88*z,3,85,34,z?'记录':'来信',z===i)));
        const body=part(2,tap(2,1-w,roundBox(4,41,173,71,paper)+
          (w?shape('M5 46L91 88L176 46V110H5Z','#f7e3be',ochre,1.2)+
            shape('M5 110L91 77L176 110Z',ivory,ochre,1.3)+tag(91,57,'To · '+who,119)+b(8,70,164,38,ivory,5)+block(90,90,opts[j],154,false,ink,13):
            block(90,64,lines[i],161,show,ink,13.5)+title(90,101,'To · '+who,150,jade,13))));
        return [route+body+entries(1,121,opts,j,show,j===order),plain(lines[i]),plain(lines[i])+' → '+opts[j],
          (j===order?'适合收件人。':'再查一下。可写 '+good+' ')+why,w?'预览收件人和回信。':'正在对照来信和记录。'];
      }};
  }
  function table({k,type,tag:data,s1,s2,opts,order,why,good}){
    const [nr,nc]=Array.from(type.slice(1),Number),[focus,...cols]=data.split('/'),
      cells=[s1,s2].map(v=>v.split('/')),rows=cells.map(v=>v.shift());
    const coord=(i,j)=>rows[i]+' · '+cols[j]+' → '+cells[i][j];
    return {voice:2,controls:[C('行',rows,k%2),C('列',cols,Math.floor(k/2)%cols.length),C('报告',opts,Math.floor(k/5)%2)],
      prompt:'查「'+focus+'」。先定行，再点列名或表格，选与交点相符的英文报告。',action:'核对图表',
      render([a,j,v],show){
        const pos=a===nr&&j===nc,pass=v===order,w=121/cols.length;
        const rowsUI=part(0,r(2,i=>row(0,i,4,40+40*i,49,37,rows[i],i===a)));
        const top=part(1,r(cols.length,c=>row(1,c,55+w*c,4,w-2,33,cols[c],c===j)));
        const cellsUI=r(2,i=>r(cols.length,c=>{
          const x=55+c*w,y=40+40*i,active=c===j&&i===a;
          return tap(i===a?1:0,i===a?c:i,b(x,y,w-2,37,active?show?tint(true,pos):gold:c===j?mint:i===a?sky:paper,
            5,active?edge(show,pos):fog,active?1.9:1.1)+block(x+w/2-1,y+18,cells[i][c],w-5,false,ink,12.6));
        }));
        const hit=tag(29,20,'↘',46,blue);
        return [hit+rowsUI+top+cellsUI+entries(2,121,opts,v,show,pass),opts[v],coord(a,j)+' ｜ '+opts[v],
          (pos?'已定位。':'请查 '+coord(nr,nc)+'。')+(pass?'报告正确。':'报告应为 '+good+'。')+why,''];
      }};
  }
  const overlap=(cx,cy,radius,left,right)=>{
    const off=.54*radius,dy=Math.sqrt(radius*radius-off*off);
    return d(cx-off,cy,radius,left,blue,1.35)+d(cx+off,cy,radius,right,jade,1.35)+
      shape('M'+cx+' '+(cy-dy)+'A'+radius+' '+radius+' 0 0 1 '+cx+' '+(cy+dy)+
        'A'+radius+' '+radius+' 0 0 1 '+cx+' '+(cy-dy)+'Z',gold,ochre,1.3);
  };
  function flow({k,type,tag:data,s1,s2,opts,order,why,good}){
    const [focus,left,right]=data.split('/'),names=s1.split('/'),labels=s2.split('/'),target=+type[1],venn=type[0]==='V';
    return {voice:0,controls:[C(venn?'区域':'环节',names,k%3),C('转述',opts,k%2)],
      prompt:'查「'+focus+'」。'+(venn?'点两侧或交叠区查看归属。':'沿箭头点三个环节，读解释。')+'再选英文转述。',action:'对照图示',
      render([j,v],show){
        const yes=j===target,pass=v===order;
        const art=(venn?overlap(90,63,52,sky,mint):
          arrow(44,30,65,30,slate)+arrow(114,30,135,30,slate))+
          title(32,18,left,56,blue,12)+title(147,18,right,57,jade,12)+
          part(0,r(3,i=>row(0,i,4+59*i,39,54,39,names[i],i===j,show,yes))+
            l(31+j*59,79,90,91,edge(show,yes),2.6)+roundBox(4,84,173,34,ivory)+block(90,101,labels[j],162,false,ink,13));
        return [art+entries(1,121,opts,v,show,pass),names[j]+'. '+labels[j]+'.',names[j]+' · '+labels[j]+' → '+opts[v],
          (yes?'定位准确。':'再看 '+names[target]+'。')+(pass?'说法相符。':'应选 '+good+'。')+why,''];
      }};
  }
  const rate=(num,den)=>(Math.round(1000*num/den)/10)+'%';
  function survey({k,type,tag:data,s1,s2,opts,order,why,id,good}){
    const [focus,...names]=data.split('/'),counts=s1.split('/').map(Number),totals=s2.split('/').map(Number),
      target=+type[1],unit=+type[2],max=Math.max(...totals),comparison=k===0;
    const anchor=counts[target],base=totals[target];
    const slider=comparison?R('试改 A 组人数',4,12,5,'人'):R('试改这一项人数',0,base,anchor,'人');
    const brief={
      0:'分子固定 4。B 组 6/10，C 组 5/10。',
      1:'这里单独观察选蓝衣的人数。没有重新分配其余两色。',
      2:'多选可以重叠，超过半数要大于 5。',
      3:'观察赞成票。未填的那一票不能算反对。',
      5:'8 人可多选，不能相加当参与人数。',
      7:'比较选冬季的记录。未显示其他选项的重新分配。',
      11:'未回答与明确表示否定分开记录。',
      15:'这是 A 项得票数，图中其余位置没有细分。',
      17:'看懂符号与自己会用是不同指标。',
      19:'同一人可以同时用笔记和视频。',
      24:'这里记录想看球类的人数，其他项目也可同时选。'
    };
    insert('c'+k,comparison?'分母变了会怎样':names[target]+' · 组内比例',slider,n=>{
      const total=comparison?n:base,hits=comparison?anchor:n,ratio=rate(hits,total);
      const cols=total<=6?3:total<=12?4:5,rows=Math.ceil(total/cols),width=142/cols,height=68/rows;
      const art=stage('cool')+r(total,i=>{
        const x=9+width*(i%cols+.5),y=5+height*(Math.floor(i/cols)+.5),on=i<hits;
        return at(x,y,on?d(0,0,8,teal,ink,1.2)+draw('M-4 0L-1 3 4-3',paper,2.1):
          d(0,0,6,paper,slate,1.4),Math.min(1.5,height/19));
      })+b(12,83,136,16,fog,4)+b(12,83,136*hits/total,16,teal,3)+l(80,79,80,103,ochre,2.5);
      const value=hits+' / '+total+' = '+ratio;
      const midpoint=2*hits===total?'正好一半。':2*hits>total?'超过一半。':'未满一半。';
      return [art,value,(n===slider.start?'原记录。':'仅为假设，左边三组原数未改。')+brief[k]+
        (comparison?'此时 A 比 B '+(hits*10>6*total?'高。':'低。'):midpoint)+'竖线表示 50%。'];
    });
    return {voice:2,controls:[C('单位',['原数','百分比'],k%2),C('焦点',names,k%3),C('图注',opts,1-order)],
      prompt:'按「'+focus+'」切换人数或比例，选一行和图注。右侧试改不影响原题。',action:'检查统计口径',
      render([a,j,v],show){
        const numbers=counts.map((x,i)=>a?rate(x,totals[i]):x+' / '+totals[i]);
        const header=part(0,r(2,i=>row(0,i,4+i*88,3,85,33,['原数','百分比'][i],a===i)));
        const chart=part(1,r(3,i=>{
          const y=41+38*i,on=j===i,w=a?89:89*totals[i]/max;
          return tap(1,i,roundBox(4,y,173,35,on?ivory:paper,on?edge(show,j===target):fog,on?2:1.15)+
            title(37,y+22,names[i],55,ink,12.6)+title(122,y+14,numbers[i],90,ink,12.4)+
            b(75,y+19,w,11,fog,3)+b(75,y+19,w*counts[i]/totals[i],11,on?teal:blue,3)+
            (on?d(12,y+29,2.5,ochre):''));
        }));
        return [header+chart+rightChoice(v,opts,2,show,v===order),opts[v],names[j]+' · '+numbers[j]+' ｜ '+opts[v],
          (a===unit?'单位选对了。':'改用'+(unit?'百分比':'原数')+'。')+(j===target?'行定位正确。':'请再看 '+names[target]+'。')+
          (v===order?'图注成立。':'图注应为 '+good+'。')+why,''];
      }};
  }
  // Local SVG components. No web fonts, remote artwork or speech service.
  const violet='#8873b7',grass='#88b65b',wood='#9c6943',rose='#d65e66',cloud='#e6f1f4';
  const group=(one,two)=>at(-13,0,one,.57)+at(13,0,two,.57);
  const panel=inside=>box(-23,-19,46,34,paper,4)+at(0,-2,inside,.62)+l(0,15,0,22,ink,4)+l(-13,22,13,22,ink,3);
  const penTip=shape('M-19 19L-15 7L8-16L15-9L-8 14Z',gold);
  const uniform=(c,spots)=>{
    const print=spots?r(6,j=>d(-6+12*(j%2),-6+9*Math.floor(j/2),2,ivory)):
      r(4,j=>l(-11,-5+j*6,11,-5+j*6,ivory,2.2));
    return color(prop.coat,c)+print;
  };
  const snowman=round(0,8,14,paper)+round(0,-10,10,paper)+d(-4,-12,1.2,ink)+d(4,-12,1.2,ink);
  const icons={
    drop,bolt,penTip,snowman,cam:prop.camera,
    couple:prop.friends,runner:kid(coral,'run'),guest:kid(plum,'wave'),teacher:kid(blue,'wave'),Jo:kid(orange),child:kid(teal),
    wave:kid(coral,'wave'),red:kid(coral),blue:kid(blue),
    bookView:panel(prop.book),calendar:box(-19,-22,38,43)+box(-19,-22,38,11,coral)+
      r(9,i=>b(-14+i%3*10,-5+8*Math.floor(i/3),7,6,i===4?gold:teal,1)),
    sensor:box(-22,-15,44,30,mint,5)+round(-7,0,9,blue)+round(-7,0,4,sky)+d(10,-6,3,teal),
    panel:box(-23,-13,46,28,blue)+r(3,j=>l(-12+12*j,-13,-12+12*j,14,sky,1.3))+l(-23,1,23,1,sky),
    dots:uniform(coral,true),stripes:uniform(blue,false),
    hat:color(prop.cap,coral,blue),blueHat:prop.cap,redShirt:color(prop.coat,coral),
    gift:prop.wrapped,lock:box(-16,-6,32,23,gold)+draw('M-11 -6V-12Q0-30 11-12V-6',ink,4),
    palm:prop.palm,bookCoin:group(prop.money,prop.book),plus:prop.plus,arrow:prop.right,
    shelf:box(-23,-21,46,42,'#b18a6c')+r(2,j=>r(5,i=>box(-20+i*8,-18+j*20,6,15,[coral,gold,teal,mint,blue][(i+j)%5],1))),
    owlClaw:draw('M0-20V3M0 3L-15 9L-14 18M0 3V18M0 3L15 9L14 18',ochre,5),
    hoop:round(0,0,19,ochre)+l(-8,-17,8,17,paper,2)+l(-17,9,17,-9,paper,2),
    foot:box(-22,-3,44,18,slate,6)+box(-22,-16,18,22,slate)+l(-12,-6,7,7,ivory,2),
    oldSofa:prop.sofa,newSofa:color(prop.sofa,slate,teal),
    signBan:b(-2,8,4,16,ink)+round(0,-4,16,paper)+l(-11,-15,10,7,coral,3),
    wing:shape('M-19 15Q-13-20 18-19L11-9L22-14L15-2L20-3Q8 13-19 15Z',sky),
    film:prop.film,ribbon:shape('M-12-18H12L4 1H-4Z',blue)+round(0,6,13,gold),
    watch:prop.watch,question:round(0,0,19,paper)+title(0,7,'?',31,ochre,24),
    noData:box(-22,-16,44,34,paper,4,slate)+dash(-15,7,15,7),
    lab:box(-22,-21,44,42,ivory,4)+at(0,0,prop.science,.63),
    radar:panel(prop.signal||prop.sound),feedback:panel(prop.talk),
    exit:box(-15,-19,30,38,wood,2)+arrow(-8,0,23,0,ivory),
    rover:box(-22,-11,44,23,ivory,5)+r(3,j=>round(-16+j*16,13,6,slate))+l(0,-11,0,-24,slate,4)+box(-7,-24,14,6,blue,1),
    gadget:box(-14,-22,28,44,ink,4)+box(-12,-18,24,32,sky)+at(0,-2,prop.book,.42),
    whale:shape('M-17-1Q-15-18 10-13Q18-13 23-5Q23 15 4 16Q-11 16-20 6L-27 11L-25-5Z',blue)+
      d(11,-4,2,paper)+draw('M4-13Q-6-30-11-17M4-13Q3-25 12-19',sea,2),
    elephant:round(0,-1,17,slate)+round(-14,-4,11,slate)+round(14,-4,11,slate)+
      d(-6,-6,1.7,ink)+d(6,-6,1.7,ink)+draw('M2 2V18Q8 25 16 15',slate,8),
    bow:at(0,0,kid(blue),1,45),
    tight:group(prop.bag,prop.book),lamp:prop.deskLamp,shirt:color(prop.coat,ivory),
    dancer:at(0,0,kid(plum,'wave'),.89,17)+l(9,2,20,-9,'#f8b183',4),
    tie:shape('M-5-15L5-15L3-11L8 11L0 20L-8 11L-3-11Z',coral),
    phrase:panel(prop.note),loud:prop.sound,favourite:prop.heart,field:prop.wheat
  };
  const step=(key,name,labels,paint,detail,start=0)=>plot(key,name,labels,(n,s,row)=>{
    const art=paint(n,s,row);
    return [art,labels[n],typeof detail==='function'?detail(n,s):detail[n]];
  },start);
  const motion=(key,name,draw,detail,start=50)=>insert(key,name,R(name,0,100,start,'%',10),(n,s,row)=>{
    const q=n/100;
    return [draw(q,s,row),name+' · '+n+'%',typeof detail==='function'?detail(q,s):detail];
  });
  const band=(x,y,label,c=jade,w=72)=>tag(x,y,label,w,c,12.5);
  const face=(x,y,c,action)=>at(x,y,kid(c,action),.97);
  const dotGrid=(count,active,key='ball',cols=5)=>r(count,j=>{
    const space=144/cols,h=90/Math.ceil(count/cols),x=8+space*(.5+j%cols),y=10+h*(Math.floor(j/cols)+.5);
    return j<active?glyph(key,x,y,Math.min(space,h)/55):d(x,y,4,fog,slate,1);
  });
  const divide=(scene,items,titles,i,notes,selected=1)=>{
    const art=stage(scene)+r(2,j=>{
      const x=41+j*78,on=j===i;
      return (on?round(x,43,33,'#ffe5a1'):'')+glyph(items[j],x,43,on?1.06:.81)+
        band(x,91,titles[j],on?jade:slate,74);
    });
    return selected===1?[art,titles[i],notes[i]]:art;
  };
  const contrast=(key,name,items,titles,notes,scene='cool')=>plot(key,name,['看左图','看右图'],n=>divide(scene,items,titles,n,notes));
  const progress=(left,right,q,y=98)=>trail(left,y,right,y,q)+round(left+(right-left)*q,y,4.6,gold);
  const markPoint=(x,y,s,c=blue)=>d(x,y,11,c)+title(x,y+4,s,20,paper,12.5);
  const arrowDown=(x,y=29,c=ochre)=>arrow(x,y-19,x,y,c,3);
  const darken=(q,color)=>'rgba('+color+','+q+')';
  const write=(x,y,w,q)=>r(3,j=>l(x,y+9*j,x+(w-j*5)*q,y+9*j,teal,2.7));
  const stars=(q,x,y)=>r(5,i=>at(x,y,l(0,-8,0,-14-9*q,ochre,2.3),1,72*i));
  const gauge=(x,y,n)=>box(x,y-43,25,47,paper,4)+b(x+2,y-39*n,21,39*n,sea,1)+
    r(4,j=>l(x+2,y-9*j,x+8,y-9*j,ink,1.5));
  // Locate the purpose, a table entry or a shared category.
  const fanBlades=(x,y,s,q)=>at(x,y,windmill(q),s);
  const transmitting=(q,from,to,reverse=false)=>{
    const x=reverse?to-(to-from)*q:from+(to-from)*q;
    return at(x,54,r(3,i=>draw('M'+(i*4)+' -'+(6+i*4)+'q'+(6+i*3)+' '+(6+i*4)+' 0 '+(12+i*8),gold,2.3)),1,reverse?180:0);
  };
  motion('a9','走过入口',q=>stage('space')+glyph('gate',116,55,1.15)+glyph('sensor',115,16,.52)+
    (q>=.5?shape('M93 26L51 94H134Z','#ffe58d77','none')+d(93,25,6,gold):d(93,25,6,slate))+
    glyph('runner',23+100*q,64)+progress(23,123,q),
    q=>q<.5?'At the gate 给出位置。把人物移到门前。':'传感器示意触发。Detects movement 是感知过程，lights the way 才是照明的用途。');
  motion('a20','收好钢笔',q=>stage('desk')+glyph('shirt',84,60,1.95)+
    at(99,21+38*q,r(2,i=>box(-9+i*10,-13,7,32,i?blue:gold,2)))+
    shape('M79 56H118V74L99 83L79 74Z',teal)+dash(82,63,114,63),
    q=>q<.7?'Carry pens 先说需求。拖动，看笔能放在哪儿。':'笔露出一截，方便取用。pocket 是设计，keep handy 是使用效果。');
  motion('a32','追踪回声',q=>stage('space')+glyph('bat',27,55)+glyph('wall',137,52,.83)+
    transmitting(q<.5?q*2:q*2-1,49,109,q>=.5)+band(80,92,q<.5?'call':'echo',blue,62),
    q=>q<.5?'向前发出声波。这一步还没有 returning sounds。':'从障碍物返回的声音叫 echo。研究目的要另读 study sound。');
  step('a34','年份与用途',['2018','2020'],n=>stage('light')+
    glyph(n?'book':'train',80,37,1.2)+r(10,j=>box(7+j*14.7,71,13,24,j<(3+2*n)?teal:paper,2)),
    ['2018 的 3 格是 30%，用途为 travel。','2020 的 5 格是 50%，题目问 use，回答 study。']);
  step('a44','钱用在哪儿',['来源','花费','记录'],n=>stage('desk')+glyph(['family','book','note'][n],80,47,1.39)+
    (n===2?write(67,39,24,1):glyph('money',35+90*n,63,.7))+progress(25,135,n/2),
    ['Family 是来源。','Buy books 才说明具体把钱花在哪里。','Keep a log 是跟踪支出的方法。']);
  motion('a47','扣上书夹',q=>stage('desk')+glyph('book',80,62,1.98)+
    at(24+56*q,22+22*q,draw('M-9 6V-6Q-8-14 0-14T9-6V6Q9 13 2 13T-4 6V-6',coral,4),1,(q-1)*35),
    q=>q<1?'移动 clip，观察书夹与书页的关系。':'Holds pages 解释部件的作用，hands free 解释对读者的好处。');
  step('a51','设备归还单',['学习','拍摄'],n=>stage('books')+glyph(n?'teacher':'child',33,53,1.14)+glyph(n?'camera':'laptop',96,61,1.24)+
    band(122,19,n?'Mon':'Fri',jade,56),['Pupils 用笔记本学习，周五归还。','Staff 借相机拍摄，Mon 是归还日期。']);
  motion('a54','记录并传阅',q=>stage('desk')+glyph('guest',131,62,.91)+
    at(36+66*Math.max(0,2*q-1),48,box(-25,-29,50,62)+write(-16,-8,32,Math.min(1,q*2))+
      (q<.5?glyph('penTip',-7+q*64,-15,.7):'')),q=>q<=.5?'Write 直接发生在纸面上。':'把纸条递给别人说明 share ideas 的影响。');
  step('a56','灯的能量链',['太阳光','电池板','亮灯'],n=>stage('cool')+ring(28+n*52,57,22)+
    (n>=1?arrow(33,42,68,28,ochre):'')+(n===2?draw('M83 70V89H133V69',teal,3)+glyph('bolt',109,90,.56):'')+
    glyph('sun',28,57,.75)+glyph('panel',80,57,.81,-18)+glyph(n===2?'lamp':'off',132,57,.8),
    ['Sunlight 提供输入。','太阳能电池板把光能转为电能。','灯用电发光，和负责转换的 panel 分工不同。']);
  step('a60','延长使用期',['借用','修补','选材料'],n=>stage('desk')+glyph(['friends','bag','paper'][n],75,57,1.33)+
    glyph(['book','tool','loop'][n],112,52,.89),['Borrow 侧重共同使用。','Repair 修好原物，使它用得更久。','Recycled 描述再生材料。']);
  motion('a71','选出一个实例',q=>stage('light')+b(9,13,81,86,mint,7)+glyph('pear',33,35,.73)+glyph('orange',61,75,.67)+
    (q===1?ring(133,50,22):'')+glyph('apple',32+101*q,72-22*q,.79),
    q=>q===1?'An apple 是 fruit 的实例。图中另外两种水果也属于这一类。':'从水果集合中移出一个具体的例子。');
  step('b3','水去了哪里',['雨季储水','旱季覆盖'],n=>n?stage('day')+b(0,79,160,31,wood)+glyph('plant',85,53)+
    r(9,j=>l(6+16*j,77,21+j*16,71,gold,5))+r(4,i=>glyph('drop',29+32*i,95,.41)):
    stage('rain')+gauge(70,99,.8)+r(3,j=>glyph('drop',39+42*j,35+j%2*9,.53)),
    ['Wet 一行把 store rain 与 save water 连起来。','覆盖物使水分散失减少。Use mulch 是行动，less loss 是益处。']);
  step('b7','联络牌',['电影','音乐'],n=>stage('room')+glyph(n?'guest':'Jo',44,49,1.23)+glyph('phone',94,51,.84)+
    band(74,94,n?'Room 2 · Lee':'Hall · Jo',jade,120)+tag(133,19,n?'3 pm':'4 pm',47),
    ['Film 在礼堂，联系 Jo。','Music 在 2 号房间，联系 Lee。时间不能填到联系人栏。']);
  const shared=(key,name,rows,things,targets,detail)=>step(key,name,targets,n=>stage('cool')+r(2,j=>{
    const x=41+78*j;
    return glyph(j?'Jo':'guest',x-14,40,.8)+(j||!n?glyph(things[n],x+13,58,.75):glyph('cross',x+16,51,.55))+band(x,92,rows[j],j||!n?jade:slate,58);
  }),detail);
  const baseballBat=at(0,0,draw('M-14 16L10-10',wood,6)+draw('M-2 4L14-14',wood,10));
  icons.baseballBat=baseballBat;
  shared('b11','谁也有',['May','Bo'],['kite','baseballBat'],['风筝','球棒'],['两人 Kite 一列都是 yes。','只有 Bo 的 Bat 栏写了 yes。']);
  shared('b23','谁也会',['Dad','Aunt'],['bowl','art'],['做饭','画画'],['Dad 和 Aunt 的 Cook 栏都写了 yes。','只有 Aunt 的 Draw 栏写了 yes。']);
  const sharedZone=(key,items,people,detail)=>step(key,'查看范围',['仅左侧','共有','仅右侧'],n=>stage('light')+overlap(80,63,45,sky,mint)+
    r(3,j=>glyph(items[j],36+44*j,63,n===j?.73:.46))+
    r(2,j=>band(44+j*72,16,people[j],n===1||j===n/2?jade:slate,54)),detail);
  sharedZone('b12',['dancer','pool','brush'],['Mia','Jo'],['Dance 只在 Mia 一侧。','Swim 落在两个圈的重叠处。','Paint 只属于 Jo。']);
  sharedZone('b61',['calm','run','tallPlant'],['A','B'],['Quiet 是 A 独有。','Fast 在交集内，A 和 B 都有这个特点。','Tall 是 B 独有。']);
  step('b15','对比两个版本',['旧记录','新记录'],n=>stage('light')+r(2,j=>{
    const top=94-(j+n+1)*24;
    return b(34+j*43,top,34,94-top,j?coral:blue,2)+title(51+j*43,top-5,String(105+5*(j+n)),39);
  })+l(11,94,149,94,ink,1.7)+title(80,106,'从 100 cm 起',136,ink,11),
    ['旧表 Blue 105 cm、Red 110 cm。','新版两队各提高 5 cm，Red 现在为 115 cm。']);
  step('b27','找出禁令区域',['这条路','那片草地'],n=>stage(n?'park':'road')+glyph(n?'dog':'bike',81,59,1.29)+ring(81,57,39,coral)+l(54,29,108,85,coral,5),
    ['Here 对应 path，禁止骑车。','There 对应 lawn，标志拦住的是狗。']);
  motion('b33','风力传递',q=>stage('sky')+glyph('wind',23,37,.71)+l(75,37,75,89,slate,5)+fanBlades(75,37,.95,q)+
    draw('M75 89H136V70',ink,2.8)+glyph('bolt',101,87,.65)+fanBlades(136,54,.8,q*2.5),
    '左边是风，中间的风机带动发电，右边的 fan 使用电能。转动仅示意能量传递。');
  contrast('b35','按日程查看',['book','ball'],['Mon','Fri'],['周一在图书馆阅读。','周五在场地上活动。'],'day');
  step('b39','位置与用途',['公园','商店'],n=>stage('cool')+l(80,8,80,105,slate,10)+ring(40+n*79,79,24)+
    r(2,j=>glyph(j?'gate':'home',40+j*79,28,.81)+glyph(j?'store':'tree',40+j*79,79,.86)),
    ['公园靠近住宅，access 是这样安排的原因。','商店靠近入口，方便配送。']);
  insert('b42','整段分十格',R('定位',0,10,3,'格'),n=>[
    stage('light')+l(14,58,146,58,slate,3)+l(14,58,14+13.2*n,58,teal,6)+
    r(11,j=>l(14+j*13.2,49,14+j*13.2,67,ink,1.6))+arrowDown(14+13.2*n,44)+
      r(3,j=>title(14+j*66,88,String(j*5),22)),n+' / 10',n===5?'两边各 5 格，位于中点。':'左边 '+n+' 格，右边 '+(10-n)+' 格。']);
  step('b43','拟人与实物',['车间','管道'],n=>stage('light')+glyph('plant',78,54,1.9)+glyph(n?'stems':'leaf',124,24,.76)+
    arrow(108,32,82,37+n*29),['叶片像车间，leaf 是实际部位。','管道比喻茎。straw 是故事里的比喻。']);
  motion('b44','沿路找站点',q=>stage('lake')+glyph('gate',24,63,.78)+glyph('bird',80,62,.96)+glyph('water',134,64,.73)+
    progress(24,134,q,31),q=>q===.5?'Birds 在入口和湖边之间。':q<.5?'从 gate 出发，沿路先找羽毛标志。':'经过鸟区后再抵达 water。');
  step('b47','表扬的理由',['Red 组','Blue 组'],n=>stage('park')+(n?glyph('runner',59,53,1.2)+glyph('speed',112,47):glyph('friends',80,51,1.38))+
    band(80,95,n?'won':'lost',n?blue:coral),['Red 没有获胜，但 teamwork 受到表扬。','Blue 获胜，得到称赞的是速度。']);
  motion('b51','追踪信号',q=>stage('forest')+glyph('bird',26,64,.95)+glyph('bird',135,64,.95)+
    transmitting(q,45,103)+(q===1?ring(135,62,24):'')+progress(26,135,q),
    q=>q===1?'B 听到声音。传递信号的是声波。':'Bird A 发声，跟踪声音传到 B 的过程。');
  step('b55','两家的时间线',['风雨前','风雨后'],n=>stage(n?'day':'rain')+r(2,j=>glyph([['bag','phone'],['soap','home']][n][j],41+j*78,56,1.06)+band(41+j*78,95,j?'Liu':'Kim',jade,60)),
    ['Kim 家打包，Liu 家打电话。','Kim 家做清洁，Liu 家返回。']);
  step('b59','对比预测',['铁路','公交'],n=>stage('cool')+glyph(n?'bus':'train',80,50,1.14)+r(2,j=>{
    const x=23+114*j,less=n||j;
    return arrow(x,less?23:68,x,less?68:23,less?blue:coral,5)+band(x,94,j?'An':'Tom',jade,40);
  }),['铁路的两种预测方向相反。','两人对 Bus 都预测 less，图中方向一致。']);
  step('b63','成套服装',['红色款','蓝色款'],n=>stage('desk')+glyph(n?'stripes':'dots',50,56,1.44)+
    glyph(n?'blueHat':'belt',119,55,1.02),['A 为红底圆点，另带腰带。','B 为蓝色条纹，Extra 栏是 hat。']);
  step('b67','菜单计量',['主食','水果'],n=>stage('desk')+glyph(n?'pear':'rice',52,54,1.15)+glyph(n?'calendar':'bowl',113,54,.88)+band(80,94,n?'day':'meal'),
    ['Rice 按餐计。','Pear 按天计。图例没有给出具体数量。']);
  step('b71','照片可见事实',['照片 A','照片 B'],n=>stage('room')+glyph('child',72,n?46:54,1.33,n?26:0)+
    glyph(n?'shoes':'book',n?95:79,n?80:60,.94),['照片 A 呈现 reads，brave 是对性格的猜测。','照片 B 说明 ties shoes，不能只凭动作确定 proud。']);
  insert('c14','读书人数',R('假设读书人数',0,10,8,'人'),n=>[stage('cool')+dotGrid(10,n,'book'),n+' of 10',
    (n===8?'与原报告一致。':'这是试改的计数。')+'人数是结果，Add books 是建议。']);
  step('c21','示意一张选票',['任意多项','三项','唯一项'],n=>stage('light')+r(5,j=>glyph(['book','art','ball','chess','pool'][j],20+j*30,39,.52)+
    box(10+j*30,67,20,20)+(j<[4,3,1][n]?glyph('ok',20+j*30,76,.38):'')),
    ['Used 表示用过的都可勾。图示任选了四项。','Top three 要选三项。','Favourite 在本表中只能勾一项。']);
  insert('c23','分界点',R('问卷分数',0,10,5,'分'),n=>[stage('light')+
    r(11,i=>b(10+13*i,40,11,23,i<6?blue:jade,3))+arrowDown(15+13*n,36)+
    tag(80,88,n<6?'get help':'plan ahead',104,n<6?blue:jade),n+' points · '+(n<6?'A':'B'),
    n<6?'0 到 5 分在 A 区。再加到 6 试试。':'6 到 10 分在 B 区，6 分也包括在内。']);
  // The referent stays in the picture when the omitted words are restored.
  const strand=(key,name,scene,from,to,thing,detail,labels=['出发','到达'])=>
    motion(key,name,q=>stage(scene)+glyph(from,34,41,.81)+glyph(to,132,41,.81)+
      band(32,15,labels[0],blue,54)+band(128,15,labels[1],jade,54)+
      trail(31,86,129,86,q)+glyph(thing,31+98*q,83,.74),q=>typeof detail==='function'?detail(q):detail);
  const gesture=(key,name,scene,source,dest,thing,detail)=>motion(key,name,q=>stage(scene)+
    glyph(source,30,54,.97)+glyph(dest,129,54,.95)+glyph(thing,45+65*q,64-17*Math.sin(Math.PI*q),.68)+progress(43,110,q),detail);
  const pairTalk=(key,name,scene,items,labels,detail,actors=['child','Jo'])=>step(key,name,['前一句','后一句'],n=>
    stage(scene)+r(2,j=>glyph(actors[j],36+j*88,78,j===n?.99:.82))+
    at(38+84*n,30,shape('M-33-24H33V10H7L-1 22V10H-33Z',paper)+glyph(items[n],0,-7,.62))+
    glyph(n?'left':'right',80,65,.63),detail);
  const signed=(key,names,details)=>step(key,'信件的两端',['寄信人','收信人'],n=>stage('desk')+
    r(2,i=>glyph(i?'child':'guest',30+100*i,48,.95)+band(30+i*100,91,names[i],i===n?jade:slate,57))+
    glyph('letter',58+n*40,40,.78)+arrow(59,67,101,67,teal),details);
  const zoomPart=(key,name,scene,main,sub,point,detail)=>step(key,name,['整体','局部'],n=>stage(scene)+
    glyph(main,n?41:80,53,n?1.38:1.7)+(n?l(41+point[0],54+point[1],114,53,ochre,2.7)+
      ring(41+point[0],54+point[1],10)+round(119,54,32)+glyph(sub,119,54,1):''),detail);
  const timeFace=(x,y,h,s=1)=>at(x,y,clock(h),s);
  const countWords=(key,thing,n,name,detail)=>insert(key,name,R('图上圈出',1,n,1,'个'),v=>[
    stage('room')+r(n,i=>glyph(thing,(i+.5)*160/n,59,1.2)+(i<v?ring((i+.5)*160/n,59,34):'')),v+' / '+n,detail[v-1]]);
  icons.otter=round(0,3,16,wood)+round(-12,-11,5,wood)+round(12,-11,5,wood)+
    d(-6,0,2,paper)+d(6,0,2,paper)+round(0,8,7,'#edb783')+d(0,5,2,ink)+l(-18,8,-7,7,paper,1.5)+l(18,8,7,7,paper,1.5);
  icons.whiteCat=color(prop.cat,paper,'#edb783');
  icons.dodo=round(-3,7,16,slate)+round(7,-9,10,slate)+
    shape('M11 -9Q28 -12 23 1L19 -2L9 -2Z',gold)+d(6,-10,1.9,paper)+draw('M-8 20V23H-4M2 20V23H7',wood,2.5);
  icons.puppet=round(0,-8,12,wood)+draw('M0 5V21M-13 12L0 6 13 12M-9 23L0 16 9 23',wood,5)+d(-5,-9,1,paper)+d(5,-9,1,paper);
  motion('d0','第二样也买了',q=>stage('desk')+glyph('money',26,28,.72)+glyph('apple',99,61,.75)+
    glyph('pear',30+94*q,61-30*Math.sin(q*Math.PI),.76)+glyph('basket',109,77,1.37),
    '苹果与梨进入同一个购物篮，第二个并列动作仍是 bought。');
  motion('d1','从包里取出',q=>stage('room')+r(2,i=>glyph('map',40+q*(39+i*49),65-(20+20*i)*q,.73))+
    glyph('bag',39,69,1.31)+progress(38,130,q),q=>q===1?'两张 maps 是复数，them 指取出来找路的地图。':'Schoolbag 是容器，拖出里面的东西看看。');
  pairTalk('d2','轮到谁回答','beach',['pool','pool'],[],['问的是喜好 Do you like swimming?','回问把同一问题交给对方，没有改问是否为游泳运动员。']);
  motion('d3','谁在过街',q=>stage('road')+glyph('child',30+100*q,73,.93)+glyph('umbrella',31+100*q,39,1.14),
    'Mia 移动时带着伞，She 是过马路的人。');
  motion('d4','走在我身旁',q=>stage('day')+glyph('elephant',38+41*q,44,1.21)+
    r(2,j=>glyph('elephant',20+49*q+36*j,82,.63)),
    'I 是母象或父象的叙述视角，they 是旁边的两头小象。');
  step('d5','避开哪一块',['提示牌','行走区'],n=>stage('light')+b(6,6,90,99,grass)+
    glyph('sign',44,43,1.1)+(n?glyph('runner',126,69,.95)+arrow(127,39,127,12):ring(44,43,29)),
    ['Sign 承载了保护草地的提示。','走在旁边的小路上就是 stay off the grass。']);
  motion('d6','水滴的落点',q=>stage('day')+glyph('gate',123,59,1.08)+glyph('tree',47,65,1.38)+
    glyph('drop',47,12+69*q,.5),q=>q<.8?'Gate 提供位置，谁需要水？':'小树是叙述者。me 对应 the little tree。');
  step('d7','对照年龄',['Bo 开口','Jo 接话'],n=>stage('room')+r(2,j=>glyph(j?'Jo':'guest',40+80*j,70,n===j?1.12:.76)+
    band(40+80*j,20,j<=n?'9 years':'?',j<=n?jade:slate,69)),['nine 回答年龄。','Me too 把年龄信息延用给 Jo，不能推出班级。']);
  motion('d8','相同的本领',q=>stage('lake')+glyph('duck',26+49*q,45,.82)+glyph('otter',69+69*q,77,.82)+
    r(2,i=>l(9,57+32*i,(i?64:27)+(i?69:49)*q,57+32*i,sky,4)),
    '两条水纹对应同一动作 swim，can too 承接这种能力。');
  motion('d9','两人相遇',q=>stage('park')+glyph('wave',34+22*q,62,1.09)+glyph('child',126-22*q,62,1.09)+
    band(34+22*q,20,'Mia',jade,41)+band(126-22*q,20,'I',blue,41)+(q===1?glyph('heart',80,54,.56):''),
    'Mia 与说话的“我”构成 we。文中没有叫 Joe 的第三个人。');
  gesture('d10','传递的是什么','desk','guest','child','note','May I have the note? 中的 note 是 Here it is 所递的东西。');
  countWords('d11','tennis',2,'两人都打球',['Ben alone 只有一人，不能对应 both。','两副球拍示意 Ben 和 Lea 都打球，They 是两人。']);
  strand('d12','归还图书','books','child','shelf','book','This rule 指周五还书的整条规定。归还有助于他人借阅。',['Fri','library']);
  step('d13','把动作补回去',['起床','睡觉'],n=>stage(n?'night':'room')+timeFace(34,58,7,1.07)+
    glyph('bed',112,69,1.19)+glyph(n?'sleep':'child',n?110:91,n?53:44,.89,n?70:0),
    ['Get up 问起床，完整回应为 I get up at seven。','时间仍为七点，go to bed 却替换了原来的动作。']);
  zoomPart('d14','帮助平衡的部位','sky','bird','wing',[1,2],['bird 是单数。','They 回指复数 wings，另一个作用是帮助平衡。']);
  icons.rugby=at(0,0,shape('M-22 0Q0-25 22 0Q0 25-22 0',wood)+draw('M-6 0H6M-3-3V3M3-3V3',paper,2),1,-30);
  step('d15','沿用同一评价',['足球','橄榄球'],n=>stage('day')+glyph(n?'rugby':'ball',80,55,1.32)+r(2,j=>glyph('star',25+j*110,51,.78)),
    ['Football is exciting 给出评价。','换了运动，星标评价不变。So is rugby 表示同样令人兴奋。']);
  strand('d16','停留地点','road','town','town','train',q=>q===1?'Stop in York 后的 there 指刚到的约克。':'从 Bath 出发，继续向停车地点移动。',['Bath','York']);
  motion('d17','书包在门外',q=>stage('room')+glyph('hall',35,51,1.18)+glyph('friends',86+44*q,44,.88)+
    r(2,j=>glyph(j?'redBag':'blueBag',69+44*q+j*31,82,.6)),'The pupils 是前句的行动者。their bags 说明物品属于这些学生。');
  motion('d18','再来一些',q=>stage('desk')+glyph('soup',76,71,1.52)+glyph('spoon',81+25*q,27+24*q,1,-24*q)+
    glyph('plus',30,26,.58+q*.32),'再取同一种东西才叫 some more，前句尝的是汤。');
  pairTalk('d19','共同喜好','room',['pear','pear'],[],['第一人喜欢梨，向对方回问。','第二人也喜欢梨。too 相当于 as well，未比较多少。']);
  step('d20','第二格是谁',['对焦 Bo','拉远看'],n=>stage('room')+glyph('Jo',80,57,n?.92:1.4)+
    (n?b(12,11,136,90,'none',6,ink,2.2):'')+markPoint(23,24,'2'),
    ['第二格里的人是 Bo。','拉远到整个画框，仍只有一个人。he 不可能指一个群体。']);
  countWords('d21','lab',2,'数实验室',['先圈出一间。问题中出现的名词是 labs。','two 补回原名词是 two labs。这里没有给出建筑数量。']);
  strand('d22','一起去湖边','park','home','water','friends','We 合并了 Jo 和 I，地点变化不改变这两个人。',['home','lake']);
  step('d23','按单复数找',['单件','两件'],n=>stage('room')+glyph('desk',80,48,1.16)+
    r(2,j=>glyph('chair',35+j*90,71,.83)+(n?ring(35+90*j,71,26):''))+(n?'':ring(80,48,30)),
    ['桌子只有一张，不符合 They。','两把椅子与 They 的复数一致。brown 在描述椅子。']);
  strand('d24','折返方向','road','goal','hall','friends',q=>q===1?'回到出发的 hall。':'从 gym 沿原路反向走，back 指返回先前的地方。',['gym','hall']);
  step('d25','以谁为中心',['说话的人','听话的人'],n=>stage('light')+r(2,j=>glyph(j?'Jo':'guest',39+j*82,71,.85)+
    band(39+j*82,94,j?'Suzhou':"Xi'an",j===n?jade:slate,71))+glyph('sun',39,22,.67)+arrowDown(38+n*83,47),
    ['说话人在西安，here 以此处为中心。','听者在苏州，另一座城市的天气没有交代。']);
  insert('d26','在六只中查找',R('移动观察圈',1,6,1,'号'),n=>[
    stage('cool')+r(6,i=>{const x=31+(i%3)*49,y=29+54*Math.floor(i/3);
      return glyph(i===4?'whiteCat':'cat',x,y,.79)+(i===n-1?ring(x,y,23):'')}),
    'Cat '+n,n===5?'这只是白猫，it 单指它。':'观察圈一次选一只。找出与其他五只颜色不同的猫。']);
  motion('d27','抬头望向谁',q=>stage('space')+glyph('town',120,83,.88)+glyph('child',30,78,.94)+glyph('moon',101,28,.94)+
    trail(38,60,83,33,q,ivory),'Moon 在开头是称呼。说话人注视的对象是月亮，town 是问句里的地点。');
  step('d28','先后次序',['访客','持票访客'],n=>stage('room')+glyph('exit',126,57,1.18)+
    glyph('child',29,54)+glyph('Jo',57+33*n,64)+glyph('ticket',69+33*n,71,.57),
    ['Only visitors 限定今天准入的人。','Those 仍指访客。with tickets 进一步指出其中谁能先进入。']);
  motion('d29','谁留在原地',q=>stage('road')+glyph('friends',37,50,.88)+glyph('friends',74+53*q,81,.81)+
    band(37,18,'guides',jade,64)+band(74+53*q,41,'we',blue,43),
    'We 先走。留下的两位向导才是 They。');
  motion('d30','试戴蓝帽',q=>stage('room')+glyph('redShirt',126,58,1.06)+glyph('child',58,69,1.29)+
    glyph('blueHat',22+36*q,17+23*q,.91),'Does it fit? 询问刚才要试戴的蓝帽是否合适。');
  signed('d31',['Sam','?'],['落款 Yours, Sam 确定写信人。I 是 Sam。','本题没有给出收信人的名字，不能补成 Ben。']);
  motion('d32','追踪被反射的光',q=>stage('space')+glyph('sun',23,30,.78)+glyph('moon',125,30,.83)+
    glyph('friends',63,85,.72)+trail(41,30,106,30,Math.min(1,q*2),gold)+
    (q>.5?trail(106,37,77,71,(q-.5)*2,gold):''),
    q=>q<=.5?'太阳发出的光到达月亮。':'Moon 反射阳光。It 是前一句提到的月亮。');
  pairTalk('d33','叙述者视角','road',['train','book'],[],['Lee 讲述自己的旅途，I took the train 中的 I 是 Lee。','读者看到文字，不能把 I 当作读者自己。']);
  step('d34','同一时刻',['指针表','数字表'],n=>stage('cool')+(n?box(17,25,126,65,ink,9)+title(80,69,'06:00',104,mint,34):timeFace(80,55,6,1.8)),
    ['询问的是时间。表盘显示六点。','数字显示同一时刻。It is six 表达时间。']);
  motion('d35','顺流而下',q=>stage('light')+glyph('mountain',35,31,.9)+glyph('mountain',114,25,1.04)+
    l(72,25,72,68,sea,10)+l(72,68,113,90,sea,10)+b(94,81,65,28,sea,7)+
    round(72+41*Math.max(0,(q-.6)/.4),25+43*Math.min(1,q/.6)+22*Math.max(0,(q-.6)/.4),5,gold),
    '会流经山谷并到达海洋的是 river。这里让河流用第一人称说话。');
  step('d36','从前的叙述者',['看全岛','看讲述者'],n=>stage('sea')+glyph('island',76,70,1.54)+glyph('dodo',81,43,n?1.48:.78),
    ['岛屿是生活地点，时间是 long ago。','I 是用第一人称讲述的渡渡鸟，图为示意。']);
  motion('d37','接过风筝后',q=>stage('day')+glyph('Jo',34,72,.93)+glyph('child',95,73,.93)+
    l(100,70,57+72*q,55-31*q,ink,1.5)+glyph('kite',57+72*q,55-31*q,.82),
    'His brother 放飞 Bo 给的风筝。it 是这件物品。');
  contrast('d38','新旧对照',['newSofa','oldSofa'],['new','old'],['new 修饰灰沙发。','one 沿用 sofa，只把形容词换成 old。'],'room');
  gesture('d39','从书架抽出','books','shelf','child','book','书架给出位置。read it 中可读的对象是 book。');
  zoomPart('d40','捕食的部位','forest','owl','owlClaw',[3,19],['An owl 是单数。','They 指前面的 strong claws。图为爪的示意。']);
  motion('d41','Mina 离开',q=>stage('room')+glyph('guest',36,60,1.17)+glyph('Jo',78+54*q,65)+
    band(36,19,'aunt',jade,55)+band(78+54*q,22,'Mina',blue,49),'Mina 已经离开。She stayed at home 中留下的人是 aunt。');
  step('d42','对照学期',['秋季','春季'],n=>stage('day')+glyph('school',81,59,1.15)+
    r(2,i=>at(27+106*i,58,n?prop.flower:color(prop.leaf,orange),.8)),
    ['met 明确发生在秋季学期，That term 指同一学期。','春季只是对照，前文没有提到春季。']);
  motion('d43','举旗的两人',q=>stage('day')+glyph('friends',45+66*q,63,1.17)+glyph('flag',68+66*q,29,.84),
    '加入队伍的两位女孩是复数 They，教练没有在句中出现。');
  step('d44','转换人称',['第一人说','第二人问'],n=>stage('room')+glyph('guest',35,65,n?.82:1.13)+glyph('friends',115,66,.96)+
    arrow(58,53,89,53)+band(81,20,n?'your cousins':'my cousins',jade,103),
    ['I 说自己探望了亲戚。','另一人回问，my cousins 换成 your cousins，them 指同一群人。']);
  step('d45','在家节能',['开灯示意','关灯示意'],n=>stage('room')+glyph('home',38,56,1.13)+
    (n?'':d(116,46,33,'#ffe5a1'))+glyph(n?'off':'lamp',116,55,1.1),
    ['家是地点，图中用灯举例。','关掉不用的灯能帮助理解 saving energy。it 指整个话题。']);
  step('d46','未来设想',['使用机器人','在家学习'],n=>stage('room')+glyph('child',42,62,1.15)+
    (n?glyph('home',111,48)+glyph('book',73,66,.83):glyph('rover',112,57,.99)),
    ['主语为 Future pupils。','They 延续同一群学生，may 保留可能性。']);
  motion('d47','鸟归湿地',q=>stage('marsh')+r(2,j=>glyph('bird',21+95*q+j*18,21+45*q-j*7,.59))+
    l(28,93,137,93,teal,4),'鸟是复数，it 指单数地点 wetland。下方标出保护对象的范围。');
  step('d48','同一所学校',['日常跑步','交朋友'],n=>stage('day')+glyph('school',38,52,1.12)+
    glyph(n?'friends':'runner',106,70,1.11),['旧学校提供情境。','两件事都发生在先前提到的 old school。']);
  signed('d49',['Ana','son'],['Ana 是信中说 I 的人。','儿子是收信人，信中用 you。']);
  motion('d50','谁控制木偶',q=>stage('stage')+glyph('Jo',40,64,1.21)+l(60,48,116,25+20*q,wood,4)+
    l(116,25+20*q,116,46+20*q,ink,1.6)+glyph('puppet',116,59+20*q,.93,32*q-16),
    '木偶随 Bo 动作而动。I moved the puppet 里的 I 是 Bo。');
  pairTalk('d51','相同经历','park',['tennis','tennis'],[],['第一人说自己周日打了网球。','So did I 沿用过去的动作 played，不是去看球。']);
  motion('d52','一直亮到午夜',q=>stage('space')+at(81,50,clock(9+Math.floor(3*q),Math.round(180*q)%60),1.14)+
    r(2,j=>d(31+j*98,54,25,'#ffdd8077')+glyph('lantern',31+j*98,54,.85)),
    '示意从晚间推进至午夜，起点并非资料给定时刻。They 指持续发光的灯笼。');
  motion('d53','五月至六月',q=>stage('sea')+glyph('town',36,64,.8)+glyph('boat',49+80*q,77,.91)+
    band(35,20,'May',blue,46)+band(128,20,'June',jade,49),
    '从港口出发到抵达海湾，he 一直指船长 Jo，港口只是起点。');
  // Evidence, contradiction and an absent entry have separate visual states.
  const gap=(key,topic,scene,known,missing,labels,detail)=>step(key,topic,labels,n=>{
    const one=Array.isArray(known)?known:[known];
    return stage(scene)+r(one.length,j=>glyph(one[j],80+(j-(one.length-1)/2)*50,n?28:53,n?.69:1.18))+
      (n?roundBox(15,51,130,54,paper,slate)+glyph(missing,55,78,.69)+
        dash(78,92,126,92)+glyph('question',103,74,.69):'');
  },detail);
  const splitRecord=(key,name,scene,items,titles,notes,states)=>step(key,name,titles,n=>
    stage(scene)+r(2,j=>{
      const x=41+j*78;
      const symbol=states[j]==='empty'?'noData':states[j]==='no'?'cross':states[j]==='ask'?'question':states[j]==='zero'?'@0':'ok';
      return b(x-33,5,66,101,j===n?ivory:paper,7,j===n?jade:fog,j===n?2:1.4)+
        glyph(items[j],x,39,n===j?1.03:.72)+glyph(symbol,x,83,.69);
    }),notes);
  const calendarInfo=(x,y,label)=>at(x,y,box(-30,-26,60,55,paper,5)+box(-30,-26,60,14,coral)+
    title(0,12,label,54,ink,15)+r(2,j=>l(-18+36*j,-29,-18+36*j,-18,ink,3)));
  gap('e0','主题与行程','desk',['book','whale'],'calendar',['读主题','查日期'],['鲸是书的主题，适合作为关键词。','行程日期未给，无法把五月写进空格。']);
  motion('e1','起跑后的记录',q=>stage('road')+l(20,38,20,94,paper,4)+trail(20,88,83,88,q)+
    glyph('runner',27+56*q,55,.93)+dash(84,88,144,88)+glyph('question',132,36,.89),
    '实线只演示开始跑。故事到此为止，虚线上的比赛结果还不知道。');
  gap('e2','材质与年代','cool',['wall','stone'],'calendar',['墙体','年代'],['Made of stone 明确材料为石头。','unknown 留空，不能从材料倒推出 500 年。']);
  splitRecord('e3','否定与未问','light',['guest','Jo'],['问过 Ana','未问 Jo'],['Ana 用 don’t like 否定喜欢。','Jo wasn’t asked，不能给 Jo 填入喜好。'],['no','empty']);
  motion('e4','首尾有何记录',q=>stage('room')+glyph('bell',22,22,.71)+glyph('hall',80,57,1.27)+
    r(Math.ceil(3*(1-q)),i=>glyph('child',44+35*i+19*q,81,.71))+
    (q>.2&&q<1?glyph('question',134,22,.65):''),
    q=>q===1?'最终大厅空了，说明人已离开。':q?'画面仅示意人员减少，人数和看门人的行为都未记录。':'起点是铃响，拖动看最后的大厅。');
  step('e5','订单不是秤单',['数箱子','查重量'],n=>stage('desk')+r(2,i=>glyph('pear',42+76*i,n?33:49,.8)+
    glyph('box',42+76*i,n?56:73,.91))+(n?tag(80,94,'? kg',88,blue):''),
    ['两只包装箱是订单数量。','kg 是质量单位。两箱不能解释为每箱 2 kg。']);
  splitRecord('e6','天气与问句','sky',['sun','town'],['York 城','Bath 城'],['York 的晴天是陈述句明确给出的。','Bath 用问句询问，仍需当地资料。'],['yes','ask']);
  step('e7','购买与可能',['已买','还可能买'],n=>stage('desk')+glyph('bag',46,59,1.18)+glyph('hat',46,34,.9)+
    (n?glyph('blueHat',118,54,.94)+glyph('question',119,20,.58):glyph('money',118,56,.85)),
    ['Bought 锁定已经购买的红帽。','May buy 留有可能，蓝帽还不能放进购物袋。']);
  step('e8','分别查值日',['黑板','地面'],n=>stage('room')+box(27,11,106,53,jade)+
    r(7,i=>d(27+16*i,83+(i%2)*7,n?3.2:1.7,wood))+
    (n?l(125,33,107,77,wood,5)+shape('M98 76H114L120 89H91Z',gold):glyph('ok',81,38,.91)),
    ['干净的是黑板。','Still need to sweep 说明扫地还没完成。']);
  step('e9','提醒和位置',['问钥匙','提醒拿包'],n=>stage('room')+glyph('bag',111,65,n?1.32:.86)+
    glyph('key',40,55,n?.83:1.18)+glyph('question',44,23,.55)+(n?arrowDown(112,31):''),
    ['问句并未给出钥匙位置。','确实提醒带包。图中物品分别列示，原话没有说钥匙在包里。']);
  gap('e10','数量与产地','desk',['apple','apple','apple'],'map',['数苹果','查产地'],['图中共三只苹果。','产地栏缺失，不知道是否种在镇上。']);
  splitRecord('e11','照片与空栏','light',['fox','owl'],['狐狸照片','猫头鹰栏'],['照片中有一只狐狸。','猫头鹰只是栏目的图标，没有记录它出现。'],['yes','empty']);
  step('e12','节日卡片',['查看日期','查找食物'],n=>stage('space')+glyph('lantern',37,54,1.11)+
    (n?glyph('bowl',112,67,.93)+glyph('question',110,32,.64):calendarInfo(108,55,'Mar 3')),
    ['卡片写明 March 3。','卡片没有列出食物，不能补上 rice cakes。']);
  splitRecord('e13','谁有跑步记录','light',['runner','runner'],['Jo 的回答','Lee 的记录'],
    ['Jo 亲口说 I didn’t run，与“Jo 跑了”相反。','Lee 一栏没有记录。不知道是否跑过。'],['no','empty']);
  step('e14','相册的空栏',['地点标签','日期标签'],n=>stage('lake')+glyph('camera',38,69,1.07)+
    (n?calendarInfo(118,43,'?'):tag(105,39,'Lake Park',90)),['地点栏写着 Lake Park。','日期栏为问号，相片没有提供七月的依据。']);
  step('e15','检查地图边缘',['完整 A','破损 B'],n=>stage('desk')+
    shape(n?'M20 27L41 40L61 25L85 41L98 25L116 34L139 22V100H20Z':'M20 10H139V100H20Z',paper)+
    draw('M33 86L68 62L97 79L117 52',teal,4)+glyph('tree',53,49,.57)+glyph('home',112,83,.56)+
    (n?dash(21,10,139,10)+glyph('question',79,20,.55):''),
    ['完整的 A 图没有星标，可排除说法。','B 图上端缺失，无法判断那里原先有没有星标。']);
  const diary=(key,names,kind,subject,detail)=>step(key,'翻查两天的记录',names,n=>stage('desk')+
    r(2,i=>{const x=40+80*i,v=kind[i];
      return b(x-34,10,68,92,n===i?ivory:paper,7,n===i?jade:fog,n===i?2.5:1)+
        glyph(subject,x,33,n===i?.73:.52)+b(x-26,55,52,39,paper,4,slate,1.5)+
        (v==='blank'?'':v==='no'?glyph('cross',x,74,.64):title(x,82,'0',32,blue,23))
    }),detail);
  diary('e16',['星期一','星期二'],['zero','blank'],'bird',['Monday 有观察，数量明确为零。','Tuesday 没有计数，空栏不能改写成零。']);
  diary('e17',['星期二','星期三'],['blank','no'],'note',['空栏表示没写记录，不能说已完成。','按本题图例，叉号明确表示未完成。']);
  gap('e18','地点与生长','light',['tree','tree','tree'],'calendar',['场景','生长周期'],['故事明确提到森林。','没有交代树的生长过程，无法推出一年。']);
  gap('e19','出发安排','day','@9:00','flagPin',['出发时间','集合位置'],['行程明确从九点开始。','集合地点没有给出，车站并未得到确认。']);
  icons.greyBird=color(prop.bird,slate,blue);
  gap('e20','观察记录','park','greyBird','bowl',['羽色','食物'],['灰鸟落下是观察事实。','没有记录进食，不能给它补上种子。']);
  motion('e21','观察到哪一步',q=>stage('park')+glyph('bowl',47,78,.97)+l(31,72,63,72,sea,4)+
    glyph('guest',74+63*q,59,.86)+(q>.6?glyph('question',43,30,.76):''),
    q=>q<.6?'已有记录是放了水。':'观察者先离开了。后续没有看到鸟来喝水，不能把放水等同于饮水。');
  const bud=draw('M0 20V-6',jade,4)+shape('M0-22Q-16-5 0 0Q16-5 0-22Z',rose)+at(-6,8,prop.leaf,.39);
  icons.bud=bud;
  gap('e22','看到与期待','day','bud','calendar',['今早','何时开花'],['今早看到了花苞。','Wonder 表示想知道开花日期，不能确定就在明天。']);
  motion('e23','沿标尺试移',q=>stage('light')+glyph('rover',30+100*q,51,.95)+r(11,i=>l(29+i*10,77,29+i*10,88,ink,1.5))+
    title(80,102,'? miles',93,jade),'滑动只演示车轮能移动。刻度没有实际距离数据，不能推出十英里。');
  gap('e24','影评的两种信息','cool',['film','happy'],'clock',['感受','片长'],['funny 是影评人的感受。','片长未列出，不能写成两小时。']);
  gap('e25','意愿与时间','sky',['pool','child'],'calendar',['游泳意愿','可用时间'],['Lee 想加入并且会游泳。','哪天有空一栏留白，不能指定星期五。']);
  step('e26','人生记录',['出生','长大'],n=>stage('light')+glyph(n?'guest':'baby',49,58,1.24)+
    (n?glyph('town',116,55,.88)+band(116,91,'York',jade,58):glyph('question',116,58,.91)),
    ['出生地没有给出。','Grew up in York 只确认成长地点。']);
  splitRecord('e27','查餐单','light',['rice','bowl'],['午餐','晚餐'],['午餐明确列出米饭。','晚餐栏空白。空碗是栏目图标，不能从无记录推出没吃饭。'],['yes','empty']);
  step('e28','画面与寓意',['游行画面','寻找解说'],n=>stage('space')+r(3,j=>glyph('lantern',32+48*j,n?32:54,n?.79:1))+
    (n?tag(80,84,'Meaning  ?',113,blue):''),['影片呈现了游行中的灯光。','原片没有解释寓意，无法判断是否代表好运。']);
  motion('e29','比较影长',q=>stage('light')+l(18,89,142,89,slate,2)+l(34,89,34,21,wood,7)+
    dash(139,68,139,94)+l(34,85,139-71*q,85,slate,7)+arrowDown(139-71*q,71),
    '用没有单位的示意图还原变短过程，没有加入阳光或云量的假设。');
  step('e30','交通计划',['火车','公交','住宿'],n=>stage('light')+glyph(['train','bus','home'][n],80,48,1.3)+
    tag(80,94,['booked','maybe','—'][n],89,n===0?jade:slate),['已订好火车。','Maybe 只表示可能搭公交。','没有任何旅馆信息。']);
  pairTalk('e31','希望与决定','room',['teacher','question'],[],['妈妈希望孩子从教。','孩子说自己还没决定职业。'],['guest','child']);
  motion('e32','查看浮物内部',q=>stage('sky')+b(6,63,148,46,sea,6)+box(31,32,98,51,gold,16)+
    (q?b(80-41*q,40,82*q,34,ivory,14):'')+(q>.6?title(80,61,'air',35):'')+l(7,64,152,64,blue,2.2),
    '移动的是剖面观察窗。空气空间有助漂浮，原文并未说明能漂浮多久。');
  gap('e33','申请表','room',['letter','hall'],'money',['请求','预算'],['信件请求使用大厅。','预算框是空的，不能给出五十英镑。']);
  step('e34','状态与趋势',['当前标签','近期变化'],n=>stage('light')+(n?
    l(25,19,25,83,slate,3)+l(25,83,142,83,slate,3)+glyph('question',82,54,1.04):
    glyph('note',78,38,.94)+tag(80,85,'at risk',103,ochre)),
    ['资料卡直接写了 at risk。','没有近期数量，无法连出趋势线。']);
  gap('e35','设备与成绩','room',['gadget','gadget'],'note',['数设备','查分数'],['照片中只有两台平板这一事实。','未提供成绩，更没有数据证明设备使分数提高。']);
  insert('e36','十年后的范围',R('距报告',0,10,0,'年'),n=>[stage('light')+r(11,j=>l(20+12*j,40,20+12*j,64,slate,1.5))+
    arrowDown(20+12*n,35)+l(20,52,20+12*n,52,teal,6)+tag(80,88,String(2020+n),70),
    '2020 + '+n+' = '+(2020+n),'起算年为 2020。到 2030 也只有 may change 的预测，不能说一定改变。']);
  step('e37','清点与查用水',['清点衣物','查用水量'],n=>stage('light')+r(6,j=>glyph('shirt',34+j%3*46,(n?23:33)+Math.floor(j/3)*(n?34:49),n?.71:.92))+
    (n?tag(80,92,'? litres',95,blue):''),['记录确有六件棉衫。','未提供耗水量，六件衣服的数量不能换算成每件十升。']);
  icons.soil=box(-22,-17,44,36,wood)+draw('M-6-17L6-3L0 4L6 20M6-3L22-9M0 4L-22 0',ink,2);
  gap('e38','观测与比较','light','soil','drop',['看土壤','查水量'],['土壤看上去干燥。','没有各方用水统计，无法判断谁最多。']);
  motion('e39','叶片变色',q=>stage('cool')+at(80,56,color(prop.leaf,'rgb('+Math.round(98+142*q)+','+Math.round(156+43*q)+','+Math.round(73-20*q)+')'),1.67,-22*q),
    '叶片变黄是记录到的变化。Maybe 表示对光照原因的猜测。');
  step('e40','范围能否扩大',['某些公园','所有公园'],n=>stage('cool')+r(3,j=>glyph('tree',32+j*48,47,.83)+(n||j===0?ring(32+j*48,47,21):''))+
    tag(80,93,n?'all ?':'by 2030',94,n?slate:jade),['圈一处仅举例理解 some。记录给出日期 2030，might 是推测。','把范围扩大为 all 并改为肯定语气，超过了原文。']);
  step('e41','缩小话题',['所有出行','公交上学'],n=>stage('light')+r(3,j=>glyph(['train','bus','bike'][j],29+51*j,46,n&&j!==1?.46:.87))+
    (n?ring(80,46,28)+glyph('school',80,92,.74):''),['Travel 涵盖多种方式。','Bus trips to school 把话题缩小。没有数据说明大多数人选公交。']);
  step('e42','愿望与结果',['父母希望','实际结果'],n=>stage('light')+(n?calendarInfo(46,56,'next week')+glyph('question',116,55):
    glyph('family',42,57,.97)+glyph('trophy',120,56,.86)+glyph('heart',80,27,.48)),
    ['奖杯表示父母希望孩子赢。','决赛还在下周，不能确认比赛结果。']);
  step('e43','两种主张',['城镇 A','城镇 B'],n=>stage('light')+r(2,i=>glyph('town',34+i*92,64,.92)+markPoint(34+i*92,95,i?'B':'A'))+
    glyph('question',79,20,.66)+arrow(33+94*n,41,71+18*n,21),['城镇 A 提出主张。','城镇 B 也提出主张。缺少带日期的地图，还不能裁定。']);
  gap('e44','比赛海报','room',['@Fri','@4:00'],'flagPin',['开赛时间','比赛地点'],['时间是周五四点。','To be confirmed 意为待确认，未明示体育馆。']);
  motion('e45','沿实线前进',q=>stage('light')+glyph('mountain',122,37,1.03)+l(42,12,57,98,sea,8)+
    trail(14,90,79,63,q)+dash(79,63,116,29)+glyph('runner',19+60*q,72-25*q,.71),
    q=>q===1?'实线停在溪流对岸，山顶还在前方。虚线只表示未确认的后续。':'移动到对岸，观察已经完成的路段。');
  diary('e46',['星期一','星期二'],['no','blank'],'book',['No reading 是星期一没有阅读的明确记录。','星期二空栏表示缺少资料。']);
  gap('e47','照片与频率','space',['lantern','lantern'],'calendar',['画面','年份'],['图中能看到红灯笼。','年份未知，单张照片也不足以证明每年举行。']);
  pairTalk('e48','两队的约定','room',['friends','question'],[],['两队达成了见面的约定。','日期还在讨论中，六月并未确定。'],['friends','friends']);
  motion('e49','想象的画面',q=>stage('road')+glyph('car',30+96*q,79-55*q,.96,-12*q)+
    trail(20,93,126,38,q)+tag(44,17,'idea',61,blue),
    '图中演示的是作者对未来的想象。could fly 不能改写成 will certainly fly。');
  // Compare visible evidence with what a host, editor or correspondent says.
  motion('f1','门前的礼节',q=>stage('day')+glyph('gate',79,53,1.29)+
    at(31,96,at(0,-23,kid(blue,'wave'),.95),1,37*q)+glyph('guest',126,63,.98)+
    (q>.7?tag(55,21,'Thanks!',78):''),
    '活动主办人的说法是用鞠躬感谢来宾，不能由这次活动推至所有场合。');
  motion('f4','观察门上的纸',q=>stage('room')+glyph('door',97,59,1.85)+
    at(25+72*q,55,box(-13,-13,26,26,coral,1),1,45),
    '移到门上的红纸是画面能呈现的内容。祝愿好运不等于照片证明好运。');
  strand('f7','探望长辈','day','home','elder','friends','Visit 是可以付诸行动的关心。长寿是愿望，不能保证。',['we','visit']);
  step('f10','同在六月',['山村','海边镇'],n=>stage(n?'beach':'cool')+glyph(n?'town':'mountain',59,52,1.37)+
    tag(122,28,n?'warm':'cool',59)+band(80,94,'June',jade,63),
    ['山村说六月凉爽。','海边镇说当地温暖。不要将当地气候推广到所有地方。']);
  motion('f13','将剪纸贴上',q=>stage('room')+glyph('window',104,56,1.75)+
    glyph('redRabbit',28+76*q,65-10*q,.91),
    q=>q===1?'On the window 给出位置。兔子的寓意来自另一条材料。':'拖动兔子剪纸，对照地点材料。');
  step('f16','地理信息来源',['游记夜景','城市地图'],n=>n?
    stage('light')+r(2,j=>glyph('town',39+81*j,65,.93))+draw('M80 4Q53 34 79 56T84 108',sea,9):
    stage('space')+glyph('town',79,61,1.45)+r(5,j=>d(46+17*j,79,3.5,gold)),
    ['Loved 是游记作者的个人感受。','地图示意河流穿过城镇，适合用在地理介绍。']);
  step('f19','本次轮到谁',['通常','这一次'],n=>stage('desk')+glyph(n?'guest':'teacher',63,53,1.2,n?-9:4)+
    glyph('bowl',94,74,.91)+tag(117,21,n?'aunt':'Dad',64),['Usually 指爸爸通常做饭。','This time 只限定这一次由姑姨辈的亲人做饭。']);
  step('f22','图案与讲述',['看图案','听讲述'],n=>stage('desk')+box(11,18,95,78,ivory)+
    r(2,i=>at(39+40*i,58,color(prop.bird,coral,blue),.78))+(n?glyph('guest',131,68,.89)+tag(120,26,'joy',60):''),
    ['图案可数出两只鸟。','Joy 是 Nan 亲口表达的愿望，不是图案能保证的结果。']);
  step('f25','核对年份',['去年回忆','今年通知'],n=>stage('light')+(n?timeFace(78,44,6,1.35):glyph('bowl',80,41,1.19))+
    tag(80,91,n?'this year':'last year',100),
    ['去年饭后去了活动，不能反推开始时刻。','今年的通知明确写着六点。']);
  step('f28','从概述到回忆',['种植者','祖孙俩'],n=>stage('park')+glyph('field',111,65,1.12)+
    glyph(n?'elder':'guest',36,59,.94)+(n?glyph('child',70,71,.8):''),
    ['Some growers 是对部分种植者的概述。','I remember 把画面缩小到自己帮助祖父的一件事。']);
  step('f31','问候的场合',['开幕式','家中'],n=>stage(n?'room':'stage')+glyph(n?'friends':'wave',76,58,1.31)+
    (n?glyph('talk',114,30,.68):glyph('flag',114,27,.81)),
    ['At this opening 限定在这次开幕挥手。','在家聊天是另一种场合，不能把挥手说成处处都使用。']);
  step('f34','联想与使用',['声音联想','在家使用'],n=>stage(n?'room':'light')+
    glyph(n?'sign':'sound',48,54,1.02)+glyph(n?'home':'sound',114,54,1.02),
    ['相似图符比喻他听到的发音相近，没有给出两个词的实际读音。','使用地点只说明在家使用，不说明发音。']);
  step('f37','找不同',['看共同点','看特色'],n=>stage('cool')+r(2,j=>glyph(n?(j?'kite':'boat'):'family',41+78*j,52,1.04)+
    markPoint(41+78*j,94,j?'B':'A')),['两个活动都有家庭参加。','一个有船，另一个有风筝。不能说两边都有船。']);
  motion('f40','展开灯谜纸条',q=>stage('space')+box(65,45,30,18+34*q,ivory,3)+
    (q>.2?title(80,58+32*q,'?',21,ink,18):'')+glyph('lantern',80,33,1.17),
    '抽出灯笼上的谜条，才能解释 solve puzzles 这一步。活动名本身未说明玩法。');
  motion('f43','红线与希望',q=>stage('desk')+round(80,55,23,ivory)+
    draw('M18 85Q-1 20 77 54Q'+(80+74*q)+' 85 125 48',rose,4)+
    (q===1?tag(80,18,'hope',66):''),'系红线是可见的动作，peace 是希望，不能把希望表述成保证。');
  step('f46','纪念对象',['河畔','广场'],n=>stage(n?'light':'lake')+glyph(n?'teacher':'penTip',80,54,1.16)+
    tag(80,92,n?'teachers':'poet',88),['河畔纪念诗人。图中用笔来表示诗人。','广场上感谢教师，不要把两个地点错配。']);
  pairTalk('g0','把提问还给对方','room',['@6:00','question'],[],['记录里写的是六点起床。','接 What about you? 把同样的作息问题问回去。']);
  step('g4','地图的帮助',['拐弯走','按图走近路'],n=>stage('light')+draw('M29 77V25H130V77',n?fog:blue,n?2:5)+
    l(29,77,130,77,n?teal:fog,n?5:2)+glyph('home',29,77,.79)+glyph('school',130,77,.79)+glyph('map',80,49,.67),
    ['折线是示意的绕路，不表示具体长度。','近路说明地图如何帮忙。原文没有收到自行车的记录。']);
  step('g6','找出动作',['倾听','分享'],n=>stage('room')+glyph('guest',34,56,.91)+glyph('child',126,56,.91)+
    glyph(n?'book':'sound',81,49,.75)+tag(80,92,n?'shares':'listens',83),
    ['Listens 表示听的动作。','Shares 也是动作词，和形容词 nice 的作用不同。']);
  step('g8','回信的两个部分',['爸爸的职业','一起做什么'],n=>stage(n?'road':'room')+(n?
    glyph('bike',46,65,.94)+glyph('bike',114,65,.94)+tag(80,17,'Sundays',95):glyph('suit',80,46,1.32)+tag(80,92,'nurse',90)),
    ['第一问需要具体职业 nurse。','第二问回答共同骑行。图为 ride 的一种示意，原文没有指定交通工具。']);
  contrast('g10','筛选经历',['mic','ball'],['choir','football'],['校合唱团经历直接回应 singing。','踢球也是原记录中的活动，和本次询问的主题不同。'],'stage');
  insert('g12','发照片的期限',R('五月日期',3,9,3,'日'),n=>[
    stage('light')+r(7,i=>b(9+21*i,54,17,26,i<=2?teal:fog,3)+title(17+i*21,71,String(3+i),17,i<=2?paper:ink))+
    glyph('photo',17+21*(n-3),29,.64)+tag(80,95,'by 5 May',103),
    'May '+n,n<5?'今天为 3 日，5 日之前可以发。':n===5?'By 5 May 包含截止日。':'已过截止日，9 日是展示日期。']);
  step('g16','通知缺哪一项',['已知时间','补上地点'],n=>stage('light')+(n?
    glyph('gate',80,40,1.17)+arrow(128,65,128,20,blue,3)+title(128,13,'N',23):
    timeFace(80,44,4,1.35))+tag(80,93,n?'north gate':'Fri · 4',109),
    ['周五四点来信里已经写了。','Where 要求提供集合地点，记录明确是北门。']);
  step('g18','选择投稿栏目',['旅行日记','时刻表'],n=>n?
    stage('cool')+glyph('bus',38,54,.95)+r(3,i=>b(77,22+24*i,65,18,paper,2)+dash(84,31+24*i,136,31+24*i)):
    stage('lake')+glyph('guest',81,63,1.29)+r(3,i=>l(20+i*13,32+i*10,109+i*10,32+i*10,'#ffffffad',5)),
    ['雾拂过脸是个人感受，适合旅行日记。','资料没有公交发车时间，不能填时刻表。']);
  step('g20','报名要素',['找谁','去哪里'],n=>stage('room')+glyph(n?'door':'guest',77,48,1.19)+
    tag(80,93,n?'Room 2':'Kim',87),['报名要找 Kim。','地点也要明确，去 2 号房间。']);
  insert('g22','以落款为基准',R('七月日期',14,16,15,'日'),n=>[stage('sky')+
    calendarInfo(43,45,String(n))+glyph(['pool','letter','sail'][n-14],116,46,1.03)+
    tag(80,95,['yesterday','today','tomorrow'][n-14],105),
    n+' July',n===14?'15 减 1 得 14。游泳在昨天。':n===15?'落款 15 日是时间基准。':'15 加 1 得 16。明天去帆船活动。']);
  insert('g24','试改参与年龄',R('试改年龄',7,14,9,'岁'),n=>{
    const allowed=n>=8&&n<=10,film=n>=12,x=17+(n-7)*18;
    const art=stage('light')+r(8,i=>title(17+i*18,98,String(7+i),17,ink,12))+
      l(x,16,x,84,ochre,2.6)+b(26,24,54,23,allowed?teal:slate,5)+b(98,55,54,23,film?blue:slate,5)+
      title(53,40,'art',48,paper,13)+title(125,71,'film',47,paper,13)+
      round(x,13,5,gold);
    return [art,n+' years · '+(allowed?'Sat':film?'Sun':'—'),
      (n===9?'收信人九岁。':'这是试改年龄。')+(allowed?'符合周六美术的 8 至 10 岁。':film?'达到周日电影的 12 岁下限。':'两项都不符合。')];
  });
  motion('g28','为羽毛补地点',q=>stage('lake')+glyph('wing',56+45*q,57,.86)+glyph('flagPin',122,20+48*q,.9),
    '落点示意在池塘边。记录给出 pond，lovely 只增加描述，没补上 where。');
  insert('g34','地图与反馈',R('假设收到致谢',0,50,8,'人'),n=>[
    stage('cool')+r(50,j=>{const x=14+j%10*14.7,y=14+16*Math.floor(j/10);
      return j<n?d(x,y,5.5,teal):b(x-5,y-5,10,10,paper,2,slate,1.1)})+tag(80,97,n+' / 50',87),
    'thanks · '+n,(n===8?'实录为 8 人致谢。':'试改致谢人数。')+'方格按 50 份地图作对照，不表示 50 位不同使用者或满意率。']);
  insert('g38','图书支出',R('试改图书占比',0,100,25,'%',5),n=>[
    stage('desk')+glyph('book',42,39,1.03)+tag(106,36,n+'%',65)+
    r(20,i=>b(10+7*i,72,6,23,i<n/5?teal:paper,1,slate,.65))+arrowDown(10+7*n/5,68),
    '80 × '+n+'% = '+80*n/100+' 元',(n===25?'原题图书占 25%。':'试改比例。')+'每格为 4 元，基数始终是五月的 80 元。']);
  function install(row){
    const [id,name,key,type,sourceTag,s1,s2,good,miss,why]=row;
    const [g,k]=key.split('-').map(Number),alias=({10:'a',11:'b',49:'c',20:'d',22:'e',26:'f',30:'g'})[g]+k;
    const order=(g*3+k+good.length)%2,opts=order?[miss,good]:[good,miss];
    const lesson=({20:refer,22:verify,26:exhibition,30:letter})[g]||({T:table,F:flow,V:flow,P:survey})[type[0]];
    const task=lesson({k,type,tag:sourceTag,s1,s2,good,miss,why,order,opts});
    const diagram=diagrams[alias];
    if(!diagram)throw Error('Missing diagram '+alias);
    if(labs[id])throw Error('Duplicate activity '+id);
    const old=task.controls,used=new Set(old.flatMap(q=>q.labels||[])),idx=old.length,extra=diagram.control;
    const axis=extra.labels?C(extra.name,extra.labels.map(z=>used.has(z)?'图中 '+z:z),extra.start):extra;
    const words=task.prompt+(axis.labels?'点右图切换':'拖右图调整')+'「'+extra.name+'」。';
    lab(id,name,'contrast-898-'+key,words,[...old,axis],task.action,(values,show)=>{
      const n=values[idx],[cards,spoken,current,proof,extraInfo]=task.render(values,show);
      const [art,status,detail]=diagram.paint(n,values,row);
      const scene=part('trial',at(190,29,art+b(0,0,160,112,'transparent')));
      const handle=axis.labels?tap(idx,(n+1)%axis.labels.length,scene):drag(idx,scene,126/(axis.max-axis.min));
      const buttons=axis.labels?r(axis.labels.length,z=>{
        const w=160/axis.labels.length,x=190+z*w;
        return tap(idx,z,roundBox(x,162,w-2,31,z===n?jade:paper,z===n?jade:fog)+title(x+w/2-1,182,axis.labels[z],w-7,z===n?paper:ink,13));
      }):rail(idx,n,axis.min,axis.max,207,333,178);
      const whole=roundBox(184,3,172,194,paper,'#b9d6cc')+tag(210,16,axis.labels?'对照':'演示',42,jade,12.5)+
        title(293,20,diagram.name,116,ink,14)+handle+title(270,155,status,154,jade,13.5)+buttons;
      const note=status+' · '+detail+extraInfo;
      return [part('outer',cards)+part('figure',whole),spoken+'\n'+current+'\n'+note,proof+'\n'+note];
    });
    const entry=labs[id];
    if(!entry)return;
    // Animation follows the illustration. The chosen source supplies the audio.
    // Restore the classroom's tab and notebook order before handling any input.
    const run=entry.run;
    entry.run=(root,result)=>{
      run(root,result);
      const tools=root.querySelector('.contrast898 .project-tools');
      tools.prepend(tools.lastElementChild);
    };
    englishPlayback880(entry,axis);
    const setup=entry.run;
    entry.run=(root,result)=>{
      setup(root,result);
      const tools=root.querySelector('.contrast898 .project-tools');
      tools.append(tools.firstElementChild);
      const panel=root.querySelector('.contrast898'),stage=panel.querySelector('.project-stage');
      const viewport=document.createElement('div'),cue=document.createElement('p'),detail=document.createElement('p'),toggle=document.createElement('button');
      viewport.className='note-view';cue.className='note-cue';toggle.className='note-zoom';
      detail.className='note-detail';detail.setAttribute('aria-hidden','true');
      stage.before(cue,viewport);viewport.append(stage);viewport.after(detail,toggle);
      toggle.type='button';
      let zoom=false;
      const sync=()=>{
        cue.hidden=detail.hidden=!zoom;
        toggle.setAttribute('aria-pressed',String(zoom));
        toggle.textContent=zoom?'显示全图':'放大图示';
        viewport.classList.toggle('enlarged',zoom);
        if(zoom){
          const lines=panel.querySelector('.project-legends').textContent.split('\n');
          if(cue.textContent!==lines[0])cue.textContent=lines[0];
          if(detail.textContent!==lines[2])detail.textContent=lines[2];
        }
      };
      toggle.onclick=()=>{zoom=!zoom;sync()};
      panel.querySelector('.project-check').addEventListener('click',()=>{if(zoom)toggle.click()});
      panel.addEventListener('keydown',e=>{if(zoom&&e.key==='Escape')toggle.click()});
      panel.addEventListener('input',sync);
      panel.addEventListener('click',sync);
      stage.addEventListener('pointermove',e=>{if(zoom&&e.buttons)sync()});
      const listen=panel.querySelector('.k-actions button:last-of-type');
      tools.children[task.voice].addEventListener('click',e=>{
        if(e.isTrusted&&e.target.closest('button'))listen?.click();
      });
      stage.addEventListener('click',e=>{
        if(e.isTrusted&&e.target.closest('[data-tap="'+task.voice+'"]'))listen?.click();
      });
      sync();
      if(task.notebook)notebook(panel,task.notebook);
    };
  }
  // The optional draft remains on this page. It is never sent to speech
  // synthesis, scoring, the coach, or local storage.
  function notebook(panel,goal){
    const note=document.createElement('details'),summary=document.createElement('summary');
    const intro=document.createElement('p'),preview=document.createElement('p');
    note.className='my-evidence';
    summary.textContent='动笔写一封短笺';
    intro.textContent=goal+' · 只供本次练习，复位或离开即清空。';
    preview.setAttribute('aria-live','polite');
    note.append(summary,intro);
    const fields=['称呼','正文','落款'].map((title,i)=>{
      const wrap=document.createElement('label'),input=document.createElement('input');
      wrap.textContent=title;input.type='text';input.maxLength=90;
      input.placeholder=['Dear Jo,','Thanks for …','From Kim'][i];
      input.autocomplete='off';input.spellcheck=false;input.addEventListener('input',refresh);
      wrap.append(input);note.append(wrap);return input;
    });
    const clear=document.createElement('button');clear.type='button';clear.textContent='清空草稿';
    clear.onclick=()=>{for(const input of fields)input.value='';refresh();fields[0].focus()};
    note.append(preview,clear);panel.append(note);refresh();
    function refresh(){
      const text=fields.map(el=>el.value.trim()),filled=text.filter(Boolean).length;
      preview.textContent=filled===3?'再读一遍，是否回答了收件人的问题？ '+text.join(' '):
        '已填 '+filled+' / 3 项 · 自己核对意思。';
    }
  }
  install(["english.beijing-four-lower-connect-a-smart-place-to-a-device-and-what-it-does","把智慧社区英语介绍里的地点、设施和作用连起来","10-9","F2","社区灯的作用/Place/Use","Entrance/Sensor/Lights","At the gate/Detects movement/Lights the way","The light helps people see.","The entrance is the sensor.","入口是地点，感应器是部件，照亮路面才是作用。"]);
  install(["english.beijing-six-upper-match-protective-clothing-to-a-work-need","用英文职业服装介绍连接工作需要、衣物特点和作用","10-20","F2","工作服上的口袋有什么用？/Need/Result","Carry pens/Pocket/Keep handy","A teacher's task/Stitched on the jacket/Pens within reach","The pocket keeps pens handy.","The pens hold the jacket.","需要决定设计，衣服特点再对应使用效果。"]);
  install(["english.fltrp-seven-lower-distinct-animal-card","给英语动物资料卡区分能力、环境和研究用途","10-32","F2","动物资料卡 · 研究用途/Animal/Research","Bat/Echo/Study sound","Active at night/Uses returning sounds/Explore echoes","The case helps us study echoes.","Night is the research tool.","先分清活动时段和利用回声的能力，再看研究目的。"]);
  install(["english.fltrp-wusi-seven-lower-distinct-number-meaning","在英语科技资料卡中辨认年份、比例和用途","10-34","T12","资料 B · 用途/Year/Share/Use","A/2018/30%/travel","B/2020/50%/study","B is used for study.","B is used for fifty years.","年份和比例是不同量，Use 单独标出用途。"]);
  install(["english.yilin-seven-upper-distinct-gift-money-writing","组织英语压岁钱短文时分清来源、用途与管理方法","10-44","F1","压岁钱记录 · 具体用途/From/Manage","Family/Buy books/Keep a log","Who gave it/What I spent it on/How I track it","I used some to buy books.","I used some to receive a gift.","来源回答谁给的，用途回答花在哪里，记录是管理办法。"]);
  install(["english.fltrp-eight-upper-distinct-ad-feature","在英语创意广告中用工作方式解释产品用途","10-47","F2","创意广告里的实际用途/Part/Goal","Clip/Holds pages/Read freely","A new clip/Keeps the book open/Hands free","The clip frees your hands.","The clip writes the book.","从夹住书页的方式解释可以腾出双手的用途。"]);
  install(["english.kepu8-money-read-eligibility-use-and-return-timing-in-a-support-notice","分开登记英文支持说明的资格、用途和归还时间","10-51","T01","借用设备 · 用途/Who/Why/Return","Laptop/pupils/study/Fri","Camera/staff/film/Mon","Pupils borrow it for study.","Friday is the intended use.","谁有资格、借来做什么、何时归还，分别读三列。"]);
  install(["english.she-eight-lower-distinct-ancient-invention","给英语古代发明卡分列材料、直接用途与长期影响","10-54","F1","展板 · 直接用途/Material/Impact","Paper/Write/Share ideas","A writing surface/Record a message/Spread knowledge","People write on paper.","Sharing ideas is the material.","先说能直接做的动作，再解释更长远的影响。"]);
  install(["english.yilin-eight-lower-practice-energy-explanation","在英语绿色住宅说明中串联能源来源、转化和用途","10-56","F1","绿色住宅 · 找到转化装置/Source/Use","Sunlight/Panel/Light","Energy input/Produces electricity/Lamp gives light","The panel makes electricity.","The lamp provides sunlight.","光照、转化装置和灯的使用属于三个环节。"]);
  install(["english.bnu-nine-upper-separate-sharing-from-buying-recycled","根据英语购物建议分辨共享、延长使用和购买再生制品的不同作用","10-60","F1","选择延长使用寿命的做法/Share/Buy","Borrow/Repair/Recycled","Use together/Make it last/Choose reused material","Repair helps it last longer.","Borrowing means buying new.","共用、修理和选择再生材料的作用不同。"]);
  install(["english.sh9-food-read-part-to-function-links-within-an-english-food-information-panel","按英语信息图连起食物分类、示例与说明功能","10-71","F1","食物信息图 · 找到实例/Class/Use","Fruit/Apple/Example","Broad group/One kind of fruit/Makes the class clear","An apple illustrates fruit.","Fruit is one kind of apple.","类名范围较大，苹果是用来帮助说明的例子。"]);
  install(["english.fltrp-eight-lower-distinct-seasonal-adaptation","从英语自然规律图表匹配季节条件、做法和益处","11-3","T11","Dry season · 益处/Action/Benefit","Wet/store rain/save water","Dry/use mulch/less loss","Mulch helps limit water loss.","Mulch stores rain in a tank.","按季节同一行连读条件、动作和效果。"]);
  install(["english.pep7-clubs-copy-ad-fields-without-changing-their-owner-or-purpose","核对招募卡表格中的地点、联系对象和时刻是否串栏","11-7","T11","Music · 联系谁？/Place/Call/Time","Film/Hall/Jo/4 pm","Music/Room 2/Lee/3 pm","Call Lee about music.","Call Jo at three for music.","同一行查齐地点、联系人和时间，避免把电影组联系人移过来。"]);
  install(["english.jieli4-watch-search-a-possession-grid-for-an-item-or-item-pair","在人物物品表里按所问条件查一位或多位持有人","11-11","T10","除 May 外谁也有风筝？/Kite/Bat","May/yes/no","Bo/yes/yes","Both have a kite.","Only Bo has a kite.","沿 Kite 一列继续检查第二人，不能在第一个 yes 就停下。"]);
  install(["english.pep-four-upper-original-overlap","把两位朋友的共同爱好填进交叠圈","11-12","V1","两人都爱什么？/Mia/Jo","Dance/Swim/Paint","Mia only/Both friends/Jo only","They both enjoy swimming.","They both love painting.","交叠区表示共有，右侧单独区域只属于 Jo。"]);
  install(["english.read-sports-results-with-event-and-team","按运动项目和队名查英语成绩并核对更新","11-15","T11","新版赛果 · Red 的跳高/Old/New","Blue/105 cm/110 cm","Red/110 cm/115 cm","Red now has 115 cm.","Red still has 110 cm.","New 指向更新后的记录，不能沿用 Red 的旧值。"]);
  install(["english.jieli5a-life-report-one-shared-current-activity-and-leave-other-people-separate","从家人活动表认出同一动作由哪两个人共享","11-23","T10","和爸爸同样做饭的人/Cook/Draw","Dad/yes/no","Aunt/yes/yes","Dad and my aunt both cook.","They both draw.","两人在 Cook 列都有 yes，Draw 只有一人。"]);
  install(["english.jieli5b-sign-keep-a-here-prohibition-limited-to-the-zone-shown-by-the-sign","用 here 和位置图例限定禁止牌的适用区域","11-27","T00","here 所指区域 · 禁令/Sign/Area","Here/no bikes/path","There/no dogs/lawn","No bikes on this path.","No bikes anywhere in town.","here 的限制只落在图例标明的这条路。"]);
  install(["english.energy-picture-sort-natural-source-and-using-device","把英语用能图里的自然来源和使用设备分开","11-33","F2","图中哪个是用电设备？/Nature/Use","Wind/Turbine/Fan","Natural source/Generator turns/Uses electricity","The fan uses electrical energy.","The wind is an appliance.","wind 是来源，fan 是装置，箭头表示图里的转换和使用。"]);
  install(["english.fltrp-wusi-six-lower-distinct-plan-ticks","读取英文一周行动计划中的任务列和星期行","11-35","T00","每周计划 · 周一任务/Task/Where","Mon/read/library","Fri/play/field","Read on Monday.","Play on Monday.","锁定 Mon 后看 Task，地点一列只补充在哪里做。"]);
  install(["english.shanghai6-map-key-and-design-reason","从英文社区图的标注分清设施位置和设计理由","11-39","T00","公园的具体位置/Position/Why","Park/by homes/access","Shop/near gate/deliveries","The park is by the homes.","Access is the park's location.","Position 说明在哪里，Why 解释设计原因。"]);
  install(["english.compare-proportion-and-order-in-a-deep-time-model","用英语地球时间模型描述先后与比例","11-42","F1","假设 10 格为整段 · 中点/Start/End","0/5/10","Earlier/Half the model/Later","Five is halfway on this scale.","Five comes after ten.","这是题设的等分时间轴，不能直接把一格读成年份。"]);
  install(["english.fltrp-seven-upper-distinct-factory-voice","将英文植物拟人短文中的工人和车间还原为图文信息","11-43","T01","拟人图中的车间指哪里？/Story/Real part","Workshop/kitchen/leaf","Pipe/straw/stem","The leaf is the workshop.","The stem is the workshop.","找比喻和真实部位在同一行的对应关系。"]);
  install(["english.pep-seven-lower-distinct-zoo-legend","将英语动物园图例、分区和导览路线对齐","11-44","F1","入口到湖边先经过哪区？/Gate/Lake","Start/Birds/Water","Enter here/Feather sign/Lake stop","Pass the bird area first.","Start at the lake.","向右沿路线读，羽毛图标对应鸟区。"]);
  install(["english.sflep-seven-lower-separate-a-sporting-response-from-the-final-score","用英语赛事表分清临场应对、比赛结果和赞誉依据","11-47","T01","为何称赞 Red？/Result/Praise","Red/lost/teamwork","Blue/won/speed","Red was praised for teamwork.","Red was praised for winning.","比赛名次和称赞理由分列，失利一方也可因合作受到肯定。"]);
  install(["english.bnu8l-trace-animal-message-source-carrier-and-receiver-in-an-english-diagram","把英语动物信号材料按发出、传递和接收三个环节读成图","11-51","F1","信号如何传到同伴？/Sender/Receiver","Bird A/Sound/Bird B","Calls/Sound travels/Hears the call","Sound carries the signal.","Bird B sends this call.","中间环节表示传播，起点和终点分别是发出者和接收者。"]);
  install(["english.ljpep-eight-upper-distinct-family-checklist","核对英文风雨经历表中两户家庭各自做过的事","11-55","T01","风雨过后 Kim 一家做了什么？/Before/After","Kim/packed/cleaned","Liu/called/returned","The Kims cleaned up afterwards.","The Kims returned afterwards.","锁定家庭和阶段，读 After 列。"]);
  install(["english.pep-eight-upper-distinct-forecast-comparison","用英文预测表逐项核对两人看法是否相同","11-59","T01","两人对 Bus 的预测一致吗？/Rail/Bus","Tom/more/less","An/less/less","Both predict less bus travel.","They agree on both forms.","沿 Bus 比较，两人同为 less；Rail 一列的看法不同。"]);
  install(["english.sh8-appendix-venn-compare-only-confirmed-shared-features","用英语韦恩图核对明确共有的特征","11-61","V1","两边都具有的特点/A/B","Quiet/Fast/Tall","A alone/Both A and B/B alone","Both are fast.","Both are tall.","只把交集里的 Fast 用在 both 后面。"]);
  install(["english.she-eight-lower-distinct-costume-description","按英语演出服装图注同时核对颜色、花纹与配件","11-63","T12","蓝色条纹服 · 配件/Colour/Print/Extra","A/red/spots/belt","B/blue/stripes/hat","The blue striped suit has a hat.","It has a belt and spots.","三栏要同时匹配，红衣的腰带不能挪给蓝衣。"]);
  install(["english.apply-a-food-guidance-graphic-to-a-checkable-meal-plan","用英语膳食图例核对类别、时间单位和餐单调整","11-67","T11","菜单图例 · 水果的记录单位/Item/Unit","Grain/rice/meal","Fruit/pear/day","Count the pears by day here.","Count pears per meal here.","这是记录规则，先找到类别，再看每餐还是每天。"]);
  install(["english.shanghai-wusi-nine-upper-distinct-growing","用英文照片说明区分成长的表现与猜想","11-71","T10","成长照片 B · 实际表现/Seen/Guess","A/reads/brave","B/ties shoes/proud","The child ties shoes.","The child must feel proud.","自行系鞋带是有图注支持的动作，心情仍待确认。"]);
  install(["english.sflep-nine-lower-compare-arts-survey-shares-without-confusing-counts","给英语艺术偏好调查写图注时分开比较组内比例与实际人数","49-0","P01","Draw · 比例最高的一组/A/B/C","4/6/5","5/10/10","Group A has the highest share.","Group B has the highest share.","4 人少于 6 人，但 4 除以 5 得 80%，大于 6 除以 10 的 60%。"]);
  install(["english.pep-four-lower-original-survey-total","根据合唱队调查结果说明选同一套衣服的人数","49-1","P10","Choir · 同选蓝衣人数/Red/Blue/Green","3/6/1","10/10/10","Six singers chose blue.","Ten singers chose blue.","看蓝衣的原数。十是合唱队人数，不能全记在一个选项下。"]);
  install(["english.sflep-seven-upper-count-respondents-by-mostly-not-individual-answers","读英语调查报告时分清按多数答案统计的人数和选项次数","49-2","P20","10 人可多选 · 超过半数/Art/Chess/Run","3/4/6","10/10/10","Six people chose running.","Thirteen people took part.","分母是同样的十人，多选票数相加得到十三次选择。"]);
  install(["english.she-eight-lower-distinct-group-report","把英语穿衣偏好调查中的赞成与反对准确汇报为人数","49-3","P00","Wear hats · 赞成人数/Yes/No/Blank","7/4/1","12/12/12","Seven voted yes and four no.","Eight voted yes and four no.","未答一人不能记在赞成一栏，报告人数要保留缺答。"]);
  install(["english.pep-six-lower-reading-survey-double","把英文周末调查里的多选记录写成人数报告","49-5","P10","8 人可多选 · 读书人数/Walk/Read/Swim","5/7/3","8/8/8","Seven of eight chose reading.","Fifteen people were surveyed.","多选结果各自除以八，不能把选项次数当人数。"]);
  install(["english.pep-four-upper-original-season-poll","把季节调查人数写进完整的英语句子","49-7","P20","Season · 选冬天的人数/Spring/Summer/Winter","8/5/7","20/20/20","Seven pupils chose winter.","Twenty pupils chose winter.","用 winter 那一行的原数作人数，别把总人数照抄进去。"]);
  install(["english.jieli6a-distinguish-unanswered-from-no-in-a-weekend-questionnaire","转述英语周末问卷时保留未回答项","49-11","P20","Survey · 未回答人数/Yes/No/Blank","4/3/2","9/9/9","Two gave no answer.","Five said no.","九人中两人未填，不能把未填并到明确说 no 的三人。"]);
  install(["english.fltrp-seven-lower-distinct-survey-report","区分英语班级调查报告的研究问题、结果与建议","49-14","F1","报告中哪项是结果？/Question/Advice","Who reads?/8 of 10/Add books","Sets a question/Reports the count/Suggests action","Eight reported reading.","Adding books is the finding.","调查问题、结果和建议分别占一个位置。人数属于结果。"]);
  install(["english.she54-seven-upper-distinct-quiz-tally","给英文偏好问卷按选项字母分别计数","49-15","P00","Option A · 得票人数/A/B/C","5/3/4","12/12/12","Five picked A.","Four picked A.","按字母定位，不能按最高或最低柱的外形猜选项。"]);
  install(["english.bnu8l-distinguish-understanding-a-digital-sign-from-using-it","核查英语统计句测量的是看懂图符还是自己使用","49-17","P00","看得懂图符的人数/Read/Use/Design","9/6/2","10/10/10","Nine can read the symbols.","Nine use the symbols.","Read、Use、Design 是不同调查问题，不能互换。"]);
  install(["english.kepu8-learner-report-subject-specific-study-methods-with-overlap","按课程汇报学习方法调查并保留一个人可选多种方法","49-19","P10","10 人可多选 · 英语做笔记/Art notes/Eng notes/Eng video","3/8/7","10/10/10","Eight use notes for English.","Fifteen study English.","按课程和方法找对应记录，做笔记和看视频可以是同一个人。"]);
  install(["english.sflep-eight-upper-read-all-top-three-and-favourite-survey-rows","按英语问卷每行的勾选规则区分用过、常用前三项和最喜欢的一项","49-21","F2","哪一栏只能勾一项？/More/Less","Used/Top three/Favourite","Tick any used/Tick three/Tick one only","Mark only one favourite.","Mark three favourites.","每个分区有自己的勾选上限，不能沿用上一栏规则。"]);
  install(["english.fltrp-wusi-nine-distinct-score-band","按英语学习责任问卷的得分边界读取反馈","49-23","T11","责任问卷 · 得 6 分/Points/Advice","A/0 to 5/get help","B/6 to 10/plan ahead","Six fits the second band.","Six is still in the first band.","下界六已经包含在第二段，不能归入上限五的第一段。"]);
  install(["english.pep-nine-upper-distinct-sports-choice-count","对照英文观赛意向表核查人数与项目数","49-24","P00","10 人可多选 · 看球意向/Ball/Track/Dive","6/5/3","10/10/10","Six plan to watch ball games.","Fourteen viewers will attend.","调查统计的是意向，项目选择总次数不能当作实际观赛人数。"]);
  install(["english.fltrp-nine-upper-distinct-parallel-omission","在英语并列短语中补回后半句省略的共同动作","20-0","…","meal","I ~bought~ apples at noon.","I bought apples and _ pears.","bought","ate","并列的是两种购买对象。还原后第二个动作仍是 bought。"]);
  install(["english.yilin-seven-upper-distinct-campus-email","在英文校园邮件中用上下文确定复数指代和用途","20-1","them","book","The ~maps~ are in my schoolbag.","Use _ to find the hall.","the maps","the bags","复数 maps 与找地点的用途一致，书包是装地图的地方。"]);
  install(["english.jieli5a-jobs-infer-the-full-job-question-behind-what-about-your-mother","结合上一问还原 What about …? 省略的问题","20-2","What about you","chat","~Do you like swimming~? Yes.","_?","Do you like swimming","Are you a swimmer","What about you 承接上一问的喜好，未问职业或身份。"]);
  install(["english.she54-six-lower-distinct-pronoun-repair","在英语人物故事中用代词减少重复并保持指向清楚","20-3","She","people","~Mia~ opened her umbrella.","_ crossed the road.","Mia","The umbrella","主语要能过马路。she 代替前文的人名。"]);
  install(["english.sh8-wildlife-resolve-the-same-narrators-i-and-the-next-generations-they","读大象自述时核对第一人称和后辈代词各指谁","20-4","they","animal","I am an elephant with ~two calves~.","Now _ walk beside me.","the calves","the adults","I 是讲述者，they 另指身边的两只幼崽。"]);
  install(["english.jieli4-care-link-an-observed-condition-to-the-right-warning-and-referent","把眼前提示、受到限制的动作和代词所指对上","20-5","it","plant","The sign says, “Save ~the grass~.”","Please stay off _.","the grass","the sign","限制的是踩草的动作。it 找回要保护的对象。"]);
  install(["english.pep-three-upper-narrator","从英语小树自述读出 I 和 me 都指谁","20-6","me","plant","I am ~a little tree~ by the gate.","Please water _.","the little tree","the gate","I 和 me 是同一棵树，分别在句中作主语和宾语。"]);
  install(["english.pep-three-upper-same-age","从问年龄后的 Me too 推出两个人同岁","20-7","Me too","people","Bo says, “I'm ~nine~.”","Jo replies, “_.”","I'm nine too","I'm in Class 9","回答承接年龄，不是班级编号。"]);
  install(["english.pep-three-upper-too","从英文章节里的 too 找到另一种也有这个特点的动物","20-8","can too","animal","A duck ~can swim~.","An otter _.","can swim too","can fly too","too 找回前一句明确提到的共同能力。"]);
  install(["english.pep-three-upper-we-share","从英语故事开头的两人问好读懂后面的 we","20-9","We","people","~Mia and I~ said hello.","_ became friends.","Mia and I","Mia and Joe","we 要包括说话人和一起打招呼的人。"]);
  install(["english.yilin3-resolve-the-item-handed-over-in-an-english-fruit-exchange","从递交前的英语问答找回递出的物品","20-10","it","page","“May I have ~the note~?”","“Here _ is.”","the note","the desk","递交动作承接前一轮索要的物品。"]);
  install(["english.name-and-pronoun-follow-friend-dialogue","在英语同伴介绍中追踪 she、he 和 they 的所指","20-11","They","people","~Ben and Lea~ are in my class.","_ both play tennis.","Ben and Lea","Ben alone","both 和复数 they 一起说明两个人。"]);
  install(["english.pep4-family-link-a-this-rule-reason-to-the-correct-earlier-action","读两条理由时用 This rule 找回它对应的英文行动","20-12","This rule","book","~Return books on Friday~.","_ keeps books available.","Friday return","Eating outside","this rule 指整条归还规定。下句解释理由。"]);
  install(["english.restore-the-routine-behind-a-short-when-reply","把简短的英语时刻答语补成对应作息的完整句子","20-13","…","clock","When ~do you get up~?","_ at seven.","I get up","I go to bed","在简短的时间回答前补回问题中的作息动作。"]);
  install(["english.beijing-five-lower-follow-also-to-the-second-job-of-the-same-part","用英语说明中的 They also 补齐同一部位的另一项作用","20-14","They","animal","~Wings~ help a bird fly.","_ also help it balance.","Wings","Birds","also 添加同一部位的另一项作用，it 指鸟。"]);
  install(["english.beijing-five-upper-read-so-is-as-an-added-sport","从 So is rugby 还原英文运动谈话里省去的共同特点","20-15","So is rugby","sport","Football ~is exciting~.","_.","Rugby is exciting too","Rugby is boring","so is 表示同样具有前面的特点。"]);
  install(["english.beijing-five-upper-reset-there-on-each-travel-stop","沿英文多站旅行计划辨认每次 there 所指的停留地点","20-16","there","map","We leave Bath and ~stop in York~.","We stay _ for a day.","in York","in Bath","leave 表示离开，新的停留地点才是 there。"]);
  install(["english.jieli5a-appendix-recover-the-group-referred-to-by-their-before-a-noun","根据上文找 their 所指的一组人","20-17","their","people","~The pupils~ left the hall.","Now _ bags are outside.","the pupils'","the teachers'","their 的复数拥有者在上一句作主语。"]);
  install(["english.jieli5a-food-identify-the-item-referred-to-by-some-more-in-a-story","从上一轮尝过的菜找出 some more 指哪一项","20-18","some more","meal","I've just tried ~the soup~.","May I have _?","more soup","more rice","上轮品尝的汤给出了 more 修饰的对象。"]);
  install(["english.jieli5a-fruit-link-too-to-the-last-stated-preference","把 too 接回上一句明确的水果偏好","20-19","too","meal","I ~like pears~. What about you?","I like pears _.","as well","less","too 表示同样喜欢，不能改成程度更低。"]);
  install(["english.jieli5a-rev2-follow-a-picture-reference-from-a-group-to-one-person","在多人和单人图格中跟随问题的具体指称","20-20","he","people","~Bo~ is alone in the second frame.","What is _ doing there?","Bo","the group","问题指向第二幅单人场景，主语是单数。"]);
  install(["english.jieli5b-facility-recover-the-exact-room-count-from-a-short-reply","从简答补回被问设施，并保留确切数量","20-21","…","book","How many ~labs~ are there?","There are two _.","labs","buildings","简答省略了名词，保留 two 并接上问题中的设施。"]);
  install(["english.jieli5b-review-treat-a-shared-upcoming-destination-as-a-group-plan-only-when-we-refers-to-it","确认 We 所指的人，再登记共同目的地","20-22","We","map","~Jo and I~ left home early.","_ went to the lake.","Jo and I","My parents","先锁定 we 的两个人，再把湖登记成共同目的地。"]);
  install(["english.jieli5b-room-recover-which-furniture-a-description-pronoun-points-to","从上一句找回 It 或 They 所指的家具","20-23","They","work","There are ~two chairs~ by a desk.","_ are brown.","The chairs","The desk","复数代词对应两把椅子。desk 是单数。"]);
  install(["english.jieli5b-route-recover-a-return-direction-from-the-stated-new-position","先重新定位身在何处，再读 Go back 的返回指令","20-24","back","road","We left ~the hall~ for the gym.","Go _ now.","to the hall","to the gym","从礼堂走到体育馆以后，back 指向已经离开的地方。"]);
  install(["english.jieli5b-visit-keep-here-and-there-tied-to-the-right-city-in-a-phone-note","随着说话人核对 here 与 there 指向哪座城","20-25","here","map","“I'm ~in Xi'an~. You're in Suzhou.”","“It's sunny _.”","in Xi'an","in Suzhou","here 以说话人的现在位置为参照。"]);
  install(["english.pep5b11-now-p58","追踪动物问答中从一群到一只的切换","20-26","it","animal","Of six cats, ~one~ is white.","Can you see _?","the white cat","all six cats","one 把谈论范围从整群收窄到一只，it 继续指它。"]);
  install(["english.beijing-six-lower-find-the-listener-when-a-song-addresses-a-place","读英语歌谣时借称呼找出 you 指向的景物","20-27","you","night","“~Moon~, can you see the town?”","“I can see _.”","the moon","the town","同一说话人向月亮呼唤，you 随称呼定位。"]);
  install(["english.beijing-six-lower-recover-a-group-after-those-with","读英语说明文时找出 those with 指的哪一组","20-28","Those","people","Only ~visitors~ may enter today.","_ with tickets may go first.","Visitors","Buildings","those with 在已提到的人群里再加条件。"]);
  install(["english.beijing-six-upper-reset-the-group-after-a-new-name","在英语暑假故事中追踪 they 前后指哪一组人","20-29","They","road","We met ~two guides~. We left first.","_ stayed behind.","The guides","My friends and I","we 已先离开，留下的是刚才见到的两位向导。"]);
  install(["english.fj6b-look-p5","找到追问中的那一件","20-30","it","work","“May I try ~the blue hat~?”","“Does _ fit?”","the blue hat","the red shirt","追问仍然围绕刚才试戴的那一件。"]);
  install(["english.jieli6a-restore-the-letter-writer-in-a-now-table","从英语信件署名认出动作表中第一人称对应的姓名","20-31","I","page","The letter ends “Yours, ~Sam~”.","_ clean the desk each day.","I, Sam,","I, Ben,","信件署名给出第一人称姓名。代入时仍然用第一人称动词。"]);
  install(["english.pep-six-upper-original-earth-or-moon","给天体介绍补上明确的对象","20-32","It","night","Look at ~the moon~ above us.","_ reflects sunlight.","The moon","The sun","上文的观察对象是月球，下句谈它反射太阳光。"]);
  install(["english.pep-six-upper-original-travel-writer","辨认旅行短文中第一人称指谁","20-33","I","road","~Lee~ tells the story of his trip.","“_ took the train.”","Lee","The reader","直接引语里的 I 指讲故事的 Lee，改写时换成姓名。"]);
  install(["english.distinguish-referential-it-from-time-weather-and-distance","用替换检验区分回指事物与报告时间天气距离的 it","20-34","It is six","clock","~What time~ is it?","_.","The time is six","The clock is six","这里 it 用于报时，不能机械地把它当成上文的某件物品。"]);
  install(["english.fltrp-seven-lower-distinct-natural-voice","用英语第一人称线索识别自然景观的自述","20-35","I","map","“I ~flow through a valley~.”","“_ reach the sea.”","I, the river,","I, the mountain,","flow 和 reach the sea 两个特征共同指向河流。"]);
  install(["english.fltrp-seven-upper-distinct-dodo-narrator","从英文灭绝动物故事的第一人称辨认叙述者","20-36","I","animal","“I'm ~a dodo~ from long ago.”","“_ lived on an island.”","A dodo","A modern visitor","第一句直接交代叙述者，第二句沿用同一视角。"]);
  install(["english.fltrp-seven-upper-distinct-story-pronouns","在英语兄弟故事中区分指代物品与人物的代词","20-37","it","work","Bo gave his brother ~a kite~.","His brother flew _.","the kite","Bo","fly 的宾语在这里是风筝。人物和物品要分开追。"]);
  install(["english.fltrp-wusi-seven-upper-distinct-furniture-comparison","核对英文居室复习中比较对象与新旧家具指代","20-38","the old one","work","The new ~sofa~ is grey.","I prefer _.","the old sofa","the old desk","one 省去重复的家具名，old 和 new 是同类对比。"]);
  install(["english.inferring-pronoun-reference","根据上下文确定代词指代","20-39","it","book","I put ~my book~ on the shelf.","Later I read _.","my book","the shelf","书架虽然更近，只有书能接在 read 后符合语境。"]);
  install(["english.animal-feature-purpose","沿英文动物描述中的代词找到部位与用途","20-40","They","animal","An owl has ~strong claws~.","_ help it catch food.","Strong claws","The owl","they 指复数部位，下句的 it 才指猫头鹰。"]);
  install(["english.good-read-use-family-relations-to-disambiguate-a-character-reference","用亲属关系核对英语梗概中的人物指代","20-41","She","people","Mina visited ~her aunt~. Mina left.","_ stayed at home.","The aunt","Mina","先分清人物关系，再用刚离开和留在家里两件事核对。"]);
  install(["english.kepu8-learner-revise-term-reference-to-fit-an-experience-chart","按照英语经历图修正段落的学期指代和时间从句","20-42","That term","book","We met in ~the autumn term~.","_ we started a club.","In autumn","In spring","that term 回到相识的学期，不能自行挪到下一个学期。"]);
  install(["english.kepu8-lower-supply-the-missing-antecedent","从英语空后的人称代词反推缺失的衔接句","20-43","They","people","~Two girls joined~ the team.","_ carried the flag.","The two girls","The coach","后面的 they 要有合适的复数先行对象。"]);
  install(["english.pep-eight-upper-distinct-holiday-followup-reference","借英文假期追问中的 them 找回留宿对象","20-44","them","people","“I visited ~my cousins~ in July.”","“Did you stay with _?”","your cousins","your teacher","提问人换了，复述时 my cousins 变成 your cousins。"]);
  install(["english.pep8-communicate-trace-it-back-to-a-topic-not-a-nearby-object","在建议文里用意义范围核对 it 指话题还是物品","20-45","it","screen","~Saving energy~ matters at home.","We talked about _.","saving energy","the house","it 回指句子讨论的主题，at home 只说明场合。"]);
  install(["english.she54-eight-upper-distinct-pronoun-viewpoint","核对未来生活英语观点文中的代词是否始终指向同一群体","20-46","They","people","~Future pupils~ may use robots.","_ may learn at home.","Future pupils","The teachers","延续文章讨论的群体，may 仍保留预测的语气。"]);
  install(["english.yilin-eight-upper-distinct-reference-sentence","借英语生态说明的代词和上下文确定同一环境对象","20-47","it","plant","The birds return to ~the wetland~.","We must protect _.","the wetland","the birds","复数 birds 与单数 it 不匹配，这里回指环境。"]);
  install(["english.yilin-eight-upper-distinct-school-switch","读英文转学经历时对齐原校和现校的参照词","20-48","there","book","At ~my old school~, I ran daily.","I had many friends _.","at my old school","at my new school","旧校经历使用过去时，there 仍延续原来的参照地点。"]);
  install(["english.fltrp-nine-upper-distinct-letter-lens","辨认英语传记内嵌家书中的称呼与第一人称","20-49","I","page","In a letter ~Ana~ wrote to her son,","“_ missed you.”","Ana","her son","引号框住家书内容，第一人称是写信的人。"]);
  install(["english.fltrp-nine-upper-distinct-performer-voice","从英语艺术演讲的第一人称分清操作者和表演对象","20-50","I","people","~Bo~ describes a puppet show.","“_ moved the puppet.”","Bo","The puppet","移动木偶的是操作者，木偶是承受动作的对象。"]);
  install(["english.fltrp-wusi-nine-distinct-shared-change","在英文附和句中补回 so 后省略的动作","20-51","So did I","sport","“I ~played tennis~ on Sunday.”","“_.”","I played tennis too","I watched tennis","did 承接过去发生的同一动作，主语换成回答者。"]);
  install(["english.shanghai-wusi-nine-upper-distinct-repetition","改写英文节庆短文中重复的名词并保持指代清楚","20-52","They","night","~Lanterns~ lit the square.","_ glowed until midnight.","The lanterns","The square","复数主语用 they 省去再次说 lanterns，地点仍为单数。"]);
  install(["english.she54-nine-lower-voyage-reference","沿着航海短文里的指代关系补全人物和行程笔记","20-53","he","map","~Captain Jo~ left port in May.","In June _ reached the bay.","Captain Jo","the port","按前后航程和动作执行者衔接船长姓名。"]);
  install(["english.make-a-short-english-note-from-relevant-keywords-and-a-remaining-question","为英语读书笔记选关键词并保留一个待查问题","22-0","02","book","The book is about ~whales~.","It gives ~no date~ for the trip.","Whales are a keyword.","The trip was in May.","把 whales 写进关键词栏，具体月份暂时保留为问题。"]);
  install(["english.jieli5b-weekend-keep-an-unshown-next-event-open-in-a-story-record","故事末尾提问时保留未给出的后续结果","22-1","20","road","Jo ~starts~ the race.","The story ~ends~ there.","Jo wins the race.","Jo starts running.","已经出发可以确认，结尾未交代输赢。"]);
  install(["english.sflep-nine-upper-keep-open-questions-open-when-writing-a-factual-description","把英语古迹资料卡写成说明时保留尚未解开的疑问","22-2","02","museum","The wall is made of ~stone~.","Its age is ~unknown~.","It is a stone wall.","It is 500 years old.","材料与年代分开登记，不替问号补数字。"]);
  install(["english.yilin3-mark-not-asked-separately-from-no-in-animal-preference-survey","在英语动物调查中区分明确不喜欢和尚未询问","22-3","12","animal","Ana says, “I ~don't like cats~.”","~Jo wasn't asked~.","Ana likes cats.","Jo dislikes cats.","明确不喜欢是一条反证，没有问过仍待查。"]);
  install(["english.she-eight-lower-distinct-event-marker","按英语顺序标记为新闻事件补上缺失的中间步骤","22-4","20","page","~First~, the bell rang.","~Finally~, the hall emptied.","A guard opened a gate.","People left the hall.","有首尾标记仍不能推断中间具体是谁开了门。"]);
  install(["english.check-that-an-english-order-specifies-the-serving-unit","从书面订单核对单位、份数和未确认的量","22-5","02","meal","Order: ~two boxes~ of pears.","~Weight not given~.","They ordered two boxes.","Each box weighs 2 kg.","箱数有单位，重量还需要另一项记录。"]);
  install(["english.bj-three-lower-read-here-and-a-weather-question-in-a-postcard","读英文明信片时分清本地天气和对另一地的提问","22-6","20","sun","It's ~sunny here in York~.","Is it sunny ~in Bath~ too?","Bath is sunny.","York is sunny.","关于另一个城市的话是问题，不能直接当答案。"]);
  install(["english.yilin3-keep-a-possible-colour-choice-separate-from-a-confirmed-purchase","找到英语购物材料中已经确认与仍可能的颜色选择","22-7","02","work","I ~bought~ a red cap.","I ~may buy~ a blue one too.","I bought a red cap.","I will buy a blue cap.","已买和可能再买对应不同确定程度。"]);
  install(["english.pep-four-lower-original-cleaning-help","找出值日时还需要人做的工作","22-8","01","book","The board is ~clean~.","We ~still need~ to sweep.","The board is clean.","The floor duty is finished.","still need 说明扫地这项还没有完成。"]);
  install(["english.pep4-family-check-that-a-reminder-also-answers-the-location-question","收到家中提醒后核对原来的地点问题有没有答上","22-9","20","work","“Where are my keys?”","“~Don't forget~ your bag.”","The keys are in the bag.","There was a reminder.","提醒带包没有回答原来的钥匙位置问题。"]);
  install(["english.pep4-farm-food-photo-distinguish-seeing-the-item-and-knowing-where-it-grew","分清看见什么与还要查的食物来源","22-10","02","meal","I see ~three apples~.","The label has ~no place name~.","There are three apples.","They were grown in town.","数量可以观察，产地需要补查来源。"]);
  install(["english.pep4-farm-photo-log-record-seen-or-uncertain-separately","把图中所见与尚未核实的动物分开登记","22-11","20","animal","A photo shows ~one fox~.","The box marked owls is ~blank~.","An owl was there too.","A fox is in the photo.","空白栏表示无记录，不表示已有猫头鹰证据。"]);
  install(["english.jieli5a-festival-choose-a-source-bound-question-for-an-unfamiliar-festival-card","给不熟悉的节日卡选一个可由资料回答的问题","22-12","02","night","Our card names ~Lantern Night~.","It lists ~March 3~ and no food.","The card gives a date.","People eat rice cakes.","卡片能回答何时举办，食俗还得查别的资料。"]);
  install(["english.jieli5a-life-mark-not-observed-apart-from-a-confirmed-no-in-a-family-survey","在活动调查中区别明确否定与没有观察记录","22-13","12","sport","Jo said, “I ~didn't run~.”","For Lee we have ~no record~.","Jo ran.","Lee ran.","第一句明确否认，第二人连观察记录都没有。"]);
  install(["english.jieli5b-photo-pick-the-caption-that-keeps-the-shooting-place-and-time-available","为旧照加注应有的日期或地点，空缺时保留待查","22-14","02","lens","Album · ~Lake Park~","Date · ~?~","The place is Lake Park.","It was taken in July.","旧照只有地点标签，日期仍需核对。"]);
  install(["english.jieli5b-review-qualify-a-map-no-by-the-visible-crop-versus-a-complete-map","区分完整地图中的未标与残缺地图的未知","22-15","12","map","Map A · ~complete, no star~.","Map B · top edge ~torn off~.","A shows a star.","B had a star at the top.","完整图没有星号可以确认，残图缺失区域保留未知。"]);
  install(["english.nature-survey-zero-versus-no-record","从英语自然观察表区分观察到零与缺失记录","22-16","12","animal","Monday · ~zero birds seen~.","Tuesday · ~no count made~.","We saw birds on Monday.","We saw none on Tuesday.","零是观察所得。没有计数不能当作零。"]);
  install(["english.pep-five-upper-original-blank-is-unknown","区分勾选表中的未做与未记录","22-17","21","page","Tue · ~blank~ means no entry.","Wed · a cross means ~not done~.","It was done on Tuesday.","It was done on Wednesday.","按表中图例区分空格和叉号，不能都算未完成。"]);
  install(["english.select-a-library-source-for-a-follow-up-english-reading-question","围绕英语读物留下的问题寻找适合的补充读物","22-18","20","book","This story names a ~forest~.","It ~doesn't tell~ how trees grow.","The trees grow in one year.","There is a forest.","要查树木怎样生长，可以另找植物读物。"]);
  install(["english.travel-reading-form-a-question-about-missing-info","根据英语导览记录提出需要补查的具体问题","22-19","02","road","The tour starts ~at nine~.","The meeting point is ~missing~.","We start at nine.","We meet by the station.","可以具体追问 Where shall we meet，不能自行补车站。"]);
  install(["english.jieli6a-leave-an-unknown-food-field-open-in-an-animal-observation","按英语观察记录填写动物卡，给未知项留空","22-20","02","animal","A grey bird ~landed~.","Its food was ~not recorded~.","The bird was grey.","The bird ate seeds.","颜色和动作已知，食物仍应留空。"]);
  install(["english.jieli6a-report-a-finished-animal-help-action-without-claiming-a-result","用英语报告已完成的动物帮扶行动和待确认的结果","22-21","20","animal","We ~put out water~ for birds.","We left ~before they came~.","They drank our water.","We put water out.","帮助行动已完成，动物是否使用还需另查。"]);
  install(["english.organize-an-english-visual-map-by-purpose-and-source","用英语思维导图区分观察、结论和待查问题","22-22","02","plant","I ~saw a bud~ this morning.","I wonder ~when it will open~.","A bud was visible.","It will open tomorrow.","观察能支持有花蕾，具体开放时间还是问题。"]);
  install(["english.pep-six-upper-original-space-question","分清太空探索中想知道的事和已经知道的事","22-23","20","night","We know the rover ~has wheels~.","We wonder ~how far it will go~.","It will travel ten miles.","The rover has wheels.","问题中的距离未给出，能确定的是车轮信息。"]);
  install(["english.fltrp-seven-upper-distinct-film-parts","判断英语影评给了哪些信息又省略了什么","22-24","02","screen","The review says “~a funny film~”.","No ~running time~ is listed.","The reviewer found it funny.","The film lasts two hours.","对影片的评价可以归于评论者，片长没有写出。"]);
  install(["english.pep7-clubs-keep-skill-interest-and-unreported-fields-separate","分别登记会做、想参加和尚未回答的信息","22-25","02","sport","Lee ~can swim~ and wants to join.","The ~day~ box is blank.","Lee wants to join.","Lee is free on Friday.","会游、想参加和哪天有空应分别登记。"]);
  install(["english.she54-seven-upper-distinct-feature-information-gap","读英文人物特写判断哪些问题没有得到回答","22-26","20","people","The artist ~grew up in York~.","Her birthplace is ~not given~.","She was born in York.","She grew up in York.","成长地和出生地未必相同。"]);
  install(["english.write-an-english-meal-note-that-preserves-both-scope-and-missing-data","把两列饮食记录写成保留缺失信息的英文留言","22-27","02","meal","Lunch · ~rice~","Dinner · ~no entry~","Rice is on the lunch list.","There was no dinner.","晚餐栏未填，不等于没有吃晚餐。"]);
  install(["english.yilin-seven-upper-distinct-documentary-question","为英文节日纪录片提出需要观察的文化问题","22-28","20","museum","We saw ~lights in a parade~.","The film gave ~no explanation~.","They stood for good luck.","The film showed lights.","习俗寓意需另查，图像先提供现场线索。"]);
  install(["english.fltrp-eight-lower-reading-test-possibility","用英语回应自然现象的猜想并指出还缺什么观察","22-29","02","sun","The shadow ~got shorter~.","~No cloud notes~ were made.","The shadow changed.","The sky stayed clear.","已有长度变化记录，要判断天空情况还需同时观察云量。"]);
  install(["english.kepu8-money-record-confirmed-possible-and-unstated-travel-fields","按英语旅行表区分已定、待定和未提及的内容","22-30","20","road","Train · ~booked~. Bus · ~maybe~.","No hotel is mentioned.","They will take a bus.","The train is booked.","已定、可能、未提及要分别保留。这里的巴士仍待定。"]);
  install(["english.separate-a-familys-career-expectation-from-a-speakers-own-uncertainty","从英语对话区分家人期待与本人还未确定的职业选择","22-31","02","people","Mum ~hopes~ I'll teach.","I ~haven't decided~ on a job.","Mum wants me to teach.","I will become a teacher.","家人的希望与个人未来选择分属不同主体。"]);
  install(["english.sh8-comics-move-an-answer-with-page-evidence-from-want-to-learned","用可复核的原文回答把 KWL 表里的问题移到已学栏","22-32","02","plant","Question · What helps it float?","The text says “~an air space~”.","Air space helps it float.","It can float for a year.","原文已回答原因，可移入已学栏；持续时长仍空缺。"]);
  install(["english.sh8-help-extract-a-permission-emails-activity-fields-without-inventing-a-budget","从英语申请信核对已交代的活动信息与空缺预算","22-33","20","work","Our letter requests ~a hall~.","The ~budget~ field is empty.","The event costs fifty pounds.","The letter asks for a hall.","申请对象明确，经费数额须另行确认。"]);
  install(["english.sh8-wildlife-read-conservation-category-trend-and-missing-evidence-as-separate-fields","分开核对英文保护等级、变化方向与资料缺口","22-34","20","animal","Status · ~at risk~.","Trend · ~no recent count~.","The number has fallen.","The card says “at risk”.","风险描述与数量变化不是同一个字段，方向还需对比数据。"]);
  install(["english.she54-eight-upper-distinct-digital-impact","从数字生活主题图提出能检验技术影响的英语问题","22-35","02","screen","The photo shows ~two tablets~.","No test scores appear.","There are two tablets.","Tablets raised scores.","由图可提出问题。要检验成绩变化仍需对照资料。"]);
  install(["english.she54-eight-upper-distinct-future-horizon","读英文未来主题页时找准预测的起算时间并保留不确定性","22-36","02","clock","A report from ~2020~ says:","“Travel ~may change~ in ten years.”","The starting year is 2020.","Travel will certainly change.","从报告年份起算，may 保留预测的可能性。"]);
  install(["english.she54-eight-upper-distinct-hidden-water","把节水英语演讲缩小到可调查的间接用水问题","22-37","20","plant","We ~counted six cotton shirts~.","No water figures are given.","Each shirt used ten litres.","We counted six shirts.","可以缩小为每件衣服生产用水多少，再查数据来源和口径。"]);
  install(["english.she54-eight-upper-distinct-water-opening","从英文单元首页的干旱景象提出能用证据回答的用水问题","22-38","02","sun","The photo shows ~dry soil~.","There is ~no water-use chart~.","The soil looks dry.","Farms used the most water.","可见干旱景象不能确定哪个部门用水最多。"]);
  install(["english.state-a-nature-hypothesis-with-a-check-and-uncertainty","用英语为自然现象提出可检验的解释并保留不确定性","22-39","02","plant","A leaf ~turned yellow~.","~Maybe~ it lacked light.","The colour changed.","Low light caused it.","观察支持颜色变化。原因可用条件对照继续检验。"]);
  install(["english.yilin-eight-lower-practice-future-risk","用英语时间词和情态词保留环保预测的不确定性","22-40","20","plant","The note says ~by 2030~","some parks ~might~ use less water.","All parks will cut water use.","A date is given.","所说的结果仍是预测，some 和 might 都不能随意去掉。"]);
  install(["english.fltrp-wusi-nine-distinct-project-focus","从英文项目日志提取宽泛选题怎样逐步收窄","22-41","02","map","From ~travel~ we moved to","~bus trips to school~.","The topic became narrower.","Most pupils take a bus.","选题收窄已经记录，调查结果尚未产生。"]);
  install(["english.fltrp-wusi-nine-distinct-voice-limit","核对英语体育报道中家长期待与不确定的未来成绩","22-42","20","sport","His parents ~hope~ he wins.","The final is ~next week~.","He will win the final.","His parents want him to win.","家长期待可以转述，赛果尚待比赛结束。"]);
  install(["english.lujiao-pep-wusi-nine-whole-distinct-dispute","概括英文史迹地点争议并指出缺少的证据","22-43","02","museum","Two towns ~claim~ the old site.","A dated map is ~missing~.","There are two claims.","Town A is the right site.","地点存在争议，结论应等待可以定位和定年的资料。"]);
  install(["english.lujiao-pep-wusi-nine-whole-distinct-event-card","为英文体育赛事海报找到尚缺的资料","22-44","20","sport","Match · ~Friday at four~.","Venue · ~to be confirmed~.","The match is at our gym.","The time is on the poster.","地点写着待确认，先向主办方查证。"]);
  install(["english.read-an-expedition-diary-with-problems-responses-and-limits","从英语探险日记梳理困难、应对、进度和未确定结果","22-45","02","road","We ~crossed the first stream~.","The summit was ~still ahead~.","We made some progress.","We reached the top later.","日记记录了阶段进展，后来的最终结果尚未记下。"]);
  install(["english.sh9-food-check-a-weekly-diary-for-missing-entries-before-reporting-a-pattern","先核英文周记录中的空格，再报告可确认的规律","22-46","12","book","Mon · ~no reading~.","Tue · ~blank~.","I read on Monday.","I read on Tuesday.","周一为明确否定，周二为空白，不能把周二说成没有读书。"]);
  install(["english.shanghai-wusi-nine-upper-distinct-traditions","用英文从节庆图像提出可核实的习俗问题","22-47","02","night","The picture shows ~red lanterns~.","The ~year~ is unknown.","Red lanterns appear.","This happens every year.","当次图像可以看见灯笼，频次还要查历年记录。"]);
  install(["english.track-which-partner-agreed-to-what-in-an-international-news-update","用英语简讯分清跨国合作的参与方、共同约定和待议事项","22-48","20","chat","Teams A and B ~agreed to meet~.","The date is ~under discussion~.","They will meet in June.","Both teams agreed to meet.","共同约定是举行会面，月份仍在讨论。"]);
  install(["english.yilin-nine-lower-reading-possible-future","保留英文未来生活设想中的不确定程度","22-49","02","road","The writer says, “Cars ~could fly~.”","This is ~an idea~ for the future.","The writer imagines flying cars.","Cars will certainly fly.","转述时保留 could，设想的真假仍待将来检验。"]);
  install(["english.sh8-body-source-a-traditional-gesture-presentation-by-separating-form-use-and-meaning","为英语传统手势展示分别取证做法、场合和含义","26-1","0","手势在当地活动中的含义/访谈/照片","“We bow here ~to thank guests~.”","The group ~bows~ at the gate.","Here a bow expresses thanks.","Everyone bows for the same reason.","照片能看见动作，访谈才给出这个场合的含义。"]);
  install(["english.beijing-four-upper-spring-festival-object-and-wish","在春节英语介绍里把看得见的物件和祝愿分开","26-4","0","春节照片里能直接看见什么？/画面/祝语","~Red paper~ is on the door.","The words wish us ~good luck~.","Red paper is on the door.","The photo proves good luck.","照片呈现红纸，祝愿要从文字和说明中读。"]);
  install(["english.beijing-five-upper-match-an-elders-wish-at-chongyang","把重阳英文介绍中的长寿祝愿和关爱行动对应起来","26-7","0","哪项是对长辈的实际关心？/行动/祝愿","We ~visit our grandparents~.","We wish them ~a long life~.","We pay them a visit.","We can promise long life.","重阳卡片中，探望是行动，长寿是祝愿。"]);
  install(["english.pep5b11-season-p21","根据不同地点的季节描述避免误解","26-10","1","在海边小镇怎样描述六月？/山村/海边镇","“June is ~cool here~.”","“Our coast is ~warm in June~.”","The coast is warm in June here.","Every place is warm in June.","季节体验受地点限制，保持题中两地的差别。"]);
  install(["english.beijing-six-upper-link-a-window-decoration-with-a-wish","分清英语生肖剪纸介绍里的节日、张贴位置和祝愿","26-13","1","生肖剪纸贴在哪儿？/寓意/位置","The rabbit stands for ~a wish~.","We put it ~on the window~.","The rabbit is on the window.","The rabbit is on every door.","位置从 on the window 读出。只指这张剪纸。"]);
  install(["english.turn-sourced-country-details-into-labelled-english-notes-and-a-short-report","用有来源的分类笔记介绍国家或城市","26-16","1","城市地理栏引用哪种依据？/游记/地图","I ~loved~ the lights.","The ~map~ shows a river in town.","A river crosses the town.","The map shows how visitors feel.","地图位置与旅行感受应放到不同栏目。"]);
  install(["english.fltrp-seven-upper-distinct-dinner-intent","从英文节日叙述里分清平日做饭的人和本次请客的人","26-19","1","这一次由谁做饭？/平日/这次","Dad ~usually~ cooks.","~This time~ my aunt cooked for us.","My aunt cooked this time.","My aunt always cooks.","平时和本次有时间边界，不能用一次经历改写惯例。"]);
  install(["english.yilin-seven-lower-distinct-pattern-message","从英文剪纸小故事辨认图案承载的祝愿","26-22","1","剪纸寄托了什么？/所见/讲述","The paper shows ~two birds~.","Nan says, “I wish you ~joy~.”","Nan hopes for joy.","The birds guarantee joy.","希望由讲述者说出，图案本身不保证结果。"]);
  install(["english.build-an-english-festival-encyclopaedia-entry-from-sourced-fields","按来源把英语节庆资料编成百科条目","26-25","0","百科条目 · 活动时间/通知/回忆","~This year's event~ starts at six.","I went ~after dinner last year~.","This year's start is six.","It always begins after dinner.","引用当年通知并标明年份范围。"]);
  install(["english.fltrp-eight-lower-distinct-season-view","沿英语节气文章的视角分清个人回忆与群体现象","26-28","1","从节气文章选个人回忆/概述/回忆","~Some growers~ check their fields.","“~I remember~ helping Grandpa.”","The writer helped Grandpa.","The whole town helped Grandpa.","第一人称提示叙述者的个人经历。"]);
  install(["english.ljpep-eight-upper-distinct-greeting-scope","用英语把问候习惯限定在说话人描述的场合","26-31","0","哪种问候限于这场活动？/开幕式/日常","“We wave ~at this opening~.”","“We chat ~at home~.”","They wave at this event.","They always wave everywhere.","at this opening 指定场合，不能去掉。"]);
  install(["english.pep-eight-lower-distinct-symbol-scope","从英文文化比较表区分谐音解释与实际使用习惯","26-34","0","哪条解释了发音联想？/说法/实际使用","The words ~sound alike~ to him.","He ~uses this sign~ at home.","He hears a similar sound.","Everyone uses the sign daily.","谐音解释讲读音，实际使用记录讲具体行为。"]);
  install(["english.she54-eight-upper-distinct-customs-in-common","用英语分别概括两种民俗的共同参与方式和独有活动","26-37","1","两场活动各自有什么特色？/共同点/差异","Families ~join both~ events.","One has ~boats~, the other ~kites~.","Boats and kites distinguish them.","Both events feature boats.","共同参与方式不能替代每场独有项目。"]);
  install(["english.cultural-term-gloss-fit-reader-and-known-detail","为不熟悉相关文化的读者用英语解释特定节庆名称或习俗","26-40","1","怎样向新读者解释灯谜活动？/名称/做法","The sign says ~Lantern Riddles~.","We ~solve puzzles~ on lanterns.","People solve puzzles on lanterns.","Lantern Riddles is a place.","只给专名可能不够，用具体动作补充解释。"]);
  install(["english.lujiao-pep-wusi-nine-whole-distinct-custom","区分英文民俗介绍中可见的习惯和寄托的愿望","26-43","1","哪项是寄托的愿望？/可见/愿望","She ~ties a red thread~.","She ~hopes for peace~.","She hopes for peace.","The thread ensures peace.","hope 表达期待。可见动作本身不能保证结果。"]);
  install(["english.lujiao-pep-wusi-nine-whole-distinct-traditions","把英语节庆文字稿里的地点、做法和纪念对象配对","26-46","0","把地点和纪念对象配对/河畔/广场","~By the river~ we honour our poet.","In the square we ~thank teachers~.","They honour a poet by the river.","They honour the poet in the square.","地点与对象从同一条叙述提取，避免串到另一场活动。"]);
  install(["english.jieli5a-time-compose-a-daily-routine-note-and-ask-for-the-readers-schedule","写清自己的作息后用合适问句请读者回信","30-0","M","笔友/邀请对方说自己的作息","When do you ~get up~?","I get up at six.","What about you?","What colour is it?","回应同一个作息问题，给读者回信的机会。"]);
  install(["english.write-a-thank-you-mention-a-specific-action","写英语感谢短笺时说明对方的实际帮助","30-4","M","同桌/感谢实际帮助","Did the ~map~ help you?","It showed a short way to school.","Your map saved me time. Thanks!","Thanks for the new bike!","感谢语要说清对方提供的地图和它产生的作用。"]);
  install(["english.pep-three-upper-exact-poster","从好朋友英语海报找真正写出的行动词","30-6","M","海报作者/引用行动词","Which ~actions~ did you see?","A good friend ~listens~ and ~shares~.","I found listens and shares.","I found kind and nice.","从海报摘出两个动作，不能把自己想到的形容词当引文。"]);
  install(["english.pep-four-upper-original-poster-lines","给家庭海报配上职业和共同活动两行说明","30-8","M","家人/补职业和共同活动","What does Dad do? What do you do ~together~?","Dad · nurse · we ride on Sundays","Dad is a nurse. We ride together.","Dad is nice. He works hard.","用两句分别交代职业和一起做的活动。"]);
  install(["english.personal-profile-information","按对象选择个人简介中的信息","30-10","M","合唱队/挑一项相关经历","Can you tell us about your ~singing~?","I sing in our school choir and play football.","I sing in our school choir.","I play football after class.","两件事都出现在生活里，收件人关心唱歌。"]);
  install(["english.pep-five-upper-original-party-note","按筹备信中的日期给同伴写下一步提醒","30-12","M","筹备组/提醒下一步","Please ~send photos by 5 May~.","Today · 3 May. Show · 9 May.","Send photos by 5 May.","Send photos on 9 May.","提交截止日在展览日之前，提醒要保留截止时间。"]);
  install(["english.she54-six-lower-distinct-notice-repair","按读者需要补齐英语活动通知的缺项","30-16","M","参赛者/补上通知的集合地点","The notice says Friday at 4. ~Where~?","Meet · north gate · Friday at 4","Meet at the north gate.","Remember to come on Friday.","时间已知，应补能让人找到队伍的地点。"]);
  install(["english.fltrp-seven-lower-distinct-local-audience","根据英语写景文的叙述口吻判断适合的刊物","30-18","M","学生编辑/判断适合的栏目","Which page suits a ~personal~ account?","I loved the way the mist touched my face.","Try the travel diary page.","Use the bus timetable.","第一人称的感受适合游记，不能拿来查班次。"]);
  install(["english.pep7-clubs-repair-a-public-poster-with-a-usable-contact-field","从读者角度补足英语招募海报的联系办法","30-20","M","志愿者/说明怎样报名","Your poster says join us. ~How~?","Sign up · see Kim · Room 2","See Kim in Room 2 to join.","We need many new helpers.","报名办法给出联系人和地点，方便读者行动。"]);
  install(["english.sflep-seven-upper-date-a-postcard-event-from-the-writing-day","用英文明信片的书写日期还原昨天的经历和明天的计划","30-22","M","笔友/按落款还原日期","~Yesterday~ I swam. ~Tomorrow~ I'll sail.","Postcard · 15 July","I swam on 14 July. I sail on 16 July.","I swam on 15 July. I sail on 17 July.","明信片的书写日是计算前后日的起点。"]);
  install(["english.yilin-seven-lower-distinct-club-calendar","按英文社区月历查找适龄活动并写邀请","30-24","M","九岁朋友/邀请参加适龄活动","What can we do ~at age nine~?","Sat · art 8–10. Sun · film 12+.","Join me for art on Saturday.","Let's see the film on Sunday.","同时核对年龄范围、活动和星期。"]);
  install(["english.fltrp-eight-lower-distinct-science-call","根据英语征稿启事检查自然发现短文的缺项","30-28","M","校刊编辑/补足发现地点","Tell us ~where~ and what you found.","Draft · I found a feather. Log · pond.","I found it by the pond.","I found a lovely feather.","读征稿要求时逐项排查，形容词不能补地点。"]);
  install(["english.volunteer-report-distinguish-direct-output-and-reported-impact","写英语服务简报时区分直接完成量与反馈说明的影响","30-34","M","志愿队/写清反馈的范围","How many people ~said~ it helped?","We gave out 50 maps. 8 users said thanks.","We got thanks from eight users.","All 50 users said it helped.","发放量和反馈人数对应两种记录。"]);
  install(["english.bnu-nine-upper-caption-a-money-plan-with-one-explicit-whole","为英语理财海报写明各栏百分比共同的总额与时间范围","30-38","M","海报读者/补清百分比的基数","What do the two ~shares~ refer to?","May · total 80 yuan · books 25%","Both use May's 80 yuan total.","Both use my yearly income.","理财海报各项份额应共用明确期间和总额。"]);
  return labs;
})();
