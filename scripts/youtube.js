export const youtubeScript = (settings) => `
  (function() {

    // 1. Cortina blanca inmediata
    const curtain = document.createElement('div');
    curtain.style.cssText = \`
      position: fixed;
      top: 0; left: 0;
      width: 100%; height: 100%;
      background: white;
      z-index: 999999;
      transition: opacity 0.3s ease;
    \`;
    document.body.appendChild(curtain);

    // 2. CSS permanente
    const style = document.createElement('style');
    style.textContent = \`
      ${!settings.showHomeFeed ? `
        ytm-rich-grid-renderer,
        ytm-rich-item-renderer,
        ytm-chip-cloud-renderer,
        .chip-cloud-renderer { display: none !important; }
      ` : ''}

      ${!settings.showShorts ? `
        ytm-reel-shelf-renderer,
        ytm-shorts-lockup-view-model,
        .shorts-lockup-view-model { display: none !important; }
        ytm-pivot-bar-item-renderer:nth-child(2) { display: none !important; }
      ` : ''}

      ${!settings.showComments ? `
        ytm-comment-section-renderer,
        ytm-comments-entry-point-header-renderer { display: none !important; }
      ` : ''}

      ${!settings.showSubscriptions ? `
        ytm-pivot-bar-item-renderer:nth-child(3) { display: none !important; }
      ` : ''}

      /* Siempre ocultar botón "Abrir app" */
      .yt-core-attributed-string--link-inherit-color,
      ytm-open-app-promo-renderer,
      [class*="open-app"] { display: none !important; }
      .mobile-topbar-header-sign-in-button { display: none !important; }
    \`;
    document.head.appendChild(style);

    // 3. JS de respaldo
    const run = () => {
      const isWatchPage = window.location.pathname.startsWith('/watch');

      // Ocultar botón "Abrir app" que aparece en header al ver video
      document.querySelectorAll(
        'ytm-open-app-promo-renderer, [data-open-app], button[aria-label*="app"]'
      ).forEach(el => el.style.display = 'none');

      // Buscar el botón "Abrir app" por texto
      document.querySelectorAll('button, a').forEach(el => {
        if (el.textContent.trim() === 'Abrir app' || 
            el.textContent.trim() === 'Open app') {
          el.style.display = 'none';
        }
      });

      ${!settings.showRecommended ? `
        if (isWatchPage) {
          // Ocultar todos los videos recomendados debajo del video
          document.querySelectorAll(
            'ytm-compact-video-renderer, ' +
            'ytm-video-with-context-renderer, ' +
            'ytm-item-section-renderer, ' +
            '[data-content-type="video"]'
          ).forEach(el => el.style.display = 'none');
        }
      ` : ''}

      ${!settings.showShorts ? `
        document.querySelectorAll('a[href*="/shorts/"]').forEach(el => {
          const container = el.closest('ytm-reel-shelf-renderer') ||
                           el.closest('[class*="reel"]');
          if (container) container.style.display = 'none';
        });
      ` : ''}
    };

    // 4. Levantar cortina
    let lifted = false;
    const liftCurtain = () => {
      if (lifted) return;
      lifted = true;
      curtain.style.opacity = '0';
      setTimeout(() => curtain.remove(), 350);
    };

    const checkReady = () => {
      run();
      const nav = document.querySelector('ytm-pivot-bar-renderer, header');
      if (nav) liftCurtain();
    };

    setInterval(checkReady, 500);
    setTimeout(liftCurtain, 5000);

    const observer = new MutationObserver(run);
    observer.observe(document.body, { childList: true, subtree: true });
  })();
`;