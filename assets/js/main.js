const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// En-tête : compact au défilement + barre de progression de lecture
const header = document.querySelector('.site-header');
if (header) {
  const bar = document.createElement('span');
  bar.className = 'scroll-progress';
  bar.setAttribute('aria-hidden', 'true');
  header.appendChild(bar);
  let ticking = false;
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    // seuil avec marge pour éviter tout va-et-vient autour de la limite
    if (window.scrollY > 24) header.classList.add('is-scrolled');
    else if (window.scrollY < 4) header.classList.remove('is-scrolled');
    header.style.setProperty('--progress', max > 0 ? Math.min(window.scrollY / max, 1) : 0);
    ticking = false;
  };
  window.addEventListener('scroll', () => {
    if (!ticking) { requestAnimationFrame(onScroll); ticking = true; }
  }, { passive: true });
  onScroll();
}

// Menu mobile
const toggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('menu');

if (toggle && nav) {
  const setOpen = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
  };
  toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
  nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setOpen(false)));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) { setOpen(false); toggle.focus(); }
  });
  document.addEventListener('click', (e) => {
    if (nav.classList.contains('is-open') && !nav.contains(e.target) && !toggle.contains(e.target)) setOpen(false);
  });
}

// Menu ordinateur : pastille qui glisse + section en cours de lecture
const navList = nav && nav.querySelector('ul');
if (navList) {
  const indicator = document.createElement('li');
  indicator.className = 'nav-indicator';
  indicator.setAttribute('aria-hidden', 'true');
  navList.prepend(indicator);
  const links = [...navList.querySelectorAll('a:not(.nav-cta)')];
  let current = navList.querySelector('a[aria-current="page"]');

  const moveTo = (link) => {
    if (!link) { indicator.classList.remove('is-shown'); return; }
    indicator.style.width = link.offsetWidth + 'px';
    indicator.style.transform = `translateX(${link.offsetLeft}px)`;
    indicator.classList.add('is-shown');
  };
  links.forEach((link) => {
    link.addEventListener('mouseenter', () => moveTo(link));
    link.addEventListener('focus', () => moveTo(link));
  });
  navList.addEventListener('mouseleave', () => moveTo(current));
  window.addEventListener('resize', () => moveTo(current));

  // suivi de la section affichée (page d'accueil)
  const targets = links
    .map((link) => ({ link, id: (link.getAttribute('href') || '').split('#')[1] }))
    .filter((t) => t.id && t.link.getAttribute('href').startsWith('#') && document.getElementById(t.id));
  if (targets.length) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const t = targets.find((x) => x.id === entry.target.id);
        links.forEach((l) => l.classList.toggle('is-active', l === t.link));
        current = t.link;
        if (!navList.matches(':hover')) moveTo(current);
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    targets.forEach((t) => spy.observe(document.getElementById(t.id)));
    // en haut de page : aucune section active
    window.addEventListener('scroll', () => {
      if (window.scrollY < 200 && current) {
        current = null; links.forEach((l) => l.classList.remove('is-active'));
        if (!navList.matches(':hover')) moveTo(null);
      }
    }, { passive: true });
  }
  requestAnimationFrame(() => moveTo(current));
}

// Apparition douce des blocs au défilement
if (!reduceMotion && 'IntersectionObserver' in window) {
  const groups = [
    '.hero-text', '.hero-aside', '.section-header', '.cards', '.two-cols > *',
    '.hours', '.jobs > .job', '.job-summary',
  ];
  const items = [];
  groups.forEach((sel) => document.querySelectorAll(sel).forEach((el) => {
    if (el.closest('.sectors')) return;
    if (el.classList.contains('cards')) {
      [...el.children].forEach((c, i) => { c.style.setProperty('--reveal-delay', `${i * 0.1}s`); items.push(c); });
    } else items.push(el);
  }));
  const seen = new Set();
  const revealer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('is-revealed'); revealer.unobserve(entry.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
  items.forEach((el) => {
    if (seen.has(el)) return; seen.add(el);
    el.classList.add('reveal'); revealer.observe(el);
  });
}

// Pôles : schéma interactif (onglets accessibles + animation)
const sectors = document.querySelector('.sectors');
if (sectors) {
  const tabs = [...sectors.querySelectorAll('.sector-node')];
  const reduce = reduceMotion;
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
