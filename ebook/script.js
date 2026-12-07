/* ==========================================================================
   Techfort eBook Landing Page Scripts (www.techfort.in)
   "Automate Your Small Business with AI"
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initReveal();
  initFAQ();
  initCheckoutModal();
  initPolicyModal();
});

/**
 * Safely fires Meta Pixel events when fbq is available.
 */
function trackPixel(eventName, params) {
  if (typeof window.fbq === 'function') {
    if (params) {
      window.fbq('track', eventName, params);
    } else {
      window.fbq('track', eventName);
    }
  }
}

/**
 * Scroll Reveal using IntersectionObserver.
 */
function initReveal() {
  const elements = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  elements.forEach((el) => observer.observe(el));
}

/**
 * Single-Open FAQ Accordion.
 */
function initFAQ() {
  const items = document.querySelectorAll('#faq-accordion .faq-item');

  items.forEach((item) => {
    const btn = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');
    if (!btn || !answer) return;

    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');

      items.forEach((other) => {
        if (other !== item && other.classList.contains('open')) {
          other.classList.remove('open');
          const otherBtn = other.querySelector('.faq-question');
          const otherAns = other.querySelector('.faq-answer');
          if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
          if (otherAns) otherAns.style.maxHeight = null;
        }
      });

      if (isOpen) {
        item.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
        answer.style.maxHeight = null;
      } else {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });
}

/**
 * 2-Step Lead Capture & Checkout Modal (Basic Guide ₹399 / Premium Bundle ₹999).
 */
function initCheckoutModal() {
  const modal = document.getElementById('checkout-modal');
  if (!modal) return;

  const closeBtn = document.getElementById('close-checkout-modal');
  const doneCloseBtn = document.getElementById('done-close-btn');
  const openTriggers = document.querySelectorAll('.js-open-checkout');
  const form = document.getElementById('lead-capture-form');
  const errorBox = document.getElementById('lead-form-error');

  const step1 = document.getElementById('checkout-step-1');
  const step2 = document.getElementById('checkout-step-2');
  const step3 = document.getElementById('checkout-step-3');

  const nameInput = document.getElementById('lead-name');
  const emailInput = document.getElementById('lead-email');
  const phoneInput = document.getElementById('lead-whatsapp');

  const selectedPlanHeading = document.getElementById('selected-plan-heading');
  const step1PriceLabel = document.getElementById('step1-price-label');
  const summaryName = document.getElementById('summary-name');
  const summaryEmail = document.getElementById('summary-email');
  const summaryPhone = document.getElementById('summary-phone');
  const summaryPlanName = document.getElementById('summary-plan-name');
  const summaryPlanPrice = document.getElementById('summary-plan-price');
  const summaryTotalPrice = document.getElementById('summary-total-price');
  const payBtnPrice = document.getElementById('pay-btn-price');
  const confirmName = document.getElementById('confirm-name');
  const confirmPlan = document.getElementById('confirm-plan');

  const backBtn = document.getElementById('back-to-step-1');
  const payBtn = document.getElementById('pay-now-btn');

  let activePlan = { name: 'Basic Guide', price: 399 };

  function showStep(stepNumber) {
    [step1, step2, step3].forEach((s) => s && s.classList.remove('active'));
    if (stepNumber === 1 && step1) step1.classList.add('active');
    if (stepNumber === 2 && step2) step2.classList.add('active');
    if (stepNumber === 3 && step3) step3.classList.add('active');
  }

  function applyPlanSelection(planName, planPrice) {
    activePlan = { name: planName, price: Number(planPrice) || 399 };
    const priceText = `₹${activePlan.price}`;
    if (selectedPlanHeading) selectedPlanHeading.textContent = `${activePlan.name} (${priceText})`;
    if (step1PriceLabel) step1PriceLabel.textContent = priceText;
    if (summaryPlanName) summaryPlanName.textContent = activePlan.name;
    if (summaryPlanPrice) summaryPlanPrice.textContent = priceText;
    if (summaryTotalPrice) summaryTotalPrice.textContent = priceText;
    if (payBtnPrice) payBtnPrice.textContent = priceText;
  }

  function openModal(planName, planPrice) {
    applyPlanSelection(planName, planPrice);
    if (errorBox) {
      errorBox.textContent = '';
      errorBox.classList.remove('visible');
    }
    showStep(1);
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
    trackPixel('InitiateCheckout', {
      content_name: activePlan.name,
      value: activePlan.price,
      currency: 'INR',
    });
    if (nameInput) nameInput.focus();
  }

  function closeModal() {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }

  openTriggers.forEach((btn) => {
    btn.addEventListener('click', () => {
      const planName = btn.dataset.plan || 'Basic Guide';
      const planPrice = btn.dataset.price || '399';
      openModal(planName, planPrice);
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (doneCloseBtn) doneCloseBtn.addEventListener('click', closeModal);

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) {
      closeModal();
    }
  });

  if (phoneInput) {
    phoneInput.addEventListener('input', () => {
      phoneInput.value = phoneInput.value.replace(/\D/g, '').slice(0, 10);
    });
  }

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const fullName = nameInput.value.trim();
      const email = emailInput.value.trim();
      const phone = phoneInput.value.trim();

      if (fullName.length < 2) {
        errorBox.textContent = 'Please enter your full name.';
        errorBox.classList.add('visible');
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        errorBox.textContent = 'Please enter a valid email address.';
        errorBox.classList.add('visible');
        return;
      }

      if (!/^[6-9]\d{9}$/.test(phone)) {
        errorBox.textContent = 'Please enter a valid 10-digit Indian WhatsApp number.';
        errorBox.classList.add('visible');
        return;
      }

      errorBox.classList.remove('visible');
      summaryName.textContent = fullName;
      summaryEmail.textContent = email;
      summaryPhone.textContent = `+91 ${phone}`;
      confirmName.textContent = fullName;
      confirmPlan.textContent = activePlan.name;

      trackPixel('Lead', {
        content_name: activePlan.name,
        value: activePlan.price,
        currency: 'INR',
      });

      showStep(2);
    });
  }

  if (backBtn) {
    backBtn.addEventListener('click', () => showStep(1));
  }

  if (payBtn) {
    payBtn.addEventListener('click', () => {
      // TODO: Replace simulated confirmation below with your live Razorpay Checkout or Payment Link
      trackPixel('Purchase', {
        content_name: activePlan.name,
        value: activePlan.price,
        currency: 'INR',
      });
      showStep(3);
    });
  }
}

/**
 * Policy Viewer Modal (Privacy, Terms, Refund).
 */
function initPolicyModal() {
  const modal = document.getElementById('policy-modal');
  if (!modal) return;

  const closeBtn = document.getElementById('close-policy-modal');
  const titleEl = document.getElementById('policy-modal-title');
  const bodyEl = document.getElementById('policy-modal-body');
  const triggers = document.querySelectorAll('[data-policy]');

  const policies = {
    privacy: {
      title: 'Privacy Policy — www.techfort.in',
      html: `
        <p>Techfort (<strong>www.techfort.in</strong>) respects your privacy. Information submitted during checkout (name, email, and WhatsApp number) is used solely to deliver your digital ebook, templates, and order support.</p>
        <h4>Data Usage &amp; Security</h4>
        <p>We never sell or rent your personal details to third parties. For privacy requests, contact <a href="mailto:support@techfort.in">support@techfort.in</a>.</p>
      `,
    },
    terms: {
      title: 'Terms & Conditions — www.techfort.in',
      html: `
        <p>By purchasing <em>Automate Your Small Business with AI</em> from <strong>www.techfort.in</strong>, you receive a single-business license for personal or internal business use.</p>
        <h4>Educational Disclaimer</h4>
        <p>This ebook is educational and does not guarantee any income or business result. It is not financial, tax, or legal advice. AI tools and n8n are third-party products whose features and pricing may change.</p>
      `,
    },
    refund: {
      title: 'Refund Policy — www.techfort.in',
      html: `
        <p>Because <em>Automate Your Small Business with AI</em> and its prompt packs, templates, and checklists are digital products with instant access upon payment, all digital purchases are final and non-refundable.</p>
        <h4>Access Support</h4>
        <p>If you experience any technical difficulty downloading or opening your files, email <a href="mailto:support@techfort.in">support@techfort.in</a> with your order details and we will resolve access promptly.</p>
      `,
    },
  };

  function closeModal() {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }

  triggers.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-policy');
      const policy = policies[key];
      if (!policy) return;
      titleEl.textContent = policy.title;
      bodyEl.innerHTML = policy.html;
      modal.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeModal);

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) {
      closeModal();
    }
  });
}
