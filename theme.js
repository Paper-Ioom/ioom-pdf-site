(() => {
  const key = 'ioom-pdf.theme';
  const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
  const root = document.documentElement;
  const chromeColor = document.querySelector('meta[name="theme-color"]');
  let button;
  let preferred = null;

  function readPreference() {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  function applyTheme() {
    const explicit = preferred === 'light' || preferred === 'dark';
    const dark = explicit ? preferred === 'dark' : systemTheme.matches;
    root.dataset.theme = dark ? 'dark' : 'light';
    chromeColor.content = chromeColor.dataset[root.dataset.theme] ?? (dark ? '#381719' : '#671517');
    if (button) button.setAttribute('aria-pressed', String(dark));
  }

  preferred = readPreference();
  applyTheme();
  systemTheme.addEventListener('change', applyTheme);
  window.addEventListener('storage', event => {
    if (event.key === key || event.key === null) {
      preferred = readPreference();
      applyTheme();
    }
  });

  document.addEventListener('DOMContentLoaded', () => {
    button = document.getElementById('theme-toggle');
    applyTheme();
    button.hidden = false;
    button.addEventListener('click', () => {
      preferred = root.dataset.theme === 'dark' ? 'light' : 'dark';
      applyTheme();
      try {
        localStorage.setItem(key, preferred);
      } catch {
        // The theme also works for this visit when storage is unavailable.
      }
    });
  });
})();
