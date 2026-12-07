(function () {
  var root = document.documentElement;
  root.classList.add('js');

  /* Dark / light toggle (remembers choice) */
  var saved = null;
  try { saved = localStorage.getItem('theme'); } catch (e) {}
  if (saved) root.setAttribute('data-theme', saved);
  document.getElementById('theme').addEventListener('click', function () {
    var dark = root.getAttribute('data-theme') === 'dark' ||
      (!root.getAttribute('data-theme') && window.matchMedia('(prefers-color-scheme: dark)').matches);
    var next = dark ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (e) {}
  });

  /* Project filters */
  var btns = document.querySelectorAll('.filters button');
  var projects = document.querySelectorAll('.proj');
  btns.forEach(function (b) {
    b.addEventListener('click', function () {
      btns.forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      var f = b.getAttribute('data-f');
      projects.forEach(function (p) { p.hidden = !(f === 'all' || p.getAttribute('data-t') === f); });
    });
  });

  /* Reveal sections as you scroll */
  var items = document.querySelectorAll('section, .quote');
  items.forEach(function (el) { el.classList.add('reveal'); });
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  /* Highlight the current section in the nav */
  var links = document.querySelectorAll('nav a');
  var secs = document.querySelectorAll('section[id]');
  if ('IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          links.forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id); });
        }
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    secs.forEach(function (s) { spy.observe(s); });
  }

  /* Reading progress bar */
  var bar = document.getElementById('bar');
  function progress() {
    var h = root.scrollHeight - root.clientHeight;
    bar.style.transform = 'scaleX(' + (h > 0 ? root.scrollTop / h : 0) + ')';
  }
  window.addEventListener('scroll', progress, { passive: true });
  progress();
})();
