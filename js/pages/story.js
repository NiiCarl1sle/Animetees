AT.$('#past-events').innerHTML = AT.data.past.map(function (e) {
  return '<article class="event-block" id="past-' + e.id + '"><div class="eyebrow">Past event · ' + e.sub + '</div><h3>' + e.name + '</h3><p>' + e.desc + '</p><div class="gallery">' +
    e.photos.map(function (p) { return '<button type="button" data-photo="' + p.img + '" data-caption="' + p.label + '" style="background-image:linear-gradient(transparent 60%,rgba(0,0,0,.65)),url(' + AT.IMG + p.img + ')">' + p.label + '</button>'; }).join('') + '</div></article>';
}).join('');
if (location.hash) { var t = document.getElementById(location.hash.slice(1)); if (t) setTimeout(function () { t.scrollIntoView(); }, 0); }
