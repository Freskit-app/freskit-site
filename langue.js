// Choix de la langue : français par défaut (Québec), mémorisé si possible.
(function () {
  var ok = ['fr', 'en', 'es'];
  var saved = null;
  try { saved = localStorage.getItem('freskit-langue'); } catch (e) {}
  var q = new URLSearchParams(location.search).get('lang');
  var lang = ok.indexOf(q) >= 0 ? q : ok.indexOf(saved) >= 0 ? saved : 'fr';
  function set(l) {
    document.documentElement.lang = l;
    document.querySelectorAll('.langs button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.lang === l)); });
    var t = document.querySelector('meta[name="titre-' + l + '"]');
    if (t) document.title = t.content;
    try { localStorage.setItem('freskit-langue', l); } catch (e) {}
  }
  set(lang);
  document.addEventListener('click', function (e) {
    var b = e.target.closest('.langs button');
    if (b) set(b.dataset.lang);
  });
})();
