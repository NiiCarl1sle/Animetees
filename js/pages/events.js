(function () {
  var d = AT.data;
  AT.$('#past-list').innerHTML = d.past.map(function (e) {
    return '<a class="past-card" href="our-story.html#past-' + e.id + '"><img src="' + AT.IMG + e.photos[0].img + '" alt=""><div><h3>' + e.name + '</h3><p>' + e.sub + '</p><span>View photos →</span></div></a>';
  }).join('');
  var target = new Date(d.event.date).getTime(), els = ['d', 'h', 'm', 's'].map(function (k) { return AT.$('#cd-' + k); });
  function tick() {
    var t = Math.max(0, target - Date.now()), p = function (n) { return String(n).padStart(2, '0'); };
    els[0].textContent = Math.floor(t / 864e5); els[1].textContent = p(Math.floor(t % 864e5 / 36e5));
    els[2].textContent = p(Math.floor(t % 36e5 / 6e4)); els[3].textContent = p(Math.floor(t % 6e4 / 1e3));
  }
  tick(); setInterval(tick, 1000);
})();
