// Illustrated geographic workbench. Examples are schematic and independent of grading.
// The exact titles and source notes below follow the original geography lessons.
const geography883Labs=(()=>{
  const {labs,lab,range:R,choose:C,ink,jade,teal,mint,blue,sky,ochre,gold,orange,ivory,paper,
    rect:b,dot:d,line:l,path:p,txt:t,place:at,repeat:r,tap,drag,grip,tree,person}=projectLabKit('geography883');
  const sea='#82cfda',water='#267da3',deep='#164960',fern='#398361',pine='#185748',leaf='#95c788',sand='#f1d69f',earth='#aa693e',
    soil='#c98c55',red='#b44335',night='#112c48',lilac='#7973a9',fog='#d5e7e3',snow='#f9fcf5',cloudy='#b6dbe6',peach='#ffe4c7';
  const f=(v,k=2)=>+v.toFixed(k),PI=Math.PI,cos=a=>Math.cos(a*PI/180),sin=a=>Math.sin(a*PI/180),clamp=(x,a,z)=>Math.max(a,Math.min(z,x));
  const oval=(x,y,w,h,c,s='none',sw=1)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+w+'" ry="'+h+'" fill="'+c+'" stroke="'+s+'" stroke-width="'+sw+'"/>';
  const fade=(k,s)=>'<g opacity="'+k+'">'+s+'</g>';
  const size=(s,w,max)=>Math.min(max,w/[...String(s)].reduce((a,c)=>a+(/[^\x00-\xff]/.test(c)?1.04:c===' '?.36:.69),0));
  const T=(x,y,s,w=120,c=ink,h=14)=>t(x,y,s,c,size(s,w,h));
  const tag=(x,y,s,w=112,c=paper,h=ink)=>b(x-w/2,y-12,w,25,c,8)+T(x,y+5,s,w-9,h);
  const field=(color=snow)=>b(0,0,360,200,color,0);
  const box=(x,y,w,h,c=paper)=>b(x+1,y+2,w,h,'#1048661d',9)+b(x,y,w,h,c,9);
  const press=(i,k,n,x,y,s,w)=>tap(i,k,b(x-w/2,y-14,w,28,n===k?gold:paper,8,n===k?ochre:'#a3c5c7',1)+T(x,y+5,s,w-7));
  const tabs=(i,n,labels,y=180,x=8,w=344)=>labels.map((s,k)=>press(i,k,n,x+(k+.5)*w/labels.length,y,s,w/labels.length-5)).join('');
  const rail=(i,n,min,max,y=179,x=27,w=306)=>l(x,y,x+w,y,'#b3cfcd',5)+l(x,y,x+(n-min)*w/(max-min),y,teal,5)+grip(x+(n-min)*w/(max-min),y,i,w/(max-min));
  const handle=(i,x,y,u,vertical=false)=>drag(i,at(x,y,d(0,2,14,'#162e3930')+d(0,0,12,gold,ink,1.6)+p('M-3 -4L-7 0L-3 4M3 -4L7 0L3 4','none',ink,2)+d(0,0,21,'transparent'),1,vertical?90:0),u,vertical);
  const arr=(x,y,u,v,c=red,w=2.8)=>l(x,y,u,v,c,w)+at(u,v,p('M0 0L-10 -5L-8 0L-10 5Z',c),1,Math.atan2(v-y,u-x)*180/PI);
  const tile=(x,y,w,h,n=4,m=3)=>r(n+1,j=>l(x+j*w/n,y,x+j*w/n,y+h,'#679ca750',1))+r(m+1,j=>l(x,y+j*h/m,x+w,y+j*h/m,'#679ca750',1));
  const skyline=()=>field(sky)+p('M0 109Q52 38 130 94T260 70L360 83V200H0Z',cloudy)+p('M0 138Q92 83 173 119T360 111V200H0Z',leaf);
  const sun=(x,y,s=1)=>at(x,y,d(0,0,18,'#fbcc5026')+d(0,0,12,gold,orange,1.3)+r(8,k=>at(0,0,l(0,-15,0,-20,ochre,1.5),1,k*45)),s);
  const cloud=(x,y,s=1,c=paper)=>at(x,y,d(-16,0,10,c)+d(0,-5,14,c)+d(16,1,9,c)+b(-16,-1,32,11,c,2),s);
  const rain=(x,y,n,s=1)=>at(x,y,r(n,k=>l(-21+k*42/n,17,-25+k*42/n,28,water,2))+cloud(0,0));
  const hill=(x,y,s=1,c=pine)=>at(x,y,p('M-44 0L-26 -13L-5 -50L3 -54L44 0Z',c)+p('M-17 -29L-5 -50L3 -54L18 -34L3 -39L-5 -33L-7 -38Z',snow)+p('M-6 -28L2 -42L29 -4L8 -12Z','#ffffff29'),s);
  const home=(x,y,s=1,c=red)=>at(x,y,b(-13,-18,26,18,ivory,1,earth)+p('M-17 -17L0 -30L17 -17Z',c)+b(-4,-10,8,10,earth,1)+b(5,-13,5,5,water,0),s);
  const city=(x,y,s=1)=>at(x,y,r(3,j=>{const h=[27,42,23][j],a=j*15-22;return b(a,-h,14,h,[deep,water,teal][j],2)+r(Math.floor(h/9),n=>b(a+3,4-h+n*8,8,3,sky,1))}),s);
  const wave=(x,y,n=5,c=paper)=>r(n,j=>l(x+j*11,y+(j%2)*5,x+5+j*11,y+(j%2)*5,c,1.5));
  const grid=(x,y,w,h,n)=>r(10,j=>r(10,k=>b(x+k*w/10,y+j*h/10,w/10-1,h/10-1,j*10+k<n?leaf:fog,1)));
  const M={};


  const lat=x=>Math.abs(x)+'°'+(x>0?'N':x<0?'S':''),lon=x=>Math.abs(x)+'°'+(x===0||Math.abs(x)===180?'':x>0?'E':'W');
  const mer=(x,y,s,a,c,w=1)=>'<path d="M'+x+' '+(y-s)+' A'+Math.abs(s*sin(a))+' '+s+' 0 0 '+(sin(a)>=0?1:0)+' '+x+' '+(y+s)+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" '+(cos(a)<0?'stroke-dasharray="4 3"':'')+'/>';
  const orb=(x,y,s,rot=0)=>d(x,y,s,water,deep,1.6)+d(x-2,y-2,s-3,sea)+
    r(6,j=>mer(x,y,s,((rot+j*30)%180+180)%180-90,deep,1))+r(5,j=>{const a=30*j-60;return l(x-s*cos(a),y+s*sin(a),x+s*cos(a),y+s*sin(a),deep,1)})+
    fade(.22,oval(x-s*.32,y-s*.35,s*.38,s*.21,paper));
  M.globe=q=>{
    const labels=['地轴','经线','赤道','零经线','半球界'],facts=['地轴在球体内部通过地心。俯视只见一个投影点。','同一经线连接两极。北极俯视的方向对应经度。','赤道把地球分为南北两半，从北极上方看是最大圆。','经度从 0° 起算，本初子午线只有半圈。','西经 20° 与东经 160° 合成经线圈，分开东西半球。'];
    return ['横拖地球，比较正视投影和北极俯视。点下排切换参照，红色虚线表示背向观察者。',
      [C('参照',labels,[4,0,3,1][q]),R('转角',-90,90,[0,25,-40,35][q],'°',5)],(n,k)=>{
        const a=k+[0,45,0,0,-20][n],x=91,y=92,s=57,z=269;
        return [field(night)+T(x,20,'正视 · '+k+'°',145,paper)+T(z,20,'北极上方',145,paper)+
          drag(1,orb(x,y,s,k)+d(z,y,s,sea,water,2)+r(12,j=>at(z,y,l(0,0,0,s,deep,1),1,-k+j*30))+r(2,j=>d(z,y,19*(j+1),'none',deep,1))+
            (n===0?l(x,y-s-6,x,y+s+6,red,4)+d(z,y,7,red):n===2?l(x-s,y,x+s,y,red,4)+d(z,y,s,'none',red,4):
            mer(x,y,s,a,red,4)+(n===4?mer(x,y,s,a+180,red,4):'')+at(z,y,l(0,n===4?-s:0,0,s,red,4),1,-a))+
            d(x,y,3,paper)+d(z,y,3,paper),.72)+handle(1,180,90,.72)+tabs(0,n,labels),
          labels[n]+' · '+facts[n]+'转角 '+k+'°。','旋转地球模型并没有改变经线本身的经度。'];
      }];
  };
  M.latitude=()=>['竖拖任一纬度指示钮。把两点调到赤道两侧相同的纬度数，再比较平行圈长度。',
    [R('甲纬度',-90,90,25,'°'),R('乙纬度',-90,90,-55,'°')],(a,z)=>[
      field(deep)+[a,z].map((u,j)=>{
        const x=77+174*j,y=98-57*sin(u),v=57*cos(u);
        return T(x,20,(j?'乙 ':'甲 ')+lat(u),136,paper)+drag(j,orb(x,98,57)+l(x-v,y,x+v,y,red,4)+d(x+v,y,4,gold)+
          l(x+67,41,x+67,155,paper,2)+l(x+v,y,x+67,98-u*57/90,gold,1.4,'3 3'),-57/90,true)+handle(j,x+67,98-u*57/90,-57/90,true)+tag(x+9,180,'赤道的 '+f(cos(u)*100,1)+'%',150);
      }).join(''),'纬线圈周长与赤道周长之比约为纬度的余弦。'+(Math.abs(a)===Math.abs(z)?'两圈等长。':Math.abs(a)<Math.abs(z)?'甲更长。':'乙更长。')+'到极点缩成一点。']];
  M.seam=()=>['左右拖动两条经度尺，对照北极俯视图。让两点在 180° 或 0° 相遇。',
    [R('甲经度',-180,180,180,'°',10),R('乙经度',-180,180,-180,'°',10)],(a,z)=>{
      const gap=Math.min(Math.abs(a-z),360-Math.abs(a-z));
      return [field(deep)+d(86,97,66,sea)+r(36,j=>at(86,97,l(0,j%3===0?55:60,0,65,deep,1.3),1,j*10))+
        T(86,21,'180°',80,paper)+T(86,184,'0°',80,paper)+[a,z].map((u,j)=>at(86,97,l(0,0,0,53,j?red:blue,3)+d(0,53,j?5:9,j?red:blue,paper),1,-u)+
          tag(259,30+66*j,(j?'乙 · ':'甲 · ')+lon(u),158,j?peach:sky)+rail(j,u,-180,180,60+66*j,190,138)).join('')+
        tag(259,173,'较短经差 '+gap+'°',158,gold),'甲 '+lon(a)+'，乙 '+lon(z)+'。'+(gap===0?'两条记录落在同一条经线上。':'较短经差 '+gap+'°。')];
    }];
  M.missing=q=>{
    const sets=['都缺','北纬','东经','两项全'],pts=['普通点','赤道上','零经线','交点'];
    return ['点定位图上的候选点，补齐北纬、东经条件。试着把点移到基准线上，看候选数怎样改变。',[C('保留信息',sets,q),C('位置',pts)],(n,k)=>{
      const a=k%2?0:q?20:32,z=k>=2?0:q?30:81,A=a&&!(n&1)?[a,-a]:[a],B=z&&!(n&2)?[z,-z]:[z],count=A.length*B.length;
      return [field(sky)+box(9,9,207,145)+tile(20,21,184,122,6,4)+l(112,21,112,143,blue,2.5)+l(20,82,204,82,fern,2.5)+
        A.map(v=>B.map(u=>tap(0,n===3?0:3,d(112+u*.9,82-v*1.38,11,peach,red,1.5)+d(112+u*.9,82-v*1.38,5,red))).join('')).join('')+
        tag(286,27,'纬 '+a+'°'+(a&&n&1?'N':''),121)+tag(286,57,'经 '+z+'°'+(z&&n&2?'E':''),121)+tag(286,90,count+' 个位置',121,gold)+
        press(1,(k+1)%4,-1,286,130,pts[k]+' ›',121)+tabs(0,n,sets),
        '纬度有 '+A.length+' 种， 经度有 '+B.length+' 种，合计 '+count+' 个可能位置。','绿色横线是赤道，蓝色竖线是本初子午线。'];
    }];
  };
  const dirs=['北','东','南','西'],paperDirs=['上','右','下','左'];
  M.orient=q=>{
    const a=['目标点','照片','观测站','斗柄','低温带'][q],m=q===3;
    return ['点右侧罗盘改变北向，点图中四周圆点移动'+a+'。比较纸面方向与相对北向。',[C('北向纸面',paperDirs,1),C(a+'方向',dirs,q===4?0:2)],(n,k)=>{
      const dir=(n+k)%4;
      return [field(m?night:sky)+at(99,100,b(-88,-88,176,176,m?deep:paper,13)+
        (m?r(24,j=>d((j*37)%142-72,(j*j*13)%133-65,1,cloudy)):
         q===4?at(0,0,r(4,j=>b(-70,-68+j*34,140,34,[water,teal,sand,peach][j],2)),1,90*k):
         tile(-74,-74,148,148)+p('M-70 -17Q-20 -40 0 -10T70 23','none',sea,11)+home(-41,52,.8)+tree(38,-23,.8))+
        at(0,0,m?p('M-18 32L11 28L17 5L-8 9L-18 32M-8 9L-11 -10L0 -32L0 -54','none',snow,1.5)+[[-18,32],[11,28],[17,5],[-8,9],[-11,-10],[0,-32],[0,-54]].map(([x,y])=>d(x,y,3.7,gold)).join(''):arr(0,0,0,-49,red),1,k*90)+
        r(4,j=>tap(1,j,at(0,0,d(0,-66,12,j===k?gold:paper,red,1.4)+d(0,-66,20,'transparent'),1,90*j))),1,n*90)+
        d(272,72,52,paper,blue,2)+at(272,72,p('M0 -30L9 0L0 -4L-9 0Z',red)+p('M0 30L9 0L0 4L-9 0Z',deep),1,n*90)+
        r(4,j=>tap(0,j,d(272+47*sin(90*j),72-47*cos(90*j),17,n===j?gold:mint)+T(272+47*sin(90*j),77-47*cos(90*j),paperDirs[j],26)))+
        tag(272,151,'北朝'+paperDirs[n],138)+tag(272,181,a+'在图'+paperDirs[dir],147,peach),
        a+'位于中心以'+dirs[k]+'，在纸面朝'+paperDirs[dir]+'。'+(q===4?'图例由蓝到橙表示由冷到暖。':m?'星图只模拟方向的相对变化。':'整图旋转时相对方向不变。')];
    }];
  };
  M.plan=q=>['拖动图框下方和右侧的测点。图框 7 cm × 5 cm，两条边都要放得下。',[R('实地长',10,70,35,'m',5),R('实地宽',5,50,q?35:20,'m',5),C('比例尺',['1∶500','1∶1 000'],1)],(a,z,k)=>{
    const unit=k?10:5,w=15*a/unit,h=15*z/unit,ok=w<=105&&h<=75;
    return [field(sky)+box(8,8,232,185)+tile(22,22,210,150,14,10)+b(22,22,w,h,'#88bb7a9f',0,fern,1.5)+
      b(22,22,105,75,'none',0,ok?blue:red,2.5)+l(22+w,22+h,22+w,163,deep,1,"3 3")+l(22+w,22+h,214,22+h,deep,1,"3 3")+handle(0,22+w,171,15/unit)+handle(1,219,22+h,15/unit,true)+
      tag(297,28,a/unit+' × '+z/unit,99)+T(297,58,'图长宽 cm',102)+tag(297,85,a*z+' m²',104,mint)+tag(297,118,ok?'可以放下':'超出图框',105,ok?gold:peach)+
      press(2,0,k,297,148,'1∶500',103)+press(2,1,k,297,181,'1∶1 000',103),
      '图上 1 cm 代表 '+unit+' m，实地面积 '+a+' × '+z+' = '+a*z+' m²。'+(a<=35&&z<=25?'两个比例尺都能容纳，1∶500 画得更大。':'按图中朝向，需用 1∶1 000。')];
  }];
  M.zoom=q=>['点击地块放大或缩小。换图层找校门，留意中心位置、范围和细节。',[C('放大倍数',['1 倍','2 倍','4 倍'],q),C('图层',['道路','校园服务'],q)],(n,k)=>{
    const a=2**n,w=196/a;
    return [field(sky)+tap(0,(n+1)%3,box(8,9,214,180)+b(17,17,196,164,leaf,5)+r(8,j=>r(6,h=>b(19+j*24,19+h*27,21,24,(j+h)%3?mint:sand,2)))+
      p('M18 58Q90 46 103 87T213 138','none',water,10)+l(17,99,213,99,paper,8)+l(115,17,115,181,paper,8)+b(115-w/2,99-82/a,w,164/a,'#fff7c647',3,red,2)+d(115,99,5,red))+
      tag(289,24,196/a+' 格宽',112)+box(231,44,117,68)+(k&&n===2?home(263,88,1)+tree(309,86,.9)+T(289,104,'西门 · 步道',106):T(289,81,k?'再放大看门':'两条主路',108))+
      press(1,1-k,-1,289,133,k?'服务层 ›':'道路层 ›',111)+tabs(0,n,['1 倍','2 倍','4 倍'],172,228,123),
      '红框示意当前范围。相对底图，宽度为 1/'+a+'，面积为 1/'+(a*a)+'。中心没有移动。'+(n===2&&k?'已显示校门。':'查校门需要合适的比例尺和服务层。')];
  }];

  M.above=(top,start)=>['竖拖起点的黄钮，再点两条基线。山峰海拔不变，比较要上升多少米。',
    [R('起登点',0,Math.floor((top-10)/10)*10,start,'m',10),C('起算面',['海平面','起登点'],1)],(a,k)=>{
      const u=-112/top,y=146+a*u,rel=f(top-a);
      return [skyline()+p('M0 149L54 123L113 84L144 39L156 34L197 94L228 99L292 149Z',pine)+
        p('M106 94L144 39L156 34L195 91L162 73L151 82L140 64Z',paper)+p('M0 149L88 112L125 130L219 95L286 149Z',fern)+
        b(0,146,360,54,water,0)+wave(15,152)+l(154,34,329,34,blue,1.5,'4 4')+l(299,34,299,k?y:146,red,3)+
        l(154,y,329,y,k?red:blue,2,'5 3')+tag(273,19,top+' m',127)+tag(79,18,'上升 '+rel+' m',137,gold)+
        drag(0,l(27,y,157,y,deep,2)+d(157,y,5,red),u,true)+handle(0,30,y,u,true)+tabs(1,k,['海平面','起登点']),
        '峰顶海拔 '+top+' m，起点海拔 '+a+' m。红色量线从'+(k?'起登点':'海平面')+'算起，长 '+(k?rel:top)+' m。','相对高度 = '+top+' − '+a+' = '+rel+' m。'];
    }];
  M.bend=q=>['点图中等高线改变凸向，再换高处的方向。右图沿东西向横切，观察中间比两边高还是低。',
    [C('较高方向',['北','南'],q),C('等高线凸向',['北','南'])],(k,n)=>{
      const valley=k===n,y=valley?115:72;
      return [field(sky)+box(7,8,183,149)+T(94,25,'北 ↑',60)+tap(1,1-n,r(4,j=>{
        const v=49+26*j;
        return p('M20 '+v+'L81 '+v+'L110 '+(v+(n?18:-18))+'L140 '+v+'H180','none',[fern,earth,water,deep][k?j:3-j],2.5)+T(47,v-4,(k?1+j:4-j)*100,38,ink,12);
      }))+l(67,88,165,88,red,1.7,'4 3')+box(198,8,154,149)+T(275,30,'红虚线处剖面',132)+
        tap(1,1-n,p('M205 94H246L275 '+y+'L305 94H345V134H205Z',sand,earth,1.5)+l(205,94,345,94,red,1.5,'3 3')+d(275,y,5,red))+
        tag(275,51,valley?'中间低':'中间高',125,gold)+tabs(0,k,['北侧较高','南侧较高'],180,5,175)+tabs(1,n,['凸北','凸南'],180,181,174),
        '等高线单位为米，向'+(n?'南':'北')+'凸，即凸向'+(valley?'高':'低')+'处。横切中部较'+(valley?'低，呈山谷。':'高，呈山脊。'),'同一条等高线上各点海拔相同。'];
    }];
  M.contour=q=>['拖动测线上的位置，沿竖线对读平面和剖面。试更换坡形，仍让相邻等高线相差 100 m。',
    [R('沿线位置',0,100,[35,50,80,15][q],'%'),C('坡形',['等间距','先疏后密'],q%2)],(n,k)=>{
      const a=k?[0,40,70,90,100]:[0,25,50,75,100],X=u=>27+3.06*u,x=X(n),i=Math.max(0,a.findIndex(j=>j>=n)-1),j=a.indexOf(n),h=100+100*(i+(n-a[i])/(a[i+1]-a[i]));
      const line=a.map((v,z)=>'L'+X(v)+' '+(148-14*z)).join('');
      return [field(snow)+r(4,j=>b(X(a[j]),34,X(a[j+1])-X(a[j]),42,[mint,leaf,sand,peach][j],0))+
        r(5,j=>l(X(a[j]),34,X(a[j]),79,earth,1.7)+T(X(a[j]),23,100*(j+1),30,ink,12)+l(X(a[j]),79,X(a[j]),148-14*j,earth,1,'3 3'))+
        p('M27 151'+line+'V151Z',sand,earth,1.5)+l(x,31,x,149,red,2,'3 2')+d(x,162-h*.14,5,red)+handle(0,x,56,3.06)+
        tabs(1,k,['等间距','先疏后密'],179,6,192)+tag(276,179,j>=0?h+' m':(i+1)*100+'～'+(i+2)*100+' m',142,gold),
        '位置 '+n+'%。'+(j>=0?'正落在 '+h+' m 等高线上。':'海拔介于 '+(i+1)*100+' 与 '+(i+2)*100+' m 之间。在两线间坡度均匀的假设下约 '+f(h,1)+' m。'),
        '图上间距越小，相同水平长度内上升越多。'];
    }];
  M.form=q=>['点地面切换剖面起伏，再整体抬高。比较海拔、局部起伏与周围地面。',[C('位置',['低处','高处'],q%2),C('轮廓',['平缓','浑圆','陡峻','中间低'],[0,1,2,0][q])],(k,n)=>{
    const base=k?1200:100,y=k?89:127,a=[20,160,620,300][n],name=[k?'高原面':'平原','丘陵状','山地状','盆地状'][n];
    return [skyline()+sun(33,72,.7)+tap(1,(n+1)%4,at(0,y,p(['M0 5L59 5L82 0H290L316 6H360','M0 10Q38 -25 77 -5T165 0T246 -7T360 8','M0 15L48 -21L75 0L125 -46L154 -5L211 -36L273 6L320 -43L360 8','M0 -36L51 -27L100 6H245L300 -32L360 -40'][n]+'V'+(154-y)+'H0Z',fern,pine,2)))+
      l(0,154,360,154,blue,3)+r(2,j=>press(0,j,k,60+111*j,21,j?'高 · 1 200 m':'低 · 100 m',106))+tag(293,21,name,114,mint)+tabs(1,n,['平缓','浑圆','陡峻','中间低']),
      '主体参考海拔 '+base+' m，估计局地相对起伏 '+a+' m，轮廓接近'+name+'。纵向为形态示意，不能直接量高度。'];
  }];
  M.strike=q=>['点山带切换延伸方向。沿线反向追踪，辨认山脉走向是否改变。',
    [C('延伸轴',['南北','东北—西南','东西','西北—东南'],q),C('视线',['正向','反向'])],(n,k)=>{
      const a=['南北','东北—西南','东西','西北—东南'][n];
      return [field(mint)+tile(12,12,336,145,12,6)+T(30,26,'北 ↑',42)+(q?fade(.55,r(3,j=>at(161,82,l(0,0,105,0,earth,12),1,130*j))):'')+
        tap(0,(n+1)%4,at(161,82,b(-13,-65,26,130,sand,12)+r(5,j=>at(0,-48+j*24,hill(0,8,.26,earth),1,-n*45)),1,n*45))+
        tap(1,1-k,at(161,82,arr(27,58,27,-58),1,n*45+180*k))+press(1,1-k,-1,290,49,k?'反向 ›':'正向 ›',109)+tag(290,115,a,124,gold)+
        tabs(0,n,['南北','东北—西南','东西','西北—东南']),
        '上北下南。'+(q?'多条山脉交会形成山结。':'端点连线概括主要延伸轴。')+'红箭头'+(k?'反':'正')+'向，走向仍是'+a+'。'];
    }];
  const landscapes=[
    ['安第斯山脉','南美洲西缘','山脉绵延',0],['青藏高原','亚洲中部偏南','高原面',1],['大西洋中脊','大西洋海底','海底隆起',2],
    ['喀斯特','可溶性岩石','溶蚀峰林',3],['丹霞','红色碎屑岩','陡崖显著',4],
    ['日月潭','山间湖泊','开阔湖面',5],['太鲁阁','河流下切','深切峡谷',6],['野柳','海岸地貌','奇特岩石',7],['阿里山','山地景观','群山与云海',0],
    ['青藏高原','雪峰远景','高原面',1],['内蒙古高原','地表开阔','草地',8],['黄土高原','沟壑密集','切割强',9],['云贵高原','喀斯特广布','起伏地面',3]
  ];
  const sceneGallery=q=>{
    const names=[0,3,5,9,13],sites=landscapes.slice(names[q],names[q+1]),labels=sites.map(a=>a[0]);
    return ['在景观草图上拖动取景线。切换地点后，再点击上方标记核对环境或岩性。',[C('示例',labels),R('取景线',0,100,45,'%'),C('线索',['地表','背景'])],(n,k,j)=>{
      const [name,note,form,z]=sites[n],x=23+k*3.14;
      const image=[()=>r(4,i=>hill(56+i*83,136,i%2?1.35:1.73))+cloud(129,111,1.4),
        ()=>p('M0 145L53 87L115 75H276L333 145Z',earth)+r(4,u=>hill(92+63*u,84,.84,pine)),
        ()=>b(0,40,360,108,sea,2)+p('M0 145L112 131L161 72L184 92L210 72L267 128L360 144Z',deep),
        ()=>r(6,i=>at(30+60*i,138,p('M-34 0Q-5 -168 12 -88T34 0Z',i%2?teal:fern))),
        ()=>r(3,i=>b(22+i*114,55+i*13,92,94-13*i,red,9)+r(3,j=>l(22+i*114,85+j*16,113+i*114,85+j*16,soil,4))),
        ()=>hill(47,132,1.56)+hill(304,132,1.4)+oval(176,134,139,17,water)+wave(107,129,13),
        ()=>p('M0 144V49H75L166 143H196L280 69H360V144Z',earth)+l(166,143,196,143,water,5),
        ()=>b(0,110,360,46,sea)+r(4,i=>at(45+i*90,141,p('M-19 0L-8 -61H10L22 0Z',sand)+oval(0,-58,32,19,earth))),
        ()=>r(12,i=>tree(18+27*i,119+.1*i,.3)),
        ()=>r(6,i=>at(i*60,140,p('M-5 -80H36L51 -16L60 -83V0H-5Z',i%2?sand:soil)))
      ][z]();
      return [skyline()+image+press(2,1-j,-1,180,20,(j?note:form)+' ›',177)+l(x,40,x,150,red,2,'5 3')+
        b(x-18,48,36,98,'#fff7c638',4,paper,2)+handle(1,x,133,3.14)+tabs(0,n,labels),
        name+' · '+(j?note:form)+'。取景线位于图宽的 '+k+'% ，比较此处与全景。','示意图提取典型特征，地点与岩性应查原始图注。'];
    }];
  };
  M.relief=sceneGallery;M.plateau=()=>sceneGallery(3);
  M.drop=(a,start,length)=>['竖拖乙站改变水面高程，横拖底尺改变河长。先追箭头，再看每千米下降多少。',[R('乙站海拔',0,a+100,start,'m',10),R('河段长度',10,500,length,'km',10)],(z,k)=>{
    const u=-85/(a+100),y=141+a*u,w=141+z*u,x=70+(k-10)*.48,h=Math.abs(a-z);
    return [skyline()+p('M0 '+y+'H30L'+x+' '+w+'H360V157H0Z',sand,earth)+l(30,y,x,w,water,9)+
      (h?(a>z?arr(30+.28*(x-30),y+.28*(w-y),30+.7*(x-30),y+.7*(w-y),red,3):""):'')+
      (a<z?arr(30+.7*(x-30),y+.7*(w-y),30+.28*(x-30),y+.28*(w-y),red,3):'')+
      l(x,w,x,167,earth,1,'4 3')+d(30,y,6,blue)+handle(0,x,w,u,true)+handle(1,x,173,.48)+l(30,173,x-14,173,deep,2)+
      tag(67,19,'甲 '+a+' m',117)+tag(190,19,'乙 '+z+' m',117)+tag(302,19,k+' km',93,gold),
      (h?(a>z?'甲流向乙':'乙流向甲')+'，落差 '+h+' m，平均每千米下降 '+f(h/k)+' m。':'两站等高，仅凭端点不能判定流向。')+'河长 '+k+' km。','只模拟同一连续自然河段。水能利用还需要流量等资料。'];
  }];
  M.erosion=q=>['点云、坡面或沟口，比较治理位置。每颗沙粒表示一个模拟单位，其他条件先不动。',[C('降雨',['小雨','大雨'],q%2),C('坡面',['裸露','植被'],q===2?1:0),C('沟口',['无拦截','拦一半'],q===3?1:0)],(n,k,j)=>{
    const loss=(n?16:8)/(k?2:1),capt=j?loss/2:0,pass=loss-capt;
    return [skyline()+tap(0,1-n,b(46,6,144,58,'transparent')+rain(78,29,n?13:5,1.2)+tag(155,23,n?'大雨':'小雨',67))+
      tap(1,1-k,p('M0 66H48L210 143H360V200H0Z',sand,soil,2)+p('M0 105L40 101L184 164H360V200H0Z',earth)+
        (k?r(5,h=>tree(60+h*29,71+h*14,.6)):r(7,h=>l(55+h*22,75+h*10,66+h*22,86+h*10,earth,2)))+tag(70,153,k?'植被坡':'裸露坡',96))+
      p('M180 129L226 133H360V162H205Z',water)+arr(118,76,198,116,water)+tap(2,1-j,b(194,111,60,85,'transparent')+b(222,112,14,52,j?deep:'none',2,deep,1.5)+tag(221,181,j?'沟口拦截':'沟口敞开',107))+
      r(capt,i=>d(216-i%4*7,154-7*Math.floor(i/4),3,gold))+r(pass,i=>d(254+i%8*12,139+11*Math.floor(i/8),3.6,gold))+
      box(237,9,115,85)+T(294,30,'入沟 '+loss)+T(294,55,'截留 '+capt,100,fern)+T(294,80,'送出 '+pass,100,red),
      '入沟 '+loss+' − 沟口截留 '+capt+' = 下游收到 '+pass+' 个单位。'+(k?'本例植被减半入沟量。':'切换植被，判断治理发生在什么位置。'),'本例倍数只用于控制变量比较，实际流失量由多种条件共同决定。'];
  }];

  const waterStory=[
    ['河道协商','先留足约定的下游用量，再调整上游消耗。'],['生态优先','预留量不能超过可统筹的水量。'],
    ['雨水花园','没有额外水源，使用量不能超过积蓄。'],['湖泊调蓄','出湖更多时存水减少，差额是变化量。'],
    ['干湿对照','同一时段比较降水与蒸发参照。'],['水分供需','需求超过降水时需查其他供水。'],['降蒸差','只算降水与蒸发，不含径流等。'],
    ['补给与开采','若持续超采，储量会减少。'],['西亚供水','不足时再核查外部来水及节水方案。'],['年度账本','本地不足还要查外调水或库存。'],
    ['再生水绿化','替代量不能超过绿化需水。'],['春季旱情','全年总量不能代替春季收支。'],['跨区调水','本区短缺时还要查水源区能否调出。'],
    ['管网损耗','漏损不能超过投入，换管前后要核对送达量。'],['水质筛选','暂不可用的部分仍在总量中。'],['绿洲灌溉','要再扣除生态留水等才能判断能否扩种。']
  ];
  M.waterLedger=(q,key,a,z,u,step=1)=>{
    const [first,last,answer]=key.split(' '),[name,limit]=waterStory[q],max=Math.ceil(Math.max(a,z)*1.5/step)*step,unit=-83/max;
    const dry=[4,5,6,11].includes(q),fixed=[0,1,2,13,14,15].includes(q);
    return ['上下拖动两侧量筒，比较同一时段。点击中央景观对照原记录。刻度和情境均为教学假设。',[R(first,0,max,a,u,step),R(last,0,max,z,u,step),C('画面',['调整后','原记录'])],(x,y,j)=>{
      const n=j?a:x,k=j?z:y,delta=f(n-k,3),excess=delta<0&&fixed,v=q===10?Math.max(0,delta):delta;
      const picture=dry?rain(153,66,Math.ceil(10*n/max),.84)+sun(212,58,.87)+r(Math.floor(k*6/max),i=>arr(176+i*9,126,176+i*9,90,orange,1.5)):
        q===2||q===8||q===9||q===13?city(148,115,1.3)+home(200,115)+tree(228,115,.76):
        q===7?b(114,92,132,47,sand,3)+b(114,125-delta/max*13,132,14+delta/max*13,water,1)+l(169,124,169,75,deep,6)+l(169,75,203,75,deep,6):
        [10,14,15].includes(q)?r(5,i=>tree(133+i*23,113,.55+.45*n/max))+l(121,128,237,128,q===14?soil:water,7):
        hill(151,112,.98)+hill(202,112,1.2)+oval(180,124,55,12+delta/max*8,water)+wave(157,120,4);
      return [field(sky)+box(111,9,138,147,mint)+tap(2,1-j,tag(180,28,name,127,j?gold:paper)+picture+T(180,151,j?'原记录 ›':'调整后 ›',112))+
        [x,y].map((num,i)=>{
          const cx=i?302:58,z=138+num*unit;
          return T(cx,23,i?last:first,102)+T(cx,43,num+u,103,i?red:deep,13)+
            drag(i,b(cx-24,55,48,84,paper,5)+b(cx-23,z,46,138-z,i?orange:teal,2)+r(6,h=>l(cx-22,138-h*16.6,cx-11,138-h*16.6,deep,1))+l(cx-29,138,cx+29,138,deep,1),unit,true)+handle(i,cx,z,unit,true);
        }).join('')+tag(180,179,excess?'所列数值相互矛盾':answer+' · '+v+u,318,delta<0?peach:gold),
        (j?'原记录':'调整后')+' · '+first+' '+n+'，'+last+' '+k+'。'+(excess?'后一项多出 '+f(-delta)+u+'，该组数据不能成立。':q===10?'实际替代 '+Math.min(n,k)+' 吨，仍需自来水 '+v+' 吨。':n+' − '+k+' = '+delta+u+'。')+limit,
        '量筒始终保留调整值 '+x+' 和 '+y+'。原记录为 '+a+' 和 '+z+'。'];
    }];
  };
  M.lake=q=>{
    const situations=[['本期','同期较湿'],['常水位','外河顶托'],['正常排泄','排水不畅']][q];
    return ['拖动进出水口，点湖面改变条件。细虚线示意初始水面，岸线只显示变化趋势。',[R('流入',0,30,16,'份'),R('排出能力',0,30,9,'份'),C('对照',situations)],(n,k,h)=>{
      const a=q===0?n+h*6:n,z=q&&h?k/2:k,v=40+a-z;
      return [field(leaf)+r(8,i=>tree(22+(47*i)%315,140+(i%3)*13,.52))+hill(152,72,.96)+
        p('M0 75Q72 77 116 110M218 102Q295 126 360 94','none',water,13)+
        tap(2,1-h,oval(180,103,37+v,23+v*.37,sea,water,2)+oval(180,103,77,37.8,'none',snow,1.4)+tag(180,103,'存 '+v+' 份',96))+
        arr(10,75,63,86,deep)+arr(290,109,342,100,deep)+tag(59,23,'进 '+a,95)+tag(296,23,'出 '+z,95)+
        rail(0,n,0,30,50,24,79)+rail(1,k,0,30,50,257,79)+tabs(2,h,situations),
        '40 + '+a+' − '+z+' = '+v+' 份。'+(q?'本例排水受阻使排出量减半。':'同季偏湿样本增加 6 份来水。')+'未计其他收支。'];
    }];
  };
  const flume=constant=>['在矩形河道上拖边界改变断面。'+(constant?'保持流量 24 m³/s，比较流速。':'右侧红箭头表示平均流速。'),constant?[R('河宽',2,12,8,'m'),R('水深',1,4,2,'m')]:[R('断面面积',20,200,120,'m²',10),R('流速',1,5,3,'m/s')],(x,y)=>{
    const a=constant?x*y:x,v=constant?24/a:y,w=constant?x*14:x*.83,h=constant?25*y:72;
    return [field(sky)+box(8,8,219,151,sand)+b(24,26,w,112,paper,0)+b(24,138-h,w,h,sea,0)+
      r(4,j=>l(24,138-j*h/4,24+w,138-j*h/4,water,1))+handle(0,24+w,107,constant?14:.83)+
      (constant?handle(1,24+w*.32,138-h,-25,true):handle(1,240+20*y,91,20))+
      tag(118,18,'横断面 '+a+' m²',172)+T(294,23,'流速 m/s',105)+tag(294,46,f(v),99)+
      arr(242,71,242+v*(constant?8:20),71)+T(295,131,constant?'流量固定':'流量变化',108)+tag(180,179,'流量 '+f(a*v)+' m³/s',242,gold),
      constant?'24 ÷ ('+x+' × '+y+') = '+f(v)+' m/s。断面越小，平均流速越大。实际泥沙搬运还取决于底质等条件。':
      '每秒通过 '+a+' m² × '+v+' m/s = '+a*v+' m³/s。仅表示断面平均值。'];
  }];
  M.flow=()=>flume(false);M.channelArea=()=>flume(true);
  M.irrigate=q=>{
    const a=q?10:100,z=q?30:1000,u=q?'吨':'m³',land=q?'亩':'公顷';
    return ['拖右边调面积，拖上边调单位用水量。细框代表改造前，比较矩形面积。',[R('改后面积',a/2,2*a,q?10:150,land,q?1:5),R('单位用水',z/2,z,q?24:800,u+'/'+land,q?1:10)],(x,y)=>{
      const w=x*93/a,h=y*114/z;
      return [field(mint)+box(8,9,226,182)+b(25,160-h,w,h,sea,2)+tile(25,160-h,w,h,7,5)+b(25,46,93,114,'none',0,red,2)+
        handle(0,25+w,160-h/2,93/a)+handle(1,25+w/2,160-h,-114/z,true)+T(121,182,'面积 '+x+land,175)+T(289,28,'原总取水')+tag(289,55,a*z+u,116)+
        T(289,92,'改后总取水')+tag(289,119,x*y+u,116,gold)+T(289,164,x*y===a*z?'相同':x*y>a*z?'增加':'减少',114,deep),
        x+' × '+y+' = '+x*y+u+'，较改造前'+(x*y===a*z?'相同。':(x*y>a*z?'增加 ':'减少 ')+Math.abs(x*y-a*z)+u+'。'),'单位用水减少，面积扩大时仍应复核总量。'];
    }];
  };

  const scaleDist=(n,z)=>n===z?'持平':n<z?'偏小':'偏大';
  const ledger=(x,y,w,u,ratio,c=teal)=>b(x,y,w,13,fog,4)+b(x,y,w*clamp(ratio,0,1),13,c,4)+l(x+w*u,y-4,x+w*u,y+18,red,1.6);
  const crop=(x,y,s=1)=>at(x,y,l(0,0,0,-16,fern,2)+r(4,j=>at(0,-5-j*4,oval(3,0,5,2.8,j<2?fern:ochre),1,j%2?210:-30)),s);
  const train=(x,y,s=1)=>at(x,y,p('M-33 -20H19Q29 -17 33 -4L24 0H-33Z',snow,deep,1.2)+b(-33,-7,61,3,red,1)+r(4,i=>b(-30+i*13,-16,10,6,water,2))+d(-23,1,4,deep)+d(20,1,4,deep),s);
  M.arithmetic=(q,what,a,z,title,unit,scale=1)=>{
    const [A,B]=what.split(' '),s=a>=1000?10:1,h=z>=1000?10:1,base=scale*a/z,share=q===1||q===2;
    const aims=['让总水量与人口同时增加，查看人均量。','比较两项全国份额，检查是否超过全国人均水平。','人口占比与面积占比相等时，密度比是多少？','国土总面积大是否代表人均耕地多？','同样的土地由更多人分摊，观察人均量。','提高总面积时也增加人口。','把两段人口增量折成每年再比较。','以甲国为 1，把乙国折成倍数。','先换算吨与千克，再计算人均产量。','供水增加能否抵消人口变化？','全程时间含停站，比较平均速度。','改变合并组面积，检查能推出哪些比较。','在相同面积下只改产量，再试扩大面积。','稻田增加时总产要增加多少才能保持单产？'];
    return ['纵拖分子，横拖分母。直线越陡，比值越大。'+aims[q],[R(A,q===10?100:s,q===10?900:2*a,a,'',q===10?50:s),R(B,q===10?3:h,2*z,z,'',h)],(n,k)=>{
      const x=34+87*k/z,y=140-49*n/a,value=scale*n/k,cmp=n*z-a*k;
      const image=q===10?train(284,67,.85):[1,8,12,13].includes(q)?r(5,j=>crop(239+j*22,74,.84+n/a*.18)):
        [0,9].includes(q)?b(228,42,120,36,paper,3)+b(228,78-18*n/a,120,18*n/a,water,3)+wave(238,74-18*n/a,8):
        q===11?hill(255,76,.77)+hill(299,76,.59):q===7?city(288,78,.79):
        [2,6].includes(q)?r(Math.min(8,Math.ceil(4*n/a)),j=>person(237+14*j,76,fern,.74)):
        b(231,41,113,35,mint,3)+tile(231,41,113,35,6,3)+r(Math.ceil(4*k/z),j=>person(240+j*14,70,deep,.58));
      return [field(sky)+box(7,9,213,181)+tile(34,42,174,98)+l(34,140,208,42,red,1.5,'4 3')+
        p('M34 140L'+x+' '+y+'V140Z','#8bd1c377')+l(34,140,x,y,deep,3)+d(x,y,5,red)+
        l(20,y,x,y,fern,1,'3 3')+l(x,y,x,155,fern,1,'3 3')+handle(0,21,y,-49/a,true)+handle(1,x,155,87/z)+
        T(119,25,A+' '+n,175)+T(118,184,B+' '+k,176)+T(287,25,title,131)+image+tag(289,100,f(value,3)+' '+unit,128,gold)+
        T(289,131,'初始 '+f(base,3),120)+tag(289,162,scaleDist(cmp,0),110,cmp?peach:mint),
        n+(scale===1?'':' × '+scale)+' ÷ '+k+' ≈ '+f(value,3)+' '+unit+'。'+(share?'与全国水平比较为'+scaleDist(n,k)+'。':q===10?'这是行程平均速度。':'与红虚线对应的初始比值相比'+scaleDist(cmp,0)+'。'),
        '两轴比例固定，红虚线表示初始比值。'+(scale!==1?'单位换算系数为 '+scale+'。':'')];
    }];
  };
  const ring=(x,y,s,perc,c)=>d(x,y,s,'none',fog,13)+(perc>=100?d(x,y,s,'none',c,13):perc>0?p('M'+x+' '+(y-s)+'A'+s+' '+s+' 0 '+(perc>50?1:0)+' 1 '+(x+s*sin(3.6*perc))+' '+(y-s*cos(3.6*perc)),'none',c,13):'');
  M.percentChange=(what,a,z)=>['双环表示同口径的'+what+'。拖两条刻度，试试同样的百分点变化是否对应同样的相对变化率。',[R('前期',1,100,a,'%',.1),R('后期',0,100,z,'%',.1)],(x,y)=>[
    field(sky)+[x,y].map((n,i)=>{
      const a=92+176*i;
      return box(a-82,6,164,146)+T(a,25,i?'后期':'前期')+drag(i,ring(a,75,34,n,i?teal:blue)+T(a,80,n+'%',58),1.28)+rail(i,n,i?0:1,100,131,a-64,128);
    }).join('')+tag(180,177,'变化 '+f(y-x)+' 个百分点',248,gold),
    what+'变化 '+f(y-x)+' 个百分点。相对于前期，变化率约为 '+f((y-x)*100/x)+'%。','百分点直接相减，变化率还要除以前期比重。']];
  M.breakdown=(A,B,a,z,what)=>['将'+what+'看成百格。拖两部分的百分数，观察能否拼成同一整体。',[R(A,0,100,a,'%'),R(B,0,100,z,'%')],(x,y)=>{
    const delta=100-x-y;
    return [field(snow)+r(100,j=>b(10+j%10*15,19+Math.floor(j/10)*15,14,14,j<x?j>=100-y?red:water:j>=100-y?fern:fog,2))+
      T(85,187,'1 格 = 1%',134)+[x,y].map((v,i)=>tag(256,28+62*i,(i?B:A)+' '+v+'%',175,i?mint:sky)+rail(i,v,0,100,57+62*i,183,146)).join('')+
      tag(259,164,delta<0?'超出 '+(-delta)+' 格':'剩余 '+delta+' 格',177,delta<0?peach:gold),
      '两类合计 '+(x+y)+'%。'+(delta<0?'红格表示互斥类别重叠，这组数据不能成立。':'灰格表示其余 '+delta+'%。')+'若整体按 1 000 单位计，第一类占 '+(x*10)+' 单位。'];
  }];
  M.delta=(q,what,a,z,u,step=1)=>{
    const pairs=[['内陆','沿海'],['甲区','乙区'],['上期人口','本期人口'],['出生率','死亡率'],['收获','留用'],['原裸地','已恢复']][q],max=2*Math.max(a,z),reverse=q>=3;
    const extras=['示例只比较两站，不代表同纬度处处如此。','初始差距为 1 万元。','上一时段增加了 6 万人。','不含迁入和迁出。','假设未计其他调入与库存。','修复进度不能代替材料回收率。'];
    return ['拖动同尺度的两柱，核对'+what+'。'+extras[q],[R(pairs[0],0,max,q===3?z:a,u,step),R(pairs[1],0,max,q===3?a:z,u,step)],(x,y)=>{
      const delta=f(reverse?x-y:y-x),readout=[Math.abs(delta)+' mm',Math.abs(delta)+' 万元',delta+' 万人',delta+'‰',Math.max(delta,0)+' 万吨',Math.max(delta,0)+' 公顷'][q];
      const meaning=[x===y?'两站相同。':(x>y?'内陆站':'沿海站')+'降水较多。',Math.abs(delta)===1?'差距不变。':Math.abs(delta)<1?'差距缩小。':'差距扩大。',delta>0&&delta<6?'总数仍上升，增量减小。':'人口增量 '+delta+' 万人。','自然增长率 '+delta+'‰。',delta<0?'不够留用，缺 '+(-delta)+' 万吨。':'可供调出 '+delta+' 万吨。',delta<0?'恢复面积超过原裸地，需检查范围。':'待恢复 '+delta+' 公顷。'][q];
      return [field(sky)+box(8,8,199,183)+[x,y].map((n,i)=>{
        const h=99*n/max,c=59+97*i;
        return T(c,28,n+u,90)+drag(i,b(c-25,148-h,50,h,i?teal:blue,3),-99/max,true)+handle(i,c,148-h,-99/max,true)+T(c,179,pairs[i],87);
      }).join('')+l(23,150,191,150,deep,2)+
        (q===0?rain(279,50,Math.ceil(y*10/max),1.3):q===1?city(281,86,1.23):q<=3?r(5,i=>person(234+i*24,84,i%2?fern:blue,.93)):q===4?r(5,j=>crop(234+24*j,85,1.45)):grid(234,17,98,73,x?Math.round(y*100/x):0))+
        T(282,116,['相差','差距','增量','自然增长率','余粮','待恢复'][q],132)+tag(283,150,q===5&&delta<0?'核对范围':readout,133,gold),meaning+extras[q]];
    }];
  };
  M.dual=(what,labels,a,z,units)=>{
    const [A,B]=labels.split(' '),[s,h]=units.split(' ');
    return ['竖拖中间红点。点蓝柱、红线或下方图例，让对应的轴亮起。',[C('读轴',[A,B]),R(B,0,2*z,z,h,z/10)],(n,k)=>{
      const y=142-49*k/z;
      return [field(snow)+T(180,19,what,240)+tile(61,44,238,98,4,4)+l(61,44,61,142,blue,n?1:4)+l(299,44,299,142,red,n?4:1)+
        r(3,i=>T(30,49+49*i,f((2-i)*a),51,blue,12)+T(330,49+49*i,f((2-i)*z),51,red,12))+
        tap(0,0,r(3,j=>b(85+74*j,142-[35,49,62][j],42,[35,49,62][j],n?sea:blue,3)))+
        tap(0,1,p('M106 68L180 '+y+'L254 91','none',red,n?4:2)+d(106,68,4,red)+d(254,91,4,red))+handle(1,180,y,-49/z,true)+
        tabs(0,n,[A+' · '+s,B+' · '+h]),'中间时点，'+(n?'红线读右轴 '+k+h:'蓝柱读左轴 '+a+s)+'。另一项为 '+(n?a+s:k+h)+'。','柱和线相交也不能直接比较不同量纲的数。'];
    }];
  };
  M.product=q=>{
    const [A,B,a,z,u]=[['产出万元','单位能耗',120,8,'单位'],['人口万人','人均消耗',80,5,'万单位'],['原料吨数','废钢份额%',150,40,'吨'],['实地亩数','满种季数',40,2,'亩次'],['日行千米','保鲜天数',280,2,'千米']][q];
    const max=q===3?3:q===2?100:2*z;
    return ['横拖宽、竖拖高。黄色参照框表示原记录，乘积随哪条边变化？',[R(A,1,2*a,a),R(B,1,max,z)],(n,k)=>{
      const v=f(n*k/(q===2?100:1)),w=90*n/a,h=101*k/max;
      return [field(mint)+box(7,8,227,184)+b(35,141-h,w,h,q===3?leaf:water,0)+tile(35,40,180,101,6,q===3?3:5)+
        b(35,141-z*101/max,90,z*101/max,'none',0,ochre,2)+T(121,26,B+' '+k,179)+T(121,185,A+' '+n,187)+
        handle(0,35+w,156,90/a)+handle(1,21,141-h,-101/max,true)+T(293,36,['总能耗','总消耗','废钢量','播种面积','可达路程'][q],108)+
        (q===4?train(292,90):q===3?r(4,j=>crop(256+24*j,89)):city(292,90,.92))+tag(293,130,v+u,112,gold),
        n+' × '+k+(q===2?'%':'')+' = '+v+u+'。'+(q===4?'假定沿给定路线匀速行进，无装卸及等待。':'改一项后可调另一项来保持乘积。')];
    }];
  };
  M.stack=()=>['拖动左侧分界和右侧柱顶。上段起点跟随下段移动，读出两段各自的年均量。',[R('捕捞',0,60,25,'万吨'),R('养殖',0,60,45,'万吨')],(a,z)=>[
    field(sky)+box(10,9,172,181)+tile(40,40,103,120,1,6)+b(50,160-a,82,a,deep,0)+b(50,160-a-z,82,z,teal,0)+
    l(33,160-a,138,160-a,earth,2)+l(46,160-a-z,156,160-a-z,red,2)+handle(0,32,160-a,-1,true)+handle(1,155,160-a-z,-1,true)+
    tag(273,47,'合计 '+(a+z),146,gold)+tag(273,99,'养殖 '+z,146,mint)+tag(273,151,'捕捞 '+a,146),
    '上段为 '+(a+z)+' − '+a+' = '+z+' 万吨。下段为 '+a+' 万吨。']];

  M.lapse=(base,start,temp)=>['沿山坡竖拖黄色测站钮。假定同地、同一时刻，每升高 100 m 气温下降 0.6 ℃。再改变坡脚气温。',
    [R('测站海拔',base,5000,start,'m',100),R('基准气温',-10,35,temp,'℃')],(h,a)=>{
      const k=(h-base)/(5000-base),x=46+150*k,y=149-117*k,v=f(a-(h-base)*.006,1);
      return [skyline()+sun(32,32,.8)+p('M0 172L46 149L196 32L233 85L263 144L360 168V200H0Z',pine)+
        p('M130 84L196 32L235 88L203 72L185 86L172 69Z',paper)+p('M0 198L100 121L144 156L187 126L288 198Z',fern)+
        cloud(81,68,.75)+home(53,155,.6)+r(5,j=>tree(92+j*22,163-j*5,.51))+
        l(x,y,243,y,red,1.6,'4 3')+d(x,y,6,red)+handle(0,x,y,-117/(5000-base),true)+
        tag(106,16,h+' m · '+v+' ℃',153)+tag(95,180,'坡脚 '+base+' m',157)+box(262,8,90,183)+T(307,30,'坡脚气温',84)+
        b(301,46,12,90,fog,6)+b(301,116-2*a,12,20+2*a,red,5)+d(307,137,10,red)+handle(1,307,116-2*a,-2,true)+T(307,172,a+' ℃',76),
        '高差 '+(h-base)+' m，估算降温 '+f((h-base)*.006,1)+' ℃，测站约 '+v+' ℃。','这是教材平均递减率示意，实际气温还受天气等影响。'];
    }];
  M.mountainRain=q=>['点任一侧山坡让空气从该侧吹来。再沿山脊方向拖动气团，判断气流正在爬升还是下沉。',
    [C('来向',['西来','东来'],q%2),C('水汽',['充足','很少']),R('从西到东的位置',0,100,q===3?72:28,'%')],(n,k,m)=>{
      const x=25+3.1*m,y=32+Math.abs(m-50)*1.58,up=n?m>50:m<50;
      return [field(sky)+p('M0 144H25L180 61L335 144H360V200H0Z',sand)+
        r(2,j=>tap(0,j,at(180,61,p(j?'M0 0L155 83H0Z':'M0 0L-155 83H0Z',n===j&&!k?fern:soil)+
          l(j?18: -18,13,j?128:-128,72,n===j?mint:ivory,1.2))+tag(83+j*193,146,(j?'东':'西')+'坡 · '+(j===n?'迎风':'背风'),143)))+
        arr(n?328:32,117,180,39,water,3)+arr(180,39,n?32:328,117,earth,3)+
        drag(2,k?sun(x,y,.75):up||m===50?rain(x,y,6,.88):cloud(x,y,.66),3.1)+handle(2,x,y,3.1)+
        tabs(1,k,['水汽足','水汽少'],180,8,170)+tabs(0,n,['西风','东风'],180,181,171),
        (n?'东坡':'西坡')+'迎风。气团'+(m===50?'正在越过山脊。':up?'正在上升，气温通常下降。':'正在下沉，气温通常回升。')+(k?'缺水汽仍可能少雨。':up?'水汽充足有利于成云降水。':'越山后一般相对干燥。')];
    }];
  M.climateLayers=q=>{
    const months=['一月','七月','全年'],layers=['温度','年雨量','叠加'],temps=[[-6,-4,-2],[18,20,22],[2,4,6]];
    return ['点九宫格换位置，分别跟踪红线上的温度和底色的年降水量。',[C('温度时段',months,[2,1,0,2][q]),C('要素',layers,2),R('采样点',1,9,q+3,'号')],(m,k,n)=>{
      const z=n-1,v=temps[m][Math.floor(z/3)],a=400+200*(z%3);
      return [field(snow)+r(9,j=>{
        const x=30+j%3*66,y=16+Math.floor(j/3)*47;
        return tap(2,j+1,b(x,y,66,47,k===0?sky:[mint,sea,water][j%3],0)+
          (k===1?'':l(x,y+23,x+66,y+23,red,2))+d(x+33,y+23,10,j===z?gold:paper,deep,j===z?2:1)+T(x+33,y+27,j+1,16,deep,12));
      })+tile(30,16,198,141,3,3)+
        (k===1?'':r(3,j=>T(15,44+j*47,temps[m][j],27,red,12)))+
        T(290,25,months[m]+' · '+n+' 号',119)+tag(290,51,k===1?'温度已隐藏':v+' ℃',115,peach)+
        tag(290,81,k===0?'雨量已隐藏':a+' mm',115,sky)+r(3,j=>press(0,j,m,250+40*j,132,months[j],37))+tabs(1,k,layers),
        n+' 号位置。'+(k===1?'':months[m]+'均温 '+v+' ℃。')+(k?'年雨量示例值 '+a+' mm，底色由浅到深依次为 400、600、800 mm。':'底色当前不表示降水。')+(k===1?'当前月别选项只预设温度图层。':'')];
    }];
  };
  M.imageCase=q=>['拖动观测记录的分界线，对齐两个时次。点图上的目标切换观测与推测。',[R('前一时次占图宽',0,100,46,'%'),C('图层',['仅记录','叠加假设'])],(n,k)=>{
    const x=20+n*3.2,atmos=q===2?'黄褐色带':q===3?'云系中心':'云区';
    const image=j=>{
      const a=98+123*j,h=90-j*15;
      return b(18,33,324,112,j?deep:water,0)+p('M18 33H62L122 75L87 114L105 145H18Z',leaf)+tile(18,33,324,112,7,4)+
        (q===2?fade(.84,oval(a,h,62,26,sand)):q===3?r(8,i=>at(a,h,p('M0 0Q12 -4 22 -36','none',snow,7),1,45*i)):cloud(a,h,1.63))+
        d(a,h,5,red)+(!k?'':l(a,h,a+77,h-22,gold,2,'5 4')+d(a+77,h-22,8,'none',gold,2));
    };
    return [field(sky)+T(86,22,'左 · 08 时',143)+T(273,22,'右 · 14 时',140)+
      tap(1,1-k,image(1)+'<svg x="0" y="0" width="'+x+'" height="149" style="width:'+x+'px;height:149px;overflow:hidden">'+image(0)+'</svg>')+
      l(x,30,x,150,paper,3)+handle(0,x,122,3.2)+tabs(1,k,['仅记录','叠加假设']),
      '08 时画面占 '+n+'%。红点为'+atmos+'的模拟观察位置。'+(k?'黄色虚线只示意下一时次的位置推测。':'比较两时次的实际观测点。')+(q===2?'地面能见度仍需现场记录。':'不能仅凭云区断定地面降雨。')];
  }];
  M.gradient=()=>['两端温差都是 4 ℃。拖动两条样带右侧黄钮，比较同样温差分布在多长的距离上。',[R('甲长',20,120,35,'km',5),R('乙长',20,120,80,'km',5)],(a,z)=>[
    field(snow)+[a,z].map((n,j)=>{
      const y=42+j*84;
      return T(180,y-17,(j?'乙 ':'甲 ')+n+' km · 每 10 km 变化约 '+f(40/n)+' ℃',311)+
        b(27,y,2.48*n,37,j?mint:sky,0)+r(5,h=>l(27+.62*n*h,y,27+.62*n*h,y+37,[blue,teal,fern,soil,red][h],2))+
        handle(j,27+2.48*n,y+18,2.48);
    }).join('')+T(180,188,'两端 0 ℃ 到 4 ℃，相邻线差 1 ℃',330),
    '同一比例尺、同一等温距，'+(a===z?'两段变化同样快。':(a<z?'甲':'乙')+'线更密，单位距离的温度变化更大。')]];
  M.dimensions=()=>['点击两根柱子所属的时空维度，在一组对照中始终只变一个条件。',[C('比较',['空间','季节','年际']),C('起点',['甲站','乙站']),C('年次',['2020','2021'])],(k,n,j)=>{
    const v=(i,t,h)=>[22,40,32,27,103,90,85,127][i*2+t+h*4],base=v(n,j,0),other=v(k===0?1-n:n,k===2?1-j:j,k===1?1:0);
    return [field(sky)+[base,other].map((z,i)=>{
      const x=92+i*176,station=(i&&k===0?1-n:n)?'乙':'甲',year=2020+(i&&k===2?1-j:j);
      return tap(i?2:1,i?1-j:1-n,box(x-81,8,162,147)+T(x,28,station+'站 · '+year+'年'+(i&&k===1?'6':'1')+'月',150)+b(x-42,144-z*.65,84,z*.65,water,3)+T(x,136-z*.65,z+' mm'));
    }).join('')+tabs(0,k,['空间','季节','年际']),
    '一组教学记录。两项相差 '+Math.abs(base-other)+' mm，只改变了'+['地点','月份','年份'][k]+'。点击左图换起点、右图换年次。'];
  }];
  M.clothes=()=>['拖动同一天的两支温度计。点衣物比较两种穿着计划，看能否应对温差。',[R('清晨温度',0,18,8,'℃'),R('午后温度',18,35,31,'℃'),C('衣物',['单层','可增减'])],(a,z,k)=>[
    skyline()+[a,z].map((v,i)=>{
      const x=51+i*249;
      return b(x-8,46,16,87,paper,7)+b(x-6,133-v*2.45,12,v*2.45,red,5)+d(x,136,10,red)+T(x,26,(i?'午后 ':'清晨 ')+v+'℃',97)+handle(i,x,133-v*2.45,-2.45,true);
    }).join('')+tap(2,1-k,person(180,141,k?deep:paper,2.4)+(k?l(180,83,180,122,gold,3):'')+tag(180,30,'温差 '+(z-a)+' ℃',134))+tabs(2,k,['单层','可增减']),
    '温差 '+(z-a)+' ℃。'+(k?'分层穿着便于随气温增减。':'单层衣物可调余地较小。')+'个别天气和衣物记录不能代表整个地区全年状况。']];
  M.oasis=q=>{
    const sources=['山地融水','引河灌溉'];
    return ['拖动采样点横穿沙地。点击山地切换水源，改变上游取水量后看下游可供量。',[C('水源',sources,q===2?1:0),R('样点距水道',0,100,q===0?14:60,'格'),R('上游取用',0,60,q===1?40:15,'份',5)],(k,x,n)=>{
      const left=60-n,reach=left*.92,wet=x<=reach&&left>0;
      return [field(sand)+b(0,0,360,62,sky,0)+tap(0,1-k,hill(70,76,1.33)+hill(128,76,.85)+tag(244,24,sources[k]+' ›',133))+
        p(k?'M0 69H86L87 145':'M76 38L87 77V145','none',water,7)+
        b(91,79,reach*2.45,66,mint,1)+r(Math.ceil(reach/7),i=>tree(100+i*17,139-i%2*16,.74))+
        l(87,104,332,104,earth,1,'5 3')+handle(1,87+2.45*x,104,2.45)+T(245,63,'下游可供 '+left+' 份',171)+
        T(74,182,'上游用 '+n,126)+rail(2,n,0,60,177,150,180),
        '上游补给 60 份，扣除 '+n+' 份，向下游供 '+left+' 份。样点距水道 '+x+' 格，'+(wet?'位于模拟补水带内。':'没有得到图示补水。'),'色带宽度只表达补水范围可能变化，不能推断实际灌溉距离。'];
    }];
  };

  const pin=(x,y,on=true)=>d(x,y,9,on?red:pine,paper,2)+d(x,y,3,paper);
  const vessel=(x,y,s=1)=>at(x,y,p('M-16 0H16L8 8H-8Z',deep)+b(-5,-7,11,7,snow,1)+l(0,-7,0,-16,deep,2)+p('M0 -16L9 -13L0 -10Z',red),s);
  M.waterway=q=>{
    const table=[['马六甲海峡','马来半岛','苏门答腊岛','印度洋方向','南海方向'],['苏伊士运河','非洲','亚洲','地中海','红海'],['巴拿马运河','北美洲','南美洲','太平洋','大西洋'],['白令海峡','亚洲','北美洲','太平洋','北冰洋']];
    const pair=[ [0,1],[1,2],[3,1] ][q].map(i=>table[i]),names=pair.map(k=>k[0]);
    return ['沿水道上下拖船，横向点击两岸。此图说明连通关系，未按真实方位、宽度绘制。',[C('通道',names),R('沿程',0,100,40,'%'),C('关注',['水域','陆地'])],(n,k,m)=>{
      const [name,a,z,u,v]=pair[n],y=44+.72*k;
      return [field(water)+p('M0 8Q195 5 125 64T145 151H0ZM360 7Q197 7 238 52T232 156H360Z',leaf)+
        tap(2,1,tag(73,71,a,124,m?gold:paper)+tag(291,71,z,127,m?gold:paper)+tree(61,129,.87)+hill(292,124,.7))+
        tap(2,0,tag(180,18,u,145,m?paper:gold)+tag(180,143,v,133,m?paper:gold))+
        (m?l(76,90,289,90,red,3,'5 3'):arr(180,33,180,125,paper,2))+
        drag(1,vessel(180,y,1.13)+handle(1,208,y,.72,true),.72,true)+tabs(0,n,names),
        name+'沿程 '+k+'%。'+(m?'看两岸，分别是'+a+'和'+z+'。':'沿水路从'+u+'一端通向'+v+'。'),'运河为人工水道，海峡为天然水道。'];
    }];
  };
  M.shore=q=>{
    const labels=[['海峡','海湾'],['边缘海','开阔大洋'],['大陆与岛','大陆相连'],['半岛','群岛'],['陆地接壤','隔海相望']][q];
    return ['拖动红色横断线，观察它穿过了几段陆地。点击名称切换海岸形态，草图只示位置关系。',[C('情境',labels),R('横断线',0,100,55,'%')],(k,n)=>{
      const y=36+.94*n,t=(y-31)/108,edge=143-72*t*(1-t);
      const cut=(cx,cy,rx,ry)=>{
        if(Math.abs(y-cy)>=ry)return [];
        const dx=rx*Math.sqrt(1-((y-cy)/ry)**2);
        return [[cx-dx,cx+dx]];
      };
      const bands=(cx,cy,rx,ry)=>[0,1,2].flatMap(i=>cut(cx,cy+i*33,rx,ry));
      const sections=q===0?(k&&y<=60?[[0,360]]:[[0,edge],[360-edge,360]]):
        q===1?(k?[]:[[0,72],...bands(209,42,15,9)]):
        q===2?(k?[[0,Math.max(256,cut(250,83,33,30)[0]?.[1]||0)]]:[[0,150],...cut(250,83,33,30)]):
        q===3?(k?[...bands(77,46,44,10),...bands(228,46,30,10)]:y>=64&&y<=102?[[0,250]]:[[0,90]]):
        k?[[0,144],[218,360]]:[[0,360]];
      const overview=q===0?p('M0 31H143Q107 85 143 139H0ZM360 31H217Q253 85 217 139H360Z',leaf)+(k?b(106,31,149,29,leaf,0):''):
        q===1?(k?wave(72,60,16):b(0,31,72,108,leaf,0)+r(3,j=>oval(209,42+j*33,15,9,leaf))):
        q===2?b(0,31,150,109,leaf,0)+oval(250,83,33,30,leaf)+(k?b(124,32,132,105,leaf,0):''):
        q===3?(k?r(3,i=>oval(77,46+i*33,44,10,leaf)+oval(228,46+i*33,30,10,leaf)):b(0,31,90,109,leaf,0)+b(63,64,187,38,leaf,0)):
        b(0,31,k?144:180,108,leaf,0)+b(k?218:180,31,k?142:180,108,sand,0);
      const report=[k?'上端水域止于陆地。':'中间水道连通两端。',k?'图中取景远离陆地。':'海域外侧可见岛链。',k?'已接成连续陆地。':'海水把岛和大陆分开。',k?'多块陆地四面环水。':'伸入海中的陆地仍连接大陆。',k?'两地之间隔着海面。':'两地有共同陆地界线。'][q];
      return [field(sea)+overview+T(180,22,labels[k]+' · 横线 '+n+'%',290)+l(0,y,360,y,red,2,'6 3')+handle(1,173,y,.94,true)+b(0,143,360,12,water,0)+sections.map(([x,z])=>b(x,143,z-x,12,fern,0)).join('')+tabs(0,k,labels),
        report+' 当前横线约经过 '+sections.length+' 段陆地。下条用绿色表示示意陆段。','一条截线不能说明整个海岸轮廓，移动后再比较。'];
    }];
  };
  M.fishery=()=>['从杭州湾向东查找候选海域，竖拖定位点核对纬度。图中北向朝上。',[C('位置',['湾西','湾东']),R('北纬',28,32,31,'°')],(n,k)=>{
    const x=n?239:64,y=22+(32-k)*30;
    return [field(sea)+p('M0 0H154L126 48L89 77L149 102L172 168H0Z',leaf)+r(5,j=>oval(172+21*j,62+j%2*23,7,10,mint))+
      r(5,j=>l(42,22+j*30,345,22+j*30,paper,1,'4 3')+T(20,27+j*30,(32-j)+'°',35,deep,12))+tag(145,78,'杭州湾',79)+
      handle(1,x,y,-30,true)+T(326,22,'北 ↑',50)+tabs(0,n,['湾西','湾东']),
      '当前在杭州湾以'+(n?'东':'西')+'约 '+k+'°N。'+(n&&k===30?'同时符合两项参照条件。':'再核对位置和纬线。')];
  }];
  M.origin=()=>['点任一支源流切换调查记录，再点下排看当年认定。图只示河流汇合关系。',[C('时间',['1978 年','1985 年']),C('资料',['河道','加入认定'])],(n,k)=>{
    const names=['卡日曲','约古宗列曲'];
    return [field(mint)+hill(63,88,.85)+hill(96,144,1.13)+
      r(2,i=>tap(0,i,l(108,54+76*i,211,93,n===i&&k?red:water,7)+pin(108,54+76*i,k&&n===i)+tag(77,25+72*i,names[i],119,k&&n===i?gold:paper)))+
      arr(211,93,327,93,water,5)+tag(274,33,[1978,1985][n]+' 年',130)+tag(271,128,k?(n?'综合确认':'考察判断'):'仅看河道',146)+tabs(1,k,['河道','加入认定']),
      [1978,1985][n]+' 年 · '+(k?'该记录指向'+names[n]+'。':'两支源流汇入同一河道。'),'名称认定更替不能直接说明河道发生迁移。'];
  }];
  M.catchment=q=>['点击干流或侧支，拖动底部游标判断汇流方向。虚线是示意汇水范围。',[C('追踪',['干流','侧支'],q===2?1:0),R('进度',0,100,40,'%')],(n,k)=>{
    const fork=q===4,a=[23,60],z=[185,88],end=[331,125],side=fork?[324,28]:[78,138],path=n?(fork?[a,z,side]:[side,z,end]):[a,z,end],j=k<50?0:1,t=(k-j*50)/50;
    const x=path[j][0]*(1-t)+path[j+1][0]*t,y=path[j][1]*(1-t)+path[j+1][1]*t;
    return [field(mint)+b(303,0,57,157,sea,0)+'<path d="M13 43Q90 -4 213 27L292 82L291 138Q217 149 45 154Z" fill="none" stroke="#398361" stroke-dasharray="4 3"/>'+
      r(4,j=>hill(43+53*j,45+j*2,.43,fern))+tap(0,0,l(...a,...z,water,10)+l(...z,...end,water,10))+
      tap(0,1,l(...side,...z,deep,7))+r(2,i=>arr(...path[i],...path[i+1],red,2.6))+pin(x,y)+
      tag(70,25,fork?'分汊':'汇流',83)+T(280,152,k+'%',82)+rail(1,k,0,100),
      (n?'侧支路径':'干流路径')+' · '+(k===50?'到达交会处。':k<50?'交会前。':'交会后。')+(fork?'河道向海一侧分开。':'支流汇入干流，两者同属该流域。')];
  }];
  const polarView=q=>['点极区选择观察对象。切换海陆、冰层或降水记录，比较不同资料能说明什么。',[C('资料',['海陆','冰层','降水'],q),C('极区',['北极','南极'],q===1?1:0)],(n,k)=>{
    const info=[['中心为海洋','中心为大陆'],['海冰','大陆冰盖'],['需查年降水量','需查年降水量']][n];
    return [field(night)+r(2,i=>{
      const x=91+178*i;
      return tap(1,i,d(x,77,54,i?water:leaf,i===k?gold:paper,i===k?4:1)+d(x,77,37,i?leaf:water)+
        r(6,j=>at(x,77,l(-50,0,50,0,'#ffffff6c',1),1,30*j))+
        (n===1?d(x,77,i?35:25,snow)+r(4,j=>at(x,77,oval(0,-42,10,4,snow),1,90*j)):n===2?rain(x,71,6,.91):'')+
        tag(x,18,i?'南极':'北极',89,i===k?gold:paper)+T(x,151,info[i],160,paper));
    })+tabs(0,n,['海陆','冰层','降水']),
      (k?'南极':'北极')+'附近 · '+info[k]+'。'+(n===2?'现有冰雪积存不能充当一年降水量。':'冰层和海陆轮廓为关系示意，未表示实际面积。')];
  }];
  M.polar=()=>polarView(0);M.polarRecord=q=>polarView(q?0:1);
  M.drift=q=>{
    const names=['约 2 亿年前','约 6500 万年前','今天'];
    return ['把两块示意陆地横向移动，检查岸线、地层和化石线索。图中间隔只表示演变顺序。',[R('阶段',0,2,q),C('线索',['地层','化石','间距'],q)],(n,k)=>{
      const w=n*48+4;
      return [field(water)+[0,1].map(i=>{
        const x=180+(i?1:-1)*w/2;
        return drag(0,at(x,83,p(i?'M0 -54L21 -20L-9 21L0 56H106V-54Z':'M0 -54L21 -20L-9 21L0 56H-106V-54Z',sand,earth)+
          (k===0?l(i?10:-90,-38,i?90:8,-38,red,9):k===1?r(3,j=>at((i?1:-1)*(35+j*20),16,oval(0,0,6,11,earth)+l(0,-10,0,10,snow,1),.85,35)):'')+
          d(i?58:-58,-8,12,gold)+T(i?58:-58,-3,'↔',20)),i?24:-24);
      }).join('')+(k===2?l(180-w/2,139,180+w/2,139,gold,4):'')+tag(180,16,names[n],157)+tabs(1,k,['地层','化石','间距']),
        names[n]+' · '+['对读两岸岩层能否延续。','核对两侧相近化石的类型与时代。','间距档位 '+n+'。给出的阶段不等时，不能据此量速度。'][k],'此图为板块运动解释示意，不是大陆轮廓复原。'];
    }];
  };
  M.fossil=q=>['点击海面或岩层切换证据，竖拖两期地表的相对高度。只比较遗迹与海平面。',[C('证据',['海生化石','古森林','人工堤岸'],q),R('相对海面',-45,45,q?-25:32,'格')],(n,k)=>{
    const y=109-k;
    return [field(sky)+b(0,109,360,91,sea,0)+b(44,y,247,200-y,soil,0)+r(3,j=>l(44,y+7+9*j,291,y+7+9*j,sand,2))+
      tap(0,(n+1)%3,n===0?at(143,y+13,oval(0,0,18,9,ivory)+p('M-16 0L-29 -10V10Z',ivory)+d(10,-2,2,earth)):n===1?r(4,j=>tree(93+j*37,y,.67)):b(240,y-35,18,37,deep,0))+
      l(0,109,360,109,blue,2,'5 3')+handle(1,285,y,-1,true)+tag(174,20,'相对海面 '+k+' 格',178)+tabs(0,n,['海生化石','古森林','人工堤岸']),
      '遗迹所在层面现'+(k>0?'高于':k<0?'低于':'齐平于')+'海面。'+['海生动物遗迹提示曾为海洋环境。','原地古森林表明曾有陆地环境。','人工堤岸须结合围垦记录核查。'][n],'图只说明相对位置，不能单据此判定海面升降还是陆地升降。'];
  }];

  const stars=()=>field(night)+r(34,j=>d(8+(j*61)%342,7+(j*j*17)%140,j%3===1?1.2:.7,paper));
  const lunar=(x,y,s,mars=false)=>d(x,y,s,mars?soil:'#adc6cf')+fade(.38,d(x-s*.24,y-s*.34,s*.41,paper)+d(x+s*.34,y+s*.21,s*.21,deep)+d(x-s*.41,y+s*.39,s*.13,deep));
  const satellite=(x,y,s=1)=>at(x,y,b(-8,-7,16,14,ivory,2)+b(-24,-5,14,10,water,1,paper)+b(10,-5,14,10,water,1,paper)+d(0,0,3,orange),s);
  M.mission=q=>{
    const groups=[
      [['近地实验','空间站',0,1],['探月任务','月面遥测',1,1],['探火任务','火星巡视',2,3]],
      [['月面取样','采样点',1,2],['离开月球','返回途中',1,4],['样品回地球','回收样品',0,2]],
      [['绕','环月飞行',1,1],['落','着陆月面',1,2],['回','返回地球',0,4]],
      [['进入太空','近地飞行',0,1],['着陆月球','月面活动',1,2]],
      [['环绕','火星轨道',2,1],['着陆','火星表面',2,2],['巡视','沿表面移动',2,3]]
    ],rows=groups[q],names=rows.map(v=>v[0]);
    return ['点下方目标，再横拖探测器演示轨道、着陆或返回。轨迹表示任务关系，未按实际比例绘制。',[C('任务',names),R('阶段进度',0,100,65,'%')],(n,k)=>{
      const [name,detail,where,h]=rows[n],x=where===0?79:275,theta=k*3.6,mars=q===4||q===0&&n===2;
      let pos,route;
      if(h===1){pos=[x+59*sin(theta),87-59*cos(theta)];route=oval(x,87,59,59,'none',gold,1.6)}
      if(h===2){pos=[x,24+k*.16];route=arr(x,17,x,43,gold,2)}
      if(h===3){const a=k*.8-40;pos=[x+45*sin(a),87-45*cos(a)];route=p('M'+(x-29)+' 53Q'+x+' 31 '+(x+29)+' 53','none',gold,2)}
      if(h===4){pos=[275-1.96*k,40-20*sin(k*1.8)];route=p('M275 40Q177 0 79 40','none',gold,2)}
      return [stars()+orb(79,87,40)+lunar(275,87,40,mars)+route+drag(1,satellite(...pos,.73),2.8)+
        T(79,156,'地球',92,paper)+T(275,156,mars?'火星':'月球',92,paper)+T(177,82,detail,98,gold)+
        handle(1,177,110,2.8)+T(177,147,k+'%',64,paper)+tabs(0,n,names),
        name+' · '+detail+'。演示位置 '+k+'%。'+['','设备在轨道上。','按目标接近表面。','巡视与固定着陆的区别是地点在变。','线路由月球指向地球。'][h],
        '进度只演示所选阶段，不能从图上估计真实用时。'];
    }];
  };
  const timeText=h=>String(Math.floor(((h%24)+24)%24)).padStart(2,'0')+':'+String(Math.round((((h%24)+24)%24)*60)%60).padStart(2,'0');
  const dayText=h=>(h<0?'前日 ':h>=48?'后日 ':h>=24?'次日 ':'')+timeText(h);
  const dial=(x,y,h,scale=1)=>at(x,y,d(0,0,41,paper,deep,2)+r(12,j=>at(0,0,l(0,-38,0,j%3?-34:-30,deep,1.7),1,30*j))+
    arr(0,0,24*sin(h*30),-24*cos(h*30),red,3)+l(0,0,33*sin(h*360),-33*cos(h*360),blue,2)+d(0,0,3,deep),scale);
  M.localTime=q=>['将地方太阳正午固定在 105°E。左右拖两点，同一时刻对读各自地方太阳时。',[R('甲东经',75,135,q?100:105,'°'),R('乙东经',75,135,115,'°')],(a,z)=>[
    field(sky)+tile(23,19,314,78,12,3)+l(180,15,180,101,ochre,2,'4 3')+sun(180,112,.57)+[a,z].map((v,i)=>{
      const x=23+(v-75)*314/60,y=37+44*i;
      return l(x,19,x,97,i?fern:red,2)+handle(i,x,y,314/60)+dial(51+177*i,148,v/15+5,.76)+T(125+176*i,138,(i?'乙 ':'甲 ')+v+'°E',86)+T(125+176*i,165,timeText(v/15+5),87);
    }).join(''),
    a===z?'两处经度相同，地方太阳时相同。':(a>z?'甲':'乙')+'偏东，地方太阳时快 '+Math.abs(a-z)*4+' 分钟。正午先到。','方向示意限同日、相近纬度。每差 15° 约差 1 小时。']];
  M.annular=q=>['拖动观测起点与时长。每格表示 1 小时，'+(q?'只给出连续有太阳的照片时段。':'黄色区表示白昼。'),[R('起点',0,23,q?9:6,'时'),R(q?'观察时长':'昼长',0,24,q?7:12,'小时')],(n,z)=>[
    stars()+d(95,99,75,deep)+r(24,i=>at(95,99,b(-6,-70,12,29,(i-n+24)%24<z?gold:water,3),1,15*(i+.5)))+
    T(95,94,z+' h',74,paper)+T(95,112,'共 24 格',74,snow,12)+T(260,31,'起点 '+timeText(n),147,paper)+rail(0,n,0,23,59,197,132)+
    T(260,96,(q?'观测 ':'昼长 ')+z+' h',151,paper)+rail(1,z,0,24,122,197,132)+tag(262,166,'占 '+f(100*z/24,1)+'%',147,gold),
    '从 '+timeText(n)+' 起到 '+dayText(n+z)+'。'+(q?(z===24?'连续 24 小时都能看见太阳，支持该日极昼判断。':'窗口不足一天，不能断言太阳全天都未落下。'):'昼长 '+z+' 小时，夜长 '+(24-z)+' 小时。')]];
  M.zoneClock=()=>['横拖两个时钟设出发钟点和时差，再改飞行总时长。比较到达时刻与起飞时刻是否同日。',[R('出发地钟点',0,23,14,'时'),R('出发地快',-10,12,6,'小时'),R('实际飞行',1,14,9,'小时')],(n,k,h)=>{
    const a=n-k;
    return [field(sky)+drag(0,dial(74,72,n),9)+drag(1,dial(286,72,a),9)+tag(75,133,'出发地 '+timeText(n),143)+tag(285,133,'当地 '+dayText(a),145)+
      T(180,21,'出发地相对目的地 '+(k>0?'+':'')+k+' h',287)+arr(124,60,236,60,water)+T(180,88,'飞行 '+h+' h',113)+
      T(179,109,dayText(a+h)+' 到',116)+rail(2,h,1,14),
      '起飞同一瞬间，目的地 '+dayText(a)+'。再加 '+h+' 小时，于 '+dayText(a+h)+' 到达。日期相对出发地起飞日。','此例采用固定时差，航程中不变更钟表规则。'];
  }];
  M.overlapHours=()=>['已换到同一时区。拖甲的结束点与乙的开始点，找出两处共同营业的整段。',[R('甲结束',9,20,15,'时'),R('乙开始',6,18,13,'时')],(a,z)=>{
    const x=t=>28+(t-6)*21,start=Math.max(8,z),end=Math.min(a,19),h=Math.max(0,end-start);
    return [field(sky)+box(6,10,348,179)+r(15,j=>l(x(6+j),41,x(j+6),143,fog,1)+T(x(6+j),31,j+6,19,deep,12))+
      b(x(8),51,x(a)-x(8),31,blue,4)+b(x(z),101,x(19)-x(z),31,teal,4)+fade(.55,b(x(start),44,h*21,96,gold,1))+
      handle(0,x(a),66,21)+handle(1,x(z),116,21)+tag(180,166,h?timeText(start)+' 至 '+timeText(end)+' · '+h+' h':'无正时长交集',260,mint),
      '甲 08:00 至 '+timeText(a)+'，乙 '+timeText(z)+' 至 19:00。共同营业 '+h+' 小时。','取较晚开门和较早关门之间的交集。'];
  }];
  M.reflect=()=>['点击行星切换目标，拖动光路进度。判断望远镜接收的可见光来自哪里。',[C('目标',['地球','有环行星']),R('光路',0,100,70,'%')],(n,k)=>{
    const v=k/50,pt=v<=1?[55+95*v,58+18*v]:[150-71*(v-1),76+64*(v-1)];
    return [stars()+sun(43,55,1.36)+tap(0,1-n,n?lunar(183,59,37,true)+oval(183,59,63,15,'none',sand,4):orb(183,59,37))+
      p('M55 58L150 76L79 140','none',gold,1.7)+at(68,147,b(-20,-9,40,18,snow,2)+b(-22,-13,8,26,teal),1,138)+
      drag(1,d(...pt,8,gold,paper,1.5),2.5)+T(226,120,v<=1?'太阳入射':'反射光',120,paper)+T(225,146,n?'有环行星':'地球',112,paper)+rail(1,k,0,100),
      (n?'有环行星':'地球')+' · 光路 '+k+'%。'+(v<=1?'太阳发出可见光，到达目标。':'部分入射光在目标处发生反射，进入观察方向。'),'图仅表示传播关系，未按真实比例和反射角绘制。'];
  }];
  M.evidence=q=>{
    const labels=['远眺','近看','类比','环行'];
    return ['横拖观察角度。切换材料后比较能观察到哪里，哪些判断还需要别的证据。',[C('材料',labels,[3,0,0,2][q]),R('观察角',-90,90,0,'°',5)],(n,k)=>{
      const x=95,y=80,w=n===1?65:50;
      return [stars()+drag(1,n===2?oval(x,y,54,63,snow)+d(x+12*sin(k),y,27,gold):orb(x,y,w,k)+
        (n===3?oval(x,y,68,22,'none',gold,2)+vessel(x+68*sin(k),y+22*cos(k),.7):mer(x,y,w,k,red,3)),1)+
        tag(258,32,labels[n]+' · '+k+'°',162)+
        (n===2?T(254,78,'蛋壳与蛋黄',151,gold):T(255,78,['可见半球示意','局部轮廓','生活比喻','行程记录'][n],145,paper))+
        rail(1,k,-90,90,121,190,139)+tabs(0,n,labels),
        labels[n]+' · '+k+'°。'+['换视角能看到不同区域。照片不能同时显示整个表面。','局部看似平坦，不代表整体没有曲率。','蛋的结构用来表达想象，不能用来测量大地。','连续环行记录能提供形状线索，不能直接测出细微差异。'][n]];
    }];
  };
  M.transmit=()=>['拖动飞行器。点击信息源，跟踪两条记录分别从哪里出发。',[C('记录',['出发前携带','途中观测']),R('路径进度',0,100,54,'%')],(n,k)=>{
    const x=104+2.13*k,y=107-.4*k;
    return [stars()+orb(51,91,36)+satellite(x,y)+arr(n?x:72,n?y+10:84,n?75:x,n?98:y+10,gold)+
      tag(180,19,n?'外部环境观测 › 地面':'地球资料 › 探测器',262)+tap(0,1-n,d(x,y+28,10,n?orange:gold,deep))+
      T(186,154,(n?'探测器':'地球')+'提供信息',200,paper)+rail(1,k,0,100),
      '位置 '+k+'%。'+(n?'探测记录描述沿途环境。':'所携资料在出发前已制作，内容介绍地球。')];
  }];
  M.world=()=>['拖动行星调整与恒星的相对距离，再点大气层。只比较单位面积接收辐射的相对大小。',[R('距离比',.7,2,1,'倍',.1),C('大气资料',['未提供','有记录'])],(n,k)=>{
    const x=55+120*n;
    return [stars()+sun(55,82,1.55)+r(5,j=>l(83,80+(j-2)*6,x,80+(j-2)*12,gold,1/n))+
      tap(1,1-k,d(x,80,34,k?sky:deep))+drag(0,orb(x,80,26),120)+handle(0,x,126,120)+
      tag(180,20,'距离 '+n+' 倍 · 相对辐射 '+f(1/n/n),260)+tabs(1,k,['大气资料未提供','已有大气记录']),
      '恒星输出不变，单位迎光面积接收的辐射与距离平方成反比。'+(k?'还要核对大气成分及其他条件。':'未提供大气资料，不能判断地面环境。')];
  }];

  const tracks=(x,y,u,v)=>l(x,y,u,v,deep,9)+l(x,y,u,v,ivory,4,'3 5');
  const clockTrip=duration=>timeText(8+duration/60);
  M.commuter=(main,extra,name)=>['从 08:00 出门。拖动分界点调主行程，拖车站后端点改接驳。点时钟切换比较基准。',[R('主行程',10,100,main,'分',5),R('接驳及换乘',0,70,extra,'分',5),C('比较时限',['60 分','90 分','120 分'],1)],(a,z,k)=>{
    const x=24+1.8*a,w=x+1.8*z,limit=60+k*30,change=a+z-limit;
    return [skyline()+home(37,79,1.18)+city(313,78,1.2)+tracks(25,94,331,94)+train(x,89,.82)+
      tap(2,(k+1)%3,dial(270,44,8+limit/60,.67)+tag(124,25,name,170))+b(24,108,306,33,paper,4)+
      b(24,109,1.8*a,31,water,1)+b(x,109,1.8*z,31,fern,1)+l(24+limit*1.8,95,24+limit*1.8,155,red,2,'3 3')+
      handle(0,x,107,1.8)+handle(1,w,143,1.8)+tag(91,180,'合计 '+(a+z)+' 分',146)+tag(263,180,clockTrip(a+z)+' 抵达',155,gold),
      '主程 '+a+' 分 + 接驳 '+z+' 分 = '+(a+z)+' 分，'+clockTrip(a+z)+' 抵达。相对于 '+limit+' 分时限，'+(change>0?'超过 '+change+' 分钟。':'还余 '+(-change)+' 分钟。'),'门到门时间包括途中等候和接驳。'];
  }];
  M.journey=()=>['两班车同日 08:00 出发。分别拖动到站车标，计算每段实际时长。',[R('甲行程',1,8,6,'h'),R('乙行程',1,8,4,'h')],(a,z)=>[
    field(sky)+r(9,j=>T(36+36*j,22,8+j+'时',35,ink,12))+
    [a,z].map((n,i)=>tracks(36,67+i*61,324,67+i*61)+T(18,66+i*61,i?'乙':'甲',21)+drag(i,train(36+n*36,62+i*61,.88),36)).join('')+
    tag(180,175,timeText(8+a)+' 与 '+timeText(8+z)+' · 差 '+Math.abs(a-z)+' h',284),
    '若把甲换成乙，'+(a>z?'节省 '+(a-z)+' 小时。':a<z?'多用 '+(z-a)+' 小时。':'用时相同。')]];
  M.crossRoute=q=>['点击线路交会点，添加或移除换乘标志。拖动列车沿蓝线到站，试着进入橙线。',[C('交会处',['跨越','可换乘'],q>1?1:0),R('旅程进度',0,100,q===1?15:65,'%'),C('目的地',['直行','换线'],1)],(n,k,h)=>{
    const blocked=!n&&h&&k>50,t=blocked?50:k,turn=h&&t>50,x=turn?180:33+2.94*t,y=turn?82+1.36*(t-50):82;
    return [field(mint)+tile(0,0,360,160,8,4)+b(0,158,360,42,paper,0)+
      l(180,14,180,150,orange,10)+l(25,82,335,82,paper,17)+l(25,82,335,82,blue,10)+
      r(5,j=>d(33+j*73.5,82,6,paper,blue,2))+d(180,150,6,paper,orange,2)+tag(82,24,'蓝线 · 起点',128)+
      press(2,1-h,-1,278,125,h?'橙线终点 ›':'蓝线终点 ›',137)+
      tap(0,1-n,tag(282,29,n?'换乘站 ›':'仅交叉 ›',136,n?gold:paper)+d(180,82,17,n?gold:paper,deep,2)+T(180,87,n?'换':'×',23))+
      tap(0,1-n,d(x,y,7,red,paper,2))+rail(1,k,0,100),
      '计划进度 '+k+'%，'+(blocked?'没有换乘标记，停在交会处，不能进入橙线。':turn?'已经从蓝线换乘到橙线。':h?'沿蓝线接近换乘点。':'沿蓝线直行，无需换乘。')+'此处只表示线路关系。'];
  }];
  const assignment=(q,energy)=>{
    const site=energy?[['水电站','火电站','东部用户'],['西部水电','西部火电','东部用户'],['西部气田','补充气源','东部城市']][q]:[['湖北车灯','江苏座套','装配地'],['来源甲','来源乙','消费地'],['铁矿','煤矿','工厂']][q],names=site.slice(0,2);
    return ['点来源地，横拖货流标记追踪方向。点击中间节点，比较共用与分开的'+(energy?'传输通道。':'运输线路。'),[C('来源',names),R('进度',0,100,38,'%'),C('连通',['共同中转','各自中转'])],(n,k,h)=>{
      const x=88+k*2.07,y=45+n*89,v=h?y:90,w=k<=50?y+(v-y)*k/50:v+(86-v)*(k-50)/50;
      return [field(mint)+p('M249 0L227 53L256 86L219 152L233 200H360V0Z',sky)+
        r(2,j=>{const a=45+89*j,z=h?a:90;
          return (energy&&q<2&&!j?hill(63,55,.87):city(63,a,.8))+press(0,j,n,61,a+17,names[j],105)+
            l(88,a,191,z,j===n?blue:teal,j===n?5:2)+arr(191,z,295,86,j===n?blue:teal,j===n?5:2);
        })+r(h?2:1,j=>tap(2,1-h,pin(191,h?45+89*j:90,false)))+press(2,1-h,-1,192,18,h?'分开 ›':'共用 ›',98)+
        city(307,86)+tag(299,117,site[2],106)+drag(1,d(x,w,9,gold,red,2),2.07)+rail(1,k,0,100),
        names[n]+' → '+(h?'独立通道':'共同通道')+' → '+site[2]+'，进度 '+k+'%。'+(energy?(q===2?'输送的是天然气。':'输送的是电能，不能由电站标记直接判断输送量。'):'通道重合不等于来源相同。'),'连接线仅示供需关系。'];
    }];
  };
  M.inputs=q=>assignment(q,false);M.supplyPath=q=>assignment(q,true);
  M.railYears=()=>['图只计教材所列两段普速铁路，截至 1953 年末。点路段加减，再拖量尺复核合计。',[C('连云港至西安',['排除','计入'],1),C('西安至兰州',['排除','计入'],1),R('估计里程',0,1800,1600,'km')],(n,k,x)=>{
    const sum=1083*n+676*k;
    return [skyline()+T(180,22,'两段普速铁路 · 1953 年末',270)+
      tap(1,1-k,fade(k?1:.35,tracks(32,85,148,85))+tag(85,53,'676 km',105,k?gold:paper))+
      tap(0,1-n,fade(n?1:.35,tracks(148,85,332,85))+tag(249,53,'1 083 km',134,n?gold:paper))+
      [32,148,332].map((u,j)=>pin(u,85)+T(u,115,['兰州','西安','连云港'][j],j===2?55:60)).join('')+
      tag(180,144,'量尺 '+x+' km',162)+rail(2,x,0,1800),
      '已计 '+(n+k)+' 段，共 '+sum+' km。估计值'+(sum===x?'与合计一致。':(x>sum?'偏高':'偏低')+Math.abs(x-sum)+' km。')];
  }];
  M.length=q=>['等面积两区。点地图改变甲区线路条数，拖动货箱量尺，比较每条通过量与总量。',[R('甲区线路',1,8,q?6:3,'条'),R('每条通过量',1,10,4,'份')],(a,z)=>[
    field(sky)+[a,4].map((k,i)=>{
      const x=11+i*175,n=i?5:z;
      return tap(0,i?4:a%8+1,box(x,9,162,148)+T(x+81,29,i?'乙 · 4 条':'甲 · '+a+' 条',139)+
        r(k,j=>l(x+12,42+j*12,x+150,42+j*12,deep,2)+r(n,h=>b(x+17+h*13,37+j*12,10,8,i?water:orange,2)))+T(x+81,149,k*n+' 份',121));
    }).join('')+rail(1,z,1,10),
    '甲 '+a+' × '+z+' = '+a*z+' 份。乙 4 × 5 = 20 份。甲线路数量'+scaleDist(a,4)+'，总量'+scaleDist(a*z,20)+'。点击乙图让甲线数与乙相同。']];
  M.radiate=()=>['点地图中的三种线路。改变取景大小，核对放射线是否经过共同中心。',[C('线路',['放射线','东西线','南北线']),R('取景半宽',25,140,100,'格')],(n,k)=>[
    field(sky)+tile(14,10,332,142,8,4)+
    tap(0,0,r(5,j=>at(176,80,l(0,0,0,65,n===0?red:soil,n===0?6:3),1,72*j)))+
    tap(0,1,l(27,50,332,50,water,n===1?8:3))+tap(0,2,l(236,8,236,154,fern,n===2?8:3))+
    pin(176,80)+b(176-k,23,2*k,114,'none',1,deep,2)+handle(1,176+k,80,1)+T(318,27,'北 ↑',60)+tabs(0,n,['放射线','东西线','南北线']),
    '观察半宽 '+k+' 格。'+['五条放射线在中心交会。','蓝线沿东西向延伸。','绿线沿南北向延伸。'][n]+'局部线段不能代替整条线路的走向。']];
  M.traffic=q=>{
    const freight=q===2,types=freight?['铁路','公路']:['行车','含停靠'];
    return [freight?'点运输方式，切换记录并拖动每批货量。分方式核算后再汇总。':'拖动观测时段长度，对读三辆车的位移。再改变取样范围，检查结果是否可比。',[C('分组',types),R(freight?'每批货量':'观测时长',1,10,5,freight?'吨':'分'),C('条件',freight?['单一方式','合计']:['同一时段','错开时段'])],(n,k,h)=>{
      const data=freight?[3*k,2*k,5*k]:[k*2,k*3,h?k*3:k*4];
      return [field(sky)+data.map((v,j)=>{
        const y=35+j*45,x=91+v*4.4;
        return tap(0,j%2,l(90,y,325,y,deep,7)+l(90,y,325,y,paper,1.2,'4 3')+T(46,y+4,freight?['铁路','公路','合计'][j]:['甲车','乙车','丙车'][j],76)+
          (freight?b(x-11,y-11,23,18,(h?j===2:n===j)?orange:water,3):train(x,y-5,.46)));
      }).join('')+(!freight&&n?train(94,155,.47):'')+rail(1,k,1,10)+press(2,1-h,-1,265,152,freight?(h?'合计':'分项'):(h?'错时':'同时'),126),
      freight?'示例铁路 3 批，公路 2 批。所选合计 '+data[h?2:n]+' 吨。':'三车位移 '+data.join('、')+' 格。'+(h?'时段不同，不能直接代表同一时段路况。':'本组平均速度 '+f(data.reduce((a,b)=>a+b,0)/((n?4:3)*k))+' 格/分。')+(n?'加入一条停车记录。':'只统计行车。')];
    }];
  };

  const settlement=q=>{
    const names=['前期','后期','两期叠加'];
    return ['点击地图切换时期，辨认新增点。横拖分级门槛，在同一门槛下比较两期。',[C('观察',names,2),R('大点门槛',20,80,50,'份',5),C('分级',['统一','后期放宽'])],(n,k,z)=>{
      const data=[[27,65,20,28],[78,40,45,65],[131,88,60,63],[206,53,55,58],[246,111,0,36],[302,71,49,51]],after=k-z*10,newCount=data.filter(a=>a[2]===0).length,raised=data.filter(a=>a[2]&&a[2]<k&&a[3]>=after).length;
      return [field(mint)+tap(0,(n+1)%3,p('M0 113Q53 112 134 68T360 47','none',water,10)+tile(10,16,340,113)+
        data.map(([x,y,a,m])=>(n!==0?d(x,y,m>=after?15:8,a?orange:gold,deep,1):'')+
          (n!==1&&a?d(x,y,a>=k?16:9,n===2?'none':sky,blue,3):'')).join('')+tag(157,18,names[n]+' ›',107))+
        T(180,146,'蓝圈 ≥ '+k+' · 后期 ≥ '+after+' · '+(q===2?'工业':'城市')+'规模',332)+rail(1,k,20,80,180,25,154)+press(2,1-z,-1,273,179,z?'分级不同 ›':'同一分级 ›',144),
        '示意图中后期新增 '+newCount+' 个点，另有 '+raised+' 个旧点由小变大。'+(z?'门槛不同，不能把符号变化都当成增长。':'分级一致，可逐点比较。')+'前期蓝圈，后期橙点，新增点为黄色。'];
    }];
  };
  M.cities=settlement;M.centers=()=>settlement(2);
  M.dots=q=>{
    const labels=[['省域份额','城市门槛点'],['指数分级','资料状态'],['类别','标记范围']][q];
    return ['点击样区，先读底色再读点层。改变门槛检查点是否消失，留意资料空缺。',[R('样区',1,6,3),R('点层门槛',10,80,45,'份',5),C('图层',labels)],(n,k,h)=>{
      const data=[35,16,null,41,77,28],colors=[mint,leaf,'#d4d4d4',teal,fern,leaf],v=data[n-1];
      return [field(sky)+r(6,j=>{
        const x=10+j%3*77,y=8+Math.floor(j/3)*69;
        return tap(0,j+1,b(x,y,71,64,colors[j],4,n===j+1?red:paper,n===j+1?3:1)+T(x+18,y+21,j+1,31)+
          (j===2?T(x+36,y+45,'缺资料',55):h&&data[j]>=k?d(x+43,y+37,10,gold,ink,2):''));
      })+tag(295,31,'区 '+n,100)+T(295,69,v===null?'资料缺失':q?'样本 '+v:'城市量 '+v,107)+
        press(2,1-h,-1,295,102,labels[h],108)+T(295,137,'门槛 '+k,108)+rail(1,k,10,80),
        '样区 '+n+' · '+(v===null?'灰色表示缺资料，不能按零计算。':h?(v>=k?'达到示例点层门槛。':'低于示例门槛，没有点不代表数值为零。'):'看的是区域分组，点层当前关闭。')+'所用样本均为示例。'];
    }];
  };
  M.rank=q=>['拖动甲项数值，再改变比较范围。点右下名次标签，把蓝色乙项移除或放回。',[R(q===0?'港口吞吐量':q===1?'人均值':'人均土地',10,90,52,'份'),C('名录',['全体','去掉蓝项'])],(n,k)=>{
    const data=[[n,'甲'],[81,'乙'],[59,'丙'],[32,'丁'],[21,'戊']].filter(a=>!(k&&a[1]==='乙')).sort((a,b)=>b[0]-a[0]);
    const rank=1+data.filter(a=>a[0]>n).length;
    return [field(sky)+data.map(([v,name],j)=>tap(1,1-k,T(36,28+29*j,name,40)+b(57,11+29*j,2.65*v,20,name==='甲'?orange:name==='乙'?blue:fern,3)+T(77+2.65*v,27+29*j,v,33))).join('')+
      rail(0,n,10,90,179,27,161)+press(1,1-k,-1,277,179,'甲 · 第 '+rank+' 名',135),
      '教学样本 '+data.length+' 项，甲为 '+n+' 份，排第 '+rank+'。并列项同名次。'+(k?'已移除蓝色乙项。':'若只改样本范围，甲的数值可以不变。')+'样本名次不能当成世界排名。'];
  }];
  M.railCard=q=>{
    const labels=[['通车前','通车后'],['哈尔滨','大连'],['港区照片','年度统计'],['1909 年','2019 年']][q];
    return ['点两侧图窗选择资料，再拖动比较尺。保留年份、范围与指标。数值是课堂假设。',[C('资料',labels),R(['通车后客流','线路交会数','整年批次','行程时长'][q],1,10,[7,3,6,4][q],['份','条','批','小时'][q])],(n,k)=>{
      const facts=[['客流 5 份','客流 '+k+' 份'],['交会 '+k+' 条','沿海港口'],['可见 3 箱','全年 '+k+' 批'],['铁路建成','高铁开通']][q];
      return [field(sky)+r(2,i=>{
        const x=92+i*176;
        return tap(0,i,box(x-82,7,164,147,n===i?ivory:paper)+T(x,27,labels[i],139)+
          (q===0?home(x-42,102,.82)+city(x+40,93,.83)+(i?tracks(x-59,108,x+59,108):'')+r(i?k:5,j=>d(x-54+j*12,51,4,fern)):
            q===1&&!i?r(k,j=>at(x,80,l(0,-42,0,42,j%2?blue:earth,3),1,j*180/k))+pin(x,80):
            q===1||q===2&&!i?b(x-65,83,130,29,water,2)+vessel(x,84,1.7)+r(3,j=>b(x-46+j*32,66,30,16,j%2?orange:fern,1)):
            q===2?r(k,j=>b(x-64+j*13,69-j*3,10,43+j*3,teal,1)):
            tracks(x-67,99,x+67,99)+train(x+(i?39-k*7:0),94,1.2))+
          tag(x,134,facts[i],130,n===i?gold:mint));
      })+rail(1,k,1,10),
        labels[n]+' · '+facts[n]+'。'+['对比同统计期客流，变化 '+(k-5)+' 份。仍需查其他影响。','枢纽看交会与换乘，港口还要查岸线和设施。','局部照片不能直接说明全国一年的贸易规模。','两次建设节点相隔 110 年，模拟行程 '+k+' 小时是另一指标。'][q]];
    }];
  };
  M.farmSeason=q=>{
    const [a,z,start,end,m,lens]=[['剪羊毛','小麦收割',4,11,2,2],['春小麦','冬小麦',3,10,5,9],['第一季','第二季',3,8,5,4],['需水期','主要雨期',4,7,3,3],['牧场使用','冬季驻地',5,11,6,5],['保护时段','拟捕捞',5,7,4,2]][q];
    const inside=(j,n,w)=>(j+12-n)%12<w;
    return ['拖两条色带调整起始月。跨年时段从一月接续，红点标两段重合的月份。时间为模拟值。',[R(a,1,12,start,'月'),R(z,1,12,end,'月')],(x,y)=>{
      const common=Array.from({length:12},(_,j)=>j+1).filter(j=>inside(j,x,m)&&inside(j,y,lens));
      return [field(snow)+T(180,19,a+' · '+x+' 月开始，共 '+m+' 个月',310)+
        r(12,j=>{
          const xx=26+j*28;
          return T(xx,46,j+1,23,deep,12)+r(2,h=>drag(h,b(xx-12,57+h*53,24,30,inside(j+1,h?y:x,h?lens:m)?h?orange:fern:fog,4),28))+
            (common.includes(j+1)?d(xx,99,6,red):'');
        })+handle(0,26+(x-1)*28,72,28)+handle(1,26+(y-1)*28,125,28)+T(180,162,z+' · '+y+' 月开始，共 '+lens+' 个月',305)+
        T(180,189,'重合 '+common.length+' 个月',220,red),
        (common.length?'重合月份为 '+common.join('、')+' 月。':'时段没有重合。')+['同月可能产生劳力冲突。','对照播种时段与是否跨冬。','同地接续种植还需核对积温和空档。','需水期有 '+(m-common.length)+' 个月不在主要雨期内。','还要核实活动点在牧场还是驻地。','还应核实海区与保护规定，不能据此定实际作业安排。'][q]];
    }];
  };
  M.cropCalendar=()=>['竖拖两条标准线。仅同时满足温度和降水条件的月份标绿，找最长的连续段。',[R('月均温下限',15,26,20,'℃'),R('雨量下限',50,110,80,'mm',5)],(a,z)=>{
    const temps=[5,8,13,19,23,25,29,28,24,20,14,9],rainfall=[32,49,75,63,92,131,109,86,80,62,62,34];let streak=0,max=0;
    return [field(snow)+r(12,j=>{
      const x=55+j*25,ok=temps[j]>=a&&rainfall[j]>=z;
      streak=ok?streak+1:0;max=Math.max(streak,max);
      return b(x-10,72-temps[j]*1.95,20,temps[j]*1.95,orange,3)+b(x-10,149-rainfall[j]*.49,20,rainfall[j]*.49,water,3)+
        b(x-11,154,22,19,ok?mint:fog,2)+T(x,168,j+1,22,ok?pine:ink,11);
    })+l(32,72-a*1.95,346,72-a*1.95,red,2)+handle(0,23,72-a*1.95,-1.95,true)+
      l(32,149-z*.49,346,149-z*.49,gold,2)+handle(1,23,149-z*.49,-.49,true)+T(180,193,'生长窗口 · 最长 '+max+' 个月',300),
      '上图温度下限 '+a+' ℃，下图雨量下限 '+z+' mm。最长连续 '+max+' 个月满足教学假设。'];
  }];
  M.labor=()=>['产量固定为 1 200 kg。拖动田界和劳动时间尺，比较每公顷和每小时的产量。',[R('工时',10,120,60,'h',5),R('耕作面积',5,30,12,'公顷')],(a,z)=>[
    field(sky)+b(24,35,z*6,103,leaf,3)+tile(24,35,z*6,103,5,4)+r(4,i=>crop(31+z*i*1.5,79))+handle(1,24+z*6,97,6)+
    tag(120,20,z+' 公顷',148)+T(284,48,'每公顷产量',136)+tag(284,73,f(1200/z)+' kg',120)+T(284,111,'每小时产量',136)+tag(284,136,f(1200/a)+' kg',120)+rail(0,a,10,120),
    '1200 ÷ '+z+' ≈ '+f(1200/z)+' kg/公顷，1200 ÷ '+a+' ≈ '+f(1200/a)+' kg/h。']];
  M.floors=()=>['竖拖屋顶增加楼层，横拖地基调单层面积。假设各层外轮廓相同。',[R('层数',1,6,3,'层'),R('单层',500,3000,1100,'m²',100)],(a,z)=>{
    const w=z*.057;
    return [skyline()+r(a,i=>b(39,147-19*(i+1),w,18,i%2?water:deep,1)+r(3,j=>b(40+(j+.3)*w/3,133-i*19,w*.13,8,sky,1)))+
      handle(0,39+w/2,147-19*a,-19,true)+b(30,148,w+18,9,earth,1)+handle(1,39+w,165,.057)+
      T(289,47,'占地面积',108)+tag(289,73,z+' m²',114)+T(289,111,'楼面合计',108)+tag(289,138,a*z+' m²',114,gold),
      '占地 '+z+' m²，楼面面积 '+a+' × '+z+' = '+a*z+' m²。'];
  }];

  M.wetland=()=>['拖动时期尺观察同一个百格样区。点击补充资料，核对地类变更后有无生境记录。',[R('阶段',1,3,2),C('依据',['用地记录','生境复查'])],(n,k)=>{
    const w=[70,24,41][n-1];
    return [field(mint)+r(100,j=>b(14+j%10*14,10+Math.floor(j/10)*14,13,13,j<w?water:sand,2))+
      tag(252,28,['原有湿地','开垦后','退耕后'][n-1],155)+T(250,60,'湿地 '+w+' 格',144)+T(250,88,'耕地 '+(100-w)+' 格',144)+
      press(1,1-k,-1,250,124,k?['有植被记录','记录缺失','仅部分复查'][n-1]:'补查生境 ›',158)+rail(0,n,1,3),
      '同一百格区，湿地占 '+w+'%。'+(k?'复查结果为'+['有植被记录','记录缺失','仅部分复查'][n-1]+'。':'用地变化不能单独证明生境已经恢复。')];
  }];
  M.habitat=q=>['沿纵向拖动'+['航线','工程线','水上线路'][q]+'。点椭圆查看观察范围，比较线路是否穿过敏感区。',[R('线路位置',0,100,46,'%'),C('资料',['范围图','补观察'])],(n,k)=>{
    const y=19+1.25*n,hit=Math.abs(y-80)<=42;
    return [field(q===1?mint:sea)+tile(12,8,335,147,6,4)+
      (q===1?r(5,j=>tree(42+j*63,135,.75)):p('M4 10H114L77 44L98 93L54 149H4Z',leaf)+wave(229,133))+
      tap(1,1-k,oval(174,80,62,42,q===1?leaf:mint,fern,2)+
        (k?r(5,j=>at(136+j*19,64+j%2*22,p('M-7 -3Q-1 -3 0 3Q3 -4 7 -3','none',pine,2))):T(174,61,'敏感区 ›',99)))+
      l(25,y,331,y,hit?red:deep,4,'8 4')+handle(0,302,y,1.25,true)+tabs(1,k,['范围图','补观察']),
      (hit?'线路触及敏感区。':'此图中线路避开了敏感区。')+(k?'符号表示已有活动观察点，仍需比较前后记录。':'线路位置不足以证明实际影响。')];
  }];
  M.islands=q=>['点击图层，再横拖观察标记。比较沿海、内陆与隔海样区的空间联系。此为虚构样区。',[R('取样位置',0,100,q?69:21,'%'),C('资料',q?['地形','本地记录','引入后']:['地形','聚落','地形叠加'])],(n,k)=>{
    const x=18+3.24*n,zone=x<80||x>282?'海上':x<131||x>230?'沿海低地':'内陆';
    return [field(sea)+oval(181,81,101,63,leaf)+r(3,j=>oval(34+j*8,32+j*43,12,14,mint))+
      (k!==1?hill(167,105,1.05)+hill(201,92,.85):'')+
      tap(1,(k+1)%3,r(4,j=>k?(q?pin(109+j*33,72+j%2*28,k===2&&j>1):home(j<2?102+16*j:225+12*j,64+j%2*32,.6)):tree(102+j*39,91,.69)))+
      l(x,12,x,152,red,2,'4 3')+handle(0,x,127,3.24)+tag(181,17,zone,145)+tabs(1,k,q?['地形','本地记录','引入后']:['地形','聚落','地形叠加']),
      '中央剖线位置 '+n+'% · '+zone+'。'+(q?k===2?'红点是引入后新增记录，原因须结合时间和分布。':'岛屿隔离与适生环境需分别核实。':'聚落在沿海较多，不能据此判断所有低地都适宜居住。')];
  }];
  M.core=q=>['沿剖面竖拖取样线。点右侧资料窗，比较'+(q?'层厚和内部记录。':'冬夏的地表层状态。'),[R('深度',0,100,30,q?'m':'cm'),C('资料',q?['测厚','分层']:['冬季','夏季'])],(a,k)=>{
    const y=35+1.25*a,lim=q?75:k?35:0;
    return [field(sky)+b(15,35,194,125,q?deep:water,0)+b(15,35,194,lim*1.25,q?cloudy:soil,0)+
      (q?r(7,i=>l(15,35+12*i,209,35+12*i,snow,k?3:1)):r(4,j=>tree(39+44*j,35,.55)))+
      l(13,y,211,y,red,2)+handle(0,183,y,1.25,true)+tag(273,30,a+(q?' m':' cm'),133)+
      T(280,72,q?a>=75?'岩床':'冰层':a<lim?'活动层解冻':'冻结',132)+
      press(1,1-k,-1,279,113,q?k?'分层记录 ›':'测厚 ›':k?'夏季 ›':'冬季 ›',128)+
      T(180,186,q?k?'分层只能定位记录，定年仍需其他资料':'测厚示例 · 冰厚 75 m':'陆地剖面 · 不表示河道封冻',331),
      (q?'示例岩床界面位于 75 m。':'模型仅示范地表层季节变化。')+'当前观察深度 '+a+(q?' m。':' cm。')];
  }];
  M.drill=()=>['比对学校演练图上的两条指定路线。点击下穿处叠加现场通报，再核对老师的最新通知。',[C('学校通知',['原路线','改走北线']),C('下穿处',['未报积水','已报积水'])],(n,k)=>[
    field(mint)+tile(14,14,329,140,8,5)+tap(0,1,p('M47 107V41H310V107','none',n?fern:paper,10)+tag(174,43,'北线',74))+
    tap(0,0,l(47,107,310,107,n?paper:deep,10))+home(47,107,1.3)+home(310,107,1.1)+
    tap(1,1-k,(k?oval(177,107,58,20,water)+wave(150,105):'')+tag(177,107,k?'已报积水':'下穿处 ›',103,k?peach:paper))+
    tabs(0,n,['原路线','改走北线']),
    (k?'现场已报积水。':'尚无积水通报。')+(n?'最新通知要求在老师组织下走北线。':k?'原路线与现场冲突，应报告并等候老师安排。':'听从老师的现场安排。')+'此图只作课堂演练。']];
  M.rainImpact=q=>['以同期常年降水为 100%。拖动雨量高度，再点现场记录，区分自然现象与实际损失。',[R('同期百分比',20,180,q?145:55,'%',5),C('记录',['未提供','报告减产'])],(n,k)=>{
    const y=150-.65*n;
    return [skyline()+b(36,24,60,126,paper,3)+b(36,y,60,150-y,water,3)+l(20,85,112,85,red,2,'5 3')+handle(0,66,y,-.65,true)+
      T(146,90,'100%',67)+rain(252,45,Math.ceil(n/15),1.18)+tap(1,1-k,r(k?4:8,j=>crop(181+j*20,135,1.26))+tag(255,147,k?'报告减产':'查现场 ›',130))+tag(82,178,n+'%',133)+
      T(240,183,n===100?'与常年相同':n<100?'少于常年':'多于常年',160),
      '示例期降水为常年的 '+n+'%。'+(k?'有减产报告，仍需核实降水与损失的因果联系。':'尚缺影响记录，不能直接判断灾情。')];
  }];
  M.trend=q=>{
    const rain=q===1,a=rain?[60,75,68,61,110,63,70,65,62,69]:[1,2,5,3,4,7,6,8,5,9],top=rain?120:12;
    return ['横拖左边界选时间窗，再竖拖第九期，比较所选均值与全期均值。数据同基准，均为教学示例。',[R('观察期数',2,10,q===2?7:3,'期'),R('第九期',0,top,a[8],rain?'份':'格')],(n,k)=>{
      const vals=a.map((v,j)=>j===8?k:v),X=j=>29+33*j,Y=j=>138-100*vals[j]/top,avg=m=>f(vals.slice(-m).reduce((u,v)=>u+v,0)/m);
      return [field(snow)+b(X(10-n)-13,31,n*33-6,111,mint,4)+tile(29,38,297,100,9,4)+
        r(9,j=>l(X(j),Y(j),X(j+1),Y(j+1),blue,2))+r(10,j=>d(X(j),Y(j),4,water)+T(X(j),161,j+1,27,ink,12))+
        l(X(10-n),31,X(10-n),139,red,2,'5 3')+handle(0,X(10-n),19,-33)+handle(1,X(8),Y(8),-100/top,true)+
        T(180,191,'近 '+n+' 期均值 '+avg(n)+' · 十期均值 '+avg(10),339),
        (rain?'雨量':'温度指数')+'第九期 '+k+'，近 '+n+' 期均值 '+avg(n)+'，十期均值 '+avg(10)+'。','同一测站的短期变化不能代表长期或全球趋势。'];
    }];
  };
  M.oceanFlux=()=>['拖动两支箭头的端点，比较同一期间大气和海洋间的单向通量与净交换。',[R('吸收',0,80,57,'份'),R('释放',0,80,38,'份')],(n,k)=>[
    field(sky)+cloud(56,41,1.06)+cloud(278,35)+b(0,89,360,111,water,0)+wave(20,102)+wave(258,143)+
    T(179,26,'大气')+T(52,131,'海洋',82,paper)+arr(115,43,115,43+n*1.3,deep,5)+arr(237,147,237,147-k*1.3,gold,5)+
    handle(0,115,43+n*1.3,1.3,true)+handle(1,237,147-k*1.3,-1.3,true)+tag(180,179,'海洋净吸收 '+(n-k)+' 份',223),
    '海洋吸收 '+n+' 份，释放 '+k+' 份。'+(n===k?'净交换为零。':n>k?'净吸收 '+(n-k)+' 份。':'净释放 '+(k-n)+' 份。')+'未列其他收支。']];
  M.polarMatch=()=>['横拖乙站观测日期，点击乙站读数换算温标，检查能不能同日对照。',[R('乙站相差',0,30,15,'天'),C('温标',['摄氏度','开尔文'],1)],(n,k)=>[
    field(sky)+r(2,j=>tap(1,1-k,box(9+176*j,9,164,136)+hill(87+176*j,88,1.29,water)+home(105+176*j,93,.7)+T(90+176*j,30,j?'乙站 · 后 '+n+' 天':'甲站 · 基准日',145)+tag(90+176*j,122,j?k?'253.15 K':'−20 ℃':'−18 ℃',134,j?gold:mint)))+
    rail(0,n,0,30,173),
    '乙站 253.15 K 与 −20 ℃ 表示同一温度。'+(n?'相差 '+n+' 天，还需对齐日期。':'若观测时刻和方法也一致，乙站低 2 ℃。')+'示例测站按同一时刻记录。']];
  M.riverGroups=()=>['滑动核算游标，累计模拟水资源区的水量。点组名切换，检查是否漏记。',[C('组别',['北方六区','南方四区']),R('已复核进度',0,100,50,'%',5)],(n,k)=>{
    const a=n?[21,32,24,31]:[11,9,16,18,8,12],count=Math.floor(k*a.length/100),sum=a.slice(0,count).reduce((u,v)=>u+v,0);
    return [field(sky)+a.map((v,j)=>{const x=24+(j+.5)*312/a.length;return b(x-18,135-v*3,36,v*3,j<count?water:fog,3)+T(x,129-v*3,v,40)}).join('')+
      l(24+3.12*k,10,24+3.12*k,145,red,2,'4 3')+handle(1,24+3.12*k,144,3.12)+tabs(0,n,['北方六区','南方四区'],182,8,200)+tag(282,181,'共 '+sum+' 份',126,gold),
      '已复核 '+k+'%，完整纳入 '+count+' 个区，合计 '+sum+' 份。'+(count===a.length?'本组合计完成。':'仍有 '+(a.length-count)+' 个区未经完整核算。')];
  }];

  M.pointField=(title,q)=>['横拖矿点计数尺，改变北区已记录矿点数。点击地图切换到统计年表，核查产量。',[R('北区矿点',1,12,q?8:4,'处'),C('资料',['位置图','附年表'])],(n,k)=>[
    field(mint)+tap(1,1-k,b(10,10,198,69,snow,7)+b(10,86,198,69,snow,7)+r(n,j=>d(32+j%6*31,30+Math.floor(j/6)*28,7,deep))+
      r(6,j=>d(32+j*31,121,7,deep)))+T(279,26,'北区 '+n+' 处',128)+T(279,54,k?'产量 18 份':'产量未提供',126,deep)+
      T(279,107,'南区 6 处',128)+T(279,135,k?'产量 35 份':'产量未提供',126,deep)+rail(0,n,1,12,179),
      title+' · 等面积两区，北区矿点密度'+scaleDist(n,6)+'。'+(k?'年表中南区产量更多。':'数量不能替代各区年产量。')]];
  M.salt=()=>['拖动蒸发量和降雨量。比较同一浅池中蒸发与补水的相对影响，未计其他出入。',[R('蒸发档位',0,8,4,'级'),R('降水补充',0,8,2,'份')],(a,z)=>{
    const h=10+z-a;
    return [skyline()+sun(71,54,1.13)+(z?rain(253,48,z):cloud(253,48))+r(a,j=>arr(30+j*18,88,30+j*18,66,earth,1.2))+
      b(18,91,324,66,sand,4)+b(28,150-3*h,304,3*h,water,2)+wave(98,147-3*h,11)+
      T(85,20,'蒸发 '+a+' 份',147)+T(266,20,'降水 '+z+' 份',144)+rail(0,a,0,8,179,26,124)+rail(1,z,0,8,179,207,125),
      '初始水量 10 份，现为 '+h+' 份。假设盐量不变，'+(a>z?'浓度上升。':a===z?'浓度不变。':'浓度下降。')+'强风等条件可影响蒸发，本例仅调节蒸发量。'];
  }];
  M.repair=()=>['竖拖两边的标记。左为恢复，右为新增退化。比较原来 100 公顷退化地的净变化。',[R('恢复',0,80,64,'公顷'),R('新增退化',0,80,31,'公顷')],(a,z)=>[
    field(mint)+r(2,j=>{const y=145-(j?z:a)*1.25,x=14+j*174;return b(x,45,158,100,j?leaf:sand,5)+b(x,y,158,145-y,j?sand:leaf,0)+tile(x,45,158,100,8,10)+
      T(x+79,24,(j?'新增退化 ':'治理恢复 ')+(j?z:a),149)+handle(j,x+79,y,-1.25,true)})+
      tag(180,176,'期末退化面积 '+(100+z-a)+' 公顷',282),
      '同一期间两块土地不重复，100 − '+a+' + '+z+' = '+(100-a+z)+' 公顷。新增治理面积与净减少量应分别记录。']];
  M.baseYear=()=>['横拖基期与增长率。把不同统计基数的增量换算出来，再比较总量。',[R('基期',50,200,90,'份'),R('增长率',-10,20,15,'%')],(n,k)=>{
    const next=f(n*(1+k/100));
    return [field(sky)+box(8,9,343,147)+r(2,j=>{const v=j?next:n;return T(51,45+j*67,j?'本期':'基期',82)+b(91,29+67*j,v,24,j?fern:blue,2)+T(207,72+j*67,v+' 份',156)})+
      l(91+n,18,91+n,127,red,1.8,'3 3')+handle(0,91+n,41,1)+T(75,184,k+'%',116)+rail(1,k,-10,20,178,121,201),
      n+' × (1 '+(k<0?'−':'+')+' '+Math.abs(k)+'%) = '+next+' 份，变化 '+f(next-n)+' 份。'];
  }];
  M.debrisCount=()=>['同面积两个样区。拖动塑料件数及每件质量，分别比较件数、质量和塑料占比。',[R('甲塑料件数',0,16,9,'件'),R('塑料每件',1,20,4,'g')],(n,k)=>[
    field(sky)+r(2,i=>{
      const x=91+i*178,z=i?8:n;
      return box(x-82,8,164,143)+T(x,28,(i?'乙':'甲')+' · '+(z+4)+' 件',143)+r(4,j=>b(x-55+j*30,40,20,11,earth,3))+
        r(z,j=>d(x-52+j%8*15,71+22*Math.floor(j/8),5,water))+T(x,119,(40+z*(i?5:k))+' g',133)+T(x,141,'塑料 '+f(100*z/(z+4),1)+'%',141);
    })+rail(0,n,0,16,177,25,130)+rail(1,k,1,20,177,203,130),
    '每区另有 4 件非塑料，共 40 g。甲塑料 '+n+' 件、每件 '+k+' g，乙有 8 件、每件 5 g。图中塑料占比按件数计算。']];
  M.denominator=q=>{
    const [names,totals,parts]=[[['储量','产量','出口量'],[1000,200,80],[400,40,12]],[['土地面积','人口'],[100,100],[30,59]],[['类别数','人数'],[56,1000],[1,120]]][q];
    return ['点统计口径，再拖样本百分数。比较相同占比在不同分母下对应的数量。数值仅用于教学。',[C('口径',names),R('参照比重',0,100,35,'%')],(n,k)=>{
      const a=totals[n],z=parts[n],v=f(z*100/a,2);
      return [field(snow)+ring(81,73,44,v,water)+T(81,78,v+'%',72)+ring(268,73,44,k,fern)+T(268,78,k+'%',71)+
        T(81,142,z+' / '+a,140)+T(270,142,'约 '+Math.round(k*a/100)+' / '+a,139)+rail(1,k,0,100,141,154,52)+tabs(0,n,names),
        names[n]+'总量为 '+a+'，示例部分占 '+v+'%。'+k+'% 对应约 '+Math.round(k*a/100)+' 份。更换统计项目后，整体随之改变。'];
    }];
  };
  M.cave=()=>['横拖剖切线观察黄土窑洞外立面与内部。点击地点切换河谷地面和高地背景。',[R('剖切进度',0,100,52,'%'),C('背景',['高地','河谷'])],(n,k)=>{
    const x=23+3.12*n;
    return [skyline()+p('M0 109L54 51L307 43L360 99V157H0Z',soil)+r(4,j=>{
      const u=45+j*83;
      return at(u,145,p('M-28 0V-33A28 28 0 0 1 28 -33V0Z',x>u?earth:ivory,earth,2)+
        (x>u?b(-23,-9,35,9,sand,1):b(-11,-45,22,45,deep,2)+r(3,i=>l(-9,-39+i*7,9,-39+i*7,sand,1))));
    })+r(4,j=>tree(94+j*57,48,.56))+(k?l(9,150,352,150,water,7):'')+l(x,45,x,155,gold,2)+handle(0,x,73,3.12)+tabs(1,k,['高地','河谷']),
      '切到 '+n+'%。左侧显示内部空间，右侧显示洞口。'+(k?'图中河谷有水道。':'高地景观不代表所有黄土区都建窑洞。')+'图示用于观察材料和地形的关系。'];
  }];
  M.mapAudit=q=>['拖动纸面裁切框，核对来源、时间和附图是否完整。图内是版式占位，不代表真实边界。',[R('保留图幅',40,100,80,'%'),C('来源',q?['旧纸图','电子图']:['权威标准图','来源不明'])],(n,k)=>{
    const x=37+2.84*n;
    return [field(sky)+box(20,9,320,148)+T(174,29,'图件版面示意',186)+b(37,41,284,93,mint,0)+tile(37,41,284,93,6,3)+
      b(241,90,76,40,paper,1,deep)+T(279,116,'附图',58)+T(114,80,q?(k?'局部已更新':'旧年份'):(k?'缺来源':'有来源'),123)+
      b(x,37,321-x,102,'#f8fafbdd',0)+l(x,36,x,144,red,2)+handle(0,x,81,2.84)+tabs(1,k,q?['旧纸图','电子图']:['权威标准图','来源不明']),
      '保留 '+n+'% 图幅。'+(n<99?'附图受到裁切，应查看完整原图。':'附图区完整显示。')+(q?'还要比对更新年份和更新范围。':k?'来源不明，无法确认是否符合要求。':'使用时仍要核对完整正式图件。')];
  }];
  M.puzzle=()=>['横拖抽象拼块，点选所给线索。先比轮廓，再核对相邻位置和临海条件。',[R('拼块位置',0,100,50,'%'),C('条件',['西部内陆','东侧临海'])],(n,k)=>{
    const shape='M-31 -33H-9Q0 -16 11 -33H31V-11Q13 0 31 11V33H-31V12Q-12 0 -31 -12Z',x=50+2.6*n;
    return [field(mint)+b(303,0,57,160,water,0)+wave(308,44,4)+r(2,i=>tap(0,i,at(102+i*169,87,p(shape,snow,i===k?red:fern,2))))+
      drag(0,at(x,87,p(shape,gold,earth,2)+T(0,5,'↔',39)),2.6)+T(176,23,'模拟拼块 · 上北下南',210)+tabs(1,k,['西部内陆','东侧临海']),
      Math.abs(x-(102+169*k))<1?'两条线索一致。此图为抽象拼块。':'还需与'+(k?'东侧临海':'西部内陆')+'的位置相合。不可仅凭相似轮廓确定真实政区。'];
  }];

  const register=(kind,rows)=>{
    rows.forEach(([slug,title,note,...options],index)=>{
      const id='geography.'+slug;
      if(labs[id])throw Error('Duplicate geography registration '+id);
      const [prompt,controls,render]=M[kind](...(['waterLedger','arithmetic','delta'].includes(kind)?[index,...options]:options));
      lab(id,title,'geo-883-'+kind+'-'+slug,'教学示意。'+prompt,controls,'核对读图依据',(state,show)=>{
        const [art,summary,reason='']=render(...state.map(v=>f(v,8)),show);
        return [art,summary,reason+note];
      });
    });
  };

  register("globe",[
    ["globe-reference-circles-and-hemisphere-boundaries","用自制地球仪区分经纬基准与半球分界","可用球上相交的大圆表示赤道和经线。赤道把地球分为南北半球。地理教学中常用西经20度与东经160度组成的经线圈划分东西半球。本初子午线是经度起算线。制作模型时，纬线保持平行、经线两端汇向两极。",0],
    ["distinguish-the-interior-axis-from-surface-curves-sharing-the-same-poles","用地心与曲线所在位置区分地轴和经线","本页说明地球仪、地轴和两极，随后引入位于球面上的纬线圈。",1],
    ["check-that-meridians-share-the-poles-while-longitude-is-measured-from-a-chosen-reference","给经线示意图核对共同两极与零经度参照","经度段列定义、起始线和等长经线的共同特征。",2],
    ["gded7-upper-axis","从端点和位置区分地轴与经线","地球仪示意把穿过球体的轴与球面线条分开。",3]
  ]);
  register("latitude",[
    ["compare-latitude-circle-lengths-by-distance-from-equator-not-by-hemisphere-letter","用离赤道的角距离比较纬线圈，不用南北后缀判断长短","本页说明纬度南北分开标注、纬线向两极缩短及高、中、低纬范围。"]
  ]);
  register("seam",[
    ["recognize-a-duplicate-endpoint-in-a-wrapped-longitude-record","在闭合经度带上分辨0°、180°和重复记录","纸圈模型提示经度的两个180°标端在闭合球面模型中合并。"]
  ]);
  register("missing",[
    ["count-feasible-coordinate-matches-only-after-checking-which-direction-labels-were-lost","检查经纬后缀缺失时还有几处可能位置","原页用漏记经纬后缀的例子说明定位条件不能省略，并要求判断相对方向。",0],
    ["gded7-upper-grid","为经纬网定位补全方向标记","教材借相互交织的经线和纬线说明如何定位。",1]
  ]);
  register("orient",[
    ["map-orientation-arrow","用指向标解读旋转后的地图","地图有指向标时，要按标示来判断北方；再以此判断其他方向。纸面移动不会改变地点的相对方向。",0],
    ["community-map-layout","在社区手绘图上用指向标和图例定位照片","手绘社区图可以把照片与地图上的地点联系起来。版面发生旋转时，要重新依据指向标判断方向。",1],
    ["gded7-upper-rotate","随指向标转动判别图上方位","地图方向的说明把通常画法和有指向标的地图区分开来。",2],
    ["gded7-upper-ladle","对齐观星方位再比较北斗斗柄","北斗七星案例把勺状星群和不同时节的斗柄方向联系起来。",3],
    ["annual-temperature-map-orientation","转正横排气温图并按图例比较温度带","横排地图先看方位，再核对图名中的统计时段和图例的单位。年平均气温的等级不能直接代表某天的最高气温，色带也不提供每个地点的精确读数。",4]
  ]);
  register("plan",[
    ["convert-both-map-dimensions-before-estimating-campus-green-area","在校园平面图上把图上长宽换成实地绿地面积","先分别求出实地长度和宽度，再求面积。线性缩放倍数作用在长、宽两个方向。教材的空表要由实际校园资料填写。",0],
    ["choose-the-most-detailed-scale-that-fits-two-paper-dimensions","把两条实地边同时换算到纸面，再选放得下的最大比例尺","活动要求按有限图幅选比例尺，并辨认点、线、面的不同地图表示。",1]
  ]);
  register("zoom",[
    ["choose-map-layer-scale-for-task","按任务选择地图的比例尺与图层","比较地图时，应同时检查覆盖范围、比例尺和要素类别。选择跨城路线需要广域道路网络，定位校园某扇门需能显示校内步道和出入口的大比例尺地图。电子图层的更新日期和开放状态会影响判断。",0],
    ["gded7-upper-zoom","判断电子地图缩放时改变了什么","北斗案例联系电子地图的缩放与定位功能。",1]
  ]);
  register("above",[
    ["relative-elevation-from-common-sea-level-datum","用统一基准比较海拔与相对高度","海拔从共同的平均海面基准起算，相对高度表达两处地点的垂直差。用相同基准的海拔值相减可以得到相对高度。设计步行线路时，全程爬升还取决于中途起伏。",400,120],
    ["gded7-upper-height","分清高度起算点再求两地落差","海拔与相对高度图把两地高度放在同一海平面上比较。",860,230],
    ["xiang8-upper-summit-and-relative-height","区别珠峰海拔与相对起伏","活动中的高峰照片和高度数字可用来辨别以海平面为基准的海拔。",8848.86,5200],
    ["gded8-upper-summit","区分山峰的海拔与攀登起点的相对高度","珠峰高程测量材料记录的是山峰相对于海拔基准的高度。",3200,1800]
  ]);
  register("bend",[
    ["read-a-contour-bend-as-a-valley-or-a-ridge-from-the-labels","结合等高线凸向与标高区分山谷和山脊","先比较标高找出高处，再读等高线弯向哪一侧。山谷处等高线向较高处凸出，山脊处向较低处凸出。只看弯曲开口的朝向容易把两者混淆。",0],
    ["gded7-upper-bend","顺等高线凸出的方向辨认山谷与山脊","五种山体部位的示意图突出等高线弯曲的方向。",1]
  ]);
  register("contour",[
    ["bound-unmarked-elevations-between-adjacent-contour-lines","用相邻等高线给未标高点确定海拔范围","等高线将同一海拔的点连在一起。沿连续升高的坡面，从较低等高线到相邻较高等高线之间的点，其高度落在两者之间。给定两条线并不能确定中间每一点的精确高程。",0],
    ["construct-a-contour-by-matching-elevations-and-keeping-the-interval","用实测高程绘制指定数值的等高线","等高距决定相邻两条线的高差。高程点是观测依据，未实测到指定海拔的位置可在明确的坡面条件下估算。",1],
    ["infer-missing-contour-levels-from-an-equal-vertical-interval","按固定竖直等高距补等高线并说明水平间距变化","水平切面图把等间隔的竖直标高对应到平面等高线。",2],
    ["gded7-upper-slice","按海拔顺序检查等高线模型","模型活动用不同高度的轮廓分层展示地形。",3]
  ]);
  register("form",[
    ["landform-form-relative-relief-elevation-evidence","用海拔与起伏共同辨认陆地地形","地形辨认需要兼顾整体海拔、地面起伏和周围高低。高原常表现为较高而相对平缓的广阔地面，盆地常呈四周较高、中部较低，山地与丘陵可借相对高差和坡度进一步区分。",0],
    ["xiang8-upper-rolling-hills","由起伏与相对高度辨认丘陵景观","页中连绵起伏的绿色丘陵景观可与山地和平原的地形特征对读。",1],
    ["gded8-upper-relief","用海拔和地面起伏共同判断地形","地形分布图标注主要山脉与周围的地形区。",2],
    ["landscape-relief-context","把景观照片与地形范围和起伏配对","高原和平原都可能有平坦地面，需要比较海拔。判断盆地要看周围是否较高，区分丘陵与山地还要观察起伏大小和坡度。",3]
  ]);
  register("strike",[
    ["xiang8-upper-mountain-trend","根据山脉两端的大致方位概括走向","中国主要山脉图配合不同走向的分组说明，要求把山脉看作延伸的线。",0],
    ["mountain-knot-pattern","依据多条山脉的延伸方向辨认山结","思与学讨论帕米尔高原为何被称作山结，并提示比较海拔和面积。",1]
  ]);
  register("relief",[
    ["global-major-terrain-belts-and-ocean-ridge-positions","在世界地形图上定位主要山地、高原和平原","较大的地形单元可沿大洲边缘、内部高地或海盆识别。安第斯山脉沿南美洲西侧延伸，青藏高原位于亚洲中部偏南，大西洋中脊在大西洋深海区延展。分层设色主要表达高程范围，判断地形还要结合起伏和剖面。",0],
    ["separate-limestone-and-red-sandstone-landscapes","用岩性和形态区分喀斯特地貌与丹霞地貌","图8.2和紧邻说明对照可溶性岩层的石林、溶洞与红色碎屑岩发育的崖壁。",1],
    ["island-photos-key","用地点与地貌描述配对台湾岛的自然景观","本页用日月潭、阿里山、太鲁阁大峡谷和野柳地质公园的照片介绍宝岛景观。",2]
  ]);
  register("plateau",[
    ["xiang8-upper-plateau-contrast","比较四大高原景观的地表特征","四幅景观分别展示雪山远景、开阔草地、密集沟壑和起伏地面等特征。"]
  ]);
  register("drop",[
    ["terrain-river-gradient","用地势判断河段通常流向","在普通自然河道中，水总体从高处流向低处。地图上可以用高程、等高线和河道连接关系推断流向。",250,150,50],
    ["river-profile-drop","从河流纵剖面比较河段落差与单位长度落差","沿长江纵剖面读出河段两端高程，两者相减得到落差。若河段长短不同，还要把落差换算到相同长度再比较陡缓。",960,280,80],
    ["gded8-upper-hydropower","联系阶梯交界的落差与水能条件","地势图和水电站分布图可以叠读河流经过的阶梯交界。",1450,850,100],
    ["verify-a-river-direction-with-continuity-and-elevation-in-a-regional-map","用连续河道和地势证据判断区域河流流向","京津冀区位地形图10.8的读图活动要求辨识河流及流向，图10.9呈现白洋淀。",400,30,90],
    ["xiang8-upper-relief-river-directions","根据地势图辨认大河的总体流向","活动图以分层设色底图叠加山脉和河流，展示地势变化与水系的空间联系。",2200,200,400]
  ]);
  register("erosion",[
    ["yellow-river-sediment-source-transfer-and-lower-course","沿黄河追踪泥沙来源、输送和下游淤积","黄河中游流经黄土高原等区域，一些坡面受冲刷形成泥沙，泥沙可随支流和干流进入下游。当河段搬运能力减弱等条件出现时会沉积。坡面保土、河道堤防与水沙调节对应不同环节。",0],
    ["loess-slope-gully-restoration-by-runoff-evidence","用坡面到沟口的泥沙证据比较黄土高原治理","在黄土高原，植被恢复、坡耕地整治与沟道治理可影响不同环节。坡面措施主要影响地表径流和入沟来沙，沟道措施常改变汇流、拦沙和下游条件。监测可结合相似降雨下的地面覆盖、来沙及土地利用。",1],
    ["cover-erosion-comparison","用相同坡度和降雨比较植被覆盖与流失量","图7.29对比不同覆盖条件下的坡面和流出物。",2],
    ["slope-and-gully-measures","按治理位置分辨坡面措施与沟道措施","治理示意图从坡面林草、梯田画到沟谷拦沙。",3],
    ["erosion-causes","将黄土高原水土流失因素分成自然和人为两类","土质、坡度、降水和植被状况会影响水土流失。分析人类活动的影响时，要交代它改变了什么条件。",4],
    ["xiang8-upper-river-treatment-chain","按河段追踪水土流失与治理的因果链","黄河纵剖面、水文站数据及活动框图要求串联不同河段的问题。",5]
  ]);
  register("waterLedger",[
    ["shared-river-coordination","从跨境河流的上下游联系理解水量协商","图9.7列出多个国家共用河流水源的事例。","上游来水 上游消耗 下游可得",70,15,"单位"],
    ["river-water-limit","按可用水量核查流域各项用水计划","黄河流域的用水安排要考虑有限的水资源。先扣除应保留的水量，再合计各项计划，核查是否超过可分配额度。","可统筹量 生态留水 其他可用",90,26,"亿m³"],
    ["sponge-city","从积蓄与利用两项读懂城市雨水记录","海绵城市中的绿地等空间可以接纳雨水。计算一段时间后的存水量，需同时考虑流入、利用与其他流出。","雨水积蓄 已利用 剩余蓄量",65,40,"m³"],
    ["gded8-upper-lake","根据进出水量理解洞庭湖的调蓄作用","洞庭湖生态探究说明湖泊既能暂时蓄水，也提供生境。","进湖 出湖 蓄量变化",8,5,"千万m³"],
    ["read-a-wetness-map-with-precipitation-and-evaporation-from-the-same-period","用同一时段降水和蒸发核查干湿图上的例外","同地同期间的降水与蒸发才可成对比较。降水较少的地点如果蒸发也较少，仍可能比降水更大的地点湿润。样区的干湿类别还应回查地图分区与观察资料。","降水 蒸发参照 干湿比较",650,430,"mm",10],
    ["xiang8-upper-humid-arid-balance","比较降水与蒸发来理解干湿分区","干湿地区图与表格并列，展示湿润、半湿润、半干旱和干旱等分区。","年降水 蒸发需求 水分差额",700,850,"mm",10],
    ["gded8-upper-moisture","比较降水与蒸发判断干湿差别","干湿分区既考察降水带来的水量，也考虑蒸发的影响。","年降水 年蒸发 降水盈余",850,610,"mm",10],
    ["renewable-stock-vs-flow","根据补给速度判断资源利用是否可持续","可再生资源在一定条件下可以补给。长期消耗超过补给仍会减少可用存量。","年补给 年抽取 存量变化",60,80,"万m³"],
    ["west-asia-water-balance-agriculture-and-urban-supply","用收支资料比较西亚供水与土地利用","西亚不少地区降水较少、蒸发较强，农业和城市可通过河水、地下水、节水及部分沿海地区的海水淡化获得水源。评价供水要按地区和时段检查补给与用量，同时考虑成本、输送距离和环境后果。","本地供水 城乡需水 年供需差",45,67,"万m³"],
    ["beijing-water-balance-row","逐年核算北京用水量与本地水资源量之差","表7.2按年份并列水资源总量与用水总量，活动要求讨论缓解办法。","本地总量 年用水 同年水量差",35.5,39.3,"亿m³",0.1],
    ["reclaimed-water","从再生水的用途核算替代的自来水量","再生水按相应用途供给绿化等用户，核算节水效果要看实际替代了多少原用水。","绿化需水 再生水 自来水需求",90,30,"吨"],
    ["spring-water-deficit","用供水和需水的时间差解释华北春旱","华北降水多集中在夏季，春季回暖快、蒸发强，越冬作物恢复生长时需水增加，易出现春旱。","春季供水 春季需水 春季供需",34,58,"单位"],
    ["xiang8-upper-transfer-need","从供需差额判断调水方向","引江济汉等事例说明流域间水量调配与地区缺水的联系。","可供水量 需要水量 供需缺口核对",65,80,"万m³"],
    ["xiang8-upper-scarcity-solutions","把缺水原因逐项对应到改善措施","华北缺水原因图和家庭节水任务要求从问题出发提出对策。","管网投入 漏损 送达水量",100,22,"吨"],
    ["gded8-upper-clean","区分供水不足与水质变差造成的可用量减少","水资源保护材料指出有水的地区也可能出现用水困难。","总水量 暂不可用 合格水",100,18,"桶"],
    ["northwest-oasis-pastoral-water-and-land-use","比较西北绿洲种植与草原放牧的用水条件","西北地区有灌溉种植、草原畜牧等生产形式。河流、地下水和灌排条件影响绿洲农业可用水，草场生产还受降水、牧草恢复和饮水点影响。排水不畅的灌区可能有土壤盐分积累风险，季节性缺草也会限制放牧强度。","绿洲可供水 现状灌溉 扩种余量",80,65,"万m³"]
  ]);
  register("lake",[
    ["china-lakes-storage-connectivity-and-seasonal-area","用同季节湖泊面积和进出水资料分析调蓄","湖泊面积受入湖水量、出湖条件、湖盆形状及人类用水等共同影响。通江湖泊可同干流发生水量交换，内陆湖与海洋的连接条件不同。比较湖泊变化时需核对季节、水位和统计边界。",0],
    ["southern-china-rainfall-runoff-and-flood-safe-land-use","用高差和水网解释南方低地排涝与坡地利用","南方不少地区在湿季降雨集中。低地排水受河湖水位和排水设施影响，坡地的降水也可能较快汇集到下游。说明用地条件宜把坡地、河网和田块放在同一流动路径中考虑。",1],
    ["explain-plateau-marsh-water-storage-from-inflow-evaporation-and-infiltration","从汇水、蒸发与下渗解释三江源谷盆沼泽","“思与学”写到冰川融水等形成的溪流与地下水汇向低处。宽谷盆地易汇水，气温低、蒸发弱，冻土还会阻隔水的下渗。",2]
  ]);
  register("flow",[
    ["river-flow-product","用过水面积和平均流速计算流量","在简化模型里，过水面积乘平均流速得到每秒通过断面的水体体积。流量相同时，面积越小，平均流速越大。"]
  ]);
  register("channelArea",[
    ["flow-constriction-sediment-model-controls-and-limits","用对照模型探究束水攻沙及其适用条件","在简化模型里，可以给相近坡度、底砂与进水条件的水槽设置不同断面宽度，观察流速和泥沙变化。相同流量下若有效过水截面减小，平均流速通常增大。实地还需考虑水位、坡降、泥沙以及岸坡安全。"]
  ]);
  register("irrigate",[
    ["test-whether-lower-irrigation-per-hectare-reduces-total-groundwater-withdrawal","将每公顷灌溉取水与种植面积相乘，核查总取水是否减少","单位面积少用水并不自动确定总取水方向。若每公顷取水量乘种植面积后的总量仍增加，需要另查水源与补给资料，才能评价地下水可持续性。",0],
    ["loess-water","按相同面积核对节水农业的实际用水量","黄土高原部分地方较为干旱。分析节水灌溉时，既要比较每亩用水，也要看灌溉总面积是否变化。",1]
  ]);
  register("arithmetic",[
    ["china-water-resources-total-seasonal-and-per-person-balance","用区域和季节两种尺度判断中国水资源供需","我国水资源空间分布不均，总体南方较多、北方较少，年内许多流域夏秋来水较多。可供水量还受到水质、水利工程、环境用水和实际取用限制。比较地区可同时观察总量、人均量和季节供需。","水量亿m³ 人口万人",24,600,"人均水量","m³/人",10000],
    ["compare-grain-output-and-population-shares-to-infer-relative-per-capita-production","用粮食产量与人口占比解释人均粮食产量","地区产量占全国的比例除以地区人口占全国的比例，得到两个人均产量之比。人均产量反映生产条件，要估计实际外销量还需消费、库存和调运资料。","粮食份额% 人口份额%",18,6,"人均相对全国","倍"],
    ["region-share-density","比较区域人口占比与面积占比","人口占比以总人口为分母，面积占比以总面积为分母。同一范围同一时期，前者除以后者可比较区域与总体的人口密度。","人口份额% 面积份额%",30,20,"密度相对全国","倍"],
    ["compare-total-land-and-per-resident-cropland-with-the-right-indicator","分别比较国土总面积和人均耕地面积","第14页表D并列陆地面积、人均草地、人均耕地、人均森林。图E单列陆地面积，图F单列人均耕地面积，两项使用不同单位。","耕地万亩 人口万人",60,40,"人均耕地","亩/人"],
    ["xiang8-upper-land-per-capita","比较国土面积排名和人均土地面积","多国陆地面积和人口资料用于解释总量与人均量差别。","土地公顷 人口",100,200,"人均土地","公顷/人"],
    ["gded8-upper-percapita","比较耕地总量与人均耕地的相对大小","保护耕地的讨论同时考虑总量、人均量和后备资源。","耕地亩 人口",3600,1200,"人均耕地","亩/人"],
    ["compare-population-growth-bars-with-unequal-year-spans-using-a-shared-time-base","比较人口柱差时把不同的经历年数换成同一时间口径","图4-1横轴标出的年份间距并不全相同，阅读增长快慢需要对照实际年份而非图面柱距；纵轴人口单位为亿人。","人口增量万 年数",80,10,"年均增加","万人/年"],
    ["country-ratio-base","用指定国家为基准换算人均指标的相对值","表7.2提示把海地的人均国内生产总值作为一进行比较。","乙国值 甲国基准",50,10,"人均值之比","倍"],
    ["grain-total-per-capita","把粮食总产量换成同期人均产量比较","读粮食产量曲线和人均标注时，注意吨、千克和人口数量级。总产量增加不一定意味着人均产量按相同比例增加。","粮食万吨 人口万人",24,60,"人均产量","kg/人",1000],
    ["match-population-pressure-claims-to-different-resource-and-service-indicators","分别用资源和公共服务指标检验人口变化带来的压力","第67页漫画呈现饮水、耕地和环境等不同压力，正文还谈就业、教育及老龄化。相同人口变化不能替代各类影响指标。","饮水吨 人口",70,350,"人均可供水","kg/人",1000],
    ["separate-a-rail-lines-design-speed-from-a-whole-trip-average","用线路长度和实际耗时区分高铁设计时速与行程平均速度","第38页图B给出铁路网主干线，阅读框说部分高速铁路有给定的设计时速。该页未给某趟车的实际行程耗时。","路程千米 时长小时",600,3,"行程平均速度","km/h"],
    ["asia-group-share","由合并占比判断能否比较单项地形","合并统计给出一组地形的总占比。可以比较组与组的合计，无法从合计唯一确定组内各项。","山地高原km² 平原丘陵km²",75,25,"合并组面积之比","倍"],
    ["china-agricultural-technology-yield-water-input-and-adoption","用对照数据评估农业技术提高产出的条件","科技可改变作物产量、耗水、人工和收获质量。比较同一种技术要区分试验点和推广区域，统一指标口径，并核对天气、品种和地块管理。产量提高仍需结合耗水、成本、适应地区和可持续性。","总产量kg 种植面积亩",2400,8,"对照单产","kg/亩"],
    ["gded8-upper-yield","按单位面积比较稻谷产量","杂交水稻介绍分别列出推广范围和每亩产量。","总产量kg 稻田亩数",12000,20,"稻谷单产","kg/亩"]
  ]);
  register("percentChange",[
    ["service-share","读北京产业构成表时区别占比变化和总量变化","产业构成表给出各产业占比。比较两个年份的同一列可算出相差的百分点，若要判断产值仍需总量资料。","第三产业占比",77.6,83.8],
    ["urban-rural-change","辨读城镇化率与建成区面积的变化","城镇化率描述城镇人口在总人口中的比例，建成区面积描述土地范围。两者体现城镇化的不同侧面。","城镇人口比重",28,58],
    ["shanghai-shares","比较上海产业构成图中各类比重的变化","两期产业构成图需先对应产业类别和年份。占比升降反映结构变化，具体产值还要结合总量。","第二产业占比",57.3,25.7]
  ]);
  register("breakdown",[
    ["export-sector-share","根据货物出口构成图还原各类出口额","读出口构成图时，先核对整圆代表的年份和出口总额。图中各类若互不重复，可以相加并用剩余比例核对未标类别。","货物甲","货物乙",45,35,"货物出口总额"],
    ["xiang8-upper-terrain-share-total","用地形构成图求合并类别所占份额","活动用扇形图和表格呈现地形类型构成，并引出山区生产利用的思考。","山地","丘陵",34,16,"区域总面积"],
    ["asia-relief-group-shares","辨认地形占比图中合并统计的类别","环形图每个扇区表示图例标明的一组地形。若山地和高原合列，只能读出两者的合计占比，拆分时还需要其中一类的单独数据。","山地与高原","平原与丘陵",75,25,"地形构成"]
  ]);
  register("delta",[
    ["world-rainfall-field-equator-interior-and-rain-shadow","从全球雨量图识别湿地带、干地带和地形例外","世界不少赤道附近地区降水较多，部分回归线附近陆地和内陆地区较少。海陆位置、气流和山地改变局部雨量。读图时应先核对年雨量的单位与色阶，再寻找海岸到内陆和山地两侧的差别。","年降水量",200,2000,"mm",50],
    ["regional-gap-comparison","用两地同口径指标检验区域差距是否缩小","页面从区位、自然条件和经济基础认识区域发展差异，介绍区域协调发展。","人均年收入",4,3,"万元",0.1],
    ["gded8-upper-increase","区分人口总数上升与新增人数减少","历年人口资料既可读各时点人数，也可比较相邻时期的增量。","常住人口",68,72,"万人"],
    ["gded7-upper-growth","从出生率与死亡率求自然增长率","人口变化部分给出了出生率和死亡率之间的数量关系。","死亡率与出生率",8,13,"‰"],
    ["xiang8-upper-grain-bases","从余粮调出理解商品粮基地","粮食供给材料和商品粮基地活动引导区分生产与对外供应。","收粮与留用",90,60,"万吨"],
    ["restored-mine","将矿区生态修复与材料循环利用分开评价","减少矿产耗用和恢复矿区环境都重要。评价前者可看再生材料使用量，后者可看复绿面积。","裸地与已恢复面积",60,24,"公顷"]
  ]);
  register("dual",[
    ["gded8-upper-annual","用同年资料对照水量和降水量的变化","多年水资源总量和平均降水资料按年份并列。","年度水量与降水","水量 降水",12,600,"亿m³ mm"],
    ["read-population-and-cropland-per-person-on-their-own-dual-axis-scales","按两条纵轴分别读人口与人均耕地的变化","第19页复习题把人口数与人均耕地面积放在同一历史图上，各自用不同纵轴单位和标注线。二者比较须按各自的轴。","人口与人均耕地","人口 人均耕地",300,1.5,"万人 亩/人"],
    ["population-dual-axis","分轴读取人口总数与人口增长速度","一幅图可以同时表示人口规模和增长速度。先看两侧纵轴的单位，增长速度下降时，若增长仍为正，总数仍会增加。","人口与增长率","总人口 增长率",84,2,"万人 %"]
  ]);
  register("product",[
    ["recover-total-energy-from-constant-price-gdp-intensity","用可比价产出和能耗强度判断总能耗","单位产出的能耗与同一口径的总产出相乘得到总能耗。跨年比较须统一价格口径；强度下降时，若产出增长较快，总量仍可能增加。",0],
    ["compare-resource-use-per-person-before-inferring-national-total-use","先核人均与年份，再判断资源消耗总量","第97页图10.8分项比较2020年美国与世界人均石油、天然气、用电和用水量。",1],
    ["read-steel-input-shares-with-year-specific-denominators","用分年原料口径解释钢铁原料份额变化","图3.19并列三年炼钢原料构成，并另列钢产量。“为什么说废钢铁不‘废’”说明再利用的用途。题组区分构成分母、产品产量和原料绝对用量。",2],
    ["gded8-upper-sown","分别记录实际耕地与全年播种面积","粮食作物播种面积曲线的统计对象是各季播种面积。",3],
    ["xiang8-upper-preserve-market","从保鲜时间理解农产品销售半径","农业科技材料介绍生产条件变化及储存保鲜对市场的影响。",4]
  ]);
  register("stack",[
    ["read-stacked-fisheries-bars-with-common-time-averages","用堆叠柱读取捕捞、养殖和年均总量","图3.22以堆叠柱比较不同时段的海洋捕捞和海水养殖年均产量。题组读柱的分段高度和时间口径；模拟数字另给。"]
  ]);
  register("lapse",[
    ["tropical-altitude-temperature","在纬度相近条件下用海拔解释温差","在相近时空条件下，海拔较高处通常温度较低。低纬地区的高山仍可能比附近低地凉得多。",0,800,20],
    ["world-temperature-field-latitude-and-mountain-exception","读世界气温分布图并解释高山例外","在统一月份和统计口径下，世界气温大体从低纬向高纬降低。标高、海陆位置、洋流等因素可改变局地格局。识别高山造成的低温，需要在纬度相近的站点或等温线形状中核验海拔。",0,3500,26],
    ["tibetan-plateau-altitude-climate-pastoral-use","用高原海拔和气候解释青藏地区的草场利用","青藏高原地势高，许多地方日照充足、太阳辐射较强，同时平均气温偏低。当地不少高寒草地适合牦牛、藏羊等放牧。草场可用时间取决于降雪、返青、坡向和水源，安排利用应保留草地恢复时间。",0,4500,23],
    ["pep-seven-upper-altitude-estimate","用两地相对高度估算山地气温差","图4.26提示地形会影响气候。按题中给出的平均递减关系估算温差，不能把山顶海拔直接当作上升高度。",400,1400,24],
    ["gded7-upper-mountain","用相对高度估算山上气温","案例说明海拔升高时气温一般下降的估算方法。",200,700,25],
    ["separate-latitude-and-height-in-temperature-records","辨别气温对比中改变的是纬度还是海拔","向北和登高都可能伴随降温。比较北半球不同纬度的地点时，应尽量匹配海拔等条件。比较山脚和山顶时，先确认纬度相近。只凭两地气温不同，很难判断是哪一个因素起作用。",300,1500,16]
  ]);
  register("mountainRain",[
    ["asia-rainfall-ocean-distance-and-relief-transect","用降水剖面解释亚洲的沿海与内陆差异","亚洲东部和南部一些地区在受海洋季风影响时多雨。向干燥内陆，海洋水汽常较难到达。山地迎风侧可能有更多降水，背风侧则可相对干燥。解释某条剖面的雨量前要读当地的风向和地形。",0],
    ["assign-wet-and-dry-sides-of-a-mountain-from-the-incoming-moist-flow","沿来流箭头定位迎风坡再解释山脉两侧的干湿差别","图5-23至5-25以安第斯山脉南段为例，地形图画出来自太平洋的水汽被山脉阻挡，西侧、东侧照片给出相应景观。",2],
    ["gded7-upper-sides","利用来流方向判断山地迎风坡","气候影响因素部分说明高山对气流的阻挡作用。",3]
  ]);
  register("climateLayers",[
    ["northeast-temperature-rain-map","从东北三省叠加图分读年均温与年降水","图7.11用线和底色分别表示年平均气温和年降水量。",0],
    ["compare-temperature-lines-and-rainfall-colors-on-the-same-island-map","在一张地图分别读等温线和降水色阶","图8.40把年平均气温与年降水量放在同一地图，并用不同的图例和单位标记。",1],
    ["beijing-season-legend","对齐冬夏气温图的色阶和月份","不同月份的气温图可能使用不同分级。比较同一位置时，先查各自图例，再用温度范围判断高低。",2],
    ["gded8-upper-zones","把一月等温线与温度带图分开使用","冬夏气温读图和温度带分布图采用不同的热量指标。",3]
  ]);
  register("imageCase",[
    ["separate-visible-satellite-cloud-facts-from-forecast-conclusions","先按卫星云图图例看云，再区分观测与天气预报","图5-2用绿色指陆地、蓝色指海洋、白色指云区，白色越明显通常代表图示云层越厚。正文将云图定位为预报参考资料。",0],
    ["convert-a-cloud-photo-into-a-time-marked-weather-hypothesis-that-can-be-checked-later","从某时云形写可核查的天气假设","第114页把几类不同形态的云与可能的天气关联，并让学生收集本地图片再作有待验证的推测。",1],
    ["xiang8-upper-storm-evidence","把天气现象和遥感证据配对","沙尘暴照片和台风卫星影像分别展示了两类天气现象。",2],
    ["forecast-tracks","读台风位置图时分清观测时间和预报时间","天气图中的不同位置可能表示已经记录的地点，也可能表示预计位置。判断前要核对图例与时间标签。",3]
  ]);
  register("gradient",[
    ["pep-seven-upper-isotherm-step","结合等温距和实际距离解释等温线疏密","图4.12将等温线的数值和疏密并排说明。比较变化快慢时，先核对线间的温度差和地面距离。"]
  ]);
  register("dimensions",[
    ["xiang8-upper-classify-rainfall-variation","分清降水空间差异、季节分配与年际变化","归纳图把降水分布分成空间与时间两支，时间分布又区分季节和年际变化。"]
  ]);
  register("clothes",[
    ["relate-a-clothing-feature-to-a-weather-record-without-treating-one-cause-as-universal","用天气和衣物特征解释一种生活适应，再给结论限定范围","本页用藏袍衣料、款式与高原温差的关系说明生活和环境之间的联系。"]
  ]);
  register("oasis",[
    ["arid-region-local-water","解释干旱区域为什么仍可见河岸林木","西北地区章首并列干旱环境概述和额济纳胡杨林景观。",0],
    ["tarim-mountain-water-oases-and-downstream-balance","沿塔里木流域追踪山地补水与下游用水","塔里木盆地周围山地的降水、冰雪融水等参与河流补给。多处绿洲沿山前流水和地下水条件较好的地区分布，塔里木河属于内陆河。上中游用水、来水变化与沿途损耗都可能影响下游河段和河岸植被。",1],
    ["distinguish-foothill-and-river-irrigation-with-upstream-water-records","按图注给两类灌溉区选取对应的补给记录","图9.9的图注分别说明山麓绿洲用河水、地下水，以及宁夏和河套平原引黄河水。题内供水变化由模拟记录给出。",2],
    ["tianshan-water-source","从冰雪融水和河流去向解释新疆山麓水源","新疆部分高山有冰雪分布，山地降水和融水可补给河流。读图要沿河流查明水从哪里来、流向哪里。",3]
  ]);
  register("waterway",[
    ["malacca-strait-network-link-and-route-tradeoffs","在航线图上解释马六甲海峡的连通作用","马六甲海峡位于马来半岛和苏门答腊岛之间，是连接印度洋方向航路与南海及西太平洋方向的重要通道之一。比较航线时可用时间、航程和船舶通行条件，识别替代航线是否同样适用。",0],
    ["pep-seven-upper-canal-roles","分清运河分隔的陆地和沟通的水域","图3.6和图3.7分别给出亚非交界与美洲中部的运河。沿水道看两端，跨水道看两岸。",1],
    ["asia-boundary-features","用相邻大洲核对亚洲分界地物","先确定亚洲与哪个大洲相邻，再选对应的界线。亚欧分界包含山脉、河流等多段地物，亚洲与北美洲之间可找白令海峡。",2]
  ]);
  register("shore",[
    ["map-strait-through-passage-and-bay-indentation","沿海岸线区分海峡通道与海湾凹入","先描出两侧海岸，再沿水路核查两端各通向何处。海峡强调相邻水域间的狭窄通道，海湾强调海水伸入陆地，湾口本身也可以很窄。",0],
    ["compare-marginal-sea-and-open-ocean-with-land-influence","用位置与陆地影响区分边缘海和开阔大洋","海与洋相通。许多边缘海位于大洋边缘，与大陆、半岛或岛链相邻。河流、季节和交换条件能使其水温盐度出现地方差异，单次读数不能给海域定类。",1],
    ["distinguish-a-continent-group-from-its-mainland-and-nearby-islands","用大陆和附近岛屿的证据判断大洲分组","本页区分大陆、岛屿、大洲，并用分布图概括各洲。",2],
    ["peninsula-versus-island-group","用陆地连接情况区分中南半岛与马来群岛","图8.16展示东南亚大陆相连部分与众多岛屿。",3],
    ["xiang8-upper-shared-land-or-sea","按陆地接壤和隔海相望区分邻国关系","课文区分与我国陆地相邻和隔海相望的国家，要求借地图辨认。",4]
  ]);
  register("fishery",[
    ["gded8-upper-zhoushan","用海湾和纬度定位舟山渔场","案例用纬度与杭州湾的相对位置标示舟山渔场。"]
  ]);
  register("origin",[
    ["distinguish-headstream-field-judgments-from-later-source-designation","按考察年代和所用依据辨析黄河正源的认定","图10.17与活动列出约古宗列曲、卡日曲等源流。材料记载1952年、1978年考察判断有别，1985年黄河水利委员会依据历史传统、综合多方意见确认正源。"]
  ]);
  register("catchment",[
    ["gded8-upper-yellow","对照黄河流域图区分流域与干流所经地","黄河流域图同时表示干流、支流和流域内的地理事物。",1],
    ["xiang8-upper-yangtze-reach-functions","从长江流域图辨别支流汇入口和干流河段","页面联系长江不同河段的特征，配有长江部分流域的地形与水系图。",2],
    ["delta-landscape","从地形水系和气候辨认珠江三角洲的自然条件","珠江三角洲地区河道交织，地形和气候条件共同影响生产生活。概括自然条件要把河网和城市等信息分开。",4]
  ]);
  register("polar",[
    ["arctic-antarctic-land-ocean-and-ice-map-comparison","用极区图辨别北冰洋与南极大陆的海陆格局","北极地区中心为北冰洋，海洋大部分被周围大陆围绕，并有格陵兰等陆地冰覆盖区。南极地区中心是南极大陆，被海洋围绕，陆地冰覆盖面积很大，周边也有季节性海冰。读极地地图要对照图例和月份。"]
  ]);
  register("polarRecord",[
    ["distinguish-yearly-precipitation-from-existing-ice-cover-in-polar-records","把极地的年降水量和原有冰雪覆盖分别记录","第111页用年降水量和冰封状况描述极地，并用气温、降水和风速等各自的指标比较南北两极。",0],
    ["complete-a-polar-comparison-table-with-matched-spatial-categories","按极地对照表分开填写纬度范围、海陆格局和气候","第113页表11.1用纬度和范围、海陆分布、气候、代表性动物四种项目组织两极的对比。",1]
  ]);
  register("drift",[
    ["pep-seven-upper-drift-time","按距今年代排列大陆分离的示意图","演化图给出距今两亿年、六千五百万年与现在的大陆位置。距今年数越大，代表的时刻越早。",0],
    ["pep-seven-upper-rock-and-fossil","交叉核对地层延伸与化石分布","图3.24与图3.25从地层和古生物两方面提供线索。比较大陆拼合方案时，两类证据都要能解释。",1],
    ["pep-seven-upper-sea-trend","用海域宽度变化检验板块运动假设","图3.29在一幅图上标示红海与地中海，旁注区分已有的宽度观测和很久以后的推测。",2]
  ]);
  register("fossil",[
    ["gded7-upper-fossil","用海生动物化石推断古地理环境","喜马拉雅山脉的鱼龙化石引出海陆变化问题。",0],
    ["pep-seven-upper-coastal-change","分辨旧陆地遗迹与人工造地的证据","图3.19展示海底古森林和古河道，图3.20给出荷兰围海造陆资料。两组证据的变化方向不同。",1]
  ]);
  register("mission",[
    ["space-mission-observation-target-and-evidence","用观测对象比较探月、探火与空间站任务","绕月观测可为月面地形测绘提供资料，火星巡视能在选定着陆区开展地表观测，空间站在近地轨道上可支持长期实验。用公开任务记录说明我国航天成就时，可以根据任务的实际观测对象、数据和时段判断它解决了什么问题。",0],
    ["change-five-moon-sample-location-and-evidence","用嫦娥五号的采样记录说明探月成果","嫦娥五号在2020年完成中国首次月球样品采集返回。科学家可以在地面测定送回样品的组成和年龄。样品主要代表采集地点及其地质来历，讨论月球其他区域时应合用其他地点的样品和遥感资料。",1],
    ["gded7-upper-moon","按目标区分探月的绕、落与回","嫦娥工程简介把探月目标分为环绕、着陆和返回。",2],
    ["gded7-upper-events","从人物年表辨认入太空和登月","人类航天历程按人物和日期区分进入太空与登陆月球。",3],
    ["mars-orbit-landing-rover","从探测器位置辨别环绕、着陆和巡视","看探测器在火星上空、降落地点还是地表移动路径上。环绕器在轨运行，着陆平台降到地面，火星车驶离平台后可开展巡视。",4]
  ]);
  register("localTime",[
    ["earth-rotation-longitude-local-solar-noon","用自转方向和经度解释地方太阳时先后","地球自西向东转动，面向太阳的地点随自转改变。在同一相邻经度范围，偏东地点通常先经过太阳正午。日常钟表采用规定的时区时间，比较地方太阳时先后还应查看经度，全球比较须说明日期和比较窗口。用日常昼夜周期估计，地球自转一周约为一天。",0],
    ["gded7-upper-east","由自转方向推断两地地方时先后","课文从自西向东自转说明同纬度不同经度的日出差异。",1]
  ]);
  register("annular",[
    ["distinguish-a-low-midnight-sun-record-from-proof-of-24-hour-visibility","读极昼照片时先核观察时间窗，再判断能支持的昼长结论","极昼照片图注记录日期窗口与多个太阳高度，要求区分局部序列和极昼特征。",1],
    ["solstice-daylight-arc","由昼弧比例比较二至日昼长","同一纬线上，处于光照中的部分所占比例越大，当地白昼越长。比较二至日要固定地点和半球。",0]
  ]);
  register("zoneClock",[
    ["gded7-upper-flight","跨时区核对班机的实际飞行时间","国际航班活动要求分清起降地当地时间和夏令时。"]
  ]);
  register("overlapHours",[
    ["gded7-upper-overlap","在同一时钟上找营业时段交集","金融市场案例把不同时区的开市时刻列在统一时间轴上。"]
  ]);
  register("reflect",[
    ["trace-visible-light-in-a-planet-picture","用可见光的来源解释行星为什么明亮","太阳能发出可见光，地球和土星能反射太阳光。描述照片时要区分“看上去亮”和“自己发光”。判断亮点的身份，还需要光的来源或绕行关系。"]
  ]);
  register("evidence",[
    ["distinguish-analogy-voyage-and-orbital-observation-in-earth-shape-history","从类比、环球航行和卫星观测辨认认识地球形状的依据","日月外形可以启发猜想。航海路线的连续记录和归航地点是地面尺度的实证线索；多个角度的在轨影像使人能从太空观察地球整体。追溯每种认识时须交代材料来自哪里以及它具体记录了什么。",0],
    ["compare-earth-shape-witnesses-by-viewpoint-coverage-and-measurable-detail","用多视角影像和精细数据分开判断整体形状与小差异","本页并置历史天地模型和空间照片，帮助判断推测与直接观测作用。",1],
    ["identify-a-photo-viewpoint-before-extrapolating-from-the-visible-part-of-earth","借拍摄位置理解地球照片所能显示的范围","第二章章首用从月球拍摄的地球图片引入认识地球的问题。照片体现外部视角和可见部分，没有同时显示整个表面。",2],
    ["gded7-upper-analogy","识别浑天说所用的生活类比","张衡的记述把天地关系比作蛋壳与蛋黄。",3]
  ]);
  register("transmit",[
    ["gded7-upper-voyager","区分星际探测器所带信息与观测结果","旅行者一号的材料介绍了探测器携带的地球信息。"]
  ]);
  register("world",[
    ["gded7-upper-home","从日地距离和大气解释地球环境","课文联系地球位置和自身条件说明生命家园的特点。"]
  ]);
  register("commuter",[
    ["china-high-speed-rail-door-to-door-accessibility","用门到门时间检验高铁对出行的影响","高铁能缩短许多城市间的列车运行时间。实际出行还受站点位置、班次、价格和接驳影响。可将运行时间与门到门时间分别统计，避免把列车最快速度当作居民全程出行变化。",60,40,"列车和接驳"],
    ["gded8-upper-hub","从都市圈交通图判断线路能否衔接","武汉都市圈案例以多种运输方式展示区域联系。",35,20,"地铁与换乘"],
    ["compare-cross-city-commutes-using-access-and-egress-time","比较跨城通勤时把接驳时段加进全程","第44页京津通勤个案说明工作地、居住地与铁路车程变化。纸面题另给两端接驳时长，区分列车运行段和门到门行程。",30,50,"家到单位通勤"],
    ["resident-services","从公共服务可达性评价城镇化质量","城镇建成范围扩大时，学校、公交等服务未必同步改善，可以从新老居民的实际生活出发评价变化。",25,15,"居住地到学校"],
    ["yangtze-delta-commuting-and-urban-growth-by-network","用长三角通勤和用地变化解释城市群发展","长三角一些城市借助城际铁路、公路和公共服务衔接加强往来。城际干线与站点接驳共同改变通勤，部分城郊用地可能随人口和交通变化。推测城乡发展需结合两期资料、土地约束和多种可能。",40,25,"跨城就医与接驳"]
  ]);
  register("journey",[
    ["travel-time","根据两份时刻记录判断出行时间的变化","高速铁路可以改变城市间的出行时间。比较行程便利程度时，应说明比较的是车上用时还是全程用时。"]
  ]);
  register("crossRoute",[
    ["rail-transfer-topology","按轨道交通图辨认换乘与线路交叉","图7.47用不同线路和站点符号展示北京轨道交通网络。",0],
    ["bj-commute-chain","按接驳顺序还原北京轨道通勤行程","交通网络能否支持一段行程，既要核对线路是否相通，也要核对换乘站和两端接驳。",1],
    ["xiang8-upper-rail-junction","沿铁路干线辨认交会枢纽","城际铁路和高铁图文旁安排了查询干线交会城市的活动。",2],
    ["gded8-upper-rail","从铁路线交会与换乘信息判断枢纽","主要铁路线图用干线和交会城市展示铁路网络。",3]
  ]);
  register("inputs",[
    ["automotive-parts-network","从汽车零部件产地追踪长江流域分工","一辆车所需的零部件可来自多个省市。读产地表时要分清零部件生产、整车装配与最终销售等环节。",0],
    ["group-oil-sources-by-shared-transport-routes","用进口构成和共用通道区分来源与路线","图3.20是我国2020年主要石油进口来源构成，活动要求结合世界地图辨认运输方式与经过海域。练习使用自编通道和占比核查共用路线。",1],
    ["xiang8-upper-mineral-map-pair","并读能源矿产图与金属矿产图","两幅全国矿产分布图分开标注能源类和金属类矿产位置。",2]
  ]);
  register("supplyPath",[
    ["trace-a-resource-transfer-by-arrow-and-verify-supply-symbol","用箭头与电站图例分别判读资源调配","图10.4分别标示西电东送线路、大型水电站和大型火电站。",0],
    ["hydropower-to-east","辨认西电东送示意图上的能源和受端","水电站把水能转成电能，读输电图要认清电站符号与箭头，区分输入地区和电力来源。",1],
    ["xiang8-upper-gas-allocation","从西气东输读资源供需的地区联系","西气东输案例展示了能源供应地区和需求地区之间的远距离联系。",2]
  ]);
  register("railYears",[
    ["sum-only-opened-rail-segments-by-service-and-cutoff","按车型和通车年份累计已开通铁路里程","先选普速或高速图线，再筛选截止时已通的对应路段。相邻路段各计一次；求一段期间内的新增量时要与期初已经开通的里程分开。"]
  ]);
  register("length",[
    ["xiang8-upper-transport-network","用铁路网图分辨线路疏密与运量","全国主要铁路分布图用于观察各地线路的走向和疏密。",0],
    ["pipeline-density-throughput","分清运输网络的线条密度和实际输送量","俄罗斯管道图显示不同地区管线分布疏密和通往的地区。",1]
  ]);
  register("radiate",[
    ["classify-highway-corridors-by-capital-radial-and-cross-country-legend","按布局图图例分清首都放射线和纵横干线","规划图把首都放射线、南北纵向线和东西横向线分别设色。某段弯曲方向不决定整条线路的规划类别，规划线也不等同于当日的通车记录。"]
  ]);
  register("traffic",[
    ["separate-navigation-position-fixes-from-aggregated-traffic-map-estimates","从多车位置和时间记录估计路况，并区分停车样本","定位得到连续的位置和时间。路况服务按路线、方向和时段汇总移动信息，再估计车流速度。单辆停车或上一小时的记录可能不反映当前路段。",0],
    ["congestion-survey-design","按道路、时段和交通方式设计拥堵调查","观察交通状况时，先划定路段和时段，再分别记录车辆、行人等对象。访问感受与现场计数应分栏整理。",1],
    ["port-modal-links","按运输方式整理阿拉山口的口岸货运记录","口岸有多种运输通道，比较货流要区分方式并对齐时间、方向与计量单位。",2]
  ]);
  register("cities",[
    ["compare-two-year-urban-class-maps-with-common-thresholds","对齐1985年和2020年城市分布图的分级再比较","图8.20为2020年城市分布，上一页图8.19提供1985年地图，两图以人口区间给城市分级。",0],
    ["compare-settlement-symbol-classes-on-matched-chengdu-chongqing-maps","按匹配图例比较成渝两期城镇增点与等级跃迁","图8-2-15用两期城镇分布图和统一的城镇人口符号范围对照成渝城市群。",1]
  ]);
  register("centers",[
    ["xiang8-upper-industry-time-map","按时期比较工业中心的分布变化","工业分布的历史介绍将过去沿海基础与后来内地发展联系起来。",0]
  ]);
  register("dots",[
    ["separate-province-share-shading-from-threshold-city-points","同时读工业增加值的省域设色和城市门槛点","省域底色表示省级工业增加值占全国的比重，城市点按一个绝对额门槛标注。两种符号的指标和空间范围不同，资料暂缺的地区另看图注。",0],
    ["pep-seven-upper-index-key","区分发展指数的色阶与无资料地区","图6.1以颜色分组表达特定年份的人类发展指数，并单列无资料地区。读图时不能将缺测当成零值。",1],
    ["gded7-upper-shade","依据图例限定发展水平分布图的结论","分布图用不同标记呈现主要发达国家和地区。",2]
  ]);
  register("rank",[
    ["separate-port-throughput-from-rank-in-the-same-year","对读港口吞吐量与同年世界位次","图3.25将上海港、鹿特丹港年吞吐量折线与所示年份的世界位次并列。题组按同年度分别读取实物量和相对排序。",0],
    ["per-capita-rank-reading","区分国家的人均指标数值和世界排名","欧洲西部材料同时展示国家人均国内生产总值和世界排名。",1],
    ["bound-per-capita-land-comparisons-to-the-countries-actually-shown","按样本范围解释人均土地面积排名","图3.1只选世界面积前六的国家，年份为2020年。柱形为人均土地面积，虚线为世界人均水平，两者都不能给出所有国家的完整名次。",2]
  ]);
  register("railCard",[
    ["date-rail-connections-before-claiming-urban-rural-flow-change","用线路与城乡流量记录检验铁路开通前后的联系","正文列城市分布的主要交通干线。阅读栏给出哈大高铁2012年开通及东北高铁里程截至2022年底的统计，并讨论城乡联系。",0],
    ["read-northeast-rail-junctions-and-seaport-functions-from-distinct-evidence","分别用铁路连线和城市材料判断枢纽与港口","图6-28将铁路与城市同图展示；下方正文举哈尔滨为交通枢纽、大连为沿海港口城市。",1],
    ["cargo-photo-and-rank","区分港口照片与全国贸易统计能够说明的内容","图11.3展示待运货物，正文还从全国角度介绍贸易发展。",2],
    ["gded8-upper-jingzhang","把铁路建成年份和旅行用时分开比较","京张铁路的两条年代记录反映交通建设的发展。",3]
  ]);
  register("farmSeason",[
    ["northern-china-dryland-season-and-irrigation-balance","比较北方旱作农区的生长期与灌溉需求","我国北方许多地区以旱地和旱作农业为主。东北部分农区暖季可种玉米、大豆和水稻，华北部分地区适宜冬小麦、夏玉米接续。旱地也可能用灌溉，判断灌水需求需对齐降水与作物需水季节。",3],
    ["mixed-farm-calendar-complement","用农忙月份比较绵羊与小麦经营能否错峰","图9.43列出两类农事的时间，要求分析混合经营如何协调。",0],
    ["xiang8-upper-wheat-calendar","根据播收季节辨认冬小麦和春小麦","页面用播种和收获月份解释小麦类型，并配有粮食作物分布图。",1],
    ["gded8-upper-harvest","用热量持续时间解释作物熟制","作物熟制问题要求把一年能收获的次数与热量条件联系起来。",2],
    ["gded8-upper-rest","以时间和范围解读伏季休渔资料","休渔制度材料说明资源利用中要考虑鱼类的恢复。",5],
    ["connect-settlement-mobility-and-site-evidence-to-different-local-livelihoods","用活动时段和位置证据区分不同聚落的用途","第71页列固定、季节性和水上聚落，分别提到农林、牧业和渔业。案例的形态必须与实际生活条件共同核对。",4]
  ]);
  register("cropCalendar",[
    ["match-the-overlapping-rain-and-heat-months-to-a-crop-window","按逐月水热条件核对作物所需的连续月份","把两组记录按月份对齐，逐月查看温度和降雨是否同时达到条件，再检查符合要求的月份能否连成所需的连续时段。年量或一场大雨不能替代这次检查。"]
  ]);
  register("labor",[
    ["separate-farm-scale-labor-efficiency-and-output-per-hectare","从农场专门化材料分开比较劳动效率与单位面积产出","第94页思与学栏说明专门化大农场的规模与机械化优势，并区分劳动和物力投入。"]
  ]);
  register("floors",[
    ["gded8-upper-depot","区分立体利用中的占地和楼面面积","公交场站立体改造案例展示同一地块承担多层用途的方式。"]
  ]);
  register("wetland",[
    ["order-sanjiang-plain-land-use-stages-and-test-restoration-evidence","给三江平原湿地和耕地变化分期，再核实恢复证据","图8-1-9至11和活动材料分别呈现早期湿地、耕地开垦和随后退耕还湿。"]
  ]);
  register("habitat",[
    ["china-marine-resources-spatial-overlap-and-conservation","用海图比较我国近海资源的利用和保护","我国近海具有生物、矿产能源、航运及海岸空间等多种利用条件。不同用途可在相邻海域出现，可能涉及通行、栖息地、岸线或水质。管理方案需读海域用途、生态敏感范围和活动季节。",0],
    ["read-ecological-route-mitigation-and-check-movement-evidence","对照工程避让记录与动物通行资料","本页活动以西气东输工程为案例，要求分析保护野生动植物的措施。练习仅使用虚构的线路示意和通行统计。",1],
    ["xiang8-upper-lake-birds","用河湖环境资料解释候鸟栖息条件","页面设有河流对照表，湖泊阅读材料配有水鸟和湿地照片。",2]
  ]);
  register("islands",[
    ["japan-island-arc-land-use-and-hazard-overlap","对读日本岛弧、山地和聚落分布","日本为西北太平洋的列岛国家，多山，许多平原和城市分布在沿海或较宽的低地。列岛附近有活动的板块边界，地震和火山较多。比较聚居风险须叠读自然危险、地势、人口和建筑。",0],
    ["australia-island-biodiversity-and-biosecurity-evidence","用隔离、栖息条件和引入记录解释澳大利亚生物特色","海洋隔离使澳大利亚不少生物谱系长期在相对独立的区域演变。栖息环境也影响特有动物今日的分布。分析外来物种影响应对照引入时间、扩散地图及本地生物变化，避免把所有变化都归给一种原因。",1]
  ]);
  register("core",[
    ["russia-high-latitude-ground-and-seasonal-access","用冻融和季节资料解释俄罗斯北部生产条件","俄罗斯北部一些地区有冻土，地表层可随季节冻融。道路和建筑条件受冻土变化、排水与工程做法影响。分析通行宜读当地地况、开放时段与承载信息，区分河流封冻和陆地冻土。",0],
    ["choose-ice-thickness-maps-or-layered-records-for-different-polar-questions","按极地问题选冰层测厚资料或分层历史记录","第114页图11.5分别用冰层厚度的反射测量和冰芯记录解释两类极地科考问题。",1]
  ]);
  register("drill",[
    ["china-hazard-warning-route-and-school-safe-response","用官方预警和路线图选择校园演练中的安全行动","暴雨和地质灾害预警的适用区域及时段可能不同。学校演练可比对官方预警、现场信息与指定避险路线，明确哪些地段应绕开。遇到洪涝时应遵从教师和应急人员安排，避免擅自涉水。"]
  ]);
  register("rainImpact",[
    ["weather-hazard-anomaly","以常年同期降水和影响记录辨别旱涝灾害线索","降水持续偏少和短时间强降水会产生不同影响。比较时把降水量与当地常年同期水平对齐，再查对生产生活的实际影响。",0],
    ["hazard-criteria","结合自然现象和受损记录辨认自然灾害","判断一段材料是否描述自然灾害，需要同时留意异常自然现象及其对人们生活或生产造成的损害。",1]
  ]);
  register("trend",[
    ["rainfall-station-peak","区分火烧寮测站丰雨年和多年降水水平","台湾岛东北部迎风山坡有利于降水，判断当地丰雨程度时还应区分单年观测与多年平均。",1],
    ["junior-climate-trend-baseline-and-spatial-coverage","用同一基准和长期数据读懂气候变化","气候变化要在可比范围和多年资料上判断。IPCC 第六次评估综合报告估计，2011 至 2020 年全球地表平均温度比 1850 至 1900 年约高 1.09 摄氏度。这个数是全球两个时段的平均温差。单站天气和各地变化的幅度还需分别查看。",0],
    ["gded7-upper-warming","用长期记录讨论全球气候变化","材料讨论全球气候变化及其对沿海环境的影响。",2]
  ]);
  register("oceanFlux",[
    ["gded8-upper-carbon","沿海洋碳循环箭头区分吸收与净变化","海洋碳汇示意图用箭头说明不同方向的碳交换。"]
  ]);
  register("polarMatch",[
    ["polar-research-observation-design-and-environmental-footprint","设计可比较的极地观测与环境保护方案","极地能够提供长期冰雪、海洋和气候等资料。多站合作可扩大时空覆盖，但须统一测量对象、时间和单位。研究计划还要核对当地保护规则，限定踏查范围并安排废弃物管理。"]
  ]);
  register("riverGroups",[
    ["aggregate-hydrologic-region-volumes-before-plotting-north-and-south","用一级水资源区总量表汇总南北水量","第11页复习题给出2022年十个一级水资源区总量表，分为北方六区和南方四区，要求画出南北水量差异。"]
  ]);
  register("pointField",[
    ["energy-mineral-map","从能源矿产图归纳集中分布的范围","读矿产分布图时先认图例，再看同类符号密集的地方，描述时注意符号只代表图中登记的矿区。","煤矿示意图",0],
    ["gded8-upper-coal","分别查煤炭的资源分布和产量资料","煤炭分布图与文字资料从不同方面介绍煤炭资源。","分布和产量",1]
  ]);
  register("salt",[
    ["xiang8-upper-salt-weather","比较海盐生产的天气条件","海盐活动把盐场位置和自然蒸发联系起来，要求讨论季节差异。"]
  ]);
  register("repair",[
    ["distinguish-cumulative-restoration-work-from-net-change-in-degraded-area","区分累计治理面积与退化土地的净变化","第17页并列全国一定期间累计完成防沙治沙任务的面积与荒漠化程度改善的叙述。毛乌素案例和照片说明另一个具体空间尺度。"]
  ]);
  register("baseYear",[
    ["read-a-years-growth-rate-as-change-over-a-base-not-as-a-ranking-of-economic-levels","给增长率保留基期并分清它与经济总量大小","第120页阅读与表格并列不同年份的GDP总量引述和各国GDP年增长率，表头用百分数标增长率。"]
  ]);
  register("debrisCount",[
    ["read-marine-litter-count-mass-and-plastic-share-on-matching-scales","按口径分别读海洋垃圾件数、质量和塑料占比","第33页图G分列不同海洋位置的单位面积垃圾数量与质量，图H另列同三类位置的塑料份额。三项不能交叉排序。"]
  ]);
  register("denominator",[
    ["pie-chart-geographic-bases","对读三幅资源份额图时逐图确认世界总量","图9.5分别呈现西亚石油储量、产量和出口量的世界比重。",0],
    ["asia-share-denominators","核对亚洲面积占比与人口占比的分母","亚洲陆地面积占比以世界陆地面积为整体，亚洲人口占比以同年世界人口为整体。可比较两个比重，不能把不同指标的百分数相加成一个整体。",1],
    ["ethnic-count-share","区分民族个数和各民族人口所占比例","民族分类数与人口比例回答不同的问题。按民族数计数时每个类别计一次，算人口比重时分母要用相应范围的总人数。",2]
  ]);
  register("cave",[
    ["loess-culture","从自然条件理解黄土高原传统民居","地域文化往往与当地自然条件相联系。了解传统民居时，可以从外形、材料和所处地形追问形成原因。"]
  ]);
  register("mapAudit",[
    ["china-standard-map-island-insets-and-cartographic-checks","用标准地图复核大陆和海岛的版图表示","完整呈现中国版图时，应以自然资源主管部门发布的标准地图为依据。南海诸岛是中国领土的组成部分，钓鱼岛及其附属岛屿是中国固有领土。附图用于表达纸面空间放不下或过小的远处区域，其位置与图面框的位置应分别理解。",0],
    ["choose-map-evidence-by-date-media-and-actual-update-status","比较纸图、电子图与旧地图时核对制图时间和更新范围","本页介绍从古代地图材料到电子地图的变化，指出更新与表达方式的不同。",1]
  ]);
  register("puzzle",[
    ["xiang8-upper-compare-shapes-with-clues","结合轮廓和位置核验省级行政区","活动安排沿海岸查找政区、联想典型轮廓和拼图辨认，鼓励结合多种特征记忆。"]
  ]);
  return labs;
})();
