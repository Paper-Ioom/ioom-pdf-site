// Original ink sketches. Small drawings share a 120 × 96 artboard.
const engineInk={
  mac:`
    <path class="shade" d="M13 140 Q80 137 204 140 L217 146 Q181 152 45 149 L3 146Z"/>
    <path class="ink" d="M23 106 L21 18 Q20 7 32 7 Q106 5 187 8 Q197 8 196 18 L194 107Z"/>
    <path class="paper" d="M28 14 Q109 12 189 15 L187 99 Q114 97 30 99Z"/>
    <circle cx="108" cy="10.5" r="1.4" fill="white" stroke="none"/>
    <image href="../assets/ioom-logo.svg" x="43" y="30" width="54" height="54"/>
    <path d="M110 38l6 5-6 5 M123 49h11 M110 60l49-1 M110 68l18 1 M135 68h31 M110 77h38"/>
    <path class="paper" d="M23 106 Q110 104 194 107 L215 135 Q218 141 207 142 Q122 145 12 142 Q3 141 5 134Z"/>
    <path d="M6 135 Q123 138 214 135 M85 133l3-6h43l3 6"/>
    <path class="ink" d="M35 111 L182 112 192 124 28 123Z"/>
    <path class="keys" d="M32 115L185 116 M30 119L189 120 M45 110l-5 14 M57 110l-4 14 M69 110l-2 14 M81 110l-2 14 M93 110v9 M105 110v9 M117 110v9 M129 110v9 M141 110l2 15 M154 110l3 15 M166 110l4 15 M177 110l6 15"/>
    <path d="M12 26L4 22M14 17L6 9M203 29L214 20M203 37l12-3"/>`,
  graphics:`
    <path class="shade" d="M22 78l63-8 18 6-71 9Z"/>
    <path class="paper" d="M19 69L17 20 Q52 19 93 15L97 72 21 76Z"/>
    <path d="M26 60Q47 10 85 48 M58 28l26 20M47 26l9 3" />
    <path class="ink" d="M22 57h8v8h-8zM80 44h8v8h-8z"/>
    <circle cx="57" cy="28" r="3.4" class="paper"/>
    <path class="paper" d="M58 55l17 6 21-26-11-9z"/>
    <path class="ink" d="M58 55l-5 13 14-10z M84 27l7-10q3-4 8 0l6 5q2 2-1 6l-9 9z"/>
    <path d="M66 54l18-21 M102 44l9-4 M104 52h10"/>`,
  pdfkit:`
    <path class="shade" d="M28 81l43-7 30 9-58 4Z"/>
    <path class="paper" d="M36 16l50 1-2 61-50 1Z"/>
    <path class="paper" d="M23 13l37-5 15 12 6 53-52 6Z"/>
    <path d="M60 9l1 13 14-2 M33 28l17-2 M34 36l28-3 M35 44l12-1 M36 52l8-1 M37 60l8-1"/>
    <circle cx="71" cy="50" r="22" class="paper"/>
    <circle cx="71" cy="50" r="17"/>
    <path d="M61 47l19-2 M62 54l13-1"/>
    <path class="ink" d="M84 67l6-5 16 14q4 5-3 9-3 1-6-3Z"/>`,
  vision:`
    <g transform="rotate(-4 60 48)">
      <path class="shade" d="M33 12l56 2-1 66-55 1z"/>
      <path class="paper" d="M28 9h56l1 67-56 1Z"/>
      <path d="M38 20h36 M39 26h27 M39 64l35-1"/>
      <path class="ink" d="M43 56l10-22h6l10 22h-6l-2-5H50l-2 5Z"/>
      <path fill="#fff" stroke="none" d="M52 47l4-9 4 9Z"/>
    </g>
    <path d="M17 32V19h13 M87 18h13v13 M17 60v14h13 M100 60v14H87"/>
    <path class="scan" d="M11 47Q56 46 108 47" stroke-width="3.4"/>`,
  formula:`
    <path class="shade" d="M13 72l84-7 10 9-80 7Z"/>
    <path class="paper" d="M12 23Q10 17 19 17L96 14Q103 14 103 20L105 65Q106 72 99 72L20 76Q13 76 13 70Z"/>
    <path d="M13 29l90-3 M20 23h1m6 0h1m6 0h1"/>
    <path d="M52 40v-4l-21 1 12 14-11 13 22-1v-4 M66 45q3-4 5 1t5 7 6-3 M66 53q3 3 6-3t8-7 M82 35q6-5 6 0l-5 5h7"/>
    <path d="M106 12l4-6 M110 21l7-1"/>`,
  terminal:`
    <path class="shade" d="M16 74l85-4 9 8-90 4Z"/>
    <path class="paper" d="M13 23q0-7 7-7l77-2q8 0 8 7l2 48q0 7-7 7l-79 1q-7 0-7-7Z"/>
    <path d="M20 23h1m6 0h1m6 0h1"/>
    <path class="ink" d="M14 30l91-2 2 41q0 7-7 7l-79 1q-7 0-7-7Z"/>
    <path stroke="white" stroke-width="3.6" d="M31 43l12 10-12 9 M51 62h17"/>`,
  app:`
    <path class="ink" d="M33 19Q31 9 42 9l49 2q9 0 9 9l-1 46q0 8-9 8l-51-1z"/>
    <path class="paper" d="M19 29Q18 18 30 18l51 2q9 0 9 9l-1 43q0 10-10 10l-51-1q-10 0-10-9Z"/>
    <path d="M19 32l70 1 M26 25h1m6 0h1m6 0h1"/>
    <image href="../assets/ioom-logo.svg" x="33" y="37" width="42" height="42"/>`,
  library:`
    <path class="shade" d="M18 114L112 79l95 33-99 37Z"/>
    <path class="ink" d="M18 98l92-35 91 33v8l-92 35-91-33Z"/>
    <path class="paper" d="M18 98l92-35 91 33-92 35Z"/>
    <path class="ink" d="M18 72l92-35 91 33v8l-92 35-91-33Z"/>
    <path class="paper" d="M18 72l92-35 91 33-92 35Z"/>
    <path class="ink" d="M18 45l92-35 91 33v8l-92 35-91-33Z"/>
    <path class="paper" d="M18 45Q64 28 110 10L201 43 109 78Z"/>
    <g transform="matrix(1 .35 -1 .37 109 44)" stroke-width="5">
      <path d="M-12-17l-14 17 14 17 M12-17l14 17-14 17 M6-21L-6 21"/>
    </g>
    <path d="M7 52L1 46M15 33l-6-10M201 26l9-11M208 36l9-2"/>`,
  page:`
    <path class="shade" d="M34 87l56-7 6 5-53 5Z"/>
    <path class="paper" d="M29 10l58-2 3 74-58 2Z"/>
    <path d="M38 20l30-1 M38 27l40-1 M39 35l16-1 M39 41l17-1 M40 47l14-1 M40 53h16 M40 60l15-1 M41 66h16 M41 72l10-1 M64 62l16-1 M64 69h13"/>
    <path class="ink" d="M62 35l17-1 1 21-17 1Z"/>`,
  article:`
    <path class="shade" d="M37 82h55l14 4-65 2Z"/>
    <path class="paper" d="M46 13l54 9-11 61-54-6Z M34 10l55 4-5 67-53-3Z"/>
    <path class="paper" d="M20 15l55-6 6 68-54 6Z"/>
    <path d="M32 29l27-3M33 37l35-4 M33 44l32-3 M34 51l18-2 M35 61l33-3 M36 68l25-3"/>
    <path class="ink" d="M55 12l2 14 4-5 6 4-2-15Z"/>`,
  layout:`
    <path class="paper" d="M25 10l66-1 2 76-67-1Z"/>
    <path class="ink" d="M33 18l49-1v6l-49 1Z"/>
    <path d="M35 31h18v24H35z M36 62h17v13H36z M65 30h18v12H65z M65 49h18v26H65z"/>
    <path d="M59 28v50" stroke-dasharray="3 4" stroke-width="1.5"/>
    <path d="M38 37h11m-11 5h9m-9 5h10 M69 56h11m-11 5h9m-9 5h10" stroke-width="1.5"/>`,
  book:`
    <path class="ink" d="M11 23l47 4 49-6 2 51-50 8-47-7Z"/>
    <path class="paper" d="M15 18Q38 11 59 24Q77 12 102 16L104 66Q80 61 59 75Q39 63 16 67Z"/>
    <path d="M59 24v50 M24 29q13-3 26 4 M24 37q13-3 26 4 M25 46q12-4 24 3 M25 54q11-3 18 0 M68 32q10-6 24-5 M68 40q10-6 24-5 M68 48q11-6 24-5 M68 56l13-5"/>
    <path class="ink" d="M85 16v14l5-5 4 4V15Z"/>`,
  export:`
    <path class="paper" d="M45 8l53 5-6 62-53-6Z"/>
    <path d="M76 37l6 8 8-7M83 26l-1 19 M76 53l12 1"/>
    <path class="paper" d="M16 25l51-6 6 61-50 6Z"/>
    <path d="M38 36q-8 1-6 9t-4 9q7 0 7 6t8 7 M50 35q8 0 8 7t6 8q-6 2-5 8t-5 8" stroke-width="3.4"/>`
};

function setupEngine(tour,say,sound,reduced){
  const board=document.getElementById('diagram');
  const tabs=[...document.querySelectorAll('[data-map]')];
  const subjects={
    frameworks:['mac','graphics','pdfkit','vision','formula'],
    architecture:['terminal','app','library','page','article'],
    workflow:['pdfkit','vision','layout','book','export']
  };
  // Locations are percentages of the board, in narration order.
  const left=[[14,24],[14,76]], right=[[86,24],[86,76]], middle=[50,50];
  const positions={
    frameworks:[middle,...left,...right],
    architecture:[...left,middle,...right],
    workflow:[10,30,50,70,90].map(x=>[x,50])
  };
  // Separate strokes keep the head hidden until the pen reaches the tip.
  const branches=[
    ['M370 145C325 140 312 102 326 103C350 105 335 63 221 71','M238 60L218 71 236 81'],
    ['M378 220Q334 274 226 273','M241 262L222 273 241 283']
  ];
  const inputs=[
    ['M218 71Q320 65 374 139','M355 133L375 141 374 121'],
    ['M219 274Q310 286 375 225','M356 227L376 223 373 242']
  ];
  const outputs=[
    ['M630 146Q683 49 774 49','M756 38L778 49 759 59'],
    ['M630 219C681 258 701 233 688 223C669 208 663 252 774 252','M758 241L778 252 758 262']
  ];
  const steps=Array.from({length:4},(_,i)=>{
    const x=170+i*200;
    return ['M'+x+' 148q28 '+(i%2?-12:12)+' 60 0','M'+(x+46)+' 140l15 8-14 10'];
  });
  // Each entry belongs to one speaking stop. The shared API is the meeting
  // point between the two inputs and the two outputs, not a fifth arrow.
  const strokes={
    frameworks:[null,...branches,...outputs],
    architecture:[...inputs,null,...outputs],
    workflow:[null,...steps]
  };
  let topic='frameworks', timer, localize;
  board.addEventListener('animationstart',event=>{
    if(event.target.matches('.wires .shaft') && !board.closest('.leaving')){
      const box=event.target.getBoundingClientRect();
      sound('marker',(box.left+box.width/2)/innerWidth-.5,.56);
    }
  });
  // The rise and the loop share a crest with zero velocity on both sides.
  function emphasize(ink,selected,peak){
    const transform=getComputedStyle(ink).transform;
    for(const a of ink.getAnimations()) if(a.id==='pulse') a.cancel();
    const size=ratio=>({transform:'scale('+(1+(peak-1)*ratio)+')',easing:'ease-in-out'});
    const rise=440;
    ink.animate([{transform},size(selected?1:0)],{
      id:'pulse',duration:selected?rise:360,easing:'cubic-bezier(.32,0,.26,1)'
    });
    if(selected) ink.animate([size(1),size(.45),size(.82),size(.47),size(1)],
      {id:'pulse',delay:rise,duration:2500,iterations:Infinity});
  }
  function stop(){
    clearTimeout(timer);
    for(const a of board.getAnimations({subtree:true})) if(a.id==='pulse') a.cancel();
  }
  function render(delay=0,keep=false){
    if(keep && localize) return localize();
    stop();
    tour.stop();
    const pipeline=topic==='workflow';
    const architecture=topic==='architecture';
    const hubIndex=pipeline?-1:architecture?2:0;
    const prefix=pipeline?'flow':topic;
    let visit, line='Intro';
    function narrate(next){
      line=next;
      const copy=siteLanguage.catalog;
      return say(typeof line==='number'?copy[topic+'Map'][line][2]:copy[prefix+line]);
    }
    for(const tab of tabs) tab.setAttribute('aria-pressed',String(tab.dataset.map===topic));
    board.dataset.topic=topic;
    const nodeTimes=architecture?[0,190,650,1140,1445]:[0,450,755,1060,1365];
    const wires=strokes[topic].map((pair,i)=>pair?
      '<g data-stop="'+i+'"><path class="shaft" pathLength="1" d="'+pair[0]+
      '"/><path class="tip" pathLength="1" d="'+pair[1]+'"/></g>':'').join('');
    board.innerHTML='<svg class="wires" aria-hidden="true" viewBox="0 0 1000 390">'+wires+'</svg>';
    const nodes=subjects[topic].map((icon,i)=>{
      const node=document.createElement('button');
      const hub=i===hubIndex;
      const [x,y]=positions[topic][i];
      node.type='button';
      node.setAttribute('aria-controls','explanation');
      node.className=hub?'drawing hub':'drawing';
      node.style.left=x+'%';
      node.style.top=y+'%';
      node.style.setProperty('--wait',(delay+nodeTimes[i])+'ms');
      node.setAttribute('aria-pressed','false');
      node.innerHTML='<span class="node-ink"><svg class="sketch-icon" aria-hidden="true" viewBox="0 0 '+
        (hub?'220 156':'120 96')+'">'+engineInk[icon]+'</svg>'+
        '<span class="node-name"></span><span class="node-caption"></span></span>';
      node.onclick=()=>{
        clearTimeout(timer);
        sound('tap',x/100-.5,.72);
        if(visit) visit(i);
        else start(i);
      };
      board.append(node);
      return node;
    });
    localize=()=>{
      const copy=siteLanguage.catalog[topic+'Map'];
      board.setAttribute('aria-label',siteLanguage.catalog[topic]);
      nodes.forEach((node,i)=>{
        node.querySelector('.node-name').textContent=copy[i][0];
        node.querySelector('.node-caption').textContent=copy[i][1];
      });
      return narrate(line);
    };
    function focus(i){
      nodes.forEach((node,j)=>{
        const selected=i===j;
        if(selected===(node.getAttribute('aria-pressed')==='true')) return;
        node.setAttribute('aria-pressed',String(selected));
        if(!reduced.matches){
          const peak=j===hubIndex?1.18:pipeline?1.22:1.27;
          emphasize(node.firstElementChild,selected,peak);
        }
      });
    }
    function explain(i){
      // Reveal only the stops the bear actually reaches, even after a redirect.
      nodes[i].classList.add('explained');
      board.querySelector('[data-stop="'+i+'"]')?.classList.add('drawn');
      focus(i);
      return narrate(i);
    }
    function besideIcon(node){
      // Anchor to the unscaled drawing, clear of its arrows and caption.
      const box=node.getBoundingClientRect();
      const icon=node.querySelector('svg');
      const hub=node.classList.contains('hub');
      const h=Math.min(51,board.clientWidth*.05);
      const baseline=hub ? .68 : pipeline ? .74 : .83;
      return {x:box.left+box.width/2-icon.clientWidth*.62-h*.32,
        y:box.top+icon.clientHeight*baseline,h};
    }
    function start(startAt){
      focus(-1);
      visit=tour.guide(nodes,besideIcon,{
        startAt,explain,leave:()=>focus(-1),
        finish(pending){
          visit=null;
          if(pending!=null) return start(pending);
          focus(hubIndex);
          narrate('Summary');
        }
      });
    }
    if(reduced.matches){
      line='Summary';
      focus(hubIndex);
    }
    const duration=localize();
    if(!reduced.matches) timer=setTimeout(()=>start(),Math.max(delay+1900,duration+750));
  }
  for(const tab of tabs) tab.onclick=()=>{
    sound('tap',0,.56);
    tour.switchTo(()=>{
      topic=tab.dataset.map;
      render();
    });
  };
  return {render,stop};
}
