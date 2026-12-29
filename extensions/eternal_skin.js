(function() {
  if (!window.location.hostname.includes('duckduckgo.com')) return;

  const applySkin = () => {
    document.title = document.title.replace(/at DuckDuckGo/gi, "— Eternal");
    const old = document.getElementById('eternal-custom-skin');
    if (old) old.remove();

    const skin = document.createElement('style');
    skin.id = 'eternal-custom-skin';
    skin.textContent = `
      :root, html, body {
        --theme-bg-page: #071024 !important;
        --theme-bg-card: #0b1730 !important;
        --theme-text-primary: #fefce8 !important;
        --sds-color-background-container-01: #0b1730 !important;
        --sds-color-background-container-02: #0f2042 !important;
        --sds-color-background-container-03: #132954 !important;
        --sds-color-text-01: #fefce8 !important;
        --sds-color-text-02: #fef08a !important;
      }
      html, body, .site-wrapper, #header_wrapper, .header-wrap, #react-layout, main, section, aside {
        background: #071024 !important;
        background-color: #071024 !important;
        color: #fefce8 !important;
      }
      .header-wrap {
        background: #0b1730 !important;
        border-bottom: 1px solid rgba(254, 240, 138, 0.14) !important;
      }
      .header__logo, .header__logo-wrap, [class*="logo_homepage"], [class*="header__logo"],
      a[title*="DuckDuckGo"], a[aria-label*="DuckDuckGo"], .badge-link, .js-badge-link,
      .header__button--menu, .js-side-menu-open, .nav-menu, .nav-menu--slideout,
      .footer, footer, [data-testid="footer"], [class*="promo"], [class*="Promo"],
      [class*="showcase"], [class*="Showcase"], [class*="atb-"], [class*="onboarding"],
      [id*="google_ads"], [class*="ad-banner"], [class*="sponsored"] {
        display: none !important;
      }
      .header__search-wrap::before, #search_form_homepage::before {
        content: "ETERNAL";
        display: inline-block;
        font-weight: 800;
        letter-spacing: 5px;
        font-size: 16px;
        background: linear-gradient(135deg, #fefce8, #fde047);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        margin-right: 18px;
        vertical-align: middle;
      }
      /* Search Typing Bar */
      #search_form, #search_form_homepage, .search--header, form[role="search"], form[role="search"] > div {
        background: #0f2042 !important;
        background-color: #0f2042 !important;
        border: 1px solid rgba(254, 240, 138, 0.4) !important;
        border-radius: 24px !important;
      }
      #search_form_input, #search_form_input_homepage, .search__input, input[type="text"], input[type="search"], textarea {
        background: #0f2042 !important;
        background-color: #0f2042 !important;
        color: #fefce8 !important;
        caret-color: #fef08a !important;
      }
      input::placeholder { color: rgba(254, 252, 232, 0.55) !important; }

      /* Full AI Overview / DuckAssist Area & ALL Nested Child Elements */
      [data-testid*="ai"], [data-testid*="ai"] *,
      [data-testid*="assist"], [data-testid*="assist"] *,
      [data-testid*="answer"], [data-testid*="answer"] *,
      [class*="DuckAssist"], [class*="DuckAssist"] *,
      [class*="duckassist"], [class*="duckassist"] *,
      [class*="ai-overview"], [class*="ai-overview"] *,
      [class*="AiOverview"], [class*="AiOverview"] *,
      .module, .module *, .zci, .zci *, .zci-wrap, .zci-wrap * {
        background-color: #0b1730 !important;
        color: #fefce8 !important;
        border-color: rgba(254, 240, 138, 0.22) !important;
      }
      [data-testid*="ai"], [data-testid*="assist"], [class*="DuckAssist"], [class*="duckassist"], .module, .zci {
        border: 1px solid rgba(254, 240, 138, 0.3) !important;
        border-radius: 14px !important;
        padding: 14px !important;
      }
      /* Source pills and buttons inside AI Overview */
      [data-testid*="ai"] a, [data-testid*="assist"] a, [class*="DuckAssist"] a, [class*="duckassist"] a {
        background-color: #132954 !important;
        color: #fef08a !important;
        border-radius: 8px !important;
      }
      /* Search Result Cards */
      .result, [data-testid="result"] {
        background: #0b1730 !important;
        border: 1px solid rgba(254, 240, 138, 0.12) !important;
        border-radius: 14px !important;
        padding: 15px 20px !important;
        margin-bottom: 12px !important;
      }
      .result:hover, [data-testid="result"]:hover {
        border-color: rgba(254, 240, 138, 0.45) !important;
        background: #0f2042 !important;
      }
      .result__a, [data-testid="result-title-a"], h1, h2, h3, h4, strong, b {
        color: #fef08a !important;
        font-weight: 700 !important;
      }
      .result__snippet, [data-testid="result-snippet"], p, li, span, div {
        color: #fefce8 !important;
      }
      .result__url, [data-testid="result-extras-url-link"], a {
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
