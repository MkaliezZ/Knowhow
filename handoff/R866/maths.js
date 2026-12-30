// All source records are supplied explicitly by the individual activities.
// Keep measured values separate from inferred and unavailable values.
const maths866Labs = (() => {
  const {labs,lab,range:R,choose:C,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,ivory,paper,
    tree,person,rect:b,dot:d,line:l,path:p,txt:t,place:at,repeat:r,pill,tap,drag,grip,chip}=projectLabKit('maths-866-lab');
  const add=(id,title,question,controls,view,check='查看题中推理')=>{
    if(labs[id])throw Error('Duplicate model for '+id);
    lab(id,title,'j866-'+id.slice(5),question,controls,check,(values,show)=>view(...values.map(n=>fmt(n,7)),show));
  };
  const fmt=(n,k=2)=>+n.toFixed(k),sign=n=>n>0?'+'+n:String(n);
  const note=(x,y,s,c=ink)=>t(x,y,s,c,13);
  const panel=(x,y,w,h,c=paper)=>b(x,y,w,h,c,10,'#c8dfda',1);
  const tabs=(i,v,arr,y=177,span=336,x=180)=>arr.map((s,k)=>tap(i,k,chip(x+span*((k+.5)/arr.length-.5),y,span/arr.length-6,s,k===v))).join('');
  const rail=(i,v,lo,hi,y=172,left=50,w=260)=>{
    if(hi-lo===1&&w===260){left=106;w=148;}
    const unit=w/(hi-lo),u=left+(v-lo)*unit;
    return l(left,y,left+w,y,'#c2d9d4',5)+l(left,y,u,y,teal,5)+txt(left-24,y+5,lo,47,ink,14)+txt(left+w+24,y+5,hi,47,ink,14)+grip(u,y,i,unit);
  };
  const meter=(x,y,w,value,total,c=teal,h=16)=>b(x,y,w,h,'#e5efec',4)+b(x,y,Math.max(0,Math.min(1,value/total))*w,h,c,4);
  const rows=(names,k,i=0)=>tabs(i,k,names,175);
  const wire=(pts,c=ink,w=2,dash='')=>'<polyline points="'+pts.join(' ')+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-dasharray="'+dash+'" stroke-linejoin="round" stroke-linecap="round"/>';
  const arrow=(from,to,c=jade,dash='')=>wire([from,to],c,2.7,dash)+at(...to,p('M0 0L-10-5V5Z',c),1,Math.atan2(to[1]-from[1],to[0]-from[0])*180/Math.PI);
  const warm='#f5d5a4',grass='#93cfac',pool='#9ed5e8',night='#133e50';

  const rel=(a,q)=>Math.abs(a-q)<1e-8?'＝':a<q?'＜':'＞';
  const names=['个','十','百','千','万','十万','百万','千万','亿','十亿','百亿','千亿'];
  const place=n=>names[n]+'位',dig=(a,j)=>Math.floor(a/10**j)%10;
  const txt=(x,y,s,w,c=ink,size=15)=>t(x,y,s,c,Math.min(size,w/Array.from(String(s)).reduce((a,j)=>a+(/[\u4e00-\u9fff]/.test(j)?1.02:.66),0)));
  const grid=(x,y,h,cols,rows,fn)=>r(cols*rows,j=>fn(x+j%cols*h,y+Math.floor(j/cols)*h,j));
  const bead=(x,y,w,c=gold)=>d(x,y+1.3,w,'#26495726')+d(x,y,w,c,ink,1)+d(x-.34*w,y-.38*w,w*.23,'#fff9');
  const frame=(x,y,w,h,col=paper)=>panel(x,y,w,h,col)+l(x+10,y+3,x+w-10,y+3,'#ffffff8a',2);
  const steps=(id,title,prompt,items,draw,start=0)=>add(id,title,prompt,[C('查看',items,start)],(v,show)=>{
    const [art,summary,proof]=draw(v,show);return [art+rows(items,v),summary,proof];
  });
  const travel=(id,title,question,label,min,max,start,fn,unit='',step=1)=>add(id,title,question,[R(label,min,max,start,unit,step)],(v,show)=>{
    const [art,summary,proof]=fn(v,show);return [art+rail(0,v,min,max),summary,proof];
  });

  const rad=Math.PI/180,sin=a=>Math.sin(a*rad),cos=a=>Math.cos(a*rad),tan=a=>Math.tan(a*rad);
  const addV=([x,y],[u,v])=>[x+u,y+v],sub=([x,y],[u,v])=>[x-u,y-v],times=([x,y],k)=>[x*k,y*k];
  const distance=(a,q=[0,0])=>Math.hypot(...sub(a,q)),mix=(a,q,f=.5)=>addV(a,times(sub(q,a),f));
  const polar=(P,h,a)=>addV(P,[h*cos(a),h*sin(a)]);
  const across=([x,y],[a,q])=>x*q-y*a;
  const intersection=(A,B,C,D)=>mix(A,B,across(sub(C,A),sub(D,C))/across(sub(B,A),sub(D,C)));
  const arcPath=(O,h,a,q,c=blue,sw=2.3,area=false)=>{
    const A=polar(O,h,a),B=polar(O,h,q);
    return p((area?'M'+O+'L':'M')+A+'A'+h+' '+h+' 0 '+(Math.abs(q-a)>180?1:0)+' '+(q>a?1:0)+' '+B+(area?'Z':''),area?c:'none',area?'none':c,sw);
  };
  const seg=(A,B,c=ink,sw=2.3,dash='')=>l(...A,...B,c,sw,dash);
  const mark=(P,c=ink,h=3)=>d(...P,h,c,paper,1);
  const named=(P,s,x=0,y=-12,c=ink)=>mark(P,c)+txt(P[0]+x,P[1]+y+4,s,35,c,13);
  const polygon=(pts,col='#91d5bf55',stroke=ink,w=2)=>p('M'+pts.join('L')+'Z',col,stroke,w);
  const handle=(P,scale,i=0,vertical=false)=>drag(i,bead(...P,7)+d(...P,17,'transparent'),scale,vertical);
  const pointer=(P,scale,i=0)=>handle(P,-scale,i,true);
  const board=(header,a,b,c,art)=>frame(9,9,342,138)+art+
    bkg(231,16,114,124)+[header,a,b,c].map((s,i)=>txt(288,37+i*30,s??'',104,i===0?ink:i===1?blue:jade,i?14:15)).join('');
  const bkg=(x,y,w,h)=>b(x,y,w,h,'#f0f7f6',7);
  const fit=(pts,width=171,height=91,cx=119,cy=78)=>{
    const xs=pts.map(e=>e[0]),ys=pts.map(e=>e[1]),l=Math.min(...xs),r=Math.max(...xs),u=Math.min(...ys),v=Math.max(...ys);
    const s=Math.min(width/(r-l||1e-6),height/(v-u||1e-6));
    const map=([x,y])=>[cx+(x-(l+r)/2)*s,cy-(y-(u+v)/2)*s];
    return {s,map,P:pts.map(map)};
  };
  const sides=(a,q,z)=>{
    const x=(a*a+z*z-q*q)/(2*z);return [[0,0],[z,0],[x,Math.sqrt(Math.max(0,a*a-x*x))]];
  };
  const fraction=(n,q)=>{const gcd=(a,z)=>z?gcd(z,a%z):Math.abs(a),v=gcd(n,q);return n/v+(q===v?'':'/'+(q/v))};
  const number=(z,k=2)=>Math.abs(fmt(z,k)-z)<1e-8?''+fmt(z,k):'约 '+fmt(z,k);
  const regular=(n,o=[120,77],h=54,start=-90)=>Array.from({length:n},(_,i)=>polar(o,h,start+360*i/n));
  const movable=(id,title,task,start,lo,hi,step,fn,why,unit='°',name='角度')=>travel(id,title,task,name,lo,hi,start,v=>{
    const [art,heading,line1,line2,line3,msg]=fn(v);
    return [board(heading,line1,line2,line3,art),msg,why];
  },unit,step);
  const inspect=(id,title,task,tabs,fn,why,start=0)=>steps(id,title,task,tabs,i=>{
    const [art,heading,line1,line2,line3,msg]=fn(i);
    return [board(heading,line1,line2,line3,art),msg,why];
  },start);
  const centre=[118,78],orb=(a,h=51,O=centre)=>polar(O,h,a);
  const disk=(h=51,O=centre,c='#edf7f5')=>d(...O,h,c,blue,1.7);
  const arc=(a,q,c=jade,h=51,O=centre,w=3.6)=>arcPath(O,h,a,q,c,w);
  const ellipse=(x,y,u,v,col,stroke=ink)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+u+'" ry="'+v+'" fill="'+col+'" stroke="'+stroke+'" stroke-width="1.7"/>';
  const sun='#fceabe',ice='#f0f5f8',violet='#7c5c9c';
  const sq=(x,y,s,fill=mint,c=ink,sw=.8)=>b(x,y,s,s,fill,0,c,sw);
  const sum=arr=>arr.reduce((a,x)=>a+x,0);
  const muted='#7a999d',smoke='#b9d1d1',fog='#e4f0ed';
  const arrowIcon=(P,c,a=0,s=1)=>at(...P,p('M-15-5H1V-11L16 0L1 11V5H-15Z',c,ink,1.3),s,a);
  const star=(P,s,c=gold)=>polygon(Array.from({length:10},(_,i)=>polar(P,i%2?s*.46:s,-90+36*i)),c,ochre,1.4);
  const dashed=(A,B,c=muted,w=1.6)=>seg(A,B,c,w,'4 3');
  const pairResult=(heading,l1,l2,l3,svg,summary,why,footer='')=>[board(heading,l1,l2,l3,svg)+footer,summary,why];

  const shades=[blue,teal,ochre,violet,'#966565','#506789'],tints=[sky,mint,sun,'#eddff6','#efcdca','#d8e1f2'];
  const rangeN=(n,start=0)=>Array.from({length:n},(_,i)=>i+start);
  const maxOf=a=>Math.max(...a),minOf=a=>Math.min(...a),mean=a=>sum(a)/a.length;
  const cumulative=data=>data.map((_,i)=>fmt(sum(data.slice(0,i+1)),7));
  const pct=(x,n,k=1)=>number(100*x/n,k)+'%';
  const connector=(A,B,c=ink)=>distance(A,B)>10?arrow(A,B,c):seg(A,B,c,2.5);
  const dashedLine=(x1,y1,x2,y2,c=muted,w=1.5)=>l(x1,y1,x2,y2,c,w,'4 3');
  const tile=(x,y,w,h,label,fill=ice,c=ink,s=14)=>b(x,y,w,h,fill,4,paper,1)+txt(x+w/2,y+h/2+s*.31,label,w-5,c,s);
  const ledger=(rows,shade=()=>null,opts={})=>{
    const {left=19,width=201,top=20,height=116,size=14,weights=rows[0].map(()=>1),rowHead=false,head=true,click=false}=opts;
    const scale=width/sum(weights),h=Math.min(35,height/rows.length),y=top+(height-h*rows.length)/2;
    return rows.map((row,j)=>row.map((value,i)=>{
      const c=shade(i,j,value),dark=head&&j===0,x=left+scale*sum(weights.slice(0,i));
      const g=tile(x,y+j*h,scale*weights[i],h,value,c|| (dark?night:rowHead&&!i?fog:ice),dark&&!c?paper:ink,Math.min(size,h*.67));
      return click&&!dark?tap(0,j-(head?1:0)+(opts.offset??0),g):g;
    }).join('')).join('');
  };
  const splitBar=(x,y,w,h,values,colors=shades,labels=[],size=12)=>{
    const total=sum(values);
    if(total===0)return b(x,y,w,h,ice,h*.08);
    return values.map((v,i)=>{
      const u=x+w*sum(values.slice(0,i))/total,m=w*v/total;
      return !v?'':b(u,y,m,h,colors[i],1.1,paper,.8)+(labels[i]!==undefined&&m>17?txt(u+m/2,y+h/2+4,labels[i],m-5,ink,size):'');
    }).join('');
  };
  const pie=(values,active=-1,O=centre,radius=53,cols=shades,stepTaps=false,start=-90)=>{
    const total=sum(values);
    if(total===0)return disk(radius,O,ice);
    let a=start;
    const g=values.map((v,i)=>{
      const u=a;a+=v/total*360;
      if(!v)return '';
      const path=v===total?d(...O,radius,cols[i],paper,1.5):arcPath(O,radius,u,a,cols[i],0,true)+
        seg(O,orb(u,radius,O),paper,1.3)+seg(O,orb(a,radius,O),paper,1.3);
      const hi=active===i?(v===total?d(...O,radius+3,'none',ink,2.7):arcPath(O,radius+3,u,a,ink,3.3)):'';
      return stepTaps?tap(0,i,path+hi):path+hi;
    }).join('');
    return g+mark(O,paper,2.5);
  };
  const asSeries=a=>Array.isArray(a[0])?a:[a];
  const bars=(data,labels,opts={})=>{
    const series=asSeries(data),n=labels.length;
    const {min=0,max=maxOf(series.flat())||1,lo=48,hi=217,top=35,base=113,selected=null,paint=null,values=series.length===1,
      digits=2,upper=max,lower=min,cols=shades,on=null,ticks=true,relief=false}=opts;
    const step=(hi-lo)/n,scale=(base-top)/(max-min),W=Math.min(step*.7,62),w=W/series.length,
      X=i=>lo+step*(i+.5),Y=a=>base-(a-min)*scale;
    let g=l(lo,base,hi,base,ink,1.5)+l(lo,top-3,lo,base,ink,1.5);
    if(ticks)g+=r(5,i=>{const y=base-i*(base-top)/4;
      return (i===0?'':l(lo,y,hi,y,smoke,.75))+
        (i===0||i===4?txt(lo-16,y+4,i?upper:lower,28,ink,11):'');
    });
    if(min!==0)g+=wire([[lo-5,base-9],[lo+5,base-6],[lo-5,base-3]],ink,1.6);
    g+=labels.map((s,i)=>{
      const x=X(i);
      const active=selected===null||selected(i),hit=on!==null;
      const group=(hit?b(x-step/2,top-12,step,base-top+35,'transparent',0):'')+
        series.map((arr,j)=>{
          const a=arr[i],y=Y(a),left=x-W/2+w*j,h=base-y;
          const c=paint?paint(i,j,a):active?cols[j]:tints[j];
          return b(left+.7,y,Math.max(1,w-1.4),Math.max(0,h),c,Math.min(3,w*.16))+
            (relief&&h>7?b(left+3,y+2,Math.max(1,w-6),3,'#ffffff77',2):'')+
            (values?txt(left+w/2,y-6,fmt(a,digits),w+3,active?ink:muted,12):'');
        }).join('')+txt(x,133,s,step-2,active?ink:muted,12);
      return hit?tap(on,i,group):group;
    }).join('');
    return {g,X,Y,s:scale,w,step};
  };
  const plot=(data,labels,opts={})=>{
    const series=asSeries(data),n=labels.length;
    const {min=Math.min(0,minOf(series.flat())),max=maxOf(series.flat()),lo=52,hi=207,top=31,base=113,
      xValues=rangeN(n),live=null,cursor=null,emphasis=-1,interval=-1,cols=shades,unit=1,stepTaps=false,
      join=true,under=false,marks=true,xmargin=8}=opts;
    const scale=(base-top)/(max-min||1),dx=(hi-lo)/(xValues.at(-1)-xValues[0]||1),X=i=>lo+(xValues[i]-xValues[0])*dx,
      Y=a=>base-(a-min)*scale;
    let g=r(5,i=>l(lo-xmargin,base-i*(base-top)/4,hi+xmargin,base-i*(base-top)/4,i?smoke:ink,i?1:1.6))+
      l(lo-xmargin,top-4,lo-xmargin,base,ink,1.5)+txt((lo-xmargin+13)/2,base+4,min,lo-xmargin-15,ink,11)+txt((lo-xmargin+13)/2,top+4,max,lo-xmargin-15,ink,11);
    g+=r(n,i=>l(X(i),base-3,X(i),base+3,ink,1.5)+(labels[i]!==''?txt(X(i),135,labels[i],i===n-1||i===0?34:Math.min(35,X(i+1)-X(i)-1),ink,12):''));
    if(interval!==-1)g+=b(X(interval),top-4,X(interval+1)-X(interval),base-top+4,'#edca7c42',2);
    g+=series.map((arr,j)=>{
      const pts=arr.map((a,i)=>[X(i),Y(a)]),c=cols[j];
      return (under?polygon([...pts,[hi,base],[lo,base]],c+'1c','none',0):'')+(join?wire(pts,c,2.5):'')+
        (marks?r(n,i=>mark(pts[i],c,4)):'')+(interval!==-1?seg(pts[interval],pts[interval+1],orange,3.6):'');
    }).join('');
    if(cursor!==null)g+=dashedLine(X(cursor),top-6,X(cursor),base,ochre,1.7)+
      series.map((arr,j)=>d(X(cursor),Y(arr[cursor]),6,cols[j],paper,1.4)).join('');
    if(live!==null)g+=handle([X(live),Y(series[0][live])],dx*unit);
    if(stepTaps)g+=r(n,i=>tap(0,i,d(X(i),Y(series[0][i]),14,'transparent')));
    return {g,X,Y,s:scale,dx};
  };
  // A colour can represent many individual outcomes. Arc size, cell area and
  // item count always refer to the same event as the displayed fraction.
  const red='#cf5548',rose='#fad7d0',grey='#94a8af',ivory2='#fbfaf4';
  const ballRow=(count,cols,colour,{x=119,y=78,rad=12,pitch=2*rad+6,info=()=>'',hit=()=>null,on=0}={})=>{
    const rows=Math.ceil(count/cols),dx=x-(cols-1)*pitch/2,dy=y-(rows-1)*pitch/2;
    return r(count,i=>{
      const a=dx+i%cols*pitch,q=dy+Math.floor(i/cols)*pitch,c=colour(i),str=info(i),h=hit(i);
      const g=d(a,q+1.6,rad,'#12274319')+d(a,q,rad,c,ink,1.1)+
        (str!==''?txt(a,q+4,str,rad*1.55,ink,13):d(a-rad*.3,q-rad*.33,rad*.22,'#fff9'));
      return h==null?g:tap(on,h,g);
    });
  };
  const redBall=(id,title,goal,sizes,colors,names,summary,proof,initial=0)=>inspect(id,title,goal+' 点选目标颜色，查看相应的实物。',names,v=>{
    const map=sizes.flatMap((n,i)=>Array(n).fill(i)),n=map.length,qty=sizes[v];
    const art=ballRow(n,n<8?3:5,i=>v===map[i]?colors[map[i]]:ice,{y:60,hit:i=>map[i]})+
      r(n,i=>d(119+(i-(n-1)*.5)*17,122,6,i<qty?colors[v]:paper,i<qty?ink:smoke,1));
    return [art,names[v],qty+' 个','总共 '+n+' 个',qty?'有这种颜色':'没有这种颜色',summary[v]];
  },proof,initial);
  redBall('math.random-events-possible-results-not-order','袋里能摸到什么颜色？','袋中只有红、蓝两色，数量仅为示例。',[2,4,0],[red,blue,gold],['红球','蓝球','黄球'],
    ['袋里有红球，摸出红球有可能。','袋里有蓝球，摸出蓝球有可能。','袋里找不到黄球，摸出黄球不可能。'],'只需检查袋中有没有这种颜色，无须知道两色的具体数量。');
  redBall('math.pep5a-odds-other','红球很多就一定摸到红球吗？','混匀后随机摸 1 个，手感相同。',[9,1],[red,gold],['红球','黄球'],
    ['10 个球中 9 个红色，机会大，仍有黄色这一种例外。','10 个等可能的球中有 1 个黄色，机会小，也可能摸到。'],'红球机会较大，黄球仍可能出现。');
  const slips=(x,y,n,c,tag='',w=29,h=34)=>b(x+1,y+2,w,h,'#15384820',5)+b(x,y,w,h,c,4,ink,1.1)+
    (tag!==''?txt(x+w/2,y+h*.5+4,tag,w-5,ink,14):'');
  inspect('math.random-likelihood-equal-items-count-not-promised','混匀的八张卡，哪种更容易抽到？','点选卡片，看看同色卡在八张中占多少。',['红色','白色'],k=>{
    const n=k?2:6;
    return [r(8,j=>{const x=39+42*(j%4),y=32+45*Math.floor(j/4),hit=j<6?0:1;
      return tap(0,hit,(k===hit?b(x-3,y-3,35,40,teal,6):'')+slips(x,y,j,hit?paper:rose,hit?'白':'红'));
    })+r(8,i=>b(39+i*20,122,17,8,i<n?teal:ice,2)),k?'白色':'红色','共 8 张','这一色 '+n+' 张',k?'机会较小':'机会较大',
      '等大的卡片每张机会相同。'+(k?'白卡只有两张。':'红卡六张，比白卡多四张。')];
  },'6＞2，抽到红色更容易。',1);
  const compareBags=(id,title,goal,first,second,tone,bg,unit,why)=>inspect(id,title,goal+' 两袋都充分混合。点选袋子，比较目标颜色占的份额。',['甲袋','乙袋'],k=>{
    const bags=[first,second],n=bags[k][0],m=sum(bags[k]);
    return [bags.map(([a,q],j)=>{
      const x=68+100*j,N=a+q,C=N<=4?2:4;
      return tap(0,j,b(x-45,22,90,108,j===k?ice:paper,11,j===k?teal:smoke,j===k?2:1)+
        ballRow(N,C,i=>i<a?tone:bg,{x,y:70,rad:N<=4?12:8,pitch:N<=4?29:20})+
        splitBar(x-38,117,76,7,[a,q],[tone,smoke]));
    }).join(''),k?'乙袋':'甲袋',n+' 颗'+unit,'一共 '+m+' 颗',n+'/'+m+'＝'+pct(n,m),k?
      '乙袋目标色占 '+n+'/'+m+'。总数不同，要比较份额。':'甲袋目标色占 '+n+'/'+m+'。下方两条色条的总长都代表一整袋。'];
  },why,1);
  compareBags('math.compare-a-target-chance-across-different-sized-equal-item-collections-by-using-a-common-total','别只看黄珠的颗数','甲袋 3 黄 1 灰，乙袋 4 黄 4 灰。',[3,1],[4,4],gold,grey,'黄珠','甲 3/4＝6/8，比乙的 4/8 大。甲更容易取到黄珠。');
  compareBags('math.same-favourable-count','同样四个红球，机会也相同吗？','甲有 6 白，乙有 12 白。',[4,6],[4,12],red,paper,'红球','甲袋 4/10 大于乙袋 4/16，因此选甲袋。');
  const leftAfter=(id,title,goal,labels,taken,after,before,why)=>inspect(id,title,goal,['取出前','留在手中'],k=>{
    const step=193/labels.length;
    return [r(labels.length,j=>{
      const x=119+(j-(labels.length-1)/2)*step,up=k&&j===taken;
      return (!up?'':b(x-21,76,42,39,ice,4,smoke,1))+
        b(x-21,up?23:76,42,39,up?sun:tints[j],4,up?ochre:ink,1.2)+txt(x,up?47:100,labels[j],38);
    })+l(23,69,216,69,muted,1,'4 3')+note(119,135,'仍可抽到'),k?'不放回':'取出前',k?'已取 '+labels[taken]:'都在盒内','还有 '+(labels.length-k)+' 个',k?'只看下排':'完整名单',k?after:before];
  },why);
  leftAfter('math.update-possible-results-after-drawing-without-replacement','前一位取走唱歌签以后','观察三张签的位置。把小雨抽到的一张移出。',['唱歌','朗诵','跳舞'],0,'唱歌签留在小雨手上，下一位可能抽到朗诵或跳舞。','第一位还有三种可能。','剩下两张都有可能，不能确定下一位抽到朗诵。');
  leftAfter('math.sampling-without-replacement','第二次还能抽到哪些号码？','2 号球被拿走，不放回。上排表示手中，下排表示袋内。',['1','2','3','4'],1,'2 号已经取走，1、3、4 仍在。编号小不影响它留在袋内。','取出前四个号码都在袋内。','第二次可抽到 1、3、4。');
  inspect('math.design-equal-size-card-counts-to-satisfy-probability-order-and-ties','十张卡怎样满足机会排序？','切换候选分配。比较 3、7 两柱，再检查最高与最低是否唯一。',['4 3 1 2','4 2 2 2','5 2 1 2'],v=>{
    const a=[[4,3,1,2],[4,2,2,2],[5,2,1,2]][v];
    return [bars(a,[1,3,5,7],{max:5,paint:i=>[teal,blue,ochre,blue][i]}).g,'共 '+sum(a)+' 张','1 最多',v?'3 与 7 一样多':'3 和 7 不同',v===1?'5 与其他并列':'5 单独最少',
      ['3 有 3 张，7 有 2 张，这两数的机会不同。','5 和 3、7 都有 2 张，不是唯一最少。','1 有 5 张，3 和 7 各有 2 张，5 只有 1 张。全部符合。'][v]];
  },'按 1、3、5、7 的顺序分成 5、2、1、2 张。');
  const coinFace=(x,y,heads,s=1)=>at(x,y,d(0,1.5,18,'#83571960')+d(0,0,18,heads?warm:sky,heads?ochre:blue,1.7)+
     d(0,0,14,'none',paper,1)+txt(0,5,heads?'正':'反',23,ink,15),s);
  const nextCoin=(id,title,q,n,known,why)=>inspect(id,title,q+' 试着接上两种不同的结果。',['只看已有','下次正面','下次反面'],k=>{
    const x=119-20*n;
    return [r(n,j=>coinFace(x+40*j,70,true,.92))+l(x+40*n-20,39,x+40*n-20,102,muted,1,'4 3')+
      (k?coinFace(x+40*n,70,k===1,.92):txt(x+40*n,75,'？',23))+
      txt(119,124,'虚线右侧是下一次',184,muted,13),
      '已有 '+n+' 次正面',k?k===1?'接上正面':'接上反面':'还没抛',known?'每次独立':'规则尚不清楚',known?'正面机会 1/2':'一次不能定论',
      (k?'这个后续与已有记录可以相容。':'只记下已经发生的结果。')+(known?'公平且独立，下一次仍有两种等可能结果。':'这一次结果不能说明反面不可能出现。')];
  },why);
  nextCoin('math.random-repeated-results-data-tendency-limits','一次正面能排除反面吗？','只知道第一次为正面。',1,false,'一次正面不能证明这枚硬币只会出正面，也不能从一次结果算出长期机会。');
  nextCoin('math.check-whether-a-previous-random-draw-changes-the-next-conditions','重新抛掷时有没有去掉一种可能？','已知硬币均匀，每次独立抛。第一次正面。',1,true,'正面与反面仍都有可能，不必交替或重复。');
  nextCoin('math.reason-about-the-next-independent-trial-after-a-run','连出四次正面后，第五次呢？','均匀硬币前四次都是正面。',4,true,'独立抛掷，第五次正面概率仍为 1/2。');
  const spinner=(n,paint,item=()=>'',action=null,h=53,O=centre)=>r(n,i=>{
    const begin=-90+i*360/n,end=begin+360/n,draw=arcPath(O,h,begin,end,paint(i),0,true)+seg(O,polar(O,h,begin),paper,1.2)+item(i,polar(O,h*.74,(begin+end)/2));
    return action?tap(0,action(i),draw):draw;
  })+d(...O,h,'none',ink,1.35)+d(...O,4,ink);
  inspect('math.bnu-five-upper-spinner-shares','十等格转盘怎样分给双方？','先看甲的两块区域，再合并与乙比较。',['红区','蓝区','甲合计','乙'],k=>{
    const nt=[3,2,5,5][k],hit=i=>[i<3,i>=3&&i<5,i<5,i>=5][k];
    return [spinner(10,i=>i<3?rose:i<5?sky:sun,(i,P)=>hit(i)?mark(P,ink,4):'',i=>i<3?0:i<5?1:3),
      '共 10 格',['甲的红区','甲的蓝区','甲赢','乙赢'][k],nt+' 格',nt+'/10',k<2?'黑点标出这一种颜色的等格。甲还包括另一色。':k===2?'甲有红 3 格和蓝 2 格，合计 5 格。':'乙有 5 个黄色格，和甲的格数相同。'];
  },'3＋2＝5 格，甲乙各占一半。');
  movable('math.bnu-five-upper-prize-sectors','新增星星会不会改变总格数？','转盘仍为十二等格，逐步把 2 个普通格改画成星。',0,0,2,1,v=>[
    spinner(12,i=>i<3?mint:i<3+v?warm:ice,(i,P)=>i<3+v?star(P,7.5,i<3?teal:gold):''),
    '原来 3 格','新增 '+v+' 格','一共 '+(3+v)+' 格',(3+v)+'/12','转盘总格数仍为 12，中奖的格数变成 '+(3+v)+'，中奖机会'+(v?'增大。':'还没有变化。')
  ],'3＋2＝5 个中奖等格。','格','新增星');
  inspect('math.spinner-split-sector','红区加两条线会更容易转到吗？','观察分区前后两种颜色各占的角度。',['未分','分三块','合看红区'],k=>[
    pie([1,1],k===2?0:-1,centre,51,[rose,sky])+(k?r(2,i=>seg(centre,orb(-30+60*i),red,1.7))+
      r(3,i=>txt(...addV(orb(-60+60*i,33),[0,4]),i+1,20,red,13)):''),
    k?'红 3 块 · 蓝 1 块':'各 1 块',k?'红 3 × 60°':'红 180°','蓝 180°','各占 1/2',k?'重新编号没有增加红色的角度，三块加起来还是半盘。':'红、蓝各占半个圆，机会相同。'
  ],'比较总角度，双方都是 180°，机会一样大。');
  inspect('math.spinner-color-likelihood-by-total-angle','两颗星能胜过一个月亮吗？','切换图案，按两个星区的实际角度相加。',['星一','星二','两星合计','月亮'],k=>{
    const a=[70,110,180,180][k],A=orb(-55,34),B=orb(35,34),M=orb(180,29);
    return [pie([70,110,180],k===2?-1:k===3?2:k,centre,52,[sun,warm,sky])+star(A,10)+star(B,10)+
      d(...M,11,blue)+d(M[0]+4,M[1]-3,9,sky)+(k===2?arc(-90,90,ink,55):''),
      ['第一块','第二块','星区','月区'][k],a+'°','占 '+fraction(a,360),k>1?'半个转盘':'先别漏算',k<2?'这一块只能代表一部分星区。':'两个星区合起来 70°＋110°＝180°，与月亮相同。'];
  },'星星与月亮的总圆心角相同，机会相同。');
  movable('math.design-a-spinner-by-converting-target-proportions-to-total-angles','把蓝色区域调到四分之一','拖动滑块，看蓝色弧和四分之一圈之间的差距。',45,15,180,15,v=>[
    pie([v,360-v],-1,centre,51,[blue,ice])+arc(-90,0,ochre,56)+dashed(centre,orb(0,56),ink),
    '一圈 360°','蓝区 '+v+'°',fraction(v,360),v===90?'四分之一':v<90?'还差 '+(90-v)+'°':'多了 '+(v-90)+'°','黄色弧是整圈的四分之一，蓝区占 '+fraction(v,360)+'。'
  ],'360°×1/4＝90°。');
  const forecast=(id,title,scope,n)=>inspect(id,title,'预报'+scope+'降水概率 '+n+'%。切换观察降水与未降水各占多少机会。',['有降水','无降水'],k=>{
    const q=k?100-n:n;
    return [grid(31,39,18,10,5,(x,y,i)=>b(x,y,15,15,i<n/2?k?ice:blue:k?gold:ice,3)),
      '机会示意图','每格 2%',q+'%',k?'也可能不下雨':'下雨可能性大','每格代表 2% 的机会，'+(k?'未降水也占 '+q+'%。':'预报没有给出降水的时长或覆盖面积。')];
  },scope+'下雨的可能性较大，仍有 '+(100-n)+'% 的可能不下。');
  forecast('math.rainfall-forecast-scope','八成降水概率是八成时间吗？','本镇明天上午',80);
  forecast('math.forecast-chance-not-duration','七成降水机会，白天能一直不下吗？','明天白天',70);
  const die=(x,y,value,c=paper,w=30,stroke=ink)=>{
    const half=w/2;
    const spots=[[],[[0,0]],[[-1,-1],[1,1]],[[-1,-1],[0,0],[1,1]],[[-1,-1],[1,1],[-1,1],[1,-1]],
      [[-1,-1],[1,1],[-1,1],[1,-1],[0,0]],[[-1,-1],[1,1],[-1,1],[1,-1],[-1,0],[1,0]]][value];
    return b(x-half,y-half+2,w,w,'#1437482a',w*.18)+b(x-half,y-half,w,w,c,w*.18,stroke,1.25)+
      spots.map(([i,j])=>d(x+i*w*.26,y+j*w*.26,w*.082,stroke)).join('');
  };
  const dieLine=(value,fill,labels=()=>'',tapIndex=i=>i,on=0)=>r(6,i=>{
    const x=38+32*i;
    return tap(on,tapIndex(i),die(x,60,i+1,fill(i+1),27,value===i+1?ochre:ink)+
      txt(x,99,labels(i+1),31,ink,13)+(value===i+1?l(x-11,112,x+11,112,ochre,3):''));
  });
  movable('math.bnu-five-upper-die-fairness','有一个点数没有安排给谁','点击骰面或拖动点数，分别检查小于 4、等于 4 和大于 4。',2,1,6,1,v=>[
    dieLine(v,a=>a<4?sky:a>4?mint:sun,a=>a<4?'乙':a>4?'甲':'？',i=>i+1),
    v+' 点',v+rel(v,4)+'4',v===4?'两边都不属':v<4?'乙先':'甲先',v===4?'需要补规则':'已分配',v===4?'4 既不大于 4 也不小于 4，原规则没有说明怎么处理。':'当前能决定先后，再检查两个范围之间的点数。'
  ],'1 至 3 归乙，5 和 6 归甲，漏了 4。','点','点数');
  inspect('math.fair-draw-replay','重掷一次就能让双方机会一样吗？','查看每次的去向，把 3 点的重掷结果单独标出。',['直接决定','只看重掷','比有效面'],k=>[
    dieLine(0,a=>a===3?k===2?ice:sun:k===1?ice:a<3?mint:sky,a=>a<3?'甲':a===3?'重掷':'乙',i=>i===2?1:2),
    '甲 2 面 · 乙 3 面','3 点重掷',k===2?'排除重掷':'重掷 1 面',k===2?'甲 2/5 · 乙 3/5':'先看 6 面',
    ['比较直接决定先后的结果，乙比甲多一个面。','3 点只是从头再来，没有给甲多一个机会。','直到掷出有效点数为止，5 个有效面机会相同，乙占 3 个。'][k]
  ],'如果出现 3 就按原规则重掷，最后还是乙先的机会大。');
  inspect('math.build-a-fair-random-assignment-by-rejecting-leftover-outcomes','用六面骰公平地选出五组','切换 6 点的归属，比较各小组获选的有效面数。',['6 给一组','6 就重掷'],k=>[
    dieLine(0,a=>a===6?k?sun:sky:tints[a-1],a=>a<6?'组'+a:k?'重掷':'组1',i=>i===5?1:0),
    k?'5 个有效面':'6 个有效面',k?'各 1 面':'一组有 2 面',k?'机会各 1/5':'其余各 1 面',k?'分配公平':'一组占优',k?'选到 6 就重新来，保留 1 至 5 与五个小组一一对应。':'把 6 也给第一组，它就拥有两个点数，机会比其他组多。'
  ],'1 至 5 对应各组，6 重掷。最后被选中的机会各为 1/5。');
  movable('math.recount-safe-next-rolls-from-a-changing-score-and-bust-threshold','再掷一次能保住累计分吗？','点击面或拖动点数。超过 15 分才清零，刚好 15 分保留。',3,1,6,1,v=>[
    dieLine(v,n=>11+n>15?rose:mint,n=>11+n>15?'归零':11+n,i=>i+1),
    '已有 11 分','11＋'+v+'＝'+(11+v),(11+v)+rel(11+v,15)+'15',v<=4?'保留分数':'清零',v<=4?'掷出 '+v+' 时没有超过 15，当前保留 '+(11+v)+' 分。':'总分超过 15，依规则清零。'
  ],'还可以得 15−11＝4 分，点数 1、2、3、4 都不会清零，共 4 个。','点','再掷');
  inspect('math.equal-chance-overlapping-events','等机会的两个事件能一起发生吗？','找出偶数、大于 3 的点数，再取交集。',['偶数','大于 3','同时满足'],k=>{
    const hit=a=>k===0?a%2===0:k===1?a>3:a>3&&a%2===0,arr=rangeN(6,1).filter(hit);
    return [dieLine(0,a=>hit(a)?tints[k]:ice,a=>hit(a)?'✓':'·',i=>i===3||i===5?2:i===1?0:1),
      arr.join('、'),arr.length+' 个面','共 6 面',fraction(arr.length,6),k===2?'4 和 6 同时符合两个条件，所以两件事能同时发生。':'满足当前条件的有 '+arr.length+' 面，机会是 '+fraction(arr.length,6)+'。'];
  },'两个事件各有 3 个等可能结果，概率相等，交集为 4 和 6。');
  const matrix=(row,col,draw,{x=119,y=78,w=192,h=117,key='',hit=(i,j)=>null,on=0}={})=>{
    const a=col.length+1,z=row.length+1,sx=w/a,sy=h/z,x0=x-w/2,y0=y-h/2;
    return r(a*z,count=>{
      const i=Math.floor(count/a)-1,j=count%a-1,X=x0+(j+1.5)*sx,Y=y0+(i+1.5)*sy;
      if(i<0||j<0){return tile(X-sx/2,Y-sy/2,sx,sy,i<0?j<0?key:col[j]:row[i],i<0&&j<0?ice:night,i<0&&j<0?ink:paper,Math.min(14,sy*.65));}
      const value=hit(i,j),cell=draw(i,j,X,Y,sx,sy);
      return value===null?cell:tap(on,value,cell);
    });
  };
  const cellData=(s,c=ice,ink2=ink)=>(X,Y,w,h)=>tile(X-w/2,Y-h/2,w,h,s,c,ink2,Math.min(h*.68,15));
  const mosaic=(rows,cols,view,opts={})=>matrix(rows,cols,(i,j,...p)=>cellData(...view(i,j))(...p),opts);
  inspect('math.balance-two-dice-outcome-groups-by-counting-ordered-pairs','两颗骰子，和的种数就是赢法数吗？','行记第一颗，列记第二颗，格中显示点数和。点击任意格查看它归哪方。',['甲赢','乙赢','两边比较'],k=>{
    const faces=rangeN(6,1),win=(i,j)=>i+j>=3&&i+j<=7;
    return [mosaic(faces,faces,(i,j)=>[i+j+2,k!==2&&k!==+!win(i,j)?ice:win(i,j)?mint:warm],{key:'和',hit:(i,j)=>+!win(i,j)}),
      '共 36 格',k===0?'和 5 至 9':k===1?'其余和':'5 种和对 6 种和',k===0?'甲 24 格':k===1?'乙 12 格':'24 格对 12 格',k===0?'24/36＝2/3':k===1?'12/36＝1/3':'甲机会较大',
      k===1?'乙包括和为 2、3、4、10、11、12 的格，共 1＋2＋3＋3＋2＋1＝12 个。':'5 至 9 分别对应 4、5、6、5、4 个有序组合。不同点数和对应的格子数不同。'];
  },'甲共 24 种，乙共 36−24＝12 种。',2);
  movable('math.simple-paired-random-outcomes-organized-count','两叠卡片能配成多少个有序对？','每加一行，先固定第一叠选出的数字，再配第二叠全部三张。',1,1,3,1,v=>{
    const a=rangeN(3,1);
    return [mosaic(a,a,(i,j)=>[i<v?'('+a[i]+','+a[j]+')':'·',i<v?tints[i]:ice],{key:'叠',hit:i=>i+1}),
      '已展开 '+v+' 行','每行 3 种',v+' × 3',v*3+' 对','第一叠固定为 '+v+' 时，对应（'+v+'，1）、（'+v+'，2）、（'+v+'，3）。顺序不能互换。'];
  },'第一叠和第二叠各 3 种选择，有序对有 3×3＝9 种。','行','展开');
  inspect('math.two-marked-coins-match-or-differ','两枚硬币的朝向不同，有几种？','行先记甲，列再记乙。切换要保留的组合。',['面相同','面不同','全部'],k=>{
    const a=['正','反'];
    return [mosaic(a,a,(i,j)=>[a[i]+a[j],k!==2&&k!==+(i!==j)?ice:i===j?sky:mint],{key:'甲乙',hit:(i,j)=>+(i!==j)}),
      '共 4 种',k===2?'甲在前':'符合 2 种',k===2?'乙在后':k?'正反、反正':'正正、反反',k===2?'逐格记录':'2/4',k===1?'甲正乙反与甲反乙正要分开计数。':'按甲、乙的次序记录，换了硬币也可能换了结果。'];
  },'正反、反正两个格子对应两面不同。',2);
  inspect('math.tell-exactly-one-property-apart-from-at-least-one-property','“恰有一项”有几种情况？','用行表示晴否，用列表示有风与否，每格写成立条件数。',['都不成立','恰有一项','同时成立'],k=>[
    mosaic(['晴','非晴'],['有风','无风'],(i,j)=>[(2-i-j)+' 项',2-i-j===k?tints[k]:ice],{key:'记录',hit:(i,j)=>2-i-j}),
    '晴与有风','符合 '+k+' 项',k===1?'有两格':'有一格',k===1?'目标事件':'不符合题意',k===1?'晴且无风、非晴且有风都恰好满足一个条件。题中列出的只有后者。':'全部成立或全都不成立都不属于“恰有一项”。'
  ],'所列记录中选非晴且有风。');
  inspect('math.give-each-stage-in-an-ordered-random-result-a-fixed-role','交换两颗骰子，点数和仍然相同','固定红骰在前，比较有序对与总点数。',['(2,5)','(5,2)','只看和'],k=>{
    const a=k===1?5:2,u=7-a;
    return [k===2?mosaic(rangeN(6,1),rangeN(6,1),(i,j)=>[i+j+2,i+j===5?sun:ice],{key:'和'}):
      die(73,69,a,rose,50,red)+die(165,69,u,sky,50,blue)+note(73,120,'红骰',red)+note(165,120,'蓝骰',blue),
      k===2?'6 种有序对':'('+a+','+u+')','总和 7',k===2?'和相同':'红 '+a+' 点',k===2?'不能还原顺序':'蓝 '+u+' 点',
      k===2?'和为 7 的可能组合不止一个，不能只记总点数。':'按约定，第一位对应红骰 '+a+' 点，第二位对应蓝骰 '+u+' 点。'];
  },'（2，5）表示红骰 2 点，蓝骰 5 点。',1);
  inspect('math.complete-and-audit-a-two-stage-outcome-grid','乙行中间的空格要填哪一对？','沿行找第一个标签，沿列找第二个标签，再显示合并结果。',['行标','列标','合并'],k=>[
    mosaic(['甲','乙'],[1,2,3],(i,j)=>[i===1&&j===1&&k<2?'？':'甲乙'[i]+', '+(j+1),i===1&&j===1?sun:k===0&&i===1?mint:k===1&&j===1?sky:ice]),
    '先行后列',k===1?'·':'行标 乙',k===0?'·':'列标 2',k===2?'（乙，2）':'核对位置',k===2?'两个标签的交点表示（乙，2）。':'行决定第一项，列决定第二项。'
  ],'乙行的第二列必须是（乙，2）。');
  movable('math.mark-a-relational-event-as-cells-in-an-outcome-table','甲严格大于乙，甲这一行标几格？','点击一行或拖动甲的数，只有乙更小的格才亮起。',2,1,4,1,v=>{
    const a=rangeN(4,1);
    return [mosaic(a,a,(i,j)=>[i===v-1?rel(i,j):'·',i===v-1?i>j?mint:i===j?sun:ice:ice],{key:'甲乙',hit:i=>i+1}),
      '甲 ＝ '+v,'乙 ＜ '+v,(v===1?'无':a.slice(0,v-1).join('、')),'共 '+(v-1)+' 格','黄色格表示相等，不能标入。甲为 '+v+' 时本行严格大于乙的格有 '+(v-1)+' 个。'];
  },'甲为 3 时，只有乙为 1 或 2 才小于 3。','', '甲选的数');
  inspect('math.construct-a-branching-tree-with-stage-dependent-options','分支图中缺了哪些路？','从左侧的第一步沿线追到可选编号。再查 3 号能从哪里到达。',['甲出发','乙出发','查 3 号'],k=>{
    const paths=[[0,1],[0,2],[1,2],[1,3],[1,4]];
    return [paths.map(([a,m])=>seg([61,48+62*a],[174,2+30*m],(k===2?m===3:a===k)?teal:smoke,2.4)).join('')+
      r(2,i=>tap(0,i,tile(25,33+62*i,42,30,'甲乙'[i],i===k?mint:ice)))+
      r(4,j=>tile(171,19+30*j,37,26,j+1,k===2&&j===2?mint:sky)),
      '允许的分支',k===0?'甲 → 1、2':k===1?'乙 → 2、3、4':'乙 → 3','合计 5 条','甲不能到 3',k===2?'3 号节点只有一条线来自乙，不能添甲到 3 的分支。':'只连接规则明确允许的第二步编号。'];
  },'从甲只能到 1 或 2，不应有甲到 3 的分支。');
  const takeTwo=(id,title,question,names,target,why,mode)=>inspect(id,title,question+' 行是先抽，列是后抽。',['全部组合','不放回','找目标'],k=>{
    const n=names.length,t=(i,j)=>mode?i+j===1:i!==j&&i+j===1;
    return [mosaic(names,names,(i,j)=>{
      const valid=i!==j,yes=t(i,j);
      return [k&&!valid?'×':names[i]+','+names[j],k===2&&yes?mint:k&&!valid?rose:k===2?ice:sky];
    },{key:'顺序',w:199}),
      k===0?'未排除重复':k===1?'排除同一张':target,k===0?n*n+' 格':'合法 '+n*(n-1)+' 格',k===2?'2 个次序':'对角 '+n+' 格',k===2?'都可抽出':'逐张有编号',
      k===2?mode?'AB 和 BA 这两种抽取次序在忽略次序后是同一对。':'R1 和 R2 颜色相同、编号不同，两张都可以抽到。':'不放回的抽法不能连续抽中同一张卡，应该划掉主对角线。'];
  },why);
  takeTwo('math.remove-repeat-identities-from-a-without-replacement-outcome-grid','两张红签能不能同时出现？','R1、R2、W 三签不放回抽两张。',['R1','R2','W'],'两张都是红签','（R1，R2）合法。连续两次 R1 或连续两次 W 都不合法。',false);
  takeTwo('math.combine-unordered-draws-only-when-each-pair-has-equal-multiplicity','无序的一对对应哪些有序格？','A、B、C、D 四张互异卡不放回抽两张。',['A','B','C','D'],'抽到 A 和 B','（A，B）和（B，A）属于同一个无序结果。',true);
  inspect('math.bnu-five-upper-cap-evidence','二十次瓶盖记录能确认什么？','示意图只把已有记录归类，不表示抛掷顺序。',['看朝上','看朝下','对齐比较'],k=>[
    r(2,i=>{const n=i?7:13,y=40+56*i;return note(118,y,(i?'朝下 ':'朝上 ')+n+' 次')+r(n,j=>d(29+14.8*j,y+19,6,k===2?j>=7?gold:sky:k===i?shades[i]:smoke,ink,.8))}),
    '这 20 次','13 ＋ 7','差 13 − 7',k===2?'相差 6 次':'本批记录',k===2?'上排多出 6 次。这只是这批记录的差，下一次仍不确定。':'按瓶盖方向归类，不能据此确定以后的每 20 次也一样。'
  ],'已有记录中朝上比朝下多 13−7＝6 次。');
  movable('math.bnu-five-upper-draw-inference','每组 20 次，白球记录在哪里？','一行代表一组，蓝白合计 20 次。逐组计入白球次数。',1,1,3,1,v=>{
    const a=[14,11,16],m=sum(a.slice(0,v));
    return [a.map((n,j)=>r(20,i=>b(20+9.9*i,29+42*j,8.7,17,j>=v?ice:i<n?blue:paper,2,i<n?smoke:ink,.7))).join(''),
      '已计 '+v+' 组','总共 '+v*20+' 次','蓝球 '+m+' 次','白球 '+(20*v-m)+' 次','第 '+v+' 组白球为 20−'+a[v-1]+'＝'+(20-a[v-1])+' 次。累计 '+(20*v-m)+' 次。'];
  },'总计 60 次，蓝球 14＋11＋16＝41 次，白球 60−41＝19 次。','组','累计');
  const numberGrid=(a,col,shade,hit=null,{x=119,y=78,h=111,w=190}={})=>{
    const n=Math.ceil(a.length/col),u=Math.min(w/col,48),z=Math.min(h/n,36);
    return a.map((t,j)=>{
      const X=x+u*(j%col-col/2),Y=y+z*(Math.floor(j/col)-n/2),g=tile(X,Y,u,z,t,shade(t,j));
      return hit?tap(0,hit(t,j),g):g;
    }).join('');
  };
  const union=(id,title,task,n,c,why)=>inspect(id,title,task+' 两种条件都符合的标成黄色，合并时只算一遍。',['偶数',c+'的倍数','共同','合并'],k=>{
    const a=rangeN(n,1),test=u=>[u%2===0,u%c===0,u%2===0&&u%c===0,u%2===0||u%c===0][k];
    const m=a.filter(test).length;
    return [numberGrid(a,n===10?5:4,u=>!test(u)?ice:u%(2*c)===0?warm:u%2===0?sky:mint),
      ['偶数',c+' 的倍数','两项都满足','至少满足一项'][k],'符合 '+m+' 个','总数 '+n+' 个',m+'/'+n,'当前包括 '+a.filter(test).join('、')+'。'];
  },why);
  union('math.count-union-with-shared-outcomes','偶数或 5 的倍数有多少？','从 1 到 10 等可能抽一个整数。',10,5,'5 个偶数中已经有 10，只需再加入 5，共 6 个。');
  union('math.count-overlapping-qualifiers-once-in-an-event-union','十二个面中有多少能被 2 或 3 整除？','将十二面体的每个编号摊开。',12,3,'6 和 12 重复，6＋4−2＝8 个有利面。');
  movable('math.integer-cutoff-random-outcomes','严格小于 6，能算 6 吗？','改变上界，并观察黄色边界卡是否被计入。回到上界 6。',5,1,20,1,v=>[
    numberGrid(rangeN(20,1),5,n=>n<v?mint:n===v?sun:ice,n=>n),
    '编号 ＜ '+v,'有利 '+(v-1)+' 个','共 20 个',pct(v-1,20),'符合的是比 '+v+' 小的 '+(v-1)+' 个编号。黄色卡本身不符合。'
  ],'严格小于 6 的是 1 到 5，共 5 张，5÷20＝25%。','','不含的上界');
  const areaChance=(id,title,goal,col,n,takeWhite,proof)=>movable(id,title,goal+' 示意着色位置可以不同，各格面积相等。',n-2,0,20,1,v=>{
    const rows=20/col,pitch=22,N=takeWhite?20-v:v;
    return [grid(119-col*pitch/2,78-rows*pitch/2,pitch,col,rows,(x,y,i)=>tap(0,i+1,sq(x,y,pitch,i<v?takeWhite?ink:teal:paper,'#7f9aa4',1))),
      '总面积 20 格','涂色 '+v+' 格',(takeWhite?'白区 ':'色区 ')+N+' 格',fraction(N,20)+' ＝ '+pct(N,20),'均匀落点时按面积占比计算。'+(takeWhite?'白色是除去涂黑部分后剩下的面积。':'着色面积占 '+N+'/20。')];
  },proof,'格','涂色');
  areaChance('math.grid-landing-by-area','落在白区的机会有多大？','在 4 行 5 列的方格板上设置 7 个黑格。',5,7,true,'白区 20−7＝13 格，13÷20＝65%。');
  areaChance('math.translate-uniform-grid-position-selection-to-cell-count-and-area','着色格占整个长方形的几分之几？','在 5 行 4 列的矩形内选到 6 个着色格。',4,6,false,'色区 6 格占总面积的 6/20＝3/10。');
  movable('math.guarantee-one-by-exhaustion','最晚到第几张一定出现蓝卡？','按最不利的次序先抽完所有白卡。浅灰色为还没翻开的牌背。',2,0,6,1,v=>[
    r(6,j=>tap(0,j+1,slips(23+33*j,53,j,j>=v?smoke:j<4?paper:sky,j>=v?'？':j<4?'白':'蓝',28,41)))+
      note(119,124,'共 4 白、2 蓝'),
    '已抽 '+v+' 张','其中 '+Math.min(v,4)+' 张白',Math.max(0,v-4)+' 张蓝',v<5?'不能保证':'已有蓝卡',v<5?'前 '+v+' 张仍可能全是白卡，无法保证抽到蓝卡。':'不放回时白卡只有 4 张，第 5 张不可能仍是白卡。'
  ],'前 4 张可能全白，抽第 5 张时至少有 1 张蓝卡。','张','抽取');
  inspect('math.eligible-days-restricted-calendar','周末导览的分母是七天吗？','先看整周，再排除闭馆日，最后只标周末。',['一整周','开放日','周末'],k=>[
    r(7,j=>tile(22+j*28,43,27,30,'一二三四五六日'[j],k===2&&j>=5?warm:k&&j===0?ice:sky)+
      tile(22+j*28,74,27,34,j?'开':'闭',j?mint:ice))+
      (k?l(23,44,46,107,muted,2):''),
    '周一闭馆',k?'可选 6 天':'自然日 7 天','周末 2 天',k===2?'2/6＝1/3':'先定可选范围',k?'开放日中等可能选择，周六、周日占 6 天里的 2 天。':'一周虽然有 7 天，但周一不可能安排导览。'
  ],'从 6 个开放日选一天，周末概率为 2/6＝1/3。');
  movable('math.encode-a-random-event-as-a-set-of-basic-outcomes','标出八张卡中的 3 的倍数','逐卡检查能否整除，走到最后一张收集所有符合的编号。',2,1,8,1,v=>{
    const a=rangeN(8,1);
    return [numberGrid(a,4,i=>i>v?ice:i%3===0?mint:smoke,i=>i),
      '查到 '+v,v+' ÷ 3','余 '+v%3,'已找到 '+Math.floor(v/3)+' 个',v%3?'当前编号不是 3 的倍数。':'当前编号正好能分成 '+v/3+' 个 3，加入事件。'];
  },'1 至 8 中能被 3 整除的有 3 和 6，事件 A＝{3，6}。','','当前编号');
  inspect('math.compare-event-chances-on-a-common-zero-to-one-scale','分数、小数、百分数排在同一把尺上','选择一项，把它换算为同一单位。图中每条灰色底带都代表 1。',['3/8','0.4','35%'],k=>{
    const a=[.375,.4,.35],v=a[k];
    return [a.map((u,i)=>{const y=28+i*39;return txt(46,y+11,['3/8','0.4','35%'][i],48)+meter(77,y,137,u,1,k===i?teal:smoke,16)}).join('')+
      dashedLine(77+137*v,21,77+137*v,131,ochre),'同一单位',v,pct(v,1),v===.4?'最大值':'比 0.4 小','当前是 '+pct(v,1)+'，对应小数 '+v+'。竖线可与另两项比较。'];
  },'0.4＞0.375＞0.35，所以 0.4 最大。');
  inspect('math.audit-equiprobability-from-the-randomization-mechanism','只改名字能消除抽签偏向吗？','观察三张示例纸签的轮廓。题中能凭凸起挑出某一张。',['凸起优先','改成编号','统一折法'],k=>[
    r(3,j=>{const x=33+j*60,z=j===1&&k<2;return b(x,63,49,46,ivory2,4,ink,1.5)+
      (z?polygon([[x+5,63],[x+25,42],[x+44,63]],sun,ink,1.4)+arrow([x+25,23],[x+25,38],ochre):'')+
      txt(x+25,89,k===1?j+1:k===2?'？':'甲乙丙'[j],38)}),
    '示例 3 签',k===2?'手感统一':'能摸出差别',k===2?'混合并盲抽':'有优先对象',k===2?'更接近等机会':'不能假定等机会',
    k===2?'统一外观和折法，充分混合后盲抽才更符合等可能的假设。':'手感有差异，且摸到凸起就优先取走。即使改了编号，偏向也仍存在。'
  ],'应消除可辨别的手感差异，打乱并盲抽。');
  inspect('math.refine-color-categories-to-individual-equiprobable-items','三种颜色就是各占三分之一吗？','逐色选出所有纸签。每张纸签的抽取机会相同。',['红签','蓝签','绿签'],k=>{
    const a=[2,5,3],m=a[k];
    return [r(10,i=>{const j=i<2?0:i<7?1:2;return tap(0,j,slips(25+i%5*39,36+Math.floor(i/5)*46,i,j===k?[rose,sky,mint][j]:ice,'红蓝绿'[j]))}),
      '总共 10 张','红蓝绿'[k]+'签 '+m+' 张',m+'/10',fraction(m,10),'按张数比较，'+('红蓝绿'[k])+'签占 '+m+'/10。不同颜色的张数不同。'];
  },'蓝签 5 张，总共 2＋5＋3＝10 张，概率 5/10＝1/2。');
  movable('math.recover-an-unknown-stock-count-from-target-chance','再加多少白棋，橙棋恰占三分之一？','保留 4 枚橙棋。每行摆 4 枚，调整白棋总数。',4,0,12,1,v=>[
    ballRow(4+v,4,i=>i<4?orange:paper,{rad:11,pitch:27}),
    '橙棋 4 枚','总数 '+(4+v)+' 枚','4/'+(4+v),fraction(4,4+v)+rel(12,4+v)+'1/3',v===8?'共有 3 行，每行 4 枚。橙色恰好占完整一行。':v<8?'橙棋占比还太大，再增加白棋。':'橙棋占比太小了，试着减少白棋。'
  ],'总数要为 4×3＝12 枚，白棋有 12−4＝8 枚。','枚','白棋');
  const sequenceTrial=(id,title,task,choices,first,why)=>inspect(id,title,task,choices.map(a=>a.join('')),k=>{
    const a=choices[k],n=a.length,good=t=>first?t==='成':+t===1,pos=a.findIndex(good)+1,count=a.filter(good).length;
    return [a.map((z,i)=>{const x=119+(i-(n-1)/2)*47;return tile(x-21,56,42,47,z,good(z)?mint:ice)+txt(x,43,'第'+(i+1)+'次',46,ink,12)+
      (first&&i+1===pos?arrow([x,129],[x,106],ochre):'')}).join(''),
      '按时间顺序','成功 '+count+' 次','首次在第 '+pos+' 次',first?'要看首次':'要看总次数',first?'首次成功发生在第 '+pos+' 次。'+(pos===3?'第 4 次成功与否不改变首次出现的位置。':'之前的记录也要一起检查。'):'这条记录有 '+count+' 个 1，'+(count===1?'恰好成功一次。':'超过一次。')];
  },why);
  sequenceTrial('math.enumerate-one-success-by-positions-in-three-trials','哪串记录恰好有一次成功？','切换记录，数清绿色的 1。',[...['010','101','110'].map(s=>[...s])],false,'010 只有中间一位为 1，另两串各有两个 1。');
  sequenceTrial('math.count-first-success-at-a-fixed-step-while-allowing-later-outcomes','第一次成功在第三位','换一条记录，查看从左到右第一次出现“成”的位置。',['败成成败','败败成成','败败败成'].map(s=>[...s]),true,'先败、败，再成。选项中败败成成符合。');
  movable('math.count-at-least-one-hit-by-listing-the-all-miss-paths','至少命中一次，怎样避免重复计数？','每格代表一条完整路径。改变完全未命中的路径数，再回到题给的 3 条。',5,0,8,1,v=>[
    grid(34,23,28,6,4,(x,y,i)=>tile(x,y,27,27,i<v?'空':'✓',i<v?ice:mint)),
    '共 24 条','完全未中 '+v+' 条','其余至少中一次',(24-v)+' 条','不论一条路径命中几次，它只占一格。从 24 条里减掉全部未中的 '+v+' 条即可。'
  ],'24−3＝21 条。','条','完全未中');
  movable('math.judge-a-turn-taking-rule-by-comparing-winning-outcome-shares','八张编号卡的胜负线放在哪里公平？','先调整甲的最大获胜编号，再回到规定的 4。',5,1,7,1,v=>[
    numberGrid(rangeN(8,1),4,i=>i<=v?mint:sky), '绿色甲胜','甲 '+v+'/8','蓝色乙 '+(8-v)+'/8',v===4?'机会相同':v>4?'甲占优':'乙占优','每张卡机会相同。甲有 '+v+' 张，乙有 '+(8-v)+' 张。'
  ],'1 至 4 和 5 至 8 各 4 张，胜率相同。','','甲的上界');
  inspect('math.compare-trial-protocols-before-selecting-the-more-likely-strategy','都是两个成功结果，选哪种方案？','把骰面和纸签分开数，再观察等长比例带。',['甲骰子','乙纸签'],k=>[
    (k?r(4,j=>slips(37+j*43,35,j,j<2?mint:ice,j+1)):dieLine(0,n=>n<=2?mint:ice,n=>'',()=>1))+
      splitBar(29,111,180,15,[2,k?2:4],[teal,smoke]),
    k?'4 张纸签':'6 个骰面','成功 2 种',k?'2/4＝1/2':'2/6＝1/3',k?'成功机会较大':'成功机会较小',
    k?'两个成功结果占四张签的一半。':'1、2 两个面只占六分之二，约为 33.3%。'
  ],'2/4 大于 2/6，选择乙方案。');
  inspect('math.simulate-a-specified-chance-with-equal-labeled-random-digits','用十个等可能数字模拟 0.3','切换映射，把所有代表成功的数字染色。',['0～3','0～2','仅 3'],k=>{
    const a=rangeN(10),match=i=>k===2?i===3:i<=3-k,m=a.filter(match).length;
    return [numberGrid(a,5,u=>match(u)?mint:ice),'10 个等可能数','成功 '+m+' 个',m+'/10＝'+m/10,m===3?'符合目标':'与目标不同','0.3 对应 10 个数字中的 3 个，当前选了 '+m+' 个。'];
  },'选择 0、1、2 表示成功，其余表示失败。');
  const stops=(id,title,q,labels,stop,reason,final,proof)=>inspect(id,title,q+' 用行记第一次、列记第二次。',['完整格','标停止','合并'],k=>{
    const top=labels[0],low=labels[1];
    const art=k===2?tile(26,26,184,51,stop+'  ·  1/2',mint)+
      tile(26,78,92,51,final[0]+'  1/4',sky)+tile(118,78,92,51,final[1]+'  1/4',sun):
      mosaic(labels,labels,(i,j)=>[labels[i]+(k&&i===0?'停':labels[j]),k&&i===0?mint:i===1?j?sun:sky:ice],{key:'顺序'});
    return [art,k===2?'一种占两格':'四个等可能格',k===2?'2/4＝1/2':'每格 1/4',top+top+' 与 '+top+low,k===0?'观察第一步':stop,
      k===0?'第二步只是补画的等可能格。如果第一步已经结束，就不会真的进行第二步。':reason];
  },proof);
  stops('math.allocate-an-interrupted-race-by-the-chances-of-winning-the-remaining-rounds','2 比 1 暂停，甲还剩几条胜路？','先到 3 分者胜。剩余最多两局，每局各有一半机会得分。',['甲','乙'],'甲直接胜',
    '甲下一局得分就先到 3 分，两种补画结果都算甲胜。乙先得分后会打平，若再由甲得分也算甲胜。',['甲胜','乙胜'],'四格中甲甲、甲乙、乙甲都由甲先到 3 分，所以甲得 3/4。');
  stops('math.attach-branch-weights-before-comparing-unequal-tree-leaves','遇正面停止为什么有两个格？','均匀硬币第一次正面就停，反面才抛第二次。',['正','反'],'正停',
    '正正、正反都代表第一次正面即停。正停占一半，反正、反反各占四分之一。',['反正','反反'],'正正和正反的第一次都是正，两格合为正停。');
  inspect('math.derive-weighted-category-selection-from-two-distinct-random-stage-rules','先选袋再抽球，四个球机会一样吗？','点选均匀硬币的两条去向。两条线粗细相同，各占一半。',['正面','反面','合看'],k=>{
    return [r(2,j=>{const y=45+65*j;return tap(0,j,seg([53,78],[132,y],k===2||k===j?blue:smoke,5)+
      b(133,y-23,84,46,j?sky:rose,8)+r(j?3:1,i=>bead(175+(i-(j?1:0))*23,y,10,j?paper:red))+
      txt(88,j?122:42,(j?'反':'正')+' 1/2',70))})+(k===2?d(40,78,14,sun,ochre,1.5)+txt(40,82,'币',21):coinFace(40,78,!k,.75)),
      '均匀硬币',k===2?'甲乙各一半':k?'乙袋全白':'甲袋全红',k===2?'红球来自甲':k?'条件下红 0':'条件下红 1','总机会 1/2',
      k===2?'正面必取红球，反面必取白球，红球机会就是正面机会。':'先选袋。袋里球的多少不会影响硬币两面的机会。'];
  },'均匀硬币选到甲袋的概率为 1/2，而只有甲袋能取到红球。');
  inspect('math.separate-probability-estimates-when-the-repeat-trial-condition-changes','换过扇区后该用哪一批记录？','扇区大小仅为示例，两批都转了 100 次。目标是新转盘。',['换盘前','换盘后','混在一起'],k=>[
    r(2,j=>tap(0,j,pie(j?[2,1]:[1,2],-1,[68+j*101,63],38,[k===2||k===j?blue:smoke,ice])+
      txt(68+101*j,126,(j?'新':'旧')+' 100 次',95))),
    '条件有变化',k===2?'混合 200 次':'单批 100 次',k===1?'对应新盘':'含旧盘数据',k===1?'可先采用':'不能直接估计',
    k===1?'新扇区对应换盘后的 100 次。题中未给实际蓝色次数，不能计算具体频率。':'改变扇区可能改变转出蓝色的概率，直接合并会混入旧盘条件。'
  ],'首先使用换盘后的 100 次记录。');
  movable('math.convert-an-estimated-probability-to-a-future-count-with-an-estimate-label','按原记录推算亮灯次数','每带代表 200 次，黄色部分是按约 60 次亮灯画出的估计。调到 1000 次。',400,200,1000,200,v=>[
    r(v/200,j=>splitBar(30,24+j*23,177,18,[60,140],[gold,ice],['60','140'])),
    '60/200≈30%','共 '+v+' 次',v+' × 0.3','约 '+v*.3+' 次','假设参数不变，以原记录的频率估计，约亮灯 '+v*.3+' 次。实际结果可有波动。'
  ],'1000×60÷200＝300，预计约 300 次。','次','试验次数');
  inspect('math.fix-a-reproducible-trial-protocol-before-collecting-frequency-data','两组估计同一概率，先核对什么？','切换三份规程，按成功事件和事先约定的条件逐项对照。',['事后决定','统一约定','不同事件'],k=>{
    const rows=[[['甲组','自定颜色'],['乙组','自定颜色']],[['甲组','停在蓝格'],['乙组','停在蓝格']],[['甲组','末次颜色'],['乙组','连续两蓝']]][k];
    return [ledger([['组别','判定条件'],...rows],(i,j)=>i&&j?k===1?mint:sun:null,{weights:[1,1.8]}),
      '同一转盘',k===0?'事后再定':'事先定规则',k===1?'同一事件':'判定未统一',k===1?'可比较':'难比较',
      ['看过三次结果才决定什么颜色算成功，容易挑选有利标准。','预先统一转法、边界判据、有效次数、记录格式和蓝色判定。','最后一次的颜色与有没有连续两次蓝色是两个不同事件。'][k]];
  },'选择事先统一操作、边界判据、有效次数及记录格式的规程。');
  movable('math.compare-forecast-probability-with-relative-occurrences-over-many-comparable-cases','预报概率与实况频率一样吗？','图中每格是一条预报，按有雨与无雨汇总。将实际有雨的天数调到 15。',16,10,20,1,v=>[
    grid(31,31,18,10,4,(x,y,i)=>sq(x,y,16,i<v?blue:ice,paper))+
      txt(118,127,'实况有雨 '+v+' 天',175),
    '40 条同类预报','预报 40%','实况 '+v+'/40',pct(v,40),'实况频率只看实际发生的次数，用 '+v+' 除以全部 40 条。'
  ],'15÷40＝37.5%。预报概率不等于一小批实况的频率。','天','有雨天数');
  movable('math.use-repeated-simulation-runs-to-check-an-enumerated-probability','300 次中，77 次与理论相差多大？','调节成功次数。下方小尺放大 70 到 80 次这一段，虚线是理论期望次数。',75,70,80,1,v=>[
    splitBar(29,34,180,25,[v,300-v],[teal,ice])+dashedLine(74,26,74,63,ink)+
    l(29,101,209,101,ink)+r(11,j=>l(29+j*18,98,29+j*18,107,ink,1.2))+
    dashedLine(119,77,119,114,ochre)+txt(29,129,70,32)+txt(119,129,75,42)+txt(209,129,80,35)+handle([29+(v-70)*18,101],18),
    '0 至 3 等可能','理论 1/4','频率 '+number(v/300,3),'相差 '+Math.abs(v-75)+' 次','理论频率参考线是 0.25，300 次对应平均 75 次成功。当前频率 '+v+'/300，有限次结果可以小幅波动。'
  ],'77÷300≈0.257，与理论 0.25 接近，不必精确相等。','次','成功');
  inspect('math.build-a-simple-inheritance-table-with-equal-parental-contributions','四个有序格，哪些至少有一个 A？','两个来源各独立给出 A 或 a，两个符号各占一半。叠加行、列筛选。',['行含 A','列含 A','至少一个'],k=>{
    const a=['A','a'];
    return [mosaic(a,a,(i,j)=>[a[i]+a[j],i===0&&j===0?warm:k!==1&&!i?sky:k!==0&&!j?mint:ice]),
      '共 4 格','AA 只计一次',k===2?'AA、Aa、aA':'本次 2 格',k===2?'合计 3 格':'再合并',
      k===2?'aa 是唯一不含大写 A 的格子，余下 3 格都符合。':'黄色格同时满足两个条件，合并时不能重复计入。'];
  },'四个等可能组合中 AA、Aa、aA 含有 A，共 3 个。');
  inspect('math.update-symmetric-grid-region-odds-after-a-local-count-is-revealed','剩余四颗星，该除以几格？','图中星的位置只作示例。先找已揭空格，再分清 A 区和 B 区。',['全盘','A 区','B 区'],k=>{
    const n=[16,5,10][k],m=k?2:4;
    return [grid(61,20,29,4,4,(x,y,i)=>{
      const j=i===0?0:i<=5?1:2,c=k&&j!==k?ice:j===0?smoke:j===1?sky:mint;
      return tap(0,j,sq(x,y,28,c,paper)+(!i?txt(x+14,y+19,'空',26):[1,4,7,14].includes(i)?star([x+14,y+14],11):''));
    }),['全盘','蓝色 A 区','绿色 B 区'][k],n+' 格',m+' 颗星',k?fraction(m,n):'先定选择范围',
    k===2?'只从 B 区 10 格中选，里面有 4−2＝2 颗星，机会是 2/10。':k?'A 区 5 格只包含 2 颗星，另 2 颗在 B 区。':'已揭出的是空格，4 颗星都在未揭开的两区。'];
  },'B 区 10 格有 2 颗星，2/10＝1/5。');
  inspect('math.read-a-frequency-table-by-lot-when-the-random-draw-selects-one-lot','抽的是包，还是包里的卡？','每一包机会相等。按蓝卡数选包，再合并至少一张的各包。',['没有','1 张','2 张','至少 1 张'],k=>{
    const a=[0,0,1,1,1,2],hit=n=>k===3?n>0:n===k,m=a.filter(hit).length;
    return [a.map((n,j)=>{const x=32+j%3*61,y=28+56*Math.floor(j/3);
      return tap(0,n,b(x,y,51,44,hit(n)?mint:ice,5,hit(n)?teal:smoke,1.4)+r(n,i=>b(x+18+(i-(n-1)*.5)*18,y+9,14,26,blue,2))+(!n?txt(x+25,y+27,'0',31):''))}).join(''),
      '总共 6 包','符合 '+m+' 包',m+'/6',fraction(m,6),'每个包只算一次。'+(k===3?'3 包一张和 1 包两张都符合。':'选中有 '+k+' 张蓝卡的 '+m+' 个包。')];
  },'至少 1 张的包有 3＋1＝4 包，概率为 4/6＝2/3。');
  inspect('math.compare-leaf-probabilities-in-a-tree-with-unequal-depths','三个终点的机会是否相等？','先从起点等可能选左、右路，遇到分岔再等可能选一条。点选目的地追踪路径。',['甲亭','乙亭','丙亭'],k=>{
    const O=[38,78],H=[106,103],points=[[180,37],[180,82],[180,126]],route=(A,B,on)=>seg(A,B,on?teal:smoke,on?4:2);
    return [route(O,H,k>0)+route(O,points[0],!k)+r(2,i=>route(H,points[i+1],k===i+1))+
      mark(O,ink,5)+mark(H,ink,4)+txt(38,103,'起点',47)+txt(105,32,'左 1/2',64)+txt(83,131,'右 1/2',62)+
      points.map(([x,y],i)=>tap(0,i,tile(x-16,y-13,51,26,'甲乙丙'[i]+'亭',i===k?mint:ice))).join(''),
      '到'+'甲乙丙'[k]+'亭',k?'经过两次选择':'只选一次',k?'1/2 × 1/2':'左路',k?'1/4':'1/2',
      k?'先选右路，再从岔口的两条路选中一条，机会为 1/4。':'选中左路就到甲亭，不必再经过第二个岔口。'];
  },'甲亭 1/2，乙亭、丙亭各 1/4。三个终点并不等可能。');
  inspect('math.distinguish-any-match-from-designated-pair','有一对同月与三人同月有何不同？','点击不同的两人组合，逐对核实生日月份。',['甲乙','甲丙','乙丙'],k=>{
    const a=[3,5,5],p=[[0,1],[0,2],[1,2]][k],u=a[p[0]],w=a[p[1]];
    return [a.map((n,i)=>tile(28+63*i,43,56,32,'甲乙丙'[i],p.includes(i)?mint:ice)+tile(28+63*i,76,56,34,n+' 月',p.includes(i)?sky:ice)).join(''),
      '已知月份',u+' 月',w+' 月',u===w?'同月':'不同月',u===w?'乙、丙都是 5 月。这一对就足以说明至少一对同月。':'甲的月份与另外两人都不同，三人并非都同月。'];
  },'乙丙同为 5 月，能确认至少有一对同月。');
  inspect('math.compare-switching-after-informed-reveal','两扇空门已经确定，换门会怎样？','固定题中已知条件。门的位置仅作示例，按次序揭示两扇空门。',['初选空门','又开空门','换到余门'],k=>[
    r(3,j=>{const x=31+j*61;return b(x,30,52,82,j<=k?ice:night,4,ink,2)+(j===2&&k===2?star([x+26,70],18):txt(x+26,77,j<=k?'空':'？',37,j<=k?ink:paper))+
       txt(x+26,134,['初选','又开','余门'][j],56)}),
    '1 奖 2 空','已知空门 '+Math.min(k+1,2)+' 扇',k?'奖品在余门':'还有两扇',k===2?'换门得奖':'继续排除',
    k?'首次选空，主持人又开另一扇空门，奖品只能在余下的门后。':'题目明确已知第一次选中空门，先排除它。'
  ],'在已经知道两扇都是空门的条件下，换到唯一余门必定获奖。');
  inspect('math.random-observation-clock','乙出现两段，要怎样合并？','每格是一秒的起点。选择画面，数它占用的时间格。',['甲','乙','丙'],k=>{
    const a=rangeN(18).map(i=>i<6?0:i<9?1:i<14?2:1),m=a.filter(j=>j===k).length;
    return [a.map((j,i)=>tap(0,j,tile(20+i%9*22,33+Math.floor(i/9)*37,22,34,'甲乙丙'[j],j===k?tints[k]:ice))).join('')+
      txt(118,127,'从左到右 · 上排接下排',180,muted,12),'共 18 秒',k===1?'3＋4＝7 秒':m+' 秒',m+'/18',fraction(m,18),
      k===1?'两段乙都是有效时刻，合并后有 7 个起点，比另两个画面都多。':'画面'+'甲乙丙'[k]+'有 '+m+' 个起点，机会是 '+m+'/18。'];
  },'甲 6 秒、乙 7 秒、丙 5 秒。乙最可能出现。');
  inspect('math.paired-spinner-subdivision','两次独立转动，怎样只取先红后白？','把每圈分成四个等角区。每行记录第一次，每列记录第二次。',['先红','后白','两者都要'],k=>{
    const a=['红1','红2','红3','白'];
    return [mosaic(a,a,(i,j)=>{
      const ok=[i<3,j===3,i<3&&j===3][k];
      return [ok?'✓':'·',ok?tints[k]:ice];
    }), '等可能 16 格',['3 行','1 列','3 行交 1 列'][k],['12 格','4 格','3 格'][k],['3/4','1/4','3/16'][k],
      '270° 占 3 份，90° 占 1 份。'+(k===2?'先红后白只有 3 格，顺序不能互换。':'先检查一个条件，再取交叉格。')];
  },'第一次红色且第二次白色，概率 3/4×1/4＝3/16。');
  inspect('math.repeated-label-tie-allocation','两个 1 是否要分开计？','将两张 1 分别标为 1a、1b，行是甲、列是乙。放回后每次仍有三张。',['同为 1','同为 2','全部同分'],k=>{
    const a=['1a','1b','2'];
    return [mosaic(a,a,(i,j)=>{
      const u=i===2?2:1,q=j===2?2:1,ok=u===q&&(k===2||u===k+1);
      return [u+'·'+q,ok?tints[u-1]:ice];
    }), '共 9 格',k===0?'2 × 2':k===1?'1 × 1':'4 ＋ 1',[4,1,5][k]+' 格',[4,1,5][k]+'/9',
      k===1?'两人都抽到 2，只有一个格。':'同为 1 有四个有序格，虽然分数一样，实物卡不同。'];
  },'5 个格子同分，总概率为 5/9。');
  const pairList=n=>rangeN(n).flatMap(i=>rangeN(n-i-1,i+1).map(j=>[i,j]));
  const matches=(n,active,markPoints='',opts={})=>{
    const {coords=regular(n,centre,45),rim=false,h=8,labels=true,on=null}=opts;
    return (rim?disk(45):'')+pairList(n).map(([u,v])=>[u,v,active(u,v)]).sort((a,b)=>a[2]-b[2]).map(([u,v,k])=>
      k===-1?'':seg(coords[u],coords[v],[smoke,blue,ochre,teal][k],k?2.3:1.4)).join('')+
      coords.map(([x,y],i)=>{
        const g=d(x,y,h,labels?night:teal,paper,1)+(labels?txt(x,y+4,markPoints[i]||(i+1),1.75*h,paper,12):'');
        return on?tap(0,on(i),g):g;
      }).join('');
  };
  const n2=n=>n*(n-1)/2;
  movable('math.count-round-robin-games-by-removing-double-counts','七队比赛，谁是自己的对手？','点选一支队，观察与这支队伍相连的线段。',1,1,7,1,v=>[
    matches(7,(i,j)=>[i,j].includes(v-1)?3:-1,'',{on:i=>i+1}),
    '第 '+v+' 队','共有 7 队','排除自己','6 个对手','第 '+v+' 队与其余六队各赛一场，不能与自己比赛。'
  ],'7−1＝6，每队有 6 支不同的对手。','号','选中队伍');
  movable('math.model-unordered-pair-counts-as-a-quadratic-in-the-number-of-participants','每两人提交一份记录，怎样去掉重数？','调整总人数 n。每条线只代表一份共同提交的记录。',5,2,9,1,v=>[
    matches(v,(i,j)=>i===0?2:1),
    'n ＝ '+v,'每人 '+(v-1)+' 份','逐人计 '+v*(v-1),'实际 '+n2(v)+' 份','金色线是 1 号参与的记录。按每个人分别统计，一条线会被两个端点各数一次。'
  ],'n 人每人涉及 n−1 份记录，实际共有 n(n−1)/2 份。','人','人数');
  const sumPairs=(id,names,a)=>movable(id,'三个和相加，为什么要除以二？','依次加入三条已知等式。相同颜色代表同一个字母，最后按列数出现次数。',1,1,3,1,v=>{
    const u=names.split(''),n=sum(a.slice(0,v)),count=j=>rangeN(v).filter(i=>i===j||(i+1)%3===j).length;
    return [r(3,i=>r(3,j=>tile(24+j*43,23+i*29,42,28,[i,(i+1)%3].includes(j)?u[j]:'',i<v&&[i,(i+1)%3].includes(j)?tints[j]:ice))+
      txt(184,42+i*29,'＝'+a[i],51,i<v?ink:muted))+r(3,j=>txt(45+j*43,131,count(j)+' 次',42,ink,12)),
      '已加 '+v+' 行','右边之和 '+n,v===3?'各出现 2 次':'按颜色归并',v===3?'总和 '+n/2:'继续加入',
      v===3?'每个字母都出现两次，所以 '+u.join('＋')+'＝'+n+'÷2＝'+n/2+'。':'将右边相加，再观察左边每个字母已经出现几次。'];
  },'两倍的总和为 '+a.join('＋')+'＝'+sum(a)+'，三数和为 '+sum(a)/2+'。','行','加入');
  sumPairs('math.solve-three-pairwise-totals-by-counting-each-twice','abc',[11,15,14]);sumPairs('math.bnu-eight-upper-pairs','xyz',[13,17,20]);
  inspect('math.bnu-seven-upper-digit','同一数字不能连续用两次','十位在行，个位在列。先展开所有位置，再去掉重复用数的格子。',['全部','重复数字','许可组合'],k=>{
    const a=[2,4,7];
    return [mosaic(a,a,(i,j)=>[k===2&&i===j?'×':a[i]*10+a[j],k===0?ice:i===j?rose:k===2?mint:ice],{key:'十 个'}),
      '十位 3 种',k?'个位余 2 种':'个位 3 候选',k?'去掉 3 格':'候选 9 格',k===2?'剩下 6 个':'检查对角线',
      k===2?'24 与 42 等交换位置会改变数值，应分别保留。':'22、44、77 都重复使用了一个数字，必须排除。'];
  },'十位有 3 种，个位余下 2 种，合计 3×2＝6 个。');
  movable('math.join-each-dot-pair-once','三点之间，把线段一条条连起来','先从甲连到另外两点，最后只补还没连过的一条。',0,0,3,1,v=>[
    matches(3,(i,j)=>{const n=i+j;return n>v?-1:n===v?2:1},'甲乙丙',{coords:[[118,30],[38,123],[199,123]],h:12}),
    '不重复的线段','已经画 '+v+' 条',v?['','甲乙','甲丙','乙丙'][v]:'还没连',v===3?'已全部连接':'再连下一条',
    v===3?'三个点之间只需三条不同的线段。倒过来连接仍是原来的线。':'只在两个不同的点之间连线，每一对只连一次。'
  ],'从甲画 2 条，乙和丙之间补 1 条，共 3 条。','条','已连线段');
  movable('math.pep3a-join-dots','增加一个点要补几条连线？','依次放入甲、乙、丙。蓝线保留，金线是新加入的线段。',1,1,3,1,v=>{
    const P=[[38,113],[196,113],[118,33]];
    return [matches(v,(i,j)=>j===v-1?2:1,'甲乙丙',{coords:P.slice(0,v),h:12}),
      '已有 '+v+' 点','原有 '+n2(v-1)+' 条','新增 '+(v-1)+' 条','合计 '+n2(v)+' 条','新点只和已有的 '+(v-1)+' 个点各连一次。'];
  },'第一点不连线，第二点添 1 条，第三点添 2 条，共 3 条。','个','点数');
  movable('math.list-distinct-angles-from-labelled-rays-that-share-one-vertex','三条射线之间能找到几个角？','从三条射线中选两条作角的边。逐个点亮，包括跨越中间射线的角。',1,1,3,1,v=>{
    const O=[43,117],a=[-85,-48,5],pairs=[[0,1],[1,2],[0,2]],P=a.map(z=>polar(O,80,z)),[m,n]=pairs[v-1];
    return [arcPath(O,49,a[m],a[n],sky,0,true)+arcPath(O,49,a[m],a[n],blue,2.5)+a.map((z,i)=>arrow(O,P[i],i===m||i===n?ink:smoke)+
      txt(...addV(polar(O,94,z),[0,4]),'甲乙丙'[i],28)).join('')+mark(O,ink),
      '共同端点','选'+'甲乙丙'[m]+'与'+'甲乙丙'[n],'第 '+v+' 个角',v===3?'跨过中间射线':'相邻两条','以'+'甲乙丙'[m]+'和'+'甲乙丙'[n]+'为边围成一个角。'+(v===3?'中间还有一条射线不影响这个大角。':'继续检查另外的搭配。')];
  },'甲乙、乙丙、甲丙三对边，共组成 3 个角。','个','第几个角');
  const roundRobin=(id,n)=>movable(id,n+' 支队伍要打几场单循环赛？','每条线是一场。依次轮到各队时，只添加双方还没有登记过的比赛。',1,1,n-1,1,v=>{
    const values=rangeN(v).map(i=>n-1-i);
    return [matches(n,(i,j)=>i>=v?-1:i===v-1?2:1,'甲乙丙丁戊',{h:10}),
      '轮到'+'甲乙丙丁戊'[v-1]+'队','新添 '+(n-v)+' 场',values.join('＋'),'共 '+sum(values)+' 场','已经和排在前面的队伍登记过比赛，只需再和后面的 '+(n-v)+' 支队伍各赛一场。'];
  },'每条线只连一对队伍。'+n+'×'+(n-1)+'÷2＝'+n2(n)+'（场）。','队','已检查');
  roundRobin('math.count-matches-in-a-single-round-robin',4);roundRobin('math.pep6a-fixtures',5);
  movable('math.count-unordered-point-pairs-by-adding-the-new-segments','第五个点只会带来哪些新线段？','蓝色表示四点之间原有的线段，给第五点逐条补线。',0,0,4,1,v=>[
    matches(5,(i,j)=>j<4?1:i<v?2:-1),
    '原有 6 条','新增 '+v+' 条','共 '+(v+6)+' 条','还可补 '+(4-v)+' 条','第 5 点连到 '+v+' 个旧点。四点之间原来就有的 6 条不能计入新增数量。'
  ],'每个旧点只贡献一条新线，新增 4 条。','条','新增连线');
  movable('math.bnu-seven-upper-artwork','圆周四点，边和对角线都算吗？','沿 A、B、C 的次序，把和后面各点之间的线段补齐。',1,1,3,1,v=>[
    matches(4,(i,j)=>i>=v?-1:i+1===v?2:1,'ABCD',{rim:true}),
    '从 '+'ABC'[v-1]+' 补线','新增 '+(4-v)+' 条','累计 '+(6-n2(4-v))+' 条','直线段才计入','同一条弦从两端都能数到，新一轮只连尚未处理的点。圆弧不算线段。'
  ],'线段共 3＋2＋1＝6 条，包括两条对角线。','个','已处理起点');
  movable('math.count-distinct-line-crossings-by-checking-parallelism-and-concurrence','第五条直线会增加几个交点？','逐条加入直线。图中任意两条不平行，同一点不会通过三条。金色为本轮新增交点。',2,1,5,1,v=>{
    const P=regular(5,[118,80],54,-90),lines=rangeN(v).map(i=>[P[i],P[(i+2)%5]]);
    return [lines.map(([A,B],i)=>seg(mix(A,B,-.072),mix(A,B,1.072),i===v-1?teal:blue,1.8)).join('')+
      pairList(v).map(([i,j])=>mark(intersection(...lines[i],...lines[j]),j===v-1?orange:ink,4.2)).join(''),
      '已有 '+v+' 条线','本次新增 '+(v-1),'累计 '+n2(v)+' 个','每对相交一次','显示的是直线的一部分。第 '+v+' 条与前 '+(v-1)+' 条各交于一个不同的点。'];
  },'新增交点依次为 1、2、3、4 个，总数为 10。','条','直线');
  movable('math.count-triangles-from-two-point-rows-by-excluding-collinear-triples','从两行点里列出三角形','上排先固定一对，依次更换下排顶点。拖动查看全部 9 种。',1,1,9,1,v=>{
    const P=rangeN(6).map(i=>[47+i%3*71,i<3?45:111]),[a,q]=pairList(3)[Math.floor((v-1)/3)],u=3+(v-1)%3;
    return [l(23,45,214,45,smoke)+l(23,111,214,111,smoke)+polygon([P[a],P[q],P[u]],mint,teal)+
      P.map((t,i)=>named(t,'ABCDEF'[i],0,i<3?-18:18)).join(''),
      '上排 '+'ABC'[a]+'ABC'[q],'下排 '+'ABCDEF'[u],'第 '+v+' 种','3 对 × 3 点','交换上排两点的书写顺序不会产生新三角形。下排可独立选 D、E 或 F。'];
  },'先列出 AB、AC、BC，再分别搭配下排任意一点，共有 9 种。','种','组合');
  const chooseTriangle=(id,title,task,letters,why)=>inspect(id,title,task,[letters[0]+letters[1]+letters[2],letters[0]+letters[2]+letters[3],letters[0]+letters[1]+letters[3],letters.slice(1)],k=>{
    const P=[[99,34],[39,117],[117,117],[201,117]],pick=[[0,1,2],[0,2,3],[0,1,3],[1,2,3]][k];
    return [polygon([P[0],P[1],P[3]],ice,muted)+seg(P[0],P[2],muted,1.6)+
      (k===3?seg(P[1],P[3],ochre,4):polygon(pick.map(i=>P[i]),'#83d8c688',teal))+
      P.map((u,i)=>named(u,letters[i],0,i?17:-12)).join(''),
      '选 '+pick.map(i=>letters[i]).join(''),k===3?'共线':'不共线',k===3?'没有面积':k===2?'整个大三角形':'一个小三角形',k===3?'不计入':'计入',
      k===3?'三个底边点共线，不能围成三角形。':'选择顶点与底边上的两个点，可形成三角形。'+(k===2?'内部有一条线，整个三角形依然要算。':'')];
  },why);
  chooseTriangle('math.triangle-shared-apex-count','大三角形里的三个三角形','D 是 BC 的内点。检查四组顶点能否围成三角形。','ABDC','ABD、ADC、ABC 都要计入。B、D、C 共线，共有 3 个三角形。');
  chooseTriangle('math.noncollinear-triangle-from-row','共线的三点应该排除哪一组？','A、B、C 共线，D 不在这条直线上。切换顶点组合。','DABC','只有 ABC 被排除，其他三个组合各形成一个三角形。');
  inspect('math.compare-win-shares-when-a-tied-round-is-replayed','平局后重抽会偏向哪方？','八张卡片等可能抽到。观察平局卡和能直接决定胜负的卡。',['全部','平局重来','决定胜负'],k=>[
    numberGrid(['甲','甲','乙','乙','平','平','平','平'],4,(_,i)=>i>=4?k===2?ice:sun:k===1?ice:i<2?mint:sky),
    '每轮 8 张','甲 2 · 乙 2','平局 4 张',k===2?'甲乙各一半':'每轮条件相同',k===1?'平局时放回并独立重抽，两边的直接胜出机会仍相同。':'排除必须重抽的结果后，两方各有 2 张胜卡。'
  ],'每轮都是同样的规则。比较决定胜负的 4 张卡，双方获胜概率都是 1/2。');
  const twoBoxes=(id,title,goal,total,distinct,proof)=>movable(id,title,goal,1,0,total,1,v=>{
    const z=total-v,small=Math.min(v,z),big=Math.max(v,z),ok=!!(v&&z);
    return [r(2,i=>{const x=24+100*i,n=i?z:v;
      return b(x,38,91,67,distinct?i?sky:rose:ice,8,distinct?i?blue:red:muted,1.5)+
        r(n,k=>bead(x+21+k%3*24,58+Math.floor(k/3)*26,9,gold))+txt(x+45,128,n+' 颗',67);
    }),distinct?'分到两盘':'两个相同盒子',v+' ＋ '+z+' ＝ '+total,
    distinct?ok?'两盘都有':'空盘不允许':'归为 '+big+' 和 '+small,distinct?ok?v===4?'漏记':'已有':'排除':v===z?'两边一样多':'可交换',
    distinct?ok?v===4?'原记录没有红盘 4 颗这一行，蓝盘要有 2 颗。':'红盘 '+v+' 颗，蓝盘 '+z+' 颗。原表已有。':'题目要求两盘都有珠子。':'两盒相同，左右交换后仍是 '+big+' 与 '+small+' 这一种分法。'];
  },proof,'颗',distinct?'红盘':'左盒');
  twoBoxes('math.enumerate-all-two-part-splits-of-a-fixed-small-total-by-moving-one-item-at-a-time','红蓝盘的记录漏掉哪一行？','共 6 颗，红盘已记 1、2、3、5。移动一颗到另一盘，检查每个可能。',6,true,'红盘可从 1 到 5 颗，唯一漏记的是红盘 4 颗、蓝盘 2 颗。');
  twoBoxes('math.unlabeled-box-allocations','盒子互换算新放法吗？','两个盒子相同，允许空盒。调整左盒球数，比较互换前后。',4,false,'按较多的一盒放 4、3、2 颗依次列出，共 3 种。');
  inspect('math.list-possible-totals-when-choosing-two-of-three-distinct-boxes','两个不同整盒能凑到八枚吗？','点击两盒的组合，数已取的枚数。灰色盒未选。',['甲乙','甲丙','乙丙'],k=>{
    const pair=pairList(3)[k],a=pair.map(i=>i+2);
    return [r(3,i=>{const x=31+i*61;return b(x,36,54,69,pair.includes(i)?tints[i]:ice,6)+
      r(i+2,j=>bead(x+16+22*(j%2),59+24*Math.floor(j/2),9,pair.includes(i)?shades[i]:smoke))+
      txt(x+26,127,'甲乙丙'[i]+'盒',50)}),'两个不同盒',a.join('＋'),sum(a)+' 枚','与 8 差 '+(8-sum(a))+' 枚','这一对共 '+sum(a)+' 枚，不能把同一盒取两次。'];
  },'两两相加只有 5、6、7，凑不出 8。');
  inspect('math.build-each-two-part-choice-by-matching-every-item-of-one-list-with-every-item-of-the-other','两种边框和三种图案能做几种贴纸？','点选边框行，再把两行放在一起。',['圆框','方框','两种边框'],k=>[
    r(6,i=>{const j=Math.floor(i/3),m=i%3,x=58+60*m,y=48+60*j,c=(k===2||k===j)?shades[m]:smoke;
      return tap(0,j,(j?sq(x-23,y-23,46,ice,c,2):d(x,y,23,ice,c,2))+
        (m===0?star([x,y],12,c):m===1?polygon(regular(3,[x,y],14),c,c):d(x,y,10,c)));}),
    k===2?'2 种边框':'1 种边框','每框配 3 图',k===2?'2 × 3':'1 × 3',k===2?'6 种':'3 种','固定一种边框后可以配上全部 3 种图案。两行的边框不同，不会重复。'
  ],'2×3＝6 种。');
  inspect('math.combine-two-whole-container-sizes-for-an-exact-total','哪种包装能恰好放 22 块？','大盒每盒 6 块，小盒每盒 4 块。依次装满检查。',['1 大 4 小','2 大 3 小','3 大 2 小'],k=>{
    const n=k+1,m=4-k,t=n*6+m*4;
    return [r(5,i=>{const x=21+40*i,big=i<n;
      return b(x,big?33:54,36,big?70:49,big?sky:mint,5)+
        r(big?6:4,j=>sq(x+4+j%2*15,84-20*Math.floor(j/2),13,big?blue:teal,paper))+
        txt(x+18,124,big?6:4,32);
    }),'目标 22 块','大盒 '+n*6+' 块','小盒 '+m*4+' 块',t+' 块','6×'+n+'＋4×'+m+'＝'+t+'，'+(t===22?'正好装完。':'若全装满，比题目给的多 '+(t-22)+' 块。')];
  },'1 个大盒加 4 个小盒恰好 6＋16＝22 块。',1);
  inspect('math.pep3a-either','只搭一班，应该加还是乘？','选择陆路或水路，再查看所有直达路线。',['车','船','全部直达'],k=>[
    r(5,i=>{const y=29+24*i,c=k===2||k===+(i>2)?i<3?blue:teal:smoke;
      return tap(0,+(i>2),wire([[43,77],[82,y],[153,y],[193,77]],c,2.4)+
        tile(92,y-11,51,22,i<3?'车 '+(i+1):'船 '+(i-2),ice,c===smoke?muted:ink,12))})+
      mark([43,77],ink,5)+mark([193,77],ink,5),
    '只选一班','直达车 3 班','直达船 2 班',[3,2,5][k]+' 种','每条路线都能单独到达公园，不用先搭车再乘船。'
  ],'两类可直接相加，3＋2＝5 种。');
  const outfit=(id,title,goal,n,wet,why)=>inspect(id,title,goal,wet?['都能穿','一件湿了','看减少的']:['上衣一','上衣二','全部'],k=>{
    const draw=r(2*n,i=>{
      const j=+(i>=n),m=i%n,x=119+(m-(n-1)/2)*47,y=46+62*j;
      const active=wet?(!k||j===k-1):(k===2||k===j),shirt=active?[blue,teal][j]:smoke,bottom=active?shades[m]:smoke;
      return b(x-21,y-26,42,54,active?ice:paper,5)+
        at(x,y,p('M-8-22L-4-22Q0-16 4-22H8L17-14L11-9L8-12V-2H-8V-12L-11-9L-17-14Z',shirt)+p('M-10 2H10L13 23H3L0 11L-3 23H-13Z',bottom))+
        (wet&&k===1&&j===1?l(x-18,y-22,x+18,y+21,red,1.6):'');
    });
    return [draw,wet?'一件配 3 条':'一件配 4 条','原来 '+2*n+' 套',wet&&k?'剩 '+n+' 套':'共 2 件上衣',wet?(k?'少 '+n+' 套':'先数全表'):'选中 '+(k===2?2*n:n)+' 套',
      wet?'一件上衣对应整整一行。不能穿时，和这一件搭配的三套全部去掉。':'固定一件上衣后可逐一搭配 4 条不同的短裤。'];
  },why);
  outfit('math.pep3a-pair-list','上衣与短裤的搭配表','切换上衣，逐列更换短裤。',4,false,'每件上衣配 4 条短裤，2×4＝8 种。');
  outfit('math.clothing-pairs-filter','湿了一件上衣少了几套？','两行代表两件上衣，三列分别代表三条裤子。',3,true,'6 套中去掉一行 3 套，少了 3 套。');
  movable('math.bnu-three-upper-route-product','从村口经亭子到河岸','拖动检查每一条完整路线。每选定一条前段路，可以再选两种后段路。',1,1,6,1,v=>{
    const a=Math.floor((v-1)/2),q=(v-1)%2;
    return [r(3,i=>wire([[29,80],[73,35+45*i],[117,80]],i===a?blue:smoke,i===a?4:2))+
      r(2,i=>wire([[117,80],[164,41+78*i],[207,80]],i===q?teal:smoke,i===q?4:2))+
      [29,117,207].map((x,j)=>mark([x,80],ink,4)+txt(x,j===1?57:106,['村口','亭子','河岸'][j],40,ink,12)).join(''),
      '路线 '+v,'前段 '+(a+1)+' 号','后段 '+(q+1)+' 号','3 × 2 种','当前取前段第 '+(a+1)+' 条路，再接后段第 '+(q+1)+' 条路。交换任一段就得到另一条完整路线。'];
  },'前段 3 种，后段 2 种，每种前段都能配两条后段，共 6 种。','条','路线编号');
  movable('math.list-two-type-combinations-with-a-fixed-total-and-one-change-per-row','鸡兔总数不变，下一行填什么？','拖动兔数，每步把一只鸡换成一只兔，看脚数怎样增加。',1,0,5,1,v=>{
    const a=rangeN(6).map(n=>[5-n,n,10+2*n]);
    return [ledger([['鸡数','兔数','脚数'],...a],(i,j)=>j===v+1?mint:null,{click:true}),
      '共 5 只','鸡 '+(5-v)+' 只','兔 '+v+' 只','脚 '+(10+2*v)+' 只','鸡有 2 只脚，兔有 4 只脚。以兔换鸡，每步总脚数增加 2 只。当前行（'+a[v].join('，')+'）。'];
  },'兔数从 1 增到 2，鸡数从 4 减到 3，脚数从 12 增到 14，下一行是（3，2，14）。','只','兔数');
  movable('math.enumerate-three-dish-sets-once-before-testing-menu-constraints','四道菜里选三道，最小编号能是 2 吗？','试着排除一道菜，剩下的三道按从小到大的顺序放好。',3,1,4,1,v=>{
    const a=rangeN(4,1).filter(n=>n!==v);
    return [r(4,i=>tap(0,i+1,d(47+i*48,57,21,v===i+1?ice:mint,v===i+1?smoke:teal,1.7)+txt(47+i*48,62,i+1,35)))+
      txt(119,113,'保留 '+a.join('、'),179),'排除 '+v+' 号','最小 '+a[0]+' 号','同组不看顺序',v===1?'符合':'不符合','当前三道菜最小编号为 '+a[0]+'。只有不选 1 号时才可能以 2 号开头。'];
  },'最小为 2 时只能选 2、3、4，一共 1 套。','号','排除');
  inspect('math.maximize-a-number-while-controlling-how-many-zeros-are-read','从最高位开始，比出最大五位数','查看各候选数的位次和读法。最高位相同就继续比下一位。',['86402','86420','86240','84620'],k=>{
    const a=['86402','86420','86240','84620'][k],i=[...a].findIndex((v,j)=>v!=='86420'[j]);
    return [ledger([['万','千','百','十','个'],[...a],[...'86420']],(u,j)=>j&&u===i?sun:j&&u===4?mint:null),
      '上排候选','下排降序排列',i<0?'各位相同':'先比'+place(4-i),k===0?'读出零':'末尾零不读',
      ['八万六千四百零二，中间的零要读。','八万六千四百二十，把大数字依次放在高位，零恰在末尾。','八万六千二百四十，百位 2 比 4 小。','八万四千六百二十，千位 4 比 6 小。'][k]];
  },'降序排列为 86420，末尾零不读，且没有更大的排列。');
  movable('math.test-a-candidate-count-by-dividing-the-unassigned-total-exactly','余下的车轮怎样凑成四轮车？','总共 26 轮，固定 2 辆三轮车。调整四轮车数量。',4,1,6,1,v=>{
    const m=6+4*v;
    return [r(2,i=>r(3,j=>d(38+j*16+i*87,39,7,blue)))+
      r(v,i=>r(4,j=>d(36+i%3*61+j*13.5,76+29*Math.floor(i/3),5.8,teal)))+
      txt(118,132,'每组同色圆点表示一辆车的轮子',194,ink,12),
      '三轮车 6 轮','四轮车 '+4*v+' 轮','总数 '+m+' 轮',m===26?'正好':m>26?'超 '+(m-26)+' 轮':'差 '+(26-m)+' 轮','分给两辆三轮车后还剩 26−6＝20 轮，当前四轮车要用 '+4*v+' 轮。'];
  },'（26−2×3）÷4＝5（辆）。','辆','四轮车');
  movable('math.bound-the-shorter-enumeration-by-reserving-one-of-the-other-kind','五支装最多要试到几盒？','保留至少一盒 3 支装。增加 5 支装盒数，看剩余能否分成整盒。',1,1,6,1,v=>{
    const q=28-5*v;
    return [ledger([['5支盒','用去','剩余'],...rangeN(6,1).map(n=>[n,5*n,n===6?'超 2':28-5*n])],(i,j)=>j===v?v===6?rose:mint:null,{click:true,offset:1}),
      '共 28 支',v+' 盒用 '+v*5+' 支',q<0?'已超过总数':'还剩 '+q+' 支',q<3?'不可行':q%3?'不能装尽':q/3+' 盒 3 支装',
      q<3?'已无法保留一盒 3 支装。':q%3?'余量不能被 3 整除，本次无法恰好装完，但仍要继续试。':'本行能装完，不代表已经达到试验上限。先为 3 支装留出至少 3 支。'];
  },'五支装至多占 28−3＝25 支，最多试到第 5 盒，此时另有一盒 3 支装。','盒','5 支装');
  movable('math.distinguish-shifter-combinations-from-distinct-tooth-ratios','哪些齿轮组合让后轮转得一样多？','前轮每踏一圈，链条经过前轮的齿数。轮径相同且忽略打滑，比较后齿轮圈数。',2,1,4,1,v=>{
    const a=v<=2?36:48,q=v%2?12:16,s=a/q;
    const gear=(x,y,n,c)=>{const h=n*.94;return r(n,i=>seg(polar([x,y],h-1,i*360/n),polar([x,y],h+2,i*360/n),c,2))+
       d(x,y,h-1,ice,c,1.7)+txt(x,y+4,n,h*1.65,c,14)};
    return [gear(77,73,a,blue)+gear(175,73,q,teal)+note(77,138,'前齿轮')+note(175,138,'后齿轮'),
      a+' 配 '+q,a+' ÷ '+q,'后轮 '+s+' 圈',s===3?'相同的 3 圈':'不同于 3 圈','每踏一圈，链条带动后齿轮经过 '+a+' 齿，故后齿轮转 '+s+' 圈。比较相同轮径下的理论路程。'];
  },'36÷12＝48÷16＝3，这两种配对路程相同。','组','配对编号');
  const pigeon=(id,title,body,groups,limit,names,last,tone,proof)=>movable(id,title,body,groups*limit-1,1,groups*limit+1,1,v=>{
    const largest=Math.ceil(v/groups),N=groups*limit,extra=v>N;
    const art=groups>5?r(groups,j=>{
      const x=26+j%4*47,y=23+37*Math.floor(j/4);
      return tile(x,y,46,36,(j+1)+'月',j<v?j===0&&extra?sun:mint:ice)+
        (j===0&&extra?d(x+40,y+6,4,ochre):'');
    }):r(groups,j=>{
      const m=Math.floor(v/groups)+(j<v%groups?1:0),pitch=196/groups,x=119+pitch*(j-(groups-1)*.5);
      return b(x-pitch*.46,24,pitch*.92,91,ice,6)+
        r(m,i=>bead(x,105-16*i,7,i===limit?gold:tone[j]))+txt(x,134,names[j],pitch-2,ink,12);
    })+dashedLine(22,97-16*(limit-1),215,97-16*(limit-1),ochre);
    return [art,'尽量均分','每组最多 '+limit,'合计最多 '+N,extra?'超过上限':'还没有超限',
      extra?last:'把 '+v+' 个尽量分散，当前每组不超过 '+largest+' 个。要证明超过 '+limit+'，需要比 '+N+' 个再多一个。'];
  },proof,'个','已分配总数');
  pigeon('math.find-the-first-draw-for-a-given-count-of-one-colour','三种颜色，怎样保证三颗同色？','各色备有 10 颗。模拟不放回取珠时尽量让同色数量接近。',3,2,['红珠','蓝珠','黄珠'],'前 6 颗可以每色 2 颗，第 7 颗不论哪一色，都至少有 3 颗同色。金色点示意超出 2 颗的那一个。',[red,blue,gold],'每色 2 颗可取 6 颗且未达到 3 颗同色。最少取 7 颗。');
  pigeon('math.adjust-a-guaranteed-threshold-when-different-groups-have-different-limits','两种颜色中至少两球同色','红、蓝各有 4 个，先让两色尽量分散。',2,1,['红球','蓝球'],'第 3 个球只能是红或蓝，必与前两个中的一个同色。',[red,blue],'2 个球可以一红一蓝，3 个球才保证至少 2 个同色。');
  pigeon('math.prove-a-guaranteed-occupancy-from-the-most-even-possible-allocation','十七张照片放进四个文件夹','试给每夹最多放 4 张，再加入第 17 张。',4,4,['甲夹','乙夹','丙夹','丁夹'],'4 个夹每夹至多 4 张，只能放下 16 张。17 张必使至少一个夹达到 5 张。',shades,'能保证存在一夹至少 5 张，不能保证每夹都有 5 张。');
  pigeon('math.pep6a-pigeon-limit','十枚棋子怎样分才最均匀？','每盒先只摆 3 枚，再把棋子增到 10 枚。',3,3,['甲盒','乙盒','丙盒'],'10 枚棋子分为 4、3、3，既说明至少有一盒达到 4 枚，也说明不能保证达到 5 枚。',shades,'3×3＝9 放不下 10 枚，而 4、3、3 可以，能保证的最大数是 4。');
  pigeon('math.pep6a-pigeon-classes','十三次生日能分在不同月份吗？','每个月先安排一人，再分配到第 13 人。金点表示同月多一人。',12,1,[],'12 个月只有 12 个单人位置。第 13 人必须与至少一位同月，图中 1 月只是一个例子。',[],'至少两人同月出生。图示 2、1、…、1 也说明不能保证三人同月。');
  const reach=(id,title,q,names,focus,miss,why)=>inspect(id,title,q+' 图中用两个示例群体表示覆盖范围，人数不代表实测比例。',['单一来源','扩大来源','对照两组'],k=>{
    const art=names.map((name,j)=>{const y=26+56*j;
      return tile(20,y,84,43,name,j===0?sky:mint)+r(5,i=>{const x=118+i*22,active=k===0?j===0:k===1?[1,3].includes(i):true;
        return d(x,y+14,5,active?shades[j]:smoke)+b(x-7,y+21,14,15,active?shades[j]:smoke,5)});
    }).join('');
    return [art,'示例分组',k===0?'只覆盖一处':k===1?'两组均可入选':'比较覆盖面',k===0?'选择有偏':'扩大名单','核对目标人群',
      k===0?focus:k===1?'先让两组都进入抽取范围，再按研究目标选取。':miss];
  },why);
  reach('math.sample-representativeness','了解全校运动习惯，校队能代表全校吗？','调查目标为全校学生。',['校队成员','非校队成员'],'只访问校队，非校队成员完全没有入选机会。','校队的运动习惯可能与其他同学不同。','过多代表校队成员，可能高估运动积极程度。');
  reach('math.bnu-seven-upper-f-location','在图书馆能遇到哪些社区居民？','只在图书馆借阅处发问。',['常到借阅处','从不到馆'],'经常到借阅处的人更容易遇到调查。','从不去的人也属于社区，单一地点会遗漏这组人。','经常到馆借书者更容易入选，因此不能直接代表全社区。');
  reach('math.bnu-seven-upper-f-coverage','五百人能弥补名单遗漏吗？','校车名单中抽取 500 人，想推断全校到校方式。',['校车乘客','非乘客'],'500 人都从校车名单里选，非乘客不在名单中。','即使把名单上的人全问一遍，也缺少从不坐校车者。','名单没有覆盖全校，样本数量大也不能自动纠正遗漏。');
  reach('math.bnu-seven-upper-f-fans-bias','合唱社团里的回答能代表全校吗？','估计全校喜欢合唱的比例。',['社团成员','其他学生'],'入社通常与爱好有关，喜欢合唱的同学更容易入选。','社团外同样有人喜欢或不喜欢合唱，应覆盖这部分。','只访问社团成员，样本中喜欢者可能偏多。');
  const allPeople=(id,title,q,n,conditions,summary,proof)=>inspect(id,title,q,conditions,k=>{
    const m=[1,Math.floor(n/2),n][k];
    return [ballRow(n,n===34?7:6,i=>i<m?teal:smoke,{rad:7,pitch:19}),
      '名单 '+n+' 人','已核对 '+m+' 人','未核对 '+(n-m)+' 人',n===m?'逐人覆盖':'仍有遗漏',summary[k]];
  },proof);
  movable('math.choose-census-or-sample-by-cost-risk-and-purpose','活动名单还差几个人没核对？','本班 34 人，每一个人的分组都要准确。切换已核人数。',5,1,34,1,v=>[
    ballRow(34,7,i=>i<v?teal:smoke,{rad:9,pitch:22,hit:i=>i+1}),
    '全班 34 人','核对 '+v+' 人','还差 '+(34-v)+' 人',v===34?'已核全':'未核全',v===34?'逐人核对覆盖名单中每个人。':'其余 '+(34-v)+' 人的分组没有核对，不能替他们确认无误。'
  ],'目标是确认每位同学的分组，应全面核对 34 人。','人','已核对');
  allPeople('math.bnu-seven-upper-f-full-count','班级里每个人都调查过了吗？','用 24 人示例班演示调查范围。目标只限这个班。',24,['只问一人','抽一半','逐人调查'],
    ['只能直接得知一人。','只调查了这个班的一部分。','研究对象就是这个班，班内每个人都调查，属于普查。'],'按题意，该班全部同学都已调查，是普查。');
  allPeople('math.survey-missing-person','一份演出服订单怎样确保每人有尺码？','用示例班检查，绿色表示已逐个确认尺码。',24,['只问班长','抽一半','逐个确认'],
    ['一个人的尺码无法替代他人。','即使能估计全班尺码分布，未确认的人还缺少个人信息。','逐个确认，才能把尺码与每个人对应起来。'],'每人的订制信息都需要单独确认，宜逐人收集。');
  const evidenceGrid=(id,title,q,head,list,why,opts={})=>{
    const {weights=[1,1.3],start=0}=opts;
    inspect(id,title,q+' 点击表格中的一行核对。',list.map(a=>a[0]),k=>{
      const [tag,row,main,details,focus,text]=list[k];
      return [ledger([head,...list.map(a=>a[1])],(i,j)=>j===k+1?tints[k]:null,{weights,click:true}),main,tag,details,focus,text];
    },why,start);
  };
  evidenceGrid('math.survey-define-population-observation-unit-and-target-window','总体由哪些条件共同限定？','目标是本周本校初一学生每天放学后的通勤时间。',['时间','研究对象'],[
    ['目标记录',['本周','本校初一'],'放学后','每日通勤时间','三个条件一致','收集本周本校初一学生每天放学后的通勤记录，与目标吻合。'],
    ['家长',['今天','经过校门家长'],'人群改变','也非整周','不对应','经过校门的家长不属于初一学生这一总体。'],
    ['历年记录',['过去一年','全部年级'],'时间过宽','人群也过宽','不对应','一年与本周不同，全校各年级也超出了目标。']
  ],'同时符合本周、本校初一、每天放学后通勤时间三个条件。',{start:1});
  inspect('math.simple-random-sample-draw-distinct-ids-from-full-frame','怎样抽到六个不同的学生？','36 人用 1 至 36 号表示。展示一轮示例结果与不同入选机制。',['只编前排','举手优先','全班抽签'],k=>{
    const draws=[[1,2,3,4,5,6],[2,9,13,21,24,28],[4,8,32,1,29,12]][k];
    return [numberGrid(rangeN(36,1),6,i=>draws.includes(i)?mint:k===0?smoke:ice),
      '示例抽 6 人',k===0?'名单不完整':k===1?'自愿优先':'36 人都编号',k===2?'混匀不放回':'选择受限',k===2?'每号最多一次':'机会难相同',
      ['只给前排编号，其他人没有入选机会。','先举手的人更易入选，体现的是主动程度。','给全班每人一个编号，充分混合后抽一个留在外面，直到取出 6 个不同的编号。'][k]];
  },'全体学生编号，随机无放回抽取 6 个。亮格只是一组可能的结果。');
  movable('math.survey-proportional-allocation-and-random-selection-within-groups','二十个名额按年级人数怎么分？','每个格代表 1 个抽样名额。上方比例带代表 120 与 80 人。',10,0,20,1,v=>[
    splitBar(23,24,192,28,[120,80],[sky,mint],['七年级 120','八年级 80'])+
    grid(23,76,19.2,10,2,(x,y,i)=>sq(x,y,19.2,i<v?blue:teal,paper)),
    '七年级 '+v+' 人','八年级 '+(20-v)+' 人','七 '+pct(v,120,2),'八 '+pct(20-v,80,2),
    v===12?'两个年级各抽了本年级的 10%，符合人数比例。':'比较两个年级各自被抽到的比例，调整到相同。'
  ],'总抽样比例 20/200＝10%，七年级抽 12 人，八年级抽 8 人。','人','七年级');
  const recovered=(id,n,m,group)=>movable(id,group+'的有效回收率','发出 '+n+' 份，题中收回有效 '+m+' 份。改变有效数，检查分母是否随之改变。',m,n/2,n,n===30?1:3,v=>[
    grid(n===30?34:36,n===30?31:24,n===30?29:11.8,n===30?6:15,n===30?5:8,(x,y,i)=>sq(x,y,n===30?23:10,i<v?teal:ice,paper)),
    '发出 '+n+' 份','有效 '+v+' 份',v+' ÷ '+n,pct(v,n,2),'灰色格仍在发出的问卷总数内，分母固定为 '+n+'，有效回收率是 '+pct(v,n,2)+'。'
  ],'有效份数除以发出份数，'+m+'÷'+n+'＝80%。','份','有效回收');
  recovered('math.survey-track-response-rates-and-follow-up-undercovered-groups',30,24,'甲班');recovered('math.bnu-seven-upper-f-report-limit',120,96,'住户问卷');
  const inferTotal=(id,title,q,n,a,N,name,unit)=>movable(id,title,q+' 改变样本中符合条件的数量，比较推算结果。',a,a-5,Math.min(a+5,n),1,v=>{
    const ratio=N/n;
    return [r(ratio,i=>splitBar(28,23+110*i/ratio,180,104/ratio,[v,n-v],i===0?[blue,smoke]:[teal,ice])),
      '样本 '+v+'/'+n,'占 '+pct(v,n,2),'总体 '+N+unit,'估计 '+v*ratio+unit,
      '第一条代表样本，其余条按相同比例示意。总体相当于 '+ratio+' 份样本，粗估'+name+'约 '+v*ratio+unit+'。'];
  },'用样本比例估计总体比例，'+N+'×'+a+'/'+n+'＝'+a*(N/n)+unit+'，属于估计。',unit,'样本中的'+name);
  inferTotal('math.survey-estimate-population-count-with-sample-proportion','从 60 人推估全校步行人数','样本 15 人步行，全校 720 人。',60,15,720,'步行者','人');
  inferTotal('math.estimate-batch-from-sample-yield','随机样本的优等率怎样放大？','800 个球随机抽取 50 个，其中 46 个优等品。',50,46,800,'优等品','个');
  inspect('math.resolve-a-single-response-count-mismatch-before-using-a-sample-share','样本容量和图中人数对得上吗？','原资料写样本容量 150，四类各为 50、45、38、47 人。假设每人恰选一项。',['逐类核对','看合计','看差额'],k=>[
    (k?bars([150,180],['题面','四类合计'],{max:200,paint:i=>shades[i]}):bars([50,45,38,47],['一','二','科普','四'],{max:60,paint:i=>i===2?ochre:teal})).g,
    '科普 38 人','题面 150 人',k?'合计 180 人':'先把四项相加',k===2?'相差 30 人':'核对分母',
    k===2?'两种总数不能同时成立。没有证据认定哪边出错，先核对原始样本及汇总表。':'把四项人数相加后再与题中样本容量比对，暂不计算科普类份额。'
  ],'50＋45＋38＋47＝180，与 150 矛盾，不能直接指定分母。');
  inspect('math.distinguish-simple-random-selection-from-guaranteed-balance-in-one-realized-sample','四张恰好同班就不随机吗？','示例两班各 8 张不同编号。假设两班全部卡先混匀，模拟两种可出现的结果。',['四张同班','两班都有','看原名单'],k=>{
    const pick=k===0?[0,1,4,7]:k===1?[1,7,12,15]:rangeN(16);
    return [numberGrid(rangeN(16).map(i=>(i<8?'甲':'乙')+(i%8+1)),4,(_,i)=>pick.includes(i)?i<8?sky:mint:ice),
      '示例抽取','一人一张','无放回',k===0?'同班可出现':k===1?'跨班可出现':'两班都在',
      '随机性看抽取程序。'+(k===0?'同班有四张或更多卡，即可能恰好抽到同班。单次结果的班级覆盖仍有限。':'抽到不同班也不能代替对混匀和取卡过程的核查。')];
  },'不能仅从一次结果否定随机抽取。');
  inspect('math.require-an-eligible-comparison-record-before-asking-a-relative-survey-item','第一次观影怎样回答前后比较？','切换观众经历，分开本次评分和前后比较。',['首次来','有过上次'],k=>[
    ledger([['问题','处理'],['本次评价','保留'],['前后比较',k?'可比较':'跳过']],(i,j)=>j===1||j===2&&k?mint:j===2?sun:null),
    k?'有两次经历':'只有本次','本次可评分',k?'有比较依据':'缺少上次经历',k?'均可回答':'跳过比较',k?'若有可比的上次经历，可回答两题。':'没有上次经历，不可代选“差不多”，但仍可评价这一次。'
  ],'先问有无比较经历，没有就跳过比较题，保留对本次的评价。');
  movable('math.bnu-five-upper-leaf-sample','三片落叶的平均面积在哪里？','把三片叶子的方格估计值画成等宽柱。拖动横线，找多出与不足相等的位置。',22,18,28,1,v=>{
    const a=[18,26,28],{g,Y,s}=bars(a,[18,26,28],{max:32,top:31,values:false,paint:i=>shades[i]}),diff=72-3*v;
    return [g+dashedLine(50,Y(v),213,Y(v),ink,2)+pointer([214,Y(v)],s),
      '共约 72 cm²','试均值 '+v,'三份 '+3*v+' cm²',diff?'相差 '+Math.abs(diff):'总面积相等',
      diff?'把每片面积都看作 '+v+' 平方厘米，三片合计比原来'+(diff>0?'少':'多')+Math.abs(diff)+' 平方厘米。':'三片都看作 24 平方厘米，三份仍是 72 平方厘米。'];
  },'（18＋26＋28）÷3＝24，平均每片约 24 平方厘米。',' cm²','每片');
  inspect('math.distinguish-sample-size-from-representativeness','调查午休，能只问一个地点吗？','三行是三个示例年级，每点表示一名学生。切换抽取范围，实心点为示例样本。',['单一地点','同一个班','按年级比例'],k=>{
    const a=[8,12,16],m=[[1,3,5],[0,9,0],[2,3,4]][k];
    return [a.map((n,j)=>r(n,i=>d(28+i*12,39+39*j,5,i<m[j]?shades[j]:ice,shades[j],.8))).join(''),
      '年级示意',a.join('、')+' 人','抽 '+m.join('、')+' 人',k===2?'各抽 1/4':'覆盖有偏',
      k===2?'示例按人数分配名额，各年级都从完整名单内随机抽取。':k?'反复问同一个班会遗漏其他年级。':'在操场或图书馆询问，学生能否入选受午休地点影响。'];
  },'按年级人数比例分配样本，再从每个年级的名单中随机抽取。');
  const totalSeries=(id,title,q,names,values,unit,why,all=null)=>movable(id,title,q,1,1,values.length,1,v=>{
    const n=sum(values.slice(0,v));
    return [bars(values,names,{selected:i=>i<v,max:Math.ceil(maxOf(values)*1.1)}).g,
      '已看 '+v+' 类',names[v-1]+' '+values[v-1]+unit,'合计 '+n+unit,all===null?'分类无重叠':'还有 '+(all-n)+unit,
      '当前累计 '+values.slice(0,v).join('＋')+'＝'+n+unit+'。'+(all===null?'每票只计一次。':v===values.length?'剩余就是其他类。':'其余还包括尚未计入的类别。')];
  },why,'类','累计');
  totalSeries('math.bnu-seven-upper-f-poll-base','每人一票，共有多少人？','每人限一票，所列都为有效票。按选项逐个累加。',['甲','乙','丙','丁'],[240,180,95,85],'票','240＋180＋95＋85＝600 票，投票者共 600 人。');
  totalSeries('math.bnu-seven-upper-f-one-choice','“其他”一栏能从总数找回吗？','36 人各选一项，逐个计入四类已知记录。',['一','二','三','四'],[8,6,5,10],'人','36−（8＋6＋5＋10）＝7 人归入其他类。',36);
  inspect('math.bnu-seven-upper-f-cost','灯泡寿命调查怎样保留待售品？','用虚拟样品示意调查范围，亮色为保留的货品。',['只看编号','全部调查','随机抽样'],k=>{
    const selected=[2,9,17,19];
    return [grid(38,30,28,6,4,(x,y,i)=>{
      const used=k===1||k===2&&selected.includes(i);
      return d(x,y,10,used?smoke:sun,used?grey:ochre,1.2)+b(x-5,y+8,10,6,muted,1);
    }),'示例 24 个',k===0?'未取样':k===1?'全取 24 个':'抽取 4 个','保留 '+[24,0,20][k]+' 个',k===2?'可估计':'不合目标',
      ['编号和包装不含实际寿命记录。','全部调查到失效，就没有可供销售的灯泡。','只随机抽取一部分作为样本，估计整批寿命，保留其余产品。示意数量不规定所需样本量。'][k]];
  },'采用随机抽样调查，避免消耗全部待售品。');
  movable('math.bnu-seven-upper-f-classes','十二个班每班抽五人','依次计入各班样本。每个小框代表一个班，实心点只表示入样者。',4,1,12,1,v=>[
    r(12,i=>{const x=20+i%4*50,y=25+Math.floor(i/4)*35;
      return tap(0,i+1,b(x,y,47,32,i<v?sky:ice,5)+r(5,j=>d(x+7+j*8,y+16,3.4,i<v?blue:smoke)));}),
    v+' 个班','每班 45 人','每班抽 5 人','样本 '+5*v+' 人','第 '+v+' 个班计入后，样本为 '+v+'×5＝'+5*v+' 人。'
  ],'样本由每班抽出的 5 人组成，12×5＝60 人。','班','累计班数');
  inspect('math.audit-equal-draw-chances-when-list-rows-repeat-a-person','每张签等机会，每个人也一样吗？','只展示两人的三张签，不假设箱中没有其他人。',['按签数','按人归并','每人一签'],k=>[
    k?bars([k===2?1:2,1],['小安','小禾'],{max:2,paint:i=>shades[i]}).g:
      ['小安','小安','小禾'].map((s,i)=>slips(34+i*59,50,i,i<2?sky:mint,s,50,63)).join(''),
    k===2?'对照方案':'题中规则',k===2?'小安 1 张':'小安 2 张','小禾 1 张',k===2?'机会相同':'机会比 2∶1',
    k===2?'如果改为每人一张，参与多项活动的人不再多占机会。':'每张签被抽中的机会相同，小安的签数是小禾的两倍，个人机会也是两倍。'
  ],'按报名次数发签，小安 2 张、小禾 1 张，所以为 2 倍。');
  inspect('math.choose-samples-to-build-a-function-value-table','选取横坐标怎样覆盖函数两侧？','y＝2＋x²，范围 −2≤x≤2。下方比较三组候选点，边界外的红点只标出横坐标。',['两侧与中点','0 到 4','左侧为主'],k=>{
    const a=[[-2,-1,0,1,2],[0,1,2,3,4],[-3,-2,-1,-.5,0]][k],X=v=>108+24*v,Y=v=>111-13*v;
    return [b(X(-2),22,96,89,mint,1)+arrow([23,111],[218,111],muted)+arrow([108,111],[108,17],muted)+
      wire(rangeN(41).map(i=>i/10-2).map(x=>[X(x),Y(2+x*x)]),blue,2)+
      a.map(u=>mark([X(u),Math.abs(u)<=2?Y(u*u+2):111],Math.abs(u)<=2?teal:red,4.4)).join('')+
      [-3,-2,0,2,4].map(v=>txt(X(v),131,v,22)).join(''),
      '−2 至 2','选取 5 个点','越界 '+a.filter(x=>Math.abs(x)>2).length+' 个',k===0?'覆盖两侧':'缺少一侧',
      ['−2、−1、0、1、2 包含两端、中点和中间两侧，可以看到左右变化。','3 和 4 超出范围，负半段也没有取点。','−3 超出范围，正半段没有取点。'][k]];
  },'取 −2、−1、0、1、2。',1);
  evidenceGrid('math.write-an-auditable-optimization-result-with-a-defined-feasible-set-and-an-independent-check','“最佳包法”有哪些必要的复算条件？','想让另一组复算，检查记录中有哪些信息。',['提供','可复算性'],[
    ['只给结果',['最终数字','不能还原'],'目标未知','约束未知','不能复算','一个最终数值没有说明在优化什么量。'],
    ['只给标题',['标题作者','不能建模'],'无尺寸','无单位','不能复算','标题与作者不能代替可比较的尺寸和条件。'],
    ['完整条件',['目标和约束','再给尺寸单位'],'说明目标','核对可行性','可据此复算','写出要最小化或最大化的量、允许的包法、尺寸与单位，另一组才能按同一条件重算。']
  ],'应先列目标量、可行约束、尺寸及计量单位。');
  movable('math.allow-repeat-labels-when-simulating-a-within-batch-collision','一轮出现两次 4，命中算几次？','按照给定顺序揭开四个编号。任意相同的一对即可让本轮命中。',1,1,4,1,v=>{
    const a=[4,2,4,7];
    return [a.map((n,i)=>tap(0,i+1,tile(26+47*i,47,44,58,i<v?n:'？',i<v?v>=3&&n===4?sun:sky:ice))).join('')+
      (v>=3?wire([[48,108],[48,123],[142,123],[142,108]],ochre,2):''),
      '第 1 轮','已看 '+v+' 个',v>=3?'两次出现 4':'还没有重复',v>=3?'本轮命中 1 次':'继续查看',
      v>=3?'第 1 与第 3 个编号相同，记本轮命中，保留本轮全部原记录。':'仍在同一轮，逐个与之前的编号对照。'];
  },'完整记录保留 [4，2，4，7]，这轮只有一个命中标志。','个','已揭开');
  const marksEstimate=(id,title,q,M,N,m,lo,hi,step,unit,why)=>movable(id,title,q+' 改变样本中带标记的数量，观察估计总量。',m,lo,hi,step,v=>{
    const total=M*N/v;
    return [pie([v,N-v],0,[119,73],48,[teal,ice])+txt(119,139,'绿色为样本中的标记',190,ink,12),
      '已标记 '+M+unit,'样本 '+v+'/'+N,'比例 '+pct(v,N,2),'约 '+fmt(total,0)+unit,
      '假设充分混匀且标记完整，样本中的标记比例可近似代表全体。估计总数＝'+M+'÷('+v+'/'+N+')，约 '+fmt(total,0)+unit+'。'];
  },why,unit,'样本标记');
  marksEstimate('math.stratified-mark-recovery','120 个标记占总量的多大比例？','模型件有 120 件被标记，放回混匀，随机抽 500 件观察到 30 个标记。',120,500,30,10,60,5,'件','30/500＝0.06，估计 120÷0.06＝2000 件。');
  marksEstimate('math.mark-remix-resample-estimate-closed-population-count','从放回后抽到的标记估计豆子总量','36 颗带标记。放回混匀，抽 20 颗有 5 颗带标记。',36,20,5,1,12,1,'颗','5/20＝1/4，36 颗约为全盒的四分之一，估计 144 颗。');
  inspect('math.diagnose-marked-sample-bias-in-display','只取最上层，会把总量估高还是估低？','示例有 20 颗，5 颗标记集中在上层。比较整盒与只看上层的标记比例。',['看全盒','只看上层'],k=>[
    grid(35,33,33,5,4,(x,y,i)=>d(x,y,12,i<5?teal:k?ice:smoke,i<5?ink:grey,1)),
    '示例 5 个标记',k?'上层 5 个':'全盒 20 个',k?'比例 100%':'比例 25%',k?'会估成 5 个':'实际 20 个',
    k?'用 5 除以过高的样本比例 100%，只估到 5。':'实际标记比例是 5/20＝25%，只从最上层取样会破坏代表性。'
  ],'同一个标记总数除以偏高的样本标记比例，会把总体估得偏小。');
  inspect('math.draw-two-variable-points-while-preserving-each-observed-pair','气温和用量必须成对取数','点击两个观测日。横轴为气温，纵轴为饮水点用量。',['第一天','第二天'],k=>{
    const a=[18,22],u=[24,30],x=55+128*k,y=103-66*k;
    return [arrow([37,116],[219,116])+arrow([37,116],[37,21])+txt(211,133,'℃',26)+txt(24,22,'升',19)+
      r(2,j=>tap(0,j,d(55+128*j,103-66*j,6,j===k?teal:smoke)))+
      dashedLine(x,116,x,y)+dashedLine(37,y,x,y)+txt(24,y+4,u[k],20,ink,12)+txt(x,133,a[k],31),
      k?'第二天':'第一天','气温 '+a[k]+' ℃','用量 '+u[k]+' 升','('+a[k]+', '+u[k]+')','横坐标在前，纵坐标在后，使用同一天的数据。图示坐标轴只截取观测附近的范围。'];
  },'第一天应画（18，24）。',1);
  const scatter=(line,outlier)=>{const pts=[[46,104],[61,87],[77,94],[95,70],[112,67],[126,73],[148,55],[166,41],[186,38],[202,outlier?106:47]];
    return arrow([29,122],[218,122],muted)+arrow([29,122],[29,19],muted)+
      (line===1?l(39,110,211,23,teal,2.3):line===2?l(39,29,211,110,red,2.3):line===3?wire(pts,muted,1.4):'')+
      pts.map((P,i)=>mark(P,outlier&&i===9?orange:blue,4.3)).join('');};
  inspect('math.draw-trend-line-through-overall-pattern-not-every-dot','一个异常点能扭转整体方向吗？','用示例点云比较三种画法。右下橙点需要单独核查。',['通过偏低点','逐点相连','贴近多数'],k=>[
    scatter([2,3,1][k],true),'示例散点',k===0?'只顾异常点':k===1?'逐点起伏':'总体向右上','保留原始点',k===2?'概括趋势':'不能概括',
    ['向右下的线只顾了一个点，大多数点却向右上分布。','点之间没有给出连续过程，逐点连线会把局部波动当作变化规律。','向右上且贴近多数点的线能概括主要方向；异常点保留待查。'][k]
  ],'选靠近多数点、总体向右上的趋势线。');
  inspect('math.trend-point-pattern-describes-association-not-cause','同向变化能支持哪种结论？','示例横向为气温，纵向为用水量。区分总体趋势和个人信息。',['示例点','看趋势','查个体'],k=>[
    scatter(k===1?1:0,false),'观测范围内','横轴 气温','纵轴 总用量',k===2?'无个人记录':'总体同向',
    ['同温度附近的用量也会有波动。','气温较高时总用量大致较高，能描述关联。','图中没有每个人的用量，也没有改变温度的对照试验。'][k]
  ],'仅能支持所观察范围内总体同向变化，不能确定因果或每人的固定增量。');
  movable('math.read-a-paired-scatterplot-when-lower-time-means-faster','相同跑程，看谁用时短','拖动计时线到第 92 秒及第 105 秒，查看完成情况。色条表示时间，不代表位置。',85,80,110,1,v=>[
    [92,105].map((n,i)=>{const y=48+i*58;return txt(118,y-9,n+' 秒 · '+(v>=n?'已完成':'还未完成'),182)+meter(29,y,180,n,110,shades[i])}).join('')+
      l(29+v*180/110,47,29+v*180/110,69,ink,2.6)+l(29+v*180/110,105,29+v*180/110,127,ink,2.6),
    v+' 秒','同样跑程','相差 13 秒',v<92?'均未完成':v<105?'仅第一条完成':'都已完成','先完成的记录用时 92 秒，少用 105−92＝13 秒。'
  ],'跑程相同，用时 92 秒的一条更快。','秒','计时');
  inspect('math.compare-observed-associations-within-matched-conditions','只把跑程调成相同就够了吗？','切换原记录与两种对照设计。路线图仅表示条件，不表示实际坡度。',['原条件','都平地','都坡道'],k=>[
    r(2,j=>{const y=62+59*j,h=k===2||!k&&j?33:0;return note(34,y,'甲乙'[j])+l(63,y-7,195,y-7-h,shades[j],3.3)+
      mark([63,y-7],ink)+mark([195,y-7-h],ink)}),
    '跑程相同',k===2?'甲坡道':'甲平地',k===1?'乙平地':'乙坡道',k?'路线条件一致':'路线条件不同',
    k?'这是建议的对照条件，还需在同样路线上收集数据，才能再比较。':'两组所走路线不同，不能把计时差异全归给另一指标。'
  ],'先检查在相同路线条件下是否仍有类似关系。');
  inspect('math.line-chart-short-prediction-validate-with-new-observation','第五周的点为什么用虚线连接？','四周阅读登记数为 12、15、18、21。比较实测增量与延续增量的预测。',['只看实测','延续增量'],k=>{
    const {g,X,Y}=plot([12,15,18,21,24],[1,2,3,4,5],{min:9,max:27,join:false,marks:false});
    const P=rangeN(5).map(i=>[X(i),Y(12+3*i)]);
    return [g+wire(P.slice(0,4),blue,2.5)+r(4,i=>mark(P[i],blue,4))+(k?dashed(P[3],P[4],ochre,2.5)+d(...P[4],5,paper,ochre,2):''),
      '每周增加 3 条','第 4 周 21 条',k?'21＋3＝24':'第五周待估',k?'预计 24 条':'有 4 次实测',k?'虚线表示假设固定增量继续成立，下一周估计 24 条。':'比较相邻周，三次增加量都是 3。'];
  },'按同样趋势延续，预计 21＋3＝24 条，不能写成已实测。');
  inspect('math.estimate-from-trend-line-and-mark-prediction-range','要读趋势线还是实测点？','横坐标固定为 6。示意线上读数约为 14，附近有 13 与 16 两个实测值。',['实测低点','实测高点','趋势线'],k=>{
    const values=[13,16,14],coords=[[113,93],[126,39],[120,75]];
    return [arrow([45,117],[211,117],muted)+arrow([45,117],[45,23],muted)+l(57,110,202,29.44,teal,2.3)+dashedLine(120,117,120,75)+
      r(2,j=>mark(coords[j],blue,4.3))+d(...coords[k],7,'none',ochre,2)+dashedLine(45,coords[k][1],...coords[k])+
      txt(27,coords[k][1]+5,values[k],32)+txt(120,135,6,32),'横坐标 6 附近',k===2?'趋势线上':'实测散点',values[k],k===2?'趋势估计':'一条观测',
      k===2?'先找横坐标 6，沿竖线到趋势线，再向左读纵坐标。':'实测点可以偏离趋势线，不能把单个实测值当成趋势估计。'];
  },'趋势线在 6 处给出约 14。');
  inspect('math.bnu-seven-upper-f-observed','同一图上的点都已经发生了吗？','图表编制于 2022 年，沿时间轴检查连续的十年区间。',['前十年','后十年'],k=>[
    l(46,76,118,76,k?grey:blue,4)+l(118,76,190,76,k?ochre:grey,4,'5 4')+
      r(3,i=>mark([46+i*72,76],i===2?ochre:blue,6)+txt(46+i*72,47,2012+i*10,58)+txt(46+i*72,113,i===2?'预测':'实测',58)),
    '十年区间',k?'2022 至 2032':'2012 至 2022',k?'含预测点':'均为实测',k?'不能计作实绩':'可求记录增量',
    k?'2032 的数值为预测，不可代替实测。':'已记录增量取 2022 年实测减 2012 年实测。'
  ],'用前两个实测点。');
  const choiceRecord=(id,title,q,header,choices,why)=>evidenceGrid(id,title,q,header,choices.map(([key,a,c,h,v])=>[key,[a,c],h,a,c,v]),why);
  choiceRecord('math.collect-data-select-method-match-question','想了解课间游戏喜好，怎样收集？','目标是同学最近最喜欢的课间游戏。',['记录','对象'],[
    ['量身高','身高','同学','身体数据','身高没有记录个人喜欢哪种游戏。'],
    ['同题询问','游戏选择','每位同学','可逐人比较','给每人同一时间范围、同样的问法，逐人登记选择并汇总。'],
    ['看校门','校门大小','场地','环境数据','场地尺寸不能代替同学自己的选择。']
  ],'用相同的问题询问同学并记录选择。');
  inspect('math.pep6a-sport-query','两份跳绳记录可以直接比吗？','先检查时长，再查是否按同一标准记有效次数。',['时长不同','判定不同','都统一'],k=>[
    ledger([['记录','时长','计数'],['甲','1 分','有效'],['乙',k?'1 分':'2 分',k===1?'全部':'有效']],(i,j)=>j&&i?(i===1&&!k||i===2&&k===1)?warm:mint:null),
    '记录条件',k?'时长相同':'时长不同',k===1?'判定不同':'判定相同',k===2?'可直接比较':'先统一',
    ['一分钟与两分钟记录的总次数不可直接相比。','全部次数可能包括无效次数，和只记有效的标准不同。','两人都按同一标准记录一分钟的有效次数，可以直接比较。'][k]
  ],'采用相同计时长度与有效次数判定标准。');
  choiceRecord('math.survey-neutral-question-and-specified-reference-window','怎样把课外阅读时间问清楚？','核对提问是否中立、单一，并规定时间和单位。',['问法','记录值'],[
    ['暗示门槛','至少 3 小时吧','是或否','有诱导','暗示应该达到 3 小时，且不能直接读出总时长。'],
    ['过去 7 天','总时长约多少','分钟','时段单位明确','过去 7 天，你用于阅读课外书的总时间约为多少分钟？只询问一个量。'],
    ['喜好和时间','喜欢且读很久','是或否','混合两件事','阅读爱好和时长不能用一个是非回答分别度量。']
  ],'选规定过去 7 天、用分钟记录课外阅读总时长的中立问题。');
  const minuteTabs=['两端都收','两端都漏','左闭右开'];
  add('math.survey-response-interval-options-no-overlap-no-gaps','恰好 20 或 40 分钟应进哪一档？','拖动分钟数，再切换分档规则。每个非负数都应只在一档内。',[R('阅读',0,60,20,' 分钟',5),C('分档',minuteTabs,0)],(v,k)=>{
    const a=[v<20||k===0&&v===20,(v>20||k!==1&&v===20)&&(v<40||k===0&&v===40),v>40||k!==1&&v===40],n=a.filter(Boolean).length;
    const labels=[['0≤m≤20','20≤m≤40','m≥40'],['0≤m＜20','20＜m＜40','m＞40'],['0≤m＜20','20≤m＜40','m≥40']][k];
    return pairResult(v+' 分钟',minuteTabs[k],'落入 '+n+' 档',n===1?'本值唯一':n?'重叠':'遗漏',
      labels.map((s,i)=>tile(35,28+36*i,169,34,s,a[i]?mint:ice)).join(''),
      n===1?'这个值只在一档。还要特别核对 20 和 40。':n?'端点同时出现在两档。':'没有一档接纳这个端点。',
      '0≤m＜20，20≤m＜40，m≥40 各档不重不漏。',rail(0,v,0,60));
  });
  choiceRecord('math.design-repeat-measurements-of-one-object-with-comparable-trial-conditions','一次水量能代表通常水平吗？','目标是同一开度下通常一分钟的流出量。',['时长','次数'],[
    ['一次读数','1 分钟','仅一次','缺少重复','一条记录不足以显示同条件下的波动。'],
    ['不同时间','1 分或 2 分','各一次','时长不同','两段读数对应不同持续时间，不能直接比较总水量。'],
    ['统一条件','每次 1 分钟','多次记录','可观察波动','在相同开度和起始水位下记录多次一分钟水量，比较通常水平和波动。']
  ],'统一开度、起始水位、时长并保留重复记录。');
  inspect('math.design-separate-comparable-measures-for-reading-preference-and-quantity','阅读爱好和阅读量各用哪一列？','两组的同一指标要用相同口径，比较三份调查设计。',['只记页数','两组不同题','两列都记'],k=>[
    ledger([['组别','最爱类别','阅读页数'],['甲组',k?'统一选项':'—',k===1?'—':'7 天'],['乙组',k===2?'统一选项':'—',k===1?'一学期':'7 天']],(i,j,z)=>i&&j?z==='—'?rose:mint:null,{weights:[1,1.5,1.4]}),
    '两项信息',k===2?'爱好可比较':'爱好缺记录',k===1?'阅读量异口径':'7 天页数',k===2?'两列齐全':'不能兼顾',
    ['页数不能推出最喜爱的类别。','两组答的是不同问题，无法直接比较。','都问最爱书类，并都记录过去 7 天读了多少页。'][k]
  ],'记录相同类别选项和过去 7 天页数，分别回答两项。');
  choiceRecord('math.bnu-seven-upper-f-data-route','五周的借书变化要什么记录？','一条合用的序列需要对应时间与借阅量。',['指标','记录方式'],[
    ['书架','宽度','按书架','设施数据','书架宽度没有按周的借出量。'],['图书','颜色','按种类','外观信息','图书颜色不能表示借阅活动。'],['借阅','借出册数','每周一次','五次周记录','按最近五周的顺序记录五个借阅册数，才能逐周比较。']
  ],'先收集最近五周逐周的借书册数。');
  choiceRecord('math.bnu-seven-upper-f-method','上周借出册数，先查哪份资料？','图书馆有完整的借阅记录。',['资料','内容'],[
    ['当日盘点','现有藏书','库存量','时间不同','今日在架数量无法直接给出上周每天借出量。'],['问喜好','阅读兴趣','个人意见','指标不同','喜欢哪些书不能反映逐日借出多少册。'],['借阅记录','日期','借出册数','直接对应','按借出日期筛选上周，再按日汇总册数。']
  ],'查询上周的借阅记录，按天统计借出册数。');
  movable('math.bnu-seven-upper-f-question-design','运动天数为什么会选中两栏？','将周内运动天数从 0 调到 7。每档两端都包含在内。',1,0,7,1,v=>{
    const a=[v<=2,v>=2&&v<=4,v>=5],n=a.filter(Boolean).length;
    return [['0～2 天','2～4 天','5～7 天'].map((s,i)=>tile(42,25+36*i,154,34,s,a[i]?warm:ice)).join(''),v+' 天','选中 '+n+' 项',n>1?'有重复':'这个值唯一',n>1?'同属两档':'试别的天数',n>1?'第一档以 2 结束，第二档也从 2 开始，所以 2 同时入选。':'当前只落入一档，继续查各个端点。'];
  },'2 天同时落在 0 至 2 天和 2 至 4 天中。','天','运动');
  inspect('math.normalize-repeat-attempts-to-a-common-observation-rule','跳两次后要保留哪一个数？','按题中规则只记录较远值。切换查看原始记录和汇总。',['两次记录','汇总'],k=>[
    bars([132,140],['第一次','第二次'],{max:160,paint:i=>k&&!i?smoke:shades[i]}).g,
    '单位 cm','相差 8 cm','140 ＞ 132',k?'保留 140':'比较最大值',
    k?'140 cm 是较远一次，用它作为甲的汇总成绩。':'规则要求保留最大值，两次都要先记录再比较。'
  ],'甲的汇总是 140 cm，无须求和或取平均。');
  // Small pictographs use an identical counting order for tap and keyboard.
  const flagIcon=(x,y,c=red)=>l(x-9,y-13,x-9,y+14,ink,1.7)+p('M'+(x-8)+' '+(y-13)+' l20 6 -20 8Z',c);
  const duck=(x,y,c=gold)=>at(x,y,ellipse(0,5,11,7,c,ink)+d(5,-3,6,c,ink,1)+d(6,-4,1.5,ink)+polygon([[11,-5],[16,-2],[11,0]],orange,ink,.8));
  const bloom=(x,y,c=red)=>r(6,j=>d(...polar([x,y],7,j*60),5,c))+d(x,y,5,gold);
  const icons=[
    (x,y)=>at(x,y,ellipse(-2,0,12,8,pool,blue)+polygon([[8,0],[16,-8],[16,8]],pool,blue)+d(-6,-2,1.7,ink)),
    (x,y)=>b(x-2,y,4,15,ochre)+d(x,y-5,13,teal),
    (x,y)=>polygon([[x-16,y+4],[x+16,y+4],[x+9,y+13],[x-8,y+13]],blue,ink,1)+polygon([[x,y+2],[x,y-16],[x+12,y+2]],warm,ochre,1.1),
    bloom
  ];
  movable('math.one-to-one-count','一位小朋友坐一个座位','按次序坐好，直到还剩一个空座。',2,0,5,1,v=>[
    grid(53,51,60,3,2,(x,y,i)=>b(x-19,y-22,38,34,i<v?mint:ice,8,muted,1.3)+
      (i<v?d(x,y-14,9,warm)+b(x-11,y-4,22,15,teal):'')+b(x-22,y+10,44,7,blue)+b(x-17,y+17,5,6,ink)+b(x+12,y+17,5,6,ink)),
    '一共 6 座',v+' 人坐好','空 '+(6-v)+' 座',v===5?'还空一座':'继续入座',v===5?'五位都坐下还有一座，座位多 1 个。':'让下一位小朋友坐到空座上。'
  ],'6 个座位与 5 个孩子一一对应后，余下一个座位。','人','已坐好');
  movable('math.count-cardinality','数到六，表示什么？','从左到右点珠子。亮起的珠子已经数过了。',1,1,6,1,v=>[
    l(25,68,213,68,muted,3)+r(6,i=>tap(0,i+1,bead(39+i*32,68,13,i<v?gold:ice)+txt(39+i*32,108,i<v?'一二三四五六'[i]:'·',27))),
    '点到第 '+v+' 粒','已经数 '+v+' 粒','还差 '+(6-v)+' 粒',v===6?'数完了':'继续向右',v===6?'最后报出的六，也表示这一组珠子的总数。':'点一粒报一个数，每粒只点一次。'
  ],'共有六粒。','粒','点到');
  movable('math.zero-as-none-and-origin','空筐里怎么记数？','把示例苹果逐个取走。回到题中没有苹果的样子。',3,0,3,1,v=>[
    polygon([[30,60],[208,60],[189,127],[49,127]],warm,ochre)+r(6,i=>l(45+i*29,61,61+i*23,126,ochre,1.1))+
      r(v,i=>d(74+i*44,51,17,red)+l(74+i*44,37,78+i*44,25,ink,2.5)+ellipse(83+i*44,31,6,3,teal)),
    '数苹果','筐里 '+v+' 个','记录 '+v,v?'还有苹果':'一个也没有',v?'图中还有 '+v+' 个。':'已经确认筐里没有苹果，记录为 0。'
  ],'0 可以表示一个也没有。','个','筐里');
  movable('math.ordinal-start-side-reference','从左数，第三张是什么？','点击任一张卡，按左边开始的次序检查。',1,1,4,1,v=>[
    icons.map((f,i)=>tap(0,i+1,b(22+49*i,38,46,58,i+1===v?sun:ice,6)+f(45+49*i,66)+txt(45+49*i,117,i+1,35))).join('')+arrow([24,130],[212,130]),
    '从左开始','第 '+v+' 张','鱼树船花'[v-1],v===3?'已找到':'再定位','鱼、树、船、花依次排列。第 '+v+' 张是'+'鱼树船花'[v-1]+'。'
  ],'从左数，第三张是船。','','第几张');
  const stepLine=(id,title,q,lo,hi,start,target,why,names=null)=>movable(id,title,q,0,0,Math.abs(target-start),1,v=>{
    const dir=Math.sign(target-start),x=n=>27+(n-lo)*184/(hi-lo),u=start+v*dir;
    return [l(23,86,215,86,ink,1.8)+r(hi-lo+1,i=>{
      const n=lo+i;
      return l(x(n),78,x(n),95,ink,1.5)+txt(x(n),115,n,Math.min(54,177/(hi-lo)),n===u?jade:ink,13);
    })+r(v,j=>{const t=start+dir*j;return p('M'+x(t)+' 73 Q'+x(t+dir*.5)+' 37 '+x(t+dir)+' 73','none',blue,2)})+
      handle([x(u),73],dir*184/(hi-lo))+'',
      '从 '+start+' 开始',dir===1?'向右':'向左','走 '+v+' 格','到 '+u,'从 '+start+' 起走 '+v+' 个间隔，'+(v?'落在 '+u+'。':'起点不算第一步。')];
  },why,'格','走了');
  stepLine('math.integer-hops-number-line','走的是格，还是刻度？','从 2 向右，每次只走一格，一直走三格。',0,6,2,5,'经过 3、4、5，共跨 3 格，到 5。');
  stepLine('math.pep1a-dot-trail','连到 6，下一站在哪？','按顺序向右再接一格。',3,9,6,7,'6 后面紧跟着 7。');
  stepLine('math.pep1a-countdown','从 10 开始倒数','沿着数线向左，走过 9、8 后再走一步。',5,10,10,7,'10、9、8 后继续减 1，下一声是 7。');
  stepLine('math.pep2b-neighbors','紧挨在 4100 前面的是谁？','向左拖动一格，观察千位、百位等数位的变化。',4098,4101,4100,4099,'相邻整数差 1，4100−1＝4099。');
  inspect('math.sh54-1b-adjacent-integers','56 的左右邻居','选择一个方向，只走一格。',['左邻','原数','右邻'],k=>[
    numberGrid([54,55,56,57,58],5,i=>i===55+k?sun:ice),
    '相邻差 1',k===1?'从 56 出发':k===0?'56−1':'56＋1',55+k,k===1?'看左右两边':'相邻整数',k===1?'56 的左边比它少 1，右边多 1。':k===0?'左边是 55。':'右边是 57。'
  ],'左邻是 55，右邻是 57。',1);
  movable('math.numeric-label-quantity-distinction','门牌里的 3 是在数人吗？','换换示例门牌，观察哪一个信息跟着数字改变。',3,1,5,1,v=>[
    b(69,27,102,105,ice,5,ink,1.6)+b(60,43,120,34,mint,5,teal,1.7)+txt(120,65,'一年级（'+v+'）班',114)+d(150,101,5,ochre),
    '一年级','第 '+v+' 班','人数未知','桌数未知','门牌上的 '+v+' 是班级编号，不能从它读出学生或课桌数量。'
  ],'一年级（3）班表示一年级的 3 班。','','班号');
  movable('math.pep1a-campus-scan','回头看到蓝旗要再算一次吗？','依次走过红、黄、蓝三面旗，再回头看同一面蓝旗。',1,1,4,1,v=>[
    r(3,i=>flagIcon(59+i*61,55,i<v?[red,gold,blue][i]:smoke))+l(30,90,207,90,muted,2)+
      (v===4?arrow([212,111],[179,111],blue):mark([59+61*(v-1),90],teal,7)),
    '看见 '+v+' 次','不同的小旗',Math.min(v,3)+' 面',v===4?'蓝旗重复':'第一次看见',v===4?'回头看见的还是第三面旗，不能多算一面。':'每经过一面新旗，数量增加 1。'
  ],'共看见 4 次，其中蓝旗看了 2 次，不同的小旗只有 3 面。','次','看见');
  movable('math.pep1a-fruit-kinds','只数玉米，不数碗','按顺序查看桌上的五样东西。',1,1,5,1,v=>[
    r(4,i=>{const x=40+36*i;return ellipse(x,63,11,23,i<v?gold:ice,ochre)+r(5,j=>l(x-7,50+6*j,x+7,50+6*j,ochre,.9))+
      (i<v?txt(x,116,i+1,30):'')})+p('M168 58H214Q192 111 168 58Z',sky,blue,1.5)+
      (v===5?txt(190,116,'略过',45,jade,13):''),
    '只数玉米','查过 '+v+' 样','共 '+Math.min(v,4)+' 根',v===5?'碗不计入':'按类计数',v===5?'碗是另一种物品，玉米个数不再增加。':'当前已经数到 '+v+' 根玉米。'
  ],'4 根玉米，碗不计入。','样','查看');
  const oneByOne=(id,title,q,n,start,draw,unit,part,why)=>movable(id,title,q,start,0,n,1,v=>[
    r(n,i=>tap(0,i+1,draw(119+(i-(n-1)/2)*184/n,74,i<v))),
    '总共 '+n+unit,'已'+part+' '+v+unit,'还差 '+(n-v)+unit,v===n?'全部完成':'逐个对应',
    '已经对应 '+v+unit+'，'+(v===n?'全部都有了。':'还要再'+part+' '+(n-v)+unit+'。')
  ],why,unit,'已'+part);
  oneByOne('math.pep1a-scattered-flock','小鸭头上的点还缺几个？','每只小鸭配一个点，开始已有 3 个点。',4,3,(x,y,on)=>duck(x,y)+(on?d(x,y-25,5,blue):''),'个','画','4−3＝1，还要画 1 个点。');
  oneByOne('math.pep1a-count-beads','五把伞要拨几颗珠？','点到哪把伞，就给前面的每把伞各配一颗珠。',5,2,(x,y,on)=>arcPath([x,y-4],15,180,360,blue,0,true)+
    l(x,y-4,x,y+12,ink,1.6)+(on?bead(x,y+35,9,gold):d(x,y+35,8,ice,smoke,1)),'颗','拨','一把伞配一颗珠，五把伞要拨五颗。');
  oneByOne('math.pep1a-marks','四朵花要再圈几朵？','已圈两朵，点击下一朵继续。',4,2,(x,y,on)=>bloom(x,y)+(on?d(x,y,19,'none',teal,2.5):''),'朵','圈','4−2＝2，还要圈两朵。');
  inspect('math.pep1a-count-back','一只上岸，水里少了几只？','让最后一只小鸭上岸，观察水中的数量。',['都在水里','一只上岸'],k=>[
    b(20,72,196,56,sky,7)+b(166,29,50,43,mint,5)+r(5,i=>duck(38+i*38,i===4&&k?54:97)),
    '原有 5 只','岸上 '+k+' 只','水中 '+(5-k)+' 只',k?'倒数一步':'从 5 开始',k?'从 5 往回数一步，水中还有 4 只。':'先只数水里的小鸭。'
  ],'5−1＝4（只）。');
  movable('math.pep1a-seahorse-rows','换到下一行，要从 1 再数吗？','上排已经数到 4，继续往下排数。',4,1,7,1,v=>[
    r(7,i=>{const x=43+i%4*49,y=i<4?48:109;
      return tap(0,i+1,at(x,y,p('M-3 8 C-15-1-9-14 0-16 Q9-17 8-10 L15-8 V-4 H6 C0 1 8 6 0 12 Q-10 19-12 8 Q-7 15-3 8Z',i<v?teal:smoke)+d(3,-11,1.7,paper))+
        txt(x+18,y+15,i<v?i+1:'',18,ink,12));}),
    '上排 4 只','下排 3 只','数到 '+v,v===5?'下排第一只':'逐只往后数',v===5?'接着上排的 4，换行报 5。':'换行后也要接着前一个数，不能从 1 重新开始。'
  ],'下排第一只在上排四只之后，接着报 5。','只','数到');
  inspect('math.pep1a-group-recount','换个方向，水母会变多吗？','左右换向，水母的位置保持不动。',['从左数','从右数'],k=>[
    r(7,i=>{const x=37+i*27;return arcPath([x,61],11,180,360,i%2?pool:grass,0,true)+
      r(3,j=>p('M'+(x-6+j*6)+' 61 q4 5 0 11 t0 10','none',teal,1.5))+txt(x,102,k?7-i:i+1,24)})+
      arrow([k?209:29,122],[k?29:209,122]),
    k?'从右边开始':'从左边开始','顺序变化','没有增减','仍然 7 只','每只只数一次，无论从左还是从右，最后都数到 7。'
  ],'水母没有移动或增减，总数仍然是 7。');
  movable('math.pep1a-side-set','从右圈起六张卡','拖动滑块，圈住最右边的几张。',3,1,9,1,v=>[
    r(9,j=>b(23+j*21.5,55,18,38,9-j<=v?mint:ice,3,smoke,1))+b(20+(9-v)*21.5,49,v*21.5+2,50,'none',8,teal,2)+
    arrow([212,119],[29,119],teal),
    '原有 9 张','圈内 '+v+' 张','圈外 '+(9-v)+' 张',v===6?'题中范围':'从右边数','右边只说明从哪一头开始，圈内的张数是 '+v+'。'
  ],'右边的 6 张都在圈内，所以圈内共 6 张。','张','圈起');
  movable('math.pep1a-circle-start','围成一圈，怎样避免重数？','从黄帽开始数，沿顺时针走一圈，遇到黄帽就停。',1,1,13,1,v=>[
    r(12,i=>{const P=orb(i*30-90,49);return d(...P,10,!i?gold:i<v?mint:ice,muted,.8)+txt(P[0],P[1]+4,i<v?i+1:'',17,ink,11)})+
      txt(118,82,v===13?'停':v,39),
    '黄帽为 1 号','报数到 '+Math.min(v,12),v===13?'又遇到黄帽':'下一位继续','共数 '+Math.min(v,12)+' 人',v===13?'黄帽已经算过，不再报 13。一共有 12 人。':'从黄帽开始，每次只数一个新朋友。'
  ],'第 12 人后又见第一人，最后一个有效数是 12。','步','查看');
  movable('math.bnu-four-upper-tally-record','两根绳的结怎样接着数？','一结表示一个盒子，先数上绳，再数下绳。',9,0,17,1,v=>[
    r(2,j=>{const y=48+j*58;return l(21,y,216,y,ochre,3)+r(9-j,i=>bead(33+21*i,y,7,i+9*j<v?warm:ice))}),
    '一结一盒','第一根 '+Math.min(9,v)+' 个','第二根 '+Math.max(v-9,0)+' 个','合计 '+v+' 个',v===17?'两根绳的结都数完，共有 17 个盒子。':'继续数没有点亮的绳结。'
  ],'9＋8＝17（个）。','结','已数');
  inspect('math.correct-a-single-calculator-entry','把误输的第二个加数重新输入','保留第一个加数 267。依次清除当前输入、重输和计算。',['误输','清当前','重输','求和'],k=>[
    b(35,24,172,112,night,9)+tile(45,34,151,37,['351','0','315','582'][k],mint,ink,19)+
    txt(121,92,['267 ＋ 351','267 ＋ …','267 ＋ 315','267 ＋ 315'][k],154,paper,15)+
    ['CE','315','＝'].map((s,j)=>tap(0,j+1,tile(45+51*j,101,49,26,s,k===j+1?warm:ice))).join(''),
    '首项 267','只清第二项',['误按 351','等待输入','确认 315','合计 582'][k],['检查','CE','重输','完成'][k],
    ['核对题中第二个数应为 315。','清除当前输入，只保留待完成的 267 加法。','重新输入 315，检查数字顺序。','267＋315＝582。'][k]
  ],'清除当前错误输入，正确加数为 315，结果 582。');
  const fieldParts=(id,title,q,parts,labels,target,notes,why)=>inspect(id,title,q+' 点选字段，查看它的起止位置与含义。',labels,v=>{
    const code=parts.join(''),a=parts.slice(0,v).join('').length,N=code.length,pitch=Math.min(36,201/N),x=119-pitch*N/2,hi=a+parts[v].length;
    return [parts.map((part,i)=>{
      const prior=parts.slice(0,i).join('').length;
      return tap(0,i,[...part].map((z,j)=>tile(x+pitch*(j+prior),44,pitch,43,z,v===i?tints[i]:ice,ink,17)).join('')+
        (i===v?l(x+pitch*prior+3,94,x+pitch*hi-3,94,teal,3):''));}).join('')+
      txt(119,127,'完整编号 '+code,192),labels[v],'第 '+(a+1)+(hi>a+1?' 至 '+hi:'')+' 位',parts[v],v===target?'要查的字段':'另一段',notes[v]];
  },why,parts.length>1&&target===0?1:0);
  fieldParts('math.structured-code-read-fields-preserve-width','馆藏号的前两位是什么？','两位区域接三位物品序号。',['04','127'],['区域','物品'],0,['区域固定两位，开头的 0 要保留。','后三位为物品序号，不能与区域混用。'],'04127 的区域字段是 04。');
  fieldParts('math.pep3a-code-slots','书架号和层号不能颠倒','两位书架号在前，两位层号在后。',['03','05'],['书架号','层号'],0,['前两位指第 3 号书架。','后两位表示该书架的第 5 层。'],'0305 表示 3 号书架的第 5 层。');
  fieldParts('math.jj4a-bn-code-read','把九位学号分成四段','从左起依次用 4、2、2、1 位。',['2026','07','18','3'],['年份','班号','班内序号','组码'],2,
    ['前四位表示年份。','07 是两位班号。','第七、八位合起来为 18。','最后一位是组码 3。'],'序号在年份、班号之后，为 18 号。');
  const codePair=(id,title,q,fields,prefix,suffix,max,why)=>movable(id,title,q+' 调节后一段，留意它占用的位数。',1,1,max,1,v=>{
    const code=String(v).padStart(2,'0'),head=prefix.split(''),parts=[...head,...code],x=119-parts.length*21;
    return [parts.map((z,i)=>tile(x+42*i,48,42,53,z,i<head.length?sky:mint,ink,20)).join('')+
      txt(x+head.length*21,127,fields[0],head.length*42)+txt(x+head.length*42+42,127,fields[1],78),
      fields[0]+' '+prefix,fields[1]+' '+code,'拼接后',prefix+code,(v<10?'后一段只有一位数，左边补 0。':'后一段正好占两位。')+(v===suffix?'这就是题中的编号。':'再调到题中的 '+suffix+'。')];
  },why,'号',fields[1]);
  codePair('math.design-fixed-width-record-identifiers-that-distinguish-all-items-within-a-room','05 室的第 3 把椅子','房号和椅号都必须是两位。',['房号','椅号'],'05',3,12,'05 接 03，完整标签为 0503。');
  codePair('math.event-id-collision','第 2 组的第 3 位','组号只占一位，顺序号需要两位。',['组号','顺序号'],'2',3,12,'一位 2 接两位 03，得到 203。');
  codePair('math.bnu-four-upper-code-prefix','橙队的 03 号怎样区分？','蓝队用 1，橙队用 2。修改的是橙队的作品号。',['队号','作品号'],'2',3,12,'橙队 03 号是 203，蓝队 03 号则是 103。');
  movable('math.verify-a-code-against-field-ranges-and-the-original-item-record','展品号四位都合规吗？','固定后两位为 20。试调前两位，核对候选 0720。',7,1,8,1,v=>{
    const part='0'+v;
    return [ledger([['字段','规定','当前'],['展区','01～06',part],['序号','01～20','20']],(i,j)=>i===2&&j?v>6&&j===1?rose:mint:null),
      part+'20','位数正确','序号合规',v>6?'展区越界':'可登记','展区 '+part+(v>6?' 超出允许的 01 至 06。':' 在 01 至 06 内。')+'两个范围都要检查。'];
  },'0720 的后两位 20 合规，前两位 07 越界，不可登记。','号','展区');
  movable('math.keep-an-assigned-student-id-stable-when-grade-level-changes','六年都不变的信息选哪一项？','同一学生从入学到六年级。批次和座位编号均为示例。',1,1,6,1,v=>[
    ledger([['阶段','批次','年级','座位'],['入学','001',1,'04'],['当前','001',v,String(2+v*2).padStart(2,'0')]],(i,j)=>j&&i?i===1?mint:v>1?sun:ice:null),
    '第 '+v+' 学年','批次未变','年级逐年变','座位可调整','学号要长期不变，适合选入学时确定的批次，另配批次内唯一序号。'
  ],'选择入学时确定的批次，年级和座位号可能变化。','年','学年');
  movable('math.jj4a-bn-code-capacity','六个班，每班四十二人，最少要几位？','固定第 6 班，试把序号从 9 调到 10，再到 42。',9,1,42,1,v=>[
    r(3,i=>tile(48+i*48,40,48,50,('6'+String(v).padStart(2,'0'))[i],i?mint:sky,ink,20))+
      txt(72,117,'班号',43)+txt(144,117,'班内序号',91),
    '班号 1～6','班号 1 位','序号 01～42','仍需 2 位序号','最大序号为 42。即使较小的号只用一位也能表示，固定格式仍要给它补到两位。'
  ],'班号 1 位，班内序号 2 位，至少 3 位。','号','班内序号');
  movable('math.bnu-four-upper-code-padding','柜号 7 怎样占三位？','只在左边补零，比较当前编号与规定长度。',0,0,2,1,v=>[
    r(3,i=>tile(48+48*i,45,48,60,i===2?7:i>=2-v?'0':'·',i===2?sky:i>=2-v?mint:ice,ink,19)),
    '固定 3 位','已用 '+(v+1)+' 位','0'.repeat(v)+'7',v===2?'宽度正确':'还缺 '+(2-v)+' 位','前面补零保持柜号 7 不变，在数字后面添零会把它变成 70 或 700。'
  ],'补两个前导零，写作 007。','个','前导零');
  inspect('math.evaluate-low-carbon-action-with-matched-baselines-and-followup','用电少了，能直接归功于节电措施吗？','前周开门 6 天，后周 4 天。切换周总量和每营业日的平均量。',['周总量','每营业日'],k=>[
    bars(k?[20,25]:[120,100],['前周','后周'],{max:k?30:130,paint:i=>shades[i]}).g,
    '单位 千瓦时',k?'120 ÷ 6＝20':'前周 120',k?'100 ÷ 4＝25':'后周 100',k?'每日多 5':'每周少 20',
    k?'按开门天数平均，后周反而较高。仍须检查其他运行条件。':'后一周少开两天，总量较少不能单独证明措施有效。'
  ],'先比较相同时长或可比营业日，再核对其他条件。');
  inspect('math.revise-a-mathematical-model-after-its-assumptions-fail','八元一本，十本的账单为何是 86？','把整单配送费放入费用模型，比较预测与账单差。',['只算书价','计整单运费'],k=>[
    r(10,i=>b(26+i*17,40,15,41,sky,2,blue,1))+b(196,40,13,41,k?warm:ice,2)+
      txt(111,110,'10 册 × 8 元',148)+txt(200,110,k?'＋6':'？',34),
    '账单 86 元','书费 80 元',k?'运费 6 元':'漏计运费','相差 '+(k?0:6)+' 元',k?'整单只加一次配送费，80＋6＝86。这一次核对相符，还要用其他订单检验。':'单价乘册数只能预测书费，未计附注所列整单运费。'
  ],'先补上漏掉的每单配送费，再核对其他订单。');
  movable('math.separate-fit-of-finite-observations-from-proof-of-a-rule','三个时刻相同，中间的值一定相同吗？','图中 0、2、4 分钟是实测，1、3 分钟只是可能的补点。调节乙表第 1 分钟的示例值。',4,2,7,1,v=>{
    const a=[3,4,5,6,7],z=[3,v,5,6,7],{g,X,Y,s}=plot([a,z],[0,1,2,3,4],{min:1,max:8,marks:false});
    return [g+r(3,i=>mark([X(2*i),Y(a[2*i])],ink,4))+mark([X(1),Y(4)],blue,5)+pointer([X(1),Y(v)],s),
      '第 1 分钟示例','甲 4','乙 '+v,v===4?'两者相同':'两者不同','改变未测时刻不会破坏给定的三条记录，所以第 1 分钟既可能相同也可能不同。'];
  },'仅凭第 0、2、4 分钟的数据，无法推出第 1 分钟的读数。','','乙表示例');
  inspect('math.survey-audit-returned-records-duplicates-and-validity-rules','同一编号出现两次，两行都计入吗？','每个匿名编号限答一次，平台已确认第二份是重复点击。编号为示例。',['原记录','按约去重'],k=>[
    ledger([['编号','内容','状态'],['08','相同','保留'],['08','相同',k?'去重':'重复']],(i,j)=>j?j===1?mint:k?ice:rose:null),
    '提交 2 行','相同编号','同一次回答',k?'计入 1 份':'需去重',
    k?'按预先约定只计一份，同时保留去重说明。':'原始两行来自同一个人且确认重复，不代表两个对象。'
  ],'保留一份有效记录，并注明剔除重复点击。');
  inspect('math.audit-statistics-software-input-range-labels-and-counts','有 20 条有效长度，为什么图上是 21？','检查选区是否多含一行。选入标题是可能的原因，仍要核实。',['含列名','只看有效行'],k=>[
    tile(29,25,180,26,'列名 · 长度',k?ice:sun)+grid(29,57,18,10,2,(x,y,i)=>sq(x,y,16,mint,teal,.8))+
      txt(119,126,'每格代表一个长度值',181),
    '数据 20 条','标题 1 行',k?'选中 20 行':'选中 21 行',k?'应合计 20':'范围需复查',k?'核对选区、数据类型和录入内容。只有 20 个有效观测值。':'标题不是观测，先查列名或额外一行是否误计，不能只改图题。'
  ],'先检查统计范围内是否有标题或多余一行。');
  inspect('math.match-physical-measurement-records-by-id-before-analyzing-two-variables','两表顺序不同，怎样保留一对观测？','示例跳远用厘米，反应时间用秒。将另一个表按同一编号对齐。',['按行位置','按共同编号'],k=>[
    ledger([['编号','距离','编号','时间'],['A',138,k?'A':'B',k?.26:.34],['B',142,k?'B':'A',k?.34:.26]],(i,j)=>j&&i%2===0?k?mint:rose:null),
    '示例两张表',k?'A 对 A':'A 对 B',k?'B 对 B':'B 对 A',k?'配对正确':'对象错位',
    k?'配对为 A（138，0.26）和 B（142，0.34），每个点只含同一编号的两项数据。':'两个表的第一行可能属于不同对象，不能按行号硬配。'
  ],'用共同编号匹配，再取同一人的两项观测值。');
  inspect('math.detect-identifier-collisions-before-combining-anonymous-class-measurements','两个 07 号是一个人吗？','同一班的编号不重复，不同班可以重复。切换合并标记。',['只留编号','加上班级'],k=>[
    ledger([['原班','原号','合并标记'],['甲','07',k?'甲班07':'07'],['乙','07',k?'乙班07':'07']],(i,j)=>i===2&&j?k?mint:rose:null,{weights:[1,1,1.6]}),
    '两条记录','不同班级',k?'两个标记':'标记相同',k?'保留两人':'容易混淆',k?'班级和班内编号共同作为标记，跨班也能区分。':'单独使用班内编号可能把两个不同的人误认为重复。'
  ],'写成甲班07和乙班07。');
  movable('math.decimal-rank-insertion','纸飞机按距离从远到近排','调节新记录，比较排在它前面的原记录有几条。回到 4.3 米。',4,3.8,4.6,.1,v=>{
    const entries=[[4.5,'甲'],[4.2,'乙'],[3.9,'丙'],[v,'新增']].sort((a,z)=>z[0]-a[0]),n=entries.filter(e=>e[0]>v).length;
    return [bars(entries.map(e=>e[0]),entries.map(e=>e[1]),{min:3.5,max:4.7,paint:i=>entries[i][1]==='新增'?ochre:blue}).g,
      '新增 '+v+' 米','更远 '+n+' 条','并列也按更远数','第 '+(n+1)+' 名','按距离严格更远的记录数加 1 来排，当前前面有 '+n+' 条。柱图从 3.5 米处截取。'];
  },'4.3 米比 4.5 米短，比 4.2 米和 3.9 米长，排第 2。','米','新增');
  movable('math.sports-team-points-and-tie-break-by-priority','橙队五场比赛拿到几分？','为核算方便，先列胜场，再列平场与负场，不表示实际顺序。',1,1,5,1,v=>{
    const a=[3,3,1,1,0],pts=sum(a.slice(0,v));
    return [r(5,i=>tap(0,i+1,tile(23+38*i,34,37,40,'胜胜平平负'[i],i<v?tints[[0,0,1,1,2][i]]:ice)+tile(23+38*i,75,37,36,i<v?a[i]:'·',ice))),
      '每胜 3 分','每平 1 分','每负 0 分','累计 '+pts+' 分',a.slice(0,v).join('＋')+'＝'+pts+'（分）。'];
  },'2×3＋2×1＋1×0＝8 分。','场','累计');
  const cutoff=(id,title,q,values,n,pre,why)=>movable(id,title,q+' 点选排名，看同分者是否一并入选。',pre,1,values.length,1,v=>{
    const cut=values[v-1],count=values.filter(a=>a>=cut).length;
    return [values.map((a,i)=>{const w=197/values.length,x=20+w*i;
      return tap(0,i+1,tile(x,41,w,32,i+1,i===v-1?sun:ice)+tile(x,75,w,35,a,a>cut?sky:a===cut?mint:ice));}).join('')+
      txt(119,133,n===values.length?'上排名次 · 下排次数':'仅列前五 · 其余均低于 165',195,ink,12),
      '以第 '+v+' 人为线','达标线 '+cut,'计 '+count+' 人',pct(count,n),'绿色为同分者，蓝色严格高于该线。达到线的 '+count+' 人占全部 '+n+' 人的 '+pct(count,n)+'。'];
  },why,'名','取线排名');
  cutoff('math.distinguish-a-rank-cutoff-from-the-share-meeting-a-tied-score','第 4 人是标准，达标就只算 4 人吗？','8 人成绩降序排列。取第 4 人的次数为线。',[130,126,124,120,120,120,115,111],8,3,'前三人超过 120，第 4 至 6 人都恰好 120，共 6/8＝75%。');
  cutoff('math.tied-cutoff-rule','二十人取前 20%，有同分怎么办？','20×20%＝4，原拟取到第 4 名。',[180,175,170,165,165],20,3,'按 165 次及以上都入选的规定，第 5 人同分也应入选，共 5 人。');
  movable('math.bnu-eight-upper-rounds-total','逐轮累加后，哪组领先？','在表中点击一轮，累计到该轮。',1,1,3,1,v=>{
    const a=[70,82,76],q=[77,73,81],u=sum(a.slice(0,v)),z=sum(q.slice(0,v));
    return [ledger([['轮次','青组','橙组'],...a.map((m,i)=>[i+1,m,q[i]])],(i,j)=>j&&j<=v?tints[i]:null,{click:true,offset:1}),
      '累计 '+v+' 轮','青组 '+u,'橙组 '+z,(u>z?'青':'橙')+'领先 '+Math.abs(u-z)+' 分','橙组总分减青组总分为 '+z+'−'+u+'＝'+(z-u)+'。'];
  },'三轮后橙组 231 分，青组 228 分，橙组高 3 分。','轮','累计');
  movable('math.bnu-eight-upper-round-recovery','三棒接力，能超过 53 分吗？','逐个加入三人的得分，横向色条按分数比例拼接。',1,1,3,1,v=>{
    const a=[18,17,20].slice(0,v),n=sum(a);
    return [splitBar(23,39,188,33,[...a,55-n],[...tints.slice(0,v),ice],a)+meter(23,92,188,53,55,teal,16)+
      dashedLine(23+188*53/55,27,23+188*53/55,123,ink),
      '计入 '+v+' 人',a.join('＋'),'已有 '+n+' 分',n>53?'领先 2 分':'还差 '+(53-n)+' 分',v===3?'合计 55 分，比另一队的 53 分多 2 分。':'等三人得分都计入后再比较总分。'];
  },'18＋17＋20−53＝2（分）。','人','计入');
  inspect('math.water-plan-matched-window','比较耗水量，哪些条件必须相同？','切换两种方法的任务，核对数量、物品和标准。',['数量不同','对象不同','同样任务'],k=>[
    ledger([['方案','方法甲','方法乙'],['对象','杯子',k===1?'毛巾':'杯子'],['数量','10',k?10:5],['要求','同洁净度','同洁净度']],(i,j)=>i&&j?(j===1&&k===1||j===2&&!k?rose:mint):null),
    '比较用水量','数量'+(k?'相同':'不同'),'对象'+(k===1?'不同':'相同'),k===2?'可比较':'需要调整',
    k===2?'各洗 10 只同款、同样脏的杯子，要求达到相同洁净程度。':'两种方法之外还有其他差异，不能只把用水量差异归给方法。'
  ],'清洗任务和达成标准相同，只改变清洗方法。');
  inspect('math.compare-average-fall-distance-as-an-inverse-indicator-of-reaction-speed','两人的平均落尺距离，短意味着什么？','流程与零位一致，两人各 10 次。切换对象读平均落尺距离。',['甲','乙'],k=>[
    r(2,i=>{const x=64+106*i;return b(x-13,23,26,97,ice,3,muted,1)+r(21,j=>l(x-13,25+4.5*j,x-7+(j%5?0:7),25+4.5*j,ink,.9))+
      l(x-19,25,x+23,25,muted)+l(x-18,25+[12,16][i]*4.5,x+21,25+[12,16][i]*4.5,i===k?ochre:teal,3)+
      txt(x,137,['甲','乙'][i],42)}),
    '每人 10 次','从 0 向下读','平均 '+[12,16][k]+' cm',k?'距离较长':'距离较短',
    k?'同一流程下，乙的平均落尺距离比甲长 4 厘米。':'甲平均落尺 12 厘米，按这次活动的指标反应较快。'
  ],'只按该活动的平均距离比较，12 厘米小于 16 厘米，甲更快。');
  inspect('math.fix-other-inputs-to-study-one-variable','研究灯高时，测光点能跟着乱移吗？','用示意图比较三个条件。没有给出照度实测值。',['起始位置','只变高度','又移测点'],k=>{
    const y=k?39:70,x=k===2?183:121;
    return [l(31,123,208,123,ink,3)+dashedLine(80,y,80,123,blue)+polygon([[72,y-13],[88,y-13],[102,y+3],[58,y+3]],blue,ink,1.4)+
      d(80,y+6,6,gold)+d(x,122,6,teal)+l(80,105,x,105,ochre,2)+l(x,99,x,114,ochre,1.5),
      k?'灯高已变':'原始条件','同一盏灯',k===2?'水平位置变':'水平位置定',k===2?'多一个变量':'固定测光点',
      k===2?'测光点相对灯正下方的位置也改变了，无法只比较灯高影响。':'保持测点相对于灯正下方的水平位置不变，测量各高度对应的照度。'];
  },'固定相对水平测光位置，改变灯高，照度作为测量结果。');
  const outer=(id,title,q,n,unit,why)=>inspect(id,title,q+' 角上标黄的物品看它属于几条边。',['上下两边','补左右','核对四角'],k=>{
    const h=110/(n-1),count=k?4*n-4:2*n;
    return [grid(64,23,h,n,n,(x,y,j)=>{
      const u=j%n,v=Math.floor(j/n),H=v===0||v===n-1,V=u===0||u===n-1;
      return !H&&!V?'':bead(x,y,Math.min(7,h*.35),H&&V?gold:H?blue:k?teal:smoke);
    }),n+unit+' 一边','上下 '+2*n+unit,'左右再添 '+(k?2*(n-2):0),'合计 '+count+unit,
      k===0?'上下两行已经包含四个角。':k===1?'左右两列只补中间 '+(n-2)+unit+'，两端先前已数。':'四个角若按四边全数都会被算两次，所以 '+n+'×4−4＝'+count+'。'];
  },why);
  outer('math.bnu-two-upper-border-split','方框两侧各少算了几点？','上、下各 4 点。',4,'点','4＋4＋2＋2＝12 点。');
  outer('math.hollow-dot-growth','每边六点，四边会有二十四点吗？','方形四条边都含两端。',6,'点','每边 6 点，四个角各重复一次，6×4−4＝20。');
  outer('math.jj4a-corner-lights','花坛四角的盆花怎样不重数？','每边摆 9 盆，包含角上的花。',9,'盆','9×4−4＝32 盆。');
  inspect('math.corner-tile-count-once','顶行和左列共有哪一块？','分别看顶行、左列，最后合并。',['顶行','左列','合并'],k=>[
    grid(35,22,28,6,4,(x,y,i)=>!i||i<6||i%6===0?sq(x,y,28,!i?warm:i<6?k===1?ice:sky:k===0?ice:mint):''),
    '顶行 6 块','左列 4 块','共用 1 块',k===2?'共 9 块':'看左上角','顶行和左列都包含左上角同一块，合并时只保留一次。'
  ],'6＋4−1＝9（块）。');
  const clubOverlap=(id,title,q,a,z,only,why)=>movable(id,title,q+' 调整两组都参加的人数，回到 3 人。',3,0,Math.min(a,z),1,v=>{
    const counts=[a-v,v,z-v],n=a+z-v;
    return [r(3,i=>{const x=25+i*64;
      return b(x,24,60,87,tints[i],6)+r(counts[i],j=>d(x+12+j%4*12,38+19*Math.floor(j/4),4.8,shades[i]))+
        txt(x+30,132,['只参加甲','两组都去','只参加乙'][i],61,ink,12);
    }),'甲 '+a+' · 乙 '+z,'重复 '+v+' 人','只在甲 '+(a-v)+' 人','至少一组 '+n+' 人',only?'只参加甲要从甲中去掉同时参加者，'+a+'−'+v+'＝'+(a-v)+'。':'把两组相加会重复数中间一组，实际 '+a+'＋'+z+'−'+v+'＝'+n+' 人。'];
  },why,'人','重合人数');
  clubOverlap('math.count-distinct-pupils-from-two-overlapping-class-lists','棋艺与绘画组共多少人？','甲为棋艺 8 人，乙为绘画 7 人。',8,7,false,'8＋7−3＝12 人。');
  clubOverlap('math.pep3b-only-one','只参加读书会有几人？','甲为读书会 14 人，乙为棋社 11 人。',14,11,true,'只参加读书会的有 14−3＝11 人。');
  movable('math.pep3b-overlap-poles','两根木条重叠多长？','左右木条长 2.6 米和 1.8 米，上下错层以便比较。把重叠调到 0.3 米。',0,0,1.8,.1,v=>{
    const x=25+42*(2.6-v),len=fmt(4.4-v);
    return [b(25,36,109.2,25,sky,4)+b(x,67,75.6,25,mint,4)+b(x,36,42*v,56,'#eda53468',1)+
      l(25,116,25+len*42,116,ink,2)+dashedLine(x,26,x,100,ochre)+handle([x,80],-42),
      '相加 4.4 米','重叠 '+v+' 米','只算一次','总长 '+len+' 米','整体长度等于两段总和减去重复的 '+v+' 米。'];
  },'2.6＋1.8−0.3＝4.1 米。','米','重叠');
  inspect('math.disjoint-club-fractions','两组完全不重合，分母要加吗？','全组共 8 人，点选两类活动，再合并。',['画画','唱歌','合并'],k=>[
    ballRow(8,4,i=>i<3?k===1?ice:blue:i<5?k===0?ice:teal:smoke,{pitch:39,rad:15}),
    '全组 8 人',k===2?'不重合':'看一项','选中 '+[3,2,5][k]+' 人',[3,2,5][k]+'/8','分母一直是同一个 8 人小组。两项没有共同参加者，直接把分子相加。'
  ],'3/8＋2/8＝5/8。');
  inspect('math.total-disjoint-age-groups-in-a-table','相邻年龄段会重复计人吗？','检查 14 岁与 15 岁属于谁，再合并两段人数。',['0 到 14','15 到 59','合并'],k=>[
    splitBar(24,49,189,41,[153,186],[k===1?ice:sky,k===0?ice:mint],['153000','186000'])+
    txt(66,116,'0～14 岁',83)+txt(159,116,'15～59 岁',99),
    '模拟人口表','按周岁分组',k===2?'两段不重叠':'端点均包含',[153000,186000,339000][k]+' 人','14 岁只在第一组，15 岁只在第二组。两组之间没有重复。'
  ],'153000＋186000＝339000 人。');
  inspect('math.geometry-field-roles-overlap','五个岗位一定有五个人吗？','试把负责人与一名记录员的身份对齐。',['按岗位','按人员'],k=>[
    ledger([['岗位','人员示例'],['负责','甲'],['记录',k?'甲、乙':'另列两岗'],['拍摄','丙、丁']],(i,j)=>k&&i===1&&(j===1||j===2)?warm:null),
    '负责人 1 岗','记录 2 岗','拍摄 2 岗',k?'4 人':'共 5 岗','同一人兼任负责人和记录员，按人员统计应从 5 岗里扣掉一次重复。'
  ],'1＋2＋2−1＝4 人。');
  inspect('math.repeating-pattern-smallest-whole-block','先找最短重复组，再数方形','改变每组长度，用虚线分组，比较每组是否相同。',['每组 1 个','每组 2 个','每组 3 个'],k=>[
    r(6,i=>{const x=37+32*i;
      return (i%3?sq(x-10,60,20,sky,blue,1.5):d(x,70,11,gold,ochre,1.5))+(i&&i%(k+1)===0?dashedLine(x-16,39,x-16,103,ink):'')})+
      txt(118,125,['圆','圆 方','圆 方 方'][k],186),
    '每组 '+(k+1)+' 个','共 '+6/(k+1)+' 组',k===2?'两组相同':'各组不一致','首组有 '+k+' 个方',
    k===2?'圆、方、方接着重复一次，两组完全一致。每组有 2 个方形。':'分隔后，各组图形不一致，不能按这么短的一组重复。'
  ],'最小重复组是圆、方、方，含 2 个方形。');
  movable('math.bnu-two-lower-cycle-rem','纸条不共边，最多能围几个窗？','逐个围好窗格，看看最后剩下几根。',2,0,4,1,v=>[
    r(4,i=>sq(26+48*i,35,38,ice,i<v?teal:smoke,i<v?4:1.5))+
    r(17-4*v,j=>l(27+j*11,100,27+j*11,128,ochre,4)),
    '原有 17 根','用掉 '+4*v+' 根','剩 '+(17-4*v)+' 根',v<4?'还能围一格':'不足 4 根','每围一格多用 4 根。'+(v===4?'剩下的 1 根不能再围一格。':'再围一格看看。')
  ],'17÷4＝4 余 1，最多围 4 格，剩 1 根。','格','围好');
  movable('math.bnu-three-lower-beat-cycle','四项循环的第十八项在哪里？','用题中的四个动作作顺序标签。拖动序号，看它在每组里排第几。',16,1,20,1,v=>{
    const pos=(v-1)%4;
    return [grid(49,22,23,4,5,(x,y,i)=>tap(0,i+1,tile(x,y,23,23,i+1,i===v-1?warm:i%4===pos?mint:ice)))+
      r(5,j=>txt(174,38+23*j,'第 '+(j+1)+' 组',57,ink,12)),
      '第 '+v+' 项','前面 '+Math.floor((v-1)/4)+' 整组','组内第 '+(pos+1)+' 项',['拍手','停拍','敲桌','跺脚'][pos],
      '每满 4 项就重新从第一项开始，当前位置为组内第 '+(pos+1)+' 项。'];
  },'18＝4×4＋2，四个整组后落在第二项，停拍。','','序号');
  movable('math.bnu-four-upper-face-repeat','纸盒滚动几次，红面第三次着地？','第 1 次红面在下，朝同一方向每次滚过一面。',5,1,12,1,v=>{
    const n=Math.floor((v-1)/4)+1;
    return [l(25,104,211,104,ink,2)+sq(87,42,62,ice,ink,2)+
      at(118,73,l(-29,28,29,28,red,6),1,90*(v-1))+
      r(12,i=>tap(0,i+1,d(31+i*16,126,5,i<v?i%4===0?red:smoke:ice))),
      '第 '+v+' 次滚动',(v-1)%4?'红面未着地':'红面着地','已着地 '+n+' 次','间隔 4 次','每当序号比 1 多整倍的 4 时，红面再次朝下。'];
  },'红面在第 1、5、9 次着地，第 3 次红面着地时共翻了 9 次。','次','翻转');
  movable('math.cycle-window-count','只数第 2 面到第 6 面','固定起点为第 2 面。拖动右端，连同两端一起统计。',3,2,6,1,v=>{
    const n=rangeN(v-1,2).filter(i=>i%3!==0).length;
    return [b(52,36,32*(v-1),83,mint,6)+r(6,j=>flagIcon(35+32*j,67,j%3===2?blue:red)+txt(35+32*j,108,j+1,26)),
      '第 2 至 '+v+' 面','圈定 '+(v-1)+' 面','其中红 '+n+' 面','蓝 '+(v-1-n)+' 面','第 1 面虽然也是红旗，但在指定范围外。当前范围内有 '+n+' 面红旗。'];
  },'第 2 至 6 面依次为红、蓝、红、红、蓝，有 3 面红旗。','面','结束位置');
  movable('math.recurring-prefix-digit','循环节前还有一个 4','小数点后第一位单独放 4，接着才循环 23。',2,1,9,1,v=>{
    const a='423232323';
    return [r(9,i=>tap(0,i+1,tile(20+22*i,51,22,38,a[i],i===v-1?sun:!i?rose:i%2?sky:mint)))+
      r(4,i=>l(44+i*44,101,82+i*44,101,teal,2.3))+txt(119,131,'横线标出循环节 23',178),
      '第 '+v+' 位','数码 '+a[v-1],v===1?'单独一位':'扣去开头的 4',v===1?'尚未开始循环':'节内第 '+(v%2?2:1)+' 位','第 '+v+' 位数字是 '+a[v-1]+'。第 2 位起每隔两位重复。'];
  },'小数点后第 5 位扣掉开头一位后，为循环中的第 4 位，是 3。','','小数位');
  inspect('math.compose-repeat-pattern-by-local-transform-rules','怎样用最短一段复制箭头？','上排为目标，下排不断重复你选的开头一段。对齐比较九个位置。',['取前 2','取前 3','取前 6'],k=>{
    const n=[2,3,6][k],ang=i=>[-90,0,90][i%3];
    return [r(9,i=>arrowIcon([30+i*22,46],ink,ang(i),.55)+arrowIcon([30+i*22,101],ang(i)===ang(i%n)?teal:red,ang(i%n),.55))+
      l(20,67,20+n*22,67,ochre,2.2),
      '选 '+n+' 支',k?'位置全对':'出现错位',k===1?'最短的一段':k?'还能缩短':'第 3 支出错',k===1?'上、右、下':'检查第 3 支',
      ['前两支上、右重复后，第 3 支是上，不能匹配下。','前三支已能重复生成整条花边，向右平移即可。','前六支能复制，但其中已有两个相同的三支组。'][k]];
  },'一支不能产生三种朝向，两支会错位，最短为上、右、下。');
  movable('math.pep6a-motif-centres','画同心圆，什么保持不动？','两个圆已经画好，拖动滑块改变第三个圆的半径。',42,31,55,1,v=>[
    disk(13,centre,sky)+d(...centre,25,'none',teal,2)+d(...centre,v,'none',ochre,2)+l(118,78,118+v,78,ink,2)+mark(centre,ink,4)+handle([118+v,78],1),
    '圆心固定','针尖不动','半径 '+v,'笔尖换位置','三个圆共用一个圆心。只改变针尖到笔尖的距离，不移动针尖。'
  ],'保持针尖的位置不动，改变圆规两脚的距离。','格','示意半径');
  const alphabetLoop=(id,start,n,letters,title,q,why)=>movable(id,title,q,1,0,n,1,v=>{
    const value=i=>1+(start-1+i)%26,s=i=>letters?String.fromCharCode(64+value(i)):value(i),now=value(v);
    return [r(26,i=>d(...orb(-90+360*i/26,52),3.8,i===now-1?gold:i===start-1?blue:smoke))+
      r(4,i=>txt(...addV(orb(-90+360*[0,6,13,19][i]/26,39),[0,4]),letters?'AGNT'[i]:[1,7,14,20][i],24,ink,12))+
      arrow(centre,orb(-90+360*(now-1)/26,48),teal),
      '从 '+s(0)+' 开始','移动 '+v+' 格','到 '+s(v),letters?'Z 后回 A':'26 后回 1','路径为 '+rangeN(v+1).map(s).join(' → ')+'。起始格不算一次移动。'];
  },why,'格','向后移');
  alphabetLoop('math.express-a-wrapping-letter-shift-with-a-piecewise-rule',24,5,false,'编号到 26 后怎样继续？','从 24 号起向后移 5 位，圆环起点为 1。','24＋5＝29，绕回后 29−26＝3。');
  alphabetLoop('math.bnu-eight-upper-cyclic-letters',25,4,true,'从 Y 向后数四格','圆环顺时针从 A 到 Z，亮点标记当前位置。','依次经过 Z、A、B、C，第 4 格是 C。');
  // In the early-grade scenes, countable pieces appear before the equation.
  const penIcon=(x,y,c)=>at(x,y,b(-3,-9,6,17,c,1)+polygon([[-3,8],[3,8],[0,13]],warm,ink,.8)+b(-3,-13,6,4,ink,1));
  const rabbitIcon=(x,y,c)=>at(x,y,ellipse(-4,-6,3,8,c,muted)+ellipse(4,-6,3,8,c,muted)+ellipse(0,3,8,7,c,muted)+d(4,2,1.2,ink));
  const birdIcon=(x,y,c)=>at(x,y,ellipse(-1,4,9,6,c,muted)+d(4,-2,6,c)+d(5,-3,1.4,ink)+polygon([[9,-4],[13,-2],[9,0]],gold,ochre,.6));
  const shelfIcon=(x,y,c)=>b(x-5,y-12,10,24,c,2,ink,.9)+l(x-4,y-7,x+4,y-7,paper,1.8);
  const dotIcon=(x,y,c)=>bead(x,y,7,c);
  const figurine=(x,y,c)=>d(x,y-6,5,c)+b(x-6,y,12,9,c,3);
  const boxIcon=(x,y,c)=>sq(x-8,y-8,16,c,ink,1);
  const smallPieces=(n,fn,cols=Math.min(n,8),area=[118,75])=>{
    const pitch=Math.min(195/cols,36),rows=Math.ceil(n/cols),dy=Math.min(36,102/rows);
    return r(n,i=>fn(area[0]+(i%cols-(cols-1)/2)*pitch,area[1]+(Math.floor(i/cols)-(rows-1)/2)*dy,i));
  };
  const joined=(id,title,q,a,z,unit,verb,why,icon=dotIcon,cols=Math.min(a+z,8),palette=[blue,teal])=>movable(id,title,q,0,0,z,1,v=>{
    const n=a+v;
    return [smallPieces(a+z,(x,y,i)=>i<n?icon(x,y,i<a?palette[0]:palette[1]):d(x,y,6,ice,smoke,.8),cols),
      '先有 '+a+unit,verb+' '+v+unit,a+' ＋ '+v,'共 '+n+unit,'已计入 '+a+unit+'，再'+verb+' '+v+unit+'，'+a+'＋'+v+'＝'+n+'。'+(v<z?'还有 '+(z-v)+unit+' 未并入。':'两部分已经全部合并。')];
  },why,unit,verb);
  const takeAway=(id,title,q,a,z,unit,verb,why,icon=dotIcon,cols=Math.min(a,8),tone=teal)=>movable(id,title,q,0,0,z,1,v=>[
    smallPieces(a,(x,y,i)=>i<a-v?icon(x,y,tone):icon(x,y,ice)+l(x-9,y+10,x+9,y-10,red,1.8),cols),
    '原有 '+a+unit,verb+' '+v+unit,a+' − '+v,'余 '+(a-v)+unit,'斜线表示已经'+verb+'的部分。'+a+'−'+v+'＝'+(a-v)+'，剩下 '+(a-v)+unit+'。'
  ],why,unit,verb);
  const complement=(id,title,q,N,a,unit,names,why,initial=a)=>movable(id,title,q,initial,0,N,1,v=>[
    smallPieces(N,(x,y,i)=>tap(0,i+1,bead(x,y,N>10?9:11,i<v?blue:gold)),N===10?5:Math.min(N,7)),
    '共 '+N+unit,names[0]+' '+v+unit,names[1]+' '+(N-v)+unit,v+'＋'+(N-v)+'＝'+N,'总数 '+N+unit+' 保持不变，蓝色占 '+v+unit+'，另一部分为 '+N+'−'+v+'＝'+(N-v)+unit+'。'+(v===a?'与题中条件相同。':'调回 '+a+unit+' 核对原题。')
  ],why,unit,names[0]);
  complement('math.integer-parts-conserve-total','七枚棋子怎样全部分进两个盘？','蓝色为左盘，金色为右盘。题中左盘 3 枚。',7,3,'枚',['左盘','右盘'],'一共 7 枚，左盘 3 枚，右盘 4 枚。',2);
  joined('math.addition-once-per-object','盒里又放进三支毛笔','把新来的 3 支逐支加入，观察已有的 4 支。',4,3,'支','放入','4＋3＝7 支。',penIcon);
  takeAway('math.subtract-removal-remaining-story','玻璃罐中取走两颗球','先有 8 颗，依次划去取走的球。',8,2,'颗','取走','8−2＝6，罐里还剩 6 颗。',dotIcon,4);
  movable('math.mental-add-bridge-through-ten','九和六相加，先把九凑成十','把下面的珠子移到上排。上排已有 9 颗，下排原有 6 颗。',0,0,1,1,v=>[
    r(10,i=>{const x=29+19.6*i;return sq(x-9,39,18,ice,smoke)+(i<9+v?bead(x,48,7,i===9?gold:blue):'')})+
    r(6-v,i=>bead(29+19.6*i,108,7,gold)),
    '原来 9 ＋ 6','移 '+v+' 颗','上排 '+(9+v)+' 颗','下排 '+(6-v)+' 颗',v?'移 1 颗得到 10，另有 5 颗，合计 15。':'十格里只空一格，试从下面补足。'
  ],'先从 6 中拿出 1 给 9，10＋5＝15。','颗','移动');
  const compareStart=(id,title,q,nums,gains,unit,why,names=['甲','乙'])=>inspect(id,title,q,['原来','变化以后','看相差'],k=>{
    const vals=nums.map((n,i)=>n+(k?gains[i]:0)),n=maxOf([...nums,...vals]),diff=vals[0]-vals[1],a=minOf(vals),pitch=166/n;
    return [r(2,j=>{
      const y=53+50*j;
      return txt(37,y+5,names[j],34)+r(n,i=>b(55+i*pitch,y-12,pitch-1,23,i>=vals[j]?ice:k===2?i<a?smoke:warm:i>=nums[j]?gold:names[j]==='红'?red:names[j]==='白'?paper:names[j]==='蓝'?blue:shades[j],2,names[j]==='白'?muted:'none',.7));
    }),names[0]+' '+vals[0]+unit,names[1]+' '+vals[1]+unit,'相差 '+Math.abs(diff)+unit,diff?names[diff>0?0:1]+'更多':'一样多',
      k?'第一排变化 '+sign(gains[0])+unit+'，第二排变化 '+sign(gains[1])+unit+'。对齐后多出的有 '+Math.abs(diff)+unit+'。':'先把两排左端对齐，比较变化前的数量。'];
  },why);
  compareStart('math.pep1b-equal-diff','两条各加一格，差会变吗？','红条原有 13 格，白条原有 7 格。按行名比较。',[13,7],[1,1],'格','14−8＝6，原来相差的 6 格不变。',['红','白']);
  compareStart('math.explain-why-the-gap-stays-fixed-when-equal-amounts-are-added-or-removed','两盒各添两张','甲盒 11 张、乙盒 7 张。先看原有数量，再把新增部分配对。',[11,7],[2,2],'张','两边同加 2，差不变，13−9＝4 张。');
  compareStart('math.compare-two-sums-with-a-shared-addend-by-matching-the-rest','起点一样，比较后来放入的块数','两盘各有 2 块，甲再添 1 块，乙再添 3 块。',[2,2],[1,3],'块','同样的 2 块可以配成对。乙多添了 2 块，最后乙盘多。');
  compareStart('math.compare-two-remainders-from-the-same-start-by-checking-the-size-of-each-removal','两盒各有九片，用得多还是剩得多？','甲用掉 4 片，乙用掉 2 片。',[9,9],[-4,-2],'片','甲剩 5，乙剩 7，用得少的乙盒剩得多。');
  compareStart('math.balance-team-counts-before-comparing-a-tug-game','红队少一人时，蓝队怎样变？','红队原有 4 人，蓝队原有 2 人。一人从红队换到蓝队。',[4,2],[-1,1],'人','4−1＝3，2＋1＝3，两队人数相同。',['红','蓝']);
  movable('math.bnu-two-upper-ages','小象出生那一年，象妈妈多大？','从今年往前走，每退一年两头象都少一岁。',0,0,7,1,v=>[
    r(2,i=>{const n=[26,7][i]-v,y=41+i*54;return txt(51,y+8,i?'小象':'妈妈',53)+meter(80,y-5,134,n,26,shades[i])}),
    '回到 '+v+' 年前','妈妈 '+(26-v)+' 岁','小象 '+(7-v)+' 岁','年龄差 19 岁','两者都减少 '+v+' 岁，年龄差始终是 19 岁。'+(v===7?'此时小象刚出生。':'')
  ],'小象 0 岁时，象妈妈 26−7＝19 岁。','年','往前');
  movable('math.verify-complement-pattern-in-calculator-rows','和是六个 9，每一位怎样补？','从个位开始把 285714 的每一位补到 9，逐位拼回另一个加数。',1,1,6,1,v=>{
    const a='285714',z='714285';
    return [r(6,i=>tile(25+i*31,30,31,31,a[i],sky)+tile(25+i*31,61,31,31,i>=6-v?z[i]:'？',i>=6-v?mint:ice)+tile(25+i*31,95,31,31,'9',sun)),
      '目标 999999','已填 '+v+' 位','9−'+a[6-v]+'＝'+z[6-v],z.slice(-v),'每位相加都等于 9，不需进位。已确定末 '+v+' 位是 '+z.slice(-v)+'。'];
  },'999999−285714＝714285。','位','已核对');
  movable('math.write-related-additions-and-subtractions-from-one-part-whole-picture','从七颗里只拿走白珠','红珠 3 颗保持原位，依次拿掉 4 颗白珠。',0,0,4,1,v=>[
    r(7,i=>d(35+i*28,67,11,i<3?red:paper,i<7-v?ink:smoke,1.5)+(i>=7-v?l(26+i*28,76,44+i*28,58,red,2):''))+
    txt(119,116,'红 3 颗 · 白 '+(4-v)+' 颗',188),'总数 7 颗','拿掉 '+v+' 颗','7−'+v+'＝'+(7-v),v===4?'只剩红珠':'还有白珠','从总数中减去拿掉的白珠，不是把红珠与白珠的数量作差。'
  ],'7−4＝3，留下 3 颗红珠。','颗','拿走白珠');
  inspect('math.read-the-brace-and-question-mark-to-identify-whole-or-part','问号的括线指哪几只小羊？','移动括线，比较只括左边与括住两边。',['左边','右边','全部'],k=>{
    const x0=k===1?140:21,x1=!k?128:216;
    return [r(5,j=>{
      const x=[38,75,112,158,196][j],on=x>x0&&x<x1;
      return r(7,i=>d(...polar([x,61],8,i*360/7),6,on?warm:ice))+ellipse(x+8,63,7,8,on?ochre:smoke,muted)+d(x+10,62,1.6,ink);
    })+wire([[x0,87],[x0,99],[x1,99],[x1,87]],teal,2)+txt((x0+x1)/2,127,'？',45),
      '左边 3 只','右边 2 只',k===2?'括住两边':'括住一边','共 '+[3,2,5][k]+' 只',k===2?'括线从最左延伸至最右，求的是全部羊的只数。':'短括线只表示一部分。试把两边都括起来。'];
  },'3＋2＝5，整条括线问两边合起来有几只。');
  joined('math.reconstruct-the-starting-collection-from-items-removed-and-left','把借走的书放回原来的书架','蓝色表示目前还在的 7 本，把已经借走的 4 本逐一还原。',7,4,'本','放回','原来有 7＋4＝11 本。',shelfIcon,6);
  inspect('math.reconstruct-queue-size-by-including-the-reporter-once','前后的人都数过了，还缺谁？','把小冬本人加入队伍的总人数。',['只看前后','加上小冬'],k=>[
    r(8,i=>figurine(32+25*i,68,i===4?k?gold:smoke:i<4?blue:teal))+txt(132,108,'小冬',52),
    '前面 4 人','后面 3 人',k?'本人 1 人':'漏掉本人','计 '+(7+k)+' 人',k?'小冬自己也在队里，共 4＋1＋3＝8 人。':'前面 4 人和后面 3 人都不包含小冬。'
  ],'必须加上小冬自己，一共 8 人。');
  complement('math.locate-equal-sums-on-an-addition-table-by-trading-one-between-addends','和是十，一个加数变为五','原来 4＋6＝10。把前一个加数从 4 改成 5。',10,5,'个',['前一个','后一个'],'前一个多 1 个，另一个就少 1 个，5＋5＝10。',4);
  movable('math.pep1a-chase-leftover','一红一蓝，谁没有配上？','题目没有给具体人数，试着改变示例中配成的对数。',3,1,6,1,v=>[
    r(2,j=>r(v+1-j,i=>figurine(35+27*i,45+j*60,j?blue:red)))+
      r(v,i=>l(35+27*i,59,35+27*i,90,muted,1.5,'3 3')),
    '示例 '+v+' 对','红队 '+(v+1)+' 人','蓝队 '+v+' 人','红多 1 人','每对各有一人。蓝队都配上后，始终还剩 1 个红队队员。'
  ],'只要红队还多出 1 人，就能确定红队人数更多。','对','配对');
  movable('math.pep1a-count-on','原有三只，接下来报哪两个数？','从 3 接着往上数。每飞来一只，多报一个数。',0,0,2,1,v=>[
    l(26,84,210,84,ochre,4)+r(3+v,i=>birdIcon(43+38*i,70,i<3?blue:teal)+txt(43+38*i,112,i+1,31)),
    '原来 3 只','飞来 '+v+' 只','数到 '+(v+3),['从 3 开始','报 4','再报 5'][v],'接着数时不用重复报 3，下一只就是第 4 只。'
  ],'应报 4、5。','只','飞来');
  joined('math.pep1a-picture-sign','在三个点旁再画两个点','已有三个蓝点。补上新画的两个点。',3,2,'个','补画','用 3＋2＝5 表示总数。');
  inspect('math.pep1a-match-story','哪一幕是两只鸟又来一只？','先看原来的鸟，再比较飞入与飞出的方向。',['2 飞走 1','3 飞走 1','2 又来 1','1 又来 1'],k=>{
    const n=[2,3,2,1][k],add=k>=2;
    return [r(n,i=>birdIcon(36+27*i,42,blue))+arrow([129,44],add?[172,44]:[172,23],teal)+
      birdIcon(190,add?44:27,gold)+r(n+(add?1:-1),i=>birdIcon(36+27*i,107,i<n?blue:gold))+
      txt(165,116,add?'又飞来':'飞走了',80),
      '上排原有 '+n+' 只',add?'飞来 1 只':'飞走 1 只','下排剩 '+(n+(add?1:-1))+' 只',n+(add?'＋':'−')+'1','只有开始 2 只、又增加 1 只，才和 2＋1＝3 完全对应。'];
  },'2 只鸟又飞来 1 只，合起来 3 只。');
  joined('math.pep1a-model-five','红蓝积木合在一起','先看 2 块红积木，再推入 3 块蓝积木。',2,3,'块','加入','2＋3＝5（块）。',boxIcon,5,[red,blue]);
  complement('math.pep1a-fill-pair','另一张卡怎样凑到八？','总数固定为 8，把蓝色调成第一张卡的 3。',8,3,'个',['第一张','第二张'],'8−3＝5，另一张应写 5。',4);
  inspect('math.pep1a-card-order','先拿到的数要写在前面吗？','题中的规则是用较大的数减较小的数。',['拿取顺序','按大小排','看差'],k=>[
    r(2,j=>r((k?j:!j)?2:6,i=>bead(39+i*31,48+j*58,k===2&&i<2?6:10,k===2&&i<2?smoke:shades[j]))),
    '先拿 2','再拿 6','6 ＞ 2',k?'6 − 2':'先看大小',k?'调整顺序后，6 减去 2，得到 4。':'拿卡的先后不决定减法的前后。'
  ],'按规则应选 6−2。');
  takeAway('math.pep1a-reverse-check','草地上的兔子跑走三只','原有 8 只兔子，划去跑走的 3 只。',8,3,'只','跑走','8−3＝5 只。',rabbitIcon,4);
  takeAway('math.pep1a-watering-log','还有几盆花没有浇？','共有 8 盆，给已经浇过的花作记号。',8,5,'盆','浇过','8−5＝3 盆没浇。',bloom,4,red);
  inspect('math.pep1a-take-twice','十根小棒分两次拿走','第一次拿走 3 根，第二次又拿走 2 根。',['原来','第一次','第二次'],k=>{
    const m=[10,7,5][k];
    return [r(10,j=>b(26+j*19,42,11,73,j<m?teal:ice,3)+(j<m?'':l(23+j*19,97,41+j*19,56,j<7?ochre:red,2))),
      '原来 10 根',k?'拿走 3 根':'还没拿',k===2?'再拿 2 根':'先看第一次','还剩 '+m+' 根',k===2?'两次都是拿走，连续做两次减法。':'先划掉第一次拿走的 3 根，再从余下的里面拿。'];
  },'10−3−2＝5（根）。');
  inspect('math.pep1a-chain-reverse','同样多的笔进来又出去','依次查看 4 支原有的笔、加入 3 支和取出 3 支的情况。',['原来','放入','取出'],k=>[
    r(7,i=>penIcon(38+i*27,72,i<4?blue:k===1?teal:ice))+
      txt(119,118,['4','4＋3','4＋3−3'][k],170),
    '起初 4 支',k?'增加 3 支':'尚未放入',k===2?'再取 3 支':'尚未取出','现在 '+(k===1?7:4)+' 支',k===2?'增加与取出的数量相同，数量回到起初。':'蓝色为原有数量，绿色表示新增的数量。'
  ],'4＋3−3＝4（支）。');
  joined('math.pep1a-tens-terms','加法算式里哪个数叫和？','第一部分摆 10 个，第二部分摆 6 个。看合并后的数量。',10,6,'个','加入','10 和 6 是两个加数，所得的 16 是和。',dotIcon,8);
  joined('math.pep1a-sports-groups','跳绳队和跑步队共有几人？','8 人只参加跳绳，5 人只参加跑步。每人只计一次。',8,5,'人','计入','两队没有重复，8＋5＝13 人。',figurine,8);
  joined('math.pep1a-missing-start','吃掉的枣要怎样补回来？','桌上还有 7 颗，按吃掉 5 颗反推最初总数。',7,5,'颗','补回','吃了 5 颗，剩 7 颗，原来 5＋7＝12 颗。',dotIcon,6,[red,ochre]);
  complement('math.pep1b-add-back','同一块空缺，能写两道式子吗？','把蓝色部分调成 8，观察与 14 相差几。',14,8,'个',['已有','还需'],'8＋6＝14，因此 14−8＝6。',6);
  complement('math.pep1b-used','彩泥还剩八块，用了几块？','总共 15 块，调节剩余数量。',15,8,'块',['剩余','用掉'],'15−8＝7，使用了 7 块。',9);
  joined('math.pep1b-add-when','十八个空瓶再放进五个','每行最多 10 个。先把第二行补满，再看下一行。',18,5,'个','放入','18＋2 先到 20，再加 3 为 23。',(x,y,c)=>b(x-5,y-6,10,16,c,3)+b(x-3,y-11,6,7,c,1),10);
  const strip=(x,y,w,n,max,fill=teal,h=18)=>b(x,y,w,h,ice,3)+b(x,y,w*n/max,h,fill,3);
  const splitWhole=(id,title,q,total,part,step,unit,names,why,lo=0,hi=total)=>movable(id,title,q,part,lo,hi,step,v=>{
    const z=fmt(total-v,4),x=29+180*v/total;
    return [txt(119,35,'共 '+total+unit,188)+b(29,53,180,36,ice,5)+splitBar(29,53,180,36,[v,z],[sky,mint])+
      l(x,43,x,99,ink,1.6)+handle([x,71],180/total)+txt(69,122,names[0]+' '+v,96,blue,13)+txt(170,122,names[1]+' '+z,97,jade,13),
      '总量不变',total+' − '+v,z+unit,v===part?'原题条件':'比较新条件',names[0]+'与'+names[1]+'合起来是 '+total+unit+'。还原检查，'+v+'＋'+z+'＝'+total+'。'];
  },why,unit,names[0]);
  const gapModel=(id,title,q,small,big,unit,names,why,colors=[blue,teal],order=0)=>inspect(id,title,q+' 从同一起点画两条带，比较对齐与多出的部分。',['看两条','相同部分','多出部分'],k=>{
    const w=181,s=w/big,left=28,x=left+s*small,diff=fmt(big-small);
    const art=r(2,i=>{
      const y=42+58*i,j=i^order;
      return txt(118,y-8,names[j]+' '+(j?big:small)+unit,186,ink,13)+
        b(left,y,s*small,21,k===2?smoke:k===1?mint:colors[j],3)+
        (j?b(x,y,w-s*small,21,k===2?gold:k===1?ice:colors[1],2):'');
    })+l(x,40,x,65,ink,1.5,'3 2')+l(x,98,x,123,ink,1.5,'3 2');
    return [art,k===2?'多出一段':'左端对齐',big+' − '+small,diff+unit,names[1]+'多',
      k===0?'较长的一条表示 '+names[1]+'，短条表示 '+names[0]+'。':k===1?'两条都含有同样的 '+small+unit+'，这部分对差没有贡献。':names[1]+'比'+names[0]+'多 '+diff+unit+'，也就是说'+names[0]+'比'+names[1]+'少 '+diff+unit+'。'];
  },why);
  const extendBy=(id,title,q,base,diff,unit,names,why,colors=[sky,warm],step=1)=>movable(id,title,q,0,0,Math.abs(diff),step,v=>{
    const n=fmt(base+Math.sign(diff)*v),s=177/Math.max(base,base+diff),x=28+base*s;
    return [txt(119,35,names[0]+' '+base+unit,185)+b(28,44,base*s,20,colors[0],3)+
      txt(119,93,names[1]+' '+n+unit,185)+b(28,102,Math.min(base,n)*s,20,colors[0],3)+
      b(28+Math.min(base,n)*s,102,v*s,20,diff<0?ice:colors[1],1)+
      (diff<0&&v?l(x-v*s,121,x,103,red,1.6):'')+l(x,41,x,67,muted,1.5)+handle([28+n*s,112],Math.sign(diff)*s),
      '差 '+v+unit,names[0]+' '+base,base+(diff>0?'＋':'−')+v,n+' '+unit,names[1]+'比'+names[0]+(diff>0?'多 ':'少 ')+v+unit+'，'+(v===Math.abs(diff)?'与题中的差相同。':'试着把差调到 '+Math.abs(diff)+unit+'。')];
  },why,unit,'相差');
  const stepsAlong=(id,title,q,start,changes,labels,why,unit='')=>inspect(id,title,q+' 切换阶段，竖线标记当前数。',labels,k=>{
    const a=[start,...cumulative(changes).map(n=>fmt(start+n,5))],m=minOf(a),M=maxOf(a),s=148/(M-m),X=n=>43+(n-m)*s,x=X(a[k]);
    return [l(43,102,191,102,ink,2)+r(2,j=>txt(43+148*j,126,j?M:m,62))+
      a.slice(1).map((n,j)=>{const y=33+j*21;return (n===a[j]?'':connector([X(a[j]),y],[X(n),y],j<k?shades[j]:smoke))}).join('')+
      l(x,25,x,105,ochre,1.4,'3 2')+mark([x,102],ochre,5),
      labels[k],k?'上一步 '+a[k-1]:'从 '+a[0]+' 开始',k?'变化 '+sign(changes[k-1]):'尚未变化',a[k]+unit,
      k?'从 '+a[k-1]+(changes[k-1]<0?' 减去 ':' 加上 ')+Math.abs(changes[k-1])+'，得到 '+a[k]+unit+'。':'彩色箭头依次从上往下表示变化，选下一步查看。'];
  },why);
  stepsAlong('math.pep1b-steps','先减五，再减三十','从 68 开始，区分中途停点和最后结果。',68,[-5,-30],['起点','第一次减','第二次减'],'第一步是 68−5＝63。33 是第二步的终点。');
  stepsAlong('math.pep1b-backtrack','加二十三后，怎样原路回去？','观察往返两支箭头的长短和方向。',35,[23,-23],['从 35 起','向右加','原路返回'],'从 58 减去 23，正好回到 35。');
  extendBy('math.pep1b-compare-add','蓝队比红队多几面旗？','红队有 16 面。把蓝队调到比红队多 4 面。',16,4,'面',['红队','蓝队'],'以 16 为起点再多 4，16＋4＝20 面。',[rose,sky]);
  gapModel('math.pep1b-compare-gap','小叶比小亮少多少枚贝壳？','小亮捡 32 枚，小叶捡 24 枚。',24,32,'枚',['小叶','小亮'],'32−24＝8 枚。');
  extendBy('math.pep1b-fewer','第二组少做了八朵花','第一组做了 34 朵。逐步把第二组调短，斜线表示少的部分。',34,-8,'朵',['第一组','第二组'],'从 34 朵里去掉 8 朵，为 26 朵。');
  inspect('math.pep1b-check-work','28＋5＝23，方向对吗？','比较从 28 出发向左右移动 5 格，哪一条表示加法？',['到 23','到 33'],k=>[
    l(28,78,208,78,ink,2)+r(11,j=>l(28+18*j,73,28+18*j,85,muted,1.3))+
      r(3,j=>txt(28+j*90,110,23+j*5,36))+arrow([118,59],[k?208:28,59],k?teal:red),
    '从 28 开始',k?'增加 5':'减少 5',k?'33 ＞ 28':'23 ＜ 28',k?'符合加法':'方向相反',k?'向右才是增加，28＋5＝33。':'23 小于原数 28，说明这一步是把 5 减掉了。'
  ],'加上正数 5 后应比 28 大，23 不合理。');
  movable('math.sh54-1b-subtraction-column','减数一直是九，差怎么变？','点选算式行，观察被减数与差分别怎样变化。',12,12,14,1,v=>[
    ledger([['被减数','减数','差'],[12,9,3],[13,9,4],[14,9,5]],(i,j)=>j===v-11?mint:i===1&&j?sun:null,{click:true,offset:12}),
    '减去 9',v+'−9＝'+(v-9),'前一数加 1','差也加 1','被减数从 12 变到 14，减数每行相同，差依次从 3 增加到 5。'
  ],'得数顺序是 3、4、5。','','被减数');
  movable('math.tell-missing-part-and-removal-stories-with-one-subtraction','九只鸟在哪里？','树上树下一共有 9 只，把树上调到 4 只，看看 9−4 求哪部分。',5,1,8,1,v=>[
    l(24,64,215,64,ochre,4)+l(24,121,215,121,teal,5)+r(9,i=>birdIcon(34+24*(i<v?i:i-v),i<v?50:107,i<v?blue:teal)),
    '始终 9 只','树上 '+v+' 只','树下 '+(9-v)+' 只','9−'+v+'＝'+(9-v),'从总数中去掉树上这一部分，可以找出树下的数量。鸟没有飞离。'
  ],'9−4＝5，求树下有 5 只。','只','树上');
  splitWhole('math.subtraction-complement','邀请卡还差多少张？','总任务 68 张，调节完成量到 35 张。',68,35,1,'张',['完成','未画'],'68−35＝33 张。');
  splitWhole('math.check-subtraction-using-inverse-addition','用加法核对剩余距离','全程 680 米，已走 245 米。改变已走路程，看两部分之和。',680,245,5,'米',['已走','剩余'],'245＋435＝680，已走与剩余相加等于全长，验证通过。',200,300);
  extendBy('math.additive-comparison-reference-unknown','“比一年级多”在说谁？','二年级 65 人，比一年级多 18 人。由较多的一边退回较少的一边。',65,-18,'人',['二年级','一年级'],'一年级有 65−18＝47 人。');
  inspect('math.choose-the-least-available-score-that-strictly-overtakes-a-leader','最后一张卡能追平还是反超？','已有 24 分，对手 29 分且不再加分。逐档翻卡。',['加 1','加 5','加 10'],k=>{
    const m=[1,5,10][k],n=24+m;
    return [meter(27,46,180,29,35,blue)+meter(27,97,180,n,35,teal)+dashedLine(27+180*29/35,34,27+180*29/35,123,ink),
      '对手 29 分','24＋'+m+'＝'+n,n+rel(n,29)+'29',['仍落后','仅追平','已超过'][k],
      k===2?'增加 10 分后有 34 分，这是允许的档位中唯一能超过的。':k?'加 5 分刚好持平，不符合严格超过。':'增加 1 分后仍相差 4 分。'];
  },'只有 1、5、10 三档，最小且能超过的是 10 分。');
  inspect('math.pep2b-sum-or-gap','只比较两次鸟照，该用哪些数？','切换观察对象，把和问题无关的照片数量暂时移出。',['全部','只看鸟照','比较差'],k=>[
    bars(k===2?[236,308]:[236,308,154],k===2?['第一次','第二次']:['鸟一','鸟二','花'],{max:320,paint:i=>i===2&&k?smoke:shades[i]}).g,
    '第二次 308 张','第一次 236 张',k?'不需要花照':'另有花照 154 张',k===2?'多 72 张':'先选对象','两次都要用鸟照记录，第二次减第一次。154 张花照和问题无关。'
  ],'308−236＝72（张）。');
  splitWhole('math.pep2b-inverse-check','收款中哪部分才是书价？','买书交了 10 元，找回 3 元。改变找零，检查书价和找零的总和。',10,3,1,'元',['找零','书价'],'10−3＝7 元，书价加找零正好 10 元。',0,9);
  const missingStart=(id,title,q,removal,left,unit,why)=>inspect(id,title,q+' 先找两部分，再合成总量，最后顺算复核。',['找两部分','合成原数','减回核对'],k=>{
    const sum=fmt(removal+left,4);
    return [splitBar(24,44,190,35,[removal,left],[warm,mint],[removal,left])+
      txt(119,111,[ '□ − '+removal+' ＝ '+left,removal+' ＋ '+left+' ＝ '+sum,sum+' − '+removal+' ＝ '+left][k],188),
      '拿走 '+removal+unit,'剩余 '+left+unit,k?'原有 '+sum+unit:'原有未知',k===2?'验算相符':'两部分拼回',
      k===2?'从还原的 '+sum+unit+' 中减去 '+removal+unit+'，还能得到 '+left+unit+'。':'用剩余部分加拿走的部分，找回原来的总量。'];
  },why);
  missingStart('math.pep2b-subtraction-table','被减数一栏空了','减数为 286，差为 174。',286,174,'','被减数＝减数＋差＝286＋174＝460。');
  missingStart('math.distinguish-a-missing-minuend-from-a-missing-subtrahend','方框在减号前，怎样还原？','□−47＝86。',47,86,'','应列 86＋47＝133。');
  missingStart('math.decimal-audit-missing','修复彩带记录中缺失的长度','领走 2.7 米，剩 4.6 米。',2.7,4.6,'米','4.6＋2.7＝7.3 米。');
  movable('math.bnu-two-upper-two-props','七顶帽子需要算在球里面吗？','每人 3 个球和 1 顶帽。逐人计数，只累计球。',2,1,7,1,v=>[
    r(7,i=>{const x=31+29*i;return tap(0,i+1,polygon([[x-9,49],[x+9,49],[x,30]],i<v?sun:ice,ochre,1)+
      r(3,j=>bead(x,69+j*22,8,i<v?shades[j]:ice)));}),
    '每人 3 球','已看 '+v+' 人',v+' × 3','共 '+3*v+' 个球','帽子与球属于不同物品。已计 '+v+' 人，每人 3 球，合计 '+3*v+' 个。'
  ],'只用人数和每人拿球数，7×3＝21 个球。','人','已计');
  const roadMarks=(id,title,q,marks,coords,unit,why)=>inspect(id,title,q+' 点选区间查看两地之间的距离。',['前一段','后一段','全段'],k=>{
    const x=coords.map(n=>25+(n-coords[0])*182/(coords[2]-coords[0])),i=k===1?1:0,j=k===0?1:2,u=fmt(coords[j]-coords[i]);
    return [l(x[0],76,x[2],76,smoke,6)+l(x[i],76,x[j],76,teal,6)+r(3,m=>mark([x[m],76],ink,4)+txt(x[m],52,marks[m],50,ink,12)+txt(x[m],107,coords[m],40,ink,12)),
      marks[i]+' 到 '+marks[j],coords[j]+' − '+(coords[i]<0?'('+coords[i]+')':coords[i]),u+unit,k===2?'整体':'分段',
      '沿同一直线取右侧位置减左侧位置。所选区间长 '+u+unit+'。'];
  },why);
  roadMarks('math.bnu-two-lower-route-gap','同在学校东边，两家隔多远？','学校为 0，向东为正，两家分别距学校 260、410 米。',['学校','近家','远家'],[0,260,410],'米','两家在学校同侧，相距 410−260＝150 米。');
  roadMarks('math.pep3a-known-stages','同一起点，两站之间多远？','甲站距起点 275 千米，乙站距起点 638 千米。',['起点','甲站','乙站'],[0,275,638],'千米','638−275＝363 千米。');
  roadMarks('math.opposite-homes-distance','学校在两家之间，距离怎么合并？','以学校为 0，西侧 0.7 千米处是甲家，东侧 0.9 千米处是乙家。',['甲家','学校','乙家'],[-.7,0,.9],'千米','两家在学校两边，0.7＋0.9＝1.6 千米。');
  gapModel('math.sh54-2a-unmatched-segment','长线段多出的部分表示多少？','两条线段都从左端开始，分别代表 35 和 48 张。',35,48,'张',['短线','长线'],'伸出的部分表示 48−35＝13 张。',[teal,blue],1);
  gapModel('math.sh54-2a-reverse-more-and-less','树上比草地多，反过来怎样说？','树上有 38 只麻雀，草地上有 24 只。',24,38,'只',['草地','树上'],'树上多 14 只，也就是草地上比树上少 14 只。');
  extendBy('math.sh54-2a-two-offsets-from-a-known-base','红绳比蓝绳长十六厘米','蓝绳长 43 厘米。调节比蓝绳多出的部分。',43,16,'厘米',['蓝绳','红绳'],'43＋16＝59 厘米。',[sky,rose]);
  gapModel('math.sh54-2a-complete-a-comparison-diagram','十七棵应该标在哪一段？','松树有 45 棵，比柳树多 17 棵。比较两条带。',28,45,'棵',['柳树','松树'],'松树线较长，右侧多出的部分标 17；柳树有 45−17＝28 棵。',[teal,blue],1);
  inspect('math.sh54-2a-reuse-a-reference-not-an-intermediate','求鸭的只数，哪条信息可以移开？','以 25 只鹅作共同起点。切换要比较的对象。',['鸡和鹅','鸭和鹅','并列'],k=>[
    bars([25,33,37],['鹅','鸡','鸭'],{max:40,selected:i=>k===2||i===0||i===k+1}).g,
    '鹅 25 只',k===0?'鸡多 8 只':'鸭多 12 只',k===0?'25＋8＝33':'25＋12＝37',k===0?'问的不是鸡':'不需要 8',
    k===0?'8 只表示鸡比鹅多的数量。':'鸭的数量只由鹅的 25 只和相差 12 只确定。'
  ],'求鸭有几只，不需要鸡比鹅多 8 只这一条件。');
  inspect('math.sh54-2a-combine-vehicles-then-subtract-category','两车按车次分，再按身份分','切换同一批 75 位乘客的分组方式。',['按车次','按身份','核对'],k=>[
    splitBar(24,35,190,30,[36,39],k===1?[ice,ice]:[sky,mint],[36,39])+
    splitBar(24,90,190,30,[60,15],!k?[ice,ice]:[sun,sky],!k?[]:[60,15]),
    '两车 36＋39','共 75 人',k?'学生 60 人':'先求总人数',k?'教师 15 人':'再按身份分',
    k?'总人数只计算一次，去掉 60 名学生，余下 15 人都是老师。':'先将两辆车的乘客人数合并，不能再把学生数加到总数。'
  ],'36＋39−60＝15 人。');
  extendBy('math.sh54-2a-follow-changing-references','只问禾禾，先和谁比？','安安有 56 张卡，禾禾少 12 张。小雨比禾禾多 7 张不影响禾禾的数量。',56,-12,'张',['安安','禾禾'],'只需 56−12＝44 张。');
  splitWhole('math.mass-container-difference-net','连筐重中怎样去掉筐重？','连筐重 680 克，空筐重 180 克。改变示例筐重后再调回。',680,180,10,'克',['空筐','石子'],'680−180＝500 克。',100,300);
  gapModel('math.bnu-three-upper-growth-gap','身高从年初到年底增加多少？','年初 128 厘米，年底 137 厘米。',128,137,'厘米',['年初','年底'],'137−128＝9 厘米。');
  stepsAlong('math.pep3a-table-parts','两笔支出怎样从九百元中扣去？','先扣 286 元，再扣 319 元。',900,[-286,-319],['存入后','第一笔支出','第二笔支出'],'900−286−319＝295 元。','元');
  stepsAlong('math.chained-more-less-net','从红绳到绿绳，中间经过哪一条？','红绳 60 厘米，蓝绳比红绳长 12 厘米，绿绳又比蓝绳短 7 厘米。',60,[12,-7],['红绳','蓝绳','绿绳'],'60＋12−7＝65 厘米。','厘米');
  stepsAlong('math.reconstruct-a-starting-balance-from-later-deposits-and-spending','从周末往前还原储蓄盒','周末剩 95 元，先撤销周五取出的 20 元，再撤销周二存入的 36 元。',95,[20,-36],['周末','周五取前','周二存前'],'逆推为 95＋20−36＝79，顺算 79＋36−20＝95。','元');
  movable('math.find-the-two-facing-page-numbers-from-their-odd-sum','相邻两页合计七十三，左页是多少？','翻动书页，每次左侧增加或减少两页，始终保持偶数。',32,30,42,2,v=>[
    b(25,34,188,97,night,6)+b(28,27,90,99,ivory2,4,smoke,1.4)+b(119,27,90,99,ivory2,4,smoke,1.4)+
      r(2,i=>r(4,j=>l(40+i*92,45+12*j,102+i*92,45+12*j,smoke,2))+txt(70+i*92,113,v+i,67)),
    '左页偶数',v+'＋'+(v+1),'合计 '+(2*v+1),(2*v+1)+rel(2*v+1,73)+'73','右页总比左页多 1，去掉多出的 1，剩下两份相同的左页页码。'
  ],'（73−1）÷2＝36。左页 36，右页 37。','','左页');
  const scalePans=(a,z,left,right)=>{
    const O=[119,67],degree=a===z?0:a>z?-8:8,A=polar(O,76,180+degree),B=polar(O,76,degree);
    return polygon([[101,133],[119,66],[137,133]],ice,ink,1.5)+seg(A,B,ink,3)+mark(O,ochre,5)+[A,B].map(([x,y],i)=>
      wire([[x-27,y+42],[x,y],[x+27,y+42]],muted,1.5)+b(x-30,y+42,60,6,i?teal:blue,3)+
      tile(x-26,y+12,52,28,i?right:left,i?mint:sky)+txt(x,32,i?'右':'左',43)).join('');
  };
  inspect('math.bnu-three-lower-same-term','两边都有同样的盒子，还要称盒子吗？','天平只示意哪边更重，不表示具体偏转角度。两盒质量相同。',['带盒比较','两边去盒'],k=>[
    scalePans(26,22,k?'26':'盒＋26',k?'22':'盒＋22'),'豆子以克计','左 26 克','右 22 克','左重 4 克',
    k?'两边同时去掉等重的盒子，剩下的豆子仍相差 4 克。':'等重的两只盒子各在一边，只需比较豆子的质量。'
  ],'左盘比右盘重 26−22＝4 克。');
  movable('math.bnu-three-lower-balance-add','左盘添多少，天平能平衡？','右边为 14 克与 8 克。逐克改变左边增加的质量。方向只示意轻重。',5,0,14,1,v=>[
    scalePans(12+v,22,12+v,'14＋8'),'单位 克','左盘 '+(12+v),'右盘 22',v===10?'平衡':v<10?'右盘重':'左盘重',
    '左盘 12＋'+v+'＝'+(12+v)+' 克，'+(v===10?'两盘质量相等。':'两盘还相差 '+Math.abs(10-v)+' 克。')
  ],'14＋8−12＝10 克。','克','添入');
  inspect('math.bnu-three-upper-next-month','本月少四十二，两月合计怎么算？','先算本月节余，再合并上下两个月。',['上月','求本月','两月合计'],k=>[
    (k===2?splitBar(23,59,190,39,[235,193],[sky,mint],[235,193]):
      strip(27,37,181,235,235,blue)+(k?strip(27,97,181,193,235,teal):'')+txt(118,77,k?'少 42 元':'上月 235 元',184)),
    '上月 235 元',k?'本月 193 元':'相差 42 元',k===2?'235＋193':'235−42',k===2?'共 428 元':'先求本月',k===2?'两个月各自的节余都要计入，合计 428 元。':'上月减去相差的 42 元，得到本月节余 193 元。'
  ],'235＋（235−42）＝428 元。');
  movable('math.sh54-3a-restore-total-from-three-parts','原来 240 张票，三部分对得上吗？','从上午到下午，再把余票计入。观察下面的累计条何时补满。',1,1,3,1,v=>{
    const a=[96,84,60],n=sum(a.slice(0,v));
    return [a.map((m,i)=>tile(24+63*i,30,62,42,m,i<v?tints[i]:ice)).join('')+
      splitBar(24,94,189,24,[...a.slice(0,v),240-n],[...shades.slice(0,v),ice]),
      ['上午已用','加下午','加余票'][v-1],a.slice(0,v).join('＋'),'累计 '+n+' 张',n===240?'合计相符':'还差 '+(240-n),'原票数应等于上午用掉的、下午用掉的和剩余的总和。'];
  },'96＋84＋60＝240，三部分合计与原票数相符。','项','计入');
  inspect('math.compare-weight-estimates-by-distance','谁估得更接近五百克？','沿数轴比较每个人的估计与实际质量的距离。',['小云','小海','同时比较'],k=>[
    l(40,87,195,87,ink,2)+[470,500,520].map((v,j)=>{const x=40+(v-470)*3.1;return l(x,80,x,95,ink,2)+txt(x,118,v,45)}).join('')+
    (k!==1?arrow([40,61],[133,61],blue):'')+(k!==0?arrow([195,61],[133,61],teal):''),
    '实际 500 克',k===0?'少估 30 克':k===1?'多估 20 克':'30 ＞ 20',k===2?'小海更近':'看绝对差',k===2?'近 10 克':k?'520 克':'470 克','估得多或少都看与实重的距离。'+(k===2?'20 克比 30 克小，小海更接近。':'换另一个人再比较。')
  ],'500−470＝30，520−500＝20，所以小海估得更接近。');
  movable('math.compare-gaps-on-both-sides-of-a-round-number','整万之间，七万六千三百靠近哪端？','拖动数轴上的点，试试中点 75000 和题给的 76300。',76300,70000,80000,100,v=>{
    const x=33+170*(v-70000)/10000;
    return [l(33,79,203,79,ink,2.4)+r(11,i=>l(33+i*17,73,33+i*17,87,muted,1.5))+
      r(3,i=>txt(33+85*i,111,70000+5000*i,48,ink,13))+dashedLine(118,52,118,93,teal)+handle([x,79],.017)+
      txt(119,39,v,124),'两端距离','左 '+(v-70000),'右 '+(80000-v),v===75000?'一样远':'靠近 '+(v<75000?70000:80000),
      '与 70000 相差 '+(v-70000)+'，与 80000 相差 '+(80000-v)+'。比较两段长度就能确定较近的一端。'];
  },'76300 距 70000 有 6300，距 80000 有 3700，较近的是 80000。','','数值');
  inspect('math.pep4b-commute','两组书的顺序能交换吗？','交换 47 册和 38 册的先后次序。两条总长对齐。',['原顺序','交换加数'],k=>[
    splitBar(24,35,190,32,[47,38],k?[ice,ice]:[sky,mint],[47,38])+
    splitBar(24,90,190,32,[38,47],k?[mint,sky]:[ice,ice],[38,47]),
    k?'38＋47':'47＋38','共 85 册','加数相同','总和不变',k?'两个加数位置互换，同一批书仍有 85 册。':'第一个加数是 47，第二个加数是 38。'
  ],'交换后为 38＋47。');
  movable('math.shared-purchase-change-gap','同样的词典价格会影响余款差吗？','每人 30 元，笔分别 4.8 元和 6.5 元。词典价格没给出，用相同示例价格试验。',12,1,23,1,v=>{
    const a=fmt(25.2-v),q=fmt(23.5-v);
    return [r(2,i=>{const n=i?6.5:4.8,y=40+i*58;
      return txt(118,y-8,(i?'乙':'甲')+' · 余 '+fmt(30-v-n)+' 元',188)+splitBar(25,y,187,27,[v,n,30-v-n],[sky,warm,mint]);}),
      '蓝色同价词典','黄色为笔钱','甲 '+a+' 元','乙 '+q+' 元','两人都减去相同的词典价，绿色为余款，甲总比乙多 '+fmt(a-q)+' 元。'];
  },'两人买书花费相同，甲的笔少花 6.5−4.8＝1.7 元，所以甲多剩 1.7 元。','元','示例词典价');
  movable('math.sum-gap-equalize','总数四十六个，怎样摆出相差八个？','保持梨的总数 46 不变，从甲筐向乙筐调整。',16,10,23,1,v=>{
    const m=46-v,gap=m-v;
    return [r(2,i=>{const n=i?v:m,y=42+i*57;
      return txt(118,y-8,(i?'乙筐 ':'甲筐 ')+n+' 个',173)+strip(29,y,180,n,36,shades[i],23)})+
      handle([29+v*5,110],5),'甲 '+m+' 个','乙 '+v+' 个','相差 '+gap+' 个',gap===8?'符合总数与差':'目标差 8 个',
      '从甲移 1 个到乙，甲少 1 个且乙多 1 个，差就少 2 个。当前两筐仍有 '+(v+m)+' 个。'];
  },'（46−8）÷2＝19。甲 27 个，乙 19 个，相差 8 个。','个','乙筐');
  inspect('math.unmarked-single-factor','单独的三十六相当于几份？','每格代表 36，先排 99 格，再看最后 1 格。',['99 份','多 1 份','合并'],k=>[
    grid(64,22,11,10,10,(x,y,i)=>sq(x,y,10,i<99?teal:k?gold:ice,paper,.5)),
    '每份 36',k?'99＋1 份':'99 份',k?'36 × 100':'36 × 99',k?'3600':'3564',
    k?'单独的 36 可写为 36×1，和 99 份合在一起得到 100 份。':'还差一个格才满百格。'
  ],'36×99＋36＝36×（99＋1）＝3600。');
  const inside=(id,title,q,total,top,bottom,unit,names,why,step,max,rod=false)=>movable(id,title,q,top,0,max,step,v=>{
    const depth=fmt(total-v-bottom),s=110/total,h=24+v*s,y=134-bottom*s;
    const art=(rod?b(24,h,190,y-h,sky,1)+b(24,y,190,bottom*s,warm,1)+b(67,24,14,110,ochre,2):
      b(38,24,79,110,ice,3)+b(38,24,79,v*s,blue,2)+b(38,y,79,bottom*s,teal,2))+
      l(27,h,196,h,ink,1.3,'4 3')+l(27,y,196,y,ink,1.3,'4 3')+
      l(155,h,155,y,ink,1.6)+txt(180,(h+y)/2+4,depth,44,ink,13)+handle([104,h],s,0,true);
    return [art,'总高 '+total+unit,names[0]+' '+v,names[1]+' '+bottom,'中段 '+depth+unit,'统一用'+unit+'表示。中段 '+total+'−'+v+'−'+bottom+'＝'+depth+unit+'。'];
  },why,unit,names[0]);
  inside('math.pole-exposed-parts','竖杆的哪一段才是水深？','总长 3 米，插入泥中 0.3 米。拖动水面，让露出部分为 0.4 米。',3,.4,.3,'米',['露出','入泥'],'3−0.4−0.3＝2.3 米。',.1,1.8,true);
  inside('math.shelf-clearance-gap','上下柜之间留出多少净空？','墙高 1.6 米即 160 厘米。地柜 80 厘米，上柜 55 厘米。改变上柜高度。',160,55,80,'厘米',['上柜','地柜'],'160−55−80＝25 厘米。',5,60);
  inspect('math.repeated-column-change','两个月合计变化来自哪一项？','分别核对纸、笔与胶水，再比较总额。',['纸','笔','胶水','合计'],k=>{
    const a=[20,15,8,43],q=[25,15,8,48];
    return [ledger([['项目','4 月','5 月'],...a.map((v,i)=>[['纸','笔','胶水','合计'][i],v,q[i]])],(i,j)=>j===k+1?mint:null,{click:true}),
      '单位 元','4 月 '+a[k],'5 月 '+q[k],'变化 '+sign(q[k]-a[k]),'纸增加 5 元，笔和胶水均无变化，总额只随纸费增加。'];
  },'4 月 43 元，5 月 48 元，总共多 5 元。');
  movable('math.factor-extremes','最大因数与最小正倍数有什么联系？','最大因数为 17，原数就是 17。列出从 1 倍开始的正倍数。',2,1,5,1,v=>[
    r(5,i=>tap(0,i+1,tile(24+i*38,48,37,48,17*(i+1),i===v-1?mint:ice))),
    '原数 17',v+' 倍',17*v,v===1?'最小正倍数':'还有更小的正倍数','正整数从 1 开始，17×1 是它的第一个正倍数。'
  ],'最大因数和最小正倍数都等于这个正整数本身，即 17。','倍','倍数');
  inspect('math.subtract-different-fractions','三分之一比四分之一多多少？','上下两条都代表同一总量。把三等份和四等份改成十二等份。',['原分法','通分','比差'],k=>[
    r(2,i=>{const n=k?12:3+i,filled=k?4-i:1;
      return r(n,j=>b(26+j*186/n,36+i*54,186/n-1,31,j<filled?k===2&&j===3?gold:shades[i]:ice,1));}),
    '纸类 1/3','玻璃 1/4',k?'4/12 与 3/12':'每份大小不同',k===2?'相差 1/12':'统一分母',
    k?'统一为十二等份，纸占其中 4 格，玻璃占 3 格，多 1 格。':'不同分母的每份大小不同，不能直接比较格数。'
  ],'1/3−1/4＝4/12−3/12＝1/12。');
  movable('math.price-per-same-weight','每千克相差四元，买相同质量呢？','甲种每千克 12 元，乙种 8 元。把共同质量调到 1.5 千克。',1,.5,3,.5,v=>[
    bars([12*v,8*v],['甲种','乙种'],{max:36,paint:i=>shades[i]}).g,
    '各 '+v+' 千克','单价差 4 元','4 × '+v,'相差 '+4*v+' 元','甲种 '+12*v+' 元，乙种 '+8*v+' 元。质量相同，价差随质量成正比。'
  ],'（12−8）×1.5＝6 元。','千克','各买');
  inspect('math.regroup-after-duty-change','四个人离开后怎样重新排成四行？','先查原有总人数，再分出 4 人，最后把余下的人平均分行。',['原有队形','离开 4 人','重排'],k=>{
    const n=k===2?8:12,dx=k===2?22:16;
    return [r(k===2?32:36,i=>figurine(119+(i%n-(n-1)/2)*dx,(k===2?34:47)+29*Math.floor(i/n),k===1&&i>=32?smoke:teal)),
      k?'留下 32 人':'3 × 12',k===2?'4 行':'原来 3 行',k===2?'32 ÷ 4':'原有 36 人',k===2?'每行 8 人':'再分组',
      k===1?'灰色为离队者，共 36−4＝32 人留下。':k?'32 人重新平均排成 4 行，每行 8 人。':'原来每行 12 人，共 3 行。'];
  },'（3×12−4）÷4＝8（人）。');
  stepsAlong('math.derive-an-unknown-starting-value-by-working-back-from-a-signed-final-value','从最后的液面反推起始读数','最后在标线下 2 厘米。按相反顺序，先撤销上升 7 厘米，再撤销下降 4 厘米。',-2,[-7,4],['最终','撤销上升','撤销下降'],'开始读数 −5 厘米，核对 −5−4＋7＝−2。','厘米');
  stepsAlong('math.distinguish-a-sequence-of-changes-from-its-final-value','从零下升温又回落','早晨 −2 ℃，先升 7 ℃，再降 4 ℃。按先后移动。',-2,[7,-4],['早晨','升温后','降温后'],'−2＋7−4＝1 ℃。','℃');
  stepsAlong('math.bnu-seven-upper-recover','已知午后温度，清晨多少度？','午后 −3 ℃ 比清晨高 9 ℃，逆推要朝温度降低的方向。',-3,[-9],['午后','回到清晨'],'−3−9＝−12 ℃。','℃');
  stepsAlong('math.bnu-seven-upper-net','三笔班费，净变化怎么算？','以原有余额为零变化，逐笔积累。',0,[35,-46,18],['起初','加 35','减 46','加 18'],'三笔净变化 ＋35−46＋18＝＋7 元，并非余额只有 7 元。','元');
  const signedGauge=(id,title,q,zero,target,lo,hi,step,unit,name,why)=>movable(id,title,q,target,lo,hi,step,v=>{
    const s=99/(hi-lo),Y=u=>128-(u-lo)*s,y=Y(zero),h=Y(v),delta=fmt(v-zero,5);
    const mark=(u,x)=>txt(x,Y(u)+4,u,57,ink,13);
    return [l(102,29,102,128,ink,2)+r(1+Math.round((hi-lo)/step),i=>l(97,Y(lo+i*step),109,Y(lo+i*step),muted,.95))+
      dashedLine(84,y,207,y,blue)+b(120,Math.min(y,h),23,Math.abs(h-y),delta<0?sky:mint,3)+
      mark(hi,56)+mark(lo,56)+txt(182,y+4,'基准 '+zero,68,blue,12)+pointer([131,h],s),
      name+' '+v,'基准 '+zero,v+' − '+zero,sign(delta)+unit,'读数减去基准得到 '+sign(delta)+unit+'，'+(delta<0?'负号说明低于基准。':delta===0?'恰在基准处。':'正号说明高于基准。')];
  },why,unit,name);
  signedGauge('math.interpret-a-negative-result-within-a-model','结余的负号说明什么？','以收支平衡为零，拖动读数穿过零点。题中结余 −12 元。',0,-12,-15,15,1,'元','结余','亏空记为负。−12 元表示还缺 12 元。');
  signedGauge('math.bnu-seven-upper-levelgraph','水位 24.6 米，图中应该标几？','把 25 米设成基准，向上为正。',25,24.6,24,26,.1,'米','实际','24.6−25＝−0.4 米，低于基准 0.4 米。');
  signedGauge('math.bnu-seven-upper-depth','海面下三百二十米在哪里？','海平面为 0，向上为正。拖动标记观察向下的数值。',0,-320,-400,100,20,'米','位置','低于海面 320 米的位置记为 −320 米。');
  signedGauge('math.bnu-seven-upper-reference','实际距离与目标相差多少？','以目标 160 厘米为基准，实际测得 153 厘米。',160,153,150,170,1,'厘米','实测','按实测减目标计算，153−160＝−7 厘米。');
  inspect('math.track-a-water-inventory-with-sequential-uses-and-a-capacity-limit','进水总表多了多少，桶里就有多少吗？','例中桶最初有 5 升，进水总表增加 12 升。改变水的去向，比较桶内余量。',['都进桶','部分进桶','另有流出'],k=>{
    const a=k?7:12,z=k===2?4:0,n=5+a-z;
    return [b(47,23,137,105,ice,7,blue,2)+b(50,125-5*n,131,5*n,sky,4)+txt(116,82,n+' 升',119),
      '初存 5 升','入桶 '+a+' 升','流出 '+z+' 升','末存 '+n+' 升','总表增量相同，但桶里的末存量为 5＋'+a+'−'+z+'＝'+n+' 升。要区分实际入桶与所有流出。'];
  },'期末＝期初＋流入桶的量−所有流出量，流出包括溢出。');
  movable('math.total-mass-from-signed-deviations-and-a-reference-load','四袋米的偏差怎样抵消？','每袋标准质量 20 千克。逐袋计入有正有负的偏差。',1,1,4,1,v=>{
    const a=[.3,-.2,.4,-.1],z=fmt(sum(a.slice(0,v)));
    return [l(25,80,211,80,ink,1.5)+a.map((w,i)=>{const x=34+i*46;
      return tap(0,i+1,b(x,Math.min(80,80-w*102),28,Math.abs(w)*102,i<v?w>0?teal:ochre:ice,2)+
        txt(x+14,w>0?30:125,sign(w),42,ink,12))}).join(''),
      '标准 '+20*v+' 千克','总偏差 '+sign(z),'实际质量',fmt(v*20+z)+' 千克','柱形只显示偏差，零线以上为多出，以下为不足。把总偏差加到标准质量上。'];
  },'四个偏差相加为 ＋0.4 千克，80＋0.4＝80.4 千克。','袋','已计');
  inspect('math.separate-cash-outflow-from-net-balance-in-a-signed-ledger','报告支出要把收入也加进来吗？','逐类筛选账目，区分支出总额与净变化。',['只看支出','只看收入','合看净额'],k=>[
    numberGrid(['＋80','−12','−25','＋6'],2,(_,i)=>k===2?k===2&&[1,2].includes(i)?sun:mint:k===+(i===0||i===3)?k?mint:sun:ice),
    '单位 元',['两笔支出','两笔收入','全部四笔'][k],['12＋25','80＋6','86−37'][k],[37,86,49][k]+' 元',
    k===0?'负号指出是支出。按正值报告支出总额时相加 12 和 25。':k===1?'收入是正值，不能用来冲减要求报告的支出总额。':'净额是收入扣除支出后的变化，题目只问支出。'
  ],'−12 和 −25 表示支出，按正值报告为 37 元。',2);
  splitWhole('math.distinguish-a-reduction-target-from-net-zero','总排放和净排放有什么差别？','模拟排放 80 吨，移除 35 吨，采用同一统计口径。',80,35,5,'吨',['移除','净排放'],'80−35＝45 吨。');
  movable('math.bnu-seven-upper-scores','过关和错关能抵消几次？','过 7 关固定为 ＋7 分。把错误关数调到 9，观察没有配对的部分。',5,0,10,1,v=>[
    r(7,i=>tile(24+i*19,33,19,34,'＋',i<v?ice:mint))+r(v,i=>tile(24+i*19,86,19,34,'−',i<7?ice:rose))+
      r(Math.min(v,7),i=>l(33+i*19,69,33+i*19,84,smoke)),
    '通过 7 关','错 '+v+' 关','抵消 '+Math.min(7,v)+' 对','得 '+sign(7-v)+' 分','每对加 1 与扣 1 相抵，7−'+v+'＝'+(7-v)+'。'
  ],'7−9＝−2 分。','关','错关数');
  movable('math.bnu-seven-upper-ratechange','连续下降四天，总变化是多少？','以开始的水尺读数为零变化，每日降低 2.5 厘米。',1,0,4,1,v=>{
    const {g,X,Y}=plot([0,-2.5,-5,-7.5,-10],[0,1,2,3,4],{min:-10,max:0,marks:false,join:false});
    const pts=rangeN(v+1).map(i=>[X(i),Y(-2.5*i)]);
    return [g+(v?wire(pts,blue,2.5):'')+pts.map(P=>mark(P,teal,4)).join(''),
      '经过 '+v+' 天','每天 −2.5 厘米','(−2.5) × '+v,-2.5*v+' 厘米','每一天的变化都在同一方向，累计与初始读数相差 '+2.5*v+' 厘米。'];
  },'以上升为正，4×（−2.5）＝−10 厘米。','天','累计');
  const temperature=(id,low,high,day,why)=>movable(id,day+'的温差是几摄氏度？','从最低 '+low+' ℃ 开始，拖动到最高 '+high+' ℃，用较高读数减最低读数。',low,low,high,1,v=>{
    const m=Math.min(low,0),s=95/(high-m),Y=n=>124-(n-m)*s;
    return [r(high-m+1,i=>l(81,Y(i+m),i%5?91:100,Y(i+m),muted,1.2))+dashedLine(75,Y(0),193,Y(0),blue)+
      b(108,27,18,100,ice,6)+b(110,Y(v),14,(v-low)*s,warm,3)+
      [low,high].map(t=>txt(54,Y(t)+4,t,41)).join('')+txt(167,Y(0)+4,'0 ℃',59)+pointer([117,Y(v)],s),
      '最低 '+low+' ℃','当前 '+v+' ℃',v+' − '+(low<0?'('+low+')':low),'相差 '+(v-low)+' ℃',
      low<0&&v>=0?'从最低到 0 升高 '+(-low)+' ℃，再升 '+v+' ℃，共相差 '+(v-low)+' ℃。':'最高与最低之间的距离就是日较差。当前已升高 '+(v-low)+' ℃。'];
  },why,' ℃','当前温度');
  temperature('math.pep6b-weather-span',3,19,'当天','19−3＝16 ℃。');
  temperature('math.compare-daily-ranges-without-mixing-observation-dates',-8,5,'周三','5−（−8）＝13 ℃。');
  temperature('math.bnu-seven-upper-cold',-11,4,'该地当天','4−（−11）＝15 ℃。');
  // Multiplication grids track signed terms, not geometric lengths.
  const expandGrid=(id,title,q,u,v,a,c,m,sgn,identity,why)=>inspect(id,title,q+' 每一格是行、列两项的乘积。格子只表示代数项。',['平方项','交叉项','合并'],k=>{
    const s=sgn===1?'＋':'−',sameSign=sgn!==0,
      h=[u,(sgn===-1?'−':'＋')+v],w=[u,s+v],
      z=[[a,s+m],[(sgn===-1?'−':'＋')+m,(sameSign?'＋':'−')+c]];
    return [mosaic(h,w,(i,j)=>[z[i][j],k===2||k===+(i!==j)?i===j?sky:mint:ice],{key:'×'}),
      k===0?'对角两项':k===1?'两项交叉乘积':'合并同类项',k===0?a:z[0][1],k===0?z[1][1]:z[1][0],k===2?identity:sameSign?'交叉项同号':'交叉项异号',
      k===0?'先看主对角线的 '+a+' 与 '+z[1][1]+'，还要核对另外两项。':k===1?'交叉项为 '+z[0][1]+' 和 '+z[1][0]+'，'+(sameSign?'需要相加。':'相加为零。'):'合并交叉项后，'+identity+'。'];
  },why);
  expandGrid('math.square-difference-factorization','x²−49 分解后一次项去了哪里？','49＝7²。检验 (x＋7)(x−7)。','x','7','x²','49','7x',0,'x²−49','两项交叉乘积为 −7x 和 ＋7x，正好抵消，得到 (x−7)(x＋7)。');
  expandGrid('math.quadratic-binomial-square-cross','(x＋4)² 中为什么有两个 4x？','把两个相同的括号作为行列。','x','4','x²','16','4x',1,'x²＋8x＋16','x²＋4x＋4x＋16＝x²＋8x＋16。');
  expandGrid('math.apply-product-formulas-for-near-round-number-arithmetic','99² 接近一万，正确的补偿项是什么？','把两个 99 都写成 100−1。','100','1','10000','1','100',-1,'9801','两个交叉项均为 −100，最后还要加 1，100²−2×100×1＋1＝9801。');
  expandGrid('math.factor-perfect-square-trinomial-by-checking-signed-middle-term','怎样核对 4x²−20x＋25？','由首末项取 2x 与 5，检验 (2x−5)² 的符号。','2x','5','4x²','25','10x',-1,'4x²−20x＋25','两个 −10x 合并为 −20x，分解为 (2x−5)²。');
  expandGrid('math.preserve-the-double-cross-term-in-squares-of-radical-binomial-sums','(√3＋√5)² 的根号会全消去吗？','根号相同的项相乘可化为数，不同项的乘积单独保留。','√3','√5','3','5','√15',1,'8＋2√15','平方项为 3 和 5，交叉项有两个 √15，结果为 8＋2√15。');
  expandGrid('math.uncover-the-two-cross-products-in-a-binomial-square','(x＋7)² 中一次项系数是多少？','让 x 分别乘到另一个括号里的 7。','x','7','x²','49','7x',1,'x²＋14x＋49','7x＋7x＝14x，因此 x 的系数是 14。');
  expandGrid('math.bnu-eight-upper-conjugate','(√17＋3)(√17−3) 还有根号项吗？','先看带根号的两个交叉乘积。','√17','3','17','9','3√17',0,'17−9＝8','异号交叉项相消，（√17）²−3²＝8。');
  expandGrid('math.bnu-eight-lower-diff','哪个乘积能还原 25x²−49？','用 5x 和 7 作为底数，乘开 (5x＋7)(5x−7)。','5x','7','25x²','49','35x',0,'25x²−49','＋35x 与 −35x 抵消，所以是 (5x−7)(5x＋7)。');
  expandGrid('math.bnu-eight-lower-middle','16a²−kab＋9b² 中的 k','用两份 (4a−3b) 检验中间项。','4a','3b','16a²','9b²','12ab',-1,'中项 −24ab','两个 −12ab 合为 −24ab，与 −kab 比较知 k＝24。');
  expandGrid('math.difference-square-match-signs','怎样从 9x²−16 找回两底数？','用 (3x＋4)(3x−4) 展开验证。','3x','4','9x²','16','12x',0,'9x²−16','（3x）²＝9x²，4²＝16，异号交叉项抵消，故为 (3x＋4)(3x−4)。');
  inspect('math.determine-missing-coefficient-or-constant-for-a-perfect-square','9z²＋mz＋25 的中间项有几个可能？','首末为 (3z)² 和 5²。将括号常数改为正或负。',['加 5','减 5'],k=>{
    const u=k?'−5':'＋5',t=k?'−15z':'＋15z';
    return [mosaic(['3z',u],['3z',u],(i,j)=>[i!==j?t:i?'25':'9z²',i===j?sky:mint],{key:'×'}),
      '(3z'+u+')²','平方项不变',k?'中项 −30z':'中项 ＋30z',k?'m＝−30':'m＝30','符号取决于两个底数的相对符号。交叉乘积各是 '+t+'，两项都要计入。'];
  },'一次式首项可整体取正，因为整体变号不改变平方。常数为 ±5，故 m＝±30。');
  movable('math.square-frame-four-tiles','围成方框的四片长方形','每片 7×3，按顺时针在 10×10 的方形中铺入。观察中心空隙。',2,0,4,1,v=>{
    const area=100-21*v;
    return [sq(63,22,110,ice,ink,1.4)+r(v,j=>at(118,77,b(-55,-55,77,33,tints[j],0,shades[j],1),1,j*90))+
      r(11,i=>l(63+i*11,22,63+i*11,132,'#54727e4d',.65)+l(63,22+i*11,173,22+i*11,'#54727e4d',.65))+
      (v===4?txt(118,82,'4×4',38):''),
      '外框 100','铺入 '+v+' 片','已占 '+v*21,'剩余 '+area,'铺入 '+v+' 片，覆盖面积为 '+v*21+'。'+(v===4?'中间边长 7−3＝4，面积 16。':'每次再扣除 21。')];
  },'10²−4×7×3＝100−84＝16。','片','铺入');
  inspect('math.bnu-seven-upper-border','五行五列扩成六行六列','给点阵补一列、一行，检查它们交会的角点。',['原图','补一列','再补一行'],k=>[
    grid(68,27,20,6,6,(x,y,i)=>{
      const col=i%6,row=Math.floor(i/6);
      return d(x,y,6,row===5?k===2?col===5?gold:teal:ice:col===5?k?blue:ice:smoke);
    }),'原有 25 点',k?'补列 5 点':'目标 36 点',k===2?'补行 6 点':'角点未补','新增 '+[0,5,11][k]+' 点','右下角只属于实际新增的一颗点。先添列 5 个，再添行 6 个。'
  ],'6²−5²＝11，或 5＋6＝11。');
  const findConsecutive=(id,title,q,delta,odd,initial,lo,hi,why)=>movable(id,title,q,initial,lo,hi,odd?2:1,v=>{
    const width=odd?2:1,n=v+width,s=109/n,area=n*n-v*v;
    return [sq(64,23,109,ice,teal)+sq(64,23,s*v,sky,blue)+b(64+v*s,23,width*s,109,warm,0)+b(64,23+v*s,v*s,width*s,mint,0)+
      txt(64+v*s*.5,27+v*s*.5,v+'²',v*s-5),
      v+' 和 '+n,n+'²−'+v+'²',width+'×'+(v+n)+'＝'+area,area===delta?'正好 '+delta:'目标 '+delta,
      '大数减小数固定为 '+width+'。平方差等于差乘和，即 '+width+'×('+n+'＋'+v+')＝'+area+'。'];
  },why,'','较小数');
  findConsecutive('math.recover-neighbouring-odd-squares-from-their-gap','哪两个连续正奇数的平方差为 56？','每次把两个数同时移动 2。蓝色是小正方形，外圈两条色带合成平方差。',56,true,11,5,29,'和为 56÷2＝28，差为 2，所以两数为 13、15。');
  findConsecutive('math.bnu-eight-lower-odd-square','连续正整数的平方差为 37','令较小数为 n、较大数为 n＋1。改变正方形边长，比较多出的一圈。',37,false,14,10,24,'(n＋1)²−n²＝2n＋1＝37，得 n＝18。');
  inspect('math.align-four-tail-digits-in-a-complementary-product','203×297，末段为什么要写四位？','203 和 297 的前段都为 2，末两位 03 与 97 相加为 100。',['算前段','算末段','四位对齐'],k=>[
    r(5,i=>tile(23+39*i,49,38,51,i===0?'6':k===2?'0291'[i-1]:k&&i>1?'291'[i-2]:'·',!i?sky:k===2&&i===1?sun:mint,ink,19))+
      txt(119,127,k?'3 × 97＝291':'2 × 3＝6',180),
    '前段 6','按万位对齐',k?'末段 291':'另算末段',k===2?'60291':'保留四位',
    '展开 (200＋3)(200＋97)，前面合成 40000＋200×100＝60000。再加末段 291，千位必须留 0。'
  ],'6×10000＋0291＝60291。');
  inspect('math.insert-parentheses-with-signed-groups-before-using-product-formula','负号后添括号，哪几项要变号？','展开各个候选式，把 b 和 c 的符号与原式逐项核对。',['a−(b＋c)','a＋(b−c)','a−(b−c)'],k=>{
    const signs=[['−b','−c'],['＋b','−c'],['−b','＋c']][k];
    return [ledger([['比较','b 项','c 项'],['原式','−b','＋c'],['展开',...signs]],(i,j)=>j===2&&i?signs[i-1]===['−b','＋c'][i-1]?mint:rose:null),
      'a−b＋c','括号外'+(k===1?'为正':'为负'),'a'+signs.join(''),k===2?'两项吻合':'符号不合',
      k===1?'括号前为正，内部符号不会改变，展开后两项都不符合。':'括号外为负，乘入后每一项都变号。应使括号内为 b−c。'];
  },'a−(b−c)＝a−b＋c。');
  movable('math.model-maximum-product-at-equal-parts-with-a-fixed-sum','两边和固定为十八，哪种长方形面积最大？','调整偏差 d，长宽为 9＋d、9−d。滑块按整数取样，结论也适用于满足 0≤d＜9 的实数。',3,0,8,1,v=>{
    const a=9+v,z=9-v;
    return [b(20,26,a*11,z*11,mint,0,teal,1.6)+r(a-1,i=>l(31+i*11,26,31+i*11,26+z*11,paper,.8))+
      r(z-1,j=>l(20,37+j*11,20+a*11,37+j*11,paper,.8)),
      '边长和 18',a+' × '+z,'81 − '+v*v,'面积 '+a*z,'两正数的积为 (9＋d)(9−d)＝81−d²。'+(v?'存在偏差，面积小于 81。':'d＝0 时平方最小，积最大。')];
  },'任意两正数和为 18，积至多 81，取 9 和 9 时达到。','','偏差 d');
  inspect('math.derive-difference-of-squares-by-rearranging-nonoverlapping-areas','切去角上的小方形，余下能拼成什么？','外框边长 9，右上小正方形边长 5。看余下两片拼成等宽长条。',['切去前','切去角','拼成长方形'],k=>{
    const x=74,y=30;
    return [k===2?tile(21,51,126,56,'9×4',sky)+tile(147,51,70,56,'5×4',mint):
      sq(x,y,90,ice,ink)+tile(x,y+50,90,40,'9×4',sky)+tile(x,y,40,50,'4×5',mint)+(k?'':tile(x+40,y,50,50,'5×5',warm)),
      '9² ＝ 81','5² ＝ 25',k===2?'(9＋5)×4':'81−25','剩余 56',
      k===2?'把 4×5 的小块旋转后拼到 9×4 旁边，形成长 14、宽 4 的长方形。':'右上角面积 25，余下两片分别为 36 和 20。'];
  },'9²−5²＝(9＋5)(9−5)＝56。');
  inspect('math.order-factorization-by-common-factor-before-a-quadratic-pattern','3x³−27x 应先提哪一项？','分别抽出 3 或 3x，检查括号里还能否继续分解。',['只提 3','提出 3x','平方差'],k=>{
    const rows=[['3','x³','−9x'],['3x','x²','−9'],['3x','x−3','x＋3']];
    return [ledger([k===2?['公因子','因子一','因子二']:['公因子','第一项','第二项'],rows[k]],(i,j)=>j?tints[i]:null)+
        txt(119,136,['3(x³−9x)','3x(x²−9)','3x(x−3)(x＋3)'][k],191),
      '3x³−27x',k?'提取 3x':'提取 3',k===0?'仍有公因子 x':k===1?'余式是平方差':'保留公因子',k===1?'符合第一步':'核对是否完整',
      ['只提出 3 时，括号里的每一项还含 x。','两项分别等于 3x 乘 x² 和 3x 乘 −9，提取 3x 后显出平方差。','进一步分解 x²−9 时不能漏掉先前提取的 3x。'][k]];
  },'先提出 3x 得 3x(x²−9)，再分解为 3x(x−3)(x＋3)。');
  inspect('math.factor-nested-differences-of-squares-and-retain-stopping-domain','z⁴−81 可以连续用几次平方差？','找出每次公式里两个被平方的整体。',['第一次','再看差式','乘回复核'],k=>{
    const rows=[['z²','9','z⁴−81'],['z','3','z²−9'],['z²','9','z⁴−81']];
    return [ledger([['A','B','A²−B²'],rows[k]],(i,j)=>j?tints[i]:null,{weights:[1,1,1.7]})+
      txt(119,134,['(z²−9)(z²＋9)','(z−3)(z＋3)','z⁴−9²'][k],189),
      '平方差',k===1?'只拆 z²−9':'把 z² 当整体','因子一 A−B','因子二 A＋B',
      k===1?'第一次分解中的 z²−9 还能用一次平方差。原来的 z²＋9 仍保留。':'第一次取 A＝z²、B＝9。两因式中的交叉项恰好相消。'];
  },'先作一次平方差，得到 (z²−9)(z²＋9)。');
  inspect('math.compute-triangle-area-from-three-sides-with-heron-qin-formula','三角形的半周长是哪一半？','三边为 7、8、9 厘米。沿三边展开成线段后对半分。',['三角形','展开周长','一半'],k=>{
    const {P}=fit(sides(7,8,9),132,83,118,79),[A,B,C]=P;
    return [!k?polygon(P,mint,ink)+txt((A[0]+B[0])/2,A[1]+15,9,28)+txt(...addV(mix(B,C),[16,1]),8,22)+txt(...addV(mix(A,C),[-14,2]),7,21):
      splitBar(23,41,192,31,[7,8,9],tints,[7,8,9])+
      splitBar(23,87,192,31,[12,12],k===2?[warm,ice]:[ice,ice],k===2?[12,12]:[]) +(k===2?l(119,27,119,127,ochre,1.8,'3 3'):''),
      '三边可围成','周长 24 厘米',k?'24 ÷ 2':'7＋8＋9',k===2?'s＝12 厘米':'再平分',
      '半周长是周长的一半，不是某一边的一半。'+(k===2?'s＝12 厘米，分别减去三边可得 5、4、3。':'')];
  },'s＝(7＋8＋9)÷2＝12 厘米。');
  movable('math.complete-a-square-of-an-adjacent-integer-product-using-the-unit-gap','为什么刚好多出一个 1？','令 u＝n(n＋1)。改变正整数 n，比较两平方之和与两倍乘积。',2,1,8,1,v=>{
    const u=v*(v+1),a=v*v,z=(v+1)**2,N=a+z;
    return [splitBar(22,39,192,33,[a,z],[sky,mint],[a,z])+splitBar(22,84,192,33,[u,u,1],[warm,warm,teal],[u,u,1])+
      txt(119,135,'末尾绿格恒为 1',189,ink,12),
      'u＝'+u,'平方和 '+N,'2u＝'+2*u,'相差 1',
      'n²＋(n＋1)²−2n(n＋1)＝[(n＋1)−n]²＝1。这里 '+a+'＋'+z+'＝'+2*u+'＋1。'];
  },'两项平方和等于 2u＋1，再加入 u² 得 (u＋1)²。','','n');
  movable('math.compute-hollow-column-mass-from-difference-of-square-areas','方管截面只有外圈是材料','外正方形边长 21 毫米，拖动内边长到 19 毫米。',17,13,20,1,v=>[
    sq(62,22,112,teal,ink,1.5)+sq(118-v*56/21,78-v*56/21,112*v/21,paper,ink,1.2)+
      txt(118,81,v+' mm',70)+txt(198,82,'21',31),
    '单位 mm²','21² − '+v+'²',(21+v)+' × '+(21-v),'面积 '+(441-v*v),'整个外正方形有 441 平方毫米，扣掉中间空心的 '+v*v+' 平方毫米，得到材料截面积。'
  ],'21²−19²＝40×2＝80 平方毫米。','mm','内边长');
  movable('math.compare-successive-markups-with-equal-average-rates','两次涨幅相加固定，终价会相同吗？','原价 100 元，两次涨幅合计 40%。改变首次涨幅，再对照 10% 与 30% 的题意。',10,0,40,5,v=>{
    const m=40-v,p=100+v,n=fmt(p*(1+m/100));
    return [bars([100,p,n],['原价','一次','两次'],{max:160,paint:i=>shades[i]}).g,
      '首涨 '+v+'%','再涨 '+m+'%','第二次基数 '+p,'终价 '+n+' 元','第二次按第一次调整后的 '+p+' 元计算。两次合计涨幅相加相同，复合结果还受到两涨幅乘积的影响。'];
  },'100×1.1×1.3＝143 元。','%','首次涨幅');
  inspect('math.factor-a-difference-of-squares-with-two-bracketed-bases','平方差中的两个括号怎样合并？','设 A＝x＋5，B＝x＋2。分别取差与和，观察常数。',['A−B','A＋B','相乘'],k=>[
    ledger([['操作','x 项','常数'],['A−B','x−x','5−2'],['A＋B','x＋x','5＋2']],(i,j)=>j&&(k===2||j===k+1)?tints[j-1]:null),
    'A²−B²',k===1?'两项均相加':'A−B＝3',k===0?'注意分配负号':'A＋B＝2x＋7',k===2?'k＝7':'看常数项',
    k===0?'差因式中 x 消去，5−2＝3。':'和因式中 5＋2＝7，故乘积是 3(2x＋7)。'
  ],'A²−B²＝(A−B)(A＋B)＝3(2x＋7)，k＝7。');
  movable('math.reversed-denominators-difference-squares','分母互为相反数，约分后能取 4 吗？','查看 x²/(x−4)＋16/(4−x)。改变 x 到 4 或附近，检查原分母和化简结果。',3,0,8,1,v=>{
    const ok=v!==4;
    return [ledger([['比较','代入结果'],['x−4',v-4],['4−x',4-v],['原式',ok?v+4:'无意义']],(i,j)=>j&&i?ok?mint:rose:null),
      'x＝'+v,'分母互为相反数',ok?'分子 x²−16':'分母为零',ok?'x＋4＝'+(v+4):'不能代入',
      ok?'第二项变为 −16/(x−4)，分子可分解为 (x−4)(x＋4)，约去非零公因式。':'x＝4 时两个分母都为零，不能拿化简后的 8 作为原式值。'];
  },'化简结果为 x＋4，仍要保留 x≠4。','','x');
  movable('math.solve-an-equality-of-two-squares-by-keeping-both-sign-relations','两式平方相同，原式是否一定相同？','用数轴上的点表示 U＝x＋2 与 V＝3x−4，试取 0.5 和 3。观察到零的距离。',1,-1,4,.5,v=>{
    const a=v+2,z=3*v-4,x=n=>119+11*n;
    return [dashedLine(119,20,119,131,ink)+r(2,j=>{const n=j?z:a,y=51+j*60;
      return l(28,y,210,y,smoke,1.6)+l(119,y,x(n),y,shades[j],4)+mark([x(n),y],shades[j],5)+txt(119,y-14,(j?'V':'U')+' ＝ '+n,127);}),
      '到零的距离','|U|＝'+Math.abs(a),'|V|＝'+Math.abs(z),a===z?'U＝V':a===-z?'U＝−V':'距离不同',
      '平方相等即到零的距离相等。'+(a===z?'两数相同。':a===-z?'两数互为相反数。':'试一试两种不同的重合方式。')];
  },'（U−V）（U＋V）＝0，因此 x＋2＝3x−4 或 x＋2＝−3x＋4。','','x');
  movable('math.compute-annular-sector-area-and-boundary-with-two-radii-and-one-angle','四分之一圆环怎样去掉内扇形？','外半径固定为 8，圆心角 90°。改变内半径，回到题中的 4。',4,1,7,1,v=>{
    const O=[67,130],s=13,n=64-v*v;
    return [arcPath(O,8*s,-90,0,teal,0,true)+arcPath(O,v*s,-90,0,paper,0,true)+arcPath(O,8*s,-90,0,ink,1.6)+
      arcPath(O,v*s,-90,0,ink,1.6)+l(67,26,67,130,ink,1.6)+l(67,130,171,130,ink,1.6)+
      txt(46,83,8,27)+txt(185,93,'90°',56)+handle([67+v*s,130],s),
      '外半径 8','内半径 '+v,'(64−'+v*v+')π/4',fraction(n,4)+'π',
      '两扇形圆心角相等，均占整圆的四分之一。外扇形减内扇形，得 '+fraction(n,4)+'π 平方单位。'];
  },'π(8²−4²)÷4＝12π。','','内半径');
  return labs;
})();
