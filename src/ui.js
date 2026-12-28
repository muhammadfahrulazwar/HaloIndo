import {messages} from './ui-messages.js?v=1.2.1';

let locale = 'en';
export const setUiLocale = id => { locale = id; };
export const getUiLocale = () => locale;

export function t(source, values = {}) {
  const message = messages[locale]?.[source] ?? source;
  return message.replace(/\{(\w+)\}/g, (token, name) =>
    Object.hasOwn(values, name) ? String(values[name]) : token
  );
}

export function h(source, values) {
  return t(source, values).replace(/[&<>"']/g, c => (
    {'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c]
  ));
}

export function updateShell(document, selected) {
  document.title = t('HaloIndo — Learn Indonesian');
  document.querySelector('meta[name=description]').content = t('HaloIndo — learn Indonesian, from first words to advanced fluency. Free, open source, and designed for everyday life.');
  const setText = (selector, message) => {
    const element = document.querySelector(selector);
    if (element) element.textContent = message;
  };
  setText('.skip', t('Skip to content'));
  setText('.loading-state', t('Loading HaloIndo…'));
  setText('.language-shortcut span', selected.native);
  setText('.side-foot small', t('BIPA 1–7 · 80 units'));
  document.querySelector('.brand').setAttribute('aria-label', t('HaloIndo home'));
  document.querySelector('.language-shortcut').setAttribute('aria-label', t('Explanation language: {language}', {language:selected.native}));
  document.querySelector('#nav').setAttribute('aria-label', t('Main navigation'));
  setText('[data-view=home] .nav-label', t('Today'));
  setText('[data-view=course] .nav-label', t('Course'));
  setText('[data-view=cards] .nav-label', t('Review'));
  setText('[data-view=progress] .nav-label', t('Progress'));
  setText('[data-view=more] .nav-label', t('More'));
}
