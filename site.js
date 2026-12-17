/* Art Achievers v5 — header slides away once you scroll into the page,
   comes back when you scroll up. Passive + rAF-throttled for smooth scroll. */
(function () {
  var head = document.getElementById('siteHead');
  if (!head) return;
  var lastY = window.scrollY || 0, ticking = false;
  function update() {
    var y = window.scrollY || 0;
    if (y > 340 && y > lastY + 4) head.classList.add('head-hidden');
    else if (y < lastY - 4 || y <= 340) head.classList.remove('head-hidden');
    lastY = y; ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
  }, { passive: true });
})();
