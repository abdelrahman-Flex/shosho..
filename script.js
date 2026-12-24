/* =====================================================================
   إعدادات المعبد الملكي — عدّلي هنا بسهولة (الأسماء، الصور، التواريخ، الرسالة)
   ===================================================================== */
const CONFIG = {
  queenName: 'ملكتي الجميلة',
  queenTitle: 'أجمل ما في المتحف والتاريخ كله',
  heroSubtitle:
    'لو كان المتحف المصري الكبير يجمع أجمل كنوز مصر عبر آلاف السنين،<br />فإنتِ أجمل حكاية وأغلى كنز اتصور جواه ولسه في قلبي للأبد.',

  // لو عايز تشغّل عدّاد الأيام، حط التاريخ هنا بصيغة 'YYYY-MM-DD' (مثلاً '2025-12-24')
  startDate: null,
  startDateLabel: '',

  // الصور الـ 11 مرتبة كرحلة كاملة جوه المتحف المصري الكبير
  photos: [
    {
      src: 'images/01-tickets.jpg',
      position: 'center 55%',
      glyph: '𓇳',
      title: 'بداية الحكاية',
      date: 'اللوحة ١',
      caption: 'تذاكر الدخول لرحلة عمرها ما تتنسي قدام البوابة الهرمية العظيمة.'
    },
    {
      src: 'images/02-entrance-smile.jpg',
      position: 'center 22%',
      glyph: '𓋹',
      title: 'على أعتاب المتحف',
      date: 'اللوحة ٢',
      caption: 'أحلى ضحكة قدام أكبر متحف في العالم — البداية اللي نورت اليوم كله.'
    },
    {
      src: 'images/03-facade-portrait.jpg',
      position: 'center 28%',
      glyph: '𓂀',
      title: 'هيبة الواجهة وجمالها',
      date: 'اللوحة ٣',
      caption: 'بين المثلثات الدهبية والرخام المنحوت، بس إنتِ اللي خطفتي كل الأنظار.'
    },
    {
      src: 'images/04-golden-arch.jpg',
      position: 'center 22%',
      glyph: '𓇳',
      title: 'تحت القوس الذهبي',
      date: 'اللوحة ٤',
      featured: true,
      caption: 'أجمل صورة تحت النور الدهبي والخراطيش الملكية… كأن المعبد اتعمل مخصوص لضحكتك.'
    },
    {
      src: 'images/05-ramesses.jpg',
      position: 'center 22%',
      glyph: '𓊹',
      title: 'في حضرة الملك رمسيس الثاني',
      date: 'اللوحة ٥',
      caption: 'وقفتك قدام تمثال رمسيس العظيم — لقاء بين عظمة التاريخ وهدوء روحك.'
    },
    {
      src: 'images/06-hieroglyph-wall.jpg',
      position: 'center 22%',
      glyph: '𓋹',
      title: 'نقوش الخلود ومفتاح الحياة',
      date: 'اللوحة ٦',
      caption: 'الصدفة الأحلى في الصورة: مفتاح الحياة الدهبي منوّر جنبك بالظبط على الحجر.'
    },
    {
      src: 'images/07-grand-staircase.jpg',
      position: 'center 30%',
      glyph: '𓂀',
      title: 'على الدرج العظيم',
      date: 'اللوحة ٧',
      caption: 'التفاتة وضحكة حلوة في قلب الدرج العظيم بين التماثيل والضوء الهادي.'
    },
    {
      src: 'images/08-museum-wall-playful.jpg',
      position: 'center 30%',
      glyph: '𓇳',
      title: 'خفة دمك في كل مكان',
      date: 'اللوحة ٨',
      caption: 'حتى الحجر المنحوت بكلمة المتحف بقى ليه روح تانية لما وقفتي جنبه.'
    },
    {
      src: 'images/09-museum-wall-portrait.jpg',
      position: 'center 25%',
      glyph: '𓋹',
      title: 'أجمل لوحة في المتحف',
      date: 'اللوحة ٩',
      caption: 'مش كل التحف بتتحط ورا إزاز… أحياناً أجمل قطعة بتبقى هي ابتسامتك.'
    },
    {
      src: 'images/10-grand-balcony.jpg',
      position: 'center 24%',
      glyph: '𓊹',
      title: 'إطلالة على التاريخ',
      date: 'اللوحة ١٠',
      caption: 'وقفة هادية من فوق بتطلّي بيها على قاعات المتحف، واللحظة دي تتحفظ بالدهب.'
    },
    {
      src: 'images/11-pyramid-view.jpg',
      position: 'center 42%',
      glyph: '𓇳',
      title: 'بين الهرم العظيم وهدوء السماء',
      date: 'اللوحة ١١ · الخاتمة',
      wide: true,
      featured: true,
      caption: 'مسك الختام… نظرتك ناحية الهرم في سكون، صورة تفضل تحكي أجمل يوم في الذاكرة.'
    }
  ],

  // تمائم الحب (تتقلب عند الضغط)
  amulets: [
    { symbol: '𓋹', name: 'مفتاح الحياة', message: 'لأنكِ السبب الذي يجعل أيامي تنبض بالحياة والفرح.' },
    { symbol: '𓂀', name: 'عين حورس', message: 'لأن نظرتكِ تمنحني أماناً لا أجده في أي مكان آخر.' },
    { symbol: '𓇳', name: 'قرص الشمس', message: 'لأن وجودكِ يضيء حتى أكثر الأيام ازدحاماً وتعباً.' },
    { symbol: '𓊹', name: 'الختم المقدس', message: 'لأنكِ تشبهينني وتفهمينني من غير حتى ما أتكلم.' },
    { symbol: '✦', name: 'نجمة السماء', message: 'لأن ضحكتكِ هي أحلى صوت وأجمل نغمة في يومي.' },
    { symbol: '◈', name: 'حجر اللازورد', message: 'لأن قيمتكِ عندي أغلى من كل كنوز المعابد القديمة.' }
  ],

  footerText: 'صُنع بحب ودفء من قلب يعشقكِ للأبد'
};

/* =====================================================================
   تعبئة النصوص الديناميكية
   ===================================================================== */
function hydrateContent() {
  document.getElementById('queenName').textContent = CONFIG.queenName;
  document.getElementById('queenTitle').textContent = CONFIG.queenTitle;
  document.getElementById('heroSubtitle').innerHTML = CONFIG.heroSubtitle;
  document.getElementById('footerText').textContent = CONFIG.footerText;

  renderGallery();
  renderAmulets();
  setupCounter();
}

/* =====================================================================
   إصلاح الرموز الزخرفية (استبدال أي كلمة نصية قد تظهر في HTML)
   ===================================================================== */
function cleanGlyphStrips() {
  const glyphs = '𓇳  𓋹  𓂀  𓊹  𓇳  𓋹  𓂀';
  document.querySelectorAll('.door-glyph-strip').forEach((el) => {
    el.textContent = glyphs;
  });
  document.querySelectorAll('.cartouche-glyphs').forEach((el, idx) => {
    el.textContent = idx === 0 ? '𓇳  𓋹  𓂀' : '𓂀  𓊹  𓇳';
  });
}

/* =====================================================================
   نغمات Web Audio API اختيارية هادئة (بطابع شرقي/خماسي دافئ)
   ===================================================================== */
let audioCtx = null;
let soundEnabled = false;

function getAudioContext() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

function playTone(freq, delay = 0, duration = 1.1, gainLevel = 0.055) {
  if (!soundEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(gainLevel, now + 0.06);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.05);
}

function playGateOpenChord() {
  // نغمة فتح بوابة المعبد الدافئة
  [220, 277.18, 329.63, 440, 554.37, 659.25].forEach((freq, i) => {
    playTone(freq, i * 0.11, 1.8, 0.05);
  });
}

function playSoftChime() {
  playTone(523.25, 0, 0.7, 0.035);
  playTone(659.25, 0.08, 0.85, 0.03);
}

function setupSoundToggle() {
  const btn = document.getElementById('soundToggle');
  btn.addEventListener('click', () => {
    soundEnabled = !soundEnabled;
    btn.setAttribute('aria-pressed', String(soundEnabled));
    if (soundEnabled) {
      playSoftChime();
    }
  });
}

/* =====================================================================
   بوابة المعبد (تُفتح بالضغط)
   ===================================================================== */
function setupTempleGate() {
  const gate = document.getElementById('templeGate');
  const openBtn = document.getElementById('openGateBtn');
  const replayBtn = document.getElementById('replayGateBtn');

  document.body.classList.add('gate-locked');

  function openGate() {
    if (gate.classList.contains('is-opening') || gate.classList.contains('is-open')) return;

    burstParticles(window.innerWidth / 2, window.innerHeight / 2, 48);
    playGateOpenChord();
    gate.classList.add('is-opening');

    window.setTimeout(() => {
      document.body.classList.remove('gate-locked');
      document.body.classList.add('gate-opened');
    }, 520);

    window.setTimeout(() => {
      gate.classList.add('is-open');
    }, 1500);
  }

  function closeGate() {
    window.scrollTo({ top: 0, behavior: 'auto' });
    gate.classList.remove('is-open', 'is-opening');
    document.body.classList.remove('gate-opened');
    document.body.classList.add('gate-locked');
  }

  openBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    openGate();
  });

  // السماح بالضغط على أي مكان في البوابة لفتحها
  gate.addEventListener('click', openGate);

  replayBtn.addEventListener('click', closeGate);
}

/* =====================================================================
   العدّاد الفلكي
   ===================================================================== */
function setupCounter() {
  const section = document.getElementById('counterSection');
  if (!CONFIG.startDate) {
    section.style.display = 'none';
    const prevDivider = section.previousElementSibling;
    if (prevDivider && prevDivider.classList.contains('egypt-divider')) {
      prevDivider.style.display = 'none';
    }
    return;
  }

  const start = new Date(`${CONFIG.startDate}T00:00:00`);
  if (Number.isNaN(start.getTime())) {
    section.style.display = 'none';
    return;
  }

  const daysEl = document.getElementById('countDays');
  const hoursEl = document.getElementById('countHours');
  const minsEl = document.getElementById('countMinutes');
  const secsEl = document.getElementById('countSeconds');
  const noteEl = document.getElementById('counterDateLabel');

  if (CONFIG.startDateLabel) {
    noteEl.textContent = CONFIG.startDateLabel;
  }

  function update() {
    const now = new Date();
    const diff = Math.max(0, now - start);
    const totalSeconds = Math.floor(diff / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    daysEl.textContent = days.toLocaleString('ar-EG');
    hoursEl.textContent = hours.toLocaleString('ar-EG');
    minsEl.textContent = minutes.toLocaleString('ar-EG');
    secsEl.textContent = seconds.toLocaleString('ar-EG');
  }

  update();
  window.setInterval(update, 1000);
}

/* =====================================================================
   معرض اللوحات الملكية + Lightbox
   ===================================================================== */
let activePhotoIndex = 0;

function createMediaHTML(photo, index, forLightbox = false) {
  if (photo.src) {
    const posStyle = !forLightbox && photo.position ? ` style="object-position: ${photo.position};"` : '';
    return `<img src="${photo.src}" alt="${photo.title}" loading="${forLightbox ? 'eager' : 'lazy'}"${posStyle} />`;
  }
  return `
    <div class="artifact-placeholder">
      <span class="ph-glyph" aria-hidden="true">${photo.glyph || '𓋹'}</span>
      <span class="ph-label">مكان الصورة رقم ${(index + 1).toLocaleString('ar-EG')}</span>
      <span class="ph-hint">ابعتلي الصورة وهتظهر هنا فوراً</span>
    </div>
  `;
}

function renderGallery() {
  const grid = document.getElementById('galleryGrid');
  grid.innerHTML = '';

  CONFIG.photos.forEach((photo, index) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'artifact-card';
    if (photo.featured) card.classList.add('artifact-card--featured');
    if (photo.wide) card.classList.add('artifact-card--wide');
    card.setAttribute('aria-label', `فتح ${photo.title}`);
    card.innerHTML = `
      <div class="artifact-frame">
        ${createMediaHTML(photo, index, false)}
        ${photo.date ? `<span class="artifact-badge">${photo.date}</span>` : ''}
      </div>
      <div class="artifact-meta">
        <h3 class="artifact-title">${photo.title}</h3>
        <p class="artifact-caption">${photo.caption}</p>
      </div>
    `;
    card.addEventListener('click', () => openLightbox(index));
    grid.appendChild(card);
  });

  const heroBtn = document.getElementById('heroPortraitBtn');
  if (heroBtn) {
    heroBtn.addEventListener('click', () => openLightbox(3));
  }
}

function openLightbox(index) {
  activePhotoIndex = index;
  const lightbox = document.getElementById('lightbox');
  updateLightboxContent();
  lightbox.hidden = false;
  playSoftChime();
}

function updateLightboxContent() {
  const photo = CONFIG.photos[activePhotoIndex];
  document.getElementById('lightboxMedia').innerHTML = createMediaHTML(photo, activePhotoIndex, true);
  document.getElementById('lightboxCounter').textContent = `${(activePhotoIndex + 1).toLocaleString('ar-EG')} / ${CONFIG.photos.length.toLocaleString('ar-EG')}`;
  document.getElementById('lightboxDate').textContent = photo.date || '';
  document.getElementById('lightboxTitle').textContent = photo.title || '';
  document.getElementById('lightboxText').textContent = photo.caption || '';
}

function setupLightbox() {
  const lightbox = document.getElementById('lightbox');
  const closeBtn = document.getElementById('lightboxClose');
  const backdrop = document.getElementById('lightboxBackdrop');
  const prevBtn = document.getElementById('lightboxPrev');
  const nextBtn = document.getElementById('lightboxNext');

  function close() {
    lightbox.hidden = true;
  }

  function showNext(dir) {
    const len = CONFIG.photos.length;
    activePhotoIndex = (activePhotoIndex + dir + len) % len;
    updateLightboxContent();
    playSoftChime();
  }

  closeBtn.addEventListener('click', close);
  backdrop.addEventListener('click', close);
  prevBtn.addEventListener('click', () => showNext(-1));
  nextBtn.addEventListener('click', () => showNext(1));

  // دعم السحب (Swipe) على الموبايل داخل عارض الصور
  let touchStartX = 0;
  lightbox.addEventListener(
    'touchstart',
    (e) => {
      if (e.changedTouches && e.changedTouches[0]) {
        touchStartX = e.changedTouches[0].screenX;
      }
    },
    { passive: true }
  );
  lightbox.addEventListener(
    'touchend',
    (e) => {
      if (lightbox.hidden || !e.changedTouches || !e.changedTouches[0]) return;
      const dx = e.changedTouches[0].screenX - touchStartX;
      if (Math.abs(dx) > 50) {
        showNext(dx > 0 ? -1 : 1);
      }
    },
    { passive: true }
  );

  window.addEventListener('keydown', (e) => {
    if (lightbox.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowRight') showNext(-1);
    if (e.key === 'ArrowLeft') showNext(1);
  });
}

/* =====================================================================
   تمائم الحب
   ===================================================================== */
function renderAmulets() {
  const grid = document.getElementById('amuletsGrid');
  grid.innerHTML = '';

  CONFIG.amulets.forEach((item) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'amulet-card';
    card.setAttribute('aria-pressed', 'false');
    card.innerHTML = `
      <div class="amulet-inner">
        <div class="amulet-face amulet-front">
          <span class="amulet-symbol" aria-hidden="true">${item.symbol}</span>
          <span class="amulet-name">${item.name}</span>
          <span class="amulet-tap">اضغطي لكشف السر</span>
        </div>
        <div class="amulet-face amulet-back">
          <span>${item.message}</span>
        </div>
      </div>
    `;
    card.addEventListener('click', () => {
      const flipped = card.classList.toggle('is-flipped');
      card.setAttribute('aria-pressed', String(flipped));
      playSoftChime();
    });
    grid.appendChild(card);
  });
}

/* =====================================================================
   كشف الأقسام عند التمرير
   ===================================================================== */
function setupScrollReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
}

/* =====================================================================
   جزيئات الغبار الذهبي والنجوم (Canvas)
   ===================================================================== */
const canvas = document.getElementById('goldCanvas');
const ctx = canvas.getContext('2d');
const burstCanvas = document.getElementById('burstCanvas');
const bctx = burstCanvas.getContext('2d');
let particles = [];
let bursts = [];
let width = 0;
let height = 0;
let dpr = 1;

function resizeCanvas() {
  dpr = Math.min(window.devicePixelRatio || 1, 2);
  width = window.innerWidth;
  height = window.innerHeight;

  canvas.width = Math.floor(width * dpr);
  canvas.height = Math.floor(height * dpr);
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  burstCanvas.width = Math.floor(width * dpr);
  burstCanvas.height = Math.floor(height * dpr);
  burstCanvas.style.width = `${width}px`;
  burstCanvas.style.height = `${height}px`;
  bctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function initParticles() {
  const count = Math.min(72, Math.floor((window.innerWidth * window.innerHeight) / 18000));
  particles = Array.from({ length: count }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: 0.8 + Math.random() * 2.2,
    vy: 0.15 + Math.random() * 0.45,
    vx: (Math.random() - 0.5) * 0.25,
    alpha: 0.25 + Math.random() * 0.65,
    phase: Math.random() * Math.PI * 2,
    color: Math.random() > 0.18 ? '240, 203, 111' : '42, 168, 156'
  }));
}

function burstParticles(x, y, count = 40, mode = 'burst') {
  const glyphPool = ['✦', '✧', '𓋹', '𓇳'];
  const palette = ['255, 236, 158', '240, 203, 111', '212, 167, 75', '72, 214, 198'];

  for (let i = 0; i < count; i++) {
    const isFountain = mode === 'fountain';
    const isShower = mode === 'shower';
    const angle = isFountain
      ? -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.15
      : Math.random() * Math.PI * 2;
    const speed = isShower
      ? 0.6 + Math.random() * 1.8
      : isFountain
        ? 3.2 + Math.random() * 6.8
        : 1.8 + Math.random() * 5.2;

    const kindRoll = Math.random();
    const kind = kindRoll > 0.82 ? 'glyph' : kindRoll > 0.45 ? 'star' : 'orb';

    bursts.push({
      x: isShower ? Math.random() * width : x + (Math.random() - 0.5) * 18,
      y: isShower ? -10 - Math.random() * 120 : y,
      vx: isShower ? (Math.random() - 0.5) * 1.4 : Math.cos(angle) * speed,
      vy: isShower ? 1.6 + Math.random() * 2.8 : Math.sin(angle) * speed - (isFountain ? 1.2 : 0.6),
      gravity: isShower ? 0.015 : 0.08,
      drag: isShower ? 0.995 : 0.985,
      r: kind === 'orb' ? 2.2 + Math.random() * 4.2 : 5 + Math.random() * 6,
      size: 13 + Math.random() * 11,
      glyph: glyphPool[Math.floor(Math.random() * glyphPool.length)],
      kind,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.08,
      life: 1,
      decay: isShower ? 0.0045 + Math.random() * 0.004 : 0.009 + Math.random() * 0.01,
      color: palette[Math.floor(Math.random() * palette.length)]
    });
  }
}

function drawFourPointStar(context, x, y, outerR, innerR, rot) {
  context.save();
  context.translate(x, y);
  context.rotate(rot);
  context.beginPath();
  for (let i = 0; i < 8; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const a = (i * Math.PI) / 4;
    if (i === 0) context.moveTo(Math.cos(a) * r, Math.sin(a) * r);
    else context.lineTo(Math.cos(a) * r, Math.sin(a) * r);
  }
  context.closePath();
  context.fill();
  context.restore();
}

function triggerGoldenShower(originX, originY) {
  burstParticles(originX, originY, 64, 'fountain');
  burstParticles(width * 0.25, originY - 80, 26, 'burst');
  burstParticles(width * 0.75, originY - 80, 26, 'burst');
  burstParticles(0, 0, 58, 'shower');
}

function animateCanvas(time) {
  ctx.clearRect(0, 0, width, height);

  particles.forEach((p) => {
    p.y -= p.vy;
    p.x += p.vx + Math.sin(time * 0.001 + p.phase) * 0.12;
    if (p.y < -10) {
      p.y = height + 10;
      p.x = Math.random() * width;
    }
    if (p.x < -10) p.x = width + 10;
    if (p.x > width + 10) p.x = -10;

    const twinkle = 0.65 + 0.35 * Math.sin(time * 0.0024 + p.phase);
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${p.color}, ${p.alpha * twinkle})`;
    ctx.fill();
  });

  // طبقة الانفجار والمطر الذهبي فوق المحتوى
  bctx.clearRect(0, 0, width, height);
  bursts = bursts.filter((b) => b.life > 0 && b.y < height + 80);

  bursts.forEach((b) => {
    b.x += b.vx;
    b.y += b.vy;
    b.vx *= b.drag;
    b.vy = b.vy * b.drag + b.gravity;
    b.rot += b.vrot;
    b.life -= b.decay;

    const alpha = Math.max(0, Math.min(1, b.life * 1.2));
    bctx.save();
    bctx.fillStyle = `rgba(${b.color}, ${alpha})`;
    bctx.shadowColor = `rgba(${b.color}, ${alpha * 0.9})`;
    bctx.shadowBlur = 12;

    if (b.kind === 'glyph') {
      bctx.translate(b.x, b.y);
      bctx.rotate(b.rot);
      bctx.font = `${Math.round(b.size * (0.65 + 0.35 * b.life))}px serif`;
      bctx.textAlign = 'center';
      bctx.textBaseline = 'middle';
      bctx.fillText(b.glyph, 0, 0);
    } else if (b.kind === 'star') {
      const s = b.r * (0.55 + 0.6 * b.life);
      drawFourPointStar(bctx, b.x, b.y, s, s * 0.34, b.rot);
    } else {
      bctx.beginPath();
      bctx.arc(b.x, b.y, Math.max(0.8, b.r * b.life), 0, Math.PI * 2);
      bctx.fill();
    }
    bctx.restore();
  });

  requestAnimationFrame(animateCanvas);
}

function setupLoveButton() {
  const btn = document.getElementById('sendLoveBtn');
  if (!btn) return;
  btn.addEventListener('click', () => {
    const rect = btn.getBoundingClientRect();
    triggerGoldenShower(rect.left + rect.width / 2, rect.top + rect.height / 2);
    btn.classList.remove('is-bursting');
    void btn.offsetWidth;
    btn.classList.add('is-bursting');
    playGateOpenChord();
  });
}

/* =====================================================================
   التهيئة
   ===================================================================== */
window.addEventListener('resize', () => {
  resizeCanvas();
  initParticles();
});

resizeCanvas();
initParticles();
requestAnimationFrame(animateCanvas);

cleanGlyphStrips();
hydrateContent();
setupSoundToggle();
setupTempleGate();
setupLightbox();
setupScrollReveal();
setupLoveButton();
