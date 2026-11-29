/* app.js — shared behaviour on every page: nav state, menu, dialogs, newsletter, helpers */
window.AT = window.AT || {};
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  AT.$ = $; AT.$$ = $$;

  AT.hydrateIcons();

  /* current page in nav */
  var cur = document.body.dataset.nav;
  $$('.dnav a, .menu a').forEach(function (a) { if (a.dataset.nav === cur) a.setAttribute('aria-current', 'page'); });

  /* mobile menu */
  var menu = $('#menu'), mbtn = $('[data-menu-toggle]');
  function setMenu(on) {
    menu.classList.toggle('open', on); mbtn.setAttribute('aria-expanded', on);
    mbtn.setAttribute('aria-label', on ? 'Close menu' : 'Open menu');
    mbtn.innerHTML = AT.icon(on ? 'close' : 'menu'); document.body.style.overflow = on ? 'hidden' : '';
  }
  mbtn.addEventListener('click', function () { setMenu(!menu.classList.contains('open')); });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
  window.addEventListener('resize', function () { if (innerWidth >= 900) setMenu(false); });

  /* dialogs (native <dialog>): close on backdrop click */
  $$('dialog').forEach(function (d) { d.addEventListener('click', function (e) { if (e.target === d) d.close(); }); });
  $$('[data-dialog-close]').forEach(function (b) { b.addEventListener('click', function () { b.closest('dialog').close(); }); });
  document.addEventListener('click', function (e) {
    var o = e.target.closest('[data-cart-open]');
    if (o) { e.preventDefault(); setMenu(false); $('#bag-dialog').showModal(); }
    var r = e.target.closest('[data-remove]'); if (r) AT.cart.remove(+r.dataset.remove);
  });
  AT.cart.render();

  /* lightbox */
  AT.lightbox = function (img, caption) {
    $('#lightbox-img').style.backgroundImage = 'url(' + AT.IMG + img + ')';
    $('#lightbox-title').textContent = caption; $('#lightbox').showModal();
  };

  /* newsletter forms: client-side validation. Connect to your email provider in AT.subscribe. */
  var EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
  AT.subscribe = function (email) { /* TODO: send `email` to your mailing-list provider */ return Promise.resolve(); };
  $$('[data-subscribe]').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var i = $('input[type=email]', f), s = $('.status', f);
      if (!EMAIL.test(i.value)) { s.textContent = 'Enter a valid email address, like name@example.com.'; i.focus(); return; }
      AT.subscribe(i.value).then(function () { s.textContent = 'Subscribed ✓ — check your inbox.'; i.value = ''; });
    });
  });

  /* helpers used by page scripts */
  AT.price = function (d) { var p = AT.data.products[d.products[0]]; return d.products.length && p && p.price ? 'GHS ' + AT.fmt(p.price) : 'Price on release'; };
  AT.dropCard = function (d) {
    var p = AT.data.products[d.products[0]];
    return '<a class="drop-card" href="collection.html?c=' + d.id + '"><div class="thumb" style="background:' + p.bg + '"><img src="' + AT.IMG + p.img + '" alt=""></div><small>' + d.tag + '</small><h3>' + d.name + '</h3><p>' + AT.price(d) + '</p></a>';
  };
  AT.dropRow = function (d) {
    var p = AT.data.products[d.products[0]];
    return '<a class="drop-row" href="collection.html?c=' + d.id + '"><div class="thumb" style="background:' + p.bg + '"><img src="' + AT.IMG + p.img + '" alt=""></div><div><small>' + d.tag + '</small><h3>' + d.name + '</h3><p>' + AT.price(d) + '</p></div><span class="go" aria-hidden="true">→</span></a>';
  };
  /* "Drop 03" coming-soon card with generic cloaked-figure silhouettes */
  AT.soonCard = function () {
    var xs = [[10, .95], [70, .8], [125, 1.1], [195, .85], [250, 1.05], [315, .9], [370, 1], [440, .9], [495, 1.05], [560, .8], [615, 1.1], [690, .85], [745, 1], [805, .9]];
    var sil = '<svg class="sil" viewBox="0 0 840 240" aria-hidden="true">' + xs.map(function (f, i) {
      return '<g fill="' + (i % 2 ? '#23221d' : '#2c2b25') + '" transform="translate(' + f[0] + ',' + (240 - 158 * f[1]) + ') scale(' + f[1] + ')"><path d="M30 0L53 21Q30 28 7 21Z"/><path d="M15 26Q30 20 45 26L49 44H11Z"/><path d="M11 40H49L59 158H1Z"/></g>';
    }).join('') + '</svg>';
    return '<a class="soon-card" href="our-story.html#join" aria-label="Drop 03, Akatsuki Edition, coming soon. Join the waitlist to get early access">' + sil + '<div class="text"><div class="eyebrow">Coming soon</div><h3>Drop 03 — Akatsuki Edition</h3><p>Join the waitlist to get early access</p></div><span class="circle" aria-hidden="true">' + AT.icon('arrow', 20) + '</span></a>';
  };
  AT.lookTile = function (l) { return '<button class="look" type="button" data-look="' + l.img + '" data-caption="' + l.label + '" aria-label="View ' + l.label + '"><img src="' + AT.IMG + l.img + '" alt="" loading="lazy">' + l.label + '</button>'; };
  document.addEventListener('click', function (e) {
    var l = e.target.closest('[data-look]'); if (l) AT.lightbox(l.dataset.look, l.dataset.caption);
    var g = e.target.closest('[data-photo]'); if (g) AT.lightbox(g.dataset.photo, g.dataset.caption);
  });
  var y = $('[data-year]'); if (y) y.textContent = new Date().getFullYear();
})();
/* checkout placeholder in the bag dialog */
(function () { var b = document.getElementById('bag-checkout'); if (b) b.addEventListener('click', function () { document.getElementById('bag-ship').textContent = 'Checkout isn’t connected yet. Wire it up in js/cart.js.'; }); })();
