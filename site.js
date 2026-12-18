/* Art Achievers v5 — header board fades away once you scroll into the
   page, comes back when you scroll up. Logo stays pinned (CSS).
   Anti-blink: the hidden state changes no layout height (CSS), and
   this script uses separate hide/show thresholds plus accumulated
   scroll distance, so small jitter can never flip it back and forth.
   Passive + rAF-throttled for smooth scroll. */
(function () {
  var head = document.getElementById('siteHead');
  if (!head) return;
  /* Mobile hamburger: button only shows on small screens (CSS).
     Menu is hidden on mobile only when this script ran (js-menu),
     so without JS the links simply wrap as before. */
  var nav = head.querySelector('.menu-pill');
  if (nav) {
    var btn = document.createElement('button');
    btn.className = 'menu-btn';
    btn.type = 'button';
    btn.setAttribute('aria-label', 'Menu');
    btn.setAttribute('aria-expanded', 'false');
    btn.innerHTML = '<span></span><span></span><span></span>';
    nav.parentNode.insertBefore(btn, nav);
    head.classList.add('js-menu');
    btn.addEventListener('click', function () {
      var open = head.classList.toggle('menu-open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }
  var HIDE_AFTER = 420;  /* px from top before hiding is allowed */
  var SHOW_BEFORE = 240; /* px from top where it always shows again */
  var DOWN_NEED = 30;    /* sustained downward px needed to hide */
  var UP_NEED = 60;      /* sustained upward px needed to show */
  var lastY = window.scrollY || 0, ticking = false;
  var hidden = false, acc = 0;
  function setHidden(next) {
    if (next === hidden) return;
    hidden = next;
    acc = 0;
    head.classList.toggle('head-hidden', hidden);
  }
  function update() {
    ticking = false;
    var y = window.scrollY || 0;
    var dy = y - lastY;
    lastY = y;
    if (y <= SHOW_BEFORE) { setHidden(false); acc = 0; return; }
    if (dy === 0) return;
    /* accumulate only in one direction; reversing resets the count */
    if ((dy > 0) !== (acc > 0)) acc = 0;
    acc += dy;
    if (!hidden && y > HIDE_AFTER && acc >= DOWN_NEED) setHidden(true);
    else if (hidden && acc <= -UP_NEED) setHidden(false);
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
  }, { passive: true });
})();

/* Sticky shop bar: on product pages, once the main
   Get it on Ballwool button scrolls out of view, a small
   floating bar with the price and the same button appears. */
(function () {
  var cta = document.querySelector('.detail .info .cta');
  if (!cta || !('IntersectionObserver' in window)) return;
  var priceEl = document.querySelector('.detail .info .price');
  var price = priceEl ? priceEl.textContent.split('\u00b7')[0].trim() : '';
  var titleEl = document.querySelector('.detail .info h1');
  var bar = document.createElement('div');
  bar.className = 'sticky-shop';
  var text = document.createElement('span');
  text.className = 'ss-text';
  if (price) { var b = document.createElement('b'); b.textContent = price; text.appendChild(b); }
  if (titleEl) text.appendChild(document.createTextNode((price ? '  ' : '') + titleEl.textContent.trim()));
  var link = document.createElement('a');
  link.className = 'cta';
  link.href = cta.href;
  link.rel = 'noopener';
  link.textContent = cta.textContent.trim();
  bar.appendChild(text);
  bar.appendChild(link);
  document.body.appendChild(bar);
  document.body.classList.add('has-sticky-shop');
  new IntersectionObserver(function (entries) {
    var e = entries[0];
    bar.classList.toggle('show', !e.isIntersecting && e.boundingClientRect.top < 0);
  }).observe(cta);
})();
