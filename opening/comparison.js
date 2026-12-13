// Same source as docs/benchmark.md at the engine tag below.
// Paper timings and the head-to-head comparison are separate series.
const engineTag='v0.2';
const engineName='Ioom PDF '+engineTag;

function benchmarkData(topic,copy){
  switch(topic){
    case 'quality': return {
      title:'ODL-Bench', setup:copy.qualitySetup, anchor:'odl-bench-corpus',
      head:copy.qualityHead, marks:[[2,3],[1,3],[2,4],[1,4]],
      rows:[
        [engineName,'0.8792','0.8908','0.7799','0.8770'],
        ['Ioom PDF v0.1.9','0.8791','0.8907','0.7799','0.8768'],
        ['OpenDataLoader PDF 2.2.1','0.8312','0.9023','0.4887','0.7395'],
        ['OpenDataLoader PDF 2.2.1 Hybrid','0.9066','0.9337','0.9276','0.8208']
      ]
    };
    case 'coverage': return {
      title:copy.coverageTitle, setup:engineTag+' · '+copy.coverageSetup, anchor:'paper-regression',
      head:copy.coverageHead, marks:[[3,3],[4,4],[5,4]],
      rows:[
        ['20','320','14/14','—'],
        ['15','163','13/13','—'],
        ['29','470','26/26','—'],
        ['41','988','41/41','3,576/3,578'],
        ['49','1,155','49/49','3,446/3,446']
      ].map((values,i)=>[copy.coverageLabels[i],...values])
    };
    case 'exports': return {
      title:copy.exportsTitle, setup:engineName+' · Apple M2 Pro · 16 GB', anchor:'paper-exports',
      head:copy.exportsHead, marks:[[1,3],[2,3]],
      rows:[
        ['FedBAT','22','11','0.275 s','102.1 MiB'],
        ['FedBAT + LaTeX','22','5','1.151 s','102.8 MiB'],
        [copy.nash,'2','11','1.038 s','118.3 MiB'],
        ['PLOS · Kass et al.','8','5','0.129 s','39.7 MiB'],
        ['Mask R-CNN','9','7','0.282 s','74.7 MiB'],
        ['Attention Is All You Need','11','7','0.144 s','51.2 MiB'],
        ['BERT','16','9','0.191 s','67.7 MiB']
      ]
    };
    case 'local': {
      const [metric,...labels]=copy.localMetrics;
      return {
        title:copy.localTitle, setup:copy.localSetup, anchor:'local-parser-comparison',
        head:[metric,engineName,'LiteParse 2.23.3'], marks:[[1,1],[1,2],[5,1],[5,2]],
        rows:[
          ['0.27 s','0.25 s'],
          ['100.2 MiB','100.8 MiB'],
          ['45/45','34/45'],
          ['12/12','—'],
          ['1.04 s','1.14 s'],
          ['128.2 MiB','185.2 MiB'],
          ['0.05%','0.00%']
        ].map((pair,i)=>[labels[i],...pair])
      };
    }
  }
}

// Each pass of the pen follows a slightly different curve.
const strokes=[
  'M2 6 Q67 3 151 4 T269 5 C342 7 420 3 478 4.5 S607 4 692 5 Q873 7 942 3',
  'M4 4 C102 7 166 4 213 5 S367 3 420 5 Q557 7 664 5 T841 6 L938 5',
  'M3 6 Q78 3 172 5 T298 5 C386 3 501 7 600 5 Q700 3 798 5 T941 4',
  'M5 5 C57 4 173 7 234 5 S370 4 418 5 Q539 7 714 4 C793 3 836 7 940 4',
  'M2 4 Q93 7 160 5 C238 3 388 7 491 5 S670 6 740 5 Q870 3 940 6'
];

function drawComparison(topic,delay=0){
  const $=id=>document.getElementById(id);
  const copy=siteLanguage.catalog;
  const data=benchmarkData(topic,copy);
  const sheet=$('sheet'), table=sheet.querySelector('table');
  $('benchTitle').textContent=data.title;
  $('conditions').textContent=data.setup;
  $('method').href='https://github.com/theorionaltas/ioom-pdf/blob/'+engineTag+'/docs/benchmark.md#'+data.anchor;
  const dense=data.rows.length>4;
  table.classList.toggle('dense',dense);
  table.classList.toggle('coverage',topic==='coverage');
  table.replaceChildren();
  const head=table.createTHead(), body=table.createTBody();
  const strokeTime=dense?235:310;
  const step=dense?64:86;
  let at=delay;
  function schedule(el){ el.style.setProperty('--at',at+'ms') }
  function rule(row,i,base=false){
    const ns='http://www.w3.org/2000/svg';
    const svg=document.createElementNS(ns,'svg');
    svg.setAttribute('aria-hidden','true');
    svg.setAttribute('viewBox','0 0 944 10');
    svg.setAttribute('preserveAspectRatio','none');
    svg.classList.add('rule');
    if(!i || base) svg.classList.add('edge');
    if(base) svg.classList.add('base');
    const path=document.createElementNS(ns,'path');
    path.setAttribute('d',strokes[i%strokes.length]);
    path.setAttribute('pathLength','1');
    svg.append(path);
    schedule(svg);
    svg.style.setProperty('--duration',strokeTime+'ms');
    row.cells[0].append(svg);
    at+=strokeTime;
  }
  // Build a real table up front. CSS owns the timeline, so changing tabs
  // removes pending strokes and sounds along with the previous rows.
  [data.head,...data.rows].forEach((cells,i)=>{
    const row=(i?body:head).insertRow();
    if(topic==='quality' && i===1) row.className='featured';
    cells.forEach((text,j)=>{
      const cell=document.createElement(i && j?'td':'th');
      if(!i || !j) cell.scope=i?'row':'col';
      row.append(cell);
      if(!j) rule(row,i);
      const clickable=!j || data.marks.some(([r,c])=>r===i && c===j);
      const value=document.createElement(clickable?'button':'span');
      if(clickable){
        value.type='button';
        value.setAttribute('aria-controls','explanation');
        value.setAttribute('aria-pressed','false');
      }
      value.className='value';
      value.textContent=text;
      schedule(value);
      cell.append(value);
      at+=step;
    });
    at+=80;
  });
  rule(body.rows[body.rows.length-1],data.rows.length+1,true);
  // Replace the note so the fade restarts even when switching mid-stroke.
  const note=$('benchNote').cloneNode(false);
  note.textContent=copy[topic+'Note'];
  schedule(note);
  $('benchNote').replaceWith(note);
  // Swipe across the pairs discussed by the presenter once the table is complete.
  return data.marks.map(([row,col])=>{
    const value=table.rows[row].cells[col].querySelector('.value');
    value.classList.add('marked');
    value.style.setProperty('--mark-at',at+'ms');
    at+=270;
    return value;
  });
}

// The last marker's animationend starts the tour. Measure live cells rather
// than storing page coordinates, including while the window is being resized.
function setupTour(player,say,sound,reduced){
  const sheet=document.getElementById('sheet');
  const surface=document.getElementById('walker');
  const talk=document.getElementById('talk');
  let marks=[], frame, walker, recall, afterReturn, localize, autoplay, stationary;
  function removeWalker(){
    cancelAnimationFrame(frame);
    stationary?.abort();
    stationary=null;
    walker?.remove();
    walker=recall=afterReturn=null;
    talk.classList.remove('away');
  }
  function stop(){
    removeWalker();
    marks=[];
    autoplay=localize=null;
  }
  // Keep the current sheet mounted through the puff. Rapid tab changes
  // replace the destination without spawning a second return animation.
  function switchTo(action){
    if(!recall || reduced.matches) return action();
    afterReturn=action;
    recall();
  }
  function start(topic,delay){
    stop();
    marks=drawComparison(topic,delay);
    const rows=[...sheet.querySelectorAll('tr')];
    const stops=[...marks,...rows.map(row=>row.querySelector('th button'))];
    let visit, active, manual=false, summary=reduced.matches;
    function narrate(){
      const copy=siteLanguage.catalog;
      if(summary) return say(copy[topic+'Talk']);
      if(active==null) return say(copy[topic+'Guide'][0]);
      const cell=stops[active];
      if(!manual) return say(copy[topic+'Guide'][active+1].replace('{n}',cell.textContent));
      const row=cell.closest('tr');
      const text=active<marks.length ? copy[topic+'Details'][active] : copy[topic+'Rows'][row.rowIndex];
      return say(text.replace(/\{(\d+)\}/g,(_,col)=>row.cells[col].textContent));
    }
    localize=()=>{
      const copy=siteLanguage.catalog;
      const data=benchmarkData(topic,copy);
      document.getElementById('benchTitle').textContent=data.title;
      document.getElementById('conditions').textContent=data.setup;
      document.getElementById('benchNote').textContent=copy[topic+'Note'];
      [data.head,...data.rows].forEach((values,i)=>values.forEach((value,j)=>{
        rows[i].cells[j].querySelector('.value').textContent=value;
      }));
      narrate();
    };
    function select(i){
      if(active!=null) stops[active].setAttribute('aria-pressed','false');
      active=i;
      if(i!=null) stops[i].setAttribute('aria-pressed','true');
    }
    function begin(startAt){
      visit=guide(stops,beside,{
        startAt,autoCount:marks.length,
        explain(i){
          select(i);
          summary=false;
          return narrate();
        },
        leave:()=>select(null),
        finish(pending){
          visit=null;
          if(pending!=null) return begin(pending);
          summary=true;
          narrate();
        }
      });
    }
    stops.forEach((cell,i)=>{
      cell.onclick=()=>{
        if(afterReturn) return;
        sound('tap',cell.getBoundingClientRect().left/innerWidth-.5,.72);
        autoplay=null;
        manual=true;
        if(visit) visit(i);
        else begin(i);
      };
    });
    if(!reduced.matches) autoplay=()=>begin();
    narrate();
  }
  sheet.addEventListener('animationstart',event=>{
    if(event.animationName!=='swipe-marker' || !marks.includes(event.target)) return;
    const pan=event.target.getBoundingClientRect().left/innerWidth-.5;
    sound('marker',pan);
  });
  sheet.addEventListener('animationend',event=>{
    if(event.animationName!=='swipe-marker' || event.target!==marks.at(-1)) return;
    autoplay?.();
    autoplay=null;
  });

  function beside(el){
    const text=el.getBoundingClientRect();
    const row=el.closest('tr').getBoundingClientRect();
    const h=Math.min(49,row.height-4,text.left-9);
    const gap=el.classList.contains('marked')?11:6;
    return {x:text.left-gap-h*.51,y:row.bottom-2-h/2,h};
  }

  function guide(stops,position,{explain,leave,finish,startAt,autoCount=stops.length}){
    walker=player.createWalker(surface);
    const clamp=t=>Math.max(0,Math.min(1,t));
    const ease=t=>t*t*(3-2*t);
    const mix=(a,b,t)=>a+(b-a)*t;
    let index=startAt??0, state='out', elapsed=0, last=performance.now();
    let hold, steps, contact, popped=false, from, current, pending;
    let manual=startAt!=null, returnPose;
    if(reduced.matches){
      // Place the presenter directly at the selected item with motion disabled.
      const place=()=>{
        walker.draw({...position(stops[index]),scale:1,turn:0,walk:0,cycle:0,look:.53,burst:0,island:false});
      };
      function select(target){
        index=target;
        explain(index);
        place();
      }
      select(index);
      stationary=new AbortController();
      for(const event of ['resize','scroll']){
        window.addEventListener(event,place,{capture:true,signal:stationary.signal});
      }
      talk.classList.add('away');
      return select;
    }
    function arrive(){
      state='speak';
      elapsed=0;
      if(afterReturn) return recall();
      if(pending!=null){
        const target=pending;
        pending=null;
        if(target!==index) return walkTo(target);
      }
      hold=explain(index)+950;
    }
    function walkTo(target){
      const start=stops[index];
      // A second click can redirect the bear mid-stride from its live position.
      const here=current;
      from=state==='walk' ? ()=>here : ()=>position(start);
      const a=from(), b=position(stops[target]);
      index=target;
      const distance=Math.hypot(b.x-a.x,b.y-a.y);
      const stride=manual && position===beside ? Math.max(32,a.h*.71) : a.h*.59;
      steps=Math.max(3,Math.round(distance/stride));
      contact=elapsed=0;
      state='walk';
    }
    recall=()=>{
      if(state==='back' || state==='out') return;
      if(state==='walk') returnPose=current;
      else leave?.();
      elapsed=0;
      state='back';
      popped=false;
    };
    function depart(){
      if(index===autoCount-1) return recall();
      leave?.();
      walkTo(index+1);
    }
    function visit(target){
      if(afterReturn) return;
      manual=true;
      if(state==='out' && elapsed<330){
        index=target;
      }else if(state==='out' || state==='back'){
        pending=target;
      }else if(target!==index){
        if(state==='speak') leave?.();
        walkTo(target);
      }else if(state==='speak') arrive();
    }
    function tick(now){
      const dock=player.dockPose;
      if(!dock || !player.settled || reduced.matches) return stop();
      elapsed+=Math.max(0,Math.min(now-last,80));
      last=now;
      const dest=returnPose || position(stops[index]);
      const pose={x:dest.x,y:dest.y,h:dest.h,scale:1,turn:0,walk:0,cycle:0,look:.53,burst:0,island:false};
      if(state==='out' || state==='back'){
        // Shrink to a point before changing location. The flash stays
        // behind briefly, then the bear springs up at the other end.
        const t=elapsed/660, leaving=t<.5;
        pose.island=leaving===(state==='out');
        if(pose.island) Object.assign(pose,{x:dock.bx,y:dock.by,h:dock.bh,look:.12});
        if(leaving){
          pose.scale=(1+.12*Math.sin(Math.PI*clamp(t/.13)))*(1-ease(clamp((t-.13)/.16)));
          pose.burst=clamp((t-.21)/.29);
        }else{
          const u=clamp((t-.5)*2);
          pose.scale=1+(u-1)**2*(2.8*(u-1)+1.8);
        }
        if(!popped && t>=.21){
          popped=true;
          sound('pop',pose.x/innerWidth-.5,.74);
        }
        if(t>=.29) talk.classList.toggle('away',state==='out');
        if(t>=1){
          if(state==='back'){
            const next=afterReturn;
            removeWalker();
            if(next) next();
            else finish(pending);
            return;
          }
          arrive();
        }
      }else if(state==='walk'){
        const origin=from();
        const dx=dest.x-origin.x,dy=dest.y-origin.y;
        const pace=!manual && position===beside ? 158 : Math.max(106,158-Math.max(0,steps-10)*4);
        const t=clamp(elapsed/(steps*pace+170));
        // Ease into a steady cadence, then plant both feet before speaking.
        const progress=t<.15?t*t/.255:t>.85?1-(1-t)**2/.255:(t-.075)/.85;
        const stride=progress*steps;
        // Bias a side profile toward the audience so the muzzle stays visible.
        const heading=Math.atan2(dx,dy);
        const side=Math.sin(heading);
        const turn=ease(clamp(t/.24))*ease(clamp((1-t)/.23));
        const glance=ease(clamp(t/.17))*ease(clamp((1-t)/.19));
        pose.walk=turn;
        pose.cycle=Math.PI*(stride-.5);
        pose.turn=(heading-.26*side)*turn;
        pose.look=mix(.53,heading-.64*side,glance);
        pose.x=mix(origin.x,dest.x,progress);
        pose.y=mix(origin.y,dest.y,progress);
        pose.h=mix(origin.h,dest.h,progress);
        if(Math.floor(stride)>contact){
          contact=Math.floor(stride);
          sound('step',pose.x/innerWidth-.5,.48);
        }
        if(t===1) arrive();
      }else if(!manual && elapsed>=hold) depart();
      current=pose;
      walker.draw(pose);
      frame=requestAnimationFrame(tick);
    }
    frame=requestAnimationFrame(tick);
    return visit;
  }
  return {start,stop,guide,switchTo,localize:()=>localize?.()};
}
