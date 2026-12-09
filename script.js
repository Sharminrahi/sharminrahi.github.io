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
    var links = document.querySelectorAll('nav a[href^="#"]');
    var secs = Array.prototype.slice.call(document.querySelectorAll('section[id]'));
    var locked = false, lockTimer;
  
    function setActive(id) {
      links.forEach(function (a) {
        a.classList.toggle('active', a.getAttribute('href') === '#' + id);
      });
    }
  
    function spy() {
      if (locked) return;
      var line = 120; // just below the sticky nav (matches scroll-padding-top: 80px)
      var current = null;
      secs.forEach(function (s) {
        if (s.getBoundingClientRect().top <= line) current = s;
      });
      setActive(current ? current.id : '');
    }
  
    // Clicking a link underlines it immediately and pauses the spy until scrolling stops
    links.forEach(function (a) {
      a.addEventListener('click', function () {
        setActive(a.getAttribute('href').slice(1));
        locked = true;
        clearTimeout(lockTimer);
        lockTimer = setTimeout(function () { locked = false; }, 200);
      });
    });
  
    window.addEventListener('scroll', function () {
      if (locked) {
        clearTimeout(lockTimer);
        lockTimer = setTimeout(function () { locked = false; }, 150);
      } else {
        spy();
      }
    }, { passive: true });
    spy();

  /* Reading progress bar */
  var bar = document.getElementById('bar');
  function progress() {
    var h = root.scrollHeight - root.clientHeight;
    bar.style.transform = 'scaleX(' + (h > 0 ? root.scrollTop / h : 0) + ')';
  }
  window.addEventListener('scroll', progress, { passive: true });
  progress();
})();
