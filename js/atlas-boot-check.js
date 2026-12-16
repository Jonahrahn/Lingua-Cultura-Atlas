// Without the map library (offline, or a blocked CDN) nothing else can run.
// Say so plainly instead of leaving the spinner up forever.
if (typeof L === 'undefined') {
  (function () {
    var o = document.getElementById('loadingOverlay');
    var t = document.getElementById('loadingText');
    if (o) {
      o.setAttribute('aria-busy', 'false');
      o.classList.add('loading-overlay--error');
    }
    if (t) {
      t.innerHTML = 'The map could not load. Check your internet connection or content blocker, then ' +
        '<button type="button" class="loading-retry" onclick="location.reload()">try again</button>.';
    }
    var s = document.getElementById('searchInput');
    if (s) s.disabled = true;
  })();
}
