(function() {
  if (!window.location.hostname.includes('google.')) return;

  const cleanTitle = () => {
    if (document.title.includes('Google')) {
      document.title = document.title.replace(/\s*-\s*Google Search/gi, ' — Eternal').replace(/^Google$/i, 'Eternal');
    }
  };

  const applySkin = () => {
    cleanTitle();
    if (!document.getElementById('eternal-custom-skin')) {
      const skin = document.createElement('style');
      skin.id = 'eternal-custom-skin';
      skin.textContent = `
        :root, html, body {
          --xhUGwc: #071024 !important;
          --COEmY: #fefce8 !important;
          --YLNNHc: #fef08a !important;
          --bbQxAb: #fefce8 !important;
          --IXoxUe: #93c5fd !important;
          --JKqx2: #fef08a !important;
          --mXZkqc: rgba(254, 240, 138, 0.2) !important;
        }
        html, body, #main, #cnt, #rcnt, #center_col, #rhs, #appbar, #top_nav,
        .sfbg, .yg51vc, .minidiv, header, footer, #search, #botstuff {
          background: #071024 !important;
          background-color: #071024 !important;
          color: #fefce8 !important;
        }
        /* Hide Google Logos, Doodles, Promo Popups & Footer */
        #logo, .logo, a[title="Go to Google Home"], img[alt="Google"],
        svg[aria-label="Google"], .k1zIA, .rSk4se, #gb, #fbar, #footcnt,
        [id*="taw"], [id*="bottomads"], [aria-label="Ads"], [role="dialog"] {
          display: none !important;
        }
        /* ETERNAL Brand Header */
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
        /* Search Input Pill */
        .RNNXgb, .SDkEP, form[role="search"] > div > div {
          background: #0f2042 !important;
          background-color: #0f2042 !important;
          border: 1px solid rgba(254, 240, 138, 0.4) !important;
          border-radius: 24px !important;
          box-shadow: none !important;
        }
        textarea[name="q"], input[name="q"], .gLFyf {
          background: transparent !important;
          color: #fefce8 !important;
          caret-color: #fef08a !important;
        }
        /* Result Cards, People Also Ask, Knowledge Panels & AI Overview */
        .g, .MjjYud, .hlcw0c, .ULSxyf, .kp-blk, .osrp-blk, [data-attrid],
        [jsname="N760b"], [data-hveid] > div[class*="card"], .related-question-pair {
          background: #0b1730 !important;
          background-color: #0b1730 !important;
          border: 1px solid rgba(254, 240, 138, 0.14) !important;
          border-radius: 14px !important;
          padding: 12px 16px !important;
          margin-bottom: 12px !important;
        }
        /* All Headings & Result Titles in Bright Warm Yellow */
        h1, h2, h3, h3 span, a h3, .LC20lb, strong, b {
          color: #fef08a !important;
          font-weight: 700 !important;
        }
        /* Body Text & Snippets in Bright Whitish-Yellow */
        p, span, div, li, em, .VwiC3b, .yXK7lf {
          color: #fefce8 !important;
        }
        /* Links & URLs */
        cite, a, a span {
          color: #93c5fd !important;
        }
        a:hover h3, a:hover .LC20lb {
          text-decoration: underline !important;
        }
      `;
      (document.head || document.documentElement).appendChild(skin);
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', applySkin);
  } else {
    applySkin();
  }
  // Keep tab title clean when Google updates it dynamically
  const titleEl = document.querySelector('title');
  if (titleEl) {
    new MutationObserver(cleanTitle).observe(titleEl, { childList: true });
  }
})();
