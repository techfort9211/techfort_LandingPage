/* ==========================================================
   Grow More – Auto-Grow Your Dukaan Interactive Logic
   ========================================================== */

(function () {
  'use strict';

  // 1. Urgency Countdown Timer (4h 47m 30s rolling session timer)
  function initCountdown() {
    const hoursEl = document.getElementById('cd-hours');
    const minsEl = document.getElementById('cd-mins');
    const secsEl = document.getElementById('cd-secs');
    if (!hoursEl || !minsEl || !secsEl) return;

    const STORAGE_KEY = 'growmore_offer_deadline';
    const DEFAULT_DURATION_MS = (4 * 3600 + 47 * 60 + 30) * 1000;

    let deadline = Number(sessionStorage.getItem(STORAGE_KEY));
    if (!deadline || deadline <= Date.now()) {
      deadline = Date.now() + DEFAULT_DURATION_MS;
      sessionStorage.setItem(STORAGE_KEY, String(deadline));
    }

    function pad(num) {
      return String(num).padStart(2, '0');
    }

    function tick() {
      let remaining = Math.max(0, Math.floor((deadline - Date.now()) / 1000));
      if (remaining === 0) {
        deadline = Date.now() + DEFAULT_DURATION_MS;
        sessionStorage.setItem(STORAGE_KEY, String(deadline));
        remaining = Math.floor(DEFAULT_DURATION_MS / 1000);
      }

      const h = Math.floor(remaining / 3600);
      const m = Math.floor((remaining % 3600) / 60);
      const s = remaining % 60;

      hoursEl.textContent = pad(h);
      minsEl.textContent = pad(m);
      secsEl.textContent = pad(s);
    }

    tick();
    setInterval(tick, 1000);
  }

  // 2. Scroll Reveal Animations
  function initReveal() {
    const items = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    items.forEach((el) => observer.observe(el));
  }

  // 3. Animated Counters for Results Section
  function initCounters() {
    const counters = document.querySelectorAll('.counter');
    if (!counters.length) return;

    function animateCounter(el) {
      if (el.dataset.animated === 'true') return;
      el.dataset.animated = 'true';

      const target = Number(el.dataset.target || 0);
      const prefix = el.dataset.prefix || '';
      const suffix = el.dataset.suffix || '';

      if (target === 0) {
        el.textContent = prefix + '0' + suffix;
        return;
      }

      const duration = 900;
      const startTime = performance.now();

      function frame(now) {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(eased * target);
        el.textContent = prefix + current + suffix;

        if (progress < 1) {
          requestAnimationFrame(frame);
        } else {
          el.textContent = prefix + target + suffix;
        }
      }

      requestAnimationFrame(frame);
    }

    if (!('IntersectionObserver' in window)) {
      counters.forEach(animateCounter);
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.35 }
    );

    counters.forEach((el) => observer.observe(el));
  }

  // 4. FAQ Accordion
  function initFAQ() {
    const items = document.querySelectorAll('.faq-item');
    items.forEach((item) => {
      const btn = item.querySelector('.faq-question');
      const answer = item.querySelector('.faq-answer');
      if (!btn || !answer) return;

      btn.addEventListener('click', () => {
        const isOpen = btn.getAttribute('aria-expanded') === 'true';

        // Close others for clean single-focus reading on mobile
        items.forEach((other) => {
          const otherBtn = other.querySelector('.faq-question');
          const otherAns = other.querySelector('.faq-answer');
          if (otherBtn && otherAns && other !== item) {
            otherBtn.setAttribute('aria-expanded', 'false');
            otherAns.hidden = true;
            other.classList.remove('is-open');
          }
        });

        btn.setAttribute('aria-expanded', String(!isOpen));
        answer.hidden = isOpen;
        item.classList.toggle('is-open', !isOpen);
      });
    });
  }

  // 5. Direct Razorpay CTA Tracking
  function initDirectRazorpayCTA() {
    document.querySelectorAll('.js-razorpay-cta').forEach((link) => {
      link.addEventListener('click', () => {
        if (typeof window.fbq === 'function') {
          window.fbq('track', 'InitiateCheckout', {
            value: 299,
            currency: 'INR',
            content_name: 'Auto-Grow Your Dukaan (Basic Guide)'
          });
        }
      });
    });
  }

  // 6. Policy Modal Viewer
  function initPolicyModal() {
    const modal = document.getElementById('policy-modal');
    const titleEl = document.getElementById('policy-title');
    const bodyEl = document.getElementById('policy-body');
    if (!modal || !titleEl || !bodyEl) return;

    const POLICIES = {
      privacy: {
        title: 'Privacy Policy',
        html: '<p><strong>Grow More – AI Automation for Indian Small Businesses</strong> respects your privacy. Your details are used solely to deliver the <em>Auto-Grow Your Dukaan</em> Basic Guide eBook and your custom automation plan.</p><p>We never sell or rent your contact details to third-party marketers.</p>'
      },
      terms: {
        title: 'Terms & Conditions',
        html: '<p>The <em>Auto-Grow Your Dukaan</em> Basic Guide eBook and prompt library (Concept &amp; Vision by QUAZI) are licensed for single-business use.</p><p>Redistributing, reselling, or sharing paid digital assets publicly without written permission is prohibited.</p>'
      },
      refund: {
        title: 'Refund Policy',
        html: '<p>Because this is an instant-download digital eBook priced at a launch rate of ₹299, all sales are generally final once files are delivered.</p><p>If you face any payment deduction issue or failed delivery, message us on WhatsApp or email <strong>support@growmoreai.in</strong> within 48 hours and we will resolve or refund promptly.</p>'
      }
    };

    function openPolicy(key) {
      const data = POLICIES[key];
      if (!data) return;
      titleEl.textContent = data.title;
      bodyEl.innerHTML = data.html;
      modal.hidden = false;
      document.body.style.overflow = 'hidden';
    }

    function closePolicy() {
      modal.hidden = true;
      document.body.style.overflow = '';
    }

    document.querySelectorAll('.js-open-policy').forEach((btn) => {
      btn.addEventListener('click', () => openPolicy(btn.dataset.policy));
    });

    document.querySelectorAll('.js-close-policy').forEach((btn) => {
      btn.addEventListener('click', closePolicy);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !modal.hidden) closePolicy();
    });
  }

  // Initialize all features
  initCountdown();
  initReveal();
  initCounters();
  initFAQ();
  initDirectRazorpayCTA();
  initPolicyModal();
})();
