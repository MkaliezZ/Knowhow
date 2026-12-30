// Original cutaway models. Colours and scale illustrate location and function,
// not the structures a particular light microscope can resolve.
const cellLab = (root, result, settings = {}) => {
  const parts = {
    wall: ['细胞壁', '#b3d360', '植物细胞膜外较厚的边界，支持和保护细胞。', '由外向里看，纤维交织的壁下方还有一层薄薄的细胞膜。', '找出在植物细胞膜外、能提供机械支持的结构。'],
    membrane: ['细胞膜', '#25c8bd', '包围细胞，控制多种物质进出。植物细胞的膜在壁内侧。', '剖面中两排圆头代表膜的脂质分子，紫色结构代表膜蛋白。通过膜的方式因物质而异。', '谁把细胞内部与外界分隔开，并选择性地调节物质进出？'],
    cytoplasm: ['细胞质', '#efca78', '细胞膜以内、细胞核以外的部分，包括其中的多种细胞器。', '浅色基质中分布着多种结构，许多生命活动在细胞质中进行。', '找出包围细胞核、容纳多种细胞器的部分。'],
    nucleus: ['细胞核', '#c2a2ff', '这里保存着细胞的大部分遗传信息，参与调控细胞的生命活动。', '核膜包围着内部的染色质。细丝表示含有 DNA 的染色质，颜色更深的圆体是核仁。', '哪个结构保存着这枚细胞的大部分遗传信息？'],
    mitochondrion: ['线粒体', '#ff9c68', '动植物细胞中都可见，参与有氧呼吸中释放能量的过程。', '外膜以内还有一层向内折叠的膜。褶皱增加了内膜的面积。植物细胞也要呼吸。', '哪种细胞器参与有氧呼吸，帮助细胞利用有机物中的能量？'],
    chloroplast: ['叶绿体', '#65db79', '绿色叶肉细胞中常有叶绿体，能利用光能制造有机物。', '一摞摞绿色薄囊的膜上有叶绿素。植物不同部位有差异，洋葱鳞片叶内表皮通常看不到叶绿体。', '找出利用光能进行光合作用的绿色细胞器。'],
    vacuole: ['中央液泡', '#72d9ff', '许多成熟植物细胞有明显的大液泡，里面是细胞液。', '液泡膜把细胞液和周围的细胞质分隔开。细胞液中可含糖、无机盐和色素，图中蓝色只为辨认位置。', '成熟植物细胞里，哪个较大的结构可以储存细胞液？']
  };
  const common = ['membrane','cytoplasm','nucleus','mitochondrion'];
  const keys = plant => plant ? Object.keys(parts) : common;
  let plant = settings.kind !== 'animal';
  let focus = keys(plant).includes(settings.focus) ? settings.focus : 'nucleus';
  let mode = 'explore', detail = false, guess = null, round = 0;
  const panel = document.createElement('div');
  panel.className = 'cell-lab';
  panel.innerHTML = `
    <div class="cell-controls">
      <div class="cell-specimens" role="group" aria-label="细胞类型">
        <button type="button" data-cell-kind="plant">植物</button><button type="button" data-cell-kind="animal">动物</button>
      </div>
      <div class="cell-tabs" role="group" aria-label="观察方式">
        <button type="button" data-cell-mode="explore">观察</button>
        <button type="button" data-cell-mode="compare">比较</button>
        <button type="button" data-cell-mode="quiz">找结构</button>
      </div>
    </div>
    <div class="cell-task"></div>
    <div class="cell-view"></div>
    <div class="cell-zoom" hidden>
      <button type="button" class="cell-back">‹ 整个细胞</button>
      <label class="topic-input"><span>剖开</span><input type="range" aria-label="剖开程度" min="0" max="100" value="68"></label>
    </div>
    <div class="cell-keys" role="group" aria-label="结构名称"></div>
    <button type="button" class="cell-next" hidden>下一项 →</button>
    <small>教学剖面 · 配色、大小与数量为示意，放大图含普通光学显微镜下难以分辨的细节。</small>`;
  root.append(panel);
  const find = sel => panel.querySelector(sel);
  const view = find('.cell-view'), task = find('.cell-task'), zoom = find('.cell-zoom');
  const bar = find('.cell-zoom input'), back = find('.cell-back'), next = find('.cell-next');
  const kinds = [...panel.querySelectorAll('[data-cell-kind]')];
  const modes = [...panel.querySelectorAll('[data-cell-mode]')];
  const buttons = Object.keys(parts).map(key => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.dataset.cellFocus = key;
    btn.innerHTML = `<i style="background:${parts[key][1]}"></i>${parts[key][0]}`;
    btn.onclick = () => select(key, plant, true);
    find('.cell-keys').append(btn);
    return btn;
  });

  const repeat = (n, fn) => Array.from({length:n}, (_, i) => fn(i)).join('');
  const path = (d, fill, stroke='none', w=1) => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const oval = (x,y,rx,ry,fill,stroke='none',w=1) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const dot = (x,y,r,fill) => oval(x,y,r,r,fill);
  const group = (x,y,art,s=1,angle=0) => `<g transform="translate(${x} ${y}) rotate(${angle}) scale(${s})">${art}</g>`;
  const shadow = (rx,ry) => oval(2,ry*.4,rx*1.02,ry*.8,'#183f5840');
  const bead = (x,y,r,color) => dot(x,y,r,color)+dot(x-r*.31,y-r*.38,r*.29,'#ffffffad');

  // Prefix the resources in each view so a comparison never borrows the other cell's fill.
  function specimen(isPlant, macro) {
    const tag = macro ? 'cell-detail-' : isPlant ? 'cell-green-' : 'cell-amber-';
    const paint = name => 'url(#'+tag+name+')';
    const fills = {
      wall:['#eeff96','#a7d964','#419258'], fluid:['#fff9c9','#f0d68c','#c0905f'],
      cytosol:['#ffffdf','#e8da9f','#8cc39e'],water:['#c8ffff','#6ddedb','#278cad'],
      purple:['#f7d7ff','#b677e7','#643eac'], violet:['#b399f5','#8154cb','#3b2778'],
      orange:['#fff0a0','#ff9261','#c14936'], green:['#edff9e','#9ad844','#278848'],
      aqua:['#d2fff5','#50d7bf','#007c80'],red:['#ffcf85','#ef6445','#94373d']
    };
    const defs = Object.entries(fills).map(([name,stops]) =>
      `<radialGradient id="${tag+name}" cx=".33" cy=".24" r=".82">${stops.map((s,i)=>`<stop offset="${i/2}" stop-color="${s}"/>`).join('')}</radialGradient>`).join('');
    const sheen = path('M-36-18Q-22-41 8-37','none','#fff9',4);
    const core = inside => {
      let art = dot(0,0,49,paint('violet'))+dot(-1,-2,46,paint('purple'));
      if (inside) {
        art += oval(0,0,41,41,paint('violet'),'#edc9fc',2.5);
        art += path('M-34 6Q-44-12-25-16T-7-27Q-7-38-20-28T-15-8Q-1 2 11-19T33-7Q23 21 6 20T-13 9Q-34-10-29 15T1 29Q29 40 34 15M-21 26Q-8 24-15 13T0 6Q18 2 15-9T28-20','none','#e5c4ff',2.25);
        art += path('M-5-35Q13-32 3-22T-7-7Q-5 12-27 9T-14-17M-1 25Q22 19 28 1T15-14','none','#cd8cf5',1.6);
        art += bead(9,5,15,paint('violet'))+dot(5,1,5,'#e1abff92');
      } else {
        art += repeat(17,i=>group(0,0,oval(0,-38,2.2,1.25,'#64278e9e','#ffe4ff',.6),1,i*360/17));
        art += oval(-16,-19,17,10,'#ffffff25');
      }
      return art+sheen;
    };
    const power = inside => {
      const shape='M-58 9Q-54-19-22-22C3-24 9-42 36-31Q61-22 56 4T25 30Q16 30 3 26C-19 19-36 43-52 24Q-59 17-58 9Z';
      let art = path(shape,paint('red'),'#a3442e',2);
      if (inside) {
        art += group(0,0,path(shape,paint('orange'),'#ffdfa3',3.1),.87);
        const folds='M-44 2Q-45 20-35 16L-31-5Q-30-15-24-9L-23 8Q-20 20-14 10L-10-9Q-9-19-4-11L-2 8Q3 16 7 7L10-14Q14-24 18-10L19 12Q25 23 29 8L31-16Q35-20 38-10L40 8';
        art += path(folds,'none','#bf422e',6.2)+path(folds,'none','#fff1a8',2.7);
      } else {
        art += path('M-57 13Q-48 23-26 14Q-10 9 12 17T50 11Q42 31 24 29Q-8 21-24 27T-57 13','#ac342a5e');
      }
      return art+path('M-46-7Q-38-15-23-15T6-22','none','#fff9cebd',3.6);
    };
    const leaf = inside => {
      let art = oval(0,0,58,32,paint('green'),'#337243',2);
      if (inside) {
        art += oval(0,0,51,26,'#94cf47','#d9ff99',2.4);
        art += path('M-44 5L-22-6H20L47 2M-32 12L-7 5H32','none','#486c36',2);
        for (const [x,y,n] of [[-31,10,4],[-10,1,5],[13,13,6],[33,4,4]]) {
          art += repeat(n,j=>oval(x,y-3.6*j,9,3.7,paint('green'),'#267647',1.25));
        }
      }
      return art+path('M-42-13Q-19-29 14-24','none','#faffc093',4);
    };
    const sac = inside => {
      const shape='M-95-20C-95-61-57-70-12-63C18-58 82-77 94-28C110 22 71 67 20 65C-22 66-82 76-91 28Z';
      let art = path(shape,paint('water'),'#357f94',2.8);
      if (inside) {
        art += group(0,0,path(shape,paint('water'),'#ccffff',3),.9);
        art += repeat(21,i=>bead(-68+(i*61)%140,-36+(i*29)%81,2+i%3,i%2?'#278cad96':'#eeffff9e'));
      }
      return art+path('M-82-22Q-78-60-18-54','none','#ecffffba',5)+path('M84 4Q81 39 38 52','none','#4ab3c3',3);
    };
    // Magnified edge: a membrane bilayer and a stack of crossing cell-wall fibres.
    const edge = inside => {
      let art = '';
      if (focus === 'wall') {
        art += path('M-167-90H167V-4H-167Z',paint('wall'));
        if (inside) {
          for (let row=0;row<4;row++) {
            const y=-83+row*20;
            art += path(`M-167 ${y}q75 -6 164 1t170 0`,'none',row%2?'#badd6b':'#72bb56',17);
            art += repeat(22,i=>path(`M${-158+i*15} ${y-7}l${row%2?10:-10} 12`,'none','#ecfc96',3));
          }
        } else {
          art += repeat(5,i=>path(`M-160 ${-80+i*16}q75 -6 164 1t156 0`,'none','#f6ffd3ab',3));
        }
      }
      const offset = focus==='wall'?43:0;
      if (!inside) {
        art += group(0,offset,path('M-176-33H176V33H-176Z',paint('aqua')));
        return art + repeat(3,i=>group(0,offset-20+i*20,path('M-165 0Q-85-11 0 0T165 0','none','#fff6',3)));
      }
      art += group(0,offset,path('M-176-27H176V27H-176Z','#1c838e'));
      for (const sign of [-1,1]) {
        art += repeat(18,i=>{
          const x=-166+19.5*i,y=offset+sign*25;
          return path(`M${x-4} ${y}l-2 ${-sign*20}M${x+4} ${y}l2 ${-sign*20}`,'none','#ffda81',3.8)+bead(x,y,9,paint('aqua'));
        });
      }
      for (const x of [-100,61]) art += group(x,offset,
        path('M-6-45C-30-53-32-13-21 3C-46 34-11 57-6 37Q-13 0-6-45Z M6-45C30-53 32-13 21 3C46 34 11 57 6 37Q13 0 6-45Z',paint('purple'),'#754390',1.5));
      return art;
    };
    function gel(inside) {
      let art = oval(0,0,174,106,paint('cytosol'),'#5bceab',5);
      art += repeat(44,i=>{
        const radius = (85 + i%9*9);
        return bead(radius*Math.cos(i*2.4),radius*.57*Math.sin(i*2.4),2+i%4,'#99724276');
      });
      if (inside) art += group(78,7,power(true),.88,28)+group(-84,13,power(true),.74,-44)+group(-6,-40,core(true),.88);
      return art;
    }
    if (macro) {
      const art = {
        wall:edge,membrane:edge,cytoplasm:gel,nucleus:i=>group(0,0,core(i),2.35),
        vacuole:i=>group(0,0,sac(i),1.7,-4),chloroplast:i=>group(0,0,leaf(i),3.15,-15),
        mitochondrion:i=>group(0,0,power(i),3,-12)
      }[focus];
      return `<svg viewBox="0 0 460 280" aria-hidden="true"><defs>${defs}
        <clipPath id="${tag}inner"><rect x="0" y="0" height="280" width="460"/></clipPath></defs>
        ${group(230,144,art(false))}<g clip-path="${paint('inner')}">${group(230,144,art(true))}</g>
        </svg>`;
    }
    const outer=isPlant?
      'M58 115Q53 60 109 48L320 24Q377 18 408 51L459 120Q473 143 466 207L458 255Q453 285 410 294L202 318Q142 325 113 296L74 244Q51 211 58 115Z':
      'M72 177C70 85 141 21 251 22C349 21 441 64 452 159C460 241 401 292 328 309C241 332 177 321 122 286C84 262 69 217 72 177Z';
    const part=(key,art)=>`<g data-cell-part="${key}" ${focus===key&&mode!=='quiz'?'class="cell-lit"':''}>${art}</g>`;
    const layer=(color,width)=>path(outer,'none',color,width);
    const expand=(shape,k)=>group(260,170,group(-260,-170,shape),k);
    let art = oval(265,313,157,14,'#001f3570');
    if (isPlant) {
      art += part('wall',group(0,13,path(outer,'#40652e','#4a8237',38))+
        layer('#418543',39)+layer(paint('wall'),35)+layer('#d9f79866',17)+
        '<g stroke-dasharray="1 9">'+layer('#496e4d55',28)+'</g>');
    }
    art += part('membrane',group(0,7,layer('#075862',18))+layer('#00636c',17)+layer(paint('aqua'),13)+layer('#deffff88',3));
    const border=expand(path(outer,paint(isPlant?'cytosol':'fluid')),isPlant ? .967 : .955);
    const granules=repeat(180,i=>{
      const x=95+(i*31)%328,y=54+(i*127)%238;
      if(((x-260)/166)**2+((y-170)/120)**2>1.1) return '';
      return bead(x,y,1+i%3,['#ad763978','#3c97797d','#ffffffab'][i%3]);
    });
    art += part('cytoplasm',border+granules);
    if(isPlant) {
      art += part('vacuole',group(301,172,shadow(94,63)+sac(true),1.16,-7));
      for(const [x,y,sz,a] of [[133,84,.55,-14],[252,64,.62,-6],[403,103,.48,60],[401,250,.5,-33],[224,276,.61,3],[105,208,.5,73]]) {
        art += part('chloroplast',group(x,y,shadow(54,30)+leaf(true),sz,a));
      }
    }
    const cells=isPlant?[[174,248,.45,37],[343,69,.44,19],[306,263,.43,-17]]:[[170,79,.74,-21],[373,124,.73,46],[151,199,.72,58],[266,269,.74,5],[368,240,.59,-33]];
    for(const [x,y,sz,a] of cells) art += part('mitochondrion',group(x,y,shadow(52,28)+power(true),sz,a));
    if(!isPlant){
      art+=part('cytoplasm',group(269,163,repeat(7,i=>path(`M-74 ${i*7-62}Q-41 ${i*9-91} 8 ${i*6-77}T70 ${i*10-55}`,'none',i%2?'#bd7940':'#ecad60',5)),1,18));
    }
    art += part('nucleus',group(isPlant?142:263,isPlant?155:166,shadow(47,48)+core(true),isPlant ? .88 : 1.17,-16));
    return `<svg viewBox="0 0 520 358" aria-hidden="true" data-cell-specimen="${isPlant?'plant':'animal'}"><defs>${defs}</defs>${art}</svg>`;
  }

  const title = p => p ? '绿色叶肉细胞' : '典型有核动物细胞';
  const target = () => keys(plant)[round % keys(plant).length];
  const poster = p => `<div class="cell-field"><div class="cell-caption">${title(p)}</div>${specimen(p,false)}</div>`;
  function select(key, p, keyboard = false) {
    if (mode === 'quiz') {
      guess = key;
      render();
      if (keyboard && guess === target()) next.focus({preventScroll:true});
      return;
    }
    if (mode === 'compare' && keyboard && !detail) {
      focus = key;
      render();
      return;
    }
    plant = p;
    focus = key;
    detail = true;
    bar.value = '68';
    render();
    if (keyboard) back.focus({preventScroll:true});
  }

  function updateSection() {
    if (!detail) return;
    const n = bar.valueAsNumber;
    find('.cell-macro clipPath rect').setAttribute('width', 460 * n / 100);
    find('.cell-macro').style.setProperty('--cell-reveal', n + '%');
    bar.setAttribute('aria-valuetext', '剖开 ' + n + '%');
    bar.previousElementSibling.textContent = '剖开 ' + n + '%';
    result.textContent = n === 0 ? parts[focus][2] : parts[focus][3];
  }
  function render() {
    const comparing = mode === 'compare', quiz = mode === 'quiz';
    panel.dataset.view = detail ? 'detail' : mode;
    panel.dataset.focus = focus;
    panel.dataset.kind = plant ? 'plant' : 'animal';
    kinds.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.cellKind === panel.dataset.kind)));
    modes.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.cellMode === mode)));
    find('.cell-specimens').hidden = comparing;
    next.hidden = !quiz || guess !== target();
    zoom.hidden = !detail;
    buttons.forEach(button => {
      const part = button.dataset.cellFocus;
      button.hidden = !((comparing && !detail) || keys(plant).includes(part));
      button.setAttribute('aria-pressed', String(part === (quiz ? guess : focus)));
    });
    if (detail) {
      task.textContent = parts[focus][0] + ' · 放大剖面';
      view.innerHTML = `<div class="cell-field cell-macro">
        <div class="cell-caption">${title(plant)}</div>
        ${specimen(plant,true)}
        <div class="cell-cut" aria-hidden="true"><span>↔</span></div>
        <div class="cell-cut-labels"><span>内部</span><span>外观</span></div>
      </div>`;
      updateSection();
    } else if (comparing) {
      task.textContent = '两种细胞都有' + parts[focus][0] + '吗？';
      view.innerHTML = poster(true) + poster(false);
      result.textContent = (common.includes(focus)
        ? '这两种细胞中都有' + parts[focus][0] + '。'
        : '这两种示例中，只有绿色叶肉细胞有' + parts[focus][0] + '。') + parts[focus][2];
    } else if (quiz) {
      task.textContent = parts[target()][4];
      view.innerHTML = poster(plant);
      result.textContent = !guess ? '点图中对应的结构，或选择下面的名称。'
        : guess === target() ? '找到了，' + parts[guess][0] + '。' + parts[guess][2]
        : '你选了' + parts[guess][0] + '。' + parts[guess][2] + '再试一次。';
    } else {
      task.textContent = '点图中结构或下方名称，打开剖面观察。';
      view.innerHTML = poster(plant);
      result.textContent = parts[focus][0] + ' · ' + parts[focus][2];
    }
  }
  view.onclick = event => {
    const part = event.target.closest('[data-cell-part]');
    if (part) select(part.dataset.cellPart, part.closest('svg').dataset.cellSpecimen === 'plant');
  };
  let pointer = null;
  const drag = e => {
    if (!detail || pointer !== e.pointerId) return;
    const rect = find('.cell-macro svg').getBoundingClientRect();
    bar.value = Math.round((e.clientX - rect.left) / rect.width * 100);
    updateSection();
  };
  view.onpointerdown = e => {
    if (!detail || pointer !== null || e.button !== 0) return;
    e.preventDefault();
    view.setPointerCapture(e.pointerId);
    pointer = e.pointerId;
    drag(e);
  };
  view.onpointermove = drag;
  view.onpointerup = view.onpointercancel = view.onlostpointercapture = e => {
    if (e.pointerId === pointer) pointer = null;
  };
  bar.oninput = updateSection;
  back.onclick = () => {
    detail = false;
    render();
    find(`[data-cell-focus="${focus}"]`).focus({preventScroll:true});
  };
  kinds.forEach(button => button.onclick = () => {
    plant = button.dataset.cellKind === 'plant';
    if (!keys(plant).includes(focus)) focus = 'nucleus';
    detail = false; guess = null; round = 0;
    render();
  });
  modes.forEach(button => button.onclick = () => {
    mode = button.dataset.cellMode;
    if (mode !== 'compare' && !keys(plant).includes(focus)) plant = true;
    detail = false; guess = null; round = 0;
    render();
  });
  next.onclick = () => {
    round++;
    guess = null;
    render();
    buttons.find(btn => !btn.hidden).focus({preventScroll:true});
  };
  render();
};
