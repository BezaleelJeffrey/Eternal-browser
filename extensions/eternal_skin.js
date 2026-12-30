(function() {
  const host = window.location.hostname;
  if (!host.includes('google.') && !host.includes('duckduckgo.com')) return;

  const applySkin = () => {
    document.title = document.title.replace(/ - Google Search/gi, " — Eternal");
    const old = document.getElementById('eternal-custom-skin');
    if (old) old.remove();

    const skin = document.createElement('style');
    skin.id = 'eternal-custom-skin';
    skin.textContent = `
      html, body, #main, #cnt, #rcnt, #center_col, #appbar, .sfbg, header, footer {
        background: #071024 !important;
        background-color: #071024 !important;
        color: #fefce8 !important;
      }
      /* Hide Google Logos, Doodles, Promo Banners & Footer */
      #logo, .logo, a[title="Go to Google Home"], img[alt="Google"],
      #gb, .gb_Pa, #fbar, #footcnt, [data-hveid] > div[role="dialog"],
      [id*="taw"], [id*="bottomads"], [aria-label="Ads"] {
        display: none !important;
      }
      /* Add ETERNAL Brand Label Next to Search Bar */
      form[role="search"]::before {
        content: "ETERNAL";
        display: inline-block;
        font-weight: 800;
        letter-spacing: 5px;
        font-size: 16px;
        background: linear-gradient(135deg, #fefce8, #fde047);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        margin-right: 16px;
        align-self: center;
      }
      /* Search Typing Box */
      .RNNXgb, form[role="search"] > div > div {
        background: #0f2042 !important;
        background-color: #0f2042 !important;
        border: 1px solid rgba(254, 240, 138, 0.4) !important;
        border-radius: 24px !important;
        box-shadow: none !important;
      }
      textarea[name="q"], input[name="q"] {
        background: transparent !important;
        color: #fefce8 !important;
        caret-color: #fef08a !important;
      }
      /* Search Result Cards & AI Overview */
      .g, .MjjYud, [data-attrid], [data-hveid] .ULSxyf, .kp-blk {
        background: #0b1730 !important;
        border: 1px solid rgba(254, 240, 138, 0.14) !important;
        border-radius: 14px !important;
        padding: 14px 18px !important;
        margin-bottom: 12px !important;
      }
      h1, h2, h3, a h3, strong, b {
        color: #fef08a !important;
        font-weight: 700 !important;
      }
      p, span, div, li, em {
        color: #fefce8 !important;
      }
      cite, a {
        color: #93c5fd !important;
      }
    `;
    (document.head || document.documentElement).appendChild(skin);
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', applySkin);
  } else {
    applySkin();
  }
})();
