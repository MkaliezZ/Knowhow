// Thin convex lens. Distances are measured in focal lengths, from the optical center.
function lensDemo() {
  const box=document.createElement('div');
  box.className='lens-demo';
  box.innerHTML='<div><strong>移动物体</strong><span>绿色为物，橙色为像</span></div>'+
    '<svg viewBox="-275 -86 550 172" role="img" aria-label="凸透镜成像光路图"></svg>'+
    '<label>物距 <input type="range" min="0.5" max="4" step="0.1" value="3"><b></b></label>'+
    '<output aria-live="polite"></output>';
  const slider=box.querySelector('input');
  const svg=box.querySelector('svg');
  const output=box.querySelector('output');
  function draw() {
    const u=slider.valueAsNumber;
    const v=u===1 ? null : u/(u-1);
    const scale=Math.min(76,247/Math.max(u,Math.abs(v)));
    const x=-u*scale, y=-.43*scale, ix=v*scale, iy=-y/(u-1);
    function shape(tag,attrs,text='') {
      const node=document.createElementNS(svg.namespaceURI,tag);
      for(const [name,value] of Object.entries(attrs)) node.setAttribute(name,value);
      node.textContent=text;
      svg.append(node);
    }
    function ray(points,dash='') {
      shape('polyline',{points:points.join(' '),fill:'none',stroke:'#598a94','stroke-width':1.7,'stroke-dasharray':dash});
    }
    function arrow(x,y,color) {
      const tip=Math.sign(y)*Math.min(10,Math.abs(y)/2);
      shape('line',{x1:x,y1:0,x2:x,y2:y,stroke:color,'stroke-width':4});
      shape('path',{d:'M'+x+' '+y+' l-7 '+(-tip)+' h14 Z',fill:color});
    }
    svg.replaceChildren();
    shape('line',{x1:-275,x2:275,y1:0,y2:0,stroke:'#a6bdb8','stroke-width':1.5});
    shape('path',{d:'M0 -79 Q20 0 0 79 Q-20 0 0 -79Z',fill:'#a7dcec',stroke:'#4b97aa'});
    for(const n of [-2,-1,1,2]) {
      shape('circle',{cx:n*scale,cy:0,r:3,fill:'#355e60'});
      shape('text',{x:n*scale,y:n<0?24:-11,'text-anchor':'middle',fill:'#355e60','font-size':18},
        Math.abs(n)===1?'F':'2F');
    }
    // Parallel ray through the far focus, and undeviated ray through the center.
    const end=v>0?ix:2*scale;
    ray([x,y,0,y,end,y*(1-end/scale)]);
    ray([x,y,0,0,end,y*end/x]);
    if(v<0) {
      ray([0,y,ix,iy,0,0],'6 4');
    }
    if(v!==null) arrow(ix,iy,'#d86525');
    arrow(x,y,'#087864');
    box.querySelector('b').textContent=u.toFixed(1)+' f';
    slider.setAttribute('aria-valuetext',u.toFixed(1)+' 倍焦距');
    output.textContent=u===1 ? '物体在焦点上，出射光平行，有限距离内无法接到清晰的像。' :
      (u<1?'正立、放大的虚像':u===2?'倒立、等大的实像':u>2?'倒立、缩小的实像':'倒立、放大的实像')+
      '，像在透镜'+(u<1?'左':'右')+'侧，距离约为 '+Number(Math.abs(v).toFixed(2))+' 倍焦距。';
  }
  slider.oninput=draw;
  draw();
  return box;
}
