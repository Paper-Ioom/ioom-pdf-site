const siteLanguage = (() => {
  const catalogs = { zh: zhMessages, en: enMessages, ja: jaMessages };
  const selector = document.getElementById('site-language');
  const storageKey = 'ioom-pdf.language';
  let current;

  function supportedLocale(tag) {
    const base = tag?.toLowerCase().split('-')[0];
    return Object.hasOwn(catalogs, base) ? base : undefined;
  }

  function initialLocale() {
    const requested = supportedLocale(new URL(location.href).searchParams.get('lang'));
    if (requested) return requested;

    try {
      const saved = supportedLocale(localStorage.getItem(storageKey));
      if (saved) return saved;
    } catch {
      // Storage may be unavailable for a local file or a private session.
    }
    const preferred = navigator.languages || [navigator.language];
    return preferred.map(supportedLocale).find(Boolean) || 'zh';
  }

  function setText(element, key) {
    element.dataset.i18n = key;
    element.textContent = catalogs[current][key];
  }

  function render(locale) {
    if (current === locale) return;
    current = locale;
    const messages = catalogs[locale];
    document.documentElement.lang = locale === 'zh' ? 'zh-CN' : locale;
    for (const element of document.querySelectorAll('[data-i18n]')) {
      element.textContent = messages[element.dataset.i18n];
    }
    for (const attribute of ['aria-label', 'alt', 'content']) {
      const keyAttribute = 'data-i18n-' + attribute;
      for (const element of document.querySelectorAll('[' + keyAttribute + ']')) {
        element.setAttribute(attribute, messages[element.getAttribute(keyAttribute)]);
      }
    }
    if (selector) selector.value = locale;
  }

  function change(locale) {
    if (!Object.hasOwn(catalogs, locale)) return;
    render(locale);
    try {
      localStorage.setItem(storageKey, locale);
    } catch {
      // Switching languages still works when the browser disables storage.
    }
    const url = new URL(location.href);
    url.searchParams.set('lang', locale);
    if (url.protocol === 'http:' || url.protocol === 'https:') {
      history.replaceState(history.state, '', url);
    }
  }
  selector?.addEventListener('change', () => change(selector.value));
  window.addEventListener('popstate', () => render(initialLocale()));
  render(initialLocale());
  if (selector) selector.parentElement.hidden = false;
  return { setText, change, get locale() { return current; }, get catalog() { return catalogs[current]; } };
})();
