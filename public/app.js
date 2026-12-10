
(() => {
  const KEY = 'kitap-takas-theme';

  function applyTheme(theme) {
    const dark = theme === 'dark';

    document.documentElement.dataset.theme = theme;
    document.body.classList.toggle('dark', dark);

    const button = document.getElementById('theme-toggle');

    if (button) {
      button.textContent = dark ? '☀️' : '🌙';
      button.title = dark ? 'Açık moda geç' : 'Koyu moda geç';
      button.setAttribute('aria-pressed', String(dark));
    }
  }

  function initTheme() {
    let theme = 'light';

    try {
      theme = localStorage.getItem(KEY) || 'light';
    } catch (error) {}

    applyTheme(theme);

    const button = document.getElementById('theme-toggle');

    if (!button) return;

    button.addEventListener('click', () => {
      const next =
        document.body.classList.contains('dark')
          ? 'light'
          : 'dark';

      applyTheme(next);

      try {
        localStorage.setItem(KEY, next);
      } catch (error) {}
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initTheme);
  } else {
    initTheme();
  }
})();
