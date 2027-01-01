// The drawings have their own numbers. Interactions cannot edit a scored pair.
const recordLabs896=(()=>{
  const {labs,lab,choose:C,range:R,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,ivory,paper,
    rect:b,dot:d,path:p,line:l,txt:t,place:at,repeat:r,tap,drag,grip,chip,pill,tree}=projectLabKit('record896');
  const light='#f1f8f7',steel='#a3bec3',rust='#884a32',plum='#6d548b',lemon='#ffe9ae',mist='#dbe6ed';
  const stage=()=>b(3,3,354,194,light,13,steel);
  const fmt=n=>Number(n.toFixed(2));
  const mark=(x,y,w,name,k)=>b(x-w/2,y-13,w,26,k?jade:paper,8,k?jade:steel)+t(x,y+4,name,k?paper:ink,13);
  const rail=(i,value,min,max,x=37,y=174,w=168)=>{
    const u=w/(max-min),px=x+(value-min)*u;
    return l(x,y,x+w,y,steel,5)+l(x,y,px,y,jade,5)+grip(px,y,i,u);
  };
  const metric=(x,y,txt,col=jade)=>t(x,y,txt,col,15);
  const register=(i,name,question,controls,draw)=>{
    lab(recoveredKey896(i),name,'record896-'+i,question,controls,'看对照',draw);
  };
  const strip=(i,k,names,y=174,w=310)=>r(names.length,j=>tap(i,j,mark(180-w/2+w*(j+.5)/names.length,y,w/names.length-8,names[j],j===k)));
  const pct=n=>fmt(n*100)+'%';
  const groupNames=['界','门','纲','目','科','属','种'];
  register(2,'沿分类树查共同层级','点选两条分支最细的共同等级。向下移动取景框，在哪一级需要把甲乙拆开？',
    [C('共同到',['目','科','属','种'],2),R('取景层',1,7,6,'级')],([k,n])=>{
      const fork=k+4;
      let art=stage()+b(14,16+19*(n-1),205,19,lemon,7)+b(230,18,114,130,paper,10,steel);
      for(let i=1;i<=7;i++){
        const y=6+19*i,s=i<=fork?0:12+11*(i-fork),h=i<=fork+1?0:s-11;
        if(i>1)art+=l(130-h,y-19,130-s,y,jade,3)+(s?l(130+h,y-19,130+s,y,blue,3):'');
        art+=tap(1,i,b(18,y-9,62,18,'transparent')+t(46,y+5,groupNames[i-1],i===n?ochre:ink,14)+
          d(130-s,y,6,i===n?gold:jade,jade,2)+(s?d(130+s,y,6,i===n?gold:blue,blue,2):''));
      }
      const same=n<=fork;
      art+=t(287,42,'看「'+groupNames[n-1]+'」',ink,15)+
        (same?b(244,60,86,41,mint,18,jade):b(245,60,36,41,mint,15,jade)+b(293,60,36,41,sky,15,blue))+
        t(263,86,'甲',jade,16)+t(311,86,'乙',same?jade:blue,16)+t(287,129,same?'同组':'分组',ink,16)+strip(0,k,['同目','同科','同属','同种']);
      return [art,'最细共同层级为'+groupNames[fork-1]+'。当前看到'+groupNames[n-1]+'，甲乙'+(same?'仍在同组。':'已经分组。'),
        '沿共同分支向上读，所属的大类相同。只知道同属，不能确定同种。图中“同属”一档约定最细共同等级正好到属。'];
    });
  register(20,'把一周的记录摊开','点开一个记录栏，把时间窗从一天拉长到七天。只有一张检查单时，哪些情况看不到？',
    [C('观察栏',['作息','感受','交往']),R('回看天数',1,7,4,'天')],([k,n])=>{
      const words=['作息','感受','交往'],notes=['入睡时间有变化','写下了烦恼','有人陪伴'],dates=[[1,2,4,5],[2,3,4],[0,3,5,6]];
      const count=dates[k].filter(x=>x<n).length;
      const art=stage()+r(7,j=>t(89+38*j,28,'日一二三四五六'[(j+1)%7],j<n?ink:steel,13))+
        r(3,i=>tap(0,i,mark(40,54+i*35,54,words[i],k===i)))+
        r(7,j=>tap(1,j+1,r(3,i=>b(73+38*j,40+35*i,32,28,j>=n?mist:k===i?lemon:paper,6,steel)+
          (j<n&&dates[i].includes(j)?d(89+38*j,54+35*i,k===i?8:5,[blue,ochre,jade][i]):''))))+
        l(70+38*n,34,70+38*n,143,jade,2)+rail(1,n,1,7,69,174,225);
      return [art,'示例日记前 '+n+' 天，“'+notes[k]+'”有 '+count+' 天记录。空白只表示没有记录。',
        '在同一周把作息、感受和交往一起看。三栏各记一件事，不能把圆点相加当作健康分数。'];
    });
  register(27,'从腺体追到调节信号','点击示意图上的定位点，给它选一张激素标签。换一个位置，看连线是否仍合适。',
    [C('定位',['垂体','甲状腺','胰岛','卵巢']),C('标签',['生长激素','甲状腺激素','胰岛素','雌激素'],1)],([k,n])=>{
      const glands=['垂体','甲状腺','胰岛','卵巢'],signs=['生长激素','甲状腺激素','胰岛素','雌激素'],pts=[[65,39],[64,70],[79,114],[48,140]];
      const [x,y]=pts[k],color=n===k?jade:ochre;
      const art=stage()+d(63,36,24,sky,steel,2)+p('M54 55L54 63Q22 64 20 94L14 151L30 151L40 102L36 159Q62 178 94 159L88 102L100 149L116 150L108 89Q106 67 73 63L73 55Z',sky,steel)+
        p('M55 65Q45 56 52 76L65 75Q80 79 75 61L64 67Z',mint,jade)+
        p('M42 117Q56 100 91 111Q81 124 42 117Z',lemon,ochre)+
        l(x,y,132,89,color,2)+l(193,89,235,34+n*39,color,2)+
        r(4,i=>tap(0,i,d(...pts[i],i===k?11:7,i===k?gold:paper,jade,2)+d(...pts[i],3,jade)+d(...pts[i],14,'transparent')))+
        mark(164,89,72,glands[k],true)+r(4,i=>tap(1,i,mark(288,34+39*i,109,signs[i],n===i)))+
        t(177,186,k===n?'对应':'再查来源',color,14);
      return [art,glands[k]+' → '+signs[n]+'，'+(k===n?'这组对应成立。':'两张标签还没配对。'),
        '当前定位是'+glands[k]+'，可对应'+signs[k]+'。图只选一个分泌物举例，器官的位置和大小经过简化。'];
    });
  register(31,'按时间检查示意曲线','把观察线移到不同时间，比较两条示意线。只有一个时刻的资料，能说明整个过程吗？',
    [R('时点',0,8,3,'格'),C('显示',['曲线甲','曲线乙','叠放'],2)],([n,k])=>{
      const data=[[0,0,1,3,6,8,7,6,5],[8,7,6,5,4,3,2,1,0]],colors=[jade,blue];
      const art=stage()+r(5,i=>l(55,138-i*25,316,138-i*25,steel,1)+t(35,142-i*25,2*i,ink,12))+
        r(2,j=>k===j||k===2?r(8,i=>l(58+32*i,138-data[j][i]*12.5,90+32*i,138-data[j][i+1]*12.5,colors[j],3)):'')+
        l(58+32*n,28,58+32*n,149,orange,2)+r(2,j=>k===j||k===2?d(58+32*n,138-data[j][n]*12.5,6,gold,colors[j],2):'')+
        r(2,i=>tap(1,k===i?2:i,t(115+140*i,23,(i?'蓝 · 乙 ':'绿 · 甲 ')+data[i][n],colors[i],14)))+rail(0,n,0,8,58,171,256);
      return [art,'示意时点 '+n+'，'+['甲为 '+data[0][n],'乙为 '+data[1][n],'甲为 '+data[0][n]+'，乙为 '+data[1][n]][k]+'。',
        '甲先有一段平缓期，之后才上升。乙从起点起逐步下降。数字和时间都是虚构刻度，不能推断个人保护水平或实际时间。'];
    });
  register(32,'人数相同，所占比例呢','拖动两组的人数，切换人数和占比。两组都有六个标记，色条长度一定相等吗？',
    [R('甲组人数',10,40,30,'人',5),R('乙组人数',10,40,15,'人',5),C('量尺',['人数','百分比'],1)],([a,h,k])=>{
      const art=stage()+r(2,i=>{
        const n=i?h:a,y=i?108:40,c=i?blue:jade;
        return t(32,y+5,i?'乙':'甲',c,16)+b(58,y-11,192,22,mist,4)+b(58,y-11,192*(k?6/n:6/40),22,c,4)+
          t(302,y+5,k?pct(6/n):'6 人',c,15)+rail(i,n,10,40,63,y+29,185)+t(303,y+34,'共 '+n+' 人',ink,13);
      })+strip(2,k,['同一人数尺','改看百分比']);
      return [art,(k?'百分比尺':'人数尺')+'。甲组 6/'+a+' ≈ '+pct(6/a)+'，乙组 6/'+h+' ≈ '+pct(6/h)+'。',
        '这两组为虚构调查。人数相同，分母越小占比越大。群体资料不能用来断言某一位同学的结果。'];
    });
  register(34,'让位置描述更明确','课堂演练。先在地图上点选目标，再补上场地和方位。还有几个位置符合描述？',
    [C('所在位置',['跑道西','跑道东','球场西','球场东'],3),C('报出信息',['只说校内','加场地','加方位'],1)],([k,n])=>{
      const inView=i=>n===0||(n===1?(i>>1)===(k>>1):i===k);
      const art=stage()+b(15,16,330,132,'#f1ebd8',12,steel)+b(24,27,147,108,'#e2976a',40,ochre)+b(37,39,121,84,mint,30,paper,3)+
        b(189,28,145,106,'#abd6b4',5,paper,2)+l(261,28,261,134,paper,2)+d(261,81,26,'none',paper)+
        r(4,i=>{
          const x=60+164*(i>>1)+74*(i%2),y=82;
          return tap(0,i,d(x,y,inView(i)?18:13,inView(i)?gold:mist,i===k?ink:steel,i===k?4:1)+t(x,y+5,i%2?'东':'西',ink,15));
        })+t(97,55,'跑道',ink,14)+t(262,54,'球场',ink,14)+strip(1,n,['校内','场地','方位']);
      return [art,'已知校内'+(n?'、'+(k<2?'跑道':'球场'):'')+(n===2?(k%2?'东侧':'西侧'):'')+'。黄色候选点有 '+[4,2,1][n]+' 处，深边为目标。',
        '在这张图里，同样的方位词可能指向不同区域。先说清场地，再补上方位，检查听者能否唯一定位。'];
    });
  register(35,'分清形成、移动和着床','点选三个阶段，跟随蓝色标记移动。再放大看，一个起始细胞和后来的细胞团有什么不同？',
    [C('阶段',['受精卵形成','早期移动','着床']),C('观察',['路线','示意放大'])],([k,n])=>{
      const cells=(x,y,j,zoom)=>at(x,y,j===0?d(0,0,15,sky,blue,2)+d(0,0,5,blue):
        r(j===1?4:8,i=>at(0,0,d(11,0,j===1?8:5,mint,blue,1.4),1,i*(j===1?90:45)))+(j===2?d(0,0,6,teal):''),zoom);
      const route='M24 77Q42 30 98 60T173 85L189 103';
      const places=[[48,55],[109,66],[184,99]];
      const art=stage()+p('M150 77Q199 88 236 62L232 84Q222 131 200 143L190 143Q163 119 150 77Z','#ffe1cc',rust,2)+
        p('M165 84Q199 93 223 79Q219 112 195 130Z',ivory,orange,4)+p(route,'none',rust,18)+p(route,'none','#ffe1cc',13)+
        r(3,i=>tap(0,i,d(...places[i],i===k?15:8,i===k?gold:paper,blue,1.5)+cells(...places[i],i,i===k?.6:.3)))+
        t(72,28,'输卵管',rust,14)+t(197,43,'子宫',rust,14)+
        tap(1,1-n,d(294,86,44,n?paper:mist,steel,2)+cells(294,86,k,n?1.9:.8)+t(294,30,n?'看路线':'点此放大',blue,14))+
        strip(0,k,['形成','移动','着床']);
      return [art,['受精卵形成的位置在输卵管。','早期胚胎逐渐向子宫方向移动。','早期胚胎在子宫内膜着床。'][k]+(n?'右窗已放大。':'右窗可放大。'),
        '先形成受精卵，再经历早期发育和移动，之后着床。只画出一侧的路径，细胞数量、大小和阶段间距均为示意。'];
    });
  register(36,'产卵记录里的两条线索','点开动物卡，逐项揭开记录。只见到产卵时，能倒推出受精位置吗？',
    [C('资料',['典型蛙','鸟','家蚕']),C('查看',['产卵记录','受精记录','两份对照'])],([k,n])=>{
      const egg=(x,y,z)=>at(x,y,p('M0 -22C23 -19 28 19 0 19C-28 19 -23 -19 0 -22Z',ivory,ochre,2)+d(0,2,8,gold),z);
      const icon=[b(17,58,103,63,sky,15)+r(3,i=>r(2,j=>d(42+i*26,75+j*26,12,paper,teal)+d(42+i*26,75+j*26,5,ink))),
        p('M16 96Q61 120 119 96Q82 154 16 96Z',gold,ochre)+egg(50,84,1.1)+egg(83,76,1.35),
        p('M20 98Q19 38 119 51Q125 130 20 98Z',mint,jade)+r(5,i=>r(3,j=>d(48+12*i,67+j*12,4,ivory,ochre)))][k];
      const info=[k?'体内':'水中 · 体外','产卵'];
      const art=stage()+icon+t(68,34,['典型蛙','鸟','家蚕'][k],ink,16)+r(2,i=>{
        const open=n===2||n===1-i,y=53+69*i;
        return tap(1,open?(n===2?i:2):2,(open?l(117,85,135,y,jade,2):"")+b(135,y-26,203,52,open?paper:mist,9,steel)+t(168,y+5,i?'产卵':'受精',ink,14)+
          t(266,y+5,open?info[i]:'点开记录',open?jade:blue,15));
      })+strip(0,k,['典型蛙','鸟','家蚕']);
      return [art,["典型蛙","鸟","家蚕"][k]+" · "+["当前只看产卵，三份记录的结果一致。",'此记录中受精位置为'+info[0]+'。','受精位置为'+info[0]+'，产卵记录相同。'][n],
        '分类时分成两栏。同样有产卵现象，受精位置可以不同。这里的蛙只代表给定的典型例子。'];
    });
  // Keep the extra questions attached to their source activities.
  // A practice response here never touches a scored pair or progress.
  for(const [i,[key,prompt,options,answer,hint,feedback]] of additional896){
    const entry=labs[recoveredKey896(i)],render=entry.run;
    entry.run=(root,result)=>{
      render(root,result);
      const node=(type,txt='')=>{const el=document.createElement(type);el.textContent=txt;return el};
      const card=node('details'),choices=node('div'),response=node('p');
      card.className='record896-extra';
      card.dataset.extra=key;
      card.append(node('summary','原题自查 · 不计分'),node('p',prompt),choices,response);
      response.setAttribute('role','status');
      const buttons=options.map((option,j)=>{
        const btn=node('button',String.fromCharCode(65+j)+' · '+option);
        btn.type='button';btn.setAttribute('aria-pressed','false');
        btn.onclick=()=>{
          buttons.forEach(el=>el.setAttribute('aria-pressed',String(el===btn)));
          response.textContent=j===answer?'答对了。'+feedback:'再想想。'+hint;
        };
        choices.append(btn);
        return btn;
      });
      root.querySelector('.project-lab').append(card);
    };
  }
  return labs;
})();
