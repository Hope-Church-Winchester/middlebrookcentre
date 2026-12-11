// Middle Brook Centre: small enhancements. The site works without this file.
(function () {
  document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });

  var reel = document.querySelector('.mbc-reel-video');
  if (!reel) return;
  var btn = document.querySelector('.mbc-reel-toggle');
  var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var userPaused = still;

  function setState(paused) {
    btn.dataset.state = paused ? 'paused' : 'playing';
    btn.setAttribute('aria-label', paused ? 'Play video' : 'Pause video');
  }
  function play() {
    var p = reel.play();
    if (p && p.catch) p.catch(function () { setState(true); });
  }
  reel.addEventListener('playing', function () { btn.hidden = false; setState(false); });
  reel.addEventListener('pause', function () { setState(true); });
  btn.addEventListener('click', function () {
    if (reel.paused) { userPaused = false; play(); } else { userPaused = true; reel.pause(); }
  });
  // A missing or unplayable file leaves the still image and no button.
  var source = reel.querySelector('source');
  if (source) source.addEventListener('error', function () { btn.hidden = true; });

  if (still) { btn.hidden = false; setState(true); return; }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting && !userPaused) play();
        else if (!e.isIntersecting && !reel.paused) reel.pause();
      });
    }, { threshold: 0.35 }).observe(reel);
  } else if (!userPaused) { play(); }
})();
