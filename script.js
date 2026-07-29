/* ==========================================================================
   ROMANTIC BIRTHDAY WEBSITE - JAVASCRIPT LOGIC
   Pure Vanilla JS (Sky Blue Theme)
   ========================================================================== */

/* ==========================================================================
   CUSTOMIZATION CONFIGURATION
   ========================================================================== */
// EDIT THIS DATE TO HER NEXT BIRTHDAY (Format: YYYY-MM-DDTHH:MM:SS)
const TARGET_BIRTHDAY = '2026-08-02T00:00:00';

document.addEventListener('DOMContentLoaded', () => {
  initPreloader();
  initBackgroundCanvas();
  initCountdown();
  initLightbox();
  initScrollAnimations();
  initSurpriseSection();
  initMusicPlayer();
});

/* --------------------------------------------------------------------------
   1. PRELOADER HIDER
   -------------------------------------------------------------------------- */
function initPreloader() {
  const preloader = document.getElementById('preloader');
  if (!preloader) return;

  window.addEventListener('load', () => {
    setTimeout(() => {
      preloader.classList.add('fade-out');
    }, 600);
  });
}

/* --------------------------------------------------------------------------
   2. FLOATING HEARTS & SPARKLES CANVAS BACKGROUND (SKY BLUE THEME)
   -------------------------------------------------------------------------- */
function initBackgroundCanvas() {
  const canvas = document.getElementById('bgCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const particles = [];
  const particleCount = 45;

  class HeartParticle {
    constructor() {
      this.reset();
    }

    reset() {
      this.x = Math.random() * width;
      this.y = height + Math.random() * 50;
      this.size = Math.random() * 14 + 10;
      this.speedY = Math.random() * 1.2 + 0.6;
      this.speedX = (Math.random() - 0.5) * 0.8;
      this.opacity = Math.random() * 0.6 + 0.3;
      this.swingSpeed = Math.random() * 0.03 + 0.01;
      this.swing = 0;
      // Sky blue color palette for floating hearts & sparkles
      const skyPalette = ['#00b4d8', '#48cae4', '#90e0ef', '#72efdd', '#80e5ff'];
      this.color = skyPalette[Math.floor(Math.random() * skyPalette.length)];
    }

    update() {
      this.y -= this.speedY;
      this.swing += this.swingSpeed;
      this.x += Math.sin(this.swing) * 0.8 + this.speedX;

      if (this.y < -30) {
        this.reset();
      }
    }

    draw() {
      ctx.save();
      ctx.globalAlpha = this.opacity;
      ctx.fillStyle = this.color;
      ctx.translate(this.x, this.y);

      // Draw Heart Shape
      ctx.beginPath();
      const topCurveHeight = this.size * 0.3;
      ctx.moveTo(0, topCurveHeight);
      ctx.bezierCurveTo(0, 0, -this.size / 2, 0, -this.size / 2, topCurveHeight);
      ctx.bezierCurveTo(-this.size / 2, (this.size + topCurveHeight) / 2, 0, this.size, 0, this.size);
      ctx.bezierCurveTo(0, (this.size + topCurveHeight) / 2, this.size / 2, (this.size + topCurveHeight) / 2, this.size / 2, topCurveHeight);
      ctx.bezierCurveTo(this.size / 2, 0, 0, 0, 0, topCurveHeight);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
  }

  for (let i = 0; i < particleCount; i++) {
    particles.push(new HeartParticle());
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);
    particles.forEach(p => {
      p.update();
      p.draw();
    });
    requestAnimationFrame(animate);
  }

  animate();
}

/* --------------------------------------------------------------------------
   3. COUNTDOWN TIMER
   -------------------------------------------------------------------------- */
function initCountdown() {
  const daysEl = document.getElementById('countdown-days');
  const hoursEl = document.getElementById('countdown-hours');
  const minutesEl = document.getElementById('countdown-minutes');
  const secondsEl = document.getElementById('countdown-seconds');

  if (!daysEl || !hoursEl || !minutesEl || !secondsEl) return;

  function updateTimer() {
    const target = new Date(TARGET_BIRTHDAY).getTime();
    const now = new Date().getTime();
    let difference = target - now;

    // If target has passed, increment year for continuous countdown
    if (difference < 0) {
      const nextTarget = new Date(TARGET_BIRTHDAY);
      nextTarget.setFullYear(new Date().getFullYear() + 1);
      difference = nextTarget.getTime() - now;
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((difference % (1000 * 60)) / 1000);

    daysEl.textContent = String(days).padStart(2, '0');
    hoursEl.textContent = String(hours).padStart(2, '0');
    minutesEl.textContent = String(minutes).padStart(2, '0');
    secondsEl.textContent = String(seconds).padStart(2, '0');
  }

  updateTimer();
  setInterval(updateTimer, 1000);
}

/* --------------------------------------------------------------------------
   4. GALLERY LIGHTBOX MODAL
   -------------------------------------------------------------------------- */
function initLightbox() {
  const modal = document.getElementById('lightboxModal');
  const modalImg = document.getElementById('lightboxImg');
  const modalCaption = document.getElementById('lightboxCaption');
  const closeBtn = document.getElementById('lightboxClose');
  const prevBtn = document.getElementById('lightboxPrev');
  const nextBtn = document.getElementById('lightboxNext');

  const galleryCards = Array.from(document.querySelectorAll('.gallery-card'));
  if (!modal || galleryCards.length === 0) return;

  let currentIndex = 0;

  function openLightbox(index) {
    currentIndex = index;
    const card = galleryCards[currentIndex];
    const img = card.querySelector('img');
    const caption = card.getAttribute('data-caption') || '';

    modalImg.src = img.src;
    modalCaption.textContent = caption;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
  }

  function showNext() {
    currentIndex = (currentIndex + 1) % galleryCards.length;
    openLightbox(currentIndex);
  }

  function showPrev() {
    currentIndex = (currentIndex - 1 + galleryCards.length) % galleryCards.length;
    openLightbox(currentIndex);
  }

  galleryCards.forEach((card, index) => {
    card.addEventListener('click', () => openLightbox(index));
  });

  closeBtn?.addEventListener('click', closeLightbox);
  nextBtn?.addEventListener('click', (e) => { e.stopPropagation(); showNext(); });
  prevBtn?.addEventListener('click', (e) => { e.stopPropagation(); showPrev(); });

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') showNext();
    if (e.key === 'ArrowLeft') showPrev();
  });

  // Mobile Touch Swipe Support
  let touchStartX = 0;
  modal.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  modal.addEventListener('touchend', (e) => {
    const touchEndX = e.changedTouches[0].screenX;
    if (touchStartX - touchEndX > 50) showNext();
    if (touchEndX - touchStartX > 50) showPrev();
  }, { passive: true });
}

/* --------------------------------------------------------------------------
   5. SCROLL FADE-IN ANIMATIONS
   -------------------------------------------------------------------------- */
function initScrollAnimations() {
  const animatedElements = document.querySelectorAll('.reason-card, .timeline-item');
  if (!animatedElements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('fade-in');
      }
    });
  }, { threshold: 0.15 });

  animatedElements.forEach(el => observer.observe(el));
}

/* --------------------------------------------------------------------------
   6. SURPRISE SECTION & PURE JS CANVAS CONFETTI (SKY BLUE THEME)
   -------------------------------------------------------------------------- */
function initSurpriseSection() {
  const surpriseBtn = document.getElementById('surpriseBtn');
  const surpriseModal = document.getElementById('surpriseModal');
  const modalCloseBtn = document.getElementById('modalCloseBtn');

  if (!surpriseBtn || !surpriseModal) return;

  surpriseBtn.addEventListener('click', () => {
    triggerConfettiBurst();
    surpriseModal.classList.add('active');
  });

  modalCloseBtn?.addEventListener('click', () => {
    surpriseModal.classList.remove('active');
  });

  surpriseModal.addEventListener('click', (e) => {
    if (e.target === surpriseModal) {
      surpriseModal.classList.remove('active');
    }
  });
}

// Pure Vanilla JS Confetti Animation Generator (Sky Blue palette)
function triggerConfettiBurst() {
  const canvas = document.getElementById('confettiCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const particles = [];
  const colors = ['#00b4d8', '#48cae4', '#90e0ef', '#72efdd', '#ffd166', '#ffffff', '#caf0f8'];
  const particleCount = 120;

  for (let i = 0; i < particleCount; i++) {
    particles.push({
      x: canvas.width / 2,
      y: canvas.height / 2,
      vx: (Math.random() - 0.5) * 18,
      vy: (Math.random() - 0.7) * 20,
      size: Math.random() * 10 + 6,
      color: colors[Math.floor(Math.random() * colors.length)],
      rotation: Math.random() * 360,
      rotationSpeed: (Math.random() - 0.5) * 10,
      opacity: 1,
      gravity: 0.35,
      decay: Math.random() * 0.015 + 0.01
    });
  }

  let animationFrameId;

  function renderConfetti() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let activeParticles = 0;

    particles.forEach(p => {
      if (p.opacity > 0) {
        activeParticles++;
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.rotation += p.rotationSpeed;
        p.opacity -= p.decay;

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.opacity);
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
        ctx.restore();
      }
    });

    if (activeParticles > 0) {
      animationFrameId = requestAnimationFrame(renderConfetti);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      cancelAnimationFrame(animationFrameId);
    }
  }

  renderConfetti();
}

/* --------------------------------------------------------------------------
   7. FLOATING MUSIC PLAYER
   -------------------------------------------------------------------------- */
function initMusicPlayer() {
  const music = document.getElementById('bgMusic');
  const toggleBtn = document.getElementById('musicToggle');
  const widget = document.getElementById('musicWidget');
  const statusText = document.getElementById('musicStatus');

  if (!music || !toggleBtn || !widget) return;

  let isPlaying = false;

  function toggleMusic() {
    if (isPlaying) {
      music.pause();
      isPlaying = false;
      widget.classList.remove('playing');
      toggleBtn.textContent = '▶';
      if (statusText) statusText.textContent = 'Paused';
    } else {
      music.play().then(() => {
        isPlaying = true;
        widget.classList.add('playing');
        toggleBtn.textContent = '❚❚';
        if (statusText) statusText.textContent = 'Playing 💙';
      }).catch(err => {
        console.warn('Audio playback waiting for user interaction:', err);
        isPlaying = true;
        widget.classList.add('playing');
        toggleBtn.textContent = '❚❚';
        if (statusText) statusText.textContent = 'Playing 💙';
      });
    }
  }

  toggleBtn.addEventListener('click', toggleMusic);
  widget.addEventListener('click', (e) => {
    if (e.target !== toggleBtn) toggleMusic();
  });
}
