// Original, self-contained classroom sketches. No artwork, recorded sound,
// notation, historical footage or exercise keys are imported into this studio.
const artsMoreLabs=(()=>{
  const {labs,lab,range:R,choose:C,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,ivory,paper,
    rect,dot,line,path,txt,place,repeat,pill,tap,grip,chip,tree,person}=projectLabKit('arts-more');
  const plum='#504380',iris='#8674c8',mist='#edeafd',lilac='#d9d0ff',berry='#a13a57',blush='#f7b5b2',shell='#fcf9f0',
    slate='#496570',night='#163548',fog='#d5e5e8',forest='#186353',leaf='#70b991',butter='#ffe4a3',clay='#cf7553',clayDark='#8e422e';
  const oval=(x,y,rx,ry,c,s='none',w=1)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+c+'" stroke="'+s+'" stroke-width="'+w+'"/>';
  const warp=(x,y,s,t,art)=>'<g transform="translate('+x+' '+y+') scale('+s+' '+t+')">'+art+'</g>';
  const veil=(opacity,a)=>'<g opacity="'+opacity+'">'+a+'</g>';
  const words=(x,y,t,w=315,c=ink,size=15)=>txt(x,y,t,c,Math.min(size,w/String(t).length));
  const tag=(x,y,t,w=98,bg=paper,c=ink)=>rect(x-w/2,y-14,w,28,bg,9)+words(x,y+5,t,w-8,c);
  const lineArrow=(x,y,u,v,c=plum,w=2)=>line(x,y,u,v,c,w)+place(u,v,path('M0 0L-9 -5V5Z',c),1,Math.atan2(v-y,u-x)*180/Math.PI);
  const track=(i,n,max,x=29,y=177,w=302)=>line(x,y,x+w,y,fog,6)+line(x,y,x+w*n/max,y,plum,6)+grip(x+w*n/max,y,i,w/max);
  const split=(a,b)=>rect(0,0,360,200,fog,0)+rect(6,6,171,188,shell,10)+rect(183,6,171,188,shell,10)+tag(91,26,a,148,mist,plum)+tag(269,26,b,148,mint,forest);
  const board=(c=shell)=>rect(0,0,360,200,c,0);
  const badge=(x,y,r,c)=>dot(x,y,r+3,paper)+dot(x,y,r,c);
  const choice=(labels,k,i,y=176)=>repeat(labels.length,j=>{const w=343/labels.length;return tap(i,j,tag(8.5+(j+.5)*w,y,labels[j],w-6,k===j?plum:paper,k===j?paper:ink))});
  const leafShape=(x,y,angle,s,c=leaf,veins=true)=>place(x,y,path('M0 0Q-19 -25 0 -48Q20 -25 0 0Z',c,forest,1)+
    (veins?path('M0 2V-38M0 -10L-7 -20M0 -10L7 -20M0 -21L-6 -30M0 -21L6 -30','none',forest,1.3):''),s,angle);
  const flower=(x,y,s=1,c=gold)=>place(x,y,repeat(6,i=>place(0,0,oval(0,-12,7,11,c),1,i*60))+dot(0,0,6,berry),s);
  const fish=(x,y,s=1,c=teal,d=orange,dir=1)=>warp(x,y,s*dir,s,path('M-25 0L-52 -21Q-43 0 -52 21Z',d,ink,1.5)+oval(0,0,35,21,c,ink,1.5)+
    path('M8 -19Q-4 0 8 19','none',ink,1.2)+dot(20,-5,5,paper)+dot(21,-5,3,ink)+path('M27 7Q31 10 33 6','none',ink,1.5));
  const star=(x,y,s,c=gold)=>place(x,y,path('M0 -20L6 -7L20 -6L10 4L13 18L0 11L-13 18L-10 4L-20 -6L-6 -7Z',c,ochre,1.2),s);
  const frame=(x,y,w,h,c=paper)=>rect(x+2,y+3,w,h,fog,7)+rect(x,y,w,h,c,7,'#c8cfe0',1);
  const hand=(x,y,s=1,c=gold)=>place(x,y,oval(0,7,20,22,c)+repeat(4,i=>rect(-19+10*i,-31-(i%3)*5,9,35+(i%3)*5,c,4))+place(-21,4,rect(-6,-17,11,32,c,5),1,-39),s);
  const pine=(x,y,s=1)=>place(x,y,rect(-2,-20,4,21,clayDark)+path('M0 -48L-14 -21H-8L-19 -9H19L8 -21H14Z',forest),s);
  const blossom=(x,y,s=1)=>place(x,y,path('M0 0Q-9 -37 4 -71','none',forest,3)+leafShape(0,-15,51,.64)+leafShape(-3,-30,-54,.5)+flower(4,-71,.72),s);
  function add(id,kind,title,prompt,controls,check,view){
    const key='arts.'+id;
    if(labs[key])throw Error('Duplicate arts activity '+id);
    lab(key,title,'art-study-'+kind+'-'+id,prompt,controls,check,view);
  }
  const perType=(bank,schemas)=>{
    for(const [id,kind,title,...args] of bank){
      const limit=args.pop(),[prompt,controls,draw,check='对照观察要点']=schemas[kind](...args);
      add(id,kind,title,'无声示意。'+prompt,controls,check,(state,show)=>{
        const [art,story,answer='']=draw(state,show);
        return [art,story,answer+limit];
      });
    }
  };

  const names=['do','re','mi','fa','sol','la','si'],letters=['C','D','E','F','G','A','B'],pitch=[0,2,4,5,7,9,11,12,14,16,17,19];
  const keys=(highlight,selected,c=teal)=>place(0,15,
    repeat(8,i=>tap(0,i,rect(12+i*42,0,41,102,highlight.includes(pitch[i])?butter:paper,5,ink,1.5)))+
    repeat(7,i=>pitch[i+1]-pitch[i]>1?rect(41+i*42,0,24,61,highlight.includes(pitch[i]+1)?c:night,3):'')+
    repeat(8,i=>words(33+i*42,92,letters[i%7],29,ink))+
    repeat(highlight.length,i=>{
      const p=highlight[i],index=pitch.findIndex(v=>v>=p),black=pitch[index]!==p;
      return dot(33+index*42-(black?21:0),black?48:71,8,i===selected?berry:plum,paper,1.3);
    }));
  const fret=(x,y,w,len,points,c=teal)=>line(x,y,x+w,y,fog,5)+repeat(len,i=>dot(x+i*w/(len-1),y,points.includes(i)?10:6,points.includes(i)?c:paper,ink,1));
  const bands=(x,y,r)=>repeat(4,i=>line(x,y-i*7,x+r,y-i*7,i%2?teal:iris,4));
  const theory=[
    ['move-one-key-for-a-written-sharp-or-flat','keyboard','紧邻黑白键',0,'升高或降低半音只移动到紧邻的一键。两个相邻白键之间如果有黑键，就不能直接跳过。'],
    ['count-semitones-to-distinguish-major-and-minor-seconds','keyboard','白键上的二度',1,'本例只比较相邻音名。相隔一个半音是小二度，相隔两个半音是大二度。'],
    ['test-the-third-above-the-tonic-in-two-natural-scales','keyboard','主音到第三级',2,'自然大调的主音与第三级构成大三度，相距四个半音。自然小调为小三度，相距三个半音。'],
    ['find-do-from-a-numbered-score-key-label','keyboard','这一回谁是 do',3,'等号右侧字母给出唱名 do 所在的音。改变调号会改变 do 的位置，不会改变唱名本身。'],
    ['select-a-compact-or-expanded-keyboard-fingering','keyboard','相邻手指的落键间距',4,'从相邻位置移到相隔更宽的位置，可用扩指说明。缩近则相反，实际指法需依教师示范与手型确定。'],
    ['count-interval-degrees-including-both-notes','steps','数音程要包括两端',0,'度数按经过的音名位置计算，起音、止音都算。相同音是同度，方向反过来度数不变。'],
    ['hear-movement-in-melody-by-step-and-leap','steps','级进、跳进与重复',1,'相邻音阶级为级进，跨过中间音阶级为跳进，停在原位表示重复。'],
    ['listen-for-pitch-order','steps','先后两个声音哪一个更高',2,'图上位置越高表示声音越高。响亮不一定高，比较时把强弱和音高分开。'],
    ['stack-diatonic-thirds-from-a-starting-note','harmony','隔一个位置取下一音',0,'从根音出发，向上每次隔一个音名取下一个音。只要根音仍处在最低声部，这一组就保持原位。'],
    ['track-a-triad-through-bass-inversion','harmony','最低音改变后谁是根音',1,'最低音转到高八度后，原有三个音名不变。根音看还原为三度叠置时的起点，不能仅凭当前最低音判断。'],
    ['change-block-chords-to-a-broken-accompaniment','harmony','同一个和弦的两种呈现',2,'同组音同时出现可形成柱式，分开出现可形成分解式。比较时还需实际核对伴奏与主线的配合。'],
    ['recognize-familiar-five-note-major-and-minor-examples','mode','音的集合和停落位置',0,'先按音名去重，再查主音与停落倾向。只凭最后一个音或音数不能给整段定调式。'],
    ['identify-the-tonic-in-a-chinese-five-note-scale','mode','五声中的主音',1,'同一宫系中的五个基本音可以有不同主音。这里预先给定主音，真实听辨需要检查全段的稳定感。'],
    ['compare-modal-cues-before-selecting-music-for-audience','mode','选用调式前的证据',2,'已知调式、速度和力度都可参与表达。说明选曲理由要综合实际可听特点，不能由单个标签决定情绪。'],
    ['compare-middle-and-extreme-vocal-ranges-and-instrument-cues','range','常用音区的重叠',0,'中音声部的常用区间可能和相邻声部重叠。单个位置往往不能独自确定声部。'],
    ['compare-vocal-range-and-timbre-with-reference-samples','range','同一高度能认出声部吗',1,'音区与音色是不同证据。对照有声部标注的多份样例再判断，单凭一处高度不足。'],
    ['choose-a-comfortable-singing-part-during-voice-change','range','把练习放在舒适区域',2,'图为虚构的相对范围，不能用于给人定声部。实际练习应保持舒适，出现不适就停下并告诉老师。'],
    ['ornament-a-tune-while-retaining-its-skeleton','contour','装饰线与主要走向',0,'检查重要位置与收束处是否保留，再比较中间新增的局部变化。抽象线只表达关系。'],
    ['hear-transposition-and-theme-return','contour','整体移高后还像原来吗',1,'整体位置改变时仍可保留轮廓。判断主题再现还要对照节奏、配器与分段，不能只看高度。'],
    ['echo-melody-and-show-it-with-a-line','contour','用线条记相对高低',2,'上行、下行与大致平稳都是可画出的相对变化。线条不规定准确音名，仍要对照课堂示范。'],
    ['modify-a-playable-rhythm-or-melodic-ending','contour','只改收束的位置',3,'保留熟悉的开头，只改结尾再比较收束感。实际操作还要核对乐器音域与演奏条件。'],
    ['distinguish-a-motif-variation-from-a-new-phrase','contour','局部变化还是整个改换',0,'分别指出相同部分和改动位置，再比较它们在整个材料中的作用。'],
    ['link-two-phrases-by-a-shared-ending-or-a-repeated-boundary-note','contour','共用结尾和首尾衔接',4,'换头合尾看两句结尾是否相同，鱼咬尾看前一句结束与下一句开头是否相接，两种关系要分别核查。'],
    ['trace-and-coil-a-continuous-spiral-for-a-snail-shell','spiral','一条连续的卷线','从中心沿线一直走到外缘才是这里要找的连续卷曲。多个封闭圆环需要换线。']
  ];
  perType(theory,{
    keyboard:q=>{
      const starts=q===0?[1,2,3,4,5,6]:q===1?[0,1,2,3,4,5,6]:q===2?[0,1,2,3,4]:q===3?[0,1,2,3,4,5]:[0,1,2,3,4];
      const modes=[['升半音','降半音'],['数半音','看两端'],['自然大调','自然小调'],['找 do','标出上方 re'],['近邻','隔一白键']][q];
      return ['先在键位卡选择参考音，比较紫色起键和红色标记。黑键也占一个相邻位置，图中只显示一个八度。',[C('起键',starts.map(i=>letters[i])),C('比较',modes)],([n,k])=>{
        const i=starts[n],p=pitch[i],dest=[p+(k?-1:1),pitch[i+1],p+(k?3:4),p+(k?2:0),pitch[i+k+1]][q],d=Math.abs(dest-p);
        const summary=[k?'低一键':'高一键',d===1?'小二度':'大二度',k?'小三度':'大三度',k?'上方 re':'do 所在键',k?'手指间距拉大':'相邻白键'][q];
        const pic=keys(p===dest?[p]:[p,dest],p===dest?0:1).replace(/data-tap="0" data-value="(\d+)"/g,(s,v)=>starts.includes(+v)?'data-tap="0" data-value="'+starts.indexOf(+v)+'"':'');
        return [board(night)+pic+tag(180,143,(q===3?'1 = ':'参考 ')+letters[i]+' · '+summary,249,mist)+
          (q===1&&!k?repeat(d+1,j=>dot(180+(j-d/2)*40,177,8,j===0?iris:j===d?blush:gold)):words(180,184,'间隔 '+d+' 个半音',312,paper)),
          '参考键 '+letters[i]+'。'+summary+'，'+(d?'跨 '+d+' 个半音。':'起点与标记重合。')];
      }];
    },
    steps:q=>['选择两个高度，再切换先后。每个台阶代表一个音阶级，台阶间距不表示半音数。',[R('甲位置',1,7,2,'级'),R('乙位置',1,7,5,'级'),C('顺序',['甲先','乙先'])],([a,b,k])=>{
      const start=k?b:a,end=k?a:b,d=Math.abs(end-start),x=i=>37+(i-1)*47,y=i=>154-i*18;
      const result=q===0?(d===0?'同度':d+1+' 度'):q===1?d===0?'重复':d===1?'级进':'跳进':d===0?'一样高':end>start?'后一个更高':'后一个更低';
      return [board()+repeat(7,i=>{const on=i+1>=Math.min(a,b)&&i+1<=Math.max(a,b);return rect(x(i+1)-19,y(i+1),38,157-y(i+1),on?lilac:fog,3)+words(x(i+1),y(i+1)+16,names[i],35,ink,12)})+
        (d?lineArrow(x(start),y(start)-10,x(end),y(end)-10,teal,3):'')+dot(x(start),y(start)-10,6,plum)+tag(180,179,result,185,mint),
        '先在第 '+start+' 级，后在第 '+end+' 级。相差 '+d+' 个级距，'+result+'。'];
    }],
    harmony:q=>['这是孤立和弦的结构示意，不标时值。换一个根音，再看各音的相对位置。',[C('根音',['do','re','mi','fa']),C('处理',q===0?['叠三音','再叠一音']:q===1?['原位','第一转位','第二转位']:['同时出现','分别出现'])],([n,k])=>{
      let data=[n,n+2,n+4];if(q===0&&k)data.push(n+6);
      if(q===1)for(let j=0;j<k;j++)data.push(data.shift()+7);
      const root=names[n],low=names[data[0]%7];
      return [board()+tag(85,30,'根音 '+root,132,mist)+tag(273,30,'最低 '+low,139,mint)+repeat(data.length,j=>{
        const val=data[j],x=q===2&&!k?180:63+j*78,y=163-j*29;
        return rect(x-32,y-13,64,25,val%7===n?plum:teal)+words(x,y+5,(val>=7?'高 ':'')+names[val%7],59,paper,14);
      }), '根音为 '+root+'，当前最低音为 '+low+'。'+(q===2?k?'分开放置表示先后。':'竖直对齐表示同时。':q===1?'已把 '+k+' 个低音移到高八度。':'按三度关系叠了 '+data.length+' 个音。')];
    }],
    mode:q=>['把五个基本位置排成一组，指定一个稳定中心，再比较重复或高八度标记会不会增加音名种类。示例以1为宫。',[C('主音',['宫','商','角','徵','羽']),C('再加入',['无','同名重复','同名高八度'])],([n,k])=>{
      const group=['宫','商','角','徵','羽'],vals=[1,2,3,5,6];
      return [board()+repeat(5,i=>tap(0,i,dot(44+i*68,66,26,n===i?gold:lilac,ink,1)+words(44+i*68,71,group[i],40)+words(44+i*68,116,vals[i],37)))+
        tag(180,164,k?(k===1?'同名':'高八度')+' · '+group[n]+'仍归原类':'选中的主音 · '+group[n],286,mint),
        '本例以'+group[n]+'为主音。共 '+(5+(k?1:0))+' 个标记，去除同名重复后仍有五类。'+(q===2?'选曲时仍需看其他表现要素。':'')];
    }],
    range:q=>['色条为虚构的相对区间，不标真实声部界限。拖动观察线，比较单个位置和一段范围能说明什么。',[R('位置',1,10,5,'格'),C('跨度',['一个位置','上下各一格'])],([n,k])=>{
      const ranges=q===2?[[2,8],[3,7],[4,9]]:[[1,5],[3,8],[6,10]],a=n-k,b=n+k,names=q===2?['示例甲','示例乙','示例丙']:['较低','中间','较高'];
      const hits=names.filter((_,i)=>ranges[i][0]<=a&&ranges[i][1]>=b);
      return [board()+repeat(3,i=>tag(43,39+i*49,names[i],74)+rect(87+(ranges[i][0]-1)*25,24+i*49,(ranges[i][1]-ranges[i][0]+1)*25,30,[lilac,mint,butter][i]))+
        rect(89+(a-1)*25,12,(1+2*k)*25-4,140,'none',5,berry,2)+track(0,n-1,9,100,176,225),
        '观察 '+a+' 到 '+b+' 格。'+(hits.length?'完全覆盖这一段的色条有 '+hits.join('、')+'。':'没有色条完整覆盖。')];
    }],
    contour:q=>['两条线只描述相对形状，不表示具体音符和时值。拖动幅度或换观察方式，对比起点、转折与末端。',[R('变化',0,4,2,'格'),C('方式',q===4?['同尾','首尾相接']:['保留参照','只看变化'])],([n,k])=>{
      const sep=q===4,upper='M28 60Q104 12 166 53Q228 94 332 46';
      const lower=sep?k?'M28 46Q90 '+(59+n*13)+' 175 145T332 130':'M28 149Q97 '+(169-11*n)+' 166 53Q228 94 332 46':
       q===1?'M28 60Q104 12 166 53Q228 94 332 46':q===2?'M28 134Q168 '+(148-26*n)+' 332 '+(141-16*n):q===3?'M28 60Q104 12 166 53Q228 94 332 '+(46+n*21):
       'M28 60Q104 12 166 53Q186 '+(57+n*16)+' 212 71Q285 86 332 46';
      return [board()+((!k||sep)?path(upper,'none',iris,5):'')+place(0,q===1?66-n*15:0,path(lower,'none',teal,3))+
        tag(178,134,sep?k?'前尾与后首同高':'末段重合':q===1?'保持弯曲关系':'变化幅度 '+n,192,mist)+track(0,n,4),
        (sep?k?'前条的末端与后条的起点相同。':'两条的末段重合。':k?'只显示绿色变化线。':'紫色是参照，绿色是试改。')+'当前变化量 '+n+' 格。'];
    }],
    spiral:()=>['调整盘绕圈数，对比一条线绕开和分开画圆。手指从中心附近沿线向外试走。',[R('圈数',1,5,3,'圈'),C('画法',['连续盘绕','分开圆环'])],([n,k])=>{
      const at=i=>{const t=i/(n*52),a=t*n*2*Math.PI,r=4+65*t;return [180+r*Math.cos(a),80+r*Math.sin(a)]};
      return [board()+(k?repeat(n,i=>dot(180,80,(i+1)*67/n,'none',plum,3)):repeat(n*52,i=>line(...at(i),...at(i+1),teal,3))+dot(...at(0),5,berry)+dot(...at(n*52),5,orange))+track(0,n-1,4),
        '当前 '+n+' 圈。'+(k?'每圈首尾闭合，不能沿同一笔从内圈走到外圈。':'从内端到外端保持一条连续的线。')];
    }]
  });

  // These are isolated parameter comparisons, with no playback, song data,
  // quoted phrases or pitch-and-time sequence. A block is a cue or duration.
  const timing=[
    ['listen-for-strength','dynamics','强弱只改一个条件',0,'这里约定柱高代表强弱，绝不代表音高。把音高、时长和间隔固定才能单独比较力度。'],
    ['listen-for-tempo','dynamics','声音隔多久再出现',1,'同一时间刻度下，相邻事件的间隔越短，连续动作越快。标记较大不代表速度较快。'],
    ['notice-and-imitate-everyday-sound','dynamics','把一阵雨的特点画下来',1,'先找实际观察中的间隔和强弱，再挑一个特点模仿，不能只凭题目名称猜声音。'],
    ['compare-dynamic-changes-with-tempo-held-steady','dynamics','间隔不变，力度渐变',2,'固定拍点时可以逐渐加强或减弱。不要因为强弱发生变化就认定速度也改变。'],
    ['show-an-audible-change-through-a-change-in-visual-marks','dynamics','给变化选一种图例',0,'大小、长度或间距可以约定不同含义。先交代图例，同伴才能回指变化处。'],
    ['model-a-real-sound-scene-with-documented-structure','dynamics','声景中的疏密',1,'创作时可提取真实环境声的间距、长短、强弱特征。标明哪些来自观察，哪些是改动。'],
    ['measure-a-repeated-everyday-sound-pattern','dynamics','脚步从远处走近',2,'选择一条可听规律，保持其余条件。实际模仿后还要让同伴听辨是否保留所选特点。'],
    ['hear-beats-grouped-in-twos-and-threes','group','每组几个拍点',0,'重拍按固定间隔返回可以提示拍子分组。要连续观察几组，不能只凭某一个较强的声音。'],
    ['group-six-eighth-notes-into-two-conducting-beats','group','六个小拍里的两个大动作',1,'较快的八六拍可按三小拍一组来挥两大拍。两个大动作不表示小拍间隔变长。'],
    ['read-conducting-meter-and-alternate-notation-before-singing','group','看分组找入口',0,'拍号给出分组，指挥还会给准备和进入提示。第一个声音未必落在第一强拍。'],
    ['follow-a-changing-meter-with-a-common-pulse','group','分组改变，拍点还在吗',2,'先数稳定的拍点，在分组改变时重新定位每组起点，比较前后每组包含几拍。'],
    ['stay-with-a-common-meter-while-rhythm-varies','pulse','一条时间线上两种安排',0,'拍点可以保持稳定，具体的动作或休止能有不同安排。两行同一竖列表示同一时点。'],
    ['percussion-layer-and-drum-syllable','pulse','口令和轻击如何配合',1,'先把口令的落点在共同拍上读清，再对齐伴奏和结束提示，实际排练时注意不要盖住歌声。'],
    ['read-beat-symbols-and-rests','pulse','空格是不是不占时间',2,'休止格没有击打动作，却仍要等待相同的时长。不能把后面的动作提前补上来。'],
    ['read-solfege-and-layered-beats-from-a-short-score','pulse','上下两行何时相遇',0,'用同一时间格对齐两行，逐格辨认谁进入、谁等候。这里不提供音名，对照原谱时还要另看调号。'],
    ['map-improvised-movement-and-sound-to-a-graphic-score','pulse','声势问答的图形记录',1,'约定每个符号对应哪个动作，给停顿留下完整格子，再让另一组按记录复现。'],
    ['hear-and-align-offbeat-accents-in-two-lines','pulse','拍点正中与两拍之间',3,'拍间标记可以落在稳定拍点之间。要看其他声部的共同拍点，不能把重音位置直接当作新的一拍。'],
    ['read-dotted-durations-against-common-pulse','length','附点增加多少',0,'附点增加原时值的一半。若原来占两格，增加一格。比较时始终使用同一种格子。'],
    ['scale-note-durations-with-a-fixed-pulse','length','一起放大或缩短',1,'把所有时值同时放大或缩短，原先的长短比例仍可保持，作为参照的拍点速度不必改变。'],
    ['compare-sound-duration-and-performing-sources','length','不同声源的持续时间',2,'声音长短、音高和发声来源是不同线索。持续时间不同不等于声源必然不同。'],
    ['compare-long-and-short-song-phrasing-against-the-beat','length','每字的铺展与句子长短',2,'比较蒙古族长调和短调还要合看行腔舒展程度、字音密度和节拍伸缩。总时长不能单独决定体裁。'],
    ['distinguish-stylized-and-dialect-speech-in-opera','length','念白的伸展与停顿',2,'韵白和方言白要结合实际字音、语调、节奏和剧种语境。相同长度也可能有不同念法。'],
    ['music-director-start-stop-agreement','cue','预备和开始分开看',0,'准备动作提示即将开始，不等于已经发声。共同结束也需看同一个收束提示。'],
    ['record-and-align-sound-with-a-visible-action-in-a-basic-edit','cue','动作和录制标记的偏差',1,'核对同一事件的动作和声音时点，先检查原始素材是否清楚，再调整相对位置。'],
    ['build-a-dance-combination-that-serves-one-scene','cue','歌舞剧动作怎样接入',2,'动作需回应角色目的。先确定情境转折点，再选择进入、移动与定格的位置。'],
    ['run-a-role-with-stage-design-and-deliberate-cueing','cue','灯光和动作同一提示',3,'舞美、配乐和动作需要统一的提示表。每一项还应注明执行人和备用方案。'],
    ['coordinate-stage-cues-and-evaluate-a-rehearsed-change','cue','谁先接到舞台指令',3,'在同一场次记录触发时点、执行岗位和结果。复排时检查提示与执行之间的实际延迟。'],
    ['hold-a-singing-part-through-multiple-entries','cue','先等提示再入声部',0,'进入不同声部前先保持自己的等待时间，既看指挥也听相邻声部。'],
    ['sight-read-ensemble-score-and-coordinate-entries','cue','合奏时找到同一列',0,'把各声部相同小节中的位置对齐，先找共同提示，再找自己的入口和休止。'],
    ['improvise-rhythm-and-chords-against-an-expressive-cue','cue','关键事件的即兴回应',2,'即兴变化可以发生在共同边界以内。先约好开始、结束与主要事件的时点，再尝试不同回应。'],
    ['compose-a-short-sound-for-a-story-transition','cue','故事中什么时候出现转折',1,'先用动作标出情节转折，再对照提示出现的时点，让观众判断是否感受到变化。'],
    ['identify-solo-unison-round-and-ensemble','ensemble','人数和声部数相同吗',0,'多人同时唱同一旋律可以是齐唱。分辨合唱等形式，还需判断是否有不同声部与怎样配合。'],
    ['judge-an-orchestral-arrangement-from-part-roles','ensemble','谁是主线谁在配合',1,'主奏和伴奏按功能区分。主次关系不由人数决定，需结合音响中的材料与作用。'],
    ['separate-round-entry-from-parallel-vocal-parts','ensemble','同一材料错开进入',2,'轮唱式进入需要同一材料在不同时间加入，形成重叠。不同材料同时配合与轮唱式进入有别。'],
    ['keep-a-shared-pulse-in-a-simple-ensemble','ensemble','进入不同，结束一致',2,'各人守住自己的入口与休止，还要跟随共同拍点。不能让一个声部的开头替代所有人的提示。'],
    ['audit-arrival-and-function-of-lead-and-backing-timbres','ensemble','主奏和伴奏的入口',1,'先标记谁承担主要材料，再查各自开始和结束。先进入者并不必然就是主奏。'],
    ['separate-homophonic-and-polyphonic-texture-by-line-independence','ensemble','旋律线的独立程度',3,'主调织体常有鲜明主线与陪衬，复调织体中各条线可有较强独立性。实际需要核查材料本身。'],
    ['design-a-repeatable-instrument-variation-for-an-ensemble','ensemble','为主奏和配合做记录',1,'记录角色、相同材料再次进入的位置和共同结束时点，让另一组据此复核。'],
    ['answer-a-rhythm-on-a-classroom-instrument','ensemble','问句和答句是否接上',2,'先记录第一组何时停，再检查第二组的开头。留出停顿或有意重叠都需按设计说明。'],
    ['listen-for-theme-return-in-three-simple-forms','form','主题回来多少次',0,'二段、三段与回旋可用各段材料的相同与不同来初步区分。分段还要回到完整听赏记录。'],
    ['organize-a-theme-project-in-a-small-musical-form','form','把 A 材料安排回来',1,'保留一项可辨特征帮助听者认出返回。不同部分要形成可听对照，不能只靠字母标记。'],
    ['develop-a-short-motif-by-controlled-repetition-and-change','form','返回时改变多少',1,'复现可以带局部变化。先说清哪一项保留，再说明改动怎样回应表达目的。'],
    ['shape-a-four-phrase-period-by-opening-continuation-contrast-and-close','form','起承转合的联系',2,'提出、承接、转折与收束各有作用。检查句间联系，不能只按数量给四句机械命名。'],
    ['build-a-closed-instrumental-form-and-peer-review','form','开始、对比与收束',1,'用段落关系组织编奏。实际演奏还要记录进入、技术处理和停住的时点。'],
    ['revise-a-multi-scene-music-piece-against-agreed-criteria','form','三幕场景的听辨反馈',3,'请同伴按同一标准区分各场景。若没有听出从热闹到收束，先只改一个可辨线索再测试。'],
    ['improvise-accompaniment-while-keeping-words-and-movement-clear','balance','朗诵与伴奏怎样让位',0,'伴奏应服务朗诵或歌舞。强弱对比只是一个线索，实际清晰度还要通过同场试听检验。'],
    ['rehearse-multiple-instrument-parts-with-musical-balance','balance','同一段排练如何比较',1,'在同一位置和速度下调节一个声部，再听层次和音色是否更清楚，保留比较记录。'],
    ['connect-a-backing-pattern-or-chord-with-words-and-movement','balance','关键字要留出空间',0,'固定背景可以保持连续。遇到重要字句时调轻或留出空隙，再检查伴奏层是否完整收束。'],
    ['read-meter-tempo-and-expression-marks-before-singing','balance','较快是否一定要强',2,'快慢、强弱与表情是不同参数，较快而轻或较慢而强都可以成立。拍号还要另看。']
  ];
  perType(timing,{
    dynamics:q=>['每柱代表一次事件。柱高表示相对力度，间距表示时间间隔。调节一项，看看另一项是否保持不变。',[R('间距',1,5,q===1?2:4,'格'),C('力度',['保持轻','保持强','渐强','渐弱'],q===2?2:0)],([n,k])=>{
      const step=28+6*n;
      return [board(mist)+tag(180,24,'间距看快慢 · 柱高看力度',271,paper)+line(19,146,341,146,slate,2)+repeat(6,i=>{
        const x=180+(i-2.5)*step,h=[23,82,20+12*i,80-12*i][k];return rect(x-9,146-h,18,h,i===0?iris:teal,5)+dot(x,146-h,5,paper);
      })+track(0,n-1,4),'六次事件等间距，间距为 '+n+' 格。'+['力度始终较轻。','力度始终较强。','力度逐次加强。','力度逐次减弱。'][k]];
    }],
    group:q=>['沿六个等距小格移动。头部深色表示每一组开头，比较分组变化后哪些位置会改变。',[R('位置',1,6,4,'格'),C('分组',['2＋2＋2','3＋3','3＋2＋1'],q)],([n,k])=>{
      const parts=[[2,2,2],[3,3],[3,2,1]][k],starts=parts.map((_,i)=>1+parts.slice(0,i).reduce((a,b)=>a+b,0)),group=starts.filter(s=>s<=n).length;
      return [board()+parts.map((len,i)=>{
        const x=18+(starts[i]-1)*54;return rect(x+1,20,len*54-3,95,i===group-1?lilac:fog,10)+words(x+len*27,45,'组 '+(i+1),len*54-10);
      }).join('')+repeat(6,i=>tap(0,i+1,dot(45+i*54,82,17,starts.includes(i+1)?plum:paper,ink)+words(45+i*54,87,i+1,24,starts.includes(i+1)?paper:ink)))+
        lineArrow(45+(n-1)*54,147,45+(n-1)*54,113,berry,3)+track(0,n-1,5,45,177,270),
        '第 '+n+' 格在第 '+group+' 组，'+(starts.includes(n)?'位于组首。':'属于组内位置。')+'组首位于 '+starts.join('、')+'。'];
    }],
    pulse:q=>['圆点表示共同拍，方格是动作标记。移动观察线，对照两行。空格只代表没有动作，时间仍前进。',[R('观察位置',1,8,3,'格'),C('动作',['落在拍上','留出空格','移到拍间'],q===3?2:q===2?1:0)],([n,k])=>{
      const active=i=>k===2?i%2===1:i%2===0&&(k===0||i!==2),index=n-1;
      return [board()+tag(180,22,'圆点 · 拍    方块 · 动作',259,mist)+repeat(8,i=>{
        const x=36+i*41;
        return tap(0,i+1,rect(x-18,48,36,97,index===i?butter:paper,6,fog)+
          (i%2?'':dot(x,70,10,plum))+rect(x-9,99,18,18,active(i)?teal:'none',3,slate)+words(x,138,i+1,25,slate,12));
      })+track(0,index,7,36,175,287),
        '第 '+n+' 格位于'+(index%2?'两拍之间。':'共同拍点上。')+(active(index)?'这里有动作。':'这里保留等待。')];
    }],
    length:q=>['固定每格的时间长度，对照上下两条。调节原长度，查看变化后占多少格。',[R('原长',2,6,4,'格',2),C('处理',q===0?['原长','附点后']:['缩短一半','保持原长','扩大一倍'],q===1?2:1)],([n,k])=>{
      const value=n*(q===0?[1,1.5][k]:[.5,1,2][k]);
      return [board()+repeat(2,i=>{const y=51+i*67,v=i?value:n;return tag(52,y,(i?'乙 ':'甲 ')+v+' 格',86,i?mint:mist)+repeat(12,j=>rect(105+j*20,y-15,18,31,j<v?(i&&j>=n?orange:i?teal:iris):fog,3))})+
        tag(180,174,'变化后 ÷ 原长 = '+(value/n),209,butter),
        '原来 '+n+' 格，现在 '+value+' 格。'+(value===n?'时长相同。':value>n?'多了 '+(value-n)+' 格。':'减少 '+(n-value)+' 格。')];
    }],
    cue:q=>['上方为约定提示，下方为实际动作。移动金色指针，比较触发与执行之间相隔多少格。',[R('执行位置',1,7,q===0?2:5,'格'),C('查哪处',['开始处','收束处'])],([n,k])=>{
      const goal=k?6:3,sign=['共同提示','动作提示','角色转折','灯光提示'][q];
      return [board(night)+tag(180,23,sign,190,mist)+repeat(7,i=>tap(0,i+1,line(39+i*47,57,39+i*47,147,slate,2,'4 4')+words(39+i*47,178,i+1,32,paper)))+
        dot(39+47*(goal-1),74,12,leaf,paper,2)+line(39,127,321,127,sky,3)+grip(39+47*(n-1),127,0,47),
        sign+'位于第 '+goal+' 格。执行'+(n===goal?'正好对齐。':n>goal?'晚 '+(n-goal)+' 格。':'早 '+(goal-n)+' 格。')];
    }],
    ensemble:q=>['色条表示活动时段，纹理代表材料是否相同。推迟乙组入口，再改变乙组的任务。这里只画角色关系。',[R('乙组延后',0,4,q===2?2:0,'格'),C('乙组任务',['同一材料','配合主线','独立材料'],q===3?2:q===1?1:0)],([n,k])=>{
      const label=['同一材料','配合主线','独立材料'][k];
      return [board()+repeat(2,i=>{
        const x=41+(i?n*40:0),y=i?103:31;
        return rect(x,y,151,36,i?[iris,teal,orange][k]:iris,6)+repeat(5,j=>i&&k===2?rect(x+12+j*28,y+10,12,16,paper,3):i&&k===1?line(x+10+j*28,y+18,x+24+j*28,y+18,paper,4):dot(x+17+j*28,y+18,6,paper))+
          words(18,y+22,i?'乙':'甲',26)+line(x,y+42,x+150,y+42,slate,1);
      })+track(0,n,4,41,177,160)+tag(283,176,label,134,mist),
        '乙组承担「'+label+'」，'+(n?'晚 '+n+' 格加入。':'与甲组一起加入。')+'重叠时段为 '+(4-n)+' 格。'];
    }],
    form:q=>['形状相同表示有相同材料。切换段落方案，再修改最后一段，检查是否有回到开头的线索。',[C('方案',q===2?['提出和承接','增加转折','有收束']:['两段','三段','多次返回'],q===2?2:q===1?1:0),C('末段',['按原设计','局部变化','换材料'])],([k,h])=>{
      const seq=q===2?[[0,1],[0,1,2],[0,1,2,0]][k].slice():[[0,1],[0,1,0],[0,1,0,2,0]][k].slice();
      if(h===2)seq[seq.length-1]=3;
      return [board(mist)+repeat(seq.length,i=>{
        const x=12+(i+.5)*336/seq.length,v=seq[i];
        return rect(x-29,25,58,114,paper,8)+[dot(x,66,19,iris),rect(x-17,47,34,37,teal),star(x,66,1.05),flower(x,66,.92,blush)][v]+
          (i===seq.length-1&&h===1?dot(x+13,48,7,berry):'')+words(x,117,q===2?['起','承','转','合'][i]:['A','B','C','D'][v],36);
      })+tag(180,171,'开头材料共出现 '+seq.filter(x=>x===0).length+' 次',227,paper),
        '按图例顺序为 '+seq.map(x=>['A','B','C','D'][x]).join('、')+'。'+(h===1?'末段有一处局部改动。':'检查末段与首段的联系。')];
    }],
    balance:q=>['用颜色条比较两层的相对强弱，调整下方强度，再同时改变两组标记间距。仅用图表示，不预测实际听感。',[R('乙强度',1,5,3,'格'),C('间距',['较短','较长'],q===2?0:1)],([n,k])=>{
      return [board()+repeat(2,i=>{const y=79+i*64;return tag(52,y-22,i?'乙组':'甲组',80,i?mint:mist)+repeat(5,j=>rect(103+j*(35+17*k),y-(i?n:4)*10,22,(i?n:4)*10,i?teal:iris,4))})+
        track(0,n-1,4),'甲强度4格，乙强度'+n+'格。两组间距同时'+(k?'变长。':'变短。')+'强弱与快慢可分别改变。'];
    }]
  });

  // Diagrammatic sound-source models. The highlighted component is a
  // structural reference, not an acoustic simulation or a making instruction.
  const instrument=(x,y,k,highlight,s=1)=>{
    const part=highlight?berry:plum;
    const art=[
      rect(-60,-9,120,18,butter,6,clayDark,2)+repeat(5,i=>dot(-13+i*14,0,3.5,clayDark))+
        dot(-41,0,4,part)+(highlight?lineArrow(-49,-32,-42,-7,berry,3):'')+line(-28,-8,-28,8,clayDark,3),
      line(-6,-54,-6,31,clayDark,6)+line(-21,-39,11,-39,clayDark,4)+line(-17,-49,15,-49,clayDark,4)+
        path('M-22 21L-3 14L23 23V43L0 52L-22 44Z',clay,clayDark,2)+oval(6,34,16,14,butter,clayDark)+
        line(1,-39,4,38,part,2)+line(7,-48,10,37,part,2)+place(2,10,path('M-45 0Q0 -11 47 0','none',clayDark,3)+line(-43,1,47,1,part,2),1,-8),
      rect(-45,-21,90,51,clay,4,clayDark,2)+oval(0,30,45,13,clay,clayDark,2)+repeat(5,i=>line(-38+i*19,0,-38+i*19,32,butter,4))+
        oval(0,-17,45,15,ivory,part,3)+line(6,-17,39,-49,part,5)+dot(6,-17,6,part),
      path('M-14 -26Q-32 -25 -24 -6Q-17 4 -27 15Q-39 48 0 48Q39 48 27 15Q17 4 24 -6Q32 -25 14 -26Z',clay,clayDark,2)+
        rect(-5,-54,10,67,night)+line(-16,20,16,20,butter,4)+repeat(4,i=>line(-4+3*i,-48,-6+4*i,39,part,1))+
        place(3,4,path('M-48 0Q0 -9 48 0','none',clayDark,3)+line(-48,1,48,1,part,2),1,-17),
      repeat(5,i=>rect(-49+i*20,-35+i*5,17,70-i*9,[blush,butter,leaf,sky,lilac][i],3,ink))+
        line(-20,-21,23,-46,part,4)+dot(-20,-21,6,part)
    ][k];
    return place(x,y,art,s);
  };
  const soundSets=[
    ['name-instrument-families-from-how-sounds-are-made','source','发声部件的异同',0,'竹笛常吹奏，二胡与小提琴都可弓拉琴弦，鼓通常敲击鼓面。相同方法可能跨越不同传统。'],
    ['choose-a-classroom-instrument-for-a-pitched-or-rhythmic-part','source','固定音高还是节拍提示',1,'课堂小鼓适合提示节奏。若要求明确的不同音高，需选择能够演奏相应音高的装置并实际核对。'],
    ['match-a-homemade-pitched-or-unpitched-instrument-to-a-part','source','哪一件能承担这个声部',1,'先对照音高变化与敲击时点的要求，再用老师确认的装置试奏，检查会不会盖住其他声部。'],
    ['listen-for-timbre','source','把音高固定再比音色',2,'同样的音高和持续时间可以有不同声音质地。图示只说明声源不同，描述音色要实际试听。'],
    ['compose-a-scene-using-homemade-instruments-with-shared-cues','source','给生活场景分配声源',0,'先记录环境中听见的声音，再说明课堂声源保留了哪些特点，哪一部分是创作中的调整。'],
    ['build-and-test-a-simple-classroom-sound-maker','string','发声体长度的比较',0,'模型给出的是条件相同的理想弦。自制装置还要由教师确认结构，试奏后再判断能否用于伴奏。'],
    ['explain-instrument-pitch-by-measured-vibration','string','只改弦长会怎样',1,'保持同一根理想弦的张力、单位长度质量等不变时，振动段越短，基频越高。不能由图直接推断音色。'],
    ['test-instrument-technique-on-a-printed-phrase','string','比较技法要固定什么',2,'固定发声体长度后，才能针对某一技法比较。实际试奏要记录音色、节拍与句尾的变化。'],
    ['play-and-rephrase-a-theme-with-instrument-technique','noteLength','奏法与主题的表达','奏法变化应服务主题表达，实际效果应在同一处反复试听，不凭演奏者动作大小判断风格。'],
    ['voice-posture-and-shared-breath','phrasing','每次从哪里准备','白云|飘过|山顶','唱前放松舒展，自然准备，完整短句用舒服的声音表达。图中停顿不是必须换气的指令。'],
    ['set-spoken-chinese-lines-to-a-singable-melodic-phrase','phrasing','给文字留自然停顿','小桥|映着|月色','先读清词组和语义，再对照实际乐句。停顿不宜拆开表达一个意思的词。'],
    ['shape-vocal-phrasing-and-safe-interpretation','phrasing','怎样让词语完整','微风|拂过|河岸','演唱要保持词义连贯。改变情绪时也要保留字音清晰，实际位置应按曲例调整。'],
    ['read-a-rhyme-to-a-rhythm-and-keep-its-words-clear','phrasing','让童谣词组读得清','花开|满园|飘香','稳定拍点可以帮助组织朗读，仍需听读者能否辨认完整词组与句意。'],
    ['align-breath-with-the-meaning-of-a-sung-phrase','phrasing','换气先查分句','春雨|轻敲|窗台','先按词意找可停的位置，再联系乐句、教师示范与舒适程度确定。'],
    ['listen-respectfully-and-compare-afterward','audience','共同听赏的空间',0,'完整聆听时避免交谈打断同伴。需要交流时等合适的讨论环节再说。'],
    ['plan-a-small-school-or-family-music-sharing','audience','后排能否看见提示',1,'先了解听众与场地，安排出入、音量和共同收尾。试排需要从不同听众位置核查。'],
    ['anthem-use-and-singing-etiquette','audience','正式活动与日常唱游',2,'国歌环节应按现场安排保持庄重，学习使用获准的标准材料。不能把日常游戏规则搬入正式场合。'],
    ['improvise-movement-by-emotion-and-beat-cues','body','动作方向与强弱',0,'即兴律动可回应重拍或强弱变化，动作关系应能对应自己听到的细节。'],
    ['turn-a-musical-cue-into-movement','body','动作幅度与稳定',1,'保持进入时点不变，缩小动作幅度后再观察是否更容易保持连贯。图中只演示纸偶。'],
    ['compare-march-dance-and-lullaby-cues','body','同一提示不同律动',2,'稳定步伐和轻柔摇摆可以表现不同感觉。选择理由应指向所听片段的具体速度、重音或乐句。'],
    ['turn-a-life-observation-into-a-dance-motif','body','保留生活手势的要点',3,'保留一个容易认出的动作方向，再改变幅度或速度。请观察者说出原来的动作线索。']
  ];
  perType(soundSets,{
    noteLength:()=>['固定四个发音起点，改变相邻声音之间的留白。这里比较连续性，无音高信息。',[R('留白',0,6,2,'格'),C('力度处理',['均匀','逐次增强'])],([n,k])=>[
      desk('起点相同 · 发声长度比较')+repeat(4,i=>line(37+i*72,48,37+i*72,141,slate,1,'3 3')+rect(37+i*72,55,72,21,teal,3)+rect(37+i*72,130-(k?i*9+14:26),72-9*n,k?i*9+14:26,plum,4))+track(0,n,6),
      '上排相连，下排每段留出 '+n+' 格空白，色块高度表示'+(k?'逐次增强。':'力度不变。')]],

    source:q=>{
      const groups=[[0,1,2],[2,4,0],[1,3,0]][q],items=['竹笛','二胡','鼓','小提琴','音条'],ways=['吹奏 · 空气柱','拉奏 · 弦','敲击 · 鼓面','拉奏 · 弦','敲击 · 音条'];
      return ['点选乐器看放大示意。打开着色，核对动作作用在哪里，再选另一件比较。示意比例不表示实际尺寸。',[C('乐器',groups.map(i=>items[i])),C('观察',['外形','标出作用处'],1)],([n,k])=>{
        const p=groups[n];
        return [board(mist)+rect(8,8,208,184,paper,10)+instrument(112,84,p,k,1.25)+tag(112,166,k?ways[p]:items[p],186,mint)+
          repeat(3,j=>tap(0,j,rect(224,8+63*j,128,58,n===j?butter:paper,8)+instrument(264,37+63*j,groups[j],false,.44)+words(319,42+63*j,items[groups[j]],60))),
          items[p]+'。'+(k?'本例标出'+ways[p]+'。':'先比较结构和外形，再查看作用处。')];
      }];
    },
    string:q=>['移动右侧支点，比较理想弦的可振动长度。上条为固定参照，曲线只示意空间形态，不播放乐音。',[R('振动段',3,8,5,'格'),C('显示',['看长度','显示相对基频'])],([n,k])=>{
      const ratio=Math.round(800/n)/100;
      return [board()+repeat(2,i=>{
        const y=44+71*i,len=(i?n:8)*34;
        return rect(26,y-21,306,47,i?mint:mist,7)+line(44,y,316,y,slate,1)+line(44,y-15,44,y+15,night,4)+line(44+len,y-15,44+len,y+15,night,4)+
          repeat(25,j=>line(44+len*j/25,y-15*Math.sin(Math.PI*j/25),44+len*(j+1)/25,y-15*Math.sin(Math.PI*(j+1)/25),i?teal:iris,3));
      })+grip(44+n*34,115,0,34)+tag(180,172,k?'相对基频约 '+ratio+' 倍':'振动段长度 '+n+' 格',230,paper),
        '参照长8格，试样长'+n+'格。'+(k?'在限定条件下，基频比约为 8 ÷ '+n+' = '+ratio+'。':'两支点之间是比较的有效长度。')+(q===2?'比较技法时还需保持长度一致。':'')];
    }],
    phrasing:phrase=>['移动分隔线，观察它落在词组之间还是词组中间。切换词组底色再检查。例句为本页自编短句。',[R('停在第',1,5,3,'字后'),C('标记',['隐藏词组','查看词组'])],([n,k])=>{
      const chars=phrase.replaceAll('|','');
      return [board()+repeat(3,i=>rect(23+106*i,43,102,84,k?[mint,lilac,butter][i]:paper,8))+
        repeat(6,i=>tap(0,Math.min(5,i+1),words(47+i*53,94,chars[i],42,ink,26)))+
        line(21+53*n,23,21+53*n,151,berry,3)+grip(21+53*n,151,0,53)+words(180,188,chars.slice(0,n)+' ／ '+chars.slice(n),312),
        '停在“'+chars[n-1]+'”之后。'+(n%2?'切开了“'+phrase.split('|')[Math.floor(n/2)]+'”。':'此处没有拆开标出的词组。')];
    }],
    audience:q=>['切换活动阶段和座位情况，观察听众何时受到干扰。画面只示意课堂参与方式。',[C('阶段',q===2?['正式环节','日常唱游']:['共同听赏','交流时间']),C('状态',['留出空间','遮挡视线','前排交流'])],([n,k])=>{
      const bad=k===1||!n&&k===2;
      return [board(night)+rect(43,8,274,50,mist,8)+words(180,38,q===2?n?'唱游互动':'正式活动':n?'小组讨论':'共同听赏',240,plum,17)+
        repeat(8,i=>person(81+66*(i%4),106+39*Math.floor(i/4),i===1?orange:leaf,.87))+
        (k===1?rect(119,46,59,57,clay,4,paper):k===2?tag(181,72,'正在交谈',118,butter):'')+
        tag(180,175,bad?'需要调整参与方式':'当前没有额外遮挡',228,bad?blush:mint),
        ['前方留有空间。','前排物件遮挡后排视线。','前排正在交谈。'][k]+(n?'已切到互动阶段。':'当前是共同参与的阶段。')];
    }],
    body:q=>['移动动作进度，再调整幅度或方向。观察同一只纸偶的动作变化，图示不要求模仿极限。',[R('进度',0,4,2,'格'),C('幅度',['较小','展开'],q===1?0:1),C('方向',['抬手','侧摆'],q===2?1:0)],([n,k,h])=>{
      const pose=(x,p)=>place(x,111,line(-5,9,-15,37,ink,6)+line(5,9,15,37,ink,6)+rect(-13,-27,26,43,teal,9)+dot(0,-43,15,butter,ink,1.5)+
        repeat(2,j=>place(j?10:-10,-21,line(0,0,0,39,iris,8)+dot(0,40,6,butter,ink),1,(j?-1:1)*(25+p*(k?28:12)))),1,h?p*(k?5:3):0);
      return [board()+rect(10,8,167,150,mist,8)+rect(183,8,167,150,mint,8)+pose(93,0)+pose(265,n)+
        words(94,29,'起始状态',132)+words(265,29,'当前状态',132)+track(0,n,4),
        '第 '+n+' 格，'+(h?'躯干侧摆并抬手。':'保持躯干朝向，手臂展开。')+(k?'较大幅度。':'较小幅度。')];
    }]
  });

  // Cue sheets and listening records. We show the evidence a pupil would
  // need to collect; the diagrams are not recordings of the named works.
  const notebook=[
    ['compare-qupai-verse-pattern-and-melodic-treatment','compare','同名曲牌的词格与唱法',0,'同名曲牌可以保留相近句格，不同剧种的字腔和装饰仍可能有差异。结论只覆盖核对过的唱段。'],
    ['listen-to-a-short-piece-and-name-a-clue','compare','情绪从哪一处读到',1,'先说实际听到的速度和力度特征，再说自己的感受。图示不能替听者决定情绪。'],
    ['compare-chinese-and-world-music-through-context-and-form','compare','地域与风格的两类证据',2,'并列节目出处、演出情境与真实听觉细节。同一形态可能跨地域出现，不能凭一例概括全部。'],
    ['record-claims-after-a-complete-listening','compare','完整听赏后怎样交流',3,'先完整听，再指出大致位置和可复听的细节。不同感受可以回到同一时段核对。'],
    ['trace-an-emotion-change-to-more-than-one-musical-cue','compare','情绪转折在哪里',1,'描述变化前后的力度、速度等线索，再说明哪些变化支撑了情绪解释。'],
    ['justify-a-genre-or-style-judgment-with-two-checkable-clues','compare','两项记录能说明风格吗',2,'节目来源与声音特征共同支持说明。特征重合时可保留不确定性。'],
    ['revisit-listening-claims-with-clear-criteria-and-evidence','compare','补充证据再改判断',3,'把原先判断和复听位置放在一起。记录哪处细节支持原想法，哪处需要修订。'],
    ['use-style-cues-from-folders-of-folk-music-and-opera','compare','民歌、器乐与戏曲的出处',2,'先核实曲例来源和使用方式，再比较唱、奏与舞台行动。不能只凭地域或曲名确定特点。'],
    ['compare-short-music-from-different-cultural-settings','compare','介绍说了什么，自己听到什么',2,'保留教师给出的曲目和地域信息。比较语言、发声、节奏或伴奏时另列实际听到的证据。'],
    ['infer-musical-expression-from-timbre-texture-and-meter','compare','音色和层次何时改变',4,'在同一时点对照声源、织体与节拍。不要由情绪形容词反推出所有要素都改变。'],
    ['select-a-sourced-piece-for-a-real-music-use','sample','场景合适还要找得到','校园分享','场合与听众','节目原始出处','适合用途和来源明确是两项检查。标记具体条目、提供者与使用说明。'],
    ['investigate-social-functions-of-music-from-multiple-records','sample','音乐在当时如何使用','社区活动','具体使用场合','来历与历史资料','一场观察能说明这一次怎样使用。更长时段的社会用途还需独立资料。'],
    ['match-music-to-an-everyday-use-and-source','sample','生活场景中的声音','日常观察','时段与场所','活动中的作用','同一个场所可能在不同时段有不同用途，描述这次具体活动。'],
    ['build-a-listening-log-across-genres-and-cultural-settings','sample','给听赏记录建栏目','地方节目','体裁与地域','可核的具体用途','介绍材料与听者自己的判断应分栏。尽量采用相同栏目横向比较。'],
    ['document-and-share-a-music-practice-with-verified-media','sample','分享资料能否重开','个人介绍','使用场合','可追溯的媒介','记录曲目和来源，确认展示意愿与使用范围，并让伙伴按说明找到相应内容。'],
    ['edit-and-document-an-original-digital-music-piece','sample','保存创作过程','多轨工程','可编辑版本','重开验证','成品文件未必保留各轨。保存可编辑工程和版本说明，再重新打开检查改动。'],
    ['rehearse-instrument-pieces-and-use-feedback-to-revise','review','同一位置怎样复练',0,'在同一段落记录问题与改法，复练后按相同标准比较。练习次数不能代替不同曲目的成果记录。'],
    ['test-a-creative-scene-with-peer-observation','review','让伙伴找到改动处',1,'先说明故事的关键事件，再只改一个进入提示，记录同伴能否据此复述。'],
    ['compare-singing-interpretations-with-repeatable-evidence','review','同一片段比较指挥提示',1,'保留速度、位置与材料，只调整手势或一个进入时点，再由同伴比较。'],
    ['refine-an-interpretive-singing-choice-after-feedback','review','抬手与落点之间',1,'准备提示与正式进入分开核对。共同结束还要对照收束动作和渐弱要求。'],
    ['use-markings-and-review-a-singing-recording','review','句尾实际保留了多久',0,'先读出要求，再查录音实况和差距，复练仍核对同一位置。强弱变化还应另听。'],
    ['plan-an-annual-song-repertoire-with-folk-and-opera-evidence','repertoire','记录份数和曲目数量',0,'同一曲目的多份录音不重复记成多首。还需另核完整度、是否背唱与规定类型。'],
    ['build-a-singing-repertoire-with-verified-complete-performances','repertoire','核查完整背唱的记录',1,'记录总数、能独立完成的数量、类型要求要分开。课内目标以对应学年的要求为准。'],
    ['trace-a-classic-dance-gesture-to-its-visual-and-cultural-evidence','archive','舞剧中的古代图像与新动作',0,'《丝路花雨》的舞台创作可以和敦煌图像相互参看，但舞剧本身不是古代现场记录。'],
    ['compare-abing-and-beethoven-catalogue-to-a-listening-claim','archive','作者、版本与编制',1,'核对作品与作者，再核对具体版本的演出编制。后来的改编或录音不能直接替代原曲的记录。'],
    ['distinguish-film-history-milestones-from-later-screening-versions','archive','默片放映为何可能有声音',2,'摄制时的技术资料与某次放映的伴奏安排要分别登记。后来配现场演奏不能证明原片有同期声轨。']
  ];
  const fileCard=(x,y,c,mark=0)=>place(x,y,rect(-28,-26,56,57,paper,4,c,2)+repeat(3,i=>line(-17,-13+9*i,17-(i%2)*12,-13+9*i,c,2))+
    (mark?path('M2 17L10 23L22 8','none',teal,4):dot(15,17,6,blush,berry,2)));
  const desk=(title)=>board(mist)+tag(180,22,title,267,plum,paper);
  perType(notebook,{
    compare:q=>{
      const modes=[['词格','字腔'],['力度','速度'],['资料出处','听到的特点'],['开头','后段'],['声源','层次']][q];
      const details=[
        [['同句数','同句数'],['收尾较短','收尾延长']],
        [['较轻','渐强'],['较慢','加快']],
        [['节目单甲','节目单乙'],['人声为主','器乐为主']],
        [['间距均匀','间距均匀'],['标记更密','间距保持']],
        [['弦乐','弦乐'],['一条主线','两线交织']]
      ][q];
      return ['比较两份虚构听赏记录。切换查看维度，再把后半份材料遮住，检查判断能否成立。真实音响需另行听辨。',[C('维度',modes),C('材料',['两份都看','暂收乙份'])],([n,k])=>{
        const values=details[n],equal=values[0]===values[1];
        const art=split('记录甲','记录乙')+repeat(2,i=>{
          const x=91+i*178;
          if(k&&i)return fileCard(x,100,slate)+tag(x,163,'暂未查看',148,fog);
          const pic=q===0?n?rect(x-48,83,i?95:58,18,teal):repeat(3,j=>rect(x-57+39*j,81,29,19,iris)):
            q===1||q===3?repeat(5,j=>rect(x-54+(i&&!equal&&n?17:24)*j,110-(i&&!equal&&!n?12+12*j:28),12,i&&!equal&&!n?12+12*j:28,i?teal:iris,4)):
            q===2?(n?i?instrument(x,97,1,true,.74):person(x,128,berry,1.59):fileCard(x,95,plum,1)):
            n?repeat(i+1,j=>path('M'+(x-59)+' '+(97+19*j)+'q31 -40 59 -9t58 -11','none',j?teal:iris,4)):instrument(x,94,i?3:1,true,.7);
          return pic+words(x,162,values[i],147,ink,16);
        });
        return [art,'比较'+modes[n]+'。甲为'+values[0]+'。'+(k?'乙暂未展开，不能作两者对比。':'乙为'+values[1]+'，这项记录'+(equal?'相同。':'不同。'))];
      }];
    },
    sample:(a,b,c)=>['点选两项记录，模拟一份资料完整或缺项的情况。检查材料是否能交给下一位同学复核。',[C('记录一',['未写','已记录'],1),C('记录二',['待补','已核对'])],([n,k])=>[
      desk(a)+repeat(2,i=>tap(i,1-[n,k][i],frame(14+i*173,49,159,99)+fileCard(94+i*173,85,[n,k][i]?teal:iris,[n,k][i])+words(94+i*173,136,i?c:b,149)))+
      tag(180,174,'已备 '+(n+k)+' / 2 项',181,n&&k?mint:butter),
      b+(n?'已写。':'待补。')+c+(k?'有复核记录。':'仍待核实。')]],
    review:q=>['紫色为目标，绿色为排练记录。拖动修订位置，再切换原稿，检查同一处误差是否缩小。',[R(q?'执行格':'持续格',1,6,4,'格'),C('版本',['第一次','复排'],1)],([n,k])=>{
      const goal=q?3:4,old=q?1:2,value=k?n:old;
      return [board()+repeat(2,i=>{
        const y=42+65*i,v=i?value:goal;
        return tag(54,y,i?'实际':'目标',84,i?mint:mist)+repeat(6,j=>rect(104+j*40,y-16,34,33,(q?j===v-1:j<v)?(i?teal:iris):fog,4));
      })+tag(180,143,'相差 '+Math.abs(value-goal)+' 格',179)+track(0,n-1,5),
        '第一次'+old+'格，复排拟用'+n+'格，目标'+goal+'格。当前显示'+(k?'复排。':'第一次。'),Math.abs(n-goal)<Math.abs(old-goal)?'本次偏差减小。':'本次偏差没有减小。'];
    }],
    repertoire:q=>['每列代表不同曲目，第一列属于要求的类型。给第一列多加记录，或改变末列完成状态，查看三个计数。',[R('第一列记录',1,4,2,'份'),C('末列',['完整背唱','仅片段','需提示'],q)],([n,k])=>{
      const total=n+3,done=k===0?4:3;
      return [board()+repeat(4,i=>tag(49+i*87,25,'曲目 '+(i+1),81,i?mist:butter)+repeat(i?1:n,j=>place(48+i*87,76+j*17,fileCard(0,0,i===3&&k?berry:teal,!(i===3&&k)),.61)))+
        tag(180,176,'记录 '+total+' 份 · 曲目 4 首 · 完整 '+done+' 首',326,mint),
        '本例记录 '+total+' 份，四首曲目中完整背唱 '+done+' 首。'+(k?'末列仍需补完整记录。':'四列均有完整记录。')];
    }],
    archive:q=>{
      const table=[
        [['图像依据','敦煌相关图像','核对姿态来源'],['舞台创造','《丝路花雨》','观察反弹琵琶舞姿']],
        [['华彦钧（阿炳）','《二泉映月》','有二胡独奏记录'],['贝多芬','《第五交响曲》','对照乐队总谱与录音']],
        [['《定军山》','早期戏曲影像','另查具体放映场次'],['《歌女红牡丹》','有声影片','核对有声放映资料']]
      ][q];
      return ['先按资料卡定位对象，再展开对应证据。这里用文字索引和媒介图标，不展示原作内容。',[C('档案',table.map(r=>r[0])),C('层次',['基本记录','对照证据'])],([n,k])=>[
        desk(table[n][0])+rect(18,47,324,102,paper,9)+
        (q===1&&n===0?instrument(83,97,1,true,.8):q===2?dot(85,97,38,slate)+repeat(5,j=>place(85,97,dot(0,-23,9,paper),1,j*72))+dot(85,97,6,butter):fileCard(84,97,plum,k))+
        words(234,88,table[n][1],195,plum,17)+words(234,122,k?table[n][2]:'待展开证据',200,ink,14)+choice(table.map(r=>r[0]),n,0),
        table[n][0]+'对应'+table[n][1]+'。'+(k?table[n][2]+'。':'尚未核对下一层资料。')]];
    }
  });

  // The samples mark formal features. They are not reproductions or collection images.
  const gallery=[
    [['光色写生','瞬间光色','暖光与冷影',0],['北宋山水','石青石绿','分层组织远近',1]],
    [['彩画','平面设色','从正面读构图',0],['石雕','立体造型','可以绕看',3],['书法','笔墨书写','观察运笔',4],['摄影','相机取景','辨认记录对象',5]],
    [['剪纸','纸上剪刻','窗间装饰',6],['竹编','竹篾交错','编成储物筐',7]],
    [['日本和纸','植物纤维抄造','可供书写',4],['印尼蜡染','用蜡防染','织物上的纹样',6],['特拉韦拉陶艺','陶质成形与装饰','容器或装饰',3]],
    [['张择端','《清明上河图》','船桥与市井活动',2],['米友仁','《潇湘奇观图》','云山与墨色变化',8]],
    [['《千里江山图》','北宋王希孟','画卷创作时代',1],['《兰亭序》摹本','唐人摹写','此件摹本时代',4]],
    [['张择端','北宋 · 绢本','《清明上河图》',2],['米友仁','南宋 · 纸本','《潇湘奇观图》',8],['达·芬奇','意大利 · 木板油画','《蒙娜丽莎》',5],['文徵明','16 世纪 · 纸本水墨','核对本件展签',8],['葛饰北斋','19 世纪 · 木版画','核对印本版次',6],['梵高','19 世纪 · 布面油画','《星月夜》',9]],
    [['达·芬奇','卢浮宫 · 人物肖像','《蒙娜丽莎》',5],['梵高','纽约现代艺术博物馆','《星月夜》',9]],
    [['古希腊瓶画','器形限制画面','沿器腹排列',3],['户外游戏油画','平面展开','用远近表现空间',0]]
  ];
  const exhibit=(x,y,j)=>place(x,y,rect(-72,-36,144,72,j===9?night:j===8?shell:sky,5)+[
    dot(28,-16,13,gold)+path('M-69 17Q-23 -28 6 1L68 20V34H-69Z',leaf)+path('M-69 17L-33 -2L32 34H-69Z',blue),
    path('M-68 17L-37 -27L-17 4L14 -19L67 21V33H-68Z',blue)+path('M-69 30L-18 -11L32 14L51 1L68 32Z',teal),
    path('M-66 15Q0 -55 66 15','none',clayDark,8)+line(-65,25,65,25,teal,4)+path('M-22 12H23L15 21H-13Z',clay),
    path('M-17 -30H17Q7 -20 22 -9T15 30H-15Q-38 2 -22 -9T-17 -30',clay,clayDark,2)+repeat(5,i=>dot(-20+i*10,6,3,butter)),
    rect(-43,-28,86,56,ivory,2)+line(-16,-17,17,-18,ink,5)+line(-13,1,14,0,ink,4)+line(-28,19,27,17,ink,6),
    rect(-41,-24,82,48,night,6)+dot(0,0,21,paper)+dot(0,0,16,teal)+dot(-6,-5,5,paper),
    repeat(3,i=>flower(-43+43*i,0,.92,berry)),
    repeat(7,i=>rect(-40+i*12,-27,9,55,ochre,1))+repeat(4,i=>repeat(7,j=>rect(-42+j*12,-24+i*13,14,9,(j+i)%2?butter:clayDark,1))),
    repeat(4,i=>veil(.2+i*.13,oval(-42+29*i,-6+4*i,23,15+i*2,slate)))+path('M-61 14Q0 -4 65 10','none',shell,7),
    repeat(4,i=>dot(-48+i*30,-16+i%2*13,5,gold))+path('M-69 31L-32 12L3 26L21 6L68 32Z',teal)
  ][j]);
  perType([
    ['compare-art-movements-by-images-material-and-setting','exhibit','光色与青绿的比较',0,'样本表现两种造型追求，扩大到全部中外绘画前还需更多样本。'],
    ['classify-visual-art-by-medium-and-experienced-form','exhibit','原作和记录方式',1,'照片中的雕像是立体原作，照片自身则是平面记录。'],
    ['trace-a-traditional-craft-to-its-community-use','exhibit','手艺与使用场合',2,'把观察到的材料和用途分开写，产地和制作人另查来源。'],
    ['compare-washi-batik-and-talavera-as-community-arts','exhibit','三地工艺材料柜',3,'同类用途可能由不同材料实现，再追查工序。特拉韦拉陶艺在墨西哥与西班牙均有实例。'],
    ['match-two-chinese-paintings-to-their-artists-and-subjects','exhibit','两卷宋画的细节',4,'画家与画名用故宫博物院藏品记录核对，取同一类细节比较人物与山水。'],
    ['build-an-art-history-timeline-with-work-and-version-evidence','exhibit','创作、摹写与编目',5,'创作年代、摹写年代和今天的编目日期分别入表。后人的印记不能代替原作年款。'],
    ['extend-an-artwork-chronology-across-ming-and-edo-examples','exhibit','画家与媒介档案',6,'这些媒介只限所举样本。核对展签的本件年代，网页更新时间不参与创作排序。'],
    ['compare-two-different-subjects-by-leonardo-and-van-gogh','exhibit','肖像和夜景索引',7,'按馆藏记录回看原作，肖像可看姿态和光影，夜景可看夜空色彩和笔触。'],
    ['compare-cultural-context-without-assuming-one-artistic-rule','exhibit','器腹与画框的空间',8,'将题材、画面边界与实际用途合起来解释。单个例子不能代替整个地区。']
  ],{
    exhibit:q=>{
      const rows=gallery[q];
      return ['左右两栏可独立换样本。切换下栏资料，沿同一标准比较。图标仅作索引。',[C('左栏',rows.map(a=>a[0])),C('右栏',rows.map(a=>a[0]),1),C('并排核对',[['材料','画面'],['媒介','观看'],['做法','用途'],['工序','用途'],['画名','细节'],['年代','日期归属'],['时代或地区与媒介','作品核对'],['馆藏','作品'],['空间','表现']][q])],([n,k,h])=>[
        split(rows[n][0],rows[k][0])+[n,k].map((r,i)=>{const x=91+i*178,a=rows[r];return tap(i,(r+1)%rows.length,exhibit(x,86,a[3])+words(x,144,a[h+1],159,plum)+words(x,178,'轻触换例',130,slate,13))}).join(''),
        [n,k].map(i=>rows[i][0]+' · '+rows[i][h+1]).join(' ／ ')+(n===k?'。换一栏后可比较。':'。')]];
    }
  });
  const materialTable=[
    [['儿童剪刀','防护套','纸片'],['工具盒','余料盘'],[0,0,1],['按老师示范合拢收好','与对应工具放在一起','留存可用余料']],
    [['未干布景','共用平板','纸偶'],['晾置区','干燥区'],[0,1,1],['等待晾干','先保存版本再归还','装袋并标记镜次']],
    [['连接件','纸偶试动','备用零件'],['分件盘','试演台'],[0,1,0],['分类防掉落','留出动作空间','按尺寸放回']]
  ];
  const binIcon=(q,n)=>[
    [dot(-9,9,8,'none',berry,4)+dot(9,9,8,'none',berry,4)+path('M-4 3L0 -16L4 3Z',slate),rect(-9,-19,18,38,teal,6),place(0,0,rect(-18,-15,36,30,gold,1),1,25)],
    [rect(-23,-15,46,30,mint,1)+pine(4,14,.65),rect(-24,-17,48,34,night)+rect(-20,-13,40,26,sky),person(0,21,berry,1)],
    [dot(0,0,13,slate)+dot(0,0,5,paper),person(0,21,plum,1),repeat(3,i=>dot(-14+i*14,0,6,clayDark))]
  ][q][n];
  perType([
    ['prepare-and-clean-up-shared-art-tools','bin','剪贴后的交接台',0,'获准后遵照示范取用。未经许可不操作工具，收纳前查桌面，交接时确认同伴已就绪。'],
    ['set-up-separate-stations-for-wet-tools-and-digital-work','bin','纸偶与电子素材分区',1,'湿物和电子设备分开。核对版本、素材袋和台面，完成后再归还。'],
    ['organize-safe-tool-use-by-task-and-workspace','bin','纸影戏的两个岗位',2,'一人负责配件，一人负责试动。先和老师核对材料，未获许可时换用准备好的部件。'],
    ['choose-a-craft-material-by-bending-and-texture','fold','书签试样的回弹','先用获准的小样检验折痕。触感相似的小样，弯折后的表现可能不同。'],
    ['select-a-safe-process-to-make-and-revise-a-craft','wrap','纸骨架上的布条','先比较包覆是否连续，再检查接头和实际松紧，间距示意不能直接说明拉力。'],
    ['test-two-representations-and-prepare-a-shared-art-station','scale','远处的轮廓试读','纸样可换对比色并实地退远，数字稿先调整缩放与背景。用同一距离核实辨识度。'],
    ['write-an-evidence-based-plan-for-preserving-and-adapting-a-craft','pattern','旧纹样的新用途',0,'分清沿用的纹样和改动的载体。还要核实出处、制作者意见与实际使用记录。'],
    ['prototype-a-craft-or-cultural-product-with-safe-making-evidence','pattern','从单张剪纸到系列标志',1,'一套标志要约定相同的轮廓、留空和主色，再试印不同尺寸，逐版保留样张。']
  ],{
    bin:q=>{
      const [items,places,plans,why]=materialTable[q];
      return ['轮换台面的物件，点两侧区域试放，再按工作要求查看是否妥当。',[C('物件',items),C('收放区',places,1)],([n,k],show)=>[
        desk('收放模拟 · '+items[n])+repeat(2,i=>{const x=95+i*170;return tap(1,i,rect(x-79,49,158,100,i===k?show?i===plans[n]?mint:blush:butter:paper,11)+
          tag(x,128,places[i],121,plum,paper)+(k===i?place(x,84,binIcon(q,n)):line(x-19,86,x+19,86,fog,6)))})+choice(items,n,0),
        '试把'+items[n]+'放到'+places[k]+'。',plans[n]===k?'此处适合，'+why[n]+'。':'换到'+places[plans[n]]+'，'+why[n]+'。']];
    },
    fold:()=>{
      const labels=['细纹纸','软布条','硬片样'];
      return ['选一片模拟样品，比较尝试轻折和松手后两边的夹角。数据仅为本次样例。',[C('试样',labels),C('时刻',['轻折时','松手后'])],([n,k])=>{
        const a=[[62,76],[55,159],[165,180]][n][k],c=[clay,plum,slate][n],w=n===2?10:6;
        return [desk(labels[n]+' · '+(k?'松手后':'轻折时'))+line(63,139,159,139,c,w)+place(159,139,line(0,0,-94,0,c,w)+
          repeat(8,i=>line(-10-i*10,-w*.4,-10-i*10,w*.4,paper,1)),1,a)+dot(159,139,5,gold)+tag(289,61,a+'°',88,paper,plum)+choice(labels,n,0),
          '夹角约 '+a+'°。'+['能留下明显折痕。','能弯折，松手后折痕不明显。','形状较难改变。'][n]];
      }];
    },
    wrap:()=>['拖动布条的间距，与布条本身的宽度比较，检查纸骨架上有没有空隙。',[R('间距',10,26,21,'格'),R('带宽',8,22,14,'格')],([n,k])=>{
      const count=Math.floor((287-k)/n)+1;
      return [desk('纸骨架 · 侧面示意')+rect(23,74,314,57,ivory,14,ochre,2)+repeat(count,i=>place(32+n*i,74,path('M0 0H'+k+'L'+(k+8)+' 57H8Z',i%2?iris:teal,paper,1)))+
        tag(179,53,count+' 圈',101)+track(0,n-10,16),
        '相邻两圈'+(n>k?'空出 '+(n-k)+' 格。':n===k?'恰好贴边。':'重叠 '+(k-n)+' 格。')];
    }],
    scale:()=>['固定雕塑剪影，拖动观看比例，再试纸样与屏幕上的明暗对比。',[R('缩放',1,5,3,'档'),C('样稿',['深纸浅底','屏幕近色','屏幕反差'])],([n,k])=>[
      split('原尺寸示意','试读 · '+n*20+'%')+repeat(2,i=>{const x=91+178*i;return rect(x-74,51,148,98,k?sky:ivory,4)+place(x,103,path('M-44 39L-26 22L-5 -42L39 -10L12 -8L17 20L38 39ZM-7 16H3L-1 -4Z',[clayDark,'#bed9e2',night][k]),i?n/5:1)})+track(0,n-1,4),
      '右图是左图的 '+n*20+'%。'+(k===1?'背景近色，轮廓边界较弱。':'边界明暗差较大。')]],
    pattern:q=>['保留六瓣轮廓，把同一图样换到不同载体。缩小后检查花心和留空。',[C('载体',q?['胸章','横幅','吊牌']:['窗面','扇面','书签']),R('大小',1,4,3,'档'),C('细节',['实心','留空'])],([n,k,h])=>{
      const icon=(x,s)=>place(x,100,flower(0,0,1.46,berry)+(h?repeat(6,i=>place(0,0,dot(0,-19,3.6,paper),1,i*60))+dot(0,0,6,paper):''),s);
      return [split('保留样','试制样')+icon(91,1.33)+place(269,100,(q?[dot(0,0,49,butter),rect(-75,-24,150,48,mint),rect(-34,-48,68,96,sky)]:[rect(-59,-48,118,96,sky),dot(0,0,47,ivory,ochre),rect(-26,-48,52,96,mint)])[n])+icon(269,k*.33)+track(1,k-1,3),
        '保留六瓣，'+(h?'花瓣镂空。':'花瓣实心。')+(k*.33*34>[49,24,34,59,47,26][n+(q?0:3)]?'请检查边缘是否越出载体。':'当前样张的轮廓可放入载体。')];
    }]
  });
  const fieldNotes=[
    ['节庆纹样',['地方展板','现场速写','自己改绘'],['节庆活动的窗饰','花瓣成对相连','改做书角标识'],['核实展板名称与地点','注明观察时段','标明改绘和使用范围'],6],
    ['器物笔记',['亲眼观察','展签信息','用途猜想'],['器腹有一圈花纹','展签记有出土地点','也许用于盛酒'],['从另一侧复看纹饰','抄录展签并对应编号','另找器物研究证据'],3],
    ['扎染传习',['成品照片','现场记录','传习档案'],['有蓝白相间的布','有人扎结布样','传承人正在教技艺'],['只能确认外观','核对时间地点和工序','核实授课人和学习记录'],7],
    ['服饰研究',['壁画细节','服饰实物','研究假设'],['画中衣袖宽','同一时期的衣物','或有相似穿着方式'],['查洞窟位置和图录','对照年代和剪裁','仍需核对身份与场合'],4],
    ['物件故事',['实物照片','长辈讲述','个人猜测'],['盒盖边角磨损','过去经常装纽扣','也许用了几十年'],['补近照并标位置','取得许可并注明来源','另查照片或购买记录'],5]
  ];
  const chair=(x,y,full)=>place(x,y,rect(-16,-19,32,24,clay,5)+rect(-19,4,38,8,clayDark,3)+line(-14,10,-14,25,clayDark,4)+line(14,10,14,25,clayDark,4)+
    (full?dot(0,-13,7,'none',ink,3)+rect(-11,-13,22,20,plum,4)+line(-6,-6,6,-6,paper,2):''));
  perType([
    ['build-a-traceable-local-folk-culture-visual-map','field','民俗笔记的三处来源',0,'核实活动名称、地点和用途，再按制作人和分享对象区分资料与创意。'],
    ['separate-object-observation-from-a-museum-label-inference','field','从器形到用途推断',1,'记录亲眼所见的形状、展签给出的地点，便于复查。用途推断需标为待证。'],
    ['identify-living-cultural-heritage-through-source-and-practice','field','从扎染成品追到传习',2,'只有成品不能证明今天仍在传习，要有具体的传授活动和工序证据。'],
    ['explain-social-effects-of-art-using-evidence-across-domains','field','从壁画到古代服饰研究',3,'图像可以提供线索，结合实物和文献才能检验当时人们怎样穿着。'],
    ['record-a-family-object-with-a-picture-and-its-story','field','旧物件的三层记录',4,'把讲述者的记忆和照片能看清的地方配对。磨痕不能单独确定具体年代。'],
    ['write-a-public-space-survey-report-with-method-and-limitations','passage','两个时段的通道观察','记录地点、观察方向和等长时段。这里没有雨天和周末的记录，不把一次结果说成每天都如此。'],
    ['turn-observed-environment-evidence-into-a-visual-proposal','chair','阅读角的试用对照','设计提案分清观察和预期，实地试用后按相同时段再记录空座数与找座用时。'],
    ['capture-consented-observation-with-time-and-source-notes','consent','采录许可与剪辑边界','事先说明用途。另行征得同意前不改变范围，保存获准的必要记录并保护无关身份信息。']
  ],{
    field:q=>{
      const [obj,labels,claims,checks,pic]=fieldNotes[q];
      return ['本例为模拟笔记。点选材料，尝试移除出处，再看怎样核对这一条。',[C('材料',labels),C('来源标签',['保留','移除'])],([n,k],show)=>[
        desk(obj+' · 模拟笔记')+exhibit(85,101,pic)+frame(166,49,181,100)+words(257,75,k?'来源未填':labels[n],162,k?berry:forest)+
        words(257,105,claims[n],165,ink)+words(257,135,show?checks[n]:'待复核',165,plum,14)+choice(labels,n,0),
        claims[n]+'。'+(k?'来源缺失，无法判断这一句的来历。':'这条来自'+labels[n]+'。'),checks[n]+'。']];
    },
    passage:()=>['按相同的五分钟观察窗口，分别查看通道左、右两侧。人数是课堂模拟数据。',[C('时段',['上午','放学']),C('视野',['仅左侧','仅右侧','两侧'])],([n,k])=>{
      const counts=n?[8,5]:[2,4],v=counts.map((a,i)=>i===k||k===2?a:0);
      return [desk('五分钟内通过的人 · 模拟')+repeat(2,i=>{const x=11+174*i;return tap(1,i,rect(x,45,164,106,v[i]?paper:fog,7)+
        repeat(v[i],j=>person(x+29+35*(j%4),81+37*Math.floor(j/4),i?teal:iris,.78))+words(x+82,141,(i?'右':'左')+(v[i]?' · '+v[i]+' 人':' · 未观察'),148,ink))})+choice(['上午','放学'],n,0),
        (n?'放学':'上午')+'样本记录 '+(v[0]+v[1])+' 人。'+(k===2?'两侧均有记录。':'另一侧人数未知，不能按零人计。')];
    }],
    chair:()=>['模拟午间阅读角。调整书包放置方案，再切换到复查样例，比较预期与实际。',[R('计划移出',0,3,2,'个'),C('对比',['计划图','复查样例'])],([n,k])=>{
      const freed=Math.max(0,n-k);
      return [split('周一午间',k?'复查样例':'设计预期')+repeat(2,i=>repeat(3,j=>chair(43+48*j+178*i,89,!i||j>=freed)))+
        words(91,141,'空座 0 把',158)+words(269,141,'空座 '+freed+' 把',158)+track(0,n,3),
        '计划腾出 '+n+' 把。'+(k?'复查样例中仍有 '+(3-freed)+' 把放着书包。':'右边是方案图，待实地检验。')];
    }],
    consent:()=>['模拟访谈仅允许课堂内记录声音，不允许出镜。试排素材并检查是否超出约定。',[C('素材',['原声','露脸画面','后录旁白']),C('用途',['课堂','公开发布'])],([n,k],show)=>{
      const ok=!k&&n!==1;
      return [desk('模拟授权 · 课堂录音')+frame(13,53,107,88)+frame(244,53,103,88)+words(66,104,['录音原件','露脸画面','旁白补录'][n],99)+words(296,104,k?'公开发布':'课堂内',94)+
        lineArrow(129,98,234,98,slate,3)+badge(181,98,22,show?ok?forest:berry:plum)+words(181,104,show?ok?'可用':'暂停':'核验',42,paper)+choice(['原声','露脸画面','后录旁白'],n,0),
        (k?'拟公开':'仅课堂使用')+'，'+['保留原始时间和范围。','画面可识别受访者。','旁白须标为后录，不能当现场原声。'][n],ok?'限所述课堂用途。':'超出许可，勿使用。'];
    }]
  });
  const shoulder=(x,y,s,c)=>place(x,y,dot(1,-20,16,'#f5c79b',clayDark,1.5)+path('M-27 35V12Q-22 -3 0 -3T27 12V35Z',c,paper,2)+path('M-17 -18Q-17 -40 3 -39Q17 -39 18 -20L2 -27Z',ink),s);
  const writing=(x,y,a,k,h)=>place(x,y,rect(-68,-58,136,116,ivory,1,clay,1)+line(-68,0,68,0,blush,1,'4 3')+line(0,-58,0,58,blush,1,'4 3')+
    (k?path('M29 -31Q36 -23 -15 -3M21 0Q26 5 '+(-a)+' 30','none',h?berry:ink,h?3:1.5):'')+
    path('M-24 -29L29 -31M-16 0L21 -2M'+(-a)+' 30L'+a+' 27','none',ink,7)+dot(a,27,5,ink));
  perType([
    ['show-family-relationships-with-a-readable-picture-tree','family','给三代关系连线','图例约定每条箭头只连相邻两代。祖孙关系能沿两支箭头读出，不另画一条同样的线。'],
    ['discuss-a-foreign-artwork-using-a-shared-visual-vocabulary','relief','浮雕里的前后遮挡','描述肩部相接或重叠的位置，再讲拥挤或松散的感受。前后关系来自轮廓被挡的部位。'],
    ['compare-two-childhood-artworks-by-visible-details','play','从画面里找儿童活动','人数、位置、手中物品和动作可以直接比较。文化背景另查作品资料。'],
    ['read-form-and-use-in-buildings-from-different-communities','hall','从列柱看建筑用途','同样的列柱可以围合展厅，也可以支撑敞廊。实际承重关系和建筑年代还要查设计资料。'],
    ['compare-script-forms-with-a-shared-character','brush','一个字的横画和连带','横画长短与笔画连带是两个观察维度。书体名称仍须用可靠的字帖资料核对。']
  ],{
    family:()=>['奶奶、爸爸、小满依次相隔一代。按“父母指向子女”的图例接线。',[C('第一支箭头',['奶奶到爸爸','奶奶到小满'],1),C('第二支箭头',['爸爸到小满','小满到爸爸'])],([n,k],show)=>[
      desk('图例 · 父母 → 子女')+repeat(3,i=>{const x=57+i*123;return person(x,126,[plum,berry,teal][i],1.32)+tag(x,153,['奶奶','爸爸','小满'][i],92)})+
      (n?path('M57 69V47H304','none',show?berry:plum,3)+lineArrow(304,47,304,68,show?berry:plum):lineArrow(80,98,153,98,forest))+
      lineArrow(k?275:207,98,k?207:275,98,show&&k?berry:forest),
      (n?'奶奶指向小满':'奶奶指向爸爸')+'，'+(k?'小满指向爸爸。':'爸爸指向小满。'),n?'第一支跨了两代。':k?'第二支与图例方向相反。':'两支方向和代际都对。']],
    relief:()=>['移动中间的人物，改变人物间距。调换前后顺序，找出被遮挡的肩部。',[R('中心间距',29,95,43,'格'),C('中间人物',['在前','在后'])],([n,k])=>{
      const sides=shoulder(180-n,97,1.28,clay)+shoulder(180+n,97,1.28,clay),middle=shoulder(180,102,1.28,clayDark);
      return [desk('轮廓关系 · 模拟浮雕')+(k?middle+sides:sides+middle)+track(0,n-29,66),
        '中心相距 '+n+' 格。'+(n<69?(k?'中间人物的双肩被挡住一部分。':'中间人物的双肩挡住两侧。'):'肩部已拉开，单靠轮廓难以判断前后。')];
    }],
    play:()=>['比较同样多的孩子怎样站位。逐步加回场景和图案，看哪些细节能帮助判断活动。',[R('每幅人数',3,6,4,'人'),C('线索',['站位','加场景','加图案'],1)],([n,k])=>[
      split('甲 · 室内','乙 · 院子')+(k?rect(18,113,144,42,clay,3)+rect(42,119,79,28,paper,1)+line(53,128,89,140,teal,3)+oval(269,122,74,52,mint):'')+
      repeat(n,i=>{const a=Math.PI*2*i/n,x=33+i*116/(n-1),u=269+59*Math.cos(a),v=124+40*Math.sin(a),c=k===2&&i%2?berry:teal;return person(x,113,c,1.04)+person(u,v,c,.9)+line(u-14,v-19,u+14,v-19,c,3)})+
      (k===2?repeat(6,i=>flower(35+i*22,175,.28,berry)):''),
      '每边 '+n+' 人，甲排开、乙围成圈。'+['只看站位，还缺活动细节。','甲有桌面和画纸，乙有伸开的手臂。','再找衣色变化和重复花纹。'][k]]],
    hall:()=>['在同一比例的平面图上调柱距和围墙，比较通行口、开敞程度与空间用途。圆点表示柱。',[R('每排柱数',3,7,4,'根'),C('右侧围护',['无墙','三面墙','墙与门洞'],2)],([n,k])=>[
      split('甲 · 开放廊道','乙 · 试调围护')+repeat(2,i=>place(91+i*178,103,rect(-69,-45,138,90,ivory,2)+
        (i&&k?path('M-69 45V-45H69V45'+(k===2?'H17M-17 45H-69':''),'none',clayDark,6):'')+
        repeat(2,j=>repeat(n,m=>dot(-58+116*m/(n-1),j*65-32.5,6,teal,forest,1)))+
        (i&&k?lineArrow(0,54,0,3,plum,3):lineArrow(-73,0,73,0,plum,3))))+track(0,n-3,4,30,180,300),
      '每排 '+n+' 根柱，相同跨度下有 '+(n-1)+' 个间隔。'+['两组都能左右穿行。','右图三面围合，只剩下边开敞。','右图通过门洞出入。'][k]]],
    brush:()=>['固定左边的“三”，拖动右边末横的长度，再给两处笔画之间加上牵丝。均为教学示字。',[R('末横半长',24,59,47,'格'),C('笔画',['分开','连带'])],([n,k],show)=>[
      split('分笔样字','变化样字')+writing(91,103,43,0,0)+writing(269,103,n,k,show)+track(0,n-24,35,29,180),
      '两字末横相比，右侧'+(n===43?'等长。':n>43?'长。':'短。')+(k?'有两处细线相接。':'三横独立。')]]
  });
  return labs;
})();
