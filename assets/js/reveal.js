(function () {
  var items = document.querySelectorAll('.project-entry, .client-item');
  if (!items.length) return;

  var reduceMotion = window.matchMedia
    ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
    : false;

  if (reduceMotion || !('IntersectionObserver' in window)) return;

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;

      var el = entry.target;
      observer.unobserve(el);
      el.classList.add('is-visible');

      el.addEventListener('animationend', function () {
        el.classList.remove('reveal', 'is-visible');
      }, { once: true });
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  items.forEach(function (el) {
    el.classList.add('reveal');
    observer.observe(el);
  });
})();
