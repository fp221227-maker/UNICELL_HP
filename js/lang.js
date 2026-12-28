/* 언어 전환 (KO / EN / JA / ZH / ID / TH)
   - 한국어는 번역 스크립트를 불러오지 않습니다. 다른 언어를 고르면 그때 Google 번역 모듈을 불러와 페이지 전체를 번역합니다.
   - 공유 링크: ?lang=en  (예: prp-uni.html?lang=en) */
(function () {
  var PAGE = 'ko', CK = 'googtrans';
  var wrap = document.querySelector('.lang-menu-wrap');

  function getCookie(n) {
    var m = document.cookie.match(new RegExp('(?:^|; )' + n + '=([^;]*)'));
    return m ? decodeURIComponent(m[1]) : '';
  }
  function setCookie(v) {
    var base = CK + '=' + v + '; path=/; max-age=31536000';
    document.cookie = base;
    document.cookie = base + '; domain=' + location.hostname;
  }
  function clearCookie() {
    var old = CK + '=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT; max-age=0';
    document.cookie = old;
    document.cookie = old + '; domain=' + location.hostname;
    document.cookie = old + '; domain=.' + location.hostname;
  }
  function langFromCookie() {
    var p = getCookie(CK).split('/');
    return p[2] && p[2] !== PAGE ? p[2] : PAGE;
  }

  // ?lang=xx 로 들어오면 쿠키에 반영하고 주소에서는 지웁니다.
  var q = location.search.match(/[?&]lang=([\w-]+)/);
  if (q) {
    var want = q[1];
    if (want === PAGE) clearCookie(); else setCookie('/' + PAGE + '/' + want);
    try { history.replaceState(null, '', location.pathname + location.search.replace(/([?&])lang=[\w-]+&?/, '$1').replace(/[?&]$/, '') + location.hash); } catch (e) {}
  }
  var cur = langFromCookie();

  if (wrap) {
    var btn = wrap.querySelector('.lang-btn'), label = wrap.querySelector('.lang-cur');
    var opts = wrap.querySelectorAll('.lang-option');
    Array.prototype.forEach.call(opts, function (a) {
      var on = a.getAttribute('data-lang') === cur;
      a.classList.toggle('on', on);
      if (on && label) label.textContent = a.getAttribute('data-label');
      a.addEventListener('click', function (e) {
        e.preventDefault();
        var l = a.getAttribute('data-lang');
        if (l === cur) { wrap.classList.remove('is-open'); return; }
        if (l === PAGE) clearCookie(); else setCookie('/' + PAGE + '/' + l);
        location.reload();
      });
    });
    btn.addEventListener('click', function () {
      var open = wrap.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.addEventListener('click', function (e) {
      if (!wrap.contains(e.target)) { wrap.classList.remove('is-open'); btn.setAttribute('aria-expanded', 'false'); }
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') wrap.classList.remove('is-open'); });
  }

  if (cur !== PAGE) {
    window.googleTranslateElementInit = function () {
      new google.translate.TranslateElement({ pageLanguage: PAGE, includedLanguages: 'en,ja,zh-CN,id,th', autoDisplay: false }, 'google_translate_element');
    };
    var s = document.createElement('script');
    s.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
    s.async = true;
    document.head.appendChild(s);
  }
})();
