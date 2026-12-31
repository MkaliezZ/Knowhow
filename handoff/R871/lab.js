// Subject-specific, ungraded observations. All artwork and practice values are
// local. A saved comparison is scoped to the mounted model and reset with it.
const lab871Labs=(()=>{
  const {labs,lab,range:R,choose:C,ink,jade,teal,mint,blue,sky,ochre,gold,orange,ivory,paper,
    rect,dot,line,path,txt,place,repeat,tap,drag,grip,tree,person,label}=projectLabKit('lab-871');
  const ocean='#225079',sea='#87b8bf',wash='#f2ebf3',forest='#186753',leaf='#79bd89',lime='#d7e8a3',clay='#ba663e',earth='#80442a',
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
    const box=root.querySelector('.lab-871'),stage=box.querySelector('.project-stage'),caption=box.querySelector('.project-legends');
    const rows=Array.from(box.querySelectorAll('.project-row'));
    const read=()=>rows.map(row=>row.querySelector('input')?.valueAsNumber??Array.from(row.querySelectorAll('button')).findIndex(b=>b.getAttribute('aria-pressed')==='true'));
    const details=node('details','','lab871-saved'),summary=node('summary','与另一组条件对照'),save=node('button','记下当前条件'),back=node('button','恢复这一组');
    const snap=node('div','','lab871-still'),memo=node('p'),result=node('p');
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
      save.textContent='更新对照';summary.textContent='已保存对照，调整上方条件';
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
      const [prompt,controls,draw,check='核对观察结果']=models[kind](...args);
      if(labs[id])throw Error('Duplicate R871 model '+id);
      lab(id,title,'lab-871-'+kind+'-'+id,prompt,controls,check,(values,shown)=>{
        const [art,summary,explain='']=draw(values,shown);
        return [art,summary,explain+note];
      });
      const run=labs[id].run;
      labs[id].run=(root,result,id)=>{run(root,result,id);compare(root,controls)};
    }
  };

  // The reflected channels are binary in this model. No empirical brightness
  // or health indicator is inferred from a rendered colour.
  const stageLights=()=>['给剪影镜头配光，目标是衣服有反射光、幕布暗。理想红绿蓝三种光只保留物体能反射的分量。换背景时保持服装和光源不变，比较轮廓。色块仅为理想示意。',[C('光源',['白光','红光','绿光','蓝光'],1),C('衣服',['白','红','绿','蓝'],0),C('幕布',['白','红','绿','蓝'],2),R('光强档',1,5,4,'档')],([a,b,c,d])=>{
    const names=['白','红','绿','蓝'],bits=[[1,1,1],[1,0,0],[0,1,0],[0,0,1]];
    const rgb=j=>bits[a].map((v,i)=>v*bits[j][i]),light=j=>sum(rgb(j)),tone=j=>'rgb('+rgb(j).map(x=>x?65+d*36:26).join(',')+')',
      band=(x,j)=>repeat(3,i=>rect(x+i*24,146,20,12,rgb(j)[i]?['#e7463f','#2aae70','#2e75ef'][i]:'#475064',2,paper,.75)),
      answer=light(b)>0&&!light(c),same=rgb(b).join()===rgb(c).join();
    return [board('#17243e')+rect(49,17,262,123,tone(c),1)+
      repeat(5,i=>path('M'+(32+i*9)+' 0l-7 54 9 84 -8 4L'+(21+i*9)+' 47Z',i%2?'#84324f':'#752a47'))+
      repeat(5,i=>path('M'+(281+i*9)+' 0l-7 54 9 84 -8 4L'+(270+i*9)+' 47Z',i%2?'#84324f':'#752a47'))+
      rect(0,0,360,15,'#152537',0)+rect(15,132,330,7,'#bb976c',1)+
      place(180,117,line(-12,-13,-15,13,ink,8)+line(12,-13,15,13,ink,8)+
        path('M-9 -52L-35 -37L-28 -19L-20 -26L-24 -5L25 -5L20 -26L30 -20L35 -37L9 -52Z',tone(b))+
        dot(0,-66,15,tone(0))+path('M-15 -70Q-12 -93 5 -84Q20 -82 15 -66L8 -75L2 -71L-5 -75Z','#514050'))+
      tap(0,(a+1)%4,place(97,18,rect(-9,-8,24,18,slate,3)+rect(14,-6,6,12,tone(0),1),1,30))+
      tap(1,(b+1)%4,rect(142,60,75,69,'transparent'))+tap(2,(c+1)%4,rect(235,30,45,90,'transparent'))+
      words(47,157,'衣服',60,paper,13)+band(78,b)+words(207,157,'幕布',57,paper,13)+band(238,c)+track(3,d-1,4),
      names[a]+'光第 '+d+' 档，'+names[b]+'衣反射 '+light(b)+' 种，'+names[c]+'幕反射 '+light(c)+' 种。'+(answer?'满足衣亮幕暗。':same?'两个色块相同，衣服轮廓容易消失。':'试着保留衣服能反射的光，同时让布景吸收这种光。')+'下方按红、绿、蓝次序显示反射分量。'];
  }];
  const uvMap=()=>['移动地面站位置，分开读取臭氧专题图和地面紫外观测。深蓝只对应题图编码。观测读数为假设的独立记录，不能从色块换算，也不用于出行判断。',[R('测站位置',1,5,3,'号'),C('地面资料',['未调取','记录甲','记录乙']),C('图层',['臭氧图','地面站','合看'],2)],([n,k,h])=>{
    const x=52+28*(n-1),depth=[false,true,true,true,false][n-1],levels=[[3,6,7,4,5],[4,7,5,6,4]],v=k?levels[k-1][n-1]:'—';
    return [head('专题图与地面资料',ice)+dot(109,102,67,sky,teal,1)+
      repeat(3,j=>oval(109,102,16+j*20,67,'none',sea,.8)+oval(109,102,67,18+18*j,'none',sea,.8))+
      (h!==1?path('M66 98Q76 64 96 67C134 78 140 39 151 85T120 139Q76 163 66 98Z','#1f4f9b'):'')+
      repeat(5,i=>tap(0,i+1,dot(52+i*28,101,i===n-1?11:6,i===n-1?gold:paper,ink,1.4)))+
      rect(205,44,146,106,paper,9)+words(278,67,'第 '+n+' 站',131)+
      tag(278,90,h===1?'图层收起':depth?'深蓝区':'深蓝区外',117,h===1||!depth?sky:'#1f4f9b',h===1||!depth?ink:paper)+
      words(278,130,h===0?'地面图层收起':'紫外读数 '+v,127)+track(0,n-1,4,52,182,112)+words(274,180,k?['','记录甲','记录乙'][k]:'地面待查',130),
      '第 '+n+' 站，'+(h===1?'未显示臭氧分区。':depth?'深蓝编码在本图指臭氧层空洞。':'不在本图深蓝区。')+(k?'地面记录'+label(k-1)+'有读数 '+v+'。':'地面读数尚未调取。')+(h===0?'可打开地面图层。':'区域图不能替代测站记录。')];
  }];
  const indexPhysics=()=>['翻动虚拟教材页，点选三个词的索引位置，再看同一名词后面的应用。索引只列首次出现页。页码是假设，右图按所查概念显示。',[R('教材页',32,40,35,'页'),C('名词',['光源','光线','反射'],1),C('跳转',['显示索引','收起索引'])],([n,k,h])=>{
    const names=['光源','光线','反射'],pages=[32,34,38],first=pages[k],examples=[[32,34,38],[34,36,38,40],[38,40]][k],present=examples.includes(n);
    return [head('光学术语 · 教材练习页',snow)+rect(7,45,151,111,paper,8)+rect(168,45,183,111,night,8)+
      repeat(3,i=>tap(1,i,tag(83,65+35*i,names[i]+(h?'':'　'+pages[i]),136,k===i?ocean:ice,k===i?paper:ink)))+
      tag(259,65,'第 '+n+' 页',122,sky)+
      (present?dot(199,107,8,gold)+repeat(5,i=>line(199,107,199+16*cos(i*72),107+16*sin(i*72),gold,1.3))+
        (k?arrow(208,108,261,132,gold,2):'')+(k===2?line(224,132,307,132,sky,4)+arrow(261,132,314,108,gold,2):''):
        words(260,118,'本练习页未列此词',155,sky))+track(0,n-32,8),
      '第 '+n+' 页查“'+names[k]+'”。'+(n===first?'这是首次出现。':present?'此页有应用，词条已在前页出现。':'本页样例未列此词。')+(h?'索引已收起，可凭记忆翻回。':'模拟索引给出第 '+first+' 页。')];
  }];
  const wheels=(x,y,r,angle,c=slate)=>place(x,y,dot(0,0,r,night,ink,2)+dot(0,0,r*.71,c)+repeat(6,i=>line(0,0,r*.67*cos(60*i),r*.67*sin(60*i),paper,1.6))+dot(0,0,r*.29,sand),1,angle);
  const cart=()=>['拖动时间让小车沿直线运动。再点车铃和反光片，比较位置、振动和光的传播。各层只示意现象，不按实际传播速度绘制，车铃没有音频。',[R('时间',0,8,3,'秒'),C('车铃',['静止','振动'],1),C('入射灯',['关','开'],1),C('追踪',['位置','声源','光路'])],([n,b,f,k])=>{
    const x=54+28*n,j=7*sin(70*n)*b;
    return [board(ice)+path('M0 80Q129 38 224 62T360 62V148H0Z',grass)+rect(0,138,360,28,slate,1)+repeat(9,i=>line(54+i*28,141,54+i*28,150,paper,1.5))+
      words(54,162,'0',33,paper,12)+words(278,162,'16 m',52,paper,13)+
      tap(3,0,place(x,122,wheels(-28,0,15,n*28/15*180/PI)+wheels(26,0,15,n*28/15*180/PI)+
        rect(-44,-33,88,26,teal,7,ink,2)+rect(-28,-49,41,19,night,4)+rect(-20,-46,25,12,sky,2)))+
      tap(1,1-b,place(x-13,73,path('M-13 0Q-9 -8 -8 -19Q0 -29 8 -19Q9 -8 13 0Z',gold,ochre,1.6)+dot(0,3,4,earth),1,j)+
        (b?repeat(3,i=>path('M'+(x-31-5*i)+' '+(52-i*3)+'q-8 '+(7+3*i)+' 0 '+(15+6*i),'none',k===1?rose:slate,1.8)):''))+
      tap(2,1-f,rect(x+29,79,17,12,f?gold:slate,3,ink))+
      (f?arrow(x+12,33,x+38,79,k===2?clay:ochre,2.2)+arrow(x+38,79,x+64,33,k===2?clay:ochre,2.2):'')+
      tag(95,18,['路程 '+2*n+' m',b?'车铃振动':'车铃静止',f?'反光片反射':'灯已关闭'][k],169,navy,paper)+track(0,n,8,54,182,224),
      n+' 秒，车离起点 '+2*n+' m。车铃'+(b?'振动':'静止')+'，入射灯'+(f?'亮':'灭')+'。'+['位置相对路面改变是运动。','声音来自振动，不能只看车辆是否移动。','这一路光线需要照到反光片后才发生反射。'][k]];
  }];
  const thinLens=()=>['选择薄透镜，拖动焦距大小。入射的平行光线会怎样改变？再把物体放在镜前 9 cm，追踪两条特殊光线。最后查看仪器里用到的性质。虚线只表示反向延长。',[R('焦距大小',2,5,4,'cm',.5),C('镜片',['凸透镜','凹透镜']),C('知识分支',['会聚发散','物距像距','仪器应用'])],([f,k,m])=>{
    const F=k?-f:f,u=9,v=F*u/(u-F),scale=14,x=162,y=98,fx=x+F*scale,h=23,
      ix=x+v*scale,iy=y+h*v/u,ox=x-u*scale,actual=m===1,imx=k?x+Math.min(64,f*scale*1.36):ix;
    let rays='';
    if(actual){
      const b=imx-x,Y=y-h+h*b/(F*scale),z=y+h*b/(u*scale);
      rays=arrow(ox,y,ox,y-h,ivory,3)+line(ox,y-h,x,y-h,gold,2)+line(x,y-h,imx,Y,gold,2)+
        line(ox,y-h,imx,z,'#67ead7',2)+(k?line(x,y-h,ix,iy,peach,1,'4 3')+line(x,y,ix,iy,sky,1,'4 3'):'')+
        arrow(ix,y,ix,iy,orange,3);
    }else rays=repeat(3,i=>{
      const a=(i-1)*23,b=k?F*-scale*.9:F*scale+17;
      return arrow(13,y+a,x,y+a,gold,2)+line(x,y+a,x+b,y+a-a*b/(F*scale),gold,2)+(k?line(x,y+a,fx,y,peach,1.2,'3 3'):'');
    });
    return [head(['平行主轴的光','物距 9 cm · 特殊光线',k?'仪器中的发散镜片':'仪器中的会聚镜片'][m],night)+
      line(9,y,349,y,sky,1,'4 4')+place(x,y,k?path('M-12 -54Q4 0 -12 54H12Q-4 0 12 -54Z','#75dceb',paper):
      path('M0 -57Q-26 0 0 57Q26 0 0 -57Z','#75dceb',paper))+rays+dot(fx,y,4,orange,paper)+
      words(fx,159,'F',48,ivory)+tag(297,51,f+' cm',99,sky)+track(0,f-2,3),
      (k?'凹透镜':'凸透镜')+'，焦距大小 '+f+' cm。'+(actual?'像位于镜片'+(k?'左侧 ':'右侧 ')+fmt(abs(v),2)+' cm，为'+(k?'正立缩小虚像。':'倒立实像。'):m===0?k?'发散光线反向延长交于物侧虚焦点。':'平行光折射后会聚到像侧焦点。':k?'选用发散元件可以改变一束光的发散程度。':'照相机利用凸透镜成实像，需再查物距与像距。')];
  }];
  register([
    ["physics.choose-a-stage-colour-cue-that-preserves-the-required-figure-background-contrast","按叙事镜头要求比对配色表和前景背景明暗","表4.5-1以不同色光与物体色对照呈现颜色，设计任务要求联系场景、背景与服装选择。题目只评价虚构纸面配色。",'stageLights','剪影'],
    ["physics.keep-map-coded-ozone-condition-separate-from-surface-radiation-evidence","区分臭氧图的区域编码和地面紫外观测","第84页图3-48的图注用深蓝色区域标识臭氧层空洞，图3-47另示臭氧层吸收来光。题目只解释给定图像的证据范围。",'uvMap','编码'],
    ["physics.locate-term-first-use","根据物理名词索引确定首次出现的页码","索引中的数字标记名词第一次出现的书中页码。查概念可先按名称找到这一页，若要看后续应用还需查目录或正文。",'indexPhysics','术语'],
    ["physics.motion-sound-light","从同一场景分出运动、声音和光","先指定观察对象，再看记录描述位置、发声还是光路。同一物体可以同时出现多种现象。",'cart','小车'],
    ["physics.sk8u-optics-tree","沿光学知识树定位透镜作用与应用","章末结构图将会聚发散、成像规律和光学仪器分列，方便按问题回查。",'thinLens','透镜']
  ],{stageLights,uvMap,indexPhysics,cart,thinLens});

  const weatherProduct=()=>['把预报卡和商品标识并排放。拖动模拟预报的时段，切换商品卡，观察两套标记各自是否改变。示例符号只用于区分资料来源，不提供防晒或健康建议。',[R('预报时刻',8,16,11,'时'),C('包装',['甲 · 等级 A','乙 · 等级 B']),C('核对',['环境','产品'])],([n,k,m])=>{
    const values=[2,3,5,6,7,7,6,4,3],v=values[n-8],x=i=>24+17*i;
    return [split('某地紫外线预报','模拟包装')+
      repeat(9,i=>tap(0,8+i,rect(x(i)-6,127-values[i]*9,12,values[i]*9,i===n-8?orange:teal,3)))+
      line(22,128,165,128,slate)+tag(93,147,n+' 时 · 指数 '+v,144,m?sky:mint)+
      tap(1,1-k,path('M233 51H304L295 114H242Z',k?peach:sky,slate,1.5)+rect(241,114,55,13,slate,3)+
        words(269,91,k?'B':'A',48,ink,24)+tag(269,147,label(k)+' · 产品标识',145,m?mint:sky))+
      track(0,n-8,8,24,178,136)+words(269,182,m?'核对标签':'核对天气',141),
      n+' 时的预报值 '+v+'，模拟商品 '+label(k)+' 的标记 '+(k?'B':'A')+'。'+(m?'换包装不改变预报。':'预报属于地点与时间，不能由标签数字反推。')];
  }];
  const crew=()=>['展开四次模拟飞行记录，点一个成员追踪重复出现的位置。分别统计人次和去重人数，改变截止批次看两者何时分开。罗列次序和姓名代号只用于练习。',[R('统计截至',1,4,3,'次'),C('追踪',['甲','乙','丙','丁','戊']),C('计数',['人数','人次'])],([n,k,h])=>{
    const members=[[0,1],[1,2,3],[0,4],[2,3,4]],seen=members.slice(0,n).flat(),total=seen.length,unique=new Set(seen).size;
    return [head('飞行档案 · '+(h?'人次 '+total:'人数 '+unique),ice)+
      repeat(4,j=>{
        const x=50+87*j;
        return fade(j<n?1:.37,tap(0,j+1,rect(x-38,45,76,105,paper,9,j+1===n?jade:sky,1.5)+words(x,63,'第 '+(j+1)+' 次',70))+
          members[j].map((id,i)=>{const y=81+26*i,repeatPerson=members.slice(0,j).flat().includes(id);
            return tap(1,id,rect(x-29,y-11,58,23,k===id?gold:h||!repeatPerson?mint:fog,6,repeatPerson?slate:'none')+
              dot(x-15,y,8,[teal,blue,ochre,rose,plum][id])+words(x+10,y+5,label(id),25));}).join(''));
      })+track(0,n-1,3,50,178,261),
      '截至第 '+n+' 次，共 '+(h?total+' 人次':unique+' 人')+'。'+label(k)+'参加 '+seen.filter(x=>x===k).length+' 次。带框身份在此前飞行中已出现，多次飞行只对应一人。'];
  }];
  const spanBridge=()=>['三跨桥梁的示意中，拖动中间一跨的跨度，再调整引桥总长。比较最大单跨、三跨合计和调查范围总长。忽略支座宽度，各段首尾相接，不包含图外道路。',[R('中间一跨',20,65,50,'m',5),R('两侧引桥合计',0,30,10,'m',2),C('调查指标',['最大单跨','三跨合计','全长'])],([n,a,k])=>{
    const widths=[a/2,30,n,40,a/2],total=sum(widths),largest=Math.max(n,40),x=i=>180-total*.9+1.8*sum(widths.slice(0,i)),v=[largest,n+70,total][k];
    return [head('桥梁测量 · '+['最大单跨','三跨合计','全长'][k]+' '+v+' m',ice)+
      path('M0 114Q98 102 160 119T360 111V159H0Z',water)+repeat(4,i=>{
        const u=x(i+1);
        return rect(u-5,84,10,54,slate,1)+rect(u-8,133,16,6,ink,1);
      })+
      repeat(5,i=>{
        const visible=k===2||i>0&&i<4&&(k===1||widths[i]===largest),u=x(i),w=widths[i]*1.8;
        return rect(u,75,w,11,visible?clay:slate,1)+(i>0&&i<4?words(u+w/2,68,widths[i]+' m',w-3)+
          path('M'+(u+5)+' 110Q'+(u+w/2)+' 69 '+(u+w-5)+' 110','none',ink,2):'');
      })+line(x(0),147,x(5),147,deep,2)+repeat(2,i=>line(x(5*i),141,x(5*i),153,deep,2))+
      track(0,n-20,45),
      '三跨为 30、'+n+'、40 m。引桥合计 '+a+' m。'+['最长一跨 '+largest+' m'+(n===40?'，有两跨并列':'')+'。','三跨合计 '+(70+n)+' m。','调查全长 '+total+' m，含两侧引桥。'][k]];
  }];
  const satellite=(x,y,s=1,turn=-20)=>place(x,y,
    repeat(2,i=>rect(i?12:-47,-10,35,20,blue,1,water)+repeat(4,j=>line((i?15:-44)+j*8,-9,(i?15:-44)+j*8,9,ice,.7))+
      line(i?12:-47,0,i?47:-12,0,ice,.6))+rect(-12,-14,24,28,gold,4,earth)+rect(-6,-10,12,18,clay,2)+
      path('M-11 15Q0 5 11 15Q0 25 -11 15Z',paper,slate)+line(0,15,0,24,ivory),s,turn);
  const radioStation=(x,y,s=1)=>place(x,y,rect(-13,-5,26,5,slate,1)+line(-2,-5,4,-23,ink,4)+
    path('M-17 -7Q14 -4 17 -36Z',paper,slate,1.5)+line(0,-21,-10,-32,blue,2)+dot(-10,-32,3,ochre),s);
  const orbitalEvidence=q=>['选择资料范围，追踪一段单程信号。改变星地距离，按信号每秒传播约 30 万千米估算单程耗时。动画只模拟普通信号到达，不能据此补写真实任务结果。',[R('假设距离',300,1800,900,'km',150),R('发出后',0,8,2,'ms'),C('资料',q?['图注','发射记录','接收记录']:['研究计划','接收端测试','全程记录'],q?0:1)],([a,t,k])=>{
    const delay=a/300,ratio=Math.min(1,t/delay),x=223-(a-300)*.094,y=68,tx=302,ty=136,
      notes=q?['图注只确认东方红一号的卫星身份。','查到发射记录仍应另查是否收到信号。','要配套发射与接收日志确认传输。']:
        ['研究计划给出拟验证事项。','接收端测试完成只支持这一环节。','全程成果还需查各个环节的实际记录。'];
    return [head((q?'东方红一号 · 身份资料':'墨子号 · 任务资料')+' / 模拟链路',night)+
      repeat(28,i=>dot(5+(i*67)%352,42+((i*117)%109),.9,sky))+
      path('M0 156Q210 118 360 144V200H0Z',teal)+path('M0 156Q210 118 360 144','none',sky,3)+
      line(x,y,tx,ty,sky,2,'4 3')+radioStation(315,151,.92)+satellite(x,y,.88,-21)+
      bead(x+ratio*(tx-x),y+ratio*(ty-y),6,gold,ivory)+tag(80,122,(q?['图注','发射记录','接收记录']:['研究计划','接收端测试','全程记录'])[k],119,navy,ivory)+
      words(308,59,delay+' ms',85,paper)+track(1,t,8),
      '假设 '+a+' km ÷ 300 km/ms ＝ '+delay+' ms。'+t+' ms 时'+(t>=delay?'信号已到达。':'信号仍在传播。')+notes[k]];
  }];
  const battery=()=>['观察早期电池的层叠结构示意，再切换到后来用电器的模拟电路。改变电池节数，按理想总电压与固定电阻估算电流。数值不代表历史电池或真实灯泡的阻值变化。仅作示意。',[R('串联节数',1,4,2,'节'),C('资料',['制成记录','应用记录'],1),C('模拟开关',['断开','闭合'],1)],([a,k,h])=>{
    const V=1.5*a,I=h?V/30:0;
    return [split('制成 · 结构','应用 · 电路')+
      repeat(a*3,i=>oval(87,139-i*6.8,35,10,[rock,sand,slate][i%3],ink,.75))+
      line(202,130,202,72,slate,3)+line(202,72,220,72,slate,3)+line(220,72,246,h?72:54,h?teal:slate,3)+line(246,72,334,72,slate,3)+
      line(334,72,334,130,slate,3)+line(202,130,334,130,slate,3)+
      tap(2,1-h,dot(220,72,4,ink)+dot(246,72,4,ink)+rect(209,49,48,39,'transparent'))+
      repeat(a,j=>rect(208+j*31,121,23,18,j%2?plum:blue,3)+rect(231+j*31,125,4,10,clay,1))+
      dot(295,72,19,h?gold:fog,ink,2)+line(282,59,308,85,ink)+line(282,85,308,59,ink)+
      tag(183,153,k?fmt(I*1000)+' mA':'交替层叠示意',163,mint)+track(0,a-1,3),
      '模拟 '+a+' 节，每节 1.5 V，开关'+(h?'闭合':'断开')+'。'+(k?'负载 30 Ω，电流 '+fmt(I*1000)+' mA。应用记录需指明用电设备。':'制成记录可追查结构与制成年代。不能据此确定后来的用途。')];
  }];
  register([
    ["physics.sk8u-weather-label","区分天气预报中的指数和产品标签信息","练习将天气信息中的紫外线指数与标签上的标记并列，要求查明各自含义。",'weatherProduct','标签'],
    ["physics.suke8-lower-crew","按统计日期区分航天员人数和飞行人次","空间站材料在给定的统计截止日期下并列人数和人次。",'crew','任务'],
    ["physics.suke8-lower-survey","核对桥梁调查中的跨度与总长度","桥梁调查任务先区分桥梁用途、支撑方式和长度指标。",'spanBridge','调查'],
    ["physics.suke9-lower-research","用航天通信资料区分研究目标与已有成果","科学阅读以墨子号卫星为例，读史料时要分开任务名称和实际记录。",'orbitalEvidence',0],
    ["physics.suke9-lower-satellite","由东方红一号图注区分卫星身份与通信证据","图中东方红一号的说明提供了我国第一颗人造地球卫星的身份信息。",'orbitalEvidence',1],
    ["physics.suke9-upper-battery-history","从电池发展资料分辨发明与应用证据","跨学科实践介绍早期电池与后来电池应用需求的变化。",'battery','电源']
  ],{weatherProduct,crew,spanBridge,orbitalEvidence,battery});

  // Structural diagrams, drawn independently of any physical slide or image.
  // A selected component is shown at a different schematic scale.
  const violet='#705296',lilac='#decff0',petrol='#16636d',aqua='#82d8d1',shadow='#17435826',leafGreen='#70af44',vessel='#a94760';
  const halo=(x,y,r,c=gold)=>dot(x,y,r,'none',navy,5)+dot(x,y,r,'none',c,2.6);
  const stipple=(x,y,a,b,n,c,s=1)=>repeat(n,j=>{
    const f=Math.sqrt(((j*71+23)%101)/101),t=137.5*j;
    return dot(x+a*f*cos(t),y+b*f*sin(t),s*(.48+.23*(j%4)),c);
  });
  const scope=(x,y,r,c=ice)=>dot(x+1,y+3,r+3,shadow)+dot(x,y,r+2,slate,night,3)+dot(x,y,r-3,c,paper,2)+
    path('M'+(x-r*.73)+' '+(y-r*.63)+'A'+(r-2)+' '+(r-2)+' 0 0 1 '+(x+r*.12)+' '+(y-r*.96),'none',paper,2.6);
  const nucleus=(x,y,s=1)=>place(x,y,oval(2,3,13,11,shadow)+oval(0,0,13,11,'#9277b4','#614686',1.5)+
    oval(-1,-2,10,7.8,'#b19ad1')+stipple(0,0,10,7.8,21,'#69438c',.72)+
    dot(3,1,3.5,violet)+oval(-5,-6,3.3,1.25,'#ffffff85'),s);
  const chloroplast=(x,y,s=1,a=0)=>place(x,y,oval(1,2,10,6,shadow)+oval(0,0,10,6,leafGreen,forest,1.2)+
    repeat(3,j=>repeat(3,i=>line(-6+j*4,-2+i*1.7,-3.5+j*4,-2+i*1.7,forest,.81)))+
    oval(-2,-3.8,5,.8,'#ffffff8a'),s,a);
  const cheekOutline='M-59 -17Q-57 -39 -29 -45C-7 -48 10 -62 28 -42Q54 -20 58 5C64 32 33 45 12 49Q-10 57 -27 44C-43 36 -64 22 -59 -17Z';
  const cheek=(x,y,s=1,f=1,tilt=0)=>place(x,y,fade(f,
    place(1,4,path(cheekOutline,shadow))+path(cheekOutline,'#acdaeb',petrol,1.9)+place(-1,-3,path(cheekOutline,'#cef0f5'),.93)+
    stipple(-2,0,51,43,77,'#307f963d',1.1)+path('M-45 -24Q-32 -42 -11 -39 M-53 -10Q-52 12 -44 17','none','#ffffffb8',2.5)+
    nucleus(1,2,1.3)),s,tilt);
  const chloroplastSites=[[20,-34,19],[-31,-33,7],[-6,-34,-6],[39,-18,72],[39,6,75],[31,29,-37],[6,32,-9],[-18,32,-7],[-39,-14,85]];
  const sacOutline='M-30 -15Q-29 -25 -14 -25H15Q30 -25 30 -9V11Q29 23 15 24H-7Q-19 24 -19 13Q-18 -3 -30 -6Z';
  const leafCell=(x,y,s=1)=>place(x,y,
    rect(-57,-48,116,103,shadow,20)+rect(-58,-53,116,103,'#90c563',21,forest,2)+
    rect(-53,-48,106,93,'#d8ec9e',17,'#518636',1)+rect(-49,-44,99,85,'#eef3bf',14,petrol,2)+
    stipple(0,-2,48,40,52,'#86a63072',.9)+path(sacOutline,aqua,jade,1)+place(0,-1,path(sacOutline,'#c1ece5'),.91)+
    path('M-24 -15Q-14 -23 1 -18','none',paper,2.3)+nucleus(-34,11,.95)+
    chloroplastSites.map(([x,y,a])=>chloroplast(x,y,.83,a)).join(''),s);
  const cellDetail=q=>['点左图的结构或下方名称，打开右侧局部。拖动展开程度，再查看作用或在右侧切换另一种细胞作比较。左图是结构示意，放大窗为概念图，颜色、比例和内部纹理并非真实显微照片。',[C('对象',['口腔上皮细胞','绿色叶肉细胞'],q),C('观察',['细胞膜','细胞质','细胞核','细胞壁','大液泡','叶绿体'],q?5:2),R('局部展开',1,5,3,'级'),C('图层',['结构','作用','两者比较'])],([k,i,n,h])=>{
    const names=['细胞膜','细胞质','细胞核','细胞壁','大液泡','叶绿体'],
      action=['控制物质进出','许多生命活动在此进行','含有遗传物质','支持和保护细胞','储存细胞液','进行光合作用'],
      clues=['位于细胞表面的薄层','细胞膜内、细胞核外的区域','图中呈紫色的结构','紧贴细胞膜外侧的厚层','含有细胞液的较大空间','细胞质中绿色的结构'],
      ref=[[[-58,-14],[26,24],[1,2]],[[48,-10],[39,18],[-34,11],[-56,-27],[1,0],[20,-34]]],coords=ref[k],
      available=k||i<3,scale=.74+n*.084,ox=92,oy=93;
    const detail=[
      ()=>path('M-49 5Q-15 -28 2 -3T49 2','none',petrol,6)+stipple(0,19,35,19,22,'#3386ad73',2.4)+arrow(0,-35,0,24,orange,2.8),
      ()=>stipple(0,0,42,43,82,'#27858478',1.6)+dot(13,18,7,aqua)+dot(-15,-22,5,sea)+oval(-16,19,10,4,water),
      ()=>nucleus(0,0,3.1),
      ()=>path('M-40 20Q0 -21 40 18','none',forest,22)+path('M-40 20Q0 -21 40 18','none',lime,16)+path('M-34 35Q0 2 34 33','none',petrol,3)+stipple(0,-22,30,10,17,'#96ac6f',1),
      ()=>rect(-35,-32,70,64,aqua,22,teal,2)+rect(-28,-26,58,50,'#c1ece5',19)+stipple(0,0,28,24,21,'#3083ac85',1.7),
      ()=>chloroplast(0,0,4,-28)
    ];
    let art=board(night)+scope(ox,oy,79,k?'#edf3d9':'#e2f1f8')+scope(272,93,67,k?'#f3f5de':ice)+
      (k?leafCell(ox,oy,.97):cheek(ox,oy,1.03))+
      (h===2?place(272,94,(k?cheek(0,0):leafCell(0,0))+
        (ref[1-k][i]?halo(...ref[1-k][i],9):tag(0,31,'此处没有',93,peach)),.69+.041*n):
        available?place(272,93,detail[i](),scale):words(272,98,'此细胞没有',119,ink,14));
    const at=coords[i]||[0,0],ax=ox+at[0],ay=oy+at[1];
    if(available)art+=(h===2?'':line(ax,ay,204,91,ochre,1.5,'4 4'))+halo(ax,ay,10);
    // Larger structures are selectable across their area. Every visible
    // chloroplast opens the same organelle view. Controls repeat every action.
    art+=place(ox,oy,k?
      tap(1,3,rect(-55,-50,110,97,'none',19,'transparent',11))+
      tap(1,0,rect(-49,-44,99,85,'none',14,'transparent',6))+
      tap(1,1,rect(-46,-41,93,79,'transparent',12))+
      tap(1,4,path(sacOutline,'transparent'))+tap(1,2,oval(-34,11,13,12,'transparent'))+
      chloroplastSites.map(([x,y,a])=>tap(1,5,place(x,y,oval(0,0,10,6.5,'transparent'),1,a))).join(''):
      tap(1,0,path(cheekOutline,'none','transparent',12))+
      tap(1,1,place(0,0,path(cheekOutline,'transparent'),.9))+
      tap(1,2,oval(1,2,19,18,'transparent')),k?.97:1.03)+
      tap(2,n===5?1:n+1,dot(272,93,62,'transparent'))+tag(272,18,h===2?k?'口腔上皮细胞':'绿色叶肉细胞':names[i]+' · '+n+' 级',139,navy,paper)+
      track(2,n-1,4,30,182,139)+words(266,181,h===2?names[i]+' · '+(i<3?'都有':'仅叶肉图中'):!available?'可切换对象':h?action[i]:names[i],173,ivory,13);
    return [art,(k?'绿色叶肉细胞':'人口腔上皮细胞')+' · '+names[i]+' · '+n+' 级。'+
      (h===2?i<3?'两种细胞都具有该结构。':'图示两者中，仅绿色叶肉细胞具有该结构。':available?(h?action[i]:clues[i])+'。':'此动物细胞没有该结构，换绿色叶肉细胞比较。')+
      (i===0&&k?'结构图把细胞膜和细胞壁分开标示，真实视野中可能紧贴难辨。':'')];
  }];
  const cork=()=>['把人物生平、1665 年观察记录和后来的细胞知识分开。拖动观察窗，对读软木小室与绿色叶肉细胞。可见的是示意轮廓，不能由空腔推定所有活细胞的内部结构。',[R('观察区域',1,4,2,'处'),C('对照',['软木小室','现代理解','绿色叶肉细胞']),C('证据',['人物资料','观察记录'],1)],([n,k,h])=>{
    const cell=(x,y,s=1,c=peach)=>place(x,y,path('M-17 -8L-6 -17L12 -14L18 3L5 17L-12 12Z',c,earth,2.2)+path('M-14 -6L-5 -12L9 -10','none',ivory,2),s);
    const p=[[70,68],[109,71],[87,103],[121,109]];
    return [board(ice)+scope(88,93,74,sand)+repeat(4,i=>tap(0,i+1,cell(...p[i],1.05,i===n-1?snow:peach)))+
      halo(...p[n-1],19)+line(...p[n-1],205,93,ochre,2,'3 3')+
      scope(271,92,67,k===2?grass:ivory)+(k===2?leafCell(271,92,.78):cell(271,92,2.73,k===1?paper:peach))+
      tag(270,19,h?'1665 年记述':'生平资料',154,navy,paper)+track(0,n-1,3,40,179,109)+words(270,180,['软木小室','主要为细胞壁','叶肉细胞'][k],157),
      '第 '+n+' 处。'+(h?'1665 年的软木观察属于研究记录。':'姓名旁起止年份用于介绍生平。')+['胡克观察到小室样轮廓。','软木死细胞留下的壁围出空腔。','对照含细胞质和细胞核的叶肉细胞，二者不能混同。'][k]];
  }];
  const microscopeArchive=()=>['对照已有绘图，移动观察区域，改变图层焦点。检查圆环在无细胞的地方是否也出现。图形只用于识别图像干扰，颜色和层次为示意。',[R('视野',1,3,2,'区'),R('焦面',1,5,2,'层'),C('显示',['观察图','标注','空白区对照'])],([n,z,k])=>{
    const f=d=>1-.16*abs(z-d),bubble=(x,y,s=1)=>place(x,y,
      dot(0,0,26,'#cdf5f694',z<3?night:slate,z===3?1:3)+dot(0,0,22,'none',z>3?paper:sky,4)+
      path('M-17 0Q-14 -15 1 -17','none',paper,4)+dot(8,13,3,'#ffffffaa'),s);
    const body=(x,y)=>place(x,y,(n===1?cheek(0,0,.83,f(2)):n===2?cheek(-15,-15,.7,f(2),-16)+cheek(16,15,.71,f(4),36):cheek(-17,8,.7,f(2))+bubble(21,-14,.99))+
      (k===1?halo(n===3?21:n===2?16:1,n===3?-14:n===2?15:1,n===3?28:15):''));
    return [board(night)+scope(87,90,75)+body(87,90)+scope(272,90,67)+
      (k===2?bubble(272,90,1.55):place(272,90,n===3?bubble(0,0,1.46):n===1?cheek(0,0,.88,f(2)):
        cheek(-12,-7,.7,f(2))+cheek(12,8,.68,f(4),36)))+
      track(1,z-1,4,27,179,135)+words(269,181,k===2?'无细胞背景':['单层轮廓','重叠区域','圆形干扰'][n-1],157,ivory),
      '区域 '+n+' · 焦面 '+z+'。'+['可见一个主要轮廓及核。','两个轮廓重叠，清晰部分随焦面不同而变化。','圆环边缘亮暗随焦面变化，不能直接算作细胞。'][n-1]+
      ['先与空白区比较。','标记当前需要核对的部位。','没有细胞也可能有圆环，提示气泡干扰。'][k]];
  }];
  const viewRange=()=>['放大同一幅虚拟图，比较视野能包含多少完整的格子。画面中心不变，格子横竖等距。用视野变化说明活动目标，把器材名称和观察结果分开。',[R('示意倍率',1,4,2,'倍'),C('读图',['原图','完整格','目标与用具'])],([t,k])=>{
    const draw=(x,y,n,mark)=>{
      const d=12*n;
      let count=0,art=scope(x,y,72,grass);
      for(let i=-5;i<=5;i++)for(let j=-5;j<=5;j++){
        const ax=x+i*d,ay=y+j*d,r=Math.hypot(i*d,j*d);
        if(r>64)continue;
        const ok=Math.hypot((abs(i)+.5)*d,(abs(j)+.5)*d)<66;
        if(ok)count++;
        if(ok||r+.2*d<64)art+=(ok?rect(ax-d*.45,ay-d*.45,.9*d,.9*d,mark?mint:paper,2,forest,.9):'')+
          dot(ax,ay,n*1.42,ok?violet:slate);
      }
      return [art,count];
    };
    const [a,p]=draw(92,91,1,k===1),[b,n]=draw(269,91,t,k===1);
    return [board(night)+a+b+track(0,t-1,3,30,180,123)+
      words(261,181,k===2?'目标 · 视野比较':t+' 倍，完整 '+n+' 格',175,paper),
      '示意 '+t+' 倍。原图有 '+p+' 个完整格，当前 '+n+' 个。'+['倍率改变会改变可见范围。','只数完整方格，边缘小点不计。','显微镜是器材，比较可见范围是本例学习目标。'][k]];
  }];
  register([
    ["biology.north-r358-activity-subject","从活动标题确认动物细胞图的对象","这一页以人口腔上皮细胞为例，配有活动分图。活动中的器材和活动所关注的生物材料属于不同栏目。第33页活动以口腔上皮细胞为观察对象，并提示气泡问题。配套题采用给定图注，不把画面中的所有轮廓当作细胞。",'cellDetail',0],
    ["biology.pep7u-outline-label-purpose","依据图名区分细胞简图与材料清单","学习目标包含用图画表现植物细胞的结构。",'cellDetail',1],
    ["biology.north-r358-hookes-cork","从胡克事迹中分开生卒年和观察年份","细胞发现史列出胡克生卒年，还记述了他观察软木的年份。胡克在1665年记述软木中的小室。资料里的生卒年用来说明人物生平。第41页记述胡克在1665年的软木观察。单份历史材料的观察对象有限，不能直接代表所有动植物。",'cork','小室'],
    ["biology.wet-mount-cover-and-artifacts","根据重叠和气泡排查临时装片","在已有的显微视野示意图中，重叠的轮廓并不一定属于同一层。圆形亮暗边缘和随焦面改变的外观能与空白区对照，帮助判断气泡。",'microscopeArchive','视野'],
    ["biology.pep7u-lab-goal-column","区分课堂活动的学习目的和所列物品","版面用两个小标题分写要掌握的能力和所需物品。第14页区分学习目的与材料用具。练习用预先给出的视野图比较条件和可见范围。",'viewRange','视野']
  ],{cellDetail,cork,microscopeArchive,viewRange});

  const lungs=(x,y,s=1,depth=.6,side=-1)=>place(x,y,
    repeat(2,i=>place(0,0,fade(i===side||side===-1?1:.58,
      place(0,0,path(i?'M11 8C14 -27 26 -25 39 -16Q62 4 65 43Q63 58 43 52C31 49 19 48 18 36Q8 30 11 8Z':
        'M-10 8C-12 -27 -29 -27 -41 -14Q-65 7 -65 43Q-64 58 -39 50L-15 45C-8 42 -10 24 -10 8Z',
        i?'#ee92a0':'#f1ac93',vessel,1.7)+
        path(i?'M28 -14Q44 0 48 19':'M-32 -14Q-50 3 -51 23','none','#ffdfcc',4)+
        stipple(i?37:-37,21,16,24,28,'#af3a5538',1.1),.88+.17*depth)+
      line(0,0,(i?1:-1)*30,18,'#6d575d',10)+line(0,0,(i?1:-1)*30,18,sand,6)+
      repeat(3,j=>{
        const u=(i?1:-1)*(j===0?43:j===1?49:33),v=[2,26,38][j];
        return line((i?1:-1)*29,18,u,v,'#8e4656',6)+line((i?1:-1)*29,18,u,v,ivory,3);
      }))))+line(0,-49,0,-2,ink,13)+line(0,-50,0,-1,peach,10)+
      repeat(7,j=>line(-4,-47+j*7,4,-47+j*7,rock,1.3)),s);
  const breathing=()=>['拖动瓶底弹性膜。先向下拉，观察内部空间和气球，再向上移，比较空气流动方向。可点选瓶身、管道或气球，看模型分别表示什么。气球大小仅示意，胸廓和膈肌比模型复杂。',[R('拉下程度',0,10,4,'格'),C('阶段',['下移过程','上移过程']),C('对应物',['气球','分叉管','弹性膜'],0)],([t,k,n])=>{
    const d=t/10,y=132+31*d,r=14+9*d,v=17+16*d,terminal=k?t===0:t===10,ar=(x,a,u,b)=>terminal?'':k?arrow(u,b,x,a,blue,2.5):arrow(x,a,u,b,blue,2.5);
    const p=i=>70+i*57;
    return [board(ice)+
      path('M68 41V19H128V41Q169 53 169 77V131H27V77Q27 53 68 41Z','#d8eef5',slate,2.7)+
      rect(65,16,66,15,rock,3)+
      tap(2,1,line(98,12,98,48,ink,13)+line(98,12,98,48,paper,9)+repeat(2,i=>line(98,47,p(i),66,ink,13)+line(98,47,p(i),66,paper,9)))+
      repeat(2,i=>tap(2,0,oval(p(i),61+v,r,v,'#f18b91',n===0?vessel:slate,2)+
        oval(p(i)-r*.27,61+v*.63,r*.31,v*.38,'#ffe1de')+ar(98,48,p(i),66)))+ar(98,7,98,38)+
      tap(2,2,path('M27 131Q98 '+(2*y-131)+' 169 131L168 133Q98 '+(2*y-121)+' 28 133Z',n===2?clay:teal,ink,1))+
      lungs(269,86,.95,d)+path('M205 '+(147+4*d)+'Q265 '+(94+d*54)+' 334 '+(147+d*4),'none',jade,4)+
      tag(272,18,['气球 → 肺','分叉管 → 气道','膜 → 膈肌'][n],160,navy,paper)+track(0,t,10,29,183,139)+
      words(267,181,terminal?'到达行程端点':k?'空气排出':'空气进入',152),
      '膜下移量 '+t+' 格，'+['气球表示肺。','管道表示气管与支气管。','瓶底的膜模拟膈肌。'][n]+
      (k?'膜上移，瓶内空间减小，气球缩小，模拟呼气。':'膜下移，瓶内空间增大，气球胀大，模拟吸气。')+(terminal?'已到行程端点，反向观察。':'')];
  }];
  const bronchi=()=>['沿气管向下追踪，在分叉点任选一条主支气管。切换到呼气，看箭头如何调转。图按人体面对读者绘制，左肺在画面右侧。一次只突出一路，实际两侧都可有气流。',[R('路径进度',0,6,3,'段'),C('支路',['人体右肺','人体左肺']),C('方向',['吸气','呼气'])],([n,k,h])=>{
    const points=[[174,46],[174,62],[174,78],[174,94],[174+(k?1:-1)*18,105],[174+(k?1:-1)*36,116],[174+(k?1:-1)*56,124]],
      p=h?[...points].reverse():points;
    return [head(h?'呼气 · 从两侧汇入气管':'吸气 · 从气管向两侧分支',ice)+lungs(174,94,1.1,.79,k)+
      repeat(6,i=>line(...p[i],...p[i+1],i<n?blue:slate,2,'3 3'))+arrow(...p[4],...p[5],blue,2.7)+
      repeat(7,i=>tap(0,i,dot(...p[i],i===n?7:3,i===n?gold:blue,paper)))+
      repeat(2,j=>tap(1,j,tag(57+j*246,75,j?'左肺':'右肺',82,j===k?navy:paper,j===k?paper:ink)))+track(0,n,6),
      '第 '+n+' 段，'+(k?'左肺':'右肺')+'支路。'+(h?'呼气方向。':'吸气方向。')+['气管上部','气管内','气管下段','主要分叉点','主支气管','肺内支气管','肺内分支'][h?6-n:n]+'。'];
  }];
  const noSmoke=(x,y,s=1)=>place(x,y,dot(0,0,38,paper,red,6)+rect(-22,-1,44,9,slate,1)+rect(9,-1,5,9,gold,1)+
    path('M-19 -6q-8 -4 0 -10t0 -10 M-10 -7q-6 -4 0 -9','none',slate,2.1)+line(-26,-26,26,26,red,6),s);
  const respEvidence=q=>['点选身体图或公共标志，追踪空气由气管向肺内的记录。切换图注、图上所见和任务要求，检查能否用一张图替代另一张。只读已有资料，不推断个人健康。',[C('图版',['呼吸通路','公共标志'],q),R('观察位置',1,3,2,'处'),C('记录',['图注','图中证据','任务要求'])],([i,t,h])=>{
    const p=[[90,60],[90,95],[121,115]],m=['气管','分叉','支气管'],symbols=['斜线','烟支图形','禁止圆圈'];
    return [split('图甲','图乙')+tap(0,0,fade(i?.62:1,lungs(90,95,.94))+
      (i?'':halo(...p[t-1],11)))+tap(0,1,fade(i?1:.61,noSmoke(269,96,1.25))+
      (i?halo(...[[247,74],[284,102],[316,93]][t-1],10):''))+
      tag(180,153,h===2?'核对任务':h===1?i?symbols[t-1]:m[t-1]:i?'禁烟标志':'呼吸通路',156,navy,paper)+track(1,t-1,2,60,184,240),
      (i?'图乙 · ':'图甲 · ')+(i?symbols[t-1]:m[t-1])+'。'+(h===2?i?'说明公共场所禁止吸烟的要求。':'查找气体移动经过的结构。':h===1?i?'由禁止符号和图形识别标志。':'可从图上追踪管道如何分支。':i?'图题属于公共标识。':'图题属于人体结构。')];
  }];
  const renalFile=()=>['打开肾的剖面图，追踪血液与尿液的不同去向。把功能图和医学史材料分开，按用途选择资料。本图只讲器官功能，不涉及诊疗或操作。',[C('档案',['结构与功能','医学史']),C('追踪',['流入的血液','流出的血液','尿液去向']),R('追踪位置',0,4,2,'段')],([h,k,n])=>{
    const routes=[[[221,64],[187,64],[156,73],[119,73],[87,63]],[[77,96],[111,88],[144,87],[183,84],[221,85]],[[87,122],[114,102],[141,105],[161,128],[169,155]]],
      labels=['肾动脉','肾静脉','输尿管'],p=routes[k],colors=[red,blue,ochre];
    return [head(h?'医学史 · 事件年代':'肾脏 · 结构与功能',ice)+path('M114 43C46 12 16 89 42 131Q65 166 101 154Q130 147 126 118Q103 99 126 77Q142 58 114 43Z','#c05666',vessel,2.3)+
      path('M107 56C52 27 31 102 54 128Q72 146 101 140Q110 129 101 115Q86 95 109 79Q119 69 107 56Z','#e78f88',peach,3)+
      repeat(4,i=>place(103,95,path('M-14 0L-39 -12Q-51 -3 -40 11Z','#9c3349',peach),1,-68+i*46))+
      path('M94 80Q99 107 76 111Q110 113 137 102L148 120L153 108Q140 90 124 89Z',sand,ochre)+
      repeat(3,i=>tap(1,i,repeat(4,j=>line(...routes[i][j],...routes[i][j+1],colors[i],i===k?8:5))+
        tag(289,60+i*38,labels[i],124,k===i?navy:paper,k===i?ivory:ink)))+
      arrow(...p[n===0?0:n-1],...p[n===0?1:n],paper,2)+dot(...p[n],6,gold,ink)+track(2,n,4),
      labels[k]+' · 第 '+n+' 段。'+(h?'医学史年份要查带日期的事件资料。结构图不能给移植史事定年。':
        ['血液经肾动脉进入肾。','血液经肾静脉流出。','肾形成的尿液经输尿管向膀胱输送。'][k])+'颜色仅作图例，各条线表示总体去向。'];
  }];
  register([
    ["science.respiratory-organs-and-lung-model","追踪呼吸路径并用模型解释吸气呼气","呼吸时空气经鼻、咽、喉、气管、支气管进入肺；食管是食物通道，不属于呼吸道。肺模型中拉橡皮膜使内部空间变大、空气进入气球，模拟吸气；放松使空间变小、气体排出，模拟呼气。",'breathing','肺模型'],
    ["science.r835.075","气管分出的两条支路","气管下面分出左、右两条主要的支气管，分别通向两侧的肺。呼气时，空气从两侧的肺沿这些通道往外走。",'bronchi','支气管'],
    ["biology.bnu-seven-lower-folio-138","区分禁烟标志与人体呼吸通路图","跨学科活动页把公共场所禁烟标志和呼吸知识并列。",'respEvidence',1],
    ["biology.bnu-seven-lower-folio-139","区分呼吸主题资料中的任务和证据","跨学科任务说明允许用文字和图表记录不同信息。",'respEvidence',0],
    ["biology.kidney-history-versus-concept","将器官功能说明与医学史事件分开归档","阅读材料既说明肾承担的任务，也提到器官移植史上的年份。",'renalFile','肾脏']
  ],{breathing,bronchi,respEvidence,renalFile});

  const leafBlade=(x,y,s=1,angle=0,tone=leaf)=>place(x,y,
    path('M0 1C-18 -12 -25 -30 0 -57C26 -32 16 -12 0 1Z',tone,forest,1.2)+
    path('M0 0Q-4 -24 0 -56Q21 -31 0 0Z','#144b4933')+
    repeat(4,i=>path('M'+(-11+i*.8)+' '+(-16-i*9)+'l'+(11-i*.8)+' 7 '+(11-i*.8)+' -7','none',ivory,.9))+
    line(0,4,0,-53,forest,1.3),s,angle);
  const flowerHead=(x,y,s=1,c=ivory)=>place(x,y,repeat(6,i=>place(0,0,oval(0,-11,6,10,c,clay,.7),1,60*i))+bead(0,0,6,gold,ochre),s);
  const sprig=(x,y,stage)=>place(x,y,
    line(0,3,0,-25-stage*12,forest,3)+
    repeat(stage,j=>leafBlade(0,-10-12*j,.59+j*.035,j%2?57:-52,j%2?leaf:leafGreen))+
    (stage===5?flowerHead(0,-99,.87,peach):leafBlade(0,-25-stage*12,.42,4,leafGreen)));
  const beetle=(x,y,s=1)=>place(x,y,repeat(3,j=>repeat(2,i=>place(0,0,
    path('M0 0L15 -5L21 1','none',ink,2.4),i?1:-1,39*j-39)))+
    oval(0,-17,10,7,ink)+path('M-3 -18L-10 -30M3 -18L10 -30','none',ink,1.6)+
    oval(0,0,14,19,orange,ink,1.8)+line(0,-17,0,18,ink,1)+
    repeat(4,j=>dot(6*(j%2?1:-1),Math.floor(j/2)*13-6,2.8,ink))+oval(-8,-11,3,5,'#fff8'),s);
  const materials=()=>['把两件器具的名称和用途分开。改变图中液面读数，再移动放大镜观察叶脉。图中读数只表示示意液体体积，不能把放大后的图像大小当成物体尺寸。',[R('液面',10,50,30,'mL',5),R('放大窗',1,3,2,'处'),C('查找',['名称','用途','读数'],1)],([n,t,h])=>{
    const y=138-1.8*n,labels=[['量筒','放大镜'],['量取体积','观察细节'],[n+' mL','无体积刻度']][h],x=229+21*t;
    return [board(ice)+rect(60,42,54,100,'#e4f6fa',1,ink,2)+rect(62,y,50,139-y,aqua,1)+
      path('M62 '+(y-2)+' Q87 '+(y+2)+' 112 '+(y-2),'none',blue,2)+rect(50,139,73,6,slate,2)+
      repeat(11,j=>line(61,138-j*9,j%2===0?82:72,138-j*9,ink,1.2)+(j%2?'':words(38,143-j*9,5*j,33,ink,12)))+
      drag(0,line(89,y,145,y,clay,1.8)+dot(145,y,8,gold,ink),-1.8,true)+
      leafBlade(251,145,1.88,3)+
      line(x+19,104,x+43,140,earth,9)+dot(x,83,33,'#ffffffbb',slate,5)+
      place(x,83,t===1?path('M-15 22L15 -22M4 -5L-13 -19','none',forest,3):t===2?path('M-2 -26V25M-22 -14L-2 -3L22 -15','none',forest,4):stipple(0,0,22,22,19,leafGreen,2.6))+
      tag(90,19,labels[0],154,navy,paper)+tag(269,19,labels[1],154,navy,paper)+
      track(1,t-1,2,209,177,115)+words(80,182,n+' mL',145),
      '量筒液面 '+n+' mL。放大窗第 '+t+' 处，'+['侧脉','主脉','叶面细节'][t-1]+'。'+['名称对应各自图形。','两种目的分别需要体积刻度和放大观察。','读数要保留单位，放大窗没有体积单位。'][h]];
  }];
  const taskFocus=()=>['两种任务放在同一幅画中。选择观察对象，沿引线核对一项外形特征，再展开局部。观察一张图不足以概括所有动植物的形态。',[C('任务',['植物形态','动物外形']),R('局部',1,3,2,'处'),C('视图',['整体','局部'],1)],([k,t,h])=>{
    const n=t-1,p=k?[[135,74],[115,87],[140,104]]:[[82,52],[61,88],[84,126]],names=k?['触角','足','鞘翅']:['花','叶片','茎'],
      zoom=k?[path('M-33 26Q0 0 -9 -40 M6 22L36 -32','none',ink,4),path('M-35 -26L0 18L39 -12','none',ink,8),oval(0,0,37,46,orange,ink,2)+dot(0,-10,11,ink)]:
        [flowerHead(0,0,2),leafBlade(0,41,1.42),line(0,-41,0,40,forest,14)+line(-4,-40,-4,39,leaf,4)];
    return [head(k?'动物外形任务':'植物形态任务',grass)+sprig(83,151,5)+beetle(138,95,.98)+
      repeat(3,i=>tap(1,i+1,dot(...p[i],12,'transparent')+(i===n?halo(...p[i],9):'')))+
      line(...p[n],212,97,ochre,1.5,'4 3')+scope(272,100,56,paper)+
      (h?place(272,100,zoom[n]):k?beetle(272,103,1.51):sprig(272,141,4))+
      track(1,t-1,2,34,181,121)+words(275,183,names[n],131),
      (k?'动物':'植物')+'第 '+t+' 处为'+names[n]+'，'+(h?'当前观察局部。':'整体图用于辨认对象。')+'依据问题所指对象归档。'];
  }];
  const slideArchive=()=>['阅读已绘制的玻片档案。横向切换材料呈现类型，纵向查保存标签。只知道一个维度时，另一个维度能确定吗？图形仅作分类图标。',[R('材料形式',1,3,2,'类'),C('保存标签',['未记载','临时','永久']),C('查阅',['材料栏','两栏合看'],1)],([t,k,h])=>{
    const titles=['装片','切片','涂片'],tags=['未记载','临时','永久'],samples=[
      ()=>leafBlade(0,30,1.1,0),()=>dot(0,0,33,lime,forest,2)+repeat(9,i=>dot(22*cos(40*i),22*sin(40*i),5,teal,forest,1))+
        dot(0,0,13,mint,forest),()=>repeat(17,i=>oval(31*cos(i*137)*Math.sqrt(i/17),31*sin(i*137)*Math.sqrt(i/17),6,4,peach,vessel,.8))];
    return [head('玻片档案 · 两个字段',ice)+rect(21,49,318,103,paper,6,sea,2)+rect(29,56,133,89,sky,3)+
      tag(95,80,titles[t-1],111,navy,paper)+tag(95,118,h?tags[k]:'保存栏收起',111,h?mint:fog)+
      repeat(3,i=>tap(0,i+1,fade(t===i+1?1:.32,place(193+56*i,100,samples[i](),t===i+1?.77:.49))))+
      track(0,t-1,2,193,179,112)+words(88,183,'保存 · '+tags[k],150),
      '第 '+t+' 类，'+titles[t-1]+'。保存栏设为“'+tags[k]+'”。'+(h?k?'两项按各自图签分别记录。':'缺少期限证据，保留未记载。':'只看材料形式不能判定保存期限。')];
  }];
  const reproductionIndex=()=>['翻动索引指向的正文，把两个英文术语放到同一页并排查证。向前拖动记录，核对是否出现配子结合。图中圆点是概念符号，不示范实验操作。',[C('词条',['有性生殖','无性生殖']),R('页码',51,55,53,'页'),R('记录进度',1,3,2,'段')],([k,t,q])=>{
    const names=['sexual reproduction','asexual reproduction'],on=t===53;
    const sketch=(x,v)=>v?dot(x-15,95,16,teal,ink)+(q>1?dot(x+(q===3?36:3),83,9,leaf,ink):'')+(q===3?arrow(x+6,87,x+23,87):''):
      (q===3?bead(x,94,20,plum):bead(x-(q===2?13:27),94,12,rose)+bead(x+(q===2?13:27),94,12,blue));
    return [head('索引所在页 131 · 翻至第 '+t+' 页',snow)+repeat(2,j=>{
      const x=90+180*j;
      return tap(0,j,rect(x-79,43,158,111,k===j?mint:paper,8,sea,1)+words(x,65,j?'无性生殖':'有性生殖',131)+
        (on?sketch(x,j):words(x,97,'请查指向页',132))+
        words(x,141,names[j],144,navy,13));
    })+track(1,t-51,4),
      names[k]+'，记录 '+q+'。第 '+t+' 页'+(on?'是索引指向的共同正文页。'+(k?'右图无配子结合。':q<3?'继续追踪两种配子。':'左图表现配子结合。'):'非本页索引所指。')+'同页出现不表示分类相同。'];
  }];
  const growthLog=()=>['同一株植物的五期练习图。选择截止时点，把成果照与过程记录对照，再看每期是否附人员记录。分工记录和生长状态需要分别举证。',[R('观察截至',1,5,4,'期'),C('图层',['末次照片','连续记录'],1),C('分工栏',['未附','显示'])],([n,k,h])=>{
    const who=['甲','乙','丙','甲乙','乙丙'];
    return [head('植物项目 · 过程与成果',grass)+repeat(5,j=>{
      const x=37+71*j,on=j<n&&(k||j===n-1);
      return tap(0,j+1,rect(x-31,43,62,112,on?paper:fog,5)+
        (on?place(x,124,sprig(0,0,j+1),.6)+words(x,147,h?who[j]:'第 '+(j+1)+' 期',54,ink,12):words(x,106,'…',51)));
    })+track(0,n-1,4,37,179,284),
      '第 '+n+' 期，'+(k?'可查 '+n+' 份连续记录。':'单份照片只显示这一时点。')+(h?'当前期记录人 '+who[n-1]+'。':'缺少分工信息，不能由植物长势推断谁参与了项目。')];
  }];
  register([
    ["biology.north-r358-tool-table","把器具的名称与用途分栏记录","本页用图版提出器具叫什么和有什么用途两个问题。名称回答“叫什么”，用途回答“用来做什么”，两个问题需要不同信息。第52页要求辨认实验用具并说明用途。图中的放大镜和量筒分别适合观察细节和量取液体体积。",'materials','器具'],
    ["biology.pep7u-second-unit-task-group","按观察对象整理第二单元的学习任务","任务栏同时列出植物形态和动物外形等方面的问题。",'taskFocus','对象'],
    ["biology.pep7u-specimen-label-axes","分开记录玻片的材料类别和保存时间说明","介绍玻片标本的文字使用了不同的分类角度。第18页分别介绍装片、切片、涂片以及保存时间。材料类型与保存期限是不同维度。",'slideArchive','标签'],
    ["biology.suke-r356-bilingual-term-locator","用中英文名词索引定位术语所在的正文页","附录末页按中文、英文和页码列出部分生物学名词。索引中的第三栏指向正文页。索引本身的页脚数字只说明索引印在何处。第131页索引将有性和无性生殖都指向第53页。页码相同仅说明查阅位置相近，分类依据是有无配子结合。",'reproductionIndex','术语'],
    ["biology.north-r358-reflection-evidence","在植物项目反思中分别列出过程证据和成果","实践活动末页要求交流合作经历，回顾过程与结果并反思改进。最后一张成果照只能展示一个时点。说明过程和合作还需要日期记录、分工或修改痕迹。",'growthLog','项目']
  ],{materials,taskFocus,slideArchive,reproductionIndex,growthLog});

  const riceStalk=(x,y,s=1,r=0)=>place(x,y,
    path('M-16 4Q-19 -46 12 -68Q30 -80 41 -62','none',forest,2.1)+
    path('M-15 2Q-46 -25 -36 -49Q-23 -25 -15 2M-16 -9Q-3 -52 16 -40Q-5 -33 -16 -9','none',forest,2)+
    repeat(5,i=>place(7+7*i,-62-10*sin(45*i),line(0,0,2,26,ochre,1.2)+
      repeat(5,j=>place(j%2?-1:4,5+5*j,oval(0,0,2.2,4.8,gold,ochre,.55),.89,j%2?-36:42)),1,-9*i)),s,r);
  const riceArea=()=>['给人物小传的年份与田块统计分栏。人物名签只标生卒年。另给两组模拟收获量，在相同条件的假设下改变乙的面积，比较总量和每亩产量。',[R('乙田面积',4,16,10,'亩'),C('档案',['人物生平','总产量','亩产量'],2),R('乙收获',2400,9600,5600,'kg',200)],([a,k,n])=>{
    const u=7200/12,v=n/a,vv=[k===1?7200:u,k===1?n:v],gap=vv[1]-vv[0];
    return [head(k?'试验田 · 同地同期假设':'袁隆平 · 人物资料',grass)+repeat(2,i=>{
      const x=91+178*i;
      return rect(x-76,44,152,111,ivory,9)+riceStalk(x-36,107,.71)+
        words(x+28,74,k?(i?a:12)+' 亩':i?'2021 年':'1930 年',78)+
        words(x+28,99,k?(i?n:7200)+' kg':i?'逝世':'出生',81)+
        (k?bar(x-59,112,118,vv[i],Math.max(...vv),i?teal:ochre,fog,11)+
          words(x,144,label(i)+' '+fmt(vv[i],1)+(k===1?' kg':' kg/亩'),140):tag(x,129,'生平资料',130,peach));
    })+track(0,a-4,12),
      '乙田 '+a+' 亩，收获 '+n+' kg。'+(k?(k===1?'总量':'每亩产量')+'比较，'+(gap===0?'两田相同。':gap>0?'乙较大。':'甲较大。')+'扩大面积可能提高总量，仍需比较单产。':'人物生卒年份不能替代具体水稻研究的记录日期。')];
  }];
  const riceVision=()=>['把已经开展的杂交水稻研究、未来愿望和某地覆盖情况放在一起看。点选地区种植格子，在假设区域里调节已种面积。每格面积相等，结果不能外推全球。',[R('水稻地块',10,28,18,'块'),R('拟计杂交稻',0,28,11,'块'),C('阅读栏',['研究','愿望','实施比例'],2)],([a,b,k])=>{
    const n=Math.min(a,b),p=fmt(n/a*100,1);
    return [head(['杂交水稻研究','面向未来的愿望','模拟当地覆盖率'][k],grass)+repeat(28,j=>{
      const x=18+j%7*31,y=49+27*Math.floor(j/7);
      return tap(1,j+1,rect(x,y,26,22,j>=a?fog:j<n?teal:sand,3,ivory)+
        (j<a?repeat(3,t=>line(x+5+t*7,y+17,x+10+t*7,y+5,ivory,1.3)):''));
    })+riceStalk(291,128,.94)+tag(287,143,p+'%',101)+track(1,b,28),
      '稻田 '+a+' 块，设前 '+b+' 格计入，实际 '+n+' 块，'+p+'%。'+['研究贡献需有成果记录。','愿望不等于已经实现的覆盖率。','分母是同期当地全部水稻种植面积。'][k]];
  }];
  const eventYear=()=>['把人物名签的起止年份贴在时间尺两端，再拖动研究事件标记。比较“发生在生平范围内”和“与有日期的研究记录一致”两种证据。研究只按书中文字定位。',[R('移动年份',1725,1810,1760,'年'),C('材料',['生平名签','1771 年记录'])],([t,k])=>{
    const x=v=>29+302*(v-1725)/85;
    return [head('普里斯特利 · 植物与空气研究',grass)+sprig(252,123,3)+
      tag(92,65,'1733—1804',141,k?paper:mint)+tag(92,101,k?'1771 年研究':'核对生平',141,k?mint:paper)+
      line(x(1733),143,x(1804),143,teal,9)+line(x(1771),k?120:139,x(1771),152,k?clay:slate,k?4:1)+
      dot(x(t),143,7,gold,navy)+track(0,t-1725,85),
      t+' 年。'+(t<1733?'早于出生年。':t>1804?'晚于逝世年。':'在人生起止年范围内。')+(k?t===1771?'与教材所述研究年一致。':'相差 '+abs(1771-t)+' 年。':'范围相合仍需核对研究资料。')];
  }];
  const hgp=q=>['点英文单词查看简称来源，再滑动项目记录。对比提出项目、草图、宣布阶段性成果和后续更完整序列。横向只表示先后，图示文档数量不代表测序比例。',[C('索引词',['Human','Genome','Project'],q?1:2),R('项目档案',1,4,q?2:1,'页'),C('检索',['简称','进度','范围'],q?1:0)],([i,n,k])=>{
    const title=['Human','Genome','Project'],years=[1990,2000,2003,2022],events=['计划启动','草图公布','宣布测序成果','更完整序列发表'];
    return [head('HGP · 人类基因组计划',ice)+repeat(3,j=>tap(0,j,tag(62+j*118,58,title[j],109,j===i?ocean:paper,j===i?paper:ink)+
      words(62+j*118,90,title[j][0],46,j===i?rose:slate,18)))+
      repeat(4,j=>{
        const x=51+86*j;
        return tap(1,j+1,rect(x-36,101,72,32,j<n?j===n-1?gold:mint:fog,6)+words(x,122,years[j],68));
      })+words(181,154,[title[i][0]+' 来自 '+title[i],events[n-1],'国际合作 · 逐期注明成果范围'][k],293)+track(1,n-1,3,51,181,258),
      title[i]+' → '+title[i][0]+'，'+years[n-1]+' 年 · '+events[n-1]+'。'+['简称指项目名称。','同一项目各个里程碑应分期记录。','一项成果并不代表研究已经终结。'][k]];
  }];
  const creditTeam=()=>['在“长期经历”和“同事讨论”两组线索之间切换。沿着一份模拟共研记录逐条展开，比较共同署名和独立经历可以支持的判断。人物符号仅表示参与关系。',[R('展开记录',1,3,2,'项'),C('关注',['林巧稚','共同讨论']),C('范围',['个人经历','团队工作'])],([n,k,h])=>{
    const docs=['长期从事妇产科工作','同事参与','共同讨论问题'];
    return [head('人物贡献 · 记录范围',snow)+repeat(3,j=>fade(j===0||n>1?1:.23,
      (j?line(80,88,80+99*j,88,h?teal:slate,2,'4 4'):'')+person(80+99*j,102,j?slate:teal,1.3)))+
      rect(k?34:52,44,k?285:57,68,'none',7,clay,2)+tag(180,138,docs[n-1]+(h?' · 团队':' · 个人'),282)+track(0,n-1,2),
      '已展开 '+n+' 项，关注'+(k?'共同讨论。':'林巧稚个人。')+(h?n===3?'讨论记录能支持协作，不能全归一个人。':'还要补查共同讨论的具体场景。':'个人长期经历与某次协作要分开记述。')];
  }];
  const sourceSteps=(title,terms,roles,focus,q)=>['翻动有先后关系的证据层。选择想说明的结论，再核对记录时间和资料用途。“待查”只表示这份档案不够，不能推断事件从未发生。',[R('档案阶段',1,3,q,'项'),C('核实',roles),C('说明',['本次记录','三项对照'])],([n,i,h])=>{
    const x=j=>62+119*j;
    return [head(title,ice)+
      repeat(3,j=>tap(0,j+1,fade(h||j===n-1?1:.52,rect(x(j)-53,48,107,63,paper,5,slate)+
        rect(x(j)-47,40,66,18,j===n-1?gold:mint,3)+words(x(j),77,terms[j],98)+line(x(j)-39,89,x(j)+37,89,sea,2)+line(x(j)-39,98,x(j)+12,98,sea,2))))+
      line(x(i),124,x(n-1),108,i===n-1?teal:rose,2.8)+
      repeat(3,j=>tap(1,j,tag(x(j),139,roles[j],112,j===i?ocean:paper,j===i?paper:ink)))+
      track(0,n-1,2,62,180,238),
      terms[n-1]+'，要核实'+roles[i]+'。'+(n===i+1?focus[i]+'。':'请核对另一层材料。')+(h?'合看时应查 '+terms[i]+'。':'单独一条只支持自身记录。')];
  }];
  const storyDates=()=>['1974 年故事里的事件晚些才被写下，文章也可能再次转载。调节两次假设的时间差，识别叙事起点、成文和转载三种日期。',[R('相隔几年写下',1,25,12,'年'),R('成文后转载',1,24,7,'年'),C('强调',['事件','成文','转载'])],([a,b,k])=>{
    const dates=[1974,1974+a,1974+a+b],x=i=>39+282*(dates[i]-1974)/49;
    return [head('故事时间 · 后两项为练习',snow)+line(39,140,321,140,slate)+
      repeat(3,i=>{
        const u=62+118*i;
        return line(u,102,x(i),140,i===k?clay:slate,2)+tap(2,i,dot(x(i),140,5,i===k?clay:teal)+
          tag(u,60,['事件','成文','转载'][i],107,i===k?ocean:mint,i===k?paper:ink)+words(u,98,dates[i]+' 年',99));
      })+track(0,a-1,24),
      '事件 '+dates[0]+' 年，写下于 '+dates[1]+' 年，转载于 '+dates[2]+' 年。当前为'+['事件','写作','转载'][k]+'记录，距事件 '+(dates[k]-1974)+' 年。'];
  }];
  register([
    ["biology.jishao-r357-career-not-birth","在袁隆平事迹中区分生卒年与研究事件","人物阅读介绍袁隆平的生卒年与杂交水稻研究。姓名旁的起止年份通常标示生卒年，科研事件的日期要回到具体叙述确认。第42页介绍袁隆平与杂交水稻。人物生卒年用于定位生平，比较品种产量还需明确田间条件及单位面积产量。",'riceArea','产量'],
    ["biology.pep8l-rice-dream-event","区别科学家已经完成的工作与未来愿望","介绍袁隆平的文字同时叙述科研经历和长远愿望。第50页区分袁隆平的研究贡献和未来愿望。核实某一地区的实际应用范围需另查统计资料。",'riceVision','愿望'],
    ["biology.north-r358-event-year","把植物与空气关系的研究年份放回人物年表","科学史材料在普里斯特利的姓名旁列出生卒年，并叙述1771年的研究。研究发生的年份可以放进科学史年表，姓名旁的生卒年不能直接替代它。",'eventYear','生平'],
    ["biology.jishao-r357-project-initials","从英文全称读懂人类基因组计划的项目简称","阅读材料把人类基因组计划的英文全称、简称及参与国家写在一起。HGP取自Human Genome Project三个词的首字母，在这篇阅读材料里指国际合作的研究计划。第23页区分项目启动、测序工作宣布完成和后来更完整的序列发表。项目简称不能替代说明成果范围的资料。",'hgp',0],
    ["biology.pep8l-genome-timeline-stage","在科学史年表中区分计划启动与阶段成果","资料将一项国际合作计划的起点与草图公布时间分别记载。第37页分别记述1990年计划启动、2000年草图公布和后续研究进展。图表需注明每项成果涵盖的对象。",'hgp',1],
    ["biology.biography-team-evidence","从科学家故事中辨别个人经历和团队协作","林巧稚的故事同时叙述她长期从业的经历和同事间共同讨论的场景。第63页将林巧稚的个人经历与具体工作联系起来。评价贡献需保留原文中有关合作与统计范围的信息。",'creditTeam','合作'],
    ["biology.materia-medica-biography","用传记材料追踪李时珍提出问题的过程","阅读人物故事时，把发现的问题、查访的经历与著作成果放在对应的时间位置。",'sourceSteps','李时珍的研究问题',['旧书记载','查访记录','著作'],['发现问题','研究经历','整理成果'],['旧书有不一致处','追踪查访经过','后人评价另列'],2],
    ["biology.pep7u-discovery-date-column","为科学史年份匹配准确的事件","史料记录了一次发现的年份，又叙述后来的发展。第108页介绍青霉素的发现史。练习仅核对历史事件与文字证据的对应关系。",'sourceSteps','青霉素发现史',['1928年观察','后续研究','应用资料'],['发现','发展','推广'],['弗莱明观察记录','研究时间另查','推广年份另查'],1],
    ["biology.science-profile-event-timeline","根据人物资料区分研究经历和后来获得的荣誉","科学家故事交代王振义的研究经历，还列出小行星命名与受勋的年份。第110页介绍王振义的研究经历和贡献。获奖记录可以说明荣誉归属，不能代替原始研究记录。",'sourceSteps','王振义的科研与荣誉',['研究记录','2011年命名','受勋材料'],['研究经历','小行星命名','荣誉'],['研究需要成果档案','核实王振义星命名','另查受勋日期'],2],
    ["biology.suke-r356-date-of-reported-incident","在科学史故事里给年份配回具体事件","拓展阅读以一九七四年的一则故事引出科学人物与社会生活的联系。回顾性文章可以记述多年前的事，事件时间、写作时间和教材出版时间要分别标明。第38页的科学史故事以1974年的事件开篇。练习只评价模拟沟通能否准确表达地点与观察情况。",'storyDates','事件'],
    ["biology.suke-r356-people-and-achievement-card","从人物材料中提取与贡献直接有关的事例","科学与社会栏目介绍顾方舟的经历和他在我国脊髓灰质炎防治工作中的贡献。出生年份、职业、研究成果分别回答不同问题。介绍科学贡献应优先选用人物实际参与的工作及成果。第11页介绍顾方舟与脊髓灰质炎疫苗糖丸。人物贡献需要具体材料支持，人物介绍不能替代群体统计。",'sourceSteps','顾方舟的贡献与统计',['人物经历','科研档案','地区资料'],['职业','科研贡献','人群变化'],['个人经历属于人物资料','成果需对应实际工作','需同期同范围统计'],2]
  ],{riceArea,riceVision,eventYear,hgp,creditTeam,sourceSteps,storyDates});

  // Atom counters use fixed formulas. A diagram with an imbalance is a draft
  // to audit, never a claim that the missing atoms were destroyed.
  const commonFactor=(a,b)=>b?commonFactor(b,a%b):a;
  const atomH=(x,y,s=1)=>bead(x,y,7*s,ice,blue);
  const atomO=(x,y,s=1)=>bead(x,y,10*s,'#ef8076',vessel);
  const molecular=(x,y,formula,s=1,tagged=false)=>place(x,y,
    (formula==='H₂O'?line(0,0,-11,10,slate,3)+line(0,0,11,10,slate,3)+atomO(0,0)+atomH(-11,10)+atomH(11,10):
     formula==='H₂'?atomH(-6,0)+atomH(6,0):
     formula==='O₂'?atomO(-9,0)+atomO(9,0):
      line(-9,0,-16,-12,slate,3)+line(9,0,16,12,slate,3)+atomO(-9,0)+atomO(9,0)+atomH(-16,-12)+atomH(16,12))+
      (tagged?oval(0,2,26,23,'none',gold,2.5):''),s);
  const multiples=q=>['两侧方格分组，方格内的点都代表同一种原子。拖动每侧组数，寻找总数相同的位置。换每组含量后，再查最小正整数解。这一栏相等只说明该元素已对齐。',[C('每组原子数',['左2 右3','左3 右4','左4 右6'],q),R('左侧 a',1,8,3,'组'),R('右侧 b',1,8,3,'组'),C('查看',['计数','系数关系'],q?0:1)],([i,a,b,k])=>{
    const [l,r]=[[2,3],[3,4],[4,6]][i],u=l*a,v=r*b,g=commonFactor(l,r),min=l*r/g;
    return [head(k?l+'a ＝ '+r+'b · 待核对':'左 '+u+' 个 · 右 '+v+' 个',ice)+
      repeat(2,j=>{
        const n=j?b:a,val=j?r:l,y=44+j*51;
        return repeat(8,z=>{
          const x=17+41*z;
          return tap(j+1,z+1,rect(x,y,37,42,z<n?j?mint:sky:paper,6,sea)+
            (z<n?repeat(val,m=>bead(x+8+(m%3)*10,y+(val>3?14:21)+Math.floor(m/3)*14,4.4,teal,petrol)):''));
        });
      })+tag(180,161,u===v?u===min?'相等且已最小':'相等，可继续约简':'相差 '+abs(u-v)+' 个',212,u===v?mint:peach)+
      words(180,191,'a ＝ '+a+'　　　b ＝ '+b,265),
      '左 '+l+' × '+a+' ＝ '+u+'，右 '+r+' × '+b+' ＝ '+v+'。'+(k?'检查 '+l+'a ＝ '+r+'b。':'每格各为一组。')+(u===v?'本元素已守恒，最小共同数为 '+min+'，两侧各取 '+(min/l)+' 和 '+(min/r)+' 组。':'改变组数使两侧计数相等，不能拆散每组。')];
  }];
  const coefficients=q=>['使用水分解的计数模型。只改每种分子的份数，逐项核对氢、氧，再试把三个系数同除。数字不守恒时只是待纠正的草图。反应条件与气体标记在本图中省略。',[R('H₂O 份数',1,8,q?6:4,'份'),R('H₂ 份数',1,8,q?6:3,'份'),R('O₂ 份数',1,4,q?3:2,'份'),C('核对',['氢','氧','最简比'],q?2:0)],([a,b,c,k])=>{
    const vals=[a,b,c],g=commonFactor(commonFactor(a,b),c),h=2*a===2*b,o=a===2*c,ok=h&&o,
      reduced=vals.map(x=>x/g),annot=k===0?'氢 '+2*a+' 与 '+2*b:k===1?'氧 '+a+' 与 '+2*c:ok?'同除 '+g+' 得 '+reduced.join('∶'):'先逐种守恒';
    return [head(a+'H₂O → '+b+'H₂ ＋ '+c+'O₂',ice)+repeat(3,j=>{
      const f=['H₂O','H₂','O₂'][j],x=61+119*j,max=j===2?4:8;
      return rect(x-54,45,108,88,paper,7,sea)+repeat(max,t=>{
        const u=x-35+(t%4)*23.5,v=68+35*Math.floor(t/4);
        return tap(j,t+1,(t<vals[j]?molecular(u,v,f,.54):dot(u,v,4,fog))+
          rect(u-11,v-14,22,28,'transparent',1));
      })+tag(x,143,f+' × '+vals[j],101,[sky,mint,peach][j]);
    })+tag(181,181,annot,275,ok?mint:peach),
      '系数 '+vals.join('∶')+'。'+annot+'。'+(ok?g===1?'两种原子都守恒，且本组已最简。':'计数已守恒，全部系数还可同除 '+g+'。':(h?'':'氢未守恒。')+(o?'':'氧未守恒。')+'约简不能纠正元素数目不等。')];
  }];
  const inventoryAudit=()=>['核查一个重排模型，原图有 8 个蓝球和 6 个橙球。调整转绘后的两种球数。只比较总数和逐种核对，哪种检查能找出画错颜色的球？',[R('转绘蓝球',0,12,7,'个'),R('转绘橙球',0,12,7,'个'),C('核对',['仅总数','逐种查'],1)],([a,b,k])=>{
    const s=a+b,delta=(m,t)=>m===t?'相同':(m<t?'少 ':'多 ')+abs(m-t)+' 个';
    return [head(k?'颜色代表原子种类':'总球数比较',ice)+repeat(2,i=>{
      const x=91+178*i,counts=i?[a,b]:[8,6];
      return rect(x-82,43,164,111,paper,7)+repeat(2,j=>repeat(12,z=>{
        const xx=x-60+24*(z%6),y=59+51*j+21*Math.floor(z/6);
        return (z<counts[j]?bead(xx,y,8,k?j?orange:blue:teal):dot(xx,y,4,fog))+(i?tap(j,z+1,dot(xx,y,11,'transparent')):'');
      }))+words(x,175,(i?'转绘 ':'原图 ')+(k?counts.join(' / '):sum(counts)+' 个'),145);
    }),
      '转绘蓝 '+a+'、橙 '+b+'。'+(k?'蓝球'+delta(a,8)+'，橙球'+delta(b,6)+'。':'总球数'+delta(s,14)+'。')+
      (a===8&&b===6?'逐种核对均相等。':s===14?'总数相同仍可能存在逐种计数错误。':'需修正转绘，各种原子总数都要保持。')];
  }];
  const hydrogenRatios=q=>['核对一组纸上记录。假定只有纯水分解，读数按相同温度和压强取值。切换产物鉴定资料，再改变氢气记录损失量，观察体积比。这里不设置真实制气操作。',[R('氧气理论体积',5,25,15,'mL'),R('氢气损失比例',0,100,q?0:20,'%',5),C('鉴定资料',['未附','已附'],q?0:1),C('展示',['体积','元素来源'],q?1:0)],([a,b,k,h])=>{
    const actual=fmt(2*a*(1-b/100),3),ratio=fmt(actual/a,3),names=k?['H₂','O₂']:['甲','乙'];
    return [head(h?'纯水 · 产物身份':'同温同压 · 体积记录',ice)+repeat(2,i=>{
      const x=91+178*i,t=i?a:actual;
      return rect(x-68,43,136,112,paper,9)+
        rect(x-49,53,37,90,ice,3,sea)+rect(x-48,142-t*1.76,35,t*1.76,i?'#eda39c':water,1)+
        repeat(6,j=>line(x-48,142-17.6*j,x-38,142-17.6*j,slate,1.4))+
        (!i?line(x-56,142-a*3.52,x-4,142-a*3.52,rose,2,'4 3'):'')+
        words(x+26,65,names[i],69)+
        (h?k?molecular(x+25,95,names[i],.89):words(x+25,99,'?',45,earth,19):words(x+26,100,'mL',55,slate))+
        words(x+25,132,t+' mL',78);
    })+tag(180,179,'甲∶乙 ＝ '+ratio+'∶1',262,k?mint:peach),
      '甲理论 '+(2*a)+' mL，损失 '+b+'% 后为 '+actual+' mL，乙 '+a+' mL。'+(h?k?'鉴定记录确认氢气和氧气，可追溯水中的氢、氧元素。':'仅凭气体体积不能确定产物身份。':(k?'氢气和氧气':'甲和乙')+'记录体积比 '+ratio+'∶1。')+'体积比不能直接当作质量比。'];
  }];
  const waterStock=q=>['蓝白小球代表氢，红色大球代表氧。'+(q?'改变两种原子的可用数量，按固定组成把它们组合成水分子。余球保留在清单中。':'每份图示包含两个水分子，比较重排前后的氢原子、氧原子和分子个数。')+'图只做组成核算，不描绘反应路径。',q?[R('氢原子',1,16,11,'个'),R('氧原子',1,8,7,'个'),C('查看',['原子清单','组装水分子'],1)]:[R('图示份数',1,4,3,'份'),C('图示',['分解前','分解后']),C('计数',['原子','分子'])],([a,b,k])=>{
    const h=q?a:4*a,o=q?b:2*a,n=Math.min(Math.floor(h/2),o),restH=h-2*n,restO=o-n;
    const allAtoms=repeat(h,j=>atomH(39+(j%8)*39,66+24*Math.floor(j/8),.98))+repeat(o,j=>atomO(39+j*39,127,.94));
    const waterMolecules=repeat(n,j=>molecular(58+80*(j%4),65+48*Math.floor(j/4),'H₂O',1.04));
    const parts=repeat(n,j=>molecular(31+42*j,70,'H₂',.94))+repeat(Math.floor(n/2),j=>molecular(57+82*j,120,'O₂',1.08));
    return [head(q?'给定的氢、氧原子':(k?'分子个数':'原子个数')+' · '+(b?'分解后':'分解前'),ice)+
      (q?k?waterMolecules:allAtoms:b?parts:waterMolecules)+tag(179,150,q?k?'水 '+n+' · 余氢 '+restH+' · 余氧 '+restO:'氢 '+h+' · 氧 '+o:
        k?'分子合计 '+(b?3*a:2*a):'原子合计 '+(h+o),270,mint)+track(0,a-1,q?15:3),
      '氢 '+h+' 个，氧 '+o+' 个。'+(q?(k?'可组装 '+n+' 个水分子，余氢 '+restH+' 个、余氧 '+restO+' 个。':'一个水分子需要两个氢和一个氧。'):
        (b?'分解后。':'分解前。')+(k?'分子总数由 '+(2*a)+' 变为 '+3*a+'。':'两侧原子总数都是 '+(h+o)+'，分种计数也相同。'))];
  }];
  const oxygenTrace=()=>['对读给定方程式和粒子清单。拖动标记追踪氧原子在纸面重排前后落在哪一组，再点箭头上方识别催化剂所处的位置。编号只代表一种记账方式。',[R('氧原子编号',1,4,3,'号'),C('检查',['反应物','生成物','箭头上方'],1),C('计数范围',['分子数','氧原子数'],1)],([n,k,h])=>{
    const a=[[50,73],[69,73],[50,126],[69,126]],b=[[221,72],[221,120],[297,94],[316,94]],
      names=['反应物中','生成物中','箭头上方'],advice=['四个氧都可追溯到过氧化氢。','水中两个氧，氧气中两个氧。','催化剂是反应条件，不在净反应的物料两侧重复计数。'];
    return [head('2H₂O₂ → 2H₂O ＋ O₂',ice)+
      molecular(60,73,'H₂O₂')+molecular(60,126,'H₂O₂')+molecular(221,72,'H₂O')+molecular(221,120,'H₂O')+molecular(307,94,'O₂')+
      arrow(108,91,175,91,slate,3)+tap(1,2,tag(140,62,'催化剂',83,k===2?gold:paper))+
      line(...a[n-1],...b[n-1],rose,1.7,'4 4')+repeat(4,i=>tap(0,i+1,dot(...a[i],10,'transparent')+dot(...b[i],10,'transparent')+
        (n===i+1?halo(...a[i],11)+halo(...b[i],11):'')))+
      tag(178,149,k===2?'箭头上方':h?'氧原子 4 → 4':'分子 2 → 3',174,k===0?peach:mint)+track(0,n-1,3),
      n+' 号氧球分到'+(n<3?'水':'氧气')+'。'+names[k]+'，'+advice[k]+(h?'氧原子总数不变。':'分子总数可以变化。')];
  }];
  register([
    ["chemistry.beijing-nine-upper-bj-algebra","将原子守恒条件写成系数等式","待定系数代表对应的粒子数份额。对每种原子写出两侧总数相等的式子，可以找出系数间的约束。",'multiples',0],
    ["chemistry.beijing-nine-upper-coefficient-audit","先检查逐类原子守恒再约简方程式系数","保留各物质的化学式，只调整式前系数。逐种元素核对反应前后原子总数，再将所有系数同除以它们的最大公因数。",'coefficients',0],
    ["chemistry.explain-water-composition-from-product-identities-and-conditions-of-volume-inference","从产物身份和体积关系理解电解水的组成证据","水分解产生氢气和氧气，说明水由氢、氧元素组成。两种气体在相同温度和压强下的理论体积比约为 2∶1，若氢气有损失，测得的比值会偏小。",'hydrogenRatios',0],
    ["chemistry.hujiao-nine-upper-folio-126","从原子守恒检查模型漏画","变化中原子种类和数目不变解释质量守恒。",'inventoryAudit','转绘'],
    ["chemistry.hujiao-nine-upper-folio-129","用公倍数核对配平系数","方程式的书写方法要求每种原子两边等量。",'multiples',1],
    ["chemistry.hujiao-nine-upper-folio-130","查配平后的系数能否约简","方程式核查既看化学式也看各项系数。",'coefficients',1],
    ["chemistry.hujiao-nine-upper-folio-60","用产物元素清单判断水的组成","水的组成证据来自对变化前后元素的追踪。",'hydrogenRatios',1],
    ["chemistry.hujiao-nine-upper-folio-84","比较水分解示意中的原子总数","水变化的模型对比分子改变和原子重新组合。",'waterStock',0],
    ["chemistry.hujiao-nine-upper-folio-85","用原子重组解释模型变化","原子尺度和重组示意说明分子由原子构成。",'waterStock',1],
    ["chemistry.read-oxygen-generation-equations-by-identifying-oxygen-sources-and-catalyst-roles","从给定反应式追踪制取氧气时氧元素的来源","利用含氧物质的分解可以在实验室得到氧气。例如给定式 2H₂O₂→2H₂O＋O₂ 表示过氧化氢分解成水和氧气。在给定的催化反应里，标在箭头处的催化剂表示改变速率的条件。追踪氧元素要核对反应前后的物质计数。",'oxygenTrace','氧']
  ],{multiples,coefficients,hydrogenRatios,inventoryAudit,waterStock,oxygenTrace});

  // Match the evidence for three real contributions. Generated layout,
  // estimates and exercises are kept separate from documentary facts.
  const factory=(x,y,s=1)=>place(x,y,
    rect(-21,-23,12,22,earth,1)+rect(5,-27,10,30,slate,1)+
    path('M-31 20V-8L-10 -17V-8L10 -17V-8L32 -17V20Z',clay,earth)+
    repeat(4,j=>rect(j*15-27,-1,8,11,mint,1)),s);
  const paperPage=(x,y,title,k=0,current=true)=>place(x,y,
    path('M-49 -34H30L49 -15V33H-49Z',current?paper:snow,current?ocean:sea,current?1.8:.8)+
    path('M30 -33V-15H48Z',current?water:fog)+
    repeat(2,j=>line(-36,-21+8*j,18-14*j,-21+8*j,k===1?teal:sea,2.3))+
    (k===0?rect(-40,-5,80,25,ice,3):k===1?rect(-40,-5,80,25,mint,3):line(-33,19,34,19,clay,2))+
    words(0,12,title,81,current?ink:slate));
  const chemists=q=>['把展签接到资料对应的实物上，再点选贡献的用途。横向滑动会改写展签，资料会随人物切换。另试缺少记录的“独自完成”署名，找到需要补查的位置。',
    [C('人物资料',['张青莲','侯德榜','范旭东'],q),R('成果展位',1,3,q===0?2:1,'号'),C('用途',['共用数据','联产产品','组织生产'],q),C('署名',['按记录','独自完成'])],([i,n,k,h])=>{
    const names=['张青莲','侯德榜','范旭东'],proof=['团队测定铟等元素的相对原子质量','带领团队改进制碱工艺','创办企业并组织精盐生产'],
      use=['共享相对原子质量数据','把纯碱与化肥生产联系起来','组织精盐生产'],x=j=>62+118*j,
      msg=n!==i+1?'这件展品对应'+names[n-1]+'的资料。':k!==i?'展品已配对，继续核对用途。':h?'记录不能支持独自完成。':'人物、展品和用途相合。',
      salt=(x,y)=>place(x,y,repeat(4,j=>place((j%2)*29-14,Math.floor(j/2)*15-6,path('M-12 0L-5 -8H10L12 5L6 11H-12Z',paper,slate)+path('M-12 0H5L12 -3V5L6 11H-12Z',water))));
    return [head(names[i]+(h?' · 独自完成？':' · 据记录'),ice)+
      line(x(n-1),108,x(k),135,n===k+1?teal:rose,2.6)+repeat(3,j=>tap(1,j+1,
        rect(x(j)-54,43,108,67,n===j+1?mint:paper,6,n===j+1?teal:sea,n===j+1?2:.8)+
        (j===0?tag(x(j),65,'In · 铟',78,sky):j===1?factory(x(j),66,.65):salt(x(j),62))+
        words(x(j),101,['测量数据','制碱工艺','精盐生产'][j],101)))+
      choose(['共用数据','联产产品','组织生产'],k,2,140)+track(1,n-1,2,62,180,236),
      names[i]+(h?'独自完成？':'，')+proof[i]+'。所选展位 '+n+'，用途为'+use[k]+'。'+msg];
  }];
  const chemistryPaper=q=>['查看'+['制碱史展览','化学著作介绍','译著传播'][q]+'中的资料。先框出可引用的栏目，再切换展签写法。虚线表示这份证据与展签不相合。图示为教材信息摘要和栏目模拟，不作原文引语。',[
    R('框选栏目',1,3,q===2?2:1,'栏'),C('展签主题',[['技术','经历','评价'],['作者','论点','论据'],['著作','译介','出版']][q],1),C('论证范围',['按资料','主张首创'])],([n,k,h])=>{
    const [heading,labels,docs,findings]=[
      ['侯德榜 · 制碱史',['技术','经历','评价'],['工艺记录','人物生平','评论资料'],['改进制碱工艺是技术贡献','生平资料可查个人经历','褒奖语表达评价，具体奖项要查授奖记录']],
      ['查找化学著作中的证据',['作者','论点','论据'],['封面署名','正文主张','实测记录'],['核对作者要看署名','核对具体主张需找到正文','核对实验证据要看测量和记录方法']],
      ['徐寿与《化学鉴原》',['著作','译介','出版'],['封面书名','翻译署名','版本信息'],['书名指向《化学鉴原》','徐寿参与翻译，帮助传播化学知识','要比较两种译本的出版先后，需查各自版本年份']]
    ][q],ok=k===n-1&&!h;
    return [head(heading)+repeat(3,j=>tap(0,j+1,paperPage(62+118*j,75,docs[j],j,n===j+1)))+
      line(62+118*(n-1),110,65+115*k,128,ok?teal:rose,2.4,ok?'':'4 3')+
      choose(labels.map(x=>x+(h?'首创？':'')),k,1,141)+track(0,n-1,2,62,181,236),
      '引用'+docs[n-1]+'，要说明'+labels[k]+'。'+findings[n-1]+'。'+(h?'还需原始研究文献与优先时间记录，不能径称首创。':ok?'栏目和主题相合。':'转查'+docs[k]+'更合适。')];
  }];
  const eraRibbon=()=>['上排按教材列出五个时期，点击查看方法线索。下排另取五段虚拟展期演示时间尺，数值与化学史年代无关。拖动展期长度，比较顺序排版和等比例尺。',[R('时期索引',1,5,4,'项'),R('示例中该展期',1,9,6,'月'),C('示例排版',['等宽框','时长比例'],1)],([n,d,k])=>{
    const i=n-1,labels=['工艺','炼丹医药','燃素','定量','相互渗透'],full=['工艺化学','炼丹和医药化学','燃素化学','定量化学','科学相互渗透'],
      desc=['工艺记录','炼丹和医药记录','历史解释观念','质量测量可提供定量证据','跨学科模型可用来解释现象'],
      months=[2,3,5,4,3];months[i]=d;
    let cursor=13;
    return [head('化学史 · 分期顺序')+repeat(5,j=>tap(0,j+1,tag(46+67*j,57,labels[j],65,i===j?ocean:ice,i===j?paper:ink)))+
      tag(180,93,'下图为虚拟展期，合计 '+sum(months)+' 个月',313,peach)+repeat(5,j=>{
        const w=334*(k?months[j]/sum(months):.2),x=cursor;cursor+=w;
        return tap(0,j+1,rect(x,119,w-2,31,j===i?gold:mint,3)+words(x+w/2,140,months[j],w-1));
      })+track(1,d-1,8),
      full[i]+'，'+desc[i]+'。模拟展期 '+d+' 个月，起点距开展 '+sum(months.slice(0,i))+' 个月。'+(k?'本排长度由时长决定。':'等宽框保持次序，不能反映时长。')];
  }];
  register([
    ["chemistry.beijing9-lower-chemist-story","从人物史料分辨技术成果与评价","侯德榜故事把技术发展、人物经历和成果评价结合起来。",'chemistryPaper',0],
    ["chemistry.distinguish-a-chemist-measured-data-from-an-industrial-process-contribution","核对我国化学家贡献中的研究对象、成果和用途","测定相对原子质量得到可共享的尺度数据，改进生产工艺可以带来产品与资源利用方面的改变。整理人物资料时，应先核实他们实际完成了什么，再解释成果产生的作用。",'chemists',0],
    ["chemistry.hujiao-nine-upper-folio-12","将科学家与实际成果配对","中国化学家的生平材料列出研究方向和贡献。",'chemists',1],
    ["chemistry.hujiao-nine-upper-folio-7","用文献说明化学观念的发展","化学著作的图文介绍连接人物和科学观点。",'chemistryPaper',1],
    ["chemistry.hujiao-nine-upper-folio-8","区分译介化学知识与首次发现","徐寿参与翻译的史料展示近代化学的传播。第8页以徐寿参与翻译和编写著作为例说明知识传播，并以新材料等说明化学与技术的联系。",'chemistryPaper',2],
    ["chemistry.beijing-nine-upper-history-spacing","区分化学发展阶段的先后和持续时间","化学史分期图按先后列出五个时期。图框等宽不一定表示各期等长，比较持续时间还要核对起止年代。第2页以五个时期组织化学史资料。练习补入测量和粒子模型的例子，分别说明定量证据与模型解释的作用。",'eraRibbon','阶段']
  ],{chemistryPaper,chemists,eraRibbon});

  const materialRecord=()=>['给两件资源档案划出馆内采用期。年数是虚拟馆藏的采用记录，不表示人类开始使用某种材料的日期。再看供货信息，区分首次采用、来源和用途。',[R('树脂制品首次',2001,2020,2012,'年'),R('木制品末次',2001,2020,2015,'年'),C('材料档案',['木材','合成树脂'],1),C('开启附页',['未附','来源记录','用途登记'])],([a,b,k,h])=>{
    const n=Math.max(0,b-a+1),x=y=>28+304*(y-2000)/21,cards=[['木材','木材来自树木','制作陈列架'],['合成树脂','该批原料来自石油','树脂制成标牌']],
      source=cards[k][h],wood=rect(222,85,101,13,earth,2)+rect(233,98,9,18,earth,1)+rect(300,98,9,18,earth,1),
      sign=rect(224,60,98,46,teal,3)+line(238,71,310,71,paper)+line(238,82,295,82,paper)+line(238,94,285,94,paper);
    return [head('模拟馆藏 · '+source,ice)+
      repeat(2,j=>tap(2,j,tag(71+j*146,61,cards[j][0],126,j===k?ocean:paper,j===k?paper:ink)))+
      (h===1?k?path('M276 79Q255 103 276 111Q298 104 276 79Z',slate):tree(274,114,.78):h===2?place(105,42,k?sign:wood,.61):tag(273,96,'缺附页',99,peach))+
      words(102,102,n?'共同使用 '+n+' 年':'记录无交叠',173)+
      (n?rect(x(a),118,x(b+1)-x(a),46,sand,0):'')+
      line(x(2000),127,x(b+1),127,clay,9)+line(x(a),148,x(2021),148,teal,9)+
      words(42,188,2000,57)+words(309,188,2020,57)+grip(x(a),148,0,304/21)+grip(x(b+1),127,1,304/21),
      '木制品记录到 '+b+' 年，树脂制品从 '+a+' 年起。共同使用 '+n+' 个年份。'+cards[k][0]+'，'+(h?source+'。':'需查附页确认来源或用途。')];
  }];
  const metalEvidence=()=>['两种虚拟金属中，甲的使用记录较早。模拟展柜接点要求相对导电指标达到门槛，腐蚀损失不超过 5 格，并有本地回收记录。切换资料完整度，观察生产统计能否替代选材依据。单位均为课堂相对量。',[R('乙当年产量',20,100,84,'份'),R('导电门槛',50,95,75,'格'),C('附页',['仅生产','加性能','加回收'],2),C('核对样本',['甲','乙'],1)],([n,d,k,h])=>{
    const rows=[[64,80,3,true],[n,91,7,false]],table=rows[h],
      [a,b,c,r]=table,later=n===64?'产量相同':(n>64?'乙':'甲')+'产量较高',
      judge=!k?'性能和回收记录都待查。':b<d?'导电指标低于门槛。':c>5?'损失超过 5 格。':k===1?'再查回收记录。':r?'同时符合三项要求。':'回收条件未满足。';
    return [head('甲使用在先 · 本年'+later,ice)+repeat(2,j=>{
      const x=25+168*j,[p,v,z,re]=rows[j];
      return tap(3,j,rect(x-13,40,162,118,j===h?mint:paper,7,j===h?teal:sea)+
        words(x+67,60,label(j)+' · 产量 '+p,142)+bar(x,68,135,p,100,blue,fog,8)+
        (k?words(x+66,96,'导电 '+v+' ／ 损失 '+z,143)+bar(x,103,135,v,100,teal,fog,10)+
          line(x+1.35*d,100,x+1.35*d,116,rose,2)+
          words(x+66,142,k===1?'回收待查':re?'当地可回收':'暂无回收',136):tag(x+66,114,'其余待查',116,peach)));
    })+track(1,d-50,45),
      later+'，乙 '+n+' 份。选'+label(h)+'，门槛 '+d+'。'+(k?'导电 '+b+'，损失 '+c+'。':'')+(k===2?r?'当地可回收。':'当地暂无回收。':'')+judge];
  }];
  const readRow=()=>['在模拟检验表中点左侧选行、点表头选列。横读材料，竖读性能。换一行看看空格能否从邻行填上；再为选中样品补回一条尚未收录的实测记录。所列结果只适用于该批样品。',[R('样品行',1,3,2,'行'),C('性能列',['透光','耐热','耐磨'],1),C('原始记录',['只看表格','补回本行'])],([n,k,h])=>{
    const names=['薄片甲','薄片乙','薄片丙'],columns=['透光','耐热','耐磨'],tests=[[true,false,true],[true,true,false],[false,true,true]],
      target=(j,t)=>j===t&&(!h||j!==n-1)?'缺项':tests[j][t]?'通过':'未过',a=target(n-1,k);
    return [head('馆内检验 · 指定条件',snow)+repeat(3,j=>tap(1,j,tag(140+83*j,54,columns[j],79,j===k?ocean:sky,j===k?paper:ink)))+
      repeat(3,j=>tap(0,j+1,tag(50,87+31*j,names[j],90,j===n-1?ocean:mint,j===n-1?paper:ink))+
        repeat(3,t=>tap(1,t,tag(140+83*t,87+31*j,target(j,t),79,j===n-1&&t===k?gold:j===n-1?mint:t===k?sky:paper))))+
      words(180,187,(h?'补回本行 · ':'登记表 · ')+names[n-1]+' × '+columns[k]+' → '+a,309),
      names[n-1]+'，'+columns[k]+'，'+a+'。'+(h?'已补回本行'+columns[n-1]+'记录。':'一行中有一格缺项。')+(a==='缺项'?'需查本行的原始记录。':a==='通过'?'仅支持这一条件下通过。':'该项不满足表中条件。')];
  }];
  const outline=()=>['给记录生成三层提纲。先拖到末帧观察外观，再打开成分报告，决定能写到哪一步。这里是现成资料的图示，不演示操作。',[C('资料',['冰与水','铁表面','固体与液体'],2),R('观察帧',1,5,4,'帧'),C('附页',['仅外观','加成分报告']),C('提纲栏',['观察','解释','补证'],1)],([i,n,k,h])=>{
    const t=(n-1)/4,obs=[['冰块完整','冰块变小','冰块不见'],['铁表面光亮','褐斑出现','褐斑较多'],['杯底有固体','固体减少','看不见固体']][i][n===1?0:n===5?2:1],
      check=['成分仍是水','报告检出新物质','未附鉴定结论'][i],explain=['改变的是状态','有证据支持化学变化','还需查明液体的成分'][i],
      known=k&&n===5&&i!==2;
    const scene=u=>i===1?rect(-51,-33,102,65,'#99a9b3',4,slate)+
      repeat(Math.round(u*45),j=>dot((j*31%84)-40,(j*37%48)-24,2.9+j%5,j%3?clay:earth)):
      path('M-45 -49L-40 35H40L45 -49','none',slate,2.2)+rect(-39,34-(i===2?63:36*u),78,i===2?63:36*u,water,2)+
      (i===0?rect(-28*(1-u),32-56*(1-u)-24*u,56*(1-u),56*(1-u),ice,3,u===1?'none':blue):repeat(Math.round((1-u)*28),j=>bead(-28+9*(j%7),29-9*Math.floor(j/7),4,paper,slate)));
    return [head((h===0?'观察 · '+obs:h===1?'解释 · '+(known?explain:'证据待核'):'补证 · '+(known?'核查报告范围':'查末帧成分报告')),ice)+
      place(88,93,scene(0))+arrow(151,90,204,90)+place(265,93,scene(t))+
      tag(178,146,k?n===5?check:'报告仅对应末帧':'未开附页',251,k?mint:peach)+track(1,n-1,4),
      '第 '+n+' 帧，'+obs+'。'+(k?n===5?check+'。':'成分报告只对应末帧。':'仅有外观图。')+['只记看到的现象。',known?explain+'。':'仅凭外观无法确认有无新物质。',known?'核对成分报告的取样范围。':'核对变化前后的成分。'][h]];
  }];
  const posterReview=()=>['修改水分子的海报。基础图可辨认计 4 分，两种球的图例各 3 分，名称和化学式各 5 分。打开任一项后自动重算。分数仅用于练习如何依评价表改进。',[C('图例',['不标','仅氢','仅氧','两者'],1),C('标题',['空缺','水']),C('化学式',['空缺','H₂O'],1),C('评审栏',['内容','对照初稿'])],([a,b,c,h])=>{
    const v=Number(Boolean(a&1))+Number(Boolean(a&2)),score=4+v*3+5*b+5*c,delta=score-12;
    return [head('图例与题注 · 模拟评价表',ice)+rect(12,43,158,140,paper,8,sea)+
      words(91,65,(b?'水 ':'')+(c?'H₂O':'')||'标题待补',127)+molecular(90,105,'H₂O',1.72)+
      (a&1?atomH(38,158)+words(61,164,'氢',36):'')+(a&2?atomO(110,158)+words(135,164,'氧',35):'')+
      repeat(3,j=>words(264,57+j*33,['基本图 4','图例 '+v*3,'题注 '+5*(b+c)][j],144)+bar(192,63+j*33,142,[4,v*3,5*(b+c)][j],[4,6,10][j],teal,fog,8))+
      tag(263,164,h?'变化 '+(delta>0?'+':'')+delta+' 分':'合计 '+score+' / 20',145,h?peach:mint),
      '图例 '+v+' 类，'+(b?'有':'无')+'名称，'+(c?'有':'无')+'化学式，计 '+score+' 分。'+(h?'初稿 12 分，'+(delta===0?'分数相同。':(delta>0?'提高':'降低')+abs(delta)+' 分。'):v<2?'先补全图例。':b+c<2?'再核对题注两项。':'项目已齐。')];
  }];
  register([
    ["chemistry.beijing9-lower-material-era","区分材料的使用年代与资源来源","材料发展图按时间展开，旁边的材料定义强调用途。",'materialRecord','材料'],
    ["chemistry.compare-the-date-of-a-metals-large-scale-use-with-current-output-evidence","把早期应用记录和现时产量分开解释","页首以古今器物和年代对读，并另问现时产量与应用范围，提供历史资料与现状资料的不同字段。产量记录能说明生产规模。能否用作导电部件还取决于导电能力、使用环境和材料回收条件。",'metalEvidence','金属'],
    ["chemistry.hujiao-nine-upper-folio-32","构建化学学习主题提纲","章末整理把研究对象和研究方法分别归纳。第32页要求归纳物质变化的判断依据和科学探究方法。提纲应分开记录观察现象与是否产生新物质的结论。",'outline','归类'],
    ["chemistry.hujiao-nine-upper-folio-75","根据评价表选择展示改进方向","跨学科任务的评价栏要求记录方案表现和不足。",'posterReview','题注'],
    ["chemistry.read-the-scope-of-a-material-comparison-chart","沿资料表同一行核对类别和说明","本页资料表按类别分行、按信息类型分列。摘要时需要保留行标题和列标题，避免把相邻类别的说明拼在一起。一项性能只能支持相应的用途判断。缺少某项测试的数据时，不能借用相邻材料的性能。",'readRow','核对']
  ],{materialRecord,metalEvidence,outline,posterReview,readRow});

  const lampStore=()=>['同样长的观察时间内，比较油灯的灯油余量和电灯从电源获得的电能。两侧各自从 8 格起算，格数只表本侧储量，不能跨灯比较效率。点灯体或能量条核对材料去向。',[R('观察时间',0,8,5,'格'),C('电源状态',['暂停供能','正常供能'],1),C('标记',['结构材料','储量变化','能量去向'],1)],([t,k,h])=>{
    const oil=8-t,charge=8-t*k,glow=(x,y,on)=>on?repeat(4,i=>dot(x,y,46-8*i,'#ffd45124')):'';
    const body=h===0?sand:slate;
    return [board(night)+line(178,13,178,154,sea,1,'4 5')+
      tag(86,22,'油灯 · '+['金属槽','灯油余 '+oil,'化学能'][h],153,peach)+
      tag(264,22,'电灯 · '+['灯罩','电源余 '+charge,'电能'][h],156,ice)+
      glow(91,75,oil)+glow(267,77,k&&charge)+
      tap(2,0,path('M44 99H138L127 129H54Z',body,snow,1.5)+line(91,85,91,101,sand,6)+
        path('M42 100Q10 92 28 116Q37 127 47 118','none',body,5)+
        (oil?path('M90 92Q66 86 88 64L95 45Q121 79 90 92Z',gold)+path('M91 91Q80 84 92 70Q102 84 91 91Z',ivory):'')+
        rect(221,120,90,10,body,3)+rect(258,95,16,27,body,2)+
        dot(266,76,26,k&&charge?gold:ocean,body,5)+path('M259 98V75L266 82L273 75V98','none',paper,2))+
      tap(2,1,repeat(2,i=>repeat(8,j=>rect(16+i*179+19*j,140,16,13,j<(i?charge:oil)?i?water:gold:slate,3))))+
      track(0,t,8),
      '油灯已用 '+t+' 格。电灯'+(k?'正常供能':'未供能')+'，已用 '+t*k+' 格。'+['金属槽和灯罩在模型中继续保留。','灯油余 '+oil+' 格，电源余 '+charge+' 格。','能量转为光和热等。'][h]+(t===8?'本轮灯油已用尽。':'')];
  }];
  register([
    ["chemistry.separate-lighting-device-materials-from-repeated-energy-inputs","区分灯具制造材料、定期补给与供能","耐用的结构材料、定期补加的原料和使用时转入的能量各有不同作用。旧式灯的燃料被消耗，电灯工作的能量由电源供给。",'lampStore','灯具']
  ],{lampStore});

  // A heat balance in invented units. Vascular width, evaporation and
  // shivering are diagrammatic. No pupil health measurements enter this model.
  const drop=(x,y,s=1,c=water)=>place(x,y,path('M0 -11Q-2 -6 -6 0C-14 17 14 17 6 0Q2 -6 0 -11Z',c,deep,.85)+oval(-3,2,2,3,paper),s);
  const thermalSkin=()=>['给热量收支图加上一层皮肤剖面。切换偏热与偏冷记录，比较计入调节前后血管、汗液和肌肉的变化。空气潮湿时，汗液蒸发受限。数字是课堂假设，皮肤温度和图中份数都不能直接换算成体温。',[C('示例状态',['偏热','平稳','偏冷']),C('调节反应',['暂不计入','计入'],1),R('湿度示意',0,4,1,'档'),R('持续时间',1,4,2,'段')],([i,k,h,t])=>{
    const hot=k&&i===0,cold=k&&i===2,w=hot?9:cold?3:5,evap=hot?4-h:0,source=i===0?6:cold?6:4,flux=[hot?4:2,4,cold?6:8][i],loss=flux+evap,net=t*(source-loss),
      note=hot?'血管扩张 · 出汗增加':cold?'血管收缩 · 肌肉颤抖':'暂按基准值';
    return [head(note,i===2?ice:ivory)+
      rect(11,79,185,61,'#fac9ab',4)+rect(11,74,185,11,'#bd7664',3)+
      repeat(8,j=>oval(22+j*23,135,11,8,'#f3c655','#bb9350',.7))+
      tap(1,1-k,path('M16 120Q42 121 44 105C47 86 65 88 70 103L78 111Q95 119 107 104C117 86 134 94 136 105Q139 122 191 119','none',vessel,w)+
        path('M15 123Q40 127 51 111T88 119Q107 128 126 111T151 120Q162 128 191 126','none',blue,w*.53))+
      path('M157 76q-9 9 1 13t-1 10q-9 4 -1 8q6 4 16 -2q7 -6 -7 -7q-16 -1 -13 8q3 7 22 3','none',plum,3)+
      repeat(hot?4:0,j=>drop(34+43*j,68,.53,j<evap?water:blue))+
      repeat(evap,j=>arrow(34+j*43,58,34+j*43,42,teal,1.7))+
      tap(0,2,repeat(3,j=>oval(43+60*j,151,cold?23:30,cold?8:5,rose)+
        repeat(4,m=>line(31+60*j+7*m,148+(cold?2*(m%2):0),34+60*j+7*m,154,peach,1.3))))+
      repeat(3,j=>words(276,54+j*33,['产热 '+source,'非蒸发散热 '+flux,'蒸发散热 '+evap][j],131)+bar(216,60+j*33,122,[source,flux,evap][j],8,[orange,blue,teal][j],fog,8))+
      words(278,150,'湿度 '+h+' 档',118)+track(2,h,4,30,182,155)+tag(273,181,'净变化 '+(net>0?'+':'')+net,145,net===0?mint:peach),
      ['偏热','平稳','偏冷'][i]+'，'+note+'。湿度 '+h+' 档，蒸发散热 '+evap+' 份。'+t+' 段净变化为 ('+source+' − '+loss+') × '+t+' = '+net+' 份。'+(net>0?'净储热增加。':net===0?'热量收支抵消。':'净储热减少。')];
  }];
  const brain=(x,y,s=1,focus=0)=>place(x,y,
    path('M-6 5L-7 34L1 36L7 8Z',focus===2?gold:sand,earth,1.6)+
    oval(-16,19,15,12,focus===1?gold:plum,earth,1.2)+
    repeat(4,j=>path('M-26 '+(15+j*3)+'q4 3 18 -1','none',paper,1.1))+
    path('M-36 4Q-42 -12 -26 -21Q-19 -31 -8 -26Q-1 -33 11 -25Q28 -24 31 -12Q41 1 31 7Q26 17 12 15Q3 20 -4 12Q-13 18 -24 10Q-35 14 -36 4Z',focus===0?gold:'#edab98',earth,1.7)+
    repeat(4,j=>path('M'+(-26+j*14)+' '+(j?'-18':'-12')+'q8 6 0 12t0 13','none',clay,1.6))+
    path('M-30 -4Q-10 2 -7 -6T28 4','none',clay,1.5),s);
  const catchBall=()=>['把录像从看到来球拖到接球，先观察信号路径，再为手臂选落点。换球路后重放末帧，手与球能否相遇？分帧只说明信息流向，实际感觉与动作会连续协调。',[R('录像帧',1,5,3,'帧'),C('来球',['低','中','高'],2),C('手臂目标',['低','中','高'],1),C('放大',['感光','判断','协调','肌肉'],2)],([n,b,a,k])=>{
    const t=(n-1)/4,bx=324-113*t,by=52+(135-31*b-52)*t-54*t*(1-t),u=clamp((n-2)/3,0,1),
      ax=169+37*u,ay=148+(139-31*a-148)*u,ex=126+20*u,ey=144-8*u,ok=a===b,
      phase=['眼睛接收光','神经传入信息','分析并发出指令','协调手臂动作','手与球的落点'][n-1],
      detail=['眼睛接收来自球的光','大脑参与分析和发出指令','小脑参与协调动作和平衡','骨骼肌接收神经传来的指令后收缩'][k];
    return [head(phase,ice)+
      path('M42 156L45 109Q50 93 71 93L87 89L89 107Q101 110 105 125L105 157Z',teal,ocean,1.6)+
      path('M62 103V88Q37 81 39 57C42 24 100 34 101 59L109 72L101 74Q101 94 84 90V104Z','#fbd3ae',earth,1.5)+
      tap(3,1,brain(68,60,.64,k===2?1:k===1?0:-1))+
      tap(3,2,dot(55,73,8,'transparent'))+
      tap(3,0,dot(96,62,5,paper,earth)+dot(98,62,2.7,navy))+
      tap(3,3,line(90,118,ex,ey,earth,19)+line(90,118,ex,ey,'#f9bd91',16)+
        line(ex,ey,ax,ay,earth,16)+line(ex,ey,ax,ay,'#f9bd91',13)+
        place(ex,ey,oval(-31,-1,24,6,n>=4?rose:clay),1,Math.atan2(ey-118,ex-90)*180/PI)+
        line(ax-5,ay,ax+16,ay-1,earth,10)+line(ax-5,ay,ax+16,ay-1,'#f9bd91',8))+
      (n<3?arrow(bx-15,by,105,62,ochre,1.5):'')+(n>=2?arrow(92,62,72,59,plum,2.5):'')+
      (n>=3?path('M63 61L64 95L89 116','none',gold,3)+arrow(89,116,ex,ey,gold,3):'')+
      repeat(3,j=>tap(2,j,tag(304,73+29*(2-j),['低','中','高'][j]+'位',84,j===a?ocean:paper,j===a?paper:ink)))+
      repeat(5,j=>dot(324-113*j/4,52+(135-31*b-52)*(j/4)-54*(j/4)*(1-j/4),2.3,orange))+
      bead(bx,by,10,orange,earth)+
      (n===5?halo(211,by,13,ok?teal:rose):'')+
      track(0,n-1,4,23,181,177)+tag(281,178,['眼睛','大脑','小脑','骨骼肌'][k],112,wash),
      '第 '+n+' 帧，'+phase+'。'+detail+'。球路'+['低','中','高'][b]+'，手到'+['低','中','高'][a]+'位。'+(n<5?'拖到末帧核实。':ok?'两者相遇。':a>b?'手比球高。':'手比球低。')];
  }];
  const hormonePath=()=>['点人体图上的分泌位置，再拖动信号走过血液和组织。比较同一种信号到达能识别或不能识别它的细胞后，图示作用能否出现。几何形状只代表信号匹配，腺体位置和运输路径为示意。',[C('分泌部位',['垂体','胰岛','肾上腺'],1),R('信号行程',0,4,2,'段'),C('目标细胞',['具相应受体','缺相应受体'])],([i,n,k])=>{
    const sources=['垂体','胰岛','肾上腺'],names=['生长激素','胰岛素','肾上腺素'],acts=['促进生长','参与降低血糖','可使心跳加快'],
      loc=[[61,36],[63,115],[39,101]],xy=[loc[i],[143,55],[217,55],[292,77],[292,98]],pal=[plum,deep,forest],
      glyph=(x,y,t,c)=>place(x,y,[dot(0,0,7,c,ink),path('M0 -9L9 6H-9Z',c,ink,1.3),rect(-7,-7,14,14,c,1,ink)][t]);
    return [board(ice)+rect(48,35,25,44,peach)+dot(60,29,21,peach,clay,1.2)+brain(61,25,.49,-1)+
      path('M49 62Q22 60 21 78L12 131H25L35 90L37 147L46 161H76L85 147L87 90L99 131H111L101 78Q99 60 73 62Z',peach,clay,1.5)+
      repeat(2,j=>oval(40+42*j,112,8,12,clay)+path('M'+(32+j*42)+' 103l7 -9 10 8Z',gold,earth))+
      path('M41 116Q52 106 70 110L83 103L77 116L47 121Z',gold,ochre)+
      rect(126,42,213,27,'#fcdcd5',11,rose,1)+arrow(149,56,322,56,rose,2)+
      repeat(6,j=>oval(143+j*33,49+(j%2)*14,8,3,'#e49187',rose,.9))+
      tag(235,21,names[i]+' · 血液运输',224,ocean,paper)+
      oval(294,122,51,23,n===4&&!k?mint:sky,teal,1.7)+nucleus(302,126,.9)+
      glyph(292,99,k?(i+1)%3:i,paper)+
      repeat(3,j=>tap(0,j,tag(174,91+29*j,sources[j],97,j===i?ocean:paper,j===i?paper:ink)))+
      line(...loc[i],127,55,slate,1.4,'3 3')+
      repeat(3,j=>tap(0,j,halo(...loc[j],j===i?8:5,j===i?gold:paper)+dot(...loc[j],11,'transparent')))+
      glyph(...(n===4&&k?[292,80]:xy[n]),i,pal[i])+track(1,n,4,26,181,139)+
      tag(268,178,n<4?k?'缺少受体':'有相应受体':k?'不能识别':acts[i],163,n===4&&!k?mint:paper),
      sources[i]+'分泌'+names[i]+'。'+['信号来自所示腺体。','进入血液。','随血流运输。','到达组织。','接触细胞。'][n]+(k?'本例细胞缺相应受体。':n===4?'出现特定响应，相关作用为'+acts[i]+'。':'细胞有相应受体，继续追踪。')];
  }];
  register([
    ["science.coordinate-body-systems-for-temperature-regulation","用人体产热与散热的变化解释体温调节","体温取决于产热和散热的动态平衡。偏热时，神经调节可使皮肤血管扩张、汗腺分泌增多；汗液蒸发能带走热量，湿度等环境因素会影响蒸发。在寒冷条件下，皮肤血管收缩可减少由皮肤散失的热量，骨骼肌颤抖可增加产热。神经、皮肤和循环、肌肉等结构共同参与，不能用一次皮肤温度等同于整个身体的体温。",'thermalSkin','体温'],
    ["science.r835.006","感觉信息与动作协调","看见来球时，眼睛接收光的刺激，神经把信息传给脑。大脑参与判断和发出动作指令，小脑参与协调动作、维持平衡。接球时，手臂的骨骼肌收到神经传来的指令后收缩。",'catchBall','神经'],
    ["science.r841.011","内分泌腺与激素的调节作用","不同内分泌腺分泌的激素作用不同。垂体分泌的生长激素促进生长，胰岛分泌的胰岛素参与降低血糖，肾上腺分泌的肾上腺素可使心跳加快。激素随血液运输，对能识别它的细胞起作用。",'hormonePath','激素']
  ],{thermalSkin,catchBall,hormonePath});

  const bee=(x,y,s=1)=>place(x,y,
    line(-6,6,-9,14,ink,1.9)+line(1,8,0,15,ink,1.9)+line(7,6,10,13,ink,1.9)+
    place(-8,-10,oval(0,0,5.6,13,ice,sea),1,-51)+place(2,-11,oval(0,0,6,11,ice,sea),1,15)+
    oval(-1,0,16,9,gold,earth,1.5)+repeat(3,j=>path('M'+(j*7-10)+' '+(j===0?-6:-8)+'q-4 7 0 '+(j===0?12:16),'none',ink,3.1))+
    dot(12,-2,8,earth,ink,1.1)+dot(15,-5,2.7,paper)+dot(16,-5,1.5,ink)+
    path('M12 -10L15 -16L17 -17M10 -10L8 -16','none',ink,1.5),s);
  const squirrel=(x,y,s=1)=>place(x,y,
    path('M-9 11Q-39 21 -49 -3C-65 -47 -5 -42 -22 -19Q-34 -23 -32 -14Q-32 -3 -12 -8Z',clay,earth,1.7)+
    oval(-7,0,19,13,amber,earth,1.5)+oval(-8,6,16,8,sand)+
    path('M-3 -10L1 -28L10 -21L16 -28L19 -14L27 -9L22 -4L5 -2Z',amber,earth,1.5)+
    dot(14,-13,3.8,ink)+dot(13,-14,1.1,paper)+dot(26,-9,2.4,earth)+
    line(-14,8,-6,15,clay,5)+line(5,3,16,2,clay,5),s);
  const nut=(x,y,s=1)=>place(x,y,path('M-8 -4Q-9 5 0 10Q10 4 8 -4Z',amber,earth,1)+oval(0,-5,9,4,earth)+line(-1,-8,-3,-13,earth,2),s);
  const pollenTrip=()=>['按画面顺序追踪两位访客。先在左边查看携带物，再拖到右边核实去处。换一张落点记录，看看仅凭动物出现能否断定作用。传粉示意不代表一定结果，带走果实也不能保证种子萌发。',[C('记录',['访花的蜂','搬果的松鼠']),R('移动进度',0,4,2,'段'),C('落点记录',['关键部位','未能确认']),C('放大',['携带物','落点'],0)],([i,n,k,h])=>{
    const u=n/4,x=54+219*u,y=(i?128:92)-Math.sin(u*PI)*(i?16:39),landed=n===4&&!k,arrived=n===4,
      facts=i?['成熟果实','异地地面','新地点未核实']:['花粉','同种花柱头','仅见访花'],
      plant=(x,side)=>line(x,106,x,157,forest,4)+leafBlade(x,149,.51,side?66:-63)+flowerHead(x,108,.85,'#ffd9c6')+
        line(x,111,x,100,forest,2)+oval(x,100,4,2.4,forest),
      grains=(x,y,s=1)=>place(x,y,repeat(5,j=>bead(5*cos(72*j),5*sin(72*j),2.6,gold,ochre)),s);
    return [board(ice)+rect(0,146,360,54,grass,0)+
      (i?tree(43,151,2.5)+tree(326,149,1.8)+nut(34,141)+nut(69,147):plant(54,0)+plant(273,1))+
      repeat(5,j=>tap(1,j,dot(54+219*j/4,(i?128:92)-sin(45*j)*(i?16:39),3.4,j<=n?ocean:sea)))+
      tap(0,1-i,i?squirrel(x,y,.84):bee(x,y,.86))+
      (landed?i?nut(x+27,143):grains(x,99,.71):i?nut(x+16,y+3,.74):grains(x-4,y+11,.72))+
      tap(3,1-h,scope(314,38,31)+
        (h?k?words(314,44,'?',39,earth,24):i?rect(293,44,42,4,earth,2)+nut(315,33):line(314,56,314,36,forest,6)+oval(314,35,17,6,leaf,forest)+grains(315,28,1.05):i?nut(314,41,1.68):grains(314,38,2.3)))+
      tag(129,21,(h?'落点记录 · ':'携带物 · ')+facts[h?k?2:1:0],234,h?mint:paper)+
      track(1,n,4,25,181,239)+tag(315,179,arrived?k?'待核':'已到达':n?'途中':'起点',78,k?peach:paper),
      (i?'松鼠携带':'蜂携带')+facts[0]+'，第 '+n+' 段。'+(h?'落点记录为'+facts[k?2:1]+'。':'放大携带物。')+
      (arrived?k?'缺少落点证据，暂不能确认。':i?'果实被带到另一地点，支持传播种子的判断。':'花粉到达同种花柱头，支持传粉的判断。':k?'末帧也要核实落点。':'拖到末帧核实。')];
  }];
  const pores=(x,y,wet,from=12)=>place(x,y,
    rect(-64,-45,128,90,'#c29260',7,earth,1)+repeat(12,j=>{
      const a=-45+30*(j%4),b=29-29*Math.floor(j/4);
      return rect(a-11,b-11,22,22,j<wet?water:ivory,7,earth,1.4)+
        (j<wet?j>=from?drop(a,b,.71,blue):drop(a,b,.68):oval(a,b,7,6,paper,slate,1.1));
    })+repeat(9,j=>dot(-30+30*(j%3),-15+15*Math.floor(j/3),j%2?3:2.4,earth)));
  const poreWater=q=>['放大相同大小的土样，白圈表示干松孔隙里的空气，蓝色表示水。改变一开始含水的格数。看浸水记录，再用没有土样的空白记录核对倒水带来的小泡。小格只表示模型空间，实际不能按气泡数换算孔隙体积。',[R('原有水',0,12,q?6:2,'格'),R('浸水记录',0,4,2,'段'),C('对读',['孔隙','空白','气泡来源'],q?0:1),C('水能到达',['全部干孔','一半干孔'])],([w,n,k,h])=>{
    const dry=12-w,total=h?Math.floor(dry/2):dry,out=Math.floor(n*total/4),extra=n?2:0,
      bubbles=(m,x,y,c)=>repeat(m,j=>bead(x+28*(j%4),y-20*Math.floor(j/4),5+j%3,paper,c));
    return [head(['初始孔隙和当前孔隙','浸水与空白记录','蓝边来自土样 · 橙边来自倒水'][k],ice)+
      (k?repeat(2,i=>rect(13+175*i,48,158,103,water,8,sea)+
        (i===0?rect(16,126,152,24,amber,5)+repeat(15,j=>dot(23+10*j,136+j%3*3,4,earth))+
          bubbles(out,41,105,blue):'')+bubbles(extra,26+175*i,60,k===2?orange:blue)+
        tag(90+175*i,133,(i?'空白 ':'土样 ')+(i?extra:out+extra)+' 泡',126,i?paper:mint)):
        pores(91,95,w)+pores(268,95,w+out,w)+words(91,158,'原有水 '+w+' 格',151)+words(268,158,'当前水 '+(w+out)+' 格',162))+
      track(1,n,4,25,182,157)+tag(272,181,h?'半数可到':'全部可到',144,h?peach:mint),
      '原有水 '+w+' 格。水能到达 '+total+' 个干孔，记录到第 '+n+' 段。'+(k===0?'还留 '+(dry-out)+' 格空气。':
      k===1?'两边记录相差 '+out+' 泡。':'土样多出 '+out+' 泡，另有 '+extra+' 泡来自倒水。')+
      (out?'多出的小泡支持孔隙中原有空气。':'没有多出气泡，仍需考虑原有含水和水能否进入。')];
  }];
  const airy=()=>['左边放大海绵的六个小孔，拖动浸水进度，看空气离开哪里。右边是一条轻纸带的独立记录。改变空气流向，看看可以从哪里发现看不见的空气。',[R('进水孔数',0,6,3,'孔'),C('纸带旁的空气',['向左流','静止','向右流'],2),R('流动档位',1,4,3,'档')],([n,i,k])=>{
    const a=(i-1)*k*13,x=269,y=62;
    return [split('海绵 · 气泡','纸带 · 风向')+
      rect(10,49,162,105,water,5)+rect(21,106,139,45,sand,8,earth)+
      repeat(6,j=>dot(36+(j%3)*51,120+19*Math.floor(j/3),8,j<n?blue:ivory,earth,1.2))+
      repeat(n,j=>bead(41+(j%3)*49,89-23*Math.floor(j/3),6,paper,blue))+
      line(208,y-6,330,y-6,earth,6)+
      (i!==1?repeat(3,j=>arrow(x-64*(i-1),82+24*j,x+(k*14)*(i-1),82+24*j,sea,1.7)):'')+
      tap(1,(i+1)%3,place(x,y,path('M-7 0Q-4 30 -9 77L4 77Q11 35 7 0Z',orange,earth,1.3)+dot(0,0,4,ink),1,-a))+
      track(0,n,6,29,176,122)+track(2,k-1,3,210,176,121),
      '海绵进水 '+n+' 孔，'+(n?'模型冒出 '+n+' 个小泡。':'空隙里有空气。')+'纸带旁空气'+['向左流','静止','向右流'][i]+'，设定 '+k+' 档，纸带'+['向左偏','下垂','向右偏'][i]+'。两条记录相互独立。'];
  }];
  const soilFile=()=>['查看老师提供的同一份土样资料。先核对采集信息，再点开颗粒、孔隙或静置分层图。切换局部放大框，看单一观察能支持哪些描述。示意图不按实际粒径与数量绘制。',[C('资料页',['采集单','土样放大','浸水记录','静置记录'],1),R('选区',1,3,2,'号'),C('附注',['未附','已附'],1)],([i,n,h])=>{
    const records=[['地点','时间','陪同'],['小石子','砂粒','细小颗粒'],['孔隙','气泡','水'],['较粗颗粒','中间层','上层细粒']],
      hints=[['记录来源地点','记清观察时间','由成人陪同，少量取样后放回原处'],['个体较大','可辨单个砂粒','更小颗粒需要放大再看'],['土粒之间留有空隙','进水时部分空气被赶出','水可进入部分孔隙'],['底部多为较粗颗粒','分层为大小不同提供证据','图中细小颗粒集中在上层']],
      x=77,y=[122,91,60][n-1],pile=(u,v,w,z,s,c)=>repeat(26,j=>dot(u+s+(j*37%71)/71*(w-2*s),v+s+(j*31%19)/19*(z-2*s),s*(.68+.12*(j%4)),c,earth,.6));
    return [head(['模拟采集单','放大观察','浸水记录','静置分层'][i],ice)+
      (i?rect(14,40,131,101,i===1?peach:water,7,slate)+
        (i===2?rect(15,107,129,33,amber,4)+repeat(8,j=>dot(24+15*j,123+(j%2)*7,6,earth))+repeat(7,j=>bead(21+17*j,91+j%2*8,5,paper,deep)):
          repeat(3,j=>pile(16,106-30*j,123,28,[6,3,1.25][j],[rock,clay,earth][j])))+
         rect(16,y-13,127,28,'none',4,rose,2):repeat(3,j=>tap(1,j+1,tag(x,[122,91,60][j],['校园花坛','周二上午','老师在场'][j],129,j===n-1?gold:paper))))+
      line(144,y,192,90,slate,1.5,'4 3')+scope(239,89,46)+
      (i===1||i===3?pile(214,65,52,48,[10,5,2][n-1],clay):i===2?n===1?repeat(5,j=>dot(237+24*cos(j*72),88+25*sin(j*72),11,earth)):n===2?bead(238,90,23,paper,blue):drop(237,89,2.25):words(238,93,records[i][n-1],72))+
      words(182,156,h?records[i][n-1]:'附注未打开',232)+track(1,n-1,2),
      '第 '+(i+1)+' 页，第 '+n+' 区。'+(h?records[i][n-1]+'，'+hints[i][n-1]+'。':'先看图再核对附注。')+(i?'需结合多份资料描述土样。':'采集资料和观察资料分别记录。')];
  }];
  register([
    ["science.r841.002","动物传粉与传播种子","动物把花粉带到同种花的柱头上，可以帮助传粉。果实成熟后，动物也能把果实或种子带到别处。判断是哪一种作用，先看动物带走了什么，再看送到了哪里。",'pollenTrip','登记'],
    ["science.soil-air-pore-bubbles","从土粒间排出的气泡推断干松土样含有空气","干松土粒之间有缝隙，可能包含空气。水进入一部分孔隙时可赶出气泡，空白对照能帮助检查是否由倒水本身形成气泡。",'poreWater',0],
    ["science.r835.020","土壤孔隙里的水和空气","土粒之间的小空隙叫孔隙，里面可以有空气，也可以有水。干松的土浸入水中时，水挤出了部分空气，常能看到气泡。原本较湿的土里，部分空隙已被水占据。",'poreWater',1],
    ["science.air-in-pores-and-wind","从孔隙气泡和风认识空气的存在与流动","海绵、粉笔、石头等有孔隙，里面藏着空气；放入水中时气泡冒出，说明空气被水挤出。风是空气的流动，流动的空气能推动风车、纸带和泡泡。瓶内气球要吹大，需要让瓶内空气有地方排出，因为空气占据空间。",'airy','海绵'],
    ["science.soil-components-and-collection","安全采集土壤并用多方法辨认成分","采集土壤要在成年人陪同下用工具少量取，记录地点时间，研究后放回原处并洗手。土壤含腐殖质、黏粒、砂粒、小石子、水和空气等；腐殖质加热会发出煳臭味，干土入水的气泡说明有空气，搅拌静置分层说明颗粒大小不同。土壤为植物提供水、空气和矿物质。",'soilFile','采集']
  ],{pollenTrip,poreWater,airy,soilFile});

  // Star drawings are schematic, separated from the two arbitrary stars
  // used for the inverse-square comparison and the sightline geometry.
  const sparkle=(x,y,r=3,c=ivory)=>place(x,y,fade(.09,dot(0,0,r*2.5,c))+fade(.15,dot(0,0,r*1.55,c))+
      path('M0 -9L1 -1L9 0L1 1L0 9L-1 1L-9 0L-1 -1Z',c)+dot(0,0,r,c));
  const stars=(x,y,w,h,n=39)=>repeat(n,j=>dot(x+(j*53%137)*w/137,y+(j*103%157)*h/157,.48+.12*(j%5),'#b5d6e89c'));
  const links=(points,edges,color=sea,width=1.4)=>edges.map(([i,j])=>line(...points[i],...points[j],color,width)).join('');
  const poleMarker=(x,y,angle,s=1)=>{
    const p=[[0,45],[0,54],[21,55],[19,40],[36,36],[46,26],[59,22]];
    return place(x,y,
      line(0,0,0,45,gold,1.6,'3 4')+links(p,[[0,1],[1,2],[2,3],[3,0],[3,4],[4,5],[5,6]])+
      p.map(([u,v],j)=>sparkle(u,v,j<2?3.1:2.3,j<2?gold:paper)).join('')+
      sparkle(0,0,3.4,gold)+dot(0,0,10,'none',water,1),s,angle);
  };
  const brightness=()=>['左图为北方星空的旋转简图，沿斗口两星向外找圆圈中的北极星。右边另设两颗虚拟星，参考星乙的发光和距离都为 1。忽略遮挡，距离加倍时接收到的光只剩原来的四分之一。形状、字号与星点都不代表实测大小。',[R('北斗转角',0,330,30,'°',30),R('甲的距离',1,6,3,'份'),R('甲的发光能力',1,12,9,'份'),C('比较',['自身发光','接收的光'],1)],([a,d,p,k])=>{
    const ratio=p/(d*d),m=k?ratio:p,max=Math.max(1,m),name=k?'接收到的光':'自身发光',msg=m===1?'两者一样':m>1?'甲更强':'乙更强';
    return [board(navy)+stars(5,9,168,170)+line(176,7,176,191,sea,1.1)+
      words(87,24,'斗口延长 · '+a+'°',161,water)+tap(0,(a+30)%360,poleMarker(87,94,a,.89))+
      words(267,25,name,154,ivory)+repeat(2,j=>{
        const y=61+54*j,v=j?1:m;
        return tap(3,1-k,sparkle(203,y,2+5*Math.sqrt(v/max),j?paper:gold)+
          words(283,y-3,label(j)+'  '+fmt(v,3),111,paper)+bar(224,y+7,113,v,max,j?water:gold,'#354d6e',10));
      })+track(0,a,330,24,178,125)+tag(268,174,msg,148,k?ice:peach),
      '北斗转角 '+a+'°，北极星仍在圆圈中。虚拟甲星距 '+d+' 份，发光 '+p+' 份。按'+name+'比较，甲是乙的 '+fmt(m,3)+' 倍，'+msg+'。'+(k?'比较的是发光能力除以距离的平方。':'再看接收到的光。')];
  }];
  const sightAngle=()=>['左右两幅图看同一对虚拟星。左边俯视模型中的位置，右边是从眼睛处看到的方向。先让观察者在中央，挪动甲星远近，再试横向移动观察者。右图的连线仅为认图标记。模型夸大了视点的移动。',[R('甲星向前距离',2,8,3,'格'),R('观察者左右移动',-2,2,0,'格'),R('甲星初始方向',-15,15,1,'°'),C('认图线',['隐藏','显示'],1)],([d,e,a,k])=>{
    const entries=[[d,a],[7.5,8]],observer=[89+e*14,147],
      positions=entries.map(([r,t])=>[r*sin(t)/cos(t),r]),pts=positions.map(([x,y])=>[89+x*14,147-y*14]),
      dirs=positions.map(([x,y])=>Math.atan2(x-e,y)*180/PI),gap=abs(dirs[0]-dirs[1]),
      separation=Math.hypot(positions[0][0]-positions[1][0],positions[0][1]-positions[1][1]),
      skyX=dirs.map(z=>268+1.23*z);
    return [board(navy)+rect(7,7,163,154,night,7)+frame(19,35,140,112,10,8,'#30556c')+stars(180,15,174,126)+
      words(90,26,'俯视 · '+d+' 格',152,paper)+words(268,26,'同一高度的星点',168,paper)+
      repeat(2,j=>line(...observer,...pts[j],j?water:gold,1.7,'4 3')+sparkle(...pts[j],3.1,j?paper:gold))+
      oval(...observer,10,5,paper)+dot(...observer,4,ink)+
      (k?line(skyX[0],84,skyX[1],84,teal,2,'4 4'):'')+
      repeat(2,j=>tap(3,1-k,sparkle(skyX[j],84,3.8,j?paper:gold)+
        words(266,j?128:54,label(j)+'　'+fmt(dirs[j],1)+'°',149,j?paper:gold)))+
      tag(268,166,'张角 '+fmt(gap,1)+'°',141,ice)+track(1,e+2,4,29,181,119),
      '甲星向前 '+d+' 格，初始方向 '+a+'°。观察者位移 '+e+' 格，所见方向相差 '+fmt(gap,1)+'°，两星实际相距约 '+fmt(separation)+' 格。'+(k?'辅助线只连投影方向。':'隐去线后空间位置不变。')];
  }];
  const starPattern=()=>['转动左边的纸图，让星点与右侧观察窗同向。点开辅助线核对关键星群。这里分别画四个局部识别图，保留认图用的相对位置，不表示具体日期、地点或精确星位。',[C('星图局部',['北斗','腰带三星','织女星','牛郎星'],1),R('转动纸图',0,330,30,'°',30),C('辅助线',['关闭','展开'],1),C('对照姿态',['原向','转过90°','转过180°'],1)],([i,a,h,k])=>{
    const maps=[
      ['大熊座','四星组成斗身，另外三星像柄',[[-52,0],[-48,20],[-17,20],[-16,-5],[4,-7],[27,-20],[50,-21]],[[0,1],[1,2],[2,3],[3,0],[3,4],[4,5],[5,6]],[0,1]],
      ['猎户座','亮度显眼的三颗星近乎排成一线',[[-25,-39],[32,-41],[-17,7],[0,1],[17,-4],[-22,38],[28,32]],[[0,2],[2,3],[3,4],[4,1],[2,5],[4,6]],[2,3,4]],
      ['天琴座','织女星是显眼的亮星',[[-31,-31],[-3,-18],[20,-28],[-12,2],[12,36],[34,18]],[[0,1],[0,2],[1,2],[1,3],[3,4],[4,5],[5,1]],[0]],
      ['天鹰座','牛郎星是显眼的亮星',[[21,-12],[32,-21],[9,-3],[-13,9],[-38,-23],[-10,42],[-46,22]],[[1,0],[0,2],[2,3],[4,3],[3,5],[3,6]],[0]]
    ],[name,note,points,ls,accent]=maps[i],delta=(90*k-a+360)%360;
    const chart=(x,z,j)=>tap(j?3:1,j?(k+1)%3:(a+30)%360,
      dot(x,92,65,night,sea,1.2)+place(x,92,(h?links(points,ls):'')+
      points.map(([u,v],r)=>sparkle(u,v,accent.includes(r)?3.3:1.7,accent.includes(r)?gold:paper)).join(''),.97,z));
    return [board(navy)+stars(6,4,346,192)+chart(89,a,0)+chart(269,90*k,1)+
      words(88,21,'纸图 '+a+'°',151,water)+words(271,21,'观察窗 '+90*k+'°',161,paper)+
      track(1,a,330,27,181,126)+tag(268,179,delta?'姿态待调':name,135,delta?peach:mint),
      '纸图 '+a+'°，观察窗 '+90*k+'°，'+(delta?'再顺时针转 '+delta+'° 可重合。':'姿态相合。')+(h?'连线辅助辨认。':'只看星点。')+name+'，'+note+'。'];
  }];
  register([
    ["science.star-brightness-distance-and-constellations","用星座和北极星辨认星空并理解亮度与距离","为了便于识别星空，古人把看起来位置相近的星星联系起来，形成星座；现代把全天划分为 88 个星座。星座是视线方向上的投影，组成星座的星实际距离可能相差很远。北极星位于北方天空，几乎不随时间改变位置，可利用北斗七星勺口两星延长约 5 倍找到。星星看起来的亮度与它的实际发光能力和距离都有关。",'brightness','北方'],
    ["science.stars-constellation-pattern-not-depth","从相对方向和星点形状识别图案并区分视线投影与真实距离","星座图记录从地球看去星点之间的方向关系。图案相近有助识别，但相邻星在空间中未必离得近，也未必发出同样亮度的光。",'sightAngle','视线'],
    ["science.r841.006","用星图辨认亮星和星座","织女星是天琴座的亮星，牛郎星是天鹰座的亮星。辨认星座可找有特点的星群，北斗七星在大熊座，猎户座的“腰带”由近乎排成一线的三颗亮星组成。",'starPattern','亮星']
  ],{brightness,sightAngle,starPattern});

  const paperStrip=q=>['两条干纸来自不同样品。把时间调到相同位置，从蓝色水面向上数湿了几格。改变乙的开始时间或宽度，还能公平比较吗？'+(q?'小格是这次的记录。':'再用同样大小的另一对干纸条读耐拉记录。耐拉和爬水快慢要分开看。'),[R('观察时间',0,6,3,'段'),C('乙纸条',['同时开始','晚一段开始','宽了一倍'],q?1:0),...(q?[]:[C('看记录',['湿痕','干纸受拉']),R('拉力',1,6,4,'格')])],([n,k,h=0,f=0])=>{
    const tall=[0,2,3,4,4,5,5],short=[0,1,2,2,3,3,4],heights=[tall[n],short[Math.max(0,n-(k===1?1:0))]],
      limits=[3,k===2?6:5],fair=h?k!==2:k===0;
    return [head((h?'拉力 '+f+' · 湿痕另记第 '+n+' 段':'湿痕 · 第 '+n+' 段'+(q?'':' · 另记拉力 '+f))+(fair?' · 能比较':' · 条件有别'),ice)+
      repeat(2,j=>{
        const x=89+180*j,w=j&&k===2?64:32,l=heights[j],broken=f>limits[j],s=broken?8:0,
          strip=rect(x-w/2,42,w,98,ivory,2,earth)+repeat(5,z=>line(x-w/2+4+w*.18*z,48,x-w/2+4+w*.18*z,134,'#dbc499',.9));
        return (h?
          rect(x-w/2,48,w,32-s,peach,1,earth)+rect(x-w/2,80+s,w,28,peach,1,earth)+
          (broken?path('M'+(x-w/2)+' 74l8 -5 7 6 9 -6 8 5','none',earth,1.4):'')+
          arrow(x,62,x,40,clay)+arrow(x,91,x,108+f*3,clay):
          strip+rect(x-w/2+1,125-l*15,w-2,l*15+12,water,0)+
          repeat(6,z=>line(x-w/2-9,125-z*15,x-w/2+6,125-z*15,slate,1.3))+
          rect(x-73,125,146,15,'#91d0e5bd',1)+line(x-73,125,x+73,125,blue,2.4)+
          arrow(x+63,125-l*15,x+w/2+6,125-l*15,teal,1.9))+
          tap(1,(k+1)%3,words(x,155,label(j)+' · '+(h?broken?'已断':'没断':l+' 格'),128));
      })+track(h?3:0,h?f-1:n,h?5:6),
      (h?'拉力 '+f+' 格，甲'+(f>limits[0]?'已断':'未断')+'，乙'+(f>limits[1]?'已断':'未断')+'。湿痕另记在第 '+n+' 段。':
        '第 '+n+' 段。甲湿 '+heights[0]+' 格，乙湿 '+heights[1]+' 格。')+
      ['两条纸同时开始。','乙晚一段开始。','乙比甲宽。'][k]+(fair?h?'比较同宽干纸谁先断。':n?'这次记录中甲湿痕较高。':'都刚开始。':'改成一样宽、同时开始再比。')+(q||h?'':'另测干纸，拉力为 '+f+' 格。')];
  }];
  const tinyGap=q=>['观察同一液面上的材料剖面，蓝色表示已润湿的小空隙。控制观察时刻，再切换连通性和能否被水润湿。模型只让水沿图中相通的细缝移动，湿痕高度单位为格。',[R('观察时刻',0,6,q?4:5,'段'),C('空隙',['连续','中间断开','没有连通孔'],q?0:1),C('材料',['容易润湿','不易润湿']),R('查看高度',1,6,3,'格')],([n,k,h,m])=>{
    const r=h||k===2?0:Math.min([0,2,3,4,4,5,6][n],k?2:6),y=147-16*m,
      apparent=k===2?'无连通孔':k===1&&m===3?'空隙断开':m<=r?'已经湿了':'尚未润湿';
    return [head('放大第 '+m+' 格 · '+apparent,ice)+
      rect(29,42,123,116,ivory,4,earth)+rect(12,147,159,12,water,2)+
      repeat(6,j=>{
        const v=131-16*j;
        return tap(3,j+1,repeat(6,t=>rect(39+t*18,v,6,16,j<r?teal:k===2||k&&j===2?ivory:fog,0))+
          rect(32,v,116,15,'transparent',0)+words(18,v+12,j+1,24,slate,12));
      })+line(12,147,171,147,deep,2.2)+rect(29,y,123,16,'none',2,rose,2)+
      line(153,y+8,201,97,clay,1.7,'4 3')+scope(258,96,55,ivory)+
      (k===2||k&&m===3?repeat(5,j=>line(228,77+10*j,286,77+10*j,amber,7)):
        repeat(4,t=>path('M'+(226+t*20)+' 70q12 12 3 25t5 29','none',amber,10))+
        (m<=r?repeat(3,t=>path('M'+(235+t*20)+' 72q12 12 3 25t5 25','none',blue,7)):''))+
      track(0,n,6,25,179,159)+tag(277,177,'湿痕 '+r+' 格',120,r?mint:peach),
      '第 '+n+' 段，'+['空隙连续','第 3 格断开','没有连通孔'][k]+'，'+(h?'不易被水润湿。':'易被水润湿。')+'湿痕到 '+r+' 格，第 '+m+' 格'+apparent+'。'+(k===1?'本图不计水绕开断点的路径。':'只比较图中的材料。')];
  }];
  const beamArt=(x,y,s,form,sag,open,patch,load)=>place(x,y,
    rect(-66,45,132,8,slate,2)+repeat(2,j=>rect(-58+j*102,3,14,44,mint,1,teal,1.3))+
    path('M-59 1Q-1 '+(1+2*sag)+' '+(59-open)+' 1','none',clay,form?9:4)+
    (form?repeat(3,j=>path('M-57 '+(-2+j*3)+'Q-1 '+(-2+j*3+2*sag)+' '+(58-open)+' '+(-2+j*3),'none',peach,1.4)):'')+
    (open?arrow(57-open,-10,57,-10,rose,1.7):'')+
    (patch===1?path('M29 1L50 22H52V0Z',gold,earth):patch===2?line(-21,sag+4,21,sag+4,orange,4):'')+
    repeat(load,j=>rect(-20+10*(j%4),sag-14-10*Math.floor(j/4),9,9,j%2?orange:gold,1,earth,.75)),s);
  const connection=()=>['读一组纸桥样架的模拟记录。拖动相同载荷，观察右端接口和梁板哪一处先改变。保留原样的同时，只改一处加固位置。数值只代表此组记录。',[R('放置重块',0,8,5,'块'),C('原有薄弱处',['右端接口','梁板']),C('乙的改动',['原样','加固接口','加固梁板'],2),C('观察',['整座','放大首变处'])],([n,k,a,h])=>{
    const limits=[4,a===k+1?7:4],msg=['原样','加固接口','加固梁板'][a];
    return [head((k?'梁板折弯':'右端张开')+' · '+(h?'局部':'整体'),ice)+repeat(2,j=>{
      const x=89+j*181,over=n>=limits[j],o=over&&k===0?20:0,d=over&&k===1?18:1,p=j?a:0;
      return (h?scope(x,92,47)+place(x,88,k?
        path('M-33 -2L0 '+d+'L33 -2','none',clay,6)+(p===2?line(-18,7,18,7,gold,4):''):
        rect(4,2,15,34,mint,1,teal)+line(-31,-1,15-o,-1,clay,5)+(p===1?path('M-11 1L11 22V1Z',gold,earth):'')):
        beamArt(x,82,1.03,0,d,o,p,n))+
        tap(3,1-h,words(x,154,(j?'乙':'甲')+' · '+(over?'出现变化':'未见变化'),155,over?rose:ink));
    })+track(0,n,8),
      '当前 '+n+' 块，乙'+msg+'。'+(h?'看局部。':'看整桥。')+'原架第 '+limits[0]+' 块先见'+(k?'梁板折弯':'接口张开')+'，乙第 '+limits[1]+' 块。'+(limits[1]>4?'这一改动推迟了首次变化。':'相同条件下起始载荷未变。')];
  }];
  const corrugation=()=>['对读两座纸桥的模拟表。左边是平纸，右边是同样纸张沿跨度方向折出纵向折痕的纸桥。换纸张数或跨度，再看承重差还能不能只归于形状。上限来自课堂假设，不用于真实工程。',[R('每座的载荷',0,8,4,'块'),C('乙的用纸',['与甲相同','多一张']),C('乙的跨度',['与甲相同','缩短']),C('视图',['侧面','横截面'])],([n,a,b,h])=>{
    const limits=[3,5+a+b],fair=!a&&!b;
    return [head(h?'横截面 · 垂直于跨度':'相同位置加载',ice)+repeat(2,j=>{
      const x=90+179*j,over=n>limits[j],u=over?15:Math.min(n,j?2:3);
      return (h?place(x,73,j?repeat(a+1,v=>path('M-48 '+(10+v*6)+'l16 -20 16 20 16 -20 16 20 16 -20 16 20','none',clay,3)):line(-3*Math.hypot(16,20),0,3*Math.hypot(16,20),0,clay,3))+
        words(x,118,j?a?'两张纸':'一张纸':'一张纸',132):beamArt(x,80,j&&b?.84:1.06,j,u,0,0,n))+
        tap(3,1-h,words(x,153,(j?'折纸':'平纸')+' · 上限 '+limits[j]+' 块',162,over?rose:ink));
    })+track(0,n,8),
      (h?'横截面。':'侧面。')+'各放 '+n+' 块，'+(n<=3?'两座都未超限。':n<=limits[1]?'仅平纸超过上限。':'都超过上限。')+
      (a?'乙多用一张。':'用纸相同。')+(b?'乙跨度短。':'跨度相同。')+(fair?'本组可以比较形状。':'额外条件也改变，不能只归因于形状。')];
  }];
  register([
    ["science.compare-paper-tearing-and-wet-front-under-matched-conditions","同条件比较纸条耐拉和湿痕上升的快慢","观察不同纸样可先看表面、揉或撕后的样子以及放大镜下的纤维。比较哪种纸更耐拉，可以用同宽同长、状态相近的干纸条，观察同一试法下谁先断。比较水沿纸上升的快慢，用大小相近的干纸条同时浸入同一深度，在相同时间从水面比湿痕高度。湿痕上升较快不能直接说明纸能吸的水更多或更耐拉。包装、书写或挡水各有不同要求，要看对应的记录。",'paperStrip',0],
    ["science.r835.050","纸条上的水印爬多高","比较两种纸条上的水印，要让纸条一样宽，浸入水里一样深，还要同时开始、同时看。",'paperStrip',1],
    ["science.capillary-water-wick","用细空隙解释吸水材料中的水移动","水可以在适合的细小孔隙里上升或沿材料移动。不同材料的孔隙大小与亲水性会改变效果。",'tinyGap',0],
    ["science.r835.080","细小空隙与水的移动","在容易被水润湿的材料中，水能沿相连的细小空隙移动。比较吸水表现时，可记录相同时间内湿痕上升的高度。",'tinyGap',1],
    ["science.joint-reinforcement-holds-load","从松动和断口判断结构需要加固的连接位置","搭好的模型可能在纸板上折弯，也可能在两件材料交界处张开。应先记录哪儿首先出现变化，再改动相应部位，用同样方式测试。",'connection','断口'],
    ["science.mechanical-support-shape","比较结构形状对承重的影响","材料相同的结构可因形状不同而表现出不同的承重能力。比较时要保持材料用量、跨度和加载方式一致。",'corrugation','波纹']
  ],{paperStrip,tinyGap,connection,corrugation});

  // Source attribution only. Relative indices and counts are fictional;
  // the arrows describe a single contribution, not a real forecast.
  const pathway=()=>['在同一场景切换风向或水流，分别看两侧测点。先保存一组，再只改变源头输入。换一次背景读数，比较单点读数和两点差值能支持的判断。假定背景相同且只有中间一个额外来源，数字为相对读数。',[C('传输条件',['风向右','风向左','水流向右']),R('源头贡献',0,8,6,'格'),R('本次背景',1,5,2,'格'),C('查看',['甲点','乙点','双点差值'],2)],([i,p,b,k])=>{
    const downstream=i===1?0:1,y=i===2?112:73,s=downstream?1:-1,levels=[b+(!downstream?p:0),b+(downstream?p:0)],
      where=j=>i===2?(j===downstream?'下游':'上游'):(j===downstream?'下风侧':'上风侧');
    return [board(ice)+rect(0,106,360,94,grass,0)+(i===2?rect(0,95,360,39,water,0):'')+
      repeat(2,j=>tap(3,j,tag(67+227*j,20,label(j)+' · '+where(j),117,k===j?ocean:paper,k===j?paper:ink)+
        line(65+230*j,42,65+230*j,121,slate,2,'3 3')+
        rect(44+230*j,52,42,38,paper,6,sea)+bar(48+230*j,78,34,levels[j],13,blue,fog,6)+
        words(65+230*j,71,levels[j],30)))+
      factory(180,i===2?68:86,1.03)+
      (i===2?path('M180 82V113H211','none',slate,7):'')+
      repeat(p*3,j=>dot(186*s+(s===1?0:360)+s*(8+74*(j+.5)/(3*p)),y+(j*31%19)-9,2+j%3,'#926844bd'))+
      arrow(183-s*73,i===2?124:38,183+s*73,i===2?124:38,deep,2.5)+
      tag(177,149,k<2?label(k)+' · '+levels[k]+' 格':'两侧相差 '+p+' 格',220,k===2?mint:paper)+track(1,p,8),
      ['风向右','风向左','水流向右'][i]+'，背景 '+b+' 格，源头增加 '+p+' 格。'+(k===2?'双点差为 '+p+' 格。':label(k)+'在'+where(k)+'，读数 '+levels[k]+'。')+
      '同方向、同背景下复查，更容易看出源头变化。'];
  }];
  const schoolAudit=()=>['校园小组想减少球场边遗落的纸包装。翻阅行动前后相同星期的五份记录，比较同一地点与换地点复查有什么差别。只统计看到的件数，不把一次变化直接说成某项行动的结果。',[R('累计观察',1,5,3,'天'),C('行动方案',['设置回收点','更换灯具']),C('复查位置',['球场边','走廊']),C('复查指标',['纸包装','水表读数'])],([n,a,b,k])=>{
    const before=[9,7,12,6,10],after=b?[1,3,2,5,1]:[5,5,4,7,4],u=sum(before.slice(0,n)),v=sum(after.slice(0,n)),d=v-u;
    return [head((a?'更换灯具':'设置回收点')+' · '+(b?'走廊复查':'原点复查'),ice)+
      words(92,54,'前 · 球场边',151,ocean)+words(268,54,k?'后 · 用水记录':'后 · 纸包装',151,forest)+
      repeat(5,j=>{
        const x=46+66*j,z=after[j];
        return tap(0,j+1,fade(j<n?1:.25,rect(x-20,136-5*before[j],18,5*before[j],blue,2)+
          (k?words(x+10,128,'?',32,clay):rect(x+2,136-z*5,18,z*5,teal,2))+
          words(x-11,131-5*before[j],before[j],26,ocean,13)+(k?'':words(x+11,131-z*5,z,25,forest,13)))+
          words(x,154,'第 '+(j+1)+' 天',65));
      })+track(0,n-1,4,46,180,264),
      '累计 '+n+' 天，原记 '+u+' 件。'+(k?'水表和件数口径不同，不能合并。':(b?'走廊':'原点')+'记录 '+v+' 件，'+(b?'地点不相同。':'相差 '+abs(d)+' 件，后一组'+(d<0?'较少。':d>0?'较多。':'相同。')))+
      (a?'照明变化没有直接针对纸包装。':'回收点针对纸包装，再查人流和清扫时间。')];
  }];
  const nitrogenDiet=()=>['追踪图中一条可能的取食路径。沿数字标记前进，切换追踪氮元素或能量，观察分解以后箭头能否回到起点。比较植物直接进入分解环节和先经过动物的支路。',[C('追踪',['氮元素','能量']),C('支路',['植物残体','动物取食'],1),R('路径位置',1,5,3,'站')],([k,a,n])=>{
    const loc=k?[[37,58],[124,93],[229,70],[300,108],[264,159]]:[[37,149],[124,94],[229,70],[307,134],[151,151]],
      pts=a?loc:[loc[0],loc[1],[200,115],loc[3],loc[4]],
      names=k?['太阳辐射','植物储能',a?'取食转移':'植物残体','分解者获得能量','热量散出']:['含氮无机盐','植物合成',a?'动物取食':'植物残体','分解','无机氮'],
      details=k?['太阳提供能量','部分能量储存于有机物中',a?'取食使部分能量传到动物':'残体中还有化学能','分解者可利用这部分能量','能量以热等形式散出，不构成循环']:
        ['土壤中的可用氮','植物吸收含氮无机盐，合成蛋白质等',a?'动物由取食获得含氮物质':'含氮物质留在植物残体中','残体或排出物中的有机物被分解','部分氮回到土壤无机物中，可被再次利用'];
    return [board(ice)+rect(0,133,360,67,'#b7875c',0)+
      repeat(24,j=>dot(12+337*(j*43%71)/71,138+(j*29%19),1.7,earth))+
      path('M119 132l-11 19m11 -19l9 18m-9 -18v19','none',ivory,2.2)+sprig(119,131,3)+
      (a?squirrel(230,83,.86)+nut(256,89,.72):leafBlade(225,119,.74,-82,amber))+
      repeat(3,j=>leafBlade(280+24*j,137,.45,-25+j*9,amber))+
      (k?dot(37,58,22,gold)+repeat(4,j=>arrow(62+j*64,118,60+j*64,96,orange,1.5)):'')+
      repeat(4,j=>arrow(...pts[j],...pts[j+1],j<n-1?k?orange:teal:slate,2.5))+
      (!k?arrow(...pts[4],...pts[0],teal,1.9):'')+
      repeat(5,j=>tap(2,j+1,dot(...pts[j],11,n===j+1?gold:paper,ink,1.3)+words(pts[j][0],pts[j][1]+5,j+1,20)))+
      tag(180,20,(k?'能量':'氮')+' · '+names[n-1],265,ocean,paper)+track(2,n-1,4,37,182,282),
      (a?'经动物取食。':'经植物残体。')+'第 '+n+' 站，'+details[n-1]+'。'+(k?'箭头只表示一条能量流向。':'氮元素可以循环利用。')];
  }];
  const coolingRock=()=>['沿地下和地表两条路线，查看熔融物冷却的图示。翻到同阶段的放大图，再与一份碎屑沉积的记录对照。观察位置和纹理只作线索，不能只靠颜色命名。',[C('样本记录',['地下冷却','地表冷却','碎屑固结']),R('形成阶段',1,4,2,'段'),C('观察',['位置','放大'],1)],([i,n,k])=>{
    const u=(n-1)/3,side=i===1,detritus=i===2,loc=detritus?[116,92+37*u]:side?[[80,131],[90,85],[119,73],[135,87]][n-1]:[81,130],
      term=detritus?['碎屑','搬运','沉积','固结'][n-1]:side?['岩浆','向上移动','熔岩冷却','岩浆岩'][n-1]:['地下岩浆','冷却开始','逐渐凝固','岩浆岩'][n-1],
      color=detritus?sand:[red,orange,clay,slate][n-1];
    return [head(term+' · 第 '+n+' 段',ice)+
      path('M0 94H37L87 50L109 51L148 94H185V158H0Z','#a57553',earth)+
      path('M0 104L185 112V158H0Z','#785043')+
      (detritus?repeat(4,j=>line(15,121+8*j,170,124+8*j,j%2?amber:peach,3)):
        oval(80,131,45,14,side?clay:color,earth,1.4)+
        (side&&n>1?path(n===2?'M79 129L90 85':'M79 129L95 51L139 91','none',n===4?slate:orange,9):''))+
      tap(2,1-k,halo(...loc,13)+line(loc[0]+13,loc[1],211,95,slate,1.5,'3 3'))+
      scope(269,97,57,color)+
      (k?detritus?repeat(5,j=>repeat(6,r=>oval(238+r*12,71+j*(10+4*(1-u)),5,4,amber,earth))):
        repeat(Math.round((i?64:17)*u),j=>{
          const r=34*Math.sqrt((j*11%61)/61),a=j*137;
          return place(268+r*sin(a),96+r*cos(a),path('M-7 -5L1 -9L8 -2L5 7L-5 6Z',[ivory,rock,slate,peach][j%4],earth,1),i?.5:1.2,a);
        }):tag(269,96,detritus?'沉积区':side&&n>=3?'地表':'地下',87))+
      track(1,n-1,3),
      (k?'放大纹理。':'查看位置。')+'第 '+n+' 段，'+term+'。'+(detritus?'本例经历碎屑沉积、固结。':side?'岩浆流出地表称熔岩，冷却后也可形成岩浆岩。':'岩浆在地下冷却、凝固也能形成岩浆岩。')];
  }];
  register([
    ["science.pollution-identify-source-pathway-and-control","从来源、传播路径和受影响对象评价空气与水污染措施","机动车和工地等可能影响空气质量，细颗粒物等会影响呼吸健康；风向和背景也会改变读数。水污染可来自污水或雨水冲刷带入的物质，要看流向和上游背景。措施宜针对来源，之后用相近条件及与目标匹配的指标复核。外观看着清澈、一次读数下降都不足以证明风险消失。",'pathway','路径'],
    ["science.environment-sign-action-reason-test","把具体环境问题、证据、建议行动与复查指标连成一条线","清楚的倡议要指出具体问题、给出可信证据、建议可执行的行动。能说明以后对比什么指标，则有助于检验建议效果。",'schoolAudit','回收'],
    ["science.r835.041","食物中的氮从哪里来","植物可从土壤中吸收含氮的无机盐，用于合成蛋白质等有机物。动物通过取食获得含氮物质。生物的遗体和排出物中的含氮有机物经过分解，部分氮能重新进入土壤中的无机物。",'nitrogenDiet','循环'],
    ["science.r843.002","岩浆冷却形成的岩石","岩浆在地下冷却，或喷出地表成为熔岩后冷却，都可以凝固成岩浆岩。花岗岩和玄武岩是常见的岩浆岩。分辨岩石成因要看它经历了什么变化。",'coolingRock','冷却']
  ],{pathway,schoolAudit,nitrogenDiet,coolingRock});

  // Version checks keep the underlying anatomy in the same positions.
  // A label, a ray and a signed contribution are independent evidence.
  const lungEdit=()=>['比较同一幅肺部图的两个版本。左侧为初版，右侧从初版逐项补上缺少的标签。点标记查看反馈，核对“补完气管和支气管”的建议有没有落实。',[R('初版标签',0,2,0,'项'),R('新版尝试补入',0,3,2,'项'),C('核对位置',['气管','支气管','肺'],1)],([a,b,k])=>{
    const count=Math.min(3,a+b),names=['气管','支气管','肺'],parts=[[0,-36],[-15,10],[46,33]],tips=[[49,-35],[-54,-13],[46,61]];
    return [split('初版 · '+a+' 项','新版 · '+count+' 项')+
      repeat(2,j=>place(91+178*j,94,lungs(0,0,.87)+repeat(3,z=>{
        const [x,y]=parts[z],[u,v]=tips[z],found=(j?count:a)>z;
        return tap(2,z,line(x,y,u,v,z===k?rose:slate,1.7,'3 2')+
          (z===k?halo(x,y,7):dot(x,y,3,fog,ink))+tag(u,v,found?names[z]:'?',z===1?62:57,z===k?peach:paper));
      })))+track(1,b,3,28,181,128)+words(267,188,'新增 '+(count-a)+' 项',148),
      '初版 '+a+' 项，尝试补 '+b+' 项，去掉重复后新增 '+(count-a)+' 项。'+names[k]+(k<a?'初版已有。':k<count?'在新版补上。':'仍缺标签。')+(count>=2?'两处建议都落实了。':'继续核实两处建议。')];
  }];
  const eyeView=(x,y,h,version,k)=>place(x,y,
    path('M39 -10L62 -7L64 6L37 4Z',amber,earth,1.2)+
    dot(0,0,42,paper,clay,3)+
    path('M-29 -31Q-60 0 -29 31Q-46 -1 -29 -31Z',water,deep,1.2)+
    path('M-32 -27L-32 -6M-32 6L-32 27','none',teal,4)+
    path('M13 -37Q47 -27 39 10Q34 31 11 37','none',clay,3)+
    oval(-24,0,7,21,water,deep,1.4)+
    arrow(-80,18*h,-80,-18*h,rose,2.5)+arrow(34,-13*h,34,13*h,ocean,2.5)+
    (version>1?line(-80,-18*h,34,13*h,orange,1.7,'3 2')+
      path('M-80 '+(-18*h)+'L-23 '+(-4*h)+'L34 '+(13*h),'none',ochre,1.25):'')+
    (version?line(-24,0,-47,43,slate,1.4)+tag(-38,51,'晶状体',74,mint):'')+
    (k===0?halo(-24,0,13):k===1?halo(34,0,17):''),.92);
  const eyeEdit=()=>['给成像图改稿。红箭头表示物体，蓝箭头表示视网膜上的像。翻转物体、补名称和辅助线，分别核对成像图与合作记录。线条仅辅助判断倒立关系，不是精确的光学作图。',[C('物体方向',['向上','向下']),C('修订',['未改','补部件','再补辅助线'],1),C('小组记录',['空缺','仅有姓名','有分工和成果']),C('看证据',['晶状体','成像','合作'])],([a,b,c,k])=>{
    const log=['没有日志','只有姓名','分工和成果可查'][c],h=a?-1:1;
    return [split('原稿','修订稿')+eyeView(98,91,h,0,k)+eyeView(276,91,h,b,k)+
      tap(2,(c+1)%3,tag(180,176,'合作资料 · '+log,264,k===2?gold:ice)),
      '红箭头向'+(a?'下':'上')+'，像的方向相反。'+['修订稿未改。','补了晶状体标签。','补了晶状体标签和辅助线。'][b]+
      log+'。'+[b?'晶状体名称可查。':'请补晶状体标注。','对照两个箭头看方向。',c===2?'可逐人核实工作。':'还不能判断分工。'][k]];
  }];
  const projectFile=q=>['查看小组制作呼吸系统展板留下的模拟资料。先选职责，再找出能检查这一项的交付物，拖动已核对记录的数量。比较只有分工表和附有成果时可以填写的评价。',[C('职责',['核对图名','图源整理','观察计数'],q?1:2),C('查阅成果',['图名清单','出处目录','观察表'],q?2:1),R('已核对条数',0,4,2,'条'),C('资料',['只有分工','附成果'],1)],([i,k,n,h])=>{
    const titles=['图名对照','图片出处','观察数量'],jobs=['核对图名','图源整理','观察计数'],data=[['气管','支气管','肺','膈'],['教材插图','小组自绘','课堂板书','教材插图'],['甲 3 处','乙 2 处','丙 4 处','丁 1 处']][k],
      ready=i===k&&h,highlight=ready&&n===4;
    return [head(jobs[i]+' · '+titles[k],ice)+
      tap(0,(i+1)%3,person(46,118,ready?teal:slate,1.6)+words(54,147,jobs[i],102))+
      line(75,94,129,94,ready?teal:rose,2.2,ready?'':'4 3')+
      repeat(4,j=>tap(2,j+1,rect(127,42+30*j,212,28,h&&j<n?mint:paper,4)+
        words(161,62+30*j,j+1+' 号',61)+words(250,62+30*j,h?data[j]:'未附',106)+
        (h&&j<n?path('M309 '+(58+30*j)+'l5 5 10 -13','none',forest,2.4):dot(317,57+30*j,4,fog))))+
      track(2,n,4,27,182,125)+tag(263,181,highlight?'四条已核':!ready?'需补证据':'待查 '+(4-n)+' 条',132,highlight?mint:peach),
      '核查'+jobs[i]+'。所选'+titles[k]+'，标出 '+n+' 条。'+(!h?'目前只有分工表，不能核实完成数。':i!==k?'这份资料更适合检查'+jobs[k]+'，请换到'+titles[i]+'。':n<4?'还差 '+(4-n)+' 条待核。':'该栏目四条均已查过，仍要另查其他职责。')];
  }];
  const atlasIndex=q=>['查阅虚构的图册索引。'+(q?'同一节有一张表和两幅图。核对表行与图的编号，点图上的引线看它指向什么。':'两张连续插图分列在相邻页。移到另一页，再对照图号、结构或公共标志找回图注。')+'数字只用于这份图册定位。',[R('图册页码',32,q?34:33,q?34:32,'页'),C('索引栏',q?['图 5-2','图 5-3','表 5-2']:['图 5-2','图 5-3'],q?0:1),C('核对',['编号','内容','局部'],1),R('局部序号',1,2,1,'号')],([p,i,k,n])=>{
    const m=p-32,names=['支气管示意','公共标志','资料分类表'],ids=['图 5-2','图 5-3','表 5-2'],
      details=[['气管','支气管'],['禁止圆圈','斜线'],['结构图','标志图']][m],point=[[[86,63],[102,105]],[[86,55],[107,113]],[[153,73],[153,110]]][m][n-1];
    return [head('图册第 '+p+' 页 · '+ids[m],ice)+
      (m===2?repeat(2,j=>tap(3,j+1,tag(84,73+37*j,'第 '+(j+1)+' 行 · '+details[j],142,n===j+1?gold:paper))):
        tap(3,3-n,(m?noSmoke(86,93,1):lungs(86,95,.91))+(k===2?halo(...point,10):'')))+
      line(...point,178,105,k===2?rose:slate,1.5,'3 3')+tap(1,(i+1)%(q?3:2),
        tag(258,68,ids[i]+' · '+names[i],177,i===m?mint:peach))+
      tag(258,109,[ids[m],names[m],details[n-1]][k],159,paper)+
      words(259,152,'局部 '+n+' 号',133)+track(0,p-32,q?2:1),
      '当前第 '+p+' 页，所查索引为'+ids[i]+'。'+(i===m?'编号相合。':'应转到第 '+(32+i)+' 页。')+
      ['编号指向整幅图或整张表。','本页主题是'+names[m]+'。','第 '+n+' 处指向'+details[n-1]+'。'][k]+(k!==2?'另选局部 '+n+' 号。':'')];
  }];
  register([
    ["biology.bnu-seven-lower-folio-142","对照作品前后版本检查修订依据","反思表把初版材料、建议和改进信息关联起来。",'lungEdit','新版'],
    ["biology.bnu-seven-lower-folio-147","区分成像展示效果与合作评价","活动末页分列视觉效果、团队合作和反思内容。",'eyeEdit','成像'],
    ["biology.bnu-seven-lower-folio-143","把小组职责与可检查成果配对","实践记录表分别保留分工、完成情况和反思。第143页实践表分别记录完成情况、分工合作和反思改进。可复核的结果要有观察数据，缺项应在反思时说明。",'projectFile',0],
    ["biology.jishao-eight-upper-project-feedback","让班级交流中的评价对应具体分工和成果","读交流要求时，把小组分工、展示作品和改进依据逐项对照。 小文负责图源，图片清单上的出处就是能核查的成果。",'projectFile',1],
    ["biology.jishao-eight-upper-figure-number","给连续卫生插图找回各自的图注","阅读连续两幅图时按图号回查各自图题，不能把序号当成统计值。 图序是查找图的标记，不能推算调查人数或持续时间。",'atlasIndex',0],
    ["biology.suke-r356-label-in-a-diagram","辨别卫生资料中指向整图的图号与表格行号","同一页既有分类表，又有带编号的结构示意图，两类编号的用途不同。表号标识一张表，图号指向一幅图。图号中的数字不能直接读成图中物体的数量或大小。",'atlasIndex',1]
  ],{lungEdit,eyeEdit,projectFile,atlasIndex});

  // Passive reading of supplied food illustrations. No preparation or
  // handling workflow is part of this activity.
  const foodArchive=()=>['只阅读两份食品资料。拖动放大窗，在成品图上找出能直接观察的特征，再翻阅附带的微生物和产物说明。记录中的解释不能只靠成品外观得出。',[C('资料页',['面包','酸奶']),R('取景位置',1,3,2,'处'),C('资料层',['外观','微生物','产物作用'],2)],([i,n,k])=>{
    const x=55+37*(n-1),y=100-(n===2?22:0),obs=i?['容器边缘','乳白色','杯内表面']:['外皮','内部孔隙','切面边缘'],
      desc=i?['乳酸菌','产生乳酸','酸味来自资料描述']:['酵母菌','产生二氧化碳','气体使面团膨松'],focus=n===2;
    return [head((i?'酸奶':'面包')+' · '+['成品图','附页信息','作用说明'][k],ice)+
      (i?path('M31 56H151L141 141H41Z',water,deep,2)+path('M38 63H144L135 136H47Z',paper)+oval(91,59,60,13,snow,sea,1.3)+oval(91,60,50,8,paper):
        path('M35 132V101Q16 87 29 67Q61 30 97 47Q137 36 156 72Q159 91 148 95V132Z',amber,earth,2)+
        path('M46 125V96Q29 77 52 67Q73 49 96 61Q122 48 142 75Q149 89 137 92V125Z',sand)+
        repeat(26,j=>oval(54+(j*43%83),70+(j*17%44),3.7+(j%4)*.8,3,ivory,amber,.9)))+
      tap(1,n%3+1,halo(x,y,18)+line(x+18,y,203,98,slate,1.8,'3 3'))+
      scope(258,96,53,i?ivory:sand)+
      (i?focus?dot(258,96,42,paper):oval(261,97,42,34,paper,water,6):
        repeat(focus?10:4,j=>oval(259+30*cos(j*137),94+30*sin(j*137),7+j%5,6+j%3,ivory,amber,.9))+
        (focus?oval(256,93,13,10,snow):path('M235 65Q216 94 235 122','none',clay,7)))+
      track(1,n-1,2,28,179,119)+tag(258,178,k?desc[k-1]:obs[n-1],177,k?mint:paper),
      '观察第 '+n+' 处，记录'+obs[n-1]+'。'+(k===0?'只看成品还不能辨认微生物。':k===1?'附页写明'+desc[0]+'参与。':desc[0]+desc[1]+'。'+desc[2]+'。')];
  }];
  const originalColor=()=>['查看编绘的三张颜色记录。点选同一样品的原色，再对照检测图与已知样本。试着遮住一种证据，检查还可以作出多强的判断。图示用词和颜色同时给出，活动只读已有记录。',[C('资料',['出现深色','原本深色','颜色不变']),C('记录状态',['齐全','缺原色','缺已知样本']),C('已知样本',['正常示色','未见变化']),R('查阅栏目',1,3,2,'栏')],([i,k,h,n])=>{
    const colors=[i===1,i!==2,!h],titles=['同样品原色','检测图','已知含淀粉'],lost=[k===1,false,k===2],
      msg=k?'对照不足':h?'已知样本异常':i===0?'支持含淀粉':i===1?'原色有干扰':'未见预期变化';
    return [head('同一份食物 · 颜色对照',ice)+repeat(3,j=>{
      const x=62+118*j,c=colors[j]?'#4f4280':sand;
      return tap(3,j+1,rect(x-54,42,108,110,j===n-1?mint:paper,7,j===n-1?teal:sea)+words(x,61,titles[j],98)+
        (lost[j]?words(x,108,'缺记录',78,clay):
          dot(x,101,29,ice,sea)+oval(x,101,22,16,c)+stipple(x,100,21,15,21,'#ffffff66',1)+words(x,146,colors[j]?'蓝紫色':'浅黄色',94)));
    })+track(3,n-1,2,24,179,119)+tag(255,179,msg,174,k||h?peach:paper),
      '第 '+n+' 栏，'+titles[n-1]+'。'+(k===1?'先补回原色。':['样品明显变深。','样品原本是深色。','样品未见明显变化。'][i])+
      (k===1?'同样品原色记录缺失。':k===2?'已知含淀粉的对照记录缺失。':'三栏齐全。')+
      (k===2?'':('已知样本设为'+(h?'未见变化。':'正常显色。')))+msg+'，结论限于本记录。'];
  }];
  const framePair=()=>['同一档位看一组对照。看方框时横向推移，观察筒身时让底板缓慢倾斜，比较纸柱和桥时在中央逐块加重。承重值来自同材同量的虚构样架记录；只比较本组现象。',[C('对照组',['斜撑','配重','纸柱','桥面']),R('变化档',0,8,5,'档'),C('聚焦',['甲','乙','并排'],2)],([i,n,h])=>{
    const t=n*5,lim=i===2?[4,6]:[3,6],names=[['方框','斜撑'],['重心高','重心低'],['方柱','圆柱'],['平纸','拱形']][i],
      width=[56,23],edge=j=>width[j]*Math.tan(t*PI/180)>22,show=i===0?'横向推移':i===1?'底板倾角 '+t+'°':'同样载荷 '+n+' 块';
    return [head(show,ice)+repeat(2,j=>{
      const x=89+181*j,s=j?0:4.3*n,y=-Math.sqrt(60**2-s**2),dx=width[j]*sin(t),dy=width[j]*cos(t),
        over=n>lim[j],rise=i===3&&j&&!over?27:0,z=over?9:0,
        stand=rect(-23,-72+z,46,74-z,j?water:amber,1,earth,1.4)+
          (j?oval(0,2,23,6,water,deep)+oval(0,-72+z,23,6,ice,deep):line(-14,-70+z,-14,0,earth,1)),
        platform=i===2?place(0,0,stand,.76):rect(-55,-16,16,23,amber,1)+rect(39,-16,16,23,amber,1)+
          path('M-48 -16Q0 '+(-16-2*rise+2*z)+' 48 -16','none',clay,6),
        weightY=i===2?-58+z*.76:-18-rise+z;
      return tap(2,j,fade(h===2||h===j?1:.48,place(x,131,i===0?
        line(-52,3,55,3,slate,6)+path('M-38 0L'+(-38+s)+' '+y+'h76L38 0Z','none',clay,5)+
        (j?line(-38,0,38,y,teal,5):'')+arrow(-71,y,-44+s,y,orange):
        i===1?place(0,-19,line(-49,0,49,0,slate,5)+rect(-22,-76,44,74,'#aca09066',2,earth,1.4)+
          dot(0,-width[j],7,rose,ink),1,t)+line(dx,-dy-19,dx,-19+dx*Math.tan(t*PI/180),rose,1.6,'3 3')+
          dot(dx,-19+dx*Math.tan(t*PI/180),3.5,edge(j)?rose:teal):
          platform+repeat(n,v=>rect(-17+9*(v%4),weightY-9-9*Math.floor(v/4),8,8,orange,1,earth)))+
        words(x,158,label(j)+' · '+names[j]+(i===1?edge(j)?' 越界':' 内侧':i>1?over?' 超限':' 承受中':''),165)));
    })+track(1,n,8),
      ['看甲','看乙','并排比较'][h]+'，第 '+n+' 档。'+[
        '方框顶边横移 '+fmt(n*4.3)+' 个图示单位，斜撑限制变形。','倾角 '+t+'°。重力线'+(edge(0)?'在高重心模型已越过底边。':'仍落在两种底面内。')+'假定不打滑，图中暂未画翻倒过程。',
        '在本次记录中，方柱最多 '+lim[0]+' 块，圆柱 '+lim[1]+' 块。','本次平纸桥最多 '+lim[0]+' 块，拱形桥 '+lim[1]+' 块。'
      ][i]];
  }];
  register([
    ["science.food-fermentation-microbes","用酵母菌和乳酸菌解释食品发酵","做面包时，酵母菌发酵产生的气体能使面团膨松。制作酸奶时，乳酸菌发酵产生乳酸，使牛奶变酸。",'foodArchive','食品'],
    ["science.r835.105","淀粉检测中的原色对照","用颜色变化判断食物中是否含淀粉，要保留没有加碘液的同样食物作对照。已知含淀粉的样品能帮助确认这次检测是否出现了预期变化。",'originalColor','原色'],
    ["science.frame-shape-stability-and-load","用框架、重心和柱形实验比较稳定性与承载","三角形框架最不容易变形，四边形受力容易变形，加一根斜撑形成三角形能提高稳定性。重物放底部使重心降低，纸筒更不容易倒。同样材料折成的空心柱中，圆柱受力较均匀、承载能力通常更大；拱形能把压力分散，承载能力比平面强。比较时要控制材料用量和加载位置。",'framePair','框架']
  ],{foodArchive,originalColor,framePair});

  return labs;
})();
