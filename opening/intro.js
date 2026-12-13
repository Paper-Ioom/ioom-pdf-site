// The presenter speaks about the paper being shown, in the site language.
const talks = {
  zh: {
    summary:"在 Mac 上本地解析论文，按阅读顺序提取双栏正文、图表和公式。\n扫描版 PDF 也能用 OCR 识别，结果可导出为 Markdown 或 JSON。",
    fedbat:'我会先读左栏，再读右栏，按阅读顺序导出 Markdown 或 JSON。开启 LaTeX 识别后，公式也能编辑。',
    kass:'我把标题、作者和所属机构分开提取，保留姓名后的上标，这样就能看出每位作者来自哪里。',
    scan:'这页扫描件没有文字层。我在你的 Mac 上用 OCR 识别正文，再把分散的文字拼成段落。',
    table:'表 1 的两组表头各跨三列。我用 HTML 把它们写进 Markdown，保留每个表头和数据列的对应关系。',
    figure:'我把图 1 单独导出为 SVG。Markdown 里有图片链接和图注，JSON 里记着它们在原页的位置。',
    algorithm:'看右栏的算法 1。我保留了行号和缩进，读到第 4 行的循环时，就能看清哪些步骤在循环里。',
    remarks:{
      fedbat:'瞧，公式也排得整整齐齐！',
      kass:'连名字旁的小上标都在！',
      scan:'这下，扫描件里的字也能复制啦！',
      table:'看，每列都对齐啦！',
      figure:'图和图注，一起带过来啦！',
      algorithm:'缩进一留，循环就好读多了！'
    },
    next:'下一页', dismiss:'返回', zoom:'放大原页', fit:'显示整页'
  },
  en: {
    summary:"Read two-column papers in order and extract figures, tables and equations.\nRun OCR on scans and export Markdown or JSON, all locally on your Mac.",
    fedbat:'I read the left column before the right, then export Markdown or JSON. Enable LaTeX recognition for editable equations.',
    kass:'I separate the title, authors and affiliations. Superscript numbers connect each author to the right institution.',
    scan:'This scan has no text layer. I use OCR on your Mac to read the page and join lines into paragraphs.',
    table:'I keep the two headers in Table 1 aligned with their three columns each by using an HTML table in Markdown.',
    figure:'I saved Figure 1 as an SVG. Markdown links to it and includes the caption. JSON gives their positions on the page.',
    algorithm:'I keep the line numbers and indentation in Algorithm 1. You can see which steps belong to the loop on line 4.',
    remarks:{
      fedbat:'That equation looks sharp!',
      kass:'Even the superscripts made it!',
      scan:'Now I can copy the text!',
      table:'Every column lines up!',
      figure:'Got the figure and its caption!',
      algorithm:'That loop is easy to follow!'
    },
    next:'Next page', dismiss:'Back', zoom:'Zoom in', fit:'Fit page'
  },
  ja: {
    summary:"Mac 上で論文を解析し、二段組みの本文を読む順に並べ、図表や数式を抽出します。\nスキャンした PDF も OCR で読み取り、Markdown または JSON に書き出せます。",
    fedbat:'左の段から右の段へ、読む順に Markdown や JSON に書き出します。LaTeX 認識を有効にすると数式も編集できます。',
    kass:'タイトル、著者名、所属を分けて抽出し、著者と所属の対応を示す上付き番号も残します。',
    scan:'このスキャン画像にはテキスト層がありません。Mac 上の OCR で文字を読み取り、行をつないで段落にまとめます。',
    table:'表 1 の見出しはそれぞれ 3 列にまたがっています。Markdown に HTML の表を埋め込んで、列の対応を保ちます。',
    figure:'図 1 を SVG として切り出しました。Markdown には画像のリンクとキャプションを、JSON には元の位置を残します。',
    algorithm:'右段のアルゴリズム 1 の行番号と字下げを残しました。4 行目のループにどの処理が含まれるかが分かります。',
    remarks:{
      fedbat:'数式もきれいに並んだよ！',
      kass:'小さな上付き数字も残ったよ！',
      scan:'スキャンした文字もコピーできるよ！',
      table:'どの列もぴったりそろったよ！',
      figure:'図もキャプションもそろったよ！',
      algorithm:'字下げでループが見やすくなったね！'
    },
    next:'次のページ', dismiss:'戻る', zoom:'拡大する', fit:'ページ全体を表示'
  }
};

function setupIntro(stage, player) {
  const $=id=>document.getElementById(id);
  const svg=stage.contentDocument.documentElement;
  const lesson=$('lesson'), talk=$('talk');
  const speaker=$('sound-toggle');
  const sound=setupSound(stage,speaker);
  const samples=[...document.querySelectorAll('[data-sample]')];
  const formats=[...document.querySelectorAll('[data-format], [data-view]')];
  const languages=[...document.querySelectorAll('[data-lang]')];
  const langMenu=document.querySelector('.lang'), theme=$('theme-toggle');
  const trigger=$('langToggle'), list=$('languages'), zoom=$('zoom');
  const papers={
    fedbat:['https://proceedings.mlr.press/v235/li24ca.html','FedBAT: Communication-Efficient Federated Learning via Learnable Binarization'],
    kass:['https://doi.org/10.1371/journal.pcbi.1004961','Ten Simple Rules for Effective Statistical Practice'],
    scan:['https://doi.org/10.1371/journal.pcbi.1014419','Ten simple rules for making the supplement increase your paper’s impact']
  };
  const demo=$('demo'), bench=$('benchmarks'), engine=$('engine'), usage=$('usage');
  const pages=[demo,bench,engine,usage];
  let current=demo;
  const topics=[...bench.querySelectorAll('[data-bench]')];
  let sample='fedbat', format='md', topic='quality';
  const messages=()=>talks[siteLanguage.locale];
  const label=(el,key)=>el.setAttribute('aria-label',el.title=messages()[key]);

  const out=$('out');
  const formatOf=button=>button.dataset.format ?? button.dataset.view;
  function updateFade(){
    out.classList.toggle('more',out.scrollHeight-out.scrollTop>out.clientHeight+2);
  }
  out.addEventListener('scroll',updateFade);
  function measure(){
    if(lesson.hidden || !player.dockPose) return;
    updateFade();
    const {width,top,height,outline}=player.dockPose;
    Object.assign(talk.style,{clipPath:'path("'+outline+'")',width:width+'px',height:height+'px',
      left:((innerWidth-width)/2)+'px',top:top+'px'});
    lesson.style.setProperty('--top',(top+height+22)+'px');
  }

  // Follow the actual ink animation, including its punctuation delays. Merge
  // near-simultaneous glyphs and output rows into a single key strike.
  let lastKey=-Infinity;
  function keyClick(pan,level){
    const now=performance.now();
    if(now-lastKey<52) return;
    lastKey=now;
    sound('key',pan,level);
  }
  for(const line of [$('explanation'),$('remarkText')]){
    line.addEventListener('animationstart',event=>{
      if(event.animationName!=='ink' || !event.target.textContent.trim() || reduced.matches) return;
      const remark=line.id==='remarkText';
      if(remark ? !zoom.classList.contains('ready') : talk.hidden || zoom.open || current===usage) return;
      keyClick(remark ? .28 : 0,.85);
    });
  }

  function typeLine(node,text,pace=1){
    let delay=0;
    const glyphs=Array.from(text,char=>{
      const glyph=document.createElement('span');
      glyph.className='glyph';
      glyph.textContent=char;
      glyph.style.setProperty('--delay',Math.round(delay*pace)+'ms');
      delay+=/[。，、.?!]/.test(char)?94:/[ -~]/.test(char)?18:39;
      return glyph;
    });
    // Keep a score or duration on one line while typing each character.
    if(current===bench && node.id==='explanation'){
      const line=document.createDocumentFragment();
      let i=0;
      for(const [token] of text.matchAll(/v?\d+(?:\.\d+)+(?: s)?|./gu)){
        if(token.length===1) line.append(glyphs[i++]);
        else{
          const number=document.createElement('span');
          number.style.whiteSpace='nowrap';
          number.append(...glyphs.slice(i,i+token.length));
          line.append(number);
          i+=token.length;
        }
      }
      node.replaceChildren(line);
    }else node.replaceChildren(...glyphs);
    return delay*pace;
  }

  function writeIntro(){
    if(current===demo) typeLine($('explanation'),messages()[sample]);
  }

  // Each option owns its stroke. A new selection draws locally, with no moving frame.
  for(const button of [...samples,...topics,...engine.querySelectorAll('[data-map]'),...usage.querySelectorAll('[data-recipe]'),...languages]){
    button.append($('ink').content.cloneNode(true));
  }
  function placeLanguages(){
    const room=innerHeight-trigger.getBoundingClientRect().bottom;
    list.classList.toggle('above',room<164);
  }
  function showLanguages(open){
    if(open) placeLanguages();
    trigger.setAttribute('aria-expanded',String(open));
    list.hidden=!open;
  }
  trigger.onclick=()=>showLanguages(list.hidden);
  for(const button of languages) button.onclick=()=>{
    showLanguages(false);
    trigger.focus({preventScroll:true});
    if(siteLanguage.locale===button.dataset.lang) return;
    siteLanguage.change(button.dataset.lang);
    render();
  };
  langMenu.addEventListener('keydown',event=>{
    if(event.key==='Escape' && !list.hidden){
      showLanguages(false);
      trigger.focus();
    }else if(['ArrowDown','ArrowUp','Home','End'].includes(event.key)){
      const i=languages.indexOf(event.target);
      const n=languages.length;
      showLanguages(true);
      const next=event.key==='Home'?0:event.key==='End'?n-1:
        event.key==='ArrowDown'?(i+1)%n:i<=0?n-1:i-1;
      languages[next].focus();
    }else return;
    event.preventDefault();
    event.stopPropagation();
  });
  document.addEventListener('pointerdown',e=>{
    if(!langMenu.contains(e.target)) showLanguages(false);
  });
  svg.addEventListener('pointerdown',()=>showLanguages(false));
  document.addEventListener('focusin',e=>{
    if(!langMenu.contains(e.target)) showLanguages(false);
  });
  const ring=theme.querySelector('.theme-ring'), speakerRing=ring.cloneNode(true);
  speaker.prepend(speakerRing);
  const langRing=ring.cloneNode(true), summary=$('summary');
  trigger.prepend(langRing);
  function positionActions(){
    const pose=player.actionPose;
    const {themeX,soundX,langX,y,scale,fold,opacity}=pose;
    const busy=player.page===2 && !player.settled;
    for(const el of [theme,speaker,langMenu]){
      el.style.visibility=opacity?'visible':'hidden';
      el.inert=opacity<.5 || (busy && el!==speaker);
      if(!zoom.open) el.style.opacity=opacity;
    }
    summary.hidden=!pose.summary;
    if(!opacity) return;
    theme.style.transform='translate('+(themeX-27)+'px,'+(y-27)+'px) scale('+scale+')';
    speaker.style.transform='translate('+(soundX-27)+'px,'+(y-27)+'px) scale('+scale+')';
    ring.style.opacity=speakerRing.style.opacity=1-fold;
    langRing.style.opacity=Math.max(0,1-fold*2);
    theme.style.setProperty('--icon-scale',1+.3125*fold);
    speaker.style.setProperty('--icon-scale',1+.3125*fold);

    // The globe starts inside the same circle as the theme icon. As the
    // outline fades, make room for the current language beside the globe.
    const height=54*scale, width=height+64*fold;
    Object.assign(langMenu.style,{left:(langX-width/2)+'px',top:(y-height/2)+'px',
      width:width+'px',height:height+'px'});
    langMenu.style.setProperty('--expand',Math.max(0,fold*2-1));
    langMenu.style.setProperty('--globe',(24*scale+2*fold)+'px');
    if(pose.summary){
      summary.style.opacity=pose.summary;
      summary.style.top=(y+height/2+10*(1-pose.summary))+'px';
    }
    if(!list.hidden) placeLanguages();
    if(player.settled) measure();
  }
  svg.addEventListener('actionframe',positionActions);
  positionActions();
  svg.addEventListener('pagechange',()=>{
    showLanguages(false);
    talk.inert=!player.settled;
    if(player.settled){
      if(!reduced.matches) sound('page',-.16,.8);
      lesson.hidden=talk.hidden=false;
      lesson.inert=false;
      lesson.scrollTop=0;
      writeIntro();
      measure();
      lesson.classList.add('shown');
      drawFlow(280);
    }else{
      stopFlow();
      current=demo;
      distance=0;
      demo.hidden=demo.inert=false;
      usage.hidden=engine.hidden=bench.hidden=true;
      lesson.classList.remove('shown');
      lesson.inert=true;
      talk.hidden=true;
      if(player.page===1){
        if(!lesson.hidden && !reduced.matches) sound('page',.16,.8);
        lesson.hidden=true;
      }
    }
  });

  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const say=text=>typeLine($('explanation'),text);
  const tour=setupTour(player,say,sound,reduced);
  const maps=setupEngine(tour,say,sound,reduced);
  const recipes=setupUsage(stage,say,sound,keyClick,reduced);
  const paper=$('paper'), preview=$('preview'), hint=$('hint');
  const arrow=document.querySelector('.sketch');
  const sourceFor=key=>'../assets/demo-'+key+'.webp';
  // Warm the other local pages during the opening, so the next sheet can move immediately.
  for(const button of samples){
    if(button.dataset.sample!==sample) new Image().src=sourceFor(button.dataset.sample);
  }

  const flow=new Set();
  const article=$('reading');
  function play(el,frames,duration,delay=0){
    const motion=el.animate(frames,{duration,delay,fill:'backwards'});
    flow.add(motion);
    motion.onfinish=()=>flow.delete(motion);
    return motion;
  }
  function stopFlow(){
    recipes.stop();
    maps.stop();
    tour.stop();
    for(const motion of flow) motion.cancel();
    flow.clear();
    preview.querySelector('.previous')?.remove();
  }
  reduced.addEventListener('change',()=>{
    stopFlow();
    if(current===bench) updateTable(0);
    if(current===engine) maps.render();
    if(current===usage) recipes.render();
  });

  function turnPage(previous){
    sound('paper',-.26,.86);
    previous.removeAttribute('id');
    previous.className='previous';
    previous.alt='';
    paper.before(previous);
    const duration=760;
    // Change layers only when the new sheet is completely clear of the stack.
    const pose=(offset,x,y,angle,yaw,lift,easing='ease-in-out')=>({
      offset,easing,zIndex:offset<.45?-2:2,
      transform:'translate('+x+'%,'+y+'%) rotate('+angle+'deg) perspective(1150px) rotateY('+yaw+'deg)',
      boxShadow:'0 0 0 1px #17130c16,0 '+(3+lift*13)+'px '+(8+lift*23)+'px rgba(25,21,17,'+(.06+.1*lift)+')'
    });
    const motion=play(paper,[
      pose(0,2,2,8,0,0,'cubic-bezier(.42,0,.65,1)'),
      pose(.43,111,3,5,-25,.85,'linear'),
      pose(.46,111,-1,4,-26,.95,'cubic-bezier(.28,0,.18,1)'),
      pose(.88,-1,-1,-1,0,.16),
      pose(1,0,0,0,0,0)
    ],duration);
    motion.addEventListener('finish',()=>previous.remove());
    play(previous,[
      {transform:'none',offset:0},
      {transform:'rotate(-1deg) translate(-1%,.4%)',offset:.43},
      {transform:'rotate(3deg) translate(1%,-.4%)',offset:.9},
      {transform:'none',offset:1}
    ],duration);
    play(preview.querySelector('svg'),[{opacity:0},{opacity:1}],140,610);
    play(document.querySelector('figcaption'),[{opacity:0},{opacity:1}],190,510);
  }

  function drawFlow(delay){
    if(reduced.matches) return;
    const [stroke,tip]=arrow.children;
    const draw=[{strokeDashoffset:1},{strokeDashoffset:0}];
    play(stroke,draw,380,delay);
    play(tip,draw,110,delay+365);
    play(document.querySelector('.tools'),[{opacity:0},{opacity:1}],175,delay+140);
    revealOutput(delay+420);
  }

  // Use the browser's line boxes, preserving wrapping, selection and MathML.
  // Treat a formula, illustration or table row as a single piece of ink.
  function rowEdges(pane){
    const {top,height}=pane.getBoundingClientRect();
    const rects=[];
    const range=document.createRange();
    function measureInk(node){
      if(node.nodeType===Node.TEXT_NODE){
        if(!node.textContent.trim()) return;
        range.selectNodeContents(node);
        rects.push(...range.getClientRects());
      }else if(node.nodeType===Node.ELEMENT_NODE){
        if(node.matches('tr,img,math')) rects.push(node.getBoundingClientRect());
        else node.childNodes.forEach(measureInk);
      }
    }
    measureInk(pane);
    const rows=[];
    for(const box of rects.sort((a,b)=>a.top-b.top)){
      if(!box.width || !box.height || box.top>=top+height || box.bottom<=top) continue;
      const last=rows.at(-1);
      if(last && last.bottom-box.top>.35*Math.min(last.height,box.height)){
        last.bottom=Math.max(last.bottom,box.bottom);
      }else rows.push({top:box.top,bottom:box.bottom,height:box.height});
    }
    return rows.map((row,i)=> rows[i+1] ? (row.bottom+rows[i+1].top)/2-top : height);
  }
  function revealOutput(delay=0,pane=out){
    for(const motion of flow){
      if(motion.effect.target===pane || (pane===out && motion.effect.target===hint)){
        motion.cancel();
        flow.delete(motion);
      }
    }
    if(reduced.matches) return;
    const edges=rowEdges(pane);
    if(!edges.length) return;
    const duration=Math.min(1040,edges.length*105);
    const frames=[0,...edges].map(y=>({
      clipPath:'inset(0 0 calc(100% - '+y+'px) 0)',easing:'steps(1,end)'
    }));
    const reveal=play(pane,frames,duration,delay);
    // Follow the same stepped animation clock as the ink. If a frame skips
    // several rows, play just one keystroke instead of a burst of late clicks.
    let lastRow=0;
    function keyOnRow(){
      if(reveal.playState==='idle' || (pane===article && !zoom.classList.contains('ready'))) return;
      const elapsed=reveal.currentTime-delay;
      const row=Math.floor(Math.max(0,elapsed)*edges.length/duration);
      if(row>lastRow) keyClick(.16,.9);
      lastRow=row;
      if(reveal.playState!=='finished') requestAnimationFrame(keyOnRow);
    }
    requestAnimationFrame(keyOnRow);
    if(pane===out) play(hint,[{opacity:0},{opacity:1}],160,delay+duration);
  }

  function renderOutput(){
    for(const el of formats) el.setAttribute('aria-pressed',String(formatOf(el)===format));
    const code=$('extracts').content.getElementById(sample+'-'+format).cloneNode(true);
    out.replaceChildren(code);
    out.scrollTop=0;
    updateFade();
    siteLanguage.setText($('hint'),sample==='fedbat' && format==='md'?'latexOutput':'output');
  }
  function render(){
    const citation=Object.hasOwn(papers,sample)?sample:'fedbat';
    const [url,title]=papers[citation];
    label($('next'),'next');
    speaker.title=siteLanguage.catalog.soundEffects;
    summary.firstElementChild.textContent=messages().summary;
    player.setThoughts(bearThoughts,siteLanguage.locale);
    for(const el of languages){
      const selected=el.dataset.lang===siteLanguage.locale;
      el.setAttribute('aria-pressed',String(selected));
      if(selected) $('langName').textContent=el.querySelector('span').textContent;
    }
    trigger.title=$('langName').textContent;
    if(current===bench) tour.localize();
    if(current===engine) maps.render(0,true);
    if(current===usage) recipes.localize();
    if(player.settled) writeIntro();
    typeLine($('remarkText'),messages().remarks[sample],1.9);
    $('backLabel').textContent=messages().dismiss;
    label($('dismiss'),'dismiss');
    for(const el of samples) el.setAttribute('aria-pressed',String(el.dataset.sample===sample));
    if(paper.getAttribute('src')!==sourceFor(sample)) paper.src=sourceFor(sample);
    const catalog=siteLanguage.catalog;
    $('preview').setAttribute('aria-label',catalog.viewPage);
    $('preview').title=catalog.viewPage;
    $('paper').alt=catalog[sample+'Alt'];
    $('credit').href=url;
    $('source').textContent=$('credit').title=title;
    siteLanguage.setText($('credit'),citation+'Credit');
    siteLanguage.setText($('citation'),citation+'Credit');
    siteLanguage.setText($('byline'),sample==='scan'?'scanAnnotations':'annotations');
    renderOutput();
    measure();
  }
  for(const el of samples) el.onclick=()=>{
    if(sample===el.dataset.sample) return;
    stopFlow();
    const previous=paper.cloneNode();
    sample=el.dataset.sample;
    render();
    if(!reduced.matches){
      turnPage(previous);
      drawFlow(600);
    }
  };
  // Keep the chosen source format when opening, switching and returning.
  function renderReading(){
    const code=out.firstElementChild;
    if(format==='json'){
      const pre=document.createElement('pre');
      const copy=code.cloneNode(true);
      copy.removeAttribute('id');
      pre.append(copy);
      article.replaceChildren(pre);
    }else renderExcerpt(article,sample,code.textContent);
    article.scrollTop=0;
  }
  for(const el of formats) el.onclick=()=>{
    const next=formatOf(el);
    if(format===next) return;
    format=next;
    renderOutput();
    if(zoom.open){
      renderReading();
      revealOutput(0,article);
    }else revealOutput();
  };
  setupReader(player,label,sound,()=>{
    stopFlow();
    renderReading();
  },()=>revealOutput(0,article));
  // Keep the SVG presenter docked while paging below it. A return to
  // examples is explicit so trackpad bounce never reverses the page.
  let sliding=false, distance=0, lastWheel=0, coasting=false;
  function changePage(to){
    if(!player.settled || zoom.open || sliding || current===to) return;
    tour.switchTo(()=>slidePage(to));
  }
  function slidePage(to){
    stopFlow();
    showLanguages(false);
    const from=current;
    current=to;
    distance=0;
    const moveFocus=from.contains(document.activeElement);
    lesson.scrollTop=0;
    from.inert=true;
    from.classList.add('leaving');
    to.hidden=false;
    to.inert=true;
    if(to===bench) updateTable(440);
    else if(to===engine) maps.render(440);
    else if(to===usage) recipes.render(440);
    else measure();
    writeIntro();
    const finish=()=>{
      from.classList.remove('leaving');
      sliding=false;
      if(!player.settled) return;
      from.hidden=true;
      to.inert=false;
      if(moveFocus && document.activeElement===document.body) to.focus({preventScroll:true});
    };
    if(reduced.matches) return finish();
    sliding=true;
    const offset=Math.sign(pages.indexOf(to)-pages.indexOf(from));
    sound('page',-.16*offset);
    const slide=(el,start,end)=>play(el,[
      {transform:'translateY('+start+'%)',easing:'cubic-bezier(.65,0,.23,1)'},
      {transform:'translateY('+end+'%)'}
    ],520);
    slide(from,0,-100*offset);
    slide(to,100*offset,0).finished.then(finish,finish);
  }
  function updateTable(delay){
    for(const el of topics) el.setAttribute('aria-pressed',String(el.dataset.bench===topic));
    tour.start(topic,delay);
  }
  for(const button of lesson.querySelectorAll('.page-turn')){
    button.onclick=()=>changePage($(button.getAttribute('aria-controls')));
  }
  for(const el of topics) el.onclick=()=>{
    if(topic===el.dataset.bench || sliding) return;
    sound('tap',0,.56);
    tour.switchTo(()=>{
      topic=el.dataset.bench;
      updateTable(0);
    });
  };
  bench.addEventListener('animationstart',event=>{
    if(current===bench && event.animationName==='fill-cell' && event.target.matches('td .value')){
      keyClick(.12,.7);
    }
  });
  function canAdvance(){
    return player.settled && current!==pages.at(-1) && !sliding && !zoom.open && list.hidden &&
      lesson.scrollTop+lesson.clientHeight>=lesson.scrollHeight-2;
  }
  function advanceKey(event){
    if(!canAdvance() || event.repeat || event.altKey || event.metaKey || event.ctrlKey || event.shiftKey) return;
    if(event.target===out || event.target.closest('.lang') ||
      (event.code==='Space' && event.target.closest('a,button,#brand'))) return;
    if(['PageDown','ArrowDown','End','Space'].includes(event.code)){
      event.preventDefault();
      changePage(pages[pages.indexOf(current)+1]);
    }
  }
  function advanceWheel(event){
    // Ignore the tail of a trackpad gesture that started the previous slide.
    const now=performance.now(), continuous=now-lastWheel<180;
    lastWheel=now;
    if(!continuous) coasting=false;
    if(sliding || coasting){ distance=0; return; }
    if(!canAdvance() || event.ctrlKey || event.metaKey || Math.abs(event.deltaX)>Math.abs(event.deltaY)) return;
    // Never let momentum in a scrollable code sample dismiss the example.
    if(out.contains(event.target) && out.scrollHeight>out.clientHeight+1) return;
    if(!continuous || event.deltaY<=0) distance=0;
    if(event.deltaY<=0) return;
    distance+=event.deltaY*(event.deltaMode===1?16:event.deltaMode===2?innerHeight:1);
    if(distance>=48){
      coasting=true;
      distance=0;
      event.preventDefault();
      changePage(pages[pages.indexOf(current)+1]);
    }
  }
  // The SVG object has its own event window, including around the island.
  for(const surface of [window,stage.contentWindow]){
    surface.addEventListener('wheel',advanceWheel,{capture:true,passive:false});
    surface.addEventListener('keydown',advanceKey,{capture:true});
  }
  window.addEventListener('popstate',render);
  window.addEventListener('resize',measure);
  document.fonts.ready.then(measure);
  document.addEventListener('keydown',event=>{
    if(event.defaultPrevented || zoom.open || (!list.hidden && langMenu.contains(event.target))) return;
    if(event.target===out && ['PageDown','PageUp','ArrowDown','ArrowUp','Home','End','Space'].includes(event.code)) return;
    if(!event.target.closest('a,button') || !['Space','Enter'].includes(event.code)) player.handleKey(event);
  });
  window.addEventListener('wheel',event=>{
    if(player.page===1) player.handleWheel(event);
  },{passive:false});
  render();
}
