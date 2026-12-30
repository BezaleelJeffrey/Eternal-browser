import os, sys, glob, urllib.parse
from PyQt6.QtCore import QUrl
from PyQt6.QtGui import QShortcut, QKeySequence
from PyQt6.QtWidgets import QApplication, QMainWindow, QToolBar, QLineEdit, QTabWidget, QPushButton, QComboBox, QMenu, QMessageBox, QProgressBar, QVBoxLayout, QWidget
from PyQt6.QtWebEngineWidgets import QWebEngineView
from PyQt6.QtWebEngineCore import QWebEngineProfile, QWebEnginePage, QWebEngineSettings, QWebEngineScript

# Native C++ Blink Dark Mode + Low-RAM Flags (Cannot be blocked by Google CSP!)
os.environ["QTWEBENGINE_CHROMIUM_FLAGS"] = (
    "--process-per-site --disable-blink-features=AutomationControlled "
    "--disable-gpu-compositing "
    "--blink-settings=forceDarkModeEnabled=true,forceDarkModeInversionAlgorithm=4 "
    "--js-flags=--max-old-space-size=384 "
    "--disable-background-networking "
    "--disk-cache-size=52428800"
)

G_BASE = "https://www.google" + ".com"
G_SEARCH = G_BASE + "/search"
G_ACCOUNTS = "https://accounts.google" + ".com"
G_TRANSLATE = "https://translate.google" + ".com/translate"
AI_CHAT = "https://chatgpt" + ".com"

HOME_HTML = f'''<!DOCTYPE html><html><head><meta charset="UTF-8"><title>Eternal Browser</title><style>
*{{box-sizing:border-box;margin:0;padding:0}}
body{{height:100vh;display:flex;flex-direction:column;justify-content:center;align-items:center;background:radial-gradient(circle at 50% 20%,#132954 0%,#071024 100%);color:#fefce8;font-family:system-ui,-apple-system,sans-serif}}
.top{{position:fixed;top:22px;right:28px}}
.signin{{padding:8px 18px;background:#0b1730;color:#fefce8;text-decoration:none;border:1px solid rgba(254,240,138,.25);border-radius:20px;font-size:13px;font-weight:600;transition:all .2s}}
.signin:hover{{border-color:#fef08a;color:#fef08a;background:#183063}}
.logo{{font-size:48px;font-weight:800;letter-spacing:8px;margin-bottom:8px;background:linear-gradient(135deg,#fefce8,#fde047);-webkit-background-clip:text;-webkit-text-fill-color:transparent}}
.sub{{font-size:11px;color:#fef08a;opacity:.85;letter-spacing:3px;margin-bottom:32px;text-transform:uppercase}}
form{{width:90%;max-width:560px;margin-bottom:24px}}
input{{width:100%;padding:16px 24px;font-size:15px;border:1px solid rgba(254,240,138,.38);border-radius:30px;background:#0b1730;color:#fefce8;outline:none;box-shadow:0 8px 30px rgba(2,6,23,.55)}}
input::placeholder{{color:rgba(254,252,232,.55)}}
input:focus{{border-color:#fef08a}}
.actions{{display:flex;gap:12px;flex-wrap:wrap;justify-content:center}}
.chip{{padding:9px 18px;background:#0b1730;color:#fefce8;text-decoration:none;border:1px solid rgba(254,240,138,.2);border-radius:12px;font-size:13px;font-weight:600;transition:all .2s}}
.chip:hover{{border-color:#fef08a;color:#fef08a;background:#183063}}
</style></head><body>
<div class="top"><a class="signin" href="{G_ACCOUNTS}">Sign in</a></div>
<div class="logo">ETERNAL</div>
<div class="sub">Chromium Engine • Private • Lightweight</div>
<form action="{G_SEARCH}" method="GET"><input type="text" name="q" placeholder="Search the web or enter URL above..." autofocus autocomplete="off"></form>
<div class="actions">
  <a class="chip" href="{AI_CHAT}">AI Assistant</a>
  <a class="chip" href="{G_SEARCH}">Web Search</a>
  <a class="chip" href="eternal://extensions">Extensions</a>
</div></body></html>'''

THEME = 'QMainWindow{background:#071024}QToolBar{background:#0b1730;border-bottom:1px solid rgba(254,240,138,0.14);padding:8px 12px;spacing:6px}QPushButton{background:#112247;color:#fefce8;border:1px solid rgba(254,240,138,0.18);border-radius:8px;padding:6px 12px;font-size:12px;font-weight:600}QPushButton:hover{background:#183063;border-color:#fef08a;color:#fef08a}QPushButton::menu-indicator{width:0px}QLineEdit{background-color:#071024;color:#fefce8;selection-background-color:#1d4ed8;selection-color:#fefce8;border:1px solid rgba(254,240,138,0.22);border-radius:16px;padding:6px 16px;font-size:13px}QLineEdit:focus{border:1px solid #fef08a;background:#0e1d3d}QComboBox{background:#112247;color:#fefce8;border:1px solid rgba(254,240,138,0.18);border-radius:8px;padding:6px 12px;font-size:12px;font-weight:600}QComboBox:hover{border-color:#fef08a;color:#fef08a}QComboBox::drop-down{border:none;width:16px}QMenu{background:#0b1730;color:#fefce8;border:1px solid rgba(254,240,138,0.25);padding:4px}QMenu::item{padding:6px 16px;border-radius:4px}QMenu::item:selected{background:#183063;color:#fef08a}QTabWidget::pane{border:none}QTabBar::tab{background:#071024;color:rgba(254,252,232,0.65);padding:9px 18px;border-top-left-radius:8px;border-top-right-radius:8px;margin-right:2px;font-size:12px;font-weight:500}QTabBar::tab:selected{background:#0b1730;color:#fef08a;font-weight:600;border-top:2px solid #fef08a}'

# Lightweight JS injected in MainWorld on Google Search to swap corner logo & title cleanly
DEBRAND_JS = """
(function() {
  if (window.location.hostname !== 'www.google.com') return;
  document.title = document.title.replace(/\\s*-\\s*Google Search/gi, ' — Eternal').replace(/^Google$/i, 'Eternal');
  const logo = document.querySelector('a#logo, .logo a, header a[href*="webhp"]');
  if (logo) {
    logo.innerHTML = '<span style="font-weight:800;letter-spacing:4px;font-size:16px;color:#fef08a;padding:4px 8px;">ETERNAL</span>';
  }
  document.querySelectorAll('img[alt="Google"], svg[aria-label="Google"], #SIvCob, #fbar, footer').forEach(el => {
    el.style.display = 'none';
  });
})();
"""

class EternalBrowser(QMainWindow):
    def __init__(self):
        super().__init__()
        self.setWindowTitle("Eternal Browser")
        self.resize(1260, 820)
        self.setStyleSheet(THEME)

        base = os.path.dirname(os.path.abspath(__file__))
        self.ext_dir = os.path.join(base, "extensions")
        os.makedirs(self.ext_dir, exist_ok=True)

        self.profile = QWebEngineProfile("EternalProfile", self)
        self.profile.setPersistentStoragePath(os.path.join(base, "eternal_data"))
        self.profile.setCachePath(os.path.join(base, "eternal_data"))
        self.profile.setHttpCacheMaximumSize(52428800)
        self.profile.setPersistentCookiesPolicy(QWebEngineProfile.PersistentCookiesPolicy.ForcePersistentCookies)
        self.profile.setHttpUserAgent("Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36")

        s = self.profile.settings()
        s.setAttribute(QWebEngineSettings.WebAttribute.DnsPrefetchEnabled, False)
        stealth = QWebEngineScript()
        stealth.setName("ChromeCompat")
        stealth.setSourceCode("Object.defineProperty(navigator, 'webdriver', {get: () => undefined}); window.chrome = window.chrome || { runtime: {} };")
        stealth.setInjectionPoint(QWebEngineScript.InjectionPoint.DocumentCreation)
        stealth.setWorldId(QWebEngineScript.ScriptWorldId.MainWorld)
        stealth.setRunsOnSubFrames(True)
        self.profile.scripts().insert(stealth)
        self.load_ext(False)

        self.tabs = QTabWidget()
        self.tabs.setDocumentMode(True)
        self.tabs.setTabsClosable(True)
        self.tabs.tabCloseRequested.connect(self.close_tab)
        self.tabs.currentChanged.connect(lambda i: self.update_bar(self.cur().url()) if self.cur() else None)

        self.pbar = QProgressBar()
        self.pbar.setMaximumHeight(3)
        self.pbar.setTextVisible(False)
        self.pbar.setStyleSheet("QProgressBar{border:none;background:#071024}QProgressBar::chunk{background:qlineargradient(x1:0,y1:0,x2:1,y2:0,stop:0 #fefce8,stop:1 #fde047)}")
        self.pbar.hide()

        container = QWidget()
        layout = QVBoxLayout(container)
        layout.setContentsMargins(0, 0, 0, 0)
        layout.setSpacing(0)
        layout.addWidget(self.pbar)
        layout.addWidget(self.tabs)
        self.setCentralWidget(container)

        nav = QToolBar()
        nav.setMovable(False)
        self.addToolBar(nav)

        for lbl, fn in [("Back", lambda: self.cur().back()), ("Forward", lambda: self.cur().forward()), ("Reload", lambda: self.cur().reload()), ("Home", self.home), ("+ Tab", lambda: self.new_tab())]:
            b = QPushButton(lbl)
            b.clicked.connect(fn)
            nav.addWidget(b)

        self.url_bar = QLineEdit()
        self.url_bar.setPlaceholderText("Search or enter URL...")
        self.url_bar.returnPressed.connect(self.go)
        nav.addWidget(self.url_bar)

        eb = QPushButton("Extensions")
        em = QMenu(self)
        em.addAction("Reload Extensions", lambda: self.load_ext(True))
        em.addAction("Open Extensions Folder", lambda: os.system(f'xdg-open "{self.ext_dir}" >/dev/null 2>&1 &'))
        eb.setMenu(em)
        nav.addWidget(eb)

        self.lbox = QComboBox()
        self.langs = {"Translate": None, "English": "en", "Tamil": "ta", "Hindi": "hi", "Spanish": "es", "French": "fr", "German": "de", "Japanese": "ja"}
        self.lbox.addItems(self.langs.keys())
        self.lbox.currentTextChanged.connect(self.translate)
        nav.addWidget(self.lbox)

        ab = QPushButton("AI")
        am = QMenu(self)
        am.addAction("Summarize Page", lambda: self.ai("summarize"))
        am.addAction("Explain Simply", lambda: self.ai("explain"))
        am.addAction("Open AI Chat", lambda: self.new_tab(AI_CHAT))
        ab.setMenu(am)
        nav.addWidget(ab)

        QShortcut(QKeySequence("Ctrl+T"), self, lambda: self.new_tab())
        QShortcut(QKeySequence("Ctrl+W"), self, lambda: self.close_tab(self.tabs.currentIndex()))
        QShortcut(QKeySequence("Ctrl+L"), self, lambda: (self.url_bar.setFocus(), self.url_bar.selectAll()))

        self.new_tab()

    def load_ext(self, notify=False):
        sc = self.profile.scripts()
        sc.clear()
        files = sorted(glob.glob(os.path.join(self.ext_dir, "*.js")))
        for p in files:
            with open(p, "r", encoding="utf-8") as f:
                s = QWebEngineScript()
                s.setName(os.path.basename(p))
                s.setSourceCode(f.read())
                s.setInjectionPoint(QWebEngineScript.InjectionPoint.DocumentReady)
                s.setWorldId(QWebEngineScript.ScriptWorldId.MainWorld)
                s.setRunsOnSubFrames(True)
                sc.insert(s)
        if notify:
            QMessageBox.information(self, "Extensions", f"Loaded {len(files)} extension(s).")

    def cur(self): return self.tabs.currentWidget()

    def update_bar(self, q):
        u = q.toString()
        if "https://google.com" in q.host().lower():
            self.profile.setHttpUserAgent("Mozilla/5.0 (X11; Linux x86_64; rv:133.0) Gecko/20100101 Firefox/133.0")
        else:
            self.profile.setHttpUserAgent("Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36")
        if u == "eternal://extensions":
            self.load_ext(True)
            self.home()
            return
        if q.host().lower() in ("www.google.com", "google.com"):
            term = urllib.parse.parse_qs(q.query()).get("q", [""])[0]
            self.url_bar.setText(f"eternal://search?q={term}" if term else "eternal://search")
            return
        self.url_bar.setText("" if u == "about:home" else u)

    def on_page_loaded(self, ok, view):
        if view == self.cur():
            self.pbar.hide()
        if "google.com" in view.url().host().lower():
            view.page().runJavaScript(DEBRAND_JS)

    def new_tab(self, url=None):
        v = QWebEngineView()
        v.setPage(QWebEnginePage(self.profile, v))
        i = self.tabs.addTab(v, "Eternal Home")
        self.tabs.setCurrentIndex(i)
        v.urlChanged.connect(lambda q, x=v: self.update_bar(q) if x == self.cur() else None)
        v.titleChanged.connect(lambda t, x=v: self.tabs.setTabText(self.tabs.indexOf(x), (t.replace(" - Google Search", "").replace("Google", "Eternal")[:18]) if t else "Eternal Home"))
        v.loadStarted.connect(lambda x=v: (self.pbar.setValue(10), self.pbar.show()) if x == self.cur() else None)
        v.loadProgress.connect(lambda p, x=v: self.pbar.setValue(p) if x == self.cur() else None)
        v.loadFinished.connect(lambda ok, x=v: self.on_page_loaded(ok, x))
        if url:
            v.setUrl(QUrl(url))
        else:
            v.setHtml(HOME_HTML, QUrl("about:home"))

    def close_tab(self, i):
        if self.tabs.count() > 1:
            w = self.tabs.widget(i)
            self.tabs.removeTab(i)
            w.deleteLater()

    def home(self):
        self.cur().setHtml(HOME_HTML, QUrl("about:home"))
        self.url_bar.setText("")

    def go(self):
        t = self.url_bar.text().strip()
        if not t: return
        if t.startswith(("http://", "https://")):
            self.cur().setUrl(QUrl(t))
        elif "." in t and " " not in t:
            self.cur().setUrl(QUrl(f"https://{t}"))
        else:
            self.cur().setUrl(QUrl(f"{G_SEARCH}?q={urllib.parse.quote(t)}"))

    def translate(self, name):
        c = self.langs.get(name)
        u = self.cur().url().toString()
        if c and u.startswith("http"):
            self.cur().setUrl(QUrl(f"{G_TRANSLATE}?sl=auto&tl={c}&u={urllib.parse.quote(u, safe='')}"))
        self.lbox.setCurrentIndex(0)

    def ai(self, mode):
        u = self.cur().url().toString()
        if not u.startswith("http"):
            self.new_tab(AI_CHAT)
            return
        def cb(txt):
            clean = " ".join(txt.split())
            p = f"Summarize ({u}):\n\n{clean}" if mode == "summarize" else f"Explain simply:\n\n{clean}"
            self.new_tab(f"{AI_CHAT}/?q={urllib.parse.quote(p)}")
        self.cur().page().runJavaScript("document.body.innerText.slice(0,3500)", cb)

    def closeEvent(self, event):
        while self.tabs.count() > 0:
            w = self.tabs.widget(0)
            self.tabs.removeTab(0)
            w.deleteLater()
        event.accept()

if __name__ == "__main__":
    app = QApplication(sys.argv)
    w = EternalBrowser()
    w.show()
    sys.exit(app.exec())
