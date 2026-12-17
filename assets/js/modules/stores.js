import { LINKS } from '../config.js';
import { safeUrl } from './safe-url.js';

/** يحدد نظام الجهاز ويقدّم زر المتجر المناسب + يعبّي روابط المتاجر من config */
export function detectPlatform() {
  const ua = navigator.userAgent || '';
  if (/huawei|honor/i.test(ua)) return 'huawei';
  if (/android/i.test(ua)) return 'android';
  if (/iphone|ipad|ipod|macintosh/i.test(ua) && 'ontouchend' in document) return 'ios';
  if (/iphone|ipad|ipod/i.test(ua)) return 'ios';
  return null;
}

export function initStores() {
  const platform = detectPlatform();

  document.querySelectorAll('[data-store]').forEach((a) => {
    const href = safeUrl(LINKS.stores[a.dataset.store]);
    if (href) { a.href = href; a.target = '_blank'; }
    if (platform && a.dataset.store === platform) a.classList.add('is-match');
  });

  // زر الجوال الثابت يروح مباشرة لمتجر الجهاز
  const smart = document.querySelector('[data-smart-store]');
  const smartHref = platform && safeUrl(LINKS.stores[platform]);
  if (smart && smartHref) { smart.href = smartHref; smart.target = '_blank'; smart.rel = 'noopener noreferrer'; }

  // روابط عامة: <a data-link="joinDriver">
  document.querySelectorAll('[data-link]').forEach((a) => {
    const href = safeUrl(LINKS[a.dataset.link]);
    if (href) a.href = href;
  });
}

/** يظهر شريط التحميل الثابت بعد ما يطلع الهيرو، ويختفي عند قسم التحميل */
export function initStickyCta() {
  const bar = document.querySelector('[data-sticky-cta]');
  const hero = document.querySelector('.hero');
  const cta = document.querySelector('#download');
  if (!bar || !hero || !('IntersectionObserver' in window)) return;
  const link = bar.querySelector('a');
  let heroVisible = true; let ctaVisible = false;
  const update = () => {
    const show = !heroVisible && !ctaVisible;
    bar.classList.toggle('is-visible', show);
    bar.setAttribute('aria-hidden', String(!show));
    link.tabIndex = show ? 0 : -1;
  };
  new IntersectionObserver(([e]) => { heroVisible = e.isIntersecting; update(); }).observe(hero);
  if (cta) new IntersectionObserver(([e]) => { ctaVisible = e.isIntersecting; update(); }).observe(cta);
}
