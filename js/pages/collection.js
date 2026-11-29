(function () {
  var d = AT.data, id = new URLSearchParams(location.search).get('c'), pick = {};
  var item = d.drops.concat(d.collections).filter(function (x) { return x.id === id; })[0];
  var root = AT.$('#collection');
  if (!item) { root.innerHTML = '<h1 class="collection-title">Not found</h1><p class="lede">We couldn’t find that collection. <a href="shop.html">Back to the shop</a>.</p>'; return; }
  document.title = item.name + ' — Anime Tees';
  function product(pid) {
    var p = d.products[pid]; pick[pid] = pick[pid] || 'M';
    var buy = p.price
      ? '<div class="price">GHS ' + AT.fmt(p.price) + '</div><div class="sizes" role="group" aria-label="Size">' + d.sizes.map(function (z) { return '<button type="button" data-size="' + z + '" aria-pressed="' + (pick[pid] === z) + '">' + z + '</button>'; }).join('') + '</div><button class="btn" type="button" data-add>Add to bag ↗</button>'
      : '<div class="price price--tbd">Price on release</div><a class="btn btn-ghost" href="our-story.html#join">Get notified ↗</a>';
    return '<article class="product" data-id="' + pid + '"><div class="product-img" style="background:' + p.bg + '"><img src="' + AT.IMG + p.img + '" alt="' + p.name + '"></div><h3>' + p.name + '</h3><p>' + p.blurb + '</p>' + buy + '</article>';
  }
  root.innerHTML = '<div class="eyebrow">' + (item.tag || 'Collection') + '</div>' + (item.jp ? '<div class="collection-kicker" style="--c:' + item.color + '">' + item.jp + '</div>' : '') + '<h1 class="collection-title">' + item.name + '</h1><p class="lede">' + item.desc + '</p>' +
    (item.products.length ? '<div class="product-grid">' + item.products.map(product).join('') + '</div>' : '<div class="soon-box"><p>This collection is coming soon. Join the community to hear first when it drops.</p><a class="btn" href="our-story.html#join">Join the community ↗</a></div>');
  root.addEventListener('click', function (e) {
    var card = e.target.closest('.product'); if (!card) return; var pid = card.dataset.id;
    var s = e.target.closest('[data-size]');
    if (s) { pick[pid] = s.dataset.size; AT.$$('[data-size]', card).forEach(function (b) { b.setAttribute('aria-pressed', b === s); }); }
    var a = e.target.closest('[data-add]');
    if (a) { AT.cart.add(pid, pick[pid]); a.textContent = 'Added ✓'; a.disabled = true; setTimeout(function () { a.textContent = 'Add to bag ↗'; a.disabled = false; }, 1600); }
  });
})();
