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
