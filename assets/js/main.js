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
    '.section-header', '.cards', '.two-cols > *',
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
    if (el.getBoundingClientRect().top >= window.innerHeight) revealer.observe(el);
  });
}

// Pôles de la maison médicale
const flower = document.querySelector('.sectors');
if (flower) {
  const tabs = [...flower.querySelectorAll('.sector-node')];
  const cycle = flower.querySelector('.cycle');
  let current = 0;
  let playing = !reduceMotion;
  let visible = false;
  let rotation = -45;
  const angles = [-45, 45, -135, 135];

  function updatePlayback() {
    cycle.classList.remove('running');
    if (playing && visible && !document.hidden) {
      // Redémarrer la progression au changement de pôle.
      void cycle.offsetWidth;
      cycle.classList.add('running');
    }
  }

  function select(index, manual = true) {
    if (manual) playing = false;
    current = (index + tabs.length) % tabs.length;
    const active = tabs[current];
    tabs.forEach((tab, i) => {
      tab.setAttribute('aria-selected', String(i === current));
      tab.tabIndex = i === current ? 0 : -1;
      document.getElementById(tab.getAttribute('aria-controls')).hidden = i !== current;
    });
    rotation += ((angles[current] - rotation) % 360 + 540) % 360 - 180;
    flower.style.setProperty('--angle', rotation + 'deg');
    flower.dataset.active = active.dataset.sector;
    updatePlayback();
  }

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => select(i));
    tab.addEventListener('keydown', event => {
      const keys = { ArrowRight:i+1, ArrowDown:i+1, ArrowLeft:i-1, ArrowUp:i-1, Home:0, End:tabs.length-1 };
      if (!Object.hasOwn(keys, event.key)) return;
      event.preventDefault();
      select(keys[event.key]);
      tabs[current].focus({preventScroll:true});
    });
  });
  cycle.addEventListener('animationend', () => { if (playing && visible) select(current + 1, false); });
  flower.addEventListener('focusin', e => {
    if (e.target.closest('.sectors-panels,.sector-node')) { playing = false; updatePlayback(); }
  });
  document.addEventListener('visibilitychange', updatePlayback);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) flower.classList.add('bloom');
    updatePlayback();
  }, { threshold: 0.18 }).observe(flower);
  updatePlayback();
}
