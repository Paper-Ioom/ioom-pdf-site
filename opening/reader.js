// Only the six bundled excerpts are rendered. Keep TeX out of Markdown's
// emphasis and backslash rules, then let the browser lay out native MathML.
function renderExcerpt(article, sample, source) {
  const math=[];
  function markdown(text,inline=false) {
    const body=text.replace(/(\$\$|\$)([\s\S]+?)\1/g,(_,delimiter,formula)=>{
      math.push({formula,displayMode:delimiter==='$$'});
      return '<span data-formula="'+(math.length-1)+'"></span>';
    });
    return inline?marked.parseInline(body):marked.parse(body);
  }
  if(sample==='algorithm'){
    const [title,...steps]=source.trim().split(/\n+/);
    article.innerHTML=markdown('## '+title);
    for(const step of steps){
      const [,number,space,body]=step.match(/^\x60(\d+:)\x60( +)(.*)$/);
      const row=document.createElement('div');
      row.className='step-line';
      row.style.setProperty('--level',((space.length-1)/4*1.3)+'em');
      row.innerHTML='<code>'+number+'</code><span>'+markdown(body,true)+'</span>';
      article.append(row);
    }
  }else article.innerHTML=markdown(source);
  for(const node of article.querySelectorAll('[data-formula]')){
    const {formula,displayMode}=math[node.dataset.formula];
    katex.render(formula,node,{displayMode,output:'mathml',throwOnError:false});
  }
}

function setupReader(player, label, sound, prepareReading, revealReading) {
  const $=id=>document.getElementById(id);
  const dialog=$('zoom'), preview=$('preview'), leaf=$('leaf'), article=$('reading');
  const magnify=$('magnify'), full=$('full'), close=$('dismiss');
  const talk=$('talk'), result=$('result');
  const left=$('leftGrip'), right=left.cloneNode(true);
  right.id='rightGrip';
  left.after(right);
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const mix=(a,b,t)=>a+(b-a)*t;
  const ease=(t,a,b)=>{
    const u=Math.min(1,Math.max(0,(t-a)/(b-a)));
    return u*u*(3-2*u);
  };
  const fade=[...document.querySelectorAll('figcaption,.sketch,footer,.lang,#theme-toggle,#sound-toggle')];
  let time=0, goal=0, frame=0, last=0, start, code, page, margin, expandedRadius, bearSize, bearInset;
  let detail=0, enlarged=false, textCenter;

  function bounds(){
    const rect=preview.getBoundingClientRect();
    const transform=getComputedStyle(preview).transform;
    const matrix=transform==='none'?new DOMMatrix():new DOMMatrix(transform);
    start={x:rect.left+rect.width/2,y:rect.top+rect.height/2,
      w:preview.offsetWidth*Math.hypot(matrix.a,matrix.b),
      angle:Math.atan2(matrix.b,matrix.a)*180/Math.PI};
    result.style.transform='';
    const box=result.getBoundingClientRect();
    code={x:box.left+box.width/2,y:box.top+box.height/2,w:box.width,h:box.height};
    const paperStyle=getComputedStyle($('paper'));
    const ratio=parseFloat(paperStyle.height)/parseFloat(paperStyle.width);
    margin=Math.max(18,Math.min(36,innerWidth*.022,innerHeight*.038));
    expandedRadius=Math.max(54,Math.min(86,Math.min(innerWidth,innerHeight)*.095));
    bearSize=Math.min(98,innerHeight*.115,innerWidth*.071);
    const w=.92*Math.min(innerWidth*.397,(innerHeight-margin*2-56)/ratio);
    page={w,h:w*ratio,x:innerWidth*.267,y:innerHeight/2};
    leaf.style.width=w+'px';
    leaf.style.height=page.h+'px';
    const toolsTop=margin+30;
    dialog.style.setProperty('--tools-top',toolsTop+'px');
    const textTop=toolsTop+53;
    const textHeight=innerHeight-margin-bearSize-40-textTop;
    dialog.style.setProperty('--text-height',textHeight+'px');
    textCenter=textTop+textHeight/2;
    dialog.style.setProperty('--text-center',textCenter+'px');
    // Leave room on the bear's right for the sign to swing around its post.
    bearInset=margin+bearSize*2.06;
    dialog.style.setProperty('--remark-right',(bearInset+bearSize*.57)+'px');
    dialog.style.setProperty('--remark-bottom',(margin+24+bearSize*.57)+'px');
    close.style.width=(bearSize*1.14)+'px';
    close.style.height=(bearSize*.935)+'px';
  }

  // Draw one hand in local coordinates. The other hand mirrors it around the wrist.
  // The fingertips curl toward the thumb and shorten when they hook over the edge.
  function glove(grip,curl){
    const knuckles=[[-24,-1],[-13,4],[0,5],[13,4],[25,0]];
    const lengths=[18,23,25,21];
    let palm='M-24 -1 Q-23-17-5-20 L10-25 Q21-24 24-16';
    const thumbX=mix(39,34,curl), thumbY=mix(-8,-4,curl);
    palm+=' Q'+thumbX+' -20 '+thumbX+' '+thumbY+
      ' Q'+thumbX+' '+(thumbY+7)+' 25 5 L25 0';
    let creases='';
    for(let i=3;i>=0;i--){
      const [x,y]=knuckles[i], width=knuckles[i+1][0]-x;
      const spread=(i-1.5)*3*(1-curl)+curl*3;
      const tip=lengths[i]*(1-.43*curl);
      const tx=x+width/2+spread;
      palm+=' Q'+(tx+width*.61)+' '+tip+' '+tx+' '+tip+
        ' Q'+(tx-width*.60)+' '+tip+' '+x+' '+y;
      if(i) creases+='M'+x+' '+y+' q0 -4 -1 -6';
    }
    grip.querySelector('.palm').setAttribute('d',palm+'Z');
    grip.querySelector('.creases').setAttribute('d',creases);
  }

  function reachFor(grip,side,p,sheet,pull,curl){
    const r=side<0?p.left:p.right;
    grip.setAttribute('opacity',ease(r,0,.05));
    if(!r) return '';

    // Use the same rotated, scaled shoulder joint as the bear's resting arm.
    const tilt=p.tilt*Math.PI/180;
    const joint=(x,y)=>({
      x:p.bx+p.bh*((x-624)*Math.cos(tilt)-(y-639)*Math.sin(tilt))/1018,
      y:p.by+p.bh*((x-624)*Math.sin(tilt)+(y-639)*Math.cos(tilt))/1018
    });
    const shoulder=joint(603+side*140,854);
    const rest=joint(603+side*263,1016);
    const theta=sheet.angle*Math.PI/180;
    const dx=sheet.w*(side<0 ? .04 : .09)*(1-pull), dy=-sheet.h*.49;
    const gx=sheet.x+dx*Math.cos(theta)-dy*Math.sin(theta);
    const gy=sheet.y+dx*Math.sin(theta)+dy*Math.cos(theta);
    const lift=Math.sin(Math.PI*r)*(1-pull);
    const x=mix(rest.x,gx,r)+side*12*lift;
    const y=mix(rest.y,gy,r)-11*lift;
    const size=mix(.13,mix(1.04,.33,pull),r);
    const angle=sheet.angle-side*(23+lift*6-6*curl)*(1-pull);
    const a=angle*Math.PI/180;
    // Aim from the shoulder straight into the rotated cuff. Offset the
    // midpoint slightly perpendicular to that line for a soft bend.
    const wx=x+size*(-side*16*Math.cos(a)+23*Math.sin(a));
    const wy=y+size*(-side*16*Math.sin(a)-23*Math.cos(a));
    const vx=wx-shoulder.x, vy=wy-shoulder.y;
    const length=Math.hypot(vx,vy)||1;
    const nx=vy/length, ny=-vx/length;
    const base=p.bh*.061, tip=mix(base,6.5*size,r);
    const bend=side*Math.min(20,length*.075)*r*(1-pull);
    const point=(t,distance)=>[shoulder.x+t*vx+nx*distance,shoulder.y+t*vy+ny*distance].join(' ');
    const middle=(base+tip)/2;
    const sleeve='M'+point(0,base)+'Q'+point(.5,bend+middle)+' '+point(1,tip)+
      'L'+point(1,-tip)+'Q'+point(.5,bend-middle)+' '+point(0,-base)+'Z';
    const hand=grip.querySelector('.glove');
    hand.setAttribute('transform','translate('+x+' '+y+') rotate('+angle+') scale('+(-side*size)+' '+size+')');
    hand.setAttribute('opacity',ease(r,.04,.23));
    glove(hand,curl);
    return sleeve;
  }

  function paint(){
    const home=player.dockPose;
    const w=innerWidth,h=innerHeight;
    const walk=ease(time,.018,.255);
    const stride=Math.sin(walk*8*Math.PI);
    const pull=ease(time,.637,.795);
    const grow=ease(time,.805,.98);
    const release=1-ease(time,.756,.806);
    const leftReach=ease(time,.25,.393)*release;
    const rightReach=ease(time,.444,.587)*release;
    const claspLeft=ease(time,.386,.442)*release;
    const claspRight=ease(time,.58,.636)*release;
    const reach=Math.max(leftReach,rightReach);
    const look=1.06*ease(time,0,.058)*(1-ease(time,.177,.25))
      -.70*ease(time,.21,.296)*(1-ease(time,.385,.449))
      +.50*ease(time,.40,.478)*(1-ease(time,.57,.644));
    const bh=mix(home.bh,bearSize,grow);
    const width=mix(home.width,w-2*margin,grow);
    const height=mix(home.height,h-2*margin,grow);
    const top=mix(home.top,margin,grow);
    const p={
      width,height,top,radius:mix(home.radius,expandedRadius,grow),
      bx:mix(home.bx,w/2,walk)+grow*(w/2-bearInset),
      by:top+height-bh/2-mix((home.height-home.bh)/2,24,grow)+reach*4-2*Math.abs(stride),
      bh,stride,reach,look,left:leftReach,right:rightReach,
      tilt:stride*4+look*3-4*Math.sin(Math.PI*pull),
      cover:ease(time,.77,.805),
      rest:ease(time,.86,1),fade:ease(time,.62,.77)
    };
    talk.style.visibility=p.cover===1?'hidden':'';
    const tiny=home.height*.65;
    const arc=Math.sin(Math.PI*pull);
    const pw=mix(mix(start.w,tiny*page.w/page.h,pull),page.w,grow);
    const sheet={
      x:mix(mix(start.x,w/2-60,pull),page.x,grow)-26*arc,
      y:mix(mix(start.y,home.by,pull),page.y,grow)-16*arc,
      angle:mix(start.angle,-5,pull)*(1-grow)-7*arc,
      w:pw,h:pw*page.h/page.w
    };
    const scale=mix(1,tiny/Math.max(code.w,code.h),pull);
    const snippet={
      x:mix(code.x,w/2+68,pull)+26*arc,
      y:mix(code.y,home.by,pull)-16*arc,
      angle:5*pull+7*arc,w:code.w*scale,h:code.h*scale
    };
    preview.classList.toggle('taken',pull>0);
    leaf.style.visibility=pull?'visible':'hidden';
    leaf.style.setProperty('--page-radius',Math.min(13,page.w*.025)*grow+'px');
    leaf.style.transform='translate('+(sheet.x-page.w/2)+'px,'+(sheet.y-page.h/2)+'px) rotate('+sheet.angle+'deg) scale('+pw/page.w+')';
    leaf.style.boxShadow='0 5px 26px rgba(0,0,0,'+(.13*(1-pull))+')';
    result.style.transform='translate('+(snippet.x-code.x)+'px,'+(snippet.y-code.y)+'px) rotate('+snippet.angle+'deg) scale('+scale+')';
    result.style.backgroundColor='white';
    result.style.boxShadow='0 0 0 '+(10*claspRight)+'px white,0 6px 25px rgba(0,0,0,'+(.11*claspRight)+')';
    result.style.opacity=1-ease(grow,0,.22);
    // The two sleeves share the bear's outline. Only the gloves sit above the sheets.
    p.sleeves=reachFor(left,-1,p,sheet,pull,claspLeft)+reachFor(right,1,p,snippet,pull,claspRight);
    player.drawReader(p);
    for(const el of fade) el.style.opacity=1-p.fade;
    // Let the text grow from the small sheet while the bear follows the lower rim.
    const dx=(snippet.x-w*.725)*(1-grow), dy=(snippet.y-textCenter)*(1-grow);
    $('readerTools').style.opacity=ease(grow,.72,1);
    article.style.opacity=goal && !dialog.classList.contains('ready') ? 0 : ease(grow,.25,.9);
    article.style.transform='translate('+dx+'px,calc(-50% + '+dy+'px)) scale('+mix(.08,1,grow)+')';
    const sign=ease(time,.89,.99);
    const lean=6*sign+5*Math.sin(Math.PI*ease(time,.916,1));
    close.style.right=(w-p.bx-bearSize*1.72)+'px';
    close.style.bottom=(h-p.by-bh/2-1)+'px';
    close.style.opacity=sign;
    close.style.transform='translateY('+(10*(1-sign))+'px) rotate('+lean+'deg) scale('+sign+')';
  }

  function restore(){
    player.drawReader(null);
    talk.style.visibility='';
    for(const el of fade) el.style.opacity='';
    document.querySelector('.lang').style.opacity=1;
    for(const key of ['transform','backgroundColor','boxShadow','opacity']) result.style[key]='';
    preview.classList.remove('taken');
    preview.style.transform='';
    dialog.close();
    preview.focus({preventScroll:true});
  }
  function tick(now){
    const dt=Math.min(.065,Math.max(0,(now-last)/1000));
    last=now;
    const amount=goal?2.94:1.52;
    const target=enlarged?1:0;
    detail=reduced.matches?target:detail+Math.sign(target-detail)*Math.min(dt/.32,Math.abs(target-detail));
    const zoom=1+1.05*ease(detail,0,1);
    magnify.style.width=zoom*100+'%';
    leaf.scrollLeft=(zoom-1)*page.w*anchorX;
    leaf.scrollTop=(zoom-1)*page.h*anchorY;
    if(!detail || goal){
      const before=time;
      time=reduced.matches?goal:time+Math.sign(goal-time)*Math.min(dt/amount,Math.abs(goal-time));
      if(!reduced.matches){
        if(before<.405 && time>=.405) sound('paper',-.35,.65);
        if(before<.6 && time>=.6) sound('paper',.35,.65);
        if(before<.815 && time>=.815) sound('throw',0,.65);
        if(before>.8 && time<=.8) sound('paper',0,.68);
      }
      paint();
    }
    frame=0;
    if(time!==goal || detail!==target) frame=requestAnimationFrame(tick);
    else if(!goal) restore();
    else if(!dialog.classList.contains('ready')){
      dialog.classList.add('ready');
      article.style.opacity=1;
      revealReading();
    }
  }
  function animate(){
    cancelAnimationFrame(frame);
    last=performance.now();
    tick(last);
  }
  let anchorX=.5,anchorY=.5;
  function rememberScroll(){
    anchorX=leaf.scrollLeft/Math.max(1,leaf.scrollWidth-leaf.clientWidth);
    anchorY=leaf.scrollTop/Math.max(1,leaf.scrollHeight-leaf.clientHeight);
  }
  magnify.onclick=e=>{
    if(!dialog.classList.contains('ready')) return;
    if(!enlarged){
      const rect=leaf.getBoundingClientRect();
      anchorX=e.detail?(e.clientX-rect.left)/page.w:.5;
      anchorY=e.detail?(e.clientY-rect.top)/page.h:.5;
    }else rememberScroll();
    enlarged=!enlarged;
    magnify.setAttribute('aria-pressed',String(enlarged));
    label(magnify,enlarged?'fit':'zoom');
    animate();
  };
  preview.onclick=()=>{
    if(!player.settled || dialog.open) return;
    prepareReading();
    full.src=$('paper').src;
    full.alt=$('paper').alt;
    label(magnify,'zoom');
    magnify.setAttribute('aria-pressed','false');
    preview.style.transform=getComputedStyle(preview).transform;
    bounds();
    for(const a of talk.getAnimations({subtree:true})) a.finish();
    dialog.showModal();
    goal=1;
    animate();
  };
  function dismiss(){
    if(!goal) return;
    if(detail===1) rememberScroll();
    enlarged=false;
    goal=0;
    dialog.classList.remove('ready');
    animate();
  }
  close.onclick=dismiss;
  dialog.addEventListener('cancel',e=>{e.preventDefault();dismiss()});
  dialog.addEventListener('click',e=>{if(e.target===dialog) dismiss()});
  window.addEventListener('resize',()=>{
    if(dialog.open){bounds();paint()}
  });
}
