// R853. Each activity below is bound to an audited lesson ID. The subject
// catalog supplies the page reference, never the graded exercise or answer.
const atlasPlusLabs=(()=>{
  const models={};
  const el=(tag,cls='',s='')=>{const n=document.createElement(tag);n.className=cls;n.textContent=s;return n};
  const button=(s,fn,cls='')=>{const b=el('button',cls,s);b.type='button';b.onclick=fn;return b};
  const tiny=(s,n=16)=>s.length>n?s.slice(0,n-1)+'…':s;
  const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
  const round=n=>Math.round(n*100)/100,lim=(n,a,b)=>Math.min(b,Math.max(a,n));
  const ink='#12414d',dark='#113a53',blue='#146d80',ice='#cae8df',mint='#8cc5a9',pine='#186b5c',gold='#efbc5b';
  const red='#9d462e',clay='#d9835e',paper='#fffbf0',sand='#e4c498',stone='#9d8366',faint='#ecf4ea';
  const rect=(x,y,w,h,c,r=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'"/>';
  const dot=(x,y,r,c,s='none',sw=1)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" stroke="'+s+'" stroke-width="'+sw+'"/>';
  const oval=(x,y,a,b,c,s='none',sw=1)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="'+c+'" stroke="'+s+'" stroke-width="'+sw+'"/>';
  const path=(d,c='none',s='none',sw=1,dash='')=>'<path d="'+d+'" fill="'+c+'" stroke="'+s+'" stroke-width="'+sw+'" stroke-dasharray="'+dash+'" stroke-linecap="round" stroke-linejoin="round"/>';
  const line=(x,y,u,v,c=ink,w=1.5,d='')=>path('M'+x+' '+y+'L'+u+' '+v,'none',c,w,d);
  const txt=(x,y,s,c=ink,n=14,anchor='middle')=>'<text x="'+x+'" y="'+y+'" text-anchor="'+anchor+'" font-size="'+n+'" fill="'+c+'" font-weight="600">'+esc(s)+'</text>';
  const group=(x,y,s,k=1,angle=0)=>'<g transform="translate('+x+' '+y+') rotate('+angle+') scale('+k+')">'+s+'</g>';
  const pill=(x,y,w,s,c=ink,t=paper)=>rect(x-w/2,y-14,w,28,c,8)+txt(x,y+5,s,t);
  const tap=(i,k,s)=>'<g data-ap-field="'+i+'" data-ap-value="'+k+'">'+s+'</g>';
  const grip=(x,y,i=0,vert=false)=>'<g data-ap-grip="'+i+'" class="'+(vert?'ap-vertical':'')+'">'+
    group(x,y,dot(0,0,12,gold,dark,1.6)+path('M-3-4L-7 0L-3 4M3-4L7 0L3 4','none',ink,2)+dot(0,0,18,'transparent'),1,vert?90:0)+'</g>';
  const rail=(v,i=0,y=191)=>line(24,y,336,y,stone,4)+line(24,y,24+312*v,y,pine,4)+grip(24+312*v,y,i);
  const focus=()=>el('div','ap-figure');
  // Pointer capture stays on the frame. Replacing the illustration while
  // dragging cannot lose a pointer. Each grip has an equivalent native range.
  function stage(frame,note,art,h=216){
    frame.innerHTML='<svg viewBox="0 0 360 '+h+'" role="img" aria-label="'+esc(note)+'">'+art+'</svg>';
  }
  function gestures(frame,set,move){
    let drag=null;
    const update=e=>{
      if(drag!==e.pointerId)return;
      const svg=frame.querySelector('svg');
      const pos=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());
      move(frame.dataset.axis,pos.x,pos.y);
    };
    frame.onpointerdown=e=>{
      const g=e.target.closest('[data-ap-grip]');
      if(!g||drag!==null||e.button!==0)return;
      frame.dataset.axis=g.dataset.apGrip;drag=e.pointerId;
      frame.setPointerCapture(drag);update(e);
    };
    frame.onpointermove=update;
    frame.onpointerup=frame.onpointercancel=frame.onlostpointercapture=e=>{if(drag===e.pointerId)drag=null};
    frame.onclick=e=>{
      const t=e.target.closest('[data-ap-field]');
      if(t)set(+t.dataset.apField,+t.dataset.apValue);
    };
  }

  // Original icons for a working desk. No icon is a facsimile or primary source.
  const glyphs={
    book:()=>path('M-29-22Q-17-26 0-18Q18-26 29-22V20Q15 17 0 25Q-14 17-29 20Z',paper,stone,2)+
      line(0,-18,0,24,stone,1.5)+repeat(5,i=>line(-23,-14+i*6,-6,-11+i*6,stone,1.6)+line(6,-11+i*6,23,-14+i*6,stone,1.6)),
    tablet:()=>rect(-21,-29,42,58,sand,7)+rect(-18,-27,36,50,paper,6)+repeat(4,j=>repeat(5,i=>group(-12+j*8,-19+i*8,path('M-2-2H2M0-4V2M-3 2L1 0L3 2','none',stone,1.2))))+rect(6,11,10,9,red,1),
    paper:()=>rect(-24,-24,48,49,paper,4)+rect(-27,-29,54,7,stone,3)+rect(-27,22,54,7,stone,3)+repeat(4,i=>rect(-16,-15+i*7,29-i%2*9,2.7,stone,1))+rect(5,5,12,12,red,2),
    vase:()=>path('M-13-24Q-8-15-20-8Q-28-3-22 11L-12 26H12L22 11Q28-3 20-8Q8-15 13-24Z',clay,red,2)+
      oval(0,-25,15,4,red,sand,3)+path('M-21-4Q0 2 21-4M-20 12Q0 18 20 12','none',sand,3)+repeat(5,i=>dot(-16+i*8,5,2.7,red)),
    time:()=>dot(0,0,26,paper,stone,4)+repeat(12,i=>group(0,0,line(0,-22,0,-17,stone,2),1,30*i))+
      path('M0-12V0L13 6','none',ink,3)+dot(0,0,3,red),
    bank:()=>rect(-26,-14,52,7,sand,2)+repeat(4,i=>rect(-22+13*i,-7,6,26,paper,2))+rect(-27,19,54,7,sand,2)+path('M-30-15L0-32L30-15Z',clay)+dot(0,-22,3,paper),
    ship:()=>path('M-30 11H30L21 23H-19Z',clay,red,2)+path('M-3-30V10M-22-18H18','none',stone,3)+
      path('M-5-27L-26 5H-5ZM0-23Q23-13 21 5H0Z',paper)+path('M-30 23Q-17 30 0 23T31 23','none',blue,3),
    shield:()=>path('M0-31Q10-21 24-22Q25 16 0 31Q-25 16-24-22Q-12-21 0-31Z',red,sand,3)+path('M0-26Q12-17 19-18Q20 8 0 25Z',clay)+dot(0,0,7,gold,stone,2),
    map:()=>path('M-29-23L-8-16L9-24L29-18V26L9 20L-9 26L-29 18Z',paper,stone,1.6)+path('M-9-16V26M9-23V20','none',sand,2)+
      path('M-25 4Q-6-9 0 4Q10 13 21-8','none',blue,2.5,'3 3')+dot(-24,4,4,red)+dot(21,-8,4,red),
    chart:()=>rect(-25,-26,50,52,paper,6)+repeat(4,i=>rect(-20+i*10,15-[21,14,28,35][i],7,[21,14,28,35][i],i%2?blue:pine,2))+line(-22,18,21,18,stone,2),
    people:()=>repeat(3,i=>group((i-1)*18,i===1?-8:1,dot(0,-8,8,[clay,gold,mint][i])+path('M-10 20V9Q0-3 10 9V20Z',[clay,gold,mint][i],ink,1.5))),
    forge:()=>rect(12,-30,11,40,clay,2)+path('M-28 23V-8L-10-18V-8L6-18V-8L26-15V23Z',paper,stone,2)+repeat(4,i=>rect(-22+i*12,1,7,12,pine,1)),
    field:()=>path('M-30-5L0-21L30-5L0 15Z',mint,pine,2)+path('M-30-5V4L0 24V15ZM0 15V24L30 4V-5Z',sand,stone,1.5)+repeat(4,i=>line(-21+i*6,-9-i*3,8+i*6,10-i*4,pine,2)),
    coin:()=>dot(0,0,27,gold,stone,2)+dot(0,0,22,'none',stone,2)+rect(-8,-8,16,16,dark,2)+repeat(4,i=>group(0,0,rect(-4,-19,8,6,stone,1),1,90*i))
  };
  const icon=(type,x,y,k=1)=>group(x,y,(glyphs[type]||glyphs.paper)(),k);

  function slider(text,min,max,fn){
    const wrap=el('label','ap-rail'),input=el('input'),val=el('b');
    input.type='range';input.min=min;input.max=max;
    input.setAttribute('aria-label',text);
    input.oninput=()=>fn(input.valueAsNumber);
    val.setAttribute('aria-hidden','true');
    wrap.append(el('span','',text),input,val);
    return {wrap,input,show:(v,s)=>{input.value=v;input.setAttribute('aria-valuetext',s);val.textContent=s}};
  }
  function activity(id,title,prompt,fields,draw,presets=[],drag=null){
    if(Array.isArray(id)){for(const key of id)activity(key,title,prompt,fields,draw,presets,drag);return}
    const model='atlas-plus';
    function run(root,result){
      const wrap=el('section','ap-single'),pic=focus(),picks=el('div','ap-tools');
      const note=el('p','ap-lead',prompt);
      wrap.append(note,pic,picks);
      const bars=fields.map(([label,min,max,initial,format,step=1],i)=>{
        const control=slider(label,min,max,v=>set(i,v));control.input.step=step;
        wrap.append(control.wrap);return control;
      });
      const defaults=fields.map(f=>f[3]),values=defaults.slice();
      function paint(){
        const [art,text]=draw(...values);
        stage(pic,title+'。'+text,art);
        result.textContent=text;
        bars.forEach((bar,i)=>{
          const f=fields[i][4],v=values[i];bar.show(v,typeof f==='function'?f(v):v+(f||''));
        });
      }
      function set(i,v){
        const [,lo,hi,,,step=1]=fields[i];
        values[i]=lim(lo+Math.round((v-lo)/step)*step,lo,hi);paint();
      }
      gestures(pic,set,(key,x,y)=>{
        const i=+key;
        const [,lo,hi]=fields[i];
        set(i,drag?drag(i,x,y,values):lo+(x-24)*(hi-lo)/312);
      });
      for(const [label,change] of presets)picks.append(button(label,()=>{
        change(...values).forEach((v,i)=>{if(v!=null)set(i,v)});
      }));
      if(!presets.length)picks.remove();
      const geog=window.humanities?.find(c=>c.name==='geography');
      const entry=geog?.tasks?.[id]||geog?.more?.[id];
      if(entry?.book){
        const detail=el('details','ap-fold');
        const line=entry.book.slice(0,2).join(' · ');
        detail.append(el('summary','','对照教材与探究目标'),el('p','',line),el('p','',entry.goal||entry.title));
        wrap.append(detail);
      }
      root.append(wrap);paint();
    }
    if(models[id])throw Error('Duplicated geographic activity: '+id);
    models[id]={model,title,run};
  }
  const paperDesk=()=>rect(0,0,360,216,faint)+repeat(10,i=>path('M0 '+(10+i*21)+'H360','none','#8f704311',1));
  const wood=()=>rect(0,0,360,216,dark)+repeat(7,i=>path('M0 '+(20+i*33)+'Q210 '+(7+i*33)+' 360 '+(22+i*33),'none','#ffffff0a',2));
  const marker=(i,n)=>rail(n?i/n:0);
  const tabs=(label,names,v=0)=>[label,0,names.length-1,v,i=>names[i]];
  const target=(i,k,x,y,w,label,c=ink)=>tap(i,k,pill(x,y,w,label,c));

  const northArrow=(x,y)=>group(x,y,dot(0,0,19,paper)+path('M0-17L-6 5L0 0L6 5Z',red)+txt(0,14,'北',ink,11));
  const terrain=()=>rect(0,0,360,216,'#dde2c4')+repeat(7,i=>path('M0 '+(20+i*10)+'Q65 '+i*9+' 135 '+(55+i*12)+'T360 '+(55+i*7),'none','#afc49b',1));
  const fort=(x,y,s=1)=>group(x,y,path('M-20 17L-15-9H15L20 17Z',sand,stone,2)+
    path('M-19-9V-20H-10V-14H-4V-20H4V-14H10V-20H19V-9Z',stone)+
    path('M-6 17V6Q0-4 6 6V17Z',dark)+rect(-12,-6,5,7,dark,1)+rect(7,-6,5,7,dark,1),s);
  const arrow=(x,y,u,v,c=blue)=>{
    const d=Math.atan2(v-y,u-x);
    return line(x,y,u,v,c,3)+group(u,v,path('M1 0L-11-6L-8 0L-11 6Z',c),1,d*180/Math.PI);
  };
  const hill=(x,y,s=1)=>group(x,y,path('M-28 14L0-23L28 14Z','#a58a67')+path('M-12-7L0-23L12-7L0-10Z',paper),s);
  const sapling=(x,y,s=1)=>group(x,y,line(0,1,0,-16,stone,4)+dot(-4,-13,6,pine)+dot(5,-14,8,'#739e69')+dot(0,-20,7,pine),s);
  const home=(x,y,s=1)=>group(x,y,rect(-11,-16,22,16,paper)+path('M-15-15L0-26L15-15Z',red)+rect(-4,-11,7,11,blue),s);
  const sun=(x,y)=>dot(x,y,14,gold)+repeat(8,i=>group(x,y,line(0,18,0,22,gold,3),1,i*45));
  const rain=(x,y,count)=>repeat(count,i=>line(x+i*7,y,x+i*7-4,y+11,blue,2.2));
  const cloud=(x,y)=>group(x,y,oval(0,1,29,11,paper)+dot(2,-8,12,paper)+dot(-15,-4,10,paper));

  const named=(name,labels,v=0)=>tabs(name,labels.split('/'),v);
  const aqua='#58a9bf',sky='#d2eaf2',sea='#126389',leaf='#7bb383',peach='#ffe9cb';
  const mountain=(x,y,s=1)=>group(x,y,path('M-32 21L-13-9L-4 0L9-24L32 21Z',stone)+path('M3-12L9-24L16-10L10-15Z',paper),s);
  const sunIcon=(x,y,s=1)=>group(x,y,sun(0,0),s);
  const spot=(i,k,x,y,label,which=0)=>tap(which,i,dot(x,y,13,k===i?gold:paper,ink,1.7)+txt(x,y+5,label,ink));
  const pin=(x,y)=>group(x,y,path('M0 1Q-18-20-13-28A14 14 0 0 1 13-28Q18-20 0 1',red,paper,2)+dot(0,-23,5,paper));
  const picks=(n,i=0)=>[['下一处',(...v)=>one(i,(v[i]+1)%n)],['上一处',(...v)=>one(i,(v[i]+n-1)%n)]];
  const one=(i,v)=>[...Array(i),v], flip=(i=1,label='切换图层')=>[label,(...v)=>one(i,1-v[i])];

  // A transect is a schematic ordering, not a political outline. Reading
  // from either end changes the traversal while keeping each point fixed.
  function track(ids,title,type,ends,names,notes,lesson){
    const labels=names.split('/'),desc=notes.split('/'),last=labels.length-1;
    const vertical=type==='coast'||type==='meridian',river=type==='stream',water=type==='ocean'||type==='coast';
    if(labels.length!==desc.length)throw Error(title);
    activity(ids,title,lesson+' 点击序号或拖动金色探针，再反向读图。相对位置示意，间距不表示实测距离。',
      [['观察次序',1,last+1,1,' 站'],tabs('读图方向',ends.split('/'))],(n,rev)=>{
        const k=rev?last-n+1:n-1;
        const point=i=>vertical?[102+18*Math.sin(i*2.2),27+i*158/last]:[36+i*288/last,106+[9,-18,14,-8,10][i%5]];
        let art=vertical?terrain():water?rect(0,0,360,216,sky):terrain();
        if(type==='coast')art+=path('M130 0Q94 20 105 69T89 127T118 216H360V0Z',aqua);
        if(type==='meridian')art+=repeat(5,i=>mountain(62,30+i*38,.63))+northArrow(28,27);
        if(type==='ocean')art+=rect(0,88,360,128,aqua);
        if(type==='stream')art+=mountain(28,36,.83)+path('M334 49Q300 111 343 166H360V49Z',aqua);
        const linePath='M'+point(0).join(' ')+repeat(last,i=>'L'+point(i+1).join(' '));
        art+=path(linePath,'none',river?blue:paper,10)+path(linePath,'none',river?ice:ink,2,'6 4');
        for(let i=0;i<=last;i++){
          const [x,y]=point(i),n=rev?last-i:i;
          if(i<last){
            const [u,v]=point(i+1),p=river?.38:rev?.64:.36,q=river?.64:rev?.36:.64;
            art+=arrow(x+(u-x)*p,y+(v-y)*p,x+(u-x)*q,y+(v-y)*q,river?paper:red);
          }
          art+=tap(0,n+1,dot(x,y,13,k===i?gold:paper,ink,2)+txt(x,y+5,n+1)+
            (vertical?pill(225,y,173,labels[i],k===i?ink:paper,k===i?paper:ink):
              txt(lim(x,labels[i].length*7+5,355-labels[i].length*7),i%2?y-25:y+37,labels[i],ink,13)));
        }
        if(vertical)art+=line(337,27,337,185,ink,3)+grip(337,point(k)[1],0,true);
        else art+=pill(180,22,170,ends.split('/')[rev],ink)+line(36,190,324,190,ink,4)+grip(point(k)[0],190);
        return [art,'第 '+n+' 站 · '+labels[k]+'。'+desc[k]+(river?'白色箭头始终表示水流，逆向读图时只改变读图顺序。':'本次从'+labels[rev?last:0]+'读到'+labels[rev?0:last]+'。')];
      },[['沿线移动',n=>[n%(last+1)+1]],['在原地换方向',(n,r)=>[last+2-n,1-r]],['回到起点',()=>[1]]],
      (i,x,y,[n,rev])=>1+last*(rev?1-(vertical?(y-27)/158:(x-36)/288):(vertical?(y-27)/158:(x-36)/288)));
  }
  track(["geography.coast-sea-sequence","geography.sea-coast-labels"],'沿海岸换方向读邻海','coast','由北向南/由南向北','渤海/黄海/东海/南海',
    '山东、辽宁都有岸段临渤海。/山东半岛也临黄海，一省可以临多个海域。/浙江沿海可与东海注记对读。/从广东南部海岸向海一侧查看南海。',
    '左侧示意陆地，右侧示意海域。沿海而行，换方向后哪些位置关系不变？');
  track(["geography.duku-altitude-route"],'跨越天山的公路','meridian','北向南/南向北','独山子/天山山区/库车',
    '独山子位于天山北侧。/路线需要经过山地，实际高度要核对沿程剖面。/库车位于天山南侧。',
    '确定独库公路南北两端，观察局部弯道能否改变总体方向。');
  track(["geography.china-position-and-coastal-neighbor-relations","geography.xiang8-upper-continent-ocean-frame"],'大洲与大洋的双重参照','ocean','由西向东/由东向西','亚洲内陆/中国东部/太平洋',
    '从亚洲内部向东观察我国所在位置。/联系亚洲大陆东部与太平洋西岸这两个参照描述位置。/从太平洋向西看亚洲东部，可建立海陆方位关系。',
    '上北下南，用相邻大陆和大洋说出中国的海陆位置。蓝底仅为方位导引。');
  track(["geography.asia-land-ocean-sort"],'陆上分界与濒海方向','ocean','由西向东/由东向西','欧洲/乌拉尔山脉/亚洲东部/太平洋',
    '欧洲与亚洲同处亚欧大陆。/乌拉尔山脉是亚欧分界线的组成部分。/向东看亚洲与太平洋的位置关系。/亚洲东临太平洋，濒海方向与陆上洲界的作用不同。',
    '跟踪一条概念横线，区分陆上相邻与海陆相邻。');
  track(["geography.continent-ocean-distribution-relative-positions"],'由相邻大陆定位大洋','ocean','向东绕行/向西绕行','亚洲东侧/太平洋/美洲/大西洋/欧洲西侧',
    '从亚洲东岸向东是太平洋。/太平洋介于亚洲、大洋洲与美洲之间。/美洲两侧分别临太平洋和大西洋。/大西洋介于美洲与欧洲、非洲之间。/欧洲西临大西洋。',
    '把不同纬度的大洲简化成一条联系带。跨越地图边缘仍可用相邻关系定位。');
  track(["geography.asian-subregions-relative-direction"],'亚洲内部的相邻分区','meridian','北向南/南向北','北亚/东亚/东南亚',
    '以东亚为参照，北亚在其北侧。/东亚可与北亚、东南亚的位置相对照。/从东南亚向北观察东亚。',
    '节选三个相邻分区，分区沿线只表达大致南北关系，其余分区另查课本图。');
  track(["geography.locate-the-americas-from-neighbouring-oceans"],'美洲的南北定位','meridian','北向南/南向北','北美洲/巴拿马运河/南美洲',
    '西临太平洋、东临大西洋，位于两洲中的北部。/以巴拿马运河作为两洲分界。/同样西临太平洋、东临大西洋，需借南北位置辨认。',
    '比较两洲东西两侧的海域，再加入南北相对位置。');
  track(["geography.regional-name-and-equator"],'沙漠边缘和赤道','meridian','北向南/南向北','撒哈拉沙漠/沙漠以南北段/赤道/非洲南部',
    '区域名称中的方位以沙漠为参照。/这一带在撒哈拉以南，也可位于赤道以北。/赤道才是南北半球分界。/这一带位于撒哈拉沙漠和赤道以南。',
    '以北向为上方，分别把沙漠南缘与赤道当成参照。');
  track(["geography.taiwan-strait-island-location-and-historical-map-evidence"],'台湾岛与两侧海域','ocean','西向东/东向西','福建沿岸/台湾海峡/台湾岛/太平洋',
    '隔台湾海峡与台湾岛相望。/台湾海峡位于福建与台湾岛之间。/台湾岛位于祖国东南海域，西隔海峡与福建相望。/台湾岛东临太平洋。',
    '按大陆沿海到岛屿东侧的方向阅读相对位置。历史联系另查各时期文献和时间线。');
  track(["geography.river-course-divisions"],'沿黄河从源头到入海口','stream','顺流读图/逆流读图','源区/河口镇/桃花峪/渤海',
    '上游从源头延伸至河口镇。/河口镇是上游与中游分界，名称中虽有河口，位置仍在内陆。/桃花峪是中游与下游分界。/黄河下游最终注入渤海。',
    '结合两个分界地点标示河段。图面横向表示沿程顺序。');
  track(["geography.plateau-river-headwaters","geography.river-archaeology","geography.yangtze-location"],'沿长江连接高原、盆地与海洋','stream','顺流读图/逆流读图','青藏高原/四川盆地/中下游平原/东海',
    '长江发源于青藏高原，源区位置不能代表全河。/三星堆所在的四川盆地位于长江流域上游。/良渚所在区域可放在长江三角洲观察，空间先后不能当作年代先后。/长江流入东海，河口连接内河航运和沿海地区。',
    '横向依次表示沿程地区，文化遗址名称用于区域定位，未标作干流站点。');
  track(["geography.gded8-upper-supply"],'东深供水的供受关系','stream','沿供水方向/逆向溯源','东江水源/输水工程/香港用水端',
    '水源来自东江。/输水设施把水源与受水地区联系起来。/香港是受水地之一，实际供水量须核对有时段的运营资料。',
    '选取供港联系示意，未绘全部受水地和工程节点。');
  track(["geography.energy-flow","geography.pipeline-links","geography.tarim-energy-corridor-and-land-constraints","geography.xiang8-upper-oilfield-location"],'天然气从盆地到用户','land','顺输送方向/逆向查来源','塔里木盆地/管道沿线/东部用气地',
    '塔里木盆地提供气源，气田位置与盆地范围不同。/沿线运输需考虑地形和用地限制，经过某地不等于全部在当地消费。/接收地需要有实际供气或用气记录支持。',
    '用西气东输的一条供需关系示意，逆向读图只为追溯气源，未画真实管线。');
  track(["geography.slope-stream","geography.beijing-plain-mountain-gateway-and-water-conditions"],'北京西北和东南的地势','land','西北向东南/东南向西北','西北山地/山前过渡/东南平原',
    '西北地势较高，先定位山地。/谷地走向会影响局部流向，河道可能转弯。/平原地势相对较低，结合河网判断总体水流方向。',
    '沿斜向观察线比较北京高低地势。箭头标出读图方向，水流受实际地形约束。');
  track(["geography.north-relief-lowlands"],'辨认北方的两大平原','meridian','向南观察/向北观察','东北平原/燕山一带/华北平原',
    '东北平原可借大兴安岭、长白山等参照定位。/燕山以南可寻找华北平原，以北先核对其他山地和区域。/华北平原位于太行山以东、燕山以南。',
    '只示意所选区域的相对次序，中间地形已简化。');

  // Trace a named link and then hide one leg of the evidence. A chain
  // describes the selected example, never a universal process.
  const forms={农:'field',人:'people',文:'book',制:'forge',运:'ship',地:'map',数:'chart',合:'paper',城:'bank',资:'coin',档:'tablet'};
  function chain(ids,title,icons,places,links,evidence,limit){
    const labels=places.split('/'),actions=links.split('/'),facts=evidence.split('/');
    activity(ids,title,'沿示例关系图核对起点、衔接点和去向。拖动探针，再取下其中一段的记录，检查还可说明什么。箭头表达联系，不按地理方位绘制。',
      [tabs('核对环节',labels),named('缺失记录','完整/前段/后段')],(k,m)=>{
        let art=wood()+txt(180,24,'联系示意 · '+['两段可查','缺前段','缺后段'][m],paper,14);
        for(let i=0;i<2;i++){
          const x=55+i*125;
          art+=m===i+1?line(x+29,100,x+96,100,clay,2,'5 5'):arrow(x+29,100,x+96,100,gold);
          art+=txt(x+62,69,m===i+1?'待核':actions[i],m===i+1?ice:gold,13);
        }
        art+=repeat(3,i=>{
          const x=55+i*125;
          return tap(0,i,dot(x,100,29,i===k?gold:'#2c5d68',ice,1)+icon(forms[icons[i]],x,100,.61)+txt(x,153,labels[i],i===k?gold:paper,13));
        })+line(55,188,305,188,ice,3)+grip(55+k*125,188);
        const loss=m?'缺少“'+actions[m-1]+'”的记录，不能据另一个环节补出整条联系。':'';
        return [art,labels[k]+' · '+facts[k]+'。'+loss+limit];
      },[['追踪下一环',k=>[(k+1)%3]],['改变证据',(k,m)=>[k,(m+1)%3]],['补回记录',k=>[k,0]]],(i,x)=>(x-55)/125);
  }
  chain(["geography.audit-which-side-provides-each-input-in-an-interregional-partnership"],'闽宁协作中的角色','人制资','技术提供方/当地转化方/产品市场','技术支持/产销对接','先找提供的技术/核查技术在哪落地/另看产品去向','同一地区在不同项目中承担的角色可变化。');
  chain(["geography.chengyu-town-rural-links","geography.neighbor-contact-evidence","geography.pep-seven-upper-local-world","geography.regional-cooperation-proof"],'把相邻两地的联系落到记录','农运城','周边乡村/货运线路/中心城市','发货/到货','查农产品发货记录/核对运单两地与日期/查城市市场签收记录','景观差异或位置邻近只能提示可能的联系。');
  chain(["geography.computing-location-survey"],'东数西算调查','城档制','东部需求/网络调度/西部算力','发出任务/调配算力','先查业务需求/核对跨地任务记录/核对能源和算力条件','能源充足与实际承接计算任务分别取证。');
  chain(["geography.cross-strait-economic-links-and-service-evidence","geography.heritage-across-strait"],'两岸往来分类','人人文','一地团组/跨海往来/另一地活动','人员往来/参与活动','查团组来源/客运记录说明出行/核实文化活动内容','经济往来要另查货运与产业项目，勿用活动次数代替货量。');
  chain(["geography.delta-industry","geography.train-route-and-trade"],'生产与外运','制运资','生产基地/跨区班列/外地市场','装车/交付','核对工厂产量/追踪有日期的连续运单/出口销售还要查订单与收货记录','线路开通、生产数量与实际外销数量分开统计。');
  chain(["geography.energy-project-cooperation"],'亚马尔项目的三组资料','地合运','建设地点/项目合作/产品运输','条件核查/组织外运','核实当地环境和建设条件/查各参与方的协议与任务/追查产品实际运输','当地自然条件不能直接证明发生了国际合作。');
  chain(["geography.gded7-upper-dialogue","geography.gded8-upper-exchange"],'怎样确认双向学习','文人文','一方经验/共同活动/另一方实践','分享/采用','查具体经验来源/找两方共同参与的记录/核查实际吸收和应用','若要说明相互学习，再查反向分享与应用的实例。');
  chain(["geography.gded8-upper-cluster","geography.gded8-upper-research","geography.research-district"],'从科研到生产','文制数','研发团队/园区企业/创新产品','技术转化/试制验证','看研发人员和项目资料/查看联合试制记录/核对产品及性能证明','空间集中不能代替协作证据，人员规模也不能代替成果。');
  chain(["geography.gded8-upper-labels","geography.gded8-upper-shrimp","geography.xiang8-upper-fishing-map"],'水产品从哪里来','农制资','养殖基地/加工厂/超市','供应对虾/包装出售','看原料产地/看加工地址和批次/查销售地点与标签','加工地与销售地可以不同于养殖地。');
  chain(["geography.gded8-upper-support","geography.hengqin-campus"],'跨地共建能说明什么','城合数','参与地区/共建平台/运行记录','共同立项/投入使用','列出项目涉及的地区/找教育或园区合作协议/比对实际培训或就业记录','协议、平台和运行成果各有凭据。');
  chain(["geography.hk-macao-supply","geography.trade-service-evidence"],'生活供应和商贸服务','农运资','内地物资/港澳市场/商贸服务','供应/商贸对接','按品种核对供货量/调查货运与装卸记录/查展会对接和服务合同','还可追踪港澳面向内地的服务，货运量和服务次数分开比较。');
  chain(["geography.midstream-chain"],'长江中游的衔接作用','制制资','上游零部件/中游加工/下游市场','运输/销售','追溯零部件出厂地/核对加工企业收货与发货两端/查销售去向','中游的联系作用需要来自两端的交易记录。');
  chain(["geography.nonneighbor-exchange"],'隔海相望的地区如何往来','地运地','起运地区/远洋运输/目的地区','出港/到港','从地图辨认起点/查看航线与航次/核实货物抵达','不直接相邻的地区也可能通过航运等方式联系。');
  chain(["geography.place-research-component-and-assembly-roles-on-a-cooperation-map","geography.track-which-production-and-service-costs-in-a-supplier-diagram-are-assigned-to-the-same-object"],'一辆车的地区分工','文制制','北京总部/天津环节/河北环节','研发衔接/提供零件','企业案例中总部承担研发/天津参与零部件研发生产/河北承担组装','以课内企业为例。各地的费用还要按支出表逐项核对。');
  chain(["geography.separate-cultural-origin-from-present-practice-on-a-place-evidence-map","geography.separate-cultural-practice-and-shared-distribution-evidence"],'文化来源与今天的活动场所','地人文','来源线索/传播者/今天的活动地','携带/本地开展','先查有日期的起源资料/追踪人员与交流记录/现场图像可以定位活动场合','今天举行活动的地点不能单独证明文化最早来源。');
  chain(["geography.separate-historical-northeast-migration-routes-from-movement-totals"],'从关内到东北','人地地','关内出发/经山海关/东北定居','陆路迁移/到达','先查迁出地/山海关是所选陆路节点/查迁入和定居记录','另有水路等路径。路线条数不能代替人数。');
  chain(["geography.xiang8-upper-linked-industries","geography.xiang8-upper-manufactured-products"],'从麦收到餐桌','农制运','小麦收获/加工制粉/物流配送','供给原料/运出产品','种植收获属于农业生产/加工改变产品形态/物流承担运输配送','同一种商品经过多个产业，按活动划分。');
  chain(["geography.xiang8-upper-river-sea-port"],'内河船怎样衔接海运','运城运','内河港/河海转运港/海上航线','内河运输/海运','河道或运河是内河水运通道/港口可以衔接多种运输/核对海上航段','判断运输类型要沿实际水域追踪。');
  chain(["geography.gded8-upper-textile","geography.xiang8-upper-resource-chain"],'从衣物追溯天然原料','农制人','棉花/纱线与面料/棉制服装','纺织/制衣','查看原料生长条件/查面料成分/根据标签核对具体衣物','示例取棉纤维，不能假定所有衣服都由棉花制成。');
  chain(["geography.minerals-in-life","geography.xiang8-upper-secondary-metals"],'金属用品的两条来路','地制资','矿石或废料/金属加工/生活用品','提取或回收/制成','区分天然矿石和回收料/核实工厂原料来源/追溯产品中的金属','当地存在加工厂，仍不能据此判定当地一定有矿藏。');
  chain(["geography.food-and-livestock-evidence","geography.local-specialty"],'从餐桌回查奶源','农制资','牧场/乳品加工/销售点','原奶供应/冷链配送','核对饲料、水源等条件/核对奶源和加工批次/查商品标签','解释品质还要控制品种、工艺和储运条件。');
  chain(["geography.introduced-food-crop-route-and-adoption-evidence","geography.match-crop-specimens-to-ne-production-not-photos-or-sales"],'追踪一项食用作物','农文地','原产地线索/传播记录/当地种植','引入/栽培','查早期作物资料/沿有日期的文献核对地点/核实当地种植记录','市场销售与照片出现地点都不能直接替代产地。');
  chain(["geography.xiang8-upper-coastal-pressure","geography.tributary-restoration"],'从干支流追到近岸','地数运','支流汇入前/干流下游/入海近岸','汇入/入海','查上游与支流断面/核对汇入后水样及其他来源/查同期近岸监测','同一调查要核对断面、流量和时间，不能只凭位置定因果。');
  chain(["geography.treat-an-outline-fit-as-a-reconstruction-hypothesis-with-testable-corroboration","geography.gded7-upper-drift","geography.pep-seven-upper-puzzle-coasts"],'海岸贴合之后还差什么','地地档','轮廓线索/提出假说/地质检验','推想/求证','轮廓近似只提供线索/提出过去相连的假说/再查两侧地层和化石的连续性','分别追踪形态、解释与独立证据。');

  // Synthetic paired stations for measuring outcomes independently. Each
  // axis has a local unit, baseline and interpretation, never mixed units.
  function monitor(ids,title,left,right,limit){
    const pair=[left,right].map(s=>s.split('/'));
    const [a,b]=pair;
    activity(ids,title,'使用假设对照记录，甲期两项读数恰好都为 50，注意两项的单位。拖动乙期的两个标记，再改变调查条件。数字不代表教材中的实际地区。',
      [[a[0],10,90,70,' '+a[1],5],[b[0],10,90,35,' '+b[1],5],named('两期条件','同范围等时段/范围改变/时长改变')],(x,y,q)=>{
        const art=paperDesk()+txt(66,23,'甲期 50',ink,13)+txt(180,23,['条件对齐','区域不一','时长不一'][q],q?red:pine,13)+txt(298,23,'乙期',ink,13)+
          repeat(2,i=>{
            const t=34+i*88,v=i?y:x,c=i?blue:pine;
            return rect(12,t,336,79,paper,10)+txt(26,t+23,pair[i][0],ink,14,'start')+txt(334,t+23,v+' '+pair[i][1],c,14,'end')+
              rect(35,t+46,290,12,ice,5)+rect(35,t+46,2.9*v,12,c,5)+line(180,t+34,180,t+71,red,2,'4 3')+grip(35+2.9*v,t+52,i);
          });
        const read=(name,n,u)=>name+(n===50?'不变':(n>50?'增加':'减少')+Math.abs(n-50)+(u==='%'?' 个百分点':' '+u));
        return [art,q?['','调查范围不一致，先确定共同覆盖区。','记录时长改变，先统一观测周期或依指标换算。'][q]+limit:
          read(a[0],x,a[1])+'，'+read(b[0],y,b[1])+'。'+limit];
      },[['同向增加',()=>[75,65,0]],['一增一减',()=>[80,20,0]],['换调查条件',(x,y,q)=>[x,y,(q+1)%3]]],(i,x)=>(x-35)/2.9);
  }
  monitor(["geography.align-economic-region-strengths-and-constraints-under-one-criterion","geography.gded7-upper-debate","geography.resources-and-development"],'经济与环境双指标','产品产量/吨','废水排放量/吨','产量增长不能单独说明治理成效，比较地区还要核对人口、产业规模。');
  monitor(["geography.car-stock-and-congestion"],'全国与路口分别量','全国车辆存量/百万辆','示例路口等候/秒','全国存量和本地通行分别在各自范围内比较。拥堵还受流量、道路条件影响。');
  monitor(["geography.compare-equal-coverage-monitoring-to-local-stories-in-ecological-cooperation"],'区域监测与个人见闻','区域颗粒物均值/μg/m³','本地晴朗观察/天','目测天色还受云量等影响，区域变化须看同一指标的监测记录。');
  monitor(["geography.employment-eligibility-vs-outcome"],'岗位安排与实际就业','计划提供岗位/个','实际就业人数/人','岗位安排要查方案，就业另查同期登记，核实人员与岗位能否对应。');
  monitor(["geography.environment-evidence-class","geography.gded8-upper-pollution"],'资源消耗和污染排放','工业取水/万吨','废水排放/万吨','判断生态退化还需核对水体状态、生境或植被等独立记录。');
  monitor(["geography.fushun-mine-landscape"],'老矿区的两种更新','植被覆盖率/%','工业遗产到访/百人次','恢复生态与利用工业遗产分别核实，还可查修复地块和设施用途。');
  monitor(["geography.gded8-upper-habitat","geography.match-marine-use-records-to-a-specific-local-environment-indicator"],'近岸水域和生物跟踪','水质达标点占比/%','目标物种观测/次','近岸水质和生物观测分开记录，观测次数还受调查强度影响。');
  monitor(["geography.gded8-upper-mine","geography.xiang8-upper-mine-renewal"],'矿区恢复和材料循环','复绿面积/公顷','回收金属/吨','地表复绿和物料回收属于不同环节，不能相加成一种资源成果。');
  monitor(["geography.gded8-upper-restoration","geography.loess-treatment"],'坡面投入与保土结果','修整坡地/公顷','断面泥沙/吨','施工面积记录措施，效果要比较降雨等条件相近时的泥沙记录。');
  monitor(["geography.gded8-upper-rivercare","geography.river-protection-outcomes","geography.xiang8-upper-lake-restoration"],'流域任务与水质复查','巡查频次/次','水质达标率/%','核对任务、执行年份及同一断面的资料，巡查次数不能替代水质结果。');
  monitor(["geography.local-environment-log","geography.regional-evidence-green-pledge"],'节约行动复查','参与打卡/人次','日均用水/升','活动参与记录和用量记录各有用途，复查还要核对实际人数及天数。');
  monitor(["geography.loess-orchard-benefits"],'果园收益与保土效果','生产净收益/千元','坡面流失量/吨','保土效果要看同坡位、相近降雨下的流失数据，收入还受成本和果价影响。');
  monitor(["geography.modern-factory","geography.pep-seven-upper-rural-services"],'生产变化和生活服务','单位时间作业/件','办事等候/分钟','生产效率与生活服务分别评价，工种、工作量和服务类型要可比。');
  monitor(["geography.regional-evidence-solar-functions"],'光伏发电与草地变化','发电量/万千瓦时','植被覆盖率/%','发电与用电分开记录。植被变化另受降水、放牧管理等影响。');
  monitor(["geography.sanjiangyuan-wetland-pasture-conservation-and-monitoring"],'湿地与邻近草地','固定水尺读数/厘米','样方植被覆盖率/%','保持水尺零点、草地样方和季节一致。水位升高还需结合生态目标判断。');
  monitor(["geography.select-a-heritage-monitoring-indicator-that-matches-the-evidence-of-site-pressure"],'参观压力与遗迹保护','同一日客流/百人次','表层受损面积/平方米','先核实压力类型，再查同一处损坏记录。需要排查风化等其他因素。');
  monitor(["geography.sichuan-forest"],'森林和流域的变化','森林覆盖率/%','同断面含沙量/示意单位','把森林变化与水土保持联系起来，还需比较降雨、地形和其他工程。');
  monitor(["geography.test-village-restoration-and-tourism-with-timed-records"],'乡村修复与旅游发展','已修复土地/公顷','旅游接待量/百人次','按开采、修复、发展旅游的阶段查证，不能只用客流评价环境。');
  monitor(["geography.traffic-advice-review"],'交通措施前后复测','队列长度/米','平均等待/秒','依堵点提出改进建议，再在同一路段、同一时段复查队长和等待时间。');
  monitor(["geography.yulin-transition-evidence"],'能源结构与生态变化','新能源产量占比/%','样地植被覆盖率/%','能源占比以能源总产量为分母，生态变化另看同期同地监测。');
  monitor(["geography.population-market-pressure"],'人口、市场与资源压力','本地消费订单/万单','生活取水量/万吨','判断人口的作用还需同期人口、收入和人均消耗，不能直接归因。');
  monitor(["geography.read-aquaculture-choices-on-two-qualitative-axes"],'养殖与消费两端','养殖产量/吨','本地消费量/吨','产量与消费量还受调运影响，评价生态代价另查承载和水质指标。');
  monitor(["geography.riverfront-tradeoffs"],'沿河交通与用地限制','内河货运/万吨','易受淹地块/公顷','交通便利与地形水文约束可以同时存在，从不同方面评价区位。');
  monitor(["geography.separate-mapped-hub-locations-from-unmapped-service-capacity","geography.sichuan-development"],'交通联系和经济规模','枢纽客运/万人次','地区生产总值/亿元','空间区位可读线路图，客运能力和经济规模还要查对应统计。');
  monitor(["geography.xiang8-upper-crop-output"],'看清年度农业指标','播种面积/公顷','粮食总产/吨','要评价单位面积产出，用同一作物的总产量除以相应播种面积。');
  monitor(["geography.xiang8-upper-resource-city"],'资源型城市的变化','石油开采量/万吨','新能源发电量/万千瓦时','考察玉门还要查实际年份及产业变化。不同单位的总量不能直接相加。');
  monitor(["geography.xiang8-upper-trace-service-changes"],'同一服务的新技术','线上办理占比/%','办理平均用时/分钟','对照同一需求、相同业务的办理过程，再查技术应用带来的变化。');

  // Record desk: the slider examines one field. Removing its supporting
  // document changes the conclusion in place; restoring a different field
  // cannot silently fill the gap. Labels and caveats are curated per topic.
  function dossier(ids,title,icons,rows,limit){
    const data=rows.split('/').map(row=>row.split('|')),labels=data.map(row=>row[0]);
    if(data.length!==3||data.some(row=>row.length!==3))throw Error(title);
    activity(ids,title,'打开三份记录，选一项观察。再抽去一份材料，检查哪条结论缺了依据。图标表示资料类别。',
      [tabs('观察栏',labels),tabs('抽去资料',['不抽去',...labels])],(k,gone)=>{
        const art=paperDesk()+rect(10,11,340,114,ink,14)+repeat(3,i=>{
          const x=70+i*110,on=i+1!==gone;
          return tap(0,i,rect(x-49,19,98,98,k===i?gold:on?paper:'#3b6770',9)+
            txt(x,40,labels[i],on||k===i?ink:ice,14)+(on?icon(forms[icons[i]],x,68,.67):path('M'+(x-15)+' 68h30','none',stone,4))+
            txt(x,104,on?data[i][1]:'待补',on?red:k===i?ink:ice,13));
        })+line(70,143,290,143,stone,3)+grip(70+110*k,143)+
          repeat(3,i=>target(1,gone===i+1?0:i+1,70+110*i,187,100,(gone===i+1?'放回':'抽去')+labels[i],gone===i+1?red:pine));
        const [topic,record,detail]=data[k],missing=data[gone-1];
        return [art,(gone===k+1?'要判断“'+topic+'”，还缺'+record+'。':record+' · '+detail+'。')+
          (gone&&gone!==k+1?'当前仍缺“'+missing[0]+'”资料。':'')+limit];
      },[['换一栏',k=>[(k+1)%3]],['取下当前栏',k=>[k,k+1]],['全部归档',k=>[k,0]]],(i,x)=>(x-70)/110);
  }
  dossier(["geography.ageing-policy-horizons"],'服务项目对应什么人','人人数','养老|照护记录|先核老年人照护服务/托育|托育登记|查儿童年龄和照料时段/效果|覆盖人数|确定有需求和已受服务的人数','服务对象、项目名额和实际覆盖需要分别登记。');
  dossier(["geography.align-a-manufacturing-milestone-with-what-the-photo-documents","geography.plan-period-evidence"],'工业与交通建设的记录','制档运','开建|工程档案|从建设档案核长春汽车厂开工时间/下线|产品记录|卡车与轿车要分列年份和产品/桥梁|建成记录|核对跨江通道所在城市和建成时间','照片中的产品需结合图注，开建年份不能替代下线日期。');
  dossier(["geography.balanced-development-questions","geography.county-planning"],'成就、挑战和目标','数地合','成就|实绩统计|以同口径记录确认已达到的水平/挑战|资源限制|要有当地资源和环境资料/目标|发展方案|查明计划期限和可核查指标','方案表达未来意向，评价完成度要另查后续资料。');
  dossier(["geography.bj-civic-collections","geography.capital-institutions","geography.capital-role"],'首都职能的场所依据','文城人','文化|博物馆|展览和收藏体现文化服务/教育|高等院校|教学与研究活动可作证/交往|国际会议|查会议举办地与参与国别','建筑外观不能替代场所实际活动。');
  dossier(["geography.capital-heritage-types","geography.beijing-central-axis-and-city-change-evidence"],'沿北京中轴线看古今','地城文','空间|轴线位置|用线路图识别传统南北格局/古都|宫殿遗存|建筑沿革可说明历史功能/公共|现代场馆|用开放项目和功能介绍核对当代利用','同处一条轴线并不意味着年代和用途相同。');
  dossier(["geography.classify-space-history-timeline-entries-by-what-each-document-records","geography.gded7-upper-people","geography.gded7-upper-talk","geography.gded7-upper-usage"],'航天成果的三种记录','地人档','月球|着陆记录|嫦娥四号月背着陆属于探月任务/人员|乘组名单|载人任务要核对人员与任务对应/应用|材料研究|空间研究应用另查结果与转化记录','研究任务、观测对象和应用成果应分别陈述。');
  dossier(["geography.climate-cooperation-caption","geography.gded7-upper-joint","geography.pep-seven-upper-world-agenda","geography.separate-a-cooperation-document-goal-from-the-dated-indicators-used-to-check-progress"],'气候合作履约核验','人合数','参与|签署记录|查巴黎协定等文件的参与方/约定|目标文本|确认基准期、指标与目标年份/进度|排放清单|用同口径实际记录对照承诺','签署仪式只能直接说明参与情况。');
  dossier(["geography.community-inquiry","geography.ecology-disaster-questions"],'防灾和生态调查的证据','地合农','灾情|事件档案|核实发生时间和影响地点/防治|工程资料|核实措施的对象和位置/生态|生境调查|另查植被与环境变化','没有资料的判断先保留为待查问题。');
  dossier(["geography.conference-geography","geography.separate-an-economic-forums-coordination-purpose-from-an-organizations-listed-functions"],'一场会议能证明什么','城人合','地点|会场记录|区分会议举办地和机构常设地/参与|代表名单|核查国家、地区和组织身份/功能|会议议程|区分交流论坛与组织常设职责','会场或徽标只帮助识别，不能直接推出会议成效。');
  dossier(["geography.disaster-caption","geography.gded8-upper-damage","geography.xiang8-upper-hazard-damage"],'自然现象与损失记录','地人数','现象|事件通报|核对自然事件的时间、地点/受影响|现场图注|定位人群、房屋或道路/损失|调查汇总|查明受损程度及统计范围','单张灾后照片不能推算全区损失。');
  dossier(["geography.distinguish-a-historical-contribution-indicator-from-an-impact-indicator-in-a-comparative-source"],'分清累计与当期影响','数地资','累计|历史序列|明确累计起止年份/影响|当期损失|核对受影响对象和时间/比较|统计基数|确认按国家总量还是人均量','不同时间跨度、单位或地区范围的数值不可直接排序。');
  dossier(["geography.distinguish-a-recorded-lunar-result-from-a-planned-goal-within-a-textbook-timeline"],'探月板报的证据栏','地合档','成果|任务公报|核实已完成任务与日期/计划|阶段目标|记录计划发布时间和预期目标/出处|图表题注|查资料截止日期和来源','教材图表中的计划需查后续任务记录才能改写成成果。');
  dossier(["geography.distinguish-established-national-parks-from-candidates-and-planned-totals"],'国家公园的登记时点','地合档','已建|正式公告|按材料时点核对正式设立名单/候选|布局方案|候选区列在布局方案中/目标|远期规划|面向未来的建设目标须标目标年','方案发布日期与正式设立日期分别核实。');
  dossier(["geography.distinguish-milestone-target-years-from-records-of-achieved-outcomes"],'阶段目标和实际水平','合合数','近期|2027 年|读此阶段的预期目标/后续|2035 年|识别更远时点的规划要求/实绩|监测报告|查有日期和范围的实测记录','图中还有世纪中叶的规划。目标时点不是实绩证明。');
  dossier(["geography.earthquake-education-evidence"],'防灾教育的不同用途','文城人','知识|防灾手册|用内容目录核对介绍的知识/场所|教育设施|用场馆服务项目核对教学用途/活动|学校演习|以活动记录核对参与时间与对象','开展过活动仍需另查学习效果。');
  dossier(["geography.eruption-transport-impacts","geography.gded8-upper-impact"],'自然现象与交通影响','地运数','自然|事件通报|先确定火山喷发或台风的时间范围/航空|航班记录|区分取消、改航与延误/道路|通行公告|核对路段和受影响时段','按交通方式与日期对齐，避免把班次数和受影响人数相加。');
  dossier(["geography.gded7-upper-telescopes","geography.technology-use-evidence"],'科技设施的规格和成果','档地数','规格|设备档案|望远镜口径属于设备参数/用途|观测对象|查看天文观测计划和工作内容/成果|发现记录|查对象、日期和确认报告','大口径设备与实际发现分别需要证据。');
  dossier(["geography.gded7-upper-treaty","geography.pep-seven-upper-ozone-image"],'臭氧层保护怎样核实','合地数','目标|多边文件|核实蒙特利尔议定书的共同保护目标/状态|臭氧影像|先对齐月份、图例和范围再比/履行|受控物质|按文件核查相关物质的管控记录','影像显示的变化还受其他条件影响，不能单独证明合作成效。');
  dossier(["geography.gded7-upper-visits"],'从居民意见到现场核实','人地数','意见|问卷原文|保留受访者陈述/位置|现场地图|核对所指路段或设施/实况|定时观察|对齐反馈涉及的时间重新记录','意见可以提示问题，地点和使用情况要独立核对。');
  dossier(["geography.gded8-upper-daqing"],'油田存在、发现和开采','地档制','形成|地质层位|地质资料用来解释油气形成/发现|勘探记录|大庆油田发现改变了人们的认识/开发|生产记录|产量要按开采时段另查','发现时间和油气自然形成时间不同。');
  dossier(["geography.gded8-upper-heritage"],'文化价值和名录登记','城文档','外观|骑楼照片|用建筑特征描述地方景观/价值|地方文献|了解相关历史与生活方式/登记|遗产名录|核对正式名称和列入时间','有地方文化价值不自动等于已列入世界遗产。');
  dossier(["geography.gded8-upper-sail","geography.gded7-upper-voyage"],'航海资料核对','档地运','单位|里程注记|先查历史航程单位的含义/地点|古地名称|依地名沿革核对沿途地点/方向|航行记述|结合实际停靠顺序追踪去向','缺少可靠换算与航路信息时，保留原记载。');
  dossier(["geography.gded8-upper-survey","geography.pengzhou-industrial-support"],'调查一地工业的条件','地人资','资源|原料来源|标出本地生产和外地调入/人才|人员记录|核实实际所需技术与岗位/市场|订单去向|比较销售地点和市场需求','选址需要对照共同约束，单一优势不能决定全部结果。');
  dossier(["geography.label-resource-use-arrows-and-separate-existing-uses-from-planned-uses"],'资源用途真的存在吗','地制合','资源|调查记录|核对所在地与资源类别/现用|生产记录|已利用要看实际经营活动/设想|开发方案|拟议用途仍需评估条件和影响','保留来源、用途和可行性三类信息。');
  dossier(["geography.northern-metropolis-plan"],'北部都会区的规划注记','地合城','邻近|位置小图|观察与深圳的相对位置/规划|创新空间|核对规划图例和预定功能/现状|运营记录|查已经开放的设施与时间','规划图中的安排不能直接当作现有建设规模。');
  dossier(["geography.separate-a-historical-geography-definition-from-mapped-environmental-observations"],'地理概念的出处和实测','文档地','原文|文献版本|查术语出现的文字和时间/定义|术语说明|确认原词所描述的现象/测量|实地记录|查观测地点、方法与数值','术语流传史与地表现象的实测结论各有材料。');
  dossier(["geography.triangulate-ancient-shu-road-route-and-present-transport-function"],'古蜀道的三类线索','地文人','位置|古道路图|核对沿途山川和关隘/感受|行旅记述|注意作者行程与所处时代/现用|现场调查|查今天道路的实际用途','文学感受不能直接换算距离、坡度或当前通行能力。');
  dossier(["geography.use-specific-culture-evidence-without-inferring-individual-ability-from-a-group-label"],'把文化贡献落实到人物','人人文','身份|人物传记|核实姓名和活动时期/行动|展品题签|查具体人物参与活动的记录/贡献|作品资料|用作品和影响材料说明贡献','群体分布或身份标签不能替代个人活动证据。');
  dossier(["geography.xiang8-upper-reuse-plant"],'老厂房的新功能','制地人','过去|生产档案|核对原设备与厂房用途/改造|空间方案|查看保留和改造的范围/现状|开放项目|核对首钢旧址设施的实际使用','旧外观可以保留，用途要按各时点查证。');

  // Landscape inspection. The aperture reveals a narrow crop, a whole
  // section or the entire schematic. Each station has a visible feature
  // and a separate measurement that would be needed outside this view.
  const scenery={
    山谷:()=>path('M0 30L75 7L135 76L181 129L250 32L297 9L360 74V171H0Z',stone)+
      path('M0 94L75 71L171 136L251 72L360 63V168H0Z',leaf)+path('M174 120L208 160H120Z',aqua)+
      sapling(58,102,1.6)+home(294,104,1.4),
    湿地:()=>mountain(55,67,1.4)+mountain(265,59,1.2)+rect(0,70,360,98,leaf)+
      path('M0 90Q96 62 192 90T360 80V166H0Z',aqua)+oval(105,122,69,23,mint)+
      repeat(18,i=>line(57+5*i,130,53+5*i,104-(i%5)*5,pine,2))+icon('ship',294,110,.7),
    海岸:()=>sunIcon(225,34,.85)+rect(0,72,360,91,aqua)+
      path('M0 43L108 100Q190 91 258 163H0Z',sand)+
      sapling(37,95,1.4)+home(82,111,1.6)+icon('ship',282,99,.88)+
      repeat(4,i=>line(184+i*44,118+i*5,205+i*44,118+i*5,ice,2)),
    城镇:()=>rect(0,103,360,62,mint)+path('M141 98L94 168H262L211 98Z',sand)+
      repeat(2,j=>repeat(4,i=>home(30+224*j+27*i,91+i*8,.9+.16*i)))+
      icon('bank',180,68,1.3)+sapling(42,140,1.4)+sapling(298,140,1.3),
    高原:()=>mountain(79,66,2.35)+mountain(269,63,1.65)+rect(0,94,360,68,leaf)+
      path('M180 94L156 123L216 162H143L136 119Z',aqua)+home(290,128,1.2)+
      repeat(8,i=>line(28+i*9,141,25+i*9,117+8*(i%2),pine,2)),
    农田:()=>path('M0 31L157 98L360 86V165H0Z',leaf)+
      repeat(4,i=>line(0,54+i*18,35+i*33,54+i*18,pine,6))+
      path('M139 97L239 97L265 164H103Z',gold)+repeat(6,i=>line(140+i*19,98,113+i*29,160,stone,2))+
      oval(300,118,56,24,aqua)+home(291,91,1.23),
    黄土:()=>path('M0 37H92L132 102L165 55H255L277 105L320 42H360V165H0Z',sand)+
      path('M0 72H73L120 121L178 88H245L283 137L327 89H360V167H0Z','#c7935d')+
      repeat(3,i=>path('M'+(166+i*29)+' 137v-20a10 10 0 0 1 20 0v20Z',dark))+
      icon('bank',58,60,.9)+sapling(311,114,1.1),
    极地:()=>rect(0,72,360,98,sea)+mountain(41,57,1.35)+
      path('M0 40L56 37L112 90L95 112L0 132Z',paper)+
      path('M135 83L172 44L203 54L224 94H128Z',paper)+path('M128 94H224L185 147L143 136Z',ice)+
      icon('ship',292,90,.72)
  };
  const scenicNames={山谷:'林木/水道/房屋',湿地:'水生植物/水面/船只',海岸:'岸上聚落/岸线/海上活动',城镇:'树与民居/街巷/房屋',高原:'山地草坡/水道/居所',农田:'梯状坡地/田块/池塘',黄土:'建筑/窑洞/沟谷',极地:'陆地冰雪/海面浮冰/船只'};
  function lens(ids,title,kind,lines,extra){
    const names=scenicNames[kind].split('/'),notes=lines.split('/');
    activity(ids,title,'在'+kind+'示意景观中移动取景窗。放大观察范围，分清图中可见物和需要加查的资料。此为读图训练，未复刻实景。',
      [tabs('观察区',names),named('视野','局部/带状/全图',1)],(k,m)=>{
        const x=60+k*120,w=[46,99,360][m],a=lim(x-w/2,0,360-w),b=a+w;
        const art=rect(0,0,360,216,sky)+cloud(193,29)+scenery[kind]()+rect(0,0,a,160,'#102b3c88')+rect(b,0,360-b,160,'#102b3c88')+
          (m<2?path('M'+a+' 6h'+w+'v147h-'+w+'Z','none',paper,2):'')+
          rect(0,160,360,56,ink)+repeat(3,i=>tap(0,i,txt(60+120*i,182,names[i],i===k?gold:ice,14)))+
          line(60,199,300,199,ice,3)+grip(x,199);
        return [art,names[k]+' · '+notes[k]+'。'+(m===0?'视野窄时先记录局部特征。':extra)];
      },[['沿图移动',k=>[(k+1)%3]],['缩小视野',k=>[k,0]],['还原全图',k=>[k,2]]],(i,x)=>(x-60)/120);
  }
  lens(["geography.bound-a-chapter-opening-settlement-photo-as-a-local-example","geography.describe-visible-forms-of-religious-buildings-without-assigning-beliefs-to-a-place","geography.gded7-upper-variety","geography.scene-to-local-custom"],'照片能代表多大范围','城镇','树木与住宅可同时出现/观察道路与建筑相对位置/描述屋顶形态，再核拍摄地点','题注能帮助定位，代表一个地区的结论还需多地点取样。');
  lens(["geography.courtyard-customs","geography.gded8-upper-culture","geography.place-and-practice","geography.hutong-soundscape"],'建筑与地方生活','城镇','遮阴和树木是可见线索/要说明胡同日常活动，补访谈和分时记录/建筑形式与当地环境的联系还需气候资料','文化习俗还可能受历史和生活方式影响。');
  lens(["geography.gded7-upper-heritage","geography.gded8-upper-quarter","geography.old-city-use-conservation"],'历史街区整体保护','城镇','查明是否为古树或传统住宅/街巷走向与宽度也属保护线索/古建筑需核对年代、原用途与现状','布局、建筑和社区生活要共同考察。');
  lens(["geography.annotate-a-future-landscape-drawing-with-observations-and-proposals","geography.village-plan"],'现有景观与规划','城镇','记录原有树木位置/新增通道应标为方案/建成情况要查实景和使用记录','在规划图上看到拟建设施后，到相应位置核查。');
  lens(["geography.bound-a-chapter-opening-ceremony-photo-before-comparing-development-indicators","geography.regional-scales","geography.separate-an-immigrant-neighbourhood-example-from-national-population-data","geography.xiang8-upper-sample-household-generations"],'个体经历怎样核对','城镇','住户访谈须标注调查样本/一个街区活动只说明当地场景/楼房数量不能直接换算居民身份或总数','由家庭、社区或一次庆典推到大范围，要查同口径分区记录与统计。');
  lens(["geography.village-location","geography.separate-relief-and-waterway-observations-when-opening-a-physical-landscape-comparison","geography.slope-evidence","geography.two-village-surveys"],'山村环境的两类要素','山谷','山地起伏和植被是自然线索/河道可用作相对方位参照/老宅、道路等属人文要素','对照水峪嘴村资料，具体地点与永定河的位置关系应以教材图为准。');
  lens(["geography.home-landscape","geography.southern-photo-scale","geography.xiang8-upper-natural-evidence","geography.natural-environment-fields"],'峡谷照片的观察边界','山谷','植被可见但覆盖率要测量/水道依谷地延伸，流量仍需测站记录/住宅只说明局部有人类活动','从景观提问题后，对照题注、地形图和调查资料，不能用一景代表全区。');
  lens(["geography.gded8-upper-headwaters","geography.lake-marsh-comparison","geography.separate-northeast-wetland-scenes-from-regional-wetland-extent"],'湿地中的多重功能','湿地','记录挺水植物与浅水带/比较开阔水面与植被位置/出现船只并不代表全年都可通航','了解三江源的河源和栖息地作用，还须查河网、季节水量和生物资料。');
  lens(["geography.island-resources","geography.offshore-aquaculture","geography.separate-observed-coast-surface-clues-from-proposed-use-on-a-shore-card","geography.xiang8-upper-marine-groups"],'海岸考察与利用','海岸','沿岸建筑的实际用途要查现场/岸线形态给出陆海分布，不能直接说明港口水深/船只可能用于运输或渔业，需另查作业资料','功能要凭用途记录，海上活动还受海况和生态条件限制。');
  lens(["geography.seaside-tourism","geography.pep-seven-upper-heritage-pair"],'滨海利用和保护','海岸','聚落活动强度要查居民与客流/对照潮间带和生态保护范围/查航行水域与作业时段','先明确保护对象，再对照活动范围、时间和环境记录。');
  lens(["geography.high-cold-questions","geography.xiang8-upper-grassland-distribution","geography.xiang8-upper-habitat-climate-clues"],'高原环境取证','高原','草地分布要与温度、降水共同对读/水源分布是生境条件之一/判断高寒对居住的影响需要房屋与气候资料','具体海拔、气候带和动物适应性要补查实测和生境资料。');
  lens(["geography.compare-same-season-climate-landscape-photos-without-turning-them-into-temperature-readings","geography.landscape-regional-questions","geography.polar-image-question-scope","geography.turn-two-landscape-photos-into-a-comparison-with-a-clear-map-variable"],'季节和纬度能否直接比较','极地','积雪景象只能提示低温条件/海冰范围要核对同季节记录/船只出现不能概括全年通航','跨区域比较应统一观测时段和指标，南北半球季节相反。');
  lens(["geography.heritage-or-landform","geography.loess-cave-dwelling-terrain-material-and-culture-evidence","geography.xiang8-upper-mountain-culture-photos"],'黄土沟谷里的文化景观','黄土','建筑是否属于文化遗存要看历史记录/窑洞依坡而建，利用地形还需结合生活史/沟谷起伏是地貌特征','自然条件提供约束，具体文化实践要补充人的活动记录。');
  lens(["geography.pep-seven-upper-slope-use","geography.southern-scenery-notes","geography.rice-and-fish","geography.waterscape-or-built"],'田地与水面的利用','农田','阶梯状田面利用斜坡/平坦田块适合耕作，作物名称要查图注/池塘与养鱼相联系还需查养殖资料','地形与水体提供条件，工程与耕作体现人工利用。');
  lens(["geography.sichuan-scenery","geography.new-territories-open-space"],'城乡土地用途对照','农田','坡地可用于梯田等生产活动/比较连续田块与住宅占地/水面和建筑相邻不直接说明土地归属','对读城乡或郊野两幅实景时要先对齐范围、地形和用地类型。');

  function symbolSurvey(ids,title,features,background,limit){
    const types=features.split('/'),all=types.length;
    const points=[[36,66,0],[75,55,1],[53,101,0],[94,116,2],[124,69,1],[147,112,0],[172,37,0],[221,125,2],[305,72,1],[293,112,2]];
    activity(ids,title,'逐层查看不同符号，再改变调查范围。点位与数量均为练习假设，图上空白仅代表当前没有显示资料。',
      [tabs('显示图层',['全部',...types]),named('调查范围','全图/西部/东部')],(k,area)=>{
        const included=x=>!area||(area===1?x<180:x>180);
        const chosen=points.filter(([x,y,i])=>included(x)&&(!k||i===k-1));
        const west=chosen.filter(([x])=>x<180).length;
        const mark=(x,y,v)=>[dot(x,y,7,red,paper,2),rect(x-7,y-7,14,14,blue,2),group(x,y,path('M0-9L-9 7H9Z',ink,paper,1.5))][v];
        const art=terrain()+(background==='海'?path('M0 87Q117 21 194 65T360 64V172H0Z',aqua):'')+
          line(180,0,180,140,ink,1.5,'4 5')+northArrow(330,24)+
          (area?rect(area===1?180:0,0,180,143,'#1b374379'):'')+
          chosen.map(([x,y,i])=>tap(0,i+1,mark(x,y,i))).join('')+
          rect(0,142,360,74,paper)+repeat(all,i=>tap(0,i+1,mark(20+115*i,160,i)+txt(72+115*i,165,types[i],i+1===k?red:ink,13)))+
          marker(k,all);
        return [art,'选中'+(k?types[k-1]:'全部图层')+'共 '+chosen.length+' 个标记。'+(!area?'西部 '+west+' 个，东部 '+(chosen.length-west)+' 个。':'只统计当前范围。')+limit];
      },[['逐层核对',k=>[(k+1)%4]],['换范围',(k,a)=>[k,(a+1)%3]],['看全图',()=>[0,0]]]);
  }
  symbolSurvey(["geography.compare-liaozhongnan-industry-symbol-mix-without-output-inference","geography.xiang8-upper-industry-legend"],'比较工业部门的组合','钢铁/机械/石化','陆','用同一套图例核对各区域出现的部门，点数并不表示产值。');
  symbolSurvey(["geography.gded8-upper-centres","geography.resource-city-symbol"],'工业和资源城市空间分布','工业中心/资源型城/其他城','陆','先核对标记的对象和覆盖范围。图上集中程度不代表资源储量。');
  symbolSurvey(["geography.gded8-upper-layout","geography.gded8-upper-offshore","geography.marine-development"],'海上和沿海资源的图例','盐场/近海油气/海洋牧场','海','分类数与地点数分开，油气是矿产，养殖生物是生物资源。位置仅示意符号。');
  symbolSurvey(["geography.gded8-upper-sites","geography.map-listed-irrigation-heritage-sites-with-a-date-and-categorical-key"],'名录覆盖与图面空白','引水类/蓄水类/其他遗产','陆','使用同版名录和同一分类规则。部分名录中未标点的地方仍可能有未列项目。');
  symbolSurvey(["geography.oil-concentration-not-uniform"],'区域资源是否均匀','油气/铁矿/煤炭','陆','多处矿点不代表各地均匀分配。按国家比较还需边界与储量数据。');
  symbolSurvey(["geography.bin-layout"],'投放需求和设施位置','居民点/分类桶/服务点','陆','比较居民点与桶位，还应查投放量、分类需求和步行路线。');
  symbolSurvey(["geography.china-ethnic-distribution-mixed-areas-and-census-scale","geography.gded7-upper-languages","geography.xiang8-upper-mixed-distribution-and-concentration"],'集中分布和交错分布','甲群体/乙群体/丙群体','陆','同一范围内可以有多类记录，某一类在局部较集中。分布不能确定每个人的族别或所用语言。');

  function regionOverlay(ids,title,first,second,guide){
    activity(ids,title,'拖动覆盖边缘，用半透明色块查看标记点是否落在范围内。调换显示方式，检查点与面表达的信息。教学假图，一格 1 平方千米。',
      [['覆盖列数',1,10,5,' 列'],tabs('图层',['叠加',first,second])],(w,m)=>{
        const pts=[[1,2],[2,1],[2,2],[5,0],[7,3],[9,1]],x=30+w*30;
        const amount=pts.filter(([u])=>u<w).length;
        const art=terrain()+rect(0,0,360,216,'#fcf6de77')+
          (m===2?'':rect(30,39,w*30,120,'#12857155'))+
          repeat(11,i=>line(30+i*30,39,30+i*30,159,stone,.9))+repeat(5,i=>line(30,39+i*30,330,39+i*30,stone,.9))+
          (m===1?'':pts.map(([u,v])=>dot(45+u*30,54+v*30,7,red,paper,1.5)).join(''))+
          (m===2?'':line(x,39,x,159,pine,2))+grip(x,178)+
          txt(85,24,'色块 · '+first)+txt(257,24,'点 · '+second)+txt(179,207,m===0?'范围内 '+amount+' 点':m===1?'面积 '+w*4+' km²':'全图 '+pts.length+' 点');
        return [art,m?'将两种图层对齐后才能核对范围内的点。'+guide:'色块覆盖 '+4*w+' 平方千米，其中有 '+amount+' 个点。'+guide];
      },[['逐层查看',(w,m)=>[w,(m+1)%3]],['缩小范围',()=>[3,0]],['扩大范围',()=>[8,0]]],(i,x)=>(x-30)/30);
  }
  regionOverlay(["geography.capital-heritage-belts"],'文化带的面积和资源点','文化带','遗产地','面积与资源点数量没有固定比例。');
  regionOverlay(["geography.capital-park-ruins","geography.city-heritage"],'把古迹和绿地对齐','绿地计划','保护对象','重叠可提示需要核查的位置，是否适宜改造还要查保护要求和古树根系范围。');
  regionOverlay(["geography.gded8-upper-parks"],'园区不等于企业','园区','企业','色块为一个连续园区。企业数可以变化而园区数仍为一。');
  regionOverlay(["geography.read-protection-zones-by-mapped-position-and-ecological-function","geography.sichuan-park"],'保护范围与环境样点','保护区','生态样点','保护区承担的功能还要看目标物种、山地环境及管理资料。');
  regionOverlay(["geography.verify-irrigation-coverage-with-a-service-area-not-just-river-proximity"],'灌区内外的村镇','灌区','村镇','是否覆盖据灌区边界核对，村镇距主河道近也不必然受到灌溉。');
  regionOverlay(["geography.keep-broad-and-narrow-northeast-boundaries-with-their-data"],'改变区域统计范围','统计区域','调查站','研究广义和狭义东北要明确采用的框架，范围变化会改变统计对象。');
  regionOverlay(["geography.campus-mapping-drainage-and-access-layout"],'校园绿化的选址约束','拟绿化地','通道口','覆盖通道口须另作通行核查。还应实地查排水方向、低洼与积水情况。');

  function boundary(ids,title,second,first,note,storm=false){
    activity(ids,title,'拖动图层边缘叠读两种符号。改变形状，看局部接近能否代表全程。曲线与范围为示意。',
      [['揭开图层',0,100,66,'%'],['局部偏移',0,4,3,' 格']],(v,k)=>{
        const x=24+3.12*v,a=124-k*15;
        const one='M18 88L93 126L157 73L220 93L275 124L342 100';
        const other='M18 88L93 126L157 73L220 '+(93-k*8)+'L275 '+a+'L342 '+(100+k*6);
        const art=terrain()+path(one,'none',stone,6)+
          '<svg width="'+x+'" height="162" overflow="hidden">'+
          (storm?path(other+'L340 155H23Z','#b55e304d',red,2):path(other,'none',blue,3,'7 4'))+'</svg>'+
          (storm?arrow(247,108,275,124,ink):'')+line(x,17,x,166,ink,2)+grip(x,85)+
          rect(0,169,360,47,paper)+line(15,192,45,192,stone,5)+txt(99,197,first)+line(182,192,211,192,storm?red:blue,3,'4 3')+txt(277,197,second);
        return [art,(v<48?'目前主要能看到左侧局部。':k?'右部已出现偏离，不能由局部推及全图。':'图中的两条示意线重合，各自的含义仍须分清。')+note];
      },[['叠全图',()=>[100]],['对齐两线',()=>[100,0]],['局部错开',()=>[100,4]]],(i,x)=>(x-24)/3.12);
  }
  boundary(["geography.hazard-arrow","geography.hazard-symbol-layers"],'灾害路径与多发范围','多发区','移动路径','箭头给出移动方向，色块说明多发范围，不能据此预测每次事件经过何处。',true);
  boundary(["geography.mountain-divide-overlays","geography.overlay-line-agreement","geography.natural-map-order"],'山脊与自然分界重合吗','气候分界','山脊','对照图例、比例尺和整条分界，还要逐段检验其他区域边界。');
  boundary(["geography.ningxia-region-plan","geography.two-regional-criteria"],'分区先看采用的指标','经济分区界','干湿区界','经济分区与干湿区使用不同依据，研究宁夏南北差异时要先明确指标。');
  boundary(["geography.xiang8-upper-reclaimed-shore"],'两期湖岸和围垦线索','后期岸线','前期岸线','比较洞庭湖实况还需同季同水位影像与圩垸记录，图线位移本身不足以认定围垦。');

  function atlasZoom(ids,title,caption,detail){
    activity(ids,title,'拖动总图中的黄色窗口并调节放大倍率，看右侧细节。抽象图块只示范读图操作，不表示真实边界。',
      [['窗口位置',0,100,50,'%'],['局部倍率',2,4,3,' 倍']],(v,k)=>{
        const w=140/k,x=(140-w)*v/100,y=70-w/2;
        const land=large=>rect(0,0,140,140,aqua)+path('M0 0H140V32L99 71L66 56L51 89L88 140H0Z',mint)+
          path('M0 60L44 71L78 66L126 49','none',paper,large?1.7:3)+
          repeat(11,i=>dot(7+i*12,68+9*Math.sin(i),large?1.8:3,red))+
          (large?repeat(11,i=>txt(7+i*12,63+9*Math.sin(i),i+1,ink,5)):'');
        const art=paperDesk()+txt(85,25,caption)+txt(275,25,'局部 × '+k)+
          group(13,42,land(false)+path('M'+x+' '+y+'h'+w+'v'+w+'h-'+w+'Z','#ffe36422',gold,3))+
          '<svg x="205" y="42" width="140" height="140" overflow="hidden" viewBox="'+x+' '+y+' '+w+' '+w+'">'+land(true)+'</svg>'+
          arrow(163,109,194,109)+line(13+w/2,196,153-w/2,196,ink,3)+grip(13+x+w/2,196);
        return [art,'右图所示范围为总图面积的 1/'+k*k+'。'+detail];
      },[['向西',()=>[0]],['向东',()=>[100]],['换倍率',(v,k)=>[v,k===4?2:4]]],(i,x,y,[v,k])=>(x-13-70/k)*100/(140-140/k));
  }
  atlasZoom(["geography.inset-extent","geography.pep-seven-upper-bay-globe","geography.west-asia-locator-inset"],'从海陆总图到海岸细节','海陆范围','先用位置小图确定区域，在详图追踪海岸和相邻地名，最后回到总图复核。');
  atlasZoom(["geography.match-an-intercity-metro-link-within-a-regional-boundary-map","geography.pep-seven-upper-inset-index"],'密集地名与线路放大','区域联系','用局部编号查地点与线路，再回总图定位跨市联系，不能只凭局部图断定全域范围。');
  atlasZoom(["geography.global-bays","geography.local-variation-in-north"],'区域结论适用到哪里','整体区位','位置图可定位局部，具体地区的经济指标与环境特征还要查同口径资料。');

  function trails(ids,title,goal,unit='km'){
    activity(ids,title,goal+' 在模拟路网中切换必须经过的点与可用路段。图上数字表示沿线距离，线路不按比例。',
      [named('必经点','不限/北点/南点'),named('路况','全部可用/北线中断/南线中断'),['可走上限',4,14,9,' '+unit]],(via,closure,budget)=>{
        const lengths=[7,10],valid=lengths.map((n,i)=>(!via||via===i+1)&&closure!==i+1&&n<=budget),best=valid.indexOf(true);
        let art=terrain()+northArrow(31,27)+repeat(2,i=>{
          const y=i?150:40,n=i?6:3,c=closure===i+1?red:valid[i]?pine:stone;
          return tap(0,i+1,path('M36 96L180 '+y+'L324 96','none',c,6,closure===i+1?'6 5':'')+
            spot(i+1,via,180,y,i?'南':'北')+pill(96,i?137:58,48,n+'',ink)+pill(266,i?137:58,48,'4',ink)+
            (closure===i+1?txt(226,y+5,'断',red,16):''));
        })+spot(0,via,36,96,'起')+spot(0,via,324,96,'终')+rail((budget-4)/10,2);
        return [art,'北线 3＋4＝7 '+unit+'，南线 6＋4＝10 '+unit+'。'+(best<0?'没有路线同时满足三项条件，逐项核查必经点、路况和距离上限。':'可选'+(valid.every(Boolean)?'两线，北线较短':best?'南线':'北线')+'。')];
      },[['北线中断',()=>[0,1,12]],['必经南点',()=>[2,0,8]],['放宽里程',()=>[0,0,14]]]);
  }
  trails(["geography.check-a-fictional-campus-route-against-required-stops-before-comparing-distance","geography.gded7-upper-course","geography.village-field-route"],'检查点和沿线距离','先到指定检查点，再核对全程是否连续。');
  trails(["geography.gded8-upper-tour","geography.macao-tourism-map","geography.yanan-cultural-route"],'参访路线的选择','以景点作必经点。实地规划澳门或延安行程还必须查真实地点与开放条件。');
  trails(["geography.gded7-upper-tools","geography.pep-seven-upper-map-switch"],'导游图和实时路线','用导游图找目标，再按更新的通行信息排除中断线路。');
  trails(["geography.southeast-asia-heritage-map-sites-and-visitor-pressure","geography.western-europe-cross-border-tourism-access-and-capacity"],'保护区里的通行条件','将暂停开放或保护限制的线路设为中断。实际参访还要查交通衔接和接待容量。');

  // Compare a row and a column at once. Keeping the crosshair on one subject
  // prevents the common mistake of joining unrelated cells across rows.
  function table(ids,title,labels,values,limit){
    const data=values.split('/').map(row=>row.split('|')),cols=labels.split('/');
    const h=data.length===3?42:32,top=43;
    if(data.some(row=>row.length!==3))throw Error(title);
    activity(ids,title,'拖动行标记核实同一条记录，或点击另一栏切换比较指标。保留列标题，观察哪些字段能相互替代。',
      [tabs('观察对象',data.map(r=>r[0])),tabs('核对字段',cols,1)],(k,c)=>{
        const art=paperDesk()+repeat(3,j=>target(1,j,56+101*j,23,98,cols[j],j===c?pine:ink))+
          repeat(data.length,i=>repeat(3,j=>{
            const on=i===k||j===c,both=i===k&&j===c,x=7+101*j,y=top+i*h;
            return tap(0,i,rect(x,y,98,h-3,both?gold:on?ice:paper,4)+txt(x+49,y+h/2+3,data[i][j],ink,data[i][j].length>6?12:13));
          }))+line(333,top+h/2,333,top+h*(data.length-.5),ink,3)+grip(333,top+h*(k+.5),0,true)+
          pill(179,193,242,cols[c]+' · '+data[k][c]);
        return [art,'沿“'+data[k][0]+'”一行，'+cols[1]+'是“'+data[k][1]+'”，'+cols[2]+'是“'+data[k][2]+'”。'+limit];
      },[['固定列换行',k=>[(k+1)%data.length]],['固定行换列',(k,c)=>[k,(c+1)%3]]],(i,x,y)=>(y-top)/h-.5);
  }
  table(["geography.bilingual-index","geography.gded8-upper-needs","geography.gded8-upper-register","geography.gded8-upper-resource","geography.pep-seven-upper-maritime-use"],'从地理术语到具体用途','词条/类别/用途','森林|生物资源|提供木材/海盐|海洋资源|提供食盐/港口|交通设施|船舶装卸/航道|交通通道|船舶通行','辨认自然来源和人类利用时，交通设施与天然资源分栏。');
  table(["geography.classify-the-setting-and-evidence-of-a-historical-hazard-storyboard-without-blending-scenes"],'情景剧素材登记','场景/位置提示/应查来源','室内|室内空间|现场图注/室外|露天场地|地点说明/汽车内|行驶途中|情景说明/废墟下|被困情景|第四幕提示','按湘教版七年级上册第 60 页任务四整理情景剧出处。区分创作提示和图 3-43 已展示的场景。');
  table(["geography.food-habitat-pair"],'南方食材和生长环境','食材/适生环境/产地举例','莲藕|浅水湿地|湖北/椰子|热带沿海|海南/竹笋|湿润竹林|浙江','产地是可行例子，不限于这一处。实际来源要查进货记录。');
  table(["geography.gded7-upper-festivals","geography.gded8-upper-local","geography.sichuan-culture"],'节庆和地方生活','材料/观察地点/文化主题','泼水节|云南西双版纳|节庆/火把节|四川凉山|节庆/川菜|四川成都|饮食','例举观察地点不表示活动和饮食只分布在该地。');
  table(["geography.gded7-upper-nature","geography.match-a-geography-tool-to-the-question"],'用什么工具回答','问题/工具/观察内容','相对位置|地球仪|海陆方向/山体起伏|地形模型|高低变化/气温季节|统计图|逐月数值','工具的空间比例、时间跨度和图例必须与问题匹配。');
  table(["geography.gded7-upper-town"],'传统建筑的分部位记录','示例部位/观察项目/定位依据','门楼|雕刻纹样|入口图注/窗棂|几何图案|窗部特写/屋檐|构件轮廓|建筑全景','表中仅示范记录格式，查周庄沈厅和张厅时先核对厅名及具体部位。');
  table(["geography.gded8-upper-fields","geography.landscape-match","geography.xiang8-upper-scope-farming"],'生产活动与土地水域','活动/利用空间/生产部门','稻谷种植|耕地|种植业/林木培育|林地|林业/草地放牧|草地|畜牧业/池塘养鱼|养殖水域|渔业','读景观时核对实际生产活动。图中出现草地不能单独证明开展了放牧。');
  table(["geography.gded8-upper-plate","geography.province-mnemonic-check"],'车牌首字与省级名称','首字/省级名称/类别','京|北京市|直辖市/粤|广东省|省/川|四川省|省/桂|广西壮族自治区|自治区','核对口诀时按省级全称去重，部分省区有多个简称。车牌只能提供登记线索。');
  table(["geography.gded8-upper-sansha","geography.xiang8-upper-then-and-now-administration"],'行政区划逐级核对','省级/地级/县级','海南省|三沙市|西沙区/海南省|三沙市|南沙区/广东省|广州市|越秀区/四川省|成都市|青羊区','以现行示例说明上下级隶属。历史区划还须核对当时的建置资料。');
  table(["geography.keep-crop-use-and-suitable-growing-areas-as-separate-columns","geography.xiang8-upper-sugar-source"],'作物的用途与热量条件','作物/利用类别/产地举例','油菜|油料|长江流域/甘蔗|糖料|广西/甜菜|糖料|内蒙古/香蕉|水果|海南','甘蔗需较多热量，甜菜适应较凉爽条件。同一用途可以对应不同作物。');
  table(["geography.keep-distinct-kinds-of-cultural-records-separate-when-reading-a-curated-inventory"],'文化资料按什么单位统计','载体/统计对象/计数单位','照片|图像数量|张/问候语|语种数量|种/音乐|作品数量|首/自然音响|录音片段|段','表中单位各有对象。统计“地球之音”资料时不把不同单位直接合计。');
  table(["geography.landform-name-category","geography.pep-seven-upper-land-table"],'查地形区时保留三项','地形区/类型/所在大陆','华北平原|平原|亚欧大陆/青藏高原|高原|亚欧大陆/四川盆地|盆地|亚欧大陆/亚马孙平原|平原|南美大陆','再用剖面核实。平原通常低平，高原海拔较高，盆地四周较高中部较低。');
  table(["geography.record-earthquake-time-location-and-magnitude-as-separate-evidence-fields","geography.warning-matrix","geography.weather-evidence"],'读一份带行列标题的记录','模拟项目/时段或位置/读数','气温|午后|32 ℃/降雨|一小时|16 毫米/积水|低洼点|6 厘米/地震|甲海域|5.0 级','均为独立假设例子。地震还要补实际日期、时刻、震中与震级类型，气象观测和灾情影响须分开。');
  table(["geography.regional-opera-comparison"],'戏曲与地域线索','剧种/流行地例/舞台资料','秦腔|陕西|唱腔说明/越剧|浙江|表演记录/川剧|四川|舞台技艺','流行地域与艺术特征分栏。要比较特定唱腔，需核实剧种和对应表演资料。');
  table(["geography.river-bar-and-label"],'河长与流经国家分列','模拟河流/长度/流经国家','河流甲|2400 千米|甲国、乙国/河流乙|1700 千米|丙国/河流丙|1150 千米|乙国、丁国','资料为虚拟例子。沿同一行核查，一条河的长度不决定经过多少个国家。');
  table(["geography.shaanxi-relic-caption"],'陕西遗址定位','遗址/相关时期/所在地','秦始皇陵|秦|西安临潼/汉阳陵|西汉|陕西咸阳/大明宫遗址|唐|陕西西安','这里标明遗址所在地。出土文物目前的收藏和展出地点仍需查图录。');
  table(["geography.trade-table","geography.two-way-trade"],'贸易方向先定观察者','示例货物/甲方记录/乙方记录','甲售出原料|出口|进口/乙返销成品|进口|出口/乙售出设备|进口|出口','模拟两地贸易表，比较两岸或不同时期的货品构成还要保持统计方、年份和分类一致。');
  table(["geography.xiang8-upper-manufacturing-clusters","geography.xiang8-upper-navigation-product"],'产业分类与产品用途','产品举例/技术领域/应用场景','导航终端|电子信息|出行定位/工业机器人|智能制造|自动装配/光伏组件|新能源|太阳能发电','按领域统计集群要用同一版名录。一个集群可以形成多种产品，不按产品数计集群数。');

  dossier(["geography.gded7-upper-walk"],'植物名牌怎样核实','农档人','识别|名称标签|核对树种与调查点/观察|形态记录|写可见的叶形和树皮特征/导赏|资料出处|习性和价值注明可靠来源','现场观察与资料补充要分别标记。');
  dossier(["geography.gded8-upper-autumn"],'给晒秋照片补题注','地档农','地点|呈坎村|按照片说明定位/时点|拍摄日期|从原始资料核日期/内容|晾晒活动|识别画面可见的晾晒物','不能由单日照片推到全年活动或所有村庄。');
  dossier(["geography.irrigation-site-context"],'灌溉遗产的环境条件','地档农','地势|高程剖面|查水源与农田的高差/水分|干湿资料|按气候资料核当地需求/水系|流域图|沿引水线路定位服务范围','工程所在地点与整个灌区范围分开观察。');
  dossier(["geography.keep-fruit-growing-suitability-separate-from-observed-orchard-distribution"],'猕猴桃的适生与实种','农地数','条件|水热资料|先判断气候适宜性/野生|野外记录|查地点与植物鉴定资料/果园|栽培统计|栽培面积应查种植档案','适合生长、发现野生植株和已建立果园分别需要证据。');
  dossier(["geography.loess-diet"],'从地方食物追溯当地农业','人农档','菜食|配料记录|查食物使用的粮食种类/作物|种植资料|核实黄土高原当地栽培实况/来源|购销记录|区分本地产出与外地调入','饮食习惯与生产有关，还要考虑贸易和文化传统。');
  dossier(["geography.loulan-site-evidence"],'楼兰遗址与古环境','城地档','遗址|建筑遗迹|记录当前可见形态/环境|沉积记录|调查过去水文与地表环境/变化|分期年代|比较多个时期的环境线索','今日景象不能单独解释古代聚落变化。');
  dossier(["geography.old-map-regional-names","geography.pep-seven-upper-village-name"],'从旧地名到今天的位置','文地城','旧图|原有地名|核对制图年代/参照|河流山脉|比较相邻地物的位置/现状|现代地图|核对地名沿革及聚落变化','同名不能直接证明同一地，名称改变也未必发生迁移。');
  dossier(["geography.pep-seven-upper-observation-check","geography.separate-a-climate-boundary-from-a-claim-that-a-plant-changed-its-species"],'由观察提出核查问题','地农档','发现|样点记录|写地点与日期/核实|重复观察|相同条件下复查植物分布/解释|物种鉴定|结合鉴定和历史记录查变化','发现分布不同不能直接推论物种自身改变。');
  dossier(["geography.waterfall-inquiry","geography.yangtze-resource-constraints"],'河段开发的条件与限制','地数农','地形|河床落差|结合剖面判读/水量|流量记录|分季节查看/约束|生态资料|调查敏感生境和其他用水需求','瀑布或峡谷的照片不能代替可开发量评估。');
  dossier(["geography.xiang8-upper-livestock-survey"],'怎样比较两地畜牧业','地人数','环境|饲草来源|区分放牧草料和外购饲料/生产|饲养方式|核实品种、规模和管理方式/结果|单位产出|采用相同周期与统计对象','对齐调查口径后才能比较生产特点。');
  dossier(["geography.xiang8-upper-stamp-cultural-evidence"],'纪念邮票的图文对照','人人文','图像|服饰细节|只记录可见的服饰与活动/活动|人物场景|对照题注核身份/主题|发行说明|查明邮票纪念主题','以题注核对图像含义，不能仅凭一件服饰判断个人身份。');

  activity(["geography.compare-jing-wei-turbidity-at-matching-confluence-times","geography.frame-a-geography-comparison-with-a-shared-time-place-and-measure"],'固定汇流时段再比较','模拟两条河汇流取样，颜色辅助显示相对清浊。选择同一时段比较实际含沙记录。假设数据不代表泾河、渭河实测。',
    [named('甲河时段','上午/中午/傍晚'),named('乙河时段','上午/中午/傍晚',2)],(a,b)=>{
      const u=[2,9,6][a],v=[5,7,1][b],color=x=>'rgb('+(53+x*16)+','+(156-x*4)+','+(174-x*13)+')';
      const art=terrain()+path('M40 0L87 68Q98 113 180 122','none',color(u),38)+path('M310 0L257 62Q238 98 180 122','none',color(v),38)+
        path('M180 122Q164 152 193 216','none',stone,50)+pill(93,34,135,'甲 '+u+' kg/m³')+pill(267,34,135,'乙 '+v+' kg/m³',blue)+
        repeat(2,i=>line(39+i*174,153,146+i*174,153,ink,3)+grip(39+i*174+53.5*(i?b:a),153,i));
      return [art,a!==b?'所选时段不同，先对齐两条记录，再比较含沙量。':
        '同期甲比乙每立方米'+(u>v?'多':'少')+Math.abs(u-v)+' 千克泥沙。换时段后相对清浊可能改变，不能断言一条河永远更清。'];
    },[['对齐时段',a=>[a,a]],['一起换时间',a=>[(a+1)%3,(a+1)%3]]],(i,x)=>(x-39-174*i)/53.5);
  activity(["geography.dujiangyan-irrigation-diversion-sediment-and-downstream-use"],'岷江分水的简化模型','拖动分流比例，再改变上游来水，看进入灌区与其余下泄的相对水量。为理解都江堰作用设计，忽略损耗和蓄水变化。',
    [['分入灌区',10,90,40,'%',5],['上游水量',20,100,60,' 份',10]],(p,n)=>{
      const a=n*p/100,b=n-a;
      const art=terrain()+mountain(58,33,.9)+path('M0 38L98 67L178 85','none',blue,n*.36)+
        path('M178 85Q223 32 360 48','none',sea,a*.36)+path('M178 85Q185 144 360 151','none',aqua,b*.36)+
        arrow(117,71,156,79,paper)+icon('field',262,96,.82)+pill(268,21,157,'灌区 '+a+' 份')+
        pill(90,119,151,'来水 '+n+' 份',ink)+pill(274,150,140,'下泄 '+b+' 份',blue)+marker(p-10,80);
      return [art,'本例来水 '+n+' 份＝分入灌区 '+a+' 份＋其余 '+b+' 份。实际分流还受水位和河床条件影响，防洪、排沙效果须结合同期观测。'];
    },[['来水少',p=>[p,20]],['来水多',p=>[p,100]],['对半分',()=>[50]]]);
  activity(["geography.gded8-upper-inland","geography.xiang8-upper-drainage-divide"],'终点在哪里','拖动水滴，从山地水源追踪到终点。切换下游地形，对照内流河和外流河。抽象水系示意。',
    [named('沿河位置','河源/山前/中下游/终点'),named('下游去向','内陆湖/海洋')],(k,m)=>{
      const pts=[[54,48],[126,115],[201,87],[282,129]],end=m?'海洋':'内陆湖';
      const art=rect(0,0,360,216,sand)+mountain(50,41,1.5)+
        path('M54 48L126 115L201 87L282 129','none',sea,9)+
        (m?path('M360 41Q238 75 278 161L360 189Z',aqua):oval(287,123,46,34,aqua))+
        sapling(142,106)+home(171,89)+txt(297,131,end)+
        repeat(4,i=>spot(i,k,...pts[i],i+1))+marker(k,3);
      return [art,['高山源区不能单独确定内外流。','沿河聚落表明水与生活联系，仍要查出口。','沿水道继续追踪，不能只看流向。',m?'河水最终入海，属外流河。':'河水终止于内陆，属内流河。可对照塔里木河水系。'][k]];
    },[['向下游',k=>[(k+1)%4]],['检查终点',()=>[3]],flip(1,'改变出口')]);
  activity(["geography.read-karez-flow-direction-from-the-underground-channel-profile"],'地下水渠的坡向','移动暗渠末端的高度，判断水能否借地势流到绿洲。坎儿井示意，断面高度经过夸张。',
    [['渠首高度',50,100,90,' m',5],['渠尾高度',20,90,35,' m',5]],(a,b)=>{
      const y=183-a,z=183-b;
      const art=rect(0,0,360,216,sky)+mountain(38,39,1.5)+sunIcon(275,23,.8)+path('M0 45L360 80V216H0Z',sand)+
        repeat(5,i=>line(50+i*65,50+i*6.2,50+i*65,y+(z-y)*i/4,stone,8))+
        line(50,y,310,z,blue,9)+(a===b?'':a>b?arrow(131,y+(z-y)*.31,229,y+(z-y)*.69,paper):arrow(229,y+(z-y)*.69,131,y+(z-y)*.31,paper))+
        grip(50,y,0,true)+grip(310,z,1,true)+sapling(324,75)+home(302,76)+txt(180,204,'渠首 '+a+' m · 渠尾 '+b+' m');
      return [art,'渠首与渠尾高差为 '+(a-b)+' 米。'+(a>b?'由左向右具备自流条件，暗渠有助减少暴露蒸发。':a===b?'两端等高，示意中缺少自流坡降。':'水力坡向反转，不具备从渠首向右自流的条件。')];
    },[['正常坡向',()=>[90,35]],['等高',()=>[65,65]],['反向',()=>[50,85]]],(i,x,y)=>183-y);

  activity(["geography.polar-land-ice-flow-and-sea-level-evidence"],'陆地冰和浮冰的水位对照','切换冰的位置，拖动融化进度。简化为同一淡水系统，忽略盐度与热膨胀，融水全部进入水体。',
    [named('冰的位置','陆地/漂浮'),['融化比例',0,100,45,'%',5]],(k,p)=>{
      const left=1-p/100,y=121-(k?0:p*.23),side=62*Math.sqrt(left);
      const art=rect(0,0,360,216,sky)+rect(0,y,360,216-y,sea)+path('M0 66H96L142 216H0Z',stone)+
        (left?rect((k?221:49)-side/2,k?y-side*.1:66-side,side,side,ice,5):'')+
        (k?'':path('M85 62Q106 77 134 '+y,'none',aqua,p?5:0))+
        line(133,121,350,121,gold,2,'4 4')+txt(336,32,'黄色虚线 · 初始水位',ink,13,'end')+
        repeat(6,i=>line(305,76+i*12,327,76+i*12,ink,2))+rail(p/100,1);
      return [art,k?'浮冰已经排开与自身等重的水。理想模型中融化后水位基本不变。':'原本在陆地上的冰融水进入水体，增加了水量。当前已有 '+p+'% 的冰融水进入水体。'];
    },[['全部融化',()=>[,100]],['恢复',()=>[,0]],flip(0,'换冰的位置')]);

  activity(["geography.marine-fossils-and-changing-land-sea-evidence","geography.order-deposition-uplift-and-erosion-using-their-separate-landscape-traces"],'含海洋化石的岩层怎样露出','沿地貌演化序列拖动剖面，切换含化石层。模型只演示一种可能过程，地层高度和时间未按比例。',
    [named('阶段','海底沉积/地层抬升/地表侵蚀'),named('化石层','隐藏/显示',1)],(k,v)=>{
      const y=k?79:162,top=k===2?66:y-38;
      const art=rect(0,0,360,216,sky)+rect(0,102,360,114,aqua)+
        path('M0 123L45 '+top+'H257L311 136V216H0Z',sand)+
        repeat(4,j=>line(48,y-9+j*16,254,y-9+j*16,j===1?red:stone,j===1?11:3))+
        (v?repeat(5,j=>group(71+j*38,y+7,path('M-8 0Q-4-10 8 0Q-4 10-8 0ZM8 0L14-4V4Z',paper)+dot(-3,-1,1,ink))):'')+
        (k===2?path('M105 48L145 86L194 48Z',sky):'')+
        line(0,102,360,102,ink,1.5,'4 5')+pill(283,23,121,'海平面参照')+marker(k,2);
      return [art,['观察原地海相沉积及其中化石，推测沉积时的环境。','岩层整体升高，海相层可以出现在今天的陆地。','侵蚀切开表层，使较老地层接近地表或出露。'][k]+(v?'还要核实化石与岩层的原生关系。':'没有化石资料时，需另查岩性和沉积构造。')];
    },[['前进一阶段',k=>[(k+1)%3]],flip(1,'查看化石层')]);

  function profile(ids,title,labels,elev,explain){
    const places=labels.split('/'),z=elev.map(h=>150-h/33);
    activity(ids,title,'沿同一条剖面线逐点取样。地形高度为构造数据，米数只用于练习分层判读。切换设色和测杆读数。',
      [tabs('剖面位置',places),named('图例','高度带/估计值')],(k,m)=>{
        const color=elev.map(n=>n>=2000?stone:n>=500?sand:mint),v=elev[k];
        const art=rect(0,0,360,216,sky)+repeat(5,i=>tap(0,i,rect(5+i*70,z[i],70,164-z[i],color[i])+dot(40+i*70,z[i],6,ink)))+
          path('M40 '+z[0]+repeat(4,i=>'L'+(110+70*i)+' '+z[i+1]),'none',ink,2)+
          line(40+70*k,z[k],40+70*k,191,red,2,'3 4')+
          pill(178,20,262,places[k]+' · '+(m?v:v>=2000?'≥ 2000':v>=500?'500 至不足 2000':'不足 500')+' m')+
          line(40,191,320,191,ink,3)+grip(40+k*70,191);
        return [art,'自左向右第 '+(k+1)+' 点。'+explain+(m?'测点读数不能当成整个区域均值。':'同一颜色只说明落在同一区间。')];
      },[...picks(5),flip(1,'切换图例')],(i,x)=>(x-40)/70);
  }
  profile(["geography.island-topography"],'从台湾岛西部读到东部','西岸/西部平原/山麓/中部山地/东岸',[10,90,820,2660,55],'西部低地较宽，中部山地较高，向东侧海岸落差显著。');
  profile(["geography.match-regional-scene-notes-to-the-labeled-intervals-of-a-transect","geography.relief-rain-transects"],'从东部低地到西北内陆','东部低地/过渡带/高原地带/山地/内陆盆地',[70,550,1230,2800,1010],'选取由东向西北的示意线路。地势总体变化和沿线局部起伏要分开观察。');
  activity(["geography.transport-terrain-response","geography.xiang8-upper-bridge-over-valley","geography.xiang8-upper-route-crossing-relief"],'跨谷架桥或沿坡绕行','改变沟谷深度和桥面跨度。比较直达距离与沿折线路程。地形和路线高度采用同一网格，仅模拟两种线路。',
    [['谷深',20,100,75,' m',5],['跨距',120,300,180,' m',10]],(d,w)=>{
      const x=180-w/2,u=180+w/2,v=62+d,dist=2*Math.hypot(d,w/2);
      const art=rect(0,0,360,216,sky)+path('M0 62H'+x+'L180 '+v+'L'+u+' 62H360V216H0Z',sand)+
        path('M'+x+' 62L180 '+v+'L'+u+' 62','none',stone,5)+line(x,62,u,62,ink,8)+
        line(180,66,180,v,red,2,'4 3')+dot(180,v,9,aqua)+grip(u,62,1)+grip(180,v,0,true)+
        txt(180,31,'桥面跨距 '+w+' m')+pill(180,192,238,'沿坡约 '+round(dist)+' m');
      return [art,'两条路线相差约 '+round(dist-w)+' 米。沟谷和水道使线路受限，桥梁可减少绕行。选址还需核对地质、通行坡度和工程成本。'];
    },[['深谷',()=>[100]],['浅谷',()=>[25]],['增大跨距',d=>[d,300]]],(i,x,y)=>i?2*(x-180):y-62);

  const rad=Math.PI/180,cos=n=>Math.cos(n*rad),sin=n=>Math.sin(n*rad);
  const cosmos=()=>wood()+repeat(39,i=>dot(11+(i*71)%338,5+(i*137)%201,i%3?1:1.8,'#ffffff80'));
  const ball=(x,y,r)=>group(x,y,dot(0,0,r,sea,ice,2)+repeat(5,i=>oval(0,0,r*(i+.2)/5,r,'none','#87cada',1))+
    repeat(7,i=>line(-r*cos((i-3)*20),r*sin((i-3)*20),r*cos((i-3)*20),r*sin((i-3)*20),'#9bdaee',1)));

  activity(["geography.earth-shape-evidence-chain","geography.gded7-upper-round"],'哪些观察能检验地球形状','模拟改变平行光相对于物体的角度，比较球与圆片的正投影。再分开看环航、太空影像与月食轮廓的证据。',
    [['圆片倾角',0,90,48,'°',3],named('证据','月食轮廓/环航/太空影像')],(angle,k)=>{
      const art=cosmos()+txt(88,22,'球体',ice)+txt(267,22,'圆片',ice)+ball(88,64,29)+
        group(267,64,oval(0,0,36,6,gold,paper),1,angle)+
        repeat(2,j=>arrow(90+177*j,99,90+177*j,113,ice))+
        dot(88,145,27,paper)+oval(267,145,27,Math.max(.65,27*cos(angle)),paper)+rail(angle/90);
      return [art,['圆片倾角改变时，投影会变扁。球体从各方向投影都呈圆形，可解释多次月食中地影的弧形边缘。','沿一个大方向环航并返回出发地提供航行证据。记录路线与起终点后，再同其他证据比较。','太空影像提供从外部直接观察地球形状的证据，判断精细尺寸还需要测量。'][k]];
    },[['正面',()=>[0]],['近侧面',()=>[81]],['换证据',(a,k)=>[a,(k+1)%3]]]);

  activity(["geography.gded7-upper-pendulum"],'傅科摆的两个参照','取北极上空俯视的理想模型，拖动地面转角，切换到随地面转动的观察者。只演示参照关系，不用于估计教室中的转速。',
    [['地面转角',0,180,45,'°',5],named('参照','对远星/对地面',1)],(a,k)=>{
      const ground=k?0:-a,axis=k?a:0;
      const art=cosmos()+dot(105,95,80,sand,paper,2)+group(105,95,repeat(12,i=>group(0,0,line(0,-77,0,-66,stone,2),1,i*30))+
        path('M0-78L7-62H-7Z',red)+line(0,-60,0,60,red,2,'3 3'),1,ground)+
        repeat(Math.floor(a/15)+1,i=>group(105,95,line(0,-57,0,57,'#88523966',1.4),1,ground+15*i))+
        group(105,95,line(0,-68,0,68,ink,4)+dot(0,-43,10,blue,paper,1.5),1,axis)+
        txt(267,49,k?'随地面看':'以远星为参照',paper,15)+txt(268,91,'红 · 地面标记',ice)+txt(268,124,'蓝 · 摆动线',ice)+
        txt(268,154,'转过 '+a+'°',gold)+marker(a,180);
      return [art,k?'地面标记保持在视野上方，摆动方向相对地面偏转。沙盘上不同方向的痕迹是观察现象。':'摆动平面相对远星保持近似固定，地面随地球自转。用这一关系解释观测结果，其他纬度的相对偏转速率不同。'];
    },[['零角度',()=>[0]],['转过直角',()=>[90]],flip(1,'换参照')]);

  activity(["geography.gded7-upper-clock","geography.longitude-latitude-span"],'同一钟表时间下的日照','以春分或秋分附近的理想情况比较两地。按北京时间读钟，改变观察位置，比较同一时刻的太阳时。忽略均时差。',
    [['北京时间',0,23,7,' 时'],['乙地东经',75,135,75,'°',3],['乙地北纬',15,55,40,'°',5]],(h,l,b)=>{
      const solar=lon=>(h*60+4*(lon-120)+1440)%1440,clock=v=>String(Math.floor(v/60)).padStart(2,'0')+':'+String(v%60).padStart(2,'0');
      const art=wood()+repeat(2,i=>{
        const x=91+i*178,t=solar(i?l:114),alt=cos(i?b:25)*cos((t-720)/4);
        return rect(x-79,11,158,155,alt>0?sky:'#254f6a',14)+
          txt(x,33,(i?'乙 '+l:'甲 114')+'°E',alt>0?ink:ice)+line(x-64,103,x+64,103,mint,3)+
          sunIcon(x+50*sin((t-720)/4),103-52*alt,.52)+
          pill(x,146,134,'太阳时 '+clock(t),ink);
      })+marker(h,23);
      return [art,'两地同时使用北京时间 '+h+' 时。乙的地方太阳时相对甲'+(l===114?'相同':(l>114?'早到正午 ':'晚到正午 ')+Math.abs(l-114)*4+' 分钟')+'。东西差看经度，南北日照条件还要看纬度。'];
    },[['同经度',h=>[h,114]],['早晨对照',()=>[7,75]],['中午对照',()=>[12,114,50]]]);

  activity(["geography.gded7-upper-compare","geography.pep-seven-upper-habitability-evidence"],'行星环境条件筛选','在假设行星表中修改三个观察字段，比较缺少温度、水或大气证据时的判断。示意场景只检查给定条件。',
    [['地表测温',-90,150,18,' ℃'],named('水的线索','未核实/冰/液态记录',2),named('大气资料','未知/近地面常压',1)],(t,w,a)=>{
      const art=cosmos()+dot(98,91,64,t<=0?ice:t>100?clay:w===2?blue:stone)+
        (a?dot(98,91,70,'none','#b0e7f988',8):'')+oval(70,79,17,12,'#1837494f')+oval(127,106,20,23,'#ffffff33')+
        pill(263,38,148,t+' ℃',paper,ink)+pill(263,90,148,['水待查','检测到冰','液态水线索'][w],blue)+
        pill(263,142,148,a?'常压示例':'气压待查',pine)+marker(t+90,240);
      return [art,!a?'气压未给出，不能套用标准大气压下水的相变温度。':w!==2?'冰或缺失记录并不能确认当前存在液态水。':
        t<0||t>100?'常压和当前温度不利于纯水稳定保持液态，还要核对观测地点与时刻。':'给出的温度和液态水线索可以继续核查，仍不足以证明有生命。'];
    },[['低温',()=>[-40,1,1]],['高温',()=>[135,2,1]],['缺气压',()=>[22,2,0]]]);
  activity(["geography.gded7-upper-space"],'画面中的距离可信么','把两颗天体符号独立放大，再切换两点间距。该示例故意允许大小与间距采用不同倍数。',
    [['图标倍率',1,4,2,' 倍'],['间距倍率',1,3,2,' 倍']],(a,b)=>{
      const x=180-40*b,y=180+40*b;
      const art=cosmos()+txt(180,24,'未标统一比例的示意图',ice)+dot(x,99,10*a,gold)+ball(y,99,7*a)+
        line(x,153,y,153,ice,1.6,'5 4')+dot(x,153,4,paper)+dot(y,153,4,paper)+rail((b-1)/2,1);
      return [art,'两图标中心相距 '+80*b+' 个绘图单位，较大图标直径为 '+20*a+' 个绘图单位。改变画法可以改变图面比值，真实直径和距离需要有单位的资料。'];
    },[['只放大图标',()=>[4]],['只放大间距',a=>[a,3]],['同倍缩放',()=>[2,2]]]);

  const solarTerms='立春 雨水 惊蛰 春分 清明 谷雨 立夏 小满 芒种 夏至 小暑 大暑 立秋 处暑 白露 秋分 寒露 霜降 立冬 小雪 大雪 冬至 小寒 大寒'.split(' ');
  function calendar(ids,title,start,lesson){
    activity(ids,title,'拖动环上的金色指针，沿顺时针方向读二十四节气。按立春、立夏、立秋、立冬分为四段。站点花期为假设观察，仅演示地方差异。',
      [tabs('节气',solarTerms,start),named('观察站','甲站/乙站'),named('花期阶段','始花/盛花')],(k,s,phase)=>{
        const a=k*15,x=104+80*sin(a),y=104-80*cos(a),seen=2+s*2+phase;
        const art=wood()+repeat(24,i=>{
          const u=104+80*sin(i*15),v=104-80*cos(i*15);
          return tap(0,i,dot(u,v,8,[mint,gold,clay,ice][Math.floor(i/6)])+(i%6?'':txt(104+53*sin(i*15),109-53*cos(i*15),solarTerms[i],paper,12)));
        })+txt(104,108,solarTerms[k],gold,16)+grip(x,y,0,true)+
          txt(272,42,'传统分季 · '+'春夏秋冬'[Math.floor(k/6)],ice)+
          txt(271,74,s?'乙站':'甲站',paper,16)+sapling(273,154,2.1)+
          (k===seen?repeat(phase?9:3,i=>dot(253+i%3*17,108+Math.floor(i/3)*12,4,peach)): '')+
          pill(271,189,154,(phase?'盛花':'始花')+' · '+solarTerms[seen],paper,ink);
        return [art,'前一个为'+solarTerms[(k+23)%24]+'，后一个为'+solarTerms[(k+1)%24]+'。示例'+(s?'乙':'甲')+'站'+(phase?'盛花':'始花')+'记录落在'+solarTerms[seen]+'。'+lesson];
      },[['下一节气',k=>[(k+1)%24]],['前一节气',k=>[(k+23)%24]],flip(1,'换观察站'),flip(2,'对照花期')],(i,x,y)=>(Math.round(Math.atan2(x-104,104-y)/rad/15)+24)%24);
  }
  calendar(["geography.gded7-upper-terms","geography.gded8-upper-rape","geography.solar-term-farm-almanac-local-phenology-evidence","geography.xiang8-upper-solar-term-season"],'节气环与地方花期',3,'同一节气可出现不同物候。比较应固定物种、阶段、年份和观察方法。');
  calendar(["geography.gded8-upper-card","geography.gded8-upper-customs","geography.gded8-upper-festival","geography.gded8-upper-proverb"],'节气、习俗与实际农时',15,'中国农民丰收节在秋分。冬至习俗和芒种农谚要附地点，当地播种及收获另查农事记录。');
  activity(["geography.gded7-upper-movement"],'自转还是公转的周期','分别移动日内时刻和一年中的位置，检查一天内重复的现象与年度变化。周年位置按四个节气示意。',
    [['日内时刻',0,23,13,' 时'],named('年内位置','春分/夏至/秋分/冬至')],(h,k)=>{
      const a=k*90,x=258+71*sin(a),y=92-61*cos(a);
      const art=cosmos()+ball(82,85,52)+path('M82 33A52 52 0 0 0 82 137Z','#0b1d37b0')+
        dot(82+44*cos((h-12)*15),85+44*sin((h-12)*15),6,gold)+sunIcon(258,92)+oval(258,92,71,61,'none',ice)+
        ball(x,y,13)+line(x-6,y+18,x+6,y-18,gold,2)+txt(83,164,'自转 · 一日',ice)+txt(254,164,'公转 · 一年',ice)+marker(h,23);
      return [art,'左图是地球自转的日变化示意，右图是公转的年变化。季节还与地轴倾斜并保持近似固定指向有关。当前年内位置为'+['春分','夏至','秋分','冬至'][k]+'。'];
    },[['过半日',h=>[(h+12)%24]],['过一季',(h,k)=>[h,(k+1)%4]]]);

  activity(["geography.cave-estimate"],'洞底面积的近似值','拖动上视图中的长和宽，试用矩形、椭圆或三角形包络地面。虚线轮廓为不规则洞底示意。洞高不参与本次地面面积估算。',
    [['进深',6,24,18,' m'],['宽度',4,12,9,' m'],named('近似形状','矩形/椭圆/三角形',1)],(a,b,k)=>{
      const u=5*a,v=5*b,area=a*b*[1,Math.PI/4,.5][k];
      const art=paperDesk()+group(166,97,(k===1?oval(0,0,u,v,mint):k===2?path('M'+(-u)+' '+v+'L0 '+(-v)+'L'+u+' '+v+'Z',mint):rect(-u,-v,u*2,v*2,mint))+
        '<g transform="scale('+u+' '+v+')"><path d="M-.95-.1L-.87-.72L-.3-.8L.16-1L.79-.65L1 .32L.7 .88L.32 .63L-.26 .98L-.85 .67Z" fill="none" stroke="#894b2f" stroke-width="2" vector-effect="non-scaling-stroke" stroke-dasharray="5 3"/></g>'+
        line(-u,0,u,0,ink,1.5,'3 4')+line(0,-v,0,v,ink,1.5,'3 4')+grip(u,0,0)+grip(0,-v,1,true))+
        txt(166,22,'进深 '+a+' m · 宽 '+b+' m')+pill(180,192,226,'约 '+round(area)+' m²');
      return [art,['长 × 宽','π × 半长轴 × 半短轴','底 × 高 ÷ 2'][k]+'，估计约 '+round(area)+' 平方米。比较图形多包和漏掉的部分，尺寸相同也可能因近似方法不同产生差异。'];
    },[['换一种形状',(a,b,k)=>[a,b,(k+1)%3]],['长而窄',()=>[23,5]],['接近圆形',()=>[11,11,1]]],(i,x,y)=>i?(97-y)/5:(x-166)/5);
  activity(["geography.distinguish-a-ridge-settlements-corridor-length-from-its-cross-slope-width"],'山脊村镇的三个尺度','切换到平面与高程视图，测量沿路、横向与海平面以上的距离。使用绿春材料的量级设计，宽度变化为练习参数，图形未按比例。',
    [['横向宽度',30,300,150,' m',10],named('视图','俯视/高程')],(v,k)=>{
      const art=k?rect(0,0,360,216,sky)+path('M0 166L130 62L216 62L360 166Z',leaf)+
        line(0,166,360,166,blue,3)+line(150,62,150,166,ink,2,'5 4')+home(172,62)+txt(188,117,'约 1700 m')+txt(68,192,'海平面')+target(1,0,268,191,137,'查看平面宽度'):
        terrain()+rect(30,106-v*.17,300,v*.34,sand,8)+line(30,106,330,106,ink,5)+
        repeat(8,i=>home(43+i*34,100,.56))+line(315,106-v*.17,315,106+v*.17,red,3)+grip(315,106+v*.17,0,true)+
        txt(180,27,'主干道约 6000 m')+txt(180,190,'横向 '+v+' m');
      return [art,k?'海拔相对于海平面量取。山脊聚落的海拔不能直接当作主干道路程。':'沿路长度约为当前横向宽度的 '+round(6000/v)+' 倍。长和宽描述平面形态，海拔要换到高程图。'];
    },[flip(1,'切换视图'),['最窄位置',()=>[30,0]],['较宽位置',()=>[300,0]]],(i,x,y)=>(y-106)/.17);
  activity(["geography.gded8-upper-orders"],'一批货要派几车','假设同型号货车每车跑一趟，货物可分装。更改订单与单车载重，检查最后一车的装载率。',
    [['货量',1,36,23,' 吨'],['单车载重',3,12,6,' 吨']],(q,c)=>{
      const n=Math.ceil(q/c),load=q-(n-1)*c;
      const art=paperDesk()+repeat(n,i=>{
        const x=16+i%4*86,y=37+Math.floor(i/4)*47,f=i===n-1?load/c:1;
        return group(x,y,rect(0,-23,48,23,ice,3)+rect(0,-23*f,48,23*f,f<1?gold:pine,3)+rect(49,-16,20,17,blue,3)+
          rect(53,-13,9,7,paper,1)+dot(12,2,5,dark)+dot(56,2,5,dark));
      })+txt(180,164,'共 '+n+' 车 · 末车 '+load+' 吨')+marker(q-1,35);
      return [art,q+' ÷ '+c+' 的结果按所需完整车次向上取整，共 '+n+' 趟，末车剩余运力 '+(c-load)+' 吨。'];
    },[['整车装满',(q,c)=>[c*3,c]],['多一吨',(q,c)=>[2*c+1,c]],['改变运力',(q,c)=>[q,c===3?8:3]]]);

  activity(["geography.compare-two-production-sites-under-a-common-map-criterion","geography.dual-development-chart","geography.screen-a-winter-tourism-season-by-observed-snow-days-and-site-access"],'同时检查两项约束','比较虚拟甲乙丙三地，拖动门槛横线和竖线，满足两项最低要求的地点才会进入绿色区域。分值越大表示越有利。',
    [['第一项下限',10,90,45,' 分',5],['第二项下限',10,90,60,' 分',5],named('评估目标','原料和市场/经济与生态/冰雪与通达')],(a,b,k)=>{
      const pts=[[[82,39],[63,68],[33,89]],[[88,23],[58,72],[35,84]],[[75,38],[59,75],[25,85]]][k];
      const [xx,yy]=[['原料便利','市场可达'],['经济收益','生态表现'],['同季积雪','交通便利']][k];
      const x=48+a*2.75,y=174-b*1.48;
      const art=paperDesk()+rect(48,26,275,148,paper)+rect(x,26,323-x,y-26,mint)+line(x,26,x,174,blue,2)+line(48,y,323,y,blue,2)+
        txt(47,19,yy,ink,13,'start')+txt(325,208,xx,ink,13,'end')+
        pts.map(([u,v],i)=>dot(48+u*2.75,174-v*1.48,12,u>=a&&v>=b?pine:red)+txt(48+u*2.75,179-v*1.48,'甲乙丙'[i],paper)).join('')+
        grip(x,185,0)+grip(32,y,1,true);
      const pass=pts.map(([u,v],i)=>u>=a&&v>=b?'甲乙丙'[i]:'').filter(Boolean);
      return [art,xx+' ≥ '+a+'、'+yy+' ≥ '+b+' 的地点有 '+(pass.join('、')||'0 个')+'。'+['原料充足仍要检查运输时效与运费。','经济和生态要求要同时满足。','需核实同季节的实际积雪资料和可达性。'][k]];
    },[['生产条件',()=>[45,60,0]],['发展方案',()=>[45,60,1]],['观光条件',()=>[45,60,2]]],(i,x,y)=>i?(174-y)/1.48:(x-48)/2.75);

  const ring=(x,y,p,c)=>dot(x,y,48,'none','#d4e1d8',21)+
    (p===100?dot(x,y,48,'none',c,21):p?path('M'+x+' '+(y-48)+'A48 48 0 '+(p>50?1:0)+' 1 '+(x+48*sin(p*3.6))+' '+(y-48*cos(p*3.6)),'none',c,21):'')+
    txt(x,y+6,p+'%',ink,18);
  for(const [id,trade] of [[["geography.export-timeline"],true],[["geography.survey-review"],false]]){
    const unit=trade?'亿元':'人';
    activity(id,trade?'一种商品的份额和金额':'两道问卷的赞成比例',trade?'模拟出口构成。甲年总额 100 亿元，该商品占 40%。改变乙年的份额与总额。':'假设两道问卷的有效回答人数不同。分别读各自的赞成比例和人数，切勿把两个问题合并。',
      [['乙占比',0,100,60,'%',5],['乙总数',20,200,60,' '+unit,20]],(p,n)=>{
        const amount=n*p/100;
        const art=paperDesk()+txt(90,23,'甲 · 100 '+unit)+txt(270,23,'乙 · '+n+' '+unit)+ring(90,98,40,pine)+ring(270,98,p,blue)+marker(p,100);
        return [art,'甲为 40 '+unit+'，乙为 '+n+' × '+p+'% ＝ '+amount+' '+unit+'。'+(trade?'份额变化与对应的金额变化可能方向相反。':'两项统计分母与题意要分别保留，无法据此确定同时赞成两项的人数。')];
      },[['份额相等',()=>[40]],['分母相等',p=>[p,100]],['分母变小',()=>[60,40]]]);
  }
  activity(["geography.exchange-records"],'记录条数、人次与人数','模拟两地交流名册。逐次揭开记录，交叉核对学习、就业活动和参与者编号。每条代表一次活动参与。',
    [['已核对',1,6,4,' 条'],named('记录类型','全部/求学/就业')],(n,k)=>{
      const list=[[1,1],[2,2],[1,1],[3,1],[3,2],[1,2]],shown=list.slice(0,n).filter(([who,t])=>!k||t===k);
      const count=new Set(shown.map(v=>v[0])).size;
      const art=paperDesk()+repeat(6,i=>{
        const [p,t]=list[i],x=16+i%3*113,y=16+Math.floor(i/3)*69,on=i<n&&(!k||k===t);
        return tap(0,i+1,rect(x,y,102,59,on?(t===1?pine:blue):ice,9)+txt(x+51,y+23,i<n?'参与者 '+p:'待核',on?paper:ink)+txt(x+51,y+46,i<n?(t===1?'求学':'就业'):'—',on?ice:ink));
      })+txt(180,164,shown.length+' 人次 · '+count+' 人')+marker(n-1,5);
      return [art,'当前范围内有 '+shown.length+' 条记录，按参与者编号去重后为 '+count+' 人。一个人可重复参加或跨类型参加。'];
    },[['追加记录',n=>[n%6+1]],['全部核对',()=>[6,0]],['换类型',(n,k)=>[n,(k+1)%3]]]);

  activity(["geography.gded7-upper-milestone"],'世界人口的计数单位','以课本记载的 2022 年世界人口约 80 亿这一里程碑为例。切换每个符号代表的数量，核对统计范围。',
    [named('每点代表','1 亿/2 亿/5 亿/10 亿')],k=>{
      const step=[1,2,5,10][k],n=80/step;
      const art=wood()+txt(180,24,'世界 · 2022 年 · 约 80 亿',paper,16)+
        repeat(n,i=>dot(43+i%10*30,45+Math.floor(i/10)*15,5,i%2?ice:gold))+marker(k,3);
      return [art,n+' 个符号 × '+step+' 亿＝80 亿。分组方式改变，统计对象和时间仍是 2022 年全球人口这一里程碑。'];
    },[['换单位',k=>[(k+1)%4]],['一亿一组',()=>[0]]]);
  activity(["geography.gded7-upper-oceans"],'大洋面积同尺度对照','使用本课配图四大洋面积约数，单位为万平方千米。图条共用零起点，选择两行分别计算差值与倍数。',
    [named('甲洋','太平洋/大西洋/印度洋/北冰洋'),named('乙洋','太平洋/大西洋/印度洋/北冰洋',1)],(a,b)=>{
      const v=[18000,9300,7500,1500],names=['太平洋','大西洋','印度洋','北冰洋'];
      const art=paperDesk()+repeat(4,i=>tap(0,i,txt(13,31+i*40,names[i],ink,13,'start')+
        rect(76,16+i*40,v[i]/85,20,i===a?pine:i===b?blue:stone,6)+txt(341,31+i*40,v[i],ink,13,'end')))+rail(b/3,1);
      return [art,'两洋面积相差约 '+Math.abs(v[a]-v[b])+' 万平方千米。甲约为乙的 '+round(v[a]/v[b])+' 倍。换基准后倍数会变，绝对差值不变。'];
    },[['交换基准',(a,b)=>[b,a]],['换甲',a=>[(a+1)%4]],['换乙',(a,b)=>[a,(b+1)%4]]]);
  activity(["geography.gded7-upper-air"],'分级边界怎样读','按教学简表观察指数的整数边界，改变今日和昨日数值。图中只展示 0 到 150 的三段，不作实时空气质量查询。',
    [['今日指数',0,150,50],['昨日指数',0,150,74]],(v,p)=>{
      const grade=a=>a<=50?'一级':a<=100?'二级':'三级';
      const art=paperDesk()+repeat(3,i=>rect(24+104*i,74,104,47,[mint,gold,clay][i])+txt(76+104*i,102,['0–50','51–100','101–150'][i]))+
        txt(180,23,'今日 '+v+' · '+grade(v))+txt(180,194,'昨日 '+p+' · '+grade(p))+
        line(24,52,336,52,ink,2)+line(24,146,336,146,ink,2)+grip(24+v*2.08,52)+grip(24+p*2.08,146,1);
      return [art,'指数相差 '+Math.abs(v-p)+'。'+(grade(v)===grade(p)?'两者处于同一段，级别相同。':'两数跨过分级边界，分别对照区间端点。')];
    },[['看边界',()=>[51,50]],['同级比较',()=>[73,99]],['下一边界',()=>[100,101]]]);

  for(const [id,school] of [[["geography.drill-time-record"],true],[["geography.read-a-dated-vessel-map-as-a-snapshot-before-estimating-transport-delays"],false]]){
    const labels=school?['发布信号','离开起点','到达集合点','完成清点']:['航道受阻','拍摄分布图','恢复通行','积压疏解'];
    const times=school?[0,15,130,180]:[0,23,60,91],unit=school?'秒':'小时';
    activity(id,school?'同一路线的计时界线':'航道恢复时间怎样算','时间均为假设值。沿时间轴选起止事件，对比不同记录能支持的时长。'+(school?'此处只核对学校已给的演练记录。':'与苏伊士运河案例对照时须使用原始通告时刻。'),
      [tabs('起算事件',labels),tabs('终点事件',labels,2)],(a,b)=>{
        const x=i=>29+times[i]*300/times[3];
        const art=wood()+txt(180,21,'模拟时间轴 · '+unit,ice)+
          line(29,101,329,101,ice,3)+(b>a?line(x(a),101,x(b),101,gold,7):'')+
          repeat(4,i=>{
            const y=i%2?145:57;
            return line(x(i),y,x(i),101,mint,1,'4 4')+dot(x(i),101,6,i===a||i===b?gold:paper)+
              tap(1,i,txt(lim(x(i),45,315),y,labels[i],paper,12)+txt(x(i),y+16,times[i],gold,13));
          })+pill(180,193,206,b<=a?'请调整先后':(times[b]-times[a])+' '+unit,paper,ink)+
          grip(x(a),84,0)+grip(x(b),118,1);
        return [art,b<=a?'终点应晚于起算事件。':labels[a]+'到'+labels[b]+'相隔 '+(times[b]-times[a])+' '+unit+'。'+(school?'仅当两次记录选用同一条路线和相同起止事件，才可比较用时。':'一张分布图标记一个时刻。判断具体船舶延误还要核对其计划和实际通行时刻。')];
      },[['整体时段',()=>[0,3]],['中间两项',()=>[1,2]],['起点至第三项',()=>[0,2]]],
      (i,x)=>times.reduce((best,t,j)=>Math.abs(29+t*300/times[3]-x)<Math.abs(29+times[best]*300/times[3]-x)?j:best,0));
  }
  activity(["geography.gded7-upper-timeline"],'把年份放回等距时间轴','从 2000 年开始，拖动两个标记比较相隔年数，再改变每格表示的年数。时间轴用于编排航天档案，所选年份不表示另有历史事件。',
    [['甲年',2000,2025,2004,' 年'],['乙年',2000,2025,2018,' 年'],named('每格年数','1 年/2 年/5 年',1)],(a,b,j)=>{
      const s=[1,2,5][j],d=Math.abs(a-b),x=y=>30+(y-2000)*12;
      const art=cosmos()+txt(180,23,'一大格代表 '+s+' 年',ice)+line(30,105,330,105,ice,2)+
        repeat(26,i=>line(30+12*i,105,30+12*i,105+(i%s?6:18),i%s?ice:gold,2))+
        line(x(a),62,x(a),105,gold,2)+line(x(b),105,x(b),150,mint,2)+
        grip(x(a),62,0)+grip(x(b),150,1)+txt(31,92,'起点',paper,12)+
        pill(180,191,234,d+' 年 · '+round(d/s)+' 格',paper,ink);
      return [art,'相隔 '+d+' 年，除以每格 '+s+' 年，得到 '+round(d/s)+' 格。年距取两年之差，格距可以包含不足一整格的部分。'];
    },[['缩放刻度',(a,b,k)=>[a,b,(k+1)%3]],['同年',a=>[a,a]],['拉开',()=>[2001,2024]]],(i,x)=>2000+(x-30)/12);
  activity(["geography.pep-seven-upper-weather-tense"],'气象报道的时点','把今天当第 10 日。移动发言日与所指日期，看同一日期在不同说法中如何变化。只模拟时间关系。',
    [['发言日期',8,12,10,' 日'],['所指日期',8,12,11,' 日']],(a,b)=>{
      const x=n=>40+(n-8)*70;
      const art=paperDesk()+repeat(5,i=>tap(1,i+8,rect(10+i*70,69,60,78,i+8===b?mint:paper,7)+txt(x(i+8),94,(i+8)+'日')+
        (i%2?cloud(x(i+8),127):sunIcon(x(i+8),123,.7))))+
        line(x(a),28,x(a),69,ink,2)+grip(x(a),34,0)+line(x(b),147,x(b),184,ink,2)+grip(x(b),184,1)+
        txt(180,209,'上方为发言日 · 下方为所指日期',ink,12);
      return [art,a===b?'发言与所指日期相同，还需查看描述的是当前实况还是稍后预报。':a>b?'相对于发言日，这是 '+(a-b)+' 天前的情况，可查历史记录。':'这是发言日之后 '+(b-a)+' 天的预报，实际天气需待观测。'];
    },[['昨天',()=>[10,9]],['当天',()=>[10,10]],['明天',()=>[10,11]]],(i,x)=>8+(x-40)/70);
  activity(["geography.keep-cloud-shape-and-cloud-level-in-separate-columns-in-a-photo-description"],'云的外形和云底高度','观察三种云形示意，再打开测高记录层。测高记录使用假设值，云在画面中的位置不能作为高度尺。',
    [named('云形','积云/层云/卷云'),named('测高记录','未提供/已提供')],(k,m)=>{
      const art=rect(0,0,360,216,sky)+sunIcon(294,40,.8)+
        (k===0?group(133,75,cloud(0,0)+cloud(25,-10)+cloud(51,1),1.65):
          k===1?repeat(3,i=>oval(139+i*9,69+i*10,108-i*4,13,i===2?'#eaf4fa':paper)):
          repeat(6,i=>path('M60 '+(53+i*7)+'Q160 '+(30+i*8)+' 253 '+(62+i*6),'none',paper,2.8)))+
        path('M0 158L65 125L134 150L212 118L293 149L360 120V216H0Z',leaf)+
        pill(182,144,213,m?'示例云底 '+[900,500,7600][k]+' 米':'缺少高度记录')+marker(k,2);
      return [art,['团块状、顶部隆起，观察积云的外形。','呈较连续的层状，观察层云的外形。','呈纤细丝缕状，观察卷云的外形。'][k]+(m?'此时可引用独立测高记录。':'照片可辨外形，缺少测量资料时保留高度空栏。')];
    },[['改变云形',k=>[(k+1)%3]],flip(1,'核查测高资料')]);
  activity(["geography.pep-seven-upper-cooperation-label"],'合作称谓看哪些条件','假设甲乙两国开展合作，分别调整发展类别与半球位置。检查南北方向能否决定合作称谓。',
    [named('甲的发展类别','发展中/发达'),named('乙的发展类别','发展中/发达'),named('所在半球','均在北半球/分处南北/均在南半球',1)],(a,b,v)=>{
      const y1=v===2?128:50,y2=v===0?50:128;
      const art=cosmos()+ball(180,89,74)+line(16,89,344,89,gold,2,'5 4')+txt(315,77,'赤道',paper)+
        line(89,y1,271,y2,paper,2)+target(0,1-a,89,y1,124,'甲 · '+(a?'发达':'发展中'),a?red:pine)+
        target(1,1-b,271,y2,124,'乙 · '+(b?'发达':'发展中'),b?red:pine)+rail(v/2,2);
      return [art,(a&&b?'双方均为发达国家，本例不归入这两种称谓。':a||b?'一方发达、一方发展中，交流可按南北对话理解。':'双方均为发展中国家，称为南南合作。')+'改变南北半球位置不会改变发展类别。'];
    },[flip(0,'换甲类别'),flip(1,'换乙类别'),['只调位置',(a,b,m)=>[a,b,(m+1)%3]]]);
  activity(["geography.interpret-opposite-directions-in-a-water-habits-questionnaire"],'调查表中的两个“有”','模拟洗漱记录，分别开关“有随手关水”和“有漏水”。看看哪种回答表示节水习惯，哪种表示问题。',
    [named('有随手关水','无/有',1),named('有漏水','无/有',1)],(a,b)=>{
      const art=paperDesk()+repeat(2,j=>{
        const x=96+168*j,on=j?b:!a;
        return tap(j,1-(j?b:a),rect(x-71,15,142,137,paper,9)+txt(x,38,j?'关后漏水':'洗漱间歇')+
          path('M'+(x-39)+' 83v-22h60v20','none',stone,9)+
          (on?(j?repeat(3,i=>dot(x+21,93+11*i,4,aqua)):line(x+21,84,x+21,131,aqua,7)):'')+
          rect(x-34,126,89,12,blue,5)+pill(x,183,117,(j?b:a)?'有':'无',on?red:pine));
      });
      return [art,(a?'已记录随手关水。':'洗漱间歇仍在出水。')+(b?'另有漏水记录，应把漏水问题单列。':'未记录漏水。')+'两个问题方向不同，不能直接统计“有”的总数评价节水。'];
    },[flip(0,'切换习惯'),flip(1,'切换漏水'),['同为“有”',()=>[1,1]]]);

  activity(["geography.gded7-upper-village","geography.village-comparison"],'把两期村庄图对齐','向右拖开切换线，对比同一地点的前后变化。转入街面视图，观察哪些变化只在俯视时比较清楚。房屋与道路为教学示意。',
    [['显示后期',0,100,42,'%'],named('观察方向','俯视/街面')],(p,street)=>{
      const x=24+p*3.12;
      function scene(later){
        if(street)return rect(0,0,360,170,sky)+rect(0,109,360,61,mint)+
          repeat(later?7:5,i=>home(14+i*52,117,later?1.68:1.12))+sapling(291,129,later?1.55:1)+
          path('M0 139H360V154H0Z',later?ink:stone);
        return terrain()+path('M10 138Q150 101 241 130T366 109','none',aqua,15)+
          line(36,82,326,82,later?ink:stone,later?12:6)+(later?line(173,12,173,143,ink,9):'')+
          repeat(later?12:8,i=>{
            const u=i%6,v=Math.floor(i/6);
            return rect(28+u*54,31+v*63,25,18,red,3);
          })+northArrow(334,24);
      }
      const art=scene(false)+'<svg width="'+x+'" height="165" overflow="hidden">'+scene(true)+'</svg>'+
        line(x,0,x,166,ink,3)+grip(x,78)+rect(0,165,360,51,paper)+txt(77,196,'左 · 后期')+txt(287,196,'右 · 前期');
      return [art,'后期窗口占 '+p+'%。'+(street?'街面视角能查看局部外观，漏在画面之外的房屋不能靠推测补齐。':'俯视图便于比较建筑分布和道路连接。观察道路中部交叉口与东南侧房屋，再切换街面。')+'两期要核对拍摄地点、季节与角度。'];
    },[['前期',()=>[0]],['后期',()=>[100]],flip(1,'换观察方向')] ,(i,x)=>(x-24)/3.12);
  activity(["geography.gded8-upper-facility","geography.technology-farming"],'温室记录和控制装置','改变模拟传感器读数和温室设定值。观察开启自动通风前后，信息采集与设备动作的区别。温度阈值仅用于演示。',
    [['传感器',10,40,31,' ℃'],['示例阈值',15,36,26,' ℃'],named('设备模式','只记录/自动响应',1)],(t,q,k)=>{
      const active=k&&t>q;
      const art=rect(0,0,360,216,sky)+sunIcon(304,37)+
        path('M32 151V96Q32 22 175 22T318 96V151Z','#f6faf8c9',pine,3)+
        rect(0,150,360,66,leaf)+repeat(6,i=>sapling(67+i*41,151,.96))+line(68,69,68,137,stone,4)+
        pill(84,78,89,t+' ℃',ink)+
        dot(231,82,32,ice,blue,2)+repeat(4,i=>group(231,82,path('M0 0Q-17-23 0-27Q14-25 0 0',active?pine:stone),1,90*i))+
        (active?arrow(272,82,336,82,blue):'')+txt(160,122,active?'通风开启':'通风未开')+marker(t-10,30);
      return [art,'测温负责获取信息。'+(!k?'设备只记录，不按阈值动作。':active?'温度超过阈值，控制器发出通风指令。':'温度未超过阈值，示例控制器暂不通风。')+'若比较机械收获效率，另查同样作业量下的工时。'];
    },[flip(2,'换设备模式'),['低于阈值',()=>[14,26,1]],['刚好相等',()=>[26,26,1]]]);
  activity(["geography.location-conditions-and-work","geography.usa-farming-belts-climate-soil-and-market-evidence"],'叠读农区自然条件和市场','以理解美国农业区域专业化为例。观察三块假设农区，叠加水热、平坦耕地和运输层，找出不同条件的组合。数值未取自真实地图。',
    [named('农区','西区/中区/东区',1),named('图层','热量水分/地形/交通/叠合',3)],(k,m)=>{
      const art=rect(0,0,360,216,sky)+repeat(3,i=>{
        const x=13+112*i;
        return tap(0,i,rect(x,11,108,152,i===k?gold:paper,8)+
          rect(x+4,15,100,144,m===0||m===3?[sand,mint,ice][i]:paper,6)+
          txt(x+54,40,['西区','中区','东区'][i])+
          (m===0||m===3?txt(x+54,63,['偏干','温暖湿润','较湿润'][i],ink,12):'')+
          (m===1||m===3?(i===0?mountain(x+54,97,.84):i===1?icon('field',x+54,96,.85):hill(x+54,101,.85)):'')+
          (m>=2?txt(x+54,141,['距市场远','干线贯通','邻近城市'][i],blue,13):''));
      })+marker(k,2);
      return [art,['西区偏干、山地阻隔，核实灌溉和通行条件。','中区水热、平坦地形与交通共同提供生产条件，可联系玉米种植及饲料供给。','东区接近消费城市，考察市场需求时仍要核实地形和作物条件。'][k]+(m===3?'实际农业带还须查真实生产分布。':'单层信息不能解释全部生产差异。')];
    },[['切图层',(k,m)=>[k,(m+1)%4]],['叠合',k=>[k,3]],['换农区',k=>[(k+1)%3]]]);

  activity(["geography.replace-photo-detail-with-map-symbols-without-changing-relative-position","geography.xiang8-upper-outline-grid"],'用方格复核特征点','在虚构练习图上核对四个折点和校园地物。切换到符号图，拖动第三点检查对应位置。正式绘制国土轮廓时请用教材提供的规范底图和原坐标。',
    [['丙横坐标',0,8,6],['丙纵坐标',0,5,2],named('显示','实物提示/平面符号',1)],(u,v,k)=>{
      const x=a=>40+a*33,y=b=>179-b*30,px=x(u),py=y(v);
      const art=paperDesk()+repeat(9,i=>line(x(i),29,x(i),179,'#9aaea7',1)+txt(x(i),199,i,ink,12))+
        repeat(6,i=>line(40,y(i),304,y(i),'#9aaea7',1)+txt(23,y(i)+4,i,ink,12))+
        path('M73 149L139 59L238 89L271 149','none',leaf,6)+
        path('M73 149L139 59L'+px+' '+py+'L271 149','none',red,2,'4 4')+
        [[73,149],[139,59],[238,89],[271,149]].map(([a,b],i)=>k?dot(a,b,8,i%2?blue:pine,paper):i%2?home(a,b,.8):sapling(a,b,.8)).join('')+
        txt(180,20,k?'绿点 · 树木     蓝点 · 楼房':'地物位置示意')+northArrow(334,32)+grip(px,py,0)+grip(332,py,1,true);
      return [art,'第三点当前为（'+u+'，'+v+'）。'+(u===6&&v===3?'与示例底图对应，连线顺序也一致。':'红色线路与绿色底线不完全吻合。核对先横后纵和折点次序。')+'符号图须保留方向和图例。'];
    },[['核对底图',()=>[6,3,1]],['横移一格',()=>[5,3]],flip(2,'切换图例')],(i,x,y)=>i?(179-y)/30:(x-40)/33);

  activity(["geography.road-pattern"],'道路密度和联通范围','逐段接入虚构公路网。改变河两岸的连接状态，看线路密集是否等于两地可以互通。',
    [['西侧道路',1,4,3,' 条'],named('跨河通道','未接通/已接通')],(n,b)=>{
      const art=terrain()+path('M176 0Q144 80 182 178','none',aqua,19)+
        line(38,32,38,140,ink,6)+line(127,32,127,140,ink,6)+
        repeat(n,i=>line(38,32+i*36,127,32+i*36,ink,5))+
        path('M207 32L318 32L318 140L207 140Z','none',ink,6)+
        (b?line(127,104,207,104,ink,7)+line(127,104,207,104,gold,2,'4 4'):'')+
        home(38,34)+home(318,139)+txt(73,159,'甲')+txt(286,159,'乙')+marker(n-1,3);
      return [art,'甲区有 '+n+' 条东西向支线。'+(b?'两岸已可通过桥梁联系。':'两区没有跨河连接。')+'线路密度还要统一面积口径，实际车流另查同一时段监测。'];
    },[['支线加密',()=>[4]],['支线稀疏',()=>[1]],flip(1,'切换跨河桥')]);
  activity(["geography.separate-pasture-scenery-from-comparable-forage-observations"],'同样大小的样方','以方格模拟草场取样，每格 1 平方米。改变乙样方面积和植被覆盖格数，对比直接数格与计算比例的差别。',
    [['乙样方面积',10,40,30,' m²',10],['乙覆盖率',0,100,40,'%',10]],(a,b)=>{
      const art=paperDesk()+repeat(2,j=>{
        const n=j?a:20,p=j?b:60,x=18+171*j;
        return txt(x+74,32,j?'乙样方':'甲样方')+repeat(n,i=>rect(x+(i%10)*15,51+Math.floor(i/10)*18,14,17,
          (i*7)%n<n*p/100?pine:sand,1))+txt(x+73,154,n*p/100+' / '+n+' 格');
      })+rail(b/100,1);
      return [art,'甲覆盖率为 60%，乙为 '+b+'%。'+(a===20?'两块样方面积相同，还应统一季节、选择方法并增加重复样方。':'样方大小不同，不能只按绿色格数判断。先考虑统一样方面积。')];
    },[['同样面积',()=>[20]],['同样格数',()=>[30,40]],['同样比例',a=>[a,60]]]);

  return models;
})();
