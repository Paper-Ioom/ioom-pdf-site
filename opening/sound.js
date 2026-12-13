// Short, locally synthesized effects. The animation supplies each contact time.
function setupSound(stage, button) {
  const Audio = window.AudioContext || window.webkitAudioContext;
  if (!Audio) return () => {};
  const key = 'ioom-pdf.sound';
  const volume = .8;
  let enabled = true;
  try { enabled = localStorage.getItem(key) !== 'off'; } catch {}
  let context, noise, output;

  // Keep the preference across visits, but show sound only once playback is possible.
  const audible = () => enabled && context?.state === 'running';
  function update() {
    button.setAttribute('aria-pressed', String(audible()));
    button.title = button.getAttribute('aria-label');
    button.hidden = button.disabled;
  }
  function prepare() {
    if (context) return;
    try {
      context = new Audio({latencyHint:'interactive'});
    } catch {
      enabled = false;
      button.disabled = true;
      return;
    }
    context.addEventListener('statechange', update);
    noise = context.createBuffer(1, context.sampleRate, context.sampleRate);
    const samples = noise.getChannelData(0);
    for (let i=0; i<samples.length; i++) samples[i] = Math.random()*2-1;
    connectOutput();
  }
  function connectOutput() {
    output = context.createGain();
    output.gain.value = volume;
    output.connect(context.destination);
  }
  // Retire the old bus so a pending second note cannot leak through on unmute.
  function silence() {
    if (!output) return;
    const retiring = output;
    retiring.gain.setTargetAtTime(0, context.currentTime, .006);
    setTimeout(() => retiring.disconnect(), 60);
    connectOutput();
  }
  function play(name, pan=0, level=1) {
    if (!audible() || document.hidden) return;
    const now = context.currentTime;
    const channel = context.createStereoPanner();
    channel.pan.value = Math.max(-1,Math.min(1,pan));
    channel.connect(output);
    const pitch = .96 + Math.random()*.08;
    // A pitched resonance and a moving band of noise share an attack envelope.
    function layer(start, end, length, gain, attack, delay=0, band=0) {
      const t = now+delay;
      const env = context.createGain();
      env.gain.setValueAtTime(0,t);
      env.gain.linearRampToValueAtTime(level*gain,t+attack);
      env.gain.exponentialRampToValueAtTime(.0001,t+length);
      env.connect(channel);
      const src = band ? context.createBufferSource() : context.createOscillator();
      const voice = band ? context.createBiquadFilter() : src;
      if (band) {
        src.buffer = noise;
        voice.type = 'bandpass';
        voice.Q.value = band;
        src.connect(voice);
      }
      voice.frequency.setValueAtTime(start*pitch,t);
      voice.frequency.exponentialRampToValueAtTime(end*pitch,t+length);
      voice.connect(env);
      if (band) src.start(t,Math.random()*(1-length));
      else src.start(t);
      src.stop(t+length);
    }
    const air = (a,b,d,v,attack=.005,delay=0,q=.85) => layer(a,b,d,v,attack,delay,q);
    switch (name) {
      case 'step':
        layer(185,83,.088,.14,.004);
        air(1150,430,.079,.16,.003);
        air(2850,1400,.068,.045,.012,.009);
        break;
      case 'jump':
        air(510,2550,.29,.15,.054);
        layer(215,565,.21,.068,.025);
        break;
      case 'land':
        layer(156,61,.19,.24,.006);
        air(730,205,.17,.3);
        air(1900,680,.12,.105,.005,.031);
        break;
      case 'paper':
        air(950,4700,.22,.15,.046);
        air(4800,1300,.19,.13,.023,.061);
        air(2100,980,.074,.12,.003,.114);
        break;
      case 'page':
        // Lift a corner, sweep the sheet across, then let its edge settle.
        air(2400,4100,.105,.077,.014);
        air(740,3200,.36,.21,.135,.028,1.15);
        air(3900,1250,.25,.14,.058,.172,1.3);
        air(1600,450,.13,.13,.009,.335);
        air(2950,1050,.08,.071,.006,.368);
        channel.pan.linearRampToValueAtTime(-pan,now+.38);
        break;
      case 'book':
        air(1450,245,.18,.32,.004);
        layer(235,100,.115,.17,.003);
        break;
      case 'pop':
        layer(385,890,.104,.16,.008);
        air(2900,860,.074,.085);
        break;
      case 'vortex':
        air(360,2100,.88,.17,.38,0,1.8);
        air(690,160,.65,.22,.27,.36,1.4);
        break;
      case 'marker':
        // A felt tip landing, dragging over the grain and lifting off.
        air(950,520,.06,.12,.005);
        air(1850,3300,.19,.115,.041,0,1.35);
        air(3100,1400,.21,.12,.048,.055,1.6);
        air(5300,3200,.15,.038,.02,.105);
        channel.pan.linearRampToValueAtTime(Math.min(1,pan+.09),now+.22);
        break;
      case 'key': {
        // Keycap click, short case resonance and a softer switch return.
        const weight=.78+Math.random()*.3;
        const body=470+Math.random()*165;
        air(3900,1700,.019,.16*weight,.001);
        layer(body,body*.68,.043,.075*weight,.0015,.002);
        air(1370,820,.038,.14*weight,.002,.002,1.7);
        air(2900,1600,.023,.065*weight,.001,.029+Math.random()*.012);
        break;
      }
      case 'tap':
        air(1750,550,.072,.15,.002);
        layer(375,213,.062,.085,.002);
        break;
      case 'slap':
        air(2250,670,.085,.26,.002);
        layer(330,176,.102,.125,.003);
        break;
      case 'bounce':
        // Floor impact, the ball's hollow ring, then a quiet room reflection.
        air(1480,320,.096,.36,.002);
        layer(157,76,.24,.43,.002);
        layer(231,168,.17,.2,.003);
        layer(418,347,.11,.074,.002);
        air(940,430,.135,.095,.004,.041);
        break;
      case 'throw':
        air(690,2700,.26,.17,.046);
        air(2160,740,.22,.095,.048,.083);
        break;
      case 'net':
        air(5100,1220,.33,.32,.042);
        air(1550,655,.31,.2,.028,.072);
        for (let i=0;i<5;i++) air(3900,2100,.064,.12,.002,.024*i);
        break;
      case 'cheer':
        layer(784,784,.23,.092,.006);
        layer(1175,1175,.34,.074,.006,.097);
        break;
    }
  }

  function unlock(event) {
    if (!enabled || audible() || button.contains(event.target)) return;
    // Let the first click on a silent opening unlock audio without pausing the bear.
    if (event.type === 'click' && event.currentTarget === stage.contentDocument &&
        stage.contentWindow.ioom.playing && !event.target.closest('#star,#brand')) {
      event.preventDefault();
    }
    prepare();
    context?.resume().catch(update);
  }
  button.onclick = event => {
    enabled = !audible();
    try { localStorage.setItem(key,enabled?'on':'off'); } catch {}
    if (enabled) {
      prepare();
      context?.resume().then(() => play('pop',0,.55)).catch(update);
    } else silence();
    update();
    if (event.detail) button.blur();
  };
  // The SVG is an embedded document. Gestures inside it do not bubble to the page.
  for (const doc of [document,stage.contentDocument]) {
    doc.addEventListener('click',unlock,true);
    doc.addEventListener('keydown',unlock,true);
  }
  // A swipe may not produce a click, and the arrow itself can start the next scene.
  stage.contentDocument.addEventListener('touchend',unlock,{capture:true,passive:true});
  document.addEventListener('pointerdown',unlock,{capture:true,passive:true});
  document.addEventListener('visibilitychange',()=>{ if (document.hidden) silence(); });
  stage.contentDocument.documentElement.addEventListener('foley',event=>{
    const {name,pan,level} = event.detail;
    play(name,pan,level);
  });
  if (enabled) prepare();
  update();
  return play;
}
