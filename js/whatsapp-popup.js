/* ==========================================================================
   India MedConnect — WhatsApp & Call Journey Poster Popup (js/whatsapp-popup.js)
   Schedule:
     - First popup: triggered once user scrolls >= 25% of the page
     - Repeat interval: every 45 seconds (45000ms) after closing
     - Stops repeating once user clicks WhatsApp or Call
   ========================================================================== */
(() => {
  const WA_NUMBER = '917012971711';
  const TEL_NUMBER = '+917012971711';
  const SCROLL_THRESHOLD = 0.25;
  const REPEAT_DELAY_MS = 45000;

  let hasTriggeredFirst = false;
  let engaged = false;
  let timerId = null;

  function buildMarkup() {
    if (document.getElementById('imc-wa-poster')) {
      return document.getElementById('imc-wa-poster');
    }

    const wrapper = document.createElement('div');
    wrapper.id = 'imc-wa-poster';
    wrapper.setAttribute('role', 'dialog');
    wrapper.setAttribute('aria-modal', 'true');
    wrapper.setAttribute('aria-labelledby', 'imc-wa-poster-title');

    wrapper.innerHTML = `
      <div class="imc-wa-card">
        <button type="button" class="imc-wa-close" aria-label="Close enquiry popup">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        <div class="imc-wa-poster-side">
          <div class="imc-wa-brand">
            <img src="images/india_medconnect_logo.png" alt="India MedConnect Logo">
            <span>India MedConnect</span>
          </div>
          <div class="imc-wa-poster-copy">
            <h3>Plan Your Healing Journey in Kerala, India</h3>
            <p>Complimentary medical visa, airport pickup &amp; hospital coordination with 24/7 care support.</p>
          </div>
          <ul class="imc-wa-perks">
            <li>Free Cost Estimate</li>
            <li>Visa &amp; Airport Help</li>
            <li>24/7 Care Desk</li>
          </ul>
        </div>

        <div class="imc-wa-body">
          <span class="imc-wa-kicker">Free Travel &amp; Care Consultation</span>
          <h4 id="imc-wa-poster-title" class="imc-wa-title">Get Your Free Treatment &amp; Travel Plan</h4>
          <p class="imc-wa-sub">Pick a topic or send a quick message to connect directly with our care coordinator.</p>

          <div class="imc-wa-chips" role="group" aria-label="Quick enquiry topics">
            <button type="button" class="imc-wa-chip is-active" data-topic="Allopathy Hospital Treatment">Allopathy Care</button>
            <button type="button" class="imc-wa-chip" data-topic="Ayurveda & Panchakarma">Ayurveda &amp; Yoga</button>
            <button type="button" class="imc-wa-chip" data-topic="Free Cost Estimate & Visa Help">Cost &amp; Visa</button>
          </div>

          <textarea id="imc-wa-note" class="imc-wa-note" rows="2"
            placeholder="Optional: Share your treatment need or preferred travel month..."></textarea>

          <div class="imc-wa-actions">
            <a id="imc-wa-send-btn" class="imc-wa-send" href="https://wa.me/${WA_NUMBER}" target="_blank" rel="noopener noreferrer">
              <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2ZM12.05 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.15 12.04 20.15C10.56 20.15 9.11 19.76 7.85 19L7.55 18.83L4.43 19.65L5.26 16.61L5.06 16.29C4.24 14.99 3.81 13.47 3.81 11.91C3.81 7.37 7.5 3.67 12.05 3.67ZM8.53 7.33C8.37 7.33 8.1 7.39 7.87 7.64C7.65 7.89 7 8.5 7 9.71C7 10.93 7.89 12.1 8 12.27C8.14 12.44 9.76 14.94 12.25 16C12.84 16.27 13.3 16.42 13.66 16.53C14.25 16.72 14.79 16.69 15.22 16.63C15.7 16.56 16.68 16.03 16.89 15.45C17.1 14.87 17.1 14.38 17.04 14.27C16.97 14.17 16.81 14.11 16.56 14C16.31 13.86 15.09 13.26 14.87 13.18C14.64 13.1 14.48 13.06 14.31 13.3C14.15 13.55 13.67 14.11 13.53 14.27C13.38 14.44 13.24 14.46 13 14.34C12.74 14.21 11.94 13.95 11 13.11C10.26 12.45 9.77 11.64 9.62 11.39C9.48 11.15 9.61 11.01 9.73 10.89C9.84 10.78 9.97 10.6 10.1 10.45C10.23 10.31 10.27 10.2 10.35 10.04C10.43 9.87 10.39 9.73 10.33 9.61C10.27 9.5 9.77 8.26 9.56 7.77C9.36 7.29 9.16 7.35 9 7.34C8.86 7.34 8.7 7.33 8.53 7.33Z"/>
              </svg>
              Send WhatsApp Enquiry
            </a>
            <p class="imc-wa-helpline">Direct Helpline: +91 70129 71711</p>
            <button type="button" class="imc-wa-later">Maybe Later</button>
          </div>
        </div>
      </div>
    `;

    document.body.appendChild(wrapper);
    return wrapper;
  }

  function initWhatsAppPopup() {
    const popup = buildMarkup();
    const closeBtn = popup.querySelector('.imc-wa-close');
    const laterBtn = popup.querySelector('.imc-wa-later');
    const sendBtn = document.getElementById('imc-wa-send-btn');
    const noteInput = document.getElementById('imc-wa-note');
    const chips = [...popup.querySelectorAll('.imc-wa-chip')];
    let selectedTopic = 'Allopathy Hospital Treatment';

    const updateWaLink = () => {
      const note = noteInput ? noteInput.value.trim() : '';
      const msg = note
        ? `Hello India MedConnect, I would like a Free Travel & Care Consultation (${selectedTopic}).\nNote: ${note}`
        : `Hello India MedConnect, I would like a Free Travel & Care Consultation (${selectedTopic}).`;
      if (sendBtn) {
        sendBtn.href = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;
      }
    };

    const scheduleRepeat = (delayMs = REPEAT_DELAY_MS) => {
      if (engaged) return;
      if (timerId) clearTimeout(timerId);
      timerId = setTimeout(openPopup, delayMs);
    };

    const openPopup = () => {
      if (engaged) return;
      const consultModal = document.getElementById('consultation-modal');
      if (consultModal && consultModal.classList.contains('open')) {
        scheduleRepeat(15000);
        return;
      }
      updateWaLink();
      popup.classList.add('is-open');
    };

    const closePopup = () => {
      popup.classList.remove('is-open');
      scheduleRepeat(REPEAT_DELAY_MS);
    };

    const checkScrollTrigger = () => {
      if (hasTriggeredFirst || engaged) return;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      if (window.scrollY / maxScroll >= SCROLL_THRESHOLD) {
        hasTriggeredFirst = true;
        window.removeEventListener('scroll', checkScrollTrigger);
        openPopup();
      }
    };

    chips.forEach((chip) => {
      chip.addEventListener('click', () => {
        chips.forEach((c) => c.classList.remove('is-active'));
        chip.classList.add('is-active');
        selectedTopic = chip.getAttribute('data-topic') || 'Medical Journey';
        updateWaLink();
      });
    });

    if (noteInput) {
      noteInput.addEventListener('input', updateWaLink);
    }

    if (closeBtn) closeBtn.addEventListener('click', closePopup);
    if (laterBtn) laterBtn.addEventListener('click', closePopup);

    popup.addEventListener('click', (e) => {
      if (e.target === popup) closePopup();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && popup.classList.contains('is-open')) {
        closePopup();
      }
    });

    const markEngaged = () => {
      engaged = true;
      if (timerId) clearTimeout(timerId);
      popup.classList.remove('is-open');
    };

    if (sendBtn) sendBtn.addEventListener('click', markEngaged);

    updateWaLink();
    if (document.body.hasAttribute('data-wa-popup-preview')) {
      popup.classList.add('is-open');
    } else {
      window.addEventListener('scroll', checkScrollTrigger, { passive: true });
      checkScrollTrigger();
    }

    window.ImcWhatsAppPopup = {
      open: () => { popup.classList.add('is-open'); },
      close: closePopup
    };
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initWhatsAppPopup);
  } else {
    initWhatsAppPopup();
  }
})();
