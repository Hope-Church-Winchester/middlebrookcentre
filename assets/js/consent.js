// Middle Brook Centre: cookie choice and Google Analytics.
// Analytics loads only after a visitor accepts, and only on middlebrookcentre.org
// (never on the github.io preview), so test visits don't reach the reports.
(function () {
  var ID = 'G-LPNHEMQH9F';
  var KEY = 'mbc-analytics';
  var LIVE = /(^|\.)middlebrookcentre\.org$/.test(location.hostname);
  var me = document.currentScript;
  var privacy = (me && me.getAttribute('data-privacy')) || '/privacy/';
  var loaded = false;
  var banner;

  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  function load() {
    if (loaded || !LIVE) return;
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('consent', 'default', {
      ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'granted'
    });
    window.gtag('js', new Date());
    window.gtag('config', ID, { allow_google_signals: false, allow_ad_personalization_signals: false });
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
    document.head.appendChild(s);
  }

  function clearCookies() {
    document.cookie.split(';').forEach(function (c) {
      var name = c.split('=')[0].trim();
      if (!/^_ga/.test(name)) return;
      ['', location.hostname, '.' + location.hostname.replace(/^www\./, '')].forEach(function (d) {
        document.cookie = name + '=; Max-Age=0; path=/' + (d ? '; domain=' + d : '');
      });
    });
  }

  function choose(v) {
    set(v);
    hide();
    if (v === 'granted') { load(); return; }
    if (loaded) window.gtag('consent', 'update', { analytics_storage: 'denied' });
    clearCookies();
  }

  function build() {
    banner = document.createElement('section');
    banner.className = 'mbc-cookies';
    banner.setAttribute('aria-label', 'Cookie choice');
    banner.innerHTML =
      '<p class="mbc-cookies-text"><strong>Can we use analytics cookies?</strong> ' +
      'They show us how people find and use this site, so we can improve it. We only set them if you say yes. ' +
      '<a href="' + privacy + '">Privacy and cookies</a></p>' +
      '<div class="mbc-cookies-actions">' +
      '<button type="button" class="mbc-cookies-yes">Accept analytics</button>' +
      '<button type="button" class="mbc-cookies-no">No thanks</button></div>';
    banner.querySelector('.mbc-cookies-yes').addEventListener('click', function () { choose('granted'); });
    banner.querySelector('.mbc-cookies-no').addEventListener('click', function () { choose('denied'); });
    document.body.appendChild(banner);
  }

  function show() { if (!banner) build(); banner.hidden = false; }
  function hide() { if (banner) banner.hidden = true; }

  document.querySelectorAll('[data-cookie-settings]').forEach(function (b) {
    b.addEventListener('click', function () { show(); banner.querySelector('button').focus(); });
  });

  var choice = get();
  if (choice === 'granted') load();
  else if (choice !== 'denied') show();
})();
