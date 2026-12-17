// Footer visitor counter: shows the site's total page views from GoatCounter.
// Needs "Allow adding visitor counts on your website" enabled in GoatCounter
// (Settings > Site). If the request fails, the counter stays hidden.
(function () {
  var el = document.querySelector('.visit-count');
  if (!el || !window.fetch) return;
  fetch('https://cricanalysis-in.goatcounter.com/counter/TOTAL.json')
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function (d) {
      if (!d || d.count === undefined) return;
      el.textContent = 'Page views: ' + d.count;
      el.hidden = false;
    })
    .catch(function () {});
})();
