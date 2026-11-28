/* ==========================================================================
   TECHFORT.AI | INTERACTIVE FUNNEL SCRIPTS (FIQRTAALIM STYLE)
   1. Interactive Self-Audit Checklist (.checkList toggle)
   2. Live ₹10 Lakhs/Month Revenue & Time Saved Simulator
   3. 15-Minute Priority Audit Slot Countdown Timer
   4. FAQ Accordion (.boxFAQ)
   5. Embedded 30-Min Audit Call Reservation Form
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // ---------------------------------------------------------------------------
  // 1. Interactive Checklist Cards (.checkList)
  // ---------------------------------------------------------------------------
  const checkItems = document.querySelectorAll('.checkList');
  checkItems.forEach((item) => {
    const toggleCheck = () => {
      const isChecked = item.classList.toggle('checked');
      item.setAttribute('aria-checked', isChecked ? 'true' : 'false');
    };

    item.addEventListener('click', toggleCheck);
    item.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleCheck();
      }
    });
  });

  // ---------------------------------------------------------------------------
  // 2. Live ₹10 Lakhs/Month Revenue & Time ROI Simulator (100% INR)
  // ---------------------------------------------------------------------------
  const leadsSlider = document.getElementById('leadsSlider');
  const ticketSlider = document.getElementById('ticketSlider');
  const hoursSlider = document.getElementById('hoursSlider');

  const leadsValDisplay = document.getElementById('leadsValDisplay');
  const ticketValDisplay = document.getElementById('ticketValDisplay');
  const hoursValDisplay = document.getElementById('hoursValDisplay');

  const calcProjectedRev = document.getElementById('calcProjectedRev');
  const calcExtraClients = document.getElementById('calcExtraClients');
  const calcSavedHours = document.getElementById('calcSavedHours');

  function updateRoiSimulator() {
    if (!leadsSlider || !ticketSlider || !hoursSlider) return;

    const leads = parseInt(leadsSlider.value, 10) || 150;
    const ticketInr = parseInt(ticketSlider.value, 10) || 35000;
    const hoursWk = parseInt(hoursSlider.value, 10) || 22;

    leadsValDisplay.textContent = `${leads} leads/mo`;
    ticketValDisplay.textContent = `₹${ticketInr.toLocaleString('en-IN')}`;
    hoursValDisplay.textContent = `${hoursWk} hrs/wk`;

    const extraClients = Math.max(2, Math.round(leads * 0.075));
    const totalProjectedClients = Math.max(4, Math.round(leads * 0.18));
    const projectedInr = totalProjectedClients * ticketInr;
    const projectedLakhs = (projectedInr / 100000).toFixed(2);
    const savedHoursMo = Math.round(hoursWk * 4.3 * 0.8);

    calcProjectedRev.innerHTML = `${projectedLakhs} Lakhs/mo <span>(₹${projectedInr.toLocaleString('en-IN')}/mo)</span>`;
    calcExtraClients.textContent = `+${extraClients} extra customers/mo`;
    calcSavedHours.textContent = `${savedHoursMo} hrs/mo saved`;
  }

  [leadsSlider, ticketSlider, hoursSlider].forEach((slider) => {
    if (slider) slider.addEventListener('input', updateRoiSimulator);
  });
  updateRoiSimulator();

  // ---------------------------------------------------------------------------
  // 3. Countdown Timer (14 Min : 59 Sec loop)
  // ---------------------------------------------------------------------------
  const cdMin = document.getElementById('cdMin');
  const cdSec = document.getElementById('cdSec');
  let remainingSeconds = 14 * 60 + 59;

  if (cdMin && cdSec) {
    setInterval(() => {
      remainingSeconds = remainingSeconds > 0 ? remainingSeconds - 1 : 14 * 60 + 59;
      const mins = Math.floor(remainingSeconds / 60);
      const secs = remainingSeconds % 60;
      cdMin.textContent = String(mins).padStart(2, '0');
      cdSec.textContent = String(secs).padStart(2, '0');
    }, 1000);
  }

  // ---------------------------------------------------------------------------
  // 4. FAQ Accordion (.boxFAQ)
  // ---------------------------------------------------------------------------
  const faqBoxes = document.querySelectorAll('.boxFAQ');
  faqBoxes.forEach((box) => {
    const btn = box.querySelector('.faq-tab-btn');
    const panel = box.querySelector('.faq-panel');
    const icon = box.querySelector('.faq-icon');

    if (!btn || !panel) return;

    btn.addEventListener('click', () => {
      const isActive = box.classList.contains('active');
      if (isActive) {
        box.classList.remove('active');
        btn.setAttribute('aria-expanded', 'false');
        panel.setAttribute('hidden', '');
        if (icon) icon.textContent = '+';
      } else {
        box.classList.add('active');
        btn.setAttribute('aria-expanded', 'true');
        panel.removeAttribute('hidden');
        if (icon) icon.textContent = '−';
      }
    });
  });

  // ---------------------------------------------------------------------------
  // 5. Embedded 30-Minute Audit Call Booking Form
  // ---------------------------------------------------------------------------
  const auditBookingForm = document.getElementById('auditBookingForm');
  const bookingError = document.getElementById('bookingError');
  const bookingSuccessBox = document.getElementById('bookingSuccessBox');
  const bookingSummaryDetails = document.getElementById('bookingSummaryDetails');
  const editBookingBtn = document.getElementById('editBookingBtn');

  function escapeHtml(str) {
    return str.replace(/[&<>"']/g, (m) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#039;'
    }[m]));
  }

  if (auditBookingForm) {
    auditBookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const fullName = document.getElementById('fullName').value.trim();
      const whatsappPhone = document.getElementById('whatsappPhone').value.trim();
      const businessName = document.getElementById('businessName').value.trim();
      const preferredSlot = document.getElementById('preferredSlot').value;

      if (!fullName || !whatsappPhone || !businessName) {
        bookingError.removeAttribute('hidden');
        return;
      }

      bookingError.setAttribute('hidden', '');
      auditBookingForm.setAttribute('hidden', '');
      bookingSuccessBox.removeAttribute('hidden');

      bookingSummaryDetails.innerHTML = `
        <div><strong>Founder Name:</strong> ${escapeHtml(fullName)}</div>
        <div><strong>Business:</strong> ${escapeHtml(businessName)}</div>
        <div><strong>WhatsApp Number:</strong> ${escapeHtml(whatsappPhone)}</div>
        <div><strong>Reserved 30-Min Slot:</strong> ${escapeHtml(preferredSlot)}</div>
        <div style="margin-top:8px;color:#EA580C;font-weight:800;">✓ 30 minutes · No obligation · Custom plan included</div>
      `;
    });
  }

  if (editBookingBtn) {
    editBookingBtn.addEventListener('click', () => {
      bookingSuccessBox.setAttribute('hidden', '');
      auditBookingForm.removeAttribute('hidden');
    });
  }
});
