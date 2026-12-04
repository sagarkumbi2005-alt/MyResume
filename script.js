(() => {
  const body = document.body;
  const navButton = document.querySelector('.menu-button');
  navButton?.addEventListener('click', () => {
    const open = body.classList.toggle('menu-open');
    navButton.setAttribute('aria-expanded', String(open));
    navButton.innerHTML = open ? 'CLOSE <i>×</i>' : 'MENU <i>＋</i>';
  });
  document.querySelectorAll('.main-nav a').forEach(a => a.addEventListener('click', () => body.classList.remove('menu-open')));

  // A new expanding-circle "pop" transition replaces the original multi-strip page wipe.
  const screen = document.querySelector('.transition-screen');
  const pageName = document.querySelector('.transition-copy b');
  const pageLabels = { 'index.html': 'Home', 'about.html': 'About me', 'education.html': 'Education', 'skills.html': 'Skills', 'projects.html': 'Projects', 'contact.html': 'Contact' };
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href]');
    if (!link || !screen || link.target === '_blank') return;
    const href = link.getAttribute('href');
    if (!href || href.startsWith('#') || /^(mailto:|tel:|https?:)/i.test(href)) return;
    const file = href.split('/').pop().split('?')[0];
    if (!pageLabels[file]) return;
    event.preventDefault();
    if (pageName) pageName.textContent = pageLabels[file];
    body.classList.remove('menu-open');
    screen.classList.add('active');
    window.setTimeout(() => { window.location.href = href; }, 760);
  });
  window.addEventListener('pageshow', () => {
    body.classList.add('page-enter');
    if (screen) {
      screen.classList.remove('active');
      screen.style.transition = 'none';
      screen.offsetHeight;
      screen.style.transition = '';
    }
  });

  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.section-kicker, .stats div, .chapter-grid a, .detail-list > div, .edu-row, .skill-category, .project-feature, .coming-soon, .contact-card').forEach(el => {
    el.classList.add('reveal');
    revealObserver.observe(el);
  });

  const counterObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target, target = Number(el.dataset.count), start = performance.now(), duration = 1100;
      counterObserver.unobserve(el);
      const tick = now => {
        const p = Math.min((now - start) / duration, 1);
        el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }, { threshold: 0.6 });
  document.querySelectorAll('[data-count]').forEach(el => counterObserver.observe(el));
})();