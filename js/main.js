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

// PRP UNI — 솔루션 섹션: 혈관 속을 흐르는 세포(적혈구·백혈구·혈소판·골세포·근육세포·기질세포·연골세포·섬유아세포) 애니메이션
(function () {
  var wrap = document.querySelector('.vessel'), cv = wrap && wrap.querySelector('canvas.cells');
  if (!cv || !cv.getContext) return;
  var ctx = cv.getContext('2d'), S = 160, W = 0, H = 0, dpr = 1, last = 0, run = false, cells = [];
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // 혈관 중심선 (컨테이너 대비 비율 좌표): 좌하단 → 우상단
  var P = [[-0.06, 1.10], [0.25, 0.708], [0.5, 0.47], [0.75, 0.267], [1.06, -0.14]];
  var segs = [], total = 0;
  function build() {
    segs = []; total = 0;
    for (var i = 0; i < P.length - 1; i++) {
      var x0 = P[i][0] * W, y0 = P[i][1] * H, x1 = P[i + 1][0] * W, y1 = P[i + 1][1] * H, l = Math.hypot(x1 - x0, y1 - y0);
      segs.push({ x0: x0, y0: y0, x1: x1, y1: y1, l: l, s: total }); total += l;
    }
  }
  function at(t) {
    var d = t * total, k = segs.length - 1;
    for (var i = 0; i < segs.length; i++) if (d <= segs[i].s + segs[i].l) { k = i; break; }
    var g = segs[k], u = Math.max(0, Math.min(1, (d - g.s) / g.l)), dx = (g.x1 - g.x0) / g.l, dy = (g.y1 - g.y0) / g.l;
    return { x: g.x0 + (g.x1 - g.x0) * u, y: g.y0 + (g.y1 - g.y0) * u, nx: -dy, ny: dx };
  }
  function mk(fn) { var c = document.createElement('canvas'); c.width = c.height = S; var g = c.getContext('2d'); g.translate(S / 2, S / 2); fn(g, S); return c; }
  function rad(g, r, stops) { var q = g.createRadialGradient(-r * .25, -r * .3, r * .1, 0, 0, r); stops.forEach(function (s) { q.addColorStop(s[0], s[1]); }); return q; }
  var spr = {
    rbc: mk(function (g, s) {
      var r = s * .46; g.save(); g.scale(1, .86); g.beginPath(); g.arc(0, 0, r, 0, 7); g.fillStyle = rad(g, r, [[0, '#ff8f94'], [.55, '#ec3f55'], [1, '#b8142f']]); g.fill();
      g.beginPath(); g.arc(0, 0, r * .42, 0, 7); g.fillStyle = rad(g, r * .42, [[0, '#c4203a'], [1, '#e8566a']]); g.fill();
      g.lineWidth = 2.4; g.strokeStyle = 'rgba(255,255,255,.55)'; g.beginPath(); g.arc(0, 0, r - 1.5, 0, 7); g.stroke(); g.restore();
    }),
    wbc: mk(function (g, s) {
      var r = s * .48; g.beginPath(); g.arc(0, 0, r, 0, 7); g.fillStyle = rad(g, r, [[0, 'rgba(255,255,255,.95)'], [.75, 'rgba(236,236,240,.9)'], [1, 'rgba(200,200,210,.55)']]); g.fill();
      var q = r * .66; g.beginPath(); g.arc(0, 0, q, 0, 7); g.fillStyle = rad(g, q, [[0, '#e0707c'], [.6, '#b43a4c'], [1, '#7e1d33']]); g.fill();
      for (var i = 0; i < 46; i++) { var a = Math.random() * 6.28, d = Math.random() * q * .9; g.fillStyle = 'rgba(90,10,30,' + (.12 + Math.random() * .22) + ')'; g.beginPath(); g.arc(Math.cos(a) * d, Math.sin(a) * d, 1.4 + Math.random() * 2.6, 0, 7); g.fill(); }
    }),
    plt: mk(function (g, s) {
      var n = 8, R = s * .44; g.beginPath();
      for (var i = 0; i < n * 2; i++) { var a = i * Math.PI / n, r = i % 2 ? R * .42 : R; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); }
      g.closePath(); g.fillStyle = rad(g, R, [[0, '#d9dedb'], [.6, '#9aa7a2'], [1, '#6f7e79']]); g.fill();
      g.beginPath(); g.arc(0, 0, R * .3, 0, 7); g.fillStyle = 'rgba(255,255,255,.35)'; g.fill();
    }),
    osteo: mk(function (g, s) {
      var R = s * .46; g.fillStyle = '#efb3b6';
      for (var i = 0; i < 8; i++) { var a = i * .785 + .2; g.save(); g.rotate(a); g.beginPath(); g.moveTo(0, -R * .22); g.lineTo(R, 0); g.lineTo(0, R * .22); g.closePath(); g.fill(); g.restore(); }
      g.beginPath(); g.arc(0, 0, R * .5, 0, 7); g.fillStyle = rad(g, R * .5, [[0, '#f7cfd0'], [1, '#e79aa0']]); g.fill();
      g.beginPath(); g.arc(R * .06, 0, R * .26, 0, 7); g.fillStyle = rad(g, R * .26, [[0, '#e0505d'], [1, '#a61a2e']]); g.fill();
    }),
    muscle: mk(function (g, s) {
      var R = s * .48; g.beginPath(); g.moveTo(-R, R * .12); g.quadraticCurveTo(-R * .1, -R * .42, R, -R * .1); g.quadraticCurveTo(R * .1, R * .36, -R, R * .12); g.closePath();
      g.fillStyle = '#c0432f'; g.fill();
      g.beginPath(); g.ellipse(0, -R * .02, R * .3, R * .12, -.2, 0, 7); g.fillStyle = '#8c1d1d'; g.fill();
    }),
    stromal: mk(function (g, s) {
      var R = s * .48; g.rotate(-.35); g.beginPath(); g.ellipse(0, 0, R, R * .2, 0, 0, 7); g.fillStyle = '#ee9a45'; g.fill();
      g.beginPath(); g.ellipse(0, 0, R * .34, R * .1, 0, 0, 7); g.fillStyle = '#c84a2a'; g.fill();
    }),
    chondro: mk(function (g, s) {
      var r = s * .2; [[-r * .75, -r * .3], [r * .75, r * .4]].forEach(function (p) {
        g.beginPath(); g.arc(p[0], p[1], r, 0, 7); g.fillStyle = rad(g, r, [[0, '#efe6fa'], [1, '#bda7de']]); g.fill();
        g.beginPath(); g.arc(p[0] + 2, p[1] + 2, r * .3, 0, 7); g.fillStyle = '#c4354a'; g.fill();
      });
    }),
    fibro: mk(function (g, s) {
      var R = s * .44; g.rotate(-.7); g.fillStyle = '#d6d9dc';
      g.beginPath(); g.ellipse(-R * .8, 0, R * .22, R * .18, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(R * .8, 0, R * .22, R * .18, 0, 0, 7); g.fill();
      g.fillRect(-R * .8, -R * .09, R * 1.6, R * .18);
      g.beginPath(); g.arc(-R * .78, 0, R * .1, 0, 7); g.fillStyle = '#d6453f'; g.fill();
    })
  };
  var MIX = [['rbc', 12, 52], ['wbc', 3, 74], ['plt', 6, 30], ['osteo', 1, 56], ['muscle', 1, 70], ['stromal', 1, 66], ['chondro', 1, 52], ['fibro', 1, 60]];
  function seed() {
    cells = [];
    MIX.forEach(function (m) {
      for (var i = 0; i < m[1]; i++) cells.push({
        k: m[0], t: Math.random(), off: (Math.random() * 2 - 1) * .62, sp: .018 + Math.random() * .02,
        sz: m[2] * (.8 + Math.random() * .5), rot: Math.random() * 6.28, rs: (Math.random() - .5) * .9, ph: Math.random() * 6.28, z: .55 + Math.random() * .45
      });
    });
    cells.sort(function (a, b) { return a.z - b.z; });
  }
  function size() {
    var r = wrap.getBoundingClientRect(); dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = r.width; H = r.height; cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); build();
  }
  function draw(dt) {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
    var u = W / 1920, hw = 0.14 * W;
    for (var i = 0; i < cells.length; i++) {
      var c = cells[i]; c.t += c.sp * dt; if (c.t > 1.04) { c.t = -0.04; c.off = (Math.random() * 2 - 1) * .62; } c.rot += c.rs * dt; c.ph += dt * 1.6;
      var p = at(Math.max(0, Math.min(1, c.t))), x = p.x + p.nx * c.off * hw, y = p.y + p.ny * c.off * hw, d = c.sz * u * 1.55 * c.z;
      var edge = Math.min(1, Math.max(0, c.t) * 14, Math.max(0, 1.04 - c.t) * 14);
      ctx.save(); ctx.translate(x, y); ctx.rotate(c.k === 'rbc' ? -.5 + Math.sin(c.ph) * .35 : c.rot);
      if (c.k === 'rbc') ctx.scale(1, .62 + .38 * Math.abs(Math.cos(c.ph * .7)));
      ctx.globalAlpha = (.55 + .45 * c.z) * edge; ctx.drawImage(spr[c.k], -d / 2, -d / 2, d, d); ctx.restore();
    }
  }
  function frame(ts) { if (!run) return; var dt = Math.min(.05, (ts - last) / 1000 || 0); last = ts; draw(dt); requestAnimationFrame(frame); }
  size(); seed(); draw(0);
  window.addEventListener('resize', function () { size(); draw(0); });
  if (reduce || !('IntersectionObserver' in window)) return;
  new IntersectionObserver(function (e) { var on = e[0].isIntersecting; if (on && !run) { run = true; last = performance.now(); requestAnimationFrame(frame); } else if (!on) run = false; }, { threshold: 0.05 }).observe(wrap);
})();
