/*
 * Progressive enhancement only — every section reads fine without this file.
 * Handles: header rule on scroll, mobile menu, current-section nav state,
 * a one-time reveal, and the architecture diagram's detail panel.
 */
(() => {
  const root = document.documentElement;
  const header = document.querySelector('.site-header');
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('site-nav');
  const hasIO = 'IntersectionObserver' in window;

  /* Header hairline appears once the page has scrolled. */
  if (header && hasIO) {
    const sentinel = document.createElement('div');
    sentinel.setAttribute('aria-hidden', 'true');
    sentinel.style.cssText = 'position:absolute;top:0;left:0;width:1px;height:1px;pointer-events:none;';
    document.body.prepend(sentinel);
    new IntersectionObserver(([entry]) => {
      header.classList.toggle('is-scrolled', !entry.isIntersecting);
    }).observe(sentinel);
  }

  /* Mobile menu. */
  if (header && toggle && nav) {
    const label = toggle.querySelector('.nav-toggle-label');
    const setMenu = (open) => {
      header.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      if (label) label.textContent = open ? 'Close' : 'Menu';
    };

    toggle.addEventListener('click', () => {
      setMenu(toggle.getAttribute('aria-expanded') !== 'true');
    });
    nav.addEventListener('click', (event) => {
      if (event.target.closest('a')) setMenu(false);
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && header.classList.contains('is-open')) {
        setMenu(false);
        toggle.focus();
      }
    });
    window.matchMedia('(min-width: 861px)').addEventListener('change', (event) => {
      if (event.matches) setMenu(false);
    });
  }

  /* Current-section state in the navigation. */
  const navLinks = [...document.querySelectorAll('.nav-links a[data-nav]')];
  if (navLinks.length && hasIO) {
    const setCurrent = (key) => {
      navLinks.forEach((link) => link.classList.toggle('is-current', link.dataset.nav === key));
    };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setCurrent(entry.target.dataset.navSection || null);
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('main > section').forEach((section) => observer.observe(section));
  }

  /* Gentle one-time reveal, skipped entirely for reduced motion. */
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (hasIO && !reduceMotion) {
    const items = document.querySelectorAll('[data-reveal]');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.02 });
    root.classList.add('reveal-ready');
    items.forEach((item) => observer.observe(item));
  }

  /* Architecture diagram: hover, focus, or tap a component to see its detail. */
  const arch = document.querySelector('[data-arch]');
  if (arch) {
    const nodes = [...arch.querySelectorAll('[data-node]')];
    const notes = [...document.querySelectorAll('[data-note]')];
    const systems = new Set(['aws', 'kubernetes', 'logs', 'data', 'hosts', 'code']);
    let current = null;

    const select = (id) => {
      if (id === current) return;
      current = id;
      nodes.forEach((node) => {
        const active = node.dataset.node === id;
        node.classList.toggle('is-active', active);
        node.setAttribute('aria-pressed', String(active));
        const column = node.closest('.arch-systems > li');
        if (column) column.classList.toggle('is-active', active);
      });
      notes.forEach((note) => {
        note.hidden = note.dataset.note !== id;
      });
      arch.dataset.active = id;
      arch.classList.toggle('has-system', systems.has(id));
    };

    nodes.forEach((node) => {
      const id = node.dataset.node;
      node.addEventListener('click', () => select(id));
      node.addEventListener('focus', () => select(id));
      node.addEventListener('pointerenter', (event) => {
        if (event.pointerType === 'mouse') select(id);
      });
    });

    select('agent');
  }
})();
