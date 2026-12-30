// Source workshop. Course references and the actual explanation stay with the
// lesson. The evidence reader only indexes text, never questions or answers.
const sourceScenes={},sourceLabs={};
(()=>{
  const el=(tag,cls='',s='')=>{const n=document.createElement(tag);n.className=cls;n.textContent=s;return n};
  const button=(s,fn,cls='')=>{const b=el('button',cls,s);b.type='button';b.onclick=fn;return b};
  const press=(b,active)=>b.setAttribute('aria-pressed',String(!!active));
  const options=(items,name,fn)=>{
    const sel=el('select');sel.setAttribute('aria-label',name);
    items.forEach((s,i)=>{const o=el('option','',s);o.value=i;sel.append(o)});
    sel.onchange=()=>fn(sel.selectedIndex);return sel;
  };
  const tiny=(s,n=16)=>s.length>n?s.slice(0,n-1)+'…':s;
  const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
  const round=n=>Math.round(n*100)/100,lim=(n,a,b)=>Math.min(b,Math.max(a,n));
  const ink='#193d43',dark='#16313f',blue='#146d80',ice='#cae8df',mint='#8cc5a9',pine='#186b5c',gold='#efbc5b';
  const red='#9d462e',clay='#d9835e',paper='#fffbf0',sand='#e4c498',stone='#9d8366',faint='#eee3c8';
  const rect=(x,y,w,h,c,r=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'"/>';
  const dot=(x,y,r,c,s='none',sw=1)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" stroke="'+s+'" stroke-width="'+sw+'"/>';
  const oval=(x,y,a,b,c,s='none',sw=1)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="'+c+'" stroke="'+s+'" stroke-width="'+sw+'"/>';
  const path=(d,c='none',s='none',sw=1,dash='')=>'<path d="'+d+'" fill="'+c+'" stroke="'+s+'" stroke-width="'+sw+'" stroke-dasharray="'+dash+'" stroke-linecap="round" stroke-linejoin="round"/>';
  const line=(x,y,u,v,c=ink,w=1.5,d='')=>path('M'+x+' '+y+'L'+u+' '+v,'none',c,w,d);
  const txt=(x,y,s,c=ink,n=14,anchor='middle')=>'<text x="'+x+'" y="'+y+'" text-anchor="'+anchor+'" font-size="'+n+'" fill="'+c+'" font-weight="600">'+esc(s)+'</text>';
  const group=(x,y,s,k=1,angle=0)=>'<g transform="translate('+x+' '+y+') rotate('+angle+') scale('+k+')">'+s+'</g>';
  const pill=(x,y,w,s,c=ink,t=paper)=>rect(x-w/2,y-14,w,28,c,8)+txt(x,y+5,s,t);
  const tap=(i,k,s)=>'<g data-src-field="'+i+'" data-src-value="'+k+'">'+s+'</g>';
  const grip=(x,y,i=0,vert=false)=>'<g data-src-grip="'+i+'" class="'+(vert?'src-vertical':'')+'">'+
    group(x,y,dot(0,0,12,gold,dark,1.6)+path('M-3-4L-7 0L-3 4M3-4L7 0L3 4','none',ink,2)+dot(0,0,18,'transparent'),1,vert?90:0)+'</g>';
  const rail=(v,i=0,y=191)=>line(24,y,336,y,stone,4)+line(24,y,24+312*v,y,pine,4)+grip(24+312*v,y,i);
  const focus=()=>el('div','src-figure');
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
      const g=e.target.closest('[data-src-grip]');
      if(!g||drag!==null||e.button!==0)return;
      frame.dataset.axis=g.dataset.srcGrip;drag=e.pointerId;
      frame.setPointerCapture(drag);update(e);
    };
    frame.onpointermove=update;
    frame.onpointerup=frame.onpointercancel=frame.onlostpointercapture=e=>{if(drag===e.pointerId)drag=null};
    frame.onclick=e=>{
      const t=e.target.closest('[data-src-field]');
      if(t)set(+t.dataset.srcField,+t.dataset.srcValue);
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

  // Each row names a research question, three independent checks, the
  // terms to locate, and what still has to be established after a hit.
  const profiles=[
    ['历史材料的证明范围','结论可以走多远','tablet','把材料中直接记下来的对象、动作和限定语分开。试着移去一份材料，看哪一处结论需要收窄。',
      ['对象','人物 文物 作品 记载 文献 遗存 材料 史料 记述 图 实物','先确认记录谈论的具体对象，记录者与记述对象可能不同。'],
      ['所见','发现 出土 说明 记录 反映 表明 显示 可见 体现 用于 证明','区分观察到的现象与作者用现象解释的观点。'],
      ['限度','只 还需 局限 当地 条件 不能 范围 部分 有限 具体 另 需要','从个案推到普遍情况，还须补充同类样本。']],
    ['历史时间与证据范围','时间标签指向哪一层','time','比较事件发生、记录形成和后人发现的时间。拖动年份标记，观察记录间距是否相等。',
      ['当时','时期 年代 世纪 王朝 发生 开始 建立 年 月','分清明确日期、约数与时代名称，保留原有时间精度。'],
      ['留存','现存 已知 发现 记录 出土 记载 形成 编写 印刷','目前可见的早期记录，通常只能把存在时间推到该节点。'],
      ['推断','起源 最早 先后 间隔 早于 晚于 之前 以后 推算 相隔','事件的先后顺序还不能证明相互传播或者因果。']],
    ['历史中的社会生活','谁的生活被记录','people','在两则材料中寻找生活场景，再核对记录涉及哪些人。对照不同群体能否得出同一判断。',
      ['群体','群体 居民 农民 工人 市民 家庭 社会 妇女 人们 百姓 阶层','核查群体的身份和范围，避免用少数人的经历概括所有人。'],
      ['场景','活动 生活 城市 乡村 生产 出行 饮食 文化 服饰 教育 日常 商业','把行为放回具体空间，核实文字、实物与图像是否指向同类场景。'],
      ['差异','不同 影响 变化 发展 地区 逐渐 普及 范围 时期 变迁','比较变化须保持时间、地域和对象可比。']],
    ['史料的来源与互证','两条记载是否独立','book','切换记录与核对线索。若两条讲解援引同一来源，只能算一条来源链。',
      ['来源','来源 记录 文献 记载 传说 图像 文书 回忆 史料 资料 作者 材料','追查作者、载体和形成时间，区分亲见与转述。'],
      ['内容','说明 反映 显示 提到 记述 叙述 证明 规定 记下','比较是否谈论同一事件、同一条件。记载文字也可能带有写作目的。'],
      ['互证','核实 比较 核对 独立 不同 印证 结合 考古 其他 对照 验证','同源摘录不能自动增加独立证据。检查两者是否互相转引。']],
    ['变革的目标与结果','一项变革的三份档案','paper','从改革设想追到措施和结果。拿走落实材料，观察还有哪些目标能被证实。',
      ['初衷','目标 希望 试图 为了 要求 主张 问题 危机 目的 计划 提出','目标可从主张、序言等还原，还需查推动者。'],
      ['措施','改革 变法 颁布 制定 建立 废除 实行 推行 采取 开展','颁布与推行的时间和覆盖范围要分开核。'],
      ['后果','结果 影响 发展 失败 成效 促进 推动 限制 成功 局限 变化','成效应对照执行记录与前后可比资料，保留局限和其他原因。']],
    ['历史语境与文化表达','作品放回原来的时代','book','对读作品、制作情境和后世传播。切换角度，看作品能说明哪些时代现象。',
      ['载体','作品 文学 艺术 文化 遗址 书 图 文字 诗 雕刻 画 记载','辨明文体与载体。作品里的形象可能经过选择和加工。'],
      ['语境','当时 时期 社会 时代 作者 生活 主张 思想 背景 反映','联系作者身份和写作处境，寻找作品表达与时代问题的联系。'],
      ['流传','传播 影响 后来 后世 改编 传承 纪念 形成 创新 交流','后世传播的证据可以说明接受情况，与创作时的原意分开考察。']],
    ['交换网络与流通','沿交换链追踪一件物品','ship','依次核对出发地、流通路径和到达证据。缺少中途站记录时，推论要保留哪些可能？',
      ['起点','产地 制造 出口 生产 出发 来源 原料 商品 物品 货物','产地需要制作、出产或来源记录支持。'],
      ['通道','交流 网络 运输 线路 商路 贸易 道路 航线 经过 港口 往来','中转与转手可能改变线路，两个端点不必然是直接交易。'],
      ['到达','出土 传入 发现 市场 消费 输入 抵达 地区 流通 进口','个别异地物件只能说明联系线索，贸易规模要另查成组数量。']],
    ['军事事件与历史进程','从战场追到历史进程','shield','对照行动、当时战果与后续局势。划清一场战斗和整个战争的范围。',
      ['行动','战役 抵抗 进攻 进军 战争 战斗 起义 支援 军队 战场','先确定交战各方、行动地点和时间，区分战斗、战役和战争。'],
      ['战果','歼灭 失守 失败 胜利 击败 撤退 占领 停战 结果 打破','要用同一场行动的资料核实结果，不跨阶段累计战果。'],
      ['局势','影响 转折 形势 奠定 进程 推动 发展 局面 此后 随后 意义','把战果放到更长时间线里，另查力量变化与后续行动。']],
    ['物证与历史推断','从痕迹到用途','vase','用探针检查器物的外观、发现环境与用途解释。抽掉背景记录后重新判断。',
      ['形制','器物 形状 纹饰 磨痕 陶器 材料 结构 工具 遗物 形制 铭文','先把可见特征写清楚，避免把推测用途当成观察结果。'],
      ['环境','地点 出土 伴出 位置 墓葬 地层 遗址 遗存 聚落 发现','同地点的发现可能跨越多层，先核实原始位置和伴出关系。'],
      ['推断','推断 推测 用途 用于 表明 说明 可能 证明 生产 反映','可用残留、磨损或同类器作交叉检查，保留替代解释。']],
    ['国际承诺与履行','承诺如何变成行动','paper','对照参与方、文件和履约行为。切换来源，判断哪些结论仍停留在约定层面。',
      ['参与方','各国 双方 国际 国 代表 政府 组织 国家 会议','核对会议参加者、签署者及受约束者，三者可能不同。'],
      ['约定','条约 规定 发表 协议 公报 签订 决议 宣言 承诺 倡议','逐条核对承诺的对象、内容与时间，注意文件的性质。'],
      ['履行','结果 执行 履行 建立 开展 撤离 实际 行动 归还 合作 恢复','要判断履约，另找与条文所列对象、日期相符的行动记录。']],
    ['政权更替与国家治理','区分建国、交替和施政','bank','沿政权变化追问实际治理。核对每个时间标记指向的行动。',
      ['变动','建立 灭亡 统一 取代 都城 更替 建国 成立 迁都 政权','定都、改名与统一各有标志，先确认年份对应哪种行动。'],
      ['制度','制度 实行 措施 机构 官员 设置 法律 政府 管理 政策','核对职掌和管辖范围，区分正式制度与施政设想。'],
      ['施政','治理 推行 控制 管辖 恢复 发展 巩固 执行 影响 实际','政权名号不足以说明各地实际受控程度，查当地运行记录。']],
    ['制度文本与实施效果','法令在何处落地','tablet','抽去一份记录，检查能否从制度条文一路追到具体执行和结果。',
      ['条文','规定 文件 法律 条文 制度 要求 原则 颁布 条例 主张','文本能说明规则设定，核对适用范围和公布时间。'],
      ['执行','推行 组织 施行 执行 实行 采取 实施 办理 设立 实际','查谁在何时何地执行，单份办事记录仍有地域限制。'],
      ['效果','结果 后果 成效 变化 改善 影响 局限 促进 作用 评价','评估效果还要找结果资料和可比较的起点。']],
    ['文化传播与本地改造','从传入到本地改造','ship','保留传播线索，再找本地使用与改变的记录。两地相似的特征还可能怎样形成？',
      ['来源','来源 传入 传来 交流 引进 学习 传到 外来 原有','先核对原型形成时间和来源地，留意相似现象可能独立产生。'],
      ['路径','传播 交往 商人 使者 翻译 海上 途径 往来 传授 人员','需要可衔接的往来线索才能提出具体传播路线。'],
      ['改造','改进 改造 当地 本地 创新 结合 吸收 发展 融合 采用','对比传入前后的具体特征，分辨采用、改造与创新。']],
    ['历史地图的时空范围','把图例与年代叠起来','map','分别锁定地图时点、符号和空间含义。历史图和现代定位底图可以回答哪些不同问题？',
      ['时点','时期 年代 世纪 时间 年 阶段 先后 现代 今天','先读图题的基准时间，再查同图有没有叠加后来的事件。'],
      ['图层','地图 图例 线条 边界 路线 标注 颜色 符号 位置 箭头','同一位置的不同符号各指什么，需要逐一对图例。'],
      ['范围','地区 范围 疆域 控制 治理 管辖 占领 空间 区域 分布','过境线、行动范围与正式管辖界线是不同证据。']],
    ['历史解释中的因果','因果链中间缺哪一环','time','核对条件、发生过程和影响，观察材料是否说明了从条件到结果的具体机制。',
      ['条件','原因 起因 背景 条件 因为 矛盾 危机 之前 长期 因素','区分持续条件和直接诱因，单凭时间较早不足以定因果。'],
      ['过程','导致 引发 推动 通过 进而 使 促成 采取 过程 行动','要指出前一项怎样改变后一项，注意过程材料是否完整。'],
      ['结果','影响 后果 结果 改变 形成 作用 发展 造成 变化 随后','核查其他因素和反例，避免用单一结果倒推唯一原因。']],
    ['人口流动与社会变化','谁迁移，谁留下','people','分别查看迁移动因、迁入迁出和当地变化。将个人经历与成组记录并读。',
      ['群体','人群 人口 居民 劳动力 民族 移民 农民 人数 群体','核实统计人群，区分个人经历、估计人数与普查资料。'],
      ['移动','迁移 迁徙 迁入 迁出 流动 移居 迁往 南迁 被迫 离开','寻找起点、目的地、方向和是否出于自愿。'],
      ['变化','经济 影响 社会 变化 开发 增长 减少 发展 生产','同期社会变化还可能受政策、技术与自然条件影响。']],
    ['土地、生产与赋役','核对土地和生产记录','field','辨明土地归属、生产活动与负担的证据。试着只留下单一类型的资料。',
      ['土地','耕地 土地 农户 地主 面积 占有 田地 分配 地租','查清单位、产权与使用权，土地份额与人口份额分母不同。'],
      ['生产','生产 农业 农具 农民 作物 开垦 农田 水利 粮食 产量','工具和技术的存在不能单独证明大范围产量提高。'],
      ['负担','赋税 赋役 税 徭役 负担 劳动 缴纳 收入 收成','法定数额、实际缴纳与农户负担需分开调查。']],
    ['中央与地方的权力分配','命令从哪里来','bank','把任命、职掌与地方执行放进同一张权限表，区分监督权和直接处置权。',
      ['授权','中央 皇帝 政府 任命 派遣 设立 设置 规定 授权','核实授权者、任命者和权力来源。'],
      ['职掌','负责 监督 掌管 巡察 权力 军政 行政 管理 职权 管辖','文书中出现一个官名，仍要追问这个职位被允许做什么。'],
      ['地方','地方 各地 区域 州 郡 县 省 治理 自治 执行','地方机构的存在还需与实际办理事项对应。']],
    ['选官制度与社会流动','从资格追到录用','tablet','逐层检查进入途径、考察办法和任职结果。改变取证范围能否判断社会流动？',
      ['资格','家世 门第 出身 资格 推荐 参加 举荐 选官','先确定谁有资格、谁能举荐，入口变化不代表结果已经改变。'],
      ['选拔','考试 察举 科举 考察 取士 选拔 试卷 内容','核对选拔程序和考核内容，二者可能分别变化。'],
      ['录用','授官 任用 录取 任职 数量 人数 规模 做官 流动','判断选拔结果还要核实名单、家世等连贯记录。']],
    ['亲历记录与事后回忆','同一经历的两只钟','book','先看亲历发生的时点，再查记录和整理时点。移去旁证后还能确认哪些细节？',
      ['经历','亲历 当时 现场 活动 观察 体验 亲见 经历','人在现场能说明接触条件，仍要区分所见和听说。'],
      ['记下','记录 回忆 整理 访谈 成书 书写 讲述 出版 记述','分开标注经历、口述、整理和刊印的时间。'],
      ['旁证','核对 对照 档案 实物 资料 文献 同期 报道 其他','优先查同期独立记录，回忆仍能提供当事人的感受。']],
    ['政治文本的语境','谁在什么场合发言','paper','对照文本中的发言者、表达意图与产生的后续行动。个人表述能否代表会议决议？',
      ['场合','当时 发表 会议 代表 政府 演说 发言 组织 人物','区分个人发言、会议文件与组织决定，核实面向谁。'],
      ['意图','主张 提出 倡议 目标 要求 原则 思想 纲领 希望','结合发言时的现实问题理解目的，注意原有语境。'],
      ['后续','决定 通过 公报 结果 成果 采取 实施 行动 影响','核对正式文件与执行证据，判断意见是否被采纳。']],
    ['历史统计的可比性','让两栏数字对齐','chart','比较数字前检查指标、范围和分母。若只有总量，哪些变化还不能判断？',
      ['指标','数量 统计 比例 总量 产量 指标 数字 人数 数据 单位','先确定数的是什么，单位和计量方法需要一致。'],
      ['范围','范围 年份 国家 地区 同期 时间 年代 时期 对象 类别','按同一时间跨度、地域和分类整理，避免漏项和重计。'],
      ['换算','平均 人均 百分 比重 分母 换算 相差 增加 变化 比较','百分点、相对增幅和绝对变化采用不同的算法。']],
    ['独立与实际控制','从政治宣告到管辖','shield','看政治主张、实际控制和国际承认分别有何依据。不同地区的进程可能并不同步。',
      ['主张','独立 宣布 运动 解放 自主 政权 国家 抗争','核对行动主体和政治目标，宣布独立是一个时间节点。'],
      ['控制','控制 占领 管辖 行政 税 军队 驻军 殖民 治理','把财政、军队及行政权力放回具体地区核对。'],
      ['确认','承认 条约 谈判 结果 时间 政府 撤出 交接','条约或承认文件有特定当事方和范围，与实际移交需要分别核对。']],
    ['工业化与生产组织','工厂怎样改变生产','forge','对读动力来源、劳动组织与产出记录。单项技术出现能否证明整个社会已经普及？',
      ['动力','动力 机器 蒸汽 能源 技术 发明 机械 电力 工业','核对发明、投用和广泛采用三个环节。'],
      ['组织','工厂 工人 企业 生产 工业化 分工 劳动 手工 产业','检查生产地点、劳动分工和管理方式是否一起改变。'],
      ['规模','增长 普及 发展 效率 产量 地区 数量 范围 变化','单个工厂的变化与行业整体状况需要不同规模的记录。']]
  ];

  let collection;
  function archive(){
    if(collection)return collection;
    const h=window.humanities.find(s=>s.name==='history');
    const details=new Map(h.details.map(d=>[d.topic,d]));
    const byId=new Map(),byCard=new Map(),tokens=s=>new Set(s.match(/[\u3400-\u9fff]{2,}/g)?.flatMap(word=>
      Array.from({length:word.length-1},(_,i)=>word.slice(i,i+2)))||[]);
    const frequency=new Map();
    for(const [id,item] of Object.entries({...h.tasks,...h.more})){
      const d=details.get(id),note=typeof studyR849==='undefined'?null:studyR849.notes[id];
      const rule=d?.rule||note||item.goal||item.title;
      const card=item.card;
      const ref=d?.ref||item.ref||item.refs?.[0]?.[0],std=h.standards[ref]||[];
      const source=item.book?.slice(0,2).join(' · ')||item.readings?.[0]?.[0]||'';
      const page=source.match(/^.*?印刷第\s*[0-9、—～至\- ]+\s*页/);
      const label=page?.[0]||source.split(' · ').slice(0,2).join(' · ');
      const text=String(rule),terms=tokens(item.title+'。'+text);
      for(const term of terms)frequency.set(term,(frequency.get(term)||0)+1);
      const record={id,card,label,source,grade:item.grade,title:item.title,terms,scope:std[0],std:std[2],text,
        parts:text.match(/[^。！？；]+[。！？；]?/g)||[text],goal:item.goal};
      byId.set(id,record);
      if(!byCard.has(card))byCard.set(card,[]);
      byCard.get(card).push(record);
    }
    collection={byId,byCard,frequency};
    return collection;
  }
  // Retrieve a contrast within the same inquiry. Shared wording helps find
  // candidates. It never establishes corroboration or an event relationship.
  function near(record,rows){
    const {frequency}=archive();
    return rows.filter(r=>r.id!==record.id&&r.text!==record.text).map(r=>{
      let score=record.grade===r.grade?1:0;
      for(const t of r.terms)if(record.terms.has(t))score+=8/Math.sqrt(frequency.get(t));
      return [r,score];
    }).sort((a,b)=>b[1]-a[1]).map(pair=>pair[0]);
  }
  function datePins(rows){
    // Only explicit year labels. Omit relative terms, truncated dates,
    // regnal calendars, durations, decades and uncertain ancient ranges.
    const pins=[];
    rows.forEach((r,owner)=>r.parts.forEach((sentence,index)=>{
      for(const match of sentence.matchAll(/(公元前|公元)?([1-9]\d{2,3})年(?!代|间|前|后才|左右|以来第)/g)){
        const n=+match[2],before=sentence.slice(0,match.index);
        if(/[\d约第上万千百数余近多]/.test(before.slice(-1)))continue;
        if(!match[1]&&(/公元前/.test(sentence)||n<1000||/[历康乾雍嘉]/.test(before.slice(-1))))continue;
        if(n>2026)continue;
        const y=match[1]==='公元前'?-n:n;
        if(!pins.some(p=>p.y===y&&p.owner===owner))pins.push({y,owner,index,label:match[0]});
      }
    }));
    return pins.sort((a,b)=>a.y-b.y);
  }
  const serial=y=>y<0?y+1:y;
  const marks=(text,words)=>words.filter(w=>text.includes(w));
  function marked(box,text,words){
    box.replaceChildren();
    const tokens=words.filter(Boolean).sort((a,b)=>b.length-a.length);
    if(!tokens.length){box.textContent=text;return}
    let start=0;
    for(const m of text.matchAll(new RegExp(tokens.join('|'),'g'))){
      box.append(text.slice(start,m.index),el('mark','',m[0]));start=m.index+m[0].length;
    }
    box.append(text.slice(start));
  }
  function slider(text,min,max,fn){
    const wrap=el('label','src-rail'),input=el('input'),val=el('b');
    input.type='range';input.min=min;input.max=max;
    input.setAttribute('aria-label',text);
    input.oninput=()=>fn(input.valueAsNumber);
    val.setAttribute('aria-hidden','true');
    wrap.append(el('span','',text),input,val);
    return {wrap,input,show:(v,s)=>{input.value=v;input.setAttribute('aria-valuetext',s);val.textContent=s}};
  }
  const setTab=(bar,k)=>Array.from(bar.children).forEach((b,i)=>press(b,i===k));
  function rack(rows,angles,idx,flags,kind){
    const left=31,step=108,center=i=>left+step*i+40;
    let art=rect(0,0,360,204,dark)+rect(3,4,354,196,ink,13)+
      repeat(56,i=>dot((i*173+28)%360,(i*93+47)%204,.9,'#ffffff1e'))+icon(kind,31,27,.56)+
      txt(59,32,'关键词定位',paper,15,'start')+txt(335,31,'甲 / 乙 · 两则讲解',ice,13,'end');
    for(let i=0;i<3;i++){
      const x=center(i),active=i===idx;
      let card=rect(x-47,51,94,99,active?paper:'#315459',9)+txt(x,74,angles[i][0],active?ink:paper,15);
      rows.forEach((r,j)=>{
        const keys=marks(r.text,angles[i][1]),word=flags[j]?(keys[0]||'未命中'):'已抽去';
        const y=100+j*29;
        card+=dot(x-30,y-4,9,active?(j?red:pine):'#41676a')+
          txt(x-30,y,'甲乙'[j],paper,12)+txt(x+9,y,tiny(word,4),active?ink:ice,13);
      });
      art+=tap(0,i,card);
    }
    return art+line(center(0),175,center(2),175,mint,3)+
      repeat(3,i=>tap(0,i,dot(center(i),175,5,paper)+dot(center(i),175,16,'transparent')))+grip(center(idx),175);
  }
  function timeline(pins,selected){
    const a=serial(pins[0].y),b=serial(pins.at(-1).y);
    const px=i=>b===a?180:26+(serial(pins[i].y)-a)*308/(b-a);
    const p=pins[selected];
    let art=rect(0,0,360,204,dark)+txt(18,26,'按年距定位',ice,14,'start')+
      pill(250,23,176,'甲乙'[p.owner]+' · '+p.label,gold,ink)+
      repeat(2,i=>line(26,71+i*45,334,71+i*45,ice,1.4,'5 4')+
        txt(19,61+45*i,'甲乙'[i],paper,13,'start'))+
      repeat(pins.length,i=>tap(1,i,dot(px(i),71+pins[i].owner*45,7,i===selected?gold:mint,ink,2)))+
      line(px(selected),46,px(selected),177,gold,1.6,'3 4')+
      txt(18,150,pins[0].label,paper,13,'start')+txt(342,150,pins.at(-1).label,paper,13,'end')+
      line(26,179,334,179,mint,3)+grip(px(selected),179,1);
    return [art,px];
  }
  function reader(id,[name,title,kind,lead,...raw]){
    const {byId,byCard}=archive(),key='历史/'+name;
    const rows=byCard.get(key)||[],first=byId.get(id)||rows[0];
    const peers=near(first,rows),angles=raw.map(([n,s,k])=>[n,s.split(' '),k]);
    const box=el('section','lab-widget source-scene');box.dataset.source=id||first.id;
    const top=el('div','src-top'),guide=el('p','src-lead',lead),board=focus(),out=el('output');
    out.setAttribute('aria-live','polite');
    top.append(el('h3','',title),button('重置',reset));
    const tabs=el('div','src-tabs'),toolbar=el('div','src-tools');
    const citations=el('details','src-fold'),info=el('div');
    citations.append(el('summary','','核对课标与资料位置'),info);
    const pick=options(peers.map(r=>r.grade+' 年级 · '+r.title),'选择同主题对照材料',k=>pair(k));
    const select=slider('定位线索',0,2,k=>aim(k));
    const tray=el('div','src-pair');
    const mode=button('查看年代',()=>{axis=!axis;chooseTime(0)});
    const cues=el('span','src-origin');
    const row=[],idx=[0,0],using=[true,true];
    let angle=0,axis=false,pins=[],cursor=0,pixel;
    function words(j){
      return axis?pins.filter(p=>p.owner===j).map(p=>p.label):angles[angle][1];
    }
    const slabs=[0,1].map(j=>{
      const root=el('section','src-reading'),head=el('div','src-caption');
      const caption=el('strong'),quote=el('p','src-quote'),origin=el('small'),switcher=button('',()=>{
        using[j]=!using[j];paint();
      });
      const move=button('下一句',()=>{idx[j]=(idx[j]+1)%row[j].parts.length;paint()});
      const controls=el('div','src-caption');
      head.append(caption,switcher);controls.append(origin,move);root.append(head,quote,controls);
      tray.append(root);return {root,caption,switcher,quote,origin,move};
    });
    function aim(i){
      axis=false;angle=lim(Math.round(i),0,2);
      row.forEach((r,j)=>{
        const counts=r.parts.map(part=>marks(part,angles[angle][1]).length);
        idx[j]=counts.indexOf(Math.max(...counts));
      });
      paint();
    }
    function chooseTime(k){
      if(!axis){aim(angle);return}
      cursor=lim(k,0,pins.length-1);
      using.fill(true);
      const p=pins[cursor];idx[p.owner]=p.index;
      const other=pins.filter(t=>t.owner!==p.owner).sort((u,v)=>Math.abs(serial(u.y)-serial(p.y))-Math.abs(serial(v.y)-serial(p.y)))[0];
      if(other)idx[other.owner]=other.index;
      paint();
    }
    function pair(k){
      pick.selectedIndex=k;row[0]=first;row[1]=peers[k]||first;
      using.fill(true);pins=datePins(row);
      mode.hidden=new Set(pins.map(p=>p.y)).size<2;
      info.replaceChildren();
      row.forEach((r,j)=>{
        info.append(el('p','','甲乙'[j]+' · '+(r.source||r.title)));
        if(r.scope)info.append(el('p','',r.scope+(r.std?' · '+r.std:'')));
      });
      const scores=angles.map(([,w])=>marks(first.text,w).length);
      aim(scores.indexOf(Math.max(...scores)));
    }
    function reset(){citations.open=false;showReader();pair(0)}
    function paint(){
      const [criterion,,advice]=angles[angle];
      setTab(tabs,axis?-1:angle);
      mode.textContent=axis?'回到证据窗':'查看年代';
      select.input.max=axis?pins.length-1:2;
      select.show(axis?cursor:angle,axis?pins[cursor].label:criterion);
      if(axis){
        const chart=timeline(pins,cursor);pixel=chart[1];
        stage(board,'讲解中明确标出的年份 · '+pins[cursor].label,chart[0],204);
      }else stage(board,title+' · '+criterion,rack(row,angles,angle,using,kind),204);
      cues.textContent=axis?'年份只定位讲解中的明确标记。按先后移动光标，核对高亮原句。':'拖动金色探针，在两则讲解中找对应词。未命中时可翻读其他句子。';
      const active=[];
      slabs.forEach(({root,caption,switcher,quote,origin,move},j)=>{
        const r=row[j],s=r.parts[idx[j]],on=using[j],label='甲乙'[j];
        switcher.textContent=(on?'抽去':'放回')+label;
        caption.textContent=label+' · '+r.title;root.classList.toggle('is-off',!on);
        quote.hidden=origin.hidden=!on;move.hidden=!on||r.parts.length===1;
        if(!on)return;
        marked(quote,s,words(j));
        move.textContent=idx[j]+1===r.parts.length?'回到首句':'下一句';
        move.setAttribute('aria-label',label+' · '+move.textContent);
        origin.textContent=(idx[j]+1)+' / '+r.parts.length+' 句 · '+(r.label||r.grade+' 年级课程讲解');
        const matched=marks(s,words(j));
        if(matched.length)active.push(label+'「'+matched.slice(0,3).join('、')+'」');
      });
      const head=using.every(v=>!v)?'两项都已抽去，先放回一项。':active.length?'当前定位到'+active.join('、')+'。':'当前句未找到这组标记，翻页或换角度再看。';
      const same=using.every(Boolean)&&row[0].label&&row[0].label===row[1].label;
      const check=axis?'两则讲解的已标年份首尾相隔 '+(serial(pins.at(-1).y)-serial(pins[0].y))+' 年。这是标记间的年距，事件持续时间要查原句。':advice;
      out.textContent=head+check+(same?'两项所标资料位置相同，须检查来源是否独立。':'');
      if(axis)slabs.forEach(s=>{s.switcher.hidden=true;s.move.hidden=true});
      else slabs.forEach(s=>s.switcher.hidden=false);
    }
    select.input.oninput=()=>axis?chooseTime(select.input.valueAsNumber):aim(select.input.valueAsNumber);
    gestures(board,(i,k)=>i?chooseTime(k):aim(k),(i,x)=>{
      if(!+i)aim((x-71)/108);
      else chooseTime(pins.reduce((p,q,j)=>Math.abs(x-pixel(j))<Math.abs(x-pixel(p))?j:p,0));
    });
    angles.forEach(([name],i)=>tabs.append(button(name,()=>aim(i))));
    toolbar.append(button('换一则对照',()=>pair((pick.selectedIndex+1)%peers.length)),mode);
    // A second, named case transfers the method to a concrete object. Keep
    // this separate from the selected lesson so its facts cannot migrate.
    const navigation=el('div','src-tabs'),extra=el('div'),workspace=el('div');
    const list=practiceIds[name].map(k=>cases.get(k));
    const switcher=options(list.map(o=>o.title),'选择方法练习',i=>showCase(i));
    const demo=el('div');
    function showReader(){
      extra.replaceChildren();workspace.hidden=false;extra.hidden=true;
      setTab(navigation,0);workspace.insertBefore(out,tray);if(row[0])paint();
    }
    function showCase(i){
      const item=list[i];
      workspace.hidden=true;extra.hidden=false;setTab(navigation,1);
      switcher.selectedIndex=i;demo.replaceChildren();
      extra.replaceChildren(el('p','src-lead','换一例练习同一种读证方法。示例所列人物、时间与数据只用于本例。'));
      if(list.length>1)extra.append(switcher);
      else extra.append(el('strong','',item.title));
      extra.append(demo,out);item.run(demo,out);
    }
    navigation.append(button('本题联读',showReader),button('换例操作',()=>showCase(0)));
    workspace.append(guide,board,cues,tabs,select.wrap,toolbar,tray,el('small','src-origin','更换乙材料 · 同主题对读，词语重合只用于定位。'),pick,citations);
    box.append(top,navigation,workspace,extra);
    reset();return box;
  }
  for(const profile of profiles)sourceScenes['历史/'+profile[0]]=id=>reader(id,profile);

  const cases=new Map();
  const practiceIds={
  "历史材料的证明范围": [
    "history.bianzhong-group-check",
    "history.china-modern-ledger-art-source",
    "history.historical-exhibition-claims-and-source-boundaries",
    "history.separate-a-contemporary-political-speech-from-a-later-memorial",
    "history.volleyball-title-sequence"
  ],
  "历史时间与证据范围": [
    "history.china-modern-ledger-art-source",
    "history.china-modern-ledger-following-year",
    "history.china-modern-ledger-years",
    "history.founding-month-precision",
    "history.historical-analogy",
    "history.late-qing-japan-invasion-and-taiwan-defence"
  ],
  "历史中的社会生活": [
    "history.song-ci-read-tune-label-separately-from-the-poem-title",
    "history.volleyball-title-sequence",
    "history.xu-guangqi-agricultural-compilation"
  ],
  "史料的来源与互证": [
    "history.historical-exhibition-claims-and-source-boundaries",
    "history.separate-a-contemporary-political-speech-from-a-later-memorial",
    "history.volleyball-title-sequence"
  ],
  "变革的目标与结果": [
    "history.china-modern-ledger-effort",
    "history.constitutional-protection-movement-and-parliament",
    "history.gandhi-salt-march-and-colonial-tax-symbolism",
    "history.track-what-a-fixed-tax-policy-left-for-household-disposition"
  ],
  "历史语境与文化表达": [
    "history.china-modern-ledger-art-source",
    "history.separate-a-contemporary-political-speech-from-a-later-memorial",
    "history.song-ci-read-tune-label-separately-from-the-poem-title",
    "history.xu-guangqi-agricultural-compilation"
  ],
  "交换网络与流通": [
    "history.market-motive",
    "history.dual-circulation-and-pilot-opening-evidence"
  ],
  "军事事件与历史进程": [
    "history.china-modern-ledger-local-resistance",
    "history.early-labor-movement-organizing-and-limits",
    "history.han-xiongnu-changing-relations",
    "history.late-qing-japan-invasion-and-taiwan-defence",
    "history.ming-great-wall-network-and-construction"
  ],
  "物证与历史推断": [
    "history.bianzhong-group-check",
    "history.historical-exhibition-claims-and-source-boundaries"
  ],
  "国际承诺与履行": [
    "@promise"
  ],
  "政权更替与国家治理": [
    "history.qin-frontier-spatial-governance",
    "history.yuan-frontier-institution-names-and-evidence"
  ],
  "制度文本与实施效果": [
    "history.provisional-constitution-rights-and-institutions",
    "history.separate-voting-record-from-enactment-in-a-reopened-assembly",
    "history.track-what-a-fixed-tax-policy-left-for-household-disposition"
  ],
  "文化传播与本地改造": [
    "history.tang-tubo-marriage-contact",
    "history.xu-guangqi-agricultural-compilation"
  ],
  "历史地图的时空范围": [
    "history.china-modern-ledger-historic-name",
    "history.china-modern-ledger-river",
    "history.ming-great-wall-network-and-construction",
    "history.yuan-frontier-institution-names-and-evidence"
  ],
  "历史解释中的因果": [
    "history.china-modern-ledger-effort",
    "history.cold-war-bloc-evidence",
    "history.early-labor-movement-organizing-and-limits",
    "history.gandhi-salt-march-and-colonial-tax-symbolism",
    "history.historical-analogy"
  ],
  "人口流动与社会变化": [
    "@migration"
  ],
  "土地、生产与赋役": [
    "history.track-what-a-fixed-tax-policy-left-for-household-disposition",
    "history.xu-guangqi-agricultural-compilation"
  ],
  "中央与地方的权力分配": [
    "history.compare-roman-republic-named-offices-with-recorded-authorities",
    "history.qin-frontier-spatial-governance",
    "history.yuan-frontier-institution-names-and-evidence"
  ],
  "选官制度与社会流动": [
    "@entry"
  ],
  "亲历记录与事后回忆": [
    "history.separate-a-contemporary-political-speech-from-a-later-memorial",
    "history.volleyball-title-sequence"
  ],
  "政治文本的语境": [
    "history.provisional-constitution-rights-and-institutions",
    "history.three-peoples-principles-and-political-program",
    "history.tongmenghui-foundation-and-new-organization"
  ],
  "历史统计的可比性": [
    "history.bianzhong-group-check",
    "history.read-unemployment-percentage-points-from-a-historical-time-series-with-labeled-years",
    "history.volleyball-title-sequence"
  ],
  "独立与实际控制": [
    "history.gandhi-salt-march-and-colonial-tax-symbolism",
    "history.late-qing-japan-invasion-and-taiwan-defence",
    "history.provisional-constitution-rights-and-institutions"
  ],
  "工业化与生产组织": [
    "@factory"
  ]
};
  function activity(id,title,prompt,fields,draw,presets=[],drag=null){
    if(Array.isArray(id)){for(const key of id)activity(key,title,prompt,fields,draw,presets,drag);return}
    const model=id.startsWith('history.')?'source-dossier':'source-atlas';
    function run(root,result){
      const wrap=el('section','src-single'),pic=focus(),picks=el('div','src-tools');
      const note=el('p','src-lead',prompt);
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
      if(model==='source-dossier'){
        const entry=archive().byId.get(id);
        if(entry?.label)wrap.append(el('small','src-origin','资料定位 · '+entry.label));
      }
      root.append(wrap);paint();
    }
    if(!id.startsWith('@'))sourceLabs[id]={model,title,run};
    cases.set(id,{id,title,run});
  }
  const paperDesk=()=>rect(0,0,360,216,faint)+repeat(10,i=>path('M0 '+(10+i*21)+'H360','none','#8f704311',1));
  const wood=()=>rect(0,0,360,216,dark)+repeat(7,i=>path('M0 '+(20+i*33)+'Q210 '+(7+i*33)+' 360 '+(22+i*33),'none','#ffffff0a',2));
  const marker=(i,n)=>rail(n?i/n:0);
  const tabs=(label,names,v=0)=>[label,0,names.length-1,v,i=>names[i]];
  const target=(i,k,x,y,w,label,c=ink)=>tap(i,k,pill(x,y,w,label,c));

  const bell=(x,y,k,on)=>group(x,y,path('M-8-20V-25Q0-34 8-25V-20','none',stone,3)+
    path('M-12-21H12L18 15Q0 5-18 15Z',on?gold:'#578477',on?sand:ice,2)+
    path('M-13-11H13M-15 3H15','none',dark,2)+repeat(3,i=>dot(-8+i*8,-4,2,dark)),k);
  activity("history.bianzhong-group-check",'复核钟架的三种计数','模拟小型钟架，练习分层、分组、逐件登记。器物数量为练习设置，曾侯乙编钟的原数另见教材。',
    [tabs('观察位置',['上层','中层','下层','全架'],0),['下层件数',2,5,3,' 件']],(k,n)=>{
      const nums=[8,6,n],sizes=[.51,.68,.88],num=k===3?14+n:nums[k];
      let art=wood()+rect(27,12,8,155,sand,3)+rect(325,12,8,155,sand,3);
      for(let j=0;j<3;j++){
        const y=[22,64,116][j],count=nums[j];
        art+=tap(0,j,rect(17,y-5,326,8,stone,3)+repeat(count,i=>{
          const x=46+(i+.5)*268/count;
          return bell(x,y+29*sizes[j],sizes[j],k===j||k===3);
        })+(j<2?line(180,y,180,y+32,clay,2.5,'3 3'):''));
      }
      return [art+marker(k,3),'虚线分组。'+(k===3?'全架分 3 层、5 组':(k===2?'下层 1 组':'本层 2 组'))+'，计 '+num+' 件。核对总件数时只加各层的件数，层数与组数要分栏。'];
    },[['看全架',()=>[3]],['改变末层',()=>[2,5]],['逐层核对',k=>[(k+1)%3]]]);

  // A horizontal rod over vertical units supplies five; rotation swaps forms.
  function rods(n,side){
    if(!n)return rect(-17,-17,34,34,'#e5d6b8',5);
    const count=n>5?n-5:n;
    return group(0,0,(n>5?rect(-20,-21,40,5,red,2):'')+
      repeat(count,i=>rect((i-(count-1)/2)*9-2.4,n>5?-14:-21,4.8,n>5?34:42,red,2)),1,side?90:0);
  }
  activity("history.decode-rod-numerals-by-alternating-position-and-preserving-a-gap",'摆出纵横算筹','点击格子加一或调节每格的数，观察同一个数字在相邻数位如何转向。中间一格留空时，试着把它与右格互换。',
    [['百位',1,9,8],['十位',0,9,0],['个位',0,9,4]],(a,b,c)=>{
      const art=paperDesk()+repeat(3,i=>{
        const x=70+i*110,v=[a,b,c][i];
        return tap(i,v===9?(i?0:1):v+1,rect(x-48,18,96,154,paper,12)+txt(x,45,['百位','十位','个位'][i])+
          group(x,92,rods(v,i===1),1.3)+txt(x,151,v?(i===1?'横式':'纵式'):'留空',red,15));
      })+pill(180,194,146,'合读 '+(100*a+10*b+c),ink);
      return [art,a+' 百、'+b+' 十、'+c+' 个一。'+(!b||!c?'空位仍占一格，后面的筹不能随意向前挪。':'个位与百位用纵式，十位用横式。')+'这块练习板只展示记数方法。'];
    },[['交换十与个',(a,b,c)=>[a,c,b]],['相同三位',()=>[7,7,7]],['中间留空',a=>[a,0,8]]]);

  activity("history.track-what-a-fixed-tax-policy-left-for-household-disposition",'农户的粮食账','模拟粮仓每袋为一个单位。先核对固定粮食税，再决定纳税后售出多少。数字只为理解制度。',
    [['收成',6,24,18,' 袋'],['税额',1,6,4,' 袋'],['计划售出',0,20,6,' 袋']],(n,t,s)=>{
      const sold=Math.min(n-t,s),keep=n-t-sold;
      let art=wood()+repeat(24,i=>{
        const x=35+(i%8)*41,y=32+Math.floor(i/8)*45;
        return i>=n?dot(x,y,4,'#42605c'):group(x,y,path('M-4-10L-9-18H9L4-10Q22 13 9 16H-9Q-22 13-4-10Z',i<t?clay:i<t+sold?gold:mint)+
          line(-7,-9,7,-9,dark,2)+txt(0,10,i<t?'税':i<t+sold?'售':'留',ink,12));
      })+pill(92,158,142,'税后 '+(n-t)+' 袋',pine)+pill(267,158,141,'留存 '+keep+' 袋',blue)+rail(s/20,2);
      return [art,'税后余粮 '+n+' − '+t+' ＝ '+(n-t)+' 袋。'+(s>sold?'计划超出 '+(s-sold)+' 袋，最多售 '+sold+' 袋。':'按计划出售 '+sold+' 袋，留 '+keep+' 袋。')+'允许处置余粮与必须全部卖出是两种不同的规定。'];
    },[['全部留存',()=>[,,0]],['试卖余粮',(n,t)=>[,,Math.min(20,n-t)]],['歉收',()=>[7,4,9]]]);

  activity("history.read-unemployment-percentage-points-from-a-historical-time-series-with-labeled-years",'折线上的百分点','模拟一段连续失业率记录。拖动两个取样点，锁定同一序列的起止年。数据仅练习读图，未采用美国实测值。',
    [['起始年',1,5,1,' 年'],['终止年',2,6,5,' 年']],(a,b)=>{
      const rate=[8,14,22,18,10,12],x=i=>46+55*i,y=i=>166-5*rate[i];
      const art=paperDesk()+repeat(6,i=>line(39,166-i*25,337,166-i*25,'#cab89b',1)+txt(31,170-i*25,i*5+'%',ink,12,'end'))+
        path('M'+x(0)+' '+y(0)+repeat(5,i=>'L'+x(i+1)+' '+y(i+1)),'none',pine,3)+
        repeat(6,i=>dot(x(i),y(i),5,paper,pine,2)+txt(x(i),195,i+1+'年'))+
        line(x(a-1),24,x(a-1),166,blue,2,'4 3')+grip(x(a-1),24,0)+
        line(x(b-1),y(b-1),x(b-1),166,red,2,'4 3')+grip(x(b-1),y(b-1),1);
      const before=rate[a-1],after=rate[b-1],gap=after-before;
      return [art,a>=b?'起始年要早于终止年。拖开两个光标后再计算。':'由 '+before+'% 到 '+after+'%，'+(gap===0?'保持不变。':(gap>0?'增加':'减少')+Math.abs(gap)+' 个百分点。')+'相对变化为 '+round(gap/before*100)+'%，分母取起始值。'];
    },[['上升段',()=>[1,3]],['下降段',()=>[3,5]],['全程',()=>[1,6]]],(i,x)=>(x-46)/55+1);

  activity("history.volleyball-title-sequence",'给冠军纪录去重','逐张翻看年份与赛事名称，切换统计口径。可另放入同一场比赛的重复报道，观察总数是否改变。',
    [['已读记录',1,5,3,' 条'],tabs('统计范围',['全部赛事','世界杯','世锦赛','奥运会']),tabs('重复报道',['不放入','放入一条'])],(n,k,d)=>{
      const years=[1981,1982,1984,1985,1986],matches=[1,2,3,1,2],names=['全部赛事','世界杯','世锦赛','奥运会'];
      const count=matches.slice(0,n).filter(v=>!k||v===k).length;
      const art=wood()+txt(181,24,'档案 '+(n+d)+' 份 · 所选口径 '+count+' 次',paper,15)+
        repeat(5,i=>{
          const x=47+i*66,on=i<n,eligible=!k||k===matches[i];
          return tap(0,i+1,rect(x-30,43,60,110,on?eligible?paper:'#b6c2b7':'#32515c',7)+
            (on?txt(x,66,years[i])+group(x,99,dot(0,0,15,eligible?gold:stone)+txt(0,6,'冠',ink,15))+
            txt(x,138,names[matches[i]],ink,13):txt(x,100,'待翻',ice,13)));
        })+marker(n-1,4);
      return [art,'已读 '+n+' 场夺冠纪录。按'+names[k]+'计 '+count+' 次。'+(d?'重复报道与首份记录指向同一场比赛，不再增加冠军次数。':'同一年的同一场比赛，先结合赛事名称去重。')];
    },[['逐项翻读',n=>[n%5+1]],['看完整档案',()=>[5,0]],['试加复本',()=>[,,1]]]);

  // A date can describe a calendar label, not an elapsed duration. Zoom
  // explicitly changes the unit of the axis; months are used only when known.
  function chronology(id,title,issue,events,caveat){
    const fine=events.every(e=>e[1]>0),period=fine?'月':'年';
    const labels=events.map(e=>e[2]),last=events.length-1;
    activity(id,title,issue+' 拖动选取一条记录，切换时间精度，检查哪些差别会被隐藏。',
      [tabs('记录',labels),tabs('精度',fine?['年','月']:['十年','年'])],(k,level)=>{
        const ticks=events.map(([y,m])=>fine?(level?12*y+m:y):(level?y:Math.floor(y/10)));
        const label=i=>fine?events[i][0]+'年'+(level?events[i][1]+'月':''):level?events[i][0]+'年':ticks[i]*10+'年代';
        const x=i=>ticks[last]===ticks[0]?180:36+288*(ticks[i]-ticks[0])/(ticks[last]-ticks[0]);
        const art=wood()+pill(180,24,286,label(k)+' · '+labels[k],gold,ink)+
          line(24,96,336,96,ice,2)+repeat(events.length,i=>{
            const y=ticks[0]===ticks[last]&&events.length===3?64+i*31:i%2?122:70;
            return tap(0,i,line(x(i),y,x(i),96,mint,2)+dot(x(i),y,13,k===i?gold:ice)+txt(x(i),y+5,i+1));
          })+
          txt(18,159,label(0),paper,14,'start')+txt(342,159,label(last),paper,14,'end')+
          (ticks[last]===ticks[0]?txt(180,158,'同一刻度',gold,12):'')+marker(k,last);
        const contrast=ticks[0]===ticks[last]?'两个端点落在同一刻度。调高精度后对读。':
          level?'首尾刻度相差 '+(ticks[last]-ticks[0])+(period==='月'?' 个月':' 年')+'，仅计算日历标记间距。':'刻度已经合并，精确年份或月份需看更细记录。';
        return [art,events[k][3]+' '+contrast+caveat];
      },[['上一条',k=>[(k+last)%(last+1)]],['下一条',k=>[(k+1)%(last+1)]],['切换精度',(k,l)=>[k,1-l]]]);
  }
  chronology("history.china-modern-ledger-art-source",'画面中的历史时间','把事件发生时间与作品创作年代分栏。',[
    [1927,10,'创建根据地','年表记录井冈山革命根据地开始创建。'],
    [1928,4,'井冈山会师','题名《井冈山会师》提供作品所表现的事件线索。']
  ],'核实作品本身的年代还须查作者落款、创作记录或图录。');
  chronology("history.china-modern-ledger-following-year",'小传里的相对时间','先读“次年”所承接的前一项，再核对是否知道起止月份。',[
    [1924,0,'赴苏联学习','叶挺赴苏联学习是此处的起算记录。'],
    [1925,0,'次年回国','传记用“次年”承接出国年份。']
  ],'两个年份相邻，不能据此断言足满十二个月。');
  chronology("history.china-modern-ledger-years",'把会议和工运对时','用同一把年尺并读两次会议与工人运动。',[
    [1921,0,'中共一大','这条会议记录位于成立中国共产党的历史背景中。'],
    [1922,0,'中共二大','这是一条新的会议记录，会议名称的序号与年份需分别保留。'],
    [1923,0,'京汉铁路大罢工','工人集体行动与党代会是不同性质的事件。']
  ],'年份只能显示时序，两类事件之间的联系还需组织活动资料。');
  chronology("history.constitutional-protection-movement-and-parliament",'接近的年份，不同的目标','分清维护共和与维护临时约法、国会的历史情境。',[
    [1916,0,'护国运动','护国运动反对袁世凯复辟帝制。这里选取 1916 年的历史背景。'],
    [1917,0,'护法运动','孙中山等在广州开展护法运动，试图维护约法和国会。']
  ],'检查运动的针对对象和措施，维护目标还要与实际结果分开。');
  chronology("history.early-labor-movement-organizing-and-limits",'从组织活动到罢工遇挫','观察工人组织、罢工和受挫后认识的发展。',[
    [1921,0,'中共成立','成立后推动工人组织工作，注意区分组织建立与具体行动。'],
    [1922,0,'多地罢工','这一阶段的罢工记录可用于考察工人运动发展。'],
    [1923,0,'京汉铁路工运','工人争取组织工会的权利，遭到军阀镇压。']
  ],'一地受挫不能概括全部运动，事后认识要另查总结记录。');
  chronology("history.founding-month-precision",'从年份放大到月份','同年举行的会议与国家成立，只有年份能读出先后吗？',[
    [1949,9,'政协会议','中国人民政治协商会议第一届全体会议召开，涉及建国筹备。'],
    [1949,10,'新中国成立','第二项记的是中华人民共和国成立。']
  ],'日期标签代表不同事件。判断具体相隔天数还需日的记录。');
  chronology("history.gandhi-salt-march-and-colonial-tax-symbolism",'从日常用盐到政治诉求','比较两轮运动。检查普通物品和殖民法规如何发生联系。',[
    [1920,0,'不合作运动','甘地倡导非暴力不合作，注意这一轮运动的起始背景。'],
    [1930,0,'食盐进军','食盐属于许多人的日常必需品，行动针对殖民统治下的盐法规。']
  ],'行动方式和政治目标要分别写明，不能仅从名称推断成效。');
  chronology("history.historical-analogy",'两次危机可以怎样比较','把危机的早期表现与之后经济社会的变化分开。',[
    [1929,0,'经济大危机','以 1929 年为比较的历史起点，追查当时的市场和就业记录。'],
    [2008,0,'国际金融危机','以 2008 年为另一个比较节点，注意国际经济环境的变化。']
  ],'相似现象可以提出比较问题。各自的成因、政策与结果仍需独立查证。');
  chronology("history.late-qing-japan-invasion-and-taiwan-defence",'两次台湾危机分开读','把侵台、抵抗、交涉和割让放回各自年份。',[
    [1874,0,'侵台与交涉','日军侵犯台湾，当地人民抵抗，清政府交涉后日军撤离。'],
    [1895,0,'被迫割让','这条记录所指的是后来被迫割让台湾的历史背景。']
  ],'一次军事行动的结果不能由后来条约的内容替代。');

  activity("history.china-modern-ledger-historic-name",'地名标签的两种时间','移动年代标记，对读旧记录和今天的检索名称。这里只显示所列时点，年代之间不作连续推定。',
    [tabs('查阅时点',['改名前','1928 年改名后','今天'],1),tabs('检索字段',['当时地名','今名提示'])],(k,r)=>{
      const names=['北京','北平','北京'],stamp=['改名前','1928 年改名后','今名'];
      const art=paperDesk()+rect(18,17,324,140,paper,11)+icon('map',80,82,1.38)+
        txt(235,46,stamp[k],red)+pill(235,84,126,r?'北京':names[k],r?blue:ink)+
        txt(235,134,r?'检索用今名':'依原记录著录',ink,14)+marker(k,2);
      return [art,'本例地点在所选时点标作“'+names[k]+'”。以“北京”帮助检索时，要保留原称。旧省名与今天的区划范围还应查沿革和对照地图。'];
    },[['保留原称',k=>[k,0]],['查看今名',k=>[k,1]],['看改名后',()=>[1,0]]]);

  const northArrow=(x,y)=>group(x,y,dot(0,0,19,paper)+path('M0-17L-6 5L0 0L6 5Z',red)+txt(0,14,'北',ink,11));
  const terrain=()=>rect(0,0,360,216,'#dde2c4')+repeat(7,i=>path('M0 '+(20+i*10)+'Q65 '+i*9+' 135 '+(55+i*12)+'T360 '+(55+i*7),'none','#afc49b',1));
  const fort=(x,y,s=1)=>group(x,y,path('M-20 17L-15-9H15L20 17Z',sand,stone,2)+
    path('M-19-9V-20H-10V-14H-4V-20H4V-14H10V-20H19V-9Z',stone)+
    path('M-6 17V6Q0-4 6 6V17Z',dark)+rect(-12,-6,5,7,dark,1)+rect(7,-6,5,7,dark,1),s);
  const arrow=(x,y,u,v,c=blue)=>{
    const d=Math.atan2(v-y,u-x);
    return line(x,y,u,v,c,3)+group(u,v,path('M1 0L-11-6L-8 0L-11 6Z',c),1,d*180/Math.PI);
  };
  activity("history.china-modern-ledger-river",'省界与河道叠图','向右拖开覆盖层。留意省界在哪一段沿河，又在哪一段偏离。几何关系为练习示意，不绘真实疆界。',
    [['揭开省界',0,100,61,'%'],tabs('河流图层',['隐藏','显示'],1)],(p,k)=>{
      const x=22+3.16*p;
      const channel='M0 104L68 110L137 75L204 92L262 156L360 129';
      const edge='M0 41L68 110L137 75L204 92L271 37L360 56';
      const art=terrain()+(k?path(channel,'none',blue,8)+path(channel,'none',ice,3):'')+
        '<svg width="'+x+'" height="167" overflow="hidden">'+path(edge,'none',red,3,'8 5')+'</svg>'+
        line(x,0,x,172,ink,2)+grip(x,91)+northArrow(29,145)+
        rect(0,173,360,43,paper)+line(26,195,76,195,blue,6)+txt(112,200,'河流')+
        line(185,195,235,195,red,3,'5 4')+txt(277,200,'省界');
      return [art,!k?'省界单独显示，无法据此判断河流的走向。':x<68?'已见西侧两条线分开。继续向右揭开图层。':
        x<=204?'中段的界线与河道沿同一段延伸，其他路段仍需核对。':'中段两线重合，左右两端均可分开。一段沿河的边界无法说明全部省界都如此。'];
    },[['完整叠图',()=>[100,1]],['单看省界',()=>[100,0]],['从西侧观察',()=>[4,1]]],(i,x)=>(x-22)/3.16);
  activity("history.ming-great-wall-network-and-construction",'从一处关隘到跨地区防御网','沿示意线移动标记，逐层加入关隘和附属设施。仅表示东西端及工程关系，不表示真实走向、长度和关口位置。',
    [tabs('观察目标',['西端','示意关隘','东端'],1),tabs('保留图层',['线位','加关隘','加设施'],1)],(k,v)=>{
      const points=[[51,117],[179,81],[310,109]],route='M51 117L99 77L148 106L179 81L211 108L253 64L310 109';
      const art=terrain()+northArrow(30,29)+pill(224,23,170,'明长城 · 关系示意')+
        path(route,'none',stone,12)+path(route,'none',paper,5,'6 5')+
        (v>=1?fort(179,73,1.04):'')+(v===2?fort(99,72,.55)+fort(253,60,.55):'')+
        points.map(([x,y],i)=>tap(0,i,dot(x,y,i===k?12:8,i===k?gold:paper,ink,2)+
          txt(x,154,['嘉峪关',v?'关隘':'沿线','辽东'][i],k===i?red:ink))).join('')+marker(k,2);
      return [art,['西端为嘉峪关。','中段展示工程关系。','东端为辽东。'][k]+
        ['单有线位只能描述大致延伸。','关隘提供通行与防御的节点。','墙体、关隘与相关设施共同构成防御体系。'][v]+'具体遗迹的修筑年代须另查位置和营建资料。'];
    },[['沿线移动',k=>[(k+1)%3]],['只看线位',k=>[k,0]],['还原设施',()=>[1,2]]]);
  activity("history.qin-frontier-spatial-governance",'秦代治理的空间线索','在北方与南方之间移动观察框。切换用途图层，对照防御、行政和运输。方位关系图，未按地理尺度绘制。',
    [tabs('观察对象',['北方工程','岭南行政','水运工程']),tabs('显示字段',['地点','功能'])],(k,f)=>{
      const art=terrain()+northArrow(33,36)+path('M64 66L118 53L159 69L209 49L299 55','none',stone,10)+
        fort(117,48,.8)+fort(208,44,.8)+line(0,97,360,97,'#8fa979',1.6,'4 4')+
        path('M163 96Q186 111 168 132M203 137Q225 143 206 175','none',blue,7)+line(168,132,203,137,gold,6)+
        icon('bank',49,139,.7)+target(0,0,272,77,145,f?'边疆防御':'北方长城',k?ink:red)+
        target(0,1,111,150,78,f?'行政':'岭南郡县',k===1?red:ink)+
        target(0,2,279,135,116,f?'水运联系':'灵渠',k===2?red:ink)+marker(k,2);
      return [art,['北方整修、连接部分旧长城，结合防御功能理解。','岭南设置郡县，核对机构和管辖资料。','灵渠沟通湘江与漓江，说明水运联系。'][k]+
        (f?'三者作用不同，工程遗址还不能单独说明行政管辖。':'换到功能图层，追问这些措施分别解决什么问题。')];
    },[['北方',()=>[0]],['岭南',()=>[1]],['看水路',()=>[2]],['切换字段',(k,f)=>[k,1-f]]]);
  activity("history.yuan-frontier-institution-names-and-evidence",'元代区域治理对照图','切换区域、机构和职责，确认一个符号能否代替三项职掌。按相对方位示意，符号不代表机构驻地或疆界。',
    [tabs('区域',['西域','西藏地区','澎湖一带'],1),tabs('注记方式',['区域名','机构名称','职责'])],(k,m)=>{
      const labels=[['西域','西藏地区','澎湖一带'],['北庭都元帅府等','宣政院','澎湖巡检司'],['区域治理','军政事务','治理澎湖、台湾等地']];
      let art=terrain()+northArrow(328,28)+path('M360 82Q295 86 281 104T188 173L180 216H360Z',ice)+oval(303,137,7,16,'#96b988')+
        dot(275,141,4,pine)+rect(0,174,360,42,paper);
      [[90,41],[107,119],[245,105]].forEach(([x,y],i)=>{
        art+=tap(0,i,dot(x,y,19,k===i?gold:paper,ink,1)+icon('bank',x,y,.46)+
          txt(x,y+36,labels[m][i],i===k?red:ink,13));
      });
      return [art+marker(k,2),['西域设置北庭都元帅府等机构。','宣政院既管全国佛教事务，也管理西藏地区军政事务。','澎湖巡检司治理澎湖、台湾等地。'][k]+
        (m===0?'相同图标只标示治理线索。':'对应地点、机构名与具体职掌，再查有出处的文书。')];
    },[['换区域',k=>[(k+1)%3]],['查看机构',k=>[k,1]],['查看职责',k=>[k,2]]]);


  // Directed relationship diagrams. Labels name the type of relation. No
  // physical route or quantitative trade flow is inferred from line length.
  function connection(id,title,prompt,center,links,limit){
    activity(id,title,prompt+' 拖动探针换一组节点，切换关系层查看箭头含义。位置表示逻辑关系。',
      [tabs('当前连线',links.map(r=>r[0])),tabs('显示方式',['看节点','看关系'],1)],(k,v)=>{
        const [name,from,to,relation,sense]=links[k];
        const art=wood()+icon(center,180,40,.86)+
          repeat(links.length,j=>{
            const t=j*116+64;
            return tap(0,j,rect(t-54,79,108,35,j===k?gold:'#335461',9)+txt(t,101,links[j][0],j===k?dark:paper,14));
          })+pill(78,147,137,from,paper,ink)+pill(282,147,137,to,paper,ink)+
          (v?arrow(151,147,207,147,gold)+txt(180,133,relation,ice,12):txt(180,151,'？',gold,17))+
          txt(38,45,'甲',ice)+txt(322,45,'乙',ice)+marker(k,2);
        return [art,v?sense+limit:'先看“'+from+'”和“'+to+'”。两项并列不能说明是哪种联系，切换关系层核对。'];
      },[['上一组',k=>[(k+2)%3]],['下一组',k=>[(k+1)%3]],['切换关系',(k,v)=>[k,1-v]]]);
  }
  connection("history.market-motive",'货物与资本的方向','从原料、制成品和投资三个方向理解经济竞争。','ship',[
    ['原料','原料产地','生产地区','供应','查原料的来源和进入生产环节的记录。'],
    ['商品','生产地区','销售市场','销往','核对商品的去向和消费市场。'],
    ['资本','投资方','投资场所','投入','投资去向要查资本或经营资料。']
  ],'经济动机和已经发生的交易分别需要证据。');
  connection("history.spring-conference-roles",'谁召集，哪里开会','把会盟中的召集、集会和盟约地位分开看。','paper',[
    ['发起','向戌','与会代表','约集','宋国大夫向戌约集代表，说明召集角色。'],
    ['地点','与会代表','宋国都城','集会于','会址以实际集会地点登记。'],
    ['盟约','晋、楚','盟约','领衔','晋、楚在盟约中的地位要按盟约记录查。']
  ],'召集、会址与领衔不能相互替代。');
  connection("history.tang-tubo-marriage-contact",'唐蕃交往的多条线索','分开核查人物关系、人员交往和后来发生的事件。','book',[
    ['联姻','文成公主','松赞干布','成婚','唐太宗时期的联姻可用于说明唐与吐蕃的人员联系。'],
    ['后续交往','金城公主','吐蕃','入藏','金城公主入藏是后来的交往，核对人物与时代。'],
    ['会盟','唐与吐蕃','盟约','订立','会盟材料用来考察当时的双方关系，不可据此追定早期行程。']
  ],'解释文化交流的具体内容，还可查往来人员和实物记载。');
  connection("history.tongmenghui-foundation-and-new-organization",'组织怎样形成共同纲领','从组织者、参与团体和刊物复原中国同盟会的联系。','people',[
    ['成立','孙中山、黄兴等','中国同盟会','推动','1905 年中国同盟会在东京成立。'],
    ['联合','多个革命团体','中国同盟会','联合','研究团体联合可查成员和组织资料。'],
    ['刊物','中国同盟会','《民报》','主办','机关刊物可用于研究共同主张的表达与传播。']
  ],'要说明组织的作用，还要看联络范围、共同纲领和行动。');
  connection("history.dual-circulation-and-pilot-opening-evidence",'政策、试点与实际运行','区分 2020 年提出的发展格局与具体开放举措的试行范围。','ship',[
    ['发展格局','国内大循环','新发展格局','作为主体','国内国际双循环相互促进，先对照政策表述。'],
    ['试点','自由贸易试验区','开放举措','试行','查试验区的获批时间与试行办法，不把所有试点都归到同一年。'],
    ['成效','运行记录','实际变化','用于考察','要用范围一致的交易、投资或物流资料比较前后变化。']
  ],'单个试验区的材料有地域和时间边界。');
  connection("history.social-records-biography-locations",'传记的三种地名字段','查冯子材小传，将旧称、今属和任职信息分别核实。','map',[
    ['旧称','冯子材','广东钦州','籍贯','传记沿用人物所处时代的行政区名。'],
    ['今属','钦州','广西','今属','编者注释用于当今定位，不宜替换原传中保留的旧称。'],
    ['任职','任职地','职务与派任记录','应查','研究任职时期的地方事务要核对具体任职记录。']
  ],'籍贯信息本身不能确定任职地点。');

  // Remove or replace a historical trace to inspect what the remaining
  // evidence can support. Each switch represents a distinct named object.
  function cabinet(id,title,question,records,pairs,whole){
    activity(id,title,question+' 点击抽屉取出或放回材料，查看两两合读和只留单项的区别。图案仅作分类。',
      records.map(([n])=>tabs(n,['抽去','保留'],1)),(...v)=>{
        const active=v.map((b,i)=>b?i:-1).filter(i=>i>=0);
        const art=wood()+txt(20,24,'证据柜',paper,15,'start')+txt(339,24,'已留 '+active.length+' 项',gold,14,'end')+
          repeat(3,i=>{
            const [n,type,subject]=records[i],x=66+114*i,on=v[i];
            return tap(i,1-on,rect(x-52,43,104,129,stone,9)+rect(x-49,on?38:45,98,on?127:118,on?paper:'#3e565c',8)+
              txt(x,63,n,on?ink:paper,14)+(on?icon(type,x,101,.8):line(x-22,101,x+22,101,sand,5))+
              txt(x,148,on?subject:'已抽去',on?red:ice,13)+dot(x,188,10,on?gold:'#607b78')+
              (on?path('M'+(x-5)+' 188l4 4l7-8','none',dark,2):line(x-4,188,x+4,188,ice,2)));
          });
        const answer=active.length===0?'资料已撤完。放回一项，先说它能直接说明什么。':active.length===3?whole:
          active.length===2?pairs[v.indexOf(0)]:records[active[0]][3];
        return [art,answer];
      },[['只看第一项',()=>[1,0,0]],['轮换缺项',(a,b,c)=>a&&b&&c?[0,1,1]:[c,a,b]],['放回全部',()=>[1,1,1]]]);
  }
  cabinet("history.china-modern-ledger-effort",'愿望、努力与后来局势','某方争取和平能否证明和平已经实现？',[
    ['诉求','paper','和平民主','导语记录争取和平民主的诉求，核实行动和后续局势还要再找资料。'],
    ['行动','people','谈判努力','谈判说明作出过努力，不能据此推知局势已长期稳定。'],
    ['后续','time','内战爆发','内战爆发反映后续局势。若要了解此前的努力，需要回看谈判记录。']
  ],['谈判在前、内战爆发在后。更完整的诉求表述仍要查文件。','可以比较愿望与局势差异，采取过哪些措施还有待核对。','诉求与谈判共同说明争取和平的努力，结果仍欠材料。'],'和平民主是诉求，谈判是行动，后来内战爆发体现局势变化。不能以目标代替结果。');
  cabinet("history.china-modern-ledger-local-resistance",'参与抵抗的人是谁','把地点、身份和行动分别记录。哪些材料直接涉及当地群众？',[
    ['三元里','people','当地乡民','广州三元里乡民共同抗英，是民众参与的直接个案。'],
    ['吴淞','shield','陈化成','陈化成在吴淞抵抗，提供军人抗敌的记录。'],
    ['身份栏','tablet','江南提督','江南提督属于职务信息，单凭官衔无法还原战斗经过。']
  ],['两项可核对陈化成的身份和抵抗地点。要考察当地乡民，还需补回另一地点记录。','可确认三元里乡民的行动，职务称谓本身仍缺行动地点的配合。','两地都有抗英行动。给人物填职务时还需查身份栏。'],'三元里乡民与江南提督陈化成体现不同身份者的抵抗，不能把两项都写成普通乡民的行动。');
  cabinet("history.cold-war-bloc-evidence",'集团对立与战争范围','比较政治、军事对立和局部战争的证据。',
    [['政治','bank','政治对立','政治分歧说明立场相异，直接交火需另查军事记录。'],
     ['军事','shield','集团对峙','集团对峙反映军事紧张。要判断是否直接交战，还需具体战事资料。'],
     ['局部','map','局部战争','局部战争要列清地点、时间和交战方，不能直接推到整个世界。']],
    ['军事对峙与局部战事可以并存，需另查政治主张。','对立与局部战事的背景可以比较，参战身份仍要核实。','可说明美苏及相关集团对立，但实际战事仍需另证。'],
    '冷战中的集团对立与局部战争可同时出现。局部冲突无法证明美苏始终直接全面交战。');
  cabinet("history.han-xiongnu-changing-relations",'西汉与匈奴的分期证据','抽去中间时段后还能断言双方关系一直相同吗？',
    [['汉初','paper','和亲','汉初和亲反映这一时期的政策选择。'],
     ['汉武帝时','shield','反击','反击行动说明军事冲突，不能概括全部汉匈往来。'],
     ['后来','people','昭君出塞','王昭君出塞可用于了解后来交往。']],
    ['军事冲突与后来交往分属不同阶段，汉初政策还需单独核查。','两个时段的和亲线索之间可能存在变化，补回中段记录检验。','早期政策与后来的军事行动有别，后续往来还需另证。'],
    '汉初和亲、汉武帝时期反击、后来昭君出塞分属不同时段。解释具体政策选择，还须查各阶段的力量对比。');
  cabinet("history.post-cold-war-regional-conflict-and-international-response-evidence",'局部冲突与国际回应','冷战后的区域材料能支持到什么范围？',
    [['地区','map','区域冲突','一地冲突提供局部安全问题的线索。'],
     ['外部','shield','外部干预','核实干预需要明确行为主体、方式与地点。'],
     ['合作','people','国际合作','合作机制可以反映协调努力，实际效果要查执行记录。']],
    ['外部干预和合作行动性质有别，需配合当地资料核查具体影响。','冲突与合作可以并存，外部介入方式需要单独核查。','局部冲突和干预并不能概括全球所有地区。'],
    '冲突、外部干预与合作要分别标注主体和范围。局部问题仍然存在，并不能据此排除其他地区的合作。');
  cabinet("history.provisional-constitution-rights-and-institutions",'约法中的权利与职权','用《中华民国临时约法》三个角度检验一句概括。',
    [['主权','people','国民全体','主权归属回答权力来源，不能代表每项权利都已实现。'],
     ['权利','paper','人民权利','人民权利的文字规定与实际保障的记录要分开。'],
     ['职权','bank','国家机关','机关职权规定说明制度设计，具体行使还要查办事记录。']],
    ['能读出权利和机关职权安排，主权归属要另查有关条文。','主权归属与机关职权不能代替人民具体权利的条文。','主权与人民权利已有线索，国家机关分工仍需查证。'],
    '三栏合读可考察共和制度的设计。判断实际运行须引入施政记录和受到限制的材料。');
  cabinet("history.separate-a-contemporary-political-speech-from-a-later-memorial",'演说与纪念堂的两个时点','研究林肯当时的公开表述与后来的纪念活动，应怎样分配材料？',
    [['当时','paper','演说文字','演说文字可用于判断当时公开表达的目标。'],
     ['后来','bank','纪念建筑','建筑可研究后来的纪念行为，不能直接复原当时说过的话。'],
     ['载体','tablet','建筑照片','照片记录取景时可见的外观。拍摄时间与建筑建成时间要分别核。']],
    ['纪念建筑的图像与说明有助研究后世纪念。还缺当时演说的文本。','演说和照片的对象、形成年代不同。核实建筑沿革还要补充记录。','两种证据对应不同问题。介绍照片时另核拍摄信息。'],
    '演说文字用于研究当时公开主张，纪念堂与照片用于研究后世纪念。分开标注人物活动、建筑和照片的时间。');
  cabinet("history.three-peoples-principles-and-political-program",'纲领中的三类问题','将《民报》发刊词中的政治主张放回近代具体问题。',
    [['民族','shield','民族危机','将民族主张与当时的民族危机联系起来读。'],
     ['民权','bank','政权制度','民权关注政权制度及政治权利问题。'],
     ['民生','field','社会经济','民生主张涉及社会经济问题。']],
    ['民权与民生是两种维度，民族危机的讨论仍缺一栏。','民族与民生线索不能代替政权制度方面的主张。','仅有民族与民权线索，社会经济主张还未覆盖。'],
    '孙中山用三个方面概括中国同盟会纲领。三栏说明主张，要考察这些目标是否实现，还需实施记录。');
  cabinet("history.xu-guangqi-agricultural-compilation",'分层阅读《农政全书》','把徐光启汇集的早期经验、明代农事与作者建议分开，判断哪些能用于研究实际采用。',
    [['旧经验','book','前人记述','引用早期经验可用于追踪知识来源，不能直接说明明代各地都在使用。'],
     ['当时','field','明代农事','明代的水利、耕作和作物资料提供当时农业问题的线索。'],
     ['建议','paper','作者意见','作者建议能显示思考与改进方向，采纳范围还要查地方记录。']],
    ['明代材料和建议可以联系现实问题，但无法据此判断所有技术的最早出处。','引文和建议缺少明代具体材料，实践状况还需查地方档案。','可以观察知识的积累，作者进一步建议应查有关论述。'],
    '《农政全书》汇集传统知识并讨论当时农业问题。引录、当时材料与建议各有证据范围，推广效果须另查。');

  activity("history.compare-roman-republic-named-offices-with-recorded-authorities",'谁有权让方案生效','模拟职官文书，机构称呼和办事项均为练习设置。改变名录次序，再调整批准权，看哪类证据真正改变权限判断。',
    [tabs('列名顺序',['甲在前','乙在前']),tabs('授予批准权',['甲','乙'],1)],(list,authority)=>{
      const art=paperDesk()+txt(180,25,'模拟名录 · 依次列出')+
        repeat(2,j=>{
          const a=(j+list)%2,op=a===authority?'批准方案':'登记申请';
          return tap(1,a,rect(21+165*j,43,151,110,paper,10)+icon(a===authority?'bank':'tablet',96+165*j,82,.95)+
            pill(96+165*j,129,125,'甲乙'[a]+' · '+op,a===authority?red:pine));
        })+rail(authority,1);
      return [art,'排在前面的是'+'甲乙'[list]+'，有批准权的是'+'甲乙'[authority]+'。对照规则里的动作，区分登记与作出有效决定。要考察实际行使，仍需具体批复。'];
    },[['调换列名',k=>[1-k]],['调换权限',(k,l)=>[k,1-l]]]);

  activity("history.separate-voting-record-from-enactment-in-a-reopened-assembly",'从决议到实际交付','模拟书院议事簿。逐步调出原议、再议、付款和签收四项证据。数字表示本例订阅册数。',
    [tabs('已调到',['原议','再议','付款','签收'],1),['实际签收',0,16,11,' 册']],(k,n)=>{
      const values=[8,16,16,n],labels=['原议','再议','付款','签收'];
      const art=wood()+repeat(4,i=>{
        const y=29+39*i,on=i<=k;
        return tap(0,i,txt(39,y+6,labels[i],paper)+rect(79,y-10,218,21,'#375764',5)+
          (on?rect(79,y-10,values[i]*13.625,21,i===3?gold:mint,5):'')+txt(326,y+6,on?values[i]:'？',gold));
      })+marker(k,3);
      return [art,['手头只有初次决定，后续是否改动还要查。','再议把原定 8 册改为 16 册。通过新决定仍无法确认履行。','16 册已付款，付款凭据无法替代签收记录。',
        '签收 '+n+' 册。'+(n===16?'就数量而言与新决定相符。':'与新决定相差 '+(16-n)+' 册，还应核对项目、日期与后续签收。')][k]];
    },[['只查决定',()=>[1]],['付款与签收',()=>[3]],['全部交付',()=>[3,16]]]);

  activity("history.historical-exhibition-claims-and-source-boundaries",'搭一张可复核的展签','为模拟展览中的同题材材料切换说明。选择原物、复制件或后出的图像，再逐步加入来源和时间。图标仅表示材料类型。',
    [tabs('展出材料',['原物','复制件','后出图像']),tabs('展签信息',['只写标题','补入来源','补入时点'],0)],(k,j)=>{
      const list=['展品原物','参照原物复制','后来绘制图像'],origin=['藏品登记','复制说明','作品图录'];
      const art=wood()+rect(18,47,109,93,'#375451',15)+icon(k===2?'paper':'vase',73,91,1.2)+line(24,141,120,141,sand,5)+
        rect(140,18,204,143,paper,9)+txt(242,49,list[k],red,16)+line(154,62,330,62,sand)+
        txt(242,88,j?'来源 · '+origin[k]:'来源待查')+
        txt(242,119,j===2?['核对原物年代','注明复制时间','注明创作时间'][k]:'时间待查')+marker(k,2);
      return [art,j===0?'只写标题，观众还需要可核查的出处和形成时间。':j===1?'已列来源类型。继续补入相应的时间字段及可复查的定位信息。':
        ['原物记录仍要配出土或流传信息。','须同时注明原物出处与复制时间，不能把复制件当出土原物。','创作时间与所表现的事件时间不同，说明图像可用于研究怎样表现过去。'][k]];
    },[['轮换展品',v=>[(v+1)%3]],['精简展签',k=>[k,0]],['核对完整字段',k=>[k,2]]]);

  activity("history.song-ci-read-tune-label-separately-from-the-poem-title",'把宋词题签拆成三栏','使用假设题签，观察同一词牌如何配不同题目。改变署名记录，核对从标题能确定哪些信息。',
    [tabs('题目字段',['山行','夜雨','江上']),tabs('署名字段',['缺失','甲署名','乙署名'])],(k,v)=>{
      const art=paperDesk()+rect(33,21,294,134,paper,9)+rect(21,14,18,147,stone,6)+rect(321,14,18,147,stone,6)+
        txt(96,48,'词牌',red)+txt(191,48,'题目',red)+txt(276,48,'署名',red)+
        txt(96,96,'某词牌',ink,19)+txt(145,95,'·',stone,21)+txt(191,96,['山行','夜雨','江上'][k],ink,19)+
        pill(276,90,57,['待查','甲','乙'][v],v?pine:stone)+line(58,119,302,119,sand)+txt(180,141,'假设题签 · 用于分栏练习',stone,13)+marker(k,2);
      return [art,'词牌不变时，题目可换成“'+['山行','夜雨','江上'][k]+'”。'+(v?'作者信息来自独立的署名栏。':'未提供署名，不能单凭词牌推定作者。')+'要判断时代还须核对作品和版本资料。'];
    },[['换题目',v=>[(v+1)%3]],['换署名',(v,n)=>[v,(n+1)%3]]]);
  activity("history.yixing-observations-and-calendar",'历书日期与实测日期','模拟制历核对。拖动两个日期标记，比较同地同一现象的预测和后来观测。序号仅为演示，未使用《大衍历》的实际观测值。',
    [['历书预计',1,20,10,' 日'],['后来观测',1,20,14,' 日'],tabs('观测地点',['同地','未核对'])],(a,b,l)=>{
      const art=wood()+repeat(2,j=>{
        const t=j?b:a,x=28+16*(t-1),y=68+89*j;
        return txt(24,y-29,j?'实际观测':'历书预计',ice,15,'start')+txt(335,y-29,'第 '+t+' 日',gold,15,'end')+
          line(28,y,332,y,paper,2)+repeat(20,k=>line(28+k*16,y,28+k*16,y+(k%5?5:11),ice,1.5))+grip(x,y,j);
      })+txt(180,202,l?'地点待核':'同地点 · 同一观测项目',paper,13);
      return [art,l?'地点条件尚未核对，暂不据此判断推算是否准确。':
        (a===b?'这一条预测与观察相符。':'观测日期比预计'+(b>a?'晚':'早')+Math.abs(b-a)+' 天。')+'一行等制历时，观测、推算与编入历书各有作用。单次吻合不足以评价全部推算。'];
    },[['对齐日期',a=>[a,a,0]],['改变地点',()=>[,,1]],['另取一次',()=>[15,12,0]]],(i,x)=>1+(x-28)/16);

  // Local, explicitly hypothetical transfers for inquiries that do not have
  // a standalone primary-source reading in the course.
  activity('@migration','迁出与迁入的两本账','模拟两个聚落互相迁移。假设同期没有出生死亡或区外迁徙，观察两地人口的净变化与总流动。',
    [['甲迁往乙',0,40,25,' 人'],['乙迁往甲',0,40,15,' 人']],(a,b)=>{
      const art=terrain()+icon('people',55,81)+icon('people',305,81)+
        arrow(93,59,267,59,blue)+arrow(267,103,93,103,red)+
        txt(180,44,a+' 人',blue)+txt(180,126,b+' 人',red)+
        grip(105+3.75*a,59,0)+grip(255-3.75*b,103,1)+
        pill(73,153,110,'甲 '+(100-a+b)+' 人')+pill(287,153,110,'乙 '+(100+a-b)+' 人')+
        txt(180,197,'期初各 100 人 · 两地合计 200 人');
      return [art,'迁徙共 '+(a+b)+' 人次。甲地人口净变化 '+(b-a)+' 人。'+
        (a===b?'两地人口数相同也可能发生流动。':'一地的净迁出对应另一地的净迁入。')+'判断动因还要查迁徙者的处境及政策记录。'];
    },[['净变化为零',()=>[20,20]],['单向迁移',()=>[30,0]],['对调方向',(a,b)=>[b,a]]],(i,x)=>i?(255-x)/3.75:(x-105)/3.75);
  activity('@entry','追踪选拔名册','模拟两组符合申请条件的人，各 100 人。变更报名与录取记录，检验只凭录取人数能否判断选拔机会。',
    [['甲组报名',20,100,80,' 人',5],['甲组录取',1,20,12,' 人']],(n,m)=>{
      const art=paperDesk()+repeat(2,j=>{
        const x=25+j*169,u=j?40:n,v=j?8:m;
        return txt(x+69,26,j?'乙组 · 100 人':'甲组 · 100 人')+
          repeat(100,i=>rect(x+13.5*(i%10),35+11*Math.floor(i/10),10,8,i<v?red:i<u?pine:'#c7bca7',2))+
          txt(x+66,166,'报名 '+u+' · 录取 '+v);
      })+marker((n-20)/80,1);
      return [art,'红色为录取，绿色为报名未录取。按报名人数计算，甲录取率 '+round(m/n*100)+'%，乙 20%。同一组数据换成按全组人数计算，甲为 '+m+'%，乙为 8%。要确认任职还需授官记录。'];
    },[['同样录取人数',()=>[80,8]],['同样录取比例',()=>[70,14]],['相同报名人数',()=>[40,12]]]);
  activity('@factory','工厂与作坊的生产记录','模拟生产同种产品。作坊日均完成 60 件，耗用 30 人时。拖动工厂日产量和人时记录，比较总量与单位劳动产出。',
    [['日产品数',20,200,120,' 件',10],['用工总量',10,100,80,' 人时',5]],(n,h)=>{
      const art=wood()+icon('forge',66,68,1.36)+txt(68,130,'模拟工厂',ice)+
        repeat(2,j=>{
          const val=j?h:n/2,y=42+j*72,x=135+1.94*val;
          return txt(135,y-14,j?'总工时':'产量',paper,14,'start')+
            line(135,y+7,329,y+7,'#446562',13)+line(135,y+7,x,y+7,j?mint:clay,13)+grip(x,y+7,j);
        })+pill(180,181,248,'每人时 '+round(n/h)+' 件',paper,ink);
      return [art,'作坊每人时 2 件，工厂每人时约 '+round(n/h)+' 件。工厂的总量'+(n>60?'较大':n===60?'相同':'较小')+'，单位劳动产出'+(n>h*2?'较高':n===h*2?'相同':'较低')+'。解释差异还需查技术和组织情况。'];
    },[['同样总量',()=>[60,50]],['同样效率',()=>[160,80]],['同样工时',()=>[100,30]]],(i,x)=>(x-135)/1.94*(i?1:2));
  cabinet('@promise','约定能否得到履行','假设甲乙约定在某月互换目录。逐一撤下文件，检验承诺与履行分别有哪些证据。此例为模拟档案。',
    [['约定','paper','互换目录','可核对当事方和约定事项。'],
     ['发出','ship','甲方寄件','甲方寄件不等于乙方已经签收。'],
     ['签收','tablet','乙方签收','乙方的签收可用于查收件事项。']],
    ['核对发出及签收项目后，可以判断甲寄乙收，仍缺约定原文。','甲方的发出记录缺失，需核实签收单与约定是否对应。','约定和甲方寄件记录齐备，乙方收到与否还需签收证明。'],
    '核对三份材料的日期和项目，可追踪甲寄乙收。若要认定双方完成互换，还要查乙寄甲收的记录。');

  // Geography reading supplements. The same hypothetical cell is selected
  // in each view. Colours describe that view's legend only.
  const hill=(x,y,s=1)=>group(x,y,path('M-28 14L0-23L28 14Z','#a58a67')+path('M-12-7L0-23L12-7L0-10Z',paper),s);
  const sapling=(x,y,s=1)=>group(x,y,line(0,1,0,-16,stone,4)+dot(-4,-13,6,pine)+dot(5,-14,8,'#739e69')+dot(0,-20,7,pine),s);
  const home=(x,y,s=1)=>group(x,y,rect(-11,-16,22,16,paper)+path('M-15-15L0-26L15-15Z',red)+rect(-4,-11,7,11,blue),s);
  const sun=(x,y)=>dot(x,y,14,gold)+repeat(8,i=>group(x,y,line(0,18,0,22,gold,3),1,i*45));
  const rain=(x,y,count)=>repeat(count,i=>line(x+i*7,y,x+i*7-4,y+11,blue,2.2));
  const cloud=(x,y)=>group(x,y,oval(0,1,29,11,paper)+dot(2,-8,12,paper)+dot(-15,-4,10,paper));
  const mapCatalog={
    '行政区划':[['甲区','甲区','乙区','乙区'],'界线和名称可用于定位行政范围，无法说明各地人口多少。'],
    '人口密度':[['12 人/km²','56 人/km²','30 人/km²','91 人/km²'],'单位面积的人数反映人口疏密，人口总量还要结合面积。'],
    '聚落分布':[['村落','集镇','村落','城市'],'聚落符号说明类型与位置，人口数需要另外查。'],
    '民族分布':[['甲乙散居','多民族聚居','丙丁散居','多民族聚居'],'概括分布有赖图例和统计范围，不能从区域颜色判断个人身份。'],
    '地势高低':[['4200 m','1500 m','800 m','100 m'],'海拔高低可用来对照地形，具体气温须查同期气候资料。'],
    '年降水量':[['300 mm','600 mm','500 mm','1100 mm'],'年降水量可比较水分输入，要判定干湿还应考虑蒸发条件。'],
    '地理位置':[['北部内陆','东北沿海','南部内陆','东南沿海'],'结合指北方向和海陆位置定位，本图只标相对位置。'],
    '气候区':[['甲类气候','乙类气候','丙类气候','乙类气候'],'气候分类主要看热量和水分，不能直接代表经济政策边界。'],
    '旅游区':[['山地游览','滨海游览','乡村游览','滨海游览'],'此处分区依据旅游资源特点，不能直接转用为行政边界。'],
    '产业区':[['林业区','港口区','农耕区','制造区'],'示意经济活动分工，还需数据衡量产出。']
  };
  function thematic(ids,title,names,query){
    activity(ids,title,query+' 保留同一点换图层，观察读数和单位。四格为虚构区域，数值或分类只供选图练习。',
      [tabs('图层',names),tabs('地点',['甲','乙','丙','丁'])],(j,k)=>{
        const [data,reason]=mapCatalog[names[j]],v=data[k];
        const art=rect(0,0,360,216,ice)+repeat(4,i=>{
          const x=14+110*(i%2),y=16+72*Math.floor(i/2),tone=['#f5dda2','#a5c691','#91cdc8','#cdb59a'][[...new Set(data)].indexOf(data[i])];
          return tap(1,i,rect(x,y,107,69,tone,6)+dot(x+18,y+18,12,i===k?ink:paper)+txt(x+18,y+23,'甲乙丙丁'[i],i===k?paper:ink)+txt(x+54,y+51,data[i],ink,13));
        })+northArrow(293,35)+pill(293,88,114,names[j],ink)+txt(293,132,'看'+['甲','乙','丙','丁'][k]+'点')+
          marker(j,names.length-1);
        return [art,'选中'+names[j]+'图，当前地点标为“'+v+'”。'+reason];
      },[['换图保留地点',j=>[(j+1)%names.length]],['同图换地点',(j,k)=>[j,(k+1)%4]]]);
  }
  thematic(["geography.asia-question-map-match","geography.gded8-upper-nature"],'自然区域的三层地图',['地理位置','地势高低','年降水量'],'判断相对方位、地势起伏与降水差异分别需要什么图？');
  thematic(["geography.chapter-map-match","geography.gded8-upper-maps","geography.xiang8-upper-land-and-people"],'先分清疆域和人口问题',['行政区划','人口密度','民族分布'],'检验区域界线、人口疏密与民族分布能否在同一图例下读取。');
  thematic(["geography.gded7-upper-social"],'聚落类型和人口疏密',['聚落分布','人口密度','行政区划'],'先找出聚落类型，再换图查看人口的疏密。');
  thematic(["geography.regionalization-purpose"],'同一地点，不同分区',['气候区','旅游区','产业区'],'为什么换一张图后区名和边界可以改变？');

  activity(["geography.gded7-upper-twomaps","geography.use-a-common-location-and-legend-when-comparing-two-monthly-isotherm-maps"],'一月和七月的同点对读','并排的两幅月平均气温图采用同一组示意观测站，站位固定。拖动左图定位标记，试着锁定右图同站。',
    [tabs('左图站点',['甲','乙','丙','丁'],1),tabs('右图站点',['甲','乙','丙','丁'],1),tabs('联动',['独立','锁定'],1)],(a,b,sync)=>{
      const first=[-12,-2,8,17],last=[19,24,28,29],j=sync?a:b;
      const art=paperDesk()+repeat(2,i=>{
        const k=i?j:a,x=18+i*174,values=i?last:first;
        return txt(x+76,23,i?'七月 · ℃':'一月 · ℃')+repeat(4,h=>{
          const y=34+h*41,v=values[h],color=v<0?'#a8d2e2':v<20?'#d6dea4':'#f4be87';
          return tap(i&&!sync?1:0,h,rect(x,y,149,39,color,4)+txt(x+31,y+24,'甲乙丙丁'[h])+txt(x+84,y+24,v+'℃')+
            (h===k?(i&&sync?dot(x+128,y+19,8,ink):grip(x+128,y+19,i,true)):''));
        });
      });
      return [art,j!==a?'两图选中的站点不同，温度差可能还包含空间差异。锁定同站后再读。':
        '同站 7 月比 1 月高 '+(last[j]-first[a])+'℃。比较两个月还不能确定全年最高与最低月均温，需查看其余月份。'];
    },[['锁定同站',a=>[a,a,1]],['错开站点',a=>[a,(a+1)%4,0]],['换站',a=>[(a+1)%4]]],(i,x,y)=>(y-53)/41);

  activity(["geography.humidity-versus-heat","geography.qinling-two-indicators","geography.xiang8-upper-thermal-belt-location"],'热量和水分的交叉读图','用一月 0℃ 和年降水 800 毫米作参考线，拖动两条刻度，观察是否总落在相同一侧。数据示意，正式分带另查对应区划图。',
    [['一月平均气温',-12,12,3,' ℃'],['全年降水',200,1400,600,' mm',50]],(t,p)=>{
      const x=183+t*11,y=104-(p-800)*.112;
      const art=rect(0,0,360,216,paper)+repeat(4,i=>rect(51+(i%2)*132,36.8+Math.floor(i/2)*67.2,132,67.2,['#b3d9de','#add3ae','#e6d5b2','#edb87c'][i]))+
        line(183,28,183,186,ink,1.3,'4 4')+line(38,104,326,104,ink,1.3,'4 4')+
        txt(183,20,'0℃')+txt(41,110,'800',ink,13,'end')+txt(51,20,'降水量 / mm',ink,12,'start')+
        dot(x,y,8,red,paper,2)+line(x,y,x,192,red,1.6,'3 4')+line(x,y,338,y,red,1.6,'3 4')+
        grip(x,192,0)+grip(338,y,1,'y');
      const side=(n,v)=>n===v?'正处于':n>v?'高于':'低于';
      return [art,'一月均温'+side(t,0)+' 0℃，年降水量'+side(p,800)+' 800 毫米。两条参考线各自描述一个指标。判断作物热量条件还需积温等资料，判干湿需考虑蒸发。'];
    },[['仅升温',()=>[8]],['增雨',t=>[t,1200]],['交点',()=>[0,800]]],(i,x,y)=>i?800+(104-y)/.112:(x-183)/11);

  activity(["geography.gded7-upper-rainmap"],'降水的时空切片','拖动月份探针。点击站点切换资料，区分同站不同月与同月不同站。月降水量均为示例，单位为毫米。',
    [['月份',1,12,7,' 月'],tabs('查看站点',['甲地','乙地'])],(n,k)=>{
      const rainA=[2,5,7,19,31,75,151,133,46,24,8,3],rainB=[42,57,80,124,135,155,110,108,71,65,44,32];
      const v=k?rainB:rainA;
      const art=paperDesk()+repeat(12,i=>tap(0,i+1,rect(22+i*18,153-v[i]*.78,13,v[i]*.78,i+1===n?red:blue,3)+txt(29+i*18,171,i+1,ink,11)))+
        target(1,0,295,55,103,'甲 '+rainA[n-1],k?stone:ink)+target(1,1,295,103,103,'乙 '+rainB[n-1],k?ink:stone)+
        txt(295,153,n+' 月')+line(29,195,227,195,ink,3)+grip(29+(n-1)*18,195,0);
      return [art,(k?'乙':'甲')+'地的示意峰值月为 '+(v.indexOf(Math.max(...v))+1)+' 月。所选月份两地相差 '+Math.abs(rainA[n-1]-rainB[n-1])+' 毫米。前者读时间变化，后者读空间差异。'];
    },[['换地点', (n,k)=>[n,1-k]],['冬季示例',()=>[1]],['夏季示例',()=>[7]]],(i,x)=>1+(x-29)/18);

  activity(["geography.gded7-upper-climate","geography.gded7-upper-local"],'气候证据的时间窗','拖动窗口查看同月气温记录，比较一句经验说法、一年记录与多年统计。30 年序列为教学数据。',
    [['窗口末年',1,30,19,' 年'],tabs('证据',['单年','多年','地方说法'],1)],(n,k)=>{
      const ts=Array.from({length:30},(_,i)=>[16,20,14,18,19,15,17][i%7]+i%3);
      const art=rect(0,0,360,216,ice)+repeat(30,i=>rect(23+i*10.55,155-(ts[i]-10)*10,8,(ts[i]-10)*10,
        i===n-1?red:i<n&&k===1?pine:'#94b7ae',2))+txt(180,24,k===2?'“这个月总是很暖” · 示例':k?'所选年份的同月均温':'单年同月均温')+
        rail((n-1)/29,0);
      return [art,k===2?'地方说法可提示调查方向。核实时要限定地点、月份和“暖”的判断标准。':
        k?'前 '+n+' 年同月平均约 '+round(ts.slice(0,n).reduce((a,b)=>a+b,0)/n)+'℃。'+(n<30?'扩大窗口，观察个别年份的影响。':'多年平均有助描述气候，也应考虑波动。'):
          '第 '+n+' 年该月平均 '+ts[n-1]+'℃，单一年份不能代表当地长期气候。'];
    },[['只读一年',n=>[n,0]],['全期均值',()=>[30,1]],['核对说法',n=>[n,2]]]);

  activity(["geography.china-weather-and-geologic-hazard-cascade-mapping","geography.gded8-upper-exposure","geography.xiang8-upper-slope-channel"],'从坡面滑动到沟谷流动','切换现象，沿坡面和沟谷拖动时间探针。打开公路图层观察两者是否相交。教学情境仅用于识图，无法预测灾害。',
    [tabs('演示阶段',['雨前','降雨','出现移动','靠近低地'],1),tabs('运动特征',['坡面块体','沟谷混流']),tabs('公路图层',['隐藏','显示'],1)],(t,k,r)=>{
      const x=85+t*51,y=75+t*26;
      const art=rect(0,0,360,216,ice)+path('M0 40L75 58L260 154L360 166V216H0Z','#ab956b')+
        path('M0 40L75 58L260 154L360 166','none',pine,7)+
        path('M60 60Q146 82 199 136T360 168','none',blue,9)+
        (r?path('M0 166Q123 134 197 149T360 145','none',paper,12)+path('M0 166Q123 134 197 149T360 145','none',ink,6,'7 5'):'')+
        (t?cloud(108,22)+rain(75,35,9)+rain(103,50,6):sun(115,24))+
        (t<2?'':k?path('M71 66L'+x+' '+y,'none',stone,17)+repeat(10,i=>dot(90+i*(x-90)/10,71+i*(y-71)/10,i%3+2,dark)):
          group(x,y-10,path('M-36-12L-20-19H25L33 10H-25Z',clay,red,2)+sapling(5,-15,.7),1,26))+
        pill(278,27,140,['雨前','降雨','出现移动','靠近低地'][t])+marker(t,3);
      return [art,(t<2?'观察降雨与地形，单凭下雨无法确认发生了哪种灾害。':k?'沿沟谷运动的水、泥、石混合体是辨认泥石流的线索。':'较完整的土石体沿坡向下滑动，是辨认滑坡的线索。')+(r?'示意公路与运动区接近，交通受阻仍要查受损和通行记录。':'打开公路线，检查受影响的位置。')];
    },[['坡面块体',()=>[3,0,1]],['沟谷混流',()=>[3,1,1]],['开关公路',(t,k,v)=>[t,k,1-v]]]);

  activity(["geography.forest-and-river","geography.gded8-upper-slopes"],'坡面和河谷各有什么用途','移动剖面探针，从高处的坡林走到河谷，看地形、地块与治理记录是否对齐。地块均为示意。',
    [tabs('剖面位置',['坡林','缓坡','低地','河道']),tabs('场景',['用地','治理'])],(k,m)=>{
      const alt=[53,104,141,160],xs=[47,135,223,311];
      const art=rect(0,0,360,216,ice)+path('M0 33L69 60L160 124L207 141H260Q310 186 360 130V216H0Z',sand)+
        repeat(5,i=>sapling(18+i*14,40+i*6,.86))+
        repeat(4,i=>line(94+i*16,76+i*11,121+i*16,77+i*11,pine,7))+
        repeat(4,i=>line(198+i*14,142,208+i*14,128,pine,3))+
        path('M271 149Q309 180 345 149Z',blue)+
        (m?line(261,139,281,156,stone,8)+line(339,154,356,134,stone,8):'')+
        pill(263,26,168,(m?['固土植被','坡面减流','低地田块','河岸防护']:['林地','坡地茶园','平坦农田','谷底河道'])[k])+
        line(xs[k],alt[k],xs[k],191,ink,1.5,'3 4')+dot(xs[k],alt[k],7,gold,ink,2)+
        line(47,191,311,191,pine,4)+grip(xs[k],191);
      return [art,['林木覆盖可帮助保护坡面土壤。','坡地耕作要注意坡度与水土保持。','低地较平坦，田块利用还要核对排水条件。','河岸治理直接作用于河道两侧。'][k]+(m?'区分坡面减少泥沙来源和河道治理，措施不能互相替代。':'图中只是一种组合，实际利用还受气候和市场等影响。')];
    },[['换一处',k=>[(k+1)%4]],['对照治理',(k,m)=>[k,1-m]]],(i,x)=>(x-47)/88);

  activity(["geography.gded7-upper-slope","geography.northeast-black-soil-cover-erosion-and-yield-evidence"],'给保护措施找一块对照地','甲地与乙地面积、土壤类型和观测时段相同。改变乙地坡度和雨量，看能否比较覆盖方式的影响。图为模拟记录。',
    [['乙地坡角',5,25,20,'°',5],['乙地雨量',10,50,20,' mm',10],tabs('乙地措施',['无覆盖','秸秆覆盖'],1)],(a,b,c)=>{
      const art=rect(0,0,360,216,ice)+repeat(2,j=>{
        const slope=j?a:10,d=j?b:20,x=17+j*177;
        return cloud(x+71,32)+rain(x+45,44,d/5)+
          group(x+8,84,rect(0,0,137,22,'#705039',4)+(j&&c?repeat(12,i=>line(5+i*11,0,14+i*11,-4,gold,4)):''),1,slope)+
          txt(x+74,168,(j?'乙':'甲')+' · '+slope+'° / '+d+' mm');
      })+marker(a-5,20);
      const missing=[a!==10?'坡度':'',b!==20?'雨量':''].filter(Boolean);
      return [art,missing.length?'尚未配齐'+missing.join('和')+'。两处地块的流失差异可能受这些条件影响。':c?'在列明的条件下，只改变覆盖方式。还需比较相同时长内实际收集的泥沙，并重复观察。':'两块地都没有覆盖，缺少要比较的措施差异。'];
    },[['只改覆盖',()=>[10,20,1]],['雨量不同',()=>[10,40,1]],['相同条件',()=>[10,20,0]]]);
  activity(["geography.read-terrace-bench-and-riser-against-the-original-slope"],'对齐原坡面与梯田','拖动分隔线看剖面改造。虚线为原坡，绿色是田面，短凸起为田埂。示意图未表示实际挖填方量。',
    [['显示梯田',0,100,66,'%'],['级数',3,7,4,' 级']],(q,n)=>{
      const x=24+q*3.12,d=300/n,h=114/n;
      const art=rect(0,0,360,216,ice)+path('M0 38H30L330 152H360V216H0Z',sand)+
        '<svg width="'+x+'" height="172" overflow="hidden">'+repeat(n,i=>{
          const u=30+i*d,y=38+(i+.5)*h;
          return rect(u,10,d,y-10,ice)+rect(u,y,d,170-y,'#c19062')+line(u,y,u+d,y,pine,4)+
            line(u+d,y-7,u+d,y+h*.5,stone,5);
        })+'</svg>'+line(30,38,330,152,red,2,'5 3')+line(x,12,x,175,ink,2)+grip(x,88)+
        txt(180,197,'原坡面虚线 · '+n+' 级设计');
      return [art,'田面相对平缓，田埂有助于拦蓄水分。与原坡比较可解释保水保土的原因，减少了多少土壤流失还需实测数据。'];
    },[['原坡',()=>[0]],['看完整梯田',()=>[100]],['增加级数',()=>[100,7]]]);

  activity(["geography.gded8-upper-road","geography.xiang8-upper-national-terrain-colours"],'公路沿线的分层设色','西部高地与东部低地的抽象剖面。沿路移动测杆，比较局部起伏和总体高低。阈值与海拔为教学数据。',
    [['自西向东',1,8,3,' 站'],tabs('读数方式',['分层颜色','显示高度'])],(k,f)=>{
      const h=[3850,4200,3700,1600,2100,830,110,40],x=i=>31+42*i,y=i=>154-h[i]/36;
      const labels=['不足 500','500 至不足 2000','2000 及以上'],colors=[mint,sand,clay],band=n=>n<500?0:n<2000?1:2;
      const art=rect(0,0,360,216,ice)+repeat(8,i=>tap(0,i+1,rect(x(i)-20,y(i),40,160-y(i),colors[band(h[i])],3)+dot(x(i),y(i),5,ink)))+
        path('M31 '+y(0)+repeat(7,i=>'L'+x(i+1)+' '+y(i+1)),'none',ink,2)+
        pill(237,23,211,(f?h[k-1]:labels[band(h[k-1])])+' 米')+
        line(x(k-1),y(k-1),x(k-1),190,red,2,'4 4')+grip(x(k-1),189)+txt(28,179,'西',ink,12)+txt(329,179,'东',ink,12);
      return [art,'本站对应'+labels[band(h[k-1])]+' 米这一层。'+(f?'西端 '+h[0]+' 米，东端 '+h.at(-1)+' 米。中途有上升段，总体由西向东降低。':'只看颜色可以判断高度区间，无法读取精确标高。')];
    },[['向东',k=>[k%8+1]],['局部上坡',()=>[5,1]],['切换读数',(k,v)=>[k,1-v]]],(i,x)=>1+(x-31)/42);
  activity(["geography.gded7-upper-silk","geography.gded7-upper-symbols","geography.trace-a-cascade-along-a-river-instead-of-by-map-proximity"],'沿河道追踪上下游','按水流方向逐点切换，再换符号层。粗线表示干流、细线为支流，三角形与数字标示山峰。示意图不按实际里程绘制。',
    [tabs('观察点',['上游甲','汇入处乙','下游丙']),tabs('图层',['干支流','梯级站点','山峰标高'])],(k,m)=>{
      const pts=[[45,57],[176,116],[304,155]];
      const art=terrain()+path('M12 28L45 57L93 46L120 107L176 116L200 74L251 130L304 155L360 165','none',blue,7)+
        path('M268 20L176 116M95 163L176 116','none',blue,2.5)+arrow(124,105,154,110,paper)+
        arrow(262,135,294,150,paper)+
        (m===2?hill(210,36,.7)+txt(210,65,'1460 m'):northArrow(322,31))+
        pts.map(([x,y],i)=>tap(0,i,dot(x,y,14,k===i?gold:paper,ink,2)+txt(x,y+5,'甲乙丙'[i])+
          (m===1?rect(x-13,y+17,26,6,stone,2):''))).join('')+marker(k,2);
      return [art,['先读图例。支流在乙处汇入干流，线宽仅表示类别，不能直接当作水量。','顺流通过甲、乙、丙三个站点，图面点距不能用来推算实际河长。','1460 米标注山峰海拔，河道线与站点都不采用这一高度值。'][m]];
    },[['顺流而下',k=>[(k+1)%3]],['换图层',(k,m)=>[k,(m+1)%3]]]);

  activity(["geography.gded7-upper-green","geography.record-plant-count-and-patch-area-as-different-survey-measures"],'校园绿地图','切换两个调查区，改变乔木数量和草坪面积，保留单位与调查地点。每块浅绿色方格表示 10 平方米。',
    [['甲区乔木',0,8,4,' 株'],['甲区草坪',0,80,50,' m²',10],tabs('观察范围',['甲区','乙区','全校'])],(a,b,k)=>{
      const art=paperDesk()+repeat(2,j=>{
        const x=16+j*172,n=j?6:a,m=j?30:b;
        return tap(2,j,rect(x,14,155,151,k===2||k===j?paper:'#dad7c9',10)+txt(x+78,35,j?'乙区':'甲区')+
          repeat(8,i=>rect(x+8+35*(i%4),45+27*Math.floor(i/4),33,25,i<m/10?mint:faint,3))+
          repeat(n,i=>sapling(x+17+i*17,138,.77)));
      })+rail(k/2,2);
      return [art,['甲区','乙区','全校'][k]+'有乔木 '+[a,6,a+6][k]+' 株、草坪 '+[b,30,b+30][k]+' 平方米。汇总要按地块去重，株数与面积分栏计算。'];
    },[['全校汇总',()=>[,,2]],['甲区',()=>[,,0]],['乙区',()=>[,,1]]]);

  activity(["geography.choose-city-pairs-to-assess-one-climate-factor-with-remaining-differences-noted"],'控制城市比较条件','甲城在北纬 30°、海拔 500 米，距海 60 千米。改变乙城三项条件，尽量只让海拔不同。城市参数均为示例。',
    [['乙城纬度',10,50,40,'°N',5],['乙城海拔',0,2000,1200,' m',100],['乙城距海',10,100,60,' km',10]],(a,h,d)=>{
      const x=320-d*2.7,y=153-h*.055;
      const art=rect(0,0,360,216,ice)+rect(308,148,52,68,blue)+
        path('M0 120L'+x+' '+y+'L308 148V216H0Z',mint)+home(x,y)+grip(x,y+5,1,true)+
        line(x,173,320,173,ink,2,'5 4')+grip(x,173,2)+
        txt(245,26,'甲 30°N · 乙 '+a+'°N')+txt(249,51,'乙距海 '+d+' km')+
        txt(180,202,'乙地示意剖面 · 海拔 '+h+' m');
      const mismatch=[a!==30?'纬度':'',d!==60?'距海远近':''].filter(Boolean);
      return [art,mismatch.length?'除了海拔，还要检查'+mismatch.join('和')+'。这些因素都会影响气温。':h===500?'三项条件都相同，缺少需要比较的海拔差异。':'列出的条件只剩海拔不同。要比较气温还要核对观测季节、坡向和下垫面等条件。'];
    },[['只差海拔',()=>[30,1600,60]],['多个差异',()=>[40,1500,90]],['全部相同',()=>[30,500,60]]],(i,x,y)=>i===1?(153-y)/.055:(320-x)/2.7);

  activity(["geography.pair-map-information-with-an-on-site-observation","geography.waste-interviews","geography.china-local-environment-survey-sampling-and-action-evidence"],'地图位置与现场调查','拖动地图探针切换三个虚构调查点。选择记录层，对比点位、访谈和同一时段的现场计数。计数为模拟资料。',
    [tabs('调查点',['甲','乙','丙']),tabs('证据层',['点位','访谈','现场记录'])],(k,m)=>{
      const notes=['常排队','少人用','比较忙'],counts=[18,11,26];
      const art=terrain()+path('M-5 125L83 99L172 124L278 77L365 92','none',paper,15)+
        path('M-5 125L83 99L172 124L278 77L365 92','none',stone,2,'5 6')+northArrow(328,29)+
        repeat(3,i=>{
          const x=[83,172,278][i],y=[99,124,77][i];
          return tap(0,i,rect(x-14,y-14,28,28,i===k?gold:pine,5)+txt(x,y+5,'甲乙丙'[i],i===k?ink:paper)+
            pill(x,y-39,84,m===2?counts[i]+' 人次':m===1?notes[i]:'投放点',i===k?ink:blue));
        })+marker(k,2);
      return [art,['点位图能标示投放设施在哪里，使用频率要另查。','该点访谈概括为“'+notes[k]+'”，还需明确受访者与所说的时段。','观察期内记录 '+counts[k]+' 人次。这一时段的计数可以与访谈对照，不能直接代表全天。'][m]];
    },[['换资料层',(k,m)=>[k,(m+1)%3]],['看下一个点',k=>[(k+1)%3]],['固定时段',k=>[k,2]]]);

  activity(["geography.tongzhou-service-shift"],'办事地点搬迁后谁更近','居民点沿一条直路分布。拖动新服务点，比较两处居民原来与现在的单程路程。仅模拟服务点变化，未绘真实道路。',
    [['新址距西端',0,30,22,' km'],tabs('居民点',['甲','乙'])],(p,k)=>{
      const old=9,d=k?26:4,now=Math.abs(d-p),prior=Math.abs(d-old),x=30+p*10;
      const art=terrain()+line(30,112,330,112,ink,10)+
        repeat(2,i=>tap(1,i,home(i?290:70,94,1.2)+pill(i?290:70,45,88,i?'乙居民点':'甲居民点',i===k?ink:pine)))+
        line(120,112,120,136,red,4)+txt(120,155,'原址')+
        line(30+d*10,110,x,110,gold,5)+grip(x,110)+pill(180,191,250,'原 '+prior+' km · 现 '+now+' km');
      return [art,'对'+'甲乙'[k]+'点居民，单程'+(now===prior?'路程不变':now<prior?'缩短 '+(prior-now)+' 千米':'增加 '+(now-prior)+' 千米')+'。固定新址切换居民点，检查改变是否对所有人相同。'];
    },[['换居民点',(p,k)=>[p,1-k]],['向东调整',()=>[24]],['原址',()=>[9]]],(i,x)=>(x-30)/10);

  activity(["geography.switch-between-land-use-composition-and-location-maps-by-question","geography.regional-evidence-reclamation-turn","geography.gded7-upper-transform"],'土地构成和位置叠读','每格代表相同面积。切换两期分布，比较不同用地的格数。试着遮住一列，判断哪些面积占比仍能精确计算。使用虚拟区域。',
    [tabs('调查期',['前期','后期']),tabs('数据覆盖',['完整','右列缺测']),tabs('用地类型',['耕地','建设','林地'])],(t,missing,k)=>{
      const categories=['耕地','建设','林地'],colors=[gold,clay,pine];
      const cells=(t?'2200112021210121':'0000110002210022').split('').map(Number);
      const present=cells.filter((v,i)=>!missing||i%4!==3),n=present.filter(v=>v===k).length;
      const art=paperDesk()+repeat(16,i=>{
        const x=21+(i%4)*36,y=18+Math.floor(i/4)*36,m=missing&&i%4===3;
        return m?rect(x,y,33,33,paper,4)+txt(x+17,y+22,'？'):tap(2,cells[i],rect(x,y,33,33,colors[cells[i]],4)+
          (cells[i]===k?dot(x+16,y+16,6,paper,ink):''));
      })+repeat(3,i=>target(2,i,258,41+i*47,148,categories[i]+' '+present.filter(v=>v===i).length+' 格',i===k?ink:pine))+marker(t,1);
      return [art,categories[k]+'占已知部分 '+n+'/'+present.length+'，约 '+round(n*100/present.length)+'%。'+(missing?'缺测格不能作零值，全区比例尚待补齐。':'格网显示位置。对照前后两期，检查具体地块转换。')];
    },[['切换时期',t=>[1-t]],['换用地类别',(t,m,k)=>[t,m,(k+1)%3]],['模拟缺测',(t,m)=>[t,1-m]]]);

})();
