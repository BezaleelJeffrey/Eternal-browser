# Eternal Browser

A lightweight, Chromium-powered web browser built with Python and PyQt6-WebEngine. Designed for low RAM usage, privacy, custom JavaScript extensions, built-in page translation, and AI summarization.

## Features
- **Chromium Engine:** Full modern web rendering and persistent account logins.
- **Low RAM Optimization:** Process-per-site architecture, 384MB V8 heap cap, and disabled background DNS prefetching.
- **Custom Midnight-Blue & Warm-Gold UI:** Custom dark theme with native loading progress bar and clean start page.
- **Extensible:** Drop `.js` userscripts/extensions into `extensions/` and reload live.
- **Built-In Tools:** One-click page translation (7 languages) and AI page summarization/explanation.

## Quick Start
```bash
git clone https://github.com
cd Eternal-browser
python3 -m venv venv
./venv/bin/pip install -r requirements.txt
./venv/bin/python eternal.py
```

## Keyboard Shortcuts
- `Ctrl + T`: Open new tab
- `Ctrl + W`: Close current tab
- `Ctrl + L`: Focus address bar
