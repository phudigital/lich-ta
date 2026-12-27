/* ===== Lập cực trên bản vẽ nhà: đặt tâm, xoay 24 sơn, chồng bát trạch và phi tinh. Ảnh chỉ mở trên máy người xem. ===== */
  var P = XN.hk, SON = P.SON, VONG = [1, 8, 3, 4, 9, 2, 7, 6]; // cung theo chiều kim đồng hồ, từ Bắc
  function tenPhia(c) { return P.CUNG[c][1].charAt(0).toUpperCase() + P.CUNG[c][1].slice(1); }
  function le1_(n) { return String(Math.round(n * 10) / 10).replace('.', ','); }

  U.dung['lap-cuc'] = function (g) {
    var SO = soLuu('lap-cuc'), nay = new Date().getFullYear(), W = 1400;
    var MAC = { tam: [.5, .5], mat: 180, do: 180, nam: nay, thay: false, bt: 'nha', ns: XN.cc.NAM_SINH, nu: false, chia: 'quat', lop: { son: true, cung: true, bt: true, ft: true, ten: true }, da: [], phong: [], co: 100, zoom: 100, dx: 0, dy: 0, dam: 100 };
    function moi() { return JSON.parse(JSON.stringify(MAC)); }
    var S = moi(), anh = null, tenAnh = '', che = 'tam', HC = 1000, ghi = '', ten = '';
    g.classList.add('o', 'cc', 'ml');
    var sl = function (k, nhan_, a, b, buoc) { return '<label>' + nhan_ + '<output data-o="' + k + '"></output><input type="range" data-s="' + k + '" min="' + a + '" max="' + b + '" step="' + (buoc || 1) + '"></label>'; };
    g.innerHTML = noi('chi-duong', '<p>Đưa tôi bản vẽ mặt bằng. Đặt tâm, chỉ mặt tiền, ghi số độ la bàn, còn lại để tôi kẻ.</p>') + '<div class="ml-so-luu" hidden></div>' +
      '<div class="lc-khung"><div class="lc-hinh"><div class="hang lc-tep"><label class="nut chinh ml-tep">Mở ảnh bản vẽ<input type="file" accept="image/*"></label>' + nut + '" data-mau>Dùng nhà mẫu</button></div><p class="mo" data-bao role="status">Đang hiện nhà mẫu. Ảnh của bạn chỉ mở trên máy này, không gửi đi đâu.</p>' +
      '<div class="lc-che" role="group" aria-label="Chạm vào bản vẽ để">' + nhan([['tam', 'Đặt tâm'], ['da', 'Chấm góc nhà'], ['phong', 'Ghi tên phòng'], ['keo', 'Kéo bản vẽ']], function (x) { return '<button type="button" data-che="' + x[0] + '" aria-pressed="false">' + x[1] + '</button>'; }) + '</div><p class="mo" data-huong-dan></p>' +
      '<canvas class="lc-cv" width="1400" height="1000" tabindex="0" role="img" aria-label="Bản vẽ nhà với la bàn 24 sơn"></canvas><div class="hang" data-phu></div></div>' +
      '<form class="lc-dk"><fieldset><legend>Mặt tiền và la bàn</legend><div class="mau"><label>Số độ mặt tiền<input name="do" type="number" inputmode="decimal" min="0" max="360" step="0.1"></label><label>Hoặc chọn sơn<select name="son">' + chon(SON.map(function (t, i) { return [i, t + ', ' + tenPhia(P.cungCua(i)) + ' (' + i * 15 + '°)']; }), 12) + '</select></label></div><p class="mo" data-lech></p><p class="lc-nhan">Trên ảnh, mặt tiền quay về</p><div class="lc-che lc-bon">' + nhan([[0, 'Trên'], [90, 'Phải'], [180, 'Dưới'], [270, 'Trái']], function (x) { return '<button type="button" data-mat="' + x[0] + '" aria-pressed="false">' + x[1] + '</button>'; }) + '</div>' + sl('mat', 'Chỉnh cho khớp nhà xiên', 0, 359.5, .5) + '</fieldset>' +
      '<fieldset><legend>Lớp chồng lên</legend>' + nhan([['son', 'Vòng 24 sơn'], ['cung', 'Tám cung'], ['bt', 'Bát trạch'], ['ft', 'Phi tinh'], ['ten', 'Tên phòng']], function (x) { return '<label class="tich"><input type="checkbox" data-lop="' + x[0] + '"> ' + x[1] + '</label>'; }) + '<label>Cách chia cung<select name="chia">' + chon([['quat', 'Hình quạt, mỗi cung 45°'], ['luoi', 'Chín ô đều theo khung nhà']], 'quat') + '</select></label><label>Bát trạch tính theo<select name="bt">' + chon([['nha', 'Tọa của nhà'], ['nguoi', 'Tuổi người ở']], 'nha') + '</select></label><div class="mau" data-nguoi><label>Năm sinh âm lịch<input name="ns" type="number" inputmode="numeric" min="1900" max="2100"></label><label>Giới tính<select name="nu">' + chon([['', 'Nam'], ['1', 'Nữ']], '') + '</select></label></div><div class="mau"><label>Năm xây hoặc dọn vào<input name="nam" type="number" inputmode="numeric" min="1864" max="2043"></label><label class="tich"><input type="checkbox" name="thay"> Dùng thế quái</label></div><p class="mo" data-van></p></fieldset>' +
      '<fieldset><legend>Khung nhìn</legend>' + sl('co', 'Cỡ vòng la bàn', 40, 150) + sl('zoom', 'Phóng bản vẽ', 50, 300) + sl('dam', 'Độ rõ của bản vẽ', 20, 100) + nut + ' gon" type="button" data-vua>Về vừa khung</button></fieldset></form></div><div class="ml-kq"></div><div class="ml-duoi"></div><datalist id="lc-ten">' + nhan(['Phòng khách', 'Bếp', 'Phòng ngủ', 'Phòng thờ', 'Nhà vệ sinh', 'Cửa chính', 'Cầu thang', 'Phòng ăn', 'Phòng làm việc', 'Sân', 'Giếng trời'], function (x) { return '<option value="' + x + '">'; }) + '</datalist>';
    var cv = $('canvas', g), x = cv.getContext('2d'), f = $('form.lc-dk', g), bao = $('[data-bao]', g), phu = $('[data-phu]', g), kq = $('.ml-kq', g);

    /* ---------- Phép đổi toạ độ: điểm nhớ theo tỉ lệ ảnh nên phóng, kéo không lệch ---------- */
    function kich() { var a = anh ? anh.width / anh.height : 1.4, w = W, h = W / a; if (h > 1700) { h = 1700; w = h * a; } HC = Math.max(700, Math.round(h)); return { w: w * S.zoom / 100, h: h * S.zoom / 100 }; }
    function raMan(p) { var k = kich(); return [W / 2 + (p[0] - .5) * k.w + S.dx * W, HC / 2 + (p[1] - .5) * k.h + S.dy * W]; }
    function raAnh(X, Y) { var k = kich(); return [(X - W / 2 - S.dx * W) / k.w + .5, (Y - HC / 2 - S.dy * W) / k.h + .5]; }
    function gocMan(b) { return (S.mat + b - S.do - 90) * Math.PI / 180; }
    function tinh() {
      S.z = P.doDo(S.do); S.van = P.vanNam(S.nam); S.b = P.tinhBan(S.van, mod(S.z.son + 12, 24), S.thay);
      var c = S.bt === 'nha' ? { ten: P.CUNG[S.b.cungToa][0], bit: XN.cc.CUNG[S.b.cungToa][3] } : XN.cc.cungPhi(S.ns, S.nu), t = {}; XN.cc.batTrach(c).forEach(function (r) { for (var k = 1; k < 10; k++) if (k !== 5 && P.CUNG[k][1] === r.huong) t[k] = r; }); S.tr = t; S.tenBT = c.ten; S.dt = dienTich();
    }
    /* Trọng tâm và diện tích từng cung của khung nhà đã chấm */
    function trongTam() { var a = 0, u = 0, v = 0, k = kich(), d_ = S.da.map(function (p) { return [p[0] * k.w, p[1] * k.h]; }); d_.forEach(function (p, i) { var q = d_[(i + 1) % d_.length], c = p[0] * q[1] - q[0] * p[1]; a += c; u += (p[0] + q[0]) * c; v += (p[1] + q[1]) * c; }); return Math.abs(a) < 1e-6 ? null : [u / (3 * a) / k.w, v / (3 * a) / k.h]; }
    function trongDa(p, d_) { var r = false; for (var i = 0, j = d_.length - 1; i < d_.length; j = i++) if ((d_[i][1] > p[1]) !== (d_[j][1] > p[1]) && p[0] < (d_[j][0] - d_[i][0]) * (p[1] - d_[i][1]) / (d_[j][1] - d_[i][1]) + d_[i][0]) r = !r; return r; }
    function khungNha() { // hộp bao nhà trong hệ trục có mặt tiền ở trên
      var t = -S.mat * Math.PI / 180, c = Math.cos(t), s = Math.sin(t), d_ = (S.da.length > 2 ? S.da : anh ? [[0, 0], [1, 0], [1, 1], [0, 1]] : NHA.vien).map(raMan).map(function (p) { return [p[0] * c - p[1] * s, p[0] * s + p[1] * c]; }), a = d_.map(function (p) { return p[0]; }), b = d_.map(function (p) { return p[1]; });
      return { x: Math.min.apply(0, a), y: Math.min.apply(0, b), X: Math.max.apply(0, a), Y: Math.max.apply(0, b), ra: function (u, v) { return [u * c + v * s, -u * s + v * c]; }, vao: function (p) { return [p[0] * c - p[1] * s, p[0] * s + p[1] * c]; } };
    }
    var O_LUOI = [[1, 0, 0], [2, 0, 1], [2, 1, 2], [2, 2, 3], [1, 2, 4], [0, 2, 5], [0, 1, 6], [0, 0, 7]]; // cột, hàng, số bước 45° từ mặt tiền
    function cungTai(p) { // điểm trên màn hình thuộc cung nào
      if (S.chia === 'luoi') { var k = khungNha(), q = k.vao(p), i = Math.max(0, Math.min(2, Math.floor((q[0] - k.x) / (k.X - k.x) * 3))), j = Math.max(0, Math.min(2, Math.floor((q[1] - k.y) / (k.Y - k.y) * 3))); if (i === 1 && j === 1) return 5; var o = O_LUOI.filter(function (z) { return z[0] === i && z[1] === j; })[0]; return VONG[mod(VONG.indexOf(S.b.cungHuong) + o[2], 8)]; }
      var t = raMan(S.tam), a = Math.atan2(p[1] - t[1], p[0] - t[0]) * 180 / Math.PI + 90 - S.mat + S.do; return VONG[mod(Math.round(a / 45), 8)];
    }
    function dienTich() {
      if (S.da.length < 3) return null; var d_ = S.da.map(raMan), a = d_.map(function (p) { return p[0]; }), b = d_.map(function (p) { return p[1]; }), x0 = Math.min.apply(0, a), y0 = Math.min.apply(0, b), w = (Math.max.apply(0, a) - x0) / 90, h = (Math.max.apply(0, b) - y0) / 90, r = {}, n = 0;
      for (var i = 0; i < 90; i++) for (var j = 0; j < 90; j++) { var p = [x0 + (i + .5) * w, y0 + (j + .5) * h]; if (trongDa(p, d_)) { var c = cungTai(p); r[c] = (r[c] || 0) + 1; n++; } } if (!n) return null; for (var k in r) r[k] = r[k] / n * 100; return r;
    }

    /* ---------- Nhà mẫu: nhà phố 5 × 16 m, vẽ nằm ngang, mặt tiền bên dưới ---------- */
    var NHA = { ten: [['Bếp', .172, .135], ['Vệ sinh', .47, .133], ['Phòng ngủ', .828, .135, 'right'], ['Phòng khách', .172, .88], ['Cầu thang', .828, .88, 'right']], vien: [[.16, .1], [.84, .1], [.84, .9], [.16, .9]], phong: [['Phòng khách', .16, .56, .52, .34], ['Cầu thang', .68, .56, .16, .34], ['Bếp', .16, .1, .3, .3], ['Vệ sinh', .46, .1, .16, .3], ['Phòng ngủ', .62, .1, .22, .46], ['Lối đi', .16, .4, .46, .16]] };
    function veMau(c, o, w, h) {
      c.fillStyle = '#fdfdf9'; c.fillRect(o[0], o[1], w, h); c.strokeStyle = '#1b1a18'; c.lineWidth = 5; c.textAlign = 'center'; c.font = '600 24px "Be Vietnam Pro", sans-serif';
      NHA.phong.forEach(function (p) { c.strokeRect(o[0] + p[1] * w, o[1] + p[2] * h, p[3] * w, p[4] * h); }); c.lineWidth = 13; c.strokeRect(o[0] + .16 * w, o[1] + .1 * h, .68 * w, .8 * h); c.fillStyle = '#fdfdf9'; c.fillRect(o[0] + .36 * w, o[1] + .9 * h - 9, .12 * w, 18); c.fillStyle = '#625e55'; if (!S.phong.length) { c.font = '600 21px ' + BV; NHA.ten.forEach(function (p) { c.textAlign = p[3] || 'left'; c.fillText(p[0], o[0] + p[1] * w, o[1] + p[2] * h); }); }
    }

    /* ---------- Vẽ ---------- */
    function chuGiua(t, X, Y, co, mau, dam, font) { x.font = (dam || 700) + ' ' + co + 'px ' + (font || BV); x.textAlign = 'center'; x.lineWidth = Math.max(4, co / 4.5); x.strokeStyle = 'rgba(253,253,249,.94)'; x.lineJoin = 'round'; x.strokeText(t, X, Y); x.fillStyle = mau || '#1b1a18'; x.fillText(t, X, Y); }
    function chuCung(c, X, Y) {
      var l = [], r = S.tr[c]; if (S.lop.cung) l.push([c === 5 ? 'Giữa nhà' : P.CUNG[c][0] + ', ' + tenPhia(c), 25, '#1b1a18', 700]); if (S.lop.bt && r) l.push([r.ten, 34, r.tot ? '#1f6b52' : '#b3261a', 800, 'Phudu, sans-serif']); if (S.lop.ft) l.push([S.b.M[c] + '  ' + S.b.V[c] + '  ' + S.b.H[c], 36, '#27466b', 800, 'Phudu, sans-serif']);
      var h = l.reduce(function (a, z) { return a + z[1] * 1.12; }, 0), y = Y - h / 2; l.forEach(function (z) { y += z[1] * 1.12; chuGiua(z[0], X, y - z[1] * .22, z[1], z[2], z[3], z[4]); });
    }
    function ve() {
      var k = kich(); if (cv.height !== HC || cv.width !== W) { cv.width = W; cv.height = HC; } x.setTransform(1, 0, 0, 1, 0, 0); x.fillStyle = '#e9eae2'; x.fillRect(0, 0, W, HC); var o = raMan([0, 0]);
      x.globalAlpha = S.dam / 100; if (anh) x.drawImage(anh, o[0], o[1], k.w, k.h); else veMau(x, o, k.w, k.h); x.globalAlpha = 1;
      var t = raMan(S.tam), R = Math.min(W, HC) * .46 * S.co / 100, xa_ = Math.hypot(W, HC) * 1.2;
      if (S.da.length) { x.beginPath(); S.da.map(raMan).forEach(function (p, i) { x[i ? 'lineTo' : 'moveTo'](p[0], p[1]); }); if (S.da.length > 2) { x.closePath(); x.fillStyle = 'rgba(243,182,31,.12)'; x.fill(); } x.strokeStyle = '#8a5600'; x.lineWidth = 5; x.setLineDash([16, 10]); x.stroke(); x.setLineDash([]); if (che === 'da') S.da.map(raMan).forEach(function (p) { x.beginPath(); x.arc(p[0], p[1], 11, 0, 7); x.fillStyle = '#f3b61f'; x.fill(); x.strokeStyle = '#1b1a18'; x.lineWidth = 4; x.stroke(); }); }
      var chia = S.lop.cung || S.lop.bt || S.lop.ft;
      if (chia && S.chia === 'luoi') {
        var n = khungNha(), cw = (n.X - n.x) / 3, ch = (n.Y - n.y) / 3; x.lineWidth = 4; x.strokeStyle = '#1b1a18';
        for (var i = 0; i < 4; i++) { [[n.ra(n.x + i * cw, n.y), n.ra(n.x + i * cw, n.Y)], [n.ra(n.x, n.y + i * ch), n.ra(n.X, n.y + i * ch)]].forEach(function (z) { x.beginPath(); x.moveTo(z[0][0], z[0][1]); x.lineTo(z[1][0], z[1][1]); x.stroke(); }); }
      } else if (chia) {
        if (S.lop.bt) VONG.forEach(function (c, i) { var a = gocMan(i * 45 - 22.5), b = gocMan(i * 45 + 22.5); x.beginPath(); x.moveTo(t[0], t[1]); x.arc(t[0], t[1], R * .86, a, b); x.closePath(); x.fillStyle = S.tr[c].tot ? 'rgba(31,107,82,.13)' : 'rgba(179,38,26,.09)'; x.fill(); });
        for (var j = 0; j < 8; j++) { var a = gocMan(j * 45 + 22.5); [['rgba(253,253,249,.85)', 8], ['#1b1a18', 3.4]].forEach(function (z) { x.beginPath(); x.moveTo(t[0], t[1]); x.lineTo(t[0] + xa_ * Math.cos(a), t[1] + xa_ * Math.sin(a)); x.strokeStyle = z[0]; x.lineWidth = z[1]; x.stroke(); }); }
        VONG.forEach(function (c, i) { var a = gocMan(i * 45), r = R * (S.lop.son ? .62 : .7); chuCung(c, t[0] + r * Math.cos(a), t[1] + r * Math.sin(a)); });
        if (S.lop.ft) chuCung2(t);
      }
      if (S.lop.son) {
        for (var s = 0; s < 24; s++) { var a1 = gocMan(s * 15 - 7.5), a2 = gocMan(s * 15 + 7.5), am = gocMan(s * 15), la = s === S.z.son ? ['#b3261a', '#fdfdf9'] : s === mod(S.z.son + 12, 24) ? ['#7a4a2a', '#fdfdf9'] : P.DUONG[s] ? ['rgba(252,239,196,.94)', '#1b1a18'] : ['rgba(253,253,249,.94)', '#1b1a18']; x.beginPath(); x.arc(t[0], t[1], R, a1, a2); x.arc(t[0], t[1], R * .87, a2, a1, true); x.closePath(); x.fillStyle = la[0]; x.fill(); x.strokeStyle = '#1b1a18'; x.lineWidth = 2.6; x.stroke(); x.save(); x.translate(t[0] + R * .935 * Math.cos(am), t[1] + R * .935 * Math.sin(am)); var q = mod(am * 180 / Math.PI + 90, 360); x.rotate((q > 90 && q < 270 ? q + 180 : q) * Math.PI / 180); x.fillStyle = la[1]; x.textAlign = 'center'; x.font = '700 ' + Math.max(15, Math.round(R * .056)) + 'px ' + BV; x.fillText(SON[s], 0, R * .02); x.restore(); }
        for (var v = 0; v < 72; v++) { var g1 = gocMan(v * 5), d1 = R * (v % 9 ? 1.02 : 1.04); x.beginPath(); x.moveTo(t[0] + R * Math.cos(g1), t[1] + R * Math.sin(g1)); x.lineTo(t[0] + d1 * Math.cos(g1), t[1] + d1 * Math.sin(g1)); x.strokeStyle = '#1b1a18'; x.lineWidth = v % 9 ? 2 : 4; x.stroke(); }
      }
      if (chia && S.chia === 'luoi') { // chữ chín ô nằm trên vòng la bàn, có nền lót cho dễ đọc
        var n2 = khungNha(), w2 = (n2.X - n2.x) / 3, h2 = (n2.Y - n2.y) / 3, gl = gocMan(S.do + 180), cao = (S.lop.cung ? 28 : 0) + (S.lop.bt ? 38 : 0) + (S.lop.ft ? 40 : 0);
        O_LUOI.concat([[1, 1, 9]]).forEach(function (z) { var giua = z[2] === 9, c = giua ? 5 : VONG[mod(VONG.indexOf(S.b.cungHuong) + z[2], 8)], p = n2.ra(n2.x + (z[0] + .5) * w2, n2.y + (z[1] + .5) * h2), hh = giua ? cao - (S.lop.bt ? 38 : 0) : cao; if (giua) p = [p[0] + 74 * Math.cos(gl), p[1] + 74 * Math.sin(gl)]; if (hh) { x.fillStyle = 'rgba(253,253,249,.88)'; x.fillRect(p[0] - 104, p[1] - hh / 2 - 6, 208, hh + 12); } chuCung(c, p[0], p[1]); });
      }
      if (S.lop.ten) S.phong.forEach(function (p) { var m = raMan(p); x.font = '700 26px ' + BV; var w = x.measureText(p[2]).width + 28; x.fillStyle = '#1b1a18'; x.fillRect(m[0] - w / 2, m[1] - 21, w, 42); x.fillStyle = '#fdfdf9'; x.textAlign = 'center'; x.fillText(p[2], m[0], m[1] + 9); });
      var gh = gocMan(S.do), z = Math.max(70, R * .3); x.strokeStyle = x.fillStyle = '#b3261a'; x.lineWidth = 8; x.beginPath(); x.moveTo(t[0], t[1]); x.lineTo(t[0] + z * Math.cos(gh), t[1] + z * Math.sin(gh)); x.stroke(); x.beginPath(); [[z + 30, 0], [z - 6, -19], [z - 6, 19]].forEach(function (q, i) { x[i ? 'lineTo' : 'moveTo'](t[0] + q[0] * Math.cos(gh) - q[1] * Math.sin(gh), t[1] + q[0] * Math.sin(gh) + q[1] * Math.cos(gh)); }); x.fill(); x.beginPath(); x.arc(t[0], t[1], 11, 0, 7); x.fillStyle = '#f3b61f'; x.fill(); x.strokeStyle = '#1b1a18'; x.lineWidth = 4; x.stroke();
      chuGiua('LichXua.com', W - 110, HC - 24, 28, '#1b1a18', 800, 'Phudu, sans-serif');
    }
    function chuCung2(t) { var a = gocMan(S.do + 180), X = t[0] + 62 * Math.cos(a), Y = t[1] + 62 * Math.sin(a); x.fillStyle = 'rgba(253,253,249,.94)'; x.fillRect(X - 78, Y - 20, 156, 40); chuGiua('Giữa ' + S.b.M[5] + '  ' + S.b.V[5] + '  ' + S.b.H[5], X, Y + 9, 25, '#27466b', 700); }
    var cho_ = 0; function veLai() { if (!cho_) cho_ = requestAnimationFrame(function () { cho_ = 0; ve(); }); }

    /* ---------- Bảng kết quả ---------- */
    function thuocTinh() { var h = S.z; return 'Hướng ' + SON[h.son] + ' ' + le1_(S.do) + '°, tọa ' + SON[mod(h.son + 12, 24)]; }
    function bangKQ() {
      var ph = {}; S.phong.forEach(function (p) { var c = cungTai(raMan(p)); (ph[c] = ph[c] || []).push(p[2]); });
      return bang(['Cung', 'Phòng', 'Diện tích', 'Bát trạch', 'Phi tinh sơn, vận, hướng'], [S.b.cungHuong].concat(VONG.filter(function (c) { return c !== S.b.cungHuong; }), [5]).map(function (c) { var r = S.tr[c]; return ['<b>' + (c === 5 ? 'Giữa nhà' : P.CUNG[c][0] + ', ' + tenPhia(c)) + '</b>' + (c === S.b.cungHuong ? ' (mặt tiền)' : c === S.b.cungToa ? ' (lưng nhà)' : ''), ph[c] ? ph[c].map(sach).join(', ') : '', S.dt ? (c === 5 && S.chia === 'quat' ? '' : le1_(S.dt[c] || 0) + '%') : 'chưa chấm góc', r ? '<b class="' + (r.tot ? 'lc-tot' : 'lc-xau') + '">' + r.ten + '</b>, ' + CG.DU_NIEN[r.ten][1] : '', S.b.M[c] + ', ' + S.b.V[c] + ', ' + S.b.H[c]]; }));
    }
    function veKQ() {
      tinh(); var z = S.z, kh = S.dt && S.chia === 'quat' ? VONG.filter(function (c) { return (S.dt[c] || 0) < 5; }) : [];
      $('[data-lech]', g).textContent = 'Sơn ' + SON[z.son] + ', lệch tâm sơn ' + le1_(Math.abs(z.lech)) + '°.' + (z.khongVong ? ' Sát ranh với ' + SON[z.ke] + ' (' + z.khongVong + ' không vong), nên đo lại vài lần.' : z.kiem ? ' Kiêm ' + SON[z.ke] + ', có phái dùng thế quái.' : '');
      $('[data-van]', g).textContent = 'Tinh bàn lập theo vận ' + S.van + (S.bt === 'nguoi' ? '. Bát trạch theo cung phi ' + S.tenBT : '. Bát trạch theo tọa ' + S.tenBT) + '.';
      kq.innerHTML = '<h3>' + (ten ? sach(ten) + ': ' : '') + thuocTinh() + '</h3>' + bangKQ() + (kh.length ? '<p>Nhà ít diện tích ở ' + kh.map(function (c) { return tenPhia(c); }).join(', ') + ' (dưới 5%). Sách gọi là khuyết góc, nhà ống dài thì hay gặp.</p>' : '') + '<p class="mo">Tên bát trạch và số sao là cách xếp chỗ của người xưa. Thông gió, ánh sáng, lối thoát hiểm vẫn phải xét trước.</p>';
    }
    function phep() { return 'lập cực tại ' + (S.tuDa ? 'trọng tâm khung nhà' : 'điểm người xem chọn') + '; chia cung ' + (S.chia === 'quat' ? 'hình quạt 45°' : 'chín ô đều') + '; độ la bàn ghi theo số người đo, chưa cộng trừ độ lệch từ; bát trạch theo ' + (S.bt === 'nha' ? 'tọa nhà' : 'cung phi năm ' + S.ns + (S.nu ? ' nữ' : ' nam')) + '; phi tinh Thẩm thị, vận ' + S.van + (S.thay ? ', có thế quái' : ', hạ quái') + '.'; }
    function duLieu() { var r = {}; Object.keys(MAC).forEach(function (k) { r[k] = S[k]; }); r = JSON.parse(JSON.stringify(r)); r.tenAnh = tenAnh; r.tuDa = !!S.tuDa; r.ghi = ghi; return r; }
    function banIn() { return '<h2>' + (ten ? sach(ten) : 'Bản vẽ lập cực') + '</h2><p>' + thuocTinh() + '. Năm xây hoặc dọn vào ' + S.nam + ', vận ' + S.van + '.</p><img class="lc-in" src="' + cv.toDataURL('image/jpeg', .9) + '" alt="">' + bangKQ() + '<p>Lập tại www.lichxua.com. Tri thức truyền thống, để tham khảo.</p>'; }
    function chuChep() { return (ten ? ten + '\n' : '') + thuocTinh() + ', vận ' + S.van + '\n' + VONG.concat(5).map(function (c) { var r = S.tr[c]; return (c === 5 ? 'Giữa nhà' : P.CUNG[c][0] + ' ' + tenPhia(c)) + ': ' + (r ? r.ten + ', ' : '') + 'sơn ' + S.b.M[c] + ' vận ' + S.b.V[c] + ' hướng ' + S.b.H[c]; }).join('\n') + '\nPhép tính: ' + phep() + '\nLập tại www.lichxua.com'; }
    function moSo() { SO.ve($('.ml-so-luu', g), function (m) { ten = m.ten; var u = m.du; S = Object.assign(moi(), u); delete S.tenAnh; delete S.ghi; ghi = u.ghi || ''; if (u.tenAnh && u.tenAnh !== tenAnh) { anh = null; tenAnh = ''; bao.textContent = 'Đã mở số liệu của “' + ten + '”. Sổ không giữ ảnh, bạn mở lại tệp ' + u.tenAnh + ' thì tâm và góc nhà về đúng chỗ.'; tenAnh = ''; choAnh = u.tenAnh; } dien(); capNhat(); veNut(); g.scrollIntoView({ block: 'start' }); }, 'Bản vẽ đã lưu'); }
    var choAnh = '';
    function tenGoi() { return ten || 'Nhà hướng ' + SON[S.z.son] + ' ' + S.nam; }
    function veNut() { hangNut($('.ml-duoi', g), { so: SO, goiY: tenGoi, du: duLieu, ghi: function (v) { ghi = v; }, sau: moSo, tep: function () { return 'ban-ve-lap-cuc.png'; }, link: { loi: 'Link chỉ mang hướng nhà, năm xây và cách chia cung. Ảnh bản vẽ, tên phòng, năm sinh người ở nằm lại máy này.', duoi: function () { return XN.lk.vietNha(S); } }, chu: chuChep, anh: function () { ve(); return Promise.resolve(cv); }, giay: banIn, phep: phep }); }

    /* ---------- Điều khiển ---------- */
    var HD = { tam: 'Chạm vào điểm giữa nhà. Dùng phím mũi tên để nhích từng chút.', da: 'Chạm lần lượt từng góc tường ngoài, đi vòng quanh nhà. Đủ ba góc trở lên thì lấy được trọng tâm.', phong: 'Gõ tên phòng rồi chạm vào chỗ của phòng ấy.', keo: 'Kéo để dời bản vẽ. Phóng to ở phần Khung nhìn.' };
    function vePhu() {
      $$('[data-che]', g).forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.che === che); }); $('[data-huong-dan]', g).textContent = HD[che]; cv.style.touchAction = che === 'keo' ? 'none' : 'manipulation';
      if (che === 'da') { phu.innerHTML = nut + ' chinh" type="button" data-tt' + (S.da.length < 3 ? ' disabled' : '') + '>Đặt tâm ở trọng tâm</button>' + nut + '" type="button" data-lui' + (S.da.length ? '' : ' disabled') + '>Bỏ góc vừa chấm</button>' + nut + '" type="button" data-xoa' + (S.da.length ? '' : ' disabled') + '>Chấm lại từ đầu</button>'; $('[data-tt]', phu).onclick = function () { var t = trongTam(); if (t) { S.tam = t; S.tuDa = true; bao.textContent = 'Tâm đã đặt ở trọng tâm của khung ' + S.da.length + ' góc.'; capNhat(); } }; $('[data-lui]', phu).onclick = function () { S.da.pop(); capNhat(); vePhu(); }; $('[data-xoa]', phu).onclick = function () { S.da = []; capNhat(); vePhu(); }; }
      else if (che === 'phong') { var cu_ = $('input', phu), giu = cu_ ? cu_.value : 'Bếp'; phu.innerHTML = '<label>Tên phòng<input data-ten list="lc-ten" maxlength="24" autocomplete="off"></label>' + nhan(S.phong, function (p, i) { return '<button type="button" class="lc-nhan-phong" data-bo="' + i + '" aria-label="Bỏ ' + sach(p[2]) + '">' + sach(p[2]) + ' ×</button>'; }); $('[data-ten]', phu).value = giu; $$('[data-bo]', phu).forEach(function (b) { b.onclick = function () { S.phong.splice(so(b.dataset.bo), 1); capNhat(); vePhu(); }; }); }
      else phu.innerHTML = '';
    }
    function dien() {
      f['do'].value = Math.round(S.do * 10) / 10; f.son.value = P.doDo(S.do).son; f.thay.checked = S.thay; f.nam.value = S.nam; f.ns.value = S.ns; f.nu.value = S.nu ? '1' : ''; f.bt.value = S.bt; f.chia.value = S.chia; $('[data-nguoi]', f).hidden = S.bt !== 'nguoi'; $$('[data-lop]', f).forEach(function (i) { i.checked = !!S.lop[i.dataset.lop]; }); $$('[data-s]', f).forEach(function (i) { i.value = S[i.dataset.s]; }); nhanSo(); vePhu();
    }
    function nhanSo() { $$('[data-o]', f).forEach(function (o) { var k = o.dataset.o; o.textContent = ' ' + le1_(S[k]) + (k === 'mat' ? '°' : '%'); }); $$('[data-mat]', f).forEach(function (b) { b.setAttribute('aria-pressed', so(b.dataset.mat) === S.mat); }); }
    function capNhat() { veKQ(); veLai(); var o = $('.ml-luu input', g); if (o) o.placeholder = tenGoi(); }
    f.onsubmit = function (e) { e.preventDefault(); };
    f.oninput = function (e) {
      var i = e.target, k; if ((k = i.dataset.s)) { S[k] = parseFloat(i.value); nhanSo(); if (k === 'mat') capNhat(); else veLai(); return; } if ((k = i.dataset.lop)) { S.lop[k] = i.checked; veLai(); return; }
      if (i.name === 'do') { var v = parseFloat(i.value); if (!(v >= 0 && v <= 360)) return; S.do = v % 360; f.son.value = P.doDo(S.do).son; } else if (i.name === 'son') { S.do = so(i.value) * 15; f['do'].value = S.do; } else if (i.name === 'nam') { var n = so(i.value); if (!(n >= 1864 && n <= 2043)) return; S.nam = n; } else if (i.name === 'ns') { var s = so(i.value); if (!(s >= 1900 && s <= 2100)) return; S.ns = s; } else if (i.name === 'nu') S.nu = !!i.value; else if (i.name === 'thay') S.thay = i.checked; else if (i.name === 'bt') { S.bt = i.value; $('[data-nguoi]', f).hidden = S.bt !== 'nguoi'; } else if (i.name === 'chia') S.chia = i.value; else return;
      capNhat();
    };
    $$('[data-mat]', f).forEach(function (b) { b.onclick = function () { S.mat = so(b.dataset.mat); $('[data-s=mat]', f).value = S.mat; nhanSo(); capNhat(); }; });
    $('[data-vua]', f).onclick = function () { S.zoom = 100; S.co = 100; S.dx = S.dy = 0; $$('[data-s]', f).forEach(function (i) { i.value = S[i.dataset.s]; }); nhanSo(); capNhat(); };
    $$('[data-che]', g).forEach(function (b) { b.onclick = function () { che = b.dataset.che; vePhu(); veLai(); }; });
    function vaoMan(e) { var r = cv.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * W, (e.clientY - r.top) / r.height * HC]; }
    var keo = null;
    cv.onpointerdown = function (e) { if (che !== 'keo') return; keo = [vaoMan(e), S.dx, S.dy]; cv.setPointerCapture(e.pointerId); };
    cv.onpointermove = function (e) { if (!keo) return; var p = vaoMan(e); S.dx = keo[1] + (p[0] - keo[0][0]) / W; S.dy = keo[2] + (p[1] - keo[0][1]) / W; veLai(); };
    cv.onpointerup = cv.onpointercancel = function () { if (keo) { keo = null; capNhat(); } };
    cv.onclick = function (e) {
      var m = vaoMan(e), p = raAnh(m[0], m[1]); if (che === 'tam') { S.tam = p; S.tuDa = false; } else if (che === 'da') { if (S.da.length < 40) S.da.push(p); } else if (che === 'phong') { var t = $('[data-ten]', phu).value.trim(); if (!t) { bao.textContent = 'Bạn gõ tên phòng trước đã.'; return; } S.phong.push([p[0], p[1], t]); } else return;
      capNhat(); vePhu();
    };
    cv.onkeydown = function (e) { var b = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (!b || che !== 'tam') return; e.preventDefault(); var k = kich(), n = e.shiftKey ? 12 : 3; S.tam = [S.tam[0] + b[0] * n / k.w, S.tam[1] + b[1] * n / k.h]; S.tuDa = false; capNhat(); };
    $('.lc-tep input', g).onchange = function () {
      var t = this.files[0], ip = this; if (!t) return; var u = URL.createObjectURL(t), i = new Image();
      i.onload = function () { // thu ảnh điện thoại quá lớn về tối đa 2.600 px cho nhẹ máy
        var k = Math.min(1, 2600 / Math.max(i.naturalWidth, i.naturalHeight)), c = d.createElement('canvas'); c.width = Math.max(1, Math.round(i.naturalWidth * k)); c.height = Math.max(1, Math.round(i.naturalHeight * k)); c.getContext('2d').drawImage(i, 0, 0, c.width, c.height); URL.revokeObjectURL(u); anh = c; tenAnh = t.name.slice(0, 80);
        if (choAnh && choAnh === tenAnh) bao.textContent = 'Đã ghép ảnh vào số liệu trong sổ.'; else { S.tam = [.5, .5]; S.da = []; S.phong = []; S.dx = S.dy = 0; S.zoom = 100; bao.textContent = 'Đã mở ' + tenAnh + '. Ảnh nằm trên máy này. Giờ bạn đặt tâm nhà.'; che = 'tam'; } choAnh = ''; dien(); capNhat(); ip.value = '';
      };
      i.onerror = function () { URL.revokeObjectURL(u); bao.textContent = 'Máy không mở được tệp này. Bạn chọn ảnh JPG hoặc PNG, bản vẽ PDF thì chụp màn hình lại.'; ip.value = ''; }; i.src = u;
    };
    $('[data-mau]', g).onclick = function () { anh = null; tenAnh = ''; choAnh = ''; ten = ''; ghi = ''; S = moi(); bao.textContent = 'Đang hiện nhà mẫu.'; dien(); capNhat(); veNut(); };
    var goc = M.theoLink(XN.lk.docNha); if (goc) { Object.assign(S, goc); bao.textContent = 'Đã nhận hướng nhà và năm xây từ link. Nhà đang hiện là nhà mẫu, bạn mở ảnh bản vẽ của mình để đặt tâm.'; }
    tinh(); dien(); capNhat(); moSo(); veNut(); choChu().then(ve);
  };
