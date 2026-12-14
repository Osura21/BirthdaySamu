// A birthday greeting appears immediately, with no countdown or date gate.
export function initEntrance({ photo, icon, reducedMotion, music }) {
  const flower = (style = '', type = 'lilac') => `<span class="bloom bloom-${type}" style="${style}">${Array.from({ length: 8 }, (_, i) => `<i class="bloom-petal" style="--petal-angle:${i * 45}deg"></i>`).join('')}<i class="bloom-center"></i><i class="bloom-leaf leaf-one"></i><i class="bloom-leaf leaf-two"></i></span>`;
  const bouquet = (side) => `<div class="welcome-bouquet bouquet-${side}" aria-hidden="true"><svg class="bouquet-stems" viewBox="0 0 360 440" fill="none"><path d="M80 450Q170 270 150 140M90 450Q85 290 55 240M95 450Q240 290 270 150M90 450Q230 350 300 280" stroke="#a4ad96" stroke-width="2"/><path d="M130 310Q65 235 88 225Q140 232 130 310M170 325Q205 230 230 245Q230 290 170 325M230 250Q200 200 214 180Q250 200 230 250M105 380Q50 330 45 290Q110 300 105 380" fill="#b2bda2" opacity=".65"/></svg>${flower('--bloom-x:105px;--bloom-y:80px;--bloom-size:135px;--bloom-delay:.2s;', 'cream')}${flower('--bloom-x:205px;--bloom-y:135px;--bloom-size:120px;--bloom-delay:.55s;', 'lilac')}${flower('--bloom-x:10px;--bloom-y:205px;--bloom-size:110px;--bloom-delay:.85s;', 'pink')}${flower('--bloom-x:210px;--bloom-y:285px;--bloom-size:95px;--bloom-delay:1.1s;', 'cream')}${flower('--bloom-x:85px;--bloom-y:285px;--bloom-size:130px;--bloom-delay:.4s;', 'lilac')}</div>`;

  const dialog = document.createElement('dialog');
  dialog.id = 'birthday-welcome';
  dialog.className = 'birthday-welcome';
  dialog.setAttribute('aria-labelledby', 'welcome-title');
  dialog.innerHTML = `
    <div class="welcome-halo" aria-hidden="true"></div>
    <canvas id="welcome-fireworks" aria-hidden="true"></canvas>
    <div id="welcome-3d" aria-hidden="true"></div>
    <div class="welcome-topline"><span class="wordmark">${icon('sparkle')}<span>for Samu.</span></span><button class="sound-button" data-music-toggle aria-pressed="true" aria-label="Mute birthday music">${icon('music')}<span>Sound on</span><i class="sound-dot"></i></button></div>
    ${bouquet('left')}${bouquet('right')}
    <div class="welcome-content">
      <div class="welcome-eyebrow"><span>✧</span> JANUARY 07 · YOUR DAY, MY LOVE <span>✧</span></div>
      <div class="welcome-portrait"><div class="portrait-halo"></div><img src="${photo.src}" alt="Beautiful Samu in the seaside sunshine" width="${photo.width}" height="${photo.height}" fetchpriority="high"><span class="portrait-flower" aria-hidden="true">${icon('flower')}</span><span class="portrait-heart" aria-hidden="true">${icon('heart')}</span><span class="portrait-sparkle" aria-hidden="true">✧</span></div>
      <h1 id="welcome-title" tabindex="-1"><span class="welcome-title-top">Happy birthday</span><span class="welcome-title-middle">my beautiful baby</span><span class="welcome-name">samuuuu<span class="name-heart" aria-hidden="true">♡</span></span></h1>
      <div class="welcome-emojis" aria-hidden="true">${icon('flower')}<span>${icon('heart')}</span>${icon('flower')}<span>${icon('sparkle')}</span>${icon('cake')}</div>
      <p class="welcome-message">The clock strikes twelve. And all my wishes are for you.<br>Here’s a little world I made with all my love.</p>
      <button class="button welcome-enter" id="enter-birthday">Come in, birthday girl ${icon('arrow')}</button>
      <span class="welcome-signature">Forever your Osura <span>♡</span></span>
      <span class="welcome-music-hint" data-music-hint>Touch anywhere for a little music ♫</span>
    </div>
    <div class="love-story" aria-hidden="true">
      <span class="story-caption">one little bouquet, a lifetime of love</span>
      <span class="story-star story-star-one">✦</span><span class="story-star story-star-two">✧</span>
      <span class="story-ground"></span>
      <div class="story-person story-boy">
        <span class="story-head"></span><span class="story-hair"></span><span class="story-body"></span>
        <span class="story-arm story-arm-near"></span><span class="story-arm story-arm-far"></span>
        <span class="story-leg story-leg-near"></span><span class="story-leg story-leg-far"></span>
      </div>
      <div class="story-person story-girl">
        <span class="story-head"></span><span class="story-hair"></span><span class="story-body"></span>
        <span class="story-arm story-arm-near"></span><span class="story-arm story-arm-far"></span>
        <span class="story-leg story-leg-near"></span><span class="story-leg story-leg-far"></span>
      </div>
      <div class="story-bouquet"><span class="story-bouquet-wrap"></span><span class="story-stem stem-a"></span><span class="story-stem stem-b"></span><span class="story-stem stem-c"></span><span class="story-stem stem-d"></span><span class="story-rose rose-a"></span><span class="story-rose rose-b"></span><span class="story-rose rose-c"></span><span class="story-rose rose-d"></span><span class="story-bouquet-ribbon"></span></div>
      <span class="story-heart story-heart-one">♥</span><span class="story-heart story-heart-two">♥</span><span class="story-heart story-heart-three">♥</span>
    </div>
    <div class="welcome-rain" aria-hidden="true"></div>
    <div class="welcome-bottom" aria-hidden="true">A LITTLE MIDNIGHT MAGIC, JUST FOR YOU</div>
  `;
  document.body.append(dialog);
  const rain = dialog.querySelector('.welcome-rain');
  const loveStory = dialog.querySelector('.love-story');
  const canvas = dialog.querySelector('canvas');
  const context = canvas.getContext('2d');
  let frame, started = 0, closingTimer, previousFrame = 0, returnFocus;
  let width = 0, height = 0, particles = [], launched = 0;

  function resize() {
    width = innerWidth;
    height = innerHeight;
    const dpr = 1;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    context.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function burst(x, y) {
    const colors = ['#c1a0da', '#d7b37d', '#d2a4b8', '#ae9ac7', '#d4b7df'];
    for (let i = 0; i < 32; i++) {
      const angle = (i / 32) * Math.PI * 2;
      const speed = 1.1 + Math.random() * 2.6;
      particles.push({ x, y, lastX:x, lastY:y, vx:Math.cos(angle)*speed, vy:Math.sin(angle)*speed, life:1, decay:.004 + Math.random()*.003, color:colors[i%colors.length] });
    }
  }

  function animate(now) {
    if (!dialog.open || document.hidden || reducedMotion.matches) return;
    if(previousFrame && now-previousFrame<32){frame=requestAnimationFrame(animate);return;}
    const elapsed = now - started;
    const step = previousFrame ? Math.min((now - previousFrame) / 16.67, 2) : 1;
    previousFrame = now;
    context.clearRect(0, 0, width, height);
    if (launched < 8 && elapsed > launched * 1200) {
      const left = launched % 2 === 0;
      burst(width * (left ? .12 + Math.random()*.12 : .76 + Math.random()*.12), height * (.18 + Math.random()*.42));
      launched++;
    }
    for (const p of particles) {
      p.lastX = p.x; p.lastY = p.y;
      p.x += p.vx * step; p.y += p.vy * step; p.vx *= Math.pow(.994,step); p.vy += .012 * step; p.life -= p.decay * step;
      if (p.life <= 0) continue;
      context.globalAlpha = Math.max(0,p.life) * .75;
      context.strokeStyle = p.color;
      context.lineWidth = 1.3;
      context.beginPath();context.moveTo(p.lastX-p.vx*3,p.lastY-p.vy*3);context.lineTo(p.x,p.y);context.stroke();
      context.fillStyle = p.color;
      context.beginPath();context.arc(p.x,p.y,1.4,0,Math.PI*2);context.fill();
    }
    particles = particles.filter(p=>p.life>0);
    if (elapsed >= 15000 && particles.length === 0) {
      started = now;
      launched = 0;
    }
    frame = requestAnimationFrame(animate);
  }

  function shower() {
    cancelAnimationFrame(frame);
    rain.replaceChildren();
    resize();
    if (reducedMotion.matches) return;
    const rainIcons = [icon('flower'), icon('heart'), icon('sparkle'), icon('gift'), icon('cake'), icon('flower'), icon('sparkle')];
    const rainColors = ['#f5b3df','#f7d7ec','#d9b4ff','#e7c0f0','#f3d3a2','#eab0d0','#f1c8fa'];
    const count = innerWidth < 700 ? 18 : 28;
    const fragment = document.createDocumentFragment();
    for (let i = 0; i < count; i++) {
      const item = document.createElement('span');
      item.innerHTML = rainIcons[i % rainIcons.length];
      item.style.cssText = `--rain-x:${Math.random()*100}%;--rain-delay:${i<12?-Math.random()*6:Math.random()*8}s;--rain-duration:${7+Math.random()*5}s;--rain-size:${16+Math.random()*15}px;--rain-drift:${(Math.random()-.5)*180}px;--rain-spin:${(Math.random()-.5)*160}deg;--rain-color:${rainColors[i % rainColors.length]};`;
      fragment.append(item);
    }
    rain.append(fragment);
    started=performance.now();previousFrame=0;launched=0;particles=[];
    frame=requestAnimationFrame(animate);
  }

  function show(fromReplay = false) {
    clearTimeout(closingTimer);
    dialog.classList.remove('welcome-leaving');
    document.body.classList.add('modal-open');
    dialog.showModal();
    dialog.dispatchEvent(new Event('birthday:open'));
    loveStory.classList.remove('story-play');
    void loveStory.offsetWidth;
    loveStory.classList.add('story-play');
    returnFocus = document.getElementById(fromReplay ? 'replay-entrance' : 'hero-title');
    document.getElementById('welcome-title').focus({preventScroll:true});
    music.sync();
    shower();
  }
  function enter() {
    if (dialog.classList.contains('welcome-leaving')) return;
    dialog.classList.add('welcome-leaving');
    closingTimer=setTimeout(()=>dialog.close(),reducedMotion.matches?0:650);
  }
  document.getElementById('enter-birthday').addEventListener('click',enter);
  dialog.addEventListener('cancel',event=>{event.preventDefault();enter();});
  dialog.addEventListener('close',()=>{
    cancelAnimationFrame(frame);rain.replaceChildren();particles=[];context.clearRect(0,0,width,height);
    loveStory.classList.remove('story-play');
    if (!document.querySelector('dialog[open]')) document.body.classList.remove('modal-open');
    returnFocus.setAttribute('tabindex', '-1');
    returnFocus.focus({preventScroll:true});
    if (returnFocus.id === 'replay-entrance') returnFocus.removeAttribute('tabindex');
  });
  document.getElementById('replay-entrance').addEventListener('click',()=>show(true));
  window.addEventListener('resize',()=>{if(dialog.open)resize();});
  document.addEventListener('visibilitychange',()=>{cancelAnimationFrame(frame);if(!document.hidden&&dialog.open&&!reducedMotion.matches)frame=requestAnimationFrame(animate);});
  reducedMotion.addEventListener('change',()=>{if(dialog.open)shower();});
  show();
}
