// Client-side filter for the homepage list. The list works without this script.
(function () {
  var form = document.querySelector('.filters');
  if (!form) return;
  var cards = Array.prototype.slice.call(document.querySelectorAll('.game-card'));
  var q = form.querySelector('#f-q');
  var sport = form.querySelector('#f-sport');
  var status = form.querySelector('#f-status');
  var count = form.querySelector('.count');
  var empty = document.querySelector('.no-results');

  // Restore filters from the URL so filtered views can be shared.
  var params = new URLSearchParams(location.search);
  q.value = params.get('q') || '';
  sport.value = params.get('sport') || '';
  status.value = params.get('status') || '';

  function apply() {
    var text = q.value.trim().toLowerCase();
    var shown = 0;
    cards.forEach(function (c) {
      var ok = (!text || c.dataset.search.indexOf(text) !== -1) &&
               (!sport.value || (' ' + c.dataset.sports).indexOf(' ' + sport.value + ' ') !== -1) &&
               (!status.value || c.dataset.status === status.value);
      c.hidden = !ok;
      if (ok) shown++;
    });
    count.textContent = shown + (shown === 1 ? ' game' : ' games');
    empty.hidden = shown !== 0;
    var p = new URLSearchParams();
    if (q.value) p.set('q', q.value);
    if (sport.value) p.set('sport', sport.value);
    if (status.value) p.set('status', status.value);
    var s = p.toString();
    history.replaceState(null, '', s ? '?' + s : location.pathname);
  }

  form.addEventListener('input', apply);
  form.addEventListener('submit', function (e) { e.preventDefault(); });
  form.hidden = false;
  apply();
})();
