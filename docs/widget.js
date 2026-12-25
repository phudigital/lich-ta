/* Khung lịch nhúng: một tháng và tóm tắt ngày đang chọn. Tính trên máy người xem bằng XN (lich.js). */
(function () {
  'use strict';
  var d = document, g = d.getElementById('lich'), H = XN.homNay(), Q = new URLSearchParams(location.search);
  var TEN = ['', 'Một', 'Hai', 'Ba', 'Tư', 'Năm', 'Sáu', 'Bảy', 'Tám', 'Chín', 'Mười', 'Mười Một', 'Mười Hai'];
  var SITE = 'https://www.lichxua.com/';
  function so(ten, md, min, max) { var v = parseInt(Q.get(ten), 10); return v >= min && v <= max ? v : md; }
  var m = so('month', H.m, 1, 12), y = so('year', H.y, 1900, 2100), ngayChon = so('day', H.d, 1, 31);
  while (!XN.hopLe(ngayChon, m, y)) ngayChon--;
  var chon = { d: ngayChon, m: m, y: y }, moRong = false;

  function le(n) { return n.suKien.filter(function (s) { return s.ten !== 'Ngày rằm' && s.ten !== 'Mùng 1 âm lịch'; }); }

  function luoi() {
    var t = XN.thang(m, y), o = '', i, dau = (t[0].thuSo + 6) % 7;
    for (i = 0; i < dau; i++) o += '<span></span>';
    t.forEach(function (n) {
      var l = le(n), lop = [];
      if (n.thuSo === 0 || l.some(function (s) { return s.nghi; })) lop.push('do');
      if (n.d === H.d && m === H.m && y === H.y) lop.push('nay');
      if (n.d === chon.d && m === chon.m && y === chon.y) lop.push('chon');
      if (n.al.d === 1 || n.al.d === 15) lop.push('ram');
      o += '<button type="button" data-d="' + n.d + '" class="' + lop.join(' ') + '" aria-pressed="' + (lop.indexOf('chon') >= 0) + '" aria-label="' + n.thu + ' ' + n.d + '/' + m + '/' + y + ', âm lịch ' + n.al.d + '/' + n.al.m + (l.length ? ', ' + l[0].ten : '') + '"><b>' + n.d + '</b><small>' + (n.al.d === 1 ? '1/' + n.al.m : n.al.d) + '</small>' + (n.hoangDao ? '<i></i>' : '') + '</button>';
    });
    return '<div class="luoi">' + ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].map(function (x) { return '<span class="thu">' + x + '</span>'; }).join('') + o + '</div>';
  }

  function ve() {
    var n = XN.ngay(chon.d, chon.m, chon.y), l = le(n);
    d.documentElement.setAttribute('data-hanh', n.hanh);
    g.innerHTML = '<header><a class="hieu" href="' + SITE + '" target="_blank" rel="noopener"><span aria-hidden="true">Xưa</span><span><strong>Lịch Xưa</strong><small>Âm lịch Việt Nam</small></span></a>' +
      '<nav><button type="button" data-b="-1" aria-label="Tháng trước">‹</button><button type="button" data-b="0">Nay</button><button type="button" data-b="1" aria-label="Tháng sau">›</button></nav></header>' +
      '<div class="tieu"><strong>Tháng ' + TEN[m] + ' ' + y + '</strong><span>' + n.al.d + '/' + n.al.m + (n.al.nhuan ? ' nhuận' : '') + ' âm lịch</span></div>' + luoi() +
      '<section class="tom" aria-live="polite"><div class="dau-tom"><span>' + n.d + '/' + n.m + '</span><strong>Ngày ' + n.canChi.ngay + '</strong><em class="' + (n.hoangDao ? 'tot' : '') + '">' + (n.hoangDao ? 'Hoàng đạo' : 'Hắc đạo') + '</em></div>' +
      (l.length ? '<p class="le">' + l.map(function (s) { return s.ten; }).join(' · ') + '</p>' : '') +
      '<p>Trực ' + n.truc + ' · ' + n.lucDieu + ' · ' + n.tiet + '</p>' +
      (moRong ? '<dl><dt>Giờ hoàng đạo</dt><dd>' + n.gioHD.map(function (h) { return h.chi + ' (' + h.gio.replace('-', '–') + 'h)'; }).join(', ') + '</dd><dt>Tuổi xung</dt><dd>' + n.tuoiXung.join(', ') + '</dd><dt>Sao</dt><dd>' + n.sao + '</dd>' +
        (n.ky.length ? '<dt>Ngày kỵ</dt><dd>' + n.ky.map(function (k) { return k.ten; }).join(', ') + '</dd>' : '') + '</dl>' : '') +
      '<div class="nut"><button type="button" data-mo aria-expanded="' + moRong + '">' + (moRong ? 'Thu gọn' : 'Giờ tốt, tuổi xung') + '</button><a href="' + SITE + '?day=' + n.d + '&amp;month=' + n.m + '&amp;year=' + n.y + '" target="_blank" rel="noopener">Xem đủ ngày này</a></div></section>';
  }

  /* Vẽ lại làm mất tiêu điểm bàn phím, nên đặt lại vào đúng nút vừa bấm. */
  g.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    var chonLai;
    if (b.hasAttribute('data-d')) { chon = { d: +b.dataset.d, m: m, y: y }; chonLai = '[data-d="' + chon.d + '"]'; }
    else if (b.hasAttribute('data-mo')) { moRong = !moRong; chonLai = '[data-mo]'; }
    else {
      var k = +b.dataset.b;
      if (!k) { m = H.m; y = H.y; chon = { d: H.d, m: H.m, y: H.y }; }
      else {
        var mm = m + k, yy = y; if (mm < 1) { mm = 12; yy--; } if (mm > 12) { mm = 1; yy++; }
        if (yy < 1900 || yy > 2100) return;
        m = mm; y = yy; chon = { d: 1, m: m, y: y };
      }
      chonLai = '[data-b="' + b.dataset.b + '"]';
    }
    ve(); g.querySelector(chonLai).focus({ preventScroll: true });
  });

  function baoCao() { if (window.parent !== window) window.parent.postMessage({ type: 'lta:embed-height', height: Math.ceil(g.getBoundingClientRect().height) }, '*'); }
  ve();
  if (window.ResizeObserver) new ResizeObserver(baoCao).observe(g);
  window.addEventListener('load', baoCao);
})();
