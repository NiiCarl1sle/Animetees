(function () {
  var d = AT.data;
  AT.$('#home-drops').innerHTML = d.drops.map(AT.dropCard).join('');
  AT.$('#home-soon').innerHTML = AT.soonCard();
  AT.$('#home-looks').innerHTML = d.looks.slice(0, 2).map(AT.lookTile).join('');
  AT.$('#home-past').innerHTML = [['nightout', 'event-stage.webp'], ['nightout', 'event-cosplay.webp'], ['arena', 'event-booth.webp']].map(function (x) {
    return '<a href="our-story.html#past-' + x[0] + '"><img src="' + AT.IMG + x[1] + '" alt="" loading="lazy"></a>';
  }).join('');
})();
