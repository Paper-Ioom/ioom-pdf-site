// The terminal is a local animation. Nothing entered here is sent to a shell.
function setupUsage(stage,say,sound,keyClick,reduced){
  const $=id=>document.getElementById(id);
  const commands=$('commands'), picture=$('usageFigure'), toggle=$('usageToggle');
  const desk=$('desk'), talk=$('talk'), tabs=[...document.querySelectorAll('[data-recipe]')];
  const repository='https://github.com/theorionaltas/ioom-pdf', version='0.1.9';
  const cli='.build/release/ioom-pdf ../paper.pdf';
  const shell=[
    ['clone','git clone -b v'+version+' '+repository+'.git','folder',1500],
    ['cd','cd ioom-pdf','folder',350],
    ['build','swift build -c release','binary',1850]
  ];
  // A wrapped line is still a single command, including the Markdown flags.
  const recipes={
    json:[...shell,['json',cli,'json',1300]],
    markdown:[...shell,['markdown',cli+' -o ../paper.md --layout-pdf ../layout.pdf','markdown',1500]],
    latex:[...shell,['worker','python3 tools/install_formula_ocr.py','worker',1800],
      ['latex',cli+' --latex -o ../paper-latex.json','latex',1650]],
    swift:[
      ['package',repository+'.git','package',900],
      ['imports','import Foundation','package',0],
      ['imports','import IoomPDF','package',0],
      ['open','let url = URL(fileURLWithPath: "/path/to/paper.pdf")','document',0],
      ['open','let document = try PaperDocument(url: url)','document',0],
      ['parse','let article = try document.parseArticle()','article',0],
      ['parse','let json = try JSONEncoder().encode(article)','json',1600]
    ]
  };

  // Use the original, asymmetric outlines without the opening scene's live transforms.
  for(const root of [desk,toggle]){
    for(const id of ['ear0','ear1','skull','eye0','eye1','cheeks','nose']){
      const shape=document.createElementNS('http://www.w3.org/2000/svg','path');
      shape.setAttribute('d',stage.contentDocument.getElementById(id).getAttribute('d'));
      const face=['eye0','eye1','cheeks','nose'].includes(id);
      shape.setAttribute('fill',face && id!=='nose'?'white':'black');
      if(id.startsWith('eye')) shape.classList.add('desk-eye');
      root.querySelector(face?'.bear-face':'.bear-shape').append(shape);
    }
  }
  const icons={
    folder:'<path class="paper" d="M22 105L18 36Q18 29 24 29L66 27L78 39L148 36Q155 36 155 44L151 115L25 117Z"/>'+
      '<path class="paper" d="M43 68L38 19L115 10L132 23L137 79Z"/><path d="M115 10L116 26L131 23M53 34L100 28M55 44L113 37"/>'+
      '<path class="paper" d="M25 116L11 55Q10 49 17 49L143 46L152 115Z"/><path d="M70 71L57 83L70 94M97 70L109 81L97 93M89 66L79 97"/>',
    binary:'<path class="paper" d="M18 31Q18 22 28 22L146 19Q157 19 157 30L159 105Q159 114 149 114L30 117Q20 117 20 107Z"/>'+
      '<path d="M30 32h1m9 0h1m9 0h1"/><path class="solid" d="M20 43L157 40L159 105Q159 114 149 114L30 117Q20 117 20 107Z"/>'+
      '<path stroke="white" stroke-width="5" d="M46 63L65 79L47 95M79 94L109 93"/>',
    json:'<path d="M80 43Q68 42 69 55T59 68Q70 69 69 80T80 93M99 43Q111 42 110 55T120 68Q109 69 110 80T99 93" stroke-width="4"/><path d="M84 68h1m5 0h1m5 0h1"/>',
    markdown:'<path d="M58 82V54L70 70L81 53V82M104 52V81M92 69L104 82L116 68" stroke-width="5"/>',
    latex:'<path d="M83 50V44H57L72 67L57 90H84V84M93 63Q100 54 105 68T118 76M93 77Q99 83 105 69T117 61M109 45Q118 34 119 44L109 53H121"/>',
    document:'<path d="M59 41H91M59 54H116M59 65H114M59 76H78M59 87H76M88 76H116V98H88Z"/>'
  };
  function illustration(id){
    if(id==='folder'||id==='package') return icons.folder;
    if(id==='binary') return icons.binary;
    const symbol=icons[id==='worker'?'latex':id] || icons.document;
    return '<path class="paper" d="M54 12L142 23L130 124L43 114Z"/>'+
      '<path class="paper" d="M29 22L113 12L128 111L43 123Z"/>'+
      '<g transform="rotate(-3 88 66)"><path class="paper" d="M42 10L111 9L134 31L133 119L42 118Z"/>'+
      '<path d="M111 10L111 32L133 31"/>'+symbol+'</g>';
  }
  let mode='json', listing=false, frame, phase, index, elapsed, last, beat, line, feedback;
  let shown=-1, finished=true;
  const text=()=>siteLanguage.catalog.usageText;
  const rows=()=>recipes[mode];
  const swift=()=>mode==='swift';
  function speak(key){
    line=key;
    say(text()[key]);
  }
  function title(){
    const message=text()[listing?'play':'list'];
    toggle.title=message;
    toggle.setAttribute('aria-label',message);
    toggle.setAttribute('aria-pressed',String(listing));
    $('terminalTitle').textContent=(swift()?'main.swift':'Terminal')+' · '+text()[listing?'listTitle':'demoTitle'];
    $('runtime').textContent='macOS 13+ · Swift 5.9+'+(mode==='latex'?' · Python 3.11+':'');
    $('usageDocs').href=repository+'/tree/v'+version+(swift()?'#swift-integration':'#quick-start');
  }

  // Keep the actual file list separate from the temporary build/processing sketch.
  const results={
    json:['paper.json'],markdown:['paper.md','paper-assets/','layout.pdf'],latex:['paper-latex.json']
  };
  const swiftValues=['IoomPDF','Foundation','IoomPDF','url','PaperDocument','PaperArticle','Data'];
  // Route the pen from the actual code row to the illustration. Both ends
  // can move when the window changes size or a long command wraps.
  function route(){
    const svg=picture.querySelector('.link-ink');
    if(!svg || !picture.clientWidth) return;
    const pane=commands.getBoundingClientRect();
    const row=commands.children[shown]?.querySelector('code').getBoundingClientRect();
    const image=picture.querySelector('.result-ink').getBoundingClientRect();
    const box=picture.getBoundingClientRect();
    const y=row?Math.max(pane.top,Math.min(pane.bottom,row.top+row.height/2)):pane.top+pane.height/2;
    const end=image.top+image.height*.55;
    const dx=Math.max(24,image.left-box.left-29);
    const dy=end-y;
    svg.style.top=(y-box.top)+'px';
    const tip=Math.min(13,dx*.19);
    const path=Math.abs(dy)<28 && dx>60
      ? 'M0 0c25 16 47 2 39 -12C31 -22 20 2 44 5Q'+(dx*.77)+' 10 '+dx+' '+dy
      : 'M0 0C'+(dx*.48)+' 2 '+(dx*.48)+' '+(dy-3)+' '+dx+' '+dy;
    svg.children[0].setAttribute('d',path);
    svg.children[1].setAttribute('d','M'+(dx-tip)+' '+(dy-tip*.64)+'L'+dx+' '+dy+'l-'+tip+' '+tip*.68);
  }
  new ResizeObserver(route).observe($('workbench'));
  commands.addEventListener('scroll',route);
  function show(at,complete=true){
    shown=at;
    finished=complete;
    const last=at===rows().length-1;
    const step=rows()[at];
    let art, entries, active;
    if(swift()){
      art=at<0?'package':step[2];
      entries=at<0?['main.swift']:[swiftValues[at]];
      active=0;
    }else{
      art=at<0?'document':step[2];
      entries=['paper.pdf'];
      if(at>0 || (at===0 && complete)) entries.push('ioom-pdf/');
      active=last && complete?2:entries.length-1;
      if(last && complete) entries.push(...results[mode]);
    }
    if(picture.dataset.art!==art){
      picture.dataset.art=art;
      picture.innerHTML='<svg class="link-ink" aria-hidden="true">'+
        '<path pathLength="1"/><path pathLength="1"/></svg>'+
        '<figure><svg class="result-ink" aria-hidden="true" viewBox="0 0 176 140">'+
        '<path class="shade" d="M15 123Q91 113 160 123Q177 132 72 131L15 123Z"/>'+
        illustration(art)+'<path class="rays" d="M24 17L16 9M15 28L5 25M150 14L157 5M159 22L169 17"/></svg>'+
        '<figcaption><span class="result-note"></span><ul></ul></figcaption></figure>';
    }
    picture.classList.toggle('busy',!complete);
    picture.querySelector('.result-note').textContent=text()[at<0?'input':step[0]+(complete?'Label':'Run')];
    const list=picture.querySelector('ul');
    while(list.children.length>entries.length) list.lastChild.remove();
    entries.forEach((name,i)=>{
      const item=list.children[i]||document.createElement('li');
      item.classList.toggle('primary',i>=active);
      if(item.textContent===name) return;
      const glyph=swift()?'<path d="M6 4L2 8L6 12M10 4L14 8L10 12"/>':
        name.endsWith('/')?'<path d="M1 3H6L8 5H15L14 13H2Z"/>':
        '<path d="M3 1H10L13 4V15H3ZM9 1V5H13M6 8H10M6 11H9"/>';
      item.innerHTML='<svg viewBox="0 0 16 16" aria-hidden="true">'+glyph+'</svg>';
      item.append(name);
      if(!item.parentNode) list.append(item);
    });
    route();
  }

  function phaseTo(next){
    phase=next;
    elapsed=0;
    desk.dataset.phase=commands.dataset.phase=next;
  }
  function makeLine(){
    const [key]=rows()[index];
    const row=document.createElement('div');
    row.className='transcript';
    row.innerHTML='<div class="input-line"><span aria-hidden="true"></span><code></code></div><div class="response"></div>';
    row.firstChild.firstChild.textContent=swift()?String(index+1):'>';
    commands.append(row);
    if(!swift() || index===0 || rows()[index-1][0]!==key) speak(key);
    beat=0;
    phaseTo('typing');
  }
  function response(){
    const row=commands.lastElementChild;
    const [key,,,duration]=rows()[index];
    if(!duration) return;
    const running=phase==='running';
    row.lastChild.textContent=running?text()[key+'Run']+'…':text()[key+'Done'];
    if(running){
      const meter=document.createElement('span');
      meter.className='run-meter';
      meter.style.setProperty('--progress',Math.min(1,elapsed/duration));
      row.lastChild.append(meter);
    }
    commands.scrollTop=commands.scrollHeight;
  }
  function tick(now){
    const dt=Math.min(80,now-last);
    last=now;
    elapsed+=dt;
    const [,code,,duration]=rows()[index];
    if(phase==='ready' && elapsed>=beat){
      makeLine();
    }else if(phase==='typing'){
      const field=commands.lastElementChild.querySelector('code');
      const count=Math.min(code.length,Math.floor(elapsed/32));
      if(count>field.textContent.length){
        field.textContent=code.slice(0,count);
        commands.scrollTop=commands.scrollHeight;
        if(elapsed>=beat){
          keyClick(-.18,.83);
          beat+=105;
        }
      }
      if(elapsed>code.length*32+70) phaseTo('enter');
    }else if(phase==='enter'){
      if(elapsed-dt<146 && elapsed>=146) sound('tap',-.12,.95);
      if(elapsed>=325){
        if(duration){
          phaseTo('running');
          show(index,false);
          response();
        }else phaseTo('pause');
      }
    }else if(phase==='running'){
      commands.lastElementChild.querySelector('.run-meter').style.setProperty('--progress',Math.min(1,elapsed/duration));
      if(elapsed>=duration){
        phaseTo('pause');
        response();
        show(index);
      }
    }else if(phase==='pause' && elapsed>=(duration?500:140)){
      if(index===rows().length-1){
        phaseTo('done');
        speak(mode+'Summary');
        return;
      }
      index++;
      makeLine();
    }
    frame=requestAnimationFrame(tick);
  }

  function clearFeedback(){
    clearTimeout(feedback);
    commands.querySelector('.copied')?.classList.remove('copied');
    $('copyStatus').textContent='';
  }
  async function copyLine(button,code){
    sound('tap',0,.72);
    let copied=false;
    try{
      await navigator.clipboard.writeText(code.textContent);
      copied=true;
    }catch{
      if(!code.isConnected) return;
      const range=document.createRange();
      range.selectNodeContents(code);
      const selection=window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      try{copied=document.execCommand('copy')}catch{}
      if(copied) selection.removeAllRanges();
    }
    if(!button.isConnected) return;
    clearFeedback();
    button.classList.toggle('copied',copied);
    $('copyStatus').textContent=copied?siteLanguage.catalog.copied:siteLanguage.catalog.manualCopy;
    feedback=setTimeout(clearFeedback,1650);
  }
  function buildList(){
    rows().forEach(([key,source],i)=>{
      const row=document.createElement('div');
      row.className='source-row';
      if(!i || rows()[i-1][0]!==key){
        const comment=document.createElement('div');
        comment.className='source-comment';
        comment.textContent=(swift()?'// ':'# ')+text()[key+'Label'];
        row.append(comment);
      }
      const code=document.createElement('code');
      code.textContent=source;
      const button=document.createElement('button');
      button.type='button';
      button.title=siteLanguage.catalog.copy;
      button.setAttribute('aria-label',siteLanguage.catalog.copy+' · '+source);
      button.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+
        '<path class="sheets" d="M6 15H5Q2 15 3 12V4Q3 2 5 2H14Q16 2 16 5M10 7L19 6Q21 6 21 9V19Q21 21 19 21L10 22Q8 22 8 20L8 9Q8 7 10 7Z"/>'+
        '<path class="check" pathLength="1" d="M3 13L9 19Q14 11 21 5"/></svg>';
      button.onclick=()=>copyLine(button,code);
      row.append(code,button);
      commands.append(row);
      const inspect=()=>{
        if(index===i && line===key) return;
        index=i;
        show(i);
        speak(key);
      };
      row.onmouseenter=button.onfocus=inspect;
    });
  }
  function stop(){
    cancelAnimationFrame(frame);
    clearFeedback();
    talk.classList.remove('at-desk');
    phaseTo('idle');
  }
  function render(delay=0){
    stop();
    talk.classList.add('at-desk');
    tabs.forEach(tab=>tab.setAttribute('aria-pressed',String(mode===tab.dataset.recipe)));
    commands.replaceChildren();
    commands.scrollTop=0;
    title();
    delete picture.dataset.art;
    index=0;
    if(listing){
      phaseTo('list');
      buildList();
      index=rows().length-1;
      show(index);
      speak(mode+'Summary');
    }else if(reduced.matches){
      rows().forEach(([,source],i)=>{
        index=i;
        makeLine();
        commands.lastElementChild.querySelector('code').textContent=source;
        response();
      });
      phaseTo('done');
      show(index);
      speak(mode+'Summary');
    }else{
      phaseTo('ready');
      show(-1);
      speak(mode+'Intro');
      beat=delay+960;
      last=performance.now();
      frame=requestAnimationFrame(tick);
    }
  }
  function localize(){
    if(listing){
      clearFeedback();
      title();
      commands.replaceChildren();
      buildList();
      show(index);
      speak(line);
      return;
    }
    title();
    for(let i=0;i<commands.children.length;i++){
      const key=rows()[i][0], status=commands.children[i].lastChild;
      if(status.textContent && !(i===index && phase==='running')) status.textContent=text()[key+'Done'];
    }
    if(phase==='running') response();
    show(shown,finished);
    speak(line);
  }
  for(const tab of tabs) tab.onclick=()=>{
    sound('tap',0,.56);
    mode=tab.dataset.recipe;
    render();
  };
  toggle.onclick=()=>{
    sound('tap',0,.7);
    listing=!listing;
    render();
  };
  return {render,stop,localize};
}
