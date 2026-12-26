(function () {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];

  $('#year').textContent = new Date().getFullYear();

  // Theme: light by default, dark if the visitor chose it
  const root = document.documentElement;
  const saved = localStorage.getItem('theme');
  if (saved) root.dataset.theme = saved;
  $('#themeBtn').addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    localStorage.setItem('theme', next);
  });

  // Mobile drawer
  const sidebar = $('#sidebar'), btn = $('#menuBtn'), scrim = $('#scrim');
  const setMenu = open => {
    sidebar.classList.toggle('open', open);
    btn.classList.toggle('open', open);
    scrim.classList.toggle('show', open);
    btn.setAttribute('aria-expanded', open);
  };
  btn.addEventListener('click', () => setMenu(!sidebar.classList.contains('open')));
  scrim.addEventListener('click', () => setMenu(false));
  $$('#nav a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

  // Active section highlight
  const links = $$('#nav a');
  const spy = new IntersectionObserver(es => {
    es.forEach(e => {
      if (e.isIntersecting) $('#sidebar').classList.toggle('at-home', e.target.id === 'home');
      if (e.isIntersecting) links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id));
    });
  }, { rootMargin: '-40% 0px -55% 0px' });
  $$('main section').forEach(s => spy.observe(s));

  // Publication filters
  $$('.filters button').forEach(b => b.addEventListener('click', () => {
    $$('.filters button').forEach(x => x.classList.toggle('on', x === b));
    $$('.pubs li').forEach(li => li.classList.toggle('hide', b.dataset.f !== 'all' && li.dataset.t !== b.dataset.f));
  }));

  // Reveal on scroll
  const items = $$('.pillars a, .card, .pubs li, .rows article, .news li, .metrics, .skills li, .dl li, .tags');
  items.forEach(el => el.classList.add('rv'));
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: 0.08 });
  items.forEach(el => io.observe(el));

  // Count-up
  $$('[data-count]').forEach(el => {
    const target = +el.dataset.count;
    let n = 0;
    const t = setInterval(() => {
      n = Math.min(target, n + Math.max(1, Math.ceil(target / 25)));
      el.textContent = n;
      if (n >= target) clearInterval(t);
    }, 45);
  });
})();
