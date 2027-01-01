/* Phần tính của 12 công cụ thêm (cung phi, thước Lỗ Ban, thần số, cung hoàng đạo, ngày giỗ, đầy tháng, đếm ngày, hợp tuổi).
   Hàm thuần, không đụng trang; dung.mjs ghép ngay sau lich.js. Kiểm thử: test/cong-cu.test.mjs */
XN.cc = (function (X) {
  function mod(a, n) { return ((a % n) + n) % n; }
  function D(j) { return X.tuJd(j); }
  function J(n) { return X.jd(n.d, n.m, n.y); }
  function gon(n, giu) { while (n > 9 && !(giu && giu(n))) n = String(n).split('').reduce(function (a, b) { return a + +b; }, 0); return n; }
  function chuSo(s) { return String(s).replace(/\D/g, '').split('').map(Number); }
  function tong(a) { return a.reduce(function (x, y) { return x + y; }, 0); }

  /* ===== Cung phi và tám hướng ===== */
  /* bit: 1 = hào trên, 2 = hào giữa, 4 = hào dưới (dương = 1) */
  var CUNG = { 1: ['Khảm', 'Thủy', 'Bắc', 2], 2: ['Khôn', 'Thổ', 'Tây Nam', 0], 3: ['Chấn', 'Mộc', 'Đông', 4], 4: ['Tốn', 'Mộc', 'Đông Nam', 3], 6: ['Càn', 'Kim', 'Tây Bắc', 7], 7: ['Đoài', 'Kim', 'Tây', 6], 8: ['Cấn', 'Thổ', 'Đông Bắc', 1], 9: ['Ly', 'Hỏa', 'Nam', 5] };
  var TRUONG = {
    1: ['Sinh Khí', 1, 'tài lộc, sức sống'], 6: ['Thiên Y', 1, 'sức khỏe'], 7: ['Diên Niên', 1, 'hòa thuận'], 0: ['Phục Vị', 1, 'yên ổn'],
    4: ['Họa Hại', 0, 'hay lặt vặt'], 5: ['Lục Sát', 0, 'dễ xích mích'], 3: ['Ngũ Quỷ', 0, 'hay hao tốn'], 2: ['Tuyệt Mệnh', 0, 'xếp cuối bảng']
  };
  var THU_TU = [1, 6, 7, 0, 4, 5, 3, 2];
  function cungPhi(nam, nu) {
    var s = gon(tong(chuSo(nam))), k = nu ? mod(4 + s, 9) : mod(11 - s, 9);
    k = k || 9; if (k === 5) k = nu ? 8 : 2;
    var c = CUNG[k];
    return { so: k, ten: c[0], hanh: c[1], huong: c[2], dong: [1, 3, 4, 9].indexOf(k) >= 0, bit: c[3] };
  }
  function batTrach(cung) {
    return THU_TU.map(function (x) {
      for (var k in CUNG) if ((CUNG[k][3] ^ x) === cung.bit) return { huong: CUNG[k][2], ten: TRUONG[x][0], tot: !!TRUONG[x][1], y: TRUONG[x][2] };
    });
  }
  function hopCung(a, b) { var t = TRUONG[a.bit ^ b.bit]; return { ten: t[0], tot: !!t[1], y: t[2] }; }

  /* ===== Thước Lỗ Ban ===== (đơn vị mm) */
  var LO_BAN = {
    52: { dai: 522, ten: 'Thước 52,2 cm', dung: 'Khoảng thông thủy: cửa đi, cửa sổ, lọt lòng', cung: [['Quý Nhân', 1, ['Quyền lộc', 'Trung tín', 'Tác quan', 'Phát đạt', 'Thông minh']], ['Hiểm Họa', 0], ['Thiên Tai', 0], ['Thiên Tài', 1, ['Thi thơ', 'Văn học', 'Thanh quý', 'Tác lộc', 'Thiên lộc']], ['Phúc Lộc', 1, ['Trí tồn', 'Phú quý', 'Tiến bửu', 'Thập thiện', 'Văn chương']], ['Cô Độc', 0], ['Thiên Tặc', 0], ['Tể Tướng', 1, ['Đại tài', 'Thi thơ', 'Hoạnh tài', 'Hiếu tử', 'Quý nhân']]] },
    42: { dai: 429, ten: 'Thước 42,9 cm', dung: 'Khối đặc trong nhà: bậc, bệ, bếp, tủ, giường', cung: [['Tài', 1, ['Tài đức', 'Bảo khố', 'Lục hợp', 'Nghênh phúc']], ['Bệnh', 0], ['Ly', 0], ['Nghĩa', 1, ['Thêm đinh', 'Ích lợi', 'Quý tử', 'Đại cát']], ['Quan', 1, ['Thuận khoa', 'Hoạnh tài', 'Tiến ích', 'Phú quý']], ['Kiếp', 0], ['Hại', 0], ['Bản', 1, ['Tài chí', 'Đăng khoa', 'Tiến bảo', 'Hưng vượng']]] },
    38: { dai: 388, ten: 'Thước 38,8 cm', dung: 'Đồ thờ và phần âm: bàn thờ, khám thờ, mộ phần', cung: [['Đinh', 1, ['Phúc tinh', 'Cập đệ', 'Tài vượng', 'Đăng khoa']], ['Hại', 0], ['Vượng', 1, ['Thiên đức', 'Hỷ sự', 'Tiến bảo', 'Nạp phúc']], ['Khổ', 0], ['Nghĩa', 1, ['Đại cát', 'Tài vượng', 'Ích lợi', 'Thiên khố']], ['Quan', 1, ['Phú quý', 'Tiến bảo', 'Hoạnh tài', 'Thuận khoa']], ['Tử', 0], ['Hưng', 1, ['Đăng khoa', 'Quý tử', 'Thêm đinh', 'Hưng vượng']], ['Thất', 0], ['Tài', 1, ['Nghênh phúc', 'Lục hợp', 'Tiến bảo', 'Tài đức']]] }
  };
  function loBan(mm, loai) {
    var t = LO_BAN[loai], n = t.cung.length, r = t.dai / n, v = mm % t.dai, i = Math.min(n - 1, Math.floor(v / r + 1e-9)), c = t.cung[i], goc = Math.floor(mm / t.dai + 1e-9) * t.dai;
    var nho = c[2] ? c[2][Math.min(c[2].length - 1, Math.floor((v - i * r) / (r / c[2].length) + 1e-9))] : '';
    return { cung: c[0], tot: !!c[1], nho: nho, tu: goc + i * r, den: goc + (i + 1) * r };
  }
  /* Số chẵn mm gần nhất nằm trong khoảng đỏ, cách mép ít nhất 2 mm. dau = -1 nhỏ hơn, 1 lớn hơn. */
  function soDep(mm, loais, dau, max) {
    var v = Math.round(mm);
    for (var b = 1; b <= (max || 1500); b++) {
      var x = v + dau * b; if (x < 20) return null;
      if (loais.every(function (l) { var k = loBan(x, l); return k.tot && x - k.tu >= 2 && k.den - x >= 2; })) return x;
    }
    return null;
  }

  /* ===== Thần số học (lối Pythagoras quen ở Việt Nam: 2 đến 11 và 22/4) ===== */
  function thanSo(d, m, y) {
    var so = chuSo(d + '' + m + y), buoc = [], t = tong(so);
    buoc.push(so.join(' + ') + ' = ' + t);
    while (t > 11 && t !== 22) { var a = chuSo(t), u = tong(a); buoc.push(a.join(' + ') + ' = ' + u); t = u; }
    var dem = {}; for (var i = 1; i <= 9; i++) dem[i] = so.filter(function (x) { return x === i; }).length;
    return { so: t, ten: t === 22 ? '22/4' : String(t), buoc: buoc, dem: dem, truc: TRUC.filter(function (z) { return z[0].every(function (x) { return dem[x]; }); }), trong: TRUC.filter(function (z) { return z[0].every(function (x) { return !dem[x]; }); }) };
  }
  var TRUC = [[[1, 2, 3], 'Trục kế hoạch'], [[4, 5, 6], 'Trục ý chí'], [[7, 8, 9], 'Trục hành động'], [[1, 4, 7], 'Trục thực tế'], [[2, 5, 8], 'Trục cân bằng'], [[3, 6, 9], 'Trục trí tuệ'], [[1, 5, 9], 'Trục quyết tâm'], [[3, 5, 7], 'Trục nhạy cảm']];
  function namCaNhan(d, m, nam) {
    var so = chuSo(d + '' + m + nam), t = tong(so), b = [so.join(' + ') + ' = ' + t];
    while (t > 9) { var a = chuSo(t), u = tong(a); b.push(a.join(' + ') + ' = ' + u); t = u; }
    return { so: t, buoc: b };
  }

  /* ===== Cung hoàng đạo: mỗi cung 30 độ hoàng kinh, bắt đầu từ Xuân phân ===== */
  var SAO = [['Bạch Dương', 'con cừu', 'Lửa', '21/3 – 19/4'], ['Kim Ngưu', 'con bò', 'Đất', '20/4 – 20/5'], ['Song Tử', 'hai anh em', 'Khí', '21/5 – 20/6'], ['Cự Giải', 'con cua', 'Nước', '21/6 – 22/7'], ['Sư Tử', 'con sư tử', 'Lửa', '23/7 – 22/8'], ['Xử Nữ', 'cô gái', 'Đất', '23/8 – 22/9'], ['Thiên Bình', 'cái cân', 'Khí', '23/9 – 22/10'], ['Bọ Cạp', 'con bọ cạp', 'Nước', '23/10 – 21/11'], ['Nhân Mã', 'người bắn cung', 'Lửa', '22/11 – 21/12'], ['Ma Kết', 'con dê biển', 'Đất', '22/12 – 19/1'], ['Bảo Bình', 'người gánh nước', 'Khí', '20/1 – 18/2'], ['Song Ngư', 'hai con cá', 'Nước', '19/2 – 20/3']];
  var TRUNG_KHI = ['Xuân phân', 'Cốc vũ', 'Tiểu mãn', 'Hạ chí', 'Đại thử', 'Xử thử', 'Thu phân', 'Sương giáng', 'Tiểu tuyết', 'Đông chí', 'Đại hàn', 'Vũ thủy'];
  function cungSao(d, m, y) {
    var j = X.jd(d, m, y), a = Math.floor(X.kinhDo(j) / 30), b = Math.floor(X.kinhDo(j + 0.99999) / 30), ra = { so: a, ten: SAO[a][0], hinh: SAO[a][1], nhom: SAO[a][2], khi: TRUNG_KHI[a] };
    if (a !== b) {
      var lo = 0, hi = 1; for (var i = 0; i < 24; i++) { var g = (lo + hi) / 2; if (Math.floor(X.kinhDo(j + g) / 30) === a) lo = g; else hi = g; }
      ra.giap = { gio: Math.round(hi * 24), so: b, ten: SAO[b][0], hinh: SAO[b][1], nhom: SAO[b][2], khi: TRUNG_KHI[b] };
    }
    return ra;
  }

  /* ===== Ngày âm cách nhiều tháng, nhiều năm ===== */
  function dauThang(n) { var a = X.sangAm(n.d, n.m, n.y); return J(n) - a.d + 1; }
  function doDai(dau) { return X.sangAm(D(dau + 29).d, D(dau + 29).m, D(dau + 29).y).d === 1 ? 29 : 30; }
  /* Cùng ngày âm ở năm khác, luôn lấy tháng thường; tháng thiếu thì lùi về 29. */
  function amNam(a, nam) {
    var s = X.sangDuong(a.d, a.m, nam, 0), lui = false;
    if (!s && a.d === 30) { s = X.sangDuong(29, a.m, nam, 0); lui = true; }
    return s && { ngay: s, lui: lui };
  }
  /* Cùng ngày âm của tháng kế tiếp (tính cả tháng nhuận). */
  function amThangSau(n) {
    var a = X.sangAm(n.d, n.m, n.y), d2 = dauThang(n) + doDai(dauThang(n)), dai = doDai(d2);
    return { j: d2 + Math.min(a.d, dai) - 1, lui: a.d > dai };
  }

  /* ===== Mốc giỗ ===== ngày mất tính là ngày thứ nhất */
  function mocGio(n, soNam) {
    var j = J(n), a = X.sangAm(n.d, n.m, n.y), r = { am: a, tuan: [], gio: [] };
    for (var i = 1; i <= 7; i++) r.tuan.push({ thu: i, ngay: D(j + 7 * i - 1) });
    r.n49 = D(j + 48); r.n100 = D(j + 99);
    for (var k = 1; k <= (soNam || 10); k++) { var z = amNam(a, a.y + k); if (z) r.gio.push({ thu: k, ten: k === 1 ? 'Giỗ đầu' : k === 2 ? 'Giỗ hết' : 'Giỗ năm thứ ' + k, ngay: z.ngay, truoc: D(J(z.ngay) - 1), lui: z.lui }); }
    return r;
  }

  /* ===== Đầy tháng, thôi nôi ===== le: 'lui' (gái lùi hai, trai lùi một), 'troi' (trai trồi một, gái sụt hai), 'dung' (đúng ngày), 'duong' (theo dương lịch) */
  function dayThang(n, gai, le) {
    var a = X.sangAm(n.d, n.m, n.y), them = le === 'dung' || le === 'duong' ? 0 : gai ? -2 : le === 'troi' ? 1 : -1, t, nm;
    if (le === 'duong') {
      var m2 = n.m % 12 + 1, y2 = n.y + (n.m === 12 ? 1 : 0), d2 = n.d; while (!X.hopLe(d2, m2, y2)) d2--;
      t = { d: d2, m: m2, y: y2 }; nm = X.hopLe(n.d, n.m, n.y + 1) ? { d: n.d, m: n.m, y: n.y + 1 } : { d: 28, m: 2, y: n.y + 1 };
      return { am: a, cu: D(J(n) + (gai ? 8 : 6)), thang: t, nam: nm };
    }
    var s = amThangSau(n), y = amNam(a, a.y + 1);
    return { am: a, cu: D(J(n) + (gai ? 8 : 6)), thang: D(s.j + them), nam: D(J(y.ngay) + them), lui: s.lui || y.lui };
  }

  /* ===== Đếm ngày ===== */
  /* Ngày nghỉ lễ rơi trong khoảng, không tính nghỉ bù và hoán đổi. Tết: ngày cuối Chạp và mùng 1 đến mùng 4. */
  function ngayLe(y) {
    var t = X.sangDuong(1, 1, y), g = X.sangDuong(10, 3, y), l = [[1, 1], [30, 4], [1, 5], [2, 9], [3, 9]].map(function (x) { return X.jd(x[0], x[1], y); });
    if (y >= 2027) l.push(X.jd(27, 7, y)); if (y >= 2026) l.push(X.jd(24, 11, y));
    if (y >= 2007) l.push(J(g)); for (var i = -1; i < 4; i++) l.push(J(t) + i);
    return l;
  }
  function khoang(a, b) {
    var x = J(a), y = J(b), dao = y < x, u = dao ? b : a, v = dao ? a : b, ng = Math.abs(y - x);
    var nam = v.y - u.y, th = v.m - u.m, d = v.d - u.d;
    if (d < 0) { th--; var pm = v.m === 1 ? 12 : v.m - 1, py = v.m === 1 ? v.y - 1 : v.y, dai = 31; while (!X.hopLe(dai, pm, py)) dai--; d = Math.max(0, dai - u.d) + v.d; }
    if (th < 0) { nam--; th += 12; }
    var lam = 0, cuoi = 0, le = 0, tap = {}, p = J(u), q = J(v);
    if (ng <= 40000) {
      for (var n = u.y; n <= v.y; n++) ngayLe(n).forEach(function (z) { tap[z] = 1; });
      for (var i = p + 1; i <= q; i++) { var w = (i + 1) % 7; if (w === 0 || w === 6) cuoi++; else if (tap[i]) le++; else lam++; }
    } else lam = null;
    return { ngay: ng, dao: dao, tuan: Math.floor(ng / 7), le7: ng % 7, y: nam, m: th, d: d, lam: lam, cuoi: cuoi, le: le };
  }
  function congNgay(n, so) { return D(J(n) + so); }
  function congThang(n, so) { var t = n.y * 12 + n.m - 1 + so, y = Math.floor(t / 12), m = t - y * 12 + 1, d = n.d; while (!X.hopLe(d, m, y) && d > 27) d--; return { d: d, m: m, y: y }; }
  function congLam(n, so) { var j = J(n), b = so < 0 ? -1 : 1, c = Math.abs(so), nho = {}; function le(i) { var y = D(i).y; if (!nho[y]) { nho[y] = {}; ngayLe(y).forEach(function (z) { nho[y][z] = 1; }); } return nho[y][i]; } while (c > 0) { j += b; var w = (j + 1) % 7; if (w !== 0 && w !== 6 && !le(j)) c--; } return D(j); }
  function tuanISO(n) { var j = J(n), t = (j + 1) % 7 || 7, nam4 = D(j + 4 - t), dau = X.jd(1, 1, nam4.y); return { tuan: Math.floor((j + 4 - t - dau) / 7) + 1, nam: nam4.y, thuMay: j - X.jd(1, 1, n.y) + 1 }; }

  /* ===== Hợp tuổi ===== */
  var HOP6 = [1, 0, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2], HAI = [7, 6, 5, 4, 3, 2, 1, 0, 11, 10, 9, 8], PHA = [9, 4, 11, 6, 1, 8, 3, 10, 5, 0, 7, 2];
  var SINH = { 'Mộc': 'Hỏa', 'Hỏa': 'Thổ', 'Thổ': 'Kim', 'Kim': 'Thủy', 'Thủy': 'Mộc' }, KHAC = { 'Mộc': 'Thổ', 'Thổ': 'Thủy', 'Thủy': 'Hỏa', 'Hỏa': 'Kim', 'Kim': 'Mộc' };
  function quanHe(a, b) { return a === b ? 'cùng' : SINH[a] === b ? 'sinh' : SINH[b] === a ? 'được sinh' : KHAC[a] === b ? 'khắc' : 'bị khắc'; }
  /* a, b: {nam, nu}. Mỗi mục: muc, kq 1 thuận / 0 bình thường / -1 nên lưu ý, ten, ly */
  function hopTuoi(a, b, dungCung) {
    var ca = mod(a.nam + 6, 10), cb = mod(b.nam + 6, 10), h = mod(a.nam + 8, 12), k = mod(b.nam + 8, 12), ma = X.menhNam(a.nam), mb = X.menhNam(b.nam), l = [], C = X.CAN, Z = X.CHI, q;
    if (mod(ca - cb, 10) === 5) l.push({ muc: 'Thiên can', kq: 1, ten: 'Hợp', ly: C[ca] + ' và ' + C[cb] + ' là một trong năm cặp can hợp nhau.' });
    else if (Math.abs(ca - cb) === 6 && Math.min(ca, cb) < 4) l.push({ muc: 'Thiên can', kq: -1, ten: 'Xung', ly: C[ca] + ' và ' + C[cb] + ' nằm ở hai phương đối nhau.' });
    else l.push({ muc: 'Thiên can', kq: 0, ten: 'Bình thường', ly: C[ca] + ' và ' + C[cb] + ' không hợp, không xung.' });
    if (h === k) q = [0, 'Cùng tuổi ' + Z[h], 'Hai người cùng con giáp, không thuộc nhóm hợp hay nhóm xung.'];
    else if (mod(h - k, 4) === 0) q = [1, 'Tam hợp', Z[h] + ' và ' + Z[k] + ' cùng nhóm ba con giáp cách nhau bốn năm.'];
    else if (HOP6[h] === k) q = [1, 'Lục hợp', Z[h] + ' và ' + Z[k] + ' là một trong sáu cặp hợp nhau.'];
    else if (mod(h + 6, 12) === k) q = [-1, 'Lục xung', Z[h] + ' và ' + Z[k] + ' đứng đối nhau trên vòng 12 con giáp.'];
    else if (HAI[h] === k) q = [-1, 'Lục hại', Z[h] + ' và ' + Z[k] + ' là một trong sáu cặp xếp vào nhóm hại.'];
    else if (PHA[h] === k) q = [0, 'Lục phá', Z[h] + ' và ' + Z[k] + ' thuộc nhóm phá, nhẹ hơn xung và hại, nhiều nơi bỏ qua.'];
    else q = [0, 'Bình thường', Z[h] + ' và ' + Z[k] + ' không hợp, không xung.'];
    l.push({ muc: 'Địa chi', kq: q[0], ten: q[1], ly: q[2] });
    q = quanHe(ma.hanh, mb.hanh);
    l.push({ muc: 'Mệnh', kq: /sinh/.test(q) ? 1 : q === 'cùng' ? 1 : -1, ten: q === 'cùng' ? 'Cùng hành ' + ma.hanh : /sinh/.test(q) ? 'Tương sinh' : 'Tương khắc', ly: q === 'cùng' ? ma.ten + ' và ' + mb.ten + ' cùng một hành.' : q === 'sinh' ? ma.hanh + ' sinh ' + mb.hanh + '.' : q === 'được sinh' ? mb.hanh + ' sinh ' + ma.hanh + '.' : q === 'khắc' ? ma.hanh + ' khắc ' + mb.hanh + '.' : mb.hanh + ' khắc ' + ma.hanh + '.' });
    if (dungCung !== false) { var pa = cungPhi(a.nam, a.nu), pb = cungPhi(b.nam, b.nu), t = hopCung(pa, pb); l.push({ muc: 'Cung phi', kq: t.tot ? 1 : -1, ten: t.ten, ly: 'Cung ' + pa.ten + ' gặp cung ' + pb.ten + ', sách xếp vào ' + t.ten + ' (' + t.y + ').' }); }
    return { muc: l, thuan: l.filter(function (x) { return x.kq > 0; }).length, luuY: l.filter(function (x) { return x.kq < 0; }).length, a: ma, b: mb };
  }
  /* Các năm con hợp với bố mẹ */
  function namSinhCon(bo, me, tu, den) {
    var r = [];
    for (var y = tu; y <= den; y++) { var x = hopTuoi({ nam: y }, { nam: bo }, false), z = hopTuoi({ nam: y }, { nam: me }, false); r.push({ nam: y, bo: x, me: z, diem: x.thuan + z.thuan - x.luuY - z.luuY }); }
    return r;
  }

  /* ===== Tra năm sinh ===== */
  function tuoi(n, h) {
    var a = X.sangAm(n.d, n.m, n.y), b = X.sangAm(h.d, h.m, h.y), t = h.y - n.y - (h.m < n.m || (h.m === n.m && h.d < n.d) ? 1 : 0);
    var sn = X.hopLe(n.d, n.m, h.y) ? { d: n.d, m: n.m, y: h.y } : { d: 1, m: 3, y: h.y };
    if (J(sn) < J(h)) sn = X.hopLe(n.d, n.m, h.y + 1) ? { d: n.d, m: n.m, y: h.y + 1 } : { d: 1, m: 3, y: h.y + 1 };
    var sa = amNam(a, b.y); if (!sa || J(sa.ngay) < J(h)) sa = amNam(a, b.y + 1);
    return { am: a, tuoi: t, mu: b.y - a.y + 1, sinhNhat: sn, con: J(sn) - J(h), sinhNhatAm: sa && sa.ngay, menh: X.menhNam(a.y), canChi: X.canChiNam(a.y), lechNam: a.y !== n.y };
  }

  /* ===== Lịch .ics ===== muc: [{ngay, ten, ta, truoc}], truoc là số ngày nhắc trước, không ghi thì 3 */
  function ics(muc, ten) {
    function hai(x) { return (x < 10 ? '0' : '') + x; } function s(n) { return '' + n.y + hai(n.m) + hai(n.d); }
    function th(t) { return String(t).replace(/([\\,;])/g, '\\$1').replace(/\n/g, '\\n'); }
    return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Lich Xua//VI', 'CALSCALE:GREGORIAN', 'X-WR-CALNAME:' + th(ten)].concat([].concat.apply([], muc.map(function (x, i) {
      return ['BEGIN:VEVENT', 'UID:' + s(x.ngay) + '-' + i + '@lichxua.com', 'DTSTAMP:20260101T000000Z', 'DTSTART;VALUE=DATE:' + s(x.ngay), 'DTEND;VALUE=DATE:' + s(D(J(x.ngay) + 1)), 'SUMMARY:' + th(x.ten), 'DESCRIPTION:' + th(x.ta || ''), 'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:' + th(x.ten), 'TRIGGER:-P' + (x.truoc || 3) + 'D', 'END:VALARM', 'END:VEVENT'];
    })), ['END:VCALENDAR']).join('\r\n');
  }

  /* ---------- Xem số theo Kinh Dịch (sim, biển số, tên). QUE xếp theo [quái dưới][quái trên], thứ tự Khôn Càn Đoài Ly Chấn Tốn Khảm Cấn. Dấu + là quẻ xếp nhóm tốt. ---------- */
  var QUAI = [['Khôn', 'Địa', '000'], ['Càn', 'Thiên', '111'], ['Đoài', 'Trạch', '110'], ['Ly', 'Hỏa', '101'], ['Chấn', 'Lôi', '100'], ['Tốn', 'Phong', '011'], ['Khảm', 'Thủy', '010'], ['Cấn', 'Sơn', '001']];
  var QUE = [
    '+Khôn:Đất rộng chở được muôn vật. Mềm mỏng, thuận theo lẽ phải thì có lợi.|Bĩ:Trên dưới không thông, mỗi người một ý, việc dễ tắc.|+Tụy:Người và của tụ về một chỗ, đông vui.|+Tấn:Mặt trời lên khỏi mặt đất, cứ thế mà tiến.|Dự:Vui vẻ đấy, nhưng cần phòng trước kẻo mải vui.|Quan:Đứng nhìn, xem xét. Hợp quan sát hơn là bắt tay làm.|+Tỷ:Gần gũi, chọn được bạn tốt để đi cùng.|Bác:Hao mòn từng lớp như lá rụng, người thân dễ xa.',
    '+Thái:Trời đất giao hòa, trên dưới hiểu nhau, việc thông.|+Càn:Khởi đầu mạnh mẽ, bền bỉ, đi tới nơi tới chốn.|Quải:Đến lúc phải dứt khoát, cắt bỏ cái cũ.|+Đại Hữu:Có nhiều, giàu có mà rộng lòng.|+Đại Tráng:Sức đang lên, ý chí vững, có chủ kiến.|Tiểu Súc:Mây dày chưa mưa, còn vướng, chưa đồng lòng.|+Nhu:Biết chờ đúng lúc, vui vẻ đợi thời.|+Đại Súc:Tích trữ được nhiều, dành dụm có chỗ.',
    '+Lâm:Người trên gần gũi, che chở người dưới.|+Lý:Đi đứng có khuôn phép, qua chỗ khó vẫn an toàn.|Đoài:Vui miệng, khéo nói, coi chừng lời qua tiếng lại.|Khuê:Hai bên trái ý, mỗi người ngó một hướng.|Quy Muội:Vội vàng, danh phận chưa rõ, dễ rối.|+Trung Phu:Lòng thành thật, được người tin.|Tiết:Phải dè sẻn, giữ chừng mực.|Tổn:Bớt đi, chịu thiệt trước một phần.',
    'Minh Di:Ánh sáng bị che, nên giữ mình kín đáo.|+Đồng Nhân:Cùng chí hướng, nhiều người góp tay.|Cách:Thay cũ đổi mới, còn nhiều xáo trộn.|Ly:Sáng rực nhưng phải bám vào chỗ khác mới bền.|+Phong:Được mùa, đầy đủ, đông người chung sức.|+Gia Nhân:Trong nhà êm ấm, việc nảy nở dần.|+Ký Tế:Việc đã xong, đâu vào đấy.|Bí:Đẹp ở vẻ ngoài, còn thiếu phần gốc.',
    '+Phục:Đi rồi trở lại, khởi đầu mới sau lúc vắng.|Vô Vọng:Chuyện ngoài ý muốn, làm bừa thì gặp rắc rối.|Tùy:Đi theo người khác, hay dời đổi, thiếu chủ kiến.|Phệ Hạp:Có vật cản ở giữa, phải cắn đứt mới thông.|+Chấn:Sấm động, bừng tỉnh, khởi sự hăng hái.|+Ích:Được thêm lợi, có người giúp.|Truân:Mầm mới nhú, buổi đầu vất vả.|+Di:Nuôi dưỡng, chăm chút, bồi bổ.',
    'Thăng:Leo từng bậc, muốn lên phải tốn sức.|Cấu:Gặp gỡ bất ngờ, chưa biết hay dở.|Đại Quá:Gánh quá nặng, đòn xà cong xuống.|+Đỉnh:Vạc ba chân đứng vững, rèn luyện thành tài.|+Hằng:Lâu bền như nghĩa vợ chồng.|Tốn:Luồn theo chiều gió, hay do dự.|Tỉnh:Giếng ở yên một chỗ, tĩnh nhiều hơn động.|Cổ:Việc cũ hư hỏng, phải sửa lại từ đầu.',
    '+Sư:Đông người một lòng, có người dẫn dắt.|Tụng:Tranh cãi, giấy tờ kiện cáo.|Khốn:Đầm cạn nước, tạm thời thiếu thốn.|Vị Tế:Việc còn dở dang, chưa qua hết sông.|Giải:Gỡ được nút thắt, nhưng cũng dễ tan ra.|Hoán:Gió thổi mặt nước, lan ra, phân tán.|Khảm:Nước sâu, hết chỗ khó này tới chỗ khó khác.|Mông:Còn mờ mịt, cần người chỉ dạy.',
    'Khiêm:Khiêm nhường, lùi về giữ mình.|Độn:Lui về ở ẩn, tránh va chạm.|+Hàm:Hai bên cảm mến, hiểu ý nhau.|Lữ:Thân ở trọ, nay đây mai đó.|Tiểu Quá:Việc nhỏ thì được, việc lớn chưa tới.|+Tiệm:Đi chậm từng bước mà chắc.|Kiển:Đường núi khó đi, vướng chân.|Cấn:Dừng lại, đứng yên chờ lúc khác.'
  ].map(function (h) { return h.split('|').map(function (x) { var i = x.indexOf(':'), t = x[0] === '+'; return { que: x.slice(t ? 1 : 0, i), tot: t, y: x.slice(i + 1) }; }); });
  function tongSo(s) { for (var t = 0, i = 0; i < s.length; i++) t += +s[i]; return t; }
  /* hào ghi từ dưới lên, 1 là vạch liền, 0 là vạch đứt */
  function lapQue(tren, duoi) { var a = QUAI[tren % 8], b = QUAI[duoi % 8], q = QUE[duoi % 8][tren % 8]; return { ten: a === b ? 'Thuần ' + a[0] : a[1] + ' ' + b[1] + ' ' + q.que, tot: q.tot, y: q.y, hao: b[2] + a[2], tren: a[0], duoi: b[0] }; }
  function chuBien(tren, duoi, tong) {
    var d = tong % 6 || 6, c = lapQue(tren, duoi), h = c.hao.split(''); h[d - 1] = h[d - 1] === '1' ? '0' : '1'; h = h.join('');
    function tim(b) { for (var i = 0; i < 8; i++) if (QUAI[i][2] === b) return i; }
    return { chu: c, bien: lapQue(tim(h.slice(3)), tim(h.slice(0, 3))), dong: d };
  }
  function xemSo(s, xe) {
    s = String(s).replace(/\D/g, ''); if (!xe && s.length === 11 && s.slice(0, 2) === '84') s = '0' + s.slice(2); if (!xe && s.length === 9) s = '0' + s;
    var L = s.length, c = [], i; if (xe ? L !== 4 && L !== 5 : L !== 10 && L !== 11) return null;
    for (i = L - (xe ? 4 : 10); i < L; i += 2) { var q = lapQue(+s[i], +s[i + 1]); q.so = s.substr(i, 2); c.push(q); }
    var n = xe ? L - 2 : 5, a = s.slice(0, n), b = s.slice(n), r = chuBien(tongSo(a), tongSo(b), tongSo(s)), het = c.concat([r.chu, r.bien]);
    return { so: s, cap: c, truoc: a, sau: b, tongTruoc: tongSo(a), tongSau: tongSo(b), tong: tongSo(s), chu: r.chu, bien: r.bien, dong: r.dong, tot: het.filter(function (x) { return x.tot; }).length, het: het.length };
  }
  function demChu(s) { return (String(s).normalize('NFC').match(/[0-9A-Za-zÀ-ỹ]/g) || []).length; }
  function xemTen(a, b) { var x = demChu(a), y = demChu(b); if (!x || !y) return null; var r = chuBien(x, y, x + y); r.a = x; r.b = y; r.tong = x + y; r.tot = r.chu.tot + r.bien.tot; r.het = 2; return r; }

  /* Deeplink: đọc tham số trên địa chỉ (Q) và tạo lại phần "?…". Tham số sai thì trả null, công cụ dùng giá trị mặc định. */
  function trongKhoang(v, a, b) { return /^\d{4}$/.test(v || '') && +v >= a && +v <= b ? +v : null; }
  function docLinkNgay(Q) {
    var t = /^(\d{1,2})-(\d{4})$/.exec(Q.thang || ''), n = /^(\d{1,2})-(\d{1,2})-(\d{4})$/.exec(Q.ngay || '');
    t = t && +t[1] >= 1 && +t[1] <= 12 && trongKhoang(t[2], 1900, 2100) ? { m: +t[1], y: +t[2] } : null;
    n = n && trongKhoang(n[3], 1900, 2100) && XN.hopLe(+n[1], +n[2], +n[3]) ? { d: +n[1], m: +n[2], y: +n[3] } : null;
    return { kieu: n ? 'ngay' : 'thang', sinh: trongKhoang(Q.sinh, 1920, 2030), thang: t, ngay: n };
  }
  function linkNgay(x) { return '?sinh=' + x.sinh + (x.kieu === 'ngay' ? '&ngay=' + x.ngay.d + '-' + x.ngay.m + '-' + x.ngay.y : '&thang=' + x.thang.m + '-' + x.thang.y); }
  function docLinkViec(Q) {
    return { viec: Object.prototype.hasOwnProperty.call(XN.VIEC, Q.viec) ? Q.viec : null, sinh: trongKhoang(Q.sinh, 1920, 2030), tu: docLinkNgay({ ngay: Q.tu }).ngay, trong: ['30', '60', '90', '180'].indexOf(Q.trong) >= 0 ? +Q.trong : null };
  }
  /* sinh = 0: người xem đã xoá trống ô năm sinh, mở link thì ô vẫn trống thay vì điền sẵn NAM_SINH. */
  function linkViec(x) { return '?viec=' + x.viec + (x.sinh ? '&sinh=' + x.sinh : x.sinh === 0 ? '&sinh=0' : '') + (x.tu ? '&tu=' + x.tu.d + '-' + x.tu.m + '-' + x.tu.y : '') + (x.trong && x.trong !== 60 ? '&trong=' + x.trong : ''); }
  function docLinkTuoi(Q) {
    function nu(v) { return v === 'nu' ? true : v === 'nam' ? false : null; }
    return { viec: ['cuoi', 'lam', 'con'].indexOf(Q.viec) >= 0 ? Q.viec : null, sinh1: trongKhoang(Q.sinh1, 1930, 2030), sinh2: trongKhoang(Q.sinh2, 1930, 2030), nu1: nu(Q.gioi1), nu2: nu(Q.gioi2) };
  }
  function linkTuoi(x) { return '?sinh1=' + x.sinh1 + '&sinh2=' + x.sinh2 + (x.viec === 'cuoi' ? '&gioi1=' + (x.nu1 ? 'nu' : 'nam') + '&gioi2=' + (x.nu2 ? 'nu' : 'nam') : '') + '&viec=' + x.viec; }

  /* Link của các công cụ còn lại: mỗi công cụ khai đủ ô cần nhớ, docLk đọc và kiểm từng ô (ô sai thì bỏ), vietLk viết lại. Web và bot Telegram dùng chung.
     Dấu ? cho năm sinh, ngày xem. Dấu # cho ngày sinh đủ, ngày mất, số điện thoại: phần sau # nằm lại trên máy người xem, không gửi lên máy chủ. */
  function so2(n) { return (n < 10 ? '0' : '') + n; }
  function oNam(a, b) { return { doc: function (v) { return trongKhoang(v, a, b); }, viet: String }; }
  function oChon(ds) { return { doc: function (v) { return ds.indexOf(v) >= 0 ? v : null; }, viet: String }; }
  function oTen(m) { return { doc: function (v) { return Object.prototype.hasOwnProperty.call(m, v) ? m[v] : null; }, viet: function (x) { return Object.keys(m).filter(function (k) { return m[k] === x; })[0] || ''; } }; }
  function oMau(re) { return { doc: function (v) { return re.test(v) ? v : null; }, viet: String }; }
  function oSo(a, b) { return { doc: function (v) { return /^-?\d{1,5}(\.\d)?$/.test(v) && +v >= a && +v <= b ? +v : null; }, viet: String }; }
  /* am: ngày âm lịch, chỉ xét khoảng số vì tháng 2 âm có ngày 30 */
  function oNgay(am) {
    return { doc: function (v) {
      var a = /^(\d{1,2})-(\d{1,2})-(\d{4})$/.exec(v), b = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(v), n = a ? { d: +a[1], m: +a[2], y: +a[3] } : b ? { d: +b[3], m: +b[2], y: +b[1] } : null;
      return n && n.y >= 1900 && n.y <= 2100 && (am ? n.d >= 1 && n.d <= 31 && n.m >= 1 && n.m <= 12 : XN.hopLe(n.d, n.m, n.y)) ? n : null;
    }, viet: function (n, dau) { return dau === '#' ? n.y + '-' + so2(n.m) + '-' + so2(n.d) : n.d + '-' + n.m + '-' + n.y; } };
  }
  var GIOI = { doc: function (v) { return v === 'nu' ? true : v === 'nam' ? false : null; }, viet: function (x) { return x ? 'nu' : 'nam'; } }, NGAY = oNgay(), CO = oChon(['1']), AM = oChon(['am']),
    THANG = { doc: function (v) { return docLinkNgay({ thang: v }).thang; }, viet: function (t) { return t.m + '-' + t.y; } };
  var LK = {
    'lich-thang': ['?', { thang: THANG, hanh: oTen({ kim: 'Kim', moc: 'Mộc', thuy: 'Thủy', hoa: 'Hỏa', tho: 'Thổ' }), loai: oTen({ tot: 'good', 'can-nhac': 'mixed', 'chua-tot': 'bad' }) }],
    'doi-ngay': ['?', { ngay: oNgay(1), lich: AM, nhuan: CO }],
    'gio-hoang-dao': ['?', { ngay: NGAY }],
    'xong-dat': ['?', { sinh: oNam(1930, 2010) }],
    'sao-han': ['?', { sinh: oNam(1930, 2050), gioi: GIOI, nam: oNam(2024, 2050) }],
    'lo-ban': ['?', { cm: oSo(2, 2000) }],
    'huong-nha': ['?', { sinh: oNam(1920, 2040), gioi: GIOI, huong: oTen({ bac: 'Bắc', 'dong-bac': 'Đông Bắc', dong: 'Đông', 'dong-nam': 'Đông Nam', nam: 'Nam', 'tay-nam': 'Tây Nam', tay: 'Tây', 'tay-bac': 'Tây Bắc' }) }],
    'dem-ngay': ['?', { kieu: oChon(['k', 'c', 't']), tu: NGAY, den: NGAY, them: oSo(-36500, 36500), theo: oChon(['ngay', 'tuan', 'thang', 'lam']) }],
    'xin-chu': ['?', { kieu: oChon(['chu', 'doi', 'thiep']), chu: oMau(/^[A-Za-zÀ-ỹ ]{1,14}$/), doi: oChon(['0', '1', '2', '3']), giay: oChon(['do', 'vang', 'diep']), hinh: oChon(['banh-chung', 'canh-dao-lo', 'den-long', 'phong-bao', 'ca-chep', 'khong']) }],
    'nam-sinh': ['#', { sinh: NGAY, nam: oNam(1900, 2100) }],
    'than-so': ['#', { sinh: NGAY, nam: oNam(1900, 2100) }],
    'cung-sao': ['#', { sinh: NGAY }],
    'nhat-chu': ['#', { sinh: NGAY }],
    'ngay-gio': ['#', { mat: oNgay(1), lich: AM, nhuan: CO }],
    'day-thang': ['#', { sinh: NGAY, gioi: GIOI, le: oChon(['lui', 'troi', 'dung', 'duong']) }],
    'sim-so': ['#', { so: oMau(/^\d{9,11}$/), xe: oMau(/^\d{4,5}$/) }]
  };
  /* noi: location, hoặc thứ gì có search và hash. Trả đối tượng chỉ gồm các ô đọc được; link không có gì dùng được thì là {} */
  function docLk(ten, noi) {
    var k = LK[ten], r = {}, s = String((k[0] === '#' ? noi.hash : noi.search) || '').slice(1);
    s.split('&').forEach(function (p) { var i = p.indexOf('='), o = k[1][p.slice(0, i)], v; if (i < 1 || !Object.prototype.hasOwnProperty.call(k[1], p.slice(0, i))) return; try { v = o.doc(decodeURIComponent(p.slice(i + 1).replace(/\+/g, ' ')).normalize('NFC')); } catch (e) { v = null; } if (v !== null) r[p.slice(0, i)] = v; });
    return r;
  }
  /* Ô null, undefined hay chuỗi rỗng thì không ghi vào link. Không còn ô nào thì trả '' */
  function vietLk(ten, x) {
    var k = LK[ten], a = Object.keys(k[1]).filter(function (o) { return x[o] !== null && x[o] !== undefined && x[o] !== ''; }).map(function (o) { return [o, encodeURIComponent(k[1][o].viet(x[o], k[0]))]; }).filter(function (p) { return p[1]; });
    return a.length ? k[0] + a.map(function (p) { return p.join('='); }).join('&') : '';
  }

  /* Ngày nghỉ lễ luật định gần nhất, cho ô đếm ngược ở trang chủ (Bộ luật Lao động, Luật 52/2026/QH16: 27/7 và 24/11 cũng nghỉ).
     Tính từ lịch nên năm nào cũng chạy; test/cong-cu.test.mjs ghi sẵn ngày của 2027–2029 để đối chiếu.
     dai: số ngày liền nhau ô này đứng yên ở dịp lễ. NGHI_RIENG: lời riêng khi Nhà nước đã công bố kỳ nghỉ của năm đó.
     Trả { k, ten, ngay, con (số ngày còn lại, 0 là đang nghỉ), thu (ngày thứ mấy của dịp, từ 0), loi } */
  var NGHI = [['tet-tay', 1, 1, 1], ['tet', 0, 0, 3], ['gio-to', 0, 0, 1], ['30-4', 30, 4, 2], ['27-7', 27, 7, 1], ['2-9', 2, 9, 1], ['24-11', 24, 11, 1]];
  var NGHI_RIENG = { 'tet-2027': ['Công chức nghỉ từ 4/2 đến 10/2'], '2-9-2027': ['Nghỉ hai ngày 2/9 và 3/9', 2] };
  function nghiLe(h) {
    var j = J(h), tot = null;
    [h.y, h.y + 1].forEach(function (y) {
      NGHI.forEach(function (l) {
        var n = l[0] === 'tet' ? X.sangDuong(1, 1, y) : l[0] === 'gio-to' ? X.sangDuong(10, 3, y) : { d: l[1], m: l[2], y: y }, r = NGHI_RIENG[l[0] + '-' + y] || [], a = J(n);
        if (a + (r[1] || l[3]) <= j || (tot && tot.j <= a)) return;
        tot = { j: a, k: l[0], ngay: { d: n.d, m: n.m, y: y }, con: Math.max(0, a - j), thu: Math.max(0, j - a), loi: r[0] || '',
          ten: { 'tet-tay': 'Tết Dương lịch ' + y, tet: 'Tết ' + X.canChiNam(y), 'gio-to': 'Giỗ Tổ Hùng Vương', '30-4': 'lễ 30/4 và 1/5', '27-7': 'ngày Thương binh Liệt sĩ', '2-9': 'Quốc khánh 2/9', '24-11': 'Ngày Văn hóa Việt Nam' }[l[0]] };
      });
    });
    return tot;
  }

  /* Năm sinh điền sẵn ở mọi công cụ hỏi năm sinh. Đổi một chỗ này là đủ. */
  var NAM_SINH = 1999;

  return { NAM_SINH: NAM_SINH, nghiLe: nghiLe, CUNG: CUNG, SAO: SAO, TRUNG_KHI: TRUNG_KHI, LO_BAN: LO_BAN, cungPhi: cungPhi, batTrach: batTrach, hopCung: hopCung, loBan: loBan, soDep: soDep, thanSo: thanSo, namCaNhan: namCaNhan, cungSao: cungSao, amNam: amNam, mocGio: mocGio, dayThang: dayThang, ngayLe: ngayLe, khoang: khoang, congNgay: congNgay, congThang: congThang, congLam: congLam, tuanISO: tuanISO, hopTuoi: hopTuoi, namSinhCon: namSinhCon, tuoi: tuoi, ics: ics, lapQue: lapQue, xemSo: xemSo, xemTen: xemTen, docLinkNgay: docLinkNgay, linkNgay: linkNgay, docLinkViec: docLinkViec, linkViec: linkViec, docLinkTuoi: docLinkTuoi, linkTuoi: linkTuoi, docLk: docLk, vietLk: vietLk, LK: LK };
})(XN);
