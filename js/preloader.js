/* ==========================================================================
   India MedConnect — Reusable Preloader Component (js/preloader.js)
   Usage on any page:
     1) <link rel="stylesheet" href="css/preloader.css"> in <head>
     2) <script src="js/preloader.js"></script> right after <body>
   Optional attributes on the <script> tag:
     data-min-display="1200"  (minimum display time in ms, default 1200)
     data-max-wait="4500"     (safety timeout in ms, default 4500)
     data-note="Loading..."   (custom status text)
   ========================================================================== */
(() => {
  const scriptEl = document.currentScript;
  const minDisplayMs = Number(scriptEl?.dataset.minDisplay ?? 1200);
  const maxWaitMs = Number(scriptEl?.dataset.maxWait ?? 4500);
  const noteText = scriptEl?.dataset.note || 'Preparing your care experience\u2026';

  const LOADER_ID = 'imc-loader';
  const startTime = Date.now();
  let hidden = false;
  let hideTimer = null;

  function ensureLoaderElement() {
    let loader = document.getElementById(LOADER_ID);
    if (loader) return loader;

    loader = document.createElement('div');
    loader.id = LOADER_ID;
    loader.setAttribute('role', 'status');
    loader.setAttribute('aria-live', 'polite');
    loader.setAttribute('aria-label', 'Loading India MedConnect');
    loader.innerHTML = `
      <div class="imc-loader-card">
        <div class="imc-emblem-wrap" aria-hidden="true">
          <div class="imc-ring-outer"></div>
          <div class="imc-ring-pulse"></div>
          <div class="imc-core-icon">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12 5v14M5 12h14"/>
            </svg>
          </div>
        </div>
        <div class="imc-brand-title">India <span>MedConnect</span></div>
        <div class="imc-brand-sub">Medical Tourism Coordination</div>
        <div class="imc-ecg-wrap" aria-hidden="true">
          <svg viewBox="0 0 220 40" width="180" height="36">
            <path class="imc-ecg-path" d="M0 22 L52 22 L66 22 L76 8 L88 34 L100 4 L112 28 L122 22 L152 22 L166 15 L178 22 L220 22"/>
          </svg>
        </div>
        <div class="imc-progress-track" aria-hidden="true">
          <div class="imc-progress-bar"></div>
        </div>
        <p class="imc-loading-note"></p>
      </div>
    `;

    const noteEl = loader.querySelector('.imc-loading-note');
    if (noteEl) noteEl.textContent = noteText;

    (document.body || document.documentElement).prepend(loader);
    return loader;
  }

  function hideLoader() {
    if (hidden) return;
    hidden = true;
    if (hideTimer) clearTimeout(hideTimer);

    const loader = document.getElementById(LOADER_ID);
    if (!loader) return;

    const elapsed = Date.now() - startTime;
    const remaining = Math.max(0, minDisplayMs - elapsed);
    hideTimer = setTimeout(() => {
      loader.classList.add('is-hidden');
    }, remaining);
  }

  function showLoader() {
    hidden = false;
    if (hideTimer) clearTimeout(hideTimer);
    const loader = ensureLoaderElement();
    loader.classList.remove('is-hidden');
  }

  ensureLoaderElement();

  if (document.readyState === 'complete') {
    hideLoader();
  } else {
    window.addEventListener('load', hideLoader, { once: true });
    setTimeout(hideLoader, maxWaitMs);
  }

  window.ImcPreloader = {
    show: showLoader,
    hide: hideLoader
  };
})();
