// CELL MOVER — 제품 구성: 마우스 위치 확대(돋보기) + 번호 ↔ 구성품 목록 연동
document.querySelectorAll('.pi').forEach(function (pi) {
  var img = pi.querySelector('img'), lens = pi.querySelector('.lens'), Z = 2.4;
  if (!img || !lens) return;
  lens.style.backgroundImage = 'url("' + img.getAttribute('src') + '")';
  pi.addEventListener('mousemove', function (e) {
    if (e.target.classList.contains('mk')) { pi.classList.remove('zoom'); return; }
    var r = img.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    if (x < 0 || y < 0 || x > r.width || y > r.height) { pi.classList.remove('zoom'); return; }
    var nw = img.naturalWidth, nh = img.naturalHeight, s = Math.min(r.width / nw, r.height / nh);
    var dw = nw * s, dh = nh * s, ox = (r.width - dw) / 2, oy = (r.height - dh) / 2;
    pi.classList.add('zoom');
    lens.style.left = x + 'px'; lens.style.top = y + 'px';
    lens.style.backgroundSize = (dw * Z) + 'px ' + (dh * Z) + 'px';
    lens.style.backgroundPosition = (-(x - ox) * Z + 100) + 'px ' + (-(y - oy) * Z + 100) + 'px';
  });
  pi.addEventListener('mouseleave', function () { pi.classList.remove('zoom'); });
});
function link(i, on) {
  document.querySelectorAll('[data-i="' + i + '"]').forEach(function (el) { el.classList.toggle('on', on); });
}
document.querySelectorAll('.mk, .parts-list li').forEach(function (el) {
  el.addEventListener('mouseenter', function () { link(el.dataset.i, true); });
  el.addEventListener('mouseleave', function () { link(el.dataset.i, false); });
});

// HOME — 유니 한눈에 보기: 유튜브 자동재생(음소거·반복). file:// 로 열면 유튜브가 임베드를 거부(오류 153)하므로 포스터 링크만 둔다.
(function () {
  var box = document.querySelector('.video[data-yt]');
  if (!box || location.protocol === 'file:') return;
  var id = box.getAttribute('data-yt'), f = document.createElement('iframe');
  f.src = 'https://www.youtube.com/embed/' + id + '?autoplay=1&mute=1&loop=1&playlist=' + id +
          '&playsinline=1&rel=0&modestbranding=1&origin=' + encodeURIComponent(location.origin);
  f.title = 'PRP UNI 소개 영상';
  f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
  f.referrerPolicy = 'strict-origin-when-cross-origin';
  f.setAttribute('allowfullscreen', '');
  box.appendChild(f);
  box.classList.add('is-live');
})();

// PRP UNI — 솔루션 섹션: 혈관 안쪽(먼 곳)에서 앞쪽 열린 곳으로 흐르는 입체 세포
// (적혈구·백혈구·혈소판·골세포·근육세포·기질세포·연골세포·섬유아세포만)
(function () {
  var wrap = document.querySelector('.vessel'), cv = wrap && wrap.querySelector('canvas.cells'), vimg = wrap && wrap.querySelector('img.v-bg');
  if (!cv || !cv.getContext) return;
  var ctx = cv.getContext('2d'), S = 256, W = 0, H = 0, dpr = 1, last = 0, run = false, cells = [];
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // 혈관 중심선: [x, y, 반폭, 크기] (이미지 비율 좌표) — t=0 안쪽(먼 곳, 우상단) → t=1 앞쪽 열린 곳(좌하단)
  var P = [[1.02, .075, .030, .20], [.86, .09, .040, .26], [.72, .115, .055, .36], [.60, .17, .075, .50], [.49, .27, .100, .66],
           [.39, .41, .135, .82], [.30, .57, .170, 1.00], [.22, .75, .205, 1.20], [.14, .95, .240, 1.40], [.07, 1.14, .260, 1.55]];
  var segs = [], total = 0;
  function build() {
    segs = []; total = 0;
    for (var i = 0; i < P.length - 1; i++) {
      var a = P[i], b = P[i + 1], l = Math.hypot((b[0] - a[0]) * W, (b[1] - a[1]) * W * 0 + (b[1] - a[1]) * H);
      segs.push({ a: a, b: b, l: l, s: total }); total += l;
    }
  }
  function at(t) {
    var d = Math.max(0, Math.min(1, t)) * total, k = segs.length - 1;
    for (var i = 0; i < segs.length; i++) if (d <= segs[i].s + segs[i].l) { k = i; break; }
    var g = segs[k], u = Math.max(0, Math.min(1, (d - g.s) / g.l)), a = g.a, b = g.b;
    var dx = (b[0] - a[0]) * W, dy = (b[1] - a[1]) * H, L = Math.hypot(dx, dy) || 1;
    return { x: (a[0] + (b[0] - a[0]) * u) * W, y: (a[1] + (b[1] - a[1]) * u) * H, nx: -dy / L, ny: dx / L,
             hw: (a[2] + (b[2] - a[2]) * u) * W, sc: a[3] + (b[3] - a[3]) * u };
  }
  function mk(fn) { var c = document.createElement('canvas'); c.width = c.height = S; var g = c.getContext('2d'); g.translate(S / 2, S / 2); fn(g, S); return c; }
  function orb(g, cx, cy, r, c0, c1, c2) {   // 광택 있는 구
    var q = g.createRadialGradient(cx - r * .34, cy - r * .38, r * .08, cx, cy, r);
    q.addColorStop(0, c0); q.addColorStop(.55, c1); q.addColorStop(1, c2);
    g.fillStyle = q; g.beginPath(); g.arc(cx, cy, r, 0, 7); g.fill();
  }
  function gloss(g, cx, cy, r, a) {          // 반사광
    var q = g.createRadialGradient(cx - r * .38, cy - r * .46, 0, cx - r * .38, cy - r * .46, r * .55);
    q.addColorStop(0, 'rgba(255,255,255,' + a + ')'); q.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = q; g.beginPath(); g.arc(cx, cy, r, 0, 7); g.fill();
  }
  function rim(g, cx, cy, r, col) {           // 하단 우측 림 라이트
    var q = g.createRadialGradient(cx, cy, r * .72, cx, cy, r);
    q.addColorStop(0, 'rgba(255,255,255,0)'); q.addColorStop(1, col);
    g.fillStyle = q; g.beginPath(); g.arc(cx, cy, r, 0, 7); g.fill();
  }
  function shadow(g, b, dy, col) { g.shadowColor = col || 'rgba(90,10,25,.32)'; g.shadowBlur = b; g.shadowOffsetY = dy; }
  function noshadow(g) { g.shadowColor = 'transparent'; g.shadowBlur = 0; g.shadowOffsetY = 0; }
  var spr = {
    rbc: mk(function (g, s) {
      var r = s * .40; shadow(g, 16, 8);
      orb(g, 0, 0, r, '#ff8c92', '#e63b50', '#8e0f26'); noshadow(g);
      // 오목한 중앙
      var d = g.createRadialGradient(r * .12, r * .16, r * .05, 0, 0, r * .52);
      d.addColorStop(0, 'rgba(255,120,130,.75)'); d.addColorStop(.6, 'rgba(176,22,48,.55)'); d.addColorStop(1, 'rgba(120,8,28,.15)');
      g.save(); g.scale(1, .9); g.fillStyle = d; g.beginPath(); g.arc(0, 0, r * .52, 0, 7); g.fill(); g.restore();
      g.strokeStyle = 'rgba(255,205,208,.55)'; g.lineWidth = 3; g.beginPath(); g.arc(0, 0, r * .98, 3.5, 4.9); g.stroke();
      rim(g, 0, 0, r, 'rgba(255,150,150,.38)'); gloss(g, 0, 0, r, .5);
    }),
    wbc: mk(function (g, s) {
      var r = s * .42; shadow(g, 18, 8, 'rgba(120,90,130,.3)');
      orb(g, 0, 0, r, '#ffffff', '#f1eaf3', '#cfc3d6'); noshadow(g);
      for (var i = 0; i < 70; i++) {            // 표면 돌기
        var a = i * 2.399, d = Math.sqrt(i / 70) * r * .93, x = Math.cos(a) * d, y = Math.sin(a) * d, b = 5 + (i % 4);
        var q = g.createRadialGradient(x - b * .3, y - b * .3, 0, x, y, b); q.addColorStop(0, 'rgba(255,255,255,.95)'); q.addColorStop(1, 'rgba(205,190,214,.35)');
        g.fillStyle = q; g.beginPath(); g.arc(x, y, b, 0, 7); g.fill();
      }
      [[-.2, -.08, .3], [.16, .1, .27], [-.02, .24, .22]].forEach(function (n) {     // 다엽핵
        orb(g, n[0] * r, n[1] * r, n[2] * r, '#f6a0b2', '#c7405e', '#7d1a36');
      });
      rim(g, 0, 0, r, 'rgba(190,160,215,.45)'); gloss(g, 0, 0, r, .55);
    }),
    plt: mk(function (g, s) {
      var R = s * .44, n = 9; shadow(g, 12, 6, 'rgba(30,50,45,.35)');
      g.beginPath();
      for (var i = 0; i < n * 2; i++) { var a = i * Math.PI / n - 1.57, rr = i % 2 ? R * .5 : R, r2 = i % 2 ? rr : rr; g.lineTo(Math.cos(a) * r2, Math.sin(a) * r2); }
      g.closePath();
      var q = g.createRadialGradient(-R * .3, -R * .35, R * .05, 0, 0, R);
      q.addColorStop(0, '#eef2ef'); q.addColorStop(.5, '#a9b6b0'); q.addColorStop(1, '#63726d'); g.fillStyle = q; g.lineJoin = 'round'; g.lineWidth = 10; g.strokeStyle = '#8a9a94'; g.stroke(); g.fill(); noshadow(g);
      orb(g, 0, 0, R * .5, '#f4f7f5', '#b5c1bb', '#74837d'); gloss(g, 0, 0, R * .5, .6);
    }),
    osteo: mk(function (g, s) {
      var R = s * .46; shadow(g, 14, 7);
      g.fillStyle = '#eeb1b5';
      for (var i = 0; i < 9; i++) { g.save(); g.rotate(i * .698 + .2); g.beginPath(); g.moveTo(0, -R * .2); g.quadraticCurveTo(R * .5, -R * .08, R, 0); g.quadraticCurveTo(R * .5, R * .08, 0, R * .2); g.closePath(); g.fill(); g.restore(); }
      noshadow(g); orb(g, 0, 0, R * .56, '#fde0e1', '#f0a4ab', '#d46f7b');
      orb(g, R * .05, R * .02, R * .30, '#ff7d86', '#d02a40', '#7e0e24'); gloss(g, 0, 0, R * .56, .5);
    }),
    muscle: mk(function (g, s) {
      var R = s * .48; shadow(g, 14, 7);
      g.beginPath(); g.moveTo(-R, R * .14); g.bezierCurveTo(-R * .3, -R * .5, R * .35, -R * .5, R, -R * .12); g.bezierCurveTo(R * .35, R * .34, -R * .35, R * .46, -R, R * .14); g.closePath();
      var q = g.createLinearGradient(0, -R * .5, 0, R * .45); q.addColorStop(0, '#e9694f'); q.addColorStop(.5, '#c0402f'); q.addColorStop(1, '#8a1d1c'); g.fillStyle = q; g.fill(); noshadow(g);
      g.save(); g.rotate(-.18); g.scale(1.6, 1); orb(g, 0, 0, R * .2, '#d4565f', '#9b2230', '#5e0e1c'); g.restore();
      g.strokeStyle = 'rgba(255,220,205,.45)'; g.lineWidth = 3; g.beginPath(); g.moveTo(-R * .85, R * .05); g.bezierCurveTo(-R * .3, -R * .38, R * .3, -R * .4, R * .8, -R * .13); g.stroke();
    }),
    stromal: mk(function (g, s) {
      var R = s * .48; g.rotate(-.35); shadow(g, 14, 7, 'rgba(120,60,10,.32)');
      var q = g.createLinearGradient(0, -R * .25, 0, R * .25); q.addColorStop(0, '#f9c777'); q.addColorStop(.55, '#ee9a3c'); q.addColorStop(1, '#c46a1c');
      g.fillStyle = q; g.beginPath(); g.ellipse(0, 0, R, R * .24, 0, 0, 7); g.fill(); noshadow(g);
      g.save(); g.scale(1.9, 1); orb(g, 0, 0, R * .13, '#ef8167', '#c4452c', '#7c1f14'); g.restore();
      g.strokeStyle = 'rgba(255,240,205,.6)'; g.lineWidth = 3; g.beginPath(); g.ellipse(0, -R * .04, R * .88, R * .17, 0, 3.3, 5.9); g.stroke();
    }),
    chondro: mk(function (g, s) {
      var r = s * .2; shadow(g, 14, 7, 'rgba(90,60,140,.32)');
      [[-r * .8, -r * .35], [r * .8, r * .45]].forEach(function (p) {
        orb(g, p[0], p[1], r * 1.18, '#fbf7ff', '#cdb7e8', '#8d73bd');
      }); noshadow(g);
      [[-r * .8, -r * .35], [r * .8, r * .45]].forEach(function (p) {
        orb(g, p[0] + r * .12, p[1] + r * .1, r * .38, '#ff7f8c', '#cc2f47', '#80122a'); gloss(g, p[0], p[1], r * 1.18, .55);
      });
    }),
    fibro: mk(function (g, s) {
      var R = s * .44; g.rotate(-.7); shadow(g, 14, 7, 'rgba(70,80,90,.32)');
      var q = g.createLinearGradient(0, -R * .3, 0, R * .3); q.addColorStop(0, '#f3f5f6'); q.addColorStop(.6, '#bcc3c8'); q.addColorStop(1, '#8a949b');
      g.fillStyle = q; g.beginPath(); g.ellipse(-R * .78, -R * .08, R * .26, R * .22, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(-R * .78, R * .1, R * .24, R * .2, 0, 0, 7); g.fill();
      g.beginPath(); g.ellipse(R * .8, 0, R * .24, R * .24, 0, 0, 7); g.fill(); g.fillRect(-R * .8, -R * .11, R * 1.6, R * .22); noshadow(g);
      orb(g, -R * .76, 0, R * .1, '#ff8a8f', '#d6343f', '#85142a');
      g.strokeStyle = 'rgba(255,255,255,.7)'; g.lineWidth = 3; g.beginPath(); g.moveTo(-R * .6, -R * .06); g.lineTo(R * .6, -R * .06); g.stroke();
    })
  };
  // [종류, 개수, 기본 크기(px, 1920폭 기준)]
  var MIX = [['rbc', 8, 132], ['wbc', 3, 172], ['plt', 6, 88], ['osteo', 1, 160], ['muscle', 1, 190], ['stromal', 1, 190], ['chondro', 1, 150], ['fibro', 1, 170]];
  function seed() {
    cells = [];
    MIX.forEach(function (m) {
      for (var i = 0; i < m[1]; i++) cells.push({
        k: m[0], t: Math.random(), off: (Math.random() * 2 - 1) * .7, sp: .034 + Math.random() * .03,
        sz: m[2] * (.85 + Math.random() * .3), rot: Math.random() * 6.28, rs: (Math.random() - .5) * 1.1, ph: Math.random() * 6.28
      });
    });
  }
  function size() {
    var r = wrap.getBoundingClientRect(); dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = r.width; H = r.height; cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); build();
  }
  function draw(dt) {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.globalCompositeOperation = 'source-over'; ctx.clearRect(0, 0, W, H);
    var u = W / 1920, order = [];
    for (var i = 0; i < cells.length; i++) {
      var c = cells[i], p0 = at(c.t);
      c.t += c.sp * dt * (.55 + .9 * Math.max(0, c.t)); if (c.t > 1.06) { c.t = -0.02; c.off = (Math.random() * 2 - 1) * .7; }
      c.rot += c.rs * dt; c.ph += dt * 1.4; order.push(c);
    }
    order.sort(function (a, b) { return a.t - b.t; });      // 먼 곳 먼저, 가까운 것을 위에
    for (var j = 0; j < order.length; j++) {
      var c = order[j], p = at(c.t), x = p.x + p.nx * c.off * p.hw, y = p.y + p.ny * c.off * p.hw, d = c.sz * u * p.sc;
      var edge = Math.min(1, Math.max(0, c.t + .02) * 12, Math.max(0, 1.06 - c.t) * 14);
      ctx.save(); ctx.translate(x, y);
      ctx.rotate(c.k === 'rbc' ? -.6 + Math.sin(c.ph) * .4 : c.rot);
      if (c.k === 'rbc') ctx.scale(1, .55 + .45 * Math.abs(Math.cos(c.ph * .6)));
      ctx.globalAlpha = Math.min(1, (.5 + .6 * c.t)) * edge; ctx.drawImage(spr[c.k], -d / 2, -d / 2, d, d); ctx.restore();
    }
    // 혈관 모양으로만 보이게 (혈관 밖으로 나가지 않도록)
    if (vimg && vimg.complete && vimg.naturalWidth) { ctx.globalCompositeOperation = 'destination-in'; ctx.globalAlpha = 1; ctx.drawImage(vimg, 0, 0, W, H); ctx.globalCompositeOperation = 'source-over'; }
  }
  function frame(ts) { if (!run) return; var dt = Math.min(.05, (ts - last) / 1000 || 0); last = ts; draw(dt); requestAnimationFrame(frame); }
  size(); seed(); draw(0);
  if (vimg && !vimg.complete) vimg.addEventListener('load', function () { draw(0); });
  window.addEventListener('resize', function () { size(); draw(0); });
  if (reduce || !('IntersectionObserver' in window)) return;
  new IntersectionObserver(function (e) { var on = e[0].isIntersecting; if (on && !run) { run = true; last = performance.now(); requestAnimationFrame(frame); } else if (!on) run = false; }, { threshold: 0.05 }).observe(wrap);
})();

// CELL MOVER — 턴어라운드 이미지 4컷이 전부 보이면 왼쪽부터 순서대로 등장
(function () {
  var box = document.querySelector('.turn-card');
  if (!box || !('IntersectionObserver' in window) || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
  box.classList.add('turn-anim');
  new IntersectionObserver(function (e, o) { if (e[0].isIntersecting) { box.classList.add('in'); o.disconnect(); } }, { threshold: 0.7 }).observe(box);
})();

// 영상: 화면에 보일 때만 재생(보이지 않으면 멈춤). '사용 후' 영상은 보일 때마다 처음부터 재생
(function () {
  var vids = document.querySelectorAll('video.autovid');
  if (!vids.length) return;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) { Array.prototype.forEach.call(vids, function (v) { v.removeAttribute('autoplay'); v.pause(); }); return; }
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      var v = e.target;
      if (e.isIntersecting) {
        if (v.classList.contains('mode-vid') && v.dataset.seen !== '1') { try { v.currentTime = 0; } catch (x) {} }
        v.dataset.seen = '1';
        var p = v.play(); if (p && p.catch) p.catch(function () {});
      } else { v.pause(); v.dataset.seen = v.classList.contains('mode-vid') ? '0' : '1'; }
    });
  }, { threshold: 0.35 });
  Array.prototype.forEach.call(vids, function (v) { io.observe(v); });
})();

// PRP UNI — 선택 이유 카드 번호(01·02·03) 카운트업
(function () {
  var nums = document.querySelectorAll('.why-no');
  if (!nums.length || !('IntersectionObserver' in window) || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  var io = new IntersectionObserver(function (es, o) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      var el = e.target, to = parseInt(el.getAttribute('data-n'), 10), t0 = null;
      o.unobserve(el);
      function step(t) { if (!t0) t0 = t; var p = Math.min(1, (t - t0) / 900); el.textContent = pad(Math.round(to * (1 - Math.pow(1 - p, 3)))); if (p < 1) requestAnimationFrame(step); }
      requestAnimationFrame(step);
    });
  }, { threshold: 0.6 });
  Array.prototype.forEach.call(nums, function (el) { el.setAttribute('data-n', parseInt(el.textContent, 10)); el.textContent = '00'; io.observe(el); });
})();

// 홈 — 신의료기술 현황 숫자 카운트업
(function () {
  var nums = document.querySelectorAll('.stat-num');
  if (!nums.length || !('IntersectionObserver' in window) || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
  var io = new IntersectionObserver(function (es, o) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      var el = e.target, to = parseInt(el.getAttribute('data-to'), 10), t0 = null;
      o.unobserve(el);
      function step(t) { if (!t0) t0 = t; var p = Math.min(1, (t - t0) / 1200); el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); }
      requestAnimationFrame(step);
    });
  }, { threshold: 0.6 });
  Array.prototype.forEach.call(nums, function (el) { el.textContent = '0'; io.observe(el); });
})();

// 홈 — 적응증 카드가 스크롤하면 하나씩 올라옴
(function () {
  var cards = document.querySelectorAll('.ind-card');
  if (!cards.length || !('IntersectionObserver' in window) || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
  document.documentElement.classList.add('js-reveal');
  var io = new IntersectionObserver(function (es, o) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      o.unobserve(e.target);
      e.target.classList.add('in');
    });
  }, { threshold: 0.18, rootMargin: '0px 0px -8% 0px' });
  Array.prototype.forEach.call(cards, function (c) { io.observe(c); });
})();

// PRP UNI — 시술과정: 스크롤을 내리는 만큼 01→02→03→04 가 차례로 등장 (문구는 그대로, 효과만)
(function () {
  var sec = document.querySelector('section.process');
  var box = sec && sec.querySelector('.p-steps');
  if (!box) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var canPin = window.matchMedia && window.matchMedia('(min-width: 901px) and (min-height: 680px)').matches;
  if (canPin) {
    sec.classList.add('proc-pin'); box.classList.add('proc-scroll'); box.setAttribute('data-s', '1');
    var tick = false;
    var update = function () {
      tick = false;
      var r = sec.getBoundingClientRect(), run = r.height - window.innerHeight;
      var p = run > 0 ? Math.min(1, Math.max(0, -r.top / run)) : 0;
      var s = p >= 0.62 ? 4 : p >= 0.40 ? 3 : p >= 0.17 ? 2 : 1;
      if (box.getAttribute('data-s') !== String(s)) box.setAttribute('data-s', String(s));
    };
    window.addEventListener('scroll', function () { if (!tick) { tick = true; requestAnimationFrame(update); } }, { passive: true });
    window.addEventListener('resize', update);
    update();
    return;
  }
  if (!('IntersectionObserver' in window)) return;
  box.classList.add('proc-anim');
  new IntersectionObserver(function (e, o) { if (e[0].isIntersecting) { box.classList.add('in'); o.disconnect(); } }, { threshold: 0.4 }).observe(box);
})();
