// Menu mobile
const toggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('menu');

if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!open));
    nav.classList.toggle('is-open', !open);
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      toggle.setAttribute('aria-expanded', 'false');
      nav.classList.remove('is-open');
    });
  });
}

// Pôles : schéma interactif (onglets accessibles + animation)
const sectors = document.querySelector('.sectors');
if (sectors) {
  const tabs = [...sectors.querySelectorAll('.sector-node')];
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let auto = null;
  let userTook = false;

  const select = (tab, focus = false) => {
    tabs.forEach((t) => {
      const on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
    });
    sectors.dataset.active = tab.dataset.sector;
    if (focus) tab.focus();
  };

  const stopAuto = () => { userTook = true; clearInterval(auto); auto = null; };

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => { stopAuto(); select(tab); });
    tab.addEventListener('mouseenter', () => {
      if (window.matchMedia('(hover: hover)').matches) { stopAuto(); select(tab); }
    });
    tab.addEventListener('keydown', (e) => {
      const keys = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
      if (e.key in keys) {
        e.preventDefault(); stopAuto();
        select(tabs[(i + keys[e.key] + tabs.length) % tabs.length], true);
      } else if (e.key === 'Home' || e.key === 'End') {
        e.preventDefault(); stopAuto();
        select(e.key === 'Home' ? tabs[0] : tabs[tabs.length - 1], true);
      }
    });
  });

  // Défilement automatique des pôles tant que le visiteur n'a pas interagi
  const startAuto = () => {
    if (reduce || userTook || auto) return;
    auto = setInterval(() => {
      const cur = tabs.findIndex((t) => t.getAttribute('aria-selected') === 'true');
      select(tabs[(cur + 1) % tabs.length]);
    }, 4500);
  };

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) { sectors.classList.add('is-visible'); startAuto(); }
      else { clearInterval(auto); auto = null; }
    });
  }, { threshold: 0.35 });
  io.observe(sectors);
}
