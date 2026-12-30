(function() {
  // Apply skin to www.google.com (homepage + search), while leaving https://google.com untouched
  if (window.location.hostname !== 'www.google.com') return;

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
        .sfbg, .yg51vc, .minidiv, header, footer, #search, #botstuff, .o3j99 {
          background: #071024 !important;
          background-color: #071024 !important;
          color: #fefce8 !important;
        }
        /* Hide Google Logos, Doodles, Promo Popups & Footer */
        #logo, .logo, a#logo, img[alt="Google"], svg[aria-label="Google"],
        .k1zIA, .rSk4se, .jfN4p, #SIvCob, #gb, #fbar, #footcnt, footer,
        [id*="taw"], [id*="bottomads"], [aria-label="Ads"], [role="dialog"] {
          display: none !important;
        }
        /* ETERNAL Brand Header */
        form[role="search"] {
          display: flex !important;
          flex-direction: column !important;
          align-items: center !important;
          width: 100% !important;
        }
        form[role="search"]::before {
          content: "ETERNAL";
          display: block;
          font-weight: 800;
          letter-spacing: 8px;
          font-size: 28px;
          background: linear-gradient(135deg, #fefce8, #fde047);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          margin-bottom: 18px;
          text-align: center;
        }
        /* Search Input Pill */
        .RNNXgb {
          background: #0f2042 !important;
          border: 1px solid rgba(254, 240, 138, 0.45) !important;
          border-radius: 24px !important;
          box-shadow: none !important;
          padding: 4px 14px !important;
          width: 100% !important;
          max-width: 584px !important;
        }
        .RNNXgb div, .SDkEP, .a4bIc {
          background: transparent !important;
          border: none !important;
          box-shadow: none !important;
        }
        textarea[name="q"], input[name="q"], .gLFyf {
          background: transparent !important;
          color: #fefce8 !important;
          caret-color: #fef08a !important;
          font-size: 15px !important;
        }
        .RNNXgb svg, .RNNXgb path {
          fill: #fef08a !important;
          color: #fef08a !important;
        }
        /* Force ALL Buttons, Chips & Filter Tabs to Dark Blue with Bright Text */
        button, input[type="submit"], input[type="button"], [role="button"],
        g-raised-button, #hdtb-msb a, [role="navigation"] a, .nPDzT {
          background: #0f2042 !important;
          background-color: #0f2042 !important;
          color: #fefce8 !important;
          border: 1px solid rgba(254, 240, 138, 0.25) !important;
          border-radius: 16px !important;
        }
        button:hover, [role="button"]:hover, [role="navigation"] a:hover, [aria-selected="true"] {
          background: #183063 !important;
          border-color: #fef08a !important;
          color: #fef08a !important;
        }
        /* Result Cards & AI Overview */
        .g, .MjjYud, .hlcw0c, .ULSxyf, .kp-blk, .osrp-blk, [data-attrid],
        [jsname="N760b"], .related-question-pair {
          background: #0b1730 !important;
          border: 1px solid rgba(254, 240, 138, 0.14) !important;
          border-radius: 14px !important;
          padding: 12px 16px !important;
          margin-bottom: 12px !important;
        }
        h1, h2, h3, h3 span, a h3, .LC20lb, strong, b {
          color: #fef08a !important;
          font-weight: 700 !important;
        }
        p, span, div, li, em, .VwiC3b, .yXK7lf {
          color: #fefce8 !important;
        }
        cite, a, a span {
          color: #93c5fd !important;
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
  const titleEl = document.querySelector('title');
  if (titleEl) {
    new MutationObserver(cleanTitle).observe(titleEl, { childList: true });
  }
})();
