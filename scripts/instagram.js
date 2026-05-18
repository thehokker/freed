export const instagramScript = (settings) => `
  (function() {

    // Create a style element but don't append it immediately. We'll append
    // only when we detect the page is in a state where hiding feeds/banners
    // is safe (i.e. not the login form).
    const STYLE_ID = 'freed-hide-style';
    const style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = \`
      ${!settings.showFeed ? `
        /* target feed inside main to avoid hiding login/form markup */
        main article, main [role="feed"] {
          display: none !important;
        }
      ` : ''}

      ${!settings.showExplore ? `
        a[href="/explore/"] { display: none !important; }
      ` : ''}

      ${!settings.showReels ? `
        a[href="/reels/"] { display: none !important; }
      ` : ''}

      /* common promo banners by explicit names to avoid clobbering UI */
      [class*="AppBanner"],
      [id*="app-banner"],
      [class*="app-banner"] { display: none !important; }
    \`;

    // Helper to determine if a login form is present. If so, we must not
    // inject the feed-hiding CSS because it can accidentally hide the login
    // UI (Instagram reuses class names across views).
    const loginDetected = () => {
      // username/password inputs or login form action are good signals
      if (document.querySelector('input[name="username"], input[name="password"]')) return true;
      if (document.querySelector('form[action*="/accounts/login/"]')) return true;
      // also look for common login buttons
      const btn = Array.from(document.querySelectorAll('button')).find(b => {
        const t = (b.textContent || '').trim().toLowerCase();
        return t === 'iniciar sesión' || t === 'log in' || t === 'entrar' || t === 'acceder';
      });
      if (btn) return true;
      return false;
    };

    // Run periodically to toggle the style safely and remove app-prompts.
    const run = () => {
      try {
        const isLogin = loginDetected();
        const existing = document.getElementById(STYLE_ID);
        if (isLogin) {
          if (existing) existing.remove();
          // also remove the very-early style injected by the WebView to
          // ensure the login UI is fully visible
          const before = document.getElementById('freed-before-style');
          if (before) before.remove();
        } else {
          if (!existing) document.head.appendChild(style);
        }

        // Remove explicit "Use app / Open in app" prompts that can block
        // interaction. Be conservative about what we hide: only remove
        // elements whose text matches the prompt and appear to be app banners.
        document.querySelectorAll('a, button, div').forEach(el => {
          const text = (el.textContent || '').trim();
          if (!text) return;
          if (text === 'Usar app' || text === 'Use app' || text === 'Open in app' || text === 'Abrir en la app') {
            const maybeContainer = el.closest('[id*="app-banner"], [class*="app-banner"], [data-testid*="app"]');
            const container = maybeContainer || el;
            if (container && container.style) container.style.display = 'none';
          }
        });

        ${!settings.showSuggestions ? `
          document.querySelectorAll('[data-testid="suggested-users"]')
            .forEach(el => el.style.display = 'none');
        ` : ''}

        // Hide common loading/spinner indicators that may appear in the feed
        try {
          document.querySelectorAll('[aria-busy="true"], [role="status"]').forEach(el => el.style.display = 'none');
          document.querySelectorAll('[class*="spinner"], [class*="loading"]').forEach(el => el.style.display = 'none');
          // hide svg loaders inside the feed
          document.querySelectorAll('main svg, [data-testid="post-container"] svg').forEach(el => {
            if (el && el.style) el.style.display = 'none';
          });
        } catch (e) {}
      } catch (e) {
        // swallow errors from DOM probing
        console.error('Freed script error', e);
      }
    };

    run();
    setInterval(run, 1500);
    const observer = new MutationObserver(run);
    observer.observe(document.body, { childList: true, subtree: true });
  })();
`;
