/* Babe Killa — optional Zoho SalesIQ live chat and visitor tracking. */
(() => {
  'use strict';
  const key = 'bk-salesiq-choice-v1';
  const widget = 'https://salesiq.zohopublic.ca/widget?wc=009e426f4f5a86f2c1d4eaa567783d5de26be91f8ce7fdbc582cf19f732d5a62';
  const read = () => { try { const v = localStorage.getItem(key); return ['yes','no'].includes(v) ? v : null; } catch { return null; } };
  let choice = read(), started = false;
  const fr = () => document.documentElement.lang.startsWith('fr');
  const t = (a,b) => fr() ? a : b;
  function start() {
    if (choice !== 'yes' || started || document.querySelector('#zsiqscript')) return;
    started = true;
    window.$zoho = window.$zoho || {};
    window.$zoho.salesiq = window.$zoho.salesiq || {ready:function(){}};
    const tag = document.createElement('script');
    tag.id = 'zsiqscript'; tag.src = widget; tag.async = true;
    tag.addEventListener('error', () => { tag.remove(); started = false; render(); });
    document.body.append(tag);
    render();
  }
  function set(value) {
    if (!['yes','no'].includes(value)) return;
    choice = value;
    try { localStorage.setItem(key, value); } catch {}
    if (value === 'no' && started) { location.reload(); return; }
    if (value === 'yes') start();
    document.dispatchEvent(new Event('bk:salesiq-choice'));
    render();
  }
  window.BKSalesIQ = { getChoice: () => choice, setChoice: set };
  const style = document.createElement('style');
  style.textContent = '#bk-salesiq-launcher{position:fixed;right:16px;bottom:16px;z-index:2147483644;font:14px/1.4 system-ui;color:#fff;max-width:min(310px,calc(100vw - 32px))}#bk-salesiq-launcher[hidden],#bk-salesiq-launcher [hidden],body:has(#bk-cookie-banner:not([hidden])) #bk-salesiq-launcher{display:none!important}#bk-salesiq-launcher button{font:inherit;font-weight:700;min-height:44px;padding:10px 14px;border-radius:22px;border:1px solid #e8be75;background:#17141b;color:#fff;cursor:pointer}#bk-salesiq-launcher button:focus-visible{outline:2px solid #fff;outline-offset:3px}#bk-salesiq-panel{padding:14px;margin-bottom:8px;background:#211a2a;border:1px solid #ad8b60;border-radius:12px;box-shadow:0 4px 16px #0008}#bk-salesiq-panel a{color:#ffd18a;text-decoration:underline}';
  document.head.append(style);
  const root = document.createElement('div'); root.id = 'bk-salesiq-launcher';
  root.innerHTML = '<div id="bk-salesiq-panel" hidden><p></p><p><a></a></p><button type="button" data-allow></button> <button type="button" data-decline></button></div><button type="button" data-toggle aria-controls="bk-salesiq-panel" aria-expanded="false"></button>';
  const panel = root.querySelector('#bk-salesiq-panel'), toggle = root.querySelector('[data-toggle]');
  function render() {
    root.hidden = started;
    toggle.textContent = t('Clavardage','Live chat');
    panel.querySelector('p').textContent = t('Zoho SalesIQ permet de discuter avec Babe Killa et utilise des témoins pour connaître les pages consultées et les visites. L’activation est facultative.','Zoho SalesIQ lets you chat with Babe Killa and uses cookies to understand page views and visits. Activation is optional.');
    const a = panel.querySelector('a'); a.href = t('legal.html#salesiq','legal.html#salesiq-en'); a.textContent = t('Confidentialité','Privacy');
    panel.querySelector('[data-allow]').textContent = t('Activer','Enable'); panel.querySelector('[data-decline]').textContent = t('Refuser','Decline');
  }
  function close() { panel.hidden = true; toggle.setAttribute('aria-expanded','false'); }
  toggle.addEventListener('click', () => { panel.hidden = !panel.hidden; toggle.setAttribute('aria-expanded', String(!panel.hidden)); });
  panel.querySelector('[data-allow]').addEventListener('click', () => { close(); set('yes'); });
  panel.querySelector('[data-decline]').addEventListener('click', () => { close(); set('no'); });
  document.body.append(root);
  new MutationObserver(render).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  window.addEventListener('storage', ev => {
    if (ev.key !== key && ev.key !== null) return;
    const next = read(); if (next === choice) return; choice = next;
    if (started && choice !== 'yes') { location.reload(); return; }
    if (choice === 'yes') start();
    document.dispatchEvent(new Event('bk:salesiq-choice')); render();
  });
  render(); if (choice === 'yes') start();
})();
