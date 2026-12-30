(() => {
  const storageKey = 'cloud2br-page-language';
  const languages = {
    en: 'English',
    es: 'Español',
    pt: 'Português',
    fr: 'Français',
    'zh-CN': '中文',
    ja: '日本語',
    ko: '한국어',
  };

  function translateTo(language) {
    const combo = document.querySelector('.goog-te-combo');
    if (!combo) return false;
    combo.value = language;
    combo.dispatchEvent(new Event('change'));
    try {
      localStorage.setItem(storageKey, language);
    } catch {}
    return true;
  }

  function buildControl() {
    const header = document.querySelector('.md-header__inner');
    if (!header || document.getElementById('page-language')) return;

    const control = document.createElement('label');
    control.className = 'cloud2br-language-control notranslate';
    control.htmlFor = 'page-language';
    control.setAttribute('translate', 'no');

    const icon = document.createElement('span');
    icon.className = 'cloud2br-language-icon';
    icon.setAttribute('aria-hidden', 'true');
    icon.textContent = '🌐';

    const select = document.createElement('select');
    select.id = 'page-language';
    select.setAttribute('aria-label', 'Translate page');
    select.title = 'Translate page';

    for (const [value, label] of Object.entries(languages)) {
      const option = document.createElement('option');
      option.value = value;
      option.textContent = label;
      select.appendChild(option);
    }

    let preferred = 'en';
    try {
      preferred = localStorage.getItem(storageKey) || 'en';
    } catch {}
    if (languages[preferred]) select.value = preferred;

    select.addEventListener('change', () => {
      const language = select.value;
      const apply = () => translateTo(language);
      if (!apply()) setTimeout(apply, 250);
    });

    control.append(icon, select);
    header.appendChild(control);
  }

  window.googleTranslateElementInit = () => {
    new window.google.translate.TranslateElement(
      {
        pageLanguage: 'en',
        includedLanguages: 'en,es,pt,fr,zh-CN,ja,ko',
        autoDisplay: false,
        multilanguagePage: false,
      },
      'google_translate_element'
    );

    let preferred = 'en';
    try {
      preferred = localStorage.getItem(storageKey) || 'en';
    } catch {}
    if (preferred !== 'en') setTimeout(() => translateTo(preferred), 300);
  };

  function loadGoogleTranslate() {
    if (document.getElementById('google-translate-script')) return;
    const host = document.createElement('div');
    host.id = 'google_translate_element';
    host.hidden = true;
    document.body.appendChild(host);

    const script = document.createElement('script');
    script.id = 'google-translate-script';
    script.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
    script.async = true;
    document.head.appendChild(script);
  }

  document.addEventListener('DOMContentLoaded', () => {
    buildControl();
    loadGoogleTranslate();
  });
})();
