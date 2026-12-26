(function () {
  const html = document.documentElement;
  const LANG_KEY = 'darzi_legal_lang';
  const THEME_KEY = 'darzi_legal_theme';

  function applyLang(lang) {
    const safe = lang === 'ur' ? 'ur' : 'en';
    html.setAttribute('data-language', safe);
    html.setAttribute('lang', safe);
    html.setAttribute('dir', safe === 'ur' ? 'rtl' : 'ltr');
    try {
      localStorage.setItem(LANG_KEY, safe);
    } catch (_e) {}
    const btn = document.getElementById('lang-toggle');
    if (btn) {
      btn.textContent = safe === 'ur' ? 'English' : 'اردو';
      btn.setAttribute('aria-label', safe === 'ur' ? 'Switch to English' : 'Switch to Urdu');
    }
  }

  function applyTheme(theme) {
    const safe = theme === 'dark' ? 'dark' : 'light';
    html.setAttribute('data-theme', safe);
    try {
      localStorage.setItem(THEME_KEY, safe);
    } catch (_e) {}
    const btn = document.getElementById('theme-toggle');
    if (btn) {
      btn.textContent = safe === 'dark' ? '☀️' : '🌙';
      btn.setAttribute('aria-label', safe === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
    }
  }

  // Initialize from saved preference or OS preference
  let savedLang = 'en';
  let savedTheme = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  try {
    savedLang = localStorage.getItem(LANG_KEY) || savedLang;
    savedTheme = localStorage.getItem(THEME_KEY) || savedTheme;
  } catch (_e) {}

  applyLang(savedLang);
  applyTheme(savedTheme);

  document.addEventListener('DOMContentLoaded', function () {
    applyLang(html.getAttribute('data-language') || savedLang);
    applyTheme(html.getAttribute('data-theme') || savedTheme);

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
