(function() {
  if (window.location.hostname !== 'www.google.com') return;

  const isSearch = window.location.pathname.startsWith('/search');

  const scrub = () => {
    if (document.title.includes('Google')) {
      document.title = document.title
        .replace(/\s*-\s*Google Search/gi, ' — Eternal')
        .replace(/^Google$/i, 'Eternal');
    }

    // 1. Replace corner logo SVG in-place on search results (zero layout shift!)
    if (isSearch) {
      const logoLink = document.querySelector('a#logo, .logo a, header a[href*="webhp"]');
      if (logoLink && !logoLink.dataset.eternalBrand) {
        logoLink.dataset.eternalBrand = '1';
        logoLink.innerHTML = '<span style="font-weight:800;letter-spacing:4px;font-size:16px;background:linear-gradient(135deg,#fefce8,#fde047);-webkit-background-clip:text;-webkit-text-fill-color:transparent;display:inline-block;padding:4px 8px;">ETERNAL</span>';
      }
    } else {
      // 2. On bare homepage, hide top About/Store bar, bottom footer, and 4 quick-action chips
      document.querySelectorAll('a[href*="about.google"], a[href*="store.google"], a[href*="ads.google"], a[href*="howsearchworks"], a[href*="policies.google"]').forEach(a => {
        const row = a.closest('div');
        if (row && row.offsetHeight < 90) row.style.setProperty('display', 'none', 'important');
      });
    }
  };

  const injectCSS = () => {
    if (document.getElementById('eternal-reworked-skin')) return;
    const style = document.createElement('style');
    style.id = 'eternal-reworked-skin';
    style.textContent = `
      /* === 1. CORE PALETTE & GOOGLE THEME VARIABLES === */
      :root, html, body {
        --xhUGwc: #071024 !important;
        --COEmY: #fefce8 !important;
        --YLNNHc: #fef08a !important;
        --bbQxAb: #fefce8 !important;
        --IXoxUe: #93c5fd !important;
        --JKqx2: #fef08a !important;
        --mXZkqc: rgba(254, 240, 138, 0.22) !important;
        color-scheme: dark !important;
      }

      html, body, #main, #cnt, #rcnt, #center_col, #rhs, #appbar, #top_nav,
      .sfbg, .yg51vc, .minidiv, header, footer, #search, #botstuff, .L3eUgb {
        background: #071024 !important;
        background-color: #071024 !important;
        color: #fefce8 !important;
      }

      /* === 2. HIDE GOOGLE BRANDING, DOODLES, ADS & POPUPS === */
      img[alt="Google"], svg[aria-label="Google"], .k1zIA, .rSk4se, .jfN4p,
      #SIvCob, #gb, #fbar, #footcnt, footer, [id*="taw"], [id*="bottomads"],
      [aria-label="Ads"], [role="dialog"] {
        display: none !important;
      }

      /* === 3. SEARCH TYPING PILL (CLEAN, CENTERED, ZERO DOUBLE BORDERS) === */
      .RNNXgb {
        background: #0f2042 !important;
        background-color: #0f2042 !important;
        border: 1px solid rgba(254, 240, 138, 0.45) !important;
        border-radius: 24px !important;
        box-shadow: 0 4px 18px rgba(0, 0, 0, 0.35) !important;
      }
      .RNNXgb div, .SDkEP, .a4bIc, .iblpc {
        background: transparent !important;
        background-color: transparent !important;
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

      /* === 4. ALL BUTTONS, CHIPS & FILTER TABS (NO WHITE PILLS!) === */
      button, input[type="submit"], input[type="button"], [role="button"],
      g-raised-button, #hdtb-msb a, [role="navigation"] a, .nPDzT {
        background: #0f2042 !important;
        background-color: #0f2042 !important;
        color: #fefce8 !important;
        border: 1px solid rgba(254, 240, 138, 0.28) !important;
        border-radius: 18px !important;
        box-shadow: none !important;
        text-decoration: none !important;
      }
      button:hover, input[type="submit"]:hover, [role="button"]:hover,
      #hdtb-msb a:hover, [role="navigation"] a:hover, [aria-selected="true"] {
        background: #183063 !important;
        background-color: #183063 !important;
        border-color: #fef08a !important;
        color: #fef08a !important;
      }
      button *, [role="button"] *, g-raised-button * {
        background: transparent !important;
        color: inherit !important;
      }

      /* === 5. HOMEPAGE SPECIFIC CLEANUP === */
      ${!isSearch ? `
        .FPdoLc, .lJ9FBc, center, [jsname="VlcLAe"] { display: none !important; }
        form[role="search"] {
          display: flex !important;
          flex-direction: column !important;
          align-items: center !important;
          margin-top: 18vh !important;
        }
        form[role="search"]::before {
          content: "ETERNAL";
          font-weight: 800;
          letter-spacing: 8px;
          font-size: 40px;
          background: linear-gradient(135deg, #fefce8, #fde047);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          margin-bottom: 24px;
        }
        .RNNXgb { width: 90% !important; max-width: 584px !important; padding: 4px 14px !important; }
      ` : `
        #hdtb-msb, [role="navigation"] [role="list"], .IUOThf {
          background: #071024 !important;
          border-bottom: 1px solid rgba(254, 240, 138, 0.14) !important;
        }
      `}

      /* === 6. SEARCH RESULT CARDS, KNOWLEDGE PANELS & FULL AI OVERVIEW === */
      .g, .MjjYud, .hlcw0c, .ULSxyf, .kp-blk, .osrp-blk, [data-attrid],
      [jsname="N760b"], .related-question-pair,
      [data-testid*="ai"], [data-testid*="assist"], [class*="ai-overview"] {
        background: #0b1730 !important;
        background-color: #0b1730 !important;
        border: 1px solid rgba(254, 240, 138, 0.16) !important;
        border-radius: 14px !important;
        padding: 12px 16px !important;
        margin-bottom: 12px !important;
      }
      .ULSxyf *, .kp-blk *, [data-attrid] *, [data-testid*="ai"] *, [data-testid*="assist"] * {
        background-color: transparent !important;
      }

      /* === 7. BRIGHT WHITISH-YELLOW TYPOGRAPHY === */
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
      a:hover h3, a:hover .LC20lb {
        text-decoration: underline !important;
      }
    `;
    (document.head || document.documentElement).appendChild(style);
    scrub();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', injectCSS);
  } else {
    injectCSS();
  }
  window.addEventListener('load', scrub);
  setTimeout(scrub, 500);
})();
