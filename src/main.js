import "./style.css";
import photos from "./photos.json";
import { letter, reasons } from "./content.js";

const icons = {
  sparkle:
    '<path d="m12 2 2.8 7.2L22 12l-7.2 2.8L12 22l-2.8-7.2L2 12l7.2-2.8Z"/>',
  heart:
    '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  diagonal: '<path d="M6 18 18 6M6 6h12v12"/>',
  down: '<path d="M12 4v16m-6-6 6 6 6-6"/>',
  close: '<path d="m6 6 12 12M6 18 18 6"/>',
  music:
    '<path d="M9 18V5l12-2v13M9 9l12-2"/><ellipse cx="6" cy="18" rx="3" ry="3"/><ellipse cx="18" cy="16" rx="3" ry="3"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
  infinity:
    '<path d="M12 12c-2-3-3.5-5-6-5a5 5 0 0 0 0 10c2.5 0 4-2 6-5Zm0 0c2-3 3.5-5 6-5a5 5 0 0 1 0 10c-2.5 0-4-2-6-5Z"/>',
  volume:
    '<path d="m11 5-6 4H2v6h3l6 4ZM15 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>',
  envelope:
    '<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 6 9 7 9-7"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
};
const icon = (name, cls = "") =>
  `<svg class="icon ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name] || icons.sparkle}</svg>`;
const photo = (id) => photos.find((p) => p.id === id);
const photoTag = (id, className = "", eager = false) => {
  const p = photo(id);
  return `<img src="${eager ? p.src : p.thumb}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" alt="${photoCaption(id)}" class="${className}" width="${p.width}" height="${p.height}" />`;
};
function photoCaption(id) {
  const captions = {
    7: "Samu in the golden seaside light",
    18: "Samu holding flowers by the ocean",
    22: "A sunset together by the sea",
    24: "A little promise, held close",
    32: "Off on another adventure together",
    34: "A kiss beside the waterfall",
    38: "Side by side at the ocean",
    40: "Just us and the ocean",
    42: "Hand in hand, by the sea",
    43: "Celebrating a beautiful milestone together",
    44: "A moment worth keeping forever",
    48: "Taking in the mountain view together",
    52: "A little birthday magic",
  };
  return (
    captions[id] ||
    `A favourite moment from our collection, ${id} of ${photos.length}`
  );
}
const previewIds = [22, 34, 44, 48, 18, 32];
const captions = [
  "You, me & a little sunset",
  "My favourite place is with you",
  "Your wins are my favourite wins",
  "A world to discover, together",
  "A little magic called you",
  "Always up for another adventure",
];

document.querySelector("#app").innerHTML = `
  <a class="skip-link" href="#memories">Skip to our memories</a>
  <div class="page-atmosphere" aria-hidden="true"></div>
  <canvas id="stardust" aria-hidden="true"></canvas>
  <header class="site-header">
    <a href="#home" class="wordmark" aria-label="For Samu, home">${icon("sparkle")}<span>for Samu<span class="wordmark-dot">.</span></span></a>
    <nav aria-label="Main navigation">
      <a class="nav-link active" href="#home">Our universe</a>
      <a class="nav-link" href="#memories">The memories</a>
      <a class="nav-link" href="#surprise">A little surprise ${icon("sparkle")}</a>
    </nav>
    <button class="sound-button" id="sound-toggle" aria-pressed="false" aria-label="Play gentle background music">${icon("music")}<span>Sound off</span><i class="sound-dot"></i></button>
  </header>
  <main>
    <section class="hero" id="home" aria-labelledby="hero-title">
      <div class="hero-glow" aria-hidden="true"></div>
      <div class="hero-copy">
        <div class="eyebrow birthday-eyebrow"><span class="tiny-star">✦</span> JANUARY 07 <span class="eyebrow-divider"></span> THE WORLD GOT LUCKIER</div>
        <h1 id="hero-title">Some souls<br>make life<br><em>feel like magic.</em></h1>
        <p class="hero-dedication">You’re my favourite kind, Samu.</p>
        <p class="hero-description">A little universe of our memories, a few hidden surprises,<br class="desktop-br"> and all the love I can fit into a screen. Just for you.</p>
        <div class="hero-actions"><a class="button button-primary" href="#memories">Enter our little universe ${icon("diagonal")}</a><button class="letter-link" data-open-letter>A note for you ${icon("heart")}</button></div>
        <div class="made-with"><span class="small-line"></span> MADE WITH LOVE, BY OSURA</div>
      </div>
      <div class="hero-art" aria-label="A constellation of our favourite photographs">
        <div class="orbit orbit-one" aria-hidden="true"></div><div class="orbit orbit-two" aria-hidden="true"></div>
        <div id="heart-scene" aria-hidden="true"></div>
        <span class="art-star star-a" aria-hidden="true">✦</span><span class="art-star star-b" aria-hidden="true">✧</span><span class="art-star star-c" aria-hidden="true">✦</span>
        <button class="floating-photo photo-back" data-photo="22" aria-label="View our sunset memory">${photoTag(22, "", true)}<span>our little forever ♡</span></button>
        <button class="floating-photo photo-main" data-photo="18" aria-label="View Samu's seaside portrait">${photoTag(18, "", true)}<span class="photo-main-label">the birthday girl <span>♡</span></span></button>
        <button class="floating-photo photo-front" data-photo="44" aria-label="View our graduation memory">${photoTag(44, "", true)}<span>my favourite human.</span></button>
        <div class="birthday-seal"><span>HAPPY BIRTHDAY</span>${icon("heart")}<span>MY ONE & ONLY</span></div>
        <span class="handwritten hero-handwriting">in every universe,<br>it’s you.</span>
        <svg class="doodle-arrow" viewBox="0 0 100 70" fill="none" aria-hidden="true"><path d="M5 6c36-11 69 15 53 34C39 62 33 24 57 28c18 3 25 20 24 33m-11-10 11 12 9-14" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>
      </div>
      <div class="hero-bottom"><span>A BIRTHDAY MADE OF LITTLE WONDERS</span><a href="#memories">SCROLL TO FEEL THE MAGIC <span class="scroll-capsule">${icon("down")}</span></a><span>EST. 07 JANUARY 2004</span></div>
    </section>
    <div class="love-ribbon" aria-hidden="true"><div>${Array(4).fill(`<span>57 little moments</span><b>✧</b><span>one favourite person</span><b>✧</b><span>infinite reasons to love you</span><b>✧</b>`).join("")}</div></div>
    <section class="memories section" id="memories" aria-labelledby="memories-title">
      <div class="section-heading reveal"><div><div class="eyebrow">01 <span class="small-line"></span> OUR MEMORY CONSTELLATION</div><h2 id="memories-title">If moments were stars,<br><em>you’d be my whole sky.</em></h2></div><p>Some big adventures. Some beautifully ordinary days.<br>Every one of them, better with you.</p></div>
      <div class="memory-grid">${previewIds.map((id, i) => `<button class="memory-card reveal" data-photo="${id}" style="--card-rotation:${[-3, 2, -2, 2.5, -2, 3][i]}deg;--delay:${(i % 3) * 90}ms" aria-label="View ${photoCaption(id)}"><div class="memory-image">${photoTag(id)}<span class="photo-expand">${icon("diagonal")}</span></div><div class="memory-caption"><span>${captions[i]}</span><span class="memory-number">0${i + 1}</span></div></button>`).join("")}</div>
      <div class="gallery-invitation reveal"><div class="mini-photo-stack">${[8, 40, 57].map((id) => photoTag(id)).join("")}</div><p>There’s a whole little world in here.<span>All ${photos.length} of our moments, kept close.</span></p><button class="button button-outline" id="open-gallery">Open our memory box ${icon("grid")}</button></div>
    </section>
    <section class="reasons section" id="little-things" aria-labelledby="reasons-title">
      <div class="center-heading reveal"><div class="eyebrow">02 <span class="small-line"></span> THE LITTLE THINGS</div><h2 id="reasons-title">A thousand reasons.<br><em>And then a thousand more.</em></h2><p>A few of my favourite things about my favourite person.<br>Touch a card. There’s a little love hiding inside.</p></div>
      <div class="reasons-grid">${reasons.map((r, i) => `<button class="reason-card reveal" aria-expanded="false" aria-controls="reason-${i}" style="--delay:${i * 80}ms"><span class="reason-front"><span class="reason-index">0${i + 1}</span><span class="reason-symbol">${icon(r.symbol)}</span><span class="reason-title">${r.title}</span><span class="reason-hint">A LITTLE REASON TO LOVE YOU ${icon("diagonal")}</span></span><span class="reason-back" id="reason-${i}" aria-hidden="true">${icon(r.symbol)}<span>${r.text}</span><small>WITH ALL MY HEART ♡</small></span></button>`).join("")}</div>
    </section>
    <section class="letter-section section" id="letter" aria-labelledby="letter-title">
      <div class="letter-visual reveal"><div class="letter-aura"></div><div class="floating-sparkles" aria-hidden="true">✦<span>✧</span><i>✦</i></div><button class="envelope" data-open-letter aria-label="Open your love letter from Osura"><span class="envelope-paper"><span>My dearest Samu,</span><i></i><i></i><i></i><span>Always, Osura</span></span><span class="envelope-back"></span><span class="envelope-front"></span><span class="envelope-flap"></span><span class="wax-seal">${icon("heart")}</span></button><span class="handwritten envelope-note">some things are better<br>said from the heart.</span></div>
      <div class="letter-copy reveal"><div class="eyebrow">03 <span class="small-line"></span> SEALED WITH A LITTLE LOVE</div><h2 id="letter-title">If my heart<br>could write <em>a letter.</em></h2><p>There are things I don’t say enough.<br>So I put a few of them here, in a little corner<br class="desktop-br"> of the internet that belongs only to you.</p><button class="button button-outline" data-open-letter>Open your letter ${icon("envelope")}</button><span class="letter-postscript">To Samudi. From your biggest fan.</span></div>
    </section>
    <section class="surprise-section section" id="surprise" aria-labelledby="surprise-title"><div class="surprise-stars" aria-hidden="true">✦<span>✧</span><i>✦</i></div><div class="center-heading reveal"><div class="eyebrow">04 <span class="small-line"></span> ONE LAST LITTLE THING</div><div class="gift-teaser" aria-hidden="true"><div class="gift-bow"><i></i><i></i></div><div class="gift-lid"></div><div class="gift-body"></div><div class="gift-ribbon"></div></div><h2 id="surprise-title">What’s a birthday<br>without <em>a little surprise?</em></h2><p>I saved a little extra magic for you.<br>Go on, birthday girl. This one’s yours.</p><button class="button button-primary" id="open-surprise">Unwrap your surprise ${icon("sparkle")}</button><span class="surprise-footnote">A WISH, A LITTLE STARDUST & SO MUCH LOVE</span></div></section>
    <section class="closing-note reveal"><span class="closing-star">✧</span><p>Of all the times, in all the worlds,<br>how lucky am I <em>to be here with you.</em></p><span class="handwritten">Happy birthday, my Samu. ♡</span></section>
  </main>
  <footer><a href="#home" class="wordmark">${icon("sparkle")}<span>for Samu.</span></a><span>A little universe. An endless love.</span><span>MADE WITH ${icon("heart")} BY OSURA</span><a class="back-top" href="#home" aria-label="Back to top">${icon("down")}</a></footer>
  <dialog class="gallery-dialog" id="gallery-dialog" aria-labelledby="gallery-title"><div class="dialog-header"><div><div class="eyebrow">EVERY PHOTO, A LITTLE PIECE OF US</div><h2 id="gallery-title">Our memory <em>box.</em></h2></div><button class="icon-button" data-close aria-label="Close memory box">${icon("close")}</button></div><p class="gallery-count">${photos.length} moments. One beautiful little story.</p><div class="full-gallery">${photos.map((p) => `<button data-photo="${p.id}" aria-label="View memory ${p.id} of ${photos.length}">${photoTag(p.id)}<span>${String(p.id).padStart(2, "0")} ${icon("diagonal")}</span></button>`).join("")}</div></dialog>
  <dialog class="lightbox" id="lightbox" aria-label="Photo viewer"><button class="icon-button lightbox-close" data-close aria-label="Close photo">${icon("close")}</button><button class="icon-button lightbox-prev" id="prev-photo" aria-label="Previous photo">${icon("arrow")}</button><figure><img id="lightbox-image" alt=""/><figcaption><span id="lightbox-caption"></span><span id="lightbox-count"></span></figcaption></figure><button class="icon-button lightbox-next" id="next-photo" aria-label="Next photo">${icon("arrow")}</button></dialog>
  <dialog class="letter-dialog" id="letter-dialog" aria-labelledby="love-letter-title"><button class="icon-button" data-close aria-label="Close love letter">${icon("close")}</button><div class="letter-document"><div class="eyebrow">A LETTER FOR MY FAVOURITE PERSON</div><span class="letter-date">January 7 · Your day, always</span><h2 id="love-letter-title">My dearest <em>Samu,</em></h2>${letter.map((p) => `<p>${p}</p>`).join("")}<p class="sinhala-note">Mage lassana Samu, mama oyata godak adarei. ♡</p><div class="letter-signature"><span>Always yours,</span><span class="handwritten">Osura</span></div><div class="letter-end">✦</div></div></dialog>
  <dialog class="surprise-dialog" id="surprise-dialog" aria-labelledby="wish-title"><button class="icon-button" data-close aria-label="Close birthday surprise">${icon("close")}</button><div id="wish-stage"><div class="eyebrow">A LITTLE BIRTHDAY RITUAL</div><h2 id="wish-title">Close your eyes.<br><em>Make a wish.</em></h2><p>Something beautiful. Something just for you.</p><div class="cake-scene" aria-hidden="true"><div class="cake-plate"></div><div class="cake-tier tier-bottom"></div><div class="cake-tier tier-top"></div><div class="cake-icing"></div><div class="cake-pearls">· · · · · · · · · ·</div><div class="candle"><span class="flame"></span><span class="wick"></span></div><div class="cake-glow"></div><span class="cake-sparkle cake-sparkle-a">✦</span><span class="cake-sparkle cake-sparkle-b">✧</span></div><button class="button button-primary" id="blow-candle">I made my wish ${icon("sparkle")}</button><small class="wish-hint">MAKE A WISH, THEN TAP TO BLOW OUT THE CANDLE</small></div><div id="birthday-stage" hidden><div class="eyebrow">THE UNIVERSE IS CELEBRATING YOU</div><div class="birthday-portrait">${photoTag(7)}</div><h2>Happy birthday,<br><em>my beautiful Samu.</em></h2><p>May your wishes find their way to you.<br>And may I be there for all the beautiful things ahead.</p><span class="handwritten birthday-signoff">You are so, so loved. — Osura ♡</span><button class="button button-outline" id="replay-wish">A little more magic ${icon("sparkle")}</button></div></dialog>
  <canvas id="confetti" aria-hidden="true"></canvas>
  <div id="announcement" class="sr-only" role="status" aria-live="polite"></div>
`;

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const revealObserver = new IntersectionObserver(
  (entries) =>
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    }),
  { threshold: 0.08 },
);
document
  .querySelectorAll(".reveal")
  .forEach((el) => revealObserver.observe(el));

const navigationObserver = new IntersectionObserver(
  (entries) =>
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        document
          .querySelectorAll(".nav-link")
          .forEach((a) =>
            a.classList.toggle("active", a.hash === `#${entry.target.id}`),
          );
      }
    }),
  { rootMargin: "-15% 0px -55% 0px" },
);
["home", "memories", "surprise"].forEach((id) =>
  navigationObserver.observe(document.getElementById(id)),
);

document.querySelectorAll(".floating-photo, .memory-card").forEach((card) => {
  card.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse" || reducedMotion.matches) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty(
      "--tilt-x",
      `${((e.clientY - r.top - r.height / 2) / r.height) * -9}deg`,
    );
    card.style.setProperty(
      "--tilt-y",
      `${((e.clientX - r.left - r.width / 2) / r.width) * 12}deg`,
    );
  });
  card.addEventListener("pointerleave", () => {
    card.style.setProperty("--tilt-x", "0deg");
    card.style.setProperty("--tilt-y", "0deg");
  });
});

const dialogs = [...document.querySelectorAll("dialog")];
function showDialog(dialog) {
  if (!dialog.open) dialog.showModal();
  document.body.classList.add("modal-open");
}
function closeDialog(dialog) {
  dialog.close();
}
dialogs.forEach((dialog) => {
  dialog
    .querySelector("[data-close]")
    .addEventListener("click", () => closeDialog(dialog));
  dialog.addEventListener("click", (e) => {
    if (e.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (
      e.clientX < r.left ||
      e.clientX > r.right ||
      e.clientY < r.top ||
      e.clientY > r.bottom
    )
      closeDialog(dialog);
  });
  dialog.addEventListener("close", () => {
    if (!dialogs.some((d) => d.open))
      document.body.classList.remove("modal-open");
  });
});
document
  .querySelectorAll("[data-open-letter]")
  .forEach((b) =>
    b.addEventListener("click", () =>
      showDialog(document.getElementById("letter-dialog")),
    ),
  );
document
  .getElementById("open-gallery")
  .addEventListener("click", () =>
    showDialog(document.getElementById("gallery-dialog")),
  );

let currentPhoto = 1;
const lightbox = document.getElementById("lightbox");
function setPhoto(id) {
  currentPhoto = ((id - 1 + photos.length) % photos.length) + 1;
  const p = photo(currentPhoto);
  const img = document.getElementById("lightbox-image");
  img.src = p.src;
  img.alt = photoCaption(currentPhoto);
  document.getElementById("lightbox-caption").textContent =
    photoCaption(currentPhoto);
  document.getElementById("lightbox-count").textContent =
    `${String(currentPhoto).padStart(2, "0")} / ${photos.length}`;
}
document.querySelectorAll("[data-photo]").forEach((b) =>
  b.addEventListener("click", () => {
    setPhoto(Number(b.dataset.photo));
    showDialog(lightbox);
  }),
);
document
  .getElementById("prev-photo")
  .addEventListener("click", () => setPhoto(currentPhoto - 1));
document
  .getElementById("next-photo")
  .addEventListener("click", () => setPhoto(currentPhoto + 1));
lightbox.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") {
    e.preventDefault();
    setPhoto(currentPhoto - 1);
  }
  if (e.key === "ArrowRight") {
    e.preventDefault();
    setPhoto(currentPhoto + 1);
  }
});
let touchStart;
lightbox.addEventListener(
  "touchstart",
  (e) => {
    touchStart = e.changedTouches[0].screenX;
  },
  { passive: true },
);
lightbox.addEventListener(
  "touchend",
  (e) => {
    const dx = e.changedTouches[0].screenX - touchStart;
    if (Math.abs(dx) > 60) setPhoto(currentPhoto + (dx < 0 ? 1 : -1));
  },
  { passive: true },
);

document.querySelectorAll(".reason-card").forEach((card) =>
  card.addEventListener("click", () => {
    const open = card.getAttribute("aria-expanded") !== "true";
    card.setAttribute("aria-expanded", String(open));
    card
      .querySelector(".reason-back")
      .setAttribute("aria-hidden", String(!open));
    card
      .querySelector(".reason-front")
      .setAttribute("aria-hidden", String(open));
  }),
);

const surprise = document.getElementById("surprise-dialog");
const wishStage = document.getElementById("wish-stage");
const birthdayStage = document.getElementById("birthday-stage");
let birthdayTimeout;
let wishComplete = false;
document.getElementById("open-surprise").addEventListener("click", () => {
  showDialog(surprise);
  if (wishComplete) celebrate();
});
document.getElementById("blow-candle").addEventListener("click", (e) => {
  e.currentTarget.disabled = true;
  surprise.classList.add("wish-made");
  document.getElementById("announcement").textContent =
    "Your wish is on its way. Happy birthday, Samu!";
  birthdayTimeout = setTimeout(
    () => {
      wishStage.hidden = true;
      birthdayStage.hidden = false;
      wishComplete = true;
      surprise.setAttribute("aria-labelledby", "birthday-heading");
      birthdayStage.querySelector("h2").id = "birthday-heading";
      celebrate();
      document.getElementById("replay-wish").focus({ preventScroll: true });
    },
    reducedMotion.matches ? 100 : 1100,
  );
});
surprise.addEventListener("close", () => {
  if (!wishComplete) {
    clearTimeout(birthdayTimeout);
    surprise.classList.remove("wish-made");
    document.getElementById("blow-candle").disabled = false;
  }
});
document
  .getElementById("replay-wish")
  .addEventListener("click", () => celebrate());

// A soft, original music-box motif, generated locally. Sound only starts on a tap.
let audioContext,
  musicInterval,
  masterGain,
  musicOn = false,
  noteIndex = 0;
const melody = [
  523.25, 659.25, 783.99, 987.77, 880, 783.99, 659.25, 587.33, 523.25, 659.25,
  783.99, 1046.5, 987.77, 783.99, 659.25, 523.25,
];
function playTone(frequency, time, duration, volume) {
  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();
  oscillator.type = "sine";
  oscillator.frequency.value = frequency;
  gain.gain.setValueAtTime(0, time);
  gain.gain.linearRampToValueAtTime(volume, time + 0.025);
  gain.gain.exponentialRampToValueAtTime(0.0001, time + duration);
  oscillator.connect(gain);
  gain.connect(masterGain);
  oscillator.start(time);
  oscillator.stop(time + duration + 0.05);
  oscillator.onended = () => {
    oscillator.disconnect();
    gain.disconnect();
  };
}
function musicTick() {
  if (!musicOn || document.hidden) return;
  const t = audioContext.currentTime;
  playTone(melody[noteIndex % melody.length], t, 2.6, 0.13);
  if (noteIndex % 4 === 0) {
    playTone(130.81, t, 4, 0.1);
    playTone(noteIndex % 8 === 0 ? 196 : 174.61, t, 4, 0.06);
  }
  noteIndex++;
}
document.getElementById("sound-toggle").addEventListener("click", async () => {
  const b = document.getElementById("sound-toggle");
  try {
    if (!audioContext) {
      audioContext = new (window.AudioContext || window.webkitAudioContext)();
      masterGain = audioContext.createGain();
      masterGain.gain.value = 0.45;
      masterGain.connect(audioContext.destination);
    }
    if (!musicOn) {
      await audioContext.resume();
      musicOn = true;
      masterGain.gain.setTargetAtTime(0.45, audioContext.currentTime, 0.15);
      musicTick();
      musicInterval = setInterval(musicTick, 720);
    } else {
      musicOn = false;
      clearInterval(musicInterval);
      masterGain.gain.setTargetAtTime(0, audioContext.currentTime, 0.1);
    }
    b.setAttribute("aria-pressed", String(musicOn));
    b.setAttribute(
      "aria-label",
      musicOn ? "Mute background music" : "Play gentle background music",
    );
    b.querySelector("span").textContent = musicOn ? "Sound on" : "Sound off";
  } catch {
    document.getElementById("announcement").textContent =
      "Sound is unavailable in this browser. All the little surprises are still here.";
  }
});
document.addEventListener("visibilitychange", () => {
  if (!audioContext) return;
  if (document.hidden) audioContext.suspend();
  else if (musicOn) audioContext.resume();
});

// Star dust and celebration particles share no outside services or trackers.
const starCanvas = document.getElementById("stardust");
const starCtx = starCanvas.getContext("2d");
let stars = [];
let sw, sh;
let starFrame;
function sizeStars() {
  sw = window.innerWidth;
  sh = window.innerHeight;
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  starCanvas.width = sw * dpr;
  starCanvas.height = sh * dpr;
  starCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  stars = Array.from({ length: sw < 600 ? 45 : 95 }, () => ({
    x: Math.random() * sw,
    y: Math.random() * sh,
    r: Math.random() * 1.1 + 0.25,
    phase: Math.random() * Math.PI * 2,
    speed: Math.random() * 0.3 + 0.1,
  }));
}
function drawStars(t = 0) {
  starCtx.clearRect(0, 0, sw, sh);
  for (const s of stars) {
    starCtx.globalAlpha =
      0.2 + (0.5 + 0.5 * Math.sin(t * 0.0005 + s.phase)) * 0.55;
    starCtx.fillStyle = "#dfc9ff";
    starCtx.beginPath();
    starCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    starCtx.fill();
  }
  if (!reducedMotion.matches && !document.hidden)
    starFrame = requestAnimationFrame(drawStars);
}
sizeStars();
drawStars();
window.addEventListener("resize", sizeStars);
document.addEventListener("visibilitychange", () => {
  cancelAnimationFrame(starFrame);
  if (!document.hidden) drawStars();
});
reducedMotion.addEventListener("change", () => {
  cancelAnimationFrame(starFrame);
  drawStars();
});

const confettiCanvas = document.getElementById("confetti");
const confettiCtx = confettiCanvas.getContext("2d");
let confettiFrame;
function celebrate() {
  if (reducedMotion.matches) return;
  cancelAnimationFrame(confettiFrame);
  // Put the canvas in the open dialog so particles are above the browser's top layer.
  surprise.append(confettiCanvas);
  const w = innerWidth,
    h = innerHeight;
  const dpr = Math.min(devicePixelRatio, 2);
  confettiCanvas.width = w * dpr;
  confettiCanvas.height = h * dpr;
  confettiCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const colors = ["#dac1ff", "#ad7ee0", "#f4d6aa", "#fff4eb", "#d6a3c8"];
  const particles = Array.from({ length: 120 }, () => ({
    x: w / 2,
    y: h * 0.4,
    vx: (Math.random() - 0.5) * 15,
    vy: Math.random() * -15 - 3,
    size: Math.random() * 6 + 3,
    color: colors[Math.floor(Math.random() * colors.length)],
    spin: Math.random() * 6,
    rotation: Math.random() * Math.PI * 2,
  }));
  let last = performance.now(),
    started = last;
  function frame(now) {
    const dt = Math.min((now - last) / 16.7, 2);
    last = now;
    confettiCtx.clearRect(0, 0, w, h);
    let alive = false;
    for (const p of particles) {
      p.x += p.vx * dt;
      p.vy += 0.085 * dt;
      p.y += p.vy * dt;
      p.rotation += p.spin * 0.015 * dt;
      if (p.y < h + 30) {
        alive = true;
        confettiCtx.save();
        confettiCtx.globalAlpha = Math.min(1, (7000 - (now - started)) / 1600);
        confettiCtx.translate(p.x, p.y);
        confettiCtx.rotate(p.rotation);
        confettiCtx.fillStyle = p.color;
        confettiCtx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.5);
        confettiCtx.restore();
      }
    }
    if (alive && now - started < 7000 && surprise.open)
      confettiFrame = requestAnimationFrame(frame);
    else confettiCtx.clearRect(0, 0, w, h);
  }
  confettiFrame = requestAnimationFrame(frame);
}

// The scene is loaded separately so the page and photos can appear immediately.
import("./scene.js")
  .then(({ initScene }) =>
    initScene(document.getElementById("heart-scene"), reducedMotion),
  )
  .catch(() =>
    document.getElementById("heart-scene").classList.add("scene-fallback"),
  );
