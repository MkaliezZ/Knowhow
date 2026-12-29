// Original inline artwork. Nothing in the learning workspace needs an icon CDN.
const studyArt = (() => {
  const paths = {
    home:'M3 10 12 3l9 7v10H15v-6H9v6H3Z',
    shelf:'M3 4h4v16H3zm6 0h4v16H9zm6 1 4-1 3 15-4 1zM3 8h4m2 8h4',
    bookmark:'M6 4q0-1 1-1h10q1 0 1 1v17l-6-4-6 4Z',
    repeat:'M3 10A9 9 0 1 1 5 18M3 4v6h6m3-3v6l3 2',
    chart:'M4 20v-8h3v8zm7 0V4h3v16zm7 0V9h3v11z',
    search:'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Zm-2 5 6 6',
    next:'M4 12h16m-7-7 7 7-7 7',back:'M20 12H4m7-7-7 7 7 7',down:'m6 9 6 6 6-6',
    chevron:'m9 5 7 7-7 7',close:'M5 5l14 14M5 19 19 5',menu:'M3 6h18M3 12h18M3 18h18',
    book:'M12 6C9 3 5 3 2 4v15c4-1 7-1 10 1 3-2 6-2 10-1V4c-4-1-7-1-10 2v14',
    cap:'m2 9 10-5 10 5-10 5zM6 11v6q6 5 12 0v-6m4-2v8',
    mark:'m5 12 4 4L19 6', external:'M13 3h8v8m0-8L10 14m0-10H4v16h16v-6',
    bulb:'M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9Zm0 3h6m-4 2h2',
    quiz:'M8 5H5a2 2 0 0 0-2 2v13h17V5h-4M8 3h8v4H8zm0 11 3 2 5-5',
    info:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM12 11v6m0-10v.5',
    spark:'M3 12c6-1 7-3 8-9 1 6 2 8 8 9-6 1-7 3-8 9-1-6-2-8-8-9Zm16-9v5m-2.5-2.5h5',
    stack:'m2 7 10-5 10 5-10 5zm0 5 10 5 10-5M2 17l10 5 10-5',
    calendar:'M4 5h16v16H4zm4-3v6m8-6v6M4 11h16',
    refresh:'M3 10a9 9 0 0 1 16-4l2 3m0-6v6h-6m6 5a9 9 0 0 1-16 4l-2-3m0 6v-6h6',
    atom:'M21 6C16 2 1 14 3 18s23-6 18-12ZM3 6c5-4 20 8 18 12S-2 12 3 6Zm10 6a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z',
    flask:'M8 3h8m-6 0v7L4 19q-1 2 2 2h12q3 0 2-2l-6-9V3M7 14h10',
    leaf:'M5 18C-1 5 13 6 20 2c1 14-4 21-15 16ZM2 22 15 9',
    globe:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM2 12h20M12 2q-9 10 0 20 9-10 0-20Z',
    language:'M2 5h12M8 2v3m3 0Q10 13 3 17m2-9q2 5 7 7m0 6 5-13 5 13m-8-4h6',
    ruler:'M3 15 15 3l6 6L9 21Zm4-4 3 3m0-6 2 2m1-5 3 3'
  };
  const icon = name => '<svg aria-hidden="true" class="glyph" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[name]+'"/></svg>';
  const logo = '<svg aria-hidden="true" viewBox="0 0 40 40" width="36" height="36"><rect width="40" height="40" rx="12" fill="#0c645e"/><path fill="#fff" d="M9 10c4 0 7 1 10 4v17c-3-3-6-4-10-4zm22 1c-4 1-7 2-10 6v14c3-3 6-4 10-4z"/><path fill="#ffd071" d="M25 4c.5 5 1.5 6 6 7-4.5.5-5.5 2-6 6-1-4-2-5.5-6-6 4-1 5-2 6-7"/></svg>';
  const art = {
    物理:'<g transform="rotate(-20 50 50)"><g fill="none" stroke="#2476ac" stroke-width="3"><ellipse cx="50" cy="50" rx="41" ry="16"/><ellipse cx="50" cy="50" rx="41" ry="16" transform="rotate(60 50 50)"/><ellipse cx="50" cy="50" rx="41" ry="16" transform="rotate(120 50 50)"/></g><circle fill="#1163a0" cx="50" cy="50" r="10"/><circle fill="#81def3" cx="47" cy="47" r="4"/><circle fill="#ffad43" cx="84" cy="59" r="6"/><circle fill="#32a6d4" cx="31" cy="14" r="5"/></g>',
    化学:'<g transform="rotate(12 50 50)" stroke="#7951b7" stroke-linejoin="round"><path fill="#fffbff" stroke-width="3" d="M37 16h26v7h-4v20l23 35q4 9-6 9H24q-10 0-6-9l23-35V23h-4Z"/><path fill="#a884ed" stroke="none" d="M36 57q8-7 16-2t13 3l13 21q2 4-4 4H26q-6 0-4-4Z"/><path stroke="#6845a7" stroke-width="3" d="M41 23h18M49 33h9m-6 7h6"/><g fill="white" stroke="none"><circle cx="51" cy="67" r="5"/><circle cx="36" cy="74" r="3"/></g></g><circle fill="#9773de" cx="34" cy="23" r="5"/><circle fill="#f1a041" cx="46" cy="8" r="4"/>',
    生物:'<path fill="#2d9276" d="M43 66Q35 26 87 10q9 59-44 56"/><path fill="#73b860" d="M43 78Q5 83 7 38q37-2 36 40"/><g fill="none" stroke-linecap="round" stroke-width="3"><path stroke="#176f52" d="M39 91Q38 59 68 34M41 82 22 56"/><path stroke="#bee9ab" d="M51 60 75 26M53 57l2-19m4 10 15-4"/><path stroke="#e6f9b9" d="m35 75-14-20m10 15-10-3"/></g><circle fill="#ffb447" cx="25" cy="22" r="6"/>',
    地理:'<g transform="rotate(18 50 46)"><circle cx="50" cy="46" r="31" fill="#61bfcc"/><path fill="#138877" d="M20 41q5-25 30-26l10 4-4 8-13 2-4 7-8 1-1 8Zm29 2 13-7 15 8-7 5-5 7-7 1-3 12-7-10-5-9Zm-23 4 11 4 1 9-4 5z"/><path d="M50 8a38 38 0 0 1 0 76M50 6v9m0 62v8" stroke="#ae6228" stroke-width="3.5" stroke-linecap="round" fill="none"/></g><path fill="#ce7e38" d="M45 81h9v7H45zm-9 7h27q6 1 6 6H30q0-5 6-6"/>'
  };
  function badge(subject) {
    const glyph = {物理:'atom',化学:'flask',生物:'leaf',地理:'globe',数学:'ruler',科学:'bulb',语文:'book',英语:'language'}[subject] || 'book';
    return art[subject] ? '<svg class="art" viewBox="0 0 100 100" aria-hidden="true">'+art[subject]+'</svg>' : icon(glyph);
  }
  function sky() {
    let stars='', trees='';
    for(let i=0;i<69;i++) stars+='<circle cx="'+(36+((i*257)%621))+'" cy="'+((i*i*13+i*41)%201)+'" r="'+(i%3*.31+.53)+'" opacity="'+(.34+i%4*.16)+'"/>';
    for(let i=0;i<22;i++) trees+='<use href="#pine" transform="translate('+(47+i*31)+' '+(288-Math.round(30*Math.cos(i*.34)))+') scale('+(.45+((i*5)%9)/10+Math.max(i-16,0)*.1)+')"/>';
    return `<svg class="sky" aria-hidden="true" viewBox="0 0 660 280" preserveAspectRatio="xMaxYMid slice">
      <defs>
        <linearGradient id="sky" x2=".25" y2="1"><stop stop-color="#0b414e"/><stop offset=".46" stop-color="#14636d"/><stop offset="1" stop-color="#90d0b3"/></linearGradient>
        <radialGradient id="glow"><stop stop-color="#ffe8a1" stop-opacity=".76"/><stop offset="1" stop-color="#ffd269" stop-opacity="0"/></radialGradient>
        <linearGradient id="tube" x2="0" y2="1"><stop stop-color="#fffce1"/><stop offset=".52" stop-color="#ffe5a0"/><stop offset=".56" stop-color="#f7b550"/><stop offset="1" stop-color="#dc7d30"/></linearGradient>
        <linearGradient id="planet" x2="1" y2=".4"><stop stop-color="#fff4c2"/><stop offset="1" stop-color="#f1ab54"/></linearGradient>
        <path id="pine" d="M0 0v-78L-10-45l5-3-11 21 8-3-14 22L0-13 20-8 7-30l8 3L6-47l5 3L0-78Z"/>
        <path id="spark" d="M0-8Q1-1 7 0 1 1 0 8-1 1-7 0-1-1 0-8Z"/>
      </defs>
      <rect width="660" height="280" fill="url(#sky)"/>
      <ellipse cx="494" cy="205" rx="252" ry="154" fill="url(#glow)"/>
      <g fill="#fff9cf">${stars}<use href="#spark" x="255" y="62"/><use href="#spark" x="482" y="25"/><use href="#spark" x="623" y="87"/><use href="#spark" x="312" y="130"/></g>
      <g fill="none" stroke="#dbf6d9" opacity=".55"><path d="M65 176 Q178 97 302 86T640 99" stroke-dasharray="4 8"/><path d="m230 115 78-45-16-30 53-13 31 30 29-21" stroke-width=".9"/></g>
      <g fill="#a7e5cd">${[[230,115],[308,70],[292,40],[345,27],[376,57],[405,36]].map(p=>'<circle cx="'+p[0]+'" cy="'+p[1]+'" r="2.6"/>').join('')}</g>
      <g transform="translate(552 65) rotate(-22)">
        <circle r="38" fill="url(#planet)"/>
        <path d="M-33-18Q-6-25 33-17M-18-32Q11-35 26-26" stroke="#fff3bc" stroke-width="4" fill="none"/>
        <path d="M-38-5C-116 4-48 19 38 10Q95 4 38-5" fill="none" stroke="#ffd68a" stroke-width="6"/>
        <path d="M-63 5C-46 17 43 18 64 3" fill="none" stroke="#ffefb5" stroke-width="2"/>
        <path d="M-30 17Q0 29 30 19" stroke="#e79b50" opacity=".65" stroke-width="5" fill="none"/>
      </g>
      <path fill="#729e91" d="m0 195 86 16 51-19 56-32 44 20 39 9 73-41 41 15 48 8 45-27 37 14 37 18 30-9 73-23v136H0Z"/>
      <path fill="#3a817f" d="m0 223 181-28 47-21 23 18 54 16 74-16 50-12 62 22 76-41 49-11 44 23v107H0Z"/>
      <path fill="#185b64" d="M0 196q120-21 226 12l92 15 116-7 62-12 44-11 63-17 57-13v117H0Z"/>
      <path fill="#0b3d48" d="M0 231q97-32 200-4t211 6l166-12 83-29v88H0Z"/>
      <g fill="#092f3b">${trees}</g>
      <path fill="#082e37" d="m0 256 179-4 70 6 98-15 64 3 107-7 142-7v48H0Z"/>
      <g stroke="#072e3b" stroke-linejoin="round" stroke-linecap="round">
        <path d="M381 167 311 260m70-93 77 94m-77-94-8 106" stroke-width="13"/>
        <path d="m370 180-49 67m71-67 55 69m-66-65-6 79" fill="none" stroke="#e7994d" stroke-width="6"/>
        <path d="M362 145h37v21h-37Z" fill="#74b4ae" stroke-width="4"/>
        <g transform="translate(381 131) rotate(-24)" stroke-width="3">
          <path fill="#467982" d="M-113-7h48V7h-48z"/><rect fill="#0b3641" x="-116" y="-10" width="10" height="20" rx="3"/>
          <rect fill="#86bfb9" x="-91" y="-15" width="66" height="30" rx="5"/>
          <rect fill="url(#tube)" x="-56" y="-23" width="137" height="46" rx="5"/>
          <rect fill="#145462" x="-55" y="-24" width="11" height="48" rx="3"/>
          <rect fill="#174755" x="72" y="-27" width="17" height="54" rx="4"/>
          <path stroke="#98dfd9" stroke-width="3" d="M84-21v39"/>
          <rect fill="#1f6470" x="-6" y="-26" width="15" height="52" rx="2"/>
          <path stroke="#fffbda" stroke-width="3" d="M17-16h45M-35-16h22"/>
          <path d="M-18-24v-12h33v12" stroke-width="5" fill="none"/>
          <rect fill="#f7b450" x="-34" y="-43" width="63" height="11" rx="3"/>
          <path d="M26-44v14" stroke-width="6"/>
        </g>
        <circle cx="381" cy="151" r="17" fill="#133f4d" stroke-width="4"/>
        <circle cx="381" cy="151" r="8" fill="#ffbd63" stroke-width="3"/>
      </g>
    </svg>`;
  }
  return {icon, logo, badge, sky};
})();
