(function () {
  var d = AT.data;
  AT.$('#past-list').innerHTML = d.past.map(function (e) {
    return '<a class="past-card" href="our-story.html#past-' + e.id + '"><img src="' + AT.IMG + e.photos[0].img + '" alt=""><div><h3>' + e.name + '</h3><p>' + e.sub + '</p><span>View photos →</span></div></a>';
  }).join('');
})();
