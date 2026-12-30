(function() {
  if (!window.location.hostname.includes('google.')) return;

  const cleanDOM = () => {
    if (document.title.includes('Google')) {
      document.title = document.title.replace(/\s*-\s*Google Search/gi, ' — Eternal').replace(/^Google$/i, 'Eternal');
    }
    // Remove corner logo links & SVGs via JS without breaking the search box flex layout
    document.querySelectorAll('a#logo, .logo a, header a[href*="webhp"], header a[href*="/?"]').forEach(el => {
      el.style.setProperty('display', 'none', 'important');
    });
  };

  const applySkin = () => {
    cleanDOM();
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
        .sfbg, .yg51vc, .minidiv, header, footer, #search, #botstuff, .sBbKle {
          background: #071024 !important;
          background-color: #071024 !important;
          color: #fefce8 !important;
        }
        /* Hide Google Logos, Doodles, Promo Popups & Footer */
        #logo, .logo, a#logo, img[alt="Google"], svg[aria-label="Google"],
        .k1zIA, .rSk4se, .jfN4p, #gb, #fbar, #footcnt,
        [id*="taw"], [id*="bottomads"], [aria-label="Ads"], [role="dialog"] {
          display: none !important;
        }
        /* Keep Search Form Flex Alignment Intact */
        form[role="search"] {
          display: flex !important;
          align-items: center !important;
        }
        form[role="search"]::before {
          content: "ETERNAL";
          font-weight: 800;
          letter-spacing: 5px;
          font-size: 16px;
          background: linear-gradient(135deg, #fefce8, #fde047);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          margin-right: 18px;
          white-space: nowrap;
        }
        /* Clean Pill Typing Bar (Without Breaking Inner Buttons) */
        .RNNXgb {
          background: #0f2042 !important;
          border: 1px solid rgba(254, 240, 138, 0.45) !important;
          border-radius: 24px !important;
          box-shadow: none !important;
          padding: 2px 12px !important;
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
        /* Search Bar Icons (Clear X, Mic, Lens, Magnifying Glass) */
        .RNNXgb svg, .RNNXgb path {
          fill: #fef08a !important;
          color: #fef08a !important;
        }
        /* Filter Buttons Under Search Bar (All, Images, Videos, News, Tools) */
        #hdtb-msb, [role="navigation"] [role="list"], .IUOThf {
          background: #071024 !important;
          border-bottom: 1px solid rgba(254, 240, 138, 0.14) !important;
        }
        #hdtb-msb a, #hdtb-msb div[role="tab"], [role="navigation"] a,
        [role="navigation"] [role="button"], .hdtb-mitem a, .nPDzT {
          background: #0b1730 !important;
          color: #fefce8 !important;
          border: 1px solid rgba(254, 240, 138, 0.18) !important;
          border-radius: 16px !important;
          padding: 5px 12px !important;
          margin-right: 6px !important;
          text-decoration: none !important;
        }
        #hdtb-msb a:hover, [role="navigation"] a:hover,
        [aria-selected="true"], .hdtb-mitem.hdtb-msel {
          background: #132954 !important;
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
  window.addEventListener('load', cleanDOM);
})();
