(function () {
  var T = AT.data.tickets, sel = 0, qty = 1;
  var types = AT.$('#ticket-types'), buy = AT.$('#buy'), note = AT.$('#checkout-note'), form = AT.$('#checkout-form');
  function paint() {
    types.innerHTML = T.map(function (t, i) {
      return '<label class="ticket-option' + (i === sel ? ' is-on' : '') + '"><input type="radio" name="ticket" value="' + i + '"' + (i === sel ? ' checked' : '') + '><div>' + t.name + '<small>' + t.note + '</small></div><span class="p">GHS ' + t.price + '</span></label>';
    }).join('');
    AT.$('#qty-value').textContent = qty; AT.$('#qty-minus').disabled = qty <= 1; AT.$('#qty-plus').disabled = qty >= 10;
    buy.textContent = 'Buy ticket — GHS ' + (T[sel].price * qty).toLocaleString('en-US');
  }
  types.addEventListener('change', function (e) { sel = +e.target.value; paint(); });
  AT.$('#qty-minus').addEventListener('click', function () { qty = Math.max(1, qty - 1); paint(); });
  AT.$('#qty-plus').addEventListener('click', function () { qty = Math.min(10, qty + 1); paint(); });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var n = AT.$('#f-name'), m = AT.$('#f-email');
    var ne = n.value.trim() ? '' : 'Enter your name.';
    var me = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(m.value) ? '' : 'Enter a valid email address, like name@example.com.';
    AT.$('#f-name-err').textContent = ne; AT.$('#f-email-err').textContent = me;
    if (ne || me) return;
    /* TODO: start the Paystack payment here (amount = T[sel].price * qty). */
    note.className = 'note ok'; note.textContent = 'Details look good. Payment isn’t connected yet, so nothing was charged.';
  });
  paint();
})();
