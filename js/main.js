document.addEventListener('DOMContentLoaded', () => {
  document.documentElement.classList.add('js-reveal');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Sticky Header Elevation
  const header = document.querySelector('.site-header');
  let scrollTicking = false;
  const updateHeaderShadow = () => {
    if (header) {
      header.classList.toggle('scrolled', window.scrollY > 12);
    }
    scrollTicking = false;
  };
  window.addEventListener('scroll', () => {
    if (!scrollTicking) {
      window.requestAnimationFrame(updateHeaderShadow);
      scrollTicking = true;
    }
  }, { passive: true });
  updateHeaderShadow();

  // 2. 3D Popular Treatments Carousel, Sheet Rise-In & Mobile DNA Helix
  const stageEl = document.getElementById('st');
  if (stageEl) {
    const cards = [...stageEl.children];
    let ang = 0;
    let last = 0;
    let hold = false;

    stageEl.addEventListener('pointerenter', () => { hold = true; });
    stageEl.addEventListener('pointerleave', () => { hold = false; });
    stageEl.addEventListener('focusin', () => { hold = true; });
    stageEl.addEventListener('focusout', () => { hold = false; });
    stageEl.addEventListener('pointerdown', () => { hold = true; });
    stageEl.addEventListener('pointerup', () => { hold = false; });
    stageEl.addEventListener('pointercancel', () => { hold = false; });

    const drawCarousel = () => {
      if (window.innerWidth <= 600) {
        const n = cards.length;
        const u = (ang / (Math.PI * 2)) * n;
        cards.forEach((c, i) => {
          let d = ((i + u) % n + n) % n;
          if (d > n / 2) d -= n;
          const a = Math.abs(d);
          c.style.transform = `translateX(${d * 124}px) scale(${1 - 0.08 * Math.min(a, 1)}) rotateY(${Math.max(-1, Math.min(1, d)) * 12}deg)`;
          c.style.opacity = a > 2 ? 0 : 1 - 0.2 * Math.min(a, 1);
          c.style.zIndex = 100 - Math.round(a * 10);
        });
        return;
      }
      const R = Math.min(stageEl.clientWidth * 0.4, 440);
      cards.forEach((c, i) => {
        const a = ang + (i * Math.PI * 2) / cards.length;
        const k = Math.cos(a);
        c.style.transform = `translate3d(${Math.sin(a) * R}px,0,${k * 160 - 60}px) rotateY(${Math.sin(a) * 35}deg)`;
        c.style.opacity = 0.35 + (0.65 * (k + 1)) / 2;
        c.style.zIndex = Math.round((k + 1) * 100);
      });
    };

    const spinCarousel = (t) => {
      if (!last) last = t;
      if (!hold && !prefersReducedMotion) {
        ang += Math.min(t - last, 50) * 0.00045;
      }
      last = t;
      drawCarousel();
      window.requestAnimationFrame(spinCarousel);
    };
    window.requestAnimationFrame(spinCarousel);
  }

  const heroEl = document.querySelector('.imc-hero');
  const riseEls = [...document.querySelectorAll('.imc-sheet-row, .imc-stage, .imc-cta')];
  const updateSheetRise = () => {
    if (prefersReducedMotion || !heroEl || riseEls.length === 0) return;
    const h = window.innerHeight;
    riseEls.forEach(el => {
      const q = Math.min(Math.max((h - el.parentElement.getBoundingClientRect().top - el.offsetTop) / (h * 0.35), 0), 1);
      el.style.opacity = q;
      el.style.translate = `0 ${(1 - q) * 60}px`;
    });
  };
  window.addEventListener('scroll', updateSheetRise, { passive: true });
  window.addEventListener('resize', updateSheetRise);
  updateSheetRise();

  const hxCanvas = document.getElementById('hx');
  if (hxCanvas && hxCanvas.getContext) {
    const ctx = hxCanvas.getContext('2d');
    const clearText = () => {
      const b = hxCanvas.getBoundingClientRect();
      const r = document.createRange();
      ctx.save();
      ctx.setTransform(2, 0, 0, 2, 0, 0);
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'destination-out';
      ctx.shadowColor = '#000';
      ctx.shadowBlur = 28;
      ctx.fillStyle = 'rgba(0,0,0,.92)';
      document.querySelectorAll('.imc-tag, .imc-hero h1, .imc-hero-desc').forEach(el => {
        r.selectNodeContents(el);
        for (const c of r.getClientRects()) {
          ctx.fillRect(c.left - b.left - 6, c.top - b.top - 3, c.width + 12, c.height + 6);
        }
      });
      ctx.restore();
    };
    const drawHelix = (t) => {
      window.requestAnimationFrame(drawHelix);
      const w = hxCanvas.clientWidth;
      const h = hxCanvas.clientHeight;
      if (!w || !h) return;
      if (hxCanvas.width !== w * 2 || hxCanvas.height !== h * 2) {
        hxCanvas.width = w * 2;
        hxCanvas.height = h * 2;
      }
      ctx.setTransform(2, 0, 0, 2, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const big = w > 780;
      ctx.translate(w * (big ? 0.47 : 0.72), h / 2);
      ctx.rotate(0.38);
      const R = big ? Math.min(w * 0.08, 120) : w * 0.2;
      const spin = prefersReducedMotion ? 0 : t * 0.0009;
      const pulse = prefersReducedMotion ? 1e4 : (t * 0.11) % (h * 1.3) - h * 0.65;
      for (let y = -h * 0.65; y < h * 0.65; y += 17) {
        const a = y * 0.022 + spin;
        const x = Math.sin(a) * R;
        const z = Math.cos(a);
        ctx.globalAlpha = 0.16;
        ctx.strokeStyle = '#178a67';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(-x, y);
        ctx.stroke();
        [[x, z], [-x, -z]].forEach(([px, k]) => {
          ctx.globalAlpha = 0.2 + (0.25 * (k + 1)) / 2;
          ctx.fillStyle = y > h * 0.12 ? '#c8ffe4' : '#178a67';
          ctx.beginPath();
          const q = Math.max(0, 1 - Math.abs(y - pulse) / 70);
          ctx.globalAlpha = Math.min(1, ctx.globalAlpha + 0.4 * q);
          ctx.arc(px, y, 4 + 2.5 * k + 2.5 * q, 0, 7);
          ctx.fill();
        });
      }
      clearText();
    };
    window.requestAnimationFrame(drawHelix);
  }

  // 3. Mobile Navigation Drawer
  const navToggle = document.getElementById('nav-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  const iconOpen = document.getElementById('menu-icon-open');
  const iconClose = document.getElementById('menu-icon-close');

  const setMenuState = (open) => {
    if (!mobileNav || !navToggle) return;
    mobileNav.classList.toggle('open', open);
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    iconOpen.classList.toggle('hidden', open);
    iconClose.classList.toggle('hidden', !open);
  };

  if (navToggle && mobileNav) {
    navToggle.addEventListener('click', () => {
      const isOpen = mobileNav.classList.contains('open');
      setMenuState(!isOpen);
    });
    mobileNav.querySelectorAll('a, button').forEach(el => {
      el.addEventListener('click', () => setMenuState(false));
    });
    document.addEventListener('click', (e) => {
      if (!mobileNav.contains(e.target) && !navToggle.contains(e.target)) {
        setMenuState(false);
      }
    });
  }

  // 4. Consultation Modal Logic (delegated to support cloned treatment cards too)
  const modal = document.getElementById('consultation-modal');
  const modalClose = document.getElementById('modal-close');
  const modalForm = document.getElementById('modal-form');
  const modalInterest = document.getElementById('m-interest');
  const modalFeedback = document.getElementById('modal-feedback');
  const modalWaLink = document.getElementById('modal-wa-link');

  const openModal = (topic) => {
    if (!modal) return;
    if (modalInterest && topic) modalInterest.value = topic;
    modalFeedback.className = 'hidden';
    modalFeedback.textContent = '';
    modalWaLink.classList.add('hidden');
    modalWaLink.classList.remove('inline-flex');
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    if (!modal) return;
    modal.classList.remove('open');
    document.body.style.overflow = '';
  };

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-open-modal]');
    if (trigger) {
      openModal(trigger.getAttribute('data-open-modal'));
    }
  });

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
    });
  }

  // Form validation & dynamic WhatsApp preview link
  if (modalForm) {
    modalForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('m-name').value.trim();
      const country = document.getElementById('m-country').value.trim();
      const email = document.getElementById('m-email').value.trim();
      const interest = document.getElementById('m-interest').value.trim();
      const message = document.getElementById('m-message').value.trim();

      if (!name || !country || !email || !message) {
        modalFeedback.className = 'block rounded-lg p-3.5 text-sm bg-red-50 text-red-800 border border-red-200';
        modalFeedback.textContent = 'Please fill in all required fields (*) before submitting.';
        return;
      }

      const waText = encodeURIComponent(
        `Hello India MedConnect,\nName: ${name}\nCountry: ${country}\nEmail: ${email}\nTopic: ${interest}\nMessage: ${message}`
      );
      modalWaLink.href = `https://wa.me/919876543210?text=${waText}`;
      modalWaLink.classList.remove('hidden');
      modalWaLink.classList.add('inline-flex');

      modalFeedback.className = 'block rounded-lg p-3.5 text-sm bg-[#f0fdf4] text-[#15803d] border border-[#bbf7d0]';
      modalFeedback.textContent = `Thank you, ${name}. Your enquiry is ready. Click “Send via WhatsApp” below to message our coordination desk directly.`;
    });
  }

  // 4. Smooth Scroll-Reveal Animations via IntersectionObserver
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length > 0) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(el => observer.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('visible'));
  }
});
