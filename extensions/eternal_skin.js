(function() {
  if (window.location.hostname !== 'www.google.com') return;
  const cleanTitle = () => {
    if (document.title.includes('Google')) {
      document.title = document.title.replace(/\s*-\s*Google Search/gi, ' — Eternal').replace(/^Google$/i, 'Eternal');
    }
  };
  cleanTitle();
  const titleEl = document.querySelector('title');
  if (titleEl) new MutationObserver(cleanTitle).observe(titleEl, { childList: true });
})();
