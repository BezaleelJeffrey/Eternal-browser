(function() {
  if (!window.location.hostname.includes('google.')) return;
  if (window.location.hostname.startsWith('accounts.')) return;

  const cleanTitle = () => {
    if (document.title.includes('Google')) {
      document.title = document.title.replace(/\s*-\s*Google Search/gi, ' — Eternal').replace(/^Google$/i, 'Eternal');
    }
  };

  const applyDark = () => {
    cleanTitle();
    if (document.getElementById('eternal-clean-dark')) return;
    const style = document.createElement('style');
    style.id = 'eternal-clean-dark';
    style.textContent = `
      html {
        filter: invert(0.92) hue-rotate(195deg) saturate(1.2) !important;
        background: #f8f0dc !important;
      }
      img, video, iframe, canvas, picture, [style*="background-image"] {
        filter: invert(1) hue-rotate(165deg) !important;
      }
      #logo, .logo, a#logo, img[alt="Google"], svg[aria-label="Google"], #SIvCob, #fbar, footer {
        display: none !important;
      }
    `;
    (document.head || document.documentElement).appendChild(style);
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', applyDark);
  } else {
    applyDark();
  }
  const t = document.querySelector('title');
  if (t) new MutationObserver(cleanTitle).observe(t, { childList: true });
})();
