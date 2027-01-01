/* Giao diện: mỗi khối <div data-xn="ten"> trong trang được dựng thành một công cụ. Mọi phép tính chạy trên máy người xem. */
(function () {
  'use strict';
  var d = document, H = XN.homNay(), Q = {}, nut = '<button type="button" class="nut';
  /* Hình nằm cạnh tệp này: tranh/*.svg (con giáp) và cu-do/*.svg (cụ đồ). CU là các hình cụ đã có, BAI là dáng riêng của từng bài (dáng đầu bài, dáng ô lời), dung.mjs điền; hình chưa có thì chỗ đó giữ cuốn sách. */
  var GOC = d.currentScript ? d.currentScript.src.replace(/[^\/]*$/, '') : '/', CU = [/*CU*/], BAI = {/*BAI*/};
  /* Ứng dụng (app.lichxua.com, cong-cu/dung-app.mjs) có lớp ung-dung ở thẻ html: bỏ phần khung blog. TRANG là địa chỉ để chép và chia sẻ, trong ứng dụng thì trỏ về trang trên web. */
  var APP = d.documentElement.classList.contains('ung-dung'), TRANG = d.documentElement.getAttribute('data-www') || location.href.split(/[?#]/)[0];
  var CON = ['chuot', 'trau', 'ho', 'meo', 'rong', 'ran', 'ngua', 'de', 'khi', 'ga', 'cho', 'lon'], kho = {};
  location.search.slice(1).split('&').forEach(function (p) { var i = p.indexOf('='); if (i > 0) Q[p.slice(0, i)] = decodeURIComponent(p.slice(i + 1).replace(/\+/g, ' ')); });
  function $(s, g) { return (g || d).querySelector(s); }
  function $$(s, g) { return [].slice.call((g || d).querySelectorAll(s)); }
  function hai(n) { return (n < 10 ? '0' : '') + n; }
  function so(v) { return parseInt(v, 10) || 0; }
  function docNgay(s) { var m = /^(\d{1,2})[-\/](\d{1,2})[-\/](\d{4})$/.exec(s || ''); return m && XN.hopLe(+m[1], +m[2], +m[3]) && +m[3] >= 1900 && +m[3] <= 2100 ? { d: +m[1], m: +m[2], y: +m[3] } : null; }
  function iso(n) { return n.y + '-' + hai(n.m) + '-' + hai(n.d); }
  function tuIso(s) { var p = (s || '').split('-'); return docNgay(p[2] + '-' + p[1] + '-' + p[0]); }
  function tenAm(a) { return (a.d <= 10 ? 'mùng ' + a.d : 'ngày ' + a.d) + ' tháng ' + (a.m === 1 ? 'Giêng' : a.m === 12 ? 'Chạp' : a.m) + (a.nhuan ? ' nhuận' : ''); }
  function ngan(n) { return n.d + '/' + n.m + '/' + n.y; }
  function lk(n) { return '/?ngay=' + n.d + '-' + n.m + '-' + n.y; }
  function cach(n) { return XN.jd(n.d, n.m, n.y) - XN.jd(H.d, H.m, H.y); }
  function noi(k) { return k === 0 ? 'Hôm nay' : k === 1 ? 'Ngày mai' : k === -1 ? 'Hôm qua' : k > 0 ? 'Còn ' + k + ' ngày' : 'Đã qua ' + -k + ' ngày'; }
  function hoa(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function chep(b, t) {
    var cu = b.innerHTML; function xong() { if (b.textContent === 'Đã chép') return; b.textContent = 'Đã chép'; setTimeout(function () { b.innerHTML = cu; }, 1600); }
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(t).then(xong);
    var a = d.createElement('textarea'); a.value = t; d.body.appendChild(a); a.select(); try { d.execCommand('copy'); xong(); } catch (e) {} a.remove();
  }
  /* Dữ liệu trên link của một công cụ (quy định ở LK, cong-cu-tinh.js). Link kiểu # mở khi trang đang mở sẵn thì trình duyệt không tải lại, nên tự tải. */
  function docLk(ten) {
    if (XN.cc.LK[ten][0] === '#') window.addEventListener('hashchange', function () { if (Object.keys(XN.cc.docLk(ten, location)).length) location.reload(); });
    return XN.cc.docLk(ten, location);
  }
  function duongLk(ten, x) { return TRANG + XN.cc.vietLk(ten, x); }
  function nutLk(ten, lay, sau) { var h = d.createElement('div'); h.className = 'hang cc-nut'; h.innerHTML = nut + '" data-lk>Chép link kết quả</button>'; sau.parentNode.insertBefore(h, sau.nextSibling); $('button', h).onclick = function () { chep(this, duongLk(ten, lay())); }; }
  var danhGia = XN.danhGia;
  /* Lời nói ngày so với mệnh người xem: x có qh, hanh (của ngày), menh (của người) */
  function noiMenh(x) {
    var me = 'mệnh ' + x.menh + ' của bạn';
    return { sinh: 'Ngày ' + x.hanh + ' sinh ' + me, cung: 'Ngày ' + x.hanh + ', cùng mệnh với bạn', nguoiKhac: hoa(me) + ' khắc được ngày ' + x.hanh, nguoiSinh: hoa(me) + ' sinh ngày ' + x.hanh + ', người bị hao', khac: 'Ngày ' + x.hanh + ' khắc ' + me }[x.qh];
  }
  /* Số màu in của tranh theo nhận định: 4 tốt, 2 tốt vừa, 1 bình thường, 0 nên tránh */
  function soMau(g) { return g.lop === 'tot' ? 4 : g.lop === 'xau' ? 0 : g.hop.length >= 2 ? 2 : 1; }
  var NOI = {
    4: ['ngay-tot', 'Ngày này hợp nhiều việc. Bạn chọn giờ tốt bên dưới cho tiện.', 'dvxc'],
    2: ['ngay-thuong', 'Ngày này hợp vài việc. Bạn xem mục Nên làm bên dưới trước khi chọn.', 'dv'],
    1: ['ngay-thuong', 'Việc hằng ngày cứ làm như thường. Việc lớn thì xem thêm ngày khác.', 'v'],
    0: ['ngay-tranh', 'Việc lớn nên để ngày khác. Việc hằng ngày vẫn làm như thường.', '']
  };
  function anhCon(nam, w) { return '<img src="' + GOC + 'tranh/' + CON[(nam + 8) % 12] + '.svg" alt="" width="' + w + '" height="' + Math.round(w * .8) + '" loading="lazy">'; }
  /* Bộ icon Đông Hồ: tranh/icon/<tên>.svg, vẽ bằng cong-cu/ve-icon.mjs */
  function ic(t, w) { return '<img class="ic" src="' + GOC + 'tranh/icon/' + t + '.svg" alt="" width="' + (w || 32) + '" height="' + (w || 32) + '">'; }
  function canh(t, r, c, lop) { return '<img' + (lop ? ' class="' + lop + '"' : '') + ' src="' + GOC + 'tranh/canh/' + t + '.svg" alt="" width="' + r + '" height="' + c + '">'; }
  var HANH = { Kim: 'kim', 'Mộc': 'moc', 'Thủy': 'thuy', 'Hỏa': 'hoa', 'Thổ': 'tho' };
  var LE = [[/Giao thừa/, 'trong'], [/Nguyên Đán|Mùng [23] Tết/, 'banh-chung'], [/Dương lịch/, 'lich-nam'], [/ông Táo/, 'hoa'], [/Thần Tài/, 'li-xi'], [/Trung Thu/, 'den-long'], [/Hùng Vương|Quốc khánh|Giải phóng|Văn hóa/, 'trong'], [/Phật Đản|Vu Lan|Liệt sĩ/, 'hoa-sen'], [/Nhà giáo/, 'but-nghien'], [/Đoan Ngọ|Hàn thực/, 'chuyen-lang'], [/[Rr]ằm/, 'mat-trang'], [/Mùng 1/, 'van-khan'], [/./, 'lich-thang']];
  function icLe(t) { return LE.filter(function (x) { return x[0].test(t); })[0][1]; }
  function dongLe(n, k) { var t = n.suKien[0].ten; return '<li><a href="' + lk(n) + '">' + ic(icLe(t), 40) + '<span><b>' + t + '</b><small>' + n.thu + ', ' + n.d + '/' + n.m + (n.al.d === 1 || n.al.d === 15 ? '' : ', âm ' + n.al.d + '/' + n.al.m) + '</small></span>' + (k == null ? '' : '<em>' + (k === 0 ? 'Hôm nay' : k === 1 ? 'Ngày mai' : 'Còn ' + k + ' ngày') + '</em>') + '</a></li>'; }
  function napTranh(g) {
    $$('[data-tranh]', g).forEach(function (o) {
      var t = o.dataset.tranh; function dat(s) { if (o.dataset.tranh === t) { o.innerHTML = s; o.classList.add('in'); setTimeout(function () { o.classList.remove('in'); }, 1200); } }
      if (kho[t]) return dat(kho[t]);
      fetch(GOC + 'tranh/' + t + '.svg').then(function (r) { if (!r.ok) throw 0; return r.text(); }).then(function (s) { dat(kho[t] = s.replace(/<style>[^]*?<\/style>/, '')); }).catch(function () {});
    });
  }
  /* Chưa có hình cu-do/ thì dùng ông Đồ bản nét (tranh/canh/cu-*.svg) */
  var VE = { khan: 'chong-gay', tet: 'chong-gay', 'khong-thay': 'chong-gay', 'ngay-tot': 'chi-tay', 'ngay-thuong': 'uong-che', 'ngay-tranh': 'uong-che', cho: 'uong-che' };
  /* Rê chuột vào cụ thì đổi sang bản cười lớn cu-do/cuoi/ (cong-cu/ve-cuoi.mjs). Dáng khấn và tưởng nhớ giữ nguyên nét mặt. */
  var NGHIEM = /^(khan|tuong-nho)$/;
  function cuCuoi(o, i, ten) {
    var goc = i.getAttribute('src'), cuoi = GOC + 'cu-do/cuoi/cu-do-' + ten + '.svg', vao = 0, hen;
    o.addEventListener('pointerenter', function () { clearTimeout(hen); vao = 1; var n = new Image(); n.onload = function () { if (vao) i.src = cuoi; }; n.src = cuoi; });
    o.addEventListener('pointerleave', function (e) { hen = setTimeout(function () { vao = 0; i.src = goc; }, e.pointerType === 'mouse' ? 0 : 1400); });
  }
  /* Cụ đứng trong cảnh làng: gói vào nhóm .ong để cử động, thêm sẵn miệng cười lớn (ẩn tới khi rê chuột) */
  var MIENG = '<g class="ong-cuoi"><path d="M281 172Q300 167 319 172Q314 196 300 198Q286 196 281 172Z" fill="#d2391f" stroke="#1b1a18" stroke-width="5" stroke-linejoin="round"/><path d="M291 191Q300 181 309 191Q300 198 291 191Z" fill="#f2a08e"/></g>';
  function ongSong(v) {
    var o = $('#lg-ong', v); if (!o) return;
    var g = d.createElementNS(o.namespaceURI, 'g'); g.setAttribute('class', 'ong');
    while (o.firstChild) g.appendChild(o.firstChild);
    g.insertAdjacentHTML('beforeend', MIENG); o.appendChild(g);
  }
  /* Hình cụ đồ chỉ tải khi sắp cuộn tới, chỗ đã chừa sẵn nên trang không nhảy */
  function napCu(g) {
    $$('.cu[data-cu]:not(.co)', g).forEach(function (o) {
      var co = CU.indexOf(o.dataset.cu) >= 0; if (!co && o.parentNode.classList.contains('bai-dau')) return;
      var i = new Image(); i.alt = ''; i.width = 640; i.height = 800; i.loading = o.closest('.bai-dau') ? 'eager' : 'lazy'; i.decoding = 'async'; i.onerror = function () { i.remove(); o.classList.remove('co'); };
      i.src = GOC + (co ? 'cu-do/cu-do-' + o.dataset.cu + '.svg' : 'tranh/canh/cu-' + (VE[o.dataset.cu] || 'doc-sach') + '.svg'); o.appendChild(i); o.classList.add('co');
      if (co && !NGHIEM.test(o.dataset.cu)) cuCuoi(o, i, o.dataset.cu);
    });
  }
  /* Ô lời cụ giữa bài: tư thế theo câu đang nói (hoặc ghi rõ "::: cu-do ten-tu-the"), hai ô trong một bài không trùng nhau */
  var TU = [['ngay-tranh', /tránh|kiêng|kỵ|đừng|không nên|xung/i], ['khan', /khấn|thắp hương|bàn thờ|mâm cúng/i], ['tet', /Tết|giao thừa|mùng 1|lì xì/], ['cho', /còn .{0,12}ngày|đợi|chờ|sát ngày/i], ['ngay-tot', /ngày tốt|ngày đẹp|giờ tốt|hoàng đạo|hợp tuổi/i], ['giup-tra-lich', /tra|xem|đổi ngày|bảng|công cụ/i], ['ngay-thuong', /./]];
  function loiCu() {
    var dung = {}, b = (BAI[location.pathname.replace(/.*\/|\.html$/g, '')] || []).slice(), h = $('.trang-bai .bai-dau .cu');
    if (h && b[0]) h.dataset.cu = b[0];
    $$('.ghi-chu.cu-do').forEach(function (o) {
      var c = o.textContent, t = o.dataset.tu, s = d.createElement('span');
      if (!t && b[1]) { t = b[1]; b[1] = ''; }
      if (!t) TU.some(function (x) { if (x[1].test(c) && !dung[x[0]]) { t = x[0]; return true; } });
      t = t || 'ngay-thuong'; dung[t] = 1; s.className = 'cu'; s.dataset.cu = t; o.insertBefore(s, o.firstChild);
    });
  }
  /* Danh sách bài: tranh nhỏ của bài (data-anh, bản 480px trong bai-viet/nho/), chưa có thì hình nhỏ theo nơi trong làng. Cuối bài: lời dặn của ông Đồ và công cụ hợp với bài (window.LANG_DAN do theme đặt). */
  function quanhLang() {
    var T = [['Văn khấn', 'khan'], ['Tết 2027', 'tet'], ['Xem ngày', 'viec'], ['Lễ tết', 'le'], ['Kiến thức lịch', 'hoc'], ['Nếp nhà', 'nep'], ['Món xưa', 'mon'], ['Áo xưa', 'ao'], ['Nghề xưa', 'nghe'], ['Trò chơi và hội làng', 'hoi'], ['Chữ nghĩa', 'chu'], ['Đất và người', 'dat']];
    $$('.ds-bai article').forEach(function (a) { var n = $('.nhan-bai', a), t = n ? n.textContent.split('|') : []; T.some(function (x) { if (t.indexOf(x[0]) >= 0) { a.className = 'o-' + x[1]; return true; } });
      if (!a.dataset.anh) return; var i = new Image(), dau_ = d.body.classList.contains('trang-ds') && a === a.parentNode.firstElementChild; i.alt = ''; i.width = 480; i.height = 270; i.loading = 'lazy'; i.decoding = 'async'; i.className = 'anh-nho'; i.onerror = function () { i.remove(); a.classList.remove('co-anh'); };
      if (dau_) { i.loading = 'eager'; i.decoding = 'auto'; i.fetchPriority = 'high'; i.src = a.dataset.anh; } else i.src = a.dataset.anh.replace(/(\/bai-viet\/)([\w-]+\.webp)$/, '$1nho/$2'); a.insertBefore(i, a.firstChild); a.classList.add('co-anh'); });
    var o = window.LANG_DAN, b = $('.trang-bai .than-bai'); if (!o || !b) return;
    var h = d.createElement('div'); h.className = 'dan'; h.innerHTML = '<span class="cu" data-cu="' + (o[1] === 'khan' ? 'khan' : 'ngay-tot') + '"></span><div><p class="loi"><b>Ông Đồ Nghiên dặn:</b> ' + o[3] + '</p><a class="nut chinh" href="' + o[4] + '">' + o[5] + '</a></div>';
    b.parentNode.insertBefore(h, b.nextSibling);
  }
  /* Cảnh làng đầu trang chủ: nạp một lần, đổi ngày thì chỉ đổi số cờ kéo lên (data-co, cùng số với màu tranh) */
  function canhLang(k) {
    var o = $('[data-canh]'), v = o && $('.canh-ve', o); if (o) o.dataset.co = k; if (!v) return;
    if (v.dataset.nap) return; v.dataset.nap = 1;
    fetch(GOC + 'tranh/lang.svg').then(function (r) { if (!r.ok) throw 0; return r.text(); }).then(function (s) { v.innerHTML = s; ongSong(v); }).catch(function () {});
  }
  function trang(n) {
    var k = (n.al.d - 1) / 29.53, a = 21, c = a * Math.cos(2 * Math.PI * k), len = k < .5;
    return '<svg class="trang" viewBox="0 0 50 50" width="34" height="34" aria-hidden="true"><circle cx="25" cy="25" r="22" fill="#1b1a18"/><path fill="#f3b61f" d="M25 4a21 21 0 0 ' + (len ? 1 : 0) + ' 0 42a' + Math.abs(c).toFixed(1) + ' 21 0 0 ' + (len === (c > 0) ? 0 : 1) + ' 0-42z"/></svg>';
  }

  function toLich(n) {
    var g = danhGia(n), k = soMau(g), le = n.suKien.map(function (s) { return s.ten; }).join(' · '), do_ = n.thuSo === 0 || n.suKien.some(function (s) { return s.nghi; });
    return '<div class="to' + (do_ ? ' do' : '') + '" data-hanh="' + n.hanh + '" data-muc="' + k + '"><div class="to-gay"><span>Tháng ' + n.m + '</span><i></i><i></i><span>' + n.y + '</span></div>' +
      '<div class="to-ngay"><div class="to-duong"><p class="to-thu">' + n.thu + '</p><p class="to-so">' + n.d + '</p><span>tháng ' + n.m + '</span></div>' +
      '<div class="to-am"><small>Âm lịch</small><b>' + n.al.d + '</b><span>tháng ' + (n.al.m === 1 ? 'Giêng' : n.al.m === 12 ? 'Chạp' : n.al.m) + (n.al.nhuan ? ' nhuận' : '') + '</span></div></div>' + (le ? '<p class="to-le">' + le + '</p>' : '') +
      '<figure class="to-tranh"><div class="tranh" data-tranh="' + CON[n.chi] + '" data-mau="' + k + '"></div><figcaption>' + trang(n) + '<strong>Ngày ' + n.canChi.ngay + ' <small>(' + n.napAm + ')</small></strong></figcaption></figure>' +
      '<div class="to-kq" title="Tranh càng nhiều màu, cờ làng kéo càng nhiều thì ngày càng hợp nhiều việc."><span class="dau ' + g.lop + '">' + g.ten + '</span><span class="muc-in" aria-hidden="true">' + ['d', 'v', 'x', 'c'].map(function (m) { return '<i' + (NOI[k][2].indexOf(m) >= 0 ? ' class="' + m + '"' : '') + '></i>'; }).join('') + '</span></div>' + gioTo(n) +
      '<div class="to-cu"><span class="cu" data-cu="' + NOI[k][0] + '"></span><p>' + NOI[k][1] + '</p></div>' +
      '<dl><div><dt>Tháng</dt><dd>' + n.canChi.thang + '</dd></div><div><dt>Năm</dt><dd>' + n.canChi.nam + '</dd></div><div><dt>Tiết khí</dt><dd>' + n.tiet + '</dd></div></dl></div>';
  }
  /* Giờ hoàng đạo kèm can chi, in thẳng trên tờ lịch; xem hôm nay thì ghi thêm giờ hiện tại. Can giờ tính từ can giờ Tý đầu ngày; từ 23 giờ là giờ Tý của ngày sau nên can cộng 12. */
  function gioTo(n) {
    var can = ['Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu', 'Kỷ', 'Canh', 'Tân', 'Nhâm', 'Quý'], dau = can.indexOf(n.gioDau.split(' ')[0]), bay = XN.homNay(),
      nay = n.d === bay.d && n.m === bay.m && n.y === bay.y, k = nay ? Math.floor(((bay.h + 1) % 24) / 2) : -1, khuya = nay && bay.h === 23;
    var chiSo = n.lucNham.map(function (h) { return h.chi; });
    return '<div class="to-gio"' + (nay ? ' data-gio="' + n.d + '-' + n.m + '-' + n.y + '"' : '') + '><p><span>Giờ hoàng đạo</span>' + (nay ? '<b>Giờ hiện tại: ' + can[(dau + (khuya ? 12 : k)) % 10] + ' ' + chiSo[k] + '</b>' : '') + '</p><ul>' +
      n.gioHD.map(function (h) { var i = chiSo.indexOf(h.chi); return '<li' + (i === k && !khuya ? ' class="nay"' : '') + '><small>' + can[(dau + i) % 10] + '</small><b>' + h.chi + '</b><span>' + h.gio.replace('-', '–') + 'h</span></li>'; }).join('') + '</ul></div>';
  }
  /* Trang mở lâu thì giờ hiện tại và ô giờ đang chạy tự đổi theo */
  function nhipGio() {
    $$('.to-gio[data-gio]').forEach(function (e) { var x = docNgay(e.dataset.gio), h = x && gioTo(XN.ngay(x.d, x.m, x.y)); if (h && h !== e.outerHTML) e.outerHTML = h; });
  }
  setInterval(nhipGio, 20000);
  d.addEventListener('visibilitychange', function () { if (!d.hidden) nhipGio(); });
  /* Ba tấm gập dưới tờ lịch: lúc đóng vẫn thấy icon của việc hợp, việc tránh; mở ra mới đọc chữ */
  var moTam = {}; /* thẻ việc nào đang mở, giữ khi đổi ngày */
  d.addEventListener('toggle', function (e) { var t = e.target; if (t.matches && t.matches('details.tam')) moTam[t.dataset.tam] = t.open; }, true);
  function chiTiet(n) {
    var g = danhGia(n), bon = [['Loại ngày', n.hoangDao ? 'Hoàng đạo' : 'Hắc đạo'], ['Trực', n.truc], ['Sao', n.sao], ['Mệnh', n.hanh]];
    /* Cặp tranh đôi "nên, kiêng": em bé ôm cá chép và em bé đội lá sen trú mưa (cong-cu/ve-doi.mjs) */
    function tam(lop, hinh, ten, kh, tenViec, trong) {
      return '<details class="tam ' + lop + '" data-tam="' + lop + '"' + (moTam[lop] ? ' open' : '') + '><summary><img src="' + GOC + 'tranh/doi/' + hinh + '2.svg" alt="" width="140" height="140"><h2>' + ten + '</h2></summary>' +
        (kh.length ? '<ul>' + kh.map(function (v, i) { return '<li><a href="/p/xem-ngay-tot.html?viec=' + v + '">' + ic(v, 20) + '<span>' + tenViec[i] + '</span></a></li>'; }).join('') + '</ul>' : '<p>' + trong + '</p>') + '</details>';
    }
    return '<div class="doi">' + tam('nen', 'hop', 'Nên làm', g.kh, g.hop, 'Không có việc nào nổi bật hơn cả.') +
      tam('ky', 'tranh', 'Nên tránh', g.kk, g.ky, 'Không có việc nào phải kiêng riêng.') + '</div>' +
      '<details class="gap"' + (APP ? ' open' : '') + '><summary><img src="' + GOC + 'tranh/' + CON[n.chi] + '.svg" alt="" width="64" height="51"><b>Chi tiết ngày ' + n.canChi.ngay + '</b><span class="gap-mo"></span><span class="bon">' +
      bon.map(function (x) { return '<span><small>' + x[0] + '</small>' + x[1] + '</span>'; }).join('') + '</span></summary><dl class="ct8">' +
      [['loai-ngay', 'Loại ngày', (n.hoangDao ? 'Hoàng đạo' : 'Hắc đạo') + ' (' + n.than + ')'], ['truc', 'Trực', n.truc], ['sao', 'Sao', n.sao + ' (' + { good: 'tốt', bad: 'xấu', mixed: 'tốt xấu tùy việc' }[n.saoLoai] + '). ' + n.saoY],
        ['ngay-ky', 'Ngày kỵ', n.ky.length ? n.ky.map(function (k) { return '<b>' + k.ten + '</b>: tránh ' + k.tranh.join(', '); }).join('<br>') : 'Không phạm ngày kỵ nào trong bảng'],
        ['tuoi-xung', 'Tuổi xung', 'Tuổi ' + n.xung + ', nặng nhất là ' + n.tuoiXung.join(', ')], [HANH[n.hanh], 'Ngũ hành', n.napAm + ' (mệnh ' + n.hanh + ')'],
        ['dong-cong', 'Đổng Công', { good: 'Tốt', bad: 'Chưa tốt', mixed: 'Cân nhắc' }[n.dongCong.muc]], ['luc-dieu', 'Lục diệu', n.lucDieu + '. ' + n.lucDieuY]]
        .map(function (r) { return '<div>' + ic(r[0], 44) + '<dt>' + r[1] + '</dt><dd>' + r[2] + '</dd></div>'; }).join('') + '</dl><p class="mo">Mỗi cách xem có thể cho kết quả khác nhau. Mục "Nên làm" cộng điểm từ trực, sao, hoàng đạo, Đổng Công và ngày tốt tương truyền của Trạng Trình, rồi bỏ việc phạm ngày kỵ.</p></details>';
  }

  /* Một ô ngày, dùng cho lịch tháng và dải lịch tuần; thu là chữ thứ in đầu ô (chỉ dải tuần). */
  function oLich(n, chon, thu) {
    var le = n.suKien.filter(function (s) { return s.ten !== 'Ngày rằm' && s.ten !== 'Mùng 1 âm lịch'; }), nay = n.d === H.d && n.m === H.m && n.y === H.y;
    return '<a href="' + lk(n) + '" data-d="' + n.d + '" data-n="' + n.d + '-' + n.m + '-' + n.y + '" data-nh="' + n.hanh + '" data-dc="' + n.dongCong.muc + '" class="' + [n.thuSo === 0 || le.some(function (s) { return s.nghi; }) ? 'cn' : '', nay ? 'nay' : '', chon && chon.d === n.d && chon.m === n.m && chon.y === n.y ? 'chon' : '', n.al.d === 1 || n.al.d === 15 ? 'ram' : '', danhGia(n).lop === 'tot' ? 'dep' : ''].join(' ') +
      '" aria-label="' + n.thu + ' ' + ngan(n) + ', âm lịch ' + n.al.d + '/' + n.al.m + (le.length ? ', ' + le[0].ten : '') + '">' + (thu ? '<span>' + thu + '</span>' : '') + '<b>' + (thu && n.d === 1 ? '1/' + n.m : n.d) + '</b><small>' + (n.al.d === 1 ? '1/' + n.al.m + (n.al.nhuan ? 'n' : '') : n.al.d) + '</small>' + (n.hoangDao ? '<i title="Hoàng đạo"></i>' : '') + (le.length ? '<em>' + le[0].ten + '</em>' : '') + '</a>';
  }
  function luoi(m, y, chon) {
    var t = XN.thang(m, y), o = '', i, dau = (t[0].thuSo + 6) % 7;
    for (i = 0; i < dau; i++) o += '<span class="tr"></span>';
    t.forEach(function (n) { o += oLich(n, chon); });
    return '<div class="luoi"><span class="dt">T2</span><span class="dt">T3</span><span class="dt">T4</span><span class="dt">T5</span><span class="dt">T6</span><span class="dt">T7</span><span class="dt cn">CN</span>' + o + '</div>';
  }
  /* Dải ngày dưới chân ông Đồ: nhiều ngày, vuốt, lăn chuột hoặc kéo để xem tiếp; tới gần mép thì nối thêm. */
  function daiNgay(khung, bam) {
    var THU = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'], DAU = XN.jd(1, 1, 1900), CUOI = XN.jd(31, 12, 2100), tu = 0, den = -1, c = null, keo = null, vuaKeo = false;
    khung.innerHTML = '<div class="tuan"><div class="tuan-hang"><button type="button" data-t="-1" aria-label="Cuộn về các ngày trước">‹</button><div class="luoi"></div><button type="button" data-t="1" aria-label="Cuộn tới các ngày sau">›</button></div>' +
      '<p class="chu-giai"><span><i class="dep"></i>Ngày tốt</span><span><i></i>Hoàng đạo</span><b data-th></b><a href="/p/lich-thang.html">Cả tháng ›</a></p></div>';
    var hang = $('.luoi', khung), nhan = $('[data-th]', khung);
    function o(a, b) {
      var h = '', j, x, n;
      for (j = a; j <= b; j++) { x = XN.tuJd(j); n = XN.ngay(x.d, x.m, x.y); h += oLich(n, c, THU[(n.thuSo + 6) % 7]); }
      return h.split('<a ').join('<a tabindex="-1" draggable="false" ');
    }
    var an = chuThich(d.body, hang);
    hang.addEventListener('pointerdown', an); hang.addEventListener('wheel', an, { passive: true });
    function oNgayDo(x) { return $('a[data-n="' + x.d + '-' + x.m + '-' + x.y + '"]', hang); }
    /* Mọi lần cuộn bằng máy đều dừng đúng mép ô, không ô nào bị cắt ngang. */
    function buoc() { return hang.children[0].getBoundingClientRect().width + 2; }
    function soO() { return Math.round((hang.clientWidth + 2) / buoc()); }
    function toiO(i, em) {
      var k = hang.children, o = k[Math.max(0, Math.min(k.length - 1, i))];
      hang.scrollTo({ left: o.offsetLeft - k[0].offsetLeft, behavior: em && !matchMedia('(prefers-reduced-motion: reduce)').matches ? 'smooth' : 'auto' });
    }
    function thangGiua() {
      var oDau = hang.firstElementChild; if (!oDau) return;
      var rong = oDau.offsetWidth + 2, i = Math.floor((hang.scrollLeft + hang.clientWidth / 2) / rong), a = hang.children[Math.max(0, Math.min(hang.children.length - 1, i))], x = a && docNgay(a.dataset.n);
      if (x) nhan.textContent = 'Tháng ' + x.m + '/' + x.y;
    }
    /* du: khoảng còn lại tối thiểu ở mỗi mép; thiếu thì nối thêm một tháng ngày. */
    function noi(du) {
      var k, rong, cu = hang.scrollLeft; du = du || hang.clientWidth * 1.2;
      if (hang.scrollLeft < du && tu > DAU) {
        k = Math.max(DAU, tu - 30); rong = hang.scrollWidth; hang.insertAdjacentHTML('afterbegin', o(k, tu - 1)); tu = k;
        var them = hang.scrollWidth - rong; hang.scrollLeft = cu + them; if (keo) keo.trai += them;
      } else if (hang.scrollLeft > hang.scrollWidth - hang.clientWidth - du && den < CUOI) {
        k = Math.min(CUOI, den + 30); hang.insertAdjacentHTML('beforeend', o(den + 1, k)); den = k;
      }
    }
    function dua(a, em) {
      var i = [].indexOf.call(hang.children, a) - Math.floor((soO() - 1) / 2);
      toiO(i, em && Math.abs(i * buoc() - hang.scrollLeft) < hang.clientWidth);
    }
    function chon(x) {
      c = x; var j = XN.jd(c.d, c.m, c.y), moi = j < tu || j > den, a;
      if (moi) { tu = Math.max(DAU, j - 30); den = Math.min(CUOI, j + 60); hang.innerHTML = o(tu, den); }
      $$('a.chon, a[tabindex="0"]', hang).forEach(function (e) { e.classList.remove('chon'); e.tabIndex = -1; });
      a = oNgayDo(c); if (!a) return;
      a.classList.add('chon'); a.tabIndex = 0;
      var trai = a.offsetLeft - hang.offsetLeft - hang.scrollLeft;
      if (moi || trai < 0 || trai + a.offsetWidth > hang.clientWidth) dua(a, !moi);
      thangGiua();
    }
    hang.addEventListener('scroll', function () { noi(); thangGiua(); }, { passive: true });
    var tich = 0;
    hang.addEventListener('wheel', function (e) {
      if (Math.abs(e.deltaY) <= Math.abs(e.deltaX) || e.ctrlKey) return;
      e.preventDefault(); tich += e.deltaY * (e.deltaMode ? 24 : 1);
      var so = tich / 40 | 0; if (!so) return;
      tich -= so * 40; toiO(Math.round(hang.scrollLeft / buoc()) + so);
    }, { passive: false });
    addEventListener('resize', function () { var a = c && oNgayDo(c); if (a) dua(a); });
    hang.addEventListener('pointerdown', function (e) { vuaKeo = false; if (e.pointerType === 'mouse' && !e.button) keo = { x: e.clientX, trai: hang.scrollLeft }; });
    d.addEventListener('pointermove', function (e) { if (!keo) return; var lech = e.clientX - keo.x; if (Math.abs(lech) > 5) { vuaKeo = true; hang.scrollLeft = keo.trai - lech; } });
    d.addEventListener('pointerup', function () { if (keo && vuaKeo) toiO(Math.round(hang.scrollLeft / buoc()), true); keo = null; });
    hang.addEventListener('keydown', function (e) {
      var a = e.target.closest('a[data-n]'), b = a && (e.key === 'ArrowLeft' ? a.previousElementSibling : e.key === 'ArrowRight' ? a.nextElementSibling : null);
      if (b) { e.preventDefault(); a.tabIndex = -1; b.tabIndex = 0; b.focus(); }
    });
    khung.addEventListener('click', function (e) {
      var t = e.target.closest('[data-t]'), a = e.target.closest('a[data-n]');
      if (t) { an(); noi(hang.clientWidth * 2.5); toiO(Math.round(hang.scrollLeft / buoc()) + +t.dataset.t * (soO() - 1), true); return; }
      if (!a) return;
      if (vuaKeo) { e.preventDefault(); return; }
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault(); bam(docNgay(a.dataset.n)); var m = oNgayDo(c); if (m) m.focus({ preventScroll: true });
    });
    return { chon: chon };
  }
  /* Tóm tắt một ngày: dùng cho chú thích nổi và khung bên dưới lịch tháng */
  var DC = { good: 'Tốt', mixed: 'Cân nhắc', bad: 'Chưa tốt' };
  function tomTat(n) {
    var g = danhGia(n), le = n.suKien.map(function (s) { return s.ten; }).join(' · ');
    return '<p class="tt-ngay"><b>' + n.thu + ', ' + ngan(n) + '</b>Âm lịch ' + n.al.d + '/' + n.al.m + (n.al.nhuan ? ' nhuận' : '') + ', ngày ' + n.canChi.ngay + '</p>' + (le ? '<p class="tt-le">' + le + '</p>' : '') +
      '<dl class="tt">' + [['Đổng Công', '<span class="dc-' + n.dongCong.muc + '">' + DC[n.dongCong.muc] + '</span>'], ['Ngũ hành', n.napAm + ' (' + n.hanh + ')'], ['Loại ngày', n.hoangDao ? 'Hoàng đạo' : 'Hắc đạo'], ['Trực, sao', n.truc + ', ' + n.sao], ['Việc', 'hợp ' + g.kh.length + ', tránh ' + g.kk.length]]
        .map(function (r) { return '<div><dt>' + r[0] + '</dt><dd>' + r[1] + '</dd></div>'; }).join('') + '</dl>';
  }
  /* Chú thích nổi khi rê chuột hoặc tab tới một ô ngày. Màn hình chạm thì bấm ô, tóm tắt hiện bên dưới. */
  function chuThich(khung, vung) {
    var h = d.createElement('div'), a = null;
    h.className = 'chu-bong'; h.id = 'chu-bong'; h.setAttribute('role', 'tooltip'); h.hidden = true; khung.appendChild(h);
    function an() { h.hidden = true; if (a) a.removeAttribute('aria-describedby'); a = null; }
    function hien(o) {
      if (o === a) return;
      an(); var c = docNgay(o.dataset.n); if (!c) return;
      a = o; h.innerHTML = tomTat(XN.ngay(c.d, c.m, c.y)); h.hidden = false; o.setAttribute('aria-describedby', h.id);
      var r = o.getBoundingClientRect(), k = khung.getBoundingClientRect(), rong = h.offsetWidth, cao = h.offsetHeight;
      var tren = r.bottom + cao + 8 > innerHeight && r.top - cao - 8 > 0;
      h.style.left = Math.max(0, Math.min(k.width - rong, r.left - k.left + r.width / 2 - rong / 2)) + 'px';
      h.style.top = (tren ? r.top - cao - 8 : r.bottom + 8) - k.top + 'px';
    }
    vung.addEventListener('pointerover', function (e) { if (e.pointerType !== 'mouse' || e.buttons) return; var o = e.target.closest('a[data-n]'); if (o) hien(o); else an(); });
    vung.addEventListener('pointerleave', an);
    vung.addEventListener('focusin', function (e) { var o = e.target.closest('a[data-n]'); if (o && o.matches(':focus-visible')) hien(o); else an(); });
    vung.addEventListener('focusout', an);
    d.addEventListener('keydown', function (e) { if (e.key === 'Escape') an(); });
    return an;
  }
  function chonThang(m, y) {
    var a = '', i; for (i = 1; i <= 12; i++) a += '<option value="' + i + '"' + (i === m ? ' selected' : '') + '>Tháng ' + i + '</option>';
    return '<div class="lui">' + nut + '" data-b="-1" aria-label="Tháng trước">‹</button><label class="an-chu"><span>Tháng</span><select data-m>' + a + '</select></label><label class="an-chu"><span>Năm</span><input data-y type="number" inputmode="numeric" min="1900" max="2100" value="' + y + '"></label>' + nut + '" data-b="1" aria-label="Tháng sau">›</button></div>';
  }
  /* Lịch tháng; nhan(ngày) được gọi khi bấm một ô, không có thì mở trang ngày. */
  function ganThang(g, m, y, chon, nhan, doi) {
    function ve() {
      g.innerHTML = chonThang(m, y) + luoi(m, y, chon) + '<p class="mo chu-giai"><i class="dep"></i> Ngày tốt cho nhiều việc. <i></i> Ngày hoàng đạo. Số nhỏ là ngày âm lịch.</p>';
      $$('[data-b]', g).forEach(function (b) { b.onclick = function () { m += +b.dataset.b; if (m < 1) { m = 12; y--; } if (m > 12) { m = 1; y++; } y = Math.max(1900, Math.min(2100, y)); ve(); $('[data-b="' + b.dataset.b + '"]', g).focus(); }; });
      $('[data-m]', g).onchange = function () { m = +this.value; ve(); };
      $('[data-y]', g).onchange = function () { var v = so(this.value); if (v >= 1900 && v <= 2100) y = v; ve(); };
      if (nhan) $$('a[data-d]', g).forEach(function (a) { a.onclick = function (e) { if (e.metaKey || e.ctrlKey) return; e.preventDefault(); chon = { d: +a.dataset.d, m: m, y: y }; ve(); nhan(chon); }; });
      if (doi) doi(m, y);
    }
    ve(); return function (c) { chon = c; m = c.m; y = c.y; ve(); };
  }

  var KHOI = {
    'hom-nay': function (g) {
      var c = docNgay(Q.ngay) || { d: H.d, m: H.m, y: H.y }, tuan = d.createElement('div');
      g.innerHTML = '<div class="hn"><div class="hn-to"><p class="hn-cau" aria-live="polite"></p><div data-to></div><div class="hn-nut">' + nut + '" data-l="-1">‹ Hôm trước</button>' + nut + ' chinh" data-l="0">Hôm nay</button>' + nut + '" data-l="1">Hôm sau ›</button></div>' +
        '<label class="hn-chon">Xem ngày khác <input type="date" min="1900-01-01" max="2100-12-31"></label></div><div class="hn-gap" data-ct></div></div>';
      var lang = $('[data-canh]'); tuan.className = 'canh-tuan'; (lang || g).appendChild(tuan);
      var dai = daiNgay(tuan, function (x) { c = x; ve(); });
      function ve(dau) {
        var n = XN.ngay(c.d, c.m, c.y), k = cach(c);
        $('.hn-cau', g).innerHTML = '<b>' + noi(k) + '</b>: ' + n.thu + ', ' + ngan(n) + ', ' + tenAm(n.al) + ' năm ' + n.canChi.nam + '.';
        $('[data-to]', g).innerHTML = toLich(n); napTranh(g); napCu(g); canhLang(soMau(danhGia(n))); dai.chon(c); var o = $('[data-ct]', g), mo = $$('details', o).map(function (x) { return x.open; }); o.innerHTML = chiTiet(n); $$('details', o).forEach(function (x, i) { if (mo.length) x.open = mo[i]; }); $('input[type=date]', g).value = iso(c);
        d.documentElement.setAttribute('data-hanh', n.hanh);
        if (!dau) try { history.replaceState(null, '', k === 0 ? location.pathname : lk(c)); } catch (e) {}
      }
      $$('[data-l]', g).forEach(function (b) { b.onclick = function () { c = +b.dataset.l ? XN.tuJd(XN.jd(c.d, c.m, c.y) + +b.dataset.l) : { d: H.d, m: H.m, y: H.y }; ve(); }; });
      $('input[type=date]', g).onchange = function () { var x = tuIso(this.value); if (x) { c = x; ve(); } };
      ve(1);
    },
    'lich-thang': function (g) {
      var L = docLk('lich-thang'), m = L.thang ? L.thang.m : +g.dataset.m || H.m, y = L.thang ? L.thang.y : +g.dataset.y || H.y;
      /* Bốn mùa trên đầu tờ lịch: mỗi mùa một cảnh, đổi theo tháng đang xem */
      var MUA = [['xuan', 'cay-neu be-canh-dao banh-chung hoc-tro'], ['ha', 'khom-lua muc-dong tam-sen be-tha-dieu'], ['thu', 'cay-da be-den-ong-sao trong-hoi mua-lan'], ['dong', 'nha-tranh dun-rom be-om-ga cu-uong-che']];
      /* Lọc ngày: ô không khớp mờ đi, lịch vẫn giữ nguyên hàng cột */
      var loc = { nh: L.hanh || '', dc: L.loai || '' }, thang = m, nam = y;
      function hang(k, ten, ds) {
        return '<div class="loc-hang" role="group" aria-label="' + ten + '"><b>' + ten + '</b>' + [['', 'Tất cả']].concat(ds).map(function (v) {
          return '<button type="button" data-k="' + k + '" data-v="' + v[0] + '" aria-pressed="' + (v[0] === loc[k]) + '">' + (k === 'nh' && v[0] ? ic(HANH[v[0]], 22) : '') + v[1] + '</button>';
        }).join('') + '</div>';
      }
      g.innerHTML = '<div class="mua" aria-hidden="true"></div><div class="loc">' + hang('nh', 'Ngũ hành ngày', Object.keys(HANH).map(function (h) { return [h, h]; })) +
        hang('dc', 'Theo Đổng Công', Object.keys(DC).map(function (k) { return [k, DC[k]]; })) + '<p class="loc-kq" aria-live="polite"></p></div><div data-a></div><div data-b aria-live="polite"></div><section class="trong-thang"><h2 class="co-ic">' + ic('lich-thang', 36) + '<span></span></h2><ul class="sap"></ul></section>';
      var b = $('[data-b]', g), mua = $('.mua', g), an = chuThich(g, $('[data-a]', g));
      function apLoc() {
        var co = !!(loc.nh || loc.dc), so_ = 0;
        $$('[data-a] a[data-n]', g).forEach(function (a) {
          var hop = (!loc.nh || a.dataset.nh === loc.nh) && (!loc.dc || a.dataset.dc === loc.dc);
          a.classList.toggle('mo-di', co && !hop); a.classList.toggle('khop', co && hop); if (co && hop) so_++;
        });
        $('.loc-kq', g).textContent = !co ? '' : so_ ? 'Có ' + so_ + ' ngày khớp trong tháng ' + thang + '/' + nam + '.' : 'Tháng ' + thang + '/' + nam + ' không có ngày nào khớp.';
      }
      $('.loc', g).onclick = function (e) {
        var n = e.target.closest('button[data-k]'); if (!n) return;
        loc[n.dataset.k] = n.dataset.v; $$('button[data-k="' + n.dataset.k + '"]', g).forEach(function (x) { x.setAttribute('aria-pressed', x === n); }); apLoc();
      };
      ganThang($('[data-a]', g), m, y, null, function (c) { var n = XN.ngay(c.d, c.m, c.y); b.innerHTML = '<div class="tom">' + anhCon(n.chi + 4, 80) + '<div>' + tomTat(n) + '<p><a href="' + lk(n) + '">Xem đủ ngày này</a></p></div></div>'; }, function (m, y) {
        thang = m; nam = y; an(); apLoc();
        var k = MUA[m < 4 ? 0 : m < 7 ? 1 : m < 10 ? 2 : 3], l = XN.thang(m, y).filter(function (n) { return n.suKien.length; });
        if (mua.dataset.mua !== k[0]) { mua.dataset.mua = k[0]; mua.innerHTML = k[1].split(' ').map(function (t) { return canh(t, 150, 130); }).join(''); }
        $('.trong-thang h2 span', g).textContent = 'Ngày đáng nhớ trong tháng ' + m + '/' + y; $('.sap', g).innerHTML = l.map(function (n) { return dongLe(n); }).join(''); b.innerHTML = '';
      });
      nutLk('lich-thang', function () { return { thang: { m: thang, y: nam }, hanh: loc.nh, loai: loc.dc }; }, b);
    },
    /* Các ngày lễ, rằm, mùng 1 sắp tới (data-so: số dòng) */
    'sap-toi': function (g) {
      var o = '', c = 0, so_ = +g.dataset.so || 5, j = XN.jd(H.d, H.m, H.y), i, x, n;
      for (i = 0; i < 120 && c < so_; i++) { x = XN.tuJd(j + i); n = XN.ngay(x.d, x.m, x.y); if (n.suKien.length && !/^Mùng [23] Tết/.test(n.suKien[0].ten)) { o += dongLe(n, i); c++; } }
      g.innerHTML = '<ul class="sap">' + o + '</ul>';
    },
    /* Ô đếm ngược ở trang chủ: ngày nghỉ luật định gần nhất (XN.cc.nghiLe). Qua dịp này thì tự sang dịp sau, đổi cả tranh và link. */
    'con-tet': function (g) {
      var W = 'https://www.lichxua.com/', n = XN.cc.nghiLe(H), k = n.k, t = n.ngay, a = g.parentNode, anh = $('img', a), lk = t.y === 2027 ? W + '2026/12/lich-nghi-le-2027.html' : '/p/lich-thang.html';
      /* Bài riêng của từng dịp: [ngày bắt đầu dẫn tới, địa chỉ]. Bài hẹn giờ thì để sau ngày đăng một hôm, khỏi dẫn tới trang chưa có. */
      var bai = { 'tet-2027': [0, '/p/tet-2027.html'], 'gio-to-2027': [20270220, W + '2027/02/gio-to-hung-vuong-2027.html'], '30-4-2027': [20270326, W + '2027/03/nghi-le-30-4-1-5-2027.html'], 'tet-2028': [20270209, W + '2027/02/tet-nguyen-dan-2028.html'] }[k + '-' + t.y];
      if (bai && H.y * 1e4 + H.m * 100 + H.d >= bai[0]) lk = bai[1];
      var ngay = XN.ngay(t.d, t.m, t.y).thu + ', ' + ngan(t), dong = k === 'tet' ? 'Mùng 1 là ' + ngay : k === 'gio-to' ? 'Mùng 10 tháng Ba âm, ' + ngay : ngay;
      g.innerHTML = n.con ? '<b>' + n.con + '</b><span>ngày nữa đến ' + n.ten + '</span><small>' + dong + (n.loi ? '. ' + n.loi : '') + '</small>'
        : '<b class="nay">' + (k === 'tet' ? 'Mùng ' + (n.thu + 1) : 'Hôm nay') + '</b><span>' + (k === 'tet' ? 'Chúc mừng năm mới ' + XN.canChiNam(t.y) : hoa(n.ten)) + '</span><small>' + (n.loi || 'Ngày nghỉ hưởng nguyên lương') + '</small>';
      if (a.tagName === 'A') a.href = lk;
      if (anh) anh.src = GOC + 'tranh/canh/canh-' + { 'tet-tay': 'ben-nuoc', tet: 'cong-lang', 'gio-to': 'san-dinh', '30-4': 'dong-lua', '27-7': 'nha-ba-gian', '2-9': 'san-hoi', '24-11': 'doc-sach' }[k] + '-trong.svg';
    },
    /* Tờ lịch nhỏ ở cột bên */
    'to-nho': function (g) {
      var n = XN.ngay(H.d, H.m, H.y), e = danhGia(n), k = soMau(e);
      g.innerHTML = '<a class="nho" href="/"><span class="nho-dau">' + n.thu + ', tháng ' + n.m + '/' + n.y + '</span><span class="nho-ngay"><b>' + n.d + '</b><span class="tranh" data-tranh="' + CON[n.chi] + '" data-mau="' + k + '"></span></span><span class="nho-am">' + trang(n) + '<span>' + hoa(tenAm(n.al)) + '<br>Ngày ' + n.canChi.ngay + '</span></span><span class="nho-kq">' + e.ten + '. Giờ tốt: ' + n.gioHD.map(function (h) { return h.chi; }).join(', ') + '</span></a>'; napTranh(g);
    },
    'ca-nam': function (g) {
      var y = +g.dataset.y || H.y; g.classList.add('nam12');
      g.innerHTML = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(function (m) { return '<section><h3>Tháng ' + m + '/' + y + '</h3>' + luoi(m, y) + '</section>'; }).join('');
    },
    'doi-ngay': function (g) {
      g.innerHTML = '<div class="dn-canh" data-chieu="d" aria-hidden="true">' + canh('chum-sao', 200, 80, 'dn-sao') + canh('mat-troi', 150, 150, 'dn-troi') + canh('mat-trang', 190, 120, 'dn-trang') + canh('nui-non', 560, 236, 'dn-nui') + canh('khom-truc', 120, 150, 'dn-truc') + canh('cu-xem-lich', 160, 190, 'dn-cu') + canh('con-trau', 170, 120, 'dn-trau') + '</div><div class="tab" role="group" aria-label="Chiều đổi">' + nut + ' chon" data-t="d" aria-pressed="true">' + ic('lich-hom-nay') + 'Dương sang âm</button>' + nut + '" data-t="a" aria-pressed="false">' + ic('mat-trang') + 'Âm sang dương</button></div><form class="mau"><label>Ngày<input name="d" type="number" inputmode="numeric" min="1" max="31" required></label><label>Tháng<input name="m" type="number" inputmode="numeric" min="1" max="12" required></label><label>Năm<input name="y" type="number" inputmode="numeric" min="1900" max="2100" required></label><label class="tich" hidden><input name="n" type="checkbox"> Tháng nhuận</label></form><div class="kq" aria-live="polite"></div>';
      var f = $('form', g), kq = $('.kq', g), t = 'd';
      function dat(o) { f.d.value = o.d; f.m.value = o.m; f.y.value = o.y; }
      function tinh() {
        var o = { d: so(f.d.value), m: so(f.m.value), y: so(f.y.value) }, r = null, nh = t === 'a' ? XN.thangNhuan(o.y) : 0;
        $('.tich', g).hidden = !(nh && nh === o.m); if ($('.tich', g).hidden) f.n.checked = false;
        if (o.y < 1900 || o.y > 2100) { kq.innerHTML = '<p class="loi">Nhập năm từ 1900 đến 2100.</p>'; return; }
        if (t === 'd') r = XN.hopLe(o.d, o.m, o.y) ? o : null; else r = XN.sangDuong(o.d, o.m, o.y, f.n.checked);
        if (!r) { kq.innerHTML = '<p class="loi">' + (t === 'd' ? 'Ngày dương lịch này không có thật. Kiểm lại ngày và tháng.' : 'Ngày âm lịch này không có. Tháng âm đó có thể chỉ có 29 ngày.') + '</p>'; return; }
        var n = XN.ngay(r.d, r.m, r.y);
        var e = danhGia(n);
        kq.innerHTML = '<div class="dn-kq"><div class="dn-tranh"><div class="tranh" data-tranh="' + CON[n.chi] + '" data-mau="' + soMau(e) + '"></div><span>Ngày ' + n.canChi.ngay + '</span></div><div><p class="kq-lon">' + (t === 'd' ? hoa(tenAm(n.al)) + ' năm ' + n.canChi.nam : n.thu + ', ' + ngan(n)) + '</p><p>' + (t === 'd' ? 'Âm lịch ' + n.al.d + '/' + n.al.m + '/' + n.al.y + '. ' + n.thu : hoa(tenAm(n.al)) + ' năm ' + n.canChi.nam) + ', tháng ' + n.canChi.thang + '. ' + noi(cach(r)) + '.</p>' +
          '<ul class="dn-tin">' + [['loai-ngay', n.hoangDao ? 'Ngày hoàng đạo' : 'Ngày hắc đạo'], [HANH[n.hanh], 'Mệnh ' + n.hanh], ['tuoi-xung', 'Xung tuổi ' + n.xung], ['lich-nam', 'Tiết ' + n.tiet], ['gio-tot', 'Giờ tốt: ' + n.gioHD.map(function (h) { return h.chi; }).join(', ')]].map(function (x) { return '<li>' + ic(x[0], 36) + x[1] + '</li>'; }).join('') + '</ul><a class="nut" href="' + lk(n) + '">Xem ngày này tốt hay xấu</a></div></div>'; napTranh(kq);
      }
      $$('[data-t]', g).forEach(function (b) { b.onclick = function () {
        if (b.dataset.t === t) return; var o = { d: so(f.d.value), m: so(f.m.value), y: so(f.y.value) }, nh = f.n.checked, r = null;
        if (t === 'd' && XN.hopLe(o.d, o.m, o.y)) { r = XN.sangAm(o.d, o.m, o.y); } else if (t === 'a') r = XN.sangDuong(o.d, o.m, o.y, nh);
        t = b.dataset.t; $('.dn-canh', g).dataset.chieu = t; f.d.max = t === 'a' ? 30 : 31; if (r) { dat(r); f.n.checked = !!r.nhuan; }
        $$('[data-t]', g).forEach(function (x) { x.classList.toggle('chon', x === b); x.setAttribute('aria-pressed', x === b); }); tinh(); }; });
      f.oninput = tinh; f.onsubmit = function (e) { e.preventDefault(); tinh(); };
      nutLk('doi-ngay', function () { return { ngay: { d: so(f.d.value), m: so(f.m.value), y: so(f.y.value) }, lich: t === 'a' ? 'am' : '', nhuan: f.n.checked ? '1' : '' }; }, kq);
      var L = docLk('doi-ngay'); if (L.lich && L.ngay) $('[data-t="a"]', g).onclick(); dat(L.ngay || H); f.n.checked = !!L.nhuan; tinh();
    },
    'ngay-tot': function (g) {
      var L = XN.cc.docLinkViec(Q), v0 = L.viec || g.dataset.viec || 'khai-truong'; g.classList.add('o');
      g.innerHTML = '<form class="mau"><label class="rong">Việc cần làm<select name="v">' + Object.keys(XN.VIEC).map(function (k) { return '<option value="' + k + '"' + (k === v0 ? ' selected' : '') + '>' + XN.VIEC[k].ten + '</option>'; }).join('') + '</select></label><label>Từ ngày<input name="a" type="date" min="1900-01-01" max="2100-12-31"></label><label>Trong<select name="k"><option value="30">30 ngày</option><option value="60" selected>60 ngày</option><option value="90">90 ngày</option><option value="180">6 tháng</option></select></label><label>Năm sinh<input name="s" type="number" inputmode="numeric" min="1920" max="2030" value="' + (L.sinh || (Q.sinh === '0' ? '' : XN.cc.NAM_SINH)) + '"></label></form><p class="mo">Đổi thành năm sinh âm lịch của bạn: trang bỏ ngày xung tuổi và xét thêm ngày có hợp mệnh không. Muốn xem chung cho mọi tuổi thì xoá trống ô này.</p><div class="kq" aria-live="polite"></div><div class="hang">' + nut + '" data-lk>Chép link kết quả</button></div>';
      var f = $('form', g), kq = $('.kq', g), tu = g.dataset.tu && docNgay(g.dataset.tu); if (tu && cach(tu) < 0) tu = null; f.a.value = iso(L.tu || tu || H); if (L.trong) f.k.value = L.trong;
      function the(x) {
        var n = x.n; return '<li class="nt ' + x.c.muc + '"><a href="' + lk(n) + '"><span class="nt-so">' + (x.c.muc === 'nen' ? anhCon(n.chi + 4, 96) : '') + '<b>' + n.d + '</b><small>Th' + n.m + '</small></span><span class="nt-chu"><b>' + n.thu + ', ' + ngan(n) + '</b><span>Âm lịch ' + n.al.d + '/' + n.al.m + ', ngày ' + n.canChi.ngay + '</span><span>' + hoa(x.c.cong.join(', ')) + (x.c.tru.length ? '. Lưu ý: ' + x.c.tru.join(', ') : '') + '</span>' + (x.c.qh ? '<span>' + noiMenh(x.c) + (x.c.ha ? ', đã xếp xuống nhóm dùng được' : '') + '.</span>' : '') + '<span>Giờ tốt: ' + n.gioHD.map(function (h) { return h.chi + ' (' + h.gio.replace('-', '–') + 'h)'; }).join(', ') + '</span></span></a></li>';
      }
      function tinh() {
        var a = tuIso(f.a.value) || H, s = so(f.s.value), l = [], i, b = XN.jd(a.d, a.m, a.y), xung = 0, loai = 0, ha = 0; if (s < 1920 || s > 2030) s = 0;
        for (i = 0; i < +f.k.value; i++) { var o = XN.tuJd(b + i), n = XN.ngay(o.d, o.m, o.y), c = XN.chamNguoi(n, f.v.value, s); if (c.ha) ha++; if (c.muc === 'tranh') { loai++; if (c.tranh.some(function (t) { return t.indexOf('xung tuổi') > 0; })) xung++; } l.push({ n: n, c: c }); }
        var nen = l.filter(function (x) { return x.c.muc === 'nen'; }), duoc = l.filter(function (x) { return x.c.muc === 'duoc'; });
        kq.innerHTML = (f.s.value && !s ? '<p class="loi-nhap">Năm sinh nhận từ 1920 đến 2030. Kết quả bên dưới chưa tính theo tuổi.</p>' : '') + '<p>Có <b>' + nen.length + ' ngày nên chọn</b> và ' + duoc.length + ' ngày dùng được. Đã bỏ ' + loai + ' ngày kỵ hoặc phạm trực' + (xung ? ', trong đó ' + xung + ' ngày xung tuổi ' + XN.canChiNam(s) : '') + '.' + (ha ? ' Có ' + ha + ' ngày tốt nhưng khắc mệnh ' + XN.menhNam(s).hanh + ' của bạn, đã xếp xuống nhóm dùng được.' : '') + '</p>' + (s ? '<p><a href="/p/ngay-hop-tuoi.html?sinh=' + s + '">Xem cả tháng theo tuổi ' + XN.canChiNam(s) + '</a></p>' : '') +
          (nen.length ? '<h3>Nên chọn</h3><ol class="ds">' + nen.map(the).join('') + '</ol>' : '<p class="loi">Khoảng này không có ngày thật đẹp. Xem các ngày dùng được bên dưới, hoặc tăng số ngày.</p>') +
          (duoc.length ? '<details' + (nen.length ? '' : ' open') + '><summary>' + duoc.length + ' ngày dùng được</summary><ol class="ds">' + duoc.map(the).join('') + '</ol></details>' : '');
      }
      f.onchange = tinh; f.oninput = function (e) { if (e.target.name === 's' && (e.target.value.length === 4 || !e.target.value)) tinh(); }; f.onsubmit = function (e) { e.preventDefault(); tinh(); };
      $('[data-lk]', g).onclick = function () { var a = tuIso(f.a.value), s = so(f.s.value); chep(this, TRANG + XN.cc.linkViec({ viec: f.v.value, sinh: s >= 1920 && s <= 2030 ? s : 0, tu: a && cach(a) !== 0 ? a : null, trong: +f.k.value })); }; tinh();
    },
    'dem-tet': function (g) {
      var y = XN.sangAm(H.d, H.m, H.y).y + 1, t = XN.sangDuong(1, 1, y); if (+g.dataset.nam) { var tn = XN.sangDuong(1, 1, +g.dataset.nam); if (cach(tn) >= 0) { t = tn; y = +g.dataset.nam; } }
      var moc = Date.UTC(t.y, t.m - 1, t.d) - 7 * 36e5, n = XN.ngay(t.d, t.m, t.y); g.classList.add('dem');
      g.innerHTML = '<p class="dem-dau">Còn bao lâu nữa đến Tết ' + XN.canChiNam(y) + ' ' + y + '?</p><div class="dem-so"><span><b></b>ngày</span><span><b></b>giờ</span><span><b></b>phút</span><span><b></b>giây</span></div><p class="mo">Mùng 1 Tết là ' + n.thu + ', ' + ngan(n) + '. Tính theo giờ Việt Nam.</p><div class="dem-tranh">' + anhCon(y, 230) + '</div>';
      var o = $$('.dem-so b', g), hen; function ve() { var s = Math.max(0, Math.floor((moc - Date.now()) / 1000)); [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60].forEach(function (v, i) { o[i].textContent = i ? hai(v) : v; }); if (!s) { clearInterval(hen); $('.dem-dau', g).textContent = 'Chúc mừng năm mới ' + XN.canChiNam(y) + '!'; } }
      hen = setInterval(ve, 1000); ve();
    },
    'gio-hoang-dao': function (g) {
      g.classList.add('o'); g.innerHTML = '<form class="mau"><label>Ngày<input type="date" min="1900-01-01" max="2100-12-31"></label></form><div class="kq"></div>'; var i = $('input', g); i.value = iso(docLk('gio-hoang-dao').ngay || H);
      function ve() {
        var c = tuIso(i.value); if (!c) return; var n = XN.ngay(c.d, c.m, c.y), nay = cach(c) === 0 ? Math.floor(((H.h + 1) % 24) / 2) : -1, tot = n.gioHD.map(function (h) { return h.chi; });
        $('.kq', g).innerHTML = '<p>' + n.thu + ', ' + ngan(n) + ' (' + tenAm(n.al) + ', ngày ' + n.canChi.ngay + ') có 6 giờ hoàng đạo: <b>' + tot.join(', ') + '</b>.</p><div class="cuon"><table><thead><tr><th>Giờ</th><th>Khoảng giờ</th><th>Loại giờ</th><th>Lục Nhâm</th></tr></thead><tbody>' + n.lucNham.map(function (h, k) { var t = tot.indexOf(h.chi) >= 0; return '<tr class="' + (t ? 'tot' : '') + (k === nay ? ' nay' : '') + '"><td><b>' + h.chi + '</b>' + (k === nay ? ' <small>(lúc này)</small>' : '') + '</td><td>' + h.gio.replace('-', '–') + 'h</td><td>' + (t ? 'Hoàng đạo' : 'Hắc đạo') + '</td><td>' + h.ten + ': ' + h.y + '</td></tr>'; }).join('') + '</tbody></table></div>';
      } i.onchange = ve; ve(); nutLk('gio-hoang-dao', function () { return { ngay: tuIso(i.value) || H }; }, $('.kq', g));
    },
    'xong-dat': function (g) {
      var nam = +g.dataset.nam || 2027; g.classList.add('o');
      g.innerHTML = '<form class="mau"><label>Năm sinh gia chủ<input name="s" type="number" inputmode="numeric" min="1930" max="2010" value="' + (docLk('xong-dat').sinh || XN.cc.NAM_SINH) + '"></label></form><div class="kq" aria-live="polite"></div>'; var f = $('form', g);
      function ve() {
        var s = so(f.s.value), l = [], y; if (s < 1930 || s > 2010) return; for (y = nam - 80; y <= nam - 15; y++) l.push(XN.xongDat(y, s, nam)); l.sort(function (a, b) { return b.diem - a.diem || b.nam - a.nam; });
        function h(x) { return '<tr><td><b>' + x.nam + '</b></td><td>' + x.tuoi + '</td><td>' + (hoa(x.ly.join(', ')) || 'Bình hòa') + '</td></tr>'; }
        $('.kq', g).innerHTML = '<div class="co-tranh">' + anhCon(s, 104) + '<p>Gia chủ ' + s + ' là tuổi <b>' + XN.canChiNam(s) + '</b>, mệnh ' + XN.menhNam(s).hanh + '.</p></div><h3>Tuổi hợp xông đất Tết ' + nam + '</h3><div class="cuon"><table><thead><tr><th>Năm sinh</th><th>Tuổi</th><th>Vì sao</th></tr></thead><tbody>' + l.filter(function (x) { return !x.ky; }).slice(0, 8).map(h).join('') + '</tbody></table></div><details><summary>Tuổi nên tránh</summary><div class="cuon"><table><tbody>' + l.slice(-8).reverse().map(h).join('') + '</tbody></table></div></details>';
      } f.oninput = ve; f.onsubmit = function (e) { e.preventDefault(); ve(); }; ve(); nutLk('xong-dat', function () { return { sinh: so(f.s.value) }; }, $('.kq', g));
    },
    'sao-han': function (g) {
      var L = docLk('sao-han'), nam = L.nam || +g.dataset.nam || 2027; g.classList.add('o');
      g.innerHTML = '<form class="mau"><label>Năm sinh âm lịch<input name="s" type="number" inputmode="numeric" min="1930" max="2026" value="' + (L.sinh || XN.cc.NAM_SINH) + '"></label><label>Giới tính<select name="g"><option value="">Nam</option><option value="1"' + (L.gioi ? ' selected' : '') + '>Nữ</option></select></label><label>Xem cho năm<input name="n" type="number" inputmode="numeric" min="2024" max="2050" value="' + nam + '"></label></form><div class="kq" aria-live="polite"></div>'; var f = $('form', g);
      function ve() {
        var s = so(f.s.value), n = so(f.n.value); if (s < 1930 || n < 2024 || n > 2050 || s > n) return; var r = XN.saoHan(s, n, !!f.g.value), m = { good: 'sao tốt', bad: 'sao xấu', mixed: 'sao trung bình' }[r.muc];
        $('.kq', g).innerHTML = '<div class="co-tranh">' + anhCon(s, 104) + '<p class="kq-lon">Sao ' + r.sao + '</p></div><table class="ct"><tbody>' + [['Tuổi', r.canChi + ', ' + r.tuoiMu + ' tuổi mụ'], ['Sao chiếu mệnh', r.sao + ' (' + m + ')'], ['Tam tai', r.tamTai ? 'Có, năm thứ ' + r.tamTai + ' trong 3 năm' : 'Không phạm'], ['Thái Tuế', r.thaiTue ? 'Có (' + r.thaiTue + ')' : 'Không phạm']].map(function (x) { return '<tr><th scope="row">' + x[0] + '</th><td>' + x[1] + '</td></tr>'; }).join('') + '</tbody></table>';
      } f.oninput = ve; f.onsubmit = function (e) { e.preventDefault(); ve(); }; ve(); nutLk('sao-han', function () { return { sinh: so(f.s.value), gioi: !!f.g.value, nam: so(f.n.value) }; }, $('.kq', g));
    }
  };

  /* Bài khấn: điền tên, địa chỉ, ngày. Chỉ chạy trong trang, không gửi đi đâu. */
  function khan(g) {
    var am = (g.dataset.am || '').split('/').map(Number), n, a = XN.sangAm(H.d, H.m, H.y), o, i;
    if (am.length === 2 && am[0]) { for (i = 0; i < 3 && !n; i++) { o = XN.sangDuong(am[0], am[1], a.y + i) || XN.sangDuong(am[0] - 1, am[1], a.y + i); if (o && cach(o) >= 0) n = o; } } if (g.dataset.am === 'ram') for (i = 0; i < 31 && !n; i++) { o = XN.tuJd(XN.jd(H.d, H.m, H.y) + i); a = XN.sangAm(o.d, o.m, o.y); if (a.d === 1 || a.d === 15) n = o; }
    n = n || H;
    var f = d.createElement('form'); f.className = 'mau khan-mau';
    f.innerHTML = '<label>Tên người khấn<input name="ten" autocomplete="name" placeholder="Nguyễn Văn An"></label><label class="rong">Địa chỉ<input name="dia-chi" autocomplete="street-address" placeholder="Số nhà, đường, phường, tỉnh"></label><label>Ngày cúng<input name="ngay" type="date" min="1900-01-01" max="2100-12-31"></label><div class="hang">' + nut + ' chinh" data-c>Chép bài khấn</button>' + nut + '" data-i>In</button>' + nut + '" data-a="1" aria-label="Chữ to hơn">A+</button>' + nut + '" data-a="-1" aria-label="Chữ nhỏ lại">A−</button></div><p class="mo">Tên và địa chỉ chỉ nằm trên máy của bạn, trang không gửi đi đâu.</p>';
    g.insertBefore(f, g.firstChild); f.ngay.value = iso(n); var than = $('.khan-than', g), co = 0;
    function dien() {
      var x = tuIso(f.ngay.value), t = { ten: f.ten.value.trim(), 'dia-chi': f['dia-chi'].value.trim() }; if (x) { x = XN.ngay(x.d, x.m, x.y); t['ngay-am'] = tenAm(x.al) + ' năm ' + x.canChi.nam; t.nam = x.canChi.nam; }
      $$('[data-o]', than).forEach(function (s) { if (!s.dataset.g) s.dataset.g = s.textContent; var v = t[s.dataset.o]; s.textContent = v || s.dataset.g; s.classList.toggle('da', !!v); });
    }
    f.oninput = dien; f.onsubmit = function (e) { e.preventDefault(); }; $('[data-c]', f).onclick = function () { chep(this, than.innerText); };
    /* In: chép bài khấn ra một khối riêng dưới body để bài dài vẫn chia trang đúng */
    $('[data-i]', f).onclick = function () { var b = d.createElement('div'), h = d.createElement('h1'), t = $('h1'); b.className = 'ban-in'; h.textContent = t ? t.textContent : ''; b.appendChild(h); b.appendChild(than.cloneNode(true)); d.body.appendChild(b); d.body.classList.add('in-khan'); window.print(); d.body.classList.remove('in-khan'); b.remove(); };
    $$('[data-a]', f).forEach(function (b) { b.onclick = function () { co = Math.max(-1, Math.min(5, co + +b.dataset.a)); than.style.fontSize = 1.2 + co * 0.12 + 'rem'; }; }); dien();
  }

  /* Địa chỉ của bản cũ (/2027-02-06, /l2027-01-01, /2027-02, ?view=month…): đưa về trang mới tương ứng. */
  function duongCu() {
    var p = location.pathname.replace(/^\/+|\/+$/g, ''), m, r, q = function (k) { return so(Q[k]); },
      T = { month: 'lich-thang', 'nap-am': 'lich-thang', convert: 'doi-ngay-am-duong', about: 'gioi-thieu', terms: 'dieu-khoan-su-dung', privacy: 'chinh-sach-bao-mat', 'gioi-thieu': 'gioi-thieu', 'dieu-khoan-su-dung': 'dieu-khoan-su-dung', 'chinh-sach-bao-mat': 'chinh-sach-bao-mat' };
    if (!p && Q.view && T[Q.view]) return location.replace('/p/' + T[Q.view] + '.html');
    if (!p && !Q.ngay && Q.date_type !== 'lunar' && XN.hopLe(q('day'), q('month'), q('year'))) return location.replace(lk({ d: q('day'), m: q('month'), y: q('year') }));
    if (!d.body.classList.contains('trang-loi')) return;
    if (T[p]) return location.replace('/p/' + T[p] + '.html');
    if ((m = /^(l?)(\d{4})[-\/](\d{1,2})[-\/](\d{1,2})$/i.exec(p))) { r = { d: +m[4], m: +m[3], y: +m[2] }; if (m[1]) r = XN.sangDuong(r.d, r.m, r.y, false); if (r && XN.hopLe(r.d, r.m, r.y)) location.replace(lk(r)); } else if ((m = /^(\d{4})[-\/](\d{1,2})$/.exec(p)) && +m[2] >= 1 && +m[2] <= 12) location.replace(lk({ d: 1, m: +m[2], y: +m[1] }));
  }

/*CONG_CU_THEM*/
  /* Phần chỉ có trên blog: bài viết, chân trang, trang chủ, dãy nút nhanh */
  function khungBlog() {
    loiCu(); quanhLang(); napCu(d); try { chanTrang(); } catch (e) { if (window.console) console.error('chan-trang', e); } try { trangChu(); } catch (e) { if (window.console) console.error('trang-chu', e); }
    try { bangMuc(); } catch (e) { if (window.console) console.error('bang-muc', e); }
    try { docBai(); } catch (e) { if (window.console) console.error('doc-bai', e); }
    try { nhanThu(); } catch (e) { if (window.console) console.error('nhan-thu', e); }
    try { manHinh(); } catch (e) { if (window.console) console.error('man-hinh', e); }
  }
  function chay() {
    duongCu();
    /* Trang Mệnh lý mở bằng link có ngày sinh (#sinh=…): đặt ô "Nhật chủ của bạn" lên đầu bài */
    if (/\/p\/menh-ly\.html$/.test(location.pathname)) { var ml = $('.than-bai'); if (ml && XN.cc.docLk('nhat-chu', location).sinh) { var nc = d.createElement('div'); nc.setAttribute('data-xn', 'nhat-chu'); ml.insertBefore(nc, ml.firstChild); } else docLk('nhat-chu'); }
    if (!d.documentElement.getAttribute('data-hanh')) d.documentElement.setAttribute('data-hanh', XN.ngay(H.d, H.m, H.y).hanh);
    gapCum();
    $$('[data-xn]').forEach(function (g) { var k = KHOI[g.dataset.xn]; if (k) try { k(g); g.classList.add('xong'); } catch (e) { if (window.console) console.error(g.dataset.xn, e); } });
    $$('[data-tu]').forEach(function (e) { if (e.dataset.tu <= H.y + '-' + ('0' + H.m).slice(-2) + '-' + ('0' + H.d).slice(-2)) e.hidden = false; }); // ô trên kệ hiện từ ngày trang đã lên
    $$('.khan').forEach(khan); if (APP) { napCu(d); caiApp(); } else khungBlog();
    if (H.thu) { var xt = d.createElement('p'); xt.className = 'xem-thu'; xt.innerHTML = 'Đang xem thử ngày ' + ngan(H) + '. <a href="' + location.pathname + '">Về hôm nay</a>'; d.body.insertBefore(xt, d.body.firstChild); }
    $$('[data-nay]').forEach(function (e) { var n = XN.ngay(H.d, H.m, H.y); e.innerHTML = '<b>' + n.thu + ' ' + n.d + '/' + n.m + '</b>, âm lịch ' + n.al.d + '/' + n.al.m + ', ngày ' + n.canChi.ngay; });
    var mn = $('.nut-menu'), nv = $('.dieu-huong'); if (mn && nv) mn.onclick = function () { var m = nv.classList.toggle('mo'); mn.setAttribute('aria-expanded', m); };
    $$('.nut-chep-lk').forEach(function (b) { b.onclick = function () { chep(b, b.dataset.url || location.href); }; });
    $$('.than-bai table').forEach(function (t) { if (!t.parentNode.classList.contains('cuon') && !t.classList.contains('ct')) { var c = d.createElement('div'); c.className = 'cuon'; t.parentNode.insertBefore(c, t); c.appendChild(t); } });
  }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', chay); else chay();
})();
