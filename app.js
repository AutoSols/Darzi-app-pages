(function () {
  const html = document.documentElement;
  const LANG_KEY = 'darzi_legal_lang';
  const THEME_KEY = 'darzi_legal_theme';

  function readStorage(key) {
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  function writeStorage(key, value) {
    try {
      window.localStorage.setItem(key, value);
      return true;
    } catch {
      return false;
    }
  }

  function applyLang(lang) {
    const safe = lang === 'ur' ? 'ur' : 'en';
    html.setAttribute('data-language', safe);
    html.setAttribute('lang', safe);
    html.setAttribute('dir', safe === 'ur' ? 'rtl' : 'ltr');
    writeStorage(LANG_KEY, safe);
    const btn = document.getElementById('lang-toggle');
    if (btn) {
      btn.textContent = safe === 'ur' ? 'English' : 'اردو';
      btn.setAttribute('aria-label', safe === 'ur' ? 'Switch to English' : 'Switch to Urdu');
    }
  }

  function applyTheme(theme) {
    const safe = theme === 'dark' ? 'dark' : 'light';
    html.setAttribute('data-theme', safe);
    writeStorage(THEME_KEY, safe);
    const btn = document.getElementById('theme-toggle');
    if (btn) {
      btn.textContent = safe === 'dark' ? '☀️' : '🌙';
      btn.setAttribute(
        'aria-label',
        safe === 'dark' ? 'Switch to light mode' : 'Switch to dark mode',
      );
    }
  }

  const prefersDark =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-color-scheme: dark)').matches;
  const initialLang = readStorage(LANG_KEY) || 'en';
  const initialTheme = readStorage(THEME_KEY) || (prefersDark ? 'dark' : 'light');

  applyLang(initialLang);
  applyTheme(initialTheme);

  document.addEventListener('DOMContentLoaded', function () {
    applyLang(html.getAttribute('data-language') || initialLang);
    applyTheme(html.getAttribute('data-theme') || initialTheme);

    const langBtn = document.getElementById('lang-toggle');
    if (langBtn) {
      langBtn.addEventListener('click', function () {
        const next = html.getAttribute('data-language') === 'ur' ? 'en' : 'ur';
        applyLang(next);
      });
    }

    const themeBtn = document.getElementById('theme-toggle');
    if (themeBtn) {
      themeBtn.addEventListener('click', function () {
        const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        applyTheme(next);
      });
    }
  });
})();
