import { initHeader } from './modules/header.js';
import { initReveal } from './modules/reveal.js';
import { initTabs } from './modules/tabs.js';
import { initStores, initStickyCta } from './modules/stores.js';

document.documentElement.classList.add('js');

const start = () => {
  initHeader();
  initReveal();
  initTabs();
  initStores();
  initStickyCta();
  const year = document.querySelector('[data-year]');
  if (year) year.textContent = String(new Date().getFullYear());
};

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
else start();
