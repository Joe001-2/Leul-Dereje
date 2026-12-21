(function () {
  var menu = document.getElementById('mobile-menu');
  if (!menu) return;

  var summary = menu.querySelector('.mobile-menu__summary');
  var panel = menu.querySelector('.mobile-menu__panel');
  if (!summary || !panel) return;

  var reduceMotion = window.matchMedia
    ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
    : false;
  var isClosing = false;

  function clearAnimation() {
    panel.classList.remove('is-opening', 'is-closing');
  }

  function openMenu() {
    if (isClosing) return;

    clearAnimation();
    menu.open = true;
    if (reduceMotion) return;

    // Force a reflow so the animation restarts on every open.
    void panel.offsetWidth;
    panel.classList.add('is-opening');
  }

  function closeMenu(afterClose) {
    if (!menu.open || isClosing) return;

    if (reduceMotion) {
      menu.open = false;
      clearAnimation();
      return;
    }

    isClosing = true;
    clearAnimation();
    void panel.offsetWidth;
    panel.classList.add('is-closing');

    panel.addEventListener('animationend', function handler(event) {
      if (event.target !== panel) return;
      panel.removeEventListener('animationend', handler);
      menu.open = false;
      clearAnimation();
      isClosing = false;
      if (afterClose) afterClose();
    });
  }

  summary.addEventListener('click', function (event) {
    event.preventDefault();
    if (menu.open) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  // Let the panel spring back up before following a same-page link.
  panel.addEventListener('click', function (event) {
    if (event.target.closest('a')) closeMenu();
  });

  document.addEventListener('click', function (event) {
    if (!menu.open || menu.contains(event.target)) return;
    closeMenu();
  });

  document.addEventListener('keydown', function (event) {
    if (event.key !== 'Escape' || !menu.open) return;
    summary.focus();
    closeMenu();
  });
})();
