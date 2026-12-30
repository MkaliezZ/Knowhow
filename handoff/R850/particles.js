// A bookkeeping model. Stable labels connect both drawings. Intermediate
// coordinates separate labels for inspection and do not depict a mechanism.
const particleLabs=(()=>{
  const labs={};
  const node=(tag,cls,text='')=>{
    const el=document.createElement(tag);
    el.className=cls;el.textContent=text;
    if(tag==='button')el.type='button';
    return el;
  };
  function mount(root,result,peroxide,balance){
    const name=peroxide?'H₂O₂':'H₂O', product=peroxide?'H₂O':'H₂';
    const atoms=['H','H','H','H','O','O',...(peroxide?['O','O']:[])];
    const serial=i=>atoms[i]+(i<4?i+1:i-3);
    const init=peroxide?
      [[22,109],[148,104],[212,109],[338,104],[64,80],[106,122],[254,80],[296,122]]:
      [[46,127],[124,127],[236,127],[314,127],[85,94],[275,94]];
    const end=peroxide?
      [[22,126],[98,126],[262,126],[338,126],[60,94],[153,90],[300,94],[207,90]]:
      [[34,110],[77,110],[283,110],[326,110],[153,90],[207,90]];
    const bonds0=peroxide?[[0,4],[4,5],[5,1],[2,6],[6,7],[7,3]]:[[0,4],[4,1],[2,5],[5,3]];
    const bonds1=peroxide?[[0,4],[4,1],[2,6],[6,3],[5,7]]:[[0,1],[2,3],[4,5]];
    const panel=node('div','atom-panel'),viewer=node('div','atom-stage');
    const tracking=node('div','atom-trace'),strip=node('div','atom-controls');
    const controls=node('label','atom-slide'),progress=node('input','');
    const readout=node('span','');
    const amount=node('div','atom-ledger');
    const hint=node('p','',balance?'试着只改系数，让两边每种原子的个数都相同。':'选一颗原子，拖动进度条，看看它最后和谁连在一起。');
    progress.type='range';progress.min=0;progress.max=100;progress.value=0;
    progress.setAttribute('aria-label','原子重新分组');
    controls.append(readout,progress);
    const items=[name,product,'O₂'];
    const counts=balance?[1,1,1]:[2,2,1];
    let selected=4;
    const tally=()=>{
      const [a,b,c]=counts;
      return [[2*a,2*b],[(peroxide?2:1)*a,(peroxide?b:0)+2*c]];
    };
    const balanced=()=>tally().every(([a,b])=>a===b);
    const coefficients=items.map((formula,i)=>{
      const field=node('label','atom-term'),step=node('select','');
      step.setAttribute('aria-label',formula+' 的系数');
      for(let n=1;n<=4;n++)step.append(new Option(n,n));
      step.value=counts[i];
      step.onchange=()=>{counts[i]=+step.value;progress.value=0;paint()};
      step.hidden=!balance;
      field.append(step,node('span','',formula));
      if(i)strip.append(node('b','',i===1?'→':'+'));
      strip.append(field);
      return step;
    });
    const flags=atoms.map((a,i)=>{
      const b=node('button','',serial(i));
      b.dataset.atom=String(i);
      b.onclick=()=>{selected=i;paint()};
      tracking.append(b);return b;
    });
    const label=(x,y,text,color='#d4ede9')=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="13" fill="'+color+'">'+text+'</text>';
    function paint(){
      const ok=balanced(), p=Number(progress.value)/100, t=p*p*(3-2*p);
      const current=p<.5?bonds0:bonds1;
      const fraction=1-Math.min(1,Math.min(p,1-p)*3);
      const pos=init.map(([x,y],i)=>{
        const mid=(peroxide?[[28,130],[180,158],[237,172],[332,116],[66,88],[123,102],[275,60],[256,116]]:
          [[47,116],[104,144],[256,144],[313,116],[123,88],[237,88]])[i];
        const base=t<.5?init[i]:end[i],s=Math.abs(2*t-1);
        return base.map((v,j)=>v*s+mid[j]*(1-s));
      });
      const bars=current.map(([i,j])=>{
        const [x,y]=pos[i],[u,v]=pos[j];
        const double=p>.5&&atoms[i]==='O'&&atoms[j]==='O';
        return (double?[-4,4]:[0]).map(offset=>'<line x1="'+x+'" y1="'+(y+offset)+'" x2="'+u+'" y2="'+(v+offset)+'" stroke="#86c3c7" stroke-width="5" opacity="'+fraction+'"/>').join('');
      }).join('');
      const circles=pos.map(([x,y],i)=>{
        const oxygen=atoms[i]==='O',radius=oxygen?21:15;
        return '<g data-atom="'+i+'">'+(selected===i?'<circle cx="'+x+'" cy="'+y+'" r="'+(radius+4)+'" stroke="#ffda65" stroke-width="3" fill="none"/>':'')+
          '<circle cx="'+x+'" cy="'+y+'" r="'+radius+'" fill="url(#'+uid+atoms[i]+')"/>'+label(x,y+4,serial(i),oxygen?'#fff':'#143741')+'</g>';
      }).join('');
      const uidText=ok?(p===0?'反应前 · 两个 '+name:p===1?'反应后 · 两个 '+product+' 和一个 O₂':'跟踪同一批原子'):'先调整系数 · 下图是一个最简组的初始模型';
      viewer.innerHTML='<svg viewBox="0 0 360 200" aria-hidden="true"><defs><radialGradient id="'+uid+'O" cx=".3" cy=".2" r=".8"><stop stop-color="#ff987a"/><stop offset="1" stop-color="#bb4036"/></radialGradient><radialGradient id="'+uid+'H" cx=".3" cy=".2" r=".8"><stop stop-color="#fff"/><stop offset="1" stop-color="#95c5d7"/></radialGradient></defs>'+label(180,24,uidText)+bars+circles+'</svg>';
      flags.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===selected)));
      amount.replaceChildren(...tally().map(([a,b],i)=>{
        const line=node('div','', (i?'氧':'氢')+'原子　'+a+' → '+b);
        line.dataset.equal=String(a===b);return line;
      }));
      if(!balance)coefficients.forEach((el,i)=>el.nextElementSibling.textContent=(counts[i]===1?'':counts[i])+items[i]);
      progress.disabled=!ok;
      readout.textContent=p===0?'反应前':p===1?'反应后':'重新分组';
      const peers=current.filter(pair=>pair.includes(selected)).flat().filter(i=>i!==selected).map(serial);
      const description=p===0||p===1?serial(selected)+' 与 '+peers.join('、')+' 相连。':'移动只用于追踪编号，不代表实际的反应路径。';
      const bad=tally().findIndex(([a,b])=>a!==b);
      result.textContent=!ok?['氢','氧'][bad]+'原子个数没有对上。调整方框里的系数，不能改物质的化学式。':
        (counts[0]===4?'两边相等，还可把全部系数除以 2。图中显示一个最简组。':'每种原子的总数都没变。')+description;
    }
    const uid=peroxide?'atomPeroxide':'atomWater';
    viewer.onclick=ev=>{const el=ev.target.closest('[data-atom]');if(el){selected=+el.dataset.atom;paint()}};
    progress.oninput=paint;
    panel.append(hint,strip,amount,viewer,controls,tracking,
      node('small','',(peroxide?'过氧化氢分解':'水在通电条件下分解')+'。球上数字用于追踪原子，化学式右下角的数字表示组成。计数表按所选系数，图按最简组 2、2、1 显示。轨迹仅作示意。'));
    root.append(panel);paint();
  }
  function add(ids,title,peroxide,balance){
    for(const id of ids)labs[id]={title,model:'particles',run:(root,out)=>mount(root,out,peroxide,balance)};
  }
  add(['chemistry.r835.030','chemistry.read-oxygen-generation-equations-by-identifying-oxygen-sources-and-catalyst-roles'],
    '氧原子去了哪里',true,false);
  add(['science.rebuild-particle-groups-with-conserved-atoms','chemistry.hujiao-nine-upper-folio-85',
    'chemistry.hujiao-nine-upper-folio-84','chemistry.hujiao-nine-upper-folio-60','chemistry.hujiao-nine-upper-folio-126',
    'chemistry.explain-water-composition-from-product-identities-and-conditions-of-volume-inference'],
    '水分子拆开后，原子怎么重新组合',false,false);
  add(['science.balance-equation-by-preserving-formulas','chemistry.beijing-nine-upper-bj-algebra',
    'chemistry.beijing-nine-upper-coefficient-audit','chemistry.conservation-count',
    'chemistry.hujiao-nine-upper-folio-129','chemistry.hujiao-nine-upper-folio-130'],
    '调整系数，逐种检查原子个数',false,true);
  return labs;
})();
