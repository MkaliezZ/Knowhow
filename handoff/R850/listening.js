// Audio stays in its original element so file:// and hosted lessons use
// the same reviewed clip. No recording, speech recognition or saved state.
const listening = (() => {
  const levels='0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_';
  let stopActive=null;
  function mount(quiz,player,task) {
    const data=typeof listeningPeaks!=='undefined'&&listeningPeaks[task.audio];
    if(!data||player.classList.contains('ear-source'))return;
    const [ms,peaks,cuts,tone]=data;
    const point=ms/1000/peaks.length, duration=ms/1000;
    const edges=[0,...cuts.map(n=>n*point),duration];
    const min=Math.min(.32,duration*.35);
    const node=(tag,cls='',text='')=>{const n=document.createElement(tag);n.className=cls;n.textContent=text;return n};
    function button(cls,text,run){
      const b=node('button',cls,text);b.type='button';b.onclick=run;return b;
    }
    const panel=node('section','ear-lab'),head=node('div','ear-head'),time=node('span','ear-time');
    const title=node('span','ear-heading',tone?'听音对照':'听力练习');
    head.append(title,time);panel.setAttribute('aria-label',title.textContent);
    const stage=node('div','ear-wave'),shade=node('div','ear-selection'),cursor=node('i','ear-cursor');
    const caption=node('p','ear-caption'),status=node('p','ear-feedback'),options=node('div','ear-options');
    const actions=node('div','ear-actions'),pieces=node('div','ear-pieces'),speeds=node('div','ear-speeds');
    status.setAttribute('role','status');
    const stick=(x,v)=>'M'+x+' '+(36-v)+'V'+(36+v);
    const trace=Array.from(peaks,(ch,i)=>stick(i*3+1.5,Math.max(1,levels.indexOf(ch)*.54))).join('');
    stage.innerHTML='<svg viewBox="0 0 576 72" preserveAspectRatio="none" aria-hidden="true"><path stroke="currentColor" stroke-width="2.2" stroke-linecap="round" d="'+trace+'"/></svg>';
    const colored=stage.firstChild.cloneNode(true);colored.classList.add('ear-ink');
    const handles=['选段起点','选段终点'].map((name,i)=>{
      const h=node('span','ear-knob ear-knob-'+i);h.tabIndex=0;
      h.setAttribute('role','slider');h.setAttribute('aria-label',name);h.dataset.endpoint=i;
      return h;
    });
    stage.append(shade,colored,cursor,...handles);
    let lo=0,hi=duration,rate=1,timeNow=0,drag=null;
    let play=null,raf=0,serial=0,started=false;
    function preset(i) {
      if(i<0) return setRange(0,duration);
      setRange(edges[i],edges[i+1]);
    }
    const tabs=[button('','整段',()=>preset(-1))];
    if(cuts.length)cuts.concat([peaks.length]).forEach((e,i)=>tabs.push(button('','第 '+(i+1)+' 段',()=>preset(i))));
    else tabs.push(button('','中间部分',()=>setRange(duration*.2,duration*.8)));
    pieces.append(...tabs);
    const rateOptions=[.65,.8,1];
    const rateBtns=rateOptions.map(v=>button('',v===1?'原速':v+'×',()=>{
      stop();rate=v;sync();status.textContent=v===1?'下次按原速播放。':'已调慢，下一遍可以听清细节。';
    }));
    speeds.append(...rateBtns);
    const playBtn=button('ear-start','',()=>play?stop('已停止。可以调整蓝色选段。'):begin('clip'));
    const compareBtn=button('ear-alt','前后对照',()=>begin('contrast'));
    const copyBtn=button('ear-alt','留白跟读',()=>begin('echo'));
    actions.append(playBtn);
    if(!tone)actions.append(copyBtn);
    actions.append(compareBtn);
    const speedLabel=node('span','','速度');
    options.append(speedLabel,speeds);
    panel.append(head,stage,caption,pieces,options,actions,status);
    // Visual positions use the WAV timebase. The original reviewed MP3 may
    // have a small padding difference, so clamp the final stop to its end.
    const fmt=t=>t.toFixed(2)+' 秒';
    const pct=t=>100*t/duration+'%';
    const whole=()=>lo===0&&hi===duration;
    const near=(a,b)=>Math.abs(a-b)<.00001;
    function updateCursor(t){
      timeNow=Math.min(duration,Math.max(0,t));
      cursor.style.left=pct(timeNow);
      time.textContent=timeNow.toFixed(2)+' / '+fmt(duration);
    }
    function sync(){
      shade.style.left=pct(lo);shade.style.right=pct(duration-hi);
      colored.style.clipPath='inset(0 '+pct(duration-hi)+' 0 '+pct(lo)+')';
      for(const [i,h] of handles.entries()){
        const v=i?hi:lo;
        h.style.left=pct(v);
        h.setAttribute('aria-valuemin',(i?lo+min:0).toFixed(3));
        h.setAttribute('aria-valuemax',(i?duration:hi-min).toFixed(3));
        h.setAttribute('aria-valuenow',v.toFixed(3));
        h.setAttribute('aria-valuetext',fmt(v));
      }
      caption.textContent='拖动两端选取 · '+lo.toFixed(2)+' – '+fmt(hi);
      tabs.forEach((b,i)=>{
        const on=!i?whole():cuts.length?near(edges[i-1],lo)&&near(edges[i],hi):near(lo,duration*.2)&&near(hi,duration*.8);
        b.setAttribute('aria-pressed',String(on));
      });
      rateBtns.forEach((b,i)=>b.setAttribute('aria-pressed',String(rate===rateOptions[i])));
      playBtn.textContent=play?'停止':whole()?'听整段':'听选段';
      compareBtn.textContent=whole()?'慢速对照':'放回整段';
      panel.classList.toggle('ear-playing',!!play);
    }
    function setRange(a,b){
      stop();
      lo=Math.max(0,Math.min(a,duration-min));
      hi=Math.max(lo+min,Math.min(b,duration));
      updateCursor(lo);sync();
      status.textContent=whole()?(cuts.length?'小段按声音停顿划分，可以自己调整。':'试试慢速听，再用原速对照。'):
        '已选 '+fmt(hi-lo)+'。'+(tone?'比较它在完整录音中的位置。':'跟读时会留一段安静时间，再播放原声。');
    }
    function nudge(i,value){
      if(i)setRange(lo,Math.max(lo+min,value));
      else setRange(Math.min(value,hi-min),hi);
    }
    handles.forEach((h,i)=>h.addEventListener('keydown',e=>{
      const step=e.shiftKey ? .5 : .05;
      const v=i?hi:lo;
      const next={ArrowLeft:v-step,ArrowDown:v-step,ArrowRight:v+step,ArrowUp:v+step,Home:0,End:duration}[e.key];
      if(typeof next==='number'){e.preventDefault();nudge(i,next)}
    }));
    stage.addEventListener('pointerdown',e=>{
      if(e.button!==0||drag)return;
      const r=stage.getBoundingClientRect(),t=(e.clientX-r.left)/r.width*duration;
      let index=e.target.dataset.endpoint;
      if(index===undefined)index=Math.abs(t-lo)<=Math.abs(t-hi)?0:1;
      else if((hi-lo)*r.width/duration<32)index=t<(lo+hi)/2?0:1;
      drag={index:+index,id:e.pointerId,left:r.left,width:r.width};
      stage.setPointerCapture(e.pointerId);e.preventDefault();
      if(e.target.dataset.endpoint===undefined)nudge(+index,t);
    });
    stage.addEventListener('pointermove',e=>{
      if(drag&&drag.id===e.pointerId)nudge(drag.index,(e.clientX-drag.left)/drag.width*duration);
    });
    for(const type of ['pointercancel','pointerup','lostpointercapture'])
      stage.addEventListener(type,e=>{if(e.pointerId===drag?.id)drag=null});
    function stop(message){
      serial++;cancelAnimationFrame(raf);
      play=null;started=false;panel.classList.remove('ear-rest');
      player.pause();player.playbackRate=1;
      if(stopActive===stop)stopActive=null;
      if(message)status.textContent=message;
      sync();
    }
    function begin(mode){
      if(stopActive)stopActive('已停止。');
      const clip={from:lo,to:hi,speed:rate,text:whole()?'完整听一遍。':'听你选的这一段。'};
      const queue=[clip];
      if(mode==='echo'){
        queue.push({rest:Math.max(1.5,(hi-lo)/rate+.8),text:'轮到你读，设备不会录音。'});
        queue.push({...clip,speed:1,text:'听原速，和刚才的跟读比较。'});
      }else if(mode==='contrast'){
        if(whole()){
          clip.speed=rate===1 ? .8 : rate;clip.text='先听慢速。';
          queue.push({...clip,speed:1,text:'再听一次原速。'});
        }else queue.push({from:0,to:duration,speed:1,text:'回到完整录音，留意蓝色选段的前后。'});
      }
      play={queue,index:-1,mode};
      stopActive=stop;sync();advance();
    }
    function advance(){
      if(!play)return;
      serial++;cancelAnimationFrame(raf);player.pause();
      const ticket=serial,item=play.queue[++play.index];
      if(!item){
        const msg=play.mode==='echo'?'跟读结束。再听一遍，比较节奏与停顿。':
          play.mode==='contrast'?'两遍对照结束。可以调整选段再听。':'播放结束。拖动两端，只听需要的部分。';
        return stop(msg);
      }
      started=false;
      status.textContent=item.text;
      panel.classList.toggle('ear-rest',!!item.rest);
      if(item.rest){
        const until=performance.now()+item.rest*1000;
        const wait=()=>{
          if(ticket!==serial||!play)return;
          if(!panel.isConnected)return stop();
          const remaining=until-performance.now();
          if(remaining<=0)return advance();
          status.textContent=item.text+' '+Math.ceil(remaining/1000)+' 秒';
          updateCursor(hi-(hi-lo)*remaining/(1000*item.rest));
          raf=requestAnimationFrame(wait);
        };
        wait();return;
      }
      player.preservesPitch=true;player.playbackRate=item.speed;
      player.currentTime=item.from;updateCursor(item.from);
      const tick=()=>{
        if(ticket!==serial||!play)return;
        if(!panel.isConnected)return stop();
        if(started&&!player.seeking){
          updateCursor(player.currentTime);
          if(player.currentTime>=item.to)return advance();
        }
        raf=requestAnimationFrame(tick);
      };
      const fail=()=>{if(ticket===serial)stop('播放未能开始。请检查本地录音是否完整，再点播放。')};
      player.play().then(()=>{if(ticket===serial){started=true;tick()}},fail);
    }
    player.addEventListener('ended',()=>{if(play&&started&&player.ended)advance()});
    player.addEventListener('timeupdate',()=>{
      if(!play||!started||player.seeking)return;
      const step=play.queue[play.index];
      if(!panel.isConnected)stop();
      else if(!step.rest&&player.currentTime>=step.to)advance();
    });
    player.addEventListener('error',()=>{
      stop('录音未能载入。请确认已解压完整离线包。');
      player.classList.remove('ear-source');player.controls=true;
    },{once:true});
    quiz.append(panel);
    player.classList.add('ear-source');
    preset(-1);
  }
  return {mount};
})();
