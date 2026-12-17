// =========================================================
// УСІ ФОТО ПО ЧЕРЗІ
// =========================================================
const PHOTOS = [
  'Dasha.png',
  'Dasha (1).png',
  'Dasha (3).png',
  'Daria (1).png',
  'Daria (3).png',
  'Bazaieva.png',
  'Bazaieva (1).png',
  'Bazaieva (2).png',
  'BIgass (1).png',
];

// =========================================================
// ПЕРЕДБАЧЕННЯ НА НОВИЙ РІК (фінальний екран)
// =========================================================
const FORECASTS = [
  'Нове місто зустріне тебе краще, ніж ти очікуєш — і дуже швидко стане «своїм».',
  'Цього року тобі щаститиме на правильних людей у найпотрібніший момент.',
  'На тебе чекає щонайменше одна спонтанна поїздка, яку ти згадуватимеш ще дуже довго.',
  'Усі складні моменти на новому місці вирішуватимуться легше й швидше, ніж здається.',
  'Велика удача вже летить назустріч — головне, лови свої шанси з усмішкою.',
  'Одне сміливе рішення цього року відкриє перед тобою двері, про які ти навіть не думала.',
  'У новому році буде багато сміху, класних знайомств і вечорів, коли не хочеться поспішати додому.',
  'Навіть коли все йде не за планом — цього разу вийде навіть крутіше, ніж ти планувала.',
  'Твоя енергія й почуття гумору знайдуть нових фанатів у будь-якій країні.',
  'Цей рік принесе тобі відчуття свободи, легкості й моменти, коли хочеться сказати: «Я точно там, де треба».'
];

// 1. Вбудована розмітка кожної квітки
document.querySelectorAll('.flower-container').forEach((el) => {
  el.innerHTML = `
    <div class="flower-top">
      <div class="flower-petal flower-petal__1"></div>
      <div class="flower-petal flower-petal__2"></div>
      <div class="flower-petal flower-petal__3"></div>
      <div class="flower-petal flower-petal__4"></div>
      <div class="flower-petal flower-petal__5"></div>
      <div class="flower-petal flower-petal__6"></div>
      <div class="flower-petal flower-petal__7"></div>
      <div class="flower-petal flower-petal__8"></div>
      <div class="flower-circle"></div>
      <div class="flower-light flower-light__1"></div>
      <div class="flower-light flower-light__2"></div>
      <div class="flower-light flower-light__3"></div>
      <div class="flower-light flower-light__4"></div>
      <div class="flower-light flower-light__5"></div>
      <div class="flower-light flower-light__6"></div>
      <div class="flower-light flower-light__7"></div>
      <div class="flower-light flower-light__8"></div>
    </div>
    <div class="flower-bottom">
      <div class="flower-stem"></div>
      <div class="flower-leaf flower-leaf__1"></div>
      <div class="flower-leaf flower-leaf__2"></div>
      <div class="flower-leaf flower-leaf__3"></div>
      <div class="flower-leaf flower-leaf__4"></div>
      <div class="flower-leaf flower-leaf__5"></div>
      <div class="flower-leaf flower-leaf__6"></div>
      <div class="flower-grass flower-grass__1"></div>
      <div class="flower-grass flower-grass__2"></div>
      <div class="flower-grass flower-grass__3"></div>
      <div class="flower-grass flower-grass__4"></div>
    </div>
  `;
});

// 2. Поступове розквітання усіх 12 квітів
const flowers = Array.from(document.querySelectorAll('.flower-container'));
flowers[0].classList.add('animate');

setTimeout(() => {
  for (let i = 1; i <= 2 && i < flowers.length; i++) {
    flowers[i].classList.add('animate');
  }

  const remaining = flowers.slice(3);
  const interval = setInterval(() => {
    if (remaining.length === 0) {
      clearInterval(interval);
      return;
    }
    const randomIndex = Math.floor(Math.random() * remaining.length);
    remaining.splice(randomIndex, 1)[0].classList.add('animate');
  }, 240);
}, 900);

// 3. Картка з'являється після того, як розквітли всі квіти
const glassCard = document.getElementById('glassCard');
let cardShown = false;
function showCard() {
  if (cardShown) return;
  cardShown = true;
  glassCard.classList.add('show');
}
setTimeout(showCard, 6900);

// 4. Фонові зірочки та вогники (білі й фіолетово-лавандові)
const canvas = document.getElementById('particles-canvas');
const ctx = canvas.getContext('2d');

let width = window.innerWidth;
let height = window.innerHeight;

function resizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  width = window.innerWidth;
  height = window.innerHeight;
  canvas.width = width * dpr;
  canvas.height = height * dpr;
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

resizeCanvas();
window.addEventListener('resize', resizeCanvas);

const particleColors = ['#ffffff', '#f3e8ff', '#e9d5ff', '#d8b4fe', '#c084fc'];
const particles = [];

// Готові «світні» спрайти: малюємо один раз, далі лише drawImage (без shadowBlur)
const spriteCache = {};
function getSprite(color, isOrb, size) {
  const key = `${color}|${isOrb ? 'o' : 's'}|${Math.round(size)}`;
  if (spriteCache[key]) return spriteCache[key];

  const pad = 14;
  const r = Math.ceil(size) + pad;
  const c = document.createElement('canvas');
  c.width = c.height = r * 2;
  const g = c.getContext('2d');
  g.translate(r, r);

  // м'яке свічення
  const glow = g.createRadialGradient(0, 0, 0, 0, 0, r);
  glow.addColorStop(0, color);
  glow.addColorStop(0.25, color + '99');
  glow.addColorStop(1, color + '00');
  g.globalAlpha = 0.55;
  g.fillStyle = glow;
  g.beginPath();
  g.arc(0, 0, r, 0, Math.PI * 2);
  g.fill();

  // саме тіло: кружечок або зірочка
  g.globalAlpha = 1;
  g.fillStyle = color;
  g.beginPath();
  if (isOrb) {
    g.arc(0, 0, size * 0.42, 0, Math.PI * 2);
  } else {
    const q = size;
    g.moveTo(0, -q);
    g.quadraticCurveTo(0, 0, q, 0);
    g.quadraticCurveTo(0, 0, 0, q);
    g.quadraticCurveTo(0, 0, -q, 0);
    g.quadraticCurveTo(0, 0, 0, -q);
    g.closePath();
  }
  g.fill();

  spriteCache[key] = { canvas: c, r };
  return spriteCache[key];
}

class GlowParticle {
  constructor(x, y, isBurst = false) {
    this.x = x !== undefined ? x : Math.random() * width;
    this.y = y !== undefined ? y : height + Math.random() * 20;
    this.size = isBurst ? Math.random() * 8 + 4 : Math.random() * 7 + 2.5;
    this.color = particleColors[Math.floor(Math.random() * particleColors.length)];
    this.alpha = isBurst ? 1 : Math.random() * 0.65 + 0.25;
    this.speedY = isBurst ? (Math.random() - 0.7) * 3.8 : Math.random() * 1.0 + 0.4;
    this.speedX = isBurst ? (Math.random() - 0.5) * 4.0 : (Math.random() - 0.5) * 0.3;
    this.wobble = Math.random() * Math.PI * 2;
    this.wobbleSpeed = Math.random() * 0.04 + 0.015;
    this.twinkle = Math.random() * Math.PI * 2;
    this.isBurst = isBurst;
    this.isOrb = Math.random() < 0.38;
  }

  update() {
    this.y -= this.speedY;
    this.wobble += this.wobbleSpeed;
    this.twinkle += 0.05;
    this.x += this.speedX + Math.sin(this.wobble) * 0.35;

    if (this.isBurst) {
      this.alpha -= 0.018;
    } else if (this.y < -30) {
      this.y = height + 20;
      this.x = Math.random() * width;
      this.alpha = Math.random() * 0.65 + 0.25;
    }
  }

  drawStar(s) {
    ctx.beginPath();
    ctx.moveTo(0, -s);
    ctx.quadraticCurveTo(0, 0, s, 0);
    ctx.quadraticCurveTo(0, 0, 0, s);
    ctx.quadraticCurveTo(0, 0, -s, 0);
    ctx.quadraticCurveTo(0, 0, 0, -s);
    ctx.closePath();
    ctx.fill();
  }

  draw() {
    if (this.alpha <= 0) return;
    const pulse = this.isBurst ? 1 : 0.75 + 0.25 * Math.sin(this.twinkle);
    const sprite = getSprite(this.color, this.isOrb, this.size);

    ctx.globalAlpha = Math.max(0, Math.min(1, this.alpha * pulse));
    ctx.drawImage(sprite.canvas, this.x - sprite.r, this.y - sprite.r);
  }
}

for (let i = 0; i < 40; i++) {
  particles.push(new GlowParticle(Math.random() * width, Math.random() * height));
}

function spawnBurst(x, y, count = 16) {
  for (let i = 0; i < count; i++) {
    particles.push(new GlowParticle(x, y, true));
  }
}

let canvasRunning = true;

function animateCanvas() {
  if (!canvasRunning) return;
  ctx.clearRect(0, 0, width, height);

  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.update();
    p.draw();
    if (p.isBurst && p.alpha <= 0) {
      particles.splice(i, 1);
    }
  }

  ctx.globalAlpha = 1;
  requestAnimationFrame(animateCanvas);
}

animateCanvas();

document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    canvasRunning = false;
  } else if (!canvasRunning) {
    canvasRunning = true;
    animateCanvas();
  }
});

window.addEventListener('click', (e) => {
  if (e.target.closest('button, a, video, .glass-card, .lightbox')) return;
  spawnBurst(e.clientX, e.clientY, 16);
});

// 5. Перемикання екранів усередині картки
const viewGreeting = document.getElementById('viewGreeting');
const viewGallery = document.getElementById('viewGallery');
const viewWishes = document.getElementById('viewWishes');
const viewForecast = document.getElementById('viewForecast');
const views = [viewGreeting, viewGallery, viewWishes, viewForecast].filter(Boolean);

function showView(targetView) {
  if (!targetView) return;
  views.forEach((view) => {
    const isTarget = view === targetView;
    view.hidden = !isTarget;
    view.classList.toggle('active', isTarget);
  });
}

// 6. Єдиний слайдер у картці + повноекранний слайдер із наближенням
const openGalleryBtn = document.getElementById('openGalleryBtn');
const backToTextBtn = document.getElementById('backToTextBtn');
const toWishesBtn = document.getElementById('toWishesBtn');
const backToGalleryBtn = document.getElementById('backToGalleryBtn');

const nasaSlider = document.getElementById('nasaSlider');
const sliderControls = document.getElementById('sliderControls');
const sliderDots = document.getElementById('sliderDots');
const prevBtn = document.getElementById('prevSlide');
const nextBtn = document.getElementById('nextSlide');

const lightbox = document.getElementById('lightbox');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxStage = document.getElementById('lightboxStage');
const lightboxImgWrap = document.getElementById('lightboxImgWrap');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxFallback = document.getElementById('lightboxFallback');
const lightboxFallbackFile = document.getElementById('lightboxFallbackFile');
const lightboxHint = document.getElementById('lightboxHint');
const lightboxControls = document.getElementById('lightboxControls');
const lightboxPrev = document.getElementById('lightboxPrev');
const lightboxNext = document.getElementById('lightboxNext');
const lightboxDots = document.getElementById('lightboxDots');

let slidesRendered = false;
const failedIndexes = new Set();

function getCurrentIndex() {
  if (!nasaSlider.clientWidth) return 0;
  return Math.round(nasaSlider.scrollLeft / nasaSlider.clientWidth);
}

function updateIndicator(idx) {
  const total = PHOTOS.length;
  if (total === 0) return;
  const safeIdx = Math.max(0, Math.min(total - 1, idx));
  Array.from(sliderDots.children).forEach((dot, i) => {
    dot.classList.toggle('active', i === safeIdx);
  });
}

function goToSlide(idx, instant = false) {
  const total = PHOTOS.length;
  if (total <= 1) return;
  const target = (idx + total) % total;
  nasaSlider.scrollTo({
    left: target * nasaSlider.clientWidth,
    behavior: instant ? 'auto' : 'smooth'
  });
  updateIndicator(target);
}

function syncMainSlider(idx) {
  if (!nasaSlider.clientWidth) return;
  nasaSlider.scrollTo({
    left: idx * nasaSlider.clientWidth,
    behavior: 'auto'
  });
  updateIndicator(idx);
}

// --- Логіка повноекранного слайдера ---
let lightboxIndex = 0;
let lightboxSeq = 0;
let lastSwipeTime = 0;

function updateLightboxZoomUi() {
  const zoomed = lightboxStage.classList.contains('zoomed');
  lightboxHint.textContent = zoomed
    ? 'Гортай убік, щоб роздивитись · натисни, щоб зменшити'
    : 'Гортай фото або натисни, щоб наблизити';
}

function resetLightboxZoom() {
  lightboxStage.classList.remove('zoomed', 'is-wide');
  lightboxStage.scrollLeft = 0;
  lightboxStage.scrollTop = 0;
  updateLightboxZoomUi();
}

function toggleLightboxZoom() {
  if (lightboxImg.hidden || !lightboxImg.naturalWidth) return;

  if (lightboxStage.classList.contains('zoomed')) {
    resetLightboxZoom();
    return;
  }

  const ratio = lightboxImg.naturalWidth / lightboxImg.naturalHeight;
  const isWide = ratio >= 1.8;

  lightboxStage.classList.toggle('is-wide', isWide);
  lightboxStage.classList.add('zoomed');
  updateLightboxZoomUi();

  requestAnimationFrame(() => {
    lightboxStage.scrollLeft = isWide
      ? 0
      : Math.max(0, (lightboxStage.scrollWidth - lightboxStage.clientWidth) / 2);
    lightboxStage.scrollTop = Math.max(
      0,
      (lightboxStage.scrollHeight - lightboxStage.clientHeight) / 2
    );
  });
}

function renderLightboxDots() {
  lightboxDots.innerHTML = '';
  if (PHOTOS.length <= 1) {
    lightboxControls.hidden = true;
    return;
  }

  lightboxControls.hidden = false;
  PHOTOS.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = `dot${i === lightboxIndex ? ' active' : ''}`;
    dot.setAttribute('aria-label', `Фото ${i + 1}`);
    dot.addEventListener('click', () => goToLightboxSlide(i));
    lightboxDots.append(dot);
  });
}

function updateLightboxDots() {
  Array.from(lightboxDots.children).forEach((dot, i) => {
    dot.classList.toggle('active', i === lightboxIndex);
  });
}

function applyLightboxSlide(idx) {
  const file = PHOTOS[idx];
  resetLightboxZoom();
  updateLightboxDots();

  if (failedIndexes.has(idx)) {
    lightboxImg.hidden = true;
    lightboxImg.classList.remove('switching');
    lightboxFallbackFile.textContent = file;
    lightboxFallback.hidden = false;
    return;
  }

  lightboxFallback.hidden = true;
  lightboxImg.hidden = false;
  lightboxImg.src = encodeURI(file);

  if (lightboxImg.complete && lightboxImg.naturalWidth > 0) {
    lightboxImg.classList.remove('switching');
  }
}

lightboxImg.addEventListener('load', () => {
  lightboxImg.classList.remove('switching');
});

lightboxImg.addEventListener('error', () => {
  if (!lightboxImg.getAttribute('src')) return;
  failedIndexes.add(lightboxIndex);
  lightboxImg.hidden = true;
  lightboxImg.classList.remove('switching');
  lightboxFallbackFile.textContent = PHOTOS[lightboxIndex];
  lightboxFallback.hidden = false;
});

lightboxImg.addEventListener('click', () => {
  if (Date.now() - lastSwipeTime < 300) return;
  toggleLightboxZoom();
});

function openLightbox(idx) {
  if (!PHOTOS.length) return;
  lightboxIndex = Math.max(0, Math.min(PHOTOS.length - 1, idx));
  lightboxSeq++;
  lightboxImg.classList.remove('switching');
  renderLightboxDots();
  applyLightboxSlide(lightboxIndex);
  lightbox.hidden = false;
}

function goToLightboxSlide(idx) {
  const total = PHOTOS.length;
  if (total <= 1) return;
  const target = (idx + total) % total;
  if (target === lightboxIndex) return;

  lightboxIndex = target;
  const seq = ++lightboxSeq;
  lightboxImg.classList.add('switching');
  updateLightboxDots();

  setTimeout(() => {
    if (seq !== lightboxSeq) return;
    applyLightboxSlide(target);
  }, 140);
}

function closeLightbox() {
  lightboxSeq++;
  resetLightboxZoom();
  lightbox.hidden = true;
  lightboxImg.removeAttribute('src');
  syncMainSlider(lightboxIndex);
}

// Свайпи у повноекранному режимі
let touchStartX = 0;
let touchStartY = 0;
let touchStartTime = 0;
let isMultiTouch = false;

lightboxStage.addEventListener('touchstart', (e) => {
  if (e.touches.length > 1) {
    isMultiTouch = true;
    return;
  }
  isMultiTouch = false;
  touchStartX = e.touches[0].clientX;
  touchStartY = e.touches[0].clientY;
  touchStartTime = Date.now();
}, { passive: true });

lightboxStage.addEventListener('touchmove', (e) => {
  if (e.touches.length > 1) isMultiTouch = true;
}, { passive: true });

lightboxStage.addEventListener('touchend', (e) => {
  if (isMultiTouch || PHOTOS.length <= 1) return;
  if (lightboxStage.classList.contains('zoomed')) return;
  if (window.visualViewport && window.visualViewport.scale > 1.05) return;

  const touch = e.changedTouches[0];
  const dx = touch.clientX - touchStartX;
  const dy = touch.clientY - touchStartY;
  const dt = Date.now() - touchStartTime;

  if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.3 && dt < 700) {
    lastSwipeTime = Date.now();
    goToLightboxSlide(dx < 0 ? lightboxIndex + 1 : lightboxIndex - 1);
  }
}, { passive: true });

// --- Рендер основного слайдера в картці ---
function renderSlides() {
  if (slidesRendered) return;
  slidesRendered = true;

  const total = PHOTOS.length;
  nasaSlider.innerHTML = '';
  sliderDots.innerHTML = '';

  PHOTOS.forEach((file, i) => {
    const slide = document.createElement('article');
    slide.className = 'nasa-slide';

    const media = document.createElement('div');
    media.className = 'nasa-media';

    const img = document.createElement('img');
    img.src = encodeURI(file);
    img.alt = 'Знімок із космосу';
    img.loading = i === 0 ? 'eager' : 'lazy';

    const fallback = document.createElement('div');
    fallback.className = 'nasa-fallback';
    const fileSpan = document.createElement('span');
    fileSpan.textContent = file;
    const hintSmall = document.createElement('small');
    hintSmall.textContent = 'Поклади фото в папку поруч';
    fallback.append(fileSpan, hintSmall);

    img.addEventListener('error', () => {
      failedIndexes.add(i);
      img.style.display = 'none';
      media.classList.add('placeholder');
    });

    media.addEventListener('click', () => {
      if (media.classList.contains('placeholder')) return;
      openLightbox(i);
    });

    media.append(img, fallback);
    slide.append(media);
    nasaSlider.append(slide);

    if (total > 1) {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = `dot${i === 0 ? ' active' : ''}`;
      dot.setAttribute('aria-label', `Фото ${i + 1}`);
      dot.addEventListener('click', () => goToSlide(i));
      sliderDots.append(dot);
    }
  });

  sliderControls.hidden = total <= 1;
  nasaSlider.scrollLeft = 0;
  updateIndicator(0);
}

openGalleryBtn.addEventListener('click', () => {
  showView(viewGallery);
  renderSlides();
});

backToTextBtn.addEventListener('click', () => showView(viewGreeting));
toWishesBtn.addEventListener('click', () => showView(viewWishes));
backToGalleryBtn.addEventListener('click', () => showView(viewGallery));

prevBtn.addEventListener('click', () => goToSlide(getCurrentIndex() - 1));
nextBtn.addEventListener('click', () => goToSlide(getCurrentIndex() + 1));

lightboxPrev.addEventListener('click', () => goToLightboxSlide(lightboxIndex - 1));
lightboxNext.addEventListener('click', () => goToLightboxSlide(lightboxIndex + 1));

let scrollRaf = null;
nasaSlider.addEventListener('scroll', () => {
  if (scrollRaf) cancelAnimationFrame(scrollRaf);
  scrollRaf = requestAnimationFrame(() => updateIndicator(getCurrentIndex()));
});

lightboxClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox || e.target === lightboxStage || e.target === lightboxImgWrap) {
    closeLightbox();
  }
});

window.addEventListener('keydown', (e) => {
  if (lightbox.hidden) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') goToLightboxSlide(lightboxIndex - 1);
  if (e.key === 'ArrowRight') goToLightboxSlide(lightboxIndex + 1);
});

// 7. Генератор передбачень (фінальний екран)
const toForecastBtn = document.getElementById('toForecastBtn');
const backToWishesBtn = document.getElementById('backToWishesBtn');
const restartBtn = document.getElementById('restartBtn');
const forecastBtn = document.getElementById('forecastBtn');
const forecastText = document.getElementById('forecastText');

let forecastPool = [];
let lastForecast = '';

function pickForecast() {
  if (forecastPool.length === 0) {
    forecastPool = [...FORECASTS];
    if (forecastPool.length > 1 && lastForecast) {
      forecastPool = forecastPool.filter((item) => item !== lastForecast);
    }
  }
  const randomIdx = Math.floor(Math.random() * forecastPool.length);
  const next = forecastPool.splice(randomIdx, 1)[0];
  lastForecast = next;
  return next;
}

if (toForecastBtn && viewForecast) {
  toForecastBtn.addEventListener('click', () => showView(viewForecast));
}

if (backToWishesBtn && viewWishes) {
  backToWishesBtn.addEventListener('click', () => showView(viewWishes));
}

if (restartBtn && viewGreeting) {
  restartBtn.addEventListener('click', () => showView(viewGreeting));
}

if (forecastBtn && forecastText) {
  forecastBtn.addEventListener('click', () => {
    forecastText.classList.add('updating');
    forecastBtn.textContent = 'Ще одне';

    const rect = forecastBtn.getBoundingClientRect();
    spawnBurst(rect.left + rect.width / 2, rect.top, 14);

    setTimeout(() => {
      forecastText.textContent = pickForecast();
      forecastText.classList.remove('updating');
    }, 180);
  });
}
