/* cart.js — bag state (saved in localStorage) + bag dialog rendering */
window.AT = window.AT || {};
(function () {
  var KEY = 'animetees.bag', items = [];
  try { items = JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { items = []; }
  var fmt = function (n) { return n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); };
  AT.fmt = fmt;
  function save() { try { localStorage.setItem(KEY, JSON.stringify(items)); } catch (e) {} }
  function total() { return items.reduce(function (a, b) { return a + b.price; }, 0); }
  function render() {
    var c = items.length, t = total();
    document.querySelectorAll('[data-cart-count]').forEach(function (b) { b.textContent = c; b.hidden = !c; });
    document.querySelectorAll('[data-cart-count-text]').forEach(function (b) { b.textContent = c; });
    var body = document.getElementById('bag-items'); if (!body) return;
    document.getElementById('bag-title').textContent = 'Your bag · ' + c + (c === 1 ? ' item' : ' items');
    body.innerHTML = c ? items.map(function (x, i) {
      return '<div class="bag-item"><div class="thumb" style="background:' + x.bg + '"><img src="' + AT.IMG + x.img + '" alt=""></div><div><h3>' + x.name + '</h3><small>Size ' + x.size + ' · Qty 1</small><div class="price">GHS ' + fmt(x.price) + '</div><button type="button" data-remove="' + i + '">Remove</button></div></div>';
    }).join('') : '<p class="bag-empty">Your bag is empty. Browse the shop to add a piece.</p>';
    document.getElementById('bag-subtotal').textContent = 'GHS ' + fmt(t);
    var over = AT.data.freeShippingOver;
    document.getElementById('bag-ship').textContent = t >= over ? 'Free standard shipping applied' : (t ? 'Add GHS ' + fmt(over - t) + ' more for free standard shipping' : '');
    var live = document.getElementById('live'); if (live) live.textContent = 'Bag has ' + c + (c === 1 ? ' item' : ' items') + ', subtotal GHS ' + fmt(t);
  }
  AT.cart = {
    add: function (id, size) { var p = AT.data.products[id]; items.push({ id: id, name: p.name, size: size, price: p.price, img: p.img, bg: p.bg }); save(); render(); },
    remove: function (i) { items.splice(i, 1); save(); render(); },
    render: render
  };
})();
