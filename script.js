/* ============================================================
   GLOBAL BACKGROUND — STARS
============================================================ */
(function createStars() {
  const c = document.getElementById('global-stars');
  for (let i = 0; i < 150; i++) {
    const s = document.createElement('div');
    s.classList.add('star');
    const sz = Math.random() * 2.5 + 0.4;
    s.style.cssText = `
      width:${sz}px; height:${sz}px;
      left:${Math.random()*100}%;
      top:${Math.random()*100}%;
      --d:${(Math.random()*3+1.5).toFixed(1)}s;
      --o:${(Math.random()*0.55+0.15).toFixed(2)};
      animation-delay:${(Math.random()*5).toFixed(1)}s;
    `;
    c.appendChild(s);
  }
})();

/* ============================================================
   GLOBAL BACKGROUND — PETALS
============================================================ */
(function createPetals() {
  const c  = document.getElementById('global-petals');
  const em = ['🌸','🌺','🌷','💮','✿'];
  for (let i = 0; i < 22; i++) {
    const p = document.createElement('div');
    p.classList.add('petal');
    p.textContent = em[Math.floor(Math.random() * em.length)];
    const dur = (Math.random() * 12 + 8).toFixed(1);
    p.style.cssText = `
      left:${Math.random()*100}%;
      font-size:${(Math.random()*0.9+0.7).toFixed(1)}rem;
      animation-duration:${dur}s;
      animation-delay:${(Math.random()*16).toFixed(1)}s;
    `;
    c.appendChild(p);
  }
})();

/* ============================================================
   SECTION MANAGER
============================================================ */
const SECTIONS = [
  'section-lock',      // 0
  'section-intro',     // 1
  'section-letter',    // 2
  'section-timeline',  // 3
  'section-flipcards', // 4
  'section-bubbles',   // 5
  'section-ramadan',   // 6
  'section-promises',  // 7
  'section-gallery',   // 8
  'section-cake',      // 9
  'section-gift',      // 10
  'section-wish',      // 11
  'section-ring',      // 12
  'section-credits',   // 13
];
let currentSection = 0;

function showSection(index) {
  SECTIONS.forEach((id, i) => {
    const el = document.getElementById(id);
    if (el) el.style.display = (i === index) ? 'flex' : 'none';
  });
  currentSection = index;
  window.scrollTo({ top: 0, behavior: 'smooth' });

  // trigger section-specific init
  if (index === 1) setTimeout(runIntroAnimation, 150);
  if (index === 2) setTimeout(runLetterAnimation, 300);
  if (index === 3) setTimeout(buildTimeline,      200);
  if (index === 4) setTimeout(buildFlipCards,     200);
  if (index === 5) setTimeout(buildBubbles,       200);
  if (index === 6) setTimeout(runRamadanAnim,     200);
  if (index === 7) setTimeout(runPromisesAnim,    200);
  if (index === 8) setTimeout(buildGallery,       200);
  if (index === 9)  setTimeout(buildCake,         200);
  if (index === 10) setTimeout(buildGiftBox,      200);
  if (index === 11) setTimeout(buildWishSection,  200);
  if (index === 12) setTimeout(buildRingSection,  200);
  if (index === 13) setTimeout(buildCredits,      200);
}

function nextSection() {
  if (currentSection < SECTIONS.length - 1) showSection(currentSection + 1);
}

// Boot — show lock only
showSection(0);


/* ============================================================
   SECTION 1 — PASSWORD LOCK
============================================================ */
const PASSWORD = 'do you know i love you';

function checkPassword() {
  const input = document.getElementById('lockInput');
  const error = document.getElementById('lockError');
  const val   = input.value.trim().toLowerCase();

  if (val === PASSWORD) {
    doUnlock();
  } else {
    error.classList.add('show');
    input.classList.add('shake');
    setTimeout(() => {
      input.classList.remove('shake');
      input.value = '';
    }, 450);
    setTimeout(() => error.classList.remove('show'), 2800);
  }
}

function doUnlock() {
  const flash = document.getElementById('unlockFlash');
  flash.style.transition = 'opacity 0.18s ease';
  flash.style.opacity    = '1';
  flash.style.pointerEvents = 'all';
  setTimeout(() => {
    showSection(1);
    flash.style.transition = 'opacity 0.7s ease';
    flash.style.opacity    = '0';
    setTimeout(() => { flash.style.pointerEvents = 'none'; }, 800);
  }, 280);
}

document.getElementById('lockInput').addEventListener('keydown', e => {
  if (e.key === 'Enter') checkPassword();
});


/* ============================================================
   SECTION 2 — CINEMATIC INTRO
============================================================ */
function runIntroAnimation() {
  const label    = document.getElementById('introLabel');
  const letters  = document.querySelectorAll('.intro-name-letter');
  const glow     = document.getElementById('introGlow');
  const subtitle = document.getElementById('introSubtitle');
  const date     = document.getElementById('introDate');
  const hearts   = document.getElementById('introHearts');
  const beginBtn = document.getElementById('introBeginBtn');

  // reset
  label.style.opacity = '0';
  letters.forEach(l => l.classList.remove('lit'));
  glow.classList.remove('expand');
  subtitle.classList.remove('show');
  date.classList.remove('show');
  hearts.classList.remove('show');
  beginBtn.classList.remove('show');

  spawnConfetti();

  setTimeout(() => {
    label.style.transition = 'opacity 0.9s ease';
    label.style.opacity    = '1';
  }, 200);

  letters.forEach((letter, i) => {
    setTimeout(() => letter.classList.add('lit'), 900 + i * 240);
  });

  setTimeout(() => glow.classList.add('expand'),        2500);
  setTimeout(() => subtitle.classList.add('show'),      3200);
  setTimeout(() => date.classList.add('show'),          3900);
  setTimeout(() => hearts.classList.add('show'),        4500);
  setTimeout(() => beginBtn.classList.add('show'),      5200);
}

function spawnConfetti() {
  const section = document.getElementById('section-intro');
  const colors  = ['#e8849a','#c4527a','#b06bd4','#d4a574','#f5dce8','#c9a0b8','#7b3fa0'];
  section.querySelectorAll('.confetti-piece').forEach(el => el.remove());
  for (let i = 0; i < 90; i++) {
    const piece = document.createElement('div');
    piece.classList.add('confetti-piece');
    const color = colors[Math.floor(Math.random() * colors.length)];
    piece.style.cssText = `
      left:${Math.random()*100}%;
      background:${color};
      --cd:${(Math.random()*3+2).toFixed(1)}s;
      --cdelay:${(Math.random()*2.5).toFixed(2)}s;
      border-radius:${Math.random()>0.5?'50%':'2px'};
      width:${(Math.random()*7+4).toFixed(0)}px;
      height:${(Math.random()*7+4).toFixed(0)}px;
    `;
    section.appendChild(piece);
  }
}


/* ============================================================
   SECTION 3 — LOVE LETTER (typewriter)
============================================================ */
const LETTER_CONTENT = [
  { type: 'salutation', text: 'My dearest Babui,' },
  { type: 'para', text: 'From the moment we first met, to every ordinary day since — it all feels like a dream I never want to wake up from. With you, every single day is a new adventure, a new reason to smile.' },
  { type: 'para', text: 'I love your smile, your angry face, the way you care, your bitter little talks, your warmth — every piece of you holds a permanent place in my heart. I want to hold your hand through all of it. Keep you close, always.' },
  { type: 'para', text: 'You are the reason I smile. You are the reason I am who I am, and who I want to become. Thank you for walking into my life as my angel, my Bou.' },
  { type: 'para', text: 'Happy Birthday to the love of my life — the one I want to grow old with, and love even beyond.' },
];

let letterAnimating = false;

function runLetterAnimation() {
  if (letterAnimating) return;
  letterAnimating = true;

  const bodyEl    = document.getElementById('letterBody');
  const sigEl     = document.getElementById('letterSignature');
  const nextBtn   = document.getElementById('letterNextBtn');
  const cursor    = document.getElementById('letterCursor');

  // reset
  bodyEl.innerHTML = '';
  sigEl.classList.remove('show');
  nextBtn.classList.remove('show');

  // re-append cursor
  bodyEl.appendChild(cursor);

  let blockIndex = 0;

  function typeNextBlock() {
    if (blockIndex >= LETTER_CONTENT.length) {
      // all done — show signature then next button
      setTimeout(() => sigEl.classList.add('show'),   400);
      setTimeout(() => nextBtn.classList.add('show'), 1400);
      // hide cursor
      if (cursor.parentNode) cursor.style.display = 'none';
      letterAnimating = false;
      return;
    }

    const block = LETTER_CONTENT[blockIndex];
    blockIndex++;

    let el;
    if (block.type === 'salutation') {
      el = document.createElement('span');
      el.classList.add('letter-salutation');
      el.style.display = 'block';
    } else {
      el = document.createElement('p');
      el.style.marginBottom = '20px';
    }

    bodyEl.insertBefore(el, cursor);

    typeText(el, block.text, 28, () => {
      // small pause between blocks
      setTimeout(typeNextBlock, 350);
    });
  }

  // slight delay before starting
  setTimeout(typeNextBlock, 600);
}

function typeText(el, text, speed, onDone) {
  let i = 0;
  function tick() {
    if (i < text.length) {
      el.textContent += text[i];
      i++;
      setTimeout(tick, speed + Math.random() * 18);
    } else {
      if (onDone) onDone();
    }
  }
  tick();
}

/* ============================================================
   SECTION 4 — OUR STORY TIMELINE
============================================================ */
const TIMELINE_ITEMS = [
  {
    date:  '5 January',
    emoji: '💬',
    event: 'The day we first talked',
    note:  'A simple conversation that changed everything. I didn\'t know then that this would be the beginning of my favourite story.',
    side:  'left',
  },
  {
    date:  '18 January',
    emoji: '🌟',
    event: 'The day we first met',
    note:  'I still remember every detail. Meeting you in person felt like finally finding something I didn\'t know I was looking for.',
    side:  'right',
  },
  {
    date:  '19 January',
    emoji: '💑',
    event: 'Our anniversary — the day we became us',
    note:  'The day I got to call you mine. I\'d choose this day again every single time.',
    side:  'left',
  },
  {
    date:  '24 January',
    emoji: '💍',
    event: 'We exchanged rings',
    note:  'Just for fun, we said. Two years later I still wear mine every single day — because it was never just for fun.',
    side:  'right',
    cls:   '',
  },
  {
    date:  '5 June',
    emoji: '🤫',
    event: 'Our secret day',
    note:  'You know exactly what this means. Some things are only ours to keep. ♡',
    side:  'left',
    cls:   'secret',
  },
  {
    date:  '14 March',
    emoji: '🎂',
    event: 'The day you were born — and my world got brighter',
    note:  'Happy Birthday, Babui. Every year on this day I\'m reminded how lucky I am that you exist.',
    side:  'right',
    cls:   'birthday',
  },
];

function buildTimeline() {
  const wrap = document.getElementById('timelineWrap');
  wrap.innerHTML = '<div class="timeline-spine"></div>';

  TIMELINE_ITEMS.forEach((item, idx) => {
    const div = document.createElement('div');
    div.classList.add('tl-item');
    div.setAttribute('data-side', item.side);
    if (item.cls) div.classList.add(item.cls);

    const leftHTML  = item.side === 'left'  ? contentHTML(item) : '';
    const rightHTML = item.side === 'right' ? contentHTML(item) : '';

    div.innerHTML = `
      <div class="tl-left">${leftHTML}</div>
      <div class="tl-dot-col"><div class="tl-dot"></div></div>
      <div class="tl-right">${rightHTML}</div>
    `;

    div.addEventListener('click', () => div.classList.toggle('expanded'));
    wrap.appendChild(div);
  });

  observeTimelineItems();
}

function contentHTML(item) {
  return `
    <span class="tl-emoji">${item.emoji}</span>
    <span class="tl-date">${item.date}</span>
    <p class="tl-event">${item.event}</p>
    <p class="tl-note">${item.note}</p>
  `;
}

function observeTimelineItems() {
  const items   = document.querySelectorAll('.tl-item');
  const nextBtn = document.getElementById('timelineNextBtn');
  let   visible = 0;

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting && !e.target.classList.contains('visible')) {
        e.target.classList.add('visible');
        visible++;
        if (visible >= items.length) {
          setTimeout(() => nextBtn.classList.add('show'), 600);
        }
      }
    });
  }, { threshold: 0.25 });

  items.forEach(el => obs.observe(el));
}




/* ============================================================
   SECTION 5 — FLIP CARD MEMORIES
============================================================ */
const FLIP_CARDS = [
  {
    frontEmoji: '💬',
    frontLabel: '5th January',
    backEmoji:  '🌙',
    backText:   'The night we first talked. I didn\'t want to stop. Little did I know — I never would.',
  },
  {
    frontEmoji: '🌟',
    frontLabel: '18th January',
    backEmoji:  '👀',
    backText:   'The first time I saw you in person. My heart did something it had never done before.',
  },
  {
    frontEmoji: '💍',
    frontLabel: '24th January',
    backEmoji:  '💍',
    backText:   'We said it was just for fun. I still wear mine. I always will. It was never just for fun.',
  },
  {
    frontEmoji: '😂',
    frontLabel: 'That energy boost dance',
    backEmoji:  '💃',
    backText:   'Out of nowhere you just start dancing like crazy. It\'s the best thing I\'ve ever seen. Every. Single. Time.',
  },
  {
    frontEmoji: '💪',
    frontLabel: 'Gym freak Bou',
    backEmoji:  '🏋️',
    backText:   '"Look I have got muscles!" — I look, I smile, I fall in love a little more. You\'re so proud and I love that.',
  },
  {
    frontEmoji: '🤫',
    frontLabel: '5th June',
    backEmoji:  '❤️‍🔥',
    backText:   'Our secret day. Only you and I know what this means. And that\'s exactly how it should be.',
  },
];

let flipCount = 0;

function buildFlipCards() {
  const grid    = document.getElementById('flipGrid');
  const progWrap= document.getElementById('flipProgressWrap');
  const nextBtn = document.getElementById('flipNextBtn');
  flipCount = 0;
  grid.innerHTML = '';
  progWrap.classList.remove('show');
  nextBtn.classList.remove('show');
  updateFlipProgress();

  FLIP_CARDS.forEach((card, idx) => {
    const wrap = document.createElement('div');
    wrap.classList.add('flip-card-wrap');
    wrap.innerHTML = `
      <div class="flip-card-inner">
        <div class="flip-front">
          <span class="flip-front-emoji">${card.frontEmoji}</span>
          <p class="flip-front-label">${card.frontLabel}</p>
          <span class="flip-front-hint">tap to reveal</span>
        </div>
        <div class="flip-back">
          <span class="flip-back-emoji">${card.backEmoji}</span>
          <p class="flip-back-text">${card.backText}</p>
        </div>
      </div>
    `;
    wrap.addEventListener('click', () => flipCard(wrap));
    grid.appendChild(wrap);

    // staggered entrance
    setTimeout(() => {
      wrap.classList.add('visible');
    }, 100 + idx * 120);
  });

  // show progress after cards appear
  setTimeout(() => progWrap.classList.add('show'), 100 + FLIP_CARDS.length * 120 + 300);
}

function flipCard(wrap) {
  if (wrap.classList.contains('flipped')) return;
  wrap.classList.add('flipped');
  flipCount++;
  updateFlipProgress();

  if (flipCount >= FLIP_CARDS.length) {
    setTimeout(() => document.getElementById('flipNextBtn').classList.add('show'), 800);
  }
}

function updateFlipProgress() {
  const fill  = document.getElementById('flipProgressFill');
  const label = document.getElementById('flipProgressLabel');
  const pct   = FLIP_CARDS.length > 0 ? (flipCount / FLIP_CARDS.length) * 100 : 0;
  if (fill)  fill.style.width  = pct + '%';
  if (label) label.textContent = flipCount === 0
    ? 'Flip all cards to continue'
    : flipCount === FLIP_CARDS.length
      ? 'All memories revealed ♡'
      : `${flipCount} of ${FLIP_CARDS.length} revealed`;
}


/* ============================================================
   SECTION 6 — BALLOON POP (physics engine)
============================================================ */
const BUBBLE_ITEMS = [
  { text: 'Jano jano\nki hoise',       color: ['#c4527a','#8b1a4a'] },
  { text: 'The way you\nlook at me',   color: ['#b06bd4','#7b3fa0'] },
  { text: 'Your crazy\ndance energy',  color: ['#e8849a','#c4527a'] },
  { text: 'Gym freak\nshowing muscles',color: ['#9b59b6','#6c3483'] },
  { text: 'Your hair\n& your smell',   color: ['#d4a574','#a0724a'] },
  { text: 'Your angry\nface 😤',       color: ['#e8849a','#8b1a4a'] },
  { text: 'How much\nyou care',        color: ['#b06bd4','#c4527a'] },
  { text: 'Your bitter\nlittle talks', color: ['#c4527a','#7b3fa0'] },
  { text: 'Your\nsmile ♡',            color: ['#f0a0b8','#c4527a'] },
  { text: 'Everything\nabout you',     color: ['#b06bd4','#e8849a'] },
];

// Physics state
let balloons      = [];   // array of { el, body, x, y, vx, vy, w, h, radius, alive }
let bubblesPopped = 0;
let animFrameId   = null;

function buildBubbles() {
  const arena   = document.getElementById('bubbleArena');
  const counter = document.getElementById('bubbleCounter');
  const nextBtn = document.getElementById('bubbleNextBtn');

  if (animFrameId) { cancelAnimationFrame(animFrameId); animFrameId = null; }

  bubblesPopped = 0;
  balloons      = [];
  arena.innerHTML = '';
  counter.classList.remove('show');
  nextBtn.classList.remove('show');
  updateBubbleCounter();

  // wait for arena to have real dimensions
  setTimeout(() => {
    const AW = arena.offsetWidth  || 800;
    const AH = arena.offsetHeight || 500;

    // Grid spawn: divide arena into cells so balloons start spread out
    const cols = 5;
    const rows = 2;
    const cellW = AW / cols;
    const cellH = AH / rows;

    BUBBLE_ITEMS.forEach((item, idx) => {
      const bw      = 80 + Math.random() * 22;   // 80–102px
      const bh      = bw * 1.28;
      const stringH = 26 + Math.random() * 14;
      const totalH  = bh + stringH + 10;

      // place in grid cell with jitter
      const col  = idx % cols;
      const row  = Math.floor(idx / cols);
      const jitX = (Math.random() - 0.5) * (cellW * 0.4);
      const jitY = (Math.random() - 0.5) * (cellH * 0.4);
      const x    = Math.max(0, Math.min(AW - bw,   col * cellW + cellW/2 - bw/2   + jitX));
      const y    = Math.max(0, Math.min(AH - totalH, row * cellH + cellH/2 - totalH/2 + jitY));

      // very slow velocity
      const speed = 0.12 + Math.random() * 0.18;  // max ~0.3px per frame
      const angle = Math.random() * Math.PI * 2;
      const vx    = Math.cos(angle) * speed;
      const vy    = Math.sin(angle) * speed * 0.5;

      const wrapper = document.createElement('div');
      wrapper.classList.add('balloon');
      wrapper.style.cssText = `left:${x}px; top:${y}px; width:${bw}px;`;

      const body = document.createElement('div');
      body.classList.add('balloon-body');
      body.style.cssText = `
        width:${bw}px; height:${bh}px;
        background: linear-gradient(135deg, ${item.color[0]}, ${item.color[1]});
        box-shadow: inset -6px -8px 16px rgba(0,0,0,0.25), 0 4px 20px rgba(0,0,0,0.3);
      `;

      const textEl = document.createElement('span');
      textEl.classList.add('balloon-text');
      textEl.style.maxWidth = (bw - 16) + 'px';
      textEl.innerText = item.text;
      body.appendChild(textEl);

      const knot = document.createElement('div');
      knot.classList.add('balloon-knot');
      knot.style.cssText = `border-top: 8px solid ${item.color[1]}; margin-top: -1px;`;

      const string = document.createElement('div');
      string.classList.add('balloon-string');
      const swayDur = (2.5 + Math.random() * 2).toFixed(1);
      string.style.cssText = `
        height:${stringH}px;
        --sway-dur:${swayDur}s;
        animation-delay:${(Math.random()*2).toFixed(2)}s;
      `;

      wrapper.appendChild(body);
      wrapper.appendChild(knot);
      wrapper.appendChild(string);
      arena.appendChild(wrapper);

      const balloonObj = {
        el: wrapper, body,
        x, y, vx, vy,
        w: bw, h: totalH,
        radius: bw / 2,
        alive: true,
        wobble: Math.random() * Math.PI * 2,  // random start phase
        color: item.color,
        text: item.text,
      };

      wrapper.addEventListener('click', () => popBalloon(balloonObj));
      balloons.push(balloonObj);
    });

    counter.classList.add('show');
    setTimeout(startPhysicsLoop, 300);
  }, 100);
}

function startPhysicsLoop() {
  const arena = document.getElementById('bubbleArena');
  if (!arena) return;

  function loop() {
    const AW = arena.offsetWidth;
    const AH = arena.offsetHeight;
    const alive = balloons.filter(b => b.alive);

    // move each balloon
    alive.forEach(b => {
      b.x += b.vx;
      b.y += b.vy;

      // gentle wobble on vx
      b.wobble += 0.015;
      const wobbleX = Math.sin(b.wobble) * 0.04;
      b.vx += wobbleX;

      // wall bounce
      if (b.x <= 0)        { b.x = 0;        b.vx = Math.abs(b.vx) * 0.85; }
      if (b.x + b.w >= AW) { b.x = AW - b.w; b.vx = -Math.abs(b.vx) * 0.85; }
      if (b.y <= 0)        { b.y = 0;        b.vy = Math.abs(b.vy) * 0.85; }
      if (b.y + b.h >= AH) { b.y = AH - b.h; b.vy = -Math.abs(b.vy) * 0.85; }

      // clamp max speed — very slow and dreamy
      const maxSpd = 0.55;
      const spd = Math.sqrt(b.vx*b.vx + b.vy*b.vy);
      if (spd > maxSpd) { b.vx = (b.vx/spd)*maxSpd; b.vy = (b.vy/spd)*maxSpd; }

      // apply position
      b.el.style.left = b.x + 'px';
      b.el.style.top  = b.y + 'px';
    });

    // collision detection between all pairs
    for (let i = 0; i < alive.length; i++) {
      for (let j = i + 1; j < alive.length; j++) {
        const a = alive[i];
        const c = alive[j];

        // center of each balloon body
        const acx = a.x + a.radius;
        const acy = a.y + a.radius;
        const ccx = c.x + c.radius;
        const ccy = c.y + c.radius;

        const dx   = ccx - acx;
        const dy   = ccy - acy;
        const dist = Math.sqrt(dx*dx + dy*dy);
        const minD = a.radius + c.radius;

        if (dist < minD && dist > 0.01) {
          // unit normal
          const nx = dx / dist;
          const ny = dy / dist;

          // relative velocity along normal
          const dvx = a.vx - c.vx;
          const dvy = a.vy - c.vy;
          const dot  = dvx * nx + dvy * ny;

          if (dot > 0) continue; // already separating

          // elastic bounce — swap velocity components along normal
          const bounce = 0.88; // soft elastic bounce
          a.vx -= bounce * dot * nx;
          a.vy -= bounce * dot * ny;
          c.vx += bounce * dot * nx;
          c.vy += bounce * dot * ny;

          // separate overlapping balloons
          const overlap = (minD - dist) / 2;
          a.x -= overlap * nx;
          a.y -= overlap * ny;
          c.x += overlap * nx;
          c.y += overlap * ny;
        }
      }
    }

    animFrameId = requestAnimationFrame(loop);
  }

  animFrameId = requestAnimationFrame(loop);
}

function popBalloon(b) {
  if (!b.alive || b.el.classList.contains('popping')) return;
  b.alive = false;
  b.el.classList.add('popping');
  bubblesPopped++;
  updateBubbleCounter();

  // spawn pop particles
  spawnPopParticles(b);

  // floating text
  const arena   = document.getElementById('bubbleArena');
  const revealed = document.createElement('div');
  revealed.classList.add('bubble-revealed');
  revealed.textContent = '♡ ' + b.text.replace('\n', ' ');
  revealed.style.left = (b.x + b.radius) + 'px';
  revealed.style.top  = (b.y + b.radius * 0.5) + 'px';
  arena.appendChild(revealed);
  setTimeout(() => revealed.remove(), 2100);

  setTimeout(() => {
    if (b.el.parentNode) b.el.parentNode.removeChild(b.el);
  }, 350);

  if (bubblesPopped >= BUBBLE_ITEMS.length) {
    if (animFrameId) { cancelAnimationFrame(animFrameId); animFrameId = null; }
    setTimeout(() => document.getElementById('bubbleNextBtn').classList.add('show'), 700);
  }
}

function spawnPopParticles(b) {
  const arena  = document.getElementById('bubbleArena');
  const colors = [...b.color, '#f5dce8', '#ffffff', '#fdf0f5'];
  for (let i = 0; i < 14; i++) {
    const p     = document.createElement('div');
    p.classList.add('pop-particle');
    const size  = (Math.random() * 8 + 4).toFixed(0);
    const angle = (Math.random() * 360);
    const dist  = (Math.random() * 60 + 30).toFixed(0);
    const rad   = angle * Math.PI / 180;
    const px    = (Math.cos(rad) * dist).toFixed(0);
    const py    = (Math.sin(rad) * dist).toFixed(0);
    const dur   = (Math.random() * 0.3 + 0.3).toFixed(2);
    p.style.cssText = `
      width:${size}px; height:${size}px;
      background:${colors[Math.floor(Math.random()*colors.length)]};
      left:${b.x + b.radius}px;
      top:${b.y + b.radius}px;
      --pp-x:${px}px; --pp-y:${py}px;
      --pp-dur:${dur}s;
    `;
    arena.appendChild(p);
    setTimeout(() => p.remove(), parseFloat(dur) * 1000 + 50);
  }
}

function updateBubbleCounter() {
  const counter = document.getElementById('bubbleCounter');
  const rem     = BUBBLE_ITEMS.length - bubblesPopped;
  if (!counter) return;
  counter.textContent = bubblesPopped === 0
    ? `Pop all ${BUBBLE_ITEMS.length} balloons ♡`
    : rem === 0
      ? 'All popped! She loves you too 🩷'
      : `${rem} balloon${rem > 1 ? 's' : ''} left to pop`;
}




/* ============================================================
   SECTION 7 — RAMADAN BIRTHDAY MESSAGE
============================================================ */
function runRamadanAnim() {
  const els = document.querySelectorAll('.ramadan-reveal');
  els.forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    setTimeout(() => {
      el.style.transition = 'opacity 1s ease, transform 1s ease';
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    }, 300 + i * 420);
  });

  // spawn decorative stars
  const starsEl = document.getElementById('ramadanStars');
  if (starsEl) {
    starsEl.innerHTML = '';
    const starEmojis = ['✨','⭐','🌟','💫'];
    for (let i = 0; i < 18; i++) {
      const s = document.createElement('span');
      s.classList.add('ramadan-star');
      const dur = (2 + Math.random() * 3).toFixed(1);
      const op  = (0.2 + Math.random() * 0.5).toFixed(2);
      s.textContent = starEmojis[Math.floor(Math.random() * starEmojis.length)];
      s.style.cssText = `
        left:${Math.random()*95}%;
        top:${Math.random()*95}%;
        font-size:${(0.6 + Math.random()*0.8).toFixed(1)}rem;
        --rs-dur:${dur}s;
        --rs-op:${op};
        animation-delay:${(Math.random()*2).toFixed(1)}s;
      `;
      starsEl.appendChild(s);
    }
  }

  // moon glow pulse start
  const moon = document.getElementById('ramadanMoon');
  if (moon) moon.classList.add('glow');

  // stars twinkle in
  const stars = document.querySelectorAll('.ramadan-star');
  stars.forEach((s, i) => {
    setTimeout(() => s.classList.add('visible'), 200 + i * 180);
  });

  // show next btn after all reveals
  setTimeout(() => {
    const btn = document.getElementById('ramadanNextBtn');
    if (btn) btn.classList.add('show');
  }, 300 + els.length * 420 + 600);
}


/* ============================================================
   SECTION 8 — PROMISES
============================================================ */
const PROMISES = [
  { emoji: '🤝', text: 'I promise to always be your safe place — no matter what.' },
  { emoji: '😂', text: 'I promise to make you laugh every single day, even on hard ones.' },
  { emoji: '🫂', text: 'I promise to hold you close whenever the world feels too heavy.' },
  { emoji: '👂', text: 'I promise to always listen — not just hear, but truly listen.' },
  { emoji: '💍', text: 'I promise to keep wearing our ring, just like I have for two years.' },
  { emoji: '🌙', text: 'I promise to always make dua for you, in every prayer.' },
  { emoji: '💪', text: 'I promise to cheer you on — gym goals, life goals, all of it.' },
  { emoji: '✈️', text: 'I promise to take you to all the places we\'ve talked about.' },
  { emoji: '👴👵', text: 'I promise to grow old with you — and love you more each year.' },
  { emoji: '♾️',  text: 'I promise to love you not just in this life, but beyond it.' },
];

let promiseIndex = 0;
let promiseTimer = null;

function runPromisesAnim() {
  const container = document.getElementById('promisesContainer');
  const nextBtn   = document.getElementById('promisesNextBtn');
  if (!container) return;

  // reset
  container.innerHTML = '';
  nextBtn.classList.remove('show');
  promiseIndex = 0;
  if (promiseTimer) clearTimeout(promiseTimer);

  showNextPromise();
}

function showNextPromise() {
  if (promiseIndex >= PROMISES.length) {
    setTimeout(() => {
      document.getElementById('promisesNextBtn').classList.add('show');
    }, 600);
    return;
  }

  const p    = PROMISES[promiseIndex];
  const cont = document.getElementById('promisesContainer');
  if (!cont) return;

  const item = document.createElement('div');
  item.classList.add('promise-item');
  item.innerHTML = `
    <span class="promise-emoji">${p.emoji}</span>
    <p class="promise-text">${p.text}</p>
  `;
  cont.appendChild(item);

  // trigger fade in
  requestAnimationFrame(() => {
    requestAnimationFrame(() => item.classList.add('visible'));
  });

  promiseIndex++;
  promiseTimer = setTimeout(showNextPromise, 1100);
}


/* ============================================================
   SECTION 9 — POLAROID PHOTO GALLERY
============================================================ */
const GALLERY_ITEMS = [
  { caption: 'The first day 🌟',       rotation: -3  },
  { caption: 'My favourite smile ♡',   rotation:  2  },
  { caption: 'Us, always 💑',          rotation: -2  },
  { caption: 'This moment 🥹',         rotation:  3  },
  { caption: 'My whole world 🌸',      rotation: -1  },
  { caption: 'Forever this 💜',        rotation:  2  },
];

function buildGallery() {
  const grid   = document.getElementById('galleryGrid');
  const nextBtn= document.getElementById('galleryNextBtn');
  if (!grid) return;
  grid.innerHTML = '';
  nextBtn.classList.remove('show');

  GALLERY_ITEMS.forEach((item, idx) => {
    const card = document.createElement('div');
    card.classList.add('polaroid');
    card.style.setProperty('--rot', item.rotation + 'deg');
    card.innerHTML = `
      <div class="polaroid-photo" id="polaroidPhoto${idx}">
        <div class="polaroid-placeholder">
          <span class="polaroid-placeholder-icon">📷</span>
          <span class="polaroid-placeholder-hint">tap to add</span>
        </div>
        <img class="polaroid-img" id="polaroidImg${idx}" style="display:none" />
      </div>
      <p class="polaroid-caption">${item.caption}</p>
      <input type="file" accept="image/*" class="polaroid-file-input" id="polaroidFile${idx}"
        onchange="loadPolaroidPhoto(event, ${idx})" style="display:none" />
    `;
    card.querySelector('.polaroid-photo').addEventListener('click', () => {
      document.getElementById('polaroidFile' + idx).click();
    });
    grid.appendChild(card);

    setTimeout(() => card.classList.add('visible'), 150 + idx * 140);
  });

  setTimeout(() => nextBtn.classList.add('show'), 150 + GALLERY_ITEMS.length * 140 + 500);
}

function loadPolaroidPhoto(event, idx) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    const img  = document.getElementById('polaroidImg' + idx);
    const ph   = document.querySelector(`#polaroidPhoto${idx} .polaroid-placeholder`);
    img.src = e.target.result;
    img.style.display = 'block';
    if (ph) ph.style.display = 'none';
  };
  reader.readAsDataURL(file);
}

/* ============================================================
   SECTION 10 — BIRTHDAY CAKE
============================================================ */
function buildCake() {
  const cakeEl  = document.getElementById('cakeWrap');
  const msg     = document.getElementById('cakeMsg');
  const nextBtn = document.getElementById('cakeNextBtn');
  if (!cakeEl) return;

  // reset flames
  cakeEl.querySelectorAll('.candle-flame').forEach(f => {
    f.style.display  = 'block';
    f.style.opacity  = '1';
    f.style.transition = '';
  });
  cakeEl.querySelectorAll('.candle-smoke').forEach(s => { s.style.opacity = '0'; });
  msg.textContent = 'Tap each candle to blow it out 🕯️';
  msg.style.color = '';
  nextBtn.classList.remove('show');
  window._candlesBlown = 0;

  setTimeout(() => cakeEl.classList.add('visible'), 200);
}

function blowCandle(el) {
  const flame = el.querySelector('.candle-flame');
  const smoke = el.querySelector('.candle-smoke');
  if (!flame || flame.style.opacity === '0') return;

  // blow out
  flame.style.transition = 'opacity 0.3s ease';
  flame.style.opacity    = '0';
  smoke.style.transition = 'opacity 0.3s ease';
  smoke.style.opacity    = '1';
  setTimeout(() => { smoke.style.opacity = '0'; }, 1200);

  window._candlesBlown = (window._candlesBlown || 0) + 1;
  const total = document.querySelectorAll('.candle').length;

  if (window._candlesBlown >= total) {
    launchFireworks('cakeFireworks');
    const msg = document.getElementById('cakeMsg');
    msg.textContent = 'Happy Birthday Babui! 🎉🎂💜';
    msg.style.color = '#e8849a';
    setTimeout(() => document.getElementById('cakeNextBtn').classList.add('show'), 2200);
  }
}

function launchFireworks(containerId) {
  const el     = document.getElementById(containerId);
  if (!el) return;
  const colors = ['#e8849a','#c4527a','#b06bd4','#d4a574','#f5dce8','#ffffff'];
  for (let b = 0; b < 6; b++) {
    setTimeout(() => {
      for (let i = 0; i < 22; i++) {
        const p     = document.createElement('div');
        p.classList.add('firework-particle');
        const angle = (i / 22) * 360;
        const dist  = 60 + Math.random() * 80;
        const rad   = angle * Math.PI / 180;
        const px    = Math.cos(rad) * dist;
        const py    = Math.sin(rad) * dist;
        const size  = (3 + Math.random() * 5).toFixed(0);
        const dur   = (0.5 + Math.random() * 0.4).toFixed(2);
        p.style.cssText = `
          position:absolute;
          width:${size}px; height:${size}px;
          border-radius:50%;
          background:${colors[Math.floor(Math.random()*colors.length)]};
          left:${30 + Math.random()*40}%;
          top:${20 + Math.random()*40}%;
          --fw-x:${px}px; --fw-y:${py}px;
          --fw-dur:${dur}s;
          animation: fireworkShoot var(--fw-dur) ease-out forwards;
          pointer-events:none;
        `;
        el.appendChild(p);
        setTimeout(() => p.remove(), parseFloat(dur) * 1000 + 100);
      }
    }, b * 320);
  }
}


/* ============================================================
   SECTION 11 — GIFT BOX
============================================================ */
function buildGiftBox() {
  const box     = document.getElementById('giftBox');
  const reveal  = document.getElementById('giftReveal');
  const nextBtn = document.getElementById('giftNextBtn');
  if (!box) return;
  box.classList.remove('opened');
  box.classList.add('idle');
  reveal.classList.remove('show');
  nextBtn.classList.remove('show');
}

function openGift() {
  const box    = document.getElementById('giftBox');
  const reveal = document.getElementById('giftReveal');
  const nextBtn= document.getElementById('giftNextBtn');
  if (box.classList.contains('opened')) return;
  box.classList.remove('idle');
  box.classList.add('opened');
  setTimeout(() => reveal.classList.add('show'),   700);
  setTimeout(() => nextBtn.classList.add('show'),  1600);
}


/* ============================================================
   SECTION 12 — MAKE A WISH
============================================================ */
function buildWishSection() {
  const input   = document.getElementById('wishInput');
  const nextBtn = document.getElementById('wishNextBtn');
  const sky     = document.getElementById('wishSky');
  if (input)   input.value = '';
  if (nextBtn) nextBtn.classList.remove('show');
  if (sky)     sky.innerHTML = '';
  window._wishSent = false;
}

function sendWish() {
  if (window._wishSent) return;
  const input = document.getElementById('wishInput');
  const text  = input.value.trim();
  if (!text) { input.classList.add('shake'); setTimeout(()=>input.classList.remove('shake'),450); return; }

  window._wishSent = true;
  const sky   = document.getElementById('wishSky');
  const btn   = document.getElementById('wishSendBtn');
  btn.disabled = true;
  btn.textContent = 'Wish sent ✨';

  // animate input flying up
  input.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  input.style.opacity    = '0';
  input.style.transform  = 'translateY(-40px) scale(0.9)';

  // create star that shoots up
  setTimeout(() => {
    const star = document.createElement('div');
    star.classList.add('wish-star');
    star.textContent = '⭐';
    star.style.cssText = `
      position:absolute;
      left:${40 + Math.random()*20}%;
      bottom:10%;
      font-size:2rem;
      animation: wishShoot 2s ease forwards;
    `;
    sky.appendChild(star);

    // show the wish text as a glowing star label
    setTimeout(() => {
      const label = document.createElement('div');
      label.classList.add('wish-label');
      label.textContent = '✨ ' + text + ' ✨';
      label.style.cssText = `
        position:absolute;
        left:50%; top:30%;
        transform:translateX(-50%);
        font-family:'Parisienne',cursive;
        font-size:clamp(1rem,3vw,1.5rem);
        color:#f0c080;
        text-shadow:0 0 20px rgba(240,192,128,0.7);
        animation: fadeUp 1s ease forwards;
        text-align:center;
        width:80%;
      `;
      sky.appendChild(label);
    }, 1200);

    // sparkle burst
    for (let i = 0; i < 20; i++) {
      const sp = document.createElement('div');
      sp.style.cssText = `
        position:absolute;
        left:${35+Math.random()*30}%;
        top:${20+Math.random()*50}%;
        font-size:${0.7+Math.random()*0.8}rem;
        animation:fadeIn 0.4s ease ${(Math.random()*1.5).toFixed(2)}s forwards;
        opacity:0;
        pointer-events:none;
      `;
      sp.textContent = ['✨','💫','⭐','🌟'][Math.floor(Math.random()*4)];
      sky.appendChild(sp);
    }

    setTimeout(() => document.getElementById('wishNextBtn').classList.add('show'), 3000);
  }, 700);
}


/* ============================================================
   SECTION 13 — THE RING PROMISE
============================================================ */
function buildRingSection() {
  const lines   = document.querySelectorAll('.ring-line');
  const fireworks = document.getElementById('ringFireworks');
  const nextBtn = document.getElementById('ringNextBtn');
  if (fireworks) fireworks.innerHTML = '';
  if (nextBtn)   nextBtn.classList.remove('show');

  lines.forEach(l => { l.style.opacity='0'; l.style.transform='translateY(20px)'; });

  lines.forEach((l, i) => {
    setTimeout(() => {
      l.style.transition = 'opacity 1s ease, transform 1s ease';
      l.style.opacity    = '1';
      l.style.transform  = 'translateY(0)';
    }, 400 + i * 600);
  });

  // fireworks after all lines
  setTimeout(() => {
    launchFireworks('ringFireworks');
    setTimeout(() => {
      launchFireworks('ringFireworks');
    }, 500);
  }, 400 + lines.length * 600 + 200);

  setTimeout(() => {
    if (nextBtn) nextBtn.classList.add('show');
  }, 400 + lines.length * 600 + 1800);
}


/* ============================================================
   SECTION 14 — END CREDITS
============================================================ */
function buildCredits() {
  const roll    = document.getElementById('creditsRoll');
  const final   = document.getElementById('creditsFinal');
  if (!roll) return;
  roll.style.animation = 'none';
  roll.offsetHeight; // reflow
  roll.style.animation = '';
  final.style.opacity  = '0';
  setTimeout(() => {
    final.style.transition = 'opacity 2s ease';
    final.style.opacity    = '1';
  }, 12000);
}