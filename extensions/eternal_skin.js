(function() {
  if (!window.location.hostname.includes('google.')) return;

  const cleanDOM = () => {
    if (document.title.includes('Google')) {
      document.title = document.title.replace(/\s*-\s*Google Search/gi, ' — Eternal').replace(/^Google$/i, 'Eternal');
    }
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
        .sfbg, .yg51vc, .minidiv, header, footer, #search, #botstuff, .sBbKle, .o3j99 {
          background: #071024 !important;
          background-color: #071024 !important;
          color: #fefce8 !important;
        }
        /* Hide ALL Google Logos, Top Links (About/Store), Language Bar & Footer */
        #logo, .logo, a#logo, img[alt="Google"], svg[aria-label="Google"],
        .k1zIA, .rSk4se, .jfN4p, .o3j99.LLD4me, .o3j99.n1xJcf, .o3j99.qarstb,
        .o3j99.c93Gbe, #SIvCob, #gb, #fbar, #footcnt, footer,
        [id*="taw"], [id*="bottomads"], [aria-label="Ads"], [role="dialog"] {
          display: none !important;
        }
        /* Center ETERNAL Logo Cleanly Above the Search Bar */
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
          font-size: 36px;
          background: linear-gradient(135deg, #fefce8, #fde047);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          margin-bottom: 24px;
          text-align: center;
        }
        /* Clean Centered Search Pill */
        .RNNXgb {
          background: #0f2042 !important;
          border: 1px solid rgba(254, 240, 138, 0.45) !important;
          border-radius: 26px !important;
          box-shadow: 0 6px 24px rgba(0, 0, 0, 0.35) !important;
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
        /* Fix White Pill Buttons Under Search Bar (Google Search / I'm Feeling Lucky) */
        .FPdoLc, .lJ9FBc, center {
          display: flex !important;
          justify-content: center !important;
          gap: 12px !important;
          margin-top: 16px !important;
        }
        .FPdoLc input[type="submit"], .lJ9FBc input[type="submit"],
        input[name="btnK"], input[name="btnI"], button[type="submit"] {
          background: #0f2042 !important;
          background-color: #0f2042 !important;
          color: #fefce8 !important;
          border: 1px solid rgba(254, 240, 138, 0.3) !important;
          border-radius: 20px !important;
          padding: 8px 20px !important;
          font-size: 13px !important;
          font-weight: 600 !important;
          cursor: pointer !important;
          box-shadow: none !important;
        }
        .FPdoLc input[type="submit"]:hover, .lJ9FBc input[type="submit"]:hover,
        input[name="btnK"]:hover, input[name="btnI"]:hover {
          background: #183063 !important;
          border-color: #fef08a !important;
          color: #fef08a !important;
        }
        /* Filter Tabs on Search Results Page (All, Images, Videos, News) */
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
