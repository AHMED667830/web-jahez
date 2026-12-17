/** تبويبات متوافقة مع ARIA (أسهم الكيبورد + Home/End) ومؤشر متحرك */
export function initTabs() {
  document.querySelectorAll('[data-tabs]').forEach((root) => {
    const tabs = [...root.querySelectorAll('[role="tab"]')];
    const indicator = root.querySelector('.tab-indicator');

    const moveIndicator = (tab) => {
      if (!indicator) return;
      indicator.style.width = `${tab.offsetWidth}px`;
      indicator.style.transform = `translateX(${tab.offsetLeft}px)`;
    };

    const select = (tab, focus = true) => {
      tabs.forEach((t) => {
        const on = t === tab;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
      });
      moveIndicator(tab);
      if (focus) tab.focus();
    };

    tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => select(tab));
      tab.addEventListener('keydown', (e) => {
        // RTL: السهم الأيسر = التالي
        const map = { ArrowLeft: 1, ArrowRight: -1, Home: -i, End: tabs.length - 1 - i };
        if (!(e.key in map)) return;
        e.preventDefault();
        select(tabs[(i + map[e.key] + tabs.length) % tabs.length]);
      });
    });

    // روابط خارجية تفتح تبويب معيّن: <a data-tab-link="cook">
    document.querySelectorAll('[data-tab-link]').forEach((link) => {
      link.addEventListener('click', () => {
        const target = tabs.find((t) => t.dataset.tab === link.dataset.tabLink);
        if (target) select(target, false);
      });
    });

    const current = tabs.find((t) => t.getAttribute('aria-selected') === 'true') || tabs[0];
    requestAnimationFrame(() => moveIndicator(current));
    window.addEventListener('resize', () => moveIndicator(tabs.find((t) => t.getAttribute('aria-selected') === 'true')), { passive: true });
  });
}
