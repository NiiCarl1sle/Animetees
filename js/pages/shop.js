(function () {
  var d = AT.data;
  AT.$('#drops-list').innerHTML = d.drops.map(AT.dropRow).join('') + AT.soonCard();
  AT.$('#arcs').innerHTML = d.collections.map(function (a) {
    return '<a class="arc" href="collection.html?c=' + a.id + '" style="--c:' + a.color + '"><span class="jp">' + a.jp + '</span><h3>' + a.name + '</h3><p>' + a.desc + '</p></a>';
  }).join('');
})();
